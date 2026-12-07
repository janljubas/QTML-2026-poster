/* Original pixel-art world. No assets, network requests, or game-engine dependencies. */
(() => {
  'use strict';
  const canvas = document.getElementById('world');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const container = document.getElementById('map-container');
  const labels = document.getElementById('island-labels');
  const dialog = document.getElementById('island-dialog');
  const help = document.getElementById('help-dialog');
  const announcement = document.getElementById('announcement');
  const interaction = document.getElementById('interaction');
  const interactButton = document.getElementById('interact-button');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // IDs stay stable across editorial renames so existing exploration progress survives.
  const storageKey = 'qtml-decoding-islands-v1';
  const validIds = new Set(FIELD_NOTES.map(n => n.id));
  let visited = new Set();
  try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(saved)) visited = new Set(saved.filter(id => validIds.has(id))); } catch (_) { /* Private storage can be unavailable. */ }
  let paused = reducedMotion.matches;
  let mobile = false;
  let width = 1440, height = 900;
  let scale = 1, offsetX = 0, offsetY = 0;
  let islands = [];
  let frame = 0, last = 0;
  let currentIsland = null;
  let path = [];
  let destination = null;
  let previousFocus = null;
  const keys = new Set();
  const player = {x:740,y:455,direction:1,walking:false};
  const desktopPositions = [[740,425],[790,145],[450,355],[1125,330],[440,660],[790,685],[1170,650]];
  const phonePositions = [[345,555],[460,95],[150,280],[530,370],[150,790],[330,1060],[535,880]];
  const radiusX = 115, radiusY = 55;
  const islandScale = () => mobile ? 0.75 : 1;
  const px = (x,y,w,h,color) => {ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  const line = (a,b,color,w=2) => {ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();};
  const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  function segmentDistance(p,a,b) {
    const dx=b.x-a.x,dy=b.y-a.y;
    const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
  }
  function isWalkable(x,y) {
    if (islands.some(i => ((x-i.x)/((radiusX-6)*islandScale()))**2 + ((y-i.y)/((radiusY-5)*islandScale()))**2 <= 1)) return true;
    return islands.slice(1).some(i => segmentDistance({x,y},islands[0],i) < 17);
  }
  function nearestIsland() {
    return islands.reduce((best,i)=>dist(player,i)<dist(player,best)?i:best,islands[0]);
  }
  function createLabels() {
    labels.replaceChildren();
    islands.forEach(island => {
      const button=document.createElement('button');
      button.className='island-label';
      button.dataset.island=island.id;
      button.setAttribute('aria-haspopup','dialog');
      const name=island.labelLines?island.labelLines.join('<br>'):island.label;
      button.innerHTML=`<b class="island-name">${name}</b><span>${island.subtitle}</span>`;
      button.addEventListener('click',()=>travelTo(island.id));
      labels.append(button);
      island.button=button;
    });
    updateProgress();
  }
  function resize() {
    const wasMobile=mobile;
    mobile=window.innerWidth<=720;
    width=mobile?680:1440; height=mobile?1250:900;
    const rect=container.getBoundingClientRect();
    canvas.width=width; canvas.height=height;
    scale=Math.min(rect.width/width,rect.height/height);
    const renderedW=width*scale,renderedH=height*scale;
    offsetX=(rect.width-renderedW)/2; offsetY=(rect.height-renderedH)/2;
    canvas.style.width=`${renderedW}px`;canvas.style.height=`${renderedH}px`;
    canvas.style.left=`${offsetX}px`;canvas.style.top=`${offsetY}px`;
    const previous = currentIsland?.id || 'review';
    islands=FIELD_NOTES.map((note,index)=>({...note,x:(mobile?phonePositions:desktopPositions)[index][0],y:(mobile?phonePositions:desktopPositions)[index][1],index}));
    if(wasMobile!==mobile || !currentIsland){
      const at=islands.find(i=>i.id===previous)||islands[0];
      player.x=at.x;player.y=at.y+20;path=[];destination=null;
    }
    createLabels();
    islands.forEach(i=>{
      const center=offsetX+i.x*scale;
      const halfLabel=i.id==='group'?102:(i.id==='opi'||i.id==='review'?95:87);
      i.button.style.left=`${mobile?Math.max(halfLabel,Math.min(rect.width-halfLabel,center)):center}px`;
      i.button.style.top=`${offsetY+(i.y+(mobile?55:70))*scale}px`;
    });
    updateNearby();draw(0);
  }
  function updateProgress() {
    document.getElementById('journey-progress').textContent=`${visited.size} of ${FIELD_NOTES.length} islands explored`;
    document.getElementById('journey-title').textContent=visited.size===7?'A well-travelled mind':'Your field notes';
    document.getElementById('progress-dots').innerHTML=FIELD_NOTES.map(n=>`<i class="${visited.has(n.id)?'filled':''}"></i>`).join('');
    islands.forEach(i=>{i.button?.classList.toggle('visited',visited.has(i.id));i.button?.setAttribute('aria-label',`${i.label}: ${i.subtitle}${visited.has(i.id)?', explored':''}`);});
  }
  function openIsland(id) {
    const note=FIELD_NOTES.find(n=>n.id===id);
    if(!note)return;
    keys.clear();path=[];destination=null;player.walking=false;
    previousFocus=document.activeElement;
    document.getElementById('dialog-category').textContent=note.category;
    document.getElementById('dialog-body').innerHTML=noteMarkup(note);
    document.getElementById('dialog-location').textContent=note.label;
    visited.add(id);updateProgress();
    try{localStorage.setItem(storageKey,JSON.stringify([...visited]));}catch(_){}
    dialog.showModal();dialog.scrollTop=0;
    document.getElementById('close-dialog').focus();
    announcement.textContent=`Opened ${note.label}. ${visited.size} of 7 islands explored.`;
  }
  function closeIsland(){dialog.close();(previousFocus?.isConnected?previousFocus:islands[0].button)?.focus();}
  function travelTo(id) {
    const target=islands.find(i=>i.id===id);
    if(!target)return;
    keys.clear();
    if(paused || dist(player,target)<65){player.x=target.x;player.y=target.y+20;updateNearby();openIsland(id);return;}
    const nearest=nearestIsland();
    path=[];
    // Every path meets the central portal. Snap back to the nearest centre before changing routes.
    if(dist(player,nearest)>7)path.push({x:nearest.x,y:nearest.y});
    if(nearest.id!=='review' && target.id!==nearest.id)path.push({x:islands[0].x,y:islands[0].y});
    path.push({x:target.x,y:target.y+20});destination=id;
    announcement.textContent=`Travelling to ${target.label}.`;
  }
  function updateNearby() {
    const nearest=nearestIsland();
    const near = ((player.x-nearest.x)/(radiusX*islandScale()))**2+((player.y-nearest.y)/(radiusY*islandScale()))**2<1.25 ? nearest:null;
    if(near?.id!==currentIsland?.id){
      currentIsland=near;
      interaction.hidden=!near;
      if(near){interactButton.innerHTML=`Explore ${near.id==='review'?'the portal':near.label} <kbd>E</kbd>`;announcement.textContent=`At ${near.label}. Press E or choose Explore to read.`;}
    }
  }
  function move(dt) {
    if(dialog.open||help.open){player.walking=false;return;}
    let dx=(keys.has('right')?1:0)-(keys.has('left')?1:0),dy=(keys.has('down')?1:0)-(keys.has('up')?1:0);
    const manual=dx||dy;
    if(manual){path=[];destination=null;}
    const speed=manual?190:390;
    if(path.length){const target=path[0],d=dist(player,target);if(d<speed*dt){player.x=target.x;player.y=target.y;path.shift();if(!path.length&&destination){const arrive=destination;destination=null;updateNearby();openIsland(arrive);return;}}else{dx=(target.x-player.x)/d;dy=(target.y-player.y)/d;}}
    player.walking=!!(dx||dy);
    if(!player.walking)return;
    const length=Math.hypot(dx,dy)||1;
    dx=dx/length*speed*dt;dy=dy/length*speed*dt;
    if(path.length){player.x+=dx;player.y+=dy;}
    else{if(isWalkable(player.x+dx,player.y))player.x+=dx;if(isWalkable(player.x,player.y+dy))player.y+=dy;}
    if(Math.abs(dx)>.2)player.direction=dx<0?-1:1;
    updateNearby();
  }
  function polygon(points,color) {ctx.fillStyle=color;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();}
  function terrain(island,t) {
    const {x,y,index}=island;
    // Cut-out pixel shoreline; the stepped silhouette gives every island a small floating-diorama feel.
    const contour=[[-120,-18],[-108,-18],[-108,-34],[-85,-34],[-85,-46],[-48,-46],[-48,-54],[42,-54],[42,-48],[78,-48],[78,-36],[103,-36],[103,-20],[119,-20],[119,11],[110,11],[110,29],[88,29],[88,43],[48,43],[48,51],[-41,51],[-41,45],[-78,45],[-78,33],[-101,33],[-101,19],[-120,19]];
    const points=contour.map(([a,b])=>[a+x,b+y]);
    ctx.globalAlpha=.2;polygon(contour.map(([a,b])=>[a+x+8,b+y+28]),'#050d1c');ctx.globalAlpha=1;
    polygon(contour.map(([a,b])=>[a+x,b+y+13]),'#48646b');
    polygon(contour.map(([a,b])=>[a+x,b+y+5]),'#d6c9a2');
    polygon(points,index===2?'#8eae74':'#63a58d');
    polygon(contour.map(([a,b])=>[a*.87+x,b*.75+y-7]),index===2?'#bbcd8b':'#8ac5a0');
    for(let j=0;j<17;j++){
      const sx=((j*47+index*29)%180)-90,sy=((j*29+index*7)%60)-32;
      if(Math.abs(sx)<80||Math.abs(sy)<20)px(x+sx,y+sy,5+(j%3)*3,3,j%3?'#77b495':'#d6d5a3');
    }
    // Reed grass and flowers around the quiet edges.
    [[-79,15],[-66,-28],[77,19],[65,-28]].forEach(([a,b],k)=>{
      px(x+a,y+b,3,9,'#427e70');px(x+a-3,y+b+3,3,3,'#427e70');px(x+a+3,y+b+5,3,3,'#427e70');
      if((index+k)%2===0)px(x+a-2,y+b-2,6,4,k%2?'#ffbd87':'#f5e4ab');
    });
    if(visited.has(island.id)){px(x+91,y-27,3,24,'#304d5c');px(x+94,y-27,14,9,'#5cf2c2');}
    const wave=paused?0:Math.round(Math.sin(t*1.1+index)*3);
    px(x-102,y+68+wave,33,2,'#4e7b86');px(x+45,y+73-wave,46,2,'#3e667b');
  }
  function tree(x,y,color='#307968') {
    px(x-3,y-6,6,22,'#665f53');px(x-17,y-29,35,24,color);px(x-11,y-42,23,18,color);px(x-5,y-49,11,12,color);px(x-12,y-28,8,9,'#478f73');
  }
  function portal(x,y,t) {
    ctx.globalAlpha=.12;px(x-45,y-77,90,93,'#5cf2c2');ctx.globalAlpha=1;
    px(x-34,y-15,68,11,'#416d69');px(x-27,y-69,13,57,'#e0ead0');px(x+14,y-69,13,57,'#c0d1b1');px(x-19,y-80,38,13,'#e4efd6');px(x-26,y-68,52,8,'#b9e8d0');
    px(x-13,y-60,26,44,'#152f41');px(x-9,y-56,18,33,'#247b76');px(x-5,y-51,10,28,'#5cf2c2');px(x-1,y-46,3,18,'#d0ffe4');
    if(!paused){for(let j=0;j<5;j++){const yy=(t*17+j*19)%64;px(x-40+(j*17)%75,y-yy-20,3,3,j%2?'#b3ffe0':'#5cf2c2');}}
    px(x-42,y+4,84,7,'#decea7');px(x-29,y+12,58,7,'#e6dabc');
  }
  function prism(x,y,color){polygon([[x-13,y],[x-13,y-24],[x,y-44],[x+13,y-24],[x+13,y]],color);polygon([[x,y-44],[x+13,y-24],[x+13,y],[x,y-8]],'#3d8594');px(x-6,y-28,4,20,'#d1f8df');}
  function landmark(island,t) {
    const {x,y,id}=island;
    if(id==='review'){portal(x,y,t);tree(x-73,y-9);tree(x+70,y-5);}
    if(id==='dqi'){
      prism(x-31,y-4,'#7cf7d0');prism(x+31,y-4,'#aedbeb');
      for(let j=0;j<8;j++){const xx=x-22+j*6;const yy=y-25+Math.sin(j*.9+(paused?0:t))*6;px(xx,yy,5,3,'#e9ffd8');}
      px(x-57,y+12,114,7,'#e1d8b3');tree(x+79,y-20);
    }
    if(id==='opi'){
      px(x-49,y-57,102,65,'#46796a');px(x-45,y-53,94,57,'#173e46');
      for(let j=0;j<6;j++){px(x-35+j*14,y-48,1,45,'#365b5e');px(x-40,y-44+j*8,84,1,'#365b5e');}
      [[-32,-34],[-18,-18],[-4,-42],[10,-18],[24,-34],[38,-26]].forEach(([a,b],k)=>px(x+a,y+b,6,6,k%2?'#ffbc75':'#5cf2c2'));
      px(x-8,y+8,16,9,'#e3d1ac');tree(x-77,y+4);
    }
    if(id==='hdqi'){
      px(x-30,y-38,60,46,'#ece1cb');px(x-38,y-48,76,12,'#8b89ac');px(x-26,y-65,52,20,'#afa9d7');px(x-15,y-76,30,15,'#c7c1ed');px(x-9,y-78,10,45,'#4b547c');
      px(x-6,y-20,12,28,'#3f5969');px(x-23,y-29,9,11,'#6d9b9a');px(x+14,y-29,9,11,'#6d9b9a');px(x-42,y+8,84,7,'#d4c6ac');
      tree(x-76,y-1,'#467c79');
    }
    if(id==='llm'){
      px(x-46,y-53,92,57,'#c4d8c8');px(x-40,y-47,80,42,'#17323f');px(x-32,y-38,14,4,'#5cf2c2');px(x-13,y-38,31,4,'#5cf2c2');px(x-32,y-28,47,4,'#78ae9d');px(x-32,y-18,8,4,'#ffab87');
      if(paused||Math.floor(t*2)%2===0)px(x-20,y-18,6,4,'#5cf2c2');
      px(x-9,y+4,18,9,'#637e77');px(x-38,y+14,76,7,'#d1c1a3');for(let j=0;j<6;j++)px(x-27+j*10,y+15,6,2,'#637e77');tree(x+75,y-5);
    }
    if(id==='group'){
      px(x-48,y-32,96,43,'#ecdfbd');px(x-55,y-41,110,11,'#4b7378');px(x-39,y-55,78,16,'#598c88');px(x-17,y-69,34,14,'#79a69a');
      for(let j=0;j<5;j++)px(x-37+j*16,y-24,8,15,'#6d9c92');px(x-7,y-10,14,22,'#2b4f5c');px(x-58,y+12,116,7,'#cfbe99');tree(x-79,y-12);tree(x+77,y-9);
    }
    if(id==='unitary'){
      px(x-27,y-60,10,70,'#e0dfbb');px(x+17,y-60,10,70,'#c1cba9');px(x-18,y+2,36,10,'#e0dfbb');px(x-20,y-64,40,10,'#74c9b3');
      const q=paused?0:Math.sin(t)*3;
      px(x-7,y-43+q,14,14,'#ffbd7c');px(x-3,y-47+q,6,22,'#ffbd7c');px(x-11,y-39+q,22,6,'#ffbd7c');
      px(x-42,y+13,84,7,'#d8c79d');tree(x+72,y-5);
    }
  }
  function drawPlayer(t) {
    const x=Math.round(player.x),y=Math.round(player.y),step=player.walking&&!paused?Math.sin(t*18)>0?2:-2:0;
    px(x-9,y+6,19,4,'#36565a');
    // Tiny explorer: dark hair, coral coat, bright backpack, two independent feet.
    px(x-6,y-28,12,5,'#16273b');px(x-9,y-23,17,4,'#16273b');px(x-6,y-19,12,8,'#ffd2a0');px(x+(player.direction>0?4:-5),y-17,2,2,'#24324a');
    px(x-7,y-10,14,13,'#ff795b');px(x-10,y-8,4,10,'#f7c89a');px(x+7,y-8,4,10,'#f7c89a');px(x-player.direction*8-2,y-9,5,12,'#e5d18b');
    px(x-6,y+3,5,7+step,'#1c354b');px(x+2,y+3,5,7-step,'#1c354b');px(x-7,y+8+step,6,3,'#e8e1c8');px(x+2,y+8-step,6,3,'#e8e1c8');
    if(!visited.size && currentIsland?.id==='review'){px(x-2,y-46,4,8,'#fff3cb');px(x-2,y-35,4,3,'#fff3cb');}
  }
  function draw(t) {
    ctx.clearRect(0,0,width,height);ctx.imageSmoothingEnabled=false;
    // Discrete wavelets evoke a finite field without pretending to simulate one.
    for(let j=0;j<95;j++){
      const x=(j*167+23)%width,y=(j*109+40)%height;
      const alpha=.11+(Math.sin((paused?0:t*.5)+j)*.04);
      ctx.globalAlpha=alpha;px(x,y,10+(j%4)*5,2,'#86bccc');if(j%3===0)px(x+5,y+5,15,2,'#86bccc');
    }ctx.globalAlpha=1;
    // The bridges are the traversable corridors. Water is intentionally not walkable.
    islands.slice(1).forEach(i=>{
      const root=islands[0],d=dist(root,i),count=Math.floor(d/17);
      for(let j=0;j<=count;j++){const f=j/count,x=root.x+(i.x-root.x)*f,y=root.y+(i.y-root.y)*f;px(x-9,y-4,18,8,'#577a7d');px(x-8,y-5,16,5,'#99aaa0');}
    });
    [...islands].sort((a,b)=>a.y-b.y).forEach(i=>{
      ctx.save();
      ctx.translate(i.x,i.y);ctx.scale(islandScale(),islandScale());ctx.translate(-i.x,-i.y);
      terrain(i,t);landmark(i,t);
      ctx.restore();
    });
    if(path.length&&destination){const dest=islands.find(i=>i.id===destination);ctx.globalAlpha=.5;px(dest.x-3,dest.y+20,6,6,'#f8e9bb');ctx.globalAlpha=1;}
    drawPlayer(t);
    // Quiet compass rose, deliberately secondary to the labels.
    if(!mobile){const x=1330,y=100;px(x-1,y-20,2,40,'#567b8c');px(x-20,y-1,40,2,'#567b8c');polygon([[x,y-28],[x-5,y-15],[x+5,y-15]],'#9ab6bc');ctx.font='12px Consolas, monospace';ctx.fillStyle='#9ab6bc';ctx.textAlign='center';ctx.fillText('N',x,y-37);}
  }
  function loop(time) {
    const dt=Math.min((time-last)/1000||0,.04);last=time;
    if(!document.hidden){move(dt);draw(paused?0:time/1000);}
    frame=requestAnimationFrame(loop);
  }
  const directionMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
  document.addEventListener('keydown',e=>{
    if(dialog.open||help.open)return;
    // Preserve native activation and keyboard navigation on interactive elements.
    if(e.target.closest('input,textarea,select')||(e.target.closest('button,a')&&['Enter',' '].includes(e.key)))return;
    const direction=directionMap[e.key]||directionMap[e.key.toLowerCase()];
    if(direction){e.preventDefault();keys.add(direction);}
    else if((e.key.toLowerCase()==='e'||e.key==='Enter')&&currentIsland){e.preventDefault();openIsland(currentIsland.id);}
  });
  document.addEventListener('keyup',e=>{const direction=directionMap[e.key]||directionMap[e.key.toLowerCase()];if(direction)keys.delete(direction);});
  window.addEventListener('blur',()=>keys.clear());
  document.addEventListener('visibilitychange',()=>keys.clear());
  document.querySelectorAll('[data-direction]').forEach(button=>{
    button.addEventListener('pointerdown',e=>{e.preventDefault();button.setPointerCapture(e.pointerId);keys.add(button.dataset.direction);});
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>button.addEventListener(type,()=>keys.delete(button.dataset.direction)));
  });
  canvas.addEventListener('click',e=>{
    const rect=canvas.getBoundingClientRect(),p={x:(e.clientX-rect.left)/scale,y:(e.clientY-rect.top)/scale};
    const target=islands.find(i=>((p.x-i.x)/radiusX)**2+((p.y-i.y)/85)**2<1);
    if(target)travelTo(target.id);
  });
  document.getElementById('start-button').addEventListener('click',()=>travelTo('review'));
  interactButton.addEventListener('click',()=>currentIsland&&openIsland(currentIsland.id));
  document.getElementById('close-dialog').addEventListener('click',closeIsland);
  document.getElementById('return-button').addEventListener('click',closeIsland);
  document.getElementById('help-button').addEventListener('click',()=>{keys.clear();help.showModal();});
  document.getElementById('close-help').addEventListener('click',()=>help.close());
  dialog.addEventListener('cancel',()=>{keys.clear();});
  [dialog,help].forEach(modal=>modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}}));
  const motionButton=document.getElementById('motion-button');
  function syncMotion(){motionButton.textContent=paused?'Resume motion':'Pause motion';motionButton.setAttribute('aria-pressed',String(paused));}
  motionButton.addEventListener('click',()=>{paused=!paused;syncMotion();});
  reducedMotion.addEventListener('change',e=>{paused=e.matches;syncMotion();});
  window.addEventListener('resize',resize);
  syncMotion();resize();frame=requestAnimationFrame(loop);
})();
