const lab=(()=>{
const topics=[
["Kruskal’s algorithm","Minimum spanning tree","O(E log E)","Connect every vertex at the lowest total cost without creating a cycle.",["Sort edges by weight","Inspect the cheapest unused edge","Skip edges that form a cycle","Join the two components","Stop after V − 1 edges"],"Why skip an edge if both ends are already connected?",["It would create a cycle","Its weight is negative","It has no destination"],"Two vertices already in the same component have a path between them. Another edge closes a cycle."],
["Dijkstra’s algorithm","Shortest path","O(V² + E)","Find the cheapest path from A to E using nonnegative weights.",["Set distance to A to zero","Settle the nearest unvisited vertex","Relax its outgoing edges","Trace the path back from E"],"Which condition guarantees Dijkstra works on this graph?",["All edge weights are nonnegative","All vertices have equal degree","There are no cycles"],"A negative edge could improve an already settled distance."],
["Travelling salesman","Exact tour search","O(V!)","Visit every vertex once and return to A. This undirected graph has 12 distinct tours after removing reverse duplicates.",["Fix A as the start","Generate the next distinct tour","Keep the cheapest tour so far","Return the minimum-cost tour"],"Why can this example skip each reversed tour?",["The graph has symmetric weights","The graph is a tree","The return trip is free"],"Each edge costs the same in both directions, so reversing a tour leaves its cost unchanged."],
["Binary search","Sorted arrays","O(log n)","Locate a target by repeatedly halving a sorted search range.",["Sort input for this demonstration","Inspect the middle element","Discard the lower half","Discard the upper half","Return the index or report no match"],"What must be true for standard binary search?",["The input is sorted","Values are all positive","The array has odd length"],"Ordering lets one comparison safely eliminate half the remaining candidates. Sorting beforehand costs extra."],
["Bubble sort","Adjacent swaps","O(n²)","Sort the numbers from smallest to largest by comparing neighbouring values.",["Start at the left","Compare neighbours","Swap out-of-order neighbours","Mark the last value as sorted","Stop when no swap is needed"],"When can bubble sort stop early?",["A full pass makes no swaps","The first pair is sorted","The maximum reaches the end once"],"A complete pass without swaps means every neighbouring pair is in order."]]
const points=[[61,153],[202,48],[393,72],[213,256],[453,226]],letter=i=>'ABCDE'[i],key=(a,b)=>''+Math.min(a,b)+Math.max(a,b)
let costs=[4,8,6,12,2,5,7,3,6,4],values=[32,14,55,8,41,26,19,48],target=41,mode=0,frames=[],at=0,timer=null,speed=950,answers={}
const edges=()=>{let a=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)a.push([i,j,costs[a.length]]);return a}
function compute(){
frames=[];at=0
const add=(line,desc,stat,selected=[],focus='',nodes=[],labels=[])=>frames.push({line,desc,stat,selected:[...selected],focus,nodes:[...nodes],labels:[...labels]})
let es=edges()
if(mode===0){
let comp=[0,1,2,3,4],tree=[],sum=0
es.sort((a,b)=>a[2]-b[2]);add(0,'Start with five separate vertices. The lightest edge costs '+es[0][2]+'.','Cost 0')
for(let [a,b,w] of es){
let name=letter(a)+'–'+letter(b),tag=key(a,b)
add(1,'Consider '+name+' with weight '+w+'. Are these vertices already connected?','Cost '+sum,tree,tag,[a,b])
if(comp[a]===comp[b]){add(2,'Skip '+name+'. A path already connects these vertices.','Cost '+sum,tree,tag,[a,b]);continue}
comp=comp.map(x=>x===comp[b]?comp[a]:x);tree.push(tag);sum+=w
add(3,'Add '+name+' to the tree. '+(5-tree.length)+' components remain.','Cost '+sum,tree,'',[a,b])
if(tree.length===4)break
}
add(4,'Four edges connect all five vertices. The minimum total weight is '+sum+'.','Cost '+sum,tree,'',[0,1,2,3,4])
}else if(mode===1){
let d=[0,Infinity,Infinity,Infinity,Infinity],done=[],prev=[]
const trace=i=>{let path=[];while(i!==0&&prev[i]!=null){path.push(key(i,prev[i]));i=prev[i]}return path}
add(0,'A starts at distance 0. All other distances are unknown.','From A',[],'',[0],d)
while(done.length<5){let i=d.reduce((best,v,k)=>!done.includes(k)&&(best<0||v<d[best])?k:best,-1);done.push(i)
add(1,'Settle '+letter(i)+' at distance '+d[i]+'.','Settled '+done.length,trace(i),'',done,d)
if(i===4)break
for(let [a,b,w] of es){if(a!==i&&b!==i)continue;let j=a===i?b:a;if(done.includes(j))continue
let changed=d[i]+w<d[j];if(changed){d[j]=d[i]+w;prev[j]=i}
add(2,letter(i)+' to '+letter(j)+' costs '+d[i]+' + '+w+' = '+(d[i]+w)+'. '+(changed?'Update the best distance.':'Keep the current distance.'),'To '+letter(j)+' · '+d[j],trace(i),key(i,j),done,d)}}
let p=[4];while(p[0]!==0)p.unshift(prev[p[0]])
add(3,'Shortest path is '+p.map(letter).join(' → ')+'. Total distance is '+d[4]+'.','Distance '+d[4],trace(4),'',p,d)
}else if(mode===2){
let best=Infinity,route=[],bestEdges=[],count=0
add(0,'Start and finish at A. Compare all 12 distinct round trips.','12 tours')
function perm(p,left){if(left.length){left.forEach(i=>perm([...p,i],left.filter(n=>n!==i)));return}
if(p[1]>p[4])return
let tour=[...p,0],used=p.map((x,i)=>key(x,tour[i+1])),sum=es.filter(([a,b])=>used.includes(key(a,b))).reduce((x,e)=>x+e[2],0),better=sum<best
if(better){best=sum;route=tour;bestEdges=used}
add(better?2:1,'Tour '+(++count)+' of 12 · '+tour.map(letter).join(' → ')+' costs '+sum+'. '+(better?'New minimum.':'Keep the best tour.'),'Best '+best,used,'',p)}
perm([0],[1,2,3,4]);add(3,'Minimum tour · '+route.map(letter).join(' → ')+'.','Best '+best,bestEdges,'',route)
}else{
let arr=values.slice()
if(mode===3){arr.sort((a,b)=>a-b);let l=0,r=arr.length-1,k=0
let range=()=>arr.map((_,i)=>i).filter(i=>i>=l&&i<=r)
add(0,'Search for '+target+' in the sorted array. Indexing starts at zero.','Target '+target,range(),'',[],arr)
while(l<=r){let m=Math.floor((l+r)/2);k++
add(1,'Middle index '+m+' holds '+arr[m]+'. Compare it with '+target+'.','Checks '+k,range(),'', [m],arr)
if(arr[m]===target){add(4,'Found '+target+' at index '+m+'.','Checks '+k,[m],'',[m],arr);return}
let low=arr[m]<target;if(low)l=m+1;else r=m-1
add(low?2:3,low?'Search to the right of the midpoint.':'Search to the left of the midpoint.','Checks '+k,range(),'',[],arr)}
add(4,'The search range is empty. '+target+' is absent.','Checks '+k,[],'',[],arr)
}else{
let fixed=[],swaps=0
add(0,'Start with an unsorted array.','Swaps 0',fixed,'',[],arr)
for(let end=arr.length-1;end>0;end--){let before=swaps
for(let i=0;i<end;i++){let swap=arr[i]>arr[i+1];add(1,'Compare '+arr[i]+' and '+arr[i+1]+'. '+(swap?'Swap them next.':'Already in order.'),'Swaps '+swaps,fixed,'',[i,i+1],arr)
if(swap){[arr[i],arr[i+1]]=[arr[i+1],arr[i]];add(2,'The smaller value moves left.','Swaps '+(++swaps),fixed,'',[i,i+1],arr)}}
fixed.push(end);add(3,arr[end]+' is in its final position.','Swaps '+swaps,fixed,'',[],arr);if(before===swaps)break}
add(4,'All values are now in ascending order.','Swaps '+swaps,arr.map((_,i)=>i),'',[],arr)
}}}
function graph(f){
let lines='',labels=''
for(let [a,b,w] of edges()){
let [x,y]=points[a],[u,v]=points[b],k=key(a,b),highlight=f.focus===k,active=f.selected.includes(k),col=highlight?'#ffbd65':active?'#51ecbb':'#595774',m=k==='04'?.66:k==='23'?.21:k==='14'?.20:.5,X=x+(u-x)*m,Y=y+(v-y)*m
lines+='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+col+'" stroke-width="'+(active||highlight?4:1.8)+'"/>'
labels+='<circle cx="'+X+'" cy="'+Y+'" r="12" fill="#151427" stroke="'+col+'"/><text x="'+X+'" y="'+Y+'" fill="'+(highlight||active?col:'#dddaff')+'">'+w+'</text>'}
return '<svg viewBox="0 0 510 310" role="img" aria-label="Weighted undirected graph with five vertices">'+lines+labels+points.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><circle r="22" stroke-width="2" stroke="'+(f.nodes.includes(i)?'#65fed3':'#b091ff')+'" fill="'+(f.nodes.includes(i)?'#10544b':'#4b308d')+'"/><text fill="white" font-size="18">'+letter(i)+'</text>'+(mode===1?'<text y="'+(y<100?-33:35)+'" fill="#bcefff">'+(isFinite(f.labels[i])?f.labels[i]:'∞')+'</text>':'')+'</g>').join('')+'</svg>'}
function bars(f){return '<div class="colBars">'+f.labels.map((v,i)=>'<div class="'+(f.nodes.includes(i)?'now':f.selected.includes(i)?'done':'')+'"><b>'+v+'</b><div style="height:'+Math.round(v/Math.max(...f.labels)*78)+'%"></div><small>'+i+'</small></div>').join('')+'</div>'}
function stop(){clearInterval(timer);timer=null}
function step(n){at=Math.max(0,Math.min(frames.length-1,n));if(at===frames.length-1)stop();let f=frames[at]
$('canvasAlgo').innerHTML=mode<3?graph(f):bars(f)
$('algoDesc').textContent=f.desc;$('labStat').textContent=f.stat;$('counterAlgo').textContent=(at+1)+' / '+frames.length
$('seekAlgo').value=at;$('playAlgo').textContent=timer?'Pause':at===frames.length-1?'Replay':'Play'
$('prevAlgo').disabled=!at;$('nextAlgo').disabled=at===frames.length-1
document.querySelectorAll('.algoSteps li').forEach((el,k)=>el.classList.toggle('current',k===f.line))}
function move(n){stop();step(n)}
function play(){if(timer)return move(at);if(at===frames.length-1)at=0;timer=setInterval(()=>{if(!$('canvasAlgo')||dlg.open){stop();if($('canvasAlgo'))step(at);return}step(at+1)},speed);step(at)}
function configure(){move(at);show(mode<3?'Edit edge weights':'Edit input',mode<3?'<p>Set a positive integer from 1 to 99 for each edge.</p><div class="weightGrid">'+edges().map(([a,b,w],i)=>'<label>'+letter(a)+'–'+letter(b)+'<input id="weight'+i+'" type="number" min="1" max="99" value="'+w+'"></label>').join('')+'</div>':'<label>3 to 10 integers from 1 to 99, separated by commas<input id="numbersAlgo" value="'+values.join(', ')+'"></label>'+(mode===3?'<label>Target<input id="targetAlgo" type="number" value="'+target+'"></label>':''))
$('panel').insertAdjacentHTML('beforeend','<p id="errAlgo" role="alert"></p>'+btn('Apply input','lab.apply()'))}
function apply(){let a=mode<3?costs.map((_,i)=>+$('weight'+i).value):$('numbersAlgo').value.split(',').map(Number),valid=x=>Number.isInteger(x)&&x>=1&&x<=99
if(a.length<3||a.length>10||!a.every(valid)||mode===3&&!valid(+$('targetAlgo').value))return $('errAlgo').textContent='Check the count and use whole numbers from 1 to 99.'
if(mode<3)costs=a;else values=a;if(mode===3)target=+$('targetAlgo').value;dlg.close();open()}
function question(i){if($('playAlgo'))move(at);let t=topics[i];show('Quick check · '+(i+1)+' / 5','<b>'+t[5]+'</b>'+shuffled(t[6].map((v,j)=>btn(v,'lab.check('+i+','+j+')','item'))).join(''))}
function check(i,j){answers[i]=!j;show(j?'Review this concept':'Correct','<b>'+topics[i][6][0]+'</b><p>'+topics[i][7]+'</p>'+ (i<4?btn('Next question','lab.question('+(i+1)+')'):'<p>'+Object.values(answers).filter(Boolean).length+' / 5 correct in this round</p>'+btn('Finish','dlg.close()')))}
function open(i=mode){mode=i;stop();compute();let t=topics[i]
$('view').innerHTML=`<section class="labPage"><div class="row"><div><h2>Algorithm lab</h2><p>Explore a graph or array one decision at a time.</p></div>${btn(glyph('brain')+'Quick quiz','lab.quiz()','outline')}</div><div class="tabs">${['Kruskal','Dijkstra','TSP','Binary search','Bubble sort'].map((n,j)=>btn(n,'lab.open('+j+')',i===j?'selected':'')).join('')}</div>
<div class="algoGrid"><article><div class="row"><h3>${t[0]}</h3><button class="link" onclick="lab.configure()">${glyph('sliders-horizontal')} Edit input</button></div><div id="canvasAlgo"></div><div class="row"><small id="counterAlgo"></small><input type="range" aria-label="Step" id="seekAlgo" min="0" max="${frames.length-1}" value="0" oninput="lab.move(+this.value)"><b id="labStat"></b></div>
<div class="algoButtons"><button aria-label="Reset" onclick="lab.move(0)">${glyph('rotate-ccw')}</button><button id="prevAlgo" aria-label="Previous step" onclick="lab.move(+$('seekAlgo').value-1)">${glyph('skip-back')}</button><button class="primary" id="playAlgo" onclick="lab.play()">Play</button><button id="nextAlgo" aria-label="Next step" onclick="lab.move(+$('seekAlgo').value+1)">${glyph('skip-forward')}</button><select aria-label="Animation speed" onchange="lab.rate(+this.value)">${[0.5,1,2,4].map(n=>'<option value="'+n+'" '+(speed===950/n?'selected':'')+'>'+n+'×</option>').join('')}</select></div></article>
<article><div class="row"><h3>${t[1]}</h3><b class="tag">${t[2]}</b></div><p>${t[3]}</p><ol class="algoSteps">${t[4].map(x=>'<li>'+x+'</li>').join('')}</ol><div id="algoDesc" aria-live="polite"></div></article></div>
<article><h3>Exam revision · Tractable and intractable problems</h3><p>Kruskal finds a minimum spanning tree in polynomial time. The general travelling salesman optimization problem is NP-hard. No polynomial-time exact algorithm is known for it.</p><p>Try the same weights in both tabs. A tree needs four edges for these five vertices. A tour needs five edges and returns to its starting point.</p>
${tableHTML({columns:['Algorithm','Time bound','Key idea'],values:topics.map(t=>[t[0],t[2],t[1]])})}<small>V = vertices · E = edges · n = array length</small><small>Bounds use sorted-edge Kruskal with union–find, linear-scan Dijkstra with adjacency lists, exhaustive TSP, and binary search on sorted input. Visualization overhead is excluded.</small></article></section>`
step(0);paint()}
return {open,move,play,stop,configure,apply,question,check,quiz(){answers={};question(0)},rate(v){speed=950/v;if(timer){stop();play()}}}
})()
