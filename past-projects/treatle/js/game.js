const $=id=>document.getElementById(id);
let step,dish;

//Dishes per dif level
const ROUNDS={
  easy:{easy:3, medium:2},
  medium:{medium:3, hard:2},
  hard:{medium:2, hard:3}
};

//Reset on tab close
//Only choose unselected/not already used dishes per session
const KEY="treatle-v2";
let state={used:[],best:{},round:null};
try{state={...state,...JSON.parse(sessionStorage.getItem(KEY))};}catch(e){}
function save(){
  try{sessionStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
}

//shuffle dish list
function shuffle(list){
  const a=[...list];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

//Iterator for n dishes of selected difficulty of until they are all done
function draw(level,n){
  const all=DISHES.filter(d=>d.difficulty===level).map(d=>d.name);
  const fresh=shuffle(all.filter(x=>!state.used.includes(x)));
  const picks=fresh.slice(0,n);
  const need=Math.min(n,all.length)-picks.length;
  if(need>0){
    state.used=state.used.filter(x=>!all.includes(x));
    picks.push(...shuffle(all.filter(x=>!picks.includes(x))).slice(0,need));
  }
  return picks;
}

const clean=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z ]/g," ").replace(/\b(a|an|the)\b/g," ").trim().replace(/\s+/g," ").replace(/s$/,"");

//Algorithm to allow for slight spelling errors in dish submission
function distance(a,b){
  let row=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){
    const next=[i];
    for(let j=1;j<=b.length;j++)
      next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]!==b[j-1]));
    row=next;
  }
  return row[b.length];
}

//photo zoom func
function photo(zoom){
  const box=document.createElement("div");
  box.className="photo"+(zoom?" zoom":"");
  const img=new Image();
  img.alt=zoom?"Extreme close-up of the mystery item":dish.name;
  img.onerror=()=>box.replaceWith("Missing photo: "+dish.image);
  img.src=dish.image;
  if(zoom){
    img.style.transform="scale("+(dish.zoom||5)+")";
    img.style.transformOrigin=dish.focus||"50% 50%";
  }
  box.append(img);
  return box;
}

//hint function to show
function showHint(){
  const [label,text]=dish.hints[step];
  const li=document.createElement("li");
  const b=document.createElement("b");
  b.textContent=label;
  li.append(b,document.createElement("br"),text||photo(true));
  $("hints").append(li);
  const n=5-step;
  $("left").textContent=n===1?"Last guess":n+" guesses left";
}

function show(screen){
  for(const id of ["menu","game","end"])$(id).hidden=id!==screen;
}

//Continue to show score for menu/keep score until tab is closed
function showMenu(){
  state.round=null;
  save();
  document.querySelectorAll("[data-level]").forEach(b=>{
    b.querySelector("small").textContent="High score: "+(state.best[b.dataset.level]||0);
  });
  show("menu");
}

//New Round start for new dish
function newRound(level){
  const queue=shuffle(Object.entries(ROUNDS[level]).flatMap(([tier,n])=>draw(tier,n)));
  state.round={level,queue,index:0,score:0,step:0,done:false};
  playDish();
}

//dish presentator for new round with show hint functionality
function playDish(){
  const r=state.round;
  dish=DISHES.find(d=>d.name===r.queue[r.index]);
  if(!dish)return showMenu();
  save();
  show("game");
  $("hints").replaceChildren();
  $("reveal").hidden=true;
  $("form").hidden=false;
  $("msg").textContent="";
  $("guess").value="";
  updateProgress();
  for(step=0;step<r.step;step++)showHint();
  showHint();
  $("guess").focus();
}

//Keep track of score
function updateProgress(){
  const r=state.round;
  $("progress").textContent="Dish "+(r.index+1)+" of "+r.queue.length+" · Score: "+r.score;
}

//Calc points based of total hints
function finish(won){
  const r=state.round;
  const points=won?5-step:0;
  r.score+=points;
  r.done=true;
  if(!state.used.includes(dish.name))state.used.push(dish.name);
  save();
  reveal(won,points);
}

//Reveal if won on x round and provide score
function reveal(won,points){
  const r=state.round;
  updateProgress();
  $("form").hidden=true;
  $("msg").textContent="";
  $("left").textContent=won?"Correct!":"Out of guesses.";
  $("title").textContent=dish.name;
  $("full").replaceChildren(photo(false));
  $("fact").textContent=points===undefined?"":"+"+points+(points===1?" point":" points");
  $("next").textContent=r.index+1<r.queue.length?"Continue":"See score";
  $("reveal").hidden=false;
  $("next").focus();
}

//Continue step in the r dishes if past number end with high score
function next(){
  const r=state.round;
  r.index++;
  r.step=0;
  r.done=false;
  if(r.index<r.queue.length)return playDish();
  const best=state.best[r.level]||0;
  const record=r.score>best;
  if(record)state.best[r.level]=r.score;
  save();
  $("score").textContent="You scored "+r.score+" out of "+r.queue.length*5+". "+(record?"New high score!":"High score: "+best);
  show("end");
}

//Calc for on submit logic
//If no text provided prompt for a response
$("form").onsubmit=e=>{
  e.preventDefault();
  const g=clean($("guess").value);
  if(!g){$("msg").textContent="Type a guess first.";return;}
  if(dish.answers.some(a=>distance(g,clean(a))<=(a.length>6?2:0)))return finish(true);
  if(step===4)return finish(false);
  $("msg").textContent="Not “"+$("guess").value.trim()+"”. Here’s another hint.";
  $("guess").value="";
  step++;
  state.round.step=step;
  save();
  showHint();
};
$("next").onclick=next;
$("quit").onclick=showMenu;
$("home").onclick=showMenu;
$("again").onclick=()=>newRound(state.round.level);
document.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>newRound(b.dataset.level));

//Keep state on tab reload until tab is closed
const r=state.round;
if(!r)showMenu();
else if(r.index>=r.queue.length){
  $("score").textContent="You scored "+r.score+" out of "+r.queue.length*5+".";
  show("end");
}else{
  playDish();
  if(r.done){reveal(false);$("left").textContent="Already played";}
}
