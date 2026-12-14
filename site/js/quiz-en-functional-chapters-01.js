// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa01.brezis.ch08.q01": {
    "source": [
      "구간 \\((0,2)\\)에서 \\(u(x)=|x-1|\\)의 약도함수는?",
      "연속인 조각별 선형 함수이므로 약도함수는 거의 모든 점에서 고전적 기울기와 같다.",
      "\\(1\\)",
      "\\(\\operatorname{sgn}(x-1)\\)",
      "\\(-1\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the weak derivative of \\(u(x)=|x-1|\\) on \\((0,2)\\)?",
      "The continuous piecewise linear function has weak derivative equal to its classical slope almost everywhere.",
      "\\(1\\)",
      "\\(\\operatorname{sgn}(x-1)\\)",
      "\\(-1\\)",
      "\\(0\\)"
    ]
  },
  "fa01.brezis.ch08.q02": {
    "source": [
      "\\(H^1(0,1)\\)에서 어느 함수가 \\(H_0^1(0,1)\\)에 속하는가?",
      "양 끝점의 경계 자취이 모두 영이어야 한다.",
      "\\(x\\)",
      "\\(1-x\\)",
      "\\(x(1-x)\\)",
      "\\(1\\)"
    ],
    "en": [
      "Which function in \\(H^1(0,1)\\) belongs to \\(H_0^1(0,1)\\)?",
      "Both endpoint traces must vanish.",
      "\\(x\\)",
      "\\(1-x\\)",
      "\\(x(1-x)\\)",
      "\\(1\\)"
    ]
  },
  "fa01.brezis.ch08.q03": {
    "source": [
      "구간 \\((0,1)\\)의 함수 \\(u(x)=3x^2\\)에 대해 \\(\\int_0^1|u'|^2\\,dx\\)를 구하라. 답은 정수로 입력하라.",
      "\\(36\\int_0^1x^2\\,dx=12\\)."
    ],
    "en": [
      "For \\(u(x)=3x^2\\) on \\((0,1)\\), compute \\(\\int_0^1|u'|^2\\,dx\\). Enter an integer.",
      "\\(36\\int_0^1x^2\\,dx=12\\)."
    ]
  },
  "fa01.brezis.ch08.q04": {
    "source": [
      "\\(H^1(0,1)\\)에서 \\(a(u,v)=\\int_0^1u' v'\\,dx\\)가 강제적이지 않음을 보이는 함수는?",
      "영이 아닌 상수 함수의 에너지는 영이다.",
      "\\(u=1\\)",
      "\\(u=x\\)",
      "\\(u=x^2\\)",
      "\\(u=\\sin(\\pi x)\\)"
    ],
    "en": [
      "Which function demonstrates that \\(a(u,v)=\\int_0^1u' v'\\,dx\\) is not coercive on \\(H^1(0,1)\\)?",
      "A nonzero constant has zero energy.",
      "\\(u=1\\)",
      "\\(u=x\\)",
      "\\(u=x^2\\)",
      "\\(u=\\sin(\\pi x)\\)"
    ]
  },
  "fa01.brezis.ch08.q05": {
    "source": [
      "\\(f\\in L^2(0,1)\\), \\(V=\\{v\\in H^1(0,1):v(0)=0\\}\\)라 하자. \\(u\\in V\\)가 모든 \\(v\\in V\\)에 대해 \\(\\int_0^1u'v'\\,dx=\\int_0^1fv\\,dx\\)를 만족하면 반드시 \\(u'(1)=0\\)이고 \\(u'(0)=\\int_0^1 f\\,dx\\)이다.",
      "콤팩트 지지 시험 함수로부터 \\(u''=-f\\)가 분포 의미에서 성립하므로 \\(u'\\in H^1(0,1)\\)이고 양 끝 자취가 존재한다. 부분적분과 \\(v(1)\\)의 자유로부터 \\(u'(1)=0\\)이고, \\(u''=-f\\)를 적분하면 \\(u'(0)=\\int_0^1 f\\,dx\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(f\\in L^2(0,1)\\) and \\(V=\\{v\\in H^1(0,1):v(0)=0\\}\\). If \\(u\\in V\\) satisfies \\(\\int_0^1u'v'\\,dx=\\int_0^1fv\\,dx\\) for every \\(v\\in V\\), then \\(u'(1)=0\\) and \\(u'(0)=\\int_0^1 f\\,dx\\).",
      "Compactly supported tests give \\(u''=-f\\) distributionally, hence \\(u'\\in H^1(0,1)\\) has both endpoint traces. Integration by parts with arbitrary \\(v(1)\\) gives \\(u'(1)=0\\); integrating \\(u''=-f\\) then gives \\(u'(0)=\\int_0^1 f\\,dx\\).",
      "True",
      "False"
    ]
  },
  "fa01.brezis.ch08.q06": {
    "source": [
      "\\(f\\in L^2(0,1)\\)의 적분이 3이라고 하자. \\(-u''=f\\), \\(u(0)=0,\\ u'(1)+u(1)=2\\)의 약한 정식화는 \\(V=\\{v\\in H^1(0,1):v(0)=0\\}\\)를 사용한다. 다음 중 어느 진술이 옳은가?",
      "부분적분으로 좌변은 \\(\\int_0^1u'v'\\,dx+u(1)v(1)\\), 우변은 \\(\\int_0^1fv\\,dx+2v(1)\\)이다. Poincaré 부등식과 자취 추정으로 Lax–Milgram을 적용한다. 분포 방정식으로 \\(u'\\in H^1\\)이고, 적분하면 \\(u'(0)=u'(1)+3=5-u(1)\\)이다.",
      "좌변에는 \\(u(1)v(1)\\)이 필요 없고 \\(u'(0)=5\\)이다.",
      "우변의 경계항은 \\(-2v(1)\\)이고 \\(u'(0)=1-u(1)\\)이다.",
      "\\(\\int_0^1 f\\,dx\\ne0\\)이므로 약해가 존재하지 않는다.",
      "유일한 약해가 존재하고 \\(u'(0)+u(1)=5\\)이다."
    ],
    "en": [
      "Suppose \\(f\\in L^2(0,1)\\) has integral 3. The weak formulation of \\(-u''=f\\), \\(u(0)=0,\\ u'(1)+u(1)=2\\) uses \\(V=\\{v\\in H^1(0,1):v(0)=0\\}\\). Which statement is correct?",
      "Integration by parts gives the left side \\(\\int_0^1u'v'\\,dx+u(1)v(1)\\) and the right side \\(\\int_0^1fv\\,dx+2v(1)\\). Poincaré and the trace estimate give Lax–Milgram. The distributional equation gives \\(u'\\in H^1\\), and integrating it yields \\(u'(0)=u'(1)+3=5-u(1)\\).",
      "The left side needs no \\(u(1)v(1)\\) term and \\(u'(0)=5\\).",
      "The boundary term on the right side is \\(-2v(1)\\) and \\(u'(0)=1-u(1)\\).",
      "No weak solution exists because \\(\\int_0^1 f\\,dx\\ne0\\).",
      "A unique weak solution exists and \\(u'(0)+u(1)=5\\)."
    ]
  },
  "fa01.brezis.ch08.q07": {
    "source": [
      "구간 \\((0,1)\\)에서 \\(-u''=24x\\), \\(u(0)=u(1)=0\\)의 유일한 약해에 대해 \\(2u(1/2)\\)를 구하라. 답은 정수로 입력하라.",
      "적분과 경계조건으로 \\(u=4x-4x^3\\)를 얻는다. 이 고전해는 약해이며 Poincaré 부등식으로 유일하다."
    ],
    "en": [
      "For the unique weak solution of \\(-u''=24x\\) on \\((0,1)\\), \\(u(0)=u(1)=0\\), compute \\(2u(1/2)\\). Enter an integer.",
      "Integration and the boundary conditions give \\(u=4x-4x^3\\). This classical solution is weak, and Poincaré inequality gives uniqueness."
    ]
  },
  "fa01.brezis.ch08.q08": {
    "source": [
      "\\(f\\in L^2(0,1)\\)에 대한 순수 Neumann 문제 \\(-u''=f, u'(0)=u'(1)=0\\)의 해 존재 및 유일성 조건은?",
      "상수 시험 함수로 평균 영 조건을 얻고, 평균 영 부분공간에서 Poincaré 부등식과 Lax–Milgram 정리를 적용한다.",
      "항상 유일하다",
      "\\(\\int_0^1 f=0\\)일 때 존재하며 상수 차이까지 유일하다",
      "항상 존재하지만 유일하지 않다",
      "평균이 영이어도 존재하지 않는다"
    ],
    "en": [
      "For \\(f\\in L^2(0,1)\\), what are the existence and uniqueness conditions for the pure Neumann problem \\(-u''=f, u'(0)=u'(1)=0\\)?",
      "Testing with constants gives the zero-mean condition; Poincaré inequality and Lax–Milgram apply on the zero-mean subspace.",
      "Always unique",
      "Exists when \\(\\int_0^1 f=0\\), and is unique up to constants",
      "Always exists but is not unique",
      "Does not exist even when the mean is zero"
    ]
  },
  "fa01.brezis.ch08.q09": {
    "source": [
      "\\(V_h=\\operatorname{span}\\{x(1-x)\\}\\)에서 \\(\\int_0^1u_h'v'\\,dx=\\int_0^1 10x^2v\\,dx\\)를 모든 \\(v\\in V_h\\)에 대해 만족시키는 \\(u_h=cx(1-x)\\)의 \\(2c\\)를 구하라. 답은 정수로 입력하라.",
      "기저 함수로 시험하면 \\(c/3=10(1/4-1/5)=1/2\\). 이는 Galerkin 근사이며 전체 시험 공간의 약해라고 단정할 수 없다."
    ],
    "en": [
      "In \\(V_h=\\operatorname{span}\\{x(1-x)\\}\\), let \\(u_h=cx(1-x)\\) satisfy \\(\\int_0^1u_h'v'\\,dx=\\int_0^1 10x^2v\\,dx\\) for all \\(v\\in V_h\\). Find \\(2c\\). Enter an integer.",
      "Testing with the basis function gives \\(c/3=10(1/4-1/5)=1/2\\). This is a Galerkin approximation, not necessarily the weak solution on the full test space."
    ]
  },
  "fa01.brezis.ch09.q01": {
    "source": [
      "\\(\\Omega=(0,1)^2\\)에서 \\(u(x,y)=xy^2\\)의 약기울기는?",
      "매끄러운 함수의 약편도함수는 고전적 편도함수와 같다.",
      "\\((2xy,y^2)\\)",
      "\\((y,2x)\\)",
      "\\((y^2,2xy)\\)",
      "\\((xy,xy)\\)"
    ],
    "en": [
      "What is the weak gradient of \\(u(x,y)=xy^2\\) on \\(\\Omega=(0,1)^2\\)?",
      "Weak partial derivatives of smooth functions agree with classical partial derivatives.",
      "\\((2xy,y^2)\\)",
      "\\((y,2x)\\)",
      "\\((y^2,2xy)\\)",
      "\\((xy,xy)\\)"
    ]
  },
  "fa01.brezis.ch09.q02": {
    "source": [
      "단위 정사각형에서 \\(u=x(1-x)\\)가 \\(H_0^1\\)에 속하지 않는 이유는?",
      "수평 변에서 경계 자취이 거의 모든 점에서 영이 아니다.",
      "기울기가 적분 불가능하다",
      "수평 변의 경계 자취이 영이 아니다",
      "수직 변의 경계 자취이 영이 아니다",
      "함수가 연속이 아니다"
    ],
    "en": [
      "Why does \\(u=x(1-x)\\) not belong to \\(H_0^1\\) on the unit square?",
      "The trace is nonzero almost everywhere on the horizontal edges.",
      "Its gradient is not integrable",
      "Its trace on the horizontal edges is nonzero",
      "Its trace on the vertical edges is nonzero",
      "It is discontinuous"
    ]
  },
  "fa01.brezis.ch09.q03": {
    "source": [
      "\\(\\Omega=(0,2)^2\\), \\(u=x+2y\\)일 때 \\(\\int_\\Omega |\\nabla u|^2\\)를 구하라. 답은 정수로 입력하라.",
      "기울기의 제곱 노름은 5이고 면적은 4이다."
    ],
    "en": [
      "For \\(\\Omega=(0,2)^2\\) and \\(u=x+2y\\), compute \\(\\int_\\Omega |\\nabla u|^2\\). Enter an integer.",
      "The squared gradient norm is 5 and the area is 4."
    ]
  },
  "fa01.brezis.ch09.q04": {
    "source": [
      "유계 Lipschitz 영역 \\(\\Omega\\)에서 \\(H_0^1(\\Omega)\\) 위 Dirichlet 에너지의 강제성을 직접 보장하는 부등식은?",
      "Poincaré 부등식은 함수의 \\(L^2\\) 노름을 기울기의 노름으로 제어한다.",
      "Poincaré 부등식",
      "Young 부등식",
      "삼각 부등식",
      "Jensen 부등식"
    ],
    "en": [
      "On a bounded Lipschitz domain \\(\\Omega\\), which inequality directly ensures coercivity of the Dirichlet energy on \\(H_0^1(\\Omega)\\)?",
      "Poincaré inequality controls the function’s \\(L^2\\) norm by its gradient norm.",
      "Poincaré inequality",
      "Young inequality",
      "Triangle inequality",
      "Jensen inequality"
    ]
  },
  "fa01.brezis.ch09.q05": {
    "source": [
      "삼차원 단위 공에서 \\(u_\\alpha(x)=|x|^{-\\alpha}\\), \\(\\alpha>0\\)라 하자. \\(u_\\alpha\\in H^1\\)이면 \\(u_\\alpha\\)는 반드시 \\(L^8\\)에도 속한다.",
      "구면좌표에서 기울기의 제곱 적분에는 \\(\\int_0^1r^{-2\\alpha}\\,dr\\)가 들어가므로 \\(H^1\\) 조건은 \\(\\alpha<1/2\\)이다. 이 범위에서는 반지름 \\(\\varepsilon\\)인 안쪽 구면의 부분적분 경계항이 \\(O(\\varepsilon^{2-\\alpha})\\)이므로 고전적 기울기가 약기울기다. \\(L^8\\) 조건은 \\(\\int_0^1r^{2-8\\alpha}\\,dr<\\infty\\), 즉 \\(\\alpha<3/8\\)이므로 \\(\\alpha=2/5\\)가 반례다.",
      "참",
      "거짓"
    ],
    "en": [
      "On the three-dimensional unit ball let \\(u_\\alpha(x)=|x|^{-\\alpha}\\) with \\(\\alpha>0\\). If \\(u_\\alpha\\in H^1\\), then \\(u_\\alpha\\) must belong to \\(L^8\\).",
      "In spherical coordinates the gradient energy involves \\(\\int_0^1r^{-2\\alpha}\\,dr\\), so the \\(H^1\\) condition is \\(\\alpha<1/2\\). In that range the integration-by-parts term on an inner sphere of radius \\(\\varepsilon\\) is \\(O(\\varepsilon^{2-\\alpha})\\), so the classical gradient is the weak gradient. The \\(L^8\\) condition is \\(\\int_0^1r^{2-8\\alpha}\\,dr<\\infty\\), or \\(\\alpha<3/8\\), and \\(\\alpha=2/5\\) is a counterexample.",
      "True",
      "False"
    ]
  },
  "fa01.brezis.ch09.q06": {
    "source": [
      "유계 Lipschitz 영역 \\(\\Omega\\subset\\mathbb R^2\\)에서 \\(a(u,v)=\\int_\\Omega (A\\nabla u)\\cdot\\nabla v\\), \\(A=\\begin{pmatrix}2&3\\\\-3&1\\end{pmatrix}\\)이다. \\(H_0^1\\)에서 어떤 결론이 옳은가?",
      "반대칭 부분은 이차형식에서 사라져 \\(a(u,u)\\ge\\|\\nabla u\\|_2^2\\)이다. 연속성과 강제성으로 Lax–Milgram을 적용한다.",
      "비대칭이므로 강제성이 없다",
      "모든 우변에 해가 없다",
      "상수 함수만 해가 된다",
      "모든 연속 선형 우변에 유일한 약해가 있다"
    ],
    "en": [
      "On a bounded Lipschitz domain \\(\\Omega\\subset\\mathbb R^2\\), let \\(a(u,v)=\\int_\\Omega (A\\nabla u)\\cdot\\nabla v\\), where \\(A=\\begin{pmatrix}2&3\\\\-3&1\\end{pmatrix}\\). Which conclusion holds on \\(H_0^1\\)?",
      "The skew part cancels in the quadratic form, so \\(a(u,u)\\ge\\|\\nabla u\\|_2^2\\). Boundedness and coercivity permit Lax–Milgram.",
      "Nonsymmetry prevents coercivity",
      "No right-hand side admits a solution",
      "Only constant functions are solutions",
      "Every continuous linear right-hand side admits a unique weak solution"
    ]
  },
  "fa01.brezis.ch09.q07": {
    "source": [
      "\\(\\Omega=(0,1)^2\\)에서 영 Dirichlet 조건과 \\(-\\Delta u=2\\pi^2\\sin(\\pi x)\\sin(\\pi y)\\)를 만족하는 약해의 \\(4u(1/2,1/2)\\)를 구하라. 매끄러운 대표 함수을 사용하라. 답은 정수로 입력하라.",
      "변수분리 함수 \\(u=\\sin(\\pi x)\\sin(\\pi y)\\)가 방정식과 경계를 만족한다. 에너지 유일성으로 이것이 약해이다."
    ],
    "en": [
      "On \\(\\Omega=(0,1)^2\\), find \\(4u(1/2,1/2)\\) for the weak solution of \\(-\\Delta u=2\\pi^2\\sin(\\pi x)\\sin(\\pi y)\\) with zero Dirichlet data. Use its smooth representative. Enter an integer.",
      "The separated function \\(u=\\sin(\\pi x)\\sin(\\pi y)\\) satisfies the equation and boundary data. Energy uniqueness identifies it as the weak solution."
    ]
  },
  "fa01.brezis.ch09.q08": {
    "source": [
      "유계 Lipschitz 영역에서 \\(u_n\\rightharpoonup u\\)가 \\(H_0^1(\\Omega)\\)에서 성립한다. 반드시 성립하는 결론은?",
      "Rellich 콤팩트성과 약극한의 유일성으로 전체 수열이 \\(L^2\\)에서 강수렴한다.",
      "\\(\\nabla u_n\\to\\nabla u\\)가 \\(L^2\\)에서 성립한다",
      "균등수렴한다",
      "\\(u_n\\to u\\)가 \\(L^2\\)에서 성립한다",
      "어떤 항 이후에는 모든 항이 극한과 같다."
    ],
    "en": [
      "On a bounded Lipschitz domain, suppose \\(u_n\\rightharpoonup u\\) in \\(H_0^1(\\Omega)\\). Which conclusion necessarily holds?",
      "Rellich compactness and uniqueness of the weak limit give strong convergence of the entire sequence in \\(L^2\\).",
      "\\(\\nabla u_n\\to\\nabla u\\) in \\(L^2\\)",
      "The sequence converges uniformly",
      "\\(u_n\\to u\\) in \\(L^2\\)",
      "All terms eventually coincide with the limit"
    ]
  },
  "fa01.brezis.ch09.q09": {
    "source": [
      "\\(\\Omega=(0,1)^2\\), \\(\\phi=x(1-x)y(1-y)\\), \\(\\psi=(2x-1)\\phi\\)라 하자. \\(V_h=\\operatorname{span}\\{\\phi,\\psi\\}\\)에서 \\(\\int_\\Omega\\nabla u_h\\cdot\\nabla v\\,dx\\,dy=\\int_\\Omega 312xv\\,dx\\,dy\\)를 모든 \\(v\\in V_h\\)에 대해 만족하는 \\(u_h=c\\phi+d\\psi\\)의 \\(c+d\\)를 구하라. 답은 정수로 입력하라.",
      "\\(x\\mapsto1-x\\)에서 \\(\\phi\\)는 짝이고 \\(\\psi\\)는 홀이므로 두 함수는 에너지 내적에서 직교한다. 일차원 적분을 곱해 에너지는 각각 \\(1/45,\\ 13/1575\\), 우변은 각각 \\(13/3,\\ 13/15\\)이다. 따라서 \\(c=195,\\ d=105\\)이고 합은 300이다."
    ],
    "en": [
      "Let \\(\\Omega=(0,1)^2\\), \\(\\phi=x(1-x)y(1-y)\\), and \\(\\psi=(2x-1)\\phi\\). In \\(V_h=\\operatorname{span}\\{\\phi,\\psi\\}\\), let \\(u_h=c\\phi+d\\psi\\) satisfy \\(\\int_\\Omega\\nabla u_h\\cdot\\nabla v\\,dx\\,dy=\\int_\\Omega 312xv\\,dx\\,dy\\) for all \\(v\\in V_h\\). Find \\(c+d\\). Enter an integer.",
      "Under \\(x\\mapsto1-x\\), \\(\\phi\\) is even and \\(\\psi\\) is odd, so the basis functions are energy-orthogonal. Factoring the integrals gives energies \\(1/45,\\ 13/1575\\) and load values \\(13/3,\\ 13/15\\), respectively. Hence \\(c=195,\\ d=105\\), and their sum is 300."
    ]
  }
});
