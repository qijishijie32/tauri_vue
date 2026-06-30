# 🚀 Tauri 2.x + Vue 2 桌面应用基础框架

一套**功能完善、开箱即用**的跨平台桌面应用基础框架脚手架，基于 **Tauri 2.x** 与 **Vue 2.7** 构建。

## ✨ 框架特性

- 🦀 **Tauri 2.x**：Rust 驱动的轻量级跨平台桌面框架，二进制体积小、启动快、内存占用低
- 🖖 **Vue 2.7**：最终 LTS 版本，Options API，成熟稳定，生态完善
- ⚡ **Vite 5**：极速热更新开发体验，构建速度极快
- 🧩 **Element UI**：饿了么出品的 Vue 2 UI 组件库，组件丰富、文档详尽
- 🗃️ **Vuex 3**：模块化状态管理，命名空间隔离，持久化存储
- 🗺️ **Vue Router 3**：Hash 模式路由，全局守卫，懒加载，面包屑自动生成
- 🌐 **Axios 封装**：请求/响应拦截器，统一错误提示，Token 自动注入
- 🪟 **自定义无边框标题栏**：原生窗口最小化/最大化/关闭控制，可拖动区域
- 📁 **Tauri 文件系统封装**：读写本地文件，文件选择/保存对话框
- 🔔 **系统通知封装**：自动申请权限，跨平台原生通知
- 🎨 **SCSS 全局变量注入**：所有组件可直接使用主题变量，无需手动导入
- 🔧 **ESLint + Prettier**：代码规范自动校验与格式化
- 🚢 **GitHub Actions CI/CD**：多平台（Windows/macOS/Linux）自动打包发布

## 📦 技术栈

| 类别 | 技术/工具 | 版本 |
|------|-----------|------|
| 桌面框架 | Tauri | 2.x |
| 前端框架 | Vue | 2.7.x |
| 构建工具 | Vite | 5.x |
| UI 组件库 | Element UI | 2.x |
| 状态管理 | Vuex | 3.x |
| 路由 | Vue Router | 3.x |
| HTTP 客户端 | Axios | 1.x |
| 样式预处理 | SCSS (sass) | 1.x |
| 包管理器 | pnpm | ≥ 8 |
| 语言 | JavaScript | ES2021 |
| 后端语言 | Rust | 1.77+ |

## 📁 目录结构

