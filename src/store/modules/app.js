/**
 * app 模块 — 管理应用级 UI 状态
 * namespaced: true → 在组件中通过 'app/xxx' 访问
 */

import { getItem, setItem } from '@/utils/storage'

const state = {
  // 侧边栏是否折叠（从本地存储恢复）
  sidebarCollapsed: getItem('sidebarCollapsed') === true,
  // 主题（light / dark，暂时仅做示例）
  theme: getItem('theme') || 'light',
}

const mutations = {
  // 切换侧边栏折叠状态
  TOGGLE_SIDEBAR(state) {
    state.sidebarCollapsed = !state.sidebarCollapsed
    setItem('sidebarCollapsed', state.sidebarCollapsed)
  },
  // 直接设置侧边栏折叠状态
  SET_SIDEBAR_COLLAPSED(state, collapsed) {
    state.sidebarCollapsed = collapsed
    setItem('sidebarCollapsed', collapsed)
  },
  // 设置主题
  SET_THEME(state, theme) {
    state.theme = theme
    setItem('theme', theme)
  },
}

const actions = {
  // 切换侧边栏（可扩展异步逻辑）
  toggleSidebar({ commit }) {
    commit('TOGGLE_SIDEBAR')
  },
  // 设置侧边栏状态
  setSidebarCollapsed({ commit }, collapsed) {
    commit('SET_SIDEBAR_COLLAPSED', collapsed)
  },
  // 设置主题
  setTheme({ commit }, theme) {
    commit('SET_THEME', theme)
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
