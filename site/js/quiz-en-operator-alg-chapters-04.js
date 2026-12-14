// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "op04.conway.ch04.q01": {
    "source": [
      "복소 유클리드 공간에서 \\(T=\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}\\)의 연산자 노름은?",
      "\\(T^*T=\\operatorname{diag}(0,4)\\)이므로 노름은 2이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the operator norm of \\(T=\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}\\) on complex Euclidean space?",
      "Since \\(T^*T=\\operatorname{diag}(0,4)\\), the norm is 2.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "op04.conway.ch04.q02": {
    "source": [
      "\\(\\ell^2(\\mathbb N)\\)의 단측 전방 이동 \\(S\\)와 첫 기저벡터가 생성하는 직선 위의 직교사영 \\(P\\)에 대하여 \\(S^*S-SS^*\\)는?",
      "\\(S^*S=I\\)이고 \\(SS^*=I-P\\)이며 \\(P\\)는 첫 기저벡터 위의 직교사영이다.",
      "\\(0\\)",
      "\\(P\\)",
      "\\(-P\\)",
      "\\(I\\)"
    ],
    "en": [
      "For the unilateral forward shift \\(S\\) on \\(\\ell^2(\\mathbb N)\\), let \\(P\\) be the orthogonal projection onto the first basis vector. What is \\(S^*S-SS^*\\)?",
      "\\(S^*S=I\\) and \\(SS^*=I-P\\), where \\(P\\) is the orthogonal projection onto the first basis vector.",
      "\\(0\\)",
      "\\(P\\)",
      "\\(-P\\)",
      "\\(I\\)"
    ]
  },
  "op04.conway.ch04.q03": {
    "source": [
      "크기 5인 영 고유값 Jordan 블록 \\(J\\)에 대해 \\(\\dim\\ker J^2\\)를 구하라. 답은 정수로 입력하라.",
      "두 번 이동하면 처음 두 기저벡터만 핵을 생성한다."
    ],
    "en": [
      "For the size-five Jordan block \\(J\\) at eigenvalue zero, find \\(\\dim\\ker J^2\\). Enter an integer.",
      "Two shifts annihilate exactly the span of the first two basis vectors."
    ]
  },
  "op04.conway.ch04.q04": {
    "source": [
      "\\(T=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}\\)일 때 \\(\\operatorname{tr}(T^*T)\\)를 구하라. 답은 정수로 입력하라.",
      "모든 성분의 절댓값 제곱 합은 \\(1+9+1=11\\)이다."
    ],
    "en": [
      "For \\(T=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}\\), find \\(\\operatorname{tr}(T^*T)\\). Enter an integer.",
      "The sum of squared absolute values of all entries is \\(1+9+1=11\\)."
    ]
  },
  "op04.conway.ch04.q05": {
    "source": [
      "복소 Hilbert 공간의 모든 등거리 연산자는 정규 연산자이다.",
      "단측 전진 이동은 등거리이지만 전사가 아니므로 정규가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every isometry on a complex Hilbert space is normal.",
      "The unilateral forward shift is isometric but not surjective, hence not normal.",
      "True",
      "False"
    ]
  },
  "op04.conway.ch04.q06": {
    "source": [
      "\\(T=\\begin{pmatrix}2&4\\\\0&2\\end{pmatrix}\\)일 때 \\(\\|(3I-T)^{-1}\\|\\)에 대한 올바른 하한은?",
      "역행렬은 \\(\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}\\)이다. 두 번째 단위벡터의 상의 노름은 \\(\\sqrt{17}\\)이다. 한편 Frobenius 노름은 \\(\\sqrt{18}\\)이므로 나머지 하한은 불가능하다.",
      "\\(\\sqrt{17}\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(8\\)"
    ],
    "en": [
      "For \\(T=\\begin{pmatrix}2&4\\\\0&2\\end{pmatrix}\\), which is a valid lower bound for \\(\\|(3I-T)^{-1}\\|\\)?",
      "The inverse is \\(\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}\\). Its image of the second unit vector has norm \\(\\sqrt{17}\\). Its Frobenius norm is \\(\\sqrt{18}\\), ruling out the other bounds.",
      "\\(\\sqrt{17}\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(8\\)"
    ]
  },
  "op04.conway.ch04.q07": {
    "source": [
      "단측 전진 이동 \\(S\\)에 대해 \\(T=S^*\\)라 하자. \\(\\lambda=1/2\\)에서 \\(T-\\lambda I\\)의 성질은?",
      "핵은 기하수열로 생성되는 1차원 공간이다. \\(S^*(I-\\lambda S)=S^*-\\lambda I\\)이고 두 번째 인자는 Neumann 급수로 가역이므로 전사이다.",
      "\\(\\dim\\ker=0,\\ \\operatorname{codim ran}=0\\)",
      "\\(\\dim\\ker=0,\\ \\operatorname{codim ran}=1\\)",
      "\\(\\dim\\ker=1,\\ \\operatorname{codim ran}=0\\)",
      "\\(\\dim\\ker=1,\\ \\operatorname{codim ran}=1\\)"
    ],
    "en": [
      "Let \\(T=S^*\\) for the unilateral forward shift \\(S\\). What is the property of \\(T-\\lambda I\\) at \\(\\lambda=1/2\\)?",
      "The kernel is one-dimensional, spanned by a geometric sequence. Since \\(S^*(I-\\lambda S)=S^*-\\lambda I\\) and the second factor is invertible by a Neumann series, the operator is surjective.",
      "\\(\\dim\\ker=0,\\ \\operatorname{codim ran}=0\\)",
      "\\(\\dim\\ker=0,\\ \\operatorname{codim ran}=1\\)",
      "\\(\\dim\\ker=1,\\ \\operatorname{codim ran}=0\\)",
      "\\(\\dim\\ker=1,\\ \\operatorname{codim ran}=1\\)"
    ]
  },
  "op04.conway.ch04.q08": {
    "source": [
      "\\(N=\\begin{pmatrix}0&6\\\\0&0\\end{pmatrix}\\)의 수치역역 \\(W(N)=\\{x^*Nx:\\|x\\|=1\\}\\)은?",
      "\\(6\\bar x_1x_2\\)의 절댓값은 최대 3이고, 좌표 크기와 상대 위상을 변화시키면 원판 전체를 얻는다.",
      "\\(\\{0\\}\\)",
      "\\(\\{|z|=3\\}\\)",
      "\\(\\{|z|\\le6\\}\\)",
      "\\(\\{|z|\\le3\\}\\)"
    ],
    "en": [
      "What is the numerical range \\(W(N)=\\{x^*Nx:\\|x\\|=1\\}\\) of \\(N=\\begin{pmatrix}0&6\\\\0&0\\end{pmatrix}\\)?",
      "The modulus of \\(6\\bar x_1x_2\\) is at most 3; varying coordinate magnitudes and relative phase fills the disk.",
      "\\(\\{0\\}\\)",
      "\\(\\{|z|=3\\}\\)",
      "\\(\\{|z|\\le6\\}\\)",
      "\\(\\{|z|\\le3\\}\\)"
    ]
  },
  "op04.conway.ch04.q09": {
    "source": [
      "\\(T=J_4(0)\\oplus J_2(0)\\oplus J_3(1)\\)에서 \\(\\dim\\ker(T^2(T-I))\\)를 구하라. \\(J_n(a)\\)는 크기 \\(n\\)의 Jordan 블록이다. 답은 정수로 입력하라.",
      "영 블록에서는 \\(T-I\\)가 가역이고 1 블록에서는 \\(T^2\\)가 가역이다. 따라서 \\(2+2+1=5\\)이다."
    ],
    "en": [
      "For \\(T=J_4(0)\\oplus J_2(0)\\oplus J_3(1)\\), find \\(\\dim\\ker(T^2(T-I))\\), where \\(J_n(a)\\) is a Jordan block of size \\(n\\). Enter an integer.",
      "On the zero blocks \\(T-I\\) is invertible, and on the block at one \\(T^2\\) is invertible. Thus the dimension is \\(2+2+1=5\\)."
    ]
  },
  "op04.conway.ch06.q01": {
    "source": [
      "\\(S\\)가 단측 전진 이동일 때 Fredholm 지표 \\(\\operatorname{ind}S=\\dim\\ker S-\\operatorname{codim ran}S\\)는?",
      "핵은 영이고 치역의 여차원은 1이다.",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "For the unilateral forward shift \\(S\\), what is the Fredholm index \\(\\operatorname{ind}S=\\dim\\ker S-\\operatorname{codim ran}S\\)?",
      "The kernel is zero and the range has codimension one.",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "op04.conway.ch06.q02": {
    "source": [
      "무한차원 Hilbert 공간에서 콤팩트 연산자 \\(K\\)에 대해 항상 Fredholm인 연산자는?",
      "Atkinson 정리에 의해 \\(I+K\\)의 Calkin 대수에서의 상은 항등원이다.",
      "\\(K\\)",
      "\\(K^2\\)",
      "\\(I+K\\)",
      "\\(0\\)"
    ],
    "en": [
      "For a compact operator \\(K\\) on an infinite-dimensional Hilbert space, which operator is always Fredholm?",
      "By Atkinson’s theorem, the image of \\(I+K\\) in the Calkin algebra is the identity.",
      "\\(K\\)",
      "\\(K^2\\)",
      "\\(I+K\\)",
      "\\(0\\)"
    ]
  },
  "op04.conway.ch06.q03": {
    "source": [
      "\\(\\ell^2\\)에서 \\(D e_n=(1/n)e_n\\) (\\(n\\ge1\\))이라 하자. Fredholm 정의에 따른 본질 스펙트럼의 원소 개수를 구하라. 답은 정수로 입력하라.",
      "\\(D\\)는 콤팩트이므로 Calkin 대수에서 영원소이고 본질 스펙트럼은 \\(\\{0\\}\\)이다."
    ],
    "en": [
      "On \\(\\ell^2\\), let \\(D e_n=(1/n)e_n\\) (\\(n\\ge1\\)). Find the cardinality of the essential spectrum defined by failure of Fredholmness. Enter an integer.",
      "\\(D\\) is compact, so its Calkin image is zero and its essential spectrum is \\(\\{0\\}\\)."
    ]
  },
  "op04.conway.ch06.q04": {
    "source": [
      "Fredholm 연산자 \\(A\\)의 핵 차원이 4이고 치역 여차원이 7이다. 콤팩트 연산자 \\(K\\)에 대해 \\(\\operatorname{ind}(A+K)\\)를 구하라. 지표는 핵 차원에서 치역 여차원을 뺀 값이다. 답은 정수로 입력하라.",
      "콤팩트 섭동은 Fredholm 지표를 보존하므로 \\(4-7=-3\\)이다."
    ],
    "en": [
      "A Fredholm operator \\(A\\) has kernel dimension 4 and range codimension 7. For compact \\(K\\), find \\(\\operatorname{ind}(A+K)\\), using kernel dimension minus range codimension. Enter an integer.",
      "Compact perturbations preserve the Fredholm index, so it is \\(4-7=-3\\)."
    ]
  },
  "op04.conway.ch06.q05": {
    "source": [
      "유계 연산자의 Fredholm 본질 스펙트럼은 모든 콤팩트 섭동에 대해 불변이다.",
      "Calkin 대수에서 콤팩트 연산자의 상은 영이므로 두 연산자의 상과 그 스펙트럼이 같다.",
      "참",
      "거짓"
    ],
    "en": [
      "The Fredholm essential spectrum of a bounded operator is invariant under every compact perturbation.",
      "Compact operators have zero image in the Calkin algebra, so the two images and their spectra coincide.",
      "True",
      "False"
    ]
  },
  "op04.conway.ch06.q06": {
    "source": [
      "\\(P\\)가 단측 전진 이동 \\(S\\)의 첫 기저벡터 위의 직교사영일 때 \\(A=S+P\\)에 대해 옳은 것은?",
      "\\(Ax=0\\)이면 두 번째 이후 좌표에서 모든 \\(x_n=0\\)이다. 지표는 유한 랭크 섭동으로 보존되어 -1이므로 치역 여차원은 1이다.",
      "가역이다.",
      "단사이고 치역 여차원이 1이다.",
      "전사이고 핵 차원이 1이다.",
      "Fredholm이 아니다."
    ],
    "en": [
      "Let \\(P\\) be the orthogonal projection onto the first basis vector for the unilateral forward shift \\(S\\). Which statement about \\(A=S+P\\) is correct?",
      "If \\(Ax=0\\), coordinates from the second onward force every \\(x_n=0\\). The finite-rank perturbation preserves index -1, so the range has codimension one.",
      "It is invertible.",
      "It is injective with range codimension one.",
      "It is surjective with kernel dimension one.",
      "It is not Fredholm."
    ]
  },
  "op04.conway.ch06.q07": {
    "source": [
      "\\(H=\\ell^2\\oplus\\ell^2\\)에서 \\(A(x,y)=(2x+y,3x+4y)\\)라 하자. \\(H\\) 위의 콤팩트 연산자 \\(K\\)에 대해 \\(A+K\\)의 Fredholm 본질 스펙트럼은?",
      "스칼라 행렬의 특성다항식은 \\((z-1)(z-5)\\)이다. 두 직합 성분을 고유벡터 기저에 따라 바꾸면 \\(A\\)는 \\(I\\oplus5I\\)와 닮음이다. 두 고윳값 모두 중복도가 무한하고, 콤팩트 섭동은 Fredholm 본질 스펙트럼을 보존한다.",
      "\\([1,5]\\)",
      "\\(\\{0,1,5\\}\\)",
      "\\(\\{1,5\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "On \\(H=\\ell^2\\oplus\\ell^2\\), let \\(A(x,y)=(2x+y,3x+4y)\\). For a compact operator \\(K\\) on \\(H\\), what is the Fredholm essential spectrum of \\(A+K\\)?",
      "The scalar matrix has characteristic polynomial \\((z-1)(z-5)\\). Conjugating by its eigenbasis on the two summands identifies \\(A\\) with \\(I\\oplus5I\\). Both eigenvalues have infinite multiplicity; compact perturbations preserve the Fredholm essential spectrum.",
      "\\([1,5]\\)",
      "\\(\\{0,1,5\\}\\)",
      "\\(\\{1,5\\}\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "op04.conway.ch06.q08": {
    "source": [
      "무한차원 Hilbert 공간의 Fredholm 연산자 \\(A\\)에 대해 유한 랭크 연산자 \\(F\\)가 존재하여 \\(A+F\\)가 가역일 필요충분조건은?",
      "필요성은 지표 불변성이다. 지표가 0이면 핵과 치역의 직교여공간 차원이 같아 그 사이의 동형을 핵의 직교여공간에서 영으로 확장하면 원하는 섭동을 얻는다.",
      "\\(A\\)가 정규이다.",
      "\\(A\\)가 콤팩트이다.",
      "\\(\\dim\\ker A=1\\)이다.",
      "\\(\\operatorname{ind}A=0\\)이다."
    ],
    "en": [
      "For a Fredholm operator \\(A\\) on an infinite-dimensional Hilbert space, what is necessary and sufficient for a finite-rank operator \\(F\\) to exist such that \\(A+F\\) is invertible?",
      "Necessity follows from index invariance. If the index is zero, the kernel and orthogonal complement of the range have equal dimensions. Extend an isomorphism between them by zero on the orthogonal complement of the kernel to obtain the desired perturbation.",
      "\\(A\\) is normal.",
      "\\(A\\) is compact.",
      "\\(\\dim\\ker A=1\\).",
      "\\(\\operatorname{ind}A=0\\)."
    ]
  },
  "op04.conway.ch06.q09": {
    "source": [
      "단측 전진 이동 \\(S\\)에 대해 \\(B=S^6\\oplus(S^*)^2\\)라 하자. 임의의 콤팩트 \\(K\\)에 대해 \\(\\operatorname{ind}(B+K)\\)를 구하라. 지표는 핵 차원에서 치역 여차원을 뺀 값이다. 답은 정수로 입력하라.",
      "\\(S^6\\)는 단사이고 치역 여차원이 6이다. \\((S^*)^2\\)는 전사이고 핵 차원이 2이다. 직합의 지표 가법성과 섭동 불변성으로 \\(-6+2=-4\\)이다."
    ],
    "en": [
      "For the unilateral forward shift \\(S\\), let \\(B=S^6\\oplus(S^*)^2\\). For arbitrary compact \\(K\\), find \\(\\operatorname{ind}(B+K)\\), using kernel dimension minus range codimension. Enter an integer.",
      "\\(S^6\\) is injective with range codimension 6. \\((S^*)^2\\) is surjective with kernel dimension 2. Index additivity and perturbation invariance give \\(-6+2=-4\\)."
    ]
  }
});
