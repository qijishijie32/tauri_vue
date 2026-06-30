import Vue from 'vue'
import Vuex from 'vuex'
import app from './modules/app'
import user from './modules/user'

Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    app,
    user,
  },
  // 根级别 getters（跨模块聚合）
  getters: {
    // app 模块
    sidebarCollapsed: (state) => state.app.sidebarCollapsed,
    theme: (state) => state.app.theme,
    // user 模块
    userName: (state) => state.user.name,
    userAvatar: (state) => state.user.avatar,
  },
})

export default store
