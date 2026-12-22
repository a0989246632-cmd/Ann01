import { CharacterId } from './characters';

export type DialogueLine = {
  speaker: string; // '旁白' | '內心' | '{player}' | character name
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
  lines: DialogueLine[];
  choice?: {
    prompt: string;
    options: StoryChoice[];
  };
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'main-0', route: 'main', code: '序章', title: '一封錄取通知', subtitle: '澄曜國際總裁特別秘書的開端',
    rewardGems: 160, rewardGold: 2000,
    lines: [
      { speaker: '旁白', text: '曜京的清晨，陽光穿過高樓玻璃帷幕，落在你手中的白色信封上。', bgTint: 'linear-gradient(135deg,#e8dce9,#dce5ef)' },
      { speaker: '旁白', text: '從小跳級、提前完成研究所學業的你，正式收到了全球知名企業「澄曜國際」的錄取通知。' },
      { speaker: '內心', text: '總裁特別秘書……聽起來不是一份輕鬆的工作。' },
      { speaker: '旁白', text: '「心動密令」——這項跨部門創新計畫即將啟動。而你並不知道，三位性格迥異的女性，正等在命運的下一個轉角。' }
    ]
  },
  {
    id: 'main-1', route: 'main', code: '第一章', title: '初次報到', subtitle: '遇見像晴天一樣的林芷柔',
    rewardGems: 160, rewardGold: 2500,
    lines: [
      { speaker: '旁白', text: '電梯門打開，一位捧著兩杯咖啡、掛著橘色識別證的女性立刻朝你揮手。', bgTint: 'linear-gradient(135deg,#f8e8d8,#f1e8f4)' },
      { speaker: '林芷柔', speakerId: 'zhirou', expression: '微笑', text: '你就是新來的總裁特別秘書對吧？我是品牌企劃部的林芷柔！' },
      { speaker: '林芷柔', speakerId: 'zhirou', expression: '熱情', text: '這杯不加糖拿鐵給你，算是我們部門的歡迎儀式。中午要不要一起吃飯？' }
    ],
    choice: {
      prompt: '面對她的熱情邀約，你回答：',
      options: [
        { text: '「謝謝你，中午一起去吧。」', charId: 'zhirou', affinity: 12, flag: 'ch1_lunch_yes', reply: { speaker: '林芷柔', speakerId: 'zhirou', text: '太棒了！那我今天幫你留最靠窗的位置。' } },
        { text: '「咖啡很合我口味，謝謝。」', charId: 'zhirou', affinity: 8, flag: 'ch1_coffee', reply: { speaker: '林芷柔', speakerId: 'zhirou', text: '嘿嘿，我的情報網可是很準的喔！' } }
      ]
    }
  },
  {
    id: 'main-2', route: 'main', code: '第二章', title: '熟悉的紫羅蘭', subtitle: '青梅教授江晚晴再度出現',
    rewardGems: 160, rewardGold: 2500,
    lines: [
      { speaker: '旁白', text: '下午的研究合作會議室裡，淡淡的紫羅蘭香氣讓人感到異常熟悉。', bgTint: 'linear-gradient(135deg,#e5dcef,#dcd6e8)' },
      { speaker: '江晚晴', speakerId: 'wanqing', expression: '從容', text: '好久不見。看來你比我預想的更快站上這個位置。' },
      { speaker: '內心', text: '是從小就認識的晚晴姐姐……她這次是以研究所合作顧問的身分來到澄曜。' },
      { speaker: '江晚晴', speakerId: 'wanqing', expression: '微笑', text: '合作期間，我會多關照你的——畢竟，沒有人比我更了解你的習慣。' }
    ],
    choice: {
      prompt: '聽著她意味深長的語氣，你回應：',
      options: [
        { text: '「謝謝教授，但我會靠自己做好。」', charId: 'wanqing', affinity: 12, flag: 'ch2_boundary', reply: { speaker: '江晚晴', speakerId: 'wanqing', text: '真可惜，不過……這樣的你也很讓人喜歡。' } },
        { text: '「好久不見，晚晴姐姐。」', charId: 'wanqing', affinity: 10, flag: 'ch2_nostalgia', reply: { speaker: '江晚晴', speakerId: 'wanqing', text: '聽到你還這麼叫我，我心情好了不少。' } }
      ]
    }
  },
  {
    id: 'main-3', route: 'main', code: '第三章', title: '總裁辦公室', subtitle: '與冷調理性的沈語澄正式共事',
    rewardGems: 200, rewardGold: 3000,
    lines: [
      { speaker: '旁白', text: '頂樓的總裁辦公室安靜而克制，大片落地窗外是整座曜京的天際線。', bgTint: 'linear-gradient(135deg,#dce5ef,#e8eff6)' },
      { speaker: '沈語澄', speakerId: 'yucheng', expression: '冷靜', text: '坐。你的履歷我看過了，效率不錯，但澄曜不需要只會點頭的秘書。' },
      { speaker: '沈語澄', speakerId: 'yucheng', expression: '專注', text: '我不需要你迎合我。我需要你把真正的想法說出來。' }
    ],
    choice: {
      prompt: '你直視她冷藍色的眼眸：',
      options: [
        { text: '「我會以專業判斷給出最直接的建議。」', charId: 'yucheng', affinity: 12, flag: 'ch3_direct', reply: { speaker: '沈語澄', speakerId: 'yucheng', text: '很好。這份心動密令的時程表，先交由你重整。' } },
        { text: '「請總裁也對我坦誠相待。」', charId: 'yucheng', affinity: 15, flag: 'ch3_equal', reply: { speaker: '沈語澄', speakerId: 'yucheng', text: '……有趣的要求。我接受。' } }
      ]
    }
  },
  {
    id: 'main-4', route: 'main', code: '第四章', title: '不在行程表內', subtitle: '突發狀況與第一次並肩',
    rewardGems: 200, rewardGold: 3500,
    lines: [
      { speaker: '旁白', text: '距離簡報只剩兩小時，系統卻意外出現資料同步錯誤。辦公室裡氣氛瞬間緊繃。', bgTint: 'linear-gradient(135deg,#e4dce8,#d5dce8)' },
      { speaker: '林芷柔', speakerId: 'zhirou', text: '我把品牌端的備份檔調出來了！別慌，我們一起核對！' },
      { speaker: '江晚晴', speakerId: 'wanqing', text: '研究模型這邊由我重新驗證，只要給我十五分鐘。' },
      { speaker: '沈語澄', speakerId: 'yucheng', text: '很好。秘書，統整所有時間線，我們準時開場。' }
    ]
  },
  {
    id: 'main-5', route: 'main', code: '第五章', title: '私人時間', subtitle: '工作之外的心跳頻率',
    rewardGems: 200, rewardGold: 3500,
    lines: [
      { speaker: '旁白', text: '專案順利過關後，難得迎來一個不用加班的週末夜晚。', bgTint: 'linear-gradient(135deg,#f0e6f0,#e1e6f0)' },
      { speaker: '內心', text: '手機螢幕亮起三則訊息——每一則都像是某種未說出口的邀請。' }
    ],
    choice: {
      prompt: '今晚，你想先回覆誰的訊息？',
      options: [
        { text: '林芷柔：要不要一起去海邊看夕陽？', charId: 'zhirou', affinity: 15, flag: 'ch5_zhirou', reply: { speaker: '林芷柔', speakerId: 'zhirou', text: '我就知道你會回我！我馬上準備你喜歡的飲料！' } },
        { text: '江晚晴：花房今晚很安靜，要來嗎？', charId: 'wanqing', affinity: 15, flag: 'ch5_wanqing', reply: { speaker: '江晚晴', speakerId: 'wanqing', text: '太好了，我已經為你泡好茶了。' } },
        { text: '沈語澄：關於專案……有家餐廳想請你評估。', charId: 'yucheng', affinity: 15, flag: 'ch5_yucheng', reply: { speaker: '沈語澄', speakerId: 'yucheng', text: '……七點，我讓司機去接你。' } }
      ]
    }
  },
  {
    id: 'main-6', route: 'main', code: '第六章', title: '心動密令・分歧', subtitle: '選擇你想深入了解的人',
    rewardGems: 320, rewardGold: 5000,
    lines: [
      { speaker: '旁白', text: '「心動密令」計畫進入最終階段。在所有被安排好的行程之外，你終於明白自己真正想留住誰的手。', bgTint: 'linear-gradient(135deg,#ebdced,#dde6f2)' },
      { speaker: '內心', text: '一旦做出選擇，另外兩位將成為最值得信賴的摯友；隨時也可以從章節選單重玩其他路線。' }
    ],
    choice: {
      prompt: '請選擇你要開啟的個人線：',
      options: [
        { text: '林芷柔線《把晴天留給你》', charId: 'zhirou', affinity: 20, flag: 'route_zhirou', reply: { speaker: '林芷柔', speakerId: 'zhirou', text: '以後的每個晴天，我都想第一個留給你。' } },
        { text: '江晚晴線《紫羅蘭的囚籠》', charId: 'wanqing', affinity: 20, flag: 'route_wanqing', reply: { speaker: '江晚晴', speakerId: 'wanqing', text: '这一次，我會把所有的選擇都交還給你。' } },
        { text: '沈語澄線《零度之上的心跳》', charId: 'yucheng', affinity: 20, flag: 'route_yucheng', reply: { speaker: '沈語澄', speakerId: 'yucheng', text: '你是我唯一無法計算，卻最不想排除的變數。' } }
      ]
    }
  }
];
