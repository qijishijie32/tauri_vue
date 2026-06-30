/**
 * Tauri 系统通知封装
 * 使用 @tauri-apps/plugin-notification（Tauri 2.x 插件）
 */

/**
 * 检测当前是否在 Tauri 环境中运行
 */
function isTauriEnv() {
  return typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
}

/**
 * 发送系统通知
 * 内部自动处理权限请求流程：
 *   1. 检查是否已授权
 *   2. 未授权则申请权限
 *   3. 授权后发送通知
 *
 * @param {string} title 通知标题
 * @param {string} body 通知内容
 * @returns {Promise<void>}
 */
export async function sendNotification(title, body) {
  if (!isTauriEnv()) {
    console.warn('[notification] 非 Tauri 环境，使用浏览器 Notification API')
    // 降级到浏览器原生通知
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification(title, { body })
      } else if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission()
        if (permission === 'granted') {
          new Notification(title, { body })
        }
      }
    }
    return
  }

  try {
    const {
      isPermissionGranted,
      requestPermission,
      sendNotification: _send,
    } = await import('@tauri-apps/plugin-notification')

    // 检查通知权限
    let granted = await isPermissionGranted()

    // 未授权则请求权限
    if (!granted) {
      const permission = await requestPermission()
      granted = permission === 'granted'
    }

    // 发送通知
    if (granted) {
      _send({ title, body })
    } else {
      console.warn('[notification] 用户拒绝了通知权限')
    }
  } catch (e) {
    console.error('[notification] sendNotification 失败:', e)
  }
}
