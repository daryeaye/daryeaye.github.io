
const mixes=['I’ll start with 1- to 3-star problems.','I’ll practice with 2- to 4-star problems.','I’ll take on 5-star challenges along with 3- and 4-star practice.']
const look=Math.floor(Math.random()*3)
function buddy(){
 return `<span class="tiny" aria-hidden="true">${['normal','happy','sad'].map(p=>`<span data-pose="${p}" ${p==='normal'?'':'hidden'}>${['bodies','hats'].map(k=>`<img alt="" src="/tour/assets/${k}${look}${p}.webp">`).join('')}</span>`).join('')}</span>`
}
function reactBuddy(el,pose){
 const node=el.querySelector('.tiny')
 clearTimeout(node.timer)
 const play=i=>{
  node.querySelectorAll('[data-pose]').forEach(p=>p.hidden=p.dataset.pose!==(i%2?pose:'normal'))
  if(i<8)node.timer=setTimeout(()=>play(i+1),365)
 }
 play(0)
}
function mathDecor(){
 const row=[0,1,2,3]
 return `<svg class="graph" viewBox="0 0 350 348" aria-hidden="true" fill="none">
 <path d="M55 35V286H314M55 35l-5 9m5-9 5 9M314 286l-9 5m9-5-9-5" stroke="currentColor" stroke-width="2"/>
 <path d="M55 286L265 76" stroke="#008473" stroke-width="4"/>
 <g fill="currentColor" text-anchor="middle"><text x="78" y="21">Cost ($)</text><text x="251" y="343">Pencils</text>
 ${row.map(i=>`<path d="M55 ${286-70*i}h${70*i}v${70*i}" fill="none" stroke="currentColor" stroke-dasharray="5 6"/><circle cx="${55+70*i}" cy="${286-70*i}" r="7" fill="#008473"/><text x="${55+70*i}" y="315">${i}</text>${i?`<text x="34" y="${293-70*i}">${2*i}</text>`:''}`).join('')}</g></svg>
 <svg class="geometry" viewBox="0 0 380 335" aria-hidden="true" fill="none"><g stroke="currentColor" stroke-width="2"><rect x="68" y="41" width="244" height="250" rx="13"/><path d="M190 41V291M68 91H312M68 141H312M68 191H312M68 241H312"/></g>
 <g text-anchor="middle" fill="currentColor"><text x="129" y="74">Pencils</text><text x="251" y="74">Cost</text>${row.map(i=>`<text x="129" y="${124+50*i}">${i}</text><text x="251" y="${124+50*i}">$${2*i}</text>`).join('')}</g></svg>`
}
function workspace(){
 return `<div class="school practice"><div class="split"><div class="try"><b>Level <span class="gold">★★★</span></b><p class="problem">${temp}</p>${answer('practice','°F','Check Answer')}</div>
 <aside><button data-go="hint" aria-expanded="false">Show example</button><div class="method" aria-hidden="true"><b>Number line method</b><p>It was 6°F and dropped 19°F. How far must it rise to reach 0°F?</p>
 <svg viewBox="0 0 215 204" role="img" aria-label="Go down 19 from 6 to negative 13. Go up 13 to reach zero.">
 <path d="M107 4V202" stroke="currentColor" stroke-width="2"/>
 ${Array.from({length:20},(_,i)=>`<path d="M101 ${15+i*9}h12" stroke="currentColor"/>`).join('')}
 <g font-size="16" font-weight="600"><path d="M83 15V185l-6-10m6 10 6-10" fill="none" stroke="#bc462f" stroke-width="3"/><text x="40" y="107" fill="#bc462f">−19</text><path d="M130 186V69l-6 10m6-10 6 10" fill="none" stroke="#087365" stroke-width="3"/><text x="142" y="132" fill="#087365">+13</text><text x="124" y="21">6</text><text x="66" y="74">0</text><text x="145" y="191">−13</text></g></svg>
 <p>6 − 19 = −13<br>−13 + 13 = 0</p><strong>It must rise 13°F.</strong></div></aside></div>${buddy()}</div>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-report],[data-pause],[data-resume]');if(!b)return
 const el=b.closest('.practice')
 if(b.hasAttribute('data-report')){el.querySelector('output').classList.remove('error');el.querySelector('output').textContent='In class, this sends your teacher a report. Nothing is sent on the tour.';return}
 if(b.hasAttribute('data-pause')){
 el.classList.add('paused');el.insertAdjacentHTML('beforeend','<button data-resume>Resume practice</button>');el.lastChild.focus({preventScroll:true})
 }else{el.classList.remove('paused');b.remove();el.querySelector('input').focus({preventScroll:true})}
})
function chatPreview(){
 return `<div class="school coach"><section><b>Level <span class="gold">★★★</span></b><p class="problem">${temp}</p><b>Work or Explanation</b><p class="work">7 − 21 = −14</p><b>Answer</b><p class="work">−14 °F</p></section><section><p>Hi, I’m your YY Buddy. Which part do you need help with?</p><p>I got −14 because 7 − 21 = −14. Why is that wrong?</p><p>You found the new temperature! From −14°F, how many degrees would it need to rise to reach 0°F?</p>${buddy()}</section></div>`
}
function paintGame(){
 return `<div class="school quest"><div><h3>Color Quest</h3><p class="problem">8 − (−11) = ?</p>${answer('color','', 'Check answer').replace('Answer in "','Answer"')}</div><canvas class="pup" width="750" height="750" tabindex="0" aria-label="After solving, brush the puppy with your mouse or finger, or press Enter to reveal its brown spots."></canvas></div>`
}
function initPaint(){
 const c=document.querySelector('.pup');if(!c||c.dataset.bound)return
 c.dataset.bound='1'
 const layers=['#ffffff','#9EAFBA','#C7D9D8','#E6DDCC','#B39470','#C5AC89','#E7C981','#95A385','#B97860','#ACA9A2','#C49C6B','#626F7E','#F8F5EB','#D8B88A','#80929B','#CCC0AF','#C88F60','#ECDEC8','#8A677B'].map(v=>parseInt(v.slice(1),16))
 const ctx=c.getContext('2d'),mask=new Image(),ink=new Image()
 mask.src='/tour/assets/spots.webp';ink.src='/tour/assets/ink.webp'
 Promise.all([mask.decode(),ink.decode()]).then(()=>{
  ctx.drawImage(mask,0,0)
  const frame=ctx.getImageData(0,0,750,750),d=frame.data,ids=new Uint8Array(750*750)
  for(let i=0;i<d.length;i+=4){
   const k=ids[i/4]=d[i],n=k===16||k===17?0xffffff:layers[k]
   d[i]=n>>16;d[i+1]=n>>8&255;d[i+2]=n&255;d[i+3]=255
  }
  function render(x,y,w,h){
   ctx.putImageData(frame,0,0,x,y,w,h);ctx.drawImage(ink,x,y,w,h,x,y,w,h)
  }
  render(0,0,750,750)
  function brush(x,y,r=56){
   const l=Math.max(0,x-r),top=Math.max(0,y-r),end=Math.min(750,x+r+1),bottom=Math.min(750,y+r+1)
   let dirty=false
   for(let j=top;j<bottom;j++)for(let i=l;i<end;i++){
    const offset=j*750+i
    if(ids[offset]!==16||(x-i)**2+(y-j)**2>r*r)continue
    ids[offset]=0;d[offset*4]=200;d[offset*4+1]=143;d[offset*4+2]=96;dirty=true
   }
   if(dirty)render(l,top,end-l,bottom-top)
  }
  c.onpointermove=c.onpointerdown=e=>{
   if(!c.classList.contains('ready'))return
   const r=c.getBoundingClientRect()
   brush(Math.floor((e.clientX-r.left)*750/r.width),Math.floor((e.clientY-r.top)*750/r.height))
  }
  c.onkeydown=e=>{if(c.classList.contains('ready')&&['Enter',' '].includes(e.key)){e.preventDefault();brush(375,375,760)}}
 }).catch(()=>{c.replaceWith('Reload to see the puppy.')})
}
function fitView(){
 const dlg=document.querySelector('dialog[open]'),stage=dlg?.querySelector('.stage')
 if(!stage)return
 stage.style.zoom='1';stage.style.width=Math.min(innerWidth*(innerWidth<760?.945:.74),1650)+'px'
 const scale=Math.min(1,(dlg.clientHeight-86)/stage.scrollHeight,(dlg.clientWidth-20)/stage.scrollWidth)
 stage.style.zoom=String(Math.max(.1,scale))
}
window.addEventListener('resize',fitView)
for(const name of ['click','submit','load','loadedmetadata','input'])document.addEventListener(name,()=>{if(document.querySelector('dialog[open]'))requestAnimationFrame(fitView)},true)

function scoreboard(){
 const stars=Array.from({length:18},(_,i)=>`<svg aria-hidden="true" viewBox="0 0 32 32" style="left:${2+(i*37%94)}%;--delay:${(i*173)%420}ms;--spin:${i%2?-1:1}"><path d="M16 2l4.1 9.3 10 1-7.6 6.8 2.2 10L16 24l-8.7 5.1 2.2-10-7.6-6.8 10-1Z" stroke-linejoin="round" stroke-width="2.2" stroke="#171b2a" fill="#ffca40"/></svg>`).join('')
 return '<div class="score-demo">'+picture('board')+'<span aria-hidden="true">36</span>'+stars+'</div>'
}
const scoreTimers=new Map()
function stopScore(el){
 clearInterval(scoreTimers.get(el))
 scoreTimers.delete(el)
 cancelAnimationFrame(el.rolling)
 el.classList.remove('scoring')
}
function startScore(el){
 if(scoreTimers.has(el)||reduce.matches)return
 const number=el.querySelector('span')
 function burst(){
  if(!el.isConnected||document.hidden||reduce.matches){stopScore(el);return}
  const start=performance.now()
  el.classList.add('scoring')
  function tick(now){
   const ms=now-start
   number.textContent=36+Math.min(10,Math.max(0,Math.floor(ms/50)))
   if(ms<500)el.rolling=requestAnimationFrame(tick)
  }
  tick(start)
 }
 burst()
 scoreTimers.set(el,setInterval(burst,5000))
}
document.addEventListener('animationend',e=>{
 if(e.animationName==='holdPoints')e.target.parentElement.classList.remove('scoring')
})
const visibleMedia=new IntersectionObserver(entries=>{
 for(const {target:el,intersectionRatio:r} of entries){
 const play=r>=.28&&!document.hidden&&el.isConnected
 if(el.tagName==='VIDEO'){
  if(play){el.muted=true;el.play().catch(()=>{})}else el.pause()
 }else if(play)startScore(el);else stopScore(el)
 }
},{threshold:[0,.28]})
function watchMedia(){
 visibleMedia.disconnect()
 for(const el of scoreTimers.keys())stopScore(el)
 document.querySelectorAll('.score-demo,video').forEach(el=>{
  if(document.hidden){if(el.tagName==='VIDEO')el.pause()}
  else visibleMedia.observe(el)
 })
}
document.addEventListener('visibilitychange',watchMedia)
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',watchMedia)

