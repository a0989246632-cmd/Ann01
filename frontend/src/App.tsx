import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen, Sparkles, Images, CalendarDays, Store, Heart, Settings,
  Gift, Zap, Menu, X, ChevronLeft, Check, Lock, Play, RotateCcw, Star, Volume2, VolumeX, Swords
} from 'lucide-react';
import { CHARACTERS, CharacterId, getCharacter } from './data/characters';
import { ALL_CARDS, MemoryCard, Rarity } from './data/cards';
import { STORY_CHAPTERS, StoryChapter } from './data/story';
import { DATE_PLANNER_OPTIONS, MISSIONS, SHOP_ITEMS, STAGES, ShopItem, Stage } from './data/gameData';
import { toggleBGM } from './utils/bgm';

type SaveState = {
  playerName: string;
  level: number;
  exp: number;
  stamina: number;
  freeGems: number;
  paidGems: number;
  gold: number;
  materials: number;
  eventTokens: number;
  pity: number;
  exchangeTokens: number;
  ownedCards: Record<string, { count: number; breakthrough: number; level?: number }>;
  affinity: Record<CharacterId, number>;
  completedChapters: string[];
  storyFlags: string[];
  selectedRoute: CharacterId | null;
  clearedStages: string[];
  claimedMissions: string[];
  dailyFreeClaimed: boolean;
  missionProgress: Record<'login' | 'stage' | 'interact' | 'minigame' | 'pull', number>;
  textSpeed: 'slow' | 'normal' | 'fast';
  reducedMotion: boolean;
};

function calcCardPower(rarity: Rarity, level = 1, breakthrough = 0): number {
  const base = rarity === 'SSR' ? 320 : rarity === 'SR' ? 200 : 120;
  return base + (level - 1) * 35 + breakthrough * 120;
}

function cardArtAngle(code: string): number {
  const num = Number(code.replace(/\D/g, '')) || 1;
  return 110 + ((num * 37) % 160);
}

const STORAGE_KEY = 'heartbeat_protocol_save_v1';

const DEFAULT_SAVE: SaveState = {
  playerName: '特別秘書',
  level: 1,
  exp: 0,
  stamina: 120,
  freeGems: 12000,
  paidGems: 0,
  gold: 8000,
  materials: 5,
  eventTokens: 40,
  pity: 0,
  exchangeTokens: 0,
  ownedCards: { 'zhirou-r-01': { count: 1, breakthrough: 0, level: 1 } },
  affinity: { zhirou: 20, wanqing: 15, yucheng: 15 },
  completedChapters: [],
  storyFlags: [],
  selectedRoute: null,
  clearedStages: [],
  claimedMissions: [],
  dailyFreeClaimed: false,
  missionProgress: { login: 1, stage: 0, interact: 0, minigame: 0, pull: 0 },
  textSpeed: 'normal',
  reducedMotion: false
};

function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    return { ...DEFAULT_SAVE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SAVE;
  }
}

const NAV = [
  { id: 'story', label: '劇情', icon: BookOpen, desc: '共同主線與個人分歧路線' },
  { id: 'stages', label: '關卡', icon: Zap, desc: '主線、素材與活動關卡' },
  { id: 'gacha', label: '抽卡', icon: Sparkles, desc: '70 抽保底・140 抽兌換' },
  { id: 'cards', label: '卡面圖鑑', icon: Images, desc: '27 張專屬插畫與約會故事' },
  { id: 'events', label: '活動', icon: CalendarDays, desc: '心動週末企劃小遊戲' },
  { id: 'shop', label: '商店', icon: Store, desc: '模擬儲值與資源兌換' },
  { id: 'missions', label: '任務', icon: Gift, desc: '每日簽到與週常獎勵' },
  { id: 'characters', label: '角色', icon: Heart, desc: '檔案、互動與好感度' },
  { id: 'settings', label: '設定', icon: Settings, desc: '玩家名稱與偏好設定' }
];

type PullResult = { card: MemoryCard; isNew: boolean; guaranteed: boolean };

