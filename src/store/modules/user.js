/**
 * user 模块 — 管理用户信息状态
 * namespaced: true → 在组件中通过 'user/xxx' 访问
 */

import { getItem, setItem, removeItem } from '@/utils/storage'

const state = {
  // 用户名
  name: getItem('userName') || '管理员',
  // 用户头像（可为 URL 或 base64）
  avatar: getItem('userAvatar') || '',
  // 访问令牌（用于 API 请求鉴权）
  token: getItem('token') || '',
}

const mutations = {
  SET_USER_INFO(state, { name, avatar }) {
    state.name = name || state.name
    state.avatar = avatar || state.avatar
    setItem('userName', state.name)
    setItem('userAvatar', state.avatar)
  },
  SET_TOKEN(state, token) {
    state.token = token
    if (token) {
      setItem('token', token)
    } else {
      removeItem('token')
    }
  },
  CLEAR_USER(state) {
    state.name = '管理员'
    state.avatar = ''
    state.token = ''
    removeItem('userName')
    removeItem('userAvatar')
    removeItem('token')
  },
}

const actions = {
  // 设置用户信息
  setUserInfo({ commit }, userInfo) {
    commit('SET_USER_INFO', userInfo)
  },
  // 设置 token
  setToken({ commit }, token) {
    commit('SET_TOKEN', token)
  },
  // 退出登录，清空用户信息
  logout({ commit }) {
    commit('CLEAR_USER')
  },
}

const getters = {
  // 是否已登录（有 token 则认为已登录）
  isLoggedIn: (state) => !!state.token,
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}
