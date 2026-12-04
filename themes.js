/* Visuelle temaer (udseende). Hvert emne har et standardtema, men du kan vælge et andet i opsætningen.
   vars    = farver og skrifttyper (CSS-variabler)
   fx      = baggrundseffekt: snow, confetti, stars, bokeh, pixels, dust, bubbles
   ornament = emoji i hjørnet af spørgsmålskortet · garland = emojis over titlen
   greet   = hilsen på slutskærmen */
window.QUIZ_SKINS = {
  jul: {name:{da:'Jul',en:'Christmas'}, fx:{type:'snow',colors:['#ffffff']}, ornament:'🎀', garland:'🎄🎅🎁⛄🔔🦌🍪⭐',
    greet:{da:'Glædelig jul!',en:'Merry Christmas!'},
    vars:{bg1:'#0d3227',bg2:'#071d17',glow:'#1d5e47',accent:'#c8203a',accent2:'#de3a53',accentSh:'#7d0f22',hi:'#f2c14e',hiInk:'#3a2a00',
      paper:'#fbf7ee',paperInk:'#23201b',ribbon:'#c8203a',dash:'#dccfae',cat:'#7a6a45',hint:'#8a6412',ansBg:'#fff1c9',title:'Fredoka'}},
  quiz: {name:{da:'Quizaften',en:'Quiz night'}, fx:{type:'confetti',colors:['#ff5a5f','#ffd166','#06d6a0','#4cc9f0','#b388ff']}, ornament:'⭐', garland:'🧠❓💡🎯🏆✨',
    greet:{da:'Godt kæmpet, alle sammen!',en:'Well played, everyone!'},
    vars:{bg1:'#1d2160',bg2:'#0c0e2e',glow:'#3a3fa0',accent:'#ff5a5f',accent2:'#ff7b7f',accentSh:'#a3262a',hi:'#ffd166',hiInk:'#3a2a00',
      paper:'#ffffff',paperInk:'#1c1f3a',ribbon:'#ff5a5f',dash:'#d7dbf5',cat:'#5a5f8a',hint:'#a3262a',ansBg:'#fff4d1',title:'Fredoka'}},
  biograf: {name:{da:'Biograf',en:'Cinema'}, fx:{type:'stars',colors:['#ffe9a8','#ffffff']}, ornament:'🎬', garland:'🎬🍿🎥🎞️⭐🎟️',
    greet:{da:'Rul rulleteksterne!',en:'Roll the credits!'},
    vars:{bg1:'#4a0c18',bg2:'#16040a',glow:'#7e1a2c',accent:'#d4a017',accent2:'#e8b62c',accentSh:'#7a5a05',hi:'#f5c542',hiInk:'#3a2a00',
      paper:'#fffaf0',paperInk:'#2a1a12',ribbon:'#9e1b32',dash:'#e6d3ad',cat:'#7a5a3a',hint:'#8a1d2e',ansBg:'#fff0c4',title:'Fredoka'}},
  koncert: {name:{da:'Koncert',en:'Concert'}, fx:{type:'bokeh',colors:['#ff3d9a','#3de8ff','#b388ff','#ffd166']}, ornament:'🎵', garland:'🎤🎸🥁🎹🎷🎶',
    greet:{da:'Tak for i aften – god musik!',en:'Thank you, good night!'},
    vars:{bg1:'#2a1048',bg2:'#0b0418',glow:'#5b1f8f',accent:'#ff3d9a',accent2:'#ff66b3',accentSh:'#9a1c5c',hi:'#3de8ff',hiInk:'#04262b',
      paper:'#ffffff',paperInk:'#1f1430',ribbon:'#ff3d9a',dash:'#e2d6f5',cat:'#6b4f8f',hint:'#9a1c5c',ansBg:'#e3fbff',title:'Fredoka'}},
  arcade: {name:{da:'Arkade',en:'Arcade'}, fx:{type:'pixels',colors:['#00d26a','#ffe600','#ff3d3d','#3d8bff']}, ornament:'🕹️', garland:'👾🕹️🎮🍄⭐💾',
    greet:{da:'GAME OVER – tak for spillet!',en:'GAME OVER – thanks for playing!'},
    vars:{bg1:'#141433',bg2:'#06060f',glow:'#2a2a6e',accent:'#00b85c',accent2:'#00d26a',accentSh:'#006b35',hi:'#ffe600',hiInk:'#2a2600',
      paper:'#f4f4f8',paperInk:'#141433',ribbon:'#00b85c',dash:'#c9c9e0',cat:'#4a4a7a',hint:'#a3161f',ansBg:'#fffbcc',title:'Press Start 2P'}},
  museum: {name:{da:'Museum',en:'Museum'}, fx:{type:'dust',colors:['#f4e6c4']}, ornament:'🏛️', garland:'🏛️📜🗿⚱️🏺🗝️',
    greet:{da:'Tak for besøget i museet!',en:'Thank you for visiting the museum!'},
    vars:{bg1:'#30363d',bg2:'#15181c',glow:'#4b5560',accent:'#b5523b',accent2:'#c9664e',accentSh:'#6e2c1d',hi:'#d9b76e',hiInk:'#2f2410',
      paper:'#f4ecd8',paperInk:'#2b2418',ribbon:'#b5523b',dash:'#d8c7a0',cat:'#6f5d3c',hint:'#7a3a28',ansBg:'#fbf1d4',title:'Cinzel'}},
  pub: {name:{da:'Pub',en:'Pub'}, fx:{type:'bubbles',colors:['rgba(255,214,120,.9)']}, ornament:'🍺', garland:'🍺🍻🥨🎯🍺🍻',
    greet:{da:'Skål og tak for i aften!',en:'Cheers and thanks!'},
    vars:{bg1:'#3d2616',bg2:'#170d06',glow:'#6b4220',accent:'#d9830b',accent2:'#ee9a22',accentSh:'#7a4806',hi:'#ffd27a',hiInk:'#3a2400',
      paper:'#fff8e7',paperInk:'#2b1d10',ribbon:'#8a4b12',dash:'#ead6aa',cat:'#7a5a30',hint:'#8a4b12',ansBg:'#fff0c9',title:'Fredoka'}},
  kontor: {name:{da:'Kontor',en:'Office'}, fx:{type:'dust',colors:['#bfe6ff']}, ornament:'📎', garland:'🗂️📄📎🖇️💼✅',
    greet:{da:'Tak for spillet – nu tilbage til sagerne!',en:'Thanks – now back to the cases!'},
    vars:{bg1:'#0f3a4f',bg2:'#061a24',glow:'#1d6280',accent:'#1f7aec',accent2:'#3d8ff5',accentSh:'#0e4796',hi:'#ffd166',hiInk:'#3a2a00',
      paper:'#ffffff',paperInk:'#122230',ribbon:'#1f7aec',dash:'#cfdde8',cat:'#4a6478',hint:'#0e4796',ansBg:'#fff4d1',title:'Fredoka'}}
};
