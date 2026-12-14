// Original bilingual chapter battles for conway-cot.
'use strict';
MA.challenge.registerTopic("op04.conway.ch04",[
  {
    "id": "op04.conway.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 유클리드 공간에서 \\(T=\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}\\)의 연산자 노름은?",
    "why": "\\(T^*T=\\operatorname{diag}(0,4)\\)이므로 노름은 2이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "op04.conway.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)의 단측 전방 이동 \\(S\\)와 첫 기저벡터가 생성하는 직선 위의 직교사영 \\(P\\)에 대하여 \\(S^*S-SS^*\\)는?",
    "why": "\\(S^*S=I\\)이고 \\(SS^*=I-P\\)이며 \\(P\\)는 첫 기저벡터 위의 직교사영이다.",
    "choices": [
      "\\(0\\)",
      "\\(P\\)",
      "\\(-P\\)",
      "\\(I\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "op04.conway.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "크기 5인 영 고유값 Jordan 블록 \\(J\\)에 대해 \\(\\dim\\ker J^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 번 이동하면 처음 두 기저벡터만 핵을 생성한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "op04.conway.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}\\)일 때 \\(\\operatorname{tr}(T^*T)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "모든 성분의 절댓값 제곱 합은 \\(1+9+1=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "op04.conway.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 Hilbert 공간의 모든 등거리 연산자는 정규 연산자이다.",
    "why": "단측 전진 이동은 등거리이지만 전사가 아니므로 정규가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "op04.conway.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T=\\begin{pmatrix}2&4\\\\0&2\\end{pmatrix}\\)일 때 \\(\\|(3I-T)^{-1}\\|\\)에 대한 올바른 하한은?",
    "why": "역행렬은 \\(\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}\\)이다. 두 번째 단위벡터의 상의 노름은 \\(\\sqrt{17}\\)이다. 한편 Frobenius 노름은 \\(\\sqrt{18}\\)이므로 나머지 하한은 불가능하다.",
    "choices": [
      "\\(\\sqrt{17}\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(8\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "op04.conway.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단측 전진 이동 \\(S\\)에 대해 \\(T=S^*\\)라 하자. \\(\\lambda=1/2\\)에서 \\(T-\\lambda I\\)의 성질은?",
    "why": "핵은 기하수열로 생성되는 1차원 공간이다. \\(S^*(I-\\lambda S)=S^*-\\lambda I\\)이고 두 번째 인자는 Neumann 급수로 가역이므로 전사이다.",
    "choices": [
      "\\(\\dim\\ker=0,\\ \\operatorname{codim ran}=0\\)",
      "\\(\\dim\\ker=0,\\ \\operatorname{codim ran}=1\\)",
      "\\(\\dim\\ker=1,\\ \\operatorname{codim ran}=0\\)",
      "\\(\\dim\\ker=1,\\ \\operatorname{codim ran}=1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "op04.conway.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N=\\begin{pmatrix}0&6\\\\0&0\\end{pmatrix}\\)의 수치역역 \\(W(N)=\\{x^*Nx:\\|x\\|=1\\}\\)은?",
    "why": "\\(6\\bar x_1x_2\\)의 절댓값은 최대 3이고, 좌표 크기와 상대 위상을 변화시키면 원판 전체를 얻는다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\{|z|=3\\}\\)",
      "\\(\\{|z|\\le6\\}\\)",
      "\\(\\{|z|\\le3\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "op04.conway.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T=J_4(0)\\oplus J_2(0)\\oplus J_3(1)\\)에서 \\(\\dim\\ker(T^2(T-I))\\)를 구하라. \\(J_n(a)\\)는 크기 \\(n\\)의 Jordan 블록이다. 답은 정수로 입력하라.",
    "why": "영 블록에서는 \\(T-I\\)가 가역이고 1 블록에서는 \\(T^2\\)가 가역이다. 따라서 \\(2+2+1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("conway-cot",4,["op04.conway.ch04"]);
MA.challenge.registerTopic("op04.conway.ch06",[
  {
    "id": "op04.conway.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S\\)가 단측 전진 이동일 때 Fredholm 지표 \\(\\operatorname{ind}S=\\dim\\ker S-\\operatorname{codim ran}S\\)는?",
    "why": "핵은 영이고 치역의 여차원은 1이다.",
    "choices": [
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "op04.conway.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무한차원 Hilbert 공간에서 콤팩트 연산자 \\(K\\)에 대해 항상 Fredholm인 연산자는?",
    "why": "Atkinson 정리에 의해 \\(I+K\\)의 Calkin 대수에서의 상은 항등원이다.",
    "choices": [
      "\\(K\\)",
      "\\(K^2\\)",
      "\\(I+K\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "op04.conway.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2\\)에서 \\(D e_n=(1/n)e_n\\) (\\(n\\ge1\\))이라 하자. Fredholm 정의에 따른 본질 스펙트럼의 원소 개수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(D\\)는 콤팩트이므로 Calkin 대수에서 영원소이고 본질 스펙트럼은 \\(\\{0\\}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "op04.conway.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Fredholm 연산자 \\(A\\)의 핵 차원이 4이고 치역 여차원이 7이다. 콤팩트 연산자 \\(K\\)에 대해 \\(\\operatorname{ind}(A+K)\\)를 구하라. 지표는 핵 차원에서 치역 여차원을 뺀 값이다. 답은 정수로 입력하라.",
    "why": "콤팩트 섭동은 Fredholm 지표를 보존하므로 \\(4-7=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "op04.conway.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유계 연산자의 Fredholm 본질 스펙트럼은 모든 콤팩트 섭동에 대해 불변이다.",
    "why": "Calkin 대수에서 콤팩트 연산자의 상은 영이므로 두 연산자의 상과 그 스펙트럼이 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "op04.conway.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\)가 단측 전진 이동 \\(S\\)의 첫 기저벡터 위의 직교사영일 때 \\(A=S+P\\)에 대해 옳은 것은?",
    "why": "\\(Ax=0\\)이면 두 번째 이후 좌표에서 모든 \\(x_n=0\\)이다. 지표는 유한 랭크 섭동으로 보존되어 -1이므로 치역 여차원은 1이다.",
    "choices": [
      "가역이다.",
      "단사이고 치역 여차원이 1이다.",
      "전사이고 핵 차원이 1이다.",
      "Fredholm이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "op04.conway.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\ell^2\\oplus\\ell^2\\)에서 \\(A(x,y)=(2x+y,3x+4y)\\)라 하자. \\(H\\) 위의 콤팩트 연산자 \\(K\\)에 대해 \\(A+K\\)의 Fredholm 본질 스펙트럼은?",
    "why": "스칼라 행렬의 특성다항식은 \\((z-1)(z-5)\\)이다. 두 직합 성분을 고유벡터 기저에 따라 바꾸면 \\(A\\)는 \\(I\\oplus5I\\)와 닮음이다. 두 고윳값 모두 중복도가 무한하고, 콤팩트 섭동은 Fredholm 본질 스펙트럼을 보존한다.",
    "choices": [
      "\\([1,5]\\)",
      "\\(\\{0,1,5\\}\\)",
      "\\(\\{1,5\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "op04.conway.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한차원 Hilbert 공간의 Fredholm 연산자 \\(A\\)에 대해 유한 랭크 연산자 \\(F\\)가 존재하여 \\(A+F\\)가 가역일 필요충분조건은?",
    "why": "필요성은 지표 불변성이다. 지표가 0이면 핵과 치역의 직교여공간 차원이 같아 그 사이의 동형을 핵의 직교여공간에서 영으로 확장하면 원하는 섭동을 얻는다.",
    "choices": [
      "\\(A\\)가 정규이다.",
      "\\(A\\)가 콤팩트이다.",
      "\\(\\dim\\ker A=1\\)이다.",
      "\\(\\operatorname{ind}A=0\\)이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "op04.conway.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단측 전진 이동 \\(S\\)에 대해 \\(B=S^6\\oplus(S^*)^2\\)라 하자. 임의의 콤팩트 \\(K\\)에 대해 \\(\\operatorname{ind}(B+K)\\)를 구하라. 지표는 핵 차원에서 치역 여차원을 뺀 값이다. 답은 정수로 입력하라.",
    "why": "\\(S^6\\)는 단사이고 치역 여차원이 6이다. \\((S^*)^2\\)는 전사이고 핵 차원이 2이다. 직합의 지표 가법성과 섭동 불변성으로 \\(-6+2=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  }
]);
MA.challenge.assignTopics("conway-cot",6,["op04.conway.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "op04.conway.ch04.q01",
  "op04.conway.ch04.q02",
  "op04.conway.ch04.q03",
  "op04.conway.ch04.q04",
  "op04.conway.ch04.q05",
  "op04.conway.ch04.q06",
  "op04.conway.ch04.q07",
  "op04.conway.ch04.q08",
  "op04.conway.ch04.q09",
  "op04.conway.ch06.q01",
  "op04.conway.ch06.q02",
  "op04.conway.ch06.q03",
  "op04.conway.ch06.q04",
  "op04.conway.ch06.q05",
  "op04.conway.ch06.q06",
  "op04.conway.ch06.q07",
  "op04.conway.ch06.q08",
  "op04.conway.ch06.q09"
] });
