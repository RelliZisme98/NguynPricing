// =============================================
//  HP Logistics Pricing Portal — app.js
//  Features: Favorites, Notes, Add/Delete custom sites
// =============================================

/* =====================================================
   BASE CARRIER DATA
===================================================== */
const BASE_CARRIERS = [
  // ===== HÃNG TÀU LỚN =====
  { id:'maersk',       category:'global',   icon:'🔵', name:'Maersk',              tag:'Global',   desc:'Hãng tàu container lớn nhất thế giới, lịch trình toàn cầu.',                          url:'https://www.maersk.com/' },
  { id:'msc',          category:'global',   icon:'🟡', name:'MSC',                  tag:'Global',   desc:'Mediterranean Shipping Company — mạng lưới toàn cầu với coverage rộng.',              url:'https://www.msc.com/' },
  { id:'cma-cgm',      category:'global',   icon:'🔴', name:'CMA-CGM',              tag:'Global',   desc:'Tập đoàn vận tải biển hàng đầu của Pháp, dịch vụ toàn cầu.',                          url:'https://www.cma-cgm.com/' },
  { id:'hapag-lloyd',  category:'global',   icon:'🟠', name:'Hapag-Lloyd',          tag:'Global',   desc:'Hãng tàu Đức, một trong Top 5 hãng tàu lớn nhất thế giới.',                           url:'https://www.hapag-lloyd.com/en/home.html' },
  { id:'oocl',         category:'global',   icon:'🟢', name:'OOCL FreightSmart',    tag:'Global',   desc:'OOCL — Hệ thống đặt chỗ và quản lý lô hàng trực tuyến FreightSmart.',                 url:'https://freightsmart.oocl.com/en/' },
  { id:'one-line',     category:'global',   icon:'🩷', name:'ONE Line',             tag:'Global',   desc:'Ocean Network Express — liên minh NYK, MOL, K Line.',                                 url:'https://ecomm.one-line.com/' },
  { id:'zim',          category:'global',   icon:'🔷', name:'ZIM',                  tag:'Global',   desc:'Hãng tàu Israel, nền tảng e-commerce vận chuyển biển.',                               url:'https://www.zim.com/' },
  { id:'zim-my',       category:'global',   icon:'🔹', name:'ZIM MyZIM Portal',     tag:'Global',   desc:'ZIM Portal — quản lý booking, B/L và theo dõi lô hàng.',                             url:'https://my.zim.com/app/dashboard' },
  { id:'yang-ming',    category:'global',   icon:'🌊', name:'Yang Ming',            tag:'Global',   desc:'Hãng tàu Đài Loan, lịch trình châu Á và toàn cầu.',                                   url:'https://www.yangming.com/en' },

  // ===== HÃNG TÀU CHÂU Á =====
  { id:'cosco',        category:'asian',    icon:'🐉', name:'COSCO Shipping',       tag:'Asian',    desc:'eBusiness COSCO — Booking, lịch trình tàu Trung Quốc lớn nhất.',                      url:'https://elines.coscoshipping.com/ebusiness/' },
  { id:'synconhub',    category:'asian',    icon:'🔗', name:'SynCon Hub – COSCO',   tag:'Asian',    desc:'Nền tảng số hóa logistics của COSCO — kết nối chuỗi cung ứng.',                       url:'https://synconhub.coscoshipping.com/' },
  { id:'sitc',         category:'asian',    icon:'🚀', name:'SITC Line',             tag:'Asian',    desc:'eBusiness SITC — hãng tàu Trung Quốc chuyên intra-Asia.',                             url:'https://ebusiness.sitcline.com/#/home' },
  { id:'sinolines',    category:'asian',    icon:'⚓', name:'Sino Lines',            tag:'Asian',    desc:'Sino Lines eBusiness — dịch vụ vận chuyển container nội Á.',                          url:'https://ebusiness.sinolines.com.cn/SnlEbusiness/ESERVICE/LoginE.aspx' },
  { id:'heungaline',   category:'asian',    icon:'🌟', name:'Heung-A Line',          tag:'Asian',    desc:'Heung-A eBiz — hãng tàu Hàn Quốc chuyên intra-Asia và Đông Nam Á.',                  url:'https://ebiz.heungaline.com/' },
  { id:'namsung',      category:'asian',    icon:'🛳️', name:'Nam Sung Shipping',    tag:'Asian',    desc:'Nam Sung eBiz — hãng tàu Hàn Quốc, tuyến Đông Nam Á.',                               url:'https://ebiz.namsung.co.kr/' },
  { id:'sinokor',      category:'asian',    icon:'🏴', name:'Sinokor',               tag:'Asian',    desc:'Sinokor eBiz — hãng tàu Hàn-Trung, tuyến nội Á.',                                     url:'https://ebiz.sinokor.co.kr/?lang=EN' },
  { id:'wanhai',       category:'asian',    icon:'🌺', name:'Wan Hai Lines',         tag:'Asian',    desc:'Wan Hai Shipper Portal — hãng tàu Đài Loan, intra-Asia.',                             url:'https://shipper.wanhai.com/' },
  { id:'culines',      category:'asian',    icon:'⭐', name:'CU Lines',              tag:'Asian',    desc:'CU Lines eService — hãng tàu Trung Quốc tuyến Đông Nam Á.',                           url:'https://eservice.culines.com/' },
  { id:'smlines',      category:'asian',    icon:'🌙', name:'SM Lines',              tag:'Asian',    desc:'SM Lines eSVC — hãng tàu Hàn Quốc, tuyến châu Á - Mỹ.',                              url:'https://esvc.smlines.com/smline/CUP_HOM_3000.do?redir=Y&sessLocale=en' },
  { id:'jjshipping',   category:'asian',    icon:'⚡', name:'JJ Shipping',           tag:'Asian',    desc:'JJ Shipping eBooking — hãng tàu nội Á, tuyến ngắn.',                                  url:'https://ebooking.jjshipping.cn/index' },
  { id:'cnc-line',     category:'asian',    icon:'🔰', name:'CNC Line',              tag:'Asian',    desc:'CNC Line — thành viên CMA-CGM, tuyến intra-Asia.',                                    url:'https://www.cnc-line.com/' },
  { id:'rcl',          category:'asian',    icon:'🏝️', name:'RCL Group',            tag:'Asian',    desc:'Regional Container Lines — hãng tàu Thái Lan, Đông Nam Á.',                           url:'https://www.rclgroup.com/BookingLogin.aspx?id=65426f6f6b696e67' },
  { id:'interasia',    category:'asian',    icon:'🗺️', name:'InterAsia',            tag:'Asian',    desc:'InterAsia CC — lịch trình và dịch vụ vận tải biển nội Á.',                            url:'https://www.interasia.cc/' },
  { id:'pancon',       category:'asian',    icon:'🚢', name:'Pan Con',               tag:'Asian',    desc:'Pan Con (Pancon Korea) — hãng tàu Hàn Quốc tuyến nội Á.',                             url:'https://pancon.co.kr/pan/pageLink.pcl?link=index' },
  { id:'emirates-sea', category:'asian',    icon:'🏜️', name:'Emirates Line (SEA)', tag:'Asian',    desc:'Emirates Sea — eCom Online dịch vụ booking vận tải biển.',                            url:'https://esea.emiratesline.com/ecomonline/Accesslogin.do?type=login' },

  // ===== NỀN TẢNG BOOKING =====
  { id:'inttra',         category:'booking', icon:'📦', name:'INTTRA',                tag:'Booking', desc:'Nền tảng booking tàu số 1 — kết nối hàng trăm hãng tàu toàn cầu.',                   url:'https://login.inttra.com/' },
  { id:'shipmentlink',   category:'booking', icon:'🔗', name:'Shipment Link',          tag:'Booking', desc:'Shipment Link — nền tảng booking và theo dõi container đa hãng.',                    url:'https://www.shipmentlink.com/' },
  { id:'greenxtrade',    category:'booking', icon:'🌿', name:'GreenXTrade',            tag:'Booking', desc:'GreenX Trade — nền tảng thương mại và logistics xanh.',                              url:'https://www.greenxtrade.com/' },
  { id:'ekmtc',          category:'booking', icon:'🎯', name:'eKMTC',                  tag:'Booking', desc:'KMTC eBooking — hệ thống đặt chỗ Korea Marine Transport.',                          url:'https://www.ekmtc.com/index.html#/main' },
  { id:'booking001',     category:'booking', icon:'1️⃣', name:'Booking001',            tag:'Booking', desc:'Booking001 — nền tảng đặt booking tàu biển tổng hợp.',                              url:'https://www.booking001.com/' },
  { id:'booking001-os',  category:'booking', icon:'🌍', name:'Booking001 Overseas',    tag:'Booking', desc:'Booking001 Overseas — phiên bản quốc tế cho đại lý nước ngoài.',                    url:'https://overseas.booking001.com/' },

  // ===== HỆ THỐNG / PLATFORM =====
  { id:'pocketpil',    category:'platform', icon:'💊', name:'Pocket PIL',            tag:'Platform', desc:'PIL — Pacific International Lines, portal quản lý lô hàng.',                          url:'https://www.pocketpil.com/login' },
];

