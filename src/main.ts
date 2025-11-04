import { createApp, onUnmounted } from 'vue'
import App from './App.vue'
import 'virtual:uno.css'
import './style/global/default.scss'
import { SafeArea } from './safe-area/SafeArea'

createApp(App).mount('#app')

const safeArea = new SafeArea()
safeArea.init()
safeArea.listen()

onUnmounted(async () => {
  try {
    await safeArea.unListen()
  } catch (error) {
    console.error('SafeArea unListen error', error)
  }
})
