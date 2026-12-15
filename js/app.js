/* Logic Arcade app: screens, progress, mascot and effects. Needs engine.js first. */
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const DIFF=['Easy','Medium','Hard'];

/* ---------- icons ---------- */
const IC={
 flame:'<svg viewBox="0 0 24 24"><path d="M12 1.5c1.2 4.2 6.5 6.3 6.5 12.5a6.5 6.5 0 0 1-13 0c0-3.2 2-5.3 3.2-6.4.1 2.2 1 3.4 2.3 3.6-.3-4.2-.7-6.6 1-9.7z" fill="#ff9600"/><path d="M12 12c1.2 2 3.2 3 3.2 5.2a3.2 3.2 0 0 1-6.4 0c0-2.1 2-3.2 3.2-5.2z" fill="#ffc93c"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13.5 2L4 13.5h7L9.5 22 20 9.5h-7.2z" fill="#ffc93c" stroke="#e9a51c" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 gem:'<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#4b5bff"/><path d="M2 9h20L12 21z" fill="#3442d6"/><path d="M8 3l-2 6h12l-2-6" fill="#8b98ff"/></svg>',
 star:'<svg viewBox="0 0 40 40"><path d="M20 4l4.9 10 11 1.6-8 7.8 1.9 11L20 29.2l-9.8 5.2 1.9-11-8-7.8 11-1.6z" fill="#fff"/></svg>',
 check:'<svg viewBox="0 0 40 40"><path d="M9 21l7 7 15-16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 trophy:'<svg viewBox="0 0 40 40"><path d="M12 6h16v8a8 8 0 0 1-16 0z" fill="#fff"/><path d="M12 9H7a5 5 0 0 0 5 6M28 9h5a5 5 0 0 1-5 6" fill="none" stroke="#fff" stroke-width="3"/><rect x="18" y="21" width="4" height="6" fill="#fff"/><rect x="13" y="27" width="14" height="5" rx="2" fill="#fff"/></svg>',
 paw:'<svg viewBox="0 0 40 40"><ellipse cx="20" cy="26" rx="9" ry="7.5" fill="#fff"/><circle cx="10" cy="16" r="3.6" fill="#fff"/><circle cx="16" cy="11" r="3.6" fill="#fff"/><circle cx="24" cy="11" r="3.6" fill="#fff"/><circle cx="30" cy="16" r="3.6" fill="#fff"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 slash:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M6 18L18 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 okc:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#22b35e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 badc:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#ff5a5f" stroke-width="3.5" stroke-linecap="round"/></svg>',
 pencil:'<svg viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="#ffc93c" stroke="#e9a51c" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 20l1-5 4 4z" fill="#3a2a1e"/></svg>',
 bulb:'<svg viewBox="0 0 24 24"><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.6.5.8 1.1.8 1.8V17h6v-.9c0-.7.3-1.3.8-1.8A6.5 6.5 0 0 0 12 2.5z" fill="#ffc93c" stroke="#e9a51c" stroke-width="1.4"/><rect x="9" y="18" width="6" height="3.5" rx="1.5" fill="#858aa3"/></svg>',
 arrow:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 review:'<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="#ff5a5f"/><path d="M14 22a8 8 0 1 0 2.5-5.8" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M13 12v6h6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 home:'<svg viewBox="0 0 28 28"><path d="M4 13L14 4l10 9v10a1.5 1.5 0 0 1-1.5 1.5H17v-7h-6v7H5.5A1.5 1.5 0 0 1 4 23z" fill="currentColor"/></svg>',
 user:'<svg viewBox="0 0 28 28"><circle cx="14" cy="9.5" r="5.5" fill="currentColor"/><path d="M4 25c1-6 5-9 10-9s9 3 10 9z" fill="currentColor"/></svg>'
};
const tile=(x,y,ch,r=0,c='#ffc93c',d='#e9a51c')=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-20" width="44" height="46" rx="10" fill="${d}"/><rect x="-22" y="-24" width="44" height="45" rx="10" fill="${c}"/><rect x="-16" y="-21" width="32" height="4" rx="2" fill="#fff" opacity=".5"/><text y="7" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="#3a2a1e">${ch}</text></g>`;
const ART={
 daily:d=>`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><circle cx="350" cy="10" r="70" fill="#fff" opacity=".12"/><circle cx="40" cy="120" r="60" fill="#fff" opacity=".1"/>
  <g transform="translate(250 14)"><rect x="0" y="6" width="82" height="80" rx="14" fill="#c9502f"/><rect x="0" y="0" width="82" height="80" rx="14" fill="#fff"/><rect x="0" y="0" width="82" height="24" rx="14" fill="#ff5a5f"/><rect x="0" y="12" width="82" height="12" fill="#ff5a5f"/><rect x="18" y="-6" width="7" height="16" rx="3.5" fill="#3a2a1e"/><rect x="57" y="-6" width="7" height="16" rx="3.5" fill="#3a2a1e"/><text x="41" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#23253a">${d}</text></g>
  ${tile(70,52,'F',-8)}${tile(130,62,'G',6)}${tile(190,48,'H',-4)}</svg>`,
 endless:()=>`<svg viewBox="0 0 400 104" preserveAspectRatio="xMidYMid slice"><path d="M30 52c40-50 90-50 130 0s90 50 130 0 90-50 130 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 22"/>
  ${tile(60,56,'J',-6)}${tile(124,46,'K',4)}${tile(188,58,'L',-3)}${tile(252,44,'M',7)}${tile(316,56,'N',-5)}<text x="372" y="64" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#fff" opacity=".7">…</text></svg>`
};