```
tauri_vue/
├── .editorconfig              # 编辑器配置（统一缩进、换行）
├── .env                       # 公共环境变量
├── .env.development           # 开发环境变量（pnpm dev 时生效）
├── .env.production            # 生产环境变量（pnpm build 时生效）
├── .eslintrc.cjs              # ESLint 配置（vue2/essential + prettier）
├── .gitignore                 # Git 忽略文件
├── .prettierrc.json           # Prettier 代码格式化配置
├── index.html                 # Vite 入口 HTML
├── jsconfig.json              # JS 路径别名配置（IDE 识别 @）
├── LICENSE                    # MIT 许可证
├── package.json               # 项目依赖与脚本
├── README.md                  # 项目文档（本文件）
├── vite.config.js             # Vite 构建配置（别名、端口、SCSS 注入）
│
├── .github/
│   └── workflows/
│       └── build.yml          # GitHub Actions 多平台打包发布工作流
│
├── src-tauri/                 # Tauri Rust 后端
│   ├── Cargo.toml             # Rust 依赖配置（tauri 2.x + 插件）
│   ├── build.rs               # Tauri 构建脚本
│   ├── tauri.conf.json        # Tauri 2.x 应用配置（窗口/打包/安全策略）
│   ├── capabilities/
│   │   └── default.json       # Tauri 2.x 权限能力配置（必须声明所有用到的权限）
│   ├── icons/
│   │   └── README.md          # 图标生成说明（运行 pnpm tauri icon 生成）
│   └── src/
│       ├── main.rs            # Rust 主入口（调用 lib.rs 的 run()）
│       ├── lib.rs             # 插件注册 + 命令注册 + run() 函数
│       └── commands/
│           └── mod.rs         # 自定义 Rust 命令实现（greet、系统信息、文件读写等）
│
└── src/                       # Vue 2 前端源码
    ├── main.js                # Vue 应用入口（挂载 ElementUI、Router、Vuex）
    ├── App.vue                # 根组件（<router-view>）
    │
    ├── api/
    │   └── example.js         # 示例 API 模块（演示 Axios 封装用法）
    │
    ├── assets/
    │   └── logo.svg           # 应用 Logo（SVG 格式，可替换）
    │
    ├── components/
    │   └── PageContainer/
    │       └── index.vue      # 通用页面容器（统一标题+内边距+插槽）
    │
    ├── layout/                # 应用布局
    │   ├── index.vue          # 主布局（TitleBar + Sidebar + Navbar + AppMain）
    │   └── components/
    │       ├── TitleBar.vue   # 自定义无边框标题栏（拖动+最小化/最大化/关闭）
    │       ├── Sidebar.vue    # 侧边栏（el-menu，支持折叠，router 模式）
    │       ├── Navbar.vue     # 顶部导航栏（折叠按钮+面包屑+用户下拉菜单）
    │       └── AppMain.vue    # 主内容区（带路由过渡动画的 <router-view>）
    │
    ├── router/
    │   └── index.js           # Vue Router 3 配置（路由表+全局守卫+标题设置）
    │
    ├── store/
    │   ├── index.js           # Vuex 根 Store（组合模块+根级 getters）
    │   └── modules/
    │       ├── app.js         # app 模块：侧边栏折叠、主题（namespaced）
    │       └── user.js        # user 模块：用户信息、Token（namespaced）
    │
    ├── styles/
    │   ├── index.scss         # 全局样式入口（CSS reset + 工具类）
    │   ├── variables.scss     # SCSS 变量（颜色、尺寸等，全局注入）
    │   └── transition.scss    # 路由过渡动画类（fade、fade-transform）
    │
    ├── utils/
    │   ├── index.js           # 通用工具函数（防抖、节流、日期格式化等）
    │   ├── request.js         # Axios 二次封装（拦截器+统一错误处理）
    │   ├── storage.js         # localStorage 封装（JSON 序列化+命名空间前缀）
    │   ├── validate.js        # 校验工具函数（邮箱、URL、手机号等）
    │   └── tauri/
    │       ├── index.js       # Tauri 工具统一出口 + isTauri() 检测函数
    │       ├── window.js      # 窗口控制（最小化/最大化/关闭/拖动/全屏）
    │       ├── dialog.js      # 对话框（文件选择/保存/消息/确认/询问）
    │       ├── fs.js          # 文件系统（读文本/写文本/判断存在）
    │       ├── notification.js # 系统通知（自动处理权限申请）
    │       └── invoke.js      # invoke 封装（通用+各命令便捷函数）
    │
    └── views/
        ├── home/
        │   └── index.vue      # 首页（欢迎横幅+框架特性卡片网格）
        ├── system-info/
        │   └── index.vue      # 系统信息页（OS/CPU 展示 + greet 命令演示）
        ├── file-demo/
        │   └── index.vue      # 文件操作演示（选择/读取/保存文件+系统通知）
        ├── settings/
        │   └── index.vue      # 设置页（侧边栏折叠/主题/组件尺寸等）
        └── about/
            └── index.vue      # 关于页（版本信息+技术栈表格+许可证）
```

## 🔧 环境要求

### 通用要求
- **Node.js** ≥ 18（推荐 20 LTS）
- **pnpm** ≥ 8（`npm install -g pnpm`）
- **Rust**（通过 rustup 安装）：`curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`

### 各平台 Tauri 2.x 系统依赖

> 详细说明参见 Tauri 官方文档：https://v2.tauri.app/start/prerequisites/

**Windows**
- Microsoft C++ Build Tools（包含在 Visual Studio 2022 Community 中，或单独下载）
- WebView2 运行时（Windows 10 1803+ 和 Windows 11 已内置；其他版本可从 [Microsoft 官网](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) 下载）

**macOS**
- Xcode Command Line Tools：`xcode-select --install`

**Linux（Ubuntu/Debian 系）**
```bash
sudo apt-get update
sudo apt-get install -y \
  build-essential \
  libssl-dev \
  libgtk-3-dev \
  libwebkit2gtk-4.1-dev \
  libappindicator3-dev \
  librsvg2-dev \
  patchelf
```

## 📥 安装依赖

```bash
# 克隆仓库
git clone https://github.com/qijishijie32/tauri_vue.git
cd tauri_vue

# 安装前端依赖
pnpm install
```

## ��️ 生成应用图标（首次打包前必须执行）

准备一张 **1024×1024 像素**的 PNG 格式图标，然后执行：

```bash
pnpm tauri icon path/to/your-app-icon-1024x1024.png
```

此命令会自动在 `src-tauri/icons/` 目录下生成所有平台所需的图标文件：
`32x32.png`、`128x128.png`、`128x128@2x.png`、`icon.ico`（Windows）、`icon.icns`（macOS）等。

> ⚠️ **注意**：不执行此步骤直接运行 `pnpm tauri:build` 会因找不到图标文件而失败。开发模式（`pnpm tauri:dev`）不需要图标，可直接运行。

## 🛠️ 开发

```bash
pnpm tauri:dev
```

此命令会：
1. 启动 Vite 开发服务器（监听 http://localhost:1420，支持 HMR 热更新）
2. 启动 Tauri 桌面窗口并加载前端页面

修改 Vue 文件后页面会自动热更新；修改 Rust 文件后 Tauri 会自动重新编译并重启。

