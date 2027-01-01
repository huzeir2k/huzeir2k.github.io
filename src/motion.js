import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { SplitText } from 'gsap/SplitText'
import { logoHeart, logoPoints } from './data/logo'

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

// Set by the header logo: the next page change goes through the logo instead of tearing.
let through = false
export function goThroughLogo() {
  through = true
}

// Punches the logo out of the sheet, then grows the hole until the sheet is gone.
function punch(el, done) {
  const { width, height } = el.getBoundingClientRect()
  const cut = { size: 0 }
  const draw = () => {
    const hole = logoPoints
      .map(([x, y]) => `${(width / 2 + (x - logoHeart[0]) * cut.size).toFixed(1)} ${(height / 2 + (y - logoHeart[1]) * cut.size).toFixed(1)}`)
      .join('L')
    el.style.clipPath = `path(evenodd, "M0 0H${width}V${height}H0ZM${hole}Z")`
  }
  const shown = Math.min(0.8, (width * 0.7) / 592)
  // The solid area around the heart is about 50 units deep on every side.
  const gone = Math.hypot(width, height) / 2 / 50
  gsap
    .timeline({ onUpdate: draw, onComplete: done })
    .to(cut, { size: shown, duration: 0.3, ease: 'back.out(1.7)' })
    .to(cut, { size: gone, duration: 0.55, ease: 'power3.in' }, '+=0.12')
}

export function leave(el, done) {
  const viaLogo = through
  through = false
  if (calm()) return done()
  if (viaLogo) return punch(el, done)
  gsap.to(el, {
    yPercent: -108,
    rotation: -4,
    transformOrigin: '0% 0%',
    duration: 0.48,
    ease: 'power3.in',
    onComplete: done,
  })
}
