/* 以下为GPT免费版所写滴Shit 本人将学一些js以及开更多的对话改这个B东西 用MS VScode ( 微软大战代码?! )改的js文件*/
window.SITE_DATA = {
  profile: {
    name: "wzpzh",
    github: "https://github.com/wzpzhQAQ",
    about: {
      greeting: "你好(窝不好)",
      lead: "我是一个喜欢探索技术、数学与科学的学习者。(错误的)",
      paragraphs: [
        "我相信持续积累的力量。通过编程解决问题，通过写作梳理思路，通过项目把抽象的想法变成可以体验的作品。",
        "这个网站是我的数字花园，会随着学习和实践不断生长。"
      ],
      skills: ["学习一些SM的编程与算法", "网页开发", "数学与物理", "持续学习"]
    }
  },
  projects: [
    { title:"个人博客网站（在建）", type:"WEB DEVELOPMENT", year:"2026", description:"", stack:["HTML","CSS","JavaScript"], link:"http://github.com/wzpzhQAQ" },
    { title:"算法学习仓库", type:"PROGRAMMING", year:"2026", description:"准备扔点OI题(C/C++实现)的Shit题解进去。", stack:["C++","Algorithms"], link:"http://github.com/wzpzhQAQ" },
    { title:"学习效率小工具", type:"EXPERIMENT", year:"2026", description:"将日常学习中遇到的小需求做成简单、实用的网页工具。", stack:["JavaScript","UI"], link:"http://github.com/wzpzhQAQ" }
  ],
  articles: [
    { id:"knowledge-system", date:"2026-12-20", category:"学习方法", read:"5 分钟", title:"(以下是GPT滴废话喵) 建立一个真正有用的个人知识库", summary:"从收集资料到理解、整理和复盘，让笔记成为可以持续使用的知识系统。", tags:["知识管理","学习"], content:[
      ["p","学习时，我们很容易收藏大量资料，却很少回头整理。知识库的价值不在于收集了多少内容，而在于它能否帮助我们重新理解和使用知识。"],
      ["h2","从问题出发"],
      ["p","遇到一个值得研究的问题时，先记录问题本身，再补充结论、推导过程和参考资料。围绕问题组织的笔记，通常比单纯按照日期堆积内容更容易检索。"],
      ["h2","保持小而清晰"],
      ["p","一篇笔记尽量围绕一个核心概念。复杂主题可以拆成多篇，并通过链接建立关联。定期回顾时，优先补充曾经理解不清楚的地方。"],
      ["quote","笔记不是知识的仓库，而是重新进入思考的入口。"],
      ["h2","让知识接受实践检验"],
      ["p","通过做题、写程序或完成项目检验理解，再把新发现补充回笔记。学习、实践、记录和复盘由此形成循环。"]
    ]},
    { id:"vanilla-js", date:"2026-12-12", category:"前端开发", read:"4 分钟", title:"用原生 JavaScript 为网页添加交互", summary:"从 DOM 查询到事件监听，认识不依赖框架也能完成的前端交互。", tags:["JavaScript","DOM"], content:[
      ["p","(以下为GPT滴废话喵)浏览器提供了 DOM API，使 JavaScript 能够读取和修改页面元素。对于小型网站，原生 JavaScript 已经足以完成搜索、筛选和菜单交互。"],
      ["h2","获取页面元素"],
      ["code","const button = document.querySelector('#myButton');\nconst output = document.querySelector('#output');"],
      ["h2","监听用户操作(pzh没有这么干，只不过GPT写的，本网站甚至没有任何后端)"],
      ["code","button.addEventListener('click', () => {\n  output.textContent = '按钮已点击';\n});"],
      ["p","把数据与页面渲染分开，可以让代码更容易维护。数据发生变化时，重新渲染相关区域，而不是在多个位置重复修改 HTML。"]
    ]},
    { id:"algorithm-basics", date:"2026-11-28", category:"算法", read:"6 分钟", title:"从暴力枚举开始理解算法优化", summary:"先建立正确的解法，再分析复杂度，最后寻找减少重复计算的方法。", tags:["算法","复杂度"], content:[
      ["p","面对算法题时，暴力枚举通常是很好的起点。它帮助我们明确搜索空间、约束条件以及正确答案的定义。"],
      ["h2","先保证正确性"],
      ["p","写出最直接的算法，检查边界情况，并用小规模样例验证思路。不要在还没弄清问题时过早优化。"],
      ["h2","分析时间复杂度"],
      ["p","估算循环执行次数，关注输入规模增长时运算量如何变化。若双重循环处理 n 个元素，通常需要考虑 O(n²) 级别的操作量。"],
      ["h2","寻找重复工作"],
      ["p","排序、哈希表、双指针、前缀和和动态规划等方法，常常通过保存信息或改变遍历方式来避免重复计算。"]
    ]}
  ],

  notes: [
    { symbol:"01", title:"C++ 与算法 (扎啤滴窝学滴跟shit一样)", desc:"语法基础、数据结构、复杂度分析与竞赛题解。", tags:["C++","算法"], article:"algorithm-basics" },
    { symbol:"02", title:"数学学习 (本人滴数学就是Shit)", desc:"定义、定理、典型例题与解题方法的整理。", tags:["数学","思维"], article:"knowledge-system" },
    { symbol:"03", title:"科学学习 (不如改成只有化学 物理30分滴窝真没话说了)", desc:"科学概念、规律、模型和实验现象的记录。", tags:["物理","科学"], article:"knowledge-system" },
    { symbol:"04", title:"前端开发 (学不会)", desc:"HTML、CSS、JavaScript 与网页项目实践。", tags:["Web","JavaScript"], article:"vanilla-js" }
  ]
};