async function comparison() {
  const canvas = document.createElement("canvas");
  canvas.width = 2400;
  canvas.height = 1536;
  const g = canvas.getContext("2d");
  g.fillStyle = "#faf8f2";
  g.fillRect(0,0,canvas.width,canvas.height);
  const text = (value,x,y,font,color="#233930") => {
    g.fillStyle=color;
    g.font=font;
    g.fillText(value,x,y);
  };
  text("ARCHIE     /     ROOM PLANNER",64,73,"bold 25px sans-serif","#9d4925");
  text("Three ways to arrange your room",60,164,"72px Georgia, serif");
  text(r.w+" × "+r.d+" cm    ·    Modeled dimensions",1750,158,"29px sans-serif");
  g.fillStyle="#c7cdc0";
  g.fillRect(64,209,2272,2);
  for (let i=0;i<3;i++){
    const x=64+i*768, set=model.sets[i], s=stats(set), w=736;
    text("0"+(i+1),x,295,"30px sans-serif","#a44922");
    text(ideas[i].tab,x+64,297,"52px Georgia, serif");
    const svg=drawing(set,true,"",false,true).replace("<svg ",'<svg width="'+((r.w+80)*4)+'" height="'+((r.d+82)*4)+'" ');
    const image = new Image();
    image.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
    await image.decode();
    const ratio=Math.min(w/image.width,637/image.height);
    g.drawImage(image,x+(w-image.width*ratio)/2,332+(637-image.height*ratio)/2,image.width*ratio,image.height*ratio);
    text(set.bed.hidden||set.tv.hidden?"Room overview":"View from bed    ·    "+s.bed+" m to TV    ·    "+s.angle+"° turn",x,1020,"bold 25px sans-serif","#165f56");
    const c=document.createElement("canvas");
    c.width=1472;
    c.height=800;
    draw3(c,set,set.bed.hidden||set.tv.hidden?"room":"bed");
    g.drawImage(c,x,1048,w,400);
    const warning=collisions(set).msg[0];
    const caption=warning||(looks[model.designs[i].look].name+"    ·    "+rupees(subtotal(model.designs[i]))+(s.sofa==="–"?"":"    ·    Sofa to TV    "+s.sofa+" m"));
    text(caption,x,1500,"25px sans-serif",warning?"#a43d20":"#40564d");
  }
  return canvas;
}

async function printable() {
  const frame = $("#report");
  const loaded = new Promise(resolve=>frame.onload=resolve);
  frame.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Archie room layouts</title><style>'+printStyle+'</style></head><body>'+reportHTML()+'</body></html>';
  await loaded;
  const doc = frame.contentDocument;
  await Promise.all(Array.from(doc.images, image => image.decode()));
  await doc.fonts.ready;
  return frame.contentWindow;
}
async function exporting(action) {
  const progress=$("#exportProgress");
  progress.textContent="Drawing your layouts…";
  const buttons=all("#exports button.choice");
  for(const b of buttons) b.disabled=true;
  try {
    await new Promise(resolve=>setTimeout(resolve,40));
    await action();
    progress.textContent="";
  } catch (error) {
    progress.textContent="The export could not be created. Try saving the offline planner or use another browser.";
    console.error(error);
  } finally {
    for(const b of buttons) b.disabled=false;
  }
}
$("#getHTML").onclick=()=>{ $("#exports").close();saveFile() };
$("#getPNG").onclick=()=>exporting(async()=>{
  const image=await comparison();
  const blob=await new Promise(resolve=>image.toBlob(resolve,"image/png"));
  offer(blob,"Archie layouts.png");
});
$("#getPDF").onclick=()=>exporting(async()=>{
  const printableWindow=await printable();
  $("#exports").close();
  printableWindow.print();
});
