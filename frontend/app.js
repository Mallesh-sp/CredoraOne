const $=id=>document.getElementById(id),dlg=document.querySelector('dialog')
const tracks=[["java", "Java", "Intermediate", "#ff782620"], ["python", "Python", "Beginner", "#387aff26"], ["react", "React", "Intermediate", "#37dafe20"], ["mysql", "SQL", "Beginner", "#288aff29"], ["javascript", "JavaScript", "Beginner", "#ffc83019"], ["spring", "Spring Boot", "Intermediate", "#81d95824"], ["docker", "Docker", "Beginner", "#338fff27"], ["c", "C", "Beginner", "#8f68ff1a"], ["cplusplus", "C++", "Intermediate", "#8f68ff1a"], ["csharp", "C#", "Intermediate", "#8f68ff1a"], ["go", "Go", "Intermediate", "#8f68ff1a"], ["rust", "Rust", "Advanced", "#8f68ff1a"], ["php", "PHP", "Beginner", "#8f68ff1a"], ["kotlin", "Kotlin", "Intermediate", "#8f68ff1a"], ["swift", "Swift", "Beginner", "#8f68ff1a"], ["typescript", "TypeScript", "Intermediate", "#8f68ff1a"], ["html5", "HTML", "Beginner", "#8f68ff1a"], ["css3", "CSS", "Beginner", "#8f68ff1a"], ["nodejs", "Node.js", "Intermediate", "#8f68ff1a"], ["git", "Git", "Beginner", "#8f68ff1a"], ["dsa", "Data structures", "Intermediate", "#8f68ff1a"], ["dbms", "DBMS", "Intermediate", "#8f68ff1a"], ["os", "Operating systems", "Intermediate", "#8f68ff1a"], ["network", "Networks", "Beginner", "#8f68ff1a"]]
const levelNames=["Beginner","Intermediate","Advanced"], levelSize=15, subjectSize=45;
tracks.forEach((t,i)=>{t[2]=levelNames[0];t.push(...courseQuestions[i])})
const summaries=['Objects, arrays & concurrency','Sequences, functions & defaults','Hooks, lists & state','Joins, aggregates & subqueries','Arrays & asynchronous code','REST APIs & transactions','Containers & images','Pointers & memory','Containers & ownership','Collections & async','Goroutines & channels','Ownership & borrowing','Strings & comparison','Null safety & bindings','Constants & optionals','Unions & type checks','Forms & accessibility','Selectors & layout','Modules & event loop','Staging & branches','Queues, trees & search','Keys & transactions','Processes & scheduling','DNS, IP & transport']
const groups=[['Programming languages',[0,1,4,7,8,9,10,11,12,13,14,15]],['Web development',[16,17,2,18,5]],['Databases & tools',[3,21,19,6]],['CS fundamentals',[20,22,23]]]
const themeColors=['#ff8555','#609bff','#41cceb','#48b3ff','#ffce52','#8ad669','#599bff','#619eff','#4585fe','#ba77fc','#55dfff','#ff955d','#a89eff','#c279ff','#ff7755','#619eff','#ff7e46','#47bcff','#85da75','#ff784f','#b18aff','#65caff','#4edbc3','#ffae63']

