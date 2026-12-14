// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me10.cohn.ch07.q01": {
    "source": [
      "이산공간 \\(\\mathbb N\\)에서 짝수에 질량 1, 홀수에 질량 0을 주는 측도의 지지는?",
      "각 한원소 집합이 열린집합이므로 양의 질량을 가진 점만 지지에 속한다.",
      "전체 공간",
      "짝수 집합",
      "홀수 집합",
      "공집합"
    ],
    "en": [
      "On discrete \\(\\mathbb N\\), a measure assigns mass 1 to even integers and 0 to odd integers. What is its support?",
      "Each singleton is open, so precisely the points with positive mass belong to the support.",
      "The whole space",
      "The even integers",
      "The odd integers",
      "The empty set"
    ]
  },
  "me10.cohn.ch07.q02": {
    "source": [
      "\\(\\mathbb R\\)에서 밀도 \\(1/x\\)를 \\(x>0\\)에, 0을 나머지에 주는 Borel 측도는 어디에서 국소유한성이 실패하는가?",
      "0의 모든 근방에서 \\(\\int_0^\\epsilon dx/x=\\infty\\)이고 다른 점에는 유한 측도 근방이 있다.",
      "모든 양수",
      "모든 음수",
      "0에서만",
      "어디에서도 실패하지 않는다"
    ],
    "en": [
      "For the Borel measure on \\(\\mathbb R\\) with density \\(1/x\\) for \\(x>0\\) and zero elsewhere, where does local finiteness fail?",
      "Every neighborhood of zero has \\(\\int_0^\\epsilon dx/x=\\infty\\), whereas every other point has a neighborhood of finite measure.",
      "Every positive point",
      "Every negative point",
      "Only at zero",
      "Nowhere"
    ]
  },
  "me10.cohn.ch07.q03": {
    "source": [
      "\\(\\mathbb R\\)에서 \\(d\\mu=x^2\\,dx\\)라 하자. \\(K=[-1,1]\\)을 포함하는 열린집합 \\(U\\)에 대해 얻을 수 있는 \\(\\mu(U)\\)의 하한(최대 하계)에 3을 곱한 값을 정수로 입력하라.",
      "열린집합 \\(U\\supset K\\)는 항상 \\(\\mu(U)\\ge\\mu(K)=2/3\\)이다. 열린구간 \\((-1-\\varepsilon,1+\\varepsilon)\\)의 측도는 \\(\\varepsilon\\downarrow0\\)일 때 \\(2/3\\)에 수렴하므로 하한은 \\(2/3\\)이다."
    ],
    "en": [
      "Let \\(d\\mu=x^2\\,dx\\) on \\(\\mathbb R\\), and let \\(K=[-1,1]\\). Enter three times the infimum of \\(\\mu(U)\\) over all open sets \\(U\\) containing \\(K\\) as an integer.",
      "Every open set \\(U\\supset K\\) satisfies \\(\\mu(U)\\ge\\mu(K)=2/3\\). The measures of \\((-1-\\varepsilon,1+\\varepsilon)\\) tend to \\(2/3\\) as \\(\\varepsilon\\downarrow0\\), so the infimum is \\(2/3\\)."
    ]
  },
  "me10.cohn.ch07.q04": {
    "source": [
      "\\(\\mathbb R\\)의 Lebesgue 측도에서 \\(E=(0,1)\\)의 내정칙성을 직접 보여 주는 콤팩트 집합열 \\((K_n)_{n\\ge2}\\)은?",
      "\\([1/n,1-1/n]\\)은 내부에 있고 길이가 1로 수렴한다.",
      "\\(K_n=[0,1]\\)",
      "\\(K_n=(1/n,1-1/n)\\)",
      "\\(K_n=[0,1-1/n]\\)",
      "\\(K_n=[1/n,1-1/n]\\)"
    ],
    "en": [
      "Which sequence \\((K_n)_{n\\ge2}\\) of compact sets directly demonstrates inner regularity of \\(E=(0,1)\\) for Lebesgue measure on \\(\\mathbb R\\)?",
      "The intervals \\([1/n,1-1/n]\\) lie inside E and their lengths tend to 1.",
      "\\(K_n=[0,1]\\)",
      "\\(K_n=(1/n,1-1/n)\\)",
      "\\(K_n=[0,1-1/n]\\)",
      "\\(K_n=[1/n,1-1/n]\\)"
    ]
  },
  "me10.cohn.ch07.q05": {
    "source": [
      "국소콤팩트 Hausdorff 공간에서 모든 콤팩트 집합에 유한한 Borel 측도는 국소유한하다.",
      "각 점은 콤팩트 근방을 가지므로 그 내부가 유한 측도 근방이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A Borel measure finite on every compact subset of a locally compact Hausdorff space is locally finite.",
      "Every point has a compact neighborhood, whose interior is a neighborhood of finite measure.",
      "True",
      "False"
    ]
  },
  "me10.cohn.ch07.q06": {
    "source": [
      "\\(\\mathbb R\\)에서 유한 양의 정칙 Borel 측도 \\(\\mu\\)가 모든 \\(f\\in C_c(\\mathbb R)\\) 중 \\(f\\ge0\\), \\(\\operatorname{supp}f\\subset(2,4)\\)인 함수에 대해 적분값 0을 준다. 반드시 성립하는 것은?",
      "각 콤팩트 \\(K\\subset(2,4)\\) 위에서 1인 비음수 범프 함수를 택하면 \\(\\mu(K)=0\\)이다. 내정칙성으로 열린구간의 측도가 0이다.",
      "\\(\\mu((2,4))=0\\)",
      "\\(\\mu([2,4])=0\\)",
      "\\(\\mu(\\mathbb R)=0\\)",
      "\\(2\\notin\\operatorname{supp}\\mu\\)"
    ],
    "en": [
      "A finite positive regular Borel measure \\(\\mu\\) on \\(\\mathbb R\\) integrates every nonnegative \\(f\\in C_c(\\mathbb R)\\) with \\(\\operatorname{supp}f\\subset(2,4)\\) to zero. What must hold?",
      "A nonnegative bump equal to 1 on each compact \\(K\\subset(2,4)\\) gives \\(\\mu(K)=0\\). Inner regularity gives zero measure for the interval.",
      "\\(\\mu((2,4))=0\\)",
      "\\(\\mu([2,4])=0\\)",
      "\\(\\mu(\\mathbb R)=0\\)",
      "\\(2\\notin\\operatorname{supp}\\mu\\)"
    ]
  },
  "me10.cohn.ch07.q07": {
    "source": [
      "실수선에서 \\(\\mu=\\sum_{n=1}^\\infty 2^{-n}\\delta_{1/n}\\)이다. 지지집합에 속하지만 한원소 집합의 측도가 0인 점의 개수를 구하라. 정수로 입력하라.",
      "지지는 원자들의 폐포 \\(\\{1/n:n\\ge1\\}\\cup\\{0\\}\\)이다. 0만 원자가 아니다."
    ],
    "en": [
      "Let \\(\\mu=\\sum_{n=1}^\\infty 2^{-n}\\delta_{1/n}\\) on the real line. How many points in its support have singleton measure zero? Enter an integer.",
      "The support is the closure of the atoms, \\(\\{1/n:n\\ge1\\}\\cup\\{0\\}\\). Only zero is not an atom."
    ]
  },
  "me10.cohn.ch07.q08": {
    "source": [
      "비가산 이산공간 \\(X\\)에서 가산 집합의 측도는 0, 비가산 집합의 측도는 무한대로 정의한다. 옳은 판정은?",
      "서로소인 가산 개의 가산 집합의 합집합은 가산이고, 비가산 항이 있으면 양쪽 측도값이 모두 무한대이므로 이 함수는 측도다. 모든 집합이 열려 외정칙이고, 각 한원소 근방은 측도가 0이라 국소유한하다. 이산공간의 콤팩트 집합은 유한하므로 \\(X\\)에서 내정칙성이 실패한다.",
      "측도가 아니다",
      "국소유한하고 외정칙이지만 내정칙이 아니다",
      "내정칙이지만 외정칙이 아니다",
      "국소유한하지 않다"
    ],
    "en": [
      "On an uncountable discrete space \\(X\\), assign measure zero to countable sets and infinity to uncountable sets. Which statement is correct?",
      "A countable union of countable sets is countable, and if any term of a disjoint union is uncountable then both sides of countable additivity are infinite. Every set is open, giving outer regularity, and every point has a zero-measure singleton neighborhood, giving local finiteness. Compact sets are finite, so inner regularity fails on \\(X\\).",
      "It is not a measure",
      "Locally finite and outer regular, but not inner regular",
      "Inner regular but not outer regular",
      "Not locally finite"
    ]
  },
  "me10.cohn.ch07.q09": {
    "source": [
      "유한 양의 정칙 Borel 측도 \\(\\mu\\)가 \\([0,3]\\)에 지지되고, 모든 \\(f\\in C_c(\\mathbb R)\\)에 대해 \\(\\int f\\,d\\mu=\\int_0^3 (f(t)+f(-t+3))t\\,dt\\)이다. \\(\\mu([1,2])\\)를 구하라. 정수로 입력하라.",
      "두 번째 항에 \\(s=3-t\\)를 대입하면 총 밀도는 3이다. 표현의 유일성으로 구간 측도는 3이다."
    ],
    "en": [
      "A finite positive regular Borel measure \\(\\mu\\) is supported in \\([0,3]\\), and for every \\(f\\in C_c(\\mathbb R)\\), \\(\\int f\\,d\\mu=\\int_0^3 (f(t)+f(-t+3))t\\,dt\\). Find \\(\\mu([1,2])\\). Enter an integer.",
      "Substituting \\(s=3-t\\) in the second term gives total density 3. Uniqueness of the representing measure gives interval mass 3."
    ]
  },
  "me10.cohn.ch09.q01": {
    "source": [
      "덧셈군 \\(\\mathbb Z\\)의 Haar 측도 \\(\\mu\\)가 \\(\\mu(\\{0\\})=2\\)를 만족한다. 어떤 측도인가?",
      "평행이동 불변성으로 모든 점의 질량이 2이다.",
      "확률측도",
      "Dirac 측도",
      "계수측도의 2배",
      "짝수에만 질량을 주는 측도"
    ],
    "en": [
      "A Haar measure \\(\\mu\\) on the additive group \\(\\mathbb Z\\) satisfies \\(\\mu(\\{0\\})=2\\). Which measure is it?",
      "Translation invariance gives mass 2 to every point.",
      "A probability measure",
      "A Dirac measure",
      "Twice counting measure",
      "A measure supported only on even integers"
    ]
  },
  "me10.cohn.ch09.q02": {
    "source": [
      "곱셈군 \\((0,\\infty)\\)에서 Haar 측도의 밀도로 가능한 것은?",
      "\\(x=ay\\)를 대입하면 \\(dx/x=dy/y\\)이다.",
      "\\(1/x\\)",
      "\\(1\\)",
      "\\(x\\)",
      "\\(1/x^2\\)"
    ],
    "en": [
      "Which density defines a Haar measure on the multiplicative group \\((0,\\infty)\\)?",
      "Under \\(x=ay\\), we have \\(dx/x=dy/y\\).",
      "\\(1/x\\)",
      "\\(1\\)",
      "\\(x\\)",
      "\\(1/x^2\\)"
    ]
  },
  "me10.cohn.ch09.q03": {
    "source": [
      "원군 \\(\\mathbb T\\)의 Haar 측도를 전체 질량 12로 정규화한다. 중심각 \\(\\pi/2\\)인 호의 측도는? 정수로 입력하라.",
      "회전 불변성으로 네 개의 같은 길이 호가 전체를 분할한다. 끝점은 질량 0이므로 3이다."
    ],
    "en": [
      "Normalize Haar measure on the circle group \\(\\mathbb T\\) to total mass 12. What is the measure of an arc of central angle \\(\\pi/2\\)? Enter an integer.",
      "Rotation invariance partitions the circle into four equal arcs. Endpoints have mass zero, giving 3."
    ]
  },
  "me10.cohn.ch09.q04": {
    "source": [
      "유한군 \\(S_3\\)에서 왼쪽 Haar 확률측도를 취한다. 오른쪽 평행이동에 대한 판정은?",
      "모든 원소의 질량이 같고 오른쪽 곱셈은 순열이므로 오른쪽 불변이다.",
      "항등원에서만 불변",
      "짝순열에 대해서만 불변",
      "비가환이므로 불변이 아니다",
      "모든 원소에 대해 불변"
    ],
    "en": [
      "Take normalized left Haar probability measure on the finite group \\(S_3\\). What holds under right translation?",
      "All elements have equal mass, and right multiplication is a permutation, so the measure is right invariant.",
      "Invariant only under the identity",
      "Invariant only under even permutations",
      "Not invariant because the group is nonabelian",
      "Invariant under every element"
    ]
  },
  "me10.cohn.ch09.q05": {
    "source": [
      "콤팩트 Hausdorff 위상군의 정규화된 왼쪽 Haar 확률측도가 어떤 한원소 집합에 양의 질량을 주면 그 군은 유한하다.",
      "왼쪽 이동 불변성 때문에 모든 한원소 집합의 질량은 같은 양수이다. 군이 무한하면 이 질량을 충분히 많은 서로 다른 점에 대해 더했을 때 전체 질량 1을 초과한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If normalized left Haar probability measure on a compact Hausdorff group assigns positive mass to some singleton, the group is finite.",
      "By left invariance every singleton has the same positive mass. If the group were infinite, a finite set of sufficiently many distinct points would have mass exceeding 1.",
      "True",
      "False"
    ]
  },
  "me10.cohn.ch09.q06": {
    "source": [
      "\\(G=\\{(a,b):a>0,b\\in\\mathbb R\\}\\), \\((a,b)(c,d)=(ac,b+ad)\\)에서 왼쪽 작용은 \\(L_g(h)=gh\\), 오른쪽 작용은 \\(R_g(h)=hg\\)이다. 왼쪽 Haar 측도를 \\(d\\mu=da\\,db/a^2\\)로 정규화하고 \\(\\mu(Eg)=\\Delta(g)^{-1}\\mu(E)\\)로 정의한다. \\(\\Delta(c,d)\\)는?",
      "오른쪽 이동 \\((a,b)\\mapsto(ac,b+ad)\\)의 야코비안 행렬식은 \\(c\\)이며, 밀도의 분모는 \\(a^2c^2\\)가 된다. 따라서 \\(\\mu(Eg)=\\mu(E)/c\\)이고, 주어진 규약에서는 \\(\\Delta(c,d)=c\\)이다.",
      "\\(1/c\\)",
      "\\(c\\)",
      "\\(c^2\\)",
      "\\(1\\)"
    ],
    "en": [
      "\\(G=\\{(a,b):a>0,b\\in\\mathbb R\\}\\), \\((a,b)(c,d)=(ac,b+ad)\\). Let \\(L_g(h)=gh\\) and \\(R_g(h)=hg\\). Normalize left Haar measure by \\(d\\mu=da\\,db/a^2\\), and define \\(\\mu(Eg)=\\Delta(g)^{-1}\\mu(E)\\). What is \\(\\Delta(c,d)\\)?",
      "Right translation \\((a,b)\\mapsto(ac,b+ad)\\) has Jacobian determinant \\(c\\) and changes the density denominator to \\(a^2c^2\\). Hence \\(\\mu(Eg)=\\mu(E)/c\\), so \\(\\Delta(c,d)=c\\) under the stated convention.",
      "\\(1/c\\)",
      "\\(c\\)",
      "\\(c^2\\)",
      "\\(1\\)"
    ]
  },
  "me10.cohn.ch09.q07": {
    "source": [
      "콤팩트 Hausdorff 군 \\(G\\)의 정규화된 Haar 확률측도를 \\(\\mu\\)라 하자. 열린 부분군 \\(H,K\\)의 지수가 각각 6과 4이고 \\(H\\cap K\\)의 \\(G\\)에서의 지수가 12이다. 곱집합 \\(HK=\\{hk:h\\in H,\\ k\\in K\\}\\)에 대해 \\(24\\mu(HK)\\)를 정수로 입력하라.",
      "\\([K:H\\cap K]=12/4=3\\)이다. \\(HK\\)는 서로소인 세 오른쪽 \\(H\\)-잉여류 \\(Hk\\)의 합집합이다. 콤팩트 군에서 정규화된 Haar 측도는 양쪽 이동에 불변이므로 각 잉여류의 측도는 \\(1/6\\)이다. 따라서 \\(24\\mu(HK)=12\\)이다."
    ],
    "en": [
      "Let \\(\\mu\\) be normalized Haar probability measure on a compact Hausdorff group \\(G\\). Open subgroups \\(H,K\\) have index 6 and 4 in \\(G\\), respectively, and \\(H\\cap K\\) has index 12 in \\(G\\). For the product set \\(HK=\\{hk:h\\in H,\\ k\\in K\\}\\), enter \\(24\\mu(HK)\\) as an integer.",
      "We have \\([K:H\\cap K]=12/4=3\\). The product set is the disjoint union of three right cosets \\(Hk\\). Normalized Haar measure on a compact group is invariant under both left and right translation, so each coset has measure \\(1/6\\). Hence \\(24\\mu(HK)=12\\)."
    ]
  },
  "me10.cohn.ch09.q08": {
    "source": [
      "국소콤팩트 Hausdorff 군 \\(G\\)의 닫힌 부분군 \\(H\\)가 왼쪽 Haar 측도 \\(\\mu\\)에 대해 \\(\\mu(H)>0\\)이다. 반드시 성립하는 것은?",
      "내정칙성으로 양의 측도를 갖는 콤팩트 부분집합 \\(K\\subset H\\)를 고른다. Steinhaus 정리에 의해 \\(KK^{-1}\\subset H\\)가 항등원의 근방을 포함하고, \\(H\\)는 부분군이므로 열린집합이다.",
      "\\(H\\)는 콤팩트이다",
      "\\(H\\)는 정규부분군이다",
      "\\(H\\)는 열린부분군이다",
      "\\(H\\)의 지수는 유한하다"
    ],
    "en": [
      "A closed subgroup \\(H\\) of a locally compact Hausdorff group \\(G\\) has positive left Haar measure \\(\\mu(H)>0\\). What must hold?",
      "By inner regularity choose a compact set \\(K\\subset H\\) of positive measure. The Steinhaus theorem gives a neighborhood of the identity in \\(KK^{-1}\\subset H\\), so the subgroup \\(H\\) is open.",
      "\\(H\\) is compact",
      "\\(H\\) is normal",
      "\\(H\\) is open",
      "\\(H\\) has finite index"
    ]
  },
  "me10.cohn.ch09.q09": {
    "source": [
      "\\(G=\\mathbb Z\\times\\mathbb T\\)에서 Haar 측도 \\(\\mu\\)를 \\(\\mu(\\{0\\}\\times\\mathbb T)=4\\)로 정규화한다. \\(\\phi(n,z)=(2n,z^3)\\)이고 \\(A\\subset\\mathbb T\\)가 중심각 \\(\\pi\\)인 호일 때, \\(E=\\{0,1,2,3,4\\}\\times A\\)에 대한 \\(\\mu(\\phi^{-1}(E))\\)를 정수로 입력하라.",
      "첫 좌표의 가능한 값은 \\(0,1,2\\)이다. 원군에서 \\(z^3\\)으로 \\(A\\)의 역상을 취하면 중심각 \\(\\pi/3\\)인 세 호가 생기므로 전체 원의 절반을 차지한다. 세 섬유에서 각각 질량 2를 얻으므로 합은 6이다."
    ],
    "en": [
      "On \\(G=\\mathbb Z\\times\\mathbb T\\), normalize Haar measure by \\(\\mu(\\{0\\}\\times\\mathbb T)=4\\). Let \\(\\phi(n,z)=(2n,z^3)\\), and let \\(A\\subset\\mathbb T\\) be an arc of central angle \\(\\pi\\). For \\(E=\\{0,1,2,3,4\\}\\times A\\), enter \\(\\mu(\\phi^{-1}(E))\\) as an integer.",
      "The first coordinate must be \\(0,1,\\) or \\(2\\). Under \\(z\\mapsto z^3\\), the preimage of \\(A\\) consists of three arcs of central angle \\(\\pi/3\\), together occupying half the circle. Each of the three fibers contributes mass 2, giving 6."
    ]
  }
});
