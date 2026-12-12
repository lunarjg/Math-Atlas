// Standard mathematical definitions, theorem recall, calculations and applications. Candidate status is provisional.
'use strict';
(()=>{
const banks={
  "next.kone": [
    {
      "id": "next.kone.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unital ring R의 stable general linear group GL(R)은?",
      "why": "identity block을 추가하며 안정화한다.",
      "choices": [
        "GL_n(R)을 A↦diag(A,1)로 연결한 direct limit",
        "모든 n의 GL_n(R)의 intersection",
        "R의 additive group"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kone.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "elementary matrix e_ij(a), i≠j의 형태는?",
      "why": "한 off-diagonal entry를 추가한 행렬이다.",
      "choices": [
        "I+aE_ij",
        "aI",
        "I−aI"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kone.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "ring의 classical algebraic K₁(R)의 표준 표현은?",
      "why": "stable elementary subgroup으로 나눈다.",
      "choices": [
        "GL(R)/E(R)",
        "R의 additive quotient",
        "모든 matrices의 ring"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kone.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "commutative ring의 determinant map on K₁의 codomain은?",
      "why": "elementary matrices의 determinant가 1이다.",
      "choices": [
        "R×",
        "R의 additive group",
        "Spec R"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kone.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "임의의 체 k에 대해 행렬식은 K₁(k)에서 어떤 군으로 가는 동형사상을 유도하는가?",
      "why": "체 위에서 행렬식 사상은 전사이고 그 핵은 기본행렬들로 생성된다.",
      "choices": [
        "k×",
        "항상 ℤ",
        "항상 자명군"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kone.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "field F₇의 K₁(F₇) 위수는?",
      "why": "F₇×의 원소 수이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.kone.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "행렬 I+3E₁₂의 determinant는?",
      "why": "upper triangular이며 diagonal이 모두 1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.kone.q08",
      "language": "ko",
      "difficulty": 3,
      "prompt": "commutative ring R의 unit u에 대해 diag(u,u⁻¹)의 K₁(R) class는?",
      "why": "diag(u,u⁻¹)는 elementary matrices의 곱으로 표현된다.",
      "choices": [
        "identity class",
        "u의 class 항상",
        "u²의 class"
      ],
      "answerIndex": 0
    }
  ],
  "next.serre-ss": [
    {
      "id": "next.serre-ss.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "표준 Serre cohomology spectral sequence에서 path-connected base, trivial monodromy 및 field coefficients k의 E₂^{p,q}는?",
      "why": "fibration의 base cohomology와 fiber cohomology를 결합한다.",
      "choices": [
        "H^p(B;H^q(F;k))",
        "H^q(E;H^p(B;k))",
        "H^p(F)만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fibration의 monodromy action은 무엇이 fiber cohomology에 작용하는가?",
      "why": "base loop를 따라 fiber를 transport한다.",
      "choices": [
        "base의 fundamental group",
        "fiber의 fundamental group만",
        "total space의 degree zero homology"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "스펙트럼 열이 \\(E_r\\) 페이지에서 붕괴한다는 것은 무슨 뜻인가?",
      "why": "\\(d_r\\)부터 모든 미분이 0이므로 이후 페이지가 더 이상 변하지 않아 \\(E_r\\cong E_{r+1}\\cong\\cdots\\cong E_\\infty\\)이다.",
      "choices": [
        "\\(s\\ge r\\)인 모든 \\(s\\)에 대해 \\(d_s=0\\)이다",
        "\\(E_r\\)의 모든 항이 0이다",
        "여과가 항상 자명하다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "first quadrant cohomological spectral sequence의 총 차수는?",
      "why": "두 grading의 합이다.",
      "choices": [
        "p+q",
        "p−q",
        "pq"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "contractible base 위 fibration의 Serre spectral sequence에서 E₂는 어느 column에 집중하는가?",
      "why": "positive-degree base cohomology가 사라진다.",
      "choices": [
        "p=0",
        "p=1",
        "모든 p"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "cohomological d₂의 source bidegree가 (1,3)이면 target은?",
      "why": "(2,−1)을 더한다.",
      "choices": [
        "(3,2)",
        "(−1,4)",
        "(2,4)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "제1사분면 코호몰로지 스펙트럴 열에서 E₂의 (0,0) 항으로 들어오는 d₂의 정의역이 영군이 아닐 수 있는가?",
      "why": "d₂의 이중 차수는 (2,−1)이므로 가능한 출발 위치는 (−2,1)뿐이다. 이 위치는 제1사분면 밖이므로 해당 항은 영군이다.",
      "choices": [
        "아니다",
        "항상 그렇다.",
        "q=0인 행에 영군이 아닌 항이 있으면 그렇다."
      ],
      "answerIndex": 0
    },
    {
      "id": "next.serre-ss.q08",
      "language": "ko",
      "difficulty": 3,
      "prompt": "S²×S¹→S²의 product fibration에서 field coefficients의 H²(total)의 dimension은?",
      "why": "Künneth theorem으로 H²(S²)⊗H⁰(S¹)만 기여한다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "next.coverings": [
    {
      "id": "next.coverings.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "covering map p:E→B의 evenly covered neighborhood U의 정의는?",
      "why": "각 sheet에서 restriction이 homeomorphism이다.",
      "choices": [
        "p⁻¹(U)가 U와 각각 homeomorphic인 open sheets의 disjoint union",
        "p⁻¹(U)가 항상 한 점",
        "p⁻¹(U)=E 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.coverings.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "universal covering space의 표준 조건은?",
      "why": "simply connected covering이다.",
      "choices": [
        "covering space가 path-connected이고 simply connected",
        "fiber가 반드시 한 점",
        "base가 compact"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.coverings.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "deck transformation of covering p의 정의는?",
      "why": "covering projection과 commute한다.",
      "choices": [
        "p∘h=p를 만족하는 E의 homeomorphism",
        "base의 임의 homeomorphism",
        "fiber의 단순 원소"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.coverings.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "covering의 degree (연결 base, finite-sheeted case)는?",
      "why": "fiber cardinality가 base에 따라 일정하다.",
      "choices": [
        "한 fiber의 cardinality",
        "total space의 dimension",
        "π₁(B)의 위수 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.coverings.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "covering map은 π_n, n≥2에 대해 무엇을 유도하는가?",
      "why": "sphere와 homotopy의 lifting property이다.",
      "choices": [
        "isomorphism",
        "항상 zero map",
        "항상 surjective but noninjective"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.coverings.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S¹→S¹, z↦z⁵의 covering degree는?",
      "why": "각 점에 다섯 개 preimages가 있다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "next.coverings.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R→S¹, t↦e^(2πit)의 deck transformations는?",
      "why": "정수 translation만 projection을 보존한다.",
      "choices": [
        "t↦t+n, n∈Z",
        "t↦−t 항상",
        "모든 real translations"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.coverings.q08",
      "language": "ko",
      "difficulty": 3,
      "prompt": "path-connected covering E→B의 deck transformation이 한 점을 고정하면?",
      "why": "unique path lifting을 이용한다.",
      "choices": [
        "identity",
        "항상 order 2",
        "임의 transformation 가능"
      ],
      "answerIndex": 0
    }
  ],
  "next.limit-laws": [
    {
      "id": "next.limit-laws.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "random variables X_n의 probability convergence to X의 정의는?",
      "why": "오차가 threshold를 넘을 확률이 사라진다.",
      "choices": [
        "모든 ε>0에서 P(|X_n−X|>ε)→0",
        "모든 outcome에서 pointwise convergence",
        "E[X_n]=E[X] 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.limit-laws.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "almost sure convergence의 표준 조건은?",
      "why": "measure-zero exceptional set을 허용한다.",
      "choices": [
        "P({ω:X_n(ω)→X(ω)})=1",
        "모든 n에서 P(X_n=X)=1",
        "expectation만 수렴"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.limit-laws.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "distributional convergence의 CDF 조건은?",
      "why": "law의 weak convergence이다.",
      "choices": [
        "limit CDF의 모든 continuity point에서 F_n(x)→F(x)",
        "모든 x에서 반드시 F_n=F",
        "random variables가 같은 probability space에 반드시 존재"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.limit-laws.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "L² convergence의 조건은?",
      "why": "mean-square error가 소멸한다.",
      "choices": [
        "E|X_n−X|²→0",
        "E[X_n−X]=0만",
        "variance가 항상 일정"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.limit-laws.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "i.i.d. integrable X_i의 strong law에서 sample mean의 a.s. limit는?",
      "why": "finite first absolute moment의 SLLN이다.",
      "choices": [
        "E[X₁]",
        "Var(X₁)",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.limit-laws.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "independent X_i의 variance가 모두 9이면 n=9 sample mean의 variance는?",
      "why": "ΣVar/n²=9/9이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.limit-laws.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "X_n→X in L²이면 probability convergence가 성립하는가?",
      "why": "Markov inequality를 squared difference에 적용한다.",
      "choices": [
        "그렇다",
        "아니다",
        "X가 constant일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.limit-laws.q08",
      "language": "ko",
      "difficulty": 3,
      "prompt": "X_n이 확률 1/n으로 n, 나머지 확률로 0인 경우 X_n→0 in probability인가?",
      "why": "큰 값의 확률은 1/n이지만 expectation은 유지된다.",
      "choices": [
        "그렇다. 하지만 E[X_n]=1이다",
        "아니다. expectation이 1이므로",
        "L¹ convergence도 성립"
      ],
      "answerIndex": 0
    }
  ],
  "next.regular-cat": [
    {
      "id": "next.regular-cat.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "category에서 kernel pair of f:X→Y의 정의는?",
      "why": "f에 대한 pullback이다.",
      "choices": [
        "X×_Y X와 두 projection",
        "kernel object 하나만",
        "X⊔Y"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.regular-cat.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "regular epimorphism의 표준 정의는?",
      "why": "coequalizer라는 universal property이다.",
      "choices": [
        "어떤 parallel pair의 coequalizer인 morphism",
        "모든 epimorphism의 다른 이름",
        "모든 split monomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.regular-cat.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "regular category를 정의하는 표준 구조적 조건은?",
      "why": "finite limits, regular epi–mono factorization 및 regular epimorphism의 pullback stability가 핵심이다.",
      "choices": [
        "finite limits와 pullback-stable regular epi–mono factorization",
        "모든 object가 zero",
        "모든 arrow가 invertible"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.regular-cat.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "effective equivalence relation의 categorical 의미는?",
      "why": "quotient morphism에서 induced relation을 회복한다.",
      "choices": [
        "어떤 morphism의 kernel pair로 실현되는 equivalence relation",
        "모든 relation이 equality",
        "항상 empty relation"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.regular-cat.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Set에서 regular epimorphism은?",
      "why": "fiber equivalence relation의 coequalizer이다.",
      "choices": [
        "surjection",
        "injection",
        "bijection만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.regular-cat.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Set에서 f:{1,2,3}→{a,b}, f(1)=f(2)=a,f(3)=b일 때 kernel pair의 cardinality는?",
      "why": "2²+1²=5이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "next.regular-cat.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Set의 surjection을 임의의 function을 따라 pullback하면?",
      "why": "각 target element에 대응하는 preimage를 선택한다.",
      "choices": [
        "surjection",
        "항상 injection만",
        "항상 empty map"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.regular-cat.q08",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Set에서 kernel pair가 diagonal relation과 같은 f는?",
      "why": "f(x)=f(y)이면 x=y이다.",
      "choices": [
        "injective",
        "surjective만",
        "constant 항상"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "kbook/3": [
    "next.kone"
  ],
  "rosenberg/2": [
    "next.kone"
  ],
  "milnor-k/3": [
    "next.kone"
  ],
  "mccleary/5": [
    "next.serre-ss"
  ],
  "forster/3": [
    "next.coverings"
  ],
  "forster/4": [
    "next.coverings"
  ],
  "forster/5": [
    "next.coverings"
  ],
  "durrett/2": [
    "next.limit-laws"
  ],
  "durrett/3": [
    "next.limit-laws"
  ],
  "feller2/7": [
    "next.limit-laws"
  ],
  "feller2/8": [
    "next.limit-laws"
  ],
  "bor2/2": [
    "next.regular-cat"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