## 📦 打包

```bash
# 生成应用图标（首次打包必须）
pnpm tauri icon path/to/app-icon.png

# 打包
pnpm tauri:build
```

打包产物位于 `src-tauri/target/release/bundle/` 目录：

| 平台 | 产物路径 | 格式 |
|------|----------|------|
| Windows | `bundle/msi/*.msi` | MSI 安装程序 |
| Windows | `bundle/nsis/*.exe` | NSIS 安装程序 |
| macOS | `bundle/macos/*.app` | 应用包 |
| macOS | `bundle/dmg/*.dmg` | 磁盘镜像 |
| Linux | `bundle/deb/*.deb` | Debian 包 |
| Linux | `bundle/appimage/*.AppImage` | AppImage |

## 🪟 自定义标题栏说明

本框架使用 `decorations: false`（无系统边框）+ 自定义 `TitleBar.vue` 组件实现无边框窗口：

- 标题栏中间区域带有 `data-tauri-drag-region` 属性，鼠标按住可拖动窗口
- 右侧三个按钮分别调用 Tauri `window.minimize()`、`window.toggleMaximize()`、`window.close()`
- 关闭按钮 hover 时变红（仿 macOS 风格）
- 窗口控制 API 均已做好非 Tauri 环境容错（浏览器中不会报错）

## 📝 扩展指南

### 新增页面与路由

1. 在 `src/views/` 下创建新页面目录和 `index.vue`
2. 在 `src/router/index.js` 的 `children` 数组中添加路由配置：
   ```js
   {
     path: 'my-page',
     name: 'MyPage',
     component: () => import('@/views/my-page/index.vue'),
     meta: { title: '我的页面', icon: 'el-icon-xxx' },
   }
   ```
3. 页面会自动出现在侧边栏菜单中（Sidebar 组件动态读取路由表）

### 新增 Vuex 模块

1. 在 `src/store/modules/` 下创建 `myModule.js`（参考 `app.js` 的结构）
2. 在 `src/store/index.js` 中引入并注册：
   ```js
   import myModule from './modules/myModule'
   // ...
   modules: { app, user, myModule }
   ```
3. 在组件中通过 `this.$store.dispatch('myModule/actionName')` 使用

### 新增 Rust Command 并在前端调用

**第一步：在 `src-tauri/src/commands/mod.rs` 中编写命令**
```rust
#[tauri::command]
pub fn my_command(param: String) -> Result<String, String> {
    Ok(format!("处理结果：{}", param))
}
```

**第二步：在 `src-tauri/src/lib.rs` 中注册命令**
```rust
.invoke_handler(tauri::generate_handler![
    commands::greet,
    // ... 其他已有命令
    commands::my_command,  // 新增
])
```

**第三步：在 `src/utils/tauri/invoke.js` 中添加封装函数**
```js
export async function myCommand(param) {
  return invokeCommand('my_command', { param })
}
```

**在 Vue 组件中调用**
```js
import { myCommand } from '@/utils/tauri/invoke'
// ...
const result = await myCommand('hello')
```

### 新增权限

如果新增的 Rust 命令或插件需要权限，在 `src-tauri/capabilities/default.json` 的 `permissions` 数组中添加对应的权限标识符：
```json
{
  "permissions": [
    "core:default",
    "your-plugin:allow-your-action"
  ]
}
```

## ❓ 常见问题

**Q: 运行 `pnpm tauri:dev` 后窗口白屏？**
A: 检查 Vite 是否正常启动（端口 1420），以及 `tauri.conf.json` 中 `build.devUrl` 是否为 `http://localhost:1420`。查看终端输出中是否有 Vite 错误。

**Q: 端口 1420 已被占用？**
A: 先释放端口：`kill -9 $(lsof -ti:1420)`（Linux/macOS），或在任务管理器中结束占用进程（Windows）。也可修改 `vite.config.js` 和 `tauri.conf.json` 中的端口号（两处必须一致）。

**Q: Linux 打包失败，提示找不到 webkit2gtk？**
A: 按照上方「环境要求 - Linux」章节安装系统依赖：
```bash
sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
```

**Q: 打包失败，提示图标文件不存在？**
A: 必须先运行 `pnpm tauri icon path/to/your-1024x1024.png` 生成图标文件。详见「生成应用图标」章节。

**Q: Tauri 命令调用报错 "Command not allowed"？**
A: 检查 `src-tauri/capabilities/default.json` 中是否包含对应权限，Tauri 2.x 的权限模型要求显式声明所有权限。

**Q: 前端提示 "非 Tauri 环境，无法调用命令"？**
A: 这是正常的浏览器降级提示。文件系统、系统通知等功能只能在 Tauri 窗口中使用，通过 `pnpm tauri:dev` 启动即可正常使用。

## 📄 许可证

[MIT License](./LICENSE) © 2025 qijishijie32
