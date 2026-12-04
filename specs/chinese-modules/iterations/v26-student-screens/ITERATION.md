# v26 — 全部 practice 學生端畫面（現行複刻）

開版：2026-11-23。使用者「把現在全部 practice 學生端的畫面都畫出來……我要修改全部學生端的畫面，所以要先複刻全部」。

## 這一版是什麼

- 每種 practice 一張學生端**基準檔**（現行複刻，對照組），之後的學生端提案都跟它並排。
- 照 dahua-dash `origin/develop @ 81f9ceff`（2026-11-23 fetch）的 `src/sections/assignments/content/` 逐項照抄 sx；殼（學生側欄＋80px 頁首＋底部說明條）共用 `student-shell.css`（取自 v17 student-quiz.css 的殼段落）。
- 總覽：`index.html`。狀態都用網址參數切，頁面底下深綠條有每個狀態的連結。

| Practice | 檔案 | 產品元件 |
|---|---|---|
| 2026-11-27 | Timer 起始頁只留一份：start-proposal.html?type=cq&timer=1（11/26 畫的、沒跟著更新）改成直接導到 timer-proposal.html?screen=intro（`&audio=1` 帶成課文＋題目只聽）；timer-flow 第 1 格改連 timer-proposal | 使用者「現在這個起始頁不是最新的」 |
| 2026-11-27 | timer-proposal 底部 demo 多一個情境「考卷（課文只聽、題目有字）」`?screen=paper&art=listen&ans=1` | 使用者「多一個 demo 情境是問題是有字的」 |
| 2026-11-27 | 只聽模式的**播放次數更明顯**：小點換成耳機圖示（每次一個，綠＝還能聽、灰＝聽過），「N plays left」改成綠色膠囊、數字放大（Fredoka）；用完變灰「No plays left」。課文與每題都是 | 使用者「讓這頁更明顯一點顯示有幾次聽力機會」。改前備份 scratchpad v26-timer.pre-plays.html |
| 2026-11-27 | 中間頁（Part 1 submitted）放上 **Panda · Walking（背竹簍走路，2.webp）**，從卡上緣探出，取代原本的綠勾圖示；版面同起始頁（間距收緊） | 使用者「中間頁也放上熊貓」 |
| 2026-11-27 | 題卡頂端只留題號 **Q1、Q2…**、靠左（題型標籤也拿掉） | 使用者「只要顯示 Q 就好，並且往左放」 |
| 2026-11-27 | timer-proposal 題卡拿掉 **Comprehension** 標籤，只留題型（True / False、Multi-Choice、Open answer）；考卷與口說都是 | 使用者「拿掉 Comprehension」 |
| 2026-11-27 | timer-proposal 起始頁：**一屏看完不用捲**＋**熊貓 Panda · Waving（揮手拿書，1.webp）**從卡上緣探出（取代原本的大圖示，同統一起始頁的放法）；間距收緊、Back to Practice List 改成文字鈕。補回中間頁置中（11/26 搬熊貓時誤刪） | 使用者「讓起始頁的內容是可以一屏看完不用滑動，並放上熊貓」。改前備份 scratchpad v26-timer.pre-intro.html |
| 2026-11-27 | 課文字 16px → **18px**，拼音 .65rem → .72rem | 使用者「讓文章的字大一點點」 |
| 2026-11-26 | **熊貓搬到頂列最右**（倒數旁，64px、探出面板上緣、輕浮動）；剩 30 秒換指上熊貓，對話框改到頂列正下方、靠右，尾巴往上指熊貓；口說畫面頂列一樣有 | 使用者「熊貓會擋住課文，換個地方放」（開拼音、課文長時壓到字）。改前備份 scratchpad v26-timer.pre-buddytop.html |
| 2026-11-26 | 課文欄底色再淺一階：#EAF3EC → **#EEF6F0**（介於 #F1F7F3 太淡和 shell 色之間） | 使用者「課文底色的綠再淺一點」 |
| 2026-11-26 | 統一結果頁**大卡固定不跟著捲**：卡撐滿場景高度，左欄（熊貓、分數、按鈕）固定，只有右邊每題清單在卡裡捲（RESULTS 標題黏頂）；寬度 ≤1100px 疊一欄時照舊整頁捲 | 使用者「大容器不要上下移動」。同日修「右邊爆版」：右欄沒撐滿、清單長到卡外，改成右欄撐滿卡高才在卡裡捲 |
| 2026-11-26 | 統一結果頁拿掉大標「N of M … need practice」／「All … done well!」（九種都拿；只留給螢幕閱讀器當標題），左欄變成熊貓 → 型別標籤 → 專案名 → 分數 | 使用者「拿掉 3 of 10 sentences need practice」 |
| 2026-11-26 | 統一結果頁左欄最上面加 **Panda · Starry eyes（星星眼）**（v2/moscot/4.webp，從 dahua-dash develop 抓），120px、進場彈出（減少動態時不動）；九種練習都會出現 | 使用者「放上這隻 Panda · Starry eyes」——取代 11/24「最後不用熊貓」。改前備份 scratchpad v26-result.pre-panda.html |
| 2026-11-26 | Timer 交卷後的結果改接 **統一結果頁** result-proposal.html?type=cq&timer=1（timer-proposal 的 done 直接導過去；timer-flow 第 9 格改連這頁） | 使用者「結果頁也吃這個設計」。待定：Timer 版要不要有 Practice again；時間到沒答的題在結果頁怎麼標 |
| 2026-11-26 | 中間頁（Part 1 submitted）卡片在場景裡**上下左右置中**（原本貼上緣） | 使用者「這頁的元件置中」 |
| 2026-11-26 | 剩 30 秒提示改成**熊貓旁的對話框**：不再放題目欄頂端，固定在課文欄右下、指上熊貓左邊（白底金框、尾巴指向熊貓），兩行 *30 seconds left*／*3 questions unanswered*＋✕；不跟著捲 | 使用者「30 seconds left、3 questions unanswered 出現在他旁邊」 |
| 2026-11-26 | 剩 30 秒提示出現時，課文欄右下的熊貓換成 **Panda · Got it（指上）**（v2/moscot/6.webp）；提示條關掉就換回思考熊貓 | 使用者「三十秒的 Panda · Got it（指上）」 |
| 2026-11-26 | timer-proposal.html 考卷／口說畫面加**思考熊貓**（Panda · Thinking，v2/moscot/5.webp，從 dahua-dash develop 抓到 specs/chinese-modules/assets/game/v2/moscot/）：坐在課文欄右下角、固定不跟著捲、不擋點擊、輕輕浮動（減少動態時不動）、窄螢幕藏 | 使用者「放上這隻熊貓輔助」 |
| 2026-11-26 | timer-proposal.html 課文欄整欄改淡綠底 #EAF3EC（設計系統 --shell；#F1F7F3 試過太淡），題目欄維持白；窄螢幕疊一欄時課文那塊一樣淡綠 | 使用者「讓課文的背景不要這麼白」 |
| 2026-11-26 | timer-proposal.html 考卷、口說畫面：**頂列＋課文＋題目合成一張霧白大面板**（浮在場景上），頂列底下細線、課文｜題目中間一條直線（6:4 那條）、題與題之間細線，不再一題一張卡；中間頁、結果頁照舊一張卡 | 使用者「讓這三個容器不用是分開的卡片」→ 選「頂列＋課文＋題目」。改前備份 scratchpad v26-timer.pre-onepanel.html |
| 2026-11-26 | timer-proposal.html Part 1 頂列拿掉「N / 7 answered」，題號方塊靠右（答過的變綠，進度看得出來） | 使用者「拿掉 0 / 7 answered」。Part 2 的「1 / 2」留著 |
| 2026-11-26 | timer-proposal.html 課文欄：題目欄 **6:4**（原本照產品 5:7，約 4:6）；窄於 900px 疊成一欄 | 使用者「現在文章跟題目感覺是 4:6」→ 選「6:4 課文比較寬」 |
| 2026-11-26 | timer-proposal.html 補設計系統的 **Frosted over scene**：練習區整塊換成統一起始頁同一張花紋場景（vocab-practice-bg.svg）、拿掉白色頁首、頂列改成浮在場景上的霧白圓角面板、所有卡改設計系統 panel（白 .95＋blur、白內框、深落影）、卡片 pop 進場錯開（減少動態時不動） | 使用者「怎麼沒有跟這頁一樣」——第一輪只換字體顏色，底還是平面、有白頁首。改前備份 scratchpad v26-timer.pre-scene.html |
| 2026-11-26 | **Timer 學生端整套套學生端設計系統**（timer-proposal.html，`?screen=intro|listen|paper|mid|speak|done` 等同 v17）：邏輯照 v17 student-proposal.html，疊一層設計系統樣式——Fredoka（標題、數字、按鈕）＋Nunito、品牌綠 #12A150、墨綠字 #243B2E、20px 霧白卡＋內框、toy press 按鈕、選項卡按下去綠底綠框、題號跳轉圓角方塊、倒數膠囊白底（剩 30 秒金色、時間到／錄音中珊瑚）、剩 30 秒提示條金色、時間到蓋層墨綠半透明；統一起始頁 Part 列改成設計系統的格子樣式。timer-flow.html 第 2–9 格改連這頁 | 使用者「試試看整頁都套上 student-game-design-system.html」。v17 原樣式那頁不動，兩頁並存可對照 |
| 2026-11-26 | **Comprehension Quiz Timer 兩段流程**（timer-flow.html，總覽提案欄多一張卡）：學生從開始到交卷九格依序排（起始頁 → Part 1 考卷／剩 30 秒／時間到 → 中間頁 → Part 2 開始錄／錄音中／錄好了 → 結果），每格下一句規則、可開啟進去點；畫面取自 v26 起始頁與 v17 student-proposal.html。**統一起始頁 `?type=cq&timer=1`** 改成兩段：題數底下列 Part 1 · Reading（7 questions · Finish in 4 min）、Part 2 · Speaking（2 questions · No time limit）；規則改 *Each recording can be up to 45 seconds. You can listen and re-record*＋*You can’t go back to Part 1 after you submit it* | 使用者「把這個情境也畫在 v26 index」。規則照 v17 ITERATION「Timer 分兩段」 |
| Content Mirroring | content-mirroring.html | content-window／practice-content-list／message-list（MIRRORING） |
| Vocabulary Mirroring | vocabulary-mirroring.html | vocabulary/（useVocabularyPractice） |
| Vocabulary Quiz | vocabulary-quiz.html | mc/（adaptVocabMCQuestions） |
| Sentence Scramble | sentence-scramble.html | sentence-scramble/ |
| Sentence Cloze | sentence-cloze.html | sentence-scramble/（practiceType SENTENCE_CLOZE） |
| Sentence Building | sentence-building.html | follow-pattern/（SENTENCE_BUILDING） |
| Sentence Response | sentence-response.html | follow-pattern/（GUIDED_RESPONSE） |
| Comprehension Quiz | ../v17-comprehension-quiz-generate/student-baseline.html | mc/（v17 已做，@6e3134d1） |
| Open-ended Questions | open-ended.html | qa/ |

