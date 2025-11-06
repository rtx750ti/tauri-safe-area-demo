// 键盘事件详情接口
export interface KeyboardEventDetail {
  height: number // dp 单位的高度
  heightPx?: number // px 单位的高度（可选）
}

// 自定义键盘事件接口
export interface KeyboardEvent extends Event {
  detail: KeyboardEventDetail
}

// 键盘适配器接口
export interface KeyboardAdapter {
  // 初始化适配器
  init(context: KeyboardAdapterContext): void
  
  // 开始监听键盘事件
  listen(): void
  
  // 停止监听键盘事件
  unListen(): void
}

// 键盘适配器上下文
export interface KeyboardAdapterContext {
  // 键盘高度
  keyboardHeight: number
  // 键盘是否正在动画
  keyboardAnimation: boolean
  
  // 设置键盘高度的方法
  setKeyboardHeight: (height: number) => void
  // 设置键盘动画状态的方法
  setKeyboardAnimation: (animating: boolean) => void
}

// 安全区域 Insets 接口
export interface Insets {
  top: number
  bottom: number
  left: number
  right: number
}

// 安全区域变化回调
export type SafeAreaChangeCallback = (insets: Insets) => void

// 键盘高度变化回调
export type KeyboardHeightChangeCallback = (height: number) => void

