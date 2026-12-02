# v27 — Multiple Program Selection

- **來源**：Lark「Multiple Program Selection」（11/09 會議）https://wfjgwvu9k4c.sg.larksuite.com/wiki/NTiuwUCCSiqywjkw24Ilps4qgKe
- **網址**：https://dahua-dash-dev.web.app/school/program/ 、 https://dahua-dash-dev.web.app/school/classroom/
- **程式碼基準**：dahua-dash `origin/develop` @ `47392946`（2026-11-24）
- **檔案**：`spec.html`（13 節：§2 是提案 demo 總結＋要問工程 E1–E6，§3 起是 Lark 文件整理）、`program-baseline.html`、`classroom-baseline.html`（現行複刻，狀態用網址參數切，參數列在各檔底部說明條和檔頭註解）
- **狀態**：第一輪提案（Program Selector）；未 commit、未部署
- **提案檔**：`program-proposal.html`、`classroom-proposal.html`＝基準＋`program-switcher.js`。參數 `?pg=c27|s27|c26|sp`、`&open=1` 清單打開、`&one=1` 只有一個 Program

## 查到的現況（詳見 spec §10）

- 沒有 Program 切換器；登入挑學校裡第一個可用的 Program，session 固定。老師畫面上看不到 Program 名稱和狀態。
- Suspended／Pending 現在是擋登入（只在沒有任何可用 Program 時），不是唯讀。
- Clone Project（單選 Target Language、勾 QB／Practice）和 Clone Practice 已經有，但只複製到目前的 Program。
- Classroom 只有新增、編輯、刪除，沒有沿用或封存。
- 可能的 bug（推的、沒實測）：挑的是學校第一個 Active Program，不是這個人所在的，多個 Active 時角色可能判錯。

## 基準檔照程式畫的怪處

- Program：班導看得到 Status 開關但按了沒反應；Deactivate 確認框文字是「Deactivate undefined?」；Teachers 卡只算 Class Teacher、副標卻寫 Including 1 coordinator；Spanish 時 Edit students 下拉仍是簡繁中文。
- Classroom：Total Students Enrolled 同一個學生在兩班會算兩次。

## Program Selector（2026-11-24 使用者定的）

1. 位置：側欄頂端、Logo 下面
2. 清單：上面一段 Active，下面一段 Past programs（Suspended）
3. 只有一個 Program：顯示名稱和狀態，不能點
4. 切換後一律回 Dashboard（原型沒有 Dashboard 提案，demo 先回 Program 頁）
5. Suspended：內容容器最上面一條黃色 warning Alert（同 Program 頁超席位那款）*{name} is suspended · View only*，不能做的按鈕灰掉
6. 登入預設上次用的；第一次或上次那個已 Suspended → 自己所屬的第一個 Active
7. 先只做老師端（Class Teacher、Coordinator、School Admin）；學生端等 Learning Journey 一起談

### 我推斷的、待確認

- Suspended 時 Program／Classroom 頁灰掉哪些：我灰了 Import Users、Edit Students、列上的編輯／移除／狀態開關、Create Classroom、Invite Students、班級卡選單的 Manage Students／Invite／Edit／Delete；Pending Invites 留著。文件 4.3 只講內容和作業，沒講 Program 管理。
- Pending（還沒開始的 Program）要不要進清單：等 PR-05。
- 清單排序：照 mock 寫死，規則沒定（年份新的在上？）。

## Choose from Existing Content（2026-11-24 使用者定的，先畫 Projects）

檔案：`projects-baseline.html`（現行 /dashboard/projects 複刻，含 Clone Project、Cloning Project Bundle）、`projects-proposal.html`＝基準＋`program-switcher.js`＋`choose-existing.js`。參數 `?ce=choose|pick|set|progress|done`、`&sel=x1,x2`、`&tl=cn,tw`、`&fail=1`、`&applied=1`（完成後回列表）、`&pg=s27`（目的地是 Spanish）。

1. 入口：按 New Project 先選 Create new／Choose from existing content
2. 挑選：左欄 Program（Active／Past programs），右欄內容＋搜尋，可多選，換 Program 已勾的保留
3. ~~Target Language 整批多選~~ → 11/24 改 B 案：每個 Project 各自選，在 Project 卡右邊的語言下拉（zh-CN／zh-TW／Each student’s setting，預設沿用原本的、標 current）；Each student’s setting ＝ 一份 Project，學生看到簡或繁照學生 profile 的 targetLanguage（同 v18 用詞）。不是中文的 Project、或目的地是 Spanish，不能轉，只顯示語言標籤
4. Project 底下的 Practice 照現行 Clone：預設全勾、可取消（QB 已拿掉，見下）
5. 列上現有的 Clone 不動
6. 複製後：沿用現行 Cloning Project Bundle 進度框 → Close 回列表、新的排最上面

