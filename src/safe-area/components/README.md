# SafeAreaSpacer 组件

一个响应式的安全区域占位组件，支持四个方向和多种模式。

## 功能特性

✅ 支持四个方向（top、bottom、left、right）  
✅ 三种工作模式（layout、keyboard、hybrid）  
✅ 自动响应安全区域和键盘变化  
✅ 平滑动画效果，与键盘动画保持一致  
✅ 完整的 TypeScript 类型支持  
✅ 使用 UnoCSS 样式

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `direction` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | 安全区域方向 |
| `mode` | `'layout' \| 'keyboard' \| 'hybrid'` | `'layout'` | 工作模式 |
| `enableAnimation` | `boolean` | `true` | 是否启用动画 |
| `animationDuration` | `number` | `300` | 动画时长（毫秒） |

## 工作模式说明

### 1. Layout 模式 (`mode="layout"`)
只响应安全区域变化，不响应键盘。

**适用场景：**
- 顶部状态栏占位
- 底部导航栏占位
- 刘海屏、圆角屏的边缘占位

**示例：**
```vue
<!-- 顶部安全区 -->
<SafeAreaSpacer direction="top" mode="layout" class="bg-blue-500" />

<!-- 底部安全区 -->
<SafeAreaSpacer direction="bottom" mode="layout" class="bg-green-500" />
```

### 2. Keyboard 模式 (`mode="keyboard"`)
只响应键盘高度变化，不响应安全区域。

**适用场景：**
- 输入框上方的占位
- 需要跟随键盘移动的元素

**注意：** 键盘只影响 `direction="bottom"` 的情况，其他方向键盘高度为 0。

**示例：**
```vue
<!-- 键盘占位 -->
<SafeAreaSpacer direction="bottom" mode="keyboard" class="bg-yellow-500" />
```

### 3. Hybrid 模式 (`mode="hybrid"`)
混合模式，同时响应安全区域和键盘变化。

**工作原理：**
- 默认使用安全区域高度
- 当键盘弹起时，如果键盘高度 > 安全区域高度，则使用键盘高度
- 键盘收起后，恢复使用安全区域高度
- 始终取两者的最大值

**适用场景：**
- 底部固定按钮（需要在键盘上方显示）
- 聊天输入框
- 表单提交按钮

**示例：**
```vue
<!-- 混合模式占位 -->
<SafeAreaSpacer direction="bottom" mode="hybrid" class="bg-purple-500" />
```

## 动画效果

组件会自动处理动画效果：

1. **键盘动画期间**：直接使用键盘帧高度，无需 CSS transition（已经是逐帧更新）
2. **非键盘动画期间**：使用 CSS transition 实现平滑过渡

这样可以确保动画效果与系统键盘动画保持一致。

## 完整示例

```vue
<template>
  <div class="flex flex-col h-100vh">
    <!-- 顶部安全区 -->
    <SafeAreaSpacer 
      direction="top" 
      mode="layout" 
      class="bg-blue-500" 
    />
    
    <!-- 主内容区 -->
    <div class="flex-1 overflow-auto">
      <input type="text" placeholder="输入内容" />
    </div>
    
    <!-- 底部固定按钮 -->
    <div class="bg-white p-4">
      <button class="w-full py-2 bg-blue-500 text-white rounded">
        提交
      </button>
    </div>
    
    <!-- 底部占位（混合模式：安全区 + 键盘） -->
    <SafeAreaSpacer 
      direction="bottom" 
      mode="hybrid" 
      :animation-duration="250"
    />
  </div>
</template>

<script setup lang="ts">
import { SafeAreaSpacer } from '@/safe-area/components'
</script>
```

## 调试

在开发模式下，组件会在控制台输出调试信息：

```
[SafeAreaSpacer] bottom hybrid: 0px -> 336px (layout: 34px, keyboard: 336px, animating: true)
```

包含以下信息：
- 方向和模式
- 高度变化（旧值 -> 新值）
- 当前的 layout 值和 keyboard 值
- 是否正在键盘动画

## 注意事项

1. **依赖注入**：组件依赖 `SafeArea` 实例，需要在 `main.ts` 中提供：
   ```ts
   const safeArea = new SafeArea()
   app.provide('safeArea', safeArea)
   ```

2. **键盘方向**：键盘只影响 `direction="bottom"` 的情况

3. **样式自定义**：组件本身是透明的，可以通过 class 添加背景色等样式

4. **性能**：组件使用 Vue 的响应式系统，性能开销很小

## 高级用法

### 禁用动画
```vue
<SafeAreaSpacer 
  direction="bottom" 
  mode="hybrid" 
  :enable-animation="false"
/>
```

### 自定义动画时长
```vue
<SafeAreaSpacer 
  direction="bottom" 
  mode="layout" 
  :animation-duration="500"
/>
```

### 左右安全区
```vue
<!-- 左侧安全区（横屏时） -->
<SafeAreaSpacer direction="left" mode="layout" class="bg-gray-200" />

<!-- 右侧安全区（横屏时） -->
<SafeAreaSpacer direction="right" mode="layout" class="bg-gray-200" />
```

