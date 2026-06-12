# 学生个人作品集网站

这是一个基于 React + Vite 的动态交互式学生个人作品集网站。内容通过 `src/data/portfolio.json` 管理，适合后续替换为真实项目、科研成果、获奖经历和联系方式。

## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

构建产物会生成到 `dist`。

## 部署到 GitHub Pages

项目已经包含 GitHub Actions 工作流：`.github/workflows/deploy.yml`。

推送到 GitHub 的 `main` 分支后，GitHub Pages 会自动执行：

```bash
npm ci
npm run build
```

并把 `dist` 发布到 GitHub Pages。

## 部署到 Sites

- 构建命令：`npm run build`
- 发布目录：`dist`

如果后续使用 Netlify，也可以沿用同样的构建设置。
