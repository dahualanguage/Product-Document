# Content Mirroring：Whole passage mode（整篇朗讀）＋學生端新樣式 — Engineer Handoff

老師在 Content Mirroring 的 Settings 多一個選項 **Reading unit**：

- **Sentence**：一句一句練（現在的做法）
- **Whole passage**：學生整篇讀

選 Whole passage 時，學生的流程是：

1. 先聽整篇（學生可以選要不要聽）
2. 整篇唸一次
3. 每句一個分數，平均是總分
4. 哪句沒唸好，就單獨練那句

兩種模式的學生端都換成學生端新樣式（跟 Free response、Comprehension Quiz Timer 新版同一套）。

程式碼基準：`dahua-dash` `origin/develop` @ `1c1870bb`（老師端第一、二步），評分回饋照 @ `d85245c8`（2026-12-01）。

---

## 包裡有什麼

| 檔案 | 是什麼 |
|---|---|
| `teacher.html` | 老師端原型：Content → Edit Sentences → Settings 都能點 |
| `student-whole-passage.html` | 學生端 Whole passage 原型。從開始到交卷都能點，有聲音（瀏覽器朗讀）和真的錄音；評分是假的 |
| `student-sentence.html` | 學生端 Sentence 模式原型（流程照現在，換新樣式） |
| `mock.js`、`steps-content.js` | 原型用的假資料和老師端前兩步的畫面 |

## 名詞對照

| 這份文件的用詞 | 程式裡是什麼 | 意思 |
|---|---|---|
| Reading unit | 新的 Settings 欄位 | Sentence（一句一句）／Whole passage（整篇） |
| 聽整篇 | 新的；現在 `fullDialogueAudioRef` 沒有人在播 | 開始前把整篇播一次 |
| 提詞機 | 新的 | 錄音時，高亮照 Speed 一句一句自己往前走 |
| 句方塊 | 取代 `PracticeProgressBar` | 學生端頂列 1–N 的小方塊 |
| 單練 | 新的 | 結果頁按 Practice，只練那一句 |
| My last try | 新的 | 單練時放「整篇錄音裡這一句那段」 |
| V2 回饋 | `V2FeedbackPanel`、`StudentPitchChart`、`WordFeedback` | 結論、字數、分數、音高圖、詞卡 |
| 統一結果頁 | 取代 `PracticeListMirroringCompleteCard` | 九種練習共用的整頁結果 |
| 大面板 | 新的 | 學生端：頂列和內容合成的一張半透明白卡 |
| 提示 | 新的 | 學生端依狀態換顏色的一句話 |
| Attempt／Max tries | `DEFAULT_MAX_ATTEMPTS`、`resolveMaxAttempts` | 每句最多唸幾次 |

## 原型怎麼看

老師端：

| 要看什麼 | 網址 |
|---|---|
| 第二步 Edit Sentences | [`teacher.html?step=2`](teacher.html?step=2) |
| 第三步，Whole passage | [`teacher.html?step=3&unit=whole`](teacher.html?step=3&unit=whole) |
| 第三步，Audio only（Reading unit 變灰） | [`teacher.html?step=3&audio=1&unit=whole`](teacher.html?step=3&audio=1&unit=whole) |

學生端 Whole passage（網址加 `&tts=0` 就不出聲）：

| 要看什麼 | 網址 |
|---|---|
| 開始頁 | [`student-whole-passage.html?screen=start`](student-whole-passage.html?screen=start) |
| 先聽英文 | [`?screen=listen&tfirst=1&phase=meaning&t=14`](student-whole-passage.html?screen=listen&tfirst=1&phase=meaning&t=14) |
| 聽中文（停在第 3 句） | [`?screen=listen&t=20`](student-whole-passage.html?screen=listen&t=20) |
| 輪到你 | [`?screen=ready`](student-whole-passage.html?screen=ready) |
| 錄音中 | [`?screen=record&t=40`](student-whole-passage.html?screen=record&t=40) |
| 錄好了、評分中 | `?screen=recorded`、`?screen=scoring` |
| 結果頁 | [`?screen=result`](student-whole-passage.html?screen=result) |
| 結果頁，第 4 句展開 | [`?screen=result&open=4`](student-whole-passage.html?screen=result&open=4) |
| 單練第 4 句 | [`?screen=drill&s=4`](student-whole-passage.html?screen=drill&s=4) |
| 單練新分數 | [`?screen=drill&s=4&d=scored`](student-whole-passage.html?screen=drill&s=4&d=scored) |
| 已交 | [`?screen=done`](student-whole-passage.html?screen=done) |

