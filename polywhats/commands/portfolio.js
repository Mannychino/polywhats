const { getPortfolio, getBalance } = require('../db');

async function portfolio(phone) {
  const bets = getPortfolio(phone);
  if (!bets.length) {
    return '📭 No open bets yet.\nType *!markets* to browse and *!bet* to place one.';
  }

  const lines = bets.map((b, i) =>
    `*${i + 1}.* ${b.question}\n   ${b.side.toUpperCase()} · ₦${b.amount.toLocaleString()} @ ${b.odds_at_bet}%`
  );

  const total = bets.reduce((s, b) => s + b.amount, 0);

  return [
    '📂 *Your Open Bets*',
    '',
    ...lines,
    '',
    `Total staked: ₦${total.toLocaleString()}`,
    `Balance: ₦${getBalance(phone).toLocaleString()}`
  ].join('\n');
}

async function balance(phone) {
  const bal = getBalance(phone);
  const bets = getPortfolio(phone);
  const staked = bets.reduce((s, b) => s + b.amount, 0);

  return [
    '💰 *Your Wallet*',
    '',
    `Available: ₦${bal.toLocaleString()}`,
    `Staked:    ₦${staked.toLocaleString()}`,
    `Total:     ₦${(bal + staked).toLocaleString()}`,
    '',
    `Every new user starts with ₦10,000 play money.`
  ].join('\n');
}

module.exports = { portfolio, balance };