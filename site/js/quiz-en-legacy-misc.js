// English presentation for earlier smaller fields questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ag.projective.chart": {
    "source": [
      "ℙⁿ의 standard affine open x_i≠0는?",
      "x_i로 나누어 x_i=1로 정규화한다.",
      "𝔸ⁿ와 동형",
      "𝔸^(n+1)와 동형",
      "한 점"
    ],
    "en": [
      "What is the standard affine open \\(x_i\\ne0\\) in \\(\\mathbb P^n\\)?",
      "Divide by \\(x_i\\) to normalize it to \\(1\\).",
      "Isomorphic to \\(\\mathbb A^n\\).",
      "Isomorphic to \\(\\mathbb A^{n+1}\\).",
      "A single point."
    ]
  },
  "ag.projective.equiv": {
    "source": [
      "ℙ²(k)에서 [1:2:3]과 [2:4:6]은? (char k=0)",
      "두 좌표는 비영 scalar 2로 비례한다.",
      "같은 점",
      "서로 다른 점",
      "둘 다 정의되지 않음"
    ],
    "en": [
      "How are \\([1:2:3]\\) and \\([2:4:6]\\) related in \\(\\mathbb P^2(k)\\) when \\(\\operatorname{char}k=0\\)?",
      "The coordinates are proportional by the nonzero scalar \\(2\\).",
      "The same point.",
      "Distinct points.",
      "Neither is defined."
    ]
  },
  "ag.projective.finite": {
    "source": [
      "ℙ²(F₂)의 F₂-rational point 개수는?",
      "(2³−1)/(2−1)=7이다."
    ],
    "en": [
      "How many \\(\\mathbb F_2\\)-rational points does \\(\\mathbb P^2(\\mathbb F_2)\\) have?",
      "\\((2^3-1)/(2-1)=7\\)."
    ]
  },
  "ag.projective.finite3": {
    "source": [
      "ℙ¹(F₅)의 F₅-rational point 개수는?",
      "(5²−1)/(5−1)=6이다."
    ],
    "en": [
      "How many \\(\\mathbb F_5\\)-rational points does \\(\\mathbb P^1(\\mathbb F_5)\\) have?",
      "\\((5^2-1)/(5-1)=6\\)."
    ]
  },
  "ag.projective.homogeneous": {
    "source": [
      "projective zero locus를 정의하는 다항식에 필요한 조건은?",
      "대표 좌표를 scaling해도 zero 여부가 유지된다.",
      "homogeneous",
      "반드시 linear",
      "반드시 monic"
    ],
    "en": [
      "What condition is required of polynomials defining a projective zero locus?",
      "Rescaling representative coordinates preserves whether they vanish.",
      "Homogeneous.",
      "Necessarily linear.",
      "Necessarily monic."
    ]
  },
  "ag.projective.intersect": {
    "source": [
      "ℙ²(k)에서 서로 다른 두 projective line의 교점 개수는?",
      "k³의 서로 다른 2차원 부분공간의 교집합 차원은 1이다."
    ],
    "en": [
      "How many intersection points do two distinct projective lines in \\(\\mathbb P^2(k)\\) have?",
      "Two distinct two-dimensional subspaces of \\(k^3\\) intersect in a one-dimensional subspace."
    ]
  },
  "ag.projective.line": {
    "source": [
      "ℙ²의 projective line dimension은?",
      "하나의 독립 homogeneous linear equation이다."
    ],
    "en": [
      "What is the dimension of a projective line in \\(\\mathbb P^2\\)?",
      "It is defined by one independent homogeneous linear equation."
    ]
  },
  "ag.projective.points": {
    "source": [
      "projective space ℙⁿ(k)의 점은?",
      "비영 벡터를 scalar multiplication으로 식별한다.",
      "k^(n+1)의 1차원 부분공간",
      "kⁿ의 모든 벡터",
      "k^(n+1)의 모든 벡터"
    ],
    "en": [
      "What are the points of projective space \\(\\mathbb P^n(k)\\)?",
      "Identify nonzero vectors under nonzero scalar multiplication.",
      "One-dimensional subspaces of \\(k^{n+1}\\).",
      "All vectors in \\(k^n\\).",
      "All vectors in \\(k^{n+1}\\)."
    ]
  },
  "ant.integer.closure": {
    "source": [
      "algebraic integers의 합과 곱은?",
      "integral closure는 ring이다.",
      "다시 algebraic integers",
      "합만 항상 integral",
      "곱만 항상 integral"
    ],
    "en": [
      "What is true of sums and products of algebraic integers?",
      "The integral closure is a ring.",
      "They are again algebraic integers.",
      "Only sums are always integral.",
      "Only products are always integral."
    ]
  },
  "ant.integer.definition": {
    "source": [
      "algebraic integer의 정의는?",
      "integrality over ℤ이다.",
      "ℤ 계수 monic polynomial의 근",
      "ℚ 계수 polynomial의 근만",
      "모든 유리수"
    ],
    "en": [
      "What is the definition of an algebraic integer?",
      "This is integrality over \\(\\mathbb Z\\).",
      "A root of a monic polynomial with coefficients in \\(\\mathbb Z\\)",
      "Merely a root of a polynomial with coefficients in \\(\\mathbb Q\\)",
      "Every rational number"
    ]
  },
  "ant.integer.finite": {
    "source": [
      "number field의 ring of integers는?",
      "Noetherian, integrally closed, dimension 1이다.",
      "Dedekind domain",
      "항상 PID",
      "항상 field"
    ],
    "en": [
      "What is the ring of integers of a number field?",
      "It is Noetherian, integrally closed, and of dimension 1.",
      "A Dedekind domain",
      "Always a PID",
      "Always a field"
    ]
  },
  "ant.integer.gauss": {
    "source": [
      "ℚ(i)의 ring of integers는?",
      "Gaussian integers이다.",
      "ℤ[i]",
      "ℤ[(1+i)/2]",
      "ℚ[i]"
    ],
    "en": [
      "What is the ring of integers of \\(\\mathbb Q(i)\\)?",
      "These are the Gaussian integers.",
      "\\(\\mathbb Z[i]\\)",
      "\\(\\mathbb Z[(1+i)/2]\\)",
      "\\(\\mathbb Q[i]\\)"
    ]
  },
  "ant.integer.normunit": {
    "source": [
      "number field K의 algebraic integer α가 unit일 필요충분조건은?",
      "monic minimal polynomial과 norm을 이용한다.",
      "N_K/ℚ(α)=±1",
      "N_K/ℚ(α)=0",
      "α가 유리수"
    ],
    "en": [
      "What is the necessary and sufficient condition for an algebraic integer \\(\\alpha\\) of a number field \\(K\\) to be a unit?",
      "Use the monic minimal polynomial and the norm.",
      "\\(N_{K/\\mathbb Q}(\\alpha)=\\pm1\\)",
      "\\(N_{K/\\mathbb Q}(\\alpha)=0\\)",
      "\\(\\alpha\\) is rational."
    ]
  },
  "ant.integer.rank": {
    "source": [
      "[K:ℚ]=5일 때 O_K의 ℤ-module rank는?",
      "integral basis의 크기는 extension degree이다."
    ],
    "en": [
      "If \\([K:\\mathbb Q]=5\\), what is the rank of \\(\\mathcal O_K\\) as a \\(\\mathbb Z\\)-module?",
      "The size of an integral basis is the extension degree."
    ]
  },
  "ant.integer.rational": {
    "source": [
      "유리수 3/2가 algebraic integer인가?",
      "ℚ의 algebraic integers는 ℤ이다.",
      "아니다",
      "그렇다",
      "부호에 따라 달라진다"
    ],
    "en": [
      "Is the rational number \\(3/2\\) an algebraic integer?",
      "The algebraic integers in \\(\\mathbb Q\\) are precisely \\(\\mathbb Z\\).",
      "No",
      "Yes",
      "It depends on its sign."
    ]
  },
  "ant.integer.ring": {
    "source": [
      "quadratic field ℚ(√5)의 ring of integers는?",
      "squarefree d≡1 mod 4인 경우이다.",
      "ℤ[(1+√5)/2]",
      "ℤ[√5]",
      "ℚ[√5]"
    ],
    "en": [
      "What is the ring of integers of the quadratic field \\(\\mathbb Q(\\sqrt5)\\)?",
      "This is the case of squarefree \\(d\\equiv1\\pmod4\\).",
      "\\(\\mathbb Z[(1+\\sqrt5)/2]\\)",
      "\\(\\mathbb Z[\\sqrt5]\\)",
      "\\(\\mathbb Q[\\sqrt5]\\)"
    ]
  },
  "ant.norm.disc": {
    "source": [
      "ℚ(√5)의 field discriminant는?",
      "squarefree d≡1 mod 4이면 discriminant=d이다."
    ],
    "en": [
      "What is the field discriminant of \\(\\mathbb Q(\\sqrt5)\\)?",
      "For squarefree \\(d\\equiv1\\pmod4\\), the discriminant is \\(d\\)."
    ]
  },
  "ant.norm.discbasis": {
    "source": [
      "ℚ(√2)의 basis {1,√2}의 discriminant는?",
      "trace pairing matrix diag(2,4)의 determinant이다."
    ],
    "en": [
      "What is the discriminant of the basis \\(\\{1,\\sqrt2\\}\\) of \\(\\mathbb Q(\\sqrt2)\\)?",
      "It is the determinant of the trace-pairing matrix \\(\\operatorname{diag}(2,4)\\)."
    ]
  },
  "ant.norm.disci": {
    "source": [
      "ℚ(i)의 field discriminant는?",
      "d=−1은 1 mod 4가 아니므로 4d이다."
    ],
    "en": [
      "What is the field discriminant of \\(\\mathbb Q(i)\\)?",
      "Since \\(d=-1\\) is not congruent to 1 modulo 4, the discriminant is \\(4d\\)."
    ]
  },
  "ant.norm.mult": {
    "source": [
      "field norm의 성질은?",
      "multiplication maps의 determinant이다.",
      "N(ab)=N(a)N(b)",
      "N(a+b)=N(a)+N(b) 항상",
      "N(a)=Tr(a) 항상"
    ],
    "en": [
      "Which property does the field norm satisfy?",
      "The norm is the determinant of the multiplication map.",
      "\\(N(ab)=N(a)N(b)\\)",
      "Always \\(N(a+b)=N(a)+N(b)\\)",
      "Always \\(N(a)=\\operatorname{Tr}(a)\\)"
    ]
  },
  "ant.norm.norm": {
    "source": [
      "ℚ(√2)에서 N(3+√2)는?",
      "(3+√2)(3−√2)=7이다."
    ],
    "en": [
      "In \\(\\mathbb Q(\\sqrt2)\\), what is \\(N(3+\\sqrt2)\\)?",
      "\\((3+\\sqrt2)(3-\\sqrt2)=7\\)."
    ]
  },
  "ant.norm.normi": {
    "source": [
      "ℚ(i)에서 N(2+3i)는?",
      "2²+3²=13이다."
    ],
    "en": [
      "In \\(\\mathbb Q(i)\\), what is \\(N(2+3i)\\)?",
      "\\(2^2+3^2=13\\)."
    ]
  },
  "ant.norm.scalar": {
    "source": [
      "degree 3 number field에서 N(2)는?",
      "scalar multiplication의 determinant는 2³이다."
    ],
    "en": [
      "In a number field of degree 3, what is \\(N(2)\\)?",
      "The determinant of scalar multiplication by 2 is \\(2^3\\)."
    ]
  },
  "ant.norm.scalartrace": {
    "source": [
      "degree 4 number field에서 Tr(−3)는?",
      "−3I의 trace이다."
    ],
    "en": [
      "In a number field of degree 4, what is \\(\\operatorname{Tr}(-3)\\)?",
      "It is the trace of \\(-3I\\)."
    ]
  },
  "ant.norm.trace": {
    "source": [
      "ℚ(√3)에서 Tr(2−√3)는?",
      "켤레 둘의 합이다."
    ],
    "en": [
      "In \\(\\mathbb Q(\\sqrt3)\\), what is \\(\\operatorname{Tr}(2-\\sqrt3)\\)?",
      "It is the sum of the two conjugates."
    ]
  },
  "ant.norm.tracei": {
    "source": [
      "ℚ(i)에서 Tr(−4+7i)는?",
      "실수부의 두 배이다."
    ],
    "en": [
      "In \\(\\mathbb Q(i)\\), what is \\(\\operatorname{Tr}(-4+7i)\\)?",
      "It is twice the real part."
    ]
  },
  "ant.ramification.degree": {
    "source": [
      "number field extension L/K에서 prime p의 e_i,f_i에 대한 기본 등식은?",
      "ideal norm 또는 residue degree를 이용한다.",
      "Σ e_i f_i=[L:K]",
      "Σ e_i+f_i=[L:K]",
      "모든 e_i=f_i"
    ],
    "en": [
      "For an extension \\(L/K\\) of number fields, what is the fundamental identity for the ramification indices \\(e_i\\) and residue degrees \\(f_i\\) over a prime \\(\\mathfrak p\\)?",
      "Use ideal norms or residue degrees.",
      "\\(\\sum_i e_i f_i=[L:K]\\)",
      "\\(\\sum_i e_i+f_i=[L:K]\\)",
      "All \\(e_i=f_i\\)."
    ]
  },
  "ant.ramification.galois": {
    "source": [
      "finite Galois extension에서 p 위 prime들의 ramification indices와 residue degrees는?",
      "Galois group의 transitive action 때문이다.",
      "각각 서로 같다",
      "모두 반드시 1",
      "항상 서로 다르다"
    ],
    "en": [
      "In a finite Galois extension, how do the ramification indices and residue degrees of primes above \\(\\mathfrak p\\) compare?",
      "This follows from the transitive action of the Galois group.",
      "The ramification indices are all equal, and the residue degrees are all equal.",
      "They must all be 1.",
      "They are always distinct."
    ]
  },
  "ant.ramification.inert": {
    "source": [
      "degree 3 extension에서 p가 inert라면 residue degree는?",
      "유일한 prime이고 e=1이다."
    ],
    "en": [
      "If \\(\\mathfrak p\\) is inert in an extension of degree 3, what is its residue degree?",
      "There is a unique prime above it, and \\(e=1\\)."
    ]
  },
  "ant.ramification.quadratic": {
    "source": [
      "ℚ(i)에서 유리소수 5의 분해 유형은?",
      "5≡1 mod 4이고 5=(2+i)(2−i)이다.",
      "split",
      "inert",
      "ramified"
    ],
    "en": [
      "How does the rational prime 5 factor in \\(\\mathbb Q(i)\\)?",
      "\\(5\\equiv1\\pmod4\\) and \\(5=(2+i)(2-i)\\).",
      "It splits.",
      "It is inert.",
      "It ramifies."
    ]
  },
  "ant.ramification.split": {
    "source": [
      "degree 4 extension에서 p가 완전히 split하면 p 위 prime 개수는?",
      "모든 e=f=1이다."
    ],
    "en": [
      "If \\(\\mathfrak p\\) splits completely in an extension of degree 4, how many primes lie above it?",
      "All ramification indices and residue degrees are 1."
    ]
  },
  "ant.ramification.total": {
    "source": [
      "degree 5 extension에서 p가 totally ramified라면 ramification index는?",
      "유일한 prime이며 f=1이다."
    ],
    "en": [
      "If \\(\\mathfrak p\\) is totally ramified in an extension of degree 5, what is its ramification index?",
      "There is a unique prime above it, and \\(f=1\\)."
    ]
  },
  "ant.ramification.two": {
    "source": [
      "ℚ(i)에서 유리소수 2의 분해 유형은?",
      "2=−i(1+i)²이다.",
      "ramified",
      "split into distinct primes",
      "inert"
    ],
    "en": [
      "How does the rational prime 2 factor in \\(\\mathbb Q(i)\\)?",
      "\\(2=-i(1+i)^2\\).",
      "It ramifies.",
      "It splits into distinct primes.",
      "It is inert."
    ]
  },
  "ant.ramification.unram": {
    "source": [
      "prime p가 unramified라는 조건은?",
      "ramification index가 1인 조건이다.",
      "모든 e_i=1",
      "모든 f_i=1",
      "prime이 반드시 inert"
    ],
    "en": [
      "What is the condition for a prime \\(\\mathfrak p\\) to be unramified?",
      "Every ramification index must be 1.",
      "All \\(e_i=1\\).",
      "All \\(f_i=1\\).",
      "The prime must be inert."
    ]
  },
  "ap.channel.q01": {
    "source": [
      "binary erasure channel의 erasure 확률이 1/4이면 capacity는 몇 bit/use인가?",
      "C=1−ε이다."
    ],
    "en": [
      "What is the capacity in bits per use of a binary erasure channel with erasure probability \\(1/4\\)?",
      "\\(C=1-\\varepsilon\\)."
    ]
  },
  "ap.channel.q02": {
    "source": [
      "binary symmetric channel의 crossover 확률이 1/2이면 capacity는?",
      "출력은 입력과 독립이다."
    ],
    "en": [
      "What is the capacity of a binary symmetric channel with crossover probability \\(1/2\\)?",
      "The output is independent of the input."
    ]
  },
  "ap.channel.q03": {
    "source": [
      "Markov chain X→Y→Z의 데이터 처리 부등식은?",
      "추가 처리로 원래 변수에 관한 정보가 늘지 않는다.",
      "I(X;Z)≤I(X;Y)",
      "I(X;Z)≥I(X;Y)",
      "I(X;Z)=H(X) 항상"
    ],
    "en": [
      "What is the data processing inequality for a Markov chain \\(X\\to Y\\to Z\\)?",
      "Further processing cannot increase information about the original variable.",
      "\\(I(X;Z)\\le I(X;Y)\\)",
      "\\(I(X;Z)\\ge I(X;Y)\\)",
      "\\(I(X;Z)=H(X)\\) always"
    ]
  },
  "ap.channel.q04": {
    "source": [
      "잡음 없는 16진 입력·출력 채널의 capacity는 몇 bit/use인가?",
      "균등 입력에서 log₂16=4이다."
    ],
    "en": [
      "What is the capacity in bits per use of a noiseless channel with sixteen input and output symbols?",
      "Uniform input gives \\(\\log_2 16=4\\)."
    ]
  },
  "ap.control.q01": {
    "source": [
      "A=[[0,1],[0,0]], B=(0,1)ᵀ인 2차원 선형계의 controllability matrix의 rank는?",
      "B와 AB=(1,0)ᵀ가 독립이다."
    ],
    "en": [
      "What is the rank of the controllability matrix of the two-dimensional linear system with \\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\) and \\(B=(0,1)^{\\mathsf T}\\)?",
      "\\(B\\) and \\(AB=(1,0)^{\\mathsf T}\\) are independent."
    ]
  },
  "ap.control.q02": {
    "source": [
      "선형계 x'=Ax+Bu에서 A=0이고 n=2, B=(1,0)ᵀ이면 도달 가능한 부분공간은?",
      "AB=0이므로 도달 공간은 B의 상이다.",
      "x축",
      "평면 전체",
      "y축"
    ],
    "en": [
      "For \\(x'=Ax+Bu\\) with \\(A=0\\), \\(n=2\\), and \\(B=(1,0)^{\\mathsf T}\\), what is the reachable subspace?",
      "Since \\(AB=0\\), it is the image of \\(B\\).",
      "The \\(x\\)-axis.",
      "The entire plane.",
      "The \\(y\\)-axis."
    ]
  },
  "ap.control.q03": {
    "source": [
      "실수 선형계 x'=Ax+Bu가 controllable일 때 상태 피드백으로 가능한 것은?",
      "극 배치 정리는 A+BK의 고유값을 지정한다.",
      "폐루프 극의 임의 배치(켤레쌍 조건)",
      "A 자체의 고유값 변경",
      "B를 0으로 변경"
    ],
    "en": [
      "What can state feedback achieve for a controllable real linear system \\(x'=Ax+Bu\\)?",
      "The pole placement theorem permits assignment of the eigenvalues of \\(A+BK\\).",
      "Arbitrary closed-loop pole placement, subject to conjugate pairing.",
      "Changing the eigenvalues of \\(A\\) itself.",
      "Changing \\(B\\) to zero."
    ]
  },
  "ap.control.q04": {
    "source": [
      "상태공간 차원 n인 선형계에서 controllability matrix의 rank가 n−1이면?",
      "Kalman rank 조건은 full rank를 요구한다.",
      "제어불가능하다",
      "제어가능하다",
      "B=0이어야 한다"
    ],
    "en": [
      "What follows if the controllability matrix of an \\(n\\)-dimensional linear system has rank \\(n-1\\)?",
      "The Kalman rank criterion requires full rank.",
      "It is uncontrollable.",
      "It is controllable.",
      "\\(B\\) must be zero."
    ]
  },
  "ap.convex.q01": {
    "source": [
      "f(x,y)=2x²+2xy+3y²의 Hessian 행렬식은?",
      "H=[[4,2],[2,6]]이므로 24−4=20이다."
    ],
    "en": [
      "What is the determinant of the Hessian of \\(f(x,y)=2x^2+2xy+3y^2\\)?",
      "The Hessian is \\(\\begin{pmatrix}4&2\\\\2&6\\end{pmatrix}\\), so the determinant is \\(24-4=20\\)."
    ]
  },
  "ap.convex.q02": {
    "source": [
      "f(x)=max(x,−2x)의 x=0에서 부분미분 집합은?",
      "좌우 기울기 사이의 모든 값이 지지직선의 기울기이다.",
      "[−2,1]",
      "{−2,1}",
      "[−1,2]"
    ],
    "en": [
      "What is the subdifferential of \\(f(x)=\\max(x,-2x)\\) at \\(x=0\\)?",
      "Every slope between the left and right slopes defines a supporting line.",
      "\\([-2,1]\\)",
      "\\(\\{-2,1\\}\\)",
      "\\([-1,2]\\)"
    ]
  },
  "ap.convex.q03": {
    "source": [
      "볼록함수 f가 볼록집합 C에서 국소최소점을 가지면?",
      "더 낮은 점으로 향하는 선분에서 임의로 가까운 더 낮은 점이 생긴다.",
      "그 점은 전역최소점이다",
      "반드시 유일하다",
      "반드시 미분가능하다"
    ],
    "en": [
      "What follows if a convex function \\(f\\) has a local minimum on a convex set \\(C\\)?",
      "A segment toward a point with smaller value would contain arbitrarily close points with smaller values.",
      "It is a global minimum.",
      "It must be unique.",
      "\\(f\\) must be differentiable."
    ]
  },
  "ap.convex.q04": {
    "source": [
      "실수 위의 유한 볼록함수 f가 두 서로 다른 점에서 같은 전역최솟값을 갖는다. 그 사이에서 f는?",
      "볼록성에 의한 상계와 전역 최솟값 하계가 일치한다.",
      "일정하다",
      "엄격히 감소한다",
      "반드시 미분불가능하다"
    ],
    "en": [
      "A finite convex function on the real line attains the same global minimum at two distinct points. What is it like between them?",
      "The convexity upper bound and global minimum lower bound agree.",
      "Constant.",
      "Strictly decreasing.",
      "Necessarily nondifferentiable."
    ]
  },
  "ap.decision.q01": {
    "source": [
      "두 모수에서 결정규칙 A의 risk가 (2,7), B가 (4,4)이고 선택지가 A,B 두 개뿐이다. minimax risk는?",
      "최대 위험은 각각 7과 4이다."
    ],
    "en": [
      "Decision rules \\(A,B\\) have risks \\((2,7),(4,4)\\) at two parameter values, and only these two rules are available. What is the minimax risk?",
      "Their maximum risks are \\(7\\) and \\(4\\), respectively."
    ]
  },
  "ap.decision.q02": {
    "source": [
      "θ의 사후분포가 0에 1/4, 2에 3/4의 확률을 갖는다. 제곱오차 손실에서 Bayes 행동은?",
      "사후평균이 사후 기대 제곱오차를 최소화한다."
    ],
    "en": [
      "The posterior distribution of \\(\\theta\\) assigns probabilities \\(1/4,3/4\\) to \\(0,2\\), respectively. What is the Bayes action under squared-error loss?",
      "The posterior mean minimizes posterior expected squared error."
    ]
  },
  "ap.decision.q03": {
    "source": [
      "추정량 T의 평균제곱오차(MSE)는 어떻게 분해되는가?",
      "E[(T−θ)²]를 E[T] 중심으로 전개한다.",
      "분산 + 편향의 제곱",
      "분산 − 편향의 제곱",
      "표준편차 + 편향"
    ],
    "en": [
      "How does the mean squared error of an estimator \\(T\\) decompose?",
      "Expand \\(E[(T-\\theta)^2]\\) around \\(E[T]\\).",
      "Variance plus squared bias.",
      "Variance minus squared bias.",
      "Standard deviation plus bias."
    ]
  },
  "ap.decision.q04": {
    "source": [
      "두 모수에서 A의 위험이 (2,6)이다. 균등 사전확률에 대한 A의 Bayes risk는?",
      "(2+6)/2=4이다."
    ],
    "en": [
      "A rule has risks \\((2,6)\\) at two parameter values. What is its Bayes risk under a uniform prior?",
      "\\((2+6)/2=4\\)."
    ]
  },
  "ap.descent.q01": {
    "source": [
      "f(x)=3x²에서 x₀=2, gradient descent step size 1/12일 때 x₁은?",
      "2−12/12=1이다."
    ],
    "en": [
      "For \\(f(x)=3x^2\\), start at \\(x_0=2\\) and take a gradient descent step with step size \\(1/12\\). What is \\(x_1\\)?",
      "\\(2-12/12=1\\)."
    ]
  },
  "ap.descent.q02": {
    "source": [
      "f(x,y)=x²+4y²에서 (3,2)로부터 정확한 Newton step을 한 번 수행한다. 새 점의 좌표 합은?",
      "이차함수의 Hessian은 가역이며 Newton step은 원점으로 이동한다."
    ],
    "en": [
      "Take one exact Newton step for \\(f(x,y)=x^2+4y^2\\) starting from \\((3,2)\\). What is the sum of the new coordinates?",
      "The quadratic has an invertible Hessian, and Newton's step reaches the origin."
    ]
  },
  "ap.descent.q03": {
    "source": [
      "양의 정부호 Hessian의 이차함수에 exact line search를 사용한 steepest descent에서 연속 gradient의 관계는?",
      "직선 위 최소화의 일차조건이 새 gradient와 이전 방향의 내적 0을 준다.",
      "서로 직교한다",
      "항상 평행하다",
      "항상 길이가 같다"
    ],
    "en": [
      "For steepest descent with exact line search on a quadratic with positive definite Hessian, how are consecutive gradients related?",
      "The first-order condition along the line makes the new gradient orthogonal to the preceding direction.",
      "They are orthogonal.",
      "They are always parallel.",
      "They always have equal norms."
    ]
  },
  "ap.descent.q04": {
    "source": [
      "f(x)=x²에서 고정 step size α의 gradient descent가 모든 시작점에서 0으로 수렴하는 범위는?",
      "반복 배율 1−2α의 절댓값이 1 미만이어야 한다.",
      "0<α<1",
      "α>1",
      "α=1만"
    ],
    "en": [
      "For \\(f(x)=x^2\\), for which fixed step sizes \\(\\alpha\\) does gradient descent converge to \\(0\\) from every starting point?",
      "The absolute value of the iteration factor \\(1-2\\alpha\\) must be less than \\(1\\).",
      "\\(0<\\alpha<1\\)",
      "\\(\\alpha>1\\)",
      "Only \\(\\alpha=1\\)"
    ]
  },
  "ap.duality.q01": {
    "source": [
      "min x² subject to 3−x≤0의 최적 KKT 승수는?",
      "정상성 2x−λ=0과 x=3에서 λ=6이다."
    ],
    "en": [
      "What is the optimal KKT multiplier for minimizing \\(x^2\\) subject to \\(3-x\\le0\\)?",
      "Stationarity gives \\(2x-\\lambda=0\\); at \\(x=3\\), \\(\\lambda=6\\)."
    ]
  },
  "ap.duality.q02": {
    "source": [
      "KKT 조건에서 부등식 제약 g(x*)=−2이면 승수 λ는?",
      "상보성 λg(x*)=0이다.",
      "0",
      "2",
      "−2"
    ],
    "en": [
      "If the inequality constraint satisfies \\(g(x^*)=-2\\), what is its KKT multiplier \\(\\lambda\\)?",
      "Complementary slackness gives \\(\\lambda g(x^*)=0\\).",
      "\\(0\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ]
  },
  "ap.duality.q03": {
    "source": [
      "표준 볼록 최적화에서 유한 최적값과 Slater 조건을 가정할 때 보장되는 것은?",
      "엄격한 실행가능성으로 쌍대 간극이 사라진다.",
      "강한 쌍대성",
      "목적함수의 엄격한 볼록성",
      "모든 실행가능점의 최적성"
    ],
    "en": [
      "In standard convex optimization with finite optimal value and Slater's condition, what is guaranteed?",
      "Strict feasibility eliminates the duality gap.",
      "Strong duality.",
      "Strict convexity of the objective.",
      "Optimality of every feasible point."
    ]
  },
  "ap.duality.q04": {
    "source": [
      "f(x)=x²의 Fenchel 켤레 f*(3)의 값은?",
      "sup_x(3x−x²)는 x=3/2에서 9/4이다."
    ],
    "en": [
      "What is the Fenchel conjugate \\(f^*(3)\\) of \\(f(x)=x^2\\)?",
      "The supremum \\(\\sup_x(3x-x^2)\\) is \\(9/4\\), attained at \\(x=3/2\\)."
    ]
  },
  "ap.eigen.q01": {
    "source": [
      "A=diag(−2,4), x=(1,1)ᵀ의 Rayleigh quotient는?",
      "(−2+4)/2=1이다."
    ],
    "en": [
      "What is the Rayleigh quotient of \\(A=\\operatorname{diag}(-2,4)\\) at \\(x=(1,1)^{\\mathsf T}\\)?",
      "\\((-2+4)/2=1\\)."
    ]
  },
  "ap.eigen.q02": {
    "source": [
      "A=[[5,2],[2,5]]의 최소 고유값은?",
      "(1,−1)ᵀ에 대응하는 값은 5−2이다."
    ],
    "en": [
      "What is the smallest eigenvalue of \\(A=\\begin{pmatrix}5&2\\\\2&5\\end{pmatrix}\\)?",
      "The eigenvalue corresponding to \\((1,-1)^{\\mathsf T}\\) is \\(5-2\\)."
    ]
  },
  "ap.eigen.q03": {
    "source": [
      "실수 대칭행렬의 최대 고유값의 변분 특성은?",
      "최대 고유벡터가 상계를 달성한다.",
      "단위구면에서 xᵀAx의 최대값",
      "단위구면에서 xᵀAx의 최소값",
      "모든 x에서 xᵀAx의 평균"
    ],
    "en": [
      "What is the variational characterization of the largest eigenvalue of a real symmetric matrix \\(A\\)?",
      "An eigenvector for the largest eigenvalue attains the upper bound.",
      "The maximum of \\(x^{\\mathsf T}Ax\\) on the unit sphere.",
      "The minimum of \\(x^{\\mathsf T}Ax\\) on the unit sphere.",
      "The average of \\(x^{\\mathsf T}Ax\\) over all \\(x\\)."
    ]
  },
  "ap.eigen.q04": {
    "source": [
      "실수 대칭행렬의 최소 고유값이 양수라는 조건과 동치인 것은?",
      "직교 고유기저에서 이차형식을 전개한다.",
      "모든 비영 x에 대해 xᵀAx>0",
      "모든 행렬 원소가 양수",
      "모든 행렬 원소가 0이 아님"
    ],
    "en": [
      "Which condition is equivalent to positivity of the smallest eigenvalue of a real symmetric matrix \\(A\\)?",
      "Expand the quadratic form in an orthonormal eigenbasis.",
      "\\(x^{\\mathsf T}Ax>0\\) for every nonzero \\(x\\).",
      "All entries of \\(A\\) are positive.",
      "All entries of \\(A\\) are nonzero."
    ]
  },
  "ap.entropy.q01": {
    "source": [
      "확률 (1/2,1/4,1/8,1/8)의 base-2 entropy에 4를 곱한 값은?",
      "H=1/2+1/2+3/8+3/8=7/4이다."
    ],
    "en": [
      "What is four times the base-2 entropy of the probability vector \\((1/2,1/4,1/8,1/8)\\)?",
      "\\(H=1/2+1/2+3/8+3/8=7/4\\)."
    ]
  },
  "ap.entropy.q02": {
    "source": [
      "X가 8개 값에서 균등하고 Y=X이면 I(X;Y)는 몇 bit인가?",
      "H(X|Y)=0이고 H(X)=3이다."
    ],
    "en": [
      "If \\(X\\) is uniform on eight values and \\(Y=X\\), how many bits is \\(I(X;Y)\\)?",
      "The conditional entropy is zero and \\(H(X)=3\\)."
    ]
  },
  "ap.entropy.q03": {
    "source": [
      "독립인 유한 이산확률변수 X,Y의 joint entropy는?",
      "연쇄법칙과 독립성을 쓴다.",
      "H(X)+H(Y)",
      "H(X)H(Y)",
      "max(H(X),H(Y))"
    ],
    "en": [
      "What is the joint entropy of independent finite discrete random variables \\(X,Y\\)?",
      "Use the chain rule and independence.",
      "\\(H(X)+H(Y)\\)",
      "\\(H(X)H(Y)\\)",
      "\\(\\max(H(X),H(Y))\\)"
    ]
  },
  "ap.entropy.q04": {
    "source": [
      "유한 표본공간에서 D(P||Q)=0의 필요충분조건은?",
      "Gibbs 부등식의 등호 조건이다.",
      "P=Q",
      "P와 Q가 독립",
      "P가 균등"
    ],
    "en": [
      "On a finite sample space, when is the divergence \\(D(P\\Vert Q)\\) zero?",
      "This is the equality condition in Gibbs' inequality.",
      "\\(P=Q\\)",
      "\\(P\\) and \\(Q\\) are independent.",
      "\\(P\\) is uniform."
    ]
  },
  "ap.fdm.q01": {
    "source": [
      "f(x)=x⁴에서 x=0,h=1의 중심 2차 차분값은?",
      "1+1−0=2이다."
    ],
    "en": [
      "What is the centered second finite difference of \\(f(x)=x^4\\) at \\(x=0\\) with \\(h=1\\)?",
      "\\(1+1-0=2\\)."
    ]
  },
  "ap.fdm.q02": {
    "source": [
      "1차원 열방정식 u_t=u_xx의 표준 FTCS에서 Δx=1/2일 때 von Neumann 안정성을 위한 최대 Δt는?",
      "확산수 Δt/(Δx)²가 1/2 이하여야 한다."
    ],
    "en": [
      "For the standard FTCS scheme for \\(u_t=u_{xx}\\) with \\(\\Delta x=1/2\\), what is the largest \\(\\Delta t\\) allowed by von Neumann stability?",
      "The diffusion number \\(\\Delta t/(\\Delta x)^2\\) must be at most \\(1/2\\)."
    ]
  },
  "ap.fdm.q03": {
    "source": [
      "Lax 등가 정리에서 잘 설정된 선형 초기값 문제에 대한 일관된 차분법의 수렴성과 동치인 것은?",
      "일관성과 안정성이 수렴을 보장한다.",
      "안정성",
      "격자 대칭성",
      "오차가 항상 정확히 0"
    ],
    "en": [
      "By the Lax equivalence theorem, what is equivalent to convergence of a consistent finite difference scheme for a well-posed linear initial value problem?",
      "Consistency and stability imply convergence.",
      "Stability.",
      "Grid symmetry.",
      "The error is always exactly zero."
    ]
  },
  "ap.fdm.q04": {
    "source": [
      "−u''=0, 양 끝점 u₀=1,u₃=7이고 내부점에 중심차분을 적용한다. u₂는?",
      "내부점은 이웃 평균이므로 1,3,5,7이다."
    ],
    "en": [
      "Apply centered differences to \\(-u''=0\\) with endpoint values \\(u_0=1,\\ u_3=7\\). What is \\(u_2\\)?",
      "Each interior value is the average of its neighbors, giving \\(1,3,5,7\\)."
    ]
  },
  "ap.forms.q01": {
    "source": [
      "R²의 1-form α=x² dy−y dx에 대해 dα의 dx∧dy 계수를 x=2에서 계산하면?",
      "dα=(2x+1)dx∧dy이다."
    ],
    "en": [
      "For the 1-form \\(\\alpha=x^2\\,dy-y\\,dx\\) on \\(\\mathbb R^2\\), what is the coefficient of \\(dx\\wedge dy\\) in \\(d\\alpha\\) at \\(x=2\\)?",
      "\\(d\\alpha=(2x+1)\\,dx\\wedge dy\\)."
    ]
  },
  "ap.forms.q02": {
    "source": [
      "R²에서 α=y dx+x dy는 어떤 함수의 외미분인가?",
      "d(xy)=y dx+x dy이다.",
      "xy",
      "x²+y²",
      "x−y"
    ],
    "en": [
      "On \\(\\mathbb R^2\\), the form \\(\\alpha=y\\,dx+x\\,dy\\) is the exterior derivative of which function?",
      "\\(d(xy)=y\\,dx+x\\,dy\\).",
      "\\(xy\\)",
      "\\(x^2+y^2\\)",
      "\\(x-y\\)"
    ]
  },
  "ap.forms.q03": {
    "source": [
      "닫힌 1-form이 모든 점에서 국소적으로 exact이면 전역적으로도 반드시 exact인가?",
      "S¹에 적분이 0이 아닌 닫힌 1-form이 있다.",
      "아니다",
      "그렇다",
      "모든 다양체에서 H¹=0이다"
    ],
    "en": [
      "If a closed 1-form is locally exact at every point, must it be globally exact?",
      "There is a closed 1-form on \\(S^1\\) with nonzero integral.",
      "No.",
      "Yes.",
      "\\(H^1=0\\) for every manifold."
    ]
  },
  "ap.forms.q04": {
    "source": [
      "단위 정사각형의 반시계방향 경계에서 α=x dy의 선적분은?",
      "Stokes 정리로 ∫ dx∧dy=1이다."
    ],
    "en": [
      "What is the line integral of \\(\\alpha=x\\,dy\\) around the counterclockwise boundary of the unit square?",
      "Stokes' theorem gives \\(\\int dx\\wedge dy=1\\)."
    ]
  },
  "ap.hamilton.q01": {
    "source": [
      "H(q,p)=p²/2+2q²에서 (q,p)=(3,1)일 때 p'는?",
      "p'=−∂H/∂q=−4q이다."
    ],
    "en": [
      "For \\(H(q,p)=p^2/2+2q^2\\), what is \\(p'\\) at \\((q,p)=(3,1)\\)?",
      "\\(p'=-\\partial H/\\partial q=-4q\\)."
    ]
  },
  "ap.hamilton.q02": {
    "source": [
      "H=p²/2+9q²/2인 조화진동자의 각진동수는?",
      "q''=−9q이다."
    ],
    "en": [
      "What is the angular frequency of the harmonic oscillator with \\(H=p^2/2+9q^2/2\\)?",
      "\\(q''=-9q\\)."
    ]
  },
  "ap.hamilton.q03": {
    "source": [
      "시간독립 Hamiltonian의 정준 흐름에서 H가 보존되는 이유는?",
      "Poisson bracket의 반대칭성을 쓴다.",
      "dH/dt={H,H}=0",
      "q와 p가 각각 일정",
      "모든 정준변환이 항등변환"
    ],
    "en": [
      "Why is a time-independent Hamiltonian conserved by its canonical flow?",
      "Use antisymmetry of the Poisson bracket.",
      "\\(dH/dt=\\{H,H\\}=0\\)",
      "Both \\(q\\) and \\(p\\) are constant.",
      "Every canonical transformation is the identity."
    ]
  },
  "ap.hamilton.q04": {
    "source": [
      "Poisson bracket {f,g}=f_q g_p−f_p g_q에서 {q²,p²}의 (q,p)=(2,3)에서 값은?",
      "4qp=24이다."
    ],
    "en": [
      "With Poisson bracket \\(\\{f,g\\}=f_qg_p-f_pg_q\\), what is \\(\\{q^2,p^2\\}\\) at \\((q,p)=(2,3)\\)?",
      "\\(4qp=24\\)."
    ]
  },
  "ap.interp.q01": {
    "source": [
      "(0,1),(1,4),(2,9)를 지나는 차수 ≤2 다항식의 x=3에서 값은?",
      "다항식은 (x+1)²이다."
    ],
    "en": [
      "What is the value at \\(x=3\\) of the polynomial of degree at most \\(2\\) passing through \\((0,1),(1,4),(2,9)\\)?",
      "The polynomial is \\((x+1)^2\\)."
    ]
  },
  "ap.interp.q02": {
    "source": [
      "x=0,2에서 값이 1,4인 선형 보간다항식의 x=1 값은?",
      "중점에서 두 값의 평균이다."
    ],
    "en": [
      "A linear interpolating polynomial takes values \\(1,4\\) at \\(x=0,2\\). What is its value at \\(x=1\\)?",
      "At the midpoint the value is the average of the two endpoint values."
    ]
  },
  "ap.interp.q03": {
    "source": [
      "고차 다항식 보간에서 균일 절점 대신 Chebyshev 절점을 쓰는 주된 이유는?",
      "절점 선택은 보간 오차에 영향을 준다.",
      "절점 다항식의 최대 크기와 경계 부근 진동을 줄이기 위해",
      "모든 함수의 오차를 0으로 만들기 위해",
      "차수를 무한대로 만들기 위해"
    ],
    "en": [
      "Why are Chebyshev nodes preferred to equally spaced nodes in high-degree polynomial interpolation?",
      "The choice of nodes affects the interpolation error.",
      "To reduce the maximum magnitude of the nodal polynomial and oscillation near the endpoints.",
      "To make the error zero for every function.",
      "To make the degree infinite."
    ]
  },
  "ap.interp.q04": {
    "source": [
      "절점 0,1,3에서 f(x)=x²의 2차 divided difference는?",
      "이차 다항식의 최고차항 계수와 같다."
    ],
    "en": [
      "What is the second divided difference of \\(f(x)=x^2\\) at nodes \\(0,1,3\\)?",
      "It equals the leading coefficient of the quadratic."
    ]
  },
  "ap.leastsq.q01": {
    "source": [
      "벡터 (1,3,8)을 span{(1,1,1)}에 직교투영한다. 투영점 첫 좌표는?",
      "세 좌표의 평균은 4이다."
    ],
    "en": [
      "Orthogonally project \\((1,3,8)\\) onto \\(\\operatorname{span}\\{(1,1,1)\\}\\). What is the first coordinate of the projection?",
      "The average of the three coordinates is \\(4\\)."
    ]
  },
  "ap.leastsq.q02": {
    "source": [
      "A가 full column rank이고 thin QR 분해 A=QR일 때 최소제곱을 푸는 삼각계는?",
      "Q의 열들이 직교정규이다.",
      "Rx=Qᵀb",
      "Qx=Rb",
      "Rᵀx=Qb"
    ],
    "en": [
      "If \\(A\\) has full column rank and thin QR factorization \\(A=QR\\), which triangular system solves the least-squares problem?",
      "The columns of \\(Q\\) are orthonormal.",
      "\\(Rx=Q^{\\mathsf T}b\\)",
      "\\(Qx=Rb\\)",
      "\\(R^{\\mathsf T}x=Qb\\)"
    ]
  },
  "ap.leastsq.q03": {
    "source": [
      "A가 full column rank일 때 κ₂(AᵀA)와 κ₂(A)의 관계는?",
      "AᵀA의 고유값은 A의 특잇값 제곱이다.",
      "κ₂(AᵀA)=κ₂(A)²",
      "항상 동일",
      "κ₂(AᵀA)=1"
    ],
    "en": [
      "If \\(A\\) has full column rank, how are \\(\\kappa_2(A^{\\mathsf T}A)\\) and \\(\\kappa_2(A)\\) related?",
      "The eigenvalues of \\(A^{\\mathsf T}A\\) are the squared singular values of \\(A\\).",
      "\\(\\kappa_2(A^{\\mathsf T}A)=\\kappa_2(A)^2\\)",
      "They are always equal.",
      "\\(\\kappa_2(A^{\\mathsf T}A)=1\\)"
    ]
  },
  "ap.leastsq.q04": {
    "source": [
      "점 (0,1),(1,2),(2,6)에 최소제곱 직선 y=a+bx를 적합한다. 기울기 b는?",
      "평균 x=1이고 Σ(x−1)y=5, Σ(x−1)²=2이다."
    ],
    "en": [
      "Fit the least-squares line \\(y=a+bx\\) to \\((0,1),(1,2),(2,6)\\). What is \\(b\\)?",
      "The mean of \\(x\\) is \\(1\\), and \\(\\sum(x-1)y=5,\\ \\sum(x-1)^2=2\\)."
    ]
  },
  "ap.lp.q01": {
    "source": [
      "max 3x+2y subject to x+y≤4, x≤2, x,y≥0의 최적값은?",
      "(2,2)에서 10이고 3x+2y=2(x+y)+x≤10이다."
    ],
    "en": [
      "Maximize \\(3x+2y\\) subject to \\(x+y\\le4,\\ x\\le2,\\ x,y\\ge0\\). What is the optimal value?",
      "At \\((2,2)\\) it is \\(10\\), and \\(3x+2y=2(x+y)+x\\le10\\)."
    ]
  },
  "ap.lp.q02": {
    "source": [
      "min 2x+3y subject to x+y≥5, x,y≥0의 쌍대 최적값은?",
      "쌍대 max 5u, 0≤u≤2, u≤3에서 u=2이다."
    ],
    "en": [
      "What is the dual optimal value of minimizing \\(2x+3y\\) subject to \\(x+y\\ge5,\\ x,y\\ge0\\)?",
      "The dual maximizes \\(5u\\) subject to \\(0\\le u\\le2,\\ u\\le3\\), so \\(u=2\\)."
    ]
  },
  "ap.lp.q03": {
    "source": [
      "선형계획 실행가능 영역이 무계이면 최소화 목적함수도 반드시 아래로 무계인가?",
      "min x subject to x≥0의 최적값은 0이다.",
      "아니다",
      "그렇다",
      "실행가능해가 존재하지 않는다"
    ],
    "en": [
      "If the feasible region of a linear program is unbounded, must its minimization objective be unbounded below?",
      "Minimizing \\(x\\) subject to \\(x\\ge0\\) has optimal value \\(0\\).",
      "No.",
      "Yes.",
      "There is no feasible solution."
    ]
  },
  "ap.lp.q04": {
    "source": [
      "max x+4y subject to 2x+y≤6, x+2y≤6, x,y≥0의 최적값은?",
      "(0,3)에서 12이며 x+4y≤2(x+2y)≤12이다."
    ],
    "en": [
      "Maximize \\(x+4y\\) subject to \\(2x+y\\le6,\\ x+2y\\le6,\\ x,y\\ge0\\). What is the optimal value?",
      "At \\((0,3)\\) the value is \\(12\\), and \\(x+4y\\le2(x+2y)\\le12\\)."
    ]
  },
  "ap.matrixsolve.q01": {
    "source": [
      "A=[[4,2],[2,5]]=LLᵀ의 양의 대각 하삼각 L에서 L₂₂는?",
      "L₁₁=2,L₂₁=1,L₂₂²=5−1=4이다."
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}4&2\\\\2&5\\end{pmatrix}=LL^{\\mathsf T}\\), with \\(L\\) lower triangular and positive diagonal, what is \\(L_{22}\\)?",
      "\\(L_{11}=2,\\ L_{21}=1,\\ L_{22}^2=5-1=4\\)."
    ]
  },
  "ap.matrixsolve.q02": {
    "source": [
      "Gaussian elimination에서 부분 피벗팅을 사용하는 주된 목적은?",
      "열의 큰 원소를 피벗으로 골라 승수 크기를 제한한다.",
      "작은 피벗으로 나눌 때 생기는 수치 오차를 줄인다",
      "정확한 rank를 항상 증가시킨다",
      "모든 행렬을 대칭으로 바꾼다"
    ],
    "en": [
      "What is the main purpose of partial pivoting in Gaussian elimination?",
      "A large entry in the column is chosen as the pivot to limit the multipliers.",
      "To reduce numerical error caused by division by small pivots.",
      "To always increase the exact rank.",
      "To turn every matrix into a symmetric matrix."
    ]
  },
  "ap.matrixsolve.q03": {
    "source": [
      "A=[[2,1],[1,2]], b=(3,0)ᵀ의 해 x에서 첫 좌표는?",
      "2x₁+x₂=3, x₁+2x₂=0에서 x₁=2이다."
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\), \\(b=(3,0)^{\\mathsf T}\\), what is the first coordinate of the solution to \\(Ax=b\\)?",
      "The equations \\(2x_1+x_2=3,\\ x_1+2x_2=0\\) give \\(x_1=2\\)."
    ]
  },
  "ap.matrixsolve.q04": {
    "source": [
      "가역 n×n 행렬 A에서 행 교환 없는 LU 분해가 비영 피벗으로 가능할 필요충분조건은?",
      "각 피벗은 연속 선도 주부분행렬식의 비이다.",
      "모든 선도 주부분행렬식이 0이 아니다",
      "모든 원소가 0이 아니다",
      "모든 고유값이 양수이다"
    ],
    "en": [
      "When does an invertible \\(n\\times n\\) matrix \\(A\\) admit an LU decomposition without row exchanges and with nonzero pivots?",
      "Each pivot is a ratio of successive leading principal minors.",
      "All leading principal minors are nonzero.",
      "All entries are nonzero.",
      "All eigenvalues are positive."
    ]
  },
  "ap.ode.q01": {
    "source": [
      "y'=−2y, y₀=1, h=1/4에서 명시적 Euler 두 step 후 y₂는?",
      "매 step 배율은 1−2h=1/2이다."
    ],
    "en": [
      "For \\(y'=-2y\\), \\(y_0=1\\), and \\(h=1/4\\), what is \\(y_2\\) after two explicit Euler steps?",
      "Each step multiplies the value by \\(1-2h=1/2\\)."
    ]
  },
  "ap.ode.q02": {
    "source": [
      "y'=−3y, y₀=1, h=1에서 후진 Euler 한 step의 값은?",
      "y₁=1−3y₁이다."
    ],
    "en": [
      "For \\(y'=-3y\\), \\(y_0=1\\), and \\(h=1\\), what is the value after one backward Euler step?",
      "\\(y_1=1-3y_1\\)."
    ]
  },
  "ap.ode.q03": {
    "source": [
      "시험방정식 y'=λy에서 Re λ<0일 때 후진 Euler의 절대 안정성은?",
      "증폭인자 1/(1−hλ)의 절댓값은 1 미만이다.",
      "모든 h>0에서 안정",
      "h가 충분히 크면 항상 불안정",
      "λ가 순허수일 때만 안정"
    ],
    "en": [
      "For the test equation \\(y'=\\lambda y\\) with \\(\\operatorname{Re}\\lambda<0\\), what is the absolute stability of backward Euler?",
      "The absolute value of the amplification factor \\(1/(1-h\\lambda)\\) is less than \\(1\\).",
      "Stable for every \\(h>0\\).",
      "Always unstable for sufficiently large \\(h\\).",
      "Stable only for purely imaginary \\(\\lambda\\)."
    ]
  },
  "ap.ode.q04": {
    "source": [
      "명시적 Euler의 y'=−4y에 대한 엄격한 절대 안정 조건은?",
      "증폭인자 1−4h의 절댓값이 1 미만이다.",
      "0<h<1/2",
      "h>1/2",
      "h=1"
    ],
    "en": [
      "What is the strict absolute stability condition for explicit Euler on \\(y'=-4y\\)?",
      "The amplification factor \\(1-4h\\) must have absolute value less than \\(1\\).",
      "\\(0<h<1/2\\)",
      "\\(h>1/2\\)",
      "\\(h=1\\)"
    ]
  },
  "ap.quad.q01": {
    "source": [
      "[0,2]에서 f(x)=x²에 단일 사다리꼴 공식을 적용한 값은?",
      "2에 양 끝값 평균 2를 곱한다."
    ],
    "en": [
      "What is the single-panel trapezoidal approximation to the integral of \\(f(x)=x^2\\) on \\([0,2]\\)?",
      "Multiply the length \\(2\\) by the average endpoint value \\(2\\)."
    ]
  },
  "ap.quad.q02": {
    "source": [
      "[0,2]에서 f(x)=x³에 단일 Simpson 공식을 적용한 값은?",
      "(2/6)(0+4·1+8)=4이다."
    ],
    "en": [
      "What is the single-panel Simpson approximation to the integral of \\(f(x)=x^3\\) on \\([0,2]\\)?",
      "\\((2/6)(0+4\\cdot1+8)=4\\)."
    ]
  },
  "ap.quad.q03": {
    "source": [
      "f가 C²이고 [a,b]에서 f''≥0이면 복합 사다리꼴 공식과 실제 적분값의 관계는?",
      "볼록함수의 현은 그래프 위에 있다.",
      "근사값이 크거나 같다",
      "근사값이 작거나 같다",
      "항상 같다"
    ],
    "en": [
      "If \\(f\\) is \\(C^2\\) and \\(f''\\ge0\\) on \\([a,b]\\), how does the composite trapezoidal approximation compare to the exact integral?",
      "The chords of a convex function lie above its graph.",
      "The approximation is greater than or equal to the exact integral.",
      "The approximation is less than or equal to the exact integral.",
      "They are always equal."
    ]
  },
  "ap.quad.q04": {
    "source": [
      "[0,1]에서 f(x)=x²에 한 구간 중점 공식을 적용할 때 실제 적분값에서 근사값을 뺀 값은?",
      "1/3−1/4=1/12이다."
    ],
    "en": [
      "For \\(f(x)=x^2\\) on \\([0,1]\\), subtract the one-panel midpoint approximation from the exact integral. What is the result?",
      "\\(1/3-1/4=1/12\\)."
    ]
  },
  "ap.quantum.q01": {
    "source": [
      "정규화 상태 ψ=(3/5,4/5)ᵀ에서 첫 표준기저 상태의 측정 확률은?",
      "Born 규칙에 따라 진폭 절댓값의 제곱이다."
    ],
    "en": [
      "For the normalized state \\(\\psi=(3/5,4/5)^{\\mathsf T}\\), what is the probability of measuring the first standard basis state?",
      "The Born rule gives the squared magnitude of the amplitude."
    ]
  },
  "ap.quantum.q02": {
    "source": [
      "상태 ψ=(1/√2,1/√2)ᵀ와 관측량 A=diag(1,7)의 기댓값은?",
      "(1+7)/2=4이다."
    ],
    "en": [
      "For state \\(\\psi=(1/\\sqrt2,1/\\sqrt2)^{\\mathsf T}\\) and observable \\(A=\\operatorname{diag}(1,7)\\), what is the expectation?",
      "\\((1+7)/2=4\\)."
    ]
  },
  "ap.quantum.q03": {
    "source": [
      "시간독립 자기수반 H에 의해 U(t)=exp(−itH)가 정의될 때 보존되는 것은?",
      "스펙트럼 정리에 의해 U(t)는 unitary이다.",
      "상태의 Hilbert norm",
      "모든 관측량의 기댓값",
      "항상 모든 상태의 방향"
    ],
    "en": [
      "If \\(U(t)=\\exp(-itH)\\) for a time-independent self-adjoint \\(H\\), what is conserved?",
      "The spectral theorem makes \\(U(t)\\) unitary.",
      "The Hilbert norm of the state.",
      "The expectation of every observable.",
      "The direction of every state, always."
    ]
  },
  "ap.quantum.q04": {
    "source": [
      "서로 교환하는 유한차원 Hermitian 행렬 두 개의 성질은?",
      "각 고유공간은 다른 행렬에 대해 불변이다.",
      "공통 직교정규 고유기저가 존재",
      "반드시 같은 고유값",
      "항상 둘 다 스칼라 행렬"
    ],
    "en": [
      "What is true of two commuting finite-dimensional Hermitian matrices?",
      "Each eigenspace is invariant under the other matrix.",
      "They admit a common orthonormal eigenbasis.",
      "They must have the same eigenvalues.",
      "Both are always scalar matrices."
    ]
  },
  "ap.roots.q01": {
    "source": [
      "x²−5=0에 Newton 방법을 x₀=2에서 한 번 적용한 x₁은?",
      "2−(4−5)/4=9/4이다."
    ],
    "en": [
      "Apply Newton's method once to \\(x^2-5=0\\) starting from \\(x_0=2\\). What is \\(x_1\\)?",
      "\\(2-(4-5)/4=9/4\\)."
    ]
  },
  "ap.roots.q02": {
    "source": [
      "길이 16의 초기 이분법 구간을 6회 반으로 줄이면 길이의 역수는?",
      "길이는 16/64=1/4이다."
    ],
    "en": [
      "An initial bisection interval of length \\(16\\) is halved six times. What is the reciprocal of its final length?",
      "The length is \\(16/64=1/4\\)."
    ]
  },
  "ap.roots.q03": {
    "source": [
      "단순근 근처의 Newton 방법에서 일반적인 국소 이차수렴의 핵심 가정은?",
      "Taylor 전개와 비영 도함수가 일차 오차항을 제거한다.",
      "근에서 f'≠0이고 충분한 매끄러움",
      "근에서 f'=0",
      "모든 초기값에서 수렴"
    ],
    "en": [
      "What is the key assumption for the usual local quadratic convergence of Newton's method near a simple root?",
      "Taylor expansion and a nonzero derivative eliminate the first-order error term.",
      "The derivative at the root is nonzero, and the function is sufficiently smooth.",
      "The derivative at the root is zero.",
      "Convergence from every initial value."
    ]
  },
  "ap.roots.q04": {
    "source": [
      "f(x)=x³에 Newton 방법을 x₀=3에서 한 번 적용한 x₁은?",
      "x−x³/(3x²)=2x/3이다."
    ],
    "en": [
      "Apply Newton's method to \\(f(x)=x^3\\) once starting from \\(x_0=3\\). What is \\(x_1\\)?",
      "\\(x-x^3/(3x^2)=2x/3\\)."
    ]
  },
  "ap.sourcecode.q01": {
    "source": [
      "이진 코드 길이 (1,2,2,3)가 prefix code에 가능한가?",
      "Kraft 합은 9/8이다.",
      "불가능",
      "가능하며 완전하다",
      "항상 길이를 유지해 가능"
    ],
    "en": [
      "Can a binary prefix code have codeword lengths \\((1,2,2,3)\\)?",
      "The Kraft sum is \\(9/8\\).",
      "Impossible.",
      "Possible and complete.",
      "Always possible with those lengths."
    ]
  },
  "ap.sourcecode.q02": {
    "source": [
      "확률 (1/2,1/4,1/4)의 기호에 코드 0,10,11을 부여한다. 평균 길이는?",
      "1/2·1+1/4·2+1/4·2=3/2이다."
    ],
    "en": [
      "Assign codewords \\(0,10,11\\) to symbols with probabilities \\((1/2,1/4,1/4)\\). What is the expected length?",
      "\\((1/2)\\cdot1+(1/4)\\cdot2+(1/4)\\cdot2=3/2\\)."
    ]
  },
  "ap.sourcecode.q03": {
    "source": [
      "유한 기호원에서 Huffman 코딩이 최소화하는 것은?",
      "두 최소확률 기호의 결합을 반복하는 최적 탐욕 알고리즘이다.",
      "이진 prefix code 중 기대 코드 길이",
      "항상 최대 코드 길이",
      "기호 entropy 자체"
    ],
    "en": [
      "What does Huffman coding minimize for a finite source?",
      "It is an optimal greedy algorithm that repeatedly combines the two least probable symbols.",
      "Expected codeword length among binary prefix codes.",
      "Always the maximum codeword length.",
      "The entropy of the source itself."
    ]
  },
  "ap.sourcecode.q04": {
    "source": [
      "기호 확률 (1/3,1/3,1/3)인 기호원에서 단일 기호의 최적 이진 prefix code 평균 길이는 entropy와 어떤 관계인가?",
      "최적 길이는 (1,2,2)로 평균 5/3>log₂3이다.",
      "엄격히 크다",
      "같다",
      "작다"
    ],
    "en": [
      "For a source with three equiprobable symbols, how does the optimal binary prefix code's expected length for individual symbols compare with entropy?",
      "The optimal lengths are \\((1,2,2)\\), so the mean is \\(5/3>\\log_2 3\\).",
      "Strictly greater.",
      "Equal.",
      "Smaller."
    ]
  },
  "ap.variational.q01": {
    "source": [
      "J[y]=∫₀¹(y')² dx, y(0)=0, y(1)=3의 최소값은?",
      "y=3x이며 Cauchy–Schwarz로 전역최소이다."
    ],
    "en": [
      "What is the minimum of \\(J[y]=\\int_0^1(y')^2\\,dx\\) subject to \\(y(0)=0,\\ y(1)=3\\)?",
      "The minimizer is \\(y=3x\\), and Cauchy–Schwarz establishes global minimality."
    ]
  },
  "ap.variational.q02": {
    "source": [
      "L(y,y')=(y')²/2+y²/2의 Euler–Lagrange 방정식은?",
      "d/dx(∂L/∂y')−∂L/∂y=0에 대입한다.",
      "y''=y",
      "y''=−y",
      "y'=y²"
    ],
    "en": [
      "What is the Euler–Lagrange equation for \\(L(y,y')=(y')^2/2+y^2/2\\)?",
      "Substitute into \\(\\frac d{dx}\\frac{\\partial L}{\\partial y'}-\\frac{\\partial L}{\\partial y}=0\\).",
      "\\(y''=y\\)",
      "\\(y''=-y\\)",
      "\\(y'=y^2\\)"
    ]
  },
  "ap.variational.q03": {
    "source": [
      "L(q,q',t)가 t에 명시적으로 의존하지 않으면 Euler–Lagrange 해에서 보존되는 양은?",
      "시간 병진 대칭으로 에너지 형태의 양이 보존된다.",
      "q'∂L/∂q'−L",
      "L 자체가 항상 일정",
      "q 자체가 항상 일정"
    ],
    "en": [
      "If \\(L(q,q',t)\\) has no explicit dependence on \\(t\\), which quantity is conserved along Euler–Lagrange solutions?",
      "Time-translation symmetry yields conservation of an energy-like quantity.",
      "\\(q'\\frac{\\partial L}{\\partial q'}-L\\)",
      "\\(L\\) itself is always constant.",
      "\\(q\\) itself is always constant."
    ]
  },
  "ap.variational.q04": {
    "source": [
      "y(0)=0,y(1)=1에서 ∫₀¹(y')² dx를 최소화하는 함수의 x=1/3 값은?",
      "최소화 함수는 y=x이다."
    ],
    "en": [
      "What is the value at \\(x=1/3\\) of the function minimizing \\(\\int_0^1(y')^2\\,dx\\) with \\(y(0)=0,\\ y(1)=1\\)?",
      "The minimizer is \\(y=x\\)."
    ]
  },
  "ca-complete.legacy-1": {
    "source": [
      "데데킨트 절단에서 실수 r을 나타내는 유리수 하집합은?",
      "r보다 작은 모든 유리수가 속하며 최대원소가 없다.",
      "{q∈ℚ : q<r}",
      "{q∈ℚ : q=r}",
      "{q∈ℚ : q>r}"
    ],
    "en": [
      "Which lower set of rationals is the Dedekind cut representing the real number \\(r\\)?",
      "It contains all rationals strictly below \\(r\\), and it has no largest element.",
      "\\(\\{q\\in\\mathbb Q:q<r\\}\\)",
      "\\(\\{q\\in\\mathbb Q:q=r\\}\\)",
      "\\(\\{q\\in\\mathbb Q:q>r\\}\\)"
    ]
  },
  "ca-complete.legacy-2": {
    "source": [
      "코시 수열로 실수를 구성할 때 같은 실수를 나타내는 두 유리수 코시 수열의 조건은?",
      "유한한 초기 차이나 사라지는 근사 오차를 같은 수로 본다.",
      "차가 0으로 수렴한다",
      "모든 항이 같다",
      "첫 항이 같다"
    ],
    "en": [
      "When constructing the reals from Cauchy sequences, when do two rational Cauchy sequences represent the same real number?",
      "Changing finitely many initial terms or adding a vanishing error does not change the represented number.",
      "Their difference converges to zero.",
      "They agree at every term.",
      "They have the same first term."
    ]
  },
  "ca-complete.legacy-3": {
    "source": [
      "유리수 공간의 완비화에서 상수수열 (q,q,…)은 무엇을 나타내는가?",
      "유리수를 완비화 속에 넣는 표준 매장이다.",
      "유리수 q의 실수상",
      "항상 실수 0",
      "무리수 하나"
    ],
    "en": [
      "What does the constant sequence \\((q,q,\\dots)\\) represent in the completion of the rationals?",
      "Constant sequences give the standard embedding of the rationals into the completion.",
      "The image of \\(q\\) in the reals",
      "Always the real number \\(0\\)",
      "An irrational number"
    ]
  },
  "ca-complete.legacy-4": {
    "source": [
      "완비 순서체들 사이의 순서체 동형사상은 유리수 q를 어떻게 보내는가?",
      "1과 사칙연산을 보존하므로 정수와 그 몫이 고정된다.",
      "해당 체의 같은 유리수 q로",
      "항상 −q로",
      "임의의 양수로"
    ],
    "en": [
      "Where does an ordered-field isomorphism between complete ordered fields send a rational number \\(q\\)?",
      "Preserving \\(1\\) and the field operations fixes the integers and their ratios.",
      "To the corresponding rational \\(q\\) in the target field",
      "Always to \\(-q\\)",
      "To an arbitrary positive number"
    ]
  },
  "ca-complete.legacy-5": {
    "source": [
      "두 실수의 아래쪽 유리수 집합이 일치하면 두 실수는?",
      "서로 다른 두 실수 사이에는 유리수가 있어 절단이 달라진다.",
      "같다",
      "서로 반대다",
      "각각 유리수다"
    ],
    "en": [
      "If two real numbers have exactly the same rationals strictly below them, how are they related?",
      "A rational between any two different real numbers would distinguish their cuts.",
      "They are equal.",
      "They are negatives of each other.",
      "They are both rational."
    ]
  },
  "lie.basic.abelian": {
    "source": [
      "abelian Lie algebra의 bracket은?",
      "모든 쌍의 bracket이 0이다.",
      "항등적으로 0",
      "항상 identity",
      "항상 associative product"
    ],
    "en": [
      "What is the bracket of an abelian Lie algebra?",
      "The bracket of every pair is zero.",
      "Identically zero",
      "Always the identity",
      "Always an associative product"
    ]
  },
  "lie.basic.adjoint": {
    "source": [
      "adjoint representation에서 ad_x(y)는?",
      "Jacobi identity로 representation이 된다.",
      "[x,y]",
      "[y,y]",
      "x+y"
    ],
    "en": [
      "In the adjoint representation, what is \\(\\operatorname{ad}_x(y)\\)?",
      "The Jacobi identity makes this a representation.",
      "\\([x,y]\\)",
      "\\([y,y]\\)",
      "\\(x+y\\)"
    ]
  },
  "lie.basic.center": {
    "source": [
      "glₙ(ℂ)의 중심은?",
      "모든 elementary matrix와 commute해야 한다.",
      "scalar matrices",
      "trace-zero matrices 전체",
      "strictly upper triangular matrices"
    ],
    "en": [
      "What is the center of \\(\\mathfrak{gl}_n(\\mathbb C)\\)?",
      "A central matrix must commute with every elementary matrix.",
      "Scalar matrices",
      "All trace-zero matrices",
      "Strictly upper triangular matrices"
    ]
  },
  "lie.basic.comm": {
    "source": [
      "matrix Lie algebra의 bracket은?",
      "associative algebra의 commutator이다.",
      "[A,B]=AB−BA",
      "AB+BA",
      "AB 항상"
    ],
    "en": [
      "What is the bracket of a matrix Lie algebra?",
      "It is the commutator in the associative algebra.",
      "\\([A,B]=AB-BA\\)",
      "\\(AB+BA\\)",
      "\\(AB\\) always"
    ]
  },
  "lie.basic.gl": {
    "source": [
      "gl₄(ℂ)의 차원은?",
      "모든 4×4 행렬의 공간이다."
    ],
    "en": [
      "What is the dimension of \\(\\mathfrak{gl}_4(\\mathbb C)\\)?",
      "It is the space of all \\(4\\times4\\) matrices."
    ]
  },
  "lie.basic.ideal": {
    "source": [
      "Lie ideal I⊆g의 조건은?",
      "quotient bracket을 well-defined하게 한다.",
      "[g,I]⊆I",
      "[I,I]=g",
      "I가 반드시 abelian"
    ],
    "en": [
      "What condition defines a Lie ideal \\(I\\subseteq\\mathfrak g\\)?",
      "It ensures that the quotient bracket is well-defined.",
      "\\([\\mathfrak g,I]\\subseteq I\\)",
      "\\([I,I]=\\mathfrak g\\)",
      "\\(I\\) must be abelian."
    ]
  },
  "lie.basic.jacobi": {
    "source": [
      "Lie bracket의 Jacobi identity는?",
      "bracket의 핵심 항등식이다.",
      "[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0",
      "[x,y]=[y,x] 항상",
      "[x,[y,z]]=0 항상"
    ],
    "en": [
      "What is the Jacobi identity for a Lie bracket?",
      "It is a fundamental bracket identity.",
      "\\([x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0\\)",
      "\\([x,y]=[y,x]\\) always",
      "\\([x,[y,z]]=0\\) always"
    ]
  },
  "lie.basic.quot": {
    "source": [
      "Lie ideal I에 대한 g/I의 bracket은?",
      "ideal 조건으로 대표원 선택과 무관하다.",
      "[x+I,y+I]=[x,y]+I",
      "항상 정의할 수 없음",
      "항상 0"
    ],
    "en": [
      "What is the bracket on \\(\\mathfrak g/I\\) for a Lie ideal \\(I\\)?",
      "The ideal condition ensures independence of the choice of representatives.",
      "\\([x+I,y+I]=[x,y]+I\\)",
      "It is never well-defined.",
      "It is always zero."
    ]
  },
  "lie.basic.sl": {
    "source": [
      "sl₄(ℂ)의 차원은?",
      "trace-zero 조건 하나를 부과한다."
    ],
    "en": [
      "What is the dimension of \\(\\mathfrak{sl}_4(\\mathbb C)\\)?",
      "The trace-zero condition imposes one linear constraint."
    ]
  },
  "lie.basic.trace": {
    "source": [
      "복소 행렬 A,B에 대해 tr([A,B])는?",
      "trace의 순환성이다."
    ],
    "en": [
      "For complex matrices \\(A,B\\), what is \\(\\operatorname{tr}([A,B])\\)?",
      "Use cyclicity of the trace."
    ]
  },
  "lie.root.a1": {
    "source": [
      "root system A₁의 root 개수는?",
      "±α 두 개이다."
    ],
    "en": [
      "How many roots does the root system \\(A_1\\) have?",
      "There are two roots, \\(\\pm\\alpha\\)."
    ]
  },
  "lie.root.a2": {
    "source": [
      "root system A₂의 root 개수는?",
      "simple roots와 그 합 및 음수이다."
    ],
    "en": [
      "How many roots does the root system \\(A_2\\) have?",
      "The simple roots, their sum, and their negatives."
    ]
  },
  "lie.root.a3": {
    "source": [
      "root system A₃의 root 개수는?",
      "e_i−e_j (i≠j), 1≤i,j≤4이다."
    ],
    "en": [
      "How many roots does the root system \\(A_3\\) have?",
      "They are \\(e_i-e_j\\) for \\(i\\ne j\\), \\(1\\le i,j\\le4\\)."
    ]
  },
  "lie.root.b2": {
    "source": [
      "root system B₂의 root 개수는?",
      "±e_i 및 ±e₁±e₂이다."
    ],
    "en": [
      "How many roots does the root system \\(B_2\\) have?",
      "They are \\(\\pm e_i\\) and \\(\\pm e_1\\pm e_2\\)."
    ]
  },
  "lie.root.cartan": {
    "source": [
      "crystallographic root system에서 2(β,α)/(α,α)의 값은?",
      "crystallographic integrality 조건이다.",
      "정수",
      "항상 양수",
      "항상 0"
    ],
    "en": [
      "In a crystallographic root system, what kind of number is \\(2(\\beta,\\alpha)/(\\alpha,\\alpha)\\)?",
      "This is the crystallographic integrality condition.",
      "An integer",
      "Always positive",
      "Always zero"
    ]
  },
  "lie.root.positive": {
    "source": [
      "reduced root system에서 positive root와 negative root의 수는?",
      "α↦−α가 일대일 대응이다.",
      "같다",
      "positive가 항상 두 배",
      "negative가 항상 0"
    ],
    "en": [
      "How do the numbers of positive and negative roots compare in a reduced root system?",
      "The map \\(\\alpha\\mapsto-\\alpha\\) is a bijection.",
      "They are equal.",
      "There are always twice as many positive roots.",
      "There are always zero negative roots."
    ]
  },
  "lie.root.reflect": {
    "source": [
      "root α에 대한 reflection s_α(β)는?",
      "α에 수직인 hyperplane에 대한 reflection이다.",
      "β−2(β,α)/(α,α)·α",
      "β+α 항상",
      "−β 항상"
    ],
    "en": [
      "What is the reflection \\(s_\\alpha(\\beta)\\) associated to a root \\(\\alpha\\)?",
      "It is the reflection across the hyperplane perpendicular to \\(\\alpha\\).",
      "\\(\\beta-\\frac{2(\\beta,\\alpha)}{(\\alpha,\\alpha)}\\alpha\\)",
      "Always \\(\\beta+\\alpha\\)",
      "Always \\(-\\beta\\)"
    ]
  },
  "lie.root.simple": {
    "source": [
      "rank r의 root system에서 simple roots의 개수는?",
      "simple roots는 root span의 기저이다.",
      "r",
      "2r 항상",
      "r² 항상"
    ],
    "en": [
      "How many simple roots are there in a root system of rank \\(r\\)?",
      "The simple roots form a basis of the span of the roots.",
      "\\(r\\)",
      "Always \\(2r\\)",
      "Always \\(r^2\\)"
    ]
  },
  "lie.root.w_a2": {
    "source": [
      "A₂의 Weyl group의 위수는?",
      "S₃와 동형이다."
    ],
    "en": [
      "What is the order of the Weyl group of \\(A_2\\)?",
      "It is isomorphic to \\(S_3\\)."
    ]
  },
  "lie.root.weyl": {
    "source": [
      "Weyl group은 무엇으로 생성되는가?",
      "root system을 보존하는 reflection group이다.",
      "root reflections",
      "translations만",
      "모든 scalar maps"
    ],
    "en": [
      "What generates the Weyl group?",
      "It is a reflection group preserving the root system.",
      "Root reflections",
      "Only translations",
      "All scalar maps"
    ]
  },
  "lie.sl2.adjoint": {
    "source": [
      "sl₂의 adjoint representation의 highest weight는?",
      "e가 weight 2이고 highest weight vector이다."
    ],
    "en": [
      "What is the highest weight of the adjoint representation of \\(\\mathfrak{sl}_2\\)?",
      "\\(e\\) has weight 2 and is a highest-weight vector."
    ]
  },
  "lie.sl2.bracket": {
    "source": [
      "표준 sl₂ triple (e,f,h)에서 [e,f]는?",
      "표준 matrix units를 계산한다.",
      "h",
      "2h",
      "0"
    ],
    "en": [
      "For the standard \\(\\mathfrak{sl}_2\\)-triple \\((e,f,h)\\), what is \\([e,f]\\)?",
      "Compute using the standard matrix units.",
      "\\(h\\)",
      "\\(2h\\)",
      "0"
    ]
  },
  "lie.sl2.dim": {
    "source": [
      "highest weight 5인 복소 sl₂ 기약 유한 차원 module의 차원은?",
      "highest weight n의 기약 차원은 n+1이다."
    ],
    "en": [
      "What is the dimension of the finite-dimensional irreducible complex \\(\\mathfrak{sl}_2\\)-module of highest weight 5?",
      "The irreducible module of highest weight \\(n\\) has dimension \\(n+1\\)."
    ]
  },
  "lie.sl2.he": {
    "source": [
      "표준 sl₂ triple에서 [h,e]는?",
      "weight-raising operator의 관계이다.",
      "2e",
      "−2e",
      "e"
    ],
    "en": [
      "For the standard \\(\\mathfrak{sl}_2\\)-triple, what is \\([h,e]\\)?",
      "This is the relation for the weight-raising operator.",
      "\\(2e\\)",
      "\\(-2e\\)",
      "\\(e\\)"
    ]
  },
  "lie.sl2.hf": {
    "source": [
      "표준 sl₂ triple에서 [h,f]는?",
      "weight-lowering operator의 관계이다.",
      "−2f",
      "2f",
      "h"
    ],
    "en": [
      "For the standard \\(\\mathfrak{sl}_2\\)-triple, what is \\([h,f]\\)?",
      "This is the relation for the weight-lowering operator.",
      "\\(-2f\\)",
      "\\(2f\\)",
      "\\(h\\)"
    ]
  },
  "lie.sl2.tensor": {
    "source": [
      "2차원 standard sl₂ module V의 V⊗V는 복소수 위에서?",
      "Sym²V⊕Λ²V이다.",
      "3차원 기약과 1차원 trivial의 직합",
      "4차원 기약",
      "2차원 기약 두 개"
    ],
    "en": [
      "For the two-dimensional standard \\(\\mathfrak{sl}_2\\)-module \\(V\\), how does \\(V\\otimes V\\) decompose over \\(\\mathbb C\\)?",
      "It is \\(\\operatorname{Sym}^2V\\oplus\\bigwedge^2 V\\).",
      "The direct sum of a three-dimensional irreducible and the one-dimensional trivial module",
      "A four-dimensional irreducible module",
      "Two two-dimensional irreducible modules"
    ]
  },
  "lie.sl2.trivial": {
    "source": [
      "highest weight 0인 sl₂ 기약 module은?",
      "e,f,h가 모두 0으로 작용한다.",
      "1차원 trivial module",
      "0차원 module",
      "2차원 standard module"
    ],
    "en": [
      "What is the irreducible \\(\\mathfrak{sl}_2\\)-module of highest weight 0?",
      "All of \\(e,f,h\\) act by zero.",
      "The one-dimensional trivial module",
      "The zero-dimensional module",
      "The two-dimensional standard module"
    ]
  },
  "lie.sl2.weights": {
    "source": [
      "highest weight 3인 sl₂ 기약 module의 h-weight 집합은?",
      "2씩 감소한다."
    ],
    "en": [
      "What is the set of \\(h\\)-weights of the irreducible \\(\\mathfrak{sl}_2\\)-module of highest weight 3?",
      "The weights decrease in steps of 2."
    ]
  },
  "lie.solvable.derived": {
    "source": [
      "derived series의 다음 항은?",
      "solvability는 derived series의 소멸이다.",
      "g^(i+1)=[g^(i),g^(i)]",
      "[g,g^(i)] 항상",
      "g^(i)⊕g"
    ],
    "en": [
      "What is the next term of the derived series?",
      "Solvability means that the derived series eventually vanishes.",
      "\\(\\mathfrak g^{(i+1)}=[\\mathfrak g^{(i)},\\mathfrak g^{(i)}]\\)",
      "Always \\([\\mathfrak g,\\mathfrak g^{(i)}]\\)",
      "\\(\\mathfrak g^{(i)}\\oplus\\mathfrak g\\)"
    ]
  },
  "lie.solvable.deriveddim": {
    "source": [
      "[x,y]=z, [x,z]=[y,z]=0인 3차원 Heisenberg Lie algebra의 derived algebra 차원은?",
      "z만 생성된다."
    ],
    "en": [
      "What is the dimension of the derived algebra of the three-dimensional Heisenberg Lie algebra with \\([x,y]=z,\\ [x,z]=[y,z]=0\\)?",
      "It is generated by \\(z\\) alone."
    ]
  },
  "lie.solvable.engel": {
    "source": [
      "유한 차원 Lie algebra의 모든 ad_x가 nilpotent이면 Engel 정리에 따라?",
      "Engel theorem이다.",
      "g는 nilpotent",
      "g는 simple",
      "g는 semisimple"
    ],
    "en": [
      "If every \\(\\operatorname{ad}_x\\) of a finite-dimensional Lie algebra is nilpotent, what follows by Engel's theorem?",
      "This is Engel's theorem.",
      "\\(\\mathfrak g\\) is nilpotent.",
      "\\(\\mathfrak g\\) is simple.",
      "\\(\\mathfrak g\\) is semisimple."
    ]
  },
  "lie.solvable.heis": {
    "source": [
      "[x,y]=z, [x,z]=[y,z]=0인 3차원 Heisenberg Lie algebra의 nilpotency class는?",
      "[g,g]=span z이고 다음 bracket은 0이다."
    ],
    "en": [
      "What is the nilpotency class of the three-dimensional Heisenberg Lie algebra with \\([x,y]=z,\\ [x,z]=[y,z]=0\\)?",
      "\\([\\mathfrak g,\\mathfrak g]=\\operatorname{span}(z)\\), and the next bracket is zero."
    ]
  },
  "lie.solvable.lie": {
    "source": [
      "복소 유한 차원 solvable Lie algebra의 비영 유한 차원 representation에 대한 Lie 정리는?",
      "동시에 upper triangularize할 수 있다.",
      "공통 고유벡터가 존재",
      "모든 원소가 diagonalizable",
      "representation이 항상 faithful"
    ],
    "en": [
      "What does Lie's theorem assert about a nonzero finite-dimensional representation of a finite-dimensional solvable complex Lie algebra?",
      "The operators can be simultaneously upper triangularized.",
      "There exists a common eigenvector.",
      "Every element acts diagonalizably.",
      "The representation is always faithful."
    ]
  },
  "lie.solvable.lower": {
    "source": [
      "lower central series의 다음 항은?",
      "nilpotence를 정의하는 series이다.",
      "γ_(i+1)=[g,γ_i]",
      "[γ_i,γ_i] 항상",
      "γ_i+g"
    ],
    "en": [
      "What is the next term of the lower central series?",
      "This series defines nilpotence.",
      "\\(\\gamma_{i+1}=[\\mathfrak g,\\gamma_i]\\)",
      "Always \\([\\gamma_i,\\gamma_i]\\)",
      "\\(\\gamma_i+\\mathfrak g\\)"
    ]
  },
  "lie.solvable.nilsol": {
    "source": [
      "nilpotent Lie algebra는?",
      "derived series가 lower central series에 포함된다.",
      "solvable이다",
      "반드시 semisimple",
      "반드시 abelian"
    ],
    "en": [
      "What is true of a nilpotent Lie algebra?",
      "The derived series is contained in the lower central series.",
      "It is solvable.",
      "It must be semisimple.",
      "It must be abelian."
    ]
  },
  "lie.solvable.two": {
    "source": [
      "[x,y]=y인 2차원 복소 Lie algebra는?",
      "derived series는 소멸하나 lower central series는 span y에서 멈춘다.",
      "solvable이지만 nilpotent가 아님",
      "nilpotent",
      "simple"
    ],
    "en": [
      "What is true of the two-dimensional complex Lie algebra with \\([x,y]=y\\)?",
      "The derived series vanishes, but the lower central series stabilizes at \\(\\operatorname{span}(y)\\).",
      "Solvable but not nilpotent",
      "Nilpotent",
      "Simple"
    ]
  },
  "ode-basic.legacy-1": {
    "source": [
      "(y″)³+y′=t의 미분방정식 차수는?",
      "가장 높은 도함수는 y″이다.",
      "2",
      "3",
      "1"
    ],
    "en": [
      "What is the order of the differential equation \\((y'')^3+y'=t\\)?",
      "The highest derivative is \\(y''\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "ode-basic.legacy-2": {
    "source": [
      "y′=2y, y(0)=3의 해는?",
      "초기값과 도함수 조건을 모두 대입한다.",
      "3e^(2t)",
      "2e^(3t)",
      "3+2t"
    ],
    "en": [
      "What is the solution of \\(y'=2y,\\ y(0)=3\\)?",
      "Substitute into both the initial condition and the differential equation.",
      "\\(3e^{2t}\\)",
      "\\(2e^{3t}\\)",
      "\\(3+2t\\)"
    ]
  },
  "ode-basic.legacy-3": {
    "source": [
      "y′=y(1−y)의 상수해는?",
      "상수해에서는 우변이 0이다.",
      "0과 1",
      "1만 존재",
      "모든 실수"
    ],
    "en": [
      "What are the constant solutions of \\(y'=y(1-y)\\)?",
      "The right-hand side is zero for a constant solution.",
      "0 and 1",
      "Only 1",
      "All real numbers"
    ]
  },
  "ode-basic.legacy-4": {
    "source": [
      "다음 중 y에 관한 선형식은?",
      "y와 도함수의 계수는 독립변수에만 의존할 수 있다.",
      "y′+t²y=sin t",
      "y′+y²=t",
      "yy′=1"
    ],
    "en": [
      "Which of the following equations is linear in \\(y\\)?",
      "The coefficients of \\(y\\) and its derivatives may depend only on the independent variable.",
      "\\(y'+t^2y=\\sin t\\)",
      "\\(y'+y^2=t\\)",
      "\\(yy'=1\\)"
    ]
  },
  "ode-basic.legacy-5": {
    "source": [
      "y′=t−y의 방향장에서 (2,3)을 지나는 해의 기울기는?",
      "주어진 점에서 우변 2−3을 계산한다.",
      "−1",
      "1",
      "5"
    ],
    "en": [
      "In the slope field of \\(y'=t-y\\), what is the slope of the solution through \\((2,3)\\)?",
      "Evaluate the right-hand side \\(2-3\\) at the given point.",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(5\\)"
    ]
  },
  "ode-exist.legacy-1": {
    "source": [
      "y′=f(t,y)에서 초기점 주위의 연속인 f에 어떤 성질을 더하면 국소해의 유일성이 보장되는가?",
      "피카르–린델뢰프 정리는 상태변수의 차이를 제어한다.",
      "y에 대한 국소 립시츠 조건(근방에서 t에 균일)",
      "t에 대한 단조성",
      "f의 양수성"
    ],
    "en": [
      "For \\(y'=f(t,y)\\), what additional property of \\(f\\), continuous near the initial point, guarantees local uniqueness?",
      "The Picard–Lindelöf theorem controls differences in the state variable.",
      "A local Lipschitz condition in \\(y\\), uniformly in \\(t\\) near the initial point",
      "Monotonicity in \\(t\\)",
      "Positivity of \\(f\\)"
    ]
  },
  "ode-exist.legacy-2": {
    "source": [
      "y′=1+y², y(0)=0은 매끄러운 우변을 가진다. 전역해가 보장되는가?",
      "국소 존재와 전역 존재는 별개이다.",
      "아니다. tan t가 유한 시간에 발산한다",
      "항상 전역해이다",
      "초기부터 해가 없다"
    ],
    "en": [
      "The equation \\(y'=1+y^2,\\ y(0)=0\\) has a smooth right-hand side. Is a global solution guaranteed?",
      "Local existence and global existence are distinct.",
      "No. \\(\\tan t\\) blows up in finite time.",
      "There is always a global solution.",
      "No solution exists even initially."
    ]
  },
  "ode-exist.legacy-3": {
    "source": [
      "y′=√(max(y,0)), y(0)=0에서 상수해 이외의 해를 만들 수 있는 이유는?",
      "t≥a에서 포물선이 방정식을 만족하고 0해에 미분 가능하게 이어진다.",
      "0에서 한동안 머문 뒤 y=(t−a)²/4로 출발할 수 있다",
      "0에서 우변이 음수이다",
      "모든 해가 처음부터 선형이다"
    ],
    "en": [
      "For \\(y'=\\sqrt{\\max(y,0)},\\ y(0)=0\\), why can a solution other than the constant solution be constructed?",
      "For \\(t\\ge a\\), the parabola satisfies the equation and joins the zero solution differentiably.",
      "It can stay at zero for a while and then depart along \\(y=(t-a)^2/4\\).",
      "The right-hand side is negative at zero.",
      "All solutions are linear from the outset."
    ]
  },
  "ode-exist.legacy-4": {
    "source": [
      "y(0)=a인 초기값 문제 y′=f(t,y)의 적분식은?",
      "미분방정식을 적분하고 초기값을 넣는다.",
      "y(t)=a+∫₀ᵗf(s,y(s))ds",
      "y(t)=∫₀ᵗy(s)ds",
      "y(t)=a+t f(t,a)"
    ],
    "en": [
      "What is the integral equation for the initial value problem \\(y'=f(t,y),\\ y(0)=a\\)?",
      "Integrate the differential equation and insert the initial value.",
      "\\(y(t)=a+\\int_0^t f(s,y(s))\\,ds\\)",
      "\\(y(t)=\\int_0^t y(s)\\,ds\\)",
      "\\(y(t)=a+tf(t,a)\\)"
    ]
  },
  "ode-exist.legacy-5": {
    "source": [
      "f가 모든 y에서 같은 립시츠 상수 L을 갖는다. 같은 t=0에서 두 해의 초기 차가 d이면 두 해가 모두 존재하는 t≥0에서 차의 상계는?",
      "그뢴월 부등식으로 초기값 의존성을 제어한다.",
      "d exp(Lt)",
      "d−Lt",
      "d/(1+Lt)"
    ],
    "en": [
      "Suppose \\(f\\) has the same Lipschitz constant \\(L\\) for all \\(y\\). If two solutions have initial separation \\(d\\) at \\(t=0\\), what bounds their separation at \\(t\\ge0\\) where both exist?",
      "Grönwall's inequality controls dependence on initial values.",
      "\\(d\\exp(Lt)\\)",
      "\\(d-Lt\\)",
      "\\(d/(1+Lt)\\)"
    ]
  },
  "ode-linsys.legacy-1": {
    "source": [
      "x′=Ax에서 Av=λv이면 초기값 v에서 출발하는 해는?",
      "도함수가 A를 곱한 것과 일치하고 t=0에서 v이다.",
      "e^(λt)v",
      "e^t λv",
      "v+λt"
    ],
    "en": [
      "In \\(x'=Ax\\), if \\(Av=\\lambda v\\), what solution starts at the initial value \\(v\\)?",
      "Its derivative agrees with multiplication by \\(A\\), and its value at \\(t=0\\) is \\(v\\).",
      "\\(e^{\\lambda t}v\\)",
      "\\(e^t\\lambda v\\)",
      "\\(v+\\lambda t\\)"
    ]
  },
  "ode-linsys.legacy-2": {
    "source": [
      "A=diag(−2,3), x(0)=(1,2)일 때 둘째 성분은?",
      "대각계의 둘째 방정식은 x₂′=3x₂이다.",
      "2e^(3t)",
      "2e^(−2t)",
      "3e^(2t)"
    ],
    "en": [
      "If \\(A=\\operatorname{diag}(-2,3)\\) and \\(x(0)=(1,2)\\), what is the second component?",
      "The second equation of the diagonal system is \\(x_2'=3x_2\\).",
      "\\(2e^{3t}\\)",
      "\\(2e^{-2t}\\)",
      "\\(3e^{2t}\\)"
    ]
  },
  "ode-linsys.legacy-3": {
    "source": [
      "기본행렬 Φ(t)의 열은 어떤 성질을 가져야 하나?",
      "각 열이 해이고 계의 전체 해공간을 생성한다.",
      "동차계의 선형독립인 해",
      "항상 단위벡터",
      "모두 같은 초기값"
    ],
    "en": [
      "What property must the columns of a fundamental matrix \\(\\Phi(t)\\) have?",
      "Each column is a solution, and the columns span the system's entire solution space.",
      "Linearly independent solutions of the homogeneous system",
      "Always unit vectors",
      "All have the same initial value"
    ]
  },
  "ode-linsys.legacy-4": {
    "source": [
      "상수행렬 A에 대해 t=0의 행렬지수 e^(tA)는?",
      "멱급수에서 0차항만 남는다.",
      "단위행렬",
      "영행렬",
      "A"
    ],
    "en": [
      "For a constant matrix \\(A\\), what is the matrix exponential \\(e^{tA}\\) at \\(t=0\\)?",
      "Only the degree-zero term of the power series remains.",
      "The identity matrix",
      "The zero matrix",
      "\\(A\\)"
    ]
  },
  "ode-linsys.legacy-5": {
    "source": [
      "x′=Ax+b(t)의 해에서 외력이 만드는 항은?",
      "시각 s의 입력을 e^((t−s)A)로 시각 t까지 전파한다.",
      "∫₀ᵗe^((t−s)A)b(s)ds",
      "e^(tA)b(t)",
      "∫₀ᵗAb(t)ds"
    ],
    "en": [
      "In the solution of \\(x'=Ax+b(t)\\), which term is contributed by the external forcing?",
      "The input at time \\(s\\) is propagated to time \\(t\\) by \\(e^{(t-s)A}\\).",
      "\\(\\int_0^t e^{(t-s)A}b(s)\\,ds\\)",
      "\\(e^{tA}b(t)\\)",
      "\\(\\int_0^t Ab(t)\\,ds\\)"
    ]
  },
  "ode-manifold.legacy-1": {
    "source": [
      "매끄러운 다양체 M의 벡터장 X에서 X(p)는 어디에 속하는가?",
      "적분곡선이 p를 지날 때 가능한 속도 벡터이다.",
      "접공간 TₚM",
      "모든 p에 공통인 법선공간",
      "실수 한 점에만 속한다"
    ],
    "en": [
      "For a vector field \\(X\\) on a smooth manifold \\(M\\), where does \\(X(p)\\) belong?",
      "It is a possible velocity vector of an integral curve passing through \\(p\\).",
      "The tangent space \\(T_pM\\)",
      "A normal space common to all \\(p\\)",
      "Only a single real number"
    ]
  },
  "ode-manifold.legacy-2": {
    "source": [
      "좌표변환 z=φ(x) 아래 x′=F(x)라면 z′는?",
      "곡선 φ(x(t))를 연쇄법칙으로 미분한다.",
      "Dφ(x)F(x)",
      "φ(F(x))",
      "Dφ(x)+F(x)"
    ],
    "en": [
      "Under the coordinate change \\(z=\\phi(x)\\), if \\(x'=F(x)\\), what is \\(z'\\)?",
      "Differentiate the curve \\(\\phi(x(t))\\) using the chain rule.",
      "\\(D\\phi(x)F(x)\\)",
      "\\(\\phi(F(x))\\)",
      "\\(D\\phi(x)+F(x)\\)"
    ]
  },
  "ode-manifold.legacy-3": {
    "source": [
      "자율계의 국소 흐름 Φ에서 정의되는 범위 안의 합성 법칙은?",
      "해의 유일성으로 s 이후 다시 t만큼 흘리는 것은 총 t+s와 같다.",
      "Φₜ∘Φₛ=Φₜ₊ₛ",
      "Φₜ∘Φₛ=Φₜₛ",
      "Φₜ∘Φₛ=Φₜ−ₛ"
    ],
    "en": [
      "For the local flow \\(\\Phi\\) of an autonomous system, what composition law holds wherever defined?",
      "By uniqueness, flowing for time \\(s\\) and then time \\(t\\) is equivalent to flowing for time \\(t+s\\).",
      "\\(\\Phi_t\\circ\\Phi_s=\\Phi_{t+s}\\)",
      "\\(\\Phi_t\\circ\\Phi_s=\\Phi_{ts}\\)",
      "\\(\\Phi_t\\circ\\Phi_s=\\Phi_{t-s}\\)"
    ]
  },
  "ode-manifold.legacy-4": {
    "source": [
      "경계 없는 콤팩트 다양체 위 매끄러운 벡터장의 적분곡선은?",
      "콤팩트성으로 유한 시간 탈출을 배제해 완비성을 얻는다.",
      "양방향으로 모든 실수 시간까지 연장된다",
      "항상 닫힌 궤도이다",
      "모두 고립 평형점이다"
    ],
    "en": [
      "What is true of integral curves of a smooth vector field on a compact manifold without boundary?",
      "Compactness rules out finite-time escape and gives completeness.",
      "They extend in both directions for all real times.",
      "They are always closed orbits.",
      "They are all isolated equilibria."
    ]
  },
  "ode-manifold.legacy-5": {
    "source": [
      "단위구면 위에 접하는 유클리드 공간의 매끄러운 벡터장 F라면 구면 위에서 만족하는 식은?",
      "반지름 제곱의 시간도함수는 2x·F(x)이다.",
      "x·F(x)=0",
      "F(x)=x",
      "x·F(x)=1"
    ],
    "en": [
      "If a smooth vector field \\(F\\) in Euclidean space is tangent to the unit sphere, which equation holds on the sphere?",
      "The time derivative of the squared radius is \\(2x\\cdot F(x)\\).",
      "\\(x\\cdot F(x)=0\\)",
      "\\(F(x)=x\\)",
      "\\(x\\cdot F(x)=1\\)"
    ]
  },
  "ode-proof.legacy-1": {
    "source": [
      "완비 거리공간에서 수축사상의 반복열이 수렴한다는 것을 보일 때 주로 쓰는 것은?",
      "수축률 q<1이므로 꼬리 거리의 합을 제어할 수 있다.",
      "연속한 차이들을 기하급수로 합산하여 코시성을 보인다",
      "반복열이 처음부터 상수임을 보인다",
      "사상이 전단사임을 먼저 보인다"
    ],
    "en": [
      "What is the main argument for convergence of the sequence of iterates of a contraction on a complete metric space?",
      "Because the contraction factor satisfies \\(q<1\\), the sum of the tail distances can be controlled.",
      "Sum consecutive differences using a geometric series to establish the Cauchy property.",
      "Show that the sequence is constant from the outset.",
      "First show that the map is bijective."
    ]
  },
  "ode-proof.legacy-2": {
    "source": [
      "두 해의 차이 d(t)≥0이 t≥0에서 d(t)≤L∫₀ᵗd(s)ds이면 결론은? (d 연속, L≥0)",
      "그뢴월 부등식에서 초기 오차 항이 0이다.",
      "d(t)=0",
      "d(t)≥1",
      "d(t)=Lt"
    ],
    "en": [
      "Suppose the difference between two solutions satisfies \\(d(t)\\ge0\\) and \\(d(t)\\le L\\int_0^t d(s)\\,ds\\) for \\(t\\ge0\\), where \\(d\\) is continuous and \\(L\\ge0\\). What follows?",
      "In Grönwall's inequality, the initial error term is zero.",
      "\\(d(t)=0\\)",
      "\\(d(t)\\ge1\\)",
      "\\(d(t)=Lt\\)"
    ]
  },
  "ode-proof.legacy-3": {
    "source": [
      "피카르 반복의 극한을 적분식에 대입할 때 반복열의 균등수렴과 f의 연속성이 하는 역할은?",
      "콤팩트 영역에서의 균등연속성과 균등수렴으로 적분 오차를 제어한다.",
      "적절한 콤팩트 영역에서 피적분함수의 극한과 적분을 교환한다",
      "적분구간을 무한대로 늘린다",
      "극한함수가 상수임을 보인다"
    ],
    "en": [
      "When substituting the limit of Picard iterates into the integral equation, what roles do uniform convergence of the iterates and continuity of \\(f\\) play?",
      "Uniform continuity on a compact region and uniform convergence control the integration error.",
      "They permit exchanging the limit of the integrands with integration on a suitable compact region.",
      "They extend the integration interval to infinity.",
      "They show that the limit function is constant."
    ]
  },
  "ode-proof.legacy-4": {
    "source": [
      "국소 유일해들을 서로 겹치는 시간 구간에서 이어 붙일 수 있는 이유는?",
      "초기점 위치를 겹치는 구간 안으로 바꾸어 유일성을 적용한다.",
      "겹치는 구간 안 한 점에서 값이 같으면 유일성으로 일치한다",
      "모든 국소해가 선형이기 때문이다",
      "항상 초깃값이 0이기 때문이다"
    ],
    "en": [
      "Why can locally unique solutions be joined on overlapping time intervals?",
      "Move the initial point into the overlapping interval and apply uniqueness.",
      "If their values agree at one point of the overlap, uniqueness makes them agree there throughout.",
      "All local solutions are linear.",
      "The initial value is always zero."
    ]
  },
  "ode-proof.legacy-5": {
    "source": [
      "열린 상태공간 안의 콤팩트 집합에 해가 계속 머문다. 자율 C¹ 벡터장에서 유한한 최대 순방향 시간을 배제하는 논리는?",
      "경계나 무한대로 탈출하지 않아 국소 존재 정리로 끝점 너머로 연장한다.",
      "콤팩트성으로 국소 연장 시간을 균일하게 확보한다",
      "그 집합 안의 벡터장이 항상 0이다",
      "모든 해가 직선이기 때문이다"
    ],
    "en": [
      "A solution remains in a compact subset of an open state space. For an autonomous \\(C^1\\) vector field, what argument rules out a finite maximal forward existence time?",
      "Since the solution escapes neither to the boundary nor to infinity, the local existence theorem extends it beyond the endpoint.",
      "Compactness provides a uniform local extension time.",
      "The vector field is always zero on that set.",
      "All solutions are straight lines."
    ]
  },
  "rep.character.abelian5": {
    "source": [
      "위수 5인 cyclic group의 complex irreducible characters 개수는?",
      "모든 conjugacy class가 singleton이다."
    ],
    "en": [
      "How many complex irreducible characters does a cyclic group of order \\(5\\) have?",
      "Every conjugacy class is a singleton."
    ]
  },
  "rep.character.class": {
    "source": [
      "character가 class function인 이유는?",
      "trace는 similarity invariant이다.",
      "켤레 원소의 표현행렬이 닮음이다",
      "모든 표현행렬이 항등행렬이다",
      "군이 반드시 아벨군이다"
    ],
    "en": [
      "Why is a character a class function?",
      "Trace is invariant under similarity.",
      "The matrices representing conjugate elements are similar.",
      "All representing matrices are identity matrices.",
      "The group must be abelian."
    ]
  },
  "rep.character.classcount": {
    "source": [
      "유한군 G의 서로 동형이 아닌 복소 기약 representation 개수는?",
      "기약 characters가 class functions의 정규직교기저를 이룬다.",
      "G의 켤레류 개수",
      "항상 |G|",
      "항상 1"
    ],
    "en": [
      "How many pairwise nonisomorphic complex irreducible representations does a finite group \\(G\\) have?",
      "The irreducible characters form an orthonormal basis of the space of class functions.",
      "The number of conjugacy classes of \\(G\\).",
      "The order of \\(G\\), always.",
      "\\(1\\) always"
    ]
  },
  "rep.character.degree": {
    "source": [
      "유한군의 유한 차원 복소 representation V의 character χ(e)는?",
      "항등행렬의 trace이다.",
      "dim V",
      "0 항상",
      "|G| 항상"
    ],
    "en": [
      "What is \\(\\chi(e)\\) for the character of a finite-dimensional complex representation \\(V\\) of a finite group?",
      "It is the trace of the identity matrix.",
      "\\(\\dim V\\)",
      "\\(0\\) always",
      "The order of \\(G\\), always."
    ]
  },
  "rep.character.dual": {
    "source": [
      "유한군 복소 representation V의 dual character는?",
      "ρ(g⁻¹)의 trace이며 unitary representation으로 볼 수 있다.",
      "χ_V의 complex conjugate",
      "χ_V 항상",
      "−χ_V"
    ],
    "en": [
      "What is the character of the dual of a complex representation \\(V\\) of a finite group?",
      "It is the trace of \\(\\rho(g^{-1})\\); the representation can be made unitary.",
      "The complex conjugate of \\(\\chi_V\\).",
      "\\(\\chi_V\\) always",
      "\\(-\\chi_V\\)"
    ]
  },
  "rep.character.multiplicity": {
    "source": [
      "complex representation V의 character χ와 irreducible character ψ의 inner product ⟨χ,ψ⟩는?",
      "irreducible characters의 orthonormality이다.",
      "ψ의 multiplicity",
      "항상 dim V",
      "항상 0"
    ],
    "en": [
      "For the character \\(\\chi\\) of a complex representation \\(V\\) and an irreducible character \\(\\psi\\), what is the inner product \\(\\langle\\chi,\\psi\\rangle\\)?",
      "This follows from orthonormality of the irreducible characters.",
      "The multiplicity of \\(\\psi\\) in \\(\\chi\\).",
      "Always \\(\\dim V\\).",
      "Always \\(0\\)."
    ]
  },
  "rep.character.ortho": {
    "source": [
      "유한군 G의 서로 다른 복소 기약 characters의 표준 내적은?",
      "character orthogonality이다."
    ],
    "en": [
      "What is the standard inner product of two distinct complex irreducible characters of a finite group \\(G\\)?",
      "This is character orthogonality."
    ]
  },
  "rep.character.reg": {
    "source": [
      "위수 9인 유한군의 complex regular character가 비항등 원소에서 갖는 값은?",
      "left multiplication에 fixed point가 없다."
    ],
    "en": [
      "What is the value of the complex regular character of a group of order \\(9\\) at a nonidentity element?",
      "Left multiplication has no fixed point."
    ]
  },
  "rep.character.regular-mult": {
    "source": [
      "차원 3인 complex irreducible representation의 regular representation 내 multiplicity는?",
      "regular character와의 inner product는 dimension이다."
    ],
    "en": [
      "What is the multiplicity of a complex irreducible representation of dimension \\(3\\) in the regular representation?",
      "Its inner product with the regular character equals its dimension."
    ]
  },
  "rep.character.s3": {
    "source": [
      "S₃의 서로 동형이 아닌 복소 기약 representation의 차원을 비감소 순으로 입력하라.",
      "trivial, sign, 2차원 standard representation이며 제곱합은 6이다."
    ],
    "en": [
      "Enter the dimensions of the pairwise nonisomorphic complex irreducible representations of \\(S_3\\) in nondecreasing order.",
      "They are the trivial, sign, and two-dimensional standard representations; the sum of their squared dimensions is \\(6\\)."
    ]
  },
  "rep.character.sum": {
    "source": [
      "같은 군의 유한차원 representations V,W에 대해 V⊕W의 character는?",
      "블록 대각행렬 trace의 합이다.",
      "χ_V+χ_W",
      "χ_Vχ_W",
      "χ_V−χ_W"
    ],
    "en": [
      "What is the character of \\(V\\oplus W\\) for finite-dimensional representations of the same group?",
      "The trace of a block diagonal matrix is the sum of the traces of its blocks.",
      "\\(\\chi_V+\\chi_W\\)",
      "\\(\\chi_V\\chi_W\\)",
      "\\(\\chi_V-\\chi_W\\)"
    ]
  },
  "rep.character.sumdim": {
    "source": [
      "위수 12인 유한군의 서로 동형이 아닌 복소 기약 representations의 차원 제곱합은?",
      "regular representation의 각 기약 중복도는 그 차원이다."
    ],
    "en": [
      "What is the sum of the squares of the dimensions of the pairwise nonisomorphic complex irreducible representations of a finite group of order \\(12\\)?",
      "Each irreducible occurs in the regular representation with multiplicity equal to its dimension."
    ]
  },
  "rep.character.tensor": {
    "source": [
      "같은 군과 같은 체 위 유한차원 representations V,W에 대해 V⊗W의 character는?",
      "텐서곱 선형변환의 trace는 trace의 곱이다.",
      "χ_Vχ_W",
      "χ_V+χ_W",
      "0 항상"
    ],
    "en": [
      "What is the character of \\(V\\otimes W\\) for finite-dimensional representations of the same group over the same field?",
      "The trace of a tensor product of linear maps is the product of their traces.",
      "\\(\\chi_V\\chi_W\\)",
      "\\(\\chi_V+\\chi_W\\)",
      "\\(0\\) always"
    ]
  },
  "rep.induction.dimension": {
    "source": [
      "유한군 G의 부분군 H와 d차원 복소 H-representation V에 대해 dim Ind_H^G V는?",
      "ℂ[G]는 right ℂ[H]-module로 rank [G:H]인 자유가군이다.",
      "[G:H]d",
      "d/[G:H]",
      "|H|d 항상"
    ],
    "en": [
      "For a subgroup \\(H\\le G\\) of a finite group and a \\(d\\)-dimensional complex \\(H\\)-representation \\(V\\), what is \\(\\dim\\operatorname{Ind}_H^G V\\)?",
      "\\(\\mathbb C[G]\\) is a free right \\(\\mathbb C[H]\\)-module of rank \\([G:H]\\).",
      "\\([G:H]d\\)",
      "\\(d/[G:H]\\)",
      "The order of \\(H\\) times \\(d\\), always."
    ]
  },
  "rep.induction.frobenius": {
    "source": [
      "Frobenius reciprocity에서 Hom_G(Ind_H^G U,V)는 무엇과 자연동형인가?",
      "induction은 restriction의 left adjoint이다.",
      "Hom_H(U,Res_H^G V)",
      "Hom_H(Res_H^G V,U) 항상",
      "Hom_G(V,Ind_H^G U) 항상"
    ],
    "en": [
      "In Frobenius reciprocity, to what is \\(\\operatorname{Hom}_G(\\operatorname{Ind}_H^G U,V)\\) naturally isomorphic?",
      "Induction is left adjoint to restriction.",
      "\\(\\operatorname{Hom}_H(U,\\operatorname{Res}_H^G V)\\)",
      "\\(\\operatorname{Hom}_H(\\operatorname{Res}_H^G V,U)\\) always",
      "\\(\\operatorname{Hom}_G(V,\\operatorname{Ind}_H^G U)\\) always"
    ]
  },
  "rep.induction.index": {
    "source": [
      "[G:H]=5이고 dim V=3일 때 dim Ind_H^G V는?",
      "index와 원래 차원의 곱이다."
    ],
    "en": [
      "If \\([G:H]=5\\) and \\(\\dim V=3\\), what is \\(\\dim\\operatorname{Ind}_H^G V\\)?",
      "Multiply the index by the original dimension."
    ]
  },
  "rep.induction.perm": {
    "source": [
      "H의 trivial representation을 유한군 G로 induce하면?",
      "좌잉여류를 기저로 하는 자연스러운 G-작용이다.",
      "G/H 좌잉여류 위 permutation representation",
      "H의 regular representation",
      "항상 기약 representation"
    ],
    "en": [
      "What is obtained by inducing the trivial representation of \\(H\\) to a finite group \\(G\\)?",
      "It is the natural \\(G\\)-action on a basis indexed by left cosets.",
      "The permutation representation on the left cosets \\(G/H\\).",
      "The regular representation of \\(H\\).",
      "An irreducible representation in every case."
    ]
  },
  "rep.induction.regular": {
    "source": [
      "자명부분군 {e}의 1차원 자명 복소 representation을 G로 induce하면?",
      "ℂ[G]⊗_ℂℂ≅ℂ[G]이다.",
      "regular representation",
      "항상 trivial representation",
      "항상 sign representation"
    ],
    "en": [
      "What is obtained by inducing the one-dimensional trivial complex representation of the trivial subgroup \\(\\{e\\}\\) to \\(G\\)?",
      "\\(\\mathbb C[G]\\otimes_{\\mathbb C}\\mathbb C\\cong\\mathbb C[G]\\).",
      "The regular representation.",
      "Always the trivial representation.",
      "Always the sign representation."
    ]
  },
  "rep.induction.restrict": {
    "source": [
      "G-representation V를 H≤G로 restriction하면 underlying vector space는?",
      "작용의 정의역만 H로 제한한다.",
      "그대로 V이다",
      "항상 차원이 [G:H]배가 된다",
      "항상 영공간이 된다"
    ],
    "en": [
      "What is the underlying vector space when a \\(G\\)-representation \\(V\\) is restricted to \\(H\\le G\\)?",
      "Only the domain of the group action is restricted to \\(H\\).",
      "It is still \\(V\\).",
      "Its dimension always increases by a factor of \\([G:H]\\).",
      "It is always the zero space."
    ]
  },
  "rep.induction.transitive": {
    "source": [
      "K≤H≤G인 유한군에서 induction의 transitivity는?",
      "군대수 위 tensor product의 결합성을 이용한다.",
      "Ind_H^G(Ind_K^H U)≅Ind_K^G U",
      "Ind_H^G(Ind_K^H U)≅U 항상",
      "Ind_H^G(Ind_K^H U)=0 항상"
    ],
    "en": [
      "What is transitivity of induction for finite groups \\(K\\le H\\le G\\)?",
      "Use associativity of the tensor product over group algebras.",
      "\\(\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)\\cong\\operatorname{Ind}_K^G U\\)",
      "\\(\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)\\cong U\\) always",
      "\\(\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)=0\\) always"
    ]
  },
  "rep.induction.trivial": {
    "source": [
      "유한군 G의 H≤G에 대해 Ind_H^G 1_H에서 trivial G-representation의 중복도는?",
      "Frobenius reciprocity로 ⟨1_H,Res 1_G⟩=1이다."
    ],
    "en": [
      "For a subgroup \\(H\\le G\\) of a finite group, what is the multiplicity of the trivial \\(G\\)-representation in \\(\\operatorname{Ind}_H^G1_H\\)?",
      "Frobenius reciprocity gives \\(\\langle1_H,\\operatorname{Res}_H^G1_G\\rangle=1\\)."
    ]
  }
});
