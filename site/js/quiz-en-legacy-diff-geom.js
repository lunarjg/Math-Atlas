// English presentation for earlier diff-geom questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ca-line.legacy-1": {
    "source": [
      "F=∇(x²+y)의 (0,0)에서 (2,1)까지의 일 적분은?",
      "퍼텐셜의 끝값과 시작값의 차가 5이다.",
      "5",
      "3",
      "1"
    ],
    "en": [
      "What is the work done by \\(\\mathbf F=\\nabla(x^2+y)\\) along a path from \\((0,0)\\) to \\((2,1)\\)?",
      "The potential at the end minus the potential at the start is \\(5\\).",
      "\\(5\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "ca-line.legacy-2": {
    "source": [
      "C가 (0,0)에서 (1,0)으로 가는 선분이고 F=(2,3)일 때 ∫C F·dr는?",
      "변위가 (1,0)이므로 힘과의 내적은 2이다.",
      "2",
      "3",
      "5"
    ],
    "en": [
      "Let \\(C\\) be the line segment from \\((0,0)\\) to \\((1,0)\\), and let \\(\\mathbf F=(2,3)\\). What is \\(\\int_C\\mathbf F\\cdot d\\mathbf r\\)?",
      "The displacement is \\((1,0)\\), whose dot product with \\(\\mathbf F\\) is \\(2\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "ca-line.legacy-3": {
    "source": [
      "벡터장의 일 적분에서 경로 방향을 반대로 하면?",
      "방향 반전은 dr의 방향을 바꾼다.",
      "적분 부호가 바뀐다",
      "적분값이 항상 같다",
      "적분값이 제곱된다"
    ],
    "en": [
      "What happens to the work integral of a vector field when the path's direction is reversed?",
      "Reversing the direction reverses \\(d\\mathbf r\\).",
      "Its sign changes.",
      "Its value always stays the same.",
      "Its value is squared."
    ]
  },
  "ca-line.legacy-4": {
    "source": [
      "단위원을 따라 상수 1을 호 길이로 적분하면?",
      "∫1 ds는 곡선 전체의 길이다.",
      "2π",
      "π",
      "0"
    ],
    "en": [
      "What is the arc-length integral of \\(1\\) along the unit circle?",
      "The integral \\(\\int 1\\,ds\\) is the total length of the curve.",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(0\\)"
    ]
  },
  "ca-line.legacy-5": {
    "source": [
      "F=(y,x)의 퍼텐셜 함수 하나는?",
      "xy의 기울기 벡터가 (y,x)이다.",
      "xy",
      "x²+y²",
      "x+y"
    ],
    "en": [
      "Which function is a potential for \\(\\mathbf F=(y,x)\\)?",
      "The gradient of \\(xy\\) is \\((y,x)\\).",
      "\\(xy\\)",
      "\\(x^2+y^2\\)",
      "\\(x+y\\)"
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
  }
});
