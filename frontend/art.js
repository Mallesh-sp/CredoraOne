const icons={spark:'M10 4Q10 13 2 14Q10 15 10 23Q11 15 19 14Q11 13 10 4 M19 1v7M15.5 4.5h7',play:'M8 5L19 12L8 19Z',code:'m6 7-5 5 5 5M18 7l5 5-5 5M14 4l-4 16',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',bars:'M4 20v-4M11 20V10M18 20V4',file:'M5 2h9l5 5v15H5ZM9 11h6M9 16h6',mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4',pass:'M2 5h20v14H2ZM14 10h4M14 14h3M6 15q2-4 5 0M10 10a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0'}
const icon=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="${k=='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`
document.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.dataset.i))
const art=document.getElementById('art')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const face="M-159 -10L-23 -84Q0 -96 23 -84L159 -10Q178 0 159 10L23 84Q0 96 -23 84L-159 10Q-178 0 -159 -10Z"
const plate=(y,top)=>`<g transform="translate(330 ${y})"><path d="${face}" transform="translate(0 28)" stroke="#812aff" stroke-width="13" filter="url(#blur)"/>
<path d="M-168.5 0V25Q-168 31-159 35L-23 109Q0 121 23 109L159 35Q168 31 168.5 25V0Z" fill="url(#edge)" stroke="#b080ff"/>
${[4,21,24].map(d=>`<path d="M-168 0Q-168 5-159 10L-23 84Q0 96 23 84L159 10Q168 5 168 0" transform="translate(0 ${d})" fill="none" stroke="${d==21?'#eabfff':'#925aff'}" opacity=".8"/>`).join('')}
<path d="${face}" fill="url(#${top?'lid':'base'})" stroke="#e1cfff" stroke-width="2"/>
<path d="${face}" transform="scale(.94)" fill="none" stroke="#eee3ff" opacity=".5"/>
${top?`<g transform="matrix(1 .48 -.94 .55 0 0)" fill="none" stroke="white" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0px 5px 3px #6226da)"><path d="M-31 -29L-63 0L-31 29M31 -29L63 0L31 29M12 -42L-12 42"/></g>`:`<path d="${face}" transform="scale(.8)" fill="#a567ff" filter="url(#blur)"/>`}
${repeat(4,i=>`<circle cx="${107+i*10}" cy="${44-i*5.4}" r="2" fill="#f4dbff"/>`)}</g>`
art.innerHTML=`<svg viewBox="0 0 660 550" width="100%" style="overflow:visible"><defs>
<filter id="blur" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="10"/></filter>
<linearGradient id="edge">${['402192','9151ff','4013ac','af68ff','4514aa','210967','9854ff'].map((x,i)=>`<stop stop-color="#${x}" offset="${[0,.04,.39,.5,.57,.94,1][i]}"/>`).join('')}</linearGradient>
<linearGradient id="lid" x2="0.85" y2="1"><stop stop-color="#e5cdff"/><stop offset=".29" stop-color="#a46bff"/><stop offset=".68" stop-color="#5921ee"/><stop offset="1" stop-color="#ad82ff"/></linearGradient><linearGradient id="base" x2="1" y2=".7"><stop stop-color="#7742ff"/><stop offset=".52" stop-color="#260971"/><stop offset="1" stop-color="#995cff"/></linearGradient>
<pattern id="mesh" width="84" height="46" patternUnits="userSpaceOnUse"><path d="M0 0L84 46M84 0L0 46" stroke="#9262ff" opacity=".18"/></pattern><radialGradient id="fade"><stop offset=".4" stop-color="white"/><stop offset="1"/></radialGradient><mask id="m"><ellipse cx="330" cy="340" rx="440" ry="240" fill="url(#fade)"/></mask></defs>
<rect x="-120" width="920" height="600" mask="url(#m)" fill="url(#mesh)"/>
${repeat(84,i=>`<circle class="star" style="animation-delay:-${i*.37}s" cx="${(i*113.23)%630}" cy="${45+i*i*53%454}" r="${i%5==0?1.8:.8}" fill="#ba98ff"/>`)}
${[1,-1].map(n=>`<g transform="translate(330 325) scale(${n} 1)" fill="none" stroke="#9265ff">
${repeat(6,i=>`<path opacity=".6" d="M70 ${i*17-51}l145 79h${i*15}l80 44"/><circle cx="${215+i*15}" cy="${i*17+28}" r="2" fill="#ce9bff"/>`)}
<path class="pulse" d="M70 -17l145 79h30l80 44" stroke="#f4c6ff" stroke-width="2"/>
<path d="M0 132l-235-129Q-260 -11 -235 -24L0 -151" opacity=".7"/>
<path d="M-120 -55L-219 -109V-177M110 -50L230 15V61" stroke-dasharray="5 6"/></g>`).join('')}
${plate(319,false)}<g class="float">${plate(257,false)}</g><g class="lift">${plate(183,true)}</g>
${[['github',98,134,-10],['react',543,106,10],['java',84,350,-9],['mysql',552,319,10]].map(([k,x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><g class="float" style="animation-delay:-${i*1.35}s"><rect x="-39" y="-39" width="78" height="78" rx="19" fill="#110e29" stroke="#6743b7" stroke-width="2"/><rect x="-39" y="-43" width="78" height="78" rx="19" fill="#1d1939" stroke="#8875ba"/><image href="${k}.svg" x="-24" y="-28" width="48" height="48" style="filter:${i==0?'brightness(0) invert(1)':i==3?'brightness(2.3)':'none'}"/></g></g>`).join('')}</svg>`

