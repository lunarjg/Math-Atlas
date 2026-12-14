// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx34.freitag.ch04.q01": {
    "source": [
      "\\(P(z)=\\prod_{n=1}^{\\infty}(1+z/2^n)\\)의 영점은?",
      "임의의 콤팩트 집합에서 \\(\\sum |z|/2^n\\)이 균등 수렴하므로 곱은 정칙이고 인자의 영점 이외에서는 0이 아니다.",
      "\\(2^n\\)",
      "\\(-2^n\\)",
      "\\(-n\\)",
      "\\(0\\)"
    ],
    "en": [
      "What are the zeros of \\(P(z)=\\prod_{n=1}^{\\infty}(1+z/2^n)\\)?",
      "The series \\(\\sum |z|/2^n\\) converges uniformly on compact sets, so the product is holomorphic and nonzero away from the zeros of its factors.",
      "\\(2^n\\)",
      "\\(-2^n\\)",
      "\\(-n\\)",
      "\\(0\\)"
    ]
  },
  "cx34.freitag.ch04.q02": {
    "source": [
      "\\(\\sum_{n=1}^{\\infty}z^n/n^2\\)가 정칙함을 멱급수 정리로 보장하는 최대 열린 원판은?",
      "근판정법에서 \\((n^{-2})^{1/n}\\to1\\)이므로 수렴반경은 1이다.",
      "\\(|z|<1/2\\)",
      "\\(|z|<2\\)",
      "\\(|z|<1\\)",
      "\\(\\mathbb C\\)"
    ],
    "en": [
      "What is the largest open disk centered at zero on which the power series theorem guarantees holomorphy of \\(\\sum_{n=1}^{\\infty}z^n/n^2\\)?",
      "The root test gives \\((n^{-2})^{1/n}\\to1\\), so the radius of convergence is 1.",
      "\\(|z|<1/2\\)",
      "\\(|z|<2\\)",
      "\\(|z|<1\\)",
      "\\(\\mathbb C\\)"
    ]
  },
  "cx34.freitag.ch04.q03": {
    "source": [
      "\\(F(z)=\\sum_{n=1}^{\\infty}3z/(n(n+1))\\)일 때 \\(F^{\\prime}(0)\\)을 구하라. 답은 정수로 입력하라.",
      "망원급수 \\(\\sum 1/(n(n+1))=1\\)이므로 \\(F(z)=3z\\)이다."
    ],
    "en": [
      "Find \\(F^{\\prime}(0)\\) for \\(F(z)=\\sum_{n=1}^{\\infty}3z/(n(n+1))\\). Enter an integer.",
      "The telescoping series \\(\\sum 1/(n(n+1))=1\\) gives \\(F(z)=3z\\)."
    ]
  },
  "cx34.freitag.ch04.q04": {
    "source": [
      "\\(f_n(z)=z^n\\)의 열린 단위원판에서의 수렴에 대한 옳은 설명은?",
      "반지름 \\(r<1\\)인 닫힌 원판에서는 상한이 \\(r^n\\)이지만 열린 단위원판 전체에서는 상한이 1이다.",
      "콤팩트 균등 수렴하지만 전체에서 균등 수렴하지 않는다.",
      "전체에서 균등 수렴한다.",
      "점별 수렴하지 않는다.",
      "극한은 상수 1이다."
    ],
    "en": [
      "Which statement about convergence of \\(f_n(z)=z^n\\) on the open unit disk is correct?",
      "The supremum on a closed disk of radius \\(r<1\\) is \\(r^n\\), whereas on the entire open unit disk it is 1.",
      "Convergence is locally uniform but not uniform on the entire disk.",
      "Convergence is uniform on the entire disk.",
      "There is no pointwise convergence.",
      "The limit is the constant 1."
    ]
  },
  "cx34.freitag.ch04.q05": {
    "source": [
      "\\(G(z)=\\prod_{n=1}^{\\infty}(1+z^2/4^n)\\)의 \\(z^2\\) 계수에 12를 곱한 값을 구하라. 답은 정수로 입력하라.",
      "곱은 콤팩트 균등 수렴한다. 해당 계수는 \\(\\sum 4^{-n}=1/3\\)이므로 답은 4이다."
    ],
    "en": [
      "Find 12 times the coefficient of \\(z^2\\) in \\(G(z)=\\prod_{n=1}^{\\infty}(1+z^2/4^n)\\). Enter an integer.",
      "The product converges locally uniformly. The coefficient is \\(\\sum 4^{-n}=1/3\\), giving 4."
    ]
  },
  "cx34.freitag.ch04.q06": {
    "source": [
      "\\(H(z)=\\prod_{n=1}^{\\infty}(1-z/n)e^{z/n}\\)에 대한 옳은 설명은?",
      "각 인자는 콤팩트 집합에서 \\(1+O(n^{-2})\\)이고 지수 인자는 영점이 없다. 따라서 양의 정수에서만 단순 영점을 갖는 전해석 함수이다.",
      "곱은 모든 점에서 0이다.",
      "원점에서 극을 갖는다.",
      "모든 정수에서 이중 영점을 갖는다.",
      "양의 정수에서만 단순 영점을 갖는다."
    ],
    "en": [
      "Which statement about \\(H(z)=\\prod_{n=1}^{\\infty}(1-z/n)e^{z/n}\\) is correct?",
      "Each factor is \\(1+O(n^{-2})\\) uniformly on compact sets, and the exponential factors never vanish. Thus the product is entire with simple zeros precisely at the positive integers.",
      "The product vanishes everywhere.",
      "It has a pole at zero.",
      "It has double zeros at every integer.",
      "It has simple zeros precisely at the positive integers."
    ]
  },
  "cx34.freitag.ch04.q07": {
    "source": [
      "\\(F(z)=\\sum_{n\\ge1}(1/(z-n)+1/n)\\)를 유리형 함수로 보자. 극을 피하는 곳에서 계산한 \\(F(z+1)-F(z)\\)의 유리형 연장은?",
      "보정된 합항은 극 밖의 콤팩트 집합에서 \\(O(n^{-2})\\)이다. 같은 절단 차수 \\(N\\)의 두 유한합을 빼면 보정항이 소거되고 나머지가 망원합 \\(1/z-1/(z-N)\\)이 된다. 극한은 \\(1/z\\)이다.",
      "\\(0\\)",
      "\\(1/z\\)",
      "\\(-1/z\\)",
      "\\(1/(z-1)\\)"
    ],
    "en": [
      "Regard \\(F(z)=\\sum_{n\\ge1}(1/(z-n)+1/n)\\) as a meromorphic function. What is the meromorphic extension of \\(F(z+1)-F(z)\\), initially computed away from poles?",
      "The corrected summands are \\(O(n^{-2})\\) uniformly on compact sets away from the poles. Subtracting the two partial sums with the same cutoff \\(N\\) cancels the corrections and telescopes to \\(1/z-1/(z-N)\\). The limit is \\(1/z\\).",
      "\\(0\\)",
      "\\(1/z\\)",
      "\\(-1/z\\)",
      "\\(1/(z-1)\\)"
    ]
  },
  "cx34.freitag.ch04.q08": {
    "source": [
      "\\(P(z)=\\prod_{n=1}^{\\infty}(1-z/3^n)\\)일 때 \\(208[z^2]P(z)\\)를 구하라. \\([z^2]\\)는 Taylor 계수를 뜻한다. 답은 정수로 입력하라.",
      "콤팩트 균등 수렴으로 유한곱의 계수 극한을 취한다. 계수는 \\(((\\sum 3^{-n})^2-\\sum 9^{-n})/2=(1/4-1/8)/2=1/16\\)이다."
    ],
    "en": [
      "For \\(P(z)=\\prod_{n=1}^{\\infty}(1-z/3^n)\\), find \\(208[z^2]P(z)\\), where \\([z^2]\\) denotes the Taylor coefficient. Enter an integer.",
      "Local uniform convergence permits passage to the limit in coefficients of finite products. The coefficient is \\(((\\sum 3^{-n})^2-\\sum 9^{-n})/2=(1/4-1/8)/2=1/16\\)."
    ]
  },
  "cx34.freitag.ch04.q09": {
    "source": [
      "모든 인자가 전해석이고 어디서도 0이 아니며 그 유한곱이 콤팩트 균등 수렴하면, 극한도 반드시 어디서도 0이 아니다.",
      "모든 인자를 상수 \\(1/2\\)로 두면 유한곱은 \\(2^{-N}\\)이고 극한은 항등적으로 0이다. Hurwitz 정리는 이 경우를 배제하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If all factors are entire and nowhere zero and their partial products converge locally uniformly, the limit must be nowhere zero.",
      "Taking every factor to be the constant \\(1/2\\) gives partial products \\(2^{-N}\\) with identically zero limit. Hurwitz’s theorem does not exclude this case.",
      "True",
      "False"
    ]
  },
  "cx34.freitag.ch07.q01": {
    "source": [
      "\\(\\sum_{n=1}^{\\infty}n^{-(s+2)}\\)의 절대수렴 영역은?",
      "절댓값 급수는 \\(\\sum n^{-(\\operatorname{Re}s+2)}\\)이므로 지수가 1보다 커야 한다.",
      "\\(\\operatorname{Re}s>-1\\)",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge-1\\)",
      "\\(\\operatorname{Re}s>2\\)"
    ],
    "en": [
      "What is the region of absolute convergence of \\(\\sum_{n=1}^{\\infty}n^{-(s+2)}\\)?",
      "The absolute-value series is \\(\\sum n^{-(\\operatorname{Re}s+2)}\\), so its exponent must exceed 1.",
      "\\(\\operatorname{Re}s>-1\\)",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge-1\\)",
      "\\(\\operatorname{Re}s>2\\)"
    ]
  },
  "cx34.freitag.ch07.q02": {
    "source": [
      "\\(\\operatorname{Re}s>1\\)에서 \\((1-5^{-s})\\zeta(s)\\)의 Dirichlet 급수에 계수가 0이 아닌 항의 인덱스는?",
      "\\(5^{-s}\\zeta(s)\\)는 5의 배수에 해당하는 항을 정확히 제거한다.",
      "5의 배수",
      "소수만",
      "5로 나누어떨어지지 않는 양의 정수",
      "5의 거듭제곱"
    ],
    "en": [
      "For \\(\\operatorname{Re}s>1\\), which integers occur with nonzero coefficients in the Dirichlet series of \\((1-5^{-s})\\zeta(s)\\)?",
      "The series \\(5^{-s}\\zeta(s)\\) cancels exactly the terms indexed by multiples of 5.",
      "Multiples of 5",
      "Primes only",
      "Positive integers not divisible by 5",
      "Powers of 5"
    ]
  },
  "cx34.freitag.ch07.q03": {
    "source": [
      "\\(\\zeta(s)^2\\)의 절대수렴 Dirichlet 급수에서 \\(72^{-s}\\)의 계수를 구하라. 답은 정수로 입력하라.",
      "계수는 양의 약수 개수이다. \\(72=2^3 3^2\\)이므로 \\((3+1)(2+1)=12\\)이다."
    ],
    "en": [
      "Find the coefficient of \\(72^{-s}\\) in the absolutely convergent Dirichlet series of \\(\\zeta(s)^2\\). Enter an integer.",
      "The coefficient counts positive divisors. Since \\(72=2^3 3^2\\), it equals \\((3+1)(2+1)=12\\)."
    ]
  },
  "cx34.freitag.ch07.q04": {
    "source": [
      "\\(\\prod_p(1+p^{-s})\\)를 \\(\\operatorname{Re}s>1\\)에서 전개하면 어떤 계수가 나오는가?",
      "각 소수는 최대 한 번 선택되므로 제곱인수가 없는 양의 정수에만 계수 1이 붙는다.",
      "모든 양의 정수에서 1",
      "소수에서만 1",
      "완전제곱수에서만 1",
      "제곱인수가 없는 양의 정수에서만 1"
    ],
    "en": [
      "Which coefficients arise on expanding \\(\\prod_p(1+p^{-s})\\) for \\(\\operatorname{Re}s>1\\)?",
      "Each prime can be selected at most once, so the coefficient is 1 exactly for squarefree positive integers.",
      "1 for every positive integer",
      "1 only for primes",
      "1 only for perfect squares",
      "1 only for squarefree positive integers"
    ]
  },
  "cx34.freitag.ch07.q05": {
    "source": [
      "\\(D(s)=(1+2^{-s}+2\\cdot4^{-s})(1+3^{-s})\\)에서 \\(12^{-s}\\)의 계수를 구하라. 답은 정수로 입력하라.",
      "12를 만드는 유일한 인덱스 곱은 \\(4\\cdot3\\)이므로 계수는 2이다."
    ],
    "en": [
      "Find the coefficient of \\(12^{-s}\\) in \\(D(s)=(1+2^{-s}+2\\cdot4^{-s})(1+3^{-s})\\). Enter an integer.",
      "The only product of indices giving 12 is \\(4\\cdot3\\), so the coefficient is 2."
    ]
  },
  "cx34.freitag.ch07.q06": {
    "source": [
      "\\(D(s)=\\sum_{n\\ge1}(-1)^{n-1}n^{-s}\\)에 대한 옳은 설명은?",
      "교대 부호의 부분합이 유계이고 부분합 공식에서 \\(\\int_1^\\infty x^{-\\operatorname{Re}s-1}dx\\)가 수렴하므로 우반평면 \\(\\operatorname{Re}s>0\\)에서 콤팩트 균등 수렴한다. 절대수렴은 \\(\\operatorname{Re}s>1\\)에서만 성립한다.",
      "실수부가 양수이면 항상 절대수렴한다.",
      "실수부가 양수인 영역에서 정칙이며 실수부가 1 이하인 부분에서는 절대수렴하지 않는다.",
      "실수부가 1 이하이면 항상 발산한다.",
      "모든 복소수에서 급수가 수렴한다."
    ],
    "en": [
      "Which statement about \\(D(s)=\\sum_{n\\ge1}(-1)^{n-1}n^{-s}\\) is correct?",
      "The alternating signs have bounded partial sums, and summation by parts uses the convergent integral \\(\\int_1^\\infty x^{-\\operatorname{Re}s-1}dx\\). This gives local uniform convergence for \\(\\operatorname{Re}s>0\\). Absolute convergence holds only for \\(\\operatorname{Re}s>1\\).",
      "It converges absolutely whenever the real part is positive.",
      "It is holomorphic for positive real part, but does not converge absolutely there when the real part is at most 1.",
      "It diverges whenever the real part is at most 1.",
      "The series converges for every complex number."
    ]
  },
  "cx34.freitag.ch07.q07": {
    "source": [
      "보정 Euler 곱 \\(E(s)=\\prod_p\\frac{1-2p^{-s}}{(1-p^{-s})^2}\\)의 반평면 \\(\\operatorname{Re}s>1/2\\)에서 옳은 설명은?",
      "\\(x=p^{-s}\\)로 두면 인자에서 \\(1\\)을 뺀 값은 \\(-x^2/(1-x)^2\\)이므로, \\(\\operatorname{Re}s\\ge\\sigma>1/2\\)에서 \\(O(p^{-2\\sigma})\\)이다. 따라서 곱은 콤팩트 균등 수렴하며 영점은 인자의 영점뿐이다. \\(2p^{-s}=1\\)의 실수부는 \\(\\log2/\\log p\\)이고 이것이 \\(1/2\\)보다 큰 것은 \\(p=2,3\\)이다.",
      "정칙이며 영점의 실수부는 \\(1\\) 또는 \\(\\log2/\\log3\\)뿐이고 둘 다 나타난다.",
      "정칙이며 영점의 실수부는 \\(1\\)뿐이다.",
      "정칙이며 영점이 없다.",
      "\\(s=1\\)에서 극을 갖는다."
    ],
    "en": [
      "Which statement holds in \\(\\operatorname{Re}s>1/2\\) for the compensated Euler product \\(E(s)=\\prod_p\\frac{1-2p^{-s}}{(1-p^{-s})^2}\\)?",
      "With \\(x=p^{-s}\\), each factor differs from \\(1\\) by \\(-x^2/(1-x)^2\\), which is \\(O(p^{-2\\sigma})\\) for \\(\\operatorname{Re}s\\ge\\sigma>1/2\\). Thus the product converges locally uniformly, and its zeros are exactly those of the factors. The equation \\(2p^{-s}=1\\) forces real part \\(\\log2/\\log p\\), which exceeds \\(1/2\\) precisely for \\(p=2,3\\).",
      "It is holomorphic, and the real parts of its zeros are exactly \\(1\\) and \\(\\log2/\\log3\\).",
      "It is holomorphic, and every zero has real part \\(1\\).",
      "It is holomorphic and nowhere zero.",
      "It has a pole at \\(s=1\\)."
    ]
  },
  "cx34.freitag.ch07.q08": {
    "source": [
      "\\(\\operatorname{Re}s>1\\)에서 \\(\\zeta(s)^3/\\zeta(2s)\\)의 Dirichlet 급수 중 \\(36^{-s}\\)의 계수를 구하라. 답은 정수로 입력하라.",
      "Euler 인자는 \\((1-x^2)/(1-x)^3=(1+x)/(1-x)^2\\)이며 \\(x=p^{-s}\\)이다. \\(x^2\\) 계수는 \\(3+2=5\\)이다. \\(36=2^2 3^2\\)이므로 계수는 25이다."
    ],
    "en": [
      "Find the coefficient of \\(36^{-s}\\) in the Dirichlet series of \\(\\zeta(s)^3/\\zeta(2s)\\) for \\(\\operatorname{Re}s>1\\). Enter an integer.",
      "The Euler factor is \\((1-x^2)/(1-x)^3=(1+x)/(1-x)^2\\), where \\(x=p^{-s}\\). Its coefficient of \\(x^2\\) is \\(3+2=5\\). Since \\(36=2^2 3^2\\), the coefficient is 25."
    ]
  },
  "cx34.freitag.ch07.q09": {
    "source": [
      "절대수렴하는 Dirichlet 급수의 계수가 모두 음이 아닌 실수이면 그 절대수렴 영역에서 영점이 없다.",
      "반례는 \\(1+4\\cdot2^{-s}\\)이다. 모든 복소수에서 절대수렴하지만 \\(s=2+i\\pi/\\log2\\)에서 두 항이 상쇄된다.",
      "참",
      "거짓"
    ],
    "en": [
      "An absolutely convergent Dirichlet series with nonnegative real coefficients has no zeros in its region of absolute convergence.",
      "A counterexample is \\(1+4\\cdot2^{-s}\\). It converges absolutely everywhere, but its two terms cancel at \\(s=2+i\\pi/\\log2\\).",
      "True",
      "False"
    ]
  }
});
