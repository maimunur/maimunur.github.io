(()=>{
 const sel='.service-card,.process-step,.project-card,.custom-service-card,.reference-price-card,.review-card,.pricing-gold-panel,.faq-list details,.contact-card,.contact-form,'+
 '.youtube-core-services>article,.service-modal-columns>*,.modal-numbers>*,.service-proof-item,.process-modal-content>*,.process-modal-portfolio .process-view-case-study,.package-detail-content>*,'+
 '.text-light,.section-head>div,.section-head>p,.pricing-panel-note,.contact-copy>p,.home-trust-line,#services .section-head>p,#process .section-head>p,#work .section-head>p,.skills-section .section-head>p,.pricing-steps>div,.about-section div:has(>span>small),.contact-points>span';
 const add=()=>document.querySelectorAll(sel).forEach(c=>{
  if(c.querySelector(':scope>.glow-rim'))return;
  c.classList.add('glow-card');
  const r=document.createElement('span');r.className='glow-rim';r.setAttribute('aria-hidden','true');c.appendChild(r);
 });
 add();
 new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
 if(matchMedia('(hover: none)').matches){
  document.addEventListener('pointerdown',e=>{const c=e.target.closest('.glow-card');document.querySelectorAll('.card-touch').forEach(x=>x!==c&&x.classList.remove('card-touch'));c&&c.classList.add('card-touch')});
 }
})();
/* Size each text light to the longest visible line of its own text. */
(()=>{
 const sel='.text-light,.contact-copy>p,.section-head>div,.section-head>p,.pricing-panel-note';
 const fit=()=>document.querySelectorAll(sel).forEach(box=>{
  if(!box.classList.contains('glow-card'))return;
  box.style.removeProperty('width');
  let left=Infinity,right=-Infinity;
  const walk=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);
  for(let n=walk.nextNode();n;n=walk.nextNode()){
   if(!n.textContent.trim())continue;
   const r=document.createRange();r.selectNodeContents(n);
   for(const q of r.getClientRects()){left=Math.min(left,q.left);right=Math.max(right,q.right);}
  }
  if(right<=left)return;
  const s=getComputedStyle(box),scale=box.getBoundingClientRect().width/box.offsetWidth||1;
  box.style.setProperty('width',Math.ceil((right-left)/scale+parseFloat(s.paddingLeft)+parseFloat(s.paddingRight)+2)+'px','important');
 });
 fit();
 addEventListener('load',fit);
 addEventListener('resize',fit);
 document.fonts&&document.fonts.ready.then(fit);
})();
/* "Let's Go" on button hover: every labelled button except the "Up Next:" ones. */
(()=>{
 const sel='.btn,.home-btn,.nav-cta,.submit-btn,.pricing-panel-btn,.reference-discuss-btn,.text-link,.service-open-hint,.process-open-hint,.reference-price+p,.filter,a[href="#services"]:not(nav a):not(footer a),a[data-proof-project],a[data-process-proof]';
 const mark=()=>document.querySelectorAll(sel).forEach(b=>{
  const on=!/up next/i.test(b.textContent);
  if(b.classList.contains('lets-go')!==on)b.classList.toggle('lets-go',on);
  if(on&&getComputedStyle(b).position==='static')b.style.position='relative';
 });
 mark();
 new MutationObserver(mark).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
