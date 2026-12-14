// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx37.gamelin.ch12.q01": {
    "source": [
      "현 거리 \\(\\chi(z,w)=|z-w|/(\\sqrt{1+|z|^2}\\sqrt{1+|w|^2})\\)에서 \\(\\chi(0,\\infty)\\)는?",
      "\\(w\\to\\infty\\)로 보내면 1이다.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "For the chordal metric \\(\\chi(z,w)=|z-w|/(\\sqrt{1+|z|^2}\\sqrt{1+|w|^2})\\), what is \\(\\chi(0,\\infty)\\)?",
      "Letting \\(w\\to\\infty\\) gives 1.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "cx37.gamelin.ch12.q02": {
    "source": [
      "단위원판에서 \\(f_n(z)=n+z\\)의 구면 국소균등 극한은?",
      "\\(|f_n|\\ge n-1\\)이므로 무한대로 균등 수렴한다.",
      "\\(0\\)",
      "\\(\\infty\\)",
      "\\(z\\)",
      "극한 없음"
    ],
    "en": [
      "What is the locally uniform spherical limit of \\(f_n(z)=n+z\\) on the unit disk?",
      "Since \\(|f_n|\\ge n-1\\), the sequence converges uniformly to infinity.",
      "\\(0\\)",
      "\\(\\infty\\)",
      "\\(z\\)",
      "No limit"
    ]
  },
  "cx37.gamelin.ch12.q03": {
    "source": [
      "\\(\\mathbb C\\)에서 \\(f_n(z)=1/(z-1/n)\\)의 구면 국소균등 극한은?",
      "역수 함수는 현 거리의 등거리사상이고 \\(z-1/n\\to z\\)이다.",
      "\\(0\\)",
      "\\(\\infty\\)",
      "\\(z\\)",
      "\\(1/z\\)"
    ],
    "en": [
      "What is the locally uniform spherical limit of \\(f_n(z)=1/(z-1/n)\\) on \\(\\mathbb C\\)?",
      "Inversion is a chordal isometry and \\(z-1/n\\to z\\).",
      "\\(0\\)",
      "\\(\\infty\\)",
      "\\(z\\)",
      "\\(1/z\\)"
    ]
  },
  "cx37.gamelin.ch12.q04": {
    "source": [
      "정규화된 현 거리 \\(\\chi(z,\\infty)=1/\\sqrt{1+|z|^2}\\)에서 \\(\\chi(2i,\\infty)^{-2}\\)를 구하라. 답은 정수로 입력하라.",
      "\\(1+|2i|^2=5\\)이다."
    ],
    "en": [
      "For the normalized chordal metric \\(\\chi(z,\\infty)=1/\\sqrt{1+|z|^2}\\), compute \\(\\chi(2i,\\infty)^{-2}\\). Enter an integer.",
      "\\(1+|2i|^2=5\\)."
    ]
  },
  "cx37.gamelin.ch12.q05": {
    "source": [
      "\\(f(z)=z^3\\)의 구면 미분 \\(f^\\#=|f'|/(1+|f|^2)\\)에 대해 \\(2f^\\#(1)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(f^\\#(1)=3/2\\)이다."
    ],
    "en": [
      "For \\(f(z)=z^3\\) and spherical derivative \\(f^\\#=|f'|/(1+|f|^2)\\), compute \\(2f^\\#(1)\\). Enter an integer.",
      "\\(f^\\#(1)=3/2\\)."
    ]
  },
  "cx37.gamelin.ch12.q06": {
    "source": [
      "단위원판에서 \\(f_n(z)=nz\\)인 족이 원점에서 정규가 아닌 이유는?",
      "\\(f_n^\\#(0)=n\\)이므로 Marty 정리의 국소 유계 조건을 위반한다.",
      "원점에서 구면 미분이 유계가 아니다",
      "모든 함수에 극점이 있다",
      "함수가 두 값을 생략한다",
      "원판이 콤팩트하지 않다"
    ],
    "en": [
      "Why is the family \\(f_n(z)=nz\\) not normal at zero in the unit disk?",
      "\\(f_n^\\#(0)=n\\) violates the local boundedness condition in Marty’s theorem.",
      "The spherical derivatives are unbounded at zero",
      "Every function has a pole",
      "The functions omit two values",
      "The disk is not compact"
    ]
  },
  "cx37.gamelin.ch12.q07": {
    "source": [
      "연결 영역에서 유리형 함수열이 구면 국소균등하게 상수 아닌 함수 \\(f\\)로 수렴한다. \\(f\\)가 유한한 닫힌 원판에서 반드시 성립하는 것은?",
      "극한이 유계이므로 충분히 큰 항은 극점이 없고 유클리드 거리로도 균등 수렴한다.",
      "모든 항이 극점이 없다",
      "모든 항의 영점 수가 같다",
      "충분히 큰 항은 유클리드 균등 수렴한다",
      "극한은 상수이다"
    ],
    "en": [
      "Meromorphic functions on a domain converge locally uniformly spherically to a nonconstant function \\(f\\). What must hold on a closed disk contained in the domain on which \\(f\\) is finite?",
      "The limit is bounded, so sufficiently late terms have no poles there and convergence is also uniform in the Euclidean metric.",
      "Every term is pole-free",
      "All terms have the same number of zeros",
      "The tail converges uniformly in the Euclidean metric",
      "The limit is constant"
    ]
  },
  "cx37.gamelin.ch12.q08": {
    "source": [
      "\\(f_n(z)=(z^2-1/n)/(z^3)\\)의 \\(0<|z|<2\\)에서의 극한을 원점까지 유리형으로 연장한다. 극한의 원점 차수에서 각 항의 원점 차수를 뺀 값을 구하라. 영점 차수는 양수, 극점 차수는 음수이다. 답은 정수로 입력하라.",
      "극한은 \\(1/z\\)로 차수 -1이고 각 항은 차수 -3이므로 차이는 2이다. 원점을 포함한 구면 균등 수렴은 주장하지 않는다."
    ],
    "en": [
      "Extend the limit of \\(f_n(z)=(z^2-1/n)/(z^3)\\) on \\(0<|z|<2\\) meromorphically across zero. Compute the order of the limit at zero minus the order of each term there, with poles assigned negative orders. Enter an integer.",
      "The limit is \\(1/z\\) of order -1, while each term has order -3, giving 2. Spherical uniform convergence across zero is not asserted."
    ]
  },
  "cx37.gamelin.ch12.q09": {
    "source": [
      "영역에서 유리형 함수들이 서로 다른 두 고정된 구면 값을 생략하면 반드시 정규족이다.",
      "단위원판에서 \\(f_n(z)=e^{nz}\\)는 \\(0\\)과 \\(\\infty\\)를 생략한다. 그러나 \\(n\\ge 2\\)에서 \\(1/n\\to 0\\)인데도 \\(f_n(1/n)=e\\)와 \\(f_n(0)=1\\)의 현 거리는 일정한 양수이므로, 이 족은 원점에서 구면 등연속이 아니어서 정규가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "A family of meromorphic functions on a domain omitting two distinct fixed spherical values must be normal.",
      "On the unit disk, \\(f_n(z)=e^{nz}\\) omits \\(0\\) and \\(\\infty\\). Yet \\(1/n\\to 0\\) for \\(n\\ge 2\\) while the chordal distance between \\(f_n(1/n)=e\\) and \\(f_n(0)=1\\) stays positive, so the family fails spherical equicontinuity at zero and is not normal.",
      "True",
      "False"
    ]
  },
  "cx37.gamelin.ch14.q01": {
    "source": [
      "감마 함수 \\(\\Gamma(z+1)=z\\Gamma(z)\\)와 \\(\\Gamma(1)=1\\)에서 \\(\\Gamma(5)\\)는?",
      "\\(4!=24\\)이다.",
      "\\(5\\)",
      "\\(24\\)",
      "\\(120\\)",
      "\\(4\\)"
    ],
    "en": [
      "Given \\(\\Gamma(z+1)=z\\Gamma(z)\\) and \\(\\Gamma(1)=1\\), what is \\(\\Gamma(5)\\)?",
      "\\(4!=24\\).",
      "\\(5\\)",
      "\\(24\\)",
      "\\(120\\)",
      "\\(4\\)"
    ]
  },
  "cx37.gamelin.ch14.q02": {
    "source": [
      "급수 \\(\\zeta(s)=\\sum_{n=1}^\\infty n^{-s}\\)가 절대 수렴하는 정확한 영역은?",
      "절댓값 급수는 지수 \\(\\operatorname{Re}s\\)인 p급수이다.",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge1\\)",
      "\\(|s|>1\\)",
      "\\(\\operatorname{Re}s>1\\)"
    ],
    "en": [
      "What is the exact region of absolute convergence of \\(\\zeta(s)=\\sum_{n=1}^\\infty n^{-s}\\)?",
      "The absolute-value series is a p-series with exponent \\(\\operatorname{Re}s\\).",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge1\\)",
      "\\(|s|>1\\)",
      "\\(\\operatorname{Re}s>1\\)"
    ]
  },
  "cx37.gamelin.ch14.q03": {
    "source": [
      "베타 함수 \\(B(a,b)=\\int_0^1 t^{a-1}(1-t)^{b-1}dt\\)에서 \\(B(2,3)\\)은?",
      "적분하면 \\(1/2-2/3+1/4=1/12\\)이다.",
      "\\(1/12\\)",
      "\\(1/6\\)",
      "\\(1/4\\)",
      "\\(1/3\\)"
    ],
    "en": [
      "For \\(B(a,b)=\\int_0^1 t^{a-1}(1-t)^{b-1}dt\\), what is \\(B(2,3)\\)?",
      "Integration gives \\(1/2-2/3+1/4=1/12\\).",
      "\\(1/12\\)",
      "\\(1/6\\)",
      "\\(1/4\\)",
      "\\(1/3\\)"
    ]
  },
  "cx37.gamelin.ch14.q04": {
    "source": [
      "\\(\\Gamma(z)\\)의 \\(z=-3\\)에서의 유수를 6배 한 값을 구하라. 답은 정수로 입력하라.",
      "\\(\\Gamma(z)=\\Gamma(z+4)/(z(z+1)(z+2)(z+3))\\)이므로 유수는 \\(1/(-3\\cdot(-2)\\cdot(-1))=-1/6\\)이다."
    ],
    "en": [
      "Compute six times the residue of \\(\\Gamma(z)\\) at \\(z=-3\\). Enter an integer.",
      "By \\(\\Gamma(z)=\\Gamma(z+4)/(z(z+1)(z+2)(z+3))\\), the residue is \\(1/(-3\\cdot(-2)\\cdot(-1))=-1/6\\)."
    ]
  },
  "cx37.gamelin.ch14.q05": {
    "source": [
      "리만 제타 함수의 오일러 곱에서 \\(s=2\\)이고 소수가 \\(2\\)일 때, 해당 인자 \\((1-2^{-s})^{-1}\\)에 \\(3\\)을 곱한 값을 구하라. 답은 정수로 입력하라.",
      "해당 인자는 \\((1-2^{-2})^{-1}=(3/4)^{-1}=4/3\\)이므로 \\(3\\)을 곱하면 \\(4\\)이다."
    ],
    "en": [
      "In the Euler product for the Riemann zeta function, multiply the factor \\((1-2^{-s})^{-1}\\) for the prime \\(2\\) by \\(3\\) at \\(s=2\\). What is the result? Enter an integer.",
      "The factor is \\((1-2^{-2})^{-1}=(3/4)^{-1}=4/3\\), so multiplying by \\(3\\) gives \\(4\\)."
    ]
  },
  "cx37.gamelin.ch14.q06": {
    "source": [
      "\\(F(z)=\\Gamma(z)\\sin(\\pi z)\\)의 \\(z=-2\\)에서의 유리형 연장에 대한 설명으로 옳은 것은?",
      "반사 공식으로 \\(F(z)=\\pi/\\Gamma(1-z)\\)이고 \\(\\Gamma(3)=2\\)이므로 제거 후 값은 \\(\\pi/2\\)이다.",
      "단순 극점",
      "단순 영점",
      "제거 가능하며 값은 \\(\\pi/2\\)",
      "제거 가능하며 값은 \\(-\\pi/2\\)"
    ],
    "en": [
      "Which statement describes the meromorphic extension of \\(F(z)=\\Gamma(z)\\sin(\\pi z)\\) at \\(z=-2\\)?",
      "The reflection formula gives \\(F(z)=\\pi/\\Gamma(1-z)\\), and \\(\\Gamma(3)=2\\), so the removable value is \\(\\pi/2\\).",
      "Simple pole",
      "Simple zero",
      "Removable with value \\(\\pi/2\\)",
      "Removable with value \\(-\\pi/2\\)"
    ]
  },
  "cx37.gamelin.ch14.q07": {
    "source": [
      "\\(P_N(z)=\\prod_{n=1}^N(1-z^2/n^2)\\)의 극한에 관한 옳은 설명은?",
      "콤팩트 집합에서 \\(\\sum |z|^2/n^2\\)가 균등 수렴한다. 따라서 곱은 국소균등 수렴하고, 사인 곱 공식에 의해 극한은 \\(\\sin(\\pi z)/(\\pi z)\\)의 제거 가능한 연장이다.",
      "원점에서 극점이 생긴다",
      "극한은 전해석 함수이며 원점 값은 1이다",
      "극한은 항등적으로 0이다",
      "극한은 모든 정수에서 영점을 갖는다"
    ],
    "en": [
      "Which statement about the limit of \\(P_N(z)=\\prod_{n=1}^N(1-z^2/n^2)\\) is correct?",
      "On compact sets \\(\\sum |z|^2/n^2\\) converges uniformly. Thus the product converges locally uniformly, and the sine product formula identifies the limit as the removable extension of \\(\\sin(\\pi z)/(\\pi z)\\).",
      "The limit has a pole at zero",
      "The limit is entire and equals 1 at zero",
      "The limit is identically zero",
      "The limit vanishes at every integer"
    ]
  },
  "cx37.gamelin.ch14.q08": {
    "source": [
      "\\(H(z)=\\Gamma(z)/\\Gamma(2z)\\)를 유리형으로 연장한다. \\(z=-1/2\\)에서의 차수에서 \\(z=-1\\)에서의 차수를 뺀 값을 구하라. 영점은 양수, 극점은 음수로 센다. 답은 정수로 입력하라.",
      "감마 함수는 영점이 없고 비양의 정수에서 단순 극점을 갖는다. 첫 점에서는 분모만 단순 극점이므로 차수 1, 둘째 점에서는 두 단순 극점이 상쇄되어 차수 0이다."
    ],
    "en": [
      "Extend \\(H(z)=\\Gamma(z)/\\Gamma(2z)\\) meromorphically. Compute its order at \\(z=-1/2\\) minus its order at \\(z=-1\\), counting zeros positively and poles negatively. Enter an integer.",
      "Gamma has no zeros and has simple poles at nonpositive integers. At the first point only the denominator has a simple pole, giving order 1; at the second point the two simple poles cancel, giving order 0."
    ]
  },
  "cx37.gamelin.ch14.q09": {
    "source": [
      "감마 함수의 함수 방정식 \\(F(z+1)=zF(z)\\)과 \\(F(1)=1\\)만으로 유리형 함수 \\(F\\)가 유일하게 결정된다.",
      "\\(F(z)=e^{2\\pi iz}\\Gamma(z)\\)도 두 조건을 만족하지만 감마 함수와 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "The functional equation \\(F(z+1)=zF(z)\\) and normalization \\(F(1)=1\\) uniquely determine a meromorphic function \\(F\\).",
      "\\(F(z)=e^{2\\pi iz}\\Gamma(z)\\) satisfies both conditions but differs from Gamma.",
      "True",
      "False"
    ]
  }
});
