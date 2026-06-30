const { getActiveMarkets } = require('../polymarket');

module.exports = async function markets() {
  const list = await getActiveMarkets(5);
  if (!list.length) return '⚠️ Could not fetch markets right now. Try again shortly.';

  const lines = list.map(m => {
    const odds = m.outcomes.map((o, i) => `${o} ${m.prices[i]}%`).join(' · ');
    return `*${m.index}.* ${m.question}\n   ${odds} | Vol ${m.volume} | Ends ${m.endDate}`;
  });

  return [
    '📊 *Top Polymarkets*',
    '',
    ...lines,
    '',
    'Type *!market [#]* for detail  |  *!bet [#] yes/no [amount]*'
  ].join('\n');
};