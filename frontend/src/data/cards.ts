import { CharacterId } from './characters';

export type Rarity = 'SSR' | 'SR' | 'R';

export type CardStoryChoice = {
  text: string;
  reply: string;
  affinityGain: number;
};

export type MemoryCard = {
  id: string;
  charId: CharacterId;
  charName: string;
  rarity: Rarity;
  code: string;
  name: string;
  scene: string;
  outfit: string;
  mood: string;
  color: string;
  imageUrl?: string;
  storyIntro: string[];
  choicePrompt: string;
  choices: CardStoryChoice[];
  endingNote: string;
};

export const ALL_CARDS: MemoryCard[] = [
  // === 林芷柔 (暖橙系列) 9張 ===
  {
    id: 'zhirou-ssr-01', charId: 'zhirou', charName: '林芷柔', rarity: 'SSR', code: 'SSR-01',
    name: '只為你留的晴天', scene: '海邊夕陽與白色觀景平台', outfit: '奶油白洋裝、橘色薄針織', mood: '明亮・溫暖・心跳加速', color: '#e08b4f',
    storyIntro: [
      '芷柔原本說只是順路帶你來看海，卻在觀景平台上偷偷準備了你最喜歡的兩杯飲料。',
      '海風吹起她的暖棕色長髮，夕陽在背後勾勒出柔和的輪廓。她朝你伸出手，笑得格外明亮。',
      '你問她是不是對每個同事都這麼好，她眨了眨眼：「不是喔，只有你有專屬的晴天。」'
    ],
    choicePrompt: '看著她微微泛紅的耳尖，你決定回應：',
    choices: [
      { text: '「那我可以把今天當成約會嗎？」', reply: '她愣了一秒，隨即開心地握住你的手：「當然可以！而且我已經在期待下一次了。」', affinityGain: 15 },
      { text: '「謝謝你，今天的風很舒服。」', reply: '她笑著靠近一步：「只要和你在一起，什麼天氣都很好。」', affinityGain: 10 }
    ],
    endingNote: '獲得專屬晴天回憶｜芷柔好感提升'
  },
  {
    id: 'zhirou-ssr-02', charId: 'zhirou', charName: '林晴嵐', rarity: 'SSR', code: 'SSR-02',
    name: '心跳加速的夜班', scene: '深夜公司頂樓・城市燈海', outfit: '白襯衫、橘棕色西裝外套', mood: '溫柔・依靠・夜色', color: '#d4793c',
    imageUrl: '/cards/zhirou-ssr-02.jpg',
    storyIntro: [
      '專案趕工到深夜，你以為整層樓只剩自己。推開頂樓玻璃門，卻看見晴嵐提著兩份熱騰騰的宵夜。',
      '她把外套披到你肩上，一邊講笑話幫你整理文件，最後低聲坦承自己其實也會疲憊，只是不想讓你一個人撐著。'
    ],
    choicePrompt: '夜晚的風微涼，你想對她說：',
    choices: [
      { text: '「那今天換我陪你。」', reply: '她安靜地看著你，然後輕輕靠上你的肩：「……好，就借我靠五分鐘。」', affinityGain: 15 },
      { text: '「我們一起把剩下的完成吧。」', reply: '她重新打起精神，對你比了個加油手勢：「有你在，好像真的什麼都不難了。」', affinityGain: 10 }
    ],
    endingNote: '解鎖頂樓宵夜對話｜晴嵐好感提升'
  },
  {
    id: 'zhirou-ssr-03', charId: 'zhirou', charName: '林晴嵐', rarity: 'SSR', code: 'SSR-03',
    name: '第一場雪的約定', scene: '冬季聖誕市集', outfit: '焦糖橘大衣、白色圍巾、毛帽', mood: '浪漫・冬夜・約定', color: '#c96f38',
    imageUrl: '/cards/zhirou-ssr-03.jpg',
    storyIntro: [
      '芷柔拿出一份手寫的「冬季約會清單」，從熱可可、交換小禮物到一起看點燈，每一項都細心打勾。',
      '她替你圍好白色圍巾，鼻尖微微泛紅，把最後一項留白遞給你：「這個願望，想請你親自寫下。」'
    ],
    choicePrompt: '你在清單最後一欄寫下：',
    choices: [
      { text: '「明年、後年，都一起來吧。」', reply: '她看了很久，笑著把手伸進你的口袋：「成交，不准反悔喔。」', affinityGain: 15 },
      { text: '「希望我們都能保持現在的笑容。」', reply: '她用力點頭：「嗯！有你的地方，我就會笑得很開心。」', affinityGain: 10 }
    ],
    endingNote: '收藏冬季約會清單｜芷柔好感提升'
  },
  {
    id: 'zhirou-sr-01', charId: 'zhirou', charName: '林晴嵐', rarity: 'SR', code: 'SR-01',
    name: '午休限定雙人餐', scene: '公司附近的陽光咖啡廳', outfit: '橘色襯衫、米白長裙', mood: '輕快・日常甜蜜', color: '#e6a06e',
    imageUrl: '/cards/zhirou-sr-01.jpg',
    storyIntro: [
      '晴嵐發現你午餐總是吃得很快，便約定每週至少一次一起慢慢吃飯。',
      '她把最後一口甜點推到你面前，還認真假裝自己已經吃飽。'
    ],
    choicePrompt: '面對她閃閃發亮的眼神：',
    choices: [
      { text: '「一人一半吧。」', reply: '她眉開眼笑：「這可是你說的喔！」', affinityGain: 10 },
      { text: '「下次換我請你吃蛋糕。」', reply: '她開心地記在手機備忘錄裡：「那就約好星期五！」', affinityGain: 8 }
    ],
    endingNote: '日常回憶已收藏'
  },
  {
    id: 'zhirou-sr-02', charId: 'zhirou', charName: '林晴嵐', rarity: 'SR', code: 'SR-02',
    name: '雨傘下的距離', scene: '下班時的雨天街道', outfit: '淺橘風衣、深色通勤裙', mood: '曖昧・微涼雨夜', color: '#dc935f',
    imageUrl: '/cards/zhirou-sr-02.jpg',
    storyIntro: [
      '突然下起大雨，芷柔撐起透明雨傘，一路把傘往你這邊傾斜，自己的肩膀卻濕了一半。',
      '你提醒她傘歪了，她笑著說：「那你靠近一點，我就不會淋到了。」'
    ],
    choicePrompt: '雨聲淅瀝，你選擇：',
    choices: [
      { text: '主動往她身邊靠過去', reply: '她的肩膀微微一顫，隨後笑得更溫柔了：「這樣剛剛好。」', affinityGain: 10 },
      { text: '把她的風衣領口拉好', reply: '她臉一紅：「秘書小姐，這樣很犯規喔。」', affinityGain: 8 }
    ],
    endingNote: '雨夜共傘回憶已收藏'
  },
  {
    id: 'zhirou-sr-03', charId: 'zhirou', charName: '林芷柔', rarity: 'SR', code: 'SR-03',
    name: '週末的甜點實驗', scene: '芷柔家中的小廚房', outfit: '橘色圍裙、白色短袖', mood: '可愛・居家', color: '#e8a87c',
    storyIntro: [
      '芷柔邀你一起做餅乾，過程中弄得滿桌麵粉，連她自己的臉頰也沾到一點奶油。',
      '成品雖然形狀不太完美，她卻把最好看的那一塊留給你。'
    ],
    choicePrompt: '你拿出紙巾：',
    choices: [
      { text: '輕輕替她擦掉臉上的奶油', reply: '她瞬間安靜下來，耳朵紅得像熟透的橘子：「……謝謝。」', affinityGain: 10 },
      { text: '笑著咬一口餅乾誇獎她', reply: '她得意地揚起下巴：「下次一定會做得更好！」', affinityGain: 8 }
    ],
    endingNote: '甜點實驗回憶已收藏'
  },
  {
    id: 'zhirou-r-01', charId: 'zhirou', charName: '林芷柔', rarity: 'R', code: 'R-01',
    name: '早安，秘書小姐', scene: '公司電梯前', outfit: '標準通勤套裝・橘色識別證', mood: '活力早晨', color: '#edb38c',
    storyIntro: ['芷柔記住你的咖啡習慣，每天早上都多買一杯，笑著說這是「部門友善服務」。'],
    choicePrompt: '接過溫熱的咖啡：',
    choices: [
      { text: '「早安，今天也謝謝你。」', reply: '「不客氣！看到你我就很有精神了。」', affinityGain: 6 }
    ],
    endingNote: '日常片段已收錄'
  },
  {
    id: 'zhirou-r-02', charId: 'zhirou', charName: '林芷柔', rarity: 'R', code: 'R-02',
    name: '一起整理資料吧', scene: '企劃部辦公桌', outfit: '橘色針織背心、白襯衫', mood: '俏皮認真', color: '#e5a479',
    storyIntro: ['芷柔主動留下來協助整理資料，卻把便利貼貼得亂七八糟。你重新排好後，她認真記下方法，說下次一定不添亂。'],
    choicePrompt: '看著她認真的樣子：',
    choices: [
      { text: '「其實你已經幫很多忙了。」', reply: '「真的嗎？那我明天繼續！」', affinityGain: 6 }
    ],
    endingNote: '日常片段已收錄'
  },
  {
    id: 'zhirou-r-03', charId: 'zhirou', charName: '林芷柔', rarity: 'R', code: 'R-03',
    name: '下班路上的橘色汽水', scene: '便利商店門口', outfit: '休閒外套、帆布包', mood: '黃昏街景', color: '#eaa97e',
    storyIntro: ['偶然一起下班，芷柔舉起兩罐汽水等你選口味。短短十分鐘的閒聊，成為她一天中最期待的時刻。'],
    choicePrompt: '挑選汽水：',
    choices: [
      { text: '「我們選一樣的吧。」', reply: '「默契滿分！」她笑著與你輕輕碰罐。', affinityGain: 6 }
    ],
    endingNote: '日常片段已收錄'
  },

  // === 江晚晴 (暗紫系列) 9張 ===
  {
    id: 'wanqing-ssr-01', charId: 'wanqing', charName: '江晚晴', rarity: 'SSR', code: 'SSR-01',
    name: '紫羅蘭的邀請', scene: '私人溫室花房・月光玻璃屋', outfit: '深紫絲質長裙、黑紗披肩', mood: '深情・克制・暗紫花影', color: '#78618f',
    storyIntro: [
      '晚晴邀你來到夜間的私人花房，說有一種紫羅蘭只在深夜散發香氣。',
      '她替你整理耳邊髮絲，沒有迴避你的問題：「為什麼不早點聯絡？因為我怕你已經不需要我了。」'
    ],
    choicePrompt: '月光落在她的眉眼間，你說：',
    choices: [
      { text: '「我希望你在，但不是替我決定。」', reply: '她指尖微微一頓，隨即輕聲笑開：「好，我會學著聽你的答案。」', affinityGain: 15 },
      { text: '「我一直都記得我們一起種的花。」', reply: '她眼底閃過柔和的光：「那就好，我沒有等錯。」', affinityGain: 10 }
    ],
    endingNote: '解鎖花房深情對話｜晚晴好感提升'
  },
  {
    id: 'wanqing-ssr-02', charId: 'wanqing', charName: '沈書瑤', rarity: 'SSR', code: 'SSR-02',
    name: '不准逃避的凝視', scene: '夜間研究所圖書館', outfit: '黑色高領、酒紅長裙、細框眼鏡', mood: '戲劇張力・克制', color: '#6b4d7c',
    imageUrl: '/cards/wanqing-ssr-02.jpg',
    storyIntro: [
      '你在舊研究資料裡找到一封書瑤寫下卻未寄出的信。她坐在長桌另一側，指尖輕按信紙與你對望。',
      '她承認自己曾因害怕失去而選擇沉默，認真詢問你是否願意重新認識現在的她。'
    ],
    choicePrompt: '空氣安靜下來，你回應：',
    choices: [
      { text: '「這次不要替我決定答案。」', reply: '「好。那麼現在，由你來決定我們之間的距離。」', affinityGain: 15 },
      { text: '「我也想知道真實的你。」', reply: '她緩緩摘下眼鏡，目光難得不帶試探：「謝謝你願意靠近。」', affinityGain: 10 }
    ],
    endingNote: '解鎖舊信秘密｜書瑤好感提升'
  },
  {
    id: 'wanqing-ssr-03', charId: 'wanqing', charName: '沈書瑤', rarity: 'SSR', code: 'SSR-03',
    name: '月色下的唯一答案', scene: '城市美術館頂樓露台', outfit: '黑紫色露背晚禮服、銀紫珠寶', mood: '優雅成熟・釋然', color: '#5c4673',
    imageUrl: '/cards/wanqing-ssr-03.jpg',
    storyIntro: [
      '展覽閉幕後，兩人留在頂樓露台。晚晴坦承自己曾把「保護」與「佔有」混為一談。',
      '這一次，她沒有設下任何安排，只是伸出手，把選擇權完全交還給你。'
    ],
    choicePrompt: '面對她真誠的邀請：',
    choices: [
      { text: '「我願意和你一起走，但我們都要自由。」', reply: '她輕握你的手，在月色下露出罕見的溫柔笑容：「一言為定。」', affinityGain: 15 },
      { text: '「謝謝你願意為我改變。」', reply: '「因為是你，我才明白愛不是束縛。」', affinityGain: 10 }
    ],
    endingNote: '收藏月色露台誓言｜晚晴好感提升'
  },
  {
    id: 'wanqing-sr-01', charId: 'wanqing', charName: '江晚晴', rarity: 'SR', code: 'SR-01',
    name: '教授的私人書單', scene: '大學教授研究室', outfit: '紫灰襯衫、深色窄裙', mood: '成熟知性', color: '#8a73a1',
    storyIntro: ['晚晴從書架取下一本書遞給你，內頁夾著手寫閱讀建議——她連你喜歡的句子都記得。'],
    choicePrompt: '翻開那張書籤：',
    choices: [
      { text: '「你連這個都記得？」', reply: '「只要是你提過的事，我都不會忘記。」', affinityGain: 10 }
    ],
    endingNote: '書單回憶已收藏'
  },
  {
    id: 'wanqing-sr-02', charId: 'wanqing', charName: '江晚晴', rarity: 'SR', code: 'SR-02',
    name: '茶香與未說出口的話', scene: '日式茶屋', outfit: '暗紫和服、簡約髮簪', mood: '安靜曖昧', color: '#7e6596',
    storyIntro: ['約好不談工作，只聊生活。晚晴幾次想詢問你的感情狀態，最後改成問：「下次還願意和我來嗎？」'],
    choicePrompt: '品了一口溫熱的茶：',
    choices: [
      { text: '「只要你邀請，我就會來。」', reply: '她微低頭，嘴角勾起一抹極淺的笑：「那就說定了。」', affinityGain: 10 }
    ],
    endingNote: '茶屋回憶已收藏'
  },
  {
    id: 'wanqing-sr-03', charId: 'wanqing', charName: '江晚晴', rarity: 'SR', code: 'SR-03',
    name: '雨夜的舊旋律', scene: '晚晴家中的鋼琴旁', outfit: '黑色居家針織衫、深紫長褲', mood: '安靜親密', color: '#705887',
    storyIntro: ['雨夜停電前，晚晴彈起兩人兒時熟悉的旋律。你跟著哼唱，沉默多年的回憶重新有了溫度。'],
    choicePrompt: '琴聲漸歇，你說：',
    choices: [
      { text: '「你還記得這首曲子。」', reply: '「一直都記得。就像一直記得你一樣。」', affinityGain: 10 }
    ],
    endingNote: '琴聲回憶已收藏'
  },
  {
    id: 'wanqing-r-01', charId: 'wanqing', charName: '江晚晴', rarity: 'R', code: 'R-01',
    name: '熟悉的晚安訊息', scene: '夜間書桌與手機光影', outfit: '居家襯衫', mood: '溫柔晚安', color: '#9982b0',
    storyIntro: ['晚晴傳來一張窗邊紫羅蘭的照片，你回覆後，她很快又傳來：「還沒睡？那再聊五分鐘。」'],
    choicePrompt: '回覆訊息：',
    choices: [{ text: '「好，再陪我聊一會兒。」', reply: '螢幕顯示「對方正在輸入中……」許久，傳來一句「晚安，好夢。」', affinityGain: 6 }],
    endingNote: '日常片段已收錄'
  },
  {
    id: 'wanqing-r-02', charId: 'wanqing', charName: '江晚晴', rarity: 'R', code: 'R-02',
    name: '借走的鋼筆', scene: '研究所研討室', outfit: '紫色西裝外套、白襯衫', mood: '知性優雅', color: '#8f77a6',
    storyIntro: ['她說鋼筆不急著還，卻在筆身刻意留下小小標記，讓你每次使用都會想起她。'],
    choicePrompt: '指尖輕觸：',
    choices: [{ text: '「我會好好保管的。」', reply: '「別急著還，反正我們還會經常見面。」', affinityGain: 6 }],
    endingNote: '日常片段已收錄'
  },
  {
    id: 'wanqing-r-03', charId: 'wanqing', charName: '江晚晴', rarity: 'R', code: 'R-03',
    name: '花束裡的秘密', scene: '花店', outfit: '灰紫大衣、黑色手套', mood: '溫柔微光', color: '#9680ab',
    storyIntro: ['晚晴說這束紫羅蘭是店員推薦的，最後還是承認，自己只是想找個理由送你花。'],
    choicePrompt: '接過花束：',
    choices: [{ text: '「我很喜歡，謝謝晚晴。」', reply: '她眼神柔和下來：「你喜歡就好。」', affinityGain: 6 }],
    endingNote: '日常片段已收錄'
  },

  // === 沈語澄 (冷藍銀灰系列) 9張 ===
  {
    id: 'yucheng-ssr-01', charId: 'yucheng', charName: '沈語澄', rarity: 'SSR', code: 'SSR-01',
    name: '總裁的私人邀約', scene: '高樓頂層私人餐廳・城市夜景', outfit: '銀灰色晚禮服、俐落盤髮', mood: '冷冽・高雅・心動', color: '#627e9d',
    storyIntro: [
      '語澄以「討論專案」為由邀你共進晚餐，桌上卻沒有任何一份文件。',
      '她平靜地承認：「我事先查了你喜歡的餐點。所以，這次是私人邀約。」'
    ],
    choicePrompt: '落地窗外霓虹璀璨，你微笑著問：',
    choices: [
      { text: '「那我可以期待下一次嗎？」', reply: '她微微一怔，耳尖略微泛紅，聲音卻依然冷靜：「……我的行程表隨時為你保留空檔。」', affinityGain: 15 },
      { text: '「原來總裁也會這麼認真做功課。」', reply: '「既然是重要的事，我一向不打無準備的仗。」', affinityGain: 10 }
    ],
    endingNote: '解鎖頂層晚餐對話｜語澄好感提升'
  },
  {
    id: 'yucheng-ssr-02', charId: 'yucheng', charName: '傅司寒', rarity: 'SSR', code: 'SSR-02',
    name: '雪線以南', scene: '冬季山間旅館・露天觀景台', outfit: '冰藍長版大衣、白色高領', mood: '清冷柔光・意外親密', color: '#516d8c',
    imageUrl: '/cards/yucheng-ssr-02.jpg',
    storyIntro: [
      '暴雪讓行程延誤，兩人多留了一晚。清晨的觀景台上，司寒替你扣好大衣領口。',
      '她坦承自己習慣掌控風險，但和你相處時，開始願意接受計畫之外的事情。'
    ],
    choicePrompt: '呼出的白氣在晨光中消散，你說：',
    choices: [
      { text: '「偶爾不照計畫，也不一定是壞事。」', reply: '她看了看你，難得輕輕一笑：「如果對象是你，我可以同意這個觀點。」', affinityGain: 15 },
      { text: '「謝謝你陪我來看雪景。」', reply: '「不是陪你。是我自己想看。」', affinityGain: 10 }
    ],
    endingNote: '收藏雪山清晨記憶｜司寒好感提升'
  },
  {
    id: 'yucheng-ssr-03', charId: 'yucheng', charName: '傅司寒', rarity: 'SSR', code: 'SSR-03',
    name: '只對你坦白', scene: '公司頂樓空中花園・清晨日出', outfit: '淺藍襯衫、銀灰西裝褲', mood: '真誠・信任・晨光', color: '#708dab',
    imageUrl: '/cards/yucheng-ssr-03.jpg',
    storyIntro: [
      '重大專案落幕後的清晨，語澄將一枚私人收藏的胸針放進你手心。',
      '她說自己一直以為只要夠優秀就不需要依賴誰，直到你出現，才發現坦白脆弱並不等於失去能力。'
    ],
    choicePrompt: '你輕輕握住那枚胸針：',
    choices: [
      { text: '「你也可以在我面前不用那麼堅強。」', reply: '她的眼神徹底柔和下來：「……這句話，我記住了。」', affinityGain: 15 },
      { text: '「我會好好珍惜這份信任。」', reply: '「嗯，我相信你。」', affinityGain: 10 }
    ],
    endingNote: '獲得總裁私人胸針｜語澄好感提升'
  },
  {
    id: 'yucheng-sr-01', charId: 'yucheng', charName: '沈語澄', rarity: 'SR', code: 'SR-01',
    name: '不加糖的拿鐵', scene: '公司附近精品咖啡店', outfit: '淺灰襯衫、藍灰西裝外套', mood: '克制關心', color: '#7a95b3',
    storyIntro: ['語澄把一杯不加糖拿鐵推到你面前，堅持說這只是為了提高工作效率。'],
    choicePrompt: '你笑著拆穿她：',
    choices: [{ text: '「總裁其實只是在關心我吧？」', reply: '她移開視線：「……那就當作效率管理。」', affinityGain: 10 }],
    endingNote: '咖啡廳回憶已收藏'
  },
  {
    id: 'yucheng-sr-02', charId: 'yucheng', charName: '沈語澄', rarity: 'SR', code: 'SR-02',
    name: '週末美術館', scene: '現代美術館展廳', outfit: '白色長版外套、霧藍洋裝', mood: '冷白展廳・聆聽', color: '#6b87a6',
    storyIntro: ['原本只打算停留半小時，語澄卻陪你看完整個展覽，並很認真地聽完你的每一個解讀。'],
    choicePrompt: '停在一幅抽象畫前：',
    choices: [{ text: '「和你一起看展很愉快。」', reply: '「結論是，這個週末比預想中有價值。」', affinityGain: 10 }],
    endingNote: '美術館回憶已收藏'
  },
  {
    id: 'yucheng-sr-03', charId: 'yucheng', charName: '沈語澄', rarity: 'SR', code: 'SR-03',
    name: '海風與未讀郵件', scene: '海邊度假飯店陽台', outfit: '淺藍襯衫、白色長褲', mood: '難得放鬆', color: '#849eba',
    storyIntro: ['出差結束，語澄罕見地把平板關上，說想練習把休息當成正事，並問你願不願意陪她散步。'],
    choicePrompt: '海風拂面：',
    choices: [{ text: '「走吧，今天的總裁只負責放假。」', reply: '「准許這個提案。」', affinityGain: 10 }],
    endingNote: '海邊散步回憶已收藏'
  },
  {
    id: 'yucheng-r-01', charId: 'yucheng', charName: '沈語澄', rarity: 'R', code: 'R-01',
    name: '會議前五分鐘', scene: '總裁辦公室門口', outfit: '深藍正式西裝、銀色領針', mood: '俐落冷靜', color: '#8da6c2',
    storyIntro: ['語澄發現你準備的資料比預期完整，簡短說了句「做得很好」——對她而言已是極高稱讚。'],
    choicePrompt: '點頭致意：',
    choices: [{ text: '「謝謝總裁肯定。」', reply: '「繼續保持。」', affinityGain: 6 }],
    endingNote: '日常片段已收錄'
  },
  {
    id: 'yucheng-r-02', charId: 'yucheng', charName: '沈語澄', rarity: 'R', code: 'R-02',
    name: '窗邊的短暫休息', scene: '總裁辦公室落地窗旁', outfit: '灰藍針織衫、黑色長褲', mood: '夕陽餘暉', color: '#94acc7',
    storyIntro: ['你送來熱茶，語澄沒有立刻回到工作，而是邀你一起看窗外的夕陽。'],
    choicePrompt: '並肩站在窗邊：',
    choices: [{ text: '「今天的天空很漂亮。」', reply: '「嗯，偶爾看看也不錯。」', affinityGain: 6 }],
    endingNote: '日常片段已收錄'
  },
  {
    id: 'yucheng-r-03', charId: 'yucheng', charName: '沈語澄', rarity: 'R', code: 'R-03',
    name: '備忘錄上的小字', scene: '秘書辦公桌', outfit: '淺藍襯衫、銀灰袖扣', mood: '克制溫柔', color: '#87a0bd',
    storyIntro: ['行程表旁多了一張便利貼，上面只有簡短的五個字：「今天辛苦了。」你收起後，她假裝沒注意到。'],
    choicePrompt: '將便條小心收好：',
    choices: [{ text: '回頭對她微笑', reply: '她微微一頓，假裝低頭翻閱文件。', affinityGain: 6 }],
    endingNote: '日常片段已收錄'
  }
];
