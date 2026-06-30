/**
 * Tauri 对话框封装
 * 使用 @tauri-apps/plugin-dialog（Tauri 2.x 插件）
 */

/**
 * 检测当前是否在 Tauri 环境中运行
 */
function isTauriEnv() {
  return typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
}

/**
 * 打开文件选择对话框
 * @param {Object} options 选项
 * @param {boolean} options.multiple 是否多选，默认 false
 * @param {Array} options.filters 文件类型过滤，如 [{ name: '文本文件', extensions: ['txt'] }]
 * @returns {Promise<string|string[]|null>} 选中的文件路径，取消返回 null
 */
export async function openFile(options = {}) {
  if (!isTauriEnv()) {
    console.warn('[dialog] 非 Tauri 环境，openFile 无效')
    return null
  }
  try {
    const { open } = await import('@tauri-apps/plugin-dialog')
    return await open(options)
  } catch (e) {
    console.error('[dialog] openFile 失败:', e)
    return null
  }
}

/**
 * 打开文件保存对话框
 * @param {Object} options 选项
 * @param {string} options.defaultPath 默认路径
 * @param {Array} options.filters 文件类型过滤
 * @returns {Promise<string|null>} 保存路径，取消返回 null
 */
export async function saveFile(options = {}) {
  if (!isTauriEnv()) {
    console.warn('[dialog] 非 Tauri 环境，saveFile 无效')
    return null
  }
  try {
    const { save } = await import('@tauri-apps/plugin-dialog')
    return await save(options)
  } catch (e) {
    console.error('[dialog] saveFile 失败:', e)
    return null
  }
}

/**
 * 显示消息对话框（仅确认按钮）
 * @param {string} msg 消息内容
 * @param {Object} options 选项，如 { title: '提示', kind: 'info' }
 * @returns {Promise<void>}
 */
export async function showMessage(msg, options = {}) {
  if (!isTauriEnv()) {
    alert(msg)
    return
  }
  try {
    const { message } = await import('@tauri-apps/plugin-dialog')
    await message(msg, options)
  } catch (e) {
    console.error('[dialog] showMessage 失败:', e)
  }
}

/**
 * 显示确认对话框（确认/取消）
 * @param {string} msg 消息内容
 * @param {Object} options 选项，如 { title: '确认', kind: 'warning' }
 * @returns {Promise<boolean>} 用户点击确认返回 true，取消返回 false
 */
export async function confirmDialog(msg, options = {}) {
  if (!isTauriEnv()) {
    return window.confirm(msg)
  }
  try {
    const { confirm } = await import('@tauri-apps/plugin-dialog')
    return await confirm(msg, options)
  } catch (e) {
    console.error('[dialog] confirmDialog 失败:', e)
    return false
  }
}

/**
 * 显示询问对话框（是/否）
 * @param {string} msg 消息内容
 * @param {Object} options 选项
 * @returns {Promise<boolean>}
 */
export async function askDialog(msg, options = {}) {
  if (!isTauriEnv()) {
    return window.confirm(msg)
  }
  try {
    const { ask } = await import('@tauri-apps/plugin-dialog')
    return await ask(msg, options)
  } catch (e) {
    console.error('[dialog] askDialog 失败:', e)
    return false
  }
}
