// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me18.axler.ch10.q01": {
    "source": [
      "표준 내적을 갖는 \\(\\mathbb R^2\\)에서 직선 \\(y=x\\) 위로 \\((4,2)\\)를 직교사영한 결과는?",
      "두 좌표의 평균은 3이다.",
      "\\((4,4)\\)",
      "\\((3,3)\\)",
      "\\((2,2)\\)",
      "\\((1,-1)\\)"
    ],
    "en": [
      "In \\(\\mathbb R^2\\) with its standard inner product, what is the orthogonal projection of \\((4,2)\\) onto the line \\(y=x\\)?",
      "The average of the two coordinates is 3.",
      "\\((4,4)\\)",
      "\\((3,3)\\)",
      "\\((2,2)\\)",
      "\\((1,-1)\\)"
    ]
  },
  "me18.axler.ch10.q02": {
    "source": [
      "\\(\\ell^2(\\mathbb N)\\)에서 \\(n\\ge1\\)인 표준기저에 대해 \\(Te_n=(-1)^ne_n/n\\)이다. 옳은 것은?",
      "대각 성분이 실수이고 0으로 수렴하므로 자기수반이며 유한 랭크 절단의 연산자 노름 극한이다.",
      "양의 연산자이다.",
      "등거리사상이다.",
      "콤팩트 자기수반 연산자이다.",
      "유한 랭크이다."
    ],
    "en": [
      "On \\(\\ell^2(\\mathbb N)\\), let \\(Te_n=(-1)^ne_n/n\\) for \\(n\\ge1\\). Which statement is correct?",
      "The diagonal entries are real and tend to zero, so the operator is self-adjoint and an operator-norm limit of finite-rank truncations.",
      "It is positive.",
      "It is an isometry.",
      "It is compact and self-adjoint.",
      "It has finite rank."
    ]
  },
  "me18.axler.ch10.q03": {
    "source": [
      "표준 유클리드 노름에서 \\(T(x,y)=(3y,0)\\)의 연산자 노름은? 답은 정수로 입력하라.",
      "상계 3은 단위벡터 \\((0,1)\\)에서 달성된다."
    ],
    "en": [
      "With the standard Euclidean norm, what is the operator norm of \\(T(x,y)=(3y,0)\\)? Enter an integer.",
      "The upper bound 3 is attained at the unit vector \\((0,1)\\)."
    ]
  },
  "me18.axler.ch10.q04": {
    "source": [
      "\\(\\ell^2(\\mathbb N)\\)의 오른쪽 이동 \\(S(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\)의 수반은?",
      "내적의 합에서 지표를 한 칸 옮기면 왼쪽 이동을 얻는다.",
      "\\((x_2,x_3,\\ldots)\\)",
      "\\((0,x_1,x_2,\\ldots)\\)",
      "\\((x_1,0,0,\\ldots)\\)",
      "\\((-x_1,-x_2,\\ldots)\\)"
    ],
    "en": [
      "What is the adjoint of the right shift \\(S(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\) on \\(\\ell^2(\\mathbb N)\\)?",
      "Shifting the summation index in the inner product gives the left shift.",
      "\\((x_2,x_3,\\ldots)\\)",
      "\\((0,x_1,x_2,\\ldots)\\)",
      "\\((x_1,0,0,\\ldots)\\)",
      "\\((-x_1,-x_2,\\ldots)\\)"
    ]
  },
  "me18.axler.ch10.q05": {
    "source": [
      "힐베르트 공간의 모든 유계 멱등 연산자 \\(P^2=P\\)는 직교사영이다.",
      "반례는 \\(P(x,y)=(x+y,0)\\)이다. 멱등이지만 핵과 상이 직교하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every bounded idempotent operator \\(P^2=P\\) on a Hilbert space is an orthogonal projection.",
      "A counterexample is \\(P(x,y)=(x+y,0)\\). It is idempotent, but its kernel and range are not orthogonal.",
      "True",
      "False"
    ]
  },
  "me18.axler.ch10.q06": {
    "source": [
      "\\(\\ell^2(\\mathbb N)\\)에서 \\(De_n=e_n/n\\)이다. 상에 대한 옳은 설명은?",
      "모든 유한 지지 수열이 상에 속하지만 \\((1/n)_{n\\ge1}\\)의 원상은 제곱합 가능하지 않다. 따라서 조밀한 진부분공간이다.",
      "닫힌 진부분공간",
      "전체 공간",
      "조밀하지 않은 비닫힌 부분공간",
      "조밀하지만 닫히지 않은 부분공간"
    ],
    "en": [
      "On \\(\\ell^2(\\mathbb N)\\), let \\(De_n=e_n/n\\). Which description of its range is correct?",
      "Every finitely supported sequence lies in the range, but the preimage of \\((1/n)_{n\\ge1}\\) is not square-summable. Hence the range is dense and proper.",
      "Closed proper subspace",
      "Entire space",
      "Nonclosed, nondense subspace",
      "Dense nonclosed subspace"
    ]
  },
  "me18.axler.ch10.q07": {
    "source": [
      "표준기저가 \\((e_n)_{n\\ge1}\\)인 \\(\\ell^2\\)에서 \\(Te_n=12e_n/n\\)이다. \\(\\|T-R\\|<2\\)를 만족하는 유한 랭크 유계 연산자 \\(R\\)의 가능한 최소 랭크는? 답은 정수로 입력하라.",
      "처음 여섯 좌표에 대한 대각 절단은 랭크가 \\(6\\)이고 오차가 \\(12/7<2\\)이다. 랭크가 더 작으면 처음 여섯 좌표가 생성하는 공간에서 \\(R\\)의 핵에 속하는 단위벡터가 있고 그 벡터에서 \\(T\\)의 노름은 적어도 \\(2\\)이다."
    ],
    "en": [
      "On \\(\\ell^2\\) with standard basis \\((e_n)_{n\\ge1}\\), let \\(Te_n=12e_n/n\\). What is the least possible rank of a finite-rank bounded operator \\(R\\) satisfying \\(\\|T-R\\|<2\\)? Enter an integer.",
      "The truncation to the first six coordinates has rank \\(6\\) and error \\(12/7<2\\). If the rank is smaller, a unit vector in the span of the first six basis elements lies in the kernel of \\(R\\); its image under \\(T\\) has norm at least \\(2\\)."
    ]
  },
  "me18.axler.ch10.q08": {
    "source": [
      "힐베르트 공간에서 그 자신으로 가는 유계 연산자 \\(T\\)가 \\(T^*T=I\\)를 만족한다. 반드시 성립하는 것은?",
      "\\(TT^*\\)는 자기수반 멱등이며 그 상은 \\(T\\)의 상이다. 전사성은 필요하지 않다.",
      "\\(T\\)는 전사이다.",
      "\\(TT^*\\)는 \\(T\\)의 상 위 직교사영이다.",
      "\\(T\\)는 자기수반이다.",
      "\\(T\\)는 콤팩트이다."
    ],
    "en": [
      "A bounded operator on a Hilbert space \\(T\\) satisfies \\(T^*T=I\\). What must hold?",
      "\\(TT^*\\) is self-adjoint and idempotent, with range equal to the range of \\(T\\). Surjectivity is not required.",
      "\\(T\\) is surjective.",
      "\\(TT^*\\) is the orthogonal projection onto the range of \\(T\\).",
      "\\(T\\) is self-adjoint.",
      "\\(T\\) is compact."
    ]
  },
  "me18.axler.ch10.q09": {
    "source": [
      "\\(\\mathbb R^5\\)에서 랭크 3인 직교사영 \\(P\\)와 \\(A=2P-I\\)를 생각하자. \\(\\operatorname{tr}(A^3)\\)은? 답은 정수로 입력하라.",
      "상에서 고윳값 1이 세 개, 핵에서 -1이 두 개이다. 세제곱 후에도 같으므로 자취는 1이다."
    ],
    "en": [
      "On \\(\\mathbb R^5\\), let \\(P\\) be an orthogonal projection of rank 3 and \\(A=2P-I\\). What is \\(\\operatorname{tr}(A^3)\\)? Enter an integer.",
      "There are three eigenvalues 1 on the range and two eigenvalues -1 on the kernel. Cubing preserves them, giving trace 1."
    ]
  },
  "me18.axler.ch11.q01": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f(t)=2\\cos(3t)\\)의 \\(\\widehat f(-3)\\)은?",
      "오일러 공식으로 두 지수함수의 계수가 각각 1이다.",
      "0",
      "2",
      "1",
      "-1"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). What is \\(\\widehat f(-3)\\) for \\(f(t)=2\\cos(3t)\\)?",
      "Euler’s formula gives coefficient 1 for each exponential.",
      "0",
      "2",
      "1",
      "-1"
    ]
  },
  "me18.axler.ch11.q02": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f(t)=1+2e^{it}+3e^{-2it}\\)의 정규화된 \\(L^2\\) 노름의 제곱은? 답은 정수로 입력하라.",
      "직교성으로 \\(1+4+9=14\\)이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). What is the squared normalized \\(L^2\\) norm of \\(f(t)=1+2e^{it}+3e^{-2it}\\)? Enter an integer.",
      "Orthogonality gives \\(1+4+9=14\\)."
    ]
  },
  "me18.axler.ch11.q03": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(g(t)=f(t-\\pi)\\)일 때 \\(\\widehat g(n)\\)은?",
      "주기성을 이용해 적분 변수를 이동하면 \\(e^{-in\\pi}=(-1)^n\\)이 곱해진다.",
      "\\((-1)^n\\widehat f(n)\\)",
      "\\(\\widehat f(n-1)\\)",
      "\\(-\\widehat f(n)\\)",
      "\\(\\widehat f(-n)\\)"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). If \\(g(t)=f(t-\\pi)\\), what is \\(\\widehat g(n)\\)?",
      "Translating the integration variable using periodicity introduces the factor \\(e^{-in\\pi}=(-1)^n\\).",
      "\\((-1)^n\\widehat f(n)\\)",
      "\\(\\widehat f(n-1)\\)",
      "\\(-\\widehat f(n)\\)",
      "\\(\\widehat f(-n)\\)"
    ]
  },
  "me18.axler.ch11.q04": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. 실숫값 짝함수 \\(f\\in L^2\\)의 푸리에 계수는 어떤 성질을 갖는가?",
      "실숫값 조건은 켤레 대칭을, 짝함수 조건은 지표 반전에 대한 대칭을 준다.",
      "모두 양수",
      "홀수 지표에서 모두 0",
      "모두 순허수",
      "모두 실수이며 지표 반전에 대칭"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). Which property holds for the Fourier coefficients of a real-valued even function \\(f\\in L^2\\)?",
      "Real-valuedness gives conjugate symmetry, and evenness gives symmetry under index reversal.",
      "All positive",
      "All zero at odd indices",
      "All purely imaginary",
      "All real and symmetric under index reversal"
    ]
  },
  "me18.axler.ch11.q05": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. 두 \\(L^2\\) 함수의 모든 푸리에 계수가 같으면 모든 점에서 함수값이 같다.",
      "완비성은 거의 모든 점에서의 일치만 보장한다. 한 점의 값을 바꾸어도 계수는 변하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). If two \\(L^2\\) functions have identical Fourier coefficients, their values agree at every point.",
      "Completeness guarantees equality only almost everywhere. Changing a value at one point leaves the coefficients unchanged.",
      "True",
      "False"
    ]
  },
  "me18.axler.ch11.q06": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f(t)=4\\cos t+6\\sin(2t)+2\\cos(4t)\\)를 \\(\\operatorname{span}\\{1,\\cos t,\\sin t\\}\\)의 원소로 최적 근사할 때 정규화된 \\(L^2\\) 오차의 제곱은? 답은 정수로 입력하라.",
      "직교사영은 첫 항만 남긴다. 나머지 두 항의 제곱 노름 합은 \\((36+4)/2=20\\)이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). What is the squared normalized \\(L^2\\) error of the best approximation to \\(f(t)=4\\cos t+6\\sin(2t)+2\\cos(4t)\\) from \\(\\operatorname{span}\\{1,\\cos t,\\sin t\\}\\)? Enter an integer.",
      "The orthogonal projection retains only the first term. The remaining squared norms sum to \\((36+4)/2=20\\)."
    ]
  },
  "me18.axler.ch11.q07": {
    "source": [
      "원에서 푸리에 계수를 \\(\\widehat h(n)=\\int_0^{2\\pi}h(t)e^{-int}\\,dt/(2\\pi)\\)로 정의한다. \\(f(t)=t\\)를 \\(0<t<2\\pi\\)에서 정의해 주기적으로 연장하고 \\(g(t)=e^{it}f(t)\\)로 둔다. \\(S_2g(0)=\\sum_{n=-2}^{2}\\widehat g(n)\\)의 값은?",
      "부분적분으로 \\(\\widehat f(0)=\\pi\\), \\(n\\ne0\\)일 때 \\(\\widehat f(n)=i/n\\)이다. 변조로 \\(\\widehat g(n)=\\widehat f(n-1)\\)이므로 지표 \\(-3,-2,-1,0,1\\)의 합을 취한다. \\(-1,1\\)의 항은 상쇄되어 \\(\\pi-5i/6\\)이다.",
      "\\(\\pi\\)",
      "\\(\\pi-5i/6\\)",
      "\\(\\pi+5i/6\\)",
      "\\(\\pi-i/3\\)"
    ],
    "en": [
      "On the circle use Fourier coefficients \\(\\widehat h(n)=\\int_0^{2\\pi}h(t)e^{-int}\\,dt/(2\\pi)\\). Periodically extend \\(f(t)=t\\) for \\(0<t<2\\pi\\), and set \\(g(t)=e^{it}f(t)\\). What is \\(S_2g(0)=\\sum_{n=-2}^{2}\\widehat g(n)\\)?",
      "Integration by parts gives \\(\\widehat f(0)=\\pi\\) and \\(\\widehat f(n)=i/n\\) for \\(n\\ne0\\). Since modulation gives \\(\\widehat g(n)=\\widehat f(n-1)\\), sum over indices \\(-3,-2,-1,0,1\\). The terms at \\(-1,1\\) cancel, leaving \\(\\pi-5i/6\\).",
      "\\(\\pi\\)",
      "\\(\\pi-5i/6\\)",
      "\\(\\pi+5i/6\\)",
      "\\(\\pi-i/3\\)"
    ]
  },
  "me18.axler.ch11.q08": {
    "source": [
      "원에서 푸리에 계수를 \\(\\widehat h(n)=\\int_0^{2\\pi}h(t)e^{-int}\\,dt/(2\\pi)\\)로 정의한다. 다음 중 실숫값인 \\(L^2\\) 함수의 푸리에 계수열이 될 수 있는 것은? 지표 \\(n\\)은 모든 정수를 돈다.",
      "Riesz–Fischer 정리로 제곱합 가능성이 필요충분하고, 푸리에 전개의 유일성으로 실숫값 조건은 \\(a_{-n}=\\overline{a_n}\\)과 동치이다. 첫째 수열만 두 조건을 모두 만족한다.",
      "\\(a_n=(1+in)^{-1}\\)",
      "\\(a_n=(1+|n|)^{-1/2}\\)",
      "\\(a_n=i(1+|n|)^{-1}\\)",
      "\\(n\\ge0\\)에서는 \\(a_n=(1+|n|)^{-1}\\), \\(n<0\\)에서는 \\(a_n=0\\)"
    ],
    "en": [
      "On the circle use Fourier coefficients \\(\\widehat h(n)=\\int_0^{2\\pi}h(t)e^{-int}\\,dt/(2\\pi)\\). Which of these sequences can be the Fourier coefficients of a real-valued \\(L^2\\) function? The index \\(n\\) runs over all integers.",
      "Riesz–Fischer makes square summability necessary and sufficient for an \\(L^2\\) function. By uniqueness, real-valuedness is equivalent to \\(a_{-n}=\\overline{a_n}\\). Only the first sequence meets both conditions.",
      "\\(a_n=(1+in)^{-1}\\)",
      "\\(a_n=(1+|n|)^{-1/2}\\)",
      "\\(a_n=i(1+|n|)^{-1}\\)",
      "\\(a_n=(1+|n|)^{-1}\\) for \\(n\\ge0\\), and \\(a_n=0\\) for \\(n<0\\)"
    ]
  },
  "me18.axler.ch11.q09": {
    "source": [
      "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f\\)는 절대연속인 주기 함수이고 \\(f'\\in L^2\\)이다. \\(\\widehat f(2)=3\\), \\(\\widehat f(-1)=4\\)이며 \\(n\\notin\\{-1,0,2\\}\\)이면 \\(\\widehat f(n)=0\\)이다. \\(f'\\)의 정규화된 제곱 노름은? 답은 정수로 입력하라.",
      "주기 경계항이 소거되어 미분의 계수는 \\(in\\widehat f(n)\\)이다. Parseval로 \\(36+16=52\\)이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\), normalize by \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\). Let \\(f\\) be an absolutely continuous periodic function with \\(f'\\in L^2\\). Suppose \\(\\widehat f(2)=3\\), \\(\\widehat f(-1)=4\\), and \\(\\widehat f(n)=0\\) for \\(n\\notin\\{-1,0,2\\}\\). What is the squared normalized norm of \\(f'\\)? Enter an integer.",
      "The periodic boundary term cancels, so the derivative coefficients are \\(in\\widehat f(n)\\). Parseval gives \\(36+16=52\\)."
    ]
  }
});
