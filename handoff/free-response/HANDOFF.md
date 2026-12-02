# Free response：拿掉題庫、在練習裡出題（老師端＋學生端）— Engineer Handoff

建立 Free response（程式裡的 `QA`，現在叫 Open-ended Questions）不用再先做題庫。老師在建立流程裡就能出題：

1. 選專案（或不選）
2. 用三種方式湊題目：自己寫、AI 從課文出、從內建題庫勾
3. 在練習裡改題
4. 設定
5. 指派

題目直接存在練習上。

學生端作答方式照現在（聽題 → 錄音 → 送出 → 評分 → AI 回饋或追問 → 下一題），畫面換成學生端新樣式（跟 Comprehension Quiz Timer、Content Mirroring 新版同一套），並加上依狀態換顏色的一句提示。第 11–17 節。

程式碼基準：`dahua-dash` `origin/develop` @ `7398740c`（2026-11-29）。

---

## 包裡有什麼

| 檔案 | 是什麼 |
|---|---|
| `free-response.html` | 老師端原型，四步都能點；資料是假的、寫在檔案裡 |
| `free-response-student.html` | 學生端原型，從開始到答完都能點；最後一題答完會跳到線上的統一結果頁 |
| `starter-bank.js` | 原型讀的內建題（2139 題，已照 `question-bank/README.md` 的規則處理過） |
| `question-bank/` | 內建題的原始資料：`speaking-question-bank.json`（給程式）、`speaking-question-bank.csv`（給人看）、`README.md`（欄位說明、怎麼處理成 2139 題） |

## 名詞對照

| 這份文件的用詞 | 程式裡是什麼 | 意思 |
|---|---|---|
| Free response | 練習型別 `QA` | 學生用說的回答開放題；名稱跟著改 |
| Extension | 題庫 Q&A 的 Extension 類 | 延伸題，答案不一定在課文裡。這個練習只剩這一種題 |
| 內建題 | 新的；資料在 `question-bank/` | 畫面上叫 **Ready-made questions**（第一步）、**Ready-made**（第二步卡上的 tag） |
| 手寫題 | 新的 | 老師自己寫的題，卡上 tag **Written by you** |
| AI 題 | 現在題庫頁生成的題 | AI 從專案課文出的題，卡上 tag **AI from article** |
| Suggested answer | `suggestedAnswer` | 好答案的樣子 |
| Answer conditions | `answerConditions.requiredConditions`／`notRequiredConditions` | AI 批改時對照的條件：**Must cover**（要做到）、**Not required**（不用要求） |
| No project | `projectConfigSk` 空 | 不掛專案的練習 |
| 大面板 | 新的 | 學生端：頂列、課文、題目合成的一張半透明白卡 |
| 題號方塊 | 取代 `PracticeProgressBar` | 學生端頂列右邊 1–N 的小方塊，點了看那一題 |
| 題目舞台 | 取代 `QAContentWindow` 沒有課文時的做法 | 學生端沒有課文時，左邊改放大字題目 |
| 提示 | 新的 | 學生端右欄依狀態換顏色的一句話 |
| 統一結果頁 | 取代 `CompletionMessage` | 九種練習共用的整頁結果 |

## 原型怎麼看

| 要看什麼 | 網址 |
|---|---|
| 第一步，從頭 | [`free-response.html?step=1`](free-response.html?step=1) |
| 第一步，選了有課文的專案、AI 填 5 題 | [`?step=1&proj=0&filled=1`](free-response.html?step=1&proj=0&filled=1) |
| 第一步，勾了 3 題內建題 | [`?step=1&proj=0&starter=3`](free-response.html?step=1&proj=0&starter=3) |
| 第一步，沒課文的專案 | [`?step=1&proj=2`](free-response.html?step=1&proj=2) |
| 第一步，No project | [`?step=1&proj=none`](free-response.html?step=1&proj=none) |
| 生成中 | [`?step=1&proj=0&gen=1`](free-response.html?step=1&proj=0&gen=1) |
| 第二步，三種來源都有 | [`?step=2&proj=0&own=1&starter=2`](free-response.html?step=2&proj=0&own=1&starter=2) |
| 第二步，第一題編輯中 | [`?step=2&proj=0&open=1`](free-response.html?step=2&proj=0&open=1) |
| 第二步，手寫題卡每個階段 | `?step=2&proj=0&own=1&ownstate=empty`，`ownstate` 換成 `typed`／`answer`／`ai`／`saved` |
| 第二步，Generate more | [`?step=2&proj=0&more=1`](free-response.html?step=2&proj=0&more=1) |
| 第三步 | [`?step=3&proj=0`](free-response.html?step=3&proj=0) |
| 第三步，No project | [`?step=3&proj=none`](free-response.html?step=3&proj=none) |
| 第四步 | [`?step=4&proj=0&assigned=1`](free-response.html?step=4&proj=0&assigned=1) |

