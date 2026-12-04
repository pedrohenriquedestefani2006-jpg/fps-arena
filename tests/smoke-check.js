const fs = require('fs');
const path = require('path');
const vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate DOM IDs');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) throw new Error('Inline game script missing');
const script = scriptMatch[1];
const tmp = path.join(require('os').tmpdir(), 'turno-zero-check.js');
fs.writeFileSync(tmp, script);
const cp = require('child_process').spawnSync(process.execPath, ['--check', tmp], { encoding: 'utf8' });
fs.unlinkSync(tmp);
if (cp.status !== 0) throw new Error('JavaScript syntax check failed: ' + cp.stderr);
const mapMatch = script.match(/MAP=\[([\s\S]*?)\];/);
if (!mapMatch) throw new Error('Map definition missing');
const MAP = [...mapMatch[1].matchAll(/"([.#]+)"/g)].map(m => m[1]);
if (MAP.length !== 16 || MAP.some(row => row.length !== 16)) throw new Error('Map must be 16x16');
const wall = (x, y) => { const ix=Math.floor(x), iy=Math.floor(y); return iy<0||iy>=MAP.length||ix<0||ix>=MAP[0].length||MAP[iy][ix]==='#'; };
const a=script.indexOf('function findPath'), b=script.indexOf('\nfunction freshGame', a);
if (a<0 || b<0) throw new Error('Monster pathfinding missing');
const findPath = vm.runInNewContext(script.slice(a,b)+';findPath', { MAP, wall });
const points = [[5.5,2.5],[12.5,5.5],[5.5,12.5],[2.5,9.5],[11.5,10.5],[13.5,13.5],[6.5,9.5],[13.5,7.5],[8.5,7.5]];
for (const [x,y] of points) {
 const route=findPath(8.5,7.5,x,y);
 if (wall(x,y) || (Math.floor(x)!==8 || Math.floor(y)!==7) && route.length===0) throw new Error('Unreachable path target '+x+','+y);
 let px=8,py=7;
 for(const step of route){const cx=Math.floor(step.x),cy=Math.floor(step.y);if(wall(step.x,step.y)||Math.abs(cx-px)+Math.abs(cy-py)!==1)throw new Error('Invalid path segment');px=cx;py=cy;}
 if(route.length && (px!==Math.floor(x)||py!==Math.floor(y)))throw new Error('Path does not end at target');
}
for(const feature of ['staminaBar', "type:'locker'", 'game.hidden', 'function findPath', 'zBuffer[rayIndex]', "game.mode==='survival'", 'game.elapsed>=120']) if(!html.includes(feature)) throw new Error('Missing gameplay feature: '+feature);
console.log('PASS: JavaScript syntax');
console.log('PASS: '+ids.length+' unique DOM IDs');
console.log('PASS: 16x16 map and '+points.length+' reachable AI/objective destinations');
console.log('PASS: stamina, hiding, monster pathfinding and sprite occlusion present');
