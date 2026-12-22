<p align="center">
  <img width="150" src="./docs/media/logo.svg" alt="mooc helper logo">
</p>

<h1 align="center">MOOC Helper</h1>

<p align="center">查询<strong>中国大学 MOOC(慕课)</strong>课程的<strong>单元测验</strong>、<strong>单元作业</strong>、<strong>期中/期末测试</strong>答案，支持导出 PDF / HTML / Markdown 复习资料。</p>

---

## 功能

- 查询课程单元测验、单元作业、期中/期末测试的答案与解析
- 单选题/多选题/判断题自动标注正确答案，填空题/主观题展示标准答案与评分标准
- **多格式导出** — 支持一键打印 / 另存为 PDF、导出独立 HTML 文件、导出 Markdown 笔记，支持切换是否包含答案与解析
- 支持浅色 / 深色 / 跟随系统主题
- 网页版（Vercel Edge 代理）+ 跨平台桌面端（macOS / Windows / Linux）

## 界面预览

### 浅色模式

![浅色模式预览](./docs/media/preview-light.png)

### 深色模式

![深色模式预览](./docs/media/preview-dark.png)

<details>
<summary>查看更多：课程列表</summary>

![课程列表预览](./docs/media/preview-courses.png)

</details>

## 技术栈

- **前端**：Vite 6 + React 19 + TypeScript 5 + MUI v7 + Zustand
- **桌面端**：Tauri v2（Rust + `plugin-http` / `plugin-store` / `plugin-dialog` / `plugin-fs` / `plugin-shell`）
- **网页代理**：Vercel Edge Functions（`api/mob/[...all].ts`）
- **目录与架构**：新增 `config / types / services / hooks / utils` 分层，合并去重跨平台请求、课程加载与题型卡片组件，拆分导出模块并优化 Vite 分包构建

## 使用

### 网页版

部署到 Vercel 后打开网页，点击右上角**设置**粘贴 `mob-token` 并点击保存即可。

### 桌面端

从 [Releases](https://github.com/Green-hats/mooc-helper-pdf/releases) 下载对应平台安装包：

| 平台 | 文件 |
|------|------|
| macOS | `mooc-helper_*.dmg` |
| Windows | `mooc-helper_*_x64-setup.exe` / `.msi` |
| Linux (Debian/Ubuntu) | `mooc-helper_*.deb` / `.AppImage` |
| Arch Linux | `mooc-helper-*.pkg.tar.zst` |

### 获取 mob-token

使用 [PCAPdroid](./docs/pcapdroid.md) 或 [Charles](./docs/charles.md) 抓取中国大学 MOOC App 的网络请求获取 `mob-token`。

### 导出复习资料

1. 选择课程 → 点击左侧章节下的测验 / 作业 / 考试
2. 在内容区顶部导出栏可切换「含答案」开关，点击对应图标导出：
   - **PDF 图标**：调用打印预览，选择「另存为 PDF」（跨平台通用）
   - **HTML 图标**：导出带样式与防盗链重写的独立 `.html` 文件
   - **Markdown 图标**：导出 `.md` 复习笔记

## 开发

### 环境要求

- Node.js 20+（推荐 22）+ pnpm 10+
- Rust 1.77+ 工具链（构建 Tauri v2 桌面端需要）

### 本地运行

```bash
# 安装依赖
pnpm install

# 启动网页版开发服务器（默认 http://localhost:3000，已内置 /api/mob 代理）
pnpm dev

# 启动桌面端开发模式
pnpm tauri dev
```

### 构建与检查

```bash
# 类型检查 + 构建前端静态产物到 dist/
pnpm build

# 代码规范检查
pnpm lint

# 构建桌面端安装包
pnpm tauri build
```

## 注意事项

- 查询操作会开启一次测验，请在**时间截止前**至少提交一次保证有效成绩
- 题目和答案的排列顺序可能与实际存在差异
- 如需开启桌面端自动更新，请在 `src-tauri/Cargo.toml` 接入 `tauri-plugin-updater` v2，并在 `src-tauri/tauri.conf.json` 配置自己的签名公钥与更新端点

## 来源与维护

本项目基于 [whale4113/mooc-helper](https://github.com/whale4113/mooc-helper) 修改而来，感谢原项目作者提供的基础功能与实现。原项目已停止维护。

本项目由 [Green-hats](https://github.com/Green-hats) 独立维护，增加了多格式导出功能，迁移至 Vite + React 19 + Tauri v2 技术栈，并整理了跨平台桌面端构建与发布流程。

## 免责声明

本项目仅供参考和学习使用，不提供任何保证。使用者自行承担使用风险。

## License

MIT
