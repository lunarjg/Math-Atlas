MA.quizEnglish.register({
  "ex.ordinal.q09": {
    "source": [
      "transfinite induction의 핵심은?",
      "well-order의 최소 반례 원리이다.",
      "모든 작은 ordinal에 대해 성립한다고 가정해 다음을 증명",
      "유한 induction만",
      "최대 ordinal을 선택"
    ],
    "en": [
      "What is the key idea of transfinite induction?",
      "It is the least-counterexample principle for well-orders.",
      "Assume the statement holds for all smaller ordinals and prove it for the current ordinal.",
      "Use only finite induction.",
      "Choose the greatest ordinal."
    ]
  },
  "ex.ordinal.q10": {
    "source": [
      "ordinals 전체가 set이 될 수 없는 이유는?",
      "Burali–Forti paradox이다.",
      "그 집합의 union/successor로 더 큰 ordinal이 생김",
      "모든 ordinal이 finite라서",
      "공집합을 포함하지 않아서"
    ],
    "en": [
      "Why can the collection of all ordinals not be a set?",
      "This is the Burali–Forti paradox.",
      "Taking the union of that set and then its successor produces a larger ordinal.",
      "All ordinals are finite.",
      "The collection does not contain the empty set."
    ]
  },
  "ex.model.q01": {
    "source": [
      "first-order structure는 language symbol에 무엇을 부여하는가?",
      "semantics의 기본 데이터이다.",
      "domain 위의 관계·함수·상수 해석",
      "모든 sentence의 proof만",
      "항상 arithmetic interpretation"
    ],
    "en": [
      "What does a first-order structure assign to the symbols of its language?",
      "These interpretations are the basic data of semantics.",
      "Interpretations of relation, function, and constant symbols on the domain",
      "Only proofs of all sentences",
      "Always an interpretation in arithmetic"
    ]
  },
  "ex.model.q02": {
    "source": [
      "sentence ∀x∃y R(x,y)의 부정은?",
      "quantifier를 뒤집고 matrix를 부정한다.",
      "∃x∀y ¬R(x,y)",
      "∀x∀y ¬R(x,y)",
      "∃y∀x R(x,y)"
    ],
    "en": [
      "What is the negation of the sentence \\(\\forall x\\exists y\\,R(x,y)\\)?",
      "Reverse the quantifiers and negate the matrix.",
      "\\(\\exists x\\forall y\\,\\neg R(x,y)\\)",
      "\\(\\forall x\\forall y\\,\\neg R(x,y)\\)",
      "\\(\\exists y\\forall x\\,R(x,y)\\)"
    ]
  },
  "ex.model.q03": {
    "source": [
      "∃x∀y(x=y)가 참인 nonempty structure의 domain cardinality는?",
      "한 원소가 모든 원소와 같다."
    ],
    "en": [
      "What is the cardinality of the domain of a nonempty structure in which \\(\\exists x\\forall y\\,(x=y)\\) is true?",
      "One element is equal to every element."
    ]
  },
  "ex.model.q04": {
    "source": [
      "first-order compactness theorem에 따르면 theory T가 satisfiable일 필요충분조건은?",
      "compactness이다.",
      "모든 finite subset이 satisfiable",
      "한 sentence만 satisfiable",
      "T가 finite"
    ],
    "en": [
      "According to the first-order compactness theorem, what is the necessary and sufficient condition for a theory \\(T\\) to be satisfiable?",
      "This is the compactness theorem.",
      "Every finite subset is satisfiable.",
      "Only one sentence is satisfiable.",
      "\\(T\\) is finite."
    ]
  },
  "ex.model.q05": {
    "source": [
      "모든 n에 대해 적어도 n개의 서로 다른 원소가 존재한다는 sentence들을 넣은 theory의 model은?",
      "모든 유한 cardinality를 배제한다.",
      "infinite",
      "항상 finite",
      "반드시 countable"
    ],
    "en": [
      "What can be said about a model of a theory containing, for every \\(n\\), a sentence asserting the existence of at least \\(n\\) distinct elements?",
      "All finite cardinalities are ruled out.",
      "It is infinite.",
      "It is always finite.",
      "It is necessarily countable."
    ]
  },
  "ex.model.q06": {
    "source": [
      "elementary equivalence의 의미는?",
      "theory가 같다.",
      "동일 first-order sentences를 만족",
      "항상 isomorphic",
      "같은 domain을 가짐"
    ],
    "en": [
      "What does elementary equivalence mean?",
      "The structures have the same first-order theory.",
      "They satisfy the same first-order sentences.",
      "They are always isomorphic.",
      "They have the same domain."
    ]
  },
  "ex.model.q07": {
    "source": [
      "isomorphic structures는 elementary equivalent인가?",
      "isomorphism invariance이다.",
      "그렇다",
      "아니다",
      "finite인 경우만"
    ],
    "en": [
      "Are isomorphic structures elementarily equivalent?",
      "This follows from invariance under isomorphism.",
      "Yes.",
      "No.",
      "Only if they are finite."
    ]
  },
  "ex.model.q08": {
    "source": [
      "first-order formula에서 free variable이 하나도 없으면?",
      "모든 변수가 bound이다.",
      "sentence",
      "term",
      "relation symbol 자체"
    ],
    "en": [
      "What is a first-order formula with no free variables called?",
      "All its variables are bound.",
      "A sentence",
      "A term",
      "A relation symbol itself"
    ]
  },
  "ex.model.q09": {
    "source": [
      "soundness theorem에서 T⊢φ이면?",
      "formal proof는 모든 model에서 참이다.",
      "T⊨φ",
      "항상 T⊨¬φ",
      "T가 inconsistent"
    ],
    "en": [
      "According to the soundness theorem, what follows if \\(T\\vdash\\varphi\\)?",
      "A formally provable statement is true in every model of the theory.",
      "\\(T\\models\\varphi\\)",
      "Always \\(T\\models\\neg\\varphi\\)",
      "\\(T\\) is inconsistent."
    ]
  },
  "ex.model.q10": {
    "source": [
      "completeness theorem의 T⊨φ⇒T⊢φ가 의미하는 것은?",
      "Gödel completeness theorem이다.",
      "semantic consequence가 syntactic derivability를 함의",
      "모든 sentence가 참",
      "모든 theory가 decidable"
    ],
    "en": [
      "What does the implication \\(T\\models\\varphi\\Rightarrow T\\vdash\\varphi\\) in the completeness theorem mean?",
      "This is Gödel's completeness theorem.",
      "Semantic consequence implies syntactic derivability.",
      "Every sentence is true.",
      "Every theory is decidable."
    ]
  },
  "ex.computability.q01": {
    "source": [
      "decidable set의 characteristic function은?",
      "membership을 알고리즘이 항상 종료해 판정한다.",
      "total computable",
      "항상 partial undefined",
      "반드시 constant"
    ],
    "en": [
      "What can be said about the characteristic function of a decidable set?",
      "An algorithm decides membership and always terminates.",
      "It is total and computable.",
      "It is always partial and undefined on some inputs.",
      "It is necessarily constant."
    ]
  },
  "ex.computability.q02": {
    "source": [
      "computably enumerable set A와 그 complement가 모두 c.e.이면 A는?",
      "두 enumeration을 병렬로 실행한다.",
      "decidable",
      "항상 finite",
      "항상 empty"
    ],
    "en": [
      "If both a computably enumerable set \\(A\\) and its complement are c.e., what can be said about \\(A\\)?",
      "Run the two enumerations in parallel.",
      "It is decidable.",
      "It is always finite.",
      "It is always empty."
    ]
  },
  "ex.computability.q03": {
    "source": [
      "halting problem은 일반적으로?",
      "diagonal argument로 증명한다.",
      "undecidable",
      "decidable",
      "항상 halt"
    ],
    "en": [
      "What is the general status of the halting problem?",
      "This is proved by a diagonal argument.",
      "Undecidable",
      "Decidable",
      "Always halts"
    ]
  },
  "ex.computability.q04": {
    "source": [
      "finite subset of N은 decidable인가?",
      "원소 목록과 비교하면 된다.",
      "그렇다",
      "아니다",
      "크기가 1일 때만"
    ],
    "en": [
      "Is every finite subset of \\(\\mathbb N\\) decidable?",
      "It suffices to compare the input with the list of elements.",
      "Yes.",
      "No.",
      "Only if it has one element."
    ]
  },
  "ex.computability.q05": {
    "source": [
      "두 decidable set의 intersection은?",
      "두 characteristic function의 conjunction이다.",
      "decidable",
      "항상 undecidable",
      "항상 empty"
    ],
    "en": [
      "What can be said about the intersection of two decidable sets?",
      "Its characteristic function is the conjunction of the two characteristic functions.",
      "It is decidable.",
      "It is always undecidable.",
      "It is always empty."
    ]
  },
  "ex.computability.q06": {
    "source": [
      "computable functions 전체를 효과적으로 total functions만 열거할 수 없는 이유는?",
      "f(n)=f_n(n)+1을 구성한다.",
      "diagonal total computable function이 목록 밖에 생김",
      "함수 수가 uncountable",
      "모든 함수가 partial"
    ],
    "en": [
      "Why is it impossible to effectively enumerate all and only the total computable functions?",
      "Construct \\(f(n)=f_n(n)+1\\).",
      "A diagonal total computable function lies outside the list.",
      "There are uncountably many functions.",
      "All functions are partial."
    ]
  },
  "ex.computability.q07": {
    "source": [
      "c.e. set은 항상 decidable인가?",
      "halting set이 c.e.이면서 undecidable이다.",
      "아니다",
      "그렇다",
      "infinite set에서만 그렇다"
    ],
    "en": [
      "Is every c.e. set decidable?",
      "The halting set is c.e. but undecidable.",
      "No.",
      "Yes.",
      "Only for infinite sets."
    ]
  },
  "ex.computability.q08": {
    "source": [
      "Turing reducibility A≤_T B의 의미는?",
      "oracle computation의 상대적 계산가능성이다.",
      "B oracle로 A를 판정 가능",
      "A⊂B",
      "A와 B가 항상 동일"
    ],
    "en": [
      "What does Turing reducibility \\(A\\le_T B\\) mean?",
      "It expresses relative computability via oracle computation.",
      "Membership in \\(A\\) can be decided using an oracle for \\(B\\).",
      "\\(A\\subset B\\)",
      "\\(A\\) and \\(B\\) are always identical."
    ]
  },
  "ex.computability.q09": {
    "source": [
      "total computable function의 특징은?",
      "totality이다.",
      "모든 입력에서 종료",
      "항상 같은 값 출력",
      "유한 정의역만"
    ],
    "en": [
      "What characterizes a total computable function?",
      "This is the totality condition.",
      "Its computation terminates on every input.",
      "It always returns the same value.",
      "Its domain is finite."
    ]
  },
  "ex.computability.q10": {
    "source": [
      "A≤_T B, B≤_T C이면 A와 C의 관계는?",
      "oracle computation을 합성한다.",
      "A≤_T C",
      "C≤_T A 항상",
      "A=C 항상"
    ],
    "en": [
      "If \\(A\\le_T B\\) and \\(B\\le_T C\\), what relation holds between \\(A\\) and \\(C\\)?",
      "Compose the oracle computations.",
      "\\(A\\le_T C\\)",
      "Always \\(C\\le_T A\\)",
      "Always \\(A=C\\)"
    ]
  },
  "ex.scv.q01": {
    "source": [
      "Cⁿ의 holomorphic function은 국소적으로 어떤 전개를 갖는가?",
      "다변수 holomorphicity이다.",
      "복소 다변수 convergent power series",
      "실수 Taylor series만",
      "항상 polynomial"
    ],
    "en": [
      "What kind of local expansion does a holomorphic function on \\(\\mathbb C^n\\) admit?",
      "This is a property of holomorphicity in several complex variables.",
      "A convergent power series in several complex variables",
      "Only a real Taylor series",
      "Always a polynomial"
    ]
  },
  "ex.scv.q02": {
    "source": [
      "f(z,w)=z²w+3w에서 ∂f/∂z를 (2,1)에서 평가하면?",
      "∂f/∂z=2zw이다."
    ],
    "en": [
      "For \\(f(z,w)=z^2w+3w\\), evaluate \\(\\partial f/\\partial z\\) at \\((2,1)\\).",
      "We have \\(\\partial f/\\partial z=2zw\\)."
    ]
  },
  "ex.scv.q03": {
    "source": [
      "f(z,w)=z+conj(w)는 C²에서 holomorphic인가?",
      "w 방향 Cauchy–Riemann 조건이 실패한다.",
      "아니다",
      "그렇다",
      "z가 0일 때만 전체 holomorphic"
    ],
    "en": [
      "Is \\(f(z,w)=z+\\overline w\\) holomorphic on \\(\\mathbb C^2\\)?",
      "The Cauchy–Riemann equations fail in the \\(w\\)-variable.",
      "No.",
      "Yes.",
      "It is holomorphic in both variables only when \\(z=0\\)."
    ]
  },
  "ex.scv.q04": {
    "source": [
      "holomorphic f:C²→C, f(z,w)=zw의 zero set은?",
      "곱이 0이면 한 좌표가 0이다.",
      "두 coordinate complex lines의 합집합",
      "원점뿐",
      "전체 C²"
    ],
    "en": [
      "What is the zero set of the holomorphic function \\(f:\\mathbb C^2\\to\\mathbb C\\) given by \\(f(z,w)=zw\\)?",
      "If the product is zero, one of the coordinates is zero.",
      "The union of the two complex coordinate lines",
      "Only the origin",
      "All of \\(\\mathbb C^2\\)"
    ]
  },
  "ex.scv.q05": {
    "source": [
      "f(z,w)=z²+w²의 complex zero set은?",
      "복소수에서 두 linear factors로 분해된다.",
      "w=iz 또는 w=−iz",
      "원점만",
      "z=w만"
    ],
    "en": [
      "What is the complex zero set of \\(f(z,w)=z^2+w^2\\)?",
      "Over the complex numbers, the polynomial factors into two linear factors.",
      "\\(w=iz\\) or \\(w=-iz\\)",
      "Only the origin",
      "Only \\(z=w\\)"
    ]
  },
  "ex.scv.q06": {
    "source": [
      "Hartogs phenomenon의 예로 n≥2에서 punctured ball의 holomorphic function은?",
      "고립된 빠진 점은 removable이다.",
      "ball 전체로 유일하게 연장",
      "항상 pole을 가짐",
      "연장 불가능"
    ],
    "en": [
      "As an example of Hartogs' phenomenon, what can be said about a holomorphic function on a punctured ball in \\(\\mathbb C^n\\) for \\(n\\ge2\\)?",
      "The isolated missing point is a removable singularity.",
      "It extends uniquely to the entire ball.",
      "It always has a pole.",
      "It cannot be extended."
    ]
  },
  "ex.scv.q07": {
    "source": [
      "Cⁿ의 connected domain에서 holomorphic function이 nonempty open subset에서 0이면?",
      "identity theorem이다.",
      "전체에서 0",
      "항상 그 subset에서만 0",
      "n=1에서만 전체 0"
    ],
    "en": [
      "If a holomorphic function on a connected domain in \\(\\mathbb C^n\\) vanishes on a nonempty open subset, what follows?",
      "This is the identity theorem.",
      "It vanishes on the entire domain.",
      "It always vanishes only on that subset.",
      "It vanishes on the entire domain only when \\(n=1\\)."
    ]
  },
  "ex.scv.q08": {
    "source": [
      "C²에서 f(z,w)=z가 vanishing하는 analytic set의 complex dimension은?",
      "w가 자유로운 complex line이다."
    ],
    "en": [
      "What is the complex dimension of the analytic set in \\(\\mathbb C^2\\) on which \\(f(z,w)=z\\) vanishes?",
      "It is a complex line with \\(w\\) as a free coordinate."
    ]
  },
  "ex.scv.q09": {
    "source": [
      "separately holomorphic function의 공동 holomorphicity에 대한 Hartogs theorem 결론은?",
      "separate holomorphicity가 충분하다.",
      "jointly holomorphic",
      "jointly continuous일 수 없음",
      "항상 constant"
    ],
    "en": [
      "What does Hartogs' theorem say about joint holomorphicity of separately holomorphic functions?",
      "Separate holomorphicity is sufficient.",
      "They are jointly holomorphic.",
      "They cannot be jointly continuous.",
      "They are always constant."
    ]
  },
  "ex.scv.q10": {
    "source": [
      "C²에서 holomorphic nonzero function의 영점이 domain 내부에 있으면 그 영점이 isolated일 수 있는가?",
      "zero hypersurface와 Weierstrass preparation 성질이다.",
      "아니다",
      "그렇다",
      "linear function에서만 가능"
    ],
    "en": [
      "Can a zero of a nonzero holomorphic function on a domain in \\(\\mathbb C^2\\) be isolated if it lies in the interior of the domain?",
      "This follows from the hypersurface structure of the zero set and the Weierstrass preparation theorem.",
      "No.",
      "Yes.",
      "Only for linear functions."
    ]
  },
  "def.filter.q01": {
    "source": [
      "집합 X 위 proper filter가 포함하지 않는 집합은?",
      "proper filter는 공집합을 배제하며 X를 포함한다.",
      "∅",
      "X",
      "두 원소 집합의 교집합"
    ],
    "en": [
      "Which set is not contained in a proper filter on a set \\(X\\)?",
      "A proper filter excludes the empty set and contains \\(X\\).",
      "\\(\\varnothing\\)",
      "\\(X\\)",
      "The intersection of two members of the filter"
    ]
  },
  "def.filter.q02": {
    "source": [
      "집합 X 위 proper filter F에서 A∈F, A⊆B⊆X이면?",
      "filter의 upward closure 공리이다.",
      "B∈F",
      "B∉F",
      "A의 여집합도 반드시 F에 속함"
    ],
    "en": [
      "Let \\(F\\) be a proper filter on \\(X\\). If \\(A\\in F\\) and \\(A\\subseteq B\\subseteq X\\), what follows?",
      "This is the upward-closure axiom for filters.",
      "\\(B\\in F\\)",
      "\\(B\\notin F\\)",
      "The complement of \\(A\\) must also belong to \\(F\\)."
    ]
  },
  "def.filter.q03": {
    "source": [
      "ultrafilter의 표준 정의는?",
      "더 큰 proper filter로 확장할 수 없다.",
      "포함관계에 대해 maximal인 proper filter",
      "모든 subset의 모임",
      "minimal nonempty filter"
    ],
    "en": [
      "What is the standard definition of an ultrafilter?",
      "It cannot be extended to a strictly larger proper filter.",
      "A proper filter maximal under inclusion",
      "The collection of all subsets",
      "A minimal nonempty filter"
    ]
  },
  "def.filter.q04": {
    "source": [
      "principal ultrafilter at x의 원소들은?",
      "점 x를 포함하는 집합들로 이루어진다.",
      "x를 포함하는 모든 subset",
      "x를 포함하지 않는 모든 subset",
      "{x} 하나뿐"
    ],
    "en": [
      "What are the members of the principal ultrafilter at \\(x\\)?",
      "It consists of the sets containing the point \\(x\\).",
      "All subsets containing \\(x\\)",
      "All subsets not containing \\(x\\)",
      "Only the singleton \\(\\{x\\}\\)"
    ]
  },
  "def.filter.q05": {
    "source": [
      "무한집합 X 위 cofinite filter는?",
      "두 cofinite 집합의 교집합은 cofinite이다.",
      "여집합이 유한한 subset의 모임",
      "유한 subset의 모임",
      "singleton의 모임"
    ],
    "en": [
      "What is the cofinite filter on an infinite set \\(X\\)?",
      "The intersection of two cofinite sets is cofinite.",
      "The collection of subsets with finite complements",
      "The collection of finite subsets",
      "The collection of singletons"
    ]
  },
  "def.choice.q01": {
    "source": [
      "부분순서집합에서 maximal element m의 조건은?",
      "m보다 엄격히 큰 원소가 없다는 뜻이다.",
      "m≤x이면 x=m",
      "모든 x가 m 이하",
      "모든 x와 비교 불가능"
    ],
    "en": [
      "What condition characterizes a maximal element \\(m\\) in a partially ordered set?",
      "There is no element strictly greater than \\(m\\).",
      "If \\(m\\le x\\), then \\(x=m\\).",
      "Every \\(x\\) is less than or equal to \\(m\\).",
      "It is incomparable with every \\(x\\)."
    ]
  },
  "def.choice.q02": {
    "source": [
      "부분순서집합에서 greatest element g의 조건은?",
      "greatest는 모든 원소와 비교되는 가장 큰 원소이다.",
      "모든 x에 대해 x≤g",
      "g보다 큰 원소가 없음만",
      "모든 x에 대해 g≤x"
    ],
    "en": [
      "What condition characterizes a greatest element \\(g\\) in a partially ordered set?",
      "A greatest element is comparable to every element and is the largest of them.",
      "\\(x\\le g\\) for every \\(x\\)",
      "Merely that no element is greater than \\(g\\)",
      "\\(g\\le x\\) for every \\(x\\)"
    ]
  },
  "def.choice.q03": {
    "source": [
      "chain의 정의는?",
      "유도된 순서가 total order이다.",
      "모든 두 원소가 비교 가능한 부분집합",
      "모든 두 원소가 비교 불가능한 집합",
      "maximal element 하나"
    ],
    "en": [
      "What is the definition of a chain?",
      "The induced order is a total order.",
      "A subset in which every two elements are comparable",
      "A set in which every two distinct elements are incomparable",
      "A single maximal element"
    ]
  },
  "def.choice.q04": {
    "source": [
      "well-order의 정의는?",
      "모든 nonempty subset에 최소원소가 필요하다.",
      "모든 비어 있지 않은 부분집합이 최소원소를 갖는 전순서",
      "최소원소가 전체에만 존재하는 부분순서",
      "모든 부분집합이 최대원소를 갖는 순서"
    ],
    "en": [
      "What is the definition of a well-order?",
      "Every nonempty subset must have a least element.",
      "A total order in which every nonempty subset has a least element",
      "A partial order in which only the entire set has a least element",
      "An order in which every subset has a greatest element"
    ]
  },
  "def.choice.q05": {
    "source": [
      "비어 있지 않은 poset에 적용하는 Zorn lemma의 표준 가정은?",
      "그 가정으로 maximal element의 존재를 얻는다.",
      "모든 chain이 poset 안에서 upper bound를 가짐",
      "모든 subset이 greatest element를 가짐",
      "poset이 finite임"
    ],
    "en": [
      "What is the standard hypothesis of Zorn's lemma for a nonempty partially ordered set?",
      "Under this hypothesis, a maximal element exists.",
      "Every chain has an upper bound in the partially ordered set.",
      "Every subset has a greatest element.",
      "The partially ordered set is finite."
    ]
  },
  "def.module.q01": {
    "source": [
      "left R-module P가 projective라는 정의적 lifting property는?",
      "epimorphism에 대한 lift의 존재가 핵심이다.",
      "모든 surjection M→N과 P→N에 대해 P→M lift가 존재",
      "모든 injection M→N에 대해 P→M이 유일",
      "P가 항상 free"
    ],
    "en": [
      "What lifting property defines a projective left \\(R\\)-module \\(P\\)?",
      "The key is the existence of lifts along epimorphisms.",
      "For every surjection \\(M\\to N\\) and every homomorphism \\(P\\to N\\), a lift \\(P\\to M\\) exists.",
      "For every injection \\(M\\to N\\), the homomorphism \\(P\\to M\\) is unique.",
      "\\(P\\) is always free."
    ]
  },
  "def.module.q02": {
    "source": [
      "left R-module I가 injective라는 extension property는?",
      "monomorphism을 따라 사상을 확장한다.",
      "모든 injection A→B와 A→I에 대해 B→I extension이 존재",
      "모든 B→I가 단사",
      "I가 항상 finite free"
    ],
    "en": [
      "What extension property defines an injective left \\(R\\)-module \\(I\\)?",
      "Maps extend along monomorphisms.",
      "For every injection \\(A\\to B\\) and every homomorphism \\(A\\to I\\), an extension \\(B\\to I\\) exists.",
      "Every homomorphism \\(B\\to I\\) is injective.",
      "\\(I\\) is always free of finite rank."
    ]
  },
  "def.module.q03": {
    "source": [
      "free R-module의 defining property는?",
      "자유기저의 존재가 정의이다.",
      "basis를 가지며 각 원소가 유일한 유한 R-linear combination으로 표현됨",
      "모든 원소가 torsion",
      "모든 부분모듈이 단순"
    ],
    "en": [
      "What is the defining property of a free \\(R\\)-module?",
      "The existence of a free basis is the definition.",
      "It has a basis, and each element is uniquely expressible as a finite \\(R\\)-linear combination of basis elements.",
      "Every element is torsion.",
      "Every submodule is simple."
    ]
  },
  "def.module.q04": {
    "source": [
      "R-module M의 direct summand N이란?",
      "보충 부분모듈이 존재해야 한다.",
      "M=N⊕N'인 부분모듈 N'이 존재하는 N",
      "항상 maximal submodule",
      "M의 모든 subset"
    ],
    "en": [
      "What is a direct summand \\(N\\) of an \\(R\\)-module \\(M\\)?",
      "A complementary submodule must exist.",
      "A submodule \\(N\\) for which there exists a submodule \\(N'\\) such that \\(M=N\\oplus N'\\)",
      "Always a maximal submodule",
      "Any subset of \\(M\\)"
    ]
  },
  "def.module.q05": {
    "source": [
      "R-module의 generating set S란?",
      "독립성이나 유한성은 별도 조건이다.",
      "S의 유한 R-linear combination으로 모든 원소를 표현할 수 있는 집합",
      "항상 linearly independent인 집합",
      "반드시 유한한 집합"
    ],
    "en": [
      "What is a generating set \\(S\\) of an \\(R\\)-module?",
      "Linear independence and finiteness are separate conditions.",
      "A set such that every element of the module is a finite \\(R\\)-linear combination of elements of \\(S\\)",
      "A set that is always linearly independent",
      "A necessarily finite set"
    ]
  },
  "def.flat.q01": {
    "source": [
      "right R-module F가 flat이라는 정의는?",
      "tensor functor가 short exact sequence를 보존한다.",
      "F⊗_R−가 exact functor",
      "Hom_R(F,−)가 exact라는 조건만",
      "F가 항상 simple"
    ],
    "en": [
      "What is the definition of a flat right \\(R\\)-module \\(F\\)?",
      "The tensor functor preserves short exact sequences.",
      "\\(F\\otimes_R-\\) is an exact functor.",
      "Only the condition that \\(\\operatorname{Hom}_R(F,-)\\) is exact.",
      "\\(F\\) is always simple."
    ]
  },
  "def.flat.q02": {
    "source": [
      "projective resolution의 정의적 형태는?",
      "대상으로 가는 projective complex가 exact이다.",
      "projective module들로 이루어진 augmented exact complex",
      "injective module들로만 이루어진 arbitrary complex",
      "미분이 모두 identity인 complex"
    ],
    "en": [
      "What is the defining form of a projective resolution?",
      "The augmented complex of projective modules resolving the object is exact.",
      "An augmented exact complex of projective modules",
      "An arbitrary complex consisting only of injective modules",
      "A complex whose differentials are all identity maps"
    ]
  },
  "def.flat.q03": {
    "source": [
      "module M의 projective dimension이 ≤n이라는 뜻은?",
      "resolution의 최소 가능 길이를 측정한다.",
      "길이 n 이하의 projective resolution이 존재",
      "M의 underlying set 크기가 n 이하",
      "M이 n개 생성원을 갖음"
    ],
    "en": [
      "What does it mean for a module \\(M\\) to have projective dimension at most \\(n\\)?",
      "Projective dimension measures the minimum possible length of a projective resolution.",
      "There exists a projective resolution of length at most \\(n\\).",
      "The underlying set of \\(M\\) has cardinality at most \\(n\\).",
      "\\(M\\) has \\(n\\) generators."
    ]
  },
  "def.flat.q04": {
    "source": [
      "Tor_i^R(M,N)는 무엇의 derived functor인가?",
      "projective resolution에 tensor를 적용한 homology이다.",
      "tensor product의 left derived functor",
      "Hom의 right derived functor",
      "direct sum의 정의 그 자체"
    ],
    "en": [
      "Of which functor is \\(\\operatorname{Tor}_i^R(M,N)\\) a derived functor?",
      "It is the homology obtained by applying the tensor product to a projective resolution.",
      "The left derived functor of the tensor product",
      "The right derived functor of \\(\\operatorname{Hom}\\)",
      "The definition of the direct sum itself"
    ]
  },
  "def.flat.q05": {
    "source": [
      "Ext_R^i(M,N)의 표준 해석은?",
      "첫 변수 projective 또는 둘째 변수 injective resolution을 사용할 수 있다.",
      "Hom_R의 derived functor",
      "tensor의 zeroth homology만",
      "두 module의 intersection"
    ],
    "en": [
      "What is the standard interpretation of \\(\\operatorname{Ext}_R^i(M,N)\\)?",
      "One can use a projective resolution in the first variable or an injective resolution in the second.",
      "A derived functor of \\(\\operatorname{Hom}_R\\)",
      "Only the zeroth homology of the tensor product",
      "The intersection of the two modules"
    ]
  },
  "def.noetherian.q01": {
    "source": [
      "left Noetherian ring의 표준 정의는?",
      "증가하는 left ideal 사슬이 안정화한다.",
      "left ideals의 ascending chain condition",
      "left ideals의 descending chain condition",
      "모든 left ideal이 simple"
    ],
    "en": [
      "What is the standard definition of a left Noetherian ring?",
      "Every ascending chain of left ideals stabilizes.",
      "The ascending chain condition on left ideals",
      "The descending chain condition on left ideals",
      "Every left ideal is simple."
    ]
  },
  "def.noetherian.q02": {
    "source": [
      "Artinian module의 정의는?",
      "감소하는 사슬이 안정화한다.",
      "submodule의 descending chain condition",
      "submodule의 ascending chain condition만",
      "module이 반드시 field"
    ],
    "en": [
      "What is the definition of an Artinian module?",
      "Every descending chain stabilizes.",
      "The descending chain condition on submodules",
      "Only the ascending chain condition on submodules",
      "The module must be a field."
    ]
  },
  "def.noetherian.q03": {
    "source": [
      "Noetherian module의 동치 정의 중 하나는?",
      "ACC와 유한 생성 조건이 동치이다.",
      "모든 submodule이 finitely generated",
      "모든 submodule이 free",
      "모든 submodule이 finite set"
    ],
    "en": [
      "What is one equivalent definition of a Noetherian module?",
      "The ascending chain condition is equivalent to the finite generation condition.",
      "Every submodule is finitely generated.",
      "Every submodule is free.",
      "Every submodule is a finite set."
    ]
  },
  "def.noetherian.q04": {
    "source": [
      "simple module의 조건은?",
      "비자명 proper submodule이 없다.",
      "nonzero이고 submodule이 0과 자기 자신뿐",
      "모든 원소가 0",
      "모든 submodule이 direct sum"
    ],
    "en": [
      "What condition characterizes a simple module?",
      "It has no nonzero proper submodules.",
      "It is nonzero and its only submodules are zero and itself.",
      "Every element is zero.",
      "Every submodule is a direct sum."
    ]
  },
  "def.noetherian.q05": {
    "source": [
      "composition series의 조건은?",
      "successive composition factor가 단순하다.",
      "유한한 엄격한 submodule chain이며 연속 quotient가 simple",
      "모든 quotient가 zero",
      "무한 chain이면 충분"
    ],
    "en": [
      "What conditions define a composition series?",
      "The successive composition factors are simple.",
      "A finite strictly increasing chain of submodules whose successive quotients are simple",
      "All quotients are zero.",
      "An infinite chain is sufficient."
    ]
  },
  "def.transcendence.q01": {
    "source": [
      "field extension L/K에서 α가 algebraic이라는 뜻은?",
      "유한 차수 다항식 관계가 존재한다.",
      "0이 아닌 K[x] 다항식의 근",
      "항상 K에 속함",
      "L의 모든 원소가 rational"
    ],
    "en": [
      "In a field extension \\(L/K\\), what does it mean for \\(\\alpha\\) to be algebraic over \\(K\\)?",
      "There exists a polynomial relation of finite degree.",
      "\\(\\alpha\\) is a root of a nonzero polynomial in \\(K[x]\\).",
      "\\(\\alpha\\) always belongs to \\(K\\).",
      "Every element of \\(L\\) is rational."
    ]
  }
});
