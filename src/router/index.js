import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { pages } from '../data/pages'
import HomePage from '../pages/HomePage.vue'
import AboutPage from '../pages/AboutPage.vue'
import ProjectsPage from '../pages/ProjectsPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

const components = { home: HomePage, about: AboutPage, projects: ProjectsPage, contact: ContactPage }

const router = createRouter({
  // `npm run build:preview` makes a copy that runs from any folder or frame.
  history: import.meta.env.VITE_PREVIEW ? createMemoryHistory() : createWebHistory(),
  routes: [
    ...pages.map(({ path, name, title }) => ({ path, name, component: components[name], meta: { title, sheet: name } })),
    {
      path: '/:rest(.*)*',
      name: 'not-found',
      component: NotFoundPage,
      meta: { title: 'Page not found, Huzeir Kurpejovic', sheet: 'home' },
    },
  ],
  scrollBehavior: (to, from, saved) => saved ?? (to.hash ? { el: to.hash, top: 90 } : { top: 0 }),
})

// Links shared from the older hash-based site (/#/about) still land correctly.
router.beforeEach((to) => {
  if (to.path === '/' && to.hash.startsWith('#/')) return { path: to.hash.slice(1), replace: true }
})

router.afterEach((to) => {
  document.title = to.meta.title
  document.documentElement.dataset.sheet = to.meta.sheet
})

export default router
