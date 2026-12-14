// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa12.maccluer.ch02.q01": {
    "source": [
      "유클리드 노름에서 \\(T(x,y)=(3y,0)\\)의 연산자 노름은?",
      "\\(\\|Tx\\|\\le3\\|x\\|\\)이고 단위벡터 \\((0,1)\\)에서 등호가 성립한다.",
      "1",
      "2",
      "3",
      "9"
    ],
    "en": [
      "What is the operator norm of \\(T(x,y)=(3y,0)\\) in the Euclidean norm?",
      "\\(\\|Tx\\|\\le3\\|x\\|\\), with equality at the unit vector \\((0,1)\\).",
      "1",
      "2",
      "3",
      "9"
    ]
  },
  "fa12.maccluer.ch02.q02": {
    "source": [
      "복소 Banach 공간에서 \\(T^2=0\\), \\(T\\ne0\\)인 유계 연산자에 대해 \\((I-T)^{-1}\\)은?",
      "양쪽 곱이 \\(I-T^2=I\\)이다.",
      "\\(I-T\\)",
      "\\(I+T\\)",
      "\\(T\\)",
      "\\(I+2T\\)"
    ],
    "en": [
      "For a bounded operator on a complex Banach space with \\(T^2=0\\) and \\(T\\ne0\\), what is \\((I-T)^{-1}\\)?",
      "Both products equal \\(I-T^2=I\\).",
      "\\(I-T\\)",
      "\\(I+T\\)",
      "\\(T\\)",
      "\\(I+2T\\)"
    ]
  },
  "fa12.maccluer.ch02.q03": {
    "source": [
      "\\(\\ell^2(\\mathbb N)\\)의 오른쪽 이동 \\(S(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\)의 성질은?",
      "노름을 보존하지만 첫 좌표가 0인 벡터만 치역에 속한다.",
      "단사이나 전사가 아니다.",
      "전사이나 단사가 아니다.",
      "전단사이다.",
      "단사도 전사도 아니다."
    ],
    "en": [
      "Which property holds for the right shift \\(S(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\) on \\(\\ell^2(\\mathbb N)\\)?",
      "It preserves norms, but its range consists only of vectors with first coordinate zero.",
      "Injective but not surjective.",
      "Surjective but not injective.",
      "Bijective.",
      "Neither injective nor surjective."
    ]
  },
  "fa12.maccluer.ch02.q04": {
    "source": [
      "\\(T(x,y,z)=(x+y,y+z,x+2y+z)\\)의 핵의 차원을 구하라. 답은 정수로 입력하라.",
      "세 번째 좌표는 앞 두 좌표의 합이고 앞 두 행은 독립이다. 계수는 2이므로 핵의 차원은 1이다."
    ],
    "en": [
      "Find the dimension of the kernel of \\(T(x,y,z)=(x+y,y+z,x+2y+z)\\). Enter an integer.",
      "The third coordinate is the sum of the first two, whose rows are independent. Rank-nullity gives nullity 1."
    ]
  },
  "fa12.maccluer.ch02.q05": {
    "source": [
      "Banach 공간 사이의 유계 선형 전단사는 유계 역연산자를 갖는다.",
      "유계 역연산자 정리의 결론이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A bounded linear bijection between Banach spaces has a bounded inverse.",
      "This is the bounded inverse theorem.",
      "True",
      "False"
    ]
  },
  "fa12.maccluer.ch02.q06": {
    "source": [
      "무한차원 Hilbert 공간에서 유계 연산자 \\(A,B\\)가 \\(AB=I\\)를 만족한다. 반드시 성립하는 것은?",
      "\\(B\\)는 아래로 유계이므로 단사이고 치역이 닫혀 있다. \\(A\\)는 전사이다. 오른쪽 이동과 그 수반을 사용하면 나머지는 반례를 갖는다.",
      "A는 단사이다.",
      "B는 전사이다.",
      "BA=I이다.",
      "B의 치역은 닫혀 있다."
    ],
    "en": [
      "Bounded operators \\(A,B\\) on an infinite-dimensional Hilbert space satisfy \\(AB=I\\). What must hold?",
      "\\(B\\) is bounded below, hence injective with closed range, and \\(A\\) is surjective. The right shift and its adjoint disprove the other options.",
      "A is injective.",
      "B is surjective.",
      "BA=I.",
      "The range of B is closed."
    ]
  },
  "fa12.maccluer.ch02.q07": {
    "source": [
      "\\(\\ell^2\\)에서 \\(D(x)_n=x_n/n\\), \\(n\\ge1\\)이다. 옳은 것은?",
      "유한 지지 수열은 치역에 속한다. 그러나 \\((1/n)_n\\)의 원상은 제곱합 가능하지 않다. 따라서 치역은 조밀하지만 닫혀 있지 않다.",
      "치역은 닫혀 있고 진부분공간이다.",
      "치역은 조밀하지만 닫혀 있지 않다.",
      "핵은 무한차원이다.",
      "유계 역연산자가 존재한다."
    ],
    "en": [
      "On \\(\\ell^2\\), let \\(D(x)_n=x_n/n\\) for \\(n\\ge1\\). Which statement is correct?",
      "Every finitely supported sequence lies in the range, but the preimage of \\((1/n)_n\\) is not square summable. Thus the range is dense but not closed.",
      "The range is closed and proper.",
      "The range is dense but not closed.",
      "The kernel is infinite-dimensional.",
      "A bounded inverse exists."
    ]
  },
  "fa12.maccluer.ch02.q08": {
    "source": [
      "7차원 공간의 멱등 연산자 \\(P,Q\\)가 \\(PQ=QP=0\\), \\(\\operatorname{rank}P=2\\), \\(\\operatorname{rank}Q=3\\)을 만족한다. \\(\\operatorname{tr}((I-3P+2Q)^2)\\)을 구하라. 답은 정수로 입력하라.",
      "제곱을 전개하면 \\(I+3P+8Q\\)이다. 멱등 연산자의 대각합은 계수와 같으므로 답은 \\(7+3\\cdot2+8\\cdot3=37\\)이다."
    ],
    "en": [
      "Let \\(P,Q\\) be idempotents on a seven-dimensional space with \\(PQ=QP=0\\), \\(\\operatorname{rank}P=2\\), and \\(\\operatorname{rank}Q=3\\). Find \\(\\operatorname{tr}((I-3P+2Q)^2)\\). Enter an integer.",
      "Expanding the square gives \\(I+3P+8Q\\). An idempotent has trace equal to its rank, so the answer is \\(7+3\\cdot2+8\\cdot3=37\\)."
    ]
  },
  "fa12.maccluer.ch02.q09": {
    "source": [
      "표준 내적을 갖는 \\(\\mathbb R^3\\)에서 \\(T(x,y,z)=(x+2y,2z,0)\\)이다. \\(\\|T^*T-TT^*\\|_{HS}^2\\)를 구하라. 여기서 HS는 Hilbert–Schmidt 노름이다. 답은 정수로 입력하라.",
      "\\(T^*T\\)의 대각은 \\((1,4,4)\\), 비대각 12,21 성분은 2이다. \\(TT^*\\)는 대각 \\((5,4,0)\\)이다. 차의 성분 제곱합은 \\(16+16+8=40\\)이다."
    ],
    "en": [
      "On standard \\(\\mathbb R^3\\), let \\(T(x,y,z)=(x+2y,2z,0)\\). Find \\(\\|T^*T-TT^*\\|_{HS}^2\\), where HS denotes the Hilbert–Schmidt norm. Enter an integer.",
      "The diagonal of \\(T^*T\\) is \\((1,4,4)\\), with off-diagonal entries 12 and 21 equal to 2. \\(TT^*\\) is diagonal with entries \\((5,4,0)\\). The squared entry sum of the difference is \\(16+16+8=40\\)."
    ]
  },
  "fa12.maccluer.ch06.q01": {
    "source": [
      "복소 Hilbert 공간의 유계 자기수반 연산자의 스펙트럼은 어디에 포함되는가?",
      "자기수반 연산자의 스펙트럼은 실수이다.",
      "\\(i\\mathbb R\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{z:|z|=1\\}\\)"
    ],
    "en": [
      "Where is the spectrum of a bounded self-adjoint operator on a complex Hilbert space contained?",
      "The spectrum of a self-adjoint operator is real.",
      "\\(i\\mathbb R\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{z:|z|=1\\}\\)"
    ]
  },
  "fa12.maccluer.ch06.q02": {
    "source": [
      "정규 행렬 \\(N\\)의 고윳값이 \\(-2,i,3\\)이면 \\(\\|N\\|\\)은?",
      "유니터리 대각화로 노름은 고윳값 절댓값의 최댓값이다.",
      "2",
      "3",
      "4",
      "6"
    ],
    "en": [
      "A normal matrix \\(N\\) has eigenvalues \\(-2,i,3\\). What is \\(\\|N\\|\\)?",
      "Unitary diagonalization gives the maximum modulus of the eigenvalues.",
      "2",
      "3",
      "4",
      "6"
    ]
  },
  "fa12.maccluer.ch06.q03": {
    "source": [
      "\\(L^2([0,1])\\)에서 \\(Mf(t)=tf(t)\\)의 스펙트럼은? (Lebesgue 측도)",
      "곱셈 연산자의 스펙트럼은 곱하는 함수의 본질적 치역이다.",
      "\\(\\{0,1\\}\\)",
      "\\((0,1)\\)",
      "\\(\\{0\\}\\)",
      "\\([0,1]\\)"
    ],
    "en": [
      "What is the spectrum of \\(Mf(t)=tf(t)\\) on \\(L^2([0,1])\\) with Lebesgue measure?",
      "The spectrum of a multiplication operator is the essential range of its multiplier.",
      "\\(\\{0,1\\}\\)",
      "\\((0,1)\\)",
      "\\(\\{0\\}\\)",
      "\\([0,1]\\)"
    ]
  },
  "fa12.maccluer.ch06.q04": {
    "source": [
      "자기수반 행렬 \\(A\\)의 고윳값은 중복도를 포함하여 \\(-3,0,2,2\\)이다. \\(\\operatorname{rank}(A^2-4I)\\)를 구하라. 답은 정수로 입력하라.",
      "다항식 함수계산으로 고윳값은 \\(5,-4,0,0\\)이다. 따라서 계수는 2이다."
    ],
    "en": [
      "A self-adjoint matrix \\(A\\) has eigenvalues \\(-3,0,2,2\\), counted with multiplicity. Find \\(\\operatorname{rank}(A^2-4I)\\). Enter an integer.",
      "Polynomial functional calculus gives eigenvalues \\(5,-4,0,0\\), hence rank 2."
    ]
  },
  "fa12.maccluer.ch06.q05": {
    "source": [
      "모든 유계 정규 연산자는 고유벡터로 이루어진 정규직교기저를 갖는다.",
      "\\(L^2([0,1])\\)에서 좌표함수에 의한 곱셈 연산자는 자기수반이지만 고유벡터가 없다. 각 수준집합의 측도가 0이기 때문이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every bounded normal operator has an orthonormal basis of eigenvectors.",
      "Multiplication by the coordinate on \\(L^2([0,1])\\) is self-adjoint but has no eigenvectors, since each level set has measure zero.",
      "True",
      "False"
    ]
  },
  "fa12.maccluer.ch06.q06": {
    "source": [
      "유계 자기수반 연산자 \\(A\\)의 스펙트럼이 \\([-4,-2]\\cup[1,3]\\)일 때 \\(\\|(A^2+I)^{-1}A\\|\\)은?",
      "함수계산으로 \\(|t|/(1+t^2)\\)의 스펙트럼 위 최댓값이다. \\(s\\ge1\\)에서 감소하고 \\(t=1\\)이 포함되므로 1/2이다.",
      "\\(1/2\\)",
      "\\(2/5\\)",
      "\\(4/17\\)",
      "\\(1\\)"
    ],
    "en": [
      "If a bounded self-adjoint operator \\(A\\) has spectrum \\([-4,-2]\\cup[1,3]\\), what is \\(\\|(A^2+I)^{-1}A\\|\\)?",
      "Functional calculus gives the maximum of \\(|t|/(1+t^2)\\) on the spectrum. It decreases for \\(|t|\\ge1\\), and 1 belongs to the spectrum.",
      "\\(1/2\\)",
      "\\(2/5\\)",
      "\\(4/17\\)",
      "\\(1\\)"
    ]
  },
  "fa12.maccluer.ch06.q07": {
    "source": [
      "유계 자기수반 연산자 \\(A\\)에 대해 \\(A^2=A^4\\)이고 \\(A\\ge0\\)이다. 반드시 성립하는 것은?",
      "스펙트럼 사상 정리로 스펙트럼은 \\(\\{-1,0,1\\}\\)에 포함되고 양성으로 -1이 제외된다. 함수계산으로 \\(A^2=A\\)이다. 영연산자와 항등연산자가 나머지 선택지를 반박한다.",
      "\\(A=I\\)",
      "\\(A=0\\)",
      "\\(A^2=A\\)",
      "\\(A\\)는 가역이다."
    ],
    "en": [
      "A bounded self-adjoint operator \\(A\\) satisfies \\(A^2=A^4\\) and \\(A\\ge0\\). What must hold?",
      "Spectral mapping confines the spectrum to \\(\\{-1,0,1\\}\\), and positivity excludes -1. Functional calculus yields \\(A^2=A\\). The zero and identity operators disprove the other options.",
      "\\(A=I\\)",
      "\\(A=0\\)",
      "\\(A^2=A\\)",
      "\\(A\\) is invertible."
    ]
  },
  "fa12.maccluer.ch06.q08": {
    "source": [
      "자기수반 연산자 \\(A\\)의 스펙트럼이 \\(\\{-2,0,3\\}\\)이다. 고윳값 \\(3\\)에 대한 스펙트럼 사영을 \\(P\\)라 하자. 차수가 2 이하이고 \\(p(A)=30P\\)인 다항식 \\(p\\)의 일차항 계수를 구하라. 답은 정수로 입력하라.",
      "함수계산의 단사성에 의해 \\(p(-2)=p(0)=0\\), \\(p(3)=30\\)이다. 따라서 \\(p(t)=2t(t+2)\\)이며 일차항 계수는 \\(4\\)이다."
    ],
    "en": [
      "Let a self-adjoint operator \\(A\\) have spectrum \\(\\{-2,0,3\\}\\), and let \\(P\\) be the spectral projection for eigenvalue \\(3\\). Find the coefficient of the linear term of the polynomial \\(p\\) of degree at most two satisfying \\(p(A)=30P\\). Enter an integer.",
      "Faithfulness of functional calculus forces \\(p(-2)=p(0)=0\\) and \\(p(3)=30\\). Hence \\(p(t)=2t(t+2)\\), with linear coefficient \\(4\\)."
    ]
  },
  "fa12.maccluer.ch06.q09": {
    "source": [
      "\\(L^2([-2,3])\\)에서 \\(A\\)는 좌표함수에 의한 곱셈 연산자이고 \\(E\\)는 그 스펙트럼 측도이다. \\(f(t)=2\\)일 때 \\(\\|E(( -1,2])f\\|^2-\\|f\\|^2\\)를 구하라. Lebesgue 측도를 사용한다. 답은 정수로 입력하라.",
      "스펙트럼 사영은 해당 구간의 지시함수에 의한 곱셈이다. 두 제곱 노름은 각각 \\(4\\cdot3=12\\), \\(4\\cdot5=20\\)이므로 차는 -8이다."
    ],
    "en": [
      "On \\(L^2([-2,3])\\), let \\(A\\) be multiplication by the coordinate and \\(E\\) its spectral measure. For \\(f(t)=2\\), find \\(\\|E((-1,2])f\\|^2-\\|f\\|^2\\), using Lebesgue measure. Enter an integer.",
      "The spectral projection multiplies by the indicator of the interval. The squared norms are \\(4\\cdot3=12\\) and \\(4\\cdot5=20\\), giving -8."
    ]
  }
});
