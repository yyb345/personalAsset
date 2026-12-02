import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import './assets/styles/main.css'
import './assets/styles/theme.css'

const prerendered = document.querySelector('#app')?.dataset.prerendered === 'true'
const app = prerendered ? createSSRApp(App) : createApp(App)
app.use(router)
app.use(i18n)
// Resolve the initial async route and its locale before hydrating the static HTML.
router.isReady().then(() => app.mount('#app'))



