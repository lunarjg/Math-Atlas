// English presentation for earlier probability questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "depth.girsanov.q01": {
    "source": [
      "probability measure Q가 P에 absolutely continuous라는 뜻은?",
      "Q≪P이다.",
      "P(A)=0이면 Q(A)=0",
      "P와 Q가 반드시 동일",
      "서로 disjoint supports"
    ],
    "en": [
      "What does it mean for a probability measure \\(Q\\) to be absolutely continuous with respect to \\(P\\)?",
      "This is denoted \\(Q\\ll P\\).",
      "If \\(P(A)=0\\), then \\(Q(A)=0\\).",
      "\\(P\\) and \\(Q\\) must be identical.",
      "Their supports are disjoint."
    ]
  },
  "depth.girsanov.q02": {
    "source": [
      "equivalent probability measures의 조건은?",
      "null events가 일치한다.",
      "Q≪P 및 P≪Q",
      "Q(A)=1−P(A)",
      "모든 events가 independent"
    ],
    "en": [
      "What condition characterizes equivalent probability measures?",
      "Their null events coincide.",
      "\\(Q\\ll P\\) and \\(P\\ll Q\\)",
      "\\(Q(A)=1-P(A)\\)",
      "All events are independent."
    ]
  },
  "depth.girsanov.q03": {
    "source": [
      "Radon–Nikodym derivative Z=dQ/dP의 integral property는?",
      "measure change의 density이다.",
      "Q(A)=∫_A Z dP",
      "Q(A)=P(A)/Z(A) 항상",
      "Z는 항상 constant"
    ],
    "en": [
      "What integral property does the Radon–Nikodym derivative \\(Z=dQ/dP\\) satisfy?",
      "It is the density for the change of measure.",
      "\\(Q(A)=\\int_A Z\\,dP\\)",
      "Always \\(Q(A)=P(A)/Z(A)\\)",
      "\\(Z\\) is always constant."
    ]
  },
  "depth.girsanov.q04": {
    "source": [
      "continuous local martingale M의 stochastic exponential은?",
      "quadratic variation compensation을 포함한다.",
      "exp(M_t−M₀−[M]_t/2)",
      "exp([M]_t)",
      "M_t²"
    ],
    "en": [
      "What is the stochastic exponential of a continuous local martingale \\(M\\)?",
      "It includes compensation by quadratic variation.",
      "\\(\\exp(M_t-M_0-[M]_t/2)\\)",
      "\\(\\exp([M]_t)\\)",
      "\\(M_t^2\\)"
    ]
  },
  "depth.girsanov.q05": {
    "source": [
      "constant θ, standard Brownian B에서 Z_t=exp(θB_t−θ²t/2)의 expectation은?",
      "Gaussian moment generating formula이다.",
      "1",
      "0",
      "exp(θ²t)"
    ],
    "en": [
      "For constant \\(\\theta\\) and standard Brownian motion \\(B\\), what is the expectation of \\(Z_t=\\exp(\\theta B_t-\\theta^2t/2)\\)?",
      "Use the Gaussian moment-generating function.",
      "1",
      "0",
      "\\(\\exp(\\theta^2t)\\)"
    ]
  },
  "depth.girsanov.q06": {
    "source": [
      "fixed horizon T에서 dQ=Z_T dP인 위 convention에서 Q-Brownian motion은?",
      "constant-drift Girsanov theorem이다.",
      "B_t−θt",
      "B_t+θt",
      "B_t²−t"
    ],
    "en": [
      "On a fixed horizon \\(T\\), with \\(dQ=Z_T\\,dP\\) under the preceding convention, which process is a Brownian motion under \\(Q\\)?",
      "Apply Girsanov's theorem with constant drift.",
      "\\(B_t-\\theta t\\)",
      "\\(B_t+\\theta t\\)",
      "\\(B_t^2-t\\)"
    ]
  },
  "depth.girsanov.q07": {
    "source": [
      "θ=2, t=3에서 exponential compensator θ²t/2는?",
      "4·3/2이다."
    ],
    "en": [
      "For \\(\\theta=2\\) and \\(t=3\\), what is the exponential compensator \\(\\theta^2t/2\\)?",
      "It is \\(4\\cdot3/2\\)."
    ]
  },
  "depth.girsanov.q08": {
    "source": [
      "nonnegative density Z with E_P Z=1이 정의하는 Q의 total mass는?",
      "Q(Ω)=E_P Z이다."
    ],
    "en": [
      "What is the total mass of the measure \\(Q\\) defined by a nonnegative density \\(Z\\) with \\(E_P Z=1\\)?",
      "We have \\(Q(\\Omega)=E_P Z\\)."
    ]
  },
  "depth.girsanov.q09": {
    "source": [
      "Z>0 P-a.s., E_P Z=1이면 Q(A)=E_P[Z1_A]가 P와 equivalent인가?",
      "positive density이므로 양쪽 null sets가 같다.",
      "그렇다",
      "아니다",
      "Z가 constant일 때만"
    ],
    "en": [
      "If \\(Z>0\\) \\(P\\)-almost surely and \\(E_P Z=1\\), is the measure defined by \\(Q(A)=E_P[Z1_A]\\) equivalent to \\(P\\)?",
      "Since the density is positive, the two measures have the same null sets.",
      "Yes",
      "No",
      "Only if \\(Z\\) is constant"
    ]
  },
  "depth.girsanov.q10": {
    "source": [
      "fixed horizon T≥4에서 dQ=exp(3B_T−9T/2)dP이면 E_Q B_4는?",
      "B_t−θt가 Q-Brownian이다."
    ],
    "en": [
      "On a fixed horizon \\(T\\ge 4\\), suppose \\(dQ=\\exp(3B_T-9T/2)\\,dP\\). What is \\(\\mathbb E_Q[B_4]\\)?",
      "Under \\(Q\\), the process \\(B_t-\\theta t\\) is a Brownian motion, with \\(\\theta=3\\) here."
    ]
  },
  "depth.localtime.q01": {
    "source": [
      "standard Brownian local time L_t^a의 occupation density normalization은?",
      "시간 occupation measure의 공간 density이다.",
      "∫₀ᵗ f(B_s)ds=∫_R f(a)L_t^a da",
      "∫₀ᵗ f(B_s)ds=f(a)L_t^a 항상",
      "L_t^a=B_t−a"
    ],
    "en": [
      "What occupation density formula fixes the normalization of standard Brownian local time \\(L_t^a\\)?",
      "Local time is the spatial density of the occupation measure.",
      "\\(\\int_0^t f(B_s)\\,ds=\\int_{\\mathbb R} f(a)L_t^a\\,da\\)",
      "Always \\(\\int_0^t f(B_s)\\,ds=f(a)L_t^a\\)",
      "\\(L_t^a=B_t-a\\)"
    ]
  },
  "depth.localtime.q02": {
    "source": [
      "continuous semimartingale의 symmetric local time convention에서 Tanaka formula for |X_t−a|의 local-time coefficient는?",
      "standard symmetric normalization이다.",
      "1",
      "2",
      "0"
    ],
    "en": [
      "In the symmetric local time convention for a continuous semimartingale, what is the coefficient of local time in Tanaka's formula for \\(\\lvert X_t-a\\rvert\\)?",
      "This is the standard symmetric normalization.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q03": {
    "source": [
      "fixed a에서 Brownian local time t↦L_t^a의 monotonicity는?",
      "방문 occupation이 누적된다.",
      "nondecreasing",
      "strictly decreasing",
      "항상 constant"
    ],
    "en": [
      "For fixed \\(a\\), how does Brownian local time \\(t\\mapsto L_t^a\\) vary with \\(t\\)?",
      "Occupation accumulates as time passes.",
      "It is nondecreasing.",
      "It is strictly decreasing.",
      "It is always constant."
    ]
  },
  "depth.localtime.q04": {
    "source": [
      "local time measure dL_t^a의 support는?",
      "level a에서만 증가한다.",
      "{t:B_t=a}에 포함",
      "항상 전체 time interval",
      "{t:B_t≠a}에 포함"
    ],
    "en": [
      "Where is the local time measure \\(dL_t^a\\) supported?",
      "Local time increases only when the path is at level \\(a\\).",
      "Its support is contained in \\(\\{t:B_t=a\\}\\).",
      "Its support is always the whole time interval.",
      "Its support is contained in \\(\\{t:B_t\\ne a\\}\\)."
    ]
  },
  "depth.localtime.q05": {
    "source": [
      "Brownian B₀=0의 Tanaka formula는?",
      "absolute value의 generalized Itô formula이다.",
      "|B_t|=∫₀ᵗ sign(B_s)dB_s+L_t^0",
      "|B_t|=B_t+L_t^0",
      "|B_t|=B_t²"
    ],
    "en": [
      "For Brownian motion starting at \\(B_0=0\\), what is Tanaka's formula?",
      "This is the generalized Itô formula for the absolute value function.",
      "\\(\\lvert B_t\\rvert=\\int_0^t\\operatorname{sgn}(B_s)\\,dB_s+L_t^0\\)",
      "\\(\\lvert B_t\\rvert=B_t+L_t^0\\)",
      "\\(\\lvert B_t\\rvert=B_t^2\\)"
    ]
  },
  "depth.localtime.q06": {
    "source": [
      "Brownian local time의 spatial integral ∫_R L_t^a da는?",
      "occupation density formula에 f=1을 대입한다.",
      "t",
      "B_t",
      "0"
    ],
    "en": [
      "What is the spatial integral \\(\\int_{\\mathbb R} L_t^a\\,da\\) of Brownian local time?",
      "Set \\(f=1\\) in the occupation density formula.",
      "\\(t\\)",
      "\\(B_t\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q07": {
    "source": [
      "time 5에서 ∫_R L_5^a da는?",
      "total occupation time이다."
    ],
    "en": [
      "At time \\(5\\), what is \\(\\int_{\\mathbb R} L_5^a\\,da\\)?",
      "It is the total occupation time."
    ]
  },
  "depth.localtime.q08": {
    "source": [
      "Brownian path가 [0,t] 동안 level a에 도달하지 않았다면 L_t^a는?",
      "support property이다.",
      "0",
      "항상 t",
      "항상 1"
    ],
    "en": [
      "If the Brownian path has not reached level \\(a\\) during \\([0,t]\\), what is \\(L_t^a\\)?",
      "This follows from the support property of local time.",
      "\\(0\\)",
      "Always \\(t\\)",
      "Always \\(1\\)"
    ]
  },
  "depth.localtime.q09": {
    "source": [
      "B₀=0에서 E[L_t^0]의 값은?",
      "Tanaka의 martingale term 평균이 0이고 E|N(0,t)|=√(2t/π)이다.",
      "√(2t/π)",
      "t",
      "0"
    ],
    "en": [
      "For Brownian motion starting at \\(B_0=0\\), what is \\(\\mathbb E[L_t^0]\\)?",
      "The martingale term in Tanaka's formula has expectation zero, and \\(\\mathbb E\\lvert N(0,t)\\rvert=\\sqrt{2t/\\pi}\\).",
      "\\(\\sqrt{2t/\\pi}\\)",
      "\\(t\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q10": {
    "source": [
      "L_0^a는?",
      "초기 occupation time은 0이다.",
      "0",
      "1",
      "a"
    ],
    "en": [
      "What is \\(L_0^a\\)?",
      "There is no occupation time at the initial instant.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(a\\)"
    ]
  },
  "depth.mixing.q01": {
    "source": [
      "finite ergodic Markov chain의 mixing time t_mix(ε)는?",
      "worst-case distance threshold이다.",
      "max_x TV(P^t(x,·),π)≤ε인 최소 t",
      "첫 return time",
      "stationary probability의 역수"
    ],
    "en": [
      "What is the mixing time \\(t_{\\mathrm{mix}}(\\varepsilon)\\) of a finite ergodic Markov chain?",
      "It is defined using a worst-case distance threshold.",
      "The smallest \\(t\\) such that \\(\\max_x\\operatorname{TV}(P^t(x,\\cdot),\\pi)\\le\\varepsilon\\).",
      "The first return time",
      "The reciprocal of the stationary probability"
    ]
  },
  "depth.mixing.q02": {
    "source": [
      "reversible chain의 detailed balance 식은?",
      "stationary probability flux의 대칭이다.",
      "π(x)P(x,y)=π(y)P(y,x)",
      "P(x,y)=π(x) 항상",
      "P²=P"
    ],
    "en": [
      "What is the detailed balance equation for a reversible chain?",
      "The stationary probability flux is symmetric.",
      "\\(\\pi(x)P(x,y)=\\pi(y)P(y,x)\\)",
      "Always \\(P(x,y)=\\pi(x)\\)",
      "\\(P^2=P\\)"
    ]
  },
  "depth.mixing.q03": {
    "source": [
      "lazy chain의 표준 조건은?",
      "self-loop 확률이 적어도 절반이다.",
      "모든 state x에서 P(x,x)≥1/2",
      "모든 transitions가 0",
      "모든 state가 absorbing"
    ],
    "en": [
      "What is the standard condition for a lazy chain?",
      "The probability of a self-loop is at least one half.",
      "\\(P(x,x)\\ge1/2\\) for every state \\(x\\).",
      "All transitions have probability zero.",
      "Every state is absorbing."
    ]
  },
  "depth.mixing.q04": {
    "source": [
      "irreducible lazy reversible finite chain의 spectral gap은?",
      "λ₁=1 아래 두 번째 eigenvalue와의 차이다.",
      "1−λ₂ (eigenvalues decreasing)",
      "λ₂−1",
      "λ₁+λ₂"
    ],
    "en": [
      "What is the spectral gap of a finite irreducible lazy reversible chain?",
      "It is the difference between \\(\\lambda_1=1\\) and the second eigenvalue.",
      "\\(1-\\lambda_2\\), with eigenvalues in decreasing order",
      "\\(\\lambda_2-1\\)",
      "\\(\\lambda_1+\\lambda_2\\)"
    ]
  },
  "depth.mixing.q05": {
    "source": [
      "finite irreducible chain에서 detailed balance를 만족하는 probability π는?",
      "x에 대해 balance를 합산한다.",
      "stationary",
      "항상 uniform",
      "항상 point mass"
    ],
    "en": [
      "For a finite irreducible chain, what is true of a probability distribution \\(\\pi\\) satisfying detailed balance?",
      "Sum the detailed balance equation over \\(x\\).",
      "It is stationary.",
      "It is always uniform.",
      "It is always a point mass."
    ]
  },
  "depth.mixing.q06": {
    "source": [
      "finite reversible chain의 P는 L²(π)에서?",
      "detailed balance를 내적에 적용한다.",
      "self-adjoint",
      "skew-adjoint always",
      "항상 zero"
    ],
    "en": [
      "What is true of the transition operator \\(P\\) of a finite reversible chain on \\(L^2(\\pi)\\)?",
      "Apply detailed balance in the inner product.",
      "It is self-adjoint.",
      "It is always skew-adjoint.",
      "It is always zero."
    ]
  },
  "depth.mixing.q07": {
    "source": [
      "P=[[3/4,1/4],[1/4,3/4]]의 spectral gap은?",
      "eigenvalues 1,1/2이다."
    ],
    "en": [
      "What is the spectral gap of \\(P=\\begin{pmatrix}3/4&1/4\\\\1/4&3/4\\end{pmatrix}\\)?",
      "Its eigenvalues are \\(1,1/2\\)."
    ]
  },
  "depth.mixing.q08": {
    "source": [
      "P=[[1/2,1/2],[1/2,1/2]]에서 t_mix(1/4)는?",
      "한 step 후 uniform이고 초기 TV=1/2이다."
    ],
    "en": [
      "For \\(P=\\begin{pmatrix}1/2&1/2\\\\1/2&1/2\\end{pmatrix}\\), what is \\(t_{\\mathrm{mix}}(1/4)\\)?",
      "The distribution is uniform after one step, and the initial TV distance is \\(1/2\\)."
    ]
  },
  "depth.mixing.q09": {
    "source": [
      "P=[[1−a,a],[a,1−a]], 0<a<1/2에서 state 0으로 시작한 t-step TV distance는?",
      "nontrivial eigenvalue가 1−2a이다.",
      "(1−2a)^t/2",
      "a^t",
      "1/2 항상"
    ],
    "en": [
      "For \\(P=\\begin{pmatrix}1-a&a\\\\a&1-a\\end{pmatrix}\\), \\(0<a<1/2\\), what is the TV distance after \\(t\\) steps starting from state 0?",
      "The nontrivial eigenvalue is \\(1-2a\\).",
      "\\((1-2a)^t/2\\)",
      "\\(a^t\\)",
      "Always \\(1/2\\)"
    ]
  },
  "depth.mixing.q10": {
    "source": [
      "finite irreducible symmetric transition matrix의 stationary distribution은?",
      "column sums도 1이다.",
      "uniform",
      "항상 degree-proportional nonuniform",
      "없다"
    ],
    "en": [
      "What is the stationary distribution of a finite irreducible symmetric transition matrix?",
      "Its column sums are also 1.",
      "Uniform",
      "Always nonuniform and proportional to degree",
      "No stationary distribution exists."
    ]
  },
  "depth.networks.q01": {
    "source": [
      "finite undirected connected graph의 simple random walk에서 P(x,y)는 adjacent y에 대해?",
      "neighbor를 uniform하게 고른다.",
      "1/deg(x)",
      "1/deg(y)",
      "항상 1"
    ],
    "en": [
      "For a simple random walk on a finite connected undirected graph, what is \\(P(x,y)\\) for a neighbor \\(y\\) of \\(x\\)?",
      "A neighbor is chosen uniformly.",
      "\\(1/\\deg(x)\\)",
      "\\(1/\\deg(y)\\)",
      "Always 1"
    ]
  },
  "depth.networks.q02": {
    "source": [
      "electrical network의 positive conductance c와 resistance r의 관계는?",
      "positive resistance의 reciprocal이다.",
      "c=1/r",
      "c=r²",
      "c+r=0"
    ],
    "en": [
      "What is the relation between positive conductance \\(c\\) and resistance \\(r\\) in an electrical network?",
      "Conductance is the reciprocal of positive resistance.",
      "\\(c=1/r\\)",
      "\\(c=r^2\\)",
      "\\(c+r=0\\)"
    ]
  },
  "depth.networks.q03": {
    "source": [
      "cover time of a finite graph walk는?",
      "모든 state 방문을 요구한다.",
      "모든 vertices를 방문할 때까지의 시간",
      "첫 return time",
      "첫 edge crossing"
    ],
    "en": [
      "What is the cover time of a random walk on a finite graph?",
      "Every state must be visited.",
      "The time until all vertices have been visited",
      "The first return time",
      "The first edge crossing"
    ]
  },
  "depth.networks.q04": {
    "source": [
      "effective resistance between two terminals의 정의적 해석은?",
      "Ohm law로 equivalent resistance를 정의한다.",
      "unit current를 흘릴 때 voltage difference",
      "모든 edge resistance의 단순 합 항상",
      "두 vertices의 graph distance 항상"
    ],
    "en": [
      "What is the defining interpretation of effective resistance between two terminals?",
      "Equivalent resistance is defined using Ohm's law.",
      "The voltage difference when a unit current flows between the terminals",
      "Always the sum of all edge resistances",
      "Always the graph distance between the vertices"
    ]
  },
  "depth.networks.q05": {
    "source": [
      "finite connected undirected simple graph with at least one edge의 simple random walk stationary probability π(x)는?",
      "detailed balance 및 degree sum formula이다.",
      "deg(x)/(2|E|)",
      "1/|E| 항상",
      "uniform 항상"
    ],
    "en": [
      "What is the stationary probability \\(\\pi(x)\\) for simple random walk on a finite connected undirected simple graph with at least one edge?",
      "Use detailed balance and the degree sum formula.",
      "\\(\\deg(x)/(2|E|)\\)",
      "Always \\(1/|E|\\)",
      "Always uniform"
    ]
  },
  "depth.networks.q06": {
    "source": [
      "series resistances r₁,r₂의 equivalent resistance는?",
      "같은 current에서 voltage drops가 더해진다.",
      "r₁+r₂",
      "r₁r₂",
      "1/(r₁+r₂)"
    ],
    "en": [
      "What is the equivalent resistance of two resistances \\(r_1,r_2\\) in series?",
      "The voltage drops add for the same current.",
      "\\(r_1+r_2\\)",
      "\\(r_1r_2\\)",
      "\\(1/(r_1+r_2)\\)"
    ]
  },
  "depth.networks.q07": {
    "source": [
      "resistance 2와 3의 series equivalent는?",
      "2+3이다."
    ],
    "en": [
      "What is the equivalent resistance of resistances 2 and 3 in series?",
      "It is \\(2+3\\)."
    ]
  },
  "depth.networks.q08": {
    "source": [
      "resistance 4와 4의 parallel equivalent는?",
      "1/r=1/4+1/4이다."
    ],
    "en": [
      "What is the equivalent resistance of two resistances of 4 in parallel?",
      "We have \\(1/r=1/4+1/4\\)."
    ]
  },
  "depth.networks.q09": {
    "source": [
      "triangle with all edge resistance 1에서 두 vertices 사이 effective resistance는?",
      "resistance 1 path와 resistance 2 path가 parallel이다."
    ],
    "en": [
      "In a triangle with resistance 1 on every edge, what is the effective resistance between two vertices?",
      "A path of resistance 1 and a path of resistance 2 are in parallel."
    ]
  },
  "depth.networks.q10": {
    "source": [
      "path graph with three vertices의 middle vertex stationary probability는?",
      "degree 2, total degree 4이다."
    ],
    "en": [
      "What is the stationary probability of the middle vertex of a path graph with three vertices?",
      "Its degree is 2, and the total degree is 4."
    ]
  },
  "fill.hitting.q02": {
    "source": [
      "state i에서 state j까지 mean hitting time의 표기는?",
      "초기상태 i에서 첫 방문 시간의 기댓값이다.",
      "E_i[τ_j]",
      "P_i(X_0=j)",
      "E_j[X_0]"
    ],
    "en": [
      "How is the mean hitting time from state \\(i\\) to state \\(j\\) denoted?",
      "It is the expected time of the first visit when starting from state \\(i\\).",
      "\\(E_i[\\tau_j]\\)",
      "\\(P_i(X_0=j)\\)",
      "\\(E_j[X_0]\\)"
    ]
  },
  "fill.hitting.q03": {
    "source": [
      "return time to state i의 표준 positive-time 정의는?",
      "초기시점을 제외하고 첫 재방문을 센다.",
      "inf{n≥1:X_n=i}",
      "inf{n≥0:X_n=i}",
      "항상 1"
    ],
    "en": [
      "What is the standard positive-time definition of the return time to state \\(i\\)?",
      "The first return is counted after the initial time.",
      "\\(\\inf\\{n\\ge1:X_n=i\\}\\)",
      "\\(\\inf\\{n\\ge0:X_n=i\\}\\)",
      "Always 1"
    ]
  },
  "fill.hitting.q04": {
    "source": [
      "finite chain에서 target j의 hitting probabilities 계산에 이용하는 기본 방법은?",
      "다음 상태로 조건부 분해한다.",
      "first-step decomposition",
      "모든 transitions를 0으로 설정",
      "stationary probability만 항상 사용"
    ],
    "en": [
      "What is the basic method for computing the hitting probabilities of a target state \\(j\\) in a finite Markov chain?",
      "Condition on the next state.",
      "First-step decomposition",
      "Set all transition probabilities to zero.",
      "Always use only the stationary probability."
    ]
  },
  "fill.hitting.q05": {
    "source": [
      "독립 시행마다 첫 성공 확률이 1/4이면 최초 성공까지 평균 시행 수는?",
      "geometric distribution의 평균 1/p이다."
    ],
    "en": [
      "If the success probability on each independent trial is \\(1/4\\), what is the expected number of trials until the first success?",
      "The mean of a geometric distribution is \\(1/p\\)."
    ]
  },
  "fill.hitting.q06": {
    "source": [
      "simple symmetric random walk on {0,1,2} with absorbing endpoints에서 X₀=1일 때 2에 먼저 도달할 확률은?",
      "첫 step이 어느 endpoint로 가는지와 같다."
    ],
    "en": [
      "For a simple symmetric random walk on \\(\\{0,1,2\\}\\) with absorbing endpoints, starting at \\(X_0=1\\), what is the probability of reaching 2 first?",
      "It is the probability that the first step goes to that endpoint."
    ]
  },
  "pr-convergence.legacy-1": {
    "source": [
      "거의 확실한 수렴이 항상 함의하는 수렴 방식은?",
      "거의 모든 표본경로에서 편차가 사라지면 고정 오차를 넘을 확률도 사라진다.",
      "확률수렴",
      "기댓값의 수렴",
      "분산의 수렴"
    ],
    "en": [
      "Which mode of convergence is always implied by almost sure convergence?",
      "If deviations vanish along almost every sample path, the probability of exceeding a fixed error also vanishes.",
      "Convergence in probability",
      "Convergence of expectations",
      "Convergence of variances"
    ]
  },
  "pr-convergence.legacy-2": {
    "source": [
      "Xₙ이 상수 c로 분포수렴한다. 이때 항상 성립하는 것은?",
      "극한이 상수이면 분포수렴과 확률수렴이 동치다.",
      "c로 확률수렴한다",
      "Xₙ의 분산은 반드시 0이다",
      "Xₙ=c가 결국 항상 성립한다"
    ],
    "en": [
      "Suppose \\(X_n\\) converges in distribution to a constant \\(c\\). What always holds?",
      "When the limit is constant, convergence in distribution and convergence in probability are equivalent.",
      "\\(X_n\\) converges in probability to \\(c\\).",
      "The variance of \\(X_n\\) must be zero.",
      "\\(X_n=c\\) must eventually hold always."
    ]
  },
  "pr-convergence.legacy-3": {
    "source": [
      "Xₙ이 확률 1/n으로 n, 나머지는 0이다. E[Xₙ]과 확률극한은 각각?",
      "평균은 n×1/n이며 양의 문턱을 넘을 확률은 1/n으로 사라진다.",
      "1과 0",
      "0과 0",
      "1과 1"
    ],
    "en": [
      "Let \\(X_n=n\\) with probability \\(1/n\\) and zero otherwise. What are \\(E[X_n]\\) and its limit in probability, respectively?",
      "The mean is \\(n\\times1/n\\), while the probability of exceeding a positive threshold tends to zero as \\(1/n\\).",
      "1 and 0",
      "0 and 0",
      "1 and 1"
    ]
  },
  "pr-convergence.legacy-4": {
    "source": [
      "Xₙ이 a, Yₙ이 b로 확률수렴한다. 곱의 확률극한은?",
      "곱은 연속함수이고 두 변수가 상수로 확률수렴하면 쌍도 함께 수렴한다.",
      "ab",
      "a+b",
      "항상 0"
    ],
    "en": [
      "Suppose \\(X_n\\) and \\(Y_n\\) converge in probability to \\(a\\) and \\(b\\), respectively. What is the limit in probability of their product?",
      "Multiplication is continuous, and when both variables converge in probability to constants, the pair also converges jointly.",
      "\\(ab\\)",
      "\\(a+b\\)",
      "Always zero"
    ]
  },
  "pr-convergence.legacy-5": {
    "source": [
      "E[(Xₙ−X)²]가 0으로 간다. 어떤 부등식으로 확률수렴을 보이는가?",
      "오차가 ε 이상일 확률은 평균제곱오차를 ε²으로 나눈 값 이하다.",
      "제곱오차에 적용한 마르코프 부등식",
      "삼각형의 넓이 공식",
      "이항계수 항등식"
    ],
    "en": [
      "Suppose \\(E[(X_n-X)^2]\\) tends to zero. Which inequality establishes convergence in probability?",
      "The probability of an error of at least \\(\\varepsilon\\) is at most the mean squared error divided by \\(\\varepsilon^2\\).",
      "Markov's inequality applied to the squared error",
      "The formula for the area of a triangle",
      "A binomial coefficient identity"
    ]
  },
  "pr-diffusion.legacy-1": {
    "source": [
      "표준 브라운 운동 B에서 B(t)−B(s)는 어떤 분포인가? (t>s)",
      "브라운 운동의 증분은 시간차에 비례한 분산의 중심 정규분포다.",
      "평균 0, 분산 t−s인 정규분포",
      "평균 t−s인 포아송분포",
      "[s,t] 균등분포"
    ],
    "en": [
      "For standard Brownian motion \\(B\\), what is the distribution of \\(B(t)-B(s)\\) when \\(t>s\\)?",
      "Brownian increments are centered normal random variables with variance proportional to the elapsed time.",
      "Normal with mean 0 and variance \\(t-s\\)",
      "Poisson with mean \\(t-s\\)",
      "Uniform on \\([s,t]\\)"
    ]
  },
  "pr-diffusion.legacy-2": {
    "source": [
      "X(t)=2t+3B(t)이고 B는 표준 브라운 운동이다. X(4)의 평균은?",
      "브라운 항의 평균이 0이어서 드리프트 2×4만 남는다.",
      "8",
      "12",
      "36"
    ],
    "en": [
      "Let \\(X(t)=2t+3B(t)\\), where \\(B\\) is standard Brownian motion. What is the mean of \\(X(4)\\)?",
      "The Brownian term has mean zero, leaving only the drift \\(2\\times4\\).",
      "\\(8\\)",
      "\\(12\\)",
      "\\(36\\)"
    ]
  },
  "pr-diffusion.legacy-3": {
    "source": [
      "X(t)=μt+σB(t)의 분산은?",
      "결정론적 드리프트는 분산에 영향을 주지 않고 B(t)의 분산은 t이다.",
      "σ²t",
      "μ²t",
      "σt²"
    ],
    "en": [
      "What is the variance of \\(X(t)=\\mu t+\\sigma B(t)\\)?",
      "The deterministic drift does not affect variance, and the variance of \\(B(t)\\) is \\(t\\).",
      "\\(\\sigma^2t\\)",
      "\\(\\mu^2t\\)",
      "\\(\\sigma t^2\\)"
    ]
  },
  "pr-diffusion.legacy-4": {
    "source": [
      "표준 브라운 운동에서 Cov(B(2),B(5))는?",
      "B(5)를 B(2)와 독립인 이후 증분의 합으로 분해한다.",
      "2",
      "5",
      "10"
    ],
    "en": [
      "For standard Brownian motion, what is \\(\\operatorname{Cov}(B(2),B(5))\\)?",
      "Decompose \\(B(5)\\) into \\(B(2)\\) and a subsequent increment independent of it.",
      "\\(2\\)",
      "\\(5\\)",
      "\\(10\\)"
    ]
  },
  "pr-diffusion.legacy-5": {
    "source": [
      "표준 브라운 운동의 시점 1에서 3까지의 증분과 4에서 5까지의 증분의 관계는?",
      "겹치지 않는 시간 구간의 증분은 독립이다.",
      "독립이다",
      "항상 같다",
      "항상 부호가 반대다"
    ],
    "en": [
      "How are the increments of standard Brownian motion from time 1 to 3 and from time 4 to 5 related?",
      "Increments over disjoint time intervals are independent.",
      "They are independent.",
      "They are always equal.",
      "Their signs are always opposite."
    ]
  },
  "pr-martingale.legacy-1": {
    "source": [
      "과거 전체 정보가 주어졌을 때 다음 값의 조건부 기댓값이 현재 값과 같은 적분가능한 적응과정은?",
      "마팅게일은 주어진 정보에 관해 예측 가능한 평균 변화가 없다.",
      "마팅게일",
      "갱신과정",
      "단순히 독립인 모든 과정"
    ],
    "en": [
      "What is an integrable adapted process whose conditional expectation at the next time, given all past information, equals its current value?",
      "A martingale has no predictable mean change relative to the given information.",
      "A martingale",
      "A renewal process",
      "Any process with independent values"
    ]
  },
  "pr-martingale.legacy-2": {
    "source": [
      "공정한 ±1 독립 보행 Sₙ에 대해 과거가 주어졌을 때 Sₙ₊₁−Sₙ의 조건부 평균은?",
      "독립인 다음 걸음이 +1,−1을 같은 확률로 취한다.",
      "0",
      "1",
      "Sₙ"
    ],
    "en": [
      "For a fair random walk \\(S_n\\) with independent steps of \\(\\pm1\\), what is the conditional mean of \\(S_{n+1}-S_n\\) given the past?",
      "The independent next step takes values \\(+1\\) and \\(-1\\) with equal probability.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(S_n\\)"
    ]
  },
  "pr-martingale.legacy-3": {
    "source": [
      "공정 보행에서 S₀=0이다. Sₙ²에서 어떤 결정론적 양을 빼면 마팅게일이 되는가?",
      "한 걸음 후 제곱의 조건부 평균은 Sₙ²+1이다.",
      "n",
      "n²",
      "√n"
    ],
    "en": [
      "For a fair random walk with \\(S_0=0\\), what deterministic quantity must be subtracted from \\(S_n^2\\) to obtain a martingale?",
      "The conditional mean of the square after one step is \\(S_n^2+1\\).",
      "\\(n\\)",
      "\\(n^2\\)",
      "\\(\\sqrt n\\)"
    ]
  },
  "pr-martingale.legacy-4": {
    "source": [
      "마팅게일 M에서 E[M₀]=4이고 각 Mₙ이 적분 가능하다. 고정 n에서 E[Mₙ]은?",
      "조건부 기대 등식에 반복기댓값을 적용한다.",
      "4",
      "4n",
      "0"
    ],
    "en": [
      "For a martingale \\(M\\) with \\(E[M_0]=4\\) and each \\(M_n\\) integrable, what is \\(E[M_n]\\) for fixed \\(n\\)?",
      "Apply iterated expectation to the conditional expectation identity.",
      "\\(4\\)",
      "\\(4n\\)",
      "\\(0\\)"
    ]
  },
  "pr-martingale.legacy-5": {
    "source": [
      "동전 던지기의 자연 여과에서 다음 중 정지시간은?",
      "현재까지의 관측만으로 첫 앞면이 이미 나왔는지 결정할 수 있다.",
      "처음 앞면이 나오는 시각",
      "첫 10회 중 마지막 앞면 시각(없으면 0)",
      "첫째와 둘째 결과가 같으면 1, 다르면 2"
    ],
    "en": [
      "Which of the following is a stopping time for the natural filtration of coin tossing?",
      "The observations so far determine whether the first head has already occurred.",
      "The time of the first head",
      "The time of the last head among the first ten tosses (0 if none)",
      "1 if the first two outcomes match, and 2 otherwise"
    ]
  },
  "pr-pgf.legacy-1": {
    "source": [
      "음이 아닌 정수값 X의 확률생성함수 G(s)=E[sˣ]에서 s=1을 넣은 값은?",
      "1의 모든 음이 아닌 정수 지수는 1이고 확률 질량의 합은 1이다.",
      "1",
      "E[X]",
      "0"
    ],
    "en": [
      "For the probability-generating function \\(G(s)=E[s^X]\\) of a nonnegative integer-valued random variable \\(X\\), what is its value at \\(s=1\\)?",
      "Every nonnegative integer power of one equals one, and the probability masses sum to one.",
      "1",
      "\\(E[X]\\)",
      "0"
    ]
  },
  "pr-pgf.legacy-2": {
    "source": [
      "G(s)=0.2+0.5s+0.3s²이면 P(X=2)는?",
      "s²의 계수가 값 2의 질량이다.",
      "0.3",
      "0.5",
      "0.8"
    ],
    "en": [
      "If \\(G(s)=0.2+0.5s+0.3s^2\\), what is \\(P(X=2)\\)?",
      "The coefficient of \\(s^2\\) is the probability mass at two.",
      "0.3",
      "0.5",
      "0.8"
    ]
  },
  "pr-pgf.legacy-3": {
    "source": [
      "유한 평균을 가진 음이 아닌 정수변수의 G′(1−)은?",
      "멱급수를 미분한 뒤 1에 접근하면 kP(X=k)의 합을 얻는다.",
      "E[X]",
      "Var(X)",
      "P(X=1)"
    ],
    "en": [
      "For a nonnegative integer-valued random variable with finite mean, what is \\(G'(1^-)\\)?",
      "Differentiate the power series and approach one to obtain the sum of \\(kP(X=k)\\).",
      "\\(E[X]\\)",
      "\\(\\operatorname{Var}(X)\\)",
      "\\(P(X=1)\\)"
    ]
  },
  "pr-pgf.legacy-4": {
    "source": [
      "독립인 음이 아닌 정수변수 X,Y의 합의 생성함수는?",
      "s의 거듭제곱이 곱으로 분해되고 독립성이 기댓값을 분리한다.",
      "G_X(s)G_Y(s)",
      "G_X(s)+G_Y(s)",
      "G_X(G_Y(s))"
    ],
    "en": [
      "What is the probability-generating function of the sum of independent nonnegative integer-valued random variables \\(X,Y\\)?",
      "The power of \\(s\\) factors into a product, and independence separates the expectations.",
      "\\(G_X(s)G_Y(s)\\)",
      "\\(G_X(s)+G_Y(s)\\)",
      "\\(G_X(G_Y(s))\\)"
    ]
  },
  "pr-pgf.legacy-5": {
    "source": [
      "베르누이(p)의 확률생성함수는?",
      "0과 1에서의 질량 1−p와 p가 각각 상수항과 일차항이다.",
      "1−p+ps",
      "p+(1−p)s²",
      "exp(ps)"
    ],
    "en": [
      "What is the probability-generating function of a Bernoulli\\((p)\\) variable?",
      "The masses \\(1-p\\) and \\(p\\) at zero and one are the constant and linear coefficients, respectively.",
      "\\(1-p+ps\\)",
      "\\(p+(1-p)s^2\\)",
      "\\(\\exp(ps)\\)"
    ]
  },
  "pr-process.legacy-1": {
    "source": [
      "시점마다의 확률변수 Xₜ 전체를 무엇이라 하는가?",
      "시간 등의 지표를 따라 정의된 확률변수들의 모음이다.",
      "확률과정",
      "우도비",
      "분위수"
    ],
    "en": [
      "What is the entire collection of random variables \\(X_t\\) indexed by time called?",
      "It is a collection of random variables defined along an index such as time.",
      "A stochastic process",
      "A likelihood ratio",
      "A quantile"
    ]
  },
  "pr-process.legacy-2": {
    "source": [
      "비율 4의 포아송 과정에서 겹치지 않는 두 구간의 사건 수 사이의 관계는?",
      "포아송 과정에는 독립 증분 성질이 있다.",
      "독립이다",
      "항상 같다",
      "항상 합이 4다"
    ],
    "en": [
      "In a Poisson process of rate 4, how are the event counts in two disjoint intervals related?",
      "A Poisson process has independent increments.",
      "They are independent.",
      "They are always equal.",
      "Their sum is always 4."
    ]
  },
  "pr-process.legacy-3": {
    "source": [
      "독립 베르누이(1/2) 시행에서 시점 t까지의 성공 수를 Sₜ라 한다. Sₜ₊₁−Sₜ의 분포는?",
      "증분은 바로 다음 한 시행의 지시값이다.",
      "베르누이(1/2)",
      "균등[0,1]",
      "이항(t,1/2)"
    ],
    "en": [
      "In independent Bernoulli(1/2) trials, let \\(S_t\\) be the number of successes through time \\(t\\). What is the distribution of \\(S_{t+1}-S_t\\)?",
      "The increment is simply the indicator of the next trial.",
      "Bernoulli(1/2)",
      "Uniform on \\([0,1]\\)",
      "Binomial\\((t,1/2)\\)"
    ]
  },
  "pr-process.legacy-4": {
    "source": [
      "마르코프 과정에서 과거 전체를 알고 현재 상태도 알 때 다음 상태의 조건부 분포는 무엇으로 정해지는가?",
      "마르코프 성질은 현재 상태에 조건화하면 추가 과거 정보가 필요 없다는 뜻이다.",
      "현재 상태와 전이법칙",
      "과거 최댓값만",
      "무조건 정상분포"
    ],
    "en": [
      "In a Markov process, if the entire past and current state are known, what determines the conditional distribution of the next state?",
      "The Markov property means that no additional past information is needed after conditioning on the current state.",
      "The current state and transition law",
      "Only the past maximum",
      "Always the stationary distribution"
    ]
  },
  "pr-process.legacy-5": {
    "source": [
      "표준 브라운 운동 B에서 B(3)−B(1)의 분산은?",
      "증분의 분산은 경과 시간 3−1이다.",
      "2",
      "3",
      "4"
    ],
    "en": [
      "For standard Brownian motion \\(B\\), what is the variance of \\(B(3)-B(1)\\)?",
      "The variance of the increment is the elapsed time \\(3-1\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ]
  },
  "pr-queues.legacy-1": {
    "source": [
      "M/M/1 대기행렬의 도착률 λ=2, 서비스율 μ=5이다. 이용률은?",
      "단일 서버에서 제공 부하는 λ/μ이다.",
      "0.4",
      "2.5",
      "0.6"
    ],
    "en": [
      "An M/M/1 queue has arrival rate \\(\\lambda=2\\) and service rate \\(\\mu=5\\). What is its utilization?",
      "For a single server, the offered load is \\(\\lambda/\\mu\\).",
      "\\(0.4\\)",
      "\\(2.5\\)",
      "\\(0.6\\)"
    ]
  },
  "pr-queues.legacy-2": {
    "source": [
      "정상상태 M/M/1 대기행렬의 이용률이 0.6이다. 시스템이 비어 있을 확률은?",
      "정상 분포는 P(N=n)=(1−ρ)ρⁿ이며 n=0을 대입한다.",
      "0.4",
      "0.6",
      "0.36"
    ],
    "en": [
      "An M/M/1 queue in steady state has utilization 0.6. What is the probability that the system is empty?",
      "The stationary distribution is \\(P(N=n)=(1-\\rho)\\rho^n\\); substitute \\(n=0\\).",
      "\\(0.4\\)",
      "\\(0.6\\)",
      "\\(0.36\\)"
    ]
  },
  "pr-queues.legacy-3": {
    "source": [
      "안정적인 시스템에서 단위시간당 평균 도착률이 3이고 평균 체류시간이 2이다. 리틀 법칙에 따른 시스템 내 평균 고객 수는?",
      "L=λW로 대기와 서비스를 합친 전체 고객 수를 구한다.",
      "6",
      "1.5",
      "5"
    ],
    "en": [
      "A stable system has mean arrival rate 3 per unit time and mean sojourn time 2. What is the mean number of customers in the system according to Little's law?",
      "Use \\(L=\\lambda W\\) to obtain the total number of customers waiting or in service.",
      "\\(6\\)",
      "\\(1.5\\)",
      "\\(5\\)"
    ]
  },
  "pr-queues.legacy-4": {
    "source": [
      "표준 무한용량 M/M/1에서 양의 재귀적 정상상태를 위한 조건은?",
      "장기적인 서비스 능력이 도착 부하보다 커야 정상확률이 정규화된다.",
      "λ < μ",
      "λ > μ",
      "λ = μ만"
    ],
    "en": [
      "What condition ensures a positive recurrent steady state for a standard infinite-capacity M/M/1 queue?",
      "Long-run service capacity must exceed the arrival load for the stationary probabilities to be normalizable.",
      "\\(\\lambda<\\mu\\)",
      "\\(\\lambda>\\mu\\)",
      "Only \\(\\lambda=\\mu\\)"
    ]
  },
  "pr-queues.legacy-5": {
    "source": [
      "M/M/1에서 현재 고객이 한 명 이상 있다. 다음 사건이 도착일 확률은? (λ=1, μ=3)",
      "독립 지수 도착·서비스 시계가 경쟁하므로 도착률을 합한 비율로 나눈다.",
      "1/4",
      "3/4",
      "1/3"
    ],
    "en": [
      "There is at least one customer in an M/M/1 queue. What is the probability that the next event is an arrival, given \\(\\lambda=1,\\mu=3\\)?",
      "Independent exponential arrival and service clocks compete, so divide the arrival rate by the sum of the rates.",
      "\\(1/4\\)",
      "\\(3/4\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-renewal.legacy-1": {
    "source": [
      "서로 독립이고 동일분포인 양의 도착간격 평균이 4분이다. 장기 평균 갱신률은?",
      "각 갱신에 평균 4분이 걸리므로 단위시간 갱신 수는 평균 간격의 역수다.",
      "분당 1/4",
      "분당 4",
      "분당 16"
    ],
    "en": [
      "Independent, identically distributed positive interarrival times have mean 4 minutes. What is the long-run average renewal rate?",
      "Each renewal takes 4 minutes on average, so the number of renewals per unit time is the reciprocal of the mean interarrival time.",
      "1/4 per minute",
      "4 per minute",
      "16 per minute"
    ]
  },
  "pr-renewal.legacy-2": {
    "source": [
      "갱신시각 Tₙ을 최초 n개 간격의 합으로 정의한다. N(t) ≥ n과 같은 사건은?",
      "n번째 갱신시각이 이미 지나야 적어도 n번의 갱신이 있었다.",
      "Tₙ ≤ t",
      "Tₙ > t",
      "Tₙ₊₁ ≤ 0"
    ],
    "en": [
      "Define the renewal time \\(T_n\\) as the sum of the first \\(n\\) interarrival times. Which event is equivalent to \\(N(t)\\ge n\\)?",
      "For at least \\(n\\) renewals to have occurred, the \\(n\\)-th renewal must already have taken place.",
      "\\(T_n\\le t\\)",
      "\\(T_n>t\\)",
      "\\(T_{n+1}\\le0\\)"
    ]
  },
  "pr-renewal.legacy-3": {
    "source": [
      "항상 3분 간격으로 갱신하고 첫 갱신은 3분이다. 10분까지의 갱신 횟수는?",
      "시각 3,6,9분에 갱신한다.",
      "3",
      "4",
      "2"
    ],
    "en": [
      "Renewals occur at exactly 3-minute intervals, starting at minute 3. How many renewals occur by minute 10?",
      "Renewals occur at minutes 3, 6, and 9.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(2\\)"
    ]
  },
  "pr-renewal.legacy-4": {
    "source": [
      "한 주기의 평균 보상이 6이고 평균 길이가 2이다. 갱신보상정리에서 장기 단위시간 평균 보상은?",
      "한 주기 평균 보상을 평균 주기 길이로 나눈다.",
      "3",
      "12",
      "1/3"
    ],
    "en": [
      "The mean reward per cycle is 6 and the mean cycle length is 2. According to the renewal reward theorem, what is the long-run mean reward per unit time?",
      "Divide the mean reward per cycle by the mean cycle length.",
      "\\(3\\)",
      "\\(12\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-renewal.legacy-5": {
    "source": [
      "도착간격이 독립인 비율 λ의 지수분포일 때 갱신계수 과정은?",
      "지수 도착간격을 가진 갱신과정이 균질 포아송 과정이다.",
      "비율 λ의 포아송 과정",
      "시간불변 상수 과정",
      "브라운 운동"
    ],
    "en": [
      "If the interarrival times are independent exponential random variables of rate \\(\\lambda\\), what is the renewal counting process?",
      "A renewal process with exponential interarrival times is a homogeneous Poisson process.",
      "A Poisson process of rate \\(\\lambda\\)",
      "A constant process invariant in time",
      "Brownian motion"
    ]
  },
  "pr-stationary.legacy-1": {
    "source": [
      "약정상 과정의 평균함수는 시간에 따라 어떻게 되는가?",
      "약정상성은 일정한 평균과 시차에만 의존하는 공분산을 요구한다.",
      "상수다",
      "반드시 증가한다",
      "반드시 0이다"
    ],
    "en": [
      "How does the mean function of a weakly stationary process vary with time?",
      "Weak stationarity requires a constant mean and covariance depending only on the lag.",
      "It is constant.",
      "It must increase.",
      "It must be zero."
    ]
  },
  "pr-stationary.legacy-2": {
    "source": [
      "약정상 과정에서 자기공분산 γ(0)은 무엇인가?",
      "시차 0에서는 같은 시점의 값끼리 공분산을 취한다.",
      "한 시점 값의 분산",
      "두 독립 시점 값의 곱",
      "평균의 두 배"
    ],
    "en": [
      "What is the autocovariance \\(\\gamma(0)\\) of a weakly stationary process?",
      "At lag zero, the covariance is taken between the value at a time and itself.",
      "The variance at a single time",
      "The product of values at two independent times",
      "Twice the mean"
    ]
  },
  "pr-stationary.legacy-3": {
    "source": [
      "Xₜ=Z가 모든 t에서 같고 Var(Z)=2이다. 자기공분산 γ(h)는?",
      "어느 두 시점의 변수도 같은 Z이므로 공분산이 2다.",
      "모든 h에서 2",
      "h≠0이면 0",
      "항상 h²"
    ],
    "en": [
      "Suppose \\(X_t=Z\\) for all \\(t\\) and \\(\\operatorname{Var}(Z)=2\\). What is the autocovariance \\(\\gamma(h)\\)?",
      "The variables at any two times are the same \\(Z\\), so their covariance is 2.",
      "2 for every \\(h\\)",
      "0 if \\(h\\ne0\\)",
      "Always \\(h^2\\)"
    ]
  },
  "pr-stationary.legacy-4": {
    "source": [
      "분산 1인 평균 0의 독립 동일분포 과정에서 시차 1의 자기상관은?",
      "서로 다른 시점은 독립이어서 공분산이 0이다.",
      "0",
      "1",
      "−1"
    ],
    "en": [
      "What is the lag-one autocorrelation of an i.i.d. process with mean 0 and variance 1?",
      "Distinct times are independent, so the covariance is zero.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ]
  },
  "pr-stationary.legacy-5": {
    "source": [
      "엄격정상 과정에 대해 항상 성립하는 것은?",
      "정상성은 표본경로 자체가 아니라 분포의 시간 이동 불변성이다.",
      "모든 유한차원 분포가 공통 시간 이동에 불변이다",
      "모든 경로가 상수다",
      "모든 시점이 독립이다"
    ],
    "en": [
      "Which statement always holds for a strictly stationary process?",
      "Stationarity concerns time-shift invariance of distributions, not of sample paths themselves.",
      "All finite-dimensional distributions are invariant under a common time shift.",
      "All paths are constant.",
      "All time points are independent."
    ]
  },
  "pr-walk.legacy-1": {
    "source": [
      "0에서 시작해 매번 ±1만큼 걷는다. 정확히 세 걸음 후 0일 확률은?",
      "홀수 번 걸으면 위치가 홀수다.",
      "0",
      "1/8",
      "3/8"
    ],
    "en": [
      "A walk starts at zero and moves by \\(\\pm1\\) at each step. What is the probability of being at zero after exactly three steps?",
      "After an odd number of steps, the position is odd.",
      "0",
      "\\(1/8\\)",
      "\\(3/8\\)"
    ]
  },
  "pr-walk.legacy-2": {
    "source": [
      "공정한 독립 ±1 걸음 두 번 후 출발점에 있을 확률은?",
      "+,−와 −,+ 두 경로가 각각 확률 1/4이다.",
      "1/2",
      "1/4",
      "3/4"
    ],
    "en": [
      "What is the probability of being back at the starting point after two independent, fair \\(\\pm1\\) steps?",
      "The two paths \\((+,-)\\) and \\((-,+)\\) each have probability \\(1/4\\).",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-walk.legacy-3": {
    "source": [
      "오른쪽 확률 0.6, 왼쪽 확률 0.4인 독립 보행의 10걸음 후 평균 변위는?",
      "한 걸음 평균 0.6−0.4=0.2에 걸음 수를 곱한다.",
      "2",
      "6",
      "4"
    ],
    "en": [
      "An independent-step random walk moves right with probability \\(0.6\\) and left with probability \\(0.4\\). What is the mean displacement after ten steps?",
      "Multiply the mean displacement per step, \\(0.6-0.4=0.2\\), by the number of steps.",
      "2",
      "6",
      "4"
    ]
  },
  "pr-walk.legacy-4": {
    "source": [
      "공정 독립 ±1 보행이 0에서 출발했다. 25걸음 후 위치의 분산은?",
      "각 걸음의 분산이 1이므로 독립 합의 분산은 25다.",
      "25",
      "5",
      "625"
    ],
    "en": [
      "A fair random walk with independent \\(\\pm1\\) steps starts at zero. What is the variance of its position after 25 steps?",
      "Each step has variance one, so the independent sum has variance 25.",
      "25",
      "5",
      "625"
    ]
  },
  "pr-walk.legacy-5": {
    "source": [
      "경계 0과 10에 닿으면 멈추는 공정 보행이 3에서 출발한다. 먼저 10에 닿을 확률은?",
      "도달확률은 내부에서 양옆의 평균이며 경계값 0,1을 잇는 선형함수 i/10이다.",
      "0.3",
      "0.7",
      "0.5"
    ],
    "en": [
      "A fair random walk starts at three and stops upon hitting either zero or ten. What is the probability that it hits ten first?",
      "At an interior point, the hitting probability equals the average of its two neighboring values. The linear function \\(i/10\\) connects the boundary values zero and one.",
      "0.3",
      "0.7",
      "0.5"
    ]
  }
});
