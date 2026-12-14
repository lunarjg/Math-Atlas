// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sp04.davies.ch03.q01": {
    "source": [
      "\\(L^2(\\mathbb R)\\)에서 평행이동과 교환하는 유계 연산자의 Fourier 표현은?",
      "Fourier 변환은 평행이동을 문자 함수에 의한 곱셈으로 바꾸며, 그 교환자는 유계 가측 승수이다.",
      "미분",
      "\\(L^\\infty\\) 함수에 의한 곱셈",
      "점 평가",
      "항상 유한 계수 사영"
    ],
    "en": [
      "What is the Fourier representation of a bounded operator on \\(L^2(\\mathbb R)\\) commuting with all translations?",
      "The Fourier transform diagonalizes translations; their commutant consists of essentially bounded measurable multipliers.",
      "Differentiation",
      "Multiplication by an \\(L^\\infty\\) function",
      "Point evaluation",
      "Always a finite-rank projection"
    ]
  },
  "sp04.davies.ch03.q02": {
    "source": [
      "승수 \\(m(\\xi)=e^{-\\xi^2}\\)의 스펙트럼은?",
      "본질적 치역은 양 끝점을 포함한 닫힌 구간이다.",
      "\\((0,1]\\)",
      "\\(\\{0,1\\}\\)",
      "\\([0,1]\\)",
      "\\(\\mathbb R\\)"
    ],
    "en": [
      "What is the spectrum of the multiplier \\(m(\\xi)=e^{-\\xi^2}\\)?",
      "The essential range is the closed interval including both endpoints.",
      "\\((0,1]\\)",
      "\\(\\{0,1\\}\\)",
      "\\([0,1]\\)",
      "\\(\\mathbb R\\)"
    ]
  },
  "sp04.davies.ch03.q03": {
    "source": [
      "\\(L^2(\\mathbb R)\\)에서 승수 \\(m(\\xi)=\\mathbf1_{[0,1]}(\\xi)\\)인 연산자는?",
      "실수값 멱등 승수이므로 직교사영이며 치역은 무한차원이다.",
      "직교사영",
      "유니터리",
      "계수 1 연산자",
      "영연산자"
    ],
    "en": [
      "Which describes the operator on \\(L^2(\\mathbb R)\\) with multiplier \\(m(\\xi)=\\mathbf1_{[0,1]}(\\xi)\\)?",
      "The real idempotent multiplier defines an orthogonal projection with infinite-dimensional range.",
      "Orthogonal projection",
      "Unitary",
      "Rank-one operator",
      "Zero operator"
    ]
  },
  "sp04.davies.ch03.q04": {
    "source": [
      "\\(m(\\xi)=\\xi/(1+|\\xi|)\\)인 승수에서 \\(1\\)은 어떤 스펙트럼에 속하는가?",
      "1을 취하는 점이 없으므로 단사이고 치역은 조밀하다. 큰 양의 주파수에서 1에 접근하므로 아래로 유계가 아니어서 전사가 아니다.",
      "점 스펙트럼",
      "잔여 스펙트럼",
      "레졸벤트 집합",
      "연속 스펙트럼"
    ],
    "en": [
      "For the multiplier \\(m(\\xi)=\\xi/(1+|\\xi|)\\), how is \\(1\\) classified spectrally?",
      "The shifted multiplier is injective with dense range, but is not bounded below because the symbol approaches 1 at large positive frequencies. It is not surjective.",
      "Point spectrum",
      "Residual spectrum",
      "Resolvent set",
      "Continuous spectrum"
    ]
  },
  "sp04.davies.ch03.q05": {
    "source": [
      "\\(L^2(\\mathbb R)\\) 위의 영이 아닌 유계 Fourier 승수가 콤팩트일 수 있는가?",
      "어떤 양의 하한을 갖는 양의 측도 집합을 서로소 양의 측도 부분집합들로 나누면 정규화 지시함수들의 상은 서로 직교하고 노름이 아래로 유계이다.",
      "승수가 연속이면 가능",
      "불가능",
      "승수가 유계 지지집합을 가지면 가능",
      "승수가 실수이면 항상 가능"
    ],
    "en": [
      "Can a nonzero bounded Fourier multiplier on \\(L^2(\\mathbb R)\\) be compact?",
      "Split a positive-measure set on which the symbol is bounded away from zero into disjoint positive-measure subsets. The images of normalized indicators are orthogonal and bounded away from zero.",
      "Yes, if the symbol is continuous",
      "No",
      "Yes, if the symbol has bounded support",
      "Always, if the symbol is real"
    ]
  },
  "sp04.davies.ch03.q06": {
    "source": [
      "승수 \\(m(\\xi)=3\\cos\\xi-4i\\sin\\xi\\)의 연산자 노름을 구하라. 답은 정수로 입력하라.",
      "\\(|m|^2=9\\cos^2\\xi+16\\sin^2\\xi\\)의 본질적 상한은 16이다."
    ],
    "en": [
      "Find the operator norm of the multiplier \\(m(\\xi)=3\\cos\\xi-4i\\sin\\xi\\). Enter an integer.",
      "The essential supremum of \\(|m|^2=9\\cos^2\\xi+16\\sin^2\\xi\\) is 16."
    ]
  },
  "sp04.davies.ch03.q07": {
    "source": [
      "\\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 승수 \\(m(n)=n^2-9\\)의 최대 정의역 연산자의 핵 차원을 구하라. 답은 정수로 입력하라.",
      "영점은 \\(n=\\pm3\\)뿐이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\), find the kernel dimension of the maximal multiplier operator with symbol \\(m(n)=n^2-9\\). Enter an integer.",
      "The only zeros are \\(n=\\pm3\\)."
    ]
  },
  "sp04.davies.ch03.q08": {
    "source": [
      "원 위의 유계 승수 \\(m(n)=1/(1+n^2)\\)에 대해 \\(T-\\frac15 I\\)의 핵과 여핵 차원의 합을 구하라. 답은 정수로 입력하라.",
      "영점은 \\(n=\\pm2\\)이고 나머지 승수는 0에서 균일하게 떨어져 있다. 치역은 닫혀 있고 여핵도 차원 2이다."
    ],
    "en": [
      "For the bounded circle multiplier \\(m(n)=1/(1+n^2)\\), find the sum of the kernel and cokernel dimensions of \\(T-\\frac15 I\\). Enter an integer.",
      "The zeros occur at \\(n=\\pm2\\); all other shifted values are uniformly separated from zero. The range is closed and the cokernel also has dimension 2."
    ]
  },
  "sp04.davies.ch03.q09": {
    "source": [
      "\\(L^2(\\mathbb R)\\) 위의 유계 푸리에 승수가 유니터리이면 자기수반이다.",
      "기호 \\(m(\\xi)=e^{i\\xi}\\)의 절댓값은 \\(1\\)이므로 유니터리 승수를 준다. 수반의 기호는 \\(e^{-i\\xi}\\)로, 양의 측도를 갖는 집합에서 원래 기호와 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a bounded multiplier with symbol \\(m\\) on \\(L^2(\\mathbb R)\\) is unitary, then it is self-adjoint.",
      "The symbol \\(m(\\xi)=e^{i\\xi}\\) has modulus \\(1\\) and gives a unitary multiplier. Its adjoint has symbol \\(e^{-i\\xi}\\), which differs on a set of positive measure.",
      "True",
      "False"
    ]
  },
  "sp04.davies.ch05.q01": {
    "source": [
      "유계 자기수반 연산자의 스펙트럼은 어디에 포함되는가?",
      "자기수반성에 의해 비실수는 레졸벤트 집합에 속한다.",
      "\\(\\mathbb R\\)",
      "\\(i\\mathbb R\\)",
      "단위원",
      "양의 실수만"
    ],
    "en": [
      "Where is the spectrum of a bounded self-adjoint operator contained?",
      "Self-adjointness implies that every nonreal number belongs to the resolvent set.",
      "\\(\\mathbb R\\)",
      "\\(i\\mathbb R\\)",
      "Unit circle",
      "Positive reals only"
    ]
  },
  "sp04.davies.ch05.q02": {
    "source": [
      "유계 연산자 \\(A\\)가 \\(A^3=0\\)을 만족하고 공간이 영이 아니면 스펙트럼은?",
      "비영 복소수에서는 유한 Neumann 급수로 역을 구할 수 있고 0에서는 가역일 수 없다.",
      "\\(\\{1\\}\\)",
      "공집합",
      "\\(\\{0\\}\\)",
      "닫힌 단위원판"
    ],
    "en": [
      "If a bounded operator \\(A\\) on a nonzero space satisfies \\(A^3=0\\), what is its spectrum?",
      "A finite Neumann series gives the inverse at every nonzero complex number, while A cannot be invertible.",
      "\\(\\{1\\}\\)",
      "Empty set",
      "\\(\\{0\\}\\)",
      "Closed unit disk"
    ]
  },
  "sp04.davies.ch05.q03": {
    "source": [
      "정규 연산자 \\(A\\)의 스펙트럼이 \\(\\{-2,3\\}\\)이면 \\(\\|(A-iI)^{-1}\\|\\)은?",
      "정규 연산자의 레졸벤트 노름은 스펙트럼까지 거리의 역수이며 최소 거리는 제곱근 5이다.",
      "\\(1/\\sqrt{10}\\)",
      "\\(1/\\sqrt5\\)",
      "\\(\\sqrt5\\)",
      "\\(1\\)"
    ],
    "en": [
      "If a normal operator \\(A\\) has spectrum \\(\\{-2,3\\}\\), what is \\(\\|(A-iI)^{-1}\\|\\)?",
      "For a normal operator the resolvent norm is the reciprocal of the spectral distance, which is the square root of 5.",
      "\\(1/\\sqrt{10}\\)",
      "\\(1/\\sqrt5\\)",
      "\\(\\sqrt5\\)",
      "\\(1\\)"
    ]
  },
  "sp04.davies.ch05.q04": {
    "source": [
      "복소 힐베르트 공간 위의 유계 연산자 \\(D\\)의 스펙트럼이 \\(\\sigma(D)=[-2,1]\\)이다. 공간의 두 복사본 위 연산자 \\(T=\\begin{pmatrix}D&I\\\\0&D\\end{pmatrix}\\)의 스펙트럼은?",
      "\\(\\lambda\\notin\\sigma(D)\\)이면 블록 역행렬을 구할 수 있다. \\(T-\\lambda I\\)가 가역이면 \\((x,0)\\) 꼴의 벡터에 대한 단사성으로 \\(D-\\lambda I\\)가 단사이고, 둘째 성분의 전사성으로 전사이다. 유계 역정리에 의해 \\(\\lambda\\notin\\sigma(D)\\)이다.",
      "\\([-2,2]\\)",
      "\\([-1,2]\\)",
      "\\([-2,1]\\cup\\{2\\}\\)",
      "\\([-2,1]\\)"
    ],
    "en": [
      "Let \\(D\\) be a bounded operator on a complex Hilbert space with \\(\\sigma(D)=[-2,1]\\). Which is the spectrum of \\(T=\\begin{pmatrix}D&I\\\\0&D\\end{pmatrix}\\) on two copies of the space?",
      "For \\(\\lambda\\notin\\sigma(D)\\), block inversion works. If \\(T-\\lambda I\\) were invertible, its injectivity on vectors \\((x,0)\\) would force \\(D-\\lambda I\\) to be injective; surjectivity in the second component would force it to be surjective. The bounded inverse theorem then puts \\(\\lambda\\) outside \\(\\sigma(D)\\).",
      "\\([-2,2]\\)",
      "\\([-1,2]\\)",
      "\\([-2,1]\\cup\\{2\\}\\)",
      "\\([-2,1]\\)"
    ]
  },
  "sp04.davies.ch05.q05": {
    "source": [
      "\\(A=\\begin{pmatrix}0&8\\\\0&0\\end{pmatrix}\\)에 대해 \\(\\|(I-A)^{-1}\\|\\)의 올바른 판정은?",
      "\\(A^2=0\\)이므로 역은 \\(I+A\\)이다. 두 번째 단위벡터에 적용하면 노름이 \\(\\sqrt{65}\\)이므로 8보다 크다.",
      "8보다 크다",
      "정확히 1이다",
      "1보다 작다",
      "역이 존재하지 않는다"
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}0&8\\\\0&0\\end{pmatrix}\\), which statement about \\(\\|(I-A)^{-1}\\|\\) is correct?",
      "Since \\(A^2=0\\), the inverse is \\(I+A\\). Applying it to the second unit vector gives norm \\(\\sqrt{65}\\), exceeding 8.",
      "Greater than 8",
      "Exactly 1",
      "Less than 1",
      "The inverse does not exist"
    ]
  },
  "sp04.davies.ch05.q06": {
    "source": [
      "대각 연산자 \\(A=\\operatorname{diag}(-5,2,4)\\)의 스펙트럼 반지름을 구하라. 답은 정수로 입력하라.",
      "고윳값 절댓값의 최댓값이다."
    ],
    "en": [
      "Find the spectral radius of \\(A=\\operatorname{diag}(-5,2,4)\\). Enter an integer.",
      "Take the maximum absolute eigenvalue."
    ]
  },
  "sp04.davies.ch05.q07": {
    "source": [
      "\\(A=\\operatorname{diag}(-3,1,4)\\)에 대해 \\(A^2-2A\\)의 최소 고윳값을 구하라. 답은 정수로 입력하라.",
      "스펙트럼 사상으로 고윳값은 15, -1, 8이다."
    ],
    "en": [
      "Find the smallest eigenvalue of \\(A^2-2A\\) for \\(A=\\operatorname{diag}(-3,1,4)\\). Enter an integer.",
      "Spectral mapping gives eigenvalues 15, -1, and 8."
    ]
  },
  "sp04.davies.ch05.q08": {
    "source": [
      "\\(S\\)가 단측 전방 이동일 때 \\(S^3-\\frac18 I\\)의 Fredholm 지수(핵 차원 빼기 여핵 차원)를 구하라. 답은 정수로 입력하라.",
      "아래로 유계이므로 핵은 0이고 치역은 닫혀 있다. 수반 핵의 수열은 세 초기값으로 결정되는 점화식을 만족하며 각 부분수열은 공비 1/8로 감소한다. 여핵 차원은 3이다."
    ],
    "en": [
      "For the unilateral forward shift \\(S\\), find the Fredholm index (kernel dimension minus cokernel dimension) of \\(S^3-\\frac18 I\\). Enter an integer.",
      "The operator is bounded below, so its kernel is zero and its range closed. The adjoint kernel satisfies a recurrence determined by three initial values, with each subsequence decaying by a factor of 1/8. The cokernel dimension is 3."
    ]
  },
  "sp04.davies.ch05.q09": {
    "source": [
      "유계 연산자 \\(A,B\\)에 대해 \\(\\sigma(A+B)\\subseteq\\sigma(A)+\\sigma(B)\\)가 항상 성립한다.",
      "\\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), \\(B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\)는 각각 스펙트럼이 \\(\\{0\\}\\)이지만 합의 고윳값은 \\(\\pm1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For bounded operators \\(A,B\\), must \\(\\sigma(A+B)\\subseteq\\sigma(A)+\\sigma(B)\\) always hold?",
      "Take \\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\) and \\(B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\). Each has spectrum \\(\\{0\\}\\), but their sum has eigenvalues \\(\\pm1\\).",
      "True",
      "False"
    ]
  }
});
