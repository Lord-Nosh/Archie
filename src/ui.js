const cleanDocument=document.documentElement.cloneNode(true);
const symbols={
 plan:'M3 3H21V21H15M11 21H3V3M3 14H10V21M14 3V9H21',
 room:'M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22',
 bed:'M2 5V20M22 20V12Q22 9 19 9H10V15M2 16H22M4 11A2 2 0 1 1 8 11A2 2 0 1 1 4 11',
 sofa:'M5 10V7Q5 4 8 4H16Q19 4 19 7V10M6 14V12A2 2 0 0 0 2 12V17Q2 19 4 19H20Q22 19 22 17V12A2 2 0 0 0 18 12V14ZM5 19V21M19 19V21',
 door:'M5 21V3H18V21M3 21H21M14 12H15',
 desk:'M3 3H21V16H3ZM12 16V21M7 21H17',
 measure:'M2 16L16 2L22 8L8 22ZM6 12L9 15M10 8L13 11M14 4L17 7',
 save:'M12 3V15M6 9L12 15L18 9M4 15V21H20V15',
 undo:'M9 5L3 11L9 17M3 11H14Q21 11 21 19',
 rotate:'M20 9A9 9 0 1 0 20 16M20 3V9H14'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[k]+'"/></svg>'}
const views={plan:'Floor plan',room:'3D room',bed:'Bed',sofa:'Sofa',door:'Door',desk:'PC'};
const board=$('#board'),plot=$('#plot');
for(let k of ['save','measure'])$('#'+k).insertAdjacentHTML('afterbegin',icon(k));
$('.tabs').innerHTML=ideas.map((t,i)=>'<button data-tab="'+i+'">'+(i<3?'<i>0'+(i+1)+'</i>':'')+t.tab+'</button>').join('');
$('.views').innerHTML=Object.entries(views).map(([k,n])=>'<button data-view="'+k+'">'+icon(k)+n+'</button>').join('');
function fit(){
 let width=board.clientWidth, maxH=Math.max(395,Math.min(840,window.innerHeight-326)), ratio=mode==='plan'?(r.w+80)/(r.d+82):mode==='room'?1.5:1.57;
 let w=window.innerWidth<=905?width:Math.min(width,maxH*ratio);
 if(mode==='plan')w*=zoom;
 board.style.maxHeight=(window.innerWidth<=905?Math.max(width/ratio,370):maxH)+'px';
 plot.style.width=w+'px';plot.style.height=(w/ratio)+'px';
}
function renderScene(){
 fit();
 if(mode==='plan'){plot.innerHTML=drawing(items,sight,picked,true);return}
 let canvas=document.createElement('canvas');canvas.width=1320;canvas.height=mode==='room'?880:841;
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Modeled view · '+views[mode]);
 plot.replaceChildren(canvas);draw3(canvas,items,mode,rotation,pan,true)
}

