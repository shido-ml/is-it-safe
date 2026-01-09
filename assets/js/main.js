/*
  調べてから使う — Minimal JS
  - 新着/更新：data/articles.js の window.ARTICLES から自動表示
  - 検索：現状はプレースホルダー（記事が増えたら検索実装）
*/

(function(){
  // ---------- Search (placeholder) ----------
  const input = document.querySelector('#siteSearch');
  const btn = document.querySelector('#searchBtn');
  const toast = document.querySelector('#toast');

  function showToast(msg){
    if(!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.classList.remove('show');
      toast.hidden = true;
    }, 2600);
  }

  function onSearch(){
    const q = (input?.value || '').trim();
    if(!q){
      showToast('検索ワードを入れてね（例：Instagram / ChatGPT / ○○アプリ）');
      input?.focus();
      return;
    }
    showToast(`「${q}」は記事準備中。カテゴリから近いものを探してみてね。`);
  }

  btn?.addEventListener('click', onSearch);
  input?.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') onSearch();
  });

  // ---------- Latest / Updated ----------
  const latestList = document.querySelector('#latestList');
  const updatedList = document.querySelector('#updatedList');

  function formatDate(yyyy_mm_dd){
    if(!yyyy_mm_dd) return '';
    // "2026-01-09" -> "2026/01/09"
    return yyyy_mm_dd.replaceAll('-', '/');
  }

  function resolveUrl(u){
    if(!u) return '#';
    if(/^https?:\/\//.test(u) || u.startsWith('mailto:') || u.startsWith('tel:') || u.startsWith('#')) return u;
    if(u.startsWith('./') || u.startsWith('../')) return u;
    return './' + u; // index.html is root
  }

  function renderList(container, items, emptyMsg){
    if(!container) return;
    container.innerHTML = '';
    if(!items || items.length === 0){
      const div = document.createElement('div');
      div.className = 'item';
      div.innerHTML = `<div><strong>${emptyMsg}</strong></div><span>—</span>`;
      container.appendChild(div);
      return;
    }

    items.forEach(it => {
      const a = document.createElement('a');
      a.className = 'item';
      a.href = resolveUrl(it.url);

      const label = it._label || '';
      const date = it._date || it.published || it.updated;

      a.innerHTML = `
        <div>
          <strong>${it.title || '（無題）'}</strong>
          ${label ? `<div class="note-mini" style="margin-top:2px">${label}</div>` : ``}
        </div>
        <span>${formatDate(date)}</span>
      `;
      container.appendChild(a);
    });
  }

  function bootNews(){
    // data/articles.js を読み込めていない場合
    const all = Array.isArray(window.ARTICLES) ? window.ARTICLES.slice() : [];

    // 正規化
    const normalized = all
      .filter(x => x && x.title && x.url && x.published)
      .map(x => ({
        title: x.title,
        url: x.url,
        category: x.category || '',
        published: x.published,
        updated: x.updated || x.published
      }));

    // 新着：published の降順
    const latest = normalized
      .slice()
      .sort((a,b) => (b.published || '').localeCompare(a.published || ''))
      .slice(0, 5)
      .map(x => ({...x, _date: x.published}));

    // 更新：updated != published のものを updated の降順
    const updated = normalized
      .filter(x => x.updated && x.updated !== x.published)
      .sort((a,b) => (b.updated || '').localeCompare(a.updated || ''))
      .slice(0, 5)
      .map(x => ({...x, _date: x.updated, _label: `更新：${formatDate(x.updated)}`}));

    renderList(latestList, latest, '準備中：記事が追加されるとここに表示されます');
    renderList(updatedList, updated, '準備中：更新した記事がここに表示されます');
  }

  // DOM ready
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', bootNews);
  } else {
    bootNews();
  }
})();
