use serde::Serialize;
use std::fs;

/// 经典问候命令示例
/// 在前端通过 invoke('greet', { name: 'xxx' }) 调用
#[tauri::command]
pub fn greet(name: String) -> String {
    format!("你好，{}！欢迎使用 Tauri 2.x + Vue 2 框架 🎉", name)
}

/// 系统信息结构体（实现 Serialize 以便序列化为 JSON 返回前端）
#[derive(Serialize)]
pub struct SystemInfo {
    /// 操作系统名称
    pub os_name: String,
    /// 操作系统版本
    pub os_version: String,
    /// CPU 架构
    pub arch: String,
    /// 逻辑 CPU 核数
    pub cpu_count: usize,
    /// 主机名
    pub hostname: String,
}

/// 获取系统信息命令
/// 返回 OS 名称、版本、架构、CPU 核数、主机名等信息
#[tauri::command]
pub fn get_system_info() -> SystemInfo {
    SystemInfo {
        os_name: std::env::consts::OS.to_string(),
        os_version: os_info(),
        arch: std::env::consts::ARCH.to_string(),
        cpu_count: num_cpus(),
        hostname: hostname(),
    }
}

/// 获取操作系统版本信息（跨平台兼容）
fn os_info() -> String {
    #[cfg(target_os = "windows")]
    {
        std::env::var("OS").unwrap_or_else(|_| "Windows".to_string())
    }
    #[cfg(target_os = "macos")]
    {
        // 尝试读取 macOS 版本
        std::process::Command::new("sw_vers")
            .arg("-productVersion")
            .output()
            .ok()
            .and_then(|o| String::from_utf8(o.stdout).ok())
            .map(|s| s.trim().to_string())
            .unwrap_or_else(|| "macOS".to_string())
    }
    #[cfg(target_os = "linux")]
    {
        // 尝试读取 /etc/os-release
        fs::read_to_string("/etc/os-release")
            .ok()
            .and_then(|content| {
                content
                    .lines()
                    .find(|l| l.starts_with("PRETTY_NAME="))
                    .map(|l| l.trim_start_matches("PRETTY_NAME=").trim_matches('"').to_string())
            })
            .unwrap_or_else(|| "Linux".to_string())
    }
    #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
    {
        "Unknown".to_string()
    }
}

/// 获取逻辑 CPU 核数
fn num_cpus() -> usize {
    // 使用标准库获取 CPU 核数（Rust 1.77+ 稳定版支持）
    std::thread::available_parallelism()
        .map(|n| n.get())
        .unwrap_or(1)
}

/// 获取主机名（跨平台）
fn hostname() -> String {
    std::env::var("COMPUTERNAME")
        .or_else(|_| std::env::var("HOSTNAME"))
        .unwrap_or_else(|_| "unknown".to_string())
}

/// 读取文本文件内容
/// 返回 Ok(内容字符串) 或 Err(错误信息)
#[tauri::command]
pub fn read_text_file_content(path: String) -> Result<String, String> {
    fs::read_to_string(&path).map_err(|e| format!("读取文件失败：{}", e))
}

/// 写入文本文件内容
/// 返回 Ok(()) 或 Err(错误信息)
#[tauri::command]
pub fn write_text_file_content(path: String, content: String) -> Result<(), String> {
    fs::write(&path, content).map_err(|e| format!("写入文件失败：{}", e))
}

/// 获取应用版本号（从 Cargo.toml 编译时嵌入）
#[tauri::command]
pub fn get_app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}
