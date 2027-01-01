(() => {
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const config=window.PORTFOLIO_CONFIG||{};
 $('#year').textContent=new Date().getFullYear();
 const nav=$('.nav'), menu=$('.menu-toggle');
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
 $$('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
 // Seven-color theme picker with saved preference and accessible popup behavior.
 const themeToggle=$('#themeToggle'),themeMenu=$('#themeMenu'),themeOptions=$$('.theme-option');
 const validThemes=['ink-gold','ocean-cyan','editorial-paper','forest-pro','slate-corporate','midnight-crimson','vibrant-violet'];
 const applyTheme=(name,save=true)=>{
   const theme=validThemes.includes(name)?name:'ink-gold';
   document.body.classList.remove('light');
   document.body.dataset.theme=theme;
   themeOptions.forEach(option=>option.setAttribute('aria-pressed',String(option.dataset.themeChoice===theme)));
   const metaTheme=$('meta[name="theme-color"]');if(metaTheme){const colors={'ink-gold':'#080b0d','ocean-cyan':'#061d27','editorial-paper':'#f2eee5','forest-pro':'#0b211b','slate-corporate':'#111b2b','midnight-crimson':'#1b0d17','vibrant-violet':'#17112a'};metaTheme.setAttribute('content',colors[theme]);}
   if(save){try{localStorage.setItem('maimunur-color-theme',theme)}catch(e){}}
 };
 let savedTheme='ink-gold';try{savedTheme=localStorage.getItem('maimunur-color-theme')||'ink-gold'}catch(e){}
 applyTheme(savedTheme,false);
 const setThemeMenu=(open)=>{themeMenu.hidden=!open;themeToggle.setAttribute('aria-expanded',String(open));};
 themeToggle.addEventListener('click',e=>{e.stopPropagation();setThemeMenu(themeMenu.hidden)});
 themeOptions.forEach(option=>option.addEventListener('click',()=>{applyTheme(option.dataset.themeChoice);setThemeMenu(false)}));
 document.addEventListener('click',e=>{if(!e.target.closest('.theme-picker'))setThemeMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!themeMenu.hidden){setThemeMenu(false);themeToggle.focus()}});
 // Keep content visible by default; animation is an enhancement, not a requirement.
 const revealItems=$$('.reveal');
 if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0.01});
   revealItems.forEach(el=>observer.observe(el));
 }else{revealItems.forEach(el=>el.classList.add('visible'));}
 $$('.filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$$('.project-card').forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter})}));
 const projects=[
  {title:'One title. Real impact.',before:'59',after:'2,702',period:'June 2 – July 27, 2026',desc:'A title-focused optimization case study. The supplied YouTube Studio screenshots compare June 2–29 with June 30–July 27, 2026, showing views increasing from 59 to 2,702. The visible evidence also records watch time rising to 92.3 hours and 29 subscribers in the after period.',image:'assets/case-study-01-title-optimization.webp',alt:'Case study 1: YouTube Studio screenshots before and after title optimization. Views went from 59 to 2,702; the after period shows 92.3 watch hours and 29 subscribers.'},
  {title:'One video. Better signals.',before:'504',after:'15,345',period:'April 7 – June 1, 2026',desc:'A video SEO optimization case study. The supplied YouTube Studio screenshots compare April 7–May 4 with May 5–June 1, 2026, showing views increasing from 504 to 15,345. The graphic states that the work focused on SEO optimization, with no new content and no paid ads.',image:'assets/case-study-02-video-seo.webp',alt:'Case study 2: YouTube Studio screenshots before and after video SEO. Views went from 504 to 15,345; the after period shows 579.8 watch hours and 78 subscribers.'},
  {title:'From 986 to 11,081.',before:'986',after:'11,081',period:'April 26 – June 21, 2026',desc:'A metadata optimization case study. The supplied screenshots compare April 26–May 23 with May 25–June 21, 2026. The stated scope is title, tags and description optimization. Views increased from 986 to 11,081, while the after screenshot records 452.9 watch hours and 66 subscribers.',image:'assets/case-study-03-metadata-optimization.webp',alt:'Case study 3: YouTube Studio screenshots before and after title, tags and description optimization. Views went from 986 to 11,081; the after period shows 452.9 watch hours and 66 subscribers.'},
  {title:'28 days. Better visibility.',before:'104',after:'4,712',period:'August 7 – October 2, 2026',desc:'A video SEO optimization case study. The supplied screenshots compare August 7–September 3 with September 5–October 2, 2026, showing views increasing from 104 to 4,712. The after screenshot also records 39.6 watch hours and 48 subscribers.',image:'assets/case-study-04-video-seo.webp',alt:'Case study 4: YouTube Studio screenshots before and after video SEO. Views went from 104 to 4,712; the after period shows 39.6 watch hours and 48 subscribers.'},
  {title:'From 1,124 to 13,215 views.',before:'1,124',after:'13,215',period:'October 11 – December 5, 2026',desc:'A video metadata optimization case study. The supplied YouTube Studio screenshots compare October 11–November 7 with November 8–December 5, 2026. Views increased from 1,124 to 13,215. The after-period screenshot also records 538.4 watch hours and 72 subscribers. The stated optimization scope is title, tags and description; this comparison documents the change across the displayed periods and does not by itself establish that metadata changes were the only contributing factor.',image:'assets/case-study-05-video-seo.webp',alt:'Case study 5: YouTube Studio screenshots before and after title, tags and description optimization. Views went from 1,124 to 13,215; the after period shows 538.4 watch hours and 72 subscribers.'},
  {title:'From 298 to 7,962 views.',before:'298',after:'7,962',period:'September 2 – October 27, 2026',desc:'A title and keyword research case study. The supplied YouTube Studio screenshots compare September 2–29 with September 30–October 27, 2026. Views increased from 298 to 7,962. The after-period screenshot also records 312.5 watch hours and 57 subscribers. The stated optimization scope is title and keyword research; this comparison documents the change across the displayed periods and does not by itself establish that these changes were the only contributing factor.',image:'assets/case-study-06-video-seo.webp',alt:'Case study 6: YouTube Studio screenshots before and after title and keyword research optimization. Views went from 298 to 7,962; the after period shows 312.5 watch hours and 57 subscribers.'}
 ];;
 const modal=$('#projectModal');
 let activeProjectIndex=0;
 const openProject=(index)=>{activeProjectIndex=(index+projects.length)%projects.length;const p=projects[activeProjectIndex];$('#modalKicker').textContent='CASE STUDY 0'+(activeProjectIndex+1);$('#modalTitle').textContent=p.title;$('#modalNumbers').innerHTML=`<div><span>BEFORE</span><br><strong>${p.before}</strong></div><b style="color:var(--teal)">→</b><div><span>AFTER</span><br><strong>${p.after}</strong></div>`;$('#modalDescription').textContent=p.desc;const oldImg=$('#modalEvidence');if(oldImg)oldImg.remove();const evidence=document.createElement('img');evidence.id='modalEvidence';evidence.src=p.image;evidence.alt=p.alt;evidence.style='width:100%;height:auto;max-height:300px;object-fit:contain;background:#fff;margin:8px 0 18px';$('#modalDescription').after(evidence);const nextIndex=(activeProjectIndex+1)%projects.length;$('#modalNext').textContent='Next: Case Study 0'+(nextIndex+1)+' →';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';};
 $$('.project-card').forEach(card=>card.addEventListener('click',()=>openProject(Number(card.dataset.project))));
 $('#modalNext')?.addEventListener('click',()=>openProject(activeProjectIndex+1));
 const closeModal=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''};$$('[data-close]').forEach(el=>el.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closePackage();closeCustomService();closeService();closeProcess()}});$('#modalCta').addEventListener('click',closeModal);


 // Central YouTube SEO logo opens the complete optimization overview.
 const youtubeCoreModal=$('#youtubeSeoCoreModal');
 const openYoutubeCore=()=>{if(!youtubeCoreModal)return;youtubeCoreModal.classList.add('open');youtubeCoreModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';youtubeCoreModal.querySelector('.service-modal-panel')?.scrollTo(0,0);};
 const closeYoutubeCore=()=>{youtubeCoreModal?.classList.remove('open');youtubeCoreModal?.setAttribute('aria-hidden','true');document.body.style.overflow='';};
 $('#youtubeSeoCoreOpen')?.addEventListener('click',openYoutubeCore);
 $$('[data-youtube-core-close]').forEach(el=>el.addEventListener('click',closeYoutubeCore));
 $('#youtubeSeoCoreQuote')?.addEventListener('click',closeYoutubeCore);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeYoutubeCore();});

 // Service detail modals — each card opens a focused scope, process and relevant proof.
 const serviceDetails=[
  {title:'Search Intent & Keyword Research',intro:'Build a research-led keyword direction around what your target viewers are actively searching for. The goal is relevance and discoverability—not keyword volume in isolation.',included:['Niche and audience search-intent research','Primary, secondary and long-tail keyword discovery','Keyword relevance and competition review','Topic clustering and video-to-keyword mapping','Search opportunity prioritization','Actionable keyword recommendations'],best:'Creators and brands planning new videos, entering a competitive niche, or trying to attract a more relevant audience through YouTube Search.',process:'I clarify the channel and audience, research real search behaviour, assess competing results, then deliver a prioritized keyword and topic map.',proof:5},
  {title:'Video Metadata Optimization',intro:'Give each video a clearer search position with metadata that connects the topic, viewer intent and content promise.',included:['Search-focused title refinement','Description structure and keyword placement','Relevant tags and supporting metadata','Primary and secondary keyword alignment','Hashtag and chapter recommendations where relevant','Final metadata quality check'],best:'Creators with published videos that need stronger search targeting, clearer positioning and more consistent metadata.',process:'I review the video and target audience, validate the keyword direction, optimize the metadata, and check that the title and description accurately reflect the content.',proof:4},
  {title:'Channel SEO & Content Positioning',intro:'Create a more coherent channel-wide topic signal so viewers can understand the channel and its content themes more easily.',included:['Channel niche and positioning review','Channel description and keyword alignment','Playlist and topic organization recommendations','Existing video topic consistency review','Content gap and discovery opportunity review','Channel-level SEO action plan'],best:'Creators and growing brands with multiple videos who want a more consistent channel identity and a structured organic discovery approach.',process:'I assess the channel as a whole, identify positioning and organization gaps, then prioritize improvements across channel elements and video topics.',proof:3},
  {title:'YouTube Channel Audit',intro:'Understand what is helping—or limiting—your channel’s organic discoverability, then get a practical plan for what to improve first.',included:['Channel and video SEO health review','Metadata and keyword targeting assessment','Competitor and content-gap review','Search visibility and traffic-source observations','Prioritized issue list','Actionable audit recommendations'],best:'Channel owners who want an independent review before investing in ongoing optimization or publishing more content.',process:'I review the channel and available analytics, document the main opportunities, then present recommendations in priority order.',proof:2},
  {title:'YouTube Channel Setup',intro:'Establish a clear, search-aware foundation for a new or repositioned YouTube channel.',included:['Channel name and positioning guidance','About section and channel description optimization','Channel keyword recommendations','Playlist and section structure','Visual and content organization recommendations','Launch-ready SEO checklist'],best:'New creators, businesses launching a YouTube presence, or existing channels preparing for a focused repositioning.',process:'I learn the channel goals and audience, define the positioning, then organize the core channel elements into a clear setup plan.',proof:0},
  {title:'SEO & Content Marketing',intro:'Connect keyword research with a practical content plan that supports consistent organic discovery over time.',included:['Audience and topic opportunity research','Content gap identification','Search-led video topic planning','Keyword-to-content mapping','Publishing priority recommendations','Performance review and next-step insights'],best:'Creators and brands looking for a repeatable content direction rather than isolated video-by-video optimization.',process:'I combine audience intent, competitor research and channel priorities to shape a content roadmap, then use available performance data to refine it.',proof:1}
 ];

 // Core Expertise: six focused service details with an in-place Next flow.
 const coreExpertiseDetails=[
  {title:'Video SEO',intro:'Improve how each video is positioned for relevant discovery by aligning its topic, metadata and presentation with the audience it is meant to reach.',included:['Video topic and audience review','Search-focused title recommendations','Description and metadata optimization','Relevant keyword alignment','Competitor positioning review','Actionable video-level SEO recommendations'],best:'Creators and businesses who want existing or upcoming videos to reach a more relevant audience through YouTube Search.'},
  {title:'Keyword Research',intro:'Find search terms and topic opportunities based on real audience intent, relevance and the competitive landscape—not search volume alone.',included:['Primary and secondary keyword discovery','Long-tail search phrase research','Search-intent analysis','Keyword difficulty and relevance review','Competitor keyword and topic research','Prioritized keyword map'],best:'Channels planning new videos, targeting a niche or improving the relevance of their existing content.'},
  {title:'Metadata Strategy',intro:'Build clear, consistent metadata that communicates each video’s subject accurately and supports stronger search relevance.',included:['SEO title writing and refinement','Description structure and keyword placement','Relevant tags and supporting metadata','Hashtag and chapter suggestions where suitable','Title-description-content consistency check','Metadata optimization recommendations'],best:'Creators with published videos that need clearer packaging and more intentional metadata.'},
  {title:'Search Intent',intro:'Understand what viewers actually want when they search, then match video topics and messaging to that intent.',included:['Audience query analysis','Informational, comparison and action intent mapping','Search-result review','Topic-to-intent matching','Content gap identification','Intent-led content recommendations'],best:'Creators and brands who attract the wrong viewers or struggle to choose topics that match audience needs.'},
  {title:'Channel Positioning',intro:'Clarify what a channel is about, who it serves and why its content matters, creating a more coherent channel-wide identity.',included:['Niche and audience positioning review','Channel description and keyword alignment','Content theme assessment','Playlist and topic structure recommendations','Competitor positioning review','Channel SEO action plan'],best:'New or growing channels and established creators preparing to sharpen their niche or brand direction.'},
  {title:'Performance Analysis',intro:'Use available YouTube analytics to understand what is working, where discovery is coming from and which improvements deserve priority.',included:['YouTube Studio performance review','Views and traffic-source analysis','Search-term and audience observations','Video-level performance comparison','Optimization opportunity identification','Practical next-step recommendations'],best:'Creators who want to make informed decisions from channel data instead of relying on guesswork.'},
 ];
 const coreModal=$('#coreExpertiseModal'); let activeCoreExpertiseIndex=0;
 const openCoreExpertise=(index)=>{
  if(!coreModal)return;
  activeCoreExpertiseIndex=(index+coreExpertiseDetails.length)%coreExpertiseDetails.length;
  const d=coreExpertiseDetails[activeCoreExpertiseIndex];
  $('#coreExpertiseTitle').textContent=d.title; $('#coreExpertiseIntro').textContent=d.intro;
  const list=$('#coreExpertiseIncluded'); list.replaceChildren(...d.included.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));
  $('#coreExpertiseBestFor').textContent=d.best;
  $('#coreExpertiseNext').textContent='Next: '+coreExpertiseDetails[(activeCoreExpertiseIndex+1)%coreExpertiseDetails.length].title+' →';
  const quote=$('#coreExpertiseQuote'); quote.onclick=()=>{
   const sel=$('#contactForm select[name=service]'); if(sel){const opt=[...sel.options].find(o=>o.text.toLowerCase().includes(d.title.toLowerCase())); if(opt)sel.value=opt.value;else sel.value='Other / not sure yet';}
   const msg=$('#contactForm textarea[name=message]'); if(msg)msg.value='I am interested in: '+d.title+'. Please share the scope and a quote.';
   closeCoreExpertise();
  };
  coreModal.querySelector('.service-modal-panel').scrollTop=0;
  coreModal.classList.add('open');coreModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 };
 const closeCoreExpertise=()=>{coreModal?.classList.remove('open');coreModal?.setAttribute('aria-hidden','true');document.body.style.overflow='';};
 $$('.core-skill-card[data-core-skill]').forEach(card=>{
  const activate=()=>openCoreExpertise(Number(card.dataset.coreSkill));
  card.addEventListener('click',activate);
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});
 });
 $('#coreExpertiseNext')?.addEventListener('click',()=>openCoreExpertise(activeCoreExpertiseIndex+1));
 $('#youtubeSeoCoreNext')?.addEventListener('click',()=>{closeYoutubeCore();openCoreExpertise(0);});
 $$('[data-core-close]').forEach(el=>el.addEventListener('click',closeCoreExpertise));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCoreExpertise();});

 const serviceModal=$('#serviceModal');
 // Service artwork supplied for each matching service. Each modal pairs this visual with its existing case-study evidence.
 const serviceArtwork=[
  {image:'assets/service-01-search-intent-keyword-research.webp',alt:'Search Intent and Keyword Research service overview'},
  {image:'assets/service-02-video-metadata-optimization.webp',alt:'Video Metadata Optimization service overview'},
  {image:'assets/service-03-channel-seo-content-positioning.webp',alt:'Channel SEO and Content Positioning service overview'},
  {image:'assets/service-04-youtube-channel-audit.webp',alt:'YouTube Channel Audit service overview'},
  {image:'assets/service-05-youtube-channel-setup.webp',alt:'YouTube Channel Setup service overview'},
  {image:'assets/service-06-seo-content-marketing.webp',alt:'SEO and Content Marketing service overview'}
 ];
 const serviceProofs=[
  {metric:'59 → 2,702 views',label:'Title optimization · Case Study 01',image:'assets/case-study-01-title-optimization.webp',project:0},
  {metric:'504 → 15,345 views',label:'SEO optimization · Case Study 02',image:'assets/case-study-02-video-seo.webp',project:1},
  {metric:'986 → 11,081 views',label:'Title, tags & description · Case Study 03',image:'assets/case-study-03-metadata-optimization.webp',project:2},
  {metric:'104 → 4,712 views',label:'SEO optimization · Case Study 04',image:'assets/case-study-04-video-seo.webp',project:3},
  {metric:'1,124 → 13,215 views',label:'Title, tags & description optimization · Case Study 05',image:'assets/case-study-05-video-seo.webp',project:4},
  {metric:'298 → 7,962 views',label:'Title & keyword research optimization · Case Study 06',image:'assets/case-study-06-video-seo.webp',project:5}
 ];
 // Preload and decode all service and case-study artwork before a service modal is shown.
 const serviceImageReady=serviceArtwork.concat(serviceProofs).map(({image})=>{
  const preload=new Image();
  preload.decoding='async';
  preload.src=image;
  return preload.decode().catch(()=>{});
 });
 const openService=async(index)=>{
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
   const artwork=serviceArtwork[index];
   proof.innerHTML='<strong>'+p.metric+'</strong><p>'+p.label+'</p><a href="#work" data-proof-project="'+p.project+'">VIEW CASE STUDY ↗</a><div class="service-proof-gallery"><figure class="service-proof-item service-artwork-item"><img src="'+artwork.image+'" alt="'+artwork.alt+'" loading="eager" decoding="async"><figcaption>SERVICE OVERVIEW</figcaption></figure><figure class="service-proof-item service-evidence-item"><img src="'+p.image+'" alt="'+p.label+' analytics evidence" loading="eager" decoding="async"><figcaption>CASE STUDY EVIDENCE</figcaption></figure></div>';
   proof.querySelector('[data-proof-project]').addEventListener('click',()=>{
    closeService();
    const card=$('.project-card[data-project="'+p.project+'"]');
    card?.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(()=>card?.click(),450);
   });
  }
  const quote=$('#serviceModalQuote');
  quote.href='#contact';
  quote.onclick=()=>{
   const formOptions=[
    'Keyword and search intent research',
    'Title & metadata optimization',
    'Channel SEO strategy',
    'Video SEO audit',
    'YouTube Channel Setup',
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
  // Wait for the actual SERVICE OVERVIEW image in the popup to finish decoding,
  // not only its separate preload copy, so it cannot appear as a white placeholder.
  const overviewImage=proof.querySelector('.service-artwork-item img');
  const overviewImageReady=overviewImage?overviewImage.decode().catch(()=>{}):Promise.resolve();
  await Promise.all([serviceImageReady[index],serviceImageReady[index+6],overviewImageReady]);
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

 // Service package detail popups — one controller for YouTube SEO and Thumbnail Design.
 const packageData={
  0:{title:'Trial Project',price:'$30',label:'YOUTUBE SEO PACKAGE',meta:['2 videos · one-time','≈ $15 per video'],items:['Complete SEO optimization of 2 videos','Keyword research and search intent targeting','Optimized titles and descriptions','Tags and metadata optimization','See the real improvement before you commit']},
  1:{title:'Basic Package',price:'$120',label:'YOUTUBE SEO PACKAGE',meta:['10 videos · weekly','≈ $12 per video'],items:['Keyword research and search intent targeting','Optimized titles and descriptions','Tags and metadata optimization','Thumbnail keyword alignment']},
  2:{title:'Premium Package',price:'$300',label:'YOUTUBE SEO PACKAGE',meta:['30 videos · monthly','≈ $10 per video'],items:['30 videos a month: your best older videos (to revive their reach) plus all new uploads','Channel description and keyword optimization','Playlist organization and SEO','Full video library audit and optimization','Suggested-video and related-content targeting','Ongoing keyword tracking and performance monitoring','Priority support and a monthly strategy call'],branding:['Logo and channel banner design','Channel trailer and About section','Consistent colors and fonts with a simple brand guide']},
  3:{title:'Trial',price:'$12',label:'THUMBNAIL DESIGN PACKAGE',meta:['2 thumbnails · one-time','≈ $6 per thumbnail'],items:['2 custom thumbnails for your videos','Clear, readable text and strong color contrast','Ready to upload to YouTube','See the quality before you commit'],note:'If you want any changes to this package, we can make them.'},
  4:{title:'Weekly',price:'$40',label:'THUMBNAIL DESIGN PACKAGE',meta:['10 thumbnails · weekly','≈ $4 per thumbnail'],items:['10 custom thumbnails every week','One consistent style across all thumbnails','Clear, readable text and strong color contrast','Ready to upload to YouTube'],note:'If you want any changes to this package, we can make them.'},
  5:{title:'Monthly',price:'$100',label:'THUMBNAIL DESIGN PACKAGE',meta:['30 thumbnails · monthly','≈ $3.33 per thumbnail'],items:['30 custom thumbnails every month','One consistent style across the whole month','Clear, readable text and strong color contrast','Ready to upload to YouTube','Best price per thumbnail'],note:'If you want any changes to this package, we can make them.'}
 };
 const packageModal=$('#packageModal');
 const packageNext=$('#packageModalBudgetCta');
 let activePackageIndex=0;
 const packageNextIndex={0:1,1:2,2:0,3:4,4:5,5:3};
 const packageNextLabels={0:'Next: Basic Package→',1:'Next: Premium Package→',2:'Next: Trial Project→',3:'Next: Weekly→',4:'Next: Monthly→',5:'Next: Trial→'};
 const closePackage=()=>{packageModal?.classList.remove('open');packageModal?.setAttribute('aria-hidden','true');document.body.style.overflow=''};
 const openPackage=(index)=>{
  const d=packageData[index];if(!d||!packageModal)return;
  activePackageIndex=index;
  $('#packageModalKicker').textContent=d.label;
  $('#packageModalTitle').textContent=d.title+' — '+d.price;
  $('#packageModalDescription').textContent='Here is what is included in this package.';
  const content=$('#packageDetailContent');content.replaceChildren();
  const meta=document.createElement('div');meta.className='package-meta';
  d.meta.forEach((value,i)=>{const item=document.createElement('span');item.textContent=value;if(i===1)item.classList.add('package-rate');meta.append(item)});
  const heading=document.createElement('h3');heading.textContent='What is included';
  const list=document.createElement('ul');d.items.forEach(value=>{const li=document.createElement('li');li.textContent=value;list.append(li)});
  content.append(meta,heading,list);
  if(d.branding){const subhead=document.createElement('h3');subhead.className='package-subhead';subhead.textContent='Channel Branding included';const brandingList=document.createElement('ul');d.branding.forEach(value=>{const li=document.createElement('li');li.textContent=value;brandingList.append(li)});content.append(subhead,brandingList)}
  $('#packageModalScope').textContent=d.note||'Have a specific budget or a bigger project? Prices are open to discussion.';
  const cta=$('#packageModalCta');cta.textContent='Order Now ↗';cta.dataset.package=(index<3?'YouTube SEO — ':'Thumbnail Design — ')+d.title;
  if(packageNext){packageNext.textContent=packageNextLabels[index];packageNext.dataset.currentPackage=String(index)}
  packageModal.classList.add('open');packageModal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 };
 $$('[data-package-card]').forEach(card=>{
  const activate=()=>openPackage(Number(card.dataset.packageCard));
  card.addEventListener('click',activate);
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
 });
 packageNext?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const next=packageNextIndex[activePackageIndex];if(next!==undefined)openPackage(next)});
 $$('[data-package-close]').forEach(el=>el.addEventListener('click',closePackage));
 $('#packageModalCta')?.addEventListener('click',()=>{
  const requested=$('#packageModalCta').dataset.package;
  const service=$('#contactForm select[name=service]');const message=$('#contactForm textarea[name=message]');
  if(service){service.value=requested.startsWith('Thumbnail Design')?'Thumbnail Design':'YouTube SEO — Video Optimization'};
  if(message)message.value='I would like to order '+requested+'. Please share the next steps.';
  closePackage();
 });
 // Custom Quote service data restored from the supplied original source.
 const customServiceDetails=[
  {title:'Video Editing',desc:'Turn raw footage into clear, engaging videos with clean cuts, pacing, transitions, audio balancing and polished finishing—ready for your chosen platform.',scope:'Typical scope: footage review, editing, basic audio and colour correction, and export in the agreed format.'},
  {title:'Facebook Ads',desc:'Plan and manage targeted Facebook campaigns to reach relevant audiences, test creative directions and generate leads, enquiries or sales.',scope:'Typical scope: campaign strategy, audience setup, ad configuration, monitoring and performance reporting. Ad spend is separate.'},
  {title:'Google Ads',desc:'Reach people actively searching for your products or services through structured Google Search campaigns and focused keyword targeting.',scope:'Typical scope: keyword and intent research, campaign setup, ad copy, conversion tracking guidance and optimization. Ad spend is separate.'},
  {title:'Instagram Promotion',desc:'Strengthen your Instagram visibility with a promotion plan built around your audience, content themes and campaign goals.',scope:'Typical scope: content and audience direction, campaign planning, promotion setup and performance review. Paid media budget is separate.'},
  {title:'Product Promotion',desc:'Present your product to the right audience through a focused promotional strategy, clear messaging and coordinated digital content.',scope:'Typical scope: product positioning, audience research, promotional content direction, channel selection and campaign planning.'},
  {title:'Channel Branding',desc:'Build a consistent, recognizable channel identity that communicates your niche and value clearly across your YouTube presence.',scope:'Typical scope: channel positioning, visual direction, banner and profile guidance, content presentation and brand consistency.'},
  {title:'Business Growth',desc:'Identify practical digital growth opportunities and create an action plan connecting audience research, content, visibility and measurable business goals.',scope:'Typical scope: growth review, opportunity mapping, channel recommendations, priorities and an execution roadmap.'},
  {title:'Social Media Marketing',desc:'Create a coordinated social media approach to improve brand presence, publish with purpose and build stronger audience relationships.',scope:'Typical scope: platform strategy, content planning, publishing direction, audience engagement guidance and reporting.'},
  {title:'Email Marketing',desc:'Use relevant, well-structured email communication to nurture subscribers, share useful updates and support customer journeys.',scope:'Typical scope: campaign planning, audience segmentation guidance, email copy, sequence structure and performance review.'}
 ];
 // Custom Quote uses its own modal and controls; it never touches the package modal.
 const customModal=$('#customServiceModal');
 let activeCustomServiceIndex=0;
 const closeCustomService=()=>{customModal?.classList.remove('open');customModal?.setAttribute('aria-hidden','true');document.body.style.overflow=''};
 const showCustomService=(index)=>{
  activeCustomServiceIndex=(index+customServiceDetails.length)%customServiceDetails.length;
  const d=customServiceDetails[activeCustomServiceIndex];
  if(!d||!customModal)return;
  $('#customServiceModalKicker').textContent='OTHER SERVICES · CUSTOM QUOTE';
  $('#customServiceModalTitle').textContent=d.title;
  $('#customServiceModalDescription').textContent=d.desc;
  $('#customServiceModalScope').textContent=d.scope;
  const cta=$('#customServiceModalCta');
  cta.dataset.package=d.title+' — Custom Quote';
  cta.textContent='Get a Quote ↗';
  $('#customServiceModalNext').textContent=`Next: ${customServiceDetails[(activeCustomServiceIndex+1)%customServiceDetails.length].title} →`;
  customModal.classList.add('open');
  customModal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
 };
 $$('.custom-service-card').forEach(card=>card.addEventListener('click',e=>{e.preventDefault();const index=Number(card.dataset.customService);if(!customServiceDetails[index]||!customModal)return;showCustomService(index);}));
 $('#customServiceModalNext')?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();showCustomService(activeCustomServiceIndex+1);});
 $$('[data-custom-service-close]').forEach(el=>el.addEventListener('click',closeCustomService));
 $('#customServiceModalCta')?.addEventListener('click',()=>{const requested=$('#customServiceModalCta').dataset.package;const service=$('#contactForm select[name=service]');const message=$('#contactForm textarea[name=message]');if(service){const lead=requested.split('—')[0].trim().toLowerCase();const option=[...service.options].find(o=>o.text.toLowerCase().includes(lead));service.value=option?option.value:'Other / not sure yet';}if(message)message.value=`I'm interested in: ${requested}. Please share the scope and a custom quote.`;closeCustomService();});
 $('#packageModalCta')?.addEventListener('click',()=>{const requested=$('#packageModalCta').dataset.package;const service=$('#contactForm select[name=service]');const message=$('#contactForm textarea[name=message]');if(service){const lead=requested.split('—')[0].trim().toLowerCase();const option=[...service.options].find(o=>o.text.toLowerCase().includes(lead));service.value=option?option.value:'Other / not sure yet';}if(message)message.value=`I'm interested in: ${requested}. Please share the scope and a custom quote.`;closePackage();});

 // Pricing cards preselect the requested service in the contact form.
 $$('.package-cta,[data-package]').forEach(link=>link.addEventListener('click',()=>{
   const requested=link.dataset.package;
   const service=$('#contactForm select[name=service]');
   const message=$('#contactForm textarea[name=message]');
   if(service){const option=[...service.options].find(o=>o.text.toLowerCase().includes(requested.split('—')[0].trim().toLowerCase()));if(option)service.value=option.value;else service.value='Other / not sure yet';}
   if(message && requested && !message.value)message.value=`I'm interested in: ${requested}. Please share the scope and a custom quote.`;
 }));
 // Contact details are managed centrally in config.js.
 const email=(config.email||'').trim();
 const whatsapp=(config.whatsapp||'').replace(/\D/g,'');
 const form=$('#contactForm');
 if(email){
   form.action=`https://formsubmit.co/${encodeURIComponent(email)}`;
   form.method='POST';
   $$('[data-contact-email]').forEach(a=>{a.href=`mailto:${email}`;a.textContent=email;});
 }
 $$('[data-contact-whatsapp]').forEach(a=>{
   if(whatsapp){a.href=`https://wa.me/${whatsapp}`;a.target='_blank';a.rel='noopener noreferrer';}
 });
 const socialProfiles=['linkedin','instagram','facebook','upwork','fiverr'];
 socialProfiles.forEach(platform=>{
   const url=(config[platform]||'').trim();
   $$(`[data-social="${platform}"]`).forEach(a=>{
     if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';}
     else {a.removeAttribute('href');a.setAttribute('aria-disabled','true');}
   });
 });
 const wa=$('#whatsappLink');
 if(wa){if(whatsapp){wa.href=`https://wa.me/${whatsapp}`;wa.target='_blank';wa.rel='noopener noreferrer';wa.title='Chat on WhatsApp';}else{wa.href='#contact';wa.title='Add your WhatsApp number in config.js';}}
 // ---- Contact form sending (AJAX with visible status + guaranteed fallback) ----
 // Order: Web3Forms (if config.web3formsKey is set) -> FormSubmit AJAX -> mailto fallback.
 if (form) {
   const status = $('#formStatus');
   const btn = form.querySelector('.submit-btn');
   const btnLabel = btn ? btn.innerHTML : '';
   const defaultStatus = status ? status.innerHTML : '';
   const setStatus = (msg, type) => {
     if (!status) return;
     status.textContent = msg;
     status.style.color = type === 'ok' ? '#7be0a4' : type === 'err' ? '#ff9a8a' : '';
   };
   const mailtoFallback = (data) => {
     const body = `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\n\n${data.message}`;
     window.location.href = `mailto:${email}?subject=${encodeURIComponent('New project inquiry')}&body=${encodeURIComponent(body)}`;
   };
   form.addEventListener('submit', async (e) => {
     e.preventDefault();
     if (!form.reportValidity()) return;
     const fd = new FormData(form);
     if (fd.get('_honey')) return; // bot
     const data = {
       name: (fd.get('name') || '').toString().trim(),
       email: (fd.get('email') || '').toString().trim(),
       service: (fd.get('service') || '').toString(),
       message: (fd.get('message') || '').toString().trim()
     };
     if (btn) { btn.disabled = true; btn.innerHTML = 'Sending… <span>↗</span>'; }
     setStatus('Sending your inquiry…');
     try {
       let res, json = {};
       if (config.web3formsKey) {
         res = await fetch('https://api.web3forms.com/submit', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
           body: JSON.stringify({ access_key: config.web3formsKey, subject: 'New project inquiry from ' + location.hostname,
             from_name: data.name, name: data.name, email: data.email, service: data.service, message: data.message })
         });
         json = await res.json().catch(() => ({}));
         if (!res.ok || json.success === false) throw new Error(json.message || 'Web3Forms error');
       } else {
         if (!email) throw new Error('No email configured');
         res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
           method: 'POST',
           headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
           body: JSON.stringify({ name: data.name, email: data.email, service: data.service, message: data.message,
             _subject: 'New project inquiry from ' + location.hostname, _template: 'table', _captcha: 'false', _replyto: data.email })
         });
         json = await res.json().catch(() => ({}));
         // FormSubmit answers success:"true" (string) or an error message (e.g. not yet activated).
         if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'FormSubmit error');
       }
       form.reset();
       setStatus('Thank you! Your inquiry was sent. I will reply to your email soon.', 'ok');
     } catch (err) {
       console.error('Contact form failed:', err);
       const reason = (err && err.message) ? err.message : 'Network error';
       const hint = /activat/i.test(reason) ? ' (Form needs activation: open the FormSubmit email in Gmail inbox/spam and click Activate.)' : (location.protocol === 'file:' ? ' (Open the site from its https:// link, not from a file.)' : '');
       setStatus('Could not send automatically: ' + reason + hint + ' Opening your email app so the message is not lost.', 'err');
       if (email) setTimeout(() => mailtoFallback(data), 900);
     } finally {
       if (btn) { btn.disabled = false; btn.innerHTML = btnLabel; }
     }
   });
 }

})();


// Touch feedback for cards on devices without hover.
(() => {
  const selector = '.service-card,.process-step,.project-card,.price-card,.custom-service-card,.reference-price-card,.core-skill-card,.review-card,.pricing-gold-panel';
  let active, timer;
  document.addEventListener('pointerdown', e => {
    if(e.pointerType !== 'touch') return;
    const card = e.target.closest(selector);
    if(!card) return;
    if(active) active.classList.remove('card-touch');
    clearTimeout(timer);
    active = card;
    card.classList.add('card-touch');
    timer = setTimeout(() => { card.classList.remove('card-touch'); if(active === card) active = null; }, 700);
  }, {passive:true});
})();
