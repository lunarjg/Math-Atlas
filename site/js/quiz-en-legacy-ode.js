// English presentation for earlier ode questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ode-bifurcate.legacy-1": {
    "source": [
      "x′=μ−x²에서 μ가 음수에서 양수로 바뀌면?",
      "μ<0에서는 평형이 없고, μ=0에서는 하나, μ>0에서는 x=±√μ 두 개가 존재하는 saddle-node bifurcation이다.",
      "평형 두 개가 생긴다",
      "모든 해가 주기화된다",
      "평형 두 개가 사라진다"
    ],
    "en": [
      "For \\(x'=\\mu-x^2\\), what happens when \\(\\mu\\) changes from negative to positive?",
      "There are no equilibria for \\(\\mu<0\\), one for \\(\\mu=0\\), and two, \\(x=\\pm\\sqrt\\mu\\), for \\(\\mu>0\\). This is a saddle-node bifurcation.",
      "Two equilibria appear.",
      "All solutions become periodic.",
      "Two equilibria disappear."
    ]
  },
  "ode-bifurcate.legacy-2": {
    "source": [
      "x′=μx−x²의 평형 가지는?",
      "x(μ−x)=0이며 두 가지는 μ=0에서 안정성을 교환한다.",
      "x=0과 x=μ",
      "x=±√μ",
      "x=μ² 하나"
    ],
    "en": [
      "What are the equilibrium branches of \\(x'=\\mu x-x^2\\)?",
      "We have \\(x(\\mu-x)=0\\), and the two branches exchange stability at \\(\\mu=0\\).",
      "\\(x=0\\) and \\(x=\\mu\\)",
      "\\(x=\\pm\\sqrt\\mu\\)",
      "Only \\(x=\\mu^2\\)"
    ]
  },
  "ode-bifurcate.legacy-3": {
    "source": [
      "x′=μx−x³에서 μ>0일 때 안정한 평형은?",
      "비영 평형의 도함수는 μ−3μ=−2μ이다.",
      "±√μ",
      "0만",
      "모든 실수"
    ],
    "en": [
      "For \\(x'=\\mu x-x^3\\), which equilibria are stable when \\(\\mu>0\\)?",
      "The derivative at each nonzero equilibrium is \\(\\mu-3\\mu=-2\\mu\\).",
      "\\(\\pm\\sqrt\\mu\\)",
      "Only 0",
      "All real numbers"
    ]
  },
  "ode-bifurcate.legacy-4": {
    "source": [
      "x′=μ+x²의 두 평형(μ<0) 중 안정한 것은?",
      "도함수 2x가 음수인 쪽이 안정하다.",
      "음의 평형",
      "양의 평형",
      "둘 다 안정"
    ],
    "en": [
      "Of the two equilibria of \\(x'=\\mu+x^2\\) for \\(\\mu<0\\), which is stable?",
      "The equilibrium at which the derivative \\(2x\\) is negative is stable.",
      "The negative equilibrium",
      "The positive equilibrium",
      "Both are stable."
    ]
  },
  "ode-bifurcate.legacy-5": {
    "source": [
      "분기값을 찾을 때 스칼라 평형 f(x,μ)=0과 함께 검사하는 퇴화 조건은?",
      "평형해 가지가 갈라지거나 충돌할 때 선형화가 쌍곡성을 잃을 수 있다.",
      "∂f/∂x=0",
      "∂f/∂μ=1",
      "항상 x=μ"
    ],
    "en": [
      "When locating a bifurcation value, what degeneracy condition is checked alongside the scalar equilibrium equation \\(f(x,\\mu)=0\\)?",
      "When equilibrium branches split or collide, the linearization may lose hyperbolicity.",
      "\\(\\partial f/\\partial x=0\\)",
      "\\(\\partial f/\\partial\\mu=1\\)",
      "Always \\(x=\\mu\\)"
    ]
  },
  "ode-bio.legacy-1": {
    "source": [
      "로트카–볼테라 식 x′=x(a−by), y′=y(−c+dx)에서 양의 공존 평형은? (계수는 양수)",
      "각 괄호를 0으로 둔다.",
      "(c/d,a/b)",
      "(a/b,c/d)",
      "(a/d,c/b)"
    ],
    "en": [
      "For the Lotka–Volterra system \\(x'=x(a-by),\\ y'=y(-c+dx)\\), what is the positive coexistence equilibrium when all coefficients are positive?",
      "Set each parenthesized factor equal to zero.",
      "\\((c/d,a/b)\\)",
      "\\((a/b,c/d)\\)",
      "\\((a/d,c/b)\\)"
    ]
  },
  "ode-bio.legacy-2": {
    "source": [
      "포식자가 없는 로트카–볼테라 계에서 먹이 x′=ax, a>0의 시간 거동은?",
      "해는 x(0)e^(at)이다.",
      "지수 성장",
      "선형 성장",
      "유한한 수용량 도달"
    ],
    "en": [
      "In the absence of predators, how does the prey population governed by \\(x'=ax,\\ a>0\\) in a Lotka–Volterra system evolve?",
      "The solution is \\(x(0)e^{at}\\).",
      "Exponential growth",
      "Linear growth",
      "Convergence to a finite carrying capacity"
    ]
  },
  "ode-bio.legacy-3": {
    "source": [
      "SIR 모형 I′=(βS−γ)I에서 I>0인 초기에 감염자 수가 늘 조건은?",
      "감염 유입률이 회복률보다 커야 한다.",
      "βS>γ",
      "βS<γ",
      "S=0"
    ],
    "en": [
      "In the SIR model \\(I'=(\\beta S-\\gamma)I\\), what condition ensures that the infected population initially increases when \\(I>0\\)?",
      "The infection inflow rate must exceed the recovery rate.",
      "\\(\\beta S>\\gamma\\)",
      "\\(\\beta S<\\gamma\\)",
      "\\(S=0\\)"
    ]
  },
  "ode-bio.legacy-4": {
    "source": [
      "경쟁모형 x′=x(1−x−αy)에서 x>0일 때 다른 종 y가 증가하면 x′는? (α>0)",
      "편도함수는 −αx이다.",
      "감소한다",
      "증가한다",
      "변하지 않는다"
    ],
    "en": [
      "In the competition model \\(x'=x(1-x-\\alpha y)\\), how does \\(x'\\) change as the other species \\(y\\) increases, assuming \\(x>0,\\alpha>0\\)?",
      "The partial derivative is \\(-\\alpha x\\).",
      "It decreases.",
      "It increases.",
      "It remains unchanged."
    ]
  },
  "ode-bio.legacy-5": {
    "source": [
      "로지스틱 식 P′=rP(1−P/K)에서 한 순간의 개체수 증가량이 최대가 되는 P는? (r,K>0)",
      "아래로 열린 이차식의 꼭짓점을 찾는다.",
      "K/2",
      "K",
      "K/4"
    ],
    "en": [
      "For the logistic equation \\(P'=rP(1-P/K)\\), at what population \\(P\\) is the instantaneous growth rate maximized, assuming \\(r,K>0\\)?",
      "Find the vertex of the downward-opening quadratic.",
      "\\(K/2\\)",
      "\\(K\\)",
      "\\(K/4\\)"
    ]
  },
  "ode-boundary.legacy-1": {
    "source": [
      "−y″=λy, y(0)=y(π)=0의 가장 작은 고유값은?",
      "sin(nx)가 고유함수이고 고유값은 n² (n≥1)이다.",
      "1",
      "0",
      "π"
    ],
    "en": [
      "What is the smallest eigenvalue of \\(-y''=\\lambda y,\\ y(0)=y(\\pi)=0\\)?",
      "The eigenfunctions are \\(\\sin(nx)\\), with eigenvalues \\(n^2\\) for \\(n\\ge1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(\\pi\\)"
    ]
  },
  "ode-boundary.legacy-2": {
    "source": [
      "y″=0, y(0)=1, y(2)=5의 해는?",
      "직선이므로 끝점 두 개가 기울기 2를 결정한다.",
      "1+2x",
      "1+4x",
      "5−2x"
    ],
    "en": [
      "What is the solution of \\(y''=0,\\ y(0)=1,\\ y(2)=5\\)?",
      "The solution is a straight line, and the two endpoint values determine its slope to be 2.",
      "\\(1+2x\\)",
      "\\(1+4x\\)",
      "\\(5-2x\\)"
    ]
  },
  "ode-boundary.legacy-3": {
    "source": [
      "−y″=λy에서 양 끝에 y′=0을 주면 λ=0의 고유함수 예시는?",
      "상수함수는 방정식과 노이만 조건을 동시에 만족한다.",
      "y=1",
      "y=x",
      "y=sin x"
    ],
    "en": [
      "For \\(-y''=\\lambda y\\) with \\(y'=0\\) at both endpoints, what is an example of an eigenfunction for \\(\\lambda=0\\)?",
      "A constant function satisfies both the equation and the Neumann conditions.",
      "\\(y=1\\)",
      "\\(y=x\\)",
      "\\(y=\\sin x\\)"
    ]
  },
  "ode-boundary.legacy-4": {
    "source": [
      "자기수반 정칙 슈투름–리우빌 문제의 서로 다른 고유값에 속한 고유함수들은?",
      "그린 항등식에서 경계항이 사라져 가중내적이 0이 된다.",
      "가중내적에서 직교한다",
      "항상 같은 부호이다",
      "동일한 영점을 가진다"
    ],
    "en": [
      "How are eigenfunctions belonging to distinct eigenvalues of a regular self-adjoint Sturm–Liouville problem related?",
      "The boundary terms in Green's identity vanish, making their weighted inner product zero.",
      "They are orthogonal in the weighted inner product.",
      "They always have the same sign.",
      "They have identical zeros."
    ]
  },
  "ode-boundary.legacy-5": {
    "source": [
      "사격법으로 y(a), y(b)가 주어진 2차식을 풀 때 보통 조절하는 양은?",
      "초기값 문제를 반복해 오른쪽 경계 오차가 0이 되도록 한다.",
      "초기 기울기 y′(a)",
      "고정된 끝점 b",
      "독립변수의 단위"
    ],
    "en": [
      "When solving a second-order equation with prescribed \\(y(a),y(b)\\) using the shooting method, which quantity is usually adjusted?",
      "Repeatedly solve an initial value problem until the right boundary error is zero.",
      "The initial slope \\(y'(a)\\)",
      "The fixed endpoint \\(b\\)",
      "The units of the independent variable"
    ]
  },
  "ode-circle.legacy-1": {
    "source": [
      "원 위에서 θ′=2일 때 한 바퀴 도는 데 걸리는 시간은? (라디안)",
      "각도 2π를 각속도 2로 나눈다.",
      "π",
      "2π",
      "4π"
    ],
    "en": [
      "On a circle, how long does one revolution take when \\(\\theta'=2\\), with angles measured in radians?",
      "Divide the angle \\(2\\pi\\) by the angular velocity 2.",
      "\\(\\pi\\)",
      "\\(2\\pi\\)",
      "\\(4\\pi\\)"
    ]
  },
  "ode-circle.legacy-2": {
    "source": [
      "θ′=1+0.5 sin θ에 평형점이 몇 개인가?",
      "우변은 0.5 이상이어서 0이 되지 않는다.",
      "0",
      "1",
      "2"
    ],
    "en": [
      "How many equilibria does \\(\\theta'=1+0.5\\sin\\theta\\) have?",
      "The right-hand side is at least 0.5 and therefore never vanishes.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "ode-circle.legacy-3": {
    "source": [
      "θ′=−sin θ에서 θ=0 (mod 2π)의 안정성은?",
      "도함수 −cos(0)=−1이다.",
      "점근안정",
      "불안정",
      "중립"
    ],
    "en": [
      "For \\(\\theta'=-\\sin\\theta\\), what is the stability of \\(\\theta=0\\pmod{2\\pi}\\)?",
      "The derivative is \\(-\\cos(0)=-1\\).",
      "Asymptotically stable",
      "Unstable",
      "Neutral"
    ]
  },
  "ode-circle.legacy-4": {
    "source": [
      "연속인 f가 원 전체에서 양수이면 θ′=f(θ)의 한 바퀴 시간은?",
      "dt=dθ/f(θ)를 적분한다.",
      "∫₀²π 1/f(θ) dθ",
      "∫₀²π f(θ) dθ",
      "2π f(0)"
    ],
    "en": [
      "If a continuous function \\(f\\) is positive everywhere on the circle, what is the time for one revolution under \\(\\theta'=f(\\theta)\\)?",
      "Integrate \\(dt=d\\theta/f(\\theta)\\).",
      "\\(\\int_0^{2\\pi}1/f(\\theta)\\,d\\theta\\)",
      "\\(\\int_0^{2\\pi}f(\\theta)\\,d\\theta\\)",
      "\\(2\\pi f(0)\\)"
    ]
  },
  "ode-circle.legacy-5": {
    "source": [
      "위상차 φ′=Δω−K sin φ에서 위상 고정을 위한 평형이 존재할 조건은? (K>0)",
      "sin φ=Δω/K의 우변이 사인의 값 범위에 속해야 한다.",
      "−K≤Δω≤K",
      "Δω>K만",
      "Δω<−K만"
    ],
    "en": [
      "For the phase difference equation \\(\\phi'=\\Delta\\omega-K\\sin\\phi\\), what condition ensures an equilibrium for phase locking, given \\(K>0\\)?",
      "The right-hand side of \\(\\sin\\phi=\\Delta\\omega/K\\) must lie in the range of sine.",
      "\\(-K\\le\\Delta\\omega\\le K\\)",
      "Only \\(\\Delta\\omega>K\\)",
      "Only \\(\\Delta\\omega<-K\\)"
    ]
  },
  "ode-circuits.legacy-1": {
    "source": [
      "직렬 RLC 회로에서 전하 q와 전류 i의 관계는?",
      "전류는 단위 시간당 전하 변화량이다.",
      "i=q′",
      "i=q″",
      "q=i′"
    ],
    "en": [
      "What is the relationship between charge \\(q\\) and current \\(i\\) in a series RLC circuit?",
      "Current is the rate of change of charge per unit time.",
      "\\(i=q'\\)",
      "\\(i=q''\\)",
      "\\(q=i'\\)"
    ]
  },
  "ode-circuits.legacy-2": {
    "source": [
      "외부 전압이 없는 직렬 RLC 회로의 방정식은?",
      "인덕터, 저항, 축전기의 전압강하를 더한다.",
      "Lq″+Rq′+q/C=0",
      "Rq″+Lq′+Cq=0",
      "Lq′+Rq+q/C=0"
    ],
    "en": [
      "What is the equation of a series RLC circuit with no external voltage?",
      "Add the voltage drops across the inductor, resistor, and capacitor.",
      "\\(Lq''+Rq'+q/C=0\\)",
      "\\(Rq''+Lq'+Cq=0\\)",
      "\\(Lq'+Rq+q/C=0\\)"
    ]
  },
  "ode-circuits.legacy-3": {
    "source": [
      "R=0인 이상적 LC 회로의 고유 각진동수는?",
      "q″+q/(LC)=0과 진동방정식을 비교한다.",
      "1/√(LC)",
      "√(LC)",
      "1/(LC)"
    ],
    "en": [
      "What is the natural angular frequency of an ideal LC circuit with \\(R=0\\)?",
      "Compare \\(q''+q/(LC)=0\\) with the harmonic oscillator equation.",
      "\\(1/\\sqrt{LC}\\)",
      "\\(\\sqrt{LC}\\)",
      "\\(1/(LC)\\)"
    ]
  },
  "ode-circuits.legacy-4": {
    "source": [
      "E=Li²/2+q²/(2C)인 무전원 직렬 RLC 회로에서 E′는?",
      "회로식을 i로 곱하면 저항에서 소산되는 전력이 남는다.",
      "−Ri²",
      "−Rq²",
      "0 (R과 무관)"
    ],
    "en": [
      "In an unforced series RLC circuit with \\(E=Li^2/2+q^2/(2C)\\), what is \\(E'\\)?",
      "Multiplying the circuit equation by \\(i\\) leaves the power dissipated by the resistor.",
      "\\(-Ri^2\\)",
      "\\(-Rq^2\\)",
      "0, regardless of \\(R\\)"
    ]
  },
  "ode-circuits.legacy-5": {
    "source": [
      "RL 직렬회로에서 전압을 0으로 두면 전류의 감쇠 시간상수는?",
      "Li′+Ri=0의 해는 i(0)e^(−Rt/L)이다.",
      "L/R",
      "R/L",
      "LR"
    ],
    "en": [
      "What is the decay time constant of the current in a series RL circuit with zero applied voltage?",
      "The solution of \\(Li'+Ri=0\\) is \\(i(0)e^{-Rt/L}\\).",
      "\\(L/R\\)",
      "\\(R/L\\)",
      "\\(LR\\)"
    ]
  },
  "ode-cycles.legacy-1": {
    "source": [
      "한계주기(limit cycle)를 중심 주위의 주기곡선족과 구별하는 조건은?",
      "한계주기는 고립된 주기궤도이다.",
      "근처 다른 주기궤도에서 고립되어 있다",
      "반드시 원이다",
      "항상 안정적이다"
    ],
    "en": [
      "What distinguishes a limit cycle from a family of periodic curves around a center?",
      "A limit cycle is an isolated periodic orbit.",
      "It is isolated from other nearby periodic orbits.",
      "It must be a circle.",
      "It is always stable."
    ]
  },
  "ode-cycles.legacy-2": {
    "source": [
      "횡단면 귀환사상 P의 고정점에서 P′=0.4이면 대응하는 주기궤도는 국소적으로?",
      "한 바퀴마다 횡방향 변위가 축소된다.",
      "점근안정",
      "반발",
      "중립"
    ],
    "en": [
      "If the derivative of a transverse return map \\(P\\) at a fixed point is \\(P'=0.4\\), what is the local stability of the corresponding periodic orbit?",
      "The transverse displacement contracts with each circuit.",
      "Asymptotically stable",
      "Repelling",
      "Neutral"
    ]
  },
  "ode-cycles.legacy-3": {
    "source": [
      "r′=r(1−r²), θ′=1에서 원점 밖의 해가 접근하는 주기궤도는?",
      "0<r<1에서는 증가하고 r>1에서는 감소한다.",
      "r=1",
      "r=2",
      "r=0"
    ],
    "en": [
      "For \\(r'=r(1-r^2),\\ \\theta'=1\\), which periodic orbit do solutions starting away from the origin approach?",
      "For \\(0<r<1\\), the radius increases; for \\(r>1\\), it decreases.",
      "\\(r=1\\)",
      "\\(r=2\\)",
      "\\(r=0\\)"
    ]
  },
  "ode-cycles.legacy-4": {
    "source": [
      "ω-극한집합을 결정할 때 살피는 시간 방향은?",
      "앞으로 무한히 긴 시간열을 따라 생기는 축적점들을 모은다.",
      "t→+∞",
      "t→−∞",
      "t→0"
    ],
    "en": [
      "Which time direction is considered when determining the \\(\\omega\\)-limit set?",
      "Collect accumulation points arising along sequences of times tending to positive infinity.",
      "\\(t\\to+\\infty\\)",
      "\\(t\\to-\\infty\\)",
      "\\(t\\to0\\)"
    ]
  },
  "ode-cycles.legacy-5": {
    "source": [
      "평면 C¹ 자율계에서 비어 있지 않은 콤팩트 ω-극한집합에 평형점이 없다면?",
      "푸앵카레–벤딕손 정리의 주기궤도 결론이다.",
      "하나의 주기궤도이다",
      "반드시 안장점이다",
      "항상 이상끌개이다"
    ],
    "en": [
      "In a planar \\(C^1\\) autonomous system, what is a nonempty compact \\(\\omega\\)-limit set containing no equilibria?",
      "This is the periodic-orbit conclusion of the Poincaré–Bendixson theorem.",
      "A single periodic orbit",
      "Necessarily a saddle point",
      "Always a strange attractor"
    ]
  },
  "ode-equilibria.legacy-1": {
    "source": [
      "x′=x(1−x), y′=−y에서 (1,0)의 선형화 고유값은?",
      "x 성분의 도함수 1−2x를 x=1에서 계산한다.",
      "−1, −1",
      "1, −1",
      "0, −1"
    ],
    "en": [
      "What are the eigenvalues of the linearization at \\((1,0)\\) for \\(x'=x(1-x),\\ y'=-y\\)?",
      "Evaluate the derivative \\(1-2x\\) of the first component at \\(x=1\\).",
      "\\(-1,-1\\)",
      "\\(1,-1\\)",
      "\\(0,-1\\)"
    ]
  },
  "ode-equilibria.legacy-2": {
    "source": [
      "평형점의 야코비안에 실수 고유값 −2와 1이 있다. 이 평형점은?",
      "한 방향은 수축하고 다른 방향은 팽창한다.",
      "안장점",
      "흡인 나선점",
      "중심점"
    ],
    "en": [
      "The Jacobian at an equilibrium has real eigenvalues \\(-2\\) and 1. What type of equilibrium is it?",
      "One direction contracts and the other expands.",
      "A saddle point",
      "An attracting spiral",
      "A center"
    ]
  },
  "ode-equilibria.legacy-3": {
    "source": [
      "x′=−x³에서 원점 안정성을 선형화만으로 판정할 수 있는가?",
      "쌍곡성이 없어서 고차항을 직접 살펴야 한다.",
      "고유값이 0이라 결론을 낼 수 없다",
      "항상 불안정이다",
      "항상 중심이다"
    ],
    "en": [
      "Can the stability of the origin for \\(x'=-x^3\\) be determined by linearization alone?",
      "Hyperbolicity fails, so the higher-order terms must be examined directly.",
      "No conclusion can be drawn because the eigenvalue is zero.",
      "It is always unstable.",
      "It is always a center."
    ]
  },
  "ode-equilibria.legacy-4": {
    "source": [
      "x′=y, y′=−sin x에서 (0,0)의 야코비안 아래 왼쪽 항은?",
      "−sin x를 x로 미분하여 0에서 평가한다.",
      "−1",
      "0",
      "1"
    ],
    "en": [
      "For \\(x'=y,\\ y'=-\\sin x\\), what is the lower-left entry of the Jacobian at \\((0,0)\\)?",
      "Differentiate \\(-\\sin x\\) with respect to \\(x\\) and evaluate at 0.",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "ode-equilibria.legacy-5": {
    "source": [
      "평형 근방에서 양의 정부호 V에 대해 궤도를 따른 V′가 음의 정부호라면 무엇을 보장하는가?",
      "리아푸노프 함수가 평형 밖에서 엄격히 감소한다.",
      "국소 점근안정",
      "모든 궤도가 주기적",
      "반드시 유한 시간에 도달"
    ],
    "en": [
      "Near an equilibrium, suppose a positive definite function \\(V\\) has negative definite derivative \\(V'\\) along trajectories. What does this guarantee?",
      "The Lyapunov function decreases strictly away from the equilibrium.",
      "Local asymptotic stability",
      "All trajectories are periodic.",
      "The equilibrium is necessarily reached in finite time."
    ]
  },
  "ode-first.legacy-1": {
    "source": [
      "y′=ty, y(0)=2의 해는?",
      "변수를 분리해 적분하면 지수가 t²/2이다.",
      "2exp(t²/2)",
      "2exp(t)",
      "exp(t²)+1"
    ],
    "en": [
      "What is the solution of \\(y'=ty,\\ y(0)=2\\)?",
      "Separating variables and integrating gives the exponent \\(t^2/2\\).",
      "\\(2\\exp(t^2/2)\\)",
      "\\(2\\exp(t)\\)",
      "\\(\\exp(t^2)+1\\)"
    ]
  },
  "ode-first.legacy-2": {
    "source": [
      "y′+3y=t에 쓸 적분인자는?",
      "μ′=3μ이면 좌변이 (μy)′ 꼴이다.",
      "e^(3t)",
      "e^(t²/2)",
      "3t"
    ],
    "en": [
      "What integrating factor can be used for \\(y'+3y=t\\)?",
      "If \\(\\mu'=3\\mu\\), the left-hand side takes the form \\((\\mu y)'\\).",
      "\\(e^{3t}\\)",
      "\\(e^{t^2/2}\\)",
      "\\(3t\\)"
    ]
  },
  "ode-first.legacy-3": {
    "source": [
      "y′=1+y², y(0)=0의 해가 유한한 최대 열린 구간은?",
      "해 tan t에서 처음으로 나타나는 양쪽 극을 찾는다.",
      "(−π/2,π/2)",
      "(−π,π)",
      "실수 전체"
    ],
    "en": [
      "What is the maximal open interval on which the solution of \\(y'=1+y^2,\\ y(0)=0\\) is finite?",
      "Find the first poles of the solution \\(\\tan t\\) on either side.",
      "\\((-\\pi/2,\\pi/2)\\)",
      "\\((-\\pi,\\pi)\\)",
      "All of \\(\\mathbb R\\)"
    ]
  },
  "ode-first.legacy-4": {
    "source": [
      "(2xy+1)dx+x²dy=0의 해곡선을 주는 보존량은?",
      "x²y+x의 전미분을 취하면 주어진 식이다.",
      "x²y+x",
      "xy²+y",
      "2xy+x²"
    ],
    "en": [
      "Which conserved quantity describes the solution curves of \\((2xy+1)\\,dx+x^2\\,dy=0\\)?",
      "Taking the total differential of \\(x^2y+x\\) yields the given expression.",
      "\\(x^2y+x\\)",
      "\\(xy^2+y\\)",
      "\\(2xy+x^2\\)"
    ]
  },
  "ode-first.legacy-5": {
    "source": [
      "y′+y=y²에서 영이 아닌 해에 쓰는 치환은?",
      "u′=−y′/y²를 쓰면 u′−u=−1이 된다.",
      "u=1/y",
      "u=e^y",
      "u=y³"
    ],
    "en": [
      "What substitution is used for nonzero solutions of \\(y'+y=y^2\\)?",
      "Using \\(u'=-y'/y^2\\) gives \\(u'-u=-1\\).",
      "\\(u=1/y\\)",
      "\\(u=e^y\\)",
      "\\(u=y^3\\)"
    ]
  },
  "ode-flowline.legacy-1": {
    "source": [
      "x′=x−x³에서 양의 평형점은?",
      "x(1−x²)=0을 푼다.",
      "1",
      "2",
      "1/2"
    ],
    "en": [
      "What is the positive equilibrium of \\(x'=x-x^3\\)?",
      "Solve \\(x(1-x^2)=0\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-flowline.legacy-2": {
    "source": [
      "x′=x−x³에서 0<x<1인 해의 방향은?",
      "우변의 두 인자가 모두 양수이다.",
      "증가한다",
      "감소한다",
      "방향이 주기적으로 바뀐다"
    ],
    "en": [
      "For \\(x'=x-x^3\\), how does a solution with \\(0<x<1\\) move?",
      "Both factors on the right-hand side are positive.",
      "It increases.",
      "It decreases.",
      "Its direction changes periodically."
    ]
  },
  "ode-flowline.legacy-3": {
    "source": [
      "x′=−(x−2)에서 평형 2는?",
      "2보다 작을 때 우변이 양수, 클 때 음수이다.",
      "양쪽에서 끌어당긴다",
      "양쪽으로 밀어낸다",
      "왼쪽에서만 끌어당긴다"
    ],
    "en": [
      "For \\(x'=-(x-2)\\), how does the equilibrium 2 behave?",
      "The right-hand side is positive below 2 and negative above 2.",
      "It attracts from both sides.",
      "It repels from both sides.",
      "It attracts only from the left."
    ]
  },
  "ode-flowline.legacy-4": {
    "source": [
      "직선 위의 매끄러운 자율 미분방정식에서 비상수 주기해가 없는 이유는?",
      "유일성 때문에 평형을 건널 수 없고 부호가 일정한 구간 안에서 움직인다.",
      "평형 사이 해가 단조롭게 움직인다",
      "기울기는 항상 1이다",
      "모든 해가 유한 시간에 멈춘다"
    ],
    "en": [
      "Why does a smooth autonomous differential equation on the real line have no nonconstant periodic solutions?",
      "By uniqueness, solutions cannot cross equilibria and move within intervals where the sign of the vector field is constant.",
      "Solutions between equilibria move monotonically.",
      "The slope is always 1.",
      "Every solution stops in finite time."
    ]
  },
  "ode-flowline.legacy-5": {
    "source": [
      "x′=x²에서 원점의 성질은?",
      "0 아닌 곳에서는 흐름이 모두 오른쪽이다.",
      "왼쪽에서 끌고 오른쪽에서 민다",
      "양쪽에서 끈다",
      "양쪽에서 민다"
    ],
    "en": [
      "For \\(x'=x^2\\), what is the behavior of the origin?",
      "At every nonzero point the flow points to the right.",
      "It attracts from the left and repels from the right.",
      "It attracts from both sides.",
      "It repels from both sides."
    ]
  },
  "ode-fractal.legacy-1": {
    "source": [
      "가운데 1/3을 반복해서 제거한 칸토어 집합의 자기유사 차원은?",
      "축척 1/3인 복사본 두 개여서 2(1/3)ᴰ=1이다.",
      "log 2 / log 3",
      "log 3 / log 2",
      "1/3"
    ],
    "en": [
      "What is the self-similarity dimension of the Cantor set formed by repeatedly removing the middle third?",
      "There are two copies with scaling factor \\(1/3\\), so \\(2(1/3)^D=1\\).",
      "\\(\\log 2/\\log 3\\)",
      "\\(\\log 3/\\log 2\\)",
      "\\(1/3\\)"
    ]
  },
  "ode-fractal.legacy-2": {
    "source": [
      "코흐 곡선은 한 조각을 길이 1/3짜리 네 조각으로 바꾼다. 길이의 단계별 배수는?",
      "길이 합은 새 조각 수와 축척의 곱이다.",
      "4/3",
      "3/4",
      "4/9"
    ],
    "en": [
      "The Koch curve replaces each segment with four segments of one-third the length. By what factor does the length change at each stage?",
      "The total length is multiplied by the product of the number of new segments and the scaling factor.",
      "\\(4/3\\)",
      "\\(3/4\\)",
      "\\(4/9\\)"
    ]
  },
  "ode-fractal.legacy-3": {
    "source": [
      "시에르핀스키 삼각형의 자기유사 차원은?",
      "절반 크기의 조각 세 개라 3(1/2)ᴰ=1이다.",
      "log 3 / log 2",
      "log 2 / log 3",
      "3/2"
    ],
    "en": [
      "What is the self-similarity dimension of the Sierpiński triangle?",
      "There are three half-scale pieces, so \\(3(1/2)^D=1\\).",
      "\\(\\log 3/\\log 2\\)",
      "\\(\\log 2/\\log 3\\)",
      "\\(3/2\\)"
    ]
  },
  "ode-fractal.legacy-4": {
    "source": [
      "상자 크기를 절반으로 할 때 필요한 상자 수가 대략 네 배라면 상자차원 추정값은?",
      "2ᴰ=4를 푼다.",
      "2",
      "4",
      "1/2"
    ],
    "en": [
      "If halving the box size approximately quadruples the number of boxes needed, what is the estimated box-counting dimension?",
      "Solve \\(2^D=4\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-fractal.legacy-5": {
    "source": [
      "표준 삼등분 칸토어 구성에서 n단계에 남은 구간들의 전체 길이는? (초기 길이 1)",
      "매 단계에서 직전 길이의 2/3만 남긴다.",
      "(2/3)ⁿ",
      "(1/3)ⁿ",
      "2ⁿ"
    ],
    "en": [
      "In the standard middle-third Cantor construction, what is the total length of the remaining intervals at stage \\(n\\), starting from length 1?",
      "At each stage, only two-thirds of the preceding length remains.",
      "\\((2/3)^n\\)",
      "\\((1/3)^n\\)",
      "\\(2^n\\)"
    ]
  },
  "ode-global.legacy-1": {
    "source": [
      "V=x²+y²이고 x′=−x, y′=−2y이면 V′는?",
      "연쇄법칙으로 2xx′+2yy′를 계산한다.",
      "−2x²−4y²",
      "−x²−2y²",
      "−2x−4y"
    ],
    "en": [
      "If \\(V=x^2+y^2\\) and \\(x'=-x,\\ y'=-2y\\), what is \\(V'\\)?",
      "By the chain rule, compute \\(2xx'+2yy'\\).",
      "\\(-2x^2-4y^2\\)",
      "\\(-x^2-2y^2\\)",
      "\\(-2x-4y\\)"
    ]
  },
  "ode-global.legacy-2": {
    "source": [
      "원주 위 모든 점에서 벡터장이 엄격히 원판 안으로 향한다. 내부에서 출발한 해는?",
      "최초의 바깥 통과는 경계의 안쪽 방향과 모순된다.",
      "정방향으로 원판 밖에 나갈 수 없다",
      "반드시 원주로 나간다",
      "모두 주기해이다"
    ],
    "en": [
      "A vector field points strictly into a disk at every point of its boundary circle. What happens to a solution starting in the interior?",
      "A first outward crossing would contradict the inward direction of the field at the boundary.",
      "It cannot leave the disk in forward time.",
      "It must reach the boundary circle.",
      "Every such solution is periodic."
    ]
  },
  "ode-global.legacy-3": {
    "source": [
      "단순연결 평면 영역에서 발산이 항상 양이면 그 안에 완전히 포함된 주기궤도는?",
      "닫힌 궤도의 바깥 플럭스는 0인데 면적분은 양수가 된다.",
      "존재할 수 없다",
      "하나만 있다",
      "반드시 무한히 많다"
    ],
    "en": [
      "If the divergence is everywhere positive in a simply connected planar region, what can be said about a periodic orbit lying entirely in that region?",
      "The outward flux across a closed trajectory is zero, whereas the area integral is positive.",
      "No such orbit can exist.",
      "Exactly one exists.",
      "There must be infinitely many."
    ]
  },
  "ode-global.legacy-4": {
    "source": [
      "보존량 H가 있는 평면계에서 해는 어디를 따라가는가?",
      "궤도에서 dH/dt=0이다.",
      "초기점과 같은 H 등위집합",
      "항상 H의 경사 방향",
      "서로 다른 모든 등위선을 가로지름"
    ],
    "en": [
      "In a planar system with a conserved quantity \\(H\\), what set does a solution follow?",
      "Along a trajectory, \\(dH/dt=0\\).",
      "The level set of \\(H\\) through the initial point",
      "Always the gradient direction of \\(H\\)",
      "It crosses all distinct level curves."
    ]
  },
  "ode-global.legacy-5": {
    "source": [
      "콤팩트한 양의 불변집합에서 V′≤0일 때 라살 원리로 찾는 집합은?",
      "극한 거동은 감소가 멈춘 곳 가운데 불변인 부분에 놓인다.",
      "V′=0 안의 최대 불변집합",
      "V의 모든 임계점의 합",
      "V가 최대인 점 하나"
    ],
    "en": [
      "On a compact positively invariant set with \\(V'\\le0\\), what set does LaSalle's invariance principle identify?",
      "The limiting behavior lies in the invariant portion of the set where the decrease stops.",
      "The largest invariant subset of \\(V'=0\\)",
      "The union of all critical points of \\(V\\)",
      "A single point maximizing \\(V\\)"
    ]
  },
  "ode-higher.legacy-1": {
    "source": [
      "(D−1)³y=0의 일반해는? D는 미분이다.",
      "삼중근 1의 해에 0차부터 2차까지 다항식을 곱한다.",
      "e^t(A+Bt+Ct²)",
      "Ae^t+Be^(2t)+Ce^(3t)",
      "A+Bt+Ct²"
    ],
    "en": [
      "What is the general solution of \\((D-1)^3y=0\\), where \\(D\\) denotes differentiation?",
      "For the triple root 1, multiply the exponential solution by polynomials of degrees 0 through 2.",
      "\\(e^t(A+Bt+Ct^2)\\)",
      "\\(Ae^t+Be^{2t}+Ce^{3t}\\)",
      "\\(A+Bt+Ct^2\\)"
    ]
  },
  "ode-higher.legacy-2": {
    "source": [
      "y‴−y′=0의 해공간을 생성하는 함수는?",
      "특성식 r(r−1)(r+1)=0을 푼다.",
      "1, e^t, e^(−t)",
      "1, t, t²",
      "e^t, te^t, t²e^t"
    ],
    "en": [
      "Which functions span the solution space of \\(y'''-y'=0\\)?",
      "Solve the characteristic equation \\(r(r-1)(r+1)=0\\).",
      "\\(1,e^t,e^{-t}\\)",
      "\\(1,t,t^2\\)",
      "\\(e^t,te^t,t^2e^t\\)"
    ]
  },
  "ode-higher.legacy-3": {
    "source": [
      "최고차 계수가 1이고 연속계수를 갖는 4차 선형 동차식의 해공간 차원은?",
      "한 점에서 0차부터 3차까지 초기값이 해를 결정한다.",
      "4",
      "2",
      "5"
    ],
    "en": [
      "What is the dimension of the solution space of a fourth-order homogeneous linear equation with leading coefficient 1 and continuous coefficients?",
      "Initial values of derivatives of orders 0 through 3 at one point determine a solution.",
      "\\(4\\)",
      "\\(2\\)",
      "\\(5\\)"
    ]
  },
  "ode-higher.legacy-4": {
    "source": [
      "(D²+1)²y=0에서 cos t, sin t 외에 더 필요한 기본해는?",
      "근 ±i가 모두 두 번 나타난다.",
      "t cos t, t sin t",
      "cos(2t), sin(2t)",
      "1, t"
    ],
    "en": [
      "For \\((D^2+1)^2y=0\\), which additional fundamental solutions are needed besides \\(\\cos t,\\sin t\\)?",
      "The roots \\(\\pm i\\) both occur twice.",
      "\\(t\\cos t,t\\sin t\\)",
      "\\(\\cos(2t),\\sin(2t)\\)",
      "\\(1,t\\)"
    ]
  },
  "ode-higher.legacy-5": {
    "source": [
      "L이 선형일 때 Ly₁=f, Ly₂=f라면 y₁−y₂가 만족하는 식은?",
      "선형성에 의해 우변의 차는 f−f이다.",
      "L(y₁−y₂)=0",
      "L(y₁−y₂)=2f",
      "L(y₁−y₂)=f²"
    ],
    "en": [
      "If \\(L\\) is linear and \\(Ly_1=f,\\ Ly_2=f\\), which equation does \\(y_1-y_2\\) satisfy?",
      "By linearity, the difference of the right-hand sides is \\(f-f\\).",
      "\\(L(y_1-y_2)=0\\)",
      "\\(L(y_1-y_2)=2f\\)",
      "\\(L(y_1-y_2)=f^2\\)"
    ]
  },
  "ode-homoclinic.legacy-1": {
    "source": [
      "동일한 안장 평형으로 t→±∞에서 접근하는 비상수 궤도를 무엇이라 하는가?",
      "정방향과 역방향 극한이 같은 평형이다.",
      "호모클리닉 궤도",
      "헤테로클리닉 궤도",
      "중심점"
    ],
    "en": [
      "What is a nonconstant trajectory approaching the same saddle equilibrium as \\(t\\to\\pm\\infty\\) called?",
      "Its forward and backward limits are the same equilibrium.",
      "A homoclinic orbit",
      "A heteroclinic orbit",
      "A center"
    ]
  },
  "ode-homoclinic.legacy-2": {
    "source": [
      "서로 다른 두 안장점 p와 q를 잇는 궤도가 t→−∞에서 p로, t→∞에서 q로 간다. 이 궤도는?",
      "p에서 나와 q로 들어가므로 불안정과 안정 다양체의 교집합이다.",
      "Wᵘ(p)∩Wˢ(q)에 속한다",
      "Wˢ(p)∩Wᵘ(q)에 속한다",
      "두 점의 안정집합에만 속한다"
    ],
    "en": [
      "A trajectory connecting distinct saddles \\(p,q\\) tends to \\(p\\) as \\(t\\to-\\infty\\) and to \\(q\\) as \\(t\\to\\infty\\). Where does it lie?",
      "It leaves \\(p\\) and enters \\(q\\), so it lies in the intersection of the unstable and stable manifolds.",
      "In \\(W^u(p)\\cap W^s(q)\\)",
      "In \\(W^s(p)\\cap W^u(q)\\)",
      "Only in the stable sets of both points"
    ]
  },
  "ode-homoclinic.legacy-3": {
    "source": [
      "평면 연속 자율계의 호모클리닉 루프가 주기궤도가 아닌 이유는?",
      "유한 시간에 같은 비평형점으로 돌아오지 않는다.",
      "안장점 접근에 무한 시간이 걸린다",
      "두 평형점이 있어야 한다",
      "스스로 직각 교차한다"
    ],
    "en": [
      "Why is a homoclinic loop of a continuous planar autonomous system not a periodic orbit?",
      "It does not return to the same nonequilibrium point in finite time.",
      "Approaching the saddle takes infinite time.",
      "Two equilibria are required.",
      "It intersects itself at right angles."
    ]
  },
  "ode-homoclinic.legacy-4": {
    "source": [
      "미분동형사상의 쌍곡 안장에 횡단 호모클리닉 점이 있다. 어떤 현상의 고전적 충분조건인가?",
      "스메일–버코프 정리가 안장 근처의 상징동역학을 준다.",
      "반복 사상의 말발굽 동역학",
      "모든 주기점의 소멸",
      "전체 공간의 강한 수축"
    ],
    "en": [
      "A hyperbolic saddle of a diffeomorphism has a transverse homoclinic point. This is a classical sufficient condition for what phenomenon?",
      "The Smale–Birkhoff theorem yields symbolic dynamics near the saddle.",
      "Horseshoe dynamics of the iterated map",
      "The disappearance of all periodic points",
      "Strong contraction of the whole space"
    ]
  },
  "ode-homoclinic.legacy-5": {
    "source": [
      "호모클리닉 궤도 위 평형이 아닌 한 점을 유한 시간 앞으로 이동하면?",
      "시간 원점을 옮겨도 정·역방향 극한점은 바뀌지 않는다.",
      "같은 호모클리닉 궤도 위에 있다",
      "반드시 안장점에 닿는다",
      "주기가 2가 된다"
    ],
    "en": [
      "What happens if a nonequilibrium point on a homoclinic orbit is advanced by a finite time?",
      "Shifting the time origin changes neither the forward nor the backward limit.",
      "It remains on the same homoclinic orbit.",
      "It must reach the saddle.",
      "Its period becomes 2."
    ]
  },
  "ode-hopf.legacy-1": {
    "source": [
      "r′=μr−r³, θ′=1에서 μ>0일 때 안정 주기의 반지름은?",
      "양의 반지름 평형에서 r²=μ이고 반지름 변위는 감소한다.",
      "√μ",
      "μ²",
      "1/μ"
    ],
    "en": [
      "For \\(r'=\\mu r-r^3,\\ \\theta'=1\\) with \\(\\mu>0\\), what is the radius of the stable periodic orbit?",
      "At the positive radial equilibrium, \\(r^2=\\mu\\), and radial perturbations decay.",
      "\\(\\sqrt\\mu\\)",
      "\\(\\mu^2\\)",
      "\\(1/\\mu\\)"
    ]
  },
  "ode-hopf.legacy-2": {
    "source": [
      "호프 분기에서 선형화의 어떤 고유값이 허수축을 통과하는가?",
      "평형의 진동 모드가 안정성을 잃거나 얻는다.",
      "비영 허수부를 갖는 켤레쌍",
      "항상 하나의 0만",
      "모든 고유값이 동시에 1"
    ],
    "en": [
      "Which eigenvalues of the linearization cross the imaginary axis in a Hopf bifurcation?",
      "An oscillatory mode of the equilibrium loses or gains stability.",
      "A conjugate pair with nonzero imaginary parts",
      "Always just one zero eigenvalue",
      "All eigenvalues equal 1 simultaneously"
    ]
  },
  "ode-hopf.legacy-3": {
    "source": [
      "r′=μr+r³, θ′=1에서 μ<0인 작은 주기의 반지름 방향 안정성은?",
      "r²=−μ인 점의 반지름 도함수는 −2μ>0이다.",
      "불안정",
      "안정",
      "모든 반지름에서 중립"
    ],
    "en": [
      "For \\(r'=\\mu r+r^3,\\ \\theta'=1\\) with \\(\\mu<0\\), what is the radial stability of the small periodic orbit?",
      "At \\(r^2=-\\mu\\), the radial derivative is \\(-2\\mu>0\\).",
      "Unstable",
      "Stable",
      "Neutral at every radius"
    ]
  },
  "ode-hopf.legacy-4": {
    "source": [
      "r′=r(μ−r²), θ′=3에서 μ>0인 주기해의 주기는?",
      "각속도가 일정하므로 한 바퀴 시간을 계산한다.",
      "2π/3",
      "3π",
      "2π√μ"
    ],
    "en": [
      "For \\(r'=r(\\mu-r^2),\\ \\theta'=3\\) with \\(\\mu>0\\), what is the period of the periodic solution?",
      "Since the angular velocity is constant, compute the time for one revolution.",
      "\\(2\\pi/3\\)",
      "\\(3\\pi\\)",
      "\\(2\\pi\\sqrt\\mu\\)"
    ]
  },
  "ode-hopf.legacy-5": {
    "source": [
      "평형 주위에서 탄생하지 않고, 주기궤도가 안장점의 분리곡선에 부딪혀 사라지는 경우는?",
      "궤도 전체와 분리곡선의 위치 관계가 바뀐다.",
      "전역 분기",
      "항상 초임계 호프 분기",
      "선형 좌표변환"
    ],
    "en": [
      "What kind of bifurcation occurs when a periodic orbit disappears by colliding with a saddle separatrix rather than being born near an equilibrium?",
      "The relative positions of the entire orbit and the separatrix change.",
      "A global bifurcation",
      "Always a supercritical Hopf bifurcation",
      "A linear change of coordinates"
    ]
  },
  "ode-kuramoto.legacy-1": {
    "source": [
      "질서변수 z=(1/N)Σe^(iθⱼ)에서 모든 위상이 같으면 크기 r은?",
      "같은 단위벡터의 평균은 길이 1이다.",
      "1",
      "0",
      "N"
    ],
    "en": [
      "For the order parameter \\(z=(1/N)\\sum_j e^{i\\theta_j}\\), what is its magnitude \\(r\\) when all phases are equal?",
      "The average of identical unit vectors has length 1.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(N\\)"
    ]
  },
  "ode-kuramoto.legacy-2": {
    "source": [
      "두 진동자의 위상이 정확히 π만큼 다르면 질서변수의 크기는?",
      "서로 반대인 단위벡터가 상쇄된다.",
      "0",
      "1",
      "1/2"
    ],
    "en": [
      "If the phases of two oscillators differ by exactly \\(\\pi\\), what is the magnitude of the order parameter?",
      "The two opposite unit vectors cancel.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-kuramoto.legacy-3": {
    "source": [
      "표준 식 θᵢ′=ωᵢ+(K/N)Σsin(θⱼ−θᵢ)에서 결합 K=0일 때는?",
      "상호작용 항이 사라진다.",
      "각 진동자가 고유 진동수로 움직인다",
      "즉시 동기화된다",
      "모두 정지한다"
    ],
    "en": [
      "In the standard equation \\(\\theta_i'=\\omega_i+(K/N)\\sum_j\\sin(\\theta_j-\\theta_i)\\), what happens when the coupling \\(K=0\\)?",
      "The interaction term vanishes.",
      "Each oscillator moves at its natural frequency.",
      "They synchronize immediately.",
      "All oscillators stop."
    ]
  },
  "ode-kuramoto.legacy-4": {
    "source": [
      "θ₁′=ω₁+(K/2)sin(θ₂−θ₁), θ₂′=ω₂+(K/2)sin(θ₁−θ₂)이다. φ=θ₂−θ₁이면 φ′는?",
      "두 식을 빼고 사인의 홀함수 성질을 쓴다.",
      "ω₂−ω₁−K sin φ",
      "ω₂−ω₁+K cos φ",
      "ω₁+ω₂"
    ],
    "en": [
      "Suppose \\(\\theta_1'=\\omega_1+(K/2)\\sin(\\theta_2-\\theta_1)\\) and \\(\\theta_2'=\\omega_2+(K/2)\\sin(\\theta_1-\\theta_2)\\). If \\(\\phi=\\theta_2-\\theta_1\\), what is \\(\\phi'\\)?",
      "Subtract the two equations and use the oddness of sine.",
      "\\(\\omega_2-\\omega_1-K\\sin\\phi\\)",
      "\\(\\omega_2-\\omega_1+K\\cos\\phi\\)",
      "\\(\\omega_1+\\omega_2\\)"
    ]
  },
  "ode-kuramoto.legacy-5": {
    "source": [
      "z=re^(iψ)인 평균장 표기에서 (1/N)Σsin(θⱼ−θᵢ)는?",
      "e^(−iθᵢ)z의 허수부를 취한다.",
      "r sin(ψ−θᵢ)",
      "r cos(ψ+θᵢ)",
      "sin(rθᵢ)"
    ],
    "en": [
      "In the mean-field notation \\(z=re^{i\\psi}\\), what is \\((1/N)\\sum_j\\sin(\\theta_j-\\theta_i)\\)?",
      "Take the imaginary part of \\(e^{-i\\theta_i}z\\).",
      "\\(r\\sin(\\psi-\\theta_i)\\)",
      "\\(r\\cos(\\psi+\\theta_i)\\)",
      "\\(\\sin(r\\theta_i)\\)"
    ]
  },
  "ode-laplace.legacy-1": {
    "source": [
      "Y(s)=L{y}(s)라 하면 L{y′}는?",
      "부분적분의 아랫끝에서 초기값 항이 생긴다.",
      "sY(s)−y(0)",
      "sY(s)+y(0)",
      "Y(s)/s"
    ],
    "en": [
      "If \\(Y(s)=\\mathcal L\\{y\\}(s)\\), what is \\(\\mathcal L\\{y'\\}\\)?",
      "The initial-value term arises from the lower endpoint in integration by parts.",
      "\\(sY(s)-y(0)\\)",
      "\\(sY(s)+y(0)\\)",
      "\\(Y(s)/s\\)"
    ]
  },
  "ode-laplace.legacy-2": {
    "source": [
      "L⁻¹{1/(s+2)}는?",
      "지수 e^(at)의 변환은 1/(s−a)이다.",
      "e^(−2t)",
      "e^(2t)",
      "2sin t"
    ],
    "en": [
      "What is \\(\\mathcal L^{-1}\\{1/(s+2)\\}\\)?",
      "The transform of \\(e^{at}\\) is \\(1/(s-a)\\).",
      "\\(e^{-2t}\\)",
      "\\(e^{2t}\\)",
      "\\(2\\sin t\\)"
    ]
  },
  "ode-laplace.legacy-3": {
    "source": [
      "y″+4y=0, y(0)=0, y′(0)=1의 변환 Y(s)는?",
      "변환 후 방정식은 (s²+4)Y=1이다.",
      "1/(s²+4)",
      "s/(s²+4)",
      "1/(s+4)"
    ],
    "en": [
      "What is the transform \\(Y(s)\\) of the solution of \\(y''+4y=0,\\ y(0)=0,\\ y'(0)=1\\)?",
      "After transformation, the equation is \\((s^2+4)Y=1\\).",
      "\\(1/(s^2+4)\\)",
      "\\(s/(s^2+4)\\)",
      "\\(1/(s+4)\\)"
    ]
  },
  "ode-laplace.legacy-4": {
    "source": [
      "a>0이고 u가 단위 계단이면 u(t−a)f(t−a)의 변환은?",
      "적분의 시작점을 a로 이동해 변수를 바꾼다.",
      "e^(−as)F(s)",
      "e^(as)F(s)",
      "F(s−a)"
    ],
    "en": [
      "If \\(a>0\\) and \\(u\\) is the unit step function, what is the transform of \\(u(t-a)f(t-a)\\)?",
      "Shift the lower limit of integration to \\(a\\) and change variables.",
      "\\(e^{-as}F(s)\\)",
      "\\(e^{as}F(s)\\)",
      "\\(F(s-a)\\)"
    ]
  },
  "ode-laplace.legacy-5": {
    "source": [
      "F(s)G(s)를 역변환하면 시간 영역의 어떤 연산인가?",
      "두 함수의 합성곱은 ∫₀ᵗ f(t−u)g(u)du이다.",
      "합성곱",
      "점별 곱",
      "도함수의 합"
    ],
    "en": [
      "Taking the inverse transform of \\(F(s)G(s)\\) corresponds to which time-domain operation?",
      "The convolution of two functions is \\(\\int_0^t f(t-u)g(u)\\,du\\).",
      "Convolution",
      "Pointwise multiplication",
      "Sum of derivatives"
    ]
  },
  "ode-linalg.legacy-1": {
    "source": [
      "행렬 diag(2,2,−1)의 고유값 2에 대한 고유공간 차원은?",
      "첫째와 둘째 좌표축이 그 고유공간을 생성한다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "What is the dimension of the eigenspace corresponding to eigenvalue 2 of \\(\\operatorname{diag}(2,2,-1)\\)?",
      "The first and second coordinate axes span that eigenspace.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ]
  },
  "ode-linalg.legacy-2": {
    "source": [
      "3×3 실수행렬에 서로 다른 실수 고유값이 세 개 있으면 무엇이 가능한가?",
      "서로 다른 고유값의 고유벡터는 선형독립이다.",
      "실수 기저에서 대각화",
      "반드시 직교행렬이다",
      "A²=I이다"
    ],
    "en": [
      "What is possible if a real \\(3\\times3\\) matrix has three distinct real eigenvalues?",
      "Eigenvectors corresponding to distinct eigenvalues are linearly independent.",
      "Diagonalization over a real basis",
      "The matrix must be orthogonal.",
      "\\(A^2=I\\)."
    ]
  },
  "ode-linalg.legacy-3": {
    "source": [
      "고유값 λ의 조르당 사슬에서 (A−λI)w=v, v≠0, (A−λI)v=0이면 w는?",
      "w는 첫 작용에서는 사라지지 않지만 두 번째 작용에서 사라진다.",
      "일반화 고유벡터",
      "영벡터",
      "λ의 고유벡터"
    ],
    "en": [
      "In a Jordan chain for eigenvalue \\(\\lambda\\), suppose \\((A-\\lambda I)w=v,\\ v\\ne0,\\ (A-\\lambda I)v=0\\). What is \\(w\\)?",
      "\\(w\\) is not annihilated by the first application but is annihilated by the second.",
      "A generalized eigenvector",
      "The zero vector",
      "An eigenvector for \\(\\lambda\\)"
    ]
  },
  "ode-linalg.legacy-4": {
    "source": [
      "실수행렬의 고유값에 1+3i가 있으면 함께 존재하는 값은?",
      "실수계수 특성다항식의 비실근은 켤레쌍이다.",
      "1−3i",
      "−1+3i",
      "3+i"
    ],
    "en": [
      "If \\(1+3i\\) is an eigenvalue of a real matrix, which other eigenvalue must occur?",
      "Nonreal roots of a characteristic polynomial with real coefficients occur in conjugate pairs.",
      "\\(1-3i\\)",
      "\\(-1+3i\\)",
      "\\(3+i\\)"
    ]
  },
  "ode-linalg.legacy-5": {
    "source": [
      "A와 B=P⁻¹AP가 반드시 공유하는 값은?",
      "닮음변환은 같은 선형사상의 기저만 바꾼다.",
      "특성다항식",
      "모든 성분",
      "각 열의 길이"
    ],
    "en": [
      "What must \\(A\\) and \\(B=P^{-1}AP\\) share?",
      "A similarity transformation changes only the basis of the same linear map.",
      "The characteristic polynomial",
      "All entries",
      "The length of each column"
    ]
  },
  "ode-lorenz.legacy-1": {
    "source": [
      "로렌츠 계 x′=σ(y−x), y′=ρx−y−xz, z′=xy−βz의 대칭은?",
      "첫 두 식은 부호가 뒤집히고 마지막 식은 같다.",
      "(x,y,z)→(−x,−y,z)",
      "(x,y,z)→(x,−y,−z)",
      "(x,y,z)→(−x,−y,−z)"
    ],
    "en": [
      "What symmetry does the Lorenz system \\(x'=\\sigma(y-x),\\ y'=\\rho x-y-xz,\\ z'=xy-\\beta z\\) possess?",
      "The first two right-hand sides change sign, while the last remains unchanged.",
      "\\((x,y,z)\\mapsto(-x,-y,z)\\)",
      "\\((x,y,z)\\mapsto(x,-y,-z)\\)",
      "\\((x,y,z)\\mapsto(-x,-y,-z)\\)"
    ]
  },
  "ode-lorenz.legacy-2": {
    "source": [
      "표준 로렌츠 계에서 σ,β>0일 때 모든 ρ에 대해 존재하는 평형은?",
      "원점을 대입하면 세 도함수가 모두 0이다.",
      "(0,0,0)",
      "(1,1,1)",
      "(ρ,ρ,ρ)"
    ],
    "en": [
      "In the standard Lorenz system with \\(\\sigma,\\beta>0\\), which equilibrium exists for every \\(\\rho\\)?",
      "Substituting the origin makes all three derivatives zero.",
      "\\((0,0,0)\\)",
      "\\((1,1,1)\\)",
      "\\((\\rho,\\rho,\\rho)\\)"
    ]
  },
  "ode-lorenz.legacy-3": {
    "source": [
      "표준 로렌츠 계의 두 비영 평형에서 z좌표는?",
      "평형에서 y=x이고 x≠0이므로 ρ−1−z=0이다.",
      "ρ−1",
      "ρ+1",
      "σβ"
    ],
    "en": [
      "What is the \\(z\\)-coordinate of the two nonzero equilibria of the standard Lorenz system?",
      "At equilibrium, \\(y=x\\) and \\(x\\ne0\\), so \\(\\rho-1-z=0\\).",
      "\\(\\rho-1\\)",
      "\\(\\rho+1\\)",
      "\\(\\sigma\\beta\\)"
    ]
  },
  "ode-lorenz.legacy-4": {
    "source": [
      "표준 로렌츠 계의 발산은?",
      "각 성분을 대응 좌표로 미분하여 더한다.",
      "−σ−1−β",
      "σ+ρ+β",
      "xy−βz"
    ],
    "en": [
      "What is the divergence of the standard Lorenz system?",
      "Differentiate each component with respect to its corresponding coordinate and add.",
      "\\(-\\sigma-1-\\beta\\)",
      "\\(\\sigma+\\rho+\\beta\\)",
      "\\(xy-\\beta z\\)"
    ]
  },
  "ode-lorenz.legacy-5": {
    "source": [
      "표준 로렌츠 계에서 원점의 xy-선형화 행렬식은?",
      "2×2 블록의 행은 (−σ,σ)와 (ρ,−1)이다.",
      "σ(1−ρ)",
      "σ(1+ρ)",
      "β(1−ρ)"
    ],
    "en": [
      "What is the determinant of the \\(xy\\)-linearization at the origin of the standard Lorenz system?",
      "The rows of the \\(2\\times2\\) block are \\((-\\sigma,\\sigma)\\) and \\((\\rho,-1)\\).",
      "\\(\\sigma(1-\\rho)\\)",
      "\\(\\sigma(1+\\rho)\\)",
      "\\(\\beta(1-\\rho)\\)"
    ]
  },
  "ode-maps.legacy-1": {
    "source": [
      "반복사상 f(x)=3x(1−x)의 영이 아닌 고정점은?",
      "x≠0에서 고정점 식을 x로 나누면 1=3(1−x)이다.",
      "2/3",
      "1/3",
      "1/2"
    ],
    "en": [
      "What is the nonzero fixed point of the iterated map \\(f(x)=3x(1-x)\\)?",
      "For \\(x\\ne0\\), divide the fixed-point equation by \\(x\\) to obtain \\(1=3(1-x)\\).",
      "\\(2/3\\)",
      "\\(1/3\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-maps.legacy-2": {
    "source": [
      "1차원 사상의 고정점 p에서 f′(p)=−0.6이면 작은 변위는?",
      "선형화에서 매 반복마다 −0.6을 곱한다.",
      "부호를 바꾸며 감소",
      "부호를 바꾸며 증가",
      "항상 같은 부호로 증가"
    ],
    "en": [
      "If a one-dimensional map has a fixed point \\(p\\) with \\(f'(p)=-0.6\\), how do small perturbations behave?",
      "In the linearization, each iteration multiplies the perturbation by \\(-0.6\\).",
      "They decrease in magnitude while alternating sign.",
      "They increase in magnitude while alternating sign.",
      "They always increase with the same sign."
    ]
  },
  "ode-maps.legacy-3": {
    "source": [
      "점 x가 최소 주기 2가 되기 위한 조건은?",
      "두 번 만에 돌아오고 한 번에서는 돌아오지 않아야 한다.",
      "f(f(x))=x이고 f(x)≠x",
      "f(x)=x",
      "f(f(x))=f(x)"
    ],
    "en": [
      "What condition makes a point \\(x\\) have least period 2?",
      "It must return after two iterations but not after one.",
      "\\(f(f(x))=x\\) and \\(f(x)\\ne x\\)",
      "\\(f(x)=x\\)",
      "\\(f(f(x))=f(x)\\)"
    ]
  },
  "ode-maps.legacy-4": {
    "source": [
      "2주기 궤도 p→q→p의 승수는?",
      "반복합성 f∘f의 도함수에 연쇄법칙을 쓴다.",
      "f′(p)f′(q)",
      "f′(p)+f′(q)",
      "f′(p)/f′(q)"
    ],
    "en": [
      "What is the multiplier of a period-two orbit \\(p\\to q\\to p\\)?",
      "Apply the chain rule to the derivative of the second iterate \\(f\\circ f\\).",
      "\\(f'(p)f'(q)\\)",
      "\\(f'(p)+f'(q)\\)",
      "\\(f'(p)/f'(q)\\)"
    ]
  },
  "ode-maps.legacy-5": {
    "source": [
      "로지스틱 사상 f(x)=rx(1−x)에서 0≤r≤4일 때 [0,1]이 불변인 이유는?",
      "포물선의 최댓값은 x=1/2에서 r/4이다.",
      "그 구간에서 0≤f(x)≤r/4≤1",
      "f가 그 구간에서 단조증가한다",
      "모든 점이 고정점이다"
    ],
    "en": [
      "Why is \\([0,1]\\) invariant under the logistic map \\(f(x)=rx(1-x)\\) when \\(0\\le r\\le4\\)?",
      "The maximum of the parabola is \\(r/4\\) at \\(x=1/2\\).",
      "On the interval, \\(0\\le f(x)\\le r/4\\le1\\).",
      "\\(f\\) is increasing throughout the interval.",
      "Every point is fixed."
    ]
  },
  "ode-mechanics.legacy-1": {
    "source": [
      "질량 2, 스프링 상수 18, 마찰이 없는 진동계의 고유 각진동수는?",
      "각진동수는 √(k/m)이다.",
      "3",
      "9",
      "6"
    ],
    "en": [
      "What is the natural angular frequency of a frictionless oscillator with mass 2 and spring constant 18?",
      "The angular frequency is \\(\\sqrt{k/m}\\).",
      "\\(3\\)",
      "\\(9\\)",
      "\\(6\\)"
    ]
  },
  "ode-mechanics.legacy-2": {
    "source": [
      "mx″+cx′+kx=0에서 임계감쇠 조건은?",
      "특성방정식의 판별식이 0이다.",
      "c²=4mk",
      "c=mk",
      "c²=mk"
    ],
    "en": [
      "For \\(mx''+cx'+kx=0\\), what is the critical damping condition?",
      "The discriminant of the characteristic equation is zero.",
      "\\(c^2=4mk\\)",
      "\\(c=mk\\)",
      "\\(c^2=mk\\)"
    ]
  },
  "ode-mechanics.legacy-3": {
    "source": [
      "작은 각도의 단진자 θ″+(g/ℓ)sin θ=0의 선형화 주기는?",
      "sin θ를 θ로 근사한 단순 조화진동의 주기이다.",
      "2π√(ℓ/g)",
      "2π√(g/ℓ)",
      "πℓ/g"
    ],
    "en": [
      "What is the period of the small-angle linearization of the simple pendulum \\(\\theta''+(g/\\ell)\\sin\\theta=0\\)?",
      "It is the period of simple harmonic motion obtained by approximating \\(\\sin\\theta\\) by \\(\\theta\\).",
      "\\(2\\pi\\sqrt{\\ell/g}\\)",
      "\\(2\\pi\\sqrt{g/\\ell}\\)",
      "\\(\\pi\\ell/g\\)"
    ]
  },
  "ode-mechanics.legacy-4": {
    "source": [
      "힘 −U′(x)만 작용하는 질량 m의 보존 에너지는?",
      "시간 미분을 하면 x′(mx″+U′)=0이다.",
      "m(x′)²/2+U(x)",
      "m(x′)²+2U′(x)",
      "mx′+U(x)"
    ],
    "en": [
      "What is the conserved energy of a mass \\(m\\) subject only to the force \\(-U'(x)\\)?",
      "Differentiating with respect to time gives \\(x'(mx''+U')=0\\).",
      "\\(m(x')^2/2+U(x)\\)",
      "\\(m(x')^2+2U'(x)\\)",
      "\\(mx'+U(x)\\)"
    ]
  },
  "ode-mechanics.legacy-5": {
    "source": [
      "무감쇠계 x″+4x=cos(ωt)에서 양의 공명 각진동수는?",
      "외력 주파수가 고유 각진동수 √4와 일치해야 한다.",
      "2",
      "4",
      "1/2"
    ],
    "en": [
      "What is the positive resonant angular frequency of the undamped system \\(x''+4x=\\cos(\\omega t)\\)?",
      "The forcing frequency must equal the natural angular frequency \\(\\sqrt4\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-models.legacy-1": {
    "source": [
      "20°C 방에서 80°C인 물체가 뉴턴 냉각 법칙을 따라 10분 후 50°C다. 20분 후 온도는?",
      "주위와의 온도 차가 10분마다 절반이 된다.",
      "35°C",
      "25°C",
      "40°C"
    ],
    "en": [
      "An object initially at 80°C in a room at 20°C cools according to Newton's law and reaches 50°C after 10 minutes. What is its temperature after 20 minutes?",
      "The temperature difference from the surroundings halves every 10 minutes.",
      "35°C",
      "25°C",
      "40°C"
    ]
  },
  "ode-models.legacy-2": {
    "source": [
      "반감기가 3시간인 물질 80g은 9시간 후 얼마인가?",
      "반감기 세 번 동안 80(1/2)³으로 감소한다.",
      "10g",
      "20g",
      "30g"
    ],
    "en": [
      "A substance with a half-life of 3 hours initially weighs 80 g. How much remains after 9 hours?",
      "After three half-lives, the amount decreases to \\(80(1/2)^3\\).",
      "10 g",
      "20 g",
      "30 g"
    ]
  },
  "ode-models.legacy-3": {
    "source": [
      "용액이 잘 섞인 100L 탱크에서 분당 2L를 빼고 같은 양의 순수를 넣는다. 소금량 S의 식은?",
      "유출량은 유량 2에 농도 S/100을 곱한다.",
      "S′=−S/50",
      "S′=−2S",
      "S′=−S/100"
    ],
    "en": [
      "A well-mixed 100 L tank has 2 L of solution removed each minute and the same amount of pure water added. Which equation governs the amount of salt \\(S\\)?",
      "The outflow of salt is the flow rate 2 times the concentration \\(S/100\\).",
      "\\(S'=-S/50\\)",
      "\\(S'=-2S\\)",
      "\\(S'=-S/100\\)"
    ]
  },
  "ode-models.legacy-4": {
    "source": [
      "개체수 P의 증가율이 P′=0.1P(1−P/400)이다. 0보다 큰 평형 개체수는?",
      "증가율의 두 인자 중 두 번째가 0이 되어야 한다.",
      "400",
      "40",
      "4"
    ],
    "en": [
      "A population \\(P\\) has growth rate \\(P'=0.1P(1-P/400)\\). What is its positive equilibrium population?",
      "The second of the two factors in the growth rate must vanish.",
      "\\(400\\)",
      "\\(40\\)",
      "\\(4\\)"
    ]
  },
  "ode-models.legacy-5": {
    "source": [
      "아래 방향이 양이고 낙하 속도가 v≥0이다. 선형 저항에서 mv′=mg−kv이면 종단 속도는?",
      "중력과 저항이 같아져 가속도가 0이다.",
      "mg/k",
      "k/mg",
      "g/k"
    ],
    "en": [
      "Take downward as positive and let the falling speed be \\(v\\ge0\\). Under linear drag, \\(mv'=mg-kv\\). What is the terminal velocity?",
      "Gravity and drag balance, making acceleration zero.",
      "\\(mg/k\\)",
      "\\(k/(mg)\\)",
      "\\(g/k\\)"
    ]
  },
  "ode-nonlinear.legacy-1": {
    "source": [
      "x′=x²−y, y′=x+y에서 (0,1)의 속도는?",
      "우변에 x=0, y=1을 대입한다.",
      "(−1,1)",
      "(1,−1)",
      "(0,0)"
    ],
    "en": [
      "For \\(x'=x^2-y,\\ y'=x+y\\), what is the velocity at \\((0,1)\\)?",
      "Substitute \\(x=0,\\ y=1\\) into the right-hand sides.",
      "\\((-1,1)\\)",
      "\\((1,-1)\\)",
      "\\((0,0)\\)"
    ]
  },
  "ode-nonlinear.legacy-2": {
    "source": [
      "자율계 z′=F(z)의 평형점 p를 찾는 식은?",
      "상수 궤도에서는 시간도함수가 0이다.",
      "F(p)=0",
      "DF(p)=0",
      "F(p)=p"
    ],
    "en": [
      "Which equation determines an equilibrium \\(p\\) of the autonomous system \\(z'=F(z)\\)?",
      "The time derivative of a constant trajectory is zero.",
      "\\(F(p)=0\\)",
      "\\(DF(p)=0\\)",
      "\\(F(p)=p\\)"
    ]
  },
  "ode-nonlinear.legacy-3": {
    "source": [
      "x′=f(x,y), y′=g(x,y)에서 f≠0인 곳의 궤도 기울기는?",
      "시간에 대한 두 도함수의 비 dy/dx를 구한다.",
      "g/f",
      "f/g",
      "fg"
    ],
    "en": [
      "For \\(x'=f(x,y),\\ y'=g(x,y)\\), what is the slope of a trajectory where \\(f\\ne0\\)?",
      "Take the ratio of the time derivatives to obtain \\(dy/dx\\).",
      "\\(g/f\\)",
      "\\(f/g\\)",
      "\\(fg\\)"
    ]
  },
  "ode-nonlinear.legacy-4": {
    "source": [
      "x′=x(1−y), y′=y(x−1)에서 x=0으로 출발한 해는?",
      "x=0 위에서 첫 성분은 0이고 해가 유일하다.",
      "x=0을 유지한다",
      "즉시 x=1이 된다",
      "항상 원점에 멈춘다"
    ],
    "en": [
      "For \\(x'=x(1-y),\\ y'=y(x-1)\\), what happens to a solution starting on \\(x=0\\)?",
      "On \\(x=0\\), the first component is zero, and solutions are unique.",
      "It remains on \\(x=0\\).",
      "It immediately reaches \\(x=1\\).",
      "It always stays at the origin."
    ]
  },
  "ode-nonlinear.legacy-5": {
    "source": [
      "y′=y², y(0)=1의 해가 t=1에서 막히는 이유는?",
      "해는 1/(1−t)이므로 매끄러운 벡터장도 유한 시간 발산이 가능하다.",
      "크기가 무한대로 발산한다",
      "우변이 불연속이다",
      "매 시점에 해가 여러 개다"
    ],
    "en": [
      "Why does the solution of \\(y'=y^2,\\ y(0)=1\\) fail to extend through \\(t=1\\)?",
      "The solution is \\(1/(1-t)\\), so finite-time blow-up is possible even for a smooth vector field.",
      "Its magnitude diverges to infinity.",
      "The right-hand side is discontinuous.",
      "There are multiple solutions at each time."
    ]
  },
  "ode-numeric.legacy-1": {
    "source": [
      "y′=t+y, y(0)=1에서 보폭 0.1로 전진 오일러 한 걸음을 하면?",
      "왼쪽 끝 기울기 1에 보폭 0.1을 곱해 더한다.",
      "1.1",
      "1.2",
      "1.01"
    ],
    "en": [
      "Starting from \\(y'=t+y,\\ y(0)=1\\), what does one forward Euler step of size 0.1 give?",
      "Multiply the slope 1 at the left endpoint by the step size 0.1 and add it.",
      "\\(1.1\\)",
      "\\(1.2\\)",
      "\\(1.01\\)"
    ]
  },
  "ode-numeric.legacy-2": {
    "source": [
      "전진 오일러법으로 y′=−4y를 적분할 때 크기가 매 걸음 줄어드는 양의 보폭 범위는?",
      "증폭인자 1−4h가 −1과 1 사이여야 한다.",
      "0<h<1/2",
      "0<h<1",
      "h>1/2"
    ],
    "en": [
      "When integrating \\(y'=-4y\\) by forward Euler, which positive step sizes make the magnitude decrease at every step?",
      "The amplification factor \\(1-4h\\) must lie strictly between \\(-1\\) and 1.",
      "\\(0<h<1/2\\)",
      "\\(0<h<1\\)",
      "\\(h>1/2\\)"
    ]
  },
  "ode-numeric.legacy-3": {
    "source": [
      "충분히 매끄러운 비강성 문제에서 고전적 RK4의 보폭을 절반으로 줄이면 고정 시간의 주도 오차는 약 몇 배인가?",
      "전역 오차의 주도항은 h⁴에 비례한다.",
      "1/16배",
      "1/4배",
      "1/2배"
    ],
    "en": [
      "For a sufficiently smooth nonstiff problem, by approximately what factor does the leading error at a fixed time change when the classical RK4 step size is halved?",
      "The leading term in the global error is proportional to \\(h^4\\).",
      "A factor of 1/16",
      "A factor of 1/4",
      "A factor of 1/2"
    ]
  },
  "ode-numeric.legacy-4": {
    "source": [
      "후진 오일러법을 y′=−ay에 쓸 때(a>0) 한 걸음의 증폭인자는?",
      "새 시점의 y로 기울기를 계산해 방정식을 푼다.",
      "1/(1+ah)",
      "1−ah",
      "1/(1−ah)"
    ],
    "en": [
      "What is the amplification factor of one backward Euler step applied to \\(y'=-ay\\), where \\(a>0\\)?",
      "Compute the slope using the new value of \\(y\\) and solve the resulting equation.",
      "\\(1/(1+ah)\\)",
      "\\(1-ah\\)",
      "\\(1/(1-ah)\\)"
    ]
  },
  "ode-numeric.legacy-5": {
    "source": [
      "적응형 적분에서 추정 오차가 허용 한도를 넘은 걸음은 어떻게 하는가?",
      "보폭을 줄이면 국소 절단 오차를 줄일 수 있다.",
      "보폭을 줄여 다시 계산한다",
      "그 결과를 그대로 확정한다",
      "초기값을 바꾼다"
    ],
    "en": [
      "In adaptive integration, what is done with a step whose estimated error exceeds the tolerance?",
      "Reducing the step size can reduce the local truncation error.",
      "Reduce the step size and recompute.",
      "Accept the result unchanged.",
      "Change the initial value."
    ]
  },
  "ode-pde.legacy-1": {
    "source": [
      "구간 (0,L)에서 양 끝 온도가 0인 열방정식의 분리해 공간 고유함수는?",
      "사인은 양 끝의 동차 디리클레 조건을 만족한다.",
      "sin(nπx/L), n≥1",
      "cos(nπx/L), n≥0",
      "상수함수만 가능"
    ],
    "en": [
      "For the heat equation on \\((0,L)\\) with temperature zero at both endpoints, what are the spatial eigenfunctions of separated solutions?",
      "Sine functions satisfy the homogeneous Dirichlet conditions at both endpoints.",
      "\\(\\sin(n\\pi x/L),\\ n\\ge1\\)",
      "\\(\\cos(n\\pi x/L),\\ n\\ge0\\)",
      "Only constant functions are possible."
    ]
  },
  "ode-pde.legacy-2": {
    "source": [
      "uₜ=κuₓₓ의 초기 모드 sin(kx)의 시간 인자는?",
      "공간 두 번 미분은 −k²를 곱한다.",
      "e^(−κk²t)",
      "e^(κkt)",
      "cos(κkt)"
    ],
    "en": [
      "For \\(u_t=\\kappa u_{xx}\\), what is the time factor corresponding to the initial mode \\(\\sin(kx)\\)?",
      "Taking two spatial derivatives multiplies the mode by \\(-k^2\\).",
      "\\(e^{-\\kappa k^2t}\\)",
      "\\(e^{\\kappa kt}\\)",
      "\\(\\cos(\\kappa kt)\\)"
    ]
  },
  "ode-pde.legacy-3": {
    "source": [
      "uₜₜ=c²uₓₓ에서 공간모드 sin(kx)의 시간 각진동수는?(c,k>0)",
      "시간 계수는 T″+(ck)²T=0을 만족한다.",
      "ck",
      "ck²",
      "c/k"
    ],
    "en": [
      "For \\(u_{tt}=c^2u_{xx}\\), what is the angular frequency in time of the spatial mode \\(\\sin(kx)\\), where \\(c,k>0\\)?",
      "The time coefficient satisfies \\(T''+(ck)^2T=0\\).",
      "\\(ck\\)",
      "\\(ck^2\\)",
      "\\(c/k\\)"
    ]
  },
  "ode-pde.legacy-4": {
    "source": [
      "초기 온도를 고유함수 급수로 펼칠 때 각 계수를 분리하는 성질은?",
      "다른 모드끼리의 내적이 0이어서 한 계수를 추출할 수 있다.",
      "직교성",
      "양의성",
      "모든 항의 주기가 같음"
    ],
    "en": [
      "When expanding the initial temperature in an eigenfunction series, which property allows individual coefficients to be isolated?",
      "Distinct modes have zero inner product, allowing one coefficient to be extracted.",
      "Orthogonality",
      "Positivity",
      "All terms have the same period."
    ]
  },
  "ode-pde.legacy-5": {
    "source": [
      "단열된 끝점에서 열방정식의 경계조건은?",
      "열유속은 온도의 법선 방향 기울기에 비례한다.",
      "공간 법선 도함수가 0",
      "온도가 0",
      "시간 도함수가 항상 양수"
    ],
    "en": [
      "What boundary condition is imposed at an insulated endpoint for the heat equation?",
      "Heat flux is proportional to the normal derivative of temperature.",
      "The spatial normal derivative is zero.",
      "The temperature is zero.",
      "The time derivative is always positive."
    ]
  },
  "ode-phase.legacy-1": {
    "source": [
      "x′=y, y′=x−y의 x-널클라인은 어디인가?",
      "x-널클라인은 첫째 성분이 0인 점의 집합이다.",
      "y=0",
      "x=y",
      "x=0"
    ],
    "en": [
      "Where is the \\(x\\)-nullcline for \\(x'=y,\\ y'=x-y\\)?",
      "The \\(x\\)-nullcline is the set of points where the first component vanishes.",
      "\\(y=0\\)",
      "\\(x=y\\)",
      "\\(x=0\\)"
    ]
  },
  "ode-phase.legacy-2": {
    "source": [
      "x′=y, y′=−x에서 (0,2)의 속도 방향은?",
      "속도 벡터는 (2,0)이다.",
      "오른쪽",
      "왼쪽",
      "아래쪽"
    ],
    "en": [
      "For \\(x'=y,\\ y'=-x\\), in which direction does the velocity point at \\((0,2)\\)?",
      "The velocity vector is \\((2,0)\\).",
      "Right",
      "Left",
      "Down"
    ]
  },
  "ode-phase.legacy-3": {
    "source": [
      "평면 자율계의 해가 유일하면 서로 다른 두 궤적이 정칙점에서 만날 수 있는가?",
      "교점을 초기조건으로 한 해의 유일성을 적용한다.",
      "만나면 같은 궤적이다",
      "직각으로만 만난다",
      "언제나 교차한다"
    ],
    "en": [
      "If solutions of a planar autonomous system are unique, can two distinct trajectories meet at a regular point?",
      "Apply uniqueness to the solution with the intersection as initial condition.",
      "If they meet, they are the same trajectory.",
      "They meet only at right angles.",
      "They always cross."
    ]
  },
  "ode-phase.legacy-4": {
    "source": [
      "x′=x, y′=−y에서 (1,1)을 지나는 궤도 위에 일정한 값은?",
      "(xy)′=xy−xy=0이다.",
      "xy",
      "x+y",
      "x²+y²"
    ],
    "en": [
      "For \\(x'=x,\\ y'=-y\\), which quantity is constant along the trajectory through \\((1,1)\\)?",
      "\\((xy)'=xy-xy=0\\).",
      "\\(xy\\)",
      "\\(x+y\\)",
      "\\(x^2+y^2\\)"
    ]
  },
  "ode-phase.legacy-5": {
    "source": [
      "안장점으로 정방향 시간에 접근하는 궤도들이 이루는 집합은?",
      "안정 다양체의 점은 시간이 지날수록 평형점에 접근한다.",
      "안정 다양체",
      "불안정 다양체",
      "널클라인 전체"
    ],
    "en": [
      "What is the set formed by trajectories approaching a saddle point in forward time?",
      "Points of the stable manifold approach the equilibrium as time increases.",
      "The stable manifold",
      "The unstable manifold",
      "The entire nullcline"
    ]
  },
  "ode-picard.legacy-1": {
    "source": [
      "y′=y, y(0)=1의 피카르 반복을 y₀(t)=1로 시작할 때 y₂(t)는?",
      "y₁=1+t를 적분식에 다시 대입한다.",
      "1+t+t²/2",
      "1+t²",
      "e^t"
    ],
    "en": [
      "For \\(y'=y,\\ y(0)=1\\), start Picard iteration with \\(y_0(t)=1\\). What is \\(y_2(t)\\)?",
      "Substitute \\(y_1=1+t\\) back into the integral equation.",
      "\\(1+t+t^2/2\\)",
      "\\(1+t^2\\)",
      "\\(e^t\\)"
    ]
  },
  "ode-picard.legacy-2": {
    "source": [
      "피카르 적분연산자의 균등노름 립시츠 상계를 Lh로 잡았다. 수축을 보장하는 조건은?",
      "반복 사이의 거리가 매번 1보다 작은 인자로 줄어든다.",
      "Lh<1",
      "Lh>1",
      "h=L"
    ],
    "en": [
      "Suppose \\(Lh\\) is an upper bound for the Lipschitz constant of the Picard integral operator in the uniform norm. Which condition guarantees a contraction?",
      "Distances between iterates shrink at each step by a factor smaller than 1.",
      "\\(Lh<1\\)",
      "\\(Lh>1\\)",
      "\\(h=L\\)"
    ]
  },
  "ode-picard.legacy-3": {
    "source": [
      "클레로 식 y=xy′+(y′)²에서 기울기 c인 직선해는?",
      "y′=c를 대입한다.",
      "y=cx+c²",
      "y=cx²+c",
      "y=c²x"
    ],
    "en": [
      "In Clairaut's equation \\(y=xy'+(y')^2\\), what is the straight-line solution with slope \\(c\\)?",
      "Substitute \\(y'=c\\).",
      "\\(y=cx+c^2\\)",
      "\\(y=cx^2+c\\)",
      "\\(y=c^2x\\)"
    ]
  },
  "ode-picard.legacy-4": {
    "source": [
      "직선족 y=cx+c²의 포락선을 매개변수 제거로 얻으면?",
      "x+2c=0으로부터 c=−x/2를 대입한다.",
      "y=−x²/4",
      "y=x²/4",
      "y=−x²"
    ],
    "en": [
      "What is the envelope of the family of lines \\(y=cx+c^2\\), obtained by eliminating the parameter?",
      "From \\(x+2c=0\\), substitute \\(c=-x/2\\).",
      "\\(y=-x^2/4\\)",
      "\\(y=x^2/4\\)",
      "\\(y=-x^2\\)"
    ]
  },
  "ode-picard.legacy-5": {
    "source": [
      "y′=f(t,y)에서 f와 ∂f/∂y가 초기점 주위에서 연속이면 어떤 결론이 따르는가?",
      "작은 직사각형에서 ∂f/∂y가 유계이므로 상태변수에 립시츠이다.",
      "그 초기값에서 국소해가 유일하다",
      "반드시 주기해가 있다",
      "항상 전역에서 유계다"
    ],
    "en": [
      "For \\(y'=f(t,y)\\), what follows if \\(f\\) and \\(\\partial f/\\partial y\\) are continuous near the initial point?",
      "On a small rectangle, \\(\\partial f/\\partial y\\) is bounded, so \\(f\\) is Lipschitz in the state variable.",
      "The local solution for that initial value is unique.",
      "A periodic solution must exist.",
      "It is always globally bounded."
    ]
  },
  "ode-planar-system.legacy-1": {
    "source": [
      "두 1차식 x′=2x+y, y′=−x+3y를 벡터식으로 쓸 때 계수행렬의 둘째 행은?",
      "둘째 도함수 식에서 x와 y의 계수를 순서대로 읽는다.",
      "(−1,3)",
      "(1,3)",
      "(2,1)"
    ],
    "en": [
      "When writing \\(x'=2x+y,\\ y'=-x+3y\\) as a vector equation, what is the second row of the coefficient matrix?",
      "Read the coefficients of \\(x\\) and \\(y\\) in order from the second derivative equation.",
      "\\((-1,3)\\)",
      "\\((1,3)\\)",
      "\\((2,1)\\)"
    ]
  },
  "ode-planar-system.legacy-2": {
    "source": [
      "X′=AX에서 A=diag(−1,2), X(0)=(2,3)이면 X(t)는?",
      "서로 결합되지 않은 두 스칼라 초기값 문제를 푼다.",
      "(2e^(−t),3e^(2t))",
      "(2e^t,3e^(−2t))",
      "(2−t,3+2t)"
    ],
    "en": [
      "For \\(X'=AX\\) with \\(A=\\operatorname{diag}(-1,2)\\) and \\(X(0)=(2,3)\\), what is \\(X(t)\\)?",
      "Solve the two uncoupled scalar initial value problems.",
      "\\((2e^{-t},3e^{2t})\\)",
      "\\((2e^t,3e^{-2t})\\)",
      "\\((2-t,3+2t)\\)"
    ]
  },
  "ode-planar-system.legacy-3": {
    "source": [
      "x′=y, y′=−4x에서 두 식을 하나로 합친 x의 방정식은?",
      "첫 식을 미분하고 둘째 식으로 y′를 대체한다.",
      "x″+4x=0",
      "x″−4x=0",
      "x′+4x=0"
    ],
    "en": [
      "Combining \\(x'=y,\\ y'=-4x\\), what single equation does \\(x\\) satisfy?",
      "Differentiate the first equation and substitute for \\(y'\\) using the second.",
      "\\(x''+4x=0\\)",
      "\\(x''-4x=0\\)",
      "\\(x'+4x=0\\)"
    ]
  },
  "ode-planar-system.legacy-4": {
    "source": [
      "x′=Ax에서 서로 독립인 두 해 X₁, X₂를 알 때 평면계의 일반해는?",
      "선형 동차식의 중첩과 해공간의 차원 2를 쓴다.",
      "c₁X₁+c₂X₂",
      "c₁X₁X₂",
      "X₁∘X₂"
    ],
    "en": [
      "Given two linearly independent solutions \\(X_1,X_2\\) of \\(x'=Ax\\), what is the general solution of the planar system?",
      "Use superposition for homogeneous linear equations and the fact that the solution space has dimension 2.",
      "\\(c_1X_1+c_2X_2\\)",
      "\\(c_1X_1X_2\\)",
      "\\(X_1\\circ X_2\\)"
    ]
  },
  "ode-planar-system.legacy-5": {
    "source": [
      "A의 두 고유값이 1,2이고 대응 고유벡터가 v,w이다. 초기 벡터 v−w의 해는?",
      "초기 벡터를 고유방향 성분으로 나누어 각각 전파한다.",
      "e^t v−e^(2t) w",
      "e^t(v−w)",
      "e^(2t)(v−w)"
    ],
    "en": [
      "The eigenvalues of \\(A\\) are 1 and 2, with corresponding eigenvectors \\(v,w\\). What solution starts at \\(v-w\\)?",
      "Decompose the initial vector into eigenvector components and propagate each separately.",
      "\\(e^tv-e^{2t}w\\)",
      "\\(e^t(v-w)\\)",
      "\\(e^{2t}(v-w)\\)"
    ]
  },
  "ode-plane.legacy-1": {
    "source": [
      "실수 2×2 행렬 A에서 det A<0이면 x′=Ax의 원점은?",
      "두 고유값은 실수이고 부호가 반대이다.",
      "안장점",
      "중심점",
      "안정 결절점"
    ],
    "en": [
      "For a real \\(2\\times2\\) matrix \\(A\\) with \\(\\det A<0\\), what type of equilibrium is the origin of \\(x'=Ax\\)?",
      "The two eigenvalues are real and have opposite signs.",
      "A saddle point",
      "A center",
      "A stable node"
    ]
  },
  "ode-plane.legacy-2": {
    "source": [
      "tr A=−3, det A=2인 2차원 선형계의 고유값은?",
      "특성다항식은 λ²+3λ+2이다.",
      "−1, −2",
      "1, 2",
      "−3, 2"
    ],
    "en": [
      "What are the eigenvalues of a two-dimensional linear system with \\(\\operatorname{tr}A=-3,\\ \\det A=2\\)?",
      "The characteristic polynomial is \\(\\lambda^2+3\\lambda+2\\).",
      "\\(-1,-2\\)",
      "\\(1,2\\)",
      "\\(-3,2\\)"
    ]
  },
  "ode-plane.legacy-3": {
    "source": [
      "x′=−y, y′=x에서 (1,0)을 지나는 궤도는?",
      "반지름 제곱은 일정하고 (1,0)에서 속도는 위쪽이다.",
      "반시계 방향 단위원",
      "시계 방향 단위원",
      "원점으로 가는 직선"
    ],
    "en": [
      "For \\(x'=-y,\\ y'=x\\), what is the trajectory through \\((1,0)\\)?",
      "The squared radius is constant, and the velocity at \\((1,0)\\) points upward.",
      "The counterclockwise unit circle",
      "The clockwise unit circle",
      "A straight line toward the origin"
    ]
  },
  "ode-plane.legacy-4": {
    "source": [
      "tr A=2, det A=5인 평면 선형계의 원점은?",
      "고유값은 1±2i라서 회전하면서 멀어진다.",
      "불안정 나선점",
      "안정 나선점",
      "안장점"
    ],
    "en": [
      "For a planar linear system with \\(\\operatorname{tr}A=2,\\ \\det A=5\\), what type of equilibrium is the origin?",
      "The eigenvalues are \\(1\\pm2i\\), so solutions rotate while moving away.",
      "An unstable spiral",
      "A stable spiral",
      "A saddle point"
    ]
  },
  "ode-plane.legacy-5": {
    "source": [
      "서로 다른 실수 고유값을 갖는 평면 선형계에서 각 고유벡터가 만드는 직선은?",
      "그 직선 위 해는 고유벡터의 스칼라배로 남는다.",
      "흐름에 대해 불변이다",
      "시간마다 수직이 된다",
      "항상 평형점만 담는다"
    ],
    "en": [
      "In a planar linear system with distinct real eigenvalues, what property does the line spanned by each eigenvector have?",
      "Solutions on that line remain scalar multiples of the eigenvector.",
      "It is invariant under the flow.",
      "The lines become perpendicular at each time.",
      "It always contains only equilibria."
    ]
  },
  "ode-reduce.legacy-1": {
    "source": [
      "y″=F(y,y′)에서 독립변수 t가 식에 직접 등장하지 않고 궤도에서 y′≠0일 때 v(y)=y′로 두면 y″는?",
      "dv/dt=(dv/dy)(dy/dt)에 연쇄법칙을 적용한다.",
      "v dv/dy",
      "dv/dy",
      "v²"
    ],
    "en": [
      "In \\(y''=F(y,y')\\), the independent variable \\(t\\) does not appear explicitly. If \\(y'\\ne0\\) along a trajectory and \\(v(y)=y'\\), what is \\(y''\\)?",
      "Apply the chain rule \\(dv/dt=(dv/dy)(dy/dt)\\).",
      "\\(v\\,dv/dy\\)",
      "\\(dv/dy\\)",
      "\\(v^2\\)"
    ]
  },
  "ode-reduce.legacy-2": {
    "source": [
      "y″=F(t,y′)에는 y가 직접 등장하지 않는다. 차수를 낮추는 치환은?",
      "v′=F(t,v)가 1차 방정식이다.",
      "v=y′",
      "v=e^y",
      "v=ty"
    ],
    "en": [
      "The equation \\(y''=F(t,y')\\) does not explicitly contain \\(y\\). Which substitution reduces its order?",
      "The equation \\(v'=F(t,v)\\) is first order.",
      "\\(v=y'\\)",
      "\\(v=e^y\\)",
      "\\(v=ty\\)"
    ]
  },
  "ode-reduce.legacy-3": {
    "source": [
      "y″=−y³에 y′를 곱해 얻는 보존량은?",
      "이 양의 도함수는 y′(y″+y³)=0이다.",
      "(y′)²/2+y⁴/4",
      "(y′)²/2−y⁴/4",
      "y′+y⁴"
    ],
    "en": [
      "Which conserved quantity is obtained by multiplying \\(y''=-y^3\\) by \\(y'\\)?",
      "The derivative of this quantity is \\(y'(y''+y^3)=0\\).",
      "\\((y')^2/2+y^4/4\\)",
      "\\((y')^2/2-y^4/4\\)",
      "\\(y'+y^4\\)"
    ]
  },
  "ode-reduce.legacy-4": {
    "source": [
      "두 탱크가 외부 유출입 없이 용질을 주고받는다. 용질량 x,y의 관계는?",
      "탱크 사이 이동은 전체 질량을 바꾸지 않는다.",
      "x′+y′=0",
      "x′−y′=0이 항상 성립",
      "x+y=0"
    ],
    "en": [
      "Two tanks exchange solute without external inflow or outflow. What relation holds between the amounts \\(x,y\\) of solute?",
      "Transfer between the tanks does not change the total mass.",
      "\\(x'+y'=0\\)",
      "\\(x'-y'=0\\) always holds.",
      "\\(x+y=0\\)"
    ]
  },
  "ode-reduce.legacy-5": {
    "source": [
      "2차 진동식 q″+q+q³=0에 p=q′를 쓰면 p′는?",
      "원래 2차 도함수가 새 변수의 1차 도함수이다.",
      "−q−q³",
      "p+q³",
      "−p−p³"
    ],
    "en": [
      "For the second-order oscillator equation \\(q''+q+q^3=0\\), let \\(p=q'\\). What is \\(p'\\)?",
      "The original second derivative is the first derivative of the new variable.",
      "\\(-q-q^3\\)",
      "\\(p+q^3\\)",
      "\\(-p-p^3\\)"
    ]
  },
  "ode-second.legacy-1": {
    "source": [
      "y″−4y′+4y=0의 독립인 해 한 쌍은?",
      "특성근 2가 중복되어 두 번째 해에 t가 붙는다.",
      "e^(2t), te^(2t)",
      "e^(2t), e^(−2t)",
      "cos(2t), sin(2t)"
    ],
    "en": [
      "Which pair consists of linearly independent solutions of \\(y''-4y'+4y=0\\)?",
      "The characteristic root 2 is repeated, so the second solution has a factor of \\(t\\).",
      "\\(e^{2t},te^{2t}\\)",
      "\\(e^{2t},e^{-2t}\\)",
      "\\(\\cos(2t),\\sin(2t)\\)"
    ]
  },
  "ode-second.legacy-2": {
    "source": [
      "y″+9y=0, y(0)=0, y′(0)=6의 해는?",
      "초기 속도는 사인 계수의 세 배다.",
      "2sin(3t)",
      "6sin(3t)",
      "2cos(3t)"
    ],
    "en": [
      "What is the solution of \\(y''+9y=0,\\ y(0)=0,\\ y'(0)=6\\)?",
      "The initial velocity is three times the sine coefficient.",
      "\\(2\\sin(3t)\\)",
      "\\(6\\sin(3t)\\)",
      "\\(2\\cos(3t)\\)"
    ]
  },
  "ode-second.legacy-3": {
    "source": [
      "y″+y=cos t에 합당한 특수해 후보는?",
      "우변이 동차해와 공명하므로 t를 곱한다.",
      "t(Acos t+Bsin t)",
      "Acos t+Bsin t",
      "Aexp(t)"
    ],
    "en": [
      "Which trial particular solution is appropriate for \\(y''+y=\\cos t\\)?",
      "The forcing term resonates with a homogeneous solution, so multiply by \\(t\\).",
      "\\(t(A\\cos t+B\\sin t)\\)",
      "\\(A\\cos t+B\\sin t\\)",
      "\\(A\\exp(t)\\)"
    ]
  },
  "ode-second.legacy-4": {
    "source": [
      "y₁=e^t, y₂=e^(−t)에 대해 W=y₁y₂′−y₁′y₂의 값은?",
      "두 곱의 값은 각각 −1과 1이다.",
      "−2",
      "0",
      "2e^t"
    ],
    "en": [
      "For \\(y_1=e^t,\\ y_2=e^{-t}\\), what is \\(W=y_1y_2'-y_1'y_2\\)?",
      "The two products are \\(-1\\) and 1, respectively.",
      "\\(-2\\)",
      "\\(0\\)",
      "\\(2e^t\\)"
    ]
  },
  "ode-second.legacy-5": {
    "source": [
      "y″+2y′+5y=0의 실수해가 보이는 거동은?",
      "특성근은 −1±2i이므로 진폭이 e^(−t)로 줄어든다.",
      "감쇠 진동",
      "무감쇠 진동",
      "단조 지수 성장"
    ],
    "en": [
      "What behavior do real solutions of \\(y''+2y'+5y=0\\) exhibit?",
      "The characteristic roots are \\(-1\\pm2i\\), so the amplitude decays as \\(e^{-t}\\).",
      "Damped oscillations",
      "Undamped oscillations",
      "Monotone exponential growth"
    ]
  },
  "ode-series.legacy-1": {
    "source": [
      "y″+y=0에 y=Σaₙxⁿ을 대입한 점화식은?",
      "y″의 xⁿ 계수는 (n+2)(n+1)aₙ₊₂이다.",
      "aₙ₊₂=−aₙ/((n+2)(n+1))",
      "aₙ₊₂=−aₙ",
      "aₙ₊₁=aₙ/(n+1)"
    ],
    "en": [
      "What recurrence results from substituting \\(y=\\sum_n a_nx^n\\) into \\(y''+y=0\\)?",
      "The coefficient of \\(x^n\\) in \\(y''\\) is \\((n+2)(n+1)a_{n+2}\\).",
      "\\(a_{n+2}=-a_n/((n+2)(n+1))\\)",
      "\\(a_{n+2}=-a_n\\)",
      "\\(a_{n+1}=a_n/(n+1)\\)"
    ]
  },
  "ode-series.legacy-2": {
    "source": [
      "y″=xy, y(0)=1, y′(0)=0에서 x³의 계수는?",
      "y‴(0)=y(0)+0·y′(0)=1이고 3!로 나눈다.",
      "1/6",
      "1/3",
      "0"
    ],
    "en": [
      "For \\(y''=xy,\\ y(0)=1,\\ y'(0)=0\\), what is the coefficient of \\(x^3\\)?",
      "We have \\(y'''(0)=y(0)+0\\cdot y'(0)=1\\), and divide by \\(3!\\).",
      "\\(1/6\\)",
      "\\(1/3\\)",
      "\\(0\\)"
    ]
  },
  "ode-series.legacy-3": {
    "source": [
      "x²y″+xy′−4y=0에서 y=xʳ의 지표방정식은?",
      "r(r−1)+r−4를 정리한다.",
      "r²−4=0",
      "r²+r−4=0",
      "r(r−1)−4=0"
    ],
    "en": [
      "What is the indicial equation obtained from \\(y=x^r\\) in \\(x^2y''+xy'-4y=0\\)?",
      "Simplify \\(r(r-1)+r-4\\).",
      "\\(r^2-4=0\\)",
      "\\(r^2+r-4=0\\)",
      "\\(r(r-1)-4=0\\)"
    ]
  },
  "ode-series.legacy-4": {
    "source": [
      "표준형 y″+p(x)y′+q(x)y=0에서 x=0이 보통점인 충분조건은?",
      "계수가 그 점에서 해석적이면 보통점 멱급수 전개가 가능하다.",
      "p와 q가 0 부근에서 해석적이다",
      "p(0)=q(0)=0이다",
      "p와 q가 서로 같다"
    ],
    "en": [
      "For the standard form \\(y''+p(x)y'+q(x)y=0\\), what is a sufficient condition for \\(x=0\\) to be an ordinary point?",
      "If the coefficients are analytic at that point, a power series expansion at an ordinary point is possible.",
      "\\(p\\) and \\(q\\) are analytic near 0.",
      "\\(p(0)=q(0)=0\\).",
      "\\(p\\) and \\(q\\) are equal."
    ]
  },
  "ode-series.legacy-5": {
    "source": [
      "프로베니우스 해법의 기본 가정 꼴은?",
      "지표 r을 미정으로 두어 정칙특이점 주위에서 선도 차수를 맞춘다.",
      "xʳΣaₙxⁿ (a₀≠0)",
      "e^(rx)만 사용",
      "Σaₙsin(nx)만 사용"
    ],
    "en": [
      "What is the basic ansatz in the Frobenius method?",
      "Leave the exponent \\(r\\) undetermined to match the leading order near a regular singular point.",
      "\\(x^r\\sum_n a_nx^n\\), with \\(a_0\\ne0\\)",
      "Use only \\(e^{rx}\\)",
      "Use only \\(\\sum_n a_n\\sin(nx)\\)"
    ]
  },
  "ode-strange.legacy-1": {
    "source": [
      "가까운 초기조건 간 거리가 작을 때 대략 d(t)≈d(0)e^(λt)로 자란다. 민감한 의존성에 해당하는 부호는?",
      "양의 최대 리아푸노프 지수는 국소 오차의 평균 지수성장을 나타낸다.",
      "λ>0",
      "λ<0",
      "λ=0만"
    ],
    "en": [
      "For nearby initial conditions, suppose their small separation grows approximately as \\(d(t)\\approx d(0)e^{\\lambda t}\\). Which sign corresponds to sensitive dependence?",
      "A positive maximal Lyapunov exponent represents average exponential growth of local errors.",
      "\\(\\lambda>0\\)",
      "\\(\\lambda<0\\)",
      "Only \\(\\lambda=0\\)"
    ]
  },
  "ode-strange.legacy-2": {
    "source": [
      "포앵카레 단면이 3차원 흐름의 정칙점에서 횡단이면 그 단면의 차원은?",
      "흐름 방향에 횡단인 여차원 1의 단면이다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "If a Poincaré section is transverse at a regular point of a three-dimensional flow, what is the dimension of the section?",
      "It has codimension one and is transverse to the flow direction.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ]
  },
  "ode-strange.legacy-3": {
    "source": [
      "이상끌개에서 반복적인 늘임과 접힘 중 접힘이 하는 역할은?",
      "국소적 분리와 전체적 유계성이 함께 나타날 수 있다.",
      "늘어난 궤도들이 유계 영역 안에 머물도록 한다",
      "모든 궤도가 한 고정점이 되게 한다",
      "시간을 이산화해야만 하게 한다"
    ],
    "en": [
      "In the repeated stretching and folding of a strange attractor, what role does folding play?",
      "Local separation and global boundedness can coexist.",
      "It keeps stretched trajectories within a bounded region.",
      "It makes every trajectory a single fixed point.",
      "It necessarily discretizes time."
    ]
  },
  "ode-strange.legacy-4": {
    "source": [
      "끌개로 향하는 초기점들의 집합은?",
      "장시간 후 해당 끌개에 접근하는 점을 모은 집합이다.",
      "흡인 영역",
      "고유공간",
      "널클라인"
    ],
    "en": [
      "What is the set of initial points whose trajectories tend to an attractor called?",
      "It consists of points that approach the attractor after a long time.",
      "The basin of attraction",
      "An eigenspace",
      "A nullcline"
    ]
  },
  "ode-strange.legacy-5": {
    "source": [
      "연속시간 매끄러운 자율 흐름의 비평형 주기궤도에서 접선 방향의 한 주기 승수는?",
      "시간을 조금 옮긴 해는 같은 궤도 위에서 한 바퀴 뒤 같은 위상 차를 갖는다.",
      "1",
      "0",
      "−1"
    ],
    "en": [
      "For a nonequilibrium periodic orbit of a smooth autonomous continuous-time flow, what is the one-period multiplier in the tangent direction?",
      "A small time shift gives a solution on the same orbit with the same phase difference after one revolution.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ]
  },
  "ode-wronsk.legacy-1": {
    "source": [
      "y″+p(t)y′+q(t)y=0의 두 해의 론스키안 W가 만족하는 식은?",
      "W를 미분하고 각 y″를 원식으로 치환한다.",
      "W′=−pW",
      "W′=qW",
      "W″=pW"
    ],
    "en": [
      "Which equation does the Wronskian \\(W\\) of two solutions of \\(y''+p(t)y'+q(t)y=0\\) satisfy?",
      "Differentiate \\(W\\) and substitute for each \\(y''\\) using the original equation.",
      "\\(W'=-pW\\)",
      "\\(W'=qW\\)",
      "\\(W''=pW\\)"
    ]
  },
  "ode-wronsk.legacy-2": {
    "source": [
      "연속계수 동차 선형계에서 기본해 후보들의 행렬식이 어떤 시점에 0이 아니면?",
      "행렬식 진화식은 초기 행렬식에 지수 인자를 곱한다.",
      "같은 정의구간에서 계속 0이 아니다",
      "매 주기마다 0이 된다",
      "항상 정확히 1이다"
    ],
    "en": [
      "In a homogeneous linear system with continuous coefficients, what happens if the determinant of a matrix of candidate fundamental solutions is nonzero at some time?",
      "The determinant evolution formula multiplies the initial determinant by an exponential factor.",
      "It remains nonzero throughout the same interval of definition.",
      "It becomes zero once every period.",
      "It is always exactly 1."
    ]
  },
  "ode-wronsk.legacy-3": {
    "source": [
      "n차 선형 방정식을 1차 벡터계로 바꿀 때 자연스러운 상태는?",
      "n개의 초기조건을 담고 연속된 성분의 도함수를 다음 성분으로 쓴다.",
      "(y,y′,…,y⁽ⁿ⁻¹⁾)",
      "y만 사용",
      "최고차 도함수 하나"
    ],
    "en": [
      "When converting an \\(n\\)-th order linear equation into a first-order vector system, what is the natural state vector?",
      "It encodes \\(n\\) initial conditions and uses the next component as the derivative of each preceding component.",
      "\\((y,y',\\ldots,y^{(n-1)})\\)",
      "Use only \\(y\\).",
      "Only the highest-order derivative"
    ]
  },
  "ode-wronsk.legacy-4": {
    "source": [
      "연속계수 x′=A(t)x+b(t)에서 한 점의 초기 벡터를 임의로 정하면?",
      "선형 성장 상계로 구간 안의 유한 시간 발산을 배제한다.",
      "계수가 연속인 전체 구간에 유일해가 있다",
      "초기 벡터가 고유벡터일 때만 해가 있다",
      "반드시 유계해만 있다"
    ],
    "en": [
      "For \\(x'=A(t)x+b(t)\\) with continuous coefficients, what follows from prescribing an arbitrary initial vector at one point?",
      "A linear growth bound rules out finite-time blow-up within the interval.",
      "A unique solution exists on the entire interval where the coefficients are continuous.",
      "A solution exists only when the initial vector is an eigenvector.",
      "Only bounded solutions exist."
    ]
  },
  "ode-wronsk.legacy-5": {
    "source": [
      "x′=A(t)x의 기본행렬 Φ에서 det Φ의 로그 절댓값의 도함수는?",
      "리우빌 공식으로 (det Φ)′=(tr A)det Φ이다.",
      "tr A(t)",
      "det A(t)",
      "tr Φ(t)"
    ],
    "en": [
      "For a fundamental matrix \\(\\Phi\\) of \\(x'=A(t)x\\), what is the derivative of the logarithm of the absolute value of \\(\\det\\Phi\\)?",
      "By Liouville's formula, \\((\\det\\Phi)'=(\\operatorname{tr}A)\\det\\Phi\\).",
      "\\(\\operatorname{tr}A(t)\\)",
      "\\(\\det A(t)\\)",
      "\\(\\operatorname{tr}\\Phi(t)\\)"
    ]
  }
});
