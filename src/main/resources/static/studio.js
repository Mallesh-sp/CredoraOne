const glyph=n=>'<em data-lucide="'+n+'"></em>',paint=()=>lucide.createIcons()
let activity=[],person={name:'Developer',role:'Java backend'},page=0,span=7,preview=false
function persist(){backend.profile();render()}
function record(i,n){
    if(i===9)backend.result('sql',n,[true,true])
    if(i===10)backend.result('viva',0,[])
    activity.unshift({i,n,total:i>=100?subjectSize:0,t:Date.now()});preview=false;render()
}
const navs=[['layout-dashboard','Dashboard','go(0)'],['clipboard-check','Assessments','go(1)'],['square-terminal','SQL playground','go(2)'],['audio-lines','Project viva','viva()'],['file-search','Résumé analyzer','resume()'],['map','Learning path','go(5)'],['badge-check','Skill passport','passport()'],['chart-no-axes-combined','Progress report','go(7)'],['history','Activity log','go(8)'],['workflow','Algorithm lab','go(9)'],['code','Online compiler','go(10)']]
const navbutton=(n,i)=>btn(glyph(n[0])+n[1]+(i===10?'<sup>NEW</sup>':''),n[2],page===i?'chosen':'')
function mobile(){document.body.classList.toggle('mobile')}
function go(i){if(i===1)resetFilters();page=i;dlg.close();render();scrollTo(0,0)}
function profile(){backend.edit()}
function alerts(){show('Notifications','<b>'+ (activity.length?'Latest activity':'Ready for practice')+'</b><p>'+(activity.length?esc(eventName(activity[0]))+' was recorded for your account.':'Your first SQL challenge is ready. Run your query against two datasets.')+'</p>'+btn('Open SQL playground','go(2)')+btn('View activity log','go(8)','outline'))}
function searchBox(){show('Search workspace','<input id="find" type="search" aria-label="Search workspace" oninput="results()" placeholder="Find tools or skills…"><div id="hits"></div>');results();$('find').focus()}
function results(){let s=$('find').value.toLowerCase();$('hits').innerHTML=navs.concat(tracks.map((a,i)=>['code',a[1]+' assessment','quiz('+i+')'])).filter(a=>a[1].toLowerCase().includes(s)).map(a=>btn(glyph(a[0])+a[1],a[2],'item')).join('')||'<p>No matching tools</p>';paint()}
document.addEventListener('keydown',e=>{if(document.body.classList.contains('locked'))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox()}if(e.key==='Escape')document.body.classList.remove('mobile')})
const dateKey=d=>new Date(d).toDateString(),dayAt=i=>{let d=new Date();d.setDate(d.getDate()-i);return d},days=new Intl.DateTimeFormat('en',{month:'short',day:'numeric'})
const latest=()=>preview?{0:[1,1,1],1:[1,0,0],2:[1,0,1],3:[1,1,1],5:[1,0,1],6:[0,1,1]}:saved
const pct=a=>Math.round(a.filter(Boolean).length*100/(a.length||1))
function metrics(){
let data=latest(),keys=Object.keys(data),nums=data?Object.values(data).flat():[],streak=0,dates=new Set(activity.map(a=>dateKey(a.t)));while(dates.has(dateKey(dayAt(streak))))streak++
return [['target','Accuracy',nums.length?pct(nums)+'%':'—','#ac8aff'],['layers','Skills tested',keys.length+' / '+tracks.length,'#64caff'],['code-xml','SQL solved',preview?4:new Set(activity.filter(a=>a.i===9).map(a=>a.n)).size,'#47e0b0'],['flame','Day streak',preview?5:streak,'#ff995b']].map(([g,l,v,c])=>'<article class="metric" style="--tone:'+c+'"><span>'+glyph(g)+'</span><div><small>'+l+'</small><strong>'+v+'</strong></div></article>').join('')}
function graph(){
let counts=Array.from({length:span},(_,i)=>{let d=dayAt(span-i-1);return [d,preview?[1,3,2,5,3,4,6,3,1,3,2,4,1,5][i%14]:activity.filter(a=>dateKey(a.t)===dateKey(d)).length]})
let max=3*Math.ceil(Math.max(...counts.map(a=>a[1]),3)/3),pts=counts.map((a,i)=>[32+466*i/(span-1),155-a[1]*135/max]),path='M'+pts.map(a=>a.join(' ')).join(' L')
return '<div class="row"><h3>Practice activity</h3><select aria-label="Activity period" onchange="span=+this.value;render()">'+[7,14,30].map(n=>'<option value="'+n+'" '+(n===span?'selected':'')+'>Last '+n+' days</option>').join('')+'</select></div><small>'+counts.reduce((s,a)=>s+a[1],0)+' completed sessions</small><svg role="img" aria-label="Sessions by day" viewBox="0 0 525 193" class="plot"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#965aff" stop-opacity=".42"/><stop offset="1" stop-color="#965aff" stop-opacity=".01"/></linearGradient></defs>'+repeat(4,i=>'<path d="M32 '+(20+i*45)+'h466" stroke="#343349" stroke-dasharray="4 5"/><text x="0" y="'+(25+i*45)+'">'+Math.round(max*(3-i)/3)+'</text>')+'<path d="'+path+'V155H32Z" fill="url(#area)"/><path class="trace" d="'+path+'" fill="none" stroke="#a079ff" stroke-width="3" stroke-linejoin="round"/>'+pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#ba9bff" stroke="#211a43" stroke-width="2"><title>'+days.format(counts[i][0])+' · '+counts[i][1]+' sessions</title></circle>'+((i%Math.ceil(span/7)===0)?'<text text-anchor="middle" x="'+x+'" y="181">'+(span===7?counts[i][0].toLocaleDateString('en',{weekday:'short'}):days.format(counts[i][0]))+'</text>':'')).join('')+'</svg>'}
function breakdown(data,full=false){let ids=[...new Set([...roles[person.role],...Object.keys(data).map(Number),...tracks.map((_,i)=>i)])];return ids.slice(0,full?7:4).map((i,j)=>'<button class="skillrow" onclick="quiz('+i+')">'+img(i)+'<span>'+tracks[i][1]+'</span><div class="bar"><div style="width:'+pct(data[i]||[])+'%;background:'+['#a480ff','#53c3ff','#51dbb7','#ffa565'][j%4]+'"></div></div><b>'+(data[i]?pct(data[i])+'%':'Try')+'</b></button>').join('')}
function render(){lab.stop();
$('side').innerHTML=[0,1,10,9,2,3,4,5,6,7,8].map(i=>(i===0?'<small>Workspace</small>':i===4?'<small>Career tools</small>':'')+navbutton(navs[i],i)).join('')
$('identity').innerHTML='<b>'+esc(person.name)+'</b><small>'+person.role+'</small>'
document.querySelectorAll('.avatar').forEach(a=>a.textContent=person.name.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase())
$('crumb').textContent=navs[page][1];$('dash').hidden=page!==0;$('view').hidden=!page
$('assessments').hidden=page!==0;document.querySelector('.lab').hidden=!!page
$('hello').innerHTML='Welcome back, '+esc(person.name.split(' ')[0])+' <span class="wave">👋</span>'
let today=Math.floor(Date.now()/86400000)%tasks.length
$('mission').innerHTML='<div class="eyebrow">'+glyph('zap')+' Daily challenge</div><h1>'+tasks[today][0]+'</h1><div class="meta">'+glyph('database')+'SQL <i></i>'+glyph('chart-no-axes-column-increasing')+tasks[today][3]+'<i></i>'+glyph('clock-3')+'10 min</div>'+btn(glyph('play')+'Start challenge','problem='+today+';go(2)')
$('stats').innerHTML='<div class="row sub"><h3>Performance overview</h3>'+btn(preview?'Sample data · Show my results':'My results · Preview sample','preview=!preview;render()','link')+'</div><div class="metrics">'+metrics()+'</div>'
$('charts').innerHTML='<article>'+graph()+'</article><article><div class="row"><h3>Skill breakdown</h3>'+btn('Full report','go(7)','link')+'</div>'+breakdown(latest())+'</article>'
if(page)$('view').innerHTML=page===1?'<h2>Assessment library</h2><p>Choose a skill and complete three levels of 15 questions.</p>':page===10?learning.editor():page===2?editor():page===5?roadmap():page===7?report():historyView()
if(page===1)academy()
if(page===9)lab.open()
if(page===0)$('mission').innerHTML+=btn('Algorithm lab','go(9)','outline')

paint()}
function roadmap(){return '<h2>'+person.role+' learning path</h2><p>Based on your own results. Complete a skill with 45/45 to master it.</p>'+btn('Change target role','profile()','link')+roles[person.role].map((i,j)=>'<article><div class="row"><h3>'+tracks[i][1]+'</h3><small>'+(saved[i]?score(saved[i]):'Not started')+'</small></div>'+tracks[i].slice(4).map((q,k)=>'<p class="lesson">'+glyph(saved[i]?.[k]?'check-circle':'circle')+esc(q[3])+'</p>').join('')+btn(saved[i]?'Review skill':'Start practice','quiz('+i+')','outline')+'</article>').join('')}
function report(){let d=latest();return '<div class="row"><h2>Progress report</h2>'+btn('Print report','print()','outline')+'</div><p>'+(preview?'Sample data · illustrative results':esc(person.name)+' · Local practice results')+'</p>'+btn(preview?'Show my results':'View sample','preview=!preview;render()','link')+'<div class="metrics">'+metrics()+'</div><article>'+breakdown(d,true)+'</article><article>'+graph()+'</article><article><h3>Topics to revisit</h3>'+(Object.keys(d).flatMap(i=>d[i].map((v,k)=>v?'':'<p class="lesson">'+tracks[i][1]+' · '+esc(tracks[i][4+k][3])+'</p>')).join('')||'<p>No missed questions recorded.</p>')+'</article>'}
const eventName=a=>a.i===9?'SQL · '+tasks[a.n][0]:a.i===10?'Project viva':tracks[a.i%100][1]+' · '+a.n+'/'+a.total
function historyView(){return '<h2>Activity log</h2><p>Completed sessions saved for your account</p>'+(activity.length?activity.map(a=>btn('<span>'+esc(eventName(a))+'</span><small>'+new Date(a.t).toLocaleString()+'</small>',a.i===9?'problem='+a.n+';go(2)':a.i===10?'viva()':'quiz('+(a.i%100)+')','item')).join(''):'<article><h3>Start your first session</h3>'+btn('Choose an assessment','start()')+'</article>')}

const tasks=[
['Second highest salary','Return the second-highest distinct salary in one column.','SELECT DISTINCT salary FROM employee ORDER BY salary DESC LIMIT 1 OFFSET 1','Intermediate'],
['Department averages','Show each dept and its average salary, ordered by dept A to Z.','SELECT dept,AVG(salary) FROM employee GROUP BY dept ORDER BY dept','Beginner'],
['Above average earners','List name and salary for employees earning more than the company average. Sort by id.','SELECT name,salary FROM employee WHERE salary>(SELECT AVG(salary) FROM employee) ORDER BY id','Intermediate'],
['Top earners by team','Return the name and salary of every employee earning their department maximum, including ties. Order by id.','SELECT name,salary FROM employee e WHERE salary=(SELECT MAX(salary) FROM employee WHERE dept=e.dept) ORDER BY id','Advanced'],
['Team headcount','Show dept and employee count for departments with at least two employees. Order by dept.','SELECT dept,COUNT(*) FROM employee GROUP BY dept HAVING COUNT(*)>=2 ORDER BY dept','Beginner'],
['Rank salaries','Return name and dense salary rank, highest salary first. Sort the final output by id.','SELECT name,DENSE_RANK() OVER(ORDER BY salary DESC) FROM employee ORDER BY id','Advanced']]
let problem=0,runner
const tableHTML=t=>'<div class="tablewrap"><table><thead><tr>'+t.columns.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+t.values.slice(0,50).map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
function editor(){let t=tasks[problem];return '<div class="row"><h2>SQL playground</h2><small>SQLite · Runs locally</small></div><select aria-label="Choose challenge" onchange="problem=+this.value;render()">'+tasks.map((a,i)=>'<option value="'+i+'" '+(problem===i?'selected':'')+'>'+a[0]+' · '+a[3]+'</option>').join('')+'</select><div class="split"><article><h3>'+t[0]+'</h3><p>'+t[1]+'</p><small>Table · employee</small>'+tableHTML({columns:['id','name','dept','salary'],values:[[1,'Asha','IT',70000],[2,'Dev','HR',40000],[3,'Sara','IT',50000],[4,'John','Sales',55000],[5,'Kim','Sales',55000]]})+'<details><summary>Show solution</summary><pre>'+esc(t[2])+'</pre></details></article><article><div class="row"><h3>query.sql</h3>'+btn('Reset',"$('sql').value='SELECT * FROM employee;';$('output').innerHTML=''",'link')+'</div><textarea id="sql" spellcheck="false" aria-label="SQL query" onkeydown="if(event.ctrlKey&&event.key===\'Enter\')executeQuery()">SELECT * FROM employee;</textarea>'+btn(glyph('play')+'Run query','executeQuery()')+'<div id="output" aria-live="polite"><p>Test your query against the sample and a second dataset.</p></div></article></div>'}
function executeQuery(){
let sql=$('sql').value.trim(),out=$('output'),p=problem
if(runner)runner.terminate()
if(!/^select\b/i.test(sql))return out.textContent='Start your query with SELECT.'
out.textContent='Running tests…'
let w=runner=new Worker('sql-worker.js'),timeout=setTimeout(()=>{w.terminate();if(w===runner)out.textContent='Timed out. Try a smaller query.'},8000)
w.onerror=()=>{clearTimeout(timeout);out.textContent='Could not load the SQL engine. Reload the page and retry.'}
w.onmessage=({data:{error,table,ok}})=>{clearTimeout(timeout);w.terminate();if(!out.isConnected)return;if(error)return out.textContent=error
if(ok.every(Boolean)){record(9,p);out=$('output');$('sql').value=sql}
out.innerHTML='<h3>'+ok.filter(Boolean).length+'/2 tests passed</h3>'+ok.map((x,i)=>'<small class="'+(x?'good':'bad')+'">'+(i?'Second dataset':'Sample dataset')+' · '+(x?'Passed':'Check values and ordering')+'</small>').join('')+(table.values.length?tableHTML(table):'<p>No rows</p>')+(ok.every(Boolean)?btn('Next challenge','problem=(problem+1)%tasks.length;render()','outline'):'')}
w.postMessage({sql,solution:tasks[p][2]})}
let chosen=[]
