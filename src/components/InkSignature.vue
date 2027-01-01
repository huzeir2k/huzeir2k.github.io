<template>
  <svg class="signature" :viewBox="viewBox" role="img" aria-label="Huzeir Kurpejovic, signed">
    <path v-for="(d, i) in strokes" :key="i" class="pen" :d="d" />
  </svg>
</template>

<script setup>
import { strokes, viewBox } from '../data/signature'
</script>
