const destinations=[
{id:'entry',name:'WildSphere Entrance',short:'Welcome hub',emoji:'🌍',label:'WELCOME',desc:'Start your journey through the planet’s remarkable habitats.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/goegap.jpg',credit:'Poly Haven · Goegap HDRI · CC0',creditUrl:'https://polyhaven.com/a/goegap',tag:'Entrance'},
{id:'savanna',name:'African Drylands',short:'Arid scrub · South Africa',emoji:'🌵',label:'DRYLANDS',desc:'Explore the arid landscapes of Goegap Nature Reserve in South Africa.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/klippad_dawn_1.jpg',credit:'Poly Haven · Klippad Dawn 1 HDRI · CC0',creditUrl:'https://polyhaven.com/a/klippad_dawn_1',tag:'Drylands'},
{id:'rainforest',name:'River Forest',short:'Woodland · River',emoji:'🌲',label:'RIVER FOREST',desc:'A 360° forest path beside a river in a natural woodland setting.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/river_walk_2.jpg',credit:'Poly Haven · River Walk 2 HDRI · CC0',creditUrl:'https://polyhaven.com/a/river_walk_2',tag:'River Forest'},
{id:'ocean',name:'Ocean World',short:'Marine · Blue planet',emoji:'🐋',label:'MARINE',desc:'Explore the vast blue world and the life beneath its surface.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/simons_town_harbour.jpg',credit:'Poly Haven · Simon’s Town Harbour HDRI · CC0',creditUrl:'https://polyhaven.com/a/simons_town_harbour',tag:'Ocean'},
{id:'arctic',name:'Arctic Realm',short:'Polar · Ice and snow',emoji:'❄️',label:'POLAR',desc:'A stark, icy habitat shaped by cold, wind and seasonal light.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/snowy_field.jpg',credit:'Poly Haven · Snowy Field HDRI · CC0',creditUrl:'https://polyhaven.com/a/snowy_field',tag:'Arctic'},
{id:'wetlands',name:'Wetlands',short:'Water · Marshes',emoji:'🪷',label:'WETLAND',desc:'Discover the rich life supported by marshes, rivers and shallow waters.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/sterkspruit_falls.jpg',credit:'Poly Haven · Sterkspruit Falls HDRI · CC0',creditUrl:'https://polyhaven.com/a/sterkspruit_falls',tag:'Wetlands'},
{id:'mountains',name:'Mountain Wilds',short:'Alpine · High altitude',emoji:'🏔️',label:'ALPINE',desc:'Visit high-altitude landscapes and their resilient wildlife.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/alps_field.jpg',credit:'Poly Haven · Alps Field HDRI · CC0',creditUrl:'https://polyhaven.com/a/alps_field',tag:'Mountains'}];
let viewer;let active='entry';
let guidedTourTimer=null;
let guidedTourIndex=0;
const guidedTourIntervalMs=18000;
function updateGuidedTourStatus(message){
 const node=document.getElementById('guidedTourStatus');
 if(node)node.textContent=message;
 const button=document.getElementById('guidedTourToggle');
 if(button)button.textContent=guidedTourTimer?'Pause guided tour':'Start guided tour';
}
function pauseGuidedTour(message='Guided tour paused.'){
 if(guidedTourTimer){clearInterval(guidedTourTimer);guidedTourTimer=null;}
 updateGuidedTourStatus(message);
}
function advanceGuidedTour(){
 guidedTourIndex=(destinations.findIndex(item=>item.id===active)+1)%destinations.length;
 go(destinations[guidedTourIndex].id,true);
 updateGuidedTourStatus('Guided stop '+(guidedTourIndex+1)+' of '+destinations.length+': '+destinations[guidedTourIndex].name+'. Next stop in 18 seconds.');
}
function toggleGuidedTour(){
 if(guidedTourTimer){pauseGuidedTour('Guided tour paused. Select Start to continue.');return;}
 if(!viewer){updateGuidedTourStatus('The 360° viewer is unavailable, so the guided tour cannot start.');return;}
 guidedTourIndex=destinations.findIndex(item=>item.id===active);
 updateGuidedTourStatus('Guided tour started. You are at '+destinations[guidedTourIndex].name+'. The next habitat opens in 18 seconds.');
 guidedTourTimer=setInterval(advanceGuidedTour,guidedTourIntervalMs);
}
function buildCards(){const root=document.getElementById('sceneCards');root.innerHTML=destinations.map(d=>'<button class="scene-card '+(d.id===active?'active':'')+'" data-scene="'+d.id+'"><span class="scene-emoji">'+d.emoji+'</span><h3>'+d.name+'</h3><p>'+d.short+'</p></button>').join('');root.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.scene)))}
function go(id,fromTour=false){
 const d=destinations.find(x=>x.id===id);if(!d)return;
 if(!fromTour&&guidedTourTimer)pauseGuidedTour('Guided tour paused because you selected a different habitat.');
 active=id;
 if(viewer&&viewer.loadScene)viewer.loadScene(id);
 document.getElementById('sceneTag').textContent='WILDSphere · '+d.tag;
 document.querySelector('.scene-label').textContent=d.label;
 document.querySelector('.scene-info h2').textContent=d.name;
 document.querySelector('.scene-info p:last-child').textContent=d.desc;
 buildCards();
 if(fromTour)updateGuidedTourStatus('Guided stop '+(destinations.findIndex(item=>item.id===id)+1)+' of '+destinations.length+': '+d.name+'.');
}
function init(){
 const root=document.getElementById('pano');
 const status=document.createElement('div');
 status.id='panoStatus';status.className='pano-status';status.textContent='Loading 360° panorama…';
 document.querySelector('.viewer-wrap')?.appendChild(status);
 const setStatus=(message)=>{status.textContent=message;status.classList.remove('hidden');};
 buildCards();
 document.getElementById('scenePrev')?.addEventListener('click',()=>go(destinations[(destinations.findIndex(x=>x.id===active)-1+destinations.length)%destinations.length].id));
 document.getElementById('sceneNext')?.addEventListener('click',()=>go(destinations[(destinations.findIndex(x=>x.id===active)+1)%destinations.length].id));
 document.getElementById('guidedTourToggle')?.addEventListener('click',toggleGuidedTour);
 document.getElementById('guidedTourNext')?.addEventListener('click',()=>{
  if(!viewer){updateGuidedTourStatus('The 360° viewer is unavailable.');return;}
  if(guidedTourTimer)pauseGuidedTour('Guided tour paused for manual navigation.');
  advanceGuidedTour();
 });
 document.getElementById('immersiveMenuToggle')?.addEventListener('click',()=>document.querySelector('.immersive-nav')?.classList.toggle('open'));
 document.getElementById('zooAnimalClose')?.addEventListener('click',closeZooAnimal);
 document.getElementById('zooAnimalPrev')?.addEventListener('click',()=>changeZooAnimal(-1));
 document.getElementById('zooAnimalNext')?.addEventListener('click',()=>changeZooAnimal(1));
 document.getElementById('zooAnimalModal')?.addEventListener('click',e=>{if(e.target.id==='zooAnimalModal')closeZooAnimal();});
 document.addEventListener('keydown',e=>{if(document.getElementById('zooAnimalModal')?.classList.contains('open')){if(e.key==='Escape')closeZooAnimal();if(e.key==='ArrowLeft')changeZooAnimal(-1);if(e.key==='ArrowRight')changeZooAnimal(1);}});
 const credits=document.createElement('p');credits.className='panorama-credits';
 credits.innerHTML='Panorama sources: '+destinations.filter(d=>d.credit).map(d=>'<a href="'+d.creditUrl+'" target="_blank" rel="noopener">'+d.tag+' — '+d.credit+'</a>').join(' · ');
 document.querySelector('.habitat-selector')?.appendChild(credits);
 if(!window.pannellum){root.innerHTML='<div class="viewer-fallback">360 viewer library could not load. You can still browse habitat cards and gallery below. Check your internet connection and refresh.</div>';setStatus('Panorama viewer library unavailable.');return;}
 try{
  viewer=window.pannellum.viewer('pano',{default:{firstScene:'entry',sceneFadeDuration:800,autoLoad:true,showControls:false,compass:false,mouseZoom:true,orientationOnByDefault:false},scenes:Object.fromEntries(destinations.map((d,index)=>[d.id,{
   title:d.name,type:'equirectangular',panorama:d.image,
   hotSpots:[{pitch:-7,yaw:(index*47)-120,type:'info',text:'<strong>'+d.name+'</strong><br>'+d.desc+'<br><em>Landscape panorama · habitat learning waypoint</em>'}]
  }]))});
  viewer.on('load',()=>status.classList.add('hidden'));
  viewer.on('error',err=>setStatus('This 360° image could not load. Check connection or try another habitat. '+(typeof err==='string'?err:'Panorama image loading failed.')));
  document.getElementById('zoomIn')?.addEventListener('click',()=>viewer&&viewer.setHfov(Math.max(40,viewer.getHfov()-10)));
  document.getElementById('zoomOut')?.addEventListener('click',()=>viewer&&viewer.setHfov(Math.min(120,viewer.getHfov()+10)));
  document.getElementById('resetView')?.addEventListener('click',()=>{if(viewer){viewer.setYaw(0);viewer.setPitch(0);viewer.setHfov(100);}});
  document.getElementById('fullscreen')?.addEventListener('click',()=>viewer&&viewer.toggleFullscreen());
 }catch(err){root.innerHTML='<div class="viewer-fallback">The 360° viewer could not initialize. Habitat cards and animal gallery are still available.</div>';setStatus('Viewer initialization error: '+err.message);console.error('Pannellum initialization failed',err);}
}
// ------------------------------
// ZOO ANIMAL VIEWING GALLERY
// Loads the real animal records and image URLs from WildSphere API.
// Visitors can open a large animal photo and browse species.
let zooAnimals=[];
let zooViewingIndex=0;
async function loadZooAnimals(){
 const root=document.getElementById('zooAnimalGrid');
 if(!root)return;
 root.innerHTML='<p class="zoo-gallery-loading">Loading animals from the WildSphere animal database…</p>';
 try{
  const result=await window.API.request('/api/animals?page=1&pageSize=100');
  zooAnimals=(result.data||[]).filter(a=>!a.isExtinct&&a.imageUrl).map(a=>({name:a.name||'Wildlife species',scientific:a.scientificName||'',habitat:a.habitat||'Habitat information',category:a.category||'Animal',status:a.conservationStatus||'',image:a.imageUrl,description:a.description||'Explore this animal and learn about its life in the wild.',diet:a.diet||'',facts:Array.isArray(a.interestingFacts)?a.interestingFacts:[]}));
  if(!zooAnimals.length){root.innerHTML='<p class="zoo-gallery-loading">No animal photos are currently available. Visit the Animal Explorer to see all records.</p>';return;}
  root.innerHTML=zooAnimals.map((a,i)=>'<button class="zoo-animal-card" data-zoo-view="'+i+'"><img src="'+escapeZooAttr(a.image)+'" alt="'+escapeZooAttr(a.name)+'" loading="lazy" onerror="this.onerror=null;this.src=\'./assets/animals/placeholder.svg\'"><span class="zoo-animal-card-info"><small>'+escapeZooHtml(a.category)+'</small><strong>'+escapeZooHtml(a.name)+'</strong><em>'+escapeZooHtml(a.scientific)+'</em><span class="zoo-animal-card-cta">VIEW ANIMAL ↗</span></span></button>').join('');
  root.querySelectorAll('[data-zoo-view]').forEach(btn=>btn.addEventListener('click',()=>openZooAnimal(Number(btn.dataset.zooView))));
 }catch(e){root.innerHTML='<p class="zoo-gallery-loading">Animal gallery could not load. Try the Animal Explorer page.</p>';console.error('Zoo animal gallery load failed',e);}
}
function escapeZooHtml(v){return String(v||'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));}
function escapeZooAttr(v){return escapeZooHtml(v).replace(/'/g,'&#39;');}
function openZooAnimal(index){
 zooViewingIndex=index;
 const a=zooAnimals[index];if(!a)return;
 const modal=document.getElementById('zooAnimalModal');
 document.getElementById('zooAnimalModalImage').src=a.image;
 document.getElementById('zooAnimalModalImage').alt=a.name;
 document.getElementById('zooAnimalModalName').textContent=a.name;
 document.getElementById('zooAnimalModalScientific').textContent=a.scientific;
 document.getElementById('zooAnimalModalDescription').textContent=a.description;
 document.getElementById('zooAnimalModalHabitat').textContent=a.habitat;
 document.getElementById('zooAnimalModalDiet').textContent=a.diet||'Not listed';
 document.getElementById('zooAnimalModalStatus').textContent=a.status||'Not listed';
 document.getElementById('zooAnimalModalFact').textContent=a.facts[0]||'Explore this species to learn about its role in the ecosystem.';
 document.getElementById('zooAnimalModalCounter').textContent=(index+1)+' / '+zooAnimals.length;
 modal.classList.add('open');document.body.style.overflow='hidden';
}
function changeZooAnimal(step){if(!zooAnimals.length)return;zooViewingIndex=(zooViewingIndex+step+zooAnimals.length)%zooAnimals.length;openZooAnimal(zooViewingIndex);}
function closeZooAnimal(){const modal=document.getElementById('zooAnimalModal');if(modal){modal.classList.remove('open');document.body.style.overflow='';}}

function initAnimal360(){const frame=document.getElementById('animal360Frame');const choices=document.querySelectorAll('.animal-360-choice');choices.forEach(btn=>btn.addEventListener('click',()=>{choices.forEach(x=>x.classList.remove('active'));btn.classList.add('active');const id=btn.dataset.video,start=btn.dataset.start||'0';frame.src='https://www.youtube-nocookie.com/embed/'+id+'?start='+start+'&rel=0&playsinline=1';document.getElementById('animal360Category').textContent=btn.dataset.category;document.getElementById('animal360Title').textContent=btn.dataset.title;document.getElementById('animal360Description').textContent=btn.dataset.desc;}));}
document.addEventListener('DOMContentLoaded',()=>{init();loadZooAnimals();initAnimal360();});
/* Wildlife intelligence + Street View controls */
(function wildlifeIntelligenceInit(){
 const searchBtn=document.getElementById('wildlifeSearchBtn'),input=document.getElementById('wildlifeSearchInput'),results=document.getElementById('wildlifeResults');
 const mapBtn=document.getElementById('wildlifeMapBtn'),mapQuery=document.getElementById('wildlifeMapQuery'),mapFrame=document.getElementById('wildlifeMapFrame');
 const mapStatus=document.getElementById('wildlifeMapStatus'),mapNext=document.getElementById('wildlifeMapNext'),mapExternal=document.getElementById('wildlifeMapExternal'),zooResults=document.getElementById('wildlifeZooResults');
 const locations=[
  'Singapore Zoo, Singapore','Lucknow Zoological Garden, Lucknow, Uttar Pradesh, India',
  'National Zoological Park, New Delhi, India','Nehru Zoological Park, Hyderabad, Telangana, India',
  'Mysore Zoo, Mysuru, Karnataka, India','Alipore Zoological Garden, Kolkata, West Bengal, India',
  'San Diego Zoo, California, USA','London Zoo, London, UK','Bronx Zoo, New York, USA'
 ];
 let nextLocation=0, lastCoordinates=null;
 function setMapStatus(message){if(mapStatus)mapStatus.textContent=message;}
 async function searchSpecies(){
  const query=input.value.trim();if(!query)return;
  searchBtn.disabled=true;searchBtn.textContent='Searching…';results.innerHTML='<p>Searching iNaturalist and GBIF…</p>';
  try{
   const [inatResult,gbifResult]=await Promise.allSettled([window.API.inatSearch(query),window.API.gbifSearch(query)]);
   const inat=inatResult.status==='fulfilled'?inatResult.value:null;
   const gbif=gbifResult.status==='fulfilled'?gbifResult.value:null;
   const taxa=Array.isArray(inat)?inat:(Array.isArray(inat?.results)?inat.results:Array.isArray(inat?.taxa)?inat.taxa:[]);
   let html=taxa.slice(0,10).map(t=>{
    const scientific=t.name||t.scientific_name||query,common=t.preferred_common_name||t.common_name||t.vernacular_name||'';
    const photo=t.default_photo?.medium_url||t.default_photo?.url||t.image_url||'';
    const id=t.id||t.taxon_id||'';
    return '<article class="wildlife-card">'+(photo?'<img src="'+escapeZooAttr(photo)+'" alt="'+escapeZooAttr(common||scientific)+'" style="width:100%;height:170px;object-fit:cover;border-radius:9px" loading="lazy" onerror="this.style.display=\'none\'">':'')+'<small>'+escapeZooHtml(t.rank||'Taxon')+'</small><h4>'+escapeZooHtml(common||scientific)+'</h4><p><em>'+escapeZooHtml(scientific)+'</em></p><p>iNaturalist taxon: '+escapeZooHtml(id||'—')+'</p>'+(id?'<a target="_blank" rel="noopener" href="https://www.inaturalist.org/taxa/'+encodeURIComponent(id)+'">Open iNaturalist species page ↗</a>':'')+'</article>';
   }).join('');
   if(gbifResult.status==='fulfilled'&&gbif){
    const g=gbif.result||gbif;const name=g.canonicalName||g.scientificName||g.name||query;const key=g.speciesKey||g.taxonKey||g.key||g.usageKey||'';
    html+='<article class="wildlife-card"><small>GBIF TAXONOMY MATCH</small><h4>'+escapeZooHtml(name)+'</h4><p>Rank: '+escapeZooHtml(g.rank||'—')+' · Status: '+escapeZooHtml(g.status||'—')+'</p><p>GBIF taxon key: '+escapeZooHtml(key||'—')+'</p>'+(key?'<a target="_blank" rel="noopener" href="https://www.gbif.org/species/'+encodeURIComponent(key)+'">Open GBIF species page ↗</a>':'')+'</article>';
   }
   const errors=[inatResult,gbifResult].filter(x=>x.status==='rejected');
   results.innerHTML=html||'<p>No results returned. Try the scientific name or a simpler species query.</p>';
   if(errors.length)results.insertAdjacentHTML('beforeend','<p class="wildlife-api-note">Some database sources were unavailable during this search; successful source results are still shown.</p>');
  }catch(err){results.innerHTML='<p>Wildlife search failed: '+escapeZooHtml(err.message)+'</p>';}
  finally{searchBtn.disabled=false;searchBtn.textContent='Search species';}
 }
 if(searchBtn&&input&&results){searchBtn.addEventListener('click',searchSpecies);input.addEventListener('keydown',e=>{if(e.key==='Enter')searchSpecies()});}
 async function openStreetView(location,coordinates=null){
  location=(location||mapQuery?.value||'').trim();if(!location||!mapFrame)return;
  mapBtn.disabled=true;mapBtn.textContent='Locating…';setMapStatus('Resolving location and finding nearby Street View coverage…');
  if(mapExternal){mapExternal.hidden=true;mapExternal.removeAttribute('href');}
  try{
   // Search results can provide coordinates, bypassing geocoder failures.
   let matches=[],lookupError='';
   if(coordinates&&Number.isFinite(Number(coordinates.lat))&&Number.isFinite(Number(coordinates.lon))){
    matches=[{lat:String(coordinates.lat),lon:String(coordinates.lon),display_name:location}];
   }else{
    const variants=[location];
    if(!/india|,\\s*[a-z]{2,}/i.test(location))variants.push(location+', India');
    for(const q of [...new Set(variants)]){
     const url='https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q='+encodeURIComponent(q);
     const res=await fetch(url,{headers:{Accept:'application/json'}});
     if(!res.ok){lookupError='Location search returned HTTP '+res.status;continue;}
     const data=await res.json();if(data?.length){matches=data;break;}
    }
   }
   // Offline fallback for well-known zoo aliases, including local names entered without city.
   const fallback=[
    {match:/nawab wajid ali shah|lucknow zoo|lucknow zoological garden/i,lat:26.8568,lon:80.9457,label:'Lucknow Zoological Garden, India'},
    {match:/singapore zoo|mandai/i,lat:1.4040,lon:103.7930,label:'Singapore Zoo, Singapore'},
    {match:/national zoological park|delhi zoo/i,lat:28.6129,lon:77.2432,label:'National Zoological Park, Delhi, India'},
    {match:/nehru zoological|hyderabad zoo/i,lat:17.3500,lon:78.4510,label:'Nehru Zoological Park, Hyderabad, India'},
    {match:/mysore zoo|mysuru zoo/i,lat:12.3020,lon:76.6660,label:'Mysore Zoo, Mysuru, India'},
    {match:/alipore zoo|kolkata zoo/i,lat:22.5360,lon:88.3310,label:'Alipore Zoological Garden, Kolkata, India'},
    {match:/san diego zoo/i,lat:32.7353,lon:-117.1490,label:'San Diego Zoo, USA'},
    {match:/london zoo/i,lat:51.5350,lon:-0.1530,label:'London Zoo, UK'},
    {match:/bronx zoo/i,lat:40.8500,lon:-73.8770,label:'Bronx Zoo, New York, USA'}
   ];
   const known=fallback.find(x=>x.match.test(location));
   if(!matches.length&&!known)throw new Error((lookupError?lookupError+'; ':'')+'Location not found. Try including city and country.');
   const m=matches[0]||{lat:String(known.lat),lon:String(known.lon),display_name:known.label},lat=Number(m.lat),lon=Number(m.lon);if(!Number.isFinite(lat)||!Number.isFinite(lon))throw new Error('Location coordinates were invalid.');
   lastCoordinates={lat,lon,label:m.display_name||location};
   const keyResult=await window.API.request('/api/wildlife/maps-key');const key=keyResult?.key;
   if(!key)throw new Error('Google Maps Embed key is missing from backend configuration.');
   mapFrame.src='https://www.google.com/maps/embed/v1/streetview?key='+encodeURIComponent(key)+'&location='+encodeURIComponent(lat+','+lon)+'&fov=90&pitch=0';
   setMapStatus('Street View opened for '+location+'. Use the panorama navigation arrows inside the viewer to move along available paths. Coverage and animal visibility vary.');
   if(mapExternal){mapExternal.href='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat+','+lon;mapExternal.hidden=false;}
  }catch(err){mapFrame.src='about:blank';setMapStatus('Street View could not be opened: '+err.message+' Try adding a city/country or another zoo location.');}
  finally{mapBtn.disabled=false;mapBtn.textContent='Open Street View';}
 }
 async function searchZoos(){
  const q=(mapQuery.value||'').trim();
  if(!zooResults)return;
  mapBtn.disabled=true;mapBtn.textContent='Searching…';zooResults.innerHTML='<p>Searching zoo locations…</p>';
  try{
   let records=[];
   if(!q||/^(zoos?|zoo locations|all zoos)$/i.test(q)){
    const query='[out:json][timeout:25];(node[tourism=zoo];way[tourism=zoo];relation[tourism=zoo];node[amenity=zoo];way[amenity=zoo];relation[amenity=zoo];);out center 100;';
    const response=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(query)});
    if(!response.ok)throw new Error('Zoo database returned HTTP '+response.status);
    const data=await response.json();
    records=(data.elements||[]).map(e=>{const lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon,t=e.tags||{};return {lat,lon,name:t.name||t['name:en']||'Zoo location',address:[t['addr:city'],t['addr:state'],t['addr:country']].filter(Boolean).join(', ')};}).filter(r=>Number.isFinite(Number(r.lat))&&Number.isFinite(Number(r.lon)));
   }else{
    const zooQuery=/zoo|wildlife park|safari park/i.test(q)?q:q+' zoo';
    const response=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=25&q='+encodeURIComponent(zooQuery),{headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error('Location search returned HTTP '+response.status);
    records=(await response.json()).map(r=>({lat:r.lat,lon:r.lon,name:r.name||r.display_name.split(',')[0],address:r.display_name}));
   }
   if(!records.length){zooResults.innerHTML='<p>No locations found. Try a zoo name plus city/country or search “zoos”.</p>';return;}
   const unique=records.filter((r,i,a)=>a.findIndex(x=>String(x.name).toLowerCase()===String(r.name).toLowerCase()&&Math.abs(Number(x.lat)-Number(r.lat))<0.0001&&Math.abs(Number(x.lon)-Number(r.lon))<0.0001)===i);
   const shown=unique.slice(0,50);zooResults._records=shown;
   zooResults.innerHTML=shown.map((r,i)=>'<article class="wildlife-zoo-result"><div><strong>'+escapeZooHtml(r.name)+'</strong><small>'+escapeZooHtml(r.address||'Zoo / wildlife attraction')+'</small></div><button type="button" data-zoo-index="'+i+'">Open Street View</button></article>').join('')+(q&&/^(zoos?|zoo locations|all zoos)$/i.test(q)?'<p class="wildlife-api-note">Showing a limited set of mapped worldwide zoo records. Search by city, region or country to narrow the list and find more local results.</p>':'');
  }catch(e){zooResults.innerHTML='<p>Zoo search failed: '+escapeZooHtml(e.message)+'</p>';}
  finally{mapBtn.disabled=false;mapBtn.textContent='Search zoos';}
 }
 if(mapBtn&&mapQuery&&mapFrame){mapBtn.addEventListener('click',searchZoos);mapQuery.addEventListener('keydown',e=>{if(e.key==='Enter')searchZoos()});}
 if(zooResults){zooResults.addEventListener('click',e=>{const btn=e.target.closest('[data-zoo-index]');if(!btn)return;const r=zooResults._records?.[Number(btn.dataset.zooIndex)];if(!r)return;mapQuery.value=r.name+(r.address?', '+r.address:'');openStreetView(mapQuery.value,{lat:r.lat,lon:r.lon});});}
 if(mapNext&&mapQuery){mapNext.addEventListener('click',()=>{const place=locations[nextLocation%locations.length];nextLocation++;mapQuery.value=place;openStreetView(place);});}
})();
