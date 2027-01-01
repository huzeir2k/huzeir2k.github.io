<template>
  <main id="main" ref="root" tabindex="-1">
    <section class="form void">
      <div class="field">
        <h1>No page is filed at this address</h1>
        <p class="lead">The link may be old or mistyped.</p>
        <router-link to="/" class="button">Go to the home page</router-link>
        <p class="stamp" aria-hidden="true">Void</p>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { stamp, useMotion } from '../motion'

const root = ref(null)
useMotion(root, () => void stamp('.stamp', '.void'))
</script>
