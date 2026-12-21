const learning=(()=>{
 const samples={
  java:'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(a + b);\n    }\n}',
  python:'a, b = map(int, input().split())\nprint(a + b)'
 };
 let language='java';
 const drafts={};
 function reset(){drafts[language]={source:samples[language],stdin:'12 13',output:'Run the example to see 25 here.',state:'Ready'};}
 function editor(){
  if(!drafts[language])reset();
  const d=drafts[language];
  return `<section class="runner"><div class="row"><div><small>CODE WORKSPACE &nbsp; / &nbsp; JUDGE0</small><h2>Online compiler</h2></div><button class="outline" onclick="learning.save()">Download code ↓</button></div>
  <p>Write a program, add standard input and run it. Java programs must use class Main.</p>
  <div class="runGrid"><article><div class="row"><select aria-label="Programming language" id="runLanguage" onchange="learning.switchTo(this.value)"><option value="java" ${language==='java'?'selected':''}>Java 17</option><option value="python" ${language==='python'?'selected':''}>Python 3.12</option></select><button class="link" onclick="learning.restore()">Reset example</button></div>
  <label>${language==='java'?'Main.java':'main.py'}<textarea id="sourceCode" spellcheck="false" maxlength="20000" oninput="learning.edit(this,'source')">${esc(d.source)}</textarea></label>
  <small>Ctrl + Enter to run · 3 second CPU limit</small></article>
  <div><article><label>Standard input<textarea maxlength="4000" id="runInput" oninput="learning.edit(this,'stdin')" placeholder="Optional input">${esc(d.stdin)}</textarea></label></article>
  <article><div class="row"><b>Output</b><small id="runState">${esc(d.state)}</small></div><pre id="runOutput" aria-live="polite">${esc(d.output)}</pre></article></div></div>
  <div class="runFooter"><p>Run sends your source and input to Judge0. Use practice code only. Leave out secrets and personal information.</p><button id="runProgram" class="primary" onclick="learning.run()" ${d.busy?'disabled':''}>${d.busy?'Running…':'▶ Run code'}</button></div></section>`
 }
 function error(e){
  return ({400:'Check the input and its length.',429:'Request limit reached. Wait a minute before retrying.',503:'Gemini is not configured yet. Use the local practice option.',504:'Execution timed out. Try a shorter program.',502:'The provider did not return a usable response. Please retry later.'})[e.message]||'Request interrupted. Check your connection and try again.';
 }
 function update(d){
  if(d!==drafts[language]||!$('runState'))return;
  $('runState').textContent=d.state;
  $('runOutput').textContent=d.output;
  $('runProgram').disabled=d.busy;
  $('runProgram').textContent=d.busy?'Running…':'▶ Run code';
 }
 async function run(){
  const d=drafts[language];
  if(!d||d.busy||!$('runProgram')||dlg.open)return;
  if(!d.source.trim()){d.state='Empty';d.output='Enter a program first.';return update(d)}
  d.busy=true;d.state='Running';d.output='Waiting for Judge0…';update(d);
  const data=JSON.stringify({language,source:d.source,stdin:d.stdin});
  try{
   const res=await backend.api('tools/run','POST',data);
   d.state=[res.status===3?'Completed':res.description,res.time?res.time+' s':'',res.memory?res.memory+' KB':''].filter(Boolean).join(' · ');
   d.output=[res.diagnostics,res.stdout,res.stderr].filter(Boolean).join('\n')||'No output.';
  }catch(e){d.state='Unavailable';d.output=error(e)}
  finally{d.busy=false;if(data!==JSON.stringify({language:languageFor(d),source:d.source,stdin:d.stdin}))d.state='Earlier run';update(d)}
 }
 function languageFor(d){return Object.keys(drafts).find(k=>drafts[k]===d)}
 document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.key==='Enter'&&$('runProgram')){e.preventDefault();run()}});
 async function status(){
  const b=$('geminiButton'),label=$('aiState');
  try{
   const config=await backend.api('tools/status');
   if(!b.isConnected)return;
   b.disabled=!config.geminiConfigured;
   label.textContent=b.disabled?'Gemini is not configured. Local practice is available.':'';
  }catch{label.textContent='Could not check Gemini availability.'}
 }
 async function analyze(b){
  const cv=$('cv'),role=$('role').value,text=cv.value.trim(),msg=$('msg');
  if(!text||text.length>12000)return msg.textContent='Add 1–12,000 characters of résumé text.';
  b.disabled=true;msg.textContent='Gemini is reviewing your résumé…';
  try{
   const result=await backend.api('tools/resume','POST',JSON.stringify({role,text}));
   if(!cv.isConnected||!dlg.open)return;
   msg.textContent='';
   $('aiReview').innerHTML='<h3>Gemini feedback · '+esc(role)+'</h3>'+[['strengths','Strengths'],['gaps','Missing evidence'],['edits','Suggested edits']].map(([key,title])=>'<article><b>'+title+'</b><ul>'+result[key].map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul></article>').join('')+'<small>Check suggestions against your real experience before using them.</small>';
   $('aiReview').scrollIntoView({block:'nearest'});
  }catch(e){msg.textContent=error(e)}finally{b.disabled=false}
 }
 async function interview(b){
  const input=$('repo'),msg=$('msg');
  const repo=input.value.trim().replace(/^https?:\/\/github\.com\//i,'').replace(/^github\.com\//i,'').replace(/\/$/,'').replace(/\.git$/i,'');
  if(!/^[a-z0-9_-]+\/[a-z0-9_.-]+$/i.test(repo)||['.','..'].includes(repo.split('/')[1]))return msg.textContent='Use a public GitHub URL or owner/project.';
  b.disabled=true;msg.textContent='Reading GitHub metadata…';
  try{
   const [info,root]=await Promise.all(['','/contents'].map(async path=>{
    const res=await fetch('https://api.github.com/repos/'+repo+path,{credentials:'omit',signal:AbortSignal.timeout(10000)});
    if(!res.ok)throw Error('github');return res.json()
   }));
   if(!input.isConnected||!dlg.open)return;
   const data={repository:repo,language:info.language||'Unspecified',description:(info.description||'').slice(0,800),files:root.slice(0,30).map(x=>x.name.slice(0,255))};
   msg.textContent='Generating three viva questions…';
   const ai=await backend.api('tools/viva','POST',JSON.stringify(data));
   if(input.isConnected&&dlg.open)begin(repo,data.language,data.files,ai);
  }catch(e){msg.textContent=e.message==='github'?'Check the public repository URL or try again later.':error(e)}finally{b.disabled=false}
 }
 return {editor,run,status,analyze,interview,edit(el,k){drafts[language][k]=el.value},
 save(){download(language==='java'?'Main.java':'main.py',drafts[language].source)},
 switchTo(value){language=value;render()},
 restore(){if(!drafts[language].busy&&confirm('Replace the current code and input with the example?')){reset();render()}}};
})();
