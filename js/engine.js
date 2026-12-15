/* Logic Arcade puzzle engine: game generation, solver and question builder. */
let rng=Math.random;
const seedR=a=>{a>>>=0;rng=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=n=>Math.floor(rng()*n),pick=a=>a[ri(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];
const ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth'];
const NUM=['zero','one','two','three','four','five','six','seven','eight'];
const LET='ABCDE';
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const andList=a=>a.length<2?String(a[0]??''):a.length===2?`${a[0]} and ${a[1]}`:a.slice(0,-1).join(', ')+', and '+a[a.length-1];

/* ---------- name pools (every game draws a fresh set with distinct first letters) ---------- */
const POOLS={
 surname:['Abbott','Adeyemi','Baker','Banerjee','Becker','Castillo','Chen','Cohen','Diaz','Duarte','Dunn','Ellis','Eze','Farah','Fischer','Fong','Garcia','Grant','Greer','Haddad','Hale','Hughes','Ibarra','Imai','Iqbal','Jensen','Joshi','Kaur','Klein','Kowalski','Lindqvist','Lopez','Lund','Mendez','Moreau','Murphy','Nash','Nguyen','Novak','Okafor','Ortiz','Osei','Park','Patel','Price','Quinn','Ramos','Reyes','Rossi','Sato','Shah','Silva','Taylor','Torres','Tran','Udall','Usman','Vance','Vargas','Walsh','Weber','Wu','Xu','Yates','Young','Zamora','Zhou'],
 first:['Ada','Amir','Bea','Bruno','Cleo','Cyrus','Dev','Dina','Eli','Esme','Finn','Freya','Gia','Gus','Hana','Hugo','Ines','Ivan','Jade','Jonah','Kai','Kira','Lena','Leo','Mae','Milo','Nia','Noor','Omar','Ora','Pia','Pablo','Quin','Raul','Rosa','Sami','Sven','Tess','Theo','Uma','Vera','Vik','Wade','Willa','Xavi','Yara','Yusuf','Zeke','Zoe'],
 city:['Accra','Athens','Berlin','Bogotá','Cairo','Cusco','Dakar','Dublin','Edinburgh','Fez','Florence','Geneva','Glasgow','Hanoi','Havana','Istanbul','Jaipur','Jakarta','Kyoto','Lima','Lisbon','Madrid','Mumbai','Nairobi','Naples','Oslo','Osaka','Paris','Prague','Quito','Rome','Seoul','Sydney','Toronto','Tunis','Utrecht','Valencia','Vienna','Warsaw','Yokohama','Zurich'],
 food:['Arepas','Bao','Biryani','Ceviche','Churros','Dumplings','Empanadas','Falafel','Gnocchi','Gumbo','Hummus','Injera','Jollof','Kimchi','Laksa','Lasagna','Mochi','Naan','Okonomiyaki','Paella','Pho','Quiche','Ramen','Risotto','Samosas','Tacos','Tagine','Udon','Vindaloo','Waffles','Yakitori','Ziti'],
 music:['Afrobeat','Bluegrass','Bossa nova','Calypso','Disco','Electro','Flamenco','Funk','Gospel','Grunge','Highlife','Indie','Jazz','K-pop','Klezmer','Lo-fi','Mambo','Merengue','Neo-soul','Opera','Polka','Punk','Reggae','Salsa','Ska','Swing','Tango','Techno','Zydeco'],
 animal:['Alpaca','Badger','Bison','Cheetah','Crane','Dingo','Egret','Ferret','Gecko','Heron','Ibis','Jackal','Koala','Lemur','Lynx','Marmot','Newt','Ocelot','Otter','Panda','Quail','Raven','Seal','Tapir','Toucan','Urchin','Vole','Walrus','Yak','Zebra'],
 title:['Aurora','Borealis','Cascade','Driftwood','Ember','Fjord','Gossamer','Harbor','Ironwood','Juniper','Kestrel','Lantern','Meridian','Nightfall','Orchard','Paragon','Quarry','Riverbend','Solstice','Tempest','Undertow','Vesper','Willow','Yonder','Zenith'],
 plant:['Aster','Begonia','Camellia','Dahlia','Fern','Gardenia','Hosta','Iris','Jasmine','Lilac','Lupine','Magnolia','Nasturtium','Orchid','Peony','Quince','Rose','Sage','Tulip','Verbena','Wisteria','Yarrow','Zinnia'],
 company:['Apex','Beacon','Cobalt','Delta','Echo','Flux','Granite','Helix','Ion','Juno','Keystone','Lumen','Mosaic','Nimbus','Orbit','Pulse','Quartz','Radius','Summit','Tandem','Umbra','Vertex','Wren','Zephyr']
};
function drawNames(pool,n){
  const used=new Set(),out=[];
  for(const w of shuf(POOLS[pool])){const c=w[0].toUpperCase();if(!used.has(c)){used.add(c);out.push(w);if(out.length===n)break}}
  return out.sort();
}

/* ---------- ordering frames and scenarios ---------- */
const FR={
 time:{bef:'earlier than',imm:'immediately before',adj:'consecutive',pw:(k,n)=>k===n-1?'last':ORD[k],ord:'from first to last',ext:(h,x)=>`What is the ${h?'latest':'earliest'} that ${x} could be?`},
 lr:{bef:'to the left of',imm:'immediately to the left of',adj:'next to each other',pw:k=>`in position ${k+1}`,ord:'from left to right',ext:(h,x)=>`What is the ${h?'rightmost':'leftmost'} position ${x} could be in?`},
 floor:{bef:'on a lower floor than',imm:'on the floor immediately below',adj:'on adjacent floors',pw:k=>`on floor ${k+1}`,ord:'from the bottom floor to the top',ext:(h,x)=>`What is the ${h?'highest':'lowest'} floor ${x} could be on?`},
 race:{bef:'ahead of',imm:'immediately ahead of',adj:'in consecutive places',pw:(k,n)=>k===n-1?'in last place':`in ${ORD[k]} place`,ord:'from first place to last',ext:(h,x)=>`What is the ${h?'worst':'best'} place ${x} could finish in?`}
};
const OT=[
 {fr:'time',pool:'music',u:'song',up:'songs',intro:(n,l)=>`A radio host will play exactly ${n} songs, one from each of these genres: ${l}. The songs are played one at a time, in an order that meets these conditions:`},
 {fr:'time',pool:'surname',u:'lecture',up:'historians',intro:(n,l)=>`Exactly ${n} historians, ${l}, will each give one lecture. The lectures are given one per day on ${n} consecutive days, in an order that meets these conditions:`},
 {fr:'time',pool:'food',u:'dish',up:'dishes',intro:(n,l)=>`A chef will serve a tasting menu of exactly ${n} dishes, ${l}, one after another. The serving order meets these conditions:`},
 {fr:'time',pool:'first',u:'audition',up:'actors',intro:(n,l)=>`A theater will audition exactly ${n} actors, ${l}, one at a time. The audition order meets these conditions:`},
 {fr:'time',pool:'title',u:'novel',up:'novels',intro:(n,l)=>`A book club will read exactly ${n} novels, ${l}, one per month for ${n} consecutive months. The reading order meets these conditions:`},
 {fr:'time',pool:'company',u:'pitch',up:'startups',intro:(n,l)=>`Exactly ${n} startups, ${l}, will each pitch once to a panel of investors, one at a time. The pitch order meets these conditions:`},
 {fr:'time',pool:'city',u:'flight',up:'flights',intro:(n,l)=>`Exactly ${n} flights depart one at a time from a single gate, each to a different city: ${l}. The departure order meets these conditions:`},
 {fr:'time',pool:'surname',u:'interview',up:'candidates',intro:(n,l)=>`A firm will interview exactly ${n} candidates, ${l}, one after another. The interview order meets these conditions:`},
 {fr:'time',pool:'animal',u:'exhibit',up:'exhibits',intro:(n,l)=>`A zoo tour visits exactly ${n} exhibits, ${l}, one after another. The tour order meets these conditions:`},
 {fr:'lr',pool:'title',u:'book',up:'books',intro:(n,l)=>`Exactly ${n} books, ${l}, are arranged on a shelf in positions 1 through ${n}, numbered from left to right. The arrangement meets these conditions:`},
 {fr:'lr',pool:'plant',u:'flower',up:'flowers',intro:(n,l)=>`A gardener plants exactly ${n} flowers, ${l}, in a single row of plots numbered 1 through ${n} from left to right. The planting meets these conditions:`},
 {fr:'lr',pool:'first',u:'coworker',up:'coworkers',intro:(n,l)=>`Exactly ${n} coworkers, ${l}, park in a row of spaces numbered 1 through ${n} from left to right, one car per space. The parking meets these conditions:`},
 {fr:'lr',pool:'animal',u:'kennel',up:'animals',intro:(n,l)=>`A shelter houses exactly ${n} animals, ${l}, in a row of kennels numbered 1 through ${n} from left to right, one per kennel. The housing meets these conditions:`},
 {fr:'floor',pool:'company',u:'company',up:'companies',intro:(n,l)=>`Exactly ${n} companies, ${l}, each occupy one floor of a ${n}-story building, with floors numbered 1 through ${n} from bottom to top. The layout meets these conditions:`},
 {fr:'floor',pool:'surname',u:'resident',up:'residents',intro:(n,l)=>`Exactly ${n} residents, ${l}, each live on a different floor of a ${n}-floor apartment building, floors 1 through ${n} from bottom to top. Their floors meet these conditions:`},
 {fr:'race',pool:'first',u:'runner',up:'runners',intro:(n,l)=>`Exactly ${n} runners, ${l}, finish a race. There are no ties. The finishing order meets these conditions:`},
 {fr:'race',pool:'surname',u:'baker',up:'bakers',intro:(n,l)=>`A judge ranks exactly ${n} bakers, ${l}, from first place to last, with no ties. The ranking meets these conditions:`},
 {fr:'race',pool:'city',u:'city',up:'cities',intro:(n,l)=>`A magazine ranks exactly ${n} cities, ${l}, from first place to last in its travel list, with no ties. The ranking meets these conditions:`}
];
const GT=[
 {pool:'first',up:'swimmers',v:'selected',intro:(n,k,l)=>`A coach will select exactly ${k} of ${n} swimmers, ${l}, for a relay team. The selection meets these conditions:`},
 {pool:'surname',up:'council members',v:'appointed',intro:(n,k,l)=>`Exactly ${k} of ${n} council members, ${l}, will be appointed to a budget committee. The appointments meet these conditions:`},
 {pool:'city',up:'cities',v:'visited',intro:(n,k,l)=>`A traveler will visit exactly ${k} of ${n} cities, ${l}, on a trip. The cities visited meet these conditions:`},
 {pool:'title',up:'paintings',v:'exhibited',intro:(n,k,l)=>`A gallery will exhibit exactly ${k} of ${n} paintings, ${l}. The choice of paintings meets these conditions:`},
 {pool:'plant',up:'flowers',v:'planted',intro:(n,k,l)=>`A gardener will plant exactly ${k} of ${n} kinds of flowers, ${l}. The choice meets these conditions:`},
 {pool:'food',up:'dishes',v:'offered',intro:(n,k,l)=>`A food truck will offer exactly ${k} of ${n} dishes, ${l}, on its menu. The menu meets these conditions:`},
 {pool:'music',up:'genres',v:'included',intro:(n,k,l)=>`A festival will feature exactly ${k} of ${n} music genres, ${l}. The lineup meets these conditions:`},
 {pool:'company',up:'startups',v:'funded',intro:(n,k,l)=>`An investor will fund exactly ${k} of ${n} startups, ${l}. The choice meets these conditions:`},
 {pool:'animal',up:'animals',v:'adopted',intro:(n,k,l)=>`A family will adopt exactly ${k} of ${n} rescue animals, ${l}. The adoptions meet these conditions:`},
 {pool:'surname',up:'jurors',v:'seated',intro:(n,k,l)=>`Exactly ${k} of ${n} potential jurors, ${l}, will be seated on a panel. The seating meets these conditions:`},
 {pool:'first',up:'musicians',v:'hired',intro:(n,k,l)=>`A band will hire exactly ${k} of ${n} session musicians, ${l}. The hiring meets these conditions:`}
];
const DT=[
 {pool:'first',up:'volunteers',gu:'shift',gus:'shifts',g2:['morning','evening'],g3:['morning','afternoon','evening'],on:g=>`on the ${g} shift`,same:'on the same shift',diff:'on different shifts',intro:(n,l,gs)=>`Exactly ${n} volunteers, ${l}, are each assigned to exactly one shift: ${andList(gs)}.`},
 {pool:'surname',up:'students',gu:'team',gus:'teams',g2:['red','blue'],g3:['red','blue','green'],on:g=>`on the ${g} team`,same:'on the same team',diff:'on different teams',intro:(n,l,gs)=>`Exactly ${n} students, ${l}, are each placed on exactly one of the ${andList(gs)} teams.`},
 {pool:'title',up:'paintings',gu:'room',gus:'rooms',g2:['Room 1','Room 2'],g3:['Room 1','Room 2','Room 3'],on:g=>`in ${g}`,same:'in the same room',diff:'in different rooms',intro:(n,l,gs)=>`A museum hangs exactly ${n} paintings, ${l}, each in exactly one of its rooms: ${andList(gs)}.`},
 {pool:'surname',up:'engineers',gu:'project',gus:'projects',g2:['Atlas','Comet'],g3:['Atlas','Comet','Nova'],on:g=>`on Project ${g}`,same:'on the same project',diff:'on different projects',intro:(n,l,gs)=>`Exactly ${n} engineers, ${l}, are each assigned to exactly one project: ${andList(gs.map(g=>'Project '+g))}.`},
 {pool:'food',up:'dishes',gu:'day',gus:'days',g2:['Saturday','Sunday'],g3:['Friday','Saturday','Sunday'],on:g=>`served on ${g}`,same:'served on the same day',diff:'served on different days',intro:(n,l,gs)=>`A pop-up restaurant serves exactly ${n} dishes, ${l}, each on exactly one day: ${andList(gs)}.`},
 {pool:'city',up:'cities',gu:'trip',gus:'trips',g2:['spring','fall'],g3:['spring','summer','fall'],on:g=>`visited in the ${g}`,same:'visited on the same trip',diff:'visited on different trips',intro:(n,l,gs)=>`A photographer will visit exactly ${n} cities, ${l}, each on exactly one of these trips: ${andList(gs)}.`},
 {pool:'animal',up:'animals',gu:'enclosure',gus:'enclosures',g2:['north','south'],g3:['north','east','south'],on:g=>`in the ${g} enclosure`,same:'in the same enclosure',diff:'in different enclosures',intro:(n,l,gs)=>`A wildlife park places exactly ${n} animals, ${l}, each in exactly one enclosure: ${andList(gs.map(g=>'the '+g))}.`}
];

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

/* ---------- ordering ---------- */
function oRule(n,N,th,F,pw){
  const [x,y,z,w]=shuf(range(n)),end=pick([0,n-1]),one=d=>d===1?`one ${th.u} is`:`${NUM[d]} ${th.up} are`;
  switch(pick(['b','b','b','i','i','na','ad','gap','nat','nat','at','c','c','cp','e','bt','b2','xo','ne2','un','af'])){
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
    default:return{f:p=>!(p[y]===p[x]+1||p[x]===p[y]+1)||p[z]<p[x],s:`If ${N(x)} and ${N(y)} are ${F.adj}, then ${N(z)} is ${F.bef} ${N(x)}.`};
  }
}
function buildOrder(d){
  const n=[5+ri(2),6+ri(2),7][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,16],[2,12],[2,9]][d];
  const th=pick(OT),F=FR[th.fr],E=drawNames(th.pool,n),N=i=>E[i],pw=k=>F.pw(k,n);
  const W=perms(n),G=build(W,()=>oRule(n,N,th,F,pw),nr,lo,hi);
  const st=[];
  for(const x of range(n))for(const k of range(n))st.push({k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}`,c:1});
  for(const x of range(n))for(const y of range(n))if(x!==y){
    st.push({k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is ${F.bef} ${N(y)}`,c:1});
    st.push({k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is ${F.imm} ${N(y)}`,c:1});
  }
  return Object.assign(G,{kind:'order',n,npos:n,E,N,pw,th,F,st,wd:'order',wds:'orders',
    label:'Ordering game',intro:th.intro(n,andList(E)),at:(w,x)=>w[x],
    listStem:`Which one of the following could be the order of the ${th.up}, ${F.ord}?`,
    show:p=>p.o.map(N).join(', ')});
}

/* ---------- grouping (in / out) ---------- */
function gRule(n,N,v){
  const [x,y,z]=shuf(range(n));
  switch(pick(['ii','ii','io','io','oi','oo','iff','ino2','bb','one','atl','nb','onz','iy2','or'])){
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
    default:return{f:s=>!(I(s,x)&&I(s,y))||I(s,z),s:`If both ${N(x)} and ${N(y)} are ${v}, then ${N(z)} is ${v}.`};
  }
}
const I=(s,i)=>s>>i&1;
function buildGroup(d){
  const n=[5+ri(2),6+ri(2),7+ri(2)][d],K=Math.max(2,Math.min(n-2,Math.round(n/2)+ri(3)-1)),nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,14],[2,11],[2,9]][d];
  const th=pick(GT),E=drawNames(th.pool,n),N=i=>E[i],v=th.v;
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
    pairStem:`Which one of the following is a pair of ${th.up} that CANNOT both be ${v}?`,pairOk:`Both can be ${v}`,
    show:s=>E.filter((_,i)=>I(s,i)).join(', ')});
}

/* ---------- distribution (assign to groups) ---------- */
function dRule(n,N,th,gs){
  const m=gs.length,[x,y,z]=shuf(range(n)),g=ri(m),h=ri(m),on=k=>th.on(gs[k]);
  switch(pick(['sm','sm','df','df','at','nat','ia','ia','in','is','mo'])){
    case 'sm':return{k:`s${pk(x,y)}`,f:a=>a[x]===a[y],s:`${N(x)} and ${N(y)} are ${th.same}.`};
    case 'df':return{k:`d${pk(x,y)}`,f:a=>a[x]!==a[y],s:`${N(x)} and ${N(y)} are ${th.diff}.`};
    case 'at':return{k:`g${x},${g}`,f:a=>a[x]===g,s:`${N(x)} is ${on(g)}.`};
    case 'nat':return m<3?null:{k:`x${x},${g}`,f:a=>a[x]!==g,s:`${N(x)} is not ${on(g)}.`};
    case 'ia':return{f:a=>a[x]!==g||a[y]===h,s:`If ${N(x)} is ${on(g)}, then ${N(y)} is ${on(h)}.`};
    case 'in':return{f:a=>a[x]!==g||a[y]!==g,s:`If ${N(x)} is ${on(g)}, then ${N(y)} is not ${on(g)}.`};
    case 'is':return{f:a=>a[x]!==a[y]||a[z]===g,s:`If ${N(x)} and ${N(y)} are ${th.same}, then ${N(z)} is ${on(g)}.`};
    default:{if(g===h)return null;return{f:a=>a.filter(v=>v===g).length>a.filter(v=>v===h).length,s:`More ${th.up} are ${on(g)} than ${on(h)}.`}}
  }
}
function buildDist(d){
  const m=d===0?2:d===1?2+ri(2):3,n=[5,5+ri(2),6+ri(2)][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,14],[2,12],[2,10]][d];
  const th=pick(DT),gs=m===2?th.g2:th.g3,E=drawNames(th.pool,n),N=i=>E[i];
  let size,sizeTxt;
  if(m===2){const k=Math.floor(n/2)+ri(2);size=c=>c[0]===k;sizeTxt=`Exactly ${NUM[k]} ${th.up} are ${th.on(gs[0])}.`}
  else{const mx=n<=5?3:3+ri(2);size=c=>c.every(v=>v>=1&&v<=mx);sizeTxt=`Each ${th.gu} gets at least one and at most ${NUM[mx]} of the ${th.up}.`}
  const W=[];const tot=m**n;
  for(let s=0;s<tot;s++){const a=[],c=Array(m).fill(0);let t=s;for(let i=0;i<n;i++){a.push(t%m);c[t%m]++;t=Math.floor(t/m)}if(size(c))W.push(a)}
  const G=build(W,()=>dRule(n,N,th,gs),nr,lo,hi);
  const st=[],on=k=>th.on(gs[k]);
  for(const x of range(n))for(const g of range(m)){st.push({k:`g${x},${g}`,f:a=>a[x]===g,s:`${N(x)} is ${on(g)}`,c:1});if(m>2)st.push({k:`x${x},${g}`,f:a=>a[x]!==g,s:`${N(x)} is not ${on(g)}`,c:1})}
  for(const x of range(n))for(const y of range(n))if(x<y){
    st.push({k:`s${x},${y}`,f:a=>a[x]===a[y],s:`${N(x)} and ${N(y)} are ${th.same}`,pair:`${N(x)} and ${N(y)}`,c:1});
    st.push({k:`d${x},${y}`,f:a=>a[x]!==a[y],s:`${N(x)} and ${N(y)} are ${th.diff}`});
  }
  if(m>2)for(const g of range(m))for(let c=1;c<=3;c++)st.push({k:`n${g},${c}`,f:a=>a.filter(v=>v===g).length===c,s:`Exactly ${NUM[c]} ${c>1?th.up:th.up.replace(/s$/,'')} ${c>1?'are':'is'} ${on(g)}`});
  return Object.assign(G,{kind:'dist',n,m,npos:m,gs,E,N,th,st,wd:'assignment',wds:'assignments',
    label:'Assignment game',intro:`${th.intro(n,andList(E),gs)} ${sizeTxt} The assignment meets these conditions:`,
    pw:k=>on(k),at:(w,x)=>w[x],
    listStem:`Which one of the following could be a complete and accurate assignment of the ${th.up} to the ${th.gus}?`,
    pairStem:`Which one of the following is a pair of ${th.up} that CANNOT be ${th.same}?`,pairOk:`They can be ${th.same}`,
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
    case 'extreme':return G.kind==='order'?qExtreme(G):null;
    case 'pair':return G.pairStem?qPair(G):null;
  }
}
const QPOOL={
  order:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','complete','count','extreme'],
  group:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','pair','pair'],
  dist:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','pair','complete','count']};
function makeQs(G){
  const plan=rng()<.6?['list']:[];
  for(const t of shuf(QPOOL[G.kind])){if(plan.length>=9)break;if(t==='cond'||!plan.includes(t))plan.push(t)}
  const Q=[],tried=new Set();
  for(const t of plan){
    if(Q.length>=5)break;
    let q=null;for(let a=0;a<15&&!q;a++)q=gen(G,t);
    if(q&&!Q.some(x=>x.stem===q.stem))Q.push(q);
    tried.add(t);
  }
  for(const t of shuf(['must','could','except','cond','condX','cond'])){if(Q.length>=5)break;
    let q=null;for(let a=0;a<15&&!q;a++)q=gen(G,t);if(q&&!Q.some(x=>x.stem===q.stem))Q.push(q)}
  return Q;
}
