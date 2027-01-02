(()=>{
 const sel='.service-card,.process-step,.project-card,.custom-service-card,.reference-price-card,.review-card,.pricing-gold-panel,.faq-list details,.contact-card,.contact-form,'+
 '.youtube-core-services>article,.service-modal-columns>*,.modal-numbers>*,.service-proof-item,.process-modal-content>*,.process-modal-portfolio .process-view-case-study,.package-detail-content>*,'+
 '.contact-copy>p,.faq-section .section-head>div,.home-trust-line,#services .section-head>p,#process .section-head>p,#work .section-head>p,.skills-section .section-head>p,.pricing-steps>div,.about-section div:has(>span>small),.contact-points>span';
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
