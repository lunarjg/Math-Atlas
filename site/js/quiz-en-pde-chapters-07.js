// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pd07.gilbarg.ch05.q01": {
    "source": [
      "완비 노름공간의 닫힌 선형부분공간은 어떤 공간인가?",
      "닫힌 부분공간은 모든 코시 수열의 극한을 포함한다.",
      "반드시 유한차원",
      "Banach 공간",
      "반드시 Hilbert 공간",
      "반드시 비분리 공간"
    ],
    "en": [
      "What is a closed linear subspace of a Banach space?",
      "Closedness ensures that limits of Cauchy sequences remain in the subspace.",
      "Necessarily finite-dimensional",
      "A Banach space",
      "Necessarily a Hilbert space",
      "Necessarily nonseparable"
    ]
  },
  "pd07.gilbarg.ch05.q02": {
    "source": [
      "실 Hilbert 공간에서 \\(x\\perp y\\), \\(\\|x\\|=3,\\|y\\|=4\\)일 때 \\(\\|x-y\\|\\)는?",
      "피타고라스 항등식으로 제곱은 \\(9+16=25\\)이다.",
      "1",
      "7",
      "5",
      "25"
    ],
    "en": [
      "In a real Hilbert space, if \\(x\\perp y\\) and \\(\\|x\\|=3,\\|y\\|=4\\), what is \\(\\|x-y\\|\\)?",
      "By the Pythagorean identity the squared norm is \\(9+16=25\\).",
      "1",
      "7",
      "5",
      "25"
    ]
  },
  "pd07.gilbarg.ch05.q03": {
    "source": [
      "\\(C[0,1]\\)에 최대 노름을 주고 \\(F(f)=\\int_0^1 f(t)\\,dt\\)라 하자. 연산자 노름은?",
      "적분의 절댓값은 최대 노름 이하이고 \\(f=1\\)에서 등호이다.",
      "1",
      "0",
      "2",
      "무한대"
    ],
    "en": [
      "Equip \\(C[0,1]\\) with the supremum norm and set \\(F(f)=\\int_0^1 f(t)\\,dt\\). What is its operator norm?",
      "The absolute integral is bounded by the supremum norm, with equality at \\(f=1\\).",
      "1",
      "0",
      "2",
      "Infinity"
    ]
  },
  "pd07.gilbarg.ch05.q04": {
    "source": [
      "\\(\\mathbb R^3\\)의 표준 내적에서 \\((2,-1,4)\\)를 \\((1,1,0)\\)에 수직인 평면에 직교사영한다. 사영의 세 번째 좌표는? 답은 정수로 입력하라.",
      "법선의 세 번째 좌표가 0이므로 변하지 않는다."
    ],
    "en": [
      "In standard Euclidean \\(\\mathbb R^3\\), orthogonally project \\((2,-1,4)\\) onto the plane perpendicular to \\((1,1,0)\\). Find the third coordinate. Enter an integer.",
      "The normal has third coordinate zero, so that coordinate is unchanged."
    ]
  },
  "pd07.gilbarg.ch05.q05": {
    "source": [
      "Hilbert 공간의 모든 코시 수열은 노름에서 수렴한다.",
      "Hilbert 공간은 내적 노름에 대해 완비이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every Cauchy sequence in a Hilbert space converges in norm.",
      "A Hilbert space is complete in its inner-product norm.",
      "True",
      "False"
    ]
  },
  "pd07.gilbarg.ch05.q06": {
    "source": [
      "\\(X=C[0,1]\\)에 적분 노름 \\(\\|f\\|_1\\)을 주고 \\(T_n f=n\\int_0^{1/n}f(t)\\,dt\\)라 하자. 옳은 것은?",
      "각 함수에서 평균은 \\(f(0)\\)으로 수렴한다. 그러나 지지집합이 \\([0,1/n]\\)인 연속 삼각형 함수로 \\(\\|T_n\\|=n\\)을 얻는다. 공간은 완비가 아니다.",
      "점별 유계가 아니다",
      "연산자 노름은 모두 1이다",
      "균등유계 원리와 모순이다",
      "점별 유계이나 연산자 노름은 비유계이다"
    ],
    "en": [
      "Equip \\(X=C[0,1]\\) with the integral norm \\(\\|f\\|_1\\) and let \\(T_n f=n\\int_0^{1/n}f(t)\\,dt\\). Which statement is correct?",
      "The averages converge to \\(f(0)\\) for each function. Continuous tent functions supported in \\([0,1/n]\\) give \\(\\|T_n\\|=n\\). The space is incomplete.",
      "Not pointwise bounded",
      "All operator norms equal 1",
      "Contradicts uniform boundedness",
      "Pointwise bounded but unbounded in operator norm"
    ]
  },
  "pd07.gilbarg.ch05.q07": {
    "source": [
      "실 Hilbert 공간에서 유계 자기수반 연산자 \\(A\\)가 \\(\\langle Ax,x\\rangle\\ge 2\\|x\\|^2\\)를 만족한다. 반드시 옳은 것은?",
      "Cauchy–Schwarz로 \\(\\|Ax\\|\\ge2\\|x\\|\\)이므로 치역은 닫혀 있다. 치역의 직교여공간은 핵과 같아 0이다.",
      "\\(A\\)는 반드시 스칼라 연산자이다",
      "\\(A\\)는 전단사이고 \\(\\|A^{-1}\\|\\le1/2\\)",
      "\\(A\\)의 치역은 진부분공간이다",
      "\\(\\|A\\|\\le2\\)"
    ],
    "en": [
      "A bounded self-adjoint operator \\(A\\) on a real Hilbert space satisfies \\(\\langle Ax,x\\rangle\\ge 2\\|x\\|^2\\). What must hold?",
      "Cauchy–Schwarz gives \\(\\|Ax\\|\\ge2\\|x\\|\\), so the range is closed. Its orthogonal complement equals the kernel and is zero.",
      "\\(A\\) must be scalar",
      "\\(A\\) is bijective and \\(\\|A^{-1}\\|\\le1/2\\)",
      "The range is proper",
      "\\(\\|A\\|\\le2\\)"
    ]
  },
  "pd07.gilbarg.ch05.q08": {
    "source": [
      "\\(L^2(0,1)\\)에서 \\(f(t)=12t^2\\)를 \\(\\operatorname{span}\\{1,t\\}\\)에 직교사영하면 \\(a+bt\\)이다. \\(a+b\\)를 구하라. 답은 정수로 입력하라.",
      "직교 조건은 \\(a+b/2=4\\), \\(a/2+b/3=3\\)이다. 따라서 \\(b=12,a=-2\\)이다."
    ],
    "en": [
      "The orthogonal projection of \\(f(t)=12t^2\\) onto \\(\\operatorname{span}\\{1,t\\}\\) in \\(L^2(0,1)\\) is \\(a+bt\\). Find \\(a+b\\). Enter an integer.",
      "The orthogonality equations are \\(a+b/2=4\\) and \\(a/2+b/3=3\\). Thus \\(b=12,a=-2\\)."
    ]
  },
  "pd07.gilbarg.ch05.q09": {
    "source": [
      "\\(\\mathbb R^3\\)에 유클리드 노름을 주고 \\(M=\\{(x,y,z):x+2y+2z=0\\}\\)라 하자. 몫공간 \\(\\mathbb R^3/M\\)에서 \\((2,2,3)\\)의 동치류의 노름은? 답은 정수로 입력하라.",
      "대표 벡터들의 최소 노름은 \\(M\\)의 법선 방향 성분의 길이이다. 따라서 \\(|2+4+6|/\\|(1,2,2)\\|=12/3=4\\)이다."
    ],
    "en": [
      "Give \\(\\mathbb R^3\\) the Euclidean norm. Let \\(M=\\{(x,y,z):x+2y+2z=0\\}\\). What is the norm of the class of \\((2,2,3)\\) in the quotient \\(\\mathbb R^3/M\\)? Enter an integer.",
      "The minimum norm among the representatives equals the length of the component normal to \\(M\\). Its value is \\(|2+4+6|/\\|(1,2,2)\\|=12/3=4\\)."
    ]
  },
  "pd07.gilbarg.ch06.q01": {
    "source": [
      "\\(\\Delta u=0\\)인 고전해를 뜻하는 조건은?",
      "고전해는 여기서 내부에서 두 번 연속 미분 가능하고 방정식을 점별로 만족한다.",
      "\\(u\\in C^2(\\Omega),\\ \\Delta u=0\\) 점별",
      "\\(u\\in L^2\\)만 만족",
      "경계에서만 방정식 만족",
      "모든 연속함수"
    ],
    "en": [
      "Which condition describes a classical solution of \\(\\Delta u=0\\)?",
      "A classical solution here is twice continuously differentiable in the interior and satisfies the equation pointwise.",
      "\\(u\\in C^2(\\Omega),\\ \\Delta u=0\\) pointwise",
      "Only \\(u\\in L^2\\)",
      "Equation holds only on the boundary",
      "Every continuous function"
    ]
  },
  "pd07.gilbarg.ch06.q02": {
    "source": [
      "\\(0<\\alpha<1\\)이고 \\(f\\in C^{0,\\alpha}\\)일 때 Poisson 방정식의 표준 내부 Schauder 정칙성은?",
      "내부 Schauder 정리는 \\(\\Delta u=f\\)의 해에 국소적으로 두 차수의 Hölder 정칙성을 더한다.",
      "\\(C^{0,\\alpha}\\)만",
      "\\(C^\\infty\\) 항상",
      "\\(C^{2,\\alpha}_{\\mathrm{loc}}\\)",
      "\\(C^{3,\\alpha}_{\\mathrm{loc}}\\) 항상"
    ],
    "en": [
      "For \\(0<\\alpha<1\\) and \\(f\\in C^{0,\\alpha}\\), what is the standard interior Schauder regularity of a classical solution of the Poisson equation?",
      "Interior Schauder theory gives two additional orders of Hölder regularity locally for solutions of \\(\\Delta u=f\\).",
      "Only \\(C^{0,\\alpha}\\)",
      "Always \\(C^\\infty\\)",
      "\\(C^{2,\\alpha}_{\\mathrm{loc}}\\)",
      "Always \\(C^{3,\\alpha}_{\\mathrm{loc}}\\)"
    ]
  },
  "pd07.gilbarg.ch06.q03": {
    "source": [
      "\\(Lu=2u_{xx}+2u_{xy}+2u_{yy}\\)의 주계수 행렬의 최소 고윳값은?",
      "행렬의 대각성분은 2, 비대각성분은 1이므로 고윳값은 1과 3이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the smallest eigenvalue of the principal coefficient matrix of \\(Lu=2u_{xx}+2u_{xy}+2u_{yy}\\)?",
      "The matrix has diagonal entries 2 and off-diagonal entries 1, hence eigenvalues 1 and 3.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "pd07.gilbarg.ch06.q04": {
    "source": [
      "단위원판에서 \\(\\Delta u=8\\), 경계에서 \\(u=0\\)이다. 고전해의 중심값은? 답은 정수로 입력하라.",
      "\\(u=2(x^2+y^2-1)\\)은 조건을 만족하고 최대원리로 유일하다."
    ],
    "en": [
      "On the unit disk, \\(\\Delta u=8\\) and \\(u=0\\) on the boundary. Find the value of the classical solution at the center. Enter an integer.",
      "\\(u=2(x^2+y^2-1)\\) satisfies the conditions and is unique by the maximum principle."
    ]
  },
  "pd07.gilbarg.ch06.q05": {
    "source": [
      "유계 연결 영역에서 경계까지 연속인 조화함수는 경계값이 모두 0이면 항등적으로 0이다.",
      "최대원리를 함수와 그 음수에 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A harmonic function on a bounded connected domain, continuous up to the boundary, is identically zero if its boundary values are all zero.",
      "Apply the maximum principle to the function and its negative.",
      "True",
      "False"
    ]
  },
  "pd07.gilbarg.ch06.q06": {
    "source": [
      "매끄러운 유계 영역에서 \\(L_t=(1-t)\\Delta+tL\\)로 연속성 방법을 적용한다. \\(L\\)은 균등 타원형이고 계수는 Hölder 연속이며 영차 계수는 0 이하이다. 동차 Dirichlet 조건에서 가역인 매개변수 집합의 닫힘을 보이는 핵심은?",
      "균일 Schauder 추정과 최대원리로 \\(\\|u\\|_{2,\\alpha}\\le C\\|L_tu\\|_{0,\\alpha}\\)를 얻는다. 균일 역노름과 연산자 노름 연속성으로 극한에서도 가역성을 얻는다.",
      "각 해의 점별 미분 가능성만",
      "매개변수별 상수가 발산해도 되는 추정",
      "영차 계수의 양성",
      "매개변수에 독립적인 선험적 추정"
    ],
    "en": [
      "On a smooth bounded domain, apply the method of continuity to \\(L_t=(1-t)\\Delta+tL\\). Assume \\(L\\) is uniformly elliptic with Hölder coefficients and nonpositive zeroth-order coefficient. For homogeneous Dirichlet data, what is key to proving closedness of the set of invertible parameters?",
      "Uniform Schauder estimates and the maximum principle give \\(\\|u\\|_{2,\\alpha}\\le C\\|L_tu\\|_{0,\\alpha}\\). Uniform inverse bounds and operator-norm continuity imply invertibility at the limit.",
      "Pointwise differentiability alone",
      "Estimates whose constants may diverge",
      "Positivity of the zeroth-order coefficient",
      "A parameter-independent a priori estimate"
    ]
  },
  "pd07.gilbarg.ch06.q07": {
    "source": [
      "\\((0,\\pi)\\)에서 \\(u''+cu=0\\), 양 끝에서 \\(u=0\\)이다. 다음 중 유일성이 실패하는 경우는?",
      "\\(c=4\\)이면 \\(\\sin(2x)\\)가 비영 해이다. 나머지 비양수 계수에서는 최대원리 또는 에너지 항등식으로 유일하다.",
      "\\(c=0\\)",
      "\\(c=-1\\)",
      "\\(c=4\\)",
      "\\(c=-4\\)"
    ],
    "en": [
      "On \\((0,\\pi)\\), consider \\(u''+cu=0\\) with zero values at both endpoints. For which case does uniqueness fail?",
      "For \\(c=4\\), \\(\\sin(2x)\\) is a nonzero solution. For the other nonpositive coefficients, the maximum principle or energy identity gives uniqueness.",
      "\\(c=0\\)",
      "\\(c=-1\\)",
      "\\(c=4\\)",
      "\\(c=-4\\)"
    ]
  },
  "pd07.gilbarg.ch06.q08": {
    "source": [
      "타원 영역 \\(x^2/4+y^2<1\\)에서 \\(4u_{xx}+u_{yy}=8\\)이고 경곗값이 \\(u=x^2-4y^2\\)이다. \\(u_{xx}(0,0)\\)을 구하여라. 답은 정수로 입력하라.",
      "\\(x^2-4y^2\\)에 주어진 연산자를 적용하면 영이다. 보정항 \\(2(x^2/4+y^2-1)\\)은 경계에서 영이고, 연산자를 적용하면 \\(8\\)이다. 최대 원리로 해가 유일하며, \\(x\\)의 이계 미분은 두 항에서 \\(2+1=3\\)이다."
    ],
    "en": [
      "On the ellipse \\(x^2/4+y^2<1\\), let \\(4u_{xx}+u_{yy}=8\\) and impose the boundary data \\(u=x^2-4y^2\\). Find \\(u_{xx}(0,0)\\). Enter an integer.",
      "The polynomial \\(x^2-4y^2\\) is annihilated by the operator. The correction \\(2(x^2/4+y^2-1)\\) vanishes on the boundary and has operator value \\(8\\). The maximum principle gives uniqueness, and the two second derivatives in \\(x\\) contribute \\(2+1=3\\)."
    ]
  },
  "pd07.gilbarg.ch06.q09": {
    "source": [
      "\\(0<x<1\\)에서 \\((1+x)u''+2u'=6(1+x)\\), \\(u(0)=0,u(1)=2\\)이다. \\(u'(0)\\)을 구하라. 답은 정수로 입력하라.",
      "적분인자로 \\(((1+x)^2u')'=6(1+x)^2\\)이다. 따라서 \\(u'=2(1+x)+C/(1+x)^2\\). 경계 차는 \\(3+C/2=2\\)이므로 \\(C=-2\\), 초기 미분은 0이다."
    ],
    "en": [
      "On \\(0<x<1\\), solve \\((1+x)u''+2u'=6(1+x)\\), with \\(u(0)=0,u(1)=2\\). Find \\(u'(0)\\). Enter an integer.",
      "The integrating factor gives \\(((1+x)^2u')'=6(1+x)^2\\). Hence \\(u'=2(1+x)+C/(1+x)^2\\). The boundary difference gives \\(3+C/2=2\\), so \\(C=-2\\) and the initial derivative is zero."
    ]
  }
});
