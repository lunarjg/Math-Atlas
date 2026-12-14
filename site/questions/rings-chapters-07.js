// Original bilingual chapter battles for pierce.
'use strict';
MA.challenge.registerTopic("rg07.pierce.ch05",[
  {
    "id": "rg07.pierce.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "0이 아닌 가군 M이 분해불가일 필요충분조건은?",
    "why": "멱등사상은 상과 핵의 직합분해를 준다.",
    "choices": [
      "모든 자기준동형이 가역",
      "자기준동형 환의 멱등원이 0과 1뿐",
      "모든 부분가군이 직합인자",
      "자기준동형 환이 가환"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg07.pierce.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 길이 분해불가 가군의 자기준동형 f에 대해 반드시 성립하는 것은?",
    "why": "Fitting 분해에서 안정화된 핵과 상 중 하나가 0이다.",
    "choices": [
      "f는 항상 항등사상",
      "f는 항상 영사상",
      "f는 가역이거나 멱영",
      "f는 항상 멱등"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg07.pierce.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소환 S에서 비가역원 전체는 무엇인가?",
    "why": "국소환의 비가역원은 유일한 극대 우아이디얼이며 Jacobson 근기이다.",
    "choices": [
      "Jacobson 근기",
      "중심",
      "모든 멱등원",
      "단위원군"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg07.pierce.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k[t]\\)-가군 \\(k[t]/(t^7)\\)의 자기준동형 환의 k-차원은? 답은 정수로 입력하라.",
    "why": "생성원 1의 상은 임의로 선택할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rg07.pierce.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=k[t]/(t^9)\\)에서 t의 세제곱을 곱하는 사상의 핵의 k-차원은? 답은 정수로 입력하라.",
    "why": "핵의 기저는 \\(t^6,t^7,t^8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rg07.pierce.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z\\)를 정수 가군으로 볼 때 어떤 진술이 옳은가?",
    "why": "자기준동형 환은 정수환이다. 비자명한 멱등원은 없지만 극대 아이디얼이 여러 개이다.",
    "choices": [
      "분해가능하고 자기준동형 환은 국소환",
      "분해가능하고 자기준동형 환은 체",
      "분해불가이고 자기준동형 환은 국소환",
      "분해불가이지만 자기준동형 환은 국소환이 아님"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg07.pierce.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 길이 가군 \\(X=A\\oplus B=C\\oplus D\\)에서 네 인자가 모두 0이 아닌 분해불가 가군이다. 반드시 옳은 것은?",
    "why": "Krull–Schmidt 정리에 의해 동형류의 중복집합이 일치한다.",
    "choices": [
      "A와 B는 동형",
      "순서를 바꾸면 두 분해의 인자들이 각각 동형",
      "A와 C는 반드시 같은 부분가군",
      "네 인자는 모두 단순"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg07.pierce.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb F_2[t]/(t^2)\\oplus\\mathbb F_2[t]/(t^4)\\)이다. 자기준동형 환의 Jacobson 근기의 원소 수를 구하라. 답은 정수로 입력하라.",
    "why": "각 Hom 공간의 차원은 두 길이의 최솟값이다. 전체 차원은 \\(2+4+2+2=10\\)이고 서로 다른 두 분해불가 인자의 잉여체가 각각 2원소이므로 반단순 몫의 차원은 2이다. 근기의 크기는 \\(2^8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "256"
    }
  },
  {
    "id": "rg07.pierce.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 길이 분해불가 가군에서 두 멱영 자기준동형의 합은 항상 멱영이다.",
    "why": "자기준동형 환은 국소환이다. 두 비가역원의 합은 비가역이며 Fitting 보조정리에 의해 멱영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("pierce",5,["rg07.pierce.ch05"]);
MA.challenge.registerTopic("rg07.pierce.ch06",[
  {
    "id": "rg07.pierce.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 환 R에서 사영 좌가군의 특징은?",
    "why": "사영 가군은 자유 가군의 직합인자와 정확히 일치한다.",
    "choices": [
      "모든 자유 가군의 몫",
      "모든 단순 가군",
      "어떤 자유 가군의 직합인자",
      "모든 자유 가군의 부분가군"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg07.pierce.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(e^2=e\\in R\\)일 때 좌가군 R의 직합분해는?",
    "why": "오른쪽에서 e를 곱하는 멱등사상의 상과 핵을 취한다.",
    "choices": [
      "\\(Re\\oplus R(1-e)\\)",
      "\\(Re\\oplus Re\\)",
      "\\(eR\\oplus (1-e)R\\) (항상 좌가군)",
      "\\(R\\oplus R\\) (항상)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg07.pierce.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한차원 k-대수 A의 근기를 J라 하자. 원시 멱등원 e에 대한 \\(Ae/JAe\\)는?",
    "why": "원시 멱등원에 대응하는 분해불가 사영 가군의 top은 단순하다.",
    "choices": [
      "항상 0",
      "항상 A와 동형",
      "항상 두 단순 가군의 직합",
      "단순 가군"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg07.pierce.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=M_5(k)\\)에서 \\(e=E_{11}\\)일 때 \\(Ae\\)의 k-차원은? 답은 정수로 입력하라.",
    "why": "첫 번째 열만 자유롭게 선택할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rg07.pierce.ch06.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 상삼각 \\(4\\times4\\) 행렬 대수 \\(A\\)에서 왼쪽 가군 \\(AE_{33}\\)의 socle의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "근기 \\(J\\)는 대각 성분이 모두 영인 상삼각 행렬로 이루어지며, socle은 \\(J\\)가 소멸시키는 부분이다. \\(AE_{33}\\)의 기저는 \\(E_{13},E_{23},E_{33}\\)이고, 각각 \\(E_{12},E_{13}\\)을 곱하여 확인하면 둘째와 셋째 계수는 영이어야 한다. 따라서 socle은 \\(kE_{13}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "rg07.pierce.ch06.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x]/(x^2)\\), \\(S=A/(x)\\)이다. 자연 전사 \\(A\\to S\\)에 대해 옳은 것은?",
    "why": "분할이 존재하면 1의 원상은 x에 의해 소멸되어야 하므로 (x)에 속한다. 이는 원상이 1로 사상된다는 조건에 모순이다.",
    "choices": [
      "S는 사영이고 전사는 분할",
      "S는 사영이 아니고 전사는 분할되지 않음",
      "S는 사영이 아니지만 전사는 분할",
      "A는 사영이 아님"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg07.pierce.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한차원 대수 A의 유한 생성 사영 가군 P,Q에 대해 \\(P/JP\\cong Q/JQ\\)이다. 무엇을 결론 내릴 수 있는가?",
    "why": "top의 동형을 사영성으로 올리면 Nakayama 보조정리에 의해 전사가 된다. 분할 후 핵의 top이 0이므로 핵도 0이다.",
    "choices": [
      "P와 Q는 반드시 자유",
      "P와 Q는 반드시 단순",
      "P와 Q는 동형",
      "P와 Q는 반드시 영가군"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg07.pierce.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(k)\\times k[t]/(t^3)\\)이다. 유한 생성 사영 좌가군 P의 top이 첫 번째 인자의 단순 가군 3개와 두 번째 인자의 단순 가군 4개의 직합일 때 P의 k-차원은? 답은 정수로 입력하라.",
    "why": "두 단순 가군의 사영 덮개의 차원은 각각 2와 3이다. top이 사영 가군의 중복도를 결정하므로 \\(3\\cdot2+4\\cdot3=18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "rg07.pierce.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한차원 대수 A에서 모든 분해불가 사영 좌가군이 단순하면 A는 반단순이다.",
    "why": "정칙 좌가군은 유한 개의 분해불가 사영 가군으로 분해된다. 가정에 의해 모두 단순하므로 정칙 가군이 반단순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("pierce",6,["rg07.pierce.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rg07.pierce.ch05.q01",
  "rg07.pierce.ch05.q02",
  "rg07.pierce.ch05.q03",
  "rg07.pierce.ch05.q04",
  "rg07.pierce.ch05.q05",
  "rg07.pierce.ch05.q06",
  "rg07.pierce.ch05.q07",
  "rg07.pierce.ch05.q08",
  "rg07.pierce.ch05.q09",
  "rg07.pierce.ch06.q01",
  "rg07.pierce.ch06.q02",
  "rg07.pierce.ch06.q03",
  "rg07.pierce.ch06.q04",
  "rg07.pierce.ch06.q05",
  "rg07.pierce.ch06.q06",
  "rg07.pierce.ch06.q07",
  "rg07.pierce.ch06.q08",
  "rg07.pierce.ch06.q09"
] });
