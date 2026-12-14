// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at36.may.ch19",[
  {
    "id": "at36.may.ch19.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 계수 특이 코호몰로지에서 원판 \\(D^2\\)의 \\(H^1\\)은?",
    "why": "원판은 점과 호모토피 동치이고 차원 공리에 의해 양의 차수는 소멸한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at36.may.ch19.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 계수에서 서로소인 원 세 개의 합집합의 \\(H^1\\) 차원을 구하라. 답은 정수로 입력하라.",
    "why": "유한 서로소 합의 코호몰로지는 각 성분의 코호몰로지의 곱이며 원마다 차원 1이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at36.may.ch19.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수에서 포함 \\(S^1\\hookrightarrow D^2\\)가 유도하는 \\(H^1(D^2)\\to H^1(S^1)\\)의 코커널은?",
    "why": "정의역은 0이고 공역은 정수군이므로 코커널은 정수군이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at36.may.ch19.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 계수 특이 코호몰로지에서 상수 사상 \\(S^2\\to S^2\\)는 \\(H^2\\)에 항등사상을 유도한다.",
    "why": "상수 사상은 점을 경유하므로 양의 차수에서 영사상을 유도한다. 구면의 해당 군은 0이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at36.may.ch19.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수 축소 코호몰로지에서 \\(S^2\\vee S^3\\)의 \\(\\widetilde H^3\\)은?",
    "why": "유한 CW 쐐기합의 축소 코호몰로지는 각 인자의 직합이다. 3차에서는 두 번째 구면만 기여한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at36.may.ch19.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 계수에서 차수 7인 사상 \\(f:S^2\\to S^2\\)의 사상원뿔을 \\(C_f\\)라 하자. 정수 계수 \\(H^3(C_f)\\)의 원소 수는?",
    "why": "코파이버 완전열에서 해당 군은 \\(f^*:H^2(S^2)\\to H^2(S^2)\\)의 코커널이다. 이 사상은 7배이므로 몫은 \\(\\mathbb Z/7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at36.may.ch19.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 계수에서 CW 쌍 \\((X,A)\\)에 대해 \\(H^1(X)\\to H^1(A)\\)가 전사이고 \\(H^2(X)\\to H^2(A)\\)가 단사이다. 반드시 성립하는 것은?",
    "why": "첫 전사성으로 연결사상이 0이고 따라서 상대군에서 절대군으로의 사상은 단사이다. 두 번째 단사성으로 그 영상도 0이다.",
    "choices": [
      "\\(H^1(X,A)=0\\)",
      "\\(H^2(A)=0\\)",
      "\\(H^1(A)=0\\)",
      "\\(H^2(X,A)=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at36.may.ch19.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 덮개 \\(X=U\\cup V\\)에 대해 \\(\\mathbb Q\\) 계수를 쓴다. \\(H^1(U\\cap V)\\)의 차원은 \\(5\\)이고 제한 사상의 차 \\(H^1(U)\\oplus H^1(V)\\to H^1(U\\cap V)\\)의 계수는 \\(2\\)이다. 2차 제한 사상의 차의 핵 차원이 \\(2\\)라면 \\(\\dim H^2(X)\\)는? 답은 정수로 입력하라.",
    "why": "Mayer–Vietoris의 완전성으로 \\(H^2(X)\\)는 짧은 완전열의 가운데 항이 된다. 첫 항은 1차 사상의 여핵으로 차원이 \\(5-2=3\\)이고 마지막 항은 2차 사상의 핵으로 차원이 \\(2\\)이다. 따라서 답은 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at36.may.ch19.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 계수에서 모든 양의 차수의 코호몰로지 군이 0인 공간이 반드시 수축 가능하다는 주장에 대한 반례는?",
    "why": "두 점의 이산공간은 양의 차수 군이 소멸하지만 연결되지 않아 수축 가능하지 않다. 나머지는 양의 차수 군이 존재한다.",
    "choices": [
      "두 점의 이산공간",
      "\\(S^1\\)",
      "\\(S^2\\)",
      "\\(S^1\\times S^1\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("may",19,["at36.may.ch19"]);
MA.challenge.registerTopic("at36.may.ch25",[
  {
    "id": "at36.may.ch25.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 지향 다양체 \\(M\\)에 대해 곱 지향을 준 \\([0,1]\\times M\\)의 경계 지향은?",
    "why": "바깥쪽 법선 우선 관례에서 0 끝은 음의 지향, 1 끝은 양의 지향이다.",
    "choices": [
      "\\(M\\sqcup M\\)",
      "\\((-M)\\sqcup M\\)",
      "\\((-M)\\sqcup(-M)\\)",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "at36.may.ch25.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 지향 점 8개와 음의 지향 점 3개로 이루어진 닫힌 0차원 다양체의 부호 있는 점 개수를 구하라. 답은 정수로 입력하라.",
    "why": "양의 점은 1, 음의 점은 -1을 기여하므로 8에서 3을 뺀다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at36.may.ch25.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향을 준 \\(S^1\\times S^2\\)가 지향 영코보디즘임을 직접 보이는 콤팩트 지향 다양체는?",
    "why": "곱 \\(D^2\\times S^2\\)의 경계는 표준 곱 지향의 \\(S^1\\times S^2\\)이다.",
    "choices": [
      "\\(S^1\\times S^3\\)",
      "\\(D^3\\)",
      "\\(D^2\\times S^2\\)",
      "\\(S^2\\times S^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at36.may.ch25.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 지향 매끄러운 다양체가 지향 영코보디즘이면 그 오일러 특성은 반드시 0이다.",
    "why": "표준 지향의 \\(S^2\\)는 \\(D^3\\)의 경계이지만 오일러 특성은 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at36.may.ch25.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 지향 매끄러운 다양체의 지향 코보디즘 군에서 \\([M]\\)의 덧셈 역원은?",
    "why": "곱 코보디즘의 경계가 \\((-M)\\sqcup M\\)이므로 지향을 뒤집으면 역원을 얻는다.",
    "choices": [
      "\\([M\\sqcup M]\\)",
      "\\([M\\times S^1]\\)",
      "\\([M]\\) (항상)",
      "\\([-M]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at36.may.ch25.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^1\\times\\mathbb{CP}^1\\)에는 복소 곱 지향을 주고 \\(M=(\\mathbb{CP}^1\\times\\mathbb{CP}^1)\\#\\mathbb{CP}^2\\#(-\\mathbb{CP}^2)\\#(-\\mathbb{CP}^2)\\)라 하자. \\(M\\)의 부호수는? 답은 정수로 입력하라.",
    "why": "\\(\\mathbb{CP}^1\\times\\mathbb{CP}^1\\)의 두 구면 인자가 주는 교차형식은 대각 성분이 \\(0,0\\), 비대각 성분이 \\(1,1\\)이므로 부호수는 \\(0\\)이다. 연결합의 2차 교차형식은 직교합이고, 나머지 항의 부호수 합은 \\(1-1-1=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "at36.may.ch25.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 지향 4차원 다양체 \\(M\\)의 부호수가 2이다. 다음 중 반드시 옳은 것은?",
    "why": "부호수는 지향 코보디즘 불변량이고 경계의 부호수는 0이다. 따라서 지향 경계일 수 없다.",
    "choices": [
      "지향 영코보디즘이 아니다.",
      "오일러 특성이 2이다.",
      "단일연결이다.",
      "중간차수 교차형식이 양의 정부호이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "at36.may.ch25.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 지향 매끄러운 5차원 다양체 \\(W\\)의 경계가 복소 지향의 \\(\\mathbb{CP}^2\\) 여섯 개와 역지향의 \\(\\mathbb{CP}^2\\) 정확히 \\(k\\)개의 서로소 합이라고 하자. \\(k\\)를 구하라. 답은 정수로 입력하라.",
    "why": "경계의 부호수는 0이므로 \\(6-k=0\\)이다. 이 값은 여섯 개의 곱 코보디즘으로 실현 가능하다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at36.may.ch25.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 곱 지향의 \\(S^2\\times S^2\\)와 복소 지향의 \\(\\mathbb{CP}^2\\)에 관한 옳은 판정은?",
    "why": "첫 공간은 \\(D^3\\times S^2\\)의 경계이고 두 번째 공간의 부호수는 1이다. 따라서 둘은 지향 코보디즘 동치가 아니다.",
    "choices": [
      "둘 다 지향 영코보디즘이다.",
      "첫 공간만 지향 영코보디즘이다.",
      "두 번째 공간만 지향 영코보디즘이다.",
      "둘은 지향 코보디즘 동치이며 영코보디즘은 아니다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("may",25,["at36.may.ch25"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at36.may.ch19.q01",
  "at36.may.ch19.q02",
  "at36.may.ch19.q03",
  "at36.may.ch19.q04",
  "at36.may.ch19.q05",
  "at36.may.ch19.q06",
  "at36.may.ch19.q07",
  "at36.may.ch19.q08",
  "at36.may.ch19.q09",
  "at36.may.ch25.q01",
  "at36.may.ch25.q02",
  "at36.may.ch25.q03",
  "at36.may.ch25.q04",
  "at36.may.ch25.q05",
  "at36.may.ch25.q06",
  "at36.may.ch25.q07",
  "at36.may.ch25.q08",
  "at36.may.ch25.q09"
] });
