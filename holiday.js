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
.wk{position:fixed;bottom:4px;left:0;width:150px;height:80px;pointer-events:none;z-index:15}
.wa{transform:translateX(12vw);animation:go 22s linear infinite}
.wb{transform:translateX(70vw);animation:back 22s linear 11s infinite backwards}
.l{transform-box:fill-box;transform-origin:top;animation:step .5s ease-in-out infinite alternate}
.r{animation-direction:alternate-reverse}
@keyframes go{0%{transform:translateX(-200px)}60%,100%{transform:translateX(100vw)}}
@keyframes back{0%{transform:translateX(100vw)}60%,100%{transform:translateX(-200px)}}
@keyframes step{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
@media (prefers-reduced-motion:reduce){.wk,.l{animation:none}}`;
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
const person=leg(22,68,22,'#5b6b8c')+leg(34,68,22,'#465472','r')+'<rect x="16" y="38" width="30" height="36" rx="13" fill="#d9554a"/><circle cx="31" cy="26" r="15" fill="#f4c9a3"/><path d="M15 23Q18 4 31 5Q45 4 47 23Z" fill="#3f8558"/><circle cx="31" cy="4" r="5" fill="#fff"/><circle cx="37" cy="27" r="2" fill="#222"/><rect x="18" y="37" width="28" height="8" rx="4" fill="#f2c14e"/>';
const dog=leg(78,72,18,'#a8713f')+leg(100,72,18,'#a8713f','r')+'<path d="M42 54Q75 40 104 63" stroke="#f3ede4" stroke-width="1.5" fill="none"/><rect x="72" y="60" width="40" height="20" rx="10" fill="#c98d52"/><circle cx="114" cy="56" r="13" fill="#c98d52"/><ellipse cx="107" cy="52" rx="5" ry="11" fill="#8a5a30"/><circle cx="119" cy="53" r="2" fill="#222"/><circle cx="127" cy="59" r="3" fill="#222"/><path d="M75 65Q62 58 64 46" stroke="#c98d52" stroke-width="6" fill="none" stroke-linecap="round"/>';
const fox=leg(38,70,20,'#8c3f1c')+leg(62,70,20,'#8c3f1c','r')+'<path d="M76 68Q112 76 108 46Q96 62 74 58Z" fill="#e8762d"/><ellipse cx="54" cy="67" rx="26" ry="13" fill="#e8762d"/><path d="M8 62L24 46L22 30L34 44L44 32V62Q32 74 8 62Z" fill="#e8762d"/><circle cx="28" cy="54" r="2" fill="#222"/><circle cx="9" cy="62" r="3" fill="#222"/>';
const penguin=leg(143,80,10,'#f2a53c')+leg(155,80,10,'#f2a53c','r')+'<ellipse cx="152" cy="64" rx="17" ry="23" fill="#2b3142" stroke="#c9d4e6"/><ellipse cx="148" cy="68" rx="10" ry="16" fill="#fff"/><circle cx="146" cy="52" r="2" fill="#222"/><path d="M138 57l-10 4l11 3Z" fill="#f2a53c"/>';
const walker=(k,b)=>`<svg class="wk ${k}" aria-hidden="true" viewBox="0 0 180 96">${b}</svg>`;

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
  layer.innerHTML=on?scene(cfg.theme)+(cfg.walk?walker('wa',person+dog)+walker('wb',fox+penguin):''):'';
  for(const [b,k,label] of btns){ b.textContent=label+(cfg[k]?' on':' off'); b.setAttribute('aria-pressed',cfg[k]); b.hidden=!on; }
}
sel.onchange=()=>{cfg.theme=sel.value; defaults(); apply()};
apply();
})();
