/* ---------- Dere archetype definitions ---------- */
const DERES = {
  deredere: {name:"Deredere", jp:"デレデレ", emoji:"😊", color:"#ff7eb6",
    blurb:"Pure, warm, and openly affectionate. You wear your heart on your sleeve and shower the people you love with sincere kindness — no games, no walls, just sunshine.",
    traits:["Cheerful","Openly loving","Sincere","Optimistic"]},
  tsundere: {name:"Tsundere", jp:"ツンデレ", emoji:"😤", color:"#ff5d6c",
    blurb:"Prickly on the outside, mushy on the inside. You hide affection behind insults and denial — \"It's not like I like you or anything!\" — but you care more deeply than you'll ever admit.",
    traits:["Hot & cold","Defensive","Secretly soft","Proud"]},
  kuudere: {name:"Kuudere", jp:"クーデレ", emoji:"😐", color:"#5db2ff",
    blurb:"Cool, calm, and seemingly emotionless — but it's a quiet shell over real warmth. You rarely show feelings outright, yet the people close to you know your loyalty runs deep.",
    traits:["Composed","Reserved","Loyal","Stoic"]},
  dandere: {name:"Dandere", jp:"ダンデレ", emoji:"😶", color:"#9b8cff",
    blurb:"Shy and quiet around strangers, but you bloom around the people you trust. Beneath the silence is a sweet, talkative soul waiting for someone safe to open up to.",
    traits:["Shy","Gentle","Soft-spoken","Devoted"]},
  yandere: {name:"Yandere", jp:"ヤンデレ", emoji:"🔪", color:"#e84d8a",
    blurb:"Sweet love taken to an obsessive extreme. Your devotion is absolute and your jealousy fierce — you'd do almost anything for the one you love. Intense, possessive, unforgettable.",
    traits:["Obsessive","Possessive","Devoted","Intense"]},
  himedere: {name:"Himedere", jp:"ヒメデレ", emoji:"👑", color:"#ffba49",
    blurb:"You want to be treated like royalty — because obviously you deserve it. Behind the demands for admiration is someone who loves attention and gives loyalty to those who adore you.",
    traits:["Regal","Demanding","Attention-loving","Confident"]},
  kamidere: {name:"Kamidere", jp:"カミデレ", emoji:"⚡", color:"#c77dff",
    blurb:"You carry yourself like a god among mortals. Supremely confident, proud, and convinced you're always right — affection, on your terms, is a gift bestowed from on high.",
    traits:["Arrogant","Superior","Commanding","Self-assured"]},
  sadodere: {name:"Sadodere", jp:"サドデレ", emoji:"😈", color:"#b14dff",
    blurb:"You show love through teasing and torment — playfully cruel, you adore the reactions you provoke. Affection and mischief are the same thing to you.",
    traits:["Teasing","Playful","Mischievous","Dominant"]},
  bakadere: {name:"Bakadere", jp:"バカデレ", emoji:"🥴", color:"#4dd6c4",
    blurb:"Lovable, clumsy, and a little airheaded. You trip over your own feet and miss the obvious, but your earnest, goofy heart makes everyone adore you anyway.",
    traits:["Clumsy","Goofy","Earnest","Carefree"]},
};
const KEYS = Object.keys(DERES);

/* ---------- Questions ----------
   Each option carries a weight map: dere -> points (typically 0-3). */