ESL 的 ESL_MIRRORING、ESL_SPELLING、READING_CHALLENGE_MIRRORING 不在中文模組範圍，沒做。

## 查到的、沒畫的

各頁檔頭註解列了出處、現行行為與無法確認的地方。共通的：
1. 中文練習一律照 V2 評分畫（分數＋每字音高圖、沒有星星）；音高曲線要登入抓音高檔，畫的是照聲調形狀的近似。Sentence Building／Response 的回饋卡照產品仍有星星。
2. 圖片（單字圖在 S3／CDN）、音檔都拿不到，用灰框、只畫按鈕狀態。
3. 分數、評分項目名稱、AI 回饋文字、最多試幾次都是後端給的，畫的是佔位。
4. 殼：Vocabulary、Scramble／Cloze 是產品的全螢幕練習型別（dashboard/layout.js），頁首藏起來；Follow Pattern 不是，所以外框頁首和練習自己的頂列並存（畫面兩個頭像）——待實機對。
5. 照產品畫出來、看起來像產品本身的問題：Content Mirroring 左欄打開時收合鈕蓋住 Pinyin 開關字；Vocabulary List 收起時箭頭被切、打開時卡片被擠到約 316px。
6. 沒畫：載入骨架、載入失敗、Practice outdated／麥克風檢查等共用對話框、點字查詢的完整字典資料（Content Mirroring 有畫）、慶祝動畫。

