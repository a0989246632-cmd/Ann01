export type CharacterId = 'zhirou' | 'wanqing' | 'yucheng';

export type Character = {
  id: CharacterId;
  name: string;
  engName: string;
  age: number;
  role: string;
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
    name: '林芷柔',
    engName: 'LIN ZHIROU',
    age: 27,
    role: '品牌企劃部資深專員',
    color: '#d78a57',
    accentLight: '#fdf1e7',
    accentDark: '#9e5629',
    gradient: 'linear-gradient(135deg, #f3c49a 0%, #d78a57 55%, #b86839 100%)',
    initials: '芷',
    portraitUrl: '/characters/zhirou.jpg',
    keywords: ['開朗', '熱情', '黏人', '忠誠', '行動派'],
    quote: '今天也一起回家，好不好？',
    routeTitle: '《把晴天留給你》',
    themeMusic: '木吉他、輕快鋼琴、溫暖打擊樂',
    ssrAnimTitle: '晴日邀約',
    ssrAnimDesc: '暖橙色光點匯聚，陽光穿過玻璃，橘色花瓣與光帶凝結成卡框，最後芷柔從畫面外伸出手。',
    bio: '像大型犬一樣熱情，熟悉後會自然地靠近你，喜歡分享生活與稱讚對方。看似沒心沒肺，實際上很會察覺他人的低落。',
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
    name: '江晚晴',
    engName: 'JIANG WANQING',
    age: 29,
    role: '研究所副教授・青梅姐姐',
    color: '#78618f',
    accentLight: '#f3eef7',
    accentDark: '#4d3a61',
    gradient: 'linear-gradient(135deg, #b6a0cc 0%, #78618f 55%, #4d3a61 100%)',
    initials: '晚',
    portraitUrl: '/characters/wanqing.jpg',
    keywords: ['溫柔', '聰明', '克制', '腹黑', '佔有欲'],
    quote: '我只是比你早一步，發現你真正想要什麼。',
    routeTitle: '《紫羅蘭的囚籠》',
    themeMusic: '大提琴、鋼琴、低音弦樂',
    ssrAnimTitle: '紫夜花信',
    ssrAnimDesc: '深紫花房與逆向飄浮的紫羅蘭花瓣，月光形成銀色圓環，卡面從花影中緩緩顯現。',
    bio: '從小認識的「晚晴姐姐」，在外人面前溫和有禮、談吐從容；私下有很強的觀察與掌控欲，必須在平等與坦誠中學會尊重你的選擇。',
    dailyLines: [
      '你昨天睡得太晚了。不用問我怎麼知道，照顧你已經是習慣。',
      '週末我預約了一間安靜的茶屋，只要你點頭，我隨時為你留時間。',
      '有時候真希望你不要那麼獨立，偶爾也可以依賴我一下。',
      '花房的紫羅蘭開了，今晚想不想來看看？'
    ],
    preferences: ['展覽', '花房', '安靜茶屋']
  },
  {
    id: 'yucheng',
    name: '沈語澄',
    engName: 'SHEN YUCHENG',
    age: 28,
    role: '澄曜國際總裁',
    color: '#627e9d',
    accentLight: '#ecf2f8',
    accentDark: '#3c536e',
    gradient: 'linear-gradient(135deg, #aec2d8 0%, #627e9d 55%, #3c536e 100%)',
    initials: '澄',
    portraitUrl: '/characters/yucheng.jpg',
    keywords: ['高冷', '毒舌', '理性', '坦率', '真誠'],
    quote: '我不需要你迎合我。我需要你把真正的想法說出來。',
    routeTitle: '《零度之上的心跳》',
    themeMusic: '電子氛圍、鋼琴、清冷弦樂',
    ssrAnimTitle: '銀藍指令',
    ssrAnimDesc: '藍銀色資料線條與玻璃碎光構成幾何框架，城市天際線亮起，一道銀白光束揭曉 SSR 卡面。',
    bio: '不擅長寒暄，說話直接甚至有些毒舌，但對事不對人；願意分享資源與資訊，也會坦承自己的判斷。欣賞能力，不以討好作為衡量標準。',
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
