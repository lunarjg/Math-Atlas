// Original bilingual chapter battles for roman-ala.
'use strict';
MA.challenge.registerTopic("la05.roman.ch13",[
  {
    "id": "la05.roman.ch13.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 Hilbert 공간에서 정규직교 벡터 \\(u,v\\)에 대해 \\(x=3u-2v\\)이다. \\(v\\) 방향 직교사영은?",
    "why": "사영 계수는 \\(\\langle x,v\\rangle=-2\\)이다.",
    "choices": [
      "\\(2v\\)",
      "\\(-2v\\)",
      "\\(3u\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la05.roman.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)에서 \\(x_1=1,x_2=2\\)이고 나머지 좌표가 0이다. \\(\\|x\\|\\)는?",
    "why": "제곱 노름은 \\(1+4=5\\)이다.",
    "choices": [
      "\\(3\\)",
      "\\(5\\)",
      "\\(\\sqrt5\\)",
      "\\(2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la05.roman.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(L^2[0,1]\\)에서 \\(f(t)=6t\\)를 상수함수 공간에 직교사영하면 얻는 상수는? 답은 정수로 입력하라.",
    "why": "상수 1의 노름은 1이고 \\(\\int_0^1 6t\\,dt=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "la05.roman.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2\\)에서 오른쪽 이동 \\(S(x)=(0,x_1,x_2,\\ldots)\\)의 수반은?",
    "why": "내적의 합에서 첨자를 이동하면 왼쪽 이동이 수반이다.",
    "choices": [
      "\\((x_2,x_3,\\ldots)\\)",
      "\\((0,x_1,x_2,\\ldots)\\)",
      "\\(-x\\)",
      "\\(x\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la05.roman.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2\\)의 유한 지지 수열 공간은 닫혀 있다.",
    "why": "유한 절단은 \\((2^{-n})_{n\\ge1}\\)로 수렴하지만 극한은 유한 지지가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la05.roman.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D:\\ell^2\\to\\ell^2\\), \\((Dx)_n=x_n/n\\)이다. 치역에 대한 올바른 판정은?",
    "why": "유한 지지 수열은 모두 치역에 있지만 \\((1/n)\\)의 원상은 제곱합 가능하지 않다. 따라서 조밀하지만 닫히지 않는다.",
    "choices": [
      "닫혀 있고 진부분공간이다",
      "전체 공간이다",
      "조밀하지 않고 닫히지도 않는다",
      "조밀하지만 닫히지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "la05.roman.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\mathbb R^4\\)에서 \\(U=\\operatorname{span}\\{(1,1,0,0),(0,0,1,1)\\}\\), \\(V=\\operatorname{span}\\{(1,0,1,0)\\}\\)이다. \\(U^\\perp\\cap V^\\perp\\)의 차원은? 답은 정수로 입력하라.",
    "why": "세 생성벡터는 독립이고 교집합은 \\((U+V)^\\perp\\)이므로 차원은 \\(4-3=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "la05.roman.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^2\\)에서 \\(Tx=(x_1+x_2)e_1+(x_2+x_3)e_2\\)라 하자. \\(\\|T\\|^2\\)의 값은?",
    "why": "\\(T^*e_1=e_1+e_2\\), \\(T^*e_2=e_2+e_3\\)이다. 두 벡터의 Gram 행렬은 대각성분이 \\(2\\), 비대각성분이 \\(1\\)이므로 \\(TT^*\\)의 최대 고윳값은 \\(3\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la05.roman.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 내적을 갖는 \\(\\mathbb R^3\\)에서 \\(x=(4,1,3)\\)과 두 평면 \\(y_1+y_2=0\\), \\(y_2+y_3=0\\)의 교집합 사이의 거리의 제곱을 구하라. 답은 정수로 입력하라.",
    "why": "교집합은 \\(n=(1,-1,1)\\)로 생성된 직선이다. \\(\\|x\\|^2=26\\), \\(\\langle x,n\\rangle=6\\), \\(\\|n\\|^2=3\\)이므로 직교사영을 빼고 나면 \\(26-6^2/3=14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  }
]);
MA.challenge.assignTopics("roman-ala",13,["la05.roman.ch13"]);
MA.challenge.registerTopic("la05.roman.ch14",[
  {
    "id": "la05.roman.ch14.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 벡터공간에서 \\(u=e_1+2e_2\\), \\(v=3f_1-f_2\\)이다. \\(u\\otimes v\\)의 \\(e_2\\otimes f_2\\) 계수는?",
    "why": "쌍선형성으로 계수는 \\(2(-1)=-2\\)이다.",
    "choices": [
      "-2",
      "2",
      "6",
      "-1"
    ],
    "answerIndex": 0
  },
  {
    "id": "la05.roman.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 공간 \\(U,V\\)의 차원이 각각 3, 5이다. \\(U\\otimes V\\)의 차원은? 답은 정수로 입력하라.",
    "why": "두 기저의 모든 순서쌍이 텐서 기저를 이루므로 \\(3\\cdot5=15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "la05.roman.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 Hilbert 공간의 단순 텐서 \\(u\\otimes v\\)에서 \\(\\|u\\|=2,\\|v\\|=5\\)이다. Hilbert 텐서 노름은?",
    "why": "단순 텐서의 노름은 두 노름의 곱이다.",
    "choices": [
      "7",
      "25",
      "10",
      "100"
    ],
    "answerIndex": 2
  },
  {
    "id": "la05.roman.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A e_1=2e_2\\), \\(B f_2=-3f_1\\)일 때 \\((A\\otimes B)(e_1\\otimes f_2)\\)는?",
    "why": "정의에 따라 \\(2e_2\\otimes(-3f_1)=-6e_2\\otimes f_1\\)이다.",
    "choices": [
      "\\(6e_2\\otimes f_1\\)",
      "\\(-6e_1\\otimes f_2\\)",
      "\\(-e_2\\otimes f_1\\)",
      "\\(-6e_2\\otimes f_1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la05.roman.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 Hilbert 공간 \\(H,K\\)의 대수적 텐서곱은 Hilbert 텐서곱에서 조밀하다.",
    "why": "Hilbert 텐서곱은 대수적 텐서곱의 유도 내적 노름에 대한 완비화이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "la05.roman.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\ell^2(\\mathbb N;\\mathbb R)\\)에서 \\(z=\\sum_{n\\ge1}2^{-n}e_n\\otimes e_n\\)이다. 어느 설명이 옳은가?",
    "why": "제곱 계수합이 유한하여 완비 곱에 속한다. 계수 행렬에 무한히 많은 독립 열이 있으므로 유한 개 단순 텐서의 합은 아니다.",
    "choices": [
      "대수적 텐서곱에 속한다",
      "완비 곱에만 속한다",
      "완비 곱에도 속하지 않는다",
      "단순 텐서이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "la05.roman.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(2\\)차원 Hilbert 공간 두 개의 정규직교기저를 각각 \\(e_1,e_2\\)와 \\(f_1,f_2\\)라 하자. \\(Ae_1=Bf_1=0\\), \\(Ae_2=2e_1\\), \\(Bf_2=3f_1\\)일 때 \\(A\\otimes I+I\\otimes B\\)의 연산자 노름의 제곱을 구하라. 답은 정수로 입력하라.",
    "why": "\\(e_2\\otimes f_2\\)는 \\(2e_1\\otimes f_2+3e_2\\otimes f_1\\)로 간다. 가운데 두 기저벡터의 생성공간은 계수 \\(3,2\\)를 갖는 선형범함수를 통해 \\(e_1\\otimes f_1\\) 방향으로 가며, 나머지 기저벡터 \\(e_1\\otimes f_1\\)는 영으로 간다. 이 직교 정의역 블록들의 상도 서로 직교이므로 최대 제곱 노름은 \\(2^2+3^2=13\\)이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "la05.roman.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A:\\mathbb R^3\\to\\mathbb R^3\\)의 계수(rank)가 2이고 \\(B:\\mathbb R^4\\to\\mathbb R^4\\)의 계수(rank)가 1이다. \\(\\ker(A\\otimes B)\\)의 차원은?",
    "why": "영상은 \\(\\operatorname{im}A\\otimes\\operatorname{im}B\\)이므로 차원은 2이다. 정의역 차원 12에서 빼면 10이다.",
    "choices": [
      "2",
      "8",
      "10",
      "11"
    ],
    "answerIndex": 2
  },
  {
    "id": "la05.roman.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 표준 정규직교기저에서 \\(z=e_1\\otimes f_1+e_1\\otimes f_2+e_2\\otimes f_1-e_2\\otimes f_2+e_3\\otimes f_3\\)이다. 이를 단순 텐서의 합으로 나타내는 데 필요한 최소 항 수는? 답은 정수로 입력하라.",
    "why": "계수 행렬의 행렬식은 -2이므로 계수는 3이다. 단순 텐서 하나의 계수 행렬은 계수가 최대 1이고, 세 행을 각각 묶으면 세 항으로 표현된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("roman-ala",14,["la05.roman.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la05.roman.ch13.q01",
  "la05.roman.ch13.q02",
  "la05.roman.ch13.q03",
  "la05.roman.ch13.q04",
  "la05.roman.ch13.q05",
  "la05.roman.ch13.q06",
  "la05.roman.ch13.q07",
  "la05.roman.ch13.q08",
  "la05.roman.ch13.q09",
  "la05.roman.ch14.q01",
  "la05.roman.ch14.q02",
  "la05.roman.ch14.q03",
  "la05.roman.ch14.q04",
  "la05.roman.ch14.q05",
  "la05.roman.ch14.q06",
  "la05.roman.ch14.q07",
  "la05.roman.ch14.q08",
  "la05.roman.ch14.q09"
] });
