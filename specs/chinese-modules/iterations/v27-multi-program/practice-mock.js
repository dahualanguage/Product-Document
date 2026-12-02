/* ===========================================================================
   v27 Practice List 假資料 —— practice-baseline.html 用（之後的提案腳本也可以共用）。
   程式碼基準：dahua-dash develop @ 47392946

   產品拿到的資料（view/index.js ＋ practice-card-config.js buildPracticeAssignmentMap）：
     每個練習：practiceName、practiceType（＋子型別）、version、projectName／questionsBankName、creationTime、
               targetLanguage、pinyinPreference
     每個練習每個班：班名、hasMandatory／hasOptional（同一班可能兩個都有）、到期日（同一班指派多次取最新一次）
   清單頁拿不到交卷數（getClassStatusLine 有 submission 參數，但清單頁沒傳）。

   欄位：
     id, name, type（後端 practiceType：MIRRORING｜VOCABULARY｜FOLLOW_PATTERN｜SENTENCE_SCRAMBLE｜SENTENCE_CLOZE｜MULTIPLE_CHOICE｜QA）
     sub（VOCABULARY：MIRRORING｜MULTIPLE_CHOICE；FOLLOW_PATTERN：GUIDED_RESPONSE｜SENTENCE_BUILDING；其餘 null）
     project（專案名，可為 null）, qb（題庫名，可為 null）, created 'YYYY-MM-DD', v, targetLanguage 'zh-CN'|'zh-TW'
     pinyin（'PINYIN'|'NO_PINYIN'|'STUDENT_CHOICE'|null）
     classes: [{ id, name, due（'YYYY-MM-DD' 或 'YYYY-MM-DDTHH:mm' 或 null）, mandatory, optional }]

   今天＝2026-11-24（不算時區；產品用 getAssignments 回的學校 timezone）。
   狀態（practice-assignment-status.js getPracticeStatus）：
     沒有班 → unassigned；每一班都過了到期日 → ended；其他 → progress（沒到期日的班永遠不結束）
     只有日期的到期日視為當天 23:59，所以今天到期的還不算結束。
   =========================================================================== */
