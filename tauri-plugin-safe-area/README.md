# Tauri Plugin Safe Area

一个用于 Tauri 移动应用的安全区域和键盘管理插件，支持 Android 和 iOS 平台。

## 功能特性

- ✅ **安全区域监听** - 自动获取设备的安全区域（刘海屏、圆角屏等）
- ✅ **键盘高度监听** - 实时监听键盘弹出/收起及高度变化
- ✅ **键盘动画监听** - 监听键盘动画的每一帧，实现平滑过渡
- ✅ **框架无关** - 核心 API 不依赖任何前端框架
- ✅ **Vue 集成** - 提供 Vue 3 响应式包装器和组件
- ✅ **TypeScript 支持** - 完整的类型定义

## 安装

### 1. 添加依赖

在你的 Tauri 项目根目录的 `package.json` 中添加：

```json
{
  "dependencies": {
    "tauri-plugin-safe-area-api": "file:../tauri-plugin-safe-area"
  }
}
```

或者使用 pnpm：

```bash
pnpm add file:../tauri-plugin-safe-area
```

### 2. Rust 端配置

在 `src-tauri/Cargo.toml` 中添加插件依赖：

```toml
[target."cfg(any(target_os = \"android\", target_os = \"ios\"))".dependencies]
tauri-plugin-safe-area = { path = "../tauri-plugin-safe-area" }
```

在 `src-tauri/src/lib.rs` 中注册插件：

```rust
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    #[cfg(mobile)]
    {
        tauri::Builder::default()
            .plugin(tauri_plugin_safe_area::init())  // 注册插件
            .run(tauri::generate_context!())
            .expect("error while running tauri application");
    }
}
```

### 3. 配置权限

在 `src-tauri/capabilities/default.json` 中添加插件权限：

```json
{
  "permissions": [
    "safe-area:default"
  ]
}
```

### 4. Android 配置

#### 4.1 AndroidManifest.xml 配置

在 `src-tauri/gen/android/app/src/main/AndroidManifest.xml` 中，确保 MainActivity 的 `windowSoftInputMode` 设置为 `adjustNothing`：

```xml
<activity
    android:name=".MainActivity"
    android:windowSoftInputMode="adjustNothing"
    android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
    android:launchMode="singleTask">
</activity>
```

**⚠️ 重要：** 必须设置为 `adjustNothing`，否则键盘监听将无法正常工作。

#### 4.2 简化 MainActivity

插件会自动处理所有的键盘监听和安全区域逻辑，你的 `MainActivity.kt` 可以保持为空类：

```kotlin
package com.your.app

class MainActivity : TauriActivity() {
    // 所有的键盘监听和安全区域逻辑已经由插件处理
}
```

## 使用方法

### 基础用法（框架无关）

```typescript
import { SafeArea } from 'tauri-plugin-safe-area-api'

// 创建实例
const safeArea = new SafeArea()

// 初始化
await safeArea.init()

// 开始监听
safeArea.listen()

// 监听安全区域变化
safeArea.onSafeAreaChange((insets) => {
  console.log('安全区域:', insets)
  // { top: 44, bottom: 34, left: 0, right: 0 }
})

// 监听键盘高度变化
safeArea.onKeyboardHeightChange((height) => {
  console.log('键盘高度:', height)
})

// 获取当前值
console.log('顶部安全区:', safeArea.top)
console.log('底部安全区:', safeArea.bottom)
console.log('键盘高度:', safeArea.keyboardHeight)
console.log('键盘动画中:', safeArea.keyboardAnimation)

// 停止监听
await safeArea.unListen()
```

### Vue 3 集成

#### 1. 在 main.ts 中初始化

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import { SafeAreaManager } from 'tauri-plugin-safe-area-api'

// 创建 SafeArea 实例
const safeArea = new SafeAreaManager()
safeArea.init()
safeArea.listen()

// 创建 Vue 应用并提供 SafeArea 实例
const app = createApp(App)
app.provide('safeArea', safeArea)
app.mount('#app')

export { safeArea }
```

#### 2. 在组件中使用

```vue
<script setup lang="ts">
import { inject } from 'vue'
import type { SafeAreaManager } from 'tauri-plugin-safe-area-api'

const safeArea = inject<SafeAreaManager>('safeArea')

