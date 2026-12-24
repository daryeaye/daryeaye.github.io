const $=(q,p=document)=>p.querySelector(q), $$=(q,p=document)=>[...p.querySelectorAll(q)]
const app=$('#app'),viewer=$('#viewer'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const icon=(d,attr='')=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${attr}><path d="${d}"/></svg>`
const arrow=icon('M4 12h16m-7-7 7 7-7 7'), back=icon('M20 12H4m7-7-7 7 7 7'),zoom=icon('M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5'),closeX=icon('M6 6l12 12M18 6 6 18')
const brand=`<a class="brand" href="/" aria-label="XY Learning Lab home">${picture('01-0')}<span>XY Learning Lab</span></a>`
const invite=(id,label)=>`<div class="invite"><a href="/tour/launch" class="cta" data-from="${id}">${label}${arrow}</a></div>`
const role=(s)=>s==='student'?'Student view':'Teacher view'
const cross=(s)=>s==='student'?'teacher':'student'
const tourBtn=s=>`<a href="/tour/${s}" class="side ${s}"><strong>${s==='founder'?'Meet the founder':role(s)} ${arrow}</strong></a>`
function home(){
 return `<section class="hero">
 <div class="login"><a href="https://student.xylearninglab.t-pbl.com/">Student sign in ${arrow}</a><a href="https://teacher.xylearninglab.t-pbl.com/">Teacher sign in ${arrow}</a></div>${mathDecor()}
 <div class="hero-center"><div class="bulb">${picture('01-0')}</div><h1>XY Learning Lab</h1><h2>Where math becomes <em>creative</em>, <em>meaningful</em>, and <strong>fun.</strong></h2><p>Built by a New York City math teacher, XY Learning Lab brings practice, games, projects and assessments together for middle school math.</p></div>
 <a class="scroll" href="#choose">Explore the lab${icon('M12 3v17m-7-7 7 7 7-7')}</a></section>
 <section id="choose" class="choose"><h2 tabindex="-1">Which view would you like to explore?</h2><div>${tourBtn('student')}${tourBtn('teacher')}</div></section>`
}
const badges={T17:"AI preview · In development"}
function section(id,j){
 const [name,title,body,button]=stories[id],frames=gallery[id]
 const tabs=frames.length>1?`<div class="frame-buttons" role="group" aria-label="${name} views">${frames.map(([,lbl],i)=>`<button aria-pressed="${i===0}" data-frame="${i}">${lbl}</button>`).join('')}</div>`:''
 return `<section class="feature" id="${id}" data-id="${id}" aria-labelledby="title${id}">
 <div class="feature-title"><span class="eyebrow">${name}</span><h2 id="title${id}">${title}</h2></div>
 <div class="stage" data-owner="${id}"><div class="bar">${tabs}<button data-zoom aria-label="Enlarge ${name}" title="Enlarge">${zoom}</button></div>
 <div class="screen" data-name="${frames[0][0]}">${demo(frames[0][0])}</div>
 <div class="caption" aria-live="polite">${frames[0][2]||''}</div></div>
 <div class="story">${badges[id]?`<strong class="badge">${badges[id]}</strong>`:''}<p>${body}</p>
 ${id==='T16'?`<p class="extra">Geotopia</p><button class="textlink" data-geo>Preview the two mysteries ${arrow}</button>`:''}
 ${invite(id,button)}</div></section>`
}
function tour(s){
 const keys=Object.keys(stories).filter(k=>k[0]===s[0].toUpperCase())
 return `<header>${brand}<nav aria-label="Perspective">${['student','teacher'].map(r=>`<a href="/tour/${r}" ${s===r?'aria-current="page"':''}>${role(r)}</a>`).join('')}</nav>
 <div class="index"><button data-index-open aria-expanded="false" aria-label="Browse features"><span>Features</span>${icon('M4 6H20M4 12H20M4 18H20')}</button><div hidden>${keys.map((k,j)=>`<a href="#${k}">${stories[k][0]}</a>`).join('')}</div></div><div class="progress"></div></header>
 <div class="features">${keys.map(section).join('')}</div>
 <section class="ending"><h2>${s==='student'?'Want to see how a teacher sets this up?':'Want to see how that feels from a student’s desk?'}</h2><div>${tourBtn(cross(s))}${tourBtn("founder")}</div></section>`
}
const returnLink=`<a class="return" href="/" data-return>${back} Back to XY Learning Lab</a>`
const simpleHeader=`<div class="simple">${brand}${returnLink}</div>`
function bio(){
 return `${simpleHeader}<article class="bio" data-id="F01"><aside><img src="/tour/assets/portrait.webp" alt="Xinlin Dwyane Ye" width="771" height="1180"></aside><div><span class="eyebrow">Meet the founder</span><h1>${founder[0]}</h1>${founder.slice(1).map(x=>`<p>${x}</p>`).join('')}${invite('F01','See launch plans')}</div></article>`
}
function launch(){
 return `${simpleHeader}<section class="letter">
 <h1>XY Learning Lab launches in <em>Fall 2027.</em></h1>
 <p>Want to try XY Learning Lab with your class? Leave your email and I’ll let you know when you can get started.</p>
 <form id="launch-signup" method="post" novalidate>
 <label for="launch-email">Email address</label>
 <div><input id="launch-email" type="email" placeholder="you@school.org" autocomplete="email" autocapitalize="none" spellcheck="false" required maxlength="254" aria-describedby="launch-note launch-status">
 <button class="cta" type="submit">Notify me ${arrow}</button></div>
 <span class="launch-trap" aria-hidden="true"><label>Website<input type="text" autocomplete="off" tabindex="-1"></label></span>
 <small id="launch-note">For adults only. I’ll use your email only for XY Learning Lab launch updates.</small>
 </form>
 <div id="launch-status" role="status" aria-live="polite" tabindex="-1"></div>
 <div class="launch-links"><span>Already using XY Learning Lab?</span>
 <a class="textlink" href="https://teacher.xylearninglab.t-pbl.com/">Teacher sign in</a>
 <a class="textlink" href="https://student.xylearninglab.t-pbl.com/">Student sign in</a></div></section>`
}
document.addEventListener('submit',async e=>{
 const form=e.target
 if(form.id!=='launch-signup')return
 e.preventDefault()
 const input=form.querySelector('#launch-email'),button=form.querySelector('button'),status=form.nextElementSibling
 if(button.disabled||form.hidden)return
 const email=input.value.trim()
 const invalid=()=>{
   status.textContent='Enter a valid email address, like you@school.org.'
   input.setAttribute('aria-invalid','true')
   input.focus()
 }
 if(!input.validity.valid||!email.split('@')[1]?.includes('.'))return invalid()
 status.textContent=''
 input.removeAttribute('aria-invalid')
 input.readOnly=button.disabled=true
 const label=button.innerHTML
 button.textContent='Saving…'
 try{
   const result=await fetch('https://xylearninglab.t-pbl.com/tour/launch/signup',{
    method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
    signal:AbortSignal.timeout(12000),body:new URLSearchParams({email,website:form.querySelector('.launch-trap input').value})
   })
   if(result.status===400)return invalid()
   if(result.status===429){status.textContent='Please wait a minute before trying again.';return}
   if(result.status!==204)throw Error()
   form.reset()
   form.hidden=true
   status.className='joined'
   status.innerHTML='<strong>You’re on the list!</strong>I’ll email you when XY Learning Lab opens for classroom use.'
   status.focus({preventScroll:true})
 }catch{status.textContent='I couldn’t confirm your signup. Please try again.'}
 finally{button.innerHTML=label;input.readOnly=button.disabled=false}
})
document.addEventListener('input',e=>{
 if(e.target.id==='launch-email'){
   e.target.removeAttribute('aria-invalid')
   e.target.form.nextElementSibling.textContent=''
 }
})
const pages={home,student:()=>tour('student'),teacher:()=>tour('teacher'),founder:bio,launch}
const cache=new Map(),tracked=new Map(),timers=new Map()
let route,instance=0,lastPage=0,observer,modalSource
history.scrollRestoration='manual'
function count(){}
function monitor(){
 for(const t of timers.values())clearTimeout(t)
 timers.clear();observer?.disconnect()
 if(document.hidden)return
 observer=new IntersectionObserver(entries=>{for(const e of entries){
 const el=e.target
 if(e.isIntersecting)el.classList.add('show')
 const id=el.dataset.id
 if(e.intersectionRect.height>=Math.min(innerHeight,el.offsetHeight)*.5){
 if(!timers.has(id))timers.set(id,setTimeout(()=>{if(!document.hidden&&el.isConnected)count(id,'feature_view')},2000))
 }else{clearTimeout(timers.get(id));timers.delete(id)}
 }},{threshold:Array.from({length:101},(_,n)=>n/100)})
 $$('[data-id]',app).forEach(el=>observer.observe(el))
}
function go(url,el){
 if(url===location.pathname){scrollTo(0,0);return}
 if(el){el.dataset.restore='yes'}
 history.replaceState({...history.state,y:scrollY},'')
 history.pushState({key:++lastPage,parent:true,source:el?.dataset.from||null},'',url)
 changePage(false)
}
// Crossfade route changes only. The shared background scrolls freely within each tour.
let pageChange=0
function changePage(restoring){
 const id=++pageChange
 if(reduce.matches||document.hidden||!document.startViewTransition){render(restoring);return}
 document.startViewTransition(()=>{if(id===pageChange)render(restoring)})
}
function render(restoring){
 if(viewer.open)viewer.close()
 if(modalSource)putBack()
 $$('video',app).forEach(v=>v.pause());window.speechSynthesis?.cancel()
 if(route&&route!=='launch'&&route!=='privacy'&&route!=='report')cache.set(route,app.firstElementChild)
 const newPage=location.pathname.replace(/^\/tour\//,'').replace(/^\/$/,'')||'home'
 route=Object.hasOwn(pages,newPage)?newPage:'home'
 instance=history.state?.key||0;lastPage=Math.max(lastPage,instance)
 let wrap=cache.get(route)
 if(!wrap){wrap=document.createElement('div');wrap.className='page '+route;wrap.innerHTML=pages[route]()}
 app.replaceChildren(wrap)
 
 document.title=(route==='home'?'':({student:'Student',teacher:'Teacher',launch:'Launch updates',privacy:'Privacy',founder:'Meet the founder',report:'Local preview counts'}[route])+' · ')+'XY Learning Lab'
 const saved=$('[data-restore]',app)
 const dest=restoring&&saved?saved:$('header,h1',app)
 if(saved)delete saved.dataset.restore
 if(dest){if(!dest.matches('a,button'))dest.tabIndex=-1;dest.focus({preventScroll:true})}
 window.scrollTo(0,restoring?history.state?.y||0:0)
 monitor();progress();initPaint();initPixelQuest();watchMedia();if(!restoring&&location.hash)document.getElementById(location.hash.slice(1))?.closest("section")?.scrollIntoView()
}
function progress(){const bar=$('.progress');if(bar)bar.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,app.scrollHeight-innerHeight))})`}
window.addEventListener('scroll',progress,{passive:true})
window.addEventListener('popstate',()=>changePage(true))
document.addEventListener('visibilitychange',monitor)
window.addEventListener('resize',monitor)
function putBack(){
 if(!modalSource)return
 const {wrap,placeholder,origin}=modalSource
 wrap.style.zoom='';wrap.style.width='';if(placeholder)placeholder.replaceWith(wrap)
 viewer.replaceChildren();modalSource=null;document.body.classList.remove('locked')
 watchMedia();if(origin.isConnected)origin.focus({preventScroll:true})
}
function openView(origin,geoMode){
 const wrap=geoMode?document.createElement('div'):origin.closest('.stage')
 let placeholder
 if(geoMode){
 wrap.className='stage';wrap.dataset.geoSet='1'
 wrap.innerHTML=`<h3>Geotopia</h3><div class="frame-buttons">${geo.map(([,s],i)=>`<button data-frame="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}</div><div class="screen">${picture('roles')}</div><div class="caption">${geo[0][2]}</div>`
 }else{placeholder=document.createElement('div');placeholder.style.height=wrap.offsetHeight+'px';placeholder.className='stage';wrap.replaceWith(placeholder)}
 modalSource={wrap,placeholder,origin}
 viewer.innerHTML=`<div class="modalbar"><button aria-label="Close enlarged view" data-close>${closeX} Close</button></div>`
 viewer.append(wrap);viewer.showModal();document.body.classList.add('locked');fitView();watchMedia()
}
viewer.addEventListener('close',()=>{if(!viewer.open)putBack()})
function fold(){const b=$('[data-index-open]');if(b){b.nextElementSibling.hidden=true;b.setAttribute('aria-expanded','false')}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.index div:not([hidden])')){fold();$('[data-index-open]').focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('.index'))fold()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!e.target.closest('.index'))fold()
 if(!b||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 const d=b.dataset
 if(b.tagName==='A'){
 if(b.origin!==location.origin)return
 e.preventDefault()
 if('return'in d){if(history.state?.parent)history.back();else go(b.getAttribute('href'),b);return}
 if(b.hash){
 const target=b.hash==='#choose'?$('#choose'):$(`[data-id="${b.hash.slice(1)}"]`)
 fold();const title=$('h2',target);title.tabIndex=-1;title.focus({preventScroll:true});target.scrollIntoView({behavior:reduce.matches?'instant':'smooth'});return
 }
 if(d.from){count(d.from,'feature_view');count(d.from,'launch_open')}
 go(b.pathname,b)
 }else if('frame'in d){
 const stage=b.closest('.stage'),id=stage.dataset.owner||stage.closest('[data-id]')?.dataset.id||modalSource?.origin.closest('[data-id]')?.dataset.id
 const list=stage.dataset.geoSet?geo:gallery[id], [src,,desc]=list[Number(d.frame)],screen=$('.screen',stage)
 if(b.getAttribute('aria-pressed')==='true')return
 $$('[data-frame]',stage).forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
 window.speechSynthesis?.cancel()
 if(!stage.saved)stage.saved=new Map()
 if(screen.dataset.name?.startsWith(':'))stage.saved.set(screen.dataset.name,screen.firstElementChild)
 if(stage.saved.has(src))screen.replaceChildren(stage.saved.get(src));else screen.innerHTML=demo(src)
 screen.dataset.name=src;watchMedia();$('.caption',stage).textContent=desc||''
 }else if('zoom'in d||'geo'in d)openView(b,'geo'in d)
 else if('close'in d)viewer.close()
 else if('indexOpen'in d){const el=b.nextElementSibling;el.hidden=!el.hidden;b.setAttribute('aria-expanded',!el.hidden)}
 else if('refresh'in d)report()
 else if(d.go)interact(b)
})
render(false)
