MA.quizEnglish.register({
  "ex.elliptic.q08": {
    "source": [
      "u∈H₀¹가 −Δu=f의 약해일 때 에너지 최소화 functional은?",
      "첫 변분이 약방정식이다.",
      "∫|∇u|²/2−∫fu",
      "∫|∇u|²+∫fu",
      "∫u만"
    ],
    "en": [
      "If \\(u\\in H_0^1\\) is a weak solution of \\(-\\Delta u=f\\), which energy functional does it minimize?",
      "The first variation yields the weak equation.",
      "\\(\\frac12\\int|\\nabla u|^2-\\int fu\\)",
      "\\(\\int|\\nabla u|^2+\\int fu\\)",
      "Only \\(\\int u\\)"
    ]
  },
  "ex.elliptic.q09": {
    "source": [
      "순수 Neumann 문제 −Δu=f, ∂νu=0의 필요한 적합 조건은?",
      "상수 시험함수 또는 발산정리를 적용한다.",
      "∫Ω f=0",
      "f>0",
      "∫Ω f=1"
    ],
    "en": [
      "What compatibility condition is necessary for the pure Neumann problem \\(-\\Delta u=f,\\ \\partial_\\nu u=0\\)?",
      "Use a constant test function or apply the divergence theorem.",
      "\\(\\int_\\Omega f=0\\)",
      "\\(f>0\\)",
      "\\(\\int_\\Omega f=1\\)"
    ]
  },
  "ex.elliptic.q10": {
    "source": [
      "순수 Neumann 문제에서 연결 영역의 해가 존재하면 유일성은?",
      "차이의 에너지가 0이므로 상수이다.",
      "상수 차이까지 유일",
      "항상 완전히 유일",
      "모든 조화함수 차이까지"
    ],
    "en": [
      "If a solution to the pure Neumann problem exists on a connected domain, in what sense is it unique?",
      "The difference of two solutions has zero energy, so it is constant.",
      "Unique up to an additive constant",
      "Always strictly unique",
      "Unique up to an arbitrary harmonic function"
    ]
  },
  "ex.distributions.q01": {
    "source": [
      "분포의 일차미분은 시험함수 φ에 대해?",
      "부분적분 부호를 정의에 반영한다.",
      "⟨T',φ⟩=−⟨T,φ'⟩",
      "⟨T',φ⟩=⟨T,φ'⟩",
      "⟨T',φ⟩=φ(0)"
    ],
    "en": [
      "How is the first derivative of a distribution defined on a test function \\(\\varphi\\)?",
      "The definition incorporates the minus sign from integration by parts.",
      "\\(\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle\\)",
      "\\(\\langle T',\\varphi\\rangle=\\langle T,\\varphi'\\rangle\\)",
      "\\(\\langle T',\\varphi\\rangle=\\varphi(0)\\)"
    ]
  },
  "ex.distributions.q02": {
    "source": [
      "⟨δ₀',φ⟩는?",
      "분포미분 정의를 적용한다.",
      "−φ'(0)",
      "φ'(0)",
      "φ(0)"
    ],
    "en": [
      "What is \\(\\langle\\delta_0',\\varphi\\rangle\\)?",
      "Apply the definition of the distributional derivative.",
      "\\(-\\varphi'(0)\\)",
      "\\(\\varphi'(0)\\)",
      "\\(\\varphi(0)\\)"
    ]
  },
  "ex.distributions.q03": {
    "source": [
      "Heaviside H의 분포미분은?",
      "−∫₀∞φ'=φ(0)이다.",
      "δ₀",
      "0",
      "H"
    ],
    "en": [
      "What is the distributional derivative of the Heaviside function \\(H\\)?",
      "\\(-\\int_0^\\infty\\varphi'=\\varphi(0)\\).",
      "\\(\\delta_0\\)",
      "\\(0\\)",
      "\\(H\\)"
    ]
  },
  "ex.distributions.q04": {
    "source": [
      "xδ₀의 분포값은?",
      "⟨δ₀,xφ⟩=0이다.",
      "0",
      "δ₀",
      "δ₀'"
    ],
    "en": [
      "What is the distribution \\(x\\delta_0\\)?",
      "\\(\\langle\\delta_0,x\\varphi\\rangle=0\\).",
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_0'\\)"
    ]
  },
  "ex.distributions.q05": {
    "source": [
      "xδ₀'는?",
      "−(xφ)'(0)=−φ(0)이다.",
      "−δ₀",
      "δ₀",
      "0"
    ],
    "en": [
      "What is \\(x\\delta_0'\\)?",
      "\\(-(x\\varphi)'(0)=-\\varphi(0)\\).",
      "\\(-\\delta_0\\)",
      "\\(\\delta_0\\)",
      "\\(0\\)"
    ]
  },
  "ex.distributions.q06": {
    "source": [
      "|x|의 두 번째 분포미분은?",
      "첫 미분 sgn x의 점프는 2이다.",
      "2δ₀",
      "δ₀",
      "0"
    ],
    "en": [
      "What is the second distributional derivative of \\(|x|\\)?",
      "The first derivative, \\(\\operatorname{sgn}x\\), has a jump of size 2.",
      "\\(2\\delta_0\\)",
      "\\(\\delta_0\\)",
      "\\(0\\)"
    ]
  },
  "ex.distributions.q07": {
    "source": [
      "δ_a*δ_b는?",
      "convolution이 이동 위치를 더한다.",
      "δ_(a+b)",
      "δ_(a−b)",
      "항상 δ₀"
    ],
    "en": [
      "What is \\(\\delta_a*\\delta_b\\)?",
      "Convolution adds the locations of the two point masses.",
      "\\(\\delta_{a+b}\\)",
      "\\(\\delta_{a-b}\\)",
      "Always \\(\\delta_0\\)"
    ]
  },
  "ex.distributions.q08": {
    "source": [
      "분포를 매끄러운 함수와 곱할 때 정의는?",
      "fφ는 다시 시험함수이다.",
      "⟨fT,φ⟩=⟨T,fφ⟩",
      "⟨T,φ⟩+f",
      "점별 T값 사용"
    ],
    "en": [
      "How is the product of a distribution \\(T\\) and a smooth function \\(f\\) defined?",
      "The product \\(f\\varphi\\) is again a test function.",
      "\\(\\langle fT,\\varphi\\rangle=\\langle T,f\\varphi\\rangle\\)",
      "\\(\\langle T,\\varphi\\rangle+f\\)",
      "Using the pointwise values of \\(T\\)"
    ]
  },
  "ex.distributions.q09": {
    "source": [
      "분포 T가 실수선에서 T'=0이면?",
      "미분이 0인 분포의 특성이다.",
      "상수에 해당하는 정칙분포",
      "반드시 0",
      "Dirac 질량"
    ],
    "en": [
      "If a distribution \\(T\\) on the real line satisfies \\(T'=0\\), what can be said about \\(T\\)?",
      "This is the characterization of distributions with zero derivative.",
      "A regular distribution induced by a constant function",
      "Necessarily zero",
      "A Dirac mass"
    ]
  },
  "ex.distributions.q10": {
    "source": [
      "⟨δ₀'',φ⟩는?",
      "두 번 미분 부호는 (+)이다.",
      "φ''(0)",
      "−φ''(0)",
      "φ'(0)"
    ],
    "en": [
      "What is \\(\\langle\\delta_0'',\\varphi\\rangle\\)?",
      "Taking two distributional derivatives gives a positive sign.",
      "\\(\\varphi''(0)\\)",
      "\\(-\\varphi''(0)\\)",
      "\\(\\varphi'(0)\\)"
    ]
  },
  "ex.fseries.q01": {
    "source": [
      "2π 주기 복소 Fourier 계수의 정규화는?",
      "기저 eⁱⁿˣ의 직교성을 사용한다.",
      "cₙ=(1/2π)∫₀²π f(x)e⁻ⁱⁿˣ dx",
      "cₙ=∫f(x)eⁱⁿˣdx",
      "cₙ=f(n)"
    ],
    "en": [
      "What is the normalization formula for the complex Fourier coefficients of a \\(2\\pi\\)-periodic function?",
      "Use the orthogonality of the basis \\(e^{inx}\\).",
      "\\(c_n=\\frac{1}{2\\pi}\\int_0^{2\\pi}f(x)e^{-inx}\\,dx\\)",
      "\\(c_n=\\int f(x)e^{inx}\\,dx\\)",
      "\\(c_n=f(n)\\)"
    ]
  },
  "ex.fseries.q02": {
    "source": [
      "f(x)=cos 3x의 c₃는?",
      "cos 3x=(e³ⁱˣ+e⁻³ⁱˣ)/2."
    ],
    "en": [
      "For \\(f(x)=\\cos 3x\\), what is \\(c_3\\)?",
      "\\(\\cos 3x=(e^{3ix}+e^{-3ix})/2\\)."
    ]
  },
  "ex.fseries.q03": {
    "source": [
      "f(x)=2+sin x의 평균 Fourier 계수 c₀는?",
      "sin의 주기 적분은 0이다."
    ],
    "en": [
      "For \\(f(x)=2+\\sin x\\), what is the mean Fourier coefficient \\(c_0\\)?",
      "The integral of the sine function over one period is zero."
    ]
  },
  "ex.fseries.q04": {
    "source": [
      "f(x)=e^(−2ix)의 비영 Fourier 계수의 인덱스는?",
      "복소 지수기저 자체이다."
    ],
    "en": [
      "What is the index of the nonzero Fourier coefficient of \\(f(x)=e^{-2ix}\\)?",
      "The function is itself a complex exponential basis function."
    ]
  },
  "ex.fseries.q05": {
    "source": [
      "실수 f에 대해 c_−n은?",
      "적분을 켤레 취하면 지수 부호가 바뀐다.",
      "cₙ의 복소켤레",
      "항상 −cₙ",
      "항상 cₙ"
    ],
    "en": [
      "For a real-valued function \\(f\\), what is \\(c_{-n}\\)?",
      "Taking the complex conjugate of the integral reverses the sign in the exponent.",
      "The complex conjugate of \\(c_n\\)",
      "Always \\(-c_n\\)",
      "Always \\(c_n\\)"
    ]
  },
  "ex.fseries.q06": {
    "source": [
      "f가 짝함수이고 실수값이면 사인 계수는?",
      "홀함수의 대칭 적분은 0이다.",
      "모두 0",
      "모두 1",
      "코사인 계수와 같음"
    ],
    "en": [
      "If \\(f\\) is real-valued and even, what are its sine coefficients?",
      "The integral of an odd function over a symmetric interval is zero.",
      "All zero",
      "All one",
      "Equal to the cosine coefficients"
    ]
  },
  "ex.fseries.q07": {
    "source": [
      "정규화 측도 dx/(2π)에서 f=1+2cos x의 L² norm 제곱은?",
      "Parseval에서 1²+1²+1²=3이다."
    ],
    "en": [
      "With respect to the normalized measure \\(dx/(2\\pi)\\), what is the squared \\(L^2\\) norm of \\(f=1+2\\cos x\\)?",
      "By Parseval's identity, \\(1^2+1^2+1^2=3\\)."
    ]
  },
  "ex.fseries.q08": {
    "source": [
      "Fourier 부분합의 Cesàro 평균에 대응하는 핵은?",
      "산술평균된 Dirichlet kernel이다.",
      "Fejér kernel",
      "Poisson 미분핵",
      "Dirac 질량 자체"
    ],
    "en": [
      "Which kernel corresponds to the Cesàro means of Fourier partial sums?",
      "It is the arithmetic mean of the Dirichlet kernels.",
      "Fejér kernel",
      "Derivative of the Poisson kernel",
      "The Dirac mass itself"
    ]
  },
  "ex.fseries.q09": {
    "source": [
      "연속 2π 주기 f의 Fejér 평균 수렴 방식은?",
      "Fejér kernel은 양의 approximate identity이다.",
      "균등수렴",
      "언제나 점별 발산",
      "L¹ 약수렴만"
    ],
    "en": [
      "In what sense do the Fejér means of a continuous \\(2\\pi\\)-periodic function \\(f\\) converge?",
      "The Fejér kernel is a positive approximate identity.",
      "Uniformly",
      "Always diverge pointwise",
      "Only weakly in \\(L^1\\)"
    ]
  },
  "ex.fseries.q10": {
    "source": [
      "점프 불연속이 있는 조각 C¹ 주기함수의 Fourier 급수는 점프점에서?",
      "Dirichlet 수렴정리이다.",
      "좌우극한의 평균",
      "오른쪽 극한만",
      "왼쪽 극한만"
    ],
    "en": [
      "At a jump discontinuity, to what value does the Fourier series of a piecewise \\(C^1\\) periodic function converge?",
      "This follows from Dirichlet's convergence theorem.",
      "The average of the left- and right-hand limits",
      "Only the right-hand limit",
      "Only the left-hand limit"
    ]
  },
  "ex.ftransform.q01": {
    "source": [
      "Fourier 변환을 Ff(ξ)=∫f(x)e^(−2πixξ)dx로 정의한다. Ff(0)은?",
      "지수인자가 1이다.",
      "∫f",
      "f(0)",
      "∫f'"
    ],
    "en": [
      "Define the Fourier transform by \\(\\mathcal Ff(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). What is \\(\\mathcal Ff(0)\\)?",
      "The exponential factor equals 1.",
      "\\(\\int f\\)",
      "\\(f(0)\\)",
      "\\(\\int f'\\)"
    ]
  },
  "ex.ftransform.q02": {
    "source": [
      "같은 정규화에서 f(x)=e^(−πx²)의 Fourier 변환은?",
      "표준 Gaussian의 자기쌍대성이다.",
      "e^(−πξ²)",
      "e^(−2πξ²)",
      "δ₀"
    ],
    "en": [
      "With the same normalization, what is the Fourier transform of \\(f(x)=e^{-\\pi x^2}\\)?",
      "The standard Gaussian is its own Fourier transform.",
      "\\(e^{-\\pi\\xi^2}\\)",
      "\\(e^{-2\\pi\\xi^2}\\)",
      "\\(\\delta_0\\)"
    ]
  },
  "ex.ftransform.q03": {
    "source": [
      "f(x−a)의 Fourier 변환은?",
      "변수 치환으로 위상인자가 생긴다.",
      "e^(−2πiaξ)Ff(ξ)",
      "Ff(ξ−a)",
      "aFf(ξ)"
    ],
    "en": [
      "What is the Fourier transform of \\(f(x-a)\\)?",
      "A change of variables introduces a phase factor.",
      "\\(e^{-2\\pi ia\\xi}\\mathcal Ff(\\xi)\\)",
      "\\(\\mathcal Ff(\\xi-a)\\)",
      "\\(a\\mathcal Ff(\\xi)\\)"
    ]
  },
  "ex.ftransform.q04": {
    "source": [
      "e^(2πiax)f(x)의 Fourier 변환은?",
      "지수의 결합으로 이동한다.",
      "Ff(ξ−a)",
      "Ff(ξ+a)",
      "e^(−2πiaξ)Ff(ξ)"
    ],
    "en": [
      "What is the Fourier transform of \\(e^{2\\pi iax}f(x)\\)?",
      "Combining the exponents produces a frequency shift.",
      "\\(\\mathcal Ff(\\xi-a)\\)",
      "\\(\\mathcal Ff(\\xi+a)\\)",
      "\\(e^{-2\\pi ia\\xi}\\mathcal Ff(\\xi)\\)"
    ]
  },
  "ex.ftransform.q05": {
    "source": [
      "Schwartz 함수의 f'의 Fourier 변환은?",
      "부분적분한다.",
      "2πiξFf(ξ)",
      "−2πiξFf(ξ)",
      "Ff'(ξ)만"
    ],
    "en": [
      "For a Schwartz function \\(f\\), what is the Fourier transform of \\(f'\\)?",
      "Integrate by parts.",
      "\\(2\\pi i\\xi\\mathcal Ff(\\xi)\\)",
      "\\(-2\\pi i\\xi\\mathcal Ff(\\xi)\\)",
      "Only \\((\\mathcal Ff)'(\\xi)\\)"
    ]
  },
  "ex.ftransform.q06": {
    "source": [
      "a>0에서 f(ax)의 변환은?",
      "변수 치환의 Jacobian은 1/a이다.",
      "a⁻¹Ff(ξ/a)",
      "aFf(aξ)",
      "Ff(ξ+a)"
    ],
    "en": [
      "For \\(a>0\\), what is the Fourier transform of \\(f(ax)\\)?",
      "The Jacobian factor in the change of variables is \\(1/a\\).",
      "\\(a^{-1}\\mathcal Ff(\\xi/a)\\)",
      "\\(a\\mathcal Ff(a\\xi)\\)",
      "\\(\\mathcal Ff(\\xi+a)\\)"
    ]
  },
  "ex.ftransform.q07": {
    "source": [
      "동일 정규화에서 Schwartz f에 Fourier 변환을 두 번 적용하면?",
      "Fourier 역변환의 부호를 이용한다.",
      "f(−x)",
      "f(x) 항상",
      "−f(x)"
    ],
    "en": [
      "With the same normalization, what results from applying the Fourier transform twice to a Schwartz function \\(f\\)?",
      "Use the sign in the Fourier inversion formula.",
      "\\(f(-x)\\)",
      "Always \\(f(x)\\)",
      "\\(-f(x)\\)"
    ]
  },
  "ex.ftransform.q08": {
    "source": [
      "L¹(R) 함수의 Fourier 변환은 무한대에서?",
      "Riemann–Lebesgue 보조정리이다.",
      "0으로 수렴",
      "항상 발산",
      "f(0)으로 수렴"
    ],
    "en": [
      "What happens to the Fourier transform of a function in \\(L^1(\\mathbb R)\\) at infinity?",
      "This follows from the Riemann–Lebesgue lemma.",
      "It tends to zero.",
      "It always diverges.",
      "It tends to \\(f(0)\\)."
    ]
  },
  "ex.ftransform.q09": {
    "source": [
      "L²(R)로 확장된 Fourier 변환이 보존하는 양은?",
      "Plancherel 정리이다.",
      "L² norm",
      "항상 L¹ norm",
      "모든 점별 절댓값"
    ],
    "en": [
      "Which quantity is preserved by the Fourier transform extended to \\(L^2(\\mathbb R)\\)?",
      "This is Plancherel's theorem.",
      "The \\(L^2\\) norm",
      "Always the \\(L^1\\) norm",
      "All pointwise absolute values"
    ]
  },
  "ex.ftransform.q10": {
    "source": [
      "Ff(ξ)=∫f(x)e^(−2πixξ)dx일 때 Schwartz 함수 xf(x)의 Fourier 변환은?",
      "ξ 미분에서 −2πix가 나온다.",
      "−(Ff)'/(2πi)",
      "2πi(Ff)'",
      "ξFf(ξ)"
    ],
    "en": [
      "If \\(\\mathcal Ff(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\) and \\(f\\) is a Schwartz function, what is the Fourier transform of \\(xf(x)\\)?",
      "Differentiating with respect to \\(\\xi\\) introduces a factor of \\(-2\\pi ix\\).",
      "\\(-(\\mathcal Ff)'/(2\\pi i)\\)",
      "\\(2\\pi i(\\mathcal Ff)'\\)",
      "\\(\\xi\\mathcal Ff(\\xi)\\)"
    ]
  },
  "ex.convolution.q01": {
    "source": [
      "ℝⁿ 위 L¹ 함수 f,g의 convolution f*g(x)의 a.e. 정의는?",
      "이동 적분으로 정의한다.",
      "∫f(x−y)g(y)dy",
      "f(x)g(x)",
      "∫f(y)g(y)dy"
    ],
    "en": [
      "For \\(L^1\\) functions \\(f,g\\) on \\(\\mathbb R^n\\), how is their convolution \\((f*g)(x)\\) defined almost everywhere?",
      "It is defined by integrating a translated function against the other function.",
      "\\(\\int f(x-y)g(y)\\,dy\\)",
      "\\(f(x)g(x)\\)",
      "\\(\\int f(y)g(y)\\,dy\\)"
    ]
  },
  "ex.convolution.q02": {
    "source": [
      "f,g가 비음수 L¹이고 적분이 각각 2,3이면 f*g의 적분은?",
      "Tonelli에 의해 곱으로 분리된다."
    ],
    "en": [
      "If \\(f,g\\in L^1\\) are nonnegative and have integrals 2 and 3, respectively, what is the integral of \\(f*g\\)?",
      "By Tonelli's theorem, the integral factors into a product."
    ]
  },
  "ex.convolution.q03": {
    "source": [
      "실수선에서 f=g=1_[0,1]이면 (f*g)(1/2)는?",
      "두 구간의 겹침 길이이다."
    ],
    "en": [
      "On the real line, if \\(f=g=\\mathbf 1_{[0,1]}\\), what is \\((f*g)(1/2)\\)?",
      "It is the length of the overlap of the two intervals."
    ]
  },
  "ex.convolution.q04": {
    "source": [
      "같은 두 indicator의 convolution 지지집합은?",
      "합집합이 아니라 Minkowski 합이다.",
      "[0,2]",
      "[0,1]",
      "[−1,1]"
    ],
    "en": [
      "What is the support of the convolution of those same two indicator functions?",
      "The support is given by the Minkowski sum, not the union.",
      "\\([0,2]\\)",
      "\\([0,1]\\)",
      "\\([-1,1]\\)"
    ]
  },
  "ex.convolution.q05": {
    "source": [
      "f∈L¹,g∈L²일 때 Young 부등식의 상계는?",
      "convolution Young 부등식이다.",
      "‖f*g‖₂≤‖f‖₁‖g‖₂",
      "‖f*g‖₂≥‖f‖₁‖g‖₂",
      "항상 0"
    ],
    "en": [
      "If \\(f\\in L^1\\) and \\(g\\in L^2\\), what upper bound is given by Young's inequality?",
      "This is Young's convolution inequality.",
      "\\(\\|f*g\\|_2\\le\\|f\\|_1\\|g\\|_2\\)",
      "\\(\\|f*g\\|_2\\ge\\|f\\|_1\\|g\\|_2\\)",
      "Always zero"
    ]
  },
  "ex.convolution.q06": {
    "source": [
      "L¹ approximate identity φ_ε와 f∈Lᵖ, 1≤p<∞에 대해?",
      "평행이동의 Lᵖ 연속성을 사용한다.",
      "f*φ_ε→f in Lᵖ",
      "항상 점별로 정확히 f",
      "Lᵖ norm이 무한대로 발산"
    ],
    "en": [
      "If \\(\\varphi_\\varepsilon\\) is an \\(L^1\\) approximate identity and \\(f\\in L^p\\), where \\(1\\le p<\\infty\\), what holds?",
      "Use continuity of translations in \\(L^p\\).",
      "\\(f*\\varphi_\\varepsilon\\to f\\) in \\(L^p\\)",
      "Always exactly equal to \\(f\\) pointwise",
      "The \\(L^p\\) norm diverges to infinity."
    ]
  },
  "ex.convolution.q07": {
    "source": [
      "f*g의 Fourier 변환은?",
      "Fubini 및 변수 치환이다.",
      "Ff·Fg",
      "Ff+Fg",
      "Ff/Fg"
    ],
    "en": [
      "What is the Fourier transform of \\(f*g\\)?",
      "Apply Fubini's theorem and a change of variables.",
      "\\(\\mathcal Ff\\cdot\\mathcal Fg\\)",
      "\\(\\mathcal Ff+\\mathcal Fg\\)",
      "\\(\\mathcal Ff/\\mathcal Fg\\)"
    ]
  },
  "ex.convolution.q08": {
    "source": [
      "Schwartz f,g에 convolution을 취하면?",
      "미분 및 빠른 감쇠가 보존된다.",
      "Schwartz 함수",
      "항상 다항식",
      "불연속 함수"
    ],
    "en": [
      "What kind of function is the convolution of two Schwartz functions \\(f,g\\)?",
      "Differentiability and rapid decay are preserved.",
      "A Schwartz function",
      "Always a polynomial",
      "A discontinuous function"
    ]
  },
  "ex.convolution.q09": {
    "source": [
      "f,g∈L¹이고 f,g의 지지집합이 각각 [−2,0],[1,3]에 포함되면 합성곱 지지는?",
      "Minkowski 합에 포함된다.",
      "[−1,3]에 포함",
      "[1,3]에 반드시 포함",
      "[−2,0]에 포함"
    ],
    "en": [
      "If \\(f,g\\in L^1\\) have supports contained in \\([-2,0]\\) and \\([1,3]\\), respectively, where is the support of their convolution contained?",
      "It is contained in the Minkowski sum.",
      "Contained in \\([-1,3]\\)",
      "Necessarily contained in \\([1,3]\\)",
      "Contained in \\([-2,0]\\)"
    ]
  },
  "ex.convolution.q10": {
    "source": [
      "Schwartz f,g에서 (f*g)'는?",
      "미분과 적분을 교환하고 부분적분한다.",
      "f'*g=f*g'",
      "f'*g'",
      "f'g+fg'"
    ],
    "en": [
      "For Schwartz functions \\(f,g\\), what is \\((f*g)'\\)?",
      "Differentiate under the integral sign and integrate by parts.",
      "\\(f'*g=f*g'\\)",
      "\\(f'*g'\\)",
      "\\(f'g+fg'\\)"
    ]
  },
  "ex.maximal.q01": {
    "source": [
      "중심 Hardy–Littlewood maximal 함수 Mf의 정의는?",
      "모든 반지름의 국소평균을 본다.",
      "중심 공 위 |f| 평균의 supremum",
      "f의 전체 적분",
      "f의 편미분"
    ],
    "en": [
      "How is the centered Hardy–Littlewood maximal function \\(Mf\\) defined?",
      "Consider local averages over balls of all radii.",
      "The supremum of the averages of \\(|f|\\) over balls centered at the given point",
      "The integral of \\(f\\) over the entire space",
      "A partial derivative of \\(f\\)"
    ]
  },
  "ex.maximal.q02": {
    "source": [
      "상수 함수 f=c에 대해 Mf는?",
      "모든 평균이 |c|이다.",
      "|c|",
      "c²",
      "0"
    ],
    "en": [
      "For a constant function \\(f=c\\), what is \\(Mf\\)?",
      "Every average equals \\(|c|\\).",
      "\\(|c|\\)",
      "\\(c^2\\)",
      "\\(0\\)"
    ]
  },
  "ex.maximal.q03": {
    "source": [
      "Mf에 대해 subadditivity는?",
      "삼각부등식 뒤 supremum을 취한다.",
      "M(f+g)≤Mf+Mg",
      "M(f+g)=Mf+Mg 항상",
      "M(f+g)≥Mf+Mg"
    ],
    "en": [
      "Which inequality expresses the subadditivity of the maximal operator?",
      "Apply the triangle inequality and then take the supremum.",
      "\\(M(f+g)\\le Mf+Mg\\)",
      "Always \\(M(f+g)=Mf+Mg\\)",
      "\\(M(f+g)\\ge Mf+Mg\\)"
    ]
  },
  "ex.maximal.q04": {
    "source": [
      "f∈L¹(Rⁿ)의 weak-(1,1) 추정은?",
      "covering lemma로 얻는 약한 추정이다.",
      "m{Mf>λ}≤C‖f‖₁/λ",
      "≤Cλ‖f‖₁",
      "=0 항상"
    ],
    "en": [
      "What is the weak-\\((1,1)\\) estimate for \\(f\\in L^1(\\mathbb R^n)\\)?",
      "This weak-type estimate is obtained using a covering lemma.",
      "\\(m\\{Mf>\\lambda\\}\\le C\\|f\\|_1/\\lambda\\)",
      "\\(\\le C\\lambda\\|f\\|_1\\)",
      "Always \\(=0\\)"
    ]
  },
  "ex.maximal.q05": {
    "source": [
      "1<p<∞에서 maximal operator는?",
      "Hardy–Littlewood maximal 정리이다.",
      "Lᵖ에서 bounded",
      "Lᵖ에서 항상 unbounded",
      "Lᵖ를 L⁰으로만 보냄"
    ],
    "en": [
      "For \\(1<p<\\infty\\), what is true of the maximal operator?",
      "This is the Hardy–Littlewood maximal theorem.",
      "Bounded on \\(L^p\\)",
      "Always unbounded on \\(L^p\\)",
      "Maps \\(L^p\\) only into \\(L^0\\)"
    ]
  },
  "ex.maximal.q06": {
    "source": [
      "R에서 f=1_[0,1]의 Mf는 x≫1에서 대략 어떤 크기인가?",
      "구간 [0,1]에 닿는 반지름이 x 정도이다.",
      "1/x",
      "e⁻ˣ",
      "x"
    ],
    "en": [
      "On \\(\\mathbb R\\), if \\(f=\\mathbf 1_{[0,1]}\\), what is the approximate order of magnitude of \\(Mf(x)\\) for \\(x\\gg1\\)?",
      "A ball centered at \\(x\\) that reaches the interval \\([0,1]\\) has radius of order \\(x\\).",
      "\\(1/x\\)",
      "\\(e^{-x}\\)",
      "\\(x\\)"
    ]
  },
  "ex.maximal.q07": {
    "source": [
      "Lebesgue differentiation theorem에서 거의 모든 x의 작은 공 평균의 극한은?",
      "국소 적분가능 함수에 성립한다.",
      "f(x)",
      "∫f",
      "0"
    ],
    "en": [
      "In the Lebesgue differentiation theorem, what is the limit of averages over shrinking balls centered at \\(x\\), for almost every \\(x\\)?",
      "The theorem holds for locally integrable functions.",
      "\\(f(x)\\)",
      "\\(\\int f\\)",
      "\\(0\\)"
    ]
  },
  "ex.maximal.q08": {
    "source": [
      "Lebesgue 점에서 |f(x)|와 Mf(x)의 관계는?",
      "작은 반지름 평균의 극한을 취한다.",
      "|f(x)|≤Mf(x)",
      "|f(x)|≥Mf(x) 항상",
      "항상 같다"
    ],
    "en": [
      "At a Lebesgue point, what is the relationship between \\(|f(x)|\\) and \\(Mf(x)\\)?",
      "Take the limit of averages over balls with radii tending to zero.",
      "\\(|f(x)|\\le Mf(x)\\)",
      "Always \\(|f(x)|\\ge Mf(x)\\)",
      "They are always equal."
    ]
  },
  "ex.maximal.q09": {
    "source": [
      "Mf는 L∞ norm을 얼마나 늘릴 수 있는가?",
      "평균은 essential supremum 이하이다.",
      "늘리지 않는다",
      "항상 두 배",
      "임의로 무한 증가"
    ],
    "en": [
      "By how much can \\(Mf\\) increase the \\(L^\\infty\\) norm?",
      "An average cannot exceed the essential supremum.",
      "It cannot increase the norm.",
      "It always doubles the norm.",
      "It can increase the norm without bound."
    ]
  },
  "ex.maximal.q10": {
    "source": [
      "R에서 f=1_[0,1]이면 Mf∈L¹인가?",
      "1/x 꼬리의 적분은 발산한다.",
      "아니다",
      "그렇다",
      "f가 bounded라서 항상 그렇다"
    ],
    "en": [
      "On \\(\\mathbb R\\), if \\(f=\\mathbf 1_{[0,1]}\\), does \\(Mf\\) belong to \\(L^1\\)?",
      "The integral of the \\(1/x\\) tail diverges.",
      "No",
      "Yes",
      "Yes, always, because \\(f\\) is bounded."
    ]
  },
  "ex.interpolation.q01": {
    "source": [
      "Riesz–Thorin 정리가 다루는 것은?",
      "끝점 boundedness에서 중간 지수를 얻는다.",
      "선형연산자의 Lᵖ-Lᑫ norm 보간",
      "다항식 점별 보간",
      "함수의 미분차수만"
    ],
    "en": [
      "What does the Riesz–Thorin theorem concern?",
      "It deduces estimates at intermediate exponents from boundedness at the endpoints.",
      "Interpolation of \\(L^p\\)-to-\\(L^q\\) operator norms of linear operators",
      "Pointwise polynomial interpolation",
      "Only the order of differentiation of a function"
    ]
  },
  "ex.interpolation.q02": {
    "source": [
      "L¹과 L∞ 사이 θ=1/2의 보간 지수 p는?",
      "1/p=(1−θ)/1+θ/∞."
    ],
    "en": [
      "What is the interpolation exponent \\(p\\) between \\(L^1\\) and \\(L^\\infty\\) at \\(\\theta=1/2\\)?",
      "\\(1/p=(1-\\theta)/1+\\theta/\\infty\\)."
    ]
  },
  "ex.interpolation.q03": {
    "source": [
      "L²와 L⁴ 사이 θ=1/2의 p는?",
      "1/p=1/4+1/8=3/8."
    ],
    "en": [
      "What is the interpolation exponent \\(p\\) between \\(L^2\\) and \\(L^4\\) at \\(\\theta=1/2\\)?",
      "\\(1/p=1/4+1/8=3/8\\)."
    ]
  }
});
