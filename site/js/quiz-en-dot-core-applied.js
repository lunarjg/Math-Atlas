'use strict';
// Authored English translations for the Applied Mathematics question bank.
MA.quizEnglish.register({
  "ap.convex.q01": {
    "source": [
      "f(x,y)=2x²+2xy+3y²의 Hessian 행렬식은?",
      "H=[[4,2],[2,6]]이므로 24−4=20이다."
    ],
    "en": [
      "What is the determinant of the Hessian of \\(f(x,y)=2x^2+2xy+3y^2\\)?",
      "The Hessian is \\(\\begin{pmatrix}4&2\\\\2&6\\end{pmatrix}\\), so its determinant is \\(24-4=20\\)."
    ]
  },
  "ap.convex.q02": {
    "source": [
      "f(x)=max(x,−2x)의 x=0에서 부분미분 집합은?",
      "좌우 기울기 사이의 모든 값이 지지직선의 기울기이다.",
      "[−2,1]",
      "{−2,1}",
      "[−1,2]"
    ],
    "en": [
      "What is the subdifferential of \\(f(x)=\\max(x,-2x)\\) at \\(x=0\\)?",
      "Every slope between the left and right slopes defines a supporting line at \\(0\\).",
      "\\([-2,1]\\)",
      "\\(\\{-2,1\\}\\)",
      "\\([-1,2]\\)"
    ]
  },
  "ap.convex.q03": {
    "source": [
      "볼록함수 f가 볼록집합 C에서 국소최소점을 가지면?",
      "더 낮은 점으로 향하는 선분에서 임의로 가까운 더 낮은 점이 생긴다.",
      "그 점은 전역최소점이다",
      "반드시 유일하다",
      "반드시 미분가능하다"
    ],
    "en": [
      "If a convex function \\(f\\) has a local minimum on a convex set \\(C\\), what follows?",
      "If a lower point existed, the segment toward it would contain lower points arbitrarily close to the local minimum.",
      "The point is a global minimizer.",
      "The point must be the unique minimizer.",
      "The function must be differentiable at that point."
    ]
  },
  "ap.convex.q04": {
    "source": [
      "실수 위의 유한 볼록함수 f가 두 서로 다른 점에서 같은 전역최솟값을 갖는다. 그 사이에서 f는?",
      "볼록성에 의한 상계와 전역 최솟값 하계가 일치한다.",
      "일정하다",
      "엄격히 감소한다",
      "반드시 미분불가능하다"
    ],
    "en": [
      "A finite-valued convex function \\(f\\) on \\(\\mathbb R\\) attains the same global minimum at two distinct points. How does \\(f\\) behave between them?",
      "The upper bound from convexity equals the global lower bound.",
      "It is constant.",
      "It is strictly decreasing.",
      "It must be nondifferentiable."
    ]
  },
  "ap.duality.q01": {
    "source": [
      "min x² subject to 3−x≤0의 최적 KKT 승수는?",
      "정상성 2x−λ=0과 x=3에서 λ=6이다."
    ],
    "en": [
      "What is the optimal KKT multiplier for minimizing \\(x^2\\) subject to \\(3-x\\le0\\)?",
      "Stationarity gives \\(2x-\\lambda=0\\), so \\(x=3\\) yields \\(\\lambda=6\\)."
    ]
  },
  "ap.duality.q02": {
    "source": [
      "KKT 조건에서 부등식 제약 g(x*)=−2이면 승수 λ는?",
      "상보성 λg(x*)=0이다.",
      "0",
      "2",
      "−2"
    ],
    "en": [
      "Under the KKT conditions, what is the multiplier \\(\\lambda\\) for an inequality constraint with \\(g(x^*)=-2\\)?",
      "Complementary slackness gives \\(\\lambda g(x^*)=0\\).",
      "\\(0\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ]
  },
  "ap.duality.q03": {
    "source": [
      "표준 볼록 최적화에서 유한 최적값과 Slater 조건을 가정할 때 보장되는 것은?",
      "엄격한 실행가능성으로 쌍대 간극이 사라진다.",
      "강한 쌍대성",
      "목적함수의 엄격한 볼록성",
      "모든 실행가능점의 최적성"
    ],
    "en": [
      "What is guaranteed in a standard convex optimization problem with a finite optimal value when Slater's condition holds?",
      "Strict feasibility implies that the duality gap vanishes.",
      "Strong duality.",
      "Strict convexity of the objective.",
      "Optimality of every feasible point."
    ]
  },
  "ap.duality.q04": {
    "source": [
      "f(x)=x²의 Fenchel 켤레 f*(3)의 값은?",
      "sup_x(3x−x²)는 x=3/2에서 9/4이다."
    ],
    "en": [
      "For \\(f(x)=x^2\\), what is the value of its Fenchel conjugate \\(f^*(3)\\)?",
      "The supremum of \\(3x-x^2\\) is attained at \\(x=3/2\\) and equals \\(9/4\\)."
    ]
  },
  "ap.lp.q01": {
    "source": [
      "max 3x+2y subject to x+y≤4, x≤2, x,y≥0의 최적값은?",
      "(2,2)에서 10이고 3x+2y=2(x+y)+x≤10이다."
    ],
    "en": [
      "What is the maximum of \\(3x+2y\\) subject to \\(x+y\\le4\\), \\(x\\le2\\), and \\(x,y\\ge0\\)?",
      "The value at \\((2,2)\\) is \\(10\\), and \\(3x+2y=2(x+y)+x\\le10\\)."
    ]
  },
  "ap.lp.q02": {
    "source": [
      "min 2x+3y subject to x+y≥5, x,y≥0의 쌍대 최적값은?",
      "쌍대 max 5u, 0≤u≤2, u≤3에서 u=2이다."
    ],
    "en": [
      "Consider minimizing \\(2x+3y\\) subject to \\(x+y\\ge5\\) and \\(x,y\\ge0\\). What is the optimal value of the dual?",
      "The dual maximizes \\(5u\\) over \\(0\\le u\\le2\\) and \\(u\\le3\\), so \\(u=2\\) is optimal."
    ]
  },
  "ap.lp.q03": {
    "source": [
      "선형계획 실행가능 영역이 무계이면 최소화 목적함수도 반드시 아래로 무계인가?",
      "min x subject to x≥0의 최적값은 0이다.",
      "아니다",
      "그렇다",
      "실행가능해가 존재하지 않는다"
    ],
    "en": [
      "If the feasible region of a linear program is unbounded, must its minimization objective be unbounded below?",
      "Minimizing \\(x\\) subject to \\(x\\ge0\\) gives an optimal value of \\(0\\).",
      "No.",
      "Yes.",
      "There is no feasible solution."
    ]
  },
  "ap.lp.q04": {
    "source": [
      "max x+4y subject to 2x+y≤6, x+2y≤6, x,y≥0의 최적값은?",
      "(0,3)에서 12이며 x+4y≤2(x+2y)≤12이다."
    ],
    "en": [
      "What is the maximum of \\(x+4y\\) subject to \\(2x+y\\le6\\), \\(x+2y\\le6\\), and \\(x,y\\ge0\\)?",
      "The value at \\((0,3)\\) is \\(12\\), and \\(x+4y\\le2(x+2y)\\le12\\)."
    ]
  },
  "ap.descent.q01": {
    "source": [
      "f(x)=3x²에서 x₀=2, gradient descent step size 1/12일 때 x₁은?",
      "2−12/12=1이다."
    ],
    "en": [
      "For \\(f(x)=3x^2\\), starting at \\(x_0=2\\) with gradient descent step size \\(1/12\\), what is \\(x_1\\)?",
      "\\(2-12/12=1\\)."
    ]
  },
  "ap.descent.q02": {
    "source": [
      "f(x,y)=x²+4y²에서 (3,2)로부터 정확한 Newton step을 한 번 수행한다. 새 점의 좌표 합은?",
      "이차함수의 Hessian은 가역이며 Newton step은 원점으로 이동한다."
    ],
    "en": [
      "Starting from \\((3,2)\\), take one exact Newton step for \\(f(x,y)=x^2+4y^2\\). What is the sum of the new coordinates?",
      "The quadratic has an invertible Hessian, and the Newton step reaches the origin."
    ]
  },
  "ap.descent.q03": {
    "source": [
      "양의 정부호 Hessian의 이차함수에 exact line search를 사용한 steepest descent에서 연속 gradient의 관계는?",
      "직선 위 최소화의 일차조건이 새 gradient와 이전 방향의 내적 0을 준다.",
      "서로 직교한다",
      "항상 평행하다",
      "항상 길이가 같다"
    ],
    "en": [
      "For steepest descent with exact line search on a quadratic with positive definite Hessian, how are successive gradients related?",
      "The first-order condition for minimization along the line makes the new gradient orthogonal to the previous search direction.",
      "They are orthogonal.",
      "They are always parallel.",
      "They always have equal norms."
    ]
  },
  "ap.descent.q04": {
    "source": [
      "f(x)=x²에서 고정 step size α의 gradient descent가 모든 시작점에서 0으로 수렴하는 범위는?",
      "반복 배율 1−2α의 절댓값이 1 미만이어야 한다.",
      "0<α<1",
      "α>1",
      "α=1만"
    ],
    "en": [
      "For \\(f(x)=x^2\\), which fixed step sizes \\(\\alpha\\) make gradient descent converge to \\(0\\) from every starting point?",
      "The iteration multiplier \\(1-2\\alpha\\) must have absolute value less than \\(1\\).",
      "\\(0<\\alpha<1\\)",
      "\\(\\alpha>1\\)",
      "Only \\(\\alpha=1\\)."
    ]
  },
  "ap.control.q01": {
    "source": [
      "A=[[0,1],[0,0]], B=(0,1)ᵀ인 2차원 선형계의 controllability matrix의 rank는?",
      "B와 AB=(1,0)ᵀ가 독립이다."
    ],
    "en": [
      "What is the rank of the controllability matrix of the two-dimensional linear system with \\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\) and \\(B=(0,1)^{\\mathsf T}\\)?",
      "The vectors \\(B\\) and \\(AB=(1,0)^{\\mathsf T}\\) are linearly independent."
    ]
  },
  "ap.control.q02": {
    "source": [
      "선형계 x'=Ax+Bu에서 A=0이고 n=2, B=(1,0)ᵀ이면 도달 가능한 부분공간은?",
      "AB=0이므로 도달 공간은 B의 상이다.",
      "x축",
      "평면 전체",
      "y축"
    ],
    "en": [
      "For the system \\(x'=Ax+Bu\\) with \\(A=0\\), \\(n=2\\), and \\(B=(1,0)^{\\mathsf T}\\), what is the reachable subspace?",
      "Since \\(AB=0\\), the reachable subspace is the image of \\(B\\).",
      "The \\(x\\)-axis.",
      "The entire plane.",
      "The \\(y\\)-axis."
    ]
  },
  "ap.control.q03": {
    "source": [
      "실수 선형계 x'=Ax+Bu가 controllable일 때 상태 피드백으로 가능한 것은?",
      "극 배치 정리는 A+BK의 고유값을 지정한다.",
      "폐루프 극의 임의 배치(켤레쌍 조건)",
      "A 자체의 고유값 변경",
      "B를 0으로 변경"
    ],
    "en": [
      "If the real linear system \\(x'=Ax+Bu\\) is controllable, what can state feedback accomplish?",
      "The pole placement theorem allows the eigenvalues of \\(A+BK\\) to be assigned.",
      "Arbitrarily place the closed-loop poles, subject to the complex conjugate-pair condition.",
      "Change the eigenvalues of \\(A\\) itself.",
      "Change \\(B\\) to zero."
    ]
  },
  "ap.control.q04": {
    "source": [
      "상태공간 차원 n인 선형계에서 controllability matrix의 rank가 n−1이면?",
      "Kalman rank 조건은 full rank를 요구한다.",
      "제어불가능하다",
      "제어가능하다",
      "B=0이어야 한다"
    ],
    "en": [
      "For a state space of dimension \\(n\\), what follows if the controllability matrix has rank \\(n-1\\)?",
      "The Kalman rank condition requires full rank.",
      "The system is not controllable.",
      "The system is controllable.",
      "\\(B\\) must be zero."
    ]
  },
  "ap.variational.q01": {
    "source": [
      "J[y]=∫₀¹(y')² dx, y(0)=0, y(1)=3의 최소값은?",
      "y=3x이며 Cauchy–Schwarz로 전역최소이다."
    ],
    "en": [
      "What is the minimum of \\(J[y]=\\int_0^1(y')^2\\,dx\\) subject to \\(y(0)=0\\) and \\(y(1)=3\\)?",
      "The function \\(y=3x\\) attains the global minimum by the Cauchy–Schwarz inequality."
    ]
  },
  "ap.variational.q02": {
    "source": [
      "L(y,y')=(y')²/2+y²/2의 Euler–Lagrange 방정식은?",
      "d/dx(∂L/∂y')−∂L/∂y=0에 대입한다.",
      "y''=y",
      "y''=−y",
      "y'=y²"
    ],
    "en": [
      "What is the Euler–Lagrange equation for \\(L(y,y')=(y')^2/2+y^2/2\\)?",
      "Substitute into \\(\\frac{d}{dx}\\frac{\\partial L}{\\partial y'}-\\frac{\\partial L}{\\partial y}=0\\).",
      "\\(y''=y\\)",
      "\\(y''=-y\\)",
      "\\(y'=y^2\\)"
    ]
  },
  "ap.variational.q03": {
    "source": [
      "L(q,q',t)가 t에 명시적으로 의존하지 않으면 Euler–Lagrange 해에서 보존되는 양은?",
      "시간 병진 대칭으로 에너지 형태의 양이 보존된다.",
      "q'∂L/∂q'−L",
      "L 자체가 항상 일정",
      "q 자체가 항상 일정"
    ],
    "en": [
      "If \\(L(q,q',t)\\) has no explicit dependence on \\(t\\), what quantity is conserved along Euler–Lagrange solutions?",
      "Time-translation symmetry gives an energy-like conserved quantity.",
      "\\(q'\\frac{\\partial L}{\\partial q'}-L\\)",
      "\\(L\\) itself is always constant.",
      "\\(q\\) itself is always constant."
    ]
  },
  "ap.variational.q04": {
    "source": [
      "y(0)=0,y(1)=1에서 ∫₀¹(y')² dx를 최소화하는 함수의 x=1/3 값은?",
      "최소화 함수는 y=x이다."
    ],
    "en": [
      "Let \\(y\\) minimize \\(\\int_0^1(y')^2\\,dx\\) subject to \\(y(0)=0\\) and \\(y(1)=1\\). What is \\(y(1/3)\\)?",
      "The minimizing function is \\(y=x\\)."
    ]
  },
  "ap.roots.q01": {
    "source": [
      "x²−5=0에 Newton 방법을 x₀=2에서 한 번 적용한 x₁은?",
      "2−(4−5)/4=9/4이다."
    ],
    "en": [
      "Apply one Newton iteration to \\(x^2-5=0\\) starting at \\(x_0=2\\). What is \\(x_1\\)?",
      "\\(2-(4-5)/4=9/4\\)."
    ]
  },
  "ap.roots.q02": {
    "source": [
      "길이 16의 초기 이분법 구간을 6회 반으로 줄이면 길이의 역수는?",
      "길이는 16/64=1/4이다."
    ],
    "en": [
      "An initial bisection interval has length \\(16\\). What is the reciprocal of its length after six halvings?",
      "The new length is \\(16/64=1/4\\)."
    ]
  },
  "ap.roots.q03": {
    "source": [
      "단순근 근처의 Newton 방법에서 일반적인 국소 이차수렴의 핵심 가정은?",
      "Taylor 전개와 비영 도함수가 일차 오차항을 제거한다.",
      "근에서 f'≠0이고 충분한 매끄러움",
      "근에서 f'=0",
      "모든 초기값에서 수렴"
    ],
    "en": [
      "What is a key assumption for the usual local quadratic convergence of Newton's method near a simple root?",
      "Taylor expansion and the nonzero derivative eliminate the first-order error term.",
      "The derivative at the root is nonzero, and the function is sufficiently smooth.",
      "The derivative at the root is zero.",
      "The method converges from every starting point."
    ]
  },
  "ap.roots.q04": {
    "source": [
      "f(x)=x³에 Newton 방법을 x₀=3에서 한 번 적용한 x₁은?",
      "x−x³/(3x²)=2x/3이다."
    ],
    "en": [
      "Apply one Newton iteration to \\(f(x)=x^3\\) starting at \\(x_0=3\\). What is \\(x_1\\)?",
      "The Newton update is \\(x-x^3/(3x^2)=2x/3\\)."
    ]
  },
  "ap.interp.q01": {
    "source": [
      "(0,1),(1,4),(2,9)를 지나는 차수 ≤2 다항식의 x=3에서 값은?",
      "다항식은 (x+1)²이다."
    ],
    "en": [
      "What is the value at \\(x=3\\) of the polynomial of degree at most \\(2\\) through \\((0,1),(1,4),(2,9)\\)?",
      "The polynomial is \\((x+1)^2\\)."
    ]
  },
  "ap.interp.q02": {
    "source": [
      "x=0,2에서 값이 1,4인 선형 보간다항식의 x=1 값은?",
      "중점에서 두 값의 평균이다."
    ],
    "en": [
      "A linear interpolant has values \\(1\\) and \\(4\\) at \\(x=0\\) and \\(x=2\\), respectively. What is its value at \\(x=1\\)?",
      "At the midpoint, take the average of the two values."
    ]
  },
  "ap.interp.q03": {
    "source": [
      "고차 다항식 보간에서 균일 절점 대신 Chebyshev 절점을 쓰는 주된 이유는?",
      "절점 선택은 보간 오차에 영향을 준다.",
      "절점 다항식의 최대 크기와 경계 부근 진동을 줄이기 위해",
      "모든 함수의 오차를 0으로 만들기 위해",
      "차수를 무한대로 만들기 위해"
    ],
    "en": [
      "Why use Chebyshev nodes rather than equally spaced nodes for high-degree polynomial interpolation?",
      "The choice of nodes affects the interpolation error.",
      "To reduce the maximum magnitude of the nodal polynomial and limit oscillation near the endpoints.",
      "To make the error zero for every function.",
      "To send the degree to infinity."
    ]
  },
  "ap.interp.q04": {
    "source": [
      "절점 0,1,3에서 f(x)=x²의 2차 divided difference는?",
      "이차 다항식의 최고차항 계수와 같다."
    ],
    "en": [
      "What is the second divided difference of \\(f(x)=x^2\\) at the nodes \\(0,1,3\\)?",
      "It equals the leading coefficient of the quadratic polynomial."
    ]
  }
});
