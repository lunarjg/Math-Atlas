// Original bilingual chapter battles for maccluer.
'use strict';
MA.challenge.registerTopic("fa12.maccluer.ch02",[
  {
    "id": "fa12.maccluer.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 노름에서 \\(T(x,y)=(3y,0)\\)의 연산자 노름은?",
    "why": "\\(\\|Tx\\|\\le3\\|x\\|\\)이고 단위벡터 \\((0,1)\\)에서 등호가 성립한다.",
    "choices": [
      "1",
      "2",
      "3",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa12.maccluer.ch02.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 Banach 공간에서 \\(T^2=0\\), \\(T\\ne0\\)인 유계 연산자에 대해 \\((I-T)^{-1}\\)은?",
    "why": "양쪽 곱이 \\(I-T^2=I\\)이다.",
    "choices": [
      "\\(I-T\\)",
      "\\(I+T\\)",
      "\\(T\\)",
      "\\(I+2T\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa12.maccluer.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)의 오른쪽 이동 \\(S(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\)의 성질은?",
    "why": "노름을 보존하지만 첫 좌표가 0인 벡터만 치역에 속한다.",
    "choices": [
      "단사이나 전사가 아니다.",
      "전사이나 단사가 아니다.",
      "전단사이다.",
      "단사도 전사도 아니다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fa12.maccluer.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T(x,y,z)=(x+y,y+z,x+2y+z)\\)의 핵의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "세 번째 좌표는 앞 두 좌표의 합이고 앞 두 행은 독립이다. 계수는 2이므로 핵의 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fa12.maccluer.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Banach 공간 사이의 유계 선형 전단사는 유계 역연산자를 갖는다.",
    "why": "유계 역연산자 정리의 결론이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa12.maccluer.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한차원 Hilbert 공간에서 유계 연산자 \\(A,B\\)가 \\(AB=I\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "\\(B\\)는 아래로 유계이므로 단사이고 치역이 닫혀 있다. \\(A\\)는 전사이다. 오른쪽 이동과 그 수반을 사용하면 나머지는 반례를 갖는다.",
    "choices": [
      "A는 단사이다.",
      "B는 전사이다.",
      "BA=I이다.",
      "B의 치역은 닫혀 있다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa12.maccluer.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 \\(D(x)_n=x_n/n\\), \\(n\\ge1\\)이다. 옳은 것은?",
    "why": "유한 지지 수열은 치역에 속한다. 그러나 \\((1/n)_n\\)의 원상은 제곱합 가능하지 않다. 따라서 치역은 조밀하지만 닫혀 있지 않다.",
    "choices": [
      "치역은 닫혀 있고 진부분공간이다.",
      "치역은 조밀하지만 닫혀 있지 않다.",
      "핵은 무한차원이다.",
      "유계 역연산자가 존재한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fa12.maccluer.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "7차원 공간의 멱등 연산자 \\(P,Q\\)가 \\(PQ=QP=0\\), \\(\\operatorname{rank}P=2\\), \\(\\operatorname{rank}Q=3\\)을 만족한다. \\(\\operatorname{tr}((I-3P+2Q)^2)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "제곱을 전개하면 \\(I+3P+8Q\\)이다. 멱등 연산자의 대각합은 계수와 같으므로 답은 \\(7+3\\cdot2+8\\cdot3=37\\)이다.",
    "written": {
      "type": "integer",
      "expected": "37"
    }
  },
  {
    "id": "fa12.maccluer.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 내적을 갖는 \\(\\mathbb R^3\\)에서 \\(T(x,y,z)=(x+2y,2z,0)\\)이다. \\(\\|T^*T-TT^*\\|_{HS}^2\\)를 구하라. 여기서 HS는 Hilbert–Schmidt 노름이다. 답은 정수로 입력하라.",
    "why": "\\(T^*T\\)의 대각은 \\((1,4,4)\\), 비대각 12,21 성분은 2이다. \\(TT^*\\)는 대각 \\((5,4,0)\\)이다. 차의 성분 제곱합은 \\(16+16+8=40\\)이다.",
    "written": {
      "type": "integer",
      "expected": "40"
    }
  }
]);
MA.challenge.assignTopics("maccluer",2,["fa12.maccluer.ch02"]);
MA.challenge.registerTopic("fa12.maccluer.ch06",[
  {
    "id": "fa12.maccluer.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 Hilbert 공간의 유계 자기수반 연산자의 스펙트럼은 어디에 포함되는가?",
    "why": "자기수반 연산자의 스펙트럼은 실수이다.",
    "choices": [
      "\\(i\\mathbb R\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{z:|z|=1\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa12.maccluer.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규 행렬 \\(N\\)의 고윳값이 \\(-2,i,3\\)이면 \\(\\|N\\|\\)은?",
    "why": "유니터리 대각화로 노름은 고윳값 절댓값의 최댓값이다.",
    "choices": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa12.maccluer.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L^2([0,1])\\)에서 \\(Mf(t)=tf(t)\\)의 스펙트럼은? (Lebesgue 측도)",
    "why": "곱셈 연산자의 스펙트럼은 곱하는 함수의 본질적 치역이다.",
    "choices": [
      "\\(\\{0,1\\}\\)",
      "\\((0,1)\\)",
      "\\(\\{0\\}\\)",
      "\\([0,1]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa12.maccluer.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자기수반 행렬 \\(A\\)의 고윳값은 중복도를 포함하여 \\(-3,0,2,2\\)이다. \\(\\operatorname{rank}(A^2-4I)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "다항식 함수계산으로 고윳값은 \\(5,-4,0,0\\)이다. 따라서 계수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fa12.maccluer.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 유계 정규 연산자는 고유벡터로 이루어진 정규직교기저를 갖는다.",
    "why": "\\(L^2([0,1])\\)에서 좌표함수에 의한 곱셈 연산자는 자기수반이지만 고유벡터가 없다. 각 수준집합의 측도가 0이기 때문이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa12.maccluer.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 자기수반 연산자 \\(A\\)의 스펙트럼이 \\([-4,-2]\\cup[1,3]\\)일 때 \\(\\|(A^2+I)^{-1}A\\|\\)은?",
    "why": "함수계산으로 \\(|t|/(1+t^2)\\)의 스펙트럼 위 최댓값이다. \\(s\\ge1\\)에서 감소하고 \\(t=1\\)이 포함되므로 1/2이다.",
    "choices": [
      "\\(1/2\\)",
      "\\(2/5\\)",
      "\\(4/17\\)",
      "\\(1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa12.maccluer.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 자기수반 연산자 \\(A\\)에 대해 \\(A^2=A^4\\)이고 \\(A\\ge0\\)이다. 반드시 성립하는 것은?",
    "why": "스펙트럼 사상 정리로 스펙트럼은 \\(\\{-1,0,1\\}\\)에 포함되고 양성으로 -1이 제외된다. 함수계산으로 \\(A^2=A\\)이다. 영연산자와 항등연산자가 나머지 선택지를 반박한다.",
    "choices": [
      "\\(A=I\\)",
      "\\(A=0\\)",
      "\\(A^2=A\\)",
      "\\(A\\)는 가역이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "fa12.maccluer.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자기수반 연산자 \\(A\\)의 스펙트럼이 \\(\\{-2,0,3\\}\\)이다. 고윳값 \\(3\\)에 대한 스펙트럼 사영을 \\(P\\)라 하자. 차수가 2 이하이고 \\(p(A)=30P\\)인 다항식 \\(p\\)의 일차항 계수를 구하라. 답은 정수로 입력하라.",
    "why": "함수계산의 단사성에 의해 \\(p(-2)=p(0)=0\\), \\(p(3)=30\\)이다. 따라서 \\(p(t)=2t(t+2)\\)이며 일차항 계수는 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fa12.maccluer.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2([-2,3])\\)에서 \\(A\\)는 좌표함수에 의한 곱셈 연산자이고 \\(E\\)는 그 스펙트럼 측도이다. \\(f(t)=2\\)일 때 \\(\\|E(( -1,2])f\\|^2-\\|f\\|^2\\)를 구하라. Lebesgue 측도를 사용한다. 답은 정수로 입력하라.",
    "why": "스펙트럼 사영은 해당 구간의 지시함수에 의한 곱셈이다. 두 제곱 노름은 각각 \\(4\\cdot3=12\\), \\(4\\cdot5=20\\)이므로 차는 -8이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  }
]);
MA.challenge.assignTopics("maccluer",6,["fa12.maccluer.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa12.maccluer.ch02.q01",
  "fa12.maccluer.ch02.q02",
  "fa12.maccluer.ch02.q03",
  "fa12.maccluer.ch02.q04",
  "fa12.maccluer.ch02.q05",
  "fa12.maccluer.ch02.q06",
  "fa12.maccluer.ch02.q07",
  "fa12.maccluer.ch02.q08",
  "fa12.maccluer.ch02.q09",
  "fa12.maccluer.ch06.q01",
  "fa12.maccluer.ch06.q02",
  "fa12.maccluer.ch06.q03",
  "fa12.maccluer.ch06.q04",
  "fa12.maccluer.ch06.q05",
  "fa12.maccluer.ch06.q06",
  "fa12.maccluer.ch06.q07",
  "fa12.maccluer.ch06.q08",
  "fa12.maccluer.ch06.q09"
] });
