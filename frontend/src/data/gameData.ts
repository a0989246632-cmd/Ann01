import { CharacterId } from './characters';

export type Stage = {
  id: string;
  type: 'main' | 'material' | 'event';
  code: string;
  name: string;
  staminaCost: number;
  rewardGems: number;
  rewardGold: number;
  rewardMaterial: number;
  rewardEventToken?: number;
  desc: string;
};

export const STAGES: Stage[] = [
  { id: 's-1-1', type: 'main', code: '1-1', name: '早安，澄曜國際', staminaCost: 8, rewardGems: 80, rewardGold: 800, rewardMaterial: 2, desc: '完成首日入職報到與行程交接。' },
  { id: 's-1-2', type: 'main', code: '1-2', name: '部門跨界會議', staminaCost: 8, rewardGems: 80, rewardGold: 1000, rewardMaterial: 2, desc: '與品牌企劃部對接心動密令初稿。' },
  { id: 's-1-3', type: 'main', code: '1-3', name: '研究顧問的備忘錄', staminaCost: 12, rewardGems: 120, rewardGold: 1200, rewardMaterial: 3, desc: '整理江晚晴送來的核心研究數據。' },
  { id: 's-1-4', type: 'main', code: '1-4', name: '頂樓的最後燈光', staminaCost: 12, rewardGems: 120, rewardGold: 1500, rewardMaterial: 4, desc: '協助沈語澄完成董事會最終簡報。' },
  { id: 'm-gold', type: 'material', code: 'M-1', name: '企劃資金回收', staminaCost: 10, rewardGems: 30, rewardGold: 3000, rewardMaterial: 2, desc: '獲得大量金幣用於商店兌換。' },
  { id: 'm-break', type: 'material', code: 'M-2', name: '回憶結晶採集', staminaCost: 10, rewardGems: 30, rewardGold: 1000, rewardMaterial: 6, desc: '獲得卡面突破與升級素材。' },
  { id: 'e-1', type: 'event', code: 'E-1', name: '週末企劃籌備', staminaCost: 10, rewardGems: 50, rewardGold: 1200, rewardMaterial: 2, rewardEventToken: 40, desc: '活動關卡，掉落限定活動幣。' }
];

export type Mission = {
  id: string;
  period: 'daily' | 'weekly';
  title: string;
  target: number;
  rewardGems: number;
  rewardGold: number;
  rewardStamina?: number;
  metric: 'login' | 'stage' | 'interact' | 'minigame' | 'pull';
};

export const MISSIONS: Mission[] = [
  { id: 'd-login', period: 'daily', title: '每日登入簽到', target: 1, rewardGems: 80, rewardGold: 500, rewardStamina: 20, metric: 'login' },
  { id: 'd-stage', period: 'daily', title: '完成 1 次關卡', target: 1, rewardGems: 100, rewardGold: 800, metric: 'stage' },
  { id: 'd-interact', period: 'daily', title: '與角色互動 1 次', target: 1, rewardGems: 60, rewardGold: 500, metric: 'interact' },
  { id: 'd-minigame', period: 'daily', title: '參與 1 次週末約會企劃', target: 1, rewardGems: 120, rewardGold: 1000, metric: 'minigame' },
  { id: 'd-pull', period: 'daily', title: '進行 1 次心動召喚（可選）', target: 1, rewardGems: 100, rewardGold: 600, metric: 'pull' },
  { id: 'w-stage', period: 'weekly', title: '累計通關 3 次', target: 3, rewardGems: 300, rewardGold: 2500, metric: 'stage' },
  { id: 'w-minigame', period: 'weekly', title: '完成 2 次約會行程企劃', target: 2, rewardGems: 320, rewardGold: 2500, metric: 'minigame' }
];