/* =====================================================
   CATEGORIES CONFIG
===================================================== */
const CATEGORY_META = {
  global:   { icon: '🚢', sectionTitle: 'Hãng Tàu Quốc Tế Lớn' },
  asian:    { icon: '🌏', sectionTitle: 'Hãng Tàu Châu Á & Nội Á' },
  booking:  { icon: '📋', sectionTitle: 'Nền Tảng Booking & Cổng Thông Tin' },
  platform: { icon: '⚙️', sectionTitle: 'Hệ Thống & Platform' },
  custom:   { icon: '✏️', sectionTitle: 'Trang Web Tự Thêm' },
};

/* =====================================================
   STATE
===================================================== */
let activeFilter   = 'all';
let searchQuery    = '';
let favorites      = new Set();
let notes          = {};
let customCarriers = [];
let activeNoteId   = null;
let pendingDeleteId = null;

/* =====================================================
   LOCAL STORAGE
===================================================== */
const LS_FAV    = 'hpl_favorites';
const LS_NOTES  = 'hpl_notes';
const LS_CUSTOM = 'hpl_custom';

function loadStorage() {
  try {
    const f = localStorage.getItem(LS_FAV);
    if (f) favorites = new Set(JSON.parse(f));
    const n = localStorage.getItem(LS_NOTES);
    if (n) notes = JSON.parse(n);
    const c = localStorage.getItem(LS_CUSTOM);
    if (c) customCarriers = JSON.parse(c);
  } catch (e) { console.warn('Storage load error', e); }
}

