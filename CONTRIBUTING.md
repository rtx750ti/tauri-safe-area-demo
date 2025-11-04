# 贡献指南

感谢你考虑为 Tauri Safe Area Demo 做出贡献！

## 行为准则

本项目采用贡献者公约行为准则。参与本项目即表示你同意遵守其条款。

## 如何贡献

### 报告 Bug

如果你发现了 bug，请创建一个 issue 并包含以下信息：

- **清晰的标题和描述**
- **复现步骤**
- **预期行为**
- **实际行为**
- **截图**（如果适用）
- **环境信息**：
  - 操作系统和版本
  - Tauri 版本
  - Node.js 版本
  - 设备型号（如果是移动端问题）

### 提出新功能

如果你有新功能的想法：

1. 先检查 [Issues](https://github.com/yourusername/tauri-safe-area-demo/issues) 确保没有重复
2. 创建一个 issue 描述你的想法
3. 等待维护者的反馈
4. 如果获得批准，你可以开始实现

### 提交代码

#### 开发流程

1. **Fork 仓库**

   点击右上角的 "Fork" 按钮

2. **克隆你的 Fork**

   ```bash
   git clone https://github.com/your-username/tauri-safe-area-demo.git
   cd tauri-safe-area-demo
   ```

3. **创建分支**

   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

4. **安装依赖**

   ```bash
   npm install
   ```

5. **进行更改**

   - 遵循现有的代码风格
   - 添加必要的测试
   - 更新文档

6. **测试你的更改**

   ```bash
   npm run tauri dev
   ```

7. **提交更改**

   ```bash
   git add .
   git commit -m "feat: add some feature"
   ```

   提交信息格式请参考 [Conventional Commits](https://www.conventionalcommits.org/)

8. **推送到你的 Fork**

   ```bash
   git push origin feature/your-feature-name
   ```

9. **创建 Pull Request**

   - 访问原仓库
   - 点击 "New Pull Request"
   - 选择你的分支
   - 填写 PR 描述

#### 提交信息规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行的变动）
- `refactor`: 重构（既不是新增功能，也不是修改 bug 的代码变动）
- `perf`: 性能优化
- `test`: 增加测试
- `chore`: 构建过程或辅助工具的变动

示例：

```
feat: add iOS keyboard adapter
fix: resolve keyboard height calculation issue
docs: update README with new examples
```

#### 代码风格

- 使用 TypeScript
- 遵循 ESLint 规则
- 使用 2 空格缩进
- 使用单引号
- 添加适当的注释
- 保持代码简洁易读

#### Pull Request 检查清单

在提交 PR 之前，请确保：

- [ ] 代码遵循项目的代码风格
- [ ] 已添加必要的注释
- [ ] 已更新相关文档
- [ ] 所有测试通过
- [ ] 没有引入新的警告
- [ ] PR 标题清晰描述了更改内容
- [ ] PR 描述中包含了更改的详细说明

### 文档贡献

文档改进同样重要！你可以：

- 修复拼写错误
- 改进措辞
- 添加示例
- 翻译文档

### 添加新的平台适配器

如果你想为新平台（如 iOS）添加适配器：

1. 在 `src/safe-area/adapter/` 目录下创建新文件
2. 实现 `KeyboardAdapter` 接口
3. 在 `adapter/index.ts` 中注册新适配器
4. 添加平台检测逻辑
5. 更新文档

示例结构：

```typescript
// src/safe-area/adapter/ios.ts
import type { KeyboardAdapter, KeyboardAdapterContext } from './types'

export class IOSKeyboardAdapter implements KeyboardAdapter {
  private context: KeyboardAdapterContext | null = null

  init(context: KeyboardAdapterContext): void {
    this.context = context
    // 初始化逻辑
  }

  listen(): void {
    // 监听 iOS 键盘事件
  }

  unListen(): void {
    // 清理监听器
  }
}
```

## 开发环境设置

### 前置要求

- Node.js 18+
- Rust 1.70+
- Android Studio（用于 Android 开发）
- Xcode（用于 iOS 开发，仅 macOS）

### 设置步骤

1. 安装 Tauri CLI

   ```bash
   npm install -g @tauri-apps/cli
   ```

2. 安装依赖

   ```bash
   npm install
   ```

3. 运行开发服务器

   ```bash
   npm run tauri dev
   ```

### Android 开发

1. 安装 Android Studio
2. 配置 Android SDK
3. 创建模拟器或连接真机
4. 运行：

   ```bash
   npm run tauri android dev
   ```

### iOS 开发（仅 macOS）

1. 安装 Xcode
2. 安装 iOS 模拟器
3. 运行：

   ```bash
   npm run tauri ios dev
   ```

## 项目结构

```
tauri-safe-area-demo/
├── src/                          # 前端源代码
│   ├── safe-area/               # 安全区域核心代码
│   │   ├── SafeArea.ts         # 核心类
│   │   ├── adapter/            # 平台适配器
│   │   │   ├── types.ts       # 接口定义
│   │   │   ├── index.ts       # 适配器工厂
│   │   │   ├── android.ts     # Android 适配器
│   │   │   └── ios.ts         # iOS 适配器
│   │   └── components/         # Vue 组件
│   │       ├── SafeArea.vue   # SafeAreaSpacer 组件
│   │       ├── index.ts       # 组件导出
│   │       └── README.md      # 组件文档
│   ├── App.vue                 # 主应用组件
│   └── main.ts                 # 应用入口
├── src-tauri/                   # Tauri 后端代码
│   └── gen/android/            # Android 原生代码
│       └── app/src/main/java/
│           └── MainActivity.kt # Android 主活动
├── docs/                        # 文档
├── README.md                    # 项目说明
├── CONTRIBUTING.md             # 贡献指南
└── LICENSE                     # 许可证
```

## 测试

目前项目主要通过手动测试。我们欢迎添加自动化测试的贡献！

### 手动测试清单

- [ ] 顶部安全区显示正确
- [ ] 底部安全区显示正确
- [ ] 左右安全区显示正确（横屏）
- [ ] 键盘弹出时高度正确
- [ ] 键盘收起时高度恢复
- [ ] 动画流畅
- [ ] 混合模式工作正常
- [ ] 在不同设备上测试（刘海屏、圆角屏等）

## 发布流程

（仅维护者）

1. 更新版本号
2. 更新 CHANGELOG
3. 创建 Git tag
4. 推送到 GitHub
5. 创建 Release

## 获得帮助

如果你有任何问题：

- 查看 [文档](./README.md)
- 搜索 [已有 Issues](https://github.com/yourusername/tauri-safe-area-demo/issues)
- 创建新 Issue

## 许可证

通过贡献代码，你同意你的贡献将在 Apache License 2.0 下授权。

## 致谢

感谢所有贡献者！你们的努力让这个项目变得更好。