// 使用响应式数据
console.log(safeArea?.top.value)        // 顶部安全区
console.log(safeArea?.bottom.value)     // 底部安全区
console.log(safeArea?.keyboardHeight.value)  // 键盘高度
</script>
```

#### 3. 使用 SafeAreaSpacer 组件

```vue
<template>
  <div class="app">
    <!-- 顶部安全区占位 -->
    <SafeAreaSpacer direction="top" mode="layout" class="bg-blue" />
    
    <!-- 主内容 -->
    <div class="content">
      <input type="text" placeholder="点击输入测试键盘" />
    </div>
    
    <!-- 底部安全区 + 键盘占位（混合模式） -->
    <SafeAreaSpacer direction="bottom" mode="hybrid" class="bg-yellow" />
  </div>
</template>

<script setup lang="ts">
import SafeAreaSpacer from 'tauri-plugin-safe-area-api/safe-area/components/SafeAreaSpacer.vue'
</script>
```

**SafeAreaSpacer 组件属性：**

- `direction`: `'top' | 'bottom' | 'left' | 'right'` - 方向
- `mode`: `'layout' | 'keyboard' | 'hybrid'` - 模式
  - `layout`: 只使用安全区域高度
  - `keyboard`: 只使用键盘高度
  - `hybrid`: 使用安全区域和键盘高度的最大值

## API 文档

### SafeArea（核心类）

#### 属性

- `top: number` - 顶部安全区域（px）
- `bottom: number` - 底部安全区域（px）
- `left: number` - 左侧安全区域（px）
- `right: number` - 右侧安全区域（px）
- `keyboardHeight: number` - 键盘高度（dp）
- `keyboardAnimation: boolean` - 键盘是否正在动画中

#### 方法

- `init(): Promise<void>` - 初始化，获取初始安全区域
- `listen(): void` - 开始监听安全区域和键盘变化
- `unListen(): Promise<void>` - 停止监听
- `onSafeAreaChange(callback): () => void` - 监听安全区域变化，返回取消监听函数
- `onKeyboardHeightChange(callback): () => void` - 监听键盘高度变化，返回取消监听函数
- `getSafeAreaInsets(): Promise<Insets>` - 获取当前安全区域

### SafeAreaManager（Vue 包装器）

继承 `SafeArea` 的所有方法，但属性变为 Vue 的 `Ref` 类型：

- `top: Ref<number>`
- `bottom: Ref<number>`
- `left: Ref<number>`
- `right: Ref<number>`
- `keyboardHeight: Ref<number>`
- `keyboardAnimation: Ref<boolean>`

## 注意事项

### Android

1. **必须设置 `windowSoftInputMode="adjustNothing"`**
   - 在 `AndroidManifest.xml` 中配置
   - 这样键盘弹出时不会自动调整布局，由插件接管控制

2. **Edge-to-Edge 全屏模式**
   - 插件会自动启用 Edge-to-Edge 模式
   - 确保你的布局考虑了安全区域

3. **键盘事件**
   - 插件监听以下事件：
     - `keyboardHeightChange` - 键盘高度实时变化（每一帧）
     - `keyboardDidShow` - 键盘显示完成
     - `keyboardDidHide` - 键盘隐藏完成
     - `keyboardAnimationStart` - 键盘动画开始
     - `keyboardAnimationEnd` - 键盘动画结束

### iOS

iOS 支持正在开发中。

## 目录结构

```
tauri-plugin-safe-area/
├── safe-area/                    # JavaScript/TypeScript 源码
│   ├── adapter/                  # 平台适配器
│   │   ├── android.ts           # Android 键盘适配器
│   │   ├── ios.ts               # iOS 键盘适配器
│   │   ├── index.ts             # 适配器工厂
│   │   └── types.ts             # 类型定义
│   ├── components/               # Vue 组件
│   │   ├── SafeAreaManager.ts   # Vue 响应式包装器
│   │   ├── SafeAreaSpacer.vue   # 安全区域占位组件
│   │   └── index.ts
│   ├── SafeArea.ts              # 核心类（框架无关）
│   └── index.ts                 # 主入口
├── android/                      # Android 原生代码
│   └── src/main/java/
│       └── ExamplePlugin.kt     # 插件主类
├── ios/                          # iOS 原生代码
├── src/                          # Rust 代码
└── dist-js/                      # 编译输出
```

## 许可证

MIT

