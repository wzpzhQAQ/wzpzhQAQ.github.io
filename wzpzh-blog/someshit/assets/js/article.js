(() => {
  const data = window.SITE_DATA;
  const id = new URLSearchParams(location.search).get('id');
  const article = data.articles.find(a=>a.id===id);
  const root = document.querySelector('#article');
  document.querySelector('#year').textContent = new Date().getFullYear();
  const profile = data.profile;

  document.querySelector('#siteBrand').textContent = profile.brand;
  document.querySelector('#footerBrand').textContent = profile.brand;
  document.querySelector('#footerName').textContent = profile.name;

  document.title = '文章 — ' + profile.brand + '.';
  
  if (!article) {
    root.innerHTML='<p class="index">404 / NOT FOUND</p><h1>没有找到这篇文章。</h1><p>请返回文章列表重新选择。</p>';
    return;
  }
  document.title=article.title+' — 何意味.';
  const body=article.content.map(([type,content])=>{
    if(type==='h2') return `<h2>${content}</h2>`;
    if(type==='quote') return `<blockquote>${content}</blockquote>`;
    if(type==='code') return `<pre><code>${content.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</code></pre>`;
    return `<p>${content}</p>`;
  }).join('');
  root.innerHTML=`<div class="article-meta">${article.category}　/　${article.date}　/　${article.read}</div><h1>${article.title}</h1><p class="article-summary">${article.summary}</p><div class="article-content">${body}</div><div class="article-foot"><span>${article.tags.map(t=>'#'+t).join('　')}</span><a href="index.html#writing">← 更多文章</a></div>`;
})();