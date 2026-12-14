// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa06.conway.ch10.q01": {
    "source": [
      "\\(H\\oplus H\\)에 힐베르트 직합 노름을 준다. 닫힌 연산자 \\(T:D(T)\\subset H\\to H\\)에 대하여 \\(x\\mapsto(x,Tx)\\)가 정의역에 유도하는 노름은?",
      "그래프를 \\(H\\oplus H\\)의 부분공간으로 보면 그 노름은 \\(\\sqrt{\\|x\\|^2+\\|Tx\\|^2}\\)이다.",
      "\\(\\|Tx\\|\\)",
      "\\(\\sqrt{\\|x\\|^2+\\|Tx\\|^2}\\)",
      "\\(\\|x\\|\\|Tx\\|\\)",
      "\\(\\|x+Tx\\|\\)"
    ],
    "en": [
      "Give \\(H\\oplus H\\) the Hilbert direct-sum norm. What norm does the map \\(x\\mapsto(x,Tx)\\) induce on the domain of a closed operator \\(T:D(T)\\subset H\\to H\\)?",
      "Identifying the graph with a subspace of \\(H\\oplus H\\) gives the norm \\(\\sqrt{\\|x\\|^2+\\|Tx\\|^2}\\).",
      "\\(\\|Tx\\|\\)",
      "\\(\\sqrt{\\|x\\|^2+\\|Tx\\|^2}\\)",
      "\\(\\|x\\|\\|Tx\\|\\)",
      "\\(\\|x+Tx\\|\\)"
    ]
  },
  "fa06.conway.ch10.q02": {
    "source": [
      "\\(H=\\ell^2(\\mathbb N)\\)에서 \\(Te_n=ne_n\\)이고 정의역은 유한 지지 수열이다. 폐포의 정의역은?",
      "좌표별 극한으로 필요조건을 얻고, 절단 수열이 그래프 노름에서 수렴하므로 충분하다.",
      "\\(H\\)",
      "\\(c_{00}\\)",
      "\\(\\{x\\in H:\\sum n^2|x_n|^2<\\infty\\}\\)",
      "\\(\\{x\\in H:\\sum n^4|x_n|^2<\\infty\\}\\)"
    ],
    "en": [
      "On \\(H=\\ell^2(\\mathbb N)\\), let \\(Te_n=ne_n\\) with domain the finitely supported sequences. What is the domain of its closure?",
      "Coordinatewise limits give necessity, and truncations converge in the graph norm, giving sufficiency.",
      "\\(H\\)",
      "\\(c_{00}\\)",
      "\\(\\{x\\in H:\\sum n^2|x_n|^2<\\infty\\}\\)",
      "\\(\\{x\\in H:\\sum n^4|x_n|^2<\\infty\\}\\)"
    ]
  },
  "fa06.conway.ch10.q03": {
    "source": [
      "조밀하게 정의된 연산자 \\(T\\)가 closable일 필요충분조건은?",
      "그래프의 직교여공간은 수반의 그래프로 표현되며, 그래프 폐포에 수직 방향의 비영 벡터가 없는 조건은 \\(D(T^*)\\)의 조밀성과 동치이다.",
      "\\(D(T^*)\\)가 조밀하다.",
      "\\(T\\)가 단사이다.",
      "\\(T\\)의 치역이 닫혀 있다.",
      "\\(T^*\\)가 유계이다."
    ],
    "en": [
      "What is necessary and sufficient for a densely defined operator \\(T\\) to be closable?",
      "The orthogonal complement of the graph is represented by the adjoint graph. The absence of nonzero vertical vectors in the graph closure is equivalent to density of \\(D(T^*)\\).",
      "\\(D(T^*)\\) is dense.",
      "\\(T\\) is injective.",
      "The range of \\(T\\) is closed.",
      "\\(T^*\\) is bounded."
    ]
  },
  "fa06.conway.ch10.q04": {
    "source": [
      "최대 정의역을 가진 대각 연산자 \\(Te_n=(n-4)e_n\\), \\(n\\ge1\\), 에 대해 \\(\\dim\\ker T\\)를 구하라. 답은 정수로 입력하라.",
      "네 번째 좌표만 자유롭다."
    ],
    "en": [
      "For the diagonal operator \\(Te_n=(n-4)e_n\\), \\(n\\ge1\\), with maximal domain, find \\(\\dim\\ker T\\). Enter an integer.",
      "Only the fourth coordinate is free."
    ]
  },
  "fa06.conway.ch10.q05": {
    "source": [
      "\\(L^2(0,1)\\)에서 \\(Tf=f\\prime\\), \\(D(T)=H^1(0,1)\\)이다. \\(\\dim\\ker T^*\\)를 구하라. 답은 정수로 입력하라.",
      "모든 \\(L^2\\) 함수는 \\(H^1\\) 원시함수를 가지므로 치역은 전체 공간이다. 따라서 수반의 핵은 영공간이다."
    ],
    "en": [
      "On \\(L^2(0,1)\\), let \\(Tf=f\\prime\\), \\(D(T)=H^1(0,1)\\). Find \\(\\dim\\ker T^*\\). Enter an integer.",
      "Every \\(L^2\\) function has an \\(H^1\\) primitive, so the range is the whole space. Hence the adjoint kernel is zero."
    ]
  },
  "fa06.conway.ch10.q06": {
    "source": [
      "\\(c_{00}\\subset\\ell^2\\)에서 \\(Tx=(\\sum_n x_n)e_1\\)로 정의한다. 옳은 것은?",
      "수반 정의역은 \\(y_1=0\\)인 벡터들이다. 또는 처음 \\(N\\)개 좌표가 \\(1/N\\)인 수열은 0으로 수렴하지만 상은 항상 \\(e_1\\)이다.",
      "닫혀 있다.",
      "닫혀 있지 않지만 closable이다.",
      "수반 정의역은 전체 공간이다.",
      "closable이 아니다."
    ],
    "en": [
      "Define \\(Tx=(\\sum_n x_n)e_1\\) on \\(c_{00}\\subset\\ell^2\\). Which statement is correct?",
      "The adjoint domain consists of vectors with \\(y_1=0\\). Alternatively, vectors with their first \\(N\\) coordinates equal to \\(1/N\\) converge to zero while their images are always \\(e_1\\).",
      "It is closed.",
      "It is not closed but is closable.",
      "Its adjoint domain is the whole space.",
      "It is not closable."
    ]
  },
  "fa06.conway.ch10.q07": {
    "source": [
      "\\(Tf=-if\\prime\\) on \\(L^2(0,1)\\), \\(D(T)=H^1_0(0,1)\\)이다. 옳은 것은?",
      "부분적분으로 대칭이고 수반은 경계조건 없는 \\(H^1\\) 위의 같은 미분식이다. 정의역이 다르므로 자기수반은 아니다.",
      "자기수반이다.",
      "닫힌 대칭 연산자이나 자기수반은 아니다.",
      "대칭이 아니다.",
      "수반 정의역은 영공간이다."
    ],
    "en": [
      "Let \\(Tf=-if\\prime\\) on \\(L^2(0,1)\\), with \\(D(T)=H^1_0(0,1)\\). Which statement is correct?",
      "Integration by parts gives symmetry, and the adjoint has the same differential expression on unrestricted \\(H^1\\). The domains differ, so it is not self-adjoint.",
      "It is self-adjoint.",
      "It is closed and symmetric but not self-adjoint.",
      "It is not symmetric.",
      "Its adjoint domain is zero."
    ]
  },
  "fa06.conway.ch10.q08": {
    "source": [
      "\\(L^2(0,1)\\)에서 \\(Tf=f\\prime\\prime\\), \\(D(T)=\\{f\\in H^2:f(0)=f\\prime(0)=f(1)=f\\prime(1)=0\\}\\)이다. \\(\\dim\\ker T-\\dim\\ker T^*\\)를 구하라. 답은 정수로 입력하라.",
      "핵은 경계조건을 만족하는 일차함수이므로 0이다. 수반의 핵은 분포적으로 이계미분이 0인 모든 일차함수이며, 부분적분으로 모두 수반 정의역에 속한다. 따라서 \\(0-2=-2\\)이다."
    ],
    "en": [
      "On \\(L^2(0,1)\\), let \\(Tf=f\\prime\\prime\\), \\(D(T)=\\{f\\in H^2:f(0)=f\\prime(0)=f(1)=f\\prime(1)=0\\}\\). Find \\(\\dim\\ker T-\\dim\\ker T^*\\). Enter an integer.",
      "The kernel consists of affine functions satisfying the boundary conditions, hence is zero. The adjoint kernel consists of all affine functions by the distributional equation; integration by parts puts all of them in the adjoint domain. Thus \\(0-2=-2\\)."
    ]
  },
  "fa06.conway.ch10.q09": {
    "source": [
      "닫힌 조밀 정의 연산자 \\(T\\)와 유계 전역 정의 연산자 \\(B\\)에 대해 \\(T+B\\)는 같은 정의역에서 닫혀 있고 \\((T+B)^*=T^*+B^*\\)이며 수반 정의역도 같다.",
      "그래프 수렴에서 \\(Bx_n\\to Bx\\)를 빼면 닫힘을 얻는다. 수반 정의역을 결정하는 선형 범함수에서 유계항을 빼도 유계성은 변하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a closed densely defined operator \\(T\\) and an everywhere-defined bounded operator \\(B\\), \\(T+B\\) is closed on the same domain and \\((T+B)^*=T^*+B^*\\) with the same adjoint domain.",
      "Subtracting \\(Bx_n\\to Bx\\) in graph convergence proves closedness. Subtracting the bounded term in the functional defining the adjoint does not change boundedness.",
      "True",
      "False"
    ]
  },
  "fa06.conway.ch11.q01": {
    "source": [
      "Fredholm 연산자 \\(A\\)의 지표 정의는?",
      "지표는 핵의 차원에서 여핵의 차원을 뺀 값이다.",
      "\\(\\dim\\ker A+\\dim\\operatorname{coker}A\\)",
      "\\(\\dim\\operatorname{coker}A-\\dim\\ker A\\)",
      "\\(\\dim\\ker A-\\dim\\operatorname{coker}A\\)",
      "\\(\\dim\\ker A\\)"
    ],
    "en": [
      "What is the definition of the index of a Fredholm operator \\(A\\)?",
      "The index is the dimension of the kernel minus the dimension of the cokernel.",
      "\\(\\dim\\ker A+\\dim\\operatorname{coker}A\\)",
      "\\(\\dim\\operatorname{coker}A-\\dim\\ker A\\)",
      "\\(\\dim\\ker A-\\dim\\operatorname{coker}A\\)",
      "\\(\\dim\\ker A\\)"
    ]
  },
  "fa06.conway.ch11.q02": {
    "source": [
      "무한차원 힐베르트 공간에서 \\(P\\)가 일차원 부분공간 위의 직교사영일 때 \\(I-P\\)에 대한 옳은 설명은?",
      "핵은 \\(P\\)의 상이고, 상은 그 부분공간의 닫힌 직교여공간이다. 따라서 핵과 여핵 모두 차원 \\(1\\)이다.",
      "지표가 0인 Fredholm 연산자이지만 가역은 아니다.",
      "지표가 1인 Fredholm 연산자이다.",
      "가역이다.",
      "Fredholm 연산자가 아니다."
    ],
    "en": [
      "Let \\(P\\) be the orthogonal projection onto a one-dimensional subspace of an infinite-dimensional Hilbert space. Which statement about \\(I-P\\) is correct?",
      "The kernel is the range of \\(P\\), and the range is its closed orthogonal complement. The kernel and cokernel thus both have dimension one.",
      "It is Fredholm of index zero but not invertible.",
      "It is Fredholm of index one.",
      "It is invertible.",
      "It is not Fredholm."
    ]
  },
  "fa06.conway.ch11.q03": {
    "source": [
      "유계 Fredholm 연산자 \\(A:H\\to H\\)가 지표 0이고 단사이다. 무엇이 성립하는가?",
      "여핵 차원도 0이고 치역이 닫혀 있으므로 전사이다. 유계 역정리가 적용된다.",
      "치역이 조밀하지만 닫혀 있지 않다.",
      "핵이 비자명하다.",
      "역이 존재하지만 비유계이다.",
      "유계 역이 존재한다."
    ],
    "en": [
      "A bounded Fredholm operator \\(A:H\\to H\\) has index zero and is injective. What follows?",
      "The cokernel also has dimension zero, and the range is closed, so the operator is surjective. The bounded inverse theorem applies.",
      "The range is dense but not closed.",
      "The kernel is nontrivial.",
      "The inverse exists but is unbounded.",
      "A bounded inverse exists."
    ]
  },
  "fa06.conway.ch11.q04": {
    "source": [
      "\\(\\ell^2(\\mathbb N;\\mathbb C)\\) 위의 \\(A(x_1,x_2,x_3,\\dots)=(0,0,x_2,x_3,\\dots)\\)의 Fredholm 지표를 구하여라. 답은 정수로 입력하라.",
      "핵은 첫 좌표 직선이고, 상은 처음 두 좌표가 영인 닫힌 부분공간이다. 따라서 지표는 \\(1-2=-1\\)이다."
    ],
    "en": [
      "On \\(\\ell^2(\\mathbb N;\\mathbb C)\\) let \\(A(x_1,x_2,x_3,\\dots)=(0,0,x_2,x_3,\\dots)\\). Find its Fredholm index. Enter an integer.",
      "The kernel is the first coordinate line, and the closed range is precisely the subspace with first two coordinates zero. The index is \\(1-2=-1\\)."
    ]
  },
  "fa06.conway.ch11.q05": {
    "source": [
      "Fredholm 연산자 \\(A\\)의 지표가 4이고 수반의 핵 차원이 2이다. \\(\\dim\\ker A\\)는? 답은 정수로 입력하라.",
      "닫힌 치역의 여차원은 수반 핵 차원과 같으므로 \\(4+2=6\\)이다."
    ],
    "en": [
      "A Fredholm operator \\(A\\) on a Hilbert space has index 4 and its adjoint kernel has dimension 2. Find \\(\\dim\\ker A\\). Enter an integer.",
      "The codimension of the closed range equals the adjoint kernel dimension, so \\(4+2=6\\)."
    ]
  },
  "fa06.conway.ch11.q06": {
    "source": [
      "\\(Ae_n=e_n/n\\) on \\(\\ell^2(\\mathbb N)\\), \\(n\\ge1\\). 옳은 것은?",
      "핵과 수반 핵은 0이지만 치역은 닫혀 있지 않다. 실제로 \\((1/n)_n\\)은 치역의 폐포에 있으나 원상은 제곱합 가능하지 않다.",
      "Fredholm이고 지표 0이다.",
      "치역이 조밀하지만 닫혀 있지 않아 Fredholm이 아니다.",
      "치역은 닫혀 있고 여차원 1이다.",
      "핵은 무한차원이다."
    ],
    "en": [
      "Let \\(Ae_n=e_n/n\\) on \\(\\ell^2(\\mathbb N)\\), \\(n\\ge1\\). Which statement is correct?",
      "Both kernels are zero, but the range is not closed. Indeed, \\((1/n)_n\\) lies in the range closure but its preimage is not square summable.",
      "It is Fredholm of index zero.",
      "Its range is dense but not closed, so it is not Fredholm.",
      "Its range is closed of codimension one.",
      "Its kernel is infinite-dimensional."
    ]
  },
  "fa06.conway.ch11.q07": {
    "source": [
      "\\(S\\)가 \\(\\ell^2\\)의 오른쪽 이동이고 \\(K\\)가 임의의 콤팩트 연산자이다. \\(S^*+K\\)에 대해 반드시 성립하는 것은?",
      "\\(S^*\\)는 전사이고 핵 차원이 1이다. 콤팩트 섭동 후에도 지표 1이므로 핵 차원은 적어도 1이다.",
      "항상 전사이다.",
      "항상 핵 차원이 정확히 1이다.",
      "단사일 수 없다.",
      "항상 가역이다."
    ],
    "en": [
      "Let \\(S\\) be the unilateral right shift on \\(\\ell^2\\) and \\(K\\) any compact operator. What must hold for \\(S^*+K\\)?",
      "The operator \\(S^*\\) is surjective with one-dimensional kernel. Its index remains 1 after compact perturbation, so the kernel has dimension at least one.",
      "It is always surjective.",
      "Its kernel always has dimension exactly one.",
      "It cannot be injective.",
      "It is always invertible."
    ]
  },
  "fa06.conway.ch11.q08": {
    "source": [
      "Fredholm 연산자 \\(A,B\\)가 각각 \\(\\dim\\ker A=2\\), \\(\\dim\\operatorname{coker}A=5\\), \\(\\dim\\ker B=4\\), \\(\\dim\\operatorname{coker}B=1\\)을 만족한다. 콤팩트 \\(K\\)에 대해 \\(\\dim\\ker(AB+K)=7\\)이면 여핵 차원은? 답은 정수로 입력하라.",
      "곱의 지표 가법성과 콤팩트 섭동 불변성으로 지표는 \\((2-5)+(4-1)=0\\)이다. 따라서 여핵 차원은 7이다."
    ],
    "en": [
      "Fredholm operators \\(A,B\\) satisfy \\(\\dim\\ker A=2\\), \\(\\dim\\operatorname{coker}A=5\\), \\(\\dim\\ker B=4\\), \\(\\dim\\operatorname{coker}B=1\\). For compact \\(K\\), suppose \\(\\dim\\ker(AB+K)=7\\). Find the cokernel dimension. Enter an integer.",
      "By index additivity and compact perturbation invariance, the index is \\((2-5)+(4-1)=0\\). Hence the cokernel dimension is 7."
    ]
  },
  "fa06.conway.ch11.q09": {
    "source": [
      "무한차원 힐베르트 공간에서 유계 연산자 \\(A,B\\)의 곱 \\(AB\\)가 Fredholm이면 두 인자도 반드시 Fredholm이다.",
      "\\(\\ell^2\\)에서 \\(Be_n=e_{2n}\\), \\(A=B^*\\)로 두면 \\(AB=I\\)이다. 그러나 \\(B\\)의 여핵과 \\(A\\)의 핵은 홀수 좌표 공간으로 무한차원이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For bounded operators \\(A,B\\) on an infinite-dimensional Hilbert space, if \\(AB\\) is Fredholm, both factors must be Fredholm.",
      "On \\(\\ell^2\\), set \\(Be_n=e_{2n}\\) and \\(A=B^*\\). Then \\(AB=I\\), but the cokernel of \\(B\\) and kernel of \\(A\\) are the infinite-dimensional odd-coordinate space.",
      "True",
      "False"
    ]
  }
});