export type ShopItem = {
  id: string;
  tab: 'gems' | 'daily' | 'material' | 'event';
  name: string;
  desc: string;
  priceLabel: string;
  costGold?: number;
  costEvent?: number;
  gainPaidGems?: number;
  gainFreeGems?: number;
  gainStamina?: number;
  gainMaterial?: number;
  badge?: string;
};

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'pack-33', tab: 'gems', name: '心動初遇鑽石包', desc: '模擬儲值測試｜獲得 60 鑽石', priceLabel: 'NT$ 33 (模擬)', gainPaidGems: 60, badge: '測試／模擬交易' },
  { id: 'pack-66', tab: 'gems', name: '微光心意鑽石包', desc: '模擬儲值測試｜獲得 300 鑽石', priceLabel: 'NT$ 66 (模擬)', gainPaidGems: 300, badge: '測試／模擬交易' },
  { id: 'pack-180', tab: 'gems', name: '澄曜標準補給包', desc: '模擬儲值測試｜獲得 1,500 鑽石', priceLabel: 'NT$ 180 (模擬)', gainPaidGems: 1500, badge: '測試／模擬交易' },
  { id: 'pack-500', tab: 'gems', name: '星夜進階禮包', desc: '模擬儲值測試｜獲得 5,000 鑽石', priceLabel: 'NT$ 500 (模擬)', gainPaidGems: 5000, badge: '測試／模擬交易' },
  { id: 'pack-899', tab: 'gems', name: '紫羅蘭典藏禮包', desc: '模擬儲值測試｜獲得 6,480 鑽石', priceLabel: 'NT$ 899 (模擬)', gainPaidGems: 6480, badge: '測試／模擬交易' },
  { id: 'pack-999', tab: 'gems', name: '銀藍總裁尊享包', desc: '模擬儲值測試｜獲得 10,000 鑽石', priceLabel: 'NT$ 999 (模擬)', gainPaidGems: 10000, badge: '測試／模擬交易' },
  { id: 'pack-1200', tab: 'gems', name: '心動密令豪華禮包', desc: '模擬儲值測試｜獲得 16,480 鑽石', priceLabel: 'NT$ 1,200 (模擬)', gainPaidGems: 16480, badge: '測試／模擬交易' },
  { id: 'daily-free', tab: 'daily', name: '秘書每日體力補給', desc: '每日免費領取體力 40 與鑽石 40', priceLabel: '免費領取', gainStamina: 40, gainFreeGems: 40, badge: '每日限一次' },
  { id: 'mat-break', tab: 'material', name: '回憶結晶 ×5', desc: '用於提升已取得卡面的突破階段', priceLabel: '2,000 金幣', costGold: 2000, gainMaterial: 5 },
  { id: 'mat-stam', tab: 'material', name: '提神拿鐵（體力 +30）', desc: '立即回復 30 點體力', priceLabel: '1,200 金幣', costGold: 1200, gainStamina: 30 },
  { id: 'evt-gem', tab: 'event', name: '限定活動鑽石禮包', desc: '獲得 300 鑽石', priceLabel: '60 活動幣', costEvent: 60, gainFreeGems: 300, badge: '活動限定' },
  { id: 'evt-mat', tab: 'event', name: '活動突破素材組', desc: '獲得回憶結晶 ×8', priceLabel: '50 活動幣', costEvent: 50, gainMaterial: 8 }
];

export type DateOption = {
  id: string;
  category: 'spot' | 'food' | 'gift';
  label: string;
  bestFor: CharacterId;
  timeCost: number;
};

export const DATE_PLANNER_OPTIONS: DateOption[] = [
  { id: 'spot-beach', category: 'spot', label: '海邊觀景平台', bestFor: 'zhirou', timeCost: 2 },
  { id: 'spot-tea', category: 'spot', label: '靜謐日式茶屋與花房', bestFor: 'wanqing', timeCost: 2 },
  { id: 'spot-museum', category: 'spot', label: '現代美術館私人導覽', bestFor: 'yucheng', timeCost: 2 },
  { id: 'food-dessert', category: 'food', label: '陽光甜點咖啡廳', bestFor: 'zhirou', timeCost: 1 },
  { id: 'food-wagashi', category: 'food', label: '季節和菓子與手沖茶', bestFor: 'wanqing', timeCost: 1 },
  { id: 'food-fine', category: 'food', label: '高樓頂層精緻餐廳', bestFor: 'yucheng', timeCost: 2 },
  { id: 'gift-soda', category: 'gift', label: '限量橘色汽水與手寫卡', bestFor: 'zhirou', timeCost: 1 },
  { id: 'gift-violet', category: 'gift', label: '夜間綻放紫羅蘭花束', bestFor: 'wanqing', timeCost: 1 },
  { id: 'gift-pen', category: 'gift', label: '銀灰色訂製鋼筆', bestFor: 'yucheng', timeCost: 1 }
];