## Change log

| 日期 | 改了什麼 | 說明 |
|---|---|---|
| 2026-12-02 | **Comprehension Quiz 結果頁之後重練**：result-proposal type=cq 一般版也走三關檢查、Improve my score 只算沒過的 Open answer（`cqImproveHref`）、`&noisy=1` 清單頂端提醒、`&cap=`；timer-proposal 的 Redo／跟讀加 Improve 佇列（`&improve=answer,grammar,pron&fixed=…`，Next question／Back to results）、`&timer=0` 回一般版結果頁、`&cap=` | 使用者「Comprehension Quiz 照剛剛結果頁的修改」 |
| 2026-12-02 | **重練不限次數、最高 90（老師可改）**：結果頁之後的單句 Practice、Improve my score 不限次數、不放 Attempt、一直有 Try again；重練分數最高到 CAP（`&cap=80…100`，預設 90），留最高分；Sentence 模式 Improve 評完一定能 Next sentence；Max tries 只管第一輪 | 使用者「Improve 的次數改成無限，但是最高就是 90（老師需要可以修改最高分）」 |
| 2026-12-02 | Sentence 模式拿掉 *Listen to the sentence.*、*Tap the mic and repeat the sentence.*（播中文、待錄、倒數、評分失敗都不放）；兩種模式只剩先聽英文一句提示 | 使用者「一句一句練的引導句也拿掉」 |
| 2026-12-02 | **PM 題回覆畫進 Content Mirroring**：結果頁清單頂端吵雜提醒（`&noisy=1`）、右欄計數底下 My recording 聽整篇錄音；單練待錄句子左邊綠色播放鈕放標準音；新分數留最高分（這次較低＝只放這次分數＋灰色 Best N，`&lower=1`）；交了之後再練出新分數，Sent 變回 Submit to Teacher 要再交；統一結果頁 Improve 只在 `type=cm` 出現 | 使用者以 PM 身分逐題回 |
| 2026-12-02 | **Content Mirroring Improve 流程補完**：兩張流程總覽（mirroring-flow／mirroring-sentence-flow）多一段 Improve my score（依序練第 1 句 → 評完 Next sentence → Try again 照平常 → 最後一句 Back to result → 練完回結果頁）＋「沒交就按返回」一格；Sentence 模式 Improve 時頂端只剩要練的句方塊、上方有 Back to result 可中途停、Attempt 從 1 起算（第一輪已用掉一次）；Whole passage 多 `&improved=1` 深連結（低分句 +20、全部 Done well 時 Improve 收起、Submit 變綠） | 使用者「把 Content Mirroring Improve 的流程畫完」 |
| 2026-12-02 | **結果頁改版（統一結果頁＋Content Mirroring 兩種模式）**：①左右對調——左邊清單、右邊熊貓＋分數＋按鈕（窄螢幕分數仍在上）；②按鈕改三顆，由上到下 **Improve my score**（綠，有 Need practice 才出現）→ Submit to Teacher（有 Improve 時白底）→ Practice again；③Back to Assignment List 改成清單標題列最左邊的圓形箭頭，還沒交就按跳提醒框「Leave without submitting to your teacher?」Leave／Stay（產品沒有，新增）。Improve＝依序只練 Need practice 的句子：Whole passage 在 mirroring-proposal 內走單練、標題 Improve my score · 1 of 2、練完一句 Next sentence、最後一句 Back to result；Sentence 模式從 result-proposal 帶 `&improve=` 進 mirroring-sentence-proposal（結果頁 10 句照文字對到 18 句的句號），最後一句回 `result-proposal.html?type=cm&improved=1`（低分句 +20、列上標 ↑）。列上小 Practice 留著。其他練習 Improve 按鈕先出現、重做錯題流程下一輪畫。待問：重練後分數蓋掉舊的還是取最高；交出後還能不能 Improve、改了老師看到哪個；Improve 用的是不是同一個 Attempt 次數 | 使用者 12/2 逐題定 |
| 2026-11-30 | result-proposal.html 多 `&v18=1`（只對 `type=oe`）：名稱 Free response、題目換成 v18 學生端的五題（只剩 Extension、不掛標籤）、You said／建議說法跟著換。v18 student-proposal 交卷後接這裡。改前備份 scratchpad v26-result.pre-v18.html | 使用者「都一起改成可愛版本試試看」（v18 學生端） |
| 2026-11-24 | **統一起始頁（start-proposal.html，`?type=`）**：九種練習都有起始頁（Vocabulary Quiz、Comprehension Quiz 現行沒有，新加）。①現行起始卡＋v17 Timer 開始頁合併：型別小標籤 → 專案名大字 → 副標 → 統計（題數＋約幾分鐘；Timer 時 Finish in N min）→ 有規則才出現 Before you start → 老師開學生自選才出現的 Pinyin／Translation 開關 → You’ll need（要錄音＝Microphone、只聽＝Headphones）→ Start → Back to Assignment List ②照學生端設計系統（Fredoka＋Nunito、#12A150、20px 卡、toy press 按鈕）③外框重新設計：起始頁不要頁首、不要進度條，練習區整塊是 Word Game 場景圖、霧白卡置中、阿大從卡上緣探出 ④專案名大、練習名小（放在型別小標籤裡） | 使用者「全部的起始頁現在有統一嗎」→「先統一並且都要有起始頁」，四條一次定（兩個合併／用學生設計系統／外框重新設計／專案名大）。待定：Sentence 類標籤色（設計系統沒有，借老師端粉紅）；兩種 Quiz 的副標是新寫的；Start 按鈕是否保留麥克風圖示（現在統一拿掉，改在 You’ll need 講） |
| 2026-11-24 | 起始頁的底從 Word Game 地圖改回現行起始卡那張圖示花紋（vocab-practice-bg.svg，#E8EEF4 底）；地圖版留在 `&bg=map` 對照 | 使用者「如果底不要是地圖而是原本的 emoji 那張呢」 |
| 2026-11-24 | **統一結果頁（result-proposal.html，`?type=`）**：跟起始頁同一套 token（圖示花紋底、霧白卡、阿大、Fredoka 大數字、toy press 按鈕），不要頁首、進度條。由上到下：型別標籤 → 專案名 → 一句結果（*3 of 10 sentences need practice*／*All 8 words done well!*）→ 大分數 /100（≥80 綠、60–79 琥珀、<60 珊瑚紅；口說類 Average score、其他 Score）→ 兩顆計數（Done well／Need practice；選擇題 Correct／Wrong）→ 清單（需要練習的排前面、預設只露那些、Show all N）→ Submit to Teacher → Practice again → Back to Assignment List。星星全拿掉；Comprehension Quiz 開 Timer 時 Submit 換成 *Sent to your teacher*；Open-ended 從蓋在練習上的對話框改成整頁 | 使用者「用這個 token 設計全部的結果頁」，三條定：保留學生自己按 Submit to Teacher、九種都有 Practice again、每列一個分數需要練習的排前面。待定：Scramble／Cloze 每句分數怎麼算（後端）、選擇類「need practice」的說法、全部通過時阿大換第 2 張圖 |
| 2026-11-24 | 結果頁再改：**拿掉阿大**；清單**全部列出**（Need practice／Done well 兩段，選擇題 Wrong／Correct）；口說類每列多一條**我的錄音波形**（播放鈕＋長條＋秒數＋右邊原音），低分那段長條標琥珀／紅；點一列展開**完整結果**（需要練習的預設展開，`&open=all` 全開）：Mirroring＝每個字的分數色塊＋一句提示；Scramble／Cloze＝第一次排的（放錯的標紅）＋正確句＋試了幾次；選擇題＝Your answer／Correct answer；Building／Response／Open-ended／Open answer＝You said＋評分項目勾叉＋Try saying it like this。Show all 收合拿掉 | 使用者「需要有波型圖跟完整結果，最後不用熊貓」（會議 🟡「波形圖：需加入波形圖」）。波形、每字分數、評分項目都是假資料；真資料要後端給每次錄音的音檔與逐字分數 |
| 2026-11-24 | 結果頁改成**寬版兩欄**：左欄（300px、黏住）型別標籤、專案名、一句結果、大分數、兩顆計數、Submit to Teacher／Practice again／回列表；右欄結果清單。口說類的波形改成**產品的音高圖**（照 content-mirroring.html 的 pitchChart＋WordFeedback：每個字一欄、你的錄音實線對原音虛線、需要加強的字自動選起來，底下 Tone／Sounds／Word not detected 卡，可點字切換）；Open-ended／Open answer 在 You said 底下放同一張圖 | 使用者貼產品音高圖截圖「這種圖，然後不用限制在直式，可以是寬的」。曲線照聲調形狀畫的近似 |
| 2026-11-30 | **Comprehension Quiz Timer 的 Part 2 口說加 How to answer 指引**（照 v18 學生端）：題卡底下三步——1 Read the question（You can check the article on the left.；題目只聽時是 Listen to the question／Wait until it finishes playing.）2 Record your answer（Tap the mic. Each try can be up to 45 seconds.；錄音中換成 Tap Stop when you finish. It stops at 45 seconds.）3 Play it back and submit（Re-record as many times as you like, then tap Submit answer.）。現在那步亮、做完打勾；每步一色：藍／珊瑚／綠。Part 1 考卷沒加。改前備份 scratchpad v26-timer.pre-guide.html | 使用者「Comprehension Quiz 也放入引導」 |
| 2026-11-30 | **Timer 分成兩個 demo**：深綠條多 Demo 切換（一般｜只有聽力 `&art=listen&audio=1`，課文、題目都只能聽），各自一整組狀態連結、點了留在自己那組。只有聽力那組從開始頁、開頭自動播課文、考卷、剩 30 秒、時間到、Part 1 交出、Part 2 播題／開始錄／錄音中／錄好了到交卷；一般那組留「考卷（課文只聽、題目有字）」當變化。改前備份 scratchpad v26-timer.pre-listendemo.html | 使用者「把只有聽力的也獨立一個 demo」 |
| 2026-11-30 | **只有聽力的考卷多引導、播放鈕分開長相**：課文播放器改藍色（ARTICLE 小標、藍色播放鈕、藍耳機次數）；題目播放改綠色「說話的人」圖示＋Listen to the question＋喇叭次數。課文播放器底下加 How to answer 三步：1 Listen to the article（藍，You can play it N times. The words are not shown.）2 Listen to each question（紫，Each question has its own N plays.）3 Choose your answers（綠，You can change them until time is up.）；聽過課文、聽過題目或答過、全部答完就依序打勾，下一步亮。改前備份 scratchpad v26-timer.pre-listenguide.html | 使用者「讓英聽的多引導、不要都是一樣的 icon」 |
| 2026-11-30 | **題目播放改成有字的按鈕**：原本大圓圖示＋標題＋喇叭＋次數膠囊疊成一柱，看不出哪個能按。改成一顆綠色實心按鈕「▶ Play question」（播放中變珊瑚 Playing…、用完變灰停用），旁邊一行喇叭＋N plays left 當資訊。考卷、Part 2 口說都改。聽力指引第 2 步說明改 Tap Play question. Each question has its own N plays.。改前備份 scratchpad v26-timer.pre-qbtn.html | 使用者截圖「看不出來是要按哪個」 |
| 2026-11-30 | **開頭自動播課文那一頁**：拿掉 Project Content 標題（左邊改用跟考卷同一個課文欄）；右邊不再是「Listen to the article / The questions appear when it ends.」卡，直接顯示考卷題目，但先鎖住（淡掉、不能按），課文播完計時開始才能作答。demo 播完鈕搬到課文播放器底下；只有聽力時左邊也有 How to answer（第 1 步亮）。改前備份 scratchpad v26-timer.pre-listenscreen.html | 使用者截圖「不需要 Project Content、右邊直接顯示問題」 |
| 2026-11-30 | 修：課文還在播（開頭自動播、或學生按了正在播）時，聽力指引亮第 1 步 Listen to the article，不打勾 | 使用者截圖「這個應該是 Listen to the article」 |
| 2026-11-30 | **How to answer 改成一句提示（使用者選 A）**：拿掉 1-2-3 清單、標題、步驟號、打勾，原位置只放一行：彩色圓圖示＋一句現在要做什麼，換狀態就換句。顏色：聽＝藍、看題＝紫、錄＝珊瑚、送出／作答＝綠。CQ 口說：播題 Listen to the question.／待錄 Tap the mic to record. Up to 45 seconds.／錄音中 Tap Stop when you finish.／錄好 Play it back. Re-record, or tap Submit answer.；只有聽力考卷：課文播放中 Listen to the article. The timer starts when it ends.（播放器底下同一句膠囊拿掉）／還沒聽課文 Listen to the article first.／還沒答 Tap Play question to hear each question.／答一部分 Choose your answers. You can change them until time is up.／全答完 All answered. Tap Submit Part 1 when you’re ready.。 改前備份 scratchpad v26-timer.pre-hint.html | 使用者「How to answer 引導句重新設計、太雜、不用 1-2-3 而是更換提示詞」→ 選 A |
| 2026-11-30 | **拿掉 demo：播完 按鈕**（開頭自動播課文、Part 2 題目只聽兩處）；原型改成自己播完：課文 6 秒後進考卷、題目 3 秒後可以錄。改前備份 scratchpad v26-timer.pre-nodemo.html | 使用者「demo：播完 按鈕拿掉」 |
| 2026-11-30 | **Part 2 錄音中不再有大圓麥克風**：改成平的狀態條（紅點閃＋Recording＋跳動音條，淡珊瑚底、沒陰影、不能按）；底下唯一的按鈕 Stop 改珊瑚色實心。改前備份 scratchpad v26-timer.pre-recind.html | 使用者截圖「上面那顆太像按鈕」 |
| 2026-11-30 | 錄音中不放提示句（拿掉 Tap Stop when you finish.；畫面上已經有 Recording 狀態條和 Stop 鈕） | 使用者「拿掉 Tap Stop when you finish.」 |
| 2026-11-30 | 修 **Time’s up** 看不清楚：卡片被考卷大面板的「卡片透明」規則吃掉、跟底下糊在一起。改成實心白卡（圓角 28、深落影）、遮罩加深加糊；沙漏、標題、說明放大。改前備份 scratchpad v26-timer.pre-tu.html | 使用者截圖「這頁看不出來」 |
| 2026-11-30 | 總覽「提案」欄加 v17 學生端提案（`../v17-comprehension-quiz-generate/student-proposal.html`） | 使用者「v17 的提案也放在這裡」 |
| 2026-11-30 | timer-flow.html 吃 `?src=v17`：每格換成 v17 原樣式 student-proposal.html（標題跟著換、結果格接 v17 自己的完成頁）；總覽 v17 卡改連 `timer-flow.html?src=v17` | 使用者「也要一頁一頁的 flow」 |
| 2026-12-01 | 拿掉 v17 原樣式流程：總覽 v17 卡刪掉、timer-flow.html 不再吃 `?src=v17` | 使用者「把原本 v17 的 flow 拿掉」 |
| 2026-12-01 | 新增 free-response-flow.html：v18 Free response 學生端新設計一格一格排（開始 → 聽題、待錄、錄音中、錄好、評分中 → 評分、分數低、AI 追問、追問評分 → 下一題、求助、看其他題 → 結果頁，共 14 格），上方切換有專案／沒有專案（`?proj=0`）；總覽「提案」欄加一張卡 | 使用者「把 v18 Free response 的新設計放進來並作成 flow」 |
| 2026-12-01 | 新增 mirroring-proposal.html：v22 Whole passage 學生端（規則不變）套學生端設計系統——頂列 CONTENT MIRRORING＋練習名＋1–6 句方塊＋熊貓、霧白大面板、引導提示一句換顏色（聽藍／錄珊瑚／回聽綠，錄音中不放）、播放條藍色＋PASSAGE 小標、錄音中改平的狀態條＋Stop、開始卡熊貓＋型別小標；結果頁與完成卡用 v22 自己的、只換樣式。另加 mirroring-flow.html（12 格）＋總覽「提案」欄一張卡 | 使用者「v22 學生端也套上新的學生端 UI 然後放在 v26 裡」；定案：v26 開新檔、保留 v22 結果頁 |
| 2026-12-01 | mirroring-proposal：Read the passage 的四個畫面（輪到你、錄音中、錄好了、評分中）頂列拿掉 1–6 句方塊 | 使用者「Read the passage 上半部應該就不會有題號」 |
| 2026-12-01 | mirroring-proposal 結果頁改成跟 v26 統一結果頁一樣：左邊熊貓（Starry eyes）＋型別（Content Mirroring 橘）＋平均大分數＋Done well／Need practice＋Submit to Teacher／Practice again／Back；右邊每句一列、Need practice 排前面、低於 80 的列有 Practice（單練規則不變）、點一列展開 V2 一字一欄。原本的平均總結條、My recording／Redo／End Practice、完成卡都拿掉；?screen=done 改成已交（Sent to your teacher）。開始卡型別小標跟著改成橘色 mic，跟統一起始頁／結果頁一致 | 使用者「改成跟一樣的結果頁」（附統一結果頁截圖） |
| 2026-12-01 | mirroring-proposal 結果頁左邊拿掉 Done well／Need practice 兩顆計數（分數底下直接接按鈕） | 使用者截圖「拿掉」 |
| 2026-12-01 | mirroring-proposal 先聽英文（Understand the meaning）：點任一句英文就從那句接著播（可往前、往後跳）；提示改成 Listen to the English meaning first. Tap a sentence to jump to it. | 使用者「先聽 Understand the meaning 的時候可以跳句」 |
| 2026-12-01 | mirroring-proposal 聽中文整篇也能點句跳（錄音時的提詞機不行）；提示改成 Listen to the passage. Tap a sentence to jump to it. | 使用者「只有中文的時候也可以」 |
| 2026-12-01 | mirroring-proposal 結果頁左邊 Done well／Need practice 兩顆計數加回來 | 使用者截圖「把這個元件加回來」 |
| 2026-12-01 | mirroring-proposal 結果頁 Done well 的句子也有 Practice（每一句都能單練，不再只限低於 80）；流程頁、總覽說明同步 | 使用者「Done well 也可以 practice」 |
| 2026-12-01 | mirroring-proposal 結果頁：Done well 的句子列上不放 Practice，點開展開後才在底下右邊出現；Need practice 的照舊放在列上 | 使用者「Done well 的 practice 做在點擊展開後」 |
| 2026-12-01 | mirroring-proposal 結果頁展開一句＝產品每句的 V2 回饋（照 develop d85245c8 的 V2FeedbackPanel／StudentPitchChart／WordFeedback）：結論＋字數＋N / 100、每詞一欄＋音高圖（Your recording／Model pronunciation）、點詞看詞卡（Compare、Tone 卡 Your tone／Target tone、Sounds 卡、Word not detected、Great pronunciation!）；預設選第一個有問題的詞；超過 6 個詞每詞 56px 左右捲、選中的詞自動捲進來。畫法整段照 result-proposal.html，曲線是聲調形狀的近似 | 使用者「應該都有波型圖？」→「好」 |
| 2026-12-01 | mirroring-proposal 單練待錄：不再出現狀態圓點與結論列（只留字色＋拼音）；錄音鈕底下兩顆並排 My last try（放整篇錄音裡這一句那段，沒錄音就假播）＋ Listen to the reader；提示改成 Play your last try and the reader, then read it again.（新分數那頁照舊有圓點） | 使用者「重新練的那頁不用再出現一次狀態圓點、要可以播一次自己原本唸的、跟引導再念一次」 |
| 2026-12-01 | mirroring-proposal 單練次數照 Attempt：每句最多 3 次＝整篇唸過的次數＋這句單練的次數，單練頁標題列顯示這句的 Attempt n / 3；用完後新分數頁沒有 Try again、結果頁那句的 Practice 變灰不能按。單練待錄拿掉提示句，Listen to the reader 移到課文卡左上（Last score 在右上），My last try 留在錄音鈕底下 | 使用者「重練的次數照 Attempt 次數」「拿掉 Play your last try…、把 Listen to the reader 往上擺」 |
| 2026-12-01 | mirroring-proposal 單練新分數頁重排：上方置中 NEW SCORE ＋ 舊分數劃掉 → 新分數大字（72px、三階色）＋ 綠色 +20；底下接跟結果頁展開一樣的 V2 回饋（結論＋字數、音高圖、詞卡，分數不重複）；拿掉 New score 那行說明句 | 使用者「重新結果這頁重新排列、讓分數提高醒目一點、然後重新出現折線圖」 |
| 2026-12-01 | mirroring-proposal 新分數頁拿掉中間那層框（包住 Good job!、音高圖、詞卡的那圈），外框與音高圖、詞卡的框留著 | 使用者「拿掉中間的框」 |
| 2026-12-01 | mirroring-proposal 新分數頁：NEW SCORE＋60 → 80＋+20 移到課文卡外面、標題列正中間（大字 72→60px），卡裡直接從 Good job! 開始 | 使用者「New score 往上擺」 |
| 2026-12-01 | mirroring-proposal 新分數頁重排間距：分數改成標題列下獨立一列（不再浮在標題列上、56px）、上方 Back to result 拿掉（底部有同名主按鈕）、卡內結論列／音高圖／詞卡各段 16、卡片內距 20/24 | 使用者「重新排列這頁間距」 |
| 2026-12-01 | mirroring-proposal 新分數頁拿掉結論列（Good job!／N words to review），卡片直接從音高圖開始 | 使用者「不用 Good job! 5 words to review」 |
| 2026-12-01 | mirroring-proposal 新分數頁拿掉外層課文卡框，音高圖與詞卡直接放在大面板上（各自的框留著） | 使用者「拿掉外層容器」 |
| 2026-12-01 | mirroring-proposal 新分數頁拿掉標題 Sentence 4 of 6（右上 Attempt／齒輪留著） | 使用者「Sentence 4 of 6 也拿掉」 |
| 2026-12-01 | mirroring-proposal 新分數頁：詞卡改成一張，列出所有有錯的詞（紅、灰、黃，照句子順序、虛線分隔），音高圖不選詞、不能點，拿掉 Tap a word for details. | 使用者「詞卡一張，有錯的都全部展示，不用點擊後再換」 |
| 2026-12-01 | mirroring-proposal 新分數頁：分數（NEW SCORE＋60 → 80＋+20）移到跟 Attempt 同一排正中間；修好 Tap a word for details. 沒藏起來（選擇器權重不夠） | 使用者「把分數往上移，跟 Attempt 同一排」 |
| 2026-12-02 | 新增 mirroring-sentence-proposal.html：Content Mirroring 的 Sentence 模式（一句一句，流程照現行）套學生端設計系統——頂列 CONTENT MIRRORING＋練習名＋18 個句方塊（28px）＋熊貓、霧白大面板、開始卡熊貓＋橘色小標、句卡眉標換成一句提示（英文藍／中文藍／待錄珊瑚／錄好綠）、錄音區重複說明拿掉、錄音中狀態條＋Stop、左欄淡綠、按鈕 toy press、交卷接統一結果頁 type=cm；從 content-mirroring.html 複製、基準檔不動。總覽提案欄加一張卡；v22 spec 補 3.10、M8 | 使用者「學生端不是 Whole passage 的 UI 樣式也畫出來」 |
| 2026-12-02 | 新增 mirroring-sentence-flow.html：Sentence 模式 12 格（起始頁 → 準備中、先播英文、播中文、待錄、錄音中、錄好了、評分中 → Try again!／Good job!／最後一句 → 統一結果頁）；總覽那張卡改連流程頁、v22 spec 第 1 節加連結 | 使用者「也畫成 flow」 |
| 2026-12-02 | **Comprehension Quiz Timer：Open answer 三關檢查**。timer-proposal：Part 2 錄好了多收音不佳黃色提醒（`&noisy=1`）、最後一題 Submit → 評分中（Answer／Grammar／Pronunciation 三步＋進度條，4 秒進結果頁）、Redo 畫面（`?screen=redo`，REDO 標籤、Up to 90、錄 → Submit → Pass 90／Fail）、跟讀畫面（`?screen=shadow&kind=grammar|pron`：修正句＋英文說明／mirroring）。result-proposal（type=cq&timer=1）：Open answer 改 Pass／Fail＋分數、展開顯示三關（過綠、沒過紅、沒跑灰）與第一個沒過那關的回饋（Answer：要回答的兩點＋建議答案；Grammar：錯的地方波浪線、英文說明、修正句、Say the correct sentence；Pronunciation：音高圖＋Practice with mirroring），沒過的有 Redo；`&fail=answer|grammar|pron`、`&redo=pass`（重做通過 90、分數重算） | 使用者需求「需要加入一個機制」＋一題一題定 |
| 2026-12-02 | Answer 沒過的 demo：timer-proposal Redo 沒過可以指定哪關（`&rfail=answer|grammar|pron`，Fail · Answer 等）、devbar 多「Redo 又沒答對」；timer-flow 多一段「Answer 沒過」四格（結果·Answer 沒過 → Redo → Redo 又沒答對 → Redo 通過） | 使用者「畫出 Answer 也沒有答對的 demo」 |
| 2026-12-02 | **正確答案出來了就只給 Say the correct sentence**：結果頁 Answer 沒過（有建議答案）、Grammar 沒過（有修正句）都只剩一顆綠色 Say the correct sentence，Redo 拿掉；Answer 沒過的跟讀唸建議答案（timer-proposal `?screen=shadow&kind=answer`，標 SAY IT RIGHT、Suggested answer）；Pronunciation 沒過照舊 mirroring＋Redo。timer-flow 的「Answer 沒過」改成結果 → 跟讀建議答案 → 跟讀通過 | 使用者「如果正確答案出來了，就只給 Say the correct sentence」 |
| 2026-12-02 | **三種沒過都在同一份 demo**：結果頁（type=cq&timer=1）Open answer 四題——Q8 通過、Q9 Answer 沒過、Q10 Grammar 沒過、Q11 Pronunciation 沒過（`&fail=` 拿掉；`&fixed=answer,grammar,pron` 那幾題換成 Pass 90）；timer-proposal 跟讀／Redo 依題目換內容（Q9 建議答案、Q10 修正句＋英文說明、Q11 mirroring／Redo），通過後回結果頁帶 `&fixed=`；timer-flow 改成 結果 → Q9／Q10／Q11 各一段 → 全部補過 | 使用者「三種沒過的情境都要在 demo 出現」 |
