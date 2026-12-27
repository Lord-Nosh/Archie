const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const code = ['example','catalog','model','design','layouts','scan'].map(name =>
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
test('products have unique IDs, India detail pages and usable prices and sizes',()=>{
  assert.equal(inModel('products.length'),33);
  assert.equal(inModel('new Set(products.map(p=>p.id)).size'),33);
  assert.equal(inModel('products.every(p=>p.url.startsWith("https://www.ikea.com/in/en/p/")&&p.price>0&&p.w>0&&p.d>0&&kinds[p.type])'),true);
  assert.equal(inModel('looks.every(l=>l.pick.every(id=>byId[id]))'),true);
});
test('item 0 and per-layout choices survive resizing and removal',()=>{
  assert.deepEqual(inModel(`const start=subtotal(),other=subtotal(model.designs[1]);setSKU("bed",0);
    const trial=[subtotal()-start,items.bed.w,subtotal(model.designs[1])-other];
    setSKU("bed",null);[...trial,subtotal()-start,items.bed.w]`),[9990,144,0,0,150]);
});
test('hidden objects do not contribute sightlines or overlaps',()=>{
  assert.deepEqual(inModel(`items.tv.x=-10;visibility("tv");[stats().bed,collisions().msg,stats().sofa]`),['–',[],'–']);
});
test('generated drafts use the reviewed pieces and fit the sample walls',()=>{
  assert.deepEqual(inModel(`function saveStep(){} function sync(){r=model.r;items=model.sets[0]}
    function render(){} function resetOrbit(){} function notice(){}
    draftRoom(460,345,["bed","pc","tv","sofa"],looks[2].colors);
    model.sets.map(s=>[keys.filter(k=>!s[k].hidden).length,collisions(s).msg])`),Array.from({length:4},()=>[4,[]]));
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
