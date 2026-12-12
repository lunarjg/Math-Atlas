MA.quizEnglish.register({
  "top.separation.normal": {
    "source": [
      "normal T₁ 공간의 분리 대상은?",
      "서로소 열린 근방으로 분리한다.",
      "서로소 closed sets",
      "서로소 open sets만",
      "모든 두 점이 동일"
    ],
    "en": [
      "What does a normal \\(T_1\\) space separate?",
      "It separates them by disjoint open neighborhoods.",
      "Disjoint closed sets",
      "Only disjoint open sets",
      "Every two points are equal."
    ]
  },
  "top.separation.urysohn": {
    "source": [
      "normal T₁ 공간의 서로소 closed sets A,B에 대한 Urysohn lemma는?",
      "두 집합을 연속함수로 분리한다.",
      "f:X→[0,1] 연속, f(A)⊆{0}, f(B)⊆{1} 존재",
      "f는 항상 injective",
      "f는 항상 constant"
    ],
    "en": [
      "What does Urysohn's lemma say about disjoint closed sets \\(A,B\\) in a normal \\(T_1\\) space \\(X\\)?",
      "A continuous function separates the two sets.",
      "There exists a continuous \\(f:X\\to[0,1]\\) with \\(f(A)\\subseteq\\{0\\}\\) and \\(f(B)\\subseteq\\{1\\}\\).",
      "\\(f\\) is always injective.",
      "\\(f\\) is always constant."
    ]
  },
  "top.separation.compacthaus": {
    "source": [
      "compact Hausdorff 공간은?",
      "compactness로 유한 근방 선택을 한다.",
      "normal",
      "항상 metrizable",
      "항상 second countable"
    ],
    "en": [
      "What is every compact Hausdorff space?",
      "Compactness lets us select finitely many neighborhoods.",
      "Normal",
      "Always metrizable",
      "Always second countable"
    ]
  },
  "top.separation.count": {
    "source": [
      "second countable 공간은?",
      "가산 basis에서 점을 포함하는 부분을 취한다.",
      "first countable",
      "항상 compact",
      "항상 discrete"
    ],
    "en": [
      "What property must a second-countable space satisfy?",
      "At each point, take the elements of the countable base that contain that point.",
      "First countability",
      "Compactness in all cases",
      "Discreteness in all cases"
    ]
  },
  "top.separation.lindelof": {
    "source": [
      "second countable 공간의 임의 open cover는?",
      "basis 원소별 하나를 선택한다.",
      "가산 subcover를 가짐",
      "유한 subcover를 반드시 가짐",
      "subcover가 불가능"
    ],
    "en": [
      "What is true of every open cover of a second-countable space?",
      "For each base element contained in a cover member, pick one such member.",
      "It has a countable subcover.",
      "It necessarily has a finite subcover.",
      "It cannot have a subcover."
    ]
  },
  "top.separation.metric": {
    "source": [
      "모든 metric space는?",
      "거리함수를 이용하여 closed sets를 분리한다.",
      "normal T₁",
      "항상 compact",
      "항상 separable"
    ],
    "en": [
      "What property does every metric space have?",
      "Distance functions separate disjoint closed sets.",
      "Normal and \\(T_1\\)",
      "Always compact",
      "Always separable"
    ]
  },
  "top.separation.limit": {
    "source": [
      "Hausdorff 공간의 수렴 수열의 극한은?",
      "서로소 근방과 eventual membership에 모순이다.",
      "유일하다",
      "항상 두 개",
      "공간의 모든 점"
    ],
    "en": [
      "What can be said about the limit of a convergent sequence in a Hausdorff space?",
      "Disjoint neighborhoods of two proposed limits cannot both contain the tail.",
      "It is unique.",
      "There are always two limits.",
      "Every point is a limit."
    ]
  },
  "measure.measurable.def": {
    "source": [
      "real-valued measurable f의 정의와 동치인 것은?",
      "half-lines가 Borel σ-algebra를 생성한다.",
      "모든 a∈ℝ에 대해 {f>a}가 measurable",
      "f의 모든 level set이 반드시 open",
      "f가 반드시 continuous"
    ],
    "en": [
      "Which condition is equivalent to measurability of a real-valued function \\(f\\)?",
      "Half-lines generate the Borel \\(\\sigma\\)-algebra.",
      "\\(\\{f>a\\}\\) is measurable for every \\(a\\in\\mathbb R\\).",
      "Every level set of \\(f\\) is open.",
      "\\(f\\) is continuous."
    ]
  },
  "measure.measurable.indicator": {
    "source": [
      "measurable space의 집합 A에 대해 1_A가 measurable일 조건은?",
      "{1_A>1/2}=A이다.",
      "A가 measurable",
      "A가 반드시 finite",
      "A가 반드시 open"
    ],
    "en": [
      "When is the indicator \\(\\mathbf 1_A\\) of a subset \\(A\\) of a measurable space measurable?",
      "\\(\\{\\mathbf 1_A>1/2\\}=A\\).",
      "When \\(A\\) is measurable",
      "Only when \\(A\\) is finite",
      "Only when \\(A\\) is open"
    ]
  },
  "measure.measurable.sum": {
    "source": [
      "유한 실수값 measurable functions f,g의 합은?",
      "ℝ²의 Borel structure와 덧셈 연속성을 사용한다.",
      "measurable",
      "항상 nonmeasurable",
      "항상 continuous"
    ],
    "en": [
      "What can be said about the sum of two finite real-valued measurable functions \\(f,g\\)?",
      "Use the Borel structure of \\(\\mathbb R^2\\) and the continuity of addition.",
      "It is measurable.",
      "It is always nonmeasurable.",
      "It is always continuous."
    ]
  },
  "measure.measurable.product": {
    "source": [
      "유한 실수값 measurable f,g의 곱은?",
      "곱셈은 연속이다.",
      "measurable",
      "반드시 bounded",
      "항상 positive"
    ],
    "en": [
      "What can be said about the product of two finite real-valued measurable functions \\(f,g\\)?",
      "Multiplication is continuous.",
      "It is measurable.",
      "It is necessarily bounded.",
      "It is always positive."
    ]
  },
  "measure.measurable.limit": {
    "source": [
      "measurable real function sequence의 존재하는 점별 real limit은?",
      "limsup 및 liminf의 가측성을 이용한다.",
      "measurable",
      "반드시 continuous",
      "반드시 nonmeasurable"
    ],
    "en": [
      "If a sequence of measurable real-valued functions has a real-valued pointwise limit, what can be said about the limit?",
      "Use measurability of the limit superior and limit inferior.",
      "It is measurable.",
      "It is necessarily continuous.",
      "It is necessarily nonmeasurable."
    ]
  },
  "measure.measurable.sup": {
    "source": [
      "가산 measurable functions의 pointwise supremum은?",
      "{sup f_n>a}=∪{f_n>a}이다.",
      "extended-real measurable",
      "반드시 finite-valued",
      "항상 constant"
    ],
    "en": [
      "What can be said about the pointwise supremum of a countable family of measurable functions?",
      "\\(\\{\\sup_n f_n>a\\}=\\bigcup_n\\{f_n>a\\}\\).",
      "It is measurable as an extended-real-valued function.",
      "It is necessarily finite-valued.",
      "It is always constant."
    ]
  },
  "measure.measurable.borel": {
    "source": [
      "ℝ의 continuous real function은?",
      "open set의 inverse image가 open이다.",
      "Borel measurable",
      "항상 Riemann integrable over ℝ",
      "항상 bounded"
    ],
    "en": [
      "What is every continuous real-valued function on \\(\\mathbb R\\)?",
      "The inverse image of an open set is open.",
      "Borel measurable",
      "Always Riemann integrable over \\(\\mathbb R\\)",
      "Always bounded"
    ]
  },
  "measure.measurable.simple": {
    "source": [
      "비음 measurable f는?",
      "dyadic truncation으로 근사한다.",
      "증가하는 nonnegative simple functions의 점별극한으로 표현 가능",
      "반드시 simple function",
      "항상 bounded"
    ],
    "en": [
      "How can a nonnegative measurable function be represented?",
      "Approximate it using dyadic truncations.",
      "As the pointwise limit of an increasing sequence of nonnegative simple functions",
      "It must itself be a simple function.",
      "It is always bounded."
    ]
  },
  "measure.measurable.count": {
    "source": [
      "[0,1]에서 rational indicator는 Lebesgue measurable인가?",
      "가산 집합은 Borel이다.",
      "그렇다",
      "아니다",
      "유리수가 finite일 때만 그렇다"
    ],
    "en": [
      "Is the indicator of the rationals on \\([0,1]\\) Lebesgue measurable?",
      "Countable subsets of \\(\\mathbb R\\) are Borel.",
      "Yes.",
      "No.",
      "Only if there are finitely many rationals."
    ]
  },
  "measure.measurable.compose": {
    "source": [
      "measurable f:X→ℝ와 continuous g:ℝ→ℝ의 합성은?",
      "Borel inverse image를 합성한다.",
      "measurable",
      "반드시 constant",
      "항상 nonmeasurable"
    ],
    "en": [
      "What can be said about \\(g\\circ f\\) when \\(f:X\\to\\mathbb R\\) is measurable and \\(g:\\mathbb R\\to\\mathbb R\\) is continuous?",
      "Compose the operations of taking Borel preimages.",
      "It is measurable.",
      "It is necessarily constant.",
      "It is always nonmeasurable."
    ]
  },
  "measure.convergence.measure": {
    "source": [
      "f_n→f in measure의 정의는?",
      "오차가 큰 집합의 측도가 소멸해야 한다.",
      "모든 ε>0에 대해 μ({∣f_n−f∣>ε})→0",
      "모든 점에서 차이가 0",
      "항상 uniform convergence"
    ],
    "en": [
      "What does \\(f_n\\to f\\) in measure mean?",
      "The measure of the set on which the error exceeds any fixed positive threshold must tend to zero.",
      "For every \\(\\varepsilon>0\\), \\(\\mu(\\{\\lvert f_n-f\\rvert>\\varepsilon\\})\\to0\\).",
      "The difference is zero at every point.",
      "The convergence is always uniform."
    ]
  },
  "measure.convergence.ae": {
    "source": [
      "finite measure space에서 a.e. convergence는?",
      "indicator에 dominated convergence를 적용한다.",
      "convergence in measure를 함의",
      "uniform convergence를 함의",
      "L¹ convergence를 반드시 함의"
    ],
    "en": [
      "What does almost-everywhere convergence imply on a finite measure space?",
      "Apply dominated convergence to the indicator functions.",
      "Convergence in measure",
      "Uniform convergence",
      "Necessarily convergence in \\(L^1\\)"
    ]
  },
  "measure.convergence.sub": {
    "source": [
      "in-measure convergence를 하는 수열에서 얻을 수 있는 것은?",
      "오차 집합 측도를 summable하게 subsequence를 선택한다.",
      "a.e. 수렴하는 subsequence",
      "모든 점에서 수렴하는 원래 수열",
      "반드시 uniform convergence"
    ],
    "en": [
      "What can be extracted from a sequence converging in measure?",
      "Choose a subsequence along which the measures of the error sets are summable.",
      "An almost-everywhere convergent subsequence",
      "The original sequence converges at every point.",
      "The convergence is necessarily uniform."
    ]
  },
  "measure.convergence.egorov": {
    "source": [
      "finite measure space에서 a.e. 수렴하는 유한 실수값 함수열에 Egorov theorem을 적용하면?",
      "almost uniform convergence이다.",
      "임의로 작은 측도의 예외 집합 밖에서 uniform convergence",
      "예외 없이 uniform",
      "항상 L∞ convergence"
    ],
    "en": [
      "What does Egorov's theorem give for a sequence of finite real-valued functions converging almost everywhere on a finite measure space?",
      "This is called almost uniform convergence.",
      "Uniform convergence outside an exceptional set of arbitrarily small measure",
      "Uniform convergence with no exceptional set",
      "Always convergence in \\(L^\\infty\\)"
    ]
  },
  "measure.convergence.lp": {
    "source": [
      "f_n→f in L²이면 in measure인가?",
      "Chebyshev inequality를 적용한다.",
      "그렇다",
      "아니다",
      "finite measure일 때만 그렇다"
    ],
    "en": [
      "Does \\(f_n\\to f\\) in \\(L^2\\) imply convergence in measure?",
      "Apply Chebyshev's inequality.",
      "Yes.",
      "No.",
      "Only on a finite measure space."
    ]
  },
  "measure.convergence.mass": {
    "source": [
      "Lebesgue measure ℝ에서 1_[n,n+1]은 0으로 in measure 수렴하는가?",
      "ε=1/2에 대한 오차 집합 측도가 항상 1이다.",
      "아니다",
      "그렇다",
      "uniform convergence한다"
    ],
    "en": [
      "Does \\(\\mathbf 1_{[n,n+1]}\\) converge to zero in measure on \\(\\mathbb R\\) with Lebesgue measure?",
      "For \\(\\varepsilon=1/2\\), the error set always has measure \\(1\\).",
      "No.",
      "Yes.",
      "It converges uniformly."
    ]
  },
  "measure.convergence.spike": {
    "source": [
      "[0,1]에서 f_n=n·1_(0,1/n)은 0으로 L¹ 수렴하는가?",
      "L¹ norm은 항상 1이다.",
      "아니다",
      "그렇다",
      "적분이 항상 0이다"
    ],
    "en": [
      "Does \\(f_n=n\\mathbf 1_{(0,1/n)}\\) converge to zero in \\(L^1([0,1])\\)?",
      "The \\(L^1\\) norm is always \\(1\\).",
      "No.",
      "Yes.",
      "The integral is always zero."
    ]
  },
  "measure.convergence.uniform": {
    "source": [
      "finite measure space에서 uniform convergence는?",
      "충분히 큰 n에서 오차 집합이 비어 있다.",
      "convergence in measure를 함의",
      "a.e. convergence를 함의하지 않음",
      "점별 convergence를 함의하지 않음"
    ],
    "en": [
      "What does uniform convergence imply on a finite measure space?",
      "For sufficiently large \\(n\\), the error set is empty.",
      "It implies convergence in measure.",
      "It does not imply almost-everywhere convergence.",
      "It does not imply pointwise convergence."
    ]
  },
  "measure.convergence.unique": {
    "source": [
      "in measure limit은 어떤 의미로 유일한가?",
      "triangle inequality로 두 limit의 차이 집합을 제어한다.",
      "a.e. equality까지",
      "모든 점에서 반드시 동일",
      "전혀 유일하지 않음"
    ],
    "en": [
      "In what sense is a limit in measure unique?",
      "Use the triangle inequality to control the set on which the two limits differ.",
      "Up to almost-everywhere equality",
      "The limits must agree at every point.",
      "It is not unique at all."
    ]
  },
  "measure.convergence.riesz": {
    "source": [
      "in measure 수렴의 a.e. subsequence 증명에서 자주 쓰는 정리는?",
      "summable measure error sets의 limsup 측도가 0이다.",
      "Borel–Cantelli lemma",
      "Rolle theorem",
      "Cayley–Hamilton"
    ],
    "en": [
      "Which result is commonly used to extract an almost-everywhere convergent subsequence from a sequence converging in measure?",
      "If the error-set measures are summable, their limit superior has measure zero.",
      "The Borel–Cantelli lemma",
      "Rolle's theorem",
      "The Cayley–Hamilton theorem"
    ]
  },
  "measure.product.rect": {
    "source": [
      "product measure에서 measurable rectangle A×B의 측도는?",
      "product measure의 정의이다.",
      "μ(A)ν(B) (0·∞=0)",
      "μ(A)+ν(B)",
      "항상 0"
    ],
    "en": [
      "What is the product measure of a measurable rectangle \\(A\\times B\\)?",
      "This is the defining rule for product measure.",
      "\\(\\mu(A)\\nu(B)\\), with \\(0\\cdot\\infty=0\\)",
      "\\(\\mu(A)+\\nu(B)\\)",
      "Always zero"
    ]
  },
  "measure.product.area": {
    "source": [
      "Lebesgue rectangle [0,3]×[0,4]의 면적은?",
      "길이의 곱이다."
    ],
    "en": [
      "What is the Lebesgue area of the rectangle \\([0,3]\\times[0,4]\\)?",
      "Multiply the side lengths."
    ]
  },
  "measure.product.tonelli": {
    "source": [
      "σ-finite measure spaces의 nonnegative measurable f에 대해 반복적분은?",
      "Tonelli theorem이다.",
      "product integral과 같음, ∞ 허용",
      "반드시 finite",
      "순서에 따라 항상 다름"
    ],
    "en": [
      "What is true of the iterated integrals of a nonnegative measurable \\(f\\) on a product of two \\(\\sigma\\)-finite measure spaces?",
      "This is Tonelli's theorem.",
      "They equal the product integral, allowing \\(\\infty\\).",
      "They are necessarily finite.",
      "They always depend on the order of integration."
    ]
  },
  "measure.product.fubini": {
    "source": [
      "σ-finite product space에서 f∈L¹이면?",
      "Fubini theorem이다.",
      "a.e. section 적분 가능, iterated integrals 동일",
      "모든 section이 반드시 integrable",
      "f가 반드시 nonnegative"
    ],
    "en": [
      "What does \\(f\\in L^1\\) imply on a \\(\\sigma\\)-finite product measure space?",
      "This is Fubini's theorem.",
      "Almost every section is integrable, and the iterated integrals agree.",
      "Every section is necessarily integrable.",
      "\\(f\\) must be nonnegative."
    ]
  },
  "measure.product.tensor": {
    "source": [
      "두 σ-finite measure spaces에서 ∫f dμ=2, ∫g dν=3이고 f,g integrable이면 ∫f(x)g(y)d(μ×ν)는?",
      "Fubini로 곱으로 분리한다."
    ],
    "en": [
      "Let \\(f,g\\) be integrable on two \\(\\sigma\\)-finite measure spaces and suppose \\(\\int f\\,d\\mu=2\\) and \\(\\int g\\,d\\nu=3\\). What is \\(\\int f(x)g(y)\\,d(\\mu\\times\\nu)\\)?",
      "Apply Fubini's theorem to factor the integral."
    ]
  },
  "measure.product.diag": {
    "source": [
      "[0,1]²의 diagonal {(x,x)}의 Lebesgue measure는?",
      "각 vertical section이 singleton이므로 Tonelli를 적용한다."
    ],
    "en": [
      "What is the Lebesgue measure of the diagonal \\(\\{(x,x):x\\in[0,1]\\}\\) in \\([0,1]^2\\)?",
      "Apply Tonelli's theorem because each vertical section is a singleton."
    ]
  }
});
