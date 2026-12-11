// Authored English translations of category theory, commutative algebra, algebraic geometry and introductory Lie algebra.
'use strict';
MA.quizEnglish.register({
  "cat.basic.id": {
    "source": [
      "범주의 각 대상 X에 존재해야 하는 특별한 사상은?",
      "identity는 합성의 양쪽 단위원이다.",
      "id_X",
      "X→모든 Y의 사상",
      "X→모든 Y의 동형"
    ],
    "en": [
      "Which special morphism must exist for each object \\(X\\) of a category?",
      "The identity is a two-sided identity for composition.",
      "\\(\\mathrm{id}_X\\)",
      "A morphism from \\(X\\) to every \\(Y\\)",
      "An isomorphism from \\(X\\) to every \\(Y\\)"
    ]
  },
  "cat.basic.assoc": {
    "source": [
      "합성 가능한 f,g,h에 대해 범주의 결합법칙은?",
      "합성의 괄호 위치에 의존하지 않는다.",
      "(h∘g)∘f=h∘(g∘f)",
      "h∘g=g∘h 항상",
      "f∘f=f 항상"
    ],
    "en": [
      "What is the associativity axiom for composable morphisms \\(f,g,h\\)?",
      "Composition is independent of parenthesization.",
      "\\((h\\circ g)\\circ f=h\\circ(g\\circ f)\\)",
      "\\(h\\circ g=g\\circ h\\) always",
      "\\(f\\circ f=f\\) always"
    ]
  },
  "cat.basic.iso": {
    "source": [
      "사상 f:X→Y가 동형이라는 조건은?",
      "g∘f=id_X 및 f∘g=id_Y이다.",
      "양쪽 역 g:Y→X 존재",
      "오른쪽 역만 존재",
      "왼쪽 역만 존재"
    ],
    "en": [
      "When is a morphism \\(f:X\\to Y\\) an isomorphism?",
      "We require \\(g\\circ f=\\mathrm{id}_X\\) and \\(f\\circ g=\\mathrm{id}_Y\\).",
      "There exists a two-sided inverse \\(g:Y\\to X\\).",
      "Only a right inverse exists.",
      "Only a left inverse exists."
    ]
  },
  "cat.basic.mono": {
    "source": [
      "monomorphism m의 정의는?",
      "왼쪽 소거 가능성이다.",
      "m∘u=m∘v이면 u=v",
      "u∘m=v∘m이면 u=v",
      "m이 반드시 isomorphism"
    ],
    "en": [
      "What is the definition of a monomorphism \\(m\\)?",
      "It is left cancellation.",
      "\\(m\\circ u=m\\circ v\\) implies \\(u=v\\).",
      "\\(u\\circ m=v\\circ m\\) implies \\(u=v\\).",
      "\\(m\\) must be an isomorphism."
    ]
  },
  "cat.basic.epi": {
    "source": [
      "epimorphism e의 정의는?",
      "오른쪽 소거 가능성이다.",
      "u∘e=v∘e이면 u=v",
      "e∘u=e∘v이면 u=v",
      "e가 항상 mono"
    ],
    "en": [
      "What is the definition of an epimorphism \\(e\\)?",
      "It is right cancellation.",
      "\\(u\\circ e=v\\circ e\\) implies \\(u=v\\).",
      "\\(e\\circ u=e\\circ v\\) implies \\(u=v\\).",
      "\\(e\\) is always a monomorphism."
    ]
  },
  "cat.basic.opp": {
    "source": [
      "반대 범주 C^op에서 사상 X→Y는?",
      "모든 화살표와 합성 순서를 뒤집는다.",
      "C의 사상 Y→X",
      "C의 사상 X→Y 그대로",
      "C의 대상 X×Y"
    ],
    "en": [
      "What is a morphism \\(X\\to Y\\) in the opposite category \\(\\mathcal C^{\\mathrm{op}}\\)?",
      "Reverse all arrows and the order of composition.",
      "A morphism \\(Y\\to X\\) in \\(\\mathcal C\\).",
      "The same morphism \\(X\\to Y\\) in \\(\\mathcal C\\).",
      "The object \\(X\\times Y\\) of \\(\\mathcal C\\)."
    ]
  },
  "cat.basic.poset": {
    "source": [
      "poset을 범주로 볼 때 x→y 사상이 존재할 조건은?",
      "각 비교 관계에 사상 하나를 둔다.",
      "x≤y",
      "x≥y 반드시",
      "x=y만"
    ],
    "en": [
      "When a poset is viewed as a category, when does a morphism \\(x\\to y\\) exist?",
      "There is one morphism for each order relation.",
      "\\(x\\le y\\)",
      "Necessarily \\(x\\ge y\\)",
      "Only when \\(x=y\\)"
    ]
  },
  "cat.basic.zero": {
    "source": [
      "Ab에서 초기 대상이자 종말 대상인 것은?",
      "모든 군과 유일한 영 준동형으로 연결된다.",
      "영 아벨군",
      "ℤ",
      "ℚ"
    ],
    "en": [
      "Which object of \\(\\mathbf{Ab}\\) is both initial and terminal?",
      "It is connected to every group by unique zero homomorphisms.",
      "The zero abelian group.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "cat.basic.functor": {
    "source": [
      "covariant functor F가 보존하는 것은?",
      "F(g∘f)=F(g)∘F(f)이다.",
      "identity와 합성",
      "모든 단사함수의 원소 수",
      "모든 대상의 동일성"
    ],
    "en": [
      "What does a covariant functor \\(F\\) preserve?",
      "\\(F(g\\circ f)=F(g)\\circ F(f)\\).",
      "Identities and composition.",
      "The cardinality of every injection.",
      "Equality of all objects."
    ]
  },
  "cat.basic.natural": {
    "source": [
      "η:F⇒G의 자연성 조건은 f:X→Y에 대해?",
      "자연성 사각형이 commute한다.",
      "G(f)∘η_X=η_Y∘F(f)",
      "η_X=η_Y 항상",
      "F(f)=G(f) 항상"
    ],
    "en": [
      "What is the naturality condition for \\(\\eta:F\\Rightarrow G\\) and \\(f:X\\to Y\\)?",
      "The naturality square commutes.",
      "\\(G(f)\\circ\\eta_X=\\eta_Y\\circ F(f)\\)",
      "\\(\\eta_X=\\eta_Y\\) always",
      "\\(F(f)=G(f)\\) always"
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
  "ca.localization.units": {
    "source": [
      "localization S⁻¹R에서 s∈S의 상은?",
      "역원은 1/s이다.",
      "unit",
      "반드시 0",
      "반드시 nonunit"
    ],
    "en": [
      "What is the image of \\(s\\in S\\) in \\(S^{-1}R\\)?",
      "Its inverse is \\(1/s\\).",
      "A unit.",
      "Necessarily zero.",
      "Necessarily a nonunit."
    ]
  },
  "ca.localization.fraction": {
    "source": [
      "integral domain R에서 S=R∖{0}로 localization하면?",
      "모든 비영 원소를 가역화한다.",
      "fraction field",
      "영환",
      "R의 maximal ideal"
    ],
    "en": [
      "What is the localization of an integral domain \\(R\\) at \\(S=R\\setminus\\{0\\}\\)?",
      "Every nonzero element becomes invertible.",
      "The field of fractions.",
      "The zero ring.",
      "A maximal ideal of \\(R\\)."
    ]
  },
  "ca.localization.z": {
    "source": [
      "ℤ를 2의 거듭제곱들로 localization한 환에서 unit인 정수는?",
      "±2^k만 원래 정수 중 가역이다.",
      "2의 거듭제곱과 그 음수",
      "모든 홀수",
      "모든 소수"
    ],
    "en": [
      "Which integers are units in the localization of \\(\\mathbb Z\\) at powers of \\(2\\)?",
      "Among the original integers, exactly \\(\\pm2^k\\) are invertible.",
      "Powers of \\(2\\) and their negatives.",
      "All odd integers.",
      "All primes."
    ]
  },
  "ca.localization.prime": {
    "source": [
      "prime ideal p에서 localization한 R_p의 유일한 maximal ideal은?",
      "p 밖의 원소는 모두 unit이 된다.",
      "pR_p",
      "R_p 전체",
      "항상 (0)"
    ],
    "en": [
      "What is the unique maximal ideal of \\(R_{\\mathfrak p}\\), the localization at a prime ideal \\(\\mathfrak p\\)?",
      "All elements outside \\(\\mathfrak p\\) become units.",
      "\\(\\mathfrak pR_{\\mathfrak p}\\)",
      "All of \\(R_{\\mathfrak p}\\)",
      "Always \\((0)\\)"
    ]
  },
  "ca.localization.kernel": {
    "source": [
      "R→S⁻¹R의 핵에 속하는 r의 조건은?",
      "분수 r/1=0의 정의이다.",
      "어떤 s∈S에 대해 sr=0",
      "r∈S",
      "r가 unit"
    ],
    "en": [
      "When is \\(r\\) in the kernel of \\(R\\to S^{-1}R\\)?",
      "This is the definition of \\(r/1=0\\).",
      "\\(sr=0\\) for some \\(s\\in S\\).",
      "\\(r\\in S\\)",
      "\\(r\\) is a unit."
    ]
  },
  "ca.localization.zero": {
    "source": [
      "0∈S이면 S⁻¹R은?",
      "0이 가역화되면 1=0이다.",
      "영환",
      "항상 R",
      "fraction field 항상"
    ],
    "en": [
      "If \\(0\\in S\\), what is \\(S^{-1}R\\)?",
      "Inverting \\(0\\) forces \\(1=0\\).",
      "The zero ring.",
      "Always \\(R\\).",
      "Always a field of fractions."
    ]
  },
  "ca.localization.exact": {
    "source": [
      "localization functor S⁻¹(−)의 성질은?",
      "localization은 flat base change이다.",
      "exact",
      "항상 비가법적",
      "항상 모든 module을 0으로"
    ],
    "en": [
      "What property does the localization functor \\(S^{-1}(-)\\) have?",
      "Localization is flat base change.",
      "Exact.",
      "Always nonadditive.",
      "Always sends every module to zero."
    ]
  },
  "ca.localization.universal": {
    "source": [
      "가환 단위원 환 사이의 unital ring map R→T가 multiplicative set S의 모든 원소를 unit으로 보내면?",
      "localization의 보편성이다.",
      "S⁻¹R→T로 유일하게 factor",
      "반드시 injective",
      "R과 T가 동형"
    ],
    "en": [
      "If a unital homomorphism \\(R\\to T\\) of commutative rings sends every element of \\(S\\) to a unit, what follows?",
      "This is the universal property of localization.",
      "It factors uniquely through \\(S^{-1}R\\to T\\).",
      "It must be injective.",
      "\\(R\\) and \\(T\\) are isomorphic."
    ]
  },
  "ca.localization.primecorr": {
    "source": [
      "S⁻¹R의 prime ideals은 R의 어떤 prime ideals과 대응하는가?",
      "extension과 contraction이 역대응을 이룬다.",
      "S와 만나지 않는 것",
      "S를 포함하는 것",
      "모든 maximal ideal만"
    ],
    "en": [
      "Which prime ideals of \\(R\\) correspond to the prime ideals of \\(S^{-1}R\\)?",
      "Extension and contraction are inverse correspondences.",
      "Those disjoint from \\(S\\).",
      "Those containing \\(S\\).",
      "Only the maximal ideals."
    ]
  },
  "ca.localization.module": {
    "source": [
      "ℤ/6ℤ를 2의 거듭제곱들로 localization한 module의 원소 수는?",
      "2-primary 성분은 사라지고 3-primary 성분은 남는다."
    ],
    "en": [
      "How many elements are in the localization of \\(\\mathbb Z/6\\mathbb Z\\) at powers of \\(2\\)?",
      "The 2-primary component disappears and the 3-primary component remains."
    ]
  },
  "ca.noetherian.acc": {
    "source": [
      "Noetherian module의 정의와 동치인 것은?",
      "모든 부분가군의 finite generation과 동치이다.",
      "부분가군의 ascending chain condition",
      "부분가군의 descending chain condition만",
      "모든 부분가군이 0"
    ],
    "en": [
      "Which condition is equivalent to a module being Noetherian?",
      "It is equivalent to finite generation of every submodule.",
      "The ascending chain condition on submodules.",
      "Only the descending chain condition on submodules.",
      "Every submodule is zero."
    ]
  },
  "ca.noetherian.hilbert": {
    "source": [
      "R이 Noetherian이면 R[x]는?",
      "Hilbert basis theorem이다.",
      "Noetherian",
      "항상 Artinian",
      "항상 field"
    ],
    "en": [
      "If \\(R\\) is Noetherian, what is \\(R[x]\\)?",
      "This is Hilbert's basis theorem.",
      "Noetherian.",
      "Always Artinian.",
      "Always a field."
    ]
  },
  "ca.noetherian.quotient": {
    "source": [
      "Noetherian ring R의 quotient R/I는?",
      "ideal correspondence로 ACC가 유도된다.",
      "Noetherian",
      "항상 field",
      "항상 integral domain"
    ],
    "en": [
      "What is true of a quotient \\(R/I\\) of a Noetherian ring?",
      "Ideal correspondence induces the ascending chain condition.",
      "Noetherian.",
      "Always a field.",
      "Always an integral domain."
    ]
  },
  "ca.noetherian.module": {
    "source": [
      "Noetherian ring 위 유한 생성 module은?",
      "유한 free module의 quotient이다.",
      "Noetherian",
      "반드시 free",
      "반드시 projective"
    ],
    "en": [
      "What is true of a finitely generated module over a Noetherian ring?",
      "It is a quotient of a finite free module.",
      "Noetherian.",
      "Necessarily free.",
      "Necessarily projective."
    ]
  },
  "ca.noetherian.local": {
    "source": [
      "Noetherian ring의 localization은?",
      "localized ideals는 원래 ideal의 extension이다.",
      "Noetherian",
      "반드시 finite ring",
      "반드시 field"
    ],
    "en": [
      "What is true of a localization of a Noetherian ring?",
      "Localized ideals are extensions of ideals of the original ring.",
      "Noetherian.",
      "Necessarily a finite ring.",
      "Necessarily a field."
    ]
  },
  "ca.noetherian.finite": {
    "source": [
      "field k 위 k[x₁,…,x₅]는?",
      "Hilbert basis theorem을 반복 적용한다.",
      "Noetherian",
      "Artinian",
      "finite-dimensional k-vector space"
    ],
    "en": [
      "What is \\(k[x_1,\\dots,x_5]\\) over a field \\(k\\)?",
      "Apply Hilbert's basis theorem repeatedly.",
      "Noetherian.",
      "Artinian.",
      "A finite-dimensional \\(k\\)-vector space."
    ]
  },
  "ca.noetherian.infinite": {
    "source": [
      "k[x₁,x₂,…]가 Noetherian이 아닌 이유는?",
      "x_(n+1)이 앞 n개의 변수로 생성된 ideal에 속하지 않으므로 엄밀히 증가한다.",
      "(x₁)⊊(x₁,x₂)⊊…",
      "모든 ideal이 principal",
      "영환이기 때문"
    ],
    "en": [
      "Why is \\(k[x_1,x_2,\\dots]\\) not Noetherian?",
      "\\(x_{n+1}\\) is not in the ideal generated by the first \\(n\\) variables, so the chain increases strictly.",
      "\\((x_1)\\subsetneq(x_1,x_2)\\subsetneq\\cdots\\)",
      "Every ideal is principal.",
      "It is the zero ring."
    ]
  },
  "ca.noetherian.sub": {
    "source": [
      "Noetherian module의 submodule은?",
      "부분가군의 증가열은 원래 module의 증가열이다.",
      "Noetherian",
      "반드시 direct summand",
      "항상 free"
    ],
    "en": [
      "What is true of a submodule of a Noetherian module?",
      "An ascending chain of its submodules is a chain in the original module.",
      "Noetherian.",
      "Necessarily a direct summand.",
      "Always free."
    ]
  },
  "ca.noetherian.extension": {
    "source": [
      "0→A→B→C→0이 exact이고 A,C가 Noetherian이면?",
      "부분가군의 교집합과 image chain을 비교한다.",
      "B도 Noetherian",
      "B가 반드시 semisimple",
      "B는 Noetherian일 수 없다"
    ],
    "en": [
      "If \\(0\\to A\\to B\\to C\\to0\\) is exact and \\(A,C\\) are Noetherian, what follows?",
      "Compare chains of intersections and images of submodules.",
      "\\(B\\) is also Noetherian.",
      "\\(B\\) must be semisimple.",
      "\\(B\\) cannot be Noetherian."
    ]
  },
  "ca.noetherian.artin": {
    "source": [
      "k[x]에서 (x)⊋(x²)⊋…로 알 수 있는 것은?",
      "DCC가 실패한다.",
      "k[x]는 Artinian이 아니다",
      "k[x]는 Noetherian이 아니다",
      "k[x]는 field이다"
    ],
    "en": [
      "What does the chain \\((x)\\supsetneq(x^2)\\supsetneq\\cdots\\) in \\(k[x]\\) show?",
      "The descending chain condition fails.",
      "\\(k[x]\\) is not Artinian.",
      "\\(k[x]\\) is not Noetherian.",
      "\\(k[x]\\) is a field."
    ]
  },
  "ca.integral.def": {
    "source": [
      "ring extension A⊆B에서 b∈B가 A 위 integral일 조건은?",
      "leading coefficient가 1이어야 한다.",
      "A 계수 monic 다항식의 근",
      "임의의 비영 다항식의 근만",
      "b가 unit"
    ],
    "en": [
      "For a ring extension \\(A\\subseteq B\\), when is \\(b\\in B\\) integral over \\(A\\)?",
      "The leading coefficient must be \\(1\\).",
      "It is a root of a monic polynomial with coefficients in \\(A\\).",
      "It is merely a root of some nonzero polynomial.",
      "\\(b\\) is a unit."
    ]
  },
  "ca.integral.finite": {
    "source": [
      "B가 A-algebra이고 유한 A-module이면?",
      "determinant trick을 적용한다.",
      "B의 모든 원소가 A 위 integral",
      "B는 반드시 field",
      "B가 반드시 A와 동일"
    ],
    "en": [
      "If an \\(A\\)-algebra \\(B\\) is finite as an \\(A\\)-module, what follows?",
      "Apply the determinant trick.",
      "Every element of \\(B\\) is integral over \\(A\\).",
      "\\(B\\) must be a field.",
      "\\(B\\) must equal \\(A\\)."
    ]
  },
  "ca.integral.transitive": {
    "source": [
      "A⊆B⊆C에서 B/A와 C/B가 integral이면?",
      "integrality의 추이성이다.",
      "C/A도 integral",
      "C/A는 integral일 수 없다",
      "C=A 반드시"
    ],
    "en": [
      "If \\(A\\subseteq B\\subseteq C\\), and \\(B/A\\) and \\(C/B\\) are integral extensions, what follows?",
      "Integrality is transitive.",
      "\\(C/A\\) is integral.",
      "\\(C/A\\) cannot be integral.",
      "\\(C=A\\) necessarily."
    ]
  },
  "ca.integral.rational": {
    "source": [
      "ℚ 안에서 ℤ 위 integral인 원소는?",
      "기약분수의 분모가 monic 식에 의해 1이어야 한다.",
      "정수만",
      "모든 유리수",
      "양의 유리수만"
    ],
    "en": [
      "Which elements of \\(\\mathbb Q\\) are integral over \\(\\mathbb Z\\)?",
      "A monic equation forces the denominator of a reduced fraction to be \\(1\\).",
      "Only integers.",
      "All rational numbers.",
      "Only positive rational numbers."
    ]
  },
  "ca.integral.closure": {
    "source": [
      "B 안의 A 위 integral 원소들의 집합은?",
      "유한 생성 integral algebra가 유한 module임을 사용한다.",
      "subring",
      "항상 field",
      "덧셈에 닫혀 있지 않음"
    ],
    "en": [
      "What is the set of elements of \\(B\\) integral over \\(A\\)?",
      "A finitely generated integral algebra is finite as a module.",
      "A subring.",
      "Always a field.",
      "Not closed under addition."
    ]
  },
  "ca.integral.lying": {
    "source": [
      "integral extension A⊆B에서 lying-over theorem은?",
      "contraction map Spec B→Spec A의 전사성이다.",
      "A의 모든 prime 위에 B의 prime 존재",
      "모든 prime이 maximal",
      "모든 prime 위 유일한 prime"
    ],
    "en": [
      "What does the lying-over theorem say for an integral extension \\(A\\subseteq B\\)?",
      "The contraction map \\(\\operatorname{Spec}B\\to\\operatorname{Spec}A\\) is surjective.",
      "Every prime of \\(A\\) has a prime of \\(B\\) lying over it.",
      "Every prime is maximal.",
      "There is a unique prime over every prime."
    ]
  },
  "ca.integral.going": {
    "source": [
      "integral extension의 going-up 정리는?",
      "lying-over를 quotient에 적용한다.",
      "prime chain을 위쪽으로 연장할 수 있다",
      "모든 prime chain이 반드시 유일",
      "모든 ideal을 principal로 만든다"
    ],
    "en": [
      "What does the going-up theorem for integral extensions assert?",
      "Apply lying-over to a quotient.",
      "Chains of prime ideals can be extended upward.",
      "Every prime chain is necessarily unique.",
      "Every ideal becomes principal."
    ]
  },
  "ca.integral.normal": {
    "source": [
      "integral domain A가 integrally closed라는 뜻은?",
      "fraction field에서의 integral closure이다.",
      "Frac(A) 안의 A 위 integral 원소가 모두 A에 속함",
      "A가 항상 field",
      "모든 algebraic extension이 A에 포함"
    ],
    "en": [
      "What does it mean for an integral domain \\(A\\) to be integrally closed?",
      "Consider the integral closure in its field of fractions.",
      "Every element of \\(\\operatorname{Frac}(A)\\) integral over \\(A\\) belongs to \\(A\\).",
      "\\(A\\) is always a field.",
      "Every algebraic extension is contained in \\(A\\)."
    ]
  },
  "ca.integral.quadratic": {
    "source": [
      "√5가 ℤ 위 integral임을 보이는 monic polynomial은?",
      "√5의 제곱은 5이다.",
      "x²−5",
      "5x−1",
      "x²+5"
    ],
    "en": [
      "Which monic polynomial shows that \\(\\sqrt5\\) is integral over \\(\\mathbb Z\\)?",
      "The square of \\(\\sqrt5\\) is \\(5\\).",
      "\\(x^2-5\\)",
      "\\(5x-1\\)",
      "\\(x^2+5\\)"
    ]
  },
  "ca.integral.incomparability": {
    "source": [
      "integral extension에서 P⊆Q인 두 prime의 contraction이 같으면?",
      "incomparability theorem이다.",
      "P=Q",
      "항상 P⊊Q",
      "Q가 항상 영 ideal"
    ],
    "en": [
      "In an integral extension, if primes \\(P\\subseteq Q\\) have the same contraction, what follows?",
      "This is the incomparability theorem.",
      "\\(P=Q\\)",
      "\\(P\\subsetneq Q\\) always",
      "\\(Q\\) is always the zero ideal."
    ]
  },
  "ca.dimension.def": {
    "source": [
      "Krull dimension의 정의는?",
      "길이는 포함관계의 개수이다.",
      "엄밀히 증가하는 prime ideal chain 길이의 supremum",
      "모든 ideal 개수",
      "최대 ideal 생성원 수 항상"
    ],
    "en": [
      "What is the definition of Krull dimension?",
      "Length counts strict inclusions.",
      "The supremum of the lengths of strictly increasing chains of prime ideals.",
      "The number of all ideals.",
      "Always the maximum number of generators of an ideal."
    ]
  },
  "ca.dimension.field": {
    "source": [
      "field의 Krull dimension은?",
      "유일한 prime은 (0)이다."
    ],
    "en": [
      "What is the Krull dimension of a field?",
      "Its only prime ideal is \\((0)\\)."
    ]
  },
  "ca.dimension.poly": {
    "source": [
      "field k 위 k[x,y,z]의 Krull dimension은?",
      "다항식환의 차원은 변수 수이다."
    ],
    "en": [
      "What is the Krull dimension of \\(k[x,y,z]\\) over a field \\(k\\)?",
      "The dimension of a polynomial ring is the number of variables."
    ]
  },
  "ca.dimension.z": {
    "source": [
      "ℤ의 Krull dimension은?",
      "(0)⊊(p)이고 더 긴 chain은 없다."
    ],
    "en": [
      "What is the Krull dimension of \\(\\mathbb Z\\)?",
      "We have \\((0)\\subsetneq(p)\\), and no longer chain exists."
    ]
  },
  "ca.dimension.local": {
    "source": [
      "prime p에 대한 R_p의 dimension은?",
      "R_p prime은 p에 포함된 prime에 대응한다.",
      "height(p)",
      "height(p)+1 항상",
      "dim R/p 항상"
    ],
    "en": [
      "What is the dimension of \\(R_{\\mathfrak p}\\) for a prime \\(\\mathfrak p\\)?",
      "Its primes correspond to primes contained in \\(\\mathfrak p\\).",
      "\\(\\operatorname{ht}(\\mathfrak p)\\)",
      "\\(\\operatorname{ht}(\\mathfrak p)+1\\) always",
      "\\(\\dim R/\\mathfrak p\\) always"
    ]
  },
  "ca.dimension.quotient": {
    "source": [
      "k[x,y]/(x)의 Krull dimension은?",
      "k[y]와 동형이다."
    ],
    "en": [
      "What is the Krull dimension of \\(k[x,y]/(x)\\)?",
      "It is isomorphic to \\(k[y]\\)."
    ]
  },
  "ca.dimension.zero": {
    "source": [
      "비영 Artinian commutative ring의 Krull dimension은?",
      "모든 prime ideal이 maximal이다."
    ],
    "en": [
      "What is the Krull dimension of a nonzero commutative Artinian ring?",
      "Every prime ideal is maximal."
    ]
  },
  "ca.dimension.height": {
    "source": [
      "k[x,y]에서 maximal ideal (x,y)의 height는?",
      "(0)⊊(x)⊊(x,y)이고 환 차원이 2이다."
    ],
    "en": [
      "What is the height of the maximal ideal \\((x,y)\\) in \\(k[x,y]\\)?",
      "We have \\((0)\\subsetneq(x)\\subsetneq(x,y)\\), and the ring has dimension \\(2\\)."
    ]
  },
  "ca.dimension.integral": {
    "source": [
      "integral extension A⊆B의 Krull dimension 관계는?",
      "going-up과 incomparability를 사용한다.",
      "dim A=dim B",
      "dim B=dim A+1 항상",
      "dim B=0 항상"
    ],
    "en": [
      "How are the Krull dimensions of an integral extension \\(A\\subseteq B\\) related?",
      "Use going-up and incomparability.",
      "\\(\\dim A=\\dim B\\)",
      "\\(\\dim B=\\dim A+1\\) always",
      "\\(\\dim B=0\\) always"
    ]
  },
  "ca.dimension.chain": {
    "source": [
      "k[x,y,z]에서 (0)⊊(x)⊊(x,y)⊊(x,y,z)의 길이는?",
      "엄밀 포함관계가 세 개이다."
    ],
    "en": [
      "What is the length of the chain \\((0)\\subsetneq(x)\\subsetneq(x,y)\\subsetneq(x,y,z)\\) in \\(k[x,y,z]\\)?",
      "There are three strict inclusions."
    ]
  },
  "ca.primary.radical": {
    "source": [
      "ideal I의 radical √I의 정의는?",
      "radical ideal은 거듭제곱을 통해 정의한다.",
      "어떤 n≥1에 대해 a^n∈I인 a들의 집합",
      "I의 모든 unit",
      "I의 maximal 원소"
    ],
    "en": [
      "What is the definition of the radical \\(\\sqrt I\\) of an ideal \\(I\\)?",
      "The radical is defined using powers.",
      "The set of \\(a\\) such that \\(a^n\\in I\\) for some \\(n\\ge1\\).",
      "All units in \\(I\\).",
      "The maximal elements of \\(I\\)."
    ]
  },
  "ca.primary.primary": {
    "source": [
      "proper ideal Q가 primary라는 조건은 ab∈Q,a∉Q이면?",
      "quotient의 zero divisor가 nilpotent인 조건과 동치이다.",
      "어떤 n≥1에 대해 b^n∈Q",
      "b가 반드시 unit",
      "b=0 반드시"
    ],
    "en": [
      "For a proper ideal \\(Q\\) to be primary, what must follow from \\(ab\\in Q\\) and \\(a\\notin Q\\)?",
      "Equivalently, every zero divisor in the quotient is nilpotent.",
      "\\(b^n\\in Q\\) for some \\(n\\ge1\\).",
      "\\(b\\) must be a unit.",
      "\\(b=0\\) necessarily."
    ]
  },
  "ca.primary.prime": {
    "source": [
      "primary ideal의 radical은?",
      "primary 조건을 거듭제곱에 적용한다.",
      "prime ideal",
      "반드시 maximal",
      "항상 영 ideal"
    ],
    "en": [
      "What is the radical of a primary ideal?",
      "Apply the primary condition to powers.",
      "A prime ideal.",
      "Necessarily maximal.",
      "Always the zero ideal."
    ]
  },
  "ca.primary.integer": {
    "source": [
      "ℤ에서 ideal (12)의 radical은? 양의 생성원을 입력하라.",
      "12=2²·3이므로 서로 다른 소인수의 곱이다."
    ],
    "en": [
      "Enter the positive generator of the radical of \\((12)\\) in \\(\\mathbb Z\\).",
      "Since \\(12=2^2\\cdot3\\), take the product of its distinct prime factors."
    ]
  },
  "ca.primary.power": {
    "source": [
      "ℤ에서 (p^k), p prime, k≥1은?",
      "ab의 p-adic valuation을 비교한다.",
      "p-primary ideal",
      "항상 prime",
      "항상 maximal"
    ],
    "en": [
      "What is the ideal \\((p^k)\\) in \\(\\mathbb Z\\), where \\(p\\) is prime and \\(k\\ge1\\)?",
      "Compare the \\(p\\)-adic valuations of \\(a,b,ab\\).",
      "A \\(p\\)-primary ideal.",
      "Always prime.",
      "Always maximal."
    ]
  },
  "ca.primary.decomp": {
    "source": [
      "Noetherian ring의 proper ideal에 대해 Lasker–Noether 정리는?",
      "primary decomposition의 존재 정리이다.",
      "유한 primary ideal들의 교집합으로 표현 가능",
      "항상 prime",
      "항상 principal"
    ],
    "en": [
      "What does the Lasker–Noether theorem say about a proper ideal in a Noetherian ring?",
      "It asserts existence of primary decompositions.",
      "It is an intersection of finitely many primary ideals.",
      "It is always prime.",
      "It is always principal."
    ]
  },
  "ca.primary.radprod": {
    "source": [
      "√(IJ)와 √I,√J의 관계는?",
      "prime ideal을 통한 radical 표현을 적용한다.",
      "√(IJ)=√I∩√J",
      "√(IJ)=√I+√J 항상",
      "√(IJ)=I∪J 항상"
    ],
    "en": [
      "How are \\(\\sqrt{IJ}\\), \\(\\sqrt I\\), and \\(\\sqrt J\\) related?",
      "Express radicals as intersections of prime ideals.",
      "\\(\\sqrt{IJ}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt{IJ}=\\sqrt I+\\sqrt J\\) always",
      "\\(\\sqrt{IJ}=I\\cup J\\) always"
    ]
  },
  "ca.primary.nil": {
    "source": [
      "R/(√0)의 nilpotent 원소는?",
      "nilradical로 quotient하면 reduced ring이다.",
      "0뿐이다",
      "모든 원소",
      "모든 unit"
    ],
    "en": [
      "Which elements of \\(R/\\sqrt{(0)}\\) are nilpotent?",
      "Quotienting by the nilradical gives a reduced ring.",
      "Only zero.",
      "Every element.",
      "Every unit."
    ]
  },
  "ca.dvr.uniform": {
    "source": [
      "DVR에서 maximal ideal의 생성원을 무엇이라고 하는가?",
      "DVR의 maximal ideal은 principal이다.",
      "uniformizer",
      "zero divisor",
      "idempotent"
    ],
    "en": [
      "What is a generator of the maximal ideal of a DVR called?",
      "The maximal ideal of a DVR is principal.",
      "A uniformizer.",
      "A zero divisor.",
      "An idempotent."
    ]
  },
  "ca.dvr.ideals": {
    "source": [
      "DVR의 모든 비영 ideal의 형태는?",
      "valuation의 최소값으로 생성원을 택한다.",
      "(π^n), n≥0",
      "항상 maximal",
      "서로 포함관계가 없음"
    ],
    "en": [
      "What is the form of every nonzero ideal of a DVR?",
      "Choose a generator of minimum valuation.",
      "\\((\\pi^n)\\), where \\(n\\ge0\\)",
      "Always maximal.",
      "There are no inclusion relations."
    ]
  },
  "ca.dvr.valuation": {
    "source": [
      "DVR uniformizer π에 대해 v(π⁷)은?",
      "정규화 valuation v(π)=1이다."
    ],
    "en": [
      "For a uniformizer \\(\\pi\\) of a DVR, what is \\(v(\\pi^7)\\)?",
      "The normalized valuation satisfies \\(v(\\pi)=1\\)."
    ]
  },
  "ca.dvr.units": {
    "source": [
      "DVR에서 비영 원소 a가 unit일 조건은?",
      "maximal ideal 밖의 원소가 unit이다.",
      "v(a)=0",
      "v(a)>0",
      "v(a)<0"
    ],
    "en": [
      "When is a nonzero element \\(a\\) of a DVR a unit?",
      "Elements outside the maximal ideal are units.",
      "\\(v(a)=0\\)",
      "\\(v(a)>0\\)",
      "\\(v(a)<0\\)"
    ]
  },
  "ca.dvr.dim": {
    "source": [
      "DVR의 Krull dimension은?",
      "(0)과 유일한 maximal ideal이 prime이다."
    ],
    "en": [
      "What is the Krull dimension of a DVR?",
      "Its prime ideals are \\((0)\\) and the unique maximal ideal."
    ]
  },
  "ca.dvr.example": {
    "source": [
      "field k에 대해 k[[t]]의 uniformizer 예시는?",
      "비영 power series는 t^n과 unit의 곱이다.",
      "t",
      "1",
      "0"
    ],
    "en": [
      "Which is a uniformizer of \\(k[[t]]\\) over a field \\(k\\)?",
      "Every nonzero power series is a product of \\(t^n\\) and a unit.",
      "\\(t\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca.dvr.local": {
    "source": [
      "ℤ_(5)의 maximal ideal 생성원은?",
      "5의 배수만 nonunit이다.",
      "5",
      "2",
      "1"
    ],
    "en": [
      "What generates the maximal ideal of \\(\\mathbb Z_{(5)}\\)?",
      "Only multiples of \\(5\\) are nonunits.",
      "\\(5\\)",
      "\\(2\\)",
      "\\(1\\)"
    ]
  },
  "ca.dvr.length": {
    "source": [
      "DVR R에서 R/(π⁴)의 module length는?",
      "각 successive quotient가 residue field이다."
    ],
    "en": [
      "What is the module length of \\(R/(\\pi^4)\\) for a DVR \\(R\\)?",
      "Every successive quotient is the residue field."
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
  "ag.spec.points": {
    "source": [
      "Spec R의 점은 무엇인가?",
      "prime spectrum이다.",
      "prime ideal",
      "maximal ideal만",
      "R의 모든 원소"
    ],
    "en": [
      "What are the points of \\(\\operatorname{Spec}R\\)?",
      "It is the prime spectrum.",
      "Prime ideals.",
      "Only maximal ideals.",
      "All elements of \\(R\\)."
    ]
  },
  "ag.spec.closed": {
    "source": [
      "Spec R의 Zariski closed subset의 형태는?",
      "ideal의 vanishing locus이다.",
      "V(I)={p:I⊆p}",
      "모든 유한집합만",
      "모든 principal ideal만"
    ],
    "en": [
      "What form do Zariski closed subsets of \\(\\operatorname{Spec}R\\) take?",
      "They are vanishing loci of ideals.",
      "\\(V(I)=\\{\\mathfrak p:I\\subseteq\\mathfrak p\\}\\)",
      "Only finite sets.",
      "Only principal ideals."
    ]
  },
  "ag.spec.basicopen": {
    "source": [
      "Spec R에서 D(f)의 정의는?",
      "V(f)의 여집합이다.",
      "{p:f∉p}",
      "{p:f∈p}",
      "{p:p=(f)}"
    ],
    "en": [
      "How is \\(D(f)\\) defined in \\(\\operatorname{Spec}R\\)?",
      "It is the complement of \\(V(f)\\).",
      "\\(\\{\\mathfrak p:f\\notin\\mathfrak p\\}\\)",
      "\\(\\{\\mathfrak p:f\\in\\mathfrak p\\}\\)",
      "\\(\\{\\mathfrak p:\\mathfrak p=(f)\\}\\)"
    ]
  },
  "ag.spec.intersection": {
    "source": [
      "D(f)∩D(g)는?",
      "prime ideal의 곱셈 판정을 적용한다.",
      "D(fg)",
      "D(f+g)",
      "D(0) 항상"
    ],
    "en": [
      "What is \\(D(f)\\cap D(g)\\)?",
      "Use the product criterion for prime ideals.",
      "\\(D(fg)\\)",
      "\\(D(f+g)\\)",
      "\\(D(0)\\) always"
    ]
  },
  "ag.spec.closure": {
    "source": [
      "Spec R에서 {p}의 closure는?",
      "p를 포함하는 모든 prime이다.",
      "V(p)",
      "D(p)",
      "{p} 항상"
    ],
    "en": [
      "What is the closure of \\(\\{\\mathfrak p\\}\\) in \\(\\operatorname{Spec}R\\)?",
      "It consists of all primes containing \\(\\mathfrak p\\).",
      "\\(V(\\mathfrak p)\\)",
      "\\(D(\\mathfrak p)\\)",
      "Always \\(\\{\\mathfrak p\\}\\)"
    ]
  },
  "ag.spec.closedpoint": {
    "source": [
      "Spec R에서 p가 closed point일 조건은?",
      "V(p)={p}인 조건이다.",
      "p가 maximal",
      "p가 minimal",
      "p=(0) 항상"
    ],
    "en": [
      "When is \\(\\mathfrak p\\) a closed point of \\(\\operatorname{Spec}R\\)?",
      "The condition is \\(V(\\mathfrak p)=\\{\\mathfrak p\\}\\).",
      "\\(\\mathfrak p\\) is maximal.",
      "\\(\\mathfrak p\\) is minimal.",
      "\\(\\mathfrak p=(0)\\) always"
    ]
  },
  "ag.spec.generic": {
    "source": [
      "integral domain R의 Spec에서 generic point는?",
      "V(0)=Spec R이다.",
      "(0)",
      "임의의 maximal ideal",
      "R 전체"
    ],
    "en": [
      "What is the generic point of \\(\\operatorname{Spec}R\\) for an integral domain \\(R\\)?",
      "\\(V(0)=\\operatorname{Spec}R\\).",
      "\\((0)\\)",
      "An arbitrary maximal ideal.",
      "All of \\(R\\)."
    ]
  },
  "ag.spec.empty": {
    "source": [
      "Spec R이 공집합일 조건은? (unitary commutative ring)",
      "비영환에는 maximal ideal이 존재한다.",
      "R이 영환",
      "R이 field",
      "R이 integral domain"
    ],
    "en": [
      "When is \\(\\operatorname{Spec}R\\) empty for a commutative unital ring \\(R\\)?",
      "Every nonzero ring has a maximal ideal.",
      "\\(R\\) is the zero ring.",
      "\\(R\\) is a field.",
      "\\(R\\) is an integral domain."
    ]
  },
  "ag.spec.map": {
    "source": [
      "ring map f:A→B가 유도하는 spectrum 사상은?",
      "contraction은 prime이다.",
      "Spec B→Spec A, p↦f⁻¹(p)",
      "Spec A→Spec B 항상",
      "prime을 원소로 보낸다"
    ],
    "en": [
      "Which spectrum map is induced by a ring homomorphism \\(f:A\\to B\\)?",
      "Contraction of a prime ideal is prime.",
      "\\(\\operatorname{Spec}B\\to\\operatorname{Spec}A,\\ \\mathfrak p\\mapsto f^{-1}(\\mathfrak p)\\)",
      "\\(\\operatorname{Spec}A\\to\\operatorname{Spec}B\\) always",
      "It maps prime ideals to elements."
    ]
  },
  "ag.spec.product": {
    "source": [
      "Spec(k×k×k)의 점 개수는?",
      "각 factor의 projection kernel이 prime이다."
    ],
    "en": [
      "How many points are in \\(\\operatorname{Spec}(k\\times k\\times k)\\)?",
      "The kernel of projection onto each factor is prime."
    ]
  },
  "ag.scheme.affine": {
    "source": [
      "affine scheme의 표준 형태는?",
      "spectrum과 구조층을 함께 갖는다.",
      "(Spec R,O_Spec R)",
      "R 자체의 discrete space",
      "Frac R만"
    ],
    "en": [
      "What is the standard form of an affine scheme?",
      "It includes both a spectrum and a structure sheaf.",
      "\\((\\operatorname{Spec}R,\\mathcal O_{\\operatorname{Spec}R})\\)",
      "The discrete space \\(R\\) itself.",
      "Only \\(\\operatorname{Frac}R\\)."
    ]
  },
  "ag.scheme.scheme": {
    "source": [
      "scheme은 국소적으로 무엇과 동형인가?",
      "open cover로 affine schemes를 붙인다.",
      "affine scheme",
      "항상 smooth manifold",
      "항상 projective scheme"
    ],
    "en": [
      "What is a scheme locally isomorphic to?",
      "Glue affine schemes along an open cover.",
      "An affine scheme.",
      "Always a smooth manifold.",
      "Always a projective scheme."
    ]
  },
  "ag.scheme.global": {
    "source": [
      "affine scheme X=Spec R의 global regular functions ring은?",
      "구조층의 정의와 affine sheaf property이다.",
      "R",
      "Frac R 항상",
      "residue field 하나"
    ],
    "en": [
      "What is the ring of global regular functions on an affine scheme \\(X=\\operatorname{Spec}R\\)?",
      "This follows from the definition of the structure sheaf and its affine property.",
      "\\(R\\)",
      "Always \\(\\operatorname{Frac}R\\)",
      "A single residue field"
    ]
  },
  "ag.scheme.stalk": {
    "source": [
      "Spec R의 점 p에서 구조층 stalk은?",
      "p에서 localization한다.",
      "R_p",
      "R/p 항상",
      "Frac R 항상"
    ],
    "en": [
      "What is the stalk of the structure sheaf at \\(\\mathfrak p\\in\\operatorname{Spec}R\\)?",
      "Localize at \\(\\mathfrak p\\).",
      "\\(R_{\\mathfrak p}\\)",
      "\\(R/\\mathfrak p\\) always",
      "\\(\\operatorname{Frac}R\\) always"
    ]
  },
  "ag.scheme.open": {
    "source": [
      "affine scheme의 basic open D(f)는 어떤 affine scheme과 동형인가?",
      "f를 가역화한다.",
      "Spec R_f",
      "Spec R/(f)",
      "Spec R/p 항상"
    ],
    "en": [
      "Which affine scheme is the basic open \\(D(f)\\) isomorphic to?",
      "Invert \\(f\\).",
      "\\(\\operatorname{Spec}R_f\\)",
      "\\(\\operatorname{Spec}R/(f)\\)",
      "\\(\\operatorname{Spec}R/\\mathfrak p\\) always"
    ]
  },
  "ag.scheme.residue": {
    "source": [
      "Spec R의 점 p에서 residue field는?",
      "R_p/pR_p와 동형이다.",
      "Frac(R/p)",
      "R_p 항상",
      "R 항상"
    ],
    "en": [
      "What is the residue field at a point \\(\\mathfrak p\\) of \\(\\operatorname{Spec}R\\)?",
      "It is isomorphic to \\(R_{\\mathfrak p}/\\mathfrak pR_{\\mathfrak p}\\).",
      "\\(\\operatorname{Frac}(R/\\mathfrak p)\\)",
      "\\(R_{\\mathfrak p}\\) always",
      "\\(R\\) always"
    ]
  },
  "ag.scheme.closed": {
    "source": [
      "quotient map R→R/I가 유도하는 morphism은?",
      "closed subscheme의 표준 형태이다.",
      "closed immersion Spec(R/I)→Spec R",
      "open immersion 항상",
      "surjective morphism 항상"
    ],
    "en": [
      "What morphism is induced by the quotient map \\(R\\to R/I\\)?",
      "This is the standard form of a closed subscheme.",
      "A closed immersion \\(\\operatorname{Spec}(R/I)\\to\\operatorname{Spec}R\\).",
      "Always an open immersion.",
      "Always a surjective morphism."
    ]
  },
  "ag.scheme.nil": {
    "source": [
      "Spec(k[ε]/(ε²))와 Spec k의 underlying space 관계는?",
      "nilpotents는 topology에서 보이지 않는다.",
      "동일한 한 점 공간이지만 구조층이 다르다",
      "첫 번째는 두 점",
      "첫 번째는 공집합"
    ],
    "en": [
      "How are the underlying spaces of \\(\\operatorname{Spec}(k[\\varepsilon]/(\\varepsilon^2))\\) and \\(\\operatorname{Spec}k\\) related?",
      "Nilpotents are invisible to the topology.",
      "Both have the same one-point space but different structure sheaves.",
      "The first has two points.",
      "The first is empty."
    ]
  },
  "ag.scheme.fiber": {
    "source": [
      "affine schemes Spec B,Spec C over Spec A의 fiber product는?",
      "affine schemes의 반대 범주 관계이다.",
      "Spec(B⊗_A C)",
      "Spec(B×C) 항상",
      "Spec(A⊗_B C)"
    ],
    "en": [
      "What is the fiber product of affine schemes \\(\\operatorname{Spec}B,\\operatorname{Spec}C\\) over \\(\\operatorname{Spec}A\\)?",
      "Affine schemes are opposite to commutative rings.",
      "\\(\\operatorname{Spec}(B\\otimes_A C)\\)",
      "\\(\\operatorname{Spec}(B\\times C)\\) always",
      "\\(\\operatorname{Spec}(A\\otimes_B C)\\)"
    ]
  },
  "ag.scheme.reduced": {
    "source": [
      "affine scheme Spec R이 reduced일 조건은?",
      "stalk의 reduced 조건과 동치이다.",
      "R에 비영 nilpotent가 없다",
      "R이 반드시 field",
      "R이 반드시 domain"
    ],
    "en": [
      "When is an affine scheme \\(\\operatorname{Spec}R\\) reduced?",
      "This is equivalent to reducedness of the stalks.",
      "\\(R\\) has no nonzero nilpotent elements.",
      "\\(R\\) must be a field.",
      "\\(R\\) must be an integral domain."
    ]
  },
  "ag.projective.points": {
    "source": [
      "projective space ℙⁿ(k)의 점은?",
      "비영 벡터를 scalar multiplication으로 식별한다.",
      "k^(n+1)의 1차원 부분공간",
      "kⁿ의 모든 벡터",
      "k^(n+1)의 모든 벡터"
    ],
    "en": [
      "What are the points of projective space \\(\\mathbb P^n(k)\\)?",
      "Identify nonzero vectors under nonzero scalar multiplication.",
      "One-dimensional subspaces of \\(k^{n+1}\\).",
      "All vectors in \\(k^n\\).",
      "All vectors in \\(k^{n+1}\\)."
    ]
  },
  "ag.projective.equiv": {
    "source": [
      "ℙ²(k)에서 [1:2:3]과 [2:4:6]은? (char k=0)",
      "두 좌표는 비영 scalar 2로 비례한다.",
      "같은 점",
      "서로 다른 점",
      "둘 다 정의되지 않음"
    ],
    "en": [
      "How are \\([1:2:3]\\) and \\([2:4:6]\\) related in \\(\\mathbb P^2(k)\\) when \\(\\operatorname{char}k=0\\)?",
      "The coordinates are proportional by the nonzero scalar \\(2\\).",
      "The same point.",
      "Distinct points.",
      "Neither is defined."
    ]
  },
  "ag.projective.homogeneous": {
    "source": [
      "projective zero locus를 정의하는 다항식에 필요한 조건은?",
      "대표 좌표를 scaling해도 zero 여부가 유지된다.",
      "homogeneous",
      "반드시 linear",
      "반드시 monic"
    ],
    "en": [
      "What condition is required of polynomials defining a projective zero locus?",
      "Rescaling representative coordinates preserves whether they vanish.",
      "Homogeneous.",
      "Necessarily linear.",
      "Necessarily monic."
    ]
  },
  "ag.projective.chart": {
    "source": [
      "ℙⁿ의 standard affine open x_i≠0는?",
      "x_i로 나누어 x_i=1로 정규화한다.",
      "𝔸ⁿ와 동형",
      "𝔸^(n+1)와 동형",
      "한 점"
    ],
    "en": [
      "What is the standard affine open \\(x_i\\ne0\\) in \\(\\mathbb P^n\\)?",
      "Divide by \\(x_i\\) to normalize it to \\(1\\).",
      "Isomorphic to \\(\\mathbb A^n\\).",
      "Isomorphic to \\(\\mathbb A^{n+1}\\).",
      "A single point."
    ]
  },
  "ag.projective.line": {
    "source": [
      "ℙ²의 projective line dimension은?",
      "하나의 독립 homogeneous linear equation이다."
    ],
    "en": [
      "What is the dimension of a projective line in \\(\\mathbb P^2\\)?",
      "It is defined by one independent homogeneous linear equation."
    ]
  },
  "ag.projective.intersect": {
    "source": [
      "ℙ²(k)에서 서로 다른 두 projective line의 교점 개수는?",
      "k³의 서로 다른 2차원 부분공간의 교집합 차원은 1이다."
    ],
    "en": [
      "How many intersection points do two distinct projective lines in \\(\\mathbb P^2(k)\\) have?",
      "Two distinct two-dimensional subspaces of \\(k^3\\) intersect in a one-dimensional subspace."
    ]
  },
  "ag.projective.finite": {
    "source": [
      "ℙ²(F₂)의 F₂-rational point 개수는?",
      "(2³−1)/(2−1)=7이다."
    ],
    "en": [
      "How many \\(\\mathbb F_2\\)-rational points does \\(\\mathbb P^2(\\mathbb F_2)\\) have?",
      "\\((2^3-1)/(2-1)=7\\)."
    ]
  },
  "ag.projective.finite3": {
    "source": [
      "ℙ¹(F₅)의 F₅-rational point 개수는?",
      "(5²−1)/(5−1)=6이다."
    ],
    "en": [
      "How many \\(\\mathbb F_5\\)-rational points does \\(\\mathbb P^1(\\mathbb F_5)\\) have?",
      "\\((5^2-1)/(5-1)=6\\)."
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
  "lie.basic.jacobi": {
    "source": [
      "Lie bracket의 Jacobi identity는?",
      "bracket의 핵심 항등식이다.",
      "[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0",
      "[x,y]=[y,x] 항상",
      "[x,[y,z]]=0 항상"
    ],
    "en": [
      "What is the Jacobi identity for a Lie bracket?",
      "It is a fundamental bracket identity.",
      "\\([x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0\\)",
      "\\([x,y]=[y,x]\\) always",
      "\\([x,[y,z]]=0\\) always"
    ]
  },
  "lie.basic.comm": {
    "source": [
      "matrix Lie algebra의 bracket은?",
      "associative algebra의 commutator이다.",
      "[A,B]=AB−BA",
      "AB+BA",
      "AB 항상"
    ],
    "en": [
      "What is the bracket of a matrix Lie algebra?",
      "It is the commutator in the associative algebra.",
      "\\([A,B]=AB-BA\\)",
      "\\(AB+BA\\)",
      "\\(AB\\) always"
    ]
  },
  "lie.basic.gl": {
    "source": [
      "gl₄(ℂ)의 차원은?",
      "모든 4×4 행렬의 공간이다."
    ],
    "en": [
      "What is the dimension of \\(\\mathfrak{gl}_4(\\mathbb C)\\)?",
      "It is the space of all \\(4\\times4\\) matrices."
    ]
  }
});
