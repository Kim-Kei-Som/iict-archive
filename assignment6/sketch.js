// 1. 변수 설정
let scene = 0; // 0: 아파트 / 1: 교통 / 2: 학교
let moving = false;
let phase = 0;
let progress = 0;
let studentX = 222;
let studentY = 238;
let speedY = 0;
let paradeX = 0;
let arrived = false;
let animationFrame = 0;
let slidePeople = [];
let waterPeople = [];
let paperX = [];
let paperY = [];
let titleFont;
let myFont;
let infoFont;

// 2. 폰트 불러오기
function preload() {
  titleFont = loadFont("BlackHanSans-Regular.ttf");
  myFont = loadFont("NanumPenScript-Regular.ttf");
  infoFont = loadFont("NanumGothic-Regular.ttf");
}

// 3. 캔버스 설정
function setup() {
  createCanvas(1100, 720);
  textFont(infoFont);
  resetGame();
}

// 4. 장면 전환
function draw() {
  let currentScene = scene;
  animationFrame = animationFrame + 1;
  if (scene == 0) {
    drawApartment();
  } else if (scene == 1) {
    drawWater();
  } else {
    drawSchool();
  }
  drawHeader(currentScene);
}

// 5. 고층 건물
function drawTower(x, y, w, h, floors) {
  noStroke();
  fill(193, 185, 163);
  quad(x - 5, y + h + 5, x + w + 5, y + h + 5,
       x + w + 36, y + h - 12, x + 26, y + h - 12);
  fill(27, 51, 80);
  quad(x + w, y, x + w + 26, y - 15,
       x + w + 26, y + h - 15, x + w, y + h);
  fill(242, 234, 217);
  rect(x, y, w, h);
  let floorHeight = (h - 22) / floors;
  let windowWidth = (w - 36) / 4;
  for (let row = 0; row < floors; row++) {
    let wy = y + 10 + row * floorHeight;
    for (let col = 0; col < 4; col++) {
      let wx = x + 12 + col * windowWidth;
      fill(23, 55, 88);
      rect(wx, wy, windowWidth - 7, floorHeight - 8);
      fill(74, 119, 155);
      rect(wx + 3, wy + 2, 4, floorHeight - 12);
    }
    fill(215, 214, 202);
    rect(x + 8, wy + floorHeight - 7, w - 16, 2);
    if (row % 4 == 2) {
      fill(240, 137, 126);
      rect(x + 8, wy + floorHeight - 5, w - 16, 4);
    }
  }
  fill(255, 249, 232);
  rect(x, y, 6, h);
  rect(x + w - 7, y, 7, h);
  fill(221, 211, 190);
  rect(x, y + h - 8, w, 8);
  fill(38, 57, 76);
  quad(x + w, y + h - 8, x + w + 26, y + h - 23,
       x + w + 26, y + h - 15, x + w, y + h);
  fill(218, 207, 180);
  quad(x - 3, y - 2, x + w + 3, y - 2,
       x + w + 29, y - 17, x + 23, y - 17);
  fill(250, 243, 225);
  rect(x - 3, y - 2, w + 6, 7);
  fill(149, 158, 147);
  quad(x + w + 3, y - 2, x + w + 29, y - 17,
       x + w + 29, y - 10, x + w + 3, y + 5);
}

