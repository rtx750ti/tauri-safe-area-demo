import { createApp } from 'vue'
import App from './App.vue'
import 'virtual:uno.css'
import './style/global/default.scss'
import { SafeAreaManager } from 'tauri-plugin-safe-area-api'

// 创建 SafeArea 实例
const safeArea = new SafeAreaManager()
safeArea.init()
safeArea.listen()

// 创建 Vue 应用并提供 SafeArea 实例
const app = createApp(App)
app.provide('safeArea', safeArea)
app.mount('#app')

// 导出 safeArea 实例供其他地方使用
export { safeArea }
