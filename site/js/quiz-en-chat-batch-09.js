// Authored English translations: Math Atlas batch 09 (partial).
'use strict';
MA.quizEnglish.register({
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
  "fill.eilenberg-maclane.q01": {
    "source": [
      "Eilenberg–Mac Lane space K(G,n)의 homotopy group 조건은?",
      "n≥1이며 n≥2에서는 G abelian이다.",
      "π_n≅G, 다른 positive-degree π_i=0이며 path-connected",
      "모든 π_i≅G",
      "모든 homotopy groups가 0"
    ],
    "en": [
      "What homotopy group conditions define an Eilenberg–Mac Lane space \\(K(G,n)\\)?",
      "We have \\(n\\ge1\\), and \\(G\\) is abelian when \\(n\\ge2\\).",
      "It is path-connected, with \\(\\pi_n\\cong G\\) and \\(\\pi_i=0\\) for all other positive degrees.",
      "\\(\\pi_i\\cong G\\) for all \\(i\\).",
      "All homotopy groups are trivial."
    ]
  },
  "fill.eilenberg-maclane.q02": {
    "source": [
      "obstruction theory에서 extension problem의 기본 질문은?",
      "cell-by-cell extension의 obstruction을 연구한다.",
      "subspace에서 주어진 map을 전체 space로 연장할 수 있는가",
      "모든 map을 injective하게 만들 수 있는가",
      "모든 space가 contractible인가"
    ],
    "en": [
      "What is the basic question in an extension problem in obstruction theory?",
      "Obstruction theory studies obstructions to extending a map cell by cell.",
      "Can a given map on a subspace be extended to the entire space?",
      "Can every map be made injective?",
      "Is every space contractible?"
    ]
  },
  "fill.eilenberg-maclane.q03": {
    "source": [
      "n≥2에서 K(G,n)의 G가 abelian이어야 하는 이유는?",
      "π_n은 n≥2에서 commutative이다.",
      "higher homotopy groups가 abelian",
      "모든 groups가 abelian",
      "π₁도 항상 abelian"
    ],
    "en": [
      "Why must \\(G\\) be abelian in \\(K(G,n)\\) when \\(n\\ge2\\)?",
      "The group \\(\\pi_n\\) is commutative for \\(n\\ge2\\).",
      "Higher homotopy groups are abelian.",
      "All groups are abelian.",
      "\\(\\pi_1\\) is always abelian as well."
    ]
  },
  "fill.eilenberg-maclane.q04": {
    "source": [
      "abelian group A와 n≥1에 대해 CW complexes 위 K(A,n)이 represent하는 ordinary cohomology functor는?",
      "unbased homotopy classes into K(A,n)이 ordinary cohomology를 나타낸다.",
      "H^n(−;A)",
      "H_n(−;A) 항상",
      "π_n(−) 항상"
    ],
    "en": [
      "For an abelian group \\(A\\) and \\(n\\ge1\\), which ordinary cohomology functor on CW complexes is represented by \\(K(A,n)\\)?",
      "Unbased homotopy classes of maps into \\(K(A,n)\\) represent ordinary cohomology.",
      "\\(H^n(-;A)\\)",
      "Always \\(H_n(-;A)\\)",
      "Always \\(\\pi_n(-)\\)"
    ]
  },
  "fill.eilenberg-maclane.q05": {
    "source": [
      "S¹은 어떤 Eilenberg–Mac Lane space의 모델인가?",
      "universal cover R이 contractible이다.",
      "K(Z,1)",
      "K(Z,2)",
      "K(Z/2,1)"
    ],
    "en": [
      "Which Eilenberg–Mac Lane space is modeled by \\(S^1\\)?",
      "Its universal cover \\(\\mathbb R\\) is contractible.",
      "\\(K(\\mathbb Z,1)\\)",
      "\\(K(\\mathbb Z,2)\\)",
      "\\(K(\\mathbb Z/2,1)\\)"
    ]
  },
  "fill.eilenberg-maclane.q06": {
    "source": [
      "K(Z,2)의 표준 CW model은?",
      "Hopf fibration S¹→S^∞→CP^∞의 long exact sequence를 이용한다.",
      "CP^∞",
      "S²",
      "RP^∞"
    ],
    "en": [
      "What is the standard CW model of \\(K(\\mathbb Z,2)\\)?",
      "Use the long exact sequence of the Hopf fibration \\(S^1\\to S^\\infty\\to\\mathbb{CP}^\\infty\\).",
      "\\(\\mathbb{CP}^\\infty\\)",
      "\\(S^2\\)",
      "\\(\\mathbb{RP}^\\infty\\)"
    ]
  },
  "depth.energy.q01": {
    "source": [
      "smooth curve γ:[a,b]→M의 energy E(γ)의 표준 정규화는?",
      "속력의 제곱을 적분한다.",
      "½∫_a^b |γ'|²dt",
      "∫_a^b |γ'|dt",
      "∫_a^b γ'dt"
    ],
    "en": [
      "What is the standard normalization of the energy \\(E(\\gamma)\\) of a smooth curve \\(\\gamma:[a,b]\\to M\\)?",
      "Integrate the squared speed.",
      "\\(\\frac12\\int_a^b|\\gamma'|^2\\,dt\\)",
      "\\(\\int_a^b|\\gamma'|\\,dt\\)",
      "\\(\\int_a^b\\gamma'\\,dt\\)"
    ]
  },
  "depth.energy.q02": {
    "source": [
      "fixed-endpoint variation의 variational field V가 만족하는 endpoint 조건은?",
      "끝점을 움직이지 않는다.",
      "V(a)=V(b)=0",
      "V(a)=V(b)≠0 반드시",
      "V'=0 항상"
    ],
    "en": [
      "What endpoint conditions does the variational field \\(V\\) of a fixed-endpoint variation satisfy?",
      "The endpoints do not move.",
      "\\(V(a)=V(b)=0\\)",
      "Necessarily \\(V(a)=V(b)\\ne0\\)",
      "Always \\(V'=0\\)"
    ]
  },
  "depth.energy.q03": {
    "source": [
      "unit-speed geodesic γ의 index form on endpoint-zero fields V,W는? (R(X,Y)=[∇_X,∇_Y]−∇_[X,Y] convention)",
      "energy의 second variation이다.",
      "∫(⟨D_tV,D_tW⟩−⟨R(V,γ')γ',W⟩)dt",
      "∫⟨V,W⟩dt만",
      "∫⟨D_tV,W⟩dt"
    ],
    "en": [
      "What is the index form of a unit-speed geodesic \\(\\gamma\\) on fields \\(V,W\\) vanishing at the endpoints? (Use the convention \\(R(X,Y)=[\\nabla_X,\\nabla_Y]-\\nabla_{[X,Y]}\\).)",
      "It is the second variation of energy.",
      "\\(\\int(\\langle D_tV,D_tW\\rangle-\\langle R(V,\\gamma')\\gamma',W\\rangle)\\,dt\\)",
      "Only \\(\\int\\langle V,W\\rangle\\,dt\\)",
      "\\(\\int\\langle D_tV,W\\rangle\\,dt\\)"
    ]
  },
  "depth.energy.q04": {
    "source": [
      "curve variation의 variation vector field는?",
      "variation parameter 방향으로 미분한다.",
      "∂_sγ_s(t)|_{s=0}",
      "∂_tγ_0(t)만",
      "항상 zero"
    ],
    "en": [
      "What is the variational vector field of a curve variation?",
      "Differentiate with respect to the variation parameter.",
      "\\(\\left.\\partial_s\\gamma_s(t)\\right|_{s=0}\\)",
      "Only \\(\\partial_t\\gamma_0(t)\\)",
      "Always zero"
    ]
  },
  "depth.energy.q05": {
    "source": [
      "fixed endpoints에서 energy의 critical curves는?",
      "first variation 공식에서 acceleration이 0이다.",
      "affinely parametrized geodesics",
      "모든 smooth curves",
      "항상 constant curves"
    ],
    "en": [
      "Which curves are critical points of energy with fixed endpoints?",
      "The first variation formula gives zero acceleration.",
      "Affinely parametrized geodesics",
      "All smooth curves",
      "Always constant curves"
    ]
  },
  "depth.energy.q06": {
    "source": [
      "Cauchy–Schwarz로 길이 L과 energy E, 구간 길이 T의 관계는?",
      "속력의 적분에 Cauchy–Schwarz를 적용한다.",
      "L²≤2TE",
      "L²≥2TE 항상",
      "L=E 항상"
    ],
    "en": [
      "What relation between length \\(L\\), energy \\(E\\), and interval length \\(T\\) follows from Cauchy–Schwarz?",
      "Apply Cauchy–Schwarz to the integral of speed.",
      "\\(L^2\\le2TE\\)",
      "Always \\(L^2\\ge2TE\\)",
      "Always \\(L=E\\)"
    ]
  },
  "depth.energy.q07": {
    "source": [
      "길이 6인 곡선을 시간 3 동안 constant speed로 이동할 때 energy는?",
      "½·3·2²이다."
    ],
    "en": [
      "What is the energy of a curve of length 6 traversed at constant speed over a time interval of length 3?",
      "It is \\(\\frac12\\cdot3\\cdot2^2\\)."
    ]
  },
  "depth.energy.q08": {
    "source": [
      "Euclidean curve γ(t)=(t,2t), 0≤t≤2의 energy는?",
      "½∫₀²5dt=5이다."
    ],
    "en": [
      "What is the energy of the Euclidean curve \\(\\gamma(t)=(t,2t)\\), \\(0\\le t\\le2\\)?",
      "\\(\\frac12\\int_0^2 5\\,dt=5\\)."
    ]
  },
  "depth.energy.q09": {
    "source": [
      "고정된 endpoints와 시간 T에서 Euclidean straight constant-speed path가 energy를 최소화하는 이유는?",
      "두 부등식의 하한을 달성한다.",
      "L≥endpoint distance와 L²≤2TE의 등호를 동시에 달성",
      "모든 curve의 energy가 동일",
      "acceleration이 반드시 nonzero"
    ],
    "en": [
      "Why does a straight, constant-speed Euclidean path minimize energy for fixed endpoints and duration \\(T\\)?",
      "It attains the lower bound from the two inequalities.",
      "Equality holds simultaneously in \\(L\\ge\\text{endpoint distance}\\) and \\(L^2\\le2TE\\).",
      "All curves have the same energy.",
      "The acceleration must be nonzero."
    ]
  },
  "depth.energy.q10": {
    "source": [
      "Euclidean geodesic의 index form I(V,V)는 endpoint-zero field V에 대해?",
      "flat curvature term이 사라진다.",
      "∫|V'|²dt",
      "−∫|V|²dt",
      "항상 0"
    ],
    "en": [
      "What is the index form \\(I(V,V)\\) of a Euclidean geodesic for a field \\(V\\) vanishing at the endpoints?",
      "The curvature term vanishes in flat space.",
      "\\(\\int|V'|^2\\,dt\\)",
      "\\(-\\int|V|^2\\,dt\\)",
      "Always zero"
    ]
  },
  "depth.killing.q01": {
    "source": [
      "Killing vector field X의 정의적 조건은?",
      "local flow가 isometry이다.",
      "L_Xg=0",
      "div X=0만",
      "∇X=0 반드시"
    ],
    "en": [
      "What is the defining condition for a Killing vector field \\(X\\)?",
      "Its local flow consists of isometries.",
      "\\(\\mathcal L_Xg=0\\)",
      "Merely \\(\\operatorname{div}X=0\\)",
      "Necessarily \\(\\nabla X=0\\)"
    ]
  },
  "depth.killing.q02": {
    "source": [
      "Killing equation을 Levi-Civita connection으로 쓰면?",
      "Lie derivative of metric의 대칭 부분이다.",
      "g(∇_YX,Z)+g(Y,∇_ZX)=0",
      "∇_YX=Y 항상",
      "g(X,Y)=0 항상"
    ],
    "en": [
      "How is the Killing equation expressed using the Levi-Civita connection?",
      "It is the symmetric part of the Lie derivative of the metric.",
      "\\(g(\\nabla_YX,Z)+g(Y,\\nabla_ZX)=0\\)",
      "Always \\(\\nabla_YX=Y\\)",
      "Always \\(g(X,Y)=0\\)"
    ]
  },
  "depth.killing.q03": {
    "source": [
      "isometry group의 infinitesimal generators는?",
      "one-parameter isometries의 미분이다.",
      "Killing vector fields",
      "모든 vector fields",
      "모든 exact 1-forms"
    ],
    "en": [
      "What are the infinitesimal generators of the isometry group?",
      "They are derivatives of one-parameter families of isometries.",
      "Killing vector fields",
      "All vector fields",
      "All exact 1-forms"
    ]
  },
  "depth.killing.q04": {
    "source": [
      "parallel vector field의 connection 조건은?",
      "모든 방향의 covariant derivative가 0이다.",
      "∇_YX=0 for every Y",
      "L_Xg≠0",
      "X=0 반드시"
    ],
    "en": [
      "What connection condition characterizes a parallel vector field?",
      "Its covariant derivative vanishes in every direction.",
      "\\(\\nabla_YX=0\\) for every \\(Y\\).",
      "\\(\\mathcal L_Xg\\ne0\\)",
      "Necessarily \\(X=0\\)"
    ]
  },
  "depth.killing.q05": {
    "source": [
      "parallel field는 Killing인가?",
      "Killing equation의 두 항이 0이다.",
      "그렇다",
      "아니다",
      "curvature가 양수일 때만"
    ],
    "en": [
      "Is a parallel vector field Killing?",
      "Both terms of the Killing equation vanish.",
      "Yes",
      "No",
      "Only when the curvature is positive."
    ]
  },
  "depth.killing.q06": {
    "source": [
      "Killing field의 divergence는?",
      "Killing equation을 trace한다.",
      "0",
      "항상 1",
      "항상 |X|²"
    ],
    "en": [
      "What is the divergence of a Killing field?",
      "Take the trace of the Killing equation.",
      "0",
      "Always 1",
      "Always \\(|X|^2\\)"
    ]
  },
  "depth.killing.q07": {
    "source": [
      "R²의 X=−y∂x+x∂y는 어떤 flow를 생성하는가?",
      "회전 ODE의 generator이다.",
      "rotations",
      "translations only",
      "dilations"
    ],
    "en": [
      "What flow is generated by \\(X=-y\\partial_x+x\\partial_y\\) on \\(\\mathbb R^2\\)?",
      "It is the generator of the rotation ODE.",
      "Rotations",
      "Translations only",
      "Dilations"
    ]
  },
  "depth.killing.q08": {
    "source": [
      "R²에서 X=x∂x+y∂y는 Killing인가?",
      "flow가 거리 배율을 바꾼다.",
      "아니다",
      "그렇다",
      "원점에서만 정의되는 Killing field"
    ],
    "en": [
      "Is \\(X=x\\partial_x+y\\partial_y\\) on \\(\\mathbb R^2\\) a Killing field?",
      "Its flow changes distances by a scale factor.",
      "No",
      "Yes",
      "A Killing field defined only at the origin"
    ]
  },
  "depth.killing.q09": {
    "source": [
      "Killing field X와 geodesic γ에 대해 g(X,γ')는?",
      "미분하면 g(∇_{γ'}X,γ')=0이다.",
      "γ를 따라 일정",
      "항상 0",
      "항상 strictly increasing"
    ],
    "en": [
      "For a Killing field \\(X\\) and a geodesic \\(\\gamma\\), what is true of \\(g(X,\\gamma')\\)?",
      "Differentiating gives \\(g(\\nabla_{\\gamma'}X,\\gamma')=0\\).",
      "It is constant along \\(\\gamma\\).",
      "It is always zero.",
      "It is always strictly increasing."
    ]
  },
  "depth.killing.q10": {
    "source": [
      "Euclidean R³의 translation Killing field 공간 차원은?",
      "constant vectors에 해당한다."
    ],
    "en": [
      "What is the dimension of the space of translational Killing fields on Euclidean \\(\\mathbb R^3\\)?",
      "They correspond to constant vectors."
    ]
  }
});