function saveStorage() {
  try {
    localStorage.setItem(LS_FAV,    JSON.stringify([...favorites]));
    localStorage.setItem(LS_NOTES,  JSON.stringify(notes));
    localStorage.setItem(LS_CUSTOM, JSON.stringify(customCarriers));
  } catch (e) { console.warn('Storage save error', e); }
}

/* =====================================================
   COMPUTED
===================================================== */
function getAllCarriers() {
  return [...BASE_CARRIERS, ...customCarriers];
}

/* =====================================================
   UTILS
===================================================== */
function getHostname(url) {
  try { return new URL(url).hostname; } catch { return url; }
}
function esc(str) {
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

/* =====================================================
   RENDER
===================================================== */
function buildCard(carrier, index) {
  const catClass  = `cat-${carrier.category}`;
  const hostname  = getHostname(carrier.url);
  const isFav     = favorites.has(carrier.id);
  const note      = notes[carrier.id] || '';
  const hasNote   = note.length > 0;
  const isCustom  = !!carrier.isCustom;
  const notePreviewHtml = hasNote
    ? `<div class="card-note-preview">📝 ${note.length > 65 ? note.slice(0,65) + '…' : note}</div>`
    : '';
  const customBadge = isCustom ? `<span class="custom-badge">✏️ Tự thêm</span>` : '';
  const deleteBtn = isCustom
    ? `<button class="action-btn del-btn" onclick="confirmDelete(event,'${esc(carrier.id)}','${esc(carrier.name)}')" title="Xóa trang này">🗑️</button>`
    : '';

  return `
    <div class="carrier-card ${catClass}${isFav ? ' fav-card' : ''}${isCustom ? ' is-custom' : ''}"
         style="animation-delay:${index * 35}ms"
         id="card-${carrier.id}"
         data-id="${carrier.id}"
         data-category="${carrier.category}"
         data-name="${carrier.name.toLowerCase()}"
         data-desc="${carrier.desc ? carrier.desc.toLowerCase() : ''}">
      <div class="card-stripe"></div>
      <div class="card-top-actions">
        <button class="action-btn fav-btn${isFav ? ' active' : ''}"
                onclick="toggleFavorite(event,'${esc(carrier.id)}')"
                title="${isFav ? 'Bỏ yêu thích' : 'Thêm yêu thích'}">
          ${isFav ? '⭐' : '☆'}
        </button>
        <button class="action-btn note-btn${hasNote ? ' has-note' : ''}"
                onclick="openNotes(event,'${esc(carrier.id)}','${esc(carrier.name)}')"
                title="${hasNote ? 'Xem / chỉnh ghi chú' : 'Thêm ghi chú'}">
          📝${hasNote ? '<span class="note-dot"></span>' : ''}
        </button>
        ${deleteBtn}
      </div>
      <div class="card-header" onclick="openIframePanel(event,'${esc(carrier.url)}','${esc(carrier.name)}','${esc(carrier.icon || '\uD83D\uDEA2')}')" title="Xem trực tiếp trong khung">
        <div class="card-icon-wrap">${carrier.icon || '🚢'}</div>
        <div class="card-meta">
          <div class="card-name">${carrier.name}${customBadge}</div>
          <span class="card-tag">${carrier.tag || ''}</span>
        </div>
        <span class="card-arrow">→</span>
      </div>
      <p class="card-desc">${carrier.desc || ''}</p>
      ${notePreviewHtml}
      <div class="card-footer">
        <button class="card-btn-frame" onclick="openIframePanel(event,'${esc(carrier.url)}','${esc(carrier.name)}','${esc(carrier.icon || '\uD83D\uDEA2')}')" title="Xem trong khung">
          👁️ Xem khung
        </button>
        <button class="card-open-btn" onclick="openSiteFromCard('${esc(carrier.url)}','${esc(carrier.name)}')" title="Mở trong tab mới">
          ↗️ Mở tab
        </button>
      </div>
    </div>
  `;
}

function buildSectionHeader(catKey) {
  const meta = CATEGORY_META[catKey];
  if (!meta) return '';
  return `
    <div class="section-header" data-section="${catKey}">
      <span class="section-icon">${meta.icon}</span>
      <span class="section-title">${meta.sectionTitle}</span>
      <div class="section-line"></div>
    </div>
  `;
}

function renderGrid() {
  const grid  = document.getElementById('carriersGrid');
  const emptyState = document.getElementById('emptyState');
  const emptyAddBtn = document.getElementById('emptyAddBtn');
  const emptyIcon = document.getElementById('emptyIcon');
  const emptyTitle = document.getElementById('emptyTitle');
  const emptyDesc  = document.getElementById('emptyDesc');
  const all   = getAllCarriers();
  const q     = searchQuery.trim().toLowerCase();
  let html    = '';
  let cardIdx = 0;

  // Step 1: Category / Favorites filter
  let pool;
  if (activeFilter === 'favorites') {
    pool = all.filter(c => favorites.has(c.id));
  } else if (activeFilter === 'custom') {
    pool = all.filter(c => !!c.isCustom);
  } else if (activeFilter === 'all') {
    pool = all;
  } else {
    pool = all.filter(c => c.category === activeFilter);
  }

  // Step 2: Search filter
  const filtered = q
    ? pool.filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.desc || '').toLowerCase().includes(q) ||
        getHostname(c.url).toLowerCase().includes(q) ||
        (c.tag || '').toLowerCase().includes(q))
    : pool;

  // Empty state
  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.style.display = 'flex';

    if (activeFilter === 'favorites' && !q) {
      emptyIcon.textContent  = '⭐';
      emptyTitle.textContent = 'Chưa có trang yêu thích';
      emptyDesc.textContent  = 'Click ☆ trên các card để thêm vào yêu thích';
      emptyAddBtn.style.display = 'none';
    } else if (activeFilter === 'custom' && !q) {
      emptyIcon.textContent  = '✏️';
      emptyTitle.textContent = 'Chưa có trang tự thêm';
      emptyDesc.textContent  = 'Nhấn "Thêm trang" để thêm hãng tàu mới';
      emptyAddBtn.style.display = 'inline-flex';
    } else {
      emptyIcon.textContent  = '🔍';
      emptyTitle.textContent = 'Không tìm thấy kết quả';
      emptyDesc.textContent  = q ? `Không có kết quả cho "${q}"` : 'Không có trang web nào';
      emptyAddBtn.style.display = 'none';
    }
    updateStats(0, filtered.length);
    return;
  }
  emptyState.style.display = 'none';

  const CATS = ['global', 'asian', 'booking', 'platform', 'custom'];

  if ((activeFilter === 'all' || activeFilter === 'favorites') && !q) {
    // Grouped by category with headers
    CATS.forEach(catKey => {
      const group = filtered.filter(c => c.category === catKey || (catKey === 'custom' && c.isCustom));
      if (group.length === 0) return;
      html += buildSectionHeader(catKey);
      // Sort: favorites on top within group
      group
        .sort((a, b) => (favorites.has(b.id) ? 1 : 0) - (favorites.has(a.id) ? 1 : 0))
        .forEach(c => { html += buildCard(c, cardIdx++); });
    });
  } else {
    // Flat list
    filtered.forEach(c => { html += buildCard(c, cardIdx++); });
  }

  grid.innerHTML = html;
  updateStats(filtered.length, all.length);
}

