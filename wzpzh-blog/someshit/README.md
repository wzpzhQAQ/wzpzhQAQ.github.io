# 个人博客（Markdown 文章版）

这是一个 GitHub Pages 静态博客。**以后写文章只需要新建 `.md` 文件，不需要编辑 JavaScript。**

## 文件结构

```text
├── index.html
├── article.html
├── posts/
│   ├── index.json          # 文章文件清单
│   ├── knowledge-system.md
│   ├── vanilla-js.md
│   └── algorithm-basics.md
└── assets/
    ├── css/style.css
    └── js/
        ├── data.js         # 个人资料、项目、学习笔记
        ├── markdown.js     # Markdown 显示功能，不用修改
        ├── app.js
        └── article.js
```

## 如何新增文章

### 第一步：新建 Markdown 文件

在 `posts` 文件夹里新建文件，例如 `my-first-post.md`。

把下面模板复制进去：

```markdown
---
id: my-first-post
date: 2026-12-30
category: 学习记录
read: 3 分钟
title: 我的第一篇文章
summary: 用一句话介绍这篇文章。
tags: 随笔, 学习
---

这里写第一段正文。Markdown 会自动排版。

## 这是一个小标题

继续写正文。段落之间空一行。

**这段文字会加粗**，*这段文字会倾斜*。

> 这里是一段引用。

- 这是无序列表第一项
- 这是无序列表第二项

1. 这是有序列表第一项
2. 这是有序列表第二项

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, world!" << endl;
    return 0;
}
```

[这是一个链接](https://github.com/)
```

### 第二步：把文件名加入文章清单

打开 `posts/index.json`，在数组中加入文件名：

```json
[
  "knowledge-system.md",
  "vanilla-js.md",
  "algorithm-basics.md",
  "my-first-post.md"
]
```

注意：文件名必须和你新建的 Markdown 文件完全一致，字符串之间用英文逗号分隔。

### 第三步：上传到 GitHub

把新建的 `.md` 文件和修改后的 `posts/index.json` 上传到仓库对应位置。等待 GitHub Pages 更新后，首页会自动显示新文章。

## Markdown 常用语法

| 想要的效果 | 写法 |
|---|---|
| 一级标题 | `# 标题` |
| 二级标题 | `## 标题` |
| 三级标题 | `### 标题` |
| **粗体** | `**文字**` |
| *斜体* | `*文字*` |
| 引用 | `> 文字` |
| 无序列表 | `- 内容` |
| 有序列表 | `1. 内容` |
| 行内代码 | `` `代码` `` |
| 代码块 | 用三组反引号包住代码，并可在开头注明语言 |
| 链接 | `[文字](https://example.com)` |

## 修改个人资料

编辑 `assets/js/data.js` 中的 `profile`：
- `name`：首页姓名和页脚名称
- `brand`：顶部 Logo
- `city`：所在城市
- `hero`：首页欢迎语、标语和简介
- `about`：About Me 内容
- `github`：GitHub 地址
- `projects`：项目展示
- `notes`：学习笔记栏目

新增文章不需要改 `data.js`，只需要新增 `.md` 文件并登记到 `posts/index.json`。

## GitHub Pages 部署

1. 将项目文件上传到 GitHub 仓库根目录。
2. 打开 Settings → Pages。
3. Source 选择 Deploy from a branch。
4. Branch 选择 `main`，目录选择 `/ (root)`，保存。
5. 等待部署完成后访问网站。

注意：文章页使用静态文件读取，建议通过 GitHub Pages 或本地静态服务器预览，不要直接双击 `index.html` 用 `file://` 打开。
