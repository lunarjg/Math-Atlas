// Authored translations of the core algebra bank (group theory).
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
      "For positive integers \\(m,n\\), when is \\(C_m\\times C_n\\) cyclic?",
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
      "모든 안정자가 G이다"
    ],
    "en": [
      "What is equivalent to faithfulness of a group action?",
      "A faithful action means distinct group elements induce distinct permutations.",
      "The kernel of \\(G\\to\\operatorname{Sym}(X)\\) is trivial.",
      "Every orbit is a singleton.",
      "Every stabilizer is \\(G\\)."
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
  }
});
