// Original bilingual chapter battles for clay-margalit.
'use strict';
MA.challenge.registerTopic("gp06.clay.ch05",[
  {
    "id": "gp06.clay.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자유군의 왼쪽 곱셈 작용에서 \\(a\\)는 \\(a^{-1}b\\)를 어디로 보내는가?",
    "why": "첫 두 글자가 소거되어 \\(b\\)가 된다.",
    "choices": [
      "\\(ab\\)",
      "\\(b\\)",
      "\\(a^2b\\)",
      "\\(ba\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp06.clay.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "집합 \\(X\\) 위의 전단사 \\(g\\)와 서로소인 비어 있지 않은 부분집합 \\(P,N\\)이 \\(g(X\\setminus N)\\subset P\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "역상을 취하면 \\(g^{-1}(X\\setminus P)\\subset N\\)이다.",
    "choices": [
      "\\(g(N)\\subset P\\)",
      "\\(g(P)=N\\)",
      "\\(g^{-1}(X\\setminus P)\\subset N\\)",
      "\\(g^{-1}(P)\\subset N\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp06.clay.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유군 \\(F(a,b)\\)의 축약 단어 중 첫 글자가 \\(a\\)인 집합을 \\(P\\)라 하자. \\(a^3P\\)의 모든 단어는 무엇으로 시작하는가?",
    "why": "첫 글자가 \\(a\\)이므로 소거 없이 \\(a^4\\)가 앞에 온다.",
    "choices": [
      "\\(b\\)",
      "\\(a^{-1}\\)",
      "\\(a^3b\\)",
      "\\(a^4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp06.clay.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(a,b)\\)에서 첫 글자가 \\(a\\)인 길이 3의 축약 단어 수는? 답은 정수로 입력하라.",
    "why": "뒤의 두 글자는 각각 직전 글자의 역원을 제외한 3가지이다. \\(3^2=9\\).",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "gp06.clay.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로소인 비어 있지 않은 \\(P,N\\)과 전단사 \\(g\\)가 \\(g(X\\setminus N)\\subset P\\)를 만족하면 모든 양의 정수 \\(n\\)에 대해 \\(g^n(P)\\subset P\\)이다.",
    "why": "\\(P\\subset X\\setminus N\\)이므로 귀납적으로 성립한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp06.clay.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 사영직선에서 \\(A(x)=x+3\\), \\(B(x)=x/(3x+1)\\)이다. \\(P=\\{|x|>1\\}\\cup\\{\\infty\\}\\), \\(N=\\{|x|<1\\}\\)을 사용한다. 어느 결론이 옳은가?",
    "why": "모든 \\(n\\ne0\\)에 대해 \\(A^n(N)\\subset P\\)이고, \\(B^n(x)=1/(3n+1/x)\\)이므로 \\(B^n(P)\\subset N\\)이다. Ping-pong으로 자유군이다.",
    "choices": [
      "두 생성자는 자유군의 자유기저이다.",
      "두 생성자는 가환한다.",
      "생성군은 유한하다.",
      "두 생성자는 서로 역원이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gp06.clay.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소인 비어 있지 않은 \\(P,N\\)에 대해 \\(a(N)\\subset P\\), \\(b(P)\\subset N\\)만 가정한다. 자유군 생성 결론의 반례는?",
    "why": "두 점에서 같은 교환을 택하면 조건을 만족하지만 \\(a^2=1\\)이다. 나머지는 자유군의 왼쪽 곱셈 작용에서 자유기저이다.",
    "choices": [
      "자유군의 기저 두 원소의 왼쪽 곱셈",
      "두 점에서 동일한 교환 두 개",
      "자유군 기저의 한 원소를 역원으로 바꾼 왼쪽 곱셈",
      "자유군 기저 순서를 바꾼 왼쪽 곱셈"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp06.clay.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b)\\)의 길이 \\(4\\)인 축약어 중에서 왼쪽에 \\(a^{-2}\\)를 곱한 뒤 축약하면 첫 글자가 \\(b\\) 또는 \\(b^{-1}\\)인 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "첫 글자가 \\(b\\) 또는 \\(b^{-1}\\)이려면 앞에 붙인 두 개의 \\(a^{-1}\\)이 모두 소거되어야 한다. 따라서 원래 단어의 앞부분은 \\(aa\\)이고 셋째 글자는 \\(b\\) 또는 \\(b^{-1}\\)이다. 각각에 대해 마지막 글자는 세 가지이므로 모두 \\(6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gp06.clay.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b)\\)에서 \\(a^2ba^{-2}b^{-1}\\)의 \\(7\\)제곱을 축약한 단어의 길이는 얼마인가? 답은 정수로 입력하라.",
    "why": "단어는 길이 6이고 첫 글자와 마지막 글자가 서로 역원이 아니므로 순환 축약되어 있다. 따라서 길이는 \\(7\\cdot6=42\\)이다.",
    "written": {
      "type": "integer",
      "expected": "42"
    }
  }
]);
MA.challenge.assignTopics("clay-margalit",5,["gp06.clay.ch05"]);
MA.challenge.registerTopic("gp06.clay.ch06",[
  {
    "id": "gp06.clay.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(a,b)\\)에서 \\(\\phi(a)=ab,\\phi(b)=b\\)일 때 \\(\\phi^{-1}(a)\\)는?",
    "why": "\\(\\phi(ab^{-1})=a\\)이다.",
    "choices": [
      "\\(ab^{-1}\\)",
      "\\(ba^{-1}\\)",
      "\\(ab\\)",
      "\\(b^{-1}a\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp06.clay.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(a,b)\\)의 아벨화에서 \\(a\\mapsto b, b\\mapsto a^{-1}\\)의 행렬은? 열벡터 관례를 사용한다.",
    "why": "두 열은 각각 \\((0,1)^T,(-1,0)^T\\)이다.",
    "choices": [
      "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)",
      "\\(I\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp06.clay.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "내부 자기동형 \\(w\\mapsto awa^{-1}\\)이 반드시 고정하는 것은?",
    "why": "켤레는 아벨화에서 사라진다. 나머지는 일반적으로 고정되지 않는다.",
    "choices": [
      "모든 축약 단어의 길이",
      "아벨화의 모든 원소",
      "모든 단어의 첫 글자",
      "생성자 b"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp06.clay.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\phi(a)=ab,\\phi(b)=b\\)일 때 \\(\\phi^5(a^{-2})\\)에서 \\(b\\)의 지수합은? 답은 정수로 입력하라.",
    "why": "\\(\\phi^5(a)=ab^5\\)이므로 역제곱의 지수합은 \\(-10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-10"
    }
  },
  {
    "id": "gp06.clay.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자유군의 자기동형은 원시 원소(어떤 자유기저에 속하는 원소)를 원시 원소로 보낸다.",
    "why": "자기동형은 자유기저를 자유기저로 보낸다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp06.clay.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b)\\)의 자기동형이 \\(a\\)를 \\(a^2b^2\\)로 보낼 수 없는 이유는?",
    "why": "아벨화 행렬의 첫 열이 \\((2,2)^T\\)이면 행렬식은 짝수이므로 \\(\\pm1\\)이 될 수 없다.",
    "choices": [
      "단어 길이가 보존되기 때문이다.",
      "모든 자기동형은 내부 자기동형이기 때문이다.",
      "모든 자기동형은 생성자를 고정하기 때문이다.",
      "아벨화에서 원시 벡터가 아니기 때문이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "gp06.clay.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b,c)\\)에서 \\(\\phi(a)=a[b,c],\\phi(b)=b,\\phi(c)=c\\), \\([b,c]=bcb^{-1}c^{-1}\\)이다. 어느 설명이 옳은가?",
    "why": "역함수는 \\(a\\mapsto a[b,c]^{-1}\\)이고 나머지를 고정한다. 아벨화에서는 항등이지만, 내부 자기동형이라면 켤레 원소가 \\(b,c\\) 모두와 가환해야 하므로 항등원이다. 실제로 \\(a\\)는 변한다.",
    "choices": [
      "자기동형이 아니다.",
      "아벨화에서 비항등이다.",
      "아벨화에서 항등인 비내부 자기동형이다.",
      "항등 자기동형이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gp06.clay.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\phi(a)=ab,\\phi(b)=a\\)인 자기동형에서 \\(\\phi^4(a)\\)의 축약 길이에서 \\(\\phi^4(b)\\)의 축약 길이를 빼면? 답은 정수로 입력하라.",
    "why": "양의 단어라 소거가 없고 길이 쌍은 \\((1,1),(2,1),(3,2),(5,3),(8,5)\\)이다. 차는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gp06.clay.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b)\\)의 자기동형 \\(\\psi(a)=ab^2,\\psi(b)=ab^3\\)에 대해 아벨화에서 유도된 행렬을 \\(M\\)이라 하자. \\(\\det(M-I)\\)는? 답은 정수로 입력하라.",
    "why": "두 상의 몫 \\(\\psi(a)^{-1}\\psi(b)=b\\)로부터 \\(a\\)도 복원된다. \\(M=\\begin{pmatrix}1&1\\\\2&3\\end{pmatrix}\\)이므로 \\(\\det(M-I)=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("clay-margalit",6,["gp06.clay.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gp06.clay.ch05.q01",
  "gp06.clay.ch05.q02",
  "gp06.clay.ch05.q03",
  "gp06.clay.ch05.q04",
  "gp06.clay.ch05.q05",
  "gp06.clay.ch05.q06",
  "gp06.clay.ch05.q07",
  "gp06.clay.ch05.q08",
  "gp06.clay.ch05.q09",
  "gp06.clay.ch06.q01",
  "gp06.clay.ch06.q02",
  "gp06.clay.ch06.q03",
  "gp06.clay.ch06.q04",
  "gp06.clay.ch06.q05",
  "gp06.clay.ch06.q06",
  "gp06.clay.ch06.q07",
  "gp06.clay.ch06.q08",
  "gp06.clay.ch06.q09"
] });