底下深綠條有每個狀態的捷徑。

學生端：

| 要看什麼 | 網址 |
|---|---|
| 開始頁 | [`free-response-student.html?screen=start`](free-response-student.html?screen=start) |
| 有專案，待錄 | [`?screen=practice&state=idle`](free-response-student.html?screen=practice&state=idle) |
| 播題、錄音中、錄好了 | `?screen=practice&state=playing`，`state` 換成 `recording`／`recorded` |
| 評分後、AI 追問 | `?screen=practice&state=scored`，`state` 換成 `followup`／`next`／`hint` |
| 點題號 3 看那一題 | [`?screen=practice&state=idle&peek=3`](free-response-student.html?screen=practice&state=idle&peek=3) |
| 沒有專案（題目舞台） | [`?screen=practice&state=idle&proj=0`](free-response-student.html?screen=practice&state=idle&proj=0) |
| 聽力模式 | [`?screen=practice&state=idle&audio=1`](free-response-student.html?screen=practice&state=idle&audio=1) |
| 繁體學生 | [`?screen=practice&state=followup&proj=0&lang=zh-TW`](free-response-student.html?screen=practice&state=followup&proj=0&lang=zh-TW) |
| 答完（結果頁） | [`?screen=done`](free-response-student.html?screen=done) |

學生端底下深綠條可以切「有專案／沒有專案」兩組狀態。

---

## 1 · 名稱和步驟

- **現在**：叫 Open-ended Questions，有三步。第一步選一個題庫，改題要按 *Edit Questions & Answers in Question Bank* 跳去題庫頁。
- **改成**：叫 **Free response**，標題 **New Free response**，有四步：Content → Edit Questions → Settings & Preview → Assign Practice。
- **改哪裡**：`src/utils/practice-type-labels.js`、`src/sections/practice/view/unified/practice-unified-view.js`

## 2 · 第一步：有專案

由上到下：

1. **Project** 單選下拉。每列是語言膠囊（zh-CN／zh-TW）＋專案名＋等級膠囊；最後一項是 **No project**（*You write the questions*），見第 5 節。
2. **Practice name**：選了專案就帶入專案名，可以改。老師改過之後，換專案也不再跟著換。
3. **ARTICLE**：專案名＋等級，底下是課文全文，唯讀。專案沒有課文時，這塊換成黃色提醒。
4. **WHAT TO ASK** 卡，見第 3 節。

主鈕：

- AI 那列大於 0 → **Generate**。按了整頁換成 *Generating questions...*，好了進第二步。
- 只有手寫題或內建題 → **Next**，不生成。
- 總題數是 0 → 停用。
- 生成後回到第一步，主鈕變成 Next：
  - 多加的題只補新的，第二步那幾張掛 **New**。
  - 減少的題或取消勾的題，從第二步拿掉。

**改哪裡**：`src/sections/practice/view/unified/steps/step-one-qa.js`（拿掉 `SourceSelect` 選題庫）、`src/sections/practice/view/qa/create/article-preview-section.js`

## 3 · What to ask 卡

整張卡用產品的 primary token（`--primary`／`--primary-dark`／`--primary-lighter`），不用練習型別的顏色。