function updateStats(visible, total) {
  const el = document.getElementById('statsText');
  const q  = searchQuery.trim();
  if (q) {
    el.innerHTML = `Tìm thấy <span>${visible}</span> kết quả cho "<span>${q}</span>"`;
  } else if (activeFilter === 'favorites') {
    el.innerHTML = `<span>${visible}</span> trang yêu thích`;
  } else if (activeFilter === 'custom') {
    el.innerHTML = `<span>${visible}</span> trang tự thêm`;
  } else if (activeFilter !== 'all') {
    el.innerHTML = `Hiển thị <span>${visible}</span> trang web`;
  } else {
    el.innerHTML = `Tổng cộng <span>${total}</span> trang web hãng tàu &amp; nền tảng`;
  }
}

function updateFilterCounts() {
  const all = getAllCarriers();
  document.getElementById('countAll').textContent     = all.length;
  document.getElementById('countFav').textContent     = favorites.size;
  document.getElementById('countGlobal').textContent  = all.filter(c => c.category === 'global').length;
  document.getElementById('countAsian').textContent   = all.filter(c => c.category === 'asian').length;
  document.getElementById('countBooking').textContent = all.filter(c => c.category === 'booking').length;
  document.getElementById('countPlatform').textContent= all.filter(c => c.category === 'platform').length;
  document.getElementById('countCustom').textContent  = customCarriers.length;
}

