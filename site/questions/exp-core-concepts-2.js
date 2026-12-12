// Standard mathematical definitions, theorem recall, calculations and applications. Candidate status is provisional.
'use strict';
(()=>{
const banks={
  "next.depth": [
    {
      "id": "next.depth.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "local ring (R,m) 위 finite nonzero M의 regular sequence x₁,…,x_r 조건은?",
      "why": "순차적으로 곱셈 사상이 injective인지 검사한다.",
      "choices": [
        "각 x_i∈m이 M/(x₁,…,x_(i−1))M 위 nonzerodivisor이고 최종 quotient가 nonzero",
        "각 x_i가 unit",
        "각 x_i가 nilpotent"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.depth.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian local ring의 finite nonzero module M의 depth란?",
      "why": "regular sequence의 길이로 측정한다.",
      "choices": [
        "maximal ideal 안의 M-regular sequence의 최대 길이",
        "M의 generating set 크기",
        "M의 cardinality"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.depth.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian local ring R이 Cohen–Macaulay라는 조건은?",
      "why": "depth가 Krull dimension에 도달한다.",
      "choices": [
        "depth R=dim R",
        "depth R=0 항상",
        "R이 반드시 field"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.depth.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "regular local ring은 Cohen–Macaulay인가?",
      "why": "regular system of parameters는 regular sequence이다.",
      "choices": [
        "그렇다",
        "아니다",
        "dimension 0에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.depth.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[[x,y]]에서 (x,y)는 regular sequence인가?",
      "why": "x가 nonzerodivisor이고 quotient는 k[[y]]이다.",
      "choices": [
        "그렇다",
        "아니다",
        "x=y일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.depth.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[[x,y]]/(x)의 Krull dimension은?",
      "why": "k[[y]]와 동형이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.depth.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "체 k에 대해 k[[x,y]]/(xy)에서 x의 상은 영인자가 아닌 원소인가?",
      "why": "y의 상은 0이 아니지만 x의 상과 곱하면 0이 된다.",
      "choices": [
        "아니다",
        "그렇다",
        "그렇다. y의 상이 가역원이기 때문이다."
      ],
      "answerIndex": 0
    },
    {
      "id": "next.depth.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "field k의 local ring으로서 depth는?",
      "why": "maximal ideal이 0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "next.fermat": [
    {
      "id": "next.fermat.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "mod m에서 unit residue class의 조건은?",
      "why": "Bezout identity이다.",
      "choices": [
        "gcd(a,m)=1",
        "a가 prime",
        "a<m/2"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fermat.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "multiplicative order of a modulo m (a가 unit)의 뜻은?",
      "why": "unit group에서 원소의 위수이다.",
      "choices": [
        "a^n≡1 mod m인 최소 양의 n",
        "a≡n mod m인 최소 n",
        "항상 m"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fermat.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Euler totient φ(m)는 무엇을 세는가?",
      "why": "unit group의 크기이다.",
      "choices": [
        "mod m의 invertible residue classes",
        "m의 모든 약수",
        "m 이하 모든 소수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fermat.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "소수 p와 p∤a에 대한 Fermat little theorem은?",
      "why": "F_p의 unit group 위수가 p−1이다.",
      "choices": [
        "a^(p−1)≡1 mod p",
        "a^p≡0 mod p",
        "a^(p+1)≡1 mod p 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fermat.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "3의 modulo 7 multiplicative order는?",
      "why": "3³≡−1, 3²≡2, 3⁶≡1이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.fermat.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "2^20 mod 7의 least nonnegative residue는?",
      "why": "2³≡1이고 20≡2 mod 3이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.fermat.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "mod 15에서 2의 multiplicative order는?",
      "why": "2⁴≡1이고 낮은 양의 지수는 안 된다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.fermat.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "φ(45)는?",
      "why": "45(1−1/3)(1−1/5)이다.",
      "written": {
        "type": "integer",
        "expected": "24"
      }
    }
  ],
  "next.foundation-set": [
    {
      "id": "next.foundation-set.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "transitive set A의 정의는?",
      "why": "원소의 원소도 A에 속한다.",
      "choices": [
        "x∈A이면 x⊆A",
        "A의 모든 원소가 동일",
        "A가 반드시 ordinal"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.foundation-set.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "well-founded relation R의 표준 set-based 조건은?",
      "why": "minimal element 조건이다.",
      "choices": [
        "모든 nonempty subset에 R-minimal element가 존재",
        "모든 두 원소가 비교 가능",
        "모든 subset에 greatest element가 존재"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.foundation-set.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Axiom of Extensionality의 내용은?",
      "why": "membership가 집합을 결정한다.",
      "choices": [
        "같은 원소를 가진 두 집합은 같다",
        "모든 집합은 유한",
        "모든 집합의 원소는 ordinal"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.foundation-set.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "ZF의 Foundation axiom은 어떤 관계를 배제하는가?",
      "why": "singleton {x}에 적용한다.",
      "choices": [
        "x∈x",
        "x⊆x",
        "∅⊆x"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.foundation-set.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A={∅,{∅}}는 transitive set인가?",
      "why": "{∅}의 원소 ∅도 A에 속한다.",
      "choices": [
        "그렇다",
        "아니다",
        "A가 공집합일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.foundation-set.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "von Neumann ordinal 4의 cardinality는?",
      "why": "0,1,2,3을 원소로 갖는다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.foundation-set.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Foundation 아래 x∈y와 y∈x가 동시에 성립할 수 있는가?",
      "why": "{x,y}가 ∈-minimal element를 갖지 못한다.",
      "choices": [
        "아니다",
        "그렇다",
        "x≠y일 때 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.foundation-set.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "transitive sets A,B의 union A∪B는 transitive인가?",
      "why": "원소들의 원소가 원래 집합에 포함된다.",
      "choices": [
        "그렇다",
        "아니다",
        "A=B일 때만"
      ],
      "answerIndex": 0
    }
  ],
  "next.holomorphic": [
    {
      "id": "next.holomorphic.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex differentiability at z의 정의는?",
      "why": "모든 complex direction에서 같은 극한이다.",
      "choices": [
        "h→0 complex h에서 (f(z+h)−f(z))/h의 극한 존재",
        "real h에서만 극한 존재",
        "f가 continuous면 충분"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.holomorphic.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic function on open U의 조건은?",
      "why": "open domain 전체에서 복소미분가능하다.",
      "choices": [
        "U의 모든 점에서 complex differentiable",
        "한 점에서만 differentiable",
        "f가 real-valued"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.holomorphic.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "biholomorphism의 조건은?",
      "why": "complex manifolds의 isomorphism이다.",
      "choices": [
        "bijective holomorphic map with holomorphic inverse",
        "bijective continuous map만",
        "항상 linear map"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.holomorphic.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "open U에서 C¹ real functions u,v에 대해 f=u+iv가 holomorphic이기 위한 조건은?",
      "why": "Cauchy–Riemann equations이다.",
      "choices": [
        "u_x=v_y, u_y=−v_x",
        "u_x=−v_y, u_y=v_x",
        "u=v"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.holomorphic.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=z³−2z의 z=2에서 derivative는?",
      "why": "3·4−2이다.",
      "written": {
        "type": "integer",
        "expected": "10"
      }
    },
    {
      "id": "next.holomorphic.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=conj(z)가 complex differentiable인 점은?",
      "why": "real과 imaginary 방향 quotient가 1,−1이다.",
      "choices": [
        "없다",
        "원점만",
        "모든 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.holomorphic.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "connected domain의 real-valued holomorphic function은?",
      "why": "Cauchy–Riemann으로 모든 partial derivatives가 0이다.",
      "choices": [
        "constant",
        "항상 nonconstant",
        "항상 zero만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.holomorphic.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=e^z의 derivative가 0인 점이 존재하는가?",
      "why": "f'=e^z≠0이다.",
      "choices": [
        "아니다",
        "그렇다",
        "z=0만"
      ],
      "answerIndex": 0
    }
  ],
  "next.separation": [
    {
      "id": "next.separation.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "T₁ space의 표준 정의 중 하나는?",
      "why": "두 distinct points를 각각 open neighborhood로 구분한다.",
      "choices": [
        "모든 singleton이 closed",
        "모든 singleton이 open",
        "모든 subset이 compact"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Hausdorff (T₂) space의 조건은?",
      "why": "두 점을 open sets로 분리한다.",
      "choices": [
        "distinct points가 disjoint open neighborhoods를 가짐",
        "각 점이 dense",
        "모든 open set이 closed"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "T₀ space의 조건은?",
      "why": "topological distinguishability이다.",
      "choices": [
        "distinct points 중 한 점만 포함하는 open set 존재",
        "두 disjoint neighborhoods가 반드시 존재",
        "모든 singleton이 open"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Hausdorff space에서 수렴하는 수열의 극한은?",
      "why": "disjoint neighborhoods로 모순을 얻는다.",
      "choices": [
        "유일",
        "항상 두 개",
        "항상 모든 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Sierpiński space X={0,1}, topology {∅,{1},X}는 T₀인가?",
      "why": "{1}이 두 점을 구분한다.",
      "choices": [
        "그렇다",
        "아니다",
        "discrete일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "X={0,1}에 위상 {∅,{1},X}를 준 시에르핀스키 공간은 T₁ 공간인가?",
      "why": "한원소집합 {1}의 여집합 {0}은 열린집합이 아니므로 {1}은 닫힌집합이 아니다.",
      "choices": [
        "아니다",
        "그렇다",
        "하우스도르프 공간이면서 T₁ 공간이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "무한집합의 cofinite topology는 T₁이면서 Hausdorff가 아닌가?",
      "why": "nonempty open sets는 항상 intersect한다.",
      "choices": [
        "그렇다",
        "아니다",
        "finite set에서도 항상 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.separation.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "discrete space에서 distinct points의 disjoint open neighborhoods로 쓸 수 있는 것은?",
      "why": "모든 singleton이 open이다.",
      "choices": [
        "각 singleton",
        "전체 X 두 개",
        "공집합 두 개"
      ],
      "answerIndex": 0
    }
  ],
  "next.cyclotomic": [
    {
      "id": "next.cyclotomic.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "primitive nth root of unity의 조건은?",
      "why": "더 작은 positive exponent에서 1이 되지 않는다.",
      "choices": [
        "multiplicative order가 정확히 n",
        "n제곱이 1이면 모두 primitive",
        "실수 root만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cyclotomic.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "nth cyclotomic polynomial Φ_n의 roots는?",
      "why": "order가 정확히 n인 roots의 monic product이다.",
      "choices": [
        "primitive nth roots of unity",
        "모든 nth roots 항상",
        "모든 roots of x^n+1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cyclotomic.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cyclotomic field Q(ζ_n)는 무엇인가?",
      "why": "root of unity가 생성하는 number field이다.",
      "choices": [
        "primitive nth root를 Q에 adjoint한 field",
        "real numbers 전체",
        "n원소 finite field"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cyclotomic.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cyclotomic extension Q(ζ_n)/Q의 degree 공식은?",
      "why": "cyclotomic polynomial의 irreducibility이다.",
      "choices": [
        "φ(n)",
        "n 항상",
        "n−1 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cyclotomic.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Φ₈(x)는?",
      "why": "primitive eighth roots는 x⁴=−1의 네 roots이다.",
      "choices": [
        "x⁴+1",
        "x⁸−1",
        "x⁴−1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cyclotomic.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "[Q(ζ₁₂):Q]는?",
      "why": "φ(12)=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.cyclotomic.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Q(ζ₈)의 maximal real subfield의 degree over Q는?",
      "why": "complex conjugation의 fixed field index는 2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.cyclotomic.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Φ₆(x)는?",
      "why": "primitive sixth roots의 sum은 1, product는 1이다.",
      "choices": [
        "x²−x+1",
        "x²+x+1",
        "x²−1"
      ],
      "answerIndex": 0
    }
  ],
  "next.group-coh": [
    {
      "id": "next.group-coh.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "G-module M에 대해 H⁰(G,M)의 정의적 해석은?",
      "why": "invariants functor이다.",
      "choices": [
        "G-invariant elements M^G",
        "coinvariants M_G 항상",
        "모든 functions G→M"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.group-coh.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "group cohomology H^n(G,M)는 어떤 derived functor인가?",
      "why": "Ext^n_{ZG}(Z,M)이다.",
      "choices": [
        "invariants functor의 right derived functor",
        "coinvariants의 left derived functor",
        "tensor over Z만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.group-coh.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "additive notation의 1-cocycle f:G→M의 조건은?",
      "why": "crossed homomorphism 조건이다.",
      "choices": [
        "f(gh)=f(g)+g·f(h)",
        "f(gh)=f(g)+f(h) 항상",
        "f가 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.group-coh.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "trivial G-action의 H¹(G,M)는?",
      "why": "1-cocycles는 homomorphisms이고 coboundaries는 0이다.",
      "choices": [
        "Hom(G,M)",
        "M 항상",
        "G 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.group-coh.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "trivial action에서 H¹(C₂,Z)는?",
      "why": "Z에 order dividing 2인 nonzero element가 없다.",
      "choices": [
        "0",
        "Z/2",
        "Z"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.group-coh.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "trivial action에서 H¹(C₃,Z/3)의 cardinality는?",
      "why": "generator의 image를 임의로 고른다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "next.group-coh.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "finite G의 Q-vector space representation M에 대해 H^n(G,M), n>0은?",
      "why": "averaging으로 invariants functor가 exact이다.",
      "choices": [
        "0",
        "항상 M",
        "항상 Q"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.group-coh.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "trivial group {e}에 대해 H⁰({e},M)는?",
      "why": "모든 원소가 invariant이다.",
      "choices": [
        "M",
        "0",
        "Z 항상"
      ],
      "answerIndex": 0
    }
  ],
  "next.class-field": [
    {
      "id": "next.class-field.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "number field K의 ideal class group의 표준 정의는?",
      "why": "fractional ideal group의 quotient이다.",
      "choices": [
        "nonzero fractional ideals modulo principal fractional ideals",
        "모든 integral ideals의 additive quotient",
        "K의 unit group"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.class-field.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "number field extension이 abelian이라는 조건은?",
      "why": "Galois group의 commutativity이다.",
      "choices": [
        "Galois이고 Galois group이 abelian",
        "finite extension이면 충분",
        "field degree가 prime만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.class-field.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "ray class group modulo modulus m의 기본 구조는?",
      "why": "congruence 및 real sign 조건을 갖는 principal ideals로 나눈다.",
      "choices": [
        "m과 서로소인 fractional ideals modulo ray principal ideals",
        "모든 prime ideals의 단순 집합",
        "모든 algebraic integers의 additive group"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.class-field.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "ordinary Hilbert class field의 Galois group과 ideal class group의 관계는?",
      "why": "ordinary ideal class group에는 finite places와 real places에서 비분기인 abelian class field가 대응한다.",
      "choices": [
        "Artin reciprocity에 의한 동형",
        "항상 trivial",
        "unit group과 항상 같음"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.class-field.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "K=Q의 ordinary ideal class group은?",
      "why": "Z는 PID이다.",
      "choices": [
        "trivial",
        "Z",
        "C₂"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.class-field.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ordinary ideal class number 1인 number field의 Hilbert class field degree는?",
      "why": "class number와 degree가 같다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.class-field.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "finite Galois extension L/K가 abelian이면 모든 intermediate E/K는 Galois인가?",
      "why": "abelian group의 모든 subgroup은 normal이다.",
      "choices": [
        "그렇다",
        "아니다",
        "degree 2일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.class-field.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "principal fractional ideal (α)의 ideal class는?",
      "why": "principal ideals를 quotient에서 제거한다.",
      "choices": [
        "identity class",
        "항상 nontrivial",
        "α의 field trace"
      ],
      "answerIndex": 0
    }
  ],
  "next.flag": [
    {
      "id": "next.flag.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "n차원 vector space의 complete flag란?",
      "why": "차원이 한 단계씩 증가하는 chain이다.",
      "choices": [
        "0=V₀⊂V₁⊂…⊂V_n=V, dim V_i=i",
        "임의의 subspace 하나",
        "모든 V_i가 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.flag.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Grassmannian Gr(k,n)의 points는?",
      "why": "subspaces 자체를 parametrizes한다.",
      "choices": [
        "n차원 공간의 k차원 linear subspaces",
        "k개의 ordered vectors",
        "모든 linear maps rank k"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.flag.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "homogeneous space G/H의 표준 points는?",
      "why": "H가 normal일 필요는 없다.",
      "choices": [
        "left cosets gH",
        "normal subgroup만",
        "G의 모든 elements 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.flag.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "GL_n(C)의 standard complete flag stabilizer는?",
      "why": "첫 i개의 basis span을 보존한다.",
      "choices": [
        "invertible upper triangular matrices",
        "diagonal matrices만",
        "permutation matrices만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.flag.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Gr(2,5)의 complex dimension은?",
      "why": "k(n−k)=2·3이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.flag.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "complete flag variety of C⁴의 complex dimension은?",
      "why": "n(n−1)/2이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.flag.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Gr(1,n)은 어떤 variety와 자연동형인가?",
      "why": "complex lines를 parametrizes한다.",
      "choices": [
        "CP^(n−1)",
        "CP^n",
        "C^n"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.flag.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C³에서 complete flag는 line과 무엇을 고르는가?",
      "why": "dim 1과 2의 nested subspaces이다.",
      "choices": [
        "그 line을 포함하는 plane",
        "line과 disjoint인 plane",
        "임의의 다른 line만"
      ],
      "answerIndex": 0
    }
  ],
  "next.matrix": [
    {
      "id": "next.matrix.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "matrices A,B의 similarity 조건은?",
      "why": "한 linear operator의 다른 basis 표현이다.",
      "choices": [
        "invertible P에 대해 B=P⁻¹AP",
        "B=A+P",
        "B=P*A P만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.matrix.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unitary matrix U의 정의는?",
      "why": "complex inner product를 보존한다.",
      "choices": [
        "U*U=I",
        "U²=0",
        "U*=−U 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.matrix.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Hermitian matrix A의 조건은?",
      "why": "conjugate transpose와 같다.",
      "choices": [
        "A*=A",
        "Aᵀ=−A",
        "A²=I 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.matrix.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex normal matrix는 어떤 similarity로 diagonalize되는가?",
      "why": "finite-dimensional spectral theorem이다.",
      "choices": [
        "unitary similarity",
        "항상 real orthogonal similarity",
        "어떤 similarity도 불가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.matrix.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A=[[2,1],[0,2]]의 eigenvalue 2의 eigenspace dimension은?",
      "why": "A−2I의 rank가 1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.matrix.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A=diag(1,−2,5)의 trace는?",
      "why": "1−2+5이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.matrix.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "A와 B가 similar이면 characteristic polynomial은?",
      "why": "det(tI−P⁻¹AP)=det(tI−A)이다.",
      "choices": [
        "같다",
        "항상 부호 반대",
        "degree만 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.matrix.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Hermitian A=[[3,i],[−i,3]]의 최대 eigenvalue는?",
      "why": "characteristic polynomial (3−λ)²−1이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    }
  ],
  "next.fuchsian": [
    {
      "id": "next.fuchsian.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "upper half-plane H의 표준 hyperbolic metric은?",
      "why": "constant curvature −1 metric이다.",
      "choices": [
        "ds²=(dx²+dy²)/y²",
        "ds²=dx²+dy²",
        "ds²=y²dx²"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Fuchsian group의 표준 정의는?",
      "why": "orientation-preserving hyperbolic isometries의 discrete subgroup이다.",
      "choices": [
        "discrete subgroup of PSL₂(R)",
        "모든 finite subgroup of C×",
        "arbitrary permutation group"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "real matrix [[a,b],[c,d]] with determinant 1의 Möbius action은?",
      "why": "fractional linear action이다.",
      "choices": [
        "z↦(az+b)/(cz+d)",
        "z↦az+b+cz+d",
        "z↦(a+c)z"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "γ=[[a,b],[c,d]]∈SL₂(R)이고 z가 upper half-plane에 있을 때 Möbius action의 Im γz는?",
      "why": "determinant 1을 이용한다.",
      "choices": [
        "Im z/|cz+d|²",
        "Im z·|cz+d|²",
        "항상 Im z"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "matrix [[1,3],[0,1]]의 action은?",
      "why": "translation이다.",
      "choices": [
        "z↦z+3",
        "z↦3z",
        "z↦−1/z"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "matrix [[0,−1],[1,0]]의 action은?",
      "why": "fractional linear formula이다.",
      "choices": [
        "z↦−1/z",
        "z↦1/z",
        "z↦z−1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "inversion z↦−1/z의 upper half-plane fixed point는?",
      "why": "z²=−1에서 양의 허수부를 택한다.",
      "choices": [
        "i",
        "−i",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fuchsian.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "PSL₂(R)에서 −I는 어떤 원소로 작용하는가?",
      "why": "분자와 분모의 부호가 상쇄된다.",
      "choices": [
        "identity",
        "z↦−z",
        "z↦conj z"
      ],
      "answerIndex": 0
    }
  ],
  "next.mobius": [
    {
      "id": "next.mobius.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex Möbius transformation의 표준 형식은?",
      "why": "sphere의 degree-one rational map이다.",
      "choices": [
        "(az+b)/(cz+d), ad−bc≠0",
        "arbitrary polynomial",
        "a+bz² 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.mobius.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Möbius transformation의 pole은 c≠0일 때?",
      "why": "denominator가 0인 점이다.",
      "choices": [
        "−d/c",
        "−b/a",
        "a/c"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.mobius.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "서로 다른 네 유한 복소수의 cross ratio (z₁,z₂;z₃,z₄)의 한 표준 정의는?",
      "why": "네 점의 projective invariant이다.",
      "choices": [
        "(z₁−z₃)(z₂−z₄)/((z₁−z₄)(z₂−z₃))",
        "z₁+z₂−z₃−z₄",
        "z₁z₂z₃z₄"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.mobius.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Möbius transformations는 generalized circles를 무엇으로 보내는가?",
      "why": "circles와 lines를 교환할 수 있다.",
      "choices": [
        "generalized circles",
        "항상 원점",
        "항상 straight lines만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.mobius.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=(z−2)/(z+1)의 f(∞)는?",
      "why": "leading coefficients의 비이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.mobius.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=(2z+3)/(z+2)의 determinant ad−bc는?",
      "why": "4−3=1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.mobius.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "세 distinct points를 각각 다른 세 distinct points로 보내는 Möbius map은 몇 개인가?",
      "why": "three-transitivity와 fixed point의 최대 개수 때문이다.",
      "choices": [
        "유일하다",
        "항상 두 개",
        "무한히 많다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.mobius.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=1/z와 g(z)=1/z의 합성은?",
      "why": "inversion을 두 번 적용한다.",
      "choices": [
        "identity",
        "z↦−z",
        "constant 1"
      ],
      "answerIndex": 0
    }
  ],
  "next.locally-convex": [
    {
      "id": "next.locally-convex.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "topological vector space의 기본 조건은?",
      "why": "vector structure와 topology가 호환된다.",
      "choices": [
        "vector addition과 scalar multiplication이 continuous",
        "norm이 반드시 주어짐",
        "모든 subset이 open"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.locally-convex.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "seminorm p의 기본 공리는?",
      "why": "norm과 달리 nonzero kernel이 가능하다.",
      "choices": [
        "p≥0, subadditivity, p(λx)=|λ|p(x)",
        "p(x)=0 iff x=0 반드시",
        "p(x+y)=p(x)+p(y) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.locally-convex.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "locally convex topological vector space의 조건은?",
      "why": "원점 근방의 convexity이다.",
      "choices": [
        "0에서 convex neighborhoods의 local basis가 존재",
        "모든 open set이 convex",
        "공간이 반드시 Banach"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.locally-convex.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "seminorm family가 생성하는 topology가 Hausdorff이기 위한 조건은?",
      "why": "seminorm들이 points를 분리한다.",
      "choices": [
        "nonzero x마다 어떤 p_i(x)>0",
        "모든 seminorm이 동일",
        "모든 p_i=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.locally-convex.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R²의 p(x,y)=|x|는 norm인가?",
      "why": "nonzero (0,1)에서 0이다.",
      "choices": [
        "아니다",
        "그렇다",
        "y=0일 때만 norm"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.locally-convex.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "p(x,y)=|x|+2|y|의 p(−2,3)는?",
      "why": "2+6=8이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    },
    {
      "id": "next.locally-convex.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "R²에서 p₁(x,y)=|x|, p₂(x,y)=|y|가 함께 생성하는 topology는 Hausdorff인가?",
      "why": "common kernel이 {0}이다.",
      "choices": [
        "그렇다",
        "아니다",
        "각각 norm일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.locally-convex.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "seminorm p에서 ker p는 vector subspace인가?",
      "why": "subadditivity와 homogeneity 때문이다.",
      "choices": [
        "그렇다",
        "아니다",
        "finite dimension일 때만"
      ],
      "answerIndex": 0
    }
  ],
  "next.cauchy": [
    {
      "id": "next.cauchy.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "piecewise C¹ closed curve γ의 winding number about a (a∉image γ)의 적분 정의는?",
      "why": "a를 감싸는 signed 횟수이다.",
      "choices": [
        "(1/2πi)∮γ dz/(z−a)",
        "∮γ (z−a)dz",
        "γ의 arc length"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cauchy.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic primitive F of f의 조건은?",
      "why": "complex derivative가 f이다.",
      "choices": [
        "F'=f",
        "F=f'",
        "F·f=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cauchy.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "curve integral ∫γ f(z)dz의 parametrized definition은?",
      "why": "방향이 있는 complex line integral이다.",
      "choices": [
        "∫f(γ(t))γ'(t)dt",
        "∫f(γ(t))|γ'(t)|dt",
        "f(γ(1))−f(γ(0)) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cauchy.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "simply connected domain의 holomorphic f는 primitive를 갖는가?",
      "why": "Cauchy theorem으로 path independence를 얻는다.",
      "choices": [
        "그렇다",
        "아니다",
        "f가 bounded일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cauchy.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "positive unit circle에서 ∮ dz/z는?",
      "why": "winding number 1이다.",
      "choices": [
        "2πi",
        "0",
        "π"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cauchy.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "positive unit circle에서 ∮ z² dz는?",
      "why": "z³/3이 entire primitive이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "next.cauchy.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "f holomorphic on neighborhood of closed unit disk일 때 (1/2πi)∮ f(z)/z² dz (positive boundary)는?",
      "why": "Cauchy derivative formula이다.",
      "choices": [
        "f'(0)",
        "f(0)",
        "f''(0)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cauchy.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "positive unit circle에서 ∮ dz/(z−2)는?",
      "why": "pole이 원판 밖에 있다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "next.sheaf": [
    {
      "id": "next.sheaf.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "presheaf of sets on topological space X의 기본 functor 방향은?",
      "why": "큰 open에서 작은 open으로 restriction한다.",
      "choices": [
        "open sets의 inclusion category의 opposite에서 Set으로",
        "Set에서 X 자체로",
        "covariant functor만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.sheaf.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "stalk F_x의 정의는?",
      "why": "germ을 동일시한다.",
      "choices": [
        "x의 open neighborhoods에 대한 sections의 direct limit",
        "모든 X 위 sections의 product",
        "x의 여집합 위 sections만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.sheaf.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "continuous real-valued functions on X의 U↦C(U,R)은 sheaf인가?",
      "why": "연속성은 local property이다.",
      "choices": [
        "그렇다",
        "아니다",
        "compact X에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.sheaf.q04",
      "language": "ko",
      "difficulty": 2,
      "prompt": "두 continuous sections가 open cover의 각 원소에서 일치하면?",
      "why": "sheaf locality이다.",
      "choices": [
        "전체에서 일치",
        "항상 다른 함수",
        "한 점에서만 일치"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.sheaf.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "continuous function sheaf의 stalk at x는?",
      "why": "근방에서의 agreement가 germ equivalence이다.",
      "choices": [
        "x 근방 continuous functions의 germs",
        "함숫값 f(x) 하나만",
        "모든 global functions만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.sheaf.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "locally constant functions의 sheaf에서 connected X 위 global section은?",
      "why": "level sets는 clopen이다.",
      "choices": [
        "constant function",
        "임의 continuous function",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.sheaf.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "restriction maps의 compatibility U⊆V⊆W에서 관계는?",
      "why": "presheaf functoriality이다.",
      "choices": [
        "res_W,U=res_V,U∘res_W,V",
        "res_W,U=res_U,V∘res_V,W",
        "항상 zero"
      ],
      "answerIndex": 0
    }
  ],
  "next.scheme": [
    {
      "id": "next.scheme.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "commutative ring R의 Spec R의 points는?",
      "why": "affine scheme의 underlying set이다.",
      "choices": [
        "prime ideals",
        "모든 elements",
        "maximal ideals만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.scheme.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Zariski closed subset V(I)의 정의는?",
      "why": "I의 common zero locus이다.",
      "choices": [
        "I를 포함하는 prime ideals의 집합",
        "I의 모든 elements",
        "I에 포함된 prime ideals"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.scheme.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "scheme의 표준 정의는?",
      "why": "각 점이 affine open neighborhood를 가진다.",
      "choices": [
        "locally affine scheme인 locally ringed space",
        "모든 topological space",
        "항상 Spec of field"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.scheme.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "basic open D(f)의 structure sheaf sections는?",
      "why": "localization으로 f를 invert한다.",
      "choices": [
        "R_f",
        "R/(f) 항상",
        "fR"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.scheme.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Spec k (k field)의 points 수는?",
      "why": "유일한 prime ideal은 (0)이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.scheme.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Spec Z에서 generic point는?",
      "why": "V(0)=Spec Z이다.",
      "choices": [
        "(0)",
        "(2)",
        "(1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.scheme.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Spec(k×k)의 underlying topological space는?",
      "why": "두 factors의 spectra의 disjoint union이다.",
      "choices": [
        "두 점의 discrete space",
        "한 점",
        "connected infinite space"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.scheme.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R에서 f가 unit이면 D(f)는?",
      "why": "proper prime ideal은 unit을 포함하지 않는다.",
      "choices": [
        "Spec R 전체",
        "공집합",
        "maximal ideals만"
      ],
      "answerIndex": 0
    }
  ],
  "next.math-concepts": [
    {
      "id": "next.math-concepts.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "mathematical invariant의 뜻은?",
      "why": "어떤 동치에 대한 invariant인지 명시한다.",
      "choices": [
        "지정된 equivalence 또는 transformation 아래 보존되는 quantity",
        "항상 정수인 quantity",
        "모든 함수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "necessary condition P for Q의 논리식은?",
      "why": "Q가 성립하려면 P가 필요하다.",
      "choices": [
        "Q⇒P",
        "P⇒Q",
        "P와 Q는 항상 동치"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "sufficient condition P for Q의 논리식은?",
      "why": "P가 성립하면 Q가 보장된다.",
      "choices": [
        "P⇒Q",
        "Q⇒P",
        "¬P⇒Q 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "P⇒Q의 contrapositive는?",
      "why": "원 명제와 논리적으로 동치이다.",
      "choices": [
        "¬Q⇒¬P",
        "Q⇒P",
        "¬P⇒¬Q"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "정사각형이라는 조건은 직사각형이라는 조건에 대해?",
      "why": "모든 정사각형은 직사각형이지만 역은 아니다.",
      "choices": [
        "sufficient, not necessary",
        "necessary, not sufficient",
        "neither"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "짝수라는 조건은 4의 배수라는 조건에 대해?",
      "why": "2는 4의 배수가 아니다.",
      "choices": [
        "necessary, not sufficient",
        "sufficient, not necessary",
        "neither"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "P⇒Q와 Q⇒R로부터 반드시 성립하는 것은?",
      "why": "implication의 transitivity이다.",
      "choices": [
        "P⇒R",
        "R⇒P",
        "Q⇒¬R"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.math-concepts.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "universal statement ∀x P(x)를 반박하는 데 필요한 것은?",
      "why": "counterexample 하나면 충분하다.",
      "choices": [
        "P(x)가 거짓인 하나의 x",
        "모든 x에서 거짓",
        "P(x)가 참인 하나의 x"
      ],
      "answerIndex": 0
    }
  ],
  "next.qinteger": [
    {
      "id": "next.qinteger.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "q-integer [n]_q를 1+q+⋯+q^(n−1) convention으로 정의하면 q≠1에서?",
      "why": "finite geometric sum이다.",
      "choices": [
        "(1−qⁿ)/(1−q)",
        "(1+qⁿ)/(1+q)",
        "nq"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.qinteger.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "같은 convention의 q-factorial [n]_q!는?",
      "why": "q-integer들의 곱이다.",
      "choices": [
        "∏_{j=1}^n [j]_q",
        "Σ_{j=1}^n [j]_q",
        "[n!]_q 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.qinteger.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "q를 indeterminate로 볼 때 0≤k≤n인 Gaussian binomial coefficient [n choose k]_q의 product formula는?",
      "why": "정수계수 polynomial로 확장된다.",
      "choices": [
        "∏_{j=0}^{k−1}(1−q^(n−j))/(1−q^(k−j))",
        "n!/(k!(n−k)!) 항상",
        "q^(nk)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.qinteger.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "prime power q에서 Gaussian binomial [n choose k]_q는 무엇을 세는가?",
      "why": "finite-field Grassmannian의 점이다.",
      "choices": [
        "F_q^n의 k-dimensional subspaces",
        "ordered k-tuples 전체",
        "F_q^n의 vectors 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.qinteger.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "위 geometric-sum convention에서 [4]_2는?",
      "why": "1+2+4+8이다.",
      "written": {
        "type": "integer",
        "expected": "15"
      }
    },
    {
      "id": "next.qinteger.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Gaussian binomial [3 choose 1]_3의 값은?",
      "why": "(27−1)/(3−1)이다.",
      "written": {
        "type": "integer",
        "expected": "13"
      }
    },
    {
      "id": "next.qinteger.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "F₂⁴의 2-dimensional subspaces 수는?",
      "why": "(15·14)/(3·2)=35이다.",
      "written": {
        "type": "integer",
        "expected": "35"
      }
    },
    {
      "id": "next.qinteger.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "geometric-sum q-integer [n]_q의 q→1 극한은?",
      "why": "n개의 항이 모두 1로 수렴한다.",
      "choices": [
        "n",
        "n²",
        "0"
      ],
      "answerIndex": 0
    }
  ],
  "next.functional-dual": [
    {
      "id": "next.functional-dual.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "normed space X의 continuous dual X*란?",
      "why": "bounded linear functionals이다.",
      "choices": [
        "continuous scalar-valued linear functionals의 vector space",
        "모든 nonlinear maps",
        "X의 algebraic basis"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.functional-dual.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "bounded linear functional ℓ의 norm은?",
      "why": "operator norm이다.",
      "choices": [
        "sup_{‖x‖≤1}|ℓ(x)|",
        "ℓ(0)",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.functional-dual.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "weak topology σ(X,X*)의 defining convergence는?",
      "why": "continuous dual에 의한 initial topology이다.",
      "choices": [
        "모든 ℓ∈X*에 대해 ℓ(x_α)→ℓ(x)",
        "norm convergence와 동일",
        "한 functional에서만 수렴"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.functional-dual.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Hahn–Banach theorem이 normed space에서 보장하는 것은?",
      "why": "같은 norm으로 연장한다.",
      "choices": [
        "bounded linear functional의 norm-preserving extension",
        "모든 nonlinear map의 unique extension",
        "모든 subspace가 complemented"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.functional-dual.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean R²에서 ℓ(x,y)=3x+4y의 norm은?",
      "why": "Cauchy–Schwarz 및 (3,4) 방향의 등호이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "next.functional-dual.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "ℓ²의 표준 basis e_n은 weakly 0으로 수렴하지만 norm으로도 0에 수렴하는가?",
      "why": "모든 ℓ² vector의 좌표는 0으로 수렴하나 ‖e_n‖=1이다.",
      "choices": [
        "아니다",
        "그렇다",
        "norm이 0으로 감쇠"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.functional-dual.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "nonzero bounded functional ℓ의 kernel codimension은?",
      "why": "range가 scalar field 전체이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "next.morse": [
    {
      "id": "next.morse.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth function의 critical point p의 조건은?",
      "why": "일차 differential이 사라진다.",
      "choices": [
        "df_p=0",
        "f(p)=0만",
        "Hessian이 반드시 positive"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.morse.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "nondegenerate critical point의 조건은?",
      "why": "Hessian bilinear form이 nondegenerate이다.",
      "choices": [
        "critical point에서 Hessian이 nonsingular",
        "Hessian이 0",
        "gradient가 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.morse.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Morse function의 정의는?",
      "why": "critical points의 비퇴화성이다.",
      "choices": [
        "모든 critical points가 nondegenerate",
        "모든 points가 critical",
        "critical values가 반드시 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.morse.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Morse lemma의 local normal form은?",
      "why": "λ는 negative directions 수이다.",
      "choices": [
        "f(p)−Σ_{i≤λ}x_i²+Σ_{i>λ}x_i²",
        "항상 f(p)+x₁",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.morse.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(x,y)=−x²+3y²의 원점 Morse index는?",
      "why": "negative eigenvalue 하나이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.morse.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(x,y)=x⁴+y²의 원점은 nondegenerate critical point인가?",
      "why": "Hessian의 x 방향 eigenvalue는 0이다.",
      "choices": [
        "아니다",
        "그렇다",
        "critical point가 아님"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.morse.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "closed connected n-manifold의 Morse function에서 global minimum의 index는?",
      "why": "Hessian이 nonnegative이며 nonsingular이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "next.morse.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(x,y,z)=−x²−y²+z²의 원점 index는?",
      "why": "두 negative directions이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    }
  ],
  "next.gauss-bonnet": [
    {
      "id": "next.gauss-bonnet.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "R³의 regular surface의 Gaussian curvature K의 extrinsic 표현은?",
      "why": "K=det shape operator이다.",
      "choices": [
        "principal curvatures의 곱",
        "principal curvatures의 합",
        "항상 mean curvature"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gauss-bonnet.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "surface의 geodesic curvature는 무엇을 측정하는가?",
      "why": "unit speed curve에서 surface에 접하는 covariant acceleration의 signed component를 측정한다.",
      "choices": [
        "surface 안에서 curve가 geodesic에서 벗어나는 정도",
        "ambient dimension",
        "surface의 Euler characteristic 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gauss-bonnet.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed surface의 total Gaussian curvature란?",
      "why": "area measure로 적분한다.",
      "choices": [
        "∫_M K dA",
        "∫_M dA만",
        "K의 maximum"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gauss-bonnet.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed oriented Riemannian surface의 Gauss–Bonnet theorem은?",
      "why": "metric과 topology를 연결한다.",
      "choices": [
        "∫K dA=2πχ(M)",
        "∫K dA=area(M) 항상",
        "∫K dA=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gauss-bonnet.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "genus 2 closed oriented surface의 total Gaussian curvature는?",
      "why": "χ=−2이다.",
      "choices": [
        "−4π",
        "4π",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gauss-bonnet.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "flat torus의 total Gaussian curvature는?",
      "why": "K=0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "next.gauss-bonnet.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "closed connected oriented surface의 Gaussian curvature가 everywhere positive이면 genus는?",
      "why": "∫K>0이므로 χ=2−2g>0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "next.gauss-bonnet.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "radius r round sphere의 area 4πr²와 K=1/r²에서 total curvature는?",
      "why": "K를 면적에 곱한다.",
      "choices": [
        "4π",
        "4πr²",
        "π/r²"
      ],
      "answerIndex": 0
    }
  ],
  "next.gaussian": [
    {
      "id": "next.gaussian.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "jointly Gaussian vector X의 표준 정의는?",
      "why": "joint law를 linear projections로 정한다.",
      "choices": [
        "모든 real linear combination of coordinates가 Gaussian (degenerate 허용)",
        "각 marginal만 Gaussian이면 충분",
        "모든 coordinates가 독립"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gaussian.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "covariance matrix Σ의 entries는?",
      "why": "centering한 product expectation이다.",
      "choices": [
        "Cov(X_i,X_j)",
        "E[X_iX_j] 항상",
        "Var(X_i)+Var(X_j)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gaussian.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "centered Gaussian vector라는 뜻은?",
      "why": "mean을 중심화한다.",
      "choices": [
        "mean vector가 0",
        "covariance가 0",
        "각 realization이 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gaussian.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "jointly Gaussian variables의 covariance가 0이면?",
      "why": "Gaussian joint law의 성질이다.",
      "choices": [
        "독립",
        "항상 동일",
        "항상 dependent"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.gaussian.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "독립 X∼N(0,2), Y∼N(0,3)의 X+Y variance는?",
      "why": "독립 variance를 더한다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "next.gaussian.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "X∼N(1,4)에서 3X−2의 mean은?",
      "why": "3·1−2=1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.gaussian.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "centered Gaussian (X,Y)에서 Var X=Var Y=1, Cov=1/2이면 Var(X−Y)는?",
      "why": "1+1−2·1/2=1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.gaussian.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "covariance matrix [[2,0],[0,5]]의 trace는?",
      "why": "coordinate variances의 합이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    }
  ],
  "next.bott": [
    {
      "id": "next.bott.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex topological K⁰(X) for compact Hausdorff X의 정의는?",
      "why": "vector bundle classes의 formal differences이다.",
      "choices": [
        "complex vector bundles의 direct-sum monoid의 Grothendieck group",
        "π₁(X)의 group completion",
        "continuous scalar functions 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.bott.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "reduced suspension ΣX of based X의 정의는?",
      "why": "basepoint를 유지하는 quotient이다.",
      "choices": [
        "X×I에서 X×∂I와 basepoint×I를 한 점으로 축약",
        "X×S¹ 그대로",
        "X의 disjoint union 두 개"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.bott.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "reduced K^{-1}(X)의 suspension 정의는?",
      "why": "negative degree를 suspension으로 정의한다.",
      "choices": [
        "reduced K⁰(ΣX)",
        "K⁰(X) 자체 항상",
        "H₁(X;Z)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.bott.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex Bott periodicity의 period는?",
      "why": "complex K-theory는 2-periodic이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.bott.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "reduced complex K⁰(S²)는?",
      "why": "Bott class가 생성한다.",
      "choices": [
        "Z",
        "0",
        "Z/2"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.bott.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "reduced complex K⁰(S¹)는?",
      "why": "complex vector bundles over circle은 trivial이다.",
      "choices": [
        "0",
        "Z",
        "Z²"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.bott.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Bott periodicity로 reduced complex K⁰(S⁴)는?",
      "why": "S²의 double suspension에 periodicity를 적용한다.",
      "choices": [
        "Z",
        "0",
        "Z/4"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.bott.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "reduced complex K⁰(S³)는?",
      "why": "odd-dimensional sphere의 reduced complex K⁰는 0이다.",
      "choices": [
        "0",
        "Z",
        "Z/3"
      ],
      "answerIndex": 0
    }
  ],
  "next.monad": [
    {
      "id": "next.monad.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "category C 위 monad의 기본 데이터는?",
      "why": "unit과 associativity axioms가 필요하다.",
      "choices": [
        "endofunctor T, unit η:Id→T, multiplication μ:T²→T",
        "functor C→Set 하나만",
        "object와 morphism 하나"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "T-algebra의 structure map 방향은?",
      "why": "monad의 action map이다.",
      "choices": [
        "TX→X",
        "X→TX만",
        "T²X→X만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "monad unit law의 한 형태는?",
      "why": "unit insertion을 multiplication으로 제거한다.",
      "choices": [
        "μ∘Tη=id_T",
        "μ∘Tη=0",
        "μ=η 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "adjunction F⊣G가 source category에 유도하는 monad는?",
      "why": "unit은 Id→GF이고 multiplication은 counit에서 온다.",
      "choices": [
        "GF",
        "FG 항상",
        "F⊕G"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "identity monad의 algebra structure map은?",
      "why": "unit law가 identity를 강제한다.",
      "choices": [
        "id_X",
        "zero map",
        "임의 endomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "free monoid monad on Set에서 TX의 원소는?",
      "why": "empty word도 포함한다.",
      "choices": [
        "X 원소의 finite words",
        "X의 unordered subsets만",
        "X의 모든 permutations"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "free monoid monad의 multiplication은?",
      "why": "nested finite lists를 flatten한다.",
      "choices": [
        "word of words를 concatenation",
        "각 word 길이를 0으로 바꿈",
        "항상 reverse"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.monad.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "monad associativity law의 두 composite T³→T는?",
      "why": "parenthesization에 무관하다.",
      "choices": [
        "μ∘Tμ와 μ∘μT가 같음",
        "항상 서로 다름",
        "둘 다 unit"
      ],
      "answerIndex": 0
    }
  ],
  "next.germs": [
    {
      "id": "next.germs.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "germ of holomorphic function at p란?",
      "why": "국소 agreement가 equivalence이다.",
      "choices": [
        "p의 어떤 neighborhood에서 일치하는 함수들을 동일시한 class",
        "f(p) 값만",
        "global functions 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.germs.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "local ring O_{Cⁿ,p}의 maximal ideal은?",
      "why": "nonunits가 vanishing germs이다.",
      "choices": [
        "p에서 사라지는 holomorphic germs",
        "p에서 값이 1인 germs",
        "모든 germs"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.germs.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unit germ f at p의 조건은?",
      "why": "작은 근방에서 1/f가 holomorphic이다.",
      "choices": [
        "f(p)≠0",
        "f(p)=0",
        "f가 constant여야만 함"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.germs.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "O_{C,p}에서 nonzero germ f의 vanishing order는?",
      "why": "f=(z−p)^m u로 unit u를 분리한다.",
      "choices": [
        "Taylor series의 첫 nonzero exponent",
        "f(p)의 절댓값",
        "Taylor coefficients의 합"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.germs.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "p=0에서 f(z)=z³e^z의 vanishing order는?",
      "why": "e^z가 unit germ이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "next.germs.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=1+z의 germ at 0은 unit인가?",
      "why": "f(0)=1이다.",
      "choices": [
        "그렇다",
        "아니다",
        "z가 positive real일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.germs.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "nonzero germs f,g의 vanishing orders at 0가 각각 2,5이면 fg의 order는?",
      "why": "lowest nonzero exponents가 더해진다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "next.germs.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "O_{C,0}/(z)의 complex dimension은?",
      "why": "evaluation at 0의 residue field C이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "next.cw": [
    {
      "id": "next.cw.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "CW complex의 cell attachment에서 n-cell (n≥1)을 붙이는 map의 domain은?",
      "why": "n-disk의 boundary를 이전 skeleton에 붙인다.",
      "choices": [
        "S^(n−1)",
        "D^(n+1)",
        "S^n 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cw.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "n-skeleton X^n의 정의는?",
      "why": "낮은 차수 cells를 포함한다.",
      "choices": [
        "dimension ≤n인 cells의 union",
        "dimension n인 open cells만",
        "dimension ≥n인 cells의 union"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cw.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "subcomplex란?",
      "why": "attaching structure 아래 닫혀 있다.",
      "choices": [
        "cells의 union이며 포함된 cell의 closure도 포함하는 CW subspace",
        "arbitrary subset",
        "모든 open subset"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cw.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite CW complex에서 n-cell 하나를 붙일 때 Euler characteristic 변화는?",
      "why": "cell count의 alternating sign이다.",
      "choices": [
        "(−1)^n",
        "항상 +1",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cw.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "0-cell 하나와 1-cell 두 개를 각 endpoint에서 그 0-cell에 붙인 공간의 χ는?",
      "why": "1−2=−1이다.",
      "written": {
        "type": "integer",
        "expected": "-1"
      }
    },
    {
      "id": "next.cw.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "0-cell 하나와 2-cell 하나를 constant attaching map으로 붙인 공간은?",
      "why": "disk boundary를 한 점으로 축약한다.",
      "choices": [
        "S²",
        "T²",
        "S¹"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cw.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "connected CW complex에 dimension ≥3인 cell을 붙이면 π₁은?",
      "why": "van Kampen theorem이다.",
      "choices": [
        "변하지 않는다",
        "항상 자명해진다",
        "항상 Z가 추가된다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.cw.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S^n, n≥1의 standard two-cell CW structure에서 χ는?",
      "why": "0-cell 하나와 n-cell 하나이다.",
      "choices": [
        "1+(−1)^n",
        "n+1",
        "2n"
      ],
      "answerIndex": 0
    }
  ],
  "next.conditional": [
    {
      "id": "next.conditional.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "integrable X의 conditional expectation E[X|G]의 defining property는?",
      "why": "G에 관한 적분을 보존한다.",
      "choices": [
        "G-measurable이고 모든 A∈G에서 ∫_A Y=∫_A X인 integrable Y",
        "항상 X와 점별 동일",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.conditional.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "conditional probability P(A|G)의 정의는?",
      "why": "indicator의 conditional expectation이다.",
      "choices": [
        "E[1_A|G]",
        "P(A) 항상",
        "1_A·P(A)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.conditional.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "independent σ-algebras G,H의 조건은?",
      "why": "events의 probability가 factorizes한다.",
      "choices": [
        "모든 A∈G,B∈H에서 P(A∩B)=P(A)P(B)",
        "G=H 항상",
        "G∩H가 공집합이어야 함"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.conditional.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "G⊆H일 때 tower property는?",
      "why": "G에 대한 적분 조건이 일치한다.",
      "choices": [
        "E[E[X|H]|G]=E[X|G]",
        "항상 E[X|H]",
        "E[X] 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.conditional.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "X가 G-measurable이고 integrable이면 E[X|G]는?",
      "why": "X가 defining property를 만족한다.",
      "choices": [
        "X a.s.",
        "0",
        "E[X] 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.conditional.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "X와 G가 독립이고 E[X]=4이면 E[X|G]는?",
      "why": "independence로 constant conditional mean이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.conditional.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "fair die outcome X∈{1,…,6}, G가 parity만 알려주면 even event에서 E[X|G]는?",
      "why": "(2+4+6)/3이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.conditional.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "conditional expectation의 L¹ norm inequality는?",
      "why": "conditional Jensen inequality이다.",
      "choices": [
        "E|E[X|G]|≤E|X|",
        "항상 반대",
        "항상 equality"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "bh/1": [
    "next.depth"
  ],
  "bh/2": [
    "next.depth"
  ],
  "hw/5": [
    "next.fermat"
  ],
  "hw/6": [
    "next.fermat"
  ],
  "hw/7": [
    "next.fermat"
  ],
  "kunen/1": [
    "next.foundation-set"
  ],
  "kunen/3": [
    "next.foundation-set"
  ],
  "remmert/1": [
    "next.holomorphic"
  ],
  "remmert/2": [
    "next.holomorphic"
  ],
  "needham/4": [
    "next.holomorphic"
  ],
  "steen/2": [
    "next.separation"
  ],
  "crossley/3": [
    "next.separation"
  ],
  "washington/2": [
    "next.cyclotomic"
  ],
  "brown-coh/2": [
    "next.group-coh"
  ],
  "brown-coh/3": [
    "next.group-coh"
  ],
  "brown-coh/4": [
    "next.group-coh"
  ],
  "milne-cft/2": [
    "next.group-coh"
  ],
  "childress/3": [
    "next.class-field"
  ],
  "childress/5": [
    "next.class-field"
  ],
  "milne-cft/5": [
    "next.class-field"
  ],
  "chriss-ginzburg/6": [
    "next.flag"
  ],
  "goodman-wallach/11": [
    "next.flag"
  ],
  "horn-johnson/1": [
    "next.matrix"
  ],
  "horn-johnson/2": [
    "next.matrix"
  ],
  "horn-johnson/4": [
    "next.matrix"
  ],
  "miyake/1": [
    "next.fuchsian"
  ],
  "needham/3": [
    "next.mobius"
  ],
  "simon-bca/7": [
    "next.mobius"
  ],
  "rudin-fa/1": [
    "next.locally-convex"
  ],
  "rudin-fa/3": [
    "next.locally-convex"
  ],
  "schaefer/1": [
    "next.locally-convex"
  ],
  "schaefer/2": [
    "next.locally-convex"
  ],
  "simon-bca/2": [
    "next.cauchy"
  ],
  "simon-bca/3": [
    "next.cauchy"
  ],
  "remmert/7": [
    "next.cauchy"
  ],
  "vakil/2": [
    "next.sheaf"
  ],
  "vakil/3": [
    "next.scheme"
  ],
  "vakil/4": [
    "next.scheme"
  ],
  "shaf/2": [
    "next.scheme"
  ],
  "gowers-pcm/3": [
    "next.math-concepts"
  ],
  "gowers-pcm/4": [
    "next.math-concepts"
  ],
  "jantzen-qg/0": [
    "next.qinteger"
  ],
  "klimyk-schmudgen/2": [
    "next.qinteger"
  ],
  "rudin-fa/4": [
    "next.functional-dual"
  ],
  "schaefer/4": [
    "next.functional-dual"
  ],
  "cheeger-ebin/4": [
    "next.morse"
  ],
  "audin-damian/1": [
    "next.morse"
  ],
  "carmo/6": [
    "next.gauss-bonnet"
  ],
  "chavel/5": [
    "next.gauss-bonnet"
  ],
  "legall/1": [
    "next.gaussian"
  ],
  "feller2/3": [
    "next.gaussian"
  ],
  "karoubi/3": [
    "next.bott"
  ],
  "fomenko-fuchs/6": [
    "next.bott"
  ],
  "switzer/11": [
    "next.bott"
  ],
  "bor2/4": [
    "next.monad"
  ],
  "gunning/2": [
    "next.germs"
  ],
  "switzer/5": [
    "next.cw"
  ],
  "switzer/6": [
    "next.cw"
  ],
  "kallenberg/8": [
    "next.conditional"
  ],
  "durrett/1": [
    "next.conditional"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
