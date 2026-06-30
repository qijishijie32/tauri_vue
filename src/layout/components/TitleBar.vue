<template>
  <!--
    自定义无边框窗口标题栏
    - 左侧：应用 logo + 标题
    - 中间：可拖动区域（data-tauri-drag-region 属性使其可拖动窗口）
    - 右侧：最小化 / 最大化 / 关闭 按钮
  -->
  <div class="title-bar" data-tauri-drag-region>
    <!-- 左侧：Logo + 标题 -->
    <div class="title-bar__left">
      <img class="title-bar__logo" src="@/assets/logo.svg" alt="logo" />
      <span class="title-bar__title">{{ appTitle }}</span>
    </div>

    <!-- 中间拖动区域（撑满可用空间） -->
    <div class="title-bar__drag-region" data-tauri-drag-region></div>

    <!-- 右侧：窗口控制按钮 -->
    <div class="title-bar__controls">
      <!-- 最小化 -->
      <button class="ctrl-btn ctrl-btn--minimize" title="最小化" @click="handleMinimize">
        <i class="el-icon-minus"></i>
      </button>
      <!-- 最大化 / 还原 -->
      <button
        class="ctrl-btn ctrl-btn--maximize"
        :title="maximized ? '还原' : '最大化'"
        @click="handleToggleMaximize"
      >
        <i :class="maximized ? 'el-icon-copy-document' : 'el-icon-full-screen'"></i>
      </button>
      <!-- 关闭 -->
      <button class="ctrl-btn ctrl-btn--close" title="关闭" @click="handleClose">
        <i class="el-icon-close"></i>
      </button>
    </div>
  </div>
</template>

<script>
import { minimize, toggleMaximize, close, isMaximized } from '@/utils/tauri/window'

export default {
  name: 'TitleBar',
  data() {
    return {
      // 窗口是否处于最大化状态
      maximized: false,
    }
  },
  computed: {
    appTitle() {
      return import.meta.env.VITE_APP_TITLE || 'Tauri Vue2 框架'
    },
  },
  async mounted() {
    // 初始化获取最大化状态
    this.maximized = await isMaximized()
  },
  methods: {
    async handleMinimize() {
      await minimize()
    },
    async handleToggleMaximize() {
      await toggleMaximize()
      // 切换后更新状态
      this.maximized = await isMaximized()
    },
    async handleClose() {
      await close()
    },
  },
}
</script>

<style lang="scss" scoped>
.title-bar {
  display: flex;
  align-items: center;
  height: $titlebar-height;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  user-select: none; // 防止拖动时选中文字
  flex-shrink: 0;
  position: relative;
  z-index: 1001;

  &__left {
    display: flex;
    align-items: center;
    padding: 0 12px;
    gap: 8px;
    flex-shrink: 0;
  }

  &__logo {
    width: 24px;
    height: 24px;
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: #303133;
    white-space: nowrap;
  }

  // 中间拖动区域充满剩余空间
  &__drag-region {
    flex: 1;
    height: 100%;
    cursor: move; // 提示用户此区域可拖动
  }

  &__controls {
    display: flex;
    align-items: center;
    height: 100%;
    flex-shrink: 0;
  }
}

// 窗口控制按钮通用样式
.ctrl-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  cursor: pointer;
  color: #606266;
  font-size: 14px;
  transition: background-color 0.15s, color 0.15s;

  &:hover {
    background-color: #f2f3f5;
    color: #303133;
  }

  // 关闭按钮 hover 变红
  &--close:hover {
    background-color: #f56c6c;
    color: #fff;
  }
}
</style>
