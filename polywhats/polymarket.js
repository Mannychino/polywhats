const axios = require('axios');

const BASE = 'https://gamma-api.polymarket.com';

// Cache markets for 60s to avoid hammering the API
let cache = { data: null, ts: 0 };

async function getActiveMarkets(limit = 5) {
  const now = Date.now();
  if (cache.data && now - cache.ts < 60000) return cache.data;

  const res = await axios.get(`${BASE}/markets`, {
    params: { active: true, closed: false, limit, order: 'volume', ascending: false }
  });

  const markets = res.data
    .filter(m => m.question && m.outcomePrices)
    .map((m, i) => {
      let prices = [];
      try {
        prices = typeof m.outcomePrices === 'string'
          ? JSON.parse(m.outcomePrices)
          : m.outcomePrices;
      } catch (_) {}

      let outcomes = [];
      try {
        outcomes = typeof m.outcomes === 'string'
          ? JSON.parse(m.outcomes)
          : (m.outcomes || ['Yes', 'No']);
      } catch (_) { outcomes = ['Yes', 'No']; }

      return {
        index:    i + 1,
        id:       m.id || m.conditionId,
        question: m.question,
        outcomes,
        prices:   prices.map(p => (parseFloat(p) * 100).toFixed(1)),
        volume:   m.volume ? `$${(parseFloat(m.volume) / 1000).toFixed(1)}k` : 'N/A',
        endDate:  m.endDate ? m.endDate.split('T')[0] : 'TBD',
      };
    });

  cache = { data: markets, ts: now };
  return markets;
}

async function getMarketByIndex(index) {
  const markets = await getActiveMarkets();
  return markets[index - 1] || null;
}

module.exports = { getActiveMarkets, getMarketByIndex };