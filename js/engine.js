/* Logic Arcade puzzle engine: game generation, solver and question builder. */
let rng=Math.random;
const seedR=a=>{a>>>=0;rng=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=n=>Math.floor(rng()*n),pick=a=>a[ri(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];
const ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth'];
const LET='ABCDE';
const andList=a=>a.length<2?String(a[0]??''):a.length===2?`${a[0]} and ${a[1]}`:a.slice(0,-1).join(', ')+', and '+a[a.length-1];

/* ---------- themes ---------- */
const OT=[
 {u:'song',up:'songs',names:['Fado','Gospel','Highlife','Jazz','Klezmer','Lullaby','Mambo','Nocturne'],intro:(n,l)=>`A radio host will play exactly ${n} songs during a set: ${l}. The songs are played one at a time, each exactly once, in an order that meets these conditions:`},
 {u:'lecture',up:'lectures',names:['Farrow','Gupta','Hale','Jansen','Kwon','Lopez','Moreau','Nakamura'],intro:(n,l)=>`Exactly ${n} historians, ${l}, will each give one lecture in a series. The lectures are given one per day on ${n} consecutive days, in an order that meets these conditions:`},
 {u:'dish',up:'dishes',names:['Fennel','Gnocchi','Halibut','Jicama','Kale','Lamb','Miso','Nectarine'],intro:(n,l)=>`A chef will serve a tasting menu of exactly ${n} dishes, ${l}, one at a time. The serving order meets these conditions:`},
 {u:'audition',up:'auditions',names:['Ferris','Greer','Hollis','Joplin','Kaur','Lark','Mendez','Nunez'],intro:(n,l)=>`A theater will audition exactly ${n} actors, ${l}, one at a time. The audition order meets these conditions:`}
];
const GT=[
 {up:'swimmers',v:'selected',names:['Fong','Gallo','Hart','Jett','Kiri','Lowe','Mayer','Nolan'],intro:(n,k,l)=>`A coach will select exactly ${k} of ${n} swimmers, ${l}, for a relay team. The selection meets these conditions:`},
 {up:'council members',v:'appointed',names:['Ford','Gill','Hsu','Jabari','Kline','Lund','Moss','Ng'],intro:(n,k,l)=>`Exactly ${k} of ${n} council members, ${l}, will be appointed to a budget committee. The appointments meet these conditions:`},
 {up:'cities',v:'visited',names:['Florence','Geneva','Havana','Jakarta','Kyoto','Lima','Madrid','Nairobi'],intro:(n,k,l)=>`A traveler will visit exactly ${k} of ${n} cities, ${l}, on a trip. The cities visited meet these conditions:`},
 {up:'paintings',v:'exhibited',names:['Fjord','Garden','Harbor','Jester','Kite','Lantern','Meadow','Nightfall'],intro:(n,k,l)=>`A gallery will exhibit exactly ${k} of ${n} paintings, ${l}. The choice of paintings meets these conditions:`}
];

/* ---------- engine ---------- */
const PC={};
function perms(n){
  if(PC[n])return PC[n];
  const out=[],a=range(n);
  const rec=k=>{if(k===n){const p=Array(n);a.forEach((e,i)=>p[e]=i);p.o=a.slice();out.push(p);return}
    for(let i=k;i<n;i++){[a[k],a[i]]=[a[i],a[k]];rec(k+1);[a[k],a[i]]=[a[i],a[k]]}};
  rec(0);return PC[n]=out;
}
function solve(W,R,lo,hi){
  const full=(1<<R.length)-1,M=new Uint8Array(W.length),S=[],near=Array(R.length).fill(0);
  for(let i=0;i<W.length;i++){let m=0;for(let j=0;j<R.length;j++)if(R[j].f(W[i]))m|=1<<j;M[i]=m;
    const miss=full^m;if(!miss)S.push(i);else if(!(miss&(miss-1)))near[31-Math.clz32(miss)]++}
  if(S.length<lo||S.length>hi||near.some(x=>!x))return null;
  return{W,R,M,S,full,near};
}
function oRule(n,N,th,pw){
  const [x,y,z,w]=shuf(range(n)),end=pick([0,n-1]);
  switch(pick(['b','b','b','i','i','na','ad','gap','nat','nat','at','c','c','e','cp'])){
    case 'b':return{k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is earlier than ${N(y)}.`};
    case 'i':return{k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is immediately before ${N(y)}.`};
    case 'na':return{f:p=>Math.abs(p[x]-p[y])!==1,s:`${N(x)} and ${N(y)} are not consecutive.`};
    case 'ad':return{f:p=>Math.abs(p[x]-p[y])===1,s:`${N(x)} is either immediately before or immediately after ${N(y)}.`};
    case 'gap':{const d=1+ri(2);return{f:p=>Math.abs(p[x]-p[y])===d+1,s:`Exactly ${d===1?'one':'two'} ${d===1?th.u+' comes':th.up+' come'} between ${N(x)} and ${N(y)}.`}}
    case 'nat':return{k:`n${x},${end}`,f:p=>p[x]!==end,s:`${N(x)} is not ${pw(end)}.`};
    case 'at':{const k=ri(n);return{k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}.`}}
    case 'c':return{f:p=>!(p[x]<p[y])||p[z]<p[w],s:`If ${N(x)} is earlier than ${N(y)}, then ${N(z)} is earlier than ${N(w)}.`};
    case 'cp':{const k=ri(n);return{f:p=>p[x]!==k||p[y]<p[z],s:`If ${N(x)} is ${pw(k)}, then ${N(y)} is earlier than ${N(z)}.`}}
    default:return{f:p=>p[x]===end||p[y]===end,s:`Either ${N(x)} or ${N(y)} is ${pw(end)}.`};
  }
}
const I=(s,i)=>s>>i&1;
function gRule(n,N,v){
  const [x,y,z]=shuf(range(n)),pk=(a,b)=>`${Math.min(a,b)},${Math.max(a,b)}`;
  switch(pick(['ii','ii','io','io','oi','oo','iff','ino2','bb'])){
    case 'ii':return{f:s=>!I(s,x)||I(s,y),s:`If ${N(x)} is ${v}, then ${N(y)} is ${v}.`};
    case 'io':return{k:`bo${pk(x,y)}`,f:s=>!I(s,x)||!I(s,y),s:`If ${N(x)} is ${v}, then ${N(y)} is not ${v}.`};
    case 'oi':return{k:`ne${pk(x,y)}`,f:s=>I(s,x)||I(s,y),s:`If ${N(x)} is not ${v}, then ${N(y)} is ${v}.`};
    case 'oo':return{f:s=>I(s,x)||!I(s,y),s:`If ${N(x)} is not ${v}, then ${N(y)} is not ${v}.`};
    case 'iff':return{f:s=>I(s,x)===I(s,y),s:`${N(x)} is ${v} if, and only if, ${N(y)} is ${v}.`};
    case 'ino2':return{f:s=>!I(s,x)||(!I(s,y)&&!I(s,z)),s:`If ${N(x)} is ${v}, then neither ${N(y)} nor ${N(z)} is ${v}.`};
    default:return{f:s=>!(I(s,x)&&I(s,y))||I(s,z),s:`If both ${N(x)} and ${N(y)} are ${v}, then ${N(z)} is ${v}.`};
  }
}
function build(W,mk,nr,lo,hi){
  for(let t=0;t<900;t++){
    const R=[],seen=new Set();let g=0;
    while(R.length<nr&&g++<50){const r=mk();if(!seen.has(r.s)){seen.add(r.s);R.push(r)}}
    const s=solve(W,R,lo,hi);if(s)return s;
  }
  for(let t=0;t<2000;t++){const R=range(nr).map(mk);const s=solve(W,R,1,W.length/4);if(s)return s}
  return solve(W,[mk()],1,1e9)||solve(W,[{f:()=>true,s:'No extra conditions.'}],1,1e9);
}
function buildOrder(d){
  const n=[5,6,7][d],nr=[4,5,6][d],[lo,hi]=[[3,14],[2,12],[2,10]][d];
  const th=pick(OT),E=shuf(th.names).slice(0,n).sort(),N=i=>E[i],pw=k=>k===n-1?'last':ORD[k];
  const W=perms(n),G=build(W,()=>oRule(n,N,th,pw),nr,lo,hi);
  const st=[];
  for(const x of range(n))for(const k of range(n))st.push({k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}`,c:1});
  for(const x of range(n))for(const y of range(n))if(x!==y){
    st.push({k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is earlier than ${N(y)}`,c:1});
    st.push({k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is immediately before ${N(y)}`,c:1});
  }
  return Object.assign(G,{kind:'order',n,E,N,pw,th,st,wd:'order',wds:'orders',
    label:'Ordering game',intro:th.intro(n,andList(E)),
    listStem:`Which one of the following could be the order of the ${th.up}, from first to last?`,
    show:p=>p.o.map(N).join(', ')});
}
function buildGroup(d){
  const n=[6,7,8][d],K=[3,pick([3,4]),4][d],nr=[3,4,5][d],[lo,hi]=[[3,12],[2,10],[2,9]][d];
  const th=pick(GT),E=shuf(th.names).slice(0,n).sort(),N=i=>E[i],v=th.v;
  const W=[];for(let s=0;s<1<<n;s++){let c=0,t=s;while(t){c+=t&1;t>>=1}if(c===K)W.push(s)}
  const G=build(W,()=>gRule(n,N,v),nr,lo,hi);
  const st=[];
  for(const x of range(n)){st.push({k:`in${x}`,f:s=>I(s,x)===1,s:`${N(x)} is ${v}`,c:1});st.push({k:`out${x}`,f:s=>!I(s,x),s:`${N(x)} is not ${v}`,c:1})}
  for(const x of range(n))for(const y of range(n))if(x<y){
    st.push({k:`bo${x},${y}`,f:s=>I(s,x)&&I(s,y),s:`${N(x)} and ${N(y)} are both ${v}`,pair:`${N(x)} and ${N(y)}`});
    st.push({k:`ne${x},${y}`,f:s=>!I(s,x)&&!I(s,y),s:`Neither ${N(x)} nor ${N(y)} is ${v}`});
  }
  return Object.assign(G,{kind:'group',n,K,E,N,v,th,st,wd:'selection',wds:'selections',
    label:'Grouping game',intro:th.intro(n,K,andList(E)),
    listStem:`Which one of the following could be a complete and accurate list of the ${th.up} ${v}?`,
    show:s=>E.filter((_,i)=>I(s,i)).join(', ')});
}

/* ---------- questions ---------- */
const cnt=(G,st,S)=>{let c=0;for(const i of S)if(st.f(G.W[i]))c++;return c};
const ruleKeys=G=>new Set(G.R.map(r=>r.k).filter(Boolean));
const exWhere=(G,S,fn)=>G.show(G.W[pick(S.filter(i=>fn(G.W[i])))]);
function culprit(G,st,cond){
  const need=[];
  for(let j=0;j<G.R.length;j++){const b=1<<j;
    for(let i=0;i<G.W.length;i++){if((G.M[i]|b)===G.full&&st.f(G.W[i])&&(!cond||cond.f(G.W[i]))){need.push(j+1);break}}}
  const base=need.length?`Impossible: it clashes with ${need.length>1?'rules':'rule'} ${andList(need)}`:`Impossible: no ${G.wd} survives the rules with this`;
  return base+(cond?', given the new condition.':'.');
}
function pickCond(G){
  const c=shuf(G.st.filter(s=>s.c)).find(s=>{const k=cnt(G,s,G.S);return k>0&&k<G.S.length});
  return c||null;
}
const stemIf=(cond,rest)=>cond?`If ${cond.s}, ${rest}`:rest.charAt(0).toUpperCase()+rest.slice(1);
function qList(G){
  const rs=shuf(range(G.R.length)).filter(i=>G.near[i]).slice(0,4);
  if(rs.length<4)return null;
  const ch=[{s:G.show(G.W[pick(G.S)]),ok:1,why:'Meets every rule.'}];
  for(const j of rs){const b=1<<j,c=[];G.M.forEach((m,i)=>{if(m!==G.full&&(m|b)===G.full)c.push(i)});
    ch.push({s:G.show(G.W[pick(c)]),ok:0,why:`Breaks rule ${j+1}: ${G.R[j].s}`})}
  return{cat:'list',stem:G.listStem,ch:shuf(ch)};
}
function qMust(G,cond){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const rk=ruleKeys(G);
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S),g:cnt(G,s,G.S)}));
  const must=all.filter(x=>x.c===S.length&&!rk.has(x.s.k)&&(!cond||x.g<G.S.length));
  const maybe=all.filter(x=>x.c>0&&x.c<S.length);
  if(!must.length||maybe.length<4)return null;
  const r=pick(must);
  const ch=[{s:r.s.s,ok:1,why:`Forced: it holds in every workable ${G.wd}${cond?' once the condition is added':''} (${S.length} in all).`}];
  for(const x of shuf(maybe).slice(0,4))ch.push({s:x.s.s,ok:0,why:`Not forced. This ${G.wd} works without it: ${exWhere(G,S,w=>!x.s.f(w))}.`});
  return{cat:cond?'cond':'must',stem:stemIf(cond,'which one of the following must be true?'),ch:shuf(ch)};
}
function qCould(G,cond){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S)}));
  const can=all.filter(x=>x.c>0&&x.c<S.length),no=all.filter(x=>x.c===0);
  if(!can.length||no.length<4)return null;
  const r=pick(can);
  const ch=[{s:r.s.s,ok:1,why:`Possible, for example: ${exWhere(G,S,r.s.f)}.`}];
  for(const x of shuf(no).slice(0,4))ch.push({s:x.s.s,ok:0,why:culprit(G,x.s,cond)});
  return{cat:cond?'cond':'could',stem:stemIf(cond,'which one of the following could be true?'),ch:shuf(ch)};
}
function qExcept(G,cond,mode){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S)}));
  const no=all.filter(x=>x.c===0),can=all.filter(x=>x.c>0&&x.c<S.length);
  if(!no.length||can.length<4)return null;
  const rk=ruleKeys(G),pref=no.filter(x=>!rk.has(x.s.k)),r=pick(pref.length?pref:no);
  const ch=[{s:r.s.s,ok:1,why:culprit(G,r.s,cond)}];
  for(const x of shuf(can).slice(0,4))ch.push({s:x.s.s,ok:0,why:`This can happen: ${exWhere(G,S,x.s.f)}.`});
  const rest=mode==='c'?'which one of the following CANNOT be true?':'each of the following could be true EXCEPT:';
  return{cat:cond?'cond':'except',stem:stemIf(cond,rest),ch:shuf(ch)};
}
function qComplete(G){
  const k=ri(G.n),can=range(G.n).filter(x=>G.S.some(i=>G.W[i][x]===k));
  if(can.length<2||can.length>=G.n)return null;
  const key=a=>a.slice().sort((p,q)=>p-q).join(),others=range(G.n).filter(x=>!can.includes(x));
  const opts=new Map([[key(can),can]]);let g=0;
  while(opts.size<5&&g++<80){const v=can.slice(),r=ri(3);
    if(r===0&&v.length>1)v.splice(ri(v.length),1);else if(r===1)v.push(pick(others));else{v.splice(ri(v.length),1);v.push(pick(others))}
    const kk=key(v);if(v.length&&!opts.has(kk))opts.set(kk,v)}
  if(opts.size<5)return null;
  const ck=key(can),pw=G.pw(k);
  const ch=[...opts.values()].map(v=>{
    const s=v.slice().sort((p,q)=>p-q).map(G.N).join(', ');
    if(key(v)===ck)return{s,ok:1,why:`Each of these can be ${pw}, and no other can.`};
    const extra=v.find(x=>!can.includes(x)),miss=can.find(x=>!v.includes(x));
    return{s,ok:0,why:extra!==undefined?`${G.N(extra)} can never be ${pw}.`:`Missing ${G.N(miss)}, which can be ${pw}: ${exWhere(G,G.S,p=>p[miss]===k)}.`};
  });
  return{cat:'complete',stem:`Which one of the following is a complete and accurate list of the ${G.th.up}, any one of which could be ${pw}?`,ch:shuf(ch)};
}
function qPair(G){
  const prs=G.st.filter(s=>s.pair).map(s=>({s,c:cnt(G,s,G.S)}));
  const no=prs.filter(x=>x.c===0),yes=prs.filter(x=>x.c>0);
  if(!no.length||yes.length<4)return null;
  const rk=ruleKeys(G),pref=no.filter(x=>!rk.has(x.s.k)),r=pick(pref.length?pref:no);
  const ch=[{s:r.s.pair,ok:1,why:culprit(G,r.s,null)}];
  for(const x of shuf(yes).slice(0,4))ch.push({s:x.s.pair,ok:0,why:`Both can be ${G.v}: ${exWhere(G,G.S,x.s.f)}.`});
  return{cat:'except',stem:`Which one of the following is a pair of ${G.th.up} that CANNOT both be ${G.v}?`,ch:shuf(ch)};
}
function gen(G,t){
  switch(t){
    case 'list':return qList(G);
    case 'must':return qMust(G);
    case 'could':return qCould(G);
    case 'except':return qExcept(G,null,'e');
    case 'cannot':return qExcept(G,null,'c');
    case 'cond':{const c=pickCond(G);return c&&(rng()<.6?qMust(G,c):qCould(G,c))}
    case 'cond2':{const c=pickCond(G);return c&&(rng()<.5?qExcept(G,c,'e'):qCould(G,c))}
    case 'complete':return qComplete(G);
    case 'pair':return qPair(G);
  }
}
function makeQs(G){
  const plan=['list',pick(['must','could']),'cond',pick(['except','cannot']),G.kind==='order'?pick(['complete','cond2']):pick(['pair','cond2'])];
  const Q=[];
  for(const t of plan){
    let q=null;for(let a=0;a<25&&!q;a++)q=gen(G,t);
    if(!q)for(const alt of shuf(['must','could','except','cannot','cond','cond2'])){for(let a=0;a<12&&!q;a++)q=gen(G,alt);if(q)break}
    if(q&&!Q.some(x=>x.stem===q.stem&&x.ch[0].s===q.ch[0].s))Q.push(q);
  }
  return Q;
}


