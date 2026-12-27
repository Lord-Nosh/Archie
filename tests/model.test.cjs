const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const code = ['example','model'].map(name =>
  fs.readFileSync(path.resolve(__dirname,'../src/'+name+'.js'), 'utf8')).join('\n');
function inModel(expression) {
  const document = { querySelector: () => ({ textContent: 'null' }) };
  const result = vm.runInNewContext(code+'\n'+expression, { document });
  return JSON.parse(JSON.stringify(result));
}
test('four distinct layouts with the same pieces and no collisions',()=>{
  assert.equal(inModel('new Set(model.sets.map(s => JSON.stringify(s))).size'),4);
  assert.deepEqual(inModel('model.sets.map(s=>collisions(s).msg)'),[[],[],[],[]]);
  assert.equal(inModel('model.sets.every(s=>keys.every(k=>s[k].w===inventory[k][1] && s[k].d===inventory[k][2]))'),true);
});
test('quarter turns preserve the center and swap footprint dimensions',()=>{
  assert.deepEqual(inModel('let p={x:12,y:20,w:40,d:90,q:1};[rectOf(p),center(p),point(p,0,0)]'),
    [[12,20,102,60],[57,40],[102,20]]);
});
test('bed-first view faces the screen, and rotation changes the viewing angle',()=>{
  assert.equal(inModel('stats().angle'),0);
  assert.equal(inModel('items.bed.q=2;stats().angle'),180);
});
test('door swing, wall and furniture violations are surfaced',()=>{
  for(const [x,y,word] of [[430,310,'door'],[-10,245,'wall'],[30,40,'overlaps']]){
    assert.match(inModel('Object.assign(items.stool,{x:'+x+',y:'+y+'});collisions().msg.join(" ")'),new RegExp(word));
  }
});
test('room resize keeps pieces attached to the nearest wall',()=>{
  assert.equal(inModel('let p=items.tv;reposition(p,r,{w:530,d:400},p.w,p.d);p.y+depth(p)'),400);
});
