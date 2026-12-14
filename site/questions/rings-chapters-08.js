// Original bilingual chapter battles for af.
'use strict';
MA.challenge.registerTopic("rg08.anderson.ch01",[
  {
    "id": "rg08.anderson.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수환에서 \\(\\mathbb Z/12\\mathbb Z\\)로 가는 자연 사상의 핵은?",
    "why": "12의 배수만 0으로 간다.",
    "choices": [
      "\\(6\\mathbb Z\\)",
      "\\(12\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg08.anderson.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "왼쪽 \\(R\\)-가군 사상의 상은 항상 무엇인가?",
    "why": "덧셈과 왼쪽 스칼라 곱에 닫혀 있다.",
    "choices": [
      "정의역의 아이디얼",
      "공역 전체",
      "공역의 부분가군",
      "자유 가군"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg08.anderson.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/8\\mathbb Z\\)의 원소 2의 소멸자는 정수환의 어느 아이디얼인가?",
    "why": "\\(8\\mid 2n\\)은 \\(4\\mid n\\)과 동치이다.",
    "choices": [
      "\\(4\\mathbb Z\\)",
      "\\(2\\mathbb Z\\)",
      "\\(8\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg08.anderson.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)-가군 사상 \\(\\mathbb Z/18\\mathbb Z\\to\\mathbb Z/12\\mathbb Z\\)의 개수는? 답은 정수로 입력하라.",
    "why": "1의 상은 18배가 0인 원소이며 그 수는 \\(\\gcd(18,12)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rg08.anderson.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3[x]/(x^4)\\)에서 x를 곱하는 선형 사상의 핵의 원소 수는? 답은 정수로 입력하라.",
    "why": "핵은 \\(x^3\\)의 스칼라 배수이므로 3개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rg08.anderson.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "왼쪽 정칙 가군 \\({}_RR\\)에서 \\(R=M_2(\\mathbb Q)\\)라 하고, \\(f_B(A)=AB\\)로 놓자. \\(f_{E_{12}}\\circ f_{E_{21}}\\)는?",
    "why": "오른쪽 곱셈 사상의 합성은 매개 행렬의 곱 순서를 뒤집는다. 여기서는 \\(E_{21}E_{12}=E_{22}\\)이다.",
    "choices": [
      "\\(f_{E_{11}}\\)",
      "\\(f_{E_{12}}\\)",
      "\\(f_0\\)",
      "\\(f_{E_{22}}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg08.anderson.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/12\\mathbb Z\\)에서 \\(I=(4)\\), \\(J=(6)\\)이다. 같은 대표원을 J에 대한 잉여류로 보내는 사상 \\(R/I\\to R/J\\)가 잘 정의되지 않는 이유는?",
    "why": "4와 0은 I를 법으로 같지만 J를 법으로 다르다. 필요한 조건은 \\(I\\subseteq J\\)이다.",
    "choices": [
      "J가 영 아이디얼이 아니어서",
      "I가 J에 포함되지 않아서",
      "R이 체가 아니어서",
      "I와 J의 교집합이 영이어서"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg08.anderson.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_2[x]/(x^5)\\), \\(M=R/(x^3)\\), \\(N=R/(x^4)\\)이다. 단사 R-가군 사상 \\(M\\to N\\)의 개수는? 답은 정수로 입력하라.",
    "why": "1의 상은 \\(xN\\)에 있어야 한다. 단사일 필요충분조건은 x의 계수가 1인 것이다. 나머지 두 계수는 자유이므로 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "rg08.anderson.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 단사 왼쪽 R-가군 사상 \\(i:R\\to M\\)은 R-선형 왼쪽 역을 갖는다 (R은 항등원이 있는 환).",
    "why": "정수환에서 2를 곱하는 사상은 단사이나 왼쪽 역이 존재하면 \\(2f(1)=1\\)이어야 하므로 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("af",1,["rg08.anderson.ch01"]);
MA.challenge.registerTopic("rg08.anderson.ch02",[
  {
    "id": "rg08.anderson.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "무한 직접합의 원소를 특징짓는 조건은?",
    "why": "유한 개의 좌표만 0이 아닐 수 있다.",
    "choices": [
      "유한 지지집합",
      "모든 좌표가 동일",
      "모든 좌표가 비영",
      "좌표가 수렴"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg08.anderson.ch02.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가군의 직접곱의 보편성에서 임의의 가군 X로부터 곱으로 가는 사상은 무엇으로 결정되는가?",
    "why": "각 좌표로의 사상들이 유일한 곱 사상을 정의한다.",
    "choices": [
      "유한 개의 좌표 사상만",
      "각 인자로부터 X로 가는 사상",
      "X에서 각 인자로 가는 모든 사상",
      "X의 생성원 개수만"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg08.anderson.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=A+B\\)인 부분가군 A, B에 대해 덧셈 사상 \\(A\\oplus B\\to M\\)이 동형일 조건은?",
    "why": "전사이고 핵은 \\((a,-a)\\) 꼴로 교집합과 동형이다.",
    "choices": [
      "\\(A=B\\)",
      "\\(A\\cap B=0\\)",
      "\\(A\\subseteq B\\)",
      "\\(M\\)이 유한 생성"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg08.anderson.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=\\mathbb Z/4\\oplus\\mathbb Z/12\\)에서 원소 \\((2,2)\\)가 생성하는 부분가군을 \\(N\\)이라 하자. \\(M/N\\)의 위수는? 답은 정수로 입력하라.",
    "why": "두 좌표의 위수는 2와 6이므로 순환 부분가군 \\(N\\)의 위수는 6이다. 따라서 몫의 위수는 \\(48/6=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "rg08.anderson.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_2^3\\)의 부분공간 \\(U=\\langle e_1,e_2\\rangle\\), \\(W=\\langle e_2,e_3\\rangle\\)를 생각하자. 덧셈 사상 \\(U\\oplus W\\to\\mathbb F_2^3\\)의 상의 차원은? 답은 정수로 입력하라.",
    "why": "상은 \\(U+W\\)이다. 교집합 \\(\\langle e_2\\rangle\\)의 차원 1을 빼면 \\(2+2-1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rg08.anderson.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P=\\prod_{n\\ge1}\\mathbb Z/2^n\\mathbb Z\\), \\(S=\\bigoplus_{n\\ge1}\\mathbb Z/2^n\\mathbb Z\\)이다. 어느 진술이 참인가?",
    "why": "S의 원소는 유한 지지이므로 유한 위수이다. P의 모든 좌표가 1인 원소는 무한 위수이다.",
    "choices": [
      "P의 모든 원소는 유한 위수이다",
      "S에는 무한 위수 원소가 있다",
      "P의 유한 위수 원소는 정확히 S이다",
      "S는 비틀림 가군이지만 P는 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg08.anderson.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=\\bigoplus_{n\\ge1}\\mathbb F_2\\)이고 \\(e_n\\)은 표준 기저이다. 모든 \\(e_n\\)을 1로 보내는 선형 사상 \\(V\\to\\mathbb F_2\\)에 대해 참인 것은?",
    "why": "유한 지지 덕분에 좌표의 합으로 유일하게 정의된다. 유한 개 좌표만으로는 이 사상을 표현할 수 없다.",
    "choices": [
      "유일하게 존재하며 유한 좌표에만 의존하지 않는다",
      "존재하지 않는다",
      "존재하지만 유일하지 않다",
      "유일하게 존재하며 첫 좌표에만 의존한다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg08.anderson.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)에서 위수 2인 부분가군 중 직접합 인자인 것의 개수는? 답은 정수로 입력하라.",
    "why": "비영 2-비틀림 원소는 (2,0), (0,1), (2,1)이다. 첫 원소는 모든 \\(M\\to\\mathbb Z/2\\mathbb Z\\) 사상에서 0으로 가므로 분할되지 않는다. 나머지 둘은 둘째 좌표 사상으로 분할된다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rg08.anderson.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 가군족의 직접곱은 표준 좌표 포함 사상들과 함께 쌍대곱(직접합)의 보편성을 만족한다.",
    "why": "\\(\\mathbb F_2\\)의 가산 곱에서 직접합 S는 진부분공간이다. 몫 P/S로 가는 영 사상과 몫 사상은 모든 좌표 포함 위에서 같지만 서로 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("af",2,["rg08.anderson.ch02"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rg08.anderson.ch01.q01",
  "rg08.anderson.ch01.q02",
  "rg08.anderson.ch01.q03",
  "rg08.anderson.ch01.q04",
  "rg08.anderson.ch01.q05",
  "rg08.anderson.ch01.q06",
  "rg08.anderson.ch01.q07",
  "rg08.anderson.ch01.q08",
  "rg08.anderson.ch01.q09",
  "rg08.anderson.ch02.q01",
  "rg08.anderson.ch02.q02",
  "rg08.anderson.ch02.q03",
  "rg08.anderson.ch02.q04",
  "rg08.anderson.ch02.q05",
  "rg08.anderson.ch02.q06",
  "rg08.anderson.ch02.q07",
  "rg08.anderson.ch02.q08",
  "rg08.anderson.ch02.q09"
] });
