// Behaviour of the page: copy with fallbacks, the help box, and the looping demo.
(function(){
 const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const fit=()=>root.style.setProperty('--k',root.clientWidth/1600);fit();addEventListener('resize',fit);
 const say=$('#say'),PROMPT=document.body.dataset.prompt,FALLBACK=$('.fb').textContent.trim();

 // ---- copy ----
 async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){}
  try{const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();
   const ok=document.execCommand('copy');document.body.removeChild(t);return ok}catch(e){return false}}
 $$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  const what=b.dataset.copy,ok=await copyText(what==='prompt'?PROMPT:FALLBACK);
  if(what==='prompt'){
   if(ok){document.body.classList.add('done');$$('[data-copy=prompt]').forEach(x=>x.textContent='Copied');say.textContent='Copied. Now open your AI and paste.'}
   else{ // no clipboard: show the prompt so it can be copied by hand
    let box=$('#manual');if(!box){box=document.createElement('textarea');box.id='manual';box.readOnly=true;box.value=PROMPT;box.setAttribute('aria-label','The prompt');b.closest('section').appendChild(box)}
    box.focus();box.select();b.textContent='Copy it from the box below';say.textContent='Copying did not work. The prompt is in a text box, selected.'}
  }else{b.textContent=ok?'Copied':'Select the address and copy it';say.textContent=ok?'The address is copied. Paste it into the same chat.':''}
 }));

 // opening an AI before copying still works: the prompt is copied on the way
 $$('.ais a').forEach(a=>a.addEventListener('click',()=>{if(!document.body.classList.contains('done'))copyText(PROMPT).then(ok=>{if(ok){document.body.classList.add('done');$$('[data-copy=prompt]').forEach(x=>x.textContent='Copied')}})}));

 // ---- help: my AI couldn't read the page ----
 const help=$('.help'),box=$('#helpbox');
 help.addEventListener('click',()=>{const open=box.hidden;box.hidden=!open;help.setAttribute('aria-expanded',String(open))});

 // ---- the demo: a short silent loop, like a picture that moves; it can be paused ----
 const v=$('.demo video'),cap=$('.democap');
 if(v){const btn=document.createElement('button');btn.className='lk';cap.appendChild(btn);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const show=()=>{btn.textContent=v.paused?'Play':'Pause'};
  btn.addEventListener('click',()=>{v.paused?v.play():v.pause()});v.addEventListener('play',show);v.addEventListener('pause',show);
  if(!calm){v.autoplay=true;v.play().catch(()=>{})}show()}
})();
