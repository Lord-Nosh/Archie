// Each option has its own palette, stock selections and deviations from retail colours.
let tab='style', slot='sofa', sortBy='price', maxPrice=0;
model.designs ??= [0,1,3,0].map((v,i)=>{
  const a=makeStyle(v);
  if(i!==3)a.chosen={rug:[57,60,58][i],lamp:i===2?80:79,plant:69};
  return a
});
function syncProducts(){
 for(const id in byId)if(byId[id].template!==undefined)delete byId[id];
 for(const p of model.custom||[])byId[p.id]=p;
}
syncProducts();
function safeText(value){
 return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
}
function productPhoto(p){
 if(p.template===undefined)return photo(p.id);
 return '<div class="previewIcon">'+photo(p.template)+'<i style="background:'+p.tone+'"></i><small>Similar shape</small></div>'
}
function designOf(set=items){return model.designs[Math.max(0,model.sets.indexOf(set))]}
const chosenProducts=(style=designOf())=>Object.entries(style.chosen).filter(([,id])=>!!byId[id]);
const subtotal=(style=designOf())=>chosenProducts(style).reduce((sum,[,id])=>sum+byId[id].price,0);
function setSKU(k,id,style=designOf(),set=items){
  const p=set[k],stock=byId[id];
  if(p){
    if(!style.originals[k])style.originals[k]={w:p.w,d:p.d,hidden:!!p.hidden};
    const base=style.originals[k],v=stock||base;
    reposition(p,r,r,v.w,v.d);
    if(stock||!base.hidden)delete p.hidden;else p.hidden=true;
    constrain(p);
    if(!stock)delete style.originals[k]
  }
  if(stock){
    style.chosen[k]=stock.id;
    if(k==='lamp'||k==='plant'){delete set.pc.hidden;tidyFit('pc',set)}
  }else delete style.chosen[k];
  delete style.tints[k]
}
function selectLook(i){
  const style=designOf();
  style.look=i;style.colors=[...looks[i].colors];style.light=looks[i].light;
}
function tidyFit(k,set=items){
  const p=set[k]; if(!p||p.hidden||!collisions(set).bad.has(k))return true;
  const x=p.x,y=p.y;
  for(let n=1;n<=80;n++){
    for(const [a,b] of [[n,0],[-n,0],[0,n],[0,-n],[n,n],[n,-n],[-n,n],[-n,-n]]){
      p.x=x+a;p.y=y+b;
      if(!collisions(set).bad.has(k))return true
    }
  }
  p.x=x;p.y=y;return false
}
function applyPicks(){
  const a=designOf();
  for(const id of looks[a.look].pick){
    const k=byId[id].type;
    setSKU(k,id);tidyFit(k)
  }
}
function visibility(k){
  const hide=!items[k].hidden;
  if(hide){
    if(designOf().chosen[k]!==undefined)setSKU(k,null);
    if(k==='pc'){setSKU('lamp',null);setSKU('plant',null)}
    items[k].hidden=true;
  }else{delete items[k].hidden;tidyFit(k)}
}
function siteLink(p){return '<a class="storeLink" target="_blank" rel="noopener noreferrer" href="'+safeText(p.url)+'">'+(p.template===undefined?'IKEA India':'Open product')+' ↗</a>'}
const sizeText=p=>((p.type==='lamp'||p.type==='plant')&&p.w===p.d?'Ø '+p.w+' × '+p.h:p.w+' × '+p.d+(p.h?' × '+p.h:''))+' cm';
function photo(id,alt=''){return thumbs[id]?'<img alt="'+alt+'" src="'+thumbs[id]+'">':''}
function furnitureColor(k,style){
 return style.tints[k]||byId[style.chosen[k]]?.tone||style.colors[k==='sofa'?2:k==='a'||k==='b'?4:1]
}
function colour(key,value,text){
 return '<label class="chip"><input type="color" data-paint="'+key+'" value="'+value+'" aria-label="'+text+' colour"><span>'+text+'</span></label>'
}
function styleContent(s,look){
 const ideas=looks.map((o,j)=>'<button class="mood" data-mood="'+j+'" aria-pressed="'+(s.look===j)+'">'+photo('s'+j)+'<span>'+o.name+'</span></button>').join('');
 return '<div class="sectionhead"><h2>Design direction</h2><small>0'+(s.look+1)+' / 05</small></div><div class="moods">'+ideas+'</div>'+
   (model.fromVideo?'<button class="videoPalette" id="restorePalette">Colours from video '+model.videoColors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</button>':'')+
   '<div class="lede">'+look.story+'</div><div class="swatchRow">'+s.colors.map((c,j)=>colour(j,c,colorLabels[j])).join('')+'</div>'+
   '<div class="lightbar">'+['day','golden','night'].map((name,i)=>'<button data-light="'+name+'" aria-pressed="'+(s.light===name)+'">'+['Daylight','Sunset','Night'][i]+'</button>').join('')+'</div>'+
   '<button class="collection primary" id="bundle">Try '+look.pick.length+' matching pieces <span>'+rupees(look.pick.reduce((t,id)=>t+byId[id].price,0))+'</span></button>'+
   '<div class="collectionLinks">'+look.pick.map(n=>'<button title="'+byId[n].name+' · '+rupees(byId[n].price)+'" data-browse="'+byId[n].type+'">'+photo(n,byId[n].name)+'</button>').join('')+'</div>'+
   '<div class="cites">Inspired by <a target="_blank" rel="noopener noreferrer" href="'+look.link+'">'+look.ref+' ↗</a>'+(look.social?' · <a target="_blank" rel="noopener noreferrer" href="'+look.social+'">@studio.momo ↗</a>':'')+'</div>'+
   '<p class="caption">Colours preview a custom finish. Matching pieces replace only their category in this layout.</p>'
}
function listing(k,p,chosen=false,inList=false){
 const item=items[k],trial=clone(items);
 if(item){setSKU(k,p.id,clone(designOf()),trial);tidyFit(k,trial)}
 const problem=item&&collisions(trial).bad.has(k);
 return '<div class="listing '+(chosen?'using':'')+'">'+productPhoto(p)+'<div><small>'+kinds[k]+'</small><div class="sku"><b>'+safeText(p.name)+'</b><strong>'+rupees(p.price)+'</strong></div><span>'+p.finish+'</span><small>'+sizeText(p)+(problem?' · Check fit':'')+(chosen&&designOf().tints[k]?' · Custom preview':'')+'</small><div class="buy">'+
   (inList?'<button data-browse="'+k+'">Swap</button><button data-remove="'+k+'">Remove</button>':'<button data-product="'+p.id+'" '+(chosen?'disabled':'')+'>'+(chosen?'In room':'Try in room')+'</button>')+siteLink(p)+(p.template!==undefined&&!model.designs.some(s=>Object.values(s.chosen).includes(p.id))?'<button data-forget="'+p.id+'">Forget</button>':'')+'</div></div></div>'
}
const priceNote='<p class="caption">IKEA India reference prices · December 2026. Added items use your price and link. Check price, delivery, stock and finish at the store. Models are illustrative. Paint, styling, electronics, bedding and items you own are excluded.</p>';
function shopContent(s){
 const sku=byId[s.chosen[slot]],k=slot==='b'?'a':slot;
 const range=Object.values(byId).filter(p=>p.type===k&&(!maxPrice||p.price<=maxPrice)).sort((a,b)=>a[sortBy]-b[sortBy]);
 let controls='<div class="shopFilters"><select aria-label="Product category" id="category">'+Object.keys(kinds).map(k=>'<option value="'+k+'" '+(slot===k?'selected':'')+'>'+kinds[k]+'</option>').join('')+'</select><select aria-label="Sort items" id="sortOrder">'+['price','w','d'].map((o,j)=>'<option value="'+o+'" '+(sortBy===o?'selected':'')+'>'+['By price','By width','By depth'][j]+'</option>').join('')+'</select></div>';
 let opts='<div class="row apart previewOptions">'+(items[slot]||sku?colour('item',furnitureColor(slot,s),'Tint'):'')+
 (s.tints[slot]?'<button id="retail">Reset tint</button>':'')+
 (sku?'<button data-remove="'+slot+'">Remove swap</button>':'')+
 (items[slot]?'<button id="togglePiece">'+(items[slot].hidden?'Show item':'Hide item')+'</button>':'')+'</div>';
 return '<div class="sectionhead"><h2>Furniture</h2><div class="row"><button id="newProduct">+ Add</button><button id="compare">Compare</button></div></div>'+controls+
 (items.pc.hidden&&['plant','lamp'].includes(slot)?'<p class="caption">Trying this accessory also shows the existing desk at ₹0.</p>':'')+
 '<div class="row apart"><small>'+(sku?safeText(sku.name):(items[slot]&&!items[slot].hidden?'Existing piece':'No piece selected'))+'</small><label>Limit ₹ <input type="number" min="0" placeholder="Any" value="'+(maxPrice||'')+'" id="maxPrice"></label></div>'+opts+
 (s.tints[slot]?'<p class="caption">Custom colour preview only. The retailer link opens the original finish.</p>':'')+
 (range.length?range.map(p=>listing(slot,p,sku?.id===p.id)).join(''):'<p>No matches at this price. <button id="clearPrice">Show all</button></p>')+priceNote
}
function listContent(s){
 const selected=chosenProducts(s);
 const total=subtotal(s),over=model.budget?total-model.budget:0;
 return '<div class="sectionhead"><h2>Shopping list</h2><strong>'+rupees(total)+'</strong></div><div class="row apart"><label>Budget ₹ <input type="number" min="0" placeholder="Optional" value="'+(model.budget||'')+'" id="budget"></label>'+(model.budget?'<strong class="'+(over>0?'warn':'')+'">'+rupees(Math.abs(over))+(over>0?' over':' left')+'</strong>':'')+'</div><div class="costGrid">'+model.designs.slice(0,3).map((s,i)=>'<button data-tab="'+i+'" aria-pressed="'+(i===active)+'">'+ideas[i].tab+'<b>'+rupees(subtotal(s))+'</b></button>').join('')+'</div>'+
 (selected.length?'<div class="row apart"><button id="downloadList">Save list</button><button id="clearList">Remove all swaps</button></div>'+selected.map(([k,id])=>listing(k,byId[id],true,true)).join(''):'<p>All existing pieces. <button data-browse="sofa">Browse furniture</button></p>')+priceNote
}
function sidebar(){
 const s=designOf(),look=looks[s.look];
 $('#details').hidden=tab!=='notes';$('#studio').hidden=tab==='notes';
 $('#studio').innerHTML=tab==='style'?styleContent(s,look):tab==='shop'?shopContent(s):tab==='list'?listContent(s):'';
 all('[data-studio]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.studio===tab));
 $('#basket').textContent=rupees(subtotal(s));
 $('#reverse').disabled=!historyLog.length;
 $('#modeText').textContent=look.name+(model.fromVideo&&JSON.stringify(s.colors)===JSON.stringify(model.videoColors)?' · Your palette':'');
 $('#undoPhoto').hidden=!model.fromVideo;
 if(webglError)$('#modeText').textContent='Basic preview · WebGL unavailable'
}
function compareProducts(){
 const list=Object.values(byId).filter(p=>p.type===(slot==='b'?'a':slot)).sort((a,b)=>a.price-b.price);
 $('#compareTitle').textContent='Compare · '+kinds[slot];
 $('#compareBody').innerHTML='<p>All options in this category. Width × depth × height in cm, or diameter and height for round accessories. Each total replaces the current choice.</p><div class="compareRows">'+list.map(p=>{
  const total=subtotal()- (byId[designOf().chosen[slot]]?.price||0)+p.price;
  return '<article>'+productPhoto(p)+'<b>'+safeText(p.name)+'</b><small>'+p.finish+'</small><strong>'+rupees(p.price)+'</strong><span>'+sizeText(p)+'</span><small>New total '+rupees(total)+'</small><button data-product="'+p.id+'">Try in room</button>'+siteLink(p)+'</article>'
 }).join('')+'</div>'+priceNote;
 $('#comparison').showModal()
}
function writeList(){
 const lines=chosenProducts().map(([k,id])=>{
  const p=byId[id];return [kinds[k]+' · '+p.name,p.finish+' · '+sizeText(p)+' · '+rupees(p.price),p.url].join('\n')
 });
 offer(new Blob([['Archie · '+ideas[active].tab,looks[designOf().look].name+' · '+rupees(subtotal()),...lines,'Reference prices. Verify finish, shipping and availability with the seller.'].join('\n\n')],{type:'text/plain'}),'Archie shopping list.txt')
}
