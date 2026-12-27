// Analysis runs locally. This URL is constant and contains no clip metadata.
const modelURL='https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite';
let detectorJob;
async function loadDetector(){
 const root=location.protocol==='file:'?'https://lord-nosh.github.io/Archie/vendor/':new URL('./vendor/',location.href).href;
 const {ObjectDetector}=await import(root+'vision_bundle.mjs');
 const bytes=await fetch(modelURL,{credentials:'omit',referrerPolicy:'no-referrer'});
 if(!bytes.ok)throw Error('Model unavailable');
 return ObjectDetector.createFromOptions({
   wasmLoaderPath:root+'vision_wasm_internal.js',wasmBinaryPath:root+'vision_wasm_internal.wasm'
 },{
   baseOptions:{modelAssetBuffer:new Uint8Array(await bytes.arrayBuffer()),delegate:'CPU'},
   runningMode:'IMAGE',scoreThreshold:.27,maxResults:16
 })
}
function scanPalette(buckets){
 const groups=[...buckets.values()].sort((a,b)=>b.n-a.n).map(({rgb,n})=>{
   const c=rgb.map(channel=>channel/n);
   return {c,n,brightness:c[0]*.299+c[1]*.587+c[2]*.114,sat:Math.max(...c)-Math.min(...c)}
 });
 const light=groups.find(v=>v.brightness>145)||groups[0];
 const accent=groups.slice(0,60).filter(g=>g.brightness>40&&g.brightness<212).sort((a,b)=>(b.sat+1)*Math.sqrt(b.n)-(a.sat+1)*Math.sqrt(a.n))[0]||groups.at(-1);
 const mid=groups.find(v=>v.brightness>70&&v.brightness<150)||groups[Math.floor(groups.length*.5)];
 if(!light)return [...looks[0].colors];
 const tint=(group,white=0)=>'#'+group.c.map(c=>Math.round(c*(1-white)+white*255).toString(16).padStart(2,'0')).join('');
 return [tint(light,.32),tint(mid),tint(mid,.32),tint(accent),tint(light,.1),tint(accent,.38)]
}
function scanFrame(ctx,width,height,buckets){
 const data=ctx.getImageData(0,0,width,height).data;
 for(let i=0;i<data.length;i+=4*37){
   const r=data[i],g=data[i+1],b=data[i+2];
   if(Math.max(r,g,b)<28||Math.min(r,g,b)>238)continue;
   const key=(r>>5)*64+(g>>5)*8+(b>>5);
   const v=buckets.get(key)||{n:0,rgb:[0,0,0]};
   v.n++;v.rgb[0]+=r;v.rgb[1]+=g;v.rgb[2]+=b;
   buckets.set(key,v);
 }
}
async function analyseWalk(file,status){
 const url=URL.createObjectURL(file),v=document.createElement('video'),buckets=new Map(),hits=new Map();
 v.muted=true;v.playsInline=true;v.preload='auto';
 try{
   const ready=waitForMedia(v,'loadeddata');v.src=url;await ready;
   if(!isFinite(v.duration)||v.duration<=0||!v.videoWidth)throw Error('No video');
   status.textContent='Loading on-device furniture recognition…';
   detectorJob??=loadDetector().catch(()=>{detectorJob=null;return null});
   let timer;
   let detector=await Promise.race([detectorJob,new Promise(resolve=>timer=setTimeout(()=>resolve(null),30000))]);
   clearTimeout(timer);
   const frame=document.createElement('canvas'),ctx=frame.getContext('2d',{willReadFrequently:true});
   const scale=Math.min(1,640/Math.max(v.videoWidth,v.videoHeight));
   frame.width=Math.round(v.videoWidth*scale);frame.height=Math.round(v.videoHeight*scale);
   for(let i=0;i<16;i++){
     status.textContent='Reading your room · '+(i+1)+' of 16';
     const seek=waitForMedia(v,'seeked');
     v.currentTime=v.duration*(.015+i*.97/15);await seek;
     ctx.drawImage(v,0,0,frame.width,frame.height);
     scanFrame(ctx,frame.width,frame.height,buckets);
     if(!detector)continue;
     try{
       const count={};
       for(const obj of detector.detect(frame).detections){
         const {categoryName:name,score}=obj.categories[0];
         if(obj.boundingBox.width*obj.boundingBox.height<frame.width*frame.height*.008)continue;
         const prev=hits.get(name)||{score:0,count:0,frames:0};
         count[name]=(count[name]||0)+1;
         hits.set(name,{score:Math.max(score,prev.score),count:Math.max(prev.count,count[name]),frames:prev.frames+(count[name]===1?1:0)})
       }
     }catch{detector=null}
   }
   const seen=(...names)=>names.some(n=>hits.has(n)&&(hits.get(n).score>.36||hits.get(n).frames>=2));
   const pc=seen('keyboard','laptop','mouse'),chairs=seen('chair')?hits.get('chair').count:0;
   const detected={bed:seen('bed'),tv:seen('tv'),sofa:seen('couch','sofa'),pc,roll:pc&&chairs>0,
    a:chairs>(pc?1:0),b:chairs>(pc?2:1),table:seen('dining table')};
   return {detected,colors:scanPalette(buckets),available:!!detector}
 }finally{v.removeAttribute('src');v.load();URL.revokeObjectURL(url)}
}
function reviewScan(result){
 const {detected,colors,available}=result;
 const probable=keys.filter(k=>detected[k]);
 $('#scanStatus').textContent=!available?'Recognition unavailable. Colours sampled locally. Check your inventory below.':
   probable.length?'Likely matches · '+probable.map(label).join(', '):'No confident matches. Select your furniture below.';
 const form=$('#review');
 form.innerHTML='<h3>Review your furniture</h3><p>Correct missed items or extra chairs. A monitor can look like a TV. Storage may need to be added manually.</p><div class="inventory">'+keys.map(k=>'<label><input type="checkbox" name="'+k+'" '+(probable.length?detected[k]?'checked':'':['bed','sofa','pc','tv','roll'].includes(k)?'checked':'')+'> '+label(k)+'</label>').join('')+'</div>'+
 '<h3>Room size in cm</h3><div class="roomSize"><label>Width <input type="number" name="w" required min="250" max="900" value="'+Math.round(r.w)+'"></label><label>Depth <input type="number" name="d" required min="220" max="850" value="'+Math.round(r.d)+'"></label></div>'+
 '<p>These starting sizes, door, windows and furniture positions are estimates based on a rectangular template. Measure before buying. Change details later in Measurements.</p>'+
 '<div class="row"><span>Colours from video</span>'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</div><p id="reviewError" role="alert"></p><button class="primary" type="submit">Create 3 layouts</button> <small>Replaces your draft · Undo available</small>';
 form.hidden=false;
 form.onsubmit=e=>{
   e.preventDefault();
   const data=new FormData(form),included=keys.filter(k=>data.has(k));
   if(!included.length){$('#reviewError').textContent='Choose at least one piece.';return}
   draftRoom(+data.get('w'),+data.get('d'),included,colors);
   $('#wizard').close();clearReview()
 };
}
function clearReview(){
 const f=$('#review');f.hidden=true;f.replaceChildren();f.onsubmit=null;
 $('#scanStatus').textContent=''
}
$('#walk').onchange=async event=>{
 const input=event.target,file=input.files[0];if(!file)return;
 clearReview();input.disabled=true;
 const status=$('#scanStatus');
 status.textContent='Opening your video locally…';
 try{reviewScan(await analyseWalk(file,status))}
 catch{status.textContent='Unable to read this video. Try an MP4 recorded in H.264, or use the photo sheet and Codex prompt below.'}
 finally{input.value='';input.disabled=false}
};
