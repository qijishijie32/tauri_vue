<template>
  <div class="app-layout">
    <!-- 自定义无边框标题栏（固定在顶部） -->
    <title-bar />

    <!-- 标题栏下方的主体区域 -->
    <div class="app-body">
      <!-- 左侧侧边栏 -->
      <sidebar />

      <!-- 右侧内容区 -->
      <div class="main-container">
        <!-- 顶部导航栏 -->
        <navbar />
        <!-- 页面主内容 -->
        <app-main />
      </div>
    </div>
  </div>
</template>

<script>
import TitleBar from './components/TitleBar.vue'
import Sidebar from './components/Sidebar.vue'
import Navbar from './components/Navbar.vue'
import AppMain from './components/AppMain.vue'
import { mapGetters } from 'vuex'

export default {
  name: 'Layout',
  components: {
    TitleBar,
    Sidebar,
    Navbar,
    AppMain,
  },
  computed: {
    ...mapGetters(['sidebarCollapsed']),
  },
}
</script>

<style lang="scss" scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #f0f2f5;
}

.app-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  // 标题栏高度由 $titlebar-height 变量控制
}

.main-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}
</style>
