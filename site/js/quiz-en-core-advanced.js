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
  },
  "ha.exact.les": {
    "source": [
      "사슬복합체 short exact sequence 0→A→B→C→0에서 연결 준동형의 방향은?",
      "C의 사이클을 B로 올리고 경계를 취한 뒤 A의 사이클을 얻는다.",
      "Hₙ(C)→Hₙ₋₁(A)",
      "Hₙ(A)→Hₙ₊₁(C)",
      "Hₙ(B)→Hₙ₋₁(B)"
    ],
    "en": [
      "What is the direction of the connecting homomorphism associated with a short exact sequence \\(0\\to A\\to B\\to C\\to0\\) of chain complexes?",
      "Lift a cycle of \\(C\\) to \\(B\\), take its boundary, and obtain a cycle in \\(A\\).",
      "\\(H_n(C)\\to H_{n-1}(A)\\)",
      "\\(H_n(A)\\to H_{n+1}(C)\\)",
      "\\(H_n(B)\\to H_{n-1}(B)\\)"
    ]
  },
  "ha.exact.homotopy": {
    "source": [
      "chain homotopic인 두 사슬사상은 호몰로지에서?",
      "차이가 ∂h+h∂이면 사이클에서 그 차이는 경계이다.",
      "동일한 사상을 유도한다",
      "항상 사슬 수준에서 같다",
      "항상 영사상을 유도한다"
    ],
    "en": [
      "What is true of the maps induced on homology by two chain-homotopic chain maps?",
      "If their difference is \\(\\partial h+h\\partial\\), their difference on cycles is a boundary.",
      "They induce the same maps.",
      "They are always equal at the chain level.",
      "They always induce zero maps."
    ]
  },
  "ha.exact.rank": {
    "source": [
      "체 위 사슬복합체 C₃→C₂→C₁에서 dim C₂=9, 두 미분의 랭크가 각각 2,4이면 dim H₂는?",
      "dim ker ∂₂=9−4=5, 경계 공간의 차원은 2이다."
    ],
    "en": [
      "In a chain complex \\(C_3\\to C_2\\to C_1\\) over a field, suppose \\(\\dim C_2=9\\) and the respective differential ranks are \\(2,4\\). What is \\(\\dim H_2\\)?",
      "We have \\(\\dim\\ker\\partial_2=9-4=5\\), and the boundary space has dimension two."
    ]
  },
  "ha.exact.contract": {
    "source": [
      "사슬복합체 C의 항등사상이 영사상과 chain homotopic이면?",
      "호몰로지에서 항등사상과 영사상이 같아야 한다.",
      "모든 호몰로지가 0이다",
      "모든 사슬군이 0이다",
      "모든 미분이 0이다"
    ],
    "en": [
      "If the identity map on a chain complex \\(C\\) is chain homotopic to the zero map, what follows?",
      "The identity map and zero map on homology must coincide.",
      "All its homology groups vanish.",
      "All its chain groups vanish.",
      "All its differentials vanish."
    ]
  },
  "ha.exact.composition": {
    "source": [
      "정확한 사상열 A→B→C에서 두 사상의 합성은?",
      "앞 사상의 상이 뒤 사상의 핵에 포함된다.",
      "영사상이다",
      "항상 항등사상이다",
      "항상 전사이다"
    ],
    "en": [
      "In an exact sequence \\(A\\to B\\to C\\), what is the composition of the two maps?",
      "The image of the first map is contained in the kernel of the second.",
      "The zero map",
      "Always the identity map",
      "Always a surjection"
    ]
  },
  "ha.exact.directsum": {
    "source": [
      "두 사슬복합체 C,D의 직합의 호몰로지는?",
      "핵과 상이 각각 성분별 직합이다.",
      "Hₙ(C)⊕Hₙ(D)",
      "Hₙ(C)⊗Hₙ(D)",
      "항상 0"
    ],
    "en": [
      "What is the homology of the direct sum of two chain complexes \\(C,D\\)?",
      "Kernels and images decompose componentwise as direct sums.",
      "\\(H_n(C)\\oplus H_n(D)\\)",
      "\\(H_n(C)\\otimes H_n(D)\\)",
      "Always zero"
    ]
  },
  "ha.exact.image": {
    "source": [
      "exact sequence 0→ℤ→ℤ→ℤ/7→0에서 첫 비영 사상의 image index는?",
      "quotient의 위수가 index이다."
    ],
    "en": [
      "In the exact sequence \\(0\\to\\mathbb Z\\to\\mathbb Z\\to\\mathbb Z/7\\mathbb Z\\to0\\), what is the index of the image of the first nonzero map?",
      "The order of the quotient is the index."
    ]
  },
  "ha.exact.complex": {
    "source": [
      "chain complex C₁→C₀ over ℚ의 차원이 4,6이고 미분 rank가 3이면 (dim H₀,dim H₁)은? 다른 chain groups는 0이다.",
      "6−3=3,4−3=1이다."
    ],
    "en": [
      "In a chain complex \\(C_1\\to C_0\\) over \\(\\mathbb Q\\), the respective dimensions are \\(4,6\\) and the differential has rank three. All other chain groups are zero. Find \\((\\dim H_0,\\dim H_1)\\).",
      "The dimensions are \\(6-3=3\\) and \\(4-3=1\\)."
    ]
  },
  "ha.exact.acyclic": {
    "source": [
      "exact chain complex의 각 homology group은?",
      "ker d_n=im d_(n+1)이다.",
      "zero group",
      "반드시 ℤ",
      "반드시 chain group 자체"
    ],
    "en": [
      "What is each homology group of an exact chain complex?",
      "\\(\\ker d_n=\\operatorname{im}d_{n+1}\\).",
      "The zero group",
      "Necessarily \\(\\mathbb Z\\)",
      "Necessarily the chain group itself"
    ]
  },
  "ha.exact.split": {
    "source": [
      "short exact sequence 0→A→B→C→0이 split이면 B는?",
      "splitting map으로 직합을 얻는다.",
      "A⊕C와 동형",
      "반드시 A⊗C와 동형",
      "항상 A와 동형"
    ],
    "en": [
      "If a short exact sequence \\(0\\to A\\to B\\to C\\to0\\) splits, what is true of \\(B\\)?",
      "A splitting map gives a direct sum decomposition.",
      "It is isomorphic to \\(A\\oplus C\\).",
      "It must be isomorphic to \\(A\\otimes C\\).",
      "It is always isomorphic to \\(A\\)."
    ]
  },
  "ha.exact.rank-contr": {
    "source": [
      "dim C₂=4인 chain complex over F에서 rank d₃=3, rank d₂=2가 가능한가?",
      "im d₃⊆ker d₂이나 3>4−2이다.",
      "불가능",
      "항상 가능",
      "F=ℝ일 때만 가능"
    ],
    "en": [
      "In a chain complex over a field \\(F\\), suppose \\(\\dim C_2=4\\). Is it possible that \\(\\operatorname{rank}d_3=3\\) and \\(\\operatorname{rank}d_2=2\\)?",
      "We must have \\(\\operatorname{im}d_3\\subseteq\\ker d_2\\), but \\(3>4-2\\).",
      "No.",
      "Always possible",
      "Only possible when \\(F=\\mathbb R\\)"
    ]
  },
  "ha.derived.projective": {
    "source": [
      "R-가군 P의 projectivity를 나타내는 조건은?",
      "projective 가군의 올리기 성질이다.",
      "모든 전사 M→N에 대해 P→N이 M으로 lift된다",
      "모든 단사 P→N이 전사이다",
      "P가 반드시 단순가군이다"
    ],
    "en": [
      "Which condition characterizes a projective \\(R\\)-module \\(P\\)?",
      "This is the lifting property of projective modules.",
      "For every surjection \\(M\\to N\\), every map \\(P\\to N\\) lifts to \\(M\\).",
      "Every injection \\(P\\to N\\) is surjective.",
      "The module \\(P\\) must be simple."
    ]
  },
  "ha.derived.injective": {
    "source": [
      "R-가군 I의 injectivity를 나타내는 조건은?",
      "injective 가군의 연장 성질이다.",
      "부분가군 A⊆B에서 I로 가는 모든 사상이 B 전체로 확장된다",
      "I가 모든 가군의 부분가군이다",
      "I가 반드시 자유가군이다"
    ],
    "en": [
      "Which condition characterizes an injective \\(R\\)-module \\(I\\)?",
      "This is the extension property of injective modules.",
      "For every inclusion of modules \\(A\\subseteq B\\), every map \\(A\\to I\\) extends to \\(B\\).",
      "The module \\(I\\) is a submodule of every module.",
      "The module \\(I\\) must be free."
    ]
  },
  "ha.derived.flat": {
    "source": [
      "가환 단위원 환 R 위 가군 F가 flat이라는 뜻은?",
      "텐서곱의 right exactness에 left exactness를 더한다.",
      "F⊗_R−가 exact functor이다",
      "F⊗_R−가 영함자이다",
      "F가 반드시 유한 생성이다"
    ],
    "en": [
      "What does it mean for a module \\(F\\) over a commutative unital ring \\(R\\) to be flat?",
      "Tensoring is already right exact; flatness additionally requires left exactness.",
      "The functor \\(F\\otimes_R-\\) is exact.",
      "The functor \\(F\\otimes_R-\\) is the zero functor.",
      "The module \\(F\\) must be finitely generated."
    ]
  },
  "ha.derived.ext": {
    "source": [
      "projective R-가군 P에 대해 n≥1인 Extⁿ_R(P,M)은?",
      "길이 0의 projective resolution을 가진다.",
      "0",
      "항상 R",
      "항상 M"
    ],
    "en": [
      "For a projective \\(R\\)-module \\(P\\), what is \\(\\operatorname{Ext}_R^n(P,M)\\) for \\(n\\ge1\\)?",
      "A projective module admits a projective resolution of length zero.",
      "0",
      "Always \\(R\\)",
      "Always \\(M\\)"
    ]
  },
  "ha.derived.tor": {
    "source": [
      "가환 단위원 환 R 위 flat 가군 F와 n≥1에 대해 Torₙ_R(F,M)은?",
      "flatness 때문에 양의 차수 Tor가 소멸한다.",
      "0",
      "항상 R",
      "항상 F"
    ],
    "en": [
      "For a flat module \\(F\\) over a commutative unital ring \\(R\\) and \\(n\\ge1\\), what is \\(\\operatorname{Tor}_n^R(F,M)\\)?",
      "Flatness implies that positive-degree Tor groups vanish.",
      "0",
      "Always \\(R\\)",
      "Always \\(F\\)"
    ]
  },
  "ha.derived.torz": {
    "source": [
      "Tor₁^ℤ(ℤ/6ℤ,ℤ/9ℤ)의 원소 수를 입력하라.",
      "6배 사상의 핵을 구하면 ℤ/3ℤ이다."
    ],
    "en": [
      "How many elements are in \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6\\mathbb Z,\\mathbb Z/9\\mathbb Z)\\)?",
      "The kernel of multiplication by six is isomorphic to \\(\\mathbb Z/3\\mathbb Z\\)."
    ]
  },
  "ha.derived.extz": {
    "source": [
      "Ext¹_ℤ(ℤ/8ℤ,ℤ/12ℤ)의 원소 수를 입력하라.",
      "8배 사상의 여핵 크기는 gcd(8,12)=4이다."
    ],
    "en": [
      "How many elements are in \\(\\operatorname{Ext}_{\\mathbb Z}^1(\\mathbb Z/8\\mathbb Z,\\mathbb Z/12\\mathbb Z)\\)?",
      "The cokernel of multiplication by eight has order \\(\\gcd(8,12)=4\\)."
    ]
  },
  "ha.derived.derived0": {
    "source": [
      "right exact additive functor F의 왼쪽 유도함자가 projective resolution으로 정의될 때 L₀F는?",
      "right exactness 때문에 0차 호몰로지가 F의 값과 일치한다.",
      "F와 자연동형이다",
      "항상 영함자이다",
      "항상 항등함자이다"
    ],
    "en": [
      "If the left derived functors of a right exact additive functor \\(F\\) are defined using projective resolutions, what is \\(L_0F\\)?",
      "Right exactness identifies the degree-zero homology with the value of \\(F\\).",
      "It is naturally isomorphic to \\(F\\).",
      "It is always the zero functor.",
      "It is always the identity functor."
    ]
  },
  "ha.derived.homz": {
    "source": [
      "Hom_ℤ(ℤ/5ℤ,ℤ)의 원소 수는?",
      "ℤ에는 비영 5-torsion 원소가 없으므로 영사상만 있다."
    ],
    "en": [
      "How many elements are in \\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/5\\mathbb Z,\\mathbb Z)\\)?",
      "There is no nonzero 5-torsion element in \\(\\mathbb Z\\), so only the zero map exists."
    ]
  },
  "ha.derived.tensorz": {
    "source": [
      "(ℤ/12ℤ)⊗_ℤ(ℤ/18ℤ)의 원소 수는?",
      "두 순환 torsion 가군의 텐서곱은 위수 gcd(12,18)의 순환군이다."
    ],
    "en": [
      "How many elements are in \\((\\mathbb Z/12\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/18\\mathbb Z)\\)?",
      "The tensor product of the two cyclic torsion modules is cyclic of order \\(\\gcd(12,18)\\)."
    ]
  },
  "ha.derived.flatnotfree": {
    "source": [
      "ℤ-가군 ℚ에 대해 옳은 것은?",
      "ℚ는 국소화라 flat이다. ℤ 위 projective 가군은 자유인데 ℚ는 비영 divisible 가군이라 자유가 아니다.",
      "flat이지만 projective가 아니다",
      "projective이지만 flat이 아니다",
      "torsion 가군이다"
    ],
    "en": [
      "Which statement about \\(\\mathbb Q\\) as a \\(\\mathbb Z\\)-module is true?",
      "The module \\(\\mathbb Q\\) is a localization, hence flat. Projective \\(\\mathbb Z\\)-modules are free, whereas the nonzero divisible module \\(\\mathbb Q\\) is not free.",
      "It is flat but not projective.",
      "It is projective but not flat.",
      "It is a torsion module."
    ]
  },
  "ha.derived.splitproj": {
    "source": [
      "short exact sequence 0→A→B→P→0에서 P가 projective이면?",
      "P의 항등사상이 B로 lift되므로 section이 존재한다.",
      "분할된다",
      "항상 A=0이다",
      "B가 반드시 projective이다"
    ],
    "en": [
      "If \\(P\\) is projective in a short exact sequence \\(0\\to A\\to B\\to P\\to0\\), what follows?",
      "The identity map of \\(P\\) lifts to \\(B\\), giving a section.",
      "The sequence splits.",
      "Necessarily \\(A=0\\).",
      "The module \\(B\\) must be projective."
    ]
  },
  "ha.derived.torfree": {
    "source": [
      "Tor₁^ℤ(ℤ³,ℤ/4)는?",
      "free module은 flat이다.",
      "0",
      "ℤ/4",
      "ℤ³"
    ],
    "en": [
      "What is \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z^3,\\mathbb Z/4\\mathbb Z)\\)?",
      "Free modules are flat.",
      "0",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z^3\\)"
    ]
  },
  "ha.derived.ext-free": {
    "source": [
      "Ext¹_ℤ(ℤ,ℤ/9)의 원소 수는?",
      "첫 인자가 projective이므로 zero group이다."
    ],
    "en": [
      "How many elements are in \\(\\operatorname{Ext}_{\\mathbb Z}^1(\\mathbb Z,\\mathbb Z/9\\mathbb Z)\\)?",
      "The first argument is projective, so this is the zero group."
    ]
  },
  "ha.derived.ext-inj": {
    "source": [
      "Ext¹_ℤ(ℤ/5,ℚ/ℤ)는?",
      "ℚ/ℤ는 divisible이며 injective이다.",
      "0",
      "ℤ/5",
      "ℚ/ℤ"
    ],
    "en": [
      "What is \\(\\operatorname{Ext}_{\\mathbb Z}^1(\\mathbb Z/5\\mathbb Z,\\mathbb Q/\\mathbb Z)\\)?",
      "The module \\(\\mathbb Q/\\mathbb Z\\) is divisible and hence injective over \\(\\mathbb Z\\).",
      "0",
      "\\(\\mathbb Z/5\\mathbb Z\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)"
    ]
  },
  "ha.derived.tor2": {
    "source": [
      "Tor₂^ℤ(ℤ/4,ℤ/6)는?",
      "ℤ/4의 free resolution 길이는 1이다.",
      "0",
      "ℤ/2",
      "ℤ/4"
    ],
    "en": [
      "What is \\(\\operatorname{Tor}_2^{\\mathbb Z}(\\mathbb Z/4\\mathbb Z,\\mathbb Z/6\\mathbb Z)\\)?",
      "The module \\(\\mathbb Z/4\\mathbb Z\\) has a free resolution of length one.",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)"
    ]
  },
  "ha.derived.ext-infinite": {
    "source": [
      "Ext¹_ℤ(ℤ/9,ℤ)의 원소 수는?",
      "9배 사상의 cokernel은 ℤ/9이다."
    ],
    "en": [
      "How many elements are in \\(\\operatorname{Ext}_{\\mathbb Z}^1(\\mathbb Z/9\\mathbb Z,\\mathbb Z)\\)?",
      "The cokernel of multiplication by nine is \\(\\mathbb Z/9\\mathbb Z\\)."
    ]
  },
  "cx.holomorphic.cr": {
    "source": [
      "u,v가 영역에서 C¹이고 f=u+iv일 때 holomorphic일 필요충분조건은?",
      "Cauchy–Riemann 방정식과 연속인 일차 편미분 조건이다.",
      "uₓ=vᵧ, uᵧ=−vₓ",
      "uₓ=−vᵧ, uᵧ=vₓ",
      "uₓ=vₓ, uᵧ=vᵧ"
    ],
    "en": [
      "Suppose \\(u,v\\) are \\(C^1\\) on a domain and \\(f=u+iv\\). When is \\(f\\) holomorphic?",
      "Use the Cauchy–Riemann equations and continuity of the first partial derivatives.",
      "\\(u_x=v_y,\\ u_y=-v_x\\)",
      "\\(u_x=-v_y,\\ u_y=v_x\\)",
      "\\(u_x=v_x,\\ u_y=v_y\\)"
    ]
  },
  "cx.holomorphic.conj": {
    "source": [
      "f(z)=복소켤레 z̄는 어디에서 복소미분 가능한가?",
      "실수 방향 차분몫은 1, 허수 방향은 −1이다.",
      "어느 점에서도 가능하지 않다",
      "원점에서만 가능하다",
      "모든 점에서 가능하다"
    ],
    "en": [
      "At which points is \\(f(z)=\\overline z\\) complex differentiable?",
      "The difference quotient in the real direction is \\(1\\), whereas in the imaginary direction it is \\(-1\\).",
      "Nowhere",
      "Only at the origin",
      "Everywhere"
    ]
  },
  "cx.holomorphic.harmonic": {
    "source": [
      "holomorphic 함수 f=u+iv의 실수부 u는?",
      "CR 방정식과 혼합편미분 교환으로 Δu=0이다.",
      "harmonic이다",
      "항상 상수이다",
      "항상 양수이다"
    ],
    "en": [
      "What is true of the real part \\(u\\) of a holomorphic function \\(f=u+iv\\)?",
      "The Cauchy–Riemann equations and equality of mixed partial derivatives give \\(\\Delta u=0\\).",
      "It is harmonic.",
      "It is always constant.",
      "It is always positive."
    ]
  },
  "cx.holomorphic.identity": {
    "source": [
      "연결 열린집합 D에서 holomorphic f,g가 D 내부의 집적점을 가진 집합에서 일치하면?",
      "항등정리를 f−g에 적용한다.",
      "D 전체에서 일치한다",
      "그 집합에서만 일치한다",
      "둘 다 상수이다"
    ],
    "en": [
      "If holomorphic functions \\(f,g\\) on a connected open set \\(D\\) agree on a set having an accumulation point in \\(D\\), what follows?",
      "Apply the identity theorem to \\(f-g\\).",
      "They agree throughout \\(D\\).",
      "They agree only on that set.",
      "Both are constant."
    ]
  },
  "cx.holomorphic.real": {
    "source": [
      "연결 영역에서 실수값만 갖는 holomorphic 함수는?",
      "CR 방정식으로 모든 일차 편미분이 0이다.",
      "상수이다",
      "항상 일차함수이다",
      "항상 0이다"
    ],
    "en": [
      "What is true of a real-valued holomorphic function on a connected domain?",
      "The Cauchy–Riemann equations imply that all first partial derivatives vanish.",
      "It is constant.",
      "It is always linear.",
      "It is always zero."
    ]
  },
  "cx.holomorphic.zero": {
    "source": [
      "f(z)=(eᶻ−1−z)/z²를 z=0에서 연속 확장한 값은?",
      "Taylor 전개의 첫 남는 항은 z²/2이다."
    ],
    "en": [
      "What value gives a continuous extension of \\(f(z)=(e^z-1-z)/z^2\\) at \\(z=0\\)?",
      "The first remaining term of the Taylor expansion is \\(z^2/2\\)."
    ]
  },
  "cx.holomorphic.derivative": {
    "source": [
      "f(z)=z⁵+3z²의 f′(1)을 입력하라.",
      "f′(z)=5z⁴+6z이다."
    ],
    "en": [
      "For \\(f(z)=z^5+3z^2\\), find \\(f'(1)\\).",
      "\\(f'(z)=5z^4+6z\\)."
    ]
  },
  "cx.holomorphic.constant": {
    "source": [
      "연결 영역의 holomorphic f가 |f|=1을 만족하면?",
      "open mapping theorem을 적용한다.",
      "상수이다",
      "반드시 f=1이다",
      "반드시 f=z이다"
    ],
    "en": [
      "If a holomorphic function \\(f\\) on a connected domain satisfies \\(|f|=1\\), what follows?",
      "Apply the open mapping theorem.",
      "It is constant.",
      "Necessarily \\(f=1\\).",
      "Necessarily \\(f=z\\)."
    ]
  },
  "cx.holomorphic.cr-failure": {
    "source": [
      "f(z)=|z|²는 어디에서 복소미분 가능한가?",
      "원점에서 차분몫 |h|²/h→0이고 다른 점에서는 CR 조건이 실패한다.",
      "원점에서만",
      "모든 점에서",
      "어느 점에서도 아니다"
    ],
    "en": [
      "Where is \\(f(z)=|z|^2\\) complex differentiable?",
      "At the origin, the difference quotient \\(|h|^2/h\\to0\\); elsewhere, the Cauchy–Riemann equations fail.",
      "Only at the origin",
      "Everywhere",
      "Nowhere"
    ]
  },
  "cx.holomorphic.expderiv": {
    "source": [
      "f(z)=e^(2z)의 f⁽³⁾(0)을 입력하라.",
      "n차 도함수는 2ⁿe^(2z)이다."
    ],
    "en": [
      "For \\(f(z)=e^{2z}\\), find \\(f^{(3)}(0)\\).",
      "The \\(n\\)th derivative is \\(2^ne^{2z}\\)."
    ]
  },
  "cx.holomorphic.zeros": {
    "source": [
      "연결 영역에서 항등적으로 0이 아닌 holomorphic 함수의 영점은?",
      "항등정리에 의해 내부 집적점이 있을 수 없다.",
      "영역 안에서 고립되어 있다",
      "항상 한 개이다",
      "항상 유한 개이다"
    ],
    "en": [
      "What is true of the zeros of a holomorphic function on a connected domain that is not identically zero?",
      "By the identity theorem, the zeros cannot have an accumulation point inside the domain.",
      "They are isolated in the domain.",
      "There is always exactly one zero.",
      "There are always finitely many zeros."
    ]
  },
  "cx.holomorphic.modulus": {
    "source": [
      "연결 영역의 holomorphic 함수 f,g에서 |f|=|g|이고 g가 항등적으로 0이 아니면?",
      "g≠0인 작은 열린집합에서 f/g는 절댓값 1의 holomorphic 함수이므로 상수이고 항등정리로 전역 확장된다.",
      "f=cg인 상수 |c|=1이 존재한다",
      "항상 f=g이다",
      "항상 f=−g이다"
    ],
    "en": [
      "Suppose holomorphic functions \\(f,g\\) on a connected domain satisfy \\(|f|=|g|\\), and \\(g\\) is not identically zero. What follows?",
      "On a small open set where \\(g\\ne0\\), the holomorphic function \\(f/g\\) has modulus one and is constant. The identity theorem extends the equality to the entire domain.",
      "There is a constant \\(c\\) with \\(|c|=1\\) such that \\(f=cg\\).",
      "Always \\(f=g\\).",
      "Always \\(f=-g\\)."
    ]
  },
  "cx.cauchy.theorem": {
    "source": [
      "단일연결 영역에서 holomorphic 함수의 닫힌 조각별 C¹ 경로 적분은?",
      "Cauchy 정리이다.",
      "0",
      "항상 2πi",
      "경로 길이와 같다"
    ],
    "en": [
      "What is the integral of a holomorphic function around a closed piecewise \\(C^1\\) path in a simply connected domain?",
      "This is Cauchy's theorem.",
      "0",
      "Always \\(2\\pi i\\)",
      "Equal to the length of the path"
    ]
  },
  "cx.cauchy.formula": {
    "source": [
      "양의 방향 원 |z|=2에서 ∮ eᶻ/z dz를 2πi로 나눈 값은?",
      "Cauchy 적분 공식으로 e⁰=1이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=2}\\frac{e^z}{z}\\,dz\\), with the circle positively oriented.",
      "By Cauchy's integral formula, the value is \\(e^0=1\\)."
    ]
  },
  "cx.cauchy.derivative": {
    "source": [
      "양의 방향 원 |z|=1에서 ∮ eᶻ/z⁴ dz를 2πi로 나눈 값은?",
      "Cauchy 미분 공식으로 1/3!이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=1}\\frac{e^z}{z^4}\\,dz\\), with the circle positively oriented.",
      "Cauchy's formula for derivatives gives \\(1/3!\\)."
    ]
  },
  "cx.cauchy.estimate": {
    "source": [
      "f가 닫힌 원판 |z−a|≤R의 근방에서 holomorphic이고 경계에서 |f|≤M이면?",
      "Cauchy 미분 공식에 적분 상계를 적용한다.",
      "|f⁽ⁿ⁾(a)|≤n!M/Rⁿ",
      "|f⁽ⁿ⁾(a)|≤MRⁿ",
      "|f⁽ⁿ⁾(a)|=M 항상"
    ],
    "en": [
      "Suppose \\(f\\) is holomorphic on a neighborhood of the closed disk \\(|z-a|\\le R\\), with \\(|f|\\le M\\) on its boundary. What holds?",
      "Apply an integral bound to Cauchy's formula for derivatives.",
      "\\(|f^{(n)}(a)|\\le n!M/R^n\\)",
      "\\(|f^{(n)}(a)|\\le MR^n\\)",
      "Always \\(|f^{(n)}(a)|=M\\)"
    ]
  },
  "cx.cauchy.liouville": {
    "source": [
      "ℂ 전체에서 holomorphic이고 유계인 함수는?",
      "Liouville 정리이다.",
      "상수이다",
      "항상 영함수이다",
      "항상 일차함수이다"
    ],
    "en": [
      "What is true of a bounded entire function on \\(\\mathbb C\\)?",
      "This is Liouville's theorem.",
      "It is constant.",
      "It is always identically zero.",
      "It is always a polynomial of degree one."
    ]
  },
  "cx.cauchy.morera": {
    "source": [
      "영역 D의 연속함수 f가 D에 포함된 모든 채워진 삼각형의 경계에서 적분값 0이면?",
      "Morera 정리이다.",
      "holomorphic이다",
      "반드시 실수값이다",
      "반드시 상수이다"
    ],
    "en": [
      "Suppose a continuous function \\(f\\) on a domain \\(D\\) has integral zero around the boundary of every filled triangle contained in \\(D\\). What follows?",
      "This is Morera's theorem.",
      "It is holomorphic.",
      "It must be real-valued.",
      "It must be constant."
    ]
  },
  "cx.cauchy.winding": {
    "source": [
      "양의 방향 원 |z|=3에서 ∮ 1/(z−5) dz를 2πi로 나눈 값은?",
      "특이점 5는 원판 밖에 있다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=3}\\frac{dz}{z-5}\\), with the circle positively oriented.",
      "The singularity at \\(5\\) lies outside the disk."
    ]
  },
  "cx.cauchy.annulus": {
    "source": [
      "f(z)=1/z는 ℂ∖{0}에서 전역 원시함수를 갖는가?",
      "단위원 적분이 2πi≠0이다.",
      "갖지 않는다",
      "log|z|가 원시함수이다",
      "주로그가 전역 원시함수이다"
    ],
    "en": [
      "Does \\(f(z)=1/z\\) have a global primitive on \\(\\mathbb C\\setminus\\{0\\}\\)?",
      "Its integral around the unit circle is \\(2\\pi i\\ne0\\).",
      "No.",
      "The function \\(\\log|z|\\) is a primitive.",
      "The principal logarithm is a global primitive."
    ]
  },
  "cx.cauchy.poly": {
    "source": [
      "양의 방향 원 |z|=2에서 ∮ (z²+3)/(z−1) dz를 2πi로 나눈 값은?",
      "Cauchy 적분 공식에서 분자의 z=1 값은 4이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=2}\\frac{z^2+3}{z-1}\\,dz\\), with the circle positively oriented.",
      "By Cauchy's integral formula, the numerator evaluated at \\(z=1\\) is four."
    ]
  },
  "cx.cauchy.growth": {
    "source": [
      "entire f가 모든 z에서 |f(z)|≤C(1+|z|²)를 만족하면?",
      "Cauchy estimate로 원점에서 3차 이상의 도함수가 모두 0이다.",
      "차수 2 이하의 다항식이다",
      "항상 차수 2이다",
      "반드시 상수이다"
    ],
    "en": [
      "Suppose an entire function \\(f\\) satisfies \\(|f(z)|\\le C(1+|z|^2)\\) for every \\(z\\). What follows?",
      "Cauchy's estimates imply that all derivatives of order at least three vanish at the origin.",
      "It is a polynomial of degree at most two.",
      "It always has degree exactly two.",
      "It must be constant."
    ]
  },
  "cx.cauchy.primitive": {
    "source": [
      "영역 D에서 holomorphic 함수가 전역 원시함수를 가질 필요충분조건은?",
      "경로 독립성으로 한 기준점에서 적분하여 원시함수를 구성한다.",
      "모든 닫힌 조각별 C¹ 경로 적분이 0이다",
      "모든 점에서 실수값이다",
      "D에 포함된 닫힌 원판의 경계에서만 적분이 0이면 충분하다"
    ],
    "en": [
      "When does a holomorphic function on a domain \\(D\\) have a global primitive?",
      "Path independence allows one to construct a primitive by integrating from a fixed point.",
      "Its integral around every closed piecewise \\(C^1\\) path is zero.",
      "It is real-valued everywhere.",
      "It suffices that its integral vanishes only on the boundary of every closed disk contained in \\(D\\)."
    ]
  },
  "cx.cauchy.sin": {
    "source": [
      "양의 방향 원 |z|=1에서 ∮ sin(z)/z⁴ dz를 2πi로 나눈 값은?",
      "sin z의 z³ 계수는 −1/3!이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=1}\\frac{\\sin z}{z^4}\\,dz\\), with the circle positively oriented.",
      "The coefficient of \\(z^3\\) in the Taylor expansion of \\(\\sin z\\) is \\(-1/3!\\)."
    ]
  },
  "cx.cauchy.derivative2": {
    "source": [
      "양의 방향 원 ∣z∣=2에서 ∮ cos(z)/z³ dz를 2πi로 나눈 값은?",
      "Taylor coefficient z²는 −1/2이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=2}\\frac{\\cos z}{z^3}\\,dz\\), with the circle positively oriented.",
      "The Taylor coefficient of \\(z^2\\) is \\(-1/2\\)."
    ]
  },
  "cx.cauchy.two-poles": {
    "source": [
      "양의 방향 원 ∣z∣=2에서 ∮ 1/(z(z−1)) dz를 2πi로 나눈 값은?",
      "두 residue는 −1,1이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=2}\\frac{dz}{z(z-1)}\\), with the circle positively oriented.",
      "The two residues are \\(-1\\) and \\(1\\)."
    ]
  },
  "cx.cauchy.estimate-num": {
    "source": [
      "f가 ∣z∣≤2의 근방에서 holomorphic이고 경계에서 ∣f∣≤8이면 Cauchy estimate의 ∣f′(0)∣ 상한 M/R은?",
      "8/2=4이다."
    ],
    "en": [
      "Suppose \\(f\\) is holomorphic on a neighborhood of \\(|z|\\le2\\) and satisfies \\(|f|\\le8\\) on the boundary. What upper bound \\(M/R\\) for \\(|f'(0)|\\) is given by Cauchy's estimate?",
      "\\(8/2=4\\)."
    ]
  },
  "cx.cauchy.log": {
    "source": [
      "단일연결 영역 D에서 nowhere-zero holomorphic f는?",
      "f′/f의 primitive로 구성한다.",
      "holomorphic logarithm을 가짐",
      "반드시 constant",
      "반드시 bounded"
    ],
    "en": [
      "What is true of a nowhere-zero holomorphic function \\(f\\) on a simply connected domain \\(D\\)?",
      "Construct a logarithm using a primitive of \\(f'/f\\).",
      "It has a holomorphic logarithm.",
      "It must be constant.",
      "It must be bounded."
    ]
  },
  "cx.cauchy.shift": {
    "source": [
      "양의 방향 원 ∣z−2∣=1에서 ∮ z³/(z−2)² dz를 2πi로 나눈 값은?",
      "Cauchy derivative formula로 3·2²이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z-2|=1}\\frac{z^3}{(z-2)^2}\\,dz\\), with the circle positively oriented.",
      "Cauchy's formula for derivatives gives \\(3\\cdot2^2\\)."
    ]
  },
  "cx.singularity.remove": {
    "source": [
      "고립특이점 a 근방의 punctured disk에서 holomorphic이고 유계인 함수의 특이점은?",
      "Riemann 제거가능 특이점 정리이다.",
      "제거가능",
      "반드시 극",
      "반드시 본질적"
    ],
    "en": [
      "What kind of isolated singularity at \\(a\\) does a function have if it is holomorphic and bounded on a punctured disk around \\(a\\)?",
      "This is Riemann's removable singularity theorem.",
      "Removable",
      "Necessarily a pole",
      "Necessarily essential"
    ]
  },
  "cx.singularity.pole": {
    "source": [
      "f(z)=(sin z)/z⁴의 z=0에서 극의 차수는?",
      "sin z는 원점에서 1차 영점을 갖는다."
    ],
    "en": [
      "What is the order of the pole of \\(f(z)=(\\sin z)/z^4\\) at zero?",
      "The function \\(\\sin z\\) has a simple zero at the origin."
    ]
  },
  "cx.singularity.essential": {
    "source": [
      "e^(1/z)의 z=0 특이점 종류는?",
      "Laurent 전개의 음의 차수 항이 무한히 많다.",
      "본질적 특이점",
      "제거가능 특이점",
      "1차 극"
    ],
    "en": [
      "What type of singularity does \\(e^{1/z}\\) have at zero?",
      "Its Laurent expansion contains infinitely many negative powers.",
      "An essential singularity",
      "A removable singularity",
      "A simple pole"
    ]
  },
  "cx.singularity.res": {
    "source": [
      "f(z)=1/(z²−1)의 z=1 residue는?",
      "lim(z−1)f(z)=1/2이다."
    ],
    "en": [
      "Find the residue of \\(f(z)=1/(z^2-1)\\) at \\(z=1\\).",
      "\\(\\lim_{z\\to1}(z-1)f(z)=1/2\\)."
    ]
  },
  "cx.singularity.laurent": {
    "source": [
      "eᶻ/z³의 z=0 residue는?",
      "eᶻ의 z² 계수이다."
    ],
    "en": [
      "Find the residue of \\(e^z/z^3\\) at zero.",
      "It is the coefficient of \\(z^2\\) in \\(e^z\\)."
    ]
  },
  "cx.singularity.sum": {
    "source": [
      "양의 방향 원 |z|=2에서 ∮ 1/(z²−1) dz를 2πi로 나눈 값은?",
      "두 극의 residue는 1/2와 −1/2이다."
    ],
    "en": [
      "Evaluate \\(\\frac1{2\\pi i}\\oint_{|z|=2}\\frac{dz}{z^2-1}\\) with positive orientation.",
      "The residues at the two poles are \\(1/2\\) and \\(-1/2\\)."
    ]
  },
  "cx.singularity.rouche": {
    "source": [
      "|z|<2에서 z⁵+z+1의 영점 개수(중복도 포함)는?",
      "경계에서 32>3이므로 Rouché 정리를 적용한다."
    ],
    "en": [
      "How many zeros, counted with multiplicity, does \\(z^5+z+1\\) have in \\(|z|<2\\)?",
      "On the boundary, \\(32>3\\), so apply Rouché's theorem."
    ]
  },
  "cx.singularity.argument": {
    "source": [
      "닫힌 단순 양의 방향 경로와 그 내부 근방에서 meromorphic인 f의 내부 영점 총 중복도가 7, 극 총 차수가 2이고 경계에 영점·극이 없을 때 ∮f′/f dz를 2πi로 나눈 값은?",
      "argument principle에 의해 7−2=5이다."
    ],
    "en": [
      "Suppose a meromorphic function has zeros of total multiplicity 7 and poles of total order 2 inside a positively oriented simple closed contour, and neither zeros nor poles on the contour. It is meromorphic on a neighborhood of the contour and its interior. Evaluate \\(\\frac1{2\\pi i}\\oint\\frac{f'}{f}\\,dz\\).",
      "By the argument principle, \\(7-2=5\\)."
    ]
  },
  "cx.singularity.series": {
    "source": [
      "원점 중심 멱급수 Σ zⁿ/3ⁿ (n≥0)의 수렴반경은?",
      "공비 z/3인 기하급수이다."
    ],
    "en": [
      "Find the radius of convergence of \\(\\sum_{n=0}^{\\infty}z^n/3^n\\).",
      "This is a geometric series with ratio \\(z/3\\)."
    ]
  },
  "cx.singularity.res2": {
    "source": [
      "f(z)=1/(z−2)³의 z=2 residue는?",
      "Laurent 전개에는 (z−2)⁻³ 항만 있다."
    ],
    "en": [
      "Find the residue of \\(f(z)=1/(z-2)^3\\) at \\(z=2\\).",
      "The Laurent expansion contains only the term \\((z-2)^{-3}\\)."
    ]
  },
  "cx.singularity.poleorder": {
    "source": [
      "f(z)=(eᶻ−1)²/z⁷의 z=0 극 차수는?",
      "분자는 원점에서 2차 영점을 가지므로 7−2=5이다."
    ],
    "en": [
      "Find the order of the pole of \\(f(z)=(e^z-1)^2/z^7\\) at zero.",
      "The numerator has a zero of order two, so \\(7-2=5\\)."
    ]
  },
  "cx.singularity.rescomplex": {
    "source": [
      "f(z)=(3+2i)/(z−i)의 z=i residue의 실수부와 허수부를 순서대로 입력하라.",
      "단순극 계수는 3+2i이다."
    ],
    "en": [
      "Enter the real and imaginary parts, in that order, of the residue of \\(f(z)=(3+2i)/(z-i)\\) at \\(z=i\\).",
      "The coefficient at the simple pole is \\(3+2i\\)."
    ]
  },
  "cx.singularity.annulus": {
    "source": [
      "1/(1−z)의 |z|>1에서의 Laurent 전개는?",
      "−z⁻¹/(1−z⁻¹)에 기하급수 전개를 적용한다.",
      "−Σₙ≥₁ z⁻ⁿ",
      "Σₙ≥₀ zⁿ",
      "Σₙ≥₁ z⁻ⁿ"
    ],
    "en": [
      "What is the Laurent expansion of \\(1/(1-z)\\) for \\(|z|>1\\)?",
      "Expand \\(-z^{-1}/(1-z^{-1})\\) as a geometric series.",
      "\\(-\\sum_{n\\ge1}z^{-n}\\)",
      "\\(\\sum_{n\\ge0}z^n\\)",
      "\\(\\sum_{n\\ge1}z^{-n}\\)"
    ]
  },
  "cx.singularity.removable": {
    "source": [
      "f(z)=(1−cos z)/z²의 z=0 removable extension 값은?",
      "1−cos z=z²/2+O(z⁴)이다."
    ],
    "en": [
      "What is the value of the removable extension of \\(f(z)=(1-\\cos z)/z^2\\) at zero?",
      "\\(1-\\cos z=z^2/2+O(z^4)\\)."
    ]
  },
  "cx.singularity.logderiv": {
    "source": [
      "holomorphic f가 a에서 order 4 zero를 가질 때 f′/f의 residue는?",
      "f=(z−a)^4g이고 g(a)≠0이다."
    ],
    "en": [
      "If a holomorphic function \\(f\\) has a zero of order four at \\(a\\), what is the residue of \\(f'/f\\) at \\(a\\)?",
      "\\(f=(z-a)^4g\\) with \\(g(a)\\ne0\\)."
    ]
  },
  "cx.singularity.res-exp": {
    "source": [
      "f(z)=z²e^(1/z)의 0에서 residue는?",
      "e^(1/z)의 z⁻³항을 취한다."
    ],
    "en": [
      "Find the residue of \\(f(z)=z^2e^{1/z}\\) at zero.",
      "Take the coefficient of \\(z^{-3}\\) in \\(e^{1/z}\\)."
    ]
  },
  "cx.singularity.pole-inf": {
    "source": [
      "f(z)=z³+2z의 Riemann sphere에서 ∞의 pole order는?",
      "w=1/z에서 w⁻³+2w⁻¹이다."
    ],
    "en": [
      "What is the order of the pole of \\(f(z)=z^3+2z\\) at infinity on the Riemann sphere?",
      "In the coordinate \\(w=1/z\\), the function is \\(w^{-3}+2w^{-1}\\)."
    ]
  },
  "cx.singularity.rouche-inner": {
    "source": [
      "∣z∣<1에서 z³−4z+1의 zero 개수(중복도 포함)는?",
      "경계에서 ∣z³+1∣≤2<4이므로 −4z와 같다."
    ],
    "en": [
      "How many zeros, counted with multiplicity, does \\(z^3-4z+1\\) have in \\(|z|<1\\)?",
      "On the boundary, \\(|z^3+1|\\le2<4\\), so Rouché's theorem gives the same count as for \\(-4z\\)."
    ]
  },
  "cx.mapping.maximum": {
    "source": [
      "연결 영역 내부에서 |f|가 국소 최대값을 갖는 holomorphic 함수 f는?",
      "maximum modulus principle이다.",
      "상수이다",
      "항상 영함수이다",
      "항상 다항식이다"
    ],
    "en": [
      "What can be said of a holomorphic function whose modulus has a local maximum inside a connected domain?",
      "Apply the maximum modulus principle.",
      "It is constant.",
      "It is always identically zero.",
      "It is always a polynomial."
    ]
  },
  "cx.mapping.schwarz": {
    "source": [
      "단위원판 D의 holomorphic 자기 사상 f가 f(0)=0을 만족하면?",
      "Schwarz lemma이다.",
      "|f(z)|≤|z| 및 |f′(0)|≤1",
      "|f(z)|≥|z| 항상",
      "f가 항상 항등함수"
    ],
    "en": [
      "Suppose a holomorphic self-map \\(f\\) of the unit disk satisfies \\(f(0)=0\\). What follows?",
      "Apply Schwarz's lemma.",
      "\\(|f(z)|\\le|z|\\) and \\(|f'(0)|\\le1\\)",
      "Always \\(|f(z)|\\ge|z|\\)",
      "The map is always the identity."
    ]
  },
  "cx.mapping.equality": {
    "source": [
      "Schwarz lemma의 조건에서 |f′(0)|=1이면?",
      "등호 성립 조건은 회전이다.",
      "f(z)=cz, |c|=1",
      "f(z)=z²",
      "f(z)=0"
    ],
    "en": [
      "Under the hypotheses of Schwarz's lemma, what follows if \\(|f'(0)|=1\\)?",
      "Equality occurs for rotations.",
      "\\(f(z)=cz,\\ |c|=1\\)",
      "\\(f(z)=z^2\\)",
      "\\(f(z)=0\\)"
    ]
  },
  "cx.mapping.automorphism": {
    "source": [
      "단위원판의 자기동형사상 중 1/2를 0으로 보내는 예는?",
      "Blaschke 인자이며 역함수도 단위원판을 보존한다.",
      "(z−1/2)/(1−z/2)",
      "z−1/2",
      "z²−1/2"
    ],
    "en": [
      "Which automorphism of the unit disk sends \\(1/2\\) to zero?",
      "This is a Blaschke factor, and its inverse also preserves the unit disk.",
      "\\((z-1/2)/(1-z/2)\\)",
      "\\(z-1/2\\)",
      "\\(z^2-1/2\\)"
    ]
  },
  "cx.mapping.riemann": {
    "source": [
      "ℂ의 공집합이 아닌 단일연결 진영역은 무엇과 conformally equivalent인가?",
      "Riemann mapping theorem이다.",
      "단위원판",
      "ℂ 전체",
      "punctured disk"
    ],
    "en": [
      "Every nonempty simply connected proper domain in \\(\\mathbb C\\) is conformally equivalent to which domain?",
      "Apply the Riemann mapping theorem.",
      "The unit disk",
      "\\(\\mathbb C\\)",
      "The punctured disk"
    ]
  },
  "cx.mapping.inverse": {
    "source": [
      "holomorphic f의 점 a에서 f′(a)≠0이면?",
      "복소 역함수 정리이다.",
      "a의 충분히 작은 근방에서 holomorphic 역함수가 존재한다",
      "전체 영역에서 반드시 단사이다",
      "f는 반드시 선형이다"
    ],
    "en": [
      "Suppose \\(f\\) is holomorphic and \\(f'(a)\\ne0\\). What follows?",
      "Apply the complex inverse function theorem.",
      "A holomorphic local inverse exists near \\(a\\).",
      "The function must be injective on the entire domain.",
      "The function must be linear."
    ]
  },
  "cx.mapping.harmonic": {
    "source": [
      "실수값 harmonic 함수 u가 단일연결 평면 영역에서 주어지면?",
      "CR 방정식으로 얻는 닫힌 1-form은 exact이다.",
      "harmonic conjugate가 존재하고 상수 차이까지 유일하다",
      "항상 유계이다",
      "항상 holomorphic이다"
    ],
    "en": [
      "What is true of a real-valued harmonic function on a simply connected planar domain?",
      "The closed one-form obtained from the Cauchy–Riemann equations is exact.",
      "A harmonic conjugate exists and is unique up to an additive constant.",
      "It is always bounded.",
      "It is always holomorphic."
    ]
  },
  "cx.mapping.mean": {
    "source": [
      "닫힌 단위원판 근방에서 harmonic인 u에 대해 u(eⁱᶿ)=3+2cos θ라면 u(0)은?",
      "평균값 성질로 cos θ의 평균은 0이다."
    ],
    "en": [
      "Suppose \\(u\\) is harmonic on a neighborhood of the closed unit disk and \\(u(e^{i\\theta})=3+2\\cos\\theta\\). Find \\(u(0)\\).",
      "By the mean value property, the average of \\(\\cos\\theta\\) is zero."
    ]
  },
  "cx.mapping.disk-fixed": {
    "source": [
      "단위원판 자기동형 f가 f(0)=0이면 어떤 꼴인가?",
      "f와 f⁻¹에 Schwarz lemma를 적용하면 등호가 성립한다.",
      "f(z)=cz, |c|=1",
      "f(z)=zⁿ, n≥2",
      "f(z)=c, |c|<1"
    ],
    "en": [
      "What form must an automorphism \\(f\\) of the unit disk have if \\(f(0)=0\\)?",
      "Apply Schwarz's lemma to \\(f\\) and \\(f^{-1}\\) to obtain equality.",
      "\\(f(z)=cz,\\ |c|=1\\)",
      "\\(f(z)=z^n,\\ n\\ge2\\)",
      "\\(f(z)=c,\\ |c|<1\\)"
    ]
  },
  "cx.mapping.halfplane": {
    "source": [
      "상반평면을 단위원판으로 보내는 Möbius 변환은?",
      "Im z>0이면 |z−i|<|z+i|이며 역변환이 존재한다.",
      "(z−i)/(z+i)",
      "(z+i)/(z−i)",
      "z²"
    ],
    "en": [
      "Which Möbius transformation maps the upper half-plane onto the unit disk?",
      "If \\(\\operatorname{Im}z>0\\), then \\(|z-i|<|z+i\\), and the inverse exists.",
      "\\((z-i)/(z+i)\\)",
      "\\((z+i)/(z-i)\\)",
      "\\(z^2\\)"
    ]
  },
  "cx.mapping.harmonic-conj": {
    "source": [
      "u(x,y)=x²−y²의 조화켤레 v 중 v(0,0)=0인 것은?",
      "z²=(x²−y²)+2ixy이다.",
      "v(x,y)=2xy",
      "v(x,y)=−2xy",
      "v(x,y)=x²+y²"
    ],
    "en": [
      "Which harmonic conjugate \\(v\\) of \\(u(x,y)=x^2-y^2\\) satisfies \\(v(0,0)=0\\)?",
      "\\(z^2=(x^2-y^2)+2ixy\\).",
      "\\(v(x,y)=2xy\\)",
      "\\(v(x,y)=-2xy\\)",
      "\\(v(x,y)=x^2+y^2\\)"
    ]
  },
  "cx.mapping.open-map": {
    "source": [
      "연결 영역의 비상수 holomorphic 함수의 상은?",
      "open mapping theorem이다.",
      "열린집합이다",
      "항상 닫힌집합이다",
      "항상 ℂ 전체이다"
    ],
    "en": [
      "What is the image of a nonconstant holomorphic function on a connected domain?",
      "Apply the open mapping theorem.",
      "An open set",
      "Always a closed set",
      "Always all of \\(\\mathbb C\\)"
    ]
  },
  "at.cohomology.direction": {
    "source": [
      "연속함수 f:X→Y가 정수계수 코호몰로지에 유도하는 사상의 방향은?",
      "코호몰로지는 반변함자이다.",
      "Hⁿ(Y)→Hⁿ(X)",
      "Hⁿ(X)→Hⁿ(Y)",
      "Hₙ(Y)→Hₙ(X)"
    ],
    "en": [
      "In which direction does the map induced by a continuous map \\(f:X\\to Y\\) on integral cohomology go?",
      "Cohomology is a contravariant functor.",
      "\\(H^n(Y)\\to H^n(X)\\)",
      "\\(H^n(X)\\to H^n(Y)\\)",
      "\\(H_n(Y)\\to H_n(X)\\)"
    ]
  },
  "at.cohomology.sphere": {
    "source": [
      "S⁴의 비영 정수계수 코호몰로지 차수들의 집합을 입력하라.",
      "S⁴의 0차와 4차 호몰로지만 ℤ이고 torsion이 없어 UCT를 적용한다."
    ],
    "en": [
      "Enter the set of degrees in which the integral cohomology of \\(S^4\\) is nonzero.",
      "Only the zeroth and fourth homology groups are \\(\\mathbb Z\\). There is no torsion, so apply the universal coefficient theorem."
    ]
  },
  "at.cohomology.torus": {
    "source": [
      "T²의 0,1,2차 정수계수 코호몰로지의 자유 랭크를 순서대로 입력하라.",
      "T²의 cellular differential이 모두 0이다."
    ],
    "en": [
      "Enter the ranks of the integral cohomology groups of \\(T^2\\) in degrees 0, 1, and 2, in that order.",
      "All cellular differentials of the torus vanish."
    ]
  },
  "at.cohomology.uct": {
    "source": [
      "ℝP²의 H²(ℝP²;ℤ)는?",
      "UCT에서 Hom(H₂,ℤ)=0, Ext¹(H₁,ℤ)=ℤ/2ℤ이다.",
      "ℤ/2ℤ",
      "0",
      "ℤ"
    ],
    "en": [
      "Compute \\(H^2(\\mathbb{RP}^2;\\mathbb Z)\\).",
      "By the universal coefficient theorem, \\(\\operatorname{Hom}(H_2,\\mathbb Z)=0\\) and \\(\\operatorname{Ext}^1(H_1,\\mathbb Z)=\\mathbb Z/2\\mathbb Z\\).",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z\\)"
    ]
  },
  "at.cohomology.cup": {
    "source": [
      "코호몰로지에서 차수 p,q인 클래스의 cup product의 차수는?",
      "cup product는 차수를 더하는 곱이다.",
      "p+q",
      "pq",
      "p−q"
    ],
    "en": [
      "What is the degree of the cup product of classes of degrees \\(p,q\\)?",
      "The cup product adds degrees.",
      "\\(p+q\\)",
      "\\(pq\\)",
      "\\(p-q\\)"
    ]
  },
  "at.cohomology.graded": {
    "source": [
      "정수계수 코호몰로지에서 차수 p,q의 클래스 a,b에 대한 graded commutativity는?",
      "cup product는 graded commutative이다.",
      "a∪b=(−1)^(pq)b∪a",
      "a∪b=b∪a 항상",
      "a∪b=(−1)^(p+q)b∪a"
    ],
    "en": [
      "What is the graded commutativity identity for integral cohomology classes \\(a,b\\) of degrees \\(p,q\\), respectively?",
      "The cup product is graded commutative.",
      "\\(a\\smile b=(-1)^{pq}b\\smile a\\)",
      "Always \\(a\\smile b=b\\smile a\\)",
      "\\(a\\smile b=(-1)^{p+q}b\\smile a\\)"
    ]
  },
  "at.cohomology.odd": {
    "source": [
      "홀수 차수 정수계수 코호몰로지 클래스 a의 제곱에 대해 항상 참인 것은?",
      "graded commutativity로 a∪a=−a∪a이다. 2-torsion이 있으면 제곱이 비영일 수 있다.",
      "2(a∪a)=0",
      "a∪a=0 항상",
      "a∪a는 무한 위수이다 항상"
    ],
    "en": [
      "What is always true of the square of an odd-degree integral cohomology class \\(a\\)?",
      "Graded commutativity gives \\(a\\smile a=-a\\smile a\\). The square may be nonzero in the presence of 2-torsion.",
      "\\(2(a\\smile a)=0\\)",
      "Always \\(a\\smile a=0\\)",
      "The square always has infinite order."
    ]
  },
  "at.cohomology.rp": {
    "source": [
      "ℝP⁴의 F₂ 계수 코호몰로지가 비영인 차수 집합은?",
      "H*(ℝP⁴;F₂)≅F₂[x]/(x⁵), deg x=1이다."
    ],
    "en": [
      "Enter the set of degrees in which the cohomology of \\(\\mathbb{RP}^4\\) with \\(\\mathbb F_2\\) coefficients is nonzero.",
      "\\(H^*(\\mathbb{RP}^4;\\mathbb F_2)\\cong \\mathbb F_2[x]/(x^5)\\), where \\(\\deg x=1\\)."
    ]
  },
  "at.cohomology.naturality": {
    "source": [
      "연속함수 f:X→Y와 코호몰로지 클래스 a,b∈H*(Y)에 대해?",
      "cup product의 자연성이다.",
      "f*(a∪b)=f*(a)∪f*(b)",
      "f*는 cup product를 항상 0으로 보낸다",
      "f*(a∪b)=f*(a)+f*(b)"
    ],
    "en": [
      "Given a continuous map \\(f:X\\to Y\\) and classes \\(a,b\\in H^*(Y)\\), which identity holds?",
      "This is naturality of the cup product.",
      "\\(f^*(a\\smile b)=f^*(a)\\smile f^*(b)\\)",
      "The pullback always sends cup products to zero.",
      "\\(f^*(a\\smile b)=f^*(a)+f^*(b)\\)"
    ]
  },
  "at.cohomology.cp": {
    "source": [
      "ℂP³에서 차수 2 생성원 x의 최대 비영 거듭제곱의 지수를 입력하라.",
      "H*(ℂP³;ℤ)≅ℤ[x]/(x⁴), deg x=2이다."
    ],
    "en": [
      "For a degree-two generator \\(x\\) of the integral cohomology of \\(\\mathbb{CP}^3\\), enter the largest exponent for which its power is nonzero.",
      "\\(H^*(\\mathbb{CP}^3;\\mathbb Z)\\cong \\mathbb Z[x]/(x^4)\\), where \\(\\deg x=2\\)."
    ]
  },
  "at.cohomology.rp1": {
    "source": [
      "H¹(ℝP²;ℤ)는?",
      "UCT에서 Hom(ℤ/2,ℤ)=0이고 Ext(H₀,ℤ)=0이다.",
      "0",
      "ℤ/2",
      "ℤ"
    ],
    "en": [
      "Compute \\(H^1(\\mathbb{RP}^2;\\mathbb Z)\\).",
      "In the universal coefficient theorem, \\(\\operatorname{Hom}(\\mathbb Z/2\\mathbb Z,\\mathbb Z)=0\\) and \\(\\operatorname{Ext}(H_0,\\mathbb Z)=0\\).",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "at.cohomology.cp-ring": {
    "source": [
      "ℂP⁴에서 generator x∈H²의 x³가 속하는 cohomological degree는?",
      "cup product degree를 더한다."
    ],
    "en": [
      "For a generator \\(x\\in H^2\\) of the cohomology of \\(\\mathbb{CP}^4\\), what is the cohomological degree of \\(x^3\\)?",
      "Degrees add under the cup product."
    ]
  },
  "at.cohomology.wedge2": {
    "source": [
      "S²∨S²의 H²(−;ℤ)의 자유 랭크는?",
      "reduced cohomology의 직합이다."
    ],
    "en": [
      "What is the rank of \\(H^2(S^2\\vee S^2;\\mathbb Z)\\)?",
      "Use the direct sum of reduced cohomology groups."
    ]
  },
  "at.cohomology.rp-square": {
    "source": [
      "ℝP⁵의 mod 2 generator t∈H¹에서 t⁶의 값은?",
      "ring은 F₂[t]/(t⁶)이다.",
      "0",
      "degree 6의 비영 생성원",
      "1"
    ],
    "en": [
      "For the mod-2 generator \\(t\\in H^1\\) of \\(\\mathbb{RP}^5\\), what is \\(t^6\\)?",
      "The cohomology ring is \\(\\mathbb F_2[t]/(t^6)\\).",
      "0",
      "A nonzero generator in degree six",
      "1"
    ]
  },
  "at.cohomology.sphere-degree": {
    "source": [
      "degree −4인 f:S²→S²의 H²(−;ℤ) pullback은 몇 배 사상인가?",
      "degree를 곱한다."
    ],
    "en": [
      "By what integer does the pullback on \\(H^2(-;\\mathbb Z)\\) induced by a map \\(f:S^2\\to S^2\\) of degree −4 multiply?",
      "The induced map is multiplication by the degree."
    ]
  },
  "at.cellular.cellular": {
    "source": [
      "CW 복합체의 cellular chain group Cₙ(X;ℤ)는?",
      "Cₙ=Hₙ(Xⁿ,Xⁿ⁻¹;ℤ)이다.",
      "n-cell들을 기저로 하는 자유 아벨군",
      "항상 ℤ",
      "항상 유한 아벨군"
    ],
    "en": [
      "What is the cellular chain group \\(C_n(X;\\mathbb Z)\\) of a CW complex?",
      "By definition, \\(C_n=H_n(X^n,X^{n-1};\\mathbb Z)\\).",
      "The free abelian group with basis the n-cells",
      "Always \\(\\mathbb Z\\)",
      "Always a finite abelian group"
    ]
  },
  "at.cellular.euler": {
    "source": [
      "유한 CW 복합체의 0,1,2-cell 수가 각각 2,5,3이고 고차 cell은 없다. Euler characteristic은?",
      "교대합 2−5+3=0이다."
    ],
    "en": [
      "A finite CW complex has 2 zero-cells, 5 one-cells, and 3 two-cells, with no higher-dimensional cells. Find its Euler characteristic.",
      "The alternating sum is \\(2-5+3=0\\)."
    ]
  },
  "at.cellular.moore": {
    "source": [
      "S²에 degree 4 사상으로 3-cell을 붙인 공간의 비영 reduced integral homology는?",
      "cellular differential ∂₃:ℤ→ℤ는 4배 사상이다.",
      "차수 2에서 ℤ/4ℤ",
      "차수 3에서 ℤ/4ℤ",
      "차수 2에서 ℤ"
    ],
    "en": [
      "What is the nonzero reduced integral homology of the space obtained by attaching a 3-cell to \\(S^2\\) by a map of degree four?",
      "The cellular differential \\(\\partial_3:\\mathbb Z\\to \\mathbb Z\\) is multiplication by four.",
      "\\(\\mathbb Z/4\\mathbb Z\\) in degree two",
      "\\(\\mathbb Z/4\\mathbb Z\\) in degree three",
      "\\(\\mathbb Z\\) in degree two"
    ]
  },
  "at.cellular.wedge": {
    "source": [
      "S²∨S³의 비영 정수계수 호몰로지 차수 집합은?",
      "각 구면의 reduced homology를 직합하고 H₀=ℤ이다."
    ],
    "en": [
      "Enter the set of degrees in which the integral homology of \\(S^2\\vee S^3\\) is nonzero.",
      "Take the direct sum of the reduced homology groups of the spheres; \\(H_0=\\mathbb Z\\)."
    ]
  },
  "at.cellular.graph": {
    "source": [
      "연결된 유한 그래프에서 꼭짓점 8개, 변 13개일 때 H₁의 자유 랭크는?",
      "χ=8−13=−5=1−rank H₁이다."
    ],
    "en": [
      "A connected finite graph has 8 vertices and 13 edges. Find the rank of \\(H_1\\).",
      "\\(\\chi=8-13=-5=1-\\operatorname{rank}H_1\\)."
    ]
  },
  "at.cellular.rp-boundary": {
    "source": [
      "표준 CW 구조 ℝP⁴에서 정수계수 cellular differential ∂₄의 절댓값은?",
      "실사영공간의 cellular differential은 짝수 차수에서 2배, 홀수 차수에서 0이다."
    ],
    "en": [
      "What is the absolute value of the integral cellular differential \\(\\partial_4\\) in the standard CW structure on \\(\\mathbb{RP}^4\\)?",
      "The cellular differential of real projective space is multiplication by two in positive even degrees and zero in odd degrees."
    ]
  },
  "at.cellular.pair": {
    "source": [
      "H₂(D²,S¹;ℤ)는?",
      "pair의 long exact sequence에서 H₂(D²,S¹)≅H₁(S¹)이다.",
      "ℤ",
      "0",
      "ℤ/2ℤ"
    ],
    "en": [
      "Compute \\(H_2(D^2,S^1;\\mathbb Z)\\).",
      "The long exact sequence of the pair gives \\(H_2(D^2,S^1)\\cong H_1(S^1)\\).",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "at.cellular.torsion": {
    "source": [
      "한 0-cell, 한 1-cell, 그리고 degree 6으로 부착한 한 2-cell을 가진 CW 복합체에서 H₀,H₁,H₂의 자유 랭크를 순서대로 입력하라.",
      "H₀=ℤ, H₁=ℤ/6ℤ, H₂=0이다."
    ],
    "en": [
      "A CW complex has one 0-cell, one 1-cell, and one 2-cell attached by a degree-six map. Enter the ranks of \\(H_0,H_1,H_2\\) in order.",
      "\\(H_0=\\mathbb Z,\\ H_1=\\mathbb Z/6\\mathbb Z,\\ H_2=0\\)."
    ]
  },
  "at.cellular.vanish": {
    "source": [
      "차원 d인 CW 복합체의 n>d인 정수계수 호몰로지는?",
      "해당 차수의 cellular chain group이 0이다.",
      "0",
      "항상 ℤ",
      "항상 무한 순환군"
    ],
    "en": [
      "What is the integral homology in degree \\(n>d\\) of a CW complex of dimension \\(d\\)?",
      "The cellular chain group in that degree is zero.",
      "0",
      "Always \\(\\mathbb Z\\)",
      "Always an infinite cyclic group"
    ]
  },
  "at.cellular.cp": {
    "source": [
      "ℂP²의 표준 CW 구조에서 cell이 있는 차수들의 집합은?",
      "복소사영공간은 각 짝수 차수에 cell 하나씩을 가진다."
    ],
    "en": [
      "Enter the set of dimensions in which the standard CW structure of \\(\\mathbb{CP}^2\\) has cells.",
      "Complex projective space has one cell in each even dimension from zero through its real dimension."
    ]
  },
  "at.cellular.rp5": {
    "source": [
      "표준 CW structure ℝP⁵의 정수계수 cellular differential ∂₅의 절댓값은?",
      "홀수 차수 differential은 0이다."
    ],
    "en": [
      "What is the absolute value of the integral cellular differential \\(\\partial_5\\) in the standard CW structure of \\(\\mathbb{RP}^5\\)?",
      "The differential in odd degrees is zero."
    ]
  },
  "at.cellular.cells3": {
    "source": [
      "ℂP³의 표준 CW structure에서 cell 총 개수는?",
      "차수 0,2,4,6에 하나씩이다."
    ],
    "en": [
      "How many cells are in the standard CW structure of \\(\\mathbb{CP}^3\\)?",
      "There is one cell in each of dimensions 0, 2, 4, and 6."
    ]
  },
  "at.cellular.moore2": {
    "source": [
      "S³에 degree 9 map으로 4-cell을 붙인 공간의 H₃(−;ℤ)의 위수는?",
      "cellular differential이 9배이다."
    ],
    "en": [
      "A 4-cell is attached to \\(S^3\\) by a map of degree nine. What is the order of the resulting space's third integral homology group?",
      "The cellular differential is multiplication by nine."
    ]
  },
  "at.cellular.chi": {
    "source": [
      "finite CW complex의 cell counts가 c₀=1,c₁=2,c₂=4,c₃=1이고 나머지 0이면 χ는?",
      "1−2+4−1=2이다."
    ],
    "en": [
      "A finite CW complex has cell counts \\(c_0=1,c_1=2,c_2=4,c_3=1\\) and no other cells. Find \\(\\chi\\).",
      "\\(1-2+4-1=2\\)."
    ]
  },
  "at.cellular.bouquet": {
    "source": [
      "한 vertex와 5개의 loop edges로 된 CW complex의 H₁ 자유 랭크는?",
      "모든 loop의 boundary는 0이다."
    ],
    "en": [
      "Find the rank of \\(H_1\\) of a CW complex consisting of one vertex and five loop edges.",
      "The boundary of each loop edge is zero."
    ]
  },
  "nt.divisibility.bezout": {
    "source": [
      "정수 a,b가 동시에 0이 아닐 때 gcd(a,b)=d이면?",
      "Bézout 항등식이다.",
      "d=ax+by인 정수 x,y가 존재한다",
      "d=ab이다",
      "d=a+b이다"
    ],
    "en": [
      "Let \\(a,b\\) be integers, not both zero, with \\(\\gcd(a,b)=d\\). What follows?",
      "This is Bézout's identity.",
      "There exist integers \\(x,y\\) such that \\(d=ax+by\\).",
      "\\(d=ab\\)",
      "\\(d=a+b\\)"
    ]
  },
  "nt.divisibility.euclid": {
    "source": [
      "gcd(252,198)을 입력하라.",
      "252=198+54, 198=3·54+36, 54=36+18이다."
    ],
    "en": [
      "Compute \\(\\gcd(252,198)\\).",
      "\\(252=198+54,\\quad198=3\\cdot54+36,\\quad54=36+18\\)."
    ]
  },
  "nt.divisibility.lemma": {
    "source": [
      "소수 p가 정수 ab를 나누면?",
      "Euclid 보조정리이다.",
      "p∣a 또는 p∣b",
      "p∣a와 p∣b 모두",
      "p∣a+b 항상"
    ],
    "en": [
      "If a prime \\(p\\) divides the product of integers \\(ab\\), what follows?",
      "This is Euclid's lemma.",
      "\\(p\\mid a\\) or \\(p\\mid b\\)",
      "Both \\(p\\mid a\\) and \\(p\\mid b\\)",
      "Always \\(p\\mid a+b\\)"
    ]
  },
  "nt.divisibility.linear": {
    "source": [
      "14x+21y=10에 정수해가 존재하는가?",
      "gcd(14,21)=7이 10을 나누지 않는다.",
      "존재하지 않는다",
      "유일하게 존재한다",
      "무한히 많다"
    ],
    "en": [
      "Does \\(14x+21y=10\\) have an integer solution?",
      "\\(\\gcd(14,21)=7\\) does not divide 10.",
      "No solution exists.",
      "There is exactly one solution.",
      "There are infinitely many solutions."
    ]
  },
  "nt.divisibility.lcm": {
    "source": [
      "양의 정수 a,b의 gcd가 6이고 lcm이 180이면 ab는?",
      "gcd(a,b)lcm(a,b)=ab이다."
    ],
    "en": [
      "If positive integers \\(a,b\\) have greatest common divisor 6 and least common multiple 180, find \\(ab\\).",
      "\\(\\gcd(a,b)\\operatorname{lcm}(a,b)=ab\\)."
    ]
  },
  "nt.divisibility.valuation": {
    "source": [
      "100!의 소인수 5의 지수를 입력하라.",
      "Legendre 공식으로 ⌊100/5⌋+⌊100/25⌋=24이다."
    ],
    "en": [
      "Find the exponent of 5 in the prime factorization of \\(100!\\).",
      "Legendre's formula gives \\(\\lfloor100/5\\rfloor+\\lfloor100/25\\rfloor=24\\)."
    ]
  },
  "nt.divisibility.prime": {
    "source": [
      "소수 p>3에 대해 가능한 mod 6 나머지의 집합은?",
      "2와 3의 배수인 나머지 0,2,3,4를 제외한다."
    ],
    "en": [
      "Enter the set of possible residues modulo 6 of primes \\(p>3\\).",
      "Exclude residues 0, 2, 3, and 4, which are divisible by 2 or 3."
    ]
  },
  "nt.divisibility.unique": {
    "source": [
      "정수 n>1의 소인수분해에 관한 산술의 기본정리는?",
      "존재성과 유일성을 보장한다.",
      "인수의 순서를 제외하면 유일하다",
      "모든 소인수는 서로 달라야 한다",
      "모든 지수는 1이다"
    ],
    "en": [
      "What does the fundamental theorem of arithmetic say about the prime factorization of an integer \\(n>1\\)?",
      "It guarantees existence and uniqueness.",
      "It is unique up to the order of the factors.",
      "All prime factors must be distinct.",
      "All exponents are one."
    ]
  },
  "nt.congruence.inverse": {
    "source": [
      "mod 17에서 5의 곱셈 역원의 최소 비음 대표는?",
      "5·7=35≡1 mod 17이다."
    ],
    "en": [
      "Find the least nonnegative representative of the multiplicative inverse of 5 modulo 17.",
      "\\(5\\cdot7=35\\equiv1\\pmod{17}\\)."
    ]
  },
  "nt.congruence.linear": {
    "source": [
      "0≤x<12인 정수 중 8x≡4 (mod 12)의 해 집합은?",
      "2x≡1 mod 3이므로 x≡2 mod 3이다."
    ],
    "en": [
      "Enter the set of integers \\(0\\le x<12\\) satisfying \\(8x\\equiv4\\pmod{12}\\).",
      "\\(2x\\equiv1\\pmod3\\), so \\(x\\equiv2\\pmod3\\)."
    ]
  },
  "nt.congruence.crt": {
    "source": [
      "x≡2 (mod 3), x≡3 (mod 5)를 만족하는 최소 비음 정수는?",
      "8은 두 합동을 만족하며 mod 15에서 유일하다."
    ],
    "en": [
      "Find the least nonnegative integer satisfying \\(x\\equiv2\\pmod3\\) and \\(x\\equiv3\\pmod5\\).",
      "The integer 8 satisfies both congruences and is unique modulo 15."
    ]
  },
  "nt.congruence.exist": {
    "source": [
      "ax≡b (mod n), n>0의 정수해 존재 조건은?",
      "ax+ny=b인 정수해의 존재 조건이다.",
      "gcd(a,n)∣b",
      "n∣a 항상",
      "gcd(a,b)=1 항상"
    ],
    "en": [
      "For \\(n>0\\), when does \\(ax\\equiv b\\pmod n\\) have an integer solution?",
      "Use the solvability criterion for \\(ax+ny=b\\).",
      "\\(\\gcd(a,n)\\mid b\\)",
      "Always \\(n\\mid a\\)",
      "Always \\(\\gcd(a,b)=1\\)"
    ]
  },
  "nt.congruence.cancel": {
    "source": [
      "6x≡6y (mod 15)이면 반드시?",
      "5∣2(x−y)이므로 5∣x−y이다.",
      "x≡y (mod 5)",
      "x≡y (mod 15)",
      "x≡y (mod 2)"
    ],
    "en": [
      "If \\(6x\\equiv6y\\pmod{15}\\), what must hold?",
      "\\(5\\mid2(x-y)\\), hence \\(5\\mid x-y\\).",
      "\\(x\\equiv y\\pmod5\\)",
      "\\(x\\equiv y\\pmod{15}\\)",
      "\\(x\\equiv y\\pmod2\\)"
    ]
  },
  "nt.congruence.square": {
    "source": [
      "0≤x<8에서 x²≡1 (mod 8)의 해 집합은?",
      "홀수의 제곱은 mod 8에서 1이고 짝수의 제곱은 0 또는 4이다."
    ],
    "en": [
      "Enter the set of integers \\(0\\le x<8\\) satisfying \\(x^2\\equiv1\\pmod8\\).",
      "Odd squares are congruent to 1 modulo 8, while even squares are congruent to 0 or 4."
    ]
  },
  "nt.congruence.noncoprime": {
    "source": [
      "x≡1 (mod 6), x≡3 (mod 4)의 최소 비음 해는?",
      "mod 2에서 일치하고 7이 해이며 mod 12에서 유일하다."
    ],
    "en": [
      "Find the least nonnegative solution to \\(x\\equiv1\\pmod6\\) and \\(x\\equiv3\\pmod4\\).",
      "The congruences agree modulo 2. The integer 7 is a solution, unique modulo 12."
    ]
  },
  "nt.congruence.units": {
    "source": [
      "ℤ/nℤ (n≥2)에서 [a]가 가역일 필요충분조건은?",
      "Bézout 항등식이 역원을 제공한다.",
      "gcd(a,n)=1",
      "a가 소수이다",
      "a가 n의 약수이다"
    ],
    "en": [
      "For \\(n\\ge2\\), when is \\([a]\\) a unit in \\(\\mathbb Z/n\\mathbb Z\\)?",
      "Bézout's identity provides the inverse.",
      "\\(\\gcd(a,n)=1\\)",
      "\\(a\\) is prime.",
      "\\(a\\) divides \\(n\\)."
    ]
  },
  "nt.congruence.crt3": {
    "source": [
      "x≡1 mod 2,x≡2 mod 3,x≡3 mod 5인 최소 비음 정수는?",
      "x≡8 mod 15이고 홀수인 최소 대표는 23이다."
    ],
    "en": [
      "Find the least nonnegative integer satisfying \\(x\\equiv1\\pmod2,\\ x\\equiv2\\pmod3,\\ x\\equiv3\\pmod5\\).",
      "\\(x\\equiv8\\pmod{15}\\), and the least nonnegative odd representative is 23."
    ]
  },
  "nt.congruence.none": {
    "source": [
      "6x≡5 mod 9의 서로 다른 mod 9 해 개수는?",
      "gcd(6,9)=3이 5를 나누지 않는다."
    ],
    "en": [
      "How many distinct solutions modulo 9 does \\(6x\\equiv5\\pmod9\\) have?",
      "\\(\\gcd(6,9)=3\\) does not divide 5."
    ]
  },
  "nt.congruence.order": {
    "source": [
      "2의 mod 9 곱셈 위수는?",
      "2³≡−1,2⁶≡1이다."
    ],
    "en": [
      "Find the multiplicative order of 2 modulo 9.",
      "\\(2^3\\equiv-1,\\quad2^6\\equiv1\\pmod9\\)."
    ]
  },
  "nt.congruence.inverse2": {
    "source": [
      "mod 26에서 7의 곱셈 역원의 최소 비음 대표는?",
      "7·15≡1이다."
    ],
    "en": [
      "Find the least nonnegative representative of the multiplicative inverse of 7 modulo 26.",
      "\\(7\\cdot15\\equiv1\\pmod{26}\\)."
    ]
  },
  "nt.congruence.square3": {
    "source": [
      "0≤x<15에서 x²≡1 mod 15인 정수들의 집합은?",
      "mod 3,5의 ±1을 CRT로 결합한다."
    ],
    "en": [
      "Enter the set of integers \\(0\\le x<15\\) satisfying \\(x^2\\equiv1\\pmod{15}\\).",
      "Combine the residues \\(\\pm1\\) modulo 3 and 5 using the Chinese remainder theorem."
    ]
  },
  "nt.fermat.theorem": {
    "source": [
      "소수 p와 p∤a인 정수 a에 대해 Fermat 소정리는?",
      "Fₚ의 곱셈군 위수 p−1에 Lagrange 정리를 적용한다.",
      "a^(p−1)≡1 (mod p)",
      "a^p≡1 (mod p) 항상",
      "a^(p−1)≡0 (mod p)"
    ],
    "en": [
      "For a prime \\(p\\) and an integer \\(a\\) with \\(p\\nmid a\\), what does Fermat's little theorem state?",
      "Apply Lagrange's theorem to the multiplicative group of \\(\\mathbb F_p\\), of order \\(p-1\\).",
      "\\(a^{p-1}\\equiv1\\pmod p\\)",
      "Always \\(a^p\\equiv1\\pmod p\\)",
      "\\(a^{p-1}\\equiv0\\pmod p\\)"
    ]
  },
  "nt.fermat.power": {
    "source": [
      "2¹⁰⁰의 mod 7 최소 비음 나머지는?",
      "2³≡1이며 100≡1 mod 3이다."
    ],
    "en": [
      "Find the least nonnegative residue of \\(2^{100}\\) modulo 7.",
      "\\(2^3\\equiv1\\pmod7\\) and \\(100\\equiv1\\pmod3\\)."
    ]
  },
  "nt.fermat.wilson": {
    "source": [
      "10!의 mod 11 최소 비음 나머지는?",
      "Wilson 정리에 의해 10!≡−1 mod 11이다."
    ],
    "en": [
      "Find the least nonnegative residue of \\(10!\\) modulo 11.",
      "Wilson's theorem gives \\(10!\\equiv-1\\pmod{11}\\)."
    ]
  },
  "nt.fermat.converse": {
    "source": [
      "2^(n−1)≡1 (mod n), n>2이면 n은 반드시 소수인가?",
      "341=11·31이고 2¹⁰−1=3·341이다.",
      "아니다: n=341이 반례이다",
      "그렇다",
      "짝수일 때만 그렇다"
    ],
    "en": [
      "If \\(2^{n-1}\\equiv1\\pmod n\\) and \\(n>2\\), must \\(n\\) be prime?",
      "\\(341=11\\cdot31\\) and \\(2^{10}-1=3\\cdot341\\).",
      "No; 341 is a counterexample.",
      "Yes.",
      "Only when n is even."
    ]
  },
  "nt.fermat.all": {
    "source": [
      "소수 p와 임의의 정수 a에 대해 항상 성립하는 합동식은?",
      "p∣a인 경우도 포함하는 Fermat 소정리이다.",
      "a^p≡a (mod p)",
      "a^(p−1)≡1 (mod p) 항상",
      "a^p≡0 (mod p) 항상"
    ],
    "en": [
      "Which congruence holds for every prime \\(p\\) and every integer \\(a\\)?",
      "This form of Fermat's little theorem also includes the case \\(p\\mid a\\).",
      "\\(a^p\\equiv a\\pmod p\\)",
      "Always \\(a^{p-1}\\equiv1\\pmod p\\)",
      "Always \\(a^p\\equiv0\\pmod p\\)"
    ]
  },
  "nt.fermat.inverse": {
    "source": [
      "p∤a인 a의 mod p 역원으로 사용할 수 있는 것은?",
      "a·a^(p−2)≡1이다.",
      "a^(p−2)",
      "a^p 항상",
      "a^(p−1) 항상"
    ],
    "en": [
      "If \\(p\\nmid a\\) for a prime \\(p\\), which expression gives an inverse of \\(a\\) modulo \\(p\\)?",
      "\\(a\\cdot a^{p-2}\\equiv1\\pmod p\\).",
      "\\(a^{p-2}\\)",
      "Always \\(a^p\\)",
      "Always \\(a^{p-1}\\)"
    ]
  },
  "nt.fermat.order": {
    "source": [
      "mod 13에서 가역원 a의 곱셈 위수로 불가능한 것은?",
      "위수는 12의 약수이다.",
      "5",
      "4",
      "6"
    ],
    "en": [
      "Which of the following cannot be the multiplicative order of a unit modulo 13?",
      "The order divides 12.",
      "5",
      "4",
      "6"
    ]
  },
  "nt.fermat.self": {
    "source": [
      "소수 p>2일 때 Fₚ의 단위원 중 자기 자신의 역원인 것은?",
      "x²=1은 (x−1)(x+1)=0과 동치이다.",
      "1과 −1",
      "1만",
      "모든 단위원"
    ],
    "en": [
      "For a prime \\(p>2\\), which units in \\(\\mathbb F_p\\) are their own inverses?",
      "\\(x^2=1\\) is equivalent to \\((x-1)(x+1)=0\\).",
      "\\(1\\) and \\(-1\\)",
      "Only 1",
      "All units"
    ]
  },
  "nt.functions.phi": {
    "source": [
      "Euler totient φ(72)는?",
      "72=2³·3²이고 72(1−1/2)(1−1/3)=24이다."
    ],
    "en": [
      "Compute Euler's totient \\(\\varphi(72)\\).",
      "\\(72=2^3\\cdot3^2\\) and \\(72(1-1/2)(1-1/3)=24\\)."
    ]
  },
  "nt.functions.mobius": {
    "source": [
      "Möbius 함수 μ(30)의 값은?",
      "30은 서로 다른 세 소수의 곱이다."
    ],
    "en": [
      "Compute the Möbius function \\(\\mu(30)\\).",
      "The integer 30 is a product of three distinct primes."
    ]
  },
  "nt.functions.mobius-zero": {
    "source": [
      "Möbius 함수 μ(12)의 값은?",
      "12는 2²의 배수이다."
    ],
    "en": [
      "Compute \\(\\mu(12)\\).",
      "The integer 12 is divisible by \\(2^2\\)."
    ]
  },
  "nt.functions.divisors": {
    "source": [
      "360의 양의 약수 개수는?",
      "360=2³·3²·5이므로 (3+1)(2+1)(1+1)=24이다."
    ],
    "en": [
      "How many positive divisors does 360 have?",
      "\\(360=2^3\\cdot3^2\\cdot5\\), so \\((3+1)(2+1)(1+1)=24\\)."
    ]
  },
  "nt.functions.sigma": {
    "source": [
      "28의 양의 약수의 합은?",
      "(1+2+4)(1+7)=56이다."
    ],
    "en": [
      "Find the sum of the positive divisors of 28.",
      "\\((1+2+4)(1+7)=56\\)."
    ]
  },
  "nt.functions.multiplicative": {
    "source": [
      "산술함수 f가 multiplicative라는 조건은?",
      "서로소인 인수에 대해 곱셈성을 요구한다.",
      "f(1)=1이고 gcd(m,n)=1이면 f(mn)=f(m)f(n)",
      "모든 m,n에서 f(m+n)=f(m)+f(n)",
      "모든 n에서 f(n)=1"
    ],
    "en": [
      "What does it mean for an arithmetic function \\(f\\) to be multiplicative?",
      "Multiplicativity is required for coprime factors.",
      "\\(f(1)=1\\) and \\(f(mn)=f(m)f(n)\\) whenever \\(\\gcd(m,n)=1\\)",
      "\\(f(m+n)=f(m)+f(n)\\) for all m,n",
      "\\(f(n)=1\\) for all n"
    ]
  },
  "nt.functions.sumphi": {
    "source": [
      "Σ_(d∣18) φ(d)의 값은?",
      "C₁₈의 원소들을 위수별로 분류하면 된다."
    ],
    "en": [
      "Compute \\(\\sum_{d\\mid18}\\varphi(d)\\).",
      "Classify the elements of the cyclic group \\(C_{18}\\) by their orders."
    ]
  },
  "nt.functions.euler": {
    "source": [
      "n≥2, gcd(a,n)=1일 때 Euler 정리는?",
      "단위원군의 위수는 φ(n)이다.",
      "a^φ(n)≡1 (mod n)",
      "a^n≡1 (mod n) 항상",
      "a^φ(n)≡0 (mod n)"
    ],
    "en": [
      "For \\(n\\ge2\\) and \\(\\gcd(a,n)=1\\), what does Euler's theorem state?",
      "The group of units has order \\(\\varphi(n)\\).",
      "\\(a^{\\varphi(n)}\\equiv1\\pmod n\\)",
      "Always \\(a^n\\equiv1\\pmod n\\)",
      "\\(a^{\\varphi(n)}\\equiv0\\pmod n\\)"
    ]
  },
  "nt.functions.phi-primepower": {
    "source": [
      "φ(125)의 값은?",
      "125−25=100이다."
    ],
    "en": [
      "Compute \\(\\varphi(125)\\).",
      "\\(125-25=100\\)."
    ]
  },
  "nt.functions.dirichlet": {
    "source": [
      "Dirichlet convolution (μ*1)(n)의 값은 n>1에서?",
      "Möbius inversion identity이다."
    ],
    "en": [
      "What is the Dirichlet convolution \\((\\mu*1)(n)\\) for \\(n>1\\)?",
      "This is the Möbius inversion identity."
    ]
  },
  "nt.functions.divisor-sum": {
    "source": [
      "소수 p=3에서 σ(3⁴)의 값은?",
      "1+3+9+27+81=121이다."
    ],
    "en": [
      "Compute the divisor sum \\(\\sigma(3^4)\\).",
      "\\(1+3+9+27+81=121\\)."
    ]
  },
  "nt.functions.tau": {
    "source": [
      "양의 완전제곱수의 양의 약수 개수는 항상?",
      "√n만 짝이 없다.",
      "홀수",
      "짝수",
      "소수"
    ],
    "en": [
      "What is always true of the number of positive divisors of a positive perfect square?",
      "Only the divisor \\(\\sqrt n\\) is unpaired.",
      "It is odd.",
      "It is even.",
      "It is prime."
    ]
  },
  "nt.functions.mobius-inv": {
    "source": [
      "F(n)=Σ_(d∣n)f(d)일 때 Möbius inversion 식은?",
      "μ*1=ε이다.",
      "f(n)=Σ_(d∣n)μ(d)F(n/d)",
      "f(n)=Σ_(d∣n)F(d) 항상",
      "f(n)=μ(n)F(n) 항상"
    ],
    "en": [
      "If \\(F(n)=\\sum_{d\\mid n}f(d)\\), what is the Möbius inversion formula?",
      "\\(\\mu*1=\\varepsilon\\).",
      "\\(f(n)=\\sum_{d\\mid n}\\mu(d)F(n/d)\\)",
      "Always \\(f(n)=\\sum_{d\\mid n}F(d)\\)",
      "Always \\(f(n)=\\mu(n)F(n)\\)"
    ]
  }
});
