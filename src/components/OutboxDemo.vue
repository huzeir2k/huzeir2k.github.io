<template>
  <div ref="root" class="demo">
    <form class="slip" @submit.prevent="submit">
      <p class="slip-title">Trailer inspection <span>Sample form</span></p>

      <fieldset>
        <legend>Checks</legend>
        <label v-for="item in checks" :key="item" class="check">
          <input v-model="done" type="checkbox" :value="item" :disabled="busy" />
          <CheckBox :on="done.includes(item)" />
          {{ item }}
        </label>
      </fieldset>

      <div class="sign">
        <div class="sign-head">
          <span id="sign-label">Signature</span>
          <button v-if="!signed" type="button" class="link" @click="signForMe">Sign for me</button>
          <button v-else-if="!busy" type="button" class="link" @click="clearInk">Clear</button>
        </div>
        <svg
          ref="padEl"
          viewBox="0 0 400 120"
          role="img"
          aria-labelledby="sign-label"
          @pointerdown="penDown"
          @pointermove="penMove"
          @pointerup="penUp"
          @pointercancel="penUp"
        >
          <line x1="16" x2="384" y1="96" y2="96" />
          <text v-if="!signed" x="200" y="66" text-anchor="middle">Draw here</text>
          <path v-for="(d, i) in ink" :key="i" class="pen" :d="d" />
          <g v-if="autoInk" class="auto" transform="translate(44 20) scale(1.25 1.9)">
            <path v-for="(d, i) in strokes" :key="i" class="pen" :d="d" />
          </g>
        </svg>
      </div>

      <button v-if="status !== 'sent'" class="button" :disabled="busy">Submit inspection</button>
      <button v-else type="button" class="button" @click="reset">Start another</button>
      <p class="stamp sent" aria-hidden="true">Sent</p>
    </form>

    <div class="route">
      <div class="signal">
        <button type="button" role="switch" class="switch" :aria-checked="signal" @click="toggleSignal">
          <i></i>Phone signal: {{ signal ? 'on' : 'off' }}
        </button>
      </div>
      <ol>
        <li ref="phoneStop" :class="{ on: status === 'waiting' }">
          <strong>Outbox on the phone</strong>
          <span>{{ status === 'waiting' ? '1 waiting' : 'Empty' }}</span>
        </li>
        <li ref="officeStop" :class="{ on: status === 'sent' }">
          <strong>Office</strong>
          <span>{{ status === 'sent' ? '1 received' : 'Nothing yet' }}</span>
        </li>
      </ol>
      <div ref="token" class="token" aria-hidden="true"><b></b><b></b><b></b></div>
      <p class="say" aria-live="polite">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onUnmounted, ref } from 'vue'
import CheckBox from './CheckBox.vue'
import { strokes } from '../data/signature'
import { calm, gsap, stamp } from '../motion'

const checks = ['Seal number', 'Side walls', 'Floor']

const root = ref(null)
const padEl = ref(null)
const token = ref(null)
const phoneStop = ref(null)
const officeStop = ref(null)

const done = ref(['Seal number'])
const ink = ref([])
const autoInk = ref(false)
const signal = ref(false)
const status = ref('draft') // draft, waiting, sent
const moving = ref(false)
const message = ref('Sign the form and submit it while the signal is off.')

const signed = computed(() => ink.value.length > 0 || autoInk.value)
const busy = computed(() => status.value !== 'draft' || moving.value)

const ctx = gsap.context(() => {})
onUnmounted(() => ctx.revert())

/* Signature pad */
let drawing = false
let last
function point(e) {
  const r = padEl.value.getBoundingClientRect()
  return [(((e.clientX - r.left) / r.width) * 400).toFixed(1), (((e.clientY - r.top) / r.height) * 120).toFixed(1)]
}
function penDown(e) {
  if (busy.value || autoInk.value) return
  drawing = true
  padEl.value.setPointerCapture(e.pointerId)
  last = point(e)
  ink.value.push(`M${last.join(' ')}l.1 0`)
}
function penMove(e) {
  if (!drawing) return
  const p = point(e)
  if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 2) return
  ink.value[ink.value.length - 1] += `L${p.join(' ')}`
  last = p
}
function penUp() {
  drawing = false
}
function clearInk() {
  ink.value = []
  autoInk.value = false
}
async function signForMe() {
  autoInk.value = true
  await nextTick()
  if (calm()) return
  ctx.add(() => gsap.from(padEl.value.querySelectorAll('.auto .pen'), { drawSVG: 0, duration: 0.09, stagger: 0.06, ease: 'none' }))
}

/* Sending */
function move(from, to) {
  return new Promise((resolve) => {
    if (calm()) return resolve()
    const box = token.value.offsetParent.getBoundingClientRect()
    const at = (el) => {
      const r = el.getBoundingClientRect()
      return { x: r.right - box.left - 62, y: r.top - box.top + r.height / 2 - 26 }
    }
    const a = from ? at(from) : { x: -90, y: -50 }
    const b = at(to)
    ctx.add(() =>
      gsap
        .timeline({ onComplete: resolve })
        .set(token.value, { ...a, autoAlpha: 1, rotation: -12 })
        .to(token.value, { ...b, rotation: 0, duration: 0.6, ease: 'power2.inOut' }),
    )
  })
}

async function submit() {
  if (busy.value) return
  if (done.value.length < checks.length) {
    message.value = 'Tick all three checks first.'
    return
  }
  if (!signed.value) {
    message.value = 'Add a signature first. Draw one, or choose “Sign for me”.'
    return
  }
  moving.value = true
  await move(null, phoneStop.value)
  moving.value = false
  status.value = 'waiting'
  if (signal.value) return send()
  message.value = 'No signal, so it is saved on the phone. Turn the signal on.'
}

async function send() {
  if (moving.value) return
  moving.value = true
  message.value = 'Signal is back. Sending.'
  await move(phoneStop.value, officeStop.value)
  moving.value = false
  status.value = 'sent'
  message.value = 'Received once, with nothing to redo. This is a demo, so nothing left your browser.'
  const mark = root.value?.querySelector('.stamp.sent')
  if (!mark) return
  if (calm()) return void gsap.set(mark, { autoAlpha: 1 })
  ctx.add(() => stamp(mark, root.value.querySelector('.slip')))
}

function toggleSignal() {
  signal.value = !signal.value
  if (signal.value && status.value === 'waiting') send()
}

function reset() {
  clearInk()
  done.value = ['Seal number']
  signal.value = false
  status.value = 'draft'
  message.value = 'Sign the form and submit it while the signal is off.'
  gsap.set([token.value, root.value.querySelector('.stamp.sent')], { autoAlpha: 0 })
}
</script>
