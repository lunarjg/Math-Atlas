// English presentation for earlier category questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "cat.adjoint.colimit": {
    "source": [
      "left adjoint가 보존하는 보편 구성은?",
      "Hom adjunction과 colimit의 universal property로 증명한다.",
      "존재하는 colimit",
      "모든 limit 반드시",
      "모든 monomorphism 반드시"
    ],
    "en": [
      "Which universal constructions does a left adjoint preserve?",
      "Use the Hom adjunction and the universal property of colimits.",
      "Existing colimits.",
      "Necessarily all limits.",
      "Necessarily all monomorphisms."
    ]
  },
  "cat.adjoint.counit": {
    "source": [
      "F⊣G의 counit은?",
      "FGY를 Y로 보내는 자연변환이다.",
      "FG⇒Id_D",
      "Id_C⇒GF",
      "Id_D⇒FG"
    ],
    "en": [
      "What is the counit of \\(F\\dashv G\\)?",
      "It is the natural transformation sending \\(FGY\\) to \\(Y\\).",
      "\\(FG\\Rightarrow\\mathrm{Id}_{\\mathcal D}\\)",
      "\\(\\mathrm{Id}_{\\mathcal C}\\Rightarrow GF\\)",
      "\\(\\mathrm{Id}_{\\mathcal D}\\Rightarrow FG\\)"
    ]
  },
  "cat.adjoint.free": {
    "source": [
      "free group functor Set→Grp는 forgetful functor의?",
      "집합 함수가 유일하게 자유군 준동형으로 확장된다.",
      "left adjoint",
      "right adjoint만",
      "inverse functor"
    ],
    "en": [
      "How is the free group functor \\(\\mathbf{Set}\\to\\mathbf{Grp}\\) related to the forgetful functor?",
      "A function of sets extends uniquely to a free group homomorphism.",
      "It is left adjoint.",
      "It is only right adjoint.",
      "It is the inverse functor."
    ]
  },
  "cat.adjoint.freeab": {
    "source": [
      "자유 아벨군 functor의 ℤ-랭크: 원소가 7개인 집합의 상은?",
      "원소마다 자유 생성원 하나를 둔다."
    ],
    "en": [
      "What is the \\(\\mathbb Z\\)-rank of the free abelian group on a seven-element set?",
      "There is one free generator per element."
    ]
  },
  "cat.adjoint.hom": {
    "source": [
      "F:C→D가 G:D→C의 left adjoint이면?",
      "adjunction의 Hom 정의이다.",
      "Hom_D(FX,Y)≅Hom_C(X,GY) 자연동형",
      "Hom_D(Y,FX)≅Hom_C(X,GY) 항상",
      "F와 G가 역함수"
    ],
    "en": [
      "If \\(F:\\mathcal C\\to\\mathcal D\\) is left adjoint to \\(G:\\mathcal D\\to\\mathcal C\\), which statement holds?",
      "This is the Hom-set definition of an adjunction.",
      "A natural isomorphism \\(\\operatorname{Hom}_{\\mathcal D}(FX,Y)\\cong\\operatorname{Hom}_{\\mathcal C}(X,GY)\\).",
      "\\(\\operatorname{Hom}_{\\mathcal D}(Y,FX)\\cong\\operatorname{Hom}_{\\mathcal C}(X,GY)\\) always",
      "\\(F\\) and \\(G\\) are inverse functors."
    ]
  },
  "cat.adjoint.limit": {
    "source": [
      "right adjoint가 보존하는 보편 구성은?",
      "dual argument이다.",
      "존재하는 limit",
      "모든 colimit 반드시",
      "모든 epimorphism 반드시"
    ],
    "en": [
      "Which universal constructions does a right adjoint preserve?",
      "Use the dual argument.",
      "Existing limits.",
      "Necessarily all colimits.",
      "Necessarily all epimorphisms."
    ]
  },
  "cat.adjoint.reflect": {
    "source": [
      "F⊣G에서 unit이 자연동형일 조건은?",
      "adjunction의 표준 fully faithful 판정이다.",
      "F가 fully faithful",
      "G가 반드시 faithful만",
      "F가 constant"
    ],
    "en": [
      "When is the unit of \\(F\\dashv G\\) a natural isomorphism?",
      "This is the standard fully faithful criterion for adjunctions.",
      "\\(F\\) is fully faithful.",
      "\\(G\\) is necessarily only faithful.",
      "\\(F\\) is constant."
    ]
  },
  "cat.adjoint.triangle": {
    "source": [
      "adjunction의 triangle identity 중 하나는?",
      "unit과 counit이 adjunction을 이루는 조건이다.",
      "ε_FX∘F(η_X)=id_FX",
      "ε_FX∘F(η_X)=0 항상",
      "η_X=ε_FX 항상"
    ],
    "en": [
      "Which is one of the triangle identities of an adjunction?",
      "The unit and counit must satisfy the adjunction identities.",
      "\\(\\varepsilon_{FX}\\circ F(\\eta_X)=\\mathrm{id}_{FX}\\)",
      "\\(\\varepsilon_{FX}\\circ F(\\eta_X)=0\\) always",
      "\\(\\eta_X=\\varepsilon_{FX}\\) always"
    ]
  },
  "cat.adjoint.unique": {
    "source": [
      "고정 functor의 두 right adjoint가 존재하면?",
      "representing object의 유일성을 적용한다.",
      "자연동형이다",
      "반드시 동일한 functor이다",
      "서로 비동형이다"
    ],
    "en": [
      "How are two right adjoints of a fixed functor related?",
      "Use uniqueness of representing objects.",
      "They are naturally isomorphic.",
      "They must be identical functors.",
      "They are nonisomorphic."
    ]
  },
  "cat.adjoint.unit": {
    "source": [
      "F⊣G의 unit은?",
      "X를 GFX로 보내는 자연변환이다.",
      "Id_C⇒GF",
      "FG⇒Id_D",
      "G⇒F"
    ],
    "en": [
      "What is the unit of \\(F\\dashv G\\)?",
      "It is the natural transformation sending \\(X\\) to \\(GFX\\).",
      "\\(\\mathrm{Id}_{\\mathcal C}\\Rightarrow GF\\)",
      "\\(FG\\Rightarrow\\mathrm{Id}_{\\mathcal D}\\)",
      "\\(G\\Rightarrow F\\)"
    ]
  },
  "cat.limits.abprod": {
    "source": [
      "Ab에서 유한 개 아벨군의 coproduct와 product는?",
      "유한 direct sum은 direct product와 같다.",
      "자연동형",
      "항상 서로 비동형",
      "둘 다 영군"
    ],
    "en": [
      "How are finite coproducts and products of abelian groups related in \\(\\mathbf{Ab}\\)?",
      "Finite direct sums agree with direct products.",
      "Naturally isomorphic.",
      "Always nonisomorphic.",
      "Both zero groups."
    ]
  },
  "cat.limits.coproduct": {
    "source": [
      "Set에서 원소 4개와 6개인 두 집합의 coproduct 원소 수는?",
      "disjoint union이 coproduct이다."
    ],
    "en": [
      "How many elements are in the coproduct in \\(\\mathbf{Set}\\) of sets of cardinalities \\(4\\) and \\(6\\)?",
      "The coproduct is the disjoint union."
    ]
  },
  "cat.limits.empty": {
    "source": [
      "빈 diagram의 limit이 존재하면 무엇인가?",
      "빈 cone의 보편성을 사용한다.",
      "terminal object",
      "initial object만",
      "반드시 zero object"
    ],
    "en": [
      "What is a limit of the empty diagram, if it exists?",
      "Use the universality of the empty cone.",
      "A terminal object.",
      "Only an initial object.",
      "Necessarily a zero object."
    ]
  },
  "cat.limits.equalizer": {
    "source": [
      "Set에서 f,g:X→Y의 equalizer는?",
      "두 사상이 일치하는 최대 부분집합이다.",
      "{x∈X:f(x)=g(x)}",
      "f(X)∪g(X)",
      "Y 전체"
    ],
    "en": [
      "What is the equalizer of \\(f,g:X\\to Y\\) in \\(\\mathbf{Set}\\)?",
      "It is the largest subset on which the maps agree.",
      "\\(\\{x\\in X:f(x)=g(x)\\}\\)",
      "\\(f(X)\\cup g(X)\\)",
      "All of \\(Y\\)"
    ]
  },
  "cat.limits.initial": {
    "source": [
      "Set의 initial object는?",
      "공집합에서 임의의 집합으로 유일한 함수가 존재한다.",
      "공집합",
      "한 원소 집합",
      "ℕ"
    ],
    "en": [
      "What is the initial object of \\(\\mathbf{Set}\\)?",
      "There is a unique function from the empty set to any set.",
      "The empty set.",
      "A singleton.",
      "\\(\\mathbb N\\)"
    ]
  },
  "cat.limits.limitunique": {
    "source": [
      "같은 diagram의 두 limit은?",
      "universal property를 양방향 적용한다.",
      "cone을 보존하는 유일한 동형으로 연결",
      "반드시 같은 집합",
      "임의로 비동형"
    ],
    "en": [
      "How are two limits of the same diagram related?",
      "Apply the universal property in both directions.",
      "They are related by a unique cone-preserving isomorphism.",
      "They must be the same set.",
      "They may be nonisomorphic."
    ]
  },
  "cat.limits.product": {
    "source": [
      "Set에서 원소 3개, 5개인 두 집합의 categorical product 원소 수는?",
      "Cartesian product의 원소 수는 곱이다."
    ],
    "en": [
      "How many elements are in the categorical product in \\(\\mathbf{Set}\\) of sets of cardinalities \\(3\\) and \\(5\\)?",
      "The cardinalities multiply in the Cartesian product."
    ]
  },
  "cat.limits.pullback": {
    "source": [
      "Set에서 f:X→Z,g:Y→Z의 pullback은?",
      "일치 조건을 갖는 fiber product이다.",
      "{(x,y):f(x)=g(y)}",
      "X∪Y",
      "Z×Z"
    ],
    "en": [
      "What is the pullback of \\(f:X\\to Z\\) and \\(g:Y\\to Z\\) in \\(\\mathbf{Set}\\)?",
      "It is the fiber product satisfying the equality condition.",
      "\\(\\{(x,y):f(x)=g(y)\\}\\)",
      "\\(X\\cup Y\\)",
      "\\(Z\\times Z\\)"
    ]
  },
  "cat.limits.pushout": {
    "source": [
      "Set에서 X←A→Y의 pushout 구성은?",
      "공통 원소의 상을 식별하는 몫이다.",
      "X⊔Y를 대응하는 A 원소의 상으로 식별",
      "X×Y",
      "X∩Y 항상"
    ],
    "en": [
      "How is the pushout of \\(X\\leftarrow A\\to Y\\) constructed in \\(\\mathbf{Set}\\)?",
      "Take the quotient identifying the images of common elements.",
      "Identify the corresponding images of elements of \\(A\\) in \\(X\\sqcup Y\\).",
      "\\(X\\times Y\\)",
      "\\(X\\cap Y\\) always"
    ]
  },
  "cat.limits.terminal": {
    "source": [
      "Set의 terminal object는?",
      "모든 집합에서 singleton으로 유일한 함수가 있다.",
      "한 원소 집합",
      "공집합",
      "두 원소 집합"
    ],
    "en": [
      "What is a terminal object of \\(\\mathbf{Set}\\)?",
      "Every set has a unique function to a singleton.",
      "A singleton.",
      "The empty set.",
      "A two-element set."
    ]
  },
  "cat.yoneda.covar": {
    "source": [
      "covariant representable Hom(A,−)에서 Hom(B,−)로의 자연변환은?",
      "covariant 방향에서는 선합성한다.",
      "Hom(B,A)의 원소와 대응",
      "Hom(A,B)의 원소와 대응 항상",
      "항상 유일"
    ],
    "en": [
      "What do natural transformations from \\(\\operatorname{Hom}(A,-)\\) to \\(\\operatorname{Hom}(B,-)\\) correspond to?",
      "In the covariant case, use precomposition.",
      "Elements of \\(\\operatorname{Hom}(B,A)\\).",
      "Always elements of \\(\\operatorname{Hom}(A,B)\\).",
      "Always a unique element."
    ]
  },
  "cat.yoneda.element": {
    "source": [
      "presheaf P와 자연변환 η:Hom(−,A)⇒P에 대한 Yoneda 대응에서 η의 상은?",
      "identity에서 평가한다.",
      "η_A(id_A)",
      "η_A의 정의역 전체",
      "id_A 자체 항상"
    ],
    "en": [
      "Under the Yoneda correspondence, what element corresponds to \\(\\eta:\\operatorname{Hom}(-,A)\\Rightarrow P\\)?",
      "Evaluate at the identity.",
      "\\(\\eta_A(\\mathrm{id}_A)\\)",
      "The entire domain of \\(\\eta_A\\)",
      "Always \\(\\mathrm{id}_A\\) itself"
    ]
  },
  "cat.yoneda.embedding": {
    "source": [
      "Yoneda embedding C→Set^(C^op)의 성질은?",
      "사상과 representable 사이 자연변환의 대응이다.",
      "fully faithful",
      "항상 essentially surjective",
      "constant"
    ],
    "en": [
      "What property does the Yoneda embedding \\(\\mathcal C\\to\\mathbf{Set}^{\\mathcal C^{\\mathrm{op}}}\\) have?",
      "Morphisms correspond to natural transformations between representables.",
      "Fully faithful.",
      "Always essentially surjective.",
      "Constant."
    ]
  },
  "cat.yoneda.identity": {
    "source": [
      "Nat(Hom(−,A),Hom(−,B))는?",
      "Yoneda lemma를 representable에 적용한다.",
      "Hom(A,B)와 일대일 대응",
      "Hom(B,A)와 일대일 대응 항상",
      "항상 공집합"
    ],
    "en": [
      "What is \\(\\operatorname{Nat}(\\operatorname{Hom}(-,A),\\operatorname{Hom}(-,B))\\)?",
      "Apply Yoneda to a representable functor.",
      "In bijection with \\(\\operatorname{Hom}(A,B)\\).",
      "Always in bijection with \\(\\operatorname{Hom}(B,A)\\).",
      "Always empty."
    ]
  },
  "cat.yoneda.represent": {
    "source": [
      "Set-valued covariant functor H가 A로 representable이면?",
      "covariant representable의 정의이다.",
      "H≅Hom(A,−)",
      "H≅Hom(−,A)",
      "H가 항상 constant"
    ],
    "en": [
      "If a covariant set-valued functor \\(H\\) is represented by \\(A\\), which holds?",
      "This is the definition of a covariant representable functor.",
      "\\(H\\cong\\operatorname{Hom}(A,-)\\)",
      "\\(H\\cong\\operatorname{Hom}(-,A)\\)",
      "\\(H\\) is always constant."
    ]
  },
  "cat.yoneda.repunique": {
    "source": [
      "같은 presheaf를 represent하는 A,B의 관계는?",
      "Yoneda embedding의 fully faithful 성질이다.",
      "A≅B",
      "A=B 반드시",
      "A가 B의 부분집합 반드시"
    ],
    "en": [
      "How are objects \\(A,B\\) representing the same presheaf related?",
      "Use full faithfulness of the Yoneda embedding.",
      "\\(A\\cong B\\)",
      "Necessarily \\(A=B\\)",
      "Necessarily \\(A\\subseteq B\\)"
    ]
  },
  "cat.yoneda.universal": {
    "source": [
      "representable covariant functor H의 universal element는?",
      "representability의 원소 표현이다.",
      "H(A)의 원소로 모든 원소가 유일한 A→X의 상",
      "임의의 H(X) 원소",
      "항상 영원소"
    ],
    "en": [
      "What is a universal element of a representable covariant functor \\(H\\)?",
      "This is the element formulation of representability.",
      "An element of \\(H(A)\\) from which each element of \\(H(X)\\) is obtained by a unique morphism \\(A\\to X\\).",
      "An arbitrary element of \\(H(X)\\).",
      "Always the zero element."
    ]
  },
  "cat.yoneda.yoneda": {
    "source": [
      "locally small C에서 presheaf P:C^op→Set에 대해 Nat(Hom(−,A),P)는?",
      "Yoneda lemma이다.",
      "P(A)와 자연동형",
      "P의 모든 값의 합집합",
      "항상 한 원소"
    ],
    "en": [
      "For a presheaf \\(P:\\mathcal C^{\\mathrm{op}}\\to\\mathbf{Set}\\) on a locally small category, what is \\(\\operatorname{Nat}(\\operatorname{Hom}(-,A),P)\\)?",
      "This is the Yoneda lemma.",
      "Naturally isomorphic to \\(P(A)\\).",
      "The union of all values of \\(P\\).",
      "Always a singleton."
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
  }
});
