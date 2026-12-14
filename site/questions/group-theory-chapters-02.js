// Original bilingual chapter battles for rotman-gt.
'use strict';
MA.challenge.registerTopic("gt02.rotman.ch05",[
  {
    "id": "gt02.rotman.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(1<C_3<C_{15}\\)의 인자군 차수는?",
    "why": "부분군 차수의 연속 비는 3, 5이다.",
    "choices": [
      "2, 5",
      "3, 5",
      "3, 15",
      "5, 15"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.rotman.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_3\\)의 합성인자는?",
    "why": "\\(1<A_3<S_3\\)의 인자는 소수 차수 순환군이다.",
    "choices": [
      "\\(C_6\\)",
      "\\(C_2,C_2\\)",
      "\\(C_3,C_2\\)",
      "\\(S_3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt02.rotman.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군의 합성열에서 항상 성립하는 것은?",
    "why": "각 인자는 비자명 단순군이다.",
    "choices": [
      "각 인자가 단순군이다.",
      "각 항이 전체 군에서 정규이다.",
      "모든 인자가 가환이다.",
      "모든 인자의 차수가 같다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.rotman.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_{72}\\)의 합성길이를 구하여라. 답은 정수로 입력하라.",
    "why": "\\(72=2^3 3^2\\)이므로 길이는 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt02.rotman.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 가해군의 모든 합성인자는 소수 차수이다.",
    "why": "단순 가해군은 가환이며 소수 차수 순환군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.rotman.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)에 정규부분군 \\(N\\)이 있고 두 군 \\(N,G/N\\)의 합성인자가 모두 \\(C_2\\) 또는 \\(C_3\\)이다. 반드시 성립하는 것은?",
    "why": "몫의 합성열을 올리고 N의 합성열과 연결하면 모든 인자가 가환이므로 G는 가해이다.",
    "choices": [
      "G는 순환군이다.",
      "G는 가환군이다.",
      "G는 2-군이다.",
      "G는 가해군이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "gt02.rotman.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V\\)를 \\(A_4\\)의 Klein 4-부분군이라 하자. \\(1<H<V<A_4\\)가 합성열이지만 H가 전체 군에서 정규가 아닌 예는?",
    "why": "이중 전치 하나가 생성하는 차수 2 부분군은 V에서 정규이나 3-순환에 의한 켤레로 이동한다. 인자 차수는 2,2,3이다.",
    "choices": [
      "\\(H=1\\)",
      "\\(H=\\langle(12)(34)\\rangle\\)",
      "\\(H=\\langle(123)\\rangle\\)",
      "\\(H=V\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.rotman.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 G의 정규부분군 N의 차수는 180이고 G/N은 \\(A_5\\)와 동형이다. N이 가해일 때 G의 합성길이는? 답은 정수로 입력하라.",
    "why": "\\(180=2^2 3^2 5\\)이고 N의 인자는 소수 차수이다. 단순군 A5의 길이 1을 더하면 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt02.rotman.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2^4\\)의 서로 다른 합성열 개수를 구하여라. 답은 정수로 입력하라.",
    "why": "4차원 이진 벡터공간의 완전 깃발이다. 첫 직선 15개, 이후 몫에서 7,3,1개이므로 315이다.",
    "written": {
      "type": "integer",
      "expected": "315"
    }
  }
]);
MA.challenge.assignTopics("rotman-gt",5,["gt02.rotman.ch05"]);
MA.challenge.registerTopic("gt02.rotman.ch06",[
  {
    "id": "gt02.rotman.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_8\\times C_{12}\\)에서 원소 차수의 최댓값은?",
    "why": "성분 차수의 최소공배수이며 생성원 쌍에서 24를 얻는다.",
    "choices": [
      "12",
      "20",
      "24",
      "96"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt02.rotman.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G\\times H\\)에서 \\(G\\times\\{1\\}\\)로 나눈 몫은?",
    "why": "두 번째 사영의 핵이 해당 부분군이다.",
    "choices": [
      "\\(H\\)",
      "\\(G\\)",
      "\\(G\\times H\\)",
      "항상 자명군"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.rotman.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "어느 군이 순환군인가?",
    "why": "서로소 차수 순환군의 직접곱만 해당한다.",
    "choices": [
      "\\(C_4\\times C_6\\)",
      "\\(C_3\\times C_9\\)",
      "\\(C_2\\times C_2\\)",
      "\\(C_5\\times C_8\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt02.rotman.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_6\\times C_{10}\\)에서 차수가 정확히 2인 원소 수는? 답은 정수로 입력하라.",
    "why": "각 성분에 제곱이 항등원인 원소가 2개씩 있다. 항등원 쌍을 빼면 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt02.rotman.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 부분군 \\(A\\le G,B\\le H\\)에 대해 \\(A\\times B\\)가 정규이면 A와 B는 각각 해당 성분군에서 정규이다.",
    "why": "성분별 켤레를 취하면 각 부분군이 보존된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.rotman.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_3\\times S_3\\)의 대각 부분군 D에 관한 옳은 설명은?",
    "why": "두 사영은 전사이나 한 성분에서만 켤레를 취하면 비중심 원소의 대각쌍이 대각 밖으로 이동한다.",
    "choices": [
      "D는 정규이고 두 사영은 전사이다.",
      "D는 정규가 아니고 두 사영은 전사이다.",
      "D는 정규이고 두 사영은 자명하다.",
      "D는 부분군이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.rotman.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 G,H의 차수가 서로소이다. 임의의 부분군 \\(K\\le G\\times H\\)에 대해 반드시 성립하는 것은?",
    "why": "각 원소 쌍의 성분 차수가 서로소이므로 중국인의 나머지 정리로 각 성분만 남기는 거듭제곱을 얻는다. 따라서 K는 사영들의 곱이다.",
    "choices": [
      "K는 정규이다.",
      "K는 순환군이다.",
      "\\(K=\\pi_G(K)\\times\\pi_H(K)\\)",
      "K는 한 성분에 포함된다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gt02.rotman.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_4\\times C_4\\)에서 차수 4인 순환부분군의 개수는? 답은 정수로 입력하라.",
    "why": "전체 16개 중 제곱이 항등원인 4개를 제외하면 차수 4 원소는 12개이다. 각 부분군의 생성원은 2개이므로 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt02.rotman.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_3\\times C_2\\)에서 두 성분으로의 사영이 모두 전사인 진부분군의 개수는? 답은 정수로 입력하라.",
    "why": "첫 사영의 핵은 두 번째 성분의 부분군이다. 핵이 전체 C2이면 전체 곱이므로 진부분군에서는 자명하다. 따라서 전사 준동형 S3에서 C2로 가는 그래프이며, 유일한 것은 부호 준동형이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("rotman-gt",6,["gt02.rotman.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt02.rotman.ch05.q01",
  "gt02.rotman.ch05.q02",
  "gt02.rotman.ch05.q03",
  "gt02.rotman.ch05.q04",
  "gt02.rotman.ch05.q05",
  "gt02.rotman.ch05.q06",
  "gt02.rotman.ch05.q07",
  "gt02.rotman.ch05.q08",
  "gt02.rotman.ch05.q09",
  "gt02.rotman.ch06.q01",
  "gt02.rotman.ch06.q02",
  "gt02.rotman.ch06.q03",
  "gt02.rotman.ch06.q04",
  "gt02.rotman.ch06.q05",
  "gt02.rotman.ch06.q06",
  "gt02.rotman.ch06.q07",
  "gt02.rotman.ch06.q08",
  "gt02.rotman.ch06.q09"
] });
