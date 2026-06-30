const markets      = require('./commands/markets');
const marketDetail = require('./commands/market');
const bet          = require('./commands/bet');
const { portfolio, balance } = require('./commands/portfolio');
const help         = require('./commands/help');

async function handleMessage(phone, text) {
  const clean = text.trim();
  if (!clean.startsWith('!')) {
    return '👋 Type *!help* to see what I can do.';
  }

  const [cmd, ...args] = clean.slice(1).trim().split(/\s+/);

  try {
    switch (cmd.toLowerCase()) {
      case 'markets':   return await markets();
      case 'market':    return await marketDetail(args);
      case 'bet':       return await bet(args, phone);
      case 'portfolio': return await portfolio(phone);
      case 'balance':   return await balance(phone);
      case 'help':      return help();
      default:
        return `❓ Unknown command *!${cmd}*. Type *!help* for the full list.`;
    }
  } catch (err) {
    console.error(`Error handling ${cmd}:`, err.message);
    return ' Something went wrong. Try again in a moment.';
  }
}

module.exports = { handleMessage };