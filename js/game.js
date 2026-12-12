// "Bug Dash": jump over bugs, collect the 8 tokens to unlock each chapter of my story.
const stages = [
  ["Scratch","School","Scratch in school was where it all began. Snapping blocks together to make a game move was my first taste of coding."],
  ["Python","Self-study","After Scratch I moved on to Python, my first real text-based language."],
  ["C++","Self-study","C++ became my main language for olympiad problems, where speed and precision matter."],
  ["Silver, grade 9","RFO","My teachers encouraged me to enter the National Olympiad in Informatics. My first medal was silver."],
  ["Silver, grade 10","RFO","A second silver. Close, and it made me want gold even more."],
  ["Gold, grade 11","RFO","Gold in grade 11, after three years of practice, wrong answers and new friends along the way."],
  ["APIO 2025 and 2026","Asian-Pacific Olympiad","Two years at the Asian-Pacific Informatics Olympiad, against strong programmers from across the region."],
  ["ADA University","Computer Science","Now a first-year CS student at ADA University in Baku. The next chapter is still being written."]
];
const cv = document.getElementById("game"), c = cv.getContext("2d"), W = 800, G = 225;
const card = document.getElementById("card"), chips = document.getElementById("chips"), wrongEl = document.getElementById("wrong"), prog = document.getElementById("prog");
let s;
function reset(){ s = {st:"idle",dist:0,next:0,y:G-30,vy:0,bugs:[],tok:null,wrong:0,hit:0,t:0}; chips.innerHTML=""; wrongEl.textContent="0"; prog.textContent="0/8";
  card.innerHTML="<h2>Press Space, tap or click to start</h2><p>Jump over the bugs. Grab each glowing token to unlock the next chapter of my story.</p>"; }
function jump(){
  if (s.st==="idle") { s.st="run"; card.innerHTML="<h2>Go!</h2><p>Jump with Space, Up arrow, or tap.</p>"; }
  else if (s.st==="won") { reset(); s.st="run"; }
  if (s.st==="run" && s.y>=G-30) s.vy=-13;
}
addEventListener("keydown", e => { if (e.code==="Space"||e.code==="ArrowUp"){ e.preventDefault(); jump(); }});
cv.addEventListener("pointerdown", jump);
function update(){
  if (s.st!=="run") return;
  const sp = 5 + s.next*0.3; s.t++; s.dist+=sp; s.vy+=0.65; s.y+=s.vy;
  if (s.y>=G-30){ s.y=G-30; s.vy=0; }
  if (s.hit>0) s.hit--;
  s.bugs.forEach(b=>b.x-=sp); s.bugs = s.bugs.filter(b=>b.x>-40);
  const last = s.bugs[s.bugs.length-1];
  if ((!last || last.x < W-300-Math.random()*200) && !(s.tok && s.tok.x>W-160)) s.bugs.push({x:W+30});
  if (!s.tok && s.dist >= (s.next+1)*900) s.tok={x:W+40};
  if (s.tok){ s.tok.x-=sp; if (s.tok.x<-30) s.tok.x=W+40; }
  for (const b of s.bugs) if (!s.hit && b.x-13<108 && b.x+13>80 && s.y+30>G-28){ s.wrong++; s.hit=45; s.bugs=s.bugs.filter(o=>o!==b); wrongEl.textContent=s.wrong; break; }
  if (s.tok && Math.abs(s.tok.x-94)<30 && Math.abs((G-100)-(s.y+15))<32){
    const [n,sub,txt]=s.tok&&stages[s.next]; chips.insertAdjacentHTML("beforeend",`<li>${n}</li>`);
    card.innerHTML=`<h2>${n}</h2><p class="note">${sub}</p><p>${txt}</p>`;
    s.next++; s.tok=null; prog.textContent=`${s.next}/8`;
    if (s.next===8){ s.st="won"; card.insertAdjacentHTML("beforeend",`<p><b>Accepted!</b> All 8 chapters unlocked with ${s.wrong} wrong submission${s.wrong===1?"":"s"}. Press Space to play again.</p>`); }
  }
}
function draw(){
  c.clearRect(0,0,W,280); c.fillStyle="#fff"; c.fillRect(0,0,W,280);
  c.strokeStyle="#ece8ff"; c.lineWidth=1; for(let x=-(s.dist%40);x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,G);c.stroke();}
  c.fillStyle="#1b1340"; c.fillRect(0,G,W,6); c.fillStyle="#6b4eff"; c.fillRect(0,G+6,W,50);
  c.font="26px serif"; c.textAlign="center"; s.bugs.forEach(b=>c.fillText("🐛",b.x,G-2));
  if (s.tok){ c.fillStyle="#ffd23f"; c.strokeStyle="#1b1340"; c.lineWidth=3; c.beginPath(); c.arc(s.tok.x,G-100,17+Math.sin(s.t/8)*2,0,7); c.fill(); c.stroke(); c.fillStyle="#1b1340"; c.font="800 16px sans-serif"; c.fillText(s.next+1,s.tok.x,G-94); }
  if (!(s.hit>0 && Math.floor(s.hit/5)%2)){ c.fillStyle=s.hit>0?"#ff4d4d":"#ff8a3d"; c.strokeStyle="#1b1340"; c.lineWidth=3; c.beginPath(); c.roundRect(80,s.y,28,30,6); c.fill(); c.stroke();
    c.fillStyle="#1b1340"; c.fillRect(92,s.y+8,4,6); c.fillRect(100,s.y+8,4,6); }
  c.fillStyle="#1b1340"; c.font="700 16px sans-serif"; c.textAlign="left"; if (s.hit>0) c.fillText("Wrong Answer!",120,s.y-6);
}
function loop(){ update(); draw(); requestAnimationFrame(loop); }
reset(); loop();
