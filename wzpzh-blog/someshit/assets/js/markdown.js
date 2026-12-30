(function(){

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let out = [], para = [], code = [], inCode = false, quote = [];
    const flushPara = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para=[]; } };
    const flushQuote = () => { if (quote.length) { out.push('<blockquote>' + quote.map(x=>'<p>'+inline(x)+'</p>').join('') + '</blockquote>'); quote=[]; } };
    const inline = (s) => {
      let x = escapeHtml(s);
      x = x.replace(/`([^`]+)`/g, '<code>$1</code>');
      x = x.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      x = x.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      x = x.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
      return x;
    };
    for (const line of lines) {
      if (line.trim().startsWith('```')) {
        flushPara(); flushQuote();
        if (inCode) { out.push('<pre><code>' + escapeHtml(code.join('\n')) + '</code></pre>'); code=[]; inCode=false; }
        else inCode=true;
        continue;
      }
      if (inCode) { code.push(line); continue; }
      if (!line.trim()) { flushPara(); flushQuote(); continue; }
      if (/^>\s?/.test(line)) { flushPara(); quote.push(line.replace(/^>\s?/,'')); continue; }
      flushQuote();
      const h = line.match(/^(#{1,3})\s+(.+)$/);
      if (h) { flushPara(); const level=h[1].length; out.push(`<h${level+1}>${inline(h[2])}</h${level+1}>`); continue; }
      if (/^[-*]\s+/.test(line)) { flushPara(); out.push('<ul><li>'+inline(line.replace(/^[-*]\s+/,''))+'</li></ul>'); continue; }
      if (/^\d+\.\s+/.test(line)) { flushPara(); out.push('<ol><li>'+inline(line.replace(/^\d+\.\s+/,''))+'</li></ol>'); continue; }
      para.push(line.trim());
    }
    flushPara(); flushQuote();
    if (inCode) out.push('<pre><code>'+escapeHtml(code.join('\n'))+'</code></pre>');
    return out.join('\n');
  }
  function parsePost(raw) {
    const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
    if (!match) return null;
    const meta = {};
    match[1].split('\n').forEach(line => {
      const p=line.indexOf(':'); if (p<0) return;
      const key=line.slice(0,p).trim(), value=line.slice(p+1).trim();
      meta[key]=value;
    });
    meta.tags=(meta.tags||'').split(',').map(x=>x.trim()).filter(Boolean);
    meta.content=match[2].trim();
    return meta;
  }

window.BlogMarkdown={renderMarkdown,parsePost};
})();
