// Authored English translations of core differential geometry, differential topology and duality.
'use strict';
MA.quizEnglish.register({
  "dg.curves.arclength": {
    "source": [
      "regular curve γ의 arc length parameter s에 대한 속력은?",
      "arc length parameter에서는 ‖dγ/ds‖=1이다."
    ],
    "en": [
      "What is the speed of a regular curve \\(\\gamma\\) with respect to its arc-length parameter \\(s\\)?",
      "With arc-length parametrization, \\(\\|d\\gamma/ds\\|=1\\)."
    ]
  },
  "dg.curves.circle": {
    "source": [
      "반지름 4인 유클리드 원의 곡률은?",
      "원의 곡률은 반지름의 역수이다."
    ],
    "en": [
      "What is the curvature of a Euclidean circle of radius four?",
      "The curvature of a circle is the reciprocal of its radius."
    ]
  },
  "dg.curves.straight": {
    "source": [
      "연결 구간에서 unit-speed curve γ의 곡률이 항등적으로 0이면?",
      "γ″=0이므로 γ′는 일정하다.",
      "직선 위에 놓인다",
      "반드시 닫힌 곡선이다",
      "반드시 원 위에 놓인다"
    ],
    "en": [
      "If a unit-speed curve \\(\\gamma\\) on a connected interval has identically zero curvature, what follows?",
      "Since \\(\\gamma''=0\\), the velocity \\(\\gamma'\\) is constant.",
      "It lies on a straight line.",
      "It must be a closed curve.",
      "It must lie on a circle."
    ]
  },
  "dg.curves.length": {
    "source": [
      "γ(t)=(3t,4t), 0≤t≤2의 길이는?",
      "속력 5를 길이 2의 구간에서 적분한다."
    ],
    "en": [
      "What is the length of \\(\\gamma(t)=(3t,4t)\\), for \\(0\\le t\\le2\\)?",
      "Integrate the constant speed \\(5\\) over an interval of length \\(2\\)."
    ]
  },
  "dg.curves.torsion": {
    "source": [
      "곡률이 양수인 평면 내 공간곡선의 torsion은?",
      "binormal이 일정하므로 Frenet–Serret 공식에서 torsion이 0이다."
    ],
    "en": [
      "What is the torsion of a space curve lying in a plane and having positive curvature?",
      "The binormal is constant, so torsion is zero by the Frenet–Serret formulas."
    ]
  },
  "dg.curves.invariant": {
    "source": [
      "regular plane curve의 unsigned curvature에 대해 옳은 것은?",
      "κ=|det(γ′,γ″)|/‖γ′‖³에서 parameter 변화의 인자가 상쇄된다.",
      "regular reparametrization으로 변하지 않는다 (대응하는 점에서)",
      "parameter를 두 배 빠르게 하면 두 배가 된다",
      "항상 속력과 같다"
    ],
    "en": [
      "Which statement about the unsigned curvature of a regular plane curve is correct?",
      "In \\(\\kappa=|\\det(\\gamma',\\gamma'')|/\\|\\gamma'\\|^3\\), the reparametrization factors cancel.",
      "It is invariant under regular reparametrization at corresponding points.",
      "It doubles when the parameter runs twice as fast.",
      "It is always equal to the speed."
    ]
  },
  "dg.curves.helix": {
    "source": [
      "γ(t)=(cos t,sin t,t)의 곡률은?",
      "‖γ′×γ″‖=√2, ‖γ′‖³=2√2이므로 1/2이다."
    ],
    "en": [
      "What is the curvature of the helix \\(\\gamma(t)=(\\cos t,\\sin t,t)\\)?",
      "Since \\(\\|\\gamma'\\times\\gamma''\\|=\\sqrt2\\) and \\(\\|\\gamma'\\|^3=2\\sqrt2\\), the curvature is \\(1/2\\)."
    ]
  },
  "dg.curves.frenet": {
    "source": [
      "양의 곡률인 unit-speed space curve의 Frenet frame에서 T′는?",
      "곡률은 ‖T′‖이고 N=T′/κ이다.",
      "κN",
      "τB",
      "κT"
    ],
    "en": [
      "In the Frenet frame of a unit-speed space curve of positive curvature, what is \\(T'\\)?",
      "The curvature is \\(\\|T'\\|\\), and \\(N=T'/\\kappa\\).",
      "\\(\\kappa N\\)",
      "\\(\\tau B\\)",
      "\\(\\kappa T\\)"
    ]
  },
  "dg.curvature.gauss": {
    "source": [
      "ℝ³의 regular surface에서 주곡률 k₁,k₂로 표현한 Gaussian curvature는?",
      "shape operator의 determinant이다.",
      "k₁k₂",
      "k₁+k₂",
      "(k₁+k₂)/2"
    ],
    "en": [
      "What is the Gaussian curvature of a regular surface in \\(\\mathbb R^3\\) in terms of its principal curvatures \\(k_1,k_2\\)?",
      "It is the determinant of the shape operator.",
      "\\(k_1k_2\\)",
      "\\(k_1+k_2\\)",
      "\\((k_1+k_2)/2\\)"
    ]
  },
  "dg.curvature.mean": {
    "source": [
      "평균곡률을 주곡률의 산술평균으로 정의할 때 그 공식은?",
      "shape operator의 trace의 절반이다.",
      "(k₁+k₂)/2",
      "k₁k₂",
      "k₁−k₂"
    ],
    "en": [
      "What is the formula for mean curvature, defined as the arithmetic mean of the principal curvatures?",
      "It is half the trace of the shape operator.",
      "\\((k_1+k_2)/2\\)",
      "\\(k_1k_2\\)",
      "\\(k_1-k_2\\)"
    ]
  },
  "dg.curvature.sphere": {
    "source": [
      "반지름 3인 표준 구면의 Gaussian curvature는?",
      "두 주곡률의 크기가 1/3이고 같은 부호이다."
    ],
    "en": [
      "What is the Gaussian curvature of the standard sphere of radius three?",
      "Both principal curvatures have magnitude \\(1/3\\) and the same sign."
    ]
  },
  "dg.curvature.cylinder": {
    "source": [
      "유클리드 원기둥의 Gaussian curvature는?",
      "축 방향 주곡률이 0이다."
    ],
    "en": [
      "What is the Gaussian curvature of a Euclidean circular cylinder?",
      "The principal curvature in the axial direction is zero."
    ]
  },
  "dg.curvature.saddle": {
    "source": [
      "두 주곡률이 2와 −3이면 Gaussian curvature는?",
      "두 주곡률의 곱이다."
    ],
    "en": [
      "If the principal curvatures are \\(2\\) and \\(-3\\), what is the Gaussian curvature?",
      "Multiply the two principal curvatures."
    ]
  },
  "dg.curvature.minimal": {
    "source": [
      "평균곡률이 0인 ℝ³의 regular surface에서 Gaussian curvature는?",
      "k₂=−k₁이므로 K=−k₁²이다.",
      "항상 0 이하이다",
      "항상 양수이다",
      "항상 0이다"
    ],
    "en": [
      "For a regular surface in \\(\\mathbb R^3\\) with zero mean curvature, what is true of the Gaussian curvature?",
      "Since \\(k_2=-k_1\\), we have \\(K=-k_1^2\\).",
      "It is always nonpositive.",
      "It is always positive.",
      "It is always zero."
    ]
  },
  "dg.curvature.egregium": {
    "source": [
      "Gauss의 Theorema Egregium에 따르면 Gaussian curvature는?",
      "Gaussian curvature는 intrinsic invariant이다.",
      "first fundamental form으로 결정된다",
      "embedding에만 의존한다",
      "normal 방향을 바꾸면 부호가 바뀐다"
    ],
    "en": [
      "According to Gauss's Theorema Egregium, what is true of Gaussian curvature?",
      "Gaussian curvature is an intrinsic invariant.",
      "It is determined by the first fundamental form.",
      "It depends only on the embedding.",
      "It changes sign when the normal is reversed."
    ]
  },
  "dg.curvature.normal": {
    "source": [
      "surface의 unit normal 방향을 반대로 바꾸면 Gaussian curvature와 평균곡률은?",
      "shape operator의 두 고유값이 모두 부호를 바꾼다.",
      "Gaussian curvature는 같고 평균곡률의 부호는 반대이다",
      "둘 다 부호가 반대이다",
      "둘 다 반드시 같다"
    ],
    "en": [
      "What happens to the Gaussian and mean curvatures when a surface's unit normal is reversed?",
      "Both eigenvalues of the shape operator change sign.",
      "Gaussian curvature is unchanged, and mean curvature changes sign.",
      "Both change sign.",
      "Both necessarily remain unchanged."
    ]
  },
  "dg.curvature.shape": {
    "source": [
      "surface shape operator가 diag(−1,4)인 orthonormal basis에서 Gaussian curvature는?",
      "det shape operator이다."
    ],
    "en": [
      "What is the Gaussian curvature if the shape operator is represented by \\(\\operatorname{diag}(-1,4)\\) in an orthonormal basis?",
      "Take the determinant of the shape operator."
    ]
  },
  "dg.curvature.mean-num": {
    "source": [
      "주곡률이 3,7이면 평균곡률은?",
      "두 주곡률의 산술평균이다."
    ],
    "en": [
      "If the principal curvatures are \\(3,7\\), what is the mean curvature?",
      "Take the arithmetic mean of the two principal curvatures."
    ]
  },
  "dg.curvature.umbilic": {
    "source": [
      "umbilic point의 두 주곡률에 대해?",
      "shape operator가 scalar multiple of identity이다.",
      "같다",
      "반드시 반대 부호",
      "반드시 둘 다 0"
    ],
    "en": [
      "What is true of the two principal curvatures at an umbilic point?",
      "The shape operator is a scalar multiple of the identity.",
      "They are equal.",
      "They necessarily have opposite signs.",
      "They are both necessarily zero."
    ]
  },
  "dg.curvature.flat": {
    "source": [
      "plane과 circular cylinder의 local intrinsic geometry 관계는?",
      "cylinder를 국소적으로 평면에 펼칠 수 있다.",
      "둘 다 locally Euclidean",
      "Gaussian curvature가 서로 다름",
      "cylinder의 Gaussian curvature는 양수"
    ],
    "en": [
      "How are the local intrinsic geometries of a plane and a circular cylinder related?",
      "The cylinder can be unrolled locally onto a plane.",
      "Both are locally Euclidean.",
      "Their Gaussian curvatures differ.",
      "The cylinder has positive Gaussian curvature."
    ]
  },
  "dg.curvature.metric-scale": {
    "source": [
      "2차원 Riemannian metric g를 9g로 바꾸면 Gaussian curvature는 원래의 몇 배인가?",
      "상수 scaling에서 sectional curvature는 역비례한다."
    ],
    "en": [
      "If a two-dimensional Riemannian metric \\(g\\) is replaced by \\(9g\\), by what factor does Gaussian curvature change?",
      "Sectional curvature scales inversely under constant scaling of the metric."
    ]
  },
  "dg.metric.positive": {
    "source": [
      "Riemannian metric g의 각 점에서의 성질은?",
      "g는 smooth하게 변하는 내적이다.",
      "접공간 위 양의 정부호 대칭 이중선형형식",
      "반대칭 이중선형형식",
      "항상 퇴화한 형식"
    ],
    "en": [
      "What property does a Riemannian metric \\(g\\) have at each point?",
      "A Riemannian metric is a smoothly varying inner product.",
      "A positive-definite symmetric bilinear form on the tangent space",
      "An alternating bilinear form",
      "An always degenerate form"
    ]
  },
  "dg.metric.length": {
    "source": [
      "Riemannian metric g에서 조각별 smooth curve γ의 길이 공식은?",
      "접벡터 속력의 적분으로 정의한다.",
      "∫√g(γ′,γ′)dt",
      "∫g(γ′,γ′)dt 항상",
      "∫g(γ,γ)dt"
    ],
    "en": [
      "What is the length formula for a piecewise smooth curve \\(\\gamma\\) with respect to a Riemannian metric \\(g\\)?",
      "Length is defined as the integral of the speed of the tangent vector.",
      "\\(\\int\\sqrt{g(\\gamma',\\gamma')}\\,dt\\)",
      "Always \\(\\int g(\\gamma',\\gamma')\\,dt\\)",
      "\\(\\int g(\\gamma,\\gamma)\\,dt\\)"
    ]
  },
  "dg.metric.metric-scale": {
    "source": [
      "Riemannian metric g를 4g로 바꾸면 같은 곡선의 길이는 몇 배가 되는가?",
      "속력이 √4=2배가 된다."
    ],
    "en": [
      "If the Riemannian metric \\(g\\) is replaced by \\(4g\\), by what factor does the length of the same curve change?",
      "Its speed is multiplied by \\(\\sqrt4=2\\)."
    ]
  },
  "dg.metric.connection": {
    "source": [
      "Levi–Civita connection을 유일하게 정하는 두 성질은?",
      "Riemannian geometry의 기본정리이다.",
      "metric compatibility와 torsion-free",
      "flatness와 torsion-free",
      "metric compatibility와 flatness"
    ],
    "en": [
      "Which two properties uniquely determine the Levi–Civita connection?",
      "This is the fundamental theorem of Riemannian geometry.",
      "Metric compatibility and vanishing torsion",
      "Flatness and vanishing torsion",
      "Metric compatibility and flatness"
    ]
  },
  "dg.metric.geodesic": {
    "source": [
      "affine parameter를 가진 geodesic γ의 방정식은?",
      "속도벡터가 곡선을 따라 parallel하다.",
      "∇_γ′γ′=0",
      "γ′=0 항상",
      "곡률 텐서가 0 항상"
    ],
    "en": [
      "What is the equation of a geodesic \\(\\gamma\\) with an affine parameter?",
      "The velocity vector is parallel along the curve.",
      "\\(\\nabla_{\\gamma'}\\gamma'=0\\)",
      "Always \\(\\gamma'=0\\)",
      "The curvature tensor always vanishes."
    ]
  },
  "dg.metric.speed": {
    "source": [
      "Levi–Civita connection의 geodesic에서 속력은?",
      "metric compatibility로 d/dt g(γ′,γ′)=2g(∇_γ′γ′,γ′)=0이다.",
      "일정하다",
      "반드시 1이다",
      "반드시 증가한다"
    ],
    "en": [
      "What is true of the speed of a geodesic for the Levi–Civita connection?",
      "Metric compatibility gives \\(\\frac{d}{dt}g(\\gamma',\\gamma')=2g(\\nabla_{\\gamma'}\\gamma',\\gamma')=0\\).",
      "It is constant.",
      "It must be one.",
      "It must increase."
    ]
  },
  "dg.metric.sphere-geo": {
    "source": [
      "표준 round sphere의 비상수 geodesic의 궤적은?",
      "대원은 구면의 normal 방향 가속도를 가진다.",
      "대원 위에 놓인다",
      "항상 작은 위도 원이다",
      "항상 직선이다"
    ],
    "en": [
      "What is the image of a nonconstant geodesic on a standard round sphere?",
      "A great circle has acceleration normal to the sphere.",
      "It lies on a great circle.",
      "It always lies on a small circle of latitude.",
      "It is always a straight line."
    ]
  },
  "dg.metric.local": {
    "source": [
      "geodesic과 길이 최소화의 관계로 옳은 것은?",
      "normal neighborhood에서 최소화가 성립하지만 cut locus 이후에는 실패할 수 있다.",
      "충분히 짧은 geodesic segment는 길이를 최소화한다",
      "모든 geodesic segment는 전역 최소이다",
      "geodesic은 절대로 길이를 최소화하지 않는다"
    ],
    "en": [
      "Which statement correctly relates geodesics and length minimization?",
      "Minimization holds in a normal neighborhood but can fail beyond the cut locus.",
      "A sufficiently short geodesic segment minimizes length.",
      "Every geodesic segment is globally minimizing.",
      "Geodesics never minimize length."
    ]
  },
  "dg.gaussbonnet.closed": {
    "source": [
      "경계 없는 compact oriented surface M의 Gauss–Bonnet 정리는?",
      "총 Gaussian curvature와 Euler characteristic을 연결한다.",
      "∫_M K dA=2πχ(M)",
      "∫_M K dA=χ(M)",
      "∫_M K dA=0 항상"
    ],
    "en": [
      "What is the Gauss–Bonnet formula for a compact oriented surface \\(M\\) without boundary?",
      "It relates total Gaussian curvature to Euler characteristic.",
      "\\(\\int_M K\\,dA=2\\pi\\chi(M)\\)",
      "\\(\\int_M K\\,dA=\\chi(M)\\)",
      "Always \\(\\int_M K\\,dA=0\\)"
    ]
  },
  "dg.gaussbonnet.sphere": {
    "source": [
      "표준 구면 S²의 총 Gaussian curvature를 π로 나눈 값은?",
      "χ(S²)=2이다."
    ],
    "en": [
      "What is the total Gaussian curvature of the standard sphere \\(S^2\\) divided by \\(\\pi\\)?",
      "\\(\\chi(S^2)=2\\)."
    ]
  },
  "dg.gaussbonnet.torus": {
    "source": [
      "임의의 Riemannian metric을 갖는 T²의 총 Gaussian curvature는?",
      "χ(T²)=0이다."
    ],
    "en": [
      "What is the total Gaussian curvature of \\(T^2\\) equipped with an arbitrary Riemannian metric?",
      "\\(\\chi(T^2)=0\\)."
    ]
  },
  "dg.gaussbonnet.genus": {
    "source": [
      "닫힌 연결 가향 genus 3 곡면의 총 Gaussian curvature를 π로 나눈 값은?",
      "χ=2−2·3=−4이므로 2χ=−8이다."
    ],
    "en": [
      "What is the total Gaussian curvature of a closed connected orientable surface of genus three, divided by \\(\\pi\\)?",
      "Since \\(\\chi=2-2\\cdot3=-4\\), we have \\(2\\chi=-8\\)."
    ]
  },
  "dg.gaussbonnet.positive": {
    "source": [
      "경계 없는 닫힌 연결 가향 곡면에서 K>0가 모든 점에서 성립하면 genus는?",
      "총곡률 양수이므로 χ>0, χ=2−2g에서 g=0이다."
    ],
    "en": [
      "If a closed connected orientable surface has \\(K>0\\) everywhere, what is its genus?",
      "Positive total curvature implies \\(\\chi>0\\). From \\(\\chi=2-2g\\), we obtain \\(g=0\\)."
    ]
  },
  "dg.gaussbonnet.negative": {
    "source": [
      "경계 없는 닫힌 연결 가향 곡면이 K<0를 모든 점에서 만족하면?",
      "총곡률 음수에서 χ<0이다.",
      "genus가 2 이상이다",
      "genus가 반드시 1이다",
      "genus가 반드시 0이다"
    ],
    "en": [
      "What follows if a closed connected orientable surface has \\(K<0\\) everywhere?",
      "Negative total curvature gives \\(\\chi<0\\).",
      "Its genus is at least two.",
      "Its genus must be one.",
      "Its genus must be zero."
    ]
  },
  "dg.gaussbonnet.flat": {
    "source": [
      "경계 없는 닫힌 연결 가향 곡면이 K=0인 metric을 가지면 genus는?",
      "Gauss–Bonnet으로 χ=0이다."
    ],
    "en": [
      "What is the genus of a closed connected orientable surface admitting a metric with \\(K=0\\) everywhere?",
      "By Gauss–Bonnet, \\(\\chi=0\\)."
    ]
  },
  "dg.gaussbonnet.triangle": {
    "source": [
      "단위 구면의 단순 geodesic triangle이 한 영역을 경계 짓고 내각이 α,β,γ이면 그 영역의 넓이는?",
      "K=1이고 geodesic curvature가 0인 경계에 Gauss–Bonnet을 적용한다.",
      "α+β+γ−π",
      "π−α−β−γ",
      "αβγ"
    ],
    "en": [
      "A simple geodesic triangle on the unit sphere bounds a region with interior angles \\(\\alpha,\\beta,\\gamma\\). What is the area of the region?",
      "Apply Gauss–Bonnet with \\(K=1\\) and zero geodesic curvature along the boundary edges.",
      "\\(\\alpha+\\beta+\\gamma-\\pi\\)",
      "\\(\\pi-\\alpha-\\beta-\\gamma\\)",
      "\\(\\alpha\\beta\\gamma\\)"
    ]
  },
  "dt.morse.critical": {
    "source": [
      "smooth real-valued function f의 임계점 p의 정의는?",
      "임계점은 differential이 영인 점이다.",
      "dfₚ=0",
      "f(p)=0",
      "f가 p 근방에서 상수"
    ],
    "en": [
      "What is the definition of a critical point \\(p\\) of a smooth real-valued function \\(f\\)?",
      "A critical point is a point at which the differential vanishes.",
      "\\(df_p=0\\)",
      "\\(f(p)=0\\)",
      "The function \\(f\\) is constant near \\(p\\)."
    ]
  },
  "dt.morse.nondegenerate": {
    "source": [
      "임계점 p가 nondegenerate라는 조건은?",
      "임계점에서 Hessian은 좌표 선택과 무관한 이차형식을 준다.",
      "p에서 Hessian이 비퇴화이다",
      "Hessian이 영행렬이다",
      "f(p)가 반드시 0이다"
    ],
    "en": [
      "When is a critical point \\(p\\) nondegenerate?",
      "At a critical point, the Hessian defines a quadratic form independent of the choice of coordinates.",
      "The Hessian at \\(p\\) is nondegenerate.",
      "The Hessian is the zero matrix.",
      "Necessarily \\(f(p)=0\\)."
    ]
  },
  "dt.morse.index": {
    "source": [
      "Morse 함수의 임계점에서 Hessian이 diag(−2,−1,3,4)이면 Morse index는?",
      "음의 고유값 개수이다."
    ],
    "en": [
      "At a critical point of a Morse function, the Hessian is \\(\\operatorname{diag}(-2,-1,3,4)\\). What is the Morse index?",
      "It is the number of negative eigenvalues."
    ]
  },
  "dt.morse.minimum": {
    "source": [
      "n차원 다양체의 nondegenerate local minimum의 Morse index는?",
      "Hessian이 양의 정부호이다."
    ],
    "en": [
      "What is the Morse index of a nondegenerate local minimum on an \\(n\\)-dimensional manifold?",
      "The Hessian is positive definite."
    ]
  },
  "dt.morse.maximum": {
    "source": [
      "5차원 다양체의 nondegenerate local maximum의 Morse index는?",
      "Hessian이 음의 정부호이다."
    ],
    "en": [
      "What is the Morse index of a nondegenerate local maximum on a five-dimensional manifold?",
      "The Hessian is negative definite."
    ]
  },
  "dt.morse.lemma": {
    "source": [
      "Morse lemma에서 index λ인 nondegenerate critical point의 local normal form은?",
      "적절한 smooth 좌표에서 정확히 이차형식으로 표현된다.",
      "f(p)−x₁²−…−xλ²+x_(λ+1)²+…+xₙ²",
      "f(p)+x₁³+…+xₙ³",
      "f(p) 항상"
    ],
    "en": [
      "In the Morse lemma, what is the local normal form at a nondegenerate critical point of index \\(\\lambda\\)?",
      "In suitable smooth coordinates the function is exactly quadratic, up to its value at the critical point.",
      "\\(f(p)-x_1^2-\\cdots-x_\\lambda^2+x_{\\lambda+1}^2+\\cdots+x_n^2\\)",
      "\\(f(p)+x_1^3+\\cdots+x_n^3\\)",
      "Always \\(f(p)\\)"
    ]
  },
  "dt.morse.height": {
    "source": [
      "표준 S²의 높이 함수 z의 Morse critical point 개수는?",
      "북극과 남극이며 각각 index 2와 0이다."
    ],
    "en": [
      "How many Morse critical points does the height function \\(z\\) on the standard sphere \\(S^2\\) have?",
      "The north and south poles have indices two and zero, respectively."
    ]
  },
  "dt.morse.euler": {
    "source": [
      "닫힌 compact manifold의 Morse 함수에서 index 0,1,2 임계점 수가 1,4,1이고 다른 index가 없으면 Euler characteristic은?",
      "임계점 개수의 교대합 1−4+1이다."
    ],
    "en": [
      "A Morse function on a closed compact manifold has \\(1,4,1\\) critical points of indices \\(0,1,2\\), respectively, and none of other indices. What is its Euler characteristic?",
      "Take the alternating sum \\(1-4+1\\)."
    ]
  },
  "dt.morse.torus": {
    "source": [
      "T²에서 f(θ,φ)=cos θ+2cos φ의 critical point 수는?",
      "sin θ=sin φ=0이다."
    ],
    "en": [
      "How many critical points does \\(f(\\theta,\\phi)=\\cos\\theta+2\\cos\\phi\\) on \\(T^2\\) have?",
      "The critical-point equations are \\(\\sin\\theta=\\sin\\phi=0\\)."
    ]
  },
  "dt.morse.saddle": {
    "source": [
      "f(x,y)=x²−y²의 원점 Morse index는?",
      "Hessian diag(2,−2)이다."
    ],
    "en": [
      "What is the Morse index of \\(f(x,y)=x^2-y^2\\) at the origin?",
      "The Hessian is \\(\\operatorname{diag}(2,-2)\\)."
    ]
  },
  "dt.morse.degenerate": {
    "source": [
      "f(x)=x⁴의 0은 nondegenerate critical point인가?",
      "f′(0)=f″(0)=0이다.",
      "아니다",
      "그렇다",
      "critical point가 아니다"
    ],
    "en": [
      "Is zero a nondegenerate critical point of \\(f(x)=x^4\\)?",
      "\\(f'(0)=f''(0)=0\\).",
      "No",
      "Yes",
      "Zero is not a critical point."
    ]
  },
  "dt.morse.weakineq": {
    "source": [
      "closed smooth manifold의 Morse 함수에서 index k 임계점 수 m_k와 rational Betti number b_k의 관계는?",
      "weak Morse inequalities이다.",
      "m_k≥b_k",
      "m_k≤b_k 항상",
      "m_k=b_k 항상"
    ],
    "en": [
      "For a Morse function on a closed smooth manifold, how are the number \\(m_k\\) of index-\\(k\\) critical points and the rational Betti number \\(b_k\\) related?",
      "This is the weak Morse inequality.",
      "\\(m_k\\ge b_k\\)",
      "Always \\(m_k\\le b_k\\)",
      "Always \\(m_k=b_k\\)"
    ]
  },
  "dt.morse.handle": {
    "source": [
      "닫힌 n차원 다양체 위의 모스 함수에서 두 정칙값 사이에 임계점이 단 하나 있고 그 지수가 λ이다. 낮은 정칙값에서 높은 정칙값으로 갈 때 하위수준집합의 호모토피 유형은 어떻게 변하는가?",
      "모스 이론의 세포 부착 정리에 따라 임계점의 지수와 같은 차원의 세포 하나를 붙인 공간과 호모토피 동치가 된다.",
      "λ-cell attachment",
      "항상 n-cell attachment",
      "항상 변화 없음"
    ],
    "en": [
      "A Morse function on a closed \\(n\\)-manifold has exactly one critical point between two regular values, and its index is \\(\\lambda\\). How does the homotopy type of the sublevel set change from the lower value to the higher one?",
      "By the Morse cell attachment theorem, the higher sublevel set is homotopy equivalent to the lower one with a single cell attached in the dimension given by the critical point’s index.",
      "Attachment of a \\(\\lambda\\)-cell",
      "Always attachment of an \\(n\\)-cell",
      "Always unchanged"
    ]
  },
  "dt.transverse.definition": {
    "source": [
      "smooth f:M→N이 embedded submanifold S⊆N에 transverse라는 조건은 f(p)∈S일 때?",
      "두 접공간의 합이 ambient tangent space를 생성한다.",
      "dfₚ(TₚM)+T_f(p)S=T_f(p)N",
      "dfₚ=0",
      "f(p)∉S 항상"
    ],
    "en": [
      "For a smooth map \\(f:M\\to N\\), what condition at each \\(p\\) with \\(f(p)\\in S\\) defines transversality to an embedded submanifold \\(S\\subseteq N\\)?",
      "The sum of the two tangent subspaces must span the ambient tangent space.",
      "\\(df_p(T_pM)+T_{f(p)}S=T_{f(p)}N\\)",
      "\\(df_p=0\\)",
      "Always \\(f(p)\\notin S\\)"
    ]
  },
  "dt.transverse.regular": {
    "source": [
      "한 점 {y}에 대한 transversality는 무엇과 동치인가?",
      "점의 접공간은 0이므로 df가 각 preimage에서 전사이어야 한다.",
      "y가 regular value이다",
      "y가 critical value이다",
      "f가 injective이다"
    ],
    "en": [
      "What is transversality to a singleton \\(\\{y\\}\\) equivalent to?",
      "The tangent space of a point is zero, so \\(df\\) must be surjective at every preimage point.",
      "The point \\(y\\) is a regular value.",
      "The point \\(y\\) is a critical value.",
      "The map \\(f\\) is injective."
    ]
  },
  "dt.transverse.codim": {
    "source": [
      "경계 없는 M⁷→N⁵의 smooth f가 codimension 2 embedded submanifold S에 transverse이고 f⁻¹(S)가 비어 있지 않으면 그 차원은?",
      "preimage theorem에 의해 codimension 2가 유지된다."
    ],
    "en": [
      "Let \\(f:M^7\\to N^5\\) be a smooth map between manifolds without boundary, transverse to an embedded submanifold \\(S\\) of codimension two. If \\(f^{-1}(S)\\) is nonempty, what is its dimension?",
      "By the transverse preimage theorem, the codimension remains two."
    ]
  },
  "dt.transverse.intersection": {
    "source": [
      "ℝ³ 안에서 서로 transverse하게 만나는 두 2차원 embedded submanifold의 교집합 차원은?",
      "dim A+dim B−dim ambient=2+2−3이다."
    ],
    "en": [
      "What is the dimension of the intersection of two two-dimensional embedded submanifolds meeting transversely in \\(\\mathbb R^3\\)?",
      "The dimension is \\(\\dim A+\\dim B-\\dim\\mathbb R^3=2+2-3\\)."
    ]
  },
  "dt.transverse.sard": {
    "source": [
      "smooth map f:M→N (경계 없는 second-countable manifolds)에 대한 Sard 정리의 결론은?",
      "Sard 정리는 임계점의 상에 관한 정리이다.",
      "critical values는 N에서 측도 0이다 (좌표에서)",
      "critical points는 M에서 항상 측도 0이다",
      "critical values는 반드시 공집합이다"
    ],
    "en": [
      "What is the conclusion of Sard's theorem for a smooth map \\(f:M\\to N\\) between second-countable manifolds without boundary?",
      "Sard's theorem concerns the images of critical points.",
      "The set of critical values has measure zero in local coordinates on \\(N\\).",
      "The set of critical points always has measure zero in \\(M\\).",
      "The set of critical values must be empty."
    ]
  },
  "dt.transverse.empty": {
    "source": [
      "f(M)∩S가 비어 있다면 f는 S에 transverse인가?",
      "검사할 preimage 점이 없으므로 조건이 공허하게 참이다.",
      "그렇다",
      "아니다",
      "f가 submersion일 때만 그렇다"
    ],
    "en": [
      "If \\(f(M)\\cap S=\\varnothing\\), is \\(f\\) transverse to \\(S\\)?",
      "There are no preimage points at which to check the condition, so it holds vacuously.",
      "Yes",
      "No",
      "Only when \\(f\\) is a submersion"
    ]
  },
  "dt.transverse.lowdim": {
    "source": [
      "경계 없는 dim M=1인 다양체에서 codimension 2 submanifold S로의 transverse preimage는?",
      "preimage codimension이 2이면 음의 차원은 불가능하다.",
      "공집합이다",
      "항상 1차원이다",
      "항상 두 점이다"
    ],
    "en": [
      "What is the transverse preimage of a codimension-two submanifold under a map from a one-dimensional manifold without boundary?",
      "A codimension-two preimage in dimension one would have negative dimension, which is impossible.",
      "It is empty.",
      "It is always one-dimensional.",
      "It always consists of two points."
    ]
  },
  "dt.transverse.surject": {
    "source": [
      "submersion f:M→N은 N의 모든 embedded submanifold에 transverse인가?",
      "df가 전사이므로 접공간 합 조건이 자동이다.",
      "그렇다",
      "아니다",
      "submanifold가 한 점일 때만 그렇다"
    ],
    "en": [
      "Is a submersion \\(f:M\\to N\\) transverse to every embedded submanifold of \\(N\\)?",
      "Surjectivity of \\(df\\) makes the tangent-space sum condition automatic.",
      "Yes",
      "No",
      "Only if the submanifold is a singleton"
    ]
  },
  "at.duality.pd": {
    "source": [
      "닫힌 연결 oriented n-manifold M의 정수계수 Poincaré duality는?",
      "fundamental class와 cap product를 취한다.",
      "Hᵏ(M;ℤ)≅H_(n−k)(M;ℤ)",
      "Hᵏ(M;ℤ)≅Hₖ(M;ℤ) 항상",
      "Hᵏ(M;ℤ)=0 항상"
    ],
    "en": [
      "What is integral Poincaré duality for a closed connected oriented \\(n\\)-manifold \\(M\\)?",
      "Take the cap product with the fundamental class.",
      "\\(H^k(M;\\mathbb Z)\\cong H_{n-k}(M;\\mathbb Z)\\)",
      "Always \\(H^k(M;\\mathbb Z)\\cong H_k(M;\\mathbb Z)\\)",
      "Always \\(H^k(M;\\mathbb Z)=0\\)"
    ]
  },
  "at.duality.top": {
    "source": [
      "닫힌 연결 oriented 5-manifold의 H₅(M;ℤ)는?",
      "H⁰(M;ℤ)≅ℤ에 Poincaré duality를 적용한다.",
      "ℤ",
      "0",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is \\(H_5(M;\\mathbb Z)\\) for a closed connected oriented five-manifold?",
      "Apply Poincaré duality to \\(H^0(M;\\mathbb Z)\\cong\\mathbb Z\\).",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.duality.odd": {
    "source": [
      "닫힌 connected oriented 3-manifold의 Euler characteristic은?",
      "유리계수 Betti 수가 b₀=b₃, b₁=b₂이므로 교대합은 0이다."
    ],
    "en": [
      "What is the Euler characteristic of a closed connected oriented three-manifold?",
      "The rational Betti numbers satisfy \\(b_0=b_3\\) and \\(b_1=b_2\\), so the alternating sum is zero."
    ]
  },
  "at.duality.surface": {
    "source": [
      "닫힌 연결 가향 genus 3 곡면의 정수계수 H₁의 자유 랭크는?",
      "b₀=b₂=1, χ=2−2g이므로 b₁=2g이다."
    ],
    "en": [
      "What is the free rank of integral \\(H_1\\) for a closed connected orientable surface of genus three?",
      "Since \\(b_0=b_2=1\\) and \\(\\chi=2-2g\\), we have \\(b_1=2g\\)."
    ]
  },
  "at.duality.betti": {
    "source": [
      "닫힌 연결 oriented 6-manifold에서 b₂=7이면 b₄는?",
      "유리계수 Poincaré duality에 의한 대칭성이다."
    ],
    "en": [
      "For a closed connected oriented six-manifold with \\(b_2=7\\), what is \\(b_4\\)?",
      "Use the symmetry of the rational Betti numbers given by Poincaré duality."
    ]
  },
  "at.duality.mod2": {
    "source": [
      "닫힌 연결 nonorientable n-manifold의 Hₙ(M;F₂)는?",
      "mod 2 계수에서는 orientation obstruction이 없다.",
      "F₂",
      "0 항상",
      "ℤ"
    ],
    "en": [
      "What is \\(H_n(M;\\mathbb F_2)\\) for a closed connected nonorientable \\(n\\)-manifold?",
      "There is no orientation obstruction with mod-two coefficients.",
      "\\(\\mathbb F_2\\)",
      "Always 0",
      "\\(\\mathbb Z\\)"
    ]
  },
  "at.duality.cap": {
    "source": [
      "Poincaré duality에서 Hᵏ(M;ℤ)→H_(n−k)(M;ℤ)를 주는 연산은?",
      "a↦[M]∩a이다 (cap product 표기 관례에 따름).",
      "fundamental class와 cap product",
      "cup product로 degree k+n을 생성",
      "boundary operator"
    ],
    "en": [
      "Which operation gives the Poincaré duality map \\(H^k(M;\\mathbb Z)\\to H_{n-k}(M;\\mathbb Z)\\)?",
      "It sends \\(a\\mapsto[M]\\cap a\\), according to the convention for cap product notation.",
      "Cap product with the fundamental class",
      "Cup product to obtain degree \\(k+n\\)",
      "The boundary operator"
    ]
  },
  "at.duality.boundary": {
    "source": [
      "compact connected oriented n-manifold M의 boundary가 비어 있지 않을 때 상대 fundamental class가 속하는 군은?",
      "Poincaré–Lefschetz duality에서는 상대 fundamental class를 사용한다.",
      "Hₙ(M,∂M;ℤ)",
      "H₀(∂M;ℤ)",
      "H_(n+1)(M;ℤ)"
    ],
    "en": [
      "For a compact connected oriented \\(n\\)-manifold \\(M\\) with nonempty boundary, which group contains the relative fundamental class?",
      "Poincaré–Lefschetz duality uses the relative fundamental class.",
      "\\(H_n(M,\\partial M;\\mathbb Z)\\)",
      "\\(H_0(\\partial M;\\mathbb Z)\\)",
      "\\(H_{n+1}(M;\\mathbb Z)\\)"
    ]
  },
  "at.duality.intersection": {
    "source": [
      "닫힌 연결 oriented 4-manifold에서 rational intersection form의 정의역은?",
      "cup product 후 fundamental class pairing이다.",
      "H²(M;ℚ)×H²(M;ℚ)",
      "H⁰×H¹",
      "H⁴×H⁴"
    ],
    "en": [
      "What is the domain of the rational intersection form of a closed connected oriented four-manifold \\(M\\)?",
      "Take the cup product and evaluate on the fundamental class.",
      "\\(H^2(M;\\mathbb Q)\\times H^2(M;\\mathbb Q)\\)",
      "\\(H^0\\times H^1\\)",
      "\\(H^4\\times H^4\\)"
    ]
  },
  "at.duality.odd-form": {
    "source": [
      "닫힌 oriented 6-manifold의 rational middle-dimensional intersection pairing은?",
      "degree 3 cup product의 부호는 −1이다.",
      "skew-symmetric",
      "항상 symmetric positive definite",
      "항상 zero"
    ],
    "en": [
      "What is true of the rational middle-dimensional intersection pairing of a closed oriented six-manifold?",
      "The sign for interchanging degree-three cup factors is \\(-1\\).",
      "It is skew-symmetric.",
      "It is always symmetric positive definite.",
      "It is always zero."
    ]
  },
  "at.duality.cp2": {
    "source": [
      "ℂP²의 complex orientation에서 intersection form의 signature는?",
      "H² generator의 square pairing이 1이다."
    ],
    "en": [
      "What is the signature of the intersection form of \\(\\mathbb CP^2\\) with its complex orientation?",
      "The square of a generator of \\(H^2\\) evaluates to \\(1\\) on the fundamental class."
    ]
  },
  "at.duality.euler4": {
    "source": [
      "닫힌 연결 oriented 4-manifold에서 rational b₁=2,b₂=5이면 χ는?",
      "1−2+5−2+1=3이다."
    ],
    "en": [
      "If a closed connected oriented four-manifold has rational Betti numbers \\(b_1=2,b_2=5\\), what is its Euler characteristic?",
      "\\(1-2+5-2+1=3\\)."
    ]
  },
  "at.duality.noncompact": {
    "source": [
      "경계가 없는 연결된 비콤팩트 유향 n차원 다양체 M에서 푸앵카레 쌍대성에 의해 보통 호몰로지 H_(n−k)(M)에 대응하는 코호몰로지는?",
      "콤팩트 지지 코호몰로지의 원소와 국소 유한 기본류의 캡곱을 취하면 보통 호몰로지의 원소를 얻는다.",
      "compactly supported H^k_c",
      "항상 보통 코호몰로지 H^k",
      "항상 축소 코호몰로지 H̃^k"
    ],
    "en": [
      "For a connected noncompact oriented \\(n\\)-manifold \\(M\\) without boundary, which cohomology corresponds to ordinary homology \\(H_{n-k}(M)\\) under Poincaré duality?",
      "Taking the cap product of a compactly supported class with the locally finite fundamental class gives an ordinary homology class.",
      "Compactly supported cohomology \\(H_c^k\\)",
      "Always ordinary \\(H^k\\)",
      "Always reduced \\(H^k\\)"
    ]
  }
});
