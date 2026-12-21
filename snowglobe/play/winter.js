// 하늘 위쪽과 아래쪽 색, 눈의 개수, 옆바람, 낙하 속도
const winterSky = {
  기쁨: ["#302059","#ffad58", 105,  4, 14],
  슬픔: ["#08235c","#71bbee", 114, -3, 11],
  화남: ["#471539","#ff5741", 149,-65, 42],
  불안: ["#241350","#b56ab7", 140, 21, 22],
  평온: ["#071845","#499cbe",  92,  2, 10]
};

function drawWinter(kind, t, swirl) {
  const ctx = drawingContext;
  ctx.save();
  ctx.scale(2,2);
  layer("room");
  candle(43,161,t);
  candle(79,193,t+1.4);
  // 창가 전구
  for (let i=0;i<8;i++) {
    let x=8+i*19, y=32-x*.18+4*cos(i*1.5);
    if (sin(t*1.7+i)>.35) {
      halo(x,y,10,"#ffea7a6a");
      halo(447-x,y,10,"#ffea7a6a");
    }
  }
  const [topColor, horizon] = winterSky[kind];

  // 유리 안쪽에만 날씨를 그린다.
  ctx.save();
  ctx.beginPath();
  ctx.arc(224,127,119,0,TWO_PI);
  ctx.clip();
  const skyColor = ctx.createLinearGradient(0,8,0,149);
  skyColor.addColorStop(0,topColor);
  skyColor.addColorStop(1,horizon);
  pixelRect(101,5,246,246,skyColor);

  if (kind === "평온") aurora(t);
  randomSeed(25);
  for (let i=0;i<105;i++) {
    let x = random(110,337), y = random(10,124);
    let bright = sin(t*2+i) > .86;
    if (bright && (kind==="기쁨" || i%6===0)) sparkle(x,y,"#ffed91");
    else pixelRect(x,y,1,1,bright ? "#fff" : "#ffffff88");
  }
  const moonX = kind === "슬픔" ? 178 : 262;
  const moonY = kind === "화남" ? 47 : 59;
  halo(moonX,moonY,46,"#ffe3a782");
  disk(moonX,moonY,15,kind==="슬픔" ? "#d9f8ff" : "#ffda89");
  disk(moonX-1,moonY-1,14,"#fff8d7");
  if (kind === "불안") {
    for (let i=0;i<3;i++) {
      let y=(t*49+i*48)%144;
      for (let j=0;j<23;j++) pixelRect(292-1.6*y+i*27+j*1.6,y-j,2,1,j<3?"#fffdec":"#ffe5ff77");
    }
  }
  drawPlace(kind,t);
  snowflakes(kind,t,swirl);
  ctx.restore();
  layer("glass");
  if (sin(t*2)>.4) sparkle(138,45,"#fff");
  if (cos(t*2)>.6) sparkle(337,163,"#fff");
  ctx.restore();
}

function layer(id,x=0,y=0) {
  drawingContext.drawImage(el(id),round(x*2)/2,round(y*2)/2,448,292);
}

function halo(x,y,r,col) {
  const g = drawingContext.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);
  g.addColorStop(1,col.slice(0,7)+"00");
  pixelRect(x-r,y-r,r*2,r*2,g);
}

function candle(x,y,t) {
  const h = 15 + sin(t*6) + sin(t*9);
  halo(x,y-7,24+sin(5*t)*3,"#ffc13495");
  for (let i=0;i<h;i+=.5) {
    let w = 4.5*sqrt(i/h)*(1-i/h)*2;
    let dx = sin(4*t)*(i/h)**3*2;
    pixelRect(x+dx-w,y-i,2*w,.5,i>h*.78 ? "#ffb22f" : "#fff5a7");
    if(i<h*.6) pixelRect(x-w*.5,y-i,w,.5,"#fffde8");
  }
}

function snowflakes(kind,t,swirl) {
  const [, , count, wind, speed] = winterSky[kind];
  randomSeed(32);
  for(let i=0;i<count+200*swirl;i++){
    // 구슬을 누르면 눈이 위로 솟아 소용돌이치다가 천천히 가라앉는다.
    let a = i+t*4;
    let x = random(240)+wind*t+sin(t+i)*5+cos(a)*swirl*55;
    let y = random(240)+speed*t*random(.55,1.7)+(sin(a)*36-78)*swirl;
    x = 104+((x%240)+240)%240;
    y = 7+((y%240)+240)%240;
    let color = i%3===0 ? "#ffffff94" : "#fffef2";
    if (kind==="화남") {
      pixelRect(x+1,y-1,3,1,"#ffeddf77");
    }
    if (kind==="슬픔" && i%8===0) disk(x,y,1,color);
    else {
      let size = i%7===0 ? 1.5 : i%3===0 ? .5 : 1;
      pixelRect(x,y,size,size,color);
      if (i%19===0 && sin(t*3+i)>.42) sparkle(x,y,"#fffad7b0");
    }
  }
}

function aurora(t){
  for(let x=112;x<338;x++){
    let y=59+14*sin(x*.046+t*.5)+6*sin(x*.093+t);
    for(let i=0;i<16;i++){
      let alpha=(16-i)*.026*(1+.4*sin(x*.16+t));
      pixelRect(x,y-i*3,1,3,"rgba(59,255,176,"+alpha+")");
    }
  }
}

