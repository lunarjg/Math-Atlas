// English presentation for earlier riemann-surfaces questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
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
  }
});
