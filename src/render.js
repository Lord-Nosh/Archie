// Room coordinates in centimetres. A depth buffer keeps obstructions in front of the TV.
function fallback3(canvas,set,view,turn=0,look=0){
 const W=r.w,D=r.d,H=282, A=canvas.width,B=canvas.height, ortho=view==='room';
 const ctx=canvas.getContext('2d'),buf=ctx.createImageData(A,B),data=new Uint32Array(buf.data.buffer),zbuf=new Float32Array(A*B);
 data.fill(0xfff2f8fa);
 let at=[W/2,D/2,70],cam=[W/2,D/2,160],theta=turn*Math.PI/2-.28;
 if(ortho)cam=[at[0]+1000*Math.sin(theta),at[1]+1000*Math.cos(theta),at[2]+1050];
 else if(view==='door'){cam=[W-r.inset-r.door*.5,D-4,156];at=[W*.44,D*.42,92]}
 else if(view==='desk'){cam=[...center(set.roll),122];at=[...point(set.pc,set.pc.w/2,12),102]}
 else{cam=eye(view,set);at=screen(set)}
 let az=Math.atan2(at[1]-cam[1],at[0]-cam[0])+look*Math.PI/180,
 el=Math.atan2(at[2]-cam[2],Math.hypot(at[1]-cam[1],at[0]-cam[0])),ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 let scale=Math.min(A/(Math.abs(sa)*W+Math.abs(ca)*D+75),B/((Math.abs(ca)*W+Math.abs(sa)*D)*Math.abs(se)+200*ce+19));
 let focus=A/(2*Math.tan((view==='door'?91:view==='desk'?78:67)*Math.PI/360));
 const shadowList=keys.filter(k=>!set[k].hidden).map(k=>rectOf(set[k]));
 function project([x,y,z]){
  let u=x-cam[0],v=y-cam[1],h=z-cam[2],a=ca*u+sa*v;
  return [-sa*u+ca*v,ce*h-se*a,ce*a+se*h]
 }
 function to2(v){
 let m=ortho?scale:focus/v[2];
 return [A*.5+m*v[0],B*(ortho?.48:.50)-m*v[1],ortho?3000-v[2]:1/v[2]]
 }
 function fillTri(p,q,t,rgb){
 let ax=p[0],ay=p[1],bx=q[0],by=q[1],cx=t[0],cy=t[1],
 l=Math.max(0,Math.floor(Math.min(ax,bx,cx))),rr=Math.min(A-1,Math.ceil(Math.max(ax,bx,cx))),top=Math.max(0,Math.floor(Math.min(ay,by,cy))),bt=Math.min(B-1,Math.ceil(Math.max(ay,by,cy)));
 if(l>rr||top>bt)return;
 let dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay,det=dx*ey-ex*dy;
 if(Math.abs(det)<.00001)return;
 let ux=ey/det,uy=-ex/det,vx=-dy/det,vy=dx/det,du=q[2]-p[2],dv=t[2]-p[2];
 for(let y=top;y<=bt;y++){
 let u=(l+.5-ax)*ux+(y+.5-ay)*uy,v=(l+.5-ax)*vx+(y+.5-ay)*vy,idx=y*A+l;
 for(let x=l;x<=rr;x++,idx++,u+=ux,v+=vx)if(u>=-.00001&&v>=-.00001&&u+v<=1.00001){
 let d=p[2]+du*u+dv*v;
 if(d>=zbuf[idx]){zbuf[idx]=d;data[idx]=rgb}
 }
 }
 }
 function face(ps,color,light=1){
 let pts=ps.map(project);
 if(pts.some(p=>p[2]<2)){
 let clipped=[];
 for(let i=0;i<pts.length;i++){
 let p=pts[i],q=pts[(i+1)%pts.length];
 if(p[2]>=2)clipped.push(p);
 if((p[2]<2)!==(q[2]<2)){let f=(2-p[2])/(q[2]-p[2]);clipped.push([p[0]+f*(q[0]-p[0]),p[1]+f*(q[1]-p[1]),2])}
 }
 if(clipped.length<3)return;pts=clipped
 }
 let c=typeof color==='number'?color:parseInt(color,16),
 rgb=0xff000000|(Math.min(255,(c&255)*light)<<16)|(Math.min(255,((c>>>8)&255)*light)<<8)|Math.min(255,((c>>>16)&255)*light);
 let v=pts.map(to2);for(let j=2;j<v.length;j++)fillTri(v[0],v[j-1],v[j],rgb)
 }
 let tr=(x,y,z)=>[x,y,z],rotationQ=0;
 function block(x,y,z,w,d,h,c,bevel=0){
 let b=Math.min(w*.38,d*.38,h*.44,bevel);
 if(w<=0||d<=0||h<=0)return;
 let corners=(Z,f)=>{let a=x+f,e=x+w-f,g=y+f,i=y+d-f,k=Math.max(0,b-f*.67);
 return (b?[[a+k,g],[e-k,g],[e,g+k],[e,i-k],[e-k,i],[a+k,i],[a,i-k],[a,g+k]]:[[a,g],[e,g],[e,i],[a,i]]).map(([u,v])=>tr(u,v,Z))};
 let bottom=corners(z,0),mid=corners(z+h-b,0),top=b?corners(z+h,b):mid;
 let n=mid.length;
 for(let j=0;j<n;j++){let k=(j+1)%n,l=.845+.09*Math.cos((j/n*2+rotationQ/2)*Math.PI-.72);
 face([bottom[j],bottom[k],mid[k],mid[j]],c,l);
 if(b)face([mid[j],mid[k],top[k],top[j]],c,l*.48+.51)
 }
 face(top,c,1.045);face(bottom,c,.68)
 }
 let seed=723,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const palette=designOf(set).colors.map(c=>c.slice(1)),wood=palette[1],walnut='663a2c',pine=wood,ink='273135',brass='e2b279',white='f9f4e6';
 block(-6,-6,-10,W+12,D+12,9,'907960');
 for(let i=0;i<W;i+=5)for(let j=0;j<D;j+=5){
 let x=i+2.5,y=j+2.5,shade=1,daylight=.065*Math.exp(-((x/175)**2+((y-r.sa-60)/95)**2))+.07*Math.exp(-(((x-r.wa-36)/108)**2+(y/146)**2));
 for(let [a,b,c,d] of shadowList){let v=Math.max(a-x,0,x-c),u=Math.max(b-y,0,y-d),v2=v*v+u*u;shade=Math.min(shade,1-.235*Math.exp(-v2/230)-.063*Math.exp(-v2/870))}
 let near=Math.min(x,W-x,y,D-y),e=Math.min(i+5,W),g=Math.min(j+5,D);
 face([[i,j,0],[e,j,0],[e,g,0],[i,g,0]],'daceb9',(shade-.09*Math.exp(-near/10)+daylight+rand()*.014))
 }
 for(let i=50;i<W;i+=50)block(i,0,.01,.27,D,.02,'bda991');
 for(let i=50;i<D;i+=50)block(0,i,.01,W,.27,.02,'bda991');
 for(let i=0;i<2300;i++){let x=rand()*W,y=rand()*D,q=rand()*.7+.15;face([[x,y,.08],[x+q,y,.08],[x,y+q,.08]],rand()>.43?'bba78e':'ece1ce')}
 const wallCol=Array(4).fill(palette[0]);
 for(let q=0;q<4;q++){
 let len=q%2?D:W;
 let full=!ortho||[sa<0,ca>0,sa>0,ca<0][q];
 rotationQ=q;tr=(x,y,z)=>[[x,y,z],[W-y,x,z],[W-x,D-y,z],[y,D-x,z]][q];
 let col=wallCol[q],isDoor=q===2,cut=isDoor?r.inset:0;
 function panel(x,w){if(w<=0)return;block(x,-6,0,w,6,full?(ortho?130:H):4,col);if(full)block(x,0,0,w,1.2,9,'897664')}
 if(isDoor){
 panel(0,cut);panel(cut+r.door,len-cut-r.door);
 if(full&&!ortho){
 block(cut,-5,211,r.door,6,72,col);
 block(cut-3,0,0,4,3,214,walnut);block(cut+r.door-1,0,0,4,3,214,walnut);block(cut-3,0,210,r.door+6,3,4,walnut)
 }
 if(view!=='door'){
 block(cut-1,0,0,3,r.door,ortho?67:210,wood);
 if(!ortho){for(let z of [12,108])block(cut+2,7,z,1,r.door-14,87,'995539');block(cut+2,r.door-12,95,5,4,5,brass)}
 }
 }else panel(0,len);
 if(!full)continue;
 if(q===0||q===3){
 let s=q===0?r.wa:D-r.sa-r.sw,w=q===0?r.ww:r.sw,top=ortho?134:233;
 block(s-3,0,79,w+6,3,top-77,walnut);block(s,3,82,w,1,top-83,'fffdf2');
 for(let k=1;k<9;k++)block(s+k*w/9,4,82,.75,1,top-83,'a99b8e');
 for(let k=1;k<5;k++)block(s,4,82+k*(top-82)/5,w,1,.8,'b29886');
 block(s+w/2-1,4.5,82,2,1,top-82,wood);
 block(s-4,0,77,w+8,6,3,'e0caa3');block(s-9,6,top+3,w+18,2,2,'574238');
 for(let side of [0,1])for(let i=0;i<9;i++)block(s+(side?w*.73:-6)+i*(w*.27+6)/9,6+Math.cos(i*2.8)*1.8,71,(w*.27+8)/9,2,top-65,['794347','945455','66383c'][i%3],.8)
 }
 if(q===0){let z=ortho?141:216;block(r.ac,1,z,87,20,27,'f7f4ed',3);block(r.ac+5,20,z+3,76,1,4,'64645b');block(r.ac+6,21,z+4,74,.5,1,'ece2cd');block(r.ac+72,21,z+16,7,.5,2,'919692')}
 if(q===1&&!ortho){block(0,0,224,D,r.loft,6,'faf0d6');block(14,4,230,42,31,24,'bb8f65');block(62,5,230,59,35,28,'364454',5)}
 }
 rotationQ=0;tr=(x,y,z)=>[x,y,z];
 if(!ortho){block(0,0,H,W,D,4,'fff9ec');block(W/2-2,D/2-2,H-36,4,4,36,ink);
 for(let i=0;i<3;i++){let t=i*2.094,co=Math.cos(t),si=Math.sin(t);tr=(x,y,z)=>[W/2+x*co-y*si,D/2+y*co+x*si,z];block(-5,-6,H-38,66,12,2,'4d3b30');block(-8,-8,H-41,16,16,8,'463529',2)}}
 for(let id of keys){if(set[id].hidden)continue;
 let p=set[id],w=inventory[id][1],d=inventory[id][2],a=p.w/w,b=p.d/d;rotationQ=p.q;
 tr=(u,v,z)=>[...point(p,u*a,v*b),z];
 let legs=(h,col=walnut,t=4,pad=2)=>{for(let u of [pad,w-t-pad])for(let v of [pad,d-t-pad])block(u,v,0,t,t,h,col)};
 if(id==='bed'){
 legs(39);block(0,0,26,w,d,13,wood,1.4);block(0,0,36,w,d,2,pine);
 for(let [y,h] of [[0,84],[d-4,r.foot]]){block(0,y,0,5,4,h,walnut);block(w-5,y,0,5,4,h,walnut);block(0,y,h-4,w,4,4,wood,1);
 if(h>35){block(4,y+.7,30,w-8,2,h-33,'8f5240');for(let j=0;j<5;j++)block(5+j*25.5,y+.3,35,23,3,h-41,'a66c55',1)}
 }
 block(2,5,38,w-4,d-10,17,'f4eddf',5);
 for(let j=0;j<2;j++)block(7+j*62,11,54,58,38,12,'fffaf1',5);
 block(.3,49,47,w-.6,d-55,12,'d8d5c8',4);
 for(let j=0;j<10;j++)block(3+j*14,55,59,1,d-69,.4,'ede8de');
 for(let j=0;j<8;j++)block(3,61+j*15,59,w-6,.8,.3,'f2ebe1');
 block(.2,48,53,w-.4,17,9,'fff4df',3);block(0,d-63,47,w,40,15,'3e6b75',3);
 for(let j of [0,3,29,32])block(3,d-60+j,62,w-6,.8,.3,'a5d1d4')
 }else if(['sofa','a','b'].includes(id)){
 legs(36,walnut,4);block(0,0,23,w,d,9,wood,1);
 let n=id==='sofa'?2:1,cw=(w-10)/n;
 block(2,1,28,w-4,6,55,walnut,2);
 for(let j=0;j<n;j++){block(5+j*cw,8,31,cw-.3,d-9,14,'c28160',4);
 block(5+j*cw,4,43,cw-.3,14,42,'ba7959',4);
 for(let v=0;v<5;v++)for(let u=0;u<6;u++){let x=9+j*cw+u*(cw-8)/5,y=48+v*7;
 face([tr(x,18.15,y-1.9),tr(x+1.3,18.15,y),tr(x,18.15,y+1.9),tr(x-1.3,18.15,y)],'e0a783')}
 }
 for(let x of [0,w-5]){block(x,d-8,24,5,5,34,wood,1);block(x,0,56,5,d,5,wood,1.6);block(x,0,23,5,6,62,wood,1)}
 }else if(id==='tv'){
 let top=r.tvHeight-26;
 block(1,1,2,w-2,d-2,top-3,'714330',1);block(0,0,top-3,w,d,3,pine,1);
 for(let i=0;i<2;i++){block(2+41*i,d-1,5,39,1,top-11,'a76443');block(16+41*i,d,top-12,12,2,1.8,brass)}
 block(26,7,top,32,18,2,ink,1);block(38,12,top,8,6,7,ink);
 block(4,13,r.tvHeight-22,76,4,44,'141e23',1);
 let Z=r.tvHeight-20;
 block(6,17,Z,72,.4,40,'497885');
 block(6,17.45,Z,72,.3,23,'e7b184');
 let mountain=(pts,c,y)=>{for(let j=1;j<pts.length;j++){let [u,v]=pts[j-1],[f,g]=pts[j];face([tr(u,y,Z),tr(f,y,Z),tr(f,y,Z+g),tr(u,y,Z+v)],c)}};
 let disk=[];for(let j=0;j<32;j++)disk.push(tr(55+7*Math.cos(j*.19635),18,Z+25+7*Math.sin(j*.19635)));face(disk,'ffe3a6');
 mountain([[6,19],[22,28],[44,14],[61,20],[78,13]],'557478',18.2);
 mountain([[6,9],[27,16],[45,8],[73,19],[78,21]],'2d4d53',18.4);
 mountain([[6,12],[24,7],[49,3],[78,9]],'1a353d',18.6)
 }else if(id==='pc'||id==='table'){
 legs(73,ink,3,3);block(0,0,72,w,d,4,id==='pc'?pine:'b59475',.9);block(1,3,65,w-2,3,7,ink);
 if(id==='pc'){
 block(37,7,76,34,18,2,ink,1);block(51,10,76,6,4,28,ink);
 block(23,11,86,62,4,36,ink,1);block(25,15,88,58,.5,32,'325966');block(29,15.55,92,34,.2,23,'b7d5cd');
 for(let i=0;i<6;i++)block(32,15.8,95+i*3,17+(i%3)*4,.2,1,'597877');
 block(31,d-20,76,40,14,2,ink,1);block(79,d-16,76,6,10,3,ink,1.4);
 block(7,7,2,19,39,44,'34393c',1.4);block(10,46,30,13,.5,12,'171d21');block(9,8,76,10,12,18,'353935',1.5)
 }else{
 for(let i=0;i<3;i++)block(w-43,3,76+i*6,39,35,6,['b6a189','c7d2ce','d2a378'][i],2.4);
 for(let i=0;i<4;i++)block(7+i*.5,5,76+i*3,22,27,3,['925e46','47605a'][i%2],.4);
 block(50,5,2,43,32,27,'bb9063',1);block(49,4,27,45,34,3,'c79b73')
 }
 }else if(id==='robe'){
 block(0,0,3,w,d-2,185,'768579',1.5);block(0,0,185,w,d,4,'5c6c62',.8);
 for(let i=0;i<2;i++){block(1+i*41,d-2,6,40,2,178,'7d8d82',.7);block(36+i*10,d,87,2,2,17,brass,1)}
 }else if(id==='stool'){legs(31,ink,4);block(0,0,29,w,d,5,'4d5754',1.6);block(3,4,9,26,3,3,ink)}
 else{
 block(26,26,4,8,8,38,ink);block(4,27,4,52,6,4,ink,1);block(27,4,4,6,52,4,ink,1);
 for(let [x,y] of [[4,27],[27,4],[27,51],[51,27]])block(x,y,0,6,6,6,ink,2);
 block(5,6,39,50,49,11,'56615f',4);block(5,3,45,50,10,60,'4d5956',4);block(9,2,94,42,12,16,'5e6966',4);
 for(let x of [1,55]){block(x,28,42,4,4,24,ink);block(x,16,64,4,31,5,ink,1.6)}
 }
 }
 ctx.putImageData(buf,0,0)
}
