// Original bilingual chapter battles for eisenbud.
'use strict';
MA.challenge.registerTopic("ca18.eisenbud.ch19",[
  {
    "id": "ca18.eisenbud.ch19.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 국소환 \\(R=k[[x,y,z]]\\)에서 \\(R/(x,y)\\)의 자유 분해를 생각하자. 표시된 자유 가군들이 차례로 나타나는, 증대 사상을 생략한 최소 자유 분해는?",
    "why": "\\(x,y\\)는 정칙열이므로 Koszul 분해가 최소이다.",
    "choices": [
      "\\(0\\to R\\to R\\)",
      "\\(0\\to R\\to R^2\\to R\\)",
      "\\(0\\to R^2\\to R\\)",
      "\\(0\\to R\\to R^3\\to R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca18.eisenbud.ch19.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y]]\\), \\(M=R/(x^2,xy,y^2)\\)일 때 \\(\\dim_k\\operatorname{Tor}_1^R(M,k)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "아이디얼의 최소 생성원은 세 개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca18.eisenbud.ch19.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y,z]]\\)에서 \\(M=R/(x)\\)의 깊이는?",
    "why": "\\(M\\)은 두 변수의 정칙 국소환이며 \\(y,z\\)가 최대 정칙열이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca18.eisenbud.ch19.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[t]]\\) 위 복합체 \\(0\\to R\\xrightarrow{t}R\\to0\\)는 최소 자유 복합체이다.",
    "why": "미분의 성분이 극대 아이디얼에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca18.eisenbud.ch19.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y]]\\)에서 \\(R/(x)\\otimes_R R/(y)\\)와 동형인 가군은?",
    "why": "몫 가군의 텐서곱은 아이디얼의 합에 대한 몫이다.",
    "choices": [
      "\\(R\\)",
      "\\(R/(xy)\\)",
      "\\(R/(x)\\)",
      "\\(k\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca18.eisenbud.ch19.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y,z]]\\), \\(M=R/(xy,xz,yz)\\)라 하자. \\(\\dim_k\\operatorname{Tor}_2^R(M,k)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "세 생성원 사이의 두 관계 \\((z,-y,0)\\), \\((z,0,-x)\\)가 자유 기저이다. 실제로 관계 \\(axy+bxz+cyz=0\\)를 각각 \\(y,x\\)로 나눈 몫환에서 보면 \\(b\\in(y)\\), \\(c\\in(x)\\)이고, 이를 대입해 \\(a\\)가 정해진다. 두 관계의 성분이 극대 아이디얼에 속하므로 분해는 최소이고 두 번째 Betti 수는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca18.eisenbud.ch19.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y]]\\), \\(M=R/(x^2,xy)\\), \\(S=R/(y)\\)라 하자. \\(M\\)의 최소 자유 분해에 \\(S\\)를 텐서한 뒤 양의 차수 호몰로지는?",
    "why": "관계 열벡터 \\((-y,x)\\)와 생성원 행벡터 \\((x^2,xy)\\)는 환 변경 뒤 각각 \\((0,x)\\)와 \\((x^2,0)\\)이 된다. \\(S=k[[x]]\\)에서 \\(x\\)는 비영인자이므로 첫 사상은 단사이며 다음 사상의 핵은 둘째 성분이다. 따라서 \\(H_1\\cong S/(x)\\), \\(H_2=0\\)이다.",
    "choices": [
      "\\(H_1=S\\)이고 나머지는 모두 영",
      "\\(H_1\\cong S/(x)\\)이고 나머지는 모두 영",
      "모두 영",
      "\\(H_2=S\\)이고 나머지는 모두 영"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca18.eisenbud.ch19.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y,z,w]]\\) 위 유한 생성 가군 \\(M\\)의 최소 자유 분해에서 마지막 비영 항이 3차에 있다. \\(\\operatorname{depth}_R M\\)은? 답은 정수로 입력하라.",
    "why": "최소성으로 사영 차원이 3이다. Auslander–Buchsbaum 공식으로 깊이는 \\(4-3=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca18.eisenbud.ch19.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y]]\\) 위 유한 생성 가군 \\(M\\)이 깊이 2이고 \\(\\dim_k M/\\mathfrak mM=4\\)이다. 반드시 성립하는 것은?",
    "why": "정칙성으로 유한 사영 차원이고 Auslander–Buchsbaum 공식으로 사영 차원 0이다. 국소환 위 유한 사영 가군은 자유이며 Nakayama 보조정리로 계수는 4이다.",
    "choices": [
      "\\(M\\cong R^2\\)",
      "\\(M\\cong R^4\\)",
      "\\(M\\)은 유한 길이이다",
      "\\(M\\)은 비자유이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("eisenbud",19,["ca18.eisenbud.ch19"]);
MA.challenge.registerTopic("ca18.eisenbud.ch21",[
  {
    "id": "ca18.eisenbud.ch21.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y]]\\), \\(A=R/(x^3)\\)이다. 표준 가군 \\(\\omega_A=\\operatorname{Ext}^1_R(A,R)\\)는?",
    "why": "길이 1의 자유 분해를 쌍대화하면 \\(x^3\\) 곱셈의 여핵인 \\(A\\)를 얻는다.",
    "choices": [
      "\\(A\\)",
      "\\(R\\)",
      "\\(k\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca18.eisenbud.ch21.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[[x,y]]/(x^2,y^3)\\)의 socle의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "두 변수 모두에 의해 소멸되는 단항식은 \\(xy^2\\) 하나뿐이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca18.eisenbud.ch21.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[[x,y]]/(x^2,xy,y^2)\\)에 대한 옳은 판정은?",
    "why": "0차원 국소환은 Cohen–Macaulay이고 socle은 \\(x,y\\)의 상으로 생성되어 차원이 2이므로 Gorenstein이 아니다.",
    "choices": [
      "정칙이다",
      "Gorenstein이다",
      "Cohen–Macaulay이지만 Gorenstein은 아니다",
      "Cohen–Macaulay이 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca18.eisenbud.ch21.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[[x,y,z]]/(xy)\\)는 2차원 Gorenstein 국소환이다.",
    "why": "정칙 국소환에서 비영인 비영인자 하나로 나눈 초곡면 환이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca18.eisenbud.ch21.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[[t]]\\)의 표준 가군을 \\(A\\)로 잡는다. \\(\\operatorname{Ext}^1_A(A/(t^4),A)\\)는?",
    "why": "자유 분해를 쌍대화하면 \\(t^4\\) 곱셈의 여핵을 얻는다.",
    "choices": [
      "\\(0\\)",
      "\\(A\\)",
      "\\(A/(t)\\)",
      "\\(A/(t^4)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca18.eisenbud.ch21.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[[x,y,z]]/(x,y)^3\\)의 표준 가군의 최소 생성원 수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)는 정칙이고 \\(A\\)는 1차원 Cohen–Macaulay이다. 표준 가군을 \\(z\\)로 나누면 Artin 몫의 표준 가군이다. 그 최소 생성원 수는 socle 차원이며 \\(x^2,xy,y^2\\)가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca18.eisenbud.ch21.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[[x,y]]/(x^2,xy,y^3)\\)이고 \\(\\omega_A=\\operatorname{Hom}_k(A,k)\\)이다. \\(A\\)-가군 \\(\\omega_A/y\\omega_A\\)와 동형인 것은?",
    "why": "이는 \\((0:_A y)\\)의 \\(k\\)-쌍대이다. \\(0:_A y\\)는 \\(x,y^2\\)가 기저이며 극대 아이디얼이 그 전체를 소멸시키므로, 쌍대도 \\(k^2\\)이다.",
    "choices": [
      "\\(A/(y)\\)",
      "\\(k^2\\)",
      "\\(k\\)",
      "\\(A/(x)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca18.eisenbud.ch21.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[[x,y]]/(x^3,x^2y,xy^2,y^4)\\)이다. \\(\\omega_A\\)의 최소 생성원 수를 구하라. 답은 정수로 입력하라.",
    "why": "Artin 국소환에서 표준 가군의 최소 생성원 수는 socle 차원이다. 살아남는 단항식 중 두 변수 모두에 의해 소멸되는 것은 \\(x^2,xy,y^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca18.eisenbud.ch21.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[[x,y,z]]/(x^2,xy,y^2)\\)이고 \\(B=A/(z)\\)이다. 옳은 설명은?",
    "why": "\\(z\\)는 정칙이고 \\(A\\)는 Cohen–Macaulay이다. 따라서 \\(\\omega_B\\cong\\omega_A/z\\omega_A\\)이다. \\(B\\)의 socle 차원이 2이므로 두 환 모두 Gorenstein이 아니다.",
    "choices": [
      "\\(A\\)만 Gorenstein이다",
      "\\(B\\)만 Gorenstein이다",
      "\\(\\omega_B\\cong\\omega_A/z\\omega_A\\)이고 둘 다 Gorenstein이 아니다",
      "\\(z\\)는 영인자이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("eisenbud",21,["ca18.eisenbud.ch21"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca18.eisenbud.ch19.q01",
  "ca18.eisenbud.ch19.q02",
  "ca18.eisenbud.ch19.q03",
  "ca18.eisenbud.ch19.q04",
  "ca18.eisenbud.ch19.q05",
  "ca18.eisenbud.ch19.q06",
  "ca18.eisenbud.ch19.q07",
  "ca18.eisenbud.ch19.q08",
  "ca18.eisenbud.ch19.q09",
  "ca18.eisenbud.ch21.q01",
  "ca18.eisenbud.ch21.q02",
  "ca18.eisenbud.ch21.q03",
  "ca18.eisenbud.ch21.q04",
  "ca18.eisenbud.ch21.q05",
  "ca18.eisenbud.ch21.q06",
  "ca18.eisenbud.ch21.q07",
  "ca18.eisenbud.ch21.q08",
  "ca18.eisenbud.ch21.q09"
] });
