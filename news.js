(() => {
  'use strict';
  const key = 'elvorix-news-v1';
  const categories = ['Giới thiệu', 'Phong cách', 'Cập nhật'];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const seed = window.ELVORIX_NEWS_DATA || [];
  let local = [];
  try { const saved = JSON.parse(localStorage.getItem(key)); if (Array.isArray(saved)) local = saved.filter(validPost).map(p => ({...p, local:true})); } catch {}
  function validPost(p) { return p && typeof p.id === 'string' && /^[a-z0-9-]{1,100}$/.test(p.id) && typeof p.title === 'string' && p.title.length <= 140 && typeof p.excerpt === 'string' && p.excerpt.length <= 400 && typeof p.body === 'string' && p.body.length <= 50000 && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && categories.includes(p.category); }
  function posts() { const map = new Map(seed.map(p => [p.id,p])); local.forEach(p => map.set(p.id,p)); return [...map.values()].sort((a,b) => b.date.localeCompare(a.date)); }
  function dateLabel(date) { const [year,month,day] = date.split('-'); return `${day}/${month}/${year}`; }
  function meta(post) { return `<div class="news-meta"><span class="news-category">${escape(post.category)}</span><time datetime="${escape(post.date)}">${dateLabel(post.date)}</time>${post.local?'<span class="news-local">Bản lưu trên thiết bị này</span>':''}</div>`; }
  function bodyMarkup(text) { return text.trim().split(/\n\s*\n/).map(block => block.startsWith('## ')?`<h2>${escape(block.slice(3))}</h2>`:`<p>${escape(block)}</p>`).join(''); }
  function currentParams() { return new URLSearchParams(location.hash.split('?')[1] || ''); }
  function render(main, params) {
    const id = params.get('id');
    const article = id && posts().find(p => p.id === id);
    if (id && !article) { document.title = 'Không tìm thấy bài viết — ELVORIX'; main.innerHTML = '<div class="wrap news-empty"><h1>Chưa tìm thấy bài viết</h1><p>Bài viết lưu trên một thiết bị khác sẽ không xuất hiện tại đây.</p><a class="button" href="#news">VỀ TRANG TIN TỨC</a></div>'; return; }
    document.title = (article?article.title:'Tin tức & giới thiệu') + ' — ELVORIX';
    const crumb = `<div class="breadcrumb"><a href="#home">Trang chủ</a> / ${article?'<a href="#news">Tin tức</a> / '+escape(article.title):'Tin tức'}</div>`;
    if (article) {
      main.innerHTML = `<section class="wrap news-page">${crumb}<article class="news-article">${meta(article)}<h1>${escape(article.title)}</h1><p class="news-intro">${escape(article.excerpt)}</p><img class="news-article-cover" src="assets/news-cover.svg" alt="ELVORIX — Everyday. Every you." width="1200" height="760"><div class="news-article-body">${bodyMarkup(article.body)}</div><div class="news-article-actions"><a href="#news">Tất cả bài viết</a><button type="button" data-news-edit="${escape(article.id)}">Sửa bài trên thiết bị này</button></div></article></section>`;
      return;
    }
    main.innerHTML = `<section class="wrap news-page">${crumb}<div class="news-heading"><div><span class="news-kicker">THE ELVORIX JOURNAL</span><h1>Tin tức ELVORIX</h1><p>Câu chuyện thương hiệu, giới thiệu website và cảm hứng cho phong cách mỗi ngày.</p></div><button class="button" type="button" data-news-new>VIẾT BÀI</button></div><div class="news-list">${posts().map(p => `<article class="news-card"><a class="news-card-image" href="#news?id=${encodeURIComponent(p.id)}" aria-label="Đọc ${escape(p.title)}"><img src="assets/news-cover.svg" alt="ELVORIX Journal" width="1200" height="760" loading="lazy"></a><div>${meta(p)}<h2><a href="#news?id=${encodeURIComponent(p.id)}">${escape(p.title)}</a></h2><p>${escape(p.excerpt)}</p><a class="news-read" href="#news?id=${encodeURIComponent(p.id)}">Đọc bài viết</a></div></article>`).join('')}</div><div class="news-tools"><p>Bài bạn tự soạn được lưu trong trình duyệt này. Tải bản sao để giữ nội dung và dùng khi cập nhật bài lên website cho mọi người đọc.</p><button type="button" data-news-export>Tải bản sao bài viết</button></div></section>`;
  }
  const dialog = document.createElement('dialog');
  dialog.id = 'news-editor'; dialog.className = 'news-form-dialog'; dialog.setAttribute('aria-labelledby','news-editor-title');
  document.body.append(dialog);
  function today() { return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()); }
  function openEditor(id) {
    const post = posts().find(p => p.id === id) || {id:'',title:'',category:'Giới thiệu',date:today(),excerpt:'',body:''};
    dialog.innerHTML = `<div class="news-editor-head"><h2 id="news-editor-title">${id?'Chỉnh sửa bài viết':'Viết bài mới'}</h2><button class="icon-button" type="button" data-news-cancel aria-label="Đóng trình soạn bài"><svg><use href="#i-close"/></svg></button></div><form id="news-form" class="news-editor-body"><p class="news-editor-note">Lưu bản viết trên trình duyệt này. Bài mới chưa tự xuất hiện cho người khác; bạn có thể tải bản sao để cập nhật lên website.</p><input type="hidden" id="news-id" value="${escape(post.id)}"><div class="news-editor-grid"><label class="news-field news-field-wide">Tiêu đề bài viết<input id="news-title" required maxlength="140" value="${escape(post.title)}" placeholder="Ví dụ: Câu chuyện ELVORIX"></label><label class="news-field">Chuyên mục<select id="news-category">${categories.map(c=>`<option ${post.category===c?'selected':''}>${c}</option>`).join('')}</select></label><label class="news-field">Ngày bài viết<input id="news-date" type="date" required value="${escape(post.date)}"></label><label class="news-field news-field-wide">Giới thiệu ngắn<textarea id="news-excerpt" required maxlength="400" rows="3" placeholder="Một vài câu giới thiệu bài viết...">${escape(post.excerpt)}</textarea></label><label class="news-field news-field-wide">Nội dung bài viết<textarea id="news-body" required maxlength="50000" rows="12" placeholder="Viết câu chuyện của bạn tại đây...">${escape(post.body)}</textarea><small>Xuống hai dòng để tạo đoạn mới. Viết “## Tiêu đề mục” trên một đoạn riêng để tạo tiêu đề phụ.</small></label></div><div class="news-editor-actions"><button class="button" type="submit">LƯU TRÊN THIẾT BỊ</button><button class="button outline" type="button" data-news-preview>XEM TRƯỚC</button><button class="button outline" type="button" data-news-cancel>HỦY</button></div><p id="news-editor-message" class="news-editor-message" role="status" aria-live="polite"></p><section class="news-preview" id="news-preview" aria-label="Bản xem trước bài viết" hidden></section></form>`;
    dialog.showModal();
  }
  function readForm() { return {id:dialog.querySelector('#news-id').value || 'bai-viet-'+(globalThis.crypto?.randomUUID?.() || Date.now().toString(36)),title:dialog.querySelector('#news-title').value.trim(),category:dialog.querySelector('#news-category').value,date:dialog.querySelector('#news-date').value,excerpt:dialog.querySelector('#news-excerpt').value.trim(),body:dialog.querySelector('#news-body').value.trim(),local:true}; }
  function savePost(event) {
    event.preventDefault(); const post = readForm();
    if (!validPost(post) || !post.title || !post.excerpt || !post.body) { dialog.querySelector('#news-editor-message').textContent = 'Hãy điền đủ tiêu đề, ngày, giới thiệu ngắn và nội dung.'; return; }
    const next = [...local.filter(p => p.id !== post.id),post];
    try { localStorage.setItem(key,JSON.stringify(next)); } catch { dialog.querySelector('#news-editor-message').textContent = 'Trình duyệt chưa lưu được bài. Hãy sao chép nội dung trước khi đóng cửa sổ và thử bật quyền lưu dữ liệu cho trang.'; return; }
    local = next; dialog.close(); const hash = '#news?id='+encodeURIComponent(post.id);
    if (location.hash === hash) render(document.querySelector('#main'),currentParams()); else location.hash = hash;
  }
  function download() {
    const data = posts().map(({local,...post})=>post);
    const url = URL.createObjectURL(new Blob([JSON.stringify({version:1,brand:'ELVORIX',posts:data},null,2)],{type:'application/json;charset=utf-8'}));
    const link = document.createElement('a'); link.href = url; link.download = 'ELVORIX-bai-viet.json'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  document.addEventListener('submit',event=>{if(event.target.id==='news-form')savePost(event);});
  document.addEventListener('click',event=>{
    const button = event.target.closest('button'); if (!button) return;
    if (button.hasAttribute('data-news-new')) openEditor();
    if (button.hasAttribute('data-news-edit')) openEditor(button.dataset.newsEdit);
    if (button.hasAttribute('data-news-cancel')) dialog.close();
    if (button.hasAttribute('data-news-export')) download();
    if (button.hasAttribute('data-news-preview')) {
      const post = readForm(), preview = dialog.querySelector('#news-preview'); preview.hidden = false;
      preview.innerHTML = `<strong>BẢN XEM TRƯỚC</strong><h1>${escape(post.title || 'Tiêu đề bài viết')}</h1><p class="news-intro">${escape(post.excerpt)}</p><div class="news-article-body">${bodyMarkup(post.body)}</div>`;
      preview.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
  window.ELVORIX_NEWS = {render};
})();