學生端 Sentence：[`student-sentence.html?screen=practice&state=idle`](student-sentence.html?screen=practice&state=idle)，`state` 可以換成 `preparing`／`meaning`／`playing`／`recording`／`recorded`／`scoring`／`scored`（加 `&result=retry` 看 Try again!）。

每個原型底下的深綠條都有每個狀態的捷徑。

---

## 1 · 老師端：第一、二步

- **第一步 Content**：照現在（選專案 → Next → Splitting sentences...）。
- **第二步 Edit Sentences**：照現在（切、合、藏句子）。Reading unit 在第三步才選，第二步不跟著變。整篇模式還是要靠句子邊界：亮句、逐句評分、一句一行翻譯都用得到。

## 2 · 老師端：Settings 的 Reading unit

- **現在**：工具列兩行。第一行 Practice mode｜Pinyin｜Translation；第二行 Translation first｜Speed｜Voice｜Max tries。
- **改成**：
  - 第一行 Practice mode 旁邊、同一組，多一格 **Reading unit**：兩段切換 *Sentence｜Whole passage*，預設 Sentence。
  - Practice mode 選 Audio only 時，Reading unit 變灰、固定 Sentence（整篇朗讀要看得到課文）。
  - Translation first：照舊三選一。整篇模式開著時，學生先聽整篇英文、再聽整篇中文（不是每句交替）；Student view 的 Play 寫 *Play · English first · Normal · Xiaorou (Female)*。
  - Max tries：數字照舊 1–5、預設 3。整篇模式的 ⓘ 改成 *How many times a student may read each sentence. Reading the whole passage counts as one; the rest are for practicing that sentence on its own.*
  - Student view：換成整篇課文卡；*Sentence x of N* 選單拿掉；底下計數寫 *6 sentences · read as one passage*。
- **改哪裡**：`src/sections/practice/view/unified/steps/mirroring-step-two-section.js`、`mirroring-student-preview.js`

## 3 · 學生端：版面與頂列（兩種模式共用）

- **現在**：白色頁首、6px 進度條、左欄句子清單＋右欄句卡。
- **改成**：
  - 練習區底圖用 `vocab-practice-bg.svg`（repo 已有），拿掉白色頁首。
  - 頂列和內容合成一張大面板：白色 95%、背景模糊 6px、圓角 20、陰影 `0 24px 52px -26px rgba(11,60,35,.6)`；頂列底下 1.5px 線 `#E4EDE7`。
  - 頂列左邊：綠色 CONTENT MIRRORING 標籤＋練習名（Fredoka 18）。右邊：句方塊＋思考熊貓（`moscot/5.webp`，64px，往上探出頂列）。進度條拿掉。
  - 句方塊：34×34、圓角 11，不能點；句子多時縮小（18 句是 28×28）。唸過＝淡綠底 `#DCF7E6`；正在唸＝白底 2px 綠框；還沒到＝白底灰線。
  - 標題列：左邊是這個畫面的標題；右邊 *Attempt n / N*＋齒輪（Pinyin、Translation、Translation first、Speed）。
  - 字型：標題、數字用 Fredoka 600；內文用 Nunito 700–900。
  - 顏色：品牌綠 `#12A150`、深綠字 `#243B2E`、次要字 `#5B7266`、錄音用珊瑚紅 `#FF5A6E`。
  - 主按鈕：綠色漸層，底部 3px 深色（按下去的立體感）；次按鈕：白底＋1.5px 線。
- **Whole passage 另外的規則**：
  - 沒有左欄，課文本身就是主欄。
  - 「Read the passage」四個畫面（輪到你、錄音中、錄好了、評分中）不放句方塊。
- **改哪裡**：`src/sections/assignments/content/index.js`、`shared/practice-progress-bar.js`、`content-window.js`

## 4 · 學生端：開始頁

