// Authored English translations of differential topology, characteristic classes and representation theory.
'use strict';
MA.quizEnglish.register({
  "dt.smooth.chart": {
    "source": [
      "경계 없는 n차원 smooth manifold의 좌표 chart의 상은?",
      "locally Euclidean 조건이다.",
      "ℝⁿ의 열린집합",
      "항상 ℝⁿ 전체",
      "유한집합"
    ],
    "en": [
      "What is the image of a coordinate chart of an \\(n\\)-dimensional smooth manifold without boundary?",
      "This is the locally Euclidean condition.",
      "An open subset of \\(\\mathbb R^n\\).",
      "All of \\(\\mathbb R^n\\) in every case.",
      "A finite set."
    ]
  },
  "dt.smooth.transition": {
    "source": [
      "smooth atlas의 두 chart가 겹칠 때 전이함수에 필요한 조건은?",
      "양방향 좌표 전이함수가 smooth해야 한다.",
      "smooth하다",
      "반드시 선형이다",
      "항등함수이다"
    ],
    "en": [
      "What condition must the transition maps satisfy when two charts in a smooth atlas overlap?",
      "The transition maps in both directions must be smooth.",
      "They are smooth.",
      "They must be linear.",
      "They are identity maps."
    ]
  },
  "dt.smooth.tangent": {
    "source": [
      "n차원 smooth manifold의 점 p에서 dim TₚM은?",
      "n개의 좌표방향이 기저를 이룬다.",
      "n",
      "2n",
      "n²"
    ],
    "en": [
      "What is \\(\\dim T_pM\\) at a point \\(p\\) of an \\(n\\)-dimensional smooth manifold?",
      "The \\(n\\) coordinate directions form a basis.",
      "\\(n\\)",
      "\\(2n\\)",
      "\\(n^2\\)"
    ]
  },
  "dt.smooth.product": {
    "source": [
      "3차원과 4차원 다양체의 곱의 차원은?",
      "곱 chart의 차원은 합이다."
    ],
    "en": [
      "What is the dimension of the product of a 3-dimensional manifold and a 4-dimensional manifold?",
      "The dimensions of the product charts add."
    ]
  },
  "dt.smooth.sphere": {
    "source": [
      "단위구 S⁴의 다양체 차원은?",
      "ℝ⁵에서 ‖x‖²=1의 regular level set이다."
    ],
    "en": [
      "What is the manifold dimension of the unit sphere \\(S^4\\)?",
      "It is the regular level set \\(\\lVert x\\rVert^2=1\\) in \\(\\mathbb R^5\\)."
    ]
  },
  "dt.smooth.rank": {
    "source": [
      "smooth f:Mᵐ→Nⁿ가 immersion이면 각 점에서?",
      "immersion은 미분의 단사성을 뜻한다.",
      "rank df=m",
      "rank df=n 항상",
      "df=0"
    ],
    "en": [
      "If a smooth map \\(f:M^m\\to N^n\\) is an immersion, what holds at each point?",
      "An immersion has an injective differential.",
      "\\(\\operatorname{rank}df=m\\)",
      "\\(\\operatorname{rank}df=n\\) always",
      "\\(df=0\\)"
    ]
  },
  "dt.smooth.submersion": {
    "source": [
      "경계 없는 M⁵,N² 사이 smooth f에서 y가 정칙값이고 f⁻¹(y)가 비어 있지 않으면 그 차원은?",
      "regular level set theorem으로 5−2=3이다."
    ],
    "en": [
      "Let \\(f:M^5\\to N^2\\) be a smooth map between manifolds without boundary. If \\(y\\) is a regular value and \\(f^{-1}(y)\\) is nonempty, what is the dimension of that preimage?",
      "The regular level set theorem gives \\(5-2=3\\)."
    ]
  },
  "dt.smooth.chain": {
    "source": [
      "smooth f:M→N, g:N→P의 합성에 대한 미분은?",
      "좌표의 chain rule이다.",
      "d(g∘f)ₚ=dg_f(p)∘dfₚ",
      "d(g∘f)ₚ=dfₚ+dgₚ",
      "d(g∘f)ₚ=0 항상"
    ],
    "en": [
      "What is the differential of the composition of smooth maps \\(f:M\\to N\\) and \\(g:N\\to P\\)?",
      "This is the chain rule in coordinates.",
      "\\(d(g\\circ f)_p=dg_{f(p)}\\circ df_p\\)",
      "\\(d(g\\circ f)_p=df_p+dg_p\\)",
      "\\(d(g\\circ f)_p=0\\) always"
    ]
  },
  "dt.forms.degree": {
    "source": [
      "p-form α와 q-form β의 wedge product의 차수는?",
      "외대수의 곱은 차수를 더한다.",
      "p+q",
      "pq",
      "p−q"
    ],
    "en": [
      "What is the degree of the wedge product of a \\(p\\)-form \\(\\alpha\\) and a \\(q\\)-form \\(\\beta\\)?",
      "Multiplication in the exterior algebra adds degrees.",
      "\\(p+q\\)",
      "\\(pq\\)",
      "\\(p-q\\)"
    ]
  },
  "dt.forms.swap": {
    "source": [
      "1-form α,β에 대해?",
      "graded commutativity이다.",
      "α∧β=−β∧α",
      "α∧β=β∧α 항상",
      "α∧β=0 항상"
    ],
    "en": [
      "Which identity holds for 1-forms \\(\\alpha,\\beta\\)?",
      "This is graded commutativity.",
      "\\(\\alpha\\wedge\\beta=-\\beta\\wedge\\alpha\\)",
      "\\(\\alpha\\wedge\\beta=\\beta\\wedge\\alpha\\) always",
      "\\(\\alpha\\wedge\\beta=0\\) always"
    ]
  },
  "dt.forms.d2": {
    "source": [
      "exterior derivative를 두 번 적용하면?",
      "혼합편미분 교환과 wedge의 반대칭성 때문이다.",
      "d²=0",
      "d²=id",
      "d²=d 항상"
    ],
    "en": [
      "What happens when the exterior derivative is applied twice?",
      "This follows from equality of mixed partial derivatives and antisymmetry of the wedge product.",
      "\\(d^2=0\\)",
      "\\(d^2=\\mathrm{id}\\)",
      "\\(d^2=d\\) always"
    ]
  },
  "dt.forms.compute": {
    "source": [
      "ℝ²에서 α=x²dy이면 dα는?",
      "d(x²dy)=d(x²)∧dy이다.",
      "2x dx∧dy",
      "x² dx∧dy",
      "0"
    ],
    "en": [
      "If \\(\\alpha=x^2\\,dy\\) on \\(\\mathbb R^2\\), what is \\(d\\alpha\\)?",
      "\\(d(x^2\\,dy)=d(x^2)\\wedge dy\\).",
      "\\(2x\\,dx\\wedge dy\\)",
      "\\(x^2\\,dx\\wedge dy\\)",
      "\\(0\\)"
    ]
  },
  "dt.forms.leibniz": {
    "source": [
      "p-form α와 form β에 대한 graded Leibniz 법칙은?",
      "d는 차수 1의 graded derivation이다.",
      "d(α∧β)=dα∧β+(−1)^p α∧dβ",
      "d(α∧β)=dα∧dβ",
      "d(α∧β)=dα∧β+α∧dβ 항상"
    ],
    "en": [
      "What is the graded Leibniz rule for a \\(p\\)-form \\(\\alpha\\) and a differential form \\(\\beta\\)?",
      "The exterior derivative is a graded derivation of degree \\(1\\).",
      "\\(d(\\alpha\\wedge\\beta)=d\\alpha\\wedge\\beta+(-1)^p\\alpha\\wedge d\\beta\\)",
      "\\(d(\\alpha\\wedge\\beta)=d\\alpha\\wedge d\\beta\\)",
      "\\(d(\\alpha\\wedge\\beta)=d\\alpha\\wedge\\beta+\\alpha\\wedge d\\beta\\) always"
    ]
  },
  "dt.forms.closed": {
    "source": [
      "exact differential form은 반드시?",
      "d²=0이다.",
      "closed이다",
      "항상 영 form이다",
      "반드시 0-form이다"
    ],
    "en": [
      "What must be true of an exact differential form?",
      "\\(d^2=0\\).",
      "It is closed.",
      "It is always the zero form.",
      "It must be a 0-form."
    ]
  },
  "dt.forms.pullback": {
    "source": [
      "smooth f의 pullback과 exterior derivative의 관계는?",
      "외미분은 pullback과 commute한다.",
      "d(f*α)=f*(dα)",
      "d(f*α)=−f*(dα) 항상",
      "f*는 d와 무관하다"
    ],
    "en": [
      "How are pullback by a smooth map \\(f\\) and the exterior derivative related?",
      "Exterior differentiation commutes with pullback.",
      "\\(d(f^*\\alpha)=f^*(d\\alpha)\\)",
      "\\(d(f^*\\alpha)=-f^*(d\\alpha)\\) always",
      "\\(f^*\\) is unrelated to \\(d\\)."
    ]
  },
  "dt.forms.dim": {
    "source": [
      "5차원 다양체의 한 점에서 alternating 2-covector 공간의 차원은?",
      "binomial(5,2)=10이다."
    ],
    "en": [
      "What is the dimension of the space of alternating 2-covectors at a point of a 5-dimensional manifold?",
      "\\(\\binom52=10\\)."
    ]
  },
  "dt.derham.definition": {
    "source": [
      "Hᵏ_dR(M)의 정의는?",
      "d²=0이므로 몫이 정의된다.",
      "closed k-form 공간을 exact k-form 공간으로 나눈 몫",
      "모든 k-form 공간",
      "exact form을 closed form으로 나눈 몫"
    ],
    "en": [
      "How is \\(H^k_{\\mathrm{dR}}(M)\\) defined?",
      "The quotient is well defined because \\(d^2=0\\).",
      "The space of closed \\(k\\)-forms modulo the space of exact \\(k\\)-forms.",
      "The space of all \\(k\\)-forms.",
      "The space of exact forms modulo closed forms."
    ]
  },
  "dt.derham.zero": {
    "source": [
      "공집합이 아닌 연결 smooth manifold M에서 dim H⁰_dR(M)은?",
      "닫힌 0-form은 국소 상수이며 연결성으로 상수이다."
    ],
    "en": [
      "For a nonempty connected smooth manifold \\(M\\), what is \\(\\dim H^0_{\\mathrm{dR}}(M)\\)?",
      "Closed 0-forms are locally constant and hence constant by connectedness."
    ]
  },
  "dt.derham.poincare": {
    "source": [
      "별모양 열린집합 U⊆ℝⁿ에서 양의 차수 closed form은?",
      "Poincaré lemma이다.",
      "exact이다",
      "반드시 0이다",
      "반드시 상수계수이다"
    ],
    "en": [
      "What is true of every closed form of positive degree on a star-shaped open subset \\(U\\subseteq\\mathbb R^n\\)?",
      "This is the Poincaré lemma.",
      "It is exact.",
      "It must vanish.",
      "It must have constant coefficients."
    ]
  },
  "dt.derham.circle": {
    "source": [
      "S¹의 H¹_dR의 실수 차원은?",
      "de Rham 정리에 의해 H¹(S¹;ℝ)≅ℝ이다."
    ],
    "en": [
      "What is the real dimension of \\(H^1_{\\mathrm{dR}}(S^1)\\)?",
      "The de Rham theorem identifies this with \\(H^1(S^1;\\mathbb R)\\cong\\mathbb R\\)."
    ]
  },
  "dt.derham.stokes": {
    "source": [
      "compact oriented n-manifold M과 (n−1)-form α에 대한 Stokes 정리는?",
      "경계에는 유도된 orientation을 사용한다.",
      "∫_M dα=∫_∂M α",
      "∫_M dα=0 항상",
      "∫_M α=∫_∂M dα"
    ],
    "en": [
      "What does Stokes' theorem say for a compact oriented \\(n\\)-manifold \\(M\\) and an \\((n-1)\\)-form \\(\\alpha\\)?",
      "Use the induced orientation on the boundary.",
      "\\(\\int_M d\\alpha=\\int_{\\partial M}\\alpha\\)",
      "\\(\\int_M d\\alpha=0\\) always",
      "\\(\\int_M\\alpha=\\int_{\\partial M}d\\alpha\\)"
    ]
  },
  "dt.derham.closed-manifold": {
    "source": [
      "경계 없는 compact oriented n-manifold 위 exact n-form의 적분은?",
      "Stokes 정리에서 경계가 비어 있다."
    ],
    "en": [
      "What is the integral of an exact \\(n\\)-form on a compact oriented \\(n\\)-manifold without boundary?",
      "In Stokes' theorem, the boundary is empty."
    ]
  },
  "dt.derham.torus": {
    "source": [
      "T²의 de Rham cohomology 차원을 0,1,2차 순으로 입력하라.",
      "실수계수 특이 코호몰로지와 일치한다."
    ],
    "en": [
      "Enter the dimensions of the de Rham cohomology of \\(T^2\\) in degrees \\(0,1,2\\), in that order.",
      "They agree with singular cohomology with real coefficients."
    ]
  },
  "dt.derham.homotopy": {
    "source": [
      "smooth homotopic인 smooth maps가 de Rham cohomology에 유도하는 사상은?",
      "homotopy invariance이다.",
      "서로 같다",
      "반드시 영사상이다",
      "반드시 서로 역함수이다"
    ],
    "en": [
      "What can be said about the maps induced on de Rham cohomology by smoothly homotopic smooth maps?",
      "This is homotopy invariance.",
      "They are equal.",
      "They must be zero maps.",
      "They must be inverses of each other."
    ]
  },
  "dt.bundle.local": {
    "source": [
      "랭크 r인 real vector bundle E→B의 local trivialization은?",
      "국소 곱 구조와 fiber별 선형구조를 보존한다.",
      "π⁻¹(U)≅U×ℝʳ이며 fiberwise linear이다",
      "E가 반드시 B×ℝʳ이다",
      "각 fiber가 원이다"
    ],
    "en": [
      "What is a local trivialization of a real vector bundle \\(E\\to B\\) of rank \\(r\\)?",
      "It preserves the local product structure and the linear structure on each fiber.",
      "\\(\\pi^{-1}(U)\\cong U\\times\\mathbb R^r\\), with a fiberwise linear isomorphism.",
      "\\(E\\) must be \\(B\\times\\mathbb R^r\\).",
      "Each fiber is a circle."
    ]
  },
  "dt.bundle.sum": {
    "source": [
      "랭크 3과 4인 같은 기저 위 vector bundles의 Whitney sum 랭크는?",
      "fiberwise direct sum의 차원은 합이다."
    ],
    "en": [
      "What is the rank of the Whitney sum of vector bundles of ranks \\(3\\) and \\(4\\) over the same base?",
      "Dimensions add under fiberwise direct sum."
    ]
  },
  "dt.bundle.tensor": {
    "source": [
      "랭크 2와 5인 같은 기저 위 vector bundles의 tensor product 랭크는?",
      "fiberwise tensor product의 차원은 곱이다."
    ],
    "en": [
      "What is the rank of the tensor product of vector bundles of ranks \\(2\\) and \\(5\\) over the same base?",
      "Dimensions multiply under fiberwise tensor product."
    ]
  },
  "dt.bundle.section": {
    "source": [
      "vector bundle π:E→B의 section s의 정의는?",
      "각 기저점의 fiber에서 벡터를 지정한다.",
      "π∘s=id_B",
      "s∘π=id_E 항상",
      "s가 항상 zero section이다"
    ],
    "en": [
      "What is the defining identity for a section \\(s\\) of a vector bundle \\(\\pi:E\\to B\\)?",
      "It assigns a vector in the fiber over each base point.",
      "\\(\\pi\\circ s=\\mathrm{id}_B\\)",
      "\\(s\\circ\\pi=\\mathrm{id}_E\\) always",
      "\\(s\\) is always the zero section."
    ]
  },
  "dt.bundle.line": {
    "source": [
      "real 또는 complex line bundle에 nowhere-zero section이 존재하면?",
      "section이 모든 1차원 fiber의 기저를 준다.",
      "trivial bundle이다",
      "반드시 nontrivial이다",
      "base가 반드시 contractible이다"
    ],
    "en": [
      "What follows if a real or complex line bundle admits a nowhere-zero section?",
      "The section gives a basis of every one-dimensional fiber.",
      "The bundle is trivial.",
      "The bundle must be nontrivial.",
      "The base must be contractible."
    ]
  },
  "dt.bundle.pull": {
    "source": [
      "랭크 6인 vector bundle을 연속함수로 pull back하면 랭크는?",
      "각 pullback fiber는 원래 fiber와 동형이다."
    ],
    "en": [
      "What is the rank of the pullback of a rank-6 vector bundle along a continuous map?",
      "Each pullback fiber is isomorphic to the corresponding original fiber."
    ]
  },
  "dt.bundle.mobius": {
    "source": [
      "Möbius line bundle over S¹에 대해?",
      "한 바퀴 돌면 fiber 방향이 뒤집힌다.",
      "nontrivial real line bundle이다",
      "trivial real line bundle이다",
      "복소 랭크 2 bundle이다"
    ],
    "en": [
      "Which statement describes the Möbius line bundle over \\(S^1\\)?",
      "The fiber direction reverses after one circuit.",
      "It is a nontrivial real line bundle.",
      "It is a trivial real line bundle.",
      "It is a complex bundle of rank \\(2\\)."
    ]
  },
  "dt.bundle.tautological": {
    "source": [
      "ℝPⁿ의 tautological real line bundle의 [ℓ] 위 fiber는?",
      "기저점은 ℝⁿ⁺¹의 한 직선을 나타낸다.",
      "ℓ 자체",
      "ℝⁿ⁺¹ 전체",
      "ℓ의 직교여공간"
    ],
    "en": [
      "What is the fiber of the tautological real line bundle over \\(\\mathbb RP^n\\) at \\([\\ell]\\)?",
      "A base point represents a line in \\(\\mathbb R^{n+1}\\).",
      "The line \\(\\ell\\) itself.",
      "All of \\(\\mathbb R^{n+1}\\).",
      "The orthogonal complement of \\(\\ell\\)."
    ]
  },
  "dt.sw.w0": {
    "source": [
      "real vector bundle E의 w₀(E)는?",
      "total Stiefel–Whitney class의 상수항은 1이다.",
      "코호몰로지 환의 단위원",
      "항상 0",
      "w₁(E)와 같다"
    ],
    "en": [
      "What is \\(w_0(E)\\) for a real vector bundle \\(E\\)?",
      "The constant term of the total Stiefel–Whitney class is \\(1\\).",
      "The multiplicative identity of the cohomology ring.",
      "\\(0\\) always",
      "It equals \\(w_1(E)\\)."
    ]
  },
  "dt.sw.degree": {
    "source": [
      "랭크 3 실수 bundle E에서 반드시 0인 class는?",
      "i>rank E이면 wᵢ(E)=0이다.",
      "w₄(E)",
      "w₁(E)",
      "w₂(E)"
    ],
    "en": [
      "Which class must vanish for a rank-3 real vector bundle \\(E\\)?",
      "We have \\(w_i(E)=0\\) when \\(i>\\operatorname{rank}E\\).",
      "\\(w_4(E)\\)",
      "\\(w_1(E)\\)",
      "\\(w_2(E)\\)"
    ]
  },
  "dt.sw.whitney": {
    "source": [
      "Whitney sum의 total Stiefel–Whitney class 공식은?",
      "Whitney product formula이다.",
      "w(E⊕F)=w(E)w(F)",
      "w(E⊕F)=w(E)+w(F)",
      "w(E⊕F)=w(E)−w(F)"
    ],
    "en": [
      "What is the Whitney sum formula for the total Stiefel–Whitney class?",
      "This is the Whitney product formula.",
      "\\(w(E\\oplus F)=w(E)w(F)\\)",
      "\\(w(E\\oplus F)=w(E)+w(F)\\)",
      "\\(w(E\\oplus F)=w(E)-w(F)\\)"
    ]
  },
  "dt.sw.orient": {
    "source": [
      "paracompact Hausdorff 기저 위 실수 bundle이 orientable일 필요충분조건은?",
      "첫 Stiefel–Whitney class는 orientation obstruction이다.",
      "w₁(E)=0",
      "w₂(E)=0 항상",
      "w₀(E)=0"
    ],
    "en": [
      "When is a real vector bundle over a paracompact Hausdorff base orientable?",
      "The first Stiefel–Whitney class is the obstruction to orientability.",
      "\\(w_1(E)=0\\)",
      "\\(w_2(E)=0\\) always",
      "\\(w_0(E)=0\\)"
    ]
  },
  "dt.sw.trivial": {
    "source": [
      "trivial 실수 bundle의 양의 차수 Stiefel–Whitney class는?",
      "점 위 bundle의 pullback이다.",
      "모두 0",
      "모두 1",
      "모두 비영"
    ],
    "en": [
      "What are the positive-degree Stiefel–Whitney classes of a trivial real vector bundle?",
      "It is the pullback of a bundle over a point.",
      "All are zero.",
      "All are \\(1\\).",
      "All are nonzero."
    ]
  },
  "dt.sw.section": {
    "source": [
      "paracompact Hausdorff 기저 위 랭크 r>0 실수 bundle이 nowhere-zero section을 가지면?",
      "trivial line summand를 분리하고 Whitney 공식과 랭크 조건을 사용한다.",
      "wᵣ(E)=0",
      "w₁(E)≠0 반드시",
      "wᵣ(E)≠0 반드시"
    ],
    "en": [
      "If a real vector bundle \\(E\\) of rank \\(r>0\\) over a paracompact Hausdorff base admits a nowhere-zero section, what follows?",
      "Split off a trivial line summand and apply the Whitney formula and rank condition.",
      "\\(w_r(E)=0\\)",
      "\\(w_1(E)\\ne0\\) necessarily",
      "\\(w_r(E)\\ne0\\) necessarily"
    ]
  },
  "dt.sw.rp": {
    "source": [
      "ℝP²의 tautological real line bundle γ의 w₁은?",
      "표준 차수 1 생성원이다.",
      "H¹(ℝP²;F₂)의 비영 생성원",
      "0",
      "H²(ℝP²;F₂)의 생성원"
    ],
    "en": [
      "What is the first Stiefel–Whitney class of the tautological real line bundle \\(\\gamma\\) over \\(\\mathbb RP^2\\)?",
      "It is the standard degree-1 generator.",
      "The nonzero generator of \\(H^1(\\mathbb RP^2;\\mathbb F_2)\\).",
      "\\(0\\)",
      "The generator of \\(H^2(\\mathbb RP^2;\\mathbb F_2)\\)."
    ]
  },
  "dt.sw.sum2": {
    "source": [
      "같은 base space 위 real bundles E,F에서 w(E)=1+a, w(F)=1+b (a,b는 차수 1)일 때 w₂(E⊕F)는?",
      "곱 (1+a)(1+b)의 차수 2 성분이다.",
      "a∪b",
      "a+b",
      "0 항상"
    ],
    "en": [
      "Suppose real bundles \\(E,F\\) over the same base satisfy \\(w(E)=1+a\\) and \\(w(F)=1+b\\), with \\(a,b\\) of degree \\(1\\). What is \\(w_2(E\\oplus F)\\)?",
      "Take the degree-2 component of \\((1+a)(1+b)\\).",
      "\\(a\\cup b\\)",
      "\\(a+b\\)",
      "\\(0\\) always"
    ]
  },
  "dt.sw.rpsum": {
    "source": [
      "ℝP²의 tautological real line γ 두 개를 Whitney sum하면 w₂(γ⊕γ)는?",
      "(1+t)²=1+t² over F₂이다.",
      "t² (t=w₁(γ))",
      "0",
      "t"
    ],
    "en": [
      "Let \\(\\gamma\\) be the tautological real line bundle over \\(\\mathbb RP^2\\). What is \\(w_2(\\gamma\\oplus\\gamma)\\)?",
      "Over \\(\\mathbb F_2\\), \\((1+t)^2=1+t^2\\).",
      "\\(t^2\\), where \\(t=w_1(\\gamma)\\)",
      "\\(0\\)",
      "\\(t\\)"
    ]
  },
  "dt.sw.natural": {
    "source": [
      "continuous f:B′→B와 real vector bundle E→B에 대해 wᵢ(f*E)는?",
      "naturality이다.",
      "f*wᵢ(E)",
      "wᵢ(E)와 무관",
      "항상 0"
    ],
    "en": [
      "For a continuous map \\(f:B'\\to B\\) and a real vector bundle \\(E\\to B\\), what is \\(w_i(f^*E)\\)?",
      "This is naturality.",
      "\\(f^*w_i(E)\\)",
      "It is unrelated to \\(w_i(E)\\).",
      "\\(0\\) always"
    ]
  },
  "dt.sw.stable": {
    "source": [
      "E⊕ε^k가 trivial이면 E의 positive-degree Stiefel–Whitney classes는?",
      "w(ε^k)=1이다.",
      "모두 0",
      "모두 nonzero",
      "w₁만 반드시 nonzero"
    ],
    "en": [
      "If \\(E\\oplus\\varepsilon^k\\) is trivial, what are the positive-degree Stiefel–Whitney classes of \\(E\\)?",
      "\\(w(\\varepsilon^k)=1\\).",
      "All are zero.",
      "All are nonzero.",
      "Only \\(w_1\\) is necessarily nonzero."
    ]
  },
  "dt.sw.rp-tangent": {
    "source": [
      "ℝP³의 tangent bundle의 total Stiefel–Whitney class는?",
      "TℝP³⊕ε¹≅4γ이고 (1+t)^4=1+t⁴=1이다.",
      "1",
      "1+t",
      "1+t²"
    ],
    "en": [
      "What is the total Stiefel–Whitney class of the tangent bundle of \\(\\mathbb RP^3\\)?",
      "We have \\(T\\mathbb RP^3\\oplus\\varepsilon^1\\cong4\\gamma\\) and \\((1+t)^4=1+t^4=1\\).",
      "\\(1\\)",
      "\\(1+t\\)",
      "\\(1+t^2\\)"
    ]
  },
  "dt.sw.mobius": {
    "source": [
      "Möbius line bundle의 w₁을 S¹의 mod 2 fundamental class와 pairing한 값은?",
      "nonorientable line bundle이다."
    ],
    "en": [
      "What is the pairing of \\(w_1\\) of the Möbius line bundle with the mod-2 fundamental class of \\(S^1\\)?",
      "The line bundle is nonorientable."
    ]
  },
  "dt.euler.degree": {
    "source": [
      "랭크 r인 oriented real vector bundle의 Euler class의 정수계수 cohomological degree는?",
      "Thom class의 zero-section pullback이다.",
      "r",
      "2r",
      "0 항상"
    ],
    "en": [
      "In which integral cohomological degree does the Euler class of an oriented real vector bundle of rank \\(r\\) lie?",
      "It is the pullback of the Thom class along the zero section.",
      "\\(r\\)",
      "\\(2r\\)",
      "\\(0\\) always"
    ]
  },
  "dt.euler.nonzero": {
    "source": [
      "oriented real bundle의 Euler class가 비영이면?",
      "nowhere-zero section은 Euler class의 소멸을 함의한다.",
      "nowhere-zero section이 존재하지 않는다",
      "반드시 trivial이다",
      "base가 반드시 단일연결이다"
    ],
    "en": [
      "What follows if the Euler class of an oriented real vector bundle is nonzero?",
      "A nowhere-zero section implies vanishing of the Euler class.",
      "No nowhere-zero section exists.",
      "The bundle must be trivial.",
      "The base must be simply connected."
    ]
  },
  "dt.euler.sphere": {
    "source": [
      "표준 orientation S²에서 e(TS²)의 Euler number는?",
      "Euler characteristic과 같다."
    ],
    "en": [
      "What is the Euler number of \\(TS^2\\) with the standard orientation?",
      "It equals the Euler characteristic."
    ]
  },
  "dt.euler.torus": {
    "source": [
      "T²의 tangent bundle의 Euler number는?",
      "χ(T²)=0이다."
    ],
    "en": [
      "What is the Euler number of the tangent bundle of \\(T^2\\)?",
      "\\(\\chi(T^2)=0\\)."
    ]
  },
  "dt.euler.genus": {
    "source": [
      "닫힌 연결 가향 genus 4 곡면의 tangent bundle Euler number는?",
      "Poincaré–Hopf와 χ=2−2g를 적용한다."
    ],
    "en": [
      "What is the Euler number of the tangent bundle of a closed connected oriented surface of genus \\(4\\)?",
      "Apply Poincaré–Hopf and \\(\\chi=2-2g\\)."
    ]
  },
  "dt.euler.mod2": {
    "source": [
      "oriented rank r real bundle의 Euler class의 mod 2 환원은?",
      "정수 Thom class를 mod 2로 환원한다.",
      "wᵣ(E)",
      "w₁(E) 항상",
      "w₀(E)"
    ],
    "en": [
      "What is the mod-2 reduction of the Euler class of an oriented real vector bundle of rank \\(r\\)?",
      "Reduce the integral Thom class modulo \\(2\\).",
      "\\(w_r(E)\\)",
      "\\(w_1(E)\\) always",
      "\\(w_0(E)\\)"
    ]
  },
  "dt.euler.thom": {
    "source": [
      "oriented rank r real vector bundle의 Thom isomorphism이 올리는 degree는?",
      "Thom class와 cup product를 취한다.",
      "r",
      "−r",
      "2r"
    ],
    "en": [
      "By how much does the Thom isomorphism for an oriented real vector bundle of rank \\(r\\) increase degree?",
      "Take the cup product with the Thom class.",
      "\\(r\\)",
      "\\(-r\\)",
      "\\(2r\\)"
    ]
  },
  "dt.euler.sum": {
    "source": [
      "같은 기저 위 oriented bundles E,F의 직합에 product orientation을 주면?",
      "Thom class의 곱 공식과 zero-section pullback이다.",
      "e(E⊕F)=e(E)∪e(F)",
      "e(E⊕F)=e(E)+e(F) 항상",
      "e(E⊕F)=0 항상"
    ],
    "en": [
      "Which formula holds for the direct sum of oriented bundles \\(E,F\\) over the same base, equipped with the product orientation?",
      "Use the product formula for Thom classes and pull back along the zero section.",
      "\\(e(E\\oplus F)=e(E)\\cup e(F)\\)",
      "\\(e(E\\oplus F)=e(E)+e(F)\\) always",
      "\\(e(E\\oplus F)=0\\) always"
    ]
  },
  "dt.euler.sphere4": {
    "source": [
      "S⁴의 tangent bundle Euler number는? base와 bundle에 일치하는 orientation을 준다.",
      "χ(S⁴)=2이다."
    ],
    "en": [
      "What is the Euler number of the tangent bundle of \\(S^4\\), with compatible orientations on the base and bundle?",
      "\\(\\chi(S^4)=2\\)."
    ]
  },
  "dt.euler.odd": {
    "source": [
      "oriented odd-rank real vector bundle E의 Euler class e에 대해 항상 성립하는 식은?",
      "fiberwise −id가 orientation을 뒤집어 e=−e이다.",
      "2e=0",
      "e=1",
      "e가 반드시 비영"
    ],
    "en": [
      "Which identity always holds for the Euler class \\(e\\) of an oriented odd-rank real vector bundle \\(E\\)?",
      "The fiberwise map \\(-\\mathrm{id}\\) reverses orientation, giving \\(e=-e\\).",
      "\\(2e=0\\)",
      "\\(e=1\\)",
      "\\(e\\) must be nonzero."
    ]
  },
  "dt.euler.section-e": {
    "source": [
      "oriented real positive-rank bundle이 nowhere-zero section을 가지면 Euler class는?",
      "zero section을 nonzero section으로 homotope한다.",
      "0",
      "항상 비영",
      "항상 unit"
    ],
    "en": [
      "What is the Euler class of an oriented positive-rank real bundle admitting a nowhere-zero section?",
      "Homotope the zero section to the nowhere-zero section.",
      "\\(0\\)",
      "Always nonzero.",
      "Always a unit."
    ]
  },
  "dt.euler.orientreverse": {
    "source": [
      "oriented bundle의 fiber orientation을 뒤집으면 Euler class는?",
      "Thom class의 부호가 바뀐다.",
      "−e",
      "항상 부호 불변",
      "항상 0"
    ],
    "en": [
      "What happens to the Euler class when the fiber orientation of an oriented bundle is reversed?",
      "The sign of the Thom class changes.",
      "\\(-e\\)",
      "The sign is always unchanged.",
      "\\(0\\) always"
    ]
  },
  "dt.euler.trivial": {
    "source": [
      "trivial oriented real positive-rank bundle의 Euler class는?",
      "constant nonzero section이 존재한다.",
      "0",
      "1",
      "항상 비영"
    ],
    "en": [
      "What is the Euler class of a trivial oriented real bundle of positive rank?",
      "A constant nonzero section exists.",
      "\\(0\\)",
      "\\(1\\)",
      "Always nonzero."
    ]
  },
  "dt.chern.degree": {
    "source": [
      "complex bundle E의 cₖ(E)의 정수계수 cohomological degree는?",
      "Chern class는 짝수 차수에 속한다.",
      "2k",
      "k",
      "k²"
    ],
    "en": [
      "In which integral cohomological degree does \\(c_k(E)\\) of a complex bundle \\(E\\) lie?",
      "Chern classes lie in even degrees.",
      "\\(2k\\)",
      "\\(k\\)",
      "\\(k^2\\)"
    ]
  },
  "dt.chern.rank": {
    "source": [
      "복소 랭크 2 bundle에서 반드시 0인 것은?",
      "k>rank E이면 소멸한다.",
      "c₃(E)",
      "c₁(E)",
      "c₂(E)"
    ],
    "en": [
      "Which class must vanish for a complex bundle of rank \\(2\\)?",
      "It vanishes when \\(k>\\operatorname{rank}E\\).",
      "\\(c_3(E)\\)",
      "\\(c_1(E)\\)",
      "\\(c_2(E)\\)"
    ]
  },
  "dt.chern.whitney": {
    "source": [
      "total Chern class의 Whitney sum 공식은?",
      "Chern class의 곱 공식이다.",
      "c(E⊕F)=c(E)c(F)",
      "c(E⊕F)=c(E)+c(F)",
      "c(E⊕F)=c(E)−c(F)"
    ],
    "en": [
      "What is the Whitney sum formula for total Chern classes?",
      "This is the product formula for Chern classes.",
      "\\(c(E\\oplus F)=c(E)c(F)\\)",
      "\\(c(E\\oplus F)=c(E)+c(F)\\)",
      "\\(c(E\\oplus F)=c(E)-c(F)\\)"
    ]
  },
  "dt.chern.dual": {
    "source": [
      "complex line bundle L의 dual에 대해 c₁(L*)는?",
      "L⊗L*가 trivial이고 첫 Chern class는 tensor product에서 가법적이다.",
      "−c₁(L)",
      "c₁(L) 항상",
      "0 항상"
    ],
    "en": [
      "What is \\(c_1(L^*)\\) for the dual of a complex line bundle \\(L\\)?",
      "\\(L\\otimes L^*\\) is trivial, and the first Chern class is additive under tensor products of line bundles.",
      "\\(-c_1(L)\\)",
      "\\(c_1(L)\\) always",
      "\\(0\\) always"
    ]
  },
  "dt.chern.tensor": {
    "source": [
      "complex line bundles L,M에 대해?",
      "transition function의 곱에 대응하는 가법성이다.",
      "c₁(L⊗M)=c₁(L)+c₁(M)",
      "c₁(L⊗M)=c₁(L)c₁(M)",
      "c₁(L⊗M)=0 항상"
    ],
    "en": [
      "Which identity holds for complex line bundles \\(L,M\\)?",
      "Additivity corresponds to multiplication of transition functions.",
      "\\(c_1(L\\otimes M)=c_1(L)+c_1(M)\\)",
      "\\(c_1(L\\otimes M)=c_1(L)c_1(M)\\)",
      "\\(c_1(L\\otimes M)=0\\) always"
    ]
  },
  "dt.chern.underlying": {
    "source": [
      "복소 랭크 r인 E의 underlying real bundle에 complex orientation을 주면 Euler class는?",
      "top Chern class와 Euler class의 일치이다.",
      "cᵣ(E)",
      "c₁(E) 항상",
      "0 항상"
    ],
    "en": [
      "What is the Euler class of the underlying real bundle of a complex bundle \\(E\\) of rank \\(r\\), with its complex orientation?",
      "The top Chern class equals the Euler class.",
      "\\(c_r(E)\\)",
      "\\(c_1(E)\\) always",
      "\\(0\\) always"
    ]
  },
  "dt.chern.mod2": {
    "source": [
      "complex bundle E의 underlying real bundle E_ℝ에 대해?",
      "line bundle에서 성립하고 splitting principle로 일반화한다.",
      "w₂ₖ는 cₖ의 mod 2 환원이고 홀수 차수 w는 0",
      "w₁은 c₁과 항상 같다",
      "모든 wᵢ가 0이다"
    ],
    "en": [
      "Which statement holds for the underlying real bundle \\(E_{\\mathbb R}\\) of a complex bundle \\(E\\)?",
      "It holds for line bundles and extends by the splitting principle.",
      "\\(w_{2k}\\) is the mod-2 reduction of \\(c_k\\), and all odd-degree Stiefel–Whitney classes vanish.",
      "\\(w_1\\) always equals \\(c_1\\).",
      "All \\(w_i\\) vanish."
    ]
  },
  "dt.chern.cp": {
    "source": [
      "ℂP¹의 tautological complex line bundle L의 c₁을 complex orientation의 fundamental class와 pairing한 값은?",
      "L=O(−1)이고 O(1)의 c₁이 양의 생성원이다."
    ],
    "en": [
      "What is the pairing of \\(c_1\\) of the tautological complex line bundle \\(L\\) over \\(\\mathbb CP^1\\) with the fundamental class for the complex orientation?",
      "\\(L=\\mathcal O(-1)\\), and \\(c_1(\\mathcal O(1))\\) is the positive generator."
    ]
  },
  "dt.chern.sum2": {
    "source": [
      "같은 base space 위 complex line bundles L,M에서 c₁(L)=a,c₁(M)=b이면 c₂(L⊕M)는?",
      "(1+a)(1+b)의 차수 4 성분이다.",
      "a∪b",
      "a+b",
      "0 항상"
    ],
    "en": [
      "If complex line bundles \\(L,M\\) over the same base satisfy \\(c_1(L)=a\\) and \\(c_1(M)=b\\), what is \\(c_2(L\\oplus M)\\)?",
      "Take the degree-4 component of \\((1+a)(1+b)\\).",
      "\\(a\\cup b\\)",
      "\\(a+b\\)",
      "\\(0\\) always"
    ]
  },
  "dt.chern.cpdual": {
    "source": [
      "ℂP¹의 O(1)의 first Chern number는? complex orientation을 사용한다.",
      "tautological bundle의 dual이다."
    ],
    "en": [
      "What is the first Chern number of \\(\\mathcal O(1)\\) over \\(\\mathbb CP^1\\), using the complex orientation?",
      "It is the dual of the tautological bundle."
    ]
  },
  "dt.chern.stable": {
    "source": [
      "E⊕ε^k가 trivial complex bundle이면 positive-degree Chern classes는?",
      "Whitney formula와 c(ε^k)=1이다.",
      "모두 0",
      "모두 1",
      "c₁만 반드시 nonzero"
    ],
    "en": [
      "If \\(E\\oplus\\varepsilon^k\\) is a trivial complex bundle, what are the positive-degree Chern classes of \\(E\\)?",
      "Apply the Whitney formula and \\(c(\\varepsilon^k)=1\\).",
      "All are zero.",
      "All are \\(1\\).",
      "Only \\(c_1\\) is necessarily nonzero."
    ]
  },
  "dt.chern.dual-general": {
    "source": [
      "complex vector bundle E의 dual에서 cᵢ(E*)는?",
      "각 Chern root의 부호를 반전한다.",
      "(-1)^i cᵢ(E)",
      "cᵢ(E) 항상",
      "0 항상"
    ],
    "en": [
      "For a complex vector bundle \\(E\\), what is \\(c_i(E^*)\\)?",
      "Negate every Chern root.",
      "\\((-1)^i c_i(E)\\)",
      "\\(c_i(E)\\) always",
      "\\(0\\) always"
    ]
  },
  "dt.chern.tensor3": {
    "source": [
      "ℂP¹ 위 L=O(−1)에 대해 L^⊗3의 first Chern number는?",
      "line tensor powers에서 첫 Chern class는 가법적이다."
    ],
    "en": [
      "Let \\(L=\\mathcal O(-1)\\) over \\(\\mathbb CP^1\\). What is the first Chern number of \\(L^{\\otimes3}\\)?",
      "The first Chern class is additive under tensor powers of line bundles."
    ]
  },
  "rep.basic.definition": {
    "source": [
      "군 G의 체 F 위 linear representation ρ의 정의는?",
      "군 작용을 가역 선형사상으로 표현한다.",
      "군 준동형 G→GL(V)",
      "임의 함수 G→V",
      "군 준동형 G→(V,+)"
    ],
    "en": [
      "What is a linear representation \\(\\rho\\) of a group \\(G\\) over a field \\(F\\)?",
      "It represents the group action by invertible linear maps.",
      "A group homomorphism \\(G\\to\\operatorname{GL}(V)\\).",
      "An arbitrary function \\(G\\to V\\).",
      "A group homomorphism \\(G\\to(V,+)\\)."
    ]
  },
  "rep.basic.invariant": {
    "source": [
      "G-representation V의 부분공간 W가 subrepresentation일 조건은?",
      "군 작용이 W에 제한되어야 한다.",
      "모든 g∈G에 대해 ρ(g)W⊆W",
      "W=V이어야 한다",
      "W가 반드시 1차원이다"
    ],
    "en": [
      "When is a subspace \\(W\\) of a \\(G\\)-representation \\(V\\) a subrepresentation?",
      "The group action must restrict to \\(W\\).",
      "\\(\\rho(g)W\\subseteq W\\) for every \\(g\\in G\\).",
      "\\(W=V\\) is required.",
      "\\(W\\) must be one-dimensional."
    ]
  },
  "rep.basic.equivariant": {
    "source": [
      "두 G-representations 사이 intertwiner T의 조건은?",
      "equivariance는 군 작용과 commute하는 조건이다.",
      "Tρ_V(g)=ρ_W(g)T",
      "Tρ_V(g)=T 항상",
      "T가 반드시 가역이다"
    ],
    "en": [
      "What condition defines an intertwiner \\(T\\) between two \\(G\\)-representations?",
      "Equivariance means commuting with the group action.",
      "\\(T\\rho_V(g)=\\rho_W(g)T\\)",
      "\\(T\\rho_V(g)=T\\) always",
      "\\(T\\) must be invertible."
    ]
  },
  "rep.basic.maschke": {
    "source": [
      "유한군 G와 |G|가 F에서 가역인 체 F에 대해 유한 차원 G-representation은?",
      "Maschke 정리에서 averaging을 사용한다.",
      "완전가약이다",
      "반드시 기약이다",
      "반드시 1차원이다"
    ],
    "en": [
      "Let \\(G\\) be a finite group and \\(F\\) a field in which the order of \\(G\\) is invertible. What is true of every finite-dimensional \\(G\\)-representation over \\(F\\)?",
      "Maschke's theorem uses averaging.",
      "It is completely reducible.",
      "It must be irreducible.",
      "It must be one-dimensional."
    ]
  },
  "rep.basic.schur": {
    "source": [
      "대수적으로 닫힌 체 위 유한 차원 기약 representation V의 equivariant endomorphism은?",
      "Schur 보조정리와 고유값 존재성을 사용한다.",
      "항등사상의 scalar multiple",
      "항상 0",
      "모두 가역"
    ],
    "en": [
      "What is an equivariant endomorphism of a finite-dimensional irreducible representation \\(V\\) over an algebraically closed field?",
      "Use Schur's lemma and the existence of an eigenvalue.",
      "A scalar multiple of the identity.",
      "Always zero.",
      "Always invertible."
    ]
  },
  "rep.basic.abelian": {
    "source": [
      "유한 아벨군의 복소 기약 representation의 차원은?",
      "각 작용은 모든 작용과 commute하므로 Schur 보조정리에 의해 scalar이다."
    ],
    "en": [
      "What is the dimension of a complex irreducible representation of a finite abelian group?",
      "Each representing operator commutes with every other one, so Schur's lemma makes it a scalar."
    ]
  },
  "rep.basic.regular": {
    "source": [
      "위수 24인 유한군의 복소 regular representation의 차원은?",
      "군 원소들을 기저로 한다."
    ],
    "en": [
      "What is the dimension of the complex regular representation of a finite group of order \\(24\\)?",
      "The group elements form a basis."
    ]
  },
  "rep.basic.quotient": {
    "source": [
      "G-invariant W≤V에 대한 몫 V/W의 작용은?",
      "W의 불변성으로 대표원 선택과 무관하다.",
      "g·(v+W)=g·v+W로 well-defined이다",
      "일반적으로 불가능하다",
      "항상 자명하다"
    ],
    "en": [
      "How does \\(G\\) act on the quotient \\(V/W\\) when \\(W\\le V\\) is \\(G\\)-invariant?",
      "Invariance of \\(W\\) makes the action independent of the representative.",
      "The action \\(g\\cdot(v+W)=g\\cdot v+W\\) is well defined.",
      "An action is not possible in general.",
      "The action is always trivial."
    ]
  },
  "rep.character.degree": {
    "source": [
      "유한군의 유한 차원 복소 representation V의 character χ(e)는?",
      "항등행렬의 trace이다.",
      "dim V",
      "0 항상",
      "|G| 항상"
    ],
    "en": [
      "What is \\(\\chi(e)\\) for the character of a finite-dimensional complex representation \\(V\\) of a finite group?",
      "It is the trace of the identity matrix.",
      "\\(\\dim V\\)",
      "\\(0\\) always",
      "The order of \\(G\\), always."
    ]
  },
  "rep.character.sum": {
    "source": [
      "같은 군의 유한차원 representations V,W에 대해 V⊕W의 character는?",
      "블록 대각행렬 trace의 합이다.",
      "χ_V+χ_W",
      "χ_Vχ_W",
      "χ_V−χ_W"
    ],
    "en": [
      "What is the character of \\(V\\oplus W\\) for finite-dimensional representations of the same group?",
      "The trace of a block diagonal matrix is the sum of the traces of its blocks.",
      "\\(\\chi_V+\\chi_W\\)",
      "\\(\\chi_V\\chi_W\\)",
      "\\(\\chi_V-\\chi_W\\)"
    ]
  },
  "rep.character.tensor": {
    "source": [
      "같은 군과 같은 체 위 유한차원 representations V,W에 대해 V⊗W의 character는?",
      "텐서곱 선형변환의 trace는 trace의 곱이다.",
      "χ_Vχ_W",
      "χ_V+χ_W",
      "0 항상"
    ],
    "en": [
      "What is the character of \\(V\\otimes W\\) for finite-dimensional representations of the same group over the same field?",
      "The trace of a tensor product of linear maps is the product of their traces.",
      "\\(\\chi_V\\chi_W\\)",
      "\\(\\chi_V+\\chi_W\\)",
      "\\(0\\) always"
    ]
  },
  "rep.character.class": {
    "source": [
      "character가 class function인 이유는?",
      "trace는 similarity invariant이다.",
      "켤레 원소의 표현행렬이 닮음이다",
      "모든 표현행렬이 항등행렬이다",
      "군이 반드시 아벨군이다"
    ],
    "en": [
      "Why is a character a class function?",
      "Trace is invariant under similarity.",
      "The matrices representing conjugate elements are similar.",
      "All representing matrices are identity matrices.",
      "The group must be abelian."
    ]
  },
  "rep.character.ortho": {
    "source": [
      "유한군 G의 서로 다른 복소 기약 characters의 표준 내적은?",
      "character orthogonality이다."
    ],
    "en": [
      "What is the standard inner product of two distinct complex irreducible characters of a finite group \\(G\\)?",
      "This is character orthogonality."
    ]
  },
  "rep.character.sumdim": {
    "source": [
      "위수 12인 유한군의 서로 동형이 아닌 복소 기약 representations의 차원 제곱합은?",
      "regular representation의 각 기약 중복도는 그 차원이다."
    ],
    "en": [
      "What is the sum of the squares of the dimensions of the pairwise nonisomorphic complex irreducible representations of a finite group of order \\(12\\)?",
      "Each irreducible occurs in the regular representation with multiplicity equal to its dimension."
    ]
  },
  "rep.character.s3": {
    "source": [
      "S₃의 서로 동형이 아닌 복소 기약 representation의 차원을 비감소 순으로 입력하라.",
      "trivial, sign, 2차원 standard representation이며 제곱합은 6이다."
    ],
    "en": [
      "Enter the dimensions of the pairwise nonisomorphic complex irreducible representations of \\(S_3\\) in nondecreasing order.",
      "They are the trivial, sign, and two-dimensional standard representations; the sum of their squared dimensions is \\(6\\)."
    ]
  },
  "rep.character.classcount": {
    "source": [
      "유한군 G의 서로 동형이 아닌 복소 기약 representation 개수는?",
      "기약 characters가 class functions의 정규직교기저를 이룬다.",
      "G의 켤레류 개수",
      "항상 |G|",
      "항상 1"
    ],
    "en": [
      "How many pairwise nonisomorphic complex irreducible representations does a finite group \\(G\\) have?",
      "The irreducible characters form an orthonormal basis of the space of class functions.",
      "The number of conjugacy classes of \\(G\\).",
      "The order of \\(G\\), always.",
      "\\(1\\) always"
    ]
  },
  "rep.character.reg": {
    "source": [
      "위수 9인 유한군의 complex regular character가 비항등 원소에서 갖는 값은?",
      "left multiplication에 fixed point가 없다."
    ],
    "en": [
      "What is the value of the complex regular character of a group of order \\(9\\) at a nonidentity element?",
      "Left multiplication has no fixed point."
    ]
  },
  "rep.character.dual": {
    "source": [
      "유한군 복소 representation V의 dual character는?",
      "ρ(g⁻¹)의 trace이며 unitary representation으로 볼 수 있다.",
      "χ_V의 complex conjugate",
      "χ_V 항상",
      "−χ_V"
    ],
    "en": [
      "What is the character of the dual of a complex representation \\(V\\) of a finite group?",
      "It is the trace of \\(\\rho(g^{-1})\\); the representation can be made unitary.",
      "The complex conjugate of \\(\\chi_V\\).",
      "\\(\\chi_V\\) always",
      "\\(-\\chi_V\\)"
    ]
  },
  "rep.character.multiplicity": {
    "source": [
      "complex representation V의 character χ와 irreducible character ψ의 inner product ⟨χ,ψ⟩는?",
      "irreducible characters의 orthonormality이다.",
      "ψ의 multiplicity",
      "항상 dim V",
      "항상 0"
    ],
    "en": [
      "For the character \\(\\chi\\) of a complex representation \\(V\\) and an irreducible character \\(\\psi\\), what is the inner product \\(\\langle\\chi,\\psi\\rangle\\)?",
      "This follows from orthonormality of the irreducible characters.",
      "The multiplicity of \\(\\psi\\) in \\(\\chi\\).",
      "Always \\(\\dim V\\).",
      "Always \\(0\\)."
    ]
  },
  "rep.character.regular-mult": {
    "source": [
      "차원 3인 complex irreducible representation의 regular representation 내 multiplicity는?",
      "regular character와의 inner product는 dimension이다."
    ],
    "en": [
      "What is the multiplicity of a complex irreducible representation of dimension \\(3\\) in the regular representation?",
      "Its inner product with the regular character equals its dimension."
    ]
  },
  "rep.character.abelian5": {
    "source": [
      "위수 5인 cyclic group의 complex irreducible characters 개수는?",
      "모든 conjugacy class가 singleton이다."
    ],
    "en": [
      "How many complex irreducible characters does a cyclic group of order \\(5\\) have?",
      "Every conjugacy class is a singleton."
    ]
  },
  "rep.induction.dimension": {
    "source": [
      "유한군 G의 부분군 H와 d차원 복소 H-representation V에 대해 dim Ind_H^G V는?",
      "ℂ[G]는 right ℂ[H]-module로 rank [G:H]인 자유가군이다.",
      "[G:H]d",
      "d/[G:H]",
      "|H|d 항상"
    ],
    "en": [
      "For a subgroup \\(H\\le G\\) of a finite group and a \\(d\\)-dimensional complex \\(H\\)-representation \\(V\\), what is \\(\\dim\\operatorname{Ind}_H^G V\\)?",
      "\\(\\mathbb C[G]\\) is a free right \\(\\mathbb C[H]\\)-module of rank \\([G:H]\\).",
      "\\([G:H]d\\)",
      "\\(d/[G:H]\\)",
      "The order of \\(H\\) times \\(d\\), always."
    ]
  },
  "rep.induction.restrict": {
    "source": [
      "G-representation V를 H≤G로 restriction하면 underlying vector space는?",
      "작용의 정의역만 H로 제한한다.",
      "그대로 V이다",
      "항상 차원이 [G:H]배가 된다",
      "항상 영공간이 된다"
    ],
    "en": [
      "What is the underlying vector space when a \\(G\\)-representation \\(V\\) is restricted to \\(H\\le G\\)?",
      "Only the domain of the group action is restricted to \\(H\\).",
      "It is still \\(V\\).",
      "Its dimension always increases by a factor of \\([G:H]\\).",
      "It is always the zero space."
    ]
  },
  "rep.induction.frobenius": {
    "source": [
      "Frobenius reciprocity에서 Hom_G(Ind_H^G U,V)는 무엇과 자연동형인가?",
      "induction은 restriction의 left adjoint이다.",
      "Hom_H(U,Res_H^G V)",
      "Hom_H(Res_H^G V,U) 항상",
      "Hom_G(V,Ind_H^G U) 항상"
    ],
    "en": [
      "In Frobenius reciprocity, to what is \\(\\operatorname{Hom}_G(\\operatorname{Ind}_H^G U,V)\\) naturally isomorphic?",
      "Induction is left adjoint to restriction.",
      "\\(\\operatorname{Hom}_H(U,\\operatorname{Res}_H^G V)\\)",
      "\\(\\operatorname{Hom}_H(\\operatorname{Res}_H^G V,U)\\) always",
      "\\(\\operatorname{Hom}_G(V,\\operatorname{Ind}_H^G U)\\) always"
    ]
  },
  "rep.induction.regular": {
    "source": [
      "자명부분군 {e}의 1차원 자명 복소 representation을 G로 induce하면?",
      "ℂ[G]⊗_ℂℂ≅ℂ[G]이다.",
      "regular representation",
      "항상 trivial representation",
      "항상 sign representation"
    ],
    "en": [
      "What is obtained by inducing the one-dimensional trivial complex representation of the trivial subgroup \\(\\{e\\}\\) to \\(G\\)?",
      "\\(\\mathbb C[G]\\otimes_{\\mathbb C}\\mathbb C\\cong\\mathbb C[G]\\).",
      "The regular representation.",
      "Always the trivial representation.",
      "Always the sign representation."
    ]
  },
  "rep.induction.perm": {
    "source": [
      "H의 trivial representation을 유한군 G로 induce하면?",
      "좌잉여류를 기저로 하는 자연스러운 G-작용이다.",
      "G/H 좌잉여류 위 permutation representation",
      "H의 regular representation",
      "항상 기약 representation"
    ],
    "en": [
      "What is obtained by inducing the trivial representation of \\(H\\) to a finite group \\(G\\)?",
      "It is the natural \\(G\\)-action on a basis indexed by left cosets.",
      "The permutation representation on the left cosets \\(G/H\\).",
      "The regular representation of \\(H\\).",
      "An irreducible representation in every case."
    ]
  },
  "rep.induction.index": {
    "source": [
      "[G:H]=5이고 dim V=3일 때 dim Ind_H^G V는?",
      "index와 원래 차원의 곱이다."
    ],
    "en": [
      "If \\([G:H]=5\\) and \\(\\dim V=3\\), what is \\(\\dim\\operatorname{Ind}_H^G V\\)?",
      "Multiply the index by the original dimension."
    ]
  },
  "rep.induction.transitive": {
    "source": [
      "K≤H≤G인 유한군에서 induction의 transitivity는?",
      "군대수 위 tensor product의 결합성을 이용한다.",
      "Ind_H^G(Ind_K^H U)≅Ind_K^G U",
      "Ind_H^G(Ind_K^H U)≅U 항상",
      "Ind_H^G(Ind_K^H U)=0 항상"
    ],
    "en": [
      "What is transitivity of induction for finite groups \\(K\\le H\\le G\\)?",
      "Use associativity of the tensor product over group algebras.",
      "\\(\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)\\cong\\operatorname{Ind}_K^G U\\)",
      "\\(\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)\\cong U\\) always",
      "\\(\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)=0\\) always"
    ]
  },
  "rep.induction.trivial": {
    "source": [
      "유한군 G의 H≤G에 대해 Ind_H^G 1_H에서 trivial G-representation의 중복도는?",
      "Frobenius reciprocity로 ⟨1_H,Res 1_G⟩=1이다."
    ],
    "en": [
      "For a subgroup \\(H\\le G\\) of a finite group, what is the multiplicity of the trivial \\(G\\)-representation in \\(\\operatorname{Ind}_H^G1_H\\)?",
      "Frobenius reciprocity gives \\(\\langle1_H,\\operatorname{Res}_H^G1_G\\rangle=1\\)."
    ]
  }
});
