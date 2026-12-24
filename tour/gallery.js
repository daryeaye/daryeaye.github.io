const clips=[['@buy','Better Buy'],['@park','Playground'],['@calendar','Equation Calendar'],['@comic','My Integer Story']]
const geo=[['roles','Choose a role','The Officer, Professor and Hacker each have a special power.'],['city','The city','Explore the city before the lights go out.'],['suspects','Powerfall','The city could go dark. We solve geometry puzzles, check our suspect board and figure out who’s behind the power failure.'],['treasure','Lost Treasure','We have until Warrior’s Day to recover seven pieces of the sword and shield. Someone else wants them, too.']]
const projects=[['07-2','Better Buy','At 50¢ instead of 60¢ per marker, I’d save $25 on 250 markers.'],['s15','Playground','I use area and perimeter to plan where the equipment fits.'],['calendar','Equation Calendar','I turn dates into equations for a classmate to solve.'],['s13','My Integer Story','I write a comic with a math puzzle for our gallery walk.']]
const gallery={
 S01:[[':practice','Try it']],
 S02:[[':choice','Choose a level']],
 S03:[[':challenge','Daily Challenge']],
 S04:[[':closet','My buddy']],
 S05:[[':rewards','Reward list']],
 S14:[['desk','Student dashboard']],
 S06:[[':pixel','Reveal the picture']],
 S07:[[':color','Color the scene']],
 S08:[['wideturn','Tic-Tac-Toe']],
 S09:[[':score','Class score']],
 S10:[[':projects','Projects']],S11:[['@intro','Project introduction']],S12:[['widetreasure','Lost Treasure']],S13:[[':coach','Buddy chat']],

 "T01": [
  [
   "lessons",
   "Lessons"
  ],
  [
   "six",
   "Problems"
  ]
 ],
 "T02": [
  [
   "six",
   "Problem types"
  ],
  [
   "wide11-2",
   "Star settings"
  ]
 ],
 "T03": [
  [
   "assignway",
   "Assignment modes"
  ],
  [
   "wides07",
   "Worksheet"
  ]
 ],
 "T04": [
  [
   "wide11-2",
   "Level settings"
  ],
  [
   "wides08",
   "Student choices"
  ],
  [
   "wideworkspace",
   "Example"
  ]
 ],
 "T05": [
  [
   "wideattempt",
   "Attempts"
  ],
  [
   "gradebook",
   "Grades"
  ]
 ],
 "T06": [
  [
   "desk",
   "Student dashboard"
  ]
 ],
 "T07": [
  [
   "buddies",
   "Class points"
  ],
  [
   ":closet",
   "YY Buddy"
  ],
  [
   "wide04-0",
   "Rewards"
  ]
 ],
 "T08": [
  [
   "gradebook",
   "Class summary"
  ]
 ],
 "T18": [
  [
   "notices",
   "Late submissions"
  ]
 ],
 "T09": [
  [
   "assess",
   "Assessments"
  ],
  [
   "wide13-0",
   "Class and dates"
  ],
  [
   "wide13-2",
   "Submissions"
  ]
 ],
 "T10": [
  [
   "wide13-1",
   "Student tools"
  ],
  [
   "wides22",
   "Scratchpad"
  ]
 ],
 "T11": [
  [
   "wide14-0",
   "Grade by question"
  ]
 ],
 "T12":[[":review","Teacher review"],["wide14-1","Student revision"]],
 "T13": [
  [
   "wide15-1",
   "Upload a picture"
  ],
  [
   "wide05-1",
   "Pixel Quest"
  ],
  [
   "wide15-0",
   "Choose a page"
  ],
  [
   "wide05-0",
   "Color Quest"
  ]
 ],
 "T14": [
  [
   "wideturn",
   "Tic-Tac-Toe"
  ],
  [
   ":score",
   "Boards Up"
  ]
 ],
 "T15": [
  [
   "poster",
   "Better Buy"
  ],
  [
   "playground",
   "Playground"
  ],
  [
   "month",
   "Equation Calendar"
  ],
  [
   "comicstrip",
   "Comic"
  ]
 ],
 "T16": [
  [
   "@intro",
   "Project introduction"
  ]
 ],
 "T17": [
  [
   ":coach",
   "Buddy chat"
  ]
 ]
}
const alt={workspace:'A temperature problem, typed work and an example with a number line. All three assignment actions sit together.',
 '03-1':'A temperature problem starting at 7°F beside a worked example starting at 6°F and a number line.',
 '04-1':'YY Buddy wearing cat ears and a pink heart shirt beside the headwear picker.',
 '04-0':'Sample class rewards at ten-point intervals, from choosing a sticker at 10 points to choosing a class game at 60.',
 '05-0':'A corgi at a bowling alley, partly colored, beside a rise from −11°F to 8°F.',
 '05-1':'A partly revealed cartoon face beside an elevator problem. The answer is 37 feet.',
 '06-1':'Class timer, team score and rewards beside a 21-degree drop from 7°F.',
 '07-2':'A Walmart and Target marker comparison with the table, unit prices, and $25 savings for 250.',
 '09-1':'A student calculates 7 minus 21 and then the rise needed to get back to zero.',
 '10-0':'Single Digital Assignment, Worksheet Generator and Differentiated Assignment.',
 '10-2':'Question counts across one through five stars, totaling thirteen questions.',
 '11-2':'Three difficulty mixes with question counts and weights for Ready, Heat-Up and Full Speed.',
 '12-1':'YY Buddies with different point totals and controls for groups, class and rewards.',
 '13-0':'Assessment creation form with class, dates and settings.',
 '13-1':'Read aloud, zoom and highlighter are enabled in Student tools.',
 '13-2':'Temperature changes assessment with two submitted responses and a class filter.',
 '14-0':'The same question received 3 and 19. The correct increase was 19 degrees.',
 '14-1':'Teacher feedback asks how far it is from negative eleven to zero, then to eight. The revised answer is 19.',
 '15-0':'A gallery of coloring pages including the corgi bowling scene.',
 '15-1':'Pixel Quest upload screen for a teacher-selected picture.',
 s01:'Grade 7 is available and three additional courses are planned.',s03:'Unit 4 lessons and Better Buy project.',s04:'Problem type selection for comparing unit rates.',
 s06:'Unit rate problem, workspace, separate answer box and an example.',s07:'A printable worksheet with five unit rate problems.',
 s08:'Red Ready, yellow Heat-Up and green Full Speed choices.',s09:'A shared score of 36 with stars, a timer and reward goals.',
 s13:'A comic about sharing 36 muffins with the scene selector alongside.',s15:'A playground plan with a fountain, slide, swings and cherry tree.',
 s21:'Assessment Studio list showing multiple unit tests and their status.',s22:'A proportion and scratch work showing 4x equals 36.',
 s25:'The assignment dashboard with subject tabs and three current tasks.',s26:'YY Buddy wearing a straw hat and blue shirt.',
 attempt:'Gradebook with the attempt selector expanded for Student A.',calendar:'Snowy December calendar with an equation in each square.',
 roles:'Officer, Professor and Hacker role choices.',city:'Aerial view of the city of Geotopia.',suspects:'A suspect board connected to geometry clues.',treasure:'The seven treasure pieces linked to the Lost Treasure geometry tasks.',
 turn:'Two players in midgame. O has two marks across the middle and X is answering.',move:'X blocks the middle row. Player 2 is now answering.',
 tabs:'Curriculum, Roster, Grades, Assessment, YY, Notifications and Student view tabs.'
}
Object.assign(sizes,{maker193:[1384,780],finish193:[650,438],dash193:[1440,930]})
Object.assign(alt,{maker193:'YY Buddy wearing a straw hat beside the headwear collection.',finish193:'Excellent! Assignment complete. A happy YY Buddy offers the Daily Challenge.',dash193:'Student dashboard with three current assignments, one late assignment, projects, assessments and 125 YY Points.'})
function picture(k){
 const [w,h]=sizes[k]
 return `<img class="capture" width="${w}" height="${h}" src="/tour/assets/${k}.webp" loading="${k==='01-0'?'eager':'lazy'}" alt="${alt[k]||''}">`
}
const temp='The temperature was 7°F before dropping 21°F overnight. How many degrees must it rise to reach 0°F?'
const rise='The temperature outside a cabin was −11°F before sunrise. By lunchtime, it reached 8°F. How many degrees did it increase?'
const answer=(key,unit,action='Check answer')=>`<form class="solve" data-problem="${key}"><label>Answer <input type="text" inputmode="decimal" aria-label="Answer in ${unit}" maxlength="12" autocomplete="off"> ${unit}</label><button>${action}</button><output aria-live="polite"></output></form>`

