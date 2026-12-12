MA.quizEnglish.register({
  "depth.girsanov.q10": {
    "source": [
      "fixed horizon T≥4에서 dQ=exp(3B_T−9T/2)dP이면 E_Q B_4는?",
      "B_t−θt가 Q-Brownian이다."
    ],
    "en": [
      "On a fixed horizon \\(T\\ge 4\\), suppose \\(dQ=\\exp(3B_T-9T/2)\\,dP\\). What is \\(\\mathbb E_Q[B_4]\\)?",
      "Under \\(Q\\), the process \\(B_t-\\theta t\\) is a Brownian motion, with \\(\\theta=3\\) here."
    ]
  },
  "depth.localtime.q01": {
    "source": [
      "standard Brownian local time L_t^a의 occupation density normalization은?",
      "시간 occupation measure의 공간 density이다.",
      "∫₀ᵗ f(B_s)ds=∫_R f(a)L_t^a da",
      "∫₀ᵗ f(B_s)ds=f(a)L_t^a 항상",
      "L_t^a=B_t−a"
    ],
    "en": [
      "What occupation density formula fixes the normalization of standard Brownian local time \\(L_t^a\\)?",
      "Local time is the spatial density of the occupation measure.",
      "\\(\\int_0^t f(B_s)\\,ds=\\int_{\\mathbb R} f(a)L_t^a\\,da\\)",
      "Always \\(\\int_0^t f(B_s)\\,ds=f(a)L_t^a\\)",
      "\\(L_t^a=B_t-a\\)"
    ]
  },
  "depth.localtime.q02": {
    "source": [
      "continuous semimartingale의 symmetric local time convention에서 Tanaka formula for |X_t−a|의 local-time coefficient는?",
      "standard symmetric normalization이다.",
      "1",
      "2",
      "0"
    ],
    "en": [
      "In the symmetric local time convention for a continuous semimartingale, what is the coefficient of local time in Tanaka's formula for \\(\\lvert X_t-a\\rvert\\)?",
      "This is the standard symmetric normalization.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q03": {
    "source": [
      "fixed a에서 Brownian local time t↦L_t^a의 monotonicity는?",
      "방문 occupation이 누적된다.",
      "nondecreasing",
      "strictly decreasing",
      "항상 constant"
    ],
    "en": [
      "For fixed \\(a\\), how does Brownian local time \\(t\\mapsto L_t^a\\) vary with \\(t\\)?",
      "Occupation accumulates as time passes.",
      "It is nondecreasing.",
      "It is strictly decreasing.",
      "It is always constant."
    ]
  },
  "depth.localtime.q04": {
    "source": [
      "local time measure dL_t^a의 support는?",
      "level a에서만 증가한다.",
      "{t:B_t=a}에 포함",
      "항상 전체 time interval",
      "{t:B_t≠a}에 포함"
    ],
    "en": [
      "Where is the local time measure \\(dL_t^a\\) supported?",
      "Local time increases only when the path is at level \\(a\\).",
      "Its support is contained in \\(\\{t:B_t=a\\}\\).",
      "Its support is always the whole time interval.",
      "Its support is contained in \\(\\{t:B_t\\ne a\\}\\)."
    ]
  },
  "depth.localtime.q05": {
    "source": [
      "Brownian B₀=0의 Tanaka formula는?",
      "absolute value의 generalized Itô formula이다.",
      "|B_t|=∫₀ᵗ sign(B_s)dB_s+L_t^0",
      "|B_t|=B_t+L_t^0",
      "|B_t|=B_t²"
    ],
    "en": [
      "For Brownian motion starting at \\(B_0=0\\), what is Tanaka's formula?",
      "This is the generalized Itô formula for the absolute value function.",
      "\\(\\lvert B_t\\rvert=\\int_0^t\\operatorname{sgn}(B_s)\\,dB_s+L_t^0\\)",
      "\\(\\lvert B_t\\rvert=B_t+L_t^0\\)",
      "\\(\\lvert B_t\\rvert=B_t^2\\)"
    ]
  },
  "depth.localtime.q06": {
    "source": [
      "Brownian local time의 spatial integral ∫_R L_t^a da는?",
      "occupation density formula에 f=1을 대입한다.",
      "t",
      "B_t",
      "0"
    ],
    "en": [
      "What is the spatial integral \\(\\int_{\\mathbb R} L_t^a\\,da\\) of Brownian local time?",
      "Set \\(f=1\\) in the occupation density formula.",
      "\\(t\\)",
      "\\(B_t\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q07": {
    "source": [
      "time 5에서 ∫_R L_5^a da는?",
      "total occupation time이다."
    ],
    "en": [
      "At time \\(5\\), what is \\(\\int_{\\mathbb R} L_5^a\\,da\\)?",
      "It is the total occupation time."
    ]
  },
  "depth.localtime.q08": {
    "source": [
      "Brownian path가 [0,t] 동안 level a에 도달하지 않았다면 L_t^a는?",
      "support property이다.",
      "0",
      "항상 t",
      "항상 1"
    ],
    "en": [
      "If the Brownian path has not reached level \\(a\\) during \\([0,t]\\), what is \\(L_t^a\\)?",
      "This follows from the support property of local time.",
      "\\(0\\)",
      "Always \\(t\\)",
      "Always \\(1\\)"
    ]
  },
  "depth.localtime.q09": {
    "source": [
      "B₀=0에서 E[L_t^0]의 값은?",
      "Tanaka의 martingale term 평균이 0이고 E|N(0,t)|=√(2t/π)이다.",
      "√(2t/π)",
      "t",
      "0"
    ],
    "en": [
      "For Brownian motion starting at \\(B_0=0\\), what is \\(\\mathbb E[L_t^0]\\)?",
      "The martingale term in Tanaka's formula has expectation zero, and \\(\\mathbb E\\lvert N(0,t)\\rvert=\\sqrt{2t/\\pi}\\).",
      "\\(\\sqrt{2t/\\pi}\\)",
      "\\(t\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q10": {
    "source": [
      "L_0^a는?",
      "초기 occupation time은 0이다.",
      "0",
      "1",
      "a"
    ],
    "en": [
      "What is \\(L_0^a\\)?",
      "There is no occupation time at the initial instant.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(a\\)"
    ]
  },
  "depth4.product.q01": {
    "source": [
      "product topology의 기본 열린집합을 나타내는 조건은?",
      "product topology의 basis는 유한 개 좌표에 조건을 준 cylinder이다.",
      "유한 개 좌표에서만 열린집합을 제한한다",
      "모든 좌표에서 동시에 임의의 열린집합을 제한한다",
      "정확히 한 좌표에서만 제한한다"
    ],
    "en": [
      "How are basic open sets in the product topology specified?",
      "A basis for the product topology consists of cylinder sets with restrictions in finitely many coordinates.",
      "Restrict finitely many coordinates to open sets and leave the others unrestricted.",
      "Choose an arbitrary open set in every coordinate, with no restriction on how many are proper.",
      "Restrict exactly one coordinate."
    ]
  },
  "depth4.product.q02": {
    "source": [
      "box topology와 product topology가 유한 곱에서 가지는 관계는?",
      "유한 개 좌표라는 제한이 자동으로 만족된다.",
      "두 위상이 일치한다",
      "box topology가 항상 더 엄격히 세밀하다",
      "product topology가 항상 더 세밀하다"
    ],
    "en": [
      "How do the box topology and the product topology compare on a finite product?",
      "With finitely many factors, the finite-coordinate restriction is automatic.",
      "The two topologies coincide.",
      "The box topology is always strictly finer.",
      "The product topology is always finer."
    ]
  },
  "depth4.product.q03": {
    "source": [
      "product topology를 준 곱공간 ∏X_i로 가는 함수 f가 연속일 필요충분조건은?",
      "product topology는 projection들을 연속으로 만드는 가장 약한 위상이다.",
      "모든 π_i∘f가 연속이다",
      "모든 π_i∘f가 열린 사상이다",
      "각 좌표함수가 단사이다"
    ],
    "en": [
      "When is a map \\(f\\) into \\(\\prod_i X_i\\), equipped with the product topology, continuous?",
      "The product topology is the coarsest topology making all coordinate projections continuous.",
      "Every \\(\\pi_i\\circ f\\) is continuous.",
      "Every \\(\\pi_i\\circ f\\) is an open map.",
      "Every coordinate map is injective."
    ]
  },
  "depth4.product.q04": {
    "source": [
      "family of sets가 finite intersection property를 갖는다는 뜻은?",
      "전체 교집합과 유한 교집합을 구별해야 한다.",
      "모든 유한 부분족의 교집합이 비어 있지 않다",
      "전체 교집합이 반드시 비어 있지 않다",
      "모든 두 집합이 서로소이다"
    ],
    "en": [
      "What does it mean for a family of sets to have the finite intersection property?",
      "Distinguish the full intersection from intersections of finite subfamilies.",
      "Every finite subfamily has nonempty intersection.",
      "The intersection of the entire family must be nonempty.",
      "Every two sets are disjoint."
    ]
  },
  "depth4.product.q05": {
    "source": [
      "Tychonoff theorem의 결론은?",
      "일반 곱에 대한 compactness 정리이다.",
      "compact 공간들의 임의 곱은 product topology에서 compact이다",
      "compact 공간들의 임의 box product는 compact이다",
      "compact 공간들의 무한 곱은 항상 metrizable이다"
    ],
    "en": [
      "What does Tychonoff's theorem assert?",
      "It is a compactness theorem for arbitrary products.",
      "An arbitrary product of compact spaces is compact in the product topology.",
      "An arbitrary box product of compact spaces is compact.",
      "An infinite product of compact spaces is always metrizable."
    ]
  },
  "depth4.product.q06": {
    "source": [
      "compact 공간 X에서 닫힌집합족이 finite intersection property를 가지면?",
      "여집합들의 열린 덮개에 compactness를 적용한다.",
      "전체 교집합은 비어 있지 않다",
      "전체 교집합은 반드시 열린집합이다",
      "어떤 유한 부분족이 X를 덮는다"
    ],
    "en": [
      "In a compact space \\(X\\), suppose a family of closed sets has the finite intersection property. What follows?",
      "Apply compactness to the open cover by complements.",
      "The whole family has nonempty intersection.",
      "The intersection of the family must be open.",
      "Some finite subfamily covers \\(X\\)."
    ]
  },
  "depth4.product.q07": {
    "source": [
      "{0,1}^ℕ의 product topology에서 각 좌표가 discrete일 때 첫 세 좌표가 모두 0인 cylinder는?",
      "유한 좌표에서 clopen 조건을 주었다.",
      "clopen이다",
      "열리지만 닫히지 않는다",
      "닫히지만 열리지 않는다"
    ],
    "en": [
      "In \\(\\{0,1\\}^{\\mathbb N}\\) with the product topology and discrete factors, what kind of set is the cylinder where the first three coordinates are all zero?",
      "It imposes clopen conditions on finitely many coordinates.",
      "It is clopen.",
      "It is open but not closed.",
      "It is closed but not open."
    ]
  },
  "depth4.product.q08": {
    "source": [
      "ℝ^ℕ에서 모든 좌표가 (−1,1)에 속하는 집합은?",
      "product neighborhood는 제한하지 않는 좌표를 남긴다.",
      "box topology에서는 열리고 product topology에서는 열리지 않는다",
      "두 위상에서 모두 열린다",
      "두 위상에서 모두 닫힌다"
    ],
    "en": [
      "In \\(\\mathbb R^{\\mathbb N}\\), consider the set where every coordinate belongs to \\((-1,1)\\). In which topology is it open?",
      "Basic product neighborhoods leave some coordinates unrestricted.",
      "It is open in the box topology but not in the product topology.",
      "It is open in both topologies.",
      "It is closed in both topologies."
    ]
  },
  "depth4.product.q09": {
    "source": [
      "각 X_n={0,1}인 countable product에서 서로 다른 두 점을 분리할 방법은?",
      "서로 다른 두 점은 적어도 한 좌표에서 다르다.",
      "값이 다른 한 좌표의 cylinder를 택한다",
      "모든 좌표가 서로 달라야 한다",
      "각 점을 singleton open으로 택한다"
    ],
    "en": [
      "How can two distinct points in a countable product of copies of \\(\\{0,1\\}\\) be separated?",
      "Two distinct points differ in at least one coordinate.",
      "Use disjoint cylinders defined by their values in a coordinate where they differ.",
      "They must differ in every coordinate.",
      "Use the two singleton sets as open neighborhoods."
    ]
  },
  "depth4.product.q10": {
    "source": [
      "compact product ∏[0,1]에서 각 닫힌 조건의 유한 부분족이 해를 가진다. 전체 조건은?",
      "Tychonoff와 closed-set finite intersection property를 결합한다.",
      "공통 해가 존재한다",
      "해가 유일해야 한다",
      "조건이 가산일 때만 해가 존재한다"
    ],
    "en": [
      "In a compact product of copies of \\([0,1]\\), every finite subfamily of a collection of closed constraints has a solution. What follows for the entire collection?",
      "Use Tychonoff's theorem and the finite intersection property for closed sets.",
      "The constraints have a common solution.",
      "The solution must be unique.",
      "A solution exists only if there are countably many constraints."
    ]
  },
  "depth4.paracompact.q01": {
    "source": [
      "open cover가 locally finite라는 뜻은?",
      "point-finite보다 강한 조건이다.",
      "각 점이 유한 개의 cover member와 만나는 근방을 가진다",
      "각 점이 정확히 한 cover member에 속한다",
      "cover member가 모두 유한집합이다"
    ],
    "en": [
      "What does it mean for an open cover to be locally finite?",
      "Local finiteness is stronger than point-finiteness.",
      "Each point has a neighborhood meeting only finitely many members of the cover.",
      "Each point belongs to exactly one member of the cover.",
      "Every member of the cover is a finite set."
    ]
  },
  "depth4.paracompact.q02": {
    "source": [
      "open cover V가 open cover U의 refinement라는 뜻은?",
      "refinement는 더 세밀한 cover를 뜻한다.",
      "각 V의 원소가 U의 어떤 원소에 포함된다",
      "각 U의 원소가 V의 모든 원소에 포함된다",
      "U와 V는 동일한 집합족이다"
    ],
    "en": [
      "When does an open cover \\(\\mathcal V\\) refine an open cover \\(\\mathcal U\\)?",
      "A refinement consists of finer covering sets.",
      "Every member of \\(\\mathcal V\\) is contained in some member of \\(\\mathcal U\\).",
      "Every member of \\(\\mathcal U\\) is contained in every member of \\(\\mathcal V\\).",
      "\\(\\mathcal U\\) and \\(\\mathcal V\\) are the same family."
    ]
  },
  "depth4.paracompact.q03": {
    "source": [
      "Hausdorff 공간의 paracompactness에 대한 표준 정의는?",
      "compactness와 달리 refinement를 허용한다.",
      "모든 열린 덮개가 locally finite 열린 refinement를 갖는다",
      "모든 열린 덮개가 유한 부분덮개를 갖는다",
      "모든 열린 덮개가 서로소인 refinement를 갖는다"
    ],
    "en": [
      "What is the standard definition of paracompactness for a Hausdorff space?",
      "Unlike compactness, paracompactness allows one to refine the original open cover.",
      "Every open cover has a locally finite open refinement.",
      "Every open cover has a finite subcover.",
      "Every open cover has a pairwise disjoint refinement."
    ]
  },
  "depth4.paracompact.q04": {
    "source": [
      "subordinate partition of unity의 support 조건은?",
      "국소적으로 합을 이루는 함수가 cover에 맞추어져 있다.",
      "각 함수의 support가 대응하는 cover member에 포함된다",
      "각 함수가 모든 cover member에서 1이다",
      "함수들의 support가 반드시 서로소이다"
    ],
    "en": [
      "What is the support condition for a subordinate partition of unity?",
      "The family of functions is adapted to the given cover.",
      "The support of each function is contained in its corresponding member of the cover.",
      "Each function equals one on every member of the cover.",
      "The supports must be pairwise disjoint."
    ]
  },
  "depth4.paracompact.q05": {
    "source": [
      "모든 metric space에 대해 성립하는 정리는?",
      "Stone의 paracompactness 정리이다.",
      "paracompact이다",
      "compact이다",
      "locally compact이다"
    ],
    "en": [
      "Which statement holds for every metric space?",
      "This is Stone's paracompactness theorem.",
      "It is paracompact.",
      "It is compact.",
      "It is locally compact."
    ]
  },
  "depth4.paracompact.q06": {
    "source": [
      "regular T₁ space가 second countable이면?",
      "Urysohn metrization theorem을 적용한다.",
      "metrizable이다",
      "반드시 compact이다",
      "반드시 connected이다"
    ],
    "en": [
      "What follows if a regular \\(T_1\\) space is second-countable?",
      "Apply Urysohn's metrization theorem.",
      "It is metrizable.",
      "It must be compact.",
      "It must be connected."
    ]
  },
  "depth4.paracompact.q07": {
    "source": [
      "ℝ의 열린집합족 { (n−1,n+1):n∈ℤ }는?",
      "모든 점 주변에서 유한 개 정수 중심의 구간만 만난다.",
      "locally finite cover이다",
      "point-finite이지만 locally finite가 아니다",
      "cover가 아니다"
    ],
    "en": [
      "How would you classify the family \\(\\{(n-1,n+1):n\\in\\mathbb Z\\}\\) in \\(\\mathbb R\\)?",
      "A sufficiently small neighborhood of any point meets only finitely many of the intervals with integer centers.",
      "It is a locally finite cover.",
      "It is point-finite but not locally finite.",
      "It is not a cover."
    ]
  },
  "depth4.paracompact.q08": {
    "source": [
      "ℝ에서 { (−1/n,1/n):n≥1 }는 0에서 locally finite인가?",
      "0의 모든 근방이 무한 개 집합과 만난다.",
      "아니다",
      "그렇다",
      "0이 열린점일 때만 정의된다"
    ],
    "en": [
      "Is the family \\(\\{(-1/n,1/n):n\\ge 1\\}\\) locally finite at \\(0\\) in \\(\\mathbb R\\)?",
      "Every neighborhood of \\(0\\) meets infinitely many members of the family.",
      "No.",
      "Yes.",
      "The notion is defined only if \\(\\{0\\}\\) is open."
    ]
  },
  "depth4.paracompact.q09": {
    "source": [
      "compact Hausdorff space의 열린 덮개에서 유한 부분덮개를 골랐다. 그 부분덮개는?",
      "유한 집합족은 locally finite이다.",
      "locally finite refinement이다",
      "반드시 서로소인 refinement이다",
      "원래 덮개보다 더 큰 원소만 가진다"
    ],
    "en": [
      "Choose a finite subcover of an open cover of a compact Hausdorff space. What property does it have?",
      "Every finite family is locally finite.",
      "It is a locally finite refinement.",
      "It must be a pairwise disjoint refinement.",
      "Its members are all larger than the sets in the original cover."
    ]
  },
  "depth4.paracompact.q10": {
    "source": [
      "paracompact Hausdorff space의 열린 덮개 위에서 정의한 실수값 연속함수들을 전역 가중합으로 합칠 때 필요한 도구는?",
      "국소유한성은 각 점 근방에서 가중합을 유한합으로 만든다.",
      "subordinate locally finite partition of unity",
      "모든 열린집합의 공통 원소",
      "well-ordering of all points"
    ],
    "en": [
      "What tool lets you combine real-valued continuous functions defined on an open cover of a paracompact Hausdorff space into a global weighted sum?",
      "Local finiteness makes the weighted sum finite in a neighborhood of each point.",
      "A subordinate locally finite partition of unity",
      "A point common to all the open sets",
      "A well-ordering of all the points"
    ]
  },
  "depth4.baire.q01": {
    "source": [
      "topological space에서 nowhere dense subset A의 정의는?",
      "A 자체의 interior만 비어 있는 것보다 강하다.",
      "closure(A)의 interior가 공집합이다",
      "A의 closure가 공집합이다",
      "A의 complement가 유한집합이다"
    ],
    "en": [
      "What does it mean for a subset \\(A\\) of a topological space to be nowhere dense?",
      "It is stronger than requiring \\(A\\) itself to have empty interior.",
      "The interior of \\(\\overline A\\) is empty.",
      "The closure of \\(A\\) is empty.",
      "The complement of \\(A\\) is finite."
    ]
  },
  "depth4.baire.q02": {
    "source": [
      "meager set의 정의는?",
      "first category set이라고도 한다.",
      "가산 개 nowhere dense set의 합집합",
      "유한 개 compact set의 합집합",
      "모든 점이 isolated인 집합"
    ],
    "en": [
      "What is a meager set?",
      "It is also called a set of first category.",
      "A countable union of nowhere dense sets",
      "A finite union of compact sets",
      "A set in which every point is isolated"
    ]
  },
  "depth4.baire.q03": {
    "source": [
      "Baire space를 dense open sets로 특징짓는 조건은?",
      "열린 조건과 가산성이 중요하다.",
      "가산 개 dense open set의 교집합이 dense이다",
      "임의 개 dense set의 교집합이 open이다",
      "모든 dense subset이 closed이다"
    ],
    "en": [
      "Which condition involving dense open sets characterizes a Baire space?",
      "Both openness and countability are essential.",
      "Every countable intersection of dense open sets is dense.",
      "Every arbitrary intersection of dense sets is open.",
      "Every dense subset is closed."
    ]
  },
  "depth4.baire.q04": {
    "source": [
      "comeager subset A의 정의는?",
      "residual set이라는 용어도 쓰인다.",
      "공간에서 A의 여집합이 meager이다",
      "A가 compact이다",
      "A가 반드시 open이다"
    ],
    "en": [
      "What does it mean for a subset \\(A\\) to be comeager?",
      "Such a set is also called residual.",
      "Its complement in the space is meager.",
      "\\(A\\) is compact.",
      "\\(A\\) must be open."
    ]
  },
  "depth4.baire.q05": {
    "source": [
      "Baire category theorem에 의해 complete metric space는?",
      "완비성으로 nested balls를 구성할 수 있다.",
      "Baire space이다",
      "항상 compact이다",
      "항상 separable이다"
    ],
    "en": [
      "By the Baire category theorem, what property does every complete metric space have?",
      "Completeness allows a nested-ball argument.",
      "It is a Baire space.",
      "It is always compact.",
      "It is always separable."
    ]
  },
  "depth4.baire.q06": {
    "source": [
      "locally compact Hausdorff space에 대한 category 정리는?",
      "local compactness와 Hausdorff 조건으로 Baire 성질을 얻는다.",
      "Baire space이다",
      "항상 complete metric space이다",
      "항상 countable이다"
    ],
    "en": [
      "What does the Baire category theorem imply for a locally compact Hausdorff space?",
      "Local compactness and the Hausdorff property imply the Baire property.",
      "It is a Baire space.",
      "It is always a complete metric space.",
      "It is always countable."
    ]
  },
  "depth4.baire.q07": {
    "source": [
      "ℚ⊂ℝ의 closure와 nowhere dense 여부는?",
      "ℚ는 dense이지만 interior는 비어 있다.",
      "closure는 ℝ이고 nowhere dense가 아니다",
      "closure는 ℚ이고 nowhere dense이다",
      "closure는 공집합이다"
    ],
    "en": [
      "What is the closure of \\(\\mathbb Q\\subseteq\\mathbb R\\), and is \\(\\mathbb Q\\) nowhere dense in \\(\\mathbb R\\)?",
      "The rational numbers are dense even though their interior is empty.",
      "The closure is \\(\\mathbb R\\), and \\(\\mathbb Q\\) is not nowhere dense.",
      "The closure is \\(\\mathbb Q\\), and \\(\\mathbb Q\\) is nowhere dense.",
      "The closure is empty."
    ]
  },
  "depth4.baire.q08": {
    "source": [
      "ℚ 자체에 subspace topology를 주면 Baire space인가?",
      "ℚ는 countable이고 singleton들이 nowhere dense이다.",
      "아니다",
      "그렇다",
      "완비 metric이 항상 존재한다"
    ],
    "en": [
      "Is \\(\\mathbb Q\\) a Baire space with its subspace topology from \\(\\mathbb R\\)?",
      "The space \\(\\mathbb Q\\) is countable, and every singleton in it is nowhere dense.",
      "No.",
      "Yes.",
      "It always has a compatible complete metric."
    ]
  },
  "depth4.baire.q09": {
    "source": [
      "ℝ에서 irrational numbers의 집합은?",
      "그 여집합 ℚ는 가산 singleton의 합집합이다.",
      "comeager이다",
      "nowhere dense이다",
      "meager이면서 open이다"
    ],
    "en": [
      "How is the set of irrational numbers classified in \\(\\mathbb R\\)?",
      "Its complement \\(\\mathbb Q\\) is a countable union of singletons.",
      "It is comeager.",
      "It is nowhere dense.",
      "It is meager and open."
    ]
  },
  "depth4.baire.q10": {
    "source": [
      "비어 있지 않은 complete metric space를 가산 개 닫힌 nowhere dense set으로 덮을 수 있는가?",
      "Baire theorem은 공간 자체가 meager일 수 없음을 말한다.",
      "불가능하다",
      "항상 가능하다",
      "공간이 uncountable일 때만 가능하다"
    ],
    "en": [
      "Can a nonempty complete metric space be covered by countably many closed nowhere dense sets?",
      "The Baire theorem says that the space is not meager in itself.",
      "No.",
      "Yes, always.",
      "Only if the space is uncountable."
    ]
  },
  "depth4.uniform.q01": {
    "source": [
      "uniform space에서 entourage의 역할은?",
      "entourage는 X×X의 부분집합이다.",
      "두 점이 균일하게 가깝다는 관계를 나타낸다",
      "한 점의 open neighborhood 하나를 지정한다",
      "두 점 사이의 순서를 정의한다"
    ],
    "en": [
      "What is the role of an entourage in a uniform space?",
      "An entourage is a subset of \\(X\\times X\\).",
      "It represents a relation of uniform closeness between two points.",
      "It specifies one open neighborhood of a single point.",
      "It defines an order on pairs of points."
    ]
  },
  "depth4.uniform.q02": {
    "source": [
      "uniformity의 각 entourage가 반드시 포함하는 집합은?",
      "각 점은 자기 자신과 균일하게 가깝다.",
      "diagonal Δ_X",
      "X×X 전체",
      "X×∅"
    ],
    "en": [
      "Which set must every entourage in a uniformity contain?",
      "Every point is uniformly close to itself.",
      "The diagonal \\(\\Delta_X\\)",
      "All of \\(X\\times X\\)",
      "\\(X\\times\\varnothing\\)"
    ]
  },
  "depth4.uniform.q03": {
    "source": [
      "entourage의 composition U∘V의 정의는?",
      "관계의 합성으로 정의한다.",
      "어떤 y에 대해 (x,y)∈U, (y,z)∈V인 (x,z)의 집합",
      "U∩V",
      "U×V"
    ],
    "en": [
      "How is the composition \\(U\\circ V\\) of two entourages defined?",
      "Use composition of relations.",
      "The set of \\((x,z)\\) for which some \\(y\\) satisfies \\((x,y)\\in U\\) and \\((y,z)\\in V\\)",
      "\\(U\\cap V\\)",
      "\\(U\\times V\\)"
    ]
  },
  "depth4.uniform.q04": {
    "source": [
      "uniformly continuous map f:X→Y의 entourage 조건은?",
      "가까움의 제어가 점에 의존하지 않는다.",
      "모든 Y의 entourage V에 대해 (f×f)⁻¹(V)가 X의 entourage이다",
      "각 V의 역상이 singleton이다",
      "f가 bijective이다"
    ],
    "en": [
      "What entourage condition characterizes uniform continuity of \\(f:X\\to Y\\)?",
      "The control of closeness does not depend on the points.",
      "For every entourage \\(V\\) of \\(Y\\), \\((f\\times f)^{-1}(V)\\) is an entourage of \\(X\\).",
      "The preimage of every \\(V\\) is a singleton.",
      "\\(f\\) is bijective."
    ]
  },
  "depth4.uniform.q05": {
    "source": [
      "uniform continuity는 induced topologies에 관해 무엇을 함의하는가?",
      "entourage 조건에서 각 점의 neighborhood 조건을 얻는다.",
      "continuity",
      "compactness",
      "injectivity"
    ],
    "en": [
      "What does uniform continuity imply for the induced topologies?",
      "The entourage condition gives the neighborhood criterion at each point.",
      "Continuity",
      "Compactness",
      "Injectivity"
    ]
  },
  "depth4.uniform.q06": {
    "source": [
      "metric spaces 사이의 uniformly continuous map은 Cauchy sequence를 어떻게 보내는가?",
      "입력의 tail pairwise distance를 균일하게 제어한다.",
      "Cauchy sequence로 보낸다",
      "항상 convergent sequence로 보낸다",
      "eventually constant sequence로 보낸다"
    ],
    "en": [
      "What happens to Cauchy sequences under a uniformly continuous map between metric spaces?",
      "Uniform continuity controls the distances between all sufficiently late image terms.",
      "They remain Cauchy.",
      "They always converge.",
      "They become eventually constant."
    ]
  },
  "depth4.uniform.q07": {
    "source": [
      "usual metric의 ℝ에서 U={(x,y):거리(x,y)<2}라 할 때 U∘U는?",
      "중점을 경유하면 역포함도 얻는다.",
      "거리(x,z)<4인 쌍",
      "거리(x,z)<2인 쌍",
      "거리(x,z)<1인 쌍"
    ],
    "en": [
      "In the usual metric on \\(\\mathbb R\\), let \\(U=\\{(x,y):d(x,y)<2\\}\\). What is \\(U\\circ U\\)?",
      "Using the midpoint gives the reverse inclusion.",
      "Pairs with \\(d(x,z)<4\\)",
      "Pairs with \\(d(x,z)<2\\)",
      "Pairs with \\(d(x,z)<1\\)"
    ]
  },
  "depth4.uniform.q08": {
    "source": [
      "f(x)=x²:ℝ→ℝ이 usual metrics에 대해 uniformly continuous인가?",
      "x_n=n, y_n=n+1/n이면 거리 차는 0으로 가지만 함숫값 차는 2로 간다.",
      "아니다",
      "그렇다",
      "bounded domain에서만 연속이다"
    ],
    "en": [
      "Is \\(f(x)=x^2\\) uniformly continuous on \\(\\mathbb R\\) with the usual metrics?",
      "For \\(x_n=n\\) and \\(y_n=n+1/n\\), the input distance tends to zero but the output distance tends to \\(2\\).",
      "No.",
      "Yes.",
      "It is continuous only on bounded domains."
    ]
  },
  "depth4.uniform.q09": {
    "source": [
      "metric d와 min(d,1)이 만드는 uniformity의 관계는?",
      "반지름 1보다 작은 entourage들이 동일하다.",
      "동일하다",
      "항상 서로 다르다",
      "d가 compact일 때만 동일하다"
    ],
    "en": [
      "How are the uniformities induced by \\(d\\) and \\(\\min(d,1)\\) related?",
      "Their basic entourages of radius less than \\(1\\) agree.",
      "They are identical.",
      "They always differ.",
      "They agree only when \\(d\\) makes the space compact."
    ]
  },
  "depth4.uniform.q10": {
    "source": [
      "metric space의 Cauchy sequence가 completion에서 동일한 점을 나타내는 표준 조건은?",
      "completion은 이 동치관계로 Cauchy sequences를 몫낸다.",
      "대응하는 항 사이의 거리가 0으로 수렴한다",
      "두 수열의 처음 항이 같다",
      "두 수열의 항이 모두 정확히 같다"
    ],
    "en": [
      "When do two Cauchy sequences represent the same point in a metric completion?",
      "The completion is the quotient by this equivalence relation.",
      "The distances between corresponding terms tend to zero.",
      "The sequences start at the same point.",
      "The sequences agree term by term."
    ]
  },
  "depth4.jones.q01": {
    "source": [
      "Kauffman bracket을 oriented link invariant로 정규화할 때 추가로 쓰는 diagram 정보는?",
      "Reidemeister I에 의한 bracket의 factor를 writhe로 보정한다.",
      "writhe",
      "Seifert circle 수만",
      "bridge number만"
    ],
    "en": [
      "What extra diagram data normalizes the Kauffman bracket to an invariant of oriented links?",
      "The writhe correction cancels the factor introduced by Reidemeister I.",
      "Writhe",
      "Only the number of Seifert circles",
      "Only bridge number"
    ]
  },
  "depth4.jones.q02": {
    "source": [
      "oriented link diagram의 writhe는?",
      "양의 crossing과 음의 crossing을 부호와 함께 센다.",
      "crossing sign들의 합",
      "crossing 수의 제곱",
      "각 component의 genus 합"
    ],
    "en": [
      "What is the writhe of an oriented link diagram?",
      "Count positive and negative crossings with their signs.",
      "The sum of crossing signs",
      "The square of the crossing count",
      "The sum of the genera of the components"
    ]
  },
  "depth4.jones.q03": {
    "source": [
      "Jones polynomial의 unknot normalization으로 통상 사용하는 값은?",
      "이 convention에서 skein relation과 함께 invariant를 정한다.",
      "V_unknot(t)=1",
      "V_unknot(t)=0",
      "V_unknot(t)=t−1"
    ],
    "en": [
      "What is the usual normalization of the Jones polynomial of the unknot?",
      "Together with the skein relation, this convention specifies the invariant.",
      "\\(V_{\\mathrm{unknot}}(t)=1\\)",
      "\\(V_{\\mathrm{unknot}}(t)=0\\)",
      "\\(V_{\\mathrm{unknot}}(t)=t-1\\)"
    ]
  },
  "depth4.jones.q04": {
    "source": [
      "Kauffman bracket state sum에서 state란 무엇인가?",
      "한 state는 모든 crossing의 smoothing을 선택한다.",
      "각 crossing에서 두 smoothing 중 하나를 선택한 것",
      "crossing들의 임의 순열",
      "각 component에 실수 가중치를 부여한 것"
    ],
    "en": [
      "What is a state in the Kauffman bracket state sum?",
      "A state specifies a smoothing at every crossing.",
      "A choice of one of two smoothings at every crossing",
      "An arbitrary permutation of the crossings",
      "An assignment of a real weight to each component"
    ]
  },
  "depth4.jones.q05": {
    "source": [
      "정규화된 Jones polynomial에서 mirror image에 대한 관계는?",
      "crossing change under reflection은 변수 역수를 유도한다.",
      "V_mK(t)=V_K(t⁻¹)",
      "V_mK(t)=−V_K(t)",
      "V_mK(t)=tV_K(t)"
    ],
    "en": [
      "How does the normalized Jones polynomial change under mirroring?",
      "Reflection switches the crossings, which inverts the variable.",
      "\\(V_{mK}(t)=V_K(t^{-1})\\)",
      "\\(V_{mK}(t)=-V_K(t)\\)",
      "\\(V_{mK}(t)=tV_K(t)\\)"
    ]
  },
  "depth4.jones.q06": {
    "source": [
      "두 knots의 connected sum에 대한 Jones polynomial 관계는?",
      "정규화된 Jones invariant는 connected sum에서 곱셈적이다.",
      "V_(K#J)=V_K V_J",
      "V_(K#J)=V_K+V_J",
      "V_(K#J)=V_K−V_J"
    ],
    "en": [
      "How does the Jones polynomial behave under connected sum of two knots?",
      "The normalized invariant is multiplicative under connected sum.",
      "\\(V_{K\\mathbin{\\#}J}=V_KV_J\\)",
      "\\(V_{K\\mathbin{\\#}J}=V_K+V_J\\)",
      "\\(V_{K\\mathbin{\\#}J}=V_K-V_J\\)"
    ]
  },
  "depth4.jones.q07": {
    "source": [
      "양의 crossing 7개, 음의 crossing 3개인 diagram의 writhe는?",
      "7−3=4이다."
    ],
    "en": [
      "What is the writhe of a diagram with seven positive crossings and three negative crossings?",
      "\\(7-3=4\\)."
    ]
  },
  "depth4.jones.q08": {
    "source": [
      "V_K(t)=t²+t⁴−t⁵이면 mirror의 Jones polynomial에서 가장 낮은 exponent는?",
      "모든 exponent의 부호를 바꾼다."
    ],
    "en": [
      "If \\(V_K(t)=t^2+t^4-t^5\\), what is the smallest exponent in the Jones polynomial of its mirror?",
      "Negate every exponent."
    ]
  },
  "depth4.jones.q09": {
    "source": [
      "Kauffman bracket convention ⟨D⊔O⟩=(−A²−A⁻²)⟨D⟩, ⟨O⟩=1에서 3-component unlink의 bracket은?",
      "기존 원 하나에 두 원을 더하므로 factor가 두 번 곱해진다.",
      "(−A²−A⁻²)²",
      "−A²−A⁻²",
      "1"
    ],
    "en": [
      "Under the convention \\(\\langle D\\sqcup O\\rangle=(-A^2-A^{-2})\\langle D\\rangle\\) and \\(\\langle O\\rangle=1\\), what is the bracket of the three-component unlink?",
      "Add two circles to one circle, multiplying by the factor twice.",
      "\\((-A^2-A^{-2})^2\\)",
      "\\(-A^2-A^{-2}\\)",
      "\\(1\\)"
    ]
  },
  "depth4.jones.q10": {
    "source": [
      "어떤 knot의 Jones polynomial이 t↦t⁻¹에서 불변이 아니다. 무엇을 결론낼 수 있는가?",
      "amphichiral knot의 Jones polynomial은 mirror relation을 만족해야 한다.",
      "그 knot은 amphichiral이 아니다",
      "그 knot은 prime이다",
      "그 knot은 반드시 alternating이다"
    ],
    "en": [
      "A knot's Jones polynomial is not invariant under \\(t\\mapsto t^{-1}\\). What follows?",
      "An amphichiral knot must have the same Jones polynomial as its mirror.",
      "The knot is not amphichiral.",
      "The knot is prime.",
      "The knot is necessarily alternating."
    ]
  },
  "depth4.alexander.q01": {
    "source": [
      "S³ 안의 knot exterior X의 infinite cyclic cover를 정하는 표준 homomorphism은?",
      "abelianization에서 meridian을 1로 보낸다.",
      "π₁(X)→H₁(X;ℤ)≅ℤ",
      "π₁(X)→ℤ/2ℤ만",
      "π₁(X)→0"
    ],
    "en": [
      "Which standard homomorphism determines the infinite cyclic cover of a knot exterior \\(X\\) in \\(S^3\\)?",
      "Under the standard identification, abelianization sends a meridian to \\(1\\).",
      "\\(\\pi_1(X)\\to H_1(X;\\mathbb Z)\\cong\\mathbb Z\\)",
      "Only \\(\\pi_1(X)\\to\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\pi_1(X)\\to 0\\)"
    ]
  },
  "depth4.alexander.q02": {
    "source": [
      "Alexander module에 ℤ[t,t⁻¹] 작용을 주는 t는?",
      "deck group이 module action을 준다.",
      "infinite cyclic cover의 deck transformation generator",
      "knot diagram의 crossing 번호",
      "Seifert surface의 boundary point"
    ],
    "en": [
      "What represents \\(t\\) in the \\(\\mathbb Z[t,t^{-1}]\\)-action on the Alexander module?",
      "The action comes from the deck group.",
      "A generator of the deck group of the infinite cyclic cover",
      "A crossing number in the diagram",
      "A boundary point of a Seifert surface"
    ]
  },
  "depth4.alexander.q03": {
    "source": [
      "Alexander polynomial의 Laurent polynomial unit ambiguity는?",
      "ℤ[t,t⁻¹]의 unit은 ±t^k이다.",
      "±t^k",
      "임의의 nonzero integer 배",
      "임의의 polynomial 더하기"
    ],
    "en": [
      "What is the Laurent polynomial unit ambiguity of the Alexander polynomial?",
      "The units of \\(\\mathbb Z[t,t^{-1}]\\) are precisely \\(\\pm t^k\\).",
      "Multiplication by \\(\\pm t^k\\)",
      "Multiplication by any nonzero integer",
      "Addition of any polynomial"
    ]
  },
  "depth4.alexander.q04": {
    "source": [
      "oriented Seifert surface의 Seifert matrix entry의 표준 표현은?",
      "한 cycle을 양의 normal 방향으로 밀어 linking number를 계산한다.",
      "lk(a_i⁺,a_j)",
      "교점 수의 절댓값만",
      "a_i와 a_j의 길이의 곱"
    ],
    "en": [
      "What is the standard formula for an entry of the Seifert matrix of an oriented Seifert surface?",
      "Push one cycle in the positive normal direction and take the linking number.",
      "\\(\\operatorname{lk}(a_i^+,a_j)\\)",
      "Only the absolute value of the intersection count",
      "The product of the lengths of \\(a_i\\) and \\(a_j\\)"
    ]
  },
  "depth4.alexander.q05": {
    "source": [
      "Seifert matrix V에서 Alexander polynomial을 계산하는 determinant는 unit을 무시하면?",
      "Alexander module의 presentation으로 얻는다.",
      "det(V−tVᵀ)",
      "det(V+tI)",
      "tr(V−tVᵀ)"
    ],
    "en": [
      "Which expression gives the Alexander polynomial from a Seifert matrix \\(V\\), up to multiplication by a unit?",
      "It comes from a presentation of the Alexander module.",
      "\\(\\det(V-tV^{\\mathsf T})\\)",
      "\\(\\det(V+tI)\\)",
      "\\(\\operatorname{tr}(V-tV^{\\mathsf T})\\)"
    ]
  },
  "depth4.alexander.q06": {
    "source": [
      "S³ 안의 knot의 Alexander polynomial breadth와 Seifert genus g의 표준 부등식은?",
      "minimal genus Seifert surface의 matrix는 크기 2g이다.",
      "breadth Δ_K≤2g",
      "breadth Δ_K≥4g",
      "breadth Δ_K=g 항상"
    ],
    "en": [
      "What inequality relates the breadth of the Alexander polynomial of a knot in \\(S^3\\) to its Seifert genus \\(g\\)?",
      "A minimal-genus Seifert surface gives a matrix of size \\(2g\\).",
      "\\(\\operatorname{breadth}\\Delta_K\\le 2g\\)",
      "\\(\\operatorname{breadth}\\Delta_K\\ge 4g\\)",
      "\\(\\operatorname{breadth}\\Delta_K=g\\) always"
    ]
  },
  "depth4.alexander.q07": {
    "source": [
      "Δ(t)=t²−3t+1의 breadth는?",
      "최고 exponent 2에서 최저 exponent 0을 뺀다."
    ],
    "en": [
      "What is the breadth of \\(\\Delta(t)=t^2-3t+1\\)?",
      "Subtract the lowest exponent \\(0\\) from the highest exponent \\(2\\)."
    ]
  },
  "depth4.alexander.q08": {
    "source": [
      "V=[[1,0],[−1,1]]일 때 det(V−tVᵀ)는?",
      "matrix는 [[1−t,t],[−1,1−t]]이다.",
      "t²−t+1",
      "t²+t+1",
      "1−t²"
    ],
    "en": [
      "For \\(V=\\begin{pmatrix}1&0\\\\-1&1\\end{pmatrix}\\), what is \\(\\det(V-tV^{\\mathsf T})\\)?",
      "The matrix is \\(\\begin{pmatrix}1-t&t\\\\-1&1-t\\end{pmatrix}\\).",
      "\\(t^2-t+1\\)",
      "\\(t^2+t+1\\)",
      "\\(1-t^2\\)"
    ]
  },
  "depth4.alexander.q09": {
    "source": [
      "Δ_K(t)=2t−3+2t⁻¹이면 determinant of K, 즉 abs(Δ_K(−1))는?",
      "−2−3−2=−7의 절댓값이다."
    ],
    "en": [
      "If \\(\\Delta_K(t)=2t-3+2t^{-1}\\), what is the determinant \\(\\lvert\\Delta_K(-1)\\rvert\\) of \\(K\\)?",
      "Take the absolute value of \\(-2-3-2=-7\\)."
    ]
  },
  "depth4.alexander.q10": {
    "source": [
      "S³ 안의 어떤 knot의 Alexander polynomial breadth가 8이다. Seifert genus에 대한 결론은?",
      "breadth bound는 하한만 주며 equality는 자동이 아니다.",
      "g≥4",
      "g≤4",
      "g=4 반드시"
    ],
    "en": [
      "The Alexander polynomial of a knot in \\(S^3\\) has breadth \\(8\\). What follows about its Seifert genus?",
      "The breadth gives only a lower bound; equality need not hold.",
      "\\(g\\ge 4\\)",
      "\\(g\\le 4\\)",
      "\\(g=4\\) necessarily"
    ]
  },
  "depth4.branched.q01": {
    "source": [
      "S³의 knot K를 따라 잡은 2-fold branched cover의 branch locus는?",
      "K 밖에서는 ordinary 2-sheeted covering이다.",
      "K",
      "S³ 전체",
      "knot exterior의 torus boundary만"
    ],
    "en": [
      "What is the branch locus of the double cover of \\(S^3\\) branched along a knot \\(K\\)?",
      "Outside \\(K\\), the map is an ordinary two-sheeted cover.",
      "\\(K\\)",
      "All of \\(S^3\\)",
      "Only the torus boundary of the knot exterior"
    ]
  },
  "depth4.branched.q02": {
    "source": [
      "3-manifold에서 branch knot 근방의 2-fold branched covering local model은?",
      "normal disk 방향에서 두 sheet가 합쳐진다.",
      "(z,s)↦(z²,s) on disk×interval",
      "(z,s)↦(z,s²)",
      "(z,s)↦(z,s)"
    ],
    "en": [
      "What is the local model of a double branched cover near the branch knot in a 3-manifold?",
      "The sheets come together in the normal disk direction.",
      "\\((z,s)\\mapsto(z^2,s)\\) on a disk times an interval",
      "\\((z,s)\\mapsto(z,s^2)\\)",
      "\\((z,s)\\mapsto(z,s)\\)"
    ]
  },
  "depth4.branched.q03": {
    "source": [
      "checkerboard coloring에서 Goeritz matrix는 무엇에 기반하는가?",
      "signed adjacency를 사용하여 reduced matrix를 만든다.",
      "같은 색 region들 사이 crossing incidence와 signs",
      "Seifert surface의 genus만",
      "crossing들의 임의 numbering만"
    ],
    "en": [
      "What determines the Goeritz matrix in a checkerboard coloring of a knot diagram?",
      "The reduced matrix is built from signed adjacencies.",
      "Crossing incidences and signs between regions of the same color",
      "Only the genus of a Seifert surface",
      "Only an arbitrary numbering of the crossings"
    ]
  },
  "depth4.branched.q04": {
    "source": [
      "knot determinant의 Alexander polynomial 표현은?",
      "unit ambiguity는 −1에서 절댓값으로 사라진다.",
      "abs(Δ_K(−1))",
      "abs(Δ_K(0))",
      "Δ_K(1)²"
    ],
    "en": [
      "How can the knot determinant be expressed using the Alexander polynomial?",
      "Taking the absolute value at \\(-1\\) removes the unit ambiguity.",
      "\\(\\lvert\\Delta_K(-1)\\rvert\\)",
      "\\(\\lvert\\Delta_K(0)\\rvert\\)",
      "\\(\\Delta_K(1)^2\\)"
    ]
  },
  "depth4.branched.q05": {
    "source": [
      "Σ₂(K)의 first integral homology order는?",
      "knot determinant는 double branched cover의 first homology order이다.",
      "det(K)",
      "2g(K)",
      "crossing number 항상"
    ],
    "en": [
      "What is the order of the first integral homology group of \\(\\Sigma_2(K)\\)?",
      "The knot determinant is the order of the first homology of the double branched cover.",
      "\\(\\det(K)\\)",
      "\\(2g(K)\\)",
      "Always the crossing number"
    ]
  },
  "depth4.branched.q06": {
    "source": [
      "unknot을 branch locus로 한 S³의 double branched cover는?",
      "표준 unknot에 대한 branched covering construction이다.",
      "S³",
      "S²×S¹",
      "ℝP³"
    ],
    "en": [
      "What is the double cover of \\(S^3\\) branched along the unknot?",
      "Use the standard branched covering construction for the unknot.",
      "\\(S^3\\)",
      "\\(S^2\\times S^1\\)",
      "\\(\\mathbb{RP}^3\\)"
    ]
  },
  "depth4.branched.q07": {
    "source": [
      "Δ_K(t)=t²−t+1이라면 H₁(Σ₂(K);ℤ)의 order는?",
      "Δ_K(−1)=3이다."
    ],
    "en": [
      "If \\(\\Delta_K(t)=t^2-t+1\\), what is the order of \\(H_1(\\Sigma_2(K);\\mathbb Z)\\)?",
      "\\(\\Delta_K(-1)=3\\)."
    ]
  },
  "depth4.branched.q08": {
    "source": [
      "reduced Goeritz matrix [[3,−1],[−1,2]]의 cokernel order는?",
      "det=6−1=5이다."
    ],
    "en": [
      "What is the order of the cokernel of the reduced Goeritz matrix \\(\\begin{pmatrix}3&-1\\\\-1&2\\end{pmatrix}\\)?",
      "The determinant is \\(6-1=5\\)."
    ]
  },
  "depth4.branched.q09": {
    "source": [
      "H₁(Σ₂(K);ℤ)≅ℤ/9⊕ℤ/3이면 dim_F3 H₁(Σ₂(K);F₃)는?",
      "각 cyclic summand는 ℤ/3과 tensor하여 F₃ 한 개를 준다."
    ],
    "en": [
      "If \\(H_1(\\Sigma_2(K);\\mathbb Z)\\cong\\mathbb Z/9\\oplus\\mathbb Z/3\\), what is \\(\\dim_{\\mathbb F_3}H_1(\\Sigma_2(K);\\mathbb F_3)\\)?",
      "Each cyclic summand contributes one copy of \\(\\mathbb F_3\\) after tensoring with \\(\\mathbb Z/3\\)."
    ]
  },
  "depth4.branched.q10": {
    "source": [
      "knot determinant가 1이면 Σ₂(K)에 대해 항상 성립하는 것은?",
      "H₁=0이고 closed oriented 3-manifold duality로 나머지 homology를 얻는다.",
      "integral homology 3-sphere이다",
      "S³와 homeomorphic이다",
      "fundamental group이 trivial이다"
    ],
    "en": [
      "If the knot determinant is \\(1\\), what is always true of \\(\\Sigma_2(K)\\)?",
      "We have \\(H_1=0\\), and duality for closed oriented 3-manifolds determines the remaining homology groups.",
      "It is an integral homology 3-sphere.",
      "It is homeomorphic to \\(S^3\\).",
      "Its fundamental group is trivial."
    ]
  },
  "depth4.groupcoh.q01": {
    "source": [
      "group G의 trivial ℤG-module ℤ에서 group cohomology Hⁿ(G;M)의 Ext 표현은?",
      "invariants functor Hom_{ℤG}(ℤ,−)의 right derived functor이다.",
      "Extⁿ_{ℤG}(ℤ,M)",
      "Extⁿ_ℤ(M,ℤ)",
      "Torⁿ_{ℤG}(ℤ,M)"
    ],
    "en": [
      "How is \\(H^n(G;M)\\) expressed using Ext and the trivial \\(\\mathbb ZG\\)-module \\(\\mathbb Z\\)?",
      "It is the \\(n\\)th right derived functor of the invariants functor \\(\\operatorname{Hom}_{\\mathbb ZG}(\\mathbb Z,-)\\).",
      "\\(\\operatorname{Ext}^n_{\\mathbb ZG}(\\mathbb Z,M)\\)",
      "\\(\\operatorname{Ext}^n_{\\mathbb Z}(M,\\mathbb Z)\\)",
      "\\(\\operatorname{Tor}^{\\mathbb ZG}_n(\\mathbb Z,M)\\)"
    ]
  },
  "depth4.groupcoh.q02": {
    "source": [
      "group homology H_n(G;M)의 Tor 표현은?",
      "trivial right module ℤ로 tensor하는 coinvariants의 left derived functor이다.",
      "Tor_n^{ℤG}(ℤ,M)",
      "Extⁿ_{ℤG}(M,ℤ)",
      "Hom_ℤ(G,M)"
    ],
    "en": [
      "How is group homology \\(H_n(G;M)\\) expressed using Tor?",
      "It is the \\(n\\)th left derived functor of coinvariants, given by tensoring with the trivial right module \\(\\mathbb Z\\).",
      "\\(\\operatorname{Tor}^{\\mathbb ZG}_n(\\mathbb Z,M)\\)",
      "\\(\\operatorname{Ext}^n_{\\mathbb ZG}(M,\\mathbb Z)\\)",
      "\\(\\operatorname{Hom}_{\\mathbb Z}(G,M)\\)"
    ]
  },
  "depth4.groupcoh.q03": {
    "source": [
      "left G-module M의 invariants M^G는?",
      "G의 작용으로 고정된 원소들이다.",
      "모든 g∈G에 대해 gm=m인 m들의 집합",
      "모든 g에 대해 gm=0인 m들의 집합",
      "M의 모든 orbit의 집합"
    ],
    "en": [
      "What is the invariant submodule \\(M^G\\) of a left \\(G\\)-module \\(M\\)?",
      "Its elements are fixed by the action of \\(G\\).",
      "The elements \\(m\\) with \\(gm=m\\) for every \\(g\\in G\\)",
      "The elements \\(m\\) with \\(gm=0\\) for every \\(g\\in G\\)",
      "The set of all orbits in \\(M\\)"
    ]
  },
  "depth4.groupcoh.q04": {
    "source": [
      "group 1-cocycle f:G→M의 표준 additive condition은?",
      "inhomogeneous group cochain differential의 kernel 조건이다.",
      "f(gh)=f(g)+g·f(h)",
      "f(gh)=f(g)f(h)",
      "f(gh)=f(g)−f(h)"
    ],
    "en": [
      "What is the standard additive condition for a group 1-cocycle \\(f:G\\to M\\)?",
      "It is the kernel condition for the inhomogeneous group cochain differential.",
      "\\(f(gh)=f(g)+g\\cdot f(h)\\)",
      "\\(f(gh)=f(g)f(h)\\)",
      "\\(f(gh)=f(g)-f(h)\\)"
    ]
  },
  "depth4.groupcoh.q05": {
    "source": [
      "trivial G-action on abelian group M에 대한 H¹(G;M)는?",
      "1-cocycles는 homomorphisms이고 1-coboundaries는 0이다.",
      "Hom(G,M)",
      "M/G 항상",
      "0 항상"
    ],
    "en": [
      "What is \\(H^1(G;M)\\) for a trivial \\(G\\)-action on an abelian group \\(M\\)?",
      "The 1-cocycles are homomorphisms, and all 1-coboundaries vanish.",
      "\\(\\operatorname{Hom}(G,M)\\)",
      "Always \\(M/G\\)",
      "Always \\(0\\)"
    ]
  },
  "depth4.groupcoh.q06": {
    "source": [
      "finite group G와 characteristic 0 field 위 G-module M에 대해 Hⁿ(G;M), n>0는?",
      "averaging으로 invariants functor가 exact이다.",
      "0",
      "M^G 항상",
      "항상 dimension n"
    ],
    "en": [
      "Let \\(G\\) be finite and \\(M\\) a \\(G\\)-module over a field of characteristic zero. What is \\(H^n(G;M)\\) for \\(n>0\\)?",
      "Averaging makes the invariants functor exact.",
      "\\(0\\)",
      "Always \\(M^G\\)",
      "It always has dimension \\(n\\)."
    ]
  },
  "depth4.groupcoh.q07": {
    "source": [
      "trivial action에서 H¹(ℤ/6;ℤ/4)의 order는?",
      "Hom은 4로 나눈 residue 중 6배가 0인 두 원소에 대응한다."
    ],
    "en": [
      "What is the order of \\(H^1(\\mathbb Z/6;\\mathbb Z/4)\\) for the trivial action?",
      "Homomorphisms are determined by the two residues modulo \\(4\\) annihilated by multiplication by \\(6\\)."
    ]
  },
  "depth4.groupcoh.q08": {
    "source": [
      "H¹(ℤ;ℤ) with trivial action은?",
      "homomorphism은 generator의 image로 결정된다.",
      "ℤ",
      "ℤ/2",
      "0"
    ],
    "en": [
      "What is \\(H^1(\\mathbb Z;\\mathbb Z)\\) for the trivial action?",
      "A homomorphism is determined by the image of a generator.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(0\\)"
    ]
  },
  "depth4.groupcoh.q09": {
    "source": [
      "trivial cyclic action에서 H²(ℤ/5;ℤ)는?",
      "cyclic group의 periodic resolution에서 norm은 5배이다.",
      "ℤ/5",
      "ℤ",
      "0"
    ],
    "en": [
      "What is \\(H^2(\\mathbb Z/5;\\mathbb Z)\\) for the trivial action?",
      "In the periodic resolution of the cyclic group, the norm acts by multiplication by \\(5\\).",
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Z\\)",
      "\\(0\\)"
    ]
  },
  "depth4.groupcoh.q10": {
    "source": [
      "finite group order가 12이고 F₅[G]-module M이면 H²(G;M)는?",
      "12가 F₅에서 invertible이므로 averaging이 가능하다.",
      "0",
      "M 항상",
      "ℤ/12 항상"
    ],
    "en": [
      "If \\(G\\) has order \\(12\\) and \\(M\\) is an \\(\\mathbb F_5[G]\\)-module, what is \\(H^2(G;M)\\)?",
      "Since \\(12\\) is invertible in \\(\\mathbb F_5\\), averaging applies.",
      "\\(0\\)",
      "Always \\(M\\)",
      "Always \\(\\mathbb Z/12\\)"
    ]
  },
  "depth4.normal.q01": {
    "source": [
      "holomorphic functions의 family가 locally bounded라는 뜻은?",
      "compact마다 bound가 달라도 된다.",
      "각 compact subset에서 family 전체에 대한 공통 bound가 있다",
      "각 함수가 전체 domain에서 bounded이다",
      "각 점에서 모든 함수값이 같다"
    ],
    "en": [
      "What does it mean for a family of holomorphic functions to be locally bounded?",
      "The bound may depend on the compact subset.",
      "On each compact subset there is a common bound for all functions in the family.",
      "Each function is bounded on the entire domain.",
      "All functions have the same value at each point."
    ]
  },
  "depth4.normal.q02": {
    "source": [
      "locally uniform convergence의 뜻은?",
      "compact-open 방식의 convergence이다.",
      "모든 compact subset에서 uniform convergence",
      "각 점에서만 convergence",
      "domain 전체에서 uniform convergence 반드시"
    ],
    "en": [
      "What does locally uniform convergence mean?",
      "This is convergence in the compact-open topology.",
      "Uniform convergence on every compact subset",
      "Only pointwise convergence",
      "Necessarily uniform convergence on the entire domain"
    ]
  },
  "depth4.normal.q03": {
    "source": [
      "finite-valued holomorphic limits를 사용하는 normal family의 정의는?",
      "이 문항은 spherical ∞ limit를 허용하지 않는 convention이다.",
      "모든 수열이 locally uniformly convergent subsequence를 갖는다",
      "모든 수열 전체가 같은 함수로 수렴한다",
      "family가 finite set이다"
    ],
    "en": [
      "How is a normal family defined when only finite-valued holomorphic limits are allowed?",
      "This convention excludes the spherical limit \\(\\infty\\).",
      "Every sequence has a locally uniformly convergent subsequence.",
      "Every sequence converges in its entirety to the same function.",
      "The family is a finite set."
    ]
  },
  "depth4.normal.q04": {
    "source": [
      "holomorphic functions의 compact-open topology를 결정하는 seminorm은?",
      "compact 집합 위 uniform norm으로 위상을 정한다.",
      "p_K(f)=sup_{z∈K} abs(f(z)) for compact K",
      "p_K(f)=inf_{z∈K} abs(f(z))",
      "p_K(f)=f(0) 항상"
    ],
    "en": [
      "Which seminorms define the compact-open topology on holomorphic functions?",
      "Use the uniform norms on compact subsets.",
      "\\(p_K(f)=\\sup_{z\\in K}\\lvert f(z)\\rvert\\) for compact \\(K\\)",
      "\\(p_K(f)=\\inf_{z\\in K}\\lvert f(z)\\rvert\\)",
      "Always \\(p_K(f)=f(0)\\)"
    ]
  },
  "depth4.normal.q05": {
    "source": [
      "Montel theorem의 holomorphic locally bounded version은?",
      "Cauchy estimates와 Arzelà–Ascoli를 적용한다.",
      "locally bounded family는 normal이다",
      "pointwise bounded family는 언제나 locally bounded이다",
      "normal family의 모든 함수는 constant이다"
    ],
    "en": [
      "What does Montel's theorem say about locally bounded families of holomorphic functions?",
      "Apply Cauchy estimates and the Arzelà–Ascoli theorem.",
      "A locally bounded family is normal.",
      "A pointwise bounded family is always locally bounded.",
      "Every function in a normal family is constant."
    ]
  },
  "depth4.normal.q06": {
    "source": [
      "domain에서 nowhere-zero holomorphic functions가 locally uniformly f로 수렴하면 Hurwitz theorem의 결론은?",
      "identically zero인 limit를 허용한다.",
      "f≡0이거나 f는 nowhere zero이다",
      "f는 반드시 nowhere zero이다",
      "f의 zeros는 항상 단순하다"
    ],
    "en": [
      "Suppose nowhere-zero holomorphic functions on a domain converge locally uniformly to \\(f\\). What does Hurwitz's theorem imply?",
      "The limit is allowed to vanish identically.",
      "\\(f\\equiv0\\) or \\(f\\) is nowhere zero.",
      "\\(f\\) is necessarily nowhere zero.",
      "All zeros of \\(f\\) are simple."
    ]
  },
  "depth4.normal.q07": {
    "source": [
      "unit disk에서 f_n(z)=z^n의 locally uniform limit는?",
      "각 compact에서 abs(z)≤r<1이다.",
      "0",
      "1",
      "z"
    ],
    "en": [
      "What is the locally uniform limit of \\(f_n(z)=z^n\\) on the unit disk?",
      "Every compact subset lies in \\(\\lvert z\\rvert\\le r<1\\) for some \\(r\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(z\\)"
    ]
  },
  "depth4.normal.q08": {
    "source": [
      "unit disk에서 f_n(z)=nz인 family는 locally bounded인가?",
      "z=1/2의 함수값이 무한히 커진다.",
      "아니다",
      "그렇다",
      "n이 짝수일 때만 locally bounded이다"
    ],
    "en": [
      "Is the family \\(f_n(z)=nz\\) locally bounded on the unit disk?",
      "The values at \\(z=1/2\\) grow without bound.",
      "No.",
      "Yes.",
      "It is locally bounded only for even \\(n\\)."
    ]
  },
  "depth4.normal.q09": {
    "source": [
      "unit disk에서 f_n(z)=z^n의 도함수 f_n′의 locally uniform limit는?",
      "nr^(n−1)→0 for 0<r<1이다.",
      "0",
      "1",
      "무한대"
    ],
    "en": [
      "What is the locally uniform limit of the derivatives of \\(f_n(z)=z^n\\) on the unit disk?",
      "For \\(0<r<1\\), we have \\(nr^{n-1}\\to0\\).",
      "\\(0\\)",
      "\\(1\\)",
      "Infinity"
    ]
  },
  "depth4.normal.q10": {
    "source": [
      "unit disk의 holomorphic functions f_n이 모든 n에서 abs(f_n)≤1이고 disk 내부에 accumulation point가 있는 부분집합에서 pointwise converge한다면?",
      "Montel로 subsequential limits를 얻고 identity theorem으로 유일성을 보인다.",
      "전체 수열이 locally uniformly 한 holomorphic limit로 수렴한다",
      "모든 f_n이 동일하다",
      "uniform convergence가 닫힌 disk 전체에서 성립한다"
    ],
    "en": [
      "Suppose \\(f_n\\) is holomorphic on the unit disk, \\(\\lvert f_n\\rvert\\le1\\) for all \\(n\\), and the sequence converges pointwise on a subset with an accumulation point inside the disk. What follows?",
      "Montel's theorem gives subsequential limits, and the identity theorem gives their uniqueness.",
      "The entire sequence converges locally uniformly to a holomorphic function.",
      "All \\(f_n\\) are identical.",
      "The convergence is uniform on the entire closed disk."
    ]
  },
  "depth4.harmonic.q01": {
    "source": [
      "domain Ω⊂ℂ에서 real-valued C² function u가 harmonic이라는 뜻은?",
      "Euclidean Laplacian이 0이다.",
      "u_xx+u_yy=0",
      "u_xx−u_yy=0",
      "u_x=u_y 항상"
    ],
    "en": [
      "What does it mean for a real-valued \\(C^2\\) function \\(u\\) on a domain \\(\\Omega\\subset\\mathbb C\\) to be harmonic?",
      "Its Euclidean Laplacian vanishes.",
      "\\(u_{xx}+u_{yy}=0\\)",
      "\\(u_{xx}-u_{yy}=0\\)",
      "Always \\(u_x=u_y\\)"
    ]
  },
  "depth4.harmonic.q02": {
    "source": [
      "u의 harmonic conjugate v가 만족하는 Cauchy–Riemann 관계는?",
      "u+iv가 holomorphic이라는 조건이다.",
      "v_y=u_x, v_x=−u_y",
      "v_x=u_x, v_y=u_y",
      "v_x=v_y=0 항상"
    ],
    "en": [
      "Which Cauchy–Riemann equations does a harmonic conjugate \\(v\\) of \\(u\\) satisfy?",
      "These are the conditions for \\(u+iv\\) to be holomorphic.",
      "\\(v_y=u_x,\\ v_x=-u_y\\)",
      "\\(v_x=u_x,\\ v_y=u_y\\)",
      "Always \\(v_x=v_y=0\\)"
    ]
  },
  "depth4.harmonic.q03": {
    "source": [
      "unit disk에서 Poisson kernel P_r(θ)의 표준 표현은?",
      "boundary data를 harmonic extension하는 kernel이다.",
      "(1−r²)/(1−2r cos θ+r²)",
      "(1+r²)/(1−2r cos θ+r²)",
      "(1−r)/(1+2r cos θ+r²)"
    ],
    "en": [
      "What is the standard formula for the Poisson kernel \\(P_r(\\theta)\\) on the unit disk?",
      "The kernel gives the harmonic extension of boundary data.",
      "\\(\\frac{1-r^2}{1-2r\\cos\\theta+r^2}\\)",
      "\\(\\frac{1+r^2}{1-2r\\cos\\theta+r^2}\\)",
      "\\(\\frac{1-r}{1+2r\\cos\\theta+r^2}\\)"
    ]
  },
  "depth4.harmonic.q04": {
    "source": [
      "Dirichlet problem의 지정 데이터는?",
      "normal derivative 데이터는 Neumann problem이다.",
      "boundary에서의 function values",
      "boundary에서의 normal derivative만",
      "domain 내부의 Laplacian 값만"
    ],
    "en": [
      "What data are prescribed in a Dirichlet problem?",
      "Prescribing the normal derivative instead gives a Neumann problem.",
      "Function values on the boundary",
      "Only the normal derivative on the boundary",
      "Only the Laplacian inside the domain"
    ]
  },
  "depth4.harmonic.q05": {
    "source": [
      "simply connected plane domain의 real harmonic function은?",
      "closed differential form의 exactness를 사용한다.",
      "global harmonic conjugate를 갖는다",
      "반드시 constant이다",
      "반드시 bounded이다"
    ],
    "en": [
      "What is true of a real harmonic function on a simply connected plane domain?",
      "Use exactness of the corresponding closed differential form.",
      "It has a global harmonic conjugate.",
      "It is necessarily constant.",
      "It is necessarily bounded."
    ]
  },
  "depth4.harmonic.q06": {
    "source": [
      "connected domain의 harmonic function이 내부에서 global maximum을 얻으면?",
      "strong maximum principle이다.",
      "constant이다",
      "항상 negative이다",
      "항상 polynomial이다"
    ],
    "en": [
      "What happens if a harmonic function on a connected domain attains a global maximum at an interior point?",
      "This is the strong maximum principle.",
      "It is constant.",
      "It is always negative.",
      "It is always a polynomial."
    ]
  },
  "depth4.harmonic.q07": {
    "source": [
      "u(x,y)=x²−y²의 harmonic conjugate 중 v(0,0)=0인 것은?",
      "u+iv=z²이다.",
      "2xy",
      "−2xy",
      "x²+y²"
    ],
    "en": [
      "Which harmonic conjugate \\(v\\) of \\(u(x,y)=x^2-y^2\\) satisfies \\(v(0,0)=0\\)?",
      "Use \\(u+iv=z^2\\).",
      "\\(2xy\\)",
      "\\(-2xy\\)",
      "\\(x^2+y^2\\)"
    ]
  },
  "depth4.harmonic.q08": {
    "source": [
      "unit disk에서 boundary data cos(3θ)의 harmonic extension은?",
      "Re(z³)의 boundary restriction을 이용한다.",
      "r³ cos(3θ)",
      "r cos(3θ)",
      "cos(3θ) for all r"
    ],
    "en": [
      "What is the harmonic extension of the boundary data \\(\\cos(3\\theta)\\) to the unit disk?",
      "Use the boundary restriction of \\(\\operatorname{Re}(z^3)\\).",
      "\\(r^3\\cos(3\\theta)\\)",
      "\\(r\\cos(3\\theta)\\)",
      "\\(\\cos(3\\theta)\\) for all \\(r\\)"
    ]
  },
  "depth4.harmonic.q09": {
    "source": [
      "unit disk에서 boundary data 2+3cos θ의 harmonic extension의 원점 값은?",
      "mean value property로 boundary 평균을 취한다."
    ],
    "en": [
      "What is the value at the origin of the harmonic extension of \\(2+3\\cos\\theta\\) from the unit circle?",
      "By the mean value property, take the average of the boundary values."
    ]
  },
  "depth4.harmonic.q10": {
    "source": [
      "annulus 1<abs(z)<2에서 u(z)=log abs(z)의 global harmonic conjugate가 존재하는가?",
      "conjugate differential이 d arg z이고 core circle 적분이 2π이다.",
      "아니다",
      "그렇다",
      "u 자체가 constant이므로 존재한다"
    ],
    "en": [
      "Does \\(u(z)=\\log\\lvert z\\rvert\\) have a global harmonic conjugate on the annulus \\(1<\\lvert z\\rvert<2\\)?",
      "The conjugate differential is \\(d\\arg z\\), and its integral around a core circle is \\(2\\pi\\).",
      "No.",
      "Yes.",
      "Yes, because \\(u\\) is constant."
    ]
  }
});
