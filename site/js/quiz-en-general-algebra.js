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
      "[N,H]⊂N∩H={e}이므로 두 부분군이 서로 commute한다.",
      "G≅N×H",
      "G는 반드시 cyclic",
      "N이 trivial이다"
    ],
    "en": [
      "If \\(G=N\\rtimes H\\) and \\(H\\) is also normal in \\(G\\), what follows?",
      "Since \\([N,H]\\subset N\\cap H=\\{e\\}\\), the two subgroups commute elementwise.",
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
      "commutative ring with identity R에서 proper ideal p가 prime이라는 조건은?",
      "R/p가 integral domain이라는 조건과 동치이다.",
      "ab∈p이면 a∈p 또는 b∈p",
      "ab∈p이면 a,b 모두 p에 속한다",
      "p가 유일한 proper ideal이다"
    ],
    "en": [
      "When is a proper ideal \\(\\mathfrak p\\) of a commutative ring \\(R\\) with identity prime?",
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
      "원점 한 점"
    ],
    "en": [
      "Over a field \\(k\\), what is \\(V(xy)\\subseteq k^2\\) for \\(xy\\in k[x,y]\\)?",
      "In a field, \\(xy=0\\) if and only if \\(x=0\\) or \\(y=0\\).",
      "The union of the two coordinate axes",
      "The intersection of the two coordinate axes",
      "The origin alone"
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
      "DVR에서 (π²)+(π⁵)=(πⁿ)이다. n은?",
      "(π⁵)⊂(π²)이므로 합은 (π²)이다."
    ],
    "en": [
      "In a DVR, \\((\\pi^2)+(\\pi^5)=(\\pi^n)\\). Find \\(n\\).",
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
      "모든 g∈G에 대해 ρ(g)W⊂W",
      "모든 g∈G에 대해 ρ(g)W={0}",
      "W가 반드시 1차원"
    ],
    "en": [
      "What is an invariant subspace \\(W\\) of a representation \\(\\rho:G\\to\\operatorname{GL}(V)\\)?",
      "Considering inverses as well gives \\(\\rho(g)W=W\\).",
      "\\(\\rho(g)W\\subset W\\) for every \\(g\\in G\\)",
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
      "tensor product basis는 basis 원소들의 쌍으로 이루어진다."
    ],
    "en": [
      "What is the dimension of the tensor product of a 2-dimensional and a 5-dimensional representation over the same field?",
      "The tensor product basis consists of pairs of basis elements."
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
      "유한 집합 위 permutation representation의 character χ(g)는 무엇을 세는가?",
      "permutation matrix의 diagonal 1의 개수를 세면 된다.",
      "g가 고정하는 집합의 원소 수",
      "g의 order",
      "g가 움직이는 모든 점의 수"
    ],
    "en": [
      "What does the character \\(\\chi(g)\\) of a permutation representation on a finite set count?",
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
  }
});
