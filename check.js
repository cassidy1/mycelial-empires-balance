// Finds mistakes in balance.json. It follows the same rules as the app, by comparing with built-in.json, the app's own numbers.
const fs = require('fs'), own = JSON.parse(fs.readFileSync(__dirname + '/built-in.json', 'utf8')), no = [];
let b; try { b = JSON.parse(fs.readFileSync(__dirname + '/balance.json', 'utf8')); } catch (e) { no.push(`The file can't be read, so the app would ignore all of it. Look for a missing comma, quote or bracket. ${e.message}`); }
const compare = (a, o, at) => {
  for (const k in a) {
    const where = [...at, k].join(', '), v = a[k], was = o[k];
    if (was === undefined) no.push(`${where}: the app has nothing by that name`);
    else if (was && typeof was === 'object') v && typeof v === 'object' ? compare(v, was, [...at, k]) : no.push(`${where}: this should be a group in { }`);
    else if (typeof was === 'number' && at.length) {
      const low = k === 'range' ? Math.max(60, was / 5) : was / 5, top = was ? was * 5 : 200;
      if (typeof v !== 'number' || v < low || v > top) no.push(`${where}: ${JSON.stringify(v)} should be a number from ${+low.toFixed(2)} to ${+top.toFixed(2)}`);
    }
  }
};
if (b) {
  compare(b, own, []); if (b.format !== own.format) no.push(`format should stay ${own.format}`); if (!(b.release >= own.release)) no.push(`release should be ${own.release} or more`);
}
for (const l of no) console.log(process.env.GITHUB_ACTIONS ? `::error file=balance.json::${l}` : l);
if (no.length) process.exit(1); console.log('Every number can be used.');
