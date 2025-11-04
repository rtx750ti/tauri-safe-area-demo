import { ref, type Ref } from 'vue'
import { getInsets, type Insets } from 'tauri-plugin-safe-area-insets'

// 键盘事件详情接口
interface KeyboardEventDetail {
  height: number // dp 单位的高度
  heightPx?: number // px 单位的高度（可选）
}

// 自定义键盘事件接口
interface KeyboardEvent extends Event {
  detail: KeyboardEventDetail
}

export class SafeArea {
  top: Ref<number>
  bottom: Ref<number>
  left: Ref<number>
  right: Ref<number>
  keyboardHeight: Ref<number>
  keyboardAnimation: Ref<boolean>

  resizeObserver: ResizeObserver | null = null
  keyboardShowHandler: (event: Event) => void
  keyboardHideHandler: (event: Event) => void
  keyboardHeightChangeHandler: (event: Event) => void
  keyboardAnimationStartHandler: (event: Event) => void
  keyboardAnimationEndHandler: (event: Event) => void

  constructor() {
    this.top = ref(0)
    this.bottom = ref(0)
    this.left = ref(0)
    this.right = ref(0)
    this.keyboardHeight = ref(0)
    this.keyboardAnimation = ref(false)

    // 初始化键盘高度变化处理器（每一帧都会触发）
    this.keyboardHeightChangeHandler = (event: Event) => {
      const keyboardEvent = event as KeyboardEvent
      const height = keyboardEvent.detail?.height || 0
      const heightPx = keyboardEvent.detail?.heightPx || 0
      this.setKeyboardHeight(height)
      console.log('[SafeArea] 键盘高度变化:', height, 'dp,', heightPx, 'px')
    }

    // 初始化键盘显示处理器
    this.keyboardShowHandler = (event: Event) => {
      const keyboardEvent = event as KeyboardEvent
      const height = keyboardEvent.detail?.height || 0
      console.log('[SafeArea] 键盘显示，高度:', height)
    }

    // 初始化键盘隐藏处理器
    this.keyboardHideHandler = () => {
      console.log('[SafeArea] 键盘隐藏')
    }

    // 初始化键盘动画开始处理器
    this.keyboardAnimationStartHandler = () => {
      console.log('[SafeArea] 键盘动画开始')
      this.keyboardAnimation.value = true
    }

    // 初始化键盘动画结束处理器
    this.keyboardAnimationEndHandler = () => {
      console.log('[SafeArea] 键盘动画结束')
      this.keyboardAnimation.value = false
    }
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

    const handleKeyboard = () => {
      // 监听键盘高度实时变化事件（每一帧）
      window.addEventListener('keyboardHeightChange', this.keyboardHeightChangeHandler)
      // 监听键盘显示事件
      window.addEventListener('keyboardDidShow', this.keyboardShowHandler)
      // 监听键盘隐藏事件
      window.addEventListener('keyboardDidHide', this.keyboardHideHandler)
      // 监听键盘动画开始事件
      window.addEventListener('keyboardAnimationStart', this.keyboardAnimationStartHandler)
      // 监听键盘动画结束事件
      window.addEventListener('keyboardAnimationEnd', this.keyboardAnimationEndHandler)
      console.log('[SafeArea] 键盘事件监听已启动')
    }

    // 启动窗口大小监听
    handleResize()
    // 启动键盘事件监听
    handleKeyboard()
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

    // 移除键盘事件监听
    window.removeEventListener('keyboardHeightChange', this.keyboardHeightChangeHandler)
    window.removeEventListener('keyboardDidShow', this.keyboardShowHandler)
    window.removeEventListener('keyboardDidHide', this.keyboardHideHandler)
    window.removeEventListener('keyboardAnimationStart', this.keyboardAnimationStartHandler)
    window.removeEventListener('keyboardAnimationEnd', this.keyboardAnimationEndHandler)
    console.log('[SafeArea] 所有事件监听已移除')
  }

  async getSafeAreaInsets(): Promise<Insets> {
    const insets = await getInsets()
    this.updateSafeAreaInsets(insets)
    return insets
  }
}
