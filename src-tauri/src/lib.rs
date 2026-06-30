// Tauri 2.x 库入口
// 移动端入口点注解
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // 注册插件
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_os::init())
        // 注册自定义命令
        .invoke_handler(tauri::generate_handler![
            commands::greet,
            commands::get_system_info,
            commands::read_text_file_content,
            commands::write_text_file_content,
            commands::get_app_version,
        ])
        .run(tauri::generate_context!())
        .expect("运行 Tauri 应用失败");
}

// 引入命令模块
mod commands;
