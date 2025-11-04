<template>
  <div
    ref="safeAreaRef"
    class="safe-area-spacer"
    :style="spacerStyle"
  ></div>
</template>

<script setup lang="ts">
import { computed, ref, watch, inject } from 'vue'
import type { SafeArea as SafeAreaClass } from '../SafeArea'

// Props 定义
interface Props {
  // 方向：top | bottom | left | right
  direction?: 'top' | 'bottom' | 'left' | 'right'
  // 模式：layout（只安全区）| keyboard（只键盘）| hybrid（混合）
  mode?: 'layout' | 'keyboard' | 'hybrid'
  // 是否启用动画（默认 true）
  enableAnimation?: boolean
  // 动画时长（ms，默认 300）
  animationDuration?: number
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'bottom',
  mode: 'layout',
  enableAnimation: true,
  animationDuration: 300,
})

// 注入 SafeArea 实例
const safeArea = inject<SafeAreaClass>('safeArea')

if (!safeArea) {
  console.error('[SafeAreaSpacer] SafeArea 实例未注入，请在 main.ts 中提供')
}

// 组件引用
const safeAreaRef = ref<HTMLElement | null>(null)

// 计算当前方向的安全区域值
const layoutValue = computed(() => {
  if (!safeArea) return 0

  switch (props.direction) {
    case 'top':
      return safeArea.top.value
    case 'bottom':
      return safeArea.bottom.value
    case 'left':
      return safeArea.left.value
    case 'right':
      return safeArea.right.value
    default:
      return 0
  }
})

// 键盘高度（只在 bottom 方向有效）
const keyboardValue = computed(() => {
  if (!safeArea) return 0
  // 键盘只影响底部
  return props.direction === 'bottom' ? safeArea.keyboardHeight.value : 0
})

// 键盘是否正在动画
const isKeyboardAnimating = computed(() => {
  if (!safeArea) return false
  return safeArea.keyboardAnimation.value
})

// 计算最终的尺寸值
const finalValue = computed(() => {
  switch (props.mode) {
    case 'layout':
      // 只使用安全区域
      return layoutValue.value

    case 'keyboard':
      // 只使用键盘高度
      return keyboardValue.value

    case 'hybrid':
      // 混合模式：取键盘和安全区域的最大值
      return Math.max(layoutValue.value, keyboardValue.value)

    default:
      return 0
  }
})

// 计算样式
const spacerStyle = computed(() => {
  const isHorizontal = props.direction === 'left' || props.direction === 'right'
  const size = `${finalValue.value}px`

  // 是否需要 CSS 动画
  // 如果键盘正在动画，不需要 CSS transition（因为已经是逐帧更新）
  // 如果键盘没有动画，且启用了动画，则使用 CSS transition
  const needTransition = props.enableAnimation && !isKeyboardAnimating.value

  const style: Record<string, string> = {
    width: isHorizontal ? size : '100%',
    height: isHorizontal ? '100%' : size,
    flexShrink: '0',
  }

  if (needTransition) {
    const property = isHorizontal ? 'width' : 'height'
    style.transition = `${property} ${props.animationDuration}ms ease-out`
  }

  return style
})

// 调试日志
if (import.meta.env.DEV) {
  watch(
    () => finalValue.value,
    (newValue, oldValue) => {
      console.log(
        `[SafeAreaSpacer] ${props.direction} ${props.mode}:`,
        `${oldValue}px -> ${newValue}px`,
        `(layout: ${layoutValue.value}px, keyboard: ${keyboardValue.value}px, animating: ${isKeyboardAnimating.value})`
      )
    }
  )
}
</script>

<style scoped>
.safe-area-spacer {
  /* 占位元素，无背景 */
  pointer-events: none;
}
</style>