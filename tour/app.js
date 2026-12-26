const teacherStories = {
  "T01": [
    "Lesson Selection",
    "Practice that fits your curriculum.",
    "XY Learning Lab supplements any math curriculum. I choose the topic my class is working on and assign practice for tomorrow. For unit rates, I can make a quick exit ticket or have partners compare prices in The Better Buy.",
    "I want practice for my lessons"
  ],
  "T02": [
    "Question Bank",
    "The right problems for my students.",
    "Each problem has a difficulty rating from one to five stars, a worked example and a solution. I can add support for solving equations, simplifying expressions or working with number lines.",
    "I want this question bank"
  ],
  "T04": [
    "Differentiated Practice",
    "One lesson, three starting levels.",
    "I choose how many problems to assign at each difficulty level and how much each one counts toward the grade. Students choose Ready, Heat-Up or Full Speed. I can work with a small group on Ready while the rest of the class practices independently.",
    "I need this differentiation"
  ],
  "T03": [
    "Assignment Modes",
    "More ways to assign practice.",
    "I can give everyone the same problems, offer a choice of levels or turn practice into a class activity. I can also print a worksheet or check understanding with a quick quiz.",
    "I want more ways to assign practice"
  ],
  "T22": [
    "Worksheet Mode",
    "Printable practice is always an option.",
    "I can use the same question bank for digital assignments and printed worksheets. I choose the lesson, the difficulty mix and the number of problems. Then I can print a copy for each student and keep the answer key for myself.",
    "I want printable worksheets"
  ],
  "T19": [
    "Student Workspace",
    "A worked example stays beside the problem.",
    "A student gets −14°F. That’s the temperature after the drop, but the problem asks how far it needs to rise. With a similar example open beside their work, the student can follow the number line back to zero.",
    "I want examples beside the work"
  ],
  "T05": [
    "Gradebook",
    "I can see which levels students tried.",
    "Sofia earned 74 on Ready, 83 on Heat-Up and 89 on Full Speed. I can expand her grade to compare all three attempts. Clicking her score lets me see her work and explanation for each problem. The colored dots show the level, and IP means the work is still in progress.",
    "I want to see every attempt"
  ],
  "T07": [
    "Class Points",
    "Fair, consistent classroom management.",
    "I can give YY Points for helping a classmate or explaining a tricky step. I can also take points off when someone interrupts the lesson. I set the rewards and how many points each one takes, so students know what to aim for and what happens when they break a class rule.",
    "I want to set my class rewards"
  ],
  "T18": [
    "Notifications · Late Work",
    "I can see who caught up on late work.",
    "I choose how late an assignment has to be before I get a notification. When a student turns it in, I can check the score and mark the notice resolved.",
    "I want to track late work"
  ],
  "T20": [
    "Notifications · Student Messages",
    "I can see who has a question about practice.",
    "Students can tell me where they got stuck. I can read their questions and follow up on the step they need help with. Student messages stay separate from late work and reward reminders.",
    "I want to follow up with students"
  ],
  "T09": [
    "Assessment Studio",
    "I can see what’s ready to grade or pass back.",
    "My exit tickets, quizzes and unit tests are together. I can see who has submitted an assessment, grade it when it closes and pass it back when I’m ready.",
    "I want to organize my assessments"
  ],
  "T10": [
    "Assessment · Student Scratchpad",
    "Students can show each step as they solve.",
    "During an assessment, students see the problem on the left and can draw or type their work on the right. I choose which tools are available. Students open the wheel in the center to have the problem read aloud, take a photo of their work or flag a question to revisit.",
    "I want to see students’ thinking"
  ],
  "T12": [
    "Grading and Corrections",
    "A second chance helps students learn from mistakes.",
    "After seeing his grade, Joey noticed he had left out half a gallon. He corrected his answer and explained why it changed. I can compare his answers, read his new work and see whose corrections still need review. I can return points automatically or decide how much credit to give.",
    "I want to offer corrections"
  ],
  "T13": [
    "Math Activities",
    "More ways to make each problem count.",
    "I choose a game to fit the kind of practice we need. In Pixel Quest, correct answers reveal a mystery picture a few squares at a time. In Color Quest, students unlock a new area to paint. In Boards Up, partners solve a problem and raise their boards to build a class score. In online Tic-Tac-Toe, classmates solve their own problems to earn moves. Two round wins take the match.",
    "I want these math activities"
  ],
  "T15": [
    "Project-Based Learning",
    "Math projects bring lessons to life.",
    "With project-based learning, students use math to make decisions and solve problems together. They compare unit prices in The Better Buy and plan a playground using area and perimeter. In Pulse Detective, they measure their heart rates and graph how they change. In Geotopia, they use geometry to solve a mystery. Each project starts with a short video so students can see what they’ll make and how to begin.",
    "I want these math projects"
  ],
  "T17": [
    "AI Tutor",
    "Students can chat with YY Buddy for math help.",
    "We’re building a tutor students can reach by tapping their YY Buddy when they get stuck. The tutor will read the problem and its solution, then ask a question to help the student find the next step. We’re exploring different personalities, from a kind auntie to a strict teacher or a cool rapper.",
    "Keep me posted on the AI tutor"
  ],
  "T21": [
    "Custom Problem Banks",
    "Teachers can build their own problem banks.",
    "Teachers will be able to write problems and solutions, set difficulty levels and save their banks in XY Learning Lab. We plan to let teachers share their banks and use ones created by other teachers. We’re also exploring discounts and more for contributors.",
    "I want to build my own bank"
  ]
};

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
const badges={T17:"In development",T21:"Planned"}
function section(id,j){
 const [name,title,body,button]=(id.startsWith('T')?teacherStories:stories)[id],frames=gallery[id]
 const tryIt=['S01','S02','S06','S07'].includes(id)?'&nbsp;<span class="try-it">(Try it!)</span>':''
 if(!frames)return `<section class="future" id="${id}" data-id="${id}" aria-labelledby="title${id}">
 <div class="feature-title"><span class="eyebrow">${name} · ${badges[id]}</span><h2 id="title${id}">${title}</h2></div>
 <div class="story"><p>${body}</p>${id==='T17'?buddy():''}</div>${invite(id,button)}</section>`
 return `<section class="feature" id="${id}" data-id="${id}" aria-labelledby="title${id}">
 <div class="feature-title"><span class="eyebrow">${name}</span><h2 id="title${id}">${title}${tryIt}</h2></div>
 <div class="stage" data-owner="${id}"><div class="bar"><button data-zoom aria-label="Enlarge ${name}" title="Enlarge">${zoom}</button></div>
 <div class="screen" data-name="${frames[0][0]}">${demo(frames[0][0])}</div>
 <div class="caption" aria-live="polite">${frames[0][2]||''}</div></div>
 <div class="story"><p>${body}</p>
 ${invite(id,button)}</div></section>`
}
function tour(s){
 const entries=s==='teacher'?teacherStories:stories
 const keys=Object.keys(entries).filter(k=>k[0]===s[0].toUpperCase())
 return `<header>${brand}<nav aria-label="Perspective">${['student','teacher'].map(r=>`<a href="/tour/${r}" ${s===r?'aria-current="page"':''}>${role(r)}</a>`).join('')}</nav>
 <div class="index"><button data-index-open aria-expanded="false" aria-label="Browse features"><span>Features</span>${icon('M4 6H20M4 12H20M4 18H20')}</button><div hidden>${keys.map((k,j)=>`<a href="#${k}">${entries[k][0]}</a>`).join('')}</div></div><div class="progress"></div></header>
 <div class="features">${keys.filter(k=>gallery[k]).map(section).join('')}
 ${s==='teacher'?`<div class="upcoming">${keys.filter(k=>!gallery[k]).map(section).join('')}</div>
 <p class="founder-note">I test XY Learning Lab every day. I’ll keep listening to your feedback, improving the tools you use and adding new features to meet your students’ needs.</p>`:''}</div>
 <section class="ending"><h2>${s==='student'?'Want to see how a teacher sets this up?':'See practice from a student’s desk.'}</h2><div>${tourBtn(cross(s))}${tourBtn("founder")}</div></section>`
}
const returnLink=`<a class="return" href="/" data-return>${back} Back to XY Learning Lab</a>`
const simpleHeader=`<div class="simple">${brand}${returnLink}</div>`
function bio(){
 return `${simpleHeader}<article class="bio" data-id="F01"><aside><img src="/tour/assets/portrait.webp" alt="XY Learning Lab founder" width="771" height="1180"></aside><div><span class="eyebrow">Meet the founder</span><h1>${founder[0]}</h1>${founder.slice(1).map(x=>`<p>${x}</p>`).join('')}${invite('F01','See launch plans')}</div></article>`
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
function openView(origin){
 const wrap=origin.closest('.stage')
 const placeholder=document.createElement('div')
 placeholder.style.height=wrap.offsetHeight+'px'
 placeholder.className='stage'
 wrap.replaceWith(placeholder)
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
 }else if('zoom'in d)openView(b)
 else if('close'in d)viewer.close()
 else if('indexOpen'in d){const el=b.nextElementSibling;el.hidden=!el.hidden;b.setAttribute('aria-expanded',!el.hidden)}
 else if('refresh'in d)report()
 else if(d.go)interact(b)
})
render(false)