/* ---------- Barry the bear ---------- */
function bear(mood='happy',cls=''){
  const D='#3a2a1e';
  const eyes=mood==='cheer'
    ?`<path d="M38 58q6-8 12 0M70 58q6-8 12 0" fill="none" stroke="${D}" stroke-width="4.5" stroke-linecap="round"/>`
    :`<g class="eyes"><ellipse cx="44" cy="${mood==='think'?55:57}" rx="5" ry="6" fill="${D}"/><ellipse cx="76" cy="${mood==='think'?55:57}" rx="5" ry="6" fill="${D}"/><circle cx="45.8" cy="${mood==='think'?52.6:54.6}" r="1.9" fill="#fff"/><circle cx="77.8" cy="${mood==='think'?52.6:54.6}" r="1.9" fill="#fff"/></g>`;
  const brows=mood==='sad'?`<path d="M37 45l11 4M83 45l-11 4" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/>`:mood==='think'?`<path d="M38 44q6-4 12 0M71 47l11-2" fill="none" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/>`:'';
  const mouth={happy:`<path d="M53 81q7 6 14 0" fill="none" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/>`,
    cheer:`<path d="M50 79q10 15 20 0z" fill="${D}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/><path d="M55 86q5 3 10 0" fill="#ff8f8f"/>`,
    sad:`<path d="M53 85q7-6 14 0" fill="none" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/>`,
    think:`<path d="M55 83h10" stroke="${D}" stroke-width="3.5" stroke-linecap="round"/>`}[mood];
  return`<svg class="bear ${cls}" viewBox="0 0 120 134" aria-hidden="true"><ellipse cx="60" cy="130" rx="34" ry="4" fill="#000" opacity=".12"/>
   <ellipse cx="60" cy="111" rx="34" ry="21" fill="#e9a51c"/><ellipse cx="60" cy="108" rx="34" ry="20" fill="#ffc93c"/><ellipse cx="60" cy="114" rx="18" ry="11" fill="#fff1cc"/>
   <ellipse cx="31" cy="115" rx="9.5" ry="8" fill="#f5b42a"/><ellipse cx="89" cy="115" rx="9.5" ry="8" fill="#f5b42a"/>
   <g class="ears"><circle cx="28" cy="28" r="15.5" fill="#e9a51c"/><circle cx="28" cy="26.5" r="15" fill="#ffc93c"/><circle cx="28" cy="27" r="8" fill="#f7a38f"/><circle cx="92" cy="28" r="15.5" fill="#e9a51c"/><circle cx="92" cy="26.5" r="15" fill="#ffc93c"/><circle cx="92" cy="27" r="8" fill="#f7a38f"/></g>
   <ellipse cx="60" cy="63" rx="45" ry="39" fill="#e9a51c"/><ellipse cx="60" cy="60" rx="45" ry="38" fill="#ffc93c"/>
   <ellipse cx="38" cy="36" rx="13" ry="6.5" fill="#fff" opacity=".38" transform="rotate(-22 38 36)"/>
   <ellipse cx="60" cy="77" rx="19" ry="14" fill="#fff1cc"/>${eyes}${brows}
   <ellipse cx="31" cy="73" rx="7" ry="4.5" fill="#ff8f8f" opacity=".55"/><ellipse cx="89" cy="73" rx="7" ry="4.5" fill="#ff8f8f" opacity=".55"/>
   <path d="M53.5 69q6.5-3.5 13 0q0 6-6.5 8.5q-6.5-2.5-6.5-8.5z" fill="${D}"/><ellipse cx="58" cy="69.6" rx="2.4" ry="1.2" fill="#fff" opacity=".6"/>${mouth}
   <path d="M60 97l-12-7v13zM60 97l12-7v13z" fill="#4b5bff"/><circle cx="60" cy="97" r="4" fill="#3442d6"/></svg>`;
}
const medal=(c,glyph)=>`<svg viewBox="0 0 60 60"><circle cx="30" cy="32" r="25" fill="color-mix(in srgb,${c} 70%,#000)"/><circle cx="30" cy="29" r="25" fill="${c}"/><circle cx="30" cy="29" r="18" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>${glyph.replace('<svg ','<svg x="15" y="14" width="30" height="30" ')}</svg>`;

