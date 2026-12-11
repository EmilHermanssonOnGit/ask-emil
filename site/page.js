// Behaviour of the page: copy with fallbacks, the help box, and the film that opens over the page.
(function(){
 const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const fit=()=>root.style.setProperty('--k',root.clientWidth/1600);fit();addEventListener('resize',fit);
 const say=$('#say'),PROMPT=document.body.dataset.prompt,FALLBACK=$('.fb').textContent.trim();
 const label=(b,t)=>{(b.querySelector('.bl')||b).textContent=t};

 // ---- copy ----
 async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){}
  try{const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();
   const ok=document.execCommand('copy');document.body.removeChild(t);return ok}catch(e){return false}}
 const copied=()=>{document.body.classList.add('done');$$('[data-copy=prompt]').forEach(x=>label(x,'Copied'))};
 $$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  const what=b.dataset.copy,ok=await copyText(what==='prompt'?PROMPT:FALLBACK);
  if(what==='prompt'){
   if(ok){copied();say.textContent='Copied. Now open your AI and paste.'}
   else{ // no clipboard: show the prompt so it can be copied by hand
    let box=$('#manual');if(!box){box=document.createElement('textarea');box.id='manual';box.readOnly=true;box.value=PROMPT;box.setAttribute('aria-label','The prompt');b.insertAdjacentElement('afterend',box)}
    box.focus();box.select();label(b,'Copy it from the box');say.textContent='Copying did not work. The prompt is in a text box, selected.'}
  }else{label(b,ok?'Copied':'Select the address and copy it');say.textContent=ok?'The address is copied. Paste it into the same chat.':''}
 }));

 // opening an AI before copying still works: the prompt is copied on the way
 $$('.ais a').forEach(a=>a.addEventListener('click',()=>{if(!document.body.classList.contains('done'))copyText(PROMPT).then(ok=>{if(ok)copied()})}));

 // ---- help: my AI couldn't read the page ----
 const help=$('.help'),box=$('#helpbox');
 help.addEventListener('click',()=>{const open=box.hidden;box.hidden=!open;help.setAttribute('aria-expanded',String(open))});

 // ---- the film: opens over the page and plays from the start ----
 const dlg=$('#film'),fv=dlg&&dlg.querySelector('video');
 if(dlg){
  $('.watch').addEventListener('click',()=>{dlg.showModal();fv.currentTime=0;fv.play().catch(()=>{})});
  dlg.querySelector('.x').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>fv.pause());
 }
})();
