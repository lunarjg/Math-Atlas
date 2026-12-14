// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx19.lang.ch02.q01": {
    "source": [
      "급수 \\(\\sum_{n\\ge1} n^2(z-2)^n/5^n\\)의 수렴반경은?",
      "\\(n^{2/n}\\to1\\)이므로 Cauchy–Hadamard 공식으로 반경은 5이다.",
      "1",
      "2",
      "5",
      "25"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n\\ge1} n^2(z-2)^n/5^n\\)?",
      "Since \\(n^{2/n}\\to1\\), the Cauchy–Hadamard formula gives radius 5.",
      "1",
      "2",
      "5",
      "25"
    ]
  },
  "cx19.lang.ch02.q02": {
    "source": [
      "\\(\\sum_{n\\ge1}z^n/n\\)은 어느 점에서 조건수렴하는가?",
      "\\(z=-1\\)에서는 교대급수 판정법으로 수렴하지만 절댓값 급수는 조화급수이다. 나머지는 절대수렴하거나 발산한다.",
      "\\(0\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "At which point does \\(\\sum_{n\\ge1}z^n/n\\) converge conditionally?",
      "At \\(z=-1\\), the alternating series test gives convergence, but the absolute series is harmonic. The other choices give absolute convergence or divergence.",
      "\\(0\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "cx19.lang.ch02.q03": {
    "source": [
      "\\(|z|<1\\)에서 \\(\\sum_{n\\ge0}(n+1)z^n\\)의 합은?",
      "기하급수 \\(z/(1-z)\\)를 항별 미분하면 \\((1-z)^{-2}\\)이다.",
      "\\((1-z)^{-2}\\)",
      "\\((1-z)^{-1}\\)",
      "\\(z(1-z)^{-2}\\)",
      "\\((1+z)^{-2}\\)"
    ],
    "en": [
      "For \\(|z|<1\\), what is the sum of \\(\\sum_{n\\ge0}(n+1)z^n\\)?",
      "Termwise differentiation of the geometric series \\(z/(1-z)\\) gives \\((1-z)^{-2}\\).",
      "\\((1-z)^{-2}\\)",
      "\\((1-z)^{-1}\\)",
      "\\(z(1-z)^{-2}\\)",
      "\\((1+z)^{-2}\\)"
    ]
  },
  "cx19.lang.ch02.q04": {
    "source": [
      "\\((1+z+z^2)^3\\)의 \\(z^3\\) 계수를 구하라. 답은 정수로 입력하라.",
      "차수 조합은 \\((1,1,1)\\)과 \\((0,1,2)\\)의 여섯 순열이므로 7이다."
    ],
    "en": [
      "Find the coefficient of \\(z^3\\) in \\((1+z+z^2)^3\\). Enter an integer.",
      "The degree triples are \\((1,1,1)\\) and the six permutations of \\((0,1,2)\\), giving 7."
    ]
  },
  "cx19.lang.ch02.q05": {
    "source": [
      "원점 중심이고 수렴반경이 3인 멱급수는 닫힌 원판 \\(|z|\\le2\\)에서 균등수렴한다.",
      "\\(\\sum |a_n|2^n\\)이 수렴하므로 Weierstrass M 판정법을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A power series centered at zero with radius of convergence 3 converges uniformly on the closed disk \\(|z|\\le2\\).",
      "The series \\(\\sum |a_n|2^n\\) converges, so the Weierstrass M-test applies.",
      "True",
      "False"
    ]
  },
  "cx19.lang.ch02.q06": {
    "source": [
      "\\(F\\)가 \\(|z|<4\\)에서 정칙이고 실변수 \\(r\\to4^-\\)일 때 \\(|F(r)|\\to\\infty\\)이다. 원점에서의 Taylor 급수의 수렴반경은?",
      "정칙성으로 반경은 적어도 4이다. 더 크다면 4에서 연속이어서 실축을 따른 발산과 모순이다.",
      "1",
      "2",
      "무한대",
      "4"
    ],
    "en": [
      "Let \\(F\\) be holomorphic on \\(|z|<4\\), with \\(|F(r)|\\to\\infty\\) as the real variable \\(r\\to4^-\\). What is its Taylor radius of convergence at zero?",
      "Holomorphy gives radius at least 4. A larger radius would imply continuity at 4, contradicting divergence along the real axis.",
      "1",
      "2",
      "Infinity",
      "4"
    ]
  },
  "cx19.lang.ch02.q07": {
    "source": [
      "\\(|z|<1\\)에서 \\(A(z)=\\sum_{n\\ge0}z^n/\\sqrt{n+1}\\)이라 하자. 원점 중심의 Taylor 급수가 수렴반경 1을 가지며 \\(|z|=1\\) 위의 모든 점에서 절대수렴하는 식은?",
      "\\(n\\ge1\\)일 때 \\((1-z)A(z)\\)의 계수는 \\(1/\\sqrt{n+1}-1/\\sqrt n\\)이다. 그 절댓값의 합은 망원급수로 수렴하고, 평균값 정리에 의해 절댓값은 \\(\\frac{1}{2}(n+1)^{-3/2}\\)와 \\(\\frac{1}{2}n^{-3/2}\\) 사이이므로 수렴반경은 1이다. \\((1+z)A(z)\\)와 \\(zA(z)\\)의 급수는 경계에서 절대수렴하지 않고, \\(A(z/2)\\)의 수렴반경은 2이다.",
      "\\((1+z)A(z)\\)",
      "\\(A(z/2)\\)",
      "\\((1-z)A(z)\\)",
      "\\(zA(z)\\)"
    ],
    "en": [
      "Write \\(A(z)=\\sum_{n\\ge0}z^n/\\sqrt{n+1}\\) on \\(|z|<1\\). Which expression has a Taylor series at zero with radius of convergence 1 and absolute convergence everywhere on \\(|z|=1\\)?",
      "For \\(n\\ge1\\), the coefficients of \\((1-z)A(z)\\) are \\(1/\\sqrt{n+1}-1/\\sqrt n\\); their absolute values telescope, and the mean value theorem bounds them between \\(\\frac{1}{2}(n+1)^{-3/2}\\) and \\(\\frac{1}{2}n^{-3/2}\\), so the radius is 1. The series for \\((1+z)A(z)\\) and \\(zA(z)\\) have divergent absolute sums at the boundary, and \\(A(z/2)\\) has radius 2.",
      "\\((1+z)A(z)\\)",
      "\\(A(z/2)\\)",
      "\\((1-z)A(z)\\)",
      "\\(zA(z)\\)"
    ]
  },
  "cx19.lang.ch02.q08": {
    "source": [
      "\\(F(z)=1/((1-z)(1-2z))\\)의 원점 Taylor 계수를 \\(a_n\\)이라 할 때 \\(\\sum_{n=0}^4 a_n\\)을 구하라. 답은 정수로 입력하라.",
      "부분분수 분해로 \\(F=2/(1-2z)-1/(1-z)\\)이므로 \\(a_n=2^{n+1}-1\\)이다. 합은 \\(2+4+8+16+32-5=57\\)이다."
    ],
    "en": [
      "Let \\(a_n\\) be the Taylor coefficients at zero of \\(F(z)=1/((1-z)(1-2z))\\). Find \\(\\sum_{n=0}^4 a_n\\). Enter an integer.",
      "Partial fractions give \\(F=2/(1-2z)-1/(1-z)\\), hence \\(a_n=2^{n+1}-1\\). The sum is \\(2+4+8+16+32-5=57\\)."
    ]
  },
  "cx19.lang.ch02.q09": {
    "source": [
      "\\(F(z)=\\sum_{n\\ge0}a_nz^n\\), \\(a_0=1\\), \\((1-z)F'(z)=3F(z)\\)가 원점 근방에서 성립한다. \\(a_5\\)를 구하라. 답은 정수로 입력하라.",
      "계수 비교로 \\((n+1)a_{n+1}=(n+3)a_n\\)이다. 따라서 \\(a_5=3\\cdot4\\cdot5\\cdot6\\cdot7/5!=21\\)이다."
    ],
    "en": [
      "Near zero, suppose \\(F(z)=\\sum_{n\\ge0}a_nz^n\\), \\(a_0=1\\), and \\((1-z)F'(z)=3F(z)\\). Find \\(a_5\\). Enter an integer.",
      "Comparing coefficients gives \\((n+1)a_{n+1}=(n+3)a_n\\). Thus \\(a_5=3\\cdot4\\cdot5\\cdot6\\cdot7/5!=21\\)."
    ]
  },
  "cx19.lang.ch15.q01": {
    "source": [
      "\\(\\Gamma(s)\\)의 Euler 적분 \\(\\int_0^\\infty t^{s-1}e^{-t}dt\\)의 절대수렴 영역은? 여기서 \\(t^{s-1}=e^{(s-1)\\log t}\\)이다.",
      "무한대에서는 지수 감쇠가 지배하고 원점에서는 \\(t^{\\Re s-1}\\)의 적분 가능성이 필요충분하다.",
      "\\(\\Re s>1\\)",
      "\\(\\Re s>0\\)",
      "\\(\\Re s\\ge0\\)",
      "\\(s\\in\\mathbb C\\)"
    ],
    "en": [
      "Where does the Euler integral \\(\\int_0^\\infty t^{s-1}e^{-t}dt\\) for \\(\\Gamma(s)\\) converge absolutely, with \\(t^{s-1}=e^{(s-1)\\log t}\\)?",
      "Exponential decay controls infinity, while integrability of \\(t^{\\Re s-1}\\) at zero is necessary and sufficient.",
      "\\(\\Re s>1\\)",
      "\\(\\Re s>0\\)",
      "\\(\\Re s\\ge0\\)",
      "\\(s\\in\\mathbb C\\)"
    ]
  },
  "cx19.lang.ch15.q02": {
    "source": [
      "감마 함수의 유리형 연속에서 \\(s=-2\\)의 유수는?",
      "\\(\\Gamma(s)=\\Gamma(s+3)/(s(s+1)(s+2))\\)이고 \\(\\Gamma(1)=1\\)이므로 유수는 \\(1/2\\)이다.",
      "\\(1/2\\)",
      "\\(-1/2\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ],
    "en": [
      "What is the residue of the meromorphic continuation of the gamma function at \\(s=-2\\)?",
      "Using \\(\\Gamma(s)=\\Gamma(s+3)/(s(s+1)(s+2))\\) and \\(\\Gamma(1)=1\\), the residue is \\(1/2\\).",
      "\\(1/2\\)",
      "\\(-1/2\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ]
  },
  "cx19.lang.ch15.q03": {
    "source": [
      "\\(\\Re s>1\\)에서 \\(\\eta(s)=\\sum_{n\\ge1}(-1)^{n-1}n^{-s}\\)이다. \\(\\zeta(s)\\)와의 관계는?",
      "절대수렴 영역에서 짝수 항의 합은 \\(2^{-s}\\zeta(s)\\)이다. 전체 합에서 이를 두 번 빼면 된다.",
      "\\((1-2^{-s})\\zeta(s)\\)",
      "\\((1+2^{1-s})\\zeta(s)\\)",
      "\\(2^{-s}\\zeta(s)\\)",
      "\\((1-2^{1-s})\\zeta(s)\\)"
    ],
    "en": [
      "For \\(\\Re s>1\\), let \\(\\eta(s)=\\sum_{n\\ge1}(-1)^{n-1}n^{-s}\\). How is it related to \\(\\zeta(s)\\)?",
      "In the region of absolute convergence, the even terms sum to \\(2^{-s}\\zeta(s)\\). Subtracting this twice from the full sum gives the result.",
      "\\((1-2^{-s})\\zeta(s)\\)",
      "\\((1+2^{1-s})\\zeta(s)\\)",
      "\\(2^{-s}\\zeta(s)\\)",
      "\\((1-2^{1-s})\\zeta(s)\\)"
    ]
  },
  "cx19.lang.ch15.q04": {
    "source": [
      "유리형 함수 \\(1/\\Gamma(s)^4\\)의 \\(s=-3\\)에서의 영점 차수를 구하라. 답은 정수로 입력하라.",
      "감마 함수는 음의 정수에서 단순극을 가지므로 역수의 네제곱은 4차 영점을 갖는다."
    ],
    "en": [
      "Find the order of the zero of the meromorphic function \\(1/\\Gamma(s)^4\\) at \\(s=-3\\). Enter an integer.",
      "The gamma function has a simple pole at each negative integer, so the fourth power of its reciprocal has a zero of order 4."
    ]
  },
  "cx19.lang.ch15.q05": {
    "source": [
      "\\(\\Re s>1\\)에서 Euler 곱은 \\(\\zeta(s)\\ne0\\)임을 보장한다.",
      "\\(\\sum_p|p^{-s}|<\\infty\\)이고 각 인자가 0이 아니므로 수렴하는 Euler 곱은 0이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "In \\(\\Re s>1\\), the Euler product guarantees that \\(\\zeta(s)\\ne0\\).",
      "Since \\(\\sum_p|p^{-s}|<\\infty\\) and no factor vanishes, the convergent Euler product is nonzero.",
      "True",
      "False"
    ]
  },
  "cx19.lang.ch15.q06": {
    "source": [
      "제타 함수의 유리형 연속을 사용한다. \\((s-1)^2\\zeta(s)^3\\)은 \\(s=1\\)에서 어떤 특이점을 갖는가?",
      "제타 함수는 1에서 유수 1인 단순극을 갖는다. 세제곱의 3차 극 중 두 차수가 소거되어 단순극이 남는다.",
      "제거 가능",
      "단순극",
      "이중극",
      "본질적 특이점"
    ],
    "en": [
      "Using the meromorphic continuation of zeta, what singularity does \\((s-1)^2\\zeta(s)^3\\) have at \\(s=1\\)?",
      "Zeta has a simple pole of residue 1 at 1. Two orders of the triple pole of its cube cancel, leaving a simple pole.",
      "Removable",
      "Simple pole",
      "Double pole",
      "Essential singularity"
    ]
  },
  "cx19.lang.ch15.q07": {
    "source": [
      "유리형 함수 등식 \\(\\zeta(s)=2^s\\pi^{s-1}\\sin(\\pi s/2)\\Gamma(1-s)\\zeta(1-s)\\)을 사용하라. \\(s=-6\\)에서 \\(\\zeta\\)의 국소 구조는?",
      "사인 인자는 단순영점을 갖고 나머지 인자는 정칙이며 0이 아니다. 특히 \\(\\Gamma(7)>0\\), \\(\\zeta(7)>0\\)이다.",
      "정칙이고 값이 0이 아님",
      "이중영점",
      "단순영점",
      "단순극"
    ],
    "en": [
      "Use the meromorphic functional equation \\(\\zeta(s)=2^s\\pi^{s-1}\\sin(\\pi s/2)\\Gamma(1-s)\\zeta(1-s)\\). What is the local structure of \\(\\zeta\\) at \\(s=-6\\)?",
      "The sine factor has a simple zero and all other factors are holomorphic and nonzero there. In particular, \\(\\Gamma(7)>0\\) and \\(\\zeta(7)>0\\).",
      "Holomorphic and nonzero",
      "Double zero",
      "Simple zero",
      "Simple pole"
    ]
  },
  "cx19.lang.ch15.q08": {
    "source": [
      "유리형 연속에서 \\(\\Gamma(s+4)/\\Gamma(s)\\)의 \\(s=-2\\)에서 제거 가능 특이점을 채운 뒤 미분한 값을 구하라. 답은 정수로 입력하라.",
      "함수 등식으로 몫은 \\(s(s+1)(s+2)(s+3)\\)이다. \\(s=-2\\)에서 미분값은 \\((-2)(-1)(1)=2\\)이다."
    ],
    "en": [
      "After filling in the removable singularity of the meromorphic quotient \\(\\Gamma(s+4)/\\Gamma(s)\\) at \\(s=-2\\), find its derivative there. Enter an integer.",
      "The functional equation makes the quotient \\(s(s+1)(s+2)(s+3)\\). Its derivative at \\(s=-2\\) is \\((-2)(-1)(1)=2\\)."
    ]
  },
  "cx19.lang.ch15.q09": {
    "source": [
      "감마·제타 함수의 유리형 연속을 사용하여 \\(J(s)=\\Gamma(s+2)\\Gamma(2-s)\\sin(\\pi s)\\zeta(s)/\\pi\\)라 하자. \\(s=1\\)에서 제거 가능 특이점을 메운 뒤의 함숫값을 구하라. 답은 정수로 입력하라.",
      "감마 함수의 점화식과 Euler 반사 공식으로 \\(J(s)=s(s+1)(1-s)\\zeta(s)\\)를 얻는다. \\(s=1\\)에서 \\((s-1)\\zeta(s)\\to1\\)이므로 정칙 연장이 가능하며 함숫값은 \\(-2\\)이다."
    ],
    "en": [
      "Using the meromorphic continuations of gamma and zeta, set \\(J(s)=\\Gamma(s+2)\\Gamma(2-s)\\sin(\\pi s)\\zeta(s)/\\pi\\). Find the value at \\(s=1\\) after filling in the removable singularity. Enter an integer.",
      "The gamma recurrence and Euler reflection formula give \\(J(s)=s(s+1)(1-s)\\zeta(s)\\). Since \\((s-1)\\zeta(s)\\to1\\) at \\(s=1\\), this extends holomorphically with value \\(-2\\)."
    ]
  }
});
