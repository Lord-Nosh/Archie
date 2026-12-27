function environment(api,set,design,cutaway){
 const {group,block:B,cyl:C,ball:S,scene}=api;
 const [wall,wood,fabric,accent,curtain,trim]=design.colors;
 const {w:W,d:D}=r,style=looks[design.look],H=cutaway?195:280;
 const night=design.light==='night',golden=design.light==='golden';
 const edge=shade(wood,.44),ivory='#f4f0e6';
 scene.background=new T.Color(night?'#202934':'#f7f5ef');
 scene.add(new T.HemisphereLight(night?0xadc9ff:0xfff8ec,night?0x75675d:0xdecab6,night?.99:1.84));
 const sun=new T.DirectionalLight(night?0x92b6ff:golden?0xffc889:0xfff2dc,night?.88:golden?2.15:1.9);
 sun.position.set(-290,golden?440:760,60);sun.target.position.set(W*.52,0,D*.6);
 sun.castShadow=true;const R=Math.max(W,D)*.8;
 Object.assign(sun.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:5,far:2200});
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00016;sun.shadow.normalBias=1.25;sun.shadow.radius=3;
 scene.add(sun,sun.target);
 const fill=new T.DirectionalLight(night?0xffbc87:0xfff7e5,night?.69:.46);
 fill.position.set(W,420,D+220);scene.add(fill);
 if(night||golden){
  const light=new T.PointLight(0xffb772,night?61000:24000,625,2);
  light.position.set(W*.46,179,D*.39);scene.add(light)
 }
 group(0,0);
 B(W/2,-6,D/2,W+14,11,D+14,edge,1,'wood');
 B(W/2,-.7,D/2,W,1.4,D,style.floor==='stone'?'#e5d6c2':style.floor==='dark'?'#806651':'#debd98',0,style.floor==='stone'?'stone':'floor');
 if(style.floor==='stone'){
   for(let i=60;i<W;i+=60)B(i,.1,D/2,.32,.22,D,'#b8a792');
   for(let i=60;i<D;i+=60)B(W/2,.1,i,W,.22,.32,'#b8a792')
 }
 const rug=byId[design.chosen.rug];
 if(rug){
   const t=design.tints.rug||rug.tone,cx=W*.525,cz=D*.51;
   group(cx,cz,0,'rug');
   B(0,.46,0,rug.w,.65,rug.d,t,.28,'jute');
   for(let s of [-1,1])for(let k=0;k<3;k++)B(s*(rug.w/2-5-k*2),.82,0,1,.12,rug.d-1,rug.form==='jute'?shade(t,.75):'#51493b')
 }
 api.walls=[];
 for(let q=0;q<4;q++){
  const g=group([0,W,W,0][q],[0,0,D,D][q],q);
  api.walls.push(g);
  const L=q%2?D:W;
  const panel=(x,n,y,h)=>{
    if(n<=0||h<=0)return;
    const b=B(x+n/2,y+h/2,-3.5,n,h,7,wall);
    b.castShadow=false;
    if(y===0)B(x+n/2,4,.5,n,8,1.5,shade(wall,.8))
  };
  const win=q===0||q===3;
  if(win){
    const left=q===0?r.wa:D-r.sa-r.sw,ww=q===0?r.ww:r.sw,top=Math.min(226,H-11);
    panel(0,left,0,H);panel(left+ww,L-left-ww,0,H);
    panel(left,ww,0,79);panel(left,ww,top,H-top);
    const view=q===0?(night?'night':golden?'haze':'view'):(night?'dusk':golden?'twilight':'sky');
    B(left+ww/2,(top+79)/2,-4,ww,top-79,.5,night?'#9bacca':'#fffdf4',0,view);
    for(let i of [0,.5,1])B(left+ww*i,(top+79)/2,0,3,top-78,5,ivory);
    for(let i of [79,top])B(left+ww/2,i,0,ww+4,4,6,ivory);
    B(left+ww/2,78,2,ww+9,3,9,ivory);
    B(left+ww/2,top+4,4,ww+20,2,2,edge,1);
    for(let side of [0,1])for(let j=0;j<9;j++){
     let u=left+(side?ww-ww*.17:-7)+j*(ww*.17+7)/8;
     const o=B(u,(top+12)/2,5+1.8*Math.cos(j*2.5),ww*.037+1.5,top-5+Math.sin(j*3),3.6,curtain,1.7,'cloth');o.castShadow=false;
    }
  }else if(q===2){
    panel(0,r.inset,0,H);panel(r.inset+r.door,L-r.inset-r.door,0,H);panel(r.inset,r.door,211,H-211);
    B(r.inset,Math.min(H,210)/2,r.door/2,3,Math.min(H,210),r.door,wood,1,'wood');
    S(r.inset+4,96,r.door-9,3,3,3,'#b89669','metal')
  }else{
    panel(0,L,0,H);
    if(!cutaway)B(L/2,226,r.loft/2,L,6,r.loft,wall)
  }
  if(q===0){
    const aw=Math.min(165,r.wa-16),ax=aw/2+6;
    if(aw>44){
      if(style.wall==='slats'){
        B(ax,78,.7,aw,154,1,shade(wood,.45));
        for(let k=0;k<aw-2;k+=5)B(7+k,78,1.6,3.8,154,1.5,wood,.4,'wood')
      }else if(style.wall==='arch'){
        B(ax,44,.6,aw,88,.7,accent);
        C(ax,88,.6,aw/2,.7,accent).rotation.x=Math.PI/2
      }else B(ax,77,.7,aw,153,1,accent);
    }
    if(r.ac+87<=W){
      const y=cutaway?175:233;
      B(r.ac+43,y,10,87,25,18,'#f9f7f0',4);
      B(r.ac+43,y-8,19,79,3,1,'#797d77');
      B(r.ac+43,y-7,20,79,.7,.7,ivory)
    }
  }
  if(q===1||q===0){
   const space=q===1?D:W-r.wa-r.ww;
   const x=q===1?D*.46:W-space/2,y=135;
   if(space>88){
    const fw=q===1?92:58;
    B(x,y,1.7,fw,69,3,edge,.65,'wood');
    B(x,y,3.45,fw-3,66,.5,ivory);
    B(x,y,3.9,fw-13,55,.5,shade(trim,1.18));
    C(x-5,y+8,4.3,12,.5,accent).rotation.x=Math.PI/2;
    B(x,y-13,4.9,fw-14,11,.5,fabric);
    B(x,y-21,5,fw-14,6,.5,edge)
   }
  }
 }
 if(!cutaway){
  group(0,0);B(W/2,282,D/2,W,4,D,ivory).castShadow=false;
  C(W/2,260,D/2,2,36,edge);C(W/2,240,D/2,9,6,edge);
  for(let i=0;i<3;i++){
   const a=i*Math.PI*2/3;
   B(W/2+Math.cos(a)*34,240,D/2+Math.sin(a)*34,58,2,11,wood,.9,'wood').rotation.y=-a
  }
 }
 for(const k of keys)if(!set[k].hidden)furnish(api,k,set[k],design,r)
}
function cameraFor(set,view,ratio,angle,look,nav){
 const W=r.w,D=r.d;
 if(view==='room'){
   const yaw=nav.angle+angle*Math.PI/2, e=nav.pitch;
   const extent=Math.max((Math.abs(W*Math.cos(yaw))+Math.abs(D*Math.sin(yaw))+65)/ratio,
   (Math.abs(D*Math.cos(yaw))+Math.abs(W*Math.sin(yaw)))*Math.sin(e)+202*Math.cos(e)+65);
   const a=extent/(2*nav.zoom),c=new T.OrthographicCamera(-a*ratio,a*ratio,a,-a,1,4500);
   c.position.set(W/2+1600*Math.sin(yaw)*Math.cos(e),88+1600*Math.sin(e),D/2+1600*Math.cos(yaw)*Math.cos(e));
   c.lookAt(W/2,88,D/2);
   c.translateX(nav.dx);c.translateY(nav.dy);return c
 }
 let from,to;
 if(view==='door'){from=[W-r.inset-r.door/2,D-r.door*.82,156];to=[W*.42,D*.33,86]}
 else if(view==='desk'){
   const p=set.pc;
   from=[...(set.roll.hidden?point(p,p.w/2,p.d+42):center(set.roll)),122];to=[...point(p,p.w/2,12),102]
 }
 else{from=eye(view,set);to=set.tv.hidden?[W/2,D/2,85]:screen(set)}
 const a=Math.atan2(to[1]-from[1],to[0]-from[0])+look*Math.PI/180;
 const camera=new T.PerspectiveCamera(view==='door'?68:view==='desk'?55:48,ratio,1.3,2800);
 camera.position.set(from[0],from[2],from[1]);
 const dist=Math.max(1,Math.hypot(to[1]-from[1],to[0]-from[0]));
 camera.lookAt(from[0]+dist*Math.cos(a),to[2],from[1]+dist*Math.sin(a));
 return camera
}
function draw3(canvas,set,view,turn=0,look=0,live=false){
 if(!T||webglError)return fallback3(canvas,set,view,turn,look);
 try{
   gpu??=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
   gpu.shadowMap.enabled=true;gpu.shadowMap.type=T.PCFSoftShadowMap;
   const style=designOf(set),cut=view==='room',key=JSON.stringify([style,set,r,cut]);
   if(!sceneCache||sceneCache.key!==key){
     clearScene();sceneCache=modeling();environment(sceneCache,set,style,cut);sceneCache.key=key;
   }
   const nav=live?orbit:{angle:-.44,pitch:.73,zoom:1,dx:0,dy:0};
   const camera=cameraFor(set,view,canvas.width/canvas.height,turn,look,nav);
   const yaw=nav.angle+turn*Math.PI/2;
   const sides=[Math.cos(yaw)>0,Math.sin(yaw)<0,Math.cos(yaw)<0,Math.sin(yaw)>0];
   sceneCache.walls.forEach((g,k)=>g.visible=!cut||sides[k]);
   gpu.setSize(canvas.width,canvas.height,false);
   gpu.render(sceneCache.scene,camera);
   canvas.getContext('2d').drawImage(gpu.domElement,0,0);
   if(live)liveHit={camera,scene:sceneCache.scene};
 }catch(error){
   webglError=true;console.warn('Using simple drawing mode.',error);
   fallback3(canvas,set,view,turn,look)
 }
}
