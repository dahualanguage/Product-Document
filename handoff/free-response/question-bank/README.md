# 中文口說題庫（Ready-made questions 的資料）

Free response 第一步 **Ready-made questions** 讓老師勾的內建題，全部從這份題庫來。

| 檔案 | 給誰 | 內容 |
|---|---|---|
| `speaking-question-bank.json` | 程式 | 完整題庫：主題 → 小節 → 題目，欄位名稱照 commerce-api Question Bank |
| `speaking-question-bank.csv` | 人看、改 | 同一份資料攤平成一題一列；GitHub 上直接顯示成表格，也能用 Excel 開（UTF-8） |

一共 **2127 題**、12 個主題。

## 主題

| id | 主題 | 程度 | 類別 | 題數 |
|---|---|---|---|---|
| L1 | 入门基础 | HSK1-2 | basic | 77 |
| T1 | 食 · 食物和饮食 | HSK3-4 | theme | 235 |
| T2 | 衣 · 衣服和穿着 | HSK3-4 | theme | 179 |
| T3 | 住 · 住房和居住 | HSK3-4 | theme | 201 |
| T4 | 行 · 出行和交通 | HSK3-4 | theme | 162 |
| T5 | 育 · 教育和学习 | HSK3-4 | theme | 191 |
| T6 | 乐 · 娱乐和休闲 | HSK3-4 | theme | 197 |
| T7 | IB: Identities and Relationships（身份与关系） | HSK4-5 | ib | 178 |
| T8 | IB: Personal and Cultural Expression（个人与文化表达） | HSK4-5 | ib | 169 |
| T9 | IB: Globalization and Sustainability（全球化与可持续发展） | HSK3-4 | ib | 180 |
| T10 | IB: Fairness and Development（公平与发展） | HSK3-4 | ib | 179 |
| T11 | IB: Scientific and Technical Innovation（科学与技术创新） | HSK3-4 | ib | 179 |

## JSON 欄位

```
themes[]
  id            主題代號（L1、T1…T11）
  title         主題名
  shortTitle    短名
  level         程度（HSK1-2／HSK3-4／HSK4-5）
  kind          basic／theme／ib
  sections[]
    id          小節代號（T1.3）
    title       小節名（中文）
    titleEn     小節英文名；入门基础的小節沒有
    questions[]
      id                 題目代號（T1.3.7＝主題.小節.第幾題），這份檔案裡固定不變
      question           題目
      pattern            句型填空（例：我喜欢吃 ___，因为 ___。）；沒有就是 null
      suggestedAnswer    參考答案
      answerConditions
        requiredConditions     必要條件，學生的回答要全部做到
        notRequiredConditions  非必要條件，告訴批改的 AI 哪些不用要求
      grammarTag         帶的語法點（例：比、了）；大多數是 null
      manuallyEdited     true＝這題的內容有人手改過
```

`suggestedAnswer`、`answerConditions` 的形狀跟 commerce-api Question Bank 存的一樣，AI 批改看的是 `answerConditions`。

CSV 一題一列，欄位同上；兩組條件各自放一欄，多條之間用「 ｜ 」隔開。

## 放進 Free response 時怎麼處理

原型的 `starter-bank.js`（2139 題）就是照下面的規則從這份產出來的：

1. **不帶句型**：`pattern` 不顯示也不存，只用題目、參考答案、兩組條件。
2. **題目裡有「／」的拆開**：一個選項一題，參考答案和條件改成只對應那一句。例：「你有几个哥哥／姐姐／弟弟／妹妹？」拆成四題。
3. **題目有「……」的拿掉**：學生不知道要答哪個地方或東西。例：「……在哪里？」「我要买……」。
4. **重複的留一個**：例：「你今年多大？」在入门基础出現兩次。
5. **只有 1 題的小節併進相近的小節**：「食」裡有兩個。
6. **空的非必要條件補一條**：原本有 86 題是空的。
7. **入门基础的小節補英文名**：例：问候与礼貌 Greetings。

題庫是簡體；練習是繁體時要轉成繁體（誰轉見 HANDOFF.md「要問後端」）。拼音這份沒有，要另外產。

## 還沒定的

- 入门基础「问候与礼貌」幾題是打招呼（你好！、谢谢！、再见！），不是問答題：先留著。
