// Original bilingual chapter battles for vermani.
'use strict';
MA.challenge.registerTopic("ha13.vermani.ch02",[
  {
    "id": "ha13.vermani.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 범주에서 단사 사상에 해당하는 범주론적 개념은?",
    "why": "왼쪽 소거 법칙은 단사성과 동치이다.",
    "choices": [
      "에피사상",
      "모노사상",
      "종말 대상",
      "자연변환"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha13.vermani.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 범주에서 두 군의 곱의 보편 성질은 무엇인가?",
    "why": "공통 정의역에서 두 군으로 가는 사상은 곱으로 가는 유일한 사상을 결정한다.",
    "choices": [
      "공통 공역으로 가는 사상의 연장",
      "모든 사상의 역 존재",
      "공통 정의역에서 오는 사상의 유일한 인수분해",
      "모든 부분군의 합집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha13.vermani.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 \\(A\\)가 원소 3개, \\(B\\)가 원소 2개일 때 \\(|\\operatorname{Hom}(A,B)|\\)는? 답은 정수로 입력하라.",
    "why": "각 원소의 상을 독립적으로 선택하므로 \\(2^3=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ha13.vermani.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부분순서 집합 \\(\\{1,2,3,6\\}\\)을 나눗셈 관계의 범주로 본다. 항등사상을 포함한 전체 사상 수는? 답은 정수로 입력하라.",
    "why": "항등사상 4개와 엄격한 관계 5개(1에서 2,3,6 및 2,3에서 6)가 있다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ha13.vermani.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "충실한 함자는 각 Hom 집합에서 단사이다.",
    "why": "이는 충실성의 정의이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha13.vermani.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 보존하는 가환환 사상의 범주에서 포함 \\(\\mathbb Z\\to\\mathbb Q\\)에 대해 무엇이 옳은가?",
    "why": "\\(\\mathbb Q\\)에서 출발하는 두 환 사상이 정수에서 일치하면 각 비영 정수의 역원에서도 일치한다. 따라서 포함은 전사상(epimorphism)이지만 집합 사상으로는 전사가 아니다.",
    "choices": [
      "환 동형이다.",
      "전사상도 단사상도 아니다.",
      "전사상이 아닌 집합 전사이다.",
      "범주론적 전사상이지만 집합 전사는 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ha13.vermani.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "집합 범주에서 \\(F(X)=X\\times X\\)이다. 자연변환 \\(F\\Rightarrow\\mathrm{Id}\\)는 무엇인가?",
    "why": "두 원소 집합의 순서쌍 (0,1)의 상이 0 또는 1이며 모든 순서쌍은 이 쌍의 함수상이다. 따라서 두 사영뿐이다.",
    "choices": [
      "두 사영만",
      "상수함자만",
      "대각사상만",
      "자연변환이 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha13.vermani.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "망각 함자 \\(\\mathbf{Grp}\\to\\mathbf{Set}\\)가 충만하지 않음을 보이는 사상은?",
    "why": "군 준동형은 항등원을 보존하지만 비항등원으로 가는 상수함수는 그렇지 않다.",
    "choices": [
      "군의 항등사상",
      "비자명한 군에서 비항등원으로 가는 상수함수",
      "자명군으로 가는 유일한 함수",
      "군의 자기동형"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha13.vermani.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "한 대상 범주 두 개의 사상군이 각각 \\(C_6,C_4\\)이다. 첫 범주에서 둘째 범주로 가는 함자들의 자연동형류 수는? 답은 정수로 입력하라.",
    "why": "함자는 군 준동형이며 생성원의 상은 \\(6x=0\\)을 만족하는 \\(C_4\\)의 원소 0,2이다. 자연동형은 켤레 관계인데 공역이 가환이므로 서로 다른 두 함자를 동일시하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("vermani",2,["ha13.vermani.ch02"]);
MA.challenge.registerTopic("ha13.vermani.ch08",[
  {
    "id": "ha13.vermani.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "왼쪽 유전환의 특징은?",
    "why": "모든 사영 왼쪽 가군의 부분가군이 사영이라는 조건이 유전성의 표준 특징이다.",
    "choices": [
      "사영 왼쪽 가군의 모든 부분가군이 사영",
      "모든 가군이 자유",
      "모든 아이디얼이 극대",
      "모든 가군이 단순"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha13.vermani.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "왼쪽 반유전환의 정의에 해당하는 조건은?",
    "why": "유한 생성 왼쪽 아이디얼이 모두 사영이어야 한다.",
    "choices": [
      "모든 왼쪽 가군이 유한 생성",
      "모든 왼쪽 아이디얼이 주 아이디얼",
      "모든 유한 생성 왼쪽 아이디얼이 사영",
      "모든 왼쪽 아이디얼이 단순"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha13.vermani.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수환의 아이디얼 \\(12\\mathbb Z+18\\mathbb Z\\)의 양의 생성원은?",
    "why": "최대공약수가 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ha13.vermani.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z^3\\)에서 \\(f(a,b,c)=a+2b-3c\\)의 핵의 자유 가군 계수는? 답은 정수로 입력하라.",
    "why": "\\(a=-2b+3c\\)이므로 두 자유 매개변수가 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha13.vermani.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 왼쪽 유전환은 왼쪽 반유전환이다.",
    "why": "모든 왼쪽 아이디얼이 사영이면 유한 생성 왼쪽 아이디얼도 사영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha13.vermani.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "왼쪽 Noether 환 \\(R\\)이 왼쪽 반유전환이다. 반드시 성립하는 것은?",
    "why": "Noether 조건으로 모든 왼쪽 아이디얼이 유한 생성이고 반유전성으로 사영이다. 따라서 왼쪽 유전환이다.",
    "choices": [
      "모든 가군이 사영",
      "R은 체",
      "R은 가환",
      "R은 왼쪽 유전환"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha13.vermani.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[\\epsilon]/(\\epsilon^2)\\)이다. 반유전성에 대한 올바른 판단은?",
    "why": "아이디얼 \\((\\epsilon)\\)은 유한 생성이고 k-차원 1이다. 국소환 위 유한 생성 사영 가군은 자유이며 자유 가군의 k-차원은 짝수이므로 이 아이디얼은 사영이 아니다.",
    "choices": [
      "모든 주 아이디얼이 자유이므로 반유전",
      "유한 생성 비사영 아이디얼이 있어 반유전이 아님",
      "Artin 환이므로 유전",
      "가환이므로 반유전"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha13.vermani.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "왼쪽 유전환 위에서 사영 차원이 정확히 1인 왼쪽 가군을 찾으려 한다. 다음 중 옳은 예는?",
    "why": "\\(\\mathbb Z\\)는 주 아이디얼 정역이라 유전환이다. \\(\\mathbb Z/2\\)는 길이 1인 자유 분해가 있지만, 자유 아벨군의 직합인자라면 비틀림이 없어야 하므로 사영이 아니다. 나머지 예의 가군은 모두 자유이다.",
    "choices": [
      "\\(R=\\mathbb Z,\\ M=\\mathbb Z/2\\)",
      "\\(R=\\mathbb Z,\\ M=2\\mathbb Z\\)",
      "\\(R=\\mathbb F_2,\\ M=\\mathbb F_2^2\\)",
      "\\(R=\\mathbb Z,\\ M=\\mathbb Z^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha13.vermani.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "PID \\(R=\\mathbb Z\\) 위에서 \\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)이다. \\(\\operatorname{Ext}^1_R(M,\\mathbb Z/8\\mathbb Z)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "유전환의 길이 1 사영 분해에서 \\(\\operatorname{Ext}^1(\\mathbb Z/n,A)=A/nA\\)이다. 유한 직접합에 대해 분해되므로 원소 수는 \\(\\gcd(12,8)\\gcd(18,8)=4\\cdot2=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("vermani",8,["ha13.vermani.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha13.vermani.ch02.q01",
  "ha13.vermani.ch02.q02",
  "ha13.vermani.ch02.q03",
  "ha13.vermani.ch02.q04",
  "ha13.vermani.ch02.q05",
  "ha13.vermani.ch02.q06",
  "ha13.vermani.ch02.q07",
  "ha13.vermani.ch02.q08",
  "ha13.vermani.ch02.q09",
  "ha13.vermani.ch08.q01",
  "ha13.vermani.ch08.q02",
  "ha13.vermani.ch08.q03",
  "ha13.vermani.ch08.q04",
  "ha13.vermani.ch08.q05",
  "ha13.vermani.ch08.q06",
  "ha13.vermani.ch08.q07",
  "ha13.vermani.ch08.q08",
  "ha13.vermani.ch08.q09"
] });
