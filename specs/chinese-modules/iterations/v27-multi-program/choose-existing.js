/* v27 提案：Choose from Existing Content（Projects 頁、Practice List 頁共用）
   掛法：<script src="choose-existing.js" data-mode="project|practice"></script>
   11/24 先拿掉 Question Bank 的概念
   2026-11-24 使用者定的（Projects）：
   1 入口：按 New 先選 Create new／Choose from existing content
   2 挑選：左欄 Program（Active／Past programs），右欄內容＋搜尋，可多選，換 Program 已勾的保留
   3 Target Language 每個項目各自選（B 案）：預設沿用原本的語言，可改 zh-CN／zh-TW／Each student’s setting（照學生設定顯示簡或繁）；
     不是中文的、或目的地是 Spanish，不能轉，只顯示語言標籤（同現行 Clone 只對中文做簡繁轉換）
   4 Project 底下的 Practice 照現行 Clone：預設全勾、可取消
   5 列上現有的 Clone 不動
   6 複製後：進度對話框 → 回列表、新的排最上面
   Practice（11/24 定）：入口同 Projects 先選兩張卡（Create new → 現行 Choose Practice Type）；複製過來的 Practice 不掛 Project
   樣式：對話框用的 class 全部收在 .ce-ov 底下（照 Projects 頁 Clone Project 對話框），兩頁長得一樣、不吃頁面的樣式
   依賴：#newProject 或 #newPractice、window.PROJECTS 或 window.PRACTICES、window.renderList()
   網址參數：?ce=choose|pick|set|progress|done  &src=<programId>  &sel=<id,id>  &tl=cn,tw（全部選 Each student’s setting）  &fail=1  &applied=1  &pg=<目前 Program> */