- **現在**：白卡，SENTENCES／MIN、Show Pinyin／Show Translation／Translation First、Start Practice。
- **改成**：統一起始卡（九種練習同一張）。
  - 寬 460、圓角 24；揮手熊貓（`moscot/1.webp`）從卡片上緣探出；橘色 CONTENT MIRRORING 小標（`#FFEDE0` 底、`#EA7A21` 字、mic 圖示）。
  - 由上而下：練習名 → 副標 → SENTENCES、MIN 兩顆膠囊 → 開關 → *Start Practice*。
  - Whole passage 多一個開關 **Listen first**（*Hear the whole passage before you read*），預設開。關掉時按 Start 直接到「輪到你」。Start 鈕的圖示：Listen first 開著是耳機，關著是麥克風。
  - Translation First 只在老師設 Choice by student 時出現。
- **改哪裡**：`shared/practice-list-mirroring-start-card.js`

## 5 · 學生端 Whole passage：聽整篇

- **現在**：沒有聽整篇（每句自動播一次）。
- **改成**：
  - 整篇攤開，一次亮一整句：正在唸＝綠字 `#12A150`＋淡綠底 `#E3F6EA`；還沒到＝灰 `#A3B5AA`；唸過＝深綠 `#243B2E`。拼音在字上；Translation 開著時每句底下一行英文。
  - **先聽英文**（Translation first 開著）：標題 *Understand the meaning*，課文卡換成整篇英文、一次亮一句（藍色）；播完自動接中文。
  - **聽中文**：標題 *Listen to the passage*。
  - **點句跳**：英文、中文都可以點任一句，從那句接著播（往前、往後都可以）；可以用鍵盤 Tab＋Enter。
  - **播放列**：左邊小標 PASSAGE（先聽英文時是 MEANING，藍色）→ 藍色播放鈕 48px（暫停／繼續／重播）→ 進度條 → 時間 → Speed、Voice（先聽英文時多一個 English first）。底下一顆 *Skip to reading*。
  - 播完自動進「輪到你」。
  - 提示（課文卡左上，見第 11 節）：先聽英文是藍色 *Listen to the English meaning first. Tap a sentence to jump to it.*；聽中文是藍色 *Listen to the passage. Tap a sentence to jump to it.*
- **改哪裡**：`practice-content-list.js`、`message-list.js`

## 6 · 學生端 Whole passage：唸整篇

- **現在**：一句錄一次；錄音中再按一次麥克風停。
- **改成**：
  - **輪到你**：標題 *Read the passage*；整篇不動；右上 *6 sentences · ~0:52*。珊瑚紅提示 *Tap the mic and read the whole passage.*；綠色麥克風（按下照現在倒數 3、2、1）＋ *Listen again*。
  - **錄音中**：提詞機。高亮照 Speed 一句一句自己往前走（只亮、不出聲）。底部不是大圓麥克風，改成一條不能按的狀態條（淡紅底 `#FFF1F3`、紅點閃、Recording、秒數、跳動音條）＋唯一的珊瑚紅 **Stop**（高 52、圓角 16）。**按 Stop 停錄音**。不放提示。
  - **錄好了**：綠色提示 *Play it back. Retry, or Submit to get your score.*；回聽、Retry、Submit。
  - **評分中**：課文變淡；*Did you know?*；照現在蓋配對小遊戲（*Match the pairs while we score*／*The whole passage takes a little longer*）。
- **改哪裡**：`practice-content-list.js`、`src/components/record-button/record-button.js`

## 7 · 學生端 Whole passage：結果頁

- **現在**：每句當下出 V2 回饋，最後一張完成卡。
- **改成**：統一結果頁（九種練習共用）。整頁一張白卡：左邊 230–300px 是摘要，右邊是清單；沒有頂列、沒有另外的完成卡。
  - **左：摘要**
    - 星星眼熊貓（`moscot/4.webp`）、橘色 CONTENT MIRRORING、練習名。
    - **平均分數**：每句最新分數的平均。64px，80 以上綠、60–79 黃、60 以下珊瑚紅，底下寫 *AVERAGE SCORE*。
    - *N Done well*／*N Need practice* 兩顆計數（80 分為界）。
    - *Submit to Teacher*（按了變 *Sent to your teacher*）、*Practice again*、*Back to Assignment List*。
  - **右：每句一列**
    - 標題 RESULTS · 6 SENTENCES；分 Need practice（排前面、淡黃底）和 Done well 兩組。
    - 每列：編號、句子、英文翻譯、分數、展開箭頭。
  - **Practice 鈕**：Need practice 的列上直接有 **Practice**；Done well 的要點開，才在展開區右下出現。次數用完變灰、不能按（第 9 節）。
  - **點開一句**：跟產品現在每句的 V2 回饋一樣。
    - 結論（Perfect!／Good job!／Try again!）＋字數（N words to correct／to review／not detected）＋ *N / 100*。
    - 每詞一欄＋音高圖：*Your recording* 實線、*Model pronunciation* 虛線，縱軸是 semitone。
    - 底下詞卡：Compare、Tone 卡（Your tone／Target tone）、Sounds 卡、Word not detected、Great pronunciation!。
    - 預設選第一個有問題的詞，點別的詞會換。超過 6 個詞時每詞 56px、左右捲動，選中的詞自動捲進來。
