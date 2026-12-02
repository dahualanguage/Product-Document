/* v26 Sentence Scramble／Sentence Cloze 學生端基準共用畫法（sentence-scramble.html、sentence-cloze.html）。
   兩頁產品上是同一個元件 SentenceScramblePractice（sentence-scramble/index.js），只差 practiceType；
   頁面先設 window.SCR_CFG = { type: 'SENTENCE_SCRAMBLE' | 'SENTENCE_CLOZE' }，再載入本檔。
   資料整理照 utils/scramble-tokens.js（toWordTokens／toScrambleSequence／toRenderUnits／sequenceToText／toAlignedUnits）
   與 utils/sentence-cloze.js（toClozeQuestion）；互動照 index.js 的 seedQuestion／handlePoolToSlot／handleSlotToPool／
   handleCheck／handleTryAgain／handleNext。 */
(function () {
  const M = window.SCR_MOCK;
  const TYPE = window.SCR_CFG.type;
  const isCloze = TYPE === 'SENTENCE_CLOZE';
  const LABEL = isCloze ? 'Sentence Cloze' : 'Sentence Scramble';
  const qs = new URLSearchParams(location.search);
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const isWord = (t) => typeof t === 'string' && /[\p{L}\p{N}]/u.test(t);

  /* ---------- 老師設定（網址參數模擬 practice.*Preference） ---------- */
  const choice = qs.get('choice') === '1';
  const PREF = {
    pinyin: choice ? 'STUDENT_CHOICE' : qs.get('py') === '0' ? 'NO_PINYIN' : 'PINYIN',
    translation: choice ? 'STUDENT_CHOICE' : qs.get('tr') === 'hide' ? 'HIDE' : 'SHOW',
    speed: choice ? 'STUDENT_CHOICE' : 'TEACHER_FIXED',
  };
  const maxParam = parseInt(qs.get('max'), 10);
  const attemptLimit = Number.isInteger(maxParam) ? Math.min(5, Math.max(1, maxParam)) : 3;   // resolveMaxAttempts：預設 3、1–5
  const hasAudio = qs.get('noaudio') !== '1';
  const pinyinConfigurable = PREF.pinyin === 'STUDENT_CHOICE';
  const translationConfigurable = PREF.translation === 'STUDENT_CHOICE';
  const speedConfigurable = hasAudio && PREF.speed === 'STUDENT_CHOICE';
  const settingsConfigurable = pinyinConfigurable || translationConfigurable || speedConfigurable;
  /* 查詞：dispatcher 的 WORD_LOOKUP_PRACTICE_TYPES 有 SENTENCE_SCRAMBLE、沒有 SENTENCE_CLOZE → Cloze 的 wordLookup 是 null */
  const wordLookup = !isCloze;

  /* ---------- 句子（照 index.js sentences useMemo） ---------- */
  const toRenderUnits = (sequence) => sequence.reduce((acc, seg) => {
    if (seg.type === 'word') { acc.units.push({ kind: 'slot', slotIndex: acc.slot, trailing: [] }); acc.slot += 1; return acc; }
    const last = acc.units[acc.units.length - 1];
    if (last && last.kind === 'slot') last.trailing.push(seg.text); else acc.units.push({ kind: 'punct', text: seg.text });
    return acc;
  }, { units: [], slot: 0 }).units;
  const sequenceToText = (sequence) => sequence.reduce((acc, seg) => (seg.type === 'punct' ? acc + seg.text : acc ? `${acc} ${seg.text}` : seg.text), '');

  const sentences = (isCloze ? M.cloze : M.scramble).map((a, idx) => {
    const sequence = a.sc.filter((t) => t.trim()).map((t) => ({ type: isWord(t) ? 'word' : 'punct', text: t }));
    const base = {
      idx,
      sc: a.sc,
      py: a.py,
      sequence,
      tokens: a.sc.filter(isWord),
      tokenPinyins: a.sc.flatMap((t, i) => (isWord(t) ? [a.py[i]] : [])),
      distractors: [],
      renderUnits: toRenderUnits(sequence),
      contentPinyin: a.sc.flatMap((t, i) => (isWord(t) && a.py[i] ? [a.py[i]] : [])).join(' '),
      contentTranslation: a.tr,
    };
    if (!isCloze) return base;
    /* toClozeQuestion：tokens＝挖掉的詞（照挖的順序）、distractors＝錯誤詞、renderUnits＝句子本身的詞＋每個空一格 */
    const blanks = a.cloze.blanks;
    const blocks = a.sc.flatMap((text, index) => (text.trim() ? [{ text, index, pinyin: a.py[index] || '', isWord: isWord(text), isBlank: blanks.includes(index) }] : []));
    const blankBlocks = blocks.filter((b) => b.isBlank);
    return {
      ...base,
      tokens: blankBlocks.map((b) => b.text),
      tokenPinyins: blankBlocks.map((b) => b.pinyin || undefined),
      distractors: a.cloze.distractors,
      renderUnits: blocks.map((b) => (b.isBlank ? { kind: 'slot', slotIndex: blankBlocks.indexOf(b), trailing: [] }
        : b.isWord ? { kind: 'word', text: b.text, pinyin: b.pinyin } : { kind: 'punct', text: b.text })),
    };
  });
  const N = sentences.length;

  /* helpers.js shuffle：亂數排、剛好沒變就轉一格。這裡用固定種子，網址狀態每次長一樣 */
  const shuffle = (arr, seed) => {
    if (arr.length < 2) return [...arr];
    let s = seed * 9301 + 49297;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const out = arr.map((value) => ({ value, sort: rnd() })).sort((a, b) => a.sort - b.sort).map((e) => e.value);
    return out.every((v, i) => v === arr[i]) ? [arr[arr.length - 1], ...arr.slice(0, -1)] : out;
  };
  const tilePinyin = (item) => item.pinyin ?? M.distractorPinyin[item.text] ?? '';

  /* ---------- 狀態 ---------- */
  const S = {
    screen: qs.get('screen') || (qs.get('i') ? 'q' : 'start'),
    i: Math.min(N, Math.max(1, +qs.get('i') || 1)) - 1,
    pool: [], slots: [], checked: false, isCorrect: false, locked: new Set(),
    attempts: {}, outcome: {},
    showPinyin: PREF.pinyin !== 'NO_PINYIN',
    trOn: true,
    settingsOpen: qs.get('settings') === '1',
    startErr: qs.get('err') === '1',
    submitErr: qs.get('submiterr') === '1',
    outdated: qs.get('outdated') === '1',
    shuffleRound: 0,
  };
  const cur = () => sentences[S.i];
  const showTranslation = () => (PREF.translation === 'STUDENT_CHOICE' ? S.trOn : PREF.translation !== 'HIDE');
  const attemptsUsed = () => S.attempts[S.i] ?? 0;
  const canRetry = () => S.checked && !S.isCorrect && attemptsUsed() < attemptLimit;
  const isLocked = () => S.checked && !canRetry();
  const allFilled = () => S.slots.length === cur().tokens.length && S.slots.every(Boolean);

  const seed = (idx) => {
    const s = sentences[idx];
    const tiles = [...s.tokens.map((text, i) => ({ id: `pool-${i}`, text, pinyin: s.tokenPinyins[i] })), ...s.distractors.map((text, i) => ({ id: `wrong-${i}`, text }))];
    S.pool = shuffle(tiles, idx + 1 + S.shuffleRound);
    S.slots = Array(s.tokens.length).fill(null);
    S.checked = false; S.isCorrect = false; S.locked = new Set();
  };
  const take = (id) => { const t = S.pool.find((p) => p.id === id); S.pool = S.pool.filter((p) => p.id !== id); return t; };
  const grade = () => S.slots.every((slot, k) => slot && slot.text === cur().tokens[k]);
  const check = () => {
    S.attempts[S.i] = attemptsUsed() + 1;
    S.isCorrect = grade(); S.checked = true;
    S.outcome[S.i] = { isCorrect: S.isCorrect, attemptsUsed: S.attempts[S.i] };
  };
  const tryAgain = () => {
    const t = cur().tokens, correct = new Set(), wrong = [];
    S.slots.forEach((slot, k) => { if (slot && slot.text === t[k]) correct.add(k); else if (slot) wrong.push(slot); });
    S.slots = S.slots.map((slot, k) => (correct.has(k) ? slot : null));
    S.shuffleRound += 1;
    S.pool = shuffle([...S.pool, ...wrong], S.i + 7 + S.shuffleRound);   // Cloze 的池子裡沒放的錯誤詞還在
    S.locked = correct; S.checked = false; S.isCorrect = false;
  };
  /* 排錯的一組：Scramble 前兩個對調；Cloze 第一個空放第一個錯誤詞 */
  const fillWrong = () => {
    const n = cur().tokens.length;
    if (isCloze) { S.slots = [take('wrong-0'), ...Array.from({ length: n - 1 }, (_, k) => take(`pool-${k + 1}`))]; return; }
    S.slots = [take('pool-1'), take('pool-0'), ...Array.from({ length: n - 2 }, (_, k) => take(`pool-${k + 2}`))];
  };
  const fillRight = () => { S.slots = cur().tokens.map((_, k) => take(`pool-${k}`)); };

  const applyUrlState = () => {
    seed(S.i);
    const st = qs.get('state');
    if (st === 'partial') { const k = isCloze ? 1 : 2; for (let j = 0; j < k; j += 1) S.slots[j] = take(`pool-${j}`); }
    if (st === 'filled') fillWrong();
    if (st === 'correct') { fillRight(); check(); }
    if (st === 'wrong' || st === 'retry') { fillWrong(); check(); if (st === 'retry' && canRetry()) tryAgain(); }
    if (st === 'last') { fillWrong(); S.attempts[S.i] = attemptLimit - 1; check(); }
  };

  /* ---------- 共用小元件 ---------- */
  const mi = (n, sz) => `<span class="mi"${sz ? ` style="font-size:${sz}px"` : ''}>${n}</span>`;
  const msw = (on, act, sm) => `<span class="msw ${sm ? 'sm' : ''} ${on ? 'on' : ''}" data-act="${act}" role="switch" aria-checked="${on}" tabindex="0"><i></i><b></b></span>`;
  let starUid = 0;
  const STAR = 'M12 2.5c.4 0 .8.2 1 .6l2.4 5.1 5.4.8c.5.1.9.4 1 .9.2.5 0 1-.3 1.3l-4 4 1 5.5c.1.5-.1 1-.5 1.2-.4.3-.9.3-1.3.1L12 19.5l-4.7 2.5c-.4.2-.9.2-1.3-.1-.4-.3-.6-.7-.5-1.2l1-5.5-4-4c-.3-.3-.5-.8-.3-1.3.1-.5.5-.8 1-.9l5.4-.8 2.4-5.1c.2-.4.6-.6 1-.6z';
  const star = (kind, size) => {
    const u = `s${(starUid += 1)}`;
    const grad = kind === 'full' ? `<linearGradient id="${u}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFD54F"/><stop offset="50%" stop-color="#FFC107"/><stop offset="100%" stop-color="#FFA000"/></linearGradient>`
      : kind === 'half' ? `<linearGradient id="${u}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="50%" stop-color="#FFC107"/><stop offset="50%" stop-color="#E0E0E0"/></linearGradient>`
        : `<linearGradient id="${u}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E8E8E8"/><stop offset="100%" stop-color="#D0D0D0"/></linearGradient>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><defs>${grad}</defs><path d="${STAR}" fill="url(#${u})"/></svg>`;
  };
  const stars = (rating, size, gap) => `<div class="stars" style="gap:${gap}px">${[1, 2, 3, 4, 5].map((v) => star(rating >= v ? 'full' : rating >= v - 0.5 ? 'half' : 'empty', size)).join('')}</div>`;

  /* ---------- PracticeHeader ＋ 進度列 ---------- */
  const header = () => `<div class="ph"><div class="ph-mid"><span class="tchip">${LABEL}</span><span class="ph-name">${esc(M.name)}</span></div><span class="grow"></span><div class="av">L</div></div>
    <div class="pb"><div class="bar"><i style="width:${((S.i + 1) / N) * 100}%"></i></div><span class="cnt"><b>${S.i + 1}</b> / <em>${N}</em></span></div>`;

  const settingsPanel = () => !settingsConfigurable ? '' : `<div class="setp">
    <button class="gear" data-act="gear" aria-label="Settings">${mi('settings')}</button>
    ${!S.settingsOpen ? '' : `<div class="setcard">
      <div class="hd"><b>Settings</b><button data-act="gear" aria-label="Close">${mi('close')}</button></div>
      ${pinyinConfigurable ? `<div class="setrow"><span>Pinyin</span>${msw(S.showPinyin, 'py', true)}</div>` : ''}
      ${translationConfigurable ? `<div class="setrow"><span>Translation</span>${msw(S.trOn, 'tr', true)}</div>` : ''}
      ${speedConfigurable ? `<div class="setrow"><span>Speed</span><span class="sel">Normal${mi('arrow_drop_down')}</span></div>` : ''}
    </div>`}
  </div>`;

  /* renderResolvedSentence：每詞拼音一律顯示（不看 Pinyin 開關）；Scramble 的詞可點查詞（ChineseWord），Cloze 不行 */
  const resolved = () => {
    const s = cur();
    const units = s.sc.map((t, i) => ({ t, p: s.py[i] || '' })).filter(({ t }) => t.trim());
    return `<div class="res">${units.map(({ t, p }) => (isWord(t)
      ? `<div class="rw ${wordLookup ? 'tap' : ''}" ${wordLookup ? 'role="button" tabindex="0"' : ''}><small>${esc(isWord(p) ? p : '') || ' '}</small><span>${esc(t)}</span></div>`
      : `<span class="rp">${esc(t)}</span>`)).join('')}</div>`;
  };

  const zone = () => {
    const s = cur();
    const cls = !S.checked ? '' : S.isCorrect ? 'ok' : 'bad';
    const units = s.renderUnits.map((u) => {
      if (u.kind === 'word') return `<div class="zw">${S.showPinyin && u.pinyin ? `<small>${esc(u.pinyin)}</small>` : ''}<span>${esc(u.text)}</span></div>`;
      if (u.kind === 'punct') return `<span class="zp">${esc(u.text)}</span>`;
      const k = u.slotIndex, item = S.slots[k];
      const wrong = S.checked && !S.isCorrect && item && item.text !== s.tokens[k];
      const right = !S.isCorrect && ((S.checked && item && item.text === s.tokens[k]) || S.locked.has(k));
      const c = item ? `f ${right ? 'right' : wrong ? 'wrong' : ''} ${S.checked || S.locked.has(k) ? 'lock' : ''}` : '';
      const inner = item ? `${S.showPinyin ? `<small>${esc(tilePinyin(item))}</small>` : ''}<span>${esc(item.text)}</span>` : '<span class="nb">&nbsp;</span>';
      return `<div class="slotw"><div class="slot ${c}" data-act="slot" data-k="${k}">${inner}</div>${u.trailing.map((p) => `<span class="zp">${esc(p)}</span>`).join('')}</div>`;
    }).join('');
    return `<div class="zone ${cls}"><div class="zrow">${units}</div></div>`;
  };

  const feedback = () => {
    const left = attemptLimit - attemptsUsed();
    let h = '';
    if (S.checked && S.isCorrect) h += `<div class="fb ok"><div class="hd">${mi('check_circle')}<b>Correct!</b></div>${wordLookup ? resolved() : ''}</div>`;
    if (canRetry()) h += `<div class="fb warn"><div class="hd">${mi('refresh')}<b>Not quite right. ${left} ${left === 1 ? 'try' : 'tries'} left.</b></div></div>`;
    if (isLocked() && !S.isCorrect) {
      h += `<div class="fb err"><div class="hd">${mi('cancel')}<b>Not quite right. The correct order is shown below.</b></div>${resolved()}${cur().contentTranslation && !showTranslation() ? `<span class="cap">${esc(cur().contentTranslation)}</span>` : ''}</div>`;
    }
    return h;
  };

  const pool = () => (S.checked || !S.pool.length ? '' : `<div class="pool"><div class="prow">${S.pool.map((t) => `<div class="tile" data-act="tile" data-id="${t.id}" role="button" tabindex="0">${S.showPinyin ? `<small>${esc(tilePinyin(t))}</small>` : ''}<span>${esc(t.text)}</span></div>`).join('')}</div></div>`);

  const primaryLabel = () => (S.i < N - 1 ? 'Next' : S.submitErr ? 'Retry Submit' : 'Finish');

  const question = () => {
    const s = cur();
    return `<div class="sp">${header()}
      <div class="body">${settingsPanel()}
        <div class="scroll"><div class="ctn">
          <div class="card"><div class="card-c">
            <div class="inst"><p>${isCloze ? 'Pick the word that completes the sentence.' : 'Rearrange the words to form the correct sentence.'}</p>
              ${attemptLimit > 1 ? `<span class="att">Attempt <span class="u">${attemptsUsed()}</span> / <span class="l">${attemptLimit}</span></span>` : ''}</div>
            <button class="listen" data-act="listen" ${hasAudio ? '' : 'disabled'}>${mi('volume_up')}Listen to sentence</button>
            ${showTranslation() && s.contentTranslation ? `<p class="trans">${esc(s.contentTranslation)}</p>` : ''}
            ${zone()}
            ${feedback()}
            ${pool()}
          </div></div>
          <div class="btns"><div>${S.submitErr ? '<span class="serr">Could not submit your answers. Please try again.</span>' : ''}</div>
            ${!S.checked ? `<button class="btn chk" data-act="check" ${allFilled() ? '' : 'disabled'}>Check</button>` : ''}
            ${canRetry() ? `<button class="btn again" data-act="again">${mi('refresh')}Try Again</button>` : ''}
            ${isLocked() ? `<button class="btn nx" data-act="next">${primaryLabel()}${mi('arrow_forward')}</button>` : ''}
          </div>
        </div></div>
      </div>
      ${S.outdated ? `<div class="dlg-bg"><div class="dlg"><h2>Practice updated</h2><p>Your teacher updated this practice. Please start again from the latest version.</p><div class="act"><button class="btn nx">Restart</button></div></div></div>` : ''}
    </div>`;
  };

  const start = () => `<div class="start"><div class="scard">
    <div class="nm">${esc(M.name)}</div>
    <div class="tt">${LABEL}</div>
    <div class="ds">${isCloze ? 'Listen, then pick the word that completes each sentence' : 'Listen, then rearrange the words'}</div>
    <div class="sbox"><div class="sstats">
      <div class="st"><div class="top"><span class="ic">${mi('quiz')}</span><span class="n">${N}</span></div><span class="k">SENTENCES</span></div>
      <div class="st"><div class="top"><span class="ic">${mi('schedule')}</span><span class="n">~${Math.max(2, Math.ceil(N * 0.5))}</span></div><span class="k">MIN</span></div>
    </div></div>
    ${pinyinConfigurable ? `<div class="sbox"><div class="pyrow"><div><b>Show Pinyin</b><small>Show Chinese pronunciation (Pinyin)</small></div>${msw(S.showPinyin, 'py')}</div></div>` : ''}
    ${S.startErr ? '<div class="serr2">Could not start the practice. Please check your connection and try again.</div>' : ''}
    <button class="sbtn" data-act="start">${S.startErr ? 'Try Again' : 'Start Practice'}${mi('arrow_forward')}</button>
  </div></div>`;

  /* ---------- 完成頁（completion-dialog.js） ---------- */
  const toStar = (r) => (!r.isCorrect ? 0 : Math.max(1, 5 - Math.max(0, (r.attemptsUsed || 1) - 1)));
  const encourage = (v) => (v >= 4.5 ? 'Excellent work! Keep it up!' : v >= 3 ? 'Great progress! Keep practicing!' : 'Nice effort! One more round will help!');
  const CONFETTI = [
    { top: 22, left: 36, color: '#60A5FA', rotate: -32, size: 10 }, { top: 32, right: 54, color: '#4ADE80', rotate: 24, size: 9 },
    { top: 62, left: 54, color: '#34D399', rotate: 10, size: 11 }, { top: 78, right: 26, color: '#FACC15', rotate: 36, size: 8 },
    { top: 96, right: 66, color: '#7DD3FC', rotate: -38, size: 10 }, { top: 18, left: 92, color: '#FCD34D', rotate: -40, size: 8 },
  ];
  /* 網址直接開完成頁時的預設成績：第 2 句三次都錯、第 4 句第二次才對 */
  const PRESET = [{ isCorrect: true, attemptsUsed: 1 }, { isCorrect: false, attemptsUsed: 3 }, { isCorrect: true, attemptsUsed: 1 }, { isCorrect: true, attemptsUsed: 2 }, { isCorrect: true, attemptsUsed: 1 }];
  const done = () => {
    const rows = sentences.map((s, k) => ({ content: sequenceToText(s.sequence), contentPinyin: s.contentPinyin, ...(S.outcome[k] || PRESET[k] || { isCorrect: false, attemptsUsed: 0 }) }));
    const correctCount = rows.filter((r) => r.isCorrect).length;
    const score = Math.round((correctCount / N) * 100);   // 分數由後端 submitSentenceScrambleAnswers 回；這裡假設＝答對比例
    const avg = rows.reduce((a, r) => a + toStar(r), 0) / rows.length;
    const rounded = Math.round(avg * 2) / 2;
    const points = +qs.get('points') || 0;
    const reopen = qs.get('reopen') === '1', submitted = qs.get('submitted') === '1';
    const fin = qs.get('fin');
    return `<div class="cwrap"><div class="cshell"><div class="ccard">
      ${CONFETTI.map((p) => `<i class="confetti" style="top:${p.top}px; ${p.left != null ? `left:${p.left}px` : `right:${p.right}px`}; width:${p.size}px; height:${p.size < 9 ? 12 : 10}px; border-radius:${p.size < 9 ? 999 : 2}px; background:${p.color}; transform:rotate(${p.rotate}deg)"></i>`).join('')}
      <div class="chead">
        <h3>${esc(M.name || 'Sentence Scramble')}</h3><h4>Practice Complete!</h4>
        <div class="avg">${stars(rounded, 34, 6)}
          <h6>Average: <em>${avg.toFixed(1)}</em> / 5</h6>
          <div class="sc"><span>Score ${score} / 100</span><span>Correct ${correctCount} / ${N}</span></div>
          <div class="enc">${mi('trending_up')}<b>${encourage(rounded)}</b></div>
        </div>
        ${points > 0 ? `<div class="pts">${mi('star')}<b>+${points} Stars earned</b></div>` : ''}
        ${fin ? `<div class="ferr"><b>Your score is saved, but we could not hand this in yet.</b>${fin === 'retry' && !reopen ? `<button>${mi('refresh')}Retry</button>` : ''}</div>` : ''}
        <div class="perfh">Your Performance</div>
      </div>
      <div class="plist">${rows.map((r, k) => `${k ? '<hr>' : ''}<div class="prow2"><span class="badge ${r.isCorrect ? 'ok' : 'no'}">${k + 1}</span>
        <div class="ptxt"><b>${esc(r.content)}</b>${S.showPinyin && r.contentPinyin ? `<small>${esc(r.contentPinyin)}</small>` : ''}</div>${stars(toStar(r), 16, 2.8)}</div>`).join('')}</div>
      <div class="cact">
        ${reopen ? (submitted ? `<div class="already">${mi('check_circle')}<b>Already Submitted</b></div>` : `<button class="s2t">${mi('send')}Submit to Teacher</button>`) : ''}
        <button class="back">${mi('arrow_back')}Back to Assignments</button>
      </div>
    </div></div></div>`;
  };

  const render = () => {
    const area = document.getElementById('area');
    if (S.screen === 'start') { area.innerHTML = start(); return; }
    if (S.screen === 'done') { area.innerHTML = done(); return; }
    area.innerHTML = question();
  };

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t || t.disabled) return;
    const a = t.dataset.act;
    if (a === 'start') { S.screen = 'q'; S.startErr = false; seed(S.i); }
    if (a === 'gear') S.settingsOpen = !S.settingsOpen;
    if (a === 'py') S.showPinyin = !S.showPinyin;
    if (a === 'tr') S.trOn = !S.trOn;
    if (a === 'tile' && !S.checked) {
      const first = S.slots.indexOf(null);
      if (first !== -1) S.slots[first] = take(t.dataset.id);
    }
    if (a === 'slot' && !S.checked) {
      const k = +t.dataset.k, item = S.slots[k];
      if (item && !S.locked.has(k)) { S.slots[k] = null; S.pool = [...S.pool, item]; }
    }
    if (a === 'check' && allFilled()) check();
    if (a === 'again' && canRetry()) tryAgain();
    if (a === 'next') {
      if (S.i < N - 1) { S.i += 1; seed(S.i); } else { S.screen = 'done'; }
    }
    render();
  });

  /* ---------- 底部說明條的狀態連結 ---------- */
  const fill = isCloze ? '填一半' : '排一半';
  const links = [
    ['?screen=start', '開始頁'], ['?screen=start&choice=1', '開始頁＋拼音開關'], ['?screen=start&err=1', '開始失敗'],
    ['?i=1', '未動'], ['?i=1&state=partial', fill], ['?i=1&state=filled', '填滿'],
    ['?i=1&state=correct', '答對'], ['?i=1&state=wrong', '答錯'], ['?i=1&state=retry', 'Try Again 後'], ['?i=1&state=last', '次數用完'],
    ['?i=1&state=wrong&max=1', '只給一次'], ['?i=1&py=0', '關拼音'], ['?i=1&tr=hide', '關翻譯'], ['?i=1&choice=1&settings=1', '設定面板'],
    ['?i=1&noaudio=1', '沒音檔'], ['?i=5&state=correct', 'Finish'], ['?i=5&state=correct&submiterr=1', '交卷失敗'], ['?i=2&state=filled&outdated=1', '練習已更新'],
    ['?screen=done', '完成頁'], ['?screen=done&points=10', '＋加星'], ['?screen=done&fin=retry', '交出失敗（可重試）'], ['?screen=done&fin=err', '交出失敗'],
    ['?screen=done&reopen=1', '重開結果'], ['?screen=done&reopen=1&submitted=1', '重開（已交）'],
  ];
  window.SCR_LINKS = links;
  document.getElementById('devbar').innerHTML = links.map(([h, l]) => `<a href="${h}" class="${location.search === h ? 'cur' : ''}">${l}</a>`).join(' · ');

  if (S.screen === 'q') applyUrlState();
  render();
})();
