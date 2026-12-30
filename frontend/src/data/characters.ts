export type CharacterId = 'zhirou' | 'wanqing' | 'yucheng';

export type Character = {
  id: CharacterId;
  name: string;
  engName: string;
  age: number;
  role: string;
  element: 'sun' | 'lightning' | 'frost';
  elementLabel: string;
  color: string;
  accentLight: string;
  accentDark: string;
  gradient: string;
  initials: string;
  portraitUrl: string;
  keywords: string[];
  quote: string;
  routeTitle: string;
  themeMusic: string;
  ssrAnimTitle: string;
  ssrAnimDesc: string;
  bio: string;
  dailyLines: string[];
  preferences: string[];
};

export const CHARACTERS: Character[] = [
  {
    id: 'zhirou',
    name: '林晴嵐',
    engName: 'LIN QINGLAN',
    age: 27,
    role: '品牌企劃部資深專員',
    element: 'sun',
    elementLabel: '太陽',
    color: '#e08a4c',
    accentLight: '#fdebd9',
    accentDark: '#9e5629',
    gradient: 'linear-gradient(135deg, #ffd099 0%, #e08a4c 55%, #b85d28 100%)',
    initials: '嵐',
    portraitUrl: '/characters/zhirou.jpg',
    keywords: ['太陽', '暖橙', '開朗', '熱情', '行動派'],
    quote: '今天也一起回家，好不好？',
    routeTitle: '《把晴天留給你》',
    themeMusic: '木吉他、輕快鋼琴、溫暖打擊樂',
    ssrAnimTitle: '熾陽日冕',
    ssrAnimDesc: '暖橙色太陽耀斑綻放，金色日冕光環層層擴散，溫暖光芒凝結成卡面揭曉。',
    bio: '像太陽一樣熾熱耀眼，熟悉後會自然地靠近你，喜歡分享生活與稱讚對方。看似無憂無慮，實際上很會察覺他人的低落。',
    dailyLines: [
      '早安！我幫你多買了一杯咖啡，今天也要加油喔。',
      '午餐要不要一起去新開的咖啡廳？我已經偷偷訂好位子了！',
      '剛才看到夕陽超美，第一個想到的就是傳訊息給你。',
      '工作累了嗎？隨時可以找我，我幫你把壞心情趕跑。'
    ],
    preferences: ['戶外', '甜點', '熱鬧活動']
  },
  {
    id: 'wanqing',
    name: '沈書瑤',
    engName: 'SHEN SHUYAO',
    age: 29,
    role: '研究所副教授・青梅姐姐',
    element: 'lightning',
    elementLabel: '閃電',
    color: '#6c4f85',
    accentLight: '#ebe1f5',
    accentDark: '#3f2854',
    gradient: 'linear-gradient(135deg, #b392d4 0%, #6c4f85 55%, #37204d 100%)',
    initials: '瑤',
    portraitUrl: '/characters/wanqing.jpg',
    keywords: ['閃電', '暗紫', '聰明', '克制', '腹黑'],
    quote: '我只是比你早一步，發現你真正想要什麼。',
    routeTitle: '《紫電的囚籠》',
    themeMusic: '大提琴、鋼琴、低音弦樂',
    ssrAnimTitle: '暗紫雷鳴',
    ssrAnimDesc: '暗紫色雷雲聚集，電光撕裂夜空化作紫電法陣，卡面在強烈電弧閃耀中顯現。',
    bio: '外人面前溫和從容，實則如閃電般敏銳果斷；對你的觀察入微而帶有強烈佔有欲，必須在平等與坦誠中學會尊重你的選擇。',
    dailyLines: [
      '你昨天睡得太晚了。不用問我怎麼知道，照顧你已經是習慣。',
      '週末我預約了一間安靜的茶屋，只要你點頭，我隨時為你留時間。',
      '有時候真希望你不要那麼獨立，偶爾也可以依賴我一下。',
      '今晚的天空好像要打雷了，要不要來我這兒坐坐？'
    ],
    preferences: ['展覽', '花房', '安靜茶屋']
  },
  {
    id: 'yucheng',
    name: '傅司寒',
    engName: 'FU SIHAN',
    age: 28,
    role: '澄曜國際總裁',
    element: 'frost',
    elementLabel: '冰霜',
    color: '#7c98b3',
    accentLight: '#d8e4f0',
    accentDark: '#3c536e',
    gradient: 'linear-gradient(135deg, #c5d9ec 0%, #7c98b3 55%, #3a5570 100%)',
    initials: '寒',
    portraitUrl: '/characters/yucheng.jpg',
    keywords: ['冰霜', '淺灰藍', '高冷', '理性', '真誠'],
    quote: '我不需要你迎合我。我需要你把真正的想法說出來。',
    routeTitle: '《零度之上的心跳》',
    themeMusic: '電子氛圍、鋼琴、清冷弦樂',
    ssrAnimTitle: '冰霜星結晶',
    ssrAnimDesc: '淺灰藍色寒霧瀰漫，六芒冰晶於空中碎裂綻放，極寒光束切換揭曉 SSR 卡面。',
    bio: '氣場如冰霜般清冷克制，說話直接但對事不對人；願意分享資源與資訊，也欣賞真正有能力的人。',
    dailyLines: [
      '你的報告效率比預期高了百分之十五。做得很好。',
      '這杯不加糖拿鐵是效率管理的一部分，不要多想。',
      '五分鐘後會議開始。如果沒準備好，我不介意聽你解釋。',
      '……今天辛苦了。下班後早點休息，不要讓我看到你熬夜。'
    ],
    preferences: ['交通效率', '精緻餐廳', '私人展覽']
  }
];

export const getCharacter = (id: CharacterId) =>
  CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
