const readline = require('readline');
const { handleMessage } = require('./bot');

const PHONE = 'test-user-local';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🤖 PolyWhats CLI — type !help to start\n');

function prompt() {
  rl.question('You: ', async (input) => {
    if (!input.trim()) return prompt();
    const reply = await handleMessage(PHONE, input.trim());
    console.log('\nBot:', reply.replace(/\*/g, ''), '\n');
    prompt();
  });
}

prompt();