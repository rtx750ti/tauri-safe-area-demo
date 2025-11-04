import type { KeyboardAdapter, KeyboardAdapterContext } from './types'

/**
 * iOS 键盘适配器
 * TODO: 实现 iOS 键盘监听逻辑
 */
export class IOSKeyboardAdapter implements KeyboardAdapter {
  private context: KeyboardAdapterContext | null = null

  init(context: KeyboardAdapterContext): void {
    this.context = context
    console.log('[IOSKeyboard] 适配器已初始化（待实现）')
  }

  listen(): void {
    console.log('[IOSKeyboard] 键盘事件监听已启动（待实现）')
    // TODO: 实现 iOS 键盘监听逻辑
  }

  unListen(): void {
    console.log('[IOSKeyboard] 键盘事件监听已移除（待实现）')
    // TODO: 实现 iOS 键盘监听清理逻辑
  }
}