/* =====================================================
   ACTIONS: OPEN SITE (new tab)
===================================================== */
function openSiteFromCard(url, name) {
  window.open(url, '_blank', 'noopener,noreferrer');
  showToast(`↗️ Đang mở ${name} trong tab mới…`);
}

/* =====================================================
   IFRAME VIEWER PANEL
===================================================== */
let currentIframeUrl  = '';
let currentIframeName = '';
let iframeLoadTimer   = null;
let iframeManualClose = false;

function openIframePanel(event, url, name, icon) {
  if (event && event.stopPropagation) event.stopPropagation();
  currentIframeUrl  = url;
  currentIframeName = name;

  // Update toolbar info
  document.getElementById('iframeSiteIcon').textContent = icon || '🌐';
  document.getElementById('iframeSiteName').textContent = name;
  document.getElementById('iframeSiteUrl').textContent  = getHostname(url);
  document.getElementById('iframeLoadingUrl').textContent = url;

  // Reset blocked screen
  const blocked = document.getElementById('iframeBlocked');
  blocked.classList.remove('show');

  // Show loading
  const loading = document.getElementById('iframeLoading');
  loading.style.opacity = '1';
  loading.style.display = 'flex';
  loading.style.pointerEvents = 'all';

  // Load iframe
  const frame = document.getElementById('siteFrame');
  frame.src = 'about:blank';        // reset first
  setTimeout(() => { frame.src = url; }, 60);

  // Detect load result
  iframeManualClose = false;
  clearTimeout(iframeLoadTimer);

  frame.onload = () => {
    if (iframeManualClose) return;
    clearTimeout(iframeLoadTimer);
    // Try detecting blocked frame (X-Frame-Options shows blank document)
    let isBlocked = false;
    try {
      // If cross-origin & loaded: throws SecurityError → good, frame loaded
      // If blocked: contentDocument accessible but location is about:blank
      const loc = frame.contentDocument && frame.contentDocument.location.href;
      if (loc === 'about:blank') isBlocked = true;
    } catch (e) {
      // SecurityError = cross-origin = actually loaded!
      isBlocked = false;
    }
    hideIframeLoading(isBlocked);
  };

  // Fallback timeout: hide loading after 5s whether loaded or blocked
  iframeLoadTimer = setTimeout(() => {
    if (!iframeManualClose) hideIframeLoading(false);
  }, 5000);

  // Open panel
  document.getElementById('iframePanel').classList.add('open');
  document.getElementById('iframeBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function hideIframeLoading(showBlocked) {
  const loading = document.getElementById('iframeLoading');
  loading.style.opacity = '0';
  setTimeout(() => {
    loading.style.display = 'none';
    loading.style.pointerEvents = 'none';
  }, 300);
  if (showBlocked) {
    document.getElementById('iframeBlocked').classList.add('show');
  }
}

function closeIframePanel() {
  iframeManualClose = true;
  clearTimeout(iframeLoadTimer);
  document.getElementById('iframePanel').classList.remove('open');
  document.getElementById('iframeBackdrop').classList.remove('open');
  document.body.style.overflow = '';
  // Defer clearing src so close animation plays
  setTimeout(() => {
    document.getElementById('siteFrame').src = 'about:blank';
    document.getElementById('iframeBlocked').classList.remove('show');
    const loading = document.getElementById('iframeLoading');
    loading.style.display = 'none'; loading.style.opacity = '0';
  }, 350);
}

function iframeRefreshPage() {
  if (!currentIframeUrl) return;
  openIframePanel(null, currentIframeUrl, currentIframeName,
    document.getElementById('iframeSiteIcon').textContent);
}

function iframeOpenExternal() {
  if (currentIframeUrl) {
    window.open(currentIframeUrl, '_blank', 'noopener,noreferrer');
    showToast(`↗️ Đang mở ${currentIframeName} trong tab mới…`);
  }
}

/* =====================================================
   ACTIONS: FAVORITES
===================================================== */
function toggleFavorite(event, carrierId) {
  event.stopPropagation();
  if (favorites.has(carrierId)) {
    favorites.delete(carrierId);
    showToast('☆ Đã bỏ khỏi yêu thích');
  } else {
    favorites.add(carrierId);
    showToast('⭐ Đã thêm vào yêu thích');
  }
  saveStorage();
  updateFilterCounts();
  renderGrid();
}

/* =====================================================
   ACTIONS: NOTES
===================================================== */
function openNotes(event, carrierId, carrierName) {
  event.stopPropagation();
  activeNoteId = carrierId;
  document.getElementById('notesCarrierName').textContent = carrierName;
  const ta = document.getElementById('notesTextarea');
  ta.value = notes[carrierId] || '';
  updateCharCount();
  openModal('notesModal');
  setTimeout(() => ta.focus(), 150);
}

function saveNote() {
  if (!activeNoteId) return;
  const val = document.getElementById('notesTextarea').value.trim();
  if (val) {
    notes[activeNoteId] = val;
    showToast('📝 Ghi chú đã lưu');
  } else {
    delete notes[activeNoteId];
    showToast('🗑️ Đã xóa ghi chú');
  }
  saveStorage();
  activeNoteId = null;
  closeModal('notesModal');
  updateFilterCounts();
  renderGrid();
}

function clearNote() {
  if (!activeNoteId) return;
  document.getElementById('notesTextarea').value = '';
  updateCharCount();
  showToast('🗑️ Đã xóa nội dung');
}

function updateCharCount() {
  const len = document.getElementById('notesTextarea').value.length;
  document.getElementById('charCount').textContent = len;
}

/* =====================================================
   ACTIONS: ADD CUSTOM SITE
===================================================== */
function openAddSiteModal() {
  // Reset form
  ['addName','addUrl','addIcon','addTag','addDesc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = id === 'addIcon' ? '🚢' : '';
  });
  document.getElementById('addCategory').value = 'asian';
  clearErrors();
  openModal('addSiteModal');
  setTimeout(() => document.getElementById('addName').focus(), 150);
}