let saved={}
const completedLevels=i=>(saved[i]?.length||0)/levelSize
const currentLevel=i=>levelNames[Math.min(2,completedLevels(i))]

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(label,fn,cl='primary')=>`<button class="${cl}" onclick="${fn}">${label}</button>`
let timer,allOpen=false
function show(title,html){clearTimeout(timer);$('panel').innerHTML='<h2>'+title+'</h2>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclose=()=>clearTimeout(timer)
document.addEventListener('click',e=>{if(e.target.closest('aside button'))document.body.classList.remove('mobile')})
window.onhashchange=()=>{document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===location.hash))}
const img=i=>i>=20?'<span class="symbol" style="color:'+themeColors[i]+'">'+["⌘","DB","OS","IP"][i-20]+'</span>':`<img alt="" src="${tracks[i][0]}.svg" style="${i==3?'filter:brightness(2)':''}">`
function cards(){$('cards').innerHTML=tracks.slice(0,allOpen?7:4).map(([id,name,level,color],i)=>`<button class="card" style="--glow:${color}" onclick="quiz(${i})">${img(i)}<span class="tag ${currentLevel(i)=='Beginner'?'easy':'mid'}">${completedLevels(i)===3?"Completed":currentLevel(i)}</span><b>${name}</b><small>${icon('clock')} 15 min / level &nbsp; · &nbsp; ${saved[i]?score(saved[i])+' correct':'45 questions'}</small></button>`).join('')}
function toggleAll(){allOpen=!allOpen;cards();$('all').textContent=allOpen?'Show fewer':'View all assessments'}
cards()
$('tools').innerHTML=[['file','Résumé check','Find the skills in your résumé and compare them with a target role.','resume'],['mic','Project viva','Practice explaining the decisions behind your GitHub project.','viva'],['pass','Skill passport','Review your answers and share a snapshot of your results.','passport']].map(([k,t,p,f])=>`<button class="card" style="--glow:#7f4aff24" onclick="${f}()">${icon(k)}<b>${t}</b><p>${p}</p></button>`).join('')
function list(ids){return ids.map(i=>btn(img(i)+'<span>'+tracks[i][1]+'</span><small>'+(saved[i]?score(saved[i])+' correct':tracks[i][2])+'</small>','quiz('+i+')','item')).join('')}
function start(){show('Choose an assessment','<p>3 levels per skill · 15 questions each. Try a code fix and see the reasoning behind each answer.</p>'+btn('Match skills from my résumé','resume()','link')+list(tracks.map((_,i)=>i)))}
let track,answers,responses
const correct=(i,j,a)=>{let v=tracks[i][3+j][2].split('|')[0];return (i==3||i==21)?v.toLowerCase()==a.toLowerCase():v===a}
function score(a){return a.filter(Boolean).length+'/'+a.length}
function quiz(i){
 const done=completedLevels(i)
 show(img(i)+' '+tracks[i][1],`<p>15 questions per level. Finish all 3 to unlock your certificate.</p>
 <div class="levelPath">${levelNames.map((name,k)=>{
  const finished=k<done,locked=k>done
  return `<button class="stageRow ${finished?'finished':locked?'lockedStage':'currentStage'}" ${locked?'disabled':''} onclick="beginLevel(${i},${k})">
  <span>${finished?'✓':'0'+(k+1)}</span><strong>${name}<small>${finished?score(saved[i].slice(k*15,k*15+15))+' correct':locked?'Finish '+levelNames[k-1]+' first':'15 questions'}</small></strong>
  <b>${finished?'Retake':locked?'Locked':'Start →'}</b></button>`
 }).join('')}</div>`+(done===3?btn('View skill passport','passport()'):'')+btn('Back to assessments','go(1)','link'))
}
let stageIndex=0
function beginLevel(i,k){
 if(k>completedLevels(i)||!levelNames[k])return
 track=i; stageIndex=k; answers=[];responses=[];ask()
}
function ask(){let j=answers.length,[q,c,a]=tracks[track][4+stageIndex*levelSize+j],opts=a.split('|')
show(tracks[track][1]+ ' · '+levelNames[stageIndex],`<small>Level ${stageIndex+1} of 3 &nbsp; · &nbsp; Question ${j+1} of ${levelSize}</small><div class="bar"><div style="width:${(j+1)*100/levelSize}%"></div></div><b>${esc(q)}</b>${c?'<pre>'+esc(c)+'</pre>':''}`+(opts.length>1?opts.map((v,i)=>[v,i,Math.random()]).sort((a,b)=>a[2]-b[2]).map(([v,i])=>btn(esc(v),'answer('+i+')','item')).join(''):'<form onsubmit="event.preventDefault();answer()"><input aria-label="Missing code" id="code" required maxlength="60" placeholder="Type the missing code" autocomplete="off"><div class="buttons"><button class="primary">Check answer</button></div></form>'))}
function answer(n){
 const j=answers.length,pos=stageIndex*levelSize+j
 if(j>=levelSize)return
 const [, ,a,why]=tracks[track][4+pos],v=n===undefined?$('code').value.trim():a.split('|')[n]
 if(!v){$('code').value='';$('code').reportValidity();return}
 const ok=correct(track,pos+1,v)
 answers.push(ok);responses.push(v)
 const feedback=`<p>Your answer &nbsp; ${esc(v)}</p><pre>${esc(a.split('|')[0])}</pre><p>${esc(why)}</p>`
 if(answers.length<levelSize)return show(ok?'<span class="good">Correct</span>':'<span class="bad">Review this answer</span>',feedback+btn('Next question','ask()'))
 const body=JSON.stringify({kind:'assessment',topic:track,title:levelNames[stageIndex],attemptId:crypto.randomUUID(),responses})
 show(levelNames[stageIndex]+' complete',feedback+'<div id="stageResult" aria-live="polite"></div>')
 const box=$('stageResult'),i=track,k=stageIndex
 async function saveLevel(){
  box.textContent='Saving your level…'
  try{
   const r=await backend.api('results','POST',body)
   saved[i]=r.answers
   activity.unshift({i:100+i,n:r.score,total:r.total,t:r.completedAt})
   preview=false;cards();render()
   const next=k+1
   box.innerHTML=`<div class="stageScore"><strong>${score(r.answers.slice(k*15,k*15+15))}</strong><span>${levelNames[k]} · Saved<br>${r.total/15} of 3 levels complete</span></div>`+
   (next<3?btn('Next level · '+levelNames[next],`beginLevel(${i},${next})`):btn('View skill passport','passport()'))+
   btn('Back to assessments','go(1)','outline')+btn('Review levels',`quiz(${i})`,'link')
  }catch(e){
   box.textContent=e.message==='409'?'Progress changed. Reload to sync your levels.':'Could not confirm the save. Keep this window open. '
   const retry=document.createElement('button');retry.className='primary';retry.textContent='Retry save';retry.onclick=saveLevel;box.append(retry)
  }
 }
 saveLevel()
}
const roles={'Java backend':[0,3,5,6],'Frontend':[4,2],'Full stack':[4,2,0,3,5],'Data analyst':[1,3]}
function resume(){show('Résumé skill check',`<p>Compare skills locally or request detailed feedback from Gemini.</p><label>Target role<select id="role">${Object.keys(roles).map(r=>'<option>'+r+'</option>').join('')}</select></label><label>Upload a text-based PDF or TXT<input type="file" accept=".pdf,.txt" onchange="readFile(this)"></label><label>Or paste your résumé<textarea id="cv" placeholder="Skills, projects, work experience…"></textarea></label><small id="msg" role="status"></small><p>Review the extracted text first. Remove contact details and sensitive information. AI analysis sends this text and your target role to Google Gemini.</p><button id="geminiButton" class="primary" disabled onclick="learning.analyze(this)">Analyze with Gemini</button><small id="aiState"></small><div id="aiReview"></div>`+btn('Compare skills locally','compare()','outline')+btn('Use sample résumé',"$('cv').value='Java, SQL, Git, Spring Boot, HTML, CSS, JavaScript';compare()",'link'));learning.status()}
async function readFile(el){let f=el.files[0],msg=$('msg'),cv=$('cv');if(!f)return;msg.textContent='Reading file…';try{if(f.size>6000000)throw Error();if(/pdf$/i.test(f.name)){if(!window.pdfjsLib)await new Promise((resolve,reject)=>{let s=document.createElement('script');s.src='pdf.js';s.onload=resolve;s.onerror=reject;document.head.append(s)});pdfjsLib.GlobalWorkerOptions.workerSrc='pdf.worker.js';const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise;let t='';for(let i=1;i<=Math.min(10,doc.numPages);i++)t+=' '+(await(await doc.getPage(i)).getTextContent()).items.map(x=>x.str).join(' ');cv.value=t.trim()}else cv.value=await f.text();msg.textContent=cv.value?'Review the extracted text before comparing.':'No text found. Paste your résumé below.'}catch{msg.textContent='Could not read this file. Paste your résumé instead.'}}
function compare(){let t=$('cv').value.trim();if(!t)return $('msg').textContent='Add your résumé first.';let role=$('role').value,ids=roles[role],matches=ids.filter(i=>[/\bjava\b/i,/\bpython\b/i,/\breact(js)?\b/i,/\b(mysql|sql|postgresql)\b/i,/\b(javascript|js)\b/i,/\bspring\b/i,/\bdocker\b/i][i].test(t)),missing=ids.filter(i=>!matches.includes(i));show(role+' · '+matches.length+'/'+ids.length+' skills found','<p>Keyword coverage only. Take a quick assessment to check your knowledge.</p>'+(matches.length?'<b>Found in your résumé</b>'+list(matches):'')+(missing.length?'<b>Topics to explore</b>'+list(missing):'')+btn('Check another résumé','resume()','link'))}

