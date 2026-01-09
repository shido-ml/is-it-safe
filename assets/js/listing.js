/*
  Category listing renderer
  - Reads window.ARTICLES (from /data/articles.js)
  - Renders items into #categoryList (data-category="apps|ai|web")
*/

(function(){
  function formatDate(yyyy_mm_dd){
    if(!yyyy_mm_dd) return '';
    return yyyy_mm_dd.replaceAll('-', '/');
  }

  
  function resolveUrl(u){
    if(!u) return '#';
    if(/^https?:\/\//.test(u) || u.startsWith('mailto:') || u.startsWith('tel:') || u.startsWith('#')) return u;
    if(u.startsWith('./') || u.startsWith('../')) return u;
    return '../' + u; // pages/* -> up one to root
  }
function el(tag, cls){
    const x = document.createElement(tag);
    if(cls) x.className = cls;
    return x;
  }

  function renderCategory(){
    const container = document.querySelector('#categoryList');
    if(!container) return;

    const category = container.dataset.category || '';
    const all = Array.isArray(window.ARTICLES) ? window.ARTICLES.slice() : [];

    const normalized = all
      .filter(x => x && x.title && x.url && x.published)
      .map(x => ({
        title: x.title,
        url: x.url,
        category: x.category || '',
        published: x.published,
        updated: x.updated || x.published
      }));

    const items = normalized
      .filter(x => !category || x.category === category)
      .sort((a,b) => (b.published || '').localeCompare(a.published || ''))
      .slice(0, 40);

    container.innerHTML = '';

    if(items.length === 0){
      const div = el('div', 'item');
      div.innerHTML = `<div><strong>まだこのカテゴリの記事はありません</strong><div class="note-mini" style="margin-top:2px;">公開したら自動でここに並びます</div></div><span>—</span>`;
      container.appendChild(div);
      return;
    }

    items.forEach(it => {
      const a = el('a', 'item');
      a.href = resolveUrl(it.url);

      const right = it.updated && it.updated !== it.published
        ? `更新：${formatDate(it.updated)}`
        : formatDate(it.published);

      const label = it.updated && it.updated !== it.published
        ? `<div class="note-mini" style="margin-top:2px;">更新あり</div>`
        : ``;

      a.innerHTML = `
        <div>
          <strong>${it.title}</strong>
          ${label}
        </div>
        <span>${right}</span>
      `;
      container.appendChild(a);
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', renderCategory);
  } else {
    renderCategory();
  }
})();
