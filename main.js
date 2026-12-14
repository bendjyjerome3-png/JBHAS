// Mete fonksyon sa yo nan <script> pou logo JBHAS sou videyo, download ak ekran fen videyo
function drawWatermarkOnCanvas(ctx,w,h,userHandle){
  const pad=Math.max(14,Math.round(w*0.03));
  const fs=Math.max(18,Math.round(w*0.052));
  ctx.save();
  ctx.font=`800 ${fs}px system-ui,-apple-system,Segoe UI,Roboto,sans-serif`;
  const tag='JBHAS';
  const sub=userHandle||'';
  const tw=ctx.measureText(tag).width;
  const boxW=tw+pad*1.6,boxH=fs*1.45,x=w-boxW-pad,y=pad;
  ctx.fillStyle='rgba(10,6,24,0.65)';
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(x,y,boxW,boxH,10);else ctx.rect(x,y,boxW,boxH);
  ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.textBaseline='middle';
  ctx.fillText('JB',x+pad*0.8,y+boxH/2+1);
  const jbW=ctx.measureText('JB').width;
  ctx.fillStyle='#ff5c7a';
  ctx.fillText('HAS',x+pad*0.8+jbW,y+boxH/2+1);
  if(sub){
    const sfs=Math.max(12,Math.round(fs*0.52));
    ctx.font=`700 ${sfs}px system-ui,-apple-system,Segoe UI,Roboto,sans-serif`;
    ctx.fillStyle='rgba(255,255,255,0.88)';
    ctx.fillText(sub,Math.max(pad,w-ctx.measureText(sub).width-pad),y+boxH+sfs*0.9);
  }
  ctx.restore();
}

async function burnLogoIntoVideo(srcUrl,userHandle){
  if(!window.MediaRecorder)return srcUrl;
  return new Promise(resolve=>{
    const vid=document.createElement('video');
    vid.src=srcUrl;vid.muted=true;vid.playsInline=true;vid.crossOrigin='anonymous';
    vid.onloadedmetadata=()=>{
      const w=vid.videoWidth||720,h=vid.videoHeight||1280;
      const cv=document.createElement('canvas');cv.width=w;cv.height=h;
      const ctx=cv.getContext('2d');
      const stream=cv.captureStream(30);
      try{vid.captureStream?.().getAudioTracks().forEach(t=>stream.addTrack(t))}catch{}
      const mt=['video/webm;codecs=vp9,opus','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m))||'';
      const chunks=[];
      let rec;
      try{rec=new MediaRecorder(stream,mt?{mimeType:mt}:undefined)}catch{return resolve(srcUrl)}
      rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
      let rafId=0;
      const finish=()=>{cancelAnimationFrame(rafId);if(rec.state!=='inactive'){try{rec.stop()}catch{}}};
      rec.onstop=()=>{
        cancelAnimationFrame(rafId);
        if(!chunks.length)return resolve(srcUrl);
        resolve(URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||'video/webm'})));
      };
      const step=()=>{
        if(vid.paused||vid.ended)return;
        ctx.drawImage(vid,0,0,w,h);
        drawWatermarkOnCanvas(ctx,w,h,userHandle);
        rafId=requestAnimationFrame(step);
      };
      rec.start(200);
      vid.onended=()=>finish();
      vid.play().then(()=>step()).catch(()=>{finish();resolve(srcUrl)});
      setTimeout(()=>{if(rec.state==='recording')finish()},Math.min(65000,((vid.duration||15)*1000)+1200));
    };
    vid.onerror=()=>resolve(srcUrl);
  });
}

async function downloadBurnedVideo(id){
  const p=find(id);
  if(!p||!p.src)return toast('Pa gen fichye videyo pou telechaje');
  toast('Ap prepare videyo ak logo JBHAS…');
  const outUrl=await burnLogoIntoVideo(p.src,p.user);
  const a=document.createElement('a');
  a.href=outUrl;
  a.download=`JBHAS_${(p.user||'video').replace(/[^\w]/g,'')}_${id}.webm`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>{if(outUrl!==p.src)URL.revokeObjectURL(outUrl)},4000);
  toast('Videyo ak logo JBHAS telechaje! ✅');
}