function clearErrors() {
  ['addName','addUrl'].forEach(id => {
    document.getElementById(id).classList.remove('input-error');
  });
  document.getElementById('addNameErr').textContent = '';
  document.getElementById('addUrlErr').textContent  = '';
}

function validateAddForm() {
  let valid = true;
  clearErrors();

  const name = document.getElementById('addName').value.trim();
  const url  = document.getElementById('addUrl').value.trim();

  if (!name) {
    document.getElementById('addName').classList.add('input-error');
    document.getElementById('addNameErr').textContent = 'Vui lòng nhập tên';
    valid = false;
  }
  if (!url) {
    document.getElementById('addUrl').classList.add('input-error');
    document.getElementById('addUrlErr').textContent = 'Vui lòng nhập URL';
    valid = false;
  } else {
    try {
      const u = new URL(url.startsWith('http') ? url : 'https://' + url);
      document.getElementById('addUrl').value = u.href;
    } catch {
      document.getElementById('addUrl').classList.add('input-error');
      document.getElementById('addUrlErr').textContent = 'URL không hợp lệ (VD: https://www.example.com)';
      valid = false;
    }
  }
  return valid;
}

function submitAddSite() {
  if (!validateAddForm()) return;

  const name     = document.getElementById('addName').value.trim();
  const url      = document.getElementById('addUrl').value.trim();
  const category = document.getElementById('addCategory').value;
  const icon     = document.getElementById('addIcon').value.trim() || '🚢';
  const tag      = document.getElementById('addTag').value.trim() || CATEGORY_LABELS[category];
  const desc     = document.getElementById('addDesc').value.trim();

  const newCarrier = {
    id:       'custom-' + Date.now(),
    name,
    url,
    category,
    icon,
    tag,
    desc,
    isCustom: true,
  };
  customCarriers.push(newCarrier);
  saveStorage();
  closeModal('addSiteModal');
  showToast(`✅ Đã thêm "${name}"`);
  updateFilterCounts();

  // Switch to custom filter to show it
  setFilter('custom');
  renderGrid();
}

