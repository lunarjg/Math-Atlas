// English presentation for earlier alg-geom questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ag.affine.components": {
    "source": [
      "ℂ²에서 V(xy)의 irreducible components 개수는?",
      "두 좌표축이다."
    ],
    "en": [
      "How many irreducible components does \\(V(xy)\\subseteq\\mathbb C^2\\) have?",
      "They are the two coordinate axes."
    ]
  },
  "ag.affine.coordinate": {
    "source": [
      "평면에서 V(y−x²)의 coordinate ring은?",
      "y를 x²로 대입한다.",
      "k[x]와 동형",
      "k[x,y]와 동형",
      "k와 동형"
    ],
    "en": [
      "What is the coordinate ring of the plane curve \\(V(y-x^2)\\)?",
      "Substitute \\(x^2\\) for \\(y\\).",
      "Isomorphic to \\(k[x]\\).",
      "Isomorphic to \\(k[x,y]\\).",
      "Isomorphic to \\(k\\)."
    ]
  },
  "ag.affine.intersection": {
    "source": [
      "V(I)∩V(J)는?",
      "두 ideal의 방정식을 모두 만족한다.",
      "V(I+J)",
      "V(IJ) 항상",
      "V(I∩J) 항상"
    ],
    "en": [
      "What is \\(V(I)\\cap V(J)\\)?",
      "The equations of both ideals must hold.",
      "\\(V(I+J)\\)",
      "\\(V(IJ)\\) always",
      "\\(V(I\\cap J)\\) always"
    ]
  },
  "ag.affine.irreducible": {
    "source": [
      "비어 있지 않은 affine algebraic set X의 irreducibility와 동치인 것은?",
      "좌표환이 integral domain인 조건이다.",
      "I(X)가 prime",
      "I(X)가 항상 maximal",
      "I(X)가 항상 영 ideal"
    ],
    "en": [
      "What is equivalent to irreducibility of a nonempty affine algebraic set \\(X\\)?",
      "Its coordinate ring must be an integral domain.",
      "\\(I(X)\\) is prime.",
      "\\(I(X)\\) is always maximal.",
      "\\(I(X)\\) is always the zero ideal."
    ]
  },
  "ag.affine.max": {
    "source": [
      "대수적으로 닫힌 k에서 k[x,y]의 maximal ideal은?",
      "weak Nullstellensatz이다.",
      "(x−a,y−b) 형태",
      "항상 (0)",
      "항상 (x)"
    ],
    "en": [
      "What is the form of a maximal ideal of \\(k[x,y]\\) over an algebraically closed field \\(k\\)?",
      "This is the weak Nullstellensatz.",
      "\\((x-a,y-b)\\)",
      "Always \\((0)\\)",
      "Always \\((x)\\)"
    ]
  },
  "ag.affine.null": {
    "source": [
      "대수적으로 닫힌 k에서 strong Nullstellensatz는?",
      "vanishing ideal은 radical이다.",
      "I(V(I))=√I",
      "I(V(I))=I 항상",
      "I(V(I))=k[x] 항상"
    ],
    "en": [
      "What does the strong Nullstellensatz say over an algebraically closed field \\(k\\)?",
      "A vanishing ideal is radical.",
      "\\(I(V(I))=\\sqrt I\\)",
      "\\(I(V(I))=I\\) always",
      "\\(I(V(I))=k[x]\\) always"
    ]
  },
  "ag.affine.points": {
    "source": [
      "ℂ에서 V(x²−1)의 원소 수는?",
      "근은 ±1이다."
    ],
    "en": [
      "How many elements does \\(V(x^2-1)\\subseteq\\mathbb C\\) have?",
      "The roots are \\(\\pm1\\)."
    ]
  },
  "ag.affine.radical": {
    "source": [
      "ℂ[x]에서 V((x²))와 V((x))는?",
      "zero set은 multiplicity를 무시한다.",
      "같다",
      "서로소",
      "첫 번째가 점 두 개"
    ],
    "en": [
      "How are \\(V((x^2))\\) and \\(V((x))\\) related in \\(\\mathbb C[x]\\)?",
      "Zero sets ignore multiplicity.",
      "They are equal.",
      "They are disjoint.",
      "The first has two points."
    ]
  },
  "ag.affine.union": {
    "source": [
      "affine algebraic sets V(I),V(J)의 합집합은?",
      "한쪽 ideal이 모두 소멸하는 점을 얻는다.",
      "V(IJ)",
      "V(I+J)",
      "V(0) 항상"
    ],
    "en": [
      "What is the union of affine algebraic sets \\(V(I),V(J)\\)?",
      "It consists of the points at which all polynomials of at least one of the two ideals vanish.",
      "\\(V(IJ)\\)",
      "\\(V(I+J)\\)",
      "\\(V(0)\\) always"
    ]
  },
  "ag.affine.zero": {
    "source": [
      "대수적으로 닫힌 field k에서 V(I)⊆k^n의 정의는?",
      "affine algebraic set의 정의이다.",
      "I의 모든 다항식이 동시에 0인 점들",
      "I의 다항식들의 집합",
      "I의 모든 unit"
    ],
    "en": [
      "Over an algebraically closed field \\(k\\), how is \\(V(I)\\subseteq k^n\\) defined?",
      "This is the definition of an affine algebraic set.",
      "Points at which every polynomial in \\(I\\) vanishes simultaneously.",
      "The set of polynomials in \\(I\\).",
      "All units of \\(I\\)."
    ]
  },
  "ag.tangent.affine": {
    "source": [
      "𝔸⁴_k의 k-rational point에서 tangent dimension은?",
      "local coordinates 네 개를 쓸 수 있다."
    ],
    "en": [
      "What is the tangent dimension at a \\(k\\)-rational point of \\(\\mathbb A_k^4\\)?",
      "There are four local coordinates."
    ]
  },
  "ag.tangent.cusp": {
    "source": [
      "ℂ²에서 y²−x³=0의 원점 tangent space 차원은?",
      "원점에서 모든 일차 편미분이 0이다."
    ],
    "en": [
      "What is the dimension of the tangent space at the origin of \\(y^2-x^3=0\\) in \\(\\mathbb C^2\\)?",
      "All first partial derivatives vanish at the origin."
    ]
  },
  "ag.tangent.jacobian": {
    "source": [
      "affine hypersurface f=0의 p에서 Zariski tangent space는?",
      "일차 미분 방정식으로 정의한다.",
      "df_p의 kernel",
      "df_p의 image",
      "f(p) 자체"
    ],
    "en": [
      "What is the Zariski tangent space at \\(p\\) of an affine hypersurface \\(f=0\\)?",
      "It is defined by the linearized equation.",
      "The kernel of \\(df_p\\).",
      "The image of \\(df_p\\).",
      "\\(f(p)\\) itself."
    ]
  },
  "ag.tangent.local": {
    "source": [
      "local ring (R,m,k)의 cotangent space는?",
      "일차 infinitesimal information이다.",
      "m/m²",
      "R/m",
      "m²/m³ 항상"
    ],
    "en": [
      "What is the cotangent space of a local ring \\((R,\\mathfrak m,k)\\)?",
      "It records first-order infinitesimal information.",
      "\\(\\mathfrak m/\\mathfrak m^2\\)",
      "\\(R/\\mathfrak m\\)",
      "\\(\\mathfrak m^2/\\mathfrak m^3\\) always"
    ]
  },
  "ag.tangent.node": {
    "source": [
      "ℂ²의 reduced curve xy=0 원점은?",
      "tangent dimension 2는 local dimension 1보다 크다.",
      "singular",
      "smooth",
      "curve 밖"
    ],
    "en": [
      "What type of point is the origin of the reduced curve \\(xy=0\\) in \\(\\mathbb C^2\\)?",
      "The tangent dimension \\(2\\) exceeds the local dimension \\(1\\).",
      "Singular.",
      "Smooth.",
      "Outside the curve."
    ]
  },
  "ag.tangent.plane": {
    "source": [
      "ℂ²에서 x²+y²=1의 (1,0)에서 tangent line 방정식은? (접벡터 좌표 u,v)",
      "df=2dx이다.",
      "u=0",
      "v=0",
      "u+v=1"
    ],
    "en": [
      "What is the tangent line to \\(x^2+y^2=1\\) in \\(\\mathbb C^2\\) at \\((1,0)\\), in tangent vector coordinates \\(u,v\\)?",
      "\\(df=2\\,dx\\).",
      "\\(u=0\\)",
      "\\(v=0\\)",
      "\\(u+v=1\\)"
    ]
  },
  "ag.tangent.regular": {
    "source": [
      "Noetherian local ring이 regular일 조건은?",
      "embedding dimension과 Krull dimension이 같다.",
      "dim_k m/m²=dim R",
      "m=0 항상",
      "dim R=0 항상"
    ],
    "en": [
      "When is a Noetherian local ring regular?",
      "The embedding dimension equals the Krull dimension.",
      "\\(\\dim_k\\mathfrak m/\\mathfrak m^2=\\dim R\\)",
      "\\(\\mathfrak m=0\\) always",
      "\\(\\dim R=0\\) always"
    ]
  },
  "ag.tangent.smooth": {
    "source": [
      "ℂ²에서 y−x²=0의 원점 tangent space 차원은?",
      "dy=0인 1차원 부분공간이다."
    ],
    "en": [
      "What is the tangent space dimension at the origin of \\(y-x^2=0\\) in \\(\\mathbb C^2\\)?",
      "It is the one-dimensional subspace defined by \\(dy=0\\)."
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
  }
});
