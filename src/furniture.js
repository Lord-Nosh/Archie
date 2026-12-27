function furnish(api,id,p,design,setting){
 const {block:B,ball:S,cyl:C,group,shadow}=api;
 const [wall,wood,fabric,accent,curtain,trim]=design.colors;
 const sku=byId[design.chosen[id]],form=sku?.form;
 const itemTone=design.tints[id]||sku?.tone;
 const w=p.w,d=p.d,H=sku?.h;
 const [x,z]=center(p),leg='#3a3029',ink='#22272a',gold='#be935e',linen='#f3eee4';
 group(x,z,p.q,id);
 shadow(0,0,w,d);
 function legs(height,col,th=4,edge=4,round=false){
   for(const i of [-1,1])for(const j of [-1,1]){
     const u=i*(w/2-edge),v=j*(d/2-edge);
     if(round)C(u,height/2,v,th/2,height,col,th*.65);
     else B(u,height/2,v,th,height,th,col,1,'wood');
     shadow(u,v,th*3,th*3,1,.35)
   }
 }
 function cushion(x,y,z,w,h,d,c,tilt=-.18,roll=0){
   const a=B(x,y,z,w,h,d,c,Math.min(w/4,9),'cloth');
   a.rotation.x=tilt;a.rotation.z=roll;
 }
 if(id==='bed'){
   const solid=form==='solid',col=itemTone||wood,head=H||94,foot=sku?(solid?38:40):setting.foot;
   legs(30,leg,6,6);
   B(0,28,0,w,solid?24:18,d,col,solid?1:4,solid?'wood':'cloth');
   B(0,head/2,5-d/2,w,head,9,col,solid?1:4,solid?'wood':'cloth');
   if(!solid)for(const side of [-1,1]) B(side*w*.24,head*.73,10-d/2,w*.47,head*.48,7,col,3,'cloth');
   B(0,foot/2,d/2-3,w,foot,5,col,1.5,solid?'wood':'cloth');
   B(0,44,1,w-5,22,d-14,linen,7,'cloth');
   B(0,54,22,w-3,13,d-62,'#e9e3d6',6,'cloth');
   B(0,60,59-d/2,w-4,9,24,'#fff8ea',4,'cloth');
   for(const side of [-1,1]){
     cushion(side*w*.235,63,30-d/2,w*.44,15,38,linen,.19,.05*side);
     cushion(side*w*.21,72,45-d/2,w*.31,27,14,side===1?accent:trim,-.29,.03*side)
   }
   B(0,62,d/2-46,w,6,49,accent,2.8,'cloth');
   for(const side of [-1,1]){
     B(side*(w/2-1),49,d/2-46,3,29,49,accent,1,'cloth');
     for(let k=0;k<2;k++)B(0,65.2,d/2-46+side*(16+k*3),w-5,.45,.86,curtain)
   }
 }else if(['sofa','a','b'].includes(id)){
   const sofa=id==='sofa',n=sofa?2:1,txt=itemTone||(sofa?fabric:curtain);
   const h=H||(sofa?80:82),base=form==='slim'?23:form==='block'?9:17;
   const arm=form==='block'?18:form==='slim'?3.5:sofa?11:5;
   const pad=(w-2*arm)/n;
   legs(base+6,form==='slim'?ink:wood,4,5,true);
   B(0,(base+33)/2,0,w-3,34-base,d-3,txt,4,'cloth');
   B(0,(h+28)/2,-d/2+8,w-1,h-28,16,txt,5,'cloth');
   for(let i=0;i<n;i++){
     const dx=pad*(i-(n-1)/2);
     B(dx,39,6,pad-.7,14,d-13,txt,5,'cloth');
     cushion(dx,(h+42)/2,15-d/2,pad-1,h-40,16,txt,-.15)
   }
   for(const s of [-1,1]){
     const u=s*(w-arm)/2;
     if(sofa)B(u,43,0,arm,35,d,4<arm?txt:shade(txt,.92),3,'cloth');
     else{
       B(u,59,0,arm,5,d-6,wood,2,'wood').rotation.x=.07;
       B(u,35,d/2-10,4,47,5,wood,1,'wood').rotation.x=-.13;
       if(form==='bent')B(u,4,0,4,4,d-9,wood,1.8,'wood');
     }
     if(sofa&&w>110)cushion(s*(w/2-arm-17),58,-2,29,28,11,s>0?trim:linen,-.35,.19*s);
   }
 }else if(id==='table' || id==='robe'){
   const storage=id==='table',h=H||(storage?77:183),col=itemTone||(storage?wood:shade(wood,.87));
   const shelves=['book','cube'].includes(form);
   if(storage&&!shelves){
     legs(h-4,wood,4,5);
     B(0,h-2,0,w,4,d,col,1,'wood');
     B(0,h-16,0,w-8,23,d-5,col,1,'wood');
     B(0,21,0,w-8,3,d-6,col,1,'wood');
     for(let j=0;j<3;j++)B(-w*.25,24+j*3,1,28,3,20,[accent,linen,trim][j],.5);
   }else{
     B(0,h/2,-d/2+1,w,h,2,shade(col,.64),0,'wood');
     for(const s of [-1,1]){
       B(s*(w/2-1.5),h/2,0,3,h,d,col,0,'wood');
       B(0,h/2+s*(h/2-1.5),0,w,3,d,col,0,'wood');
       if(!shelves){
         B(s*w/4,h/2,d/2-1,w/2-.9,h-1,2,col,.45,'wood');
         B(s*4,h*.51,d/2+1.5,1.5,18,2,gold,.6,'metal')
       }
     }
     if(shelves){
       const levels=form==='cube'?2:3;
       if(levels===2)B(0,h/2,0,2,h,d,col);
       for(let j=0;j<levels;j++){
         const y=j*h/levels+3;
         if(j)B(0,y-1,0,w,2,d,col);
         for(let u=0;u<4;u++){
           const bh=16+(u*7+j*4)%10;
           B(-w/2+8+u*5,y+bh/2,2,4.8,bh,14,[trim,accent,linen,wood][(u+j)%4],.4)
         }
         if(w>60)B(w/4,y+7,1,24,14,d-7,curtain,1,'jute')
       }
     }
   }
   if(storage){
     B(0,h+1,0,28,2,17,accent,.4);
     B(1,h+3,0,25,2,15,linen,.4);
     C(0,h+8,0,4,8,trim,3)
   }
 }else if(id==='stool'){
   const h=H||42,col=itemTone||wood;
   legs(h-3,col,form==='tray'?1.7:4,form==='tray'?9:4,form==='tray');
   if(form==='tray')C(0,h-2,0,w/2,4,col,w/2,'metal');
   else B(0,h-2,0,w,4,d,col,1.4,'wood')
 }else if(id==='pc'){
   const h=H||75,col=itemTone||wood;
   legs(h-3,form==='round'?linen:form==='timber'?col:ink,4,5,form==='round');
   B(0,h-2,0,w,4,d,col,1.6,'wood');
   if(form==='drawer'){
     B(-w/2+17,36,0,33,71,d-2,col,1,'wood');
     B(0,h-11,0,w-3,14,d-2,col,1,'wood');
     B(-w/2+17,56,d/2,11,1.2,1,gold)
   }else B(-w/2+15,24,-1,19,45,37,ink,1);
   B(0,h+1,8-d/2,28,2,14,ink,.5);
   B(0,h+15,9-d/2,4,27,4,ink,.5);
   B(0,h+31,11-d/2,61,36,4,ink,1);
   B(0,h+31,13.1-d/2,58,33,.4,'#b1c0c5',0,'screen');
   B(-3,h+.9,d/2-12,36,1.8,13,ink,.8);
   for(let j=0;j<4;j++)B(-3,h+2,d/2-16+j*2.8,33,.5,1.9,'#5b605b');
   S(22,h+1,d/2-12,3.4,1.6,5.2,ink);
   if(design.chosen.lamp){
     const a=byId[design.chosen.lamp],c=design.tints.lamp||a.tone;
     const modelGroup=group(x,z,p.q,'lamp');
     const u=w/2-13,v=12-d/2;
     scaleAccessory(modelGroup,a,u,h,v);
     C(u,h+1,v,6,2,ink);
     if(a.form==='shade'){
       C(u,h+11,v,4,20,wood,2);
       C(u,h+22,v,9,16,c,8,'lit')
     }else{
       C(u,h+25,v,1,50,c);
       B(u-6,h+50,v,14,2,2,c);
       C(u-13,h+48,v,2.5,7,c);
       C(u-13,h+44,v,2.4,.6,'#ffdd9c',2,'lit')
     }
     const lamp=new T.PointLight(0xffb669,3500,165,2);
     lamp.position.set(u,h+29,v+12);api.scene.children.at(-1).add(lamp);
   }
   if(design.chosen.plant){
     const modelGroup=group(x,z,p.q,'plant');
     const a=-w/2+10,b=10-d/2;
     const plant=byId[design.chosen.plant];
     scaleAccessory(modelGroup,plant,a,h,b);
     C(a,h+4,b,3.5,8,'#413732',4.5);
     for(let j=0;j<17;j++){
       const t=j*2.4,l=3+(j%6);
       const leaf=S(a+Math.sin(t)*l*.68,h+12+j*.44,b+Math.cos(t)*l*.68,1.4,7.5,1,design.tints.plant||(plant.template!==undefined?plant.tone:[0x435638,0x76904f,0x395c42][j%3]));
       leaf.rotation.order='YXZ';leaf.rotation.y=t;leaf.rotation.x=.12+l*.11
     }
   }
 }else if(id==='tv'){
   const c=itemTone||wood,h=H||43;
   B(0,h-2,0,w,4,d,c,1,'wood');
   B(0,6,0,w,3,d,c,1,'wood');
   for(let i of [-1,1])B(i*(w/2-2),h/2,0,4,h-4,d-1,c,.6,'wood');
   if(!form||form==='drawer')for(let i of [-1,1])B(i*w/4,h/2,3,w/2-4,h-10,d-5,c,1,'wood');
   else B(0,11,1,35,6,19,ink,1);
   const high=sku?h+27:setting.tvHeight;
   B(0,h+1,0,31,2,16,ink,1);B(0,(h+high)/2,0,7,Math.abs(high-h),4,ink);
   B(0,high,0,76,44,4,ink,1);B(0,high,2.1,73,41,.35,'#ffffff',0,'screen')
 }else if(id==='roll'){
   const txt=itemTone||'#414845',h=H||110;
   for(let k=0;k<5;k++){
     const a=k*2*Math.PI/5;
     B(Math.cos(a)*13,7,Math.sin(a)*13,26,3,4,ink,1).rotation.y=-a;
     S(Math.cos(a)*25,4,Math.sin(a)*25,3,4,3,ink)
   }
   C(0,25,0,3.6,39,ink);
   B(0,46,0,w*.81,10,d*.78,txt,4,'cloth');
   cushion(0,h/2+24,7-d/2,w*.77,h-48,9,txt,-.09);
   B(0,h-9,8-d/2,w*.65,16,13,txt,5,'cloth');
   if(!form)for(let i of [-1,1]){
      B(i*w*.44,55,0,3,22,4,ink,1);B(i*w*.44,66,0,6,4,30,ink,1)
   }
 }
}
function scaleAccessory(group,p,x,y,z){
 if(p.template===undefined)return;
 const base=byId[p.template];
 group.scale.set(p.w/base.w,p.h/base.h,p.d/base.d);
 const offset=new T.Vector3(x*(1-group.scale.x),y*(1-group.scale.y),z*(1-group.scale.z));
 group.position.add(offset.applyQuaternion(group.quaternion))
}
