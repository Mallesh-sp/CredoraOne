const learning=(()=>{
 function editor(){
  return `<section class="runner"><div class="row"><div><small>CODE WORKSPACE &nbsp; / &nbsp; ONECOMPILER</small><h2>Online compiler</h2></div><a class="outline" href="https://onecompiler.com/" target="_blank" rel="noopener noreferrer">Open compiler ↗</a></div>
  <p>Choose a language in the editor, write your program, add input and run it.</p>
  <article class="embeddedCompiler"><iframe title="OneCompiler online code editor" src="https://onecompiler.com/embed/java?theme=dark" referrerpolicy="no-referrer" loading="eager"></iframe></article>
  <p>Code and input are processed by OneCompiler. Use practice code only; never enter secrets or personal information. If the editor is blocked, use Open compiler.</p></section>`;
 }
 function error(e){
  return ({400:'Check the input and its length.',429:'Request limit reached. Wait a minute before retrying.',503:'Gemini is not configured yet. Use the local practice option.',504:'Execution timed out. Try a shorter program.',502:'The provider did not return a usable response. Please retry later.'})[e.message]||'Request interrupted. Check your connection and try again.';
 }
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
 return {editor,status,analyze,interview};
})();
