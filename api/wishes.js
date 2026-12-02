const KEY = 'suchit_wedding_wishes_v1';
const SEED_WISHES = [
  {
    name: 'Rohit Landge',
    message: 'Congratulations, brother! ❤️ Wishing you both a lifetime of happiness, endless love, beautiful memories, and togetherness. May this new chapter of life bring you nothing but joy and blessings.',
    at: 1796234312000,
  },
];

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ''), token };
}

async function redisCommand(cfg, command) {
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`);
  return res.json();
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const cfg = getRedisConfig();
  if (!cfg) {
    return res.status(503).json({ error: 'Wishes storage not connected yet.' });
  }

  if (req.method === 'GET') {
    try {
      const data = await redisCommand(cfg, ['LRANGE', KEY, 0, 199]);
      const items = (data.result || [])
        .map((raw) => {
          try { return JSON.parse(raw); } catch (_) { return null; }
        })
        .filter(Boolean);
      if (items.length === 0) {
        return res.status(200).json({ wishes: SEED_WISHES });
      }
      return res.status(200).json({ wishes: items });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to load wishes.' });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const name = String(body.name || '').trim().slice(0, 100);
      const message = String(body.message || '').trim().slice(0, 200);
      if (!name || !message) {
        return res.status(400).json({ error: 'Name and message are required.' });
      }
      const entry = { name, message, at: Date.now() };
      const existing = await redisCommand(cfg, ['LLEN', KEY]);
      if ((existing.result || 0) === 0) {
        for (const seed of SEED_WISHES) {
          await redisCommand(cfg, ['RPUSH', KEY, JSON.stringify(seed)]);
        }
      }
      await redisCommand(cfg, ['LPUSH', KEY, JSON.stringify(entry)]);
      await redisCommand(cfg, ['LTRIM', KEY, 0, 199]);
      return res.status(201).json({ wish: entry });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to save wish.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
