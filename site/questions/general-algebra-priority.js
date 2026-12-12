// Original general algebra priority questions; chapter-only pending independent mathematical review.
'use strict';
(()=>{
const banks={
  "ga.priority.prelim": [
    {
      "id": "ga.priority.prelim.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "정수 a,b가 모두 0인 경우를 제외할 때, aℤ+bℤ의 양의 생성원은 무엇인가?",
      "why": "Bézout 항등식으로 aℤ+bℤ=gcd(a,b)ℤ이다.",
      "choices": [
        "gcd(a,b)",
        "lcm(a,b)",
        "a+b"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.prelim.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "정수 a,b가 서로소일 때 ax+by=1을 만족하는 정수 x,y는?",
      "why": "Bézout 항등식은 부호나 소수 여부와 무관하다.",
      "choices": [
        "항상 존재한다",
        "a,b가 둘 다 소수일 때만 존재한다",
        "a,b가 양수일 때만 존재한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.prelim.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "gcd(252,198)을 계산하시오.",
      "why": "252=198+54, 198=3·54+36, 54=36+18이다.",
      "written": {
        "type": "integer",
        "expected": "18"
      }
    },
    {
      "id": "ga.priority.prelim.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "7x≡1 (mod 26)의 최소 양의 해를 구하시오.",
      "why": "7·15=105=4·26+1이다.",
      "written": {
        "type": "integer",
        "expected": "15"
      }
    },
    {
      "id": "ga.priority.prelim.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "a,b가 모두 c와 서로소가 아니지만 a+b는 c와 서로소인 예는?",
      "why": "gcd(2,6)=2, gcd(3,6)=3이지만 gcd(5,6)=1이다.",
      "choices": [
        "a=2, b=3, c=6",
        "a=2, b=4, c=6",
        "a=3, b=9, c=6"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.prelim.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "정수 m,n이 서로소인 양의 정수이면 ℤ/(mn)ℤ는 어떤 환과 동형인가?",
      "why": "중국인의 나머지 정리에서 두 ideal의 합이 ℤ이다.",
      "choices": [
        "ℤ/mℤ × ℤ/nℤ",
        "ℤ/(m+n)ℤ",
        "ℤ/mℤ"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.products": [
    {
      "id": "ga.priority.products.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "군 G=NH에서 내부 semidirect product G=N⋊H가 되기 위한 추가 조건은?",
      "why": "N이 normal이고 분해가 유일해야 한다.",
      "choices": [
        "N◁G, N∩H={e}",
        "H◁G, N=H",
        "N∩H=G"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.products.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "외부 semidirect product N⋊H를 정의하는 action은 어떤 homomorphism으로 주어지는가?",
      "why": "H의 작용이 N의 automorphism이어야 곱셈을 정의할 수 있다.",
      "choices": [
        "H→Aut(N)",
        "H→N (임의의 함수)",
        "N→Aut(N)만 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.products.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "G=N⋊H에서 H도 G의 normal subgroup이면?",
      "why": "\\([N,H]\\subseteq N\\cap H=\\{e\\}\\)이므로 \\(N\\)의 모든 원소는 \\(H\\)의 모든 원소와 교환한다.",
      "choices": [
        "G≅N×H",
        "G는 반드시 cyclic",
        "N이 trivial이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.products.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C₈×C₁₂에서 두 성분이 각각 generator인 원소의 order는?",
      "why": "직접곱에서 원소의 order는 두 order의 lcm이다.",
      "written": {
        "type": "integer",
        "expected": "24"
      }
    },
    {
      "id": "ga.priority.products.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C₄×C₂에서 order가 정확히 2인 원소의 개수는?",
      "why": "2배가 0인 원소는 4개이며 identity를 제외한다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ga.priority.products.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "C₃⋊C₂에서 C₂가 C₃에 inversion으로 작용할 때 결과는?",
      "why": "3-cycle과 transposition의 conjugation 관계가 S₃와 같다.",
      "choices": [
        "S₃",
        "C₆",
        "C₃×C₃"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.vector": [
    {
      "id": "ga.priority.vector.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "체 F 위 벡터공간 V의 dual space V*는 무엇인가?",
      "why": "scalar-valued linear functional들의 벡터공간이다.",
      "choices": [
        "Hom_F(V,F)",
        "V의 모든 부분공간의 집합",
        "End_F(V)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.vector.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "유한차원 V에서 W≤V이면 dim(V/W)는?",
      "why": "W의 basis를 V의 basis로 확장한다.",
      "choices": [
        "dim V−dim W",
        "dim V+dim W",
        "dim W"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.vector.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F 위 8차원 벡터공간을 정의역으로 갖는 rank 3인 linear map의 nullity는?",
      "why": "rank-nullity theorem으로 8−3=5이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ga.priority.vector.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₃ 위 4차원 공간의 원소 수는?",
      "why": "basis 좌표 네 개에 각각 세 가지 선택이 있다.",
      "written": {
        "type": "integer",
        "expected": "81"
      }
    },
    {
      "id": "ga.priority.vector.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F³에서 W=span{(1,0,0),(0,1,0)}의 annihilator W⁰는?",
      "why": "W 위에서 0이어야 하므로 첫 두 계수가 0이다.",
      "choices": [
        "span{세 번째 좌표 functional}",
        "span{첫 번째 좌표 functional}",
        "전체 dual space"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.vector.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "무한차원 벡터공간에서 injective endomorphism이 surjective일 필요 없음을 보이는 예는?",
      "why": "x를 곱하면 단사이지만 상수 1은 image에 없다.",
      "choices": [
        "F[x]에서 f↦xf",
        "F[x]에서 f↦f",
        "F[x]에서 f↦0"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.commgeom": [
    {
      "id": "ga.priority.commgeom.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "단위원을 갖는 가환환 R의 진아이디얼 p가 소 아이디얼일 필요충분조건은?",
      "why": "R/p가 integral domain이라는 조건과 동치이다.",
      "choices": [
        "ab∈p이면 a∈p 또는 b∈p",
        "ab∈p이면 a,b 모두 p에 속한다",
        "p가 유일한 proper ideal이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.commgeom.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "체 k 위 k[x,y]의 ideal I에 대한 affine zero set V(I)⊆k²는?",
      "why": "공통 영점의 집합을 취한다.",
      "choices": [
        "I의 모든 polynomial이 동시에 0이 되는 점들",
        "I에 속한 polynomial들의 계수 집합",
        "I의 모든 polynomial이 0이 아닌 점들"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.commgeom.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "algebraically closed field k 위 ideal I⊂k[x₁,…,xₙ]에 대해 strong Nullstellensatz는 무엇을 주는가?",
      "why": "강한 Nullstellensatz에서 vanishing ideal은 radical이다.",
      "choices": [
        "I(V(I))=√I",
        "I(V(I))=I² 항상",
        "V(I)=∅ 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.commgeom.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x,y]/(x,y)에서 k-vector space dimension은?",
      "why": "x,y가 0이 되므로 quotient는 k이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ga.priority.commgeom.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "ℚ[x]의 maximal ideal이지만 ℚ에서 영점을 갖지 않는 polynomial ideal은?",
      "why": "x²+1은 ℚ에서 irreducible이므로 maximal ideal을 생성한다.",
      "choices": [
        "(x²+1)",
        "(x−1)",
        "(x)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.commgeom.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "체 k 위 k[x,y]에서 V(xy)⊆k²는 어떤 집합인가?",
      "why": "체에서는 xy=0 iff x=0 또는 y=0이다.",
      "choices": [
        "두 coordinate axes의 합집합",
        "두 coordinate axes의 교집합",
        "직선 y=x"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.dvr": [
    {
      "id": "ga.priority.dvr.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "discrete valuation ring R의 nonzero maximal ideal은 어떤 형태인가?",
      "why": "DVR의 nonzero ideal은 (πⁿ) 꼴이다.",
      "choices": [
        "uniformizer π가 생성하는 (π)",
        "반드시 zero ideal",
        "생성원이 없는 ideal"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.dvr.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Dedekind domain의 표준 조건은?",
      "why": "여기서는 field가 아닌 Dedekind domain의 관례를 사용한다.",
      "choices": [
        "Noetherian, integrally closed, Krull dimension 1인 domain",
        "모든 ideal이 maximal인 ring",
        "임의의 field extension"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.dvr.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Dedekind domain의 nonzero proper ideal은 어떻게 분해되는가?",
      "why": "ideal factorization은 원소의 unique factorization보다 일반적이다.",
      "choices": [
        "nonzero prime ideal들의 유일한 유한 곱",
        "원소들의 덧셈으로만 분해된다",
        "항상 하나의 prime ideal이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.dvr.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "t-adic valuation v(t)=1일 때 v(t⁷/t³)은?",
      "why": "valuation은 곱에 대해 더해지고 몫에 대해 뺀다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ga.priority.dvr.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "이산값매김환에서 π가 균등화원이고 (π²)+(π⁵)=(πⁿ)이면 n은?",
      "why": "(π⁵)⊂(π²)이므로 합은 (π²)이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ga.priority.dvr.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "commutative Artinian integral domain은 무엇인가?",
      "why": "a≠0이면 (aⁿ)의 descending chain이 안정화되고 cancellation으로 a가 unit임을 얻는다.",
      "choices": [
        "field",
        "항상 ℤ와 동형인 ring",
        "zero ring"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.rep": [
    {
      "id": "ga.priority.rep.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field k 위 group representation ρ의 표준 정의는?",
      "why": "각 group element에 invertible linear operator를 대응시킨다.",
      "choices": [
        "ρ:G→GL(V)인 group homomorphism",
        "ρ:G→V인 arbitrary function",
        "ρ:G→k[V]인 surjection"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.rep.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "ρ:G→GL(V)에서 invariant subspace W란?",
      "why": "g의 inverse까지 고려하면 ρ(g)W=W이다.",
      "choices": [
        "모든 \\(g\\in G\\)에 대해 \\(\\rho(g)W\\subseteq W\\)",
        "모든 g∈G에 대해 ρ(g)W={0}",
        "W가 반드시 1차원"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.rep.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Maschke theorem에서 finite group G의 k-representation이 completely reducible이 되는 표준 가정은?",
      "why": "|G|가 k에서 가역이면 projection을 평균화하여 invariant complement를 얻는다.",
      "choices": [
        "char(k)=0 또는 char(k)=p>0이고 p∤|G|",
        "char(k)=p>0이고 p∣|G|",
        "G가 반드시 cyclic이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.rep.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "order 7인 finite group의 regular representation은 몇 차원인가?",
      "why": "group algebra의 basis가 group elements이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "ga.priority.rep.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "같은 체 위 2차원 representation과 5차원 representation의 tensor product dimension은?",
      "why": "두 기저에서 원소를 하나씩 골라 만든 순수 텐서가 기저를 이루므로 차원은 2×5=10이다.",
      "written": {
        "type": "integer",
        "expected": "10"
      }
    },
    {
      "id": "ga.priority.rep.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "F₂ 위 C₂의 nontrivial 2차원 representation에서 generator가 [[1,1],[0,1]]로 작용하면?",
      "why": "유일한 invariant line이 있고 invariant complement는 없다.",
      "choices": [
        "irreducible은 아니고 completely reducible도 아니다",
        "두 trivial representations의 direct sum이다",
        "generator의 order가 3이다"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.chars": [
    {
      "id": "ga.priority.chars.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex representation ρ의 character χ(g)는 무엇인가?",
      "why": "character는 trace이고 conjugacy class에서 일정하다.",
      "choices": [
        "tr(ρ(g))",
        "det(ρ(g))",
        "rank(ρ(g))"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.chars.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite group의 irreducible complex character 수는?",
      "why": "irreducible characters가 class functions 공간의 orthonormal basis이다.",
      "choices": [
        "conjugacy class의 수",
        "group order의 제곱",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.chars.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S₃의 standard 2차원 character가 transposition에서 갖는 값은?",
      "why": "3차원 permutation character는 fixed point 수 1이고 trivial summand 1을 빼면 0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ga.priority.chars.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite group의 irreducible complex character degrees가 1,1,2,2,2이면 group order는?",
      "why": "degrees의 제곱합은 1+1+4+4+4=14이다.",
      "written": {
        "type": "integer",
        "expected": "14"
      }
    },
    {
      "id": "ga.priority.chars.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "유한 집합 위의 복소 순열표현에서 지표 χ(g)는 무엇을 세는가?",
      "why": "permutation matrix의 diagonal 1의 개수를 세면 된다.",
      "choices": [
        "g가 고정하는 집합의 원소 수",
        "g의 order",
        "g가 움직이는 모든 점의 수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.chars.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "유한군 G의 유한차원 complex representations V,W의 character inner product ⟨χ_V,χ_W⟩는?",
      "why": "irreducible multiplicities의 곱을 합하면 두 값이 일치한다.",
      "choices": [
        "dim_C Hom_G(V,W)",
        "dim_C(V)+dim_C(W)",
        "항상 0"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.finitefield": [
    {
      "id": "ga.priority.finitefield.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite field의 order가 될 수 있는 양의 정수의 형태는?",
      "why": "prime subfield 위 유한차원 벡터공간이다.",
      "choices": [
        "pⁿ (p prime, n≥1)",
        "모든 양의 정수",
        "서로 다른 두 소수의 곱만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.finitefield.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "소수 p와 양의 정수 m,n에 대해 같은 algebraic closure 안에서 F_{p^n}⊆F_{p^m}일 조건은?",
      "why": "필요성은 tower law, 충분성은 n∣m일 때 x^(p^n)−x의 모든 근이 F_{p^m}에 속한다는 사실에서 따른다.",
      "choices": [
        "n이 m을 나눈다",
        "m이 n을 나눈다",
        "gcd(n,m)=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.finitefield.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₁₆의 multiplicative group order는?",
      "why": "zero를 제외한 원소 전체가 multiplicative group이다.",
      "written": {
        "type": "integer",
        "expected": "15"
      }
    },
    {
      "id": "ga.priority.finitefield.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₈₁의 Frobenius x↦x³가 갖는 automorphism order는?",
      "why": "81=3⁴이며 Frobenius가 Galois group을 생성한다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ga.priority.finitefield.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₂[x]에서 x⁸−x의 irreducible factor들의 degree는?",
      "why": "x^(2³)−x에는 degree가 3의 약수인 monic irreducible이 한 번씩 나타난다.",
      "choices": [
        "1 또는 3",
        "2 또는 4",
        "8만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.finitefield.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "F₄의 additive group과 multiplicative group을 바르게 나타낸 것은?",
      "why": "characteristic 2에서 additive group은 elementary abelian이고 nonzero 원소는 3개이다.",
      "choices": [
        "C₂×C₂와 C₃",
        "C₄와 C₄",
        "C₂와 C₂"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.freegroups": [
    {
      "id": "ga.priority.freegroups.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "집합 X 위 free group F(X)의 universal property는? (G는 임의의 군.)",
      "why": "generator의 이미지가 homomorphism을 유일하게 결정한다.",
      "choices": [
        "모든 함수 X→G가 유일한 homomorphism F(X)→G로 확장된다",
        "모든 함수 F(X)→G가 injective이다",
        "모든 G가 F(X)와 동형이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.freegroups.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "group presentation ⟨X | R⟩에서 relators R의 역할은?",
      "why": "quotient를 위해 normal closure가 필요하다.",
      "choices": [
        "F(X)에서 R의 normal closure로 quotient한다",
        "R의 원소를 F(X)에서 제거한다",
        "R을 subgroup으로 단순히 나눈다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.freegroups.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "free group의 subgroup에 대한 Nielsen–Schreier theorem은?",
      "why": "free rank는 원래 rank보다 클 수도 있다.",
      "choices": [
        "모든 subgroup은 free이다",
        "모든 subgroup은 finite이다",
        "모든 subgroup은 cyclic이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.freegroups.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rank 3인 free group의 index 4 subgroup의 rank는?",
      "why": "Schreier formula: 1+4(3−1)=9이다.",
      "written": {
        "type": "integer",
        "expected": "9"
      }
    },
    {
      "id": "ga.priority.freegroups.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "free abelian group ℤ³에서 2ℤ³의 index는?",
      "why": "quotient는 (ℤ/2ℤ)³이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    },
    {
      "id": "ga.priority.freegroups.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "presentation ⟨a,b | ab=ba⟩가 정의하는 군은?",
      "why": "두 generator에 commutation 외 관계가 없으므로 rank 2 free abelian group이다.",
      "choices": [
        "ℤ²",
        "C₂×C₂",
        "free group F₂"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.series": [
    {
      "id": "ga.priority.series.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "가해군 G의 유도열이 만족하는 조건은?",
      "why": "derived series는 반복적으로 commutator subgroup을 취한다.",
      "choices": [
        "유한 단계에서 trivial subgroup에 도달한다",
        "첫 번째 교환자 부분군 [G,G]가 반드시 G와 같다",
        "모든 subgroup이 normal이어야 한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.series.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "composition series에서 각 successive quotient의 조건은?",
      "why": "proper refinement가 불가능한 subnormal series이다.",
      "choices": [
        "simple group",
        "반드시 infinite cyclic group",
        "반드시 abelian group"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.series.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Jordan–Hölder theorem은 두 composition series의 무엇을 보장하는가?",
      "why": "composition factors의 multiset이 군의 불변량이다.",
      "choices": [
        "composition factors가 순서를 제외하면 동형으로 일치한다",
        "모든 중간 subgroup이 동일하다",
        "모든 factor가 cyclic이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.series.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C₇₂의 composition series 길이는?",
      "why": "72=2³·3²이므로 prime factors를 중복 포함해 5개 센다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ga.priority.series.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "solvable group이지만 nilpotent가 아닌 finite group은?",
      "why": "S₃는 derived length 2이나 Sylow 2-subgroup이 normal이 아니다.",
      "choices": [
        "S₃",
        "C₆",
        "C₂×C₂"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.series.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite solvable group의 composition factor는 어떤 군인가?",
      "why": "simple solvable group은 abelian이고 simple abelian group은 prime order cyclic이다.",
      "choices": [
        "prime order cyclic group",
        "모든 finite simple nonabelian group",
        "항상 C₂"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.categories": [
    {
      "id": "ga.priority.categories.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "category에서 initial object I의 universal property는? (X는 임의의 object.)",
      "why": "화살표 방향을 terminal object와 구별한다.",
      "choices": [
        "모든 X에 대해 I→X가 정확히 하나 존재한다",
        "모든 X에 대해 X→I가 정확히 하나 존재한다",
        "모든 X가 I와 동일하다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.categories.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "functor는 morphism에 관해 무엇을 보존해야 하는가?",
      "why": "F(id_X)=id_{F(X)}, F(g∘f)=F(g)∘F(f)이다.",
      "choices": [
        "identity와 composition",
        "모든 morphism의 invertibility만",
        "모든 object의 개수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.categories.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "같은 category의 두 terminal objects 사이의 관계는?",
      "why": "각 방향의 유일한 화살표의 합성은 identity이다.",
      "choices": [
        "유일한 isomorphism이 존재한다",
        "반드시 같은 underlying set이다",
        "morphism이 존재하지 않을 수 있다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.categories.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Grp category에서 coproduct of G,H는?",
      "why": "두 homomorphism G→K,H→K가 유일하게 free product를 통해 factor한다.",
      "choices": [
        "free product G*H",
        "direct product G×H",
        "G∩H"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.categories.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Set category에서 monomorphism이지만 isomorphism은 아닌 예는?",
      "why": "Set의 mono는 injective이고 이 inclusion은 surjective가 아니다.",
      "choices": [
        "{0}↪{0,1}",
        "{0,1}→{0}",
        "{0,1}→{0,1} identity"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.categories.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Ab category의 zero object는?",
      "why": "initial과 terminal을 동시에 만족한다.",
      "choices": [
        "trivial abelian group",
        "ℤ",
        "ℚ"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.tensor": [
    {
      "id": "ga.priority.tensor.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "R이 commutative ring with identity이고 M,N,P가 R-modules일 때 M⊗_R N의 universal property는?",
      "why": "balanced bilinear relations를 강제하는 universal module이다.",
      "choices": [
        "R-bilinear maps M×N→P를 linear maps M⊗N→P로 유일하게 factor한다",
        "모든 arbitrary maps를 factor한다",
        "M,N의 direct sum을 정의한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.tensor.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "commutative ring R 위 M이 flat R-module이라는 조건은?",
      "why": "tensor는 일반적으로 right exact이고 flatness가 left exactness를 보장한다.",
      "choices": [
        "−⊗_R M이 exact functor이다",
        "M이 반드시 finitely generated이다",
        "M이 반드시 cyclic이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.tensor.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℤ/12ℤ ⊗_ℤ ℤ/18ℤ는 order가 몇인 cyclic group인가?",
      "why": "(ℤ/m)⊗(ℤ/n)≅ℤ/gcd(m,n)이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ga.priority.tensor.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "6차원 vector space V의 exterior power ∧²V dimension은?",
      "why": "basis wedge e_i∧e_j, i<j를 세면 binomial(6,2)=15이다.",
      "written": {
        "type": "integer",
        "expected": "15"
      }
    },
    {
      "id": "ga.priority.tensor.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "ℤ 위 tensoring이 injection을 보존하지 않는 예는?",
      "why": "2를 곱하는 사상은 단사이지만 ℤ/2ℤ를 텐서하면 영사상이 된다.",
      "choices": [
        "ℤ→ℤ, x↦2x에 ℤ/2ℤ를 tensor",
        "ℤ→ℤ identity에 ℤ/2ℤ를 tensor",
        "0→ℤ에 ℤ를 tensor"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.tensor.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "V가 n차원 vector space이고 T:V→V가 linear endomorphism일 때 ∧ⁿT는 ∧ⁿV 위에서 어떻게 작용하는가?",
      "why": "top exterior power는 1차원이며 determinant로 작용한다.",
      "choices": [
        "det(T)를 곱한다",
        "tr(T)를 곱한다",
        "rank(T)를 곱한다"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.semisimple": [
    {
      "id": "ga.priority.semisimple.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "semisimple module M의 정의는?",
      "why": "simple summands는 infinite family일 수도 있다.",
      "choices": [
        "simple modules의 direct sum",
        "모든 원소가 torsion",
        "모든 원소가 nilpotent"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.semisimple.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "semisimple module의 모든 submodule에 대해 성립하는 조건은?",
      "why": "submodule에 complement가 존재하는 성질은 semisimplicity와 동치이다.",
      "choices": [
        "direct summand이다",
        "반드시 simple이다",
        "반드시 finite이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.semisimple.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Wedderburn–Artin theorem에서 semisimple Artinian ring의 형태는?",
      "why": "simple Artinian factors가 matrix rings이다.",
      "choices": [
        "division rings 위 full matrix rings의 유한 직접곱",
        "모든 integral domains의 무한 직접곱",
        "항상 commutative field"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.semisimple.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "M₃(F₅)의 F₅-vector space dimension은?",
      "why": "3×3 matrix entry가 9개이다.",
      "written": {
        "type": "integer",
        "expected": "9"
      }
    },
    {
      "id": "ga.priority.semisimple.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "ring ℤ/4ℤ가 자기 위 module로 semisimple이 아닌 이유는?",
      "why": "(2)의 가능한 nontrivial complement가 존재하지 않는다.",
      "choices": [
        "ideal (2)가 direct summand가 아니다",
        "모든 ideal이 zero이다",
        "ring이 field이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.semisimple.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "체 k 위 matrix ring M₂(k)에서 left ideals M₂(k)e₁₁, M₂(k)e₂₂의 합은? (eᵢⱼ는 matrix units.)",
      "why": "첫째 열과 둘째 열을 각각 독립적으로 분해한다.",
      "choices": [
        "ring의 direct sum decomposition as left modules",
        "zero module",
        "두 ideal의 intersection"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.splitting": [
    {
      "id": "ga.priority.splitting.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "F 위 nonconstant polynomial f∈F[x]의 splitting field란?",
      "why": "모든 근을 포함하는 최소 extension을 취한다.",
      "choices": [
        "f의 모든 근으로 생성되어 f가 linear factors로 분해되는 extension",
        "f의 근 하나만 포함하는 임의 extension",
        "f가 irreducible인 extension"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.splitting.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "algebraic element α가 F 위 separable이라는 조건은?",
      "why": "separability는 minimal polynomial의 root multiplicity에 관한 성질이다.",
      "choices": [
        "minimal polynomial이 repeated roots를 갖지 않는다",
        "minimal polynomial의 degree가 반드시 1이다",
        "α가 transcendental이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.splitting.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite extension K/F가 Galois일 필요충분조건은?",
      "why": "finite Galois extension은 두 성질을 모두 만족한다.",
      "choices": [
        "normal이고 separable이다",
        "normal이거나 separable이다",
        "K가 algebraically closed이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.splitting.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "x³−2의 ℚ 위 splitting field degree는?",
      "why": "실근 ∛2의 degree는 3이고 primitive cube root of unity를 추가하면 degree 2이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ga.priority.splitting.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℚ 위 primitive 15th root of unity의 minimal polynomial degree는?",
      "why": "φ(15)=15(1−1/3)(1−1/5)=8이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    },
    {
      "id": "ga.priority.splitting.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "separable extension이지만 normal이 아닌 예는?",
      "why": "실수체 안의 ℚ(∛2)는 x³−2의 nonreal roots를 포함하지 않는다.",
      "choices": [
        "ℚ(∛2)/ℚ",
        "ℚ(i)/ℚ",
        "ℚ(√2)/ℚ"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.free-abelian": [
    {
      "id": "ga.priority.free-abelian.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "abelian group A의 subset B가 ℤ-basis라는 뜻은?",
      "why": "free abelian group의 basis는 ℤ-module basis이다.",
      "choices": [
        "모든 원소가 B의 유한 integer linear combination으로 유일하게 표현된다",
        "모든 원소가 B에 속한다",
        "모든 원소가 rational coefficient로만 표현된다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.free-abelian.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite rank free abelian group의 모든 subgroup은?",
      "why": "PID ℤ 위 free module의 submodule theorem을 적용한다.",
      "choices": [
        "free abelian이고 rank는 원래 rank 이하이다",
        "반드시 finite cyclic이다",
        "반드시 direct summand이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.free-abelian.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℤ⁴의 subgroup 3ℤ×2ℤ×ℤ×5ℤ의 index를 구하시오.",
      "why": "좌표별 index의 곱 3·2·1·5이다.",
      "written": {
        "type": "integer",
        "expected": "30"
      }
    },
    {
      "id": "ga.priority.free-abelian.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℤ²의 subgroup generated by (2,1),(0,3)의 index는?",
      "why": "두 생성원을 열로 둔 정수 행렬의 determinant 절댓값이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ga.priority.free-abelian.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "free abelian group ℤ의 subgroup이지만 direct summand가 아닌 것은?",
      "why": "ℤ=2ℤ⊕H이면 H≅ℤ/2ℤ인데 ℤ는 torsion-free이다.",
      "choices": [
        "2ℤ",
        "{0}",
        "ℤ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.free-abelian.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "free abelian group ℤ³에서 각 basis vector의 image를 임의의 abelian group A 안에 정하면?",
      "why": "integer linear combinations의 image를 선형적으로 정한다.",
      "choices": [
        "유일한 group homomorphism ℤ³→A가 결정된다",
        "반드시 injective homomorphism이 된다",
        "A가 finite이면 확장할 수 없다"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.separable": [
    {
      "id": "ga.priority.separable.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "체 F 위 nonconstant polynomial f가 algebraic closure 안에서 중근이 없다는 뜻의 separable 조건은?",
      "why": "중근이 없다는 조건이며 splitting과 다르다.",
      "choices": [
        "서로 다른 모든 근의 multiplicity가 1이다",
        "모든 근이 base field에 있다",
        "f가 반드시 irreducible이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.separable.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "체 F 위 nonconstant polynomial f가 algebraic closure에서 중근을 갖지 않을 필요충분조건은?",
      "why": "f와 formal derivative f′의 공통근이 정확히 repeated root에 해당한다. imperfect field에서 F[x]의 irreducible factor 중복 여부와는 구별해야 한다.",
      "choices": [
        "gcd(f,f′)=1",
        "gcd(f,f′)=f",
        "f′=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.separable.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₅[x]에서 x⁵−2의 distinct roots 수를 algebraic closure에서 구하시오.",
      "why": "characteristic 5에서 x⁵−2=(x−2)⁵이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ga.priority.separable.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℚ 위 irreducible degree 7 polynomial의 distinct complex roots 수는?",
      "why": "characteristic 0의 irreducible polynomial은 separable이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "ga.priority.separable.q05",
      "language": "ko",
      "difficulty": 3,
      "prompt": "소수 p에 대해 F_p(t) 위 inseparable irreducible polynomial의 예는? (t는 indeterminate.)",
      "why": "F_p[t]의 prime element t에 대한 Eisenstein criterion으로 기약이며 formal derivative가 0이다.",
      "choices": [
        "x^p−t",
        "x−t",
        "x^p−x−t"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.separable.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite separable extension K/F의 algebraic closure 안으로의 F-embedding 수는?",
      "why": "각 embedding은 separable minimal polynomial의 근으로 확장되며 전체 수는 degree이다.",
      "choices": [
        "[K:F]",
        "항상 1",
        "[K:F]²"
      ],
      "answerIndex": 0
    }
  ],
  "ga.priority.cyclotomic": [
    {
      "id": "ga.priority.cyclotomic.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "n번째 cyclotomic polynomial Φ_n(x)의 complex roots는?",
      "why": "primitive nth roots of unity만 취한다.",
      "choices": [
        "order가 정확히 n인 roots of unity",
        "x^n−1의 모든 근",
        "order가 n보다 큰 roots of unity"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.cyclotomic.q02",
      "language": "ko",
      "difficulty": 2,
      "prompt": "양의 정수 n에 대해 ζ_n이 primitive nth root of unity일 때 ℚ(ζ_n)/ℚ의 Galois group은 무엇과 동형인가?",
      "why": "automorphism은 ζ_n을 ζ_n^a (gcd(a,n)=1)로 보낸다.",
      "choices": [
        "(ℤ/nℤ)× (unit group)",
        "항상 additive ℤ/nℤ",
        "항상 symmetric group S_n"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.cyclotomic.q03",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Φ₁₂(x)의 degree를 구하시오.",
      "why": "φ(12)=12·(1−1/2)·(1−1/3)=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ga.priority.cyclotomic.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Φ₈(x)는 무엇인가?",
      "why": "x⁸−1=(x⁴−1)(x⁴+1)에서 order가 정확히 8인 근을 취한다.",
      "choices": [
        "x⁴+1",
        "x⁴−1",
        "x²+1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ga.priority.cyclotomic.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ζ₇이 primitive seventh root이면 ℚ(ζ₇)에서 ζ₇↦ζ₇³인 automorphism의 order는?",
      "why": "3 modulo 7의 multiplicative order는 6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ga.priority.cyclotomic.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "ℚ 위 cyclotomic extension의 Galois group이 cyclic일 필요 없음을 보이는 n은?",
      "why": "(ℤ/8ℤ)×≅C₂×C₂이다.",
      "choices": [
        "8",
        "5",
        "7"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "df/0": [
    "ga.priority.prelim"
  ],
  "hunger/0": [
    "ga.priority.prelim"
  ],
  "df/5": [
    "ga.priority.products"
  ],
  "fraleigh/11": [
    "ga.priority.products"
  ],
  "df/11": [
    "ga.priority.vector"
  ],
  "hunger/7": [
    "ga.priority.vector"
  ],
  "lang/13": [
    "ga.priority.vector"
  ],
  "rotman-ama/8": [
    "ga.priority.vector"
  ],
  "aluffi/6": [
    "ga.priority.vector"
  ],
  "df/15": [
    "ga.priority.commgeom"
  ],
  "df/16": [
    "ga.priority.dvr"
  ],
  "df/18": [
    "ga.priority.rep"
  ],
  "lang/18": [
    "ga.priority.rep"
  ],
  "df/19": [
    "ga.priority.chars"
  ],
  "fraleigh/33": [
    "ga.priority.finitefield"
  ],
  "fraleigh/38": [
    "ga.priority.free-abelian"
  ],
  "fraleigh/39": [
    "ga.priority.freegroups"
  ],
  "fraleigh/40": [
    "ga.priority.freegroups"
  ],
  "fraleigh/35": [
    "ga.priority.series"
  ],
  "hunger/10": [
    "ga.priority.categories"
  ],
  "grillet/16": [
    "ga.priority.categories"
  ],
  "aluffi/1": [
    "ga.priority.categories"
  ],
  "lang/16": [
    "ga.priority.tensor"
  ],
  "aluffi/8": [
    "ga.priority.tensor"
  ],
  "lang/17": [
    "ga.priority.semisimple"
  ],
  "grillet/9": [
    "ga.priority.semisimple"
  ],
  "fraleigh/50": [
    "ga.priority.splitting"
  ],
  "fraleigh/51": [
    "ga.priority.separable"
  ],
  "fraleigh/55": [
    "ga.priority.cyclotomic"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
