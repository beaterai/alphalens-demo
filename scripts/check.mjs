import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

for (const file of fs.readdirSync('public').filter((f) => f.endsWith('.js'))) {
  execFileSync(process.execPath, ['--check', `public/${file}`], { stdio: 'inherit' });
}

const ctx = { window: {} };
new Function('window', fs.readFileSync('public/data.js', 'utf8'))(ctx.window);
const snap = ctx.window.ALPHALENS_MARKET_SNAPSHOT;
if (!snap || !snap.equities || !snap.equities['NVDA.US']) {
  throw new Error('Invalid AlphaLens market snapshot');
}
console.log('AlphaLens static & K-line snapshot check passed.');
