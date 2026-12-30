(() => {
  const data = window.SITE_DATA;
  const $ = (s, root=document) => root.querySelector(s);
  const updateClock = () => {
    const now = new Date();
    $('#clock').textContent = now.toLocaleTimeString('zh-CN', {hour12:false});
    $('#date').textContent = now.toLocaleDateString('zh-CN', {year:'numeric',month:'long',day:'numeric',weekday:'long'});
  };
  updateClock(); setInterval(updateClock, 1000);
  $('#year').textContent = new Date().getFullYear();
  $('#githubLink').href = data.profile.github;

  // About Me
  const about = data.profile.about || {};
  $('#aboutGreeting').innerHTML = `${about.greeting || '你好'}<span>!</span>`;
  $('#aboutLead').textContent = about.lead || '';
  $('#aboutParagraphs').innerHTML = (about.paragraphs || []).map(text => `<p>${text}</p>`).join('');
  $('#aboutSkills').innerHTML = (about.skills || []).map(skill => `<span>${skill}</span>`).join('');

  const menuButton = $('#menuButton'), nav = $('#nav');
  menuButton?.addEventListener('click', () => {
    const opened = nav.classList.toggle('opened');
    menuButton.setAttribute('aria-expanded', String(opened));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('opened')));

  $('#projectList').innerHTML = data.projects.map((p,i) => `
    <a class="project" href="${p.link}" target="_blank" rel="noopener">
      <div class="project-head"><span>PROJECT / ${String(i+1).padStart(2,'0')}</span><span>${p.year}</span></div>
      <div class="project-body"><div><span class="project-type">${p.type}</span><h3>${p.title}</h3><p>${p.description}</p><div class="chips">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div></div><span class="project-arrow">↗</span></div>
    </a>`).join('');

  const categories = ['全部', ...new Set(data.articles.map(a=>a.category))];
  let category = '全部';
  $('#filters').innerHTML = categories.map(c=>`<button class="filter ${c==='全部'?'active':''}" data-filter="${c}">${c}</button>`).join('');
  const search = $('#search'), articleBox = $('#articles'), empty = $('#empty');
  function render() {
    const q = search.value.trim().toLowerCase();
    const found = data.articles.filter(a => (category==='全部'||a.category===category) && [a.title,a.summary,a.category,...a.tags].join(' ').toLowerCase().includes(q));
    articleBox.innerHTML = found.map(a=>`<a class="article-row" href="article.html?id=${encodeURIComponent(a.id)}">
      <time>${a.date}</time><div><span class="article-category">${a.category} · ${a.read}</span><h3>${a.title}</h3><p>${a.summary}</p><div class="article-tags">${a.tags.map(t=>`#${t}`).join('　')}</div></div><span class="row-arrow">↗</span></a>`).join('');
    empty.hidden = found.length > 0;
  }
  $('#filters').addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]'); if (!btn) return;
    category = btn.dataset.filter;
    $('#filters').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn));
    render();
  });
  search.addEventListener('input', render); render();

  $('#noteList').innerHTML = data.notes.map(n=>`<a class="note" href="article.html?id=${encodeURIComponent(n.article)}">
    <span class="note-number">${n.symbol}</span><div><h3>${n.title}</h3><p>${n.desc}</p><div class="chips">${n.tags.map(t=>`<span>${t}</span>`).join('')}</div></div><span class="note-arrow">↗</span>
  </a>`).join('');

  // 本地计数
  try {
    const key='lin-local-visits', count=Number(localStorage.getItem(key)||0)+1;
    localStorage.setItem(key,String(count)); $('#counter').textContent=`本设备访问 ${count} 次`;
  } catch (_) { $('#counter').textContent='欢迎访问'; }
})();