Object.assign(alt,{"lessons":"Grade 7 Unit 4 with eight lessons, Assessment Studio and Better Buy.","six":"Six unit rate problems. Two one-star, one two-star, two three-star and one four-star problem.","notices":"Late Submissions with a four-day filter, summary link, sample submissions and scores.","assess":"Assessment Studio with draft, closed and open assessments.","buddies":"A teacher’s YY panel with ten fictional students and scores between 2 and 20.","assignway":"Choose digital, print, differentiated, game or comic activities.","gradebook":"Gradebook with sample students, assignments, grades and missing work.","poster":"Better Buy poster comparing Jordan and Elena’s pencil prices at Amazon and Target.","board":"Boards Up class score, 36 points toward a class reward.","desk":"Current and late assignments on the student dashboard.","comicstrip":"A student turns a muffin problem into a comic.","playground":"A playground design with a fountain and swings.","month":"A December calendar with equations to solve."})
for(const k of ["lessons","six","notices","assess","buddies","assignway","gradebook","poster","board","desk","comicstrip","playground","month","wides08","wide11-2","wide13-0","wide13-1","wide13-2","wide14-0","wide14-1","wide15-0","wide15-1","wideattempt","wideturn","wides22","wideworkspace","widetreasure","wide05-0","wide05-1","widemaker193","wides07","wide04-0"]){sizes[k]=[1440,810];if(k.startsWith("wide"))alt[k]=alt[k.slice(4)]}
