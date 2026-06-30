/**
 * 表单校验工具函数
 */

/**
 * 是否为合法邮箱地址
 * @param {string} email
 * @returns {boolean}
 */
export function isEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

/**
 * 是否为外部链接（http/https/mailto/tel）
 * @param {string} path
 * @returns {boolean}
 */
export function isExternal(path) {
  return /^(https?:|mailto:|tel:)/.test(path)
}

/**
 * 是否为空值（null、undefined、空字符串、空数组、空对象）
 * @param {any} value
 * @returns {boolean}
 */
export function isEmpty(value) {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

/**
 * 是否为合法手机号（中国大陆）
 * @param {string} phone
 * @returns {boolean}
 */
export function isPhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 是否为合法 URL
 * @param {string} url
 * @returns {boolean}
 */
export function isUrl(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 是否为整数
 * @param {any} value
 * @returns {boolean}
 */
export function isInteger(value) {
  return Number.isInteger(Number(value))
}
