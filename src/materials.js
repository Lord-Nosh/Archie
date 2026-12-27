// Shared Three.js geometry and procedural surfaces. World units are centimetres.
const T = window.THREE;
let gpu, sceneCache, webglError=false;
let orbit = { angle:-.44, pitch:.73, zoom:1, dx:0,dy:0 };
let liveHit=null;
const geoPool=new Map(), texturePool=new Map();
function cached(pool,key,make){
  if(!pool.has(key))pool.set(key,make());
  return pool.get(key);
}
function texture(name){
 return cached(texturePool,name,()=>{
  const cv=document.createElement('canvas'),g=cv.getContext('2d');
  cv.width=cv.height=512;
  let seed=71;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function fill(c,x=0,y=0,w=512,h=512){g.fillStyle=c;g.fillRect(x,y,w,h)}
  fill('#fff');
  if(name==='wood'||name==='floor'){
    const boards=name==='floor'?12:1;
    for(let i=0;i<boards;i++){
      const h=512/boards,y=h*i;
      fill('rgba(87,55,25,'+(rand()*.11+.01)+')',0,y,512,h);
      if(boards>1){
        fill('#ac987e',0,y,512,1.2);
        fill('#ab9a81',Math.floor(rand()*500),y,1.2,h)
      }
      for(let j=0;j<1400/boards;j++){
        const v=y+h*rand(),wiggle=4*rand();
        g.strokeStyle='rgba(92,54,19,'+rand()*.13+')';g.lineWidth=rand()+.4;
        g.beginPath();g.moveTo(0,v);g.bezierCurveTo(150,v-wiggle,325,v+wiggle*1.3,512,v);g.stroke()
      }
    }
  }else if(name==='cloth'||name==='jute'||name==='stone'){
    for(let i=0;i<54000;i++){
      const size=name==='stone'?rand()**4*3+.5:1.75;
      fill('rgba(60,42,19,'+rand()*(name==='stone'?.12:.26)+')',rand()*512,rand()*512,size,size);
    }
    if(name!=='stone')for(let j=0;j<512;j+=name==='jute'?5:3){
      fill('#8565481c',0,j,512,1);fill('#8565481c',j,0,1,512)
    }
  }else if(name==='shadow'){
    const grad=g.createRadialGradient(256,256,10,256,256,256);
    grad.addColorStop(0,'#27180aed');grad.addColorStop(.56,'#301b0e91');grad.addColorStop(1,'#321d0a00');
    g.clearRect(0,0,512,512);fill(grad)
  }else if(['view','night','haze','sky','dusk','twilight'].includes(name)){
    const night=['night','dusk'].includes(name),sunset=['haze','twilight'].includes(name);
    const side=['dusk','sky','twilight'].includes(name);
    if(side)seed=18931;
    const grad=g.createLinearGradient(0,0,0,512);
    grad.addColorStop(0,night?'#0f193b':sunset?'#c4add0':'#9ccce8');
    grad.addColorStop(.64,night?'#506790':sunset?'#ffc69a':'#f9f4e4');
    grad.addColorStop(1,night?'#304965':'#c6d4ba');fill(grad);
    if(!side){
      const glow=g.createRadialGradient(350,215,14,350,215,172);
      glow.addColorStop(0,night?'#fffaeb55':'#fffdeaee');glow.addColorStop(1,'#ffeeab00');fill(glow);
    }
    for(let i=0;i<120;i++)fill(night?'#edfbff66':'#fff5e81a',rand()*512,rand()*303,night?1:rand()*160,1+rand()*2);
    for(let j=0;j<4;j++){
      const tone=night?['#3a4d67','#2e4059','#21354e','#15253a']:['#adbbc2','#9fb1aa','#869788','#6d837a'];
      g.fillStyle=tone[j];g.beginPath();g.moveTo(0,512);
      for(let x=0;x<520;x+=3)g.lineTo(x,294+38*j+Math.sin(j*2+x*.009+(side?3:0))*34+Math.sin(1+x*.026)*13+rand()*5);
      g.lineTo(520,512);g.fill()
    }
    for(let j=0;j<62;j++){
      const x=rand()*520,y=370+rand()*120;
      fill(night?'#1d2a3e':'#d6d6cc',x,y,15+rand()*44,160);
      for(let i=0;i<8;i++)fill(night&&rand()<.4?'#ffda9c':'#586e7877',x+3+i%2*7,y+3+Math.floor(i/2)*9,4,5)
    }
    for(let j=0;j<30;j++){
      const x=rand()*540,y=460+rand()*96;
      const leaves=night?['#101e2d','#152837','#182930']:['#517063','#788d55','#879b69'];
      for(let i=0;i<95;i++){
        const t=rand()*Math.PI*2,l=rand()*44;
        g.fillStyle=leaves[Math.floor(rand()*3)];g.beginPath();g.arc(x+Math.sin(t)*l,y+Math.cos(t)*l,2+rand()*6,0,7);g.fill()
      }
    }
    g.filter='blur(2px)';g.drawImage(cv,0,0);
  }else if(name==='screen'){
    const grad=g.createLinearGradient(0,0,0,512);
    grad.addColorStop(0,'#c0d9db');grad.addColorStop(.58,'#fff2cc');grad.addColorStop(1,'#af806c');fill(grad);
    g.fillStyle='#ffdd8d';g.beginPath();g.ellipse(355,158,40,71,0,0,7);g.fill();
    for(let j=0;j<4;j++){
      g.fillStyle=['#ba9473','#778879','#496468','#203f42'][j];g.beginPath();g.moveTo(0,512);
      for(let x=0;x<=520;x+=6)g.lineTo(x,238+68*j+Math.sin(j*2+x*.013)*46+Math.sin(1+x*.034)*17+rand()*6);
      g.lineTo(520,512);g.fill()
    }
  }
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  return tex
 })
}
function rounded(w,h,d,radius){
 const r=Math.min(radius,w*.48,h*.48,d*.48);
 const key=r?[w,h,d,r].join('/'):'cube';
 return cached(geoPool,key,()=>{
  if(!r)return new T.BoxGeometry(1,1,1);
  const geo=new T.BoxGeometry(w,h,d,6,6,6),p=geo.attributes.position,n=geo.attributes.normal;
  const hi=new T.Vector3(w/2-r,h/2-r,d/2-r),lo=hi.clone().negate();
  for(let i=0;i<p.count;i++){
    const v=new T.Vector3().fromBufferAttribute(p,i);
    const core=v.clone().clamp(lo,hi),dir=v.sub(core).normalize();
    n.setXYZ(i,dir.x,dir.y,dir.z);core.addScaledVector(dir,r);p.setXYZ(i,core.x,core.y,core.z)
  }
  return geo
 })
}
function modeling(){
 const scene=new T.Scene(),mats=new Map();
 let parent=scene;
 function mat(color,finish=''){
  if(color?.isMaterial)return color;
  return cached(mats,color+finish,()=>{
    const opts={color,roughness:finish==='metal'?.39:.86,metalness:finish==='metal'?.36:0};
    if(['cloth','wood','stone','floor','jute'].includes(finish))opts.map=texture(finish);
    if(['screen','view','night','sky','haze','dusk','twilight','lit'].includes(finish))return new T.MeshBasicMaterial({color,map:finish==='lit'?null:texture(finish),toneMapped:false});
    return new T.MeshStandardMaterial(opts);
  })
 }
 function mesh(ge,ma,x,y,z){
   const o=new T.Mesh(ge,ma);
   o.position.set(x,y,z);
   o.castShadow=!ma.isMeshBasicMaterial;o.receiveShadow=true;
   parent.add(o);
   return o
 }
 function block(x,y,z,w,h,d,c,radius=0,finish=''){
   const o=mesh(rounded(w,h,d,radius),mat(c,finish),x,y,z);
   if(!radius)o.scale.set(w,h,d);return o
 }
 function cyl(x,y,z,rad,h,c,top=rad,finish=''){
   const g=cached(geoPool,'c'+top/rad,()=>new T.CylinderGeometry(top/rad,1,1,32));
   const o=mesh(g,mat(c,finish),x,y,z);
   o.scale.set(rad,h,rad);return o
 }
 function ball(x,y,z,w,h,d,c,finish=''){
   const o=mesh(cached(geoPool,'sphere',()=>new T.SphereGeometry(1,16,12)),mat(c,finish),x,y,z);
   o.scale.set(w,h,d);return o
 }
 function shadow(x,z,w,d,y=.8,opacity=.54){
   const m=cached(mats,'shadow'+opacity,()=>new T.MeshBasicMaterial({map:texture('shadow'),transparent:true,opacity,depthWrite:false}));
   const o=mesh(cached(geoPool,'plane',()=>new T.PlaneGeometry(1,1)),m,x,y,z);
   o.rotation.x=-Math.PI/2;o.scale.set(w*1.62,d*1.62,1);o.renderOrder=1
 }
 function group(x,z,q=0,id){
   parent=new T.Group();scene.add(parent);parent.rotation.y=-q*Math.PI/2;parent.position.set(x,0,z);parent.userData.slot=id;return parent
 }
 return {scene,mats,block,cyl,ball,shadow,group}
}
function shade(hex,m){return new T.Color(hex).multiplyScalar(m).getHex()}
function clearScene(){
 if(!sceneCache)return;
 sceneCache.mats.forEach(m=>m.dispose());
 sceneCache.scene.traverse(m=>{if(m.shadow)m.shadow.dispose()});
 sceneCache=null;
 if(geoPool.size>500){geoPool.forEach(g=>g.dispose());geoPool.clear()}
}
