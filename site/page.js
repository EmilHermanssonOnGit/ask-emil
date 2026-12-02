// Behaviour of the page: copy with fallbacks, the film that grows out of its card, keyboard and reduced motion.
(function(){
 const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const fit=()=>root.style.setProperty('--k',root.clientWidth/1600);fit();addEventListener('resize',fit);
 const phone=()=>matchMedia('(max-width:900px)').matches;

 // ---- copy ----
 const say=$('#say'),PROMPT=$('.slab').textContent.trim(),FALLBACK=$('.fb').textContent.trim(),ASSETS=document.body.dataset.assets||'../out/';
 async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){}
  try{const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();
   const ok=document.execCommand('copy');document.body.removeChild(t);return ok}catch(e){return false}}
 $$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  const what=b.dataset.copy,ok=await copyText(what==='prompt'?PROMPT:FALLBACK);
  if(what==='prompt'){
   if(ok){document.body.classList.add('done');$$('[data-copy=prompt]').forEach(x=>x.textContent='Copied');say.textContent='Copied. Now paste it into your AI.'}
   else{const r=document.createRange();r.selectNodeContents($('.slab'));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Press Ctrl+C or Cmd+C';say.textContent='The prompt is selected. Copy it with the keyboard.'}
  }else{b.textContent=ok?'Copied':'Select the address and copy it';say.textContent=ok?'The address is copied.':''}
 }));

 // ---- the film ----
 const card=$('.card'),hero=$('.hero'),player=document.createElement('div');player.id='player';
 player.innerHTML='<video playsinline muted preload="none" poster="'+ASSETS+'poster.jpg"><source src="'+ASSETS+'film.webm" type="video/webm"><source src="'+ASSETS+'film.mp4" type="video/mp4"></video>'+
  '<div id="pctl"><button id="pp">Pause</button><button id="px">Close</button></div>';
 const video=player.querySelector('video'),pp=player.querySelector('#pp');let uiT;
 const ui=()=>{player.classList.add('ui');clearTimeout(uiT);uiT=setTimeout(()=>player.classList.remove('ui'),1800)};
 function open(){
  if(phone()){card.after(player);video.controls=true}else{hero.appendChild(player);video.controls=false;scrollTo({top:0})}
  document.body.classList.add('playing');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{player.classList.add('in');
   setTimeout(()=>{video.currentTime=0;video.play().catch(()=>{});pp.textContent='Pause'},phone()?0:520)}));
  say.textContent='The film is playing. Space pauses it, Escape closes it.'}
 function close(){video.pause();player.classList.remove('in','ui');document.body.classList.remove('playing');card.focus({preventScroll:true});say.textContent='The film is closed.'}
 const toggle=()=>{if(video.paused){video.play();pp.textContent='Pause'}else{video.pause();pp.textContent='Play'}ui()};
 card.addEventListener('click',open);video.addEventListener('ended',close);
 pp.addEventListener('click',toggle);player.querySelector('#px').addEventListener('click',close);
 player.addEventListener('pointermove',ui);video.addEventListener('click',()=>{if(!phone())toggle()});
 addEventListener('keydown',e=>{if(!player.classList.contains('in'))return;
  if(e.key==='Escape')close();else if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}});
})();
