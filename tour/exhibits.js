function demo(k){
 if(k.startsWith('@')){
  const file=k.slice(1)
  return `<video controls playsinline muted loop preload="none" poster="/tour/assets/${file}.jpg" aria-label="${clips.find(x=>x[0]===k)?.[1]||'Math'} project introduction"><source src="/tour/assets/${file}.webm" type="video/webm"><track kind="captions" label="English" srclang="en" src="/tour/assets/${file}.vtt"></video>`
 }
 if(!k.startsWith(':'))return picture(k)
 switch(k.slice(1)){
 case 'worksheet':return `<div class="worksheet-preview" role="region" aria-label="Compare Rates and Unit Rates. Scroll through both worksheet pages." tabindex="0">
  <img src="/tour/assets/worksheet204-1.webp" width="1600" height="2112" loading="lazy" draggable="false" alt="Page 1 of 2. Problems 1–9 compare unit prices, printer speeds and other rates.">
  <img src="/tour/assets/worksheet204-2.webp" width="1600" height="2112" loading="lazy" draggable="false" alt="Page 2 of 2. Problems 10–16 include a bus trip and a graph of hourly rental costs.">
 </div>`
 case 'practice':return workspace()
 case 'coach':return chatPreview()
 case 'projects':return '<div class="collage">'+['comicstrip','month','playground','poster'].map(picture).join('')+'</div>'

 case 'score':return scoreboard()

 case 'closet':return `<div class="outfits">${picture('widemaker193')}${Array.from({length:24},(_,i)=>{
  const x=[713,826.5,940,1054,1168,1281.5][i%6],y=[492,569.5,647,725][Math.floor(i/6)]
  return `<svg aria-label="Locked" role="img" style="left:${x/1440*100}%;top:${y/810*100}%" viewBox="0 0 22 22"><circle cx="11" cy="11" r="11"/><g fill="none" stroke="#383343" stroke-width="1.5" stroke-linejoin="round"><path d="M7.5 10V8a3.5 3.5 0 017 0v2"/><rect x="4.5" y="10" width="13" height="8" rx="1.8"/><path d="M11 13v2" stroke-linecap="round"/></g></svg>`
 }).join('')}</div>`


 case 'rewards':return `<div class="rewardDisplay">${picture('desk')}${picture('04-0')}</div>`
 case 'color':return paintGame()
 case 'choice':return `<div class="school levels"><h3>Lesson - Rational Number Operations</h3><div class="options"><div class="choices">${['Ready','Heat-Up','Full Speed'].map((s,j)=>`<button data-go="pick" data-range="${j+1}–${j+3} stars" data-level="${j}"><b>${s}</b><span>${['Build confidence with foundational problems from this lesson.','Strengthen your skills with intermediate practice.','Stretch your thinking with rigorous math challenges.'][j]}</span><small>${j===2?'In progress':'Not started'}</small><strong>${j===2?'Continue':'Choose'} ${s}</strong></button>`).join('')}</div>
 ${['What is the exact decimal equivalent of ⅚?',dailyQuestions[0],dailyQuestions[2]].map((text,i)=>`<div class="levelDemo" aria-hidden="true" inert><b aria-label="${i*2+1} stars">${'★'.repeat(i*2+1)}</b><p>${text}</p><button data-go="again" data-level="${i}">Choose another level</button></div>`).join('')}</div><p role="status">Choose a level to see a problem.</p></div>`
 case 'challenge':return `<div class="oneMore">${picture('finish193')}<div><h3>Daily Challenge</h3><p>Finish a challenge to earn a YY Point!</p>${['Mild','Hot','Spicy'].map((s,i)=>`<div><span>${'🌶️'.repeat(i+1)}</span>${s}</div>`).join('')}</div></div>`
 case 'pixel':return `<div class="school quest"><div><h3>Pixel Quest</h3><p class="problem">An elevator starts 30 feet below ground. It rises 13 feet, then drops 20 feet. How far must it rise to reach ground level?</p>${answer('pixel','feet','Check answer')}</div><canvas class="pixel" width="768" height="768" role="img" aria-label="Partially revealed mystery picture"></canvas></div>`
 case 'choose':return `<div class="school"><h3>Compare rates and unit rates</h3><div class="qset">${['Shop Elm charges $6 for 2 notebooks. Shop Oak charges $12 for 3 identical notebooks. Which shop has the lower price per notebook?','Mina walks 6 blocks in 2 hours. Luis walks 12 blocks in 3 hours. Who walks more blocks per hour?'].map((q,j)=>`<article><label><input type="checkbox" checked> Type 7-44${j+1} <small>★</small></label><p>${q}</p><details><summary>See solution</summary><p>${['Elm charges $3 each and Oak charges $4. Elm has the lower price.','Mina walks 3 blocks per hour. Luis walks 4. Luis walks faster.'][j]}</p></details></article>`).join('')}</div><output aria-live="polite">2 types selected</output></div>`
 case 'attempt':return `<div class="school"><div class="mockrow"><b>Student A</b><b>Unit rates</b></div><div class="pickgrade"><label for="whichgrade">Attempt</label><select id="whichgrade"><option>Full Speed · 96 / 100</option><option>Heat-Up · 88 / 100</option></select></div><p class="problem">A teacher pays $5.40 for 12 identical packs of index cards. What is the price of one pack?</p><b>Work or Explanation</b><p class="work">540 ÷ 12 = 45 cents<br>45 cents = $0.45</p><div class="correct">Answer &nbsp; $0.45 per pack</div></div>`
 case 'nav':case 'status':return `<div class="navcapture">${picture('tabs')}${picture(k===':nav'?'s01':'13-2')}</div>`
 case 'listen':return `<div class="school"><div class="mockrow"><b>Reading tools</b><button data-go="voice">▷ &nbsp; Read aloud</button></div><p class="problem">Solve for x.</p><p class="equation"><span>3<em>4</em></span> = <span>x<em>12</em></span></p><p role="status">Three fourths equals x over twelve.</p></div>`
 case 'steps':return `<div class="school"><b>Question 1</b><p>${rise}</p><details open><summary>Solution</summary><ol><li>Count from −11°F to 0°F. That’s 11 degrees.</li><li>Count from 0°F to 8°F. That’s 8 more.</li><li>11 + 8 = 19 degrees.</li></ol></details><button data-go="rewrite">Rewrite solution</button></div>`
 case 'release':return `<div class="school"><h3>Release grade</h3><p>Temperature changes</p><label><input type="radio" name="options" checked> Keep correct answers hidden</label><label><input type="radio" name="options"> Include correct answers and worked solutions</label><button data-go="release">Release grade</button><p role="status"></p></div>`
 case 'review':return `<div class="school review"><b>Question 1 · Needs review</b><p class="correct">Correct answer &nbsp; 19°F</p><p class="prior">Student’s original answer &nbsp; 3°F</p><p class="new">Student’s new answer &nbsp; 19°F</p><p>Earlier feedback · How far is it from −11 to zero? Then how far from zero to 8?</p><button data-go="sendback">Send back</button><p role="status"></p></div>`
 case 'chat':case 'tutor':{
 const teacher=k===':tutor'
 const lines=teacher?['If it’s 14 degrees below zero, why is my answer positive?','You’ve found the temperature. Look at what the question asks for. Are we naming a point on the number line or measuring a rise?']:['I got 14, but why isn’t it 21?','21 is the whole drop. Starting at 7°F, how far do you fall to reach zero?','7 degrees. That leaves 14.','Right. After another 14 degrees down, where are you on the number line?']
 return `<div class="conversation">${picture('09-1')}<aside><div class="mockrow"><b>YY Buddy</b><button data-go="buddy" aria-label="Close chat">×</button></div>${lines.map(line=>`<p>${line}</p>`).join('')}<input readonly aria-label="Scripted preview, replies are off" placeholder="Scripted preview · Read only">${teacher?'<button data-go="ask">Back to my teacher</button>':''}</aside><button class="chat-toggle" data-go="buddy" aria-expanded="true">Hide chat</button></div>`
 }
 }
}