const CATEGORY_LABELS = { global:'Global', asian:'Asian', booking:'Booking', platform:'Platform' };

/* =====================================================
   ACTIONS: DELETE CUSTOM SITE
===================================================== */
function confirmDelete(event, carrierId, carrierName) {
  event.stopPropagation();
  pendingDeleteId = carrierId;
  document.getElementById('confirmDesc').textContent = `Xóa "${carrierName}" khỏi danh sách?`;
  openModal('confirmModal');
}

function executeDelete() {
  if (!pendingDeleteId) return;
  const idx = customCarriers.findIndex(c => c.id === pendingDeleteId);
  if (idx !== -1) customCarriers.splice(idx, 1);
  // Clean up notes & favorites for deleted carrier
  delete notes[pendingDeleteId];
  favorites.delete(pendingDeleteId);
  saveStorage();
  closeModal('confirmModal');
  showToast('🗑️ Đã xóa trang web');
  pendingDeleteId = null;
  updateFilterCounts();
  renderGrid();
}

/* =====================================================
   MODAL MANAGEMENT
===================================================== */
function openModal(id) {
  const backdrop = document.getElementById(id);
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const backdrop = document.getElementById(id);
  backdrop.classList.remove('open');
  // Only restore scroll if no other modals open
  const anyOpen = document.querySelectorAll('.modal-backdrop.open').length > 0;
  if (!anyOpen) document.body.style.overflow = '';
}

/* =====================================================
   FILTER MANAGEMENT
===================================================== */
function setFilter(filterKey) {
  activeFilter = filterKey;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filterKey);
  });
}

