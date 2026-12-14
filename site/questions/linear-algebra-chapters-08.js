// Original bilingual chapter battles for golan.
'use strict';
MA.challenge.registerTopic("la08.golan.ch12",[
  {
    "id": "la08.golan.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)의 표준기저에서 \\(A e_1=e_2\\), \\(A e_2=e_2+e_3\\)인 선형 연산자 \\(A\\)에 대해 \\(\\mathcal K_2(A,e_1)=\\operatorname{span}\\{e_1,Ae_1\\}\\)은?",
    "why": "생성 벡터는 \\(e_1\\)과 \\(Ae_1=e_2\\)이다. \\(A^2e_1\\)은 이 단계에 포함되지 않는다.",
    "choices": [
      "\\(\\operatorname{span}\\{e_1\\}\\)",
      "\\(\\operatorname{span}\\{e_1,e_2\\}\\)",
      "\\(\\operatorname{span}\\{e_2,e_3\\}\\)",
      "\\(\\operatorname{span}\\{e_1,e_2+e_3\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la08.golan.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수에서 \\(A=\\operatorname{diag}(2,2,-1)\\), \\(b=(0,1,1)^T\\)라 하자. \\(p(A)b=0\\)을 만족하는 최소 차수의 최고차항 계수 1인 다항식은?",
    "why": "\\(b\\)가 고윳값 2와 \\(-1\\)의 고유공간에 모두 비영 성분을 가지므로 두 값에서 다항식이 0이어야 한다.",
    "choices": [
      "\\(t-2\\)",
      "\\((t-2)^2\\)",
      "\\((t-2)(t+1)\\)",
      "\\((t-2)^2(t+1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la08.golan.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^4\\)의 표준기저에서 \\(Ae_1=0\\), \\(Ae_j=e_{j-1}\\) (\\(2\\le j\\le4\\))이고 \\(b=e_2+e_4\\)이다. \\(\\operatorname{span}\\{b,Ab,A^2b,A^3b\\}\\)의 차원은? 답은 정수로 입력하라.",
    "why": "네 벡터의 비영 성분 가운데 가장 높은 기저 색인은 각각 4, 3, 2, 1이므로 선형독립이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "la08.golan.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 벡터 \\(v,w\\)가 선형독립이고 \\(Av=v+w\\), \\(Aw=2w\\)이다. \\(A^4v\\)를 \\(v,w\\)의 선형결합으로 쓸 때 \\(w\\)의 계수는? 답은 정수로 입력하라.",
    "why": "\\(A^jv=v+c_jw\\)에서 \\(c_0=0\\), \\(c_{j+1}=1+2c_j\\)이므로 \\(c_4=15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "la08.golan.ch12.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A\\)가 가역이면 모든 비영 벡터 \\(b\\)의 Krylov 부분공간 \\(\\operatorname{span}\\{A^j b:j\\ge0\\}\\)은 전체 공간이다.",
    "why": "차원이 2 이상일 때 항등 연산자를 취하면 모든 생성 벡터가 \\(b\\)이고 Krylov 부분공간은 1차원이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la08.golan.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}0&-2\\\\2&0\\end{pmatrix}\\), \\(b=(3,4)^T\\)라 하자. 유클리드 노름에서 \\(x\\in\\operatorname{span}\\{b\\}\\)에 대한 최소 잔차 \\(\\min\\|b-Ax\\|_2\\)는?",
    "why": "\\(A^T=-A\\)이므로 \\(Ab\\perp b\\)이다. 따라서 \\(x=\\alpha b\\)에 대해 잔차의 제곱은 \\(\\|b\\|_2^2+\\alpha^2\\|Ab\\|_2^2\\)이고 최소 노름은 5이다.",
    "choices": [
      "0",
      "2",
      "4",
      "5"
    ],
    "answerIndex": 3
  },
  {
    "id": "la08.golan.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수에서 \\(A=J_3(2)\\oplus J_2(-1)\\)이고 각 Jordan 블록의 초대각 성분은 1이다. \\(b=(p,q,r,s,u)^T\\)의 소거 다항식 중 최소 차수의 최고차항 계수 1인 다항식이 \\((t-2)^2(t+1)\\)일 조건은?",
    "why": "각 블록에서는 마지막 비영 좌표의 색인이 필요한 멱영 차수이다. 두 블록에서 이 색인이 각각 2, 1이어야 하고 서로 다른 고윳값의 인수는 곱해진다.",
    "choices": [
      "\\(r=u=0,\\ q\\ne0,\\ s\\ne0\\)",
      "\\(r\\ne0,\\ u=0,\\ s\\ne0\\)",
      "\\(q\\ne0,\\ r=0,\\ u\\ne0\\)",
      "\\(r=u=0,\\ q=0,\\ p\\ne0,\\ s\\ne0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la08.golan.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(b,Ab,A^2b\\)가 선형독립이며 \\(A^3b=-2b+5Ab-3A^2b\\)이다. 이 세 벡터가 생성하는 불변 부분공간에 대한 \\(A\\)의 제한의 행렬식은? 답은 정수로 입력하라.",
    "why": "Krylov 기저에서 제한 행렬의 열은 \\((0,1,0)^T\\), \\((0,0,1)^T\\), \\((-2,5,-3)^T\\)이므로 행렬식은 \\(-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "la08.golan.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실대칭 연산자 \\(A\\)에서 \\(\\|b\\|_2=1\\), \\(\\langle b,Ab\\rangle=0\\), \\(\\|Ab\\|_2=2\\), \\(\\langle Ab,A^2b\\rangle=12\\)이다. \\(\\operatorname{span}\\{b,Ab\\}\\)가 \\(A\\)-불변이면 이 부분공간에 대한 제한의 고윳값은?",
    "why": "정규직교기저 \\(b,Ab/2\\)에서 제한 행렬은 \\(\\begin{pmatrix}0&2\\\\2&3\\end{pmatrix}\\)이다. 특성다항식 \\(t^2-3t-4\\)의 근은 \\(-1,4\\)이다.",
    "choices": [
      "\\(0,3\\)",
      "\\(-2,2\\)",
      "\\(-1,4\\)",
      "\\(-4,1\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("golan",12,["la08.golan.ch12"]);
MA.challenge.registerTopic("la08.golan.ch18",[
  {
    "id": "la08.golan.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 유클리드 내적에서 \\(A=\\operatorname{diag}(4,0,-2)\\)의 Moore–Penrose 유사역행렬은?",
    "why": "대각의 비영 성분만 역수를 취한다. 첫째와 셋째 좌표에서 역을 취하면 네 가지 Penrose 조건을 만족한다.",
    "choices": [
      "\\(\\operatorname{diag}(1/4,0,-1/2)\\)",
      "\\(\\operatorname{diag}(1/4,1,-1/2)\\)",
      "\\(\\operatorname{diag}(4,0,-2)\\)",
      "\\(\\operatorname{diag}(1/4,0,1/2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la08.golan.ch18.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영이 아닌 두 실수 열벡터 \\(u,v\\)에 대해 \\(A=uv^T\\)이다. 표준 유클리드 내적에서 \\(A^\\dagger\\)는?",
    "why": "\\(A\\)는 \\(\\operatorname{span}(v)\\)의 단위벡터를 \\(\\|u\\|_2\\|v\\|_2\\)배의 \\(u\\) 방향 단위벡터로 보낸다. 역은 이 일차원 방향에서만 취한다.",
    "choices": [
      "\\(uv^T/(\\|u\\|_2^2\\|v\\|_2^2)\\)",
      "\\(vu^T/(\\|u\\|_2^2\\|v\\|_2^2)\\)",
      "\\(vu^T/(\\|u\\|_2\\|v\\|_2)\\)",
      "\\(vu^T\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la08.golan.ch18.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 유클리드 내적에서 \\(A:\\mathbb R^3\\to\\mathbb R^2\\)를 \\(A(x,y,z)=(x+y,z)\\)로 정의한다. \\(A^\\dagger(8,3)^T\\)의 첫째 좌표는? 답은 정수로 입력하라.",
    "why": "정확한 해에서 \\(x+y=8\\), \\(z=3\\)이다. 최소 노름을 가지려면 핵의 방향 \\((1,-1,0)^T\\)에 직교해야 하므로 \\(x=y=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "la08.golan.ch18.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 행렬 \\(A\\)의 열이 \\((1,0,1)^T\\), \\((0,1,1)^T\\), \\((2,1,3)^T\\)이다. \\(\\operatorname{tr}(AA^\\dagger)\\)는? 답은 정수로 입력하라.",
    "why": "\\(AA^\\dagger\\)는 열공간으로의 직교사영이다. 처음 두 열은 독립이고 셋째는 첫 열의 두 배와 둘째 열의 합이므로 그 사영의 랭크는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la08.golan.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 실수 정사각행렬 \\(A\\)에서 \\(AA^\\dagger=A^\\dagger A\\)이다.",
    "why": "\\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)이면 \\(AA^\\dagger\\)는 첫 좌표축으로, \\(A^\\dagger A\\)는 둘째 좌표축으로 사영한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la08.golan.ch18.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 유클리드 내적에서 \\(A=\\begin{pmatrix}1&0&1\\\\0&1&1\\\\1&1&2\\end{pmatrix}\\), \\(b=(1,0,0)^T\\)이다. \\(A^\\dagger b\\)는?",
    "why": "열공간의 법선은 \\(n=(1,1,-1)^T\\)이므로 \\(b\\)의 사영은 \\((2,-1,1)^T/3\\)이다. \\(A(x,y,z)^T\\)를 이 사영과 같게 하고 핵에 직교한다는 조건 \\(z=x+y\\)를 사용하면 \\((5,-4,1)^T/9\\)를 얻는다.",
    "choices": [
      "\\((2,-1,0)^T/3\\)",
      "\\((1,0,0)^T\\)",
      "\\((5,-4,1)^T/9\\)",
      "\\((2,-1,1)^T/3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la08.golan.ch18.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 유클리드 내적에서 \\(A=\\begin{pmatrix}1&1\\end{pmatrix}\\), \\(B=\\begin{pmatrix}1\\\\0\\end{pmatrix}\\)이다. 스칼라 \\((AB)^\\dagger\\)와 \\(B^\\dagger A^\\dagger\\)를 이 순서대로 구하라.",
    "why": "\\(AB=1\\)이므로 첫 값은 1이다. \\(A^\\dagger=(1,1)^T/2\\), \\(B^\\dagger=(1,0)\\)이므로 두 번째 값은 \\(1/2\\)이다.",
    "choices": [
      "\\((1,1)\\)",
      "\\((1/2,1)\\)",
      "\\((1/2,1/2)\\)",
      "\\((1,1/2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la08.golan.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "어떤 실수 \\(4\\times3\\) 행렬 \\(A\\)에 대해 \\(A^TA\\)의 스펙트럼은 중복도를 포함하여 \\(0,1/2,1/25\\)이다. \\(\\operatorname{tr}((A^\\dagger)^T A^\\dagger)\\)는? 답은 정수로 입력하라.",
    "why": "비영 특잇값은 유사역행렬에서 역수가 된다. 따라서 \\((A^\\dagger)^T A^\\dagger\\)의 비영 고윳값은 2와 25이며 대각합은 27이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "la08.golan.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(m\\times n\\) 행렬 \\(A\\)에 대해 어떤 유한한 극한이 항상 \\(A^\\dagger\\)와 같은가? \\(\\varepsilon\\)은 양수에서 0으로 수렴한다.",
    "why": "특잇값 분해에서 \\((A^TA+\\varepsilon I_n)^{-1}A^T\\)는 각 특잇값을 \\(\\sigma/(\\sigma^2+\\varepsilon)\\)로 바꾼다. 극한은 \\(\\sigma>0\\)에서 \\(1/\\sigma\\), \\(\\sigma=0\\)에서 0이다.",
    "choices": [
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)^{-1}\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)^{-1}A^T\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}\\varepsilon(A^TA+\\varepsilon I_n)^{-1}A^T\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)A^T\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("golan",18,["la08.golan.ch18"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la08.golan.ch12.q01",
  "la08.golan.ch12.q02",
  "la08.golan.ch12.q03",
  "la08.golan.ch12.q04",
  "la08.golan.ch12.q05",
  "la08.golan.ch12.q06",
  "la08.golan.ch12.q07",
  "la08.golan.ch12.q08",
  "la08.golan.ch12.q09",
  "la08.golan.ch18.q01",
  "la08.golan.ch18.q02",
  "la08.golan.ch18.q03",
  "la08.golan.ch18.q04",
  "la08.golan.ch18.q05",
  "la08.golan.ch18.q06",
  "la08.golan.ch18.q07",
  "la08.golan.ch18.q08",
  "la08.golan.ch18.q09"
] });