const QUESTIONS = [
  {q:"Your crush says hi to you in the hallway. You...",
   a:[
     {t:"Beam and say hi back, maybe a little too enthusiastically.",w:{deredere:3,bakadere:1}},
     {t:"Mumble \"...h-hey\" and stare at the floor.",w:{dandere:3,tsundere:1}},
     {t:"Snap \"What do YOU want?\" then internally panic.",w:{tsundere:3}},
     {t:"Give a cool nod. No need to make a scene.",w:{kuudere:3,kamidere:1}},
   ]},
  {q:"How do you feel when your favorite person talks to someone else?",
   a:[
     {t:"Happy they have friends! The more love the better.",w:{deredere:3}},
     {t:"A quiet sting, but I keep it to myself.",w:{kuudere:2,dandere:1,tsundere:1}},
     {t:"I tease them about their 'new bestie' relentlessly.",w:{sadodere:3,tsundere:1}},
     {t:"I need to know exactly who, why, and for how long.",w:{yandere:3,himedere:1}},
   ]},
  {q:"Pick your ideal way to spend time with someone you love:",
   a:[
     {t:"Cuddling and telling them how much they mean to me.",w:{deredere:3}},
     {t:"Sitting quietly together, no words needed.",w:{kuudere:2,dandere:2}},
     {t:"Being pampered and adored while they dote on me.",w:{himedere:3,kamidere:1}},
     {t:"Watching them squirm as I tease them mercilessly.",w:{sadodere:3}},
   ]},
  {q:"Someone insults the person you care about. You...",
   a:[
     {t:"Calmly shut it down with a cold, cutting remark.",w:{kuudere:2,kamidere:2}},
     {t:"Get loudly furious — how DARE they!",w:{tsundere:2,himedere:2}},
     {t:"Smile sweetly... and quietly plan their downfall.",w:{yandere:3,sadodere:1}},
     {t:"Tear up and defend them with a wobbly voice.",w:{dandere:2,deredere:2}},
   ]},
  {q:"How do you usually express that you like someone?",
   a:[
     {t:"I just tell them. Directly and often.",w:{deredere:3,himedere:1}},
     {t:"I deny it aggressively and act annoyed by them.",w:{tsundere:3}},
     {t:"I do small kind things but never say it out loud.",w:{kuudere:2,dandere:2}},
     {t:"I tease and provoke them until they notice me.",w:{sadodere:3,tsundere:1}},
   ]},
  {q:"Your love interest is 30 minutes late and not answering texts.",
   a:[
     {t:"No worries, they'll show up. I trust them.",w:{deredere:2,kuudere:2}},
     {t:"Annoyed, but I'd never admit I was waiting.",w:{tsundere:3}},
     {t:"I've already checked their location, socials, and last seen.",w:{yandere:3}},
     {t:"They'd better have a good reason for keeping ME waiting.",w:{himedere:2,kamidere:2}},
   ]},
  {q:"At a party full of strangers, you're most likely to...",
   a:[
     {t:"Make friends with everyone in the room.",w:{deredere:3,bakadere:1}},
     {t:"Hide in a corner until someone I know arrives.",w:{dandere:3}},
     {t:"Observe coolly from the sidelines.",w:{kuudere:3}},
     {t:"Expect to be the center of attention.",w:{himedere:2,kamidere:2}},
   ]},
  {q:"Be honest — how clumsy are you?",
   a:[
     {t:"I trip over flat ground and forget my own keys hourly.",w:{bakadere:3}},
     {t:"A bit scattered, but my heart's in the right place.",w:{bakadere:2,deredere:1,dandere:1}},
     {t:"Graceful and composed, always.",w:{kuudere:2,himedere:1,kamidere:1}},
     {t:"Calculated. I don't make mistakes.",w:{kamidere:2,yandere:1}},
   ]},
  {q:"What's your relationship to being 'in charge'?",
   a:[
     {t:"I'm the leader, naturally. Others should follow.",w:{kamidere:3,himedere:1}},
     {t:"I love the spotlight and being adored as #1.",w:{himedere:3}},
     {t:"I'd rather quietly support from behind.",w:{dandere:2,kuudere:1,deredere:1}},
     {t:"I control through teasing and keeping people on their toes.",w:{sadodere:3}},
   ]},
  {q:"How would your friends describe your affection?",
   a:[
     {t:"Warm, generous, impossible to doubt.",w:{deredere:3}},
     {t:"Confusing — you push people away then pull them close.",w:{tsundere:3}},
     {t:"Subtle. You have to know them to feel it.",w:{kuudere:3,dandere:1}},
     {t:"A little scary, honestly. Intense.",w:{yandere:3}},
   ]},
  {q:"Your ideal confession scene looks like:",
   a:[
     {t:"A sweet, heartfelt speech under cherry blossoms.",w:{deredere:3}},
     {t:"Shoving a love letter at them and running away.",w:{tsundere:2,dandere:2}},
     {t:"They confess to ME — as they should.",w:{himedere:2,kamidere:2}},
     {t:"I already decided we're together. They'll understand.",w:{yandere:3}},
   ]},
  {q:"When you're hurt by someone you love, you...",
   a:[
     {t:"Talk it out openly and forgive easily.",w:{deredere:3}},
     {t:"Act like it's fine while clearly sulking.",w:{tsundere:3}},
     {t:"Go silent and emotionally withdraw.",w:{kuudere:3,dandere:1}},
     {t:"Make them regret it — playfully or otherwise.",w:{sadodere:2,yandere:2}},
   ]},
  {q:"Pick a weapon... metaphorically. Your 'love language' tool:",
   a:[
     {t:"Open arms and a warm hug.",w:{deredere:3}},
     {t:"A sharp tongue and a blush.",w:{tsundere:3}},
     {t:"A knowing, teasing smirk.",w:{sadodere:3}},
     {t:"...let's not talk about what's behind my back.",w:{yandere:3}},
   ]},
  {q:"How important is it that people admire you?",
   a:[
     {t:"Very. I deserve to be treated like a prince/princess.",w:{himedere:3}},
     {t:"Admiration is for lesser beings to give the superior.",w:{kamidere:3}},
     {t:"I don't really need it — I just want to love and be loved.",w:{deredere:2,dandere:1,kuudere:1}},
     {t:"I'd rather be needed by ONE person, completely.",w:{yandere:2,tsundere:1}},
   ]},
  {q:"Final question — what scares you most in love?",
   a:[
     {t:"That I'll come on too strong and overwhelm them.",w:{deredere:2,yandere:1}},
     {t:"That they'll find out how much I actually care.",w:{tsundere:3}},
     {t:"Being seen before I'm ready — too much exposure.",w:{dandere:2,kuudere:2}},
     {t:"Losing them to someone else. I couldn't allow it.",w:{yandere:3}},
   ]},
];