- **左上**：大字 `N questions`，是三列加起來的總數。
- **總數底下**：一行藍字，前面有 info 圖示：*Answers don't have to come from the article. To check the article, use Comprehension Quiz.*
- **上列**：
  - 左邊約 1/3 是插圖，淡綠底。
  - 右邊兩列，字 15px、粗體、深色，圖示 19px：
    1. 鉛筆 **Write your own questions**，−／數字／＋
    2. ✦ **Let AI write questions from the article**，−／數字／＋。專案沒有課文時這列停用。
  - 數字最少 0、沒有上限，預設都是 0。
- **下列**：**Ready-made questions**，橫跨整張卡，見第 4 節。

## 4 · Ready-made questions（內建題）

**標題列**（一列，由左到右）：

1. 清單圖示＋**Ready-made questions**
2. 緊接著 **Theme** 下拉，約 340px
3. 最右邊是勾了幾題，用跟上面兩列一樣大的數字框，只顯示、不能加減

**Theme 下拉**：

- 12 個主題，中英並列，IB 的前面掛一個小 IB 標。主題清單見 `question-bank/README.md`。
- 每個選項後面標這個主題勾了幾題，例如 `(2)`。
- 一進來預設打開第一個主題（入门基础）。

**清單框**：一個框分左右兩欄，框高 360px，兩欄各自捲。

- **左欄**，寬 240px：
  - 這個主題的小節直著排，中文名＋英文小字。
  - 有勾題的小節，右邊顯示綠色數字。
  - 選中的小節：白底＋左邊一條綠線。
  - 預設選第一個小節。換 Theme 時，帶那個主題的第一個小節。
- **右欄**：
  - 選中那個小節的題目，排成兩欄。
  - 一列只有勾選框＋題目，不放拼音、不放答案。

**其他規則**：

- 不分級別，也沒有整組全選。
- 題庫是簡體。專案或老師選的語言是繁體時，題目、答案、條件都轉成繁體。
- 窄螢幕：左欄的小節改成上面一排、橫向捲動。

**資料**：`question-bank/speaking-question-bank.json` 是原始的 2127 題。放進來前要先照 `question-bank/README.md` 的七條規則處理：不帶句型、「／」拆開、「……」拿掉等。處理完的結果就是 `starter-bank.js`（2139 題）。

## 5 · 第一步：No project

- **Practice name**：不帶入，要老師自己填；空的時候主鈕停用。
- **Practice name 底下多一列三個下拉**，樣子照建立專案第一步（`project-create-step-setup.js`），左邊有 icon：
  - **Test Type**：跟建立專案一樣的六種。
  - **Level**：跟著 Test Type 變。
  - **Target Language**：Chinese (Simplified)／Chinese (Traditional)／**Each student’s setting**。最後一個的意思是照每個學生 profile 的語言顯示。
- **ARTICLE**：不顯示。
- **What to ask**：只有 Write your own questions 一列和 Ready-made questions，沒有 AI 那列。
- **主鈕**：一定是 Next。

**改哪裡**：`step-one-qa.js`

## 6 · 第二步：Edit Questions

**現在**：沒有這一步。

**清單**：

- 眉標寫 `QUESTIONS · N`。
- 一題一張卡，照第一步的順序排：手寫 → AI → 內建題，中間不加段頭。
- Generate more 加的題接在最後。
- 用左邊的 ⋮⋮ 拖曳，或按上下箭頭改順序。

**卡頭**分兩行：

- **第一行左邊**：Q 號＋來源 tag，三種都是同一種灰底：**Written by you**、**AI from article**、**Ready-made**。
  - 剛加進來的題另外掛 **New**。
  - AI 題被改過的另外掛 **Edited**。
- **第一行右邊**：鉛筆（編輯）、紅色垃圾桶（刪除）。只剩一題時，刪除鈕停用。
- **第二行**：問句自己一行，粗體，不放拼音。

**卡身**：

- **SUGGESTED ANSWER**：灰底一條，左邊小標，右邊答案。
- **Answer conditions**：見第 8 節。

**編輯（AI 題、內建題）**：

1. 按鉛筆，卡片打開。
2. 由上到下：Question 輸入框 → Suggested answer 輸入框 → **Save** → Answer conditions（可以改）。
3. 按一次 Save 就存起來並收起。
4. 改了題目的話，拼音和音檔在存檔時重產。