export default function App() {
  const [save, setSave] = useState<SaveState>(loadSave);
  const [page, setPage] = useState<string>('home');
  const [homeCharId, setHomeCharId] = useState<CharacterId>('zhirou');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bgmPlaying, setBgmPlaying] = useState(false);

  // Story VN state
  const [activeChapter, setActiveChapter] = useState<StoryChapter | null>(null);
  const [lineIdx, setLineIdx] = useState(0);
  const [choiceReply, setChoiceReply] = useState<{ speaker: string; text: string; speakerId?: CharacterId } | null>(null);
  const [autoPlay, setAutoPlay] = useState(false);

  // Gacha state
  const [poolType, setPoolType] = useState<'limited' | 'standard'>('limited');
  const [focusCharId, setFocusCharId] = useState<CharacterId>('zhirou');
  const [pullResults, setPullResults] = useState<PullResult[] | null>(null);
  const [gachaPhase, setGachaPhase] = useState<'idle' | 'orb' | 'ssr_anim' | 'card_reveal' | 'summary'>('idle');
  const [revealIndex, setRevealIndex] = useState<number>(0);
  const [batchHasSSR, setBatchHasSSR] = useState<boolean>(false);

  // Cards gallery state
  const [cardCharFilter, setCardCharFilter] = useState<'all' | CharacterId>('all');
  const [cardRarityFilter, setCardRarityFilter] = useState<'all' | Rarity>('all');
  const [cardOwnedFilter, setCardOwnedFilter] = useState<'all' | 'owned' | 'missing'>('all');
  const [selectedCard, setSelectedCard] = useState<MemoryCard | null>(null);
  const [cardStoryStep, setCardStoryStep] = useState<number>(0);
  const [cardStoryReply, setCardStoryReply] = useState<string | null>(null);

  // Event Minigame state
  const [mgChar, setMgChar] = useState<CharacterId>('zhirou');
  const [mgSpot, setMgSpot] = useState<string>('spot-beach');
  const [mgFood, setMgFood] = useState<string>('food-dessert');
  const [mgGift, setMgGift] = useState<string>('gift-soda');
  const [mgResult, setMgResult] = useState<{ score: number; comment: string; coins: number } | null>(null);

  // Shop tab state
  const [shopTab, setShopTab] = useState<'gems' | 'daily' | 'material' | 'event'>('gems');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  }, [save]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Orb animation auto-advance
  useEffect(() => {
    if (gachaPhase !== 'orb' || !pullResults || pullResults.length === 0) return;
    const t = window.setTimeout(() => {
      const first = pullResults[0];
      if (first.card.rarity === 'SSR' && !save.reducedMotion) {
        setGachaPhase('ssr_anim');
      } else {
        setGachaPhase('card_reveal');
      }
    }, 2400);
    return () => window.clearTimeout(t);
  }, [gachaPhase, pullResults, save.reducedMotion]);

  // VN auto-play
  useEffect(() => {
    if (!autoPlay || !activeChapter || choiceReply) return;
    const isLast = lineIdx >= activeChapter.lines.length - 1;
    if (isLast && activeChapter.choice) {
      setAutoPlay(false);
      return;
    }
    const ms = save.textSpeed === 'fast' ? 1400 : save.textSpeed === 'slow' ? 3400 : 2400;
    const t = window.setTimeout(() => {
      if (!isLast) setLineIdx((v) => v + 1);
      else setAutoPlay(false);
    }, ms);
    return () => window.clearTimeout(t);
  }, [autoPlay, activeChapter, lineIdx, choiceReply, save.textSpeed]);

  const homeChar = useMemo(() => getCharacter(homeCharId), [homeCharId]);
  const totalGems = save.freeGems + save.paidGems;
  const currentNav = useMemo(() => NAV.find((n) => n.id === page), [page]);
  const totalDeckPower = useMemo(() => {
    const powers = Object.entries(save.ownedCards)
      .map(([id, st]) => {
        const card = ALL_CARDS.find((c) => c.id === id);
        if (!card) return 0;
        return calcCardPower(card.rarity, st.level ?? 1, st.breakthrough);
      })
      .sort((a, b) => b - a);
    return powers.slice(0, 3).reduce((acc, v) => acc + v, 0);
  }, [save.ownedCards]);

  const notify = (msg: string) => setToast(msg);

  const interactWithCharacter = (charId: CharacterId) => {
    const ch = getCharacter(charId);
    const line = ch.dailyLines[Math.floor(Math.random() * ch.dailyLines.length)];
    setSave((s) => ({
      ...s,
      affinity: { ...s.affinity, [charId]: s.affinity[charId] + 2 },
      missionProgress: { ...s.missionProgress, interact: s.missionProgress.interact + 1 }
    }));
    notify(`${ch.name}：「${line}」（好感 +2）`);
  };

  // === Gacha (單抽 300 / 十連 2,700・十連保底 1 張以上 SR) ===
  const executePull = (count: 1 | 10) => {
    const cost = count === 10 ? 2700 : 300;
    if (totalGems < cost) {
      notify(`鑽石不足（需要 ${cost.toLocaleString()}），請先完成任務、通關或至商店模擬儲值。`);
      return;
    }
    const nextOwned = { ...save.ownedCards };
    let nextPity = save.pity;
    let nextTokens = save.exchangeTokens;
    let nextMaterials = save.materials;
    const freeDeduct = Math.min(save.freeGems, cost);
    const paidDeduct = cost - freeDeduct;

    const results: PullResult[] = [];
    let gotSRPlusInBatch = false;
    let hasSSR = false;

    const upPool = ALL_CARDS.filter((c) => c.rarity === 'SSR' && (poolType === 'standard' || c.charId === focusCharId));
    const srPool = ALL_CARDS.filter((c) => c.rarity === 'SR');
    const rPool = ALL_CARDS.filter((c) => c.rarity === 'R');

    for (let i = 0; i < count; i++) {
      if (poolType === 'limited') nextTokens += 1;
      const isPitySSR = poolType === 'limited' && nextPity >= 69;
      const isTenPullSRGuarantee = count === 10 && i === count - 1 && !gotSRPlusInBatch;
      const roll = Math.random();
      const isSSR = isPitySSR || roll < 0.04;
      const isSR = !isSSR && (isTenPullSRGuarantee || roll < 0.24);

      let card: MemoryCard;
      if (isSSR) {
        hasSSR = true;
        gotSRPlusInBatch = true;
        card = upPool[Math.floor(Math.random() * upPool.length)];
        if (poolType === 'limited') nextPity = 0;
      } else if (isSR) {
        gotSRPlusInBatch = true;
        card = srPool[Math.floor(Math.random() * srPool.length)];
        if (poolType === 'limited') nextPity += 1;
      } else {
        card = rPool[Math.floor(Math.random() * rPool.length)];
        if (poolType === 'limited') nextPity += 1;
      }

      const existing = nextOwned[card.id];
      const isNew = !existing;
      if (existing) {
        nextOwned[card.id] = { count: existing.count + 1, breakthrough: existing.breakthrough };
        nextMaterials += card.rarity === 'SSR' ? 5 : card.rarity === 'SR' ? 2 : 1;
      } else {
        nextOwned[card.id] = { count: 1, breakthrough: 0 };
      }
      results.push({ card, isNew, guaranteed: isPitySSR || isTenPullSRGuarantee });
    }

    setSave((s) => ({
      ...s,
      freeGems: s.freeGems - freeDeduct,
      paidGems: s.paidGems - paidDeduct,
      pity: nextPity,
      exchangeTokens: nextTokens,
      materials: nextMaterials,
      ownedCards: nextOwned,
      missionProgress: { ...s.missionProgress, pull: s.missionProgress.pull + count }
    }));

    setPullResults(results);
    setBatchHasSSR(hasSSR);
    setRevealIndex(0);
    setGachaPhase('orb');
  };

  const advanceReveal = () => {
    if (!pullResults) return;
    const nextIdx = revealIndex + 1;
    if (nextIdx >= pullResults.length) {
      setGachaPhase('summary');
      return;
    }
    setRevealIndex(nextIdx);
    const nextCard = pullResults[nextIdx].card;
    if (nextCard.rarity === 'SSR' && !save.reducedMotion) {
      setGachaPhase('ssr_anim');
    } else {
      setGachaPhase('card_reveal');
    }
  };

  const exchangeSSR = (card: MemoryCard) => {
    if (save.exchangeTokens < 140) {
      notify('兌換道具不足（需要 140 枚）。');
      return;
    }
    setSave((s) => {
      const existing = s.ownedCards[card.id];
      return {
        ...s,
        exchangeTokens: s.exchangeTokens - 140,
        ownedCards: {
          ...s.ownedCards,
          [card.id]: existing ? { ...existing, count: existing.count + 1 } : { count: 1, breakthrough: 0 }
        },
        materials: existing ? s.materials + 5 : s.materials
      };
    });
    notify(`成功兌換 SSR《${card.name}》！`);
  };

  // === Stages ===
  const runStage = (stage: Stage) => {
    if (save.stamina < stage.staminaCost) {
      notify(`體力不足（需要 ${stage.staminaCost}），可至商店或每日任務領取補給。`);
      return;
    }
    const firstClear = !save.clearedStages.includes(stage.id);
    const gemGain = firstClear ? stage.rewardGems : Math.round(stage.rewardGems * 0.25);
    setSave((s) => {
      const newExp = s.exp + 25;
      const leveledUp = newExp >= 100;
      return {
        ...s,
        stamina: s.stamina - stage.staminaCost,
        freeGems: s.freeGems + gemGain,
        gold: s.gold + stage.rewardGold,
        materials: s.materials + stage.rewardMaterial,
        eventTokens: s.eventTokens + (stage.rewardEventToken ?? 0),
        exp: leveledUp ? newExp - 100 : newExp,
        level: leveledUp ? s.level + 1 : s.level,
        clearedStages: firstClear ? [...s.clearedStages, stage.id] : s.clearedStages,
        missionProgress: { ...s.missionProgress, stage: s.missionProgress.stage + 1 }
      };
    });
    notify(`${stage.name} 通關！寶石 +${gemGain}、金幣 +${stage.rewardGold}、素材 +${stage.rewardMaterial}${stage.rewardEventToken ? `、活動幣 +${stage.rewardEventToken}` : ''}`);
  };

  // === Story ===
  const finishChapter = (ch: StoryChapter) => {
    const first = !save.completedChapters.includes(ch.id);
    setSave((s) => ({
      ...s,
      completedChapters: first ? [...s.completedChapters, ch.id] : s.completedChapters,
      freeGems: first ? s.freeGems + ch.rewardGems : s.freeGems,
      gold: first ? s.gold + ch.rewardGold : s.gold
    }));
    notify(first ? `完成 ${ch.code}《${ch.title}》！首通獎勵：寶石 +${ch.rewardGems}、金幣 +${ch.rewardGold}` : `已重溫 ${ch.code}《${ch.title}》`);
    setActiveChapter(null);
    setLineIdx(0);
    setChoiceReply(null);
    setAutoPlay(false);
  };

  // === Minigame ===
  const submitDatePlan = () => {
    const spot = DATE_PLANNER_OPTIONS.find((o) => o.id === mgSpot)!;
    const food = DATE_PLANNER_OPTIONS.find((o) => o.id === mgFood)!;
    const gift = DATE_PLANNER_OPTIONS.find((o) => o.id === mgGift)!;
    let score = 40;
    if (spot.bestFor === mgChar) score += 20;
    if (food.bestFor === mgChar) score += 20;
    if (gift.bestFor === mgChar) score += 20;
    const coins = Math.round(score * 0.6);
    const ch = getCharacter(mgChar);
    const comment =
      score === 100
        ? `${ch.name}：「這份行程完全命中我的心意……今天真的過得很開心。」`
        : score >= 80
        ? `${ch.name}：「安排得很用心，我很喜歡這個週末。」`
        : `${ch.name}：「雖然有點意外，但只要和你在一起也不錯。」`;

    setMgResult({ score, comment, coins });
    setSave((s) => ({
      ...s,
      eventTokens: s.eventTokens + coins,
      affinity: { ...s.affinity, [mgChar]: s.affinity[mgChar] + (score >= 80 ? 8 : 4) },
      missionProgress: { ...s.missionProgress, minigame: s.missionProgress.minigame + 1 }
    }));
    notify(`週末企劃完成！評分 ${score} 分，獲得活動幣 +${coins}`);
  };

  // === Shop ===
  const buyShopItem = (item: ShopItem) => {
    if (item.id === 'daily-free' && save.dailyFreeClaimed) {
      notify('今日免費補給已領取。');
      return;
    }
    if (item.costGold && save.gold < item.costGold) {
      notify('金幣不足。');
      return;
    }
    if (item.costEvent && save.eventTokens < item.costEvent) {
      notify('活動幣不足。');
      return;
    }
    setSave((s) => ({
      ...s,
      gold: s.gold - (item.costGold ?? 0),
      eventTokens: s.eventTokens - (item.costEvent ?? 0),
      paidGems: s.paidGems + (item.gainPaidGems ?? 0),
      freeGems: s.freeGems + (item.gainFreeGems ?? 0),
      stamina: Math.min(200, s.stamina + (item.gainStamina ?? 0)),
      materials: s.materials + (item.gainMaterial ?? 0),
      dailyFreeClaimed: item.id === 'daily-free' ? true : s.dailyFreeClaimed
    }));
    notify(item.badge === '測試／模擬交易' ? `【模擬交易完成】已增加「${item.name}」（未實際扣款）` : `兌換成功：${item.name}`);
  };

  // === Missions ===
  const claimMission = (id: string, rewardGems: number, rewardGold: number, rewardStamina = 0) => {
    if (save.claimedMissions.includes(id)) return;
    setSave((s) => ({
      ...s,
      freeGems: s.freeGems + rewardGems,
      gold: s.gold + rewardGold,
      stamina: Math.min(200, s.stamina + rewardStamina),
      claimedMissions: [...s.claimedMissions, id]
    }));
    notify(`領取任務獎勵：寶石 +${rewardGems}、金幣 +${rewardGold}${rewardStamina ? `、體力 +${rewardStamina}` : ''}`);
  };

  const filteredCards = useMemo(() => {
    return ALL_CARDS.filter((c) => {
      if (cardCharFilter !== 'all' && c.charId !== cardCharFilter) return false;
      if (cardRarityFilter !== 'all' && c.rarity !== cardRarityFilter) return false;
      const isOwned = Boolean(save.ownedCards[c.id]);
      if (cardOwnedFilter === 'owned' && !isOwned) return false;
      if (cardOwnedFilter === 'missing' && isOwned) return false;
      return true;
    });
  }, [cardCharFilter, cardRarityFilter, cardOwnedFilter, save.ownedCards]);

  // === Render Pages ===
  const renderHome = () => (
    <div className="home-grid">
      <section className="hero" style={{ '--accent': homeChar.color, background: `linear-gradient(115deg, ${homeChar.accentLight} 0%, #f5eef7 52%, #dde5f0 100%)` } as React.CSSProperties}>
        <div className="hero-copy">
          <span className="eyebrow">LUMEN GLOBAL · HEARTBEAT PROTOCOL</span>
          <h1>每一次心動，<br />都是未公開的密令。</h1>
          <p>{homeChar.name}：「{homeChar.quote}」</p>
          <div className="hero-btns">
            <button className="primary" onClick={() => setPage('story')}>繼續劇情 <span>→</span></button>
            <button className="secondary" onClick={() => interactWithCharacter(homeChar.id)}>點擊互動 +2 好感</button>
          </div>
        </div>
        <div className="hero-person" onClick={() => interactWithCharacter(homeChar.id)} title="點擊互動">
          <div className={`portrait portrait-img ${save.reducedMotion ? '' : 'idle-float'}`}>
            <img src={homeChar.portraitUrl} alt={homeChar.name} />
          </div>
          <span className="portrait-caption">{homeChar.name} · 好感 {save.affinity[homeChar.id]}</span>
        </div>
        <div className="hero-dots">
          {CHARACTERS.map((c) => (
            <button key={c.id} className={homeCharId === c.id ? 'active' : ''} onClick={() => setHomeCharId(c.id)} aria-label={`切換至${c.name}`} />
          ))}
        </div>
      </section>

      <section className="welcome panel">
        <div>
          <span className="eyebrow">TODAY'S STATUS · {save.selectedRoute ? `個人線：${getCharacter(save.selectedRoute).routeTitle}` : '共同主線進行中'}</span>
          <h3>歡迎回來，{save.playerName}</h3>
          <p>已完成章節 {save.completedChapters.length}/{STORY_CHAPTERS.length} ｜ 圖鑑收集 {Object.keys(save.ownedCards).length}/{ALL_CARDS.length} ｜ 活動幣 {save.eventTokens}</p>
        </div>
        <div className="daily-stamp">LV.{save.level}<br /><small>EXP {save.exp}/100</small></div>
      </section>

      <section className="feature-grid">
        {NAV.slice(0, 6).map((item) => (
          <button className="feature panel" key={item.id} onClick={() => setPage(item.id)}>
            <item.icon size={22} />
            <b>{item.label}</b>
            <small>{item.desc}</small>
            <span className="feature-arrow">↗</span>
          </button>
        ))}
      </section>
    </div>
  );

  const renderStory = () => {
    if (activeChapter) {
      const line = activeChapter.lines[Math.min(lineIdx, activeChapter.lines.length - 1)];
      const isLastLine = lineIdx >= activeChapter.lines.length - 1;
      const speakerChar = (choiceReply?.speakerId ?? line.speakerId) ? getCharacter((choiceReply?.speakerId ?? line.speakerId)!) : null;
      const displaySpeaker = choiceReply ? choiceReply.speaker : line.speaker;
      const displayText = (choiceReply ? choiceReply.text : line.text).replace('{player}', save.playerName);

      return (
        <div className="vn-stage" style={{ background: line.bgTint ?? 'linear-gradient(135deg,#e8dce9,#dce5ef)' }}>
          <div className="vn-topbar">
            <button className="secondary sm" onClick={() => { setActiveChapter(null); setChoiceReply(null); setAutoPlay(false); }}>← 返回章節</button>
            <span className="vn-title">{activeChapter.code}・{activeChapter.title}</span>
            <button className={`secondary sm ${autoPlay ? 'active-btn' : ''}`} onClick={() => setAutoPlay((v) => !v)}>
              {autoPlay ? '自動播放中' : '自動播放'}
            </button>
          </div>

          <div className="vn-portrait-area">
            {speakerChar && (
              <div className="vn-portrait portrait-img">
                <img src={speakerChar.portraitUrl} alt={speakerChar.name} />
                {line.expression && <small>{line.expression}</small>}
              </div>
            )}
          </div>

          <div className="vn-box">
            <div className="vn-speaker" style={speakerChar ? { color: speakerChar.color } : undefined}>{displaySpeaker}</div>
            <p className="vn-text">{displayText}</p>

            {isLastLine && activeChapter.choice && !choiceReply ? (
              <div className="vn-choices">
                <small className="vn-prompt">{activeChapter.choice.prompt}</small>
                {activeChapter.choice.options.map((opt, idx) => (
                  <button
                    key={idx}
                    className="vn-choice-btn"
                    onClick={() => {
                      setChoiceReply({ speaker: opt.reply.speaker, text: opt.reply.text, speakerId: opt.reply.speakerId });
                      setSave((s) => ({
                        ...s,
                        affinity: opt.charId ? { ...s.affinity, [opt.charId]: s.affinity[opt.charId] + opt.affinity } : s.affinity,
                        storyFlags: s.storyFlags.includes(opt.flag) ? s.storyFlags : [...s.storyFlags, opt.flag],
                        selectedRoute: opt.flag.startsWith('route_') && opt.charId ? opt.charId : s.selectedRoute
                      }));
                    }}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            ) : (
              <div className="vn-actions">
                <span className="vn-progress">{Math.min(lineIdx + 1, activeChapter.lines.length)} / {activeChapter.lines.length}</span>
                {isLastLine ? (
                  <button className="primary sm" onClick={() => finishChapter(activeChapter)}>完成章節 ✦</button>
                ) : (
                  <button className="primary sm" onClick={() => setLineIdx((v) => v + 1)}>下一句 →</button>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="page-content">
        <div className="page-heading">
          <span className="eyebrow">STORY & STAGE · 戀與模式</span>
          <h1>劇情與關卡</h1>
          <p>
            第一視角主線劇情與關卡交織推進｜我的前三強卡面總戰力：
            <b> <Swords size={13} style={{ verticalAlign: '-2px' }} /> {totalDeckPower}</b>
          </p>
        </div>

        <div className="chapter-list">
          {STORY_CHAPTERS.map((ch) => {
            const done = save.completedChapters.includes(ch.id);
            const canPass = totalDeckPower >= ch.recommendedPower;
            return (
              <div className="chapter-card panel" key={ch.id}>
                <div className="chapter-info">
                  <div className="stage-head" style={{ justifyContent: 'flex-start', gap: 8 }}>
                    <span className={`badge ${done ? 'badge-done' : ''}`}>{done ? '已通關' : ch.code}</span>
                    <span className={`chip ${canPass ? 'active' : ''}`} style={canPass ? { background: '#3d7a57', borderColor: '#3d7a57' } : undefined}>
                      建議戰力 {ch.recommendedPower}
                    </span>
                    <span className="chip">⚡ -{ch.staminaCost}</span>
                  </div>
                  <h3>{ch.code}《{ch.title}》</h3>
                  <p>{ch.subtitle}</p>
                  <small>首通獎勵：鑽石 {ch.rewardGems}・金幣 {ch.rewardGold}</small>
                </div>
                <button
                  className="primary sm"
                  onClick={() => {
                    if (!done && save.stamina < ch.staminaCost) {
                      notify(`體力不足（需要 ${ch.staminaCost}），可先領取每日補給。`);
                      return;
                    }
                    if (!done && !canPass) {
                      notify(`戰力不足（目前 ${totalDeckPower} / 建議 ${ch.recommendedPower}）！請前往「羈絆」升級或突破卡面提升戰力。`);
                      return;
                    }
                    if (!done) setSave((s) => ({ ...s, stamina: s.stamina - ch.staminaCost }));
                    setActiveChapter(ch);
                    setLineIdx(0);
                    setChoiceReply(null);
                  }}
                >
                  <Play size={14} /> {done ? '重溫劇情' : canPass ? '開始章節' : '戰力不足'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="page-heading" style={{ marginTop: 28 }}>
          <span className="eyebrow">RESOURCE STAGES</span>
          <h2 style={{ fontFamily: "'Noto Serif TC'", color: '#5e4b65', margin: '6px 0' }}>素材與活動關卡</h2>
          <p>體力：<b>{save.stamina} / 120</b>｜挑戰取得金幣、突破結晶與活動幣。</p>
        </div>
        <div className="stage-grid">
          {STAGES.filter((s) => s.type !== 'main').map((st) => {
            const cleared = save.clearedStages.includes(st.id);
            return (
              <div className="stage-card panel" key={st.id}>
                <div className="stage-head">
                  <span className={`badge type-${st.type}`}>{st.type === 'material' ? '素材' : '活動'}・{st.code}</span>
                  {cleared && <span className="stars">★★★</span>}
                </div>
                <h3>{st.name}</h3>
                <p>{st.desc}</p>
                <div className="stage-meta">
                  <span>⚡ -{st.staminaCost}</span>
                  <span>◇ +{cleared ? Math.round(st.rewardGems * 0.25) : st.rewardGems}</span>
                  <span>素材 +{st.rewardMaterial}</span>
                </div>
                <button className="primary sm full" onClick={() => runStage(st)}>進入關卡</button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderStages = () => (
    <div className="page-content">
      <div className="page-heading">
        <span className="eyebrow">STAGE MAP</span>
        <h1>關卡與體力</h1>
        <p>當前體力：<b>{save.stamina} / 120</b>｜消耗體力推進關卡，取得寶石、金幣、突破素材與活動幣。</p>
      </div>
      <div className="stage-grid">
        {STAGES.map((st) => {
          const cleared = save.clearedStages.includes(st.id);
          return (
            <div className="stage-card panel" key={st.id}>
              <div className="stage-head">
                <span className={`badge type-${st.type}`}>{st.type === 'main' ? '主線' : st.type === 'material' ? '素材' : '活動'}・{st.code}</span>
                {cleared && <span className="stars">★★★</span>}
              </div>
              <h3>{st.name}</h3>
              <p>{st.desc}</p>
              <div className="stage-meta">
                <span>⚡ -{st.staminaCost}</span>
                <span>◇ +{cleared ? Math.round(st.rewardGems * 0.25) : st.rewardGems}</span>
                <span>素材 +{st.rewardMaterial}</span>
                {st.rewardEventToken && <span>活動幣 +{st.rewardEventToken}</span>}
              </div>
              <button className="primary sm full" onClick={() => runStage(st)}>進入關卡</button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderGacha = () => {
    const focusChar = getCharacter(focusCharId);
    const exchangeable = ALL_CARDS.filter((c) => c.rarity === 'SSR' && c.charId === focusCharId);
    return (
      <div className="page-content">
        <div className="page-heading">
          <span className="eyebrow">WISH TREE · HEARTBEAT SUMMON</span>
          <h1>心動召喚（許願樹）</h1>
          <p>單抽 300 鑽石｜十連 2,700 鑽石・<b>十連必保底 1 張以上 SR</b>｜70 抽必出 UP SSR。</p>
        </div>

        <div className="tab-row">
          <button className={poolType === 'limited' ? 'tab active' : 'tab'} onClick={() => setPoolType('limited')}>當期限定 UP 卡池</button>
          <button className={poolType === 'standard' ? 'tab active' : 'tab'} onClick={() => setPoolType('standard')}>常駐全角色卡池</button>
        </div>

        {poolType === 'limited' && (
          <div className="char-switch-row">
            <span>選擇 UP 角色：</span>
            {CHARACTERS.map((c) => (
              <button key={c.id} className={`chip ${focusCharId === c.id ? 'active' : ''}`} style={focusCharId === c.id ? { background: c.color, color: '#fff', borderColor: c.color } : undefined} onClick={() => setFocusCharId(c.id)}>
                {c.name}
              </button>
            ))}
          </div>
        )}

        <div className="gacha-banner" style={{ background: poolType === 'limited' ? `linear-gradient(115deg, ${focusChar.accentLight}, #e8dce9)` : undefined }}>
          <div>
            <span className="rarity">{poolType === 'limited' ? `SSR UP · ${focusChar.name}` : 'STANDARD · 27 CARDS'}</span>
            <h2>{poolType === 'limited' ? `專屬動畫《${focusChar.ssrAnimTitle}》` : '與你相遇的每一刻'}</h2>
            <p>{poolType === 'limited' ? focusChar.ssrAnimDesc : '收錄三位角色共 27 張常駐卡面（9 SSR / 9 SR / 9 R）'}</p>
            {poolType === 'limited' && (
              <div className="pity-track">
                <span>距離保底</span><b>{70 - save.pity} 抽</b>
                <span className="track"><i style={{ width: `${(save.pity / 70) * 100}%`, background: focusChar.color }} /></span>
              </div>
            )}
          </div>
          <div className="gacha-orb" style={poolType === 'limited' ? { background: focusChar.gradient } : undefined}>✦</div>
        </div>

        <div className="draw-actions">
          <button className="primary" onClick={() => executePull(1)}>單抽　300 ◇</button>
          <button className="secondary" onClick={() => executePull(10)}>十連　2,700 ◇（必得 SR）</button>
          <div className="token-count">兌換道具：<b>{save.exchangeTokens} / 140</b></div>
        </div>

        {pullResults && (
          <div className="panel pull-results">
            <div className="result-head">
              <b>本次召喚結果（{pullResults.length} 連）</b>
              <button className="secondary sm" onClick={() => setPullResults(null)}>收合</button>
            </div>
            <div className="result-grid">
              {pullResults.map((r, i) => (
                <div key={i} className={`result-card rarity-${r.card.rarity}`} style={{ '--card': r.card.color } as React.CSSProperties}>
                  <span className="r-tag">{r.card.rarity}</span>
                  <b>{r.card.name}</b>
                  <small>{r.card.charName}{r.isNew ? '・NEW' : '・轉素材'}</small>
                  {r.guaranteed && <em className="pity-badge">保底</em>}
                </div>
              ))}
            </div>
          </div>
        )}

        {poolType === 'limited' && (
          <div className="panel exchange-box">
            <h3>當期 140 抽兌換所（{focusChar.name} SSR）</h3>
            <div className="exchange-grid">
              {exchangeable.map((c) => (
                <div key={c.id} className="exchange-item">
                  <div><b>{c.name}</b><small>{c.scene}</small></div>
                  <button className="secondary sm" disabled={save.exchangeTokens < 140} onClick={() => exchangeSSR(c)}>140 兌換</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderCards = () => (
    <div className="page-content">
      <div className="page-heading">
        <span className="eyebrow">MEMORY ARCHIVE · 27 CARDS</span>
        <h1>卡面圖鑑（{Object.keys(save.ownedCards).length} / {ALL_CARDS.length}）</h1>
        <p>點擊已取得卡面即可閱讀專屬約會故事、進行互動選項與突破強化。</p>
      </div>

      <div className="filter-bar">
        <div className="chip-group">
          {(['all', 'zhirou', 'wanqing', 'yucheng'] as const).map((id) => (
            <button key={id} className={`chip ${cardCharFilter === id ? 'active' : ''}`} onClick={() => setCardCharFilter(id)}>
              {id === 'all' ? '全部角色' : getCharacter(id).name}
            </button>
          ))}
        </div>
        <div className="chip-group">
          {(['all', 'SSR', 'SR', 'R'] as const).map((r) => (
            <button key={r} className={`chip ${cardRarityFilter === r ? 'active' : ''}`} onClick={() => setCardRarityFilter(r)}>
              {r === 'all' ? '全稀有度' : r}
            </button>
          ))}
          {(['all', 'owned', 'missing'] as const).map((o) => (
            <button key={o} className={`chip ${cardOwnedFilter === o ? 'active' : ''}`} onClick={() => setCardOwnedFilter(o)}>
              {o === 'all' ? '全部' : o === 'owned' ? '已擁有' : '未取得'}
            </button>
          ))}
        </div>
      </div>

      <div className="card-grid">
        {filteredCards.map((c) => {
          const own = save.ownedCards[c.id];
          return (
            <article
              className={`memory-card ${own ? 'owned' : 'locked'}`}
              key={c.id}
              style={{ '--card': c.color } as React.CSSProperties}
              onClick={() => {
                if (!own) { notify(`尚未取得《${c.name}》，可透過「抽卡」獲得。`); return; }
                setSelectedCard(c);
                setCardStoryStep(0);
                setCardStoryReply(null);
              }}
            >
              <div className="memory-art">
                <img className="memory-bg-img" src={c.imageUrl ?? getCharacter(c.charId).portraitUrl} alt={c.charName} />
                <div
                  className="memory-art-scrim"
                  style={{ background: `linear-gradient(${cardArtAngle(c.code)}deg, ${c.color}aa 0%, #24192ecc 100%)` }}
                />
                <span className="r-pill">{c.rarity}</span>
                {!own && <Lock className="lock-icon" size={26} />}
                <b>{own ? c.charName : '？？？'}</b>
                <small>{own ? c.scene : c.code}</small>
              </div>
              <div className="memory-meta">
                <b>{own ? c.name : '尚未解鎖卡面'}</b>
                <small>
                  {own
                    ? `LV.${own.level ?? 1}・戰力 ${calcCardPower(c.rarity, own.level ?? 1, own.breakthrough)}・突破 +${own.breakthrough}`
                    : `${c.charName}・${c.rarity}`}
                </small>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );

  const renderEvents = () => {
    const ch = getCharacter(mgChar);
    return (
      <div className="page-content">
        <div className="page-heading">
          <span className="eyebrow">LIMITED EVENT</span>
          <h1>《心動週末企劃》小遊戲</h1>
          <p>依照角色偏好安排景點、餐點與禮物，完成後可獲得活動幣與好感度！</p>
        </div>

        <div className="panel minigame-panel">
          <div className="char-switch-row">
            <span>企劃對象：</span>
            {CHARACTERS.map((c) => (
              <button key={c.id} className={`chip ${mgChar === c.id ? 'active' : ''}`} style={mgChar === c.id ? { background: c.color, color: '#fff' } : undefined} onClick={() => { setMgChar(c.id); setMgResult(null); }}>
                {c.name}
              </button>
            ))}
          </div>
          <p className="hint-line">提示：{ch.name} 偏好 <b>{ch.preferences.join('、')}</b></p>

          <div className="mg-grid">
            <div className="mg-col">
              <h4>1. 選擇景點</h4>
              {DATE_PLANNER_OPTIONS.filter((o) => o.category === 'spot').map((o) => (
                <button key={o.id} className={`mg-opt ${mgSpot === o.id ? 'selected' : ''}`} onClick={() => setMgSpot(o.id)}>{o.label}</button>
              ))}
            </div>
            <div className="mg-col">
              <h4>2. 選擇餐飲</h4>
              {DATE_PLANNER_OPTIONS.filter((o) => o.category === 'food').map((o) => (
                <button key={o.id} className={`mg-opt ${mgFood === o.id ? 'selected' : ''}`} onClick={() => setMgFood(o.id)}>{o.label}</button>
              ))}
            </div>
            <div className="mg-col">
              <h4>3. 選擇禮物</h4>
              {DATE_PLANNER_OPTIONS.filter((o) => o.category === 'gift').map((o) => (
                <button key={o.id} className={`mg-opt ${mgGift === o.id ? 'selected' : ''}`} onClick={() => setMgGift(o.id)}>{o.label}</button>
              ))}
            </div>
          </div>

          <div className="mg-submit">
            <button className="primary" onClick={submitDatePlan}>提交約會企劃 ✦</button>
            <span>目前持有活動幣：<b>{save.eventTokens}</b></span>
          </div>

          {mgResult && (
            <div className="mg-result">
              <b>默契評分：{mgResult.score} / 100（活動幣 +{mgResult.coins}）</b>
              <p>{mgResult.comment}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderShop = () => (
    <div className="page-content">
      <div className="page-heading">
        <span className="eyebrow">SIMULATION SHOP</span>
        <h1>商店與模擬儲值</h1>
        <p>首版所有寶石禮包均為<b>測試／模擬交易</b>，不會串接真實金流或扣款。</p>
      </div>
      <div className="tab-row">
        {([['gems', '寶石禮包'], ['daily', '每日補給'], ['material', '素材商店'], ['event', '活動商店']] as const).map(([id, label]) => (
          <button key={id} className={shopTab === id ? 'tab active' : 'tab'} onClick={() => setShopTab(id)}>{label}</button>
        ))}
      </div>
      <div className="stage-grid">
        {SHOP_ITEMS.filter((i) => i.tab === shopTab).map((item) => (
          <div className="stage-card panel" key={item.id}>
            {item.badge && <span className="badge">{item.badge}</span>}
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <button className="primary sm full" disabled={item.id === 'daily-free' && save.dailyFreeClaimed} onClick={() => buyShopItem(item)}>
              {item.id === 'daily-free' && save.dailyFreeClaimed ? '今日已領取' : item.priceLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMissions = () => (
    <div className="page-content">
      <div className="page-heading">
        <span className="eyebrow">DAILY & WEEKLY</span>
        <h1>任務中心</h1>
        <p>完成每日與每週任務，領取免費寶石、金幣與體力補給。</p>
      </div>
      <div className="chapter-list">
        {MISSIONS.map((m) => {
          const cur = Math.min(save.missionProgress[m.metric], m.target);
          const ready = cur >= m.target;
          const claimed = save.claimedMissions.includes(m.id);
          return (
            <div className="chapter-card panel" key={m.id}>
              <div className="chapter-info">
                <span className="badge">{m.period === 'daily' ? '每日' : '每週'}</span>
                <h3>{m.title}（{cur}/{m.target}）</h3>
                <small>獎勵：寶石 +{m.rewardGems}・金幣 +{m.rewardGold}{m.rewardStamina ? `・體力 +${m.rewardStamina}` : ''}</small>
              </div>
              <button className={claimed ? 'secondary sm' : 'primary sm'} disabled={!ready || claimed} onClick={() => claimMission(m.id, m.rewardGems, m.rewardGold, m.rewardStamina)}>
                {claimed ? <><Check size={14} /> 已領取</> : ready ? '領取' : '未達成'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderCharacters = () => (
    <div className="page-content">
      <div className="page-heading">
        <span className="eyebrow">CHARACTER FILES</span>
        <h1>角色檔案與好感</h1>
        <p>切換主推角色或點擊互動，提升彼此的好感度與羈絆。</p>
      </div>
      <div className="character-list">
        {CHARACTERS.map((c) => {
          const ownedCount = ALL_CARDS.filter((card) => card.charId === c.id && save.ownedCards[card.id]).length;
          return (
            <div className="character-row panel" key={c.id}>
              <div className="mini-portrait portrait-img"><img src={c.portraitUrl} alt={c.name} /></div>
              <div className="char-body">
                <div className="char-title-row">
                  <b>{c.name}</b>
                  <small>{c.role}・{c.age} 歲</small>
                </div>
                <p>{c.bio}</p>
                <div className="char-tags">
                  <span className="chip active" style={{ background: c.accentLight, color: c.accentDark, borderColor: 'transparent' }}>個人線 {c.routeTitle}</span>
                  <span className="chip">好感 {save.affinity[c.id]}</span>
                  <span className="chip">圖鑑 {ownedCount}/9</span>
                </div>
              </div>
              <div className="char-actions">
                <button className="primary sm" onClick={() => interactWithCharacter(c.id)}>互動 +2</button>
                <button className="secondary sm" onClick={() => { setHomeCharId(c.id); setPage('home'); }}>設為主頁</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="page-content">
      <div className="page-heading">
        <span className="eyebrow">SETTINGS & SAVE</span>
        <h1>遊戲設定</h1>
        <p>所有進度自動儲存於瀏覽器本機。</p>
      </div>
      <div className="panel settings-panel">
        <label className="setting-row">
          <span>玩家稱呼</span>
          <input value={save.playerName} onChange={(e) => setSave((s) => ({ ...s, playerName: e.target.value || '特別秘書' }))} maxLength={12} />
        </label>
        <div className="setting-row">
          <span>劇情自動播放速度</span>
          <div className="chip-group">
            {(['slow', 'normal', 'fast'] as const).map((sp) => (
              <button key={sp} className={`chip ${save.textSpeed === sp ? 'active' : ''}`} onClick={() => setSave((s) => ({ ...s, textSpeed: sp }))}>
                {sp === 'slow' ? '慢' : sp === 'normal' ? '中' : '快'}
              </button>
            ))}
          </div>
        </div>
        <div className="setting-row">
          <span>減少動畫模式（關閉抽卡強光）</span>
          <button className={`chip ${save.reducedMotion ? 'active' : ''}`} onClick={() => setSave((s) => ({ ...s, reducedMotion: !s.reducedMotion }))}>
            {save.reducedMotion ? '已開啟' : '已關閉'}
          </button>
        </div>
        <div className="setting-row">
          <span>重置存檔</span>
          <button className="secondary sm danger" onClick={() => { if (window.confirm('確定要清除所有遊戲進度並重新開始嗎？')) { localStorage.removeItem(STORAGE_KEY); setSave(DEFAULT_SAVE); notify('存檔已重置。'); } }}>
            <RotateCcw size={14} /> 重置所有進度
          </button>
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    switch (page) {
      case 'home': return renderHome();
      case 'story': return renderStory();
      case 'stages': return renderStages();
      case 'gacha': return renderGacha();
      case 'cards': return renderCards();
      case 'events': return renderEvents();
      case 'shop': return renderShop();
      case 'missions': return renderMissions();
      case 'characters': return renderCharacters();
      case 'settings': return renderSettings();
      default: return renderHome();
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage('home')}>
          <span className="brand-mark">✧</span>
          <span><b>心動密令</b><small>HEARTBEAT PROTOCOL</small></span>
        </button>
        <div className="resources">
          <button
            className="bgm-btn"
            onClick={() => {
              const next = toggleBGM(bgmPlaying);
              setBgmPlaying(next);
              notify(next ? '♪ 已開啟柔和抒情背景輕音樂' : '已暫停背景輕音樂');
            }}
            aria-label="切換背景音樂"
            title={bgmPlaying ? '暫停背景音樂' : '播放柔和背景輕音樂'}
          >
            {bgmPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <span>⚡ {save.stamina}/120</span>
          <span>◇ {totalGems.toLocaleString()}</span>
          <span className="hide-mobile">● {save.gold.toLocaleString()}</span>
        </div>
        <button className="menu-toggle" onClick={() => setMobileMenu((v) => !v)}>{mobileMenu ? <X /> : <Menu />}</button>
      </header>

      <div className="layout">
        <aside className={mobileMenu ? 'sidebar open' : 'sidebar'}>
          <div className="profile-mini">
            <div className="avatar">秘</div>
            <div><b>{save.playerName}</b><small>LV. {save.level} · 澄曜特別秘書</small></div>
          </div>
          <span className="nav-label">MAIN MENU</span>
          {NAV.map((n) => (
            <button key={n.id} className={page === n.id ? 'nav-item selected' : 'nav-item'} onClick={() => { setPage(n.id); setMobileMenu(false); setActiveChapter(null); }}>
              <n.icon size={18} />{n.label}{page === n.id && <i />}
            </button>
          ))}
          <div className="sidebar-foot">澄曜國際 · 曜京總部<br />BUILD 1.0 PLAYABLE</div>
        </aside>

        <main className="main">
          <div className="breadcrumb">
            <button onClick={() => { setPage('home'); setActiveChapter(null); }}>主頁</button>
            {page !== 'home' && <><ChevronLeft size={14} /><span>{currentNav?.label}</span></>}
          </div>
          {renderPage()}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && <div className="toast-float">{toast}</div>}

      {/* Stage 1: Rotating Orb Animation (Blue if no SSR, Rainbow if SSR) */}
      {gachaPhase === 'orb' && (
        <div
          className={`orb-overlay ${batchHasSSR ? 'orb-rainbow' : 'orb-blue'}`}
          onClick={() => {
            if (!pullResults || pullResults.length === 0) return;
            const first = pullResults[0];
            setGachaPhase(first.card.rarity === 'SSR' && !save.reducedMotion ? 'ssr_anim' : 'card_reveal');
          }}
        >
          <div className="orb-halo orb-halo-outer" />
          <div className="orb-halo orb-halo-inner" />
          <div className="orb-core">✦</div>
          <div className="orb-caption">
            <span>{batchHasSSR ? '命運共鳴・璀璨彩光降臨' : '心動共鳴・微藍星光凝聚'}</span>
            <small>點擊略過光球演出</small>
          </div>
        </div>
      )}

      {/* Stage 2: Exclusive Elemental SSR Animation (before revealing the SSR card) */}
      {gachaPhase === 'ssr_anim' && pullResults && pullResults[revealIndex] && (() => {
        const currentCard = pullResults[revealIndex].card;
        const ch = getCharacter(currentCard.charId);
        return (
          <div
            className={`ssr-overlay ssr-el-${ch.element}`}
            onClick={() => setGachaPhase('card_reveal')}
          >
            <div className="ssr-fx-layer" />
            <div className="ssr-rings" />
            <div className="ssr-content">
              <span className="ssr-eyebrow">SSR EXCLUSIVE · {ch.elementLabel}元素 · {ch.ssrAnimTitle}</span>
              <div className="ssr-element-badge">
                {ch.element === 'frost' ? '❄' : ch.element === 'sun' ? '☀' : '⚡'}
              </div>
              <h2>{ch.name}</h2>
              <p>{ch.ssrAnimDesc}</p>
              <button className="primary" onClick={(e) => { e.stopPropagation(); setGachaPhase('card_reveal'); }}>
                揭曉 SSR 卡面 ✦
              </button>
            </div>
          </div>
        );
      })()}

      {/* Stage 3: One-by-One Card Reveal */}
      {gachaPhase === 'card_reveal' && pullResults && pullResults[revealIndex] && (() => {
        const item = pullResults[revealIndex];
        const ch = getCharacter(item.card.charId);
        return (
          <div className="reveal-overlay" onClick={advanceReveal}>
            <div className="reveal-progress">{revealIndex + 1} / {pullResults.length}</div>
            <div
              className={`reveal-card rarity-${item.card.rarity}`}
              style={{ '--card': item.card.color } as React.CSSProperties}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={item.card.imageUrl ?? ch.portraitUrl} alt={ch.name} className="reveal-img" />
              <div className="reveal-scrim" />
              <span className={`r-pill r-pill-${item.card.rarity}`}>{item.card.rarity}</span>
              {item.isNew && <span className="new-pill">NEW</span>}
              {item.guaranteed && <span className="pity-pill">保底</span>}
              <div className="reveal-info">
                <small>{ch.name}・{ch.elementLabel}</small>
                <h2>《{item.card.name}》</h2>
                <p>{item.card.scene}</p>
              </div>
            </div>
            <div className="reveal-actions" onClick={(e) => e.stopPropagation()}>
              <button className="secondary sm" onClick={() => setGachaPhase('summary')}>跳過全部</button>
              <button className="primary sm" onClick={advanceReveal}>
                {revealIndex + 1 < pullResults.length ? '下一張 →' : '查看總覽 ✦'}
              </button>
            </div>
          </div>
        );
      })()}

      {/* Mobile Bottom Navigation Bar (戀與製作人風格) */}
      <nav className="mobile-bottom-nav" aria-label="主導覽列">
        {[
          { id: 'home', label: '首頁', icon: Heart },
          { id: 'story', label: '劇情', icon: BookOpen },
          { id: 'gacha', label: '許願', icon: Sparkles },
          { id: 'cards', label: '羈絆', icon: Images },
          { id: 'shop', label: '商店', icon: Store }
        ].map((item) => (
          <button
            key={item.id}
            className={`mbn-item ${page === item.id ? 'active' : ''}`}
            onClick={() => { setPage(item.id); setActiveChapter(null); setMobileMenu(false); }}
          >
            <item.icon size={19} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Card Detail & Playable Date Story Modal */}
      {selectedCard && (() => {
        const own = save.ownedCards[selectedCard.id];
        const ch = getCharacter(selectedCard.charId);
        return (
          <div className="modal-backdrop" onClick={() => setSelectedCard(null)}>
            <div className="modal panel" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head" style={{ background: ch.gradient }}>
                <div>
                  <span className="r-pill light">{selectedCard.rarity}・{selectedCard.code}</span>
                  <h2>{selectedCard.name}</h2>
                  <small>{selectedCard.charName}｜{selectedCard.scene}</small>
                </div>
                <button className="modal-close" onClick={() => setSelectedCard(null)}><X size={20} /></button>
              </div>
              <div className="modal-body">
                <div className="card-meta-tags">
                  <span className="chip">服裝：{selectedCard.outfit}</span>
                  <span className="chip">氛圍：{selectedCard.mood}</span>
                  <span className="chip active">LV.{own?.level ?? 1}・戰力 {calcCardPower(selectedCard.rarity, own?.level ?? 1, own?.breakthrough ?? 0)}</span>
                  <span className="chip">突破 +{own?.breakthrough ?? 0}</span>
                </div>

                <div className="date-story-box">
                  <h4>專屬約會故事</h4>
                  <p>{selectedCard.storyIntro[Math.min(cardStoryStep, selectedCard.storyIntro.length - 1)]}</p>
                  {cardStoryStep < selectedCard.storyIntro.length - 1 ? (
                    <button className="primary sm" onClick={() => setCardStoryStep((v) => v + 1)}>繼續閱讀 →</button>
                  ) : !cardStoryReply ? (
                    <div className="vn-choices">
                      <small>{selectedCard.choicePrompt}</small>
                      {selectedCard.choices.map((opt, idx) => (
                        <button
                          key={idx}
                          className="vn-choice-btn"
                          onClick={() => {
                            setCardStoryReply(opt.reply);
                            setSave((s) => ({
                              ...s,
                              affinity: { ...s.affinity, [selectedCard.charId]: s.affinity[selectedCard.charId] + opt.affinityGain }
                            }));
                            notify(`${ch.name} 好感 +${opt.affinityGain}`);
                          }}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="story-reply">
                      <p>{cardStoryReply}</p>
                      <small><Star size={12} /> {selectedCard.endingNote}</small>
                    </div>
                  )}
                </div>

                <div className="modal-footer">
                  <button
                    className="primary sm"
                    disabled={save.gold < 600}
                    onClick={() => {
                      if (save.gold < 600) return;
                      const nextLv = (save.ownedCards[selectedCard.id]?.level ?? 1) + 1;
                      setSave((s) => ({
                        ...s,
                        gold: s.gold - 600,
                        ownedCards: {
                          ...s.ownedCards,
                          [selectedCard.id]: { ...s.ownedCards[selectedCard.id], level: nextLv }
                        }
                      }));
                      notify(`《${selectedCard.name}》升至 LV.${nextLv}（戰力 +35）！`);
                    }}
                  >
                    升級 +35戰力（600金）
                  </button>
                  <button
                    className="secondary sm"
                    disabled={save.materials < 3}
                    onClick={() => {
                      if (save.materials < 3) return;
                      setSave((s) => ({
                        ...s,
                        materials: s.materials - 3,
                        ownedCards: {
                          ...s.ownedCards,
                          [selectedCard.id]: { ...s.ownedCards[selectedCard.id], breakthrough: (s.ownedCards[selectedCard.id]?.breakthrough ?? 0) + 1 }
                        }
                      }));
                      notify(`《${selectedCard.name}》突破成功（戰力 +120）！`);
                    }}
                  >
                    突破 +120戰力（素材 3）
                  </button>
                  <button className="secondary sm" onClick={() => setSelectedCard(null)}>關閉</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      <footer>
        © HEARTBEAT PROTOCOL · 心動密令 <span>在所有被安排好的行程之外，留下一個只屬於彼此的選擇。</span>
      </footer>
    </div>
  );
}
