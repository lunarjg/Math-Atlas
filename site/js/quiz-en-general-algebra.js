// Authored General Algebra translations, keyed by stable question ID.
'use strict';
MA.quizEnglish.register({
  "ga.priority.prelim.q01": {
    "source": [
      "정수 a,b가 모두 0인 경우를 제외할 때, aℤ+bℤ의 양의 생성원은 무엇인가?",
      "Bézout 항등식으로 aℤ+bℤ=gcd(a,b)ℤ이다.",
      "gcd(a,b)",
      "lcm(a,b)",
      "a+b"
    ],
    "en": [
      "For integers \\(a,b\\), not both zero, what is the positive generator of \\(a\\mathbb Z+b\\mathbb Z\\)?",
      "By Bézout's identity, \\(a\\mathbb Z+b\\mathbb Z=\\gcd(a,b)\\mathbb Z\\).",
      "\\(\\gcd(a,b)\\)",
      "\\(\\operatorname{lcm}(a,b)\\)",
      "\\(a+b\\)"
    ]
  },
  "ga.priority.prelim.q02": {
    "source": [
      "정수 a,b가 서로소일 때 ax+by=1을 만족하는 정수 x,y는?",
      "Bézout 항등식은 부호나 소수 여부와 무관하다.",
      "항상 존재한다",
      "a,b가 둘 다 소수일 때만 존재한다",
      "a,b가 양수일 때만 존재한다"
    ],
    "en": [
      "If integers \\(a,b\\) are relatively prime, what can be said about integers \\(x,y\\) satisfying \\(ax+by=1\\)?",
      "Bézout's identity does not require the integers to be positive or prime.",
      "They always exist.",
      "They exist only if both \\(a,b\\) are prime.",
      "They exist only if both \\(a,b\\) are positive."
    ]
  },
  "ga.priority.prelim.q03": {
    "source": [
      "gcd(252,198)을 계산하시오.",
      "252=198+54, 198=3·54+36, 54=36+18이다."
    ],
    "en": [
      "Compute \\(\\gcd(252,198)\\).",
      "\\(252=198+54,\\quad198=3\\cdot54+36,\\quad54=36+18\\)."
    ]
  },
  "ga.priority.prelim.q04": {
    "source": [
      "7x≡1 (mod 26)의 최소 양의 해를 구하시오.",
      "7·15=105=4·26+1이다."
    ],
    "en": [
      "Find the least positive solution to \\(7x\\equiv1\\pmod{26}\\).",
      "\\(7\\cdot15=105=4\\cdot26+1\\)."
    ]
  },
  "ga.priority.prelim.q05": {
    "source": [
      "a,b가 모두 c와 서로소가 아니지만 a+b는 c와 서로소인 예는?",
      "gcd(2,6)=2, gcd(3,6)=3이지만 gcd(5,6)=1이다.",
      "a=2, b=3, c=6",
      "a=2, b=4, c=6",
      "a=3, b=9, c=6"
    ],
    "en": [
      "Which example has neither \\(a\\) nor \\(b\\) relatively prime to \\(c\\), but \\(a+b\\) relatively prime to \\(c\\)?",
      "\\(\\gcd(2,6)=2,\\ \\gcd(3,6)=3,\\ \\gcd(5,6)=1\\).",
      "\\(a=2,b=3,c=6\\)",
      "\\(a=2,b=4,c=6\\)",
      "\\(a=3,b=9,c=6\\)"
    ]
  },
  "ga.priority.prelim.q06": {
    "source": [
      "정수 m,n이 서로소인 양의 정수이면 ℤ/(mn)ℤ는 어떤 환과 동형인가?",
      "중국인의 나머지 정리에서 두 ideal의 합이 ℤ이다.",
      "ℤ/mℤ × ℤ/nℤ",
      "ℤ/(m+n)ℤ",
      "ℤ/mℤ"
    ],
    "en": [
      "If \\(m,n\\) are relatively prime positive integers, to which ring is \\(\\mathbb Z/(mn)\\mathbb Z\\) isomorphic?",
      "The two ideals in the Chinese remainder theorem sum to \\(\\mathbb Z\\).",
      "\\(\\mathbb Z/m\\mathbb Z\\times\\mathbb Z/n\\mathbb Z\\)",
      "\\(\\mathbb Z/(m+n)\\mathbb Z\\)",
      "\\(\\mathbb Z/m\\mathbb Z\\)"
    ]
  },
  "ga.priority.products.q01": {
    "source": [
      "군 G=NH에서 내부 semidirect product G=N⋊H가 되기 위한 추가 조건은?",
      "N이 normal이고 분해가 유일해야 한다.",
      "N◁G, N∩H={e}",
      "H◁G, N=H",
      "N∩H=G"
    ],
    "en": [
      "For a group \\(G=NH\\), what additional conditions make \\(G=N\\rtimes H\\) an internal semidirect product?",
      "\\(N\\) must be normal and the decomposition must be unique.",
      "\\(N\\triangleleft G,\\ N\\cap H=\\{e\\}\\)",
      "\\(H\\triangleleft G,\\ N=H\\)",
      "\\(N\\cap H=G\\)"
    ]
  },
  "ga.priority.products.q02": {
    "source": [
      "외부 semidirect product N⋊H를 정의하는 action은 어떤 homomorphism으로 주어지는가?",
      "H의 작용이 N의 automorphism이어야 곱셈을 정의할 수 있다.",
      "H→Aut(N)",
      "H→N (임의의 함수)",
      "N→Aut(N)만 가능"
    ],
    "en": [
      "Which homomorphism specifies the action defining the external semidirect product \\(N\\rtimes H\\)?",
      "The action of \\(H\\) must be by automorphisms of \\(N\\) to define multiplication.",
      "\\(H\\to\\operatorname{Aut}(N)\\)",
      "\\(H\\to N\\) (an arbitrary function)",
      "Only \\(N\\to\\operatorname{Aut}(N)\\)"
    ]
  },
  "ga.priority.products.q03": {
    "source": [
      "G=N⋊H에서 H도 G의 normal subgroup이면?",
      "\\([N,H]\\subseteq N\\cap H=\\{e\\}\\)이므로 \\(N\\)의 모든 원소는 \\(H\\)의 모든 원소와 교환한다.",
      "G≅N×H",
      "G는 반드시 cyclic",
      "N이 trivial이다"
    ],
    "en": [
      "If \\(G=N\\rtimes H\\) and \\(H\\) is also normal in \\(G\\), what follows?",
      "Since \\([N,H]\\subseteq N\\cap H=\\{e\\}\\), the two subgroups commute elementwise.",
      "\\(G\\cong N\\times H\\)",
      "\\(G\\) is necessarily cyclic.",
      "\\(N\\) is trivial."
    ]
  },
  "ga.priority.products.q04": {
    "source": [
      "C₈×C₁₂에서 두 성분이 각각 generator인 원소의 order는?",
      "직접곱에서 원소의 order는 두 order의 lcm이다."
    ],
    "en": [
      "In \\(C_8\\times C_{12}\\), what is the order of an element whose two components are generators of their respective groups?",
      "The order of an element in a direct product is the least common multiple of the component orders."
    ]
  },
  "ga.priority.products.q05": {
    "source": [
      "C₄×C₂에서 order가 정확히 2인 원소의 개수는?",
      "2배가 0인 원소는 4개이며 identity를 제외한다."
    ],
    "en": [
      "How many elements of \\(C_4\\times C_2\\) have order exactly \\(2\\)?",
      "Four elements are killed by multiplication by \\(2\\); exclude the identity."
    ]
  },
  "ga.priority.products.q06": {
    "source": [
      "C₃⋊C₂에서 C₂가 C₃에 inversion으로 작용할 때 결과는?",
      "3-cycle과 transposition의 conjugation 관계가 S₃와 같다.",
      "S₃",
      "C₆",
      "C₃×C₃"
    ],
    "en": [
      "What group is \\(C_3\\rtimes C_2\\) when \\(C_2\\) acts on \\(C_3\\) by inversion?",
      "The conjugation relation between a 3-cycle and a transposition is the same as in \\(S_3\\).",
      "\\(S_3\\)",
      "\\(C_6\\)",
      "\\(C_3\\times C_3\\)"
    ]
  },
  "ga.priority.vector.q01": {
    "source": [
      "체 F 위 벡터공간 V의 dual space V*는 무엇인가?",
      "scalar-valued linear functional들의 벡터공간이다.",
      "Hom_F(V,F)",
      "V의 모든 부분공간의 집합",
      "End_F(V)"
    ],
    "en": [
      "What is the dual space \\(V^*\\) of a vector space \\(V\\) over a field \\(F\\)?",
      "It is the vector space of scalar-valued linear functionals.",
      "\\(\\operatorname{Hom}_F(V,F)\\)",
      "The set of all subspaces of \\(V\\)",
      "\\(\\operatorname{End}_F(V)\\)"
    ]
  },
  "ga.priority.vector.q02": {
    "source": [
      "유한차원 V에서 W≤V이면 dim(V/W)는?",
      "W의 basis를 V의 basis로 확장한다.",
      "dim V−dim W",
      "dim V+dim W",
      "dim W"
    ],
    "en": [
      "If \\(W\\le V\\) and \\(V\\) is finite-dimensional, what is \\(\\dim(V/W)\\)?",
      "Extend a basis of \\(W\\) to a basis of \\(V\\).",
      "\\(\\dim V-\\dim W\\)",
      "\\(\\dim V+\\dim W\\)",
      "\\(\\dim W\\)"
    ]
  },
  "ga.priority.vector.q03": {
    "source": [
      "F 위 8차원 벡터공간을 정의역으로 갖는 rank 3인 linear map의 nullity는?",
      "rank-nullity theorem으로 8−3=5이다."
    ],
    "en": [
      "What is the nullity of a linear map of rank \\(3\\) whose domain is an 8-dimensional vector space over \\(F\\)?",
      "By the rank-nullity theorem, \\(8-3=5\\)."
    ]
  },
  "ga.priority.vector.q04": {
    "source": [
      "F₃ 위 4차원 공간의 원소 수는?",
      "basis 좌표 네 개에 각각 세 가지 선택이 있다."
    ],
    "en": [
      "How many elements are in a 4-dimensional vector space over \\(\\mathbb F_3\\)?",
      "Each of the four basis coordinates has three possible values."
    ]
  },
  "ga.priority.vector.q05": {
    "source": [
      "F³에서 W=span{(1,0,0),(0,1,0)}의 annihilator W⁰는?",
      "W 위에서 0이어야 하므로 첫 두 계수가 0이다.",
      "span{세 번째 좌표 functional}",
      "span{첫 번째 좌표 functional}",
      "전체 dual space"
    ],
    "en": [
      "In \\(F^3\\), what is the annihilator \\(W^0\\) of \\(W=\\operatorname{span}\\{(1,0,0),(0,1,0)\\}\\)?",
      "A functional must vanish on \\(W\\), so its first two coefficients are zero.",
      "The span of the third coordinate functional",
      "The span of the first coordinate functional",
      "The entire dual space"
    ]
  },
  "ga.priority.vector.q06": {
    "source": [
      "무한차원 벡터공간에서 injective endomorphism이 surjective일 필요 없음을 보이는 예는?",
      "x를 곱하면 단사이지만 상수 1은 image에 없다.",
      "F[x]에서 f↦xf",
      "F[x]에서 f↦f",
      "F[x]에서 f↦0"
    ],
    "en": [
      "Which example shows that an injective endomorphism of an infinite-dimensional vector space need not be surjective?",
      "Multiplication by \\(x\\) is injective, but the constant polynomial \\(1\\) is not in its image.",
      "\\(f\\mapsto xf\\) on \\(F[x]\\)",
      "\\(f\\mapsto f\\) on \\(F[x]\\)",
      "\\(f\\mapsto0\\) on \\(F[x]\\)"
    ]
  },
  "ga.priority.commgeom.q01": {
    "source": [
      "단위원을 갖는 가환환 R의 진아이디얼 p가 소 아이디얼일 필요충분조건은?",
      "R/p가 integral domain이라는 조건과 동치이다.",
      "ab∈p이면 a∈p 또는 b∈p",
      "ab∈p이면 a,b 모두 p에 속한다",
      "p가 유일한 proper ideal이다"
    ],
    "en": [
      "Which condition is necessary and sufficient for a proper ideal \\(\\mathfrak p\\) of a commutative ring \\(R\\) with identity to be prime?",
      "This is equivalent to \\(R/\\mathfrak p\\) being an integral domain.",
      "If \\(ab\\in\\mathfrak p\\), then \\(a\\in\\mathfrak p\\) or \\(b\\in\\mathfrak p\\).",
      "If \\(ab\\in\\mathfrak p\\), then both \\(a,b\\in\\mathfrak p\\).",
      "\\(\\mathfrak p\\) is the only proper ideal."
    ]
  },
  "ga.priority.commgeom.q02": {
    "source": [
      "체 k 위 k[x,y]의 ideal I에 대한 affine zero set V(I)⊆k²는?",
      "공통 영점의 집합을 취한다.",
      "I의 모든 polynomial이 동시에 0이 되는 점들",
      "I에 속한 polynomial들의 계수 집합",
      "I의 모든 polynomial이 0이 아닌 점들"
    ],
    "en": [
      "For an ideal \\(I\\) of \\(k[x,y]\\) over a field \\(k\\), what is the affine zero set \\(V(I)\\subseteq k^2\\)?",
      "Take the set of common zeros.",
      "The points at which every polynomial in \\(I\\) vanishes",
      "The set of coefficients of polynomials in \\(I\\)",
      "The points at which every polynomial in \\(I\\) is nonzero"
    ]
  },
  "ga.priority.commgeom.q03": {
    "source": [
      "algebraically closed field k 위 ideal I⊂k[x₁,…,xₙ]에 대해 strong Nullstellensatz는 무엇을 주는가?",
      "강한 Nullstellensatz에서 vanishing ideal은 radical이다.",
      "I(V(I))=√I",
      "I(V(I))=I² 항상",
      "V(I)=∅ 항상"
    ],
    "en": [
      "What does the strong Nullstellensatz give for an ideal \\(I\\subset k[x_1,\\ldots,x_n]\\) over an algebraically closed field \\(k\\)?",
      "The strong Nullstellensatz identifies the vanishing ideal with the radical.",
      "\\(I(V(I))=\\sqrt I\\)",
      "Always \\(I(V(I))=I^2\\)",
      "Always \\(V(I)=\\varnothing\\)"
    ]
  },
  "ga.priority.commgeom.q04": {
    "source": [
      "k[x,y]/(x,y)에서 k-vector space dimension은?",
      "x,y가 0이 되므로 quotient는 k이다."
    ],
    "en": [
      "What is the dimension of \\(k[x,y]/(x,y)\\) as a \\(k\\)-vector space?",
      "Both \\(x,y\\) become zero, so the quotient is \\(k\\)."
    ]
  },
  "ga.priority.commgeom.q05": {
    "source": [
      "ℚ[x]의 maximal ideal이지만 ℚ에서 영점을 갖지 않는 polynomial ideal은?",
      "x²+1은 ℚ에서 irreducible이므로 maximal ideal을 생성한다.",
      "(x²+1)",
      "(x−1)",
      "(x)"
    ],
    "en": [
      "Which polynomial ideal is maximal in \\(\\mathbb Q[x]\\) but has no zero in \\(\\mathbb Q\\)?",
      "The polynomial \\(x^2+1\\) is irreducible over \\(\\mathbb Q\\), so it generates a maximal ideal.",
      "\\((x^2+1)\\)",
      "\\((x-1)\\)",
      "\\((x)\\)"
    ]
  },
  "ga.priority.commgeom.q06": {
    "source": [
      "체 k 위 k[x,y]에서 V(xy)⊆k²는 어떤 집합인가?",
      "체에서는 xy=0 iff x=0 또는 y=0이다.",
      "두 coordinate axes의 합집합",
      "두 coordinate axes의 교집합",
      "직선 y=x"
    ],
    "en": [
      "Over a field \\(k\\), what is \\(V(xy)\\subseteq k^2\\) for \\(xy\\in k[x,y]\\)?",
      "In a field, \\(xy=0\\) if and only if \\(x=0\\) or \\(y=0\\).",
      "The union of the two coordinate axes",
      "The intersection of the two coordinate axes",
      "The line \\(y=x\\)"
    ]
  },
  "ga.priority.dvr.q01": {
    "source": [
      "discrete valuation ring R의 nonzero maximal ideal은 어떤 형태인가?",
      "DVR의 nonzero ideal은 (πⁿ) 꼴이다.",
      "uniformizer π가 생성하는 (π)",
      "반드시 zero ideal",
      "생성원이 없는 ideal"
    ],
    "en": [
      "What form does the nonzero maximal ideal of a discrete valuation ring \\(R\\) take?",
      "Every nonzero ideal in a DVR has the form \\((\\pi^n)\\).",
      "The ideal \\((\\pi)\\) generated by a uniformizer \\(\\pi\\)",
      "Necessarily the zero ideal",
      "An ideal without a generator"
    ]
  },
  "ga.priority.dvr.q02": {
    "source": [
      "Dedekind domain의 표준 조건은?",
      "여기서는 field가 아닌 Dedekind domain의 관례를 사용한다.",
      "Noetherian, integrally closed, Krull dimension 1인 domain",
      "모든 ideal이 maximal인 ring",
      "임의의 field extension"
    ],
    "en": [
      "What are the standard defining conditions for a Dedekind domain?",
      "We use the convention that a Dedekind domain is not a field.",
      "A Noetherian integrally closed domain of Krull dimension \\(1\\)",
      "A ring in which every ideal is maximal",
      "An arbitrary field extension"
    ]
  },
  "ga.priority.dvr.q03": {
    "source": [
      "Dedekind domain의 nonzero proper ideal은 어떻게 분해되는가?",
      "ideal factorization은 원소의 unique factorization보다 일반적이다.",
      "nonzero prime ideal들의 유일한 유한 곱",
      "원소들의 덧셈으로만 분해된다",
      "항상 하나의 prime ideal이다"
    ],
    "en": [
      "How does a nonzero proper ideal of a Dedekind domain factor?",
      "Unique factorization of ideals is more general than unique factorization of elements.",
      "A unique finite product of nonzero prime ideals",
      "Only as a sum of elements",
      "Always a single prime ideal"
    ]
  },
  "ga.priority.dvr.q04": {
    "source": [
      "t-adic valuation v(t)=1일 때 v(t⁷/t³)은?",
      "valuation은 곱에 대해 더해지고 몫에 대해 뺀다."
    ],
    "en": [
      "If a \\(t\\)-adic valuation satisfies \\(v(t)=1\\), what is \\(v(t^7/t^3)\\)?",
      "A valuation is additive on products and subtractive on quotients."
    ]
  },
  "ga.priority.dvr.q05": {
    "source": [
      "이산값매김환에서 π가 균등화원이고 (π²)+(π⁵)=(πⁿ)이면 n은?",
      "(π⁵)⊂(π²)이므로 합은 (π²)이다."
    ],
    "en": [
      "In a discrete valuation ring with uniformizer \\(\\pi\\), suppose \\((\\pi^2)+(\\pi^5)=(\\pi^n)\\). Find \\(n\\).",
      "Since \\((\\pi^5)\\subset(\\pi^2)\\), the sum is \\((\\pi^2)\\)."
    ]
  },
  "ga.priority.dvr.q06": {
    "source": [
      "commutative Artinian integral domain은 무엇인가?",
      "a≠0이면 (aⁿ)의 descending chain이 안정화되고 cancellation으로 a가 unit임을 얻는다.",
      "field",
      "항상 ℤ와 동형인 ring",
      "zero ring"
    ],
    "en": [
      "What is a commutative Artinian integral domain?",
      "For \\(a\\ne0\\), the descending chain of ideals \\((a^n)\\) stabilizes; cancellation shows that \\(a\\) is a unit.",
      "A field",
      "A ring always isomorphic to \\(\\mathbb Z\\)",
      "The zero ring"
    ]
  },
  "ga.priority.rep.q01": {
    "source": [
      "field k 위 group representation ρ의 표준 정의는?",
      "각 group element에 invertible linear operator를 대응시킨다.",
      "ρ:G→GL(V)인 group homomorphism",
      "ρ:G→V인 arbitrary function",
      "ρ:G→k[V]인 surjection"
    ],
    "en": [
      "What is the standard definition of a group representation \\(\\rho\\) over a field \\(k\\)?",
      "It assigns an invertible linear operator to each group element.",
      "A group homomorphism \\(\\rho:G\\to\\operatorname{GL}(V)\\)",
      "An arbitrary function \\(\\rho:G\\to V\\)",
      "A surjection \\(\\rho:G\\to k[V]\\)"
    ]
  },
  "ga.priority.rep.q02": {
    "source": [
      "ρ:G→GL(V)에서 invariant subspace W란?",
      "g의 inverse까지 고려하면 ρ(g)W=W이다.",
      "모든 \\(g\\in G\\)에 대해 \\(\\rho(g)W\\subseteq W\\)",
      "모든 g∈G에 대해 ρ(g)W={0}",
      "W가 반드시 1차원"
    ],
    "en": [
      "What is an invariant subspace \\(W\\) of a representation \\(\\rho:G\\to\\operatorname{GL}(V)\\)?",
      "Considering inverses as well gives \\(\\rho(g)W=W\\).",
      "\\(\\rho(g)W\\subseteq W\\) for every \\(g\\in G\\)",
      "\\(\\rho(g)W=\\{0\\}\\) for every \\(g\\in G\\)",
      "\\(W\\) must be one-dimensional."
    ]
  },
  "ga.priority.rep.q03": {
    "source": [
      "Maschke theorem에서 finite group G의 k-representation이 completely reducible이 되는 표준 가정은?",
      "|G|가 k에서 가역이면 projection을 평균화하여 invariant complement를 얻는다.",
      "char(k)=0 또는 char(k)=p>0이고 p∤|G|",
      "char(k)=p>0이고 p∣|G|",
      "G가 반드시 cyclic이다"
    ],
    "en": [
      "Under what standard hypothesis does Maschke's theorem guarantee complete reducibility of a representation of a finite group \\(G\\) over \\(k\\)?",
      "If \\(|G|\\) is invertible in \\(k\\), averaging a projection gives an invariant complement.",
      "\\(\\operatorname{char}(k)=0\\), or \\(\\operatorname{char}(k)=p>0\\) and \\(p\\nmid |G|\\)",
      "\\(\\operatorname{char}(k)=p>0\\) and \\(p\\mid |G|\\)",
      "\\(G\\) must be cyclic."
    ]
  },
  "ga.priority.rep.q04": {
    "source": [
      "order 7인 finite group의 regular representation은 몇 차원인가?",
      "group algebra의 basis가 group elements이다."
    ],
    "en": [
      "What is the dimension of the regular representation of a finite group of order \\(7\\)?",
      "The group elements form a basis of the group algebra."
    ]
  },
  "ga.priority.rep.q05": {
    "source": [
      "같은 체 위 2차원 representation과 5차원 representation의 tensor product dimension은?",
      "두 기저에서 원소를 하나씩 골라 만든 순수 텐서가 기저를 이루므로 차원은 2×5=10이다."
    ],
    "en": [
      "What is the dimension of the tensor product of a 2-dimensional and a 5-dimensional representation over the same field?",
      "The tensors \\(v_i\\otimes w_j\\) of basis vectors form a basis with \\(2\\cdot5=10\\) elements."
    ]
  },
  "ga.priority.rep.q06": {
    "source": [
      "F₂ 위 C₂의 nontrivial 2차원 representation에서 generator가 [[1,1],[0,1]]로 작용하면?",
      "유일한 invariant line이 있고 invariant complement는 없다.",
      "irreducible은 아니고 completely reducible도 아니다",
      "두 trivial representations의 direct sum이다",
      "generator의 order가 3이다"
    ],
    "en": [
      "Consider a nontrivial 2-dimensional representation of \\(C_2\\) over \\(\\mathbb F_2\\) whose generator acts by \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\). What follows?",
      "There is a unique invariant line and it has no invariant complement.",
      "It is neither irreducible nor completely reducible.",
      "It is a direct sum of two trivial representations.",
      "The generator has order \\(3\\)."
    ]
  },
  "ga.priority.chars.q01": {
    "source": [
      "complex representation ρ의 character χ(g)는 무엇인가?",
      "character는 trace이고 conjugacy class에서 일정하다.",
      "tr(ρ(g))",
      "det(ρ(g))",
      "rank(ρ(g))"
    ],
    "en": [
      "What is the character \\(\\chi(g)\\) of a complex representation \\(\\rho\\)?",
      "The character is the trace and is constant on conjugacy classes.",
      "\\(\\operatorname{tr}(\\rho(g))\\)",
      "\\(\\det(\\rho(g))\\)",
      "\\(\\operatorname{rank}(\\rho(g))\\)"
    ]
  },
  "ga.priority.chars.q02": {
    "source": [
      "finite group의 irreducible complex character 수는?",
      "irreducible characters가 class functions 공간의 orthonormal basis이다.",
      "conjugacy class의 수",
      "group order의 제곱",
      "항상 1"
    ],
    "en": [
      "How many irreducible complex characters does a finite group have?",
      "The irreducible characters form an orthonormal basis of the space of class functions.",
      "The number of conjugacy classes",
      "The square of the group order",
      "Always \\(1\\)"
    ]
  },
  "ga.priority.chars.q03": {
    "source": [
      "S₃의 standard 2차원 character가 transposition에서 갖는 값은?",
      "3차원 permutation character는 fixed point 수 1이고 trivial summand 1을 빼면 0이다."
    ],
    "en": [
      "What is the value of the standard 2-dimensional character of \\(S_3\\) at a transposition?",
      "The 3-dimensional permutation character is \\(1\\), the number of fixed points; subtract \\(1\\) for the trivial summand to obtain \\(0\\)."
    ]
  },
  "ga.priority.chars.q04": {
    "source": [
      "finite group의 irreducible complex character degrees가 1,1,2,2,2이면 group order는?",
      "degrees의 제곱합은 1+1+4+4+4=14이다."
    ],
    "en": [
      "If the degrees of the irreducible complex characters of a finite group are \\(1,1,2,2,2\\), what is its order?",
      "The sum of squared degrees is \\(1+1+4+4+4=14\\)."
    ]
  },
  "ga.priority.chars.q05": {
    "source": [
      "유한 집합 위의 복소 순열표현에서 지표 χ(g)는 무엇을 세는가?",
      "permutation matrix의 diagonal 1의 개수를 세면 된다.",
      "g가 고정하는 집합의 원소 수",
      "g의 order",
      "g가 움직이는 모든 점의 수"
    ],
    "en": [
      "What does the character \\(\\chi(g)\\) of a complex permutation representation on a finite set count?",
      "Count the diagonal entries equal to \\(1\\) in the permutation matrix.",
      "The number of elements fixed by \\(g\\)",
      "The order of \\(g\\)",
      "The number of all points moved by \\(g\\)"
    ]
  },
  "ga.priority.chars.q06": {
    "source": [
      "유한군 G의 유한차원 complex representations V,W의 character inner product ⟨χ_V,χ_W⟩는?",
      "irreducible multiplicities의 곱을 합하면 두 값이 일치한다.",
      "dim_C Hom_G(V,W)",
      "dim_C(V)+dim_C(W)",
      "항상 0"
    ],
    "en": [
      "For finite-dimensional complex representations \\(V,W\\) of a finite group \\(G\\), what is \\(\\langle\\chi_V,\\chi_W\\rangle\\)?",
      "Both quantities equal the sum of the products of irreducible multiplicities.",
      "\\(\\dim_{\\mathbb C}\\operatorname{Hom}_G(V,W)\\)",
      "\\(\\dim_{\\mathbb C}V+\\dim_{\\mathbb C}W\\)",
      "Always \\(0\\)"
    ]
  },
  "ga.priority.finitefield.q01": {
    "source": [
      "finite field의 order가 될 수 있는 양의 정수의 형태는?",
      "prime subfield 위 유한차원 벡터공간이다.",
      "pⁿ (p prime, n≥1)",
      "모든 양의 정수",
      "서로 다른 두 소수의 곱만"
    ],
    "en": [
      "Which positive integers can occur as the order of a finite field?",
      "A finite field is a finite-dimensional vector space over its prime subfield.",
      "\\(p^n\\), where \\(p\\) is prime and \\(n\\ge1\\)",
      "All positive integers",
      "Only products of two distinct primes"
    ]
  },
  "ga.priority.finitefield.q02": {
    "source": [
      "소수 p와 양의 정수 m,n에 대해 같은 algebraic closure 안에서 F_{p^n}⊆F_{p^m}일 조건은?",
      "필요성은 tower law, 충분성은 n∣m일 때 x^(p^n)−x의 모든 근이 F_{p^m}에 속한다는 사실에서 따른다.",
      "n이 m을 나눈다",
      "m이 n을 나눈다",
      "gcd(n,m)=1"
    ],
    "en": [
      "For a prime \\(p\\) and positive integers \\(m,n\\), when does \\(\\mathbb F_{p^n}\\subseteq\\mathbb F_{p^m}\\) inside a common algebraic closure?",
      "Necessity follows from the tower law. For sufficiency, if \\(n\\mid m\\), every root of \\(x^{p^n}-x\\) lies in \\(\\mathbb F_{p^m}\\).",
      "\\(n\\) divides \\(m\\).",
      "\\(m\\) divides \\(n\\).",
      "\\(\\gcd(n,m)=1\\)"
    ]
  },
  "ga.priority.finitefield.q03": {
    "source": [
      "F₁₆의 multiplicative group order는?",
      "zero를 제외한 원소 전체가 multiplicative group이다."
    ],
    "en": [
      "What is the order of the multiplicative group of \\(\\mathbb F_{16}\\)?",
      "The multiplicative group consists of all nonzero elements."
    ]
  },
  "ga.priority.finitefield.q04": {
    "source": [
      "F₈₁의 Frobenius x↦x³가 갖는 automorphism order는?",
      "81=3⁴이며 Frobenius가 Galois group을 생성한다."
    ],
    "en": [
      "What is the order of the Frobenius automorphism \\(x\\mapsto x^3\\) of \\(\\mathbb F_{81}\\)?",
      "\\(81=3^4\\), and Frobenius generates the Galois group."
    ]
  },
  "ga.priority.finitefield.q05": {
    "source": [
      "F₂[x]에서 x⁸−x의 irreducible factor들의 degree는?",
      "x^(2³)−x에는 degree가 3의 약수인 monic irreducible이 한 번씩 나타난다.",
      "1 또는 3",
      "2 또는 4",
      "8만"
    ],
    "en": [
      "What are the degrees of the irreducible factors of \\(x^8-x\\) in \\(\\mathbb F_2[x]\\)?",
      "\\(x^{2^3}-x\\) contains each monic irreducible polynomial whose degree divides \\(3\\), exactly once.",
      "\\(1\\) or \\(3\\)",
      "\\(2\\) or \\(4\\)",
      "Only \\(8\\)"
    ]
  },
  "ga.priority.finitefield.q06": {
    "source": [
      "F₄의 additive group과 multiplicative group을 바르게 나타낸 것은?",
      "characteristic 2에서 additive group은 elementary abelian이고 nonzero 원소는 3개이다.",
      "C₂×C₂와 C₃",
      "C₄와 C₄",
      "C₂와 C₂"
    ],
    "en": [
      "Which correctly describes the additive and multiplicative groups of \\(\\mathbb F_4\\)?",
      "In characteristic \\(2\\), the additive group is elementary abelian, and there are three nonzero elements.",
      "\\(C_2\\times C_2\\) and \\(C_3\\)",
      "\\(C_4\\) and \\(C_4\\)",
      "\\(C_2\\) and \\(C_2\\)"
    ]
  },
  "ga.priority.freegroups.q01": {
    "source": [
      "집합 X 위 free group F(X)의 universal property는? (G는 임의의 군.)",
      "generator의 이미지가 homomorphism을 유일하게 결정한다.",
      "모든 함수 X→G가 유일한 homomorphism F(X)→G로 확장된다",
      "모든 함수 F(X)→G가 injective이다",
      "모든 G가 F(X)와 동형이다"
    ],
    "en": [
      "What is the universal property of the free group \\(F(X)\\) on a set \\(X\\), where \\(G\\) is any group?",
      "The images of the generators uniquely determine the homomorphism.",
      "Every function \\(X\\to G\\) extends to a unique homomorphism \\(F(X)\\to G\\).",
      "Every function \\(F(X)\\to G\\) is injective.",
      "Every \\(G\\) is isomorphic to \\(F(X)\\)."
    ]
  },
  "ga.priority.freegroups.q02": {
    "source": [
      "group presentation ⟨X | R⟩에서 relators R의 역할은?",
      "quotient를 위해 normal closure가 필요하다.",
      "F(X)에서 R의 normal closure로 quotient한다",
      "R의 원소를 F(X)에서 제거한다",
      "R을 subgroup으로 단순히 나눈다"
    ],
    "en": [
      "What is the role of the relators \\(R\\) in a group presentation \\(\\langle X\\mid R\\rangle\\)?",
      "The normal closure is needed to form the quotient.",
      "Take the quotient of \\(F(X)\\) by the normal closure of \\(R\\).",
      "Remove the elements of \\(R\\) from \\(F(X)\\).",
      "Simply quotient by \\(R\\) as a subgroup."
    ]
  },
  "ga.priority.freegroups.q03": {
    "source": [
      "free group의 subgroup에 대한 Nielsen–Schreier theorem은?",
      "free rank는 원래 rank보다 클 수도 있다.",
      "모든 subgroup은 free이다",
      "모든 subgroup은 finite이다",
      "모든 subgroup은 cyclic이다"
    ],
    "en": [
      "What does the Nielsen–Schreier theorem say about subgroups of free groups?",
      "A subgroup's free rank can be larger than that of the original group.",
      "Every subgroup is free.",
      "Every subgroup is finite.",
      "Every subgroup is cyclic."
    ]
  },
  "ga.priority.freegroups.q04": {
    "source": [
      "rank 3인 free group의 index 4 subgroup의 rank는?",
      "Schreier formula: 1+4(3−1)=9이다."
    ],
    "en": [
      "What is the rank of an index-\\(4\\) subgroup of a free group of rank \\(3\\)?",
      "By Schreier's formula, \\(1+4(3-1)=9\\)."
    ]
  },
  "ga.priority.freegroups.q05": {
    "source": [
      "free abelian group ℤ³에서 2ℤ³의 index는?",
      "quotient는 (ℤ/2ℤ)³이다."
    ],
    "en": [
      "What is the index of \\(2\\mathbb Z^3\\) in the free abelian group \\(\\mathbb Z^3\\)?",
      "The quotient is \\((\\mathbb Z/2\\mathbb Z)^3\\)."
    ]
  },
  "ga.priority.freegroups.q06": {
    "source": [
      "presentation ⟨a,b | ab=ba⟩가 정의하는 군은?",
      "두 generator에 commutation 외 관계가 없으므로 rank 2 free abelian group이다.",
      "ℤ²",
      "C₂×C₂",
      "free group F₂"
    ],
    "en": [
      "Which group is defined by the presentation \\(\\langle a,b\\mid ab=ba\\rangle\\)?",
      "The two generators have no relation other than commutation, so the group is free abelian of rank \\(2\\).",
      "\\(\\mathbb Z^2\\)",
      "\\(C_2\\times C_2\\)",
      "The free group \\(F_2\\)"
    ]
  },
  "ga.priority.series.q01": {
    "source": [
      "가해군 G의 유도열이 만족하는 조건은?",
      "derived series는 반복적으로 commutator subgroup을 취한다.",
      "유한 단계에서 trivial subgroup에 도달한다",
      "첫 번째 교환자 부분군 [G,G]가 반드시 G와 같다",
      "모든 subgroup이 normal이어야 한다"
    ],
    "en": [
      "What condition does the derived series of a solvable group \\(G\\) satisfy?",
      "The derived series is obtained by repeatedly taking commutator subgroups.",
      "It reaches the trivial subgroup after finitely many steps.",
      "The first derived subgroup \\([G,G]\\) must equal \\(G\\).",
      "Every subgroup must be normal."
    ]
  },
  "ga.priority.series.q02": {
    "source": [
      "composition series에서 각 successive quotient의 조건은?",
      "proper refinement가 불가능한 subnormal series이다.",
      "simple group",
      "반드시 infinite cyclic group",
      "반드시 abelian group"
    ],
    "en": [
      "What condition must each successive quotient in a composition series satisfy?",
      "A composition series is a subnormal series that admits no proper refinement.",
      "It is a simple group.",
      "It is necessarily infinite cyclic.",
      "It is necessarily abelian."
    ]
  },
  "ga.priority.series.q03": {
    "source": [
      "Jordan–Hölder theorem은 두 composition series의 무엇을 보장하는가?",
      "composition factors의 multiset이 군의 불변량이다.",
      "composition factors가 순서를 제외하면 동형으로 일치한다",
      "모든 중간 subgroup이 동일하다",
      "모든 factor가 cyclic이다"
    ],
    "en": [
      "What does the Jordan–Hölder theorem guarantee about two composition series of a group?",
      "The multiset of composition factors is an invariant of the group.",
      "The composition factors agree up to isomorphism and permutation.",
      "All intermediate subgroups are identical.",
      "Every factor is cyclic."
    ]
  },
  "ga.priority.series.q04": {
    "source": [
      "C₇₂의 composition series 길이는?",
      "72=2³·3²이므로 prime factors를 중복 포함해 5개 센다."
    ],
    "en": [
      "What is the length of a composition series of \\(C_{72}\\)?",
      "Since \\(72=2^3\\cdot3^2\\), there are five prime factors counted with multiplicity."
    ]
  },
  "ga.priority.series.q05": {
    "source": [
      "solvable group이지만 nilpotent가 아닌 finite group은?",
      "S₃는 derived length 2이나 Sylow 2-subgroup이 normal이 아니다.",
      "S₃",
      "C₆",
      "C₂×C₂"
    ],
    "en": [
      "Which finite group is solvable but not nilpotent?",
      "The group \\(S_3\\) has derived length \\(2\\), but its Sylow \\(2\\)-subgroups are not normal.",
      "\\(S_3\\)",
      "\\(C_6\\)",
      "\\(C_2\\times C_2\\)"
    ]
  },
  "ga.priority.series.q06": {
    "source": [
      "finite solvable group의 composition factor는 어떤 군인가?",
      "simple solvable group은 abelian이고 simple abelian group은 prime order cyclic이다.",
      "prime order cyclic group",
      "모든 finite simple nonabelian group",
      "항상 C₂"
    ],
    "en": [
      "What are the composition factors of a finite solvable group?",
      "A simple solvable group is abelian, and a simple abelian group is cyclic of prime order.",
      "Cyclic groups of prime order",
      "All finite nonabelian simple groups",
      "Always \\(C_2\\)"
    ]
  },
  "ga.priority.categories.q01": {
    "source": [
      "category에서 initial object I의 universal property는? (X는 임의의 object.)",
      "화살표 방향을 terminal object와 구별한다.",
      "모든 X에 대해 I→X가 정확히 하나 존재한다",
      "모든 X에 대해 X→I가 정확히 하나 존재한다",
      "모든 X가 I와 동일하다"
    ],
    "en": [
      "What is the universal property of an initial object \\(I\\) in a category, where \\(X\\) is an arbitrary object?",
      "The direction of the arrow distinguishes an initial object from a terminal object.",
      "For every \\(X\\), there is exactly one morphism \\(I\\to X\\).",
      "For every \\(X\\), there is exactly one morphism \\(X\\to I\\).",
      "Every \\(X\\) is equal to \\(I\\)."
    ]
  },
  "ga.priority.categories.q02": {
    "source": [
      "functor는 morphism에 관해 무엇을 보존해야 하는가?",
      "F(id_X)=id_{F(X)}, F(g∘f)=F(g)∘F(f)이다.",
      "identity와 composition",
      "모든 morphism의 invertibility만",
      "모든 object의 개수"
    ],
    "en": [
      "What must a functor preserve on morphisms?",
      "\\(F(\\mathrm{id}_X)=\\mathrm{id}_{F(X)}\\) and \\(F(g\\circ f)=F(g)\\circ F(f)\\).",
      "Identities and composition",
      "Only invertibility of all morphisms",
      "The number of all objects"
    ]
  },
  "ga.priority.categories.q03": {
    "source": [
      "같은 category의 두 terminal objects 사이의 관계는?",
      "각 방향의 유일한 화살표의 합성은 identity이다.",
      "유일한 isomorphism이 존재한다",
      "반드시 같은 underlying set이다",
      "morphism이 존재하지 않을 수 있다"
    ],
    "en": [
      "How are two terminal objects in the same category related?",
      "The unique morphisms in the two directions compose to the respective identity morphisms.",
      "There is a unique isomorphism between them.",
      "They necessarily have the same underlying set.",
      "There may be no morphism between them."
    ]
  },
  "ga.priority.categories.q04": {
    "source": [
      "Grp category에서 coproduct of G,H는?",
      "두 homomorphism G→K,H→K가 유일하게 free product를 통해 factor한다.",
      "free product G*H",
      "direct product G×H",
      "G∩H"
    ],
    "en": [
      "What is the coproduct of \\(G,H\\) in the category of groups?",
      "The homomorphisms \\(G\\to K\\) and \\(H\\to K\\) factor uniquely through the free product.",
      "The free product \\(G*H\\)",
      "The direct product \\(G\\times H\\)",
      "\\(G\\cap H\\)"
    ]
  },
  "ga.priority.categories.q05": {
    "source": [
      "Set category에서 monomorphism이지만 isomorphism은 아닌 예는?",
      "Set의 mono는 injective이고 이 inclusion은 surjective가 아니다.",
      "{0}↪{0,1}",
      "{0,1}→{0}",
      "{0,1}→{0,1} identity"
    ],
    "en": [
      "Which map is a monomorphism but not an isomorphism in the category of sets?",
      "Monomorphisms in Set are injective maps, and this inclusion is not surjective.",
      "\\(\\{0\\}\\hookrightarrow\\{0,1\\}\\)",
      "\\(\\{0,1\\}\\to\\{0\\}\\)",
      "The identity on \\(\\{0,1\\}\\)"
    ]
  },
  "ga.priority.categories.q06": {
    "source": [
      "Ab category의 zero object는?",
      "initial과 terminal을 동시에 만족한다.",
      "trivial abelian group",
      "ℤ",
      "ℚ"
    ],
    "en": [
      "What is a zero object in the category of abelian groups?",
      "It is both initial and terminal.",
      "The trivial abelian group",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "ga.priority.tensor.q01": {
    "source": [
      "R이 commutative ring with identity이고 M,N,P가 R-modules일 때 M⊗_R N의 universal property는?",
      "balanced bilinear relations를 강제하는 universal module이다.",
      "R-bilinear maps M×N→P를 linear maps M⊗N→P로 유일하게 factor한다",
      "모든 arbitrary maps를 factor한다",
      "M,N의 direct sum을 정의한다"
    ],
    "en": [
      "Let \\(R\\) be a commutative ring with identity and \\(M,N,P\\) be \\(R\\)-modules. What is the universal property of \\(M\\otimes_R N\\)?",
      "The tensor product is the universal module subject to the balanced bilinear relations.",
      "Every \\(R\\)-bilinear map \\(M\\times N\\to P\\) factors uniquely through a linear map \\(M\\otimes_R N\\to P\\).",
      "It factors all arbitrary maps.",
      "It defines the direct sum of \\(M,N\\)."
    ]
  },
  "ga.priority.tensor.q02": {
    "source": [
      "commutative ring R 위 M이 flat R-module이라는 조건은?",
      "tensor는 일반적으로 right exact이고 flatness가 left exactness를 보장한다.",
      "−⊗_R M이 exact functor이다",
      "M이 반드시 finitely generated이다",
      "M이 반드시 cyclic이다"
    ],
    "en": [
      "What condition defines a flat \\(R\\)-module \\(M\\) over a commutative ring \\(R\\)?",
      "Tensoring is generally right exact; flatness also guarantees left exactness.",
      "The functor \\(-\\otimes_R M\\) is exact.",
      "\\(M\\) must be finitely generated.",
      "\\(M\\) must be cyclic."
    ]
  },
  "ga.priority.tensor.q03": {
    "source": [
      "ℤ/12ℤ ⊗_ℤ ℤ/18ℤ는 order가 몇인 cyclic group인가?",
      "(ℤ/m)⊗(ℤ/n)≅ℤ/gcd(m,n)이다."
    ],
    "en": [
      "What is the order of the cyclic group \\(\\mathbb Z/12\\mathbb Z\\otimes_{\\mathbb Z}\\mathbb Z/18\\mathbb Z\\)?",
      "\\((\\mathbb Z/m\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/n\\mathbb Z)\\cong\\mathbb Z/\\gcd(m,n)\\mathbb Z\\)."
    ]
  },
  "ga.priority.tensor.q04": {
    "source": [
      "6차원 vector space V의 exterior power ∧²V dimension은?",
      "basis wedge e_i∧e_j, i<j를 세면 binomial(6,2)=15이다."
    ],
    "en": [
      "What is the dimension of the exterior power \\(\\bigwedge^2 V\\) of a 6-dimensional vector space \\(V\\)?",
      "Count the basis wedges \\(e_i\\wedge e_j\\) with \\(i<j\\), giving \\(\\binom62=15\\)."
    ]
  },
  "ga.priority.tensor.q05": {
    "source": [
      "ℤ 위 tensoring이 injection을 보존하지 않는 예는?",
      "2를 곱하는 사상은 단사이지만 ℤ/2ℤ를 텐서하면 영사상이 된다.",
      "ℤ→ℤ, x↦2x에 ℤ/2ℤ를 tensor",
      "ℤ→ℤ identity에 ℤ/2ℤ를 tensor",
      "0→ℤ에 ℤ를 tensor"
    ],
    "en": [
      "Which example shows that tensoring over \\(\\mathbb Z\\) need not preserve injectivity?",
      "Multiplication by \\(2\\) is injective on \\(\\mathbb Z\\), but tensoring with \\(\\mathbb Z/2\\mathbb Z\\) turns it into the zero endomorphism.",
      "Tensor \\(\\mathbb Z\\to\\mathbb Z,\\ x\\mapsto2x\\) with \\(\\mathbb Z/2\\mathbb Z\\).",
      "Tensor the identity \\(\\mathbb Z\\to\\mathbb Z\\) with \\(\\mathbb Z/2\\mathbb Z\\).",
      "Tensor \\(0\\to\\mathbb Z\\) with \\(\\mathbb Z\\)."
    ]
  },
  "ga.priority.tensor.q06": {
    "source": [
      "V가 n차원 vector space이고 T:V→V가 linear endomorphism일 때 ∧ⁿT는 ∧ⁿV 위에서 어떻게 작용하는가?",
      "top exterior power는 1차원이며 determinant로 작용한다.",
      "det(T)를 곱한다",
      "tr(T)를 곱한다",
      "rank(T)를 곱한다"
    ],
    "en": [
      "Let \\(V\\) be \\(n\\)-dimensional and \\(T:V\\to V\\) a linear endomorphism. How does \\(\\bigwedge^n T\\) act on \\(\\bigwedge^n V\\)?",
      "The top exterior power is one-dimensional, and the induced map acts by the determinant.",
      "Multiplication by \\(\\det(T)\\)",
      "Multiplication by \\(\\operatorname{tr}(T)\\)",
      "Multiplication by \\(\\operatorname{rank}(T)\\)"
    ]
  },
  "ga.priority.semisimple.q01": {
    "source": [
      "semisimple module M의 정의는?",
      "simple summands는 infinite family일 수도 있다.",
      "simple modules의 direct sum",
      "모든 원소가 torsion",
      "모든 원소가 nilpotent"
    ],
    "en": [
      "What is the definition of a semisimple module \\(M\\)?",
      "The family of simple summands may be infinite.",
      "A direct sum of simple modules",
      "Every element is torsion.",
      "Every element is nilpotent."
    ]
  },
  "ga.priority.semisimple.q02": {
    "source": [
      "semisimple module의 모든 submodule에 대해 성립하는 조건은?",
      "submodule에 complement가 존재하는 성질은 semisimplicity와 동치이다.",
      "direct summand이다",
      "반드시 simple이다",
      "반드시 finite이다"
    ],
    "en": [
      "What property does every submodule of a semisimple module have?",
      "The existence of a complement for every submodule is equivalent to semisimplicity.",
      "It is a direct summand.",
      "It is necessarily simple.",
      "It is necessarily finite."
    ]
  },
  "ga.priority.semisimple.q03": {
    "source": [
      "Wedderburn–Artin theorem에서 semisimple Artinian ring의 형태는?",
      "simple Artinian factors가 matrix rings이다.",
      "division rings 위 full matrix rings의 유한 직접곱",
      "모든 integral domains의 무한 직접곱",
      "항상 commutative field"
    ],
    "en": [
      "What form does a semisimple Artinian ring have in the Wedderburn–Artin theorem?",
      "The simple Artinian factors are matrix rings.",
      "A finite direct product of full matrix rings over division rings",
      "An infinite direct product of all integral domains",
      "Always a commutative field"
    ]
  },
  "ga.priority.semisimple.q04": {
    "source": [
      "M₃(F₅)의 F₅-vector space dimension은?",
      "3×3 matrix entry가 9개이다."
    ],
    "en": [
      "What is the dimension of \\(M_3(\\mathbb F_5)\\) as an \\(\\mathbb F_5\\)-vector space?",
      "A \\(3\\times3\\) matrix has nine entries."
    ]
  },
  "ga.priority.semisimple.q05": {
    "source": [
      "ring ℤ/4ℤ가 자기 위 module로 semisimple이 아닌 이유는?",
      "(2)의 가능한 nontrivial complement가 존재하지 않는다.",
      "ideal (2)가 direct summand가 아니다",
      "모든 ideal이 zero이다",
      "ring이 field이다"
    ],
    "en": [
      "Why is \\(\\mathbb Z/4\\mathbb Z\\) not semisimple as a module over itself?",
      "The ideal \\((2)\\) has no complementary submodule.",
      "The ideal \\((2)\\) is not a direct summand.",
      "Every ideal is zero.",
      "The ring is a field."
    ]
  },
  "ga.priority.semisimple.q06": {
    "source": [
      "체 k 위 matrix ring M₂(k)에서 left ideals M₂(k)e₁₁, M₂(k)e₂₂의 합은? (eᵢⱼ는 matrix units.)",
      "첫째 열과 둘째 열을 각각 독립적으로 분해한다.",
      "ring의 direct sum decomposition as left modules",
      "zero module",
      "두 ideal의 intersection"
    ],
    "en": [
      "In the matrix ring \\(M_2(k)\\) over a field \\(k\\), what is the sum of the left ideals \\(M_2(k)e_{11}\\) and \\(M_2(k)e_{22}\\), where \\(e_{ij}\\) are matrix units?",
      "The first and second columns can be decomposed independently.",
      "A direct sum decomposition of the ring as a left module",
      "The zero module",
      "The intersection of the two ideals"
    ]
  },
  "ga.priority.splitting.q01": {
    "source": [
      "F 위 nonconstant polynomial f∈F[x]의 splitting field란?",
      "모든 근을 포함하는 최소 extension을 취한다.",
      "f의 모든 근으로 생성되어 f가 linear factors로 분해되는 extension",
      "f의 근 하나만 포함하는 임의 extension",
      "f가 irreducible인 extension"
    ],
    "en": [
      "What is a splitting field over \\(F\\) of a nonconstant polynomial \\(f\\in F[x]\\)?",
      "Take the smallest extension containing all the roots.",
      "An extension generated by all the roots of \\(f\\), in which \\(f\\) splits into linear factors",
      "Any extension containing just one root of \\(f\\)",
      "An extension in which \\(f\\) is irreducible"
    ]
  },
  "ga.priority.splitting.q02": {
    "source": [
      "algebraic element α가 F 위 separable이라는 조건은?",
      "separability는 minimal polynomial의 root multiplicity에 관한 성질이다.",
      "minimal polynomial이 repeated roots를 갖지 않는다",
      "minimal polynomial의 degree가 반드시 1이다",
      "α가 transcendental이다"
    ],
    "en": [
      "When is an algebraic element \\(\\alpha\\) separable over \\(F\\)?",
      "Separability concerns the multiplicities of the roots of the minimal polynomial.",
      "Its minimal polynomial has no repeated roots.",
      "Its minimal polynomial necessarily has degree \\(1\\).",
      "\\(\\alpha\\) is transcendental."
    ]
  },
  "ga.priority.splitting.q03": {
    "source": [
      "finite extension K/F가 Galois일 필요충분조건은?",
      "finite Galois extension은 두 성질을 모두 만족한다.",
      "normal이고 separable이다",
      "normal이거나 separable이다",
      "K가 algebraically closed이다"
    ],
    "en": [
      "What is the necessary and sufficient condition for a finite extension \\(K/F\\) to be Galois?",
      "A finite Galois extension satisfies both properties.",
      "It is normal and separable.",
      "It is normal or separable.",
      "\\(K\\) is algebraically closed."
    ]
  },
  "ga.priority.splitting.q04": {
    "source": [
      "x³−2의 ℚ 위 splitting field degree는?",
      "실근 ∛2의 degree는 3이고 primitive cube root of unity를 추가하면 degree 2이다."
    ],
    "en": [
      "What is the degree of the splitting field of \\(x^3-2\\) over \\(\\mathbb Q\\)?",
      "The real root \\(\\sqrt[3]{2}\\) has degree \\(3\\), and adjoining a primitive cube root of unity gives a further extension of degree \\(2\\)."
    ]
  },
  "ga.priority.splitting.q05": {
    "source": [
      "ℚ 위 primitive 15th root of unity의 minimal polynomial degree는?",
      "φ(15)=15(1−1/3)(1−1/5)=8이다."
    ],
    "en": [
      "What is the degree of the minimal polynomial of a primitive 15th root of unity over \\(\\mathbb Q\\)?",
      "\\(\\varphi(15)=15(1-1/3)(1-1/5)=8\\)."
    ]
  },
  "ga.priority.splitting.q06": {
    "source": [
      "separable extension이지만 normal이 아닌 예는?",
      "실수체 안의 ℚ(∛2)는 x³−2의 nonreal roots를 포함하지 않는다.",
      "ℚ(∛2)/ℚ",
      "ℚ(i)/ℚ",
      "ℚ(√2)/ℚ"
    ],
    "en": [
      "Which is an example of a separable extension that is not normal?",
      "The real field \\(\\mathbb Q(\\sqrt[3]{2})\\) does not contain the nonreal roots of \\(x^3-2\\).",
      "\\(\\mathbb Q(\\sqrt[3]{2})/\\mathbb Q\\)",
      "\\(\\mathbb Q(i)/\\mathbb Q\\)",
      "\\(\\mathbb Q(\\sqrt2)/\\mathbb Q\\)"
    ]
  },
  "ga.priority.free-abelian.q01": {
    "source": [
      "abelian group A의 subset B가 ℤ-basis라는 뜻은?",
      "free abelian group의 basis는 ℤ-module basis이다.",
      "모든 원소가 B의 유한 integer linear combination으로 유일하게 표현된다",
      "모든 원소가 B에 속한다",
      "모든 원소가 rational coefficient로만 표현된다"
    ],
    "en": [
      "What does it mean for a subset \\(B\\) of an abelian group \\(A\\) to be a \\(\\mathbb Z\\)-basis?",
      "A basis of a free abelian group is a basis as a \\(\\mathbb Z\\)-module.",
      "Every element is uniquely expressed as a finite integer linear combination of elements of \\(B\\).",
      "Every element belongs to \\(B\\).",
      "Every element is expressed using only rational coefficients."
    ]
  },
  "ga.priority.free-abelian.q02": {
    "source": [
      "finite rank free abelian group의 모든 subgroup은?",
      "PID ℤ 위 free module의 submodule theorem을 적용한다.",
      "free abelian이고 rank는 원래 rank 이하이다",
      "반드시 finite cyclic이다",
      "반드시 direct summand이다"
    ],
    "en": [
      "What is true of every subgroup of a finite-rank free abelian group?",
      "Apply the submodule theorem for free modules over the PID \\(\\mathbb Z\\).",
      "It is free abelian, with rank at most that of the original group.",
      "It is necessarily finite cyclic.",
      "It is necessarily a direct summand."
    ]
  },
  "ga.priority.free-abelian.q03": {
    "source": [
      "ℤ⁴의 subgroup 3ℤ×2ℤ×ℤ×5ℤ의 index를 구하시오.",
      "좌표별 index의 곱 3·2·1·5이다."
    ],
    "en": [
      "Find the index of \\(3\\mathbb Z\\times2\\mathbb Z\\times\\mathbb Z\\times5\\mathbb Z\\) in \\(\\mathbb Z^4\\).",
      "The index is the product of the coordinate indices, \\(3\\cdot2\\cdot1\\cdot5\\)."
    ]
  },
  "ga.priority.free-abelian.q04": {
    "source": [
      "ℤ²의 subgroup generated by (2,1),(0,3)의 index는?",
      "두 생성원을 열로 둔 정수 행렬의 determinant 절댓값이다."
    ],
    "en": [
      "What is the index in \\(\\mathbb Z^2\\) of the subgroup generated by \\((2,1)\\) and \\((0,3)\\)?",
      "It is the absolute value of the determinant of the integer matrix with the two generators as columns."
    ]
  },
  "ga.priority.free-abelian.q05": {
    "source": [
      "free abelian group ℤ의 subgroup이지만 direct summand가 아닌 것은?",
      "ℤ=2ℤ⊕H이면 H≅ℤ/2ℤ인데 ℤ는 torsion-free이다.",
      "2ℤ",
      "{0}",
      "ℤ"
    ],
    "en": [
      "Which subgroup of the free abelian group \\(\\mathbb Z\\) is not a direct summand?",
      "If \\(\\mathbb Z=2\\mathbb Z\\oplus H\\), then \\(H\\cong\\mathbb Z/2\\mathbb Z\\), but \\(\\mathbb Z\\) is torsion-free.",
      "\\(2\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "ga.priority.free-abelian.q06": {
    "source": [
      "free abelian group ℤ³에서 각 basis vector의 image를 임의의 abelian group A 안에 정하면?",
      "integer linear combinations의 image를 선형적으로 정한다.",
      "유일한 group homomorphism ℤ³→A가 결정된다",
      "반드시 injective homomorphism이 된다",
      "A가 finite이면 확장할 수 없다"
    ],
    "en": [
      "What happens if the image of each basis vector of \\(\\mathbb Z^3\\) is prescribed in an arbitrary abelian group \\(A\\)?",
      "Extend the images linearly to integer linear combinations.",
      "A unique group homomorphism \\(\\mathbb Z^3\\to A\\) is determined.",
      "The homomorphism must be injective.",
      "The map cannot be extended if \\(A\\) is finite."
    ]
  },
  "ga.priority.separable.q01": {
    "source": [
      "체 F 위 nonconstant polynomial f가 algebraic closure 안에서 중근이 없다는 뜻의 separable 조건은?",
      "중근이 없다는 조건이며 splitting과 다르다.",
      "서로 다른 모든 근의 multiplicity가 1이다",
      "모든 근이 base field에 있다",
      "f가 반드시 irreducible이다"
    ],
    "en": [
      "What is the condition for a nonconstant polynomial \\(f\\) over \\(F\\) to be separable in the sense of having no repeated roots in an algebraic closure?",
      "Having no repeated roots is a different condition from splitting.",
      "Every distinct root has multiplicity \\(1\\).",
      "Every root belongs to the base field.",
      "\\(f\\) must be irreducible."
    ]
  },
  "ga.priority.separable.q02": {
    "source": [
      "체 F 위 nonconstant polynomial f가 algebraic closure에서 중근을 갖지 않을 필요충분조건은?",
      "f와 formal derivative f′의 공통근이 정확히 repeated root에 해당한다. imperfect field에서 F[x]의 irreducible factor 중복 여부와는 구별해야 한다.",
      "gcd(f,f′)=1",
      "gcd(f,f′)=f",
      "f′=0"
    ],
    "en": [
      "What is the necessary and sufficient condition for a nonconstant polynomial \\(f\\) over \\(F\\) to have no repeated roots in an algebraic closure?",
      "Common roots of \\(f\\) and its formal derivative \\(f'\\) are exactly the repeated roots of \\(f\\). Over an imperfect field, distinguish this from having no repeated irreducible factors in \\(F[x]\\).",
      "\\(\\gcd(f,f')=1\\)",
      "\\(\\gcd(f,f')=f\\)",
      "\\(f'=0\\)"
    ]
  },
  "ga.priority.separable.q03": {
    "source": [
      "F₅[x]에서 x⁵−2의 distinct roots 수를 algebraic closure에서 구하시오.",
      "characteristic 5에서 x⁵−2=(x−2)⁵이다."
    ],
    "en": [
      "How many distinct roots does \\(x^5-2\\in\\mathbb F_5[x]\\) have in an algebraic closure?",
      "In characteristic \\(5\\), \\(x^5-2=(x-2)^5\\)."
    ]
  },
  "ga.priority.separable.q04": {
    "source": [
      "ℚ 위 irreducible degree 7 polynomial의 distinct complex roots 수는?",
      "characteristic 0의 irreducible polynomial은 separable이다."
    ],
    "en": [
      "How many distinct complex roots does an irreducible polynomial of degree \\(7\\) over \\(\\mathbb Q\\) have?",
      "Irreducible polynomials in characteristic zero are separable."
    ]
  },
  "ga.priority.separable.q05": {
    "source": [
      "소수 p에 대해 F_p(t) 위 inseparable irreducible polynomial의 예는? (t는 indeterminate.)",
      "F_p[t]의 prime element t에 대한 Eisenstein criterion으로 기약이며 formal derivative가 0이다.",
      "x^p−t",
      "x−t",
      "x^p−x−t"
    ],
    "en": [
      "For a prime \\(p\\), which is an example of an inseparable irreducible polynomial over \\(\\mathbb F_p(t)\\), where \\(t\\) is an indeterminate?",
      "It is irreducible by Eisenstein's criterion at the prime element \\(t\\) of \\(\\mathbb F_p[t]\\), and its formal derivative is zero.",
      "\\(x^p-t\\)",
      "\\(x-t\\)",
      "\\(x^p-x-t\\)"
    ]
  },
  "ga.priority.separable.q06": {
    "source": [
      "finite separable extension K/F의 algebraic closure 안으로의 F-embedding 수는?",
      "각 embedding은 separable minimal polynomial의 근으로 확장되며 전체 수는 degree이다.",
      "[K:F]",
      "항상 1",
      "[K:F]²"
    ],
    "en": [
      "How many \\(F\\)-embeddings into an algebraic closure of \\(F\\) does a finite separable extension \\(K/F\\) have?",
      "Embeddings extend by sending an adjoined element to a root of its separable minimal polynomial; the total number is the degree.",
      "\\([K:F]\\)",
      "Always \\(1\\)",
      "\\([K:F]^2\\)"
    ]
  },
  "ga.priority.cyclotomic.q01": {
    "source": [
      "n번째 cyclotomic polynomial Φ_n(x)의 complex roots는?",
      "primitive nth roots of unity만 취한다.",
      "order가 정확히 n인 roots of unity",
      "x^n−1의 모든 근",
      "order가 n보다 큰 roots of unity"
    ],
    "en": [
      "What are the complex roots of the \\(n\\)th cyclotomic polynomial \\(\\Phi_n(x)\\)?",
      "Take only the primitive \\(n\\)th roots of unity.",
      "Roots of unity of order exactly \\(n\\)",
      "All roots of \\(x^n-1\\)",
      "Roots of unity of order greater than \\(n\\)"
    ]
  },
  "ga.priority.cyclotomic.q02": {
    "source": [
      "양의 정수 n에 대해 ζ_n이 primitive nth root of unity일 때 ℚ(ζ_n)/ℚ의 Galois group은 무엇과 동형인가?",
      "automorphism은 ζ_n을 ζ_n^a (gcd(a,n)=1)로 보낸다.",
      "(ℤ/nℤ)× (unit group)",
      "항상 additive ℤ/nℤ",
      "항상 symmetric group S_n"
    ],
    "en": [
      "Let \\(n\\) be a positive integer and \\(\\zeta_n\\) a primitive \\(n\\)th root of unity. To which group is the Galois group of \\(\\mathbb Q(\\zeta_n)/\\mathbb Q\\) isomorphic?",
      "An automorphism sends \\(\\zeta_n\\) to \\(\\zeta_n^a\\), where \\(\\gcd(a,n)=1\\).",
      "The unit group \\((\\mathbb Z/n\\mathbb Z)^\\times\\)",
      "Always the additive group \\(\\mathbb Z/n\\mathbb Z\\)",
      "Always the symmetric group \\(S_n\\)"
    ]
  },
  "ga.priority.cyclotomic.q03": {
    "source": [
      "Φ₁₂(x)의 degree를 구하시오.",
      "φ(12)=12·(1−1/2)·(1−1/3)=4이다."
    ],
    "en": [
      "Find the degree of \\(\\Phi_{12}(x)\\).",
      "\\(\\varphi(12)=12\\cdot(1-1/2)\\cdot(1-1/3)=4\\)."
    ]
  },
  "ga.priority.cyclotomic.q04": {
    "source": [
      "Φ₈(x)는 무엇인가?",
      "x⁸−1=(x⁴−1)(x⁴+1)에서 order가 정확히 8인 근을 취한다.",
      "x⁴+1",
      "x⁴−1",
      "x²+1"
    ],
    "en": [
      "What is \\(\\Phi_8(x)\\)?",
      "In \\(x^8-1=(x^4-1)(x^4+1)\\), take the roots of order exactly \\(8\\).",
      "\\(x^4+1\\)",
      "\\(x^4-1\\)",
      "\\(x^2+1\\)"
    ]
  },
  "ga.priority.cyclotomic.q05": {
    "source": [
      "ζ₇이 primitive seventh root이면 ℚ(ζ₇)에서 ζ₇↦ζ₇³인 automorphism의 order는?",
      "3 modulo 7의 multiplicative order는 6이다."
    ],
    "en": [
      "If \\(\\zeta_7\\) is a primitive seventh root of unity, what is the order of the automorphism \\(\\zeta_7\\mapsto\\zeta_7^3\\) of \\(\\mathbb Q(\\zeta_7)\\)?",
      "The multiplicative order of \\(3\\) modulo \\(7\\) is \\(6\\)."
    ]
  },
  "ga.priority.cyclotomic.q06": {
    "source": [
      "ℚ 위 cyclotomic extension의 Galois group이 cyclic일 필요 없음을 보이는 n은?",
      "(ℤ/8ℤ)×≅C₂×C₂이다.",
      "8",
      "5",
      "7"
    ],
    "en": [
      "Which value of \\(n\\) shows that the Galois group of a cyclotomic extension over \\(\\mathbb Q\\) need not be cyclic?",
      "\\((\\mathbb Z/8\\mathbb Z)^\\times\\cong C_2\\times C_2\\).",
      "8",
      "5",
      "7"
    ]
  }
});