**主鈕**：Next。有手寫題的題目或答案還沒寫時，主鈕停用。

**拿掉**：*Edit Questions & Answers in Question Bank* 這顆鈕。

**改哪裡**：`src/sections/practice/view/unified/steps/qa-question-list.js`、`steps/shared/use-question-bank-step.js`、刪掉 `components/edit-in-question-bank-button.js`

## 7 · 手寫題卡（一步一步出現）

手寫題的卡不是一開始就把所有欄位列出來，而是寫到哪一步才出現下一塊：

| 老師做到哪一步 | 卡上有什麼 |
|---|---|
| 剛進第二步 | 綠框、已打開，只有 **Question** 輸入框（*Type your question*）。卡頭不重複題目 |
| 打了題目 | Question 框正下方一行 **✦ Write the answer and conditions with AI**；空 16px 後是 **Suggested answer** 輸入框（*What a good answer looks like*） |
| 自己打了答案 | 卡片最底下出現 **Save** |
| 按了 Write with AI | AI 寫好答案和兩組條件，兩塊都出現在卡上、可以改；最底下出現 **Save** |
| 按 Save | 存起來、收起。如果是自己打答案、沒按 AI，存檔時由 AI 補條件：條件那塊先顯示灰色佔位，好了才出現 |

**改哪裡**：`qa-question-list.js`

## 8 · Answer conditions

- **現在**：只在題庫頁看得到，而且唯讀（`src/sections/questionsBank/view/generate/questions/answer-conditions.js`）。
- **改成**：顯示在第二步的每張題卡上，編輯時可以改。

**收起時**：

- 淡紫底一塊，小標 ANSWER CONDITIONS，唯讀。
- 底下兩組：Must cover（每條前面綠勾）、Not required（每條前面灰圈）。

**編輯時**：

- 每條一個輸入框，右邊一個 ✕ 可以刪。
- 每組底下一顆 **+ Add**。
- 最底下一行灰字：*The AI grades the student’s answer against these*。
- 收起時，空白的條目自動丟掉。

**學生端**：不顯示。

## 9 · Generate more

- **入口**：題卡清單最底下一顆 **✦ Generate more**。No project 時這顆叫 **Add questions**。
- **面板**：
  - 小標 GENERATE MORE，底下是跟第 3 節同一張卡，數字預設都是 0。
  - 內建題裡已經加過的題灰掉、標 **Added**，不能再勾。
- **底部**：
  - 左邊一行 *New questions go to the end of the list*。
  - 右邊 Cancel 和 **Add N questions**；N 是 0 時停用。
- **加完**：新的題接在清單最後，掛 **New**。

## 10 · 第三步、第四步

- **第三步**：
  - 工具列照現在：Practice mode、Pinyin、Speed、Voice、Guide phrase language。
  - 學生視窗照現在。
  - **拿掉**學生視窗底下的課文和題目清單（題目已經在第二步處理完）。
- **第三步，No project**：
  - 學生視窗左欄的 Content 收掉，只剩題目。
  - Voice 清單照老師選的語言列。
  - 選 Each student’s setting 時，視窗上方可以切換「用簡體學生看」或「用繁體學生看」，Voice 兩組都列。
- **第四步**：照現在。

**改哪裡**：`steps/qa-step-two-section.js`、`steps/qa-student-preview.js`

## 11 · 學生端：版面

- **現在**：白色頁首；課文欄 38%＋題目欄；白卡。
- **改成**：
  - 練習區底圖用 `vocab-practice-bg.svg`（repo 已有），拿掉白色頁首。
  - 頂列、課文、題目合成一張大面板：白色 95%、背景模糊 6px、圓角 20、陰影 `0 24px 52px -26px rgba(11,60,35,.6)`；頂列底下 1.5px 線 `#E4EDE7`。
  - 課文 6：題目 4。課文欄直接從內文開始，不放 Content 小標和課文標題（練習名已經在頂列）。
  - 題卡不掛 Content Base／Extension 標籤（只剩一種題）。
  - 字型：標題、數字用 Fredoka 600；內文用 Nunito 700–900。
  - 顏色：品牌綠 `#12A150`、深綠字 `#243B2E`、次要字 `#5B7266`、錄音用珊瑚紅 `#FF5A6E`。
  - 主按鈕：綠色漸層，底部 3px 深色（按下去的立體感）；次按鈕：白底＋1.5px 線。
  - Target Language 是 Each student’s setting 時，繁體學生看到繁體的題目和 AI 回饋。
