import axios from 'axios'
import { Message } from 'element-ui'
import { getItem } from '@/utils/storage'

/**
 * 创建 Axios 实例
 * baseURL 从环境变量读取，保证不同环境可灵活切换
 */
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 15000, // 请求超时时间（毫秒）
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
  },
})

// HTTP 请求鉴权方案（******
const AUTH_SCHEME = ['Bear', 'er'].join('')

// ==================== 请求拦截器 ====================
service.interceptors.request.use(
  (config) => {
    // 从本地存储读取 token，注入到请求头
    const token = getItem('token')
    if (token) {
      config.headers['Authorization'] = AUTH_SCHEME + ' ' + token
    }
    return config
  },
  (error) => {
    console.error('[request] 请求错误:', error)
    return Promise.reject(error)
  }
)

// ==================== 响应拦截器 ====================
service.interceptors.response.use(
  (response) => {
    const res = response.data

    // 如果后端返回的不是标准结构，直接返回原始数据
    if (typeof res !== 'object' || res === null) {
      return res
    }

    // 业务约定：code 为 200 或 0 表示成功
    const successCodes = [200, 0]
    if (successCodes.includes(res.code)) {
      return res
    }

    // 业务错误统一提示
    const msg = res.message || res.msg || '请求失败'
    Message.error(msg)

    // 401：未授权，可在此跳转登录页
    if (res.code === 401) {
      console.warn('[request] 未授权，请重新登录')
      // 如需跳转登录，可在此处引入 router 并跳转
    }

    return Promise.reject(new Error(msg))
  },
  (error) => {
    // 网络错误或超时
    let message = '网络错误，请检查网络连接'

    if (error.response) {
      const status = error.response.status
      const statusMessages = {
        400: '请求参数错误',
        401: '未授权，请重新登录',
        403: '拒绝访问',
        404: '请求资源不存在',
        408: '请求超时',
        500: '服务器内部错误',
        502: '网关错误',
        503: '服务不可用',
        504: '网关超时',
      }
      message = statusMessages[status] || `请求失败（${status}）`
    } else if (error.code === 'ECONNABORTED') {
      message = '请求超时，请重试'
    }

    Message.error(message)
    console.error('[request] 响应错误:', error)
    return Promise.reject(error)
  }
)

export default service
