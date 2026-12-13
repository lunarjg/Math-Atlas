// English presentation for the Bartle chapter battles.
'use strict';
MA.quizEnglish.register({
  "measure-bartle-03.ch15.q01": {
    "source": [
      "르베그 가측집합 \\(E\\subset\\mathbb R\\)의 측도가 7이다. 외부 정칙성을 이용하여 반드시 얻을 수 있는 결론은?",
      "르베그 측도의 외부 정칙성에 의해 임의의 양수 \\(\\varepsilon\\)에 대하여 \\(E\\subset G\\)이고 \\(m(G)<m(E)+\\varepsilon\\)인 열린집합이 존재한다. \\(\\varepsilon=0.01\\)을 선택하면 된다. 단조성에 의해 측도가 7보다 작은 덮개는 불가능하며, 정확히 7인 열린 덮개의 존재는 보장되지 않는다.",
      "\\(E\\subset G\\), \\(m(G)<7.01\\)인 열린집합 \\(G\\)가 존재한다.",
      "\\(E\\subset G\\), \\(m(G)<7\\)인 열린집합 \\(G\\)가 존재한다.",
      "\\(E\\subset G\\), \\(m(G)=7\\)인 열린집합 \\(G\\)가 반드시 존재한다.",
      "\\(E\\subset G\\), \\(m(G)=0\\)인 열린집합 \\(G\\)가 존재한다."
    ],
    "en": [
      "Let \\(E\\subset\\mathbb R\\) be Lebesgue measurable with measure 7. Which conclusion is guaranteed by outer regularity?",
      "By outer regularity of Lebesgue measure, for every positive \\(\\varepsilon\\), there exists an open set \\(G\\) containing \\(E\\) with \\(m(G)<m(E)+\\varepsilon\\). Choose \\(\\varepsilon=0.01\\). Monotonicity rules out supersets of measure less than 7, while an open superset of measure exactly 7 is not guaranteed.",
      "There exists an open set \\(G\\) such that \\(E\\subset G\\) and \\(m(G)<7.01\\).",
      "There exists an open set \\(G\\) such that \\(E\\subset G\\) and \\(m(G)<7\\).",
      "There necessarily exists an open set \\(G\\) such that \\(E\\subset G\\) and \\(m(G)=7\\).",
      "There exists an open set \\(G\\) such that \\(E\\subset G\\) and \\(m(G)=0\\)."
    ]
  },
  "measure-bartle-03.ch15.q02": {
    "source": [
      "르베그 가측집합 \\(E\\subset\\mathbb R\\)에 대하여 \\(m(E)=\\infty\\)이다. 내부 정칙성으로부터 반드시 성립하는 것은?",
      "내부 정칙성에 의해 \\(m(E)=\\sup\\{m(K):K\\subset E,\\ K\\text{ compact}\\}\\)이다. 이 상한이 무한대이므로 임의의 유한한 양수보다 측도가 큰 콤팩트 부분집합이 존재한다. 그러나 실수 직선의 콤팩트집합은 유계이므로 유한한 측도를 갖는다.",
      "무한한 측도를 갖는 콤팩트집합 \\(K\\subset E\\)가 존재한다.",
      "모든 콤팩트집합 \\(K\\subset E\\)의 측도는 0이다.",
      "모든 \\(M>0\\)에 대하여 \\(m(K)>M\\)인 콤팩트집합 \\(K\\subset E\\)가 존재한다.",
      "\\(E\\) 자체가 콤팩트집합이다."
    ],
    "en": [
      "Let \\(E\\subset\\mathbb R\\) be Lebesgue measurable with \\(m(E)=\\infty\\). Which statement follows from inner regularity?",
      "Inner regularity gives \\(m(E)=\\sup\\{m(K):K\\subset E,\\ K\\text{ compact}\\}\\). Since this supremum is infinite, compact subsets of arbitrarily large finite measure exist. However, every compact subset of the real line is bounded and therefore has finite measure.",
      "There exists a compact set \\(K\\subset E\\) of infinite measure.",
      "Every compact set \\(K\\subset E\\) has measure zero.",
      "For every \\(M>0\\), there exists a compact set \\(K\\subset E\\) with \\(m(K)>M\\).",
      "The set \\(E\\) itself is compact."
    ]
  },
  "measure-bartle-03.ch15.q03": {
    "source": [
      "르베그 가측집합들이 \\(K\\subset E\\subset G\\)를 만족한다. \\(K\\)는 콤팩트하고 \\(G\\)는 열려 있으며, \\(m(K)=12\\), \\(m(E)=15\\), \\(m(G)=20\\)이다. 내부 근사 오차 \\(m(E\\setminus K)\\)와 외부 근사 오차 \\(m(G\\setminus E)\\)의 합을 구하여라. 답은 정수로 입력하라.",
      "포함관계와 유한 가법성에 의해 내부 오차는 \\(15-12=3\\), 외부 오차는 \\(20-15=5\\)이다. 두 오차의 합은 \\(8\\)이다."
    ],
    "en": [
      "Let Lebesgue measurable sets satisfy \\(K\\subset E\\subset G\\), where \\(K\\) is compact and \\(G\\) is open. Suppose \\(m(K)=12\\), \\(m(E)=15\\), and \\(m(G)=20\\). Find the sum of the inner approximation error \\(m(E\\setminus K)\\) and the outer approximation error \\(m(G\\setminus E)\\). Enter an integer.",
      "By the inclusions and finite additivity, the inner error is \\(15-12=3\\), and the outer error is \\(20-15=5\\). Their sum is \\(8\\)."
    ]
  },
  "measure-bartle-03.ch15.q04": {
    "source": [
      "유한한 르베그 측도를 갖는 가측집합 \\(E\\)를 유한 개의 유계 열린구간의 합집합으로 근사하려 한다. 임의의 \\(\\varepsilon>0\\)에 대하여 반드시 가능한 것은?",
      "외부 정칙성으로 \\(m(G\\setminus E)<\\varepsilon/2\\)인 열린 덮개 \\(G\\)를 선택한다. 열린집합은 서로소인 가산 개의 열린구간으로 분해되며, \\(G\\)의 측도가 유한하므로 유한 개의 구간을 선택하여 나머지 측도를 \\(\\varepsilon/2\\)보다 작게 만들 수 있다. 그 합집합 \\(U\\)는 원하는 대칭차 오차를 만족한다.",
      "\\(E\\)와 정확히 일치하는 유한 합집합을 찾는 것",
      "\\(m(E\\triangle U)<\\varepsilon\\)인 유한 합집합 \\(U\\)를 찾는 것",
      "\\(E\\subset U\\)이고 \\(m(U\\setminus E)=0\\)인 유한 합집합을 찾는 것",
      "\\(U\\subset E\\)이고 \\(m(U)=m(E)\\)인 유한 합집합을 찾는 것"
    ],
    "en": [
      "Suppose a Lebesgue measurable set \\(E\\) has finite measure. We wish to approximate it by a finite union of bounded open intervals. Which is always possible for every \\(\\varepsilon>0\\)?",
      "By outer regularity, choose an open superset \\(G\\) with \\(m(G\\setminus E)<\\varepsilon/2\\). An open subset of the real line is a countable disjoint union of open intervals. Since \\(G\\) has finite measure, finitely many intervals can be selected so that the remaining measure is less than \\(\\varepsilon/2\\). Their union \\(U\\) satisfies the desired symmetric difference bound.",
      "Finding a finite union exactly equal to \\(E\\)",
      "Finding a finite union \\(U\\) with \\(m(E\\triangle U)<\\varepsilon\\)",
      "Finding a finite union with \\(E\\subset U\\) and \\(m(U\\setminus E)=0\\)",
      "Finding a finite union with \\(U\\subset E\\) and \\(m(U)=m(E)\\)"
    ]
  },
  "measure-bartle-03.ch15.q05": {
    "source": [
      "양의 르베그 측도를 갖는 모든 콤팩트집합은 내부에 비어 있지 않은 열린구간을 포함한다.",
      "양의 측도를 갖는 fat Cantor 집합은 콤팩트하지만 내부가 비어 있다. 따라서 양의 측도를 갖는다는 사실만으로 열린구간의 존재를 결론 내릴 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every compact set of positive Lebesgue measure contains a nonempty open interval.",
      "A fat Cantor set of positive measure is compact but has empty interior. Thus positive measure alone does not imply the existence of an open interval contained in the set.",
      "True",
      "False"
    ]
  },
  "measure-bartle-03.ch15.q06": {
    "source": [
      "임의의 집합 \\(E\\subset\\mathbb R\\)에 대하여 모든 \\(\\varepsilon>0\\)마다 닫힌집합 \\(F\\)와 열린집합 \\(G\\)가 존재하여 \\(F\\subset E\\subset G\\), \\(m(G\\setminus F)<\\varepsilon\\)를 만족한다고 하자. 르베그 측도의 완비성을 이용하면 반드시 성립하는 것은?",
      "각 양의 정수 \\(n\\)에 대해 오차가 \\(2^{-n}\\)보다 작은 근사쌍 \\(F_n,G_n\\)을 선택한다. \\(A=\\bigcup_nF_n\\), \\(B=\\bigcap_nG_n\\)은 Borel 집합이며 \\(A\\subset E\\subset B\\)이다. 또한 모든 \\(n\\)에 대해 \\(B\\setminus A\\subset G_n\\setminus F_n\\)이므로 \\(m(B\\setminus A)=0\\)이다. 완비성에 의해 \\(E\\setminus A\\)가 가측이므로 \\(E\\)도 가측이다. Borel 가측성이나 유한 측도는 보장되지 않는다.",
      "\\(E\\)는 열린집합이다.",
      "\\(E\\)는 닫힌집합이다.",
      "\\(E\\)는 유한한 측도를 갖는 Borel 집합이다.",
      "\\(E\\)는 르베그 가측집합이다."
    ],
    "en": [
      "Let \\(E\\subset\\mathbb R\\) be an arbitrary set. Suppose that for every \\(\\varepsilon>0\\), there exist a closed set \\(F\\) and an open set \\(G\\) satisfying \\(F\\subset E\\subset G\\) and \\(m(G\\setminus F)<\\varepsilon\\). Using completeness of Lebesgue measure, which conclusion is guaranteed?",
      "For each positive integer \\(n\\), choose an approximating pair \\(F_n,G_n\\) with error less than \\(2^{-n}\\). The sets \\(A=\\bigcup_nF_n\\) and \\(B=\\bigcap_nG_n\\) are Borel and satisfy \\(A\\subset E\\subset B\\). Since \\(B\\setminus A\\subset G_n\\setminus F_n\\) for every \\(n\\), we have \\(m(B\\setminus A)=0\\). Completeness implies that \\(E\\setminus A\\) is measurable, hence so is \\(E\\). Neither Borel measurability nor finite measure is guaranteed.",
      "\\(E\\) is open.",
      "\\(E\\) is closed.",
      "\\(E\\) is a Borel set of finite measure.",
      "\\(E\\) is Lebesgue measurable."
    ]
  },
  "measure-bartle-03.ch15.q07": {
    "source": [
      "르베그 가측집합 \\(E,H\\subset\\mathbb R\\)에 대하여 \\(m(E\\triangle H)=10\\)이다. 유한 개의 유계 열린구간의 합집합 \\(U,V\\)가 각각 \\(m(E\\triangle U)\\le2\\), \\(m(H\\triangle V)\\le3\\)을 만족한다. 이 조건들만으로 보장되는 \\(m(U\\triangle V)\\)의 최적 하한을 구하여라. 답은 정수로 입력하라.",
      "대칭차의 삼각부등식에 의해 \\(10\\le2+m(U\\triangle V)+3\\)이므로 하한은 5이다. 최적성을 보이기 위해 \\(E=(0,10)\\), \\(H=\\varnothing\\), \\(U=(0,8)\\), \\(V=(0,3)\\)으로 두면 두 근사 오차는 각각 2와 3이고 \\(m(U\\triangle V)=5\\)이다. 따라서 더 큰 하한은 보장되지 않는다."
    ],
    "en": [
      "Let \\(E,H\\subset\\mathbb R\\) be Lebesgue measurable with \\(m(E\\triangle H)=10\\). Suppose finite unions of bounded open intervals \\(U,V\\) satisfy \\(m(E\\triangle U)\\le2\\) and \\(m(H\\triangle V)\\le3\\), respectively. Find the sharp lower bound for \\(m(U\\triangle V)\\) guaranteed by these conditions alone. Enter an integer.",
      "The triangle inequality for symmetric differences gives \\(10\\le2+m(U\\triangle V)+3\\), so the lower bound is 5. To establish sharpness, take \\(E=(0,10)\\), \\(H=\\varnothing\\), \\(U=(0,8)\\), and \\(V=(0,3)\\). The two approximation errors are 2 and 3, respectively, and \\(m(U\\triangle V)=5\\). Thus no larger lower bound is guaranteed."
    ]
  },
  "measure-bartle-03.ch15.q08": {
    "source": [
      "유한한 르베그 측도를 갖는 가측집합 \\(E\\subset\\mathbb R\\)에 대해 콤팩트집합 \\(K_n\\subset E\\)가 \\(m(E\\setminus K_n)<2^{-n}\\)을 만족한다. 증가하는 콤팩트 근사열과 영집합인 잔여 부분을 동시에 얻는 올바른 방법은?",
      "유한 개의 콤팩트집합의 합집합은 콤팩트하며 \\(L_n\\subseteq L_{n+1}\\subset E\\)이다. 또한 \\(K_n\\subset L_n\\)이므로 \\(m(E\\setminus L_n)<2^{-n}\\)이다. 따라서 전체 합집합 밖의 잔여 부분은 측도 0이다. 유한 교집합은 일반적으로 감소하며, 가산 합집합은 콤팩트일 필요가 없고, 개별 근사 오차는 포함관계를 보장하지 않는다.",
      "\\(L_n=\\bigcup_{j=1}^{n}K_j\\)로 두면 \\(L_n\\)은 증가하고 \\(m(E\\setminus\\bigcup_nL_n)=0\\)이다.",
      "\\(L_n=\\bigcap_{j=1}^{n}K_j\\)로 두면 \\(L_n\\)은 증가하고 잔여 부분의 측도가 0이다.",
      "\\(L_n=\\bigcup_{j=n}^{\\infty}K_j\\)로 두면 모든 \\(L_n\\)이 반드시 콤팩트하다.",
      "\\(L_n=K_n\\)으로 두면 주어진 오차 조건만으로 \\(L_n\\subset L_{n+1}\\)이 보장된다."
    ],
    "en": [
      "Let \\(E\\subset\\mathbb R\\) be Lebesgue measurable with finite measure, and suppose compact sets \\(K_n\\subset E\\) satisfy \\(m(E\\setminus K_n)<2^{-n}\\). Which construction produces both an increasing sequence of compact approximations and a null remainder?",
      "A finite union of compact sets is compact, and \\(L_n\\subseteq L_{n+1}\\subset E\\). Since \\(K_n\\subset L_n\\), we also have \\(m(E\\setminus L_n)<2^{-n}\\). Hence the remainder outside the entire union has measure zero. Finite intersections generally form a decreasing sequence, countable unions need not be compact, and individual approximation errors do not guarantee nesting.",
      "Set \\(L_n=\\bigcup_{j=1}^{n}K_j\\). Then \\(L_n\\) is increasing and \\(m(E\\setminus\\bigcup_nL_n)=0\\).",
      "Set \\(L_n=\\bigcap_{j=1}^{n}K_j\\). Then \\(L_n\\) is increasing and the remainder has measure zero.",
      "Set \\(L_n=\\bigcup_{j=n}^{\\infty}K_j\\). Every \\(L_n\\) is necessarily compact.",
      "Set \\(L_n=K_n\\). The given error bounds alone guarantee \\(L_n\\subset L_{n+1}\\)."
    ]
  },
  "measure-bartle-03.ch15.q09": {
    "source": [
      "르베그 가측집합 \\(E\\)와 유한 개의 유계 열린구간의 합집합 \\(U\\)에 대하여 \\(m(E)=19\\), \\(m(U)=15\\), \\(m(E\\triangle U)=10\\)이다. 근사 과정에서 누락된 부분의 측도 \\(m(E\\setminus U)\\)를 구하여라. 답은 정수로 입력하라.",
      "\\(a=m(E\\setminus U)\\), \\(b=m(U\\setminus E)\\)로 두면 대칭차의 정의로 \\(a+b=10\\)이다. 공통부분의 측도를 소거하면 \\(a-b=19-15=4\\)이다. 두 식을 더하면 \\(2a=14\\)이므로 \\(a=7\\)이다."
    ],
    "en": [
      "Let \\(E\\) be Lebesgue measurable and \\(U\\) a finite union of bounded open intervals. Suppose \\(m(E)=19\\), \\(m(U)=15\\), and \\(m(E\\triangle U)=10\\). Find the measure \\(m(E\\setminus U)\\) of the portion omitted by the approximation. Enter an integer.",
      "Set \\(a=m(E\\setminus U)\\) and \\(b=m(U\\setminus E)\\). By the definition of symmetric difference, \\(a+b=10\\). Eliminating the measure of the common part gives \\(a-b=19-15=4\\). Adding the equations yields \\(2a=14\\), so \\(a=7\\)."
    ]
  },
  "measure-bartle-03.ch17.q01": {
    "source": [
      "실수에서 \\(x\\sim y\\)를 \\(x-y\\in\\mathbb Q\\)로 정의한다. 선택공리를 가정하고, \\([0,1)\\)에서 만나는 각 동치류의 대표를 정확히 하나씩 선택하여 Vitali 집합 \\(V\\)를 만든다. 서로 다른 \\(q,r\\in\\mathbb Q\\)에 대하여 반드시 성립하는 것은?",
      "공통 원소가 존재한다면 \\(v+q=w+r\\)인 \\(v,w\\in V\\)가 존재한다. 그러면 \\(v-w=r-q\\in\\mathbb Q\\)이므로 두 대표는 같은 동치류에 속한다. 대표의 유일성으로 \\(v=w\\)이고, 따라서 \\(q=r\\)가 되어 모순이다.",
      "\\(V+q=V+r\\)",
      "\\((V+q)\\cap(V+r)\\)는 무한집합이다.",
      "\\((V+q)\\cap(V+r)=\\varnothing\\)",
      "\\(V+q\\subset V+r\\)"
    ],
    "en": [
      "Define \\(x\\sim y\\) on the real line by \\(x-y\\in\\mathbb Q\\). Assuming the axiom of choice, construct a Vitali set \\(V\\) by choosing exactly one representative in \\([0,1)\\) from each equivalence class meeting that interval. Which statement must hold for distinct \\(q,r\\in\\mathbb Q\\)?",
      "If a common element existed, there would be \\(v,w\\in V\\) with \\(v+q=w+r\\). Then \\(v-w=r-q\\in\\mathbb Q\\), so the two representatives belong to the same equivalence class. Uniqueness of representatives gives \\(v=w\\), hence \\(q=r\\), a contradiction.",
      "\\(V+q=V+r\\)",
      "\\((V+q)\\cap(V+r)\\) is infinite.",
      "\\((V+q)\\cap(V+r)=\\varnothing\\)",
      "\\(V+q\\subset V+r\\)"
    ]
  },
  "measure-bartle-03.ch17.q02": {
    "source": [
      "르베그 측도 공간 \\(\\mathbb R\\)에서 집합 \\(A\\)가 르베그 가측이지만 Borel 집합은 아니라고 하자. \\(A+3\\)의 분류로 올바른 것은?",
      "평행이동은 르베그 가측성을 보존한다. 또한 평행이동과 그 역함수는 연속이므로 Borel 집합을 Borel 집합으로 보낸다. 만약 \\(A+3\\)이 Borel 집합이라면 역평행이동으로 \\(A\\)도 Borel 집합이 되어 모순이다.",
      "르베그 가측이며 Borel 집합이 아니다.",
      "Borel 집합이지만 르베그 가측이 아니다.",
      "르베그 가측도 아니고 Borel 집합도 아니다.",
      "반드시 열린집합이다."
    ],
    "en": [
      "In the Lebesgue measure space on \\(\\mathbb R\\), suppose \\(A\\) is Lebesgue measurable but not Borel. Which classification of \\(A+3\\) is correct?",
      "Translation preserves Lebesgue measurability. Moreover, translation and its inverse are continuous, so they map Borel sets to Borel sets. If \\(A+3\\) were Borel, translating it back would imply that \\(A\\) is Borel, a contradiction.",
      "Lebesgue measurable but not Borel",
      "Borel but not Lebesgue measurable",
      "Neither Lebesgue measurable nor Borel",
      "Necessarily open"
    ]
  },
  "measure-bartle-03.ch17.q03": {
    "source": [
      "선택공리를 가정한다. 원군 \\(\\mathbb T=\\mathbb R/\\mathbb Z\\)에 전체 측도가 1인 정규화된 르베그 측도를 부여한다. 부분군 \\(H=\\{0,1/8,\\ldots,7/8\\}\\)의 각 잉여류에서 대표를 정확히 하나씩 선택한 가측집합 \\(S\\)가 주어져 있다. \\(8m(S)\\)를 구하여라. 답은 정수로 입력하라.",
      "여덟 개의 평행이동 \\(S+h\\), \\(h\\in H\\)는 서로소이고 원군 전체를 분할한다. 평행이동 불변성과 유한 가법성에 의해 \\(1=8m(S)\\)이다. 유한 부분군에 대해서는 이러한 가측 대표집합이 실제로 존재하며, 예를 들어 \\([0,1/8)\\)을 사용할 수 있다."
    ],
    "en": [
      "Assume the axiom of choice. Equip the circle group \\(\\mathbb T=\\mathbb R/\\mathbb Z\\) with normalized Lebesgue measure of total mass 1. Let \\(S\\) be a measurable set containing exactly one representative from each coset of the subgroup \\(H=\\{0,1/8,\\ldots,7/8\\}\\). Find \\(8m(S)\\). Enter an integer.",
      "The eight translates \\(S+h\\), with \\(h\\in H\\), are pairwise disjoint and partition the circle group. Translation invariance and finite additivity give \\(1=8m(S)\\). For this finite subgroup, a measurable representative set does exist; for example, one may take \\([0,1/8)\\)."
    ]
  },
  "measure-bartle-03.ch17.q04": {
    "source": [
      "ZFC를 가정한다. 표준 Cantor 집합 \\(C\\subset[0,1]\\)은 르베그 측도가 0이고 기수가 \\(\\mathfrak c=|\\mathbb R|\\)이다. 실수 직선의 Borel 집합 전체의 기수가 \\(\\mathfrak c\\)라는 사실과 Cantor 정리를 이용하여 얻는 결론은?",
      "Cantor 정리에 의해 \\(|\\mathcal P(C)|=2^{\\mathfrak c}>\\mathfrak c\\)이다. 따라서 모든 부분집합이 Borel 집합일 수는 없다. 한편 르베그 측도의 완비성에 의해 영집합 \\(C\\)의 모든 부분집합은 르베그 가측이다. 따라서 가측이지만 Borel 집합이 아닌 부분집합이 존재한다.",
      "\\(C\\)의 모든 부분집합은 Borel 집합이다.",
      "\\(C\\)에는 르베그 비가측 부분집합이 존재한다.",
      "\\(C\\)의 부분집합은 가산 개뿐이다.",
      "\\(C\\)에는 르베그 가측이지만 Borel 집합이 아닌 부분집합이 존재한다."
    ],
    "en": [
      "Assume ZFC. The standard Cantor set \\(C\\subset[0,1]\\) has Lebesgue measure zero and cardinality \\(\\mathfrak c=|\\mathbb R|\\). Using Cantor's theorem and the fact that the family of Borel subsets of the real line has cardinality \\(\\mathfrak c\\), which conclusion follows?",
      "Cantor's theorem gives \\(|\\mathcal P(C)|=2^{\\mathfrak c}>\\mathfrak c\\). Thus not every subset can be Borel. On the other hand, completeness of Lebesgue measure ensures that every subset of the null set \\(C\\) is Lebesgue measurable. Consequently, a Lebesgue measurable non-Borel subset exists.",
      "Every subset of \\(C\\) is Borel.",
      "\\(C\\) has a non-Lebesgue-measurable subset.",
      "\\(C\\) has only countably many subsets.",
      "\\(C\\) has a Lebesgue measurable subset that is not Borel."
    ]
  },
  "measure-bartle-03.ch17.q05": {
    "source": [
      "ZFC를 가정한다. 실수 직선에서 두 르베그 비가측집합의 합집합은 반드시 르베그 비가측이다.",
      "Vitali 집합 \\(V\\subset[0,1]\\)을 선택한다. \\([0,1]\\setminus V\\)도 비가측이다. 만약 가측이라면 가측집합의 차로 표현되는 \\(V\\)도 가측이기 때문이다. 그러나 두 비가측집합의 합집합은 가측집합 \\([0,1]\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Assume ZFC. The union of two non-Lebesgue-measurable subsets of the real line is necessarily non-Lebesgue-measurable.",
      "Choose a Vitali set \\(V\\subset[0,1]\\). Its relative complement \\([0,1]\\setminus V\\) is also nonmeasurable, since otherwise \\(V\\) would be the difference of two measurable sets. However, the union of these two nonmeasurable sets is the measurable interval \\([0,1]\\).",
      "True",
      "False"
    ]
  },
  "measure-bartle-03.ch17.q06": {
    "source": [
      "선택공리를 가정한다. 원군 \\(\\mathbb T=\\mathbb R/\\mathbb Z\\)에 정규화된 르베그 측도를 부여하고, 가산 무한 부분군 \\(H=\\mathbb Q/\\mathbb Z\\)의 각 잉여류에서 대표를 정확히 하나씩 선택한 집합을 \\(V\\)라 하자. \\(V\\)가 가측이라고 가정할 때 발생하는 모순을 정확하게 설명한 것은?",
      "서로 다른 \\(h\\in H\\)에 대한 \\(V+h\\)는 서로소이며 전체 원군을 분할한다. 가측성을 가정하면 평행이동 불변성에 의해 모두 같은 측도 \\(a\\)를 갖는다. 임의의 양의 정수 \\(N\\)에 대해 \\(Na\\le1\\)이므로 \\(a=0\\)이다. 그러나 가산 가법성을 적용하면 \\(m(\\mathbb T)=\\sum_{h\\in H}0=0\\)이 되어 정규화 조건과 모순된다.",
      "유한 가법성만으로 \\(m(V)=1\\)이 도출된다.",
      "서로소인 유한 개의 평행이동을 고려하면 \\(m(V)=0\\)이어야 하지만, 가산 가법성과 전체 분할을 고려하면 전체 측도가 0이 되어 모순이다.",
      "모든 평행이동이 서로 같으므로 전체 측도가 무한대이다.",
      "가산 가법성에 의해 \\(H\\)가 유한군이어야 한다."
    ],
    "en": [
      "Assume the axiom of choice. Equip the circle group \\(\\mathbb T=\\mathbb R/\\mathbb Z\\) with normalized Lebesgue measure. Let \\(V\\) contain exactly one representative from each coset of the countably infinite subgroup \\(H=\\mathbb Q/\\mathbb Z\\). Which statement correctly describes the contradiction obtained by assuming that \\(V\\) is measurable?",
      "The translates \\(V+h\\) for distinct \\(h\\in H\\) are pairwise disjoint and partition the circle group. Under the measurability assumption, translation invariance gives them a common measure \\(a\\). For every positive integer \\(N\\), we have \\(Na\\le1\\), hence \\(a=0\\). Countable additivity then gives \\(m(\\mathbb T)=\\sum_{h\\in H}0=0\\), contradicting normalization.",
      "Finite additivity alone implies \\(m(V)=1\\).",
      "Considering finitely many disjoint translates forces \\(m(V)=0\\), but countable additivity applied to the entire partition then gives total measure zero, a contradiction.",
      "All translates coincide, so the total measure is infinite.",
      "Countable additivity implies that \\(H\\) must be finite."
    ]
  },
  "measure-bartle-03.ch17.q07": {
    "source": [
      "선택공리를 가정한다. \\(V\\subset[0,1)\\)는 유리수 차이에 관한 Vitali 대표집합이다. \\(V\\)의 르베그 가측 부분집합들의 측도의 상한을 정수로 입력하라.",
      "가측 부분집합 \\(A\\subset V\\)를 임의로 선택한다. 서로 다른 유리수 \\(q\\in[0,1]\\)에 대한 \\(A+q\\)는 서로소이고 모두 \\([0,2]\\)에 포함된다. 따라서 임의의 양의 정수 \\(N\\)에 대해 유한 가법성과 평행이동 불변성으로 \\(Nm(A)\\le2\\)이다. 그러므로 \\(m(A)=0\\)이다. 모든 가측 부분집합의 측도가 0이므로 내측도 역시 0이다."
    ],
    "en": [
      "Assume the axiom of choice. Let \\(V\\subset[0,1)\\) be a Vitali representative set for equivalence modulo rational differences. Define its Lebesgue inner measure by \\(m_*(V)=\\sup\\{m(A):A\\subset V,\\ A\\text{ is Lebesgue measurable}\\}\\). Find \\(m_*(V)\\).",
      "Choose an arbitrary measurable subset \\(A\\subset V\\). The translates \\(A+q\\) for distinct rational numbers \\(q\\in[0,1]\\) are pairwise disjoint and contained in \\([0,2]\\). Finite additivity and translation invariance therefore give \\(Nm(A)\\le2\\) for every positive integer \\(N\\). Hence \\(m(A)=0\\). Every measurable subset has measure zero, so the inner measure is zero."
    ]
  },
  "measure-bartle-03.ch17.q08": {
    "source": [
      "ZFC를 가정한다. \\(C\\)는 표준 Cantor 집합이고, \\(A\\subset C\\)는 Borel 집합이 아닌 부분집합이다. \\(B\\subset\\mathbb R\\)는 임의의 Borel 집합이다. 대칭차 \\(A\\triangle B\\)에 대하여 반드시 성립하는 것은?",
      "완비성에 의해 영집합 \\(C\\)의 부분집합 \\(A\\)는 르베그 가측이다. 따라서 두 가측집합의 대칭차 \\(A\\triangle B\\)도 가측이다. 만약 이것이 Borel 집합이라면 \\(A=(A\\triangle B)\\triangle B\\)도 Borel 집합이 되어 모순이다. 또한 \\(A\\)의 측도가 0이므로 \\(m(A\\triangle B)=m(B)\\)이며, 이 값은 반드시 0일 필요가 없다.",
      "르베그 비가측이다.",
      "반드시 측도가 0이다.",
      "Borel 집합이다.",
      "르베그 가측이지만 Borel 집합은 아니다."
    ],
    "en": [
      "Assume ZFC. Let \\(C\\) be the standard Cantor set, let \\(A\\subset C\\) be a non-Borel subset, and let \\(B\\subset\\mathbb R\\) be an arbitrary Borel set. Which statement must hold for the symmetric difference \\(A\\triangle B\\)?",
      "By completeness, the subset \\(A\\) of the null set \\(C\\) is Lebesgue measurable. Hence the symmetric difference \\(A\\triangle B\\) is measurable. If it were Borel, then \\(A=(A\\triangle B)\\triangle B\\) would also be Borel, a contradiction. Moreover, since \\(A\\) has measure zero, \\(m(A\\triangle B)=m(B)\\), which need not be zero.",
      "It is not Lebesgue measurable.",
      "It necessarily has measure zero.",
      "It is Borel.",
      "It is Lebesgue measurable but not Borel."
    ]
  },
  "measure-bartle-03.ch17.q09": {
    "source": [
      "선택공리를 가정하고 \\(V\\subset[0,1]\\)를 르베그 비가측 Vitali 대표집합이라 하자. 네 집합 \\(A=V\\), \\(B=[0,1]\\setminus V\\), \\(C=2+V\\), \\(D=[2,3]\\setminus(2+V)\\)을 각각 포함하거나 제외하여 합집합을 만든다. 공집합을 포함해 르베그 가측인 합집합은 몇 가지인지 정수로 입력하라.",
      "각 구간의 두 조각은 모두 비가측이다. 가측 합집합을 각 닫힌 구간과 교차시키면 가측이어야 하므로, 구간마다 두 조각을 모두 포함하거나 둘 다 제외해야 한다. 이 조건은 충분하기도 하며, 두 구간의 선택은 독립이므로 \\(2^2=4\\)가지이다."
    ],
    "en": [
      "Assume the axiom of choice and let \\(V\\subset[0,1]\\) be a non-Lebesgue-measurable Vitali representative set. Form unions by independently including or excluding the four sets \\(A=V\\), \\(B=[0,1]\\setminus V\\), \\(C=2+V\\), and \\(D=[2,3]\\setminus(2+V)\\). Enter the number of Lebesgue-measurable unions, including the empty set.",
      "Both pieces of each interval are nonmeasurable. Intersecting a measurable union with either closed interval must give a measurable set, so in each interval both pieces must be included or neither. This condition is also sufficient. The two intervals can be chosen independently, giving \\(2^2=4\\) unions."
    ]
  }
});
