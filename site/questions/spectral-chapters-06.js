// Original bilingual chapter battles for kato-ptlo.
'use strict';
MA.challenge.registerTopic("sd06.kato.ch01",[
  {
    "id": "sd06.kato.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\begin{pmatrix}2&3\\\\0&2\\end{pmatrix}\\)의 최소다항식은?",
    "why": "\\(A-2I\\ne0\\)이지만 그 제곱은 영이다.",
    "choices": [
      "\\(t-2\\)",
      "\\((t-2)^2\\)",
      "\\(t^2-4\\)",
      "\\(t^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sd06.kato.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A^2=A\\), \\(\\operatorname{tr}A=3\\)인 복소 7차 정사각행렬의 핵 차원은?",
    "why": "멱등행렬은 고윳값 0, 1로 대각화되며 랭크는 3이다.",
    "choices": [
      "2",
      "3",
      "4",
      "7"
    ],
    "answerIndex": 2
  },
  {
    "id": "sd06.kato.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\begin{pmatrix}1&4\\\\0&3\\end{pmatrix}\\)의 고윳값 3에 대한 스펙트럼 사영은?",
    "why": "서로 다른 두 고윳값에 대한 보간으로 \\(P=(A-I)/2\\)이다.",
    "choices": [
      "\\(\\begin{pmatrix}0&2\\\\0&1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&-2\\\\0&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&4\\\\0&1\\end{pmatrix}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sd06.kato.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A\\)의 고윳값이 중복도를 포함하여 \\(-2,1,3\\)일 때 \\(\\det(A-2I)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\((-4)(-1)(1)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sd06.kato.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "크기 4와 2인 영멱 Jordan 블록의 직합 \\(N\\)에 대해 \\(\\dim\\ker N^3\\)을 구하라. 답은 정수로 입력하라.",
    "why": "각 블록의 기여는 \\(\\min(4,3)+\\min(2,3)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "sd06.kato.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 4차 행렬 \\(A\\)의 특성다항식이 \\((t-1)^4\\)이고 \\(\\operatorname{rank}(A-I)=2\\), \\((A-I)^2\\ne0\\)이다. Jordan 블록 크기는?",
    "why": "핵 차원이 2이므로 블록은 두 개이고 최대 크기가 3 이상이다. 따라서 3과 1이다.",
    "choices": [
      "4",
      "2, 2",
      "2, 1, 1",
      "3, 1"
    ],
    "answerIndex": 3
  },
  {
    "id": "sd06.kato.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)와 가환하는 복소 행렬 \\(B\\)가 \\(B^2=I\\)를 만족한다. 가능한 \\(B\\)는?",
    "why": "가환 조건으로 \\(B=aI+bA\\)이고 제곱 조건은 \\(a^2=1,2ab=0\\)이다. 따라서 \\(b=0\\)이다.",
    "choices": [
      "\\(I\\)만",
      "\\(I,-I\\)만",
      "\\(I+A,-I-A\\)만",
      "무한히 많다"
    ],
    "answerIndex": 1
  },
  {
    "id": "sd06.kato.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A(s)=\\begin{pmatrix}2&1&0\\\\0&2&1\\\\s^2&0&2\\end{pmatrix}\\)에서 \\(s=t^m\\)으로 치환하자. \\(t=0\\) 근방의 세 고윳값을 모두 \\(t\\)의 정칙함수로 나타낼 수 있는 최소 양의 정수 \\(m\\)을 구하라.",
    "why": "특성방정식은 \\((\\lambda-2)^3=t^{2m}\\)이다. 정칙인 근이 존재하면 \\(\\lambda-2\\)의 영점 차수가 정수이므로 \\(3\\mid 2m\\), 즉 \\(3\\mid m\\)이다. \\(m=3\\)일 때 세 근은 \\(2+\\omega t^2\\)이고, \\(\\omega\\)는 1의 세제곱근을 각각 취한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sd06.kato.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 행렬 \\(A,B\\)가 가환하고 \\(A+B\\)와 \\(AB\\)가 모두 대각화 가능하면 \\(A,B\\)도 각각 대각화 가능하다.",
    "why": "영이 아닌 \\(N\\)에 대해 \\(N^2=0\\)이라 하자. \\(A=N,B=-N\\)이면 합과 곱은 영이지만 둘 다 대각화 불가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("kato-ptlo",1,["sd06.kato.ch01"]);
MA.challenge.registerTopic("sd06.kato.ch06",[
  {
    "id": "sd06.kato.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 복소 내적을 첫 변수에 선형으로 둔다. \\(a(u,v)=\\langle Au,v\\rangle\\), \\(A=\\begin{pmatrix}2&i\\\\-i&2\\end{pmatrix}\\)일 때 형식의 성질은?",
    "why": "행렬은 Hermitian이고 고윳값은 1, 3이므로 양의 정부호이다.",
    "choices": [
      "에르미트 형식이 아니다",
      "음의 정부호",
      "양의 정부호",
      "부정부호"
    ],
    "answerIndex": 2
  },
  {
    "id": "sd06.kato.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H=\\ell^2\\)에서 \\(a(u,v)=\\sum_{n\\ge1}n^2u_n\\overline{v_n}\\), 정의역 \\(D=\\{u:\\sum n^2|u_n|^2<\\infty\\}\\)이다. 연관 양의 자기수반 연산자의 정의역은?",
    "why": "좌표벡터로 시험하면 \\((Au)_n=n^2u_n\\)이므로 이 수열이 제곱합 가능해야 한다. 이 조건은 충분하기도 하다.",
    "choices": [
      "\\(H\\)",
      "\\(D\\)",
      "\\(\\{u:\\sum n|u_n|^2<\\infty\\}\\)",
      "\\(\\{u:\\sum n^4|u_n|^2<\\infty\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sd06.kato.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a(u,v)=\\int_0^1 (u\\overline v+u\\prime\\overline{v\\prime})\\,dx\\)의 정의역이 \\(H_0^1(0,1)\\)일 때 연관 연산자는?",
    "why": "부분적분과 약미분으로 \\(Au=u-u\\prime\\prime\\), 정의역은 \\(H^2\\cap H_0^1\\)이다.",
    "choices": [
      "\\(I-d^2/dx^2\\), Dirichlet 조건",
      "\\(I-d^2/dx^2\\), Neumann 조건",
      "\\(I+d^2/dx^2\\), Dirichlet 조건",
      "\\(I-d/dx\\), 주기 조건"
    ],
    "answerIndex": 0
  },
  {
    "id": "sd06.kato.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(a(u,v)=3u_1\\overline{v_1}+5u_2\\overline{v_2}\\)일 때 \\(a((2,i),(2,i))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(3\\cdot4+5\\cdot1=17\\)이다.",
    "written": {
      "type": "integer",
      "expected": "17"
    }
  },
  {
    "id": "sd06.kato.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a\\)는 첫 변수에 선형인 에르미트 반쌍선형 형식이다. 두 벡터 \\(u,v\\)에 대해 \\(a(u+iv,u+iv)=13\\), \\(a(u-iv,u-iv)=5\\)일 때 \\(\\operatorname{Im}a(u,v)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "켤레 대칭과 두 번째 변수의 켤레선형성으로 두 값의 차는 \\(-2i\\,a(u,v)+2i\\,\\overline{a(u,v)}=4\\operatorname{Im}a(u,v)\\)이다. 따라서 허수부는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sd06.kato.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)의 유한 지지 수열 공간 \\(c_{00}\\) 위에 \\(a(u,v)=\\langle u,v\\rangle\\)를 정의한다. 이 형식에 대한 올바른 설명은?",
    "why": "형식 노름은 원래 노름의 상수배이고 정의역은 불완비이다. 폐포는 전체 공간의 내적 형식이며 연산자는 항등이다.",
    "choices": [
      "닫혀 있다",
      "폐포를 갖지만 닫혀 있지는 않다",
      "폐포를 갖지 않는다",
      "조밀하게 정의되지 않았다"
    ],
    "answerIndex": 1
  },
  {
    "id": "sd06.kato.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 \\(D=\\{u:\\sum n^2|u_n|^2<\\infty\\}\\) 위에 \\(a(u,u)=\\sum n^2|u_n|^2\\), \\(b(u,u)=\\sum n|u_n|^2\\)인 대각 형식을 둔다. \\(b(u,u)\\le\\varepsilon a(u,u)+C_\\varepsilon\\|u\\|^2\\)에 대한 설명은?",
    "why": "\\(n\\le\\varepsilon n^2+1/(4\\varepsilon)\\)이므로 모든 양의 \\(\\varepsilon\\)에 대해 성립한다. 그러나 \\(b\\)는 좌표벡터에서 값이 무한히 증가하므로 유계 형식이 아니다.",
    "choices": [
      "\\(\\varepsilon\\)이 양의 하한보다 클 때에만 가능",
      "불가능",
      "모든 양의 \\(\\varepsilon\\)에서 가능하지만 \\(b\\)는 힐베르트 노름에 대한 유계 형식이 아님",
      "\\(C_\\varepsilon=0\\)으로 항상 가능"
    ],
    "answerIndex": 2
  },
  {
    "id": "sd06.kato.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\mathbb C^2\\)에서 \\(a(u,v)=\\langle Au,v\\rangle\\), \\(A=\\begin{pmatrix}3&2i\\\\0&3\\end{pmatrix}\\)이다. 모든 \\(u\\)에 대해 \\(|\\operatorname{Im}a(u,u)|\\le k\\operatorname{Re}a(u,u)\\)인 최소 실수 \\(k\\)의 제곱에 8을 곱한 값을 구하라. 내적은 첫 변수에 선형인 표준 내적이다. 답은 정수로 입력하라.",
    "why": "단위벡터의 형식값은 중심 3, 반지름 1인 닫힌 원판 전체이다. 이는 \\(2|u_1u_2|\\le1\\)이고 모든 반지름과 위상이 실현되기 때문이다. 원점에서 그은 접선의 기울기 절댓값은 \\(1/\\sqrt{9-1}\\)이므로 \\(8k^2=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "sd06.kato.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "조밀하게 정의된 닫힌 비음수 대칭 형식 \\(a\\)에 대해 \\(a(u,u)>0\\)가 모든 영이 아닌 정의역 벡터에서 성립하면 연관 자기수반 연산자는 유계 역연산자를 갖는다.",
    "why": "\\(\\ell^2\\) 전체에서 \\(a(u,v)=\\sum u_n\\overline{v_n}/n\\)을 취한다. 유계 비음수 형식이므로 닫혀 있고 영이 아닌 벡터에서는 양수이지만 연산자의 고윳값 \\(1/n\\)이 0으로 수렴한다. 따라서 유계 역은 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("kato-ptlo",6,["sd06.kato.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sd06.kato.ch01.q01",
  "sd06.kato.ch01.q02",
  "sd06.kato.ch01.q03",
  "sd06.kato.ch01.q04",
  "sd06.kato.ch01.q05",
  "sd06.kato.ch01.q06",
  "sd06.kato.ch01.q07",
  "sd06.kato.ch01.q08",
  "sd06.kato.ch01.q09",
  "sd06.kato.ch06.q01",
  "sd06.kato.ch06.q02",
  "sd06.kato.ch06.q03",
  "sd06.kato.ch06.q04",
  "sd06.kato.ch06.q05",
  "sd06.kato.ch06.q06",
  "sd06.kato.ch06.q07",
  "sd06.kato.ch06.q08",
  "sd06.kato.ch06.q09"
] });