// 6. 아파트 장면
function drawApartment() {
  background(35, 99, 204);
  noStroke();
  fill(251, 245, 226);
  ellipse(753, 204, 126, 27);
  ellipse(795, 192, 59, 39);

  noStroke();
  fill(224, 215, 192);
  rect(0, 540, width, 130);
  fill(201, 195, 176);
  quad(0, 597, 380, 597, 620, 670, 0, 670);
  stroke(250, 245, 224);
  strokeWeight(2);
  for (let x = -250; x < 1450; x += 115) {
    line(550 + (x - 550) * 0.5, 540, x, 670);
  }
  line(0, 611, width, 611);
  line(0, 648, width, 648);

  drawTower(320, 151, 95, 409, 15);
  drawTower(447, 122, 146, 438, 16);
  fill(234, 228, 211);
  quad(619, 226, 906, 206, 906, 223, 619, 243);
  fill(25, 55, 87);
  quad(619, 243, 906, 223, 906, 233, 619, 253);
  stroke(236, 236, 218);
  strokeWeight(2);
  line(619, 211, 906, 191);
  for (let x = 625; x < 906; x += 20) {
    let y = map(x, 619, 906, 211, 191);
    line(x, y, x, y + 15);
  }
  drawTower(906, 107, 166, 453, 17);

  noStroke();
  fill(27, 51, 80);
  quad(222, 122, 248, 110, 248, 585, 222, 597);
  fill(242, 234, 217);
  rect(42, 122, 180, 475);
  fill(218, 207, 180);
  quad(39, 120, 225, 120, 251, 108, 65, 108);
  fill(250, 243, 225);
  rect(39, 120, 186, 6);
  fill(149, 158, 147);
  quad(225, 120, 251, 108, 251, 114, 225, 126);
  fill(229, 220, 200);
  rect(174, 174, 48, 350);
  for (let row = 0; row < 14; row++) {
    let wy = 174 + row * 25;
    for (let col = 0; col < 2; col++) {
      let wx = 54 + col * 57;
      fill(23, 55, 88);
      rect(wx, wy, 46, 18);
      fill(74, 119, 155);
      rect(wx + 3, wy + 2, 4, 14);
    }
    fill(215, 214, 202);
    rect(50, wy + 19, 115, 2);
    if (row % 4 == 2) {
      fill(240, 137, 126);
      rect(50, wy + 21, 115, 3);
    }
  }
  fill(255, 249, 232);
  rect(42, 126, 5, 471);
  fill(215, 207, 185);
  rect(42, 590, 180, 7);

  textAlign(CENTER, CENTER);
  fill(20, 44, 73);
  textFont(titleFont);
  textSize(25);
  text("등교아파트", 132, 146);

  fill(20, 44, 73);
  rect(184, 180, 38, 86);
  quad(222, 180, 248, 168, 248, 290, 222, 266);
  fill(243, 126, 118);
  rect(178, 174, 44, 6);
  rect(178, 174, 6, 92);
  quad(222, 174, 248, 162, 248, 168, 222, 180);

  fill(20, 44, 73);
  rect(184, 388, 38, 68);
  quad(222, 388, 248, 376, 248, 473, 222, 456);
  fill(132, 215, 191);
  rect(178, 382, 44, 6);
  rect(178, 382, 6, 74);
  quad(222, 382, 248, 370, 248, 376, 222, 388);

  fill(24, 49, 79);
  rect(106, 535, 72, 62);
  fill(75, 127, 152);
  rect(112, 541, 25, 56);
  rect(145, 541, 27, 56);
  fill(239, 228, 201);
  rect(100, 522, 84, 13);
  stroke(241, 232, 211);
  strokeWeight(2);
  line(132, 575, 132, 585);
  line(151, 575, 151, 585);
  noStroke();
  fill(24, 49, 79);
  textFont(infoFont);
  textSize(10);
  text("입   구", 142, 529);
  fill(196, 190, 170);
  quad(100, 597, 184, 597, 190, 603, 94, 603);
  fill(247, 239, 217);
  quad(94, 603, 190, 603, 194, 607, 90, 607);
  for (let i = 0; i < 2; i++) {
    let x = 53 + i * 145;
    fill(48, 96, 87);
    ellipse(x + 15, 578, 37, 25);
    fill(243, 126, 118);
    circle(x + 5, 574, 8);
    circle(x + 21, 569, 8);
    fill(239, 228, 201);
    rect(x - 8, 585, 48, 12);
  }

  stroke(230, 224, 205);
  strokeWeight(13);
  line(405, 400, 405, 594);
  line(585, 519, 585, 607);
  stroke(25, 54, 84);
  strokeWeight(5);
  line(413, 400, 413, 594);
  line(593, 519, 593, 607);

  stroke(30, 100, 116);
  strokeWeight(33);
  line(222, 438, 470, 602);
  stroke(132, 215, 191);
  strokeWeight(23);
  line(222, 438, 470, 602);
  noStroke();
  fill(245, 195, 99);
  rect(437, 611, 103, 11, 4);

  stroke(25, 54, 84);
  strokeWeight(48);
  drawSlidePath(3, 4);
  stroke(243, 126, 118);
  strokeWeight(46);
  drawSlidePath(0, 0);
  stroke(255, 207, 60);
  strokeWeight(29);
  drawSlidePath(0, 0);
  stroke(255, 245, 188);
  strokeWeight(3);
  drawSlidePath(-3, -11);

  drawTrampoline(738, 604, 225);
  for (let i = 0; i < 3; i++) {
    drawTrampoline(900 + i * 80, 601, 60);
  }

  stroke(24, 49, 79);
  strokeWeight(2);
  line(650, 251, 650, 280);
  line(790, 241, 790, 280);
  noStroke();
  fill(24, 49, 79);
  rect(614, 284, 220, 46, 4);
  stroke(24, 49, 79);
  strokeWeight(2);
  fill(250, 241, 216);
  rect(610, 280, 220, 46, 4);
  noStroke();
  fill(255, 207, 60);
  rect(610, 280, 6, 46);
  fill(24, 49, 79);
  textFont(titleFont);
  textSize(22);
  text("등교 전용 미끄럼틀", 720, 303);
  fill(250, 241, 216);
  rect(703, 633, 341, 28);
  fill(24, 49, 79);
  textFont(infoFont);
  textSize(15);
  text("주차 금지 / 점프 가능", 873, 647);

  drawApartmentCrowd();
  if (moving && phase == 0) {
    progress = progress + 0.007;
    if (progress > 1) {
      progress = 1;
    }
    studentX = map(progress, 0, 1, 222, 738);
    studentY = map(progress, 0, 1, 238, 585) + sin(progress * PI) * 45;
    if (progress == 1) {
      phase = 1;
      speedY = -14;
    }
  } else if (moving && phase == 1) {
    studentX = studentX + 6;
    studentY = studentY + speedY;
    speedY = speedY + 0.4;
    if (studentX > width + 40) {
      scene = 1;
      progress = 0;
    }
  }
  drawStudent(studentX, studentY, 0, 0.85);

  noStroke();
  fill(24, 49, 79);
  rect(344, 120, 716, 54, 5);
  fill(250, 241, 216);
  rect(340, 116, 716, 54, 5);
  triangle(650, 170, 674, 170, 662, 183);
  fill(24, 49, 79);
  textFont(myFont);
  textSize(27);
  textAlign(CENTER, CENTER);
  if (phase == 0) {
    text("엘리베이터 대신 이쪽입니다.", 698, 143);
  } else {
    text("이얏호 주차장에서 출발합니다아아", 698, 143);
  }
}

