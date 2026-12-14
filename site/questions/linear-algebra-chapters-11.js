// Original bilingual chapter battles for golan.
'use strict';
MA.challenge.registerTopic("la11.golan.ch02",[
  {
    "id": "la11.golan.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F^3\\)에서 \\((1,0,1),(0,1,1)\\)의 생성공간은?",
    "why": "선형결합은 \\((a,b,a+b)\\)이다.",
    "choices": [
      "\\(x=y\\)",
      "\\(z=x+y\\)",
      "\\(z=0\\)",
      "\\(x=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la11.golan.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V\\)의 기저가 \\((u,v)\\)일 때 다음 중 항상 기저인 것은?",
    "why": "\\(u+v,v\\)에서 \\(u\\)를 복원할 수 있고 두 벡터는 독립이다.",
    "choices": [
      "\\((u,u)\\)",
      "\\((u+v,0)\\)",
      "\\((u+v,v)\\)",
      "\\((u+v,u+v)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la11.golan.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(U,W\\)가 부분공간일 때 \\(U\\cup W\\)가 부분공간일 필요충분조건은?",
    "why": "서로 포함되지 않으면 각 차집합에서 고른 두 벡터의 합은 어느 쪽에도 속하지 않는다.",
    "choices": [
      "\\(U\\subseteq W\\) 또는 \\(W\\subseteq U\\)",
      "\\(U\\cap W=0\\)",
      "\\(U+W=V\\)",
      "\\(\\dim U=\\dim W\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la11.golan.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 계수 차수 5 이하 다항식 공간의 차원은? 답은 정수로 입력하라.",
    "why": "기저는 \\(1,x,\\ldots,x^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "la11.golan.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\dim V=9,\\dim U=4\\)일 때 \\(\\dim(V/U)\\)는? 답은 정수로 입력하라.",
    "why": "기저 확장으로 몫의 차원은 \\(9-4=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "la11.golan.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)에서 서로 다른 세 직선 \\(U,W,Z\\)의 쌍별 교차가 0이다. \\(\\dim(U+W+Z)\\)의 가능한 값 전체는?",
    "why": "서로 다른 두 직선은 2차원 평면을 생성한다. 세 번째 직선이 그 평면 안에 있으면 2, 밖에 있으면 3이다. 두 경우 모두 실현된다.",
    "choices": [
      "1만",
      "2와 3",
      "3만",
      "1, 2, 3"
    ],
    "answerIndex": 1
  },
  {
    "id": "la11.golan.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2^3\\)의 서로 다른 2차원 부분공간 두 개의 교차에 속하는 0 아닌 벡터 수는?",
    "why": "합은 3차원이고 교차는 차원 공식에 의해 1차원이다. 따라서 \\(2^1-1=1\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "la11.golan.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_3^4\\)에서 고정된 2차원 부분공간 \\(U\\)의 직합 여공간은 몇 개인가? 답은 정수로 입력하라.",
    "why": "한 여공간 \\(W\\)를 고르면 모든 여공간은 유일한 선형사상 \\(W\\to U\\)의 그래프이다. 행렬 성분 4개가 자유로워 \\(3^4=81\\)이다.",
    "written": {
      "type": "integer",
      "expected": "81"
    }
  },
  {
    "id": "la11.golan.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "같은 벡터공간의 모든 부분공간 \\(U,W,Z\\)에 대해 \\(U\\cap(W+Z)=(U\\cap W)+(U\\cap Z)\\)이다.",
    "why": "\\(\\mathbb R^2\\)에서 \\(U\\)는 대각선, \\(W,Z\\)는 두 좌표축으로 잡자. \\(W+Z=\\mathbb R^2\\)이므로 좌변은 \\(U\\)이지만, 우변의 두 교집합은 모두 영공간이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("golan",2,["la11.golan.ch02"]);
MA.challenge.registerTopic("la11.golan.ch03",[
  {
    "id": "la11.golan.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\) 위 결합대수에서 곱에 반드시 요구되는 성질은?",
    "why": "대수의 곱은 쌍선형이다. 교환성이나 가역성은 필요하지 않다.",
    "choices": [
      "쌍선형성",
      "교환성",
      "모든 원소의 가역성",
      "모든 원소의 멱등성"
    ],
    "answerIndex": 0
  },
  {
    "id": "la11.golan.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=F[t]/(t^2)\\)에서 \\(\\bar t\\)의 제곱은?",
    "why": "몫에서 \\(t^2\\)는 0이다.",
    "choices": [
      "\\(1\\)",
      "\\(\\bar t\\)",
      "\\(0\\)",
      "\\(1+\\bar t\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la11.golan.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_2(F)\\)에서 행렬단위 \\(E_{12}E_{21}\\)은?",
    "why": "\\(E_{ij}E_{kl}=\\delta_{jk}E_{il}\\)이므로 \\(E_{11}\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(E_{22}\\)",
      "\\(E_{12}\\)",
      "\\(E_{11}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la11.golan.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M_3(F)\\)의 벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "9개의 행렬단위가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "la11.golan.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F[x,y]/(x^2,y^3)\\)의 차원은? 답은 정수로 입력하라.",
    "why": "\\(x^iy^j\\)에서 \\(0\\le i<2,0\\le j<3\\)인 잉여류가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "la11.golan.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb R[t]/(t^2-1)\\)에서 \\(a+b\\bar t\\)가 가역일 필요충분조건은?",
    "why": "두 인수 \\(t-1,t+1\\)은 서로소이므로 대수는 \\(\\mathbb R\\times\\mathbb R\\)와 동형이다. 두 성분 \\(a+b,a-b\\)가 모두 0이 아니어야 한다.",
    "choices": [
      "\\(a\\ne0\\)",
      "\\(a^2-b^2\\ne0\\)",
      "\\(b\\ne0\\)",
      "\\(a^2+b^2\\ne0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la11.golan.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N=E_{12}+E_{23}\\in M_3(F)\\)라 하자. \\(N\\)이 생성하는 단위원을 가진 \\(F\\)-부분대수는 무엇과 동형인가?",
    "why": "대입 준동형 \\(F[t]\\to F[N]\\)는 전사이다. \\(N^2=E_{13}\\), \\(N^3=0\\)이고 \\(I,N,N^2\\)는 서로 다른 대각선에 놓이므로 선형독립이다. 따라서 핵은 \\((t^3)\\)이다.",
    "choices": [
      "\\(F[t]/(t^2)\\)",
      "\\(F\\times F\\times F\\)",
      "\\(F[t]/(t^3)\\)",
      "\\(M_3(F)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la11.golan.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb F_2[x,y]/(x^2,y^2)\\)에서 제곱이 0인 원소는 0을 포함해 몇 개인가? 답은 정수로 입력하라.",
    "why": "기저 \\(1,x,y,xy\\)에 대해 특성 2에서 \\((a+bx+cy+dxy)^2=a^2=a\\)이다. 따라서 나머지 세 계수가 자유로워 8개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "la11.golan.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한차원 단위원 결합대수에서 왼쪽 곱셈 \\(L_a\\)가 단사이면 \\(a\\)는 가역이다.",
    "why": "유한차원에서 전사이므로 \\(ab=1\\)인 \\(b\\)가 있다. \\(a(ba-1)=0\\)과 단사성으로 \\(ba=1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("golan",3,["la11.golan.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la11.golan.ch02.q01",
  "la11.golan.ch02.q02",
  "la11.golan.ch02.q03",
  "la11.golan.ch02.q04",
  "la11.golan.ch02.q05",
  "la11.golan.ch02.q06",
  "la11.golan.ch02.q07",
  "la11.golan.ch02.q08",
  "la11.golan.ch02.q09",
  "la11.golan.ch03.q01",
  "la11.golan.ch03.q02",
  "la11.golan.ch03.q03",
  "la11.golan.ch03.q04",
  "la11.golan.ch03.q05",
  "la11.golan.ch03.q06",
  "la11.golan.ch03.q07",
  "la11.golan.ch03.q08",
  "la11.golan.ch03.q09"
] });
