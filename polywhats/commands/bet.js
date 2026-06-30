const { getMarketByIndex } = require('../polymarket');
const { placeBet, getBalance } = require('../db');

module.exports = async function bet(args, phone) {
  // !bet [#] [yes|no] [amount]
  const [indexStr, side, amountStr] = args;
  const index  = parseInt(indexStr);
  const amount = parseFloat(amountStr);

  if (!index || !side || !amount) {
    return '❌ Usage: !bet [#] [yes/no] [amount]\nExample: !bet 2 yes 500';
  }

  const sideNorm = side.toLowerCase();
  if (!['yes', 'no'].includes(sideNorm)) {
    return '❌ Side must be *yes* or *no*';
  }

  if (amount < 100) return '❌ Minimum bet is ₦100';

  const m = await getMarketByIndex(index);
  if (!m) return `❌ No market #${index}. Type *!markets* to see the list.`;

  const balance = getBalance(phone);
  if (balance < amount) {
    return `❌ Insufficient balance. You have ₦${balance.toLocaleString()}. Type *!balance* to check.`;
  }

  // Match side to outcome index
  const outcomeIndex = m.outcomes.findIndex(o => o.toLowerCase() === sideNorm);
  const odds = outcomeIndex >= 0
    ? parseFloat(m.prices[outcomeIndex])
    : parseFloat(m.prices[sideNorm === 'yes' ? 0 : 1]);

  const betId = placeBet(phone, m.id, m.question, sideNorm, amount, odds);
  if (!betId) return '❌ Could not place bet. Check your balance.';

  const newBalance = getBalance(phone);
  const potentialWin = ((amount / odds) * 100).toFixed(0);

  return [
    `✅ *Bet placed!*`,
    '',
    `📌 ${m.question}`,
    `📍 Side: *${sideNorm.toUpperCase()}* at ${odds}%`,
    `💸 Amount: ₦${amount.toLocaleString()}`,
    `🎯 Potential win: ~₦${parseInt(potentialWin).toLocaleString()}`,
    '',
    `💰 New balance: ₦${newBalance.toLocaleString()}`,
    '',
    `Type *!portfolio* to see all your bets.`
  ].join('\n');
};