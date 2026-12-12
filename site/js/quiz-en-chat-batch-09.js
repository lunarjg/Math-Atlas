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
  }
});