// 7. 큰 미끄럼틀 경로
function drawSlidePath(offsetX, offsetY) {
  for (let i = 0; i < 40; i++) {
    let p = i / 40;
    let next = (i + 1) / 40;
    let x1 = map(p, 0, 1, 222, 738) + offsetX;
    let y1 = map(p, 0, 1, 238, 585) + sin(p * PI) * 45 + offsetY;
    let x2 = map(next, 0, 1, 222, 738) + offsetX;
    let y2 = map(next, 0, 1, 238, 585) + sin(next * PI) * 45 + offsetY;
    line(x1, y1, x2, y2);
  }
}

// 8. 아파트의 배경 사람들
function drawApartmentCrowd() {
  for (let i = 0; i < slidePeople.length; i++) {
    slidePeople[i] = slidePeople[i] + 0.0045;
    if (slidePeople[i] > 2) {
      slidePeople[i] = 0;
    }
    let p = slidePeople[i];
    let x;
    let y;
    if (i % 3 == 0 && p <= 1) {
      x = map(p, 0, 1, 222, 470);
      y = map(p, 0, 1, 438, 602);
    } else if (i % 3 == 0) {
      x = map(p, 1, 2, 470, 1180);
      y = 602 - sin(map(p, 1, 2, 0, PI)) * 85;
    } else if (p <= 1) {
      x = map(p, 0, 1, 222, 738);
      y = map(p, 0, 1, 238, 585) + sin(p * PI) * 45;
    } else {
      x = map(p, 1, 2, 738, 1180);
      y = 585 - sin(map(p, 1, 2, 0, PI)) * 190;
    }
    drawStudent(x, y, i % 3 + 1, 0.58);
    if (i % 3 == 1) {
      noStroke();
      fill(255, 246, 212);
      textAlign(CENTER, CENTER);
      textFont(myFont);
      textSize(21);
      text("야호!", x + 25, y - 40);
    }
  }
  for (let i = 0; i < 3; i++) {
    let x = 900 + i * 80;
    let y = 595 - (sin(animationFrame * 0.08 + i * 2) + 1) * 36;
    drawStudent(x, y, i + 1, 0.64);
  }
}

