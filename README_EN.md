# Tauri Safe Area Demo

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Tauri](https://img.shields.io/badge/Tauri-2.0-blue)](https://tauri.app/)
[![Vue](https://img.shields.io/badge/Vue-3.x-green)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)

A complete Tauri safe area and keyboard handling solution for Android and iOS platforms. Provides responsive safe area spacer components that perfectly handle notch screens, rounded corners, and keyboard popup scenarios.

English | [简体中文](./README.md)

## ✨ Features

- 🎯 **Four Direction Support** - Supports top, bottom, left, and right safe areas
- 🎨 **Three Working Modes** - Layout, Keyboard, and Hybrid modes
- 📱 **Perfect Mobile Adaptation** - Supports notch screens, rounded corners, landscape, and more
- ⌨️ **Keyboard Animation Sync** - Frame-by-frame keyboard animation monitoring for perfect following effect
- 🔌 **Adapter Pattern** - Platform-specific code isolation, easy to extend
- 💪 **TypeScript** - Complete type definitions and type safety
- 🎭 **Reactive Design** - Based on Vue 3 Composition API
- 🎬 **Smooth Animation** - Intelligent animation system consistent with system keyboard animation
- 🛠️ **Ready to Use** - Complete Vue components, simple and easy to use

## 📦 Installation

```bash
# Clone the project
git clone https://github.com/yourusername/tauri-safe-area-demo.git
cd tauri-safe-area-demo

# Install dependencies
npm install

# Development mode
npm run tauri dev

# Build
npm run tauri build
```

## 🚀 Quick Start

### 1. Basic Setup

Initialize SafeArea in `main.ts`:

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import { SafeArea } from './safe-area/SafeArea'

// Create SafeArea instance
const safeArea = new SafeArea()
safeArea.init()
safeArea.listen()

// Create Vue app and provide SafeArea instance
const app = createApp(App)
app.provide('safeArea', safeArea)
app.mount('#app')

export { safeArea }
```

### 2. Use Component

```vue
<template>
  <div class="flex flex-col h-100vh">
    <!-- Top safe area -->
    <SafeAreaSpacer direction="top" mode="layout" class="bg-blue-500" />
    
    <!-- Main content -->
    <div class="flex-1 overflow-auto">
      <input type="text" placeholder="Enter content" />
    </div>
    
    <!-- Bottom safe area (hybrid mode: auto handle keyboard) -->
    <SafeAreaSpacer direction="bottom" mode="hybrid" class="bg-yellow-500" />
  </div>
</template>

<script setup lang="ts">
import { SafeAreaSpacer } from './safe-area/components'
</script>
```

## 📖 Documentation

### SafeAreaSpacer Component

#### Props

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `direction` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Safe area direction |
| `mode` | `'layout' \| 'keyboard' \| 'hybrid'` | `'layout'` | Working mode |
| `enableAnimation` | `boolean` | `true` | Enable animation |
| `animationDuration` | `number` | `300` | Animation duration (ms) |

#### Working Modes

- **Layout Mode** - Only responds to safe area changes, suitable for top status bar, bottom navigation bar, etc.
- **Keyboard Mode** - Only responds to keyboard height changes, suitable for placeholders above input fields
- **Hybrid Mode** - Mixed mode, takes the maximum of safe area and keyboard height, suitable for chat interfaces, forms, etc.

For detailed documentation, see:
- [Component Documentation](./src/safe-area/components/README.md)
- [Architecture Design](./docs/ARCHITECTURE.md)

## 🏗️ Architecture

The project uses a layered architecture design:

```
src/safe-area/
├── SafeArea.ts              # Core class (platform-agnostic)
├── adapter/                 # Adapter layer
│   ├── types.ts            # Interface definitions
│   ├── index.ts            # Adapter factory
│   ├── android.ts          # Android adapter
│   └── ios.ts              # iOS adapter
└── components/             # Vue components
    ├── SafeArea.vue        # SafeAreaSpacer component
    ├── index.ts            # Component exports
    └── README.md           # Component documentation
```

### Core Features

1. **Adapter Pattern** - Platform-specific code isolation, easy to extend
2. **Reactive State** - Based on Vue 3 Ref, auto-update
3. **Frame-by-Frame Monitoring** - Uses `WindowInsetsAnimationCompat` to monitor each frame of keyboard animation
4. **Smart Animation** - Uses frame-by-frame updates during keyboard animation, CSS transition otherwise

## 🎯 Use Cases

### 1. Chat Application

```vue
<SafeAreaSpacer direction="bottom" mode="hybrid" />
```

Automatically expands when keyboard pops up, ensuring input field stays above keyboard.

### 2. Form Page

```vue
<SafeAreaSpacer direction="bottom" mode="keyboard" />
```

Only responds to keyboard, not affected by bottom safe area.

### 3. Navigation Bar

```vue
<SafeAreaSpacer direction="top" mode="layout" class="bg-blue-600" />
<SafeAreaSpacer direction="bottom" mode="layout" class="bg-blue-600" />
```

Perfect adaptation for notch screens, rounded corners, and other devices.

## 🔧 Tech Stack

- **Frontend Framework**: Vue 3 + TypeScript
- **Build Tool**: Vite
- **Styling**: UnoCSS
- **Cross-platform**: Tauri 2.0
- **Android**: Kotlin + WindowInsetsAnimationCompat
- **iOS**: Swift (to be implemented)

## 📱 Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| Android | ✅ Full Support | Uses WindowInsetsAnimationCompat |
| iOS | 🚧 To Be Implemented | Adapter interface reserved |
| Web | ⚠️ Partial Support | No native keyboard events |

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork this repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed contribution guidelines

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](./LICENSE) file for details

## 🙏 Acknowledgments

- [Tauri](https://tauri.app/) - Excellent cross-platform framework
- [Vue.js](https://vuejs.org/) - Progressive JavaScript framework
- [UnoCSS](https://unocss.dev/) - Instant on-demand atomic CSS engine
- [WindowInsetsCompat](https://developer.android.com/reference/androidx/core/view/WindowInsetsCompat) - Android window insets API

## 📮 Contact

- Submit Issue: [GitHub Issues](https://github.com/yourusername/tauri-safe-area-demo/issues)

## 🌟 Star History

If this project helps you, please give it a ⭐️!

## 💻 Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)

