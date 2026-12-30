// Holiday themes for Guitar Practice. To remove: delete the holiday.js <script> line in index.html.
(()=>{
const root=document.documentElement, still=matchMedia('(prefers-reduced-motion: reduce)');
const BASE=root.dataset.theme||'vapor';
const THEMES={cabin:'Snowbound cabin',midnight:'Midnight fireworks',jazz:'New Year’s jazz club',off:'Original'};
// A random holiday theme on every page load, never the same one twice in a row
let last_, saved={};
try{last_=localStorage.getItem('gp_holiday_last'); saved=JSON.parse(localStorage.getItem('gp_holiday_v2'))||{}}catch(e){}
const pool=['cabin','midnight','jazz'].filter(k=>k!==last_);
const cfg={theme:pool[Math.random()*pool.length|0]};
try{localStorage.setItem('gp_holiday_last',cfg.theme)}catch(e){}
// Snow and visitors start on, fireworks start on for Midnight only, unless you have used the buttons
function defaults(){ Object.assign(cfg,{snow:true,fire:cfg.theme==='midnight',walk:true},saved); }
defaults();
const pal=(bg,card,a,c1,c2,c3)=>`{--bg:${bg};--card:${card};--card2:rgba(255,255,255,.1);--line:rgba(255,255,255,.2);--text:#fbf7ef;--muted:#d5d3e2;--dim:#aeabc4;--amber:${a};--amber2:${a};--c1:${c1};--c2:${c2};--c3:${c3};--speed:30s}`;
const css=document.createElement('style');
css.textContent=`html[data-theme=cabin]${pal('#10203a','rgba(24,43,75,.8)','#ffc766','#2b5c8f','#1f6b5c','#4a5a9a')}
html[data-theme=midnight]${pal('#0d0b24','rgba(25,22,58,.8)','#f2c14e','#4b3a9e','#1d6f8c','#7a2f7a')}
html[data-theme=jazz]${pal('#2a0f1a','rgba(59,24,38,.8)','#e3bd72','#8c2f45','#8a5a22','#4f1f4f')}
.hd{position:fixed;left:0;right:0;pointer-events:none;z-index:-1}
#hd-fx{top:0;width:100%;height:100%}
#hd-scene{bottom:0;width:100%;height:170px}
#hd-top{top:64px;width:100%;height:50px}
body{padding-bottom:110px}
.wk{position:fixed;bottom:4px;left:0;width:180px;height:96px;pointer-events:none;z-index:-1;overflow:visible}
.wk g,.wk rect,.wk ellipse,.wk path{transform-box:fill-box}
.l{transform-origin:top;animation:step var(--d,.8s) ease-in-out infinite alternate}
.r{animation-direction:alternate-reverse}
.g-man{animation:stroll .8s ease-in-out infinite alternate}
.g-dog{animation:trot .35s ease-in-out infinite alternate}
.g-fox{transform-origin:bottom;animation:prowl 1.6s ease-in-out infinite}
.g-pen{transform-origin:bottom;animation:waddle .7s ease-in-out infinite alternate}
.g-hare{transform-origin:center;animation:bound 1.1s ease-in-out infinite}
.g-bear{transform-origin:bottom;animation:lumber 1.3s ease-in-out infinite alternate}
.g-puf{animation:flutter 1.8s ease-in-out infinite alternate}
.wing{transform-origin:right center;animation:flap .22s linear infinite alternate}
.tail{transform-origin:right bottom;animation:wag .3s ease-in-out infinite alternate}
@keyframes step{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}
@keyframes stroll{to{transform:translateY(-2px)}}
@keyframes trot{to{transform:translateY(-4px)}}
@keyframes prowl{0%,60%,100%{transform:none}30%{transform:translateY(-3px) rotate(-3deg)}80%{transform:scaleY(.93)}}
@keyframes waddle{from{transform:rotate(-11deg)}to{transform:rotate(11deg)}}
@keyframes bound{0%,100%{transform:none}20%{transform:translateY(-6px) rotate(-12deg)}50%{transform:translateY(-30px)}80%{transform:translateY(-6px) rotate(12deg)}}
@keyframes lumber{from{transform:translateY(0) rotate(-2.5deg)}to{transform:translateY(-3px) rotate(2.5deg)}}
@keyframes flutter{from{transform:translateY(-8px)}to{transform:translateY(-34px)}}
@keyframes wag{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}
@keyframes flap{from{transform:rotate(35deg)}to{transform:rotate(-40deg)}}`;
document.head.append(css);

const c=(x,y,r,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
const svg=(id,vb,fit,body)=>`<svg class="hd" id="${id}" aria-hidden="true" viewBox="${vb}" preserveAspectRatio="${fit}">${body}</svg>`;
function scene(t){
  let s='';
  if(t==='cabin'){
    s='<path d="M0 135Q300 90 600 135T1200 120V170H0Z" fill="#dce7f2"/>';
    for(const [x,h] of [[40,100],[95,70],[150,120],[880,75],[1110,95],[1165,125]]) s+=`<path d="M${x} ${138-h}L${x+28} 142H${x-28}Z" fill="#1f4a3c"/>`;
    s+='<path d="M970 95V145H1045V95Z" fill="#5a3826"/><path d="M958 100L1007 62L1057 100Z" fill="#eef4fb"/><path d="M983 108h18v15h-18z" fill="#ffc766"/><path d="M1016 112h15v33h-15z" fill="#2c1a10"/>';
  }
  if(t==='midnight') for(let i=0;i<70;i++) s+=`<rect x="${(i*173)%1200}" y="${110+(i*37)%55}" width="4" height="9" transform="rotate(${i*47} ${(i*173)%1200} ${110+(i*37)%55})" fill="${['#f2c14e','#e8e4ff','#7fd1e0'][i%3]}"/>`;
  if(t==='jazz'){
    s='<g stroke="#e3bd72" stroke-width="2.5" fill="none"><path d="M1090 70h40q-2 30-20 32q-18-2-20-32M1110 102v45M1094 148h32M1145 70h40q-2 30-20 32q-18-2-20-32M1165 102v45M1149 148h32"/></g>';
    for(const x of [40,120,990]) s+=`<g fill="#e3bd72"><ellipse cx="${x}" cy="140" rx="10" ry="7"/><path d="M${x+7} 140V100q18 5 15 22q-4-11-12-11v29Z"/></g>`;
  }
  let top='';
  if(t==='jazz') for(let x=0;x<1200;x+=100){
    top+=`<path d="M${x} 4Q${x+50} 42 ${x+100} 4" fill="none" stroke="#c9a45c" stroke-width="1.5"/>`;
    for(const [d,y] of [[25,22],[50,27],[75,22]]) top+=c(x+d,y+4,5,'#ffd98a')+c(x+d,y+4,11,'#ffd98a',.2);
  }
  return svg('hd-scene','0 0 1200 170','xMidYMax slice',s)+svg('hd-top','0 0 1200 50','xMidYMin slice',top);
}
const leg=(x,y,h,f,r='')=>`<rect class="l ${r}" x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="${f}"/>`;
const el=(x,y,rx,ry,f,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${x2}/>`;
const path=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const grp=(k,b)=>`<g class="${k}">${b}</g>`;
const person=grp('g-man',leg(38,66,26,'#1f4d36')+leg(48,66,26,'#173d2a','r')
  +path('M36 36h20l6 34H30Z','#2e7d4f')+path('M37 36h18v7H37Z','#c62f36')+path('M50 40l5 18h-7l-3-17Z','#c62f36')
  +c(46,24,11,'#f0c4a0')+path('M34 22Q36 7 47 8Q58 8 58 21Z','#b8262f')+path('M34 19h24v5H34Z','#2e7d4f')+c(36,9,4,'#fff')+c(51,25,1.6,'#222'));
const rim='stroke="#8d93a8" stroke-width="1"';
const dog=grp('g-dog',`<g style="--d:.35s">${leg(92,76,16,'#15151a')+leg(99,76,16,'#2a2a32','r')+leg(114,76,16,'#2a2a32','r')+leg(121,76,16,'#15151a')}</g>`
  +path('M94 73Q82 68 80 58','none','class="tail" stroke="#22222a" stroke-width="5" stroke-linecap="round"')
  +el(108,74,19,9,'#1b1b21',rim)+el(120,76,5,6,'#eee')+c(128,62,9,'#1b1b21')+el(136,65,6,4,'#1b1b21',rim)+el(123,62,4,8,'#08080b',rim)+c(131,60,1.5,'#fff')+c(141,64,2,'#000'))
  +path('M56 52Q85 45 123 68','none','stroke="#c62f36" stroke-width="1.5"');
const fox=grp('g-fox',`<g style="--d:.5s">${leg(62,70,22,'#8c3f1c')+leg(72,70,22,'#5e2a12','r')+leg(96,70,22,'#5e2a12','r')+leg(106,70,22,'#8c3f1c')}</g>`
  +path('M62 66Q24 78 28 46Q42 62 66 58Z','#e8762d')+path('M28 46Q27 56 32 62L37 55Z','#fff')
  +el(84,67,27,12,'#e8762d')+path('M100 62V34L110 47L122 45L124 32L128 52L142 63Q122 74 100 62Z','#e8762d')+c(120,54,2,'#222')+c(141,63,3,'#222'));
const penguin=grp('g-pen',`<g style="--d:.7s">${leg(80,80,11,'#f2a53c')+leg(94,80,11,'#f2a53c','r')}</g>`
  +el(90,62,17,24,'#232838',rim)+el(95,66,10,17,'#fff')+c(97,49,2,'#222')+path('M105 52l12 4l-12 4Z','#f2a53c')+el(76,64,4,14,'#232838',rim));
const hare=grp('g-hare',`<g style="--d:.55s">${leg(68,72,20,'#dfe6ee')+leg(106,74,18,'#dfe6ee','r')}</g>`
  +c(60,64,6,'#fff')+el(84,68,24,14,'#f6f9fc')+el(74,73,13,11,'#e8eef5')+el(101,34,4,15,'#f6f9fc','transform="rotate(-14 101 48)"')+el(110,33,4,16,'#f6f9fc')+path('M110 22v18','none','stroke="#e8a5b0" stroke-width="2"')
  +c(108,55,12,'#f6f9fc')+c(113,52,2,'#222')+c(120,57,2,'#c9707f'));
const bear=grp('g-bear',`<g style="--d:1.3s">${[[44,'#cfd8e3',''],[60,'#eef2f6','r'],[100,'#cfd8e3','r'],[116,'#eef2f6','']].map(([x,f,r])=>`<rect class="l ${r}" x="${x}" y="62" width="14" height="32" rx="6" fill="${f}"/>`).join('')}</g>`
  +el(82,55,46,25,'#eef2f6')+c(58,50,21,'#eef2f6')+el(126,48,19,15,'#eef2f6')+el(144,54,11,8,'#eef2f6')+c(118,34,5,'#dbe3ec')+c(132,45,2,'#222')+c(154,53,3.5,'#222'));
const puffin=(x,y,delay)=>`<g transform="translate(${x} ${y})"><g class="g-puf" style="animation-delay:-${delay}s">`
  +el(20,20,15,11,'#232838',rim)+el(23,24,10,7,'#fff')+c(32,13,8,'#232838')+el(34,14,5,4.5,'#fff')+c(34,12,1.5,'#222')
  +path('M38 10L50 16L38 20Z','#f26b2c')+path('M38 11v8','none','stroke="#f2c14e" stroke-width="2"')
  +el(14,30,5,2,'#f26b2c')+el(10,14,13,5,'#3a4156',`class="wing" ${rim}`)+`</g></g>`;
const puffins=puffin(20,44,0)+puffin(72,24,.7)+puffin(120,48,1.2);

// One visit at a time, so the fox and penguin never share the screen. Speeds are pixels per second.
const CAST=[{art:person+dog,v:38},{art:fox,v:60},{art:penguin,v:22},{art:hare,v:70},{art:bear,v:26},{art:puffins,v:55}];
let visitor=null, wait=0, queue=[], prev=null;
function stopVisits(){ clearTimeout(wait); if(visitor) visitor.remove(); visitor=null; }
function planVisit(first){ wait=setTimeout(visit,first?2000+Math.random()*6000:8000+Math.random()*37000); }
function visit(){
  if(!queue.length){ queue=[...CAST].sort(()=>Math.random()-.5); if(queue[queue.length-1]===prev) queue.reverse(); }
  const who=prev=queue.pop(), right=Math.random()<.5, from=right?-200:innerWidth+20, to=right?innerWidth+20:-200;
  const t=document.createElement('template');
  t.innerHTML=`<svg class="wk" aria-hidden="true" viewBox="0 0 180 96"><g${right?'':' transform="matrix(-1 0 0 1 180 0)" style="transform-box:view-box"'}>${who.art}</g></svg>`;
  visitor=t.content.firstChild; document.body.append(visitor);
  visitor.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],{duration:Math.abs(to-from)/who.v*1000,fill:'both'})
    .onfinish=()=>{stopVisits(); planVisit()};
}

const cv=document.createElement('canvas'); cv.id='hd-fx'; cv.className='hd'; cv.setAttribute('aria-hidden','true');
const layer=document.createElement('div'); document.body.append(cv,layer);
const g=cv.getContext('2d'); let W,H,sparks=[],next=0;
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight}; size(); addEventListener('resize',size);
const flakes=Array.from({length:140},()=>({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.2}));
let last=0;
function frame(t){
  const dt=Math.min(.05,(t-last)/1000||0); last=t; g.clearRect(0,0,W,H);
  const on=cfg.theme!=='off', move=!still.matches;
  if(on&&cfg.snow){ g.fillStyle='rgba(238,244,251,.7)';
    for(const f of flakes){ if(move) f.y=(f.y+dt*f.r*.025)%1; g.beginPath(); g.arc(f.x*W+Math.sin(t/1500+f.r*9)*12,f.y*H,f.r,0,7); g.fill(); } }
  if(on&&cfg.fire&&move){
    if(t>next){ next=t+900+Math.random()*1200; const x=Math.random()*W,y=H*(.1+Math.random()*.4),col=['#f2c14e','#e8e4ff','#7fd1e0','#ff71ce'][Math.random()*4|0];
      for(let i=0;i<40;i++){const a=i/40*6.283,v=60+Math.random()*70; sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1.4,col});} }
    sparks=sparks.filter(p=>(p.life-=dt)>0);
    for(const p of sparks){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=40*dt; g.globalAlpha=Math.min(1,p.life); g.fillStyle=p.col; g.fillRect(p.x,p.y,3,3); }
    g.globalAlpha=1;
  } else sparks=[];
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const bar=document.querySelector('.topinner');
const sel=document.createElement('select'); sel.className='btn'; sel.setAttribute('aria-label','Choose theme');
sel.innerHTML=Object.entries(THEMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
bar.append(sel);
const btns=[['snow','Snow'],['fire','Fireworks'],['walk','Visitors']].map(([k,label])=>{
  const b=document.createElement('button'); b.className='btn'; b.type='button';
  b.onclick=()=>{cfg[k]=saved[k]=!cfg[k]; try{localStorage.setItem('gp_holiday_v2',JSON.stringify(saved))}catch(e){} apply()}; bar.append(b); return [b,k,label];
});
function apply(){
  const on=cfg.theme!=='off';
  root.dataset.theme=on?cfg.theme:BASE; sel.value=cfg.theme;
  layer.innerHTML=on?scene(cfg.theme):'';
  stopVisits(); if(on&&cfg.walk&&!still.matches) planVisit(true);
  for(const [b,k,label] of btns){ b.textContent=label+(cfg[k]?' on':' off'); b.setAttribute('aria-pressed',cfg[k]); b.hidden=!on; }
}
sel.onchange=()=>{cfg.theme=sel.value; defaults(); apply()};
apply();
})();
