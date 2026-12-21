const el=id=>document.getElementById(id);
const statusBox=el('state');
el('lookup').onsubmit=e=>{
 e.preventDefault();
 const input=el('address').value.trim().split('#').pop();
 history.replaceState(null,'','/verify.html#'+encodeURIComponent(input));
 check();
};
let version=0;
async function check(){
 const current=++version;
 el('record').hidden=true;el('file').onchange=null;
 el('file').value='';el('match').textContent='';
 statusBox.className='';
 let token;
 try{token=decodeURIComponent(location.hash.slice(1)).trim()}
 catch{statusBox.className='invalid';statusBox.textContent='Invalid verification link';return}
 const signed=token.includes('.');
 el('address').value=signed?location.href:token;
 if(!token){statusBox.textContent='Scan the QR or enter the code printed on your certificate.';return}
 statusBox.textContent='Checking record…';
 try{
  const res=await fetch('/api/verify?'+(signed?'token=':'code=')+encodeURIComponent(token),{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
  if(current!==version)return;
  if([400,404,410].includes(res.status)){
   statusBox.className='invalid';
   statusBox.textContent=res.status===410?'Certificate revoked':'Not verified · No matching certificate. Check the code or link.';
   return;
  }
  if(!res.ok)throw Error();
  const data=await res.json();
  if(current!==version)return;
  el('name').textContent=data.name;
  el('serial').textContent=data.id;
  el('issued').textContent='Issued on '+data.date+' UTC';
  el('scores').replaceChildren(...data.skills.map(skill=>{
   const row=document.createElement('div'),value=document.createElement('strong');
   value.textContent=skill.score+' / '+skill.total;
   row.append(skill.subject,value);return row;
  }));
  el('file').onchange=async e=>{
   const file=e.target.files[0],out=el('match');
   out.textContent='';
   if(!file)return;
   if(!crypto.subtle){out.textContent='Open over HTTPS or localhost for file comparison.';return}
   if(file.size>16777215){out.textContent='File exceeds the maximum issued PDF size.';return}
   try{
    const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
    if(current!==version||file!==el('file').files[0])return;
    const same=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')===data.pdfHash;
    out.className=same?'valid':'invalid';
    out.textContent=same?'Exact match with the issued PDF.':'File differs from the issued PDF.';
   }catch{out.textContent='Could not read this file.'}
  };
  el('record').hidden=false;
  statusBox.className='valid';statusBox.textContent='✓ Verified certificate · Credora';
 }catch{if(current===version)statusBox.textContent='Verification unavailable. Check your connection and reload.'}
}
window.addEventListener('hashchange',check);
window.addEventListener('pageshow',e=>{if(e.persisted)check()});
check();
