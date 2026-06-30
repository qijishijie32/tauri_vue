/**
 * Tauri 工具函数统一出口
 * 统一 re-export 所有 Tauri 相关封装模块
 */

// 窗口控制
export * as windowApi from './window'
export { minimize, toggleMaximize, close, isMaximized, setFullscreen, startDragging } from './window'

// 对话框
export * as dialogApi from './dialog'
export { openFile, saveFile, showMessage, confirmDialog, askDialog } from './dialog'

// 文件系统
export * as fsApi from './fs'
export { readTextFile, writeTextFile, exists } from './fs'

// 系统通知
export * as notificationApi from './notification'
export { sendNotification } from './notification'

// invoke 命令
export * as invokeApi from './invoke'
export {
  invokeCommand,
  greet,
  getSystemInfo,
  getAppVersion,
  readTextFileContent,
  writeTextFileContent,
} from './invoke'

/**
 * 检测当前是否在 Tauri 桌面应用环境中运行
 * Tauri 2.x 注入 window.__TAURI_INTERNALS__（或旧版 window.__TAURI__）
 * @returns {boolean}
 */
export function isTauri() {
  return (
    typeof window !== 'undefined' &&
    (!!window.__TAURI_INTERNALS__ || !!window.__TAURI__)
  )
}
