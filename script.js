(() => {
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const config=window.PORTFOLIO_CONFIG||{};
 $('#year').textContent=new Date().getFullYear();
 const nav=$('.nav'), menu=$('.menu-toggle');
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
 $$('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
 $('.theme-toggle').addEventListener('click',()=>{document.body.classList.toggle('light');$('.theme-toggle').textContent=document.body.classList.contains('light')?'☾':'☼'});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));
 $$('.filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$$('.project-card').forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter})}));
 const projects=[
  {title:'One title. Real impact.',before:'59',after:'2,702',period:'June 2 – July 27, 2026',desc:'A title-focused optimization case study. The supplied YouTube Studio screenshots compare June 2–29 with June 30–July 27, 2026, showing views increasing from 59 to 2,702. The visible evidence also records watch time rising to 92.3 hours and 29 subscribers in the after period.',image:'assets/case-study-01-title-optimization.webp'},
  {title:'One video. Better signals.',before:'504',after:'15,345',period:'April 7 – June 1, 2026',desc:'A video SEO optimization case study. The supplied YouTube Studio screenshots compare April 7–May 4 with May 5–June 1, 2026, showing views increasing from 504 to 15,345. The graphic states that the work focused on SEO optimization, with no new content and no paid ads.',image:'assets/case-study-02-video-seo.webp'},
  {title:'From 986 to 11,081.',before:'986',after:'11,081',period:'April 26 – June 21, 2026',desc:'A metadata optimization case study. The supplied screenshots compare April 26–May 23 with May 25–June 21, 2026. The stated scope is title, tags and description optimization. Views increased from 986 to 11,081, while the after screenshot records 452.9 watch hours and 66 subscribers.',image:'assets/case-study-03-metadata-optimization.webp'},
  {title:'28 days. Better visibility.',before:'104',after:'4,712',period:'August 7 – October 2, 2026',desc:'A video SEO optimization case study. The supplied screenshots compare August 7–September 3 with September 5–October 2, 2026, showing views increasing from 104 to 4,712. The after screenshot also records 39.6 watch hours and 48 subscribers.',image:'assets/case-study-04-video-seo.webp'}
 ];;
 const modal=$('#projectModal');
 $$('.project-card').forEach(card=>card.addEventListener('click',()=>{const p=projects[Number(card.dataset.project)];$('#modalKicker').textContent='CASE STUDY 0'+(Number(card.dataset.project)+1);$('#modalTitle').textContent=p.title;$('#modalNumbers').innerHTML=`<div><span>BEFORE</span><br><strong>${p.before}</strong></div><b style="color:var(--teal)">→</b><div><span>AFTER</span><br><strong>${p.after}</strong></div>`;$('#modalDescription').textContent=p.desc;const oldImg=$('#modalEvidence');if(oldImg)oldImg.remove();const evidence=document.createElement('img');evidence.id='modalEvidence';evidence.src=p.image;evidence.alt='Supporting YouTube Studio analytics screenshot for '+p.title;evidence.style='width:100%;height:auto;max-height:300px;object-fit:contain;background:#fff;margin:8px 0 18px';$('#modalDescription').after(evidence);modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));
 const closeModal=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''};$$('[data-close]').forEach(el=>el.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closePackage();closeService();closeProcess()}});$('#modalCta').addEventListener('click',closeModal);

  // Service detail modals — each card opens a focused scope, process and relevant proof.
 const serviceDetails=[
  {title:'Search Intent & Keyword Research',banner:'assets/service-01-keyword-research.png',intro:'Build a research-led keyword direction around what your target viewers are actively searching for. The goal is relevance and discoverability—not keyword volume in isolation.',included:['Niche and audience search-intent research','Primary, secondary and long-tail keyword discovery','Keyword relevance and competition review','Topic clustering and video-to-keyword mapping','Search opportunity prioritization','Actionable keyword recommendations'],best:'Creators and brands planning new videos, entering a competitive niche, or trying to attract a more relevant audience through YouTube Search.',process:'I clarify the channel and audience, research real search behaviour, assess competing results, then deliver a prioritized keyword and topic map.',proof:3},
  {title:'Video Metadata Optimization',banner:'assets/service-02-metadata-optimization.png',intro:'Give each video a clearer search position with metadata that connects the topic, viewer intent and content promise.',included:['Search-focused title refinement','Description structure and keyword placement','Relevant tags and supporting metadata','Primary and secondary keyword alignment','Hashtag and chapter recommendations where relevant','Final metadata quality check'],best:'Creators with published videos that need stronger search targeting, clearer positioning and more consistent metadata.',process:'I review the video and target audience, validate the keyword direction, optimize the metadata, and check that the title and description accurately reflect the content.',proof:0},
  {title:'Channel SEO & Content Positioning',banner:'assets/service-03-channel-seo.png',intro:'Create a more coherent channel-wide topic signal so viewers can understand the channel and its content themes more easily.',included:['Channel niche and positioning review','Channel description and keyword alignment','Playlist and topic organization recommendations','Existing video topic consistency review','Content gap and discovery opportunity review','Channel-level SEO action plan'],best:'Creators and growing brands with multiple videos who want a more consistent channel identity and a structured organic discovery approach.',process:'I assess the channel as a whole, identify positioning and organization gaps, then prioritize improvements across channel elements and video topics.',proof:1},
  {title:'YouTube Channel Audit',banner:'assets/service-04-channel-audit.png',intro:'Understand what is helping—or limiting—your channel’s organic discoverability, then get a practical plan for what to improve first.',included:['Channel and video SEO health review','Metadata and keyword targeting assessment','Competitor and content-gap review','Search visibility and traffic-source observations','Prioritized issue list','Actionable audit recommendations'],best:'Channel owners who want an independent review before investing in ongoing optimization or publishing more content.',process:'I review the channel and available analytics, document the main opportunities, then present recommendations in priority order.',proof:2},
  {title:'YouTube Channel Setup',banner:'assets/service-05-channel-setup.png',intro:'Establish a clear, search-aware foundation for a new or repositioned YouTube channel.',included:['Channel name and positioning guidance','About section and channel description optimization','Channel keyword recommendations','Playlist and section structure','Visual and content organization recommendations','Launch-ready SEO checklist'],best:'New creators, businesses launching a YouTube presence, or existing channels preparing for a focused repositioning.',process:'I learn the channel goals and audience, define the positioning, then organize the core channel elements into a clear setup plan.',proof:null},
  {title:'SEO & Content Marketing',banner:'assets/service-06-seo-content-marketing.png',intro:'Connect keyword research with a practical content plan that supports consistent organic discovery over time.',included:['Audience and topic opportunity research','Content gap identification','Search-led video topic planning','Keyword-to-content mapping','Publishing priority recommendations','Performance review and next-step insights'],best:'Creators and brands looking for a repeatable content direction rather than isolated video-by-video optimization.',process:'I combine audience intent, competitor research and channel priorities to shape a content roadmap, then use available performance data to refine it.',proof:null}
 ];
 const serviceModal=$('#serviceModal');
 const serviceProofs=[
  {metric:'59 → 2,702 views',label:'Title optimization · Case Study 01',image:'assets/case-study-01-title-optimization.webp',project:0},
  {metric:'504 → 15,345 views',label:'SEO optimization · Case Study 02',image:'assets/case-study-02-video-seo.webp',project:1},
  {metric:'986 → 11,081 views',label:'Title, tags & description · Case Study 03',image:'assets/case-study-03-metadata-optimization.webp',project:2},
  {metric:'104 → 4,712 views',label:'Video SEO optimization · Case Study 04',image:'assets/case-study-04-video-seo.webp',project:3}
 ];
 const openService=(index)=>{
  const d=serviceDetails[index];
  if(!d||!serviceModal)return;
  $('#serviceModalKicker').textContent='YOUTUBE SEO SERVICE · 0'+(index+1);
  $('#serviceModalTitle').textContent=d.title;
  $('#serviceModalIntro').textContent=d.intro;
  $('#serviceModalIncluded').innerHTML=d.included.map(x=>'<li>'+x+'</li>').join('');
  $('#serviceModalBestFor').textContent=d.best;
  const proof=$('#serviceProof');
  proof.innerHTML='';
  if(d.proof!==null){
   const p=serviceProofs[d.proof];
   proof.innerHTML='<strong>'+p.metric+'</strong><p>'+p.label+'</p><a href="#work" data-proof-project="'+p.project+'">VIEW CASE STUDY ↗</a><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px"><img src="'+d.banner+'" alt="'+d.title+'" loading="lazy" style="margin-top:0;width:100%;height:220px;object-fit:cover;background:#0a1931;border-radius:6px"><img src="'+p.image+'" alt="'+p.label+' analytics evidence" loading="lazy" style="margin-top:0;width:100%;height:220px;object-fit:contain;background:#fff;border-radius:6px"></div>';
   proof.querySelector('[data-proof-project]').addEventListener('click',()=>{
    closeService();
    const card=$('.project-card[data-project="'+p.project+'"]');
    card?.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(()=>card?.click(),450);
   });
  } else if(d.banner){
   proof.innerHTML='<img src="'+d.banner+'" alt="'+d.title+'" loading="lazy" style="margin-top:0;width:100%;max-height:240px;object-fit:contain;background:#0a1931;border-radius:6px">';
  }
  const quote=$('#serviceModalQuote');
  quote.href='#contact';
  quote.onclick=()=>{
   const formOptions=[
    'Keyword and search intent research',
    'Title & metadata optimization',
    'Channel SEO strategy',
    'Video SEO audit',
    'YouTube SEO — Channel Growth Strategy',
    'SEO & content marketing'
   ];
   const sel=$('#contactForm select[name=service]');
   if(sel){
    const match=[...sel.options].find(o=>o.text.trim()===formOptions[index]);
    if(match)sel.value=match.value;
   }
   const msg=$('#contactForm textarea[name=message]');
   if(msg)msg.value='I am interested in: '+d.title+'. Please share the next steps and a quote.';
   closeService();
  };
  const next=$('#serviceModalNext');
  const nextIndex=(index+1)%serviceDetails.length;
  next.textContent='Next: '+serviceDetails[nextIndex].title+' →';
  next.onclick=()=>openService(nextIndex);
  serviceModal.querySelector('.service-modal-panel').scrollTop=0;
  serviceModal.classList.add('open');
  serviceModal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
 };
 const closeService=()=>{serviceModal?.classList.remove('open');serviceModal?.setAttribute('aria-hidden','true');document.body.style.overflow=''};
 $$('.service-card[data-service]').forEach(card=>{const activate=()=>openService(Number(card.dataset.service));card.addEventListener('click',activate);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}})});
 $$('[data-service-close]').forEach(el=>el.addEventListener('click',closeService));

 // How I Work: four accessible cards open editorial, service-specific process modals.
 const processDetails=[
  {title:'Channel Discovery',intro:'Every effective YouTube SEO project starts with context. I first understand what your channel is about, who it needs to reach and what success should look like for your business.',included:['Channel and video presence review','Niche, audience and viewer-intent clarification','Current positioning and content direction assessment','Primary goals and priority videos alignment','Project scope, access and success indicators'],best:'Creators, experts and brands who want a clearer organic-growth direction before investing in optimization.',how:'We begin with your channel or video URL and a short conversation about your goals. I review the existing presence, identify the most important questions and agree on the scope before research begins.',input:'Your channel or video URL, niche, target audience, business goal and any specific challenges you have noticed.',output:'A concise project brief with audience context, priority areas, agreed deliverables and a clear direction for the SEO work.',proof:1},
  {title:'Keyword Strategy',intro:'I look beyond search volume to understand what viewers mean when they search. The result is a focused keyword and topic direction built around relevance, intent and realistic opportunity.',included:['Primary, secondary and long-tail keyword research','Search-intent and audience-query mapping','Competitor title and topic analysis','Keyword-to-video relevance assessment','Content gap and topic opportunity discovery','Prioritized keyword recommendations'],best:'Channels that need stronger YouTube Search targeting, a more focused content plan or a clearer way to compete in their niche.',how:'I research the language your audience uses, examine relevant search results and competing videos, then group and prioritize keywords by intent and fit with your content.',input:'Your channel or video links, target audience, niche and any topics or competitors you want considered.',output:'A practical keyword map with primary and supporting terms, topic opportunities and recommendations for the next optimization.',proof:0},
  {title:'SEO Implementation',intro:'Research only creates value when it is translated into clear, accurate improvements. I optimize the agreed video and channel elements without making the content promise something the video does not deliver.',included:['Search-focused title writing and refinement','Description structure and keyword placement','Relevant tags and supporting metadata','Hashtag recommendations where appropriate','Channel keywords, playlists and topic alignment where in scope','Final accuracy and consistency review'],best:'Creators with published or upcoming videos that need stronger metadata, clearer positioning and better alignment with viewer search intent.',how:'Using the approved keyword direction, I review the actual video content and prepare accurate metadata. We confirm the agreed scope, then I deliver the changes or apply them where access has been provided.',input:'The video or channel links, approved scope, brand voice preferences and any required channel access.',output:'Optimized titles and metadata, channel-level recommendations where included, and a clear summary of what was changed.',proof:2},
  {title:'Performance Review',intro:'SEO is an ongoing process, not a guaranteed ranking promise. I review the available evidence, explain what the data can—and cannot—tell us, and recommend the next sensible actions.',included:['YouTube Studio analytics review where available','Before-and-after period comparison when data permits','Views, watch time and subscriber signal review','Traffic-source and search-discovery observations','New keyword and content opportunities','Prioritized next-step recommendations'],best:'Creators and brands who have completed an optimization project and want to understand performance signals before deciding what to improve next.',how:'After the agreed observation period, I review the analytics or screenshots you provide, compare relevant time windows and separate observable changes from assumptions.',input:'Relevant YouTube Studio analytics or screenshots, date ranges and any context about publishing or channel changes during the period.',output:'A concise performance summary, transparent observations and a prioritized action plan for the next optimization cycle.',proof:3}
 ];
 const processProofs=[
  {label:'RELATED PROJECT · TITLE OPTIMIZATION',metric:'59 → 2,702 views',image:'assets/case-study-01-title-optimization.webp',project:0},
  {label:'RELATED PROJECT · VIDEO SEO',metric:'504 → 15,345 views',image:'assets/case-study-02-video-seo.webp',project:1},
  {label:'RELATED PROJECT · METADATA OPTIMIZATION',metric:'986 → 11,081 views',image:'assets/case-study-03-metadata-optimization.webp',project:2},
  {label:'RELATED PROJECT · VIDEO SEO',metric:'104 → 4,712 views',image:'assets/case-study-04-video-seo.webp',project:3}
 ];
 const processModal=$('#processModal');
 const closeProcess=()=>{processModal?.classList.remove('open');processModal?.setAttribute('aria-hidden','true');document.body.style.overflow=''};
 const processModalQuote=$('#processModalQuote'),processModalNext=$('#processModalNext');
 const openProcess=(index)=>{const d=processDetails[index];if(!d||!processModal)return;$('#processModalKicker').textContent='HOW I WORK · STAGE 0'+(index+1);$('#processModalTitle').textContent=d.title;$('#processModalIntro').textContent=d.intro;$('#processModalSteps').innerHTML=d.included.map(x=>'<li>'+x+'</li>').join('');$('#processModalBest').textContent=d.best;$('#processModalHow').textContent=d.how;$('#processModalInput').textContent=d.input;$('#processModalOutput').textContent=d.output;const proof=processProofs[d.proof];$('#processModalPortfolio').innerHTML='<div class="process-proof-head process-proof-head-compact"><a class="process-view-case-study" href="#work" data-process-proof="'+proof.project+'">VIEW CASE STUDY ↗</a></div>';const nextIndex=(index+1)%processDetails.length;processModalNext.textContent='Next: '+processDetails[nextIndex].title+' →';processModalNext.onclick=()=>openProcess(nextIndex);processModalQuote.href='#contact';processModalQuote.onclick=()=>{const sel=$('#contactForm select[name=service]');const preferred={0:'YouTube SEO — Channel Growth Strategy',1:'Keyword and search intent research',2:'Title & metadata optimization',3:'Video SEO audit'}[index];if(sel){const option=[...sel.options].find(o=>o.text.trim()===preferred);if(option)sel.value=option.value;}const msg=$('#contactForm textarea[name=message]');if(msg)msg.value='I would like a quote for '+d.title+'. Please share the scope, pricing and next steps.';closeProcess();};processModal.classList.add('open');processModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';};
 $$('.process-step[data-process]').forEach(card=>{const activate=()=>openProcess(Number(card.dataset.process));card.addEventListener('click',activate);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}})});
 $('#processModalPortfolio')?.addEventListener('click',e=>{const link=e.target.closest('[data-process-proof]');if(!link)return;closeProcess();const projectCard=$('.project-card[data-project="'+link.dataset.processProof+'"]');projectCard?.scrollIntoView({behavior:'smooth',block:'center'});projectCard?.click();});
 $$('[data-process-close]').forEach(el=>el.addEventListener('click',closeProcess));

 // Project carousel controls and gentle auto-advance; pauses while hovered or filtered.
 const projectCarousel=$('#projectCarousel');
 const carouselStep=()=>{const card=projectCarousel?.querySelector('.project-card:not([hidden])');return card?card.getBoundingClientRect().width+18:320};
 $$('[data-carousel="projects"]').forEach(btn=>btn.addEventListener('click',()=>{if(!projectCarousel)return;const dir=btn.dataset.direction==='next'?1:-1;projectCarousel.scrollBy({left:dir*carouselStep(),behavior:'smooth'})}));
 let carouselTimer=null;
 const startProjectCarousel=()=>{if(!projectCarousel||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;clearInterval(carouselTimer);carouselTimer=setInterval(()=>{if(document.hidden||projectCarousel.matches(':hover'))return;const max=projectCarousel.scrollWidth-projectCarousel.clientWidth;if(projectCarousel.scrollLeft>=max-8)projectCarousel.scrollTo({left:0,behavior:'smooth'});else projectCarousel.scrollBy({left:carouselStep(),behavior:'smooth'})},5200)};
 startProjectCarousel();
 $$('.filter').forEach(btn=>btn.addEventListener('click',()=>{if(projectCarousel)projectCarousel.scrollTo({left:0,behavior:'smooth'})}));

 // Service package detail popups.
 const packageInfo=[
  {title:'Trial Project — $30',label:'YOUTUBE SEO PACKAGE',desc:'A trial YouTube SEO project to experience the optimization process before scaling to more videos.',scope:'Package price: $30. Reference rate: $15 per video.'},
  {title:'Basic Package — $120',label:'YOUTUBE SEO PACKAGE',desc:'A larger YouTube SEO package for creators ready to optimize more videos at a lower per-video rate.',scope:'Package price: $120. Reference rate: $12 per video.'},
  {title:'Premium Package — $300',label:'YOUTUBE SEO PACKAGE',desc:'The best-value YouTube SEO package for a broader set of video optimizations.',scope:'Package price: $300. Reference rate: $10 per video.'},
  {title:'Trial — $12',label:'THUMBNAIL DESIGN PACKAGE',desc:'A trial thumbnail design order to get started with the thumbnail service.',scope:'Package price: $12. Reference rate: $6 per thumbnail.'},
  {title:'Weekly — $40',label:'THUMBNAIL DESIGN PACKAGE',desc:'A weekly thumbnail design package for a consistent publishing schedule.',scope:'Package price: $40. Reference rate: $4 per thumbnail.'},
  {title:'Monthly — $100',label:'THUMBNAIL DESIGN PACKAGE',desc:'The best-value monthly thumbnail design package for ongoing content publishing.',scope:'Package price: $100. Reference rate: $3.33 per thumbnail.'}
 ];
 const packageModal=$('#packageModal');
 $$('[data-package-card]').forEach(card=>card.addEventListener('click',e=>{if(e.target.closest('a'))return;const i=Number(card.dataset.packageCard),d=packageInfo[i];if(!d||!packageModal)return;$('#packageModalKicker').textContent=d.label;$('#packageModalTitle').textContent=d.title;$('#packageModalDescription').textContent=d.desc;$('#packageModalScope').textContent=d.scope;const cta=$('#packageModalCta');cta.dataset.package=i<3?`YouTube SEO — ${d.title}`:`Thumbnail Design — ${d.title}`;packageModal.classList.add('open');packageModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));
 const closePackage=()=>{packageModal?.classList.remove('open');packageModal?.setAttribute('aria-hidden','true');document.body.style.overflow=''};
 $$('[data-package-close]').forEach(el=>el.addEventListener('click',closePackage));
 $('#packageModalCta')?.addEventListener('click',()=>{const requested=$('#packageModalCta').dataset.package;const service=$('#contactForm select[name=service]');const message=$('#contactForm textarea[name=message]');if(service){const lead=requested.split('—')[0].trim().toLowerCase();const option=[...service.options].find(o=>o.text.toLowerCase().includes(lead));service.value=option?option.value:'Other / not sure yet';}if(message)message.value=`I'm interested in: ${requested}. Please share the scope and a custom quote.`;closePackage();});

 // Pricing cards preselect the requested service in the contact form.
 $$('.package-cta,[data-package]').forEach(link=>link.addEventListener('click',()=>{
   const requested=link.dataset.package;
   const service=$('#contactForm select[name=service]');
   const message=$('#contactForm textarea[name=message]');
   if(service){const option=[...service.options].find(o=>o.text.toLowerCase().includes(requested.split('—')[0].trim().toLowerCase()));if(option)service.value=option.value;else service.value='Other / not sure yet';}
   if(message && requested && !message.value)message.value=`I'm interested in: ${requested}. Please share the scope and a custom quote.`;
 }));
 const form=$('#contactForm');
 form.addEventListener('submit',e=>{
   if(!location.hostname.endsWith('github.io') && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
   if(config.email){e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('YouTube SEO project inquiry — '+d.get('name'));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\n\n${d.get('message')}`);location.href=`mailto:${config.email}?subject=${subject}&body=${body}`;$('#formStatus').textContent='Your email app should open with the project inquiry. Please send the email to complete your message.';}
   else {e.preventDefault();$('#formStatus').textContent='To receive enquiries on GitHub Pages, add your email address to config.js. On Netlify, the form is handled by Netlify Forms after deployment.';}
 });
 const wa=$('#whatsappLink');if(config.whatsapp){wa.href=`https://wa.me/${config.whatsapp}`;wa.target='_blank';wa.rel='noopener';wa.textContent='◉'}else{wa.href='#contact';wa.title='Add your WhatsApp number in config.js';}
})();
