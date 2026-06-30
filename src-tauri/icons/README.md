# 应用图标说明

此目录用于存放 Tauri 应用在各平台所需的图标文件。

## 为什么这里没有图标文件？

Tauri 要求图标为特定格式的二进制文件（.ico、.icns、.png）。
为避免仓库中存放损坏或占位的二进制文件，本仓库不预置图标。

## 如何生成图标

1. 准备一张 **1024×1024 像素**的 PNG 格式应用图标（推荐使用透明背景）。

2. 在项目根目录执行以下命令，Tauri CLI 会自动生成所有平台所需尺寸的图标：

   ```bash
   pnpm tauri icon path/to/your-app-icon-1024x1024.png
   ```

3. 命令执行后，本目录会自动生成以下文件：
   - `32x32.png`
   - `128x128.png`
   - `128x128@2x.png`
   - `icon.icns`（macOS）
   - `icon.ico`（Windows）
   - 其他尺寸 PNG（移动端等）

## 注意事项

- `tauri.conf.json` 的 `bundle.icon` 字段已引用上述标准路径，生成后无需修改配置。
- **首次打包前必须先生成图标**，否则 `pnpm tauri:build` 会因找不到图标文件而失败。
- 开发模式（`pnpm tauri:dev`）不需要图标文件，可以直接运行。
