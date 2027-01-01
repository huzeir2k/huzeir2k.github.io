<template>
  <a class="skip" href="#main" @click.prevent="focusMain">Skip to content</a>
  <SiteHeader />
  <div class="pad">
    <router-view v-slot="{ Component, route }">
      <Transition :css="false" @before-leave="prepareLeave" @leave="leave" @enter="entered">
        <component :is="Component" :key="route.path" class="sheet" :data-sheet="route.meta.sheet" />
      </Transition>
    </router-view>
  </div>
  <SiteFooter />
</template>

<script setup>
import { nextTick } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { ScrollTrigger, leave, prepareLeave } from './motion'

const currentSheet = () => [...document.querySelectorAll('.sheet')].find((el) => !el.hasAttribute('aria-hidden'))

function focusMain() {
  currentSheet()?.focus()
}

// Move focus with the page so keyboard and screen reader users follow along.
let first = true
async function entered(el, done) {
  done()
  if (first) return void (first = false)
  await nextTick()
  el.focus({ preventScroll: true })
  ScrollTrigger.refresh()
}
</script>
