document.addEventListener('click',e=>{
 const b=e.target.closest('[data-sketch],[data-clear]');if(!b)return
 const p=b.closest('.practice'),pad=p.querySelector('.pad'),w=p.querySelector('textarea'),c=p.querySelector('canvas')
 if('clear'in b.dataset){c.getContext('2d').clearRect(0,0,c.width,c.height);return}
 pad.hidden=!pad.hidden;w.hidden=!pad.hidden
 b.setAttribute('aria-pressed',String(!pad.hidden));b.textContent=pad.hidden?'Sketch':'Type'
})
function draw(e){
 const c=e.target;if(!c.matches('.pad canvas'))return
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height
 const ctx=c.getContext('2d')
 if(e.type==='pointerdown'){
 c.setPointerCapture(e.pointerId)
 ctx.strokeStyle='#1b4761';ctx.lineWidth=Math.max(3,2*c.width/r.width)
 ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x,y)
 }
 if(c.hasPointerCapture(e.pointerId)){ctx.lineTo(x,y);ctx.stroke()}
}
document.addEventListener('pointerdown',draw);document.addEventListener('pointermove',draw)
document.addEventListener('change',e=>{
 if(e.target.id!=='whichgrade')return
 const box=e.target.closest('.school'),first=!e.target.selectedIndex
 box.querySelector('.problem').textContent=first?'A teacher pays $5.40 for 12 identical packs of index cards. What is the price of one pack?':'A teacher pays $4.48 for 32 identical packs of index cards. What is the price of one pack?'
 box.querySelector('.work').innerHTML=first?'540 ÷ 12 = 45 cents<br>45 cents = $0.45':'448 ÷ 32 = 14 cents<br>14 cents = $0.14'
 box.querySelector('.correct').textContent='Answer   '+(first?'$0.45':'$0.14')+' per pack'
})