- **什麼時候放課文**：有專案、而且至少一題是 AI from article 才放課文；其他（沒有專案，或題目全是 Written by you／Ready-made）走第 15 節的題目舞台。
- **改哪裡**：`src/sections/assignments/content/index.js`、`qa/content-window.js`、`qa/practice-content-list.js`

## 12 · 學生端：開始頁

- **現在**：白卡，Open-ended Questions、題數、Show Pinyin、Start Practice。
- **改成**：統一起始卡（九種練習同一張）：寬 460、圓角 24；揮手熊貓（`moscot/1.webp`，124px）從卡片上緣探出；由上而下 FREE RESPONSE 小標（紫底）→ 練習名（Fredoka 34）→ *Listen and answer each question* → 題數、分鐘兩顆膠囊 → Show Pinyin 開關 → Start → Back to Assignment List。聽力模式照現在多一條 Audio Mode is ON。開始頁沒有頂列。
- **改哪裡**：`qa/components/QAPracticeStartCard.js`

## 13 · 學生端：頂列與看題

- **現在**：6px 進度條＋1 / 5；看全部題目要按 Preview all 開抽屜。
- **改成**：
  - 頂列左邊：綠色 FREE RESPONSE 標籤＋練習名（Fredoka 18）；右邊：題號方塊＋思考熊貓（`moscot/5.webp`，64px，往上探出頂列）。
  - 題號方塊 34×34、圓角 11：答過＝淡綠底 `#DCF7E6`；現在那題＝白底 2px 綠框；還沒到＝白底灰線。照順序作答，不能跳題。
  - 點題號 → 底下彈出那一題的題目（寬 340、圓角 16），現在那題標 Current；點開的題號變實心綠；再點一次或點別的地方收起。
  - Preview all 鈕和抽屜拿掉。
  - 聽力模式題號不能點（聽力模式本來就不給看題目）。
- **改哪裡**：`shared/practice-progress-bar.js`、`qa/practice-content-list.js`

## 14 · 學生端：提示

- **現在**：沒有。
- **改成**：每一題還沒開始對話時（第一次錄音前），右欄空白區正中間放一句提示，跟著狀態換句、換顏色；開始有對話就不出現。

  | 狀態 | 顏色 | 圖示＋文字 |
  |---|---|---|
  | 播題 | 藍 `#2F80ED` | headphones・*Listen to the question.* |
  | 待錄、倒數 3-2-1 | 珊瑚紅 `#FF5A6E` | mic・*Tap the mic and answer in a full sentence.* |
  | 錄音中 | — | 不放（畫面上已有 Recording 狀態條和 Stop） |
  | 錄好了 | 綠 `#12A150` | play_arrow・*Play it back. Retry, or Submit to get your score.* |

  樣式：最寬 460、圓角 18、各色淡底＋1.5px 同色系框；左邊 44px 實心圓圖示（底部 3px 深色）；文字 Nunito 800 17px。
- **卡住的**：文字是新加的，等 PM 看過。
- **改哪裡**：`qa/practice-content-list.js`（新元件）

## 15 · 學生端：錄音與評分

- **現在**：大圓麥克風，錄音中再按一次停；評分後 Redo／Continue 跟著對話一起捲。
- **改成**：
  - 待錄：綠色麥克風（綠色漸層＋底部 4px 深色），按下照現在倒數 3、2、1；Ask for help 在錄音區右上。
  - 錄音中：不再是大圓麥克風。一條不能按的狀態條（淡紅底 `#FFF1F3`、紅點閃、Recording、秒數、跳動音條）＋唯一的珊瑚紅 **Stop** 鈕（高 52、圓角 16）。**按 Stop 停錄音**。
  - 錄好了、評分等待視窗、V2 評分、AI 回饋與追問、Ask for help：照現在，顏色換成綠色系。
  - **Redo／Continue 固定在底部**（錄音鈕的位置），不跟著對話捲；V2 結果是 Try again! 時只有 Redo。
