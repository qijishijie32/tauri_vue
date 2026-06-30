/**
 * Tauri 文件系统封装
 * 使用 @tauri-apps/plugin-fs（Tauri 2.x 插件）
 */

/**
 * 检测当前是否在 Tauri 环境中运行
 */
function isTauriEnv() {
  return typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
}

/**
 * 读取文本文件内容
 * @param {string} path 文件路径（绝对路径）
 * @returns {Promise<string>} 文件内容
 */
export async function readTextFile(path) {
  if (!isTauriEnv()) {
    throw new Error('非 Tauri 环境，无法读取文件')
  }
  const { readTextFile: _read } = await import('@tauri-apps/plugin-fs')
  return await _read(path)
}

/**
 * 写入文本文件内容（文件不存在会创建，存在则覆盖）
 * @param {string} path 文件路径（绝对路径）
 * @param {string} content 要写入的内容
 * @returns {Promise<void>}
 */
export async function writeTextFile(path, content) {
  if (!isTauriEnv()) {
    throw new Error('非 Tauri 环境，无法写入文件')
  }
  const { writeTextFile: _write } = await import('@tauri-apps/plugin-fs')
  await _write(path, content)
}

/**
 * 检查文件或目录是否存在
 * @param {string} path 文件路径
 * @returns {Promise<boolean>}
 */
export async function exists(path) {
  if (!isTauriEnv()) {
    return false
  }
  try {
    const { exists: _exists } = await import('@tauri-apps/plugin-fs')
    return await _exists(path)
  } catch {
    return false
  }
}
