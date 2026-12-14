// Original bilingual chapter battles for hempel-3m.
'use strict';
MA.challenge.registerTopic("gt19.hempel.ch09",[
  {
    "id": "gt19.hempel.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 3-다양체 두 개의 연결합의 기본군은 무엇인가?",
    "why": "접합 구면이 단일연결이므로 van Kampen 정리를 적용한다.",
    "choices": [
      "직접곱",
      "자유곱",
      "직합",
      "항상 자명군"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt19.hempel.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_3*C_5\\)의 유한 부분군에 가능한 위수는?",
    "why": "유한 부분군은 인자의 부분군에 켤레이다.",
    "choices": [
      "15",
      "2",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt19.hempel.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a,b\\)가 각각 두 비자명 자유곱 인자의 비항등원일 때 \\(ab\\)의 위수는?",
    "why": "모든 양의 거듭제곱은 축약 길이가 양수이다.",
    "choices": [
      "2",
      "유한하나 미정",
      "1",
      "무한"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt19.hempel.ch09.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\mathbb Z^2*C_2\\)에서 계수 2인 자유 아벨 부분군에 대해 반드시 성립하는 것은?",
    "why": "자유곱의 Bass–Serre 나무에서 쌍곡 원소의 중심화군은 순환군이다. 따라서 계수 2인 아벨군은 인자에 켤레로 포함되며 유한 인자는 불가능하다.",
    "choices": [
      "\\(\\mathbb Z^2\\) 인자에 켤레로 포함된다.",
      "항상 정규이다.",
      "항상 지수 2이다.",
      "존재하지 않는다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gt19.hempel.ch09.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_2*C_2=\\langle a,b\\mid a^2=b^2=1\\rangle\\)에서 \\(\\langle ab\\rangle\\)의 성질은?",
    "why": "축약형으로 무한 순환군이고 a에 의한 켤레는 역원을 준다. 몫은 위수 2이다.",
    "choices": [
      "유한 정규 부분군",
      "지수 2인 무한 순환 정규 부분군",
      "중심 전체",
      "자유 인자"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt19.hempel.ch09.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_4*C_6\\)의 아벨화의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "아벨화는 두 순환군의 직접곱이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "gt19.hempel.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_3*C_4\\)에서 \\(b\\)를 \\(C_4\\) 인자의 생성원이라 하자. \\(b^2\\)의 \\(G\\)에서의 중심화 부분군의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(b^2\\ne e\\)는 자유곱의 Bass–Serre 나무에서 \\(C_4\\)에 해당하는 꼭짓점을 고정한다. 변 안정자가 자명하므로 다른 꼭짓점은 고정할 수 없다. 중심화 부분군은 이 유일한 고정 꼭짓점을 보존하므로 \\(C_4\\) 안에 들어 있고, \\(C_4\\)의 모든 원소가 \\(b^2\\)와 가환한다. 따라서 위수는 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt19.hempel.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_2*C_5*\\mathbb Z\\)에서 유한 인자에는 항등 사상, 무한 순환 인자에는 자명 사상을 주는 \\(G\\to C_2\\times C_5\\)의 핵의 자유 계수를 구하라. 답은 정수로 입력하라.",
    "why": "핵은 지수 10이고 유한 인자와 자명하게 교차한다. Kurosh 정리로 자유군이다. 가상 오일러 특성은 1/2+1/5+0-2=-13/10이므로 핵의 특성은 -13, 계수는 14이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "gt19.hempel.ch09.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 비자명 군의 자유곱의 중심은 자명하다.",
    "why": "축약형 정리에 의해 서로 다른 두 인자의 모든 원소와 교환하는 원소는 항등원뿐이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("hempel-3m",9,["gt19.hempel.ch09"]);
MA.challenge.registerTopic("gt19.hempel.ch10",[
  {
    "id": "gt19.hempel.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 곡면 \\(F\\) 위의 I-다발 전체 공간의 기본군은?",
    "why": "섬유가 축약 가능하므로 사영은 호모토피 동치이다.",
    "choices": [
      "항상 자명군",
      "\\(\\mathbb Z\\)",
      "\\(\\pi_1(F)\\)",
      "\\(\\pi_1(F)*C_2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt19.hempel.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 곡면 위의 비자명 I-다발의 수평 경계는 무엇인가?",
    "why": "끝점 교환 모노드로미가 전사이므로 끝점 이중 피복은 연결이다.",
    "choices": [
      "연결 이중 피복",
      "서로소인 두 복사본",
      "항상 구면",
      "공집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt19.hempel.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "뫼비우스 띠 위의 곱 I-다발 전체 공간은 어떤 성질을 갖는가?",
    "why": "구간과의 곱은 기저의 비가향성을 보존한다.",
    "choices": [
      "닫혀 있다.",
      "비가향이다.",
      "단일연결이다.",
      "경계가 없다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt19.hempel.ch10.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 비가향 곡면 \\(F\\) 위의 I-다발이 가향 전체 공간을 가질 필요충분조건은?",
    "why": "전체 공간의 첫 Stiefel–Whitney 류는 기저의 류와 수직 선다발의 류의 합을 당긴 것이다. 사영은 호모토피 동치이므로 두 류가 같아야 한다.",
    "choices": [
      "다발이 자명하다.",
      "모든 루프가 끝점을 교환한다.",
      "기저의 오일러 특성이 0이다.",
      "끝점 교환 문자가 기저의 가향성 문자와 같다."
    ],
    "answerIndex": 3
  },
  {
    "id": "gt19.hempel.ch10.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 가향 종수 2 곡면 위의 비자명 I-다발에 대한 옳은 설명은?",
    "why": "수평 경계는 연결 이중 피복으로 특성 -4, 종수 3이다. 기저가 가향이고 수직 방향이 뒤집히므로 전체 공간은 비가향이다.",
    "choices": [
      "전체 공간은 가향이고 경계는 종수 3이다.",
      "경계는 종수 2 곡면 두 개이다.",
      "전체 공간은 비가향이고 경계는 종수 3이다.",
      "경계는 비가향이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gt19.hempel.ch10.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Möbius 띠의 내부에서 서로소인 두 닫힌 매장 원판의 내부를 제거한다. 얻은 곡면 위에서 끝점 특성이 밑곡면의 방향 특성과 같은 \\(I\\)-다발을 잡는다. 수직 경계 성분 중 환대는 몇 개인가? 답은 정수로 입력하라.",
    "why": "원래 Möbius 띠의 경계 원은 중심 원을 두 번 돌아 방향을 보존한다. 새 경계 원도 각각 원판 둘레이므로 방향을 보존한다. 따라서 세 제한 다발은 모두 자명하여 환대가 세 개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt19.hempel.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가향 종수 2이고 경계 성분이 3개인 콤팩트 연결 곡면 위의 임의의 I-다발에서 전체 경계의 오일러 특성을 구하라. 답은 정수로 입력하라.",
    "why": "기저의 특성은 2-4-3=-5이다. 수평 경계는 이중 피복으로 -10이고 수직 경계 및 교차부는 특성 0이다.",
    "written": {
      "type": "integer",
      "expected": "-10"
    }
  },
  {
    "id": "gt19.hempel.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 가향 종수 3 곡면 \\(F\\) 위의 I-다발 중 기저 위에서의 다발 동형을 기준으로 비자명한 것의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "분류군은 \\(H^1(F;\\mathbb Z/2)\\cong(C_2)^6\\)이다. 영류를 제외하면 64-1=63이다.",
    "written": {
      "type": "integer",
      "expected": "63"
    }
  },
  {
    "id": "gt19.hempel.ch10.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "I-다발의 수평 경계에서 전체 공간으로의 포함은 각 연결 성분에서 기본군 단사 사상을 유도한다.",
    "why": "사영과 합성하면 피복 사상이 되고 사영은 기본군 동형을 유도한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("hempel-3m",10,["gt19.hempel.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt19.hempel.ch09.q01",
  "gt19.hempel.ch09.q02",
  "gt19.hempel.ch09.q03",
  "gt19.hempel.ch09.q04",
  "gt19.hempel.ch09.q05",
  "gt19.hempel.ch09.q06",
  "gt19.hempel.ch09.q07",
  "gt19.hempel.ch09.q08",
  "gt19.hempel.ch09.q09",
  "gt19.hempel.ch10.q01",
  "gt19.hempel.ch10.q02",
  "gt19.hempel.ch10.q03",
  "gt19.hempel.ch10.q04",
  "gt19.hempel.ch10.q05",
  "gt19.hempel.ch10.q06",
  "gt19.hempel.ch10.q07",
  "gt19.hempel.ch10.q08",
  "gt19.hempel.ch10.q09"
] });
