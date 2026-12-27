// A private product always reuses a known mesh. A link is opened only on request.
const customForm=$('#customForm');
function shapeDefaults(){
 const p=byId[$('#template').value],fields=customForm.elements;
 for(const key of ['w','d','h']){
   const f=fields[key];
   f.min=key==='h'&&p.type==='rug'?0:Math.ceil(p[key]*.65);
   f.max=key==='h'&&p.type==='rug'?0:Math.min(450,Math.ceil(p[key]*1.8));
   f.value=p[key];f.readOnly=key==='h'&&!p.h
 }
 fields.tone.value=p.tone;
}
function addCustom(){
 customForm.reset();
 const k=slot==='b'?'a':slot;
 $('#customTitle').textContent='Add · '+kinds[slot];
 $('#template').replaceChildren(...products.filter(p=>p.type===k).map(p=>new Option(p.name+' · '+p.finish,p.id)));
 $('#template').onchange=shapeDefaults;
 $('#customAlert').textContent='';
 shapeDefaults();$('#custom').showModal()
}
customForm.onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(customForm),src=byId[data.get('shape')];
 const name=data.get('title').trim(),error=$('#customAlert');
 let page;
 try{page=new URL(data.get('link'))}catch{}
 if(!page||page.protocol!=='https:'||page.username||page.password){
   error.textContent='Enter a public HTTPS product link.';return
 }
 if(!name){error.textContent='Enter a product name.';return}
 const p={...src,id:Math.max(999,...Object.values(byId).map(p=>p.id))+1,name,
    finish:'Your item · '+src.name+' shape',url:page.href,price:+data.get('price'),tone:data.get('tone'),
    w:+data.get('w'),d:+data.get('d'),h:+data.get('h'),template:src.id};
 $('#custom').close();maxPrice=0;
 change(()=>{
   (model.custom??=[]).push(p);syncProducts();setSKU(slot,p.id);tidyFit(slot);
 });
 notice(collisions().msg[0]||name+' added to your project.')
};
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.id==='newProduct')addCustom();
 if(b.dataset.forget){
   const id=+b.dataset.forget;
   if(model.designs.some(s=>Object.values(s.chosen).includes(id)))return;
   change(()=>{model.custom=model.custom.filter(p=>p.id!==id);syncProducts()})
 }
});
