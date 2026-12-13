// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt02.lee.ch07.q01": {
    "source": [
      "양의 실수의 곱셈군에서 \\(L_2\\)의 \\(x=3\\)에서의 미분은?",
      "좌측 평행이동은 \\(x\\mapsto2x\\)이므로 미분은 \\(v\\mapsto2v\\)이다.",
      "\\(v\\mapsto3v\\)",
      "\\(v\\mapsto2v\\)",
      "\\(v\\mapsto v/2\\)",
      "\\(v\\mapsto v\\)"
    ],
    "en": [
      "In the multiplicative group of positive real numbers, what is the differential of \\(L_2\\) at \\(x=3\\)?",
      "Left translation is \\(x\\mapsto2x\\), so its differential is \\(v\\mapsto2v\\).",
      "\\(v\\mapsto3v\\)",
      "\\(v\\mapsto2v\\)",
      "\\(v\\mapsto v/2\\)",
      "\\(v\\mapsto v\\)"
    ]
  },
  "dt02.lee.ch07.q02": {
    "source": [
      "실수 Lie 군 \\(GL(3,\\mathbb R)\\)에서 대칭행렬로 이루어진 항등원 접공간의 부분공간 차원은? 답은 정수로 입력하라.",
      "대각 성분 3개와 독립적인 비대각 성분 3개가 있다."
    ],
    "en": [
      "What is the dimension of the subspace of symmetric matrices in the tangent space at the identity of the real Lie group \\(GL(3,\\mathbb R)\\)? Enter an integer.",
      "There are three diagonal and three independent off-diagonal entries."
    ]
  },
  "dt02.lee.ch07.q03": {
    "source": [
      "덧셈군 \\(\\mathbb R^2\\)의 좌불변 벡터장은?",
      "평행이동의 미분은 항등사상이므로 좌불변 벡터장의 성분은 상수이다.",
      "\\(x\\partial_x\\)",
      "\\(y\\partial_x+\\partial_y\\)",
      "\\(2\\partial_x-\\partial_y\\)",
      "\\(x\\partial_y-y\\partial_x\\)"
    ],
    "en": [
      "Which vector field on the additive group \\(\\mathbb R^2\\) is left-invariant?",
      "The differential of translation is the identity, so the components must be constant.",
      "\\(x\\partial_x\\)",
      "\\(y\\partial_x+\\partial_y\\)",
      "\\(2\\partial_x-\\partial_y\\)",
      "\\(x\\partial_y-y\\partial_x\\)"
    ]
  },
  "dt02.lee.ch07.q04": {
    "source": [
      "\\(GL(3,\\mathbb R)\\)에서 역원 사상의 항등원에서의 미분은?",
      "\\(g(t)g(t)^{-1}=I\\)를 미분하면 두 접벡터의 합이 영이다.",
      "\\(A\\mapsto -A\\)",
      "\\(A\\mapsto A\\)",
      "\\(A\\mapsto A^T\\)",
      "\\(A\\mapsto 0\\)"
    ],
    "en": [
      "What is the differential of inversion at the identity of \\(GL(3,\\mathbb R)\\)?",
      "Differentiating \\(g(t)g(t)^{-1}=I\\) gives zero for the sum of the two tangent vectors.",
      "\\(A\\mapsto -A\\)",
      "\\(A\\mapsto A\\)",
      "\\(A\\mapsto A^T\\)",
      "\\(A\\mapsto 0\\)"
    ]
  },
  "dt02.lee.ch07.q05": {
    "source": [
      "모든 연결 Lie 군은 가환군이다.",
      "\\(SO(3)\\)은 연결이지만 서로 다른 축의 회전은 일반적으로 교환하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every connected Lie group is abelian.",
      "\\(SO(3)\\) is connected, but rotations about distinct axes do not generally commute.",
      "True",
      "False"
    ]
  },
  "dt02.lee.ch07.q06": {
    "source": [
      "군 \\(G=\\{(a,b):a>0\\}\\)의 곱이 \\((a,b)(c,d)=(ac,b+ad)\\)이다. 항등원 \\((1,0)\\)에서 \\(\\partial_a+2\\partial_b\\)인 우불변 벡터장은?",
      "우측 평행이동은 \\((c,d)\\mapsto(ca,d+cb)\\)이다. 항등원에서 \\((1,2)\\)를 미분으로 보내면 \\((a,b+2)\\)이다.",
      "\\(a\\partial_a+(b+2)\\partial_b\\)",
      "\\(a\\partial_a+2a\\partial_b\\)",
      "\\(a\\partial_a+b\\partial_b\\)",
      "\\(\\partial_a+2\\partial_b\\)"
    ],
    "en": [
      "Let \\(G=\\{(a,b):a>0\\}\\) have multiplication \\((a,b)(c,d)=(ac,b+ad)\\). Which right-invariant field equals \\(\\partial_a+2\\partial_b\\) at the identity \\((1,0)\\)?",
      "Right translation sends \\((c,d)\\) to \\((ca,d+cb)\\). Its derivative at the identity sends \\((1,2)\\) to \\((a,b+2)\\).",
      "\\(a\\partial_a+(b+2)\\partial_b\\)",
      "\\(a\\partial_a+2a\\partial_b\\)",
      "\\(a\\partial_a+b\\partial_b\\)",
      "\\(\\partial_a+2\\partial_b\\)"
    ]
  },
  "dt02.lee.ch07.q07": {
    "source": [
      "\\(SL(4,\\mathbb R)\\)의 항등원 접공간에서 \\(D=\\operatorname{diag}(2,2,3,3)\\)와 가환하는 행렬들로 이루어진 부분공간의 차원은? 답은 정수로 입력하라.",
      "\\(D\\)와 가환하려면 서로 다른 고윳값에 대응하는 두 블록 사이의 성분이 모두 0이어야 한다. 남은 두 \\(2\\times2\\) 블록의 자유도는 8이고, 행렬식의 항등원 미분이 주는 독립적인 대각합 제약 하나를 빼면 7이다."
    ],
    "en": [
      "In the tangent space at the identity of \\(SL(4,\\mathbb R)\\), what is the dimension of the subspace of matrices commuting with \\(D=\\operatorname{diag}(2,2,3,3)\\)? Enter an integer.",
      "Commutation with \\(D\\) forces the entries between distinct eigenspaces to be zero. The two \\(2\\times2\\) blocks have eight free entries; the differential of the determinant imposes one independent trace condition, leaving seven."
    ]
  },
  "dt02.lee.ch07.q08": {
    "source": [
      "원군 \\(S^1\\)에서 \\(\\mathbb R\\)의 덧셈군으로 가는 매끄러운 군 준동형의 가능한 상은?",
      "상은 콤팩트 부분군이다. 영이 아닌 원소가 있으면 그 정수배가 무한히 커지므로 불가능하다.",
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb Q\\)"
    ],
    "en": [
      "What can be the image of a smooth group homomorphism from \\(S^1\\) to the additive group \\(\\mathbb R\\)?",
      "The image is a compact subgroup. A nonzero element would have unbounded integer multiples, which is impossible.",
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "dt02.lee.ch07.q09": {
    "source": [
      "\\(G=GL(2,\\mathbb R)\\)에서 준동형 \\(F(g)=g\\otimes g\\)를 생각하자. 항등원에서 \\(dF_I\\)의 계수(rank)는? 답은 정수로 입력하라.",
      "미분은 \\(A\\otimes I+I\\otimes A\\)이다. 두 번째 인자에 대한 부분 대각합을 취하면 \\(2A+\\operatorname{tr}(A)I\\)이다. 이것이 영이면 대각합을 취해 \\(4\\operatorname{tr}(A)=0\\), 따라서 \\(A=0\\)이다. 정의역 차원이 4이므로 계수는 4이다."
    ],
    "en": [
      "Consider the homomorphism \\(F(g)=g\\otimes g\\) on \\(G=GL(2,\\mathbb R)\\). What is the rank of \\(dF_I\\)? Enter an integer.",
      "The differential is \\(A\\otimes I+I\\otimes A\\). Taking the partial trace over the second factor gives \\(2A+\\operatorname{tr}(A)I\\). If this vanishes, taking its trace yields \\(4\\operatorname{tr}(A)=0\\), hence \\(A=0\\). The domain has dimension four, so the rank is four."
    ]
  },
  "dt02.lee.ch09.q01": {
    "source": [
      "\\(\\mathbb R\\)에서 벡터장 \\(X=3\\partial_x\\)의 흐름은?",
      "미분방정식 \\(x'=3\\)을 초기조건과 함께 풀면 된다.",
      "\\(\\Phi_t(x)=x+3t\\)",
      "\\(\\Phi_t(x)=3tx\\)",
      "\\(\\Phi_t(x)=e^{3t}x\\)",
      "\\(\\Phi_t(x)=x+t^3\\)"
    ],
    "en": [
      "What is the flow of \\(X=3\\partial_x\\) on \\(\\mathbb R\\)?",
      "Solve \\(x'=3\\) with the initial condition.",
      "\\(\\Phi_t(x)=x+3t\\)",
      "\\(\\Phi_t(x)=3tx\\)",
      "\\(\\Phi_t(x)=e^{3t}x\\)",
      "\\(\\Phi_t(x)=x+t^3\\)"
    ]
  },
  "dt02.lee.ch09.q02": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(X=x\\partial_x\\)의 흐름이 모든 시간에 고정하는 점들의 집합은 몇 차원인가? 답은 정수로 입력하라.",
      "고정점은 벡터장의 영점인 평면 \\(x=0\\)이다."
    ],
    "en": [
      "What is the dimension of the set of points fixed at all times by the flow of \\(X=x\\partial_x\\) on \\(\\mathbb R^3\\)? Enter an integer.",
      "The fixed points are the zeros of the field, namely the plane \\(x=0\\)."
    ]
  },
  "dt02.lee.ch09.q03": {
    "source": [
      "\\(\\mathbb R\\) 위 벡터장 \\(X=x^2\\partial_x\\)의 시간 0에서 \\(x=1\\)을 지나는 최대 적분곡선의 시간 구간은?",
      "해는 \\(x(t)=1/(1-t)\\)이며 \\(t=1\\)에서 발산한다.",
      "\\((-1,1)\\)",
      "\\(\\mathbb R\\)",
      "\\((-\\infty,1)\\)",
      "\\((0,1)\\)"
    ],
    "en": [
      "For \\(X=x^2\\partial_x\\) on \\(\\mathbb R\\), what is the maximal time interval of the integral curve through \\(x=1\\) at time zero?",
      "The solution is \\(x(t)=1/(1-t)\\) and diverges at \\(t=1\\).",
      "\\((-1,1)\\)",
      "\\(\\mathbb R\\)",
      "\\((-\\infty,1)\\)",
      "\\((0,1)\\)"
    ]
  },
  "dt02.lee.ch09.q04": {
    "source": [
      "경계 없는 다양체 위의 콤팩트 지지 매끄러운 벡터장은 완비이다.",
      "지지집합 밖에서는 곡선이 정지하고, 유한 시간에 콤팩트 집합을 벗어나 발산할 수 없으므로 연장 정리가 적용된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every compactly supported smooth vector field on a manifold without boundary is complete.",
      "Outside the support, curves are stationary. Finite-time escape from every compact set is impossible, so the extension theorem applies.",
      "True",
      "False"
    ]
  },
  "dt02.lee.ch09.q05": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(X=-y\\partial_x+x\\partial_y\\)의 원점 아닌 점을 지나는 적분곡선은?",
      "반지름은 일정하고 각속도는 1이다.",
      "직선",
      "반시계 방향 원",
      "시계 방향 원",
      "로그 나선"
    ],
    "en": [
      "What is an integral curve of \\(X=-y\\partial_x+x\\partial_y\\) through a nonzero point in \\(\\mathbb R^2\\)?",
      "The radius is constant and the angular velocity is one.",
      "A straight line",
      "A counterclockwise circle",
      "A clockwise circle",
      "A logarithmic spiral"
    ]
  },
  "dt02.lee.ch09.q06": {
    "source": [
      "\\(M=\\mathbb R^2\\setminus\\{0\\}\\)에서 다음 중 완비인 벡터장은?",
      "상수 벡터장은 적절한 초기점에서 제거된 원점에 도달한다. 세 번째는 양의 x축에서 유한 시간에 발산한다. 마지막은 전 시간에 정의되는 양의 배율의 확대·축소이다.",
      "\\(\\partial_x\\)",
      "\\(\\partial_y\\)",
      "\\(x^2\\partial_x\\)",
      "\\(x\\partial_x+y\\partial_y\\)"
    ],
    "en": [
      "Which of the following vector fields on \\(M=\\mathbb R^2\\setminus\\{0\\}\\) is complete?",
      "The constant fields reach the deleted origin from suitable initial points. The third field blows up in finite time on the positive x-axis. The last field generates scaling by a positive factor for all times.",
      "\\(\\partial_x\\)",
      "\\(\\partial_y\\)",
      "\\(x^2\\partial_x\\)",
      "\\(x\\partial_x+y\\partial_y\\)"
    ]
  },
  "dt02.lee.ch09.q07": {
    "source": [
      "열린 구간 \\(M=(-2,1)\\)에서 벡터장 \\(X=(1+x^2)^{-1}\\partial_x\\)를 생각하자. 시간 0에서 \\(x=-1\\)을 지나는 최대 적분곡선의 시간 구간의 길이는? 답은 정수로 입력하라.",
      "\\(H(x)=x+x^3/3\\)을 흐름을 따라 미분하면 1이다. 따라서 시간 구간의 끝은 \\(H(-2)-H(-1)\\), \\(H(1)-H(-1)\\)이고, 양쪽에서 제외된 경계점에 도달하므로 더 연장할 수 없다. 구간 길이는 \\(H(1)-H(-2)=6\\)이다."
    ],
    "en": [
      "Consider \\(X=(1+x^2)^{-1}\\partial_x\\) on the open interval \\(M=(-2,1)\\). What is the length of the maximal time interval of the integral curve through \\(x=-1\\) at time zero? Enter an integer.",
      "Along the flow, the derivative of \\(H(x)=x+x^3/3\\) is one. The time endpoints are \\(H(-2)-H(-1)\\) and \\(H(1)-H(-1)\\). The curve limits to the excluded boundary at each endpoint, so no extension is possible. The length is \\(H(1)-H(-2)=6\\)."
    ]
  },
  "dt02.lee.ch09.q08": {
    "source": [
      "\\(GL(2,\\mathbb R)\\)에서 \\(X(g)=gA\\)이고 \\(A^2=0,\\ A\\ne0\\)이다. 전역 흐름은?",
      "\\(e^{tA}=I+tA\\)이고 역행렬은 \\(I-tA\\)이다. 따라서 \\(g(I+tA)\\)는 모든 시간에 군 안에 있으며 미분방정식을 만족한다.",
      "\\(g(I+tA)\\)",
      "\\((I+tA)g\\)",
      "\\(g+tA\\)",
      "\\(g(I+t^2A)\\)"
    ],
    "en": [
      "On \\(GL(2,\\mathbb R)\\) let \\(X(g)=gA\\) with \\(A^2=0,\\ A\\ne0\\). What is its global flow?",
      "Since \\(e^{tA}=I+tA\\) with inverse \\(I-tA\\), the curve \\(g(I+tA)\\) stays in the group for all times and solves the differential equation.",
      "\\(g(I+tA)\\)",
      "\\((I+tA)g\\)",
      "\\(g+tA\\)",
      "\\(g(I+t^2A)\\)"
    ]
  },
  "dt02.lee.ch09.q09": {
    "source": [
      "격자 \\(\\Lambda=\\mathbb Z(2,1,0)+\\mathbb Z(0,3,1)+\\mathbb Z(1,0,2)\\)를 갖는 토러스 \\(\\mathbb R^3/\\Lambda\\)에서 상수 벡터 \\((1,1,1)\\)이 유도하는 흐름의 최소 양의 주기는? 답은 정수로 입력하라.",
      "시간 \\(t\\)가 주기일 조건은 \\(t(1,1,1)\\in\\Lambda\\)이다. 격자 생성벡터에 대한 이 벡터의 좌표는 \\((4t/13,3t/13,5t/13)\\)이다. 처음 두 좌표의 차이로 \\(t/13\\)이 정수여야 하며, \\(t=13\\)이면 세 좌표가 모두 정수이다."
    ],
    "en": [
      "Let \\(\\Lambda=\\mathbb Z(2,1,0)+\\mathbb Z(0,3,1)+\\mathbb Z(1,0,2)\\). What is the least positive period of the flow induced by \\((1,1,1)\\) on \\(\\mathbb R^3/\\Lambda\\)? Enter an integer.",
      "Time \\(t\\) is a period precisely when \\(t(1,1,1)\\in\\Lambda\\). Its coordinates in the lattice basis are \\((4t/13,3t/13,5t/13)\\). Subtracting the first two shows that \\(t/13\\) must be an integer, and \\(t=13\\) makes all three coordinates integral."
    ]
  }
});
