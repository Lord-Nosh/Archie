function summary(i){
 const s=model.sets[i],warn=collisions(s).msg;
 return warn.length?'Check this layout. '+warn.slice(0,2).join(' '):'Edited layout. Check the door, storage access and the view from your usual seats before moving furniture.';
}
function reportHTML(){
 let c=document.createElement('canvas'),out='';
 const image=(i,v,ratio=1.75)=>{
 if(!viewAvailable(v,model.sets[i]))v='room';
 c.width=1460;c.height=Math.round(1460/ratio);draw3(c,model.sets[i],v);
 return '<img alt="'+ideas[i].tab+' · '+v+' view" src="'+c.toDataURL('image/jpeg',.96)+'">'
 };
 let count=0;
 const plan=(i,big=false)=>{let n='svg'+count+++'-';return drawing(model.sets[i],i!==3,'',false,big).replaceAll('id="','id="'+n).replaceAll('url(#','url(#'+n)};
 const top=(label,title,side)=>'<header class="flex"><div><div class="cap">'+label+'</div><h1>'+title+'</h1></div>'+side+'</header>';
 const legend='<div class="flex legend"><span>Bed to TV</span><span>Sofa to TV</span></div>';
 const foot=(n,t)=>'<footer class="flex"><div>'+t+'</div><div class="index">Archie &nbsp; / &nbsp; 0'+n+' &nbsp; of &nbsp; 05</div></footer>';
 const pitches=ideas.map((a,i)=>modified(i)?summary(i):a.summary),checks=ideas.map((a,i)=>modified(i)?summary(i):a.check);
 const sofaNotes=model.sets.map(s=>s.tv.hidden||s.sofa.hidden?'Illustrative view':'Modeled view toward the TV');
 out+='<section class="page">'+top('Archie &nbsp; / &nbsp; Layout comparison','Three ways to arrange your room',legend)+'<div class="columns">';
 for(let i=0;i<3;i++){
 let s=stats(model.sets[i]);
 out+='<article><h2><span class="num">0'+(i+1)+'</span>'+ideas[i].tab+'</h2>'+plan(i,true)+'<div class="caption">'+(s.bed==='–'?'Illustrative view':'From bed · '+s.bed+' m to TV · '+s.angle+'° turn')+'</div>'+image(i,'bed',1.88)+'<p class="pitch">'+looks[model.designs[i].look].name+' · '+rupees(subtotal(model.designs[i]))+' · '+pitches[i]+'</p></article>'
 }
 out+='</div>'+foot(1,'Modeled room '+r.w+' × '+r.d+' cm &nbsp; · &nbsp; Verify the dimensions before moving furniture.')+'</section>';
 for(let i=0;i<3;i++){
 let a=ideas[i],s=stats(model.sets[i]);
 out+='<section class="page">'+top('Option 0'+(i+1)+' &nbsp; / &nbsp; '+a.tab,model.fromVideo?a.tab:a.title,legend)+'<div class="detail"><div class="left">'+plan(i)+'<div class="kicker">'+(model.fromVideo?'Offsets in this draft':modified(i)?'Original placement notes':'Placement')+'</div><ol>'+(model.fromVideo?placementText(model.sets[i]).slice(0,3):a.moves).map(t=>'<li>'+t+'</li>').join('')+'</ol></div><div class="side"><div class="kicker">Room cutaway</div><div class="isobox">'+image(i,'room',1.62).replace('<img','<img class="iso"')+'</div><div class="pair"><div><div class="cap">'+(s.bed==='–'?'Preview':'From bed · '+s.bed+' m')+'</div>'+image(i,'bed',1.68)+'<p class="small">'+(s.angle==='–'?'':s.angle<1?'Straight ahead':s.angle+'° from straight ahead')+'</p></div><div><div class="cap">'+(s.sofa==='–'?'Preview':'From sofa · '+s.sofa+' m')+'</div>'+image(i,'sofa',1.68)+'<p class="small">'+sofaNotes[i]+'</p></div></div><div class="focus"><b>Before moving furniture</b>'+checks[i]+'</div></div></div>'+foot(i+2,looks[model.designs[i].look].name+' · '+rupees(subtotal(model.designs[i]))+' · Illustrative views. Check all sizes and finishes.')+'</section>'
 }
 out+='<section class="page">'+top('Reference &nbsp; / &nbsp; Starting arrangement','Room and furniture','<div class="righttop small">Model dimensions in centimetres</div>')+'<div class="inven"><div>'+plan(3)+'<div class="kicker">Room orientation</div><p>'+(modified(3)?summary(3):ideas[3].summary)+'</p><p>'+(modified(3)?'Check the current positions against your measurements.':ideas[3].check)+'</p></div><div><div class="kicker">Furniture list</div><table><thead><tr><th>Piece</th><th>Width × depth</th></tr></thead><tbody>'+keys.filter(k=>!model.sets[3][k].hidden).map(k=>'<tr><td>'+label(k)+'</td><td>'+model.sets[3][k].w+' × '+model.sets[3][k].d+'</td></tr>').join('')+'</tbody></table><h3>Check the fit</h3><p>Measure the walls, door swing and outer edges of the furniture. Check walking paths with the chair pulled out and cupboard doors open.</p><div class="focus"><b>Interactive planner</b>Enter sizes under Measurements. Drag or rotate furniture, then compare the views. Export your offline planner to keep edits.</div></div></div>'+foot(5,'Modeled room '+r.w+' × '+r.d+' cm &nbsp; · &nbsp; Door width '+r.door+' cm')+'</section>';
 return out;
}
