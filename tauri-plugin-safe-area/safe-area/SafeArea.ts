import { getInsets } from 'tauri-plugin-safe-area-insets'
import { createKeyboardAdapter } from './adapter'
import type {
  Insets,
  KeyboardAdapter,
  SafeAreaChangeCallback,
  KeyboardHeightChangeCallback
} from './adapter/types'

/**
 * SafeArea 核心类
 * 框架无关的实现，使用原生 JavaScript
 */
export class SafeArea {
  // 安全区域值
  private _top: number = 0
  private _bottom: number = 0
  private _left: number = 0
  private _right: number = 0
  
  // 键盘相关
  private _keyboardHeight: number = 0
  private _keyboardAnimation: boolean = false
  
  // 监听器
  private resizeObserver: ResizeObserver | null = null
  private resizeHandler: (() => void) | null = null
  private keyboardAdapter: KeyboardAdapter
  
  // 回调函数
  private safeAreaChangeCallbacks: Set<SafeAreaChangeCallback> = new Set()
  private keyboardHeightChangeCallbacks: Set<KeyboardHeightChangeCallback> = new Set()

  constructor() {
    // 创建键盘适配器
    this.keyboardAdapter = createKeyboardAdapter()

    // 初始化键盘适配器
    this.keyboardAdapter.init({
      keyboardHeight: this._keyboardHeight,
      keyboardAnimation: this._keyboardAnimation,
      setKeyboardHeight: this.setKeyboardHeight.bind(this),
      setKeyboardAnimation: this.setKeyboardAnimation.bind(this),
    })
  }

  // Getters
  get top(): number {
    return this._top
  }

  get bottom(): number {
    return this._bottom
  }

  get left(): number {
    return this._left
  }

  get right(): number {
    return this._right
  }

  get keyboardHeight(): number {
    return this._keyboardHeight
  }

  get keyboardAnimation(): boolean {
    return this._keyboardAnimation
  }

  /**
   * 初始化安全区域
   */
  async init(): Promise<void> {
    const insets = await this.getSafeAreaInsets()
    this.updateSafeAreaInsets(insets)
    this.setDocumentStyle()
  }

  /**
   * 设置键盘高度
   */
  setKeyboardHeight(height: number): void {
    this._keyboardHeight = height
    document.documentElement.style.setProperty('--keyboard-height', `${height}px`)
    
    // 触发键盘高度变化回调
    this.keyboardHeightChangeCallbacks.forEach(callback => callback(height))
  }

  /**
   * 设置键盘动画状态
   */
  setKeyboardAnimation(animating: boolean): void {
    this._keyboardAnimation = animating
  }

  /**
   * 设置文档样式变量
   */
  setDocumentStyle(): void {
    document.documentElement.style.setProperty('--safe-area-top', `${this._top}px`)
    document.documentElement.style.setProperty('--safe-area-bottom', `${this._bottom}px`)
    document.documentElement.style.setProperty('--safe-area-left', `${this._left}px`)
    document.documentElement.style.setProperty('--safe-area-right', `${this._right}px`)
  }

  /**
   * 更新安全区域值
   */
  updateSafeAreaInsets(insets: Insets): void {
    this._top = insets.top
    this._bottom = insets.bottom
    this._left = insets.left
    this._right = insets.right
    
    // 触发安全区域变化回调
    this.safeAreaChangeCallbacks.forEach(callback => callback(insets))
  }

  /**
   * 开始监听
   */
  listen(): void {
    this.startResizeListener()
    this.keyboardAdapter.listen()
  }

  /**
   * 停止监听
   */
  async unListen(): Promise<void> {
    this.stopResizeListener()
    this.keyboardAdapter.unListen()
    console.log('[SafeArea] 所有事件监听已移除')
  }

  /**
   * 启动窗口大小监听
   */
  private startResizeListener(): void {
    if (typeof window.ResizeObserver === 'function') {
      this.resizeObserver = new ResizeObserver(() => {
        setTimeout(async () => {
          console.log('[SafeArea] 窗口大小更新')
          const insets = await this.getSafeAreaInsets()
          this.updateSafeAreaInsets(insets)
          this.setDocumentStyle()
        }, 0)
      })
      this.resizeObserver.observe(document.documentElement)
    } else {
      // 向下兼容：使用 resize 事件
      this.resizeHandler = async () => {
        console.log('[SafeArea] 窗口大小更新')
        const insets = await this.getSafeAreaInsets()
        this.updateSafeAreaInsets(insets)
        this.setDocumentStyle()
      }
      window.addEventListener('resize', this.resizeHandler)
    }
  }

  /**
   * 停止窗口大小监听
   */
  private stopResizeListener(): void {
    if (this.resizeObserver) {
      this.resizeObserver.unobserve(document.documentElement)
      this.resizeObserver.disconnect()
      this.resizeObserver = null
    }
    
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler)
      this.resizeHandler = null
    }
  }

  /**
   * 获取安全区域 Insets
   */
  async getSafeAreaInsets(): Promise<Insets> {
    const insets = await getInsets()
    this.updateSafeAreaInsets(insets)
    return insets
  }

  /**
   * 添加安全区域变化监听器
   */
  onSafeAreaChange(callback: SafeAreaChangeCallback): () => void {
    this.safeAreaChangeCallbacks.add(callback)
    // 返回取消监听的函数
    return () => {
      this.safeAreaChangeCallbacks.delete(callback)
    }
  }

  /**
   * 添加键盘高度变化监听器
   */
  onKeyboardHeightChange(callback: KeyboardHeightChangeCallback): () => void {
    this.keyboardHeightChangeCallbacks.add(callback)
    // 返回取消监听的函数
    return () => {
      this.keyboardHeightChangeCallbacks.delete(callback)
    }
  }
}

