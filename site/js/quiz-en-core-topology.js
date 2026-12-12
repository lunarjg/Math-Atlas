// Authored English translations of the entire core topology bank.
'use strict';
MA.quizEnglish.register({
  "top.continuity.definition": {
    "source": [
      "위상공간 X,Y 사이의 함수 f:X→Y가 연속일 필요충분조건은?",
      "연속성은 열린집합의 원상으로 정의한다.",
      "Y의 열린집합의 원상이 X에서 열려 있다",
      "X의 열린집합의 상이 Y에서 열려 있다",
      "닫힌집합의 상이 항상 닫혀 있다"
    ],
    "en": [
      "What is necessary and sufficient for a function \\(f:X\\to Y\\) between topological spaces to be continuous?",
      "Continuity is defined in terms of inverse images of open sets.",
      "The inverse image of every open set in \\(Y\\) is open in \\(X\\).",
      "The image of every open set in \\(X\\) is open in \\(Y\\).",
      "The image of every closed set is closed."
    ]
  },
  "top.continuity.closed": {
    "source": [
      "연속함수 f:X→Y와 Y의 닫힌집합 F에 대해 항상 참인 것은?",
      "Y에서 F의 여집합은 열린집합이다. 연속성에 의해 그 원상도 열린집합이고, 이 원상은 X에서 f⁻¹(F)의 여집합이다.",
      "f⁻¹(F)는 닫혀 있다",
      "f⁻¹(F)는 항상 열려 있다",
      "f는 단사이다"
    ],
    "en": [
      "Let \\(f:X\\to Y\\) be continuous and \\(F\\) closed in \\(Y\\). What always holds?",
      "The complement of \\(F\\) is open in \\(Y\\). Its inverse image is open by continuity and equals the complement of \\(f^{-1}(F)\\) in \\(X\\).",
      "\\(f^{-1}(F)\\) is closed.",
      "\\(f^{-1}(F)\\) is always open.",
      "\\(f\\) is injective."
    ]
  },
  "top.continuity.basis": {
    "source": [
      "Y의 기저 B가 주어졌을 때 f:X→Y의 연속성 확인에 충분한 것은?",
      "임의의 열린집합은 기저 원소의 합집합이고 원상은 합집합과 교환한다.",
      "모든 기저 원소 B의 원상이 열린집합이다",
      "모든 x의 상이 열린집합이다",
      "기저 원소 하나의 원상만 열려 있다"
    ],
    "en": [
      "Given a basis \\(\\mathcal B\\) for \\(Y\\), what suffices to establish continuity of \\(f:X\\to Y\\)?",
      "Every open set is a union of basis elements, and inverse images commute with unions.",
      "The inverse image of every basis element is open.",
      "The image of every point \\(x\\) is open.",
      "The inverse image of just one basis element is open."
    ]
  },
  "top.continuity.discrete": {
    "source": [
      "이산공간 X에서 임의의 위상공간 Y로 가는 함수는?",
      "X의 모든 부분집합이 열려 있으므로 연속성 조건이 자동이다.",
      "항상 연속이다",
      "항상 단사이다",
      "항상 열린 사상이다"
    ],
    "en": [
      "What is true of any function from a discrete space \\(X\\) to an arbitrary topological space \\(Y\\)?",
      "Every subset of \\(X\\) is open, so continuity is automatic.",
      "It is always continuous.",
      "It is always injective.",
      "It is always an open map."
    ]
  },
  "top.continuity.indiscrete": {
    "source": [
      "두 점 이상을 가진 비이산(indiscrete, 열린집합이 ∅와 X뿐인) 공간 X에서 Hausdorff 공간 Y로 가는 연속함수는?",
      "서로 다른 상은 분리된 열린집합으로 구별되지만 그 원상은 비자명한 열린집합이 될 수 없다.",
      "항상 상수함수이다",
      "항상 단사이다",
      "항상 전사이다"
    ],
    "en": [
      "Let \\(X\\) be an indiscrete space with at least two points (only \\(\\varnothing\\) and \\(X\\) are open). What is true of every continuous function from \\(X\\) to a Hausdorff space \\(Y\\)?",
      "Distinct image points can be separated by disjoint open sets, whose inverse images would be nontrivial open sets.",
      "It is constant.",
      "It is injective.",
      "It is surjective."
    ]
  },
  "top.continuity.product": {
    "source": [
      "f:X→Y×Z가 곱위상에 대해 연속일 필요충분조건은?",
      "곱위상의 기저와 좌표사영의 연속성을 이용한다.",
      "두 좌표함수 모두 연속이다",
      "한 좌표함수만 연속이다",
      "f가 전사이다"
    ],
    "en": [
      "When is \\(f:X\\to Y\\times Z\\) continuous with respect to the product topology?",
      "Use the basis for the product topology and continuity of the coordinate projections.",
      "Both coordinate functions are continuous.",
      "Only one coordinate function is continuous.",
      "\\(f\\) is surjective."
    ]
  },
  "top.continuity.quotient": {
    "source": [
      "몫사상 q:X→Y와 함수 g:Y→Z에 대해 g의 연속성은?",
      "몫위상의 정의 U가 열림 iff q⁻¹(U)가 열림을 적용한다.",
      "g∘q의 연속성과 동치",
      "g∘q의 단사성과 동치",
      "q가 열린 사상일 때만 판정 가능"
    ],
    "en": [
      "Let \\(q:X\\to Y\\) be a quotient map and \\(g:Y\\to Z\\) a function. What characterizes continuity of \\(g\\)?",
      "By definition of the quotient topology, \\(U\\) is open if and only if \\(q^{-1}(U)\\) is open.",
      "It is equivalent to continuity of \\(g\\circ q\\).",
      "It is equivalent to injectivity of \\(g\\circ q\\).",
      "It can be determined only if \\(q\\) is open."
    ]
  },
  "top.continuity.closure": {
    "source": [
      "연속함수 f:X→Y와 A⊆X에 대해 항상 옳은 것은?",
      "cl f(A)의 원상은 A를 포함하는 닫힌집합이므로 cl A를 포함한다.",
      "f(cl A)⊆cl f(A)",
      "cl f(A)⊆f(cl A)",
      "두 집합은 항상 같다"
    ],
    "en": [
      "Let \\(f:X\\to Y\\) be continuous and \\(A\\subseteq X\\). Which statement always holds?",
      "The inverse image of \\(\\overline{f(A)}\\) is a closed set containing \\(A\\), hence contains \\(\\overline A\\).",
      "\\(f(\\overline A)\\subseteq\\overline{f(A)}\\)",
      "\\(\\overline{f(A)}\\subseteq f(\\overline A)\\)",
      "The two sets are always equal."
    ]
  },
  "top.continuity.closedmap": {
    "source": [
      "위상동형사상에 대해 반드시 성립하는 것은?",
      "역함수의 연속성으로 열린집합과 닫힌집합의 상을 판정한다.",
      "열린 사상이며 닫힌 사상이다",
      "항상 등거리사상이다",
      "항상 유계함수이다"
    ],
    "en": [
      "What must hold for a homeomorphism?",
      "Continuity of the inverse implies that images of open and closed sets are open and closed, respectively.",
      "It is both an open and a closed map.",
      "It is always an isometry.",
      "It is always a bounded function."
    ]
  },
  "top.continuity.subspace": {
    "source": [
      "부분공간 A⊆X의 열린집합은?",
      "부분공간 위상의 정의이다.",
      "A∩U (U는 X의 열린집합) 꼴",
      "항상 X에서도 열린집합",
      "항상 X의 닫힌집합"
    ],
    "en": [
      "What are the open sets of a subspace \\(A\\subseteq X\\)?",
      "This is the definition of the subspace topology.",
      "Sets of the form \\(A\\cap U\\), with \\(U\\) open in \\(X\\)",
      "Sets always open in \\(X\\)",
      "Sets always closed in \\(X\\)"
    ]
  },
  "top.continuity.bijection": {
    "source": [
      "항등함수 id:ℝ_discrete→ℝ_standard에 대해 옳은 것은?",
      "이산공간에서 출발하는 함수는 연속이나 역함수는 한 점 집합의 원상 때문에 연속이 아니다.",
      "연속 전단사이지만 위상동형은 아니다",
      "위상동형이다",
      "연속이지 않다"
    ],
    "en": [
      "Which statement holds for the identity map \\(\\mathrm{id}:\\mathbb R_{\\mathrm{discrete}}\\to\\mathbb R_{\\mathrm{standard}}\\)?",
      "Every function from a discrete space is continuous, but the inverse is not continuous since singletons are not open in the standard topology.",
      "It is a continuous bijection but not a homeomorphism.",
      "It is a homeomorphism.",
      "It is not continuous."
    ]
  },
  "top.continuity.pasting": {
    "source": [
      "유한 개의 닫힌 부분집합이 X를 덮고 각 제한함수가 연속이며 겹치는 곳에서 일치하면?",
      "붙임 보조정리에서 유한 닫힌 덮개를 사용한다.",
      "전체 함수는 연속이다",
      "전체 함수는 반드시 단사이다",
      "전체 함수는 반드시 열린 사상이다"
    ],
    "en": [
      "Suppose finitely many closed subsets cover \\(X\\), and the restrictions of a function to those subsets are continuous and agree on overlaps. What follows?",
      "The pasting lemma applies to a finite closed cover.",
      "The entire function is continuous.",
      "The entire function must be injective.",
      "The entire function must be open."
    ]
  },
  "top.continuity.graph": {
    "source": [
      "연속함수 f:X→Y에서 Y가 Hausdorff이면 그래프 Γ_f는?",
      "그래프는 연속 사상 (x,y)↦(f(x),y)에 의한 Y의 닫힌 대각선 원상이다.",
      "X×Y에서 닫혀 있다",
      "반드시 열려 있다",
      "반드시 콤팩트하다"
    ],
    "en": [
      "Let \\(f:X\\to Y\\) be continuous with \\(Y\\) Hausdorff. What is true of its graph \\(\\Gamma_f\\)?",
      "The graph is the inverse image of the closed diagonal in \\(Y\\times Y\\) under the continuous map \\((x,y)\\mapsto(f(x),y)\\).",
      "It is closed in \\(X\\times Y\\).",
      "It must be open.",
      "It must be compact."
    ]
  },
  "top.compact.cover": {
    "source": [
      "공간 X가 콤팩트하다는 뜻은?",
      "콤팩트성의 열린 덮개 정의이다.",
      "모든 열린 덮개에 유한 부분덮개가 있다",
      "열린집합이 유한 개이다",
      "모든 부분집합이 닫혀 있다"
    ],
    "en": [
      "What does it mean for a topological space \\(X\\) to be compact?",
      "This is the open-cover definition of compactness.",
      "Every open cover has a finite subcover.",
      "There are finitely many open sets.",
      "Every subset is closed."
    ]
  },
  "top.compact.image": {
    "source": [
      "콤팩트 공간 X의 연속상 f(X)에 대해?",
      "상의 열린 덮개를 원상으로 끌어와 유한 부분덮개를 선택한다.",
      "콤팩트하다",
      "항상 Hausdorff이다",
      "항상 유한하다"
    ],
    "en": [
      "What is true of the continuous image \\(f(X)\\) of a compact space \\(X\\)?",
      "Pull back an open cover of the image and select a finite subcover.",
      "It is compact.",
      "It is always Hausdorff.",
      "It is always finite."
    ]
  },
  "top.compact.hausdorff": {
    "source": [
      "Hausdorff 공간에서 콤팩트 부분집합은?",
      "콤팩트 부분집합에 속하지 않는 점 x를 이 집합의 각 점과 서로소 열린 근방으로 분리한다. 집합을 덮는 근방들에서 유한 부분덮개를 택하면, 이에 대응하는 x의 근방들의 교집합은 원래 집합과 만나지 않는 x의 열린 근방이다.",
      "닫혀 있다",
      "항상 열려 있다",
      "항상 연결되어 있다"
    ],
    "en": [
      "What is true of a compact subset of a Hausdorff space?",
      "Separate a point \\(x\\) outside the compact subset from each point of the subset by disjoint open neighborhoods. Choose a finite subcover of the subset. The intersection of the corresponding neighborhoods of \\(x\\) is an open neighborhood disjoint from the subset.",
      "It is closed.",
      "It is always open.",
      "It is always connected."
    ]
  },
  "top.compact.bijection": {
    "source": [
      "콤팩트 X에서 Hausdorff Y로 가는 연속 전단사 f는?",
      "X의 닫힌집합은 콤팩트이고 상은 Y에서 닫혀 있으므로 f는 닫힌 사상이다.",
      "위상동형사상이다",
      "역함수가 연속일 필요가 없다",
      "항상 등거리사상이다"
    ],
    "en": [
      "What is true of a continuous bijection \\(f:X\\to Y\\) from a compact space to a Hausdorff space?",
      "Closed subsets of \\(X\\) are compact and their images are closed in \\(Y\\), so \\(f\\) is a closed map.",
      "It is a homeomorphism.",
      "Its inverse need not be continuous.",
      "It is always an isometry."
    ]
  },
  "top.compact.heine": {
    "source": [
      "표준 위상 ℝⁿ의 부분집합 A가 콤팩트일 필요충분조건은?",
      "Heine–Borel 정리이다. 일반 거리공간에서는 닫힘과 유계만으로 충분하지 않다.",
      "닫혀 있고 유계이다",
      "유계이다",
      "닫혀 있다"
    ],
    "en": [
      "When is a subset \\(A\\) of \\(\\mathbb R^n\\) with the standard topology compact?",
      "This is the Heine–Borel theorem. In general metric spaces, closedness and boundedness are not sufficient.",
      "It is closed and bounded.",
      "It is bounded.",
      "It is closed."
    ]
  },
  "top.compact.metric": {
    "source": [
      "거리공간이 콤팩트일 필요충분조건은?",
      "완전유계성에서 Cauchy 부분수열을 만들고 완비성을 적용한다. 역은 콤팩트성의 표준 결과이다.",
      "완비이고 완전유계이다",
      "완비이고 유계이다",
      "가산이고 완비이다"
    ],
    "en": [
      "When is a metric space compact?",
      "Total boundedness gives a Cauchy subsequence, and completeness gives convergence. The converse is a standard consequence of compactness.",
      "It is complete and totally bounded.",
      "It is complete and bounded.",
      "It is countable and complete."
    ]
  },
  "top.compact.fip": {
    "source": [
      "콤팩트 공간의 닫힌집합족이 유한교차성질을 가지면?",
      "여집합의 열린 덮개에 콤팩트성의 정의를 적용한다.",
      "전체 교집합이 비어 있지 않다",
      "전체 합집합이 유한하다",
      "모든 집합이 열린집합이다"
    ],
    "en": [
      "If a family of closed subsets of a compact space has the finite intersection property, what follows?",
      "Apply the open-cover definition of compactness to their complements.",
      "The intersection of the entire family is nonempty.",
      "The union of the entire family is finite.",
      "Every set is open."
    ]
  },
  "top.compact.counter": {
    "source": [
      "무한 집합의 이산 거리 d(x,y)=1 (x≠y)를 생각하자. 이 공간은?",
      "모든 Cauchy 수열은 결국 일정하지만 한 점씩 이루어진 열린 덮개는 유한 부분덮개가 없다.",
      "완비이고 유계이지만 콤팩트하지 않다",
      "콤팩트하지만 완비가 아니다",
      "유계가 아니다"
    ],
    "en": [
      "Consider the discrete metric on an infinite set, with \\(d(x,y)=1\\) for \\(x\\ne y\\). What is true of this space?",
      "Every Cauchy sequence is eventually constant, but the cover by singletons has no finite subcover.",
      "It is complete and bounded but not compact.",
      "It is compact but not complete.",
      "It is unbounded."
    ]
  },
  "top.compact.closed": {
    "source": [
      "콤팩트 공간의 닫힌 부분공간은?",
      "닫힌 부분공간의 열린 덮개에서 각 원소를 부분공간과 전체 공간의 열린집합의 교집합으로 쓴다. 이 열린집합들에 부분공간의 여집합을 추가하면 전체 공간을 덮는다. 콤팩트성으로 유한 부분덮개를 택하고, 이를 부분공간에 제한한다.",
      "콤팩트하다",
      "항상 열린집합이다",
      "항상 Hausdorff이다"
    ],
    "en": [
      "What is true of a closed subspace of a compact space?",
      "Write each member of the subspace cover as the intersection of the subspace with an ambient open set. Add the complement of the closed subspace to these ambient open sets, take a finite subcover, and restrict it to the subspace.",
      "It is compact.",
      "It is always open.",
      "It is always Hausdorff."
    ]
  },
  "top.compact.product": {
    "source": [
      "두 콤팩트 공간 X,Y의 곱공간은?",
      "유한 곱의 콤팩트성 또는 Tychonoff 정리이다.",
      "콤팩트하다",
      "항상 연결이다",
      "항상 이산공간이다"
    ],
    "en": [
      "What is true of the product of two compact spaces \\(X,Y\\)?",
      "Use compactness of finite products, or Tychonoff's theorem.",
      "It is compact.",
      "It is always connected.",
      "It is always discrete."
    ]
  },
  "top.compact.extreme": {
    "source": [
      "공집합이 아닌 콤팩트 X와 연속함수 f:X→ℝ에 대해?",
      "연속상 f(X)는 ℝ의 공집합이 아닌 콤팩트 부분집합이다.",
      "최댓값과 최솟값이 존재한다",
      "항상 상수이다",
      "항상 미분가능하다"
    ],
    "en": [
      "Let \\(X\\) be nonempty and compact and \\(f:X\\to\\mathbb R\\) continuous. What follows?",
      "The image \\(f(X)\\) is a nonempty compact subset of \\(\\mathbb R\\).",
      "It attains a maximum and a minimum.",
      "It is always constant.",
      "It is always differentiable."
    ]
  },
  "top.compact.sequential": {
    "source": [
      "거리공간에서 모든 수열이 수렴 부분수열을 갖는 조건은?",
      "거리공간에서는 순차 콤팩트성과 콤팩트성이 동치이다.",
      "콤팩트성과 동치이다",
      "단순 유계성과 동치이다",
      "항상 완비성만으로 충분하다"
    ],
    "en": [
      "In a metric space, what is the condition that every sequence has a convergent subsequence equivalent to?",
      "Sequential compactness and compactness are equivalent in metric spaces.",
      "Compactness",
      "Boundedness alone",
      "Completeness alone is always sufficient."
    ]
  },
  "top.compact.finiteunion": {
    "source": [
      "공간 X의 유한 개 콤팩트 부분집합의 합집합은?",
      "각 부분집합의 유한 부분덮개를 합하면 유한 부분덮개를 얻는다.",
      "콤팩트하다",
      "항상 닫혀 있다",
      "항상 연결이다"
    ],
    "en": [
      "What is true of a finite union of compact subsets of a space \\(X\\)?",
      "Combine finite subcovers of the individual subsets.",
      "It is compact.",
      "It is always closed.",
      "It is always connected."
    ]
  },
  "top.connected.definition": {
    "source": [
      "연결공간의 열린 동시에 닫힌 부분집합은?",
      "비자명한 clopen 집합은 분리를 준다.",
      "공집합과 전체 공간뿐이다",
      "항상 한 점 집합이다",
      "모든 부분집합이다"
    ],
    "en": [
      "What are the subsets of a connected space that are both open and closed?",
      "A nontrivial clopen subset would give a separation.",
      "Only the empty set and the entire space",
      "Always singletons",
      "All subsets"
    ]
  },
  "top.connected.image": {
    "source": [
      "연결공간의 연속상은?",
      "상의 분리를 원상으로 끌어오면 원래 공간의 분리가 된다.",
      "연결되어 있다",
      "반드시 경로 연결이다",
      "항상 콤팩트하다"
    ],
    "en": [
      "What is true of the continuous image of a connected space?",
      "Pulling a separation of the image back gives a separation of the original space.",
      "It is connected.",
      "It must be path-connected.",
      "It is always compact."
    ]
  },
  "top.connected.real": {
    "source": [
      "표준 위상 ℝ의 공집합이 아닌 부분집합이 연결일 필요충분조건은?",
      "중간점이 빠지면 그 점을 기준으로 분리할 수 있고 구간은 연결이다.",
      "구간이다",
      "열린집합이다",
      "닫힌집합이다"
    ],
    "en": [
      "When is a nonempty subset of \\(\\mathbb R\\) with its standard topology connected?",
      "A missing intermediate point gives a separation, and intervals are connected.",
      "It is an interval.",
      "It is open.",
      "It is closed."
    ]
  },
  "top.connected.path": {
    "source": [
      "경로 연결성과 연결성의 관계로 옳은 것은?",
      "경로 연결인 공간의 분리는 [0,1]의 연결성에 모순이다. 위상수학자의 사인 곡선은 역의 반례이다.",
      "경로 연결이면 연결이다",
      "연결이면 항상 경로 연결이다",
      "두 성질은 무관하다"
    ],
    "en": [
      "Which statement correctly relates path-connectedness and connectedness?",
      "A separation of a path-connected space contradicts connectedness of \\([0,1]\\). The topologist's sine curve is a counterexample to the converse.",
      "Path-connectedness implies connectedness.",
      "Connectedness always implies path-connectedness.",
      "The two properties are unrelated."
    ]
  },
  "top.connected.components": {
    "source": [
      "공간 X의 연결 성분은 항상?",
      "연결집합의 폐포는 연결이고 성분의 극대성에 의해 폐포와 같다.",
      "닫혀 있다",
      "열려 있다",
      "경로 연결이다"
    ],
    "en": [
      "What is always true of the connected components of a space \\(X\\)?",
      "The closure of a connected subset is connected, so maximality implies that a component equals its closure.",
      "They are closed.",
      "They are open.",
      "They are path-connected."
    ]
  },
  "top.connected.union": {
    "source": [
      "연결집합족 {Aᵢ}가 공통점을 가진다면 합집합은?",
      "합집합의 분리가 있다면 공통점을 포함하는 쪽에 모든 Aᵢ가 들어가야 한다.",
      "연결이다",
      "반드시 콤팩트하다",
      "반드시 열린집합이다"
    ],
    "en": [
      "If a family of connected sets \\(\\{A_i\\}\\) has a common point, what is true of their union?",
      "In any separation of the union, each \\(A_i\\) must lie on the side containing the common point.",
      "It is connected.",
      "It must be compact.",
      "It must be open."
    ]
  },
  "top.connected.local": {
    "source": [
      "국소 경로 연결인 공간에서는?",
      "경로 성분이 열린집합이므로 한 연결 성분 안에 여러 경로 성분이 존재할 수 없다.",
      "연결 성분과 경로 성분이 일치한다",
      "항상 연결이다",
      "항상 단일연결이다"
    ],
    "en": [
      "What holds in a locally path-connected space?",
      "Path components are open, so a connected component cannot contain more than one path component.",
      "Connected components and path components coincide.",
      "It is always connected.",
      "It is always simply connected."
    ]
  },
  "top.connected.closure": {
    "source": [
      "연결 부분집합 A의 폐포에 대해 항상 참인 것은?",
      "폐포를 분리하면 조밀한 A가 두 쪽을 모두 만나므로 A도 분리된다.",
      "연결이다",
      "경로 연결이다",
      "콤팩트하다"
    ],
    "en": [
      "What is always true of the closure of a connected subset \\(A\\)?",
      "A separation of the closure would separate \\(A\\), since the dense subset \\(A\\) meets both sides.",
      "It is connected.",
      "It is path-connected.",
      "It is compact."
    ]
  },
  "top.connected.product": {
    "source": [
      "공집합이 아닌 연결공간 X,Y의 곱은?",
      "수평·수직 slice를 연결집합의 공통점 성질로 결합할 수 있다.",
      "연결이다",
      "항상 단일연결이다",
      "항상 콤팩트하다"
    ],
    "en": [
      "What is true of the product of two nonempty connected spaces \\(X,Y\\)?",
      "Combine horizontal and vertical slices using the common-point property of connected sets.",
      "It is connected.",
      "It is always simply connected.",
      "It is always compact."
    ]
  },
  "top.connected.discrete": {
    "source": [
      "이산공간이 연결일 필요충분조건은?",
      "두 점 이상이면 한 점 집합이 비자명 clopen이다. 공집합도 표준 정의로 연결이다.",
      "점이 최대 하나이다",
      "유한 공간이다",
      "가산 공간이다"
    ],
    "en": [
      "When is a discrete space connected?",
      "If there are at least two points, a singleton is a nontrivial clopen set. The empty space is connected under the standard definition.",
      "It has at most one point.",
      "It is finite.",
      "It is countable."
    ]
  },
  "top.connected.intermediate": {
    "source": [
      "연결공간 X의 연속 실수값 함수가 두 값 a<b를 취한다면?",
      "연속상은 ℝ의 연결집합, 즉 구간이다.",
      "a와 b 사이의 모든 값도 취한다",
      "그 두 값만 취한다",
      "항상 모든 실수값을 취한다"
    ],
    "en": [
      "If a continuous real-valued function on a connected space \\(X\\) takes two values \\(a<b\\), what follows?",
      "The continuous image is a connected subset of \\(\\mathbb R\\), hence an interval.",
      "It also takes every value between \\(a\\) and \\(b\\).",
      "It takes only those two values.",
      "It always takes every real value."
    ]
  },
  "top.connected.puncture": {
    "source": [
      "표준 위상에서 ℝ∖{0}과 ℝ²∖{0}의 연결 성분 수는 각각?",
      "실수직선에서는 원점이 분리점이며 평면에서는 원점을 우회하는 경로가 있다.",
      "2와 1",
      "1과 1",
      "2와 2"
    ],
    "en": [
      "How many connected components do \\(\\mathbb R\\setminus\\{0\\}\\) and \\(\\mathbb R^2\\setminus\\{0\\}\\) have in their standard topologies, respectively?",
      "The origin separates the real line, but in the plane a path can go around it.",
      "2 and 1",
      "1 and 1",
      "2 and 2"
    ]
  },
  "top.connected.locally": {
    "source": [
      "국소 연결 공간의 연결 성분은?",
      "연결 성분은 항상 닫히며, 국소 연결성으로 각 점의 연결 열린 근방이 해당 성분에 포함된다.",
      "열리고 닫혀 있다",
      "닫혀 있지만 절대로 열리지 않는다",
      "항상 경로 연결이다"
    ],
    "en": [
      "What is true of the connected components of a locally connected space?",
      "Components are always closed. Local connectedness gives each point a connected open neighborhood lying in its component.",
      "They are open and closed.",
      "They are closed but never open.",
      "They are always path-connected."
    ]
  },
  "at.pi1.circle": {
    "source": [
      "S¹의 기본군은?",
      "보편 피복 ℝ→S¹의 deck transformation 군은 ℤ이다.",
      "ℤ",
      "ℤ/2ℤ",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of \\(S^1\\)?",
      "The deck transformation group of the universal covering \\(\\mathbb R\\to S^1\\) is \\(\\mathbb Z\\).",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "The trivial group"
    ]
  },
  "at.pi1.contract": {
    "source": [
      "축약 가능한(contractible) 공간의 기본군은?",
      "점과 호모토피 동치이므로 기본군이 자명하다.",
      "자명군",
      "ℤ",
      "항상 비가환"
    ],
    "en": [
      "What is the fundamental group of a contractible space?",
      "A contractible space is homotopy equivalent to a point, whose fundamental group is trivial.",
      "The trivial group",
      "\\(\\mathbb Z\\)",
      "Always nonabelian"
    ]
  },
  "at.pi1.torus": {
    "source": [
      "토러스 T²의 기본군은?",
      "곱공간의 기본군은 기본군들의 직접곱이다.",
      "ℤ²",
      "자유군 F₂",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is the fundamental group of the torus \\(T^2\\)?",
      "The fundamental group of a product is the direct product of the fundamental groups.",
      "\\(\\mathbb Z^2\\)",
      "The free group \\(F_2\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.pi1.wedge": {
    "source": [
      "S¹∨S¹의 기본군은?",
      "van Kampen 정리로 두 무한 순환군의 자유곱을 얻는다.",
      "자유군 F₂",
      "ℤ²",
      "ℤ"
    ],
    "en": [
      "What is the fundamental group of \\(S^1\\vee S^1\\)?",
      "By van Kampen's theorem, it is the free product of two infinite cyclic groups.",
      "The free group \\(F_2\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "at.pi1.rp": {
    "source": [
      "n≥2일 때 ℝPⁿ의 기본군은?",
      "Sⁿ은 단일연결이고 antipodal quotient의 2겹 보편 피복이다.",
      "ℤ/2ℤ",
      "ℤ",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of \\(\\mathbb RP^n\\) for \\(n\\ge2\\)?",
      "The sphere \\(S^n\\) is simply connected and is the two-sheeted universal cover under the antipodal quotient.",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "The trivial group"
    ]
  },
  "at.pi1.surface": {
    "source": [
      "닫힌 연결 가향 genus 2 곡면의 기본군 표시 중 옳은 것은?",
      "표준 8각형의 2-cell 부착 관계식이 두 교환자의 곱이다. ℤ⁴는 아벨화이다.",
      "생성원 a,b,c,d; 관계식 [a,b][c,d]=1",
      "자유군 F₄",
      "ℤ⁴"
    ],
    "en": [
      "Which presentation describes the fundamental group of a closed connected orientable surface of genus two?",
      "The attaching relation of the standard octagonal 2-cell is the product of two commutators. The abelianization is \\(\\mathbb Z^4\\).",
      "Generators \\(a,b,c,d\\), with relation \\([a,b][c,d]=1\\)",
      "The free group \\(F_4\\)",
      "\\(\\mathbb Z^4\\)"
    ]
  },
  "at.pi1.basepoint": {
    "source": [
      "경로 연결 공간에서 기준점을 바꾸면 기본군은?",
      "두 기준점을 잇는 경로를 선택하여 켤레에 의한 동형을 만든다.",
      "동형이지만 일반적으로 표준적인 동형은 아니다",
      "항상 동일한 원소 집합이다",
      "반드시 아벨군이 된다"
    ],
    "en": [
      "What happens to the fundamental group when the basepoint is changed in a path-connected space?",
      "Choosing a path between the basepoints gives an isomorphism by conjugation along the path.",
      "The groups are isomorphic, but the isomorphism is not canonical in general.",
      "They always have exactly the same underlying set.",
      "The group must become abelian."
    ]
  },
  "at.pi1.puncture": {
    "source": [
      "ℝ²에서 서로 다른 두 점을 제거한 공간의 기본군은?",
      "두 원의 wedge로 변형수축할 수 있다.",
      "자유군 F₂",
      "ℤ²",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of the plane \\(\\mathbb R^2\\) with two distinct points removed?",
      "It deformation retracts onto a wedge of two circles.",
      "The free group \\(F_2\\)",
      "\\(\\mathbb Z^2\\)",
      "The trivial group"
    ]
  },
  "at.pi1.sphere": {
    "source": [
      "n≥2일 때 Sⁿ의 기본군은?",
      "두 열린 반구를 약간 확장해 덮고 경로 연결 교집합에 van Kampen 정리를 적용한다.",
      "자명군",
      "ℤ",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is the fundamental group of \\(S^n\\) for \\(n\\ge2\\)?",
      "Cover the sphere by slightly enlarged open hemispheres and apply van Kampen's theorem to their path-connected intersection.",
      "The trivial group",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.pi1.retract": {
    "source": [
      "부분공간 A⊆X에 retraction r:X→A가 존재하고 a∈A를 공통 basepoint로 택하면 포함사상 i가 π₁(A,a)→π₁(X,a)에 유도하는 사상은?",
      "r∘i=id_A이므로 r_*∘i_*=id이다.",
      "단사이다",
      "항상 전사이다",
      "항상 영사상이다"
    ],
    "en": [
      "Suppose a subspace \\(A\\subseteq X\\) admits a retraction \\(r:X\\to A\\). For a common basepoint \\(a\\in A\\), what is true of the induced homomorphism \\(i_*:\\pi_1(A,a)\\to\\pi_1(X,a)\\)?",
      "Since \\(r\\circ i=\\mathrm{id}_A\\), we have \\(r_*\\circ i_*=\\mathrm{id}\\).",
      "It is injective.",
      "It is always surjective.",
      "It is always the trivial homomorphism."
    ]
  },
  "at.pi1.cylinder": {
    "source": [
      "원기둥 S¹×[0,1]의 기본군은?",
      "S¹×{0}으로 변형수축한다.",
      "ℤ",
      "ℤ²",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of the cylinder \\(S^1\\times[0,1]\\)?",
      "It deformation retracts onto \\(S^1\\times\\{0\\}\\).",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "The trivial group"
    ]
  },
  "at.pi1.mobius": {
    "source": [
      "Möbius band의 기본군은?",
      "중심 원으로 변형수축한다.",
      "ℤ",
      "ℤ/2ℤ",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of the Möbius band?",
      "It deformation retracts onto its core circle.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "The trivial group"
    ]
  },
  "at.pi1.wedge-sphere": {
    "source": [
      "S¹∨S²의 기본군은?",
      "두 구면의 wedge에 van Kampen을 적용하면 ℤ*1이다.",
      "ℤ",
      "ℤ²",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of \\(S^1\\vee S^2\\)?",
      "Applying van Kampen's theorem to the wedge gives \\(\\mathbb Z*1\\).",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "The trivial group"
    ]
  },
  "at.pi1.product-nonabel": {
    "source": [
      "F₂를 기본군으로 갖는 경로 연결 공간 X와 S¹의 곱의 기본군은?",
      "곱공간의 기본군은 직접곱이다.",
      "F₂×ℤ",
      "F₃",
      "ℤ³"
    ],
    "en": [
      "Let \\(X\\) be path-connected with fundamental group \\(F_2\\). What is the fundamental group of \\(X\\times S^1\\)?",
      "The fundamental group of a product is the direct product of the fundamental groups.",
      "\\(F_2\\times\\mathbb Z\\)",
      "\\(F_3\\)",
      "\\(\\mathbb Z^3\\)"
    ]
  },
  "at.vankampen.hyp": {
    "source": [
      "고전적 van Kampen 정리의 두 열린집합 덮개에서 U,V와 U∩V에 필요한 연결 가정은?",
      "공통 기준점과 경로 연결 교집합을 가진 표준 정리를 적용한다. 비연결 교집합에는 추가 도구가 필요하다.",
      "모두 경로 연결",
      "U,V만 경로 연결이고 교집합은 임의",
      "모두 콤팩트"
    ],
    "en": [
      "In the classical van Kampen theorem for an open cover by two sets \\(U,V\\), what connectivity assumptions are required on \\(U,V,U\\cap V\\)?",
      "The standard theorem uses a common basepoint and a path-connected intersection. A disconnected intersection requires additional tools.",
      "All three are path-connected.",
      "Only \\(U,V\\) are path-connected, with no condition on the intersection.",
      "All three are compact."
    ]
  },
  "at.vankampen.simply": {
    "source": [
      "두 단일연결 열린집합의 교집합이 비어 있지 않고 경로 연결이면 두 집합의 합집합은?",
      "교집합이 비어 있지 않으므로 합집합은 경로 연결이다. van Kampen 정리에 의해 합집합의 기본군은 두 자명군의 자유곱의 몫군이므로 자명하다.",
      "단일연결",
      "항상 축약 가능",
      "항상 콤팩트"
    ],
    "en": [
      "What is the union of two simply connected open sets with a nonempty path-connected intersection?",
      "The nonempty intersection makes the union path-connected. By van Kampen’s theorem, its fundamental group is a quotient of the free product of two trivial groups, hence trivial.",
      "It is simply connected.",
      "It is always contractible.",
      "It is always compact."
    ]
  },
  "at.vankampen.free": {
    "source": [
      "X=U∪V가 표준 van Kampen 가정을 만족하고 U∩V가 단일연결이면 π₁(X)는?",
      "교집합 기본군에서 오는 관계가 없어 자유곱이 된다.",
      "π₁(U)*π₁(V)",
      "π₁(U)×π₁(V)",
      "항상 자명군"
    ],
    "en": [
      "Suppose \\(X=U\\cup V\\) satisfies the standard van Kampen hypotheses and \\(U\\cap V\\) is simply connected. What is \\(\\pi_1(X)\\)?",
      "There are no relations coming from the fundamental group of the intersection, so the result is a free product.",
      "\\(\\pi_1(U)*\\pi_1(V)\\)",
      "\\(\\pi_1(U)\\times\\pi_1(V)\\)",
      "Always the trivial group"
    ]
  },
  "at.vankampen.attach": {
    "source": [
      "경로 연결 CW 복합체 X에 루프 w를 따라 2-cell 하나를 붙이면 기본군은?",
      "부착 원의 상 w를 죽이는 최소 정규부분군으로 나눈다.",
      "π₁(X)/⟪w⟫",
      "π₁(X)*ℤ",
      "항상 자명군"
    ],
    "en": [
      "What is the fundamental group after attaching a 2-cell to a path-connected CW complex \\(X\\) along a loop \\(w\\)?",
      "Quotient by the smallest normal subgroup containing the attaching loop's class \\(w\\).",
      "\\(\\pi_1(X)/\\langle\\!\\langle w\\rangle\\!\\rangle\\)",
      "\\(\\pi_1(X)*\\mathbb Z\\)",
      "Always the trivial group"
    ]
  },
  "at.vankampen.higher": {
    "source": [
      "경로 연결 CW 복합체에 차원 n≥3인 cell을 붙이면 기본군은?",
      "부착 구 Sⁿ⁻¹가 단일연결이므로 새로운 기본군 관계가 생기지 않는다.",
      "변하지 않는다",
      "항상 자명해진다",
      "ℤ 인자가 추가된다"
    ],
    "en": [
      "What happens to the fundamental group when a cell of dimension \\(n\\ge3\\) is attached to a path-connected CW complex?",
      "The attaching sphere \\(S^{n-1}\\) is simply connected, so no new fundamental-group relations arise.",
      "It is unchanged.",
      "It always becomes trivial.",
      "A \\(\\mathbb Z\\) factor is added."
    ]
  },
  "at.vankampen.cyclic": {
    "source": [
      "S¹에 degree 5인 사상으로 2-cell을 붙인 공간의 기본군은?",
      "표시 ⟨a | a⁵=1⟩을 얻는다.",
      "ℤ/5ℤ",
      "ℤ",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of the space obtained by attaching a 2-cell to \\(S^1\\) by a map of degree five?",
      "The resulting presentation is \\(\\langle a\\mid a^5=1\\rangle\\).",
      "\\(\\mathbb Z/5\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "The trivial group"
    ]
  },
  "at.vankampen.commute": {
    "source": [
      "S¹∨S¹에 aba⁻¹b⁻¹을 따라 2-cell을 붙이면 기본군은?",
      "두 자유 생성원 사이에 가환 관계 하나를 부과하면 자유 아벨군 ℤ²이다.",
      "ℤ²",
      "F₂",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is the fundamental group after attaching a 2-cell to \\(S^1\\vee S^1\\) along \\(aba^{-1}b^{-1}\\)?",
      "Imposing a commutation relation on the two free generators gives the free abelian group \\(\\mathbb Z^2\\).",
      "\\(\\mathbb Z^2\\)",
      "\\(F_2\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.vankampen.relation": {
    "source": [
      "표시 ⟨a,b | b=1⟩인 군은?",
      "b와 관계식을 제거하면 자유 생성원 a 하나가 남는다.",
      "ℤ",
      "ℤ²",
      "자명군"
    ],
    "en": [
      "Which group has presentation \\(\\langle a,b\\mid b=1\\rangle\\)?",
      "Eliminating \\(b\\) and its relation leaves one free generator \\(a\\).",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "The trivial group"
    ]
  },
  "at.vankampen.kill": {
    "source": [
      "S¹∨S¹에 두 루프 a²와 b를 따라 각각 2-cell을 붙인 공간의 기본군은?",
      "표시 ⟨a,b | a²=1,b=1⟩에서 b를 제거한다.",
      "ℤ/2ℤ",
      "ℤ",
      "F₂"
    ],
    "en": [
      "What is the fundamental group of the space obtained by attaching two 2-cells to \\(S^1\\vee S^1\\), along \\(a^2\\) and \\(b\\), respectively?",
      "Eliminate \\(b\\) from the presentation \\(\\langle a,b\\mid a^2=1,b=1\\rangle\\).",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "\\(F_2\\)"
    ]
  },
  "at.vankampen.klein": {
    "source": [
      "Klein bottle의 표준 기본군 표시 중 옳은 것은?",
      "정사각형의 뒤집힌 변 식별에서 관계식 aba⁻¹b=1을 얻는다.",
      "⟨a,b | aba⁻¹=b⁻¹⟩",
      "⟨a,b | ab=ba⟩",
      "⟨a | a²=1⟩"
    ],
    "en": [
      "Which is a standard presentation of the fundamental group of the Klein bottle?",
      "The reversed edge identification of a square gives the relation \\(aba^{-1}b=1\\).",
      "\\(\\langle a,b\\mid aba^{-1}=b^{-1}\\rangle\\)",
      "\\(\\langle a,b\\mid ab=ba\\rangle\\)",
      "\\(\\langle a\\mid a^2=1\\rangle\\)"
    ]
  },
  "at.vankampen.tree": {
    "source": [
      "연결된 유한 그래프에 꼭짓점 6개, 변 9개가 있으면 기본군의 자유 랭크는?",
      "spanning tree의 5개 변을 수축하면 9−5=4개 원이 남는다.",
      "4",
      "3",
      "15"
    ],
    "en": [
      "What is the free rank of the fundamental group of a connected finite graph with six vertices and nine edges?",
      "Contracting the five edges of a spanning tree leaves \\(9-5=4\\) circles.",
      "4",
      "3",
      "15"
    ]
  },
  "at.vankampen.amalgam": {
    "source": [
      "van Kampen에서 교집합의 기본군 원소 w가 두 포함에 의해 a,b로 보내질 때 자유곱에 추가되는 관계는?",
      "동일한 교집합 루프에서 온 두 원소를 동일시한다.",
      "a=b",
      "a=b⁻¹ 항상",
      "a=b=1 항상"
    ],
    "en": [
      "In van Kampen's theorem, an element \\(w\\) of the intersection's fundamental group maps to \\(a,b\\) under the two inclusions. Which relation is imposed on the free product?",
      "The two elements arising from the same loop in the intersection are identified.",
      "\\(a=b\\)",
      "Always \\(a=b^{-1}\\)",
      "Always \\(a=b=1\\)"
    ]
  },
  "at.vankampen.kill-all": {
    "source": [
      "S¹∨S¹의 두 생성원 a,b 각각을 따라 2-cell을 붙이면 기본군은?",
      "두 생성원을 모두 죽이는 관계를 부과한다.",
      "자명군",
      "ℤ²",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is the fundamental group after attaching a 2-cell along each of the two generators \\(a,b\\) of \\(S^1\\vee S^1\\)?",
      "The relations kill both generators.",
      "The trivial group",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.covering.fiber": {
    "source": [
      "연결 기저공간 위 피복의 fiber 크기는?",
      "고르게 덮이는 근방에서 fiber 크기가 일정하고 연결성으로 전체에서 일정하다.",
      "기저공간의 점에 무관하다",
      "항상 1이다",
      "항상 무한이다"
    ],
    "en": [
      "What is true of the cardinality of the fibers of a covering over a connected base space?",
      "The fiber cardinality is locally constant on evenly covered neighborhoods, hence constant by connectedness.",
      "It is independent of the point of the base space.",
      "It is always one.",
      "It is always infinite."
    ]
  },
  "at.covering.lift": {
    "source": [
      "피복사상 p:E→B, 경로 γ:[0,1]→B의 lift를 유일하게 결정하는 자료는?",
      "경로 올리기 정리에 의해 시작점을 지정하면 유일한 lift가 존재한다.",
      "γ(0) 위의 시작점",
      "γ의 끝점만",
      "E의 임의 점"
    ],
    "en": [
      "Given a covering map \\(p:E\\to B\\) and a path \\(\\gamma:[0,1]\\to B\\), what data uniquely determine a lift of \\(\\gamma\\)?",
      "The path-lifting theorem gives a unique lift once a starting point is specified.",
      "A starting point over \\(\\gamma(0)\\)",
      "Only the endpoint of \\(\\gamma\\)",
      "An arbitrary point of \\(E\\)"
    ]
  },
  "at.covering.inject": {
    "source": [
      "피복사상이 기본군에 유도하는 준동형사상 p_*는?",
      "null-homotopy를 올려서 핵이 자명함을 보인다.",
      "단사이다",
      "항상 전사이다",
      "항상 영사상이다"
    ],
    "en": [
      "What is true of the induced homomorphism \\(p_*\\) on fundamental groups for a covering map?",
      "Lifting a null-homotopy shows that the kernel is trivial.",
      "It is injective.",
      "It is always surjective.",
      "It is always the trivial homomorphism."
    ]
  },
  "at.covering.degree": {
    "source": [
      "경로 연결 기저와 전체공간을 가진 n겹 피복에서 p_*π₁(E)의 지수는?",
      "fiber 위의 기본군 작용이 추이적이고 안정자가 p_*π₁(E)이다.",
      "n",
      "1",
      "n²"
    ],
    "en": [
      "For an \\(n\\)-sheeted covering with path-connected base and total space, what is the index of \\(p_*\\pi_1(E)\\) in \\(\\pi_1(B)\\)?",
      "The action of the fundamental group on the fiber is transitive and its stabilizer is \\(p_*\\pi_1(E)\\).",
      "\\(n\\)",
      "1",
      "\\(n^2\\)"
    ]
  },
  "at.covering.circle": {
    "source": [
      "p:S¹→S¹, p(z)=z⁶이 유도하는 ℤ→ℤ 기본군 사상은?",
      "한 바퀴 도는 경로가 상에서 여섯 바퀴 돈다.",
      "n↦6n",
      "n↦n/6",
      "n↦0"
    ],
    "en": [
      "What homomorphism \\(\\mathbb Z\\to\\mathbb Z\\) on fundamental groups is induced by \\(p:S^1\\to S^1,\\ p(z)=z^6\\)?",
      "A path going once around the circle maps to a path going around six times.",
      "\\(n\\mapsto6n\\)",
      "\\(n\\mapsto n/6\\)",
      "\\(n\\mapsto0\\)"
    ]
  },
  "at.covering.regular": {
    "source": [
      "연결·국소 경로 연결·반국소 단일연결 기저 위 연결 피복이 정규일 필요충분조건은?",
      "정규 피복 분류의 표준 판정법이다.",
      "대응 부분군이 π₁(B)의 정규부분군이다",
      "대응 부분군이 유한이다",
      "피복공간이 콤팩트이다"
    ],
    "en": [
      "When is a connected covering of a connected, locally path-connected, semilocally simply connected base regular?",
      "This is the standard criterion in the classification of regular coverings.",
      "The corresponding subgroup is normal in \\(\\pi_1(B)\\).",
      "The corresponding subgroup is finite.",
      "The covering space is compact."
    ]
  },
  "at.covering.universal": {
    "source": [
      "연결·국소 경로 연결·반국소 단일연결 공간의 보편 피복에 대응하는 부분군은?",
      "보편 피복은 단일연결이므로 유도된 기본군 상이 자명하다.",
      "자명부분군",
      "전체 기본군",
      "기본군의 중심"
    ],
    "en": [
      "Which subgroup corresponds to the universal cover of a connected, locally path-connected, semilocally simply connected space?",
      "The universal cover is simply connected, so the induced image of its fundamental group is trivial.",
      "The trivial subgroup",
      "The entire fundamental group",
      "The center of the fundamental group"
    ]
  },
  "at.covering.deck": {
    "source": [
      "경로 연결·국소 경로 연결인 기저 B 위 연결 정규 피복 E→B의 deck transformation 군은?",
      "정규 부분군에 대한 normalizer quotient가 전체 몫군이 된다.",
      "π₁(B)/p_*π₁(E)와 동형",
      "항상 π₁(B)와 동형",
      "항상 자명군"
    ],
    "en": [
      "What is the deck transformation group of a connected regular covering \\(E\\to B\\) with path-connected, locally path-connected base \\(B\\)?",
      "For a normal subgroup, the normalizer quotient is the quotient of the entire fundamental group.",
      "Isomorphic to \\(\\pi_1(B)/p_*\\pi_1(E)\\)",
      "Always isomorphic to \\(\\pi_1(B)\\)",
      "Always trivial"
    ]
  },
  "at.covering.cover-not": {
    "source": [
      "다음 중 피복사상이 아닌 것은?",
      "ℂ→ℂ, z↦z²는 원점의 어떤 근방에서도 단사가 아니므로 원점에서 국소 위상동형이 아니다.",
      "ℂ→ℂ, z↦z²",
      "S¹→S¹, z↦z²",
      "ℝ→S¹, t↦e^(2πit)"
    ],
    "en": [
      "Which of the following is not a covering map?",
      "The squaring map on \\(\\mathbb C\\) is not injective on any neighborhood of zero, so it is not a local homeomorphism there.",
      "\\(\\mathbb C\\to\\mathbb C,\\ z\\mapsto z^2\\)",
      "\\(S^1\\to S^1,\\ z\\mapsto z^2\\)",
      "\\(\\mathbb R\\to S^1,\\ t\\mapsto e^{2\\pi it}\\)"
    ]
  },
  "at.covering.simply": {
    "source": [
      "경로 연결인 단일연결 기저 B의 경로 연결 피복 E→B는?",
      "기본군 작용의 추이성과 자명성에서 fiber 크기가 1이다.",
      "위상동형사상이다",
      "항상 2겹 피복이다",
      "항상 무한겹 피복이다"
    ],
    "en": [
      "What is a path-connected covering \\(E\\to B\\) of a path-connected simply connected base \\(B\\)?",
      "The transitive action of the trivial fundamental group on the fiber forces the fiber to have one point.",
      "It is a homeomorphism.",
      "It is always a two-sheeted covering.",
      "It is always an infinite-sheeted covering."
    ]
  },
  "at.covering.composition": {
    "source": [
      "3겹 피복과 4겹 피복의 합성이 피복사상이라면 그 겹수는?",
      "아래쪽 피복의 각 원상점 위에 위쪽 피복의 겹수만큼 원상점이 있으므로 합성의 겹수는 3×4=12이다.",
      "12",
      "7",
      "1"
    ],
    "en": [
      "If the composition of a three-sheeted and a four-sheeted covering is a covering map, how many sheets does it have?",
      "Each point in a fiber of the lower covering has as many preimages as the upper covering has sheets. The sheet counts multiply to give \\(3\\times4=12\\).",
      "12",
      "7",
      "1"
    ]
  },
  "at.covering.looplift": {
    "source": [
      "피복 p:(E,e)→(B,b)에서 b 기반 루프 γ의 e 시작 lift가 닫힐 필요충분조건은?",
      "lift가 루프이면 그 상이 γ이며 역은 호모토피 올리기 정리로 얻는다.",
      "[γ]∈p_*π₁(E,e)",
      "[γ]가 반드시 자명하다",
      "γ가 모든 점에서 일정하다"
    ],
    "en": [
      "For a covering \\(p:(E,e)\\to(B,b)\\), when is the lift starting at \\(e\\) of a loop \\(\\gamma\\) based at \\(b\\) itself a loop?",
      "If the lift is a loop, its image is \\(\\gamma\\). The converse follows from the homotopy-lifting theorem.",
      "\\([\\gamma]\\in p_*\\pi_1(E,e)\\)",
      "\\([\\gamma]\\) must be trivial.",
      "\\(\\gamma\\) is constant."
    ]
  },
  "at.covering.circlecover": {
    "source": [
      "연결된 7겹 원 S¹의 피복에 해당하는 ℤ의 부분군은?",
      "ℤ의 지수 7 부분군은 7ℤ 하나뿐이다.",
      "7ℤ",
      "ℤ/7ℤ",
      "{0}"
    ],
    "en": [
      "Which subgroup of \\(\\mathbb Z\\) corresponds to a connected seven-sheeted covering of \\(S^1\\)?",
      "The unique subgroup of index seven in \\(\\mathbb Z\\) is \\(7\\mathbb Z\\).",
      "\\(7\\mathbb Z\\)",
      "\\(\\mathbb Z/7\\mathbb Z\\)",
      "\\(\\{0\\}\\)"
    ]
  },
  "at.homology.cycles": {
    "source": [
      "사슬복합체 (Cₙ,∂ₙ)의 n차 호몰로지는?",
      "∂ₙ∂ₙ₊₁=0이므로 경계는 사이클의 부분군이다.",
      "ker ∂ₙ / im ∂ₙ₊₁",
      "im ∂ₙ / ker ∂ₙ₊₁",
      "Cₙ / Cₙ₊₁"
    ],
    "en": [
      "What is the \\(n\\)th homology of a chain complex \\((C_n,\\partial_n)\\)?",
      "Since \\(\\partial_n\\partial_{n+1}=0\\), the boundaries form a subgroup of the cycles.",
      "\\(\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}\\)",
      "\\(\\operatorname{im}\\partial_n/\\ker\\partial_{n+1}\\)",
      "\\(C_n/C_{n+1}\\)"
    ]
  },
  "at.homology.hzero": {
    "source": [
      "공집합이 아닌 경로 연결 공간 X의 정수계수 H₀(X)는?",
      "H₀는 경로 성분으로 생성되는 자유 아벨군이다.",
      "ℤ",
      "0",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is \\(H_0(X;\\mathbb Z)\\) for a nonempty path-connected space \\(X\\)?",
      "The group \\(H_0\\) is free abelian on the path components.",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.homology.sphere": {
    "source": [
      "n≥1인 Sⁿ의 reduced integral homology는?",
      "구의 표준 CW 복합체 또는 Mayer–Vietoris로 계산한다.",
      "차수 n에서 ℤ, 나머지에서 0",
      "모든 차수에서 ℤ",
      "차수 0에서만 ℤ"
    ],
    "en": [
      "What is the reduced integral homology of \\(S^n\\) for \\(n\\ge1\\)?",
      "Use the standard CW structure of a sphere or the Mayer–Vietoris sequence.",
      "\\(\\mathbb Z\\) in degree \\(n\\) and zero in every other degree",
      "\\(\\mathbb Z\\) in every degree",
      "\\(\\mathbb Z\\) only in degree zero"
    ]
  },
  "at.homology.torus": {
    "source": [
      "T²의 정수계수 H₁과 H₂는?",
      "표준 CW 구조에서 1-cell 두 개와 2-cell 하나의 cellular boundary가 모두 0이다.",
      "ℤ², ℤ",
      "ℤ, ℤ²",
      "ℤ/2ℤ, 0"
    ],
    "en": [
      "What are the integral homology groups \\(H_1\\) and \\(H_2\\) of \\(T^2\\)?",
      "In the standard CW structure, the cellular boundary maps involving the two 1-cells and the single 2-cell are all zero.",
      "\\(\\mathbb Z^2,\\mathbb Z\\)",
      "\\(\\mathbb Z,\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\mathbb Z,0\\)"
    ]
  },
  "at.homology.rp2": {
    "source": [
      "ℝP²의 정수계수 H₁,H₂는?",
      "cellular boundary ∂₂는 2배, ∂₁은 0이다.",
      "ℤ/2ℤ, 0",
      "ℤ, ℤ",
      "0, ℤ/2ℤ"
    ],
    "en": [
      "What are the integral homology groups \\(H_1,H_2\\) of \\(\\mathbb RP^2\\)?",
      "The cellular boundary \\(\\partial_2\\) is multiplication by two and \\(\\partial_1=0\\).",
      "\\(\\mathbb Z/2\\mathbb Z,0\\)",
      "\\(\\mathbb Z,\\mathbb Z\\)",
      "\\(0,\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.homology.abelian": {
    "source": [
      "경로 연결 공간 X의 H₁(X;ℤ)는 무엇과 동형인가?",
      "1차 Hurewicz 정리이다.",
      "π₁(X)의 아벨화",
      "π₁(X) 자체가 항상 동형",
      "π₂(X)"
    ],
    "en": [
      "To what group is \\(H_1(X;\\mathbb Z)\\) isomorphic for a path-connected space \\(X\\)?",
      "This is the degree-one Hurewicz theorem.",
      "The abelianization of \\(\\pi_1(X)\\)",
      "Always \\(\\pi_1(X)\\) itself",
      "\\(\\pi_2(X)\\)"
    ]
  },
  "at.homology.chain": {
    "source": [
      "사슬복합체 0→ℤ → ℤ→0에서 유일한 비영 미분 C₂→C₁이 6배이면 H₁은?",
      "∂₁=0, im ∂₂=6ℤ이므로 몫은 ℤ/6ℤ이다.",
      "ℤ/6ℤ",
      "ℤ",
      "0"
    ],
    "en": [
      "Consider the chain complex \\(0\\to\\mathbb Z\\to\\mathbb Z\\to0\\) whose only nonzero differential \\(C_2\\to C_1\\) is multiplication by six. What is \\(H_1\\)?",
      "Since \\(\\partial_1=0\\) and \\(\\operatorname{im}\\partial_2=6\\mathbb Z\\), the quotient is \\(\\mathbb Z/6\\mathbb Z\\).",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "0"
    ]
  },
  "at.homology.wedge": {
    "source": [
      "S²∨S²의 정수계수 H₂는?",
      "두 2-cell의 cellular boundary가 0이고 3-cell은 없다.",
      "ℤ²",
      "ℤ",
      "0"
    ],
    "en": [
      "What is \\(H_2(S^2\\vee S^2;\\mathbb Z)\\)?",
      "The cellular boundary of each of the two 2-cells is zero, and there are no 3-cells.",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "0"
    ]
  },
  "at.homology.homotopy": {
    "source": [
      "호모토피 동치인 두 공간은?",
      "특이 호몰로지는 호모토피 불변량이다.",
      "모든 차수의 정수계수 호몰로지 군이 동형이다",
      "항상 위상동형이다",
      "항상 같은 차원의 다양체이다"
    ],
    "en": [
      "What is true of two homotopy equivalent spaces?",
      "Singular homology is a homotopy invariant.",
      "Their integral homology groups are isomorphic in every degree.",
      "They are always homeomorphic.",
      "They are always manifolds of the same dimension."
    ]
  },
  "at.homology.disk": {
    "source": [
      "Dⁿ의 양의 차수 정수계수 호몰로지는?",
      "원판은 축약 가능하다.",
      "모두 0",
      "차수 n에서 ℤ",
      "차수 1에서 ℤ"
    ],
    "en": [
      "What are the positive-degree integral homology groups of \\(D^n\\)?",
      "A disk is contractible.",
      "All zero",
      "\\(\\mathbb Z\\) in degree \\(n\\)",
      "\\(\\mathbb Z\\) in degree one"
    ]
  },
  "at.homology.components": {
    "source": [
      "경로 성분이 정확히 4개인 공간의 정수계수 H₀는?",
      "H₀는 경로 성분을 기저로 하는 자유 아벨군이다.",
      "ℤ⁴",
      "ℤ/4ℤ",
      "0"
    ],
    "en": [
      "What is \\(H_0(X;\\mathbb Z)\\) for a space \\(X\\) with exactly four path components?",
      "The group \\(H_0\\) is free abelian with basis indexed by path components.",
      "\\(\\mathbb Z^4\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "0"
    ]
  },
  "at.homology.euler": {
    "source": [
      "닫힌 연결 가향 genus 3 곡면의 Euler characteristic은?",
      "χ=2−2g이다.",
      "−4",
      "−2",
      "6"
    ],
    "en": [
      "What is the Euler characteristic of a closed connected orientable surface of genus three?",
      "\\(\\chi=2-2g\\).",
      "\\(-4\\)",
      "\\(-2\\)",
      "6"
    ]
  },
  "at.homology.boundary": {
    "source": [
      "사슬복합체의 모든 차수에서 ∂ₙ=0이면?",
      "핵은 Cₙ 전체이고 경계는 0이다.",
      "Hₙ≅Cₙ",
      "Hₙ=0 항상",
      "Hₙ≅Cₙ₊₁"
    ],
    "en": [
      "What follows if all differentials \\(\\partial_n\\) of a chain complex are zero?",
      "The kernel is all of \\(C_n\\) and the group of boundaries is zero.",
      "\\(H_n\\cong C_n\\)",
      "Always \\(H_n=0\\)",
      "\\(H_n\\cong C_{n+1}\\)"
    ]
  },
  "at.homology.sphere-product": {
    "source": [
      "S²×S³의 정수계수 H₅는?",
      "Künneth 정리에서 H₂(S²)⊗H₃(S³)≅ℤ이다.",
      "ℤ",
      "0",
      "ℤ²"
    ],
    "en": [
      "What is \\(H_5(S^2\\times S^3;\\mathbb Z)\\)?",
      "By the Künneth theorem, \\(H_2(S^2)\\otimes H_3(S^3)\\cong\\mathbb Z\\).",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z^2\\)"
    ]
  },
  "at.homology.rp3": {
    "source": [
      "ℝP³의 정수계수 H₃는?",
      "ℝP³는 닫힌 연결 가향 3-다양체이다.",
      "ℤ",
      "0",
      "ℤ/2ℤ"
    ],
    "en": [
      "What is \\(H_3(\\mathbb RP^3;\\mathbb Z)\\)?",
      "The space \\(\\mathbb RP^3\\) is a closed connected orientable 3-manifold.",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  }
});
