const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const keys=Object.keys(inventory), label=id=>inventory[id][0];
const clone=x=>JSON.parse(JSON.stringify(x)), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const flip=(p)=>p.q%2!==0, width=p=>flip(p)?p.d:p.w,depth=p=>flip(p)?p.w:p.d;
function preset(i){return Object.fromEntries(keys.map(id=>{let [x,y,q]=ideas[i].coords[id],[,w,d]=inventory[id];return [id,{x,y,q,w,d}]}))}
const defaults=()=>({r:clone(original),sets:ideas.map((v,i)=>preset(i)),active:0});
let model=JSON.parse($('#saved').textContent)||defaults(),r=model.r,active=model.active,items=model.sets[active],picked='',mode='room',sight=true,historyLog=[],zoom=1,rotation=0,pan=0;
function rectOf(p){return [p.x,p.y,p.x+width(p),p.y+depth(p)]}
function point(p,u,v){return [[p.x+u,p.y+v],[p.x+p.d-v,p.y+u],[p.x+p.w-u,p.y+p.d-v],[p.x+v,p.y+p.w-u]][p.q]}
function center(p){return point(p,p.w/2,p.d/2)}
function eye(id,set=items){let p=set[id];return [...point(p,p.w/2,id==='bed'?Math.min(30,p.d*.25):p.d*.51),id==='bed'?r.eye:112]}
function screen(set=items){let t=set.tv;return [...point(t,t.w/2,t.d*.5),r.tvHeight]}
function stats(set=items){
 let b=eye('bed',set),s=eye('sofa',set),t=screen(set),v=set.bed.q*Math.PI/2, dx=t[0]-b[0],dy=t[1]-b[1], dist=Math.hypot(dx,dy);
 return {bed:set.bed.hidden||set.tv.hidden?"–":(dist/100).toFixed(1),sofa:set.sofa.hidden||set.tv.hidden?"–":(Math.hypot(t[0]-s[0],t[1]-s[1])/100).toFixed(1),angle:set.bed.hidden||set.tv.hidden?"–":Math.round(Math.acos(clamp((-Math.sin(v)*dx+Math.cos(v)*dy)/(dist||1),-1,1))*180/Math.PI)}
}
function collisions(set=items){
 let bad=new Set(),msg=[];
 for(let [i,k] of keys.entries()){
  if(set[k].hidden)continue;let [a,b,c,d]=rectOf(set[k]), h=r.w-r.inset;
  if(a<0||b<0||c>r.w||d>r.d){bad.add(k);msg.push(label(k)+' crosses a wall.')}
  if(a<h+3 && Math.hypot(Math.max(h-c,0),Math.max(r.d-d,0))<r.door){bad.add(k);msg.push(label(k)+' blocks the door swing.')}
  for(let j of keys.slice(0,i)){if(set[j].hidden)continue;let [l,m,n,o]=rectOf(set[j]);if(a<n&&b<o&&c>l&&d>m){bad.add(j);bad.add(k);msg.push(label(j)+' overlaps '+label(k).toLowerCase()+'.')}}
 }
 return {bad,msg}
}
function modified(i=active){return JSON.stringify(model.sets[i])!==JSON.stringify(preset(i))||JSON.stringify(r)!==JSON.stringify(original)}
function reposition(p,oldR,newR,newW,newD){
 let ow=width(p),od=depth(p);p.w=newW;p.d=newD;
 let anchor=(x,s,t,a,b)=>Math.round(x<=10?x:a-x-s<=12?b-(a-x-s)-t:(x+s/2)*b/a-t/2);
 p.x=anchor(p.x,ow,width(p),oldR.w,newR.w);p.y=anchor(p.y,od,depth(p),oldR.d,newR.d)
}
function constrain(p){p.x=clamp(Math.round(p.x),0,Math.max(0,r.w-width(p)));p.y=clamp(Math.round(p.y),0,Math.max(0,r.d-depth(p)))}
function feet(cm){let n=Math.round(cm/2.54);return Math.floor(n/12)+'′ '+n%12+'″'}
