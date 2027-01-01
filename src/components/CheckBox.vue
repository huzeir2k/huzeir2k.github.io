<template>
  <svg class="box" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" />
    <path v-if="on" class="tick" d="M6 12.5 10.5 17.5 19 5.5" />
  </svg>
</template>

<script setup>
defineProps({ on: { type: Boolean, default: true } })
</script>
