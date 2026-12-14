// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sy01.cannas.ch07.q01": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(\\omega_t=(1+t)dx\\wedge dy\\), \\(0\\le t\\le1\\)이다. \\(\\phi_t^*\\omega_t=\\omega_0\\)을 모든 시각에 만족하는 사상족은?",
      "첫 좌표를 \\(1/(1+t)\\)배 하면 야코비안이 그 값이므로 성립한다.",
      "\\((x,y)\\mapsto((1+t)x,y)\\)",
      "\\((x,y)\\mapsto(x/(1+t),y)\\)",
      "\\((x,y)\\mapsto(x+t,y)\\)",
      "\\((x,y)\\mapsto(x,y+t)\\)"
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(\\omega_t=(1+t)dx\\wedge dy\\), \\(0\\le t\\le1\\). Which family of maps satisfies \\(\\phi_t^*\\omega_t=\\omega_0\\) for every time?",
      "Scaling the first coordinate by \\(1/(1+t)\\) gives the required Jacobian.",
      "\\((x,y)\\mapsto((1+t)x,y)\\)",
      "\\((x,y)\\mapsto(x/(1+t),y)\\)",
      "\\((x,y)\\mapsto(x+t,y)\\)",
      "\\((x,y)\\mapsto(x,y+t)\\)"
    ]
  },
  "sy01.cannas.ch07.q02": {
    "source": [
      "\\(\\omega=dx\\wedge dy\\), \\(\\alpha=3dy-2dx\\)일 때 \\(\\iota_X\\omega=-\\alpha\\)를 만족하는 벡터장은?",
      "\\(X=a\\partial_x+b\\partial_y\\)이면 수축은 \\(a dy-b dx\\)이므로 \\(a=-3,b=-2\\)이다.",
      "\\(3\\partial_x+2\\partial_y\\)",
      "\\(-2\\partial_x-3\\partial_y\\)",
      "\\(-3\\partial_x-2\\partial_y\\)",
      "\\(3\\partial_x-2\\partial_y\\)"
    ],
    "en": [
      "For \\(\\omega=dx\\wedge dy\\) and \\(\\alpha=3dy-2dx\\), which vector field satisfies \\(\\iota_X\\omega=-\\alpha\\)?",
      "For \\(X=a\\partial_x+b\\partial_y\\), contraction gives \\(a dy-b dx\\), so \\(a=-3,b=-2\\).",
      "\\(3\\partial_x+2\\partial_y\\)",
      "\\(-2\\partial_x-3\\partial_y\\)",
      "\\(-3\\partial_x-2\\partial_y\\)",
      "\\(3\\partial_x-2\\partial_y\\)"
    ]
  },
  "sy01.cannas.ch07.q03": {
    "source": [
      "닫힌 지향 곡면에서 양의 면적 형식 \\(\\omega_0,\\omega_1\\)의 적분이 각각 6, 14이다. 선형 경로의 중점 형식의 적분은? 답은 정수로 입력하라.",
      "적분의 선형성으로 \\((6+14)/2=10\\)이다."
    ],
    "en": [
      "On a closed oriented surface, positive area forms \\(\\omega_0,\\omega_1\\) have integrals 6 and 14. What is the integral of the midpoint of their linear path? Enter an integer.",
      "Linearity of integration gives \\((6+14)/2=10\\)."
    ]
  },
  "sy01.cannas.ch07.q04": {
    "source": [
      "경계 없는 콤팩트 다양체에서 매끄러운 시간 의존 벡터장을 \\(0\\le t\\le1\\)에 정의했다. 무엇이 보장되는가?",
      "콤팩트성으로 유한 시간에 해가 무한대로 탈출하지 않아 전체 시간 흐름이 존재한다.",
      "전체 시간 구간의 흐름",
      "벡터장의 유일한 영점",
      "모든 궤도의 주기성",
      "흐름의 항등성"
    ],
    "en": [
      "A smooth time-dependent vector field is defined for \\(0\\le t\\le1\\) on a compact manifold without boundary. What is guaranteed?",
      "Compactness prevents finite-time escape, so the flow exists throughout the interval.",
      "A flow throughout the interval",
      "A unique zero of the vector field",
      "Periodicity of every orbit",
      "The flow is the identity"
    ]
  },
  "sy01.cannas.ch07.q05": {
    "source": [
      "닫힌 다양체에서 항등사상과 아이소토픽인 미분동형사상 \\(\\phi\\)가 \\(\\phi^*\\omega_1=\\omega_0\\)을 만족하면 두 형식의 드람 코호몰로지류는 같다. (두 형식은 닫혀 있다.)",
      "항등사상과 호모토픽인 사상은 코호몰로지에 항등사상을 유도한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a closed manifold, if a diffeomorphism \\(\\phi\\) isotopic to the identity satisfies \\(\\phi^*\\omega_1=\\omega_0\\), then the two forms have equal de Rham classes. (Both forms are closed.)",
      "A map homotopic to the identity induces the identity on cohomology.",
      "True",
      "False"
    ]
  },
  "sy01.cannas.ch07.q06": {
    "source": [
      "\\(\\mathbb R^4\\)에서 \\(\\omega_0=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\), \\(\\omega_1=-\\omega_0\\)이다. 선형 Moser 경로에 대한 정확한 판단은?",
      "두 형식은 정확하고 같은 지향을 유도하지만 \\(\\omega_{1/2}=0\\)이다. 따라서 이 경로는 사용할 수 없다.",
      "코호몰로지류가 다르다",
      "모든 시각에 비퇴화이다",
      "두 끝점의 유도 지향이 반대이다",
      "중점에서 퇴화한다"
    ],
    "en": [
      "On \\(\\mathbb R^4\\), let \\(\\omega_0=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\) and \\(\\omega_1=-\\omega_0\\). Which statement about the linear Moser path is correct?",
      "Both forms are exact and induce the same orientation, but \\(\\omega_{1/2}=0\\). Thus this path cannot be used.",
      "Their cohomology classes differ",
      "It is nondegenerate at every time",
      "The endpoints induce opposite orientations",
      "It degenerates at the midpoint"
    ]
  },
  "sy01.cannas.ch07.q07": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(\\omega_t=(1+2t)dx\\wedge dy\\), \\(\\alpha=2xdy\\)이다. \\(\\iota_{X_t}\\omega_t=-\\alpha\\)로 정한 흐름은 \\(\\phi_0=\\mathrm{id}\\)에서 시작한다. \\(\\phi_1(12,5)\\)의 첫 좌표는? 답은 정수로 입력하라.",
      "\\(d\\alpha=\\dot\\omega_t\\)이고 \\(X_t=-2x/(1+2t)\\partial_x\\)이다. 따라서 \\(x(t)=12/(1+2t)\\)이고 답은 4이다."
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(\\omega_t=(1+2t)dx\\wedge dy\\) and \\(\\alpha=2xdy\\). The flow defined by \\(\\iota_{X_t}\\omega_t=-\\alpha\\) starts at \\(\\phi_0=\\mathrm{id}\\). What is the first coordinate of \\(\\phi_1(12,5)\\)? Enter an integer.",
      "We have \\(d\\alpha=\\dot\\omega_t\\) and \\(X_t=-2x/(1+2t)\\partial_x\\). Thus \\(x(t)=12/(1+2t)\\), giving 4."
    ]
  },
  "sy01.cannas.ch07.q08": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(\\omega_0=dx\\wedge dy\\), \\(\\omega_1=e^{-x^2-y^2}dx\\wedge dy\\)이다. 두 형식을 잇는 선형 경로는 비퇴화이고 코호몰로지류는 같다. 전역 Moser 결론이 실패하는 이유는?",
      "전체 면적은 각각 무한대와 \\(\\pi\\)이다. 전역 미분동형사상의 당김은 전체 면적을 보존하므로 불가능하다.",
      "선형 경로가 퇴화한다",
      "전체 면적이 다르다",
      "두 형식이 닫혀 있지 않다",
      "두 형식의 지향이 반대이다"
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(\\omega_0=dx\\wedge dy\\) and \\(\\omega_1=e^{-x^2-y^2}dx\\wedge dy\\). Their linear path is nondegenerate and their cohomology classes agree. Why does the global Moser conclusion fail?",
      "The total areas are infinite and \\(\\pi\\), respectively. Pullback by a global diffeomorphism preserves total area, so no such map exists.",
      "The linear path degenerates",
      "The total areas differ",
      "The forms are not closed",
      "The forms induce opposite orientations"
    ]
  },
  "sy01.cannas.ch07.q09": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(\\omega_t=dx\\wedge dy\\), \\(\\alpha=d(x^2y)\\)로 두고 \\(\\iota_{X_t}\\omega_t=-\\alpha\\)를 푼다. \\((-2,1)\\)에서 출발한 적분곡선의 최대 양의 존재 시간이 \\(T\\)일 때 \\(1/T\\)를 구하라. 답은 정수로 입력하라.",
      "\\(d\\alpha=0=\\dot\\omega_t\\)이지만 \\(X_t=-x^2\\partial_x+2xy\\partial_y\\)이다. 적분곡선은 \\(x(t)=-2/(1-2t)\\), \\(y(t)=(1-2t)^2\\)이고 \\(t=1/2\\)에서 \\(x(t)\\)가 발산하므로 \\(1/T=2\\)이다."
    ],
    "en": [
      "On \\(\\mathbb R^2\\), take \\(\\omega_t=dx\\wedge dy\\) and \\(\\alpha=d(x^2y)\\), and solve \\(\\iota_{X_t}\\omega_t=-\\alpha\\). If \\(T\\) is the maximal forward existence time for the integral curve starting at \\((-2,1)\\), compute \\(1/T\\). Enter an integer.",
      "Although \\(d\\alpha=0=\\dot\\omega_t\\), we have \\(X_t=-x^2\\partial_x+2xy\\partial_y\\). The solution is \\(x(t)=-2/(1-2t)\\), \\(y(t)=(1-2t)^2\\); since \\(x(t)\\) diverges at \\(t=1/2\\), the answer is \\(1/T=2\\)."
    ]
  },
  "sy01.cannas.ch08.q01": {
    "source": [
      "4차원 심플렉틱 다양체의 임의의 점 근방에서 Darboux 정리가 보장하는 형식은?",
      "Darboux 좌표에서는 표준 심플렉틱 형식이 된다.",
      "\\(dx_1\\wedge dy_1+dx_2\\wedge dy_2\\)",
      "\\(dx_1\\wedge dy_1\\)",
      "\\(0\\)",
      "\\(dx_1\\wedge dx_2\\)"
    ],
    "en": [
      "Which local form is guaranteed by Darboux’s theorem near any point of a four-dimensional symplectic manifold?",
      "In Darboux coordinates the form is the standard symplectic form.",
      "\\(dx_1\\wedge dy_1+dx_2\\wedge dy_2\\)",
      "\\(dx_1\\wedge dy_1\\)",
      "\\(0\\)",
      "\\(dx_1\\wedge dx_2\\)"
    ]
  },
  "sy01.cannas.ch08.q02": {
    "source": [
      "10차원 심플렉틱 다양체의 라그랑주 부분다양체의 차원은? 답은 정수로 입력하라.",
      "라그랑주 부분공간은 전체 차원의 절반이다."
    ],
    "en": [
      "What is the dimension of a Lagrangian submanifold of a ten-dimensional symplectic manifold? Enter an integer.",
      "A Lagrangian subspace has half the ambient dimension."
    ]
  },
  "sy01.cannas.ch08.q03": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(\\omega=e^x dx\\wedge dy\\)이다. \\(\\omega=du\\wedge dv\\)인 국소 좌표는?",
      "\\(d(e^x)=e^x dx\\)이므로 성립한다.",
      "\\((u,v)=(x,y)\\)",
      "\\((u,v)=(e^{-x},y)\\)",
      "\\((u,v)=(e^x,y)\\)",
      "\\((u,v)=(y,e^x)\\)"
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(\\omega=e^x dx\\wedge dy\\). Which local coordinates satisfy \\(\\omega=du\\wedge dv\\)?",
      "This follows from \\(d(e^x)=e^x dx\\).",
      "\\((u,v)=(x,y)\\)",
      "\\((u,v)=(e^{-x},y)\\)",
      "\\((u,v)=(e^x,y)\\)",
      "\\((u,v)=(y,e^x)\\)"
    ]
  },
  "sy01.cannas.ch08.q04": {
    "source": [
      "표준 심플렉틱 평면에서 원점을 고정하는 모든 국소 미분동형사상은 심플렉틱이다.",
      "\\((x,y)\\mapsto(2x,y)\\)는 원점을 고정하지만 면적 형식을 두 배로 만든다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every local diffeomorphism fixing the origin in the standard symplectic plane is symplectic.",
      "The map \\((x,y)\\mapsto(2x,y)\\) fixes the origin but doubles the area form.",
      "True",
      "False"
    ]
  },
  "sy01.cannas.ch08.q05": {
    "source": [
      "콤팩트 라그랑주 부분다양체 \\(L\\)의 Weinstein 근방 정리에서 표준 국소 모델은?",
      "여접다발의 영단면은 라그랑주이며 정리는 그 근방과 원래 근방을 심플렉틱하게 동일시한다.",
      "\\(TL\\)의 임의의 리만 계량",
      "표준 심플렉틱 형식을 갖는 여접다발의 영단면 근방",
      "라그랑주 자체 위의 비퇴화 2-형식",
      "전체 주변 다양체와 유클리드 공간의 전역 동일시"
    ],
    "en": [
      "What is the standard local model in the Weinstein neighborhood theorem for a compact Lagrangian submanifold \\(L\\)?",
      "The zero section of the cotangent bundle is Lagrangian, and the theorem identifies its neighborhood symplectically with the original neighborhood.",
      "An arbitrary Riemannian metric on \\(TL\\)",
      "A neighborhood of the zero section in the cotangent bundle with its canonical symplectic form",
      "A nondegenerate 2-form on the Lagrangian itself",
      "A global identification of the ambient manifold with Euclidean space"
    ]
  },
  "sy01.cannas.ch08.q06": {
    "source": [
      "두 심플렉틱 형식이 콤팩트 매장 부분다양체 \\(N\\)의 모든 점에서 주변 접공간 위의 쌍선형 형식으로 일치한다. 상대 Moser 방법의 결론은?",
      "콤팩트성과 두 형식의 주변 접공간 위 일치로, 선형 경로는 충분히 작은 공통 근방에서 모든 시간에 비퇴화이다. 관상 근방의 수축 호모토피로 차이의 원시형식을 잡으면 \\(N\\)에서 주변 여접벡터로서 영이고, 해당 Moser 흐름은 \\(N\\)을 점별 고정하므로 더 작은 근방에서 시간 \\(1\\)까지 존재한다.",
      "두 형식은 전역적으로 반드시 같다",
      "부분다양체가 반드시 라그랑주이다",
      "전역 흐름이 항상 존재한다",
      "부분다양체를 점별 고정하는 근방 심플렉틱 동일시가 존재한다"
    ],
    "en": [
      "Two symplectic forms agree as bilinear forms on the ambient tangent space at every point of a compact embedded submanifold \\(N\\). What does the relative Moser method imply?",
      "Compactness and agreement on the ambient tangent spaces make the linear path nondegenerate throughout the time interval on a sufficiently small common neighborhood. A tubular-neighborhood contraction gives a primitive of the difference that vanishes as an ambient covector at each point of \\(N\\); the Moser flow therefore fixes \\(N\\) pointwise and exists up to time \\(1\\) on a smaller neighborhood.",
      "The forms must agree globally",
      "The submanifold must be Lagrangian",
      "A global flow always exists",
      "There is a symplectic identification of neighborhoods fixing the submanifold pointwise"
    ]
  },
  "sy01.cannas.ch08.q07": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(\\omega_t=(1+tx^2)dx\\wedge dy\\), \\(\\alpha=x^3dy/3\\)이다. \\(\\iota_{X_t}\\omega_t=-\\alpha\\)의 흐름은 항등사상에서 시작한다. \\(\\phi_1(a,0)=(3,0)\\)이면 정수 \\(a\\)는?",
      "\\(\\dot x=-x^3/[3(1+tx^2)]\\)이므로 \\(x+tx^3/3\\)은 일정하다. 따라서 \\(a=3+27/3=12\\)이다. 실제로 \\(0\\le t\\le1\\)에서 \\(x\\mapsto x+tx^3/3\\)은 실직선의 미분동형사상이므로 이 관계로 정의한 해는 전체 시간 동안 존재한다."
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(\\omega_t=(1+tx^2)dx\\wedge dy\\) and \\(\\alpha=x^3dy/3\\). The flow of \\(\\iota_{X_t}\\omega_t=-\\alpha\\) starts at the identity. If \\(\\phi_1(a,0)=(3,0)\\), what is the integer \\(a\\)?",
      "Since \\(\\dot x=-x^3/[3(1+tx^2)]\\), the quantity \\(x+tx^3/3\\) is constant. Hence \\(a=3+27/3=12\\). Indeed, for \\(0\\le t\\le1\\), the map \\(x\\mapsto x+tx^3/3\\) is a diffeomorphism of the real line, so the solution defined by this relation exists throughout the interval."
    ]
  },
  "sy01.cannas.ch08.q08": {
    "source": [
      "\\(T^*S^1\\)에서 \\(\\omega=dq\\wedge dp\\)이다. 영단면의 그래프 변형 \\(p=c\\)에 대해 \\(c\\ne0\\)일 때 옳은 것은? 여기서 \\(q\\)는 주기 \\(2\\pi\\)인 각좌표이다.",
      "그래프는 닫힌 1-형식 \\(c\\,dq\\)의 그래프이므로 라그랑주이다. 그러나 주기 적분 \\(2\\pi c\\)가 영이 아니므로 정확하지 않다.",
      "라그랑주이지만 정확한 1-형식의 그래프는 아니다",
      "라그랑주가 아니다",
      "정확한 1-형식의 그래프이다",
      "심플렉틱 부분다양체이다"
    ],
    "en": [
      "On \\(T^*S^1\\), let \\(\\omega=dq\\wedge dp\\). Which statement holds for the graph deformation \\(p=c\\) of the zero section when \\(c\\ne0\\), with angular coordinate \\(q\\) of period \\(2\\pi\\)?",
      "The graph of the closed 1-form \\(c\\,dq\\) is Lagrangian, but its period \\(2\\pi c\\) is nonzero, so the form is not exact.",
      "It is Lagrangian but is not the graph of an exact 1-form",
      "It is not Lagrangian",
      "It is the graph of an exact 1-form",
      "It is a symplectic submanifold"
    ]
  },
  "sy01.cannas.ch08.q09": {
    "source": [
      "\\(\\mathbb R^4\\)에서 \\(\\omega=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\)이다. 좌표변환 \\(u_1=x_1, u_2=x_2, v_1=y_1+4x_2, v_2=y_2+kx_1\\)이 표준 심플렉틱 형식을 보존하게 하는 정수 \\(k\\)는?",
      "새 표준 형식의 당김은 \\(\\omega+(4-k)dx_1\\wedge dx_2\\)이므로 \\(k=4\\)이다."
    ],
    "en": [
      "On \\(\\mathbb R^4\\), let \\(\\omega=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\). What integer \\(k\\) makes the coordinate change \\(u_1=x_1, u_2=x_2, v_1=y_1+4x_2, v_2=y_2+kx_1\\) preserve the standard symplectic form?",
      "The pullback of the new standard form is \\(\\omega+(4-k)dx_1\\wedge dx_2\\), so \\(k=4\\)."
    ]
  }
});
