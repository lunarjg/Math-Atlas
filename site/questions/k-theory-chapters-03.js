// Original bilingual chapter battles for milnor-k.
'use strict';
MA.challenge.registerTopic("kt03.milnor.ch04",[
  {
    "id": "kt03.milnor.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\)의 아이디얼 \\(I\\)에 대해 상대 일반선형군 \\(GL(R,I)\\)의 정의는?",
    "why": "몫환으로의 축소에서 항등행렬로 가는 원소들의 군이다.",
    "choices": [
      "\\(GL(I)\\)",
      "\\(\\ker(GL(R)\\to GL(R/I))\\)",
      "\\(GL(R/I)\\)",
      "\\(E(R)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt03.milnor.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb Z/12\\mathbb Z\\), \\(I=(4)\\)일 때 어느 단원이 \\(1\\)로 축소되는가?",
    "why": "몫환은 \\(\\mathbb Z/4\\mathbb Z\\)이며 5는 12와 서로소이고 4로 나눈 나머지가 1이다.",
    "choices": [
      "3",
      "7",
      "5",
      "11"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt03.milnor.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K_1(R,I)\\to K_1(R)\\to K_1(R/I)\\)가 정확할 때 첫 사상의 상은?",
    "why": "정확성은 앞 사상의 상과 뒤 사상의 핵이 같다는 뜻이다.",
    "choices": [
      "뒤 사상의 핵",
      "뒤 사상의 상",
      "항상 전체 군",
      "항상 자명군"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt03.milnor.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=\\mathbb F_2\\times\\mathbb F_2\\), \\(I=\\{0\\}\\times\\mathbb F_2\\)라 하자. \\(GL_2(R,I)=\\ker(GL_2(R)\\to GL_2(R/I))\\)의 위수는? 답은 정수로 입력하라.",
    "why": "행렬은 인자별로 가역이고 몫으로의 사상은 첫 인자로의 사영이다. 핵은 \\(GL_2(\\mathbb F_2)\\)와 동형이므로 크기는 \\((4-1)(4-2)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "kt03.milnor.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)에서 \\(e_{12}(3)e_{12}(-8)\\)의 (1,2) 성분은? 답은 정수로 입력하라.",
    "why": "같은 위치의 elementary 행렬을 곱하면 매개변수가 더해져 -5이다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  },
  {
    "id": "kt03.milnor.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "몫사상 \\(R\\to R/I\\)에 단위원을 보존하는 환 준동형 단면이 있다. 상대 정확열의 연결사상 \\(K_2(R/I)\\to K_1(R,I)\\)에 대해 옳은 것은?",
    "why": "함자성으로 K₂의 축소 사상도 단면을 가지므로 전사이다. 정확성에 의해 연결사상은 영이다.",
    "choices": [
      "항상 단사",
      "항상 동형",
      "항상 비자명",
      "영 사상"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt03.milnor.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z\\), \\(I=(5)\\)이다. \\(K_1(R)\\to K_1(R/I)\\)가 전사라는 주장에 대한 올바른 판정은?",
    "why": "정수환과 체의 K₁은 행렬식으로 단원군과 동일시된다. 상은 \\(\\{1,4\\}\\)이므로 2는 상에 없다.",
    "choices": [
      "전사이다",
      "2가 상에 없어 거짓이다",
      "핵이 전체 군이다",
      "몫환의 K₁이 자명하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt03.milnor.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_3[\\epsilon]/(\\epsilon^2)\\), \\(I=(\\epsilon)\\)이다. \\(GL_2(R,I)\\cap SL_2(R)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "모든 상대 행렬은 \\(1+\\epsilon A\\)이고 역행렬은 \\(1-\\epsilon A\\)이다. 행렬식은 \\(1+\\epsilon\\operatorname{tr}A\\)이므로 4개 성분에 독립 선형조건 하나가 생겨 \\(3^3=27\\)이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "kt03.milnor.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 단위원 있는 가환환에서 \\(E(R)\\cap GL(R,I)=GL(R,I)\\)이다.",
    "why": "반례: \\(R=\\mathbb Z, I=(2)\\)에서 안정화한 대각행렬 \\(\\operatorname{diag}(-1,1,\\ldots)\\)은 상대군에 속하지만 행렬식이 -1이므로 elementary 군에 속하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("milnor-k",4,["kt03.milnor.ch04"]);
MA.challenge.registerTopic("kt03.milnor.ch05",[
  {
    "id": "kt03.milnor.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "안정 Steinberg 군에서 \\(K_2(R)\\)의 정의는?",
    "why": "표준 사상은 Steinberg 생성원을 대응하는 elementary 행렬로 보내며 그 핵이 K₂이다.",
    "choices": [
      "\\(E(R)\\)",
      "\\(St(R)/E(R)\\)",
      "\\(\\ker(St(R)\\to E(R))\\)",
      "\\(GL_1(R)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt03.milnor.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로 다른 지표 1,2,3에 대해 교환자를 \\([g,h]=ghg^{-1}h^{-1}\\)로 정의한다. \\([x_{12}(a),x_{23}(b)]\\)는?",
    "why": "Steinberg 연쇄 관계에 의해 매개변수는 순서대로 곱해진다.",
    "choices": [
      "\\(x_{13}(ab)\\)",
      "\\(x_{31}(ab)\\)",
      "\\(x_{13}(a+b)\\)",
      "\\(1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt03.milnor.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "어느 생성원 쌍이 지표만으로 Steinberg 가환 관계를 만족하는가?",
    "why": "조건은 \\(i\\ne l\\) 및 \\(j\\ne k\\)이다. 12와 34는 두 조건을 만족한다.",
    "choices": [
      "\\(x_{12}(a),x_{21}(b)\\)",
      "\\(x_{12}(a),x_{23}(b)\\)",
      "\\(x_{31}(a),x_{23}(b)\\)",
      "\\(x_{12}(a),x_{34}(b)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt03.milnor.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(St(\\mathbb Z)\\)에서 \\(x_{24}(-7)x_{24}(2)^{-1}=x_{24}(t)\\)일 때 정수 \\(t\\)는?",
    "why": "가법 관계로 역원은 매개변수의 부호를 바꾼다. 따라서 -7-2=-9이다.",
    "written": {
      "type": "integer",
      "expected": "-9"
    }
  },
  {
    "id": "kt03.milnor.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(St(\\mathbb Z)\\to E(\\mathbb Z)\\)에서 \\(x_{12}(2)x_{21}(-3)x_{12}(2)^{-1}\\)의 상을 생각한다. 그 정수 행렬의 \\((1,2)\\) 성분은?",
    "why": "생성원을 기본행렬로 보내고 해당 \\(2\\times2\\) 블록을 곱하면 \\(\\begin{pmatrix}-5&12\\\\-3&7\\end{pmatrix}\\)를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "kt03.milnor.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=M_2(\\mathbb Z)\\)에서 \\(a=E_{12}, b=E_{21}\\)이다(여기서 E는 2차 행렬 단위). \\([x_{12}(a),x_{23}(b)]\\,x_{13}(-ba)\\)의 값은? 교환자는 \\([g,h]=ghg^{-1}h^{-1}\\)이다.",
    "why": "연쇄 관계와 가법 관계로 \\(x_{13}(ab-ba)\\)이다. 내부 행렬 곱은 각각 E₁₁과 E₂₂이다.",
    "choices": [
      "\\(1\\)",
      "\\(x_{13}(E_{11}-E_{22})\\)",
      "\\(x_{13}(E_{22}-E_{11})\\)",
      "\\(x_{13}(E_{11}+E_{22})\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt03.milnor.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(St(R)\\to E(R)\\)의 표준 사상에서 두 원소 \\(u,v\\)의 상이 같다. 안정 K₂의 중심성을 사용하면 반드시 성립하는 것은?",
    "why": "\\(uv^{-1}\\)은 핵에 속해 중심원소이다. 따라서 u와 v는 모든 원소에 대해 같은 내부 켤레작용을 한다.",
    "choices": [
      "u와 v는 같다",
      "u와 v는 모두 중심원소이다",
      "u와 v의 내부 켤레작용은 같다",
      "u와 v의 상은 항등원이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt03.milnor.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(St(\\mathbb Z)\\)에서 \\([[x_{12}(2),x_{23}(-3)],x_{34}(4)]x_{14}(7)=x_{14}(t)\\)이다. 교환자는 \\([g,h]=ghg^{-1}h^{-1}\\)이다. \\(t\\)는? 답은 정수로 입력하라.",
    "why": "첫 교환자는 x₁₃(-6), 둘째는 x₁₄(-24)이다. 마지막 가법 관계로 -24+7=-17이다.",
    "written": {
      "type": "integer",
      "expected": "-17"
    }
  },
  {
    "id": "kt03.milnor.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(St(\\mathbb Z)\\)에서 \\(x_{12}(1)\\)과 \\(x_{21}(1)\\)은 서로 가환한다.",
    "why": "표준 사상 아래 두 행렬의 곱은 각각 \\(\\left(\\begin{smallmatrix}2&1\\\\1&1\\end{smallmatrix}\\right)\\), \\(\\left(\\begin{smallmatrix}1&1\\\\1&2\\end{smallmatrix}\\right)\\)이다. 상이 가환하지 않으므로 원소도 가환하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("milnor-k",5,["kt03.milnor.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt03.milnor.ch04.q01",
  "kt03.milnor.ch04.q02",
  "kt03.milnor.ch04.q03",
  "kt03.milnor.ch04.q04",
  "kt03.milnor.ch04.q05",
  "kt03.milnor.ch04.q06",
  "kt03.milnor.ch04.q07",
  "kt03.milnor.ch04.q08",
  "kt03.milnor.ch04.q09",
  "kt03.milnor.ch05.q01",
  "kt03.milnor.ch05.q02",
  "kt03.milnor.ch05.q03",
  "kt03.milnor.ch05.q04",
  "kt03.milnor.ch05.q05",
  "kt03.milnor.ch05.q06",
  "kt03.milnor.ch05.q07",
  "kt03.milnor.ch05.q08",
  "kt03.milnor.ch05.q09"
] });
