import type {
  KeyboardAdapter,
  KeyboardAdapterContext,
  KeyboardEvent,
} from './types'

/**
 * Android 键盘适配器
 * 监听 Android 原生发送的键盘事件
 */
export class AndroidKeyboardAdapter implements KeyboardAdapter {
  private context: KeyboardAdapterContext | null = null

  // 事件处理器
  private keyboardHeightChangeHandler: ((event: Event) => void) | null = null
  private keyboardShowHandler: ((event: Event) => void) | null = null
  private keyboardHideHandler: ((event: Event) => void) | null = null
  private keyboardAnimationStartHandler: ((event: Event) => void) | null = null
  private keyboardAnimationEndHandler: ((event: Event) => void) | null = null

  init(context: KeyboardAdapterContext): void {
    this.context = context
    this.setupEventHandlers()
  }

  private setupEventHandlers(): void {
    if (!this.context) return

    // 键盘高度实时变化处理器（每一帧都会触发）
    this.keyboardHeightChangeHandler = (event: Event) => {
      const keyboardEvent = event as KeyboardEvent
      const height = keyboardEvent.detail?.height || 0
      const heightPx = keyboardEvent.detail?.heightPx || 0

      this.context!.setKeyboardHeight(height)
      console.log('[AndroidKeyboard] 键盘高度变化:', height, 'dp,', heightPx, 'px')
    }

    // 键盘显示处理器
    this.keyboardShowHandler = (event: Event) => {
      const keyboardEvent = event as KeyboardEvent
      const height = keyboardEvent.detail?.height || 0
      console.log('[AndroidKeyboard] 键盘显示，高度:', height)
    }

    // 键盘隐藏处理器
    this.keyboardHideHandler = () => {
      console.log('[AndroidKeyboard] 键盘隐藏')
    }

    // 键盘动画开始处理器
    this.keyboardAnimationStartHandler = () => {
      console.log('[AndroidKeyboard] 键盘动画开始')
      this.context!.keyboardAnimation.value = true
    }

    // 键盘动画结束处理器
    this.keyboardAnimationEndHandler = () => {
      console.log('[AndroidKeyboard] 键盘动画结束')
      this.context!.keyboardAnimation.value = false
    }
  }

  listen(): void {
    if (!this.keyboardHeightChangeHandler) {
      console.warn('[AndroidKeyboard] 事件处理器未初始化')
      return
    }

    // 监听键盘高度实时变化事件（每一帧）
    window.addEventListener('keyboardHeightChange', this.keyboardHeightChangeHandler)
    // 监听键盘显示事件
    window.addEventListener('keyboardDidShow', this.keyboardShowHandler!)
    // 监听键盘隐藏事件
    window.addEventListener('keyboardDidHide', this.keyboardHideHandler!)
    // 监听键盘动画开始事件
    window.addEventListener('keyboardAnimationStart', this.keyboardAnimationStartHandler!)
    // 监听键盘动画结束事件
    window.addEventListener('keyboardAnimationEnd', this.keyboardAnimationEndHandler!)

    console.log('[AndroidKeyboard] 键盘事件监听已启动')
  }

  unListen(): void {
    if (!this.keyboardHeightChangeHandler) {
      return
    }

    // 移除所有键盘事件监听
    window.removeEventListener('keyboardHeightChange', this.keyboardHeightChangeHandler)
    window.removeEventListener('keyboardDidShow', this.keyboardShowHandler!)
    window.removeEventListener('keyboardDidHide', this.keyboardHideHandler!)
    window.removeEventListener('keyboardAnimationStart', this.keyboardAnimationStartHandler!)
    window.removeEventListener('keyboardAnimationEnd', this.keyboardAnimationEndHandler!)

    console.log('[AndroidKeyboard] 键盘事件监听已移除')
  }
}
