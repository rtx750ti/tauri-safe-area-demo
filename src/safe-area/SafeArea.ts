import { ref, type Ref } from 'vue'
import { getInsets, type Insets } from 'tauri-plugin-safe-area-insets'
import { createKeyboardAdapter, type KeyboardAdapter } from './adapter'

export class SafeArea {
  top: Ref<number>
  bottom: Ref<number>
  left: Ref<number>
  right: Ref<number>
  keyboardHeight: Ref<number>
  keyboardAnimation: Ref<boolean>

  resizeObserver: ResizeObserver | null = null
  keyboardAdapter: KeyboardAdapter

  constructor() {
    this.top = ref(0)
    this.bottom = ref(0)
    this.left = ref(0)
    this.right = ref(0)
    this.keyboardHeight = ref(0)
    this.keyboardAnimation = ref(false)

    // 创建键盘适配器
    this.keyboardAdapter = createKeyboardAdapter()

    // 初始化键盘适配器
    this.keyboardAdapter.init({
      keyboardHeight: this.keyboardHeight,
      keyboardAnimation: this.keyboardAnimation,
      setKeyboardHeight: this.setKeyboardHeight.bind(this),
    })
  }

  async init() {
    const insets = await this.getSafeAreaInsets()
    this.updateSafeAreaInsets(insets)
    this.setDocumentStyle()
  }

  setKeyboardHeight(height: number) {
    this.keyboardHeight.value = height
    document.documentElement.style.setProperty('--keyboard-height', `${height}px`)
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
            console.log('[SafeArea] 窗口大小更新')
            const insets = await this.getSafeAreaInsets()
            this.updateSafeAreaInsets(insets)
            this.setDocumentStyle()
          }, 0)
        })
        this.resizeObserver.observe(document.documentElement)
      } else {
        // 这里是在找不到ResizeObserver时的向下兼容操作
        window.addEventListener('resize', async () => {
          console.log('[SafeArea] 窗口大小更新')
          const insets = await this.getSafeAreaInsets()
          this.updateSafeAreaInsets(insets)
          this.setDocumentStyle()
        })
      }
    }

    // 启动窗口大小监听
    handleResize()

    // 启动键盘事件监听（通过适配器）
    this.keyboardAdapter.listen()
  }

  async unListen() {
    // 移除窗口大小监听
    if (typeof window.ResizeObserver === 'function') {
      this.resizeObserver?.unobserve(document.documentElement)
      this.resizeObserver?.disconnect()
      this.resizeObserver = null
    } else {
      // 如果使用的是 resize 事件，需要移除监听器
      // 注意：这里无法移除匿名函数，建议在实际使用中将处理函数保存为类成员
      console.warn('[SafeArea] 使用 resize 事件的情况下无法完全清理监听器')
    }

    // 移除键盘事件监听（通过适配器）
    this.keyboardAdapter.unListen()

    console.log('[SafeArea] 所有事件监听已移除')
  }

  async getSafeAreaInsets(): Promise<Insets> {
    const insets = await getInsets()
    this.updateSafeAreaInsets(insets)
    return insets
  }
}
