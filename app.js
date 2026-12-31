// 初始化页面标题与页脚
document.getElementById('page-title').textContent = SITE_CONFIG.name;
document.getElementById('footer-text').textContent = `© ${new Date().getFullYear()} ${SITE_CONFIG.name}`;

// 1. 动态时钟
// 1. 动态时钟（日期 + 时间）
function updateClock() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const time = now.toLocaleTimeString('zh-CN', { hour12: false });
    document.getElementById('live-clock').textContent = `${y}年${m}月${d}日 ${time}`;
}
setInterval(updateClock, 1000);
updateClock();
setInterval(updateClock, 1000);
updateClock();

const contentEl = document.getElementById('content');

// 2. 渲染视图函数
function renderHome() {
    const socialLinks = SITE_CONFIG.social.map(s => `<a href="${s.url}" target="_blank">${s.name}</a>`).join('');
    contentEl.innerHTML = `
        <div class="profile">
            <img src="${SITE_CONFIG.avatar}" alt="Avatar" class="avatar">
            <div>
                <h1>${SITE_CONFIG.name}</h1>
                <div class="role">${SITE_CONFIG.role}</div>
            </div>
        </div>
        <p class="bio">${SITE_CONFIG.bio}</p>
        <div class="social">${socialLinks}</div>
    `;
}

function renderProjects() {
    contentEl.innerHTML = SITE_CONFIG.projects.map(p => `
        <div class="project-card">
            <a href="${p.link}" target="_blank">${p.title} ↗</a>
            <p>${p.desc}</p>
            <div class="tech-tag">${p.tech}</div>
        </div>
    `).join('');
}

function renderList(items, tabName) {
    contentEl.innerHTML = items.map((item, index) => `
        <div class="post-item" onclick="loadMarkdown('${item.file}', '${tabName}')">
            <span class="post-title">${item.title}</span>
            <span class="post-date">${item.date}</span>
        </div>
    `).join('');
}

// 3. 加载并解析 CommonMark (.md) 文件
async function loadMarkdown(filePath, backTab) {
    contentEl.innerHTML = `<p style="color:#666;">加载中...</p>`;
    try {
        const res = await fetch(filePath);
        if (!res.ok) throw new Error('文件未找到');
        const text = await res.text();
        contentEl.innerHTML = `
            <span class="back-btn" onclick="switchTab('${backTab}')">← 返回列表</span>
            <article class="markdown-body">${marked.parse(text)}</article>
        `;
    } catch (err) {
        contentEl.innerHTML = `
            <span class="back-btn" onclick="switchTab('${backTab}')">← 返回列表</span>
            <p>加载失败：请检查文件路径 <code>${filePath}</code> 是否正确。</p>
        `;
    }
}

// 4. 导航切换逻辑
function switchTab(tab) {
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
    if (tab === 'home') renderHome();
    else if (tab === 'projects') renderProjects();
    else if (tab === 'posts') renderList(SITE_CONFIG.posts, 'posts');
    else if (tab === 'notes') renderList(SITE_CONFIG.notes, 'notes');
}

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        switchTab(e.target.dataset.tab);
    });
});

// 默认显示主页
renderHome();
