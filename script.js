let stats = {prompts:0, jerk:0, rare:0, omega:0};
let footerTaps = 0;
let footerTimer = null;

function sfx(freq){
  const ctx=new(window.AudioContext||window.webkitAudioContext)();
  const o=ctx.createOscillator();
  const g=ctx.createGain();
  o.type="square";o.frequency.value=freq;
  g.gain.value=.18;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.25);
  o.connect(g);g.connect(ctx.destination);
  o.start();o.stop(ctx.currentTime+.25);
}

function fx(char){
  const d=document.createElement("div");
  d.textContent=char;
  d.style.left=Math.random()*100+"%";
  d.style.top="0%";
  document.getElementById("fx-layer").appendChild(d);
  setTimeout(()=>d.remove(),2600);
}

function setTheme(theme){
  document.body.className=theme;
  sfx(300);
}

/* Prompt decks */
const basePrompts=[
 "Sip if your favorite food was dessert!",
 "Everyone shout a food—slowest sips!",
 "Swap seats with someone—last one sips!",
 "Dad tax: Dad picks someone to sip.",
 "Gobble dramatically! Best gobble wins.",
 "Touch the floor! Last one sips.",
 "If your soda is orange or fruit, sip.",
 "Find someone wearing red and high-five them.",
 "Smile! Last one to smile sips.",
 "Say one thing you're thankful for."
];

const jerkDeck=[
 "The Jerk points at someone—they sip.",
 "The Jerk commands a turkey noise.",
 "The Jerk forces two to swap sodas.",
 "The Jerk demands a 5-sec story.",
 "The Jerk sets a forbidden word!"
];

const rareDeck=[
 "⭐ GOLD: Everyone toast their soda!",
 "⭐ GOLD: Immune for 1 round!",
 "⭐ GOLD: Compliment someone—if they smile, sip.",
 "⭐ GOLD: Rotate seats clockwise!",
 "⭐ GOLD: Dad gets to skip any rule."
];

function nextPrompt(){
  sfx(520);
  fx("🦃");fx("🍂");fx("🥤");
  stats.prompts++;
  updateStats();
  document.getElementById('mode').textContent="Next Prompt";
  document.getElementById('prompt').textContent =
    basePrompts[Math.floor(Math.random()*basePrompts.length)];
}

function jerkPower(){
  sfx(260);
  fx("🔥");fx("🦃");
  stats.jerk++;
  updateStats();
  document.getElementById('mode').textContent="The Jerk";
  document.getElementById('prompt').textContent =
    jerkDeck[Math.floor(Math.random()*jerkDeck.length)];
}

function rarePrompt(){
  sfx(900);
  for(let i=0;i<15;i++)fx("⭐");
  stats.rare++;
  updateStats();
  document.getElementById('mode').textContent="Gold Prompt";
  document.getElementById('prompt').textContent =
    rareDeck[Math.floor(Math.random()*rareDeck.length)];
}

function omegaBurst(){
  sfx(700);sfx(420);sfx(900);
  for(let i=0;i<40;i++)fx("💥");
  for(let i=0;i<25;i++)fx("🦃");
  stats.omega++;
  updateStats();
  document.getElementById('mode').textContent="OMEGA";
  document.getElementById('prompt').textContent =
    "THE NIGHTMARE OMEGA HAS BEEN UNLEASHED.";
}

/* Dad panel */
function footerTap(){
  footerTaps++;
  if(footerTimer){clearTimeout(footerTimer);}
  footerTimer=setTimeout(()=>{footerTaps=0;},1000);
  if(footerTaps>=4){
    footerTaps=0;
    togglePanel();
  }
}

function togglePanel(){
  const p=document.getElementById("dad-panel");
  const hidden=p.classList.contains("hidden");
  if(hidden){p.classList.remove("hidden");sfx(240);}
  else{p.classList.add("hidden");sfx(200);}
  updateStats();
}

function updateStats(){
  document.getElementById("stat-prompts").textContent=stats.prompts;
  document.getElementById("stat-jerk").textContent=stats.jerk;
  document.getElementById("stat-rare").textContent=stats.rare;
  document.getElementById("stat-omega").textContent=stats.omega;
}

function resetStats(){
  stats={prompts:0,jerk:0,rare:0,omega:0};
  updateStats();
  sfx(180);
}