/* ---------- profile data ---------- */
const KEY='logicArcade.v1';
const def=()=>({xp:0,games:0,ans:0,cor:0,cat:{},streak:0,last:'',combo:0,best:0,daily:'',ach:{},sound:true,goal:30,gday:'',gxp:0,ediff:1,hist:{},mist:[],onb:false});
let P=def();
try{P=Object.assign(def(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>ymd(new Date());
const dayOff=n=>{const d=new Date();d.setDate(d.getDate()+n);return d};
const yday=()=>ymd(dayOff(-1));
if(P.gday&&P.gxp&&!P.hist[P.gday])P.hist[P.gday]=P.gxp;
const curStreak=()=>P.last===today()||P.last===yday()?P.streak:0;
const todayXP=()=>P.hist[today()]||0;
const RANKS=['Rookie','Sketcher','Sequencer','Inference Hunter','Contrapositive Ace','Game Breaker','170 Club','180 Legend'];
function lvl(xp){let L=1,need=100;while(xp>=need){xp-=need;L++;need=100+40*(L-1)}return{L,into:xp,need,rank:RANKS[Math.min(RANKS.length-1,Math.floor((L-1)/2))]}}
const CATS={list:'Which order works',must:'Must be true',could:'Could be true',except:'Cannot be true',cond:'"If" questions',complete:'Complete list'};
const ACH=[
 ['first','First game','#ff9600',IC.star],['perfect','Flawless','#ffc93c',IC.check],['hard','Hard, no misses','#e14fa4',IC.trophy],
 ['combo10','10 in a row','#ff5a5f',IC.star],['goal','Daily goal','#22b35e',IC.check],['daily','Daily puzzle','#00a5c7',IC.star],
 ['endless20','Marathon','#16c2a3',IC.trophy],['review','Second look','#ff7a59',IC.check],['sketch','Diagrammer','#8a5cf6',IC.paw],
 ['streak3','3-day streak','#ff9600',IC.star],['streak7','7-day streak','#ff5a5f',IC.trophy],['games25','25 games','#4b5bff',IC.paw]];
const TIPS=[
 'Write the contrapositive of every if-then rule. "If A then B" also means "if not B, then not A."',
 'On "must be true," try to build one valid setup where a choice fails. If you can, cross it out.',
 'Blocks like "immediately before" are powerful. Place them first and the rest falls into line.',
 'On "could be true," four answers are impossible. Hunt for the rule each one breaks.',
 'For "which order works," check one rule at a time against all five choices.',
 '"Exactly one between" means the two are always two spots apart. Map every place that fits.',
 'In grouping games, count the seats. If exactly 3 are in, each "in" you place shrinks the options.',
 'An "if" question adds a new rule just for that question. Sketch it fresh before reading choices.',
 'Use the sketch board to test a hunch before you commit. Check sketch tells you if it still works.'];

/* ---------- sound ---------- */
let AC;
function sfx(t){if(!P.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime;
  const seq={ok:[[659,0],[988,.09]],bad:[[330,0],[247,.12]],tap:[[600,0]],win:[[523,0],[659,.1],[784,.2],[1047,.32]],combo:[[784,0],[988,.08],[1175,.16]]}[t];
  for(const[f,d]of seq){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,n+d);g.gain.linearRampToValueAtTime(t==='tap'?.05:.15,n+d+.01);g.gain.exponentialRampToValueAtTime(.001,n+d+.28);o.connect(g).connect(AC.destination);o.start(n+d);o.stop(n+d+.3)}}catch(e){}}

/* ---------- effects ---------- */
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(){
  if(still())return;const c=$('#fx'),x=c.getContext('2d'),dpr=devicePixelRatio||1,W=innerWidth,H=innerHeight;
  c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  const cols=['#4b5bff','#ffc93c','#22b35e','#ff5a5f','#ff9600','#16c2a3'];
  const ps=Array.from({length:160},(_,i)=>({x:W/2+(Math.random()-.5)*80,y:H*.3,vx:(Math.random()-.5)*20,vy:-Math.random()*20-8,r:Math.random()*7+5,c:cols[i%6],a:Math.random()*6,va:(Math.random()-.5)*.3}));
  let n=0;const f=()=>{x.clearRect(0,0,W,H);for(const p of ps){p.vy+=.7;p.vx*=.98;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()}
    if(++n<95)requestAnimationFrame(f);else x.clearRect(0,0,W,H)};f();
}
function countUp(el,to,suffix=''){if(!el)return;if(still()){el.textContent=to+suffix;return}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/550);el.textContent=Math.round(to*(1-(1-k)**3))+suffix;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function floatXP(n,from){if(!from)return;const r=from.getBoundingClientRect(),e=document.createElement('div');e.className='xpf';e.textContent=`+${n} XP`;e.style.left=(r.left+r.width/2-40)+'px';e.style.top=(r.top-10)+'px';document.body.append(e);setTimeout(()=>e.remove(),750)}
function burst(text){const e=document.createElement('div');e.className='burst';e.innerHTML=`<div>${IC.flame}${esc(text)}</div>`;document.body.append(e);setTimeout(()=>e.remove(),950)}
let tt;function toast(s){const e=$('#toast');e.textContent=s;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2000)}
const later=f=>requestAnimationFrame(()=>requestAnimationFrame(f));

/* ---------- tabs ---------- */
let tab='home';
function show(where){
  const inScreen=where==='screen';
  $('#home').hidden=inScreen||tab!=='home';$('#profile').hidden=inScreen||tab!=='profile';
  $('#nav').hidden=inScreen;$('#topbar').hidden=inScreen;$('#screen').hidden=!inScreen;
  for(const b of $('#nav').querySelectorAll('button'))b.setAttribute('aria-current',b.dataset.tab===tab);
}
$('#nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx('tap');tab=b.dataset.tab;tab==='home'?renderHome():renderProfile();show();scrollTo(0,0)};
function renderTop(){
  const l=lvl(P.xp),st=curStreak();
  $('#sStreak').innerHTML=`${IC.flame}${st}`;$('#sStreak').classList.toggle('off',!st);
  $('#sLv').innerHTML=`${IC.gem}${l.L}`;
}

/* ---------- home ---------- */
function renderHome(){
  renderTop();
  const h=new Date().getHours(),greet=h<5?'Up late?':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  const tip=TIPS[(hash(today())>>>3)%TIPS.length];
  const tx=todayXP(),pct=Math.min(1,tx/P.goal),C=2*Math.PI*30;
  const week=[];for(let i=-6;i<=0;i++){const d=dayOff(i),k=ymd(d);week.push(`<div class="${P.hist[k]?'on':''} ${i===0?'now':''}"><i>${IC.flame}</i>${'SMTWTFS'[d.getDay()]}</div>`)}
  const done=P.daily===today(),acc=P.ans?Math.round(100*P.cor/P.ans)+'%':'–',nm=P.mist.length;
  $('#homeIn').innerHTML=`
   <section class="hero">${bear('happy','bob')}<div><small>${greet}</small><h1>Ready to reason?</h1><div class="tipb"><b>Barry's tip</b>${esc(tip)}</div></div></section>
   <section class="goal"><div class="ring ${pct>=1?'full':''}"><svg viewBox="0 0 76 76"><circle class="tr" cx="38" cy="38" r="30"/><circle class="fg" cx="38" cy="38" r="30" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><span><div>${tx}<small>/${P.goal} XP</small></div></span></div>
     <div><h3>${pct>=1?'Goal reached':'Daily goal'}</h3><div class="sub">${pct>=1?'Nice. Anything more is a bonus.':`${P.goal-tx} XP to go today`}</div><div class="week">${week.join('')}</div></div></section>
   <div class="lbl">Play</div>
   <button class="mode" id="daily" style="--c:#ff7a59;animation-delay:.04s"><div class="art">${ART.daily(new Date().getDate())}${done?`<span class="chipdone">${IC.okc}Solved</span>`:''}</div>
     <div class="body"><div><b>Daily puzzle</b><span>${done?'Solved today. Tap to replay.':'One new game a day · double XP'}</span></div><span class="go">${IC.arrow}</span></div></button>
   <div class="mode" style="--c:#16c2a3;animation-delay:.07s"><button id="endless" style="all:unset;display:block;width:100%;cursor:pointer"><div class="art">${ART.endless()}</div>
     <div class="body"><div><b>Endless</b><span>Fresh games until you stop</span></div><span class="go">${IC.arrow}</span></div></button>
     <div class="seg" id="endDiff">${DIFF.map((d,i)=>`<button data-d="${i}" aria-pressed="${P.ediff===i}">${d}</button>`).join('')}</div></div>
   ${nm?`<button class="mini" id="review">${IC.review}<div><b>Review mistakes</b><span>Replay questions you missed</span></div><span class="count">${nm}</span></button>`:''}
   <div class="lbl">Your stats</div>
   <div class="strip"><div><b>${P.games}</b><span>Games</span></div><div><b>${acc}</b><span>Accuracy</span></div><div><b>${P.best}</b><span>Best run</span></div></div>`;
  later(()=>{const fg=$('#homeIn .fg');if(fg)fg.style.strokeDashoffset=C*(1-pct)});
  $('#daily').onclick=()=>{sfx('tap');startIntro({mode:'daily',kind:'mix',diff:1,seed:hash('daily-'+today())})};
  $('#endless').onclick=()=>{sfx('tap');startIntro({mode:'endless',kind:'mix',diff:P.ediff})};
  $('#endDiff').onclick=e=>{const b=e.target.closest('button');if(!b)return;P.ediff=+b.dataset.d;save();sfx('tap');for(const x of $('#endDiff').children)x.setAttribute('aria-pressed',x===b)};
  if(nm)$('#review').onclick=()=>{sfx('tap');startReview()};
}
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};

/* ---------- profile ---------- */
function renderProfile(){
  renderTop();
  const l=lvl(P.xp),acc=P.ans?Math.round(100*P.cor/P.ans):0;
  const days=[];for(let i=-6;i<=0;i++){const d=dayOff(i);days.push({k:ymd(d),l:'SMTWTFS'[d.getDay()],v:P.hist[ymd(d)]||0,now:i===0})}
  const mx=Math.max(P.goal,...days.map(d=>d.v));
  $('#profIn').innerHTML=`<section class="pcard">${bear('happy','bob')}<h1>Level ${l.L}</h1><div class="sub">${l.rank}</div>
     <div class="xpbar"><i style="width:0"></i></div><div class="sub" style="font-size:14px">${l.into} / ${l.need} XP to level ${l.L+1}</div></section>
    <div class="grid2">
      <div class="tile">${IC.flame}<div><b>${curStreak()}</b><span>Day streak</span></div></div>
      <div class="tile">${IC.bolt}<div><b>${P.xp}</b><span>Total XP</span></div></div>
      <div class="tile">${IC.gem}<div><b>${P.games}</b><span>Games played</span></div></div>
      <div class="tile">${IC.okc}<div><b>${P.ans?acc+'%':'–'}</b><span>Accuracy</span></div></div>
    </div>
    <section class="sec"><h2>This week</h2><div class="bars">${days.map(d=>`<div class="${d.now?'now':''}"><b>${d.v||''}</b><i data-h="${Math.round(100*d.v/mx)}"></i><em>${d.l}</em></div>`).join('')}</div></section>
    <section class="sec"><h2>Badges</h2><div class="badges">${ACH.map(([id,n,c,g])=>`<div class="bd ${P.ach[id]?'':'off'}">${medal(c,g)}${n}</div>`).join('')}</div></section>
    <section class="sec"><h2>By question type</h2>${Object.entries(CATS).map(([k,n])=>{const[c,t]=P.cat[k]||[0,0];const pc=t?Math.round(100*c/t):0;return`<div class="cat"><span>${n}</span><div class="xpbar"><i style="width:0" data-w="${pc}"></i></div><em>${t?pc+'%':'–'}</em></div>`}).join('')}</section>
    <section class="sec"><h2>Settings</h2>
      <div class="set"><span>Sound effects</span><button class="tog" id="tSound" aria-pressed="${P.sound}" aria-label="Sound effects"></button></div>
      <div class="set"><span>Daily XP goal</span><div class="segs" id="tGoal">${[20,30,50].map(g=>`<button data-g="${g}" aria-pressed="${P.goal===g}">${g}</button>`).join('')}</div></div>
      <div class="set"><span>Meet Barry again</span><button class="pill" id="tOnb">Show intro</button></div>
      <div class="set"><button class="linkbtn" id="tReset">Reset all progress</button></div>
    </section>`;
  later(()=>{$('#profIn .pcard .xpbar i').style.width=(100*l.into/l.need)+'%';
    for(const i of document.querySelectorAll('#profIn i[data-w]'))i.style.width=i.dataset.w+'%';
    for(const i of document.querySelectorAll('#profIn i[data-h]'))i.style.height=Math.max(4,+i.dataset.h)+'%'});
  $('#tSound').onclick=()=>{P.sound=!P.sound;save();$('#tSound').setAttribute('aria-pressed',P.sound);sfx('tap')};
  $('#tGoal').onclick=e=>{const b=e.target.closest('button');if(b){P.goal=+b.dataset.g;save();renderProfile();sfx('tap')}};
  $('#tOnb').onclick=()=>onboarding(0);
  $('#tReset').onclick=()=>sheet(`<div style="text-align:center">${bear('sad')}<h2 style="margin-top:8px">Reset all progress?</h2><p class="sub">XP, streaks, badges and stats go back to zero. This can't be undone.</p><div style="display:grid;gap:12px;margin-top:16px"><button class="b3" data-close>Keep my progress</button><button class="b3 bad" id="doReset">Reset everything</button></div></div>`,
    ()=>{$('#doReset').onclick=()=>{const keep={sound:P.sound,onb:true};P=Object.assign(def(),keep);save();closeSheet();renderProfile();toast('Progress reset. Fresh start!')}});
}

/* ---------- sheet ---------- */
function sheet(html,after){
  $('#layer').innerHTML=`<div class="scrim" id="scrim"></div><div class="sheet pad"><div class="col"><div class="grab"></div>${html}</div></div>`;
  $('#scrim').onclick=closeSheet;for(const b of $('#layer').querySelectorAll('[data-close]'))b.onclick=closeSheet;
  after&&after();
}
const closeSheet=()=>{$('#layer').innerHTML=''};

/* ---------- onboarding ---------- */
const ONB=[
 {m:'cheer',h:"Hi, I'm Barry!",p:"I'll be your study buddy for logic games, the classic LSAT puzzles. Every game here is brand new and checked to have a real answer."},
 {m:'think',h:'Read the rules, then reason',p:'Each game gives you a setup and a few rules. They stay on screen while you answer five questions about them.',demo:1},
 {m:'happy',h:'Sketch it out',p:'Tap tiles into slots to test an idea. "Check sketch" tells you if it still works or which rule it breaks.'},
 {m:'cheer',h:'No timer. Ever.',p:'Play the daily puzzle, or go endless. Cross out answers, grab a hint, and review your mistakes later.'}];
function onboarding(i){
  const o=ONB[i];
  $('#onb').hidden=false;
  $('#onb').innerHTML=`<div class="slide pad" key="${i}"><div class="col">${o.demo?`<div class="demo">${['F','','H','G',''].map((c,j)=>`<span class="${c?'':'e'}" style="animation-delay:${j*.05}s">${c}</span>`).join('')}</div>`:''}${bear(o.m,o.m==='cheer'?'hop':'bob')}<h1>${o.h}</h1><p>${o.p}</p></div></div>
    <div class="foot2 pad"><div class="col"><div class="dotsb">${ONB.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><button class="b3" id="onbNext">${i<ONB.length-1?'Next':"Let's go"}</button></div></div>`;
  $('#onbNext').onclick=()=>{sfx('tap');if(i<ONB.length-1)onboarding(i+1);else{P.onb=true;save();$('#onb').hidden=true;$('#onb').innerHTML='';renderHome()}};
}

/* ---------- game session ---------- */
let Gm=null;
function loadGame(spec,diff,seed){
  seedR(seed);
  const kind=spec==='mix'?pick(['order','group','dist']):spec;
  const G=(kind==='order'?buildOrder:kind==='group'?buildGroup:buildDist)(diff);
  const Q=makeQs(G);seedR(Date.now()>>>0);
  return{G,Q,kind};
}
function freshBoard(G){return Array(G.n).fill(G.kind==='order'?-1:0)}
function startIntro(opts,rs){
  const seed=rs?.seed??opts.seed??(Math.random()*4294967296>>>0);
  const {G,Q}=loadGame(opts.kind,opts.diff,seed);
  Gm={opts,seed,spec:opts.kind,G,Q,qi:0,sel:-1,chk:false,res:[],gain:0,run:0,runBest:0,sk:freshBoard(G),chip:-1,phase:'intro',base:0,gameNo:1,strike:[],elim:[],hints:0,setupOpen:false};
  if(rs)Object.assign(Gm,{qi:rs.qi,sel:rs.sel,chk:rs.chk,res:rs.res,gain:rs.gain,run:rs.run||0,runBest:rs.runBest||0,sk:rs.sk,phase:rs.phase||'q',base:rs.base||0,gameNo:rs.gameNo||1,strike:rs.strike||[],elim:rs.elim||[]});
  Gm.phase==='intro'?renderIntro():renderLesson();show('screen');scrollTo(0,0);
}
function startReview(){
  P.mist=P.mist.filter(m=>m.v===2);const items=P.mist.slice(-10).reverse();if(!items.length)return;
  Gm={opts:{mode:'review',diff:items[0].diff},items,ii:0,res:[],gain:0,run:0,runBest:0,phase:'intro',strike:[],elim:[],hints:0,base:0,gameNo:1,setupOpen:false};
  loadReviewItem();renderIntro();show('screen');scrollTo(0,0);
}
function loadReviewItem(){
  const it=Gm.items[Gm.ii],{G,Q}=loadGame(it.spec,it.diff,it.seed);
  Object.assign(Gm,{G,Q:[Q[it.qi]||Q[0]],seed:it.seed,spec:it.spec,qi:0,sel:-1,chk:false,sk:freshBoard(G),chip:-1,strike:[],elim:[],base:Gm.res.length,setupOpen:true});
}
const isLast=()=>Gm.opts.mode==='review'?Gm.ii>=Gm.items.length-1:Gm.qi>=Gm.Q.length-1;
const rulesHTML=G=>`<p class="intro">${esc(G.intro)}</p><ol class="rules">${G.R.map(r=>`<li><span>${esc(r.s)}</span></li>`).join('')}</ol>`;
function renderIntro(){
  const o=Gm.opts,G=Gm.G;
  const title={daily:'Daily puzzle',endless:'Endless',review:'Review mistakes'}[o.mode];
  const sub=o.mode==='review'?`${Gm.items.length} ${Gm.items.length>1?'questions':'question'} you missed · no timer`:`${G.label} · ${DIFF[o.diff]} · no timer`;
  $('#screen').innerHTML=`<div class="center pad"><div class="col enter">
    ${bear('cheer','hop')}<h1>${title}</h1><div class="sub">${sub}</div>
    ${o.mode==='review'?`<p class="sub" style="margin:18px 0 24px">Each question comes with its own game and rules. Get one right and it leaves your list.</p>`:`<div class="setupcard"><b style="display:block;margin-bottom:6px">The setup</b>${rulesHTML(G)}</div>`}
    <button class="b3" id="go">Start</button><p class="sub" style="font-size:14px;margin-top:12px">${o.mode==='endless'?'New games keep coming until you tap ✕.':'The rules stay on screen with every question.'}</p>
  </div></div>`;
  $('#go').onclick=()=>{sfx('tap');Gm.phase='q';renderLesson();scrollTo(0,0)};
}
function renderLesson(){
  $('#screen').innerHTML=`<div class="les">
    <div class="ltop pad"><div class="col"><button class="xbtn" id="quit" aria-label="Quit">${IC.x}</button><div class="prog"><i id="prog"></i></div><span class="streak" id="run"></span></div></div>
    <div class="lmain pad"><div class="col" id="qbox"></div></div>
    <div class="foot pad" id="foot"></div></div>`;
  $('#quit').onclick=quitAsk;renderQ();
}
function progress(){
  const o=Gm.opts;
  const f=o.mode==='review'?Gm.res.length/Gm.items.length:(Gm.res.length-Gm.base)/Gm.Q.length;
  $('#prog').style.width=(100*f)+'%';
  $('#run').innerHTML=Gm.run>=2?`${IC.flame}${Gm.run}`:'';
}
function renderQ(anim=true){
  const q=Gm.Q[Gm.qi],G=Gm.G,o=Gm.opts;progress();
  const mood=!Gm.chk?'think':q.ch[Gm.sel].ok?'cheer':'sad';
  const tag=o.mode==='endless'?`Game ${Gm.gameNo} · ${DIFF[o.diff]}`:o.mode==='review'?`Review ${Gm.ii+1} of ${Gm.items.length}`:`Daily · ${G.label}`;
  $('#qbox').innerHTML=`<div class="rcard"><div class="rhead"><div><small>${tag}</small><b>Rules</b></div><button class="pill" id="tSketch">${IC.pencil}Sketch</button></div>
    <details id="setup" ${Gm.setupOpen?'open':''}><summary>Setup</summary><p class="intro">${esc(G.intro)}</p></details>
    <ol class="rules">${G.R.map(r=>`<li><span>${esc(r.s)}</span></li>`).join('')}</ol></div>
    <div class="${anim?'enter':''}">
    <div class="ask">${bear(mood,Gm.chk&&q.ch[Gm.sel].ok?'hop':'bob')}<div class="say">${esc(q.stem)}</div></div>
    ${Gm.chk?'':`<div class="qtools"><span>Tap ⊘ to cross out a choice</span><button class="pill" id="hint" ${Gm.elim.length>=2?'disabled':''}>${IC.bulb}Hint${Gm.elim.length?` (${2-Gm.elim.length} left)`:''}</button></div>`}
    <div id="choices">${q.ch.map((c,i)=>{let cl='';
      if(Gm.chk)cl=c.ok?'ok':i===Gm.sel?'bad':'dim';else{if(i===Gm.sel)cl='sel';if(Gm.elim.includes(i))cl+=' elim';else if(Gm.strike.includes(i))cl+=' struck'}
      const dis=Gm.chk||Gm.elim.includes(i);
      return`<div class="chw ${cl}"><button class="ch" data-i="${i}" ${dis?'disabled':''}><b>${'ABCDE'[i]}</b><span>${esc(c.s)}</span></button>${Gm.chk?'':`<button class="sx" data-x="${i}" aria-label="Cross out ${'ABCDE'[i]}" ${Gm.elim.includes(i)?'disabled':''}>${IC.slash}</button>`}</div>`}).join('')}</div></div>`;
  $('#tSketch').onclick=openSketch;
  $('#setup').ontoggle=e=>{Gm.setupOpen=e.target.open};
  const h=$('#hint');if(h)h.onclick=useHint;
  $('#choices').onclick=e=>{if(Gm.chk)return;
    const x=e.target.closest('.sx');if(x){const i=+x.dataset.x;Gm.strike=Gm.strike.includes(i)?Gm.strike.filter(v=>v!==i):[...Gm.strike,i];if(Gm.sel===i&&Gm.strike.includes(i))Gm.sel=-1;sfx('tap');renderQ(false);return}
    const b=e.target.closest('.ch');if(!b)return;const i=+b.dataset.i;Gm.sel=i;Gm.strike=Gm.strike.filter(v=>v!==i);sfx('tap');renderQ(false)};
  renderFoot();
}
function useHint(){
  const q=Gm.Q[Gm.qi],c=q.ch.map((_,i)=>i).filter(i=>!q.ch[i].ok&&!Gm.elim.includes(i));
  if(!c.length||Gm.elim.length>=2)return;const i=rnd(c);Gm.elim.push(i);if(Gm.sel===i)Gm.sel=-1;
  sfx('tap');toast(`(${'ABCDE'[i]}) is out. ${q.ch[i].why}`);renderQ(false);
}
const PRAISE=['Nice!','Great job!','Correct!','Nailed it!','Sharp!','You got it!','Beary good!'];
function renderFoot(){
  const f=$('#foot'),q=Gm.Q[Gm.qi];
  if(!Gm.chk){f.className='foot pad';f.innerHTML=`<div class="col"><button class="b3" id="act" ${Gm.sel<0?'disabled':''}>Check</button></div>`}
  else{
    const ok=!!q.ch[Gm.sel].ok,ri=q.ch.findIndex(c=>c.ok),last=isLast(),m=Gm.opts.mode;
    f.className='foot pad '+(ok?'ok':'bad');
    f.innerHTML=`<div class="col"><div class="fb"><span class="ic">${ok?IC.okc:IC.badc}</span><div><b>${ok?Gm.praise:'Not quite'}</b>${ok?'':`<p>Answer: (${'ABCDE'[ri]}) ${esc(q.ch[ri].s)}</p><p>Your pick: ${esc(q.ch[Gm.sel].why)}</p>`}<p>${ok?esc(q.ch[ri].why):'Why '+'ABCDE'[ri]+': '+esc(q.ch[ri].why)}</p></div></div><button class="b3 ${ok?'ok':'bad'}" id="act">${last?(m==='endless'?'Next game':'Finish'):'Continue'}</button></div>`;
  }
  $('#act').onclick=act;
}
function act(){
  const o=Gm.opts;
  if(!Gm.chk){
    const q=Gm.Q[Gm.qi],ok=!!q.ch[Gm.sel].ok,mult=[1,1.5,2][Gm.G?o.diff:1];
    Gm.chk=true;Gm.praise=rnd(PRAISE);Gm.res.push(ok);P.ans++;const c=P.cat[q.cat]||(P.cat[q.cat]=[0,0]);c[1]++;
    const myQi=o.mode==='review'?Gm.items[Gm.ii].qi:Gm.qi;
    if(ok){P.cor++;c[0]++;P.combo++;P.best=Math.max(P.best,P.combo);Gm.run++;Gm.runBest=Math.max(Gm.runBest,Gm.run);
      const x=Math.max(3,Math.round(10*mult)+Math.min(2*(Gm.run-1),8)-3*Gm.elim.length);Gm.gain+=x;sfx('ok');
      if(o.mode==='review'){const it=Gm.items[Gm.ii];P.mist=P.mist.filter(m=>!(m.seed===it.seed&&m.qi===it.qi));P.ach.review=1}
      renderQ(false);floatXP(x,$('#act'));
      if(Gm.run>=3)setTimeout(()=>{burst(`${Gm.run} in a row!`);sfx('combo')},120);
    }else{P.combo=0;Gm.run=0;sfx('bad');
      if(o.mode!=='review'&&!P.mist.some(m=>m.seed===Gm.seed&&m.qi===myQi)){P.mist.push({v:2,seed:Gm.seed,spec:Gm.spec,diff:o.diff,qi:myQi});if(P.mist.length>40)P.mist.shift()}
      renderQ(false)}
    save();
  }else if(o.mode==='review'){if(Gm.ii<Gm.items.length-1){Gm.ii++;loadReviewItem();renderQ();scrollTo(0,0)}else finish()}
  else if(!isLast()){Gm.qi++;Gm.sel=-1;Gm.chk=false;Gm.strike=[];Gm.elim=[];renderQ();scrollTo({top:0,behavior:still()?'auto':'smooth'})}
  else if(o.mode==='endless')nextGame();
  else finish();
}
function nextGame(){
  const seed=Math.random()*4294967296>>>0,{G,Q}=loadGame('mix',Gm.opts.diff,seed);
  Object.assign(Gm,{seed,spec:'mix',G,Q,qi:0,sel:-1,chk:false,base:Gm.res.length,gameNo:Gm.gameNo+1,sk:freshBoard(G),chip:-1,strike:[],elim:[],setupOpen:false});
  renderQ();scrollTo({top:0,behavior:still()?'auto':'smooth'});toast(`Game ${Gm.gameNo}: a fresh ${G.label.toLowerCase()}`);
}
function quitAsk(){
  const n=Gm.res.length,keep=Gm.opts.mode!=='daily'&&n;
  sheet(`<div style="text-align:center">${bear('sad')}<h2 style="margin-top:8px">${keep?'End this session?':'Leave this game?'}</h2><p class="sub">${keep?`You've answered ${n} ${n>1?'questions':'question'}. Your XP is saved when you end.`:"Progress on this game won't be saved. No pressure either way."}</p>
    <div style="display:grid;gap:12px;margin-top:16px"><button class="b3" data-close>Keep going</button><button class="b3 ghost" id="leave">${keep?'End and save':'Leave'}</button></div></div>`,
    ()=>{$('#leave').onclick=()=>{closeSheet();if(keep)finish();else{Gm=null;tab='home';renderHome();show()}}});
}

/* ---------- sketch ---------- */
function openSketch(){
  sfx('tap');
  sheet(`<h2>Sketch board</h2><div id="skbody"></div><div class="divider"></div><h2>Rules</h2>${rulesHTML(Gm.G)}<button class="b3 ghost" data-close style="margin-top:14px">Done</button>`,renderSketch);
}
function renderSketch(){
  const G=Gm.G,ini=i=>G.E[i][0];let body;
  if(G.kind==='order'){
    body=`<p class="hint">Tap a tile, then a slot. Tap a filled slot to clear it.</p>
      <div class="slots" style="--n:${G.n}">${range(G.n).map(k=>{const e=Gm.sk[k];return`<button class="slot ${e>=0?'f':''}" data-k="${k}" aria-label="Slot ${k+1}">${e>=0?ini(e):''}<span>${k+1}</span></button>`}).join('')}</div>
      <div class="chips">${range(G.n).map(i=>`<button class="chip ${Gm.chip===i?'on':''} ${Gm.sk.includes(i)?'used':''}" data-e="${i}" aria-label="${esc(G.E[i])}">${ini(i)}</button>`).join('')}</div>`;
  }else{
    const z=(v,name,cl)=>{const xs=range(G.n).filter(i=>Gm.sk[i]===v);return`<div class="zone ${cl}"><b>${name}${G.kind!=='group'?'':v===1?` ${xs.length}/${G.K}`:v===2?` ${xs.length}/${G.n-G.K}`:''}</b><div class="chips">${xs.map(i=>`<button class="chip" data-e="${i}" aria-label="${esc(G.E[i])}">${ini(i)}</button>`).join('')}</div></div>`};
    body=G.kind==='group'?`<p class="hint">Tap a tile to move it: undecided, then in, then out.</p><div class="zones">${z(0,'Undecided','')}${z(1,'In','in')}${z(2,'Out','out')}</div>`
      :`<p class="hint">Tap a tile to move it to the next ${esc(G.th.gu)}.</p><div class="zones" style="grid-template-columns:repeat(${G.m+1},minmax(0,1fr))">${z(0,'Undecided','')}${G.gs.map((g,k)=>z(k+1,esc(cap(g)),'')).join('')}</div>`;
  }
  const keep=$('#skmsg')?.outerHTML||'<div class="skmsg" id="skmsg"></div>';
  $('#skbody').innerHTML=`${body}<p class="legend">${G.E.map(e=>`${e[0]} = ${esc(e)}`).join(' · ')}</p>
    <div class="skrow"><button class="b3 ghost" id="skClr">Clear</button><button class="b3" id="skChk">Check sketch</button></div>${keep}`;
  $('#skbody').onclick=skClick;
}
function skClick(e){
  const G=Gm.G,t=e.target;
  if(t.closest('#skClr')){Gm.sk=freshBoard(G);Gm.chip=-1;renderSketch();$('#skmsg').textContent='';return}
  if(t.closest('#skChk')){checkSketch();return}
  const chip=t.closest('.chip'),slot=t.closest('.slot');
  if(chip){sfx('tap');const i=+chip.dataset.e;if(G.kind==='group')Gm.sk[i]=(Gm.sk[i]+1)%3;else if(G.kind==='dist')Gm.sk[i]=(Gm.sk[i]+1)%(G.m+1);else Gm.chip=Gm.chip===i?-1:i;renderSketch();return}
  if(slot){const k=+slot.dataset.k;if(Gm.chip>=0){Gm.sk=Gm.sk.map(v=>v===Gm.chip?-1:v);Gm.sk[k]=Gm.chip;Gm.chip=-1;sfx('tap')}else Gm.sk[k]=-1;renderSketch()}
}
function checkSketch(){
  const G=Gm.G,sk=Gm.sk;let msg,cl='';
  const fits=G.kind==='order'?w=>sk.every((e,k)=>e<0||w.o[k]===e):G.kind==='dist'?w=>sk.every((v,x)=>!v||w[x]===v-1):w=>sk.every((v,x)=>!v||I(w,x)===(v===1?1:0));
  const ins=sk.filter(v=>v===1).length,outs=sk.filter(v=>v===2).length;
  if(G.kind==='group'&&(ins>G.K||outs>G.n-G.K)){msg=`Too many ${ins>G.K?'in':'out'}. Exactly ${G.K} are ${G.v}.`;cl='bad'}
  else{
    const S=G.S.filter(i=>fits(G.W[i])),complete=G.kind==='order'?sk.every(e=>e>=0):G.kind==='dist'?sk.every(v=>v):ins===G.K,placed=G.kind==='order'?sk.some(e=>e>=0):sk.some(v=>v);
    if(!placed)msg='Place a few tiles first, then check.';
    else if(S.length){
      if(complete){msg='That works. Every rule is satisfied.';cl='good';sfx('ok');if(!P.ach.sketch){P.ach.sketch=1;save();toast('New badge: Diagrammer')}}
      else{msg=`So far so good. ${S.length} valid ${S.length>1?G.wds:G.wd} still fit.`;cl='good'}
    }else{
      const bad=[];for(let j=0;j<G.R.length;j++){const b=1<<j;if(G.W.some((w,i)=>(G.M[i]|b)===G.full&&fits(w)))bad.push(j+1)}
      msg=bad.length?`Dead end: this breaks rule ${andList(bad)}.`:`Dead end: no valid ${G.wd} fits this.`;cl='bad';sfx('bad');
    }
  }
  const m=$('#skmsg');m.textContent=msg;m.className='skmsg '+cl;
}

/* ---------- finish ---------- */
function finish(){
  const o=Gm.opts,sc=Gm.res.filter(Boolean).length,tot=Gm.res.length,mult=[1,1.5,2][o.diff||1];
  if(!tot){Gm=null;tab='home';renderHome();show();return}
  let x=Gm.gain+5;if(sc===tot&&tot>=5)x+=Math.round(20*mult);
  if(o.mode==='daily'&&P.daily!==today()){x*=2;P.daily=today()}
  const before=lvl(P.xp);P.xp+=x;P.games++;
  const wasGoal=todayXP()>=P.goal;P.hist[today()]=todayXP()+x;
  const ks=Object.keys(P.hist).sort();while(ks.length>60)delete P.hist[ks.shift()];
  if(P.last!==today()){P.streak=P.last===yday()?P.streak+1:1;P.last=today()}
  const had={...P.ach},earn=id=>{P.ach[id]=1};
  earn('first');if(sc===tot&&tot>=5)earn('perfect');if(sc===tot&&tot>=5&&o.diff===2)earn('hard');
  if(P.best>=10)earn('combo10');if(o.mode==='daily')earn('daily');if(todayXP()>=P.goal)earn('goal');
  if(o.mode==='endless'&&tot>=20)earn('endless20');
  if(P.streak>=3)earn('streak3');if(P.streak>=7)earn('streak7');if(P.games>=25)earn('games25');
  save();
  const after=lvl(P.xp),fresh=ACH.filter(a=>P.ach[a[0]]&&!had[a[0]]),acc=Math.round(100*sc/tot);
  const title=o.mode==='endless'?'Session complete!':o.mode==='review'?'Review done!':sc===tot?'Daily solved, perfectly!':'Daily puzzle done!';
  const sub=o.mode==='endless'?`${tot} questions across ${Gm.gameNo} ${Gm.gameNo>1?'games':'game'}.`:o.mode==='review'?`${sc} of ${tot} fixed. ${P.mist.length?P.mist.length+' left to review.':'Your list is clear.'}`:sc===tot?'Every answer right.':sc>=3?'Solid reasoning.':'Every miss is a pattern you will spot next time.';
  $('#screen').innerHTML=`<div class="center pad"><div class="col">
    ${bear('cheer','hop')}<h1>${title}</h1><div class="sub">${sub}</div>
    <div class="res3">
      <div class="rc" style="--c:#ffc93c"><small>XP earned</small><b>${IC.bolt}<span id="r1">0</span></b></div>
      <div class="rc" style="--c:#22b35e"><small>Accuracy</small><b><span id="r2">0</span></b></div>
      <div class="rc" style="--c:#ff9600"><small>Best run</small><b>${IC.flame}<span id="r3">0</span></b></div>
    </div>
    ${after.L>before.L?`<div class="lvup">Level up! You're now level ${after.L} · ${after.rank}</div>`:''}
    ${!wasGoal&&todayXP()>=P.goal?`<div class="lvup">Daily goal reached: ${P.goal} XP</div>`:''}
    ${fresh.length?`<div class="newb">${fresh.map(([id,n,c,g])=>`<div class="bd">${medal(c,g)}${n}</div>`).join('')}</div>`:''}
    <button class="b3" id="cont">Continue</button></div></div>`;
  const rb=Gm.runBest;Gm=null;scrollTo(0,0);sfx('win');confetti();
  countUp($('#r1'),x);countUp($('#r2'),acc,'%');countUp($('#r3'),rb);
  $('#cont').onclick=()=>{sfx('tap');tab='home';renderHome();show();scrollTo(0,0)};
}

/* ---------- boot ---------- */
window.claude?.hot?.snapshot?.(()=>Gm&&Gm.opts.mode!=='review'?{g:{opts:Gm.opts,seed:Gm.seed,qi:Gm.qi,sel:Gm.sel,chk:Gm.chk,res:Gm.res,gain:Gm.gain,run:Gm.run,runBest:Gm.runBest,sk:Gm.sk,phase:Gm.phase,base:Gm.base,gameNo:Gm.gameNo}}:{tab});
const boot=d=>{
  if(d?.tab)tab=d.tab;renderHome();renderProfile();show();
  if(d&&d.g){try{startIntro(d.g.opts,d.g)}catch(e){show()}}
  else if(!P.onb)onboarding(0);
};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
