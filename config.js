const SITE_CONFIG = {
    // 基础信息
    name: "wzpzh",
    role: "学生",
    bio: "个人简介Test",
    avatar: "pictures/wzpzh-photo1.jpg", // 可替换为你的图片链接或本地路径
    
    // 社交链接
    social: [
        { name: "GitHub", url: "https://github.com/wzpzhQAQ" },
        { name: "X", url: "https://x.com/wzpzh1212" },
        { name: "Bilibili", url: "https://space.bilibili.com/3546630716393495" },
        { name: "Youtube", url: "https://www.youtube.com/@wzpzh" },
        { name: "Gmail", url: "mailto:wzpzh8888@gmail.com" },
        { name: "outlook", url: "mailto:wzpzh2024@outlook.com" },
    ],

    // 项目展示
    projects: [
        {
            title: "个人博客",
            desc: "基于 GitHub Pages 和 CommonMark （错误的） 由于GPT限额所以用Gemini构建的（正确的）零构建静态博客。",
            link: "https://github.com/wzpzhQAQ/wzpzhQAQ.github.io",
            tech: "HTML / CSS / JS"
        },
        {
            title: "洛谷账号",
            desc: "OIer蒟蒻的洛谷账号喵/.",
            link: "https://www.luogu.com.cn/user/778360",
            tech: "C++"
        }
    ],

    // 技术博客列表（对应 posts/ 文件夹下的文件名）
    posts: [
        { title: "Test some Shit", date: "2026-12-31", file: "posts/hello-world.md" }
    ],

    // 学习笔记列表（对应 notes/ 文件夹下的文件名）
    notes: [
        { title: "Test some Shit", date: "2026-12-31", file: "notes/cpp-basics.md" }
    ]
};
