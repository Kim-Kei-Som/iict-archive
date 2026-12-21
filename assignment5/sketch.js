let data;
let items;
let maxCount = 0;
let selected = -1;
let tearLength = 8;

let comments = [
  "안에 돈 없다고 저까지 버리시면...",
  "주인님은 지금 뭘 입고 계실까...",
  "저 안에 내일 제출할 과제 있는데요.",
  "배터리보다 제 마음이 먼저 꺼졌어요.",
  "소중하다면서요... 소중하다면서요..."
];

function preload() {
  data = loadJSON("lost_items.json");
}

function setup() {
  createCanvas(600, 560);
  textFont("Gungsuh, GungsuhChe, AppleMyungjo, serif");
  items = data.items;

  for (let item of items) {
    let count = item.count;
    if (count > maxCount) {
      maxCount = count;
    }
  }
}

function draw() {
  background(255, 252, 238);
  textAlign(CENTER, CENTER);

  // 공책 같은 배경
  stroke(215, 227, 237);
  strokeWeight(1);
  for (let y = 145; y < 430; y += 24) {
    line(20, y, 580, y);
  }

  // 조금 비뚤어진 제목
  push();
  noStroke();
  fill(35);
  textSize(35);
  rotate(radians(-3));
  text("주인님을 찾습니다", 300, 55);
  pop();

  // 빨간 펜으로 그은 밑줄
  stroke(190, 55, 45);
  strokeWeight(3);
  line(153, 68, 447, 59);

  noStroke();
  fill(40);
  textSize(17);
  if (selected == -1) {
    text("저희도 같이 내렸어야 하는 거 아닌가요...", width / 2, 97);
  } else {
    text(comments[selected], width / 2, 97);
  }

  textSize(12);
  text(data.year + "년 유실물 접수 상위 5개 / 물건을 누르면 울어요",
       width / 2, 125);

  // 눈물 선이 조금씩 길어졌다가 다시 짧아지기
  if (selected != -1) {
    tearLength = tearLength + 0.5;
    if (tearLength > 25) {
      tearLength = 8;
    }
  }

  // 기다리는 물건들이 앉아 있는 의자
  stroke(125, 90, 65);
  strokeWeight(8);
  line(17, 442, 583, 442);
  strokeWeight(4);
  line(43, 445, 40, 470);
  line(557, 445, 560, 470);

  let w = width / items.length;

  for (let i = 0; i < items.length; i++) {
    let x = i * w + w / 2;
    let y = 430;
    let count = items[i].count;
    let h = map(count, 0, maxCount, 0, 200);
    let top = y - h;

    // 건수와 물건 이모지
    noStroke();
    fill(165, 45, 40);
    textSize(17);
    text(count + "건", x, top - 60);
    fill(35);
    textSize(35);
    text(items[i].emoji, x, top - 28);

    // 몸통 높이로 건수 표현
    stroke(45);
    strokeWeight(2);
    fill(255, 235, 180);
    if (selected == i) {
      fill(195, 220, 235);
    }
    rect(x - 30, y, 60, -h);

    // 축 처진 팔과 짧은 다리
    line(x - 30, top + 35, x - 40, top + 50);
    line(x + 30, top + 35, x + 40, top + 50);
    line(x - 12, y, x - 17, y + 13);
    line(x + 12, y, x + 17, y + 13);

    // 슬픈 눈썹
    strokeWeight(3);
    line(x - 19, top + 14, x - 8, top + 10);
    line(x + 8, top + 10, x + 19, top + 14);

    // 검은 눈
    noStroke();
    fill(35);
    ellipse(x - 13, top + 22, 5, 8);
    ellipse(x + 13, top + 22, 5, 8);

    // 클릭한 물건만 파란 눈물 선 두 개
    if (selected == i) {
      stroke(35, 120, 215);
      strokeWeight(3);
      line(x - 13, top + 27, x - 13, top + 27 + tearLength);
      line(x + 13, top + 27, x + 13, top + 27 + tearLength);
    }

    // 울상인 입
    noFill();
    stroke(45);
    strokeWeight(2);
    arc(x, top + 45, 22, 15, PI, TWO_PI);

    noStroke();
    fill(35);
    textSize(18);
    text(items[i].name, x, 490);
    textSize(12);
    text((i + 1) + "위", x, 513);

    if (selected == i) {
      fill(80, 110, 145);
      textSize(16);
      text("흑", x + 43, top + 65);
    }
  }

  // 맨 아래에는 출처만
  noStroke();
  fill(90);
  textSize(10);
  text("출처: 서울교통공사, 2025년 유실물 접수 상위 5개 (2026.03.26 발표)",
       width / 2, 546);
}

function mousePressed() {
  if (
    mouseX > 0 && mouseX < width &&
    mouseY > 140 && mouseY < 525
  ) {
    let w = width / items.length;
    selected = int(mouseX / w);
    tearLength = 8;
  }
}

function keyPressed() {
  selected = -1;
  tearLength = 8;
}
