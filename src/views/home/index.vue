<template>
  <div class="home-page">
    <!-- 欢迎标题 -->
    <div class="welcome-banner">
      <img src="@/assets/logo.svg" alt="logo" class="welcome-logo" />
      <h1 class="welcome-title">欢迎使用 Tauri 2.x + Vue 2 框架</h1>
      <p class="welcome-desc">
        开箱即用的桌面应用基础框架，集成了最佳实践与常用功能，助你快速启动项目。
      </p>
    </div>

    <!-- 特性卡片网格 -->
    <el-row :gutter="16" class="feature-grid">
      <el-col v-for="feature in features" :key="feature.title" :xs="24" :sm="12" :md="8" :lg="6">
        <el-card class="feature-card" shadow="hover">
          <div class="feature-card__icon">
            <i :class="feature.icon"></i>
          </div>
          <div class="feature-card__title">{{ feature.title }}</div>
          <div class="feature-card__desc">{{ feature.desc }}</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      features: [
        {
          icon: 'el-icon-monitor',
          title: 'Tauri 2.x',
          desc: '跨平台桌面框架，Rust 后端，体积小、性能高、安全性强。',
        },
        {
          icon: 'el-icon-s-platform',
          title: 'Vue 2.7',
          desc: 'Vue 2 最终 LTS 版本，Options API，兼容性好，生态成熟。',
        },
        {
          icon: 'el-icon-s-grid',
          title: 'Element UI',
          desc: '饿了么开源 Vue 2 组件库，丰富的 UI 组件，快速搭建界面。',
        },
        {
          icon: 'el-icon-connection',
          title: 'Vuex 3',
          desc: '模块化状态管理，命名空间隔离，支持 getter/action/mutation。',
        },
        {
          icon: 'el-icon-map-location',
          title: 'Vue Router 3',
          desc: 'Hash 模式路由，全局守卫，懒加载，面包屑自动生成。',
        },
        {
          icon: 'el-icon-data-line',
          title: 'Axios 封装',
          desc: '请求/响应拦截器，统一错误处理，Token 自动注入。',
        },
        {
          icon: 'el-icon-folder-opened',
          title: '文件系统',
          desc: '通过 Tauri 插件读写本地文件，支持文件选择/保存对话框。',
        },
        {
          icon: 'el-icon-bell',
          title: '系统通知',
          desc: '调用系统原生通知 API，自动处理权限请求流程。',
        },
        {
          icon: 'el-icon-setting',
          title: '自定义标题栏',
          desc: '无边框窗口 + 自定义标题栏，原生最小化/最大化/关闭控制。',
        },
      ],
    }
  },
}
</script>

<style lang="scss" scoped>
.home-page {
  max-width: 1200px;
}

.welcome-banner {
  text-align: center;
  padding: 40px 24px 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: #fff;
  margin-bottom: 24px;
}

.welcome-logo {
  width: 72px;
  height: 72px;
  margin-bottom: 16px;
  filter: brightness(0) invert(1);
}

.welcome-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 12px;
}

.welcome-desc {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.6;
}

.feature-grid {
  .feature-card {
    margin-bottom: 16px;
    cursor: default;
    transition: transform 0.2s;

    &:hover {
      transform: translateY(-2px);
    }

    &__icon {
      font-size: 32px;
      color: $primary-color;
      margin-bottom: 12px;
    }

    &__title {
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 8px;
    }

    &__desc {
      font-size: 13px;
      color: #909399;
      line-height: 1.5;
    }
  }
}
</style>