- **改哪裡**：`audio-recorder.js`、`src/components/record-button/record-button.js`、`qa/components/MessageList.js`

## 16 · 學生端：沒有課文（題目舞台）

- **現在**：沒有課文時，左欄把全部題目當課文列出來。
- **改成**：左 36% 題目舞台＋右 64% 作答。
  - 題目舞台：淡綠底；置中放大喇叭鈕（72px）、拼音、題目大字；齒輪在右上。
  - 作答：對話＋錄音區；上方不放 N Questions 和題卡（題號在頂列、題目在左邊）。
  - 聽力模式：左邊只有喇叭＋*Listen carefully and answer the question*。
- **什麼時候**：沒有專案，或有專案但題目全是 Written by you／Ready-made。
- **改哪裡**：`qa/content-window.js`、`src/sections/assignments/content/index.js`

## 17 · 學生端：結果頁

- **現在**：最後一題答完 3 秒後跳 Practice Complete! 對話框。
- **改成**：整頁的統一結果頁（九種練習共用）。
  - 左：星星眼熊貓（`moscot/4.webp`）、FREE RESPONSE 小標、練習名、平均分數（80 以上綠、60–79 黃、60 以下紅）、Done well／Need practice 兩顆計數、Submit to Teacher（按了變 Sent to your teacher）、Practice again、Back to Assignment List。
  - 右：每題一列，Need practice 排前面；每列題目＋分數，點開看 You said 和音高圖。
  - 線上看：<https://project-logeg.vercel.app/specs/chinese-modules/iterations/v26-student-screens/result-proposal.html?type=oe&v18=1>
- **改哪裡**：`qa/components/CompletionMessage.js`

---

## 驗收

| # | 老師做什麼 | 畫面應該怎樣 |
|---|---|---|
| 1 | New practice → Free response | 標題 New Free response；四步；不用選題庫 |
| 2 | 選「我的一天」 | Practice name 帶入「我的一天」；Article 出現課文；What to ask 是 0 questions |
| 3 | AI 那列加到 5 | 總數 5；主鈕變 Generate |
| 4 | Theme 換「食」 | 左邊換成「食」的小節，選中第一個；右邊兩欄題目，沒有拼音 |
| 5 | 勾 2 題，換一個小節再勾 1 題 | 數字框 3、總數 8；兩個小節旁邊綠色 2、1；Theme 選項後面寫 (3) |
| 6 | Write your own 加 1，按 Generate | Generating questions... → 第二步 8 張卡：Written by you 1、AI from article 5、Ready-made 2 |
| 7 | 看手寫那張 | 綠框、已打開、只有 Question |
| 8 | 打題目 | 出現 ✦ Write the answer and conditions with AI 和 Suggested answer；還沒有 Save |
| 9 | 按 Write with AI | 答案、Must cover、Not required 都填好，可以改；底下有 Save |
| 10 | 按 Save | 卡片收起；看得到答案和條件 |
| 11 | AI 題按鉛筆，改一條 Must cover、加一條 Not required，按 Save | 收起後顯示新的條件；卡頭多一個 Edited |
| 12 | Generate more → 勾內建題 | 已加過的 2 題灰掉、標 Added；Add N questions 之後接在最後、掛 New |
| 13 | 刪到只剩一題 | 最後一題的刪除鈕停用 |
| 14 | Next 到第三步 | 工具列＋學生視窗；底下沒有課文和題目清單 |
| 15 | 重來，Project 選 No project | Practice name 空白；多 Test Type／Level／Target Language；沒有 Article、沒有 AI 那列；主鈕是 Next |
| 16 | Target Language 選 Chinese (Traditional)，勾內建題 | 題目顯示繁體 |
| 17 | No project 一路走到第三步 | 學生視窗沒有左欄 Content；Voice 只列繁體的聲音 |
| 18 | 選一個沒有課文的專案 | Article 那塊是黃色提醒；AI 那列停用 |

