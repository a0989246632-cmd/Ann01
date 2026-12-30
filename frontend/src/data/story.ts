import { CharacterId } from './characters';

export type DialogueLine = {
  speaker: string; // '我' | '旁白' | '{player}' | character name
  speakerId?: CharacterId;
  text: string;
  bgTint?: string;
  expression?: string;
};

export type StoryChoice = {
  text: string;
  charId?: CharacterId;
  affinity: number;
  flag: string;
  reply: DialogueLine;
};

export type StoryChapter = {
  id: string;
  route: 'main' | CharacterId;
  code: string;
  title: string;
  subtitle: string;
  rewardGems: number;
  rewardGold: number;
  recommendedPower: number;
  staminaCost: number;
  lines: DialogueLine[];
  choice?: {
    prompt: string;
    options: StoryChoice[];
  };
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'main-0', route: 'main', code: '序章', title: '一封錄取通知', subtitle: '我正式踏入澄曜國際的第一天',
    rewardGems: 160, rewardGold: 2000, recommendedPower: 100, staminaCost: 8,
    lines: [
      { speaker: '我', text: '清晨的陽光穿過高樓玻璃，我低頭看著手裡的白色信封——上面印著澄曜國際的燙金徽章。', bgTint: 'linear-gradient(135deg,#e8dce9,#dce5ef)' },
      { speaker: '我', text: '從小跳級提前完成研究所學業，我以為自己早習慣了冷靜面對一切。但「總裁特別秘書」這個位置，還是讓我心跳漏了一拍。' },
      { speaker: '旁白', text: '遠處的鐘聲響起，「心動密令」計畫正悄然啟動，而命運的轉角正等著三道截然不同的目光。' }
    ]
  },
  {
    id: 'main-1', route: 'main', code: '第一章', title: '初次報到', subtitle: '遇見像太陽一樣的林晴嵐',
    rewardGems: 160, rewardGold: 2500, recommendedPower: 220, staminaCost: 8,
    lines: [
      { speaker: '我', text: '剛走出電梯，我就被一股暖橙色的活力迎面撞上——她手裡捧著兩杯咖啡，笑容亮得像午後的太陽。', bgTint: 'linear-gradient(135deg,#fdebd9,#f3e8f2)' },
      { speaker: '林晴嵐', speakerId: 'zhirou', expression: '微笑', text: '你就是新來的總裁特別秘書對吧？我是品牌企劃部的林晴嵐！' },
      { speaker: '林晴嵐', speakerId: 'zhirou', expression: '熱情', text: '這杯不加糖拿鐵給你，算是我們部門的歡迎儀式。中午要不要一起吃飯？' }
    ],
    choice: {
      prompt: '面對她直球又溫暖的笑容，我回答：',
      options: [
        { text: '「謝謝你，中午一起去吧。」', charId: 'zhirou', affinity: 12, flag: 'ch1_lunch_yes', reply: { speaker: '林晴嵐', speakerId: 'zhirou', text: '太棒了！那我今天幫你留最靠窗的位置。' } },
        { text: '「咖啡很合我口味，謝謝。」', charId: 'zhirou', affinity: 8, flag: 'ch1_coffee', reply: { speaker: '林晴嵐', speakerId: 'zhirou', text: '嘿嘿，我的情報網可是很準的喔！' } }
      ]
    }
  },
  {
    id: 'main-2', route: 'main', code: '第二章', title: '熟悉的紫電', subtitle: '青梅教授沈書瑤再度出現',
    rewardGems: 160, rewardGold: 2500, recommendedPower: 360, staminaCost: 10,
    lines: [
      { speaker: '我', text: '推開研究合作會議室的門時，我先聞到了一股熟悉的香氣，接著對上一雙讓人心頭微震的暗紫色眼眸。', bgTint: 'linear-gradient(135deg,#ebe1f5,#dcd6e8)' },
      { speaker: '沈書瑤', speakerId: 'wanqing', expression: '從容', text: '好久不見。看來你比我預想的更快站上這個位置。' },
      { speaker: '我', text: '是從小就認識的書瑤姐姐……她總能像閃電一樣，精準看穿我的每一個想法。' },
      { speaker: '沈書瑤', speakerId: 'wanqing', expression: '微笑', text: '合作期間，我會多關照你的——畢竟，沒有人比我更了解你的習慣。' }
    ],
    choice: {
      prompt: '我迎著她意味深長的目光，輕聲說：',
      options: [
        { text: '「謝謝教授，但我會靠自己做好。」', charId: 'wanqing', affinity: 12, flag: 'ch2_boundary', reply: { speaker: '沈書瑤', speakerId: 'wanqing', text: '真可惜，不過……這樣的你也很讓人喜歡。' } },
        { text: '「好久不見，書瑤姐姐。」', charId: 'wanqing', affinity: 10, flag: 'ch2_nostalgia', reply: { speaker: '沈書瑤', speakerId: 'wanqing', text: '聽到你還這麼叫我，我心情好了不少。' } }
      ]
    }
  },
  {
    id: 'main-3', route: 'main', code: '第三章', title: '總裁辦公室', subtitle: '與冰霜般理性的傅司寒共事',
    rewardGems: 200, rewardGold: 3000, recommendedPower: 520, staminaCost: 12,
    lines: [
      { speaker: '我', text: '踏進頂樓辦公室的那一刻，冷冽卻讓人安心的氣息包圍了我。傅司寒站在落地窗前，淺灰藍色的光影落在她的肩頭。', bgTint: 'linear-gradient(135deg,#d8e4f0,#eaf0f6)' },
      { speaker: '傅司寒', speakerId: 'yucheng', expression: '冷靜', text: '坐。你的履歷我看過了，效率不錯，但澄曜不需要只會點頭的秘書。' },
      { speaker: '傅司寒', speakerId: 'yucheng', expression: '專注', text: '我不需要你迎合我。我需要你把真正的想法說出來。' }
    ],
    choice: {
      prompt: '我深吸一口氣，直視她清冷的眼眸：',
      options: [
        { text: '「我會以專業判斷給出最直接的建議。」', charId: 'yucheng', affinity: 12, flag: 'ch3_direct', reply: { speaker: '傅司寒', speakerId: 'yucheng', text: '很好。這份心動密令的時程表，先交由你重整。' } },
        { text: '「請總裁也對我坦誠相待。」', charId: 'yucheng', affinity: 15, flag: 'ch3_equal', reply: { speaker: '傅司寒', speakerId: 'yucheng', text: '……有趣的要求。我接受。' } }
      ]
    }
  },
  {
    id: 'main-4', route: 'main', code: '第四章', title: '不在行程表內', subtitle: '突發狀況與第一次並肩',
    rewardGems: 200, rewardGold: 3500, recommendedPower: 700, staminaCost: 12,
    lines: [
      { speaker: '我', text: '距離簡報只剩兩小時，系統卻意外出現資料同步錯誤。我緊盯著螢幕，強迫自己冷靜下來。', bgTint: 'linear-gradient(135deg,#e4dce8,#d5dce8)' },
      { speaker: '林晴嵐', speakerId: 'zhirou', text: '我把品牌端的備份檔調出來了！別慌，我們一起核對！' },
      { speaker: '沈書瑤', speakerId: 'wanqing', text: '研究模型這邊由我重新驗證，只要給我十五分鐘。' },
      { speaker: '傅司寒', speakerId: 'yucheng', text: '很好。秘書，統整所有時間線，我們準時開場。' }
    ]
  },
  {
    id: 'main-5', route: 'main', code: '第五章', title: '私人時間', subtitle: '工作之外的心跳頻率',
    rewardGems: 200, rewardGold: 3500, recommendedPower: 900, staminaCost: 12,
    lines: [
      { speaker: '我', text: '難得不用加班的週末夜晚，我靠在窗邊看著手機螢幕同時亮起三則訊息。', bgTint: 'linear-gradient(135deg,#f0e6f0,#e1e6f0)' },
      { speaker: '旁白', text: '城市燈火在夜幕中柔和閃爍，每一則訊息，都像是某種未說出口的邀請。' }
    ],
    choice: {
      prompt: '今晚，我想先回覆誰的訊息？',
      options: [
        { text: '林晴嵐：要不要一起去海邊看夕陽？', charId: 'zhirou', affinity: 15, flag: 'ch5_zhirou', reply: { speaker: '林晴嵐', speakerId: 'zhirou', text: '我就知道你會回我！我馬上準備你喜歡的飲料！' } },
        { text: '沈書瑤：花房今晚很安靜，要來嗎？', charId: 'wanqing', affinity: 15, flag: 'ch5_wanqing', reply: { speaker: '沈書瑤', speakerId: 'wanqing', text: '太好了，我已經為你泡好茶了。' } },
        { text: '傅司寒：關於專案……有家餐廳想請你評估。', charId: 'yucheng', affinity: 15, flag: 'ch5_yucheng', reply: { speaker: '傅司寒', speakerId: 'yucheng', text: '……七點，我讓司機去接你。' } }
      ]
    }
  },
  {
    id: 'main-6', route: 'main', code: '第六章', title: '心動密令・分歧', subtitle: '選擇我想深入了解的人',
    rewardGems: 320, rewardGold: 5000, recommendedPower: 1150, staminaCost: 15,
    lines: [
      { speaker: '我', text: '「心動密令」計畫進入最終階段。在所有被安排好的行程之外，我終於確定自己真正想牽住誰的手。', bgTint: 'linear-gradient(135deg,#ebdced,#dde6f2)' },
      { speaker: '旁白', text: '一旦做出選擇，另外兩位將成為最值得信賴的摯友；日後仍可隨時從章節選單重玩其他路線。' }
    ],
    choice: {
      prompt: '請選擇我要開啟的個人線：',
      options: [
        { text: '林晴嵐線《把晴天留給你》', charId: 'zhirou', affinity: 20, flag: 'route_zhirou', reply: { speaker: '林晴嵐', speakerId: 'zhirou', text: '以後的每個晴天，我都想第一個留給你。' } },
        { text: '沈書瑤線《紫電的囚籠》', charId: 'wanqing', affinity: 20, flag: 'route_wanqing', reply: { speaker: '沈書瑤', speakerId: 'wanqing', text: '這一次，我會把所有的選擇都交還給你。' } },
        { text: '傅司寒線《零度之上的心跳》', charId: 'yucheng', affinity: 20, flag: 'route_yucheng', reply: { speaker: '傅司寒', speakerId: 'yucheng', text: '你是我唯一無法計算，卻最不想排除的變數。' } }
      ]
    }
  }
];
