function openShop(k){
 tab='shop';slot=k;maxPrice=0;sidebar();
 if(innerWidth<=905)$('#rail').scrollIntoView({block:'nearest'})
}
function change(action){
 saveStep();action();render()
}
function resetOrbit(){orbit={angle:-.44,pitch:.73,zoom:1,dx:0,dy:0};rotation=0;pan=0}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const id=b.id,d=b.dataset;
 if(d.studio){tab=d.studio;sidebar()}
 if(d.browse)openShop(d.browse);
 if(d.mood)change(()=>selectLook(+d.mood));
 if(d.light)change(()=>designOf().light=d.light);
 if(d.tab)sidebar();
 if(d.product){
   $('#comparison').close();
   change(()=>{setSKU(slot,+d.product);tidyFit(slot)});
   notice(collisions().msg[0]||byId[d.product].name+' in this layout · '+rupees(subtotal()))
 }
 if(d.remove)change(()=>setSKU(d.remove,null));
 if(id==='retail')change(()=>delete designOf().tints[slot]);
 if(id==='togglePiece')change(()=>visibility(slot));
 if(id==='reverse')undo();
 if(id==='restorePalette')change(()=>designOf().colors=model.videoColors.slice());
 if(id==='bundle'){change(()=>{applyPicks();tab='list'});notice(collisions().msg[0]||'Matching pieces applied to this layout.')}
 if(id==='compare')compareProducts();
 if(id==='clearPrice'){maxPrice=0;sidebar()}
 if(id==='downloadList')writeList();
 if(id==='clearList')change(()=>{for(const [k] of chosenProducts())setSKU(k,null)});
 if(id==='resetCam'){resetOrbit();renderScene()}
 if(id==='zoomMore'||id==='zoomLess'){orbit.zoom=clamp(orbit.zoom*(id==='zoomMore'?1.18:1/1.18),.6,3.5);renderScene()}
 if(id==='shot'){
   const c=document.createElement('canvas');
   c.width=2560;c.height=Math.round(c.width/(mode==='room'?1.5:1.57));
   draw3(c,items,mode,rotation,pan,true);
   c.toBlob(b=>offer(b,'Archie '+looks[designOf().look].name+' '+views[mode]+'.png'));
 }
});
document.addEventListener('change',e=>{
 const i=e.target;
 if(i.dataset.paint)change(()=>{
    const s=designOf();
    if(i.dataset.paint==='item')s.tints[slot]=i.value;
    else s.colors[+i.dataset.paint]=i.value
 });
 if(i.id==='category')openShop(i.value);
 if(i.id==='sortOrder'){sortBy=i.value;sidebar()}
 if(i.id==='maxPrice'){maxPrice=Math.max(0,+i.value);sidebar()}
 if(i.id==='budget')change(()=>model.budget=Math.max(0,+i.value));
});
let gesture=null,framePending=false;
function repaint(){
 if(framePending)return;
 framePending=true;
 requestAnimationFrame(()=>{
   framePending=false;
   const target=$('#plot canvas');if(!target)return;
   if(gesture){target.width=800;target.height=mode==='room'?533:510}
   draw3(target,items,mode,rotation,pan,true);
 })
}
board.addEventListener('pointerdown',e=>{
 if(mode==='plan'||!e.target.matches('canvas'))return;
 gesture={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,pan:e.shiftKey||e.button===2,id:e.pointerId,moved:false};
 board.setPointerCapture(e.pointerId)
});
board.addEventListener('contextmenu',e=>{if(mode==='room')e.preventDefault()});
board.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId)return;
 const g=gesture;
 if(!g.moved&&Math.abs(e.clientX-g.sx)+Math.abs(e.clientY-g.sy)<4)return;
 g.moved=true;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(mode!=='room')pan-=dx*.24;
 else if(g.pan){orbit.dx=clamp(orbit.dx-dx/orbit.zoom,-r.w,r.w);orbit.dy=clamp(orbit.dy+dy/orbit.zoom,-r.d,r.d)}
 else{orbit.angle-=dx*.009;orbit.pitch=clamp(orbit.pitch+dy*.007,.15,1.51)}
 g.x=e.clientX;g.y=e.clientY;repaint()
});
function endGesture(e){
 if(!gesture||e.pointerId!==gesture.id)return;
 const g=gesture;gesture=null;
 if(g.moved){renderScene();return}
 if(!liveHit||webglError||mode==='plan')return;
 const bounds=plot.getBoundingClientRect(),ray=new T.Raycaster();
 ray.setFromCamera({x:(g.x-bounds.left)*2/bounds.width-1,y:1-(g.y-bounds.top)*2/bounds.height},liveHit.camera);
 const hit=ray.intersectObjects(liveHit.scene.children.filter(g=>g.visible&&g.userData.slot),true).find(h=>!h.object.material.transparent);
 if(hit)openShop(hit.object.parent.userData.slot)
}
board.addEventListener('pointerup',endGesture);
board.addEventListener('pointercancel',()=>{gesture=null});
board.addEventListener('wheel',e=>{
 if(mode!=='room'||!e.ctrlKey&&!e.shiftKey)return;
 e.preventDefault();orbit.zoom=clamp(orbit.zoom*Math.exp(-e.deltaY*.002),.6,3.5);repaint()
},{passive:false});
