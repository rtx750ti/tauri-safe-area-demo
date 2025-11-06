import { ref, type Ref } from 'vue'
import { SafeArea } from '../SafeArea'
import type { Insets } from '../adapter/types'

/**
 * SafeArea 管理器
 * 将核心 SafeArea 类包装为 Vue 响应式
 */
export class SafeAreaManager {
  // Vue 响应式属性
  top: Ref<number>
  bottom: Ref<number>
  left: Ref<number>
  right: Ref<number>
  keyboardHeight: Ref<number>
  keyboardAnimation: Ref<boolean>

  // 核心实例
  private core: SafeArea

  // 取消监听函数
  private unsubscribeSafeArea: (() => void) | null = null
  private unsubscribeKeyboard: (() => void) | null = null

  constructor() {
    // 初始化响应式属性
    this.top = ref(0)
    this.bottom = ref(0)
    this.left = ref(0)
    this.right = ref(0)
    this.keyboardHeight = ref(0)
    this.keyboardAnimation = ref(false)

    // 创建核心实例
    this.core = new SafeArea()

    // 监听安全区域变化
    this.unsubscribeSafeArea = this.core.onSafeAreaChange((insets: Insets) => {
      this.top.value = insets.top
      this.bottom.value = insets.bottom
      this.left.value = insets.left
      this.right.value = insets.right
    })

    // 监听键盘高度变化
    this.unsubscribeKeyboard = this.core.onKeyboardHeightChange((height: number) => {
      this.keyboardHeight.value = height
    })

    // 同步键盘动画状态（通过轮询，因为核心类没有提供动画状态的回调）
    this.syncKeyboardAnimation()
  }

  /**
   * 同步键盘动画状态
   */
  private syncKeyboardAnimation(): void {
    const checkAnimation = () => {
      this.keyboardAnimation.value = this.core.keyboardAnimation
      requestAnimationFrame(checkAnimation)
    }
    checkAnimation()
  }

  /**
   * 初始化
   */
  async init(): Promise<void> {
    await this.core.init()
    // 同步初始值
    this.top.value = this.core.top
    this.bottom.value = this.core.bottom
    this.left.value = this.core.left
    this.right.value = this.core.right
    this.keyboardHeight.value = this.core.keyboardHeight
    this.keyboardAnimation.value = this.core.keyboardAnimation
  }

  /**
   * 开始监听
   */
  listen(): void {
    this.core.listen()
  }

  /**
   * 停止监听
   */
  async unListen(): Promise<void> {
    // 取消回调监听
    if (this.unsubscribeSafeArea) {
      this.unsubscribeSafeArea()
      this.unsubscribeSafeArea = null
    }
    if (this.unsubscribeKeyboard) {
      this.unsubscribeKeyboard()
      this.unsubscribeKeyboard = null
    }

    // 停止核心监听
    await this.core.unListen()
  }

  /**
   * 获取安全区域 Insets
   */
  async getSafeAreaInsets(): Promise<Insets> {
    return await this.core.getSafeAreaInsets()
  }
}

