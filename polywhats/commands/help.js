module.exports = function help() {
  return [
    '🤖 *PolyWhats — Prediction Markets on WhatsApp*',
    '',
    '*Commands:*',
    '!markets          → Top 5 live markets',
    '!market [#]       → Detail on a market',
    '!bet [#] yes/no [₦] → Place a bet',
    '!portfolio        → Your open bets',
    '!balance          → Your wallet',
    '!help             → This message',
    '',
    'Everyone starts with ₦10,000 play money.',
    'Powered by Polymarket 🔮'
  ].join('\n');
};