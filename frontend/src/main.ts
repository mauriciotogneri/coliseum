/**
 * Vue application entry point.
 * Creates the root App component, installs the router, and mounts it.
 */
import {createApp} from 'vue'
import App from '@/app.vue'
import router from '@/router'
import '@/assets/styles.css'

// Promote the non-blocking Google Fonts stylesheet once fetched, without an
// inline onload handler that CSP would reject
const fontsLink = document.getElementById('google-fonts')

if (fontsLink instanceof HTMLLinkElement) {
  if (fontsLink.sheet !== null) {
    fontsLink.media = 'all'
  } else {
    fontsLink.addEventListener('load', () => {
      fontsLink.media = 'all'
    }, {
      once: true,
    })
  }
}

createApp(App).use(router).mount('#app')
