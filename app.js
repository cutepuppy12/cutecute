const QUESTIONS = [
  {
    id: 1,
    dimension: "EI",
    first: "E",
    second: "I",
    question: "약속 없는 주말 아침, 나는?",
    options: [
      "친구들한테 바로 연락해서 약속 잡는다",
      "사람 많은 카페나 시내로 일단 나간다",
      "집에서 쉬다가 동네 산책 정도만 한다",
      "이불 밖은 위험해. 하루 종일 집콕!"
    ]
  },
  {
    id: 2,
    dimension: "SN",
    first: "S",
    second: "N",
    question: "새로 산 가구를 조립할 때",
    options: [
      "설명서 1번부터 하나하나 그대로 따라 한다",
      "그림 위주로 훑어보고 순서대로 맞춘다",
      "완성 사진만 보고 감으로 조립한다",
      "설명서는 안 본다. 일단 끼워 보고 내 식대로 한다"
    ]
  },
  {
    id: 3,
    dimension: "TF",
    first: "T",
    second: "F",
    question: "친구가 \"나 오늘 시험 망쳤어…\"라고 하면",
    options: [
      "\"몇 점인데? 어디서 틀렸어?\"",
      "\"다음엔 이렇게 공부해 봐\" 하고 방법을 알려준다",
      "\"괜찮아, 그동안 고생 많았어\"",
      "\"맛있는 거 먹으러 가자!\" 하고 같이 속상해한다"
    ]
  },
  {
    id: 4,
    dimension: "JP",
    first: "J",
    second: "P",
    question: "여행 계획을 세울 때 나는?",
    options: [
      "시간 단위로 동선까지 짠 계획표가 있어야 한다",
      "큰 일정이랑 꼭 갈 곳만 정해 둔다",
      "숙소만 잡고 나머지는 가서 정한다",
      "출발 당일에 표를 끊어도 괜찮다"
    ]
  },
  {
    id: 5,
    dimension: "EI",
    first: "E",
    second: "I",
    question: "처음 보는 사람이 많은 모임에서",
    options: [
      "먼저 말을 걸고 분위기를 띄운다",
      "누가 말을 걸어 주면 신나게 대화한다",
      "아는 사람 옆에 꼭 붙어 있는다",
      "조용히 지켜보다가 빨리 집에 가고 싶어진다"
    ]
  },
  {
    id: 6,
    dimension: "SN",
    first: "S",
    second: "N",
    question: "멍 때릴 때 주로 하는 생각은?",
    options: [
      "오늘 할 일, 저녁 메뉴",
      "아까 있었던 일을 다시 떠올려 본다",
      "'만약 내가 ○○라면?' 하는 상상",
      "외계인은 있을까? 우주의 끝은 어디일까?"
    ]
  },
  {
    id: 7,
    dimension: "TF",
    first: "T",
    second: "F",
    question: "영화를 보고 나와서 친구랑 하는 이야기",
    options: [
      "\"근데 그 장면은 말이 안 되지 않아?\" 설정 오류 짚기",
      "연출이랑 스토리 구성이 어땠는지 평가하기",
      "주인공 마음이 어땠을지 이야기하기",
      "이미 눈물 콧물 다 쏟고 나왔다"
    ]
  },
  {
    id: 8,
    dimension: "JP",
    first: "J",
    second: "P",
    question: "마감이 있는 과제를 받으면",
    options: [
      "받자마자 시작해서 미리 끝낸다",
      "계획을 세워서 조금씩 나눠 한다",
      "중간쯤부터 슬슬 시작한다",
      "마감 전날 초능력이 발휘된다"
    ]
  },
  {
    id: 9,
    dimension: "EI",
    first: "E",
    second: "I",
    question: "힘든 하루를 보낸 날, 나의 충전 방법은?",
    options: [
      "친구들을 불러서 수다 떨며 푼다",
      "친한 친구한테 전화해서 털어놓는다",
      "혼자 좋아하는 영상을 보며 쉰다",
      "휴대폰도 끄고 완전히 혼자 있는다"
    ]
  },
  {
    id: 10,
    dimension: "TF",
    first: "T",
    second: "F",
    question: "친구가 새로 산 옷이 솔직히 안 어울릴 때",
    options: [
      "\"솔직히 별로야\"라고 말한다",
      "\"다른 색이 더 잘 어울릴 것 같아\" 하고 의견을 말한다",
      "잘 어울리는 부분을 찾아서 칭찬한다",
      "무조건 \"예쁘다!\""
    ]
  }
];

