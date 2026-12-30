---
id: vanilla-js
date: 2026-12-12
category: 前端开发
read: 4 分钟
title: 用原生 JavaScript 为网页添加交互
summary: 从 DOM 查询到事件监听，认识不依赖框架也能完成的前端交互。
tags: JavaScript, DOM
---

(以下为GPT滴废话喵)浏览器提供了 DOM API，使 JavaScript 能够读取和修改页面元素。对于小型网站，原生 JavaScript 已经足以完成搜索、筛选和菜单交互。

## 获取页面元素

```js
const button = document.querySelector('#myButton');
const output = document.querySelector('#output');
```

## 监听用户操作(pzh没有这么干，只不过GPT写的，本网站甚至没有任何后端)

```js
button.addEventListener('click', () => {
  output.textContent = '按钮已点击';
});
```

把数据与页面渲染分开，可以让代码更容易维护。数据发生变化时，重新渲染相关区域，而不是在多个位置重复修改 HTML。