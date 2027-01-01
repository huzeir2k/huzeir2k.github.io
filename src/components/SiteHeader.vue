<template>
  <header class="site-head">
    <router-link to="/" class="site-name">Huzeir Kurpejovic</router-link>
    <nav aria-label="Pages">
      <router-link v-for="page in pages" :key="page.name" :to="page.path" class="tab" :data-sheet="page.name">
        {{ page.label }}
      </router-link>
    </nav>
    <button type="button" class="theme" @click="toggle">{{ dark ? 'Light' : 'Dark' }}<span class="sr"> theme</span></button>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { pages } from '../data/pages'

const root = document.documentElement
const dark = ref(root.dataset.theme === 'dark')

function toggle() {
  dark.value = !dark.value
  root.dataset.theme = dark.value ? 'dark' : 'light'
  try {
    localStorage.setItem('theme', root.dataset.theme)
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}
</script>