function sparkle(x,y,col){
  pixelRect(x-2,y,5,1,col);
  pixelRect(x,y-2,1,5,col);
}
function pixelRect(x, y, w, h, color) {
  drawingContext.fillStyle = color;
  drawingContext.fillRect(round(x*2)/2, round(y*2)/2, round(w*2)/2, round(h*2)/2);
}

function disk(x, y, r, color) {
  for (let i = -r; i <= r; i+=.5) {
    const half = round(2*sqrt(r*r-i*i))/2;
    pixelRect(x - half, y + i, 2 * half + .5, .5, color);
  }
}


// 손에 든 구슬과 방은 그대로 두고 그 안의 장소를 바꾼다.
function drawPlace(kind,t) {
  if (kind === "기쁨") {
    // 마켓 뒤의 관람차. 곤돌라는 회전해도 아래를 향한다.
    const cx = 204, cy = 86;
    for (let side of [-1,1]) pixelLine(cx,cy,cx+side*24,173,"#763340",5);
    for(let i=0;i<12;i++){
      const a = t*.23+i*PI/6;
      const x = cx+round(42*cos(a)), y = cy+round(42*sin(a));
      pixelLine(cx,cy,x,y,"#f4a86e",.5);
      pixelLine(x,y,cx+42*cos(a+PI/3),cy+42*sin(a+PI/3),"#fec054",.5);
      disk(cx+31*cos(a),cy+31*sin(a),1.25,"#fff4b1");
      pixelLine(x,y,cx+42*cos(a+PI/6),cy+42*sin(a+PI/6),"#ffbd43",2);
      pixelRect(x-5,y-1,11,10,"#612448");
      pixelRect(x-4,y,9,6,"#ffec95");
      pixelRect(x-6,y-2,13,3,i%2?"#d92f42":"#226460");
      pixelRect(x-4,y+6,9,4,i%2?"#eb3646":"#237066");
      pixelRect(x-.5,y,.75,6,"#a55742");
      pixelRect(x-5,y+5,10,1,"#774248");
      if(sin(t*3+i)>.5) sparkle(x,y,"#fffdd9");
    }
    disk(cx,cy,7,"#b3253e");
    disk(cx,cy,4,"#ffd45e");
    layer("market");
  } else if (kind === "슬픔") {
    layer("sea");
    for(let i=0;i<132;i++){
      let w=3+i*(.11+.075*sin(t*1.3));
      pixelRect(254-i,68-w,1,2*w,"rgba(255,230,134,"+(.45-i/300)+")");
    }
    disk(256,68,13,"#ffe59555");
    for (let i=0;i<45;i++) {
      let x=178+(20+i*.42)*sin(i*87+t*.19), y=140+i*1.48;
      pixelRect(x,y,4+3*sin(i+t*2),1,"#ebffffbc");
    }
    // 물결에 따라 흔들리는 작은 배
    layer("boat",6*sin(t*.41),sin(t*1.8));
  } else if (kind === "화남") {
    layer("train");
    let dx = 5*cos(t*.45), a = -5*t;
    for (let i=0;i<19;i++) {
      let age=(i*4+t*25)%76;
      let x=183+dx+age*1.6, y=90-age*.72+sin(i*4)*2;
      disk(x,y,3+floor(age/7),"rgba(255,221,196,"+(.5-age/152)+")");
    }
    layer("engine",dx);
    for(let j=0;j<68;j++){
      const half=2+j*.29;
      pixelRect(154+dx-j,116-half,1,2*half,"rgba(255,203,98,"+(.43-j/158)+")");
    }
    halo(155+dx,116,18,"#ffad3daa");
    const u=dx+5*cos(a), v=147+5*sin(a);
    pixelLine(202+u,v,248+u,v,"#ffd694",1.5);
    for(let x of [202,225,248])disk(x+u,v,1.5,"#fff1b2");
    for(let i=0;i<21;i++)pixelRect(110+(i*51+t*68)%226,160,4,1,"#6e3439");
  } else if (kind === "불안") {
    layer("tower");
    pixelRect(193,98,3,11,"#713243");
    pixelLine(194,107,194+13*sin(t*.33),107-13*cos(t*.33),"#311e3e",2);
    disk(194,107,2,"#b33532");
    let x=round(335-((t*16+80)%310)), y=round(50+7*sin(t*.9));
    layer("sprites",x,y);
    for (let j=0;j<16;j++) {
      if(sin(t*4+j)>.15)pixelRect(x+69+2*j,y+16+3*sin(j*8+t),1,1,"#ffef9e");
    }
  } else {
    for (let i=0;i<16;i++) {
      let y = (i*3+t*7)%48;
      disk(306+sin(y/9)*4+y*.22,95-y,2+y*.14,"rgba(255,237,229,"+(.17-y/284)+")");
    }
    layer("village");
    for (let i=0;i<5;i++) {
      let x=183+sin(t+i*4)*(10+i*4);
      sparkle(x,91+i*18,i%2?"#ffeb85":"#fffde5");
    }
    if (sin(t*3)>0) sparkle(183,63,"#fff");
  }
}

function pixelLine(x,y,u,v,col,size=1) {
  const steps = max(1,ceil(dist(x,y,u,v)));
  for(let i=0;i<=steps;i++) pixelRect(lerp(x,u,i/steps),lerp(y,v,i/steps),size,size,col);
}
