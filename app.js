// 初始化页面标题与页脚
document.getElementById('page-title').textContent = SITE_CONFIG.name;
document.getElementById('footer-text').textContent = `2026 - ${new Date().getFullYear()} ${SITE_CONFIG.name}'s blog`;

// 1. 动态时钟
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

const contentEl = document.getElementById('content');

// 当前列表筛选状态
const filterState = {
    posts: { category: '全部', tag: '全部' },
    notes: { category: '全部', tag: '全部' }
};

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
    const state = filterState[tabName];
    const categories = ['全部', ...new Set(items.map(i => i.category).filter(Boolean))];
    const tags = ['全部', ...new Set(items.flatMap(i => i.tags || []).filter(Boolean))];

    const filtered = items.filter(item => {
        const matchCat = state.category === '全部' || item.category === state.category;
        const matchTag = state.tag === '全部' || (item.tags || []).includes(state.tag);
        return matchCat && matchTag;
    });

    const catHtml = categories.map(c =>
        `<button type="button" class="filter-chip ${state.category === c ? 'active' : ''}" onclick="setFilter('${tabName}', 'category', '${c.replace(/'/g, "\\'")}')">${c}</button>`
    ).join('');

    const tagHtml = tags.map(t =>
        `<button type="button" class="filter-chip ${state.tag === t ? 'active' : ''}" onclick="setFilter('${tabName}', 'tag', '${t.replace(/'/g, "\\'")}')">${t === '全部' ? '全部' : '#' + t}</button>`
    ).join('');

    const listHtml = filtered.length
        ? filtered.map(item => {
            const tagsStr = (item.tags || []).map(t => `<span class="tag-badge">#${t}</span>`).join(' ');
            const catStr = item.category ? `<span class="cat-badge">${item.category}</span>` : '';
            return `
                <div class="post-item" onclick="loadMarkdown('${item.file}', '${tabName}')">
                    <div class="post-meta-left">
                        <span class="post-title">${item.title}</span>
                        <div class="post-badges">${catStr}${tagsStr}</div>
                    </div>
                    <span class="post-date">${item.date}</span>
                </div>
            `;
        }).join('')
        : `<p style="color:var(--muted);padding:16px 0;">当前筛选条件下暂无内容。</p>`;

    contentEl.innerHTML = `
        <div class="filter-bar">
            <div class="filter-group">
                <span class="filter-label">分类：</span>
                ${catHtml}
            </div>
            <div class="filter-group">
                <span class="filter-label">标签：</span>
                ${tagHtml}
            </div>
        </div>
        ${listHtml}
    `;
}

function setFilter(tabName, type, value) {
    filterState[tabName][type] = value;
    const items = tabName === 'posts' ? SITE_CONFIG.posts : SITE_CONFIG.notes;
    renderList(items, tabName);
}

// 3. 加载并解析 CommonMark (.md) 文件 + 代码高亮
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
        if (window.hljs) {
            contentEl.querySelectorAll('pre code').forEach(block => {
                hljs.highlightElement(block);
            });
        }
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

// 5. 回到顶部 & 回到上次阅读位置
const btnTop = document.getElementById('btn-scroll-top');
const btnBackPos = document.getElementById('btn-back-pos');
let lastSavedScrollY = 0;

btnTop.addEventListener('click', () => {
    const currentY = window.scrollY || window.pageYOffset;
    if (currentY > 120) {
        lastSavedScrollY = currentY;
        btnBackPos.style.display = 'inline-block';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

btnBackPos.addEventListener('click', () => {
    if (lastSavedScrollY > 0) {
        window.scrollTo({ top: lastSavedScrollY, behavior: 'smooth' });
        btnBackPos.style.display = 'none';
    }
});

// 默认显示主页
renderHome();
