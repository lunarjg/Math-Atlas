// Authored translations of the entire core algebra bank.
'use strict';
MA.quizEnglish.register({
  "group.subgroup.test": {
    "source": [
      "군 G의 공집합이 아닌 부분집합 H가 부분군일 필요충분조건은?",
      "비공집합 조건과 ab⁻¹ 닫힘에서 항등원, 역원, 곱에 대한 닫힘이 따른다.",
      "모든 a,b∈H에 대해 ab⁻¹∈H",
      "모든 a,b∈H에 대해 ab∈G",
      "모든 a∈H에 대해 a⁻¹∈G"
    ],
    "en": [
      "What is necessary and sufficient for a nonempty subset \\(H\\) of a group \\(G\\) to be a subgroup?",
      "Nonemptiness and closure under \\(ab^{-1}\\) imply the presence of the identity and closure under inverses and products.",
      "\\(ab^{-1}\\in H\\) for all \\(a,b\\in H\\)",
      "\\(ab\\in G\\) for all \\(a,b\\in H\\)",
      "\\(a^{-1}\\in G\\) for all \\(a\\in H\\)"
    ]
  },
  "group.subgroup.intersection": {
    "source": [
      "군 G의 두 부분군 H,K에 대해 항상 부분군인 것은?",
      "두 부분군에 동시에 속하는 원소들은 부분군 판정법을 만족한다.",
      "H∩K",
      "H∪K",
      "H∖K"
    ],
    "en": [
      "For two subgroups \\(H,K\\) of \\(G\\), which is always a subgroup?",
      "Elements belonging to both subgroups satisfy the subgroup test.",
      "\\(H\\cap K\\)",
      "\\(H\\cup K\\)",
      "\\(H\\setminus K\\)"
    ]
  },
  "group.subgroup.union": {
    "source": [
      "군 G의 두 부분군 H,K에 대해 H∪K가 부분군일 필요충분조건은?",
      "서로 포함되지 않으면 h∈H∖K, k∈K∖H를 골라 hk가 어느 쪽에도 속하지 않음을 보인다.",
      "H⊆K 또는 K⊆H",
      "H∩K={e}",
      "HK=G"
    ],
    "en": [
      "When is the union \\(H\\cup K\\) of two subgroups of \\(G\\) a subgroup?",
      "If neither contains the other, choose \\(h\\in H\\setminus K\\) and \\(k\\in K\\setminus H\\); then \\(hk\\) belongs to neither.",
      "\\(H\\subseteq K\\) or \\(K\\subseteq H\\)",
      "\\(H\\cap K=\\{e\\}\\)",
      "\\(HK=G\\)"
    ]
  },
  "group.subgroup.infinite": {
    "source": [
      "덧셈군 ℤ의 모든 부분군은 어떤 꼴인가?",
      "양의 원소가 있으면 최소 양의 원소와 나눗셈 알고리즘을 사용한다. 없으면 {0}이다.",
      "nℤ (n≥0인 정수)",
      "유한 집합",
      "ℤ∖nℤ"
    ],
    "en": [
      "What form does every subgroup of the additive group \\(\\mathbb Z\\) take?",
      "If it contains a positive element, use the least positive element and the division algorithm. Otherwise it is \\(\\{0\\}\\).",
      "\\(n\\mathbb Z\\), where \\(n\\ge0\\) is an integer",
      "A finite set",
      "\\(\\mathbb Z\\setminus n\\mathbb Z\\)"
    ]
  },
  "group.subgroup.index": {
    "source": [
      "유한군 G에서 |G|=60, |H|=12이면 부분군 H의 지수는?",
      "잉여류들은 각각 |H|개의 원소를 가지며 G를 분할한다.",
      "5",
      "12",
      "48"
    ],
    "en": [
      "If \\(|G|=60\\) and \\(|H|=12\\) for a subgroup \\(H\\) of a finite group \\(G\\), what is its index?",
      "The cosets partition \\(G\\), and each has \\(|H|\\) elements.",
      "5",
      "12",
      "48"
    ]
  },
  "group.subgroup.converse": {
    "source": [
      "라그랑주 정리의 역이 일반적으로 실패하는 예로 옳은 것은?",
      "지수 2이면 정규이고 몫군은 C₂인데, A₄의 모든 3-cycle은 그 몫에서 자명해야 하며 3-cycle들이 A₄를 생성한다.",
      "A₄에는 위수 6의 부분군이 없다",
      "ℤ/12ℤ에는 위수 3의 부분군이 없다",
      "S₃에는 위수 2의 부분군이 없다"
    ],
    "en": [
      "Which example shows that the converse of Lagrange's theorem fails in general?",
      "A subgroup of index two would be normal with quotient \\(C_2\\). Every 3-cycle of \\(A_4\\) would map to the identity, and the 3-cycles generate \\(A_4\\).",
      "\\(A_4\\) has no subgroup of order \\(6\\).",
      "\\(\\mathbb Z/12\\mathbb Z\\) has no subgroup of order \\(3\\).",
      "\\(S_3\\) has no subgroup of order \\(2\\)."
    ]
  },
  "group.subgroup.product": {
    "source": [
      "유한 부분군 H,K≤G에 대해 집합 HK의 크기는?",
      "각 hk의 표현 수는 |H∩K|이다. HK가 부분군일 필요는 없다.",
      "|H||K|/|H∩K|",
      "|H|+|K|",
      "|H||K|"
    ],
    "en": [
      "For finite subgroups \\(H,K\\le G\\), what is the cardinality of \\(HK\\)?",
      "Each element of \\(HK\\) has \\(|H\\cap K|\\) representations as \\(hk\\). The set \\(HK\\) need not be a subgroup.",
      "\\(\\frac{|H||K|}{|H\\cap K|}\\)",
      "\\(|H|+|K|\\)",
      "\\(|H||K|\\)"
    ]
  },
  "group.subgroup.finiteclosed": {
    "source": [
      "유한군 G의 공집합이 아닌 부분집합 H가 곱에 대해 닫혀 있다면?",
      "각 원소의 양의 거듭제곱에 항등원과 역원이 나타난다.",
      "H는 부분군이다",
      "H는 반드시 정규이다",
      "H는 반드시 순환군이다"
    ],
    "en": [
      "What follows if a nonempty subset \\(H\\) of a finite group \\(G\\) is closed under multiplication?",
      "Positive powers of each element include the identity and its inverse.",
      "\\(H\\) is a subgroup.",
      "\\(H\\) must be normal.",
      "\\(H\\) must be cyclic."
    ]
  },
  "group.subgroup.indexone": {
    "source": [
      "군 G에서 지수가 1인 부분군은?",
      "부분군 H의 잉여류가 하나이면 H=G이다.",
      "G 자신",
      "{e} 항상",
      "G의 중심 항상"
    ],
    "en": [
      "Which subgroup of \\(G\\) has index one?",
      "If \\(H\\) has only one coset, then \\(H=G\\).",
      "\\(G\\) itself",
      "Always \\(\\{e\\}\\)",
      "Always the center of \\(G\\)"
    ]
  },
  "group.subgroup.finiteindex": {
    "source": [
      "무한군 G에 유한 지수 부분군 H가 있다면 H는?",
      "유한 개의 유한 잉여류로는 무한군을 덮을 수 없다.",
      "무한군이다",
      "항상 유한군이다",
      "항상 순환군이다"
    ],
    "en": [
      "If \\(H\\) is a finite-index subgroup of an infinite group \\(G\\), what is true of \\(H\\)?",
      "Finitely many finite cosets cannot cover an infinite group.",
      "It is infinite.",
      "It is always finite.",
      "It is always cyclic."
    ]
  },
  "group.subgroup.center": {
    "source": [
      "군 G의 중심 Z(G)에 대해 항상 참인 것은?",
      "자기동형은 모든 원소와 가환한다는 성질을 보존한다.",
      "특성부분군이다",
      "반드시 자명하다",
      "반드시 극대부분군이다"
    ],
    "en": [
      "Which statement always holds for the center \\(Z(G)\\) of a group \\(G\\)?",
      "Automorphisms preserve the property of commuting with every element.",
      "It is a characteristic subgroup.",
      "It must be trivial.",
      "It must be maximal."
    ]
  },
  "group.subgroup.index-product": {
    "source": [
      "K≤H≤G이고 [G:H]=3, [H:K]=4라면 [G:K]는?",
      "부분군 지수의 곱셈법칙이다.",
      "12",
      "7",
      "4"
    ],
    "en": [
      "If \\(K\\le H\\le G\\), \\([G:H]=3\\), and \\([H:K]=4\\), what is \\([G:K]\\)?",
      "Use the multiplicativity of subgroup indices.",
      "12",
      "7",
      "4"
    ]
  },
  "group.subgroup.normalizer": {
    "source": [
      "부분군 H≤G의 정규화군 N_G(H)는?",
      "gHg⁻¹=H인 원소의 집합이므로 H를 정규부분군으로 갖는 최대 부분군이다.",
      "H가 정규인 G의 가장 큰 부분군",
      "H를 포함하는 가장 작은 정규부분군",
      "항상 H와 같다"
    ],
    "en": [
      "What is the normalizer \\(N_G(H)\\) of a subgroup \\(H\\le G\\)?",
      "It consists of the elements satisfying \\(gHg^{-1}=H\\), so it is the largest subgroup in which \\(H\\) is normal.",
      "The largest subgroup of \\(G\\) in which \\(H\\) is normal",
      "The smallest normal subgroup containing \\(H\\)",
      "Always \\(H\\)"
    ]
  },
  "group.cyclic.subgroups": {
    "source": [
      "위수 18인 순환군에는 위수 6인 부분군이 몇 개 있는가?",
      "순환군은 각 약수에 해당하는 위수의 부분군을 정확히 하나 가진다.",
      "1",
      "3",
      "6"
    ],
    "en": [
      "How many subgroups of order \\(6\\) does a cyclic group of order \\(18\\) have?",
      "A cyclic group has exactly one subgroup of order \\(d\\) for each divisor \\(d\\) of its order.",
      "1",
      "3",
      "6"
    ]
  },
  "group.cyclic.generator": {
    "source": [
      "순환군 C₁₂의 생성원 수는?",
      "생성원 수는 φ(12)=4이다.",
      "4",
      "6",
      "12"
    ],
    "en": [
      "How many generators does the cyclic group \\(C_{12}\\) have?",
      "The number of generators is \\(\\varphi(12)=4\\).",
      "4",
      "6",
      "12"
    ]
  },
  "group.cyclic.product": {
    "source": [
      "C₄=ℤ/4ℤ, C₆=ℤ/6ℤ를 덧셈군으로 볼 때 C₄×C₆에서 (1,1)의 위수는?",
      "직접곱 원소의 위수는 성분 위수의 최소공배수이다.",
      "12",
      "24",
      "10"
    ],
    "en": [
      "Regarding \\(C_4=\\mathbb Z/4\\mathbb Z\\) and \\(C_6=\\mathbb Z/6\\mathbb Z\\) as additive groups, what is the order of \\((1,1)\\) in \\(C_4\\times C_6\\)?",
      "The order in a direct product is the least common multiple of the component orders.",
      "12",
      "24",
      "10"
    ]
  },
  "group.cyclic.crt": {
    "source": [
      "양의 정수 m,n에 대해 Cₘ×Cₙ이 순환군일 필요충분조건은?",
      "원소의 최대 위수는 lcm(m,n)이며 이는 mn과 같아야 한다.",
      "gcd(m,n)=1",
      "m=n",
      "m+n이 소수"
    ],
    "en": [
      "For positive integers \\(m,n\\), which condition is necessary and sufficient for \\(C_m\\times C_n\\) to be cyclic?",
      "The maximum element order is \\(\\operatorname{lcm}(m,n)\\), which must equal \\(mn\\).",
      "\\(\\gcd(m,n)=1\\)",
      "\\(m=n\\)",
      "\\(m+n\\) is prime."
    ]
  },
  "group.cyclic.infinite": {
    "source": [
      "무한 순환군의 자기동형사상은 몇 개인가?",
      "생성원 1의 상은 ℤ의 생성원인 ±1 중 하나이다.",
      "2",
      "1",
      "무한히 많다"
    ],
    "en": [
      "How many automorphisms does an infinite cyclic group have?",
      "The image of the generator \\(1\\) is one of the generators \\(\\pm1\\) of \\(\\mathbb Z\\).",
      "2",
      "1",
      "Infinitely many"
    ]
  },
  "group.cyclic.hom": {
    "source": [
      "군 준동형사상 C₁₂→C₁₈의 개수는?",
      "생성원의 상은 12배가 0인 C₁₈의 원소이며 그 수는 gcd(12,18)=6이다.",
      "6",
      "12",
      "18"
    ],
    "en": [
      "How many group homomorphisms \\(C_{12}\\to C_{18}\\) are there?",
      "The image of a generator is killed by multiplication by \\(12\\). There are \\(\\gcd(12,18)=6\\) such elements in \\(C_{18}\\).",
      "6",
      "12",
      "18"
    ]
  },
  "group.cyclic.quotient": {
    "source": [
      "위수 30인 순환군을 위수 5인 부분군으로 나눈 몫군은?",
      "순환군의 몫은 순환군이고 위수는 30/5=6이다.",
      "C₆",
      "C₅",
      "C₁₅"
    ],
    "en": [
      "What is the quotient of a cyclic group of order \\(30\\) by its subgroup of order \\(5\\)?",
      "A quotient of a cyclic group is cyclic, with order \\(30/5=6\\).",
      "\\(C_6\\)",
      "\\(C_5\\)",
      "\\(C_{15}\\)"
    ]
  },
  "group.cyclic.order": {
    "source": [
      "원소 g의 위수가 n일 때 gᵏ의 위수는?",
      "최소 양의 r 중 n∣kr인 값이 n/gcd(n,k)이다.",
      "n/gcd(n,k)",
      "n/k",
      "gcd(n,k)"
    ],
    "en": [
      "If \\(g\\) has order \\(n\\), what is the order of \\(g^k\\)?",
      "The least positive \\(r\\) such that \\(n\\mid kr\\) is \\(n/\\gcd(n,k)\\).",
      "\\(\\frac n{\\gcd(n,k)}\\)",
      "\\(n/k\\)",
      "\\(\\gcd(n,k)\\)"
    ]
  },
  "group.cyclic.orders": {
    "source": [
      "C₂₀에서 위수 5인 원소의 개수는?",
      "유일한 위수 5 부분군의 비항등원 네 개이다.",
      "4",
      "5",
      "10"
    ],
    "en": [
      "How many elements of \\(C_{20}\\) have order \\(5\\)?",
      "They are the four nonidentity elements of the unique subgroup of order \\(5\\).",
      "4",
      "5",
      "10"
    ]
  },
  "group.cyclic.intersection": {
    "source": [
      "C₃₆의 위수 12,18인 두 부분군의 교집합 위수는?",
      "순환군의 부분군 대응에서 위수의 최대공약수이다.",
      "6",
      "12",
      "36"
    ],
    "en": [
      "What is the order of the intersection of the subgroups of \\(C_{36}\\) of orders \\(12\\) and \\(18\\)?",
      "For subgroups of a cyclic group, the intersection has order equal to the greatest common divisor of their orders.",
      "6",
      "12",
      "36"
    ]
  },
  "group.cyclic.generate": {
    "source": [
      "덧셈군 ℤ에서 12와 35가 생성하는 부분군은?",
      "gcd(12,35)=1이다.",
      "ℤ",
      "12ℤ",
      "420ℤ"
    ],
    "en": [
      "Which subgroup of the additive group \\(\\mathbb Z\\) is generated by \\(12\\) and \\(35\\)?",
      "\\(\\gcd(12,35)=1\\).",
      "\\(\\mathbb Z\\)",
      "\\(12\\mathbb Z\\)",
      "\\(420\\mathbb Z\\)"
    ]
  },
  "group.cyclic.automorphism": {
    "source": [
      "C₈의 자기동형군은 무엇과 동형인가?",
      "(ℤ/8ℤ)×의 군 위수는 4이고 모든 비항등원은 위수 2이다.",
      "C₂×C₂",
      "C₄",
      "C₈"
    ],
    "en": [
      "To which group is \\(\\operatorname{Aut}(C_8)\\) isomorphic?",
      "The unit group \\((\\mathbb Z/8\\mathbb Z)^\\times\\) has order \\(4\\) and every nonidentity element has order \\(2\\).",
      "\\(C_2\\times C_2\\)",
      "\\(C_4\\)",
      "\\(C_8\\)"
    ]
  },
  "group.cyclic.element": {
    "source": [
      "C₄×C₄는 왜 순환군이 아닌가?",
      "군 위수 16인 순환군에는 위수 16인 원소가 있어야 한다.",
      "모든 원소의 위수가 4 이하이기 때문이다",
      "원소 수가 소수가 아니기 때문이다",
      "아벨군이 아니기 때문이다"
    ],
    "en": [
      "Why is \\(C_4\\times C_4\\) not cyclic?",
      "A cyclic group of order \\(16\\) must have an element of order \\(16\\).",
      "Every element has order at most \\(4\\).",
      "The number of elements is not prime.",
      "It is not abelian."
    ]
  },
  "group.action.orbit": {
    "source": [
      "유한군 G가 집합 X에 작용할 때 x의 궤도 크기는?",
      "궤도와 안정자의 좌잉여류 사이에 자연스러운 전단사가 존재한다.",
      "[G:Stab(x)]",
      "|Stab(x)|",
      "|G|+|Stab(x)|"
    ],
    "en": [
      "When a finite group \\(G\\) acts on a set \\(X\\), what is the size of the orbit of \\(x\\)?",
      "There is a natural bijection between the orbit and the left cosets of the stabilizer.",
      "\\([G:\\operatorname{Stab}(x)]\\)",
      "\\(|\\operatorname{Stab}(x)|\\)",
      "\\(|G|+|\\operatorname{Stab}(x)|\\)"
    ]
  },
  "group.action.conjugation": {
    "source": [
      "군 G가 자기 자신에 켤레로 작용할 때 x의 안정자는?",
      "gxg⁻¹=x는 gx=xg와 동치이다.",
      "중심화군 C_G(x)",
      "중심 Z(G)",
      "정규화군 N_G(G)"
    ],
    "en": [
      "When a group \\(G\\) acts on itself by conjugation, what is the stabilizer of \\(x\\)?",
      "The equality \\(gxg^{-1}=x\\) is equivalent to \\(gx=xg\\).",
      "The centralizer \\(C_G(x)\\)",
      "The center \\(Z(G)\\)",
      "The normalizer \\(N_G(G)\\)"
    ]
  },
  "group.action.class": {
    "source": [
      "위수가 p의 양의 거듭제곱인 유한군 G의 중심에 대해 반드시 참인 것은?",
      "유한 비자명 p-군에서는 비중심 켤레류 크기가 p의 배수이므로 류 방정식을 적용한다. 여기서 p-군은 위수가 p의 양의 거듭제곱인 군이다.",
      "중심의 위수는 p의 배수이다",
      "중심은 자명하다",
      "중심은 항상 전체 군이다"
    ],
    "en": [
      "What must hold for the center of a finite group \\(G\\) whose order is a positive power of a prime \\(p\\)?",
      "In a nontrivial finite \\(p\\)-group, noncentral conjugacy classes have sizes divisible by \\(p\\). Apply the class equation.",
      "The order of the center is divisible by \\(p\\).",
      "The center is trivial.",
      "The center is always the whole group."
    ]
  },
  "group.action.faithful": {
    "source": [
      "군 작용의 충실성(faithfulness)과 동치인 것은?",
      "충실한 작용은 서로 다른 군 원소가 서로 다른 순열을 유도한다는 뜻이다.",
      "G→Sym(X)의 핵이 자명하다",
      "모든 궤도가 한 점이다",
      "모든 안정자가 자명하다"
    ],
    "en": [
      "What is equivalent to faithfulness of a group action?",
      "A faithful action means distinct group elements induce distinct permutations.",
      "The kernel of \\(G\\to\\operatorname{Sym}(X)\\) is trivial.",
      "Every orbit is a singleton.",
      "Every stabilizer is trivial."
    ]
  },
  "group.action.transitive": {
    "source": [
      "G가 유한 집합 X에 추이적으로 작용하고 |G|=48, |X|=8이면 안정자 위수는?",
      "궤도-안정자 정리에 의해 48/8=6이다.",
      "6",
      "8",
      "40"
    ],
    "en": [
      "If \\(G\\) acts transitively on a finite set \\(X\\), with \\(|G|=48\\) and \\(|X|=8\\), what is the order of a stabilizer?",
      "By orbit–stabilizer, \\(48/8=6\\).",
      "6",
      "8",
      "40"
    ]
  },
  "group.action.fixed": {
    "source": [
      "유한 p-군 G가 유한 집합 X에 작용할 때 옳은 합동식은?",
      "한 점보다 큰 궤도는 모두 p의 배수 크기이다.",
      "|X|≡|Xᴳ| (mod p)",
      "|X|≡|G| (mod p)",
      "|Xᴳ|≡0 (mod p) 항상"
    ],
    "en": [
      "Which congruence holds when a finite \\(p\\)-group \\(G\\) acts on a finite set \\(X\\)?",
      "Every orbit of size greater than one has size divisible by \\(p\\).",
      "\\(|X|\\equiv|X^G|\\pmod p\\)",
      "\\(|X|\\equiv|G|\\pmod p\\)",
      "Always \\(|X^G|\\equiv0\\pmod p\\)"
    ]
  },
  "group.action.burnside": {
    "source": [
      "정사각형의 꼭짓점 4개를 두 색으로 칠하고 회전만 동일시하면 색칠 수는?",
      "네 회전의 고정 색칠 수는 16,2,4,2이므로 평균은 6이다.",
      "6",
      "4",
      "8"
    ],
    "en": [
      "How many colorings of the four vertices of a square with two colors are there up to rotation?",
      "The numbers fixed by the four rotations are \\(16,2,4,2\\); their average is \\(6\\).",
      "6",
      "4",
      "8"
    ]
  },
  "group.action.cayley": {
    "source": [
      "케일리 정리에서 G를 Sym(G)에 매장하는 작용은?",
      "좌곱셈 L_g의 항등원에서의 값이 g이므로 작용이 충실하다.",
      "좌곱셈",
      "모든 원소를 항등순열에 보내기",
      "켤레 작용만 항상 충실"
    ],
    "en": [
      "Which action embeds \\(G\\) into \\(\\operatorname{Sym}(G)\\) in Cayley's theorem?",
      "Left multiplication \\(L_g\\) sends the identity to \\(g\\), so the action is faithful.",
      "Left multiplication",
      "Sending every element to the identity permutation",
      "Only conjugation is always faithful."
    ]
  },
  "group.action.kernel": {
    "source": [
      "G가 집합 X에 작용할 때 작용의 핵은?",
      "모든 점을 고정하는 군 원소가 핵이다.",
      "모든 x∈X의 안정자들의 교집합",
      "모든 궤도의 합집합",
      "임의 안정자 하나와 항상 같다"
    ],
    "en": [
      "What is the kernel of the action of \\(G\\) on a set \\(X\\)?",
      "It consists of the group elements fixing every point.",
      "The intersection of the stabilizers of all \\(x\\in X\\)",
      "The union of all orbits",
      "Always equal to an arbitrary single stabilizer"
    ]
  },
  "group.action.conjugate": {
    "source": [
      "같은 궤도의 두 점의 안정자 관계는?",
      "y=g·x이면 Stab(y)=g Stab(x)g⁻¹이다.",
      "서로 켤레이다",
      "항상 동일하다",
      "서로소이다"
    ],
    "en": [
      "How are the stabilizers of two points in the same orbit related?",
      "If \\(y=g\\cdot x\\), then \\(\\operatorname{Stab}(y)=g\\operatorname{Stab}(x)g^{-1}\\).",
      "They are conjugate.",
      "They are always identical.",
      "They are disjoint."
    ]
  },
  "group.action.orbit-count": {
    "source": [
      "위수 12인 군이 7점 집합에 작용할 때 가능한 궤도 크기가 아닌 것은?",
      "궤도 크기는 군 위수의 약수이다.",
      "5",
      "3",
      "4"
    ],
    "en": [
      "If a group of order \\(12\\) acts on a set of seven points, which cannot be an orbit size?",
      "An orbit size divides the order of the group.",
      "5",
      "3",
      "4"
    ]
  },
  "group.action.burnside-triangle": {
    "source": [
      "정삼각형 꼭짓점을 세 색으로 칠하고 회전만 동일시하면 색칠 수는?",
      "Burnside 보조정리로 (27+3+3)/3=11이다.",
      "11",
      "9",
      "27"
    ],
    "en": [
      "How many colorings of the vertices of an equilateral triangle with three colors are there up to rotation?",
      "By Burnside's lemma, \\((27+3+3)/3=11\\).",
      "11",
      "9",
      "27"
    ]
  },
  "group.action.fixedpoint": {
    "source": [
      "위수 9인 군이 10점 집합에 작용하면 전역 고정점 수에 대해?",
      "비자명 궤도는 크기가 3의 배수이다.",
      "3으로 나눈 나머지가 1이다",
      "반드시 0이다",
      "반드시 10이다"
    ],
    "en": [
      "If a group of order \\(9\\) acts on a set of ten points, what holds for the number of global fixed points?",
      "Nontrivial orbits have sizes divisible by \\(3\\).",
      "It is congruent to \\(1\\) modulo \\(3\\).",
      "It must be zero.",
      "It must be ten."
    ]
  },
  "group.sylow.exist": {
    "source": [
      "|G|=72이면 Sylow 3-부분군의 위수는?",
      "72=2³·3²이므로 최대 3-거듭제곱은 9이다.",
      "9",
      "3",
      "27"
    ],
    "en": [
      "If \\(|G|=72\\), what is the order of a Sylow \\(3\\)-subgroup?",
      "Since \\(72=2^3\\cdot3^2\\), the largest power of \\(3\\) dividing \\(72\\) is \\(9\\).",
      "9",
      "3",
      "27"
    ]
  },
  "group.sylow.number": {
    "source": [
      "위수 21인 군의 Sylow 7-부분군 개수는?",
      "n₇∣3 및 n₇≡1 mod 7을 동시에 만족하는 수는 1이다.",
      "1",
      "3",
      "7"
    ],
    "en": [
      "How many Sylow \\(7\\)-subgroups does a group of order \\(21\\) have?",
      "The only integer satisfying \\(n_7\\mid3\\) and \\(n_7\\equiv1\\pmod7\\) is \\(1\\).",
      "1",
      "3",
      "7"
    ]
  },
  "group.sylow.normal": {
    "source": [
      "Sylow p-부분군이 정규일 필요충분조건은?",
      "모든 Sylow p-부분군은 서로 켤레이다.",
      "유일하다",
      "위수가 p이다",
      "아벨군이다"
    ],
    "en": [
      "When is a Sylow \\(p\\)-subgroup normal?",
      "All Sylow \\(p\\)-subgroups are conjugate.",
      "It is unique.",
      "It has order \\(p\\).",
      "It is abelian."
    ]
  },
  "group.sylow.order15": {
    "source": [
      "위수 15인 군은 반드시 어떤 군과 동형인가?",
      "두 Sylow 부분군이 모두 유일하고 교집합이 자명하여 직접곱 C₃×C₅≅C₁₅이다.",
      "C₁₅",
      "비가환 S₃",
      "C₅×C₅"
    ],
    "en": [
      "To which group must a group of order \\(15\\) be isomorphic?",
      "Both Sylow subgroups are unique and intersect trivially, giving \\(C_3\\times C_5\\cong C_{15}\\).",
      "\\(C_{15}\\)",
      "The nonabelian group \\(S_3\\)",
      "\\(C_5\\times C_5\\)"
    ]
  },
  "group.sylow.order12": {
    "source": [
      "위수 12인 군에서 Sylow 3-부분군의 가능한 개수에 대한 정리의 제약은?",
      "n₃는 4의 약수이며 3으로 나눈 나머지가 1이다.",
      "1 또는 4",
      "1 또는 3",
      "2 또는 6"
    ],
    "en": [
      "What are the restrictions from Sylow's theorems on the number of Sylow \\(3\\)-subgroups of a group of order \\(12\\)?",
      "\\(n_3\\) divides \\(4\\) and is congruent to \\(1\\) modulo \\(3\\).",
      "1 or 4",
      "1 or 3",
      "2 or 6"
    ]
  },
  "group.sylow.contain": {
    "source": [
      "유한군 G의 임의의 p-부분군에 대해 반드시 참인 것은?",
      "Sylow 정리의 포함 성질이다.",
      "어떤 Sylow p-부분군에 포함된다",
      "모든 Sylow p-부분군에 포함된다",
      "반드시 정규이다"
    ],
    "en": [
      "What must hold for any \\(p\\)-subgroup of a finite group \\(G\\)?",
      "This is the containment property of Sylow's theorems.",
      "It is contained in some Sylow \\(p\\)-subgroup.",
      "It is contained in every Sylow \\(p\\)-subgroup.",
      "It must be normal."
    ]
  },
  "group.sylow.orderpq": {
    "source": [
      "소수 p<q이고 p∤(q−1)일 때 위수 pq인 군은?",
      "두 Sylow 부분군이 유일하고 서로 가환하므로 직접곱이 된다.",
      "순환군이다",
      "항상 비가환이다",
      "반드시 단순군이다"
    ],
    "en": [
      "For primes \\(p<q\\) with \\(p\\nmid(q-1)\\), what is true of a group of order \\(pq\\)?",
      "Both Sylow subgroups are unique and commute, giving a direct product.",
      "It is cyclic.",
      "It is always nonabelian.",
      "It must be simple."
    ]
  },
  "group.sylow.count": {
    "source": [
      "위수 45인 군의 Sylow 5-부분군 개수는?",
      "n₅∣9이고 n₅≡1 mod 5이므로 1뿐이다.",
      "1",
      "9",
      "3"
    ],
    "en": [
      "How many Sylow \\(5\\)-subgroups does a group of order \\(45\\) have?",
      "Since \\(n_5\\mid9\\) and \\(n_5\\equiv1\\pmod5\\), the only possibility is \\(1\\).",
      "1",
      "9",
      "3"
    ]
  },
  "group.sylow.pgroup": {
    "source": [
      "위수 p²인 군에 대해 반드시 성립하는 것은?",
      "중심이 비자명하고 중심으로 나눈 몫이 순환이면 원래 군은 아벨군이다.",
      "아벨군이다",
      "항상 순환군이다",
      "항상 단순군이다"
    ],
    "en": [
      "What must hold for a group of order \\(p^2\\), where \\(p\\) is prime?",
      "The center is nontrivial. If the quotient by the center is cyclic, the original group is abelian.",
      "It is abelian.",
      "It is always cyclic.",
      "It is always simple."
    ]
  },
  "group.sylow.normal35": {
    "source": [
      "위수 35인 군에서 Sylow 7-부분군 개수는?",
      "n₇∣5 및 n₇≡1 mod 7이다.",
      "1",
      "5",
      "7"
    ],
    "en": [
      "How many Sylow \\(7\\)-subgroups does a group of order \\(35\\) have?",
      "\\(n_7\\mid5\\) and \\(n_7\\equiv1\\pmod7\\).",
      "1",
      "5",
      "7"
    ]
  },
  "group.sylow.simple56": {
    "source": [
      "위수 56인 군의 Sylow 7-부분군이 8개라면 위수 7인 원소는 몇 개인가?",
      "서로 다른 위수 7 부분군은 항등원에서만 만나며 각 부분군에 비항등원 6개가 있다.",
      "48",
      "56",
      "8"
    ],
    "en": [
      "If a group of order \\(56\\) has eight Sylow \\(7\\)-subgroups, how many elements of order \\(7\\) does it have?",
      "Distinct subgroups of order \\(7\\) intersect only in the identity, and each has six nonidentity elements.",
      "48",
      "56",
      "8"
    ]
  },
  "group.sylow.normalizer": {
    "source": [
      "Sylow p-부분군 P의 개수 nₚ는 무엇과 같은가?",
      "Sylow 부분군들의 켤레 작용에 궤도-안정자 정리를 적용한다.",
      "[G:N_G(P)]",
      "[G:P] 항상",
      "|P|"
    ],
    "en": [
      "What is the number \\(n_p\\) of Sylow \\(p\\)-subgroups, given one such subgroup \\(P\\)?",
      "Apply orbit–stabilizer to the conjugation action on Sylow subgroups.",
      "\\([G:N_G(P)]\\)",
      "Always \\([G:P]\\)",
      "\\(|P|\\)"
    ]
  },
  "group.sylow.s3": {
    "source": [
      "S₃의 Sylow 2-부분군은 몇 개인가?",
      "세 전치가 각각 서로 다른 위수 2 부분군을 생성한다.",
      "3",
      "1",
      "2"
    ],
    "en": [
      "How many Sylow \\(2\\)-subgroups does \\(S_3\\) have?",
      "The three transpositions generate three distinct subgroups of order \\(2\\).",
      "3",
      "1",
      "2"
    ]
  },
  "ring.ideal.kernel": {
    "source": [
      "단위원 보존 환 준동형사상 R→S의 핵은?",
      "가법 부분군이며 R의 임의 원소와 곱해도 핵에 속한다.",
      "R의 아이디얼",
      "S의 아이디얼",
      "항상 극대 아이디얼"
    ],
    "en": [
      "What is the kernel of a unital ring homomorphism \\(R\\to S\\)?",
      "It is an additive subgroup closed under multiplication by arbitrary elements of \\(R\\).",
      "An ideal of \\(R\\)",
      "An ideal of \\(S\\)",
      "Always a maximal ideal"
    ]
  },
  "ring.ideal.maximal": {
    "source": [
      "가환 단위원 환 R의 진아이디얼 I에 대해 I가 극대일 필요충분조건은?",
      "몫환의 아이디얼은 I를 포함하는 R의 아이디얼과 대응한다.",
      "R/I가 체이다",
      "R/I가 영환이다",
      "R/I가 유한하다"
    ],
    "en": [
      "When is a proper ideal \\(I\\) of a commutative ring \\(R\\) with identity maximal?",
      "Ideals of the quotient correspond to ideals of \\(R\\) containing \\(I\\).",
      "\\(R/I\\) is a field.",
      "\\(R/I\\) is the zero ring.",
      "\\(R/I\\) is finite."
    ]
  },
  "ring.ideal.prime": {
    "source": [
      "가환 단위원 환 R의 진아이디얼 P가 소 아이디얼일 필요충분조건은?",
      "몫의 영인자가 없다는 조건은 ab∈P이면 a∈P 또는 b∈P라는 조건과 동치이다.",
      "R/P가 정역이다",
      "R/P가 항상 체이다",
      "P가 유한 집합이다"
    ],
    "en": [
      "Which condition is necessary and sufficient for a proper ideal \\(P\\) of a commutative ring \\(R\\) with identity to be prime?",
      "The absence of nonzero zero divisors in the quotient is equivalent to \\(ab\\in P\\) implying \\(a\\in P\\) or \\(b\\in P\\).",
      "\\(R/P\\) is an integral domain.",
      "\\(R/P\\) is always a field.",
      "\\(P\\) is a finite set."
    ]
  },
  "ring.ideal.counter": {
    "source": [
      "ℤ[x]에서 소 아이디얼이지만 극대 아이디얼은 아닌 예는?",
      "ℤ[x]/(x)≅ℤ는 정역이지만 체가 아니다. (2,x)의 몫은 F₂이고 (1)은 진아이디얼이 아니다.",
      "(x)",
      "(2,x)",
      "(1)"
    ],
    "en": [
      "Which ideal of \\(\\mathbb Z[x]\\) is prime but not maximal?",
      "The quotient \\(\\mathbb Z[x]/(x)\\cong\\mathbb Z\\) is an integral domain but not a field. The quotient by \\((2,x)\\) is \\(\\mathbb F_2\\), and \\((1)\\) is not proper.",
      "\\((x)\\)",
      "\\((2,x)\\)",
      "\\((1)\\)"
    ]
  },
  "ring.ideal.sum": {
    "source": [
      "ℤ에서 아이디얼 (12)+(18)은?",
      "합 아이디얼의 양의 생성원은 최대공약수이다.",
      "(6)",
      "(36)",
      "(30)"
    ],
    "en": [
      "What is the sum of ideals \\((12)+(18)\\) in \\(\\mathbb Z\\)?",
      "The positive generator of the sum is the greatest common divisor.",
      "\\((6)\\)",
      "\\((36)\\)",
      "\\((30)\\)"
    ]
  },
  "ring.ideal.intersection": {
    "source": [
      "ℤ에서 아이디얼 (12)∩(18)은?",
      "공통 배수들의 집합은 최소공배수로 생성된다.",
      "(36)",
      "(6)",
      "(216)"
    ],
    "en": [
      "What is the intersection \\((12)\\cap(18)\\) in \\(\\mathbb Z\\)?",
      "The set of common multiples is generated by the least common multiple.",
      "\\((36)\\)",
      "\\((6)\\)",
      "\\((216)\\)"
    ]
  },
  "ring.ideal.crt": {
    "source": [
      "ℤ/60ℤ가 다음 중 어떤 환과 동형인가?",
      "4,3,5는 쌍마다 서로소이며 곱이 60이다. 다른 두 곱에서는 60위수의 덧셈 원소가 없다.",
      "ℤ/4ℤ×ℤ/3ℤ×ℤ/5ℤ",
      "ℤ/6ℤ×ℤ/10ℤ",
      "ℤ/2ℤ×ℤ/30ℤ"
    ],
    "en": [
      "To which of the following rings is \\(\\mathbb Z/60\\mathbb Z\\) isomorphic?",
      "The numbers \\(4,3,5\\) are pairwise relatively prime and their product is \\(60\\). Neither other product has an additive element of order \\(60\\).",
      "\\(\\mathbb Z/4\\mathbb Z\\times\\mathbb Z/3\\mathbb Z\\times\\mathbb Z/5\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\times\\mathbb Z/10\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\times\\mathbb Z/30\\mathbb Z\\)"
    ]
  },
  "ring.ideal.unitideal": {
    "source": [
      "가환 단위원 환의 아이디얼 I가 가역원 하나를 포함하면?",
      "가역원의 역원을 곱하면 1∈I이다.",
      "I=R",
      "I={0}",
      "I는 항상 소 아이디얼"
    ],
    "en": [
      "What follows if an ideal \\(I\\) of a commutative ring \\(R\\) with identity contains a unit?",
      "Multiplying by the inverse of the unit gives \\(1\\in I\\).",
      "\\(I=R\\)",
      "\\(I=\\{0\\}\\)",
      "\\(I\\) is always prime."
    ]
  },
  "ring.ideal.product": {
    "source": [
      "가환 단위원 환에서 I·J와 I∩J의 관계는?",
      "각 ij는 I와 J 양쪽에 속하고 유한 합도 양쪽에 속한다.",
      "I·J⊆I∩J",
      "I∩J⊆I·J 항상",
      "I·J=I+J 항상"
    ],
    "en": [
      "How are the product \\(IJ\\) and intersection \\(I\\cap J\\) of two ideals in a commutative ring with identity related?",
      "Every product \\(ij\\) belongs to both \\(I\\) and \\(J\\), as does any finite sum of such products.",
      "\\(IJ\\subseteq I\\cap J\\)",
      "Always \\(I\\cap J\\subseteq IJ\\)",
      "Always \\(IJ=I+J\\)"
    ]
  },
  "ring.ideal.comaximal": {
    "source": [
      "I+J=R인 가환 단위원 환의 두 아이디얼에 대해?",
      "1=a+b (a∈I,b∈J)로 두고 x∈I∩J에 곱하면 x=xa+xb∈IJ이다.",
      "I∩J=IJ",
      "I∩J=R",
      "IJ=I+J 항상"
    ],
    "en": [
      "Let \\(I,J\\) be ideals in a commutative ring \\(R\\) with identity such that \\(I+J=R\\). What follows?",
      "Write \\(1=a+b\\) with \\(a\\in I,b\\in J\\). For \\(x\\in I\\cap J\\), this gives \\(x=xa+xb\\in IJ\\).",
      "\\(I\\cap J=IJ\\)",
      "\\(I\\cap J=R\\)",
      "Always \\(IJ=I+J\\)"
    ]
  },
  "ring.ideal.quotient2": {
    "source": [
      "ℤ[x]/(2,x²)에서 x의 잉여류는?",
      "몫은 F₂[x]/(x²)이며 x≠0이고 x²=0이다.",
      "비영 nilpotent 원소",
      "가역원",
      "영원소"
    ],
    "en": [
      "What is the residue class of \\(x\\) in \\(\\mathbb Z[x]/(2,x^2)\\)?",
      "The quotient is \\(\\mathbb F_2[x]/(x^2)\\), in which \\(x\\ne0\\) and \\(x^2=0\\).",
      "A nonzero nilpotent element",
      "A unit",
      "The zero element"
    ]
  },
  "ring.ideal.fieldideals": {
    "source": [
      "체 F의 아이디얼은?",
      "비영 원소 하나가 있으면 그 역원을 곱하여 1을 얻는다.",
      "(0)과 F뿐",
      "모든 부분집합",
      "모든 가법 부분군"
    ],
    "en": [
      "What are the ideals of a field \\(F\\)?",
      "If an ideal contains a nonzero element, multiplying by its inverse gives \\(1\\).",
      "Only \\((0)\\) and \\(F\\)",
      "All subsets",
      "All additive subgroups"
    ]
  },
  "ring.ideal.pullback": {
    "source": [
      "단위원 보존 가환환 준동형 f:R→S와 S의 소 아이디얼 P에 대해 f⁻¹(P)는?",
      "곱의 원상에 소 아이디얼의 정의를 적용하며 1은 원상에 속하지 않는다.",
      "R의 소 아이디얼",
      "항상 극대 아이디얼",
      "항상 영아이디얼"
    ],
    "en": [
      "Let \\(f:R\\to S\\) be a unital homomorphism of commutative rings and let \\(P\\) be a prime ideal of \\(S\\). What is \\(f^{-1}(P)\\)?",
      "Apply the defining property of a prime ideal to the image of a product; the inverse image does not contain \\(1\\).",
      "A prime ideal of \\(R\\)",
      "Always a maximal ideal",
      "Always the zero ideal"
    ]
  },
  "ring.factor.chain": {
    "source": [
      "다음 중 정역의 표준 포함 관계로 옳은 것은?",
      "유클리드 알고리즘은 모든 아이디얼의 주생성을 보장하고 PID에서는 유일인수분해가 성립한다.",
      "Euclidean domain ⇒ PID ⇒ UFD",
      "UFD ⇒ PID ⇒ Euclidean domain",
      "PID ⇒ field"
    ],
    "en": [
      "Which chain of implications among classes of integral domains is correct?",
      "The Euclidean algorithm ensures that all ideals are principal, and a PID has unique factorization.",
      "Euclidean domain \\(\\Rightarrow\\) PID \\(\\Rightarrow\\) UFD",
      "UFD \\(\\Rightarrow\\) PID \\(\\Rightarrow\\) Euclidean domain",
      "PID \\(\\Rightarrow\\) field"
    ]
  },
  "ring.factor.irreducible": {
    "source": [
      "UFD에서 기약원에 대해 옳은 것은?",
      "유일인수분해로 기약원이 곱을 나누면 인수 중 하나를 나눈다.",
      "항상 소원이다",
      "항상 가역원이다",
      "항상 영인자이다"
    ],
    "en": [
      "What is true of every irreducible element in a UFD?",
      "By unique factorization, an irreducible element that divides a product divides one of its factors.",
      "It is prime.",
      "It is a unit.",
      "It is a zero divisor."
    ]
  },
  "ring.factor.counter": {
    "source": [
      "ℤ[x]가 UFD이지만 PID가 아님을 보여주는 아이디얼은?",
      "(2,x)가 주아이디얼이면 생성원이 2와 x를 모두 나누므로 가역원이어야 하지만 몫은 F₂이므로 진아이디얼이다.",
      "(2,x)",
      "(x)",
      "(2)"
    ],
    "en": [
      "Which ideal shows that \\(\\mathbb Z[x]\\) is a UFD but not a PID?",
      "If \\((2,x)\\) were principal, its generator would divide both \\(2\\) and \\(x\\), hence be a unit. But the quotient is \\(\\mathbb F_2\\), so the ideal is proper.",
      "\\((2,x)\\)",
      "\\((x)\\)",
      "\\((2)\\)"
    ]
  },
  "ring.factor.euclid": {
    "source": [
      "PID R에서 a,b가 생성하는 아이디얼 (a,b)=(d)라면?",
      "d는 a,b를 나누고 (a,b)에 속한다. 모든 공약수는 그 선형결합을 나눈다.",
      "d는 a,b의 최대공약수이고 d=ra+sb인 r,s가 있다",
      "d=ab가 항상 성립",
      "d는 반드시 가역원"
    ],
    "en": [
      "In a PID \\(R\\), suppose the ideal generated by \\(a,b\\) is \\((a,b)=(d)\\). What follows?",
      "The element \\(d\\) divides \\(a,b\\) and belongs to \\((a,b)\\); every common divisor divides their linear combinations.",
      "\\(d\\) is a greatest common divisor of \\(a,b\\), and \\(d=ra+sb\\) for some \\(r,s\\in R\\).",
      "Always \\(d=ab\\).",
      "\\(d\\) must be a unit."
    ]
  },
  "ring.factor.eisenstein": {
    "source": [
      "ℚ[x]에서 x⁴+6x+3의 기약성을 바로 보이는 방법은?",
      "최고차항 외 계수는 모두 3의 배수이고 상수항은 9의 배수가 아니다.",
      "소수 3에 대한 Eisenstein 판정법",
      "x=0이 근이다",
      "일차식의 곱으로 분해된다"
    ],
    "en": [
      "Which method immediately establishes irreducibility of \\(x^4+6x+3\\) over \\(\\mathbb Q\\)?",
      "All nonleading coefficients are divisible by \\(3\\), and the constant coefficient is not divisible by \\(9\\).",
      "Eisenstein's criterion at the prime \\(3\\)",
      "\\(x=0\\) is a root.",
      "It factors into linear polynomials."
    ]
  },
  "ring.factor.degree": {
    "source": [
      "체 F 위의 2차 또는 3차 다항식이 기약일 필요충분조건은?",
      "이 차수에서 비자명한 인수분해는 반드시 일차 인수를 가진다.",
      "F에 근이 없다",
      "도함수가 0이 아니다",
      "상수항이 1이다"
    ],
    "en": [
      "When is a polynomial of degree two or three over a field \\(F\\) irreducible?",
      "Any nontrivial factorization in these degrees must have a linear factor.",
      "It has no root in \\(F\\).",
      "Its derivative is nonzero.",
      "Its constant coefficient is \\(1\\)."
    ]
  },
  "ring.factor.gauss": {
    "source": [
      "원시 다항식 f∈ℤ[x]의 차수가 양수일 때 ℚ[x]에서 기약임과 동치인 것은?",
      "Gauss 보조정리에 의해 원시 다항식의 기약성은 분수체로 확장해도 보존된다.",
      "ℤ[x]에서 기약이다",
      "모든 소수 p에서 mod p 기약이다",
      "정수근이 없다"
    ],
    "en": [
      "Let \\(f\\in\\mathbb Z[x]\\) be a primitive polynomial of positive degree. What is equivalent to irreducibility in \\(\\mathbb Q[x]\\)?",
      "By Gauss's lemma, irreducibility of a primitive polynomial is preserved upon passing to the fraction field.",
      "It is irreducible in \\(\\mathbb Z[x]\\).",
      "It is irreducible modulo every prime \\(p\\).",
      "It has no integer root."
    ]
  },
  "ring.factor.finitefield": {
    "source": [
      "F₂[x]에서 x⁴+x+1이 기약인 이유는?",
      "0,1은 근이 아니며 x²+x+1로 나눈 나머지는 1이다. 4차식의 가약성은 일차 또는 이차 기약 인수를 요구한다.",
      "일차근이 없고 유일한 기약 이차식 x²+x+1로 나누어지지 않는다",
      "상수항이 1이면 항상 기약이다",
      "차수가 4이면 항상 기약이다"
    ],
    "en": [
      "Why is \\(x^4+x+1\\) irreducible in \\(\\mathbb F_2[x]\\)?",
      "Neither \\(0\\) nor \\(1\\) is a root, and division by \\(x^2+x+1\\) leaves remainder \\(1\\). A reducible quartic must have an irreducible factor of degree one or two.",
      "It has no root and is not divisible by the unique monic irreducible quadratic \\(x^2+x+1\\).",
      "A constant coefficient of \\(1\\) always implies irreducibility.",
      "Every quartic is irreducible."
    ]
  },
  "ring.factor.units": {
    "source": [
      "체 F 위 다항식환 F[x]의 가역원은?",
      "비영 다항식의 곱 차수는 각 차수의 합이다.",
      "비영 상수 다항식",
      "모든 일차 다항식",
      "모든 monic 다항식"
    ],
    "en": [
      "What are the units in the polynomial ring \\(F[x]\\) over a field \\(F\\)?",
      "The degree of a product of nonzero polynomials is the sum of their degrees.",
      "Nonzero constant polynomials",
      "All linear polynomials",
      "All monic polynomials"
    ]
  },
  "ring.factor.gcd": {
    "source": [
      "ℚ[x]에서 x³−x와 x²−1의 monic 최대공약수는?",
      "x³−x=x(x²−1)이므로 뒤의 다항식이 앞을 나눈다.",
      "x²−1",
      "x",
      "x−1"
    ],
    "en": [
      "What is the monic greatest common divisor of \\(x^3-x\\) and \\(x^2-1\\) in \\(\\mathbb Q[x]\\)?",
      "Since \\(x^3-x=x(x^2-1)\\), the second polynomial divides the first.",
      "\\(x^2-1\\)",
      "\\(x\\)",
      "\\(x-1\\)"
    ]
  },
  "ring.factor.quotient-field": {
    "source": [
      "체 F와 양의 차수 다항식 f에 대해 F[x]/(f)가 체일 필요충분조건은?",
      "F[x]는 PID이며 기약원이 생성하는 아이디얼은 극대이다.",
      "f가 기약이다",
      "f가 monic이다",
      "f의 상수항이 0이 아니다"
    ],
    "en": [
      "Let \\(F\\) be a field and \\(f\\) a polynomial of positive degree. When is \\(F[x]/(f)\\) a field?",
      "The ring \\(F[x]\\) is a PID, and an ideal generated by an irreducible element is maximal.",
      "\\(f\\) is irreducible.",
      "\\(f\\) is monic.",
      "The constant coefficient of \\(f\\) is nonzero."
    ]
  },
  "ring.factor.reducibility": {
    "source": [
      "x⁴+4는 ℚ[x]에서 어떤가?",
      "(x²−2x+2)(x²+2x+2)=x⁴+4이다. 4차에서는 근 없음이 기약성을 보장하지 않는다.",
      "가약이다",
      "Eisenstein 정리로 기약이다",
      "일차근이 없으므로 기약이다"
    ],
    "en": [
      "Is \\(x^4+4\\) irreducible in \\(\\mathbb Q[x]\\)?",
      "\\((x^2-2x+2)(x^2+2x+2)=x^4+4\\). Absence of roots does not imply irreducibility for quartics.",
      "It is reducible.",
      "It is irreducible by Eisenstein's criterion.",
      "It is irreducible because it has no root."
    ]
  },
  "ring.factor.prime-element": {
    "source": [
      "정역 R의 비영 비가역원 p가 소원일 필요충분조건은?",
      "p∣ab ⇒ p∣a 또는 p∣b는 (p)의 소 아이디얼 조건이다.",
      "(p)가 소 아이디얼이다",
      "(p)=R이다",
      "p가 반드시 가역원이다"
    ],
    "en": [
      "When is a nonzero nonunit \\(p\\) of an integral domain \\(R\\) a prime element?",
      "The condition \\(p\\mid ab\\Rightarrow p\\mid a\\text{ or }p\\mid b\\) is precisely the condition that \\((p)\\) is prime.",
      "\\((p)\\) is a prime ideal.",
      "\\((p)=R\\)",
      "\\(p\\) must be a unit."
    ]
  },
  "field.extension.degree": {
    "source": [
      "F 위에서 α의 최소다항식 차수가 n이면 [F(α):F]는?",
      "1,α,…,αⁿ⁻¹이 F-기저가 된다.",
      "n",
      "n!",
      "2n"
    ],
    "en": [
      "If the minimal polynomial of \\(\\alpha\\) over \\(F\\) has degree \\(n\\), what is \\([F(\\alpha):F]\\)?",
      "The elements \\(1,\\alpha,\\ldots,\\alpha^{n-1}\\) form an \\(F\\)-basis.",
      "\\(n\\)",
      "\\(n!\\)",
      "\\(2n\\)"
    ]
  },
  "field.extension.tower": {
    "source": [
      "F⊆K⊆L, [L:K]=3, [K:F]=4이면 [L:F]는?",
      "확장차수의 곱셈법칙이다.",
      "12",
      "7",
      "1"
    ],
    "en": [
      "If \\(F\\subseteq K\\subseteq L\\), \\([L:K]=3\\), and \\([K:F]=4\\), what is \\([L:F]\\)?",
      "Apply the tower law for extension degrees.",
      "12",
      "7",
      "1"
    ]
  },
  "field.extension.algebraic": {
    "source": [
      "유한 차수 체 확장 L/F에서 반드시 참인 것은?",
      "충분히 많은 원소의 거듭제곱은 F-선형종속이지만 정규성·분리성은 별도 조건이다.",
      "모든 L의 원소는 F 위 대수적이다",
      "L/F는 항상 정규이다",
      "L/F는 항상 분리적이다"
    ],
    "en": [
      "What must hold for a finite-degree field extension \\(L/F\\)?",
      "Sufficiently many powers of each element are linearly dependent over \\(F\\). Normality and separability are separate conditions.",
      "Every element of \\(L\\) is algebraic over \\(F\\).",
      "\\(L/F\\) is always normal.",
      "\\(L/F\\) is always separable."
    ]
  },
  "field.extension.quadratic": {
    "source": [
      "[ℚ(√2,√3):ℚ]는?",
      "√3은 ℚ(√2)에 속하지 않고 그 위에서 이차방정식을 만족하므로 탑 법칙을 적용한다.",
      "4",
      "2",
      "8"
    ],
    "en": [
      "What is \\([\\mathbb Q(\\sqrt2,\\sqrt3):\\mathbb Q]\\)?",
      "The element \\(\\sqrt3\\) is not in \\(\\mathbb Q(\\sqrt2)\\) but satisfies a quadratic equation over it, so apply the tower law.",
      "4",
      "2",
      "8"
    ]
  },
  "field.extension.normal": {
    "source": [
      "ℚ(∛2)/ℚ가 정규 확장이 아닌 이유는?",
      "기약 다항식이 하나의 근을 포함하지만 완전히 분해되지 않는다.",
      "x³−2의 다른 두 복소근이 이 실수체에 없다",
      "차수가 3이기 때문이다",
      "특성이 0이기 때문이다"
    ],
    "en": [
      "Why is \\(\\mathbb Q(\\sqrt[3]2)/\\mathbb Q\\) not a normal extension?",
      "An irreducible polynomial has one root in the extension but does not split completely.",
      "The other two complex roots of \\(x^3-2\\) are not in this real field.",
      "Because the degree is \\(3\\).",
      "Because the characteristic is zero."
    ]
  },
  "field.extension.finite": {
    "source": [
      "F₅ 위 차수 3인 유한 확장의 원소 수는?",
      "3차원 F₅-벡터공간의 원소 수는 5³이다.",
      "125",
      "15",
      "25"
    ],
    "en": [
      "How many elements does a degree-three extension of \\(\\mathbb F_5\\) have?",
      "A three-dimensional vector space over \\(\\mathbb F_5\\) has \\(5^3\\) elements.",
      "125",
      "15",
      "25"
    ]
  },
  "field.extension.minimal": {
    "source": [
      "ℚ 위 √2+√3의 최소다항식은?",
      "제곱하면 5+2√6이다. α⁻¹=√3−√2이므로 α가 생성하는 체는 ℚ(√2,√3), 차수 4이다.",
      "x⁴−10x²+1",
      "x²−5",
      "x⁴−5x²+6"
    ],
    "en": [
      "What is the minimal polynomial of \\(\\sqrt2+\\sqrt3\\) over \\(\\mathbb Q\\)?",
      "Squaring gives \\(5+2\\sqrt6\\). Since \\(\\alpha^{-1}=\\sqrt3-\\sqrt2\\), the field generated by \\(\\alpha\\) is \\(\\mathbb Q(\\sqrt2,\\sqrt3)\\), of degree \\(4\\).",
      "\\(x^4-10x^2+1\\)",
      "\\(x^2-5\\)",
      "\\(x^4-5x^2+6\\)"
    ]
  },
  "field.extension.inseparable": {
    "source": [
      "K=Fₚ(t)에서 Xᵖ−t의 분리성은?",
      "Fₚ[t]에서 소원 t에 대한 Eisenstein 판정으로 기약이고 도함수는 0이다.",
      "기약이지만 비분리적이다",
      "서로 다른 p개의 근을 가진다",
      "K에서 일차식들로 분해된다"
    ],
    "en": [
      "What is true of the separability of \\(X^p-t\\) over \\(K=\\mathbb F_p(t)\\)?",
      "It is irreducible by Eisenstein's criterion at \\(t\\) in \\(\\mathbb F_p[t]\\), and its derivative is zero.",
      "It is irreducible but inseparable.",
      "It has \\(p\\) distinct roots.",
      "It splits into linear factors over \\(K\\)."
    ]
  },
  "field.extension.algebraic-closed": {
    "source": [
      "대수적으로 닫힌 체 F의 유한 확장 L/F는?",
      "모든 대수적 원소의 최소다항식은 일차이다.",
      "L=F",
      "항상 차수 2",
      "항상 무한 차수"
    ],
    "en": [
      "What can be said about a finite extension \\(L/F\\) of an algebraically closed field \\(F\\)?",
      "The minimal polynomial of each algebraic element is linear.",
      "\\(L=F\\)",
      "Always degree two",
      "Always infinite degree"
    ]
  },
  "field.extension.degree-div": {
    "source": [
      "[L:F]=15인 체 확장의 중간체 K의 [K:F]로 불가능한 것은?",
      "탑 법칙으로 [K:F]는 15의 약수이다.",
      "6",
      "3",
      "5"
    ],
    "en": [
      "For an extension \\([L:F]=15\\), which cannot be the degree \\([K:F]\\) of an intermediate field \\(K\\)?",
      "By the tower law, \\([K:F]\\) divides \\(15\\).",
      "6",
      "3",
      "5"
    ]
  },
  "field.extension.field-of-fractions": {
    "source": [
      "정역 R의 분수체에 대한 설명으로 옳은 것은?",
      "분수체는 a/b (a,b∈R,b≠0)의 동치류로 구성된다.",
      "R의 모든 비영 원소를 가역으로 만드는 최소 체이다",
      "항상 유한체이다",
      "R의 모든 비영 원소를 0으로 보내는 체이다"
    ],
    "en": [
      "Which statement about the fraction field of an integral domain \\(R\\) is correct?",
      "The fraction field consists of equivalence classes of fractions \\(a/b\\) with \\(a,b\\in R\\) and \\(b\\ne0\\).",
      "It is the smallest field in which every nonzero element of \\(R\\) is invertible.",
      "It is always finite.",
      "It sends every nonzero element of \\(R\\) to zero."
    ]
  },
  "field.extension.finite-char": {
    "source": [
      "유한체의 특성이 p이고 원소 수가 q이면?",
      "소체 Fₚ 위의 유한 차원 벡터공간이다.",
      "p는 소수이고 q=pⁿ인 양의 정수 n이 있다",
      "p는 임의 합성수이다",
      "q=p 항상"
    ],
    "en": [
      "If a finite field has characteristic \\(p\\) and \\(q\\) elements, what follows?",
      "It is a finite-dimensional vector space over its prime subfield \\(\\mathbb F_p\\).",
      "The number \\(p\\) is prime and \\(q=p^n\\) for some positive integer \\(n\\).",
      "The number \\(p\\) is an arbitrary composite integer.",
      "Always \\(q=p\\)."
    ]
  },
  "field.extension.inseparable-degree": {
    "source": [
      "Fₚ(t)에서 t의 p제곱근 α를 첨가한 확장의 차수는?",
      "Xᵖ−t가 t에 대한 Eisenstein 판정으로 기약이다.",
      "p",
      "1",
      "p²"
    ],
    "en": [
      "What is the degree of the extension obtained by adjoining a \\(p\\)th root \\(\\alpha\\) of \\(t\\) to \\(\\mathbb F_p(t)\\)?",
      "The polynomial \\(X^p-t\\) is irreducible by Eisenstein's criterion at \\(t\\).",
      "\\(p\\)",
      "1",
      "\\(p^2\\)"
    ]
  },
  "field.galois.criterion": {
    "source": [
      "유한 차수의 체 확장 L/F가 갈루아 확장일 필요충분조건은?",
      "유한 Galois 확장의 표준 판정법이다.",
      "정규이고 분리적이다",
      "대수적이다",
      "차수가 소수이다"
    ],
    "en": [
      "Which condition is necessary and sufficient for a finite-degree field extension \\(L/F\\) to be Galois?",
      "This is the standard criterion for a finite Galois extension.",
      "It is normal and separable.",
      "It is algebraic.",
      "Its degree is prime."
    ]
  },
  "field.galois.fixed": {
    "source": [
      "유한 Galois 확장 L/F의 중간체 K에 대응하는 부분군은?",
      "K를 점별로 고정하는 자기동형사상들의 부분군이다.",
      "Gal(L/K)",
      "Gal(K/F)가 항상 정의되는 군",
      "Gal(L/F)의 중심"
    ],
    "en": [
      "Which subgroup corresponds to an intermediate field \\(K\\) of a finite Galois extension \\(L/F\\)?",
      "It consists of the automorphisms fixing \\(K\\) pointwise.",
      "\\(\\operatorname{Gal}(L/K)\\)",
      "The group \\(\\operatorname{Gal}(K/F)\\), which is always defined",
      "The center of \\(\\operatorname{Gal}(L/F)\\)"
    ]
  },
  "field.galois.normal": {
    "source": [
      "유한 Galois 확장 L/F에서 중간체 K/F가 Galois일 필요충분조건은?",
      "Galois 대응에서 정규 부분군에 대응하는 중간 확장이 Galois이다.",
      "Gal(L/K)◁Gal(L/F)",
      "Gal(L/K)가 아벨군",
      "[K:F]가 2 이상"
    ],
    "en": [
      "For a finite Galois extension \\(L/F\\), when is an intermediate extension \\(K/F\\) Galois?",
      "Under the Galois correspondence, normal subgroups correspond to Galois intermediate extensions.",
      "\\(\\operatorname{Gal}(L/K)\\triangleleft\\operatorname{Gal}(L/F)\\)",
      "\\(\\operatorname{Gal}(L/K)\\) is abelian.",
      "\\([K:F]\\ge2\\)"
    ]
  },
  "field.galois.finite": {
    "source": [
      "Gal(F₈₁/F₃)의 구조와 생성원은?",
      "81=3⁴이며 Frobenius가 차수 4의 Galois 군을 생성한다.",
      "위수 4인 순환군, x↦x³",
      "위수 81인 순환군, x↦x³",
      "위수 3인 순환군, x↦x⁴"
    ],
    "en": [
      "What are the structure and a generator of \\(\\operatorname{Gal}(\\mathbb F_{81}/\\mathbb F_3)\\)?",
      "Since \\(81=3^4\\), the Frobenius generates the Galois group of order \\(4\\).",
      "A cyclic group of order \\(4\\), generated by \\(x\\mapsto x^3\\)",
      "A cyclic group of order \\(81\\), generated by \\(x\\mapsto x^3\\)",
      "A cyclic group of order \\(3\\), generated by \\(x\\mapsto x^4\\)"
    ]
  },
  "field.galois.split": {
    "source": [
      "x³−2의 ℚ 위 분해체의 차수는?",
      "실근 ∛2가 차수 3, 원시 3제곱근 ω가 그 실수체 위 차수 2이므로 전체 차수는 6이다.",
      "6",
      "3",
      "9"
    ],
    "en": [
      "What is the degree of the splitting field of \\(x^3-2\\) over \\(\\mathbb Q\\)?",
      "The real root \\(\\sqrt[3]2\\) has degree \\(3\\), and a primitive cube root of unity \\(\\omega\\) has degree \\(2\\) over that real field, giving total degree \\(6\\).",
      "6",
      "3",
      "9"
    ]
  },
  "field.galois.biquad": {
    "source": [
      "Gal(ℚ(√2,√3)/ℚ)는 무엇과 동형인가?",
      "두 제곱근의 부호를 독립적으로 바꾸며 모든 비항등 자기동형사상의 위수는 2이다.",
      "C₂×C₂",
      "C₄",
      "S₃"
    ],
    "en": [
      "To which group is \\(\\operatorname{Gal}(\\mathbb Q(\\sqrt2,\\sqrt3)/\\mathbb Q)\\) isomorphic?",
      "The signs of the two square roots may be changed independently, and every nonidentity automorphism has order \\(2\\).",
      "\\(C_2\\times C_2\\)",
      "\\(C_4\\)",
      "\\(S_3\\)"
    ]
  },
  "field.galois.cyclo": {
    "source": [
      "ℚ(ζ₇)/ℚ의 Galois 군은?",
      "(ℤ/7ℤ)×는 위수 6인 순환군이다.",
      "C₆",
      "C₇",
      "C₂×C₂"
    ],
    "en": [
      "What is the Galois group of \\(\\mathbb Q(\\zeta_7)/\\mathbb Q\\)?",
      "The unit group \\((\\mathbb Z/7\\mathbb Z)^\\times\\) is cyclic of order \\(6\\).",
      "\\(C_6\\)",
      "\\(C_7\\)",
      "\\(C_2\\times C_2\\)"
    ]
  },
  "field.galois.degree": {
    "source": [
      "유한 Galois 확장 L/F에서 H≤Gal(L/F)의 고정체 Lᴴ에 대해?",
      "Galois 기본정리에서 고정체 위 확장차수가 부분군의 크기이다.",
      "[L:Lᴴ]=|H|",
      "[Lᴴ:F]=|H| 항상",
      "[L:Lᴴ]=[L:F] 항상"
    ],
    "en": [
      "For a finite Galois extension \\(L/F\\), let \\(L^H\\) be the fixed field of \\(H\\le\\operatorname{Gal}(L/F)\\). What holds?",
      "By the fundamental theorem of Galois theory, the degree over the fixed field is the order of the subgroup.",
      "\\([L:L^H]=|H|\\)",
      "Always \\([L^H:F]=|H|\\)",
      "Always \\([L:L^H]=[L:F]\\)"
    ]
  },
  "field.galois.separable": {
    "source": [
      "특성 0인 체의 대수적 확장에 대해 항상 참인 것은?",
      "특성 0의 모든 기약 다항식은 도함수와 서로소이다.",
      "분리적이다",
      "정규이다",
      "유한이다"
    ],
    "en": [
      "What is always true of an algebraic extension of a field of characteristic zero?",
      "Every irreducible polynomial in characteristic zero is relatively prime to its derivative.",
      "It is separable.",
      "It is normal.",
      "It is finite."
    ]
  },
  "field.galois.splitting": {
    "source": [
      "분리 다항식의 분해체는 원래 체 위에서?",
      "분해체는 유한 정규 확장이고 분리 다항식의 근으로 생성된다.",
      "유한 Galois 확장이다",
      "반드시 순환 확장이다",
      "반드시 차수 2이다"
    ],
    "en": [
      "What is the splitting field of a separable polynomial over its base field?",
      "It is a finite normal extension generated by roots of a separable polynomial.",
      "A finite Galois extension",
      "Necessarily a cyclic extension",
      "Necessarily an extension of degree two"
    ]
  },
  "field.galois.fixed-group": {
    "source": [
      "유한 Galois 확장 L/F에서 Gal(L/F) 전체의 고정체는?",
      "Galois 기본정리에서 전체 군은 기저체에 대응한다.",
      "F",
      "L 항상",
      "대수적 폐포"
    ],
    "en": [
      "What is the fixed field of the entire group \\(\\operatorname{Gal}(L/F)\\) for a finite Galois extension \\(L/F\\)?",
      "The entire group corresponds to the base field under the fundamental theorem of Galois theory.",
      "\\(F\\)",
      "Always \\(L\\)",
      "An algebraic closure"
    ]
  },
  "field.galois.intermediate": {
    "source": [
      "Gal(L/F)≅S₃인 유한 Galois 확장에서 차수 2인 중간체의 개수는?",
      "차수 2인 중간체는 지수 2, 즉 위수 3인 부분군에 대응한다. S₃에는 A₃ 하나뿐이다.",
      "1",
      "3",
      "2"
    ],
    "en": [
      "If \\(\\operatorname{Gal}(L/F)\\cong S_3\\) for a finite Galois extension, how many intermediate fields have degree two over \\(F\\)?",
      "Such fields correspond to subgroups of index two, hence order three. The only such subgroup of \\(S_3\\) is \\(A_3\\).",
      "1",
      "3",
      "2"
    ]
  },
  "field.galois.finite-subfield": {
    "source": [
      "F₆₄의 부분체 중 F₂ 위 차수 4인 것이 존재하는가?",
      "부분체 차수는 6의 약수여야 한다.",
      "존재하지 않는다",
      "정확히 하나 존재한다",
      "정확히 네 개 존재한다"
    ],
    "en": [
      "Does \\(\\mathbb F_{64}\\) have a subfield of degree four over \\(\\mathbb F_2\\)?",
      "The degree of a subfield must divide \\(6\\).",
      "No",
      "Exactly one exists.",
      "Exactly four exist."
    ]
  }
});
