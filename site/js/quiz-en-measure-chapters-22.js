// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me22.royden.ch13.q01": {
    "source": [
      "실수 공간 \\(\\ell^1_2\\)에서 \\(T(x,y)=(2x-y,3x+4y)\\)의 공역도 \\(\\ell^1_2\\)일 때 연산자 노름은?",
      "최대 절대 열합은 \\(\\max(2+3,1+4)=5\\)이며 표준기저에서 달성된다.",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)"
    ],
    "en": [
      "What is the operator norm of \\(T(x,y)=(2x-y,3x+4y)\\) from real \\(\\ell^1_2\\) to \\(\\ell^1_2\\)?",
      "The maximum absolute column sum is \\(\\max(2+3,1+4)=5\\), attained on a standard basis vector.",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)"
    ]
  },
  "me22.royden.ch13.q02": {
    "source": [
      "\\(C[0,1]\\)에 상한 노름을 주고 \\(Tf(t)=\\int_0^t 6s f(s)\\,ds\\)라 하자. \\(\\|T\\|\\)을 구하라. 답은 정수로 입력하라.",
      "\\(|Tf(t)|\\le 3t^2\\|f\\|_\\infty\\)이고 \\(f=1\\)에서 등호가 성립한다."
    ],
    "en": [
      "Equip \\(C[0,1]\\) with the supremum norm and let \\(Tf(t)=\\int_0^t 6s f(s)\\,ds\\). Find \\(\\|T\\|\\). Enter an integer.",
      "\\(|Tf(t)|\\le 3t^2\\|f\\|_\\infty\\), with equality in the norm bound for \\(f=1\\)."
    ]
  },
  "me22.royden.ch13.q03": {
    "source": [
      "\\(\\ell^2\\)에서 \\(T(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\)의 치역은?",
      "첫 좌표가 0인 모든 수열은 왼쪽으로 한 칸 이동하면 원상을 얻는다. 이 부분공간은 닫혀 있다.",
      "전체 공간",
      "첫 좌표가 0인 닫힌 부분공간",
      "유한 지지 수열의 공간",
      "조밀하지만 닫히지 않은 부분공간"
    ],
    "en": [
      "What is the range of \\(T(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\) on \\(\\ell^2\\)?",
      "Every sequence with first coordinate zero has a preimage obtained by shifting left. This subspace is closed.",
      "The whole space",
      "The closed subspace with first coordinate zero",
      "The space of finitely supported sequences",
      "A dense nonclosed subspace"
    ]
  },
  "me22.royden.ch13.q04": {
    "source": [
      "\\(\\mathbb R^3\\)의 유클리드 노름에 대해 \\(T(x,y,z)=(3x,4x,2z)\\)라 하자. \\(\\|T\\|\\)은? 답은 정수로 입력하라.",
      "\\(\\|Tv\\|^2=25x^2+4z^2\\le25\\|v\\|^2\\)이고 \\((1,0,0)\\)에서 달성된다."
    ],
    "en": [
      "With Euclidean norms on \\(\\mathbb R^3\\), let \\(T(x,y,z)=(3x,4x,2z)\\). Find \\(\\|T\\|\\). Enter an integer.",
      "\\(\\|Tv\\|^2=25x^2+4z^2\\le25\\|v\\|^2\\), attained at \\((1,0,0)\\)."
    ]
  },
  "me22.royden.ch13.q05": {
    "source": [
      "\\(T:\\ell^2\\to\\ell^2\\), \\((Tx)_n=x_n/n\\)이다. 치역의 성질은?",
      "유한 지지 수열을 모두 포함하므로 조밀하다. 그러나 \\((1/n)_n\\)의 원상은 상수 수열이어야 하므로 치역에 속하지 않는다.",
      "닫혀 있고 조밀하지 않다",
      "전체 공간이다",
      "조밀하지만 닫혀 있지 않다",
      "유한 차원이다"
    ],
    "en": [
      "Let \\(T:\\ell^2\\to\\ell^2\\) satisfy \\((Tx)_n=x_n/n\\). Which property does its range have?",
      "The range contains every finitely supported sequence, so it is dense. But \\((1/n)_n\\) has no preimage in \\(\\ell^2\\), since its preimage would be constant.",
      "Closed and not dense",
      "The whole space",
      "Dense but not closed",
      "Finite-dimensional"
    ]
  },
  "me22.royden.ch13.q06": {
    "source": [
      "\\(X=(C[0,1],\\|\\cdot\\|_\\infty)\\)에서 \\(Y=(C[0,1],\\|\\cdot\\|_1)\\)로 가는 항등사상에 열린 사상 정리를 적용할 수 없는 이유는?",
      "연속 전단사이지만 \\(Y\\)는 완비가 아니다. 계단함수를 연속함수로 \\(L^1\\) 근사하면 연속 대표가 없는 극한을 얻는다.",
      "선형이 아니다",
      "전사가 아니다",
      "정의역이 완비가 아니다",
      "공역이 완비가 아니다"
    ],
    "en": [
      "Why does the open mapping theorem not apply to the identity from \\(X=(C[0,1],\\|\\cdot\\|_\\infty)\\) onto \\(Y=(C[0,1],\\|\\cdot\\|_1)\\)?",
      "The map is a continuous bijection, but \\(Y\\) is incomplete. Continuous approximations to a step function converge in \\(L^1\\) to a function with no continuous representative.",
      "It is not linear",
      "It is not surjective",
      "The domain is incomplete",
      "The codomain is incomplete"
    ]
  },
  "me22.royden.ch13.q07": {
    "source": [
      "\\(S\\)를 \\(\\ell^2\\)의 오른쪽 이동이라 하자. \\(T=3I-S\\)일 때 \\(6\\|T^{-1}\\|\\)을 구하라. 답은 정수로 입력하라.",
      "Neumann 급수로 역이 존재하고 노름은 \\(1/2\\) 이하이다. 처음 \\(N\\)개 좌표가 \\(1/\\sqrt N\\)인 단위벡터 \\(u_N\\)에 대해 \\(\\|Su_N-u_N\\|=\\sqrt{2/N}\\)이므로 \\(\\|Tu_N\\|\\to2\\). 따라서 역노름은 정확히 \\(1/2\\)이다."
    ],
    "en": [
      "Let \\(S\\) be the right shift on \\(\\ell^2\\) and \\(T=3I-S\\). Find \\(6\\|T^{-1}\\|\\). Enter an integer.",
      "The Neumann series gives an inverse of norm at most \\(1/2\\). For the unit vector \\(u_N\\) with first \\(N\\) entries \\(1/\\sqrt N\\), we have \\(\\|Su_N-u_N\\|=\\sqrt{2/N}\\), so \\(\\|Tu_N\\|\\to2\\). Hence the inverse norm is exactly \\(1/2\\)."
    ]
  },
  "me22.royden.ch13.q08": {
    "source": [
      "Banach 공간 사이의 유계 선형사상 \\(T:X\\to Y\\)에 대해 \\(\\operatorname{ran}T\\)가 닫혀 있다는 조건과 동치인 것은?",
      "유도 사상 \\(X/\\ker T\\to\\operatorname{ran}T\\)는 유계 전단사이다. 공역이 닫혀 있으면 유계 역 정리로 몫 노름에 대한 하한을 얻는다. 역으로 이 하한에 의해 치역에서 수렴하는 수열의 몫 원상들은 Cauchy 수열이 된다. 몫공간의 완비성과 사상의 연속성으로 극한도 치역에 속한다.",
      "\\(T\\)는 단사이다",
      "\\(\\ker T\\)는 유한 차원이다",
      "어떤 \\(c>0\\)에 대해 모든 \\(x\\in X\\)에서 \\(\\|Tx\\|\\ge c\\operatorname{dist}(x,\\ker T)\\)이다",
      "\\(T\\)는 콤팩트하다"
    ],
    "en": [
      "Let \\(T:X\\to Y\\) be bounded and linear between Banach spaces. Which condition is equivalent to \\(\\operatorname{ran}T\\) being closed?",
      "The induced map \\(X/\\ker T\\to\\operatorname{ran}T\\) is bounded and bijective. If its target is closed, the bounded inverse theorem gives the quotient lower bound. Conversely, that bound makes the quotient preimages of any convergent sequence in the range Cauchy; the quotient is complete, so continuity yields a preimage of the limit.",
      "\\(T\\) is injective",
      "\\(\\ker T\\) is finite-dimensional",
      "There is \\(c>0\\) such that \\(\\|Tx\\|\\ge c\\operatorname{dist}(x,\\ker T)\\) for every \\(x\\in X\\)",
      "\\(T\\) is compact"
    ]
  },
  "me22.royden.ch13.q09": {
    "source": [
      "\\(c_{00}\\)에 상한 노름을 주고 \\(F_n(x)=nx_n\\)이라 하자. 각 \\(x\\)에 대해 \\(\\sup_n|F_n(x)|<\\infty\\)이므로 \\(\\sup_n\\|F_n\\|<\\infty\\)이다.",
      "각 수열은 유한 지지이지만 \\(\\|F_n\\|=n\\)이다. 정의역이 완비가 아니므로 균등 유계성 정리를 적용할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Equip \\(c_{00}\\) with the supremum norm and let \\(F_n(x)=nx_n\\). Since \\(\\sup_n|F_n(x)|<\\infty\\) for each \\(x\\), it follows that \\(\\sup_n\\|F_n\\|<\\infty\\).",
      "Each sequence has finite support, but \\(\\|F_n\\|=n\\). The domain is incomplete, so the uniform boundedness theorem does not apply.",
      "True",
      "False"
    ]
  },
  "me22.royden.ch14.q01": {
    "source": [
      "실수 \\(\\ell^\\infty_3\\)에서 \\(f(x)=2x_1-3x_2+x_3\\)의 노름은?",
      "절댓값 계수의 합은 6이고 \\((1,-1,1)\\)에서 달성된다.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)"
    ],
    "en": [
      "What is the norm of \\(f(x)=2x_1-3x_2+x_3\\) on real \\(\\ell^\\infty_3\\)?",
      "The sum of absolute coefficients is 6, attained at \\((1,-1,1)\\).",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)"
    ]
  },
  "me22.royden.ch14.q02": {
    "source": [
      "\\(C[-1,1]\\)의 상한 노름에 대해 \\(f(g)=2g(-1)-5g(1)\\)이라 하자. \\(\\|f\\|\\)은? 답은 정수로 입력하라.",
      "삼각부등식으로 7 이하이며 \\(g(t)=-t\\)에서 7을 얻는다."
    ],
    "en": [
      "On \\(C[-1,1]\\) with the supremum norm, let \\(f(g)=2g(-1)-5g(1)\\). Find \\(\\|f\\|\\). Enter an integer.",
      "The triangle inequality gives an upper bound of 7, attained by \\(g(t)=-t\\)."
    ]
  },
  "me22.royden.ch14.q03": {
    "source": [
      "\\(M=\\{(x,y,z):x+y=0\\}\\)의 실수 3차원 공간에서의 소멸자를 표준 쌍대 좌표로 나타내면?",
      "\\((1,-1,0)\\)과 \\((0,0,1)\\)에서 소멸하려면 계수가 \\(a=b\\), \\(c=0\\)이어야 한다.",
      "\\(\\operatorname{span}(1,1,0)\\)",
      "\\(\\operatorname{span}(1,-1,0)\\)",
      "\\(\\operatorname{span}(0,0,1)\\)",
      "\\(\\mathbb R^3\\)"
    ],
    "en": [
      "In standard dual coordinates, what is the annihilator of \\(M=\\{(x,y,z):x+y=0\\}\\) in real three-dimensional space?",
      "Vanishing on \\((1,-1,0)\\) and \\((0,0,1)\\) requires coefficients \\(a=b\\) and \\(c=0\\).",
      "\\(\\operatorname{span}(1,1,0)\\)",
      "\\(\\operatorname{span}(1,-1,0)\\)",
      "\\(\\operatorname{span}(0,0,1)\\)",
      "\\(\\mathbb R^3\\)"
    ]
  },
  "me22.royden.ch14.q04": {
    "source": [
      "\\(T:\\mathbb R^2\\to\\mathbb R^3\\), \\(T(x,y)=(x+y,2x,y)\\)이다. 쌍대사상 \\(T^*\\)에 좌표 \\((1,3,-2)\\)인 범함수를 넣었을 때 첫 좌표는? 답은 정수로 입력하라.",
      "합성하면 \\((x+y)+6x-2y=7x-y\\)이다."
    ],
    "en": [
      "Let \\(T:\\mathbb R^2\\to\\mathbb R^3\\) be \\(T(x,y)=(x+y,2x,y)\\). What is the first coordinate of \\(T^*\\) applied to the functional with coordinates \\((1,3,-2)\\)? Enter an integer.",
      "Composition gives \\((x+y)+6x-2y=7x-y\\)."
    ]
  },
  "me22.royden.ch14.q05": {
    "source": [
      "상한 노름을 준 \\(c_0\\) 위 범함수 \\(f(x)=\\sum_{n=1}^\\infty 2^{-n}x_n\\)에 대해 옳은 것은?",
      "노름은 계수의 합 1이다. 처음 유한 개 좌표가 1인 수열로 근사할 수 있지만 등호에는 모든 좌표의 절댓값이 1이어야 하므로 달성되지 않는다.",
      "노름은 1이고 달성된다",
      "노름은 1이고 달성되지 않는다",
      "노름은 2이다",
      "연속이 아니다"
    ],
    "en": [
      "Which statement holds for the functional \\(f(x)=\\sum_{n=1}^\\infty 2^{-n}x_n\\) on \\(c_0\\) with the supremum norm?",
      "The norm is the coefficient sum 1. Finite initial strings of ones approximate it, but equality requires every coordinate to have absolute value 1, impossible in \\(c_0\\).",
      "Its norm is 1 and is attained",
      "Its norm is 1 and is not attained",
      "Its norm is 2",
      "It is not continuous"
    ]
  },
  "me22.royden.ch14.q06": {
    "source": [
      "\\(J:c_0\\hookrightarrow\\ell^\\infty\\)가 포함사상이다. \\(J^*:(\\ell^\\infty)^*\\to(c_0)^*\\)의 성질은?",
      "Hahn–Banach 정리로 모든 범함수를 연장할 수 있어 전사이다. 상수 수열 1의 몫류가 \\(\\ell^\\infty/c_0\\)에서 0이 아니므로 이를 분리하는 범함수를 당기면 영이 아닌 핵 원소를 얻는다.",
      "단사이고 전사이다",
      "단사이나 전사가 아니다",
      "전사이나 단사가 아니다",
      "영사상이다"
    ],
    "en": [
      "Let \\(J:c_0\\hookrightarrow\\ell^\\infty\\) be the inclusion. Which property holds for \\(J^*:(\\ell^\\infty)^*\\to(c_0)^*\\)?",
      "Hahn–Banach gives surjectivity by extension. The constant sequence 1 has nonzero class in \\(\\ell^\\infty/c_0\\); pulling back a functional separating this class gives a nonzero kernel element.",
      "Injective and surjective",
      "Injective but not surjective",
      "Surjective but not injective",
      "The zero map"
    ]
  },
  "me22.royden.ch14.q07": {
    "source": [
      "실수 \\(\\ell^1_3\\)에서 \\(M=\\operatorname{span}(1,1,1)\\)이고 \\(u=(4,-2,1)\\)이다. \\(\\sup\\{|f(u)|: f\\in M^\\perp,\\ \\|f\\|\\le1\\}\\)을 구하라. 답은 정수로 입력하라.",
      "\\(u-(1,1,1)=(3,-3,0)\\)이므로 상한은 6이다. 계수 \\((1,-1,0)\\)인 범함수는 \\(M\\)을 소멸시키고 노름 1로 6을 달성한다."
    ],
    "en": [
      "In real \\(\\ell^1_3\\), let \\(M=\\operatorname{span}(1,1,1)\\) and \\(u=(4,-2,1)\\). Find \\(\\sup\\{|f(u)|: f\\in M^\\perp,\\ \\|f\\|\\le1\\}\\). Enter an integer.",
      "Since \\(u-(1,1,1)=(3,-3,0)\\), the upper bound is 6. The functional with coefficients \\((1,-1,0)\\) annihilates \\(M\\), has norm 1, and attains 6."
    ]
  },
  "me22.royden.ch14.q08": {
    "source": [
      "\\(T:\\ell^1\\to c_0\\)를 포함사상으로 두자. 표준 쌍대 동일시 아래 \\(\\ell^\\infty=(\\ell^1)^*\\)에서 \\(\\operatorname{ran}T^*\\)의 노름 폐포와 약별 폐포는 각각 무엇인가?",
      "쌍대 쌍짓기를 계산하면 \\(T^*\\)는 \\(\\ell^1\\)의 자연 포함이다. 유한 절단으로 노름 폐포는 \\(c_0\\)이다. 임의의 유계 수열의 유한 절단은 약별 위상에서 그 수열로 수렴한다. 실제로 \\(\\ell^1\\)에 속하는 모든 시험 수열의 꼬리는 절대 가합이다.",
      "\\((\\ell^1,c_0)\\)",
      "\\((c_0,\\ell^\\infty)\\)",
      "\\((\\ell^\\infty,\\ell^\\infty)\\)",
      "\\((c_0,c_0)\\)"
    ],
    "en": [
      "Let \\(T:\\ell^1\\to c_0\\) be inclusion. Under the standard dual identifications, what are the norm closure and the weak-star closure, in that order, of \\(\\operatorname{ran}T^*\\) in \\(\\ell^\\infty=(\\ell^1)^*\\)?",
      "The dual pairing makes \\(T^*\\) the natural inclusion of \\(\\ell^1\\). The norm closure is \\(c_0\\) by finite truncation. For any bounded sequence, its finite truncations converge weak-star to it, since each test sequence in \\(\\ell^1\\) has absolutely summable tails.",
      "\\((\\ell^1,c_0)\\)",
      "\\((c_0,\\ell^\\infty)\\)",
      "\\((\\ell^\\infty,\\ell^\\infty)\\)",
      "\\((c_0,c_0)\\)"
    ]
  },
  "me22.royden.ch14.q09": {
    "source": [
      "\\(X\\)가 Banach 공간이고 \\(M\\subset X^*\\)가 노름 닫힌 선형 부분공간이면 항상 \\(M=(M_\\perp)^\\perp\\)이다. 여기서 \\(M_\\perp\\subset X\\)는 전소멸자이다.",
      "\\(X=\\ell^1\\), \\(M=c_0\\subset\\ell^\\infty\\)를 택한다. 모든 좌표 범함수가 \\(M\\)에 있으므로 전소멸자는 0이지만 그 소멸자는 전체 쌍대이다. 필요한 조건은 약별 닫힘이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X\\) is a Banach space and \\(M\\subset X^*\\) is a norm-closed linear subspace, then always \\(M=(M_\\perp)^\\perp\\), where \\(M_\\perp\\subset X\\) is the preannihilator.",
      "Take \\(X=\\ell^1\\) and \\(M=c_0\\subset\\ell^\\infty\\). All coordinate functionals belong to \\(M\\), so its preannihilator is zero, whose annihilator is the entire dual. Weak-star closedness is the required condition.",
      "True",
      "False"
    ]
  }
});
