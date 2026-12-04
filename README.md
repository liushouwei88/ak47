测试 哈哈

# 个人网站

一个中文个人主页，使用原生 JavaScript、CSS 和 Vite 构建，适配手机与桌面。作品和随笔目前为标明的示例内容，个人标识使用 GitHub 用户名 `liushouwei88`。

## 线上网站

[访问个人网站](https://liushouwei88-personal.leafycow16386.chatgpt.site)

网站由 Sites 公开托管，可直接分享给其他人，不依赖开发环境中的预览服务。`.openai/hosting.json` 记录托管项目和静态构建目录，不包含任何密钥。

## 本地运行

需要 Node.js 20.19+ 或 22.12+。

```sh
npm ci
npm run dev
```

开发服务监听 `0.0.0.0:3000`，端口被占用时会明确报错。云端环境中的 localhost 仅在该环境内可用；远程访问需要配置 HTTP Preview，或使用云端桌面浏览器。

## 构建与预览

```sh
npm run build
npm run preview
```

构建结果位于 `dist/`。开发与生产预览都使用 3000 端口，请先停止开发服务再启动生产预览。静态资源使用相对路径，也可部署到其他静态托管服务。推送 GitHub 不会自动更新线上网站；修改完成后，需要构建并通过 Sites 单独发布。

## 修改个人内容

- `src/content.js`：名字、简介、GitHub 地址、作品和随笔内容。
- `src/main.js`：页面结构、作品筛选、详情弹窗、导航和复制地址交互。
- `src/style.css`：配色、版式和响应式样式。
- `index.html`：页面标题、搜索描述和主题颜色。
- `public/favicon.svg`：浏览器图标。

联系入口目前使用 GitHub 主页，没有公开个人邮箱。剪贴板不可用时，页面会展示可手动复制的地址。

仓库原有的 `story.md` 与 `LICENSE` 保持不变。
