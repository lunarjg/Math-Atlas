// Original bilingual chapter battles for klenke.
'use strict';
MA.challenge.registerTopic("pb04.klenke.ch02",[
  {
    "id": "pb04.klenke.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "독립인 사건 A,B의 확률이 각각 \\(2/5\\), \\(3/4\\)이다. 둘 다 일어나지 않을 확률은?",
    "why": "여사건도 독립이므로 \\((3/5)(1/4)=3/20\\)이다.",
    "choices": [
      "\\(1/20\\)",
      "\\(3/20\\)",
      "\\(7/20\\)",
      "\\(9/20\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb04.klenke.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "균등한 \\(12\\)개 표본점에서 \\(A\\)의 크기는 \\(4\\), \\(B\\)의 크기는 \\(6\\)이다. 독립이 되려면 교집합의 크기는?",
    "why": "\\(12(4/12)(6/12)=2\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb04.klenke.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "X,Y가 독립이고 각각 실수값을 갖는다. 반드시 독립인 쌍은?",
    "why": "각 변수에 별도로 가측함수를 적용하면 독립성이 보존된다.",
    "choices": [
      "\\((X,X)\\)",
      "\\((X+Y,Y)\\)",
      "\\((X,X+Y)\\)",
      "\\((X^2,|Y|)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pb04.klenke.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 두 사건 A,B에 대해 \\(P(A)=1/3\\), \\(P(B)=1/2\\)이다. \\(12P(A\\cup B)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "합집합 확률은 \\(1/3+1/2-1/6=2/3\\)이다. 따라서 \\(8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "pb04.klenke.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "확률이 \\(0\\)인 사건은 모든 사건과 독립이다.",
    "why": "교집합 확률과 확률의 곱이 모두 \\(0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb04.klenke.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U\\)가 \\(\\{0,1,2\\}\\)에서 균등분포를 따르고, 같은 집합에 값을 갖는 임의의 확률변수 \\(V\\)와 독립이라 하자. \\(W=(U+V)\\bmod3\\)일 때 \\(U\\)와 \\(W\\)의 독립성의 필요충분조건은?",
    "why": "고정된 \\(V\\)의 값을 더하는 것은 독립인 균등변수 \\(U\\)의 가능한 값들을 순열하므로 \\(W\\)는 언제나 균등분포이다. \\(U=u\\)가 주어지면 \\(W\\)의 분포는 \\(V\\)의 분포를 \\(u\\)만큼 평행이동한 것이어서 \\(V\\)가 균등분포일 때에만 원래 균등분포와 일치한다.",
    "choices": [
      "V의 분포에 아무 조건이 필요 없다.",
      "V가 균등분포를 따른다.",
      "V가 거의 확실하게 상수이다.",
      "V가 0을 취할 확률이 0이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "pb04.klenke.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립인 공정한 비트 X,Y에 대해 \\(C=\\{X\\le Y\\}\\)이다. \\(C\\)로 조건화한 뒤 옳은 것은?",
    "why": "조건부 표본점은 \\((0,0),(0,1),(1,1)\\)이다. \\(P(X=1,Y=0|C)=0\\)이지만 주변확률의 곱은 \\(1/9\\)이다.",
    "choices": [
      "독립이고 둘 다 공정하다.",
      "독립이지만 공정하지 않다.",
      "종속이고 둘 다 공정하지 않다.",
      "종속이지만 둘 다 공정하다."
    ],
    "answerIndex": 2
  },
  {
    "id": "pb04.klenke.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 \\(-2,-1,1,2\\)에서 균등하고 \\(Y=X^2\\)이다. \\(16(P(X=2,Y=4)-P(X=2)P(Y=4))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대칭성으로 \\(E[XY]=0\\)이지만 해당 차이는 \\(1/4-(1/4)(1/2)=1/8\\)이다. 따라서 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "pb04.klenke.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립인 공정한 비트 \\(4\\)개에서 \\(A\\)는 처음 세 비트의 합이 짝수인 사건, \\(B\\)는 마지막 세 비트의 합이 짝수인 사건, \\(C\\)는 첫 비트와 마지막 비트가 같은 사건이다. \\(32(P(A\\cap B\\cap C)-P(A)P(B)P(C))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "A,B의 두 독립 선형 제약은 \\(4\\)개 해를 갖고 \\(C\\)를 함의한다. 각 사건 확률은 \\(1/2\\)이므로 \\(32(1/4-1/8)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("klenke",2,["pb04.klenke.ch02"]);
MA.challenge.registerTopic("pb04.klenke.ch03",[
  {
    "id": "pb04.klenke.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "확률생성함수 \\(G(s)=(1+2s+3s^2)/6\\)인 변수 \\(X\\)에 대해 \\(P(X=1)\\)은?",
    "why": "s의 계수는 \\(2/6=1/3\\)이다.",
    "choices": [
      "\\(1/3\\)",
      "\\(1/6\\)",
      "\\(1/2\\)",
      "\\(2/3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb04.klenke.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G(s)=s^2(1+s)^2/4\\)인 변수의 평균은?",
    "why": "\\(G'(1)=2+1=3\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb04.klenke.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 비음이 아닌 정수값 변수 X,Y의 생성함수가 G,H이다. \\(2X+Y\\)의 생성함수는?",
    "why": "독립성으로 \\(E[s^{2X+Y}]=G(s^2)H(s)\\)이다.",
    "choices": [
      "\\(2G(s)H(s)\\)",
      "\\(G(s^2)H(s)\\)",
      "\\(G(s)^2H(s)\\)",
      "\\(G(2s)H(s)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb04.klenke.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G(s)=(1+s+s^3)/3\\)일 때 \\(3E[X(X-1)]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(G''(1)=6/3\\)이므로 답은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "pb04.klenke.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 비음이 아닌 정수값 변수의 확률생성함수가 \\(0<s<1\\)에서 같으면 분포가 같다.",
    "why": "멱급수의 유일성으로 모든 계수가 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb04.klenke.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "X,Y는 각각 \\(0,1,2\\)에서 균등하다. 결합확률 행렬은 행과 열을 \\(0,1,2\\) 순서로 두고 \\((1/9)\\) 곱하기 행렬 \\(\\begin{pmatrix}1&2&0\\\\0&1&2\\\\2&0&1\\end{pmatrix}\\)이다. 어느 진술이 옳은가?",
    "why": "\\(P(X+Y=1)=2/9\\), \\(P(X+Y=2)=3/9\\), \\(P(X+Y=3)=2/9\\)이며 양 끝은 \\(1/9\\)이다. 따라서 합의 생성함수는 주변 생성함수의 곱과 같지만 \\(P(X=0,Y=1)=2/9\\)로 독립은 아니다.",
    "choices": [
      "독립이며 합의 생성함수는 곱과 다르다.",
      "독립이며 합의 생성함수는 곱과 같다.",
      "종속이며 합의 생성함수는 곱과 다르다.",
      "종속이지만 합의 생성함수는 곱과 같다."
    ],
    "answerIndex": 3
  },
  {
    "id": "pb04.klenke.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립이고 동일 분포인 비음이 아닌 정수값 변수 X,Y의 합의 생성함수가 \\((1+s^2)^2/4\\)이다. \\(X\\)의 분포는?",
    "why": "\\(G(s)^2=(1+s^2)^2/4\\)이고 \\(0\\le s\\le 1\\)에서 G(s)는 양수이므로 양의 제곱근을 택한다. 계수는 \\(0\\)과 \\(2\\)에 각각 \\(1/2\\)이다.",
    "choices": [
      "\\(0,2\\)에 각각 \\(1/2\\)",
      "\\(0,1\\)에 각각 \\(1/2\\)",
      "\\(1\\)에 확률 \\(1\\)",
      "\\(0,1,2\\)에 각각 \\(1/3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb04.klenke.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N\\)은 \\(1,3\\)에서 균등하고, \\(N\\)과 독립인 iid 변수 Z_i는 \\(0,2\\)에서 균등하다. \\(S=Z_1+\\cdots +Z_N\\)일 때 \\(16P(S=2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "생성함수는 \\((H+H^3)/2\\), \\(H=(1+s^2)/2\\)이다. \\(s^2\\)의 계수는 \\(1/4+3/16=7/16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "pb04.klenke.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립인 X,Y의 생성함수는 각각 \\((1+s+s^2)/3\\), \\((1+s^3)/2\\)이다. \\(T=X+Y\\)로 두고 6(P(T가 짝수)−P(T≤3))을 구하라. 답은 정수로 입력하라.",
    "why": "곱은 \\((1+s+s^2+s^3+s^4+s^5)/6\\)이다. 짝수 확률은 \\(3/6\\), \\(3\\) 이하 확률은 \\(4/6\\)이므로 답은 \\(-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("klenke",3,["pb04.klenke.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pb04.klenke.ch02.q01",
  "pb04.klenke.ch02.q02",
  "pb04.klenke.ch02.q03",
  "pb04.klenke.ch02.q04",
  "pb04.klenke.ch02.q05",
  "pb04.klenke.ch02.q06",
  "pb04.klenke.ch02.q07",
  "pb04.klenke.ch02.q08",
  "pb04.klenke.ch02.q09",
  "pb04.klenke.ch03.q01",
  "pb04.klenke.ch03.q02",
  "pb04.klenke.ch03.q03",
  "pb04.klenke.ch03.q04",
  "pb04.klenke.ch03.q05",
  "pb04.klenke.ch03.q06",
  "pb04.klenke.ch03.q07",
  "pb04.klenke.ch03.q08",
  "pb04.klenke.ch03.q09"
] });
