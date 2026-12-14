// Original bilingual chapter battles for davies-stdo.
'use strict';
MA.challenge.registerTopic("sp04.davies.ch03",[
  {
    "id": "sp04.davies.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(L^2(\\mathbb R)\\)에서 평행이동과 교환하는 유계 연산자의 Fourier 표현은?",
    "why": "Fourier 변환은 평행이동을 문자 함수에 의한 곱셈으로 바꾸며, 그 교환자는 유계 가측 승수이다.",
    "choices": [
      "미분",
      "\\(L^\\infty\\) 함수에 의한 곱셈",
      "점 평가",
      "항상 유한 계수 사영"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp04.davies.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "승수 \\(m(\\xi)=e^{-\\xi^2}\\)의 스펙트럼은?",
    "why": "본질적 치역은 양 끝점을 포함한 닫힌 구간이다.",
    "choices": [
      "\\((0,1]\\)",
      "\\(\\{0,1\\}\\)",
      "\\([0,1]\\)",
      "\\(\\mathbb R\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp04.davies.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L^2(\\mathbb R)\\)에서 승수 \\(m(\\xi)=\\mathbf1_{[0,1]}(\\xi)\\)인 연산자는?",
    "why": "실수값 멱등 승수이므로 직교사영이며 치역은 무한차원이다.",
    "choices": [
      "직교사영",
      "유니터리",
      "계수 1 연산자",
      "영연산자"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp04.davies.ch03.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(m(\\xi)=\\xi/(1+|\\xi|)\\)인 승수에서 \\(1\\)은 어떤 스펙트럼에 속하는가?",
    "why": "1을 취하는 점이 없으므로 단사이고 치역은 조밀하다. 큰 양의 주파수에서 1에 접근하므로 아래로 유계가 아니어서 전사가 아니다.",
    "choices": [
      "점 스펙트럼",
      "잔여 스펙트럼",
      "레졸벤트 집합",
      "연속 스펙트럼"
    ],
    "answerIndex": 3
  },
  {
    "id": "sp04.davies.ch03.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2(\\mathbb R)\\) 위의 영이 아닌 유계 Fourier 승수가 콤팩트일 수 있는가?",
    "why": "어떤 양의 하한을 갖는 양의 측도 집합을 서로소 양의 측도 부분집합들로 나누면 정규화 지시함수들의 상은 서로 직교하고 노름이 아래로 유계이다.",
    "choices": [
      "승수가 연속이면 가능",
      "불가능",
      "승수가 유계 지지집합을 가지면 가능",
      "승수가 실수이면 항상 가능"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp04.davies.ch03.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "승수 \\(m(\\xi)=3\\cos\\xi-4i\\sin\\xi\\)의 연산자 노름을 구하라. 답은 정수로 입력하라.",
    "why": "\\(|m|^2=9\\cos^2\\xi+16\\sin^2\\xi\\)의 본질적 상한은 16이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sp04.davies.ch03.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 승수 \\(m(n)=n^2-9\\)의 최대 정의역 연산자의 핵 차원을 구하라. 답은 정수로 입력하라.",
    "why": "영점은 \\(n=\\pm3\\)뿐이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sp04.davies.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 위의 유계 승수 \\(m(n)=1/(1+n^2)\\)에 대해 \\(T-\\frac15 I\\)의 핵과 여핵 차원의 합을 구하라. 답은 정수로 입력하라.",
    "why": "영점은 \\(n=\\pm2\\)이고 나머지 승수는 0에서 균일하게 떨어져 있다. 치역은 닫혀 있고 여핵도 차원 2이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sp04.davies.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2(\\mathbb R)\\) 위의 유계 푸리에 승수가 유니터리이면 자기수반이다.",
    "why": "기호 \\(m(\\xi)=e^{i\\xi}\\)의 절댓값은 \\(1\\)이므로 유니터리 승수를 준다. 수반의 기호는 \\(e^{-i\\xi}\\)로, 양의 측도를 갖는 집합에서 원래 기호와 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("davies-stdo",3,["sp04.davies.ch03"]);
MA.challenge.registerTopic("sp04.davies.ch05",[
  {
    "id": "sp04.davies.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유계 자기수반 연산자의 스펙트럼은 어디에 포함되는가?",
    "why": "자기수반성에 의해 비실수는 레졸벤트 집합에 속한다.",
    "choices": [
      "\\(\\mathbb R\\)",
      "\\(i\\mathbb R\\)",
      "단위원",
      "양의 실수만"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp04.davies.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 연산자 \\(A\\)가 \\(A^3=0\\)을 만족하고 공간이 영이 아니면 스펙트럼은?",
    "why": "비영 복소수에서는 유한 Neumann 급수로 역을 구할 수 있고 0에서는 가역일 수 없다.",
    "choices": [
      "\\(\\{1\\}\\)",
      "공집합",
      "\\(\\{0\\}\\)",
      "닫힌 단위원판"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp04.davies.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규 연산자 \\(A\\)의 스펙트럼이 \\(\\{-2,3\\}\\)이면 \\(\\|(A-iI)^{-1}\\|\\)은?",
    "why": "정규 연산자의 레졸벤트 노름은 스펙트럼까지 거리의 역수이며 최소 거리는 제곱근 5이다.",
    "choices": [
      "\\(1/\\sqrt{10}\\)",
      "\\(1/\\sqrt5\\)",
      "\\(\\sqrt5\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp04.davies.ch05.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 힐베르트 공간 위의 유계 연산자 \\(D\\)의 스펙트럼이 \\(\\sigma(D)=[-2,1]\\)이다. 공간의 두 복사본 위 연산자 \\(T=\\begin{pmatrix}D&I\\\\0&D\\end{pmatrix}\\)의 스펙트럼은?",
    "why": "\\(\\lambda\\notin\\sigma(D)\\)이면 블록 역행렬을 구할 수 있다. \\(T-\\lambda I\\)가 가역이면 \\((x,0)\\) 꼴의 벡터에 대한 단사성으로 \\(D-\\lambda I\\)가 단사이고, 둘째 성분의 전사성으로 전사이다. 유계 역정리에 의해 \\(\\lambda\\notin\\sigma(D)\\)이다.",
    "choices": [
      "\\([-2,2]\\)",
      "\\([-1,2]\\)",
      "\\([-2,1]\\cup\\{2\\}\\)",
      "\\([-2,1]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sp04.davies.ch05.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}0&8\\\\0&0\\end{pmatrix}\\)에 대해 \\(\\|(I-A)^{-1}\\|\\)의 올바른 판정은?",
    "why": "\\(A^2=0\\)이므로 역은 \\(I+A\\)이다. 두 번째 단위벡터에 적용하면 노름이 \\(\\sqrt{65}\\)이므로 8보다 크다.",
    "choices": [
      "8보다 크다",
      "정확히 1이다",
      "1보다 작다",
      "역이 존재하지 않는다"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp04.davies.ch05.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대각 연산자 \\(A=\\operatorname{diag}(-5,2,4)\\)의 스펙트럼 반지름을 구하라. 답은 정수로 입력하라.",
    "why": "고윳값 절댓값의 최댓값이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "sp04.davies.ch05.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\operatorname{diag}(-3,1,4)\\)에 대해 \\(A^2-2A\\)의 최소 고윳값을 구하라. 답은 정수로 입력하라.",
    "why": "스펙트럼 사상으로 고윳값은 15, -1, 8이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "sp04.davies.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S\\)가 단측 전방 이동일 때 \\(S^3-\\frac18 I\\)의 Fredholm 지수(핵 차원 빼기 여핵 차원)를 구하라. 답은 정수로 입력하라.",
    "why": "아래로 유계이므로 핵은 0이고 치역은 닫혀 있다. 수반 핵의 수열은 세 초기값으로 결정되는 점화식을 만족하며 각 부분수열은 공비 1/8로 감소한다. 여핵 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "sp04.davies.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 연산자 \\(A,B\\)에 대해 \\(\\sigma(A+B)\\subseteq\\sigma(A)+\\sigma(B)\\)가 항상 성립한다.",
    "why": "\\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), \\(B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\)는 각각 스펙트럼이 \\(\\{0\\}\\)이지만 합의 고윳값은 \\(\\pm1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("davies-stdo",5,["sp04.davies.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sp04.davies.ch03.q01",
  "sp04.davies.ch03.q02",
  "sp04.davies.ch03.q03",
  "sp04.davies.ch03.q04",
  "sp04.davies.ch03.q05",
  "sp04.davies.ch03.q06",
  "sp04.davies.ch03.q07",
  "sp04.davies.ch03.q08",
  "sp04.davies.ch03.q09",
  "sp04.davies.ch05.q01",
  "sp04.davies.ch05.q02",
  "sp04.davies.ch05.q03",
  "sp04.davies.ch05.q04",
  "sp04.davies.ch05.q05",
  "sp04.davies.ch05.q06",
  "sp04.davies.ch05.q07",
  "sp04.davies.ch05.q08",
  "sp04.davies.ch05.q09"
] });
