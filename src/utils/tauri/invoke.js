/**
 * Tauri invoke 命令封装
 * 使用 @tauri-apps/api/core（Tauri 2.x API，注意：1.x 是 @tauri-apps/api/tauri）
 */

/**
 * 检测当前是否在 Tauri 环境中运行
 */
function isTauriEnv() {
  return typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
}

/**
 * 通用 invoke 封装，带统一错误处理
 * @param {string} cmd Rust 命令名称（snake_case）
 * @param {Object} args 命令参数
 * @returns {Promise<any>}
 */
export async function invokeCommand(cmd, args = {}) {
  if (!isTauriEnv()) {
    throw new Error(`非 Tauri 环境，无法调用命令: ${cmd}`)
  }
  try {
    const { invoke } = await import('@tauri-apps/api/core')
    return await invoke(cmd, args)
  } catch (e) {
    console.error(`[invoke] 命令 ${cmd} 执行失败:`, e)
    throw e
  }
}

// ==================== 便捷命令封装 ====================

/**
 * 调用 greet 命令
 * @param {string} name 名称
 * @returns {Promise<string>} 问候语
 */
export async function greet(name) {
  return invokeCommand('greet', { name })
}

/**
 * 调用 get_system_info 命令
 * @returns {Promise<{os_name: string, os_version: string, arch: string, cpu_count: number, hostname: string}>}
 */
export async function getSystemInfo() {
  return invokeCommand('get_system_info')
}

/**
 * 调用 get_app_version 命令
 * @returns {Promise<string>} 应用版本号
 */
export async function getAppVersion() {
  return invokeCommand('get_app_version')
}

/**
 * 调用 read_text_file_content 命令（通过 Rust 读取，绕过插件权限限制）
 * @param {string} path 文件路径
 * @returns {Promise<string>} 文件内容
 */
export async function readTextFileContent(path) {
  return invokeCommand('read_text_file_content', { path })
}

/**
 * 调用 write_text_file_content 命令（通过 Rust 写入）
 * @param {string} path 文件路径
 * @param {string} content 文件内容
 * @returns {Promise<void>}
 */
export async function writeTextFileContent(path, content) {
  return invokeCommand('write_text_file_content', { path, content })
}
