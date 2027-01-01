<template>
  <main id="main" ref="root" tabindex="-1">
    <section class="form about">
      <div class="field story">
        <h1>About</h1>
        <p class="lead">I’m Huzeir, pronounced <em>who’s-ear</em>. I’m a React Native developer in Windsor, Ontario.</p>
        <p>
          I build cross-platform apps, mostly with Expo and TypeScript: field tools that work offline, and AI features that answer
          in the user’s own language from a source you can check.
        </p>
        <p>
          I value clear, maintainable code, thorough testing and thoughtful design. I work well alone and in small
          teams, and I would rather ship a focused, documented feature than a complicated one.
        </p>
      </div>
      <div class="field history">
        <h2 class="label">History</h2>
        <ol>
          <li><strong>October 2021</strong><span>Member of the Month, Enactus St. Clair</span>
            <a :href="award" target="_blank" rel="noopener" class="certificate">
              <img :src="award" width="960" height="746" alt="" />See the certificate<span class="sr">, opens in a new tab</span>
            </a>
          </li>
          <li><strong>June 2024</strong><span>Advanced Diploma in Mobile Applications Development, St. Clair College</span></li>
          <li><strong>Now</strong><span>Machine operator, NEXE Innovations</span></li>
        </ol>
      </div>
      <div class="field wanted">
        <h2 class="label">Work wanted</h2>
        <p class="fill small">React Native mobile developer</p>
        <a class="button" :href="resume" target="_blank" rel="noopener">Résumé (PDF)</a>
      </div>
    </section>

    <section class="feature">
      <h2>Skills, checked against the work</h2>
      <p class="lead">Each tick is a project on GitHub that uses the skill.</p>
      <table class="matrix">
        <thead>
          <tr>
            <th scope="col">Skill</th>
            <th v-for="p in projects" :key="p.id" scope="col">
              <router-link :to="`/projects#${p.id}`">{{ p.name }}</router-link>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[skill, used] in skills" :key="skill">
            <th scope="row">{{ skill }}</th>
            <td v-for="p in projects" :key="p.id" :class="{ off: !used.includes(p.id) }">
              <CheckBox :on="used.includes(p.id)" />
              <span>{{ used.includes(p.id) ? p.name : 'No' }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <p class="also">
        <strong>Also worked with</strong> Java, Spring, C# and .NET, Angular, Swift, Kotlin and Ruby.
      </p>
    </section>

    <section class="closing">
      <router-link to="/contact" class="button">Get in touch</router-link>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import CheckBox from '../components/CheckBox.vue'
import award from '../assets/awards/enactus-2021.webp'
import { projects, skills } from '../data/projects'
import { resume } from '../data/pages'
import { gsap, tickOnScroll, useMotion } from '../motion'

const root = ref(null)

useMotion(root, () => {
  gsap.from('.history li', { '--line': 0, duration: 0.5, stagger: 0.25, ease: 'power2.inOut', delay: 0.3 })
  tickOnScroll('.matrix .tick', '.matrix')
})
</script>