(function () {
  'use strict';
  var me = document.currentScript;
  var MODE = (me && me.dataset.mode) || 'project';
  var isPr = MODE === 'practice';
  var P = new URLSearchParams(location.search);
  var PROGRAMS = [
    { id: 'c27', name: 'Chinese 2027', status: 'ACTIVE', type: 'chinese' },
    { id: 's27', name: 'Spanish 2027', status: 'ACTIVE', type: 'spanish' },
    { id: 'c26', name: 'Chinese 2026', status: 'SUSPENDED', type: 'chinese' },
    { id: 'sp', name: 'Spanish Pilot', status: 'SUSPENDED', type: 'spanish' }
  ];
  var dest = PROGRAMS.filter(function (p) { return p.id === P.get('pg'); })[0] || PROGRAMS[0];
  var sources = PROGRAMS.filter(function (p) { return p.id !== dest.id; });
  var progName = function (id) { return PROGRAMS.filter(function (p) { return p.id === id; })[0].name; };

  /* ---------- 假資料 ---------- */
  var pr = function (id, n, t) { return { id: id, name: n, type: t }; };
  // Projects：型別用產品原始值（Clone 對話框的 chip 就是顯示原始值）
  var PROJECT_CONTENT = {
    c26: [
      { id: 'x1', levelType: 'HSK', level: 1, name: '第一课 你好', lang: 'zh-CN', practices: [pr('x1p1', '你好 跟读', 'MIRRORING'), pr('x1p2', '你好 选择题', 'MULTIPLE_CHOICE')] },
      { id: 'x2', levelType: 'HSK', level: 1, name: '第二课 我的家', lang: 'zh-CN', practices: [pr('x2p1', '我的家 跟读', 'MIRRORING'), pr('x2p2', '我的家 排句子', 'SENTENCE_SCRAMBLE'), pr('x2p3', '我的家 问答', 'QA')] },
      { id: 'x3', levelType: 'TOCFL', level: 1, name: '第三課 點菜', lang: 'zh-TW', practices: [pr('x3p1', '點菜 跟讀', 'MIRRORING'), pr('x3p2', '點菜 生詞', 'VOCABULARY')] },
      { id: 'x4', levelType: 'TOCFL', level: 1, name: '第四課 臺北旅行', lang: 'zh-TW', practices: [pr('x4p1', '臺北 跟讀', 'MIRRORING')] },
      { id: 'x5', levelType: 'HSK', level: 1, name: '春节', lang: 'zh-CN', practices: [pr('x5p1', '春节 选择题', 'MULTIPLE_CHOICE'), pr('x5p2', '春节 填空', 'SENTENCE_CLOZE')] }
    ],
    s27: [{ id: 'y1', name: 'Mi escuela', lang: 'es-MX', practices: [pr('y1p1', 'Mi escuela', 'MIRRORING')] }],
    sp: [
      { id: 'z1', name: 'Saludos', lang: 'es-MX', practices: [pr('z1p1', 'Saludos', 'MIRRORING')] },
      { id: 'z2', name: 'La familia', lang: 'es-MX', practices: [pr('z2p1', 'La familia', 'MIRRORING'), pr('z2p2', 'Palabras', 'VOCABULARY')] }
    ],
    c27: [{ id: 'w1', name: '第一课 你好', lang: 'zh-CN', practices: [pr('w1p1', '你好 跟读', 'MIRRORING')] }]
  };
  // Practice：型別用 practice-mock.js 的 ENTRIES id（Choose Practice Type 那九種）；project＝在原本 Program 裡掛的 Project（只顯示，不帶過來）
  var pp = function (id, n, t, proj, lang) { return { id: id, name: n, type: t, project: proj, lang: lang }; };
  var PRACTICE_CONTENT = {
    c26: [
      pp('a1', '你好', 'CONTENT_MIRRORING', '第一课 你好', 'zh-CN'),
      pp('a2', '你好 生词', 'VOCABULARY_MIRRORING', '第一课 你好', 'zh-CN'),
      pp('a3', '我的家', 'SENTENCE_SCRAMBLE', '第二课 我的家', 'zh-CN'),
      pp('a4', '我的家', 'OPEN_ENDED_QUESTIONS', '第二课 我的家', 'zh-CN'),
      pp('a5', '點菜', 'SENTENCE_CLOZE', '第三課 點菜', 'zh-TW'),
      pp('a6', '點菜 生詞', 'VOCABULARY_QUIZ', '第三課 點菜', 'zh-TW'),
      pp('a7', '春节', 'COMPREHENSION_QUIZ', '春节', 'zh-CN')
    ],
    s27: [pp('b1', 'Mi escuela', 'CONTENT_MIRRORING', 'Mi escuela', 'es-MX')],
    sp: [pp('d1', 'Saludos', 'CONTENT_MIRRORING', 'Saludos', 'es-MX'), pp('d2', 'Palabras', 'VOCABULARY_MIRRORING', 'La familia', 'es-MX')],
    c27: [pp('e1', '你好', 'CONTENT_MIRRORING', '第一课 你好', 'zh-CN')]
  };
  var ENTRY = {};
  ((window.PM && window.PM.ENTRIES) || []).forEach(function (e) { ENTRY[e.id] = e; });
  var TYPE_LABEL = {};
  Object.keys(ENTRY).forEach(function (k) { TYPE_LABEL[k] = ENTRY[k].label; });
  var CONTENT = isPr ? PRACTICE_CONTENT : PROJECT_CONTENT;
  var byId = {};
  Object.keys(CONTENT).forEach(function (k) { CONTENT[k].forEach(function (c) { c.prog = k; byId[c.id] = c; }); });

  /* ---------- 字 ---------- */
  var W = isPr
    ? { one: 'practice', One: 'Practice', newBtn: 'newPractice', newTitle: 'New Practice', bundle: 'Cloning Practices', failTag: 'PRACTICE', defSel: 'a1,a5' }
    : { one: 'project', One: 'Project', newBtn: 'newProject', newTitle: 'New Project', bundle: 'Cloning Project Bundle', failTag: 'PROJECT', defSel: 'x1,x2' };
  var plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };

  /* ---------- 狀態 ---------- */
  var S = {
    step: P.get('ce') || '',
    src: P.get('src') || (sources.filter(function (p) { return p.status !== 'ACTIVE'; })[0] || sources[0]).id,
    q: '',
    sel: (P.get('sel') || (/(set|progress|done)/.test(P.get('ce') || '') ? W.defSel : '')).split(',').filter(function (x) { return byId[x]; }),
    lang: {},
    open: {},
    off: {},
    fail: P.get('fail') === '1'
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // 每個項目的 Target Language：只有中文內容複製到中文 Program 才能選
  var LANG_OPTS = [['zh-CN', 'zh-CN'], ['zh-TW', 'zh-TW'], ['both', 'Each student’s setting']];
  var canPick = function (c) { return dest.type !== 'spanish' && /^zh-/.test(c.lang); };
  var langOf = function (c) {
    if (dest.type === 'spanish') return 'es-MX';
    if (!canPick(c)) return c.lang;
    return S.lang[c.id] || (P.get('tl') === 'cn,tw' ? 'both' : c.lang);
  };
  // both ＝ 照學生 profile 的 targetLanguage 顯示簡或繁（同 v18 沒專案時的 Each student’s setting）
  var langLabel = function (c) { var l = langOf(c); return l === 'both' ? 'Each student’s setting' : l; };

  /* ---------- 樣式 ----------
     對話框元件照 Projects 頁 Clone Project 對話框（MUI Minimal：DialogTitle／Checkbox／Divider／TextField／Alert／LinearProgress），
     全部收在 .ce-ov 底下，token 也定在 .ce-ov 上，所以掛到哪一頁都長一樣 */
  var KIT = [
    '*,*::before,*::after{ box-sizing:border-box; }',
    '.mi{ font-family:"Material Icons Round"; font-weight:normal; font-style:normal; line-height:1; letter-spacing:normal; text-transform:none; white-space:nowrap; direction:ltr; -webkit-font-feature-settings:"liga"; user-select:none; }',
    '.body2{ font-size:14px; line-height:22px; }',
    '.cap{ font-size:12px; line-height:1.5; }',
    '.sub2{ font-size:14px; font-weight:600; line-height:22px; }',
    '.t2{ color:var(--text2); }',
    '.btn{ height:36px; padding:6px 16px; border-radius:8px; font-size:14px; font-weight:700; line-height:24px; cursor:pointer; border:0; display:inline-flex; align-items:center; justify-content:center; gap:8px; white-space:nowrap; font-family:inherit; }',
    '.btn.prim{ background:var(--primary); color:#fff; box-shadow:0 8px 16px 0 rgba(0,203,97,.24); }',
    '.btn.prim:hover{ background:var(--primary-dark); box-shadow:none; }',
    '.btn.txt{ background:transparent; color:var(--text); padding:6px 8px; }',
    '.btn.txt:hover{ background:rgba(145,158,171,.08); }',
    '.btn[disabled]{ background:rgba(145,158,171,.24); color:rgba(145,158,171,.8); box-shadow:none; cursor:default; }',
    '.ctrl{ height:40px; border:1px solid var(--divider); border-radius:8px; background:#fff; padding:0 14px; display:flex; align-items:center; gap:8px; font-size:14px; color:var(--text); position:relative; cursor:text; }',
    '.ctrl:hover{ border-color:var(--text); }',
    '.ctrl .mi{ font-size:20px; color:var(--text3); }',
    '.ctrl input{ border:0; outline:0; font:inherit; color:inherit; background:transparent; width:100%; min-width:0; }',
    '.ctrl input::placeholder{ color:var(--text3); opacity:1; }',
    '.ibtn{ width:40px; height:40px; border-radius:50%; color:var(--text2); display:inline-flex; align-items:center; justify-content:center; flex:none; }',
    '.ibtn .mi{ font-size:20px; }',
    '.tag{ height:28px; padding:0 12px; border-radius:9999px; font-size:12px; font-weight:600; display:inline-flex; align-items:center; white-space:nowrap; flex:none; }',
    '.tag.lang{ background:#E0E7FF; color:#3730A3; }',
    '.dlg{ width:calc(100% - 32px); max-height:calc(100% - 32px); background:#fff; border-radius:16px; box-shadow:-40px 40px 80px -8px rgba(0,0,0,.24); display:flex; flex-direction:column; overflow:hidden; color:var(--text); }',
    '.dlg.sm{ max-width:600px; }',
    '.dlg-title{ padding:24px; font-size:18px; font-weight:700; line-height:28px; display:flex; align-items:center; gap:8px; flex:none; }',
    '.dlg-title .mi{ font-size:24px; color:var(--primary); }',
    '.dlg-content{ padding:0 24px; overflow:auto; }',
    '.dlg-actions{ padding:24px; display:flex; justify-content:flex-end; align-items:center; gap:12px; flex:none; }',
    '.vstack{ display:flex; flex-direction:column; gap:24px; margin-top:8px; }',
    '.vstack.s2{ gap:16px; }',
    '.fld{ position:relative; }',
    '.fld > label.fl{ position:absolute; top:-8px; left:9px; padding:0 5px; background:#fff; z-index:1; font-size:12px; font-weight:600; color:var(--text2); line-height:1.2; white-space:nowrap; }',
    '.fld .in{ width:100%; height:56px; border:1px solid transparent; border-radius:8px; background:var(--grey200); padding:0 14px; display:flex; align-items:center; font-size:16px; color:var(--text); cursor:default; }',
    '.dvd{ display:flex; align-items:center; margin-bottom:8px; }',
    '.dvd::before, .dvd::after{ content:""; flex:1; border-top:1px solid var(--divider); }',
    '.dvd span{ padding:0 9.6px; font-size:12px; line-height:1.5; color:var(--text2); }',
    '.fcl{ display:flex; align-items:center; margin-left:-11px; cursor:pointer; }',
    '.cb{ width:42px; height:42px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--text2); flex:none; }',
    '.cb .mi{ font-size:24px; color:inherit; }',
    '.cb.on{ color:var(--primary); }',
    '.fcl:hover .cb{ background:rgba(145,158,171,.08); }',
    '.fcl .lab{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:14px; line-height:22px; }',
    '.chip{ height:24px; padding:0 8px; border-radius:8px; font-size:13px; font-weight:500; display:inline-flex; align-items:center; white-space:nowrap; flex:none; }',
    '.chip.out{ border:1px solid rgba(145,158,171,.32); color:var(--text); }',
    '.alert{ display:flex; gap:12px; padding:6px 16px; border-radius:8px; font-size:14px; line-height:22px; }',
    '.alert .mi{ font-size:22px; padding:7px 0; flex:none; }',
    '.alert .msg{ padding:8px 0; }',
    '.alert.success{ background:#D3FCD2; color:#065E49; }',
    '.alert.success .mi{ color:#22C55E; }',
    '.alert.warning{ background:#FFF5CC; color:#7A4100; }',
    '.alert.warning .mi{ color:#FFAB00; }',
    '.lp{ height:4px; border-radius:4px; background:rgba(0,203,97,.24); overflow:hidden; }',
    '.lp i{ display:block; height:100%; background:var(--primary); border-radius:4px; }',
    '.failed .cap{ display:block; color:#FF5630; }',
    // 這一套自己的排版
    '.ce-dlg{ max-width:880px; }',
    '.ce-dlg.sm{ max-width:600px; }',
    '.ce-two{ display:grid; grid-template-columns:1fr 1fr; gap:16px; padding-bottom:8px; }',
    '.ce-card{ border:1px solid var(--g200); border-radius:16px; background:#fff; padding:24px; display:flex; align-items:center; gap:16px; cursor:pointer; font:inherit; color:var(--text); text-decoration:none; text-align:left; transition:background .2s, border-color .2s; }',
    '.ce-card:hover{ background:var(--g50); border-color:var(--primary); }',
    '.ce-card .fic{ width:48px; height:48px; border-radius:16px; background:var(--g100); color:var(--g600); display:flex; align-items:center; justify-content:center; flex:none; }',
    '.ce-card .fic .mi{ font-size:24px; }',
    '.ce-grid{ display:grid; grid-template-columns:220px 1fr; border-top:1px solid var(--divider); border-bottom:1px solid var(--divider); height:440px; }',
    '.ce-progs{ border-right:1px solid var(--divider); padding:8px 16px; overflow-y:auto; }',
    '.ce-progs .sh{ font-size:11px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; color:#454F5B; padding:16px 8px 8px 12px; line-height:1.5; }',
    '.ce-progs a{ display:flex; align-items:center; min-height:44px; margin-bottom:4px; border-radius:8px; padding:4px 8px 4px 12px; color:var(--text2); text-decoration:none; font-size:14px; font-weight:500; cursor:pointer; }',
    '.ce-progs a:hover{ background:rgba(145,158,171,.08); }',
    '.ce-progs a.on{ color:var(--primary); background:rgba(0,203,97,.08); font-weight:600; }',
    '.ce-progs a .n{ flex:1; }',
    '.ce-progs a .c{ min-width:24px; height:24px; padding:0 8px; border-radius:9999px; background:var(--g100); color:var(--g600); font-size:12px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; }',
    '.ce-right{ display:flex; flex-direction:column; min-width:0; }',
    '.ce-right .ctrl{ margin:16px 24px 8px; }',
    '.ce-list{ overflow-y:auto; flex:1; padding:0 24px 16px; }',
    '.ce-list .fcl{ padding:4px 0; border-bottom:1px solid var(--divider); gap:8px; }',
    '.ce-list .fcl:last-child{ border-bottom:0; }',
    '.t{ flex:1; min-width:0; }',
    '.t .sub2{ display:block; }',
    '.ce-empty{ padding:48px 0; text-align:center; }',
    '.ce-sum{ margin-right:auto; }',
    '.ce-proj{ border:1px solid var(--divider); border-radius:12px; margin-bottom:12px; }',
    '.ce-proj:last-child{ margin-bottom:0; }',
    '.ce-proj-hd{ display:flex; align-items:center; gap:12px; padding:8px 8px 8px 16px; cursor:pointer; }',
    '.ce-proj-hd.flat{ cursor:default; padding:12px 16px; }',
    '.ce-proj-bd{ padding:0 16px 8px; border-top:1px solid var(--divider); }',
    '.ce-ls{ position:relative; display:inline-flex; align-items:center; flex:none; }',
    '.ce-ls select{ appearance:none; -webkit-appearance:none; height:28px; padding:0 28px 0 12px; border-radius:9999px; border:1px solid transparent; background:#E0E7FF; color:#3730A3; font:inherit; font-size:12px; font-weight:600; cursor:pointer; }',
    '.ce-ls select:hover{ border-color:#3730A3; }',
    '.ce-ls .mi{ position:absolute; right:6px; font-size:18px; color:#3730A3; pointer-events:none; }',
    ':focus-visible{ outline:2px solid var(--primary); outline-offset:2px; }'
  ];
  // 每條規則的選擇器前面加 .ce-ov（一條一個規則）
  var scope = function (rule) {
    var i = rule.indexOf('{');
    return rule.slice(0, i).split(',').map(function (s) { return '.ce-ov ' + s.trim(); }).join(', ') + rule.slice(i);
  };
  var css =
    '.ce-ov{ position:fixed; inset:0 0 44px 0; z-index:1300; background:rgba(22,28,36,.8); display:none; align-items:center; justify-content:center;' +
    '  font-family:"Public Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif; font-size:14px; line-height:1.5; text-align:left;' +
    '  --primary:#00CB61; --primary-dark:#00A749; --text:#212B36; --text2:#637381; --text3:#919EAB; --divider:rgba(145,158,171,.2); --grey200:#F4F6F8;' +
    '  --g50:#F0FDF4; --g100:#DCFCE7; --g200:#D1FAE5; --g600:#059669; }' +
    '.ce-ov.open{ display:flex; }' +
    KIT.map(scope).join('');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var ov = document.createElement('div');
  ov.className = 'ce-ov';
  document.body.appendChild(ov);
  var close = function () { S.step = ''; render(); };
  var title = function (icon, t) { return '<div class="dlg-title">' + (icon ? '<span class="mi">' + icon + '</span>' : '') + t + '</div>'; };
  var cb = function (on) { return '<span class="cb' + (on ? ' on' : '') + '"><span class="mi">' + (on ? 'check_box' : 'check_box_outline_blank') + '</span></span>'; };
  var dvd = function (t) { return '<div class="dvd"><span>' + t + '</span></div>'; };
  var typeChip = function (t) { return '<span class="chip out">' + (TYPE_LABEL[t] || t) + '</span>'; };

  /* ---------- 第 0 步：New 先選 ---------- */
  var createHref = '../v11-create-project/create-project.html';
  var viewChoose = function () {
    return '<div class="dlg ce-dlg sm" role="dialog" aria-label="' + W.newTitle + '">' + title('add', W.newTitle) +
      '<div class="dlg-content"><div class="ce-two">' +
      (isPr ? '<button class="ce-card" data-ce="create">' : '<a class="ce-card" href="' + createHref + '">') + '<span class="fic"><span class="mi">add</span></span><span class="sub2">Create new</span>' + (isPr ? '</button>' : '</a>') +
      '<button class="ce-card" data-ce="pick"><span class="fic"><span class="mi">content_copy</span></span><span class="sub2">Choose from existing content</span></button>' +
      '</div></div>' +
      '<div class="dlg-actions"><button class="btn txt" data-ce="close">Cancel</button></div></div>';
  };

  /* ---------- 第 1 步：挑內容 ---------- */
  var rowMeta = function (c) { return isPr ? esc(c.project) : plural(c.practices.length, 'practice'); };
  var viewPick = function () {
    var progLink = function (p) {
      var n = S.sel.filter(function (id) { return byId[id].prog === p.id; }).length;
      return '<a class="' + (p.id === S.src ? 'on' : '') + '" data-src="' + p.id + '" tabindex="0"><span class="n">' + p.name + '</span>' + (n ? '<span class="c">' + n + '</span>' : '') + '</a>';
    };
    var act = sources.filter(function (p) { return p.status === 'ACTIVE'; });
    var past = sources.filter(function (p) { return p.status !== 'ACTIVE'; });
    var q = S.q.trim().toLowerCase();
    var items = (CONTENT[S.src] || []).filter(function (c) { return !q || (c.name + ' ' + (c.project || '')).toLowerCase().indexOf(q) >= 0; });
    var rows = items.map(function (c) {
      var on = S.sel.indexOf(c.id) >= 0;
      return '<div class="fcl" data-pick="' + c.id + '" role="checkbox" aria-checked="' + on + '" tabindex="0">' + cb(on) +
        '<span class="t"><span class="sub2">' + esc(c.name) + '</span><span class="cap t2">' + rowMeta(c) + '</span></span>' +
        (isPr ? typeChip(c.type) : '') + '<span class="tag lang">' + c.lang + '</span></div>';
    }).join('') || '<div class="ce-empty body2 t2">No ' + W.one + 's found</div>';
    var n = S.sel.length;
    return '<div class="dlg ce-dlg" role="dialog" aria-label="Choose from existing content">' + title('content_copy', 'Choose from existing content') +
      '<div class="ce-grid"><nav class="ce-progs" aria-label="Programs">' +
      (act.length ? '<div class="sh">Active</div>' + act.map(progLink).join('') : '') +
      (past.length ? '<div class="sh">Past programs</div>' + past.map(progLink).join('') : '') +
      '</nav><div class="ce-right"><label class="ctrl"><span class="mi">search</span><input id="ceQ" placeholder="Search..." aria-label="Search ' + W.one + 's" value="' + esc(S.q) + '"></label>' +
      '<div class="ce-list">' + rows + '</div></div></div>' +
      '<div class="dlg-actions"><span class="ce-sum sub2 t2">' + n + ' selected</span><button class="btn txt" data-ce="choose">Back</button>' +
      '<button class="btn prim" data-ce="set"' + (n ? '' : ' disabled') + '>Next</button></div></div>';
  };

  /* ---------- 第 2 步：每個項目的 Target Language（＋ Project 帶哪些 Practice） ---------- */
  var langSel = function (c) {
    if (!canPick(c)) return '<span class="tag lang">' + langOf(c) + '</span>';
    var v = langOf(c);
    return '<label class="ce-ls"><select data-lang="' + c.id + '" aria-label="Target Language for ' + esc(c.name) + '">' +
      LANG_OPTS.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + o[1] + (o[0] === c.lang ? ' (current)' : '') + '</option>'; }).join('') +
      '</select><span class="mi">arrow_drop_down</span></label>';
  };
  var projectBox = function (id) {
    var c = byId[id];
    var openNow = S.open[id] !== false;
    var pc = c.practices.filter(function (p) { return !S.off[p.id]; }).length;
    var body = !openNow ? '' : '<div class="ce-proj-bd">' + c.practices.map(function (p) {
      var on = !S.off[p.id];
      return '<div class="fcl" data-sub="' + p.id + '" role="checkbox" aria-checked="' + on + '" tabindex="0">' + cb(on) +
        '<span class="lab"><span class="body2">' + esc(p.name) + '</span><span class="chip out">' + p.type + '</span></span></div>';
    }).join('') + '</div>';
    return '<div class="ce-proj"><div class="ce-proj-hd" data-tog="' + id + '" role="button" tabindex="0" aria-expanded="' + openNow + '">' +
      '<span class="t"><span class="sub2">' + esc(c.name) + '</span><span class="cap t2">' + progName(c.prog) + ' · ' + pc + ' of ' + plural(c.practices.length, 'practice') + '</span></span>' +
      langSel(c) + '<span class="ibtn" aria-hidden="true"><span class="mi">' + (openNow ? 'expand_less' : 'expand_more') + '</span></span></div>' + body + '</div>';
  };
  var practiceBox = function (id) {
    var c = byId[id];
    return '<div class="ce-proj"><div class="ce-proj-hd flat">' +
      '<span class="t"><span class="sub2">' + esc(c.name) + '</span><span class="cap t2">' + progName(c.prog) + ' · ' + esc(c.project) + '</span></span>' +
      typeChip(c.type) + langSel(c) + '</div></div>';
  };
  var viewSet = function () {
    var n = S.sel.length;
    return '<div class="dlg ce-dlg sm" role="dialog" aria-label="Choose from existing content">' + title('content_copy', 'Choose from existing content') +
      '<div class="dlg-content"><div class="vstack">' +
      '<div class="fld"><label class="fl">Copy to</label><div class="in" aria-readonly="true">' + dest.name + '</div></div>' +
      '<div>' + dvd(plural(n, W.One)) + S.sel.map(isPr ? practiceBox : projectBox).join('') + '</div>' +
      '</div></div>' +
      '<div class="dlg-actions"><button class="btn txt" data-ce="pick">Back</button>' +
      '<button class="btn prim" data-ce="progress">Copy ' + plural(n, W.one) + '</button></div></div>';
  };

  /* ---------- 第 3 步：進度 ---------- */
  // 照現行 clone-bundle-progress-dialog：進度條＋x/y items → 結束後一條結果 Alert（＋Failed items）＋ Close
  // Practice 現行 Clone 只跳 snackbar；一次複製多個，沿用 Projects 這個進度框（標題改 Cloning Practices）
  var countItems = function () {
    return S.sel.reduce(function (n, id) {
      return n + 1 + (isPr ? 0 : byId[id].practices.filter(function (p) { return !S.off[p.id]; }).length);
    }, 0);
  };
  var viewProgress = function (done) {
    var total = countItems();
    var body;
    if (!done) {
      var k = Math.max(1, Math.round(total / 3));
      body = '<p class="body2 t2">Cloning in progress. This may take a moment for large bundles.</p>' +
        '<div><div class="lp"><i style="width:' + Math.round(k / total * 100) + '%"></i></div><span class="cap t2">' + k + '/' + total + ' items</span></div>';
    } else if (S.fail) {
      var last = byId[S.sel[S.sel.length - 1]];
      body = '<div class="alert warning"><span class="mi">warning</span><div class="msg">Cloned ' + (total - 1) + ' items; 1 failed.</div></div>' +
        '<div class="failed"><div class="sub2">Failed items</div><span class="cap">' + W.failTag + ': ' + esc(last.name) + '</span></div>';
    } else {
      body = '<div class="alert success"><span class="mi">check_circle</span><div class="msg">Cloned ' + total + ' items successfully.</div></div>';
    }
    return '<div class="dlg sm" role="dialog" aria-label="' + W.bundle + '">' + title('', W.bundle) +
      '<div class="dlg-content"><div class="vstack s2">' + body + '</div></div>' +
      '<div class="dlg-actions"><button class="btn prim" data-ce="finish"' + (done ? '>Close' : ' disabled>Cloning...') + '</button></div></div>';
  };

  /* ---------- 完成：新的排列表最上面 ---------- */
  var copyOf = function (tpl) { var row = {}; Object.keys(tpl || {}).forEach(function (k) { row[k] = tpl[k]; }); return row; };
  var makeProject = function (c) {
    var row = copyOf(window.PROJECTS && window.PROJECTS[0]);
    row.id = 'new-' + c.id;
    row.lastModified = 99999999;
    row.levelType = c.levelType || null;
    row.level = c.level || null;
    row.exported = false;
    row.name = c.name;
    row.targetLanguage = langLabel(c);
    row.practices = c.practices.filter(function (p) { return !S.off[p.id]; });
    row.questionBanks = [];
    return row;
  };
  // 不掛 Project（11/24 定）：project 留空
  var makePractice = function (c) {
    var row = copyOf(window.PRACTICES && window.PRACTICES[0]);
    row.id = 'new-' + c.id;
    row.name = c.name;
    row.type = ENTRY[c.type] ? ENTRY[c.type].type : c.type;
    row.sub = ENTRY[c.type] ? ENTRY[c.type].sub : null;
    row.qb = null;
    row.pinyin = null;
    row.project = null;
    row.created = '2026-11-24';
    row.v = 1;
    row.targetLanguage = langLabel(c);
    row.classes = [];
    return row;
  };
  var finish = function () {
    var list = isPr ? window.PRACTICES : window.PROJECTS;
    var ok = S.fail ? S.sel.slice(0, -1) : S.sel;
    var made = ok.map(function (id) { return (isPr ? makePractice : makeProject)(byId[id]); });
    if (list && typeof window.renderList === 'function') {
      made.reverse().forEach(function (r) { list.unshift(r); });
      window.renderList();
    }
    S.step = '';
    render();
  };

  /* ---------- 畫面 ---------- */
  var render = function () {
    var v = { choose: viewChoose, pick: viewPick, set: viewSet, progress: function () { return viewProgress(false); }, done: function () { return viewProgress(true); } }[S.step];
    ov.innerHTML = v ? v() : '';
    ov.classList.toggle('open', !!v);
    var q = document.getElementById('ceQ');
    if (q) {
      q.addEventListener('input', function () { S.q = q.value; var pos = q.selectionStart; render(); var n = document.getElementById('ceQ'); n.focus(); n.setSelectionRange(pos, pos); });
    }
  };
  ov.addEventListener('click', function (e) {
    if (e.target.closest('.ce-ls')) return;
    var t = e.target.closest('[data-ce],[data-src],[data-pick],[data-sub],[data-tog]');
    if (!t) { if (e.target === ov && S.step !== 'progress' && S.step !== 'done') close(); return; }
    if (t.dataset.ce === 'close') return close();
    // Practice 的 Create new ＝ 現行 Choose Practice Type 對話框（頁面給 window.openNewPractice）
    if (t.dataset.ce === 'create') { close(); if (window.openNewPractice) window.openNewPractice(); return; }
    if (t.dataset.ce === 'finish') return finish();
    if (t.dataset.ce === 'progress') { S.step = 'progress'; render(); setTimeout(function () { if (S.step === 'progress') { S.step = 'done'; render(); } }, 1400); return; }
    if (t.dataset.ce) { S.step = t.dataset.ce; return render(); }
    if (t.dataset.src) { S.src = t.dataset.src; S.q = ''; return render(); }
    if (t.dataset.pick) { var i = S.sel.indexOf(t.dataset.pick); if (i >= 0) S.sel.splice(i, 1); else S.sel.push(t.dataset.pick); return render(); }
    if (t.dataset.sub) { S.off[t.dataset.sub] = !S.off[t.dataset.sub]; return render(); }
    if (t.dataset.tog) { S.open[t.dataset.tog] = S.open[t.dataset.tog] === false; return render(); }
  });
  ov.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-src],[data-pick],[data-sub],[data-tog]')) { e.preventDefault(); e.target.click(); }
  });
  ov.addEventListener('change', function (e) {
    if (e.target.dataset.lang) { S.lang[e.target.dataset.lang] = e.target.value; render(); }
  });
  // New 鈕可能隨列表重畫，所以在 document 上攔（capture），不綁在按鈕本身
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#' + W.newBtn)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    S.step = 'choose'; render();
  }, true);
  if (S.step === 'done' && P.get('applied') === '1') finish(); else render();
})();
