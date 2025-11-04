import { ref, type Ref } from 'vue'
import { getInsets, type Insets } from 'tauri-plugin-safe-area-insets'

export class SafeArea {
  top: Ref<number>
  bottom: Ref<number>
  left: Ref<number>
  right: Ref<number>

  resizeObserver: ResizeObserver | null = null

  constructor() {
    this.top = ref(0)
    this.bottom = ref(0)
    this.left = ref(0)
    this.right = ref(0)
  }

  async init() {
    const insets = await this.getSafeAreaInsets()
    this.updateSafeAreaInsets(insets)
    this.setDocumentStyle()
  }

  setDocumentStyle() {
    document.documentElement.style.setProperty('--safe-area-top', `${this.top.value}px`)
    document.documentElement.style.setProperty('--safe-area-bottom', `${this.bottom.value}px`)
    document.documentElement.style.setProperty('--safe-area-left', `${this.left.value}px`)
    document.documentElement.style.setProperty('--safe-area-right', `${this.right.value}px`)
  }

  updateSafeAreaInsets(insets: Insets) {
    this.top.value = insets.top
    this.bottom.value = insets.bottom
    this.left.value = insets.left
    this.right.value = insets.right
  }

  listen() {
    const handleResize = () => {
      if (typeof window.ResizeObserver === 'function') {
        this.resizeObserver = new ResizeObserver(() => {
          // 这里不需要监听整个窗口的大小，只需要监听它改变了就行
          setTimeout(async () => {
            console.log('[AndroidAdapter] 窗口大小更新')
            const insets = await this.getSafeAreaInsets()
            this.updateSafeAreaInsets(insets)
            this.setDocumentStyle()
          }, 0)
        })
        this.resizeObserver.observe(document.documentElement)
        return
      } else {
        // 这里是在找不到ResizeObserver时的向下兼容操作
        window.addEventListener('resize', async () => {
          console.log('[AndroidAdapter] 窗口大小更新')
          const insets = await this.getSafeAreaInsets()
          this.updateSafeAreaInsets(insets)
          this.setDocumentStyle()
        })
      }
    }

    const handleKeyboard = ()=>{
      
    }
    handleResize()
  }

  async unListen() {
    if (typeof window.ResizeObserver === 'function') {
      this.resizeObserver?.unobserve(document.documentElement)
      return
    }
  }

  async getSafeAreaInsets(): Promise<Insets> {
    const insets = await getInsets()
    this.updateSafeAreaInsets(insets)
    return insets
  }
}
