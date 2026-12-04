// Static smoke checks for TURNO ZERO's embedded game script.
const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
const duplicates=ids.filter((x,i)=>ids.indexOf(x)!==i);
if(duplicates.length) throw new Error('Duplicate DOM ids: '+duplicates.join(', '));
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
if(scripts.length!==1) throw new Error('Expected exactly one inline game script');
const script=scripts[0];
for(const marker of ['function update(dt)','function drawWorld()','function interact()','function finish(win)','function findPath']) if(!script.includes(marker)) throw new Error('Missing required system: '+marker);
console.log('PASS: unique DOM ids ('+ids.length+')');
console.log('PASS: embedded script and required game systems present');
