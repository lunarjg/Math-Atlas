// Original bilingual chapter battles for lam2.
'use strict';
MA.challenge.registerTopic("ri02.lam2.ch06",[
  {
    "id": "ri02.lam2.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위 유한차 대수 \\(A\\)가 Frobenius라는 조건은?",
    "why": "정의상 왼쪽 정칙 가군과 그 쌍대 가군이 동형이다.",
    "choices": [
      "가환이다",
      "\\({}_AA\\cong {}_A A^*\\), 단 \\((a\\cdot f)(b)=f(ba)\\)",
      "반단순이다",
      "국소환이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri02.lam2.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "QF 환 위 왼쪽 가군에 대해 항상 성립하는 것은?",
    "why": "QF 환에서는 사영 가군과 단사 가군의 클래스가 일치한다.",
    "choices": [
      "모든 가군이 자유이다",
      "모든 가군이 단사이다",
      "사영 가군과 단사 가군이 일치한다",
      "모든 단순 가군이 사영이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri02.lam2.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=k[x]/(x^7)\\)에서 왼쪽 정칙 가군의 socle의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "socle은 x에 의해 소멸되는 부분으로 x의 6제곱이 생성한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ri02.lam2.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x,y]/(x^2,y^3)\\)에서 Frobenius 함수로 \\(xy^2\\)의 계수를 취한다. 쌍선형 형식 \\(B(a,b)=\\lambda(ab)\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "여섯 단항식 각각은 지수가 보완되는 유일한 단항식과 짝을 이루므로 행렬은 순열행렬이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ri02.lam2.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x]/(x^2)\\)의 단순 왼쪽 가군 \\(S=A/(x)\\)는 어떤 성질을 갖는가?",
    "why": "몫 사상이 분할되면 국소환 A에 비자명 멱등원이 생긴다. A는 QF이므로 단사도 아니다.",
    "choices": [
      "사영이고 단사이다",
      "사영이지만 단사가 아니다",
      "단사이지만 사영이 아니다",
      "둘 다 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri02.lam2.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]/(x,y)^2\\)가 Frobenius가 아닌 이유는?",
    "why": "국소 대수의 쌍대 정칙 가군의 socle은 A/J의 쌍대이므로 1차원이나 A의 socle은 2차원이다.",
    "choices": [
      "두 정칙 가군과 쌍대의 socle 차원이 다르다",
      "유한차가 아니다",
      "항등원이 없다",
      "Jacobson 근기가 0이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri02.lam2.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한차 대수 A에서 선형 함수 \\(\\lambda:A\\to k\\)에 대해 \\(\\ker\\lambda\\)가 비영 왼쪽 아이디얼을 포함하지 않는다. 무엇이 따르는가?",
    "why": "\\(a\\mapsto[b\\mapsto\\lambda(ba)]\\)의 핵은 0이고 양쪽 차원이 같아 왼쪽 가군 동형이다.",
    "choices": [
      "A는 반드시 가환이다",
      "A는 반드시 반단순이다",
      "A는 Frobenius이다",
      "함수는 반드시 대수 준동형이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri02.lam2.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x]/(x^5)\\), \\(M=A/(x^2)\\)이다. 왼쪽 A-가군 M의 단사 포락의 k-차원은? 답은 정수로 입력하라.",
    "why": "M은 아이디얼 (x의 3제곱)과 동형이다. 모든 비영 아이디얼이 이 아이디얼과 만나므로 본질적 부분가군이고 A는 자기단사이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ri02.lam2.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 유한차 Frobenius 대수에서 모든 유한 생성 왼쪽 가군은 단사 가군에 매장되며, 그 단사 가군을 유한 생성 사영 가군으로 선택할 수 있다.",
    "why": "유한차 M의 쌍대는 유한 생성 오른쪽 가군이다. 유한 자유 오른쪽 가군에서의 전사를 쌍대화하면 M이 유한 개의 A 쌍대의 직합에 매장된다. Frobenius 조건으로 이는 자유이며 단사이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("lam2",6,["ri02.lam2.ch06"]);
MA.challenge.registerTopic("ri02.lam2.ch07",[
  {
    "id": "ri02.lam2.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=M_3(k)\\)에서 \\(e=E_{11}\\)일 때 모서리 환 \\(eRe\\)는?",
    "why": "첫 번째 대각 성분만 남는다.",
    "choices": [
      "\\(k\\)",
      "\\(M_2(k)\\)",
      "\\(R\\)",
      "영환"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri02.lam2.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Morita 동치가 반드시 보존하는 성질은?",
    "why": "가군 범주의 동치는 전사와 사영 가군의 올림 성질을 보존한다.",
    "choices": [
      "환의 가환성",
      "가군의 사영성",
      "환의 원소 개수",
      "환의 행렬 크기"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri02.lam2.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=M_4(k)\\)의 표준 왼쪽 열 가군을 \\(S\\)라 하자. 왼쪽 정칙 가군 \\(R\\)을 \\(S\\)의 직합으로 나타내면 몇 개의 복사본이 필요한가? 답은 정수로 입력하라.",
    "why": "왼쪽 행렬 곱셈은 각 열에 독립적으로 작용한다. 네 열이 각각 표준 가군을 이루므로 복사본은 네 개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ri02.lam2.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=M_2(k)\\), \\(e=E_{11}\\)이다. 왼쪽 정칙 가군에 Morita 함자 \\(M\\mapsto eM\\)를 적용한 결과의 k-차원은? 답은 정수로 입력하라.",
    "why": "eR은 첫 행만 비영일 수 있으므로 2차원이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ri02.lam2.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "왼쪽 R-가군 M에 대해 \\(\\operatorname{Hom}_R({}_RR,M)\\)의 원소를 결정하는 데이터는?",
    "why": "R-선형 사상은 1의 상 m으로 결정되고 임의의 m은 r을 rm으로 보내는 사상을 준다.",
    "choices": [
      "M의 생성원 전체",
      "R의 중심 원소",
      "M의 자기동형",
      "M의 임의의 원소 하나"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri02.lam2.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k\\times k\\), \\(e=(1,0)\\)이다. 함자 \\(M\\mapsto eM\\)가 왼쪽 가군 범주의 동치가 아닌 이유는?",
    "why": "두 번째 인자로 작용하는 비영 단순 가군을 영 가군으로 보내므로 충실하지 않다.",
    "choices": [
      "e는 멱등원이 아니다",
      "eRe는 환이 아니다",
      "비영 가군을 영 가군으로 보낸다",
      "함자가 가법적이지 않다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri02.lam2.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "항등원이 있는 환 R과 멱등원 e에 대해 왼쪽 가군 함자 \\(M\\mapsto eM\\)가 Morita 동치를 주도록 보장하는 조건은?",
    "why": "ReR=R이면 e는 충만 멱등원이며 Re는 왼쪽 사영 생성원이다.",
    "choices": [
      "\\(eR=Re\\)",
      "\\(ReR=R\\)",
      "\\(eRe\\)가 가환",
      "\\(e\\ne0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri02.lam2.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t]/(t^3)\\), \\(R=M_5(A)\\), \\(e=E_{11}\\)이다. 왼쪽 R-가군 \\(P=(Re)^3\\)의 자기준동형 대수의 k-차원은? 답은 정수로 입력하라.",
    "why": "Morita 동치로 P는 A의 세 복사본에 대응한다. 자기준동형 대수는 3차 정사각행렬 대수이고 각 성분은 3차원이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "ri02.lam2.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Morita 동치인 두 환 중 하나가 왼쪽 자기단사이면 다른 하나도 왼쪽 자기단사이다.",
    "why": "다른 환의 왼쪽 정칙 가군은 동치 아래 유한 생성 사영 가군에 대응한다. 이는 자기단사 환의 유한 자유 가군의 직합인자이므로 단사이다. 동치는 단사성을 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("lam2",7,["ri02.lam2.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ri02.lam2.ch06.q01",
  "ri02.lam2.ch06.q02",
  "ri02.lam2.ch06.q03",
  "ri02.lam2.ch06.q04",
  "ri02.lam2.ch06.q05",
  "ri02.lam2.ch06.q06",
  "ri02.lam2.ch06.q07",
  "ri02.lam2.ch06.q08",
  "ri02.lam2.ch06.q09",
  "ri02.lam2.ch07.q01",
  "ri02.lam2.ch07.q02",
  "ri02.lam2.ch07.q03",
  "ri02.lam2.ch07.q04",
  "ri02.lam2.ch07.q05",
  "ri02.lam2.ch07.q06",
  "ri02.lam2.ch07.q07",
  "ri02.lam2.ch07.q08",
  "ri02.lam2.ch07.q09"
] });
