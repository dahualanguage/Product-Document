/* v26 學生端 · FollowPatternPractice 共用畫法（sentence-building.html／sentence-response.html）
   照 dahua-dash origin/develop @ 81f9ceff（2026-11-23 fetch）follow-pattern/ 的元件拆：
     practiceHeader＝vocabulary/practice-header.js ＋ shared/practice-progress-bar.js
     settingsPanel＝vocabulary/settings-panel.js · intro＝intro-screen.js · card＝question-card.js
     recordButton＝components/record-button/record-button.js（targetLanguage 有給 → 沒有 ScoringTip、沒有慶祝動畫）
     audioPlayer＝content/audio-player.js · scoringModal＝qa/components/QAScoringModal.js
     v2Panel＝components/pronunciation-v2-feedback/v2-feedback-panel.js（hideActions）
     completion＝completion-dialog.js ＋ shared/completion-card.js ＋ shared/performance-list.js
   假資料：課文「我的一天」（v17 mock）。chunk＝[字, 拼音, 教學點 highlight] */
(function () {
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const COLOR = '#14B8A6';

  /* ---------- 假資料 ---------- */
  const MOCK = {
    GUIDED_RESPONSE: {
      name: '我的一天 · Sentence Response',
      chip: 'Sentence Response',
      questions: [
        { q: [['你', 'nǐ'], ['每天', 'měi tiān'], ['几点', 'jǐ diǎn'], ['起床', 'qǐ chuáng'], ['？', '']], qt: 'What time do you get up every day?',
          pat: [['我', 'wǒ'], ['每天', 'měi tiān', 1], ['……', ''], ['起床', 'qǐ chuáng', 1], ['。', '']], pt: 'I get up at … every day.',
          sa: [['我', 'wǒ'], ['每天', 'měi tiān', 1], ['七点', 'qī diǎn'], ['起床', 'qǐ chuáng', 1], ['。', '']], st: 'I get up at seven every day.' },
        { q: [['起床', 'qǐ chuáng'], ['以后', 'yǐ hòu'], ['，', ''], ['你', 'nǐ'], ['先', 'xiān'], ['做', 'zuò'], ['什么', 'shén me'], ['？', '']], qt: 'After you get up, what do you do first?',
          pat: [['我', 'wǒ'], ['先', 'xiān', 1], ['……', ''], ['，', ''], ['然后', 'rán hòu', 1], ['……', ''], ['。', '']], pt: 'First I …, then I ….',
          sa: [['我', 'wǒ'], ['先', 'xiān', 1], ['刷牙', 'shuā yá'], ['、', ''], ['洗脸', 'xǐ liǎn'], ['，', ''], ['然后', 'rán hòu', 1], ['吃', 'chī'], ['早饭', 'zǎo fàn'], ['。', '']], st: 'First I brush my teeth and wash my face, then I eat breakfast.',
          said: '我先刷牙，后来吃早饭。',
          corr: [['我', 'wǒ'], ['先', 'xiān'], ['刷牙', 'shuā yá'], ['，', ''], ['然后', 'rán hòu'], ['吃', 'chī'], ['早饭', 'zǎo fàn'], ['。', '']] },
        { q: [['你', 'nǐ'], ['怎么', 'zěn me'], ['去', 'qù'], ['学校', 'xué xiào'], ['？', '']], qt: 'How do you get to school?',
          pat: [['我', 'wǒ'], ['……', ''], ['去', 'qù', 1], ['学校', 'xué xiào'], ['。', '']], pt: 'I go to school by ….',
          sa: [['我', 'wǒ'], ['骑', 'qí'], ['自行车', 'zì xíng chē'], ['去', 'qù', 1], ['学校', 'xué xiào'], ['。', '']], st: 'I ride a bike to school.' },
        { q: [['你', 'nǐ'], ['最', 'zuì'], ['喜欢', 'xǐ huan'], ['什么', 'shén me'], ['课', 'kè'], ['？', ''], ['为什么', 'wèi shén me'], ['？', '']], qt: 'Which class do you like best? Why?',
          pat: [['我', 'wǒ'], ['最', 'zuì', 1], ['喜欢', 'xǐ huan', 1], ['……', ''], ['，', ''], ['因为', 'yīn wèi', 1], ['……', ''], ['。', '']], pt: 'I like … best, because ….',
          sa: [['我', 'wǒ'], ['最', 'zuì', 1], ['喜欢', 'xǐ huan', 1], ['中文课', 'zhōng wén kè'], ['，', ''], ['因为', 'yīn wèi', 1], ['老师', 'lǎo shī'], ['说话', 'shuō huà'], ['很', 'hěn'], ['有意思', 'yǒu yì si'], ['。', '']], st: 'I like Chinese class best, because the teacher is very interesting.' },
        { q: [['放学', 'fàng xué'], ['以后', 'yǐ hòu'], ['你', 'nǐ'], ['做', 'zuò'], ['什么', 'shén me'], ['？', '']], qt: 'What do you do after school?',
          pat: [['放学', 'fàng xué'], ['以后', 'yǐ hòu'], ['，', ''], ['我', 'wǒ'], ['和', 'hé', 1], ['……', ''], ['一起', 'yì qǐ', 1], ['……', ''], ['。', '']], pt: 'After school, I … together with ….',
          sa: [['放学', 'fàng xué'], ['以后', 'yǐ hòu'], ['，', ''], ['我', 'wǒ'], ['和', 'hé', 1], ['同学', 'tóng xué'], ['一起', 'yì qǐ', 1], ['打篮球', 'dǎ lán qiú'], ['。', '']], st: 'After school, I play basketball with my classmates.' },
      ],
      crit: ['PATTERN', 'CONTENT', 'GRAMMAR'],
    },
    SENTENCE_BUILDING: {
      name: '我的一天 · Sentence Building',
      chip: 'Sentence Building',
      questions: [
        { q: [['起床', 'qǐ chuáng'], ['以后', 'yǐ hòu'], ['，', ''], ['你', 'nǐ'], ['做', 'zuò'], ['什么', 'shén me'], ['？', '']], qt: 'What do you do after you get up?',
          sa: [['我', 'wǒ'], ['先', 'xiān', 1], ['刷牙', 'shuā yá'], ['，', ''], ['然后', 'rán hòu', 1], ['吃', 'chī'], ['早饭', 'zǎo fàn'], ['。', '']], st: 'First I brush my teeth, then I eat breakfast.' },
        { q: [['你', 'nǐ'], ['家', 'jiā'], ['离', 'lí'], ['学校', 'xué xiào'], ['远', 'yuǎn'], ['吗', 'ma'], ['？', '']], qt: 'Is your home far from school?',
          sa: [['我家', 'wǒ jiā'], ['离', 'lí', 1], ['学校', 'xué xiào'], ['不远', 'bù yuǎn'], ['，', ''], ['骑车', 'qí chē'], ['十五分钟', 'shí wǔ fēn zhōng'], ['就', 'jiù'], ['到了', 'dào le'], ['。', '']], st: 'My home is not far from school; it takes fifteen minutes by bike.',
          said: '我家学校不远。',
          corr: [['我家', 'wǒ jiā'], ['离', 'lí'], ['学校', 'xué xiào'], ['不远', 'bù yuǎn'], ['。', '']] },
        { q: [['你', 'nǐ'], ['为什么', 'wèi shén me'], ['喜欢', 'xǐ huan'], ['中文课', 'zhōng wén kè'], ['？', '']], qt: 'Why do you like Chinese class?',
          sa: [['我', 'wǒ'], ['喜欢', 'xǐ huan'], ['中文课', 'zhōng wén kè'], ['，', ''], ['因为', 'yīn wèi', 1], ['老师', 'lǎo shī'], ['说话', 'shuō huà'], ['很', 'hěn'], ['有意思', 'yǒu yì si'], ['。', '']], st: 'I like Chinese class because the teacher is very interesting.' },
        { q: [['放学', 'fàng xué'], ['以后', 'yǐ hòu'], ['，', ''], ['你', 'nǐ'], ['常常', 'cháng cháng'], ['做', 'zuò'], ['什么', 'shén me'], ['？', '']], qt: 'What do you often do after school?',
          sa: [['我', 'wǒ'], ['常常', 'cháng cháng'], ['和', 'hé', 1], ['同学', 'tóng xué'], ['一起', 'yì qǐ', 1], ['打篮球', 'dǎ lán qiú'], ['。', '']], st: 'I often play basketball with my classmates.' },
        { q: [['做完', 'zuò wán'], ['作业', 'zuò yè'], ['，', ''], ['你', 'nǐ'], ['做', 'zuò'], ['什么', 'shén me'], ['？', '']], qt: 'What do you do after finishing your homework?',
          sa: [['我', 'wǒ'], ['看', 'kàn'], ['一会儿', 'yí huì er'], ['电视', 'diàn shì'], ['，', ''], ['或者', 'huò zhě', 1], ['给', 'gěi'], ['朋友', 'péng you'], ['打电话', 'dǎ diàn huà'], ['。', '']], st: 'I watch TV for a while, or call a friend.' },
      ],
      crit: ['TEACHING_POINT', 'CONTENT', 'GRAMMAR'],
    },
  };
  const MAX_ATTEMPTS = 3;
  const textOf = (chunks) => chunks.map((c) => c[0]).join('');

  /* ---------- 小元件 ---------- */
  /* 標點黏在前一塊（假資料寫法；產品的 chunk 由後端切） */
  const glue = (chunks) => chunks.reduce((out, c) => { if (!c[1] && /^[，。？！、]$/.test(c[0]) && out.length && !out[out.length - 1][2]) out[out.length - 1] = [out[out.length - 1][0] + c[0], out[out.length - 1][1], out[out.length - 1][2]]; else out.push(c); return out; }, []);
  const chunksHtml = (chunks, showPy = true) => `<div class="chunks">${glue(chunks).map(([t, p, hl]) =>
    `<span class="chk ${hl ? 'hl' : ''}">${showPy && p ? `<span class="py">${esc(p)}</span>` : ''}<span class="tx">${esc(t)}</span></span>`).join('')}</div>`;

  let starSeq = 0;
  const STAR_PATH = 'M12 2.5c.4 0 .8.2 1 .6l2.4 5.1 5.4.8c.5.1.9.4 1 .9.2.5 0 1-.3 1.3l-4 4 1 5.5c.1.5-.1 1-.5 1.2-.4.3-.9.3-1.3.1L12 19.5l-4.7 2.5c-.4.2-.9.2-1.3-.1-.4-.3-.6-.7-.5-1.2l1-5.5-4-4c-.3-.3-.5-.8-.3-1.3.1-.5.5-.8 1-.9l5.4-.8 2.4-5.1c.2-.4.6-.6 1-.6z';
  const star = (kind, size) => { const id = `s${starSeq++}`;
    const defs = kind === 'full' ? `<linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFD54F"/><stop offset="50%" stop-color="#FFC107"/><stop offset="100%" stop-color="#FFA000"/></linearGradient>`
      : kind === 'half' ? `<linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="50%" stop-color="#FFC107"/><stop offset="50%" stop-color="#E0E0E0"/></linearGradient>`
      : `<linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E8E8E8"/><stop offset="100%" stop-color="#D0D0D0"/></linearGradient>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><defs>${defs}</defs><path d="${STAR_PATH}" fill="url(#${id})"/></svg>`; };
  /* StarRating：spacing 0.5 → 4px */
  const stars = (rating, size, gap = 4) => `<span class="stars" style="gap:${gap}px">${[1, 2, 3, 4, 5].map((v) =>
    star(rating >= v ? 'full' : rating >= v - 0.5 ? 'half' : 'empty', size)).join('')}</span>`;

  const practiceHeader = (M, i, n) => `<div class="ph-top">
      <div class="ph-mid"><span class="tchip2">${esc(M.chip)}</span><span class="ph-name">${esc(M.name)}</span></div>
      <div class="ph-av"><span>L</span></div></div>
    <div class="pbar"><div class="bar"><i style="width:${n ? ((i + 1) / n) * 100 : 0}%"></i></div><span class="cnt"><b>${i + 1}</b> / <em>${n}</em></span></div>`;

  const settingsPanel = (S) => `<div class="sp">
      <div class="sp-card"><button class="sp-gear" data-act="settings" aria-label="Settings"><span class="mi">settings</span></button></div>
      ${S.settings ? `<div class="sp-card sp-pop">
        <div class="sp-hd"><b>Settings</b><button data-act="settings" aria-label="Close"><span class="mi">close</span></button></div>
        <div class="sp-row">Pinyin<span class="msw ${S.py ? 'on' : ''}" data-act="py" role="switch" aria-checked="${S.py}" tabindex="0"></span></div>
        <div class="sp-row">Translation<span class="msw ${S.tr ? 'on' : ''}" data-act="tr" role="switch" aria-checked="${S.tr}" tabindex="0"></span></div>
        <div class="sp-row">Speed<span class="msel">Normal<span class="mi">expand_more</span></span></div>
      </div>` : ''}</div>`;

  const intro = (M, sub) => {
    const n = M.questions.length;
    const subtitle = sub === 'SENTENCE_BUILDING' ? 'Listen, then build a sentence of your own' : 'Listen, then answer using the pattern';
    return `<div class="intro"><div class="intro-card">
      <div class="nm">${esc(M.name)}</div>
      <div class="tt">Sentence Patterns</div>
      <div class="st">${subtitle}</div>
      <div class="intro-stats">
        <div class="istat"><div class="r"><span class="ic"><span class="mi">quiz</span></span><b>${n}</b></div><small>QUESTIONS</small></div>
        <div class="istat"><div class="r"><span class="ic"><span class="mi">schedule</span></span><b>~${Math.max(3, Math.ceil(n * 0.8))}</b></div><small>MIN</small></div>
      </div>
      <button class="startbtn" data-act="start">Start Practice<span class="mi">arrow_forward</span></button>
    </div></div>`;
  };

  const LEFT_BARS = [2, 3, 2, 4, 3, 4, 2, 5, 3, 2, 4, 3, 2, 4, 3];
  const RIGHT_BARS = [3, 4, 2, 4, 3, 2, 5, 3, 4, 2, 3, 4, 2, 3, 2];
  const bars = (hs, on, grey) => hs.map((h, i) => `<span class="wb ${grey ? 'g' : ''} ${on ? 'on' : ''}" style="height:${h * 3}px; --d:${0.5 + (i % 5) * 0.12}s; --s:${1.1 + (i % 4) * 0.25}"></span>`).join('');

  /* RecordButton：rec＝idle | connecting | on | uploading | scoring */
  const SCORING_STEPS = ['Analyzing your pronunciation...', 'Checking tone accuracy...', 'Calculating your score...', 'Almost done!'];
  const recordButton = (rec, off = false) => {
    const proc = rec === 'uploading' || rec === 'scoring';
    const inner = proc ? `<span class="pwave">${[16, 24, 32, 20].map((h, k) => `<i style="height:${h}px; animation-delay:${k * 0.1}s"></i>`).join('')}</span>`
      : rec === 'connecting' ? '' : '<span class="mi">mic</span>';
    const status = rec === 'idle' ? '<span class="rb-st">Tap to start recording</span>'
      : rec === 'connecting' ? '<span class="rb-st">Preparing...</span>'
      : rec === 'on' ? '<span class="rb-st">00:04</span>'
      : rec === 'uploading' ? '<span class="rb-st">Uploading...</span>'
      : `<span class="rb-st">${SCORING_STEPS[0]}</span>`;
    return `<div class="rb"><div class="rb-c">
        ${rec === 'connecting' ? '<span class="cdown">2</span>' : ''}
        ${rec === 'on' ? '<span class="ring1"></span><span class="ring2"></span>' : ''}
        ${proc ? '<span class="pring0"></span><span class="pring1"></span>' : ''}
        <button class="rb-btn ${rec === 'on' ? 'rec' : ''} ${proc ? 'proc' : ''}" data-act="rec" aria-label="${rec === 'on' ? 'Stop recording' : 'Record'}" ${proc || rec === 'connecting' || off ? 'disabled' : ''}>${inner}</button>
      </div><div>${status}</div></div>`;
  };
  const recorderRow = (rec, off = false) => `<div class="recrow">${bars(LEFT_BARS, rec === 'on')}<div class="bounce ${rec === 'on' ? '' : 'go'}">${recordButton(rec, off)}</div>${bars(RIGHT_BARS, rec === 'on')}</div>`;

  const audioPlayer = (loading, submitAct) => `<div class="ap">
      <div class="recrow">${bars(LEFT_BARS, false, true)}<div class="bounce go"><button class="ap-btn" aria-label="Play your recording"><span class="mi">play_arrow</span></button></div>${bars(RIGHT_BARS, false, true)}</div>
      <span class="cap">Tap to play your recording</span>
      <div class="ap-acts">
        <button class="pill retry" data-act="retry" ${loading ? 'disabled' : ''}><span class="mi">refresh</span>Retry</button>
        <button class="pill submit" data-act="${submitAct}" ${loading ? 'disabled' : ''}>${loading ? '<span class="spin"></span>Submitting...' : 'Submit'}</button>
      </div></div>`;

  const scoringModal = () => `<div class="modal"><div class="qam">
      <div class="mas"><img src="../../assets/game/v2/moscot/6.webp" alt="mascot"><div class="dyk">Did you know?</div></div>
      <div class="tip"><span class="em">🌏</span><p>Chinese is spoken by over 1 billion people worldwide.</p></div>
      <div class="steps">
        <div class="stp on"><span class="c"><span class="mi">mic</span></span><small>Analyzing</small></div><span class="ln"></span>
        <div class="stp"><span class="c"><span class="mi">equalizer</span></span><small>Scoring</small></div><span class="ln"></span>
        <div class="stp"><span class="c"><span class="mi">check_circle</span></span><small>Finalizing</small></div>
      </div>
      <div class="bot"><span class="spin"></span>Scoring pronunciation...</div>
    </div></div>`;

  const CRIT_PASS = { PATTERN: 'Great pattern usage!', TEACHING_POINT: 'Teaching point nailed!', CONTENT: 'Content clear and complete!', GRAMMAR: 'Grammar on point!' };
  const CRIT_FAIL = { PATTERN: 'Pattern needs work', TEACHING_POINT: 'Missing teaching point', CONTENT: 'Content not accurate', GRAMMAR: 'Grammar needs fixing' };
  const critRow = ([c, status, reason], k) => {
    const ok = status === 'PASS';
    const color = ok ? '#16A34A' : '#D97706';
    return `<div class="crow" style="animation-delay:${(k + 1) * 0.4 - 0.3}s"><span class="mi" style="color:${color}">${ok ? 'check_circle' : 'info'}</span>
      <div><b style="color:${color}">${ok ? CRIT_PASS[c] : CRIT_FAIL[c]}</b>${reason ? `<small>${esc(reason)}</small>` : ''}</div></div>`;
  };

  /* 假的 V2 評分：一詞一欄（perSyllable false） */
  const V2C = { green: '#22C55E', yellow: '#F59E0B', red: '#EF4444' };
  const V2I = { green: 'check', yellow: 'priority_high', red: 'close' };
  const v2Panel = (chunks, showPy) => {
    const words = chunks.filter((c) => c[1]);
    const colors = words.map((_, k) => (k === 2 ? 'yellow' : 'green'));
    const yellow = colors.filter((c) => c === 'yellow').length;
    const pts = words.map((_, k) => { const x = 40 + (k + 0.5) * ((1000 - 60) / words.length); return [x, 70 + 30 * Math.sin(k * 1.3)]; });
    const path = (off, amp) => pts.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(0)},${(y + off + amp * Math.cos(k)).toFixed(0)}`).join(' ');
    return `<div class="v2">
      <div class="v2-hd"><div class="l"><span class="res2 ok">Good job!</span>
        ${yellow ? `<span class="v2-part"><span class="v2dot" style="background:#F59E0B"><span class="mi">priority_high</span></span><span><b style="color:#F59E0B">${yellow}</b> word${yellow > 1 ? 's' : ''} to review</span></span>` : ''}</div>
        <div class="v2-ov"><b>84</b><small>/ 100</small></div></div>
      <div class="v2-ch"><div class="v2-box">
        <div class="v2-cols">${words.map(([t, p], k) => `<div class="v2-col">${showPy ? `<span class="py">${esc(p)}</span>` : ''}<span class="zh" style="color:${V2C[colors[k]]}">${esc(t)}</span><div class="dt"><span class="v2dot s" style="background:${V2C[colors[k]]}"><span class="mi">${V2I[colors[k]]}</span></span></div></div>`).join('')}</div>
        <svg class="v2-chart" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
          ${[20, 55, 90, 125].map((y) => `<line x1="40" x2="980" y1="${y}" y2="${y}" stroke="#E5E7EB" stroke-dasharray="3 3"/>`).join('')}
          ${words.slice(1).map((_, k) => { const x = 40 + (k + 1) * ((1000 - 60) / words.length); return `<line x1="${x}" x2="${x}" y1="5" y2="150" stroke="#9ca3af" stroke-dasharray="6 4"/>`; }).join('')}
          <path d="${path(0, 0)}" fill="none" stroke="#9ca3af" stroke-width="2.5" stroke-dasharray="6 3" vector-effect="non-scaling-stroke"/>
          <path d="${path(6, 8)}" fill="none" stroke="#6b7280" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
          <text x="12" y="80" font-size="11" fill="#637381" transform="rotate(-90 12 80)">semitone</text>
        </svg>
        <div class="v2-leg"><span><span class="mi">north_west</span><b style="font-weight:600">Tap a word for details.</b></span><span><i style="height:3px;background:#6b7280;border-radius:4px"></i>Your recording</span><span><i style="border-top:3px dashed #9ca3af"></i>Model pronunciation</span></div>
      </div></div></div>`;
  };

  /* ---------- 題卡 ----------
     S.r：null（還沒答）| fail（第 1 次沒過，有 AI 改句）| fail2（第 2 次沒過，伺服器給了建議答案、沒改句）| pass | out（次數用完 → 跟讀）
     S.rec：idle | connecting | on | done | scoring（答題那支錄音）
     S.rep：idle | on | done | scoring | scored | unscored（跟讀那支錄音） */
  const card = (M, sub, S) => {
    const guided = sub !== 'SENTENCE_BUILDING';
    const Q = M.questions[S.i];
    const last = S.i === M.questions.length - 1;
    const r = S.r;
    const used = { fail: 1, fail2: 2, pass: 1, out: 3 }[r] ?? 0;
    const resolved = r === 'pass' || r === 'out';
    const needsRepeat = r === 'out';
    const showResult = !!r && !(S.retrying && !resolved);
    const passed = r === 'pass';
    const corr = r === 'fail' || r === 'out' ? (Q.corr || Q.sa) : null;   // AI 改句（out 時被 repeatTarget 取代）
    const said = r === 'pass' ? textOf(Q.sa) : (Q.said || '我每天早上起床。');
    const crit = M.crit.map((c, k) => {
      if (r === 'pass') return [c, 'PASS', ''];
      if (k === 0) return [c, 'FAIL', guided ? 'The answer does not follow the pattern yet.' : 'The teaching point was not used in your sentence.'];
      if (k === 1) return [c, 'PASS', ''];
      return [c, r === 'fail2' ? 'FAIL' : 'PASS', r === 'fail2' ? 'Check the word order.' : ''];
    });
    const feedback = guided ? 'Try to keep both parts of the pattern in your answer, and say a little more about your day.'
      : 'Use the teaching point in your sentence, and add one more detail about your day.';

    let body = '';
    if (!showResult) {
      const recording = S.rec === 'done' || S.rec === 'scoring';
      body = `<div class="recwrap">
        ${recording ? audioPlayer(S.rec === 'scoring', 'submit') : recorderRow(S.rec, S.stale)}
        ${S.err ? `<div class="errtx">${esc(S.err)}</div>` : ''}</div>`;
    } else {
      const repeatTarget = needsRepeat ? Q.corr ? { label: 'AI_CORRECTION', chunks: Q.corr } : { label: 'SUGGESTED_ANSWER', chunks: Q.sa, tr: Q.st } : null;
      const repScore = S.rep === 'scored';
      body = `<div class="res">
        <div class="rbox ${passed ? 'ok' : 'no'}">
          <div class="top"><span class="ttl"><span class="mi">${passed ? 'check_circle' : 'info'}</span>${passed ? 'Well done!' : 'Not quite yet.'}</span>${stars(passed ? 4.5 : r === 'fail2' ? 2 : 2.5, 18)}</div>
          <span class="said">You said:</span><div class="ans">${esc(said)}</div>
        </div>
        <div class="crit">${crit.map(critRow).join('')}</div>
        ${corr && !repeatTarget ? `<div class="corr"><span class="mi">record_voice_over</span><div class="bd"><span class="lb">Try saying it like this:</span>${chunksHtml(corr.map(([t, p]) => [t, p]), true)}</div>
          <button class="vbtn sm amber" aria-label="Play correction"><span class="mi">volume_up</span></button></div>` : ''}
        ${!passed ? `<div class="fbk">${esc(feedback)}</div>` : ''}
        ${r === 'fail2' ? `<div class="sbox"><div class="bd"><div class="lbr"><span class="mi">record_voice_over</span><span>Try saying it like this:</span></div>
          ${chunksHtml(Q.sa, S.py)}${S.tr ? `<span class="tr">${esc(Q.st)}</span>` : ''}</div>
          <button class="vbtn sm" aria-label="Play suggested answer"><span class="mi">volume_up</span></button></div>` : ''}
        ${repeatTarget ? `<div class="sbox"><div class="bd"><div class="lbr"><span class="mi">record_voice_over</span><span>Listen, then read this sentence aloud.</span></div>
          ${chunksHtml(repeatTarget.chunks, S.py)}${S.tr && repeatTarget.tr ? `<span class="tr">${esc(repeatTarget.tr)}</span>` : ''}</div>
          <button class="vbtn sm" aria-label="Play sentence"><span class="mi">volume_up</span></button></div>` : ''}
        ${needsRepeat && !repScore ? `<div class="repwrap">
          ${S.rep === 'unscored' ? `<div class="notice amber"><span class="mi">info</span>We didn't hear you clearly. This recording was not counted. Please try again.</div>` : ''}
          ${S.rep === 'done' ? audioPlayer(false, 'repsubmit') : recorderRow(S.rep === 'scoring' ? 'scoring' : S.rep === 'on' ? 'on' : 'idle')}</div>` : ''}
        ${needsRepeat && repScore ? v2Panel(repeatTarget.chunks, S.py) : ''}
        <div class="acts">
          ${!resolved ? `<button class="mbtn ol" data-act="again"><span class="mi">refresh</span>Try Again (${MAX_ATTEMPTS - used} left)</button>` : ''}
          ${needsRepeat && repScore ? `<button class="mbtn ol" data-act="redo"><span class="mi">refresh</span>Redo</button>` : ''}
          <button class="mbtn ct" data-act="next" ${!resolved || (needsRepeat && !repScore) ? 'disabled' : ''}>${last ? 'Finish' : 'Next'}<span class="mi">arrow_forward</span></button>
        </div></div>`;
    }

    return `<div class="qc"><div class="qc-c">
      <div class="qc-hd"><span class="ins">${guided ? 'Listen and answer using the pattern.' : 'Listen and build your own sentence.'}</span>
        <span class="att">Attempt <span class="g">${used}</span> / <span class="k">${MAX_ATTEMPTS}</span></span></div>
      ${S.stale ? '<div class="notice amber"><span class="mi">error_outline</span>Your teacher updated this practice. Please go back and start it again.</div>' : ''}
      <div class="qbox"><div class="l">
        ${S.audio ? '<span class="lis">Listen to the question</span>'
          : `${chunksHtml(Q.q, S.py)}${S.tr ? `<div class="tr">${esc(Q.qt)}</div>` : ''}`}
      </div><button class="vbtn" aria-label="Play question"><span class="mi">volume_up</span></button></div>
      ${guided ? `<div class="ref"><span class="lb">Use this pattern to answer:</span>${chunksHtml(Q.pat, S.py)}${S.tr ? `<span class="tr">${esc(Q.pt)}</span>` : ''}</div>` : ''}
      ${body}
    </div></div>`;
  };

  const practice = (M, sub, S) => `<div class="fp">
      ${practiceHeader(M, S.i, M.questions.length)}
      <div class="fp-body">${settingsPanel(S)}
        <div class="fp-scroll"><div class="fp-ct">${card(M, sub, S)}</div></div>
      </div>
      ${S.rec === 'scoring' && !S.r ? scoringModal() : ''}
    </div>`;

  /* CompletionDialog：rows＝completion.questions；answer（學生說的）或 suggestedAnswer */
  const CONFETTI = [{ top: 22, left: 36, color: '#60A5FA', rotate: -32, size: 10 }, { top: 32, right: 54, color: '#4ADE80', rotate: 24, size: 9 }, { top: 62, left: 54, color: '#34D399', rotate: 10, size: 11 }, { top: 78, right: 26, color: '#FACC15', rotate: 36, size: 8 }, { top: 96, right: 66, color: '#7DD3FC', rotate: -38, size: 10 }, { top: 18, left: 92, color: '#FCD34D', rotate: -40, size: 8 }];
  const completion = (M, S) => {
    const rowStars = [5, 3, 4, 2, 4.5];
    const rows = M.questions.map((q, k) => ({ q: textOf(q.q), a: k === 1 ? textOf(q.corr || q.sa) : textOf(q.sa), t: q.st, stars: rowStars[k], passed: rowStars[k] >= 3 }));
    const avg = rows.reduce((s, r) => s + r.stars, 0) / rows.length;
    const rounded = Math.round(avg * 2) / 2;
    const enc = rounded >= 4.5 ? 'Excellent work! Keep it up!' : rounded >= 3 ? 'Great progress! Keep practicing!' : 'Nice effort! One more round will help!';
    return `<div class="cshell"><div class="ccard">
      ${CONFETTI.map((p) => `<span class="conf" style="top:${p.top}px; ${p.left != null ? `left:${p.left}px` : `right:${p.right}px`}; width:${p.size}px; height:${p.size < 9 ? 12 : 10}px; border-radius:${p.size < 9 ? 999 : 2}px; background:${p.color}; transform:rotate(${p.rotate}deg)"></span>`).join('')}
      <div class="c-top">
        <div class="c-nm">${esc(M.name)}</div>
        <div class="c-done">Practice Complete!</div>
        <div class="avgc">${stars(rounded, 34, 6)}
          <h6>Average: <span>${avg.toFixed(1)}</span> / 5</h6>
          <div class="pass">Passed ${rows.filter((r) => r.passed).length} / ${rows.length}</div>
          <span class="enc2"><span class="mi">trending_up</span>${enc}</span></div>
        ${S.points ? `<div class="pts"><span class="mi">star</span>+${S.points} Stars earned</div>` : ''}
        <div class="perfh">Your Performance</div>
      </div>
      <div class="perf">${rows.map((r, k) => `<div class="prow"><span class="pbadge ${r.passed ? 'ok' : 'no'}">${k + 1}</span>
        <div class="mid"><span class="q">${esc(r.q)}</span><span class="a">${esc(r.a)}</span>${S.tr ? `<span class="t">${esc(r.t)}</span>` : ''}</div>${stars(r.stars, 16, 2.8)}</div>`).join('')}</div>
      <div class="c-bot"><button class="cbtn"><span class="mi">arrow_back</span>Back to Assignments</button></div>
    </div></div>`;
  };

  /* ---------- 頁面：狀態 ← 網址參數；點擊推進 ---------- */
  const mount = (sub) => {
    const M = MOCK[sub];
    const N = M.questions.length;
    const qs = new URLSearchParams(location.search);
    const S = {
      screen: qs.get('s') || 'intro',
      i: Math.min(N, Math.max(1, +qs.get('i') || 1)) - 1,
      rec: qs.get('rec') || 'idle',
      r: qs.get('r') || null,
      rep: qs.get('rep') || 'idle',
      retrying: qs.get('retry') === '1',
      settings: qs.get('settings') === '1',
      audio: qs.get('audio') === '1',
      stale: qs.get('stale') === '1',
      err: { short: 'That was very short. Hold the button while you answer.', mic: 'Microphone access denied. Please allow the microphone and try again.' }[qs.get('err')] || '',
      py: qs.get('py') !== '0',
      tr: qs.get('tr') !== '0',
      points: 10,
    };
    const area = document.getElementById('area');
    const render = () => {
      area.innerHTML = S.screen === 'intro' ? intro(M, sub) : S.screen === 'done' ? completion(M, S) : practice(M, sub, S);
    };
    const resetQ = () => { S.rec = 'idle'; S.r = null; S.rep = 'idle'; S.retrying = false; S.err = ''; };
    let timer = null;
    const later = (ms, fn) => { clearTimeout(timer); timer = setTimeout(() => { fn(); render(); }, ms); };
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-act]'); if (!t || t.disabled) return;
      const a = t.dataset.act;
      if (a === 'start') S.screen = 'q';
      if (a === 'settings') S.settings = !S.settings;
      if (a === 'py') S.py = !S.py;
      if (a === 'tr') S.tr = !S.tr;
      if (a === 'rec') {
        const inRepeat = S.r === 'out';
        if (inRepeat) { if (S.rep === 'on') S.rep = 'done'; else S.rep = 'on'; }
        else if (S.rec === 'on') S.rec = 'done';
        else { S.err = ''; S.rec = 'connecting'; later(1500, () => { S.rec = 'on'; }); }
      }
      if (a === 'retry') { if (S.r === 'out') S.rep = 'idle'; else S.rec = 'idle'; }
      if (a === 'submit') { S.rec = 'scoring'; const prev = S.r; later(2500, () => { S.retrying = false; S.rec = 'idle'; S.r = prev === null ? 'fail' : prev === 'fail' ? 'fail2' : 'out'; }); }
      if (a === 'repsubmit') { S.rep = 'scoring'; later(2500, () => { S.rep = 'scored'; }); }
      if (a === 'again') { S.retrying = true; S.rec = 'idle'; }
      if (a === 'redo') S.rep = 'idle';
      if (a === 'next') { if (S.i < N - 1) { S.i += 1; resetQ(); } else S.screen = 'done'; }
      render();
    });

    const P = sub === 'SENTENCE_BUILDING' ? 'sentence-building.html' : 'sentence-response.html';
    const links = [
      ['?s=intro', '開始'],
      ['?s=q&i=1', '題目'],
      ['?s=q&i=1&rec=connecting', '倒數'],
      ['?s=q&i=1&rec=on', '錄音中'],
      ['?s=q&i=1&rec=done', '錄完'],
      ['?s=q&i=1&rec=scoring', '評分中'],
      ['?s=q&i=2&r=fail', '沒過'],
      ['?s=q&i=2&r=fail&retry=1', '重錄'],
      ['?s=q&i=2&r=fail2', '沒過＋建議答案'],
      ['?s=q&i=1&r=pass', '過了'],
      ['?s=q&i=2&r=out', '跟讀'],
      ['?s=q&i=2&r=out&rep=done', '跟讀錄完'],
      ['?s=q&i=2&r=out&rep=scoring', '跟讀評分'],
      ['?s=q&i=2&r=out&rep=unscored', '跟讀沒算'],
      ['?s=q&i=2&r=out&rep=scored', '跟讀分數'],
      ['?s=q&i=5&r=pass', 'Finish'],
      ['?s=q&i=1&settings=1', 'Settings'],
      ['?s=q&i=1&audio=1', 'Audio Mode'],
      ['?s=q&i=1&err=short', '太短'],
      ['?s=q&i=1&stale=1', '改過題'],
      ['?s=done', '完成頁'],
    ];
    document.getElementById('devbar').innerHTML = links.map(([h, l]) => `<a href="${P}${h}" class="${location.search === h ? 'cur' : ''}">${l}</a>`).join(' · ');
    render();
  };

  window.FP = { mount, MOCK, COLOR };
})();