| # | 學生做什麼 | 畫面應該怎樣 |
|---|---|---|
| 19 | 打開一份有專案、有 AI from article 題的練習 | 開始卡：熊貓、FREE RESPONSE、練習名、題數、Show Pinyin、Start；沒有頂列 |
| 20 | 按 Start | 頂列標籤＋練習名＋題號 1 綠框；左課文右題目 6：4；題卡沒有 Content Base／Extension；右欄中間藍色 *Listen to the question.* |
| 21 | 題目播完 | 提示換珊瑚紅 *Tap the mic and answer in a full sentence.*；出現麥克風；Ask for help 在錄音區右上 |
| 22 | 按麥克風 | 倒數 3、2、1 → 狀態條 Recording＋秒數＋Stop；沒有提示 |
| 23 | 按 Stop | 回聽、Retry、Submit；提示換綠色 *Play it back…* |
| 24 | 按 Submit | 綠色評分等待視窗 → V2 評分；Redo／Continue 在底部、不跟著捲 |
| 25 | 按 Continue | AI 回饋卡；過了就換下一題，題號 1 變淡綠、2 綠框 |
| 26 | 點題號 3 | 底下彈出第 3 題；題號 3 實心綠；點別的地方收起 |
| 27 | 聽力模式的練習點題號 | 不能點 |
| 28 | 打開沒有專案的練習 | 左邊題目舞台（喇叭、拼音、題目大字、齒輪），右邊作答；右欄上方沒有題卡 |
| 29 | Each student’s setting 的練習，用繁體學生帳號 | 題目、AI 回饋是繁體 |
| 30 | 答完最後一題 | 整頁結果頁：平均分數、Done well／Need practice、每題一列；不是對話框 |

## 要問後端

1. **題目存在練習上**：每題要存題目、Suggested answer、Answer conditions、來源（手寫／AI／內建題）。現在條件存在題庫題目的 `question.answerConditions` 上，練習的 `updatedArticleArray` 沒有這個欄位，要加。卡住的：第 6、8 節。
2. **三支生成**：
   - ①AI 從課文出 N 題：現在題庫頁用的那支，能不能直接給練習用？
   - ②手寫題的 Write with AI：給題目，回傳建議答案＋兩組條件。
   - ③給題目＋答案，回傳條件。

   這三支各要多久？卡住的：第 2、7 節。
3. **內建題放哪**：後端一張表（之後可以改題），還是前端檔案？繁體誰轉（後端 OpenCC，還是存兩份）？拼音誰產？卡住的：第 4 節。
4. **老師改過的條件會不會被蓋掉**：之後老師改了題目或答案，後端重產條件時，會不會把老師改過的條件蓋掉？建議老師改過就不再自動重產。重產要幾秒？卡上要不要顯示「更新中」？卡住的：第 8 節。
5. **No project 的練習**：
   - ①練習要自己存 `targetLanguage`、`levelType`、`level`。現在語音、拼音、評分語言都是從專案查的。
   - ②沒有課文時，評分能不能跑？
   - ③音檔的 voice 照練習的語言選，可以嗎？

   卡住的：第 5、10、16 節。
6. **Each student’s setting**：
   - 練習要存什麼值？
   - 學生端怎麼拿到自己的語言？
   - 題目、答案、拼音、條件要不要簡繁各存一份？
   - 評分照學生看到的那個版本嗎？

   卡住的：第 5、10 節。

## 要問前端

1. 已經存在、掛著題庫的 Open-ended 練習，打開編輯時，題目要不要搬到練習上？
2. 學生端要知道每題的來源（AI from article／Written by you／Ready-made），才能決定放課文還是題目舞台。題目存到練習上之後，學生端讀得到來源嗎？卡住的：第 11、16 節。
3. 錄音改成按 Stop 停：`record-button.js` 其他練習也在用，要只改這個練習，還是跟 Comprehension Quiz Timer、Content Mirroring 一起改？卡住的：第 15 節。
4. 統一結果頁九種練習共用，跟其他練習一起做，還是這個練習先上？卡住的：第 17 節。

