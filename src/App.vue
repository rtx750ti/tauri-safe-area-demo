<template>
  <div class="flex flex-col h-100vh bg-gray-100">
    <!-- 顶部安全区 -->
    <SafeAreaSpacer direction="top" mode="layout" class="bg-blue-500" />

    <!-- 主内容区 -->
    <div class="flex-1 flex flex-col items-center justify-center p-4 overflow-auto">
      <h1 class="text-2xl font-bold mb-4">SafeArea 测试</h1>

      <div class="space-y-4 w-full max-w-md">
        <div class="bg-white p-4 rounded shadow">
          <h2 class="font-bold mb-2">布局模式测试</h2>
          <p class="text-sm text-gray-600">顶部蓝色条 = 顶部安全区</p>
          <p class="text-sm text-gray-600">底部绿色条 = 底部安全区</p>
        </div>

        <div class="bg-white p-4 rounded shadow">
          <h2 class="font-bold mb-2">键盘模式测试</h2>
          <input
            type="text"
            placeholder="点击输入，测试键盘"
            class="w-90% px-3 py-2 border rounded"
          />
        </div>

        <div class="bg-white p-4 rounded shadow">
          <h2 class="font-bold mb-2">混合模式测试</h2>
          <p class="text-sm text-gray-600">底部黄色条会随键盘或安全区变化</p>
          <input
            type="text"
            placeholder="点击输入，测试混合模式"
            class="w-90%  px-3 py-2 border rounded mt-2"
          />
        </div>
      </div>
    </div>

    <!-- 底部安全区（布局模式） -->
    <!-- <SafeAreaSpacer direction="bottom" mode="layout" class="bg-green-500" /> -->

    <!-- 底部键盘占位（混合模式） - 用于测试 -->
    <SafeAreaSpacer direction="bottom" mode="hybrid" class="bg-yellow-500" />
  </div>
</template>

<script setup lang="ts">
import SafeAreaSpacer from 'tauri-plugin-safe-area-api/safe-area/components/SafeAreaSpacer.vue'
</script>

<style lang="scss"></style>