let project,round,notes
function viva(){show('Project viva','<p>Practice a project interview using public GitHub metadata. Choose templates or send the repository name, description, language and root file names to Gemini for three tailored questions. Your answers stay in this session.</p><label>Public GitHub repository<input id="repo" placeholder="github.com/owner/project"></label><small id="msg" role="status"></small><button id="geminiButton" class="primary" disabled onclick="learning.interview(this)">Generate with Gemini</button><small id="aiState"></small>'+btn('Practice with templates','loadRepo()','outline')+btn('Try sample booking API', "begin('CareQueue','Java',['pom.xml','src','README.md'])",'outline'));learning.status()}
async function loadRepo(){let el=$('repo'),msg=$('msg'),path=el.value.trim().replace(/^https?:\/\//,'').replace(/^github.com\//,'').replace(/\/$/,'').replace(/\.git$/,'');if(!/^[a-z0-9_-]+\/[a-z0-9_.-]+$/i.test(path))return msg.textContent='Enter a public repository as owner/project.';msg.textContent='Reading public repository…'
try{let [info,files]=await Promise.all(['','/contents'].map(async x=>{let r=await fetch('https://api.github.com/repos/'+path+x,{signal:AbortSignal.timeout(7500)});if(!r.ok)throw Error();return r.json()}));if(el.isConnected&&dlg.open)begin(path,info.language||'your stack',files.map(f=>f.name))}catch{msg.textContent='GitHub is unavailable or the repository is private. Check the URL or try the sample.'}}
function begin(name,language,files,ai=null){project={name,language,files,ai};round=0;notes=[];question()}
function question(){let {name,language,files}=project,focus=files.find(f=>['pom.xml','Dockerfile','package.json','requirements.txt','src'].includes(f))||files[0]||'the root folder'
let q=project.ai?.questions[round]||['Why did you choose '+language+' for '+name+'? Describe one trade-off.', 'What role does '+focus+' play in '+name+'? Walk through a change that would affect it.',notes[1]?.length>120?'How would you test the change you described? Give a failure case and expected result.':'Describe a failure in '+name+' and explain how you would reproduce it.'][round]
show((project.ai?'Gemini viva · ':'Project viva · ')+(round+1)+'/3','<small>'+esc(name)+' · '+esc(language)+'</small><p>Root entries · '+esc(files.slice(0,5).join(', '))+'</p><b>'+esc(q)+'</b><textarea id="response" placeholder="Explain your decision and give an example…" aria-label="Your response"></textarea><small id="msg"></small>'+btn('Review response','review()'))}
function review(){let v=$('response').value.trim();if(!v)return $('msg').textContent='Enter your answer to continue.';notes.push(v);show('Self-review','<p>'+esc(v)+'</p><b>Check your explanation</b><p>'+(project.ai?esc(project.ai.hints[round]):['Did you name an alternative, explain one constraint, and give a specific example from your project?','Did you identify a dependency, explain the change, and describe its impact on another component?','Did you provide a reproducible input, an expected result, and a way to catch a regression?'][round])+'</p>'+btn(round<2?'Next question':'Review interview','advance()'))}
function advance(){if(++round<3)return question();record(10,0);show('Interview notes',notes.map((v,i)=>'<details open><summary>'+['Technology choice','Project structure','Testing'][i]+'</summary><p>'+esc(v)+'</p></details>').join('')+btn('Save notes',"download('viva.txt',project.name+'\\n\\n'+notes.join('\\n\\n'))")+btn('Try another project','viva()','link'))}
function download(name,data){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function passport(){
 const data=saved,ids=Object.keys(data);
 show('Skill passport','<div id="certificates" aria-live="polite"></div><h3>Practice history</h3>'+(ids.map(i=>'<details><summary>'+tracks[i][1]+' · '+score(data[i])+'</summary>'+data[i].map((ok,j)=>'<br><b class="'+(ok?'good':'bad')+'">'+(ok?'Passed':'Practice')+'</b> '+esc(tracks[i][4+j][0])+'<p>'+esc(tracks[i][4+j][3])+'</p>').join('')+'</details>').join('')||'<p>No assessments yet.</p>')+btn('Start assessment','start()','outline'));
 credentials()
}
async function credentials(action='GET',id=''){
 const box=$('certificates')
 if(!box)return
 if(backend.busy()){box.innerHTML='<p>Wait for your results to finish saving.</p>'+btn('Refresh','credentials()');return}
 if(action==='DELETE'&&!confirm('Permanently revoke this certificate and disable its verification link?'))return
 box.textContent=action==='POST'?'Preparing your PDF…':'Loading certificates…'
 try{
   if(action!=='GET')await backend.api('passports'+(id?'/'+id:''),action)
   const rows=await backend.api('passports')
   box.innerHTML='<p>Anyone with your verification code, link or QR can see your name and latest server-graded scores at issue time. Each eligible subject requires all 3 levels (45 answers). Older short attempts do not qualify. Revoke access here anytime.</p>'+(Object.values(saved).some(v=>v.length===subjectSize)?btn('Issue certificate',"credentials('POST')"):'<p>Complete all three levels in one subject to unlock your certificate.</p>')+
     rows.map(({passport:p,url,revoked},i)=>{
       const title=esc(p.date)+' · '+p.skills.length+' skills'
       if(revoked)return '<p>'+title+' · Revoked<br><small>'+esc(p.id)+'</small></p>'
       const qr=qrcode(0,'M');qr.addData(url);qr.make()
       return `<details class="proofCard" ${i===0?'open':''}><summary>${title} · View certificate</summary>
        <b>${esc(p.name)}</b><p>${p.skills.map(s=>esc(s.subject)+' '+s.score+'/'+s.total).join(' · ')}</p>
        <small>Verification code</small><br><code>${esc(p.id)}</code><div class="stamp">${qr.createSvgTag(4,16)}</div>
        ${['localhost','127.0.0.1'].includes(new URL(url).hostname)?'<p>Local demo. Open the link on this computer. Phone scans need a hosted URL.</p>':''}
        <input aria-label="Verification link" readonly value="${esc(url)}">
        <div class="proofActions"><a class="proofBtn" download href="/api/passports/${p.id}/certificate.pdf">Download PDF</a>
        <a target="_blank" rel="noopener" href="${esc(url)}">Verify ↗</a>
        ${btn('Copy code','copyCode(this)','outline')}${btn('Copy link' ,'copyLink(this)','outline')}${btn('Revoke',"credentials('DELETE','"+p.id+"')",'link')}</div></details>`
     }).join('')
 }catch(e){
   box.innerHTML='<p>'+(e.message==='422'?'Complete all three levels of a subject before issuing. Check that your profile name uses letters supported by the PDF font.':'Could not update certificates. Check the connection and reload.')+'</p>'+btn('Refresh','credentials()','outline')
 }
}
async function copyCode(b){
 const code=b.closest('details').querySelector('code')
 try{await navigator.clipboard.writeText(code.textContent);b.textContent='Code copied'}
 catch{const range=document.createRange();range.selectNodeContents(code);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);b.textContent='Copy selected code'}
}
async function copyLink(b){
 const input=b.closest('details').querySelector('input')
 input.select()
 try{await navigator.clipboard.writeText(input.value);b.textContent='Copied'}
 catch{b.textContent='Copy the selected link'}
}
function demo(n=0){let scenes=[['Find your skills','Java · SQL · Spring Boot','A résumé check matches your skills with a target role.'],['Fix a bug','i <= arr.length','An array starts at zero. Change <= to < to avoid reading past the end.'],['Explain a project','Why did you choose Java?','Practice answering questions about the structure of your public repository.'],['Share the results','Java 42/45 · SQL 40/45','Recruiters can verify a signed passport and review each topic.']];let [t,c,p]=scenes[n];show('Product tour · '+(n+1)+'/4','<div class="demo">'+(n===2?'<img alt="" style="filter:brightness(0) invert(1)" src="github.svg">':img(n===3?3:0))+'<b>'+esc(c)+'</b></div><div class="bar playing"><div></div></div><h3>'+t+'</h3><p>'+esc(p)+'</p><div class="buttons">'+(n?btn('Back','demo('+(n-1)+')','outline'):'')+(n<3?btn('Next','demo('+(n+1)+')')+btn('Pause','pauseDemo(this,'+n+')','link'):btn('Try assessment','start()')+btn('Replay','demo()','link'))+'</div>');if(n<3)timer=setTimeout(()=>demo(n+1),6000)}
function pauseDemo(b,n){clearTimeout(timer);let el=document.querySelector('.playing div');if(b.textContent==='Pause'){el.style.animationPlayState='paused';b.textContent='Resume'}else{el.style.animationPlayState='running';b.textContent='Pause';timer=setTimeout(()=>demo(n+1),6000*(1-el.offsetWidth**-1*el.getBoundingClientRect().width))}}
function privacy(){show('About Credora','<p>Interactive prototype by Mallesh SP. Assessments use fixed questions and server scoring for new subject tests. Viva practice uses templates or optional Gemini questions and self-review. Identity is not verified.</p><p>Local comparisons stay in your browser. AI buttons send the selected résumé text or public GitHub metadata to Google Gemini via Credora. The embedded compiler sends code and input to OneCompiler. Public repository lookups contact GitHub. MySQL stores your profile, assessment history, bookmarks and certificates. A sign-in cookie identifies your account for two hours. You can control recruiter visibility in your profile. Anyone with a verification code or signed link can view the issued name and scores until revoked.</p>'+btn('Clear results','clearResults()','outline'))}
function clearResults(){show('Clear assessment history?','<p>This permanently clears all your assessment, SQL, viva and mock history from MySQL. This also revokes all certificates. Archived snapshots and PDFs stay on the server.</p>'+btn('Clear results','backend.clear();saved={};activity=[];mockHistory=[];preview=false;cards();render();dlg.close()')+btn('Cancel','dlg.close()','outline'))}
