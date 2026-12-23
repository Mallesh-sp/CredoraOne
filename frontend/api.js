const backend = (() => {
    const pending = [];
    let csrf,account,registering=false,students=[],onlySaved=false;
    const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('credora-account'):null;
    if(channel)channel.onmessage=()=>location.reload();
    let running = false;
    let ready = false;
    const status = document.getElementById('syncState');
    new MutationObserver(()=>{if(dlg.isConnected)(dlg.open ? dlg : dlg.ownerDocument.body).append(status)}).observe(dlg,{attributes:true,attributeFilter:['open']});
    function display(text, retry = false) {
        status.hidden = false;
        status.querySelector('span').textContent = text;
        status.querySelector('button').hidden = !retry;
        status.classList.toggle('failed',retry);
    }
    async function api(path, method='GET', data) {
        const response = await fetch('/api/'+path,{
            method, credentials:'same-origin', cache:'no-store',
            headers:{'X-Credora':'1','Content-Type':'application/json',...(csrf?{[csrf.header]:csrf.token}:{}),...(account?{'X-Account':String(account.id)}:{})},
            body:data, signal:AbortSignal.timeout(path.startsWith("tools/")?40000:15000)
        });
        if(response.status===401 && ready){location.reload();}
        if(!response.ok) throw new Error(String(response.status));
        return response.json();
    }
    async function flush() {
        if(running || !ready) return;
        running = true;
        try {
            while(pending.length) {
                const {path,method,data} = pending[0];
                display('Saving changes…');
                await api(path,method,data);
                pending.shift();
            }
            status.hidden = true;
        } catch(e) {
            display(e.message==='401'?'Session expired. Reload to reconnect. Unsaved changes will be lost.':
                'Changes are unsaved. Keep this page open and retry.',true);
        } finally {running=false}
    }
    function enqueue(path,method,body) {
        pending.push({path,method,data:JSON.stringify(body)});
        flush();
    }
    function result(kind,topic,answers,title) {
        enqueue('results','POST',{attemptId:crypto.randomUUID(),kind,topic,...(kind==='assessment'?{responses:answers}:{answers}),title});
    }
    function profile() {
        enqueue('profile','PUT',{...person,company:account.company,discoverable:account.discoverable,bookmarks:marks,shortlist:chosen});
    }
    function hydrate(user,rows) {
        person={name:user.name,role:user.role};
        marks=user.bookmarks;
        chosen=user.shortlist;
        activity=[];saved={};mockHistory=[];
        for(const r of rows) {
            if(r.kind==='mock'){
                mockHistory.push({name:r.title,score:r.score,len:r.total,date:r.completedAt});
                continue;
            }
            if(r.kind==='assessment' && [15,30,45].includes(r.total)) saved[r.topic] ??= r.answers;
            activity.push({i:r.kind==='assessment'?100+r.topic:r.kind==='sql'?9:10,
                total:r.total,n:r.kind==='sql'?r.topic:r.score,t:r.completedAt});
        }
        preview=false;
    }
    function mode(isRegister) {
        registering=isRegister;
        $('signupFields').hidden=!isRegister;
        $('displayName').required=isRegister;
        $('signinTab').classList.toggle('selected',!isRegister);
        $('signupTab').classList.toggle('selected',isRegister);
        $('authTitle').textContent=isRegister?'Create your account':'Welcome back';
        $('submitAuth').textContent=isRegister?'Create account':'Sign in';
        $('password').autocomplete=isRegister?'new-password':'current-password';
        $('authError').textContent='';
        $('passHint').hidden=!isRegister;
        $('companyField').hidden=$('accountType').value!=='RECRUITER';
    }
    $('accountType').onchange=()=>mode(true);
    $('accessForm').onsubmit=async e=>{
        e.preventDefault();
        const data={email:$('email').value.trim(),password:$('password').value};
        if(registering)Object.assign(data,{name:$('displayName').value.trim(),role:$('accountType').value,company:$('company').value.trim()});
        $('submitAuth').disabled=true;
        $('authError').textContent='';
        try {
            csrf=await api('auth/csrf');
            await api(registering?'auth/register':'auth/login','POST',JSON.stringify(data));
            $('accessForm').reset();
            channel?.postMessage('changed');
            await connect();
        }catch(err){
            $('authError').textContent=({'409':'Email already registered. Sign in to continue.','401':'Incorrect email or password.','400':'Check your name, email and password length.','403':'Session changed. Please try again.'})[err.message]||'Cannot connect. Check the server and try again.';
        }finally{$('submitAuth').disabled=false}
    };
    function edit(){
        const student=account.accountRole==='STUDENT';
        show('My profile','<p>'+esc(account.email)+' · '+account.accountRole+'</p><label>Display name<input id="who" maxlength="35" value="'+esc(person.name)+'"></label>'+
        (student?'<label>Career goal<select id="goal">'+Object.keys(roles).map(r=>'<option '+(person.role===r?'selected':'')+'>'+r+'</option>').join('')+'</select></label><label class="consent"><input id="visible" type="checkbox" '+(account.discoverable?'checked':'')+'>Share my name, career goal and latest subject scores with all registered recruiters. Anyone can register as a recruiter.</label>':
        '<label>Company<input id="org" maxlength="100" value="'+esc(account.company)+'"></label>')+'<p id="profileMsg" role="alert"></p>'+btn('Save profile','backend.saveProfile(this)')+btn('Sign out on all devices','backend.logout()','link'));
    }
    async function saveProfile(button){
        if(pending.length)return $('profileMsg').textContent='Wait for pending changes to save first.';
        const data={name:$('who').value.trim(),role:$('goal')?.value||person.role,company:$('org')?.value.trim()||'',discoverable:!!$('visible')?.checked,bookmarks:marks,shortlist:chosen};
        if(!data.name)return $('profileMsg').textContent='Enter your name.';
        button.disabled=true;
        try{
            account=await api('profile','PUT',JSON.stringify(data));
            person={name:account.name,role:account.role};
            dlg.close();
            if(account.accountRole==='STUDENT')render();else recruiterHeading();
        }catch{button.disabled=false;$('profileMsg').textContent='Profile could not be saved. Retry.'}
    }
    function recruiterHeading(){
        $('recruiterName').textContent=account.name+(account.company?' · '+account.company:'');
    }
    let revision=0;
    async function loadPeople(){
        const current=++revision;
        $('candidateRows').textContent='Loading candidates…';
        $('matches').textContent=$('talentStats').textContent='';
        students=[];
        try{
            const records=await api('recruiter/candidates');
            if(current!==revision)return;
            const grouped=new Map();
            for(const row of records){
                const candidate=grouped.get(row.id)||{...row,shortlisted:!!Number(row.shortlisted),skills:[]};
                if(row.title)candidate.skills.push({title:row.title,score:row.score,total:row.total,graded:!!Number(row.graded)});
                grouped.set(row.id,candidate);
            }
            students=Array.from(grouped.values());
            list();
        }catch{if(current===revision)$('candidateRows').textContent='Unable to load candidates. Select Refresh to retry.'}
    }
    $('skillFilter').innerHTML+=tracks.map(t=>'<option>'+esc(t[1])+'</option>').join('');
    function resetSearch(){
        for(const key of ['candidateQuery','skillFilter','stageFilter'])$(key).value='';
        onlySaved=false;list();
    }
    function list(){
        const query=$('candidateQuery').value.toLowerCase().trim(),skill=$('skillFilter').value,stage=$('stageFilter').value;
        const saved=students.filter(s=>s.shortlisted);
        $('talentStats').innerHTML=[['Opted in',students.length],['Shortlisted',saved.length],['In review',saved.filter(s=>s.stage==='Reviewing').length],['Interview',saved.filter(s=>s.stage==='Interview').length]]
          .map(([label,n])=>'<div><small>'+label+'</small><strong>'+n+'</strong></div>').join('');
        $('onlySaved').textContent=onlySaved?'Show all students':'Shortlist';
        $('onlySaved').setAttribute('aria-pressed',String(onlySaved));
        const found=students.filter(s=>(!onlySaved||s.shortlisted)&&(!stage||(s.shortlisted&&stage===s.stage))&&
          (!skill||s.skills.some(t=>t.title===skill))&&[s.name,s.goal,...s.skills.map(t=>t.title)].join(' ').toLowerCase().includes(query));
        $('matches').textContent=found.length+' of '+students.length+' students';
        $('candidateRows').innerHTML=found.map(s=>{
            const id=Number(s.id);
            const subject=skill?s.skills.find(t=>t.title===skill):null;
            return '<article><div class="talentLine"><div class="monogram">'+esc(Array.from(s.name)[0])+'</div><div class="talentName"><h3>'+esc(s.name)+'</h3><p>'+esc(s.goal)+'</p></div>'+
              (s.shortlisted?'<span class="reviewStage">'+esc(s.stage)+'</span>':'')+'</div><div class="skillChips">'+
              (subject?[subject]:s.skills.slice(0,4)).map(t=>'<span>'+esc(t.title)+' · '+t.score+'/'+t.total+(t.graded?'':t.total===15||t.total===30?' (in progress)':' (legacy)')+'</span>').join('')+
              (!skill&&s.skills.length>4?'<span>+'+(s.skills.length-4)+' more</span>':'')+(!s.skills.length?'No assessments yet':'')+'</div>'+
              '<div class="row">'+btn('View profile','backend.inspect('+id+')','outline')+
              btn(s.shortlisted?'Remove from shortlist':'Save candidate','backend.choose('+id+',this)','link')+'</div></article>';
        }).join('')||'<article class="emptyList"><h3>'+(students.length?'No matching students':'No shared profiles yet')+'</h3><p>'+
          (students.length?'Try another subject or clear your filters.':'Students appear when they enable sharing in My profile. Choose Refresh to check again.')+'</p></article>';
    }
    function inspect(id){
        const s=students.find(x=>x.id===id);
        if(!s)return;
        const breakdown=s.skills.map(t=>'<div class="skillResult"><div class="row"><b>'+esc(t.title)+'</b><span>'+t.score+' / '+t.total+'</span></div><div class="bar"><div style="width:'+Math.round(t.score*100/t.total)+'%"></div></div><small>'+(t.graded?'All 3 levels complete':t.total===15||t.total===30?(t.total/15)+' of 3 levels complete':'Legacy practice')+'</small></div>').join('');
        show(esc(s.name),'<p>'+esc(s.goal)+' · Latest practice scores</p>'+(breakdown||'<p>No results yet.</p>')+
          (s.shortlisted?'<h3>Private review</h3><label>Stage<select id="reviewStage">'+['Saved','Reviewing','Interview'].map(v=>'<option '+(v===s.stage?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
          '<label>Interview notes<textarea id="reviewNotes" rows="4" maxlength="1000" placeholder="Topics to discuss with this student">'+esc(s.notes)+'</textarea></label><p>Only you can see this review. Stage changes do not contact the student.</p><p id="reviewMsg" role="alert"></p>'+
          btn('Save review','backend.saveReview('+Number(id)+',this)')+btn('Schedule interview','interviews.form('+Number(id)+')','outline'):btn('Save candidate','backend.choose('+Number(id)+',this)')));
    }
    async function saveReview(id,button){
        button.disabled=true;
        const msg=$('reviewMsg');
        try{
            await api('recruiter/shortlist/'+id+'/review','PUT',JSON.stringify({stage:$('reviewStage').value,notes:$('reviewNotes').value}));
            if(button.isConnected)dlg.close();
            await loadPeople();
        }catch(e){
            button.disabled=false;
            if(e.message==='404'){dlg.close();await loadPeople()}
            else msg.textContent='Could not save the review. Please retry.';
        }
    }
    async function choose(id,button){
        const student=students.find(s=>s.id===id);
        if(!student)return;
        if(student.shortlisted&&(student.notes||student.stage!=='Saved')&&!confirm('Remove this student and delete your private review?'))return;
        button.disabled=true;
        try{
            await api('recruiter/shortlist/'+id+'?selected='+!student.shortlisted,'PUT');
            if(button.closest('dialog'))dlg.close();
            await loadPeople();
        }catch{button.disabled=false;button.textContent='Could not save. Refresh list.'}
    }
    async function logout(){
        if(pending.length && !confirm('Some changes are unsaved. Sign out and discard them?'))return;
        try{
            await api('auth/logout','POST');
            pending.length=0;
            channel?.postMessage('changed');
            location.replace(location.pathname+'?signedout='+Date.now());
        }catch{display('Sign out failed. Try again.')}
    }
    async function connect(){
        if(ready)return flush();
        display('Connecting to Credora…');
        try{
            csrf=await api('auth/csrf');
            account=await api('profile');
            const recruiter=account.accountRole==='RECRUITER';
            hydrate(account,recruiter?[]:await api('results'));
            ready=true;status.hidden=true;
            if(recruiter){
                document.body.classList.add('recruiting');
                $('hiring').hidden=false;recruiterHeading();await loadPeople();
            }else{
                document.body.classList.remove('locked');
                document.querySelector('aside').inert=false;
                $('workspace').inert=false;
                cards();render();
                if(location.hash==='#assessments')go(1);
                if(location.hash==='#algorithms')go(9);
                if(location.hash.startsWith('#proof='))show('Unsigned link','<p>Ask the student for a new signed passport link.</p>');
            }
        }catch(e){
            if(e.message==='401'){status.hidden=true;return}
            display('Unable to load your account. Check the server and retry.',true);
        }
    }
    window.addEventListener('beforeunload',event=>{
        if(pending.length){event.preventDefault();event.returnValue=''}
    });
    window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
    $('gateArt').innerHTML=illustration();
    mode(false);
    return {api,busy:()=>pending.length>0,connect,profile,result,clear:()=>enqueue('results','DELETE'),mode,logout,edit,saveProfile,
        list,loadPeople,choose,inspect,saveReview,resetSearch,toggle(){onlySaved=!onlySaved;list()}};
})();
backend.connect();
