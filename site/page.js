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
  const what=b.dataset.copy,ok=await copyText(b.dataset.text||(what==='prompt'?PROMPT:FALLBACK));
  if(what==='prompt'){
   if(ok){copied();say.textContent='Copied. Now open your AI and paste.'}
   else{ // no clipboard: show the prompt so it can be copied by hand
    let box=$('#manual');if(!box){box=document.createElement('textarea');box.id='manual';box.readOnly=true;box.value=PROMPT;box.setAttribute('aria-label','The prompt');b.insertAdjacentElement('afterend',box)}
    box.focus();box.select();label(b,'Copy it from the box');say.textContent='Copying did not work. The prompt is in a text box, selected.'}
  }else if(what==='fallback'){label(b,ok?'Copied':'Select the address and copy it');say.textContent=ok?'The address is copied. Paste it into the same chat.':''}
  else{label(b,ok?'Copied':'Select it and copy');say.textContent=ok?'Copied.':'';if(ok)setTimeout(()=>label(b,'Copy'),2200)}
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
 // ================= motion (none with reduced motion) =================
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const hero=$('.hero'),head=$('.hero .head'),col=$('.hero .col');
 const later=[],at=(ms,f)=>later.push(setTimeout(f,ms));

 // ---- the intro, once per visit: type the title and its line, let them settle, then show the rest ----
 function intro(){
  const chars=[],caret=document.createElement('span');caret.className='caret';caret.setAttribute('aria-hidden','true');
  [head.querySelector('.intro')].forEach(el=>{
   const txt=el.textContent;el.textContent='';
   const sr=document.createElement('span');sr.className='sr';sr.textContent=txt;el.appendChild(sr);
   txt.split(/(\s+)/).forEach(w=>{if(!w)return;
    const wd=document.createElement('span');wd.setAttribute('aria-hidden','true');if(!/^\s+$/.test(w))wd.style.whiteSpace='nowrap';
    for(const c of w){const s=document.createElement('span');s.className='ch';s.textContent=c;wd.appendChild(s);chars.push({el,s})}
    el.appendChild(wd)})});
  // start large and in the middle of what can be seen, then move to the real place
  const hr=hero.getBoundingClientRect(),r=head.getBoundingClientRect(),k=hr.width/hero.offsetWidth||1;
  const mid=(Math.max(hr.top,0)+Math.min(hr.bottom,innerHeight))/2,dy=(mid-(r.top+r.height/2))/k;
  head.style.transform=`translateY(${dy}px) scale(1.1)`;head.classList.add('typing');
  let t=900,prev=null;
  chars.forEach((c,i)=>{if(prev&&prev!==c.el)t+=320;prev=c.el;const step=34;
   at(t,()=>{c.s.classList.add('on');c.s.after(caret)});t+=step});
  t+=420;at(t,()=>caret.remove());
  at(t,()=>{head.style.transition='transform 1.15s cubic-bezier(.65,0,.25,1)';head.style.transform='none'});
  [[450,'.hero .new'],[600,'.hero .acts'],[820,'.hero .then'],[900,'.hero .ais'],[1150,'.hero .watch']].forEach(([d,s])=>at(t+d,()=>{const e=$(s);if(e)e.classList.add('on')}));
  at(t+2300,finish);
  const skip=()=>{later.forEach(clearTimeout);chars.forEach(c=>c.s.classList.add('on'));caret.remove();
   head.style.transition='transform .5s cubic-bezier(.65,0,.25,1)';head.style.transform='none';$$('.hero .rev').forEach(e=>e.classList.add('on'));setTimeout(finish,700)};
  ['pointerdown','keydown','wheel','touchstart'].forEach(e=>addEventListener(e,skip,{once:true,passive:true}));
  function finish(){root.classList.remove('boot');try{sessionStorage.setItem('intro','1')}catch(e){}}
 }
 if(root.classList.contains('boot'))intro();

 // ---- the sky: clouds drawn live (WebGL), drifting and changing shape, in a loop of LOOP seconds ----
 // The same recipe as img/make-sky.js, which drew the still picture. A loop without a seam: two cloud fields, one LOOP
 // seconds behind the other, are blended across the loop, with the contrast kept constant, so the end is the start.
 const LOOP=90;
 function sky(){
  if(calm||innerWidth<901)return;
  const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false});if(!gl)return;
  c.className='sky';c.setAttribute('aria-hidden','true');
  const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s};
  const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform float t,L;varying vec2 v;
   const vec3 EV=vec3(25,34,49)/255.,ST=vec3(73,78,107)/255.,CL=vec3(152,135,143)/255.,SU=vec3(152,94,109)/255.,HI=vec3(217,195,196)/255.,DK=vec3(30,38,56)/255.;
   float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
   float fbm4(vec3 p){float f=0.,a=.5;for(int i=0;i<4;i++){f+=a*n(p);p=p*2.03+vec3(17.1,9.2,3.7);a*=.5;}return f/.9375;}
   float fbm5(vec3 p){float f=0.,a=.5;for(int i=0;i<5;i++){f+=a*n(p);p=p*2.03+vec3(17.1,9.2,3.7);a*=.5;}return f/.96875;}
   /* cloud field at time s: the wind carries it to the right (slower near the horizon, through perspective), and it slowly reshapes */
   float field(float u,float w,float s){u-=s*.035;float z=s*.03;
    float q=fbm4(vec3(u*.6+5.,w*.6+2.,z));
    return fbm5(vec3(u+q*1.6,w*1.9+q*1.2,z*1.6+4.));}
   void main(){float xx=v.x,y=v.y;vec3 col;const float hz=.70;
    if(y<hz){float k=y/hz;
     vec3 base=mix(EV,ST,smoothstep(0.,.75,k));base=mix(base,CL,smoothstep(.7,1.,k)*.55);base=mix(base,SU,smoothstep(.86,1.,k)*.75);
     float persp=1./(1.12-k),u=(xx-.5)*3.2*persp+3.,w=persp*2.4;
     float a=t/L,f1=field(u,w,t),f2=field(u,w,t-L);
     float f=.5+(mix(f1,f2,a)-.5)/sqrt((1.-a)*(1.-a)+a*a);
     float den=smoothstep(.44,.72,f)*(1.-smoothstep(.93,1.,k));
     float lx=(xx-.46)/.42,ly=(k-.42)/.5,light=exp(-(lx*lx+ly*ly))+smoothstep(.6,1.,k)*.45;
     float edge=smoothstep(.44,.58,f)*(1.-smoothstep(.58,.8,f));
     vec3 cc=mix(DK,ST,clamp(light*.9,0.,1.));cc=mix(cc,CL,clamp(light*edge*1.6+light*.25,0.,1.));cc=mix(cc,HI,clamp(light*light*edge*1.1,0.,1.));
     col=mix(base,cc,den*.92);
     if(den<.5){float br=exp(-(lx*lx+ly*ly)*1.6);col=mix(col,mix(ST,CL,.6),br*.45*(1.-den*2.));}
    }else{float k=(y-hz)/(1.-hz),persp=1./(k+.06),u=(xx-.5)*2.2*persp+9.,w=persp*1.3;
     float f=fbm5(vec3(u,w*2.2,0.));
     vec3 base=mix(mix(ST,EV,.35),EV,smoothstep(0.,.8,k));
     col=mix(base,mix(ST,SU,.25),smoothstep(.5,.8,f)*.35*(1.-k));col=mix(col,SU,exp(-k*38.)*.8);
     col=mix(col,HI,exp(-k*120.)*.35*(.5+fbm4(vec3(xx*9.,1.,0.))));}
    col+=(h(vec3(gl_FragCoord.xy,1.))-.5)*3./255.;
    gl_FragColor=vec4(col,1.);}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const ut=gl.getUniformLocation(p,'t');gl.uniform1f(gl.getUniformLocation(p,'L'),LOOP);
  const size=()=>{const k=hero.getBoundingClientRect().width/1600,d=Math.min(devicePixelRatio||1,1.25);c.width=Math.min(2000,Math.round(1600*k*d));c.height=Math.round(c.width/1.6);gl.viewport(0,0,c.width,c.height)};
  size();addEventListener('resize',size);
  let on=true,last=0,first=true;const t0=performance.now()-Math.random()*LOOP*1000;
  new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe(hero);
  const frame=now=>{requestAnimationFrame(frame);if(!on||document.hidden||now-last<40)return;last=now;
   gl.uniform1f(ut,((now-t0)/1000)%LOOP);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
   if(first){first=false;hero.prepend(c);hero.classList.add('live')}};
  requestAnimationFrame(frame);
 }
 sky();

 // ---- parallax on scroll: the title and the buttons rise at different speeds as the page scrolls, the nearer ones faster ----
 if(!calm&&matchMedia('(min-width:901px)').matches){
  // whole groups move together (the badge with the title, both buttons in one row), so nothing comes apart
  const layers=[['.hero .new',1],['.hero h1',1],['.hero .intro',.85],['.hero .acts',.7],['.hero .then',.55],['.hero .ais',.55],['.hero .watch',.4]].map(([s,d])=>[$(s),d]).filter(([el])=>el);
  let last=-1;
  const move=()=>{requestAnimationFrame(move);const y=Math.min(scrollY,1400);if(y===last)return;last=y;
   layers.forEach(([el,d])=>{el.style.translate=`0 ${(-y*.22*d).toFixed(1)}px`})}; // screen pixels: the page is no longer a scaled stage
  requestAnimationFrame(move);
 }
})();

