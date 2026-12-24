function interact(b){
 const box=b.closest('.screen'),kind=b.dataset.go
 const status=box.querySelector('[role=status]')
 if(kind==='hint'){
 const el=box.querySelector('.method'),show=el.getAttribute('aria-hidden')==='true'
 el.setAttribute('aria-hidden',!show);b.textContent=show?'Hide example':'Show example';b.setAttribute('aria-expanded',show)
 }else if(kind==='pick'||kind==='again'){
 const level=Number(b.dataset.level),pick=kind==='pick'
 const cards=[box.querySelector('.choices'),...box.querySelectorAll('.levelDemo')]
 cards.forEach((el,i)=>{el.inert=i!==(pick?level+1:0);el.setAttribute('aria-hidden',el.inert)})
 status.textContent=pick?mixes[level]:'Choose a level to see a problem.'
 box.querySelector('[data-go="'+(pick?'again':'pick')+'"][data-level="'+level+'"]').focus({preventScroll:true})
 }

 else if(kind==='buddy'||kind==='ask'){
 const el=box.querySelector('aside'),toggle=box.querySelector('.chat-toggle')
 el.hidden=!el.hidden;toggle.setAttribute('aria-expanded',String(!el.hidden))
 toggle.textContent=el.hidden?'Open chat':'Hide chat'
 toggle.focus({preventScroll:true})
 }else if(kind==='voice'){
 if(!window.speechSynthesis){status.textContent='Audio isn’t available here. Solve for x. Three fourths equals x over twelve.';return}
 if(speechSynthesis.speaking){speechSynthesis.cancel();b.textContent='▷ Read aloud';return}
 const line=new SpeechSynthesisUtterance('Solve for x. Three fourths equals x over twelve.')
 line.lang='en-US';line.onend=()=>b.textContent='▷ Read aloud';line.onerror=()=>{line.onend();status.textContent='Transcript · Solve for x. Three fourths equals x over twelve.'}
 b.textContent='Stop reading';speechSynthesis.speak(line)
 }else if(kind==='rewrite'){
 const list=box.querySelector('ol')
 if(b.textContent==='Rewrite solution'){
 for(const item of list.children){const input=document.createElement('input');input.value=item.textContent;input.setAttribute('aria-label','Solution step');item.replaceChildren(input)}
 b.textContent='Save steps';list.querySelector('input').focus()
 }else{for(const item of list.children)item.textContent=item.firstChild.value;b.textContent='Rewrite solution'}
 }else if(kind==='release'){status.textContent='Preview · '+(box.querySelector('input').checked?'Responses released. The key stays hidden.':'Responses and worked solutions released.')}
 else if(kind==='sendback'){status.textContent='Question 1 is open for revision. Other questions stay locked.';b.disabled=true}
}
document.addEventListener('submit',e=>{
 if(!e.target.matches('.solve'))return
 e.preventDefault();const form=e.target,key=form.dataset.problem,out=form.querySelector('output'),input=form.querySelector('input'),box=form.closest('.screen')
 const expected={practice:14,pixel:37,color:19}[key]
 out.classList.remove('error')
 if(!input.value.trim()||Number(input.value.trim().replace('−','-'))!==expected){
 out.classList.add('error');out.textContent=key==='color'?'Try again. You’ll get there!':'Try again.'
 if(key==='practice')reactBuddy(box,'sad')
 input.focus();return
 }
 if(key==='practice'){reactBuddy(box,'happy');out.textContent='Correct! It needs to rise 14°F.'}
 if(key==='pixel'){box.querySelector('.art').classList.add('won');out.textContent='Correct! You uncovered more of the picture.'}
 if(key==='color'){box.querySelector('canvas').classList.add('ready');out.textContent='Great! Let’s paint the puppy.';input.readOnly=true}
})
document.addEventListener('change',e=>{
 if(e.target.closest('.qset')){
 const set=e.target.closest('.qset'),n=set.querySelectorAll(':checked').length
 set.nextElementSibling.textContent=n+(n===1?' type':' types')+' selected'
 }
})

const dailyQuestions=["Nora has $26 on an arcade card. Each game costs $2.40. What is the greatest number of games she can play?","A mine elevator is 28 feet below ground. It rises 12 feet, then descends 19 feet. How many feet must it rise to reach ground level?","On a number line, X is at -8 and Y is at 19. P and Q divide XY into three equal parts, with P less than Q. What is P’s position?"]
