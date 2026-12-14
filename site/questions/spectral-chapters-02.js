// Original bilingual chapter battles for hislop-sigal.
'use strict';
MA.challenge.registerTopic("sp02.hislop.ch06",[
  {
    "id": "sp02.hislop.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반시계 방향 폐곡선 \\(\\Gamma\\)가 고립 스펙트럼 성분을 둘러싼다. 올바른 Riesz 사영 공식은?",
    "why": "표준 resolvent \\((zI-A)^{-1}\\)의 적분에 양의 계수를 붙인다.",
    "choices": [
      "\\(\\frac1{2\\pi i}\\oint_\\Gamma(zI-A)^{-1}dz\\)",
      "\\(\\frac1{2\\pi i}\\oint_\\Gamma(A-zI)^{-1}dz\\)",
      "\\(\\oint_\\Gamma(zI-A)dz\\)",
      "\\(\\frac1{2\\pi i}\\oint_\\Gamma(zI-A)^{-2}dz\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp02.hislop.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\operatorname{diag}(2,2,5,7)\\)에서 2에 대한 Riesz 사영의 랭크는? 답은 정수로 입력하라.",
    "why": "2에 대응하는 좌표가 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sp02.hislop.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 자기수반 연산자의 고립 고유값에 대한 Riesz 사영은 무엇인가?",
    "why": "스펙트럼 정리에 의해 해당 고유공간으로의 직교사영이다.",
    "choices": [
      "항등연산자",
      "해당 고유공간으로의 직교사영",
      "항상 랭크 1인 사영",
      "영연산자"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp02.hislop.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\operatorname{diag}(-3,0,1,4,4)\\)에서 원 \\(|z|=2\\) 내부에 대한 Riesz 사영의 트레이스는? 답은 정수로 입력하라.",
    "why": "0과 1에 해당하는 좌표만 선택한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sp02.hislop.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 연산자의 고립 스펙트럼 점에 대한 Riesz 사영은 항상 유한 랭크이다.",
    "why": "무한차원 공간의 항등연산자에서 1에 대한 사영은 항등연산자이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp02.hislop.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}3&1\\\\0&3\\end{pmatrix}\\oplus(8)\\)에서 3에 대한 Riesz 사영의 상은?",
    "why": "Jordan 블록 전체가 일반화 고유공간이다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\operatorname{span}(e_1)\\)",
      "\\(\\operatorname{span}(e_1,e_2)\\)",
      "\\(\\mathbb C^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp02.hislop.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}1&4\\\\0&3\\end{pmatrix}\\)에서 1에 대한 Riesz 사영은?",
    "why": "서로 다른 두 고유값에 대한 보간식은 \\(P=(3I-A)/2\\)이다.",
    "choices": [
      "\\(\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&2\\\\0&1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&-2\\\\0&0\\end{pmatrix}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sp02.hislop.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 행렬 \\(A\\)의 특성다항식은 \\((z-2)^4(z+1)^3\\)이고 \\(\\dim\\ker((A-2I)^2)=3\\)이다. \\(P\\)가 \\(2\\)의 Riesz 사영일 때 \\(\\operatorname{rank}((A-2I)^2P)\\)는? 답은 정수로 입력하라.",
    "why": "사영의 상은 차원 \\(4\\)인 일반화 고유공간이고 \\((A-2I)^2\\)의 핵이 그 공간에 포함된다. 따라서 랭크는 \\(4-3=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "sp02.hislop.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 연산자 \\(A\\)의 서로 겹치지 않는 두 고립 스펙트럼 성분에 대한 Riesz 사영을 \\(P,Q\\)라 하자. 반드시 성립하는 것은?",
    "why": "정칙 함수계산의 곱셈성에 의해 서로소 성분의 지시함수 곱은 0이다.",
    "choices": [
      "\\(PQ=QP=0\\)",
      "\\(P=Q\\)",
      "\\(P+Q=I\\)",
      "\\(P^*=Q\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("hislop-sigal",6,["sp02.hislop.ch06"]);
MA.challenge.registerTopic("sp02.hislop.ch07",[
  {
    "id": "sp02.hislop.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자기수반 연산자의 본질 스펙트럼에 대한 특이 Weyl 수열의 조건은?",
    "why": "정의역의 단위벡터가 약하게 0으로 수렴하고 잔차가 노름에서 0으로 수렴해야 한다.",
    "choices": [
      "\\(u_n\\to0\\) (노름 수렴)",
      "\\(\\|u_n\\|=1,\\ u_n\\rightharpoonup0,\\ \\|(A-\\lambda)u_n\\|\\to0\\)",
      "\\(\\|u_n\\|\\to\\infty\\)",
      "\\(Au_n=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp02.hislop.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\ell^2\\)에서 대각 연산자의 대각 원소가 \\(1,2,3,3,3,\\ldots\\)이다. 본질 스펙트럼의 유일한 원소는? 답은 정수로 입력하라.",
    "why": "3만 무한 중복도를 가진다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sp02.hislop.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무한차원 Hilbert 공간에서 콤팩트 자기수반 연산자의 본질 스펙트럼은?",
    "why": "0이 아닌 스펙트럼 점은 유한 중복도의 고립 고유값이다. 0은 본질 스펙트럼에 속한다.",
    "choices": [
      "\\(\\varnothing\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{1\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp02.hislop.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\operatorname{diag}(5,5,5)\\oplus 2I\\)가 \\(\\mathbb C^3\\oplus\\ell^2\\)에 작용한다. 이산 스펙트럼의 고유값 5의 중복도는? 답은 정수로 입력하라.",
    "why": "5의 고유공간은 첫 번째 직합 성분이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sp02.hislop.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자기수반 연산자의 고립 고유값도 무한 중복도이면 본질 스펙트럼에 속한다.",
    "why": "고유공간의 정규직교 수열이 특이 Weyl 수열이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp02.hislop.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2([0,1])\\)에서 Lebesgue 측도에 대한 곱셈 연산자 \\((Af)(x)=xf(x)\\)를 생각하자. 올바른 설명은?",
    "why": "각 점 주변의 서로소 작은 구간에 지지된 정규화 함수로 특이 Weyl 수열을 만들 수 있다. 한 점의 측도는 0이므로 고유값은 없다.",
    "choices": [
      "스펙트럼이 비어 있다",
      "모든 스펙트럼 점이 고유값이다",
      "본질 스펙트럼은 두 끝점뿐이다",
      "본질 스펙트럼은 \\([0,1]\\)이고 고유값은 없다"
    ],
    "answerIndex": 3
  },
  {
    "id": "sp02.hislop.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 자기수반 \\(A\\)와 콤팩트 자기수반 \\(K\\)에 대해 \\(A\\)의 특이 Weyl 수열이 \\(A+K\\)에도 유효한 이유는?",
    "why": "콤팩트 연산자는 약하게 0으로 수렴하는 수열을 노름에서 0으로 보내므로 잔차의 추가 항이 사라진다.",
    "choices": [
      "\\(\\|Ku_n\\|\\to0\\)",
      "\\(Ku_n=u_n\\)",
      "\\(K=0\\)",
      "\\(AK=KA\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp02.hislop.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)에서 대각 원소가 \\(a_{3n-2}=1/n,\\ a_{3n-1}=4+1/n,\\ a_{3n}=9-1/n\\)인 연산자를 생각하자. 본질 스펙트럼의 서로 다른 원소의 합은? 답은 정수로 입력하라.",
    "why": "유한 중복도의 고립값을 제외하면 집적점 0, 4, 9만 남는다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "sp02.hislop.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Ae_n=n^{-1}e_n\\)인 \\(\\ell^2(\\mathbb N)\\)의 연산자에서 0에 대한 설명으로 옳은 것은?",
    "why": "핵은 자명하지만 정규직교 수열의 잔차가 0으로 수렴하므로 0은 본질 스펙트럼에 속한다.",
    "choices": [
      "0은 resolvent 집합에 속한다",
      "0은 고유값이 아닌 본질 스펙트럼 점이다",
      "0은 고립 고유값이다",
      "0의 고유공간은 무한차원이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hislop-sigal",7,["sp02.hislop.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sp02.hislop.ch06.q01",
  "sp02.hislop.ch06.q02",
  "sp02.hislop.ch06.q03",
  "sp02.hislop.ch06.q04",
  "sp02.hislop.ch06.q05",
  "sp02.hislop.ch06.q06",
  "sp02.hislop.ch06.q07",
  "sp02.hislop.ch06.q08",
  "sp02.hislop.ch06.q09",
  "sp02.hislop.ch07.q01",
  "sp02.hislop.ch07.q02",
  "sp02.hislop.ch07.q03",
  "sp02.hislop.ch07.q04",
  "sp02.hislop.ch07.q05",
  "sp02.hislop.ch07.q06",
  "sp02.hislop.ch07.q07",
  "sp02.hislop.ch07.q08",
  "sp02.hislop.ch07.q09"
] });