// 9. 트램펄린
function drawTrampoline(x, y, w) {
  stroke(24, 49, 79);
  strokeWeight(4);
  line(x - w * 0.38, y + 5, x - w * 0.43, y + 23);
  line(x + w * 0.38, y + 5, x + w * 0.43, y + 23);
  noStroke();
  fill(189, 77, 91);
  ellipse(x, y + 6, w, w * 0.23);
  fill(243, 126, 118);
  ellipse(x, y, w, w * 0.23);
  fill(24, 49, 79);
  ellipse(x, y - 3, w * 0.84, w * 0.14);
}

// 10. 교통 장면
function drawWater() {
  background(35, 99, 204);
  noStroke();
  fill(225, 218, 197);
  rect(0, 410, width, 260);
  stroke(244, 236, 214);
  strokeWeight(2);
  line(0, 560, width, 560);
  line(0, 610, width, 610);

  drawTower(22, 130, 144, 300, 11);
  drawTower(308, 127, 127, 303, 12);
  drawTower(605, 147, 124, 283, 10);
  drawTower(850, 118, 199, 312, 12);

  for (let i = 0; i < 3; i++) {
    let x = 335 + i * 300;
    noStroke();
    fill(24, 49, 79);
    quad(x - 12, 351, x + 38, 351, x + 25, 385, x, 385);
    fill(236, 229, 210);
    rect(x, 377, 22, 226);
    fill(179, 181, 172);
    rect(x + 22, 377, 9, 226);
  }
  fill(241, 232, 209);
  rect(0, 326, width, 28);
  fill(24, 49, 79);
  rect(0, 354, width, 14);
  paradeX = paradeX - 1.4;
  if (paradeX <= -1300) {
    paradeX = paradeX + 1300;
  }
  for (let i = 0; i < 5; i++) {
    let x = paradeX + i * 260 + 110;
    if (x < -130) {
      x = x + 1300;
    }
    let bounce = sin(animationFrame * 0.07 + i) * 1.5;
    drawBus(x, 325 + bounce, i);
  }
  stroke(248, 239, 218);
  strokeWeight(3);
  line(0, 321, width, 321);
  for (let x = 15; x < width; x += 65) {
    line(x, 321, x, 340);
  }

  stroke(24, 49, 79);
  strokeWeight(8);
  line(467, 590, 467, 643);
  line(823, 460, 823, 620);
  line(1018, 535, 1018, 642);

  noStroke();
  fill(193, 187, 166);
  quad(0, 543, 176, 543, 193, 551, 0, 551);
  fill(242, 234, 217);
  quad(0, 551, 193, 551, 205, 558, 0, 558);
  fill(22, 68, 77);
  quad(176, 416, 200, 404, 200, 531, 176, 543);
  fill(22, 46, 74);
  rect(0, 416, 176, 127);
  fill(35, 76, 101);
  rect(78, 425, 98, 109);
  quad(176, 425, 200, 413, 200, 522, 176, 534);

  stroke(24, 49, 79);
  strokeWeight(65);
  drawWaterPath(11);
  stroke(30, 107, 203);
  strokeWeight(64);
  drawWaterPath(0);
  stroke(100, 214, 221);
  strokeWeight(43);
  drawWaterPath(0);
  stroke(233, 248, 230);
  strokeWeight(3);
  drawWaterPath(-22);

  for (let i = 0; i < 13; i++) {
    let p = (animationFrame * 0.003 + i / 13) % 1;
    drawWaterPassenger(p, -1);
  }
  for (let i = 0; i < waterPeople.length; i++) {
    waterPeople[i] = waterPeople[i] + 0.0024;
    if (waterPeople[i] >= 1) {
      waterPeople[i] = 0;
    }
    drawWaterPassenger(waterPeople[i], i % 3 + 1);
  }
  progress = progress + 0.0024;
  if (progress > 1) {
    progress = 1;
  }
  drawWaterPassenger(progress, 0);

  noStroke();
  fill(242, 234, 217);
  rect(0, 416, 78, 127);
  fill(217, 211, 190);
  rect(70, 416, 8, 127);
  fill(242, 234, 217);
  rect(0, 416, 176, 9);
  rect(0, 534, 176, 9);
  fill(22, 104, 83);
  circle(37, 454, 38);
  fill(249, 243, 224);
  textAlign(CENTER, CENTER);
  textFont(titleFont);
  textSize(25);
  text("2", 37, 454);

  fill(218, 207, 180);
  quad(-8, 392, 184, 392, 208, 380, 16, 380);
  fill(80, 145, 119);
  quad(184, 392, 208, 380, 208, 404, 184, 416);
  fill(134, 213, 183);
  rect(-8, 392, 192, 24);
  fill(80, 145, 119);
  rect(-8, 413, 192, 3);
  fill(20, 49, 68);
  textFont(infoFont);
  textSize(16);
  text("지하철역 : 급류행", 88, 404);

  fill(248, 241, 222);
  rect(438, 638, 620, 24);
  fill(22, 67, 72);
  rect(438, 638, 7, 24);
  textFont(infoFont);
  textSize(15);
  fill(24, 49, 79);
  text("2호선 슬라이드는 항상 깨끗한 물로 관리합니다", 749, 650);
  if (progress >= 1) {
    scene = 2;
    studentX = 65;
    studentY = 635;
  }
}

