// Rebuild the catalogue illustrations from Archie's own meshes.
const withBrowser = require('./browser.cjs');
const fs = require('node:fs');
withBrowser(async page=>{
 const data=await page.evaluate(()=>{
  if(!gpu || webglError)throw Error('Thumbnail generation requires WebGL.');
  const out={},originalModel=clone(model);
  function resize(c,w,h){
    const tmp=document.createElement('canvas');
    tmp.width=w;tmp.height=h;
    const ctx=tmp.getContext('2d');
    ctx.imageSmoothingQuality='high';ctx.drawImage(c,0,0,w,h);
    return tmp.toDataURL('image/jpeg',.89);
  }
  for(let i=0;i<looks.length;i++){
    model=clone(originalModel);sync();
    selectLook(i);applyPicks();
    const c=document.createElement('canvas');c.width=720;c.height=432;
    draw3(c,items,'door');
    out['s'+i]=resize(c,260,156);
  }
  for(const p of products){
    const api=modeling(),s=makeStyle(0),k=p.type;
    s.chosen[k]=p.id;
    if(k==='rug'){
      api.group(0,0);
      api.block(0,0,0,p.w,1,p.d,p.tone,0,'jute');
      for(const side of [-1,1])for(let i=0;i<3;i++)api.block(side*(p.w/2-5-i*2),.65,0,1,.25,p.d-1,'#51493b');
    }else if(k==='lamp'||k==='plant'){
      furnish(api,'pc',{x:-60,y:-30,w:120,d:60,q:0},s,r);
      api.scene.remove(api.scene.children[0]);
    }else furnish(api,k,{x:-p.w/2,y:-p.d/2,w:p.w,d:p.d,q:0},s,r);
    const camera=new T.OrthographicCamera(-1,1,1,-1,1,2500);
    camera.position.set(420,k==='rug'?870:315,900);
    camera.lookAt(0,0,0);camera.updateMatrixWorld();
    api.scene.updateMatrixWorld();
    const bounds=new T.Box3();
    api.scene.traverse(m=>{
      if(!m.isMesh)return;
      if(m.material.transparent){m.visible=false;return}
      const pos=m.geometry.attributes.position;
      for(let i=0;i<pos.count;i++){
        bounds.expandByPoint(new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld).applyMatrix4(camera.matrixWorldInverse));
      }
    });
    const size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3()),w=.59*Math.max(size.x,4/3*size.y);
    Object.assign(camera,{left:mid.x-w,right:mid.x+w,top:mid.y+w*.75,bottom:mid.y-w*.75});
    camera.updateProjectionMatrix();
    const light=new T.DirectionalLight(0xfff6e5,2.15);
    light.position.set(-110,220,130);
    api.scene.add(light,new T.HemisphereLight(0xfffdf7,0xe2d9cc,1.95));
    api.scene.background=new T.Color('#f4f2ec');
    gpu.setSize(400,300,false);gpu.render(api.scene,camera);
    out[p.id]=resize(gpu.domElement,200,150);
    api.mats.forEach(m=>m.dispose());
  }
  if(webglError)throw Error('Unable to render all previews.');
  return out;
 });
 fs.writeFileSync('src/thumbs.js','const thumbs='+JSON.stringify(data,null,1)+';\n');
 console.log('Rendered',Object.keys(data).length,'illustrations.');
});