const POMEGRANATE_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="석류 일러스트">
  <path d="M36 22 L42 12 L50 19 L58 12 L64 22 Z" fill="#c92a49" stroke="#a61e38" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="50" cy="57" r="32" fill="#e63956"/>
  <ellipse cx="38" cy="46" rx="9" ry="14" transform="rotate(-22 38 46)" fill="#ff758f" opacity="0.45"/>
  <circle cx="43" cy="60" r="4.2" fill="#fff0f3" opacity="0.75"/>
  <circle cx="54" cy="54" r="3.6" fill="#fff0f3" opacity="0.75"/>
  <circle cx="57" cy="66" r="4" fill="#fff0f3" opacity="0.75"/>
  <circle cx="46" cy="71" r="3.2" fill="#fff0f3" opacity="0.75"/>
  <path d="M34 22 Q50 28 66 22" fill="none" stroke="#a61e38" stroke-width="3" stroke-linecap="round"/>
</svg>
`;

const RESULTS = {
  ISTJ: {
    name: "사과",
    emoji: "🍎",
    tagline: "\"언제 어디서나 믿음직한 기본템\"",
    traits: [
      "약속과 규칙을 잘 지키는 성실파",
      "한번 맡은 일은 끝까지 책임진다",
      "변화보다 익숙하고 검증된 방식을 좋아한다"
    ],
    bg: "linear-gradient(160deg, #ffe8ea 0%, #fff7f2 55%, #f5fbe9 100%)",
    accent: "#d94858",
    badgeBg: "#ffe6ea"
  },
  ISFJ: {
    name: "바나나",
    emoji: "🍌",
    tagline: "\"부드럽고 든든한 우리 모두의 간식\"",
    traits: [
      "주변 사람을 조용히 챙기는 다정한 성격",
      "티 내지 않고 뒤에서 묵묵히 돕는다",
      "소중한 사람과의 추억을 오래 기억한다"
    ],
    bg: "linear-gradient(160deg, #fff8d6 0%, #fffdf2 55%, #f6fae8 100%)",
    accent: "#c99700",
    badgeBg: "#fff3c4"
  },
  INFJ: {
    name: "블루베리",
    emoji: "🫐",
    tagline: "\"작지만 깊이가 남다른 과일\"",
    traits: [
      "말수는 적어도 속은 생각으로 가득하다",
      "사람의 마음을 잘 읽는 통찰력이 있다",
      "자기만의 신념과 이상이 뚜렷하다"
    ],
    bg: "linear-gradient(160deg, #e7ecff 0%, #f7f8ff 55%, #f1e9ff 100%)",
    accent: "#4d61c7",
    badgeBg: "#e4e9ff"
  },
  INTJ: {
    name: "아보카도",
    emoji: "🥑",
    tagline: "\"겉은 단단, 속은 알찬 전략가\"",
    traits: [
      "목표를 정하면 계획을 세워 착착 해낸다",
      "혼자 깊게 파고드는 시간을 즐긴다",
      "효율 없는 일은 참기 어렵다"
    ],
    bg: "linear-gradient(160deg, #e4f4de 0%, #f6fbf2 55%, #eef7e3 100%)",
    accent: "#4f8a42",
    badgeBg: "#e1f2da"
  },
  ISTP: {
    name: "라임",
    emoji: "🍋‍🟩",
    tagline: "\"쿨하고 상큼한 해결사\"",
    traits: [
      "말보다 행동, 이론보다 실전파",
      "위기 상황에서 오히려 침착하다",
      "간섭받지 않고 자유로운 게 최고"
    ],
    bg: "linear-gradient(160deg, #e4fce8 0%, #f5fff6 55%, #eefbe4 100%)",
    accent: "#2f9e5b",
    badgeBg: "#def9e4"
  },
  ISFP: {
    name: "복숭아",
    emoji: "🍑",
    tagline: "\"말랑말랑 감성 가득\"",
    traits: [
      "예쁜 것과 분위기 있는 것을 좋아한다",
      "남에게 상처 주는 걸 싫어하는 온화한 성격",
      "지금 이 순간을 즐길 줄 안다"
    ],
    bg: "linear-gradient(160deg, #ffe8e2 0%, #fff6f3 55%, #fff9ec 100%)",
    accent: "#e36d5b",
    badgeBg: "#ffe7e0"
  },
  INFP: {
    name: "체리",
    emoji: "🍒",
    tagline: "\"몽글몽글 낭만 그 자체\"",
    traits: [
      "상상력이 풍부하고 감수성이 깊다",
      "나만의 가치와 진정성을 소중히 여긴다",
      "좋아하는 것에는 누구보다 진심이다"
    ],
    bg: "linear-gradient(160deg, #ffe3ec 0%, #fff5f8 55%, #fbeeff 100%)",
    accent: "#d63b6b",
    badgeBg: "#ffe1eb"
  },
  INTP: {
    name: "키위",
    emoji: "🥝",
    tagline: "\"겉은 털털, 속은 독특한 세계\"",
    traits: [
      "궁금한 건 끝까지 파고드는 탐구자",
      "엉뚱하지만 기발한 아이디어가 많다",
      "혼자만의 생각 정리 시간이 꼭 필요하다"
    ],
    bg: "linear-gradient(160deg, #ebf6d8 0%, #f9fcf2 55%, #f3efe4 100%)",
    accent: "#6b8e23",
    badgeBg: "#e9f4d3"
  },
  ESTP: {
    name: "파인애플",
    emoji: "🍍",
    tagline: "\"화끈하고 짜릿한 모험가\"",
    traits: [
      "일단 해 보는 행동파",
      "어디서든 금방 적응하는 순발력",
      "지루한 건 딱 질색이다"
    ],
    bg: "linear-gradient(160deg, #fff1c9 0%, #fffbef 55%, #f4fae2 100%)",
    accent: "#d48806",
    badgeBg: "#ffefc2"
  },
  ESFP: {
    name: "수박",
    emoji: "🍉",
    tagline: "\"어디서나 분위기 메이커\"",
    traits: [
      "함께 있으면 즐거워지는 파티의 주인공",
      "사람을 좋아하고 리액션이 풍부하다",
      "오늘을 신나게 사는 게 인생 모토"
    ],
    bg: "linear-gradient(160deg, #ffe2e6 0%, #fff8f8 55%, #e5f9e7 100%)",
    accent: "#e0485c",
    badgeBg: "#ffe2e7"
  },
  ENFP: {
    name: "딸기",
    emoji: "🍓",
    tagline: "\"사랑스러움 가득한 에너자이저\"",
    traits: [
      "호기심 많고 열정이 넘친다",
      "새로운 사람, 새로운 경험이 늘 반갑다",
      "주변 사람에게 긍정 에너지를 퍼뜨린다"
    ],
    bg: "linear-gradient(160deg, #ffe4ec 0%, #fff6f9 55%, #fff9e8 100%)",
    accent: "#eb4d7a",
    badgeBg: "#ffe3ec"
  },
  ENTP: {
    name: "레몬",
    emoji: "🍋",
    tagline: "\"톡 쏘는 아이디어 뱅크\"",
    traits: [
      "토론과 새로운 시도를 즐긴다",
      "뻔한 건 싫고 색다른 방법을 찾는다",
      "재치 있는 말솜씨로 분위기를 바꾼다"
    ],
    bg: "linear-gradient(160deg, #fff9cc 0%, #fffef2 55%, #f2fbe2 100%)",
    accent: "#c79a00",
    badgeBg: "#fff6bd"
  },
  ESTJ: {
    name: "오렌지",
    emoji: "🍊",
    tagline: "\"비타민처럼 활력 있는 리더\"",
    traits: [
      "체계적으로 일을 정리하고 이끈다",
      "현실적이고 결단력이 있다",
      "계획대로 착착 진행될 때 뿌듯하다"
    ],
    bg: "linear-gradient(160deg, #ffead6 0%, #fff8f0 55%, #fffbe8 100%)",
    accent: "#e06d1b",
    badgeBg: "#ffe7d1"
  },
  ESFJ: {
    name: "포도",
    emoji: "🍇",
    tagline: "\"송이송이 다 같이 모여야 행복\"",
    traits: [
      "모임에서 모두를 챙기는 분위기 담당",
      "사람들과의 관계를 정말 소중히 여긴다",
      "다른 사람이 기뻐하면 나도 기쁘다"
    ],
    bg: "linear-gradient(160deg, #efe4ff 0%, #faf6ff 55%, #ffeef8 100%)",
    accent: "#8447c9",
    badgeBg: "#ede0ff"
  },
  ENFJ: {
    name: "망고",
    emoji: "🥭",
    tagline: "\"따뜻하고 달콤한 카리스마\"",
    traits: [
      "사람들을 이끌고 응원하는 리더형",
      "상대의 가능성을 먼저 알아봐 준다",
      "모두가 함께 성장하는 걸 좋아한다"
    ],
    bg: "linear-gradient(160deg, #ffefd1 0%, #fffaf0 55%, #fff1e6 100%)",
    accent: "#d97b14",
    badgeBg: "#ffebd0"
  },
  ENTJ: {
    name: "석류",
    emoji: "🔴",
    svg: POMEGRANATE_SVG,
    tagline: "\"왕관을 쓴 과일, 타고난 지휘관\"",
    traits: [
      "큰 그림을 그리고 사람들을 이끈다",
      "목표를 향한 추진력이 엄청나다",
      "결정이 빠르고 자신감이 넘친다"
    ],
    bg: "linear-gradient(160deg, #ffe0e6 0%, #fff5f7 55%, #fff3e8 100%)",
    accent: "#c92a49",
    badgeBg: "#ffdfe6"
  }
};

const LOADING_FRUITS = ["🍓", "🍑", "🍋", "🍉", "🍇", "🥝", "🍍", "🍎"];
const DIMENSION_CONFIG = [
  { key: "EI", first: "E", second: "I", firstQuestionIndex: 0 },
  { key: "SN", first: "S", second: "N", firstQuestionIndex: 1 },
  { key: "TF", first: "T", second: "F", firstQuestionIndex: 2 },
  { key: "JP", first: "J", second: "P", firstQuestionIndex: 3 }
];

const state = {
  currentIndex: 0,
  answers: Array(QUESTIONS.length).fill(null),
  currentResult: null,
  isTransitioning: false,
  loadingTimer: null,
  emojiInterval: null
};

const elements = {
  startScreen: document.getElementById("startScreen"),
  questionScreen: document.getElementById("questionScreen"),
  loadingScreen: document.getElementById("loadingScreen"),
  resultScreen: document.getElementById("resultScreen"),
  startBtn: document.getElementById("startBtn"),
  prevBtn: document.getElementById("prevBtn"),
  progressText: document.getElementById("progressText"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  questionBody: document.getElementById("questionBody"),
  questionTitle: document.getElementById("questionTitle"),
  optionsList: document.getElementById("optionsList"),
  loadingEmoji: document.getElementById("loadingEmoji"),
  resultEmojiWrap: document.getElementById("resultEmojiWrap"),
  resultMbti: document.getElementById("resultMbti"),
  resultName: document.getElementById("resultName"),
  resultTagline: document.getElementById("resultTagline"),
  resultTraits: document.getElementById("resultTraits"),
  copyLinkBtn: document.getElementById("copyLinkBtn"),
  retryBtn: document.getElementById("retryBtn"),
  toast: document.getElementById("toast")
};

function showScreen(target) {
  const screens = [
    elements.startScreen,
    elements.questionScreen,
    elements.loadingScreen,
    elements.resultScreen
  ];

  screens.forEach((screen) => {
    const isTarget = screen === target;
    screen.hidden = !isTarget;
    screen.classList.toggle("active", isTarget);
  });
}

function resetTheme() {
  document.body.style.background = "";
  document.documentElement.style.removeProperty("--result-accent");
  document.documentElement.style.removeProperty("--result-badge-bg");
}

function renderQuestion() {
  const q = QUESTIONS[state.currentIndex];
  const step = state.currentIndex + 1;
  const total = QUESTIONS.length;

  elements.progressText.textContent = `${step} / ${total}`;
  elements.progressFill.style.width = `${(step / total) * 100}%`;
  elements.progressBar.setAttribute("aria-valuenow", String(step));
  elements.prevBtn.disabled = state.currentIndex === 0;

  elements.questionTitle.textContent = q.question;
  elements.optionsList.innerHTML = "";

  // Re-trigger subtle fade animation when switching questions
  elements.questionBody.style.animation = "none";
  void elements.questionBody.offsetWidth;
  elements.questionBody.style.animation = "";

  const selectedOption = state.answers[state.currentIndex];

  q.options.forEach((optionText, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-card";
    if (selectedOption === optionIndex) {
      button.classList.add("selected");
    }
    button.textContent = optionText;
    button.addEventListener("click", () => handleSelectOption(optionIndex));
    elements.optionsList.appendChild(button);
  });
}

function handleSelectOption(optionIndex) {
  if (state.isTransitioning) return;
  state.isTransitioning = true;
  state.answers[state.currentIndex] = optionIndex;

  const buttons = elements.optionsList.querySelectorAll(".option-card");
  buttons.forEach((btn, idx) => {
    btn.classList.toggle("selected", idx === optionIndex);
  });

  setTimeout(() => {
    state.isTransitioning = false;
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      startLoadingAndShowResult();
    }
  }, 160);
}

function calculateMBTI(answers) {
  const scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  };

  QUESTIONS.forEach((q, idx) => {
    const choice = answers[idx];
    if (choice === 0) scores[q.first] += 2;
    else if (choice === 1) scores[q.first] += 1;
    else if (choice === 2) scores[q.second] += 1;
    else if (choice === 3) scores[q.second] += 2;
  });

  return DIMENSION_CONFIG.map(({ first, second, firstQuestionIndex }) => {
    if (scores[first] > scores[second]) return first;
    if (scores[second] > scores[first]) return second;
    // 동점이면 해당 지표 첫 번째 문항에서 고른 쪽 글자 선택
    const firstChoice = answers[firstQuestionIndex];
    return firstChoice <= 1 ? first : second;
  }).join("");
}

function startLoadingAndShowResult() {
  showScreen(elements.loadingScreen);

  let fruitIdx = 0;
  elements.loadingEmoji.textContent = LOADING_FRUITS[0];
  clearInterval(state.emojiInterval);
  state.emojiInterval = setInterval(() => {
    fruitIdx = (fruitIdx + 1) % LOADING_FRUITS.length;
    elements.loadingEmoji.textContent = LOADING_FRUITS[fruitIdx];
  }, 220);

  clearTimeout(state.loadingTimer);
  state.loadingTimer = setTimeout(() => {
    clearInterval(state.emojiInterval);
    const mbti = calculateMBTI(state.answers);
    updateResultUrl(mbti);
    renderResult(mbti);
  }, 1500);
}

function updateResultUrl(mbti) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("result", mbti);
    window.history.replaceState(null, "", url.toString());
  } catch (_) {
    // Ignore history errors on restricted origins
  }
}

function clearResultUrl() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete("result");
    window.history.replaceState(null, "", url.toString());
  } catch (_) {
    // Ignore history errors on restricted origins
  }
}

function renderResult(mbti) {
  const data = RESULTS[mbti];
  if (!data) return;

  state.currentResult = mbti;

  document.body.style.background = data.bg;
  document.documentElement.style.setProperty("--result-accent", data.accent);
  document.documentElement.style.setProperty("--result-badge-bg", data.badgeBg);

  if (data.svg) {
    elements.resultEmojiWrap.innerHTML = data.svg;
  } else {
    elements.resultEmojiWrap.textContent = data.emoji;
  }

  elements.resultMbti.textContent = mbti;
  elements.resultName.textContent = data.name;
  elements.resultTagline.textContent = data.tagline;

  elements.resultTraits.innerHTML = "";
  data.traits.forEach((trait) => {
    const li = document.createElement("li");
    li.textContent = trait;
    elements.resultTraits.appendChild(li);
  });

  showScreen(elements.resultScreen);
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2200);
}

async function copyResultLink() {
  if (!state.currentResult) return;

  const url = new URL(window.location.href);
  url.searchParams.set("result", state.currentResult);
  const shareUrl = url.toString();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(shareUrl);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast("결과 링크가 복사되었어요! 🍀");
  } catch (_) {
    showToast("링크 복사에 실패했어요. 주소창을 복사해 주세요!");
  }
}

function startTest() {
  state.currentIndex = 0;
  state.answers = Array(QUESTIONS.length).fill(null);
  state.currentResult = null;
  resetTheme();
  clearResultUrl();
  renderQuestion();
  showScreen(elements.questionScreen);
}

function retryTest() {
  clearTimeout(state.loadingTimer);
  clearInterval(state.emojiInterval);
  state.currentIndex = 0;
  state.answers = Array(QUESTIONS.length).fill(null);
  state.currentResult = null;
  resetTheme();
  clearResultUrl();
  showScreen(elements.startScreen);
}

elements.startBtn.addEventListener("click", startTest);

elements.prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0 && !state.isTransitioning) {
    state.currentIndex -= 1;
    renderQuestion();
  }
});

elements.copyLinkBtn.addEventListener("click", copyResultLink);
elements.retryBtn.addEventListener("click", retryTest);

(function init() {
  const params = new URLSearchParams(window.location.search);
  const resultParam = params.get("result");
  if (resultParam) {
    const normalized = resultParam.trim().toUpperCase();
    if (RESULTS[normalized]) {
      renderResult(normalized);
      return;
    }
  }
  showScreen(elements.startScreen);
})();