// The chat: a small AI answers from Emil's own pages (api.emil-hermansson.com/chat, a free model that reads the pages
// through Emil's MCP server). The answer streams in as it is written. Nothing is stored: the conversation lives in this tab.
(function(){
 const API=document.body.dataset.chat||'https://api.emil-hermansson.com/chat',MAX=12;
 // questions a recruiter asks that lead to his strongest material (each checked against the live chat)
 const EXAMPLES=['How did he build a game studio out of AI agents?','How does he make LLM output reliable?','What is the hardest technical problem he has solved?'];
 const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z"/></svg>';
 const SEND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
 const STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>';
 document.body.insertAdjacentHTML('beforeend',
  `<div class="c-tease" hidden><button class="c-tease-go" type="button">Hi! I'm a small AI that knows Emil's record. Ask me anything about him.</button><button class="c-tease-x" type="button" aria-label="Hide this">&times;</button></div>
  <button class="ask" aria-expanded="false" aria-controls="cb">${ICON}Ask about Emil</button>
  <section class="cb" id="cb" role="dialog" aria-label="Chat about Emil" hidden>
   <header><div><b>Chat about Emil</b><span>Answers from his own pages, as they are written</span></div><button class="c-x" aria-label="Close the chat">&times;</button></header>
   <div class="c-log" aria-live="polite"></div>
   <form><label class="sr" for="cbq">Your question</label><textarea id="cbq" rows="1" maxlength="1000" placeholder="Ask anything about Emil"></textarea>
   <button type="submit" class="c-send" aria-label="Send">${SEND}</button></form>
   <p class="c-note">A small AI answers from Emil's own pages. It can make mistakes, so check anything important with Emil.</p>
  </section>`);
 const $=s=>document.querySelector(s);
 const ask=$('.ask'),box=$('#cb'),log=box.querySelector('.c-log'),form=box.querySelector('form'),input=box.querySelector('textarea'),send=box.querySelector('.c-send');
 const tease=$('.c-tease');
 const turns=[];let busy=null;

 const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // A little Markdown: paragraphs, lists (also right after a line of text), headings as bold, bold, links.
 function md(text){
  const inline=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
   .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')
   .replace(/(^|[\s(])(https?:\/\/[^\s<)\]]+[^\s<).,;:!?\]])/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  const item=/^\s*([*-]|\d+\.)\s+/;
  return text.trim().split(/\n\s*\n/).map(block=>{
   let html='',list=[],para=[];
   const flush=()=>{if(para.length)html+='<p>'+para.map(inline).join('<br>')+'</p>';if(list.length)html+='<ul>'+list.map(l=>'<li>'+inline(l)+'</li>').join('')+'</ul>';para=[];list=[]};
   for(const l of block.split('\n')){
    if(item.test(l)){if(para.length)flush();list.push(l.replace(item,''))}
    else{if(list.length)flush();const h=l.match(/^#{1,6}\s+(.*)/);para.push(h?'**'+h[1]+'**':l)}
   }
   flush();return html;
  }).join('');
 }
 function add(cls,html){const d=document.createElement('div');d.className='c-m '+cls;d.innerHTML=html;log.appendChild(d);stick();return d}
 const near=()=>log.scrollHeight-log.scrollTop-log.clientHeight<80;
 let follow=true;log.addEventListener('scroll',()=>{follow=near()});
 const stick=()=>{if(follow)log.scrollTop=log.scrollHeight};
 const name=u=>u.replace(/^https?:\/\/[^/]+\//,'').replace(/-/g,' ');
 const LABEL={search_knowledge:q=>'Searching the record'+(q?' for \u201c'+q+'\u201d':''),get_topic:q=>'Reading '+(q?name(q):'a page'),list_topics:()=>'Looking at the pages'};

 function greet(){
  add('c-bot','<p>Emil says hi, nice to see you stopping by! Ask anything about his work, his skills or how he works with AI.</p>');
  const ex=document.createElement('div');ex.className='c-ex';
  EXAMPLES.forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>question(q));ex.appendChild(b)});
  log.appendChild(ex);
 }
 function open(q){
  hideTease(true);box.hidden=false;ask.setAttribute('aria-expanded','true');
  if(!log.children.length)greet();
  if(typeof q==='string')question(q);else input.focus();
 }
 function close(){if(busy)busy.abort();box.hidden=true;ask.setAttribute('aria-expanded','false');ask.focus()}
 ask.addEventListener('click',()=>open());
 document.querySelectorAll('.tryit,.chatcta').forEach(b=>b.addEventListener('click',()=>open()));
 document.querySelectorAll('[data-ask]').forEach(b=>b.addEventListener('click',()=>open(b.textContent)));
 box.querySelector('.c-x').addEventListener('click',close);
 box.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

 // A one-time hello next to the button, a few seconds in, so that visitors see they can chat.
 let seen=false;try{seen=!!sessionStorage.getItem('chatHello')}catch(e){}
 function hideTease(forGood){tease.hidden=true;if(forGood)try{sessionStorage.setItem('chatHello','1')}catch(e){}}
 tease.querySelector('.c-tease-go').addEventListener('click',()=>open());
 tease.querySelector('.c-tease-x').addEventListener('click',()=>hideTease(true));
 if(!seen)setTimeout(()=>{if(box.hidden&&!ask.classList.contains('away')&&!document.documentElement.classList.contains('boot'))tease.hidden=false},6000);

 // The button steps aside while the film is on screen, and on a phone while the first screen's buttons are, so it never covers them.
 const hide=new Set(),film=$('.howv'),firstScreen=$('.hero .acts'),phone=matchMedia('(max-width:900px)').matches;
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hide.add(e.target):hide.delete(e.target));
  const away=hide.size>0;ask.classList.toggle('away',away);if(away)tease.hidden=true},{threshold:.15});
  if(film)io.observe(film);if(firstScreen&&phone)io.observe(firstScreen)}

 function setBusy(on){send.innerHTML=on?STOP:SEND;send.setAttribute('aria-label',on?'Stop':'Send');send.classList.toggle('stop',!!on)}
 async function question(q){
  q=q.trim();if(!q)return;if(busy)return;
  const chips=log.querySelector('.c-ex');if(chips)chips.remove();
  follow=true;add('c-you','<p>'+esc(q)+'</p>');turns.push({role:'user',content:q});
  const bubble=add('c-bot c-live','<span class="c-status"><i></i><i></i><i></i></span>');
  const status=bubble.querySelector('.c-status');
  let text='',sources=[],error='',frame=0;
  const paint=()=>{frame=0;bubble.innerHTML=(text?md(text):'')+(status&&!text?status.outerHTML:'');stick()};
  const later=()=>{if(!frame)frame=requestAnimationFrame(paint)};
  const ctl=new AbortController();busy=ctl;setBusy(true);
  try{
   const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Accept:'text/event-stream'},body:JSON.stringify({messages:turns.slice(-MAX)}),signal:ctl.signal});
   if(!r.ok||!(r.headers.get('content-type')||'').includes('event-stream')){const out=await r.json().catch(()=>({}));throw new Error(out.error||'Something went wrong. Try again in a moment.')}
   const reader=r.body.getReader(),dec=new TextDecoder();let buf='';
   for(;;){
    const {value,done}=await reader.read();if(done)break;
    buf+=dec.decode(value,{stream:true});let i;
    while((i=buf.indexOf('\n\n'))>=0){
     const line=buf.slice(0,i);buf=buf.slice(i+2);if(!line.startsWith('data: '))continue;
     let e;try{e=JSON.parse(line.slice(6))}catch(x){continue}
     if(e.type==='text'){text+=e.text;later()}
     else if(e.type==='reset'){text='';later()}
     else if(e.type==='tool'){const f=LABEL[e.name];status.innerHTML='<i></i><i></i><i></i><em>'+esc(f?f(e.query):'Reading the record')+'</em>';if(!text)later()}
     else if(e.type==='sources')sources=e.sources||[];
     else if(e.type==='error')error=e.error;
    }
   }
  }catch(e){if(e.name!=='AbortError')error=e.message||'The chat could not be reached. Check the connection and try again.'}
  if(frame)cancelAnimationFrame(frame);
  bubble.classList.remove('c-live');
  if(error&&!text){bubble.className='c-m c-err';bubble.innerHTML='<p>'+esc(error)+'</p>';turns.pop()}
  else if(!text){bubble.remove();turns.pop()}
  else{
   turns.push({role:'assistant',content:text});
   const src=sources.slice(0,4).map(u=>'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(name(u))+'</a>').join('');
   bubble.innerHTML=md(text)+(ctl.signal.aborted?'<span class="c-src">Stopped</span>':src?'<span class="c-src">From'+src+'</span>':'');
  }
  stick();busy=null;setBusy(false);input.focus();
 }
 form.addEventListener('submit',e=>{e.preventDefault();if(busy){busy.abort();return}const q=input.value;input.value='';question(q)});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(!busy)form.requestSubmit()}});
})();
