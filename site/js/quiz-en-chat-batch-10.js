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
  }
});