// 11. 워터슬라이드 경로
function drawWaterPath(offsetY) {
  line(-50, 460 + offsetY, 110, 460 + offsetY);
  for (let i = 0; i < 60; i++) {
    let p = i / 60;
    let next = (i + 1) / 60;
    let x1 = map(p, 0, 1, 110, 1180);
    let y1 = 525 - sin(p * PI * 3 + PI / 2) * 65 + offsetY;
    let x2 = map(next, 0, 1, 110, 1180);
    let y2 = 525 - sin(next * PI * 3 + PI / 2) * 65 + offsetY;
    line(x1, y1, x2, y2);
  }
}

// 12. 승객과 물결의 이동
function drawWaterPassenger(p, number) {
  let x = map(p, 0, 1, 110, 1180);
  let y = 525 - sin(p * PI * 3 + PI / 2) * 65;
  // -1이면 승객 대신 물결 표시
  if (number == -1) {
    stroke(236, 249, 230);
    strokeWeight(2);
    line(x - 10, y - 5, x + 2, y - 2);
    line(x + 4, y + 3, x + 12, y + 5);
  } else {
    drawTube(x, y, number);
  }
}

// 13. 튜브
function drawTube(x, y, number) {
  push();
  translate(x, y);
  scale(0.8);
  noStroke();
  fill(209, 146, 32);
  if (number == 0) {
    fill(190, 78, 103);
  }
  ellipse(0, 10, 88, 29);
  fill(255, 207, 60);
  if (number == 0) {
    fill(243, 126, 151);
  }
  ellipse(0, 5, 88, 29);
  fill(38, 99, 122);
  ellipse(0, 4, 54, 16);
  drawStudent(0, 15, number, 0.85);
  noStroke();
  fill(255, 207, 60);
  if (number == 0) {
    fill(243, 126, 151);
  }
  arc(0, 5, 88, 29, 0, PI);
  stroke(240, 250, 231);
  strokeWeight(2);
  line(-55, 9, -65, 4);
  line(53, 9, 61, 1);
  pop();
}