/* =====================================================
   SEARCH
===================================================== */
function setupSearch() {
  const input = document.getElementById('searchInput');
  const clear = document.getElementById('searchClear');

  input.addEventListener('input', () => {
    searchQuery = input.value;
    clear.classList.toggle('visible', searchQuery.length > 0);
    renderGrid();
  });

  clear.addEventListener('click', () => {
    input.value = '';
    searchQuery = '';
    clear.classList.remove('visible');
    input.focus();
    renderGrid();
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement !== input && !document.querySelector('.modal-backdrop.open'))) {
      e.preventDefault();
      input.focus();
      input.select();
    }
    if (e.key === 'Escape') {
      // Close iframe panel first (highest priority)
      if (document.getElementById('iframePanel').classList.contains('open')) {
        closeIframePanel(); return;
      }
      // Then close any modal
      const openModalEl = document.querySelector('.modal-backdrop.open');
      if (openModalEl) { closeModal(openModalEl.id); return; }
      if (document.activeElement === input) input.blur();
    }
  });
}

/* =====================================================
   FILTER BUTTONS
===================================================== */
function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
      renderGrid();
    });
  });
}

/* =====================================================
   MODAL EVENT BINDINGS
===================================================== */
function setupModals() {
  // Notes Modal
  document.getElementById('notesSave').addEventListener('click', saveNote);
  document.getElementById('notesClear').addEventListener('click', clearNote);
  document.getElementById('notesCancel').addEventListener('click', () => { closeModal('notesModal'); activeNoteId = null; });
  document.getElementById('notesClose').addEventListener('click', () => { closeModal('notesModal'); activeNoteId = null; });
  document.getElementById('notesTextarea').addEventListener('input', updateCharCount);

  // Add Site Modal
  document.getElementById('openAddSite').addEventListener('click', openAddSiteModal);
  document.getElementById('addSiteSubmit').addEventListener('click', submitAddSite);
  document.getElementById('addSiteCancel').addEventListener('click', () => closeModal('addSiteModal'));
  document.getElementById('addSiteClose').addEventListener('click', () => closeModal('addSiteModal'));

  // Empty state add button
  document.getElementById('emptyAddBtn').addEventListener('click', openAddSiteModal);

  // Confirm modal
  document.getElementById('confirmOk').addEventListener('click', executeDelete);
  document.getElementById('confirmCancel').addEventListener('click', () => { closeModal('confirmModal'); pendingDeleteId = null; });

  // Backdrop click to close
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
        if (backdrop.id === 'notesModal') activeNoteId = null;
        if (backdrop.id === 'confirmModal') pendingDeleteId = null;
      }
    });
  });

  // Iframe panel buttons
  document.getElementById('iframeClose').addEventListener('click', closeIframePanel);
  document.getElementById('iframeRefresh').addEventListener('click', iframeRefreshPage);
  document.getElementById('iframeNewTab').addEventListener('click', iframeOpenExternal);
  document.getElementById('iframeBackdrop').addEventListener('click', closeIframePanel);

  // Enter key in add form
  document.getElementById('addName').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('addUrl').focus(); });
  document.getElementById('addUrl').addEventListener('keydown',  e => { if (e.key === 'Enter') submitAddSite(); });

  // Ctrl+Enter in notes
  document.getElementById('notesTextarea').addEventListener('keydown', e => { if (e.ctrlKey && e.key === 'Enter') saveNote(); });
}

/* =====================================================
   CLOCK
===================================================== */
function updateClock() {
  const now = new Date();
  const pad = n => String(n).padStart(2,'0');
  document.getElementById('clockTime').textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  document.getElementById('clockDate').textContent = `${pad(now.getDate())}/${pad(now.getMonth()+1)}/${now.getFullYear()}`;
}

/* =====================================================
   PARTICLES
===================================================== */
function spawnParticles() {
  const container = document.getElementById('bgParticles');
  const colors = ['#7c3aed','#4f46e5','#2563eb','#06b6d4','#10b981','#f59e0b'];
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size  = 40 + Math.random() * 120;
    const color = colors[i % colors.length];
    p.style.cssText = `
      width:${size}px; height:${size}px; left:${Math.random()*100}%;
      background:${color};
      animation-duration:${14+Math.random()*18}s;
      animation-delay:${Math.random()*16}s;
    `;
    container.appendChild(p);
  }
}

/* =====================================================
   TOAST
===================================================== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* =====================================================
   INIT
===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  loadStorage();
  spawnParticles();
  updateFilterCounts();
  renderGrid();
  setupSearch();
  setupFilters();
  setupModals();
  updateClock();
  setInterval(updateClock, 1000);
});
