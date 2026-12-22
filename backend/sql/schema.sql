-- PostgreSQL schema draft for Heartbeat Protocol.
-- Apply through migrations in production; do not use this as a substitute for tested migrations.

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  display_name TEXT NOT NULL DEFAULT '特別秘書',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_login_at TIMESTAMPTZ
);

CREATE TABLE player_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  level INTEGER NOT NULL DEFAULT 1 CHECK (level > 0),
  exp BIGINT NOT NULL DEFAULT 0 CHECK (exp >= 0),
  stamina INTEGER NOT NULL DEFAULT 120 CHECK (stamina BETWEEN 0 AND 120),
  stamina_updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  free_gems BIGINT NOT NULL DEFAULT 0 CHECK (free_gems >= 0),
  paid_simulated_gems BIGINT NOT NULL DEFAULT 0 CHECK (paid_simulated_gems >= 0),
  gold BIGINT NOT NULL DEFAULT 0 CHECK (gold >= 0)
);

CREATE TABLE characters (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER NOT NULL,
  color_theme TEXT NOT NULL,
  role_title TEXT NOT NULL
);

CREATE TABLE character_affinity (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  character_id TEXT NOT NULL REFERENCES characters(id),
  affinity_value INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, character_id)
);

CREATE TABLE cards (
  id TEXT PRIMARY KEY,
  character_id TEXT NOT NULL REFERENCES characters(id),
  rarity TEXT NOT NULL CHECK (rarity IN ('SSR','SR','R')),
  card_name TEXT NOT NULL,
  illustration_url TEXT,
  story_id TEXT,
  is_limited BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE player_cards (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_id TEXT NOT NULL REFERENCES cards(id),
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  breakthrough_level INTEGER NOT NULL DEFAULT 0,
  acquired_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_id)
);

CREATE TABLE gacha_state (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pool_id TEXT NOT NULL,
  up_ssr_pity_count INTEGER NOT NULL DEFAULT 0 CHECK (up_ssr_pity_count BETWEEN 0 AND 69),
  exchange_token_count INTEGER NOT NULL DEFAULT 0 CHECK (exchange_token_count >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, pool_id)
);

CREATE TABLE gacha_transactions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  pool_id TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  draw_count INTEGER NOT NULL CHECK (draw_count IN (1,10)),
  result_card_ids JSONB NOT NULL,
  pity_before INTEGER NOT NULL,
  pity_after INTEGER NOT NULL,
  tokens_awarded INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, idempotency_key)
);

CREATE TABLE story_progress (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  route_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  node_id TEXT NOT NULL,
  flags JSONB NOT NULL DEFAULT '{}',
  ending_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, route_id)
);

CREATE TABLE purchases (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  provider TEXT NOT NULL CHECK (provider IN ('simulation','stripe')),
  provider_order_id TEXT,
  product_id TEXT NOT NULL,
  amount_minor BIGINT NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'TWD',
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at TIMESTAMPTZ
);
