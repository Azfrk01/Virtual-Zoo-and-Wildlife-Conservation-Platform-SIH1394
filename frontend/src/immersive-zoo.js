const destinations=[
{id:'entry',name:'WildSphere Entrance',short:'Welcome hub',emoji:'🌍',label:'WELCOME',desc:'Start your journey through the planet’s remarkable habitats.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/goegap.jpg',credit:'Poly Haven · Goegap HDRI · CC0',creditUrl:'https://polyhaven.com/a/goegap',tag:'Entrance'},
{id:'savanna',name:'African Drylands',short:'Arid scrub · South Africa',emoji:'🌵',label:'DRYLANDS',desc:'Explore the arid landscapes of Goegap Nature Reserve in South Africa.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/klippad_dawn_1.jpg',credit:'Poly Haven · Klippad Dawn 1 HDRI · CC0',creditUrl:'https://polyhaven.com/a/klippad_dawn_1',tag:'Drylands'},
{id:'rainforest',name:'River Forest',short:'Woodland · River',emoji:'🌲',label:'RIVER FOREST',desc:'A 360° forest path beside a river in a natural woodland setting.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/river_walk_2.jpg',credit:'Poly Haven · River Walk 2 HDRI · CC0',creditUrl:'https://polyhaven.com/a/river_walk_2',tag:'River Forest'},
{id:'ocean',name:'Ocean World',short:'Marine · Blue planet',emoji:'🐋',label:'MARINE',desc:'Explore the vast blue world and the life beneath its surface.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/simons_town_harbour.jpg',credit:'Poly Haven · Simon’s Town Harbour HDRI · CC0',creditUrl:'https://polyhaven.com/a/simons_town_harbour',tag:'Ocean'},
{id:'arctic',name:'Arctic Realm',short:'Polar · Ice and snow',emoji:'❄️',label:'POLAR',desc:'A stark, icy habitat shaped by cold, wind and seasonal light.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/snowy_field.jpg',credit:'Poly Haven · Snowy Field HDRI · CC0',creditUrl:'https://polyhaven.com/a/snowy_field',tag:'Arctic'},
{id:'wetlands',name:'Wetlands',short:'Water · Marshes',emoji:'🪷',label:'WETLAND',desc:'Discover the rich life supported by marshes, rivers and shallow waters.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/sterkspruit_falls.jpg',credit:'Poly Haven · Sterkspruit Falls HDRI · CC0',creditUrl:'https://polyhaven.com/a/sterkspruit_falls',tag:'Wetlands'},
{id:'mountains',name:'Mountain Wilds',short:'Alpine · High altitude',emoji:'🏔️',label:'ALPINE',desc:'Visit high-altitude landscapes and their resilient wildlife.',image:'https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/alps_field.jpg',credit:'Poly Haven · Alps Field HDRI · CC0',creditUrl:'https://polyhaven.com/a/alps_field',tag:'Mountains'}];
let viewer;let active='entry';
function buildCards(){const root=document.getElementById('sceneCards');root.innerHTML=destinations.map(d=>'<button class="scene-card '+(d.id===active?'active':'')+'" data-scene="'+d.id+'"><span class="scene-emoji">'+d.emoji+'</span><h3>'+d.name+'</h3><p>'+d.short+'</p></button>').join('');root.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.scene)))}
function go(id){const d=destinations.find(x=>x.id===id);if(!d)return;active=id;if(viewer&&viewer.loadScene)viewer.loadScene(id);document.getElementById('sceneTag').textContent='WILDSphere · '+d.tag;document.querySelector('.scene-label').textContent=d.label;document.querySelector('.scene-info h2').textContent=d.name;document.querySelector('.scene-info p:last-child').textContent=d.desc;buildCards()}
function init(){if(!window.pannellum){document.getElementById('pano').innerHTML='<div class="viewer-fallback">360 viewer library could not load. Check internet connection and refresh.</div>';return;}viewer=pannellum.viewer('pano',{default:{firstScene:'entry',sceneFadeDuration:800,autoLoad:true,showControls:false,compass:false,mouseZoom:true,orientationOnByDefault:false},scenes:Object.fromEntries(destinations.map((d,i)=>{const next=destinations[(i+1)%destinations.length];return [d.id,{title:d.name,type:'equirectangular',panorama:d.image,hotSpots:[{pitch:-3,yaw:25,type:'info',text:'Habitat insight: '+d.desc},{pitch:-2,yaw:145,type:'scene',text:'Continue to '+next.name,sceneId:next.id}]}]}))});buildCards();const credits=document.createElement('p');credits.className='panorama-credits';credits.innerHTML='Panorama sources: '+destinations.filter(d=>d.credit).map(d=>'<a href="'+d.creditUrl+'" target="_blank" rel="noopener">'+d.tag+' — '+d.credit+'</a>').join(' · ');document.querySelector('.habitat-selector').appendChild(credits);document.getElementById('zoomIn').onclick=()=>viewer.setHfov(Math.max(40,viewer.getHfov()-10));document.getElementById('zoomOut').onclick=()=>viewer.setHfov(Math.min(120,viewer.getHfov()+10));document.getElementById('resetView').onclick=()=>viewer.setYaw(0);document.getElementById('fullscreen').onclick=()=>viewer.toggleFullscreen();document.getElementById('immersiveMenuToggle').onclick=()=>document.querySelector('.immersive-nav').classList.toggle('open');document.getElementById('zooAnimalClose').onclick=closeZooAnimal;document.getElementById('zooAnimalPrev').onclick=()=>changeZooAnimal(-1);document.getElementById('zooAnimalNext').onclick=()=>changeZooAnimal(1);document.getElementById('zooAnimalModal').addEventListener('click',e=>{if(e.target.id==='zooAnimalModal')closeZooAnimal();});document.addEventListener('keydown',e=>{if(document.getElementById('zooAnimalModal').classList.contains('open')){if(e.key==='Escape')closeZooAnimal();if(e.key==='ArrowLeft')changeZooAnimal(-1);if(e.key==='ArrowRight')changeZooAnimal(1);}});}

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
  const result=await API.request('/api/animals?page=1&pageSize=100');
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