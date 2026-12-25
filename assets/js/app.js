const $=s=>document.querySelector(s),app=$('#app'),M=app.dataset.m;
let F=[],i=0,timer,C=0,S=0,data=[],front=0,count=0,root=null,lang=0,bad=false;
try{lang=+localStorage.getItem('lang')||0}catch(e){}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const val=id=>$('#'+id)?.value.trim()??'';
const snap=(h,en,ur)=>F.push({h,n:[en,ur||en],C,S});
const fail=(en,ur)=>{bad=true;$('#note').textContent=lang?ur:en};
function draw(){const f=F[i];$('#stage').innerHTML=f?f.h:'';$('#note').textContent=f?f.n[lang]:'';
 $('#stats').textContent=f?`Step ${i+1}/${F.length}`+(/sort|search/.test(M)?` · Comparisons: ${f.C} · Swaps/moves: ${f.S}`:''):'';meter()}
const spin=on=>document.body?.classList.toggle('running',on),stop=()=>{clearInterval(timer);spin(false)},go=n=>{i=Math.max(0,Math.min(F.length-1,n));draw()};
function play(){stop();if(i>=F.length-1)go(0);if(F.length>1)spin(true);timer=setInterval(()=>i<F.length-1?go(i+1):stop(),900)}
// drawing
const boxes=(a,hot=[],tag={},link='')=>`<div class="row boxes ${M}">`+a.map((v,k)=>`<div class="cell"><div class="item${hot.includes(k)?' hot':''}">${v==null?'·':esc(v)}</div><small>${tag[k]??k}</small></div>`).join(`<b>${link}</b>`)+'</div>';
const bars=(a,hot=[])=>{const m=Math.max(1,...a.map(Math.abs));return '<div class="bars">'+a.map((v,k)=>`<div class="item${hot.includes(k)?' hot':''}" style="height:${30+Math.abs(v)/m*200}px">${v}</div>`).join('')+'</div>'};
const line=(x1,y1,x2,y2,c,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" ${d?'marker-end="url(#ar)"':''}/>`;
const dot=(x,y,t,hot,sub='')=>`<circle cx="${x}" cy="${y}" r="20" fill="${hot?'#c1121f':'#c7cbd1'}"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${hot?'#fff':'#000'}">${esc(t)}</text><text x="${x}" y="${y-25}" text-anchor="middle" fill="#fff" font-size="12">${esc(sub)}</text>`;
const svg=(body,h=360)=>`<svg viewBox="0 0 800 ${h}" width="100%"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>${body}</svg>`;
const height=n=>n?1+Math.max(height(n.l),height(n.r)):0,bf=n=>height(n.l)-height(n.r);
function tree(hot){let x=0,all=[],e='',v='';(function w(n,d){if(!n)return;w(n.l,d+1);n.x=x++;n.y=50+d*65;all.push(n);w(n.r,d+1)})(root,0);
 const X=n=>(n.x+.5)*800/all.length;
 all.forEach(n=>{for(const c of [n.l,n.r])if(c)e+=line(X(n),n.y,X(c),c.y,'#888');v+=dot(X(n),n.y,n.v,n===hot,M==='avl'?'BF '+bf(n):'')});
 return svg(e+v,Math.max(160,height(root)*65+40))}
const level=a=>{const n=a.map(v=>({v}));n.forEach((q,k)=>{q.l=n[2*k+1];q.r=n[2*k+2]});return n[0]||null};
function nums(max=15){const p=val('a').split(',').map(x=>x.trim()),a=p.map(Number);if(p.length>max||p.some(x=>x===''||!isFinite(x))){fail(`Enter 1 to ${max} numbers, separated by commas.`,`1 se ${max} numbers likhein, comma se alag.`);return null}return a}
// sorting
const swap=(a,x,y)=>{[a[x],a[y]]=[a[y],a[x]];S++;snap(bars(a,[x,y]),`Swapped: ${a[x]} and ${a[y]}`,`${a[x]} aur ${a[y]} swap huay`)};
const less=(a,x,y)=>{C++;snap(bars(a,[x,y]),`Compare ${a[x]} and ${a[y]}`,`${a[x]} aur ${a[y]} compare karein`);return a[x]<a[y]};
const sorts={
Bubble(a){for(let e=a.length-1;e>0;e--){let m=false;for(let j=0;j<e;j++)if(less(a,j+1,j)){swap(a,j,j+1);m=true}if(!m)break}},
Selection(a){for(let x=0;x<a.length-1;x++){let m=x;for(let j=x+1;j<a.length;j++)if(less(a,j,m))m=j;if(m!==x)swap(a,x,m)}},
Insertion(a){for(let x=1;x<a.length;x++)for(let j=x;j>0&&less(a,j,j-1);j--)swap(a,j,j-1)},
Merge(a,l=0,r=a.length){if(r-l<2)return;const m=(l+r)>>1;this.Merge(a,l,m);this.Merge(a,m,r);const L=a.slice(l,m),R=a.slice(m,r);
 for(let k=l,x=0,y=0;k<r;k++){if(x<L.length&&y<R.length)C++;a[k]=y>=R.length||(x<L.length&&L[x]<=R[y])?L[x++]:R[y++];S++;snap(bars(a,[k]),`Merge: place ${a[k]} at index ${k}`,`Merge: ${a[k]} ko index ${k} par rakhein`)}}};
function scan(a,v,view){for(let k=0;k<a.length;k++){C++;snap(view([k]),`Check index ${k}: ${a[k]}`,`Index ${k} check karein: ${a[k]}`);if(String(a[k])===v){snap(view([k]),`Found at index ${k}`,`Index ${k} par mil gaya`);return}}snap(view([]),'Not found','Nahi mila')}
// AVL
const rot=(n,side)=>{const o=side==='l'?'r':'l',c=n[o];n[o]=c[side];c[side]=n;return c};
function avl(n,v,put){if(!n){const q={v};put(q);snap(tree(q),`Insert ${v}`,`${v} insert hua`);return q}
 if(v===n.v)return n;const k=v<n.v?'l':'r';n[k]=avl(n[k],v,q=>{n[k]=q;put(n)});put(n);
 const b=bf(n);if(Math.abs(b)<2)return n;const s=b>1?'l':'r',o=s==='l'?'r':'l',c=n[s],zig=height(c[o])>height(c[s]),name=(s+(zig?o:s)).toUpperCase();
 snap(tree(n),`Node ${n.v} has BF ${b}: ${name} case. Before rotation.`,`Node ${n.v} ka BF ${b} hai: ${name} case. Rotation se pehle.`);
 if(zig)n[s]=rot(c,s);const t=rot(n,o);put(t);snap(tree(t),`After ${name} rotation`,`${name} rotation ke baad`);return t}
// graphs
function graph(){const E=val('a').split(',').map(t=>t.trim().match(/^(\w{1,3})\s*-\s*(\w{1,3})(?::(-?\d+))?$/));
 if(E.some(e=>!e)||E.length>20){fail('Use edges like A-B:4, separated by commas (max 20).','Edges A-B:4 ki tarah likhein (max 20).');return null}
 const edges=E.map(e=>({u:e[1],v:e[2],w:+(e[3]??1)})),V=[...new Set(edges.flatMap(e=>[e.u,e.v]))];return{edges,V}}
function gview(G,dir,weighted,col={},hot=[],sub={}){const p={};G.V.forEach((v,k)=>{const t=k/G.V.length*6.283;p[v]=[400+260*Math.cos(t),190+140*Math.sin(t)]});let e='',l='';
 G.edges.forEach((q,k)=>{const[a,b]=p[q.u],[c,d]=p[q.v],n=Math.hypot(c-a,d-b)||1,t=dir?22/n:0;e+=line(a,b,c-(c-a)*t,d-(d-b)*t,col[k]||'#777',dir);if(weighted)l+=`<text x="${a+(c-a)*.4}" y="${b+(d-b)*.4-6}" fill="#fff">${q.w}</text>`});
 return svg(e+l+G.V.map(v=>dot(...p[v],v,hot.includes(v),sub[v])).join(''),380)}
function kruskal(G){const P=Object.fromEntries(G.V.map(v=>[v,v])),find=x=>P[x]===x?x:find(P[x]),col={};let total=0,n=0;
 const view=()=>gview(G,false,true,col);snap(view(),'Sort edges by weight. Take each one if it makes no cycle.','Edges ko weight se sort karein. Cycle na bane to select karein.');
 G.edges.map((e,k)=>[e,k]).sort((a,b)=>a[0].w-b[0].w).forEach(([e,k])=>{const a=find(e.u),b=find(e.v),ok=a!==b;if(ok){P[a]=b;total+=e.w;n++}col[k]=ok?'#35d07f':'#c1121f';
  snap(view(),`${e.u}-${e.v} (${e.w}): ${ok?'selected (green)':'rejected, makes a cycle (red)'}`,`${e.u}-${e.v} (${e.w}): ${ok?'select hua (green)':'reject, cycle banti hai (red)'}`)});
 const full=n===G.V.length-1;snap(view(),`${full?'MST':'Graph is disconnected. Spanning forest'} total weight: ${total}`,`${full?'MST':'Graph connected nahi. Forest'} ka total weight: ${total}`)}
function dijkstra(G,dir,s){if(!G.V.includes(s))return fail('Start node is not in the graph.','Start node graph mein nahi hai.');if(G.edges.some(e=>e.w<0))return fail('Dijkstra does not allow negative weights.','Dijkstra negative weight allow nahi karta.');
 const D=Object.fromEntries(G.V.map(v=>[v,Infinity])),prev={},done=[],col={};D[s]=0;
 const view=()=>gview(G,dir,true,col,done,Object.fromEntries(G.V.map(v=>[v,D[v]===Infinity?'∞':D[v]])));snap(view(),`Start at ${s} with distance 0`,`${s} se shuru, distance 0`);
 while(done.length<G.V.length){const u=G.V.filter(v=>!done.includes(v)).sort((a,b)=>D[a]===D[b]?0:D[a]<D[b]?-1:1)[0];if(D[u]===Infinity)break;done.push(u);snap(view(),`Visit ${u}: shortest distance ${D[u]} is final`,`${u} visit: distance ${D[u]} final hai`);
  G.edges.forEach((e,k)=>{const v=e.u===u?e.v:!dir&&e.v===u?e.u:null;if(v&&!done.includes(v)&&D[u]+e.w<D[v]){D[v]=D[u]+e.w;prev[v]=[u,k];snap(view(),`Update ${v} to ${D[v]} through ${u}`,`${v} ka distance ${u} ke through ${D[v]} hua`)}})}
 Object.values(prev).forEach(p=>col[p[1]]='#35d07f');
 const paths=G.V.map(v=>{if(D[v]===Infinity)return v+': no path';let q=[v];while(prev[q[0]])q.unshift(prev[q[0]][0]);return q.join('→')+' = '+D[v]}).join('; ');snap(view(),'Shortest paths: '+paths,'Sab se chotay raaste: '+paths)}
// live complexity
const G5=['1','log n','n','n log n','n²'],calc=(t,n)=>[1,Math.log2(n),n,n*Math.log2(n),n*n][G5.indexOf(t)];
function analyse(o,p){const n=Math.max(1,p.n||data.length),B=['Best case','Sab se acha case'],W=['Worst case','Sab se bura case'],Av=['Average case','Darmiyana case'],All=['Same in every case','Har case mein same'];
 let t='1',s='1',c=All,why=['Fixed number of steps, whatever the size.','Size jitna bhi ho, steps fixed hain.'];
 const linear=()=>{t='n';why=['Steps grow with the number of items.','Items barhne se steps barhte hain.']},pos=(best,worst)=>{if(best){c=B;why=['No other item has to be visited or moved.','Kisi aur item ko visit ya move nahi karna para.']}else{linear();c=worst?W:Av}};
 if(o==='Search'&&M!=='bst'||M==='searching')pos(C===1,C>=n);
 else if(M==='sorting'){const k=o.split(' ')[0];s=k==='Merge'?'n':'1';
  if(k==='Merge'){t='n log n';why=['Halve log n times, merge n items each time.','log n dafa half, har dafa n items merge.']}else{t='n²';why=['Nested loops compare pairs of items.','Nested loops items ke pairs compare karte hain.'];
   if(k!=='Selection'){const max=n*(n-1)/2;if(S===0){t='n';c=B;why=['Already sorted: one pass is enough.','Pehle se sorted: aik pass kaafi.']}else c=S===max?W:Av}}}
 else if(M==='arrays'){if(/Create|Display/.test(o))linear(),s=o==='Create'?'n':'1';else if(o==='Insert')pos(p.x===p.n,p.x===0);else if(o==='Delete')pos(p.x===p.n-1,p.x===0)}
 else if(M==='linked'){if(/Create|Display/.test(o))linear(),s=o==='Create'?'n':'1';else if(o==='Insert')pos(p.x===0,p.x===p.n);else pos(p.idx===0,p.idx<0||p.idx===p.n-1)}
 else if(M==='stack'||M==='queue'){if(o==='Display')linear();else if(o==='Enqueue'&&val('type')==='Priority')pos(p.at===0,p.at===p.n)}
 else if(M==='trees')linear(),s='n';
 else if(M==='traversals'){linear();s='log n'}
 else if(M==='bst'){const h=height(root),m=data.length;const skew=h>2&&h>Math.ceil(Math.log2(h*h+1))&&C>=h-1;
  if(o==='Create'){t=h===p.n&&h>2?'n²':'n log n';c=t==='n²'?W:Av;s='n'}else if(C<=1){c=B}else{t=C>Math.log2(n+1)+1?'n':'log n';c=t==='n'?W:Av}why=['Cost depends on how many levels are visited.','Cost visit kiye gaye levels par depend karta hai.']}
 else if(M==='avl'){t='log n';s='log n';why=['AVL keeps height near log n (cost per insert).','AVL height log n ke qareeb rakhta hai (har insert).']}
 else if(M==='recursion'){linear();s='n';why=['One call, and one stack frame, per value of n.','n ki har value ke liye aik call aur stack frame.']}
 else{const g=p.g,V=g.V.length,E=g.edges.length;t=o==='Kruskal'?'E log E':o==='Dijkstra'?'V² + E':'V + E';s='V + E';
  return{t,s,c:All,why:['V = vertices, E = edges.','V = vertices, E = edges.'],f:`V = ${V}, E = ${E} → ${t} ≈ ${Math.round(o==='Kruskal'?E*Math.log2(E||1):o==='Dijkstra'?V*V+E:V+E)}`}}
 return{t,s,c,why,f:`n = ${n} → ${t} ≈ ${Math.max(1,Math.round(calc(t,n)))}`}}
function meter(){const f=F[i],A=f&&f.A,box=$('#cx');if(!A){box.innerHTML='';return}const done=i-A.start+1,total=A.total;
 const tile=(k,v)=>`<div class="tile"><small>${k}</small><b>${v}</b></div>`;
 box.innerHTML=`<h3>${esc(A.op)}: complexity</h3><div class="tiles">${tile('Time',`O(${A.t})`)}${tile('Space',`O(${A.s})`)}${tile('Case',A.c[lang])}${tile('Animation step',done+' / '+total)}</div><div class="meter"><i style="width:${done/total*100}%"></i></div><p><b>${A.f}</b><br>${A.why[lang]}</p>`+
 (G5.includes(A.t)?'<div class="growth">'+G5.map((g,k)=>`<div class="${g===A.t?'on':''}"><i style="height:${[8,22,42,68,100][k]}px"></i>O(${g})</div>`).join('')+'</div>':'')+'<small>Big-O describes how work grows. It is not the time in seconds.</small>'}
// modules
const ringView=hot=>{const n=data.length,p=data.map((_,k)=>{const t=k/n*6.283-1.5708;return[400+150*Math.cos(t),200+140*Math.sin(t)]});
 const arc=data.map((_,k)=>{const[a,b]=p[k],[c,d]=p[(k+1)%n],col=k===n-1?'#ff4651':'#c7cbd1';
  if(n===1)return `<path d="M${a+18} ${b-8}C${a+100} ${b-60} ${a+100} ${b+60} ${a+22} ${b+10}" fill="none" stroke="${col}" stroke-width="3" marker-end="url(#ar)"/>`;
  const L=Math.hypot(c-a,d-b),x=(c-a)/L*24,y=(d-b)/L*24;return line(a+x,b+y,c-x,d-y,col,true)}).join('');
 return svg(arc+data.map((v,k)=>dot(...p[k],v,hot.includes(k),k===0?(n>1?'HEAD':'HEAD = TAIL'):k===n-1?'TAIL':'')).join(''),390)+'<p>Circular: TAIL points back to HEAD (red arrow)</p>'};
const listView=(hot=[])=>{const t=val('type');if(t==='Circular'&&data.length)return ringView(hot);return data.length?boxes(data,hot,{0:'HEAD',[data.length-1]:data.length>1?'TAIL':'HEAD'},t==='Doubly'?'⇄':'→')+`<p>${t==='Circular'?'Tail links back to HEAD ↺':t==='Doubly'?'NULL ⇄ both ends':'Tail → NULL'}</p>`:'<p>Empty</p>'};
const run={
arrays(o){const v=val('v'),x=+val('x'),view=h=>boxes(data,h);
 if(o==='Create'){const a=nums(10);if(!a)return;data=a.map(String);return snap(view(),'List created','List ban gayi')}
 if(o==='Display'){data.forEach((d,k)=>snap(view([k]),`Visit index ${k}: ${d}`,`Index ${k} visit: ${d}`));return data.length||snap(view(),'List is empty','List khali hai')}
 if(o!=='Delete'&&!v)return fail('Enter a value.','Value likhein.');
 if(o==='Search')return scan(data,v,view);
 if((o==='Insert'||o==='Append')&&data.length>=12)return fail('List is full (12).','List full hai (12).');
 const k=o==='Append'?data.length:x;if(!Number.isInteger(k)||k<0||k>data.length-(o==='Insert'||o==='Append'?0:1))return fail('Invalid position.','Position ghalat hai.');
 snap(view([k]),`${o} at index ${k}`,`Index ${k} par ${o}`);
 if(o==='Delete')data.splice(k,1);else if(o==='Update')data[k]=v;else data.splice(k,0,v);snap(view(o==='Delete'?[]:[k]),`${o} done`,`${o} ho gaya`)},
linked(o){const v=val('v'),x=+val('x');
 if(o==='Create'){const a=nums(8);if(!a)return;data=a.map(String);return snap(listView(),'Nodes created and linked','Nodes ban kar link ho gaye')}
 if(o==='Display'){data.forEach((d,k)=>snap(listView([k]),`Follow the link to node ${d}`,`Link follow karke node ${d} par`));return data.length||snap(listView(),'List is empty','List khali hai')}
 if(!v)return fail('Enter a value.','Value likhein.');if(o==='Search')return scan(data,v,listView);
 if(o==='Insert'){if(data.length>=8||!Number.isInteger(x)||x<0||x>data.length)return fail('Invalid position or list full.','Position ghalat ya list full.');
  for(let k=0;k<x;k++)snap(listView([k]),`Move past node ${data[k]}`,`Node ${data[k]} se aage`);data.splice(x,0,v);return snap(listView([x]),`${v} inserted; neighbouring links updated`,`${v} insert hua, links update huay`)}
 const k=data.indexOf(v);if(k<0)return scan(data,v,listView);for(let j=0;j<=k;j++)snap(listView([j]),`Check node ${data[j]}`,`Node ${data[j]} check`);data.splice(k,1);snap(listView(),`${v} removed; previous node now links to the next`,`${v} remove hua, pichla node agle se link hua`)},
stack(o){const v=val('v'),view=(h=[])=>data.length?boxes(data,h,{[data.length-1]:'TOP'}):'<p>Empty</p>';
 if(o==='Clear'){data=[];return snap(view(),'Stack cleared','Stack khali kar diya')}
 if(o==='Push'){if(!v||data.length>=10)return fail('Enter a value (max 10 items).','Value likhein (max 10).');snap(view(),`Before pushing ${v}`,`${v} push karne se pehle`);data.push(v);return snap(view([data.length-1]),`${v} pushed; it is the new TOP`,`${v} push hua, ab ye TOP hai`)}
 if(!data.length)return fail('Stack is empty (underflow).','Stack khali hai (underflow).');const t=data.at(-1);
 if(o==='Pop'){snap(view([data.length-1]),`TOP is ${t}; removing it`,`TOP ${t} hai, remove ho raha hai`);data.pop();snap(view(),`${t} popped`,`${t} pop hua`)}
 else if(o==='Peek')snap(view([data.length-1]),`TOP = ${t} (not removed)`,`TOP = ${t} (remove nahi hua)`);
 else for(let k=data.length-1;k>=0;k--)snap(view([k]),`Item: ${data[k]}`)},
queue(o){const t=val('type'),N=6,v=val('v'),fixed=t==='Linear'||t==='Circular';
 if(o==='Clear'||!data.length){data=fixed?Array(N).fill(null):[];front=count=0}
 const n=()=>fixed?count:data.length,at=k=>(front+k)%N;
 const view=(h=[])=>{if(!fixed)return n()?boxes(data.map(q=>t==='Priority'?`${q.v} (p${q.p})`:q.v),h,{0:'FRONT',[n()-1]:n()>1?'REAR':'FRONT'},t==='Priority'?'':'→'):'<p>Empty</p>';
  const tag={};if(count){tag[front]='FRONT';tag[at(count-1)]=count>1?'REAR':'FRONT/REAR'}return boxes(data,h,tag)};
 if(o==='Clear')return snap(view(),'Queue cleared','Queue khali kar di');
 if(o==='Display'){for(let k=0;k<n();k++){const j=fixed?at(k):k;snap(view([j]),`Position ${k+1} from front`,`Front se position ${k+1}`)}return n()||snap(view(),'Queue is empty','Queue khali hai')}
 if(o==='Enqueue'){if(!v)return fail('Enter a value.','Value likhein.');
  if(fixed){if(t==='Linear'?front+count>=N:count>=N)return fail(t==='Linear'?'Overflow: REAR is at the end. A circular queue can reuse freed slots. Press Clear.':'Circular queue is full.',t==='Linear'?'Overflow: REAR end par hai. Circular queue khali slots dobara use karti hai.':'Circular queue full hai.');
   const k=at(count);data[k]=v;count++;return snap(view([k]),`Enqueue ${v} at REAR (slot ${k})`,`${v} REAR par add hua (slot ${k})`)}
  if(n()>=8)return fail('Queue is full (8).','Queue full hai (8).');const q={v,p:+val('x')||1};let k=data.length;if(t==='Priority'){k=data.findIndex(d=>d.p>q.p);if(k<0)k=data.length}data.splice(k,0,q);return snap(view([k]),t==='Priority'?`${v} placed by priority ${q.p}`:`${v} added at REAR`,t==='Priority'?`${v} priority ${q.p} ke mutabiq rakha`:`${v} REAR par add hua`)}
 if(!n())return fail('Queue is empty (underflow).','Queue khali hai (underflow).');
 const j=fixed?front:0,out=fixed?data[j]:data[0].v;snap(view([j]),`Dequeue: ${out} leaves from FRONT`,`Dequeue: ${out} FRONT se niklega`);
 if(fixed){data[front]=null;count--;front=t==='Linear'?front+1:(front+1)%N}else data.shift();snap(view(),`${out} removed`,`${out} remove hua`)},
searching(){const a=nums();if(!a)return;const v=val('v');if(!v||!isFinite(v))return fail('Enter a target number.','Target number likhein.');scan(a,String(+v),h=>bars(a,h))},
sorting(o){const a=nums();if(!a)return;snap(bars(a),'Unsorted array','Unsorted array');sorts[o.split(' ')[0]](a);snap(bars(a),'Sorted: '+a.join(', '))},
trees(){const a=nums();if(!a)return;root=level(a);const n=a.length,h=height(root)-1,leaf=a.filter((_,k)=>2*k+1>=n),strict=n%2===1;
 const en=`Root: ${a[0]} | Nodes: ${n} | Edges (arcs): ${n-1} | Leaves (terminal): ${leaf.join(', ')} | Height/depth: ${h} | Levels: ${h+1} (0 to ${h}) | Max nodes at this height: ${2**(h+1)-1} | Strictly binary (every node has 0 or 2 children): ${strict?'Yes':'No'}`;
 snap(tree(root),'The top node is the root. Each parent has a left subtree and a right subtree.','Sab se upar root hai. Har parent ka left aur right subtree hota hai.');snap(tree(root),en)},
traversals(o){const a=nums();if(!a)return;root=level(a);const seq=[];(function w(n){if(!n)return;const see=()=>{seq.push(n.v);snap(tree(n),`${o}: visit ${n.v}. Sequence: ${seq.join(', ')}`,`${o}: ${n.v} visit kiya. Sequence: ${seq.join(', ')}`)};if(o==='Preorder')see();w(n.l);if(o==='Inorder')see();w(n.r);if(o==='Postorder')see()})(root)},
bst(o){if(o==='Clear'){root=null;return snap('','Tree cleared','Tree khali')}
 const put=v=>{let p=root,q={v};if(!p){root=q;return snap(tree(q),`${v} is the root`,`${v} root bana`)}for(;;){C++;if(v===p.v)return snap(tree(p),`${v} already exists`,`${v} pehle se hai`);const k=v<p.v?'l':'r';snap(tree(p),`${v} ${v<p.v?'<':'>'} ${p.v}: go ${k==='l'?'left':'right'}`,`${v} ${v<p.v?'<':'>'} ${p.v}: ${k==='l'?'left':'right'} jao`);if(!p[k]){p[k]=q;return snap(tree(q),`${v} inserted`,`${v} insert hua`)}p=p[k]}};
 if(o==='Create'){const a=nums();if(!a)return;root=null;return a.forEach(put)}
 const v=+val('v');if(!val('v')||!isFinite(v))return fail('Enter a number.','Number likhein.');if(o==='Insert')return put(v);
 let p=root;while(p){C++;snap(tree(p),`Compare ${v} with ${p.v}`,`${v} ko ${p.v} se compare`);if(p.v===v)return snap(tree(p),`${v} found`,`${v} mil gaya`);p=v<p.v?p.l:p.r}snap(tree(),`${v} not found`,`${v} nahi mila`)},
avl(o){if(o==='Clear'){root=null;return snap('','Tree cleared','Tree khali')}const a=nums();if(!a)return;a.forEach(v=>root=avl(root,v,q=>root=q));snap(tree(),'Balanced: every BF is -1, 0 or +1 (BF = left height - right height)','Balanced: har BF -1, 0 ya +1 hai (BF = left height - right height)')},
graphs(){const G=graph();if(!G)return;const[d,w]=val('type').split(' '),dir=d==='Directed';
 const list=G.V.map(v=>v+': '+G.edges.flatMap(e=>e.u===v?[e.v]:!dir&&e.v===v?[e.u]:[]).join(', ')).join(' | ');
 snap(gview(G,dir,w==='Weighted'),`${d} ${w.toLowerCase()} graph: ${G.V.length} vertices, ${G.edges.length} edges`);snap(gview(G,dir,w==='Weighted'),'Adjacency list: '+list)},
graphalgo(o){const G=graph();if(!G)return;const dir=val('type')==='Directed';if(o==='Kruskal')return dir?fail('Kruskal needs an undirected graph.','Kruskal ke liye undirected graph chahiye.'):kruskal(G);dijkstra(G,dir,val('v'))},
recursion(){const n=+val('v');if(!val('v')||!Number.isInteger(n)||n<0||n>8)return fail('Enter n from 0 to 8.','n 0 se 8 tak likhein.');const st=[];
 (function f(k){st.push(`f(${k})`);snap(boxes(st,[st.length-1]),k<2?`Base case: f(${k}) returns 1`:`Recursive case: f(${k}) calls f(${k-1})`,k<2?`Base case: f(${k}) 1 return karta hai`:`Recursive case: f(${k}) f(${k-1}) ko call karta hai`);const r=k<2?1:k*f(k-1);st.pop();snap(boxes(st.concat(`= ${r}`),[st.length]),`f(${k}) returns ${r}`,`f(${k}) ne ${r} return kiya`);return r})(n)}};
document.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{const o=b.dataset.op,keep=/stack|queue|arrays|linked|bst|avl/.test(M);stop();bad=false;
 if(!keep)F=[];const start=F.length;C=S=0;const p={n:/sorting|searching|trees|traversals/.test(M)||o==='Create'?val('a').split(',').length:data.filter(d=>d!=null).length,x:o==='Append'?data.length:+val('x'),idx:data.indexOf(val('v'))};
 if(o==='Enqueue'){const k=data.findIndex(d=>d&&d.p>(+val('x')||1));p.at=k<0?p.n:k}
 if(/graph/.test(M))p.g=graph();run[M](o);if(bad)return;
 if(o!=='Clear'&&F.length>start){const A={...analyse(o,p),op:o,start,total:F.length-start};F.slice(start).forEach(f=>f.A=A)}i=Math.min(start,F.length-1);draw();play();
 fetch('api/log.php',{method:'POST',headers:{'X-CSRF':app.dataset.csrf},body:JSON.stringify({module:M,operation:o,input:[val('a'),val('v')].filter(Boolean).join(' | ')})})});
$('#lang').value=lang;$('#lang').onchange=e=>{lang=+e.target.value;try{localStorage.setItem('lang',lang)}catch(x){}draw()};
if($('#type'))$('#type').onchange=()=>{stop();F=[];data=[];i=0;draw()};
$('#play').onclick=play;$('#pause').onclick=stop;$('#next').onclick=()=>{stop();go(i+1)};$('#prev').onclick=()=>{stop();go(i-1)};$('#reset').onclick=()=>{stop();go(0)};
