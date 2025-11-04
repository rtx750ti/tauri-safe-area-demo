package com.kazai.tauri_safe_area_demo

import android.os.Bundle
import android.view.View
import android.webkit.WebView
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsAnimationCompat
import androidx.core.view.WindowInsetsCompat
import kotlin.math.roundToInt

class MainActivity : TauriActivity() {
    // 记录上一次的键盘高度，用于判断是否发生变化
    private var lastKeyboardHeight = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // 全屏 Edge-to-Edge
        WindowCompat.setDecorFitsSystemWindows(window, false)
    }

    override fun onWebViewCreate(webView: WebView) {
        super.onWebViewCreate(webView)

        val density = resources.displayMetrics.density

        // 监听键盘动画的每一帧
        ViewCompat.setWindowInsetsAnimationCallback(
            webView,
            object : WindowInsetsAnimationCompat.Callback(DISPATCH_MODE_STOP) {
                override fun onProgress(
                    insets: WindowInsetsCompat,
                    runningAnimations: MutableList<WindowInsetsAnimationCompat>
                ): WindowInsetsCompat {
                    // 获取当前帧的键盘高度
                    val imeHeight = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
                    val heightDp = (imeHeight / density).roundToInt()

                    // 发送实时高度变化事件（动画的每一帧都会触发）
                    webView.post {
                        val heightChangeScript = """
                            window.dispatchEvent(new CustomEvent('keyboardHeightChange', {
                                detail: { height: $heightDp, heightPx: $imeHeight }
                            }));
                        """.trimIndent()
                        webView.evaluateJavascript(heightChangeScript, null)
                    }

                    return insets
                }

                override fun onStart(
                    animation: WindowInsetsAnimationCompat,
                    bounds: WindowInsetsAnimationCompat.BoundsCompat
                ): WindowInsetsAnimationCompat.BoundsCompat {
                    // 动画开始时触发
                    if (animation.typeMask and WindowInsetsCompat.Type.ime() != 0) {
                        webView.post {
                            val script = """
                                window.dispatchEvent(new CustomEvent('keyboardAnimationStart'));
                            """.trimIndent()
                            webView.evaluateJavascript(script, null)
                        }
                    }
                    return bounds
                }

                override fun onEnd(animation: WindowInsetsAnimationCompat) {
                    // 动画结束时触发
                    if (animation.typeMask and WindowInsetsCompat.Type.ime() != 0) {
                        webView.post {
                            val script = """
                                window.dispatchEvent(new CustomEvent('keyboardAnimationEnd'));
                            """.trimIndent()
                            webView.evaluateJavascript(script, null)
                        }
                    }
                }
            }
        )

        // 监听键盘状态变化（显示/隐藏）
        ViewCompat.setOnApplyWindowInsetsListener(webView) { view, insets ->
            val imeHeight = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
            val heightDp = (imeHeight / density).roundToInt()

            webView.post {
                if (imeHeight > 0 && lastKeyboardHeight == 0) {
                    // 键盘从隐藏到显示
                    val keyboardScript = """
                        window.dispatchEvent(new CustomEvent('keyboardDidShow', {
                            detail: { height: $heightDp, heightPx: $imeHeight }
                        }));
                    """.trimIndent()
                    webView.evaluateJavascript(keyboardScript, null)
                } else if (imeHeight == 0 && lastKeyboardHeight > 0) {
                    // 键盘从显示到隐藏
                    val keyboardScript = """
                        window.dispatchEvent(new CustomEvent('keyboardDidHide', {
                            detail: { height: 0, heightPx: 0 }
                        }));
                    """.trimIndent()
                    webView.evaluateJavascript(keyboardScript, null)
                }

                // 更新上一次的键盘高度
                lastKeyboardHeight = imeHeight
            }

            insets
        }

        // 主动请求初始 insets
        webView.post {
            ViewCompat.requestApplyInsets(webView)
        }
    }
}
