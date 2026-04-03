let position = 50;
let streakA = 0;
let streakB = 0;
let round = 0;

// SOAL MUDAH (1–15)
const easy = [
  {q:"ꦲ", options:["ha","na","ca","ra"], correct:"ha"},
  {q:"ꦤ", options:["na","ka","ta","ra"], correct:"na"},
  {q:"ꦕ", options:["ca","sa","ra","da"], correct:"ca"},
  {q:"ꦫ", options:["ra","la","wa","ya"], correct:"ra"},
  {q:"ꦏ", options:["ka","ga","pa","ba"], correct:"ka"},
  {q:"ꦢ", options:["da","ta","sa","pa"], correct:"da"},
  {q:"ꦠ", options:["ta","da","na","ra"], correct:"ta"},
  {q:"ꦱ", options:["sa","ha","la","wa"], correct:"sa"},
  {q:"ꦮ", options:["wa","ya","ra","la"], correct:"wa"},
  {q:"ꦭ", options:["la","ra","wa","ya"], correct:"la"}
];

// SOAL SULIT (16+)
const hard = [
  {q:"ꦧꦸ", options:["ba","bu","bi","bo"], correct:"bu"},
  {q:"ꦱꦶ", options:["sa","si","su","se"], correct:"si"},
  {q:"ꦤꦺ", options:["na","ni","ne","no"], correct:"ne"},
  {q:"ꦏꦸ", options:["ka","ku","ki","ke"], correct:"ku"},
  {q:"ꦢꦶ", options:["da","di","du","de"], correct:"di"},
  {q:"ꦫꦺ", options:["ra","re","ri","ru"], correct:"re"},
  {q:"ꦱꦸ", options:["sa","su","si","se"], correct:"su"}
];

function nextRound(){
  round++;

  let pool = round <= 15 ? easy : hard;

  let qA = pool[Math.floor(Math.random()*pool.length)];
  let qB = pool[Math.floor(Math.random()*pool.length)];

  render("A", qA);
  render("B", qB);
}

function render(team, q){
  document.getElementById("q"+team).innerHTML = q.q;

  let area = document.getElementById("a"+team);
  area.innerHTML = "";

  q.options.forEach(opt=>{
    let btn = document.createElement("button");
    btn.textContent = opt;

    btn.onclick = ()=>{
      check(team, opt, q.correct);
    };

    area.appendChild(btn);
  });
}

function check(team, ans, correct){

  if(ans === correct){
    if(team==="A"){
      streakA++; streakB=0; position-=10;
    } else {
      streakB++; streakA=0; position+=10;
    }
    document.getElementById("result").textContent="✅ Benar!";
  } else {
    streakA=0; streakB=0;
    document.getElementById("result").textContent="❌ Salah!";
  }

  document.getElementById("marker").style.left = position + "%";

  if(streakA===3){
    alert("🏆 Tim A MENANG!");
    location.reload();
  }
  if(streakB===3){
    alert("🏆 Tim B MENANG!");
    location.reload();
  }

  setTimeout(nextRound, 1000);
}

// START
nextRound();