// 14. 퍼레이드 버스
function drawBus(x, y, number) {
  push();
  translate(x, y);
  noStroke();
  fill(23, 48, 78);
  rect(-98, -72, 196, 69, 9);
  fill(255, 207, 60);
  if (number % 2 == 1) {
    fill(243, 139, 126);
  }
  rect(-96, -77, 192, 66, 7);
  fill(23, 48, 78);
  rect(-85, -65, 169, 29, 2);
  fill(81, 145, 182);
  for (let i = 0; i < 6; i++) {
    rect(-81 + i * 28, -61, 23, 22);
  }
  fill(243, 126, 118);
  rect(-97, -18, 194, 9);
  fill(23, 48, 78);
  circle(-62, -4, 28);
  circle(62, -4, 28);
  fill(229, 225, 205);
  circle(-62, -4, 12);
  circle(62, -4, 12);

  for (let i = 0; i < 3; i++) {
    drawStudent(-48 + i * 42, -78, (i + number) % 3 + 1, 0.57);
  }
  stroke(255, 207, 60);
  strokeWeight(2);
  line(-88, -78, 85, -78);
  line(-88, -78, -88, -104);
  line(85, -78, 85, -104);
  line(62, -78, 62, -127);
  noStroke();
  fill(243, 126, 118);
  triangle(62, -127, 107, -117, 62, -107);
  fill(23, 48, 78);
  textAlign(CENTER, CENTER);
  textFont(titleFont);
  textSize(16);
  text("등교 퍼레이드", 0, -25);
  pop();
}