/* ---------- State ---------- */
let current = 0;
let answers = []; // index per question

const $ = (id) => document.getElementById(id);

/* ---------- Init intro chips ---------- */
$('intro-types').innerHTML =
  KEYS.map(k=>`<span class="tag">${DERES[k].emoji} ${DERES[k].name}</span>`).join('');

function start(){
  current = 0; answers = [];
  $('intro').classList.add('hidden');
  $('results').classList.add('hidden');
  $('quiz').classList.remove('hidden');
  render();
}
function restart(){
  $('results').classList.add('hidden');
  $('intro').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}

function render(){
  const q = QUESTIONS[current];
  $('qmeta').textContent = `Question ${current+1} of ${QUESTIONS.length}`;
  $('qtext').textContent = q.q;
  $('progress').style.width = (current/QUESTIONS.length*100)+'%';
  const opts = $('opts');
  opts.innerHTML = '';
  q.a.forEach((opt,i)=>{
    const b = document.createElement('button');
    b.className = 'opt' + (answers[current]===i ? ' selected' : '');
    b.textContent = opt.t;
    b.onclick = ()=>choose(i);
    opts.appendChild(b);
  });
  $('backBtn').disabled = current===0;
}

function choose(i){
  answers[current] = i;
  if(current < QUESTIONS.length-1){ current++; render(); }
  else finish();
}
function back(){ if(current>0){ current--; render(); } }

function finish(){
  const scores = {}; KEYS.forEach(k=>scores[k]=0);
  answers.forEach((ai,qi)=>{
    const w = QUESTIONS[qi].a[ai].w;
    for(const k in w) scores[k]+= w[k];
  });
  const sum = KEYS.reduce((s,k)=>s+scores[k],0) || 1;
  const pct = {}; KEYS.forEach(k=> pct[k] = Math.round(scores[k]/sum*1000)/10);
  const ranked = [...KEYS].sort((a,b)=> scores[b]-scores[a]);
  showResults(ranked, pct);
}

function showResults(ranked, pct){
  $('quiz').classList.add('hidden');
  $('results').classList.remove('hidden');
  const top = ranked[0];
  const d = DERES[top];
  $('r-emoji').textContent = d.emoji;
  $('r-name').textContent = d.name;
  $('r-jp').textContent = `${d.jp}  ·  ${pct[top]}% match`;
  $('r-blurb').textContent = d.blurb;
  $('r-traits').innerHTML = d.traits.map(t=>`<span class="tag">${t}</span>`).join('');

  const max = Math.max(...KEYS.map(k=>pct[k]),1);
  const rows = ranked.map(k=>{
    const w = (pct[k]/max*100).toFixed(1);
    return `<div class="bar-row">
      <div class="bar-label"><span class="bar-emoji">${DERES[k].emoji}</span>${DERES[k].name}</div>
      <div class="bar-track"><div class="bar-fill" data-w="${w}" style="background:${DERES[k].color}"></div></div>
      <div class="bar-pct">${pct[k]}%</div>
    </div>`;
  }).join('');
  $('chart').innerHTML = `<h3>Your Dere Breakdown</h3>${rows}`;

  const second = ranked[1];
  $('r-secondary').innerHTML =
    `Your dominant blend: <strong>${DERES[top].name}</strong> with a streak of <strong>${DERES[second].name}</strong> ${DERES[second].emoji}`;

  requestAnimationFrame(()=>{ setTimeout(()=>{
    document.querySelectorAll('.bar-fill').forEach(el=> el.style.width = el.dataset.w+'%');
  },60); });

  window.scrollTo({top:0,behavior:'smooth'});
}

/* ---------- Wire up buttons (no inline handlers) ---------- */
document.addEventListener('click', (e)=>{
  const act = e.target.getAttribute && e.target.getAttribute('data-action');
  if(act === 'start') start();
  else if(act === 'back') back();
  else if(act === 'restart') restart();
});
