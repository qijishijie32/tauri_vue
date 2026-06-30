<template>
  <page-container title="关于">
    <div class="about-page">
      <!-- 应用信息 -->
      <el-card class="about-card" shadow="never">
        <div class="about-header">
          <img src="@/assets/logo.svg" alt="logo" class="about-logo" />
          <div class="about-info">
            <h2 class="about-name">Tauri 2.x + Vue 2 基础框架</h2>
            <p class="about-version">版本：{{ appVersion }}</p>
            <p class="about-desc">
              一套开箱即用的跨平台桌面应用基础框架，基于 Tauri 2.x 与 Vue 2.7 构建，
              集成了路由、状态管理、UI 组件库、HTTP 封装、Tauri API 封装等常用功能。
            </p>
          </div>
        </div>
      </el-card>

      <!-- 技术栈表格 -->
      <el-card class="about-card" shadow="never">
        <div slot="header">技术栈</div>
        <el-table :data="techStack" border stripe size="small">
          <el-table-column prop="category" label="类别" width="120" />
          <el-table-column prop="name" label="技术/工具" width="180" />
          <el-table-column prop="version" label="版本" width="120" />
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </el-card>

      <!-- 许可证信息 -->
      <el-card class="about-card" shadow="never">
        <div slot="header">许可证</div>
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="许可证">MIT License</el-descriptions-item>
          <el-descriptions-item label="版权年份">2025</el-descriptions-item>
          <el-descriptions-item label="作者">qijishijie32</el-descriptions-item>
          <el-descriptions-item label="仓库">
            <el-link type="primary" href="https://github.com/qijishijie32/tauri_vue" target="_blank">
              github.com/qijishijie32/tauri_vue
            </el-link>
          </el-descriptions-item>
        </el-descriptions>
      </el-card>
    </div>
  </page-container>
</template>

<script>
import PageContainer from '@/components/PageContainer/index.vue'
import { getAppVersion } from '@/utils/tauri/invoke'
import { isTauri } from '@/utils/tauri'

export default {
  name: 'AboutPage',
  components: { PageContainer },
  data() {
    return {
      appVersion: '加载中…',
      techStack: [
        { category: '桌面框架', name: 'Tauri', version: '2.x', desc: 'Rust 驱动的跨平台桌面框架' },
        { category: '前端框架', name: 'Vue', version: '2.7.x', desc: 'Options API，最终 LTS 版本' },
        { category: '构建工具', name: 'Vite', version: '5.x', desc: '极速前端构建工具' },
        { category: 'UI 组件', name: 'Element UI', version: '2.x', desc: 'Vue 2 版本组件库' },
        { category: '状态管理', name: 'Vuex', version: '3.x', desc: '模块化状态管理' },
        { category: '路由', name: 'Vue Router', version: '3.x', desc: 'Hash 模式路由' },
        { category: 'HTTP', name: 'Axios', version: '1.x', desc: '二次封装，统一错误处理' },
        { category: '样式', name: 'SCSS', version: '-', desc: '变量全局注入，统一主题' },
        { category: '包管理', name: 'pnpm', version: '>=8', desc: '快速、节省磁盘空间' },
      ],
    }
  },
  async mounted() {
    if (isTauri()) {
      try {
        this.appVersion = await getAppVersion()
      } catch (e) {
        this.appVersion = '获取失败'
      }
    } else {
      this.appVersion = '(浏览器环境)'
    }
  },
}
</script>

<style lang="scss" scoped>
.about-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.about-card {
  .about-header {
    display: flex;
    align-items: flex-start;
    gap: 20px;
  }

  .about-logo {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
  }

  .about-name {
    font-size: 18px;
    font-weight: 700;
    color: #303133;
    margin: 0 0 8px;
  }

  .about-version {
    font-size: 13px;
    color: #909399;
    margin: 0 0 8px;
  }

  .about-desc {
    font-size: 13px;
    color: #606266;
    line-height: 1.6;
    margin: 0;
  }
}
</style>
