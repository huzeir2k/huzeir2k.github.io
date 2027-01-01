<template>
  <footer class="site-foot">
    <i class="microprint" aria-hidden="true"></i>
    <p class="copies">
      <router-link v-for="page in pages" :key="page.name" :to="page.path">{{ page.copy }} copy: {{ page.label }}</router-link>
    </p>
    <p>
      <a href="mailto:huzeir2k@gmail.com">huzeir2k@gmail.com</a>
      <a href="https://github.com/huzeir2k" target="_blank" rel="noopener noreferrer">GitHub</a>
      <span>© {{ new Date().getFullYear() }} Huzeir Kurpejovic. Built with Vue and GSAP.</span>
    </p>
  </footer>
</template>

<script setup>
import { pages } from '../data/pages'
</script>
