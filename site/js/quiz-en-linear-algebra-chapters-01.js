// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la01.hoffman.ch06.q01": {
    "source": [
      "실수 대각행렬 \\(\\operatorname{diag}(2,2,-1)\\)의 최소다항식은?",
      "서로 다른 대각 성분에서 한 번씩 영이 되어야 한다.",
      "\\((x-2)^2(x+1)\\)",
      "\\((x-2)(x+1)\\)",
      "\\(x-2\\)",
      "\\((x+1)^2\\)"
    ],
    "en": [
      "What is the minimal polynomial of the real diagonal matrix \\(\\operatorname{diag}(2,2,-1)\\)?",
      "It must vanish at each distinct diagonal entry, with multiplicity one.",
      "\\((x-2)^2(x+1)\\)",
      "\\((x-2)(x+1)\\)",
      "\\(x-2\\)",
      "\\((x+1)^2\\)"
    ]
  },
  "la01.hoffman.ch06.q02": {
    "source": [
      "복소수체에서 \\(T^2=T\\)인 연산자의 가능한 고유값 집합은?",
      "고유값은 \\(\\lambda^2=\\lambda\\)를 만족한다.",
      "\\(\\{-1,1\\}\\)",
      "\\(\\{0,2\\}\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\{1,2\\}\\)"
    ],
    "en": [
      "Over the complex numbers, which set contains all possible eigenvalues of an operator satisfying \\(T^2=T\\)?",
      "Every eigenvalue satisfies \\(\\lambda^2=\\lambda\\).",
      "\\(\\{-1,1\\}\\)",
      "\\(\\{0,2\\}\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\{1,2\\}\\)"
    ]
  },
  "la01.hoffman.ch06.q03": {
    "source": [
      "실수 3차원 공간에서 특성다항식이 \\((x-1)(x^2+1)\\)인 연산자에 대해 옳은 것은?",
      "실수 고유값은 1뿐이고 그 대수적 중복도가 1이다.",
      "실수 고유공간들의 합은 1차원이다.",
      "실수에서 대각화 가능하다.",
      "실수 고유값이 없다.",
      "최소다항식은 \\(x-1\\)이다."
    ],
    "en": [
      "Which statement holds for a real three-dimensional operator with characteristic polynomial \\((x-1)(x^2+1)\\)?",
      "The only real eigenvalue is 1, with algebraic multiplicity one.",
      "The sum of real eigenspaces has dimension one.",
      "It is diagonalizable over the reals.",
      "It has no real eigenvalues.",
      "Its minimal polynomial is \\(x-1\\)."
    ]
  },
  "la01.hoffman.ch06.q04": {
    "source": [
      "7차원 공간의 연산자 \\(N\\)이 \\(N^2=0\\)이고 \\(\\operatorname{rank}N=3\\)이다. \\(\\dim(\\ker N/\\operatorname{im}N)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(N^2=0\\)이므로 \\(\\operatorname{im}N\\subseteq\\ker N\\)이다. 계수-영차원 정리로 몫의 차원은 \\((7-3)-3=1\\)이다."
    ],
    "en": [
      "An operator \\(N\\) on a seven-dimensional space satisfies \\(N^2=0\\) and \\(\\operatorname{rank}N=3\\). Find \\(\\dim(\\ker N/\\operatorname{im}N)\\). Enter an integer.",
      "Since \\(N^2=0\\), the image lies in the kernel. Rank-nullity gives quotient dimension \\((7-3)-3=1\\)."
    ]
  },
  "la01.hoffman.ch06.q05": {
    "source": [
      "복소수 행렬의 최소다항식이 \\(x^2-4\\)이면 대각화 가능하다.",
      "최소다항식이 서로 다른 두 일차인수의 곱이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A complex matrix with minimal polynomial \\(x^2-4\\) is diagonalizable.",
      "The minimal polynomial is a product of distinct linear factors.",
      "True",
      "False"
    ]
  },
  "la01.hoffman.ch06.q06": {
    "source": [
      "복소수 5차원 연산자의 특성다항식이 \\((x-2)^3(x+1)^2\\)이고 각 고유공간의 차원이 각각 2, 1이다. 최소다항식은?",
      "2의 블록 크기는 2,1이고 -1의 블록 크기는 2이다. 각 최대 크기가 최소다항식의 지수이다.",
      "\\((x-2)^3(x+1)^2\\)",
      "\\((x-2)(x+1)\\)",
      "\\((x-2)^2(x+1)\\)",
      "\\((x-2)^2(x+1)^2\\)"
    ],
    "en": [
      "A complex five-dimensional operator has characteristic polynomial \\((x-2)^3(x+1)^2\\) and eigenspace dimensions 2 and 1, respectively. What is its minimal polynomial?",
      "The block sizes at 2 are 2 and 1, and at -1 the size is 2. The largest sizes give the minimal polynomial exponents.",
      "\\((x-2)^3(x+1)^2\\)",
      "\\((x-2)(x+1)\\)",
      "\\((x-2)^2(x+1)\\)",
      "\\((x-2)^2(x+1)^2\\)"
    ]
  },
  "la01.hoffman.ch06.q07": {
    "source": [
      "실수 연산자 \\(T\\)의 최소다항식이 \\((x^2+1)^2(x-3)\\)이다. \\(\\ker(T^2+I)\\)와 \\(\\ker(T-3I)\\)의 합에 대해 옳은 것은?",
      "서로소 인수이므로 교집합은 0이다. 합이 전체라면 \\((T^2+I)(T-3I)=0\\)이 되어 최소성에 모순이다.",
      "전체 공간이다.",
      "진부분공간이며 직합이다.",
      "교집합이 0이 아니다.",
      "두 번째 영공간은 0이다."
    ],
    "en": [
      "A real operator \\(T\\) has minimal polynomial \\((x^2+1)^2(x-3)\\). Which statement holds about the sum of \\(\\ker(T^2+I)\\) and \\(\\ker(T-3I)\\)?",
      "Coprimality gives zero intersection. If the sum were the whole space, \\((T^2+I)(T-3I)=0\\) would contradict minimality.",
      "It is the whole space.",
      "It is a proper subspace and a direct sum.",
      "The intersection is nonzero.",
      "The second kernel is zero."
    ]
  },
  "la01.hoffman.ch06.q08": {
    "source": [
      "복소수 연산자 \\(T\\)의 특성다항식은 \\((x-1)^4(x+2)^3\\)이고 최소다항식은 \\((x-1)^2(x+2)\\)이다. \\(\\dim\\ker(T-I)=2\\)일 때 \\(\\operatorname{rank}((T-I)(T+2I))\\)를 구하라. 답은 정수로 입력하라.",
      "고유값 \\(1\\)의 일차 성분에서 \\(T+2I\\)는 가역이고 \\(T-I\\)의 계수는 \\(4-2=2\\)이다. 고유값 \\(-2\\)의 일차 성분에서는 최소다항식의 지수가 \\(1\\)이므로 \\(T+2I=0\\)이다."
    ],
    "en": [
      "A complex operator has characteristic polynomial \\((x-1)^4(x+2)^3\\) and minimal polynomial \\((x-1)^2(x+2)\\). Given \\(\\dim\\ker(T-I)=2\\), find \\(\\operatorname{rank}((T-I)(T+2I))\\). Enter an integer.",
      "On the primary component at \\(1\\), \\(T+2I\\) is invertible and \\(T-I\\) has rank \\(4-2=2\\). On the primary component at \\(-2\\), the minimal-polynomial exponent is \\(1\\), so \\(T+2I=0\\)."
    ]
  },
  "la01.hoffman.ch06.q09": {
    "source": [
      "복소수 8차원 공간에서 \\(T\\)의 최소다항식은 \\((x-4)^3\\)이다. \\(\\dim\\ker(T-4I)=3\\), \\(\\dim\\ker((T-4I)^2)=6\\)일 때 크기 3인 Jordan 블록의 수는? 답은 정수로 입력하라.",
      "세 번째 영차원 증가량은 \\(8-6=2\\)이며 이는 크기 3 이상인 블록 수이다."
    ],
    "en": [
      "On an eight-dimensional complex space, \\(T\\) has minimal polynomial \\((x-4)^3\\). If \\(\\dim\\ker(T-4I)=3\\) and \\(\\dim\\ker((T-4I)^2)=6\\), how many Jordan blocks have size 3? Enter an integer.",
      "The third nullity increment is \\(8-6=2\\), counting blocks of size at least 3."
    ]
  },
  "la01.hoffman.ch07.q01": {
    "source": [
      "유리수체에서 순환 연산자의 특성다항식이 \\(x^3-2\\)이다. 상수가 아닌 불변인자 목록은?",
      "순환 연산자는 특성다항식 하나를 불변인자로 갖는다.",
      "\\(x^3-2\\)",
      "\\(x,x^2-2\\)",
      "\\(x-2,x^2\\)",
      "\\(x^2-2\\)"
    ],
    "en": [
      "A cyclic operator over the rationals has characteristic polynomial \\(x^3-2\\). What is its list of nonconstant invariant factors?",
      "A cyclic operator has its characteristic polynomial as its sole invariant factor.",
      "\\(x^3-2\\)",
      "\\(x,x^2-2\\)",
      "\\(x-2,x^2\\)",
      "\\(x^2-2\\)"
    ]
  },
  "la01.hoffman.ch07.q02": {
    "source": [
      "복소수에서 \\(J_4(0)\\)의 제곱의 Jordan 블록 크기는? 여기서 \\(J_s(a)\\)는 크기 s의 표준 Jordan 블록이다.",
      "제곱은 길이 2인 두 사슬을 만든다.",
      "4",
      "3, 1",
      "2, 2",
      "2, 1, 1"
    ],
    "en": [
      "Over the complex numbers, what are the Jordan block sizes of the square of \\(J_4(0)\\), where \\(J_s(a)\\) denotes a standard Jordan block of size s?",
      "Squaring produces two chains of length 2.",
      "4",
      "3, 1",
      "2, 2",
      "2, 1, 1"
    ]
  },
  "la01.hoffman.ch07.q03": {
    "source": [
      "유리 표준형의 불변인자가 \\(x+1,(x+1)(x^2+1)\\)인 유리수 행렬에 대해 옳은 것은?",
      "최대 불변인자가 최소다항식이다. 복소수에서 서로 다른 일차인수로 분해된다.",
      "유리수에서 대각화 가능하다.",
      "복소수에서 대각화 가능하다.",
      "순환 연산자이다.",
      "최소다항식의 차수는 4이다."
    ],
    "en": [
      "Which statement holds for a rational matrix with invariant factors \\(x+1,(x+1)(x^2+1)\\)?",
      "The largest invariant factor is the minimal polynomial, which splits into distinct linear factors over the complex numbers.",
      "It is diagonalizable over the rationals.",
      "It is diagonalizable over the complex numbers.",
      "It is cyclic.",
      "Its minimal polynomial has degree 4."
    ]
  },
  "la01.hoffman.ch07.q04": {
    "source": [
      "유리수 행렬의 불변인자가 \\(x^2+1,(x^2+1)^3\\)이다. 행렬의 크기를 구하라. 답은 정수로 입력하라.",
      "차수의 합은 \\(2+6=8\\)이다."
    ],
    "en": [
      "A rational matrix has invariant factors \\(x^2+1,(x^2+1)^3\\). Find its size. Enter an integer.",
      "The sum of degrees is \\(2+6=8\\)."
    ]
  },
  "la01.hoffman.ch07.q05": {
    "source": [
      "유리수 행렬 두 개가 복소수체에서 서로 유사하면 유리수체에서도 서로 유사하다.",
      "불변인자는 스칼라 확장에서도 유지되며 유리수체에서의 유사성을 결정한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two rational matrices are similar over the complex numbers, they are similar over the rationals.",
      "Invariant factors are preserved under scalar extension and determine similarity over the rationals.",
      "True",
      "False"
    ]
  },
  "la01.hoffman.ch07.q06": {
    "source": [
      "유리수체에서 \\(p=x^2+1\\), \\(q=x-2\\)라 하자. 초등인자가 \\(p,p^2,q^3\\)인 연산자의 불변인자는?",
      "각 소인수의 거듭제곱을 지수 오름차순으로 오른쪽에 맞춰 곱한다.",
      "\\(p,p^2,q^3\\)",
      "\\(pq^3,p^2\\)",
      "\\(p^3q^3\\)",
      "\\(p,p^2q^3\\)"
    ],
    "en": [
      "Over the rationals let \\(p=x^2+1\\) and \\(q=x-2\\). What are the invariant factors of an operator with elementary divisors \\(p,p^2,q^3\\)?",
      "Align powers of each irreducible factor in increasing order on the right, then multiply.",
      "\\(p,p^2,q^3\\)",
      "\\(pq^3,p^2\\)",
      "\\(p^3q^3\\)",
      "\\(p,p^2q^3\\)"
    ]
  },
  "la01.hoffman.ch07.q07": {
    "source": [
      "\\(u\\)가 부정원이고 \\(F=\\mathbb F_2(u)\\)라 하자. \\(C\\)는 \\(x^4+u\\)의 동반행렬이고 \\(\\alpha\\)는 대수적 폐포에서 \\(\\alpha^4=u\\)를 만족한다. \\(F\\)에서의 초등인자 목록과 대수적 폐포에서의 Jordan 형을 차례대로 올바르게 짝지은 것은? \\(J_s(a)\\)는 크기 \\(s\\)의 Jordan 블록이다.",
      "\\(x^4+u\\)는 \\(\\mathbb F_2[u]\\)에서 소원소 \\(u\\)에 관한 Eisenstein 판정으로 \\(F\\) 위 기약이며, 동반행렬의 최소다항식이다. 대수적 폐포에서는 \\((x-\\alpha)^4\\)가 되므로 크기 \\(4\\)인 블록 하나가 나온다.",
      "\\([x^4+u]\\), \\(J_4(\\alpha)\\)",
      "\\([x^4+u]\\), \\(J_2(\\alpha)\\oplus J_2(\\alpha)\\)",
      "\\([x^2+u,x^2+u]\\), \\(J_4(\\alpha)\\)",
      "\\([x^2+u,x^2+u]\\), \\(\\alpha I_4\\)"
    ],
    "en": [
      "Let \\(u\\) be an indeterminate and \\(F=\\mathbb F_2(u)\\). Let \\(C\\) be the companion matrix of \\(x^4+u\\), and let \\(\\alpha^4=u\\) in an algebraic closure. Which pair gives the list of elementary divisors over \\(F\\) and the Jordan form over the algebraic closure, respectively? Write \\(J_s(a)\\) for a Jordan block of size \\(s\\).",
      "Eisenstein at \\(u\\) in \\(\\mathbb F_2[u]\\) makes \\(x^4+u\\) irreducible over \\(F\\), and it is the companion matrix’s minimal polynomial. Over the algebraic closure it becomes \\((x-\\alpha)^4\\), giving a single size-\\(4\\) block.",
      "\\([x^4+u]\\), \\(J_4(\\alpha)\\)",
      "\\([x^4+u]\\), \\(J_2(\\alpha)\\oplus J_2(\\alpha)\\)",
      "\\([x^2+u,x^2+u]\\), \\(J_4(\\alpha)\\)",
      "\\([x^2+u,x^2+u]\\), \\(\\alpha I_4\\)"
    ]
  },
  "la01.hoffman.ch07.q08": {
    "source": [
      "유리수체에서 \\(p=x^2+2\\)이고 연산자 \\(A\\)의 특성다항식은 \\(p^5\\)이다. \\(\\dim\\ker p(A)=4\\), \\(\\dim\\ker(p(A)^2)=8\\)이다. 최소다항식의 차수는? 답은 정수로 입력하라.",
      "차수 2로 나눈 영차원 증가량은 2,2이다. 따라서 초등인자는 두 개이며 둘 다 지수 2 이상이다. 지수 합이 5이므로 지수는 2,3이다. 최소다항식은 \\(p^3\\)이다."
    ],
    "en": [
      "Over the rationals let \\(p=x^2+2\\) and suppose \\(A\\) has characteristic polynomial \\(p^5\\). If \\(\\dim\\ker p(A)=4\\) and \\(\\dim\\ker(p(A)^2)=8\\), find the degree of the minimal polynomial. Enter an integer.",
      "The nullity increments divided by degree 2 are 2 and 2. There are two elementary divisors, both with exponent at least 2. Their exponents sum to 5, so they are 2 and 3. The minimal polynomial is \\(p^3\\)."
    ]
  },
  "la01.hoffman.ch07.q09": {
    "source": [
      "복소수에서 \\(A=J_3(2)\\oplus J_2(-2)\\)이다. \\(A^2\\)와 가환하는 모든 복소수 행렬의 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
      "제곱 후 두 고유값은 4로 합쳐지고 각 블록 크기는 유지된다. 블록 사이 가환 사상의 차원은 두 크기의 최솟값이다. 따라서 \\(3+2+2+2=9\\)이다."
    ],
    "en": [
      "Over the complex numbers let \\(A=J_3(2)\\oplus J_2(-2)\\). Find the dimension of the vector space of all complex matrices commuting with \\(A^2\\). Enter an integer.",
      "Squaring merges the eigenvalues into 4 and preserves both block sizes. Each intertwining block has dimension equal to the minimum of the two sizes. Thus the dimension is \\(3+2+2+2=9\\)."
    ]
  }
});
