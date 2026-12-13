# 刘梦凡 · 个人主页

一个可直接部署到 GitHub Pages 的纯静态个人主页。页面不需要构建工具，也不依赖第三方前端框架。

## 本地预览

双击 `index.html` 即可预览。更推荐在当前目录启动一个本地服务器：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，仓库名为 `你的GitHub用户名.github.io`。
2. 将本文件夹中的全部文件上传到该仓库根目录。
3. 打开仓库的 `Settings > Pages`。
4. 在 `Build and deployment` 中将 `Source` 设为 `Deploy from a branch`。
5. 选择 `main` 分支和 `/ (root)` 目录，保存设置。
6. 等待约 1 分钟后，访问 `https://你的GitHub用户名.github.io`。

如果部署到普通仓库（例如 `portfolio`），需要在仓库 `Settings > Pages` 中选择该分支，最终地址会是 `https://你的GitHub用户名.github.io/portfolio/`。页面中的相对资源路径已经兼容这种部署方式。

## 上线前修改

- 在 `index.html` 中搜索 `https://github.com/your-username`，替换成个人 GitHub 主页地址。
- 如需调整个人信息、项目描述或邮箱，直接修改 `index.html` 中的文字。
- 项目成果直接链接到 `assets/achievements/` 中的真实周报和会议纪要 PDF，不再展示自动总结页面。
- 项目里程碑图和甘特图作为独立 PNG 图片直接展示，不写入周报文件。
- 项目成果入口中新增“里程碑与甘特图”，点击会打开独立的 `project-charts.html` 页面。
- 奖项区域仅作展示，不设置证书跳转，并已为每个奖项标注年份。
- 已放入项目原始成果及对应 PDF，文件说明见 `assets/achievements/README.md`。
- 页面会检查成果文件是否存在。未上传时显示“待上传”，上传后刷新页面即可直接打开。
- 奖项与荣誉根据项目简历整理，如名称或年份有更新，请同步修改首页。
- 社交分享图位于 `assets/social-preview.png`；页面更新后可重新截图替换。
- 页面颜色集中在 `styles.css` 顶部的 `:root` 变量中，修改 `--blue` 与 `--bg` 即可快速换色。

## 文件结构

```text
.
├── index.html
├── project-charts.html
├── styles.css
├── charts-page.css
├── script.js
├── assets/
│   ├── achievements/
│   ├── awards-preview.png
│   ├── charts-preview.png
│   ├── favicon.svg
│   ├── project-preview.png
│   └── social-preview.png
└── README.md
```

页面包含响应式导航、滚动入场动画、邮箱复制、键盘焦点样式和“减少动态效果”适配。
