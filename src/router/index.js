import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/layout/index.vue'

Vue.use(VueRouter)

/**
 * 路由配置说明：
 * hidden: true       — 不在侧边栏显示
 * meta.title         — 页面标题（面包屑、标签页标题）
 * meta.icon          — Element UI 图标名称（侧边栏使用）
 * meta.noCache       — 不缓存该路由（配合 keep-alive 使用）
 */

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: { title: '首页', icon: 'el-icon-s-home' },
      },
      {
        path: 'system-info',
        name: 'SystemInfo',
        component: () => import('@/views/system-info/index.vue'),
        meta: { title: '系统信息', icon: 'el-icon-monitor' },
      },
      {
        path: 'file-demo',
        name: 'FileDemo',
        component: () => import('@/views/file-demo/index.vue'),
        meta: { title: '文件操作', icon: 'el-icon-folder-opened' },
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/settings/index.vue'),
        meta: { title: '设置', icon: 'el-icon-setting' },
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/views/about/index.vue'),
        meta: { title: '关于', icon: 'el-icon-info' },
      },
    ],
  },
  // 404 页面（兜底路由，必须放最后）
  {
    path: '*',
    hidden: true,
    redirect: '/home',
  },
]

const router = new VueRouter({
  mode: 'hash', // 使用 hash 模式（兼容 Tauri 的文件协议访问）
  scrollBehavior: () => ({ y: 0 }),
  routes,
})

/**
 * 全局前置路由守卫
 * 1. 设置页面标题
 * 2. 可在此扩展权限校验逻辑
 */
router.beforeEach((to, from, next) => {
  // 动态更新浏览器标题
  const appTitle = import.meta.env.VITE_APP_TITLE || 'Tauri Vue2'
  if (to.meta && to.meta.title) {
    document.title = `${to.meta.title} - ${appTitle}`
  } else {
    document.title = appTitle
  }
  next()
})

export default router
