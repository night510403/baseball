//모든것의 기본
export function randomChoice(options) {
  const random = Math.random();
  let sum = 0;

  for (const option of options) {
    sum += option.probability;

    if (random < sum) {
      return option.value;
    }
  }
}

export function randomNormal(mean, sd, min, max) {
  while (true) {
    const u1 = 1 - Math.random();
    const u2 = Math.random();

    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

    const value = mean + sd * z;

    if (value >= min && value <= max) {
      return value;
    }
  }
}
//선수생성 공통
const lastNames = [
  "가",
  "간",
  "갈",
  "감",
  "강",
  "견",
  "경",
  "계",
  "고",
  "공",
  "곽",
  "구",
  "국",
  "궁",
  "궉",
  "권",
  "근",
  "금",
  "기",
  "길",
  "김",
  "나",
  "남",
  "남궁",
  "낭",
  "내",
  "노",
  "단",
  "당",
  "대",
  "도",
  "독고",
  "돈",
  "동",
  "동방",
  "두",
  "라",
  "랑",
  "류",
  "리",
  "마",
  "만",
  "매",
  "맹",
  "명",
  "모",
  "목",
  "묵",
  "문",
  "민",
  "박",
  "반",
  "방",
  "배",
  "백",
  "범",
  "변",
  "복",
  "봉",
  "부",
  "빈",
  "빙",
  "사",
  "사공",
  "상",
  "서",
  "서문",
  "석",
  "선",
  "선우",
  "설",
  "성",
  "소",
  "손",
  "송",
  "순",
  "승",
  "시",
  "신",
  "심",
  "아",
  "안",
  "양",
  "어",
  "엄",
  "여",
  "연",
  "염",
  "엽",
  "예",
  "오",
  "옥",
  "온",
  "옹",
  "왕",
  "용",
  "우",
  "운",
  "원",
  "위",
  "유",
  "육",
  "윤",
  "은",
  "음",
  "이",
  "인",
  "임",
  "장",
  "전",
  "점",
  "정",
  "제",
  "제갈",
  "조",
  "종",
  "죄",
  "주",
  "지",
  "진",
  "차",
  "창",
  "채",
  "천",
  "초",
  "최",
  "추",
  "탁",
  "탄",
  "태",
  "판",
  "팽",
  "편",
  "평",
  "표",
  "풍",
  "피",
  "필",
  "하",
  "한",
  "함",
  "해",
  "허",
  "현",
  "형",
  "호",
  "홍",
  "화",
  "환",
  "황",
  "황보",
  "흥",
];

const firstNames = [
  "민준",
  "서준",
  "도윤",
  "예준",
  "시우",
  "하준",
  "주원",
  "지호",
  "현우",
  "준서",
  "현수",
  "수빈",
  "경민",
  "재석",
  "민석",
  "찬호",
  "민재",
  "재민",
  "현진",
  "준혁",
  "원준",
];

export function randomName() {
  const last = randomChoice(
    lastNames.map((name) => ({
      value: name,
      probability: 1 / lastNames.length,
    })),
  );

  const first = firstNames[Math.floor(Math.random() * firstNames.length)];

  return last + first;
}

export function randomstat() {
  return randomNormal(40, 5, 1, 60);
}

export function randomtrain() {
  return randomNormal(80, 15, 50, 100);
}

export function randomgrowthType() {
  return randomChoice([
    { value: "fast", probability: 0.2 },
    { value: "soso", probability: 0.55 },
    { value: "slow", probability: 0.2 },
    { value: "bowl", probability: 0.05 },
  ]);
}

export function randomfapreference() {
  return randomChoice([
    { value: "loyalty", probability: 0.1 },
    { value: "money", probability: 0.225 },
    { value: "win", probability: 0.225 },
    { value: "period", probability: 0.225 },
    { value: "participation", probability: 0.225 },
  ]);
}
//선수생성 타자
export function randomavgrad() {
  return randomNormal(14.158, 4.719, -89, 89);
}

export function randombatside() {
  return randomChoice([
    { value: "left", probability: 0.4 },
    { value: "right", probability: 0.55 },
    { value: "switch", probability: 0.05 },
  ]);
}

export function randomdirection() {
  return randomChoice([
    { value: "left", probability: 0.4 },
    { value: "right", probability: 0.4 },
    { value: "center", probability: 0.2 },
  ]);
}

export function randompos1() {
  return randomChoice([
    { value: "C", probability: 0.12 },
    { value: "1B", probability: 0.1 },
    { value: "2B", probability: 0.12 },
    { value: "3B", probability: 0.11 },
    { value: "SS", probability: 0.15 },
    { value: "LF", probability: 0.12 },
    { value: "CF", probability: 0.15 },
    { value: "RF", probability: 0.13 },
  ]);
}
//선수생성 투수
export function randomper() {
  return randomNormal(60, 10, 1, 75);
}

export function randomfastpitchtype() {
  return randomChoice([
    { value: "4seam", probability: 0.65 },
    { value: "2seam", probability: 0.2 },
    { value: "cutter", probability: 0.15 },
  ]);
}

export function randompitchform() {
  return randomChoice([
    { value: "over", probability: 0.8 },
    { value: "side", probability: 0.15 },
    { value: "under", probability: 0.05 },
  ]);
}

export function randompitchhand() {
  return randomChoice([
    { value: "left", probability: 0.44 },
    { value: "right", probability: 0.55 },
    { value: "switch", probability: 0.01 },
  ]);
}

export function randomFastPitchType2(per, fast_pitch_type) {
  if (per < 80) return false;

  const pitches = [
    { value: "4seam", probability: 0.78 },
    { value: "2seam", probability: 0.13 },
    { value: "cutter", probability: 0.09 },
  ];

  const available = pitches.filter((pitch) => pitch.value !== fast_pitch_type);

  const total = available.reduce((sum, pitch) => sum + pitch.probability, 0);

  const normalized = available.map((pitch) => ({
    value: pitch.value,
    probability: pitch.probability / total,
  }));

  return randomChoice(normalized);
}

export function randomBreakPitchType(existingPitches, per) {
  //if (existingPitches.includes(false)) return false;

  if (per < 50) {
    return false;
  }

  const pitches = [
    { value: "curve", probability: 0.18 },
    { value: "slider", probability: 0.41 },
    { value: "changeup", probability: 0.2 },
    { value: "splitter", probability: 0.08 },
    { value: "fork", probability: 0.07 },
    { value: "swipper", probability: 0.04 },
  ];

  const available = pitches.filter(
    (pitch) => !existingPitches.includes(pitch.value),
  );

  const total = available.reduce((sum, pitch) => sum + pitch.probability, 0);

  const normalized = available.map((pitch) => ({
    value: pitch.value,
    probability: pitch.probability / total,
  }));

  return randomChoice(normalized);
}
//경기기본
export function randomhittingspeed() {
  return randomNormal(136, 24, 0, 1000);
}

export function randomContact(inZone) {
  return randomNormal(inZone ? 0.868 : 0.631, 0.15, 0, 1);
}

export function randomSwing(inZone) {
  return randomNormal(inZone ? 0.645 : 0.329, 0.15, 0, 1);
}

const pitchSpeed = {
  "4seam": 145.2,
  "2seam": 144.1,
  cutter: 138,
  slider: 132.2,
  curve: 120.7,
  swipper: 129.5,
  splitter: 132.1,
  fork: 132.1,
  changeup: 129.3,
};

export function randomPitchSpeed(type) {
  return randomNormal(pitchSpeed[type], 15, 0, Infinity);
}
