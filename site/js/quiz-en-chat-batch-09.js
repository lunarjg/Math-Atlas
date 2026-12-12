// Authored English translations: Math Atlas batch 09 (300 questions).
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
  },
  "depth.ricci.q01": {
    "source": [
      "Ricci tensor의 lower bound Ric≥(n−1)kg 의미는?",
      "quadratic form inequality이다.",
      "모든 tangent vector v에 대해 Ric(v,v)≥(n−1)k g(v,v)",
      "모든 sectional curvature가 k 이상이라는 정의 자체",
      "scalar curvature가 k 이상만"
    ],
    "en": [
      "What does the lower bound \\(\\operatorname{Ric}\\ge(n-1)kg\\) on the Ricci tensor mean?",
      "It is an inequality of quadratic forms.",
      "\\(\\operatorname{Ric}(v,v)\\ge(n-1)kg(v,v)\\) for every tangent vector \\(v\\).",
      "By definition, all sectional curvatures are at least \\(k\\).",
      "Only the scalar curvature is at least \\(k\\)."
    ]
  },
  "depth.ricci.q02": {
    "source": [
      "Riemannian volume measure의 좌표 density는?",
      "metric volume density이다.",
      "√det(g_ij)",
      "det(g_ij)",
      "tr(g_ij)"
    ],
    "en": [
      "What is the coordinate density of the Riemannian volume measure?",
      "It is the metric volume density.",
      "\\(\\sqrt{\\det(g_{ij})}\\)",
      "\\(\\det(g_{ij})\\)",
      "\\(\\operatorname{tr}(g_{ij})\\)"
    ]
  },
  "depth.ricci.q03": {
    "source": [
      "geodesic ball B(p,r)의 정의는?",
      "intrinsic distance로 정의한다.",
      "Riemannian distance d(p,x)<r인 점들",
      "좌표 norm이 r 미만인 점들 항상",
      "exp_p(r v)만"
    ],
    "en": [
      "How is the geodesic ball \\(B(p,r)\\) defined?",
      "It is defined using intrinsic distance.",
      "Points with Riemannian distance \\(d(p,x)<r\\).",
      "Always the points whose coordinate norm is less than \\(r\\).",
      "Only \\(\\exp_p(rv)\\)"
    ]
  },
  "depth.ricci.q04": {
    "source": [
      "diameter of metric space X의 정의는?",
      "거리의 supremum이다.",
      "sup_{x,y∈X}d(x,y)",
      "inf_{x,y}d(x,y)",
      "모든 ball의 volume"
    ],
    "en": [
      "What is the diameter of a metric space \\(X\\)?",
      "It is the supremum of distances.",
      "\\(\\sup_{x,y\\in X}d(x,y)\\)",
      "\\(\\inf_{x,y}d(x,y)\\)",
      "The volume of all balls"
    ]
  },
  "depth.ricci.q05": {
    "source": [
      "complete connected n-manifold에서 Ric≥(n−1)kg, k>0, n≥2이면 Bonnet–Myers의 diameter bound는?",
      "positive Ricci bound가 diameter를 제어한다.",
      "π/√k",
      "2πk",
      "무한"
    ],
    "en": [
      "For a complete connected Riemannian \\(n\\)-manifold with \\(\\operatorname{Ric}\\ge(n-1)kg\\), \\(k>0\\), \\(n\\ge2\\), what diameter bound does Bonnet–Myers give?",
      "A positive Ricci lower bound controls the diameter.",
      "\\(\\pi/\\sqrt{k}\\)",
      "\\(2\\pi k\\)",
      "Infinity"
    ]
  },
  "depth.ricci.q06": {
    "source": [
      "complete manifold에서 Ric≥0이면 Bishop–Gromov의 Vol B(p,r)/r^n은?",
      "Euclidean model과 volume ratio를 비교한다.",
      "nonincreasing",
      "strictly increasing 항상",
      "항상 0"
    ],
    "en": [
      "For a complete manifold with \\(\\operatorname{Ric}\\ge0\\), what does Bishop–Gromov say about \\(\\operatorname{Vol}B(p,r)/r^n\\)?",
      "Compare the volume ratio with the Euclidean model.",
      "Nonincreasing",
      "Always strictly increasing",
      "Always zero"
    ]
  },
  "depth.ricci.q07": {
    "source": [
      "완비 연결 4차원 Riemannian manifold에서 Ric≥12g이면 Bonnet–Myers diameter bound는?",
      "(n−1)k=12에서 k=4이다.",
      "π/2",
      "π/4",
      "2π"
    ],
    "en": [
      "What diameter bound does Bonnet–Myers give for a complete connected four-dimensional Riemannian manifold with \\(\\operatorname{Ric}\\ge12g\\)?",
      "From \\((n-1)k=12\\), we have \\(k=4\\).",
      "\\(\\pi/2\\)",
      "\\(\\pi/4\\)",
      "\\(2\\pi\\)"
    ]
  },
  "depth.ricci.q08": {
    "source": [
      "3차원 sectional curvature가 2인 공간에서 Ric의 계수는?",
      "Ric=(n−1)Kg이다."
    ],
    "en": [
      "In a three-dimensional space of constant sectional curvature 2, what is the coefficient of \\(g\\) in the Ricci tensor?",
      "\\(\\operatorname{Ric}=(n-1)Kg\\)."
    ]
  },
  "depth.ricci.q09": {
    "source": [
      "complete connected Riemannian manifold가 uniform positive Ricci lower bound를 가지면 fundamental group은?",
      "universal cover에도 Bonnet–Myers를 적용해 compactness를 얻는다.",
      "finite",
      "항상 trivial",
      "항상 infinite cyclic"
    ],
    "en": [
      "If a complete connected Riemannian manifold has a uniform positive Ricci lower bound, what is true of its fundamental group?",
      "Apply Bonnet–Myers to the universal cover as well to obtain compactness.",
      "Finite",
      "Always trivial",
      "Always infinite cyclic"
    ]
  },
  "depth.ricci.q10": {
    "source": [
      "Euclidean R³에서 Vol B(0,r)/r³는?",
      "ball volume 공식이다.",
      "4π/3",
      "4πr",
      "0"
    ],
    "en": [
      "What is \\(\\operatorname{Vol}B(0,r)/r^3\\) in Euclidean \\(\\mathbb R^3\\)?",
      "Use the volume formula for a ball.",
      "\\(4\\pi/3\\)",
      "\\(4\\pi r\\)",
      "0"
    ]
  },
  "depth.harmonic-map.q01": {
    "source": [
      "smooth map f:(M,g)→(N,h)의 Dirichlet energy density는?",
      "Hilbert–Schmidt norm을 사용한다.",
      "½|df|²",
      "|f|²",
      "det df 항상"
    ],
    "en": [
      "What is the Dirichlet energy density of a smooth map \\(f:(M,g)\\to(N,h)\\)?",
      "Use the Hilbert–Schmidt norm.",
      "\\(\\frac12|df|^2\\)",
      "\\(|f|^2\\)",
      "Always \\(\\det df\\)"
    ]
  },
  "depth.harmonic-map.q02": {
    "source": [
      "harmonic map의 variational 정의는?",
      "compactly supported variations에 대한 first variation이 0이다.",
      "Dirichlet energy의 critical map",
      "항상 energy가 0인 map",
      "모든 continuous map"
    ],
    "en": [
      "What is the variational definition of a harmonic map?",
      "The first variation vanishes for compactly supported variations.",
      "A critical point of the Dirichlet energy",
      "A map whose energy is always zero",
      "Any continuous map"
    ]
  },
  "depth.harmonic-map.q03": {
    "source": [
      "tension field τ(f)의 표준 표현은?",
      "second covariant derivative의 trace이다.",
      "trace_g ∇df",
      "det df",
      "df 자체"
    ],
    "en": [
      "What is the standard expression for the tension field \\(\\tau(f)\\)?",
      "It is the trace of the second covariant derivative.",
      "\\(\\operatorname{tr}_g\\nabla df\\)",
      "\\(\\det df\\)",
      "\\(df\\) itself"
    ]
  },
  "depth.harmonic-map.q04": {
    "source": [
      "weakly conformal map의 metric 조건은?",
      "각 점에서 각도를 보존하는 scale을 허용한다.",
      "f*h=λg, λ≥0",
      "항상 f*h=g",
      "df가 항상 zero"
    ],
    "en": [
      "What metric condition characterizes a weakly conformal map?",
      "A pointwise scale factor preserving angles is allowed.",
      "\\(f^*h=\\lambda g,\\ \\lambda\\ge0\\)",
      "Always \\(f^*h=g\\)",
      "\\(df\\) is always zero."
    ]
  },
  "depth.harmonic-map.q05": {
    "source": [
      "harmonic map equation의 smooth 형태는?",
      "Euler–Lagrange equation이다.",
      "τ(f)=0",
      "df=0 항상",
      "f가 injective"
    ],
    "en": [
      "What is the smooth harmonic map equation?",
      "It is the Euler–Lagrange equation.",
      "\\(\\tau(f)=0\\)",
      "Always \\(df=0\\)",
      "\\(f\\) is injective."
    ]
  },
  "depth.harmonic-map.q06": {
    "source": [
      "target이 Euclidean이면 harmonic map의 각 coordinate는?",
      "tension field가 componentwise Laplacian이다.",
      "harmonic function",
      "항상 constant",
      "항상 linear"
    ],
    "en": [
      "When the target is Euclidean, what is each coordinate of a harmonic map?",
      "The tension field is the componentwise Laplacian.",
      "A harmonic function",
      "Always constant",
      "Always linear"
    ]
  },
  "depth.harmonic-map.q07": {
    "source": [
      "f(x,y)=(x²−y²,2xy)는 Euclidean domains 사이 harmonic map인가?",
      "두 coordinate의 Laplacian이 0이다.",
      "그렇다",
      "아니다",
      "원점에서만"
    ],
    "en": [
      "Is \\(f(x,y)=(x^2-y^2,2xy)\\) a harmonic map between Euclidean domains?",
      "Both coordinate functions have zero Laplacian.",
      "Yes",
      "No",
      "Only at the origin"
    ]
  },
  "depth.harmonic-map.q08": {
    "source": [
      "f:R²→R², f(x,y)=(2x,3y)의 energy density는?",
      "½(4+9)이다."
    ],
    "en": [
      "What is the energy density of \\(f:\\mathbb R^2\\to\\mathbb R^2\\), \\(f(x,y)=(2x,3y)\\)?",
      "It is \\(\\frac12(4+9)\\)."
    ]
  },
  "depth.harmonic-map.q09": {
    "source": [
      "2차원 domain의 metric을 e^{2u}g로 바꾸면 Dirichlet energy는?",
      "|df|²는 e^{-2u}, volume은 e^{2u}배이다.",
      "불변",
      "e^{2u}배 항상",
      "항상 0"
    ],
    "en": [
      "How does the Dirichlet energy change when the metric on a two-dimensional domain is replaced by \\(e^{2u}g\\)?",
      "The squared norm \\(|df|^2\\) is scaled by \\(e^{-2u}\\), and the volume by \\(e^{2u}\\).",
      "It is unchanged.",
      "It is always multiplied by \\(e^{2u}\\).",
      "It is always zero."
    ]
  },
  "depth.harmonic-map.q10": {
    "source": [
      "constant map의 tension field는?",
      "df=0이다.",
      "0",
      "항상 nonzero",
      "target의 Ricci tensor"
    ],
    "en": [
      "What is the tension field of a constant map?",
      "We have \\(df=0\\).",
      "0",
      "Always nonzero",
      "The Ricci tensor of the target"
    ]
  },
  "depth.local-coeff.q01": {
    "source": [
      "path-connected locally simply connected space의 local system of abelian groups는 어떤 monodromy로 기술되는가?",
      "parallel transport along loops가 fiber automorphisms를 준다.",
      "π₁의 abelian-group automorphisms에 대한 representation",
      "모든 points의 임의 함수",
      "π₂의 scalar function"
    ],
    "en": [
      "What monodromy describes a local system of abelian groups on a path-connected, locally simply connected space?",
      "Parallel transport along loops gives automorphisms of the fiber.",
      "A representation of \\(\\pi_1\\) in the automorphism group of an abelian group",
      "An arbitrary function on all points",
      "A scalar function on \\(\\pi_2\\)"
    ]
  },
  "depth.local-coeff.q02": {
    "source": [
      "constant local system의 monodromy는?",
      "모든 loop가 identity를 유도한다.",
      "trivial",
      "faithful 항상",
      "surjective onto all automorphisms 항상"
    ],
    "en": [
      "What is the monodromy of a constant local system?",
      "Every loop induces the identity.",
      "Trivial",
      "Always faithful",
      "Always surjective onto all automorphisms"
    ]
  },
  "depth.local-coeff.q03": {
    "source": [
      "orientation local system의 fiber는 n-manifold의 p에서?",
      "local top homology를 사용한다.",
      "H_n(M,M∖{p};Z)",
      "H₀(M;R) 항상",
      "π₁(M,p)"
    ],
    "en": [
      "What is the fiber of the orientation local system at \\(p\\) in an \\(n\\)-manifold?",
      "Use local top-dimensional homology.",
      "\\(H_n(M,M\\setminus\\{p\\};\\mathbb Z)\\)",
      "Always \\(H_0(M;\\mathbb R)\\)",
      "\\(\\pi_1(M,p)\\)"
    ]
  },
  "depth.local-coeff.q04": {
    "source": [
      "group action M의 coinvariants M_G는?",
      "action에 의해 달라지는 차이를 quotient한다.",
      "M/⟨gm−m⟩",
      "{m:gm=m}",
      "M⊗M"
    ],
    "en": [
      "What are the coinvariants \\(M_G\\) of a group action on \\(M\\)?",
      "Quotient out the differences produced by the action.",
      "\\(M/\\langle gm-m\\rangle\\)",
      "\\(\\{m:gm=m\\}\\)",
      "\\(M\\otimes M\\)"
    ]
  },
  "depth.local-coeff.q05": {
    "source": [
      "connected CW complex의 local coefficient H₀는?",
      "edge boundaries가 transport 차이를 생성한다.",
      "monodromy coinvariants",
      "항상 invariants",
      "항상 Z"
    ],
    "en": [
      "What is \\(H_0\\) of a connected CW complex with local coefficients?",
      "Edge boundaries generate the differences arising from transport.",
      "Monodromy coinvariants",
      "Always the invariants",
      "Always \\(\\mathbb Z\\)"
    ]
  },
  "depth.local-coeff.q06": {
    "source": [
      "orientable connected manifold의 orientation local system은?",
      "consistent local orientations가 존재한다.",
      "trivializable",
      "반드시 nontrivial",
      "항상 rank zero"
    ],
    "en": [
      "What is true of the orientation local system of a connected orientable manifold?",
      "Consistent local orientations exist.",
      "It is trivializable.",
      "It is necessarily nontrivial.",
      "It always has rank zero."
    ]
  },
  "depth.local-coeff.q07": {
    "source": [
      "Z에 C₂가 sign action으로 작용할 때 coinvariants는?",
      "gm−m=−2m이다.",
      "Z/2",
      "Z",
      "0"
    ],
    "en": [
      "What are the coinvariants when \\(C_2\\) acts on \\(\\mathbb Z\\) by the sign action?",
      "We have \\(gm-m=-2m\\).",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "0"
    ]
  },
  "depth.local-coeff.q08": {
    "source": [
      "같은 sign action의 invariant subgroup은?",
      "m=−m이면 m=0이다.",
      "0",
      "Z/2",
      "Z"
    ],
    "en": [
      "What is the invariant subgroup for the same sign action?",
      "If \\(m=-m\\), then \\(m=0\\).",
      "0",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "depth.local-coeff.q09": {
    "source": [
      "S¹의 sign local system Z에서 cellular differential C₁→C₀의 곱셈 계수 절댓값은?",
      "monodromy−identity는 −2이고 orientation convention에 따라 부호가 바뀔 수 있다.",
      "2",
      "0",
      "1"
    ],
    "en": [
      "For the sign local system \\(\\mathbb Z\\) on \\(S^1\\), what is the absolute value of the multiplication coefficient in the cellular differential \\(C_1\\to C_0\\)?",
      "Monodromy minus the identity is \\(-2\\), and the sign may change with orientation conventions.",
      "2",
      "0",
      "1"
    ]
  },
  "depth.local-coeff.q10": {
    "source": [
      "S¹의 sign local system Z_sign에 대한 H₁(S¹;Z_sign)은?",
      "multiplication by 2의 kernel은 0이다.",
      "0",
      "Z",
      "Z/2"
    ],
    "en": [
      "What is \\(H_1(S^1;\\mathbb Z_{\\mathrm{sign}})\\) for the sign local system on \\(S^1\\)?",
      "The kernel of multiplication by 2 is zero.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)"
    ]
  },
  "depth.bordism.q01": {
    "source": [
      "closed smooth n-manifolds M,N의 unoriented bordism 조건은?",
      "두 manifold를 boundary로 실현한다.",
      "compact smooth (n+1)-manifold W with ∂W≅M⊔N",
      "M,N이 diffeomorphic 반드시",
      "M,N의 dimensions가 다름"
    ],
    "en": [
      "What is the condition for closed smooth \\(n\\)-manifolds \\(M,N\\) to be unoriented bordant?",
      "Realize the two manifolds as a boundary.",
      "A compact smooth \\((n+1)\\)-manifold \\(W\\) with \\(\\partial W\\cong M\\sqcup N\\)",
      "\\(M,N\\) must be diffeomorphic.",
      "\\(M,N\\) have different dimensions."
    ]
  },
  "depth.bordism.q02": {
    "source": [
      "oriented bordism에서 ∂W의 convention은?",
      "outward-normal-first boundary orientation을 사용한다.",
      "M⊔(−N)",
      "M⊔N with same orientation always",
      "M×N"
    ],
    "en": [
      "What is the convention for \\(\\partial W\\) in oriented bordism?",
      "Use the outward-normal-first boundary orientation.",
      "\\(M\\sqcup(-N)\\)",
      "Always \\(M\\sqcup N\\) with the same orientations",
      "\\(M\\times N\\)"
    ]
  },
  "depth.bordism.q03": {
    "source": [
      "bordism group의 addition은?",
      "components를 나란히 합친다.",
      "disjoint union",
      "Cartesian product alone",
      "connected sum only"
    ],
    "en": [
      "What is addition in a bordism group?",
      "Take the union of the components side by side.",
      "Disjoint union",
      "Cartesian product alone",
      "Connected sum only"
    ]
  },
  "depth.bordism.q04": {
    "source": [
      "oriented bordism에서 additive inverse of [M]은?",
      "orientation reversal이다.",
      "[−M]",
      "[M×M]",
      "[∅] 항상"
    ],
    "en": [
      "What is the additive inverse of \\([M]\\) in oriented bordism?",
      "Reverse the orientation.",
      "\\([-M]\\)",
      "\\([M\\times M]\\)",
      "Always \\([\\varnothing]\\)"
    ]
  },
  "depth.bordism.q05": {
    "source": [
      "closed manifold M이 null-bordant라는 것은?",
      "bordism class가 0이다.",
      "어떤 compact manifold의 전체 boundary",
      "항상 contractible",
      "항상 sphere"
    ],
    "en": [
      "What does it mean for a closed manifold \\(M\\) to be null-bordant?",
      "Its bordism class is zero.",
      "It is the entire boundary of some compact manifold.",
      "It is always contractible.",
      "It is always a sphere."
    ]
  },
  "depth.bordism.q06": {
    "source": [
      "M×[0,1]의 oriented boundary는?",
      "cylinder는 M과 자신 사이 bordism이다.",
      "M⊔(−M)",
      "M⊔M with same orientation always",
      "M×S¹"
    ],
    "en": [
      "What is the oriented boundary of \\(M\\times[0,1]\\)?",
      "The cylinder is a bordism from \\(M\\) to itself.",
      "\\(M\\sqcup(-M)\\)",
      "Always \\(M\\sqcup M\\) with the same orientations",
      "\\(M\\times S^1\\)"
    ]
  },
  "depth.bordism.q07": {
    "source": [
      "S²의 oriented bordism class는?",
      "D³의 boundary이다.",
      "0",
      "nonzero generator always",
      "order 2"
    ],
    "en": [
      "What is the oriented bordism class of \\(S^2\\)?",
      "It is the boundary of \\(D^3\\).",
      "0",
      "Always a nonzero generator",
      "An element of order 2"
    ]
  },
  "depth.bordism.q08": {
    "source": [
      "unoriented 0-dimensional bordism에서 세 점의 class는?",
      "interval boundary가 두 점이다.",
      "한 점의 class",
      "0",
      "세 점의 서로 다른 독립 class"
    ],
    "en": [
      "What is the class of three points in zero-dimensional unoriented bordism?",
      "The boundary of an interval consists of two points.",
      "The class of a single point",
      "0",
      "Three distinct independent classes"
    ]
  },
  "depth.bordism.q09": {
    "source": [
      "CP²는 standard complex orientation으로 oriented null-bordant인가?",
      "CP²의 signature는 1이고 oriented boundary의 signature는 0이다.",
      "아니다",
      "그렇다",
      "orientation을 바꾸면 반드시 그렇다"
    ],
    "en": [
      "Is \\(\\mathbb{CP}^2\\), with its standard complex orientation, oriented null-bordant?",
      "The signature of \\(\\mathbb{CP}^2\\) is 1, whereas an oriented boundary has signature zero.",
      "No",
      "Yes",
      "Necessarily yes if its orientation is reversed."
    ]
  },
  "depth.bordism.q10": {
    "source": [
      "oriented 0-manifold의 positive points 5개, negative points 2개의 signed count는?",
      "5−2이다."
    ],
    "en": [
      "What is the signed count of an oriented zero-manifold with five positive points and two negative points?",
      "It is \\(5-2\\)."
    ]
  },
  "depth.steenrod.q01": {
    "source": [
      "mod 2 Steenrod square Sq^i의 degree는?",
      "degree i cohomology operation이다.",
      "H^n→H^{n+i}",
      "H^n→H^{n−i}",
      "H^n→H^i 항상"
    ],
    "en": [
      "What is the degree of the mod-2 Steenrod square \\(\\mathrm{Sq}^i\\)?",
      "It is a cohomology operation of degree \\(i\\).",
      "\\(H^n\\to H^{n+i}\\)",
      "\\(H^n\\to H^{n-i}\\)",
      "Always \\(H^n\\to H^i\\)"
    ]
  },
  "depth.steenrod.q02": {
    "source": [
      "cohomology operation의 naturality는?",
      "cohomology functors 사이 natural transformation이다.",
      "induced pullbacks와 commute",
      "항상 모든 classes를 0으로",
      "spaces의 pointwise maps 자체"
    ],
    "en": [
      "What does naturality of a cohomology operation mean?",
      "It is a natural transformation between cohomology functors.",
      "It commutes with induced pullbacks.",
      "It always sends all classes to zero.",
      "It is itself a pointwise map of spaces."
    ]
  },
  "depth.steenrod.q03": {
    "source": [
      "Steenrod algebra의 기본 생성 operations는 prime 2에서?",
      "Steenrod squares의 합성과 합으로 생성한다.",
      "Sq^i",
      "Chern classes만",
      "boundary maps만"
    ],
    "en": [
      "What are the basic generating operations of the Steenrod algebra at the prime 2?",
      "It is generated by sums and compositions of Steenrod squares.",
      "\\(\\mathrm{Sq}^i\\)",
      "Only Chern classes",
      "Only boundary maps"
    ]
  },
  "depth.steenrod.q04": {
    "source": [
      "Cartan formula의 Sq^k(a∪b)는?",
      "product에 대한 operation을 분해한다.",
      "Σ_{i+j=k}Sq^i(a)∪Sq^j(b)",
      "Sq^k(a)∪Sq^k(b) 항상",
      "Sq^k(a)+Sq^k(b)"
    ],
    "en": [
      "What is \\(\\mathrm{Sq}^k(a\\cup b)\\) according to the Cartan formula?",
      "The operation on a product is decomposed into terms.",
      "\\(\\sum_{i+j=k}\\mathrm{Sq}^i(a)\\cup\\mathrm{Sq}^j(b)\\)",
      "Always \\(\\mathrm{Sq}^k(a)\\cup\\mathrm{Sq}^k(b)\\)",
      "\\(\\mathrm{Sq}^k(a)+\\mathrm{Sq}^k(b)\\)"
    ]
  },
  "depth.steenrod.q05": {
    "source": [
      "degree n class a의 top square Sq^n(a)는?",
      "unstable top-square axiom이다.",
      "a∪a",
      "a",
      "0 항상"
    ],
    "en": [
      "For a class \\(a\\) of degree \\(n\\), what is its top square \\(\\mathrm{Sq}^n(a)\\)?",
      "This is the unstable top-square axiom.",
      "\\(a\\cup a\\)",
      "\\(a\\)",
      "Always zero"
    ]
  },
  "depth.steenrod.q06": {
    "source": [
      "degree n에서 i>n인 Sq^i(a)는?",
      "instability axiom이다.",
      "0",
      "a",
      "a² 항상"
    ],
    "en": [
      "For a class \\(a\\) of degree \\(n\\), what is \\(\\mathrm{Sq}^i(a)\\) when \\(i>n\\)?",
      "This is the instability axiom.",
      "0",
      "\\(a\\)",
      "Always \\(a^2\\)"
    ]
  },
  "depth.steenrod.q07": {
    "source": [
      "degree 3 class에 Sq²를 적용하면 결과 degree는?",
      "3+2이다."
    ],
    "en": [
      "What is the degree of the result of applying \\(\\mathrm{Sq}^2\\) to a class of degree 3?",
      "It is \\(3+2\\)."
    ]
  },
  "depth.steenrod.q08": {
    "source": [
      "Sq⁰는?",
      "Steenrod squares의 unit이다.",
      "identity operation",
      "zero operation",
      "degree 1 operation"
    ],
    "en": [
      "What is \\(\\mathrm{Sq}^0\\)?",
      "It is the unit of the Steenrod squares.",
      "The identity operation",
      "The zero operation",
      "An operation of degree 1"
    ]
  },
  "depth.steenrod.q09": {
    "source": [
      "RP^∞의 H*(;F₂)=F₂[x], deg x=1에서 Sq²(x²)는?",
      "degree 2 class의 top square이다.",
      "x⁴",
      "x²",
      "0"
    ],
    "en": [
      "In \\(H^*(\\mathbb{RP}^\\infty;\\mathbb F_2)=\\mathbb F_2[x]\\), where \\(\\deg x=1\\), what is \\(\\mathrm{Sq}^2(x^2)\\)?",
      "It is the top square of a degree-2 class.",
      "\\(x^4\\)",
      "\\(x^2\\)",
      "0"
    ]
  },
  "depth.steenrod.q10": {
    "source": [
      "degree 1 class x에 대해 Sq²(x)는?",
      "2>1이므로 instability이다.",
      "0",
      "x³",
      "x²"
    ],
    "en": [
      "For a class \\(x\\) of degree 1, what is \\(\\mathrm{Sq}^2(x)\\)?",
      "Since \\(2>1\\), instability applies.",
      "0",
      "\\(x^3\\)",
      "\\(x^2\\)"
    ]
  },
  "depth.bockstein.q01": {
    "source": [
      "short exact coefficient sequence가 유도하는 Bockstein homomorphism은?",
      "long exact sequence의 연결사상이다.",
      "connecting homomorphism in cohomology",
      "cup product 자체",
      "degree-preserving identity"
    ],
    "en": [
      "What is the Bockstein homomorphism induced by a short exact sequence of coefficients?",
      "It is the connecting homomorphism in the long exact sequence.",
      "A connecting homomorphism in cohomology",
      "The cup product itself",
      "The degree-preserving identity"
    ]
  },
  "depth.bockstein.q02": {
    "source": [
      "0→Z --×m→ Z→Z/m→0에서 integral Bockstein의 방향은?",
      "cohomological connecting map이다.",
      "H^n(X;Z/m)→H^{n+1}(X;Z)",
      "H^n(X;Z)→H^n(X;Z/m)",
      "H_n→H_{n+1} 항상"
    ],
    "en": [
      "For \\(0\\to\\mathbb Z\\xrightarrow{\\times m}\\mathbb Z\\to\\mathbb Z/m\\to0\\), what is the direction of the integral Bockstein?",
      "It is the cohomological connecting homomorphism.",
      "\\(H^n(X;\\mathbb Z/m)\\to H^{n+1}(X;\\mathbb Z)\\)",
      "\\(H^n(X;\\mathbb Z)\\to H^n(X;\\mathbb Z/m)\\)",
      "Always \\(H_n\\to H_{n+1}\\)"
    ]
  },
  "depth.bockstein.q03": {
    "source": [
      "cochain lift로 Bockstein을 계산할 때 integral cocycle representative는?",
      "reduction이 cocycle이므로 d(lift)가 m의 배수이다.",
      "d of lift를 m으로 나눈 것",
      "lift 자체 항상",
      "m times original cochain"
    ],
    "en": [
      "When computing the Bockstein by lifting a cochain, what is the integral cocycle representative?",
      "Since the reduction is a cocycle, the coboundary of the lift is divisible by \\(m\\).",
      "The coboundary of the lift divided by \\(m\\)",
      "Always the lift itself",
      "\\(m\\) times the original cochain"
    ]
  },
  "depth.bockstein.q04": {
    "source": [
      "mod m reduction map의 cohomology degree는?",
      "coefficient map은 degree를 보존한다.",
      "0",
      "1",
      "−1"
    ],
    "en": [
      "What is the cohomological degree of the reduction mod \\(m\\) map?",
      "A coefficient homomorphism preserves degree.",
      "0",
      "1",
      "\\(-1\\)"
    ]
  },
  "depth.bockstein.q05": {
    "source": [
      "위 integral Bockstein image의 원소는 어떤 조건을 만족하는가?",
      "long exactness에서 image는 ×m의 kernel이다.",
      "m배가 0",
      "항상 infinite order",
      "항상 0"
    ],
    "en": [
      "What condition does an element in the image of the above integral Bockstein satisfy?",
      "Exactness identifies the image with the kernel of multiplication by \\(m\\).",
      "It is annihilated by \\(m\\).",
      "It always has infinite order.",
      "It is always zero."
    ]
  },
  "depth.bockstein.q06": {
    "source": [
      "mod m cohomology class가 integral class에서 reduction되면 Bockstein은?",
      "exactness이다.",
      "0",
      "항상 nonzero",
      "m times class"
    ],
    "en": [
      "If a mod-\\(m\\) cohomology class is the reduction of an integral class, what is its Bockstein?",
      "This follows from exactness.",
      "0",
      "Always nonzero",
      "\\(m\\) times the class"
    ]
  },
  "depth.bockstein.q07": {
    "source": [
      "H^{n+1}(X;Z)가 torsion-free이면 integral mod m Bockstein은?",
      "m-torsion이 없다.",
      "zero map",
      "항상 injective",
      "항상 surjective"
    ],
    "en": [
      "If \\(H^{n+1}(X;\\mathbb Z)\\) is torsion-free, what is the integral mod-\\(m\\) Bockstein?",
      "There is no \\(m\\)-torsion.",
      "The zero map",
      "Always injective",
      "Always surjective"
    ]
  },
  "depth.bockstein.q08": {
    "source": [
      "0→Z --×2→Z→Z/2→0에서 β의 image에 있는 x에 대해 2x는?",
      "exactness이다.",
      "0",
      "x",
      "4x≠0"
    ],
    "en": [
      "For \\(0\\to\\mathbb Z\\xrightarrow{\\times2}\\mathbb Z\\to\\mathbb Z/2\\to0\\), if \\(x\\) belongs to the image of \\(\\beta\\), what is \\(2x\\)?",
      "This follows from exactness.",
      "0",
      "\\(x\\)",
      "\\(4x\\ne0\\)"
    ]
  },
  "depth.bockstein.q09": {
    "source": [
      "RP²의 H¹(;Z/2)=Z/2에서 H²(;Z)=Z/2로 가는 integral Bockstein은?",
      "H¹(;Z)=0이고 다음 ×2 map이 zero이다.",
      "isomorphism",
      "zero map",
      "image가 Z"
    ],
    "en": [
      "What is the integral Bockstein from \\(H^1(\\mathbb{RP}^2;\\mathbb Z/2)=\\mathbb Z/2\\) to \\(H^2(\\mathbb{RP}^2;\\mathbb Z)=\\mathbb Z/2\\)?",
      "We have \\(H^1(\\mathbb{RP}^2;\\mathbb Z)=0\\), and the next multiplication-by-2 map is zero.",
      "An isomorphism",
      "The zero map",
      "Its image is \\(\\mathbb Z\\)."
    ]
  },
  "depth.bockstein.q10": {
    "source": [
      "S¹의 degree 1 mod 3 class에 대한 integral Bockstein은?",
      "H²(S¹;Z)=0이다.",
      "0",
      "nonzero order 3",
      "infinite order"
    ],
    "en": [
      "What is the integral Bockstein of a degree-1 mod-3 class on \\(S^1\\)?",
      "We have \\(H^2(S^1;\\mathbb Z)=0\\).",
      "0",
      "A nonzero element of order 3",
      "An element of infinite order"
    ]
  },
  "depth.analytic-cont.q01": {
    "source": [
      "holomorphic function germ at p의 equivalence는?",
      "함수의 국소 정보를 동일시한다.",
      "p의 어떤 neighborhood에서 agreement",
      "p에서 같은 값만",
      "같은 derivative 하나만"
    ],
    "en": [
      "What equivalence relation defines a germ of a holomorphic function at \\(p\\)?",
      "It identifies functions with the same local data.",
      "Agreement on some neighborhood of \\(p\\)",
      "Only agreement at \\(p\\)",
      "Only agreement of one derivative"
    ]
  },
  "depth.analytic-cont.q02": {
    "source": [
      "analytic continuation of a holomorphic germ along a path의 기본 데이터는?",
      "국소 analytic functions를 이어간다.",
      "overlapping neighborhoods에서 서로 일치하는 holomorphic germs",
      "arbitrary continuous path values",
      "각 point에서 unrelated functions"
    ],
    "en": [
      "What is the basic data for analytic continuation of a holomorphic germ along a path?",
      "Continue local analytic functions along the path.",
      "Holomorphic germs agreeing on overlapping neighborhoods",
      "Arbitrary continuous values along the path",
      "Unrelated functions at each point"
    ]
  },
  "depth.analytic-cont.q03": {
    "source": [
      "monodromy phenomenon의 핵심은?",
      "closed loop를 따라 branch가 바뀔 수 있다.",
      "continuation이 path choice에 따라 다른 germ을 줄 수 있음",
      "모든 holomorphic map이 injective",
      "항상 single-valued continuation"
    ],
    "en": [
      "What is the central feature of the monodromy phenomenon?",
      "A branch may change along a closed loop.",
      "Continuation may give different germs depending on the chosen path.",
      "Every holomorphic map is injective.",
      "Continuation is always single-valued."
    ]
  },
  "depth.analytic-cont.q04": {
    "source": [
      "branch of logarithm on domain의 조건은?",
      "exponential의 local inverse이다.",
      "holomorphic L with exp L(z)=z",
      "L'(z)=0 항상",
      "L(z)=|z|"
    ],
    "en": [
      "What condition defines a branch of the logarithm on a domain?",
      "It is a local inverse of the exponential.",
      "A holomorphic function \\(L\\) with \\(\\exp L(z)=z\\)",
      "Always \\(L'(z)=0\\)",
      "\\(L(z)=|z|\\)"
    ]
  },
  "depth.analytic-cont.q05": {
    "source": [
      "connected common domain 위 두 holomorphic continuations가 nonempty open subset에서 같으면?",
      "identity theorem이다.",
      "connected common domain에서 같음",
      "항상 다름",
      "한 점에서만 같음"
    ],
    "en": [
      "If two holomorphic continuations on a connected common domain agree on a nonempty open subset, what follows?",
      "Apply the identity theorem.",
      "They agree throughout the connected common domain.",
      "They are always different.",
      "They agree at only one point."
    ]
  },
  "depth.analytic-cont.q06": {
    "source": [
      "simply connected domain에서 초기 germ이 모든 path를 따라 analytic continuation 가능한 경우 monodromy theorem의 결론은?",
      "path independence를 얻는다.",
      "single-valued holomorphic continuation",
      "항상 essential singularity",
      "항상 polynomial"
    ],
    "en": [
      "If an initial germ can be analytically continued along every path in a simply connected domain, what does the monodromy theorem conclude?",
      "Path independence follows.",
      "A single-valued holomorphic continuation",
      "Always an essential singularity",
      "Always a polynomial"
    ]
  },
  "depth.analytic-cont.q07": {
    "source": [
      "C∖{0}에서 log를 원점을 한 번 양의 방향으로 도는 loop를 따라 continuation하면 증가량은?",
      "∮dz/z=2πi이다.",
      "2πi",
      "πi",
      "0"
    ],
    "en": [
      "In \\(\\mathbb C\\setminus\\{0\\}\\), how much does the logarithm increase when continued along a loop winding once positively around the origin?",
      "We have \\(\\oint dz/z=2\\pi i\\).",
      "\\(2\\pi i\\)",
      "\\(\\pi i\\)",
      "0"
    ]
  },
  "depth.analytic-cont.q08": {
    "source": [
      "sqrt z의 germ을 원점 주위 한 바퀴 continuation하면?",
      "argument가 2π 증가하면 half argument가 π 증가한다.",
      "부호가 바뀐다",
      "항상 그대로",
      "항상 0"
    ],
    "en": [
      "What happens to a germ of \\(\\sqrt z\\) upon continuation once around the origin?",
      "An increase of \\(2\\pi\\) in the argument increases the half-argument by \\(\\pi\\).",
      "Its sign changes.",
      "It always remains unchanged.",
      "It is always zero."
    ]
  },
  "depth.analytic-cont.q09": {
    "source": [
      "C∖{0} 전체에 holomorphic logarithm이 존재할 수 없는 이유는?",
      "log가 있으면 derivative 1/z에 primitive가 생긴다.",
      "1/z의 unit-circle integral이 nonzero",
      "exp가 holomorphic이 아니어서",
      "C∖{0}이 disconnected라서"
    ],
    "en": [
      "Why can there be no holomorphic logarithm on all of \\(\\mathbb C\\setminus\\{0\\}\\)?",
      "A logarithm would give a primitive of its derivative \\(1/z\\).",
      "The integral of \\(1/z\\) around the unit circle is nonzero.",
      "The exponential is not holomorphic.",
      "\\(\\mathbb C\\setminus\\{0\\}\\) is disconnected."
    ]
  },
  "depth.analytic-cont.q10": {
    "source": [
      "sqrt z의 branch를 원점 주위 두 바퀴 continuation하면?",
      "부호 반전이 두 번 일어난다.",
      "원래 germ으로 돌아온다",
      "항상 부호 반대",
      "항상 pole"
    ],
    "en": [
      "What happens to a branch of \\(\\sqrt z\\) after continuation twice around the origin?",
      "The sign changes twice.",
      "It returns to the original germ.",
      "Its sign is always opposite.",
      "It always has a pole."
    ]
  },
  "depth.dolbeault.q01": {
    "source": [
      "complex differential form의 type (p,q)의 의미는?",
      "complexified exterior forms의 bidegree이다.",
      "dz 방향 p개와 dbar z 방향 q개",
      "real degree p−q",
      "모든 forms가 type (0,0)"
    ],
    "en": [
      "What does type \\((p,q)\\) mean for a complex differential form?",
      "It is the bidegree of a complexified exterior form.",
      "\\(p\\) factors in the \\(dz\\) directions and \\(q\\) in the \\(d\\bar z\\) directions",
      "Real degree \\(p-q\\)",
      "All forms have type \\((0,0)\\)."
    ]
  },
  "depth.dolbeault.q02": {
    "source": [
      "complex manifold의 ∂̄ operator의 bidegree는?",
      "antiholomorphic degree를 1 올린다.",
      "(0,1)",
      "(1,0)",
      "(1,1)"
    ],
    "en": [
      "What is the bidegree of the \\(\\bar\\partial\\) operator on a complex manifold?",
      "It raises the antiholomorphic degree by one.",
      "\\((0,1)\\)",
      "\\((1,0)\\)",
      "\\((1,1)\\)"
    ]
  },
  "depth.dolbeault.q03": {
    "source": [
      "Dolbeault cohomology H^{p,q}_{∂̄}의 정의는?",
      "∂̄ complex의 cohomology이다.",
      "ker ∂̄ on A^{p,q} modulo image from A^{p,q−1}",
      "모든 forms modulo all functions",
      "H_{p+q} 항상"
    ],
    "en": [
      "How is Dolbeault cohomology \\(H^{p,q}_{\\bar\\partial}\\) defined?",
      "It is the cohomology of the \\(\\bar\\partial\\)-complex.",
      "The kernel of \\(\\bar\\partial\\) on \\(A^{p,q}\\) modulo its image from \\(A^{p,q-1}\\)",
      "All forms modulo all functions",
      "Always \\(H_{p+q}\\)"
    ]
  },
  "depth.dolbeault.q04": {
    "source": [
      "smooth function f의 ∂̄f=0 조건은?",
      "Cauchy–Riemann conditions이다.",
      "holomorphicity",
      "real-valuedness",
      "constant만"
    ],
    "en": [
      "What does \\(\\bar\\partial f=0\\) mean for a smooth function \\(f\\)?",
      "These are the Cauchy–Riemann equations.",
      "Holomorphicity",
      "Being real-valued",
      "Being constant only"
    ]
  },
  "depth.dolbeault.q05": {
    "source": [
      "complex manifold에서 exterior derivative d의 decomposition은?",
      "type별 components이다.",
      "d=∂+∂̄",
      "d=∂−∂̄ 항상",
      "d=∂∂̄"
    ],
    "en": [
      "How does the exterior derivative \\(d\\) decompose on a complex manifold?",
      "It decomposes into components by type.",
      "\\(d=\\partial+\\bar\\partial\\)",
      "Always \\(d=\\partial-\\bar\\partial\\)",
      "\\(d=\\partial\\bar\\partial\\)"
    ]
  },
  "depth.dolbeault.q06": {
    "source": [
      "Dolbeault lemma의 local q>0 결론은?",
      "local exactness이다.",
      "∂̄-closed (p,q)-forms는 locally ∂̄-exact",
      "모든 forms가 globally exact",
      "모든 forms가 0"
    ],
    "en": [
      "What is the local conclusion of the Dolbeault lemma for \\(q>0\\)?",
      "It gives local exactness.",
      "\\(\\bar\\partial\\)-closed \\((p,q)\\)-forms are locally \\(\\bar\\partial\\)-exact.",
      "All forms are globally exact.",
      "All forms are zero."
    ]
  },
  "depth.dolbeault.q07": {
    "source": [
      "C에서 ∂̄(bar z²)는?",
      "antiholomorphic derivative를 취한다.",
      "2bar z dbar z",
      "2z dz",
      "0"
    ],
    "en": [
      "What is \\(\\bar\\partial(\\bar z^2)\\) on \\(\\mathbb C\\)?",
      "Take the antiholomorphic derivative.",
      "\\(2\\bar z\\,d\\bar z\\)",
      "\\(2z\\,dz\\)",
      "0"
    ]
  },
  "depth.dolbeault.q08": {
    "source": [
      "C에서 ∂̄(z³)는?",
      "z³는 holomorphic이다.",
      "0",
      "3z² dz",
      "3bar z² dbar z"
    ],
    "en": [
      "What is \\(\\bar\\partial(z^3)\\) on \\(\\mathbb C\\)?",
      "The function \\(z^3\\) is holomorphic.",
      "0",
      "\\(3z^2\\,dz\\)",
      "\\(3\\bar z^2\\,d\\bar z\\)"
    ]
  },
  "depth.dolbeault.q09": {
    "source": [
      "C에서 ∂̄u=dbar z의 smooth solution 하나는?",
      "∂̄bar z=dbar z이다.",
      "u=bar z",
      "u=z",
      "u=0"
    ],
    "en": [
      "What is one smooth solution to \\(\\bar\\partial u=d\\bar z\\) on \\(\\mathbb C\\)?",
      "We have \\(\\bar\\partial\\bar z=d\\bar z\\).",
      "\\(u=\\bar z\\)",
      "\\(u=z\\)",
      "\\(u=0\\)"
    ]
  },
  "depth.dolbeault.q10": {
    "source": [
      "complex dimension 1에서 (0,2)-forms는?",
      "antiholomorphic cotangent rank가 1이다.",
      "zero",
      "항상 nonzero",
      "(1,1)-forms와 동일"
    ],
    "en": [
      "What are \\((0,2)\\)-forms in complex dimension 1?",
      "The antiholomorphic cotangent bundle has rank 1.",
      "Zero",
      "Always nonzero",
      "The same as \\((1,1)\\)-forms"
    ]
  },
  "depth.serre-dual.q01": {
    "source": [
      "smooth projective curve X over a field의 canonical bundle ω_X는?",
      "smooth curve의 canonical sheaf는 relative differential 1-forms이다.",
      "relative cotangent line bundle",
      "tangent bundle 항상",
      "trivial bundle 항상"
    ],
    "en": [
      "What is the canonical bundle \\(\\omega_X\\) of a smooth projective curve \\(X\\) over a field?",
      "The canonical sheaf of a smooth curve is the sheaf of relative differential 1-forms.",
      "The relative cotangent line bundle",
      "Always the tangent bundle",
      "Always the trivial bundle"
    ]
  },
  "depth.serre-dual.q02": {
    "source": [
      "smooth projective curve X에서 line bundle L의 Serre duality partner in degree 1은?",
      "H¹(L)의 dual이 H⁰(ω_X⊗L⁻¹)이다.",
      "ω_X⊗L⁻¹",
      "L⊕ω_X",
      "L²"
    ],
    "en": [
      "What is the Serre duality partner of a line bundle \\(L\\) in degree 1 on a smooth projective curve \\(X\\)?",
      "The dual of \\(H^1(L)\\) is \\(H^0(\\omega_X\\otimes L^{-1})\\).",
      "\\(\\omega_X\\otimes L^{-1}\\)",
      "\\(L\\oplus\\omega_X\\)",
      "\\(L^2\\)"
    ]
  },
  "depth.serre-dual.q03": {
    "source": [
      "perfect pairing of finite-dimensional vector spaces의 뜻은?",
      "nondegenerate bilinear pairing이다.",
      "각 공간이 pairing을 통해 다른 공간의 dual과 isomorphic",
      "항상 pairing이 zero",
      "두 공간이 같은 basis를 반드시 공유"
    ],
    "en": [
      "What does a perfect pairing of finite-dimensional vector spaces mean?",
      "It is a nondegenerate bilinear pairing.",
      "The pairing identifies each space with the dual of the other.",
      "The pairing is always zero.",
      "The two spaces must share the same basis."
    ]
  },
  "depth.serre-dual.q04": {
    "source": [
      "compact connected Riemann surface의 genus g를 holomorphic 1-forms로 표현하면?",
      "holomorphic differentials의 dimension이다.",
      "dim_C H⁰(ω_X)=g",
      "dim H⁰(O_X)=g 항상",
      "dim H¹(ω_X)=g 항상"
    ],
    "en": [
      "How is the genus \\(g\\) of a compact connected Riemann surface expressed in terms of holomorphic 1-forms?",
      "It is the dimension of the space of holomorphic differentials.",
      "\\(\\dim_{\\mathbb C}H^0(\\omega_X)=g\\)",
      "Always \\(\\dim H^0(\\mathcal O_X)=g\\)",
      "Always \\(\\dim H^1(\\omega_X)=g\\)"
    ]
  },
  "depth.serre-dual.q05": {
    "source": [
      "compact connected Riemann surface에서 dim H¹(O_X)는?",
      "Serre duality와 holomorphic 1-forms dimension이다.",
      "g",
      "1 항상",
      "0 항상"
    ],
    "en": [
      "What is \\(\\dim H^1(\\mathcal O_X)\\) on a compact connected Riemann surface?",
      "Use Serre duality and the dimension of the space of holomorphic 1-forms.",
      "\\(g\\)",
      "Always 1",
      "Always 0"
    ]
  },
  "depth.serre-dual.q06": {
    "source": [
      "compact connected Riemann surface에서 dim H¹(ω_X)는?",
      "H⁰(O_X)=C의 dual이다."
    ],
    "en": [
      "What is \\(\\dim H^1(\\omega_X)\\) on a compact connected Riemann surface?",
      "This space is dual to \\(H^0(\\mathcal O_X)=\\mathbb C\\)."
    ]
  },
  "depth.serre-dual.q07": {
    "source": [
      "genus 3 surface에서 h¹(O_X)는?",
      "h⁰(ω_X)=3이다."
    ],
    "en": [
      "What is \\(h^1(\\mathcal O_X)\\) on a surface of genus 3?",
      "We have \\(h^0(\\omega_X)=3\\)."
    ]
  },
  "depth.serre-dual.q08": {
    "source": [
      "CP¹에서 h¹(O(−2))는?",
      "ω=O(−2), dual partner O이다."
    ],
    "en": [
      "What is \\(h^1(\\mathcal O(-2))\\) on \\(\\mathbb{CP}^1\\)?",
      "We have \\(\\omega=\\mathcal O(-2)\\), so its duality partner is \\(\\mathcal O\\)."
    ]
  },
  "depth.serre-dual.q09": {
    "source": [
      "genus 2 surface에서 deg L=7이면 H¹(L)은?",
      "deg(ω⊗L⁻¹)=2−7<0이다.",
      "0",
      "항상 dimension 2",
      "항상 dimension 7"
    ],
    "en": [
      "On a surface of genus 2, what is \\(H^1(L)\\) if \\(\\deg L=7\\)?",
      "We have \\(\\deg(\\omega\\otimes L^{-1})=2-7<0\\).",
      "0",
      "Always of dimension 2",
      "Always of dimension 7"
    ]
  },
  "depth.serre-dual.q10": {
    "source": [
      "CP¹에서 h¹(O(−4))는?",
      "dual partner O(2)의 h⁰가 3이다."
    ],
    "en": [
      "What is \\(h^1(\\mathcal O(-4))\\) on \\(\\mathbb{CP}^1\\)?",
      "Its duality partner \\(\\mathcal O(2)\\) has \\(h^0=3\\)."
    ]
  },
  "depth.abel.q01": {
    "source": [
      "compact Riemann surface의 Picard group은?",
      "line bundle tensor product가 군연산이다.",
      "holomorphic line bundles의 isomorphism classes under tensor product",
      "모든 functions under addition",
      "π₁ 자체"
    ],
    "en": [
      "What is the Picard group of a compact Riemann surface?",
      "The group operation is tensor product of line bundles.",
      "Isomorphism classes of holomorphic line bundles under tensor product",
      "All functions under addition",
      "\\(\\pi_1\\) itself"
    ]
  },
  "depth.abel.q02": {
    "source": [
      "Pic⁰(X)의 표준 정의는?",
      "degree map의 kernel이다.",
      "degree zero holomorphic line bundles의 subgroup",
      "모든 effective divisors",
      "모든 degree one bundles"
    ],
    "en": [
      "What is the standard definition of \\(\\operatorname{Pic}^0(X)\\)?",
      "It is the kernel of the degree map.",
      "The subgroup of holomorphic line bundles of degree zero",
      "All effective divisors",
      "All degree-one bundles"
    ]
  },
  "depth.abel.q03": {
    "source": [
      "Jacobian of genus g compact Riemann surface의 complex dimension은?",
      "holomorphic 1-forms의 dual을 period lattice로 quotient한다.",
      "g",
      "2g",
      "1 항상"
    ],
    "en": [
      "What is the complex dimension of the Jacobian of a compact Riemann surface of genus \\(g\\)?",
      "Take the quotient of the dual of the space of holomorphic 1-forms by the period lattice.",
      "\\(g\\)",
      "\\(2g\\)",
      "Always 1"
    ]
  },
  "depth.abel.q04": {
    "source": [
      "compact connected Riemann surface의 degree-zero divisor의 Abel–Jacobi image는 어떻게 얻는가?",
      "basepoint 선택 영향이 degree zero에서 상쇄된다.",
      "holomorphic differentials의 path integrals를 periods modulo 취함",
      "divisor coefficients의 sum만",
      "Gaussian curvature의 적분"
    ],
    "en": [
      "How is the Abel–Jacobi image of a degree-zero divisor on a compact connected Riemann surface obtained?",
      "The dependence on the basepoint cancels for a degree-zero divisor.",
      "Take path integrals of holomorphic differentials modulo periods.",
      "Take only the sum of the divisor coefficients.",
      "Integrate the Gaussian curvature."
    ]
  },
  "depth.abel.q05": {
    "source": [
      "Abel theorem에 따르면 degree zero divisor D가 principal일 조건은?",
      "Jacobian의 zero class에 대응한다.",
      "Abel–Jacobi image가 zero",
      "D가 effective",
      "D의 support가 한 점"
    ],
    "en": [
      "According to Abel's theorem, when is a degree-zero divisor \\(D\\) principal?",
      "It corresponds to the zero class in the Jacobian.",
      "Its Abel–Jacobi image is zero.",
      "\\(D\\) is effective.",
      "The support of \\(D\\) consists of one point."
    ]
  },
  "depth.abel.q06": {
    "source": [
      "principal divisor의 line bundle class는?",
      "meromorphic function이 divisor line bundle을 trivialize한다.",
      "trivial",
      "항상 nontrivial",
      "항상 degree 1"
    ],
    "en": [
      "What is the line bundle class of a principal divisor?",
      "The meromorphic function trivializes the divisor line bundle.",
      "Trivial",
      "Always nontrivial",
      "Always of degree 1"
    ]
  },
  "depth.abel.q07": {
    "source": [
      "genus 0 compact surface의 Jacobian dimension은?",
      "g=0이다."
    ],
    "en": [
      "What is the dimension of the Jacobian of a compact surface of genus zero?",
      "We have \\(g=0\\)."
    ]
  },
  "depth.abel.q08": {
    "source": [
      "genus 3 Jacobian의 real dimension은?",
      "complex dimension이 3이다."
    ],
    "en": [
      "What is the real dimension of a genus-3 Jacobian?",
      "Its complex dimension is 3."
    ]
  },
  "depth.abel.q09": {
    "source": [
      "genus 1 surface에서 distinct points p,q에 대해 p−q가 principal일 수 있는가?",
      "degree 1 meromorphic map to sphere는 genus 1과 sphere의 biholomorphism을 요구한다.",
      "아니다",
      "항상 그렇다",
      "p,q가 antipodal이면 항상 그렇다"
    ],
    "en": [
      "On a genus-1 surface, can \\(p-q\\) be principal for distinct points \\(p,q\\)?",
      "A degree-one meromorphic map to the sphere would require a biholomorphism between the genus-1 surface and the sphere.",
      "No",
      "Always yes",
      "Always yes if \\(p,q\\) are antipodal."
    ]
  },
  "depth.abel.q10": {
    "source": [
      "degree map에서 tensor product L⊗M의 degree는?",
      "first Chern class가 additive이다.",
      "deg L+deg M",
      "deg L·deg M",
      "항상 0"
    ],
    "en": [
      "What is the degree of the tensor product \\(L\\otimes M\\) under the degree map?",
      "The first Chern class is additive.",
      "\\(\\deg L+\\deg M\\)",
      "\\(\\deg L\\cdot\\deg M\\)",
      "Always zero"
    ]
  },
  "depth.runge.q01": {
    "source": [
      "compact K⊂C에서 polynomial convex hull은?",
      "polynomial tests로 hull을 정한다.",
      "모든 polynomials p에 대해 |p(z)|≤sup_K|p|인 점들",
      "K의 convex hull always",
      "K의 complement"
    ],
    "en": [
      "What is the polynomially convex hull of a compact set \\(K\\subset\\mathbb C\\)?",
      "The hull is determined by testing polynomials.",
      "Points \\(z\\) such that \\(|p(z)|\\le\\sup_K|p|\\) for every polynomial \\(p\\).",
      "Always the convex hull of \\(K\\).",
      "The complement of \\(K\\)."
    ]
  },
  "depth.runge.q02": {
    "source": [
      "locally uniform convergence on domain의 의미는?",
      "compact-open convergence이다.",
      "모든 compact subset 위 uniform convergence",
      "각 점에서만 convergence",
      "domain 전체 uniform convergence 반드시"
    ],
    "en": [
      "What does locally uniform convergence on a domain mean?",
      "It is compact-open convergence.",
      "Uniform convergence on every compact subset",
      "Only pointwise convergence",
      "Necessarily uniform convergence on the entire domain"
    ]
  },
  "depth.runge.q03": {
    "source": [
      "rational approximation에서 allowed poles의 역할은?",
      "Runge approximation의 조건이다.",
      "approximants의 singularities가 허용되는 위치",
      "target function의 zeros만",
      "항상 K 내부"
    ],
    "en": [
      "What role do the allowed poles play in rational approximation?",
      "They are a condition in Runge approximation.",
      "They specify where the approximants may have singularities.",
      "They are only the zeros of the target function.",
      "They always lie inside \\(K\\)."
    ]
  },
  "depth.runge.q04": {
    "source": [
      "holomorphic approximation on compact K가 묻는 것은?",
      "uniform approximation이다.",
      "K 위 sup norm 오차를 임의로 작게 하는 approximants 존재",
      "한 점에서의 exact equality만",
      "항상 derivative가 0"
    ],
    "en": [
      "What is the question addressed by holomorphic approximation on a compact set \\(K\\)?",
      "It concerns uniform approximation.",
      "Do approximants exist with arbitrarily small supremum norm error on \\(K\\)?",
      "Is there exact equality at just one point?",
      "Is the derivative always zero?"
    ]
  },
  "depth.runge.q05": {
    "source": [
      "C∖K가 connected인 compact K에 대해 K 근방 holomorphic f의 Runge approximants로 충분한 것은?",
      "complement의 bounded component가 없어 finite pole이 필요 없다.",
      "polynomials",
      "항상 constants만",
      "nonholomorphic functions only"
    ],
    "en": [
      "For a compact set \\(K\\) with connected complement \\(\\mathbb C\\setminus K\\), what suffices to approximate a function \\(f\\) holomorphic near \\(K\\) by Runge's theorem?",
      "There are no bounded components of the complement, so no finite poles are needed.",
      "Polynomials",
      "Always only constants",
      "Only nonholomorphic functions"
    ]
  },
  "depth.runge.q06": {
    "source": [
      "locally uniform limit of holomorphic functions는?",
      "Weierstrass convergence theorem이다.",
      "holomorphic",
      "항상 antiholomorphic",
      "항상 constant"
    ],
    "en": [
      "What is true of a locally uniform limit of holomorphic functions?",
      "This is the Weierstrass convergence theorem.",
      "It is holomorphic.",
      "It is always antiholomorphic.",
      "It is always constant."
    ]
  },
  "depth.runge.q07": {
    "source": [
      "K=closed unit disk에서 1/(2−z)를 polynomial로 근사할 수 있는가?",
      "geometric series가 K에서 uniformly convergent이다.",
      "그렇다",
      "아니다",
      "pole이 K 내부라 불가능"
    ],
    "en": [
      "Can \\(1/(2-z)\\) be approximated by polynomials on the closed unit disk \\(K\\)?",
      "Its geometric series converges uniformly on \\(K\\).",
      "Yes",
      "No",
      "It is impossible because the pole lies inside \\(K\\)."
    ]
  },
  "depth.runge.q08": {
    "source": [
      "K=unit circle의 polynomial hull은?",
      "maximum modulus principle이다.",
      "closed unit disk",
      "unit circle만",
      "C 전체"
    ],
    "en": [
      "What is the polynomial hull of the unit circle \\(K\\)?",
      "Apply the maximum modulus principle.",
      "The closed unit disk",
      "Only the unit circle",
      "All of \\(\\mathbb C\\)"
    ]
  },
  "depth.runge.q09": {
    "source": [
      "unit circle에서 1/z를 polynomial로 uniformly approximate할 수 있는가?",
      "모든 polynomial의 contour integral은 0이지만 ∮1/z=2πi이다.",
      "아니다",
      "그렇다",
      "degree가 충분하면 정확히 가능"
    ],
    "en": [
      "Can \\(1/z\\) be uniformly approximated by polynomials on the unit circle?",
      "Every polynomial has zero contour integral, but \\(\\oint(1/z)\\,dz=2\\pi i\\).",
      "No",
      "Yes",
      "Exact representation is possible if the degree is sufficiently large."
    ]
  },
  "depth.runge.q10": {
    "source": [
      "closed unit disk에서 Σ_{n=0}^N z^n/2^{n+1}의 limit는?",
      "geometric sum이다.",
      "1/(2−z)",
      "1/(1−z)",
      "e^z"
    ],
    "en": [
      "What is the limit of \\(\\sum_{n=0}^N z^n/2^{n+1}\\) on the closed unit disk?",
      "It is a geometric sum.",
      "\\(1/(2-z)\\)",
      "\\(1/(1-z)\\)",
      "\\(e^z\\)"
    ]
  },
  "depth.proper.q01": {
    "source": [
      "separated morphism of schemes X→S의 defining diagonal 조건은?",
      "Hausdorff-like diagonal condition이다.",
      "Δ:X→X×_S X가 closed immersion",
      "Δ가 항상 open immersion만",
      "X가 affine이어야만 함"
    ],
    "en": [
      "What diagonal condition defines a separated morphism of schemes \\(X\\to S\\)?",
      "It is a diagonal condition analogous to the Hausdorff condition.",
      "The diagonal \\(\\Delta:X\\to X\\times_S X\\) is a closed immersion.",
      "The diagonal is always merely an open immersion.",
      "\\(X\\) must be affine."
    ]
  },
  "depth.proper.q02": {
    "source": [
      "proper morphism의 표준 정의는?",
      "세 가지 조건을 결합한다.",
      "separated, finite type, universally closed",
      "모든 closed map",
      "smooth and affine만"
    ],
    "en": [
      "What is the standard definition of a proper morphism?",
      "It combines three conditions.",
      "Separated, of finite type, and universally closed",
      "Any closed map",
      "Only smooth and affine"
    ]
  },
  "depth.proper.q03": {
    "source": [
      "universally closed morphism의 의미는?",
      "base change 뒤에도 closedness를 요구한다.",
      "모든 base change가 topologically closed map",
      "원래 map이 closed인 것만",
      "모든 fibers가 singleton"
    ],
    "en": [
      "What does it mean for a morphism to be universally closed?",
      "Closedness is required even after base change.",
      "Every base change is a closed map on the underlying topological spaces.",
      "Only the original map needs to be closed.",
      "Every fiber is a singleton."
    ]
  },
  "depth.proper.q04": {
    "source": [
      "finite type morphism의 affine-local algebra 조건은?",
      "유한 개 algebra generators를 가진다.",
      "target ring 위 finitely generated algebra",
      "항상 finite-dimensional vector space",
      "항상 surjective ring map"
    ],
    "en": [
      "What is the affine-local algebraic condition for a morphism of finite type?",
      "There are finitely many algebra generators.",
      "A finitely generated algebra over the target ring",
      "Always a finite-dimensional vector space",
      "Always a surjective ring homomorphism"
    ]
  },
  "depth.proper.q05": {
    "source": [
      "projective morphisms는 proper인가?",
      "projective morphism theorem이다.",
      "그렇다",
      "아니다",
      "fiber dimension 0에서만"
    ],
    "en": [
      "Are projective morphisms proper?",
      "This follows from the theorem on projective morphisms.",
      "Yes",
      "No",
      "Only when the fiber dimension is zero"
    ]
  },
  "depth.proper.q06": {
    "source": [
      "proper morphism의 base change는?",
      "properness는 base-change stable이다.",
      "proper",
      "항상 nonproper",
      "항상 identity"
    ],
    "en": [
      "What is true of a base change of a proper morphism?",
      "Properness is stable under base change.",
      "It is proper.",
      "It is always nonproper.",
      "It is always the identity."
    ]
  },
  "depth.proper.q07": {
    "source": [
      "P¹_k→Spec k는 proper인가?",
      "projective morphism이다.",
      "그렇다",
      "아니다",
      "k가 finite field일 때만"
    ],
    "en": [
      "Is \\(\\mathbb P^1_k\\to\\operatorname{Spec}k\\) proper?",
      "It is a projective morphism.",
      "Yes",
      "No",
      "Only if \\(k\\) is a finite field"
    ]
  },
  "depth.proper.q08": {
    "source": [
      "A¹_k→Spec k는 proper인가?",
      "valuative criterion에서 t⁻¹을 DVR에 extend할 수 없다.",
      "아니다",
      "그렇다",
      "k가 algebraically closed이면 그렇다"
    ],
    "en": [
      "Is \\(\\mathbb A^1_k\\to\\operatorname{Spec}k\\) proper?",
      "In the valuative criterion, \\(t^{-1}\\) cannot be extended to the DVR.",
      "No",
      "Yes",
      "Yes if \\(k\\) is algebraically closed"
    ]
  },
  "depth.proper.q09": {
    "source": [
      "finite morphism은 proper인가?",
      "finite morphisms는 affine, finite type, separated, universally closed이다.",
      "그렇다",
      "아니다",
      "finite fibers만 있으면 항상 반대"
    ],
    "en": [
      "Is a finite morphism proper?",
      "Finite morphisms are affine, of finite type, separated, and universally closed.",
      "Yes",
      "No",
      "Having finite fibers always implies the opposite."
    ]
  },
  "depth.proper.q10": {
    "source": [
      "separated schemes over k의 product는 separated over k인가?",
      "diagonal closedness가 product와 base change에 안정적이다.",
      "그렇다",
      "아니다",
      "한 factor가 affine일 때만"
    ],
    "en": [
      "Is the product of separated schemes over \\(k\\) separated over \\(k\\)?",
      "Closedness of the diagonal is stable under products and base change.",
      "Yes",
      "No",
      "Only when one factor is affine"
    ]
  },
  "depth.coherent.q01": {
    "source": [
      "affine scheme Spec A에서 module M에 대응하는 quasi-coherent sheaf의 표준 표기는?",
      "localization sections M_f를 붙인다.",
      "M̃",
      "Spec M",
      "M* 항상"
    ],
    "en": [
      "What is the standard notation for the quasi-coherent sheaf associated to a module \\(M\\) on an affine scheme \\(\\operatorname{Spec}A\\)?",
      "Glue the localized sections \\(M_f\\).",
      "\\(\\widetilde M\\)",
      "\\(\\operatorname{Spec}M\\)",
      "Always \\(M^*\\)"
    ]
  },
  "depth.coherent.q02": {
    "source": [
      "quasi-coherent sheaf의 affine-local 정의는?",
      "modules의 localization으로 기술한다.",
      "각 affine open에서 module associated sheaf 형태",
      "항상 constant sheaf",
      "항상 locally free rank one"
    ],
    "en": [
      "What is the affine-local definition of a quasi-coherent sheaf?",
      "It is described by localizations of modules.",
      "On every affine open set, it is the sheaf associated to a module.",
      "It is always a constant sheaf.",
      "It is always locally free of rank one."
    ]
  },
  "depth.coherent.q03": {
    "source": [
      "Noetherian scheme 위 coherent sheaf의 표준 affine-local 조건은?",
      "Noetherian 조건에서 finite generation이 충분하다.",
      "finitely generated module에서 유도된 quasi-coherent sheaf",
      "모든 sheaf of sets",
      "항상 free module에서 유도"
    ],
    "en": [
      "What is the standard affine-local condition for a coherent sheaf on a Noetherian scheme?",
      "Under the Noetherian hypothesis, finite generation suffices.",
      "A quasi-coherent sheaf associated to a finitely generated module",
      "Any sheaf of sets",
      "Always associated to a free module"
    ]
  },
  "depth.coherent.q04": {
    "source": [
      "locally free sheaf of rank r의 local 형태는?",
      "structure sheaf module로 local free이다.",
      "O_X^r",
      "constant sheaf Z^r 항상",
      "O_X/(f) 항상"
    ],
    "en": [
      "What is the local form of a locally free sheaf of rank \\(r\\)?",
      "It is locally free as a module over the structure sheaf.",
      "\\(\\mathcal O_X^r\\)",
      "Always the constant sheaf \\(\\mathbb Z^r\\)",
      "Always \\(\\mathcal O_X/(f)\\)"
    ]
  },
  "depth.coherent.q05": {
    "source": [
      "affine scheme에서 quasi-coherent sheaves의 category는?",
      "global sections와 associated sheaf가 inverse equivalence이다.",
      "A-modules와 equivalent",
      "finite sets와 equivalent",
      "모든 modules가 simple인 category"
    ],
    "en": [
      "What is the category of quasi-coherent sheaves on an affine scheme equivalent to?",
      "Global sections and the associated sheaf functor are inverse equivalences.",
      "The category of \\(A\\)-modules",
      "The category of finite sets",
      "A category in which all modules are simple"
    ]
  },
  "depth.coherent.q06": {
    "source": [
      "Noetherian scheme의 coherent sheaves의 kernel과 cokernel은?",
      "coherent category가 abelian이다.",
      "coherent",
      "항상 zero",
      "항상 locally free"
    ],
    "en": [
      "What is true of kernels and cokernels of coherent sheaves on a Noetherian scheme?",
      "The category of coherent sheaves is abelian.",
      "They are coherent.",
      "They are always zero.",
      "They are always locally free."
    ]
  },
  "depth.coherent.q07": {
    "source": [
      "Spec k[x]에서 M=A/(x)의 associated sheaf support는?",
      "x가 invertible인 localization에서는 M이 0이다.",
      "V(x)",
      "D(x)",
      "모든 점"
    ],
    "en": [
      "What is the support of the sheaf associated to \\(M=A/(x)\\) on \\(\\operatorname{Spec}k[x]\\)?",
      "The module \\(M\\) vanishes upon localization where \\(x\\) is invertible.",
      "\\(V(x)\\)",
      "\\(D(x)\\)",
      "All points"
    ]
  },
  "depth.coherent.q08": {
    "source": [
      "rank 2와 rank 3 locally free sheaves의 direct sum rank는?",
      "local bases를 합친다."
    ],
    "en": [
      "What is the rank of the direct sum of locally free sheaves of ranks 2 and 3?",
      "Combine their local bases."
    ]
  },
  "depth.coherent.q09": {
    "source": [
      "A=k[x], M=A/(x), D(x)에서 M̃의 sections는?",
      "x가 M을 annihilate하면서 localization에서는 invertible이다.",
      "0",
      "k",
      "A"
    ],
    "en": [
      "For \\(A=k[x]\\) and \\(M=A/(x)\\), what are the sections of \\(\\widetilde M\\) on \\(D(x)\\)?",
      "The element \\(x\\) annihilates \\(M\\), but becomes invertible upon localization.",
      "0",
      "\\(k\\)",
      "\\(A\\)"
    ]
  },
  "depth.coherent.q10": {
    "source": [
      "affine scheme Spec A에서 Γ(Spec A,M̃)는?",
      "associated sheaf와 global sections의 equivalence이다.",
      "M",
      "A always",
      "zero always"
    ],
    "en": [
      "What is \\(\\Gamma(\\operatorname{Spec}A,\\widetilde M)\\) on an affine scheme \\(\\operatorname{Spec}A\\)?",
      "Use the equivalence between associated sheaves and global sections.",
      "\\(M\\)",
      "Always \\(A\\)",
      "Always zero"
    ]
  },
  "depth.regular.q01": {
    "source": [
      "Noetherian local ring (R,m,k)의 regularity 조건은?",
      "embedding dimension과 Krull dimension이 같다.",
      "dim_k m/m²=dim R",
      "m=0 반드시",
      "dim R=0 항상"
    ],
    "en": [
      "What is the regularity condition for a Noetherian local ring \\((R,\\mathfrak m,k)\\)?",
      "The embedding dimension equals the Krull dimension.",
      "\\(\\dim_k\\mathfrak m/\\mathfrak m^2=\\dim R\\)",
      "Necessarily \\(\\mathfrak m=0\\)",
      "Always \\(\\dim R=0\\)"
    ]
  },
  "depth.regular.q02": {
    "source": [
      "scheme X가 regular라는 뜻은?",
      "regularity는 local ring의 성질이다.",
      "모든 local ring O_{X,x}가 regular",
      "모든 open subset이 affine",
      "모든 point가 closed"
    ],
    "en": [
      "What does it mean for a scheme \\(X\\) to be regular?",
      "Regularity is a property of the local rings.",
      "Every local ring \\(\\mathcal O_{X,x}\\) is regular.",
      "Every open subset is affine.",
      "Every point is closed."
    ]
  },
  "depth.regular.q03": {
    "source": [
      "scheme morphism의 smoothness에 대한 표준 fiberwise characterization은?",
      "flatness와 geometric fiber regularity가 필요하다.",
      "locally of finite presentation, flat, geometrically regular fibers",
      "finite type만",
      "항상 closed immersion"
    ],
    "en": [
      "What is the standard fiberwise characterization of smoothness for a morphism of schemes?",
      "Flatness and geometric regularity of the fibers are required.",
      "Locally of finite presentation, flat, with geometrically regular fibers",
      "Of finite type only",
      "Always a closed immersion"
    ]
  },
  "depth.regular.q04": {
    "source": [
      "geometrically reduced k-scheme의 뜻은?",
      "base change 후에도 nilpotent가 없다.",
      "모든 field extension K/k에서 X_K가 reduced",
      "X가 반드시 integral",
      "X의 points가 finite"
    ],
    "en": [
      "What does it mean for a \\(k\\)-scheme to be geometrically reduced?",
      "There are no nonzero nilpotents even after base change.",
      "For every field extension \\(K/k\\), the scheme \\(X_K\\) is reduced.",
      "\\(X\\) must be integral.",
      "\\(X\\) has finitely many points."
    ]
  },
  "depth.regular.q05": {
    "source": [
      "field k 위 affine space A^n_k는 smooth인가?",
      "polynomial algebra는 smooth이다.",
      "그렇다",
      "아니다",
      "n=1일 때만"
    ],
    "en": [
      "Is affine space \\(\\mathbb A_k^n\\) over a field \\(k\\) smooth?",
      "A polynomial algebra is smooth.",
      "Yes",
      "No",
      "Only when \\(n=1\\)"
    ]
  },
  "depth.regular.q06": {
    "source": [
      "smooth scheme over a field의 local rings는?",
      "smoothness는 regularity를 함의한다.",
      "regular",
      "항상 fields",
      "항상 Artinian"
    ],
    "en": [
      "What is true of the local rings of a smooth scheme over a field?",
      "Smoothness implies regularity.",
      "Regular",
      "Always fields",
      "Always Artinian"
    ]
  },
  "depth.regular.q07": {
    "source": [
      "k[x]_(x)의 embedding dimension은?",
      "maximal ideal이 x로 생성된다."
    ],
    "en": [
      "What is the embedding dimension of \\(k[x]_{(x)}\\)?",
      "The maximal ideal is generated by \\(x\\)."
    ]
  },
  "depth.regular.q08": {
    "source": [
      "k[x,y]_(x,y)의 Krull dimension은?",
      "polynomial ring의 maximal ideal local ring이다."
    ],
    "en": [
      "What is the Krull dimension of \\(k[x,y]_{(x,y)}\\)?",
      "It is the local ring of the polynomial ring at a maximal ideal."
    ]
  },
  "depth.regular.q09": {
    "source": [
      "k[x,y]/(xy)의 origin local ring은 regular인가?",
      "dimension 1이고 m/m² dimension은 2이다.",
      "아니다",
      "그렇다",
      "char k=0에서만 regular"
    ],
    "en": [
      "Is the local ring of \\(k[x,y]/(xy)\\) at the origin regular?",
      "Its dimension is 1, whereas \\(\\dim_k\\mathfrak m/\\mathfrak m^2=2\\).",
      "No",
      "Yes",
      "Regular only when \\(\\operatorname{char}k=0\\)"
    ]
  },
  "depth.regular.q10": {
    "source": [
      "k[ε]/(ε²)의 embedding dimension은?",
      "maximal ideal (ε)의 square는 0이다."
    ],
    "en": [
      "What is the embedding dimension of \\(k[\\varepsilon]/(\\varepsilon^2)\\)?",
      "The square of the maximal ideal \\((\\varepsilon)\\) is zero."
    ]
  },
  "depth.differentials.q01": {
    "source": [
      "A-algebra B에서 A-derivation D:B→M의 Leibniz rule은?",
      "B-module M으로 가는 derivation이다.",
      "D(bb')=bD(b')+b'D(b)",
      "D(bb')=D(b)D(b')",
      "D(b+b')=0 항상"
    ],
    "en": [
      "For an \\(A\\)-algebra \\(B\\), what is the Leibniz rule for an \\(A\\)-derivation \\(D:B\\to M\\)?",
      "It is a derivation with values in the \\(B\\)-module \\(M\\).",
      "\\(D(bb')=bD(b')+b'D(b)\\)",
      "\\(D(bb')=D(b)D(b')\\)",
      "Always \\(D(b+b')=0\\)"
    ]
  },
  "depth.differentials.q02": {
    "source": [
      "Kähler differentials Ω_{B/A}의 universal property는?",
      "universal derivation d:B→Ω가 존재한다.",
      "Der_A(B,M)≅Hom_B(Ω_{B/A},M)",
      "Hom_A(B,M)≅M 항상",
      "Ω_{B/A}=B 항상"
    ],
    "en": [
      "What is the universal property of the Kähler differentials \\(\\Omega_{B/A}\\)?",
      "There is a universal derivation \\(d:B\\to\\Omega_{B/A}\\).",
      "\\(\\operatorname{Der}_A(B,M)\\cong\\operatorname{Hom}_B(\\Omega_{B/A},M)\\)",
      "Always \\(\\operatorname{Hom}_A(B,M)\\cong M\\)",
      "Always \\(\\Omega_{B/A}=B\\)"
    ]
  },
  "depth.differentials.q03": {
    "source": [
      "relative differential d:B→Ω_{B/A}는 A의 image에서?",
      "base algebra의 원소는 상대적으로 constant이다.",
      "0",
      "identity",
      "항상 unit"
    ],
    "en": [
      "What is the relative differential \\(d:B\\to\\Omega_{B/A}\\) on the image of \\(A\\)?",
      "Elements of the base algebra are relatively constant.",
      "Zero",
      "The identity",
      "Always a unit"
    ]
  },
  "depth.differentials.q04": {
    "source": [
      "k-rational point x의 Zariski cotangent space는?",
      "maximal ideal의 first-order quotient이다.",
      "m_x/m_x²",
      "local ring 전체",
      "residue field 항상"
    ],
    "en": [
      "What is the Zariski cotangent space at a \\(k\\)-rational point \\(x\\)?",
      "It is the first-order quotient of the maximal ideal.",
      "\\(\\mathfrak m_x/\\mathfrak m_x^2\\)",
      "The entire local ring",
      "Always the residue field"
    ]
  },
  "depth.differentials.q05": {
    "source": [
      "B=A[x₁,…,x_n]의 Ω_{B/A}는?",
      "변수의 derivative를 자유롭게 지정한다.",
      "basis dx₁,…,dx_n인 free B-module",
      "항상 zero",
      "rank n²"
    ],
    "en": [
      "What is \\(\\Omega_{B/A}\\) for \\(B=A[x_1,\\ldots,x_n]\\)?",
      "The derivatives of the variables can be assigned freely.",
      "The free \\(B\\)-module with basis \\(dx_1,\\ldots,dx_n\\)",
      "Always zero",
      "Of rank \\(n^2\\)"
    ]
  },
  "depth.differentials.q06": {
    "source": [
      "B=A/I인 quotient algebra의 Ω_{B/A}는?",
      "모든 B 원소가 A에서 오므로 relative derivation은 0이다.",
      "0",
      "I/I² 항상",
      "B 항상"
    ],
    "en": [
      "What is \\(\\Omega_{B/A}\\) for a quotient algebra \\(B=A/I\\)?",
      "Every element of \\(B\\) comes from \\(A\\), so the relative derivation is zero.",
      "0",
      "Always \\(I/I^2\\)",
      "Always \\(B\\)"
    ]
  },
  "depth.differentials.q07": {
    "source": [
      "B=k[x,y,z]의 Ω_{B/k} rank는?",
      "세 coordinate differential이 basis이다."
    ],
    "en": [
      "What is the rank of \\(\\Omega_{B/k}\\) for \\(B=k[x,y,z]\\)?",
      "The three coordinate differentials form a basis."
    ]
  },
  "depth.differentials.q08": {
    "source": [
      "d(x³+xy)에서 dx의 coefficient는?",
      "Leibniz rule이다.",
      "3x²+y",
      "x",
      "3x+y"
    ],
    "en": [
      "What is the coefficient of \\(dx\\) in \\(d(x^3+xy)\\)?",
      "Use the Leibniz rule.",
      "\\(3x^2+y\\)",
      "\\(x\\)",
      "\\(3x+y\\)"
    ]
  },
  "depth.differentials.q09": {
    "source": [
      "char k=p>0에서 k[x]의 d(x^p)는?",
      "p=0 in k이다.",
      "0",
      "x^{p−1}dx",
      "p가 nonzero scalar인 항"
    ],
    "en": [
      "If \\(\\operatorname{char}k=p>0\\), what is \\(d(x^p)\\) in \\(k[x]\\)?",
      "We have \\(p=0\\) in \\(k\\).",
      "0",
      "\\(x^{p-1}\\,dx\\)",
      "A term in which \\(p\\) is a nonzero scalar"
    ]
  },
  "depth.differentials.q10": {
    "source": [
      "B=k[x]/(x²), char k≠2에서 Ω_{B/k}의 defining relation은?",
      "d(x²)=2x dx=0이다.",
      "x dx=0",
      "dx=0 반드시",
      "x=1"
    ],
    "en": [
      "For \\(B=k[x]/(x^2)\\) with \\(\\operatorname{char}k\\ne2\\), what is the defining relation of \\(\\Omega_{B/k}\\)?",
      "We have \\(d(x^2)=2x\\,dx=0\\).",
      "\\(x\\,dx=0\\)",
      "Necessarily \\(dx=0\\)",
      "\\(x=1\\)"
    ]
  },
  "depth.blowup.q01": {
    "source": [
      "ideal I⊂A의 Rees algebra 정의는?",
      "powers of I를 grading한다.",
      "⊕_{n≥0} I^n t^n",
      "A/I만",
      "⊕_{n≥0} A/I^n"
    ],
    "en": [
      "How is the Rees algebra of an ideal \\(I\\subset A\\) defined?",
      "Grade the powers of \\(I\\).",
      "\\(\\bigoplus_{n\\ge0} I^nt^n\\)",
      "Only \\(A/I\\)",
      "\\(\\bigoplus_{n\\ge0}A/I^n\\)"
    ]
  },
  "depth.blowup.q02": {
    "source": [
      "affine scheme Spec A를 ideal I로 blow up한 scheme은?",
      "relative Proj construction이다.",
      "Proj of Rees algebra",
      "Spec A/I",
      "Spec of A localized at all elements"
    ],
    "en": [
      "What scheme is obtained by blowing up the affine scheme \\(\\operatorname{Spec}A\\) along the ideal \\(I\\)?",
      "Use the relative Proj construction.",
      "The Proj of the Rees algebra",
      "\\(\\operatorname{Spec}(A/I)\\)",
      "The spectrum of \\(A\\) localized at all elements"
    ]
  },
  "depth.blowup.q03": {
    "source": [
      "blowup이 isomorphism인 것이 보장되는 open subset은?",
      "ideal이 unit ideal인 부분이다.",
      "center V(I)의 complement",
      "center 전체",
      "항상 공집합"
    ],
    "en": [
      "Over which open subset is a blowup guaranteed to be an isomorphism?",
      "It is the locus where the ideal is the unit ideal.",
      "The complement of the center \\(V(I)\\)",
      "The entire center",
      "Always the empty set"
    ]
  },
  "depth.blowup.q04": {
    "source": [
      "associated graded ring gr_I A의 nth piece는?",
      "I-adic filtration의 successive quotient이다.",
      "I^n/I^{n+1}",
      "I/I^n 항상",
      "A^n"
    ],
    "en": [
      "What is the \\(n\\)-th graded piece of the associated graded ring \\(\\operatorname{gr}_I A\\)?",
      "It is a successive quotient of the \\(I\\)-adic filtration.",
      "\\(I^n/I^{n+1}\\)",
      "Always \\(I/I^n\\)",
      "\\(A^n\\)"
    ]
  },
  "depth.blowup.q05": {
    "source": [
      "invertible ideal을 따라 blowup하면?",
      "invertible ideal은 이미 locally principal regular ideal이다.",
      "원래 scheme과 isomorphic",
      "항상 empty",
      "dimension이 1 증가"
    ],
    "en": [
      "What happens when one blows up along an invertible ideal?",
      "An invertible ideal is already locally principal and generated by a non-zero-divisor.",
      "The blowup is isomorphic to the original scheme.",
      "It is always empty.",
      "The dimension increases by one."
    ]
  },
  "depth.blowup.q06": {
    "source": [
      "affine scheme에서 finitely generated ideal의 blowup morphism은 어떤 성질을 가지는가?",
      "Rees algebra가 degree one에서 finite generation을 갖는다.",
      "projective",
      "항상 open immersion",
      "항상 finite étale"
    ],
    "en": [
      "What property does the blowup morphism along a finitely generated ideal in an affine scheme have?",
      "The Rees algebra is finitely generated in degree one.",
      "Projective",
      "Always an open immersion",
      "Always finite étale"
    ]
  },
  "depth.blowup.q07": {
    "source": [
      "A²_k origin blowup의 exceptional fiber는?",
      "tangent directions의 projectivization이다.",
      "P¹_k",
      "A¹_k",
      "한 점"
    ],
    "en": [
      "What is the exceptional fiber of the blowup of \\(\\mathbb A_k^2\\) at the origin?",
      "It is the projectivization of the tangent directions.",
      "\\(\\mathbb P_k^1\\)",
      "\\(\\mathbb A_k^1\\)",
      "A single point"
    ]
  },
  "depth.blowup.q08": {
    "source": [
      "A³_k origin blowup의 exceptional fiber dimension은?",
      "P²_k이다."
    ],
    "en": [
      "What is the dimension of the exceptional fiber of the blowup of \\(\\mathbb A_k^3\\) at the origin?",
      "It is \\(\\mathbb P_k^2\\)."
    ]
  },
  "depth.blowup.q09": {
    "source": [
      "A² origin blowup x-chart에서 y=xu이면 exceptional divisor equation은?",
      "pullback ideal (x,xu)=(x)이다.",
      "x=0",
      "u=0",
      "x=1"
    ],
    "en": [
      "In the \\(x\\)-chart of the blowup of \\(\\mathbb A^2\\) at the origin, where \\(y=xu\\), what is the equation of the exceptional divisor?",
      "The pullback ideal is \\((x,xu)=(x)\\).",
      "\\(x=0\\)",
      "\\(u=0\\)",
      "\\(x=1\\)"
    ]
  },
  "depth.blowup.q10": {
    "source": [
      "A² origin blowup y-chart에서 x=yv이면 center ideal의 pullback generator는?",
      "(yv,y)=(y)이다.",
      "y",
      "v",
      "x+y 항상"
    ],
    "en": [
      "In the \\(y\\)-chart of the blowup of \\(\\mathbb A^2\\) at the origin, where \\(x=yv\\), what generates the pullback of the center ideal?",
      "We have \\((yv,y)=(y)\\).",
      "\\(y\\)",
      "\\(v\\)",
      "Always \\(x+y\\)"
    ]
  },
  "depth.hilbert.q01": {
    "source": [
      "standard graded k-algebra A의 Hilbert function은?",
      "homogeneous component의 dimension이다.",
      "n↦dim_k A_n",
      "n↦dim Spec A 항상",
      "n↦number of all ideals"
    ],
    "en": [
      "What is the Hilbert function of a standard graded \\(k\\)-algebra \\(A\\)?",
      "It measures the dimension of each homogeneous component.",
      "\\(n\\mapsto\\dim_k A_n\\)",
      "Always \\(n\\mapsto\\dim\\operatorname{Spec}A\\)",
      "\\(n\\mapsto\\text{the number of all ideals}\\)"
    ]
  },
  "depth.hilbert.q02": {
    "source": [
      "finite-dimensional graded components A_n의 Hilbert series는?",
      "dimension generating function이다.",
      "Σ_{n≥0}(dim_k A_n)t^n",
      "Σ a_n/n! 항상",
      "det(tI−A)"
    ],
    "en": [
      "What is the Hilbert series for finite-dimensional graded components \\(A_n\\)?",
      "It is the dimension generating function.",
      "\\(\\sum_{n\\ge0}(\\dim_k A_n)t^n\\)",
      "Always \\(\\sum a_n/n!\\)",
      "\\(\\det(tI-A)\\)"
    ]
  },
  "depth.hilbert.q03": {
    "source": [
      "finitely generated nonnegatively graded k-algebra의 standard grading 조건은?",
      "degree one generators가 전체를 생성한다.",
      "A₀=k이고 A₁이 algebra를 생성",
      "모든 element가 degree 0",
      "A가 반드시 finite-dimensional"
    ],
    "en": [
      "What is the condition for a finitely generated nonnegatively graded \\(k\\)-algebra to be standard graded?",
      "Degree-one generators generate the whole algebra.",
      "\\(A_0=k\\), and \\(A_1\\) generates the algebra.",
      "Every element has degree zero.",
      "\\(A\\) must be finite-dimensional."
    ]
  },
  "depth.hilbert.q04": {
    "source": [
      "finitely generated standard graded k-algebra의 Hilbert polynomial이 갖는 정의적 특징은?",
      "eventual polynomial behavior이다.",
      "충분히 큰 정수 n에서 Hilbert function과 일치",
      "모든 n에서 반드시 0",
      "characteristic polynomial과 항상 동일"
    ],
    "en": [
      "What is the defining property of the Hilbert polynomial of a finitely generated standard graded \\(k\\)-algebra?",
      "The Hilbert function is eventually polynomial.",
      "It agrees with the Hilbert function for all sufficiently large integers \\(n\\).",
      "It is necessarily zero for all \\(n\\).",
      "It is always identical to the characteristic polynomial."
    ]
  },
  "depth.hilbert.q05": {
    "source": [
      "k[x₁,…,x_r] standard grading의 Hilbert series는?",
      "변수별 geometric series를 곱한다.",
      "1/(1−t)^r",
      "1/(1+t)^r",
      "t^r"
    ],
    "en": [
      "What is the Hilbert series of \\(k[x_1,\\ldots,x_r]\\) with the standard grading?",
      "Multiply the geometric series for the individual variables.",
      "\\(1/(1-t)^r\\)",
      "\\(1/(1+t)^r\\)",
      "\\(t^r\\)"
    ]
  },
  "depth.hilbert.q06": {
    "source": [
      "각 graded piece가 유한차원이고 모든 사상이 degree 0인 exact sequence 0→M'→M→M''→0에서 Hilbert series 관계는?",
      "degreewise dimension의 additivity이다.",
      "H_M=H_M'+H_M''",
      "H_M=H_M'H_M''",
      "H_M=0 항상"
    ],
    "en": [
      "For an exact sequence \\(0\\to M'\\to M\\to M''\\to0\\) with finite-dimensional graded pieces and all maps of degree zero, how are the Hilbert series related?",
      "Dimensions are additive in each degree.",
      "\\(H_M=H_{M'}+H_{M''}\\)",
      "\\(H_M=H_{M'}H_{M''}\\)",
      "Always \\(H_M=0\\)"
    ]
  },
  "depth.hilbert.q07": {
    "source": [
      "k[x,y]의 homogeneous degree 5 part dimension은?",
      "x^iy^(5−i), 0≤i≤5이다."
    ],
    "en": [
      "What is the dimension of the homogeneous degree-5 part of \\(k[x,y]\\)?",
      "Its monomials are \\(x^iy^{5-i}\\), \\(0\\le i\\le5\\)."
    ]
  },
  "depth.hilbert.q08": {
    "source": [
      "k[x,y,z]의 homogeneous degree 2 part dimension은?",
      "degree 2 monomial 여섯 개이다."
    ],
    "en": [
      "What is the dimension of the homogeneous degree-2 part of \\(k[x,y,z]\\)?",
      "There are six monomials of degree 2."
    ]
  },
  "depth.hilbert.q09": {
    "source": [
      "A=k[x,y]/(x²) standard grading에서 dim A₃는?",
      "y³,xy²만 살아남는다."
    ],
    "en": [
      "For \\(A=k[x,y]/(x^2)\\) with the standard grading, what is \\(\\dim A_3\\)?",
      "Only \\(y^3\\) and \\(xy^2\\) survive."
    ]
  },
  "depth.hilbert.q10": {
    "source": [
      "k[x]/(x⁴)의 Hilbert series는?",
      "degree 0~3에서 각각 dimension 1이다.",
      "1+t+t²+t³",
      "1/(1−t)",
      "t⁴"
    ],
    "en": [
      "What is the Hilbert series of \\(k[x]/(x^4)\\)?",
      "Each of degrees 0 through 3 has dimension 1.",
      "\\(1+t+t^2+t^3\\)",
      "\\(1/(1-t)\\)",
      "\\(t^4\\)"
    ]
  },
  "depth.stanley.q01": {
    "source": [
      "simplicial complex Δ on [n]의 Stanley–Reisner ideal은?",
      "nonface를 monomial로 기록한다.",
      "nonfaces의 squarefree monomials로 생성된 ideal",
      "모든 variable의 ideal 항상",
      "모든 degree 2 polynomial"
    ],
    "en": [
      "What is the Stanley–Reisner ideal of a simplicial complex \\(\\Delta\\) on \\([n]\\)?",
      "Encode nonfaces as monomials.",
      "The ideal generated by squarefree monomials corresponding to nonfaces",
      "Always the ideal generated by all variables",
      "All degree-two polynomials"
    ]
  },
  "depth.stanley.q02": {
    "source": [
      "Stanley–Reisner ring k[Δ]의 정의는?",
      "nonface monomials를 0으로 만든다.",
      "k[x₁,…,x_n]/I_Δ",
      "k[x₁,…,x_n] 항상",
      "k^n"
    ],
    "en": [
      "How is the Stanley–Reisner ring \\(k[\\Delta]\\) defined?",
      "Set the monomials corresponding to nonfaces equal to zero.",
      "\\(k[x_1,\\ldots,x_n]/I_\\Delta\\)",
      "Always \\(k[x_1,\\ldots,x_n]\\)",
      "\\(k^n\\)"
    ]
  },
  "depth.stanley.q03": {
    "source": [
      "simplicial complex의 facet은?",
      "더 큰 face에 포함되지 않는다.",
      "inclusion-maximal face",
      "항상 vertex",
      "모든 nonface"
    ],
    "en": [
      "What is a facet of a simplicial complex?",
      "It is not contained in any larger face.",
      "An inclusion-maximal face",
      "Always a vertex",
      "Every nonface"
    ]
  },
  "depth.stanley.q04": {
    "source": [
      "d개 vertices를 갖는 simplex의 simplicial dimension은?",
      "vertices 수에서 1을 뺀다.",
      "d−1",
      "d",
      "d+1"
    ],
    "en": [
      "What is the simplicial dimension of a simplex with \\(d\\) vertices?",
      "Subtract one from the number of vertices.",
      "\\(d-1\\)",
      "\\(d\\)",
      "\\(d+1\\)"
    ]
  },
  "depth.stanley.q05": {
    "source": [
      "Δ가 n vertices 위 full simplex이면 I_Δ는?",
      "nonface가 없다.",
      "0",
      "(x₁,…,x_n)",
      "(1)"
    ],
    "en": [
      "If \\(\\Delta\\) is the full simplex on \\(n\\) vertices, what is \\(I_\\Delta\\)?",
      "There are no nonfaces.",
      "0",
      "\\((x_1,\\ldots,x_n)\\)",
      "\\((1)\\)"
    ]
  },
  "depth.stanley.q06": {
    "source": [
      "nonempty finite simplicial complex Δ의 face ring Krull dimension은?",
      "maximal face의 vertex 수이다.",
      "dim Δ+1",
      "dim Δ−1",
      "항상 vertex 수"
    ],
    "en": [
      "What is the Krull dimension of the face ring of a nonempty finite simplicial complex \\(\\Delta\\)?",
      "It is the number of vertices in a face of maximal dimension.",
      "\\(\\dim\\Delta+1\\)",
      "\\(\\dim\\Delta-1\\)",
      "Always the number of vertices"
    ]
  },
  "depth.stanley.q07": {
    "source": [
      "정확히 두 vertices와 공집합 및 두 singleton faces만 갖는 simplicial complex의 Stanley–Reisner ideal은?",
      "두 vertex를 포함하는 edge가 없다.",
      "(x₁x₂)",
      "(x₁,x₂)",
      "0"
    ],
    "en": [
      "What is the Stanley–Reisner ideal of a simplicial complex with exactly two vertices and only the empty face and the two singleton faces?",
      "There is no edge containing both vertices.",
      "\\((x_1x_2)\\)",
      "\\((x_1,x_2)\\)",
      "0"
    ]
  },
  "depth.stanley.q08": {
    "source": [
      "triangle boundary의 Stanley–Reisner ideal은?",
      "edges는 face지만 triangle은 아니다.",
      "(x₁x₂x₃)",
      "(x₁x₂,x₂x₃,x₁x₃)",
      "0"
    ],
    "en": [
      "What is the Stanley–Reisner ideal of the boundary of a triangle?",
      "The edges are faces, but the triangle itself is not.",
      "\\((x_1x_2x_3)\\)",
      "\\((x_1x_2,x_2x_3,x_1x_3)\\)",
      "0"
    ]
  },
  "depth.stanley.q09": {
    "source": [
      "triangle boundary face ring에서 x₁²x₂는 nonzero인가?",
      "support {1,2}는 face이다.",
      "그렇다",
      "아니다",
      "x₁²=0이므로 아니다"
    ],
    "en": [
      "Is \\(x_1^2x_2\\) nonzero in the face ring of the boundary of a triangle?",
      "Its support \\(\\{1,2\\}\\) is a face.",
      "Yes",
      "No",
      "No, because \\(x_1^2=0\\)."
    ]
  },
  "depth.stanley.q10": {
    "source": [
      "triangle boundary face ring의 Krull dimension은?",
      "facets가 edges이다."
    ],
    "en": [
      "What is the Krull dimension of the face ring of the boundary of a triangle?",
      "Its facets are edges."
    ]
  },
  "depth.determinantal.q01": {
    "source": [
      "matrix A의 determinantal ideal I_t(A)는?",
      "rank condition을 algebraically 표현한다.",
      "모든 t×t minors로 생성된 ideal",
      "entries의 합으로 생성된 ideal",
      "det A만 항상"
    ],
    "en": [
      "What is the determinantal ideal \\(I_t(A)\\) of a matrix \\(A\\)?",
      "It expresses a rank condition algebraically.",
      "The ideal generated by all \\(t\\times t\\) minors",
      "The ideal generated by the sum of the entries",
      "Always just \\(\\det A\\)"
    ]
  },
  "depth.determinantal.q02": {
    "source": [
      "matrix minor of size t의 정의는?",
      "square submatrix determinant이다.",
      "선택한 t rows와 t columns의 submatrix determinant",
      "t entries의 sum",
      "전체 matrix trace"
    ],
    "en": [
      "What is a minor of size \\(t\\) of a matrix?",
      "It is the determinant of a square submatrix.",
      "The determinant of the submatrix formed by selecting \\(t\\) rows and \\(t\\) columns",
      "The sum of \\(t\\) entries",
      "The trace of the entire matrix"
    ]
  },
  "depth.determinantal.q03": {
    "source": [
      "rank at most r locus의 defining minors는?",
      "field 위 rank criterion이다.",
      "(r+1)×(r+1) minors",
      "r×r minors만",
      "1×1 minors 항상"
    ],
    "en": [
      "Which minors define the locus of matrices of rank at most \\(r\\)?",
      "Use the rank criterion over a field.",
      "\\((r+1)\\times(r+1)\\) minors",
      "Only \\(r\\times r\\) minors",
      "Always \\(1\\times1\\) minors"
    ]
  },
  "depth.determinantal.q04": {
    "source": [
      "generic m×n matrix over k의 entries는?",
      "universal matrix이다.",
      "mn independent indeterminates",
      "모든 entries가 1",
      "모든 entries가 같은 variable"
    ],
    "en": [
      "What are the entries of a generic \\(m\\times n\\) matrix over \\(k\\)?",
      "It is the universal matrix.",
      "\\(mn\\) independent indeterminates",
      "All entries equal 1.",
      "All entries are the same variable."
    ]
  },
  "depth.determinantal.q05": {
    "source": [
      "field 위 square matrix가 full rank일 필요충분조건은?",
      "invertibility criterion이다.",
      "determinant nonzero",
      "trace nonzero",
      "모든 entries nonzero"
    ],
    "en": [
      "What is the necessary and sufficient condition for a square matrix over a field to have full rank?",
      "Use the invertibility criterion.",
      "Its determinant is nonzero.",
      "Its trace is nonzero.",
      "All its entries are nonzero."
    ]
  },
  "depth.determinantal.q06": {
    "source": [
      "rank one m×n matrix의 outer-product 표현은?",
      "columns가 하나의 vector를 span한다.",
      "uvᵀ for nonzero u,v",
      "identity matrix 항상",
      "모든 rows independent"
    ],
    "en": [
      "What is the outer-product representation of a rank-one \\(m\\times n\\) matrix?",
      "Its columns span a one-dimensional space.",
      "\\(uv^{\\mathsf T}\\) for nonzero \\(u,v\\)",
      "Always the identity matrix",
      "All rows are independent."
    ]
  },
  "depth.determinantal.q07": {
    "source": [
      "2×3 matrix에서 2×2 minors 수는?",
      "세 columns 중 두 개를 고른다."
    ],
    "en": [
      "How many \\(2\\times2\\) minors does a \\(2\\times3\\) matrix have?",
      "Choose two of the three columns."
    ]
  },
  "depth.determinantal.q08": {
    "source": [
      "3×4 matrix에서 2×2 minors 수는?",
      "C(3,2)C(4,2)=3·6이다."
    ],
    "en": [
      "How many \\(2\\times2\\) minors does a \\(3\\times4\\) matrix have?",
      "We have \\(\\binom32\\binom42=3\\cdot6\\)."
    ]
  },
  "depth.determinantal.q09": {
    "source": [
      "matrix [[1,2,3],[2,4,6]]의 모든 2×2 minor가 0인 이유는?",
      "rows가 linearly dependent이다.",
      "둘째 row가 첫째 row의 두 배",
      "모든 entries가 0",
      "determinant가 1"
    ],
    "en": [
      "Why do all \\(2\\times2\\) minors of \\(\\begin{pmatrix}1&2&3\\\\2&4&6\\end{pmatrix}\\) vanish?",
      "The rows are linearly dependent.",
      "The second row is twice the first.",
      "All entries are zero.",
      "The determinant is 1."
    ]
  },
  "depth.determinantal.q10": {
    "source": [
      "generic 2×2 matrix [[a,b],[c,d]]의 rank≤1 equation은?",
      "유일한 2×2 minor이다.",
      "ad−bc=0",
      "a+d=0",
      "a+b+c+d=0"
    ],
    "en": [
      "What equation defines rank at most 1 for the generic matrix \\(\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\)?",
      "It is the unique \\(2\\times2\\) minor.",
      "\\(ad-bc=0\\)",
      "\\(a+d=0\\)",
      "\\(a+b+c+d=0\\)"
    ]
  },
  "depth.milnor-k2.q01": {
    "source": [
      "field F의 Milnor K₂(F)의 additive presentation은?",
      "Steinberg relations로 quotient한다.",
      "F×⊗_Z F× modulo the subgroup generated by a⊗(1−a), a≠0,1",
      "F의 additive group",
      "GL₂(F) 전체"
    ],
    "en": [
      "What is the additive presentation of the Milnor group \\(K_2(F)\\) of a field \\(F\\)?",
      "Take the quotient by the Steinberg relations.",
      "\\(F^\\times\\otimes_{\\mathbb Z}F^\\times\\) modulo the subgroup generated by \\(a\\otimes(1-a)\\), \\(a\\ne0,1\\)",
      "The additive group of \\(F\\)",
      "All of \\(\\mathrm{GL}_2(F)\\)"
    ]
  },
  "depth.milnor-k2.q02": {
    "source": [
      "Milnor K₀(F)의 convention은?",
      "degree zero part는 integers이다.",
      "Z",
      "F×",
      "F additive"
    ],
    "en": [
      "What is the convention for Milnor \\(K_0(F)\\)?",
      "The degree-zero part is the integers.",
      "\\(\\mathbb Z\\)",
      "\\(F^\\times\\)",
      "The additive group of \\(F\\)"
    ]
  },
  "depth.milnor-k2.q03": {
    "source": [
      "Milnor K₁(F)의 표준 identification은?",
      "degree one에는 추가 relation이 없다.",
      "F×",
      "F additive",
      "GL₂(F)"
    ],
    "en": [
      "What is the standard identification of Milnor \\(K_1(F)\\)?",
      "There are no additional relations in degree one.",
      "\\(F^\\times\\)",
      "The additive group of \\(F\\)",
      "\\(\\mathrm{GL}_2(F)\\)"
    ]
  },
  "depth.milnor-k2.q04": {
    "source": [
      "Milnor K₂에서 symbol {a,b}의 입력 a,b는?",
      "multiplicative group의 tensor symbol이다.",
      "F×의 원소",
      "0을 포함한 모든 F 원소",
      "임의 matrices"
    ],
    "en": [
      "What are the inputs \\(a,b\\) of the symbol \\(\\{a,b\\}\\) in Milnor \\(K_2\\)?",
      "It is a tensor symbol of the multiplicative group.",
      "Elements of \\(F^\\times\\)",
      "All elements of \\(F\\), including zero",
      "Arbitrary matrices"
    ]
  },
  "depth.milnor-k2.q05": {
    "source": [
      "Steinberg relation에 의하면 a≠0,1에서 {a,1−a}는?",
      "정의 관계이다.",
      "0",
      "1",
      "항상 nonzero"
    ],
    "en": [
      "According to the Steinberg relation, what is \\(\\{a,1-a\\}\\) for \\(a\\ne0,1\\)?",
      "It is a defining relation.",
      "0",
      "1",
      "Always nonzero"
    ]
  },
  "depth.milnor-k2.q06": {
    "source": [
      "Milnor K₂의 additive notation에서 {a,bc}는?",
      "tensor bilinearity이다.",
      "{a,b}+{a,c}",
      "{a,b}{a,c}",
      "{ab,c} 항상"
    ],
    "en": [
      "In additive notation for Milnor \\(K_2\\), what is \\(\\{a,bc\\}\\)?",
      "Use bilinearity of the tensor product.",
      "\\(\\{a,b\\}+\\{a,c\\}\\)",
      "\\(\\{a,b\\}\\{a,c\\}\\)",
      "Always \\(\\{ab,c\\}\\)"
    ]
  },
  "depth.milnor-k2.q07": {
    "source": [
      "Milnor K₂에서 {a,1}은?",
      "multiplicative identity가 tensor의 zero에 해당한다.",
      "0",
      "{a,a} 항상",
      "{1,1} 아닌 nonzero"
    ],
    "en": [
      "What is \\(\\{a,1\\}\\) in Milnor \\(K_2\\)?",
      "The multiplicative identity corresponds to zero in the tensor product.",
      "0",
      "Always \\(\\{a,a\\}\\)",
      "A nonzero element different from \\(\\{1,1\\}\\)"
    ]
  },
  "depth.milnor-k2.q08": {
    "source": [
      "{a,b⁻¹}는?",
      "inverse는 additive notation에서 부호 반전이다.",
      "−{a,b}",
      "{a,b} 항상",
      "0 항상"
    ],
    "en": [
      "What is \\(\\{a,b^{-1}\\}\\)?",
      "Taking the inverse corresponds to negation in additive notation.",
      "\\(-\\{a,b\\}\\)",
      "Always \\(\\{a,b\\}\\)",
      "Always zero"
    ]
  },
  "depth.milnor-k2.q09": {
    "source": [
      "char F≠2에서 {−1,−1}에 2를 곱한 값은?",
      "2{−1,−1}={1,−1}=0이다.",
      "0",
      "항상 nonzero",
      "{−1,−1} 항상"
    ],
    "en": [
      "If \\(\\operatorname{char}F\\ne2\\), what is twice \\(\\{-1,-1\\}\\)?",
      "We have \\(2\\{-1,-1\\}=\\{1,-1\\}=0\\).",
      "0",
      "Always nonzero",
      "Always \\(\\{-1,-1\\}\\)"
    ]
  },
  "depth.milnor-k2.q10": {
    "source": [
      "F₅에서 Milnor K₁의 위수는?",
      "F₅×의 크기이다."
    ],
    "en": [
      "What is the order of Milnor \\(K_1\\) of \\(\\mathbb F_5\\)?",
      "It is the cardinality of \\(\\mathbb F_5^\\times\\)."
    ]
  },
  "depth.gzero.q01": {
    "source": [
      "Noetherian ring R의 G₀(R)는 어떤 classes로 생성되는가?",
      "short exact sequence relations를 부여한다.",
      "finitely generated modules의 isomorphism classes",
      "units only",
      "prime ideals only"
    ],
    "en": [
      "Which classes generate \\(G_0(R)\\) for a Noetherian ring \\(R\\)?",
      "Impose the relations given by short exact sequences.",
      "Isomorphism classes of finitely generated modules",
      "Units only",
      "Prime ideals only"
    ]
  },
  "depth.gzero.q02": {
    "source": [
      "G₀(R)의 defining short exact relation은?",
      "exact sequence additivity이다.",
      "[M]=[M']+[M''] for 0→M'→M→M''→0",
      "[M]=[M'][M'']",
      "[M]=0 항상"
    ],
    "en": [
      "What is the defining short exact sequence relation in \\(G_0(R)\\)?",
      "It expresses additivity in exact sequences.",
      "\\([M]=[M']+[M'']\\) for \\(0\\to M'\\to M\\to M''\\to0\\)",
      "\\([M]=[M'][M'']\\)",
      "Always \\([M]=0\\)"
    ]
  },
  "depth.gzero.q03": {
    "source": [
      "Cartan homomorphism K₀(R)→G₀(R)의 기본 작용은?",
      "inclusion of projective modules이다.",
      "finitely generated projective module class를 그 module의 G₀ class로 보냄",
      "모든 module을 its dual로",
      "모든 class를 0으로"
    ],
    "en": [
      "What does the Cartan homomorphism \\(K_0(R)\\to G_0(R)\\) do?",
      "It comes from the inclusion of projective modules.",
      "It sends the class of a finitely generated projective module to its class in \\(G_0\\).",
      "It sends every module to its dual.",
      "It sends every class to zero."
    ]
  },
  "depth.gzero.q04": {
    "source": [
      "finite length module의 length는?",
      "Jordan–Hölder로 well-defined이다.",
      "composition series의 simple factor 수",
      "generators 수 항상",
      "underlying set cardinality"
    ],
    "en": [
      "What is the length of a finite-length module?",
      "It is well-defined by the Jordan–Hölder theorem.",
      "The number of simple factors in a composition series",
      "Always the number of generators",
      "The cardinality of the underlying set"
    ]
  },
  "depth.gzero.q05": {
    "source": [
      "field k의 G₀(k)는?",
      "finite-dimensional vector spaces의 dimension이다.",
      "Z",
      "k×",
      "0"
    ],
    "en": [
      "What is \\(G_0(k)\\) for a field \\(k\\)?",
      "It is determined by the dimension of finite-dimensional vector spaces.",
      "\\(\\mathbb Z\\)",
      "\\(k^\\times\\)",
      "0"
    ]
  },
  "depth.gzero.q06": {
    "source": [
      "short exact sequence of finite length modules에서 length는?",
      "composition factors를 연결한다.",
      "additive",
      "multiplicative 항상",
      "항상 일정"
    ],
    "en": [
      "How does length behave in a short exact sequence of finite-length modules?",
      "Combine the composition factors.",
      "It is additive.",
      "It is always multiplicative.",
      "It is always constant."
    ]
  },
  "depth.gzero.q07": {
    "source": [
      "G₀(k)에서 [k⁵]−[k²]의 integer는?",
      "dimension 차이다."
    ],
    "en": [
      "What integer represents \\([k^5]-[k^2]\\) in \\(G_0(k)\\)?",
      "Take the difference of dimensions."
    ]
  },
  "depth.gzero.q08": {
    "source": [
      "G₀(Z)에서 [Z/7]은?",
      "0→Z --×7→Z→Z/7→0을 적용한다.",
      "0",
      "7[Z]",
      "[Z]"
    ],
    "en": [
      "What is \\([\\mathbb Z/7]\\) in \\(G_0(\\mathbb Z)\\)?",
      "Apply \\(0\\to\\mathbb Z\\xrightarrow{\\times7}\\mathbb Z\\to\\mathbb Z/7\\to0\\).",
      "0",
      "\\(7[\\mathbb Z]\\)",
      "\\([\\mathbb Z]\\)"
    ]
  },
  "depth.gzero.q09": {
    "source": [
      "R=k[ε]/(ε²)의 G₀에서 [R]은 [k]의 몇 배인가?",
      "0→(ε)→R→k→0에서 (ε)≅k이다."
    ],
    "en": [
      "For \\(R=k[\\varepsilon]/(\\varepsilon^2)\\), what multiple of \\([k]\\) is \\([R]\\) in \\(G_0(R)\\)?",
      "In \\(0\\to(\\varepsilon)\\to R\\to k\\to0\\), we have \\((\\varepsilon)\\cong k\\)."
    ]
  },
  "depth.gzero.q10": {
    "source": [
      "R=k[ε]/(ε²)의 simple module isomorphism class 수는?",
      "unique maximal ideal의 residue field k이다."
    ],
    "en": [
      "For \\(R=k[\\varepsilon]/(\\varepsilon^2)\\), how many isomorphism classes of simple modules are there?",
      "The simple module is the residue field \\(k\\) of the unique maximal ideal."
    ]
  },
  "depth.enriched.q01": {
    "source": [
      "V-enriched category의 hom-object는 어디에 속하는가?",
      "ordinary hom-set을 V-object로 일반화한다.",
      "monoidal category V",
      "반드시 Set",
      "항상 underlying objects의 product"
    ],
    "en": [
      "Where do the hom-objects of a \\(\\mathcal V\\)-enriched category live?",
      "Ordinary hom-sets are generalized to objects of \\(\\mathcal V\\).",
      "In the monoidal category \\(\\mathcal V\\)",
      "Necessarily in \\(\\mathrm{Set}\\)",
      "Always in the product of the underlying objects"
    ]
  },
  "depth.enriched.q02": {
    "source": [
      "V-enriched category의 composition morphism의 형식은?",
      "monoidal product로 composition을 정의한다.",
      "C(y,z)⊗C(x,y)→C(x,z)",
      "C(x,z)→C(y,z)⊗C(x,y) 항상",
      "C(x,y)→unit only"
    ],
    "en": [
      "What is the form of the composition morphism in a \\(\\mathcal V\\)-enriched category?",
      "Composition is defined using the monoidal product.",
      "\\(\\mathcal C(y,z)\\otimes\\mathcal C(x,y)\\to\\mathcal C(x,z)\\)",
      "Always \\(\\mathcal C(x,z)\\to\\mathcal C(y,z)\\otimes\\mathcal C(x,y)\\)",
      "Only \\(\\mathcal C(x,y)\\to\\text{unit}\\)"
    ]
  },
  "depth.enriched.q03": {
    "source": [
      "V-enriched identity morphism의 source는?",
      "I→C(x,x)로 identity를 준다.",
      "monoidal unit I",
      "zero object 항상",
      "C(x,x) 자체만"
    ],
    "en": [
      "What is the source of the identity morphism in a \\(\\mathcal V\\)-enriched category?",
      "The identity is given by \\(I\\to\\mathcal C(x,x)\\).",
      "The monoidal unit \\(I\\)",
      "Always the zero object",
      "Only \\(\\mathcal C(x,x)\\) itself"
    ]
  },
  "depth.enriched.q04": {
    "source": [
      "k-linear category의 hom-objects는?",
      "Vect_k-enrichment이다.",
      "k-vector spaces이며 composition이 bilinear",
      "모든 hom-set이 singleton",
      "모든 morphism이 invertible"
    ],
    "en": [
      "What are the hom-objects of a \\(k\\)-linear category?",
      "It is enriched over \\(\\mathrm{Vect}_k\\).",
      "They are \\(k\\)-vector spaces, and composition is bilinear.",
      "Every hom-set is a singleton.",
      "Every morphism is invertible."
    ]
  },
  "depth.enriched.q05": {
    "source": [
      "Set with Cartesian product에 enriched된 category는?",
      "hom-object가 set이다.",
      "ordinary locally small category",
      "항상 poset",
      "항상 group"
    ],
    "en": [
      "What is a category enriched over \\(\\mathrm{Set}\\) with Cartesian product?",
      "The hom-objects are sets.",
      "An ordinary locally small category",
      "Always a poset",
      "Always a group"
    ]
  },
  "depth.enriched.q06": {
    "source": [
      "Ab-enriched category를 흔히 무엇이라 부르는가?",
      "composition이 bilinear인 abelian-group hom을 갖는다.",
      "preadditive category",
      "항상 abelian category",
      "discrete category"
    ],
    "en": [
      "What is a category enriched over \\(\\mathrm{Ab}\\) commonly called?",
      "Its hom-groups are abelian, and composition is bilinear.",
      "A preadditive category",
      "Always an abelian category",
      "A discrete category"
    ]
  },
  "depth.enriched.q07": {
    "source": [
      "k-linear category에서 zero morphism과의 합성은?",
      "bilinearity이다.",
      "zero morphism",
      "identity 항상",
      "반드시 nonzero"
    ],
    "en": [
      "What is the composite with a zero morphism in a \\(k\\)-linear category?",
      "This follows from bilinearity.",
      "The zero morphism",
      "Always the identity",
      "Necessarily nonzero"
    ]
  },
  "depth.enriched.q08": {
    "source": [
      "finite-dimensional k-vector spaces V,W, dim V=2, dim W=3이면 Hom_k(V,W)의 dimension은?",
      "3×2 matrix entries이다."
    ],
    "en": [
      "For finite-dimensional \\(k\\)-vector spaces \\(V,W\\) with \\(\\dim V=2\\) and \\(\\dim W=3\\), what is \\(\\dim\\operatorname{Hom}_k(V,W)\\)?",
      "Count the entries of a \\(3\\times2\\) matrix."
    ]
  },
  "depth.enriched.q09": {
    "source": [
      "preadditive category의 biproduct가 있으면 f:A→C와 g:B→C에서 induced A⊕B→C의 formula는?",
      "biproduct projection과 additivity로 restriction을 맞춘다.",
      "fπ_A+gπ_B",
      "fπ_A−gπ_B 항상",
      "zero 항상"
    ],
    "en": [
      "In a preadditive category with the biproduct \\(A\\oplus B\\), what is the formula for the induced map \\(A\\oplus B\\to C\\) from \\(f:A\\to C\\) and \\(g:B\\to C\\)?",
      "Use the biproduct projections and additivity to obtain the required restrictions.",
      "\\(f\\pi_A+g\\pi_B\\)",
      "Always \\(f\\pi_A-g\\pi_B\\)",
      "Always zero"
    ]
  },
  "depth.enriched.q10": {
    "source": [
      "one-object k-linear category의 endomorphism object는?",
      "composition이 associative multiplication이다.",
      "unital associative k-algebra",
      "항상 field",
      "항상 commutative algebra"
    ],
    "en": [
      "What is the endomorphism object of a one-object \\(k\\)-linear category?",
      "Composition is an associative multiplication.",
      "A unital associative \\(k\\)-algebra",
      "Always a field",
      "Always a commutative algebra"
    ]
  },
  "depth.factorization.q01": {
    "source": [
      "morphism i가 p에 대한 left lifting property를 갖는다는 뜻은?",
      "두 triangles를 commute시키는 lift가 존재한다.",
      "모든 commutative square with i left and p right에 diagonal filler 존재",
      "모든 square가 pullback",
      "i와 p가 항상 inverse"
    ],
    "en": [
      "What does it mean for a morphism \\(i\\) to have the left lifting property with respect to \\(p\\)?",
      "There exists a lift making both triangles commute.",
      "Every commutative square with \\(i\\) on the left and \\(p\\) on the right has a diagonal filler.",
      "Every square is a pullback.",
      "The morphisms \\(i\\) and \\(p\\) are always inverses."
    ]
  },
  "depth.factorization.q02": {
    "source": [
      "weak factorization system (L,R)의 orthogonality 조건은?",
      "mutual lifting properties이다.",
      "L=LLP(R), R=RLP(L)",
      "L과 R이 항상 disjoint",
      "L=R=all maps 반드시"
    ],
    "en": [
      "What is the orthogonality condition for a weak factorization system \\((L,R)\\)?",
      "It consists of mutual lifting properties.",
      "\\(L=\\operatorname{LLP}(R),\\ R=\\operatorname{RLP}(L)\\)",
      "\\(L\\) and \\(R\\) are always disjoint.",
      "Necessarily \\(L=R=\\text{all maps}\\)."
    ]
  },
  "depth.factorization.q03": {
    "source": [
      "weak factorization system의 factorization axiom은?",
      "left class 다음 right class로 분해한다.",
      "모든 f=p∘i with i∈L,p∈R",
      "모든 f가 identity",
      "모든 f가 monomorphism"
    ],
    "en": [
      "What is the factorization axiom of a weak factorization system?",
      "Factor a morphism as a map in the left class followed by one in the right class.",
      "Every \\(f\\) factors as \\(f=p\\circ i\\) with \\(i\\in L,\\ p\\in R\\).",
      "Every \\(f\\) is an identity.",
      "Every \\(f\\) is a monomorphism."
    ]
  },
  "depth.factorization.q04": {
    "source": [
      "model category의 세 distinguished morphism classes는?",
      "homotopy theory를 위한 세 종류이다.",
      "weak equivalences, cofibrations, fibrations",
      "monos, epis, identities만",
      "all maps, empty maps, constants"
    ],
    "en": [
      "What are the three distinguished classes of morphisms in a model category?",
      "These are the three kinds of morphisms used for homotopy theory.",
      "Weak equivalences, cofibrations, and fibrations",
      "Only monomorphisms, epimorphisms, and identities",
      "All maps, empty maps, and constant maps"
    ]
  },
  "depth.factorization.q05": {
    "source": [
      "weak equivalences의 two-out-of-three property는?",
      "세 morphisms 사이의 closure property이다.",
      "f,g,gf 중 두 개가 weak equivalence이면 나머지도",
      "하나만 그러면 모두",
      "합성은 항상 zero"
    ],
    "en": [
      "What is the two-out-of-three property for weak equivalences?",
      "It is a closure property relating three morphisms.",
      "If two of \\(f,g,gf\\) are weak equivalences, then so is the third.",
      "If just one is a weak equivalence, then all are.",
      "The composite is always zero."
    ]
  },
  "depth.factorization.q06": {
    "source": [
      "model category의 trivial cofibration은 어떤 morphism에 대해 LLP를 갖는가?",
      "model lifting axiom이다.",
      "모든 fibrations",
      "모든 cofibrations",
      "모든 maps 반드시"
    ],
    "en": [
      "With respect to which morphisms does a trivial cofibration in a model category have the left lifting property?",
      "This is the lifting axiom for model categories.",
      "All fibrations",
      "All cofibrations",
      "Necessarily all maps"
    ]
  },
  "depth.factorization.q07": {
    "source": [
      "isomorphism i는 임의 p에 대한 LLP를 갖는가?",
      "i⁻¹을 이용해 filler를 만든다.",
      "그렇다",
      "아니다",
      "p도 iso일 때만"
    ],
    "en": [
      "Does an isomorphism \\(i\\) have the left lifting property with respect to an arbitrary \\(p\\)?",
      "Use \\(i^{-1}\\) to construct a filler.",
      "Yes",
      "No",
      "Only if \\(p\\) is also an isomorphism"
    ]
  },
  "depth.factorization.q08": {
    "source": [
      "identity map은 weak equivalence인가?",
      "isomorphisms는 weak equivalences이다.",
      "그렇다",
      "아니다",
      "nonempty objects만"
    ],
    "en": [
      "Is an identity map a weak equivalence?",
      "Isomorphisms are weak equivalences.",
      "Yes",
      "No",
      "Only for nonempty objects"
    ]
  },
  "depth.factorization.q09": {
    "source": [
      "model category에서 f=p i이고 f,i가 weak equivalences라면 p는?",
      "two-out-of-three이다.",
      "weak equivalence",
      "항상 non-weak-equivalence",
      "판정 불가능"
    ],
    "en": [
      "In a model category, if \\(f=pi\\) and \\(f,i\\) are weak equivalences, what is true of \\(p\\)?",
      "Apply the two-out-of-three property.",
      "It is a weak equivalence.",
      "It is never a weak equivalence.",
      "It cannot be determined."
    ]
  },
  "depth.factorization.q10": {
    "source": [
      "trivial fibration의 두 defining class는?",
      "두 class의 교집합이다.",
      "fibration과 weak equivalence",
      "cofibration과 fibration만",
      "monomorphism과 epimorphism"
    ],
    "en": [
      "Which two classes define a trivial fibration?",
      "It is the intersection of two classes.",
      "Fibrations and weak equivalences",
      "Only cofibrations and fibrations",
      "Monomorphisms and epimorphisms"
    ]
  },
  "depth.reedy.q01": {
    "source": [
      "Reedy category의 degree function은 objects를 어디로 보내는가?",
      "direct와 inverse maps의 방향을 제어한다.",
      "nonnegative integers",
      "arbitrary field",
      "morphisms only"
    ],
    "en": [
      "Where does the degree function of a Reedy category send objects?",
      "It controls the directions of direct and inverse morphisms.",
      "Nonnegative integers",
      "An arbitrary field",
      "Only morphisms"
    ]
  },
  "depth.reedy.q02": {
    "source": [
      "nonidentity direct morphism의 degree 변화는?",
      "Reedy direct subcategory의 정의이다.",
      "strict increase",
      "strict decrease",
      "항상 동일"
    ],
    "en": [
      "How does the degree change along a nonidentity direct morphism?",
      "This is part of the definition of the Reedy direct subcategory.",
      "It strictly increases.",
      "It strictly decreases.",
      "It always stays the same."
    ]
  },
  "depth.reedy.q03": {
    "source": [
      "nonidentity inverse morphism의 degree 변화는?",
      "inverse subcategory의 정의이다.",
      "strict decrease",
      "strict increase",
      "항상 동일"
    ],
    "en": [
      "How does the degree change along a nonidentity inverse morphism?",
      "This is part of the definition of the inverse subcategory.",
      "It strictly decreases.",
      "It strictly increases.",
      "It always stays the same."
    ]
  },
  "depth.reedy.q04": {
    "source": [
      "Reedy factorization의 순서는?",
      "각 morphism의 unique factorization이다.",
      "inverse morphism 다음 direct morphism",
      "두 arbitrary direct maps",
      "항상 두 isomorphisms"
    ],
    "en": [
      "What is the order of the factors in a Reedy factorization?",
      "Each morphism has a unique factorization.",
      "An inverse morphism followed by a direct morphism",
      "Two arbitrary direct morphisms",
      "Always two isomorphisms"
    ]
  },
  "depth.reedy.q05": {
    "source": [
      "simplex category Δ에서 injective order-preserving maps는?",
      "ordinal dimension을 증가시킨다.",
      "direct morphisms",
      "inverse morphisms",
      "항상 isomorphisms"
    ],
    "en": [
      "What are the injective order-preserving maps in the simplex category \\(\\Delta\\)?",
      "They increase ordinal dimension.",
      "Direct morphisms",
      "Inverse morphisms",
      "Always isomorphisms"
    ]
  },
  "depth.reedy.q06": {
    "source": [
      "Δ에서 surjective order-preserving maps는?",
      "ordinal dimension을 감소시킨다.",
      "inverse morphisms",
      "direct morphisms",
      "항상 injective"
    ],
    "en": [
      "What are the surjective order-preserving maps in \\(\\Delta\\)?",
      "They decrease ordinal dimension.",
      "Inverse morphisms",
      "Direct morphisms",
      "Always injective"
    ]
  },
  "depth.reedy.q07": {
    "source": [
      "Δ의 [2]→[1], 0↦0,1↦0,2↦1은?",
      "order-preserving surjection이다.",
      "inverse morphism",
      "direct nonidentity",
      "identity"
    ],
    "en": [
      "What kind of morphism in \\(\\Delta\\) is \\([2]\\to[1]\\), given by \\(0\\mapsto0,\\ 1\\mapsto0,\\ 2\\mapsto1\\)?",
      "It is an order-preserving surjection.",
      "An inverse morphism",
      "A nonidentity direct morphism",
      "An identity"
    ]
  },
  "depth.reedy.q08": {
    "source": [
      "Δ의 [0]→[3]인 모든 maps는?",
      "singleton에서 가는 map은 injective이다.",
      "direct",
      "inverse nonidentity",
      "nonexistent"
    ],
    "en": [
      "What kind of morphisms are all maps \\([0]\\to[3]\\) in \\(\\Delta\\)?",
      "A map from a singleton is injective.",
      "Direct",
      "Nonidentity inverse",
      "Nonexistent"
    ]
  },
  "depth.reedy.q09": {
    "source": [
      "Δ의 [2]→[3]에서 images가 1,1,3이면 Reedy factorization의 intermediate ordinal은?",
      "image에 두 점이 있어 surjection to [1] 뒤 injection이다.",
      "[1]",
      "[2]",
      "[3]"
    ],
    "en": [
      "For a map \\([2]\\to[3]\\) in \\(\\Delta\\) with images \\(1,1,3\\), what is the intermediate ordinal in its Reedy factorization?",
      "The image has two elements, so a surjection onto \\([1]\\) is followed by an injection.",
      "\\([1]\\)",
      "\\([2]\\)",
      "\\([3]\\)"
    ]
  },
  "depth.reedy.q10": {
    "source": [
      "Reedy category의 degree-zero object에서 nonidentity inverse map이 출발할 수 있는가?",
      "degree가 음수가 될 수 없다.",
      "아니다",
      "그렇다",
      "항상 유일하게 존재"
    ],
    "en": [
      "Can a nonidentity inverse morphism have a degree-zero object as its source in a Reedy category?",
      "The degree cannot be negative.",
      "No",
      "Yes",
      "There is always exactly one."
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
  }
});
