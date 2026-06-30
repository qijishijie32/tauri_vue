/**
 * Tauri 窗口控制封装
 * 使用 @tauri-apps/api/window（Tauri 2.x API）
 * 并做好非 Tauri 环境的容错处理
 */

/**
 * 检测当前是否在 Tauri 环境中运行
 */
function isTauriEnv() {
  return typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
}

/**
 * 懒加载获取当前窗口实例
 */
async function getWindow() {
  if (!isTauriEnv()) return null
  const { getCurrentWindow } = await import('@tauri-apps/api/window')
  return getCurrentWindow()
}

/**
 * 最小化窗口
 */
export async function minimize() {
  if (!isTauriEnv()) return
  try {
    const win = await getWindow()
    await win?.minimize()
  } catch (e) {
    console.error('[window] minimize 失败:', e)
  }
}

/**
 * 切换最大化/还原窗口
 */
export async function toggleMaximize() {
  if (!isTauriEnv()) return
  try {
    const win = await getWindow()
    await win?.toggleMaximize()
  } catch (e) {
    console.error('[window] toggleMaximize 失败:', e)
  }
}

/**
 * 关闭窗口
 */
export async function close() {
  if (!isTauriEnv()) return
  try {
    const win = await getWindow()
    await win?.close()
  } catch (e) {
    console.error('[window] close 失败:', e)
  }
}

/**
 * 查询窗口是否处于最大化状态
 * @returns {Promise<boolean>}
 */
export async function isMaximized() {
  if (!isTauriEnv()) return false
  try {
    const win = await getWindow()
    return (await win?.isMaximized()) ?? false
  } catch (e) {
    console.error('[window] isMaximized 失败:', e)
    return false
  }
}

/**
 * 设置全屏状态
 * @param {boolean} flag true=进入全屏，false=退出全屏
 */
export async function setFullscreen(flag) {
  if (!isTauriEnv()) return
  try {
    const win = await getWindow()
    await win?.setFullscreen(flag)
  } catch (e) {
    console.error('[window] setFullscreen 失败:', e)
  }
}

/**
 * 开始拖动窗口（用于自定义标题栏）
 */
export async function startDragging() {
  if (!isTauriEnv()) return
  try {
    const win = await getWindow()
    await win?.startDragging()
  } catch (e) {
    console.error('[window] startDragging 失败:', e)
  }
}
