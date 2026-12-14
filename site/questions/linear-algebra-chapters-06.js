// Original bilingual chapter battles for golan.
'use strict';
MA.challenge.registerTopic("la06.golan.ch16",[
  {
    "id": "la06.golan.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 내적의 \\(\\mathbb R^2\\)에서 어느 행렬이 자기수반인가?",
    "why": "실수 표준 내적에서는 전치행렬과 같아야 한다. 두 비대각 성분이 같은 것은 두 번째뿐이다.",
    "choices": [
      "\\(\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&2\\\\2&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la06.golan.ch16.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 내적의 \\(\\mathbb R^2\\)에서 자기수반 행렬 \\(A=\\begin{pmatrix}4&1\\\\1&4\\end{pmatrix}\\)의 최대 고윳값은? 답은 정수로 입력하라.",
    "why": "특성다항식은 \\((4-t)^2-1\\)이므로 고윳값은 \\(3,5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "la06.golan.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 내적의 \\(\\mathbb C^2\\)에서 \\(A=\\begin{pmatrix}2&i\\\\-i&2\\end{pmatrix}\\)의 고윳값 집합은?",
    "why": "켤레전치와 같으며 특성다항식은 \\((2-t)^2-1\\)이다.",
    "choices": [
      "\\(\\{2+i,2-i\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{1,3\\}\\)",
      "\\(\\{-1,3\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la06.golan.ch16.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 내적의 \\(\\mathbb R^3\\)에서 자기수반 사상의 서로 다른 고윳값에 대응하는 고유벡터는 항상 직교한다.",
    "why": "자기수반성으로 \\((\\lambda-\\mu)\\langle v,w\\rangle=0\\)이고 두 고윳값은 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "la06.golan.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 내적의 \\(\\mathbb R^3\\)에서 \\(A=vv^T\\), \\(v=(1,2,2)^T\\)의 영공간은?",
    "why": "영벡터가 아닌 \\(v\\)에 대해 \\(Ax=v(v^Tx)\\)이므로 \\(v^Tx=0\\)과 동치이다.",
    "choices": [
      "\\(v^\\perp\\)",
      "\\(\\operatorname{span}(v)\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la06.golan.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 내적의 \\(\\mathbb R^4\\)에서 자기수반 \\(A\\)가 \\(A^2=3A+4I\\), \\(\\operatorname{tr}A=6\\)을 만족한다. 양의 고윳값의 중복도는? 답은 정수로 입력하라.",
    "why": "스펙트럼 정리와 다항식 조건으로 고윳값은 \\(4,-1\\)뿐이다. 양의 중복도 \\(m\\)은 \\(4m-(4-m)=6\\)을 만족한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la06.golan.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^2\\)의 내적을 \\(\\langle x,y\\rangle=x^TGy\\), \\(G=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\)로 정한다. \\(u=(1,1)^T\\)가 생성하는 직선 위의 이 내적에 대한 직교사영 행렬은?",
    "why": "사영 행렬은 \\(u(u^T G)/(u^TGu)\\)이다. \\(u^T G=(3,4)\\)이고 \\(u^T G u=7\\)이므로 두 행은 모두 \\((3,4)/7\\)이다.",
    "choices": [
      "\\(\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\)",
      "\\(\\frac17\\begin{pmatrix}3&3\\\\4&4\\end{pmatrix}\\)",
      "\\(\\frac15\\begin{pmatrix}2&3\\\\2&3\\end{pmatrix}\\)",
      "\\(\\frac17\\begin{pmatrix}3&4\\\\3&4\\end{pmatrix}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la06.golan.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 내적의 \\(\\mathbb R^3\\)에서 자기수반 \\(A=\\operatorname{diag}(1,1,4)\\)와 자기수반 \\(B\\)가 동시에 직교 대각화될 필요충분조건은?",
    "why": "동시 대각화는 가환성과 동치이다. 이는 \\(B\\)가 \\(A\\)의 두 고유공간을 보존하는 것과 동치이며, 자기수반성 때문에 마지막 좌표축 보존만 확인하면 된다.",
    "choices": [
      "\\(B\\)의 고윳값이 모두 다르다.",
      "\\(B\\)가 마지막 좌표축을 보존한다.",
      "\\(B\\)의 대각 성분이 모두 같다.",
      "\\(B\\)가 가역이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la06.golan.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 내적의 \\(\\mathbb R^3\\)에서 자기수반 \\(A\\)의 고윳값이 음이 아닌 정수이고 \\(\\operatorname{tr}A=6\\), \\(\\operatorname{tr}(A^2)=14\\)이다. 행렬식은?",
    "why": "정렬한 고윳값의 합이 6이다. 최대값이 4 이상이면 제곱합이 16 이상이고, 2 이하이면 모두 2로 제곱합이 12이다. 최대값 3을 빼면 나머지 합은 3, 제곱합은 5이므로 1과 2이다. 곱은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("golan",16,["la06.golan.ch16"]);
MA.challenge.registerTopic("la06.golan.ch17",[
  {
    "id": "la06.golan.ch17.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 어느 행렬이 유니터리인가?",
    "why": "유니터리 행렬의 열은 정규직교한다. 세 번째만 이 조건을 만족한다.",
    "choices": [
      "\\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)",
      "\\(\\operatorname{diag}(2,1)\\)",
      "\\(\\begin{pmatrix}0&i\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la06.golan.ch17.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^3\\)에서 \\(U=\\operatorname{diag}(i,-1,-i)\\)이다. \\(U^k=I\\)인 최소 양의 정수 \\(k\\)는?",
    "why": "각 대각 성분의 위수는 4, 2, 4이므로 최소공배수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "la06.golan.ch17.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 \\(N=\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}\\)에 대한 옳은 설명은?",
    "why": "\\(NN^*=\\operatorname{diag}(4,0)\\)이고 \\(N^*N=\\operatorname{diag}(0,4)\\)이므로 정규가 아니다.",
    "choices": [
      "정규가 아니다.",
      "유니터리이다.",
      "자기수반이다.",
      "유니터리 대각화 가능하다."
    ],
    "answerIndex": 0
  },
  {
    "id": "la06.golan.ch17.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 모든 정규 행렬은 유니터리이다.",
    "why": "\\(2I\\)는 자기수반이어서 정규이지만 \\((2I)^*(2I)=4I\\)이므로 유니터리가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la06.golan.ch17.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 \\(U\\)가 유니터리이고 \\(Uv=iv\\), \\(v\\ne0\\)이다. \\(U^*v\\)는?",
    "why": "\\(U^*=U^{-1}\\)이므로 고윳값은 \\(i^{-1}=-i\\)이다.",
    "choices": [
      "\\(v\\)",
      "\\(iv\\)",
      "\\(-v\\)",
      "\\(-iv\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la06.golan.ch17.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^5\\)에서 유니터리 \\(U\\)가 \\(U^3=I\\), \\(\\operatorname{tr}U=2\\)를 만족한다. \\(\\dim\\ker(U-I)\\)는? 답은 정수로 입력하라.",
    "why": "고윳값은 \\(1,\\omega,\\bar\\omega\\)이고 \\(\\omega=e^{2\\pi i/3}\\)이다. 실수 대각합 때문에 뒤 두 중복도는 같은 \\(m\\)이다. 첫 중복도 \\(a\\)는 \\(a+2m=5\\), \\(a-m=2\\)를 만족하므로 \\(a=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "la06.golan.ch17.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Hermitian 내적에서 \\(a\\in\\mathbb R\\), \\(b\\in\\mathbb C\\)일 때 \\(N=\\begin{pmatrix}1&a\\\\b&i\\end{pmatrix}\\)가 정규일 필요충분조건은?",
    "why": "두 곱 \\(NN^*\\), \\(N^*N\\)의 우상단 성분은 각각 \\(\\bar b-ia\\), \\(a+i\\bar b\\)이다. 이를 같게 두면 \\((1-i)\\bar b=(1+i)a\\)이므로 \\(b=-ia\\)이다. 이때 \\(|b|=|a|\\)라서 대각 성분도 일치하고, 두 곱이 자기수반이므로 나머지 성분도 일치한다.",
    "choices": [
      "\\(b=ia\\)",
      "\\(b=-ia\\)",
      "\\(b=a\\)",
      "\\(|b|=|a|\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la06.golan.ch17.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 \\(U=\\operatorname{diag}(1,-1)\\), \\(V=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)이다. 옳은 설명은?",
    "why": "둘 다 유니터리이지만 \\(UV=-VU\\)이고 곱은 가역이므로 가환하지 않는다. 따라서 공통 고유기저는 없다.",
    "choices": [
      "둘 다 정규가 아니다.",
      "공통 정규직교 고유기저가 있다.",
      "각각 유니터리이지만 공통 고유기저는 없다.",
      "\\(UV\\)는 유니터리가 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "la06.golan.ch17.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Hermitian 내적의 \\(\\mathbb C^4\\)에서 정규 \\(N\\)이 \\(N^3=N\\), \\(\\operatorname{rank}N=3\\), \\(\\operatorname{tr}N=-1\\)을 만족한다. \\(\\dim\\ker(N+I)\\)는? 답은 정수로 입력하라.",
    "why": "정규 스펙트럼 정리와 다항식으로 고윳값은 \\(0,1,-1\\)뿐이다. 양과 음의 중복도 \\(p,q\\)는 \\(p+q=3\\), \\(p-q=-1\\)이므로 \\(q=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("golan",17,["la06.golan.ch17"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la06.golan.ch16.q01",
  "la06.golan.ch16.q02",
  "la06.golan.ch16.q03",
  "la06.golan.ch16.q04",
  "la06.golan.ch16.q05",
  "la06.golan.ch16.q06",
  "la06.golan.ch16.q07",
  "la06.golan.ch16.q08",
  "la06.golan.ch16.q09",
  "la06.golan.ch17.q01",
  "la06.golan.ch17.q02",
  "la06.golan.ch17.q03",
  "la06.golan.ch17.q04",
  "la06.golan.ch17.q05",
  "la06.golan.ch17.q06",
  "la06.golan.ch17.q07",
  "la06.golan.ch17.q08",
  "la06.golan.ch17.q09"
] });
