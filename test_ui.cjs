// Node 22+, npm install --no-save jsdom@26
const {JSDOM,CookieJar}=require('jsdom');
const assert=require('node:assert/strict');
const url='http://127.0.0.1:8080/';
const jar=new CookieJar();
const wait=async (fn)=>{for(let i=0;i<400;i++){if(fn())return;await new Promise(r=>setTimeout(r,80))}throw Error('Timed out: '+fn)};
async function open(){
 const dom=await JSDOM.fromURL(url,{cookieJar:jar,resources:'usable',runScripts:'dangerously',beforeParse(w){
   w.scrollTo=()=>{};
   w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
   w.HTMLDialogElement.prototype.close=function(){this.open=false};
   w.fetch=async(path,options)=>{
     let u=new URL(path,url).href;
     let res=await fetch(u,{...options,signal:AbortSignal.timeout(12000),headers:{...options.headers,Cookie:jar.getCookieStringSync(u)}});
     for(let c of res.headers.getSetCookie())jar.setCookieSync(c,u);
     return res;
   };
 }});
 let w=dom.window;
 await wait(()=>w.document.getElementById('syncState')?.hidden && (w.document.body.classList.contains('locked')||w.document.getElementById('hello')?.textContent));
 return w;
}
(async()=>{
 const w=await open();
 const email=crypto.randomUUID()+'@example.org';
 const password=crypto.randomUUID();
 const fill=(win,id,value)=>{win.document.getElementById(id).value=value};
 w.document.querySelector('#signupTab').click();
 fill(w,'email',email);fill(w,'password',password);fill(w,'displayName','Test learner'+email.slice(0,6));
 w.document.querySelector('#submitAuth').click();
 await wait(()=>!w.document.body.classList.contains('locked'));
 w.profile();
 w.document.querySelector('#visible').checked=true;
 w.document.querySelector('#panel .primary').click();
 await wait(()=>!w.document.querySelector('dialog').open);
 w.go(10);assert.match(w.document.querySelector('#sourceCode').value,/class Main/);
 w.document.querySelector('#runLanguage').value='python';
 w.document.querySelector('#runLanguage').dispatchEvent(new w.Event('change'));
 assert.match(w.document.querySelector('#sourceCode').value,/print/);
 w.resume();await wait(()=>w.document.querySelector('#aiState').textContent||!w.document.querySelector('#geminiButton').disabled);
 w.viva();await wait(()=>w.document.querySelector('#aiState').textContent||!w.document.querySelector('#geminiButton').disabled);
 console.log("PASS Java and Python editor, Gemini availability and practice UI");
 w.go(1); assert.equal(w.document.querySelectorAll(".course").length,24); w.pin(7);
 w.quiz(0);
 assert.equal(w.document.querySelectorAll('.stageRow:disabled').length,2);
 w.document.querySelector('.currentStage').click();
 for(let k=0;k<3;k++){
   for(let n=1;n<=15;n++){
     assert.ok(w.document.querySelector('#panel').textContent.includes('Question '+n+' of 15'));
     if(w.document.querySelector('#code')){fill(w,'code','<'); w.answer()}else w.answer(0);
     if(n!==15)w.ask();
   }
   await wait(()=>w.document.querySelector('#stageResult .stageScore'));
   assert.match(w.document.querySelector('#stageResult').textContent,/15\/15/);
   if(k===0){
    w.document.querySelector('#stageResult .outline').click();
    w.quiz(0);
    assert.equal(w.document.querySelectorAll('.stageRow:disabled').length,1);
    w.document.querySelector('.currentStage').click();
   }else if(k===1)w.document.querySelector('#stageResult .primary').click();
 }
 w.close();
 const fresh=await open();
 fresh.go(1);assert.ok(fresh.document.querySelector("[aria-label='Unsave C']"));
 fresh.passport();
 assert.match(fresh.document.querySelector('#panel').textContent,/Java · 45\/45/);
 await wait(()=>fresh.document.querySelector('#certificates .primary'));
 fresh.document.querySelector('#certificates .primary').click();
 await wait(()=>fresh.document.querySelector('.stamp svg'));
 const link=fresh.document.querySelector('.proofCard input').value;
 const check=await JSDOM.fromURL(url+'verify.html'+new URL(link).hash,{resources:'usable',runScripts:'dangerously',beforeParse(win){
   win.fetch=(path,options)=>fetch(new URL(path,url),{...options,signal:AbortSignal.timeout(15000)});
 }});
 await wait(()=>check.window.document.querySelector('#state.valid'));
 assert.equal(check.window.document.querySelector('#name').textContent,'Test learner'+email.slice(0,6));
 assert.match(check.window.document.querySelector('#scores').textContent,/Java45 \/ 45/);
 const doc=check.window.document,code=doc.querySelector('#serial').textContent;
 assert.equal(code,fresh.document.querySelector('.proofCard code').textContent);
 doc.querySelector('#address').value='CR-SAMPLE-SQL-0033';
 doc.querySelector('#lookup button').click();
 await wait(()=>doc.querySelector('#state.invalid'));
 assert.ok(doc.querySelector('#record').hidden);
 doc.querySelector('#address').value=code.toLowerCase();
 doc.querySelector('#lookup button').click();
 await wait(()=>doc.querySelector('#state.valid'));
 assert.equal(doc.querySelector('#serial').textContent,code);
 check.window.close();
 console.log("PASS issue, QR render, anonymous verification page");
 fresh.go(8);
 assert.match(fresh.document.querySelector('#view').textContent,/Java · 45\/45/);
 fresh.close();
 jar.removeAllCookiesSync();
 const login=await open();
 fill(login,'email',email);fill(login,'password',password);
 login.document.querySelector('#submitAuth').click();
 await wait(()=>!login.document.body.classList.contains('locked'));
 login.passport();
 assert.match(login.document.querySelector('#panel').textContent,/Java · 45\/45/);
 await wait(()=>login.document.querySelector('.stamp svg'));
 login.close();
 jar.removeAllCookiesSync();
 const rec=await open();
 rec.document.querySelector('#signupTab').click();
 fill(rec,'email',crypto.randomUUID()+'@example.org');fill(rec,'password',password);
 fill(rec,'displayName','Test recruiter');fill(rec,'accountType','RECRUITER');
 rec.document.querySelector('#submitAuth').click();
 await wait(()=>rec.document.querySelector('#candidateRows').textContent.includes('Test learner'+email.slice(0,6)));
 assert.ok(rec.document.body.classList.contains('recruiting'));
 const findCard=()=>Array.from(rec.document.querySelectorAll('#candidateRows article')).find(x=>x.textContent.includes(email.slice(0,6)));
 fill(rec,'candidateQuery',email.slice(0,6));
 rec.document.querySelector('#candidateQuery').dispatchEvent(new rec.Event('input'));
 findCard().querySelector('.link').click();
 await wait(()=>findCard()?.textContent.includes('Remove from shortlist'));
 findCard().querySelector('.outline').click();
 fill(rec,'reviewStage','Interview');fill(rec,'reviewNotes','Test <b>review</b>');
 rec.document.querySelector('#panel .primary').click();
 await wait(()=>findCard()?.querySelector('.reviewStage')?.textContent==='Interview');
 rec.document.querySelector('#onlySaved').click();
 findCard().querySelector('.outline').click();
 assert.equal(rec.document.querySelector('#reviewNotes').value,'Test <b>review</b>');
 console.log('PASS recruiter search, save, stage, shortlist and private notes');
 rec.close();
 console.log('PASS frontend Java assessment -> API -> fresh DOM -> passport and activity');
})().catch(e=>{console.error(e);process.exit(1)});
