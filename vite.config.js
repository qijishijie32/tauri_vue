import { defineConfig } from 'vite'
import vue2 from '@vitejs/plugin-vue2'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  return {
    plugins: [
      // 使用 Vue2 插件（注意：Vue3 使用 @vitejs/plugin-vue，Vue2 使用 @vitejs/plugin-vue2）
      vue2(),
    ],

    // 路径别名，@ 指向 src 目录
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },

    // 开发服务器配置
    server: {
      port: 1420, // 固定端口，与 tauri.conf.json devUrl 对应
      strictPort: true, // 端口被占用时报错而非自动换端口
      host: 'localhost',
    },

    // 防止 Vite 清屏，保留 Tauri 输出
    clearScreen: false,

    // 让 Vite 能识别 Tauri 环境变量前缀
    envPrefix: ['VITE_', 'TAURI_'],

    // 构建配置
    build: {
      // Tauri 在 Windows 上需要 ES2021
      target: process.env.TAURI_ENV_PLATFORM === 'windows' ? 'chrome105' : 'safari13',
      // 生产环境不生成 sourcemap（减小体积）
      sourcemap: !!process.env.TAURI_ENV_DEBUG,
      // 构建产物目录
      outDir: 'dist',
    },

    // SCSS 全局变量注入
    css: {
      preprocessorOptions: {
        scss: {
          // 所有 .scss 文件中自动引入变量文件（无需手动 @import）
          additionalData: `@import "@/styles/variables.scss";`,
        },
      },
    },
  }
})
