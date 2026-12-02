/* v26 Vocabulary Mirroring 假資料（vocabulary-mirroring.html 用）。
   詞取自 v17 student-mock.js 的課文「我的一天」；例句照課文句子改短。
   形狀照 updatedArticleArray → parsePracticeCards：一個詞＝ 1 張詞卡（vocabulary）＋ 2 張例句卡（example1／example2），
   每張卡 content／splitContent（[詞, 拼音]）／contentTranslation。
   res：完成頁與「已練過」的卡用的 DAHUA_V2 sentenceResult（perfect／ok／retry），每張卡一個。 */
window.V26VOCAB = {
  name: '我的一天',
  words: [
    { w: '起床', py: 'qǐ chuáng', tr: 'to get up', ex: [
      { seg: [['我', 'wǒ'], ['每天', 'měi tiān'], ['早上', 'zǎo shang'], ['七点', 'qī diǎn'], ['起床', 'qǐ chuáng'], ['。', '']], tr: 'I get up at seven every morning.' },
      { seg: [['起床', 'qǐ chuáng'], ['以后', 'yǐ hòu'], ['，', ''], ['我', 'wǒ'], ['先', 'xiān'], ['刷牙', 'shuā yá'], ['。', '']], tr: 'After I get up, I brush my teeth first.' },
    ], res: ['perfect', 'ok', 'perfect'] },
    { w: '早饭', py: 'zǎo fàn', tr: 'breakfast', ex: [
      { seg: [['然后', 'rán hòu'], ['我', 'wǒ'], ['吃', 'chī'], ['早饭', 'zǎo fàn'], ['。', '']], tr: 'Then I eat breakfast.' },
      { seg: [['我', 'wǒ'], ['早饭', 'zǎo fàn'], ['吃', 'chī'], ['面包', 'miàn bāo'], ['。', '']], tr: 'I eat bread for breakfast.' },
    ], res: ['perfect', 'perfect', 'perfect'] },
    { w: '学校', py: 'xué xiào', tr: 'school', ex: [
      { seg: [['我家', 'wǒ jiā'], ['离', 'lí'], ['学校', 'xué xiào'], ['不远', 'bù yuǎn'], ['。', '']], tr: 'My home is not far from school.' },
      { seg: [['中午', 'zhōng wǔ'], ['我', 'wǒ'], ['在', 'zài'], ['学校', 'xué xiào'], ['吃', 'chī'], ['午饭', 'wǔ fàn'], ['。', '']], tr: 'At noon I eat lunch at school.' },
    ], res: ['perfect', 'perfect', 'ok'] },
    { w: '图书馆', py: 'tú shū guǎn', tr: 'library', ex: [
      { seg: [['下午', 'xià wǔ'], ['我', 'wǒ'], ['去', 'qù'], ['图书馆', 'tú shū guǎn'], ['看书', 'kàn shū'], ['。', '']], tr: 'In the afternoon I go to the library to read.' },
      { seg: [['图书馆', 'tú shū guǎn'], ['很大', 'hěn dà'], ['，', ''], ['也', 'yě'], ['很', 'hěn'], ['安静', 'ān jìng'], ['。', '']], tr: 'The library is big and also very quiet.' },
    ], res: ['perfect', 'perfect', 'perfect'] },
    { w: '面包', py: 'miàn bāo', tr: 'bread', ex: [
      { seg: [['我', 'wǒ'], ['很', 'hěn'], ['喜欢', 'xǐ huan'], ['吃', 'chī'], ['面包', 'miàn bāo'], ['。', '']], tr: 'I really like eating bread.' },
      { seg: [['妈妈', 'mā ma'], ['买', 'mǎi'], ['了', 'le'], ['两个', 'liǎng gè'], ['面包', 'miàn bāo'], ['。', '']], tr: 'Mom bought two loaves of bread.' },
    ], res: ['perfect', 'retry', 'ok'] },
    { w: '牛奶', py: 'niú nǎi', tr: 'milk', ex: [
      { seg: [['有时候', 'yǒu shí hou'], ['我', 'wǒ'], ['也', 'yě'], ['喝', 'hē'], ['一杯', 'yì bēi'], ['牛奶', 'niú nǎi'], ['。', '']], tr: 'Sometimes I also drink a glass of milk.' },
      { seg: [['我', 'wǒ'], ['每天', 'měi tiān'], ['都', 'dōu'], ['喝', 'hē'], ['牛奶', 'niú nǎi'], ['。', '']], tr: 'I drink milk every day.' },
    ], res: ['perfect', 'perfect', 'perfect'] },
    { w: '自行车', py: 'zì xíng chē', tr: 'bicycle', ex: [
      { seg: [['我', 'wǒ'], ['骑', 'qí'], ['自行车', 'zì xíng chē'], ['去', 'qù'], ['学校', 'xué xiào'], ['。', '']], tr: 'I ride my bicycle to school.' },
      { seg: [['骑', 'qí'], ['自行车', 'zì xíng chē'], ['十五', 'shí wǔ'], ['分钟', 'fēn zhōng'], ['就', 'jiù'], ['到了', 'dào le'], ['。', '']], tr: 'It only takes fifteen minutes by bike.' },
    ], res: ['ok', 'perfect', 'perfect'] },
    { w: '睡觉', py: 'shuì jiào', tr: 'to sleep', ex: [
      { seg: [['我', 'wǒ'], ['十一点', 'shí yī diǎn'], ['睡觉', 'shuì jiào'], ['。', '']], tr: 'I go to sleep at eleven.' },
      { seg: [['妈妈', 'mā ma'], ['说', 'shuō'], ['我', 'wǒ'], ['应该', 'yīng gāi'], ['早点', 'zǎo diǎn'], ['睡觉', 'shuì jiào'], ['。', '']], tr: 'Mom says I should go to sleep earlier.' },
    ], res: ['perfect', 'perfect', 'perfect'] },
  ],
  /* 評分小遊戲（ScoringMatchGame）用的詞對：照 record-button/match-game-words.js 的前十組 */
  pairs: [['🍎', '苹果', 'píngguǒ'], ['🐱', '猫', 'māo'], ['🐶', '狗', 'gǒu'], ['🌙', '月亮', 'yuèliàng'], ['☀️', '太阳', 'tàiyáng'],
    ['⭐', '星星', 'xīngxīng'], ['🌈', '彩虹', 'cǎihóng'], ['🐟', '鱼', 'yú'], ['🐦', '鸟', 'niǎo'], ['🌸', '花', 'huā']],
};
