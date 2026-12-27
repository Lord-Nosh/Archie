// Find valid positions, favouring the suggested anchor first and avoiding the door.
function arrange(set,room){
 const placed=[];
 const w=room.w,d=room.d;
 for(const id of ['bed','tv','pc','roll','sofa','robe','table','a','b','stool']){
   const p=set[id];
   if(p.hidden)continue;
   const draft=clone(p);
   if(id==='roll'&&!set.pc.hidden){
     const desk=set.pc,[x,y]=point(desk,desk.w/2,desk.d+7+p.d/2);
     draft.x=Math.round(x-width(p)/2);draft.y=Math.round(y-depth(p)/2)
   }
   let best=Infinity;
   for(const turn of [0,1,3,2]){
     p.q=(draft.q+turn)%4;
     const pw=width(p),pd=depth(p),mx=w-pw,my=d-pd;
     if(mx<0||my<0)continue;
     const candidates=(start,max)=>[clamp(start,0,max),max,...Array.from({length:Math.floor(max/8)+1},(_,i)=>i*8)];
     const xs=candidates(draft.x,mx),ys=candidates(draft.y,my);
     for(const y of ys)for(const x of xs){
       const cost=Math.hypot(x-draft.x,y-draft.y)+(turn===2?120:turn?85:0);
       if(cost>=best)continue;
       const hinge=w-room.inset;
       if(x<hinge+3&&Math.hypot(Math.max(hinge-x-pw,0),d-y-pd)<room.door)continue;
       if(placed.some(([l,t,r,b])=>x<r&&y<b&&x+pw>l&&y+pd>t))continue;
       best=cost;Object.assign(p,{x,y});p.best={x,y,q:p.q}
     }
     if(best===0)break
   }
   Object.assign(p,p.best||draft);delete p.best;constrain(p);
   placed.push(rectOf(p))
 }
}
function draftRoom(w,d,included,colors){
 saveStep();
 const room={...original,w,d};
 for(const k of ['wa','ww','ac','inset'])room[k]=Math.round(original[k]*w/original.w);
 for(const k of ['sa','sw'])room[k]=Math.round(original[k]*d/original.d);
 model={...defaults(),r:room,fromVideo:true,included,videoColors:colors,designs:[0,1,3,0].map(makeStyle)};
 sync();
 for(const [i,set] of model.sets.entries()){
   if(i===0||i===3)model.designs[i].colors=colors.slice();
   for(const k of keys){
     const p=set[k];reposition(p,original,r,p.w,p.d);
     if(!included.includes(k))p.hidden=true;
   }
   arrange(set,r);
 }
 picked='';mode='room';tab='style';resetOrbit();render();
 notice('Created three layouts. Verify the room size and door under Measurements.')
}
function viewAvailable(v,set=items){
 return v==='desk'?!set.pc.hidden:v==='bed'||v==='sofa'?!set[v].hidden:true
}
function placementText(set){
 return keys.filter(k=>!set[k].hidden).map(k=>{
  const p=set[k];
  return label(k)+' · '+p.x+' cm from left, '+p.y+' cm from top.'
 })
}
