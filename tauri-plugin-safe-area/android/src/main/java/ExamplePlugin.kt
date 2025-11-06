package com.plugin.safearea

import android.app.Activity
import android.os.Bundle
import android.webkit.WebView
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsAnimationCompat
import androidx.core.view.WindowInsetsCompat
import app.tauri.annotation.ActivityCallback
import app.tauri.annotation.Command
import app.tauri.annotation.InvokeArg
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.JSObject
import app.tauri.plugin.Plugin
import app.tauri.plugin.Invoke
import kotlin.math.roundToInt

@InvokeArg
class PingArgs {
  var value: String? = null
}

@TauriPlugin
class ExamplePlugin(private val activity: Activity): Plugin(activity) {
    private val implementation = Example()
    private var lastKeyboardHeight = 0

    init {
        // 全屏 Edge-to-Edge
        WindowCompat.setDecorFitsSystemWindows(activity.window, false)
        android.util.Log.d("SafeAreaPlugin", "Plugin initialized, Edge-to-Edge enabled")
    }

    @Command
    fun ping(invoke: Invoke) {
        val args = invoke.parseArgs(PingArgs::class.java)

        val ret = JSObject()
        ret.put("value", implementation.pong(args.value ?: "default value :("))
        invoke.resolve(ret)
    }

    override fun load(webView: WebView) {
        super.load(webView)
        android.util.Log.d("SafeAreaPlugin", "load() called, setting up keyboard listeners")
        val density = activity.resources.displayMetrics.density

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
                        android.util.Log.d("SafeAreaPlugin", "键盘高度变化: $heightDp dp, $imeHeight px")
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
