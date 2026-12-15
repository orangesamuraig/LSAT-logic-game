/* Logic Arcade puzzle engine: game generation, solver and question builder. Needs data.js first. */
let rng=Math.random;
const seedR=a=>{a>>>=0;rng=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=n=>Math.floor(rng()*n),pick=a=>a[ri(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];
const ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth'];
const NUM=['zero','one','two','three','four','five','six','seven','eight'];
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const LET='ABCDE';
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const andList=a=>a.length<2?String(a[0]??''):a.length===2?`${a[0]} and ${a[1]}`:a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const orList=a=>a.length<2?String(a[0]??''):a.length===2?`${a[0]} or ${a[1]}`:a.slice(0,-1).join(', ')+', or '+a[a.length-1];

/* fresh names with distinct first letters (sketch tiles use the first letter) */
const PEOPLE=p=>p==='surname'||p==='first'||p==='person'?(rng()<.6?'surname':'first'):p;
/* endless scenarios assembled from parts */
const CAT_P=[['returning','new'],['local','visiting'],['senior','junior'],['remote','in-person'],['experienced','first-time'],['morning','evening']];
const CAT_T=[['new','classic'],['large','small'],['domestic','imported'],['bright','dark'],['long','short'],['rare','common']];
function procOrder(){
  const day=rng()<.25;
  if(rng()<.5){const[ph,u,up]=pick(ACT_P);return{fr:day?'day':'time',pool:'person',u,up,tx:`${ph} exactly {n} ${up}, {l}, ${day?'one per day from {days}':pick(SEQ)}.`,cats:pick(CAT_P)}}
  const[ph,u,up,pool]=pick(ACT_T);return{fr:day?'day':'time',pool,u,up,tx:`${ph} exactly {n} ${up}, {l}, ${day?'one per day from {days}':pick(SEQ)}.`,cats:pick(CAT_T)};
}
function procGroup(){const[ph,up,v,pool]=pick(GRP_GEN);return{pool,up,v,tx:`${ph} {q} of {n} ${up}, {l}${pick(GRP_PURPOSE)}.`}}
function procDist(){
  const[pool,up]=pick(DST_UNITS),[gu,gus,pre]=pick(pool==='person'?BOX:BOX_T),L=pick(LABELS),short=/^[A-Z0-9]$/.test(L[0]);
  const on=short?`${pre} ${gu} {g}`:`${pre} the {g} ${gu}`;
  return{pool,up,gu,gus,g2:L.slice(0,2),g3:L,on,same:`${pre} the same ${gu}`,diff:`${pre} different ${gus}`,tx:`Exactly {n} ${up}, {l}, are each assigned to exactly one ${gu}: {gs}.`};
}
function drawNames(pool,n){
  const L=POOLS[pool],used=new Set(),out=[];
  for(let t=0;t<4000&&out.length<n;t++){const w=L[ri(L.length)],c=w[0].normalize('NFD')[0].toUpperCase();if(!used.has(c)){used.add(c);out.push(w)}}
  return out.sort();
}
const fill=(tx,o)=>tx.replace(/\{(\w+)\}/g,(m,k)=>o[k]??m);

/* ---------- ordering frames ---------- */
const FR={
 time:{bef:'earlier than',imm:'immediately before',adj:'consecutive',pw:(k,n)=>k===n-1?'last':ORD[k],the:(k,u,n)=>`The ${k===n-1?'last':ORD[k]} ${u}`,ord:'from first to last',ext:(h,x)=>`What is the ${h?'latest':'earliest'} that ${x} could be?`},
 day:{bef:'earlier in the week than',imm:'on the day immediately before',adj:'on consecutive days',pw:k=>`on ${DAYS[k]}`,the:(k,u)=>`The ${u} on ${DAYS[k]}`,ord:'from the first day to the last',ext:(h,x)=>`What is the ${h?'latest':'earliest'} day ${x} could be scheduled?`},
 lr:{bef:'to the left of',imm:'immediately to the left of',adj:'next to each other',pw:k=>`in position ${k+1}`,the:(k,u)=>`The ${u} in position ${k+1}`,ord:'from left to right',ext:(h,x)=>`What is the ${h?'rightmost':'leftmost'} position ${x} could be in?`},
 floor:{bef:'on a lower floor than',imm:'on the floor immediately below',adj:'on adjacent floors',pw:k=>`on floor ${k+1}`,the:(k,u)=>`The ${u} on floor ${k+1}`,ord:'from the bottom floor to the top',ext:(h,x)=>`What is the ${h?'highest':'lowest'} floor ${x} could be on?`},
 race:{bef:'ahead of',imm:'immediately ahead of',adj:'in consecutive places',pw:(k,n)=>k===n-1?'in last place':`in ${ORD[k]} place`,the:(k,u,n)=>`The ${u} in ${k===n-1?'last':ORD[k]} place`,ord:'from first place to last',ext:(h,x)=>`What is the ${h?'worst':'best'} place ${x} could finish in?`},
 rank:{bef:'ranked higher than',imm:'ranked immediately above',adj:'ranked consecutively',pw:(k,n)=>k===n-1?'ranked last':`ranked ${ORD[k]}`,the:(k,u,n)=>`The ${u} ranked ${k===n-1?'last':ORD[k]}`,ord:'from highest ranked to lowest',ext:(h,x)=>`What is the ${h?'lowest':'highest'} that ${x} could be ranked?`}
};

/* ---------- solver ---------- */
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
function build(W,mk,nr,lo,hi){
  for(let t=0;t<900;t++){
    const R=[],seen=new Set();let g=0;
    while(R.length<nr&&g++<60){const r=mk();if(r&&!seen.has(r.s)){seen.add(r.s);R.push(r)}}
    const s=solve(W,R,lo,hi);if(s)return s;
  }
  for(let t=0;t<2000;t++){const R=range(nr).map(mk).filter(Boolean);const s=solve(W,R,1,W.length/4);if(s)return s}
  return solve(W,[{f:()=>true,s:'No extra conditions.'}],1,1e9);
}
const pk=(a,b)=>`${Math.min(a,b)},${Math.max(a,b)}`;
const I=(s,i)=>s>>i&1;

/* ---------- ordering (with optional categories) ---------- */
function oRule(n,N,sc,F,pw,C){
  const [x,y,z,w]=shuf(range(n)),end=pick([0,n-1]),one=d=>d===1?`one ${sc.u} is`:`${NUM[d]} ${sc.up} are`;
  const types=['b','b','b','i','i','na','ad','gap','nat','nat','at','c','c','cp','e','bt','b2','xo','ne2','un','af'];
  if(C)types.push('nc','nc','endc','endc','xb','ca');
  switch(pick(types)){
    case 'b':return{k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is ${F.bef} ${N(y)}.`};
    case 'i':return{k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is ${F.imm} ${N(y)}.`};
    case 'na':return{f:p=>Math.abs(p[x]-p[y])!==1,s:`${N(x)} and ${N(y)} are not ${F.adj}.`};
    case 'ad':return{f:p=>Math.abs(p[x]-p[y])===1,s:`${N(x)} and ${N(y)} are ${F.adj}.`};
    case 'gap':{const d=1+ri(2);return{f:p=>Math.abs(p[x]-p[y])===d+1,s:`Exactly ${one(d)} between ${N(x)} and ${N(y)}.`}}
    case 'nat':return{k:`n${x},${end}`,f:p=>p[x]!==end,s:`${N(x)} is not ${pw(end)}.`};
    case 'at':{const k=ri(n);return{k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}.`}}
    case 'c':return{f:p=>!(p[x]<p[y])||p[z]<p[w],s:`If ${N(x)} is ${F.bef} ${N(y)}, then ${N(z)} is ${F.bef} ${N(w)}.`};
    case 'cp':{const k=ri(n);return{f:p=>p[x]!==k||p[y]<p[z],s:`If ${N(x)} is ${pw(k)}, then ${N(y)} is ${F.bef} ${N(z)}.`}}
    case 'e':return{f:p=>p[x]===end||p[y]===end,s:`Either ${N(x)} or ${N(y)} is ${pw(end)}.`};
    case 'bt':return{f:p=>(p[y]<p[x]&&p[x]<p[z])||(p[z]<p[x]&&p[x]<p[y]),s:`${N(x)} is somewhere between ${N(y)} and ${N(z)}.`};
    case 'b2':return{f:p=>p[x]<p[y]&&p[x]<p[z],s:`${N(x)} is ${F.bef} both ${N(y)} and ${N(z)}.`};
    case 'xo':return{f:p=>(p[x]<p[y])!==(p[x]<p[z]),s:`${N(x)} is ${F.bef} ${N(y)} or ${F.bef} ${N(z)}, but not both.`};
    case 'ne2':return{f:p=>p[x]!==end&&p[y]!==end,s:`Neither ${N(x)} nor ${N(y)} is ${pw(end)}.`};
    case 'un':return{f:p=>p[x]<p[y]||p[z]<p[w],s:`Unless ${N(x)} is ${F.bef} ${N(y)}, ${N(z)} is ${F.bef} ${N(w)}.`};
    case 'nc':return{f:p=>{for(let i=0;i<n-1;i++)if(!C.a[p.o[i]]&&!C.a[p.o[i+1]])return false;return true},s:`No two ${C.b} ${sc.up} are ${F.adj}.`};
    case 'endc':{const isA=rng()<.5;return{f:p=>C.a[p.o[end]]===isA,s:`${F.the(end,sc.u,n)} is ${isA?C.A:C.b}.`}}
    case 'xb':{const xs=range(n).filter(i=>C.a[i]);const v=pick(xs);return{f:p=>range(n).every(j=>C.a[j]||p[v]<p[j]),s:`${N(v)} is ${F.bef} every ${C.b} ${sc.u}.`}}
    case 'ca':{const ys=range(n).filter(i=>!C.a[i]);const v=pick(ys);return{f:p=>[p.o[p[v]-1],p.o[p[v]+1]].some(j=>j!==undefined&&C.a[j]),s:`${N(v)} is ${F.adj.startsWith('on ')||F.adj.startsWith('in ')?'next to':'next to'} at least one ${C.A} ${sc.u}.`}}
    default:return{f:p=>!(p[y]===p[x]+1||p[x]===p[y]+1)||p[z]<p[x],s:`If ${N(x)} and ${N(y)} are ${F.adj}, then ${N(z)} is ${F.bef} ${N(x)}.`};
  }
}
function buildOrder(d){
  const sc=rng()<.55?procOrder():pick(ORD_SC),F=FR[sc.fr],n=[5+ri(2),6+ri(2),7][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,16],[2,12],[2,9]][d];
  const E=drawNames(PEOPLE(sc.pool),n),N=i=>E[i],pw=k=>F.pw(k,n);
  let C=null,catTx='';
  if(sc.cats&&rng()<.45){const k=2+ri(Math.max(1,Math.floor(n/2)-1)),A=shuf(range(n)).slice(0,k).sort((a,b)=>a-b),a=range(n).map(i=>A.includes(i));
    C={a,A:sc.cats[0],b:sc.cats[1]};catTx=` ${andList(A.map(N))} are ${C.A} ${sc.up}; the others are ${C.b}.`}
  const W=perms(n),G=build(W,()=>oRule(n,N,sc,F,pw,C),nr,lo,hi);
  const st=[];
  for(const x of range(n))for(const k of range(n))st.push({k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}`,c:1});
  for(const x of range(n))for(const y of range(n))if(x!==y){
    st.push({k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is ${F.bef} ${N(y)}`,c:1});
    st.push({k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is ${F.imm} ${N(y)}`,c:1});
  }
  if(C)for(const k of range(n)){st.push({k:`ca${k}`,f:p=>C.a[p.o[k]],s:`${F.the(k,sc.u,n)} is ${C.A}`});st.push({k:`cb${k}`,f:p=>!C.a[p.o[k]],s:`${F.the(k,sc.u,n)} is ${C.b}`})}
  const intro=fill(sc.tx,{n:NUM[n],nd:n,l:andList(E),days:`${DAYS[0]} through ${DAYS[n-1]}`})+catTx+' '+pick(CLOSE);
  return Object.assign(G,{kind:'order',n,npos:n,E,N,pw,th:sc,F,st,wd:'order',wds:'orders',
    label:C?'Ordering game with categories':'Ordering game',intro,at:(w,x)=>w[x],
    listStem:`Which one of the following could be the order of the ${sc.up}, ${F.ord}?`,
    show:p=>p.o.map(N).join(', ')});
}

/* ---------- grouping (in / out, fixed or flexible size) ---------- */
function gRule(n,N,v){
  const [x,y,z]=shuf(range(n));
  switch(pick(['ii','ii','io','io','oi','oo','iff','ino2','bb','one','atl','nb','onz','iy2','or','am1'])){
    case 'ii':return{f:s=>!I(s,x)||I(s,y),s:`If ${N(x)} is ${v}, then ${N(y)} is ${v}.`};
    case 'io':return{k:`bo${pk(x,y)}`,f:s=>!I(s,x)||!I(s,y),s:`If ${N(x)} is ${v}, then ${N(y)} is not ${v}.`};
    case 'nb':return{k:`bo${pk(x,y)}`,f:s=>!I(s,x)||!I(s,y),s:`${N(x)} and ${N(y)} are not both ${v}.`};
    case 'oi':return{k:`ne${pk(x,y)}`,f:s=>I(s,x)||I(s,y),s:`If ${N(x)} is not ${v}, then ${N(y)} is ${v}.`};
    case 'atl':return{k:`ne${pk(x,y)}`,f:s=>I(s,x)||I(s,y),s:`At least one of ${N(x)} and ${N(y)} is ${v}.`};
    case 'oo':return{f:s=>I(s,x)||!I(s,y),s:`If ${N(x)} is not ${v}, then ${N(y)} is not ${v}.`};
    case 'iff':return{f:s=>I(s,x)===I(s,y),s:`${N(x)} is ${v} if, and only if, ${N(y)} is ${v}.`};
    case 'one':return{f:s=>I(s,x)!==I(s,y),s:`Exactly one of ${N(x)} and ${N(y)} is ${v}.`};
    case 'ino2':return{f:s=>!I(s,x)||(!I(s,y)&&!I(s,z)),s:`If ${N(x)} is ${v}, then neither ${N(y)} nor ${N(z)} is ${v}.`};
    case 'onz':return{f:s=>I(s,x)||(!I(s,y)&&!I(s,z)),s:`If ${N(x)} is not ${v}, then neither ${N(y)} nor ${N(z)} is ${v}.`};
    case 'iy2':return{f:s=>!I(s,x)||(I(s,y)&&I(s,z)),s:`If ${N(x)} is ${v}, then both ${N(y)} and ${N(z)} are ${v}.`};
    case 'or':return{f:s=>!I(s,x)||I(s,y)||I(s,z),s:`If ${N(x)} is ${v}, then ${N(y)} or ${N(z)} (or both) is ${v}.`};
    case 'am1':return{f:s=>I(s,x)+I(s,y)+I(s,z)<=1,s:`At most one of ${N(x)}, ${N(y)}, and ${N(z)} is ${v}.`};
    default:return{f:s=>!(I(s,x)&&I(s,y))||I(s,z),s:`If both ${N(x)} and ${N(y)} are ${v}, then ${N(z)} is ${v}.`};
  }
}
function buildGroup(d){
  const sc=rng()<.55?procGroup():pick(GRP_SC),n=[5+ri(2),6+ri(2),7+ri(2)][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,14],[2,11],[2,9]][d];
  const K=Math.max(2,Math.min(n-2,Math.round(n/2)+ri(3)-1));
  const mode=rng()<.6?'ex':rng()<.5?'al':'rg',K2=Math.min(n-1,K+1+ri(2));
  const ok=c=>mode==='ex'?c===K:mode==='al'?c>=K&&c<n:c>=K&&c<=K2;
  const q=mode==='ex'?`exactly ${NUM[K]}`:mode==='al'?`at least ${NUM[K]}`:`at least ${NUM[K]} but no more than ${NUM[K2]}`;
  const E=drawNames(PEOPLE(sc.pool),n),N=i=>E[i],v=sc.v;
  const W=[];for(let s=0;s<1<<n;s++){let c=0,t=s;while(t){c+=t&1;t>>=1}if(ok(c))W.push(s)}
  const G=build(W,()=>gRule(n,N,v),nr,lo,hi);
  const st=[];
  for(const x of range(n)){st.push({k:`in${x}`,f:s=>I(s,x)===1,s:`${N(x)} is ${v}`,c:1});st.push({k:`out${x}`,f:s=>!I(s,x),s:`${N(x)} is not ${v}`,c:1})}
  for(const x of range(n))for(const y of range(n))if(x<y){
    st.push({k:`bo${x},${y}`,f:s=>I(s,x)&&I(s,y),s:`${N(x)} and ${N(y)} are both ${v}`,pair:`${N(x)} and ${N(y)}`});
    st.push({k:`ne${x},${y}`,f:s=>!I(s,x)&&!I(s,y),s:`Neither ${N(x)} nor ${N(y)} is ${v}`});
  }
  const pc=s=>{let c=0;while(s){c+=s&1;s>>=1}return c};
  if(mode!=='ex')for(let c=K;c<=n;c++)if(ok(c))st.push({k:`sz${c}`,f:s=>pc(s)===c,s:`Exactly ${NUM[c]} ${sc.up} are ${v}`,c:1});
  const intro=fill(sc.tx,{q,Q:cap(q),n:NUM[n],nd:n,l:andList(E)})+' '+pick(CLOSE_G);
  return Object.assign(G,{kind:'group',n,K,mode,E,N,v,th:sc,st,wd:'selection',wds:'selections',pc,
    label:'Grouping game',intro,
    listStem:`Which one of the following could be a complete and accurate list of the ${sc.up} ${v}?`,
    outStem:`Which one of the following could be a complete and accurate list of the ${sc.up} NOT ${v}?`,
    pairStem:`Which one of the following is a pair of ${sc.up} that CANNOT both be ${v}?`,pairOk:`Both can be ${v}`,
    show:s=>E.filter((_,i)=>I(s,i)).join(', ')||'none',showOut:s=>E.filter((_,i)=>!I(s,i)).join(', ')||'none'});
}

/* ---------- assignment (to 2 or 3 groups) ---------- */
function dRule(n,N,th,gs,on){
  const m=gs.length,[x,y,z]=shuf(range(n)),g=ri(m),h=ri(m);
  switch(pick(['sm','sm','df','df','at','nat','ia','ia','in','is','mo','al','sz'])){
    case 'sm':return{k:`s${pk(x,y)}`,f:a=>a[x]===a[y],s:`${N(x)} and ${N(y)} are ${th.same}.`};
    case 'df':return{k:`d${pk(x,y)}`,f:a=>a[x]!==a[y],s:`${N(x)} and ${N(y)} are ${th.diff}.`};
    case 'at':return{k:`g${x},${g}`,f:a=>a[x]===g,s:`${N(x)} is ${on(g)}.`};
    case 'nat':return m<3?null:{k:`x${x},${g}`,f:a=>a[x]!==g,s:`${N(x)} is not ${on(g)}.`};
    case 'ia':return{f:a=>a[x]!==g||a[y]===h,s:`If ${N(x)} is ${on(g)}, then ${N(y)} is ${on(h)}.`};
    case 'in':return{f:a=>a[x]!==g||a[y]!==g,s:`If ${N(x)} is ${on(g)}, then ${N(y)} is not ${on(g)}.`};
    case 'is':return{f:a=>a[x]!==a[y]||a[z]===g,s:`If ${N(x)} and ${N(y)} are ${th.same}, then ${N(z)} is ${on(g)}.`};
    case 'al':return{f:a=>a[x]===g||a[y]===g,s:`At least one of ${N(x)} and ${N(y)} is ${on(g)}.`};
    case 'sz':return m<3?null:{f:a=>a[x]===a[y]||a[x]===a[z]||a[y]===a[z]?!(a[x]===a[y]&&a[y]===a[z]):false,s:`Exactly two of ${N(x)}, ${N(y)}, and ${N(z)} are ${th.same}.`};
    default:{if(g===h)return null;return{f:a=>a.filter(v=>v===g).length>a.filter(v=>v===h).length,s:`More ${th.up} are ${on(g)} than ${on(h)}.`}}
  }
}
function buildDist(d){
  const sc=rng()<.55?procDist():pick(DST_SC),m=d===0?2:d===1?2+ri(2):3,n=[5,5+ri(2),6+ri(2)][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,14],[2,12],[2,10]][d];
  const gs=m===2?sc.g2:sc.g3,E=drawNames(PEOPLE(sc.pool),n),N=i=>E[i],on=k=>sc.on.replace('{g}',gs[k]);
  let size,sizeTxt;
  if(m===2){const k=Math.floor(n/2)+ri(2);size=c=>c[0]===k;sizeTxt=`Exactly ${NUM[k]} of them are ${on(0)}.`}
  else{const mx=n<=5?3:3+ri(2);size=c=>c.every(v=>v>=1&&v<=mx);sizeTxt=`Each ${sc.gu} gets at least one and at most ${NUM[mx]} of them.`}
  const W=[];const tot=m**n;
  for(let s=0;s<tot;s++){const a=[],c=Array(m).fill(0);let t=s;for(let i=0;i<n;i++){a.push(t%m);c[t%m]++;t=Math.floor(t/m)}if(size(c))W.push(a)}
  const G=build(W,()=>dRule(n,N,sc,gs,on),nr,lo,hi);
  const st=[];
  for(const x of range(n))for(const g of range(m)){st.push({k:`g${x},${g}`,f:a=>a[x]===g,s:`${N(x)} is ${on(g)}`,c:1});if(m>2)st.push({k:`x${x},${g}`,f:a=>a[x]!==g,s:`${N(x)} is not ${on(g)}`,c:1})}
  for(const x of range(n))for(const y of range(n))if(x<y){
    st.push({k:`s${x},${y}`,f:a=>a[x]===a[y],s:`${N(x)} and ${N(y)} are ${sc.same}`,pair:`${N(x)} and ${N(y)}`,c:1});
    st.push({k:`d${x},${y}`,f:a=>a[x]!==a[y],s:`${N(x)} and ${N(y)} are ${sc.diff}`});
  }
  if(m>2)for(const g of range(m))for(let c=1;c<=3;c++)st.push({k:`n${g},${c}`,f:a=>a.filter(v=>v===g).length===c,s:`Exactly ${NUM[c]} of the ${sc.up} ${c>1?'are':'is'} ${on(g)}`});
  const intro=fill(sc.tx,{n:NUM[n],nd:n,l:andList(E),gs:andList(gs)})+' '+sizeTxt+' '+pick(CLOSE_D);
  return Object.assign(G,{kind:'dist',n,m,npos:m,gs,E,N,th:sc,st,wd:'assignment',wds:'assignments',on,
    label:'Assignment game',intro,pw:k=>on(k),at:(w,x)=>w[x],
    listStem:`Which one of the following could be a complete and accurate assignment of the ${sc.up} to ${sc.gus}?`,
    pairStem:`Which one of the following is a pair of ${sc.up} that CANNOT be ${sc.same}?`,pairOk:`They can be ${sc.same}`,
    show:a=>gs.map((g,k)=>`${cap(g)}: ${E.filter((_,i)=>a[i]===k).join(', ')||'none'}`).join('; ')});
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
const stemIf=(cond,rest)=>cond?`If ${cond.s}, ${rest}`:cap(rest);
function qList(G){
  const rs=shuf(range(G.R.length)).filter(i=>G.near[i]).slice(0,4);
  if(rs.length<4)return null;
  const ch=[{s:G.show(G.W[pick(G.S)]),ok:1,why:'Meets every rule.'}];
  for(const j of rs){const b=1<<j,c=[];G.M.forEach((m,i)=>{if(m!==G.full&&(m|b)===G.full)c.push(i)});
    ch.push({s:G.show(G.W[pick(c)]),ok:0,why:`Breaks rule ${j+1}: ${G.R[j].s}`})}
  return{cat:'list',stem:G.listStem,ch:shuf(ch)};
}
function qMust(G,cond,rest='which one of the following must be true?'){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const rk=ruleKeys(G);
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S),g:cnt(G,s,G.S)}));
  const must=all.filter(x=>x.c===S.length&&!rk.has(x.s.k)&&(!cond||x.g<G.S.length));
  const maybe=all.filter(x=>x.c>0&&x.c<S.length);
  if(!must.length||maybe.length<4)return null;
  const r=pick(must);
  const ch=[{s:r.s.s,ok:1,why:`Forced: it holds in every workable ${G.wd}${cond?' once the condition is added':''} (${S.length} in all).`}];
  for(const x of shuf(maybe).slice(0,4))ch.push({s:x.s.s,ok:0,why:`Not forced. This ${G.wd} works without it: ${exWhere(G,S,w=>!x.s.f(w))}.`});
  return{cat:cond?'cond':'must',stem:stemIf(cond,rest),ch:shuf(ch)};
}
function qCould(G,cond,rest='which one of the following could be true?'){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S)}));
  const can=all.filter(x=>x.c>0&&x.c<S.length),no=all.filter(x=>x.c===0);
  if(!can.length||no.length<4)return null;
  const r=pick(can);
  const ch=[{s:r.s.s,ok:1,why:`Possible, for example: ${exWhere(G,S,r.s.f)}.`}];
  for(const x of shuf(no).slice(0,4))ch.push({s:x.s.s,ok:0,why:culprit(G,x.s,cond)});
  return{cat:cond?'cond':'could',stem:stemIf(cond,rest),ch:shuf(ch)};
}
function qExcept(G,cond,rest){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S)}));
  const no=all.filter(x=>x.c===0),can=all.filter(x=>x.c>0&&x.c<S.length);
  if(!no.length||can.length<4)return null;
  const rk=ruleKeys(G),pref=no.filter(x=>!rk.has(x.s.k)),r=pick(pref.length?pref:no);
  const ch=[{s:r.s.s,ok:1,why:culprit(G,r.s,cond)}];
  for(const x of shuf(can).slice(0,4))ch.push({s:x.s.s,ok:0,why:`This can happen: ${exWhere(G,S,x.s.f)}.`});
  return{cat:cond?'cond':'except',stem:stemIf(cond,rest),ch:shuf(ch)};
}
const EXC=['which one of the following CANNOT be true?','each of the following could be true EXCEPT:','which one of the following must be false?'];
function qComplete(G){
  const k=ri(G.npos),can=range(G.n).filter(x=>G.S.some(i=>G.at(G.W[i],x)===k));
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
    return{s,ok:0,why:extra!==undefined?`${G.N(extra)} can never be ${pw}.`:`Missing ${G.N(miss)}, which can be ${pw}: ${exWhere(G,G.S,w=>G.at(w,miss)===k)}.`};
  });
  return{cat:'complete',stem:`Which one of the following is a complete and accurate list of the ${G.th.up}, any one of which could be ${pw}?`,ch:shuf(ch)};
}
function qCount(G){
  const k=ri(G.npos),can=range(G.n).filter(x=>G.S.some(i=>G.at(G.W[i],x)===k)),c=can.length;
  if(c<1||c>=G.n)return null;
  let lo=Math.max(1,c-ri(5));if(lo+4>G.n)lo=Math.max(1,G.n-4);
  const vals=range(5).map(i=>lo+i).filter(v=>v<=G.n);if(vals.length<5||!vals.includes(c))return null;
  const pw=G.pw(k);
  return{cat:'complete',stem:`How many of the ${G.th.up} could be ${pw}?`,ch:vals.map(v=>({s:cap(NUM[v]),ok:v===c?1:0,why:v===c?`Exactly ${NUM[c]}: ${andList(can.map(G.N))}.`:`It's ${NUM[c]}: only ${andList(can.map(G.N))} can be ${pw}.`}))};
}
function qExtreme(G){
  const x=ri(G.n),hi=rng()<.5,ps=[...new Set(G.S.map(i=>G.W[i][x]))].sort((a,b)=>a-b),ans=hi?ps[ps.length-1]:ps[0];
  if(ps.length===G.n)return null;
  let lo=Math.max(0,ans-ri(5));if(lo+5>G.n)lo=G.n-5;if(lo<0)return null;
  const vals=range(5).map(i=>lo+i);
  return{cat:'complete',stem:G.F.ext(hi,G.N(x)),ch:vals.map(v=>({s:cap(G.pw(v)),ok:v===ans?1:0,
    why:v===ans?`${G.N(x)} can be ${G.pw(v)}, for example: ${exWhere(G,G.S,p=>p[x]===v)}, and never ${hi?'further back':'further forward'}.`
      :ps.includes(v)?`${G.N(x)} can be ${G.pw(v)}, but it can also be ${G.pw(ans)}.`:`${G.N(x)} can never be ${G.pw(v)}.`}))};
}
function qPair(G){
  const prs=G.st.filter(s=>s.pair).map(s=>({s,c:cnt(G,s,G.S)}));
  const no=prs.filter(x=>x.c===0),yes=prs.filter(x=>x.c>0);
  if(!no.length||yes.length<4)return null;
  const rk=ruleKeys(G),pref=no.filter(x=>!rk.has(x.s.k)),r=pick(pref.length?pref:no);
  const ch=[{s:r.s.pair,ok:1,why:culprit(G,r.s,null)}];
  for(const x of shuf(yes).slice(0,4))ch.push({s:x.s.pair,ok:0,why:`${G.pairOk}: ${exWhere(G,G.S,x.s.f)}.`});
  return{cat:'except',stem:G.pairStem,ch:shuf(ch)};
}
function qWho(G,can){
  const k=ri(G.npos),yes=range(G.n).filter(x=>G.S.some(i=>G.at(G.W[i],x)===k)),no=range(G.n).filter(x=>!yes.includes(x)),pw=G.pw(k);
  const right=can?yes:no,wrong=can?no:yes;if(!right.length||wrong.length<4)return null;
  const r=pick(right),mk=x=>({f:w=>G.at(w,x)===k});
  const ex=x=>`${G.N(x)} can be ${pw}: ${exWhere(G,G.S,w=>G.at(w,x)===k)}.`,im=x=>culprit(G,mk(x),null);
  const ch=[{s:G.N(r),ok:1,why:can?ex(r):im(r)},...shuf(wrong).slice(0,4).map(x=>({s:G.N(x),ok:0,why:can?im(x):ex(x)}))];
  return{cat:can?'could':'except',stem:can?`Which one of the following could be ${pw}?`:`Which one of the following CANNOT be ${pw}?`,ch:shuf(ch)};
}
function qPrefix(G){
  if(G.n<6)return null;const L=3,key=p=>p.o.slice(0,L).join(),seen=new Set(G.S.map(i=>key(G.W[i])));
  const r=G.W[pick(G.S)],ch=[{s:r.o.slice(0,L).map(G.N).join(', '),ok:1,why:`Possible, for example: ${G.show(r)}.`}],used=new Set([key(r)]);
  for(let g=0;g<200&&ch.length<5;g++){const t=shuf(range(G.n)).slice(0,L),kk=t.join();if(seen.has(kk)||used.has(kk))continue;used.add(kk);
    ch.push({s:t.map(G.N).join(', '),ok:0,why:culprit(G,{f:p=>p.o[0]===t[0]&&p.o[1]===t[1]&&p.o[2]===t[2]},null)})}
  if(ch.length<5)return null;
  return{cat:'list',stem:`Which one of the following could be an accurate list of the ${G.th.up} ${G.pw(0)}, ${G.pw(1)}, and ${G.pw(2)}, respectively?`,ch:shuf(ch)};
}
function qOutList(G){
  const q=qList(G);if(!q)return null;
  const back=new Map(G.W.map(w=>[G.show(w),w]));
  for(const c of q.ch){const w=back.get(c.s);c.s=G.showOut(w)}
  if(new Set(q.ch.map(c=>c.s)).size<5)return null;
  return{cat:'list',stem:G.outStem,ch:q.ch};
}
function qSize(G){
  if(G.mode==='ex')return null;const sz=[...new Set(G.S.map(i=>G.pc(G.W[i])))].sort((a,b)=>a-b),hi=rng()<.5,ans=hi?sz[sz.length-1]:sz[0];
  let lo=Math.max(1,ans-ri(4));if(lo+4>G.n)lo=Math.max(1,G.n-4);const vals=range(5).map(i=>lo+i).filter(v=>v<=G.n);if(vals.length<5)return null;
  return{cat:'complete',stem:`What is the ${hi?'maximum':'minimum'} number of ${G.th.up} that could be ${G.v}?`,ch:vals.map(v=>({s:cap(NUM[v]),ok:v===ans?1:0,
    why:v===ans?`${cap(NUM[v])} works, for example: ${exWhere(G,G.S,s=>G.pc(s)===v)}.`:sz.includes(v)?`${cap(NUM[v])} is possible, but ${NUM[ans]} is the ${hi?'maximum':'minimum'}.`:`No valid selection has exactly ${NUM[v]}.`}))};
}
function qGroupList(G){
  const g=ri(G.m),key=a=>range(G.n).filter(i=>a[i]===g).join(),seen=new Set(G.S.map(i=>key(G.W[i])));
  const r=G.W[pick(G.S)],sz=new Set(G.W.map(w=>key(w).split(',').filter(Boolean).length)),list=t=>t.length?t.map(G.N).join(', '):'none';
  const rt=range(G.n).filter(i=>r[i]===g),ch=[{s:list(rt),ok:1,why:`Possible, for example: ${G.show(r)}.`}],used=new Set([rt.join()]);
  for(let t=0;t<300&&ch.length<5;t++){const w=pick(G.W),c=range(G.n).filter(i=>w[i]===g),kk=c.join();if(seen.has(kk)||used.has(kk))continue;used.add(kk);
    ch.push({s:list(c),ok:0,why:culprit(G,{f:a=>key(a)===kk},null)})}
  if(ch.length<5)return null;
  return{cat:'list',stem:`Which one of the following could be a complete and accurate list of the ${G.th.up} ${G.on(g)}?`,ch:shuf(ch)};
}
function gen(G,t){
  switch(t){
    case 'list':return qList(G);
    case 'must':return qMust(G);
    case 'mustEx':return qMust(G,null,'each of the following could be false EXCEPT:');
    case 'could':return qCould(G);
    case 'couldEx':return qCould(G,null,'each of the following must be false EXCEPT:');
    case 'except':return qExcept(G,null,pick(EXC));
    case 'cond':{const c=pickCond(G);if(!c)return null;const r=ri(5);
      return r<2?qMust(G,c):r<4?qCould(G,c):qMust(G,c,'each of the following could be false EXCEPT:')}
    case 'condX':{const c=pickCond(G);return c&&qExcept(G,c,pick(EXC))}
    case 'complete':return G.npos?qComplete(G):null;
    case 'count':return G.npos?qCount(G):null;
    case 'who':return G.npos?qWho(G,true):null;
    case 'whoNot':return G.npos?qWho(G,false):null;
    case 'extreme':return G.kind==='order'?qExtreme(G):null;
    case 'prefix':return G.kind==='order'?qPrefix(G):null;
    case 'pair':return G.pairStem?qPair(G):null;
    case 'out':return G.kind==='group'?qOutList(G):null;
    case 'size':return G.kind==='group'?qSize(G):null;
    case 'glist':return G.kind==='dist'?qGroupList(G):null;
  }
}
const QPOOL={
  order:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','complete','count','extreme','prefix','who','whoNot'],
  group:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','pair','pair','out','size','size'],
  dist:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','pair','complete','count','who','whoNot','glist']};
const FIRST={order:['list','list','prefix'],group:['list','list','out'],dist:['list','list','glist']};
function makeQs(G){
  const plan=rng()<.65?[pick(FIRST[G.kind])]:[];
  for(const t of shuf(QPOOL[G.kind])){if(plan.length>=10)break;if(t==='cond'||!plan.includes(t))plan.push(t)}
  const Q=[];
  for(const t of plan){
    if(Q.length>=5)break;
    let q=null;for(let a=0;a<12&&!q;a++)q=gen(G,t);
    if(q&&!Q.some(x=>x.stem===q.stem))Q.push(q);
  }
  for(const t of shuf(['must','could','except','cond','condX','cond','who','pair'])){if(Q.length>=5)break;
    let q=null;for(let a=0;a<12&&!q;a++)q=gen(G,t);if(q&&!Q.some(x=>x.stem===q.stem))Q.push(q)}
  return Q;
}
