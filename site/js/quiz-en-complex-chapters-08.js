// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "c08.stein.ch04.q01": {
    "source": [
      "\\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi i x\\xi}dx\\)이고 \\(f\\)는 Schwartz 함수이다. \\(f(x-3)\\)의 변환은?",
      "\\(u=x-3\\)으로 치환하면 위상 인자 \\(e^{-6\\pi i\\xi}\\)가 나온다.",
      "\\(e^{6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ],
    "en": [
      "Let \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi i x\\xi}dx\\), with \\(f\\) Schwartz. What is the transform of \\(f(x-3)\\)?",
      "Substituting \\(u=x-3\\) gives the phase factor \\(e^{-6\\pi i\\xi}\\).",
      "\\(e^{6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ]
  },
  "c08.stein.ch04.q02": {
    "source": [
      "\\(\\xi>0\\)일 때 \\(e^{-2\\pi i z\\xi}\\)가 지수적으로 감쇠하는 방향은?",
      "절댓값은 \\(e^{2\\pi\\xi\\operatorname{Im}z}\\)이다.",
      "실수축 양의 방향",
      "허수축 양의 방향",
      "허수축 음의 방향",
      "실수축 음의 방향"
    ],
    "en": [
      "For \\(\\xi>0\\), in which direction does \\(e^{-2\\pi i z\\xi}\\) decay exponentially?",
      "Its modulus is \\(e^{2\\pi\\xi\\operatorname{Im}z}\\).",
      "Positive real direction",
      "Positive imaginary direction",
      "Negative imaginary direction",
      "Negative real direction"
    ]
  },
  "c08.stein.ch04.q03": {
    "source": [
      "\\(f(x)=e^{-\\pi x^2}\\)이고 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-2\\pi i x\\xi}dx\\)이다. \\(\\widehat f(0)\\)을 구하시오. 정수로 답하시오.",
      "가우스 적분을 제곱하고 극좌표로 계산하면 \\(\\int_{\\mathbb R}e^{-\\pi x^2}dx=1\\)이다."
    ],
    "en": [
      "Let \\(f(x)=e^{-\\pi x^2}\\) and \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi i x\\xi}dx\\). Find \\(\\widehat f(0)\\). Give an integer answer.",
      "Squaring the Gaussian integral and using polar coordinates gives \\(\\int_{\\mathbb R}e^{-\\pi x^2}dx=1\\)."
    ]
  },
  "c08.stein.ch04.q04": {
    "source": [
      "\\(g(z)=1/(z^2+4)\\)의 실수축 적분 경로를 위로 평행 이동할 때 처음 만나는 극점은?",
      "분모의 근은 \\(\\pm2i\\)이며 위쪽 근은 \\(2i\\)이다.",
      "\\(2i\\)",
      "\\(-2i\\)",
      "\\(2\\)",
      "\\(4i\\)"
    ],
    "en": [
      "When shifting the real integration line for \\(g(z)=1/(z^2+4)\\) upward, which pole is encountered first?",
      "The denominator has roots \\(\\pm2i\\); the upper root is \\(2i\\).",
      "\\(2i\\)",
      "\\(-2i\\)",
      "\\(2\\)",
      "\\(4i\\)"
    ]
  },
  "c08.stein.ch04.q05": {
    "source": [
      "모든 전해석함수에 대해, 높이를 고정하고 직사각형의 수직변을 실수축 양쪽 무한대로 보낼 때 각 수직변 위의 적분은 0으로 수렴한다.",
      "상수 함수 \\(1\\)을 적분하면 높이 \\(h>0\\)인 두 수직변 위의 적분은 각각 \\(ih\\)와 \\(-ih\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every entire function, the individual integrals over the vertical sides of a fixed-height rectangle tend to zero as the sides move to infinity in opposite real directions.",
      "For the constant function \\(1\\), the vertical integrals at height \\(h>0\\) are \\(\\pm ih\\).",
      "True",
      "False"
    ]
  },
  "c08.stein.ch04.q06": {
    "source": [
      "\\(f\\)가 닫힌 띠 \\(0\\le\\operatorname{Im}z\\le a\\)의 근방에서 정칙이고 그 띠에서 \\(|f(x+iy)|\\le C/(1+x^2)\\)이다. \\(a>0\\)이다. \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-2\\pi i x\\xi}dx\\)에 대해 옳은 상계는?",
      "\\(a>0\\)에서 위쪽 경로로 이동하면 수직변은 균일 감쇠로 사라지고 \\(\\xi<0\\)에서 \\(|\\widehat f(\\xi)|\\le C\\pi e^{2\\pi a\\xi}\\)이다.",
      "\\(C\\pi e^{-2\\pi a\\xi}\\), 모든 \\(\\xi>0\\)",
      "\\(0\\), 모든 \\(\\xi<0\\)",
      "\\(C\\pi e^{-\\xi^2}\\), 모든 \\(\\xi\\)",
      "\\(C\\pi e^{2\\pi a\\xi}\\), 모든 \\(\\xi<0\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic near the closed strip \\(0\\le\\operatorname{Im}z\\le a\\), where \\(a>0\\), with \\(|f(x+iy)|\\le C/(1+x^2)\\) throughout. For \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-2\\pi i x\\xi}dx\\), which bound follows?",
      "Shift to height \\(a\\); uniform decay kills the vertical sides, yielding \\(|\\widehat f(\\xi)|\\le C\\pi e^{2\\pi a\\xi}\\) for \\(\\xi<0\\).",
      "\\(C\\pi e^{-2\\pi a\\xi}\\), all \\(\\xi>0\\)",
      "\\(0\\), all \\(\\xi<0\\)",
      "\\(C\\pi e^{-\\xi^2}\\), all \\(\\xi\\)",
      "\\(C\\pi e^{2\\pi a\\xi}\\), all \\(\\xi<0\\)"
    ]
  },
  "c08.stein.ch04.q07": {
    "source": [
      "푸리에 변환을 \\(\\widehat h(\\xi)=\\int_{\\mathbb R}h(x)e^{-2\\pi i x\\xi}\\,dx\\)로 정의한다. Schwartz 함수 \\(f\\)가 \\(\\widehat f(0)=2\\), \\(\\widehat f(1)=3\\), \\(\\widehat f(-1)=1\\)을 만족한다. \\(g(x)=(1+2\\cos(2\\pi x))f(x)\\)라 할 때 \\(\\widehat{f*g}(0)\\)을 정수로 입력하라.",
      "코사인을 두 복소지수로 쓰면 \\(\\widehat g(0)=\\widehat f(0)+\\widehat f(-1)+\\widehat f(1)=6\\)이다. 합성곱 정리에 따라 \\(\\widehat{f*g}(0)=2\\cdot6=12\\)이다."
    ],
    "en": [
      "Use the Fourier transform \\(\\widehat h(\\xi)=\\int_{\\mathbb R}h(x)e^{-2\\pi i x\\xi}\\,dx\\). A Schwartz function \\(f\\) satisfies \\(\\widehat f(0)=2\\), \\(\\widehat f(1)=3\\), and \\(\\widehat f(-1)=1\\). For \\(g(x)=(1+2\\cos(2\\pi x))f(x)\\), enter \\(\\widehat{f*g}(0)\\) as an integer.",
      "Writing the cosine as a sum of exponentials gives \\(\\widehat g(0)=\\widehat f(0)+\\widehat f(-1)+\\widehat f(1)=6\\). The convolution theorem gives \\(\\widehat{f*g}(0)=2\\cdot6=12\\)."
    ]
  },
  "c08.stein.ch04.q08": {
    "source": [
      "\\(F(\\xi)=\\int_{\\mathbb R}e^{-x^2}e^{-i x\\xi}dx\\)이다. 복소 경로 이동으로 얻는 식은?",
      "완전제곱으로 \\(-x^2-i x\\xi=-(x+i\\xi/2)^2-\\xi^2/4\\)이다. 고정 높이에서 가우스 감쇠로 수직변이 사라진다.",
      "\\(\\sqrt\\pi e^{-\\xi^2}\\)",
      "\\(\\sqrt\\pi e^{\\xi^2/4}\\)",
      "\\(\\sqrt\\pi e^{-\\xi^2/4}\\)",
      "\\(\\pi e^{-\\xi^2/2}\\)"
    ],
    "en": [
      "Let \\(F(\\xi)=\\int_{\\mathbb R}e^{-x^2}e^{-i x\\xi}dx\\). Which formula follows by shifting the complex contour?",
      "Complete the square: \\(-x^2-i x\\xi=-(x+i\\xi/2)^2-\\xi^2/4\\). Gaussian decay at fixed height eliminates the vertical sides.",
      "\\(\\sqrt\\pi e^{-\\xi^2}\\)",
      "\\(\\sqrt\\pi e^{\\xi^2/4}\\)",
      "\\(\\sqrt\\pi e^{-\\xi^2/4}\\)",
      "\\(\\pi e^{-\\xi^2/2}\\)"
    ]
  },
  "c08.stein.ch04.q09": {
    "source": [
      "\\(g(z)=1/((z-i)(z-3i))\\)이고 \\(J_h=\\int_{\\mathbb R}g(x+ih)dx\\)이다. \\((J_0-J_2)/\\pi\\)를 구하시오. 정수로 답하시오.",
      "높이 2까지의 양의 방향 직사각형은 \\(i\\)만 포함한다. 수직변은 \\(O(R^{-2})\\)이고 잔여는 \\(1/(-2i)=i/2\\)이므로 차는 \\(-\\pi\\)이다."
    ],
    "en": [
      "Let \\(g(z)=1/((z-i)(z-3i))\\) and \\(J_h=\\int_{\\mathbb R}g(x+ih)dx\\). Find \\((J_0-J_2)/\\pi\\). Give an integer answer.",
      "The positively oriented rectangle up to height 2 encloses only \\(i\\). Vertical integrals are \\(O(R^{-2})\\), and the residue is \\(1/(-2i)=i/2\\), giving difference \\(-\\pi\\)."
    ]
  },
  "c08.stein.ch06.q01": {
    "source": [
      "\\(\\Gamma(1/2)=\\sqrt\\pi\\)일 때 \\(\\Gamma(5/2)\\)는?",
      "함수방정식 \\(\\Gamma(s+1)=s\\Gamma(s)\\)을 두 번 적용한다.",
      "\\(\\sqrt\\pi/4\\)",
      "\\(3\\sqrt\\pi/4\\)",
      "\\(3\\sqrt\\pi/2\\)",
      "\\(5\\sqrt\\pi/4\\)"
    ],
    "en": [
      "Given \\(\\Gamma(1/2)=\\sqrt\\pi\\), what is \\(\\Gamma(5/2)\\)?",
      "Apply \\(\\Gamma(s+1)=s\\Gamma(s)\\) twice.",
      "\\(\\sqrt\\pi/4\\)",
      "\\(3\\sqrt\\pi/4\\)",
      "\\(3\\sqrt\\pi/2\\)",
      "\\(5\\sqrt\\pi/4\\)"
    ]
  },
  "c08.stein.ch06.q02": {
    "source": [
      "급수 \\(\\sum_{n=1}^\\infty n^{-s}\\)의 절대수렴 영역은?",
      "\\(|n^{-s}|=n^{-\\operatorname{Re}s}\\)이므로 p급수 판정법을 적용한다.",
      "\\(\\operatorname{Re}s>1\\)",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge1\\)",
      "\\(|s|>1\\)"
    ],
    "en": [
      "What is the region of absolute convergence of \\(\\sum_{n=1}^\\infty n^{-s}\\)?",
      "Since \\(|n^{-s}|=n^{-\\operatorname{Re}s}\\), apply the p-series test.",
      "\\(\\operatorname{Re}s>1\\)",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge1\\)",
      "\\(|s|>1\\)"
    ]
  },
  "c08.stein.ch06.q03": {
    "source": [
      "실수 \\(s>1\\)에 대해 \\(A(s)=\\sum_{n\\ge1}(-1)^{n-1}/n^s\\)라 하자. \\(A(2)/\\zeta(2)\\)가 \\(1/m\\)일 때 \\(m\\)을 정수로 입력하라.",
      "양의 급수 \\(\\zeta(2)\\)에서 짝수 항의 부호만 바꾸려면 짝수 항의 합 \\(\\zeta(2)/4\\)를 두 번 뺀다. 따라서 비는 \\(1/2\\)이다."
    ],
    "en": [
      "For real \\(s>1\\), set \\(A(s)=\\sum_{n\\ge1}(-1)^{n-1}/n^s\\). If \\(A(2)/\\zeta(2)=1/m\\), enter the integer \\(m\\).",
      "To reverse the signs of the even terms in \\(\\zeta(2)\\), subtract their sum \\(\\zeta(2)/4\\) twice. The ratio is therefore \\(1/2\\)."
    ]
  },
  "c08.stein.ch06.q04": {
    "source": [
      "감마 함수의 유리형 해석적 연속에서 \\(s=-2\\)의 특이점 종류는?",
      "\\(\\Gamma(s)=\\Gamma(s+3)/(s(s+1)(s+2))\\)에서 분자는 해당 점에서 1이고 분모는 단순 영점이다.",
      "제거 가능",
      "이중극",
      "단순극",
      "본질적 특이점"
    ],
    "en": [
      "What kind of singularity does the meromorphic continuation of Gamma have at \\(s=-2\\)?",
      "In \\(\\Gamma(s)=\\Gamma(s+3)/(s(s+1)(s+2))\\), the numerator equals 1 there and the denominator has a simple zero.",
      "Removable",
      "Double pole",
      "Simple pole",
      "Essential singularity"
    ]
  },
  "c08.stein.ch06.q05": {
    "source": [
      "모든 실수 \\(s>1\\)에서 \\(\\zeta(s)>1\\)이다.",
      "첫 항이 1이고 나머지 항은 양수이며 급수는 수렴한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every real \\(s>1\\), \\(\\zeta(s)>1\\).",
      "The first term is 1, all remaining terms are positive, and the series converges.",
      "True",
      "False"
    ]
  },
  "c08.stein.ch06.q06": {
    "source": [
      "\\(\\operatorname{Re}s>1\\)에서 Euler 곱이 0이 아님을 보이는 충분한 논증은?",
      "\\(\\sum_p\\sum_{k\\ge1}|p^{-ks}|/k\\)는 \\(\\sum_p p^{-\\operatorname{Re}s}/(1-2^{-\\operatorname{Re}s})\\)로 지배된다. 따라서 곱은 유한한 복소수의 지수이다.",
      "각 인자가 0이 아니다.",
      "소수가 무한히 많다.",
      "각 인자의 절댓값이 1보다 크다.",
      "로그 급수가 절대수렴하고 곱은 그 합의 지수이다."
    ],
    "en": [
      "For \\(\\operatorname{Re}s>1\\), which argument suffices to prove that the Euler product is nonzero?",
      "The sum \\(\\sum_p\\sum_{k\\ge1}|p^{-ks}|/k\\) is bounded by \\(\\sum_p p^{-\\operatorname{Re}s}/(1-2^{-\\operatorname{Re}s})\\). Thus the product is the exponential of a finite complex number.",
      "Each factor is nonzero.",
      "There are infinitely many primes.",
      "Every factor has modulus greater than 1.",
      "The logarithmic series converges absolutely and the product is the exponential of its sum."
    ]
  },
  "c08.stein.ch06.q07": {
    "source": [
      "\\(H(s)=s(s+1)\\Gamma(s)\\)를 \\(s=-3\\) 근방에서 유리형으로 본다. \\(6\\operatorname{Res}_{s=-3}H(s)\\)를 구하시오. 정수로 답하시오.",
      "\\(H(s)=\\Gamma(s+4)/((s+2)(s+3))\\)이므로 잔여는 \\(-1\\)이다."
    ],
    "en": [
      "View \\(H(s)=s(s+1)\\Gamma(s)\\) meromorphically near \\(s=-3\\). Find \\(6\\operatorname{Res}_{s=-3}H(s)\\). Give an integer answer.",
      "Since \\(H(s)=\\Gamma(s+4)/((s+2)(s+3))\\), the residue is \\(-1\\)."
    ]
  },
  "c08.stein.ch06.q08": {
    "source": [
      "\\(\\operatorname{Re}s>1\\)에서 \\(D(s)=\\sum_{n\\ge1,\\,\\gcd(n,6)=1}n^{-s}\\)이다. 올바른 식은?",
      "절대수렴으로 Euler 곱에서 소수 2와 3의 인자를 제거할 수 있다.",
      "\\(\\zeta(s)(1-6^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s})(1-3^{-s})\\)",
      "\\(\\zeta(s)/(1-6^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s}-3^{-s})\\)"
    ],
    "en": [
      "For \\(\\operatorname{Re}s>1\\), let \\(D(s)=\\sum_{n\\ge1,\\,\\gcd(n,6)=1}n^{-s}\\). Which identity is correct?",
      "Absolute convergence permits removal of the factors for primes 2 and 3 from the Euler product.",
      "\\(\\zeta(s)(1-6^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s})(1-3^{-s})\\)",
      "\\(\\zeta(s)/(1-6^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s}-3^{-s})\\)"
    ]
  },
  "c08.stein.ch06.q09": {
    "source": [
      "실수 \\(s>1\\)에서 \\(\\zeta(s)=\\sum_{n\\ge1}n^{-s}\\)이다. \\(\\lim_{s\\to1^+}(s-1)(\\zeta(s)-2\\zeta(2s))\\)의 값을 정수로 입력하라.",
      "적분 비교로 \\(1/(s-1)\\le\\zeta(s)\\le1+1/(s-1)\\)이고 \\(\\zeta(2s)\\le\\zeta(2)\\)이다. 첫 항은 1, 두 번째 항은 0으로 수렴한다."
    ],
    "en": [
      "For real \\(s>1\\), write \\(\\zeta(s)=\\sum_{n\\ge1}n^{-s}\\). Enter \\(\\lim_{s\\to1^+}(s-1)(\\zeta(s)-2\\zeta(2s))\\) as an integer.",
      "Integral comparison gives \\(1/(s-1)\\le\\zeta(s)\\le1+1/(s-1)\\), while \\(\\zeta(2s)\\le\\zeta(2)\\). After multiplication by \\(s-1\\), the first contribution tends to 1 and the second tends to zero."
    ]
  }
});
