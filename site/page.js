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
  [[600,'.hero .cta'],[820,'.hero .then'],[900,'.hero .ais'],[1150,'.hero .watch']].forEach(([d,s])=>at(t+d,()=>$(s).classList.add('on')));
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
  const layers=[['.hero h1',1],['.hero .intro',.82],['.hero .cta',.64],['.hero .then',.5],['.hero .ais',.5],['.hero .watch',.36]].map(([s,d])=>[$(s),d]);
  let last=-1;
  const move=()=>{requestAnimationFrame(move);const y=Math.min(scrollY,1400);if(y===last)return;last=y;
   const k=hero.getBoundingClientRect().width/1600||1;layers.forEach(([el,d])=>{el.style.translate=`0 ${(-y/k*.42*d).toFixed(1)}px`})};
  requestAnimationFrame(move);
 }
})();
