import express from 'express';
import cors from 'cors';
import { randomInt, randomUUID } from 'node:crypto';

const app = express();
app.use(cors());
app.use(express.json());

const characters = [
  { id: 'zhirou', name: '林芷柔', age: 27, color: 'warm-orange', role: '品牌企劃部資深專員' },
  { id: 'wanqing', name: '江晚晴', age: 29, color: 'dark-purple', role: '研究所副教授・青梅姐姐' },
  { id: 'yucheng', name: '沈語澄', age: 28, color: 'blue-silver', role: '澄曜國際總裁' }
];

type PlayerState = { gems: number; pity: number; tokens: number; cards: string[] };
const demoPlayers = new Map<string, PlayerState>();
function player(id: string): PlayerState {
  if (!demoPlayers.has(id)) demoPlayers.set(id, { gems: 12000, pity: 0, tokens: 0, cards: [] });
  return demoPlayers.get(id)!;
}
const upCards = ['zhirou-ssr-sunny-day', 'wanqing-ssr-violet-invitation', 'yucheng-ssr-private-invitation'];
const otherCards = [
  'zhirou-sr-rainy-umbrella','wanqing-sr-tea-and-silence','yucheng-sr-weekend-museum',
  'zhirou-r-good-morning','wanqing-r-goodnight-message','yucheng-r-five-minutes-before-meeting'
];

app.get('/api/health', (_req, res) => res.json({ status: 'ok', project: 'heartbeat-protocol' }));
app.get('/api/characters', (_req, res) => res.json(characters));
app.get('/api/player/:id', (req, res) => res.json(player(req.params.id)));

app.post('/api/gacha/draw', (req, res) => {
  const { playerId = 'demo-player', count = 1 } = req.body ?? {};
  if (![1, 10].includes(count)) return res.status(400).json({ error: 'count must be 1 or 10' });
  const state = player(String(playerId));
  const cost = 160 * count;
  if (state.gems < cost) return res.status(409).json({ error: '寶石不足' });

  // Demo only: production must use a DB transaction, authenticated user, secure pool config,
  // request idempotency, audit log and persistent pity state.
  state.gems -= cost;
  const results: { cardId: string; rarity: string; guaranteed: boolean; duplicate: boolean }[] = [];
  for (let i = 0; i < count; i++) {
    state.tokens += 1;
    const guaranteed = state.pity >= 69;
    const isUp = guaranteed || randomInt(0, 10000) < 350;
    const cardId = isUp ? upCards[randomInt(0, upCards.length)] : otherCards[randomInt(0, otherCards.length)];
    const duplicate = state.cards.includes(cardId);
    if (isUp) state.pity = 0;
    else state.pity += 1;
    if (!duplicate) state.cards.push(cardId);
    results.push({ cardId, rarity: isUp ? 'SSR' : (cardId.includes('-sr-') ? 'SR' : 'R'), guaranteed, duplicate });
  }
  res.json({ transactionId: randomUUID(), gems: state.gems, pity: state.pity, tokens: state.tokens, results });
});

app.post('/api/gacha/exchange', (req, res) => {
  const { playerId = 'demo-player', cardId } = req.body ?? {};
  if (!upCards.includes(cardId)) return res.status(400).json({ error: '指定卡面不存在或不是當期兌換卡' });
  const state = player(String(playerId));
  if (state.tokens < 140) return res.status(409).json({ error: '兌換道具不足' });
  state.tokens -= 140;
  const duplicate = state.cards.includes(cardId);
  if (!duplicate) state.cards.push(cardId);
  res.json({ success: true, cardId, duplicate, tokens: state.tokens });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`Heartbeat Protocol API listening on ${port}`));
