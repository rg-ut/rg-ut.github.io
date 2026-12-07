# Rgou 的博客

[访问博客](https://rg-ut.github.io)

## 写文章

在 `blog` 目录使用 Node.js 24，首次运行 `npm ci`。

1. 运行 `npx hexo new post "文章标题" --slug article-name`。
2. 编辑 `blog/source/_posts/article-name.md`，正文使用 Markdown。可以在文件开头填写标签和分类。
3. 运行 `npm run dev`，打开终端提示的本地地址。提交前运行 `npm run build`。
4. 把文章改动提交到 GitHub。合并到 `main` 后，GitHub Actions 构建并发布。

`npx hexo new draft "草稿标题"` 可建立草稿，`npm run dev -- --draft` 可预览，`npx hexo publish "草稿文件名"` 将草稿移入正式文章目录。

旧文章的 `permalink` 固定了原链接。已发布文章修改标题时保留原文件名和日期，或显式设置原 `permalink`。已有图片在根目录的 `img`，新文章图片也可放在 `blog/source/img`。

## 首次切换发布方式

在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，然后运行 **Actions → Blog → Run workflow**。切换之前，根目录的历史静态页面继续供原发布方式使用。之后构建结果由工作流上传，`blog/public` 无需提交。
