// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa07.conway.ch02.q01": {
    "source": [
      "유계 연산자 \\(T\\)의 핵의 직교여공간은?",
      "수반의 정의에 의해 상의 직교여공간이 핵이다. 다시 직교여공간을 취한다.",
      "\\(\\ker T^*\\)",
      "\\(\\overline{\\operatorname{ran}T^*}\\)",
      "\\(\\operatorname{ran}T\\)",
      "\\(\\ker T\\)"
    ],
    "en": [
      "What is the orthogonal complement of the kernel of a bounded operator \\(T\\)?",
      "By the adjoint identity, the orthogonal complement of the adjoint range is the kernel. Take orthogonal complements again.",
      "\\(\\ker T^*\\)",
      "\\(\\overline{\\operatorname{ran}T^*}\\)",
      "\\(\\operatorname{ran}T\\)",
      "\\(\\ker T\\)"
    ]
  },
  "fa07.conway.ch02.q02": {
    "source": [
      "직교사영 \\(P\\)에 대해 항상 성립하는 식은?",
      "직교사영은 자기수반이고 멱등이다.",
      "\\(P^*=-P\\)",
      "\\(P^2=I\\)",
      "\\(P^*P=P\\)",
      "\\(P^*P=I\\)"
    ],
    "en": [
      "Which identity always holds for an orthogonal projection \\(P\\)?",
      "An orthogonal projection is self-adjoint and idempotent.",
      "\\(P^*=-P\\)",
      "\\(P^2=I\\)",
      "\\(P^*P=P\\)",
      "\\(P^*P=I\\)"
    ]
  },
  "fa07.conway.ch02.q03": {
    "source": [
      "표준 내적의 복소 공간에서 \\(T=\\begin{pmatrix}0&i\\\\2&0\\end{pmatrix}\\)의 수반은?",
      "켤레전치를 취한다.",
      "\\(\\begin{pmatrix}0&2\\\\i&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-i\\\\2&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-2\\\\i&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&2\\\\-i&0\\end{pmatrix}\\)"
    ],
    "en": [
      "On complex space with the standard inner product, what is the adjoint of \\(T=\\begin{pmatrix}0&i\\\\2&0\\end{pmatrix}\\)?",
      "Take the conjugate transpose.",
      "\\(\\begin{pmatrix}0&2\\\\i&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-i\\\\2&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-2\\\\i&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&2\\\\-i&0\\end{pmatrix}\\)"
    ]
  },
  "fa07.conway.ch02.q04": {
    "source": [
      "\\(P\\)는 힐베르트 공간의 닫힌 부분공간 \\(M\\) 위의 직교사영이고 \\(T\\)는 유계이다. \\((I-P)TP=0\\)과 동치인 조건은?",
      "\\(Px\\)는 \\(M\\)의 모든 원소를 돈다. 식은 \\(T(Px)\\)의 \\(M^\\perp\\) 성분이 영이라는 뜻이므로 정확히 \\(M\\)의 불변성을 나타낸다.",
      "M이 T에 대해 불변이다.",
      "M이 T의 수반에 대해 불변이다.",
      "T가 자기수반이다.",
      "T를 M에 제한하면 가역이다."
    ],
    "en": [
      "Let \\(P\\) project orthogonally onto a closed subspace \\(M\\) of a Hilbert space. For bounded \\(T\\), what does \\((I-P)TP=0\\) characterize?",
      "For each \\(x\\), \\(Px\\) ranges over \\(M\\). The equation says that \\(T(Px)\\) has zero component in \\(M^\\perp\\), exactly invariance of \\(M\\).",
      "Invariance of M under T",
      "Invariance of M under the adjoint of T",
      "Self-adjointness of T",
      "Invertibility of the restriction to M"
    ]
  },
  "fa07.conway.ch02.q05": {
    "source": [
      "유계 연산자 \\(T\\)가 \\(\\|Tx\\|\\ge\\|x\\|\\)를 만족하고 \\(\\ker T^*=0\\)이다. 반드시 성립하는 것은?",
      "하한으로 단사이고 상이 닫힌다. 수반의 핵이 영이므로 상이 조밀하여 전사이다. 역연산자의 노름은 1 이하이다.",
      "항상 유니터리이다",
      "가역이고 역연산자의 노름은 1 이하이다",
      "항상 자기수반이다",
      "상이 진부분공간이다"
    ],
    "en": [
      "A bounded operator \\(T\\) satisfies \\(\\|Tx\\|\\ge\\|x\\|\\) and \\(\\ker T^*=0\\). What must hold?",
      "The lower bound gives injectivity and closed range. The adjoint kernel gives dense range, hence surjectivity. The inverse has norm at most one.",
      "It is always unitary",
      "It is invertible with inverse norm at most one",
      "It is always self-adjoint",
      "Its range is proper"
    ]
  },
  "fa07.conway.ch02.q06": {
    "source": [
      "\\(T=\\operatorname{diag}(-4,2,1)\\)의 연산자 노름을 구하라. 답은 정수로 입력하라.",
      "대각 원소 절댓값의 최댓값은 4이다."
    ],
    "en": [
      "Find the operator norm of \\(T=\\operatorname{diag}(-4,2,1)\\). Enter an integer.",
      "The maximum absolute diagonal entry is 4."
    ]
  },
  "fa07.conway.ch02.q07": {
    "source": [
      "\\(H=\\mathbb C^5\\)에서 직교사영 P,Q의 계수가 각각 3,4이고 \\(\\dim(\\operatorname{ran}P\\cap\\operatorname{ran}Q)=2\\)이다. \\(P+Q\\)의 계수를 구하라. 답은 정수로 입력하라.",
      "양의 이차형식으로 핵은 두 핵의 교집합이다. 따라서 상은 두 상의 합이고 차원은 3+4−2=5이다."
    ],
    "en": [
      "On \\(H=\\mathbb C^5\\), orthogonal projections P,Q have ranks 3,4 and \\(\\dim(\\operatorname{ran}P\\cap\\operatorname{ran}Q)=2\\). Find the rank of \\(P+Q\\). Enter an integer.",
      "Positivity gives the kernel as the intersection of the kernels. Thus the range is the sum of the ranges, of dimension 3+4−2=5."
    ]
  },
  "fa07.conway.ch02.q08": {
    "source": [
      "\\(T(x,y,z)=(y+z,z,0)\\)를 표준 내적 공간에서 정의한다. \\(\\operatorname{tr}(T^*T)-\\operatorname{tr}((T^2)^*T^2)\\)를 구하라. 답은 정수로 입력하라.",
      "첫 자취는 행렬 원소 절댓값 제곱의 합 3이다. 제곱 연산자는 (z,0,0)을 주므로 둘째 자취는 1이다. 차는 2이다."
    ],
    "en": [
      "On the standard inner product space define \\(T(x,y,z)=(y+z,z,0)\\). Compute \\(\\operatorname{tr}(T^*T)-\\operatorname{tr}((T^2)^*T^2)\\). Enter an integer.",
      "The first trace is the sum of squared absolute matrix entries, 3. The square maps to (z,0,0), so the second trace is 1. The difference is 2."
    ]
  },
  "fa07.conway.ch02.q09": {
    "source": [
      "모든 유계 자기수반 연산자의 고윳값은 실수이다.",
      "고유벡터에 대한 이차형식은 실수이고 고윳값에 벡터 노름 제곱을 곱한 값이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every eigenvalue of a bounded self-adjoint operator is real.",
      "The quadratic form on an eigenvector is real and equals the eigenvalue times the squared norm.",
      "True",
      "False"
    ]
  },
  "fa07.conway.ch04.q01": {
    "source": [
      "반노름 p에 대해 반드시 성립하는 것은?",
      "절대동차성은 반노름의 정의이다.",
      "\\(p(x)=0\\Rightarrow x=0\\)",
      "\\(p(x+y)=p(x)+p(y)\\)",
      "\\(p(\\lambda x)=|\\lambda|p(x)\\)",
      "\\(p(x)=p(y)\\)"
    ],
    "en": [
      "Which property must hold for a seminorm p?",
      "Absolute homogeneity is part of the definition.",
      "\\(p(x)=0\\Rightarrow x=0\\)",
      "\\(p(x+y)=p(x)+p(y)\\)",
      "\\(p(\\lambda x)=|\\lambda|p(x)\\)",
      "\\(p(x)=p(y)\\)"
    ]
  },
  "fa07.conway.ch04.q02": {
    "source": [
      "반노름족이 생성하는 위상이 Hausdorff일 필요충분조건은?",
      "모든 반노름이 동시에 영인 벡터가 영벡터뿐이어야 한다.",
      "\\(\\bigcap_i\\ker p_i=\\{0\\}\\)",
      "\\(\\bigcup_i\\ker p_i=\\{0\\}\\)",
      "반노름족이 유한하다",
      "모든 반노름이 동일하다"
    ],
    "en": [
      "When is the topology generated by a family of seminorms Hausdorff?",
      "Only the zero vector may vanish under every seminorm.",
      "\\(\\bigcap_i\\ker p_i=\\{0\\}\\)",
      "\\(\\bigcup_i\\ker p_i=\\{0\\}\\)",
      "The family is finite",
      "All seminorms are identical"
    ]
  },
  "fa07.conway.ch04.q03": {
    "source": [
      "벡터공간 \\(X\\)에 하나의 반노름 \\(p\\)로 생성되는 위상을 주자. 다른 반노름 \\(q\\)가 연속이기 위한 필요충분조건은?",
      "원점에서 연속이면 어떤 양의 반지름의 \\(p\\)-공에서 \\(q<1\\)이다. 동차성으로 \\(p\\)에 대한 일정한 배수 상계를 얻고, \\(\\ker p\\) 위에서는 임의의 배율을 적용한다. 역은 이 상계에서 바로 나온다.",
      "\\(p\\le q\\)",
      "\\(\\ker p=\\ker q\\)",
      "\\(q\\)는 노름이다",
      "어떤 \\(C>0\\)에 대해 \\(q\\le Cp\\)"
    ],
    "en": [
      "On a vector space equip \\(X\\) with the topology generated by a single seminorm \\(p\\). Which condition is equivalent to continuity of a second seminorm \\(q\\)?",
      "Continuity at zero gives a positive \\(p\\)-ball on which \\(q<1\\). Homogeneity gives the uniform bound by \\(p\\); on \\(\\ker p\\) use arbitrary scaling. Conversely the bound implies continuity.",
      "\\(p\\le q\\)",
      "\\(\\ker p=\\ker q\\)",
      "\\(q\\) is a norm",
      "\\(q\\le Cp\\) for some \\(C>0\\)"
    ]
  },
  "fa07.conway.ch04.q04": {
    "source": [
      "\\(\\mathbb R^{\\mathbb N}\\)에 곱위상을 준다. 연속 선형 범함수의 정확한 특징은?",
      "영점 근방은 유한 좌표만 제한한다. 나머지 좌표가 자유로운 부분공간에서 범함수는 스칼라 확대에 의해 영이어야 한다. 역은 좌표사영의 연속성으로 성립한다.",
      "모든 대수적 선형 범함수",
      "유한 개 좌표 범함수의 선형결합",
      "무한히 많은 좌표에 반드시 의존하는 범함수",
      "영 범함수만"
    ],
    "en": [
      "Equip \\(\\mathbb R^{\\mathbb N}\\) with the product topology. Which characterization of continuous linear functionals is exact?",
      "A zero neighborhood restricts only finitely many coordinates. Scaling forces the functional to vanish on the subspace with those coordinates zero. The converse follows from continuity of coordinate projections.",
      "Every algebraic linear functional",
      "Finite linear combinations of coordinate functionals",
      "Functionals necessarily depending on infinitely many coordinates",
      "Only the zero functional"
    ]
  },
  "fa07.conway.ch04.q05": {
    "source": [
      "무한차원 Banach 공간 X에 약위상을 준다. 어느 진술이 옳은가?",
      "Hahn–Banach로 약위상은 Hausdorff이다. 모든 기본 영점 근방은 유한 개 범함수의 공통 핵인 비영 부분공간을 포함하므로 노름 유계일 수 없다. 따라서 약위상은 노름위상보다 엄밀히 약하다.",
      "Hausdorff가 아니다",
      "노름위상과 같다",
      "모든 영점 근방은 노름에 대해 유계가 아니다",
      "모든 선형 범함수가 약연속이다"
    ],
    "en": [
      "Give an infinite-dimensional Banach space X its weak topology. Which statement is correct?",
      "Hahn–Banach gives Hausdorffness. Every basic zero neighborhood contains a nonzero common kernel of finitely many functionals, hence is norm-unbounded. The weak topology is strictly weaker than the norm topology.",
      "It is not Hausdorff",
      "It equals the norm topology",
      "Every zero neighborhood is norm-unbounded",
      "Every algebraic linear functional is weakly continuous"
    ]
  },
  "fa07.conway.ch04.q06": {
    "source": [
      "\\(p(x,y)=|x-2y|\\)일 때 \\(p(1,4)\\)를 구하라. 답은 정수로 입력하라.",
      "절댓값 |1−8|은 7이다."
    ],
    "en": [
      "For \\(p(x,y)=|x-2y|\\), compute \\(p(1,4)\\). Enter an integer.",
      "The absolute value |1−8| is 7."
    ]
  },
  "fa07.conway.ch04.q07": {
    "source": [
      "\\(X=\\mathbb R^6\\)에 \\(p_1(x)=|x_1+x_2|+|x_3-x_4|\\), \\(p_2(x)=|x_1+x_2+x_3-x_4|+|x_5|\\)가 생성하는 위상을 준다. 영점 폐포로 나눈 Hausdorff 몫의 차원을 구하라. 답은 정수로 입력하라.",
      "공통 핵은 독립인 세 조건 x₁+x₂=0, x₃−x₄=0, x₅=0으로 정의된다. 중복 조건은 계수를 늘리지 않는다. 몫 차원은 3이다."
    ],
    "en": [
      "Equip \\(X=\\mathbb R^6\\) with the topology generated by \\(p_1(x)=|x_1+x_2|+|x_3-x_4|\\) and \\(p_2(x)=|x_1+x_2+x_3-x_4|+|x_5|\\). Find the dimension of the Hausdorff quotient by the closure of zero. Enter an integer.",
      "The common kernel is defined by three independent conditions x₁+x₂=0, x₃−x₄=0, x₅=0. The redundant condition adds no rank. The quotient dimension is 3."
    ]
  },
  "fa07.conway.ch04.q08": {
    "source": [
      "실수 수열 공간의 곱위상에서 \\(U=\\{x:|x_1|<2,\\ |x_3-x_1|<1\\}\\)의 Minkowski 범함수를 \\(x=(6,0,2,0,\\ldots)\\)에서 평가하라. 답은 정수로 입력하라.",
      "x가 tU에 속할 조건은 t>3 및 t>4이다. 양의 t의 하한은 4이다."
    ],
    "en": [
      "In the product topology on real sequences, evaluate the Minkowski functional of \\(U=\\{x:|x_1|<2,\\ |x_3-x_1|<1\\}\\) at \\(x=(6,0,2,0,\\ldots)\\). Enter an integer.",
      "Membership in tU requires t>3 and t>4. The infimum of positive admissible t is 4."
    ]
  },
  "fa07.conway.ch04.q09": {
    "source": [
      "모든 Hausdorff 국소볼록 공간의 위상은 하나의 노름으로 생성된다.",
      "무한 실수 수열의 곱위상은 반노름 좌표족으로 생성되지만 모든 영점 근방이 비영 직선을 포함하므로 유계 영점 근방이 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every Hausdorff locally convex topology is generated by a single norm.",
      "The product topology on infinite real sequences is generated by coordinate seminorms, but every zero neighborhood contains a nonzero line, so no zero neighborhood is bounded.",
      "True",
      "False"
    ]
  }
});
