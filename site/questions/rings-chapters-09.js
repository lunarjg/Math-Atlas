// Original bilingual chapter battles for gw.
'use strict';
MA.challenge.registerTopic("rg09.goodearl.ch04",[
  {
    "id": "rg09.goodearl.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위에서 \\(R=k\\times k\\)가 \\(k^3\\)에 \\((a,b)(x,y,z)=(ax,ay,bz)\\)로 작용한다. 표준기저를 \\(e_1,e_2,e_3\\)라 할 때 다음 중 \\(R\\)-부분가군이 아닌 직선은?",
    "why": "혼합 직선의 벡터 \\(e_1+e_3\\)에 \\((1,0)\\)을 작용시키면 직선에 없는 \\(e_1\\)이 된다. 나머지 직선에서는 두 환 성분 중 하나가 스칼라로 작용한다.",
    "choices": [
      "\\(k e_1\\)",
      "\\(k(e_1+e_3)\\)",
      "\\(k(e_1+e_2)\\)",
      "\\(k e_3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg09.goodearl.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨 군 \\(\\mathbb Z/12\\mathbb Z\\)의 소클(socle)의 위수는?",
    "why": "소클은 위수 2와 3인 부분군의 합이므로 위수 6이다.",
    "choices": [
      "2",
      "4",
      "6",
      "12"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg09.goodearl.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역 위의 비틀림 없는 가군에서 영이 아닌 스칼라에 의한 곱셈은?",
    "why": "비틀림 없음의 정의에 따라 핵이 0이다.",
    "choices": [
      "단사",
      "항상 전사",
      "항상 영사상",
      "항상 항등사상"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg09.goodearl.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=(\\mathbb Z/8\\mathbb Z)\\oplus(\\mathbb Z/9\\mathbb Z)\\)의 조성 길이를 구하라. 답은 정수로 입력하라.",
    "why": "첫째 인자는 위수 2의 단순 인자 세 개, 둘째 인자는 위수 3의 단순 인자 두 개를 갖는다. 길이는 직합에 대해 가법이므로 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rg09.goodearl.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 아르틴 가군은 부분가군의 내림 사슬 조건을 만족한다.",
    "why": "이는 아르틴 가군의 정의이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg09.goodearl.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P=\\mathbb Z[1/p]/\\mathbb Z\\)에서 p는 소수이다. P에 대한 옳은 설명은?",
    "why": "모든 진부분군은 유한 순환 p-군이므로 내림 사슬은 안정된다. 위수 \\(p^n\\)인 부분군의 오름 사슬은 안정되지 않는다.",
    "choices": [
      "뇌터이지만 아르틴이 아니다",
      "반단순이다",
      "비틀림이 없다",
      "아르틴이지만 뇌터가 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg09.goodearl.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정역 R 위의 유한 생성 비틀림 없는 가군 M이 반단순이고 0이 아니면 무엇이 반드시 성립하는가?",
    "why": "단순 직합인자 하나는 \\(R/\\mathfrak m\\) 꼴이다. 비틀림 없음은 \\(\\mathfrak m=0\\)을 강제하므로 R은 체이다.",
    "choices": [
      "R은 체가 아니다",
      "R은 체이다",
      "M은 반드시 1차원이다",
      "R은 유한 체이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg09.goodearl.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z^2/\\langle(6,9),(4,10)\\rangle\\)의 소클의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "행렬 원소의 최대공약수는 1이고 행렬식은 24이므로 Smith 표준형은 (1,24)이다. 따라서 M은 위수 24인 순환군이고 소클의 위수는 2·3=6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rg09.goodearl.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]/(x,y)^3\\)에서 \\(M=R/(x^2,xy)\\)라 하자. R-가군 M의 소클의 k-차원을 구하라. 답은 정수로 입력하라.",
    "why": "M의 기저는 \\(1,x,y,y^2\\)이다. 유일한 극대이상 (x,y)에 의해 소멸되는 원소는 정확히 x와 \\(y^2\\)의 선형결합이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("gw",4,["rg09.goodearl.ch04"]);
MA.challenge.registerTopic("rg09.goodearl.ch05",[
  {
    "id": "rg09.goodearl.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단사 포락 \\(E(M)\\)에서 M의 포함은 어떤 확장인가?",
    "why": "단사 포락은 본질적 단사 확장이다.",
    "choices": [
      "항상 분할 확장",
      "자유 확장",
      "본질적 확장",
      "항상 진확장"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg09.goodearl.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군 \\(\\mathbb Z\\)의 단사 포락은?",
    "why": "유리수 군은 가분이므로 단사이고 모든 영 아닌 부분군은 정수와 영 아닌 교집합을 갖는다.",
    "choices": [
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg09.goodearl.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단사 가군 I가 M의 부분가군이면 무엇이 성립하는가?",
    "why": "I의 항등사상을 M으로 연장하면 포함의 왼쪽 역을 얻는다.",
    "choices": [
      "M은 단순이다",
      "M은 단사이다",
      "I=M이다",
      "I는 M의 직합인자이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg09.goodearl.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=\\mathbb Z\\oplus\\mathbb Z/3\\)의 정수 가군 단사 포락에서 비틀림 부분군을 나눈 몫의 \\(\\mathbb Q\\)-차원은?",
    "why": "유한 직합의 단사 포락은 각 인자의 포락의 직합이다. 포락은 \\(\\mathbb Q\\oplus(\\mathbb Z[1/3]/\\mathbb Z)\\)이고, 둘째 인자는 비틀림군이므로 나머지는 1차원이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "rg09.goodearl.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단사 가군의 단사 포락은 원래 가군과 동형이다.",
    "why": "원래 가군 자체가 본질적 단사 확장이며 포락은 동형까지 유일하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg09.goodearl.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\subseteq B\\subseteq C\\)이고 A가 B에서 본질적이며 B가 C에서 본질적이다. C가 단사이면 무엇이 성립하는가?",
    "why": "C의 영 아닌 부분가군은 B와 영 아닌 교집합을 가지며 그 교집합은 A와 영 아닌 교집합을 갖는다. 따라서 C는 A의 본질적 단사 확장이다.",
    "choices": [
      "A는 단사이다",
      "B는 반드시 C와 같다",
      "C는 A의 단사 포락이다",
      "A는 C의 직합인자이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg09.goodearl.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[t]/(t^2)\\)에서 단순 가군 \\(S=R/(t)\\)의 단사 포락은?",
    "why": "R의 k-쌍대 \\(D(R)\\)는 단사이다. 곱의 t 계수를 취하는 비퇴화 쌍선형 형식으로 R과 D(R)이 동형이다. (t)는 R의 모든 영 아닌 이상과 만나므로 S의 본질적 확장이다.",
    "choices": [
      "S",
      "R",
      "\\(R\\oplus R\\)",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg09.goodearl.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]/(x,y)^2\\)이고 \\(S=R/(x,y)\\)이다. \\(E_R(S)\\)의 k-차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(D(R)=\\operatorname{Hom}_k(R,k)\\)는 단사이다. 소클은 극대이상을 소멸시키는 함수들로 1차원이다. 유한 길이 가군의 소클은 본질적이므로 D(R)이 포락이며 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rg09.goodearl.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)라 하자. \\(E_{\\mathbb Z}(M)\\)에서 6에 의해 소멸되는 원소의 수를 구하라. 답은 정수로 입력하라.",
    "why": "소수별 분해와 유한 직합의 포락 성질에 의해 포락은 Prüfer 2-군 두 개와 Prüfer 3-군 두 개의 직합이다. 따라서 원소 수는 \\(2^2\\cdot3^2=36\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  }
]);
MA.challenge.assignTopics("gw",5,["rg09.goodearl.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rg09.goodearl.ch04.q01",
  "rg09.goodearl.ch04.q02",
  "rg09.goodearl.ch04.q03",
  "rg09.goodearl.ch04.q04",
  "rg09.goodearl.ch04.q05",
  "rg09.goodearl.ch04.q06",
  "rg09.goodearl.ch04.q07",
  "rg09.goodearl.ch04.q08",
  "rg09.goodearl.ch04.q09",
  "rg09.goodearl.ch05.q01",
  "rg09.goodearl.ch05.q02",
  "rg09.goodearl.ch05.q03",
  "rg09.goodearl.ch05.q04",
  "rg09.goodearl.ch05.q05",
  "rg09.goodearl.ch05.q06",
  "rg09.goodearl.ch05.q07",
  "rg09.goodearl.ch05.q08",
  "rg09.goodearl.ch05.q09"
] });
