// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sy08.mcduff.ch08.q01": {
    "source": [
      "평면에서 \\(F(x,y)=(2x,y/2)\\)로 표준 넓이형식 \\(du\\wedge dv\\)를 당기면 무엇이 되는가?",
      "야코비안 행렬식은 1이다.",
      "\\(dx\\wedge dy\\)",
      "\\(2dx\\wedge dy\\)",
      "\\(-dx\\wedge dy\\)",
      "\\(dx\\wedge dy/2\\)"
    ],
    "en": [
      "What is the pullback of the standard area form by \\(F(x,y)=(2x,y/2)\\)?",
      "The Jacobian determinant is 1.",
      "\\(dx\\wedge dy\\)",
      "\\(2dx\\wedge dy\\)",
      "\\(-dx\\wedge dy\\)",
      "\\(dx\\wedge dy/2\\)"
    ]
  },
  "sy08.mcduff.ch08.q02": {
    "source": [
      "벡터장 \\(X=(ax+y,-2x+3y)\\)의 흐름이 표준 넓이를 보존할 조건은?",
      "발산은 \\(a+3\\)이다.",
      "\\(0\\)",
      "\\(3\\)",
      "\\(-3\\)",
      "\\(-2\\)"
    ],
    "en": [
      "For which value of \\(a\\) does the flow of \\(X=(ax+y,-2x+3y)\\) preserve standard area?",
      "The divergence is \\(a+3\\).",
      "\\(0\\)",
      "\\(3\\)",
      "\\(-3\\)",
      "\\(-2\\)"
    ]
  },
  "sy08.mcduff.ch08.q03": {
    "source": [
      "원환면 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 정수 행렬로 유도되는 넓이 보존 미분동형은?",
      "행렬식이 1인 정수 행렬만 해당한다.",
      "\\(\\mathrm{diag}(1,-1)\\)",
      "\\(\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\)",
      "\\(\\mathrm{diag}(2,1)\\)",
      "\\(\\mathrm{diag}(0,1)\\)"
    ],
    "en": [
      "Which integer matrix induces an area-form-preserving diffeomorphism of \\(\\mathbb R^2/\\mathbb Z^2\\)?",
      "Exactly the integer matrices of determinant 1 qualify.",
      "\\(\\mathrm{diag}(1,-1)\\)",
      "\\(\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\)",
      "\\(\\mathrm{diag}(2,1)\\)",
      "\\(\\mathrm{diag}(0,1)\\)"
    ]
  },
  "sy08.mcduff.ch08.q04": {
    "source": [
      "\\(F(x,y)=(x+y^2,y)\\)가 직사각형 \\([0,3]\\times[0,2]\\)를 보낸 영역에서 목표 좌표 \\(u\\)가 \\(4\\) 이하인 부분만 남긴다. 남은 부분의 넓이에 \\(3\\)을 곱한 값을 구하라. 답은 정수로 입력하라.",
      "목표 좌표 \\(v=y\\)에서 수평 구간은 \\([v^2,v^2+3]\\)이다. \\(u\\le4\\)로 자르면 폭은 \\(0\\le v\\le1\\)에서 \\(3\\), \\(1\\le v\\le2\\)에서 \\(4-v^2\\)이다. 넓이는 \\(3+\\int_1^2(4-v^2)\\,dv=14/3\\)이므로 답은 \\(14\\)이다."
    ],
    "en": [
      "The map \\(F(x,y)=(x+y^2,y)\\) sends the rectangle \\([0,3]\\times[0,2]\\) into the target plane. Retain only the part with target coordinate \\(u\\le4\\). Find three times its area. Enter an integer.",
      "At target height \\(v=y\\), the horizontal interval is \\([v^2,v^2+3]\\). Clipping at \\(u=4\\) gives width \\(3\\) for \\(0\\le v\\le1\\) and \\(4-v^2\\) for \\(1\\le v\\le2\\). The area is \\(3+\\int_1^2(4-v^2)\\,dv=14/3\\), so the answer is \\(14\\)."
    ]
  },
  "sy08.mcduff.ch08.q05": {
    "source": [
      "연결 유향 곡면의 미분동형이 모든 열린집합의 넓이 측도를 보존하면, 넓이형식도 보존한다.",
      "표준 평면의 반사 \\(F(x,y)=(-x,y)\\)는 넓이 측도를 보존하지만 \\(F^*(dx\\wedge dy)=-dx\\wedge dy\\)이므로 넓이형식은 보존하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a diffeomorphism of a connected oriented surface preserves the area measure of every open set, it also preserves the area form.",
      "The reflection \\(F(x,y)=(-x,y)\\) of the standard plane preserves the area measure, but \\(F^*(dx\\wedge dy)=-dx\\wedge dy\\), so it does not preserve the area form.",
      "True",
      "False"
    ]
  },
  "sy08.mcduff.ch08.q06": {
    "source": [
      "원환면 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 \\(\\omega=dx\\wedge dy\\), \\(X=\\partial_x\\)이다. 이 벡터장에 대한 설명 중 옳은 것은?",
      "수축은 \\(dy\\)로 닫혀 있지만 수직 기본 주기의 적분이 1이므로 완전하지 않다.",
      "넓이를 보존하지 않는다.",
      "전역 실수값 Hamiltonian이 존재한다.",
      "수축 형식은 닫혀 있지 않다.",
      "넓이를 보존하지만 전역 Hamiltonian 벡터장은 아니다."
    ],
    "en": [
      "On \\(\\mathbb R^2/\\mathbb Z^2\\) let \\(\\omega=dx\\wedge dy\\) and \\(X=\\partial_x\\). Which statement is correct?",
      "The contraction is \\(dy\\), which is closed but not exact since its vertical period is 1.",
      "It does not preserve area.",
      "It admits a global real-valued Hamiltonian.",
      "Its contraction form is not closed.",
      "It preserves area but is not globally Hamiltonian."
    ]
  },
  "sy08.mcduff.ch08.q07": {
    "source": [
      "\\(F(x,y)=(f(x),g(x)y)\\)에서 \\(f(x)=x+x^3\\)이다. 평면 전체에서 넓이형식을 보존하는 미분동형을 만드는 \\(g\\)는?",
      "행렬식은 \\(f'g\\)이다. \\(f\\)는 증가 전단사이고 \\(g=1/f'\\)는 양수이므로 역함수도 매끄럽다.",
      "\\(1+3x^2\\)",
      "\\((1+3x^2)^{-1}\\)",
      "\\(-(1+3x^2)^{-1}\\)",
      "\\(1\\)"
    ],
    "en": [
      "Let \\(F(x,y)=(f(x),g(x)y)\\) with \\(f(x)=x+x^3\\). Which \\(g\\) makes this a global area-form-preserving diffeomorphism?",
      "The determinant is \\(f'g\\). Since \\(f\\) is an increasing bijection and \\(g=1/f'\\) is positive, the inverse is smooth.",
      "\\(1+3x^2\\)",
      "\\((1+3x^2)^{-1}\\)",
      "\\(-(1+3x^2)^{-1}\\)",
      "\\(1\\)"
    ]
  },
  "sy08.mcduff.ch08.q08": {
    "source": [
      "원환면의 선형 넓이 보존 사상 \\(A=\\begin{pmatrix}3&2\\\\1&1\\end{pmatrix}\\)에 대해 \\(A^2\\)의 고정점 중 \\(A\\)의 고정점이 아닌 점의 수는? 답은 정수로 입력하라.",
      "\\(|\\det(A-I)|=2\\)이고 \\(\\operatorname{tr}(A^2)=14\\)이므로 \\(|\\det(A^2-I)|=12\\). 차는 10이다."
    ],
    "en": [
      "For the linear area-preserving torus map \\(A=\\begin{pmatrix}3&2\\\\1&1\\end{pmatrix}\\), count the fixed points of \\(A^2\\) that are not fixed by \\(A\\). Enter an integer.",
      "\\(|\\det(A-I)|=2\\) and \\(\\operatorname{tr}(A^2)=14\\), so \\(|\\det(A^2-I)|=12\\). Subtract to obtain 10."
    ]
  },
  "sy08.mcduff.ch08.q09": {
    "source": [
      "\\(\\omega=dx\\wedge dy\\), \\(\\iota_X\\omega=-dH\\), \\(H=x^2y\\)이다. 초기점 \\((1,6)\\)에서 출발한 흐름의 시각 \\(t=1\\)에서 \\(y\\)좌표는? 답은 정수로 입력하라.",
      "\\(\\dot x=-x^2,\\dot y=2xy\\)이므로 \\(x=(1+t)^{-1},y=6(1+t)^2\\). 따라서 24이다."
    ],
    "en": [
      "Let \\(\\omega=dx\\wedge dy\\), \\(\\iota_X\\omega=-dH\\), and \\(H=x^2y\\). Find the \\(y\\)-coordinate at time \\(t=1\\) of the trajectory starting at \\((1,6)\\). Enter an integer.",
      "\\(\\dot x=-x^2,\\dot y=2xy\\), hence \\(x=(1+t)^{-1},y=6(1+t)^2\\). The answer is 24."
    ]
  },
  "sy08.mcduff.ch09.q01": {
    "source": [
      "생성함수 \\(S(q,P)=qP+q^2\\)에 대해 \\(p=S_q,Q=S_P\\)로 정의한다. 사상은? 순서쌍의 순서는 \\((Q,P)\\)이다.",
      "\\(p=P+2q,Q=q\\)를 푼다.",
      "\\((q,p+2q)\\)",
      "\\((q+2p,p)\\)",
      "\\((q,p-2q)\\)",
      "\\((-q,p)\\)"
    ],
    "en": [
      "For \\(S(q,P)=qP+q^2\\), use \\(p=S_q,Q=S_P\\). What is the map? Give the output in the order \\((Q,P)\\).",
      "Solve \\(p=P+2q,Q=q\\).",
      "\\((q,p+2q)\\)",
      "\\((q+2p,p)\\)",
      "\\((q,p-2q)\\)",
      "\\((-q,p)\\)"
    ]
  },
  "sy08.mcduff.ch09.q02": {
    "source": [
      "\\(dS=p\\,dq-P\\,dQ\\)인 제1종 생성함수에서 올바른 식은?",
      "계수를 비교한다.",
      "\\(p=S_q,P=-S_Q\\)",
      "\\(p=-S_q,P=S_Q\\)",
      "\\(p=S_q,P=S_Q\\)",
      "\\(p=-S_q,P=-S_Q\\)"
    ],
    "en": [
      "For a type-I generating function with \\(dS=p\\,dq-P\\,dQ\\), which equations hold?",
      "Compare coefficients.",
      "\\(p=S_q,P=-S_Q\\)",
      "\\(p=-S_q,P=S_Q\\)",
      "\\(p=S_q,P=S_Q\\)",
      "\\(p=-S_q,P=-S_Q\\)"
    ]
  },
  "sy08.mcduff.ch09.q03": {
    "source": [
      "\\(p=S_q,Q=S_P\\)에서 \\(P\\)를 \\(q,p\\)의 매끄러운 함수로 국소적으로 풀기 위한 표준 음함수정리 조건은?",
      "\\(P\\)에 대한 첫 식의 미분은 \\(S_{qP}\\)이다.",
      "\\(S_{qq}\\ne0\\)",
      "\\(S_{PP}\\ne0\\)",
      "\\(S_q=0\\)",
      "\\(S_{qP}\\ne0\\)"
    ],
    "en": [
      "For \\(p=S_q,Q=S_P\\), what is the standard implicit function theorem condition for locally solving for \\(P\\) smoothly in terms of \\(q,p\\)?",
      "The derivative of the first equation with respect to \\(P\\) is \\(S_{qP}\\).",
      "\\(S_{qq}\\ne0\\)",
      "\\(S_{PP}\\ne0\\)",
      "\\(S_q=0\\)",
      "\\(S_{qP}\\ne0\\)"
    ]
  },
  "sy08.mcduff.ch09.q04": {
    "source": [
      "\\(S(q,Q)=2qQ+Q^2\\), \\(p=S_q,P=-S_Q\\)이다. 입력 \\((q,p)=(3,8)\\)에서 \\(P\\)는? 답은 정수로 입력하라.",
      "\\(Q=4\\)이고 \\(P=-2q-2Q=-14\\)이다."
    ],
    "en": [
      "Let \\(S(q,Q)=2qQ+Q^2\\), with \\(p=S_q,P=-S_Q\\). Find \\(P\\) for input \\((q,p)=(3,8)\\). Enter an integer.",
      "\\(Q=4\\) and \\(P=-2q-2Q=-14\\)."
    ]
  },
  "sy08.mcduff.ch09.q05": {
    "source": [
      "생성함수에 상수를 더해도 그 편미분으로 정의되는 관계는 변하지 않는다.",
      "상수의 미분은 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Adding a constant to a generating function does not change the relation defined by its partial derivatives.",
      "The derivative of a constant is zero.",
      "True",
      "False"
    ]
  },
  "sy08.mcduff.ch09.q06": {
    "source": [
      "\\(S(q,P)=q(P^3-P)\\)에서 \\(p=S_q,Q=S_P\\)이다. 입력 \\((q,p)=(1,0)\\) 근방의 관계에 대한 옳은 설명은?",
      "\\(P=-1,0,1\\)에서 혼합 미분 \\(3P^2-1\\)은 모두 0이 아니다. 각각 국소 가지를 주지만 전체 관계는 단일값이 아니다.",
      "해가 없다.",
      "서로 다른 세 국소 가지가 존재한다.",
      "유일한 가지가 존재한다.",
      "모든 해에서 혼합 미분이 0이다."
    ],
    "en": [
      "Let \\(S(q,P)=q(P^3-P)\\) with \\(p=S_q,Q=S_P\\). Which statement about the relation near input \\((q,p)=(1,0)\\) is correct?",
      "At \\(P=-1,0,1\\), the mixed derivative \\(3P^2-1\\) is nonzero. Each gives a local branch, but the full relation is not single-valued.",
      "There is no solution.",
      "There are three distinct local branches.",
      "There is a unique branch.",
      "The mixed derivative vanishes at every solution."
    ]
  },
  "sy08.mcduff.ch09.q07": {
    "source": [
      "원통 \\(T^*S^1\\)에서 \\(q\\in\\mathbb R/\\mathbb Z\\)이고 \\(F(q,p)=(q,p+1)\\)이다. \\(\\lambda=p\\,dq\\)에 대해 옳은 것은?",
      "\\(F^*\\lambda-\\lambda=dq\\)는 닫혀 있지만 영단면에서 주기가 1이므로 완전하지 않다.",
      "\\(F\\)는 심플렉틱이 아니다.",
      "\\(F^*\\lambda-\\lambda=0\\)",
      "\\(F\\)는 심플렉틱이지만 \\(F^*\\lambda-\\lambda\\)의 전역 실수값 원시함수는 없다.",
      "\\(F^*\\lambda-\\lambda\\)는 닫혀 있지 않다."
    ],
    "en": [
      "On \\(T^*S^1\\), let \\(q\\in\\mathbb R/\\mathbb Z\\) and \\(F(q,p)=(q,p+1)\\). Which statement holds for \\(\\lambda=p\\,dq\\)?",
      "\\(F^*\\lambda-\\lambda=dq\\) is closed but not exact, since its period on the zero section is 1.",
      "\\(F\\) is not symplectic.",
      "\\(F^*\\lambda-\\lambda=0\\)",
      "\\(F\\) is symplectic, but \\(F^*\\lambda-\\lambda\\) has no global real-valued primitive.",
      "\\(F^*\\lambda-\\lambda\\) is not closed."
    ]
  },
  "sy08.mcduff.ch09.q08": {
    "source": [
      "\\(S_1(q,R)=2qR+q^2+R^2\\)와 \\(S_2(r,P)=3rP+r^2+P^2\\)가 각각 \\((q,p)\\mapsto(r,R)\\)와 \\((r,R)\\mapsto(Q,P)\\)를 제2종 규약으로 생성한다. 이 순서로 합성한 사상의 제2종 생성함수 \\(S(q,P)\\)에 대해 \\(S_{qP}\\)를 구하라. 답은 정수로 입력하라.",
      "중간 변수에 대한 정류 조건은 \\(r=2q+2R\\), \\(R=3P+2r\\)이다. 따라서 \\(R=-P-\\tfrac43q\\)로 유일하게 정해지고, 합성 생성함수를 \\(q\\)로 편미분하면 중간 변수의 항은 정류 조건으로 사라져 \\(S_q=2R+2q=-2P-\\tfrac23q\\)이다. 그러므로 \\(S_{qP}=-2\\)이다."
    ],
    "en": [
      "Use \\(S_1(q,R)=2qR+q^2+R^2\\) and \\(S_2(r,P)=3rP+r^2+P^2\\) as type-II generating functions for \\((q,p)\\mapsto(r,R)\\) and \\((r,R)\\mapsto(Q,P)\\), respectively. For the type-II generating function \\(S(q,P)\\) of the composition in this order, find \\(S_{qP}\\). Enter an integer.",
      "Stationarity in the intermediate variables gives \\(r=2q+2R\\) and \\(R=3P+2r\\). Thus \\(R=-P-\\tfrac43q\\) uniquely. Differentiating the stationary composite in \\(q\\), the intermediate-variable terms vanish, so \\(S_q=2R+2q=-2P-\\tfrac23q\\). Hence \\(S_{qP}=-2\\)."
    ]
  },
  "sy08.mcduff.ch09.q09": {
    "source": [
      "제1종 생성함수 \\(S(q,Q)=q^2+3qQ+2Q^2\\)에 대해 \\(dS=p\\,dq-P\\,dQ\\)로 정의되는 사상의 역함수를 생각하자. 역함수의 제1종 생성함수 \\(T(Q,q)\\)는 \\(T(0,0)=0\\)으로 정규화한다. \\(T(2,1)\\)을 구하라. 답은 정수로 입력하라.",
      "역함수는 \\((Q,P)\\)를 입력으로 하고 \\((q,p)\\)를 출력으로 하므로 \\(dT=P\\,dQ-p\\,dq=-dS\\)이다. 정규화로 \\(T(Q,q)=-S(q,Q)\\)이므로 \\(T(2,1)=-(1+6+8)=-15\\)이다."
    ],
    "en": [
      "Take the inverse of the map defined by the type-I generating function \\(S(q,Q)=q^2+3qQ+2Q^2\\), with \\(dS=p\\,dq-P\\,dQ\\). Normalize the inverse map’s type-I generating function \\(T(Q,q)\\) by \\(T(0,0)=0\\). Find \\(T(2,1)\\). Enter an integer.",
      "The inverse has input \\((Q,P)\\) and output \\((q,p)\\), so \\(dT=P\\,dQ-p\\,dq=-dS\\). The normalization gives \\(T(Q,q)=-S(q,Q)\\), hence \\(T(2,1)=-(1+6+8)=-15\\)."
    ]
  }
});
