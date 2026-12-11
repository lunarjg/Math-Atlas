// Authored English translations of core advanced mathematics.
'use strict';
MA.quizEnglish.register({
  "module.basic.quotient": {
    "source": [
      "단위원 환 R 위 왼쪽 R-가군 M의 부분가군 N에 대해 M/N의 스칼라곱은?",
      "N의 스칼라곱 닫힘으로 대표원 선택에 무관하다.",
      "r(m+N)=rm+N",
      "r(m+N)=m+N",
      "r(m+N)=r+N"
    ],
    "en": [
      "Let \\(M\\) be a left module over a unital ring \\(R\\), and let \\(N\\) be a submodule. How is scalar multiplication defined on \\(M/N\\)?",
      "Closure of \\(N\\) under scalar multiplication makes the definition independent of the representative.",
      "\\(r(m+N)=rm+N\\)",
      "\\(r(m+N)=m+N\\)",
      "\\(r(m+N)=r+N\\)"
    ]
  },
  "module.basic.kernel": {
    "source": [
      "R-가군 준동형 f:M→N의 핵과 상은?",
      "가법성과 R-선형성에서 부분가군 조건을 얻는다.",
      "각각 M,N의 부분가군이다",
      "모두 반드시 자유가군이다",
      "핵은 N의 부분가군이다"
    ],
    "en": [
      "What are the kernel and image of an \\(R\\)-module homomorphism \\(f:M\\to N\\)?",
      "Additivity and \\(R\\)-linearity give the submodule conditions.",
      "Submodules of \\(M\\) and \\(N\\), respectively",
      "Both must be free modules.",
      "The kernel is a submodule of \\(N\\)."
    ]
  },
  "module.basic.iso": {
    "source": [
      "R-가군 준동형 f:M→N에 대해 항상 성립하는 동형은?",
      "제1동형정리이다.",
      "M/ker f ≅ im f",
      "M/ker f ≅ N",
      "M ≅ ker f"
    ],
    "en": [
      "Which isomorphism always holds for an \\(R\\)-module homomorphism \\(f:M\\to N\\)?",
      "This is the first isomorphism theorem.",
      "\\(M/\\ker f\\cong\\operatorname{im}f\\)",
      "\\(M/\\ker f\\cong N\\)",
      "\\(M\\cong\\ker f\\)"
    ]
  },
  "module.basic.free": {
    "source": [
      "ℤ-가군 ℤ/4ℤ가 자유가군이 아닌 이유는?",
      "자유 ℤ-가군에는 비영 torsion 원소가 없다.",
      "비영 torsion 원소가 있다",
      "유한 생성되지 않는다",
      "ℤ 위의 가군이 아니다"
    ],
    "en": [
      "Why is the \\(\\mathbb Z\\)-module \\(\\mathbb Z/4\\mathbb Z\\) not free?",
      "A free \\(\\mathbb Z\\)-module has no nonzero torsion elements.",
      "It has a nonzero torsion element.",
      "It is not finitely generated.",
      "It is not a module over \\(\\mathbb Z\\)."
    ]
  },
  "module.basic.hom": {
    "source": [
      "ℤ-가군 준동형 ℤ/12ℤ→ℤ/18ℤ의 개수를 입력하라.",
      "1의 상은 12배가 0인 원소이며 그 수는 gcd(12,18)=6이다."
    ],
    "en": [
      "How many \\(\\mathbb Z\\)-module homomorphisms \\(\\mathbb Z/12\\mathbb Z\\to\\mathbb Z/18\\mathbb Z\\) are there?",
      "The image of \\(1\\) is killed by multiplication by \\(12\\); there are \\(\\gcd(12,18)=6\\) such elements."
    ]
  },
  "module.basic.ann": {
    "source": [
      "ℤ-가군 ℤ/15ℤ의 annihilator ideal의 양의 생성원을 입력하라.",
      "모든 원소를 소멸시키는 정수는 15의 배수이다."
    ],
    "en": [
      "Find the positive generator of the annihilator ideal of the \\(\\mathbb Z\\)-module \\(\\mathbb Z/15\\mathbb Z\\).",
      "The integers annihilating every element are precisely the multiples of \\(15\\)."
    ]
  },
  "module.basic.torsion": {
    "source": [
      "정역 R 위 자유가군의 부분가군에 대해 항상 참인 것은?",
      "torsion-free 성질은 유전되지만 일반 정역에서는 자유성이 유전되지 않는다.",
      "torsion-free이다",
      "반드시 자유가군이다",
      "반드시 유한 생성이다"
    ],
    "en": [
      "What is always true of a submodule of a free module over an integral domain \\(R\\)?",
      "Torsion-freeness is inherited by submodules, but freeness need not be inherited over an arbitrary integral domain.",
      "It is torsion-free.",
      "It must be free.",
      "It must be finitely generated."
    ]
  },
  "module.basic.sum": {
    "source": [
      "R-가군 M의 두 부분가군 A,B에 대해 M=A⊕B일 필요충분조건은?",
      "모든 원소의 유일한 합 표현과 동치이다.",
      "M=A+B이고 A∩B=0",
      "M=A∪B",
      "A∩B=M"
    ],
    "en": [
      "For two submodules \\(A,B\\) of an \\(R\\)-module \\(M\\), when does \\(M=A\\oplus B\\) hold?",
      "This is equivalent to every element having a unique expression as a sum.",
      "\\(M=A+B\\) and \\(A\\cap B=\\{0\\}\\)",
      "\\(M=A\\cup B\\)",
      "\\(A\\cap B=M\\)"
    ]
  },
  "module.basic.directrank": {
    "source": [
      "ℤ-가군 ℤ³/⟨(1,0,0)⟩의 자유 랭크는?",
      "첫 성분만 몫으로 사라진다."
    ],
    "en": [
      "What is the free rank of the \\(\\mathbb Z\\)-module \\(\\mathbb Z^3/\\langle(1,0,0)\\rangle\\)?",
      "Only the first coordinate disappears in the quotient."
    ]
  },
  "module.basic.ann-direct": {
    "source": [
      "ℤ/4ℤ⊕ℤ/6ℤ의 annihilator ideal의 양의 생성원은?",
      "두 annihilator의 교집합 (4)∩(6)=(12)이다."
    ],
    "en": [
      "Find the positive generator of the annihilator ideal of \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/6\\mathbb Z\\).",
      "The annihilator is the intersection \\((4)\\cap(6)=(12)\\)."
    ]
  },
  "module.basic.simple": {
    "source": [
      "다음 중 단순 ℤ-가군인 것은?",
      "단순 ℤ-가군은 소수 위수의 순환군이다.",
      "ℤ/7ℤ",
      "ℤ/9ℤ",
      "ℤ"
    ],
    "en": [
      "Which of the following is a simple \\(\\mathbb Z\\)-module?",
      "The simple \\(\\mathbb Z\\)-modules are cyclic groups of prime order.",
      "\\(\\mathbb Z/7\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "module.basic.span": {
    "source": [
      "R-가군에서 두 부분가군 A,B를 포함하는 최소 부분가군은?",
      "a+b 꼴의 집합이 두 부분가군을 포함하는 최소 부분가군이다.",
      "A+B",
      "A∩B",
      "A∪B 항상"
    ],
    "en": [
      "What is the smallest submodule containing two submodules \\(A,B\\) of an \\(R\\)-module?",
      "The set of sums \\(a+b\\) is the smallest submodule containing both.",
      "\\(A+B\\)",
      "\\(A\\cap B\\)",
      "Always \\(A\\cup B\\)"
    ]
  },
  "module.basic.homfree": {
    "source": [
      "Hom_ℤ(ℤ³,ℤ⁵)의 자유 랭크는?",
      "정수 5×3 행렬로 표현된다."
    ],
    "en": [
      "What is the free rank of \\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z^3,\\mathbb Z^5)\\)?",
      "These homomorphisms are represented by integer \\(5\\times3\\) matrices."
    ]
  },
  "module.basic.ann-free": {
    "source": [
      "비영 자유가군 ℤ²의 annihilator ideal의 비음 생성원은?",
      "모든 원소를 0으로 보내는 정수는 0뿐이다."
    ],
    "en": [
      "Find the nonnegative generator of the annihilator ideal of the nonzero free module \\(\\mathbb Z^2\\).",
      "Zero is the only integer annihilating every element."
    ]
  },
  "module.basic.simple-field": {
    "source": [
      "체 F 위 단순한 비영 F-module의 차원은?",
      "비영 벡터 하나의 span이 전체이다."
    ],
    "en": [
      "What is the dimension of a nonzero simple \\(F\\)-module over a field \\(F\\)?",
      "Any nonzero vector spans the entire module."
    ]
  },
  "module.basic.torsionquot": {
    "source": [
      "ℤ³을 (2,0,0),(0,4,0)이 생성하는 부분가군으로 나눈 몫의 torsion subgroup 위수는?",
      "몫은 ℤ/2⊕ℤ/4⊕ℤ이다."
    ],
    "en": [
      "What is the order of the torsion subgroup of the quotient of \\(\\mathbb Z^3\\) by the submodule generated by \\((2,0,0)\\) and \\((0,4,0)\\)?",
      "The quotient is isomorphic to \\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z\\)."
    ]
  },
  "module.basic.maximal": {
    "source": [
      "가환 단위원 환 R의 proper ideal I에 대해 R/I가 simple R-module일 조건은?",
      "몫의 부분가군은 I를 포함하는 ideal에 대응한다.",
      "I가 maximal ideal",
      "I가 영 ideal 항상",
      "I가 principal ideal 항상"
    ],
    "en": [
      "For a proper ideal \\(I\\) of a commutative unital ring \\(R\\), when is \\(R/I\\) a simple \\(R\\)-module?",
      "The submodules of the quotient correspond to ideals containing \\(I\\).",
      "\\(I\\) is maximal.",
      "\\(I\\) is always the zero ideal.",
      "\\(I\\) is always principal."
    ]
  },
  "module.pid.structure": {
    "source": [
      "PID 위 유한 생성 torsion-free 가군은?",
      "유한 생성 가군 구조정리를 적용한다.",
      "자유가군이다",
      "항상 유한 집합이다",
      "항상 순환가군이다"
    ],
    "en": [
      "What is true of a finitely generated torsion-free module over a PID?",
      "Apply the structure theorem for finitely generated modules.",
      "It is free.",
      "It is always a finite set.",
      "It is always cyclic."
    ]
  },
  "module.pid.smith": {
    "source": [
      "정수행렬 diag(4,6)의 Smith 표준형의 두 번째 양의 대각원소는?",
      "첫 불변인자는 2이고 두 불변인자의 곱은 24이다."
    ],
    "en": [
      "Find the second positive diagonal entry of the Smith normal form of the integer matrix \\(\\operatorname{diag}(4,6)\\).",
      "The first invariant factor is \\(2\\), and the product of the two invariant factors is \\(24\\)."
    ]
  },
  "module.pid.rank": {
    "source": [
      "ℤ²에서 (2,0),(0,3)이 생성하는 부분가군의 지수는?",
      "몫군은 ℤ/2ℤ⊕ℤ/3ℤ이다."
    ],
    "en": [
      "What is the index in \\(\\mathbb Z^2\\) of the submodule generated by \\((2,0)\\) and \\((0,3)\\)?",
      "The quotient group is \\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/3\\mathbb Z\\)."
    ]
  },
  "module.pid.torsion": {
    "source": [
      "ℤ⊕ℤ/8ℤ⊕ℤ/3ℤ의 torsion 부분의 원소 수는?",
      "유한부분의 위수는 8·3이다."
    ],
    "en": [
      "How many elements are in the torsion submodule of \\(\\mathbb Z\\oplus\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/3\\mathbb Z\\)?",
      "The finite part has order \\(8\\cdot3\\)."
    ]
  },
  "module.pid.exponent": {
    "source": [
      "C₂⊕C₆의 exponent(원소 위수들의 최소공배수)는?",
      "성분의 위수들의 최소공배수는 6이다."
    ],
    "en": [
      "What is the exponent (the least common multiple of the element orders) of \\(C_2\\oplus C_6\\)?",
      "The least common multiple of the orders of the two factors is \\(6\\)."
    ]
  },
  "module.pid.cokernel": {
    "source": [
      "ℤ²→ℤ², (x,y)↦(2x,0)의 여핵은?",
      "첫 성분을 2ℤ로 나누고 둘째 성분은 그대로 남는다.",
      "ℤ/2ℤ⊕ℤ",
      "ℤ/2ℤ",
      "ℤ²"
    ],
    "en": [
      "What is the cokernel of \\(\\mathbb Z^2\\to\\mathbb Z^2,\\ (x,y)\\mapsto(2x,0)\\)?",
      "Quotient the first coordinate by \\(2\\mathbb Z\\); the second coordinate remains unchanged.",
      "\\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)"
    ]
  },
  "module.pid.submodule": {
    "source": [
      "PID 위 유한 랭크 자유가군의 부분가군은?",
      "PID의 부분가군 정리이다. 2ℤ⊂ℤ는 직합인자가 아니다.",
      "자유이고 랭크가 원래 가군 이하이다",
      "항상 원래 가군과 같은 랭크이다",
      "항상 direct summand이다"
    ],
    "en": [
      "What is true of a submodule of a finite-rank free module over a PID?",
      "This is the submodule theorem over a PID. For example, \\(2\\mathbb Z\\subset\\mathbb Z\\) is not a direct summand.",
      "It is free of rank at most that of the original module.",
      "It always has the same rank as the original module.",
      "It is always a direct summand."
    ]
  },
  "module.pid.jordan": {
    "source": [
      "체 F 위 F[x]/((x−λ)³)에서 x 곱셈에 대응하는 Jordan block의 크기는?",
      "1,x−λ,(x−λ)²는 길이 3의 nilpotent 사슬이다."
    ],
    "en": [
      "Over a field \\(F\\), what is the size of the Jordan block corresponding to multiplication by \\(x\\) on \\(F[x]/((x-\\lambda)^3)\\)?",
      "The classes of \\(1,x-\\lambda,(x-\\lambda)^2\\) form a nilpotent chain of length three for multiplication by \\(x-\\lambda\\)."
    ]
  },
  "module.pid.smithvec": {
    "source": [
      "정수행렬 diag(6,10,15)의 Smith 표준형의 양의 대각원소를 순서대로 입력하라.",
      "1차 minor의 gcd는 1, 2차 minor의 gcd는 gcd(60,90,150)=30, 행렬식은 900이다."
    ],
    "en": [
      "Find the positive diagonal entries, in order, of the Smith normal form of \\(\\operatorname{diag}(6,10,15)\\) over \\(\\mathbb Z\\).",
      "The gcd of the \\(1\\times1\\) minors is \\(1\\), that of the \\(2\\times2\\) minors is \\(\\gcd(60,90,150)=30\\), and the determinant is \\(900\\)."
    ]
  },
  "module.pid.ranktorsion": {
    "source": [
      "ℤ²/⟨(4,6)⟩의 자유 랭크와 torsion 부분의 위수를 순서대로 입력하라.",
      "열벡터의 Smith 불변인자는 gcd(4,6)=2이므로 몫은 ℤ⊕ℤ/2ℤ이다."
    ],
    "en": [
      "Find the free rank and the order of the torsion subgroup, in that order, of \\(\\mathbb Z^2/\\langle(4,6)\\rangle\\).",
      "The Smith invariant factor of the column vector is \\(\\gcd(4,6)=2\\), so the quotient is \\(\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)."
    ]
  },
  "module.pid.smithminor": {
    "source": [
      "정수행렬 [[2,4],[6,10]]의 Smith 표준형 양의 대각원소를 순서대로 입력하라.",
      "모든 원소의 gcd는 2, 행렬식의 절댓값은 4이다."
    ],
    "en": [
      "Find the positive diagonal entries, in order, of the Smith normal form of the integer matrix \\(\\begin{pmatrix}2&4\\\\6&10\\end{pmatrix}\\).",
      "The gcd of all entries is \\(2\\), and the absolute value of the determinant is \\(4\\)."
    ]
  },
  "module.pid.freequot": {
    "source": [
      "유한 생성 PID-가군 M에서 torsion 부분 T를 나눈 M/T는?",
      "구조정리에 따라 torsion이 없는 유한 생성 부분만 남는다.",
      "자유가군이다",
      "항상 영가군이다",
      "항상 유한 집합이다"
    ],
    "en": [
      "For a finitely generated module \\(M\\) over a PID with torsion submodule \\(T\\), what is true of \\(M/T\\)?",
      "By the structure theorem, only the finitely generated torsion-free part remains.",
      "It is free.",
      "It is always the zero module.",
      "It is always a finite set."
    ]
  },
  "module.pid.smith2": {
    "source": [
      "정수행렬 diag(12,18)의 Smith normal form 양의 대각원소를 순서대로 입력하라.",
      "gcd는 6, determinant는 216이다."
    ],
    "en": [
      "Find the positive diagonal entries, in order, of the Smith normal form of \\(\\operatorname{diag}(12,18)\\) over \\(\\mathbb Z\\).",
      "The gcd is \\(6\\), and the determinant is \\(216\\)."
    ]
  },
  "module.pid.snf-rank": {
    "source": [
      "정수행렬 [[2,4,6],[1,2,3]]의 Smith normal form의 유일한 비영 양의 대각원소는?",
      "rank 1이고 entry gcd가 1이다."
    ],
    "en": [
      "What is the only nonzero positive diagonal entry of the Smith normal form of \\(\\begin{pmatrix}2&4&6\\\\1&2&3\\end{pmatrix}\\) over \\(\\mathbb Z\\)?",
      "The matrix has rank one, and the gcd of its entries is one."
    ]
  },
  "module.pid.index-skew": {
    "source": [
      "ℤ²에서 (3,1),(1,2)가 생성하는 부분가군의 지수는?",
      "determinant의 절댓값이 5이다."
    ],
    "en": [
      "What is the index in \\(\\mathbb Z^2\\) of the submodule generated by \\((3,1)\\) and \\((1,2)\\)?",
      "The absolute value of the determinant is \\(5\\)."
    ]
  },
  "module.pid.cyclic": {
    "source": [
      "ℤ/6⊕ℤ/35의 원소 중 최대 위수는?",
      "6과 35가 서로소이므로 CRT를 적용한다."
    ],
    "en": [
      "What is the maximum order of an element of \\(\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/35\\mathbb Z\\)?",
      "Since \\(6\\) and \\(35\\) are relatively prime, apply the Chinese remainder theorem."
    ]
  },
  "module.pid.jordan-min": {
    "source": [
      "F[x]-module F[x]/(x²)⊕F[x]/(x⁴)에서 x 곱셈의 nilpotency index는?",
      "annihilator polynomial은 x⁴이다."
    ],
    "en": [
      "What is the nilpotency index of multiplication by \\(x\\) on the \\(F[x]\\)-module \\(F[x]/(x^2)\\oplus F[x]/(x^4)\\)?",
      "The annihilating polynomial of least degree is \\(x^4\\)."
    ]
  },
  "ha.exact.definition": {
    "source": [
      "사상열 A→B→C가 B에서 exact라는 뜻은?",
      "정확성은 im f=ker g이다.",
      "앞 사상의 상과 뒤 사상의 핵이 같다",
      "두 사상이 모두 단사이다",
      "두 사상이 모두 전사이다"
    ],
    "en": [
      "What does it mean for a sequence \\(A\\to B\\to C\\) to be exact at \\(B\\)?",
      "Exactness means \\(\\operatorname{im}f=\\ker g\\).",
      "The image of the preceding map equals the kernel of the following map.",
      "Both maps are injective.",
      "Both maps are surjective."
    ]
  },
  "ha.exact.short": {
    "source": [
      "0→A→B→C→0이 short exact sequence이면 반드시?",
      "양 끝의 0에서 정확성을 적용한다.",
      "A→B는 단사이고 B→C는 전사이다",
      "두 사상은 동형이다",
      "B는 반드시 A⊕C이다"
    ],
    "en": [
      "What must hold in a short exact sequence \\(0\\to A\\to B\\to C\\to0\\)?",
      "Apply exactness at both ends.",
      "The map \\(A\\to B\\) is injective and \\(B\\to C\\) is surjective.",
      "Both maps are isomorphisms.",
      "Necessarily \\(B\\cong A\\oplus C\\)."
    ]
  },
  "ha.exact.vector": {
    "source": [
      "유한 차원 벡터공간의 short exact sequence 0→U→V→W→0에서 dim U=3, dim W=7이면 dim V는?",
      "rank-nullity 정리이다."
    ],
    "en": [
      "In a short exact sequence \\(0\\to U\\to V\\to W\\to0\\) of finite-dimensional vector spaces, if \\(\\dim U=3\\) and \\(\\dim W=7\\), what is \\(\\dim V\\)?",
      "Apply rank-nullity."
    ]
  },
  "ha.exact.nonsplit": {
    "source": [
      "다음 중 분할되지 않는 ℤ-가군 short exact sequence는?",
      "ℤ/4ℤ와 ℤ/2ℤ⊕ℤ/2ℤ는 exponent가 다르다.",
      "0→ℤ/2ℤ→ℤ/4ℤ→ℤ/2ℤ→0 (첫 사상 1↦2)",
      "0→ℤ→ℤ⊕ℤ→ℤ→0 (표준 포함·사영)",
      "0→0→ℤ→ℤ→0 (항등사상)"
    ],
    "en": [
      "Which short exact sequence of \\(\\mathbb Z\\)-modules does not split?",
      "The groups \\(\\mathbb Z/4\\mathbb Z\\) and \\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\) have different exponents.",
      "\\(0\\to\\mathbb Z/2\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\to\\mathbb Z/2\\mathbb Z\\to0\\), with first nonzero map \\(1\\mapsto2\\)",
      "\\(0\\to\\mathbb Z\\to\\mathbb Z\\oplus\\mathbb Z\\to\\mathbb Z\\to0\\), with standard inclusion and projection",
      "\\(0\\to0\\to\\mathbb Z\\to\\mathbb Z\\to0\\), with the identity map"
    ]
  },
  "ha.exact.chain": {
    "source": [
      "사슬사상 f:C→D가 호몰로지에 사상을 유도하는 이유는?",
      "∂f=f∂를 적용한다.",
      "사이클을 사이클로, 경계를 경계로 보낸다",
      "모든 사슬을 경계로 보낸다",
      "모든 사슬복합체가 acyclic이다"
    ],
    "en": [
      "Why does a chain map \\(f:C\\to D\\) induce maps on homology?",
      "Use \\(\\partial f=f\\partial\\).",
      "It sends cycles to cycles and boundaries to boundaries.",
      "It sends all chains to boundaries.",
      "Every chain complex is acyclic."
    ]
  },
  "ha.exact.quasi": {
    "source": [
      "quasi-isomorphism의 정의는?",
      "사슬 수준 동형보다 약한 조건이다.",
      "모든 차수 호몰로지에서 동형을 유도하는 사슬사상",
      "각 차수에서 반드시 동형인 사슬사상",
      "모든 차수에서 영사상인 사슬사상"
    ],
    "en": [
      "What is a quasi-isomorphism?",
      "This is weaker than being an isomorphism at the chain level.",
      "A chain map inducing an isomorphism on homology in every degree",
      "A chain map necessarily an isomorphism in every chain degree",
      "A chain map that is zero in every degree"
    ]
  }
});
