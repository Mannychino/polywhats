const { getMarketByIndex } = require('../polymarket');

module.exports = async function marketDetail(args) {
  const index = parseInt(args[0]);
  if (!index) return '❌ Usage: !market [#]  e.g. !market 2';

  const m = await getMarketByIndex(index);
  if (!m) return `❌ No market #${index}. Type *!markets* to see the list.`;

  const odds = m.outcomes.map((o, i) => `  ${o}: *${m.prices[i]}%*`).join('\n');

  return [
    `🔎 *Market #${index}*`,
    '',
    m.question,
    '',
    '*Odds:*',
    odds,
    '',
    `📦 Volume: ${m.volume}`,
    `📅 Ends: ${m.endDate}`,
    '',
    `To bet: *!bet ${index} yes 500*  or  *!bet ${index} no 500*`
  ].join('\n');
};