- **改哪裡**：`shared/practice-list-mirroring-complete-card.js`；V2 回饋沿用 `src/components/pronunciation-v2-feedback/*`

## 8 · 學生端 Whole passage：單練一句

- **現在**：沒有。
- **改成**：
  - **進入**：結果頁按 Practice。標題列 *Sentence 4 of 6*＋這一句的 *Attempt n / N*；底下 *Back to result*。整篇的錄音先收著，回結果頁還在。
  - **待錄**：
    - 課文卡左上一顆 **Listen to the reader**（藍框鈕，放參考音）；右上 *Last score 60 /100*。
    - 中間是這一句的字（紅、黃、綠字色＋拼音），**不放狀態圓點、不放結論列、不放提示**。
    - 錄音鈕底下一顆 **My last try**（綠框鈕，放整篇錄音裡這一句那段）。
    - 兩顆同時只會放一個，按另一顆會停掉前一個。
  - **錄音中／錄好了／評分中**：跟第 6 節一樣。
  - **新分數**：
    - 標題列中間：*NEW SCORE*＋舊分數劃掉 → 新分數（Fredoka 56、照分數上色、彈出動畫）＋綠色 *+20*；跟右邊 Attempt 同一排，左邊不放標題。
    - 底下：音高圖（不選詞、不能點，沒有 *Tap a word for details.*）＋**一張詞卡，列出所有有錯的詞**（紅、灰、黃，照句子順序，虛線分隔）。沒有錯字就只有音高圖。
    - 不放 Good job!／字數。
    - 底部 *Try again*（還有次數才有）＋ *Back to result*。
  - **回結果頁**：那句換成新分數（分數前面一個 ↑）、平均重算、分組跟著變。
- **改哪裡**：`shared/mirroring-actions.js`、`shared/mirroring-average.js`（平均用每句最新分數）

## 9 · 次數

- **單位**：每句各自計次，上限＝老師設的 Max tries。
- **怎麼算**：每句已用次數＝整篇唸過的次數＋這句單練送出的次數。例：Max tries 3、整篇唸 1 次，每句還能單練 2 次。
- **顯示**：聽、唸、結果頁的 Attempt 是整篇唸過幾次；單練頁的 Attempt 是這一句用了幾次。
- **用完**：新分數頁不出現 Try again；結果頁那句的 Practice 變灰。
- **結束**：結果頁隨時可以 Submit to Teacher，不擋還沒過的句子。

## 10 · 學生端 Sentence 模式

- **流程、評分**：照現在。每句先播（Translation first 開著先英文）→ 錄 → 送出 → 當下出 V2 回饋 → Redo／Next；Try again! 時沒有 Next，次數用完才放行。
- **改成新樣式**：
  - 頂列、大面板、開始頁跟第 3、4 節一樣（開始頁沒有 Listen first）。
  - 左欄課文清單：照現在可以收成 64px；淡綠底 `#F4FAF6`，正在唸那句是綠色左線＋淡綠底。
  - 句卡左上原本的 MEANING／LISTEN & REPEAT／PRACTICE SENTENCE 眉標，換成一句提示：

    | 狀態 | 顏色 | 文字 |
    |---|---|---|
    | 先播英文 | 藍 | *Listen to the English meaning first.* |
    | 播中文 | 藍 | *Listen to the sentence.* |
    | 待錄、倒數 | 珊瑚紅 | *Tap the mic and repeat the sentence.* |
    | 錄好了 | 綠 | *Play it back. Retry, or Submit to get your score.* |
    | 準備中、錄音中、上傳、評分、評分後 | — | 不放 |

  - 錄音區原本那行重複的說明（*Listen & repeat the sentence.* 等）拿掉。
  - 錄音中：狀態條＋Stop（同第 6 節）。
  - 結束：完成卡拿掉，接統一結果頁。
