package com.kazai.tauri_safe_area_demo

class MainActivity : TauriActivity() {
    // 所有的键盘监听和安全区域逻辑已经移到 tauri-plugin-safe-area 插件中
    // 插件会自动处理 onCreate 和 onWebViewCreate 的逻辑
}