### 我推斷的、待確認

- 左欄不列目前所在的 Program（同 Program 複製走列上的 Clone；也避開 CR-07 重複複製）。
- 目的地是 Spanish 時語言一律顯示 es-MX、不能選；中文內容搬到 Spanish 會變什麼（CR-02／CR-08）沒畫。
- Each student’s setting：現在每個 Project 只有一個 targetLanguage，要改後端（Project 不綁簡繁、播放時照學生設定轉）→ 待問工程；列表上語言 chip 寫 Each student’s setting。
- 名稱沿用原名，不加 copy。
- Practice List 的 Choose from existing 同一套，還沒畫。

## Choose from existing · Practice List（2026-11-24 使用者定的）

檔案：`practice-baseline.html`＋`practice-mock.js`（現行 /dashboard/practice 照 47392946 複刻：狀態分頁、兩行班級狀態、Choose Practice Type、Clone snackbar）、`practice-proposal.html`＝基準＋`program-switcher.js`＋`choose-existing.js`（`data-mode="practice"`，跟 Projects 同一支）。參數同 Projects（`&sel=a1,a5` 等）。

1. 入口同 Projects：New practice 先選 Create new／Choose from existing content；Create new ＝ 現行 Choose Practice Type
2. 挑選：左欄 Program、右欄 Practice（名稱、原本掛的 Project、型別、語言），可多選
3. 設定：每個 Practice 一列，型別＋語言下拉（同 Projects B 案）
4. **複製過來的 Practice 不掛 Project**：列表卡片沒有 Belongs to（產品沒 project 也沒題庫時就不畫這段）
5. 複製後：進度框標題 Cloning Practices → Close 回列表、新的排最上面（現行 Clone Practice 只跳 snackbar、跳去編輯頁；一次多個沿用 Projects 的進度框）

### 我推斷的、待確認

- 不掛 Project 要問工程：現在語音、拼音、評分語言都從 Project 查（同 v18 待問 ①–④、⑥）；Mirroring 類要課文，沒 Project 時內容存哪。
- 目的地是 Spanish 時，中文才有的型別（Sentence Cloze 等）搬過去怎麼辦，同 CR-08，沒畫。
- 原型挑選清單的假資料不分目的地，Spanish 頁看到的列表卡片仍是中文的。

## 先拿掉 Question Bank 的概念（2026-11-24 使用者定的）

只動提案頁，基準照現行不動：
- 側欄拿掉 Question Banks（Program／Classroom／Projects 三張提案頁）
- Projects 卡片和列表只剩 Practice 數，不顯示 QB 數
- 列上的 Clone 對話框拿掉 Question Banks 區塊和「Required by a selected practice」鎖定
- Choose from existing：挑選列只寫 Practice 數；設定頁每個 Project 只列 Practices；完成數只算 Project＋Practice
- 待問工程：QA／MULTIPLE_CHOICE 現在要靠 QB 才有題目，拿掉後題目存在哪裡（同 v16 拿掉題庫的方向）

## Change log

| 日期 | 改了什麼 |
|---|---|
| 2026-11-24 | 開版：spec、兩張基準 |
| 2026-11-24 | 第一輪提案：老師端 Program Selector（七條定案見上） |
| 2026-11-24 | Suspended 提示改成內容容器裡的黃色 warning Alert（原本是頁頂灰條） |
| 2026-11-24 | Projects 基準；Choose from existing 提案（六條定案見上） |
| 2026-11-24 | Target Language 從整批勾選改成每個 Project 各自選（B 案），預設沿用原本的語言 |
| 2026-11-24 | 語言下拉的 zh-CN + zh-TW 改成 Each student’s setting（照學生設定） |
| 2026-11-24 | spec 加 §2 提案 demo（Selector、Suspended、Projects、Practice、Target Language、拿掉 QB、E1–E6、待定）；§12 待定 CR-01／03／04／07 標上提案的答案 |
| 2026-11-24 | Practice List 基準＋Choose from existing 提案（Practice 不掛 Project）；choose-existing.js 改成兩頁共用、對話框樣式自帶 |
| 2026-11-24 | 提案頁先拿掉 Question Bank 的概念（側欄、卡片數字、Clone、Choose from existing） |