// 15. 학교 장면
function drawSchool() {
  background(35, 99, 204);
  noStroke();
  fill(249, 243, 224);
  ellipse(929, 161, 131, 29);
  ellipse(974, 145, 62, 37);
  fill(225, 216, 194);
  rect(0, 520, width, 150);
  stroke(247, 240, 219);
  strokeWeight(2);
  for (let x = -500; x < 1750; x += 170) {
    line(550, 485, x, 670);
  }
  line(0, 594, width, 594);
  line(0, 641, width, 641);
  drawTower(28, 250, 236, 285, 9);
  drawTower(839, 250, 224, 285, 9);
  drawTower(258, 223, 584, 312, 8);

  noStroke();
  fill(250, 176, 143);
  quad(245, 223, 271, 208, 576, 111, 550, 126);
  fill(190, 87, 81);
  quad(550, 126, 576, 111, 881, 208, 855, 223);
  fill(242, 234, 217);
  triangle(245, 223, 550, 126, 855, 223);
  fill(243, 139, 126);
  triangle(273, 214, 550, 140, 827, 214);
  fill(250, 243, 225);
  rect(245, 223, 610, 8);
  fill(163, 168, 153);
  quad(855, 223, 881, 208, 881, 216, 855, 231);
  fill(24, 49, 79);
  circle(550, 181, 47);
  fill(252, 246, 225);
  circle(550, 181, 40);
  stroke(24, 49, 79);
  strokeWeight(2);
  line(550, 181, 538, 172);
  line(550, 181, 560, 168);

  noStroke();
  fill(24, 49, 79);
  rect(432, 438, 236, 97);
  fill(72, 119, 149);
  rect(492, 465, 116, 70);
  stroke(237, 230, 211);
  strokeWeight(3);
  line(550, 465, 550, 535);
  noStroke();
  fill(244, 237, 217);
  for (let i = 0; i < 5; i++) {
    rect(420 + i * 59, 424, 20, 111);
  }
  rect(405, 422, 282, 12);
  fill(193, 192, 181);
  quad(300, 535, 800, 535, 824, 548, 276, 548);
  fill(240, 231, 210);
  quad(276, 548, 824, 548, 850, 562, 250, 562);
  fill(193, 192, 181);
  quad(250, 562, 850, 562, 877, 577, 223, 577);
  fill(240, 231, 210);
  quad(223, 577, 877, 577, 900, 589, 200, 589);

  stroke(24, 49, 79);
  strokeWeight(2);
  line(282, 267, 269, 253);
  line(818, 267, 831, 253);
  line(282, 366, 269, 379);
  line(818, 366, 831, 379);
  noStroke();
  fill(210, 94, 99);
  quad(282, 270, 818, 270, 818, 373, 282, 365);
  fill(243, 139, 137);
  quad(282, 263, 818, 263, 818, 365, 282, 357);
  fill(24, 49, 79);
  textAlign(CENTER, CENTER);
  textFont(titleFont);
  textSize(65);
  text("365일 휴강", 550, 312);

  for (let i = 0; i < 2; i++) {
    let x = 84 + i * 936;
    fill(24, 49, 79);
    rect(x - 5, 435, 10, 146);
    fill(54, 102, 83);
    circle(x, 415, 93);
    fill(138, 181, 115);
    circle(x - 26, 395, 62);
    circle(x + 26, 400, 61);
  }
  stroke(246, 233, 204);
  strokeWeight(2);
  line(0, 359, 265, 420);
  line(845, 405, 1100, 342);
  noStroke();
  for (let i = 0; i < 6; i++) {
    let x = i * 43;
    let y = map(x, 0, 265, 359, 420);
    fill(255, 207, 60);
    if (i % 2 == 1) {
      fill(134, 213, 183);
    }
    triangle(x, y, x + 28, y + 6, x + 12, y + 25);
    triangle(1100 - x, y - 17, 1072 - x, y - 11,
             1088 - x, y + 8);
  }
  fill(24, 49, 79);
  rect(37, 541, 9, 54);
  rect(257, 541, 9, 54);
  fill(243, 139, 126);
  rect(24, 450, 253, 108);
  fill(249, 241, 220);
  rect(24, 444, 253, 105);
  fill(24, 49, 79);
  textFont(infoFont);
  textSize(17);
  text("오늘의 수업: 없습니다.", 150, 475);
  textFont(myFont);
  textSize(23);
  text("등교하느라 수고했어요.", 150, 516);
  for (let i = 0; i < 3; i++) {
    let x = 918 + i * 43 + sin(animationFrame * 0.04 + i) * 5;
    let y = 413 - i % 2 * 32;
    stroke(24, 49, 79);
    strokeWeight(1);
    line(x, y + 17, 967, 534);
    noStroke();
    fill(178, 140, 235);
    if (i == 1) {
      fill(243, 139, 137);
    } else if (i == 2) {
      fill(134, 213, 183);
    }
    ellipse(x, y, 28, 36);
  }

  if (!arrived) {
    studentX = studentX + 3;
    if (studentX >= 540) {
      studentX = 540;
      arrived = true;
    }
  }
  let partyX = [180, 355, 695, 855, 990];
  for (let i = 0; i < partyX.length; i++) {
    let x = partyX[i];
    let y = 635 - (sin(animationFrame * 0.09 + i) + 1) * 21;
    drawStudent(x, y, i % 3 + 1, 0.8);
    if (i % 2 == 1) {
      noStroke();
      fill(24, 49, 79);
      textFont(myFont);
      textSize(25);
      text("휴강이다!", x, y - 64);
    }
  }
  if (arrived) {
    let jump = (sin(animationFrame * 0.09) + 1) * 17;
    drawStudent(studentX, studentY - jump, 0, 0.9);
  } else {
    drawStudent(studentX, studentY, 0, 0.9);
  }
  if (arrived) {
    for (let i = 0; i < paperX.length; i++) {
      paperY[i] = paperY[i] + 1.8 + i % 3;
      if (paperY[i] > 670) {
        paperY[i] = random(-100, 0);
      }
      noStroke();
      fill(255, 207, 60);
      if (i % 3 == 1) {
        fill(243, 139, 137);
      } else if (i % 3 == 2) {
        fill(134, 213, 183);
      }
      rect(paperX[i], paperY[i], 6, 11);
    }
  }
}

