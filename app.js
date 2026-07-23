const pages = [
  { id: 'home', label: 'Home', sub: 'ホーム' },
  { id: 'movie', label: 'Movie', sub: '動画一覧' },
  { id: 'document', label: 'Document', sub: '記事一覧' },
  { id: 'discord', label: 'Discord', sub: 'サーバー' },
  { id: 'badge', label: 'Badge', sub: 'バッジ一覧' },
  { id: 'member', label: 'Member', sub: 'メンバー' },
  { id: 'calendar', label: 'Calendar', sub: 'カレンダー' },
  { id: 'dictionary', label: 'Dictionary', sub: '辞典' },
  { id: 'gallery', label: 'Gallery', sub: 'ギャラリー' },
];

const app = document.querySelector('#app');
const toast = document.querySelector('#toast');
let toastTimer = null;
let homeSlide = 0;

const esc = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

function media(type = 'IMAGE', ratio = '16-9', extraClass = '') {
  const isVideo = type === 'VIDEO' || type === 'THUMBNAIL';
  return `<div class="media-placeholder aspect-${ratio} ${isVideo ? 'media-placeholder--video' : ''} ${extraClass}" aria-label="${type} dummy"><span class="media-label">${type}</span></div>`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function header(activeId) {
  return `
    <header class="site-header">
      <a class="logo" href="?page=home" data-page="home" aria-label="BCC BASE ホーム">BCC BASE</a>
      <nav class="main-nav" aria-label="メインナビゲーション">
        <ul class="nav-list">
          ${pages.map(page => `
            <li>
              <a class="nav-link" href="?page=${page.id}" data-page="${page.id}" ${page.id === activeId ? 'aria-current="page"' : ''}>
                <span class="nav-main">${page.label}</span>
                <span class="nav-sub">${page.sub}</span>
              </a>
            </li>`).join('')}
        </ul>
      </nav>
      <button class="avatar" type="button" data-action="profile" aria-label="プロフィール">B</button>
    </header>`;
}

function titleBand(title, sub) {
  return `<section class="page-title-band"><div><h1>${title}</h1><p>${sub}</p></div></section>`;
}

function searchBar({ placeholder = 'ワードで検索する', select = false } = {}) {
  return `
    <section class="search-bar-wrap">
      <div class="container">
        <form class="search-bar ${select ? 'search-bar--select' : ''}" data-search-form>
          <input class="input" name="q" type="search" placeholder="${placeholder}" aria-label="検索ワード" />
          ${select ? `<select class="select" name="level" aria-label="レベル"><option>全てのレベル</option><option>初心者</option><option>中級者</option><option>上級者</option></select>` : ''}
          <button class="button" type="submit">検索</button>
        </form>
      </div>
    </section>`;
}

function stats(items) {
  return `<section class="stats stats--${items.length}">${items.map(item => `<div class="stat"><p class="stat-label">${item.label}</p><p class="stat-value">${item.value}<small>${item.unit || ''}</small></p></div>`).join('')}</section>`;
}

function sectionTitle(title, note = '', right = '') {
  return `<div class="section-heading-row"><div class="section-heading-group"><h2 class="section-heading">${title}</h2>${note ? `<span class="section-note">${note}</span>` : ''}</div>${right}</div>`;
}

function chips(labels, activeIndex = 0) {
  return `<div class="chips" data-chips>${labels.map((label, index) => `<button class="chip ${index === activeIndex ? 'is-active' : ''}" type="button" data-chip="${esc(label)}">${esc(label)}</button>`).join('')}</div>`;
}

function meta() {
  return `<div class="meta"><span>◉ 372</span><span>♥ 45</span><span>● 5</span></div>`;
}

function videoCard(index = 0) {
  const titles = [
    '自分の輪郭を作る「外界との対話」について',
    '未来を切り拓く思考法と実践のステップ',
    '効果的なリーダーシップの秘訣と成功事例',
    '新しい配信企画を形にする方法',
    'コミュニティ運営で大切にしたいこと',
  ];
  return `<article class="video-card searchable" data-search="${titles[index % titles.length]}">
    ${media('THUMBNAIL', '16-9')}
    <h3>${titles[index % titles.length]}</h3>
    ${meta()}
    <p>#BCC重要資料　#マインドセット</p>
    <p>2026/01/02</p>
  </article>`;
}

function miniVideoCard(index = 0, highlight = false) {
  return `<article class="mini-video-card ${highlight ? 'is-highlight' : ''} searchable" data-search="配信術 外界との対話 STEP ${index + 2}">
    ${media('THUMBNAIL', '16-9')}
    <div><span class="tag">STEP ${index + 2}・配信術</span><h4>自分の輪郭を作る「外界との対話」について</h4>${meta()}</div>
  </article>`;
}

function renderHome() {
  const slides = [
    { badge: '最新', title: 'TikTok LIVE攻略 完全版 2026' },
    { badge: '注目', title: 'YouTubeサムネイル設計の正解' },
    { badge: '特集', title: '配信者のための実践ロードマップ' },
  ];
  const current = slides[homeSlide];
  return `
    ${header('home')}
    <main>
      <section class="home-hero">
        <div class="container--video hero-carousel">
          <button class="carousel-arrow carousel-arrow--left" type="button" data-carousel="prev" aria-label="前のスライド">‹</button>
          <article class="hero-card">
            ${media('VIDEO', '16-9')}
            <div class="hero-copy">
              <span class="tag">${current.badge}</span>
              <h2>${current.title}</h2>
              <div class="hero-actions"><button class="button" type="button" data-action="play">▶ 再生</button><button class="button button--dark" type="button" data-action="detail">詳細</button></div>
            </div>
          </article>
          <button class="carousel-arrow carousel-arrow--right" type="button" data-carousel="next" aria-label="次のスライド">›</button>
          <div class="carousel-dots">${slides.map((_, i) => `<button class="carousel-dot ${i === homeSlide ? 'is-active' : ''}" type="button" data-slide="${i}" aria-label="スライド${i + 1}"></button>`).join('')}</div>
        </div>
      </section>
      <section class="badge-ticker">
        <div class="badge-ticker-inner"><button class="ticker-arrow" type="button">◀</button><div class="ticker-content"><p class="ticker-title">ライジングスター — フォロワー1,000人達成</p><div class="ticker-progress"><span></span></div></div><button class="ticker-arrow" type="button">▶</button></div>
      </section>
      <section class="page-section">
        <div class="container home-grid">
          <div>
            <article class="lead-card card">
              ${media('VIDEO', '16-9')}
              <div class="lead-card-body"><span class="tag">2026/11/01</span><h3>新着動画 #14「TikTok LIVE攻略 完全版 2026」</h3><div class="lead-card-footer"><p>配信時間・タグ設定・コメント対応の優先順位を整理した最新版です。</p><button class="button" type="button" data-action="play">動画を見る</button></div></div>
            </article>
            <div class="content-row">
              ${sectionTitle('人気動画')}
              <div class="video-stat-grid"><div class="video-stat"><span>全動画</span><strong>138本</strong></div><div class="video-stat"><span>今月追加</span><strong>22本</strong></div><div class="video-stat"><span>未視聴</span><strong>128本</strong></div></div>
              <div class="mini-video-list">${Array.from({ length: 4 }, (_, i) => miniVideoCard(i, i === 1)).join('')}</div>
            </div>
          </div>
          <aside>
            ${sectionTitle('人気記事')}
            <div class="card" style="padding:18px 20px"><div class="simple-list">${Array.from({ length: 5 }, (_, i) => `<article class="simple-list-item"><span class="rank">${i + 1}</span><div><h3>3月度 BVP昇格者12名を発表しました</h3><p>2026年3月18日にコミュニティ内でお知らせしました</p></div></article>`).join('')}</div></div>
            <div class="content-row">${sectionTitle('直近のスケジュール')}<div class="schedule-list">${[['4月','15','配信準備','20:00〜Discord'],['4月','22','配信準備','20:00〜Discord'],['4月','29','配信準備','20:00〜Discord'],['5月','6','配信準備','20:00〜Discord'],['5月','13','新企画ミーティング','19:00〜Zoom']].map(item => `<article class="schedule-item"><div class="schedule-date"><small>${item[0]}</small>${item[1]}</div><div><h3>${item[2]}</h3><p>${item[3]}</p></div></article>`).join('')}</div></div>
          </aside>
        </div>
      </section>
    </main>`;
}

function renderMovie() {
  return `${header('movie')}<main>${titleBand('Movie','動画一覧')}${searchBar()}${stats([{label:'全動画',value:'138',unit:'本'},{label:'今月追加',value:'22',unit:'本'},{label:'未視聴',value:'128',unit:'本'}])}
  <section class="page-section"><div class="container--video">${chips(['すべて','ひとくち動画','ひとくち動画','ひとくち動画','ひとくち動画','ひとくち動画','+R18'])}${sectionTitle('まずはこの5本')}
  <div class="feature-grid"><article class="feature-main card searchable" data-search="STEP 1 配信術 外界との対話">${media('VIDEO','16-9')}<div class="feature-main-body"><span class="tag">STEP 1・配信術</span><h3>自分の輪郭を作る「外界との対話」について</h3>${meta()}<p>#BCC重要資料　#マインドセット</p><p>2026/01/02</p></div></article><div class="feature-side-list">${Array.from({length:4},(_,i)=>miniVideoCard(i,i===1)).join('')}</div></div>
  ${['続きから見る','人気動画'].map((title,row)=>`<div class="content-row">${sectionTitle(title,'',`<button class="button button--ghost button--small" type="button" data-action="all">▶ 全て視聴する</button>`)}<div class="card-grid card-grid--5">${Array.from({length:5},(_,i)=>videoCard(i+row)).join('')}</div></div>`).join('')}</div></section></main>`;
}

function renderDocument() {
  const pickup = Array.from({length:8},()=>`<article class="pickup-item searchable" data-search="BVP昇格者 発表 実績">${media('THUMBNAIL','16-9')}<div><span class="tag">実績</span><h4>3月度 BVP昇格者12名を発表しました</h4>${meta()}<p style="margin:4px 0 0;color:#aaa;font-size:9px">2026/11/01</p></div></article>`).join('');
  return `${header('document')}<main>${titleBand('Document','記事一覧')}${searchBar()}${stats([{label:'全記事',value:'138',unit:'本'},{label:'今月追加',value:'22',unit:'本'},{label:'未コメントの記事',value:'128',unit:'本'}])}
  <section class="page-section"><div class="container">${chips(['すべて','フォロワー系','収益化系','配信回数系'])}<div class="document-layout"><div><article class="article-feature card searchable" data-search="自分の輪郭を作る 外界との対話">${media('IMAGE','16-9')}<div class="article-feature-body"><span class="tag">人気記事</span><h3>自分の輪郭を作る「外界との対話」について</h3><p>2025年末のアルゴリズム大型アップデートに対応した最新版。配信時間・タグ設定・コメント対応の優先順位を完全解説します。</p>${meta()}<div class="article-feature-actions"><button class="button" type="button" data-action="read">記事を読む</button></div></div></article><div class="content-row">${sectionTitle('メンバーによくみられてます')}<div class="article-grid">${Array.from({length:6},(_,i)=>`<article class="article-card card searchable" data-search="外界との対話 サムネイル 稼ぐ">${media('IMAGE','16-9')}<div class="article-card-body"><h3>自分の輪郭を作る「外界との対話」について</h3><p>2025年末のアルゴリズム大型アップデートに対応した最新版。</p>${meta()}<p>2026/01/02</p></div></article>`).join('')}</div></div></div><aside class="pickup-panel card">${sectionTitle('ピックアップ記事')}<div class="pickup-list">${pickup}</div></aside></div></div></section></main>`;
}

function renderDiscord() {
  const card = () => `<article class="server-card card searchable" data-search="お知らせ 公式 サーバー">${media('IMAGE','1-1')}<h3>#お知らせ</h3><p>BCCの重要アナウンス、新着動画公開情報などを随時更新します。</p></article>`;
  return `${header('discord')}<main>${titleBand('Discord','サーバー')}${searchBar()}${stats([{label:'メンバー数',value:'3,000'},{label:'ch数',value:'20',unit:'ch'}])}<section class="page-section"><div class="container">${sectionTitle('公式サーバー一覧','BCCが公式で運営するサーバーです')}<div class="server-grid">${Array.from({length:6},card).join('')}</div></div></section><section class="page-section page-section--soft"><div class="container">${sectionTitle('有志サーバー一覧','メンバーが作成したサーバーです')}<div class="server-grid">${Array.from({length:6},card).join('')}</div></div></section></main>`;
}

function badgeItem(index) {
  return `<article class="badge-item ${index===1?'is-selected':''} ${index>1?'is-locked':''}"><div class="badge-avatar"></div><span class="badge-level">GOLD</span><h4>インフルエンサー</h4><p>フォロワー10,000人達成</p><div class="badge-line"><span></span></div></article>`;
}

function renderBadge() {
  const rows = Array.from({length:7},(_,i)=>`<article class="accordion-card card ${i===2?'is-open':''}"><button class="accordion-summary" type="button" data-accordion><span class="badge-avatar"></span><span><h3>タイトル</h3><p>2枚取得済み</p></span><span class="progress-wrap"><strong class="progress-value">25<small>%</small></strong><span class="progress-track"><span></span></span></span><span class="chevron">▼</span></button><div class="accordion-panel"><div class="badge-grid">${Array.from({length:8},(_,j)=>badgeItem(j)).join('')}</div></div></article>`).join('');
  return `${header('badge')}<main>${titleBand('Badge','バッジ一覧')}${searchBar()}${stats([{label:'取得済み',value:'3',unit:'枚'},{label:'総バッジ数',value:'100',unit:'枚'}])}<section class="page-section"><div class="container">${sectionTitle('バッジ一覧')}<div class="accordion-list">${rows}</div></div></section></main>`;
}

function renderMember() {
  const card = () => `<article class="member-card card searchable" data-search="名前名前 Discord ID 動画資料 DM歓迎"><span class="member-bubble">動画資料みてる方の<br>DM歓迎！</span><div class="member-avatar"></div><h3>名前名前</h3><span class="member-tier">登録1ヶ月以内</span><div class="member-info"><strong>Discord ID</strong><p>説明説明説明説明説明説明説明説明説明説明説明説明説明説明説明</p><div class="social-row"><button class="social-button" type="button">𝕏</button><button class="social-button" type="button">♪</button><button class="social-button" type="button">▶</button></div></div></article>`;
  return `${header('member')}<main>${titleBand('Member','メンバー')}${searchBar({placeholder:'名前・活動ジャンルで検索',select:true})}<section class="page-section page-section--soft"><div class="container"><div class="member-toolbar">${sectionTitle('メンバー一覧','表示結果：200人')}<button class="button button--small" type="button" data-action="sort">表示順　▼</button></div><div class="card-grid card-grid--3" style="margin-top:20px">${Array.from({length:12},card).join('')}</div></div></section></main>`;
}

function renderCalendar() {
  const weekdays = ['日','月','火','水','木','金','土'];
  const days = [
    {d:'3/29',muted:true},{d:'3/30',muted:true},{d:'3/31',muted:true},
    ...Array.from({length:31},(_,i)=>({d:String(i+1), event:[8,15,22,29].includes(i+1), span:[15,22].includes(i+1)})),
    {d:'5/1',muted:true}
  ];
  return `${header('calendar')}<main>${titleBand('Calendar','カレンダー')}<section class="calendar-wrap"><div class="container"><div class="calendar-header"><button class="month-button" type="button" data-month="prev">◀</button><h2>2026年4月</h2><button class="month-button" type="button" data-month="next">▶</button></div><div class="calendar-grid">${weekdays.map(d=>`<div class="weekday">${d}</div>`).join('')}${days.map(day=>`<button class="calendar-cell ${day.muted?'is-muted':''} ${day.d==='15'?'is-selected':''}" type="button" data-date="${day.d}"><span class="calendar-day">${day.d}</span>${day.event?`<span class="calendar-event ${day.span?'calendar-event--span':''}">配信準備</span>`:''}</button>`).join('')}</div></div></section><section class="calendar-details"><div class="container">${sectionTitle('予定詳細')}<div class="calendar-detail-list" id="calendarDetailList">${[['4月','15'],['4月','22']].map(d=>`<article class="calendar-detail"><div class="schedule-date"><small>${d[0]}</small>${d[1]}</div><div><h3>配信準備</h3><p>20:00〜Discord</p></div></article>`).join('')}</div></div></section></main>`;
}

const dictionaryDefs = [
  ['未選択で2リンクある','あーかいぶ','ライブ配信終了後に視聴者が見返せるよう録画保存された配信動画のこと。TikTokでは設定次第で有効化できる。',['解説動画','解説記事']],
  ['未選択で解説記事のみある','あーかいぶ','ライブ配信終了後に視聴者が見返せるよう録画保存された配信動画のこと。TikTokでは設定次第で有効化できる。',['解説記事']],
  ['未選択で解説動画のみある','あーかいぶ','ライブ配信終了後に視聴者が見返せるよう録画保存された配信動画のこと。TikTokでは設定次第で有効化できる。',['解説動画']],
  ['未選択でテキストのみ','あーかいぶ','ライブ配信終了後に視聴者が見返せるよう録画保存された配信動画のこと。TikTokでは設定次第で有効化できる。',[]],
  ['未選択で長文','あーかいぶ','ライブ配信終了後に視聴者が見返せるよう録画保存された配信動画のこと。TikTokでは設定次第で有効化できる。'.repeat(8),[]],
  ['未選択で2リンクあって長文','あーかいぶ','ライブ配信終了後に視聴者が見返せるよう録画保存された配信動画のこと。TikTokでは設定次第で有効化できる。'.repeat(7),['解説動画','解説記事']],
];

function dictionaryItem(def, selected=false) {
  return `<article class="dictionary-item searchable ${selected?'is-selected':''}" data-search="${esc(def[0]+' '+def[2])}"><h3>${def[0]}</h3><span class="dictionary-reading">[${def[1]}]</span><p>${def[2]}</p>${def[3].length?`<div class="dictionary-actions">${def[3].map(a=>`<button class="action-link" type="button" data-action="dictionary">${a==='解説動画'?'▣':'✎'} ${a}</button>`).join('')}</div>`:''}</article>`;
}

function renderDictionary() {
  return `${header('dictionary')}<main>${titleBand('Dictionary','辞典')}${searchBar()}<section class="page-section"><div class="container">${sectionTitle('ア行','',`<button class="button button--small" type="button" data-action="collapse">▲</button>`)}<div class="dictionary-list">${dictionaryDefs.map(d=>dictionaryItem(d,false)).join('')}${dictionaryDefs.map(d=>dictionaryItem(d,true)).join('')}</div></div></section></main>`;
}

function renderGallery() {
  const pattern = ['wide tall','', '', '', '', 'wide tall', '', '', '', 'wide', 'wide', '', 'tall', '', '', 'wide tall', '', '', '', 'wide', '', '', '', 'tall', '', 'wide'];
  return `${header('gallery')}<main>${titleBand('Gallery','ギャラリー')}${searchBar()}<section class="page-section"><div class="container">${chips(['すべて','フォロワー系','収益化系','配信回数系'])}<div class="gallery-grid">${pattern.map((type,i)=>`<article class="gallery-item searchable ${type.includes('wide')?'gallery-item--wide':''} ${type.includes('tall')?'gallery-item--tall':''}" data-search="フォロワー1000人達成 配信ハイライト">${media('IMAGE','16-9')}<div class="gallery-caption"><h3>○○フォロワー1000人達成</h3><p>2026/11/01・配信ハイライト</p></div></article>`).join('')}</div></div></section></main>`;
}

const renderers = {
  home: renderHome,
  movie: renderMovie,
  document: renderDocument,
  discord: renderDiscord,
  badge: renderBadge,
  member: renderMember,
  calendar: renderCalendar,
  dictionary: renderDictionary,
  gallery: renderGallery,
};

function requestedPage() {
  const id = new URLSearchParams(location.search).get('page') || location.hash.slice(1) || 'home';
  return pages.some(page => page.id === id) ? id : 'home';
}

function setPage(id, { push = true, scroll = true } = {}) {
  const page = pages.find(item => item.id === id) || pages[0];
  app.innerHTML = renderers[page.id]();
  document.title = `${page.label} | BCC BASE`;
  if (push) {
    const url = new URL(location.href);
    url.searchParams.set('page', page.id);
    url.hash = '';
    history.pushState({ page: page.id }, '', url);
  }
  bindPageEvents();
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterSearch(query) {
  const normalized = query.trim().toLowerCase();
  const items = [...document.querySelectorAll('.searchable')];
  let visible = 0;
  items.forEach(item => {
    const text = (item.dataset.search || item.textContent).toLowerCase();
    const match = !normalized || text.includes(normalized);
    item.hidden = !match;
    if (match) visible += 1;
  });
  showToast(normalized ? `${visible}件を表示しました` : '検索条件を解除しました');
}

function bindPageEvents() {
  document.querySelectorAll('[data-page]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    setPage(link.dataset.page);
  }));

  document.querySelector('[data-search-form]')?.addEventListener('submit', event => {
    event.preventDefault();
    filterSearch(new FormData(event.currentTarget).get('q') || '');
  });

  document.querySelectorAll('[data-chips] .chip').forEach(button => button.addEventListener('click', () => {
    button.parentElement.querySelectorAll('.chip').forEach(chip => chip.classList.remove('is-active'));
    button.classList.add('is-active');
    showToast(`「${button.dataset.chip}」に切り替えました`);
  }));

  document.querySelectorAll('[data-accordion]').forEach(button => button.addEventListener('click', () => {
    button.closest('.accordion-card').classList.toggle('is-open');
  }));

  document.querySelectorAll('[data-carousel]').forEach(button => button.addEventListener('click', () => {
    homeSlide = button.dataset.carousel === 'next' ? (homeSlide + 1) % 3 : (homeSlide + 2) % 3;
    setPage('home', { push: false, scroll: false });
  }));

  document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
    homeSlide = Number(button.dataset.slide);
    setPage('home', { push: false, scroll: false });
  }));

  document.querySelectorAll('[data-date]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-date]').forEach(cell => cell.classList.remove('is-selected'));
    button.classList.add('is-selected');
    const list = document.querySelector('#calendarDetailList');
    if (list) {
      const date = button.dataset.date;
      const hasEvent = button.querySelector('.calendar-event');
      list.innerHTML = hasEvent
        ? `<article class="calendar-detail"><div class="schedule-date"><small>4月</small>${esc(date)}</div><div><h3>配信準備</h3><p>20:00〜Discord</p></div></article>`
        : `<div class="empty-state">${esc(date)}日の予定はありません</div>`;
    }
  }));

  document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
    const messages = {
      profile: 'プロフィールメニューはダミーです',
      play: '動画プレイヤーはダミーです',
      detail: '詳細画面は未接続です',
      all: '一覧表示はこのプロトタイプ内で完結します',
      read: '記事詳細は未接続です',
      sort: '表示順を切り替えるUIです',
      dictionary: '解説コンテンツは未接続です',
      collapse: '見出しの開閉UIです',
    };
    showToast(messages[button.dataset.action] || 'この操作はダミーです');
  }));

  document.querySelectorAll('[data-month]').forEach(button => button.addEventListener('click', () => showToast('前後月のデータは未接続です')));
}

setPage(requestedPage(), { push: false, scroll: false });
window.addEventListener('popstate', () => setPage(requestedPage(), { push: false, scroll: false }));