- **改哪裡**：同第 3、4、6、7 節的檔

## 11 · 提示的樣式（兩種模式共用）

- 一個圓形實心圖示（36px，底部 3px 深色）＋一句話（Nunito 800 15px）；淡色底＋1.5px 同色系框、圓角 16。
- 顏色照動作：聽＝藍 `#2F80ED`、錄＝珊瑚紅 `#FF5A6E`、回聽／送出＝綠 `#12A150`。
- **卡住的**：文字是新加的，等 PM 看過。

---

## 驗收

| # | 老師做什麼 | 畫面應該怎樣 |
|---|---|---|
| 1 | New Content Mirroring → 選專案 → Next → Next | 第一、二步跟現在一樣 |
| 2 | 第三步 Reading unit 選 Whole passage | Student view 換成整篇課文卡；沒有 Sentence x of N；底下 *6 sentences · read as one passage* |
| 3 | Practice mode 切 Audio only | Reading unit 變灰、回到 Sentence |
| 4 | 看 Max tries 的 ⓘ | 寫每句計次、整篇唸一次算一次 |

| # | 學生做什麼 | 畫面應該怎樣 |
|---|---|---|
| 5 | 打開 Whole passage 的練習 | 統一起始卡：橘色小標、Listen first 預設開 |
| 6 | Translation First 開著，按 Start | 先整篇英文、一次亮一句、藍色提示；播完接中文 |
| 7 | 聽中文時點第 2 句 | 從第 2 句接著播；頂列句方塊跟著走 |
| 8 | 播完 | 「輪到你」：沒有句方塊；珊瑚紅提示 |
| 9 | 按麥克風 | 3、2、1 → 高亮自己往前走；狀態條＋Stop |
| 10 | Stop → Submit | 綠色提示＋Retry／Submit → 評分中蓋配對小遊戲 |
| 11 | 評分完 | 整頁結果頁：平均、Done well／Need practice、每句一列；Need practice 在上面，有 Practice |
| 12 | 點開一句 Done well | 音高圖＋詞卡；展開區右下才有 Practice |
| 13 | 第 4 句按 Practice | Attempt 1 / 3；Listen to the reader 在左上、My last try 在錄音鈕下；沒有圓點 |
| 14 | 錄 → Submit | NEW SCORE 60 → 80 ＋20，跟 Attempt 2 / 3 同一排；音高圖＋所有錯字一張卡 |
| 15 | 再練到第 3 次 | 新分數頁沒有 Try again；回結果頁那句 Practice 變灰 |
| 16 | Back to result | 那句新分數、平均重算 |
| 17 | Submit to Teacher | 按鈕變 Sent to your teacher |
| 18 | 打開 Sentence 模式的練習，進到待錄 | 頂列 18 個句方塊；句卡左上珊瑚紅提示；左欄可展開 |
| 19 | Sentence 模式錄音中 | 狀態條＋Stop |
| 20 | Sentence 模式答完最後一句 | 接統一結果頁，沒有完成卡 |

## 要問後端

1. **整篇一段錄音 → 每句一個分數**：後端能把整篇錄音按句切開、每句照現在的方式評嗎？還是前端錄的時候按句的時間切檔？現在上傳 `getUploadAudioSignedURL` 綁的是一句的 idx。卡住的：第 6、7 節。
2. **單練寫回**：單練一句沿用現在的單句評分（綁 idx），新分數寫回同一個 idx，可以嗎？卡住的：第 8 節。
3. **My last try**：要放整篇錄音裡那一句的那段。後端能回每句在整篇錄音裡的起訖秒數，或每句另存一個音檔嗎？卡住的：第 8 節。
4. **長度**：整篇大約 1 分鐘。上傳有沒有秒數或大小上限？評分要多久？卡住的：第 6 節。
5. **音高圖**：整篇錄音也會產每句的 pitch 檔嗎？一句一個，還是整篇一個？卡住的：第 7 節。
6. **老師看成績**：老師的 review 頁、成績頁，整篇模式要怎麼顯示（每句分數＋平均、單練過的句子）？

## 要問前端

1. 錄音改成按 Stop 停：`record-button.js` 其他練習也在用，要只改 Content Mirroring，還是跟 Free response、Comprehension Quiz Timer 一起改？卡住的：第 6、10 節。
2. 統一結果頁九種練習共用，跟其他練習一起做，還是 Content Mirroring 先上？卡住的：第 7、10 節。
