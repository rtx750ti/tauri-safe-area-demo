import type { KeyboardAdapter } from './types'
import { AndroidKeyboardAdapter } from './android'
import { IOSKeyboardAdapter } from './ios'

export * from './types'

/**
 * 检测当前平台
 */
function detectPlatform(): 'android' | 'ios' | 'unknown' {
  const userAgent = navigator.userAgent.toLowerCase()
  
  if (userAgent.includes('android')) {
    return 'android'
  }
  
  if (userAgent.includes('iphone') || userAgent.includes('ipad') || userAgent.includes('ipod')) {
    return 'ios'
  }
  
  return 'unknown'
}

/**
 * 创建键盘适配器
 * 根据当前平台自动选择合适的适配器
 */
export function createKeyboardAdapter(): KeyboardAdapter {
  const platform = detectPlatform()
  
  console.log('[KeyboardAdapter] 检测到平台:', platform)
  
  switch (platform) {
    case 'android':
      return new AndroidKeyboardAdapter()
    case 'ios':
      return new IOSKeyboardAdapter()
    default:
      console.warn('[KeyboardAdapter] 未知平台，使用 Android 适配器作为默认')
      return new AndroidKeyboardAdapter()
  }
}

