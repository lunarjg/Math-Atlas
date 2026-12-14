// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at37.lee.ch01.q01": {
    "source": [
      "두 점 집합에서 이산위상과 비이산위상 중 어느 것이 더 세밀한가?",
      "이산위상은 모든 부분집합을 포함한다.",
      "이산위상",
      "비이산위상",
      "둘이 같다",
      "비교 불가능"
    ],
    "en": [
      "On a two-point set, which topology is finer: the discrete or the indiscrete topology?",
      "The discrete topology contains every subset.",
      "Discrete",
      "Indiscrete",
      "They coincide",
      "Incomparable"
    ]
  },
  "at37.lee.ch01.q02": {
    "source": [
      "실수선의 표준위상에서 \\([0,1)\\)의 내부는?",
      "0의 모든 열린 근방은 음수를 포함한다. 나머지 점은 내부점이다.",
      "\\([0,1)\\)",
      "\\((0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "What is the interior of \\([0,1)\\) in the usual real line?",
      "Every open neighborhood of 0 contains negative numbers; all remaining points are interior.",
      "\\([0,1)\\)",
      "\\((0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "at37.lee.ch01.q03": {
    "source": [
      "표준위상의 실수선에서 이산위상의 실수선으로 가는 항등함수는?",
      "한 점 집합의 역상은 표준위상에서 열리지 않는다.",
      "위상동형",
      "연속이나 위상동형은 아님",
      "전단사이나 연속 아님",
      "단사 아님"
    ],
    "en": [
      "What is true of the identity map from the usual real line to the discrete real line?",
      "The preimage of a singleton is not open in the usual topology.",
      "Homeomorphism",
      "Continuous but not a homeomorphism",
      "Bijective but not continuous",
      "Not injective"
    ]
  },
  "at37.lee.ch01.q04": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)에서 \\(\\{a,b\\},\\{b,c\\}\\)를 열린집합으로 포함하는 가장 작은 위상에는 열린집합이 몇 개인가? 답은 정수로 입력하라.",
      "교집합 \\(\\{b\\}\\)와 합집합 \\(X\\)도 열려야 한다. \\(\\varnothing,\\{b\\},\\{a,b\\},\\{b,c\\},X\\)는 위상을 이루므로 답은 \\(5\\)이다."
    ],
    "en": [
      "On \\(X=\\{a,b,c\\}\\), how many open sets belong to the smallest topology in which both \\(\\{a,b\\}\\) and \\(\\{b,c\\}\\) are open? Enter an integer.",
      "The intersection \\(\\{b\\}\\) and union \\(X\\) must be open. The sets \\(\\varnothing,\\{b\\},\\{a,b\\},\\{b,c\\},X\\) already form a topology, so the answer is \\(5\\)."
    ]
  },
  "at37.lee.ch01.q05": {
    "source": [
      "실수선에서 \\(A=(-2,0)\\cup(0,3)\\)의 경계점들의 합은? 답은 정수로 입력하라.",
      "경계는 \\(\\{-2,0,3\\}\\)이므로 합은 1이다."
    ],
    "en": [
      "Find the sum of the boundary points of \\(A=(-2,0)\\cup(0,3)\\) in the real line. Enter an integer.",
      "The boundary is \\(\\{-2,0,3\\}\\), whose sum is 1."
    ]
  },
  "at37.lee.ch01.q06": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)에서 \\(\\tau=\\{\\varnothing,X,\\{a\\},\\{a,b\\}\\}\\)이다. \\(\\overline{\\{b\\}}\\)는?",
      "닫힌집합은 열린집합의 여집합이다. b를 포함하는 최소 닫힌집합은 \\(\\{b,c\\}\\)이다.",
      "\\(\\{b\\}\\)",
      "\\(X\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b,c\\}\\)"
    ],
    "en": [
      "Let \\(X=\\{a,b,c\\}\\) with \\(\\tau=\\{\\varnothing,X,\\{a\\},\\{a,b\\}\\}\\). What is \\(\\overline{\\{b\\}}\\)?",
      "Closed sets are complements of open sets. The smallest closed set containing b is \\(\\{b,c\\}\\).",
      "\\(\\{b\\}\\)",
      "\\(X\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b,c\\}\\)"
    ]
  },
  "at37.lee.ch01.q07": {
    "source": [
      "표준위상의 \\([0,1)\\)과 \\(S^1\\)이 위상동형이 아님을 보이는 올바른 논증은?",
      "원은 콤팩트하지만 반열린 구간은 실수선에서 닫혀 있지 않아 콤팩트하지 않다.",
      "둘의 기수가 다르다",
      "콤팩트성이 다르다",
      "둘의 연결성이 다르다",
      "둘의 Hausdorff 성질이 다르다"
    ],
    "en": [
      "Which argument correctly shows that the usual spaces \\([0,1)\\) and \\(S^1\\) are not homeomorphic?",
      "The circle is compact, whereas the half-open interval is not closed in the real line and hence is not compact.",
      "Different cardinalities",
      "Different compactness properties",
      "Different connectedness properties",
      "Different Hausdorff properties"
    ]
  },
  "at37.lee.ch01.q08": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)의 위상이 \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)일 때 연속함수 \\(X\\to X\\)의 수는? 답은 정수로 입력하라.",
      "열린집합의 역상이 초기구간이어야 하므로 a<b<c 순서에서 함수는 비감소여야 하고 그 역도 성립한다. 중복조합 \\(\\binom{5}{3}=10\\)이다."
    ],
    "en": [
      "How many continuous self-maps does \\(X=\\{a,b,c\\}\\) with topology \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\) have? Enter an integer.",
      "Preimages of initial segments must be initial segments, equivalent to a nondecreasing map in the order a<b<c. There are \\(\\binom{5}{3}=10\\) such maps."
    ]
  },
  "at37.lee.ch01.q09": {
    "source": [
      "두 위상의 합집합은 항상 위상이다.",
      "세 점 집합에서 \\(\\{\\varnothing,X,\\{a\\}\\}\\)와 \\(\\{\\varnothing,X,\\{b\\}\\}\\)의 합집합은 \\(\\{a,b\\}\\)를 포함하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "The union of two topologies on the same set is always a topology.",
      "On a three-point set, the union of \\(\\{\\varnothing,X,\\{a\\}\\}\\) and \\(\\{\\varnothing,X,\\{b\\}\\}\\) omits \\(\\{a,b\\}\\).",
      "True",
      "False"
    ]
  },
  "at37.lee.ch09.q01": {
    "source": [
      "\\(\\mathbb Z\\)의 생성자는?",
      "정수 k가 생성하는 부분군은 \\(k\\mathbb Z\\)이다.",
      "\\(0\\)",
      "\\(2,-2\\)",
      "\\(1,-1\\)",
      "모든 정수"
    ],
    "en": [
      "Which are the generators of \\(\\mathbb Z\\)?",
      "An integer k generates \\(k\\mathbb Z\\).",
      "\\(0\\)",
      "\\(2,-2\\)",
      "\\(1,-1\\)",
      "All integers"
    ]
  },
  "at37.lee.ch09.q02": {
    "source": [
      "\\(S_3\\times C_2\\)가 \\(\\{1,2,3\\}\\)에 \\((\\sigma,h)\\cdot x=\\sigma(x)\\)로 작용한다. 이 작용의 핵은?",
      "\\(S_3\\)의 표준 작용은 충실하고 둘째 인자는 아무 영향이 없다. 따라서 핵은 \\(\\{e\\}\\times C_2\\)이다.",
      "\\(\\{e\\}\\times C_2\\)",
      "\\(S_3\\times\\{e\\}\\)",
      "\\(A_3\\times C_2\\)",
      "\\(\\{(e,e)\\}\\)"
    ],
    "en": [
      "Let \\(S_3\\times C_2\\) act on \\(\\{1,2,3\\}\\) by \\((\\sigma,h)\\cdot x=\\sigma(x)\\). What is the kernel?",
      "The natural \\(S_3\\)-action is faithful, and the second factor has no effect. Thus the kernel is \\(\\{e\\}\\times C_2\\).",
      "\\(\\{e\\}\\times C_2\\)",
      "\\(S_3\\times\\{e\\}\\)",
      "\\(A_3\\times C_2\\)",
      "\\(\\{(e,e)\\}\\)"
    ]
  },
  "at37.lee.ch09.q03": {
    "source": [
      "\\(S_3\\)에서 \\((12)\\)와 \\((23)\\)이 생성하는 부분군은?",
      "두 인접 전치가 모든 순열을 생성한다.",
      "\\(\\{e\\}\\)",
      "\\(A_3\\)",
      "\\(\\langle(12)\\rangle\\)",
      "\\(S_3\\)"
    ],
    "en": [
      "What subgroup of \\(S_3\\) is generated by \\((12)\\) and \\((23)\\)?",
      "The two adjacent transpositions generate every permutation.",
      "\\(\\{e\\}\\)",
      "\\(A_3\\)",
      "\\(\\langle(12)\\rangle\\)",
      "\\(S_3\\)"
    ]
  },
  "at37.lee.ch09.q04": {
    "source": [
      "덧셈군 \\(\\mathbb Z/18\\mathbb Z\\)에서 12의 위수는? 답은 정수로 입력하라.",
      "\\(18/\\gcd(18,12)=3\\)이다."
    ],
    "en": [
      "What is the order of 12 in the additive group \\(\\mathbb Z/18\\mathbb Z\\)? Enter an integer.",
      "It is \\(18/\\gcd(18,12)=3\\)."
    ]
  },
  "at37.lee.ch09.q05": {
    "source": [
      "\\(S_4\\)가 네 점에 자연스럽게 작용한다. 점 1의 안정자 크기는? 답은 정수로 입력하라.",
      "나머지 세 점을 자유롭게 순열하므로 \\(3!=6\\)이다."
    ],
    "en": [
      "Let \\(S_4\\) act naturally on four points. What is the size of the stabilizer of 1? Enter an integer.",
      "The remaining three points can be permuted arbitrarily, giving \\(3!=6\\)."
    ]
  },
  "at37.lee.ch09.q06": {
    "source": [
      "\\(G=\\mathbb Z/12\\mathbb Z\\)가 \\(X=\\mathbb Z/8\\mathbb Z\\)에 \\([g]\\cdot[x]=[x+kg]\\)로 작용하도록 하는 정수 k 중, 작용이 잘 정의되고 궤도 크기가 2인 것은? 주어진 선택지 중에서 고르라.",
      "잘 정의되려면 \\(8\\mid12k\\), 궤도 크기는 \\(8/\\gcd(8,k)\\)이다. 따라서 k=4만 조건을 만족한다.",
      "1",
      "2",
      "4",
      "8"
    ],
    "en": [
      "For which listed integer \\(k\\) does \\([g]\\cdot[x]=[x+kg]\\) define an action of \\(G=\\mathbb Z/12\\mathbb Z\\) on \\(X=\\mathbb Z/8\\mathbb Z\\) with orbit size 2?",
      "Well-definedness requires \\(8\\mid12k\\), and the orbit size is \\(8/\\gcd(8,k)\\). Only k=4 satisfies both.",
      "1",
      "2",
      "4",
      "8"
    ]
  },
  "at37.lee.ch09.q07": {
    "source": [
      "군 G가 자기 자신에 켤레작용을 한다. 이 작용이 추이적일 필요충분조건은?",
      "항등원의 궤도는 항등원 하나뿐이다. 추이적이면 G는 자명군이고 역도 성립한다.",
      "G가 순환군",
      "G가 자명군",
      "G의 중심이 자명",
      "G가 비가환군"
    ],
    "en": [
      "A group G acts on itself by conjugation. When is this action transitive?",
      "The identity has a singleton orbit. Transitivity forces G to be trivial, and the converse holds.",
      "G is cyclic",
      "G is trivial",
      "G has trivial center",
      "G is nonabelian"
    ]
  },
  "at37.lee.ch09.q08": {
    "source": [
      "\\(S_4\\)가 \\(\\{1,2,3,4\\}\\)의 두 원소 부분집합들에 작용한다. 서로소인 두 부분집합을 각각 집합으로 고정하는 원소 수에서 두 부분집합을 서로 교환하는 원소 수를 뺀 값은? 답은 정수로 입력하라.",
      "각각 고정하는 경우 \\(2!2!=4\\)개이고 교환하는 경우도 두 방향의 전단사를 독립 선택하여 4개이다. 차는 0이다."
    ],
    "en": [
      "Let \\(S_4\\) act on the two-element subsets of \\(\\{1,2,3,4\\}\\). For two disjoint such subsets, subtract the number of permutations exchanging them from the number fixing each setwise. Enter an integer.",
      "Fixing both setwise gives \\(2!2!=4\\) permutations. Exchanging them also gives four, by independently choosing the two bijections. The difference is 0."
    ]
  },
  "at37.lee.ch09.q09": {
    "source": [
      "유한군의 충실한 추이적 작용에서 모든 점의 안정자는 자명하다.",
      "\\(S_3\\)의 세 점 자연작용은 충실하고 추이적이지만 각 안정자의 위수는 2이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every point stabilizer in a faithful transitive action of a finite group is trivial.",
      "The natural action of \\(S_3\\) on three points is faithful and transitive, but each stabilizer has order 2.",
      "True",
      "False"
    ]
  }
});
