/**
 * localStorage 封装工具
 * 支持自动 JSON 序列化/反序列化
 */

const PREFIX = 'tauri_vue_'

/**
 * 获取存储项（自动 JSON 解析）
 * @param {string} key
 * @returns {any}
 */
export function getItem(key) {
  try {
    const value = localStorage.getItem(PREFIX + key)
    if (value === null) return null
    return JSON.parse(value)
  } catch (e) {
    return null
  }
}

/**
 * 设置存储项（自动 JSON 序列化）
 * @param {string} key
 * @param {any} value
 */
export function setItem(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.error('[storage] setItem 失败:', e)
  }
}

/**
 * 删除存储项
 * @param {string} key
 */
export function removeItem(key) {
  localStorage.removeItem(PREFIX + key)
}

/**
 * 清除所有本应用存储项（只清除带 PREFIX 的）
 */
export function clearAll() {
  const keys = Object.keys(localStorage)
  keys.forEach((key) => {
    if (key.startsWith(PREFIX)) {
      localStorage.removeItem(key)
    }
  })
}

export default {
  getItem,
  setItem,
  removeItem,
  clearAll,
}
