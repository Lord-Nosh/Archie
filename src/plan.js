function box(x,y,w,h,fill,rad=0,more=''){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+fill+'" '+more+'/>'}
function line(x,y,a,b,stroke='#403c37',sw=1,more=''){return '<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+stroke+'" stroke-width="'+sw+'" '+more+'/>'}
function dot(x,y,rad,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+c+'"/>'}
function txt(x,y,value,sz=9,color='#283632',more=''){return '<text x="'+x+'" y="'+y+'" font-size="'+sz+'" text-anchor="middle" dominant-baseline="central" fill="'+color+'" font-family="Segoe UI, Arial, sans-serif" font-weight="600" '+more+'>'+value+'</text>'}
function group(x,y,q,content){return '<g transform="translate('+x+' '+y+') rotate('+q+')">'+content+'</g>'}
function repeat(n,f){return Array.from({length:n},(_,i)=>f(i)).join('')}
const out=(s='#503e31',w=1)=>'stroke="'+s+'" stroke-width="'+w+'"';
function shape(id,p){
 let [,w,d]=inventory[id],wood='url(#oak)',cloth='url(#fabric)',dark='#263332',f='';
 if(id==='bed'){
 f=box(0,0,w,d,'#784838',3,out())+box(4,6,w-8,d-12,'#f9f3e8',4,out('#957461',1))+
 repeat(2,i=>group(9+i*(w-13)/2,13,i?3:-3,box(0,0,(w-22)/2,32,'#fffdf4',7,out('#c7baaa',1))+box(3,3,(w-34)/2,26,'none',5,out('#e8dfd1',.7))))+
 box(3,52,w-6,d-61,'url(#duvet)',4,out('#a59885'))+box(3,46,w-6,15,'#f8f3eb',3,out('#ccc2af',.8))+
 box(3,d-60,w-6,39,'#3e6b75',2,out('#205565'))+repeat(4,i=>line(4,d-56+[0,3,27,30][i],w-4,d-56+[0,3,27,30][i],'#a5d1d4',1))+
 repeat(Math.floor(w/4)-2,i=>line(5+i*4,d-21,5+i*4,d-18,'#376475',.7))+box(0,0,w,5,wood,1,out())+box(0,d-5,w,5,wood,1,out());
 }else if(['sofa','a','b'].includes(id)){
 let n=id==='sofa'?2:1, cw=(w-13)/n;
 f=box(0,0,w,d,'#73422d',5,out())+box(3,3,w-6,d-6,cloth,4)+repeat(n,i=>box(6.5+i*cw,15,cw,d-18,cloth,4,out('#81513c',1.2))+box(7+i*cw,3,cw-1,15,'#b57453',5,out('#804b38',1)))+repeat(2,i=>box(i*(w-6),3,6,d-6,wood,2,out())+line(i*(w-6)+2,7,i*(w-6)+2,d-7,'#dbb095',.9));
 }else if(id==='robe'){
 f=box(0,0,w,d,'#77837a',1,out('#35453e',1.5))+box(3,3,w-6,d-8,'none',1,out('#97a194',.7))+line(0,d-4,w,d-4,dark,1)+line(w/2,d-4,w/2,d,dark,1)+repeat(2,i=>box(w/2-8+10*i,d-2,6,3,'#c6b88e',1,out('#35453e',.7)));
 }else if(id==='table'||id==='pc'||id==='tv'){
 f=box(0,0,w,d,wood,1.3,out())+box(2,2,w-4,d-4,'none',1,out('#d6ac86',.65));
 if(id==='table')f+=box(7,6,25,31,'#e3d6c3',1)+group(9,5,5,box(0,0,22,29,'#68837e',1,out('#355e54',.65))+line(3,0,3,29,'#adc3bb',1))+repeat(3,i=>box(w-37,6+i*10,30,9,['#a5ac9f','#e8be92','#f4ddc0'][i],2,out('#825f49',.6)));
 if(id==='pc')f+=box(w/2-14,6,28,15,dark,2)+box(w*.18,10,w*.64,4,'#141e20',1)+line(w*.18,14,w*.82,14,'#65bbb7',1)+box(w*.26,d-21,w*.4,14,dark,1)+repeat(3,i=>line(w*.28,d-18+i*4,w*.64,d-18+i*4,'#819391',1.4,'stroke-dasharray="2.4 1.1"'))+box(w*.71,d-20,7,11,dark,3.5)+box(4,4,12,19,'#303736',1)+dot(10,18,2,'#7c9790');
 if(id==='tv')f+=box(w*.34,d*.19,w*.32,d*.62,'#303937',2)+box(w*.05,d*.5-3,w*.9,6,'#162223',1)+line(w*.06,d*.5+3,w*.94,d*.5+3,'#4eb8b1',1.3);
 }else if(id==='roll'){
 f=repeat(5,i=>group(w/2,d/2,i*72,line(0,0,0,d*.44,dark,3)+box(-4,d*.42,8,5,dark,2)))+box(6,7,w-12,d-13,'#59625e',13,out(dark,1.3))+box(5,1,w-10,d*.24,'#464e4b',6,out(dark))+repeat(2,i=>box(1+i*(w-7),14,6,d*.48,dark,2));
 }else f=box(0,0,w,d,dark,4,out())+box(3,3,w-6,d-6,'#4f5b54',3)+repeat(4,i=>dot(6+i%2*(w-12),6+Math.floor(i/2)*(d-12),1.2,dark));
 return '<g transform="translate('+point(p,0,0).join(' ')+') rotate('+(p.q*90)+') scale('+p.w/w+' '+p.d/d+')">'+f+'</g>'
}
function drawing(set=items,show=true,selected='',interactive=false,large=interactive&&innerWidth<680){
 let W=r.w,D=r.d,H=W-r.inset,L=H-r.door, {bad}=collisions(set);
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -41 '+(W+80)+' '+(D+82)+'" role="img" aria-label="Overhead room plan. Entrance at lower right. Wide window on the left.">'+
 `<defs>
 <pattern id="floor" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#f1e9dc"/><path d="M0 48V0H48" fill="none" stroke="#ddcfbb" stroke-width=".85"/>${repeat(60,i=>dot((i*i*1.327)%48,(i*3.79)%48,i%3*.13+.14,i%2?'#e0d4c3':'#fffdf7'))}</pattern>
 <pattern id="oak" width="65" height="11" patternUnits="userSpaceOnUse"><rect width="65" height="11" fill="#ad7753"/><path d="M0 3 Q20 2 43 4T65 3 M0 8 Q30 7 65 8" stroke="#976444" stroke-width=".65" fill="none"/></pattern>
 <pattern id="duvet" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#d9d6c9"/><path d="M0 0L18 18M0 18L18 0" stroke="#efede2" stroke-width=".9"/></pattern>
 <pattern id="fabric" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#c78d6c"/><path d="M5 2L8 5L5 8L2 5Z" fill="none" stroke="#e1ae8c" stroke-width=".8"/></pattern>
 <filter id="shade" x="-40%" y="-40%" width="200%" height="200%"><feDropShadow dx="1.5" dy="2.4" stdDeviation="2" flood-color="#442413" flood-opacity=".19"/></filter>
 </defs>`;
 let ink='#35423d',cool='#187671',hot='#ad531c';
 svg+=box(0,0,W,D,'url(#floor)')+box(-7,-7,W+14,7,ink)+box(-7,0,7,D,ink)+box(W,0,7,D,ink)+box(-7,D,L+7,7,ink)+box(H,D,W-H+7,7,ink);
 let windowSymbol=(w)=>box(0,-7,w,7,'#f2fbfa')+line(0,-5,w,-5,'#539d9a',1)+line(0,-2,w,-2,'#539d9a',1)+line(w/2,-7,w/2,0,ink,1.1);
 svg+=group(r.wa,0,0,windowSymbol(r.ww))+group(0,r.sa+r.sw,-90,windowSymbol(r.sw));
 svg+=box(r.ac,-12,87,7,'#d9e0d9',1,out(ink,.7))+line(r.ac+4,-7,r.ac+83,-7,ink,.7);
 svg+=txt(r.ac+43,-20,'AC',8.8)+txt(r.wa+r.ww/2,-19,'Window',8.8,cool)+group(-19,r.sa+r.sw/2,-90,txt(0,0,'Wide window',9,cool))+group(W+20,(D-r.door)/2,90,txt(0,0,'Overhead shelf',9));
 let dim='#6d746d';
 svg+=line(0,-33,W,-33,dim,.7)+line(0,-36,0,-29,dim,.8)+line(W,-36,W,-29,dim,.8)+box(W/2-30,-40,60,12,'#faf8f2')+txt(W/2,-34,W+' cm',9,ink)+group(-33,D/2,-90,line(-D/2,0,D/2,0,dim,.7)+line(-D/2,-3,-D/2,3,dim,.8)+line(D/2,-3,D/2,3,dim,.8)+box(-27,-6,54,12,'#faf8f2')+txt(0,0,D+' cm',9,ink));
 svg+='<path d="M'+L+' '+D+' A'+r.door+' '+r.door+' 0 0 1 '+H+' '+(D-r.door)+' L'+H+' '+D+' Z" fill="#fffdf6" fill-opacity=".74" stroke="#9e9078" stroke-width="1" stroke-dasharray="3 2"/>'+box(H-2,D-r.door,4,r.door,'#84543a',.6,out())+txt(H-r.door/2,D+21,'Entry',10,ink)+line(H-r.door/2,D+11,H-r.door/2,D-13,ink,1.3)+group(H-r.door/2,D-14,0,'<path d="M-3 5L0 0L3 5" stroke="'+ink+'" stroke-width="1.3" fill="none"/>');
 const ds=designOf(set),rug=byId[ds.chosen.rug];
 if(rug)svg+=box(W*.525-rug.w/2,D*.51-rug.d/2,rug.w,rug.d,ds.tints.rug||rug.tone,2,out('#918675',.8));
 for(let k of keys)if(!set[k].hidden){
  let drawing=shape(k,set[k]).replaceAll('url(#oak)',ds.colors[1]).replaceAll('url(#fabric)',furnitureColor(k,ds)).replaceAll('#a23e4e',ds.colors[3]);
  if(ds.tints[k]||byId[ds.chosen[k]])drawing=drawing.replaceAll(ds.colors[1],furnitureColor(k,ds)).replaceAll('#77837a',furnitureColor(k,ds)).replaceAll('#59625e',furnitureColor(k,ds));
  svg+='<g filter="url(#shade)">'+drawing+'</g>'
 };
 svg+=line(W-r.loft,0,W-r.loft,D,ink,.9,'stroke-dasharray="4 3" opacity=".6"');
 if(show&&!set.tv.hidden){for(let [k,col] of [['sofa',hot],['bed',cool]]){if(set[k].hidden)continue;let [x,y]=eye(k,set),[u,v]=screen(set);
 svg+=line(x,y,u,v,'white',3.5,'opacity=".88"')+line(x,y,u,v,col,2.2,'stroke-dasharray="5 3"')+dot(x,y,5,'white')+dot(x,y,3.3,col)+dot(u,v,4,'white')+dot(u,v,2.6,ink)}}
 for(let k of keys){
 if(set[k].hidden)continue;let p=set[k], [x,y]=center(p), title=({pc:'PC desk',a:'Seat 1',b:'Seat 2',tv:'TV',roll:large?'Chair':'PC chair',table:'Storage',robe:'Wardrobe'})[k]||label(k);
 if(k==='tv'){[x,y]=point(p,p.w/2,p.d*(large?.28:.2))}
 if(k==='sofa'){[x,y]=point(p,p.w*.26,p.d*.6)}
 if(k==='pc'){[x,y]=point(p,p.w*.5,p.d*.48)}
 if(k==='bed'){[x,y]=point(p,p.w*.5,p.d*.49)}
 let sz=large?(k==='stool'?10.5:k==='bed'?15:13):(k==='stool'?7.8:k==='bed'?11:9.15), tw=title.length*sz*.54+9,th=sz+4.1;
 if(k==='tv')th=large?16:11.6;
 let a=width(p)<tw&&depth(p)>=tw?-90:0;
 svg+=group(x,y,a,box(-tw/2,-th/2,tw,th,'#fffdf7',2.8,'opacity=".96"')+txt(0,-.4,title,sz,ink));
 if(selected===k||bad.has(k))svg+=box(p.x-2,p.y-2,width(p)+4,depth(p)+4,bad.has(k)?'#e4292520':'none',3,out(bad.has(k)?'#bb311e':cool,2.3));
 }
 if(interactive)for(let k of keys){if(set[k].hidden)continue;let p=set[k];svg+=box(p.x,p.y,width(p),depth(p),'transparent',2,'class="drag" data-id="'+k+'" aria-label="'+label(k)+'"')}
 return svg+'</svg>'
}
