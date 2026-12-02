/* v26 Sentence Scramble／Sentence Cloze 假資料（sentence-scramble.html、sentence-cloze.html 共用）。
   句子取自 v17 mock 課文「我的一天」（v17 student-mock.js 的 segs，斷詞與拼音照抄）。
   欄位照產品 updatedArticleArray 每句：splitContent（斷好的詞塊，標點自成一塊）、splitContentPinyin（每塊一格，標點空字串）、
   contentTranslation；Cloze 多 cloze.blanks（要挖掉的 splitContent 位置＝教學點）與 cloze.distractors（老師打的錯誤詞）。
   distractorPinyin：錯誤詞沒有存拼音，產品在瀏覽器用 pinyin-pro 現算（safePinyin），這裡先寫死。 */
window.SCR_MOCK = {
  name: '我的一天',
  scramble: [
    { sc: ['我', '每天', '早上', '七点', '起床', '。'], py: ['wǒ', 'měi tiān', 'zǎo shàng', 'qī diǎn', 'qǐ chuáng', ''], tr: 'I get up at seven o’clock every morning.' },
    { sc: ['七点半', '，', '我', '骑', '自行车', '去', '学校', '。'], py: ['qī diǎn bàn', '', 'wǒ', 'qí', 'zì xíng chē', 'qù', 'xué xiào', ''], tr: 'At half past seven, I ride my bike to school.' },
    { sc: ['我家', '离', '学校', '不远', '。'], py: ['wǒ jiā', 'lí', 'xué xiào', 'bù yuǎn', ''], tr: 'My home is not far from school.' },
    { sc: ['下午', '我', '去', '图书馆', '看书', '。'], py: ['xià wǔ', 'wǒ', 'qù', 'tú shū guǎn', 'kàn shū', ''], tr: 'In the afternoon I go to the library to read.' },
    { sc: ['我', '十一点', '睡觉', '。'], py: ['wǒ', 'shí yī diǎn', 'shuì jiào', ''], tr: 'I go to bed at eleven.' },
  ],
  cloze: [
    { sc: ['起床', '以后', '，', '我', '先', '刷牙', '、', '洗脸', '，', '然后', '吃', '早饭', '。'], py: ['qǐ chuáng', 'yǐ hòu', '', 'wǒ', 'xiān', 'shuā yá', '', 'xǐ liǎn', '', 'rán hòu', 'chī', 'zǎo fàn', ''], tr: 'After getting up, I first brush my teeth and wash my face, then eat breakfast.', cloze: { blanks: [4, 9], distractors: ['再', '就'] } },
    { sc: ['我家', '离', '学校', '不远', '。'], py: ['wǒ jiā', 'lí', 'xué xiào', 'bù yuǎn', ''], tr: 'My home is not far from school.', cloze: { blanks: [1], distractors: ['从', '在'] } },
    { sc: ['我', '最', '喜欢', '中文课', '，', '因为', '中文', '老师', '说话', '很', '有意思', '。'], py: ['wǒ', 'zuì', 'xǐ huan', 'zhōng wén kè', '', 'yīn wèi', 'zhōng wén', 'lǎo shī', 'shuō huà', 'hěn', 'yǒu yì sī', ''], tr: 'I like Chinese class the most, because the Chinese teacher is very interesting.', cloze: { blanks: [5], distractors: ['所以', '但是'] } },
    { sc: ['我们', '打', '一个小时', '，', '打完', '篮球', '就', '回家', '。'], py: ['wǒ men', 'dǎ', 'yí gè xiǎo shí', '', 'dǎ wán', 'lán qiú', 'jiù', 'huí jiā', ''], tr: 'We play for an hour, and go home as soon as we finish basketball.', cloze: { blanks: [6], distractors: ['才', '再'] } },
    { sc: ['中午', '我', '在', '学校', '的', '食堂', '吃', '午饭', '。'], py: ['zhōng wǔ', 'wǒ', 'zài', 'xué xiào', 'de', 'shí táng', 'chī', 'wǔ fàn', ''], tr: 'At noon I eat lunch in the school cafeteria.', cloze: { blanks: [2], distractors: ['到', '从'] } },
  ],
  distractorPinyin: { 再: 'zài', 就: 'jiù', 从: 'cóng', 在: 'zài', 所以: 'suǒ yǐ', 但是: 'dàn shì', 才: 'cái', 到: 'dào' },
};
