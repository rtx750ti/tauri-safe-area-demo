import { invoke } from '@tauri-apps/api/core'

// 导出类型
export type {
  KeyboardEventDetail,
  KeyboardEvent,
  KeyboardAdapter,
  KeyboardAdapterContext,
  Insets,
  SafeAreaChangeCallback,
  KeyboardHeightChangeCallback,
} from './adapter/types'

// 导出核心类
export { SafeArea } from './SafeArea'

// 导出适配器
export { createKeyboardAdapter } from './adapter'
export { AndroidKeyboardAdapter } from './adapter/android'
export { IOSKeyboardAdapter } from './adapter/ios'

// 导出 Vue 管理器
export { SafeAreaManager } from './components/SafeAreaManager'

// 保留原有的 ping 函数（示例）
export async function ping(value: string): Promise<string | null> {
  return await invoke<{value?: string}>('plugin:safe-area|ping', {
    payload: {
      value,
    },
  }).then((r) => (r.value ? r.value : null));
}
