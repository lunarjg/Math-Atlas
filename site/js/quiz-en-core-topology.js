// Authored English translations of core topology.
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
      "여집합의 원상은 원상의 여집합이다.",
      "f⁻¹(F)는 닫혀 있다",
      "f(F)는 닫혀 있다",
      "f는 단사이다"
    ],
    "en": [
      "Let \\(f:X\\to Y\\) be continuous and \\(F\\) closed in \\(Y\\). What always holds?",
      "Inverse images commute with complements.",
      "\\(f^{-1}(F)\\) is closed.",
      "\\(f(F)\\) is closed.",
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
      "외부 점과 각 내부 점을 분리한 뒤 콤팩트성으로 유한 개의 분리 근방을 선택한다.",
      "닫혀 있다",
      "항상 열려 있다",
      "항상 연결되어 있다"
    ],
    "en": [
      "What is true of a compact subset of a Hausdorff space?",
      "Separate an exterior point from each point in the subset, then use compactness to select finitely many separating neighborhoods.",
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
      "부분공간 덮개에 닫힌 부분공간의 여집합을 추가하여 전체를 덮는다.",
      "콤팩트하다",
      "항상 열린집합이다",
      "항상 Hausdorff이다"
    ],
    "en": [
      "What is true of a closed subspace of a compact space?",
      "Add the complement of the closed subspace to its open cover to obtain a cover of the entire space.",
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
  }
});
