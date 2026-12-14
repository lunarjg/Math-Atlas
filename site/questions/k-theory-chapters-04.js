// Original bilingual chapter battles for kbook.
'use strict';
MA.challenge.registerTopic("kt04.weibel.ch04",[
  {
    "id": "kt04.weibel.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Quillen의 plus 구성에서 안정 일반선형군의 어떤 부분군을 죽이는가?",
    "why": "안정 기본행렬군 \\(E(R)\\)은 완전군이며 plus 구성의 대상이다.",
    "choices": [
      "\\(GL(R)\\)",
      "\\(E(R)\\)",
      "\\(R^\\times\\)",
      "\\(K_0(R)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt04.weibel.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\)의 \\(K_1(F)\\)을 행렬식으로 식별하면?",
    "why": "안정 특수선형군은 기본행렬로 생성되므로 행렬식이 동형을 유도한다.",
    "choices": [
      "\\(F\\)",
      "\\(\\mathbb Z\\)",
      "\\(F^\\times\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt04.weibel.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정확범주 \\(\\mathcal E\\)에 대한 Quillen Q 구성에서 \\(K_2(\\mathcal E)\\)의 정의는?",
    "why": "정의는 \\(K_n(\\mathcal E)=\\pi_{n+1}(BQ\\mathcal E,0)\\)이다.",
    "choices": [
      "\\(\\pi_0(BQ\\mathcal E)\\)",
      "\\(\\pi_1(BQ\\mathcal E)\\)",
      "\\(\\pi_2(BQ\\mathcal E)\\)",
      "\\(\\pi_3(BQ\\mathcal E)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt04.weibel.ch04.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(F\\)에서 유한차원 벡터공간의 정확함자 \\(V\\mapsto V\\oplus V\\oplus V\\)가 \\(K_1(F)\\)에 유도하는 사상은?",
    "why": "가법성에 의해 항등사상의 세 배이다. 행렬식의 곱셈 표기에서는 세제곱이다.",
    "choices": [
      "\\(u\\mapsto u^3\\)",
      "\\(u\\mapsto 3u\\)",
      "\\(u\\mapsto u\\)",
      "\\(u\\mapsto u^{-1}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt04.weibel.ch04.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환 \\(R\\)에 대해 \\(K_1(R)=0\\)이면 \\(BGL(R)^+\\)에 관해 반드시 성립하는 것은?",
    "why": "기본군은 \\(K_1(R)\\)이다. 그러나 고차 호모토피군까지 소멸할 필요는 없다. 예를 들어 \\(\\mathbb F_2\\)의 \\(K_3\\)은 위수 3이다.",
    "choices": [
      "축약 가능하다",
      "단일연결이다",
      "모든 양의 차수 호몰로지가 0이다",
      "반드시 이산공간이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt04.weibel.ch04.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 자기동형 \\(a\\mapsto a^9\\)이 \\(K_1(\\mathbb F_{81})\\)에 유도하는 자기동형에서 고정되는 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "행렬식의 자연성에 따라 고정 원소는 \\(\\mathbb F_{81}^{\\times}\\)에서 \\(u^9=u\\)를 만족하는 원소로, 위수 80인 순환군에서 \\(u^8=1\\)의 해 8개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "kt04.weibel.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K_1(\\mathbb F_{16})\\)에서 네제곱 사상과 여섯제곱 사상의 합성의 핵의 원소 수는? 답은 정수로 입력하라.",
    "why": "위수 15인 순환군에서 합성은 24제곱이다. 핵의 위수는 \\(\\gcd(15,24)=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "kt04.weibel.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_{27}\\) 위 벡터공간에서 \\(\\mathbb F_3\\)으로 스칼라 제한할 때 유도되는 \\(K_1\\) 사상의 핵의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "행렬식 아래 사상은 체 노름 \\(u\\mapsto u^{13}\\)이다. 위수 26인 순환군에서 상의 위수는 2이므로 핵의 위수는 13이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "kt04.weibel.ch04.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "plus 구성 사상 \\(BGL(R)\\to BGL(R)^+\\)은 정수 계수 호몰로지 동형을 유도한다.",
    "why": "이는 plus 구성의 기본 성질이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("kbook",4,["kt04.weibel.ch04"]);
MA.challenge.registerTopic("kt04.weibel.ch05",[
  {
    "id": "kt04.weibel.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 Noether 환 \\(R\\)에 대해 다항식 포함이 유도하는 \\(K_n(R)\\to K_n(R[t])\\)은?",
    "why": "호모토피 불변성에 의해 모든 \\(n\\ge0\\)에서 동형이다.",
    "choices": [
      "동형",
      "항상 영사상",
      "단사이지만 전사가 아님",
      "전사이지만 단사가 아님"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt04.weibel.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(F\\)에 대한 기본 정리에서 \\(K_2(F[t,t^{-1}])\\)의 분해는?",
    "why": "체는 정칙이므로 Nil 항이 사라지고 차수가 하나 낮은 항이 추가된다.",
    "choices": [
      "\\(K_2(F)\\)",
      "\\(K_2(F)\\oplus K_2(F)\\)",
      "\\(K_2(F)\\oplus K_1(F)\\)",
      "\\(K_1(F)\\oplus K_0(F)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt04.weibel.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한체 \\(\\mathbb F_q\\)의 \\(K_4\\)는 무엇인가?",
    "why": "Quillen의 계산에서 양의 짝수 차수 K 군은 0이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/(q^2-1)\\)",
      "\\(\\mathbb Z/(q^4-1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt04.weibel.ch05.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_3[\\varepsilon]/(\\varepsilon^2)\\)에서 \\(K_1(R)\\to K_1(R[t])\\)이 전사가 아님을 보이는 원소는?",
    "why": "\\(1+\\varepsilon t\\)는 역원 \\(1-\\varepsilon t\\)를 가지며 행렬식이 비상수이다. 상수 환에서 온 클래스의 행렬식은 상수이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(1+\\varepsilon\\)",
      "\\(1+\\varepsilon t\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt04.weibel.ch05.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "이산부치환 \\(A\\)의 분수체 \\(L\\), 잉여체 \\(k\\), 균등화원 \\(\\pi\\)를 잡자. 국소화 경계 \\(K_1(L)\\to K_0(k)\\cong\\mathbb Z\\)의 부호를 \\(\\partial[\\pi]=1\\)로 정한다. 그 핵은?",
    "why": "경계는 정규화된 부치이다. 모든 비영 원소는 균등화원의 정수 거듭제곱과 단원의 곱으로 유일하게 표현된다.",
    "choices": [
      "\\(A^\\times\\)",
      "\\(L^\\times\\)",
      "\\(\\langle\\pi\\rangle\\)",
      "\\(\\{1\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt04.weibel.ch05.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K_3(\\mathbb F_4)\\)의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "유한체 계산에서 \\(K_{2i-1}(\\mathbb F_q)\\cong\\mathbb Z/(q^i-1)\\)이므로 15이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "kt04.weibel.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K_2(\\mathbb F_5[x^{\\pm1},y^{\\pm1}])\\)의 자유 아벨 부분의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "기본 정리를 두 번 적용하면 \\(K_2(\\mathbb F_5)\\oplus K_1(\\mathbb F_5)^2\\oplus K_0(\\mathbb F_5)\\)이다. 앞 두 항은 유한하고 마지막은 정수군이므로 계수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "kt04.weibel.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[[t]]\\)의 국소화 경계를 \\(\\partial[t]=1\\)로 정규화한다. \\(K_1(\\mathbb Q((t)))\\)에서 \\(\\partial[(t^3+t^5)/(t^7-t^8)]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "분자와 분모의 부치는 각각 3과 7이다. 나머지 인자는 단원이므로 경계는 \\(3-7=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "kt04.weibel.ch05.q09",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 Noether 환에 대한 고차 K 이론의 호모토피 불변성은 다항식 변수를 두 개 추가할 때에도 적용된다.",
    "why": "다항식 환도 정칙 Noether 환이므로 정리를 연속 두 번 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("kbook",5,["kt04.weibel.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt04.weibel.ch04.q01",
  "kt04.weibel.ch04.q02",
  "kt04.weibel.ch04.q03",
  "kt04.weibel.ch04.q04",
  "kt04.weibel.ch04.q05",
  "kt04.weibel.ch04.q06",
  "kt04.weibel.ch04.q07",
  "kt04.weibel.ch04.q08",
  "kt04.weibel.ch04.q09",
  "kt04.weibel.ch05.q01",
  "kt04.weibel.ch05.q02",
  "kt04.weibel.ch05.q03",
  "kt04.weibel.ch05.q04",
  "kt04.weibel.ch05.q05",
  "kt04.weibel.ch05.q06",
  "kt04.weibel.ch05.q07",
  "kt04.weibel.ch05.q08",
  "kt04.weibel.ch05.q09"
] });
