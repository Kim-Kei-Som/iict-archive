let data;
let items;

let titleFont;
let myFont;
let infoFont;

let maxCount = 0;
let selected = -1;
let tearLength = 8;

let comments = [
  "안에 돈 없다고 저까지 버리시면...",
  "주인님은 지금 뭘 입고 계실까...",
  "저 안에 내일 제출할 과제 있는데요..?",
  "어디든 함께하자 하셨잖아요..",
  "소중하다면서요... 소중하다면서요..."
];

function preload() {
  data = loadJSON("lost_items.json");

  titleFont = loadFont("BlackHanSans-Regular.ttf");
  myFont = loadFont("NanumPenScript-Regular.ttf");
  infoFont = loadFont("NanumGothic-Regular.ttf");
}

function setup() {
  createCanvas(600, 660);
  items = data.items;

  // 가장 큰 접수 건수 찾기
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

  for (let y = 225; y < 500; y += 24) {
    line(20, y, 580, y);
  }

  // 제목과 밑줄을 함께 기울이기
  push();
  rotate(radians(-3));

  noStroke();
  fill(35);
  textFont(titleFont);
  textSize(38);
  text("주인님을 찾습니다", 300, 65);

  stroke(190, 55, 45);
  strokeWeight(3);
  line(145, 95, 455, 95);

  pop();

  // 기본 멘트와 클릭 후 대사
  noStroke();
  textFont(myFont);

  if (selected == -1) {
    fill(70);
    textSize(30);
    text("저희도 같이 내렸어야 하는 거 아닌가요...",
         width / 2, 130);
  } else {
    fill(150, 40, 35);
    textSize(30);
    text(comments[selected], width / 2, 130);
  }

  // 통계와 사용 방법 안내
  textFont(infoFont);
  fill(80);
  textSize(12);

  text(data.year + "년 서울지하철 유실물 접수 상위 5개",
       width / 2, 174);

  text("막대를 클릭해 물건별 사연 보기 / 아무 키나 누르면 초기화",
       width / 2, 197);

  // 클릭하면 눈물 선이 길어졌다가 짧아지기
  if (selected != -1) {
    tearLength = tearLength + 0.5;

    if (tearLength > 25) {
      tearLength = 8;
    }
  }

  // 기다리는 물건들이 앉아 있는 의자
  stroke(125, 90, 65);
  strokeWeight(8);
  line(17, 512, 583, 512);

  strokeWeight(4);
  line(43, 515, 40, 540);
  line(557, 515, 560, 540);

  // 물건 하나가 차지하는 가로 간격
  let w = width / items.length;

  for (let i = 0; i < items.length; i++) {
    let x = i * w + w / 2;
    let y = 500;
    let count = items[i].count;
    let h = map(count, 0, maxCount, 0, 200);
    let top = y - h;

    // 접수 건수
    noStroke();
    fill(165, 45, 40);
    textFont(infoFont);
    textSize(16);
    text(count.toLocaleString("ko-KR") + "건", x, top - 60);

    // 물건 이모지
    push();
    noStroke();
    fill(35);
    textFont("sans-serif");
    textSize(35);
    text(items[i].emoji, x, top - 28);
    pop();

    // 물건마다 다른 몸통 색
    stroke(45);
    strokeWeight(2);

    if (i == 0) {
      fill(255, 185, 195); // 지갑: 분홍
    } else if (i == 1) {
      fill(255, 210, 145); // 의류: 주황
    } else if (i == 2) {
      fill(190, 220, 160); // 가방: 연두
    } else if (i == 3) {
      fill(210, 185, 235); // 휴대전화: 보라
    } else {
      fill(255, 235, 150); // 귀중품: 노랑
    }

    // 클릭한 물건은 파란색
    if (selected == i) {
      fill(195, 220, 235);
     }

    // 마우스를 올린 막대는 모두 같은 주황색
    if (
      mouseX > x - 30 && mouseX < x + 30 &&
      mouseY > top && mouseY < y
      ) {
      fill(255, 135, 95);
      }

    // 접수 건수에 비례하는 몸통
    rect(x - 30, y, 60, -h);

    // 축 처진 팔
    line(x - 30, top + 35, x - 40, top + 50);
    line(x + 30, top + 35, x + 40, top + 50);

    // 짧은 다리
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

    // 클릭한 물건만 눈물 선 두 개
    if (selected == i) {
      stroke(35, 120, 215);
      strokeWeight(3);

      line(x - 13, top + 27,
           x - 13, top + 27 + tearLength);

      line(x + 13, top + 27,
           x + 13, top + 27 + tearLength);
    }

    // 울상인 입
    noFill();
    stroke(45);
    strokeWeight(2);
    arc(x, top + 45, 22, 15, PI, TWO_PI);

    // 물건 이름
    noStroke();
    fill(35);
    textFont(myFont);
    textSize(24);
    text(items[i].name, x, 560);

    // 순위
    textFont(infoFont);
    textSize(12);
    text((i + 1) + "위", x, 584);

    // 울음소리
    if (selected == i) {
      fill(80, 110, 145);
      textFont(titleFont);
      textSize(18);
      text("흑", x + 43, top + 10);
    }
  }

  // 맨 아래에는 출처만 표시
  noStroke();
  fill(90);
  textFont(infoFont);
  textSize(10);

  text("출처: 서울교통공사, 2025년 유실물 접수 상위 5개 (2026.03.26 발표)",
       width / 2, 642);
}

function mousePressed() {
  if (mouseX > 0 && mouseX < width) {
    let w = width / items.length;
    let i = int(mouseX / w);

    // 해당 막대의 높이와 윗부분 계산
    let y = 500;
    let h = map(items[i].count, 0, maxCount, 0, 200);
    let top = y - h;

    // 막대 윗부분부터 바닥 사이인지 확인
    if (mouseY > top && mouseY < y) {
      selected = i;
      tearLength = 8;
    }
  }
}

function keyPressed() {
  // 아무 키나 누르면 초기화
  selected = -1;
  tearLength = 8;
}