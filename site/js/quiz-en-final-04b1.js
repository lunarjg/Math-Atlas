MA.quizEnglish.register({
  "ex.laplace.q01": {
    "source": [
      "R²에서 Δ(x²−y²)는?",
      "2−2=0."
    ],
    "en": [
      "What is \\(\\Delta(x^2-y^2)\\) in \\(\\mathbb R^2\\)?",
      "\\(2-2=0\\)."
    ]
  },
  "ex.laplace.q02": {
    "source": [
      "R³에서 Δ(x²+y²+z²)는?",
      "각 좌표의 이차미분이 2이다."
    ],
    "en": [
      "What is \\(\\Delta(x^2+y^2+z^2)\\) in \\(\\mathbb R^3\\)?",
      "The second derivative with respect to each coordinate is \\(2\\)."
    ]
  },
  "ex.laplace.q03": {
    "source": [
      "조화함수의 평균값 성질에서 원의 중심값은?",
      "반지름에 관계없이 평균값이다.",
      "경계 평균",
      "경계 최대값",
      "경계 최소값"
    ],
    "en": [
      "According to the mean value property for harmonic functions, what is the value at the center of a circle?",
      "It equals the average over the circle, independently of its radius (provided the closed disk lies in the domain).",
      "The average over the boundary",
      "The maximum on the boundary",
      "The minimum on the boundary"
    ]
  },
  "ex.laplace.q04": {
    "source": [
      "단위원판에서 경계값 cos(3θ)의 조화확장 u(r,θ)는?",
      "극좌표 Laplacian과 원점 정칙성을 이용한다.",
      "r³cos(3θ)",
      "r cos(3θ)",
      "r⁻³cos(3θ)"
    ],
    "en": [
      "What is the harmonic extension \\(u(r,\\theta)\\) of the boundary data \\(\\cos(3\\theta)\\) to the unit disk?",
      "Use the Laplacian in polar coordinates and regularity at the origin.",
      "\\(r^3\\cos(3\\theta)\\)",
      "\\(r\\cos(3\\theta)\\)",
      "\\(r^{-3}\\cos(3\\theta)\\)"
    ]
  },
  "ex.laplace.q05": {
    "source": [
      "유계 연결 영역에서 경계에 0이고 내부에서 조화인 연속함수는?",
      "u와 −u에 최대원리를 적용한다.",
      "항등적으로 0",
      "양의 상수",
      "부호가 바뀌는 비영함수"
    ],
    "en": [
      "What can be said about a function continuous on the closure of a bounded connected domain, harmonic in its interior, and zero on its boundary?",
      "Apply the maximum principle to both \\(u\\) and \\(-u\\).",
      "It is identically zero.",
      "It is a positive constant.",
      "It is a nonzero function that changes sign."
    ]
  },
  "ex.laplace.q06": {
    "source": [
      "R²에서 log r은 r>0에서 어떤 방정식을 만족하는가?",
      "u''+u'/r=0이다.",
      "Δu=0",
      "Δu=1",
      "Δu=r⁻²"
    ],
    "en": [
      "Which equation does \\(u=\\log r\\) satisfy in \\(\\mathbb R^2\\) for \\(r>0\\)?",
      "\\(u''+u'/r=0\\).",
      "\\(\\Delta u=0\\)",
      "\\(\\Delta u=1\\)",
      "\\(\\Delta u=r^{-2}\\)"
    ]
  },
  "ex.laplace.q07": {
    "source": [
      "두 조화함수 u,v의 곱이 조화일 필요충분조건은?",
      "Δ(uv)=2∇u·∇v이다.",
      "∇u·∇v=0",
      "u=v",
      "둘 다 유계"
    ],
    "en": [
      "What is the necessary and sufficient condition for the product of two harmonic functions \\(u,v\\) to be harmonic?",
      "\\(\\Delta(uv)=2\\nabla u\\cdot\\nabla v\\).",
      "\\(\\nabla u\\cdot\\nabla v=0\\)",
      "\\(u=v\\)",
      "Both functions are bounded."
    ]
  },
  "ex.laplace.q08": {
    "source": [
      "조화함수 u의 각 편미분이 존재하는 내부에서 그 편미분은?",
      "조화함수는 매끄럽고 Δ와 편미분이 교환된다.",
      "조화함수",
      "항상 상수",
      "항상 양수"
    ],
    "en": [
      "What can be said about each first partial derivative of a harmonic function \\(u\\) in the interior of its domain?",
      "Harmonic functions are smooth, and the Laplacian commutes with partial differentiation.",
      "It is harmonic.",
      "It is always constant.",
      "It is always positive."
    ]
  },
  "ex.laplace.q09": {
    "source": [
      "경계에서 u≤v인 두 조화함수가 유계 영역 폐포에서 연속이면?",
      "u−v에 최대원리를 쓴다.",
      "내부에서도 u≤v",
      "내부에서 u>v",
      "경계가 같을 때만 비교 가능"
    ],
    "en": [
      "Suppose two harmonic functions \\(u,v\\) are continuous on the closure of a bounded domain and \\(u\\le v\\) on its boundary. What follows?",
      "Apply the maximum principle to \\(u-v\\).",
      "\\(u\\le v\\) also holds in the interior.",
      "\\(u>v\\) in the interior.",
      "Comparison is possible only when the boundary values agree."
    ]
  },
  "ex.laplace.q10": {
    "source": [
      "R² 전체에서 위로 유계인 실수 조화함수는?",
      "양의 조화함수에 대한 Liouville 정리를 적용한다.",
      "상수",
      "반드시 0",
      "일차함수일 수 있다"
    ],
    "en": [
      "What can be said about a real-valued harmonic function on all of \\(\\mathbb R^2\\) that is bounded above?",
      "Apply Liouville's theorem for positive harmonic functions.",
      "It is constant.",
      "It must be zero.",
      "It can be a nonconstant linear function."
    ]
  },
  "ex.heat.q01": {
    "source": [
      "u_t=k u_xx에서 k>0의 역할은?",
      "k는 확산의 세기를 정한다.",
      "확산계수",
      "파동 속도 자체",
      "공간 차원"
    ],
    "en": [
      "What is the role of \\(k>0\\) in the heat equation \\(u_t=k u_{xx}\\)?",
      "The parameter \\(k\\) determines the strength of diffusion.",
      "Diffusion coefficient",
      "The wave speed itself",
      "Spatial dimension"
    ]
  },
  "ex.heat.q02": {
    "source": [
      "열방정식 u_t=u_xx, u(x,0)=sin(2x)의 해 중 하나는?",
      "공간 이차미분은 −4를 곱한다.",
      "e⁻⁴ᵗsin(2x)",
      "e⁴ᵗsin(2x)",
      "sin(2x−t)"
    ],
    "en": [
      "Which of the following is a solution of the heat equation \\(u_t=u_{xx}\\) with \\(u(x,0)=\\sin(2x)\\)?",
      "Taking the second spatial derivative of \\(\\sin(2x)\\) multiplies it by \\(-4\\).",
      "\\(e^{-4t}\\sin(2x)\\)",
      "\\(e^{4t}\\sin(2x)\\)",
      "\\(\\sin(2x-t)\\)"
    ]
  },
  "ex.heat.q03": {
    "source": [
      "실수선의 열핵 G_t의 전체 적분은?",
      "Gaussian 정규화에 따른다."
    ],
    "en": [
      "What is the integral of the heat kernel \\(G_t\\) over the real line?",
      "This follows from the normalization of the Gaussian."
    ]
  },
  "ex.heat.q04": {
    "source": [
      "열방정식에서 상수 초기조건 c의 bounded 해는?",
      "상수는 공간 및 시간 미분이 0이다.",
      "c",
      "ce⁻ᵗ",
      "ct"
    ],
    "en": [
      "What is the bounded solution of the heat equation with constant initial data \\(c\\)?",
      "Both the spatial and temporal derivatives of a constant are zero.",
      "\\(c\\)",
      "\\(ce^{-t}\\)",
      "\\(ct\\)"
    ]
  },
  "ex.heat.q05": {
    "source": [
      "Dirichlet 경계가 0인 [0,π]에서 u_t=u_xx, 초기 sin x+sin 3x의 t→∞ 지배 모드는?",
      "낮은 고유값 모드의 감쇠가 느리다.",
      "e⁻ᵗsin x",
      "e⁻⁹ᵗsin 3x",
      "sin x+sin 3x"
    ],
    "en": [
      "For \\(u_t=u_{xx}\\) on \\([0,\\pi]\\) with zero Dirichlet boundary conditions and initial data \\(\\sin x+\\sin 3x\\), which mode dominates as \\(t\\to\\infty\\)?",
      "Modes with smaller eigenvalues decay more slowly.",
      "\\(e^{-t}\\sin x\\)",
      "\\(e^{-9t}\\sin 3x\\)",
      "\\(\\sin x+\\sin 3x\\)"
    ]
  },
  "ex.heat.q06": {
    "source": [
      "주기적 매끄러운 해 u_t=u_xx에서 ∫u² dx의 시간미분은?",
      "부분적분에서 경계항이 사라진다.",
      "−2∫u_x² dx",
      "2∫u_x² dx",
      "항상 0"
    ],
    "en": [
      "For a smooth periodic solution of \\(u_t=u_{xx}\\), what is the time derivative of \\(\\int u^2\\,dx\\)?",
      "The boundary terms vanish when integrating by parts over a period.",
      "\\(-2\\int u_x^2\\,dx\\)",
      "\\(2\\int u_x^2\\,dx\\)",
      "Always zero"
    ]
  },
  "ex.heat.q07": {
    "source": [
      "두 열핵 G_s와 G_t를 convolution하면?",
      "Gaussian 분산은 합성곱에서 더해진다.",
      "G_(s+t)",
      "G_(st)",
      "G_(s−t)"
    ],
    "en": [
      "What is the convolution of the two heat kernels \\(G_s\\) and \\(G_t\\)?",
      "The variances of Gaussians add under convolution.",
      "\\(G_{s+t}\\)",
      "\\(G_{st}\\)",
      "\\(G_{s-t}\\)"
    ]
  },
  "ex.heat.q08": {
    "source": [
      "열방정식의 초기조건을 t=0에서 지정하는 문제는?",
      "시간 진화 방정식의 출발 상태를 정한다.",
      "초기값 문제",
      "고유값 문제만",
      "정적 경계 문제만"
    ],
    "en": [
      "What type of problem for the heat equation specifies the initial condition at \\(t=0\\)?",
      "It specifies the starting state of the evolution equation.",
      "Initial value problem",
      "Only an eigenvalue problem",
      "Only a static boundary value problem"
    ]
  },
  "ex.heat.q09": {
    "source": [
      "u_t=u_xx에서 u(x,t)=x²+at라면 a는?",
      "u_t=a, u_xx=2."
    ],
    "en": [
      "If \\(u(x,t)=x^2+at\\) satisfies \\(u_t=u_{xx}\\), what is \\(a\\)?",
      "\\(u_t=a\\) and \\(u_{xx}=2\\)."
    ]
  },
  "ex.heat.q10": {
    "source": [
      "0 Dirichlet 경계가 있는 유계 영역의 열방정식에서 양의 초기값의 최댓값은 시간에 따라?",
      "포물형 최대원리 때문이다.",
      "증가하지 않는다",
      "반드시 증가한다",
      "언제나 보존된다"
    ],
    "en": [
      "For the heat equation on a bounded domain with zero Dirichlet boundary conditions, how does the maximum of a solution with positive initial data change over time?",
      "This follows from the parabolic maximum principle.",
      "It is nonincreasing.",
      "It necessarily increases.",
      "It is always preserved."
    ]
  },
  "ex.wave.q01": {
    "source": [
      "1차원 파동방정식 u_tt=c²u_xx에서 c>0의 의미는?",
      "특성선은 x±ct이다.",
      "전파 속도",
      "확산계수",
      "감쇠율"
    ],
    "en": [
      "What does \\(c>0\\) represent in the one-dimensional wave equation \\(u_{tt}=c^2u_{xx}\\)?",
      "The characteristic lines are given by \\(x\\pm ct=\\text{constant}\\).",
      "Propagation speed",
      "Diffusion coefficient",
      "Damping rate"
    ]
  },
  "ex.wave.q02": {
    "source": [
      "u(x,0)=f(x), u_t(x,0)=0인 실수선 파동방정식의 d'Alembert 해는?",
      "두 진행파의 평균이다.",
      "(f(x−ct)+f(x+ct))/2",
      "f(x−ct)",
      "f(x+ct)−f(x−ct)"
    ],
    "en": [
      "What is d'Alembert's solution of the wave equation on the real line with \\(u(x,0)=f(x)\\) and \\(u_t(x,0)=0\\)?",
      "It is the average of two traveling waves.",
      "\\(\\frac{f(x-ct)+f(x+ct)}{2}\\)",
      "\\(f(x-ct)\\)",
      "\\(f(x+ct)-f(x-ct)\\)"
    ]
  },
  "ex.wave.q03": {
    "source": [
      "u_tt=9u_xx에서 진행 속도는?",
      "c²=9이다."
    ],
    "en": [
      "What is the propagation speed for \\(u_{tt}=9u_{xx}\\)?",
      "\\(c^2=9\\)."
    ]
  },
  "ex.wave.q04": {
    "source": [
      "u_tt=u_xx이고 u(x,0)=0,u_t(x,0)=2인 해는?",
      "d'Alembert 적분 또는 직접 대입을 이용한다.",
      "2t",
      "2x",
      "2xt"
    ],
    "en": [
      "What is the solution of \\(u_{tt}=u_{xx}\\) with \\(u(x,0)=0\\) and \\(u_t(x,0)=2\\)?",
      "Use d'Alembert's integral formula or direct substitution.",
      "\\(2t\\)",
      "\\(2x\\)",
      "\\(2xt\\)"
    ]
  },
  "ex.wave.q05": {
    "source": [
      "주기적 매끄러운 파동해의 에너지 E=∫(u_t²+c²u_x²)/2는?",
      "시간미분 후 부분적분하면 0이다.",
      "보존된다",
      "반드시 감소한다",
      "반드시 증가한다"
    ],
    "en": [
      "What can be said about the energy \\(E=\\frac12\\int(u_t^2+c^2u_x^2)\\,dx\\) of a smooth periodic solution of the wave equation?",
      "Differentiating with respect to time and integrating by parts gives zero.",
      "It is conserved.",
      "It necessarily decreases.",
      "It necessarily increases."
    ]
  },
  "ex.wave.q06": {
    "source": [
      "두 방향 진행파 f(x−ct),g(x+ct)의 합은?",
      "선형성과 직접미분을 이용한다.",
      "파동방정식의 해",
      "오직 f=g일 때 해",
      "해가 될 수 없다"
    ],
    "en": [
      "What can be said about the sum of two traveling waves \\(f(x-ct)\\) and \\(g(x+ct)\\) moving in opposite directions?",
      "Use linearity and direct differentiation.",
      "It is a solution of the wave equation.",
      "It is a solution only if \\(f=g\\).",
      "It cannot be a solution."
    ]
  },
  "ex.wave.q07": {
    "source": [
      "c>0인 실수선의 파동방정식 u_tt=c²u_xx에서 초기 변위와 속도가 모두 [−1,1] 밖에서 0이면 t≥0의 해는 어디서 반드시 0인가?",
      "유한 전파 속도로부터 따른다.",
      "|x|>1+ct",
      "|x|<1+ct",
      "모든 x"
    ],
    "en": [
      "For the wave equation \\(u_{tt}=c^2u_{xx}\\) on the real line with \\(c>0\\), suppose both the initial displacement and velocity vanish outside \\([-1,1]\\). Where must the solution vanish for \\(t\\ge0\\)?",
      "This follows from finite propagation speed.",
      "\\(|x|>1+ct\\)",
      "\\(|x|<1+ct\\)",
      "All \\(x\\)"
    ]
  },
  "ex.wave.q08": {
    "source": [
      "파동방정식 u_tt=u_xx, u(x,0)=sin x,u_t(x,0)=0의 해는?",
      "공간과 시간의 고유방정식을 맞춘다.",
      "cos t sin x",
      "e⁻ᵗsin x",
      "sin(t+x)"
    ],
    "en": [
      "What is the solution of the wave equation \\(u_{tt}=u_{xx}\\) with \\(u(x,0)=\\sin x\\) and \\(u_t(x,0)=0\\)?",
      "Match the spatial and temporal eigenvalue equations.",
      "\\(\\cos t\\sin x\\)",
      "\\(e^{-t}\\sin x\\)",
      "\\(\\sin(t+x)\\)"
    ]
  },
  "ex.wave.q09": {
    "source": [
      "고정 양 끝점 [0,L]의 정상파에서 n번째 각진동수는?",
      "공간 고유값 (nπ/L)²의 제곱근이다.",
      "nπc/L",
      "n²πc/L",
      "L/(nπc)"
    ],
    "en": [
      "What is the \\(n\\)th angular frequency of a standing wave on \\([0,L]\\) with both endpoints fixed?",
      "Take the square root of the spatial eigenvalue \\((n\\pi/L)^2\\) and multiply by the wave speed \\(c\\).",
      "\\(n\\pi c/L\\)",
      "\\(n^2\\pi c/L\\)",
      "\\(L/(n\\pi c)\\)"
    ]
  },
  "ex.wave.q10": {
    "source": [
      "고정 양 끝점의 파동해에 초기 속도 0, 첫 고유모드 초기 변위를 주면 시간에 따른 에너지는?",
      "운동 및 위치 에너지가 교환된다.",
      "일정하다",
      "진폭 제곱과 함께 항상 감소",
      "주기마다 0으로 떨어짐"
    ],
    "en": [
      "For a wave equation with both endpoints fixed, zero initial velocity, and initial displacement in the first eigenmode, how does the energy vary with time?",
      "Kinetic and potential energy are exchanged.",
      "It remains constant.",
      "It always decreases together with the square of the amplitude.",
      "It drops to zero once per period."
    ]
  },
  "ex.characteristics.q01": {
    "source": [
      "u_t+a u_x=0의 특성선 위 u는?",
      "연쇄법칙으로 du/dt=0이다.",
      "상수",
      "일차 증가",
      "지수 감소"
    ],
    "en": [
      "What can be said about \\(u\\) along a characteristic of \\(u_t+a u_x=0\\)?",
      "By the chain rule, \\(du/dt=0\\).",
      "It is constant.",
      "It increases linearly.",
      "It decays exponentially."
    ]
  },
  "ex.characteristics.q02": {
    "source": [
      "u_t+2u_x=0,u(x,0)=x²일 때 u(5,1)은?",
      "(5−2)²이다."
    ],
    "en": [
      "For \\(u_t+2u_x=0\\) with \\(u(x,0)=x^2\\), what is \\(u(5,1)\\)?",
      "It is \\((5-2)^2\\)."
    ]
  },
  "ex.characteristics.q03": {
    "source": [
      "u_t−3u_x=0,u(x,0)=eˣ의 해는?",
      "특성은 x+3t가 일정하다.",
      "e^(x+3t)",
      "e^(x−3t)",
      "e^(3x+t)"
    ],
    "en": [
      "What is the solution of \\(u_t-3u_x=0\\) with \\(u(x,0)=e^x\\)?",
      "Along each characteristic, \\(x+3t\\) is constant.",
      "\\(e^{x+3t}\\)",
      "\\(e^{x-3t}\\)",
      "\\(e^{3x+t}\\)"
    ]
  },
  "ex.characteristics.q04": {
    "source": [
      "Burgers 방정식 u_t+uu_x=0의 매끄러운 특성선에서 u는?",
      "du/dt=u_t+uu_x이다.",
      "상수",
      "시간에 따라 선형 증가",
      "항상 0"
    ],
    "en": [
      "What can be said about \\(u\\) along a smooth characteristic of the Burgers equation \\(u_t+uu_x=0\\)?",
      "Along a characteristic, \\(du/dt=u_t+uu_x\\).",
      "It is constant.",
      "It increases linearly with time.",
      "It is always zero."
    ]
  },
  "ex.characteristics.q05": {
    "source": [
      "Burgers 방정식에서 u₀(ξ)=−ξ이면 특성 x(t)=ξ(1−t)가 동시에 교차하는 시간은?",
      "계수 1−t가 0이 된다."
    ],
    "en": [
      "For the Burgers equation with \\(u_0(\\xi)=-\\xi\\), at what time do the characteristics \\(x(t)=\\xi(1-t)\\) all intersect?",
      "The coefficient \\(1-t\\) becomes zero."
    ]
  },
  "ex.characteristics.q06": {
    "source": [
      "u_x=0인 연결 직사각형 영역의 해의 형태는?",
      "x 방향 변화가 없다.",
      "u(x,y)=g(y)",
      "u(x,y)=g(x)",
      "u가 반드시 0"
    ],
    "en": [
      "What is the general form of a solution of \\(u_x=0\\) on a connected rectangular domain?",
      "There is no variation in the \\(x\\)-direction.",
      "\\(u(x,y)=g(y)\\)",
      "\\(u(x,y)=g(x)\\)",
      "\\(u\\) must be zero."
    ]
  },
  "ex.characteristics.q07": {
    "source": [
      "u_x+u_y=0의 해 중 하나는?",
      "편미분의 합이 상쇄된다.",
      "sin(x−y)",
      "sin(x+y)",
      "x+y"
    ],
    "en": [
      "Which of the following is a solution of \\(u_x+u_y=0\\)?",
      "The two partial derivatives cancel each other.",
      "\\(\\sin(x-y)\\)",
      "\\(\\sin(x+y)\\)",
      "\\(x+y\\)"
    ]
  },
  "ex.characteristics.q08": {
    "source": [
      "u_t+u_x=u, u(x,0)=f(x)의 해는?",
      "특성 위 du/dt=u이다.",
      "eᵗf(x−t)",
      "e⁻ᵗf(x−t)",
      "f(x+t)"
    ],
    "en": [
      "What is the solution of \\(u_t+u_x=u\\) with \\(u(x,0)=f(x)\\)?",
      "Along a characteristic, \\(du/dt=u\\).",
      "\\(e^t f(x-t)\\)",
      "\\(e^{-t}f(x-t)\\)",
      "\\(f(x+t)\\)"
    ]
  },
  "ex.characteristics.q09": {
    "source": [
      "특성선이 교차하면 비선형 일차 PDE의 고전해는 왜 문제되는가?",
      "단일값 매끄러운 해가 깨질 수 있다.",
      "서로 다른 초기값이 한 점에 도달할 수 있다",
      "공간차원이 늘어난다",
      "선형성이 생긴다"
    ],
    "en": [
      "Why can intersecting characteristics cause problems for classical solutions of a nonlinear first-order PDE?",
      "A smooth, single-valued solution may cease to exist.",
      "Different initial values may reach the same point.",
      "The spatial dimension increases.",
      "The equation becomes linear."
    ]
  },
  "ex.characteristics.q10": {
    "source": [
      "일차 PDE에서 특성법은 어떤 방정식으로 환원하는가?",
      "곡선 위 연쇄법칙을 사용한다.",
      "상미분방정식",
      "행렬식 계산만",
      "무한급수만"
    ],
    "en": [
      "What type of equation does the method of characteristics reduce a first-order PDE to?",
      "It uses the chain rule along curves.",
      "Ordinary differential equations",
      "Only determinant calculations",
      "Only infinite series"
    ]
  },
  "ex.sobolev.q01": {
    "source": [
      "W^{1,p}(Ω)의 함수에 요구되는 것은?",
      "Sobolev 공간의 정의이다.",
      "함수와 일차 약미분이 Lᵖ",
      "함수의 모든 고전미분이 연속",
      "함수가 반드시 매끄러움"
    ],
    "en": [
      "What is required of a function in \\(W^{1,p}(\\Omega)\\)?",
      "This is the definition of the Sobolev space.",
      "The function and its first weak derivatives belong to \\(L^p\\).",
      "All its classical derivatives are continuous.",
      "The function must be smooth."
    ]
  },
  "ex.sobolev.q02": {
    "source": [
      "(-1,1)에서 |x|의 약미분은?",
      "원점 한 점을 제외한 고전미분이며 점프는 원래 함수에 없다.",
      "sgn x",
      "2δ₀",
      "0"
    ],
    "en": [
      "What is the weak derivative of \\(|x|\\) on \\((-1,1)\\)?",
      "It agrees with the classical derivative away from the origin, and the original function has no jump there.",
      "\\(\\operatorname{sgn}x\\)",
      "\\(2\\delta_0\\)",
      "\\(0\\)"
    ]
  },
  "ex.sobolev.q03": {
    "source": [
      "(-1,1)에서 Heaviside 함수는 W^{1,2}에 속하는가?",
      "약미분이 Dirac 질량이므로 L² 함수가 아니다.",
      "아니다",
      "항상 속한다",
      "상수로만 표현하면 속한다"
    ],
    "en": [
      "Does the Heaviside function on \\((-1,1)\\) belong to \\(W^{1,2}(-1,1)\\)?",
      "Its distributional derivative is a Dirac mass, not an \\(L^2\\) function.",
      "No.",
      "It always belongs to the space.",
      "It belongs to the space if expressed using only constants."
    ]
  },
  "ex.sobolev.q04": {
    "source": [
      "H¹(Ω)는 어떤 Sobolev 공간의 표준 표기인가?",
      "Hilbert Sobolev 공간이다.",
      "W^{1,2}(Ω)",
      "W^{2,1}(Ω)",
      "W^{0,∞}(Ω)"
    ],
    "en": [
      "For which Sobolev space is \\(H^1(\\Omega)\\) the standard notation?",
      "It is a Hilbert Sobolev space.",
      "\\(W^{1,2}(\\Omega)\\)",
      "\\(W^{2,1}(\\Omega)\\)",
      "\\(W^{0,\\infty}(\\Omega)\\)"
    ]
  },
  "ex.sobolev.q05": {
    "source": [
      "R³에서 표준 Sobolev 부등식 W^{1,2}→Lᵖ의 임계 지수 p는?",
      "2n/(n−2)=6이다."
    ],
    "en": [
      "What is the critical exponent \\(p\\) in the standard Sobolev embedding \\(W^{1,2}\\hookrightarrow L^p\\) on \\(\\mathbb R^3\\)?",
      "\\(2n/(n-2)=6\\)."
    ]
  },
  "ex.sobolev.q06": {
    "source": [
      "R⁵의 W^{1,2} Sobolev 임계 지수는?",
      "2·5/(5−2)=10/3이다."
    ],
    "en": [
      "What is the critical Sobolev exponent for \\(W^{1,2}\\) on \\(\\mathbb R^5\\)?",
      "\\(2\\cdot5/(5-2)=10/3\\)."
    ]
  },
  "ex.sobolev.q07": {
    "source": [
      "유계 Lipschitz 영역 Ω⊂R³에서 H¹→L² embedding은?",
      "Rellich–Kondrachov 정리이다.",
      "compact",
      "항상 isometric",
      "정의되지 않는다"
    ],
    "en": [
      "What property does the embedding \\(H^1(\\Omega)\\hookrightarrow L^2(\\Omega)\\) have on a bounded Lipschitz domain \\(\\Omega\\subset\\mathbb R^3\\)?",
      "This is the Rellich–Kondrachov theorem.",
      "Compact",
      "Always isometric",
      "Undefined"
    ]
  },
  "ex.sobolev.q08": {
    "source": [
      "W₀^{1,p}(Ω)의 정의는?",
      "경계 0 조건을 약한 의미로 표현한다.",
      "C_c^∞의 W^{1,p} 폐포",
      "모든 상수함수의 폐포",
      "Lᵖ의 점별수렴 폐포"
    ],
    "en": [
      "What is the definition of \\(W_0^{1,p}(\\Omega)\\)?",
      "It expresses a zero boundary condition in a weak sense.",
      "The closure of \\(C_c^\\infty(\\Omega)\\) in \\(W^{1,p}(\\Omega)\\)",
      "The closure of all constant functions",
      "The closure of \\(L^p\\) under pointwise convergence"
    ]
  },
  "ex.sobolev.q09": {
    "source": [
      "연결 유계 Lipschitz 영역에서 u∈H₀¹이고 ∇u=0 a.e.이면?",
      "Poincaré 부등식이 적용된다.",
      "u=0 a.e.",
      "임의 상수",
      "u가 무한대"
    ],
    "en": [
      "On a bounded connected Lipschitz domain, suppose \\(u\\in H_0^1\\) and \\(\\nabla u=0\\) almost everywhere. What follows?",
      "Apply the Poincaré inequality.",
      "\\(u=0\\) almost everywhere.",
      "\\(u\\) is an arbitrary constant.",
      "\\(u\\) is infinite."
    ]
  },
  "ex.sobolev.q10": {
    "source": [
      "1차원 유계구간에서 H¹ 함수의 연속 대표가 만족하는 차이 추정은?",
      "기본정리와 Cauchy–Schwarz를 사용한다.",
      "|u(x)−u(y)|≤‖u'‖₂|x−y|^(1/2)",
      "차이가 항상 0",
      "|u(x)−u(y)|≤‖u'‖₂|x−y|²"
    ],
    "en": [
      "On a bounded interval in one dimension, which difference estimate is satisfied by the continuous representative of an \\(H^1\\) function?",
      "Use the fundamental theorem of calculus and the Cauchy–Schwarz inequality.",
      "\\(|u(x)-u(y)|\\le\\|u'\\|_2|x-y|^{1/2}\\)",
      "The difference is always zero.",
      "\\(|u(x)-u(y)|\\le\\|u'\\|_2|x-y|^2\\)"
    ]
  },
  "ex.elliptic.q01": {
    "source": [
      "−Δu=f의 약형식은?",
      "시험함수에 대해 부분적분한다.",
      "∫∇u·∇v=∫fv",
      "∫uv=∫∇f·∇v",
      "∫∇u·∇v=−∫fv"
    ],
    "en": [
      "What is the weak formulation of \\(-\\Delta u=f\\)?",
      "Integrate by parts against a test function.",
      "\\(\\int\\nabla u\\cdot\\nabla v=\\int fv\\)",
      "\\(\\int uv=\\int\\nabla f\\cdot\\nabla v\\)",
      "\\(\\int\\nabla u\\cdot\\nabla v=-\\int fv\\)"
    ]
  },
  "ex.elliptic.q02": {
    "source": [
      "−u''=2, u(0)=u(1)=0의 해 u(1/2)는?",
      "u=x(1−x)이다."
    ],
    "en": [
      "For the solution of \\(-u''=2\\) with \\(u(0)=u(1)=0\\), what is \\(u(1/2)\\)?",
      "\\(u=x(1-x)\\)."
    ]
  },
  "ex.elliptic.q03": {
    "source": [
      "주계수 행렬 diag(1,4)의 최소 ellipticity 상수는?",
      "가장 작은 고유값이다."
    ],
    "en": [
      "What is the smallest eigenvalue determining the ellipticity constant of the principal coefficient matrix \\(\\operatorname{diag}(1,4)\\)?",
      "It is the smallest eigenvalue."
    ]
  },
  "ex.elliptic.q04": {
    "source": [
      "실대칭 계수행렬 A(x)의 uniform ellipticity에 필요한 균일한 양의 하계 조건은?",
      "이차형식의 균일 양의 하계이다.",
      "ξᵀA(x)ξ≥λ|ξ|²인 λ>0 존재",
      "trace A=0",
      "모든 원소 동일"
    ],
    "en": [
      "What uniform positive lower bound is required for uniform ellipticity of a real symmetric coefficient matrix \\(A(x)\\)?",
      "The quadratic form must have a uniform positive lower bound.",
      "There exists \\(\\lambda>0\\) such that \\(\\xi^T A(x)\\xi\\ge\\lambda|\\xi|^2\\) for all \\(x,\\xi\\).",
      "\\(\\operatorname{tr} A=0\\)",
      "All entries are equal."
    ]
  },
  "ex.elliptic.q05": {
    "source": [
      "유계 Lipschitz 영역 Ω에서 u∈H₀¹(Ω)이고 ∫|∇u|²=0이면?",
      "Poincaré 부등식에 따른다.",
      "0",
      "임의 비영함수",
      "어떤 조화함수든 가능"
    ],
    "en": [
      "On a bounded Lipschitz domain \\(\\Omega\\), suppose \\(u\\in H_0^1(\\Omega)\\) and \\(\\int|\\nabla u|^2=0\\). What is \\(u\\)?",
      "This follows from the Poincaré inequality.",
      "\\(0\\)",
      "An arbitrary nonzero function",
      "Any harmonic function"
    ]
  },
  "ex.elliptic.q06": {
    "source": [
      "유계 영역 Dirichlet 문제의 두 약해의 유일성을 보이려면?",
      "차이의 에너지가 0이 된다.",
      "차이를 시험함수로 넣는다",
      "두 해의 합을 미분만 한다",
      "경계를 무시한다"
    ],
    "en": [
      "How can one establish uniqueness by comparing two weak solutions of the Dirichlet problem on a bounded domain?",
      "The energy of their difference is zero.",
      "Use their difference as the test function.",
      "Only differentiate the sum of the two solutions.",
      "Ignore the boundary."
    ]
  },
  "ex.elliptic.q07": {
    "source": [
      "실수 Hilbert space에서 bilinear form a의 Lax–Milgram coercivity 조건은?",
      "쌍선형형식이 norm을 제어한다.",
      "a(u,u)≥α‖u‖², α>0",
      "a(u,u)=0",
      "a(u,v)=1"
    ],
    "en": [
      "What is the Lax–Milgram coercivity condition for a bilinear form \\(a\\) on a real Hilbert space?",
      "The bilinear form controls the norm.",
      "\\(a(u,u)\\ge\\alpha\\|u\\|^2\\) for some \\(\\alpha>0\\) and all \\(u\\).",
      "\\(a(u,u)=0\\)",
      "\\(a(u,v)=1\\)"
    ]
  }
});
