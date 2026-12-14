// Original bilingual chapter battles for mcduff-salamon.
'use strict';
MA.challenge.registerTopic("sy08.mcduff.ch08",[
  {
    "id": "sy08.mcduff.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면에서 \\(F(x,y)=(2x,y/2)\\)로 표준 넓이형식 \\(du\\wedge dv\\)를 당기면 무엇이 되는가?",
    "why": "야코비안 행렬식은 1이다.",
    "choices": [
      "\\(dx\\wedge dy\\)",
      "\\(2dx\\wedge dy\\)",
      "\\(-dx\\wedge dy\\)",
      "\\(dx\\wedge dy/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy08.mcduff.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "벡터장 \\(X=(ax+y,-2x+3y)\\)의 흐름이 표준 넓이를 보존할 조건은?",
    "why": "발산은 \\(a+3\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(3\\)",
      "\\(-3\\)",
      "\\(-2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy08.mcduff.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원환면 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 정수 행렬로 유도되는 넓이 보존 미분동형은?",
    "why": "행렬식이 1인 정수 행렬만 해당한다.",
    "choices": [
      "\\(\\mathrm{diag}(1,-1)\\)",
      "\\(\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\)",
      "\\(\\mathrm{diag}(2,1)\\)",
      "\\(\\mathrm{diag}(0,1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy08.mcduff.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(x,y)=(x+y^2,y)\\)가 직사각형 \\([0,3]\\times[0,2]\\)를 보낸 영역에서 목표 좌표 \\(u\\)가 \\(4\\) 이하인 부분만 남긴다. 남은 부분의 넓이에 \\(3\\)을 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "목표 좌표 \\(v=y\\)에서 수평 구간은 \\([v^2,v^2+3]\\)이다. \\(u\\le4\\)로 자르면 폭은 \\(0\\le v\\le1\\)에서 \\(3\\), \\(1\\le v\\le2\\)에서 \\(4-v^2\\)이다. 넓이는 \\(3+\\int_1^2(4-v^2)\\,dv=14/3\\)이므로 답은 \\(14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "sy08.mcduff.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 유향 곡면의 미분동형이 모든 열린집합의 넓이 측도를 보존하면, 넓이형식도 보존한다.",
    "why": "표준 평면의 반사 \\(F(x,y)=(-x,y)\\)는 넓이 측도를 보존하지만 \\(F^*(dx\\wedge dy)=-dx\\wedge dy\\)이므로 넓이형식은 보존하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy08.mcduff.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원환면 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 \\(\\omega=dx\\wedge dy\\), \\(X=\\partial_x\\)이다. 이 벡터장에 대한 설명 중 옳은 것은?",
    "why": "수축은 \\(dy\\)로 닫혀 있지만 수직 기본 주기의 적분이 1이므로 완전하지 않다.",
    "choices": [
      "넓이를 보존하지 않는다.",
      "전역 실수값 Hamiltonian이 존재한다.",
      "수축 형식은 닫혀 있지 않다.",
      "넓이를 보존하지만 전역 Hamiltonian 벡터장은 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "sy08.mcduff.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(x,y)=(f(x),g(x)y)\\)에서 \\(f(x)=x+x^3\\)이다. 평면 전체에서 넓이형식을 보존하는 미분동형을 만드는 \\(g\\)는?",
    "why": "행렬식은 \\(f'g\\)이다. \\(f\\)는 증가 전단사이고 \\(g=1/f'\\)는 양수이므로 역함수도 매끄럽다.",
    "choices": [
      "\\(1+3x^2\\)",
      "\\((1+3x^2)^{-1}\\)",
      "\\(-(1+3x^2)^{-1}\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy08.mcduff.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원환면의 선형 넓이 보존 사상 \\(A=\\begin{pmatrix}3&2\\\\1&1\\end{pmatrix}\\)에 대해 \\(A^2\\)의 고정점 중 \\(A\\)의 고정점이 아닌 점의 수는? 답은 정수로 입력하라.",
    "why": "\\(|\\det(A-I)|=2\\)이고 \\(\\operatorname{tr}(A^2)=14\\)이므로 \\(|\\det(A^2-I)|=12\\). 차는 10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "sy08.mcduff.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\omega=dx\\wedge dy\\), \\(\\iota_X\\omega=-dH\\), \\(H=x^2y\\)이다. 초기점 \\((1,6)\\)에서 출발한 흐름의 시각 \\(t=1\\)에서 \\(y\\)좌표는? 답은 정수로 입력하라.",
    "why": "\\(\\dot x=-x^2,\\dot y=2xy\\)이므로 \\(x=(1+t)^{-1},y=6(1+t)^2\\). 따라서 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  }
]);
MA.challenge.assignTopics("mcduff-salamon",8,["sy08.mcduff.ch08"]);
MA.challenge.registerTopic("sy08.mcduff.ch09",[
  {
    "id": "sy08.mcduff.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "생성함수 \\(S(q,P)=qP+q^2\\)에 대해 \\(p=S_q,Q=S_P\\)로 정의한다. 사상은? 순서쌍의 순서는 \\((Q,P)\\)이다.",
    "why": "\\(p=P+2q,Q=q\\)를 푼다.",
    "choices": [
      "\\((q,p+2q)\\)",
      "\\((q+2p,p)\\)",
      "\\((q,p-2q)\\)",
      "\\((-q,p)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy08.mcduff.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(dS=p\\,dq-P\\,dQ\\)인 제1종 생성함수에서 올바른 식은?",
    "why": "계수를 비교한다.",
    "choices": [
      "\\(p=S_q,P=-S_Q\\)",
      "\\(p=-S_q,P=S_Q\\)",
      "\\(p=S_q,P=S_Q\\)",
      "\\(p=-S_q,P=-S_Q\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy08.mcduff.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p=S_q,Q=S_P\\)에서 \\(P\\)를 \\(q,p\\)의 매끄러운 함수로 국소적으로 풀기 위한 표준 음함수정리 조건은?",
    "why": "\\(P\\)에 대한 첫 식의 미분은 \\(S_{qP}\\)이다.",
    "choices": [
      "\\(S_{qq}\\ne0\\)",
      "\\(S_{PP}\\ne0\\)",
      "\\(S_q=0\\)",
      "\\(S_{qP}\\ne0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy08.mcduff.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S(q,Q)=2qQ+Q^2\\), \\(p=S_q,P=-S_Q\\)이다. 입력 \\((q,p)=(3,8)\\)에서 \\(P\\)는? 답은 정수로 입력하라.",
    "why": "\\(Q=4\\)이고 \\(P=-2q-2Q=-14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-14"
    }
  },
  {
    "id": "sy08.mcduff.ch09.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "생성함수에 상수를 더해도 그 편미분으로 정의되는 관계는 변하지 않는다.",
    "why": "상수의 미분은 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy08.mcduff.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S(q,P)=q(P^3-P)\\)에서 \\(p=S_q,Q=S_P\\)이다. 입력 \\((q,p)=(1,0)\\) 근방의 관계에 대한 옳은 설명은?",
    "why": "\\(P=-1,0,1\\)에서 혼합 미분 \\(3P^2-1\\)은 모두 0이 아니다. 각각 국소 가지를 주지만 전체 관계는 단일값이 아니다.",
    "choices": [
      "해가 없다.",
      "서로 다른 세 국소 가지가 존재한다.",
      "유일한 가지가 존재한다.",
      "모든 해에서 혼합 미분이 0이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "sy08.mcduff.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원통 \\(T^*S^1\\)에서 \\(q\\in\\mathbb R/\\mathbb Z\\)이고 \\(F(q,p)=(q,p+1)\\)이다. \\(\\lambda=p\\,dq\\)에 대해 옳은 것은?",
    "why": "\\(F^*\\lambda-\\lambda=dq\\)는 닫혀 있지만 영단면에서 주기가 1이므로 완전하지 않다.",
    "choices": [
      "\\(F\\)는 심플렉틱이 아니다.",
      "\\(F^*\\lambda-\\lambda=0\\)",
      "\\(F\\)는 심플렉틱이지만 \\(F^*\\lambda-\\lambda\\)의 전역 실수값 원시함수는 없다.",
      "\\(F^*\\lambda-\\lambda\\)는 닫혀 있지 않다."
    ],
    "answerIndex": 2
  },
  {
    "id": "sy08.mcduff.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_1(q,R)=2qR+q^2+R^2\\)와 \\(S_2(r,P)=3rP+r^2+P^2\\)가 각각 \\((q,p)\\mapsto(r,R)\\)와 \\((r,R)\\mapsto(Q,P)\\)를 제2종 규약으로 생성한다. 이 순서로 합성한 사상의 제2종 생성함수 \\(S(q,P)\\)에 대해 \\(S_{qP}\\)를 구하라. 답은 정수로 입력하라.",
    "why": "중간 변수에 대한 정류 조건은 \\(r=2q+2R\\), \\(R=3P+2r\\)이다. 따라서 \\(R=-P-\\tfrac43q\\)로 유일하게 정해지고, 합성 생성함수를 \\(q\\)로 편미분하면 중간 변수의 항은 정류 조건으로 사라져 \\(S_q=2R+2q=-2P-\\tfrac23q\\)이다. 그러므로 \\(S_{qP}=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "sy08.mcduff.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "제1종 생성함수 \\(S(q,Q)=q^2+3qQ+2Q^2\\)에 대해 \\(dS=p\\,dq-P\\,dQ\\)로 정의되는 사상의 역함수를 생각하자. 역함수의 제1종 생성함수 \\(T(Q,q)\\)는 \\(T(0,0)=0\\)으로 정규화한다. \\(T(2,1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "역함수는 \\((Q,P)\\)를 입력으로 하고 \\((q,p)\\)를 출력으로 하므로 \\(dT=P\\,dQ-p\\,dq=-dS\\)이다. 정규화로 \\(T(Q,q)=-S(q,Q)\\)이므로 \\(T(2,1)=-(1+6+8)=-15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-15"
    }
  }
]);
MA.challenge.assignTopics("mcduff-salamon",9,["sy08.mcduff.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy08.mcduff.ch08.q01",
  "sy08.mcduff.ch08.q02",
  "sy08.mcduff.ch08.q03",
  "sy08.mcduff.ch08.q04",
  "sy08.mcduff.ch08.q05",
  "sy08.mcduff.ch08.q06",
  "sy08.mcduff.ch08.q07",
  "sy08.mcduff.ch08.q08",
  "sy08.mcduff.ch08.q09",
  "sy08.mcduff.ch09.q01",
  "sy08.mcduff.ch09.q02",
  "sy08.mcduff.ch09.q03",
  "sy08.mcduff.ch09.q04",
  "sy08.mcduff.ch09.q05",
  "sy08.mcduff.ch09.q06",
  "sy08.mcduff.ch09.q07",
  "sy08.mcduff.ch09.q08",
  "sy08.mcduff.ch09.q09"
] });
