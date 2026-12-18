# 张培科 · 个人主页

基于 Vite + React + Tailwind + shadcn/ui 的个人学术主页，部署到 <https://zhangpeike.github.io>。

## 功能

- **首页**：个人简介、研究/项目/论文入口
- **研究**：研究兴趣与经历概览
- **项目**：开源硬件与机器人项目展示
- **论文**：论文列表（含技术报告 Tab），支持：
  - 在线预览 PDF（pdfjs-dist，缩放 / 翻页 / 旋转 / 下载）
  - 上传本地 PDF 即时预览（不写入仓库）
- **工具**：工具推荐

## 本地开发

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:8080
npm run build    # 产物输出到 dist/
```

## 添加论文 / 技术报告

1. 把 PDF 文件放进 `public/papers/`（例如 `public/papers/my-paper.pdf`）。
2. 在 [src/data/papers.js](src/data/papers.js) 的 `publications` 数组里新增一条：

```js
{
  id: "paper-x",
  title: "论文标题",
  authors: ["张培科", "..."],
  venue: "会议 / 期刊名",
  year: 2025,
  type: "期刊论文",
  tags: ["关键词"],
  abstract: "摘要",
  pdfUrl: "/papers/my-paper.pdf",
}
```

技术报告在 `techReports` 数组中登记，结构相同。

## 部署（GitHub Pages）

已配置 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

- push 到 `main` 分支自动构建并部署
- 使用 `actions/deploy-pages`，仓库 Settings → Pages → Source 选 **GitHub Actions**
- 支持手动触发（`workflow_dispatch`）

本地验证：

```bash
npm run build
npx vite preview   # 或任意静态服务器指向 dist/
```

## 备注

- `vite.config.js` 中 `base` 默认为 `/`（用户站点）。若改为项目站点，设 `VITE_BASE=/<repo>/`。
- `public/papers/example.pdf` 是占位文件，替换成真实论文后可删除。
