<template>
  <!-- The logo punched through the form set: each paper's hole is a little smaller than the one above. -->
  <svg ref="svg" class="cut" viewBox="-62 -44 764 446" role="img" aria-label="HK, Huzeir Kurpejovic’s logo, cut through four sheets of coloured paper">
    <g v-for="copy in copies" :key="copy" class="layer" :class="copy">
      <path class="edge" :d="logoPath" />
      <path class="face" :d="logoPath" />
    </g>
    <g class="layer deep"><path :d="logoPath" /></g>
  </svg>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { logoPath } from '../data/logo'
import { calm, gsap } from '../motion'

const copies = ['about', 'projects', 'contact']
const svg = ref(null)
let ctx
let stop

onMounted(() => {
  if (calm()) return
  ctx = gsap.context(() => {
    // Starts as the plain logo. Then each sheet under it peels back.
    gsap.from('.edge, .face', {
      strokeWidth: 0,
      duration: 0.7,
      delay: 0.45,
      ease: 'back.out(1.6)',
      stagger: { each: 0.05, from: 'end' },
      clearProps: 'strokeWidth',
    })
    gsap.to('.layer', {
      y: (i) => i * -7,
      ease: 'none',
      scrollTrigger: { trigger: svg.value, start: 'center center', end: 'bottom top', scrub: 0.3 },
    })
  }, svg.value)

  if (!matchMedia('(hover: hover)').matches) return
  // Looking in from the side: deeper sheets shift further.
  const layers = [...svg.value.querySelectorAll('.layer')].map((el, i) => ({
    depth: (i + 1) * 3.2,
    x: gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }),
  }))
  const look = (e) => {
    const box = svg.value.getBoundingClientRect()
    const side = gsap.utils.clamp(-1, 1, (e.clientX - box.left - box.width / 2) / (innerWidth / 2))
    layers.forEach((l) => l.x(-side * l.depth))
  }
  addEventListener('pointermove', look, { passive: true })
  stop = () => removeEventListener('pointermove', look)
})
onUnmounted(() => {
  stop?.()
  ctx?.revert()
})
</script>
