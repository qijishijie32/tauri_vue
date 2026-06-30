// Tauri 2.x 应用主入口
// 在发布版本中禁用 Windows 控制台窗口
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri_vue_lib::run()
}