// 16. 공통 학생 캐릭터
// x, y: 발의 위치 / number: 옷 색 / size: 크기
function drawStudent(x, y, number, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(24, 49, 79);
  rect(-9, -18, 6, 15, 2);
  rect(3, -18, 6, 15, 2);
  fill(250, 240, 214);
  rect(-13, -4, 10, 4, 1);
  rect(3, -4, 12, 4, 1);
  fill(30, 87, 146);
  rect(-19, -39, 11, 24, 3);
  fill(243, 126, 151);
  if (number == 1) {
    fill(62, 143, 196);
  } else if (number == 2) {
    fill(96, 171, 121);
  } else if (number == 3) {
    fill(255, 207, 60);
  }
  rect(-11, -39, 22, 23, 3);
  strokeWeight(5);
  if (number == 0) {
    stroke(243, 126, 151);
  } else if (number == 1) {
    stroke(62, 143, 196);
  } else if (number == 2) {
    stroke(96, 171, 121);
  } else {
    stroke(255, 207, 60);
  }
  if (number > 0 || arrived || moving) {
    line(-9, -34, -23, -51);
    line(9, -34, 23, -51);
    noStroke();
    fill(250, 215, 165);
    circle(-23, -52, 6);
    circle(23, -52, 6);
  } else {
    line(-9, -34, -16, -21);
    line(9, -34, 16, -21);
    noStroke();
    fill(250, 215, 165);
    circle(-16, -20, 6);
    circle(16, -20, 6);
  }
  noStroke();
  fill(250, 215, 165);
  circle(0, -49, 24);
  fill(24, 49, 79);
  arc(0, -51, 26, 23, PI, TWO_PI);
  circle(-4, -48, 2.5);
  circle(4, -48, 2.5);
  noFill();
  stroke(24, 49, 79);
  strokeWeight(1.5);
  arc(0, -44, 7, 5, 0, PI);
  pop();
}

// 17. 제목과 조작 안내
function drawHeader(currentScene) {
  noStroke();
  fill(249, 243, 224);
  rect(0, 0, width, 100);
  rect(0, 670, width, 50);
  fill(24, 49, 79);
  rect(0, 98, width, 2);
  textAlign(LEFT, CENTER);
  textFont(titleFont);
  textSize(29);
  text("이런 등교 아니면 하고싶지 않음", 28, 32);
  textFont(myFont);
  textSize(27);
  if (currentScene == 0) {
    text("1. 우리 집은 미끄럼틀 출발점", 28, 73);
    textFont(infoFont);
    textSize(15);
    text("클릭 또는 스페이스바: 출발 / R: 처음으로", 28, 695);
  } else if (currentScene == 1) {
    text("2. 버스는 퍼레이드, 지하철은 워터슬라이드", 28, 73);
    textFont(infoFont);
    textSize(15);
    text("지하철 워터슬라이드로 이동 중! / R: 처음으로", 28, 695);
  } else {
    text("3. 드디어 도착했는데 오늘도 휴강!", 28, 73);
    textFont(infoFont);
    textSize(15);
    text("클릭 또는 스페이스바: 축하 색종이 / R: 처음으로", 28, 695);
  }
  let names = ["마이 홈", "교통퍼레이드", "상시휴강학교"];
  for (let i = 0; i < 3; i++) {
    let x = 815 + i * 110;
    fill(231, 225, 207);
    if (currentScene == i) {
      fill(255, 207, 60);
    }
    circle(x, 31, 29);
    fill(24, 49, 79);
    textAlign(CENTER, CENTER);
    textFont(infoFont);
    textSize(14);
    text(i + 1, x, 31);
    textSize(12);
    text(names[i], x, 72);
  }
}

// 18. 출발과 색종이 다시 뿌리기
function startRide() {
  if (scene == 0) {
    moving = true;
  } else if (scene == 2 && arrived) {
    for (let i = 0; i < paperY.length; i++) {
      paperY[i] = random(-500, 0);
    }
  }
}

// 19. 초기화
function resetGame() {
  scene = 0;
  moving = false;
  phase = 0;
  progress = 0;
  studentX = 222;
  studentY = 238;
  speedY = 0;
  paradeX = 0;
  arrived = false;
  animationFrame = 0;
  for (let i = 0; i < 8; i++) {
    slidePeople[i] = i * 0.24;
  }
  for (let i = 0; i < 6; i++) {
    waterPeople[i] = (i + 1) / 7;
  }
  for (let i = 0; i < 60; i++) {
    paperX[i] = random(width);
    paperY[i] = random(-500, 0);
  }
}

// 20. 마우스 입력
function mousePressed() {
  if (
    mouseX >= 0 && mouseX <= width &&
    mouseY >= 0 && mouseY <= height
  ) {
    startRide();
  }
}

// 21. 키보드 입력
function keyPressed() {
  if (key == "r" || key == "R") {
    resetGame();
  } else if (key == " ") {
    startRide();
    return false;
  }
}