function details(){
 let i=ideas[active],s=stats(),changed=modified();
 $('#sub').textContent=(model.fromVideo?'My room':JSON.stringify(r)===JSON.stringify(original)?'Sample bedroom':'Edited room')+'  ·  '+r.w+' × '+r.d+' cm  ·  '+feet(r.w)+' × '+feet(r.d);
 $('#details').innerHTML='<p class="eyebrow">'+(changed?'Edited plan · '+i.tab:i.lead)+'</p><h2>'+i.title+'</h2><p class="summary">'+(changed?'The distances and angles below follow your edits. The placement notes describe the original proposal.':i.summary)+'</p><div class="metrics"><div><small>Bed to TV</small><b>'+s.bed+' m</b></div><div><small>Sofa to TV</small><b>'+s.sofa+' m</b></div><div><small>Bed angle</small><b>'+s.angle+'°</b></div></div><h3>'+(active===3?'Room orientation':changed?'Original arrangement':'Where to put everything')+'</h3><ol>'+i.moves.map(n=>'<li>'+n+'</li>').join('')+'</ol><div class="note"><b>'+(active===3?'Before you move':'What to check')+'</b>'+i.check+'</div>';
 if(model.fromVideo){
    const nodes=$('#details');
    nodes.querySelector('h2').textContent=active===3?'Reference draft':i.tab;
    nodes.querySelector('p.summary').textContent='Based on your reviewed inventory. The positions and openings are suggested. Check the dimensions against the room.';
    nodes.querySelector('h3').textContent='Current offsets';
    nodes.querySelector('ol').innerHTML=placementText(items).map(t=>'<li>'+t+'</li>').join('');
    nodes.querySelector('.note').textContent='Use Shop to show more pieces or remove them. Check the walkway, drawers and doors in person.'
 }
 sidebar();let {msg}=collisions();
 $('#status').textContent=msg.slice(0,3).join(' ')+(msg.length>3?' Plus '+(msg.length-3)+' more.':'');
}
function drawTools(){
 let bar=$('#tools');
 if(mode==='plan')bar.innerHTML='<div class="row"><span><i class="dash"></i>Bed to TV</span><span><i class="dash sofa"></i>Sofa to TV</span></div><div class="row"><button id="lines" aria-pressed="'+sight+'">'+(sight?'Hide lines':'Show lines')+'</button><button id="out" aria-label="Zoom out" '+(zoom<=1?'disabled':'')+'>−</button><button id="fit" aria-label="Fit plan">'+Math.round(zoom*100)+'%</button><button id="in" aria-label="Zoom in" '+(zoom>=2.5?'disabled':'')+'>+</button></div>';
 else if(mode==='room')bar.innerHTML='<span>Drag to orbit · Shift + drag to pan · Tap to shop</span><div class="row"><button id="zoomLess" aria-label="Zoom out">−</button><button id="zoomMore" aria-label="Zoom in">+</button><button id="resetCam">Reset</button><button id="shot" title="Save this view at 2560 px">PNG</button><button id="left" aria-label="Rotate left">↶ 90°</button><button id="right" aria-label="Rotate right">↷ 90°</button></div>';
 else bar.innerHTML='<span>'+({bed:'Propped up · eye level '+r.eye+' cm',sofa:'Seated · eye level 112 cm',desk:'At the desk · eye level 122 cm',door:'At the entrance · eye level 156 cm'})[mode]+'</span><div class="row"><button id="shot" title="Save this view at 2560 px">PNG</button><button id="left" aria-label="Look left">←</button><button id="middle">'+(['sofa','bed'].includes(mode)&&!items.tv.hidden?'Face TV':'Center')+'</button><button id="right" aria-label="Look right">→</button></div>';
}
function drawEditor(){
 let edit=$('#edit'),p=items[picked];
 edit.hidden=mode!=='plan';if(edit.hidden)return;
 edit.innerHTML='<div class="row apart"><div class="row editrow"><select id="piece" aria-label="Furniture to move"><option value="">Select furniture</option>'+keys.filter(k=>!items[k].hidden).map(k=>'<option value="'+k+'" '+(k===picked?'selected':'')+'>'+label(k)+'</option>').join('')+'</select><button id="turn" '+(!picked?'disabled':'')+'>'+icon('rotate')+'Turn</button></div><div class="row editrow"><button id="undo" '+(!historyLog.length?'disabled':'')+'>'+icon('undo')+'Undo</button><button id="reset">Reset plan</button></div></div>'+
 (p?'<div class="row editrow" style="margin-top:10px"><label>Left <input id="posx" type="number" step="1" value="'+p.x+'"></label><label>Top <input id="posy" type="number" step="1" value="'+p.y+'"></label><small>'+width(p)+' × '+depth(p)+' cm</small></div>':'')+
 '<p class="muted">'+(p?'Offsets in cm from the inside walls. Arrow keys move the piece. R turns it.':'Drag a piece or select it above. Red outlines mark overlaps or blocked doors.')+'</p>'
}
function render(focus){
 if(picked&&items[picked].hidden)picked='';
 if(!viewAvailable(mode))mode='room';
 $('.tabs button:last-child').textContent=model.fromVideo?'Reference':ideas[3].tab;
 all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===active));
 all('[data-view]').forEach(b=>b.disabled=!viewAvailable(b.dataset.view));
 all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode));
 renderScene();drawTools();drawEditor();details();if(focus)$('#'+focus)?.focus({preventScroll:true})
}
function saveStep(){historyLog.push(clone(model));if(historyLog.length>80)historyLog.shift()}
function sync(){r=model.r;active=model.active;items=model.sets[active];syncProducts()}
function undo(){if(!historyLog.length)return;model=historyLog.pop();sync();render('undo');notice('Last change undone.')}
let timer;
function notice(s){$('#notice').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',3400)}
function rotatePiece(){
 if(!picked)return;
 saveStep();let p=items[picked],[x,y]=center(p);p.q=(p.q+1)%4;p.x=x-width(p)/2;p.y=y-depth(p)/2;constrain(p);render('turn')
}
function resetPlan(){
 saveStep();let fresh=preset(active);
 for(let k of keys){
   const p=designOf().originals[k]||items[k];reposition(fresh[k],original,r,p.w,p.d);
   if(model.fromVideo&&!model.included.includes(k))fresh[k].hidden=true
 }
 if(model.fromVideo)arrange(fresh,r);
 model.designs[active]=makeStyle([0,1,3,0][active]);if(model.fromVideo&&(active===0||active===3))model.designs[active].colors=model.videoColors.slice();
 model.sets[active]=fresh;sync();picked='';render('reset');notice('Positions restored for this plan.')
}
function zoomTo(v){
 let x=(board.scrollLeft+board.clientWidth/2)/plot.clientWidth,y=(board.scrollTop+board.clientHeight/2)/plot.clientHeight;
 zoom=clamp(v,1,2.5);fit();drawTools();board.scrollLeft=x*plot.clientWidth-board.clientWidth/2;board.scrollTop=y*plot.clientHeight-board.clientHeight/2
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-tab')){model.active=+b.dataset.tab;sync();picked='';pan=0;render();return}
 if(b.dataset.view){mode=b.dataset.view;pan=0;board.scrollTo(0,0);render();return}
 let k=b.id;
 if(k==='turn')rotatePiece();
 if(k==='undo')undo();
 if(k==='reset')resetPlan();
 if(k==='info')$('#guide').showModal();
 if(k==='measure')measurements();
 if(k==='save')$('#exports').showModal();
 if(k==='lines'){sight=!sight;render('lines')}
 if(['in','out','fit'].includes(k))zoomTo(k==='fit'?1:zoom+(k==='in'?.5:-.5));
 if(['left','right','middle'].includes(k)){let d=k==='left'?-1:1;if(mode==='room')rotation=(rotation+d+4)%4;else pan=k==='middle'?0:pan+d*15;renderScene()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='piece'){picked=e.target.value;render();board.focus({preventScroll:true})}
 if(['posx','posy'].includes(e.target.id)&&picked&&e.target.value!==''){saveStep();let p=items[picked];p[e.target.id.slice(-1)]=+e.target.value;constrain(p);render()}
});
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo();return}
 if(mode!=='plan'||!picked)return;
 if(e.key==='Escape'){picked='';render();return}
 if(e.key.toLowerCase()==='r'&&!e.ctrlKey&&!e.metaKey){rotatePiece();return}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();saveStep();let p=items[picked];let n=e.shiftKey?5:1;
 p.x+=n*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));p.y+=n*((e.key==='ArrowDown')-(e.key==='ArrowUp'));constrain(p);render()
});
let drag=null;
board.addEventListener('pointerdown',e=>{
 let k=e.target.dataset.id;
 if(mode!=='plan'||e.button!==0)return;
 if(!k){if(picked){picked='';render()}return}
 e.preventDefault();picked=k;let p=items[k];
 drag={x:e.clientX,y:e.clientY,px:p.x,py:p.y,scale:(r.w+80)/plot.getBoundingClientRect().width,dirty:false,id:e.pointerId};
 board.setPointerCapture(e.pointerId);board.focus({preventScroll:true});renderScene();drawEditor()
});
board.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id||!items[picked])return;
 let u=e.clientX-drag.x,v=e.clientY-drag.y;
 if(!drag.dirty&&Math.abs(u)+Math.abs(v)<3)return;
 if(!drag.dirty){saveStep();drag.dirty=true}
 let p=items[picked];p.x=drag.px+u*drag.scale;p.y=drag.py+v*drag.scale;constrain(p);
 renderScene();details();$('#posx').value=p.x;$('#posy').value=p.y
});
for(let event of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(event,()=>{if(drag){drag=null;drawEditor()}});
const groups=[
 ['Room and door',['w','Width',250,900],['d','Depth',220,850],['door','Door width',50,140],['inset','Hinge from right',0,400],['ac','AC from left',0,750],['loft','Shelf depth',20,100]],
 ['Windows',['wa','Back · from left',0,800],['ww','Back · width',25,450],['sa','Left · from top',0,700],['sw','Left · width',25,400]],
 ['Heights from the floor',['eye','Eyes in bed',55,170],['foot','Footboard top',35,125],['tvHeight','TV center',40,180]]
];
function measurements(){
 let form=$('#sizeForm');
 function number(key,v,min,max,name){return '<input type="number" required step="any" name="'+key+'" min="'+min+'" max="'+max+'" value="'+v+'" aria-label="'+name+' in centimetres">'}
 form.innerHTML='<div class="row apart"><h2>Measurements</h2><button type="button" id="cancel">Cancel</button></div><p>All sizes in centimetres. These estimates apply to every plan. Use the outer frame of each piece, including the bed.</p>'+
 groups.map(([h,...fields])=>'<h3>'+h+'</h3><div class="grid">'+fields.map(([k,n,min,max])=>'<label>'+n+number(k,r[k],min,max,n)+'</label>').join('')+'</div>').join('')+
 '<h3>Furniture footprints</h3><p>Width runs across the front. Depth runs from back to front, or head to foot for the bed.</p><table><thead><tr><th>Piece</th><th>Width</th><th>Depth</th></tr></thead><tbody>'+keys.map(k=>'<tr><td>'+label(k)+'</td><td>'+number(k+'W',designOf().originals[k]?.w??items[k].w,15,340,label(k)+' width')+'</td><td>'+number(k+'D',designOf().originals[k]?.d??items[k].d,12,340,label(k)+' depth')+'</td></tr>').join('')+'</tbody></table>'+
 '<div class="actions"><div class="warn" role="alert"></div><div class="row apart"><button type="button" id="start">Original sizes</button><button class="primary" type="submit">Apply to all plans</button></div></div>';
 $('#cancel').onclick=()=>$('#dims').close();
 $('#start').onclick=()=>{for(let k in original)form.elements[k].value=original[k];for(let k of keys){form.elements[k+'W'].value=inventory[k][1];form.elements[k+'D'].value=inventory[k][2]}$('#sizeForm .warn').textContent=''};
 $('#dims').showModal();$('#dims').scrollTop=0
}
$('#sizeForm').onsubmit=e=>{
 e.preventDefault();let f=e.target,vals=new FormData(f),next=clone(r);
 for(let k in next)next[k]=+vals.get(k);
 if(next.wa+next.ww>next.w||next.sa+next.sw>next.d||next.inset+next.door>next.w||next.ac+87>next.w){$('#sizeForm .warn').textContent='An opening or the AC extends past the wall. Reduce its offset or width.';return}
 saveStep();for(let set of model.sets)for(let k of keys){
   const s=designOf(set),p=set[k],w=+vals.get(k+'W'),d=+vals.get(k+'D');
   if(s.chosen[k]!==undefined) s.originals[k]={...s.originals[k],w,d};
   reposition(p,r,next,s.chosen[k]!==undefined?p.w:w,s.chosen[k]!==undefined?p.d:d)
 }
 model.r=next;sync();$('#dims').close();render();let n=model.sets.filter(s=>collisions(s).msg.length).length;
 notice(n?'Sizes applied. Check '+n+' plan'+(n===1?'':'s')+' for red outlines.':'Sizes applied to all four plans.')
};
function saveFile(){
 let page=cleanDocument.cloneNode(true);
 for(let q of ['#studio','#compareBody','#report','#filmOutput','#promptText','#exportProgress','.tabs','.views','#details','#plot','#edit','#status','#tools','#notice','#sizeForm'])page.querySelector(q).replaceChildren();

 page.querySelectorAll('dialog').forEach(d=>d.removeAttribute('open'));
 page.querySelector('#report').removeAttribute('srcdoc');
 page.querySelector('#copied').textContent='';
 page.querySelector('#getFile').textContent='Download Archie.html';
 page.querySelector('#clip').disabled=false;
 page.querySelectorAll('details').forEach(d=>d.removeAttribute('open'));
 page.querySelectorAll('button.choice').forEach(b=>b.disabled=false);
 page.querySelectorAll('video').forEach(v=>v.removeAttribute('src'));
 page.querySelectorAll('textarea').forEach(t=>t.textContent='');
 page.querySelector('#saved').textContent=JSON.stringify(model).replaceAll('<','\\u003c');
 let url=URL.createObjectURL(new Blob(['<!doctype html>\n'+page.outerHTML],{type:'text/html;charset=utf-8'}));
 let a=document.createElement('a');a.href=url;a.download='Archie.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),20000);
 notice('Your copy includes the current positions and measurements.')
}
let narrow=innerWidth<680;
window.addEventListener('resize',()=>{if(narrow!==(innerWidth<680)){narrow=!narrow;renderScene()}else fit()});render();
