// English presentation for the Folland chapter battles.
'use strict';
MA.quizEnglish.register({
  "measure-folland-01.ch08.q01": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)이고 \\(g(x)=f(x-3)\\)일 때, 모든 \\(f\\)와 \\(\\xi\\)에 대해 성립하는 \\(\\widehat g(\\xi)\\)의 공식은 무엇인가?",
      "\\(y=x-3\\)으로 치환하면 지수함수에서 \\(e^{-6\\pi i\\xi}\\)가 분리된다. 따라서 공간에서의 평행이동은 주파수에서의 위상인자 곱셈에 대응한다.",
      "\\(e^{6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Suppose \\(f\\in L^1(\\mathbb R)\\) and \\(g(x)=f(x-3)\\). Which formula for \\(\\widehat g(\\xi)\\) holds for every such \\(f\\) and every \\(\\xi\\)?",
      "The substitution \\(y=x-3\\) extracts the factor \\(e^{-6\\pi i\\xi}\\) from the exponential. Thus translation in the spatial variable corresponds to multiplication by a phase factor in the frequency variable.",
      "\\(e^{6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ]
  },
  "measure-folland-01.ch08.q02": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. 실숫값 함수 \\(f\\in L^1(\\mathbb R)\\)가 홀함수일 때 반드시 성립하는 것은 무엇인가?",
      "코사인 항과 홀함수의 곱은 홀함수이므로 적분이 0이다. 사인 항만 남으므로 푸리에 변환은 순허수 값을 가지며 홀함수이다.",
      "\\(\\widehat f\\)는 실숫값 짝함수이다.",
      "\\(\\widehat f\\)는 음이 아닌 실숫값 함수이다.",
      "\\(\\widehat f\\)는 순허수 값을 가지는 홀함수이다.",
      "\\(\\widehat f\\)는 반드시 영함수이다."
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Suppose \\(f\\in L^1(\\mathbb R)\\) is real-valued and odd. Which statement must hold?",
      "The product of the cosine term and the odd function is odd, so its integral vanishes. Only the sine term remains, making the Fourier transform purely imaginary and odd.",
      "\\(\\widehat f\\) is real-valued and even.",
      "\\(\\widehat f\\) is real-valued and nonnegative.",
      "\\(\\widehat f\\) is purely imaginary and odd.",
      "\\(\\widehat f\\) is identically zero."
    ]
  },
  "measure-folland-01.ch08.q03": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f=2\\mathbf 1_{[-1,2]}-\\mathbf 1_{[0,4]}\\)일 때 \\(\\widehat f(0)\\)의 값을 정수로 입력하라.",
      "주파수 0에서 푸리에 변환은 함수의 적분이다. 두 구간의 길이가 각각 3과 4이므로 \\(\\widehat f(0)=2\\cdot3-4=2\\)이다."
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Let \\(f=2\\mathbf 1_{[-1,2]}-\\mathbf 1_{[0,4]}\\). Enter the integer value of \\(\\widehat f(0)\\).",
      "At frequency zero, the Fourier transform equals the integral of the function. The two intervals have lengths 3 and 4, respectively, so \\(\\widehat f(0)=2\\cdot3-4=2\\)."
    ]
  },
  "measure-folland-01.ch08.q04": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\cap L^2(\\mathbb R)\\)이고 \\(\\int_{\\mathbb R}|f(x)|^2\\,dx=12\\)이다. \\(g(x)=2f(3x)\\)일 때 \\(\\int_{\\mathbb R}|\\widehat g(\\xi)|^2\\,d\\xi\\)의 값을 구하라. 답은 정수로 입력하라.",
      "Plancherel 정리에 의해 구하는 값은 \\(\\|g\\|_2^2\\)이다. 변수 치환으로 \\(\\|g\\|_2^2=\\frac43\\|f\\|_2^2=16\\)을 얻는다."
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Suppose \\(f\\in L^1(\\mathbb R)\\cap L^2(\\mathbb R)\\) and \\(\\int_{\\mathbb R}|f(x)|^2\\,dx=12\\). Let \\(g(x)=2f(3x)\\). Find \\(\\int_{\\mathbb R}|\\widehat g(\\xi)|^2\\,d\\xi\\). Enter an integer.",
      "By Plancherel's theorem, the desired integral equals \\(\\|g\\|_2^2\\). A change of variables gives \\(\\|g\\|_2^2=\\frac43\\|f\\|_2^2=16\\)."
    ]
  },
  "measure-folland-01.ch08.q05": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. 어떤 \\(f\\in L^1(\\mathbb R)\\)의 푸리에 변환이 모든 정수 주파수에서 1이라면, 이는 Riemann–Lebesgue 보조정리에 모순된다.",
      "Riemann–Lebesgue 보조정리에 의해 \\(|\\xi|\\to\\infty\\)이면 \\(\\widehat f(\\xi)\\to0\\)이다. 따라서 정수 주파수에서도 0으로 수렴해야 하므로 모든 정수에서 1일 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). If the Fourier transform of some \\(f\\in L^1(\\mathbb R)\\) equals 1 at every integer frequency, this contradicts the Riemann–Lebesgue lemma.",
      "The Riemann–Lebesgue lemma implies that \\(\\widehat f(\\xi)\\to0\\) as \\(|\\xi|\\to\\infty\\). In particular, the transform must tend to zero along integer frequencies, so it cannot equal 1 at every integer.",
      "True",
      "False"
    ]
  },
  "measure-folland-01.ch08.q06": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)가 \\(f*f=f\\)를 거의 모든 곳에서 만족한다. 가능한 모든 \\(f\\)를 분류한 것은 무엇인가?",
      "합성곱 정리에 의해 \\((\\widehat f)^2=\\widehat f\\)이므로 \\(\\widehat f\\)의 값은 0 또는 1이다. 연속성과 실수직선의 연결성에 의해 상수함수여야 한다. Riemann–Lebesgue 보조정리는 상수 1을 배제한다. 푸리에 변환의 단사성에 의해 \\(f=0\\)이 거의 모든 곳에서 성립한다.",
      "적분이 1인 모든 함수",
      "모든 지시함수",
      "모든 가우스 함수",
      "거의 모든 곳에서 0인 함수뿐이다."
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Suppose \\(f\\in L^1(\\mathbb R)\\) satisfies \\(f*f=f\\) almost everywhere. Which option classifies all possible functions \\(f\\)?",
      "The convolution theorem gives \\((\\widehat f)^2=\\widehat f\\), so the transform takes values only in the set consisting of 0 and 1. Continuity and connectedness of the real line force it to be constant. The Riemann–Lebesgue lemma excludes the constant 1. Injectivity of the Fourier transform then implies that \\(f=0\\) almost everywhere.",
      "All functions with integral 1",
      "All indicator functions",
      "All Gaussian functions",
      "Only functions that vanish almost everywhere"
    ]
  },
  "measure-folland-01.ch08.q07": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)이고 어떤 \\(R>0\\)에 대해 \\(f\\)는 \\([-R,R]\\) 밖에서 거의 모든 곳에서 0이다. 또한 모든 \\(\\xi\\in(1,2)\\)에서 \\(\\widehat f(\\xi)=0\\)이다. 반드시 성립하는 결론은 무엇인가?",
      "콤팩트 지지 조건으로 인해 \\(F(z)=\\int_{-R}^{R}f(x)e^{-2\\pi ixz}\\,dx\\)는 전해석함수이다. 실수 구간에서 영이므로 항등정리에 의해 \\(F\\equiv0\\)이다. 푸리에 변환의 단사성을 적용하면 \\(f=0\\)이 거의 모든 곳에서 성립한다.",
      "\\(f=0\\)이 거의 모든 곳에서 성립한다.",
      "\\(f\\)는 반드시 영함수가 아닌 홀함수이다.",
      "\\(\\int_{\\mathbb R}f(x)\\,dx\\ne0\\)이다.",
      "\\(\\widehat f(3)\\ne0\\)이다."
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Suppose \\(f\\in L^1(\\mathbb R)\\) vanishes almost everywhere outside \\([-R,R]\\) for some \\(R>0\\). Assume also that \\(\\widehat f(\\xi)=0\\) for every \\(\\xi\\in(1,2)\\). Which conclusion necessarily follows?",
      "Compact support ensures that \\(F(z)=\\int_{-R}^{R}f(x)e^{-2\\pi ixz}\\,dx\\) is entire. Since it vanishes on a real interval, the identity theorem gives \\(F\\equiv0\\). Injectivity of the Fourier transform then implies that \\(f=0\\) almost everywhere.",
      "\\(f=0\\) almost everywhere.",
      "\\(f\\) must be a nonzero odd function.",
      "\\(\\int_{\\mathbb R}f(x)\\,dx\\ne0\\).",
      "\\(\\widehat f(3)\\ne0\\)."
    ]
  },
  "measure-folland-01.ch08.q08": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)이고 모든 실수 \\(\\xi\\)에서 \\(\\widehat f(\\xi)=0\\)일 때 \\(f=0\\)이 거의 모든 곳에서 성립한다. 그러나 주파수 집합을 \\(\\mathbb Z\\)로 제한하면 이 결론은 실패한다. 다음 중 그 반례는 무엇인가?",
      "\\(h=\\mathbf 1_{[0,1]}\\)이라 하면 \\(f(x)=h(x)-h(x-1)\\)의 푸리에 변환은 \\((1-e^{-2\\pi i\\xi})\\widehat h(\\xi)\\)이다. 따라서 모든 정수에서 영이지만 원래 함수는 영함수가 아니다. 나머지 세 함수는 모두 적분이 양수이므로 정수 주파수 0에서 이미 조건을 만족하지 못한다.",
      "\\(f=\\mathbf 1_{[0,1]}\\)",
      "\\(f=\\mathbf 1_{[0,1]}-\\mathbf 1_{[1,2]}\\)",
      "\\(f=\\mathbf 1_{[0,1]}+\\mathbf 1_{[1,2]}\\)",
      "\\(f(x)=e^{-\\pi x^2}\\)"
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). If \\(f\\in L^1(\\mathbb R)\\) and \\(\\widehat f(\\xi)=0\\) for every real \\(\\xi\\), then \\(f=0\\) almost everywhere. This conclusion fails when the frequency set is restricted to \\(\\mathbb Z\\). Which function provides a counterexample?",
      "Let \\(h=\\mathbf 1_{[0,1]}\\). The Fourier transform of \\(f(x)=h(x)-h(x-1)\\) is \\((1-e^{-2\\pi i\\xi})\\widehat h(\\xi)\\). It vanishes at every integer, although the original function is nonzero. The other three functions have positive integrals and therefore fail the condition already at the integer frequency zero.",
      "\\(f=\\mathbf 1_{[0,1]}\\)",
      "\\(f=\\mathbf 1_{[0,1]}-\\mathbf 1_{[1,2]}\\)",
      "\\(f=\\mathbf 1_{[0,1]}+\\mathbf 1_{[1,2]}\\)",
      "\\(f(x)=e^{-\\pi x^2}\\)"
    ]
  },
  "measure-folland-01.ch08.q09": {
    "source": [
      "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. 실숫값 Schwartz 함수 \\(f\\)가 \\(\\int_{\\mathbb R}f(x)\\,dx=2\\), \\(\\int_{\\mathbb R}xf(x)\\,dx=3\\), \\(\\int_{\\mathbb R}x^2f(x)\\,dx=7\\)을 만족한다. \\(g=f*f\\)라 할 때 \\(-\\frac{\\widehat g''(0)}{4\\pi^2}\\)의 값을 정수로 입력하라.",
      "적분 기호 아래에서 미분하면 \\(\\widehat f(0)=2\\), \\(\\widehat f'(0)=-6\\pi i\\), \\(\\widehat f''(0)=-28\\pi^2\\)이다. 합성곱 정리와 곱의 미분법으로 \\(\\widehat g''(0)=2(\\widehat f'(0))^2+2\\widehat f(0)\\widehat f''(0)=-184\\pi^2\\)이다. 따라서 구하는 값은 46이다."
    ],
    "en": [
      "Define the Fourier transform by \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\). Suppose a real-valued Schwartz function \\(f\\) satisfies \\(\\int_{\\mathbb R}f(x)\\,dx=2\\), \\(\\int_{\\mathbb R}xf(x)\\,dx=3\\), and \\(\\int_{\\mathbb R}x^2f(x)\\,dx=7\\). Let \\(g=f*f\\). Enter the integer value of \\(-\\frac{\\widehat g''(0)}{4\\pi^2}\\).",
      "Differentiation under the integral gives \\(\\widehat f(0)=2\\), \\(\\widehat f'(0)=-6\\pi i\\), and \\(\\widehat f''(0)=-28\\pi^2\\). The convolution theorem and the product rule yield \\(\\widehat g''(0)=2(\\widehat f'(0))^2+2\\widehat f(0)\\widehat f''(0)=-184\\pi^2\\). Hence the desired value is 46."
    ]
  },
  "measure-folland-01.ch09.q01": {
    "source": [
      "분포 미분을 \\(\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle\\)로 정의한다. \\(\\delta_a\\)를 점 \\(a\\)에서의 Dirac 분포라 하자. 임의의 테스트 함수 \\(\\varphi\\in C_c^\\infty(\\mathbb R)\\)에 대한 \\(\\langle\\delta_2',\\varphi\\rangle\\)는 무엇인가?",
      "분포 미분의 정의에 의해 \\(\\langle\\delta_2',\\varphi\\rangle=-\\langle\\delta_2,\\varphi'\\rangle=-\\varphi'(2)\\)이다.",
      "\\(\\varphi'(2)\\)",
      "\\(-\\varphi(2)\\)",
      "\\(\\varphi''(2)\\)",
      "\\(-\\varphi'(2)\\)"
    ],
    "en": [
      "Define the distributional derivative by \\(\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle\\). Let \\(\\delta_a\\) denote the Dirac distribution at \\(a\\). What is \\(\\langle\\delta_2',\\varphi\\rangle\\) for an arbitrary test function \\(\\varphi\\in C_c^\\infty(\\mathbb R)\\)?",
      "By the definition of the distributional derivative, \\(\\langle\\delta_2',\\varphi\\rangle=-\\langle\\delta_2,\\varphi'\\rangle=-\\varphi'(2)\\).",
      "\\(\\varphi'(2)\\)",
      "\\(-\\varphi(2)\\)",
      "\\(\\varphi''(2)\\)",
      "\\(-\\varphi'(2)\\)"
    ]
  },
  "measure-folland-01.ch09.q02": {
    "source": [
      "다음 실수직선 위의 함수 중 테스트 함수 공간 \\(C_c^\\infty(\\mathbb R)\\)에 속하는 것은 무엇인가?",
      "두 번째 함수는 경계점에서 모든 차수의 미분이 0으로 연장되는 표준 범프 함수이며 지지집합은 \\([-1,1]\\)이다. 첫 번째 함수는 콤팩트 지지를 갖지 않고, 세 번째 함수는 경계에서 미분 가능하지 않으며, 네 번째 함수는 불연속이다.",
      "\\(e^{-x^2}\\)",
      "\\(\\varphi(x)=\\begin{cases}e^{-1/(1-x^2)},&|x|<1\\\\0,&|x|\\ge1\\end{cases}\\)",
      "\\(\\max(1-|x|,0)\\)",
      "\\(\\mathbf 1_{[-1,1]}(x)\\)"
    ],
    "en": [
      "Which of the following functions on the real line belongs to the test function space \\(C_c^\\infty(\\mathbb R)\\)?",
      "The second function is a standard bump function whose derivatives of every order extend by zero at the boundary. Its support is \\([-1,1]\\). The first function lacks compact support, the third is not differentiable at the boundary, and the fourth is discontinuous.",
      "\\(e^{-x^2}\\)",
      "\\(\\varphi(x)=\\begin{cases}e^{-1/(1-x^2)},&|x|<1\\\\0,&|x|\\ge1\\end{cases}\\)",
      "\\(\\max(1-|x|,0)\\)",
      "\\(\\mathbf 1_{[-1,1]}(x)\\)"
    ]
  },
  "measure-folland-01.ch09.q03": {
    "source": [
      "\\(f(x)=|x-2|\\)가 정의하는 정칙분포를 \\(T_f\\)라 하자. 분포 미분의 의미에서 \\(T_f''=c\\delta_2\\)이다. 정수 \\(c\\)를 구하라.",
      "첫 번째 분포 미분은 거의 모든 곳에서 \\(\\operatorname{sgn}(x-2)\\)인 함수가 정의하는 정칙분포이다. 이 함수는 2에서 -1부터 1로 점프하므로 두 번째 분포 미분은 \\(2\\delta_2\\)이다."
    ],
    "en": [
      "Let \\(T_f\\) be the regular distribution induced by \\(f(x)=|x-2|\\). In the sense of distributions, \\(T_f''=c\\delta_2\\). Find the integer \\(c\\).",
      "The first distributional derivative is the regular distribution induced by the function that equals \\(\\operatorname{sgn}(x-2)\\) almost everywhere. This function jumps from -1 to 1 at 2, so its derivative is \\(2\\delta_2\\)."
    ]
  },
  "measure-folland-01.ch09.q04": {
    "source": [
      "국소적분가능 함수 \\(f(x)=x\\mathbf{1}_{(0,1)}(x)\\)가 정의하는 정칙분포를 \\(T_f\\)라고 하자. \\(T_f'\\)에서 정칙분포 \\(T_{\\mathbf{1}_{(0,1)}}\\)를 빼면 \\(c\\delta_1\\)이다. 정수 \\(c\\)를 구하라.",
      "부분적분하면 \\(\\langle T_f',\\varphi\\rangle=-\\int_0^1x\\varphi'(x)\\,dx=\\int_0^1\\varphi(x)\\,dx-\\varphi(1)\\)이다. \\(x=0\\)의 경계항은 0이므로 남는 분포는 \\(-\\delta_1\\)이다."
    ],
    "en": [
      "Let \\(T_f\\) be the regular distribution induced by \\(f(x)=x\\mathbf{1}_{(0,1)}(x)\\). Subtracting the regular distribution \\(T_{\\mathbf{1}_{(0,1)}}\\) from \\(T_f'\\) leaves \\(c\\delta_1\\). Find the integer \\(c\\).",
      "Integration by parts gives \\(\\langle T_f',\\varphi\\rangle=-\\int_0^1x\\varphi'(x)\\,dx=\\int_0^1\\varphi(x)\\,dx-\\varphi(1)\\). The boundary term at \\(x=0\\) vanishes, so the remaining distribution is \\(-\\delta_1\\)."
    ]
  },
  "measure-folland-01.ch09.q05": {
    "source": [
      "임의의 분포 \\(T\\in\\mathcal D'(\\mathbb R)\\)에 대해 \\(\\operatorname{supp}(T')=\\operatorname{supp}(T)\\)가 항상 성립한다.",
      "분포 미분은 지지집합을 확대하지 않지만 축소할 수 있다. 예를 들어 상수함수 1이 정의하는 정칙분포의 지지집합은 \\(\\mathbb R\\) 전체이지만 그 미분은 영분포이므로 지지집합이 공집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every distribution \\(T\\in\\mathcal D'(\\mathbb R)\\), the equality \\(\\operatorname{supp}(T')=\\operatorname{supp}(T)\\) always holds.",
      "Distributional differentiation cannot enlarge the support, but it can shrink it. For example, the regular distribution induced by the constant function 1 has support equal to the entire real line, whereas its derivative is the zero distribution, whose support is empty.",
      "True",
      "False"
    ]
  },
  "measure-folland-01.ch09.q06": {
    "source": [
      "분포 \\(T\\in\\mathcal D'(\\mathbb R)\\)가 \\(x^2T=0\\)을 만족한다. 매끄러운 함수와 분포의 곱은 \\(\\langle aT,\\varphi\\rangle=\\langle T,a\\varphi\\rangle\\)로 정의한다. 가능한 모든 \\(T\\)를 정확히 분류한 것은 무엇인가? 각 보기에서 계수는 임의의 복소수이다.",
      "원점을 포함하지 않는 곳에서는 \\(x^2\\)의 역수를 매끄럽게 취할 수 있으므로 \\(T\\)의 지지집합은 원점에 포함된다. 한 점에 지지된 분포의 구조정리에 의해 \\(T\\)는 Dirac 분포의 유한 개 미분의 선형결합이다. \\(k\\ge2\\)이면 \\(x^2\\delta_0^{(k)}=k(k-1)\\delta_0^{(k-2)}\\)이고, 0차와 1차 항은 소멸한다. Dirac 분포의 서로 다른 차수 미분들은 선형독립이므로 2차 이상 항의 계수는 모두 0이어야 한다.",
      "\\(T=a\\delta_0+b\\delta_0'\\)",
      "\\(T=a\\delta_0\\)",
      "\\(T=a\\delta_0+b\\delta_0'+c\\delta_0''\\)",
      "함수 \\(x\\mapsto a+bx\\)가 정의하는 정칙분포"
    ],
    "en": [
      "Suppose \\(T\\in\\mathcal D'(\\mathbb R)\\) satisfies \\(x^2T=0\\). Multiplication of a distribution by a smooth function is defined by \\(\\langle aT,\\varphi\\rangle=\\langle T,a\\varphi\\rangle\\). Which option gives the exact classification of all such distributions? The coefficients in each option are arbitrary complex numbers.",
      "Away from the origin, the smooth reciprocal of \\(x^2\\) exists, so the support of \\(T\\) is contained in the origin. The structure theorem for distributions supported at a point expresses \\(T\\) as a finite linear combination of derivatives of the Dirac distribution. For \\(k\\ge2\\), we have \\(x^2\\delta_0^{(k)}=k(k-1)\\delta_0^{(k-2)}\\), while the terms of orders zero and one are annihilated. Linear independence of the distinct derivatives forces all coefficients of order two or higher to vanish.",
      "\\(T=a\\delta_0+b\\delta_0'\\)",
      "\\(T=a\\delta_0\\)",
      "\\(T=a\\delta_0+b\\delta_0'+c\\delta_0''\\)",
      "The regular distribution induced by \\(x\\mapsto a+bx\\)"
    ]
  },
  "measure-folland-01.ch09.q07": {
    "source": [
      "\\(T\\in\\mathcal D'(\\mathbb R)\\)가 \\(T'=\\delta_0\\)을 만족한다. 가능한 모든 해를 정확히 분류한 것은 무엇인가? \\(H=\\mathbf 1_{(0,\\infty)}\\)이고 \\(T_h\\)는 국소적분가능 함수 \\(h\\)가 정의하는 정칙분포이다. 각 보기의 \\(c\\)는 임의의 복소수이다.",
      "부분적분에 의해 \\(T_H'=\\delta_0\\)이다. 따라서 \\((T-T_H)'=0\\)이다. 연결된 실수직선에서 미분이 영인 분포는 상수함수가 정의하는 정칙분포뿐이다. 그러므로 모든 해는 \\(T_{H+c}\\)이며, 이들은 실제로 주어진 방정식을 만족한다.",
      "\\(T=\\delta_0'+c\\delta_0\\)",
      "\\(T=T_{|x|+c}\\)",
      "\\(T=T_{H+c}\\)",
      "\\(T=T_H+c\\delta_0\\)"
    ],
    "en": [
      "Suppose \\(T\\in\\mathcal D'(\\mathbb R)\\) satisfies \\(T'=\\delta_0\\). Which option gives the exact classification of all solutions? Let \\(H=\\mathbf 1_{(0,\\infty)}\\), and let \\(T_h\\) denote the regular distribution induced by a locally integrable function \\(h\\). In each option, \\(c\\) is an arbitrary complex number.",
      "Integration by parts gives \\(T_H'=\\delta_0\\). Hence \\((T-T_H)'=0\\). On the connected real line, a distribution with zero derivative must be a regular distribution induced by a constant function. Thus every solution has the form \\(T_{H+c}\\), and every distribution of this form satisfies the equation.",
      "\\(T=\\delta_0'+c\\delta_0\\)",
      "\\(T=T_{|x|+c}\\)",
      "\\(T=T_{H+c}\\)",
      "\\(T=T_H+c\\delta_0\\)"
    ]
  },
  "measure-folland-01.ch09.q08": {
    "source": [
      "\\(f_n(x)=n\\mathbf 1_{(0,1/n)}(x)-n\\mathbf 1_{(-1/n,0)}(x)\\)라 하자. 각 함수가 정의하는 정칙분포를 \\(T_{f_n}\\)이라 한다. \\(nT_{f_n}\\)의 \\(\\mathcal D'(\\mathbb R)\\)에서의 극한은 무엇인가? 분포 수렴은 모든 테스트 함수에 대한 작용값의 수렴을 의미한다.",
      "임의의 테스트 함수 \\(\\varphi\\)에 대해 변수 치환으로 \\(\\langle nT_{f_n},\\varphi\\rangle=n\\int_0^1[\\varphi(t/n)-\\varphi(-t/n)]\\,dt\\)이다. Taylor 전개에 의해 대괄호 안은 \\(2t\\varphi'(0)/n+O(n^{-2})\\)이며 나머지항은 \\(t\\in[0,1]\\)에서 균등하다. 따라서 극한은 \\(\\varphi'(0)\\int_0^1 2t\\,dt=\\varphi'(0)\\)이다. 이는 \\(-\\delta_0'\\)의 작용값이다.",
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_0'\\)",
      "\\(-\\delta_0'\\)"
    ],
    "en": [
      "Let \\(f_n(x)=n\\mathbf 1_{(0,1/n)}(x)-n\\mathbf 1_{(-1/n,0)}(x)\\), and let \\(T_{f_n}\\) be the corresponding regular distributions. What is the limit of \\(nT_{f_n}\\) in \\(\\mathcal D'(\\mathbb R)\\)? Distributional convergence means convergence of the action on every test function.",
      "For any test function \\(\\varphi\\), a change of variables gives \\(\\langle nT_{f_n},\\varphi\\rangle=n\\int_0^1[\\varphi(t/n)-\\varphi(-t/n)]\\,dt\\). Taylor expansion shows that the expression in brackets is \\(2t\\varphi'(0)/n+O(n^{-2})\\), uniformly for \\(t\\in[0,1]\\). The limit is therefore \\(\\varphi'(0)\\int_0^1 2t\\,dt=\\varphi'(0)\\), which is the action of \\(-\\delta_0'\\).",
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_0'\\)",
      "\\(-\\delta_0'\\)"
    ]
  },
  "measure-folland-01.ch09.q09": {
    "source": [
      "복소수 분포들의 벡터공간 \\(\\mathcal D'(\\mathbb R)\\)에서 \\(V=\\{T:(x-1)^2(x+2)^3T=0\\}\\)라 하자. 매끄러운 함수와 분포의 곱은 \\(\\langle aT,\\varphi\\rangle=\\langle T,a\\varphi\\rangle\\)로 정의한다. \\(V\\)의 복소 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
      "다항식이 영이 아닌 곳에서는 그 역수를 국소적으로 취할 수 있으므로 모든 해의 지지집합은 두 점 1과 -2에 포함된다. 한 점에 지지된 분포의 구조정리를 각각 적용한다. 1 근방에서 \\((x+2)^3\\)은 가역이므로 허용되는 항은 \\(\\delta_1,\\delta_1'\\)이다. -2 근방에서는 \\((x-1)^2\\)이 가역이므로 허용되는 항은 \\(\\delta_{-2},\\delta_{-2}',\\delta_{-2}''\\)이다. 이 다섯 분포는 모두 방정식을 만족하고 선형독립이며 모든 해를 생성한다. 따라서 차원은 5이다."
    ],
    "en": [
      "In the complex vector space of distributions \\(\\mathcal D'(\\mathbb R)\\), let \\(V=\\{T:(x-1)^2(x+2)^3T=0\\}\\). Multiplication by a smooth function is defined by \\(\\langle aT,\\varphi\\rangle=\\langle T,a\\varphi\\rangle\\). Find the complex dimension of \\(V\\). Enter an integer.",
      "Wherever the polynomial is nonzero, its reciprocal exists locally, so every solution is supported in the two-point set consisting of 1 and -2. Apply the structure theorem for distributions supported at a point separately at each point. Near 1, the factor \\((x+2)^3\\) is invertible, leaving the allowable terms \\(\\delta_1,\\delta_1'\\). Near -2, the factor \\((x-1)^2\\) is invertible, leaving \\(\\delta_{-2},\\delta_{-2}',\\delta_{-2}''\\). These five distributions satisfy the equation, are linearly independent, and span all solutions. Thus the dimension is 5."
    ]
  }
});
