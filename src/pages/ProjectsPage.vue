<template>
  <main id="main" ref="root" tabindex="-1">
    <section class="top">
      <h1>Projects</h1>
      <fieldset class="filter">
        <legend>Show</legend>
        <label v-for="kind in ['All', ...kinds]" :key="kind">
          <input type="radio" name="kind" :value="kind" :checked="kind === shown" @change="filter(kind)" />
          <CheckBox :on="kind === shown" />
          {{ kind }} <span>{{ count(kind) }}</span>
        </label>
      </fieldset>
    </section>

    <div class="records">
      <article
        v-for="p in projects"
        v-show="matches(p, shown)"
        :id="p.id"
        :key="p.id"
        class="record"
        :class="{ wide: p.images.length > 1, pictured: p.images.length }"
      >
        <header>
          <p class="label">{{ p.kinds.join(', ') }}</p>
          <h2>{{ p.name }}</h2>
          <p class="lead">{{ p.line }}</p>
        </header>
        <div v-if="p.images.length" class="pictures">
          <video v-if="p.video" v-bind="media(p.video)" controls muted playsinline preload="none" />
          <img v-for="img in p.images" :key="img.src" v-bind="img" loading="lazy" />
          <p v-if="p.caption">{{ p.caption }}</p>
        </div>
        <dl>
          <div>
            <dt>Purpose</dt>
            <dd>{{ p.purpose }}</dd>
          </div>
          <div>
            <dt>My part</dt>
            <dd>{{ p.part }}</dd>
          </div>
          <div>
            <dt>How it works</dt>
            <dd>
              <ul class="checks">
                <li v-for="note in p.notes" :key="note"><CheckBox />{{ note }}</li>
              </ul>
            </dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{{ p.stack.join(', ') }}</dd>
          </div>
        </dl>
        <img v-if="p.attachment" class="attachment" v-bind="p.attachment" loading="lazy" />
        <div class="actions">
          <a v-if="p.demo" class="button" :href="base + p.demo" target="_blank" rel="noopener">
            Try the app<span class="sr">, {{ p.name }}, opens in a new tab</span>
          </a>
          <a class="button plain" :href="p.source" target="_blank" rel="noopener noreferrer">
            Source on GitHub<span class="sr"> for {{ p.name }}, opens in a new tab</span>
          </a>
        </div>
      </article>
    </div>
    <p class="sr" aria-live="polite">{{ count(shown) }} projects shown</p>
  </main>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { Flip } from 'gsap/Flip'
import CheckBox from '../components/CheckBox.vue'
import { kinds, projects } from '../data/projects'
import { ScrollTrigger, calm, gsap, tickOnScroll, useMotion } from '../motion'

gsap.registerPlugin(Flip)

const root = ref(null)
const shown = ref('All')

const base = import.meta.env.BASE_URL
const media = ({ label, ...video }) => ({ ...video, 'aria-label': label })
const matches = (p, kind) => kind === 'All' || p.kinds.includes(kind)
const count = (kind) => projects.filter((p) => matches(p, kind)).length

// Refile the records: kept ones slide to their new place, new ones drop in.
async function filter(kind) {
  const cards = root.value.querySelectorAll('.record')
  const state = calm() ? null : Flip.getState(cards)
  shown.value = kind
  await nextTick()
  if (state) {
    Flip.from(state, {
      duration: 0.5,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, delay: 0.2, clearProps: 'all' }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.15, clearProps: 'all' }),
      onComplete: () => ScrollTrigger.refresh(),
    })
  }
}

useMotion(root, () => {
  gsap.utils.toArray('.record').forEach((card) => tickOnScroll(card.querySelectorAll('.tick'), card.querySelector('.checks')))
})
</script>
