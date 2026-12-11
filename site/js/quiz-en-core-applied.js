// Authored English translations of the complete core applied mathematics bank.
'use strict';
MA.quizEnglish.register({
  "ap.convex.q01": {
    "source": [
      "f(x,y)=2x²+2xy+3y²의 Hessian 행렬식은?",
      "H=[[4,2],[2,6]]이므로 24−4=20이다."
    ],
    "en": [
      "What is the determinant of the Hessian of \\(f(x,y)=2x^2+2xy+3y^2\\)?",
      "The Hessian is \\(\\begin{pmatrix}4&2\\\\2&6\\end{pmatrix}\\), so the determinant is \\(24-4=20\\)."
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
      "Every slope between the left and right slopes defines a supporting line.",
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
      "What follows if a convex function \\(f\\) has a local minimum on a convex set \\(C\\)?",
      "A segment toward a point with smaller value would contain arbitrarily close points with smaller values.",
      "It is a global minimum.",
      "It must be unique.",
      "\\(f\\) must be differentiable."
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
      "A finite convex function on the real line attains the same global minimum at two distinct points. What is it like between them?",
      "The convexity upper bound and global minimum lower bound agree.",
      "Constant.",
      "Strictly decreasing.",
      "Necessarily nondifferentiable."
    ]
  },
  "ap.duality.q01": {
    "source": [
      "min x² subject to 3−x≤0의 최적 KKT 승수는?",
      "정상성 2x−λ=0과 x=3에서 λ=6이다."
    ],
    "en": [
      "What is the optimal KKT multiplier for minimizing \\(x^2\\) subject to \\(3-x\\le0\\)?",
      "Stationarity gives \\(2x-\\lambda=0\\); at \\(x=3\\), \\(\\lambda=6\\)."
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
      "If the inequality constraint satisfies \\(g(x^*)=-2\\), what is its KKT multiplier \\(\\lambda\\)?",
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
      "In standard convex optimization with finite optimal value and Slater's condition, what is guaranteed?",
      "Strict feasibility eliminates the duality gap.",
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
      "What is the Fenchel conjugate \\(f^*(3)\\) of \\(f(x)=x^2\\)?",
      "The supremum \\(\\sup_x(3x-x^2)\\) is \\(9/4\\), attained at \\(x=3/2\\)."
    ]
  },
  "ap.lp.q01": {
    "source": [
      "max 3x+2y subject to x+y≤4, x≤2, x,y≥0의 최적값은?",
      "(2,2)에서 10이고 3x+2y=2(x+y)+x≤10이다."
    ],
    "en": [
      "Maximize \\(3x+2y\\) subject to \\(x+y\\le4,\\ x\\le2,\\ x,y\\ge0\\). What is the optimal value?",
      "At \\((2,2)\\) it is \\(10\\), and \\(3x+2y=2(x+y)+x\\le10\\)."
    ]
  },
  "ap.lp.q02": {
    "source": [
      "min 2x+3y subject to x+y≥5, x,y≥0의 쌍대 최적값은?",
      "쌍대 max 5u, 0≤u≤2, u≤3에서 u=2이다."
    ],
    "en": [
      "What is the dual optimal value of minimizing \\(2x+3y\\) subject to \\(x+y\\ge5,\\ x,y\\ge0\\)?",
      "The dual maximizes \\(5u\\) subject to \\(0\\le u\\le2,\\ u\\le3\\), so \\(u=2\\)."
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
      "Minimizing \\(x\\) subject to \\(x\\ge0\\) has optimal value \\(0\\).",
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
      "Maximize \\(x+4y\\) subject to \\(2x+y\\le6,\\ x+2y\\le6,\\ x,y\\ge0\\). What is the optimal value?",
      "At \\((0,3)\\) the value is \\(12\\), and \\(x+4y\\le2(x+2y)\\le12\\)."
    ]
  },
  "ap.descent.q01": {
    "source": [
      "f(x)=3x²에서 x₀=2, gradient descent step size 1/12일 때 x₁은?",
      "2−12/12=1이다."
    ],
    "en": [
      "For \\(f(x)=3x^2\\), start at \\(x_0=2\\) and take a gradient descent step with step size \\(1/12\\). What is \\(x_1\\)?",
      "\\(2-12/12=1\\)."
    ]
  },
  "ap.descent.q02": {
    "source": [
      "f(x,y)=x²+4y²에서 (3,2)로부터 정확한 Newton step을 한 번 수행한다. 새 점의 좌표 합은?",
      "이차함수의 Hessian은 가역이며 Newton step은 원점으로 이동한다."
    ],
    "en": [
      "Take one exact Newton step for \\(f(x,y)=x^2+4y^2\\) starting from \\((3,2)\\). What is the sum of the new coordinates?",
      "The quadratic has an invertible Hessian, and Newton's step reaches the origin."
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
      "For steepest descent with exact line search on a quadratic with positive definite Hessian, how are consecutive gradients related?",
      "The first-order condition along the line makes the new gradient orthogonal to the preceding direction.",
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
      "For \\(f(x)=x^2\\), for which fixed step sizes \\(\\alpha\\) does gradient descent converge to \\(0\\) from every starting point?",
      "The absolute value of the iteration factor \\(1-2\\alpha\\) must be less than \\(1\\).",
      "\\(0<\\alpha<1\\)",
      "\\(\\alpha>1\\)",
      "Only \\(\\alpha=1\\)"
    ]
  },
  "ap.control.q01": {
    "source": [
      "A=[[0,1],[0,0]], B=(0,1)ᵀ인 2차원 선형계의 controllability matrix의 rank는?",
      "B와 AB=(1,0)ᵀ가 독립이다."
    ],
    "en": [
      "What is the rank of the controllability matrix of the two-dimensional linear system with \\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\) and \\(B=(0,1)^{\\mathsf T}\\)?",
      "\\(B\\) and \\(AB=(1,0)^{\\mathsf T}\\) are independent."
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
      "For \\(x'=Ax+Bu\\) with \\(A=0\\), \\(n=2\\), and \\(B=(1,0)^{\\mathsf T}\\), what is the reachable subspace?",
      "Since \\(AB=0\\), it is the image of \\(B\\).",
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
      "What can state feedback achieve for a controllable real linear system \\(x'=Ax+Bu\\)?",
      "The pole placement theorem permits assignment of the eigenvalues of \\(A+BK\\).",
      "Arbitrary closed-loop pole placement, subject to conjugate pairing.",
      "Changing the eigenvalues of \\(A\\) itself.",
      "Changing \\(B\\) to zero."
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
      "What follows if the controllability matrix of an \\(n\\)-dimensional linear system has rank \\(n-1\\)?",
      "The Kalman rank criterion requires full rank.",
      "It is uncontrollable.",
      "It is controllable.",
      "\\(B\\) must be zero."
    ]
  },
  "ap.variational.q01": {
    "source": [
      "J[y]=∫₀¹(y')² dx, y(0)=0, y(1)=3의 최소값은?",
      "y=3x이며 Cauchy–Schwarz로 전역최소이다."
    ],
    "en": [
      "What is the minimum of \\(J[y]=\\int_0^1(y')^2\\,dx\\) subject to \\(y(0)=0,\\ y(1)=3\\)?",
      "The minimizer is \\(y=3x\\), and Cauchy–Schwarz establishes global minimality."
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
      "Substitute into \\(\\frac d{dx}\\frac{\\partial L}{\\partial y'}-\\frac{\\partial L}{\\partial y}=0\\).",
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
      "If \\(L(q,q',t)\\) has no explicit dependence on \\(t\\), which quantity is conserved along Euler–Lagrange solutions?",
      "Time-translation symmetry yields conservation of an energy-like quantity.",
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
      "What is the value at \\(x=1/3\\) of the function minimizing \\(\\int_0^1(y')^2\\,dx\\) with \\(y(0)=0,\\ y(1)=1\\)?",
      "The minimizer is \\(y=x\\)."
    ]
  },
  "ap.roots.q01": {
    "source": [
      "x²−5=0에 Newton 방법을 x₀=2에서 한 번 적용한 x₁은?",
      "2−(4−5)/4=9/4이다."
    ],
    "en": [
      "Apply Newton's method once to \\(x^2-5=0\\) starting from \\(x_0=2\\). What is \\(x_1\\)?",
      "\\(2-(4-5)/4=9/4\\)."
    ]
  },
  "ap.roots.q02": {
    "source": [
      "길이 16의 초기 이분법 구간을 6회 반으로 줄이면 길이의 역수는?",
      "길이는 16/64=1/4이다."
    ],
    "en": [
      "An initial bisection interval of length \\(16\\) is halved six times. What is the reciprocal of its final length?",
      "The length is \\(16/64=1/4\\)."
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
      "What is the key assumption for the usual local quadratic convergence of Newton's method near a simple root?",
      "Taylor expansion and a nonzero derivative eliminate the first-order error term.",
      "The derivative at the root is nonzero, and the function is sufficiently smooth.",
      "The derivative at the root is zero.",
      "Convergence from every initial value."
    ]
  },
  "ap.roots.q04": {
    "source": [
      "f(x)=x³에 Newton 방법을 x₀=3에서 한 번 적용한 x₁은?",
      "x−x³/(3x²)=2x/3이다."
    ],
    "en": [
      "Apply Newton's method to \\(f(x)=x^3\\) once starting from \\(x_0=3\\). What is \\(x_1\\)?",
      "\\(x-x^3/(3x^2)=2x/3\\)."
    ]
  },
  "ap.interp.q01": {
    "source": [
      "(0,1),(1,4),(2,9)를 지나는 차수 ≤2 다항식의 x=3에서 값은?",
      "다항식은 (x+1)²이다."
    ],
    "en": [
      "What is the value at \\(x=3\\) of the polynomial of degree at most \\(2\\) passing through \\((0,1),(1,4),(2,9)\\)?",
      "The polynomial is \\((x+1)^2\\)."
    ]
  },
  "ap.interp.q02": {
    "source": [
      "x=0,2에서 값이 1,4인 선형 보간다항식의 x=1 값은?",
      "중점에서 두 값의 평균이다."
    ],
    "en": [
      "A linear interpolating polynomial takes values \\(1,4\\) at \\(x=0,2\\). What is its value at \\(x=1\\)?",
      "At the midpoint the value is the average of the two endpoint values."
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
      "Why are Chebyshev nodes preferred to equally spaced nodes in high-degree polynomial interpolation?",
      "The choice of nodes affects the interpolation error.",
      "To reduce the maximum magnitude of the nodal polynomial and oscillation near the endpoints.",
      "To make the error zero for every function.",
      "To make the degree infinite."
    ]
  },
  "ap.interp.q04": {
    "source": [
      "절점 0,1,3에서 f(x)=x²의 2차 divided difference는?",
      "이차 다항식의 최고차항 계수와 같다."
    ],
    "en": [
      "What is the second divided difference of \\(f(x)=x^2\\) at nodes \\(0,1,3\\)?",
      "It equals the leading coefficient of the quadratic."
    ]
  },
  "ap.quad.q01": {
    "source": [
      "[0,2]에서 f(x)=x²에 단일 사다리꼴 공식을 적용한 값은?",
      "2에 양 끝값 평균 2를 곱한다."
    ],
    "en": [
      "What is the single-panel trapezoidal approximation to the integral of \\(f(x)=x^2\\) on \\([0,2]\\)?",
      "Multiply the length \\(2\\) by the average endpoint value \\(2\\)."
    ]
  },
  "ap.quad.q02": {
    "source": [
      "[0,2]에서 f(x)=x³에 단일 Simpson 공식을 적용한 값은?",
      "(2/6)(0+4·1+8)=4이다."
    ],
    "en": [
      "What is the single-panel Simpson approximation to the integral of \\(f(x)=x^3\\) on \\([0,2]\\)?",
      "\\((2/6)(0+4\\cdot1+8)=4\\)."
    ]
  },
  "ap.quad.q03": {
    "source": [
      "f가 C²이고 [a,b]에서 f''≥0이면 복합 사다리꼴 공식과 실제 적분값의 관계는?",
      "볼록함수의 현은 그래프 위에 있다.",
      "근사값이 크거나 같다",
      "근사값이 작거나 같다",
      "항상 같다"
    ],
    "en": [
      "If \\(f\\) is \\(C^2\\) and \\(f''\\ge0\\) on \\([a,b]\\), how does the composite trapezoidal approximation compare to the exact integral?",
      "The chords of a convex function lie above its graph.",
      "The approximation is greater than or equal to the exact integral.",
      "The approximation is less than or equal to the exact integral.",
      "They are always equal."
    ]
  },
  "ap.quad.q04": {
    "source": [
      "[0,1]에서 f(x)=x²에 한 구간 중점 공식을 적용할 때 실제 적분값에서 근사값을 뺀 값은?",
      "1/3−1/4=1/12이다."
    ],
    "en": [
      "For \\(f(x)=x^2\\) on \\([0,1]\\), subtract the one-panel midpoint approximation from the exact integral. What is the result?",
      "\\(1/3-1/4=1/12\\)."
    ]
  },
  "ap.matrixsolve.q01": {
    "source": [
      "A=[[4,2],[2,5]]=LLᵀ의 양의 대각 하삼각 L에서 L₂₂는?",
      "L₁₁=2,L₂₁=1,L₂₂²=5−1=4이다."
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}4&2\\\\2&5\\end{pmatrix}=LL^{\\mathsf T}\\), with \\(L\\) lower triangular and positive diagonal, what is \\(L_{22}\\)?",
      "\\(L_{11}=2,\\ L_{21}=1,\\ L_{22}^2=5-1=4\\)."
    ]
  },
  "ap.matrixsolve.q02": {
    "source": [
      "Gaussian elimination에서 부분 피벗팅을 사용하는 주된 목적은?",
      "열의 큰 원소를 피벗으로 골라 승수 크기를 제한한다.",
      "작은 피벗으로 나눌 때 생기는 수치 오차를 줄인다",
      "정확한 rank를 항상 증가시킨다",
      "모든 행렬을 대칭으로 바꾼다"
    ],
    "en": [
      "What is the main purpose of partial pivoting in Gaussian elimination?",
      "A large entry in the column is chosen as the pivot to limit the multipliers.",
      "To reduce numerical error caused by division by small pivots.",
      "To always increase the exact rank.",
      "To turn every matrix into a symmetric matrix."
    ]
  },
  "ap.matrixsolve.q03": {
    "source": [
      "A=[[2,1],[1,2]], b=(3,0)ᵀ의 해 x에서 첫 좌표는?",
      "2x₁+x₂=3, x₁+2x₂=0에서 x₁=2이다."
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\), \\(b=(3,0)^{\\mathsf T}\\), what is the first coordinate of the solution to \\(Ax=b\\)?",
      "The equations \\(2x_1+x_2=3,\\ x_1+2x_2=0\\) give \\(x_1=2\\)."
    ]
  },
  "ap.matrixsolve.q04": {
    "source": [
      "가역 n×n 행렬 A에서 행 교환 없는 LU 분해가 비영 피벗으로 가능할 필요충분조건은?",
      "각 피벗은 연속 선도 주부분행렬식의 비이다.",
      "모든 선도 주부분행렬식이 0이 아니다",
      "모든 원소가 0이 아니다",
      "모든 고유값이 양수이다"
    ],
    "en": [
      "When does an invertible \\(n\\times n\\) matrix \\(A\\) admit an LU decomposition without row exchanges and with nonzero pivots?",
      "Each pivot is a ratio of successive leading principal minors.",
      "All leading principal minors are nonzero.",
      "All entries are nonzero.",
      "All eigenvalues are positive."
    ]
  },
  "ap.leastsq.q01": {
    "source": [
      "벡터 (1,3,8)을 span{(1,1,1)}에 직교투영한다. 투영점 첫 좌표는?",
      "세 좌표의 평균은 4이다."
    ],
    "en": [
      "Orthogonally project \\((1,3,8)\\) onto \\(\\operatorname{span}\\{(1,1,1)\\}\\). What is the first coordinate of the projection?",
      "The average of the three coordinates is \\(4\\)."
    ]
  },
  "ap.leastsq.q02": {
    "source": [
      "A가 full column rank이고 thin QR 분해 A=QR일 때 최소제곱을 푸는 삼각계는?",
      "Q의 열들이 직교정규이다.",
      "Rx=Qᵀb",
      "Qx=Rb",
      "Rᵀx=Qb"
    ],
    "en": [
      "If \\(A\\) has full column rank and thin QR factorization \\(A=QR\\), which triangular system solves the least-squares problem?",
      "The columns of \\(Q\\) are orthonormal.",
      "\\(Rx=Q^{\\mathsf T}b\\)",
      "\\(Qx=Rb\\)",
      "\\(R^{\\mathsf T}x=Qb\\)"
    ]
  },
  "ap.leastsq.q03": {
    "source": [
      "A가 full column rank일 때 κ₂(AᵀA)와 κ₂(A)의 관계는?",
      "AᵀA의 고유값은 A의 특잇값 제곱이다.",
      "κ₂(AᵀA)=κ₂(A)²",
      "항상 동일",
      "κ₂(AᵀA)=1"
    ],
    "en": [
      "If \\(A\\) has full column rank, how are \\(\\kappa_2(A^{\\mathsf T}A)\\) and \\(\\kappa_2(A)\\) related?",
      "The eigenvalues of \\(A^{\\mathsf T}A\\) are the squared singular values of \\(A\\).",
      "\\(\\kappa_2(A^{\\mathsf T}A)=\\kappa_2(A)^2\\)",
      "They are always equal.",
      "\\(\\kappa_2(A^{\\mathsf T}A)=1\\)"
    ]
  },
  "ap.leastsq.q04": {
    "source": [
      "점 (0,1),(1,2),(2,6)에 최소제곱 직선 y=a+bx를 적합한다. 기울기 b는?",
      "평균 x=1이고 Σ(x−1)y=5, Σ(x−1)²=2이다."
    ],
    "en": [
      "Fit the least-squares line \\(y=a+bx\\) to \\((0,1),(1,2),(2,6)\\). What is \\(b\\)?",
      "The mean of \\(x\\) is \\(1\\), and \\(\\sum(x-1)y=5,\\ \\sum(x-1)^2=2\\)."
    ]
  },
  "ap.ode.q01": {
    "source": [
      "y'=−2y, y₀=1, h=1/4에서 명시적 Euler 두 step 후 y₂는?",
      "매 step 배율은 1−2h=1/2이다."
    ],
    "en": [
      "For \\(y'=-2y\\), \\(y_0=1\\), and \\(h=1/4\\), what is \\(y_2\\) after two explicit Euler steps?",
      "Each step multiplies the value by \\(1-2h=1/2\\)."
    ]
  },
  "ap.ode.q02": {
    "source": [
      "y'=−3y, y₀=1, h=1에서 후진 Euler 한 step의 값은?",
      "y₁=1−3y₁이다."
    ],
    "en": [
      "For \\(y'=-3y\\), \\(y_0=1\\), and \\(h=1\\), what is the value after one backward Euler step?",
      "\\(y_1=1-3y_1\\)."
    ]
  },
  "ap.ode.q03": {
    "source": [
      "시험방정식 y'=λy에서 Re λ<0일 때 후진 Euler의 절대 안정성은?",
      "증폭인자 1/(1−hλ)의 절댓값은 1 미만이다.",
      "모든 h>0에서 안정",
      "h가 충분히 크면 항상 불안정",
      "λ가 순허수일 때만 안정"
    ],
    "en": [
      "For the test equation \\(y'=\\lambda y\\) with \\(\\operatorname{Re}\\lambda<0\\), what is the absolute stability of backward Euler?",
      "The absolute value of the amplification factor \\(1/(1-h\\lambda)\\) is less than \\(1\\).",
      "Stable for every \\(h>0\\).",
      "Always unstable for sufficiently large \\(h\\).",
      "Stable only for purely imaginary \\(\\lambda\\)."
    ]
  },
  "ap.ode.q04": {
    "source": [
      "명시적 Euler의 y'=−4y에 대한 엄격한 절대 안정 조건은?",
      "증폭인자 1−4h의 절댓값이 1 미만이다.",
      "0<h<1/2",
      "h>1/2",
      "h=1"
    ],
    "en": [
      "What is the strict absolute stability condition for explicit Euler on \\(y'=-4y\\)?",
      "The amplification factor \\(1-4h\\) must have absolute value less than \\(1\\).",
      "\\(0<h<1/2\\)",
      "\\(h>1/2\\)",
      "\\(h=1\\)"
    ]
  },
  "ap.fdm.q01": {
    "source": [
      "f(x)=x⁴에서 x=0,h=1의 중심 2차 차분값은?",
      "1+1−0=2이다."
    ],
    "en": [
      "What is the centered second finite difference of \\(f(x)=x^4\\) at \\(x=0\\) with \\(h=1\\)?",
      "\\(1+1-0=2\\)."
    ]
  },
  "ap.fdm.q02": {
    "source": [
      "1차원 열방정식 u_t=u_xx의 표준 FTCS에서 Δx=1/2일 때 von Neumann 안정성을 위한 최대 Δt는?",
      "확산수 Δt/(Δx)²가 1/2 이하여야 한다."
    ],
    "en": [
      "For the standard FTCS scheme for \\(u_t=u_{xx}\\) with \\(\\Delta x=1/2\\), what is the largest \\(\\Delta t\\) allowed by von Neumann stability?",
      "The diffusion number \\(\\Delta t/(\\Delta x)^2\\) must be at most \\(1/2\\)."
    ]
  },
  "ap.fdm.q03": {
    "source": [
      "Lax 등가 정리에서 잘 설정된 선형 초기값 문제에 대한 일관된 차분법의 수렴성과 동치인 것은?",
      "일관성과 안정성이 수렴을 보장한다.",
      "안정성",
      "격자 대칭성",
      "오차가 항상 정확히 0"
    ],
    "en": [
      "By the Lax equivalence theorem, what is equivalent to convergence of a consistent finite difference scheme for a well-posed linear initial value problem?",
      "Consistency and stability imply convergence.",
      "Stability.",
      "Grid symmetry.",
      "The error is always exactly zero."
    ]
  },
  "ap.fdm.q04": {
    "source": [
      "−u''=0, 양 끝점 u₀=1,u₃=7이고 내부점에 중심차분을 적용한다. u₂는?",
      "내부점은 이웃 평균이므로 1,3,5,7이다."
    ],
    "en": [
      "Apply centered differences to \\(-u''=0\\) with endpoint values \\(u_0=1,\\ u_3=7\\). What is \\(u_2\\)?",
      "Each interior value is the average of its neighbors, giving \\(1,3,5,7\\)."
    ]
  },
  "ap.entropy.q01": {
    "source": [
      "확률 (1/2,1/4,1/8,1/8)의 base-2 entropy에 4를 곱한 값은?",
      "H=1/2+1/2+3/8+3/8=7/4이다."
    ],
    "en": [
      "What is four times the base-2 entropy of the probability vector \\((1/2,1/4,1/8,1/8)\\)?",
      "\\(H=1/2+1/2+3/8+3/8=7/4\\)."
    ]
  },
  "ap.entropy.q02": {
    "source": [
      "X가 8개 값에서 균등하고 Y=X이면 I(X;Y)는 몇 bit인가?",
      "H(X|Y)=0이고 H(X)=3이다."
    ],
    "en": [
      "If \\(X\\) is uniform on eight values and \\(Y=X\\), how many bits is \\(I(X;Y)\\)?",
      "The conditional entropy is zero and \\(H(X)=3\\)."
    ]
  },
  "ap.entropy.q03": {
    "source": [
      "독립인 유한 이산확률변수 X,Y의 joint entropy는?",
      "연쇄법칙과 독립성을 쓴다.",
      "H(X)+H(Y)",
      "H(X)H(Y)",
      "max(H(X),H(Y))"
    ],
    "en": [
      "What is the joint entropy of independent finite discrete random variables \\(X,Y\\)?",
      "Use the chain rule and independence.",
      "\\(H(X)+H(Y)\\)",
      "\\(H(X)H(Y)\\)",
      "\\(\\max(H(X),H(Y))\\)"
    ]
  },
  "ap.entropy.q04": {
    "source": [
      "유한 표본공간에서 D(P||Q)=0의 필요충분조건은?",
      "Gibbs 부등식의 등호 조건이다.",
      "P=Q",
      "P와 Q가 독립",
      "P가 균등"
    ],
    "en": [
      "On a finite sample space, when is the divergence \\(D(P\\Vert Q)\\) zero?",
      "This is the equality condition in Gibbs' inequality.",
      "\\(P=Q\\)",
      "\\(P\\) and \\(Q\\) are independent.",
      "\\(P\\) is uniform."
    ]
  },
  "ap.channel.q01": {
    "source": [
      "binary erasure channel의 erasure 확률이 1/4이면 capacity는 몇 bit/use인가?",
      "C=1−ε이다."
    ],
    "en": [
      "What is the capacity in bits per use of a binary erasure channel with erasure probability \\(1/4\\)?",
      "\\(C=1-\\varepsilon\\)."
    ]
  },
  "ap.channel.q02": {
    "source": [
      "binary symmetric channel의 crossover 확률이 1/2이면 capacity는?",
      "출력은 입력과 독립이다."
    ],
    "en": [
      "What is the capacity of a binary symmetric channel with crossover probability \\(1/2\\)?",
      "The output is independent of the input."
    ]
  },
  "ap.channel.q03": {
    "source": [
      "Markov chain X→Y→Z의 데이터 처리 부등식은?",
      "추가 처리로 원래 변수에 관한 정보가 늘지 않는다.",
      "I(X;Z)≤I(X;Y)",
      "I(X;Z)≥I(X;Y)",
      "I(X;Z)=H(X) 항상"
    ],
    "en": [
      "What is the data processing inequality for a Markov chain \\(X\\to Y\\to Z\\)?",
      "Further processing cannot increase information about the original variable.",
      "\\(I(X;Z)\\le I(X;Y)\\)",
      "\\(I(X;Z)\\ge I(X;Y)\\)",
      "\\(I(X;Z)=H(X)\\) always"
    ]
  },
  "ap.channel.q04": {
    "source": [
      "잡음 없는 16진 입력·출력 채널의 capacity는 몇 bit/use인가?",
      "균등 입력에서 log₂16=4이다."
    ],
    "en": [
      "What is the capacity in bits per use of a noiseless channel with sixteen input and output symbols?",
      "Uniform input gives \\(\\log_2 16=4\\)."
    ]
  },
  "ap.sourcecode.q01": {
    "source": [
      "이진 코드 길이 (1,2,2,3)가 prefix code에 가능한가?",
      "Kraft 합은 9/8이다.",
      "불가능",
      "가능하며 완전하다",
      "항상 길이를 유지해 가능"
    ],
    "en": [
      "Can a binary prefix code have codeword lengths \\((1,2,2,3)\\)?",
      "The Kraft sum is \\(9/8\\).",
      "Impossible.",
      "Possible and complete.",
      "Always possible with those lengths."
    ]
  },
  "ap.sourcecode.q02": {
    "source": [
      "확률 (1/2,1/4,1/4)의 기호에 코드 0,10,11을 부여한다. 평균 길이는?",
      "1/2·1+1/4·2+1/4·2=3/2이다."
    ],
    "en": [
      "Assign codewords \\(0,10,11\\) to symbols with probabilities \\((1/2,1/4,1/4)\\). What is the expected length?",
      "\\((1/2)\\cdot1+(1/4)\\cdot2+(1/4)\\cdot2=3/2\\)."
    ]
  },
  "ap.sourcecode.q03": {
    "source": [
      "유한 기호원에서 Huffman 코딩이 최소화하는 것은?",
      "두 최소확률 기호의 결합을 반복하는 최적 탐욕 알고리즘이다.",
      "이진 prefix code 중 기대 코드 길이",
      "항상 최대 코드 길이",
      "기호 entropy 자체"
    ],
    "en": [
      "What does Huffman coding minimize for a finite source?",
      "It is an optimal greedy algorithm that repeatedly combines the two least probable symbols.",
      "Expected codeword length among binary prefix codes.",
      "Always the maximum codeword length.",
      "The entropy of the source itself."
    ]
  },
  "ap.sourcecode.q04": {
    "source": [
      "기호 확률 (1/3,1/3,1/3)인 기호원에서 단일 기호의 최적 이진 prefix code 평균 길이는 entropy와 어떤 관계인가?",
      "최적 길이는 (1,2,2)로 평균 5/3>log₂3이다.",
      "엄격히 크다",
      "같다",
      "작다"
    ],
    "en": [
      "For a source with three equiprobable symbols, how does the optimal binary prefix code's expected length for individual symbols compare with entropy?",
      "The optimal lengths are \\((1,2,2)\\), so the mean is \\(5/3>\\log_2 3\\).",
      "Strictly greater.",
      "Equal.",
      "Smaller."
    ]
  },
  "ap.estimation.q01": {
    "source": [
      "독립 동일분포 X₁,…,X₈의 분산이 6이면 표본평균의 분산은?",
      "독립성으로 Var(X̄)=6/8이다."
    ],
    "en": [
      "If iid random variables \\(X_1,\\dots,X_8\\) have variance \\(6\\), what is the variance of the sample mean?",
      "Independence gives \\(\\operatorname{Var}(\\bar X)=6/8\\)."
    ]
  },
  "ap.estimation.q02": {
    "source": [
      "Bernoulli(p) 독립표본 (1,1,0,1,0)의 p에 대한 최대우도추정량은?",
      "우도 최댓값은 성공 비율에서 얻어진다."
    ],
    "en": [
      "What is the maximum likelihood estimate of \\(p\\) from independent Bernoulli observations \\((1,1,0,1,0)\\)?",
      "The likelihood is maximized at the observed proportion of successes."
    ]
  },
  "ap.estimation.q03": {
    "source": [
      "충분통계량 S와 제곱적분 가능한 불편추정량 T에 대해 E[T|S]는?",
      "반복 기댓값과 총분산 법칙을 쓴다.",
      "불편성을 유지하며 분산이 증가하지 않는다",
      "반드시 분산 0이다",
      "항상 편향이 크다"
    ],
    "en": [
      "Given a sufficient statistic \\(S\\) and a square-integrable unbiased estimator \\(T\\), what is true of the conditional expectation of \\(T\\) given \\(S\\)?",
      "Use iterated expectation and the law of total variance.",
      "It remains unbiased, and its variance does not increase.",
      "Its variance must be zero.",
      "It always has larger bias."
    ]
  },
  "ap.estimation.q04": {
    "source": [
      "N(θ,1) 독립표본 4개에서 정칙 불편추정량의 Cramér–Rao 분산 하한은?",
      "각 관측 정보량 1의 합은 4이다."
    ],
    "en": [
      "For four iid \\(N(\\theta,1)\\) observations, what is the Cramér–Rao variance lower bound for a regular unbiased estimator?",
      "The total Fisher information is \\(4\\), since each observation contributes \\(1\\)."
    ]
  },
  "ap.testing.q01": {
    "source": [
      "검정이 대립가설에서 기각확률 0.85를 가지면 그 점의 제2종 오류 확률은?",
      "1−0.85=0.15이다."
    ],
    "en": [
      "A test has rejection probability \\(0.85\\) at an alternative parameter value. What is its type II error probability there?",
      "\\(1-0.85=0.15\\)."
    ]
  },
  "ap.testing.q02": {
    "source": [
      "5개 가설의 가족별 오류율을 0.05 이하로 제한하는 Bonferroni 개별 유의수준은?",
      "합집합 상계로 0.05/5=0.01이다."
    ],
    "en": [
      "What individual Bonferroni significance level controls the familywise error rate at \\(0.05\\) for five hypotheses?",
      "The union bound gives \\(0.05/5=0.01\\)."
    ]
  },
  "ap.testing.q03": {
    "source": [
      "단순 귀무가설과 단순 대립가설의 고정 수준에서 Neyman–Pearson 보조정리가 제시하는 최강력 검정은?",
      "대립 대 귀무 우도비가 큰 관측을 우선 기각한다.",
      "우도비 검정(필요시 무작위화)",
      "항상 양측 t 검정",
      "표본 중앙값만 사용"
    ],
    "en": [
      "What most powerful test does the Neyman–Pearson lemma prescribe at a fixed level for a simple null versus a simple alternative?",
      "Reject observations with large alternative-to-null likelihood ratio first.",
      "A likelihood-ratio test, randomized if necessary.",
      "Always a two-sided t-test.",
      "A test using only the sample median."
    ]
  },
  "ap.testing.q04": {
    "source": [
      "p-value 0.03 자체가 의미하지 않는 것은?",
      "p-value는 가설의 사후확률이 아니다.",
      "귀무가설이 참일 사후확률이 0.03이다",
      "유효한 p-value라면 0.05 수준에서 기각 가능",
      "관측된 검정통계량에 의존하는 수치이다"
    ],
    "en": [
      "What does a p-value of \\(0.03\\) NOT imply?",
      "A p-value is not the posterior probability of a hypothesis.",
      "The posterior probability that the null hypothesis is true is \\(0.03\\).",
      "With a valid p-value, rejection at level \\(0.05\\) is possible.",
      "It is a number depending on the observed test statistic."
    ]
  },
  "ap.asympt.q01": {
    "source": [
      "√n(Tₙ−2)⇒N(0,3), g(t)=t²일 때 √n(g(Tₙ)−4)의 점근분산은?",
      "g'(2)=4이므로 4²·3=48이다."
    ],
    "en": [
      "If \\(\\sqrt n(T_n-2)\\Rightarrow N(0,3)\\) and \\(g(t)=t^2\\), what is the asymptotic variance of \\(\\sqrt n(g(T_n)-4)\\)?",
      "Since \\(g'(2)=4\\), the variance is \\(4^2\\cdot3=48\\)."
    ]
  },
  "ap.asympt.q02": {
    "source": [
      "Xₙ⇒N(0,1), Yₙ→P 2이면 Xₙ+Yₙ의 극한분포는?",
      "Slutsky 정리에 의해 상수만큼 이동한다.",
      "N(2,1)",
      "N(0,3)",
      "N(0,1)"
    ],
    "en": [
      "If \\(X_n\\Rightarrow N(0,1)\\) and \\(Y_n\\to2\\) in probability, what is the limiting distribution of \\(X_n+Y_n\\)?",
      "Slutsky's theorem shifts the distribution by the constant.",
      "\\(N(2,1)\\)",
      "\\(N(0,3)\\)",
      "\\(N(0,1)\\)"
    ]
  },
  "ap.asympt.q03": {
    "source": [
      "√n Tₙ⇒N(0,1)이고 g(t)=t²이면 n g(Tₙ)의 극한분포는?",
      "연속사상 정리를 √n Tₙ의 제곱에 적용한다.",
      "자유도 1인 χ² 분포",
      "N(0,1)",
      "상수 0"
    ],
    "en": [
      "If \\(\\sqrt n T_n\\Rightarrow N(0,1)\\) and \\(g(t)=t^2\\), what is the limiting distribution of \\(ng(T_n)\\)?",
      "Apply the continuous mapping theorem to the square of \\(\\sqrt n T_n\\).",
      "Chi-square distribution with one degree of freedom.",
      "\\(N(0,1)\\)",
      "The constant \\(0\\)."
    ]
  },
  "ap.asympt.q04": {
    "source": [
      "√n(Tₙ−1)⇒N(0,4), g(t)=3t+2일 때 √n(g(Tₙ)−5)의 점근분산은?",
      "기울기 제곱 9를 4에 곱한다."
    ],
    "en": [
      "If \\(\\sqrt n(T_n-1)\\Rightarrow N(0,4)\\) and \\(g(t)=3t+2\\), what is the asymptotic variance of \\(\\sqrt n(g(T_n)-5)\\)?",
      "Multiply \\(4\\) by the squared slope \\(9\\)."
    ]
  },
  "ap.decision.q01": {
    "source": [
      "두 모수에서 결정규칙 A의 risk가 (2,7), B가 (4,4)이고 선택지가 A,B 두 개뿐이다. minimax risk는?",
      "최대 위험은 각각 7과 4이다."
    ],
    "en": [
      "Decision rules \\(A,B\\) have risks \\((2,7),(4,4)\\) at two parameter values, and only these two rules are available. What is the minimax risk?",
      "Their maximum risks are \\(7\\) and \\(4\\), respectively."
    ]
  },
  "ap.decision.q02": {
    "source": [
      "θ의 사후분포가 0에 1/4, 2에 3/4의 확률을 갖는다. 제곱오차 손실에서 Bayes 행동은?",
      "사후평균이 사후 기대 제곱오차를 최소화한다."
    ],
    "en": [
      "The posterior distribution of \\(\\theta\\) assigns probabilities \\(1/4,3/4\\) to \\(0,2\\), respectively. What is the Bayes action under squared-error loss?",
      "The posterior mean minimizes posterior expected squared error."
    ]
  },
  "ap.decision.q03": {
    "source": [
      "추정량 T의 평균제곱오차(MSE)는 어떻게 분해되는가?",
      "E[(T−θ)²]를 E[T] 중심으로 전개한다.",
      "분산 + 편향의 제곱",
      "분산 − 편향의 제곱",
      "표준편차 + 편향"
    ],
    "en": [
      "How does the mean squared error of an estimator \\(T\\) decompose?",
      "Expand \\(E[(T-\\theta)^2]\\) around \\(E[T]\\).",
      "Variance plus squared bias.",
      "Variance minus squared bias.",
      "Standard deviation plus bias."
    ]
  },
  "ap.decision.q04": {
    "source": [
      "두 모수에서 A의 위험이 (2,6)이다. 균등 사전확률에 대한 A의 Bayes risk는?",
      "(2+6)/2=4이다."
    ],
    "en": [
      "A rule has risks \\((2,6)\\) at two parameter values. What is its Bayes risk under a uniform prior?",
      "\\((2+6)/2=4\\)."
    ]
  },
  "ap.lowerbound.q01": {
    "source": [
      "두 확률분포 P,Q의 total variation이 0이면?",
      "TV=0은 두 측도가 동일하다는 의미이다.",
      "모든 검정의 두 분포 하 기각확률이 같다",
      "완벽히 구별 가능하다",
      "KL divergence가 반드시 무한대다"
    ],
    "en": [
      "What follows if the total variation distance between distributions \\(P,Q\\) is zero?",
      "Zero total variation means the two measures are identical.",
      "Every test has equal rejection probabilities under the two distributions.",
      "They can be perfectly distinguished.",
      "Their KL divergence must be infinite."
    ]
  },
  "ap.lowerbound.q02": {
    "source": [
      "두 단순가설의 total variation 거리가 1/4이다. 동일 사전확률로 최적 검정할 때 평균 오류 확률은?",
      "최소 오류는 (1−TV)/2=3/8이다."
    ],
    "en": [
      "Two simple hypotheses have total variation distance \\(1/4\\). Under equal priors, what is the average error probability of an optimal test?",
      "The minimum error is \\((1-\\mathrm{TV})/2=3/8\\)."
    ]
  },
  "ap.lowerbound.q03": {
    "source": [
      "Le Cam 두 점 방법에서 두 모수의 거리와 두 분포의 TV에 대한 바람직한 조합은?",
      "모수 차이는 손실을 만들고 분포 유사성은 구분을 어렵게 한다.",
      "모수는 멀고 TV는 작다",
      "모수와 TV 모두 0",
      "모수는 같고 TV는 1"
    ],
    "en": [
      "In Le Cam's two-point method, what is a useful combination of parameter distance and total variation distance?",
      "Parameter separation produces loss, while distributional similarity makes discrimination difficult.",
      "The parameters are far apart and total variation is small.",
      "Both distances are zero.",
      "The parameters coincide and total variation is one."
    ]
  },
  "ap.lowerbound.q04": {
    "source": [
      "P,Q의 KL divergence D(P||Q)가 0이면 두 분포의 TV는?",
      "Pinsker 부등식 또는 KL 등호 조건으로 TV=0이다.",
      "0",
      "1",
      "무한대"
    ],
    "en": [
      "If the KL divergence \\(D(P\\Vert Q)=0\\), what is the total variation distance?",
      "Pinsker's inequality or the equality condition for KL divergence gives zero.",
      "\\(0\\)",
      "\\(1\\)",
      "Infinity."
    ]
  },
  "ap.hamilton.q01": {
    "source": [
      "H(q,p)=p²/2+2q²에서 (q,p)=(3,1)일 때 p'는?",
      "p'=−∂H/∂q=−4q이다."
    ],
    "en": [
      "For \\(H(q,p)=p^2/2+2q^2\\), what is \\(p'\\) at \\((q,p)=(3,1)\\)?",
      "\\(p'=-\\partial H/\\partial q=-4q\\)."
    ]
  },
  "ap.hamilton.q02": {
    "source": [
      "H=p²/2+9q²/2인 조화진동자의 각진동수는?",
      "q''=−9q이다."
    ],
    "en": [
      "What is the angular frequency of the harmonic oscillator with \\(H=p^2/2+9q^2/2\\)?",
      "\\(q''=-9q\\)."
    ]
  },
  "ap.hamilton.q03": {
    "source": [
      "시간독립 Hamiltonian의 정준 흐름에서 H가 보존되는 이유는?",
      "Poisson bracket의 반대칭성을 쓴다.",
      "dH/dt={H,H}=0",
      "q와 p가 각각 일정",
      "모든 정준변환이 항등변환"
    ],
    "en": [
      "Why is a time-independent Hamiltonian conserved by its canonical flow?",
      "Use antisymmetry of the Poisson bracket.",
      "\\(dH/dt=\\{H,H\\}=0\\)",
      "Both \\(q\\) and \\(p\\) are constant.",
      "Every canonical transformation is the identity."
    ]
  },
  "ap.hamilton.q04": {
    "source": [
      "Poisson bracket {f,g}=f_q g_p−f_p g_q에서 {q²,p²}의 (q,p)=(2,3)에서 값은?",
      "4qp=24이다."
    ],
    "en": [
      "With Poisson bracket \\(\\{f,g\\}=f_qg_p-f_pg_q\\), what is \\(\\{q^2,p^2\\}\\) at \\((q,p)=(2,3)\\)?",
      "\\(4qp=24\\)."
    ]
  },
  "ap.quantum.q01": {
    "source": [
      "정규화 상태 ψ=(3/5,4/5)ᵀ에서 첫 표준기저 상태의 측정 확률은?",
      "Born 규칙에 따라 진폭 절댓값의 제곱이다."
    ],
    "en": [
      "For the normalized state \\(\\psi=(3/5,4/5)^{\\mathsf T}\\), what is the probability of measuring the first standard basis state?",
      "The Born rule gives the squared magnitude of the amplitude."
    ]
  },
  "ap.quantum.q02": {
    "source": [
      "상태 ψ=(1/√2,1/√2)ᵀ와 관측량 A=diag(1,7)의 기댓값은?",
      "(1+7)/2=4이다."
    ],
    "en": [
      "For state \\(\\psi=(1/\\sqrt2,1/\\sqrt2)^{\\mathsf T}\\) and observable \\(A=\\operatorname{diag}(1,7)\\), what is the expectation?",
      "\\((1+7)/2=4\\)."
    ]
  },
  "ap.quantum.q03": {
    "source": [
      "시간독립 자기수반 H에 의해 U(t)=exp(−itH)가 정의될 때 보존되는 것은?",
      "스펙트럼 정리에 의해 U(t)는 unitary이다.",
      "상태의 Hilbert norm",
      "모든 관측량의 기댓값",
      "항상 모든 상태의 방향"
    ],
    "en": [
      "If \\(U(t)=\\exp(-itH)\\) for a time-independent self-adjoint \\(H\\), what is conserved?",
      "The spectral theorem makes \\(U(t)\\) unitary.",
      "The Hilbert norm of the state.",
      "The expectation of every observable.",
      "The direction of every state, always."
    ]
  },
  "ap.quantum.q04": {
    "source": [
      "서로 교환하는 유한차원 Hermitian 행렬 두 개의 성질은?",
      "각 고유공간은 다른 행렬에 대해 불변이다.",
      "공통 직교정규 고유기저가 존재",
      "반드시 같은 고유값",
      "항상 둘 다 스칼라 행렬"
    ],
    "en": [
      "What is true of two commuting finite-dimensional Hermitian matrices?",
      "Each eigenspace is invariant under the other matrix.",
      "They admit a common orthonormal eigenbasis.",
      "They must have the same eigenvalues.",
      "Both are always scalar matrices."
    ]
  },
  "ap.forms.q01": {
    "source": [
      "R²의 1-form α=x² dy−y dx에 대해 dα의 dx∧dy 계수를 x=2에서 계산하면?",
      "dα=(2x+1)dx∧dy이다."
    ],
    "en": [
      "For the 1-form \\(\\alpha=x^2\\,dy-y\\,dx\\) on \\(\\mathbb R^2\\), what is the coefficient of \\(dx\\wedge dy\\) in \\(d\\alpha\\) at \\(x=2\\)?",
      "\\(d\\alpha=(2x+1)\\,dx\\wedge dy\\)."
    ]
  },
  "ap.forms.q02": {
    "source": [
      "R²에서 α=y dx+x dy는 어떤 함수의 외미분인가?",
      "d(xy)=y dx+x dy이다.",
      "xy",
      "x²+y²",
      "x−y"
    ],
    "en": [
      "On \\(\\mathbb R^2\\), the form \\(\\alpha=y\\,dx+x\\,dy\\) is the exterior derivative of which function?",
      "\\(d(xy)=y\\,dx+x\\,dy\\).",
      "\\(xy\\)",
      "\\(x^2+y^2\\)",
      "\\(x-y\\)"
    ]
  },
  "ap.forms.q03": {
    "source": [
      "닫힌 1-form이 모든 점에서 국소적으로 exact이면 전역적으로도 반드시 exact인가?",
      "S¹에 적분이 0이 아닌 닫힌 1-form이 있다.",
      "아니다",
      "그렇다",
      "모든 다양체에서 H¹=0이다"
    ],
    "en": [
      "If a closed 1-form is locally exact at every point, must it be globally exact?",
      "There is a closed 1-form on \\(S^1\\) with nonzero integral.",
      "No.",
      "Yes.",
      "\\(H^1=0\\) for every manifold."
    ]
  },
  "ap.forms.q04": {
    "source": [
      "단위 정사각형의 반시계방향 경계에서 α=x dy의 선적분은?",
      "Stokes 정리로 ∫ dx∧dy=1이다."
    ],
    "en": [
      "What is the line integral of \\(\\alpha=x\\,dy\\) around the counterclockwise boundary of the unit square?",
      "Stokes' theorem gives \\(\\int dx\\wedge dy=1\\)."
    ]
  },
  "ap.eigen.q01": {
    "source": [
      "A=diag(−2,4), x=(1,1)ᵀ의 Rayleigh quotient는?",
      "(−2+4)/2=1이다."
    ],
    "en": [
      "What is the Rayleigh quotient of \\(A=\\operatorname{diag}(-2,4)\\) at \\(x=(1,1)^{\\mathsf T}\\)?",
      "\\((-2+4)/2=1\\)."
    ]
  },
  "ap.eigen.q02": {
    "source": [
      "A=[[5,2],[2,5]]의 최소 고유값은?",
      "(1,−1)ᵀ에 대응하는 값은 5−2이다."
    ],
    "en": [
      "What is the smallest eigenvalue of \\(A=\\begin{pmatrix}5&2\\\\2&5\\end{pmatrix}\\)?",
      "The eigenvalue corresponding to \\((1,-1)^{\\mathsf T}\\) is \\(5-2\\)."
    ]
  },
  "ap.eigen.q03": {
    "source": [
      "실수 대칭행렬의 최대 고유값의 변분 특성은?",
      "최대 고유벡터가 상계를 달성한다.",
      "단위구면에서 xᵀAx의 최대값",
      "단위구면에서 xᵀAx의 최소값",
      "모든 x에서 xᵀAx의 평균"
    ],
    "en": [
      "What is the variational characterization of the largest eigenvalue of a real symmetric matrix \\(A\\)?",
      "An eigenvector for the largest eigenvalue attains the upper bound.",
      "The maximum of \\(x^{\\mathsf T}Ax\\) on the unit sphere.",
      "The minimum of \\(x^{\\mathsf T}Ax\\) on the unit sphere.",
      "The average of \\(x^{\\mathsf T}Ax\\) over all \\(x\\)."
    ]
  },
  "ap.eigen.q04": {
    "source": [
      "실수 대칭행렬의 최소 고유값이 양수라는 조건과 동치인 것은?",
      "직교 고유기저에서 이차형식을 전개한다.",
      "모든 비영 x에 대해 xᵀAx>0",
      "모든 행렬 원소가 양수",
      "모든 행렬 원소가 0이 아님"
    ],
    "en": [
      "Which condition is equivalent to positivity of the smallest eigenvalue of a real symmetric matrix \\(A\\)?",
      "Expand the quadratic form in an orthonormal eigenbasis.",
      "\\(x^{\\mathsf T}Ax>0\\) for every nonzero \\(x\\).",
      "All entries of \\(A\\) are positive.",
      "All entries of \\(A\\) are nonzero."
    ]
  }
});
