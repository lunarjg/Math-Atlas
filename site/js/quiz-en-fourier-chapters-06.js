// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fo06.stein.ch06.q01": {
    "source": [
      "\\(L^2(\\mathbb R)\\) Fourier 승수의 기호가 \\(m(\\xi)=3e^{-\\xi^2}\\)일 때 연산자 노름은?",
      "Plancherel 정리에 의해 기호의 본질적 상한인 3이다.",
      "1",
      "3",
      "6",
      "9"
    ],
    "en": [
      "What is the operator norm of the Fourier multiplier on \\(L^2(\\mathbb R)\\) with symbol \\(m(\\xi)=3e^{-\\xi^2}\\)?",
      "By Plancherel, the norm is the essential supremum of the symbol, namely 3.",
      "1",
      "3",
      "6",
      "9"
    ]
  },
  "fo06.stein.ch06.q02": {
    "source": [
      "\\(L^2(\\mathbb R)\\)의 Hilbert 변환 \\(H\\)의 기호가 \\(-i\\operatorname{sgn}\\xi\\)일 때 \\(H^2\\)는?",
      "기호를 제곱하면 거의 모든 곳에서 \\(-1\\)이다.",
      "\\(H\\)",
      "\\(I\\)",
      "\\(-I\\)",
      "\\(0\\)"
    ],
    "en": [
      "On \\(L^2(\\mathbb R)\\), let the Hilbert transform \\(H\\) have symbol \\(-i\\operatorname{sgn}\\xi\\). What is \\(H^2\\)?",
      "Squaring the symbol gives \\(-1\\) almost everywhere.",
      "\\(H\\)",
      "\\(I\\)",
      "\\(-I\\)",
      "\\(0\\)"
    ]
  },
  "fo06.stein.ch06.q03": {
    "source": [
      "\\(K(x)=1/x\\)에 대해 대칭 절단 적분 \\(\\int_{\\varepsilon<|x|<R}K(x)\\,dx\\)의 값은?",
      "홀함수의 대칭 영역 적분은 0이다.",
      "0",
      "1",
      "\\(\\log(R/\\varepsilon)\\)",
      "\\(2\\log(R/\\varepsilon)\\)"
    ],
    "en": [
      "For \\(K(x)=1/x\\), what is the symmetric truncated integral \\(\\int_{\\varepsilon<|x|<R}K(x)\\,dx\\)?",
      "The integral of an odd function over a symmetric domain is zero.",
      "0",
      "1",
      "\\(\\log(R/\\varepsilon)\\)",
      "\\(2\\log(R/\\varepsilon)\\)"
    ]
  },
  "fo06.stein.ch06.q04": {
    "source": [
      "\\(L^2(\\mathbb R)\\) 위 Fourier 승수 \\(T\\)의 기호가 \\(1_{(0,1)}-1_{(1,2)}\\)일 때, \\(T^2\\)의 기호는 양의 측도를 갖는 집합에서 취하는 서로 다른 값이 몇 개인가? 답은 정수로 입력하라.",
      "기호를 곱하면 거의 모든 점에서 \\(1_{(0,2)}\\)이다. 두 값 \\(0\\)과 \\(1\\)은 각각 양의 측도를 갖는 집합에서 나타난다."
    ],
    "en": [
      "Let \\(T\\) be the Fourier multiplier on \\(L^2(\\mathbb R)\\) with symbol \\(1_{(0,1)}-1_{(1,2)}\\). How many distinct values does the symbol of \\(T^2\\) take on sets of positive measure? Enter an integer.",
      "Multiplication of the symbols gives \\(1_{(0,2)}\\) almost everywhere. Its two values, \\(0\\) and \\(1\\), each occur on sets of positive measure."
    ]
  },
  "fo06.stein.ch06.q05": {
    "source": [
      "\\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)\\,dx\\)로 정한다. \\(D=-i\\partial_x\\)의 기호를 \\(\\xi=-3\\)에서 평가하라. 답은 정수로 입력하라.",
      "부분적분으로 \\(D\\)의 기호는 \\(\\xi\\)이다."
    ],
    "en": [
      "Use \\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)\\,dx\\). Evaluate the symbol of \\(D=-i\\partial_x\\) at \\(\\xi=-3\\). Enter an integer.",
      "Integration by parts gives the symbol \\(\\xi\\) for \\(D\\)."
    ]
  },
  "fo06.stein.ch06.q06": {
    "source": [
      "\\(P\\)는 양의 주파수에 대한 직교사영이고 \\(M f(x)=e^{ix}f(x)\\)이다. \\(M^{-1}PM-P\\)의 기호는?",
      "변조는 주파수를 1만큼 이동시키므로 차는 \\(1_{\\xi>-1}-1_{\\xi>0}\\)이다. 끝점은 무시한다.",
      "\\(1_{(0,1)}\\)",
      "\\(-1_{(-1,0)}\\)",
      "\\(1_{(1,\\infty)}\\)",
      "\\(1_{(-1,0)}\\)"
    ],
    "en": [
      "Let \\(P\\) be the orthogonal projection onto positive frequencies and \\(M f(x)=e^{ix}f(x)\\). What is the symbol of \\(M^{-1}PM-P\\)?",
      "Modulation shifts frequencies by 1, giving \\(1_{\\xi>-1}-1_{\\xi>0}\\). Endpoints are immaterial.",
      "\\(1_{(0,1)}\\)",
      "\\(-1_{(-1,0)}\\)",
      "\\(1_{(1,\\infty)}\\)",
      "\\(1_{(-1,0)}\\)"
    ]
  },
  "fo06.stein.ch06.q07": {
    "source": [
      "\\(T\\)의 기호는 \\(m(\\xi)=(1+i\\xi)/(1-i\\xi)\\)이다. 어느 명제가 참인가?",
      "기호의 절댓값은 1이고 켤레가 역수이다. 따라서 유니터리이나 기호가 실수가 아니므로 자기수반은 아니다.",
      "자기수반이다",
      "유니터리이다",
      "영연산자이다",
      "직교사영이다"
    ],
    "en": [
      "Let \\(T\\) have symbol \\(m(\\xi)=(1+i\\xi)/(1-i\\xi)\\). Which statement is true?",
      "The symbol has modulus 1 and its conjugate is its reciprocal. Thus the operator is unitary but not self-adjoint.",
      "It is self-adjoint",
      "It is unitary",
      "It is zero",
      "It is an orthogonal projection"
    ]
  },
  "fo06.stein.ch06.q08": {
    "source": [
      "\\(H\\)의 기호가 \\(-i\\operatorname{sgn}\\xi\\)일 때 \\(T=(2I+H)^*(2I+H)+3H^2\\)의 \\(L^2\\) 연산자 노름을 구하라. 답은 정수로 입력하라.",
      "\\(H^*=-H\\), \\(H^2=-I\\)이므로 첫 항은 \\(5I\\), 전체는 \\(2I\\)이다."
    ],
    "en": [
      "For the Hilbert transform with symbol \\(-i\\operatorname{sgn}\\xi\\), find the \\(L^2\\) operator norm of \\(T=(2I+H)^*(2I+H)+3H^2\\). Enter an integer.",
      "Using \\(H^*=-H\\) and \\(H^2=-I\\), the first term is \\(5I\\) and the total is \\(2I\\)."
    ]
  },
  "fo06.stein.ch06.q09": {
    "source": [
      "모든 유계 가측 Fourier 승수 기호는 원점 밖에서 연속인 대표를 가지는가?",
      "아니다. \\(1_{(1,2)}\\)는 Plancherel에 의해 유계 \\(L^2\\) 승수이지만 1에서 양쪽의 본질적 극한이 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does every bounded measurable Fourier multiplier symbol admit a representative continuous away from the origin?",
      "No. By Plancherel, \\(1_{(1,2)}\\) is a bounded \\(L^2\\) multiplier, but its essential one-sided limits at 1 differ.",
      "True",
      "False"
    ]
  },
  "fo06.stein.ch07.q01": {
    "source": [
      "서로 직교하는 두 비영 직교사영 \\(P,Q\\)에 대해 \\(\\|P+Q\\|\\)는?",
      "합 역시 비영 직교사영이다.",
      "1",
      "2",
      "0",
      "4"
    ],
    "en": [
      "For two nonzero orthogonal projections \\(P,Q\\) with orthogonal ranges, what is \\(\\|P+Q\\|\\)?",
      "Their sum is again a nonzero orthogonal projection.",
      "1",
      "2",
      "0",
      "4"
    ]
  },
  "fo06.stein.ch07.q02": {
    "source": [
      "\\(T_j^*T_k=0\\) (\\(j\\ne k\\))인 유한 연산자족에 대해 항상 성립하는 식은?",
      "합의 제곱 노름을 내적으로 전개하면 교차항이 사라진다.",
      "\\(\\|\\sum T_jf\\|=\\sum\\|T_jf\\|\\)",
      "\\(\\sum T_j=0\\)",
      "\\(\\|\\sum T_jf\\|^2=\\sum\\|T_jf\\|^2\\)",
      "\\(\\|\\sum T_j\\|=0\\)"
    ],
    "en": [
      "For a finite family with \\(T_j^*T_k=0\\) whenever \\(j\\ne k\\), which identity always holds?",
      "Expanding the squared norm eliminates all cross terms.",
      "\\(\\|\\sum T_jf\\|=\\sum\\|T_jf\\|\\)",
      "\\(\\sum T_j=0\\)",
      "\\(\\|\\sum T_jf\\|^2=\\sum\\|T_jf\\|^2\\)",
      "\\(\\|\\sum T_j\\|=0\\)"
    ]
  },
  "fo06.stein.ch07.q03": {
    "source": [
      "Cotlar–Stein 보조정리의 표준 충분조건에 등장하는 교차항의 노름은?",
      "두 종류의 곱 모두에 대한 제곱근 노름의 합을 제어한다.",
      "\\(\\|T_j+T_k\\|\\)",
      "\\(\\|T_j-T_k\\|\\)",
      "Only \\(\\|T_jT_k\\|\\)",
      "\\(\\|T_j^*T_k\\|,\\ \\|T_jT_k^*\\|\\)"
    ],
    "en": [
      "Which cross-term norms occur in the standard sufficient condition of the Cotlar–Stein lemma?",
      "The sums of square roots of norms of both kinds of products are controlled.",
      "\\(\\|T_j+T_k\\|\\)",
      "\\(\\|T_j-T_k\\|\\)",
      "Only \\(\\|T_jT_k\\|\\)",
      "\\(\\|T_j^*T_k\\|,\\ \\|T_jT_k^*\\|\\)"
    ]
  },
  "fo06.stein.ch07.q04": {
    "source": [
      "서로 직교하는 단위벡터 \\(u,v\\)에 대해 \\(\\|3u+4v\\|^2\\)를 구하라. 답은 정수로 입력하라.",
      "피타고라스 정리로 9+16=25이다."
    ],
    "en": [
      "For orthogonal unit vectors \\(u,v\\), find \\(\\|3u+4v\\|^2\\). Enter an integer.",
      "By Pythagoras, 9+16=25."
    ]
  },
  "fo06.stein.ch07.q05": {
    "source": [
      "\\(P_1,P_2,P_3\\)가 서로 직교하는 비영 직교사영일 때 \\(\\|2P_1-5P_2+3P_3\\|\\)를 구하라. 답은 정수로 입력하라.",
      "직교 분해에서 노름은 계수 절댓값의 최댓값이다."
    ],
    "en": [
      "For three nonzero orthogonal projections with mutually orthogonal ranges, find \\(\\|2P_1-5P_2+3P_3\\|\\). Enter an integer.",
      "On the orthogonal decomposition, the norm is the largest absolute coefficient."
    ]
  },
  "fo06.stein.ch07.q06": {
    "source": [
      "\\(T_jf=\\langle f,e_j\\rangle e_1\\)이고 \\(e_1,\\ldots,e_N\\)은 정규직교족이다(내적은 첫 변수에 선형). \\(N>1\\)일 때 합의 노름은?",
      "합은 계수들의 합을 \\(e_1\\) 방향으로 보낸다. Cauchy–Schwarz 상한은 모든 계수가 같은 단위벡터에서 달성된다.",
      "\\(1\\)",
      "\\(\\sqrt N\\)",
      "\\(N\\)",
      "\\(N^2\\)"
    ],
    "en": [
      "Let \\(T_jf=\\langle f,e_j\\rangle e_1\\), where \\(e_1,\\ldots,e_N\\) are orthonormal and the inner product is linear in its first argument. For \\(N>1\\), what is the norm of the sum?",
      "The sum maps the sum of the coefficients into the direction of \\(e_1\\). The Cauchy–Schwarz bound is attained by a unit vector with equal coefficients.",
      "\\(1\\)",
      "\\(\\sqrt N\\)",
      "\\(N\\)",
      "\\(N^2\\)"
    ]
  },
  "fo06.stein.ch07.q07": {
    "source": [
      "유한 연산자족에 대해 두 교차곱의 노름이 모두 \\(4^{-|j-k|}\\) 이하이다. Cotlar–Stein 보조정리로 얻는 지표 개수와 무관한 상한은?",
      "제곱근을 합하면 \\(1+2\\sum_{r=1}^\\infty 2^{-r}=3\\)이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "For a finite operator family, both cross-product norms are bounded by \\(4^{-|j-k|}\\). Which bound independent of the number of indices follows from Cotlar–Stein?",
      "Summing square roots gives \\(1+2\\sum_{r=1}^\\infty 2^{-r}=3\\).",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "fo06.stein.ch07.q08": {
    "source": [
      "\\(P_j\\)는 \\(L^2(\\mathbb R)\\)에서 주파수 구간 \\((j,j+2)\\)의 사영이다. \\(T=P_0+2P_1-P_2+3P_3\\)의 노름을 구하라. 답은 정수로 입력하라.",
      "연속 단위 구간에서 합의 기호는 차례로 1,3,1,2,3이고 나머지는 0이다. 본질적 상한은 3이다."
    ],
    "en": [
      "Let \\(P_j\\) project onto the frequency interval \\((j,j+2)\\) in \\(L^2(\\mathbb R)\\). Find the norm of \\(T=P_0+2P_1-P_2+3P_3\\). Enter an integer.",
      "On successive unit intervals the symbol is 1,3,1,2,3, and zero elsewhere. Its essential supremum in modulus is 3."
    ]
  },
  "fo06.stein.ch07.q09": {
    "source": [
      "유계 연산자열 \\((T_j)_{j\\ge1}\\)의 모든 유한 부분합의 노름이 균등 유계이면 \\(\\sum_{k\\ge1}\\|T_1^*T_k\\|^{1/2}<\\infty\\)이다.",
      "영이 아닌 힐베르트 공간에서 \\(T_j=j^{-2}I\\)로 놓으면 연산자 노름은 합이 유한하지만 \\(\\|T_1^*T_k\\|^{1/2}=1/k\\)이다. 일반적인 Cotlar–Stein 가합 조건은 충분조건이지 필요조건이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "For any bounded operators \\((T_j)_{j\\ge1}\\), a uniform bound on the norms of all finite partial sums forces \\(\\sum_{k\\ge1}\\|T_1^*T_k\\|^{1/2}<\\infty\\).",
      "Take \\(T_j=j^{-2}I\\) on a nonzero Hilbert space. The operator norms are summable, but \\(\\|T_1^*T_k\\|^{1/2}=1/k\\). The usual Cotlar–Stein summability is sufficient, not necessary.",
      "True",
      "False"
    ]
  }
});
