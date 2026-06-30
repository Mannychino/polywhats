const Database = require('better-sqlite3');
const db = new Database('./polywhats.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    phone       TEXT PRIMARY KEY,
    name        TEXT DEFAULT 'Anon',
    balance     REAL DEFAULT 10000,
    created_at  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS bets (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    phone       TEXT,
    market_id   TEXT,
    question    TEXT,
    side        TEXT,
    amount      REAL,
    odds_at_bet REAL,
    status      TEXT DEFAULT 'open',
    created_at  TEXT DEFAULT (datetime('now'))
  );
`);

function getUser(phone) {
  let user = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone);
  if (!user) {
    db.prepare('INSERT INTO users (phone) VALUES (?)').run(phone);
    user = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone);
  }
  return user;
}

function getBalance(phone) {
  return getUser(phone).balance;
}

function debit(phone, amount) {
  const user = getUser(phone);
  if (user.balance < amount) return false;
  db.prepare('UPDATE users SET balance = balance - ? WHERE phone = ?').run(amount, phone);
  return true;
}

function credit(phone, amount) {
  db.prepare('UPDATE users SET balance = balance + ? WHERE phone = ?').run(amount, phone);
}

function placeBet(phone, marketId, question, side, amount, odds) {
  const ok = debit(phone, amount);
  if (!ok) return null;
  const result = db.prepare(
    'INSERT INTO bets (phone, market_id, question, side, amount, odds_at_bet) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(phone, marketId, question, side, amount, odds);
  return result.lastInsertRowid;
}

function getPortfolio(phone) {
  return db.prepare("SELECT * FROM bets WHERE phone = ? AND status = 'open' ORDER BY created_at DESC").all(phone);
}

module.exports = { getUser, getBalance, debit, credit, placeBet, getPortfolio };