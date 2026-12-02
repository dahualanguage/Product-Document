/* v27 提案：老師端 Program Selector（側欄頂端）
   2026-11-24 定案：
   1 側欄頂端、Logo 下面
   2 清單：上面 Active，下面 Past programs（Suspended）
   3 只有一個 Program：顯示名稱和狀態，不能點（?one=1）
   4 切換後一律回 Dashboard（demo 沒有 Dashboard 提案，先回 Program 頁）
   5 Suspended：頁頂一條提示＋不能做的按鈕灰掉（?pg=c26）
   6 登入預設上次用的（原型不畫）
   7 先只做老師端
   網址參數：?pg=c27|s27|c26|sp（目前所在 Program）、&one=1、&open=1（清單打開） */
(function () {
  'use strict';
  var PROGRAMS = [
    { id: 'c27', name: 'Chinese 2027', status: 'ACTIVE', type: 'chinese' },
    { id: 's27', name: 'Spanish 2027', status: 'ACTIVE', type: 'spanish' },
    { id: 'c26', name: 'Chinese 2026', status: 'SUSPENDED', type: 'chinese' },
    { id: 'sp', name: 'Spanish Pilot', status: 'SUSPENDED', type: 'spanish' }
  ];
  var P = new URLSearchParams(location.search);
  var cur = PROGRAMS.filter(function (p) { return p.id === P.get('pg'); })[0] || PROGRAMS[0];
  var one = P.get('one') === '1';
  var sus = cur.status === 'SUSPENDED';
  var LOCK = [
    '#headActs button', '#openBulk', '[data-edit]', '[data-remove]', '[data-toggle]',
    '[data-act="create"]', '[data-act="invite-head"]', '[data-act="invite"]',
    '[data-act="students"]', '[data-act="edit"]', '[data-act="delete"]'
  ];

  var css =
    '.psel{ position:relative; margin:8px 16px 0; }' +
    '.psel-btn{ width:100%; display:flex; align-items:center; gap:8px; padding:8px 8px 8px 12px; border-radius:10px; text-align:left;' +
    '  border:1px solid rgba(145,158,171,.24); background:#fff; cursor:pointer; font:inherit; color:#1C252E; }' +
    '.psel-btn:hover{ background:rgba(145,158,171,.08); }' +
    '.psel.one .psel-btn{ cursor:default; } .psel.one .psel-btn:hover{ background:#fff; }' +
    '.psel-btn .t{ flex:1; min-width:0; }' +
    '.psel-btn .n{ display:block; font-size:14px; font-weight:600; line-height:20px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }' +
    '.psel-btn .s{ display:flex; align-items:center; gap:6px; font-size:12px; color:#637381; line-height:18px; }' +
    '.psel-btn .s i{ width:8px; height:8px; border-radius:50%; background:#22C55E; }' +
    '.psel-btn .s i.off{ background:#919EAB; }' +
    '.psel-btn .mi{ font-size:20px; color:#637381; }' +
    '.psel-menu{ display:none; position:absolute; top:calc(100% + 4px); left:0; right:0; z-index:70; background:#fff; border-radius:10px; padding:4px;' +
    '  box-shadow:0 0 2px 0 rgba(145,158,171,.24), -20px 20px 40px -4px rgba(145,158,171,.24); }' +
    '.psel.open .psel-menu{ display:block; }' +
    '.psel-menu .sh{ font-size:11px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; color:#919EAB; padding:10px 10px 4px; }' +
    '.psel-menu a{ display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:6px; font-size:14px; color:#1C252E; text-decoration:none; }' +
    '.psel-menu a:hover{ background:rgba(145,158,171,.08); }' +
    '.psel-menu a.on{ background:rgba(0,203,97,.08); font-weight:600; }' +
    '.psel-menu a span.n{ flex:1; }' +
    '.psel-menu a .mi{ font-size:18px; color:#00A76F; }' +
    '.psel-menu hr{ border:0; border-top:1px dashed rgba(145,158,171,.24); margin:4px 0; }' +
    '.sus-bar{ display:flex; gap:12px; padding:6px 16px; border-radius:8px; font-size:14px; line-height:22px; margin-bottom:24px;' +
    '  background:#FFF5CC; color:#7A4100; }' +
    '.sus-bar .mi{ font-size:22px; padding:7px 0; flex:none; color:#FFAB00; }' +
    '.sus-bar .msg{ padding:8px 0; }' +
    'body.sus :is(' + LOCK.join(',') + '){ opacity:.48; pointer-events:none; }' +
    '';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var href = function (p) {
    var q = new URLSearchParams(location.search);
    q.set('pg', p.id);
    q.delete('open');
    if (p.type === 'spanish') q.set('type', 'spanish'); else q.delete('type');
    return 'program-proposal.html?' + q.toString();
  };
  var row = function (p) {
    var on = p.id === cur.id;
    return '<a href="' + href(p) + '" class="' + (on ? 'on' : '') + '"><span class="n">' + p.name + '</span>' +
      (on ? '<span class="mi">check</span>' : '') + '</a>';
  };
  var active = PROGRAMS.filter(function (p) { return p.status === 'ACTIVE'; });
  var past = PROGRAMS.filter(function (p) { return p.status !== 'ACTIVE'; });

  var box = document.createElement('div');
  box.className = 'psel' + (one ? ' one' : '') + (P.get('open') === '1' && !one ? ' open' : '');
  box.innerHTML =
    '<button class="psel-btn" type="button" aria-haspopup="' + (one ? 'false' : 'listbox') + '" aria-label="Program: ' + cur.name + '">' +
    '<span class="t"><span class="n">' + cur.name + '</span>' +
    '<span class="s"><i class="' + (sus ? 'off' : '') + '"></i>' + (sus ? 'Suspended' : 'Active') + '</span></span>' +
    (one ? '' : '<span class="mi">unfold_more</span>') + '</button>' +
    (one ? '' : '<div class="psel-menu" role="listbox">' + active.map(row).join('') +
      '<hr><div class="sh">Past programs</div>' + past.map(row).join('') + '</div>');
  var logo = document.querySelector('.side .logo');
  logo.parentNode.insertBefore(box, logo.nextSibling);
  // 側欄的提案頁連結帶著目前的 Program
  document.querySelectorAll('.side a[href$="-proposal.html"]').forEach(function (a) {
    var q = new URLSearchParams(); q.set('pg', cur.id); if (one) q.set('one', '1'); if (cur.type === 'spanish' && /program-/.test(a.getAttribute('href'))) q.set('type', 'spanish');
    a.setAttribute('href', a.getAttribute('href') + '?' + q.toString());
  });
  if (!one) {
    box.querySelector('.psel-btn').addEventListener('click', function (e) { e.stopPropagation(); box.classList.toggle('open'); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) box.classList.remove('open'); });
  }

  if (sus) {
    document.body.classList.add('sus');
    var bar = document.createElement('div');
    bar.className = 'sus-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span class="mi">warning</span><div class="msg"><b>' + cur.name + '</b> is suspended · View only</div>';
    // 放在內容容器最上面；Classroom 頁會整個重畫 #main，所以重畫後再補回去
    var main = document.querySelector('.mainwrap .main');
    var put = function () { if (main.firstElementChild !== bar) main.insertBefore(bar, main.firstChild); };
    put();
    new MutationObserver(put).observe(main, { childList: true });
  }
})();
