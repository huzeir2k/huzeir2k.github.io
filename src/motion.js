import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText)

export { gsap, ScrollTrigger, SplitText }

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs a page's animations and removes them when the page goes away.
// With reduced motion nothing runs, and the page shows its finished state.
export function useMotion(root, setup) {
  let ctx
  onMounted(async () => {
    if (calm()) return
    await document.fonts.ready
    if (!root.value) return
    ctx = gsap.context(setup, root.value)
  })
  onUnmounted(() => ctx?.revert())
}

// Ticks every checkbox in view, like someone working down a list.
export function tickOnScroll(selector, trigger) {
  gsap.from(selector, {
    drawSVG: 0,
    duration: 0.25,
    stagger: 0.05,
    ease: 'power2.out',
    scrollTrigger: { trigger, start: 'top 80%', once: true },
  })
}

// A rubber stamp: falls, hits, and the paper under it gives a little.
export function stamp(el, paper) {
  const angle = gsap.getProperty(el, 'rotation')
  const tl = gsap
    .timeline()
    .fromTo(
      el,
      { scale: 2.4, autoAlpha: 0, rotation: angle - 10 },
      { scale: 1, autoAlpha: 1, rotation: angle, duration: 0.28, ease: 'power4.in' },
    )
  if (paper) tl.fromTo(paper, { y: 4 }, { y: 0, duration: 0.35, ease: 'elastic.out(1.2, 0.4)', clearProps: 'transform' })
  return tl
}

// Tears the old sheet off the pad. The next copy is already lying underneath.
export function prepareLeave(el) {
  const top = document.querySelector('.site-head')?.offsetHeight ?? 0
  const scroll = window.scrollY
  Object.assign(el.style, {
    position: 'fixed',
    inset: `${top}px 0 0 0`,
    overflow: 'hidden',
    zIndex: 5,
    pointerEvents: 'none',
  })
  el.setAttribute('aria-hidden', 'true')
  el.scrollTop = scroll
}

export function leave(el, done) {
  if (calm()) return done()
  gsap.to(el, {
    yPercent: -108,
    rotation: -4,
    transformOrigin: '0% 0%',
    duration: 0.48,
    ease: 'power3.in',
    onComplete: done,
  })
}
