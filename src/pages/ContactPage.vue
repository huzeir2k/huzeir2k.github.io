<template>
  <main id="main" ref="root" tabindex="-1">
    <section class="form contact">
      <div class="field mail">
        <h1 class="label">Contact</h1>
        <a href="mailto:huzeir2k@gmail.com" class="address">huzeir2k<wbr />@gmail.com</a>
        <button type="button" class="link" @click="copy">{{ copied ? 'Copied' : 'Copy address' }}</button>
      </div>
      <div class="field">
        <h2 class="label">LinkedIn</h2>
        <p class="fill small">
          <a href="https://www.linkedin.com/in/huzeir-kurpejovic-0ba057192/" target="_blank" rel="noopener noreferrer">Huzeir Kurpejovic</a>
        </p>
      </div>
      <div v-for="line in phones" :key="line.label" class="field">
        <h2 class="label">{{ line.label }}</h2>
        <p class="fill small">
          <a v-if="line.open" :href="line.href">{{ line.number }}</a>
          <button v-else type="button" class="link" @click="line.open = true">Show number<span class="sr"> for {{ line.label }}</span></button>
        </p>
      </div>
    </section>

    <form class="form letter" novalidate @submit.prevent="send">
      <h2>Write a message</h2>
      <label v-for="f in fields" :key="f.id" class="field" :class="f.id">
        <span class="label">{{ f.label }}</span>
        <component
          :is="f.id === 'message' ? 'textarea' : 'input'"
          :id="f.id"
          v-model="f.value"
          :rows="f.id === 'message' ? 7 : undefined"
          :autocomplete="f.auto"
          :aria-invalid="f.missing"
          :aria-describedby="f.missing ? `${f.id}-error` : undefined"
          @input="f.missing = false"
        />
        <span v-if="f.missing" :id="`${f.id}-error`" class="error">{{ f.error }}</span>
      </label>
      <div class="field submit">
        <button class="button">Open in your email app</button>
        <p aria-live="polite">
          {{ opened ? 'Your email app should now hold the message. Press send there.' : 'You send it from your own address, so you keep a copy.' }}
        </p>
      </div>
    </form>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { SplitText, gsap, useMotion } from '../motion'

const address = 'huzeir2k@gmail.com'
const root = ref(null)
const copied = ref(false)
const opened = ref(false)

const phones = reactive([
  { label: 'Phone', number: '(226) 724-7626', href: 'tel:+12267247626', open: false },
  { label: 'WhatsApp', number: '(313) 817-1510', href: 'https://wa.me/13138171510', open: false },
])

const fields = reactive([
  { id: 'name', label: 'Your name', auto: 'name', value: '', missing: false, error: 'Enter your name.' },
  { id: 'subject', label: 'Subject', auto: 'off', value: '', missing: false, error: 'Enter a subject.' },
  { id: 'message', label: 'Message', auto: 'off', value: '', missing: false, error: 'Write a message.' },
])

async function copy() {
  try {
    await navigator.clipboard.writeText(address)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    // Clipboard access can be refused. The address is on screen to select.
  }
}

function send() {
  fields.forEach((f) => (f.missing = !f.value.trim()))
  const first = fields.find((f) => f.missing)
  if (first) return document.getElementById(first.id).focus()
  const [name, subject, message] = fields.map((f) => f.value.trim())
  const body = `${message}\n\n${name}`
  window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  opened.value = true
}

useMotion(root, () => {
  const split = SplitText.create('.address', { type: 'chars', mask: 'chars' })
  gsap.from(split.chars, { yPercent: 105, duration: 0.45, stagger: 0.02, ease: 'power3.out', onComplete: () => split.revert() })
})
</script>
