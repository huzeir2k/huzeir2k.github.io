<template>
  <main id="main" ref="root" tabindex="-1">
    <section class="form cover">
      <div class="field name">
        <span class="label">Name</span>
        <h1>Huzeir <span>Kurpejovic</span></h1>
      </div>
      <div class="field statement">
        <span class="label">What I build</span>
        <p class="fill">React Native apps for real businesses that keep working when the connection doesn’t.</p>
      </div>
      <div class="field mark"><DieCut /></div>
      <div class="field">
        <span class="label">Work wanted</span>
        <p class="fill small">React Native mobile developer</p>
        <p class="paper-link"><a :href="resume" target="_blank" rel="noopener">Résumé (PDF)</a></p>
      </div>
      <div class="field">
        <span class="label">Location</span>
        <p class="fill small">Windsor, Ontario</p>
      </div>
      <div class="field signed">
        <span class="label">Signature</span>
        <InkSignature />
      </div>
      <div class="field go">
        <router-link to="/projects" class="button">See the projects</router-link>
        <router-link to="/contact" class="button plain">Get in touch</router-link>
      </div>
      <p class="stamp received" aria-hidden="true"><HkMark /><span>Received<small>{{ today }}</small></span></p>
    </section>

    <section class="feature">
      <header>
        <h2>{{ ctpat.name }}</h2>
        <p class="lead">{{ ctpat.line }} {{ ctpat.purpose }}</p>
        <p>Try the part that matters. Submit this form with no signal, then bring the signal back.</p>
      </header>
      <OutboxDemo />
      <p class="after"><router-link to="/projects#ctpat">Watch the real app do it, and read the full record</router-link></p>
    </section>

    <section class="feature phones">
      <header>
        <h2>{{ eastStar.name }}</h2>
        <p class="lead">{{ eastStar.line }}</p>
        <ul class="checks">
          <li v-for="note in eastStar.notes" :key="note"><CheckBox />{{ note }}</li>
        </ul>
        <p class="after"><router-link to="/projects#east-star">Read the full record</router-link></p>
      </header>
      <div class="phone-row">
        <img v-for="img in eastStar.images" :key="img.src" v-bind="img" loading="lazy" />
      </div>
    </section>

    <section class="feature">
      <h2>Also on file</h2>
      <ul class="index">
        <li v-for="p in others" :key="p.id">
          <router-link :to="`/projects#${p.id}`">
            <strong>{{ p.name }}</strong><span>{{ p.line }}</span>
          </router-link>
        </li>
      </ul>
    </section>

    <section class="form two">
      <div class="field">
        <h2 class="label">Current position</h2>
        <p class="fill small">Machine operator, NEXE Innovations</p>
      </div>
      <div class="field">
        <h2 class="label">Reply to</h2>
        <p class="fill small"><a href="mailto:huzeir2k@gmail.com">huzeir2k@gmail.com</a></p>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import CheckBox from '../components/CheckBox.vue'
import DieCut from '../components/DieCut.vue'
import HkMark from '../components/HkMark.vue'
import InkSignature from '../components/InkSignature.vue'
import OutboxDemo from '../components/OutboxDemo.vue'
import { byId, projects } from '../data/projects'
import { resume } from '../data/pages'
import { SplitText, gsap, stamp, tickOnScroll, useMotion } from '../motion'

const root = ref(null)
const ctpat = byId('ctpat')
const eastStar = byId('east-star')
const others = projects.filter((p) => p !== ctpat && p !== eastStar)
const today = new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' })

useMotion(root, () => {
  // The form fills itself in, gets signed, and is stamped as received.
  const name = SplitText.create('.cover h1', { type: 'chars', mask: 'chars' })
  const fills = SplitText.create('.cover .fill', { type: 'words' })
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from(name.chars, { yPercent: 105, duration: 0.5, stagger: 0.022, onComplete: () => name.revert() })
    .from(fills.words, { autoAlpha: 0, duration: 0.05, stagger: 0.035, ease: 'none' }, 0.35)
    .from('.cover .pen', { drawSVG: 0, duration: 0.1, stagger: 0.055, ease: 'none' }, 0.75)
    .add(stamp('.received', '.cover'), '-=0.1')

  tickOnScroll('.phones .tick', '.phones .checks')
  gsap.from('.phone-row img', {
    y: (i) => 50 + i * 70,
    ease: 'none',
    scrollTrigger: { trigger: '.phones', start: 'top bottom', end: 'center center', scrub: 0.4 },
  })
})
</script>
