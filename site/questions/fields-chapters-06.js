// Original bilingual chapter battles for roman-ft.
'use strict';
MA.challenge.registerTopic("fi06.roman.ch13",[
  {
    "id": "fi06.roman.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표수 0인 체 위의 유한 갈루아 확대의 군이 \\(A_4\\)이다. 근호로 풀 수 있는가?",
    "why": "정규열 \\(1\\triangleleft V_4\\triangleleft A_4\\)의 몫들이 아벨 군이다.",
    "choices": [
      "아니오, 군이 비가환이므로",
      "예, 군이 가해군이므로",
      "아니오, 군의 위수가 짝수이므로",
      "기저체가 대수적으로 닫혀 있을 때만"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi06.roman.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체 위의 근호 확대에 대한 옳은 설명은?",
    "why": "근호 탑 자체는 정규일 필요가 없지만 그 정규폐포의 갈루아 군은 가해군이다.",
    "choices": [
      "항상 정규이다",
      "항상 순환 확대이다",
      "정규폐포의 갈루아 군은 가해군이다",
      "항상 아벨 확대이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi06.roman.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_4\\)의 유도열에서 자명군에 처음 도달하는 단계는? 시작 군의 단계는 0이다. 답은 정수로 입력하라.",
    "why": "유도열은 \\(S_4,A_4,V_4,1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fi06.roman.ch13.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 가해군의 합성인자 위수가 각각 2, 3, 3, 5이다. 군의 위수는? 답은 정수로 입력하라.",
    "why": "합성인자의 위수를 곱하면 90이다.",
    "written": {
      "type": "integer",
      "expected": "90"
    }
  },
  {
    "id": "fi06.roman.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0에서 근호로 풀리는 다항식의 분해체는 반드시 아벨 확대이다.",
    "why": "\\(X^3-2\\)의 유리수체 위 분해체의 군은 비가환 가해군 \\(S_3\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi06.roman.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 \\(F\\) 위의 유한 갈루아 확대 \\(L/F\\)의 군이 \\(S_5\\)이다. \\(K=L^{A_5}\\)일 때 옳은 것은?",
    "why": "\\(K/F\\)는 이차 확대이고 \\(L/K\\)의 군은 비가해 단순군 \\(A_5\\)이다.",
    "choices": [
      "\\(K/F\\)만 근호로 풀린다",
      "두 확대 모두 근호로 풀린다",
      "두 확대 모두 근호로 풀리지 않는다",
      "\\(L/K\\)만 근호로 풀린다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi06.roman.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 \\(F\\) 위의 두 유한 Galois 확대가 각각 \\(S_3\\)와 위수 8인 \\(D_8\\)을 Galois 군으로 가지며, 교집합의 \\(F\\) 위 차수가 2이다. 합성체의 차수와 근호에 의한 가해성은?",
    "why": "교집합 차수를 나누면 합성체 차수는 \\(6\\cdot8/2=24\\)이다. 제한 사상으로 합성체의 군이 가해군 \\(S_3\\times D_8\\)의 부분군에 묻히므로 합성체는 근호에 의해 가해이다.",
    "choices": [
      "차수 48, 가해",
      "차수 24, 가해 아님",
      "차수 48, 가해 아님",
      "차수 24, 가해"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi06.roman.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 \\(F\\) 위 유한 Galois 확대 \\(L/F\\)의 군이 \\(S_4\\)이다. 중간체 \\(K\\)의 \\(F\\) 위 차수가 4일 때 \\(K/F\\)에 대해 옳은 것은?",
    "why": "\\(K\\)에 대응하는 위수 6 부분군에는 정규인 Sylow 3-부분군이 있다. 따라서 이 위수 6 부분군은 그 3-부분군의 정규화군인 한 점의 안정자이며, 스스로의 정규화군과 같다. 그 결과 \\(K/F\\)의 자동사상군은 자명하다. 또한 \\(S_4\\)는 가해군이므로 \\(K\\)는 근호 확대에 포함된다.",
    "choices": [
      "자동사상군 위수 4, 근호 확대에 포함됨",
      "자동사상군 위수 1, 근호 확대에 포함됨",
      "자동사상군 위수 1, 근호 확대에 포함되지 않음",
      "자동사상군 위수 2, 근호 확대에 포함됨"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi06.roman.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 갈루아 확대 \\(L/F\\)의 군이 \\(S_3\\times A_5\\)이다. \\(F\\)의 표수는 0이다. \\(F\\) 위에서 갈루아이고 근호로 풀리는 중간체의 최대 차수는? 답은 정수로 입력하라.",
    "why": "가해 몫에서 완전군 \\(A_5\\)의 상은 자명하다. 따라서 최대 몫은 \\(S_3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("roman-ft",13,["fi06.roman.ch13"]);
MA.challenge.registerTopic("fi06.roman.ch14",[
  {
    "id": "fi06.roman.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q\\) 위에서 \\(X^4+4\\)가 가약인 이유는?",
    "why": "\\(X^4+4=(X^2-2X+2)(X^2+2X+2)\\)이다.",
    "choices": [
      "유리근 2가 있다",
      "상수항이 음수이다",
      "두 이차식의 곱으로 분해된다",
      "표수가 2이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi06.roman.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R[X]\\)에서 \\(X^3-2\\)의 기약인수들의 차수는?",
    "why": "이 다항식은 실근 하나와 실수가 아닌 켤레근 두 개를 갖는다. 따라서 실수체에서는 일차인수 하나와 기약 이차인수 하나로 분해된다.",
    "choices": [
      "1과 2",
      "1, 1, 1",
      "3만",
      "2만"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi06.roman.ch14.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q\\) 위에서 \\(X^6-3\\)의 기약인수 중 최대 차수는? 답은 정수로 입력하라.",
    "why": "소수 3에 대한 Eisenstein 판정으로 기약이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fi06.roman.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_{13}\\)에서 \\(X^6-1\\)의 서로 다른 근의 개수는? 답은 정수로 입력하라.",
    "why": "곱셈군은 위수 12인 순환군이므로 근의 개수는 \\(\\gcd(6,12)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fi06.roman.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 표수 0인 체 \\(F\\)에서 \\(X^6-a\\)가 가약이면 반드시 \\(a\\)는 \\(F\\)에서 제곱이다.",
    "why": "\\(F=\\mathbb Q\\), \\(a=8\\)이면 제곱은 아니지만 세제곱이다. 실제로 \\(X^6-8=(X^2-2)(X^4+2X^2+4)\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi06.roman.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q\\) 위에서 다음 중 기약인 이항식은?",
    "why": "\\(X^{12}-18\\)은 소수 2에 대한 Eisenstein 판정을 만족한다. 나머지는 각각 제곱차, 세제곱차, Sophie Germain 항등식으로 분해된다.",
    "choices": [
      "\\(X^{12}-25\\)",
      "\\(X^{12}-27\\)",
      "\\(X^{12}+324\\)",
      "\\(X^{12}-18\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi06.roman.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 \\(F\\)에서 \\(a\\ne0\\)이다. \\(X^{10}-a\\)의 기약성을 보장하는 조건은?",
    "why": "이항식 기약성 판정에서 10의 소인수는 2와 5이고 4는 10을 나누지 않는다.",
    "choices": [
      "제곱이 아니다",
      "제곱도 다섯제곱도 아니다",
      "다섯제곱이 아니다",
      "열제곱이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi06.roman.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X^5-7\\)의 유리수체 위 분해체의 갈루아 군은?",
    "why": "Eisenstein 판정으로 실근의 차수는 5이고 단위근체의 차수는 4이다. 합성체 차수는 20이며 단위근에 대한 작용은 충실하여 비자명 반직접곱을 얻는다.",
    "choices": [
      "\\(C_{20}\\)",
      "\\(C_5\\times C_4\\)",
      "\\(C_5\\rtimes C_4\\) (충실한 작용)",
      "\\(S_5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi06.roman.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb Q(\\sqrt2)\\) 위에서 \\(X^8-4\\)의 서로 다른 monic 기약인수는 몇 개인가? 답은 정수로 입력하라.",
    "why": "차의 제곱 공식을 두 번 쓰면 \\(X^8-4=(X^2-\\sqrt2)(X^2+\\sqrt2)(X^4+2)\\)이다. \\(\\sqrt2\\)는 체 노름이 \\(-2\\)라 제곱이 아니고 그 음수는 선택한 실매장에서 음수이다. 이항식 판정법에서 \\(-2\\)는 제곱이 아니고 \\(-2\\in-4K^4\\)이면 \\(2^{1/4}\\in K\\)가 되어 불가능하다. 따라서 세 인수는 기약이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("roman-ft",14,["fi06.roman.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fi06.roman.ch13.q01",
  "fi06.roman.ch13.q02",
  "fi06.roman.ch13.q03",
  "fi06.roman.ch13.q04",
  "fi06.roman.ch13.q05",
  "fi06.roman.ch13.q06",
  "fi06.roman.ch13.q07",
  "fi06.roman.ch13.q08",
  "fi06.roman.ch13.q09",
  "fi06.roman.ch14.q01",
  "fi06.roman.ch14.q02",
  "fi06.roman.ch14.q03",
  "fi06.roman.ch14.q04",
  "fi06.roman.ch14.q05",
  "fi06.roman.ch14.q06",
  "fi06.roman.ch14.q07",
  "fi06.roman.ch14.q08",
  "fi06.roman.ch14.q09"
] });