(function () {
  var TODAY = '2026-11-24';

  var C = function (id, name, due, flags) {
    var f = flags || 'm';
    return { id: id, name: name, due: due, mandatory: f.indexOf('m') >= 0, optional: f.indexOf('o') >= 0 };
  };

  window.PRACTICES = [
    { id: 'pr1',  name: '全球暖化',       type: 'VOCABULARY',        sub: 'MIRRORING',        project: '全球暖化', qb: null, created: '2026-11-20', v: 2, targetLanguage: 'zh-CN', pinyin: 'PINYIN',
      classes: [C('c7a', 'Class 7A', '2026-11-18'), C('c7b', 'Class 7B', '2026-11-26')] },
    { id: 'pr2',  name: '环境保护 阅读理解', type: 'MULTIPLE_CHOICE',   sub: null,               project: '环境保护', qb: null, created: '2026-11-18', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c7a', 'Class 7A', '2026-11-24')] },
    { id: 'pr3',  name: '我的家人 (2)',     type: 'FOLLOW_PATTERN',    sub: 'GUIDED_RESPONSE',  project: '我的家人', qb: null, created: '2026-11-17', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [] },
    { id: 'pr4',  name: '我的一天',       type: 'MIRRORING',         sub: null,               project: '我的一天', qb: null, created: '2026-11-12', v: 3, targetLanguage: 'zh-CN', pinyin: 'STUDENT_CHOICE',
      classes: [C('c8a', 'Class 8A', '2026-11-10'), C('c8b', 'Class 8B', '2026-11-10')] },
    { id: 'pr5',  name: '环境保护 口语问答', type: 'QA',                sub: null,               project: '环境保护', qb: null, created: '2026-11-10', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c7b', 'Class 7B', null, 'o')] },
    { id: 'pr6',  name: '我的一天 造句',    type: 'FOLLOW_PATTERN',    sub: 'SENTENCE_BUILDING', project: '我的一天', qb: null, created: '2026-11-06', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c8b', 'Class 8B', '2026-12-08')] },
    { id: 'pr7',  name: '我的学校',       type: 'SENTENCE_CLOZE',    sub: null,               project: '我的学校', qb: null, created: '2026-11-03', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c8b', 'Class 8B', '2026-12-01', 'o'), C('c8a', 'Class 8A', '2026-11-15')] },
    { id: 'pr8',  name: '全球暖化 生词测验', type: 'VOCABULARY',        sub: 'MULTIPLE_CHOICE',  project: '全球暖化', qb: null, created: '2026-10-28', v: 1, targetLanguage: 'zh-CN', pinyin: 'NO_PINYIN',
      classes: [C('c7a', 'Class 7A', '2026-11-05')] },
    { id: 'pr9',  name: '我的一天',       type: 'SENTENCE_SCRAMBLE', sub: null,               project: '我的一天', qb: null, created: '2026-10-22', v: 2, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c8a', 'Class 8A', '2026-10-30', 'mo')] },
    { id: 'pr10', name: '天气 口语问答',    type: 'QA',                sub: null,               project: null,       qb: '天气 口语问答', created: '2026-10-15', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c7b', 'Class 7B', '2026-11-01')] },
    { id: 'pr11', name: '春節 生詞',       type: 'VOCABULARY',        sub: 'MIRRORING',        project: '春節',     qb: null, created: '2026-10-08', v: 1, targetLanguage: 'zh-TW', pinyin: 'PINYIN',
      classes: [] },
    { id: 'pr12', name: '春节',           type: 'MIRRORING',         sub: null,               project: '春节',     qb: null, created: '2026-10-05', v: 1, targetLanguage: 'zh-CN', pinyin: null,
      classes: [C('c7a', 'Class 7A', '2026-10-20')] }
  ];

  /* ---------- 型別：practice-type-labels.js PRACTICE_TYPE_ENTRIES ---------- */
  var COLUMNS = {
    CONTENT:       { key: 'CONTENT',       heading: 'Content',       ink: '#00B95C', tint: '#BBF1D0', wash: '#EFFBF4', label: '#00754A' },
    VOCABULARY:    { key: 'VOCABULARY',    heading: 'Vocabulary',    ink: '#EFA00B', tint: '#FFE49E', wash: '#FFF8E7', label: '#8F6209' },
    SENTENCE:      { key: 'SENTENCE',      heading: 'Sentence',      ink: '#EC4899', tint: '#FBD5E8', wash: '#FEF2F8', label: '#BE185D' },
    COMPREHENSION: { key: 'COMPREHENSION', heading: 'Comprehension', ink: '#8B5CF6', tint: '#E9DDFD', wash: '#F7F3FE', label: '#6D28D9' }
  };
  var ENTRIES = [
    { id: 'CONTENT_MIRRORING',    label: 'Content Mirroring',    type: 'MIRRORING',         sub: null,               col: 'CONTENT',       tag: { wash: '#DCFCE7', label: '#15803D', icon: 'mic' } },
    { id: 'VOCABULARY_MIRRORING', label: 'Vocabulary Mirroring', type: 'VOCABULARY',        sub: 'MIRRORING',        col: 'VOCABULARY',    tag: { wash: '#FEF3C7', label: '#D97706', icon: 'mic' } },
    { id: 'VOCABULARY_QUIZ',      label: 'Vocabulary Quiz',      type: 'VOCABULARY',        sub: 'MULTIPLE_CHOICE',  col: 'VOCABULARY',    tag: { wash: '#FEF3C7', label: '#D97706', icon: 'bookmark' } },
    { id: 'SENTENCE_SCRAMBLE',    label: 'Sentence Scramble',    type: 'SENTENCE_SCRAMBLE', sub: null,               col: 'SENTENCE',      tag: { wash: '#FCE7F3', label: '#EC4899', icon: 'view_column' } },
    { id: 'SENTENCE_CLOZE',       label: 'Sentence Cloze',       type: 'SENTENCE_CLOZE',    sub: null,               col: 'SENTENCE',      tag: { wash: '#FCE7F3', label: '#EC4899', icon: 'edit_note' } },
    { id: 'SENTENCE_BUILDING',    label: 'Sentence Building',    type: 'FOLLOW_PATTERN',    sub: 'SENTENCE_BUILDING', col: 'SENTENCE',     tag: { wash: '#CCFBF1', label: '#14B8A6', icon: 'route' } },
    { id: 'SENTENCE_RESPONSE',    label: 'Sentence Response',    type: 'FOLLOW_PATTERN',    sub: 'GUIDED_RESPONSE',  col: 'SENTENCE',      tag: { wash: '#CCFBF1', label: '#14B8A6', icon: 'route' } },
    { id: 'COMPREHENSION_QUIZ',   label: 'Comprehension Quiz',   type: 'MULTIPLE_CHOICE',   sub: null,               col: 'COMPREHENSION', tag: { wash: '#EDE9FE', label: '#7C3AED', icon: 'quiz' } },
    { id: 'OPEN_ENDED_QUESTIONS', label: 'Open-ended Questions', type: 'QA',                sub: null,               col: 'COMPREHENSION', tag: { wash: '#DBEAFE', label: '#2563EB', icon: 'chat_bubble' } }
  ];
  // 子型別沒填的舊資料：VOCABULARY → MIRRORING、FOLLOW_PATTERN → GUIDED_RESPONSE（DEFAULT_SUB_TYPES）
  var DEFAULT_SUB = { VOCABULARY: 'MIRRORING', FOLLOW_PATTERN: 'GUIDED_RESPONSE' };
  var entryOf = function (p) {
    var sub = p.sub || DEFAULT_SUB[p.type] || null;
    return ENTRIES.filter(function (e) { return e.type === p.type && (e.sub === null || e.sub === sub); })[0] || null;
  };

  /* ---------- 卡片外觀：practice-card-config.js getPracticeTypeConfig（用 theme/palette.js 的 dahua 色）----------
     btn＝Test／Result 按鈕色（buttonColor 對到 theme 的 primary／warning／info，或 outlinedSx／containedSx 自訂）
     btnBorder＝Test 外框（MUI outlined 預設 alpha(main,.5)；自訂型別用 outlinedSx.borderColor） */
  var CARD = {
    MIRRORING:         { border: '#D1FAE5', headerBg: '#F0FDF4', divider: '#DCFCE7', icon: 'mic',         iconBg: '#DCFCE7', iconColor: '#059669', btn: '#00CB61', btnHover: '#00A749', btnBorder: 'rgba(0,203,97,.5)' },
    VOCABULARY:        { border: '#FDE68A', headerBg: '#FFFBEB', divider: '#FEF3C7', icon: 'bookmark',    iconBg: '#FEF3C7', iconColor: '#D97706', btn: '#FFAB00', btnHover: '#B76E00', btnBorder: 'rgba(255,171,0,.5)' },
    MULTIPLE_CHOICE:   { border: '#E9D5FF', headerBg: '#FAF5FF', divider: '#F3E8FF', icon: 'quiz',        iconBg: '#F3E8FF', iconColor: '#9333EA', btn: '#9333EA', btnHover: '#7C3AED', btnBorder: '#E9D5FF' },
    SENTENCE_SCRAMBLE: { border: '#FBCFE8', headerBg: '#FDF2F8', divider: '#FCE7F3', icon: 'view_column', iconBg: '#FCE7F3', iconColor: '#EC4899', btn: '#EC4899', btnHover: '#DB2777', btnBorder: '#FBCFE8' },
    FOLLOW_PATTERN:    { border: '#99F6E4', headerBg: '#F0FDFA', divider: '#CCFBF1', icon: 'route',       iconBg: '#CCFBF1', iconColor: '#14B8A6', btn: '#14B8A6', btnHover: '#0D9488', btnBorder: '#99F6E4' },
    QA:                { border: '#BFDBFE', headerBg: '#EFF6FF', divider: '#DBEAFE', icon: 'chat_bubble', iconBg: '#DBEAFE', iconColor: '#2563EB', btn: '#508AFC', btnHover: '#193592', btnBorder: 'rgba(80,138,252,.5)' },
    _default:          { border: '#E5E7EB', headerBg: '#F9FAFB', divider: '#F3F4F6', icon: 'assignment',  iconBg: '#F3F4F6', iconColor: '#4B5563', btn: '#00CB61', btnHover: '#00A749', btnBorder: 'rgba(0,203,97,.5)' }
  };
  CARD.SENTENCE_CLOZE = CARD.SENTENCE_SCRAMBLE;
  var cardLook = function (p) { return CARD[p.type] || CARD._default; };

  // 列表檢視的頭像（practice-table-row.js getPracticeListIcon）：只分 QA／VOCABULARY，其他全部綠色麥克風
  var rowIcon = function (p) {
    if (p.type === 'QA') return { icon: 'chat_bubble', bg: '#DBEAFE', color: '#2563EB' };
    if (p.type === 'VOCABULARY') return { icon: 'bookmark', bg: '#FEF3C7', color: '#D97706' };
    return { icon: 'mic', bg: '#DCFCE7', color: '#059669' };
  };

  /* ---------- 日期與狀態：practice-assignment-status.js ＋ assignment/date-utils.js ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var fmtDay = function (d) { var a = d.slice(0, 10).split('-').map(Number); return MONTHS[a[1] - 1] + ' ' + a[2]; };
  var nowKey = function () { return TODAY + 'T12:00'; };   // 假設現在是學校時間中午
  var dueKey = function (due) { return due.length > 10 ? due.slice(0, 16) : due + 'T23:59'; };
  var isPastDue = function (due) { return !!due && nowKey() > dueKey(due); };
  var dayDiff = function (due) { return Math.round((Date.parse(due.slice(0, 10) + 'T00:00Z') - Date.parse(TODAY + 'T00:00Z')) / 86400000); };
  var isClassEnded = function (c) { return isPastDue(c.due); };
  var statusOf = function (p) {
    var named = p.classes;
    if (!named.length) return 'unassigned';
    return named.every(isClassEnded) ? 'ended' : 'progress';
  };
  var latestEnd = function (p) {
    return p.classes.reduce(function (l, c) { var k = c.due && dueKey(c.due); return k && (!l || k > l) ? k : l; }, null) || '';
  };
  // getClassStatusLine（清單頁沒有傳 submission）
  var classLine = function (c) {
    if (!c.due) return { kind: 'none', text: 'No due date', color: 'muted' };
    if (isPastDue(c.due)) return { kind: 'ended', text: 'Ended ' + fmtDay(c.due), color: 'default' };
    var d = dayDiff(c.due);
    return { kind: 'due', text: 'Due ' + fmtDay(c.due), color: d >= 0 && d <= 7 ? 'success' : 'muted' };
  };
  // sortClassDetailsForStatus：已結束 → 還沒到期 → 沒到期日；同組照到期日由早到晚
  var sortClasses = function (list) {
    var rank = function (c) { return !c.due ? 2 : (isPastDue(c.due) ? 0 : 1); };
    return list.slice().sort(function (a, b) {
      var r = rank(a) - rank(b); if (r) return r;
      var ka = a.due ? dueKey(a.due) : '', kb = b.due ? dueKey(b.due) : '';
      return ka === kb ? 0 : (ka < kb ? -1 : 1);
    });
  };
  var resultDisabledReason = function (p) { return p.classes.length ? null : 'Not assigned yet'; };

  var byCreated = function (a, b) { return b.created.localeCompare(a.created); };
  var counts = function (list) {
    var c = { all: list.length, unassigned: 0, progress: 0, ended: 0 };
    list.forEach(function (p) { c[statusOf(p)] += 1; });
    return c;
  };
  // filterAndSortPractices：狀態 → 型別 → Mandatory／Optional → 班 → 名稱搜尋；Ended 照最晚到期日由新到舊，其餘照建立時間由新到舊
  var filterSort = function (list, f) {
    var r = list.slice();
    if (f.tab && f.tab !== 'all') r = r.filter(function (p) { return statusOf(p) === f.tab; });
    if (f.type && f.type !== 'all') r = r.filter(function (p) { var e = entryOf(p); return e && e.id === f.type; });
    if (f.asg && f.asg !== 'all') r = r.filter(function (p) { return p.classes.some(function (c) { return f.asg === 'OPTIONAL' ? c.optional : c.mandatory; }); });
    if (f.cls && f.cls !== 'all') r = r.filter(function (p) { return p.classes.some(function (c) { return c.id === f.cls; }); });
    if (f.q) { var q = f.q.toLowerCase(); r = r.filter(function (p) { return (p.name || '').toLowerCase().indexOf(q) >= 0; }); }
    if (f.tab !== 'ended') return r.sort(byCreated);
    return r.sort(function (a, b) { var ka = latestEnd(a), kb = latestEnd(b); return ka === kb ? byCreated(a, b) : (ka < kb ? 1 : -1); });
  };
  var classOptions = function (list) {
    var m = {};
    list.forEach(function (p) { p.classes.forEach(function (c) { if (!m[c.id]) m[c.id] = c.name; }); });
    return Object.keys(m).map(function (k) { return { value: k, label: m[k] }; }).sort(function (a, b) { return a.label.localeCompare(b.label); });
  };

  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  window.PM = {
    TODAY: TODAY, COLUMNS: COLUMNS, ENTRIES: ENTRIES, entryOf: entryOf, cardLook: cardLook, rowIcon: rowIcon,
    fmtDay: fmtDay, isClassEnded: isClassEnded, statusOf: statusOf, latestEnd: latestEnd, classLine: classLine,
    sortClasses: sortClasses, resultDisabledReason: resultDisabledReason, counts: counts, filterSort: filterSort,
    classOptions: classOptions, byCreated: byCreated, esc: esc
  };
}());
