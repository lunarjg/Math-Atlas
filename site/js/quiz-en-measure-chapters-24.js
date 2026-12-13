// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me24.rudin.ch07.q01": {
    "source": [
      "\\(f=\\mathbf1_{(0,2)}\\)의 원점 중심 대칭구간 평균의 극한은?",
      "\\(0<r<2\\)이면 적분은 \\(r\\), 구간 길이는 \\(2r\\)이다.",
      "0",
      "\\(1/2\\)",
      "1",
      "2"
    ],
    "en": [
      "What is the limit of the averages of \\(f=\\mathbf1_{(0,2)}\\) over symmetric intervals centered at zero?",
      "For \\(0<r<2\\), the integral is \\(r\\) and the interval length is \\(2r\\).",
      "0",
      "\\(1/2\\)",
      "1",
      "2"
    ]
  },
  "me24.rudin.ch07.q02": {
    "source": [
      "\\(F(x)=\\int_0^x 3t^2\\,dt\\)일 때 \\(F'(\\sqrt2)\\)를 구하라. 답은 정수로 입력하라.",
      "적분함수가 연속이므로 미적분학 기본정리에 의해 도함수는 \\(3x^2\\)이다."
    ],
    "en": [
      "Find \\(F'(\\sqrt2)\\) for \\(F(x)=\\int_0^x 3t^2\\,dt\\). Enter an integer.",
      "The integrand is continuous, so the fundamental theorem of calculus gives the derivative \\(3x^2\\)."
    ]
  },
  "me24.rudin.ch07.q03": {
    "source": [
      "\\(f=\\mathbf1_{\\mathbb Q\\cap[0,1]}\\)에 대해 르베그 미분정리가 보장하는 평균의 극한은?",
      "유리수 집합은 영측도이므로 모든 구간에서 적분이 0이며 함수값도 거의 어디서나 0이다.",
      "거의 어디서나 1",
      "유리수에서만 1",
      "거의 어디서나 0",
      "거의 어디서나 존재하지 않음"
    ],
    "en": [
      "For \\(f=\\mathbf1_{\\mathbb Q\\cap[0,1]}\\), what limit of local averages is guaranteed by the Lebesgue differentiation theorem?",
      "The rationals form a null set, so every interval integral is zero and the function is zero almost everywhere.",
      "1 almost everywhere",
      "1 only at rational points",
      "0 almost everywhere",
      "Nonexistent almost everywhere"
    ]
  },
  "me24.rudin.ch07.q04": {
    "source": [
      "측도 \\(\\mu=4\\,dx+3\\delta_0\\)에 대해 \\(\\lim_{r\\downarrow0}\\mu((2-r,2+r))/(2r)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(r<2\\)이면 원자 0을 포함하지 않아 분자는 \\(8r\\)이다."
    ],
    "en": [
      "For the measure \\(\\mu=4\\,dx+3\\delta_0\\), find \\(\\lim_{r\\downarrow0}\\mu((2-r,2+r))/(2r)\\). Enter an integer.",
      "For \\(r<2\\), the interval excludes the atom at zero, so the numerator is \\(8r\\)."
    ]
  },
  "me24.rudin.ch07.q05": {
    "source": [
      "모든 \\(f\\in L^1(\\mathbb R)\\)의 모든 점은 르베그 점이다 (대표함수를 고정한다).",
      "\\(f=\\mathbf1_{\\{0\\}}\\)이면 원점에서 \\(|f(t)-f(0)|\\)의 평균은 1이다. 정리는 거의 모든 점에 적용된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every point is a Lebesgue point of every \\(f\\in L^1(\\mathbb R)\\), with a representative fixed.",
      "For \\(f=\\mathbf1_{\\{0\\}}\\), the average of \\(|f(t)-f(0)|\\) at zero is 1. The theorem applies almost everywhere.",
      "True",
      "False"
    ]
  },
  "me24.rudin.ch07.q06": {
    "source": [
      "표준 Cantor 확률측도 \\(\\nu\\)의 분포함수 \\(F(x)=\\nu(( -\\infty,x])\\)에 대해 옳은 것은?",
      "측도는 영측도 Cantor 집합에 집중되고 원자가 없다. 따라서 분포함수는 연속이고 여집합에서 국소 상수이므로 도함수는 거의 어디서나 0이다. 그러나 총 증가량은 1이다.",
      "절대연속이다",
      "불연속점이 있다",
      "거의 어디서나 도함수가 1이다",
      "연속이고 거의 어디서나 도함수가 0이지만 상수가 아니다"
    ],
    "en": [
      "Which statement holds for the distribution function \\(F(x)=\\nu((-\\infty,x])\\) of the standard Cantor probability measure \\(\\nu\\)?",
      "The measure is nonatomic and supported on the null Cantor set. Its distribution function is continuous and locally constant off that set, hence has derivative zero almost everywhere, yet increases by 1 overall.",
      "It is absolutely continuous",
      "It has a discontinuity",
      "Its derivative is 1 almost everywhere",
      "It is continuous and nonconstant with derivative zero almost everywhere"
    ]
  },
  "me24.rudin.ch07.q07": {
    "source": [
      "유한 양의 Borel 측도 \\(\\mu\\)가 거의 모든 \\(x\\)에서 \\(\\lim_{r\\downarrow0}\\mu((x-r,x+r))/(2r)=0\\)을 만족한다. 반드시 성립하는 것은?",
      "측도의 미분정리에 의해 극한은 절대연속 부분의 Radon–Nikodym 밀도와 거의 어디서나 같다. 따라서 그 부분은 0이다.",
      "르베그 측도에 특이하다",
      "영측도이다 (모든 집합에 질량 0)",
      "반드시 원자측도이다",
      "절대연속이고 질량이 양수이다"
    ],
    "en": [
      "A finite positive Borel measure \\(\\mu\\) satisfies \\(\\lim_{r\\downarrow0}\\mu((x-r,x+r))/(2r)=0\\) for almost every \\(x\\) with respect to Lebesgue measure. What must hold?",
      "The differentiation theorem for measures identifies the limit almost everywhere with the Radon–Nikodym density of the absolutely continuous part. That part therefore vanishes.",
      "It is singular with respect to Lebesgue measure",
      "It is the zero measure",
      "It must be purely atomic",
      "It is absolutely continuous with positive mass"
    ]
  },
  "me24.rudin.ch07.q08": {
    "source": [
      "\\([0,1]\\)에서 증가함수 \\(F(x)=6x^2+9C(x)\\)를 생각하자. \\(C\\)는 표준 Cantor 함수이다. \\(F(1)-F(0)-\\int_0^1 F'(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
      "Cantor 함수의 도함수는 거의 어디서나 0이다. 따라서 적분은 \\(\\int_0^1 12x\\,dx=6\\), 총 증가량은 15이다."
    ],
    "en": [
      "On \\([0,1]\\), let \\(F(x)=6x^2+9C(x)\\), where \\(C\\) is the standard Cantor function. Find \\(F(1)-F(0)-\\int_0^1 F'(x)\\,dx\\). Enter an integer.",
      "The Cantor function has derivative zero almost everywhere. Thus the integral is \\(\\int_0^1 12x\\,dx=6\\), while the total increase is 15."
    ]
  },
  "me24.rudin.ch07.q09": {
    "source": [
      "\\(f\\in L^1(\\mathbb R)\\)이고 모든 실수 \\(x\\)에서 \\(\\int_x^{x+1}f(t)\\,dt=0\\)이라고 하자. 반드시 성립하는 것은?",
      "연속 원시함수 \\(F(x)=\\int_{-\\infty}^x f(t)\\,dt\\)는 \\(F(x+1)=F(x)\\)를 만족한다. 절대 적분 가능성으로 \\(x\\to-\\infty\\)에서 \\(F(x)\\to0\\)이므로 주기성에 의해 \\(F=0\\)이다. 르베그 미분정리에 의해 거의 모든 점에서 \\(f=F^{\\prime}=0\\)이다.",
      "모든 점에서 0",
      "거의 어디서나 0",
      "연속이다",
      "모든 점에서 미분가능하다"
    ],
    "en": [
      "Let \\(f\\in L^1(\\mathbb R)\\) and suppose \\(\\int_x^{x+1}f(t)\\,dt=0\\) for every real \\(x\\). What must hold?",
      "The continuous primitive \\(F(x)=\\int_{-\\infty}^x f(t)\\,dt\\) satisfies \\(F(x+1)=F(x)\\). Absolute integrability gives \\(F(x)\\to0\\) as \\(x\\to-\\infty\\), so periodicity forces \\(F=0\\). Lebesgue differentiation gives \\(f=F^{\\prime}=0\\) almost everywhere.",
      "Zero at every point",
      "Zero almost everywhere",
      "Continuous",
      "Differentiable at every point"
    ]
  },
  "me24.rudin.ch09.q01": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(f=2\\mathbf1_{[-1,3]}\\)일 때 \\(\\widehat f(0)\\)을 구하라. 답은 정수로 입력하라.",
      "주파수 0에서 변환은 적분이며 \\(2\\cdot4=8\\)이다."
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). Find \\(\\widehat f(0)\\) for \\(f=2\\mathbf1_{[-1,3]}\\). Enter an integer.",
      "At frequency zero the transform is the integral, namely \\(2\\cdot4=8\\)."
    ]
  },
  "me24.rudin.ch09.q02": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(g(x)=f(x-3)\\), \\(f\\in L^1\\)일 때 \\(\\widehat g\\)는?",
      "\\(u=x-3\\)을 대입하면 지수에서 \\(e^{-3i\\xi}\\)가 분리된다.",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(e^{3i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-3i\\xi}\\widehat f(\\xi)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). If \\(g(x)=f(x-3)\\), with \\(f\\in L^1\\), what is \\(\\widehat g\\)?",
      "Substituting \\(u=x-3\\) extracts the factor \\(e^{-3i\\xi}\\).",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(e^{3i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-3i\\xi}\\widehat f(\\xi)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ]
  },
  "me24.rudin.ch09.q03": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(f\\in L^1\\)가 실수값 홀함수이면 변환은 어떤 성질을 갖는가?",
      "코사인 항은 홀함수여서 적분이 0이고 사인 항은 실수 적분에 \\(-i\\)를 곱한 것이다.",
      "순허수값 홀함수",
      "실수값 짝함수",
      "실수값 홀함수",
      "항상 양수"
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). If \\(f\\in L^1\\) is real-valued and odd, what property does its transform have?",
      "The cosine term integrates to zero by oddness, and the sine term is a real integral multiplied by \\(-i\\).",
      "Purely imaginary and odd",
      "Real-valued and even",
      "Real-valued and odd",
      "Always positive"
    ]
  },
  "me24.rudin.ch09.q04": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(f,g\\in L^1\\), \\(\\int f=-3\\), \\(\\int g=-4\\)일 때 \\(\\widehat{f*g}(0)\\)을 구하라. 답은 정수로 입력하라.",
      "절대적분가능성으로 Fubini 정리를 적용하면 합성곱의 적분은 두 적분의 곱이다."
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). For \\(f,g\\in L^1\\) with \\(\\int f=-3\\) and \\(\\int g=-4\\), find \\(\\widehat{f*g}(0)\\). Enter an integer.",
      "Absolute integrability permits Fubini’s theorem, so the integral of the convolution is the product of the two integrals."
    ]
  },
  "me24.rudin.ch09.q05": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. 모든 \\(L^1(\\mathbb R)\\) 함수의 Fourier 변환은 반드시 \\(L^1(\\mathbb R)\\)에 속한다.",
      "\\(\\mathbf1_{[-1,1]}\\)의 변환은 \\(2\\sin\\xi/\\xi\\)이다. 각 주기에서 사인의 절댓값이 일정 양수 이상인 구간을 합하면 조화급수처럼 발산한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). The Fourier transform of every \\(L^1(\\mathbb R)\\) function necessarily belongs to \\(L^1(\\mathbb R)\\).",
      "The transform of \\(\\mathbf1_{[-1,1]}\\) is \\(2\\sin\\xi/\\xi\\). Summing over subintervals of each period where the absolute sine is bounded below gives harmonic-series divergence.",
      "True",
      "False"
    ]
  },
  "me24.rudin.ch09.q06": {
    "source": [
      "\\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-ix\\xi}\\,dx\\)로 정한다. \\(f\\in L^1(\\mathbb R)\\)와 \\(h(x)=6f(-2x)+2f(x-\\pi/4)\\)에 대해 \\(\\widehat h(4)\\)는?",
      "반사와 확대·축소를 한 항은 절대 야코비안을 사용하면 \\(3\\widehat f(-2)\\)가 된다. 평행이동한 항은 \\(2e^{-i\\pi}\\widehat f(4)=-2\\widehat f(4)\\)가 된다.",
      "\\(3\\widehat f(2)-2\\widehat f(4)\\)",
      "\\(3\\widehat f(-2)+2\\widehat f(4)\\)",
      "\\(-3\\widehat f(-2)-2\\widehat f(4)\\)",
      "\\(3\\widehat f(-2)-2\\widehat f(4)\\)"
    ],
    "en": [
      "Use \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-ix\\xi}\\,dx\\). Let \\(f\\in L^1(\\mathbb R)\\) and \\(h(x)=6f(-2x)+2f(x-\\pi/4)\\). What is \\(\\widehat h(4)\\)?",
      "The reflected, dilated term contributes \\(3\\widehat f(-2)\\), using the absolute Jacobian. The translated term contributes \\(2e^{-i\\pi}\\widehat f(4)=-2\\widehat f(4)\\).",
      "\\(3\\widehat f(2)-2\\widehat f(4)\\)",
      "\\(3\\widehat f(-2)+2\\widehat f(4)\\)",
      "\\(-3\\widehat f(-2)-2\\widehat f(4)\\)",
      "\\(3\\widehat f(-2)-2\\widehat f(4)\\)"
    ]
  },
  "me24.rudin.ch09.q07": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(f\\in L^1\\)이고 \\(f*f=f\\)가 거의 어디서나 성립한다. 가능한 것은?",
      "합성곱 정리에 의해 변환값은 0 또는 1이다. 연속성과 실수축의 연결성으로 상수이며 Riemann–Lebesgue 보조정리에 의해 0이다. 변환의 유일성으로 결론을 얻는다.",
      "적분이 1인 함수만 가능",
      "거의 어디서나 0인 함수만 가능",
      "모든 짝함수 가능",
      "모든 확률밀도 가능"
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). Let \\(f\\in L^1\\) satisfy \\(f*f=f\\) almost everywhere. What is possible?",
      "The convolution theorem forces transform values to be 0 or 1. Continuity and connectedness of the real line force a constant, which is zero by the Riemann–Lebesgue lemma. Uniqueness of the transform gives the conclusion.",
      "Only functions of integral 1",
      "Only functions zero almost everywhere",
      "Every even function",
      "Every probability density"
    ]
  },
  "me24.rudin.ch09.q08": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(f\\in L^1\\), \\(xf(x)\\in L^1\\), \\(\\int xf(x)\\,dx=5\\), \\(\\int f(x)\\,dx=0\\)이다. \\(h(x)=f(x/2)/2\\)일 때 \\(\\widehat h\\)의 원점 도함수의 허수부를 구하라 (적분값 5는 실수이다). 답은 정수로 입력하라.",
      "스케일링으로 \\(\\widehat h(\\xi)=\\widehat f(2\\xi)\\)이다. 첫 절대모멘트가 유한하므로 지배수렴으로 적분 안에서 미분할 수 있고 원점 도함수는 \\(-2i\\int xf(x)\\,dx=-10i\\)이다."
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). Let \\(f\\in L^1\\), \\(xf(x)\\in L^1\\), \\(\\int xf(x)\\,dx=5\\), and \\(\\int f(x)\\,dx=0\\). For \\(h(x)=f(x/2)/2\\), find the imaginary part of the derivative of \\(\\widehat h\\) at zero (the integral value 5 is real). Enter an integer.",
      "Scaling gives \\(\\widehat h(\\xi)=\\widehat f(2\\xi)\\). The finite absolute first moment permits differentiation under the integral by dominated convergence, giving derivative \\(-2i\\int xf(x)\\,dx=-10i\\) at zero."
    ]
  },
  "me24.rudin.ch09.q09": {
    "source": [
      "정규화 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\)를 사용한다. \\(f\\in L^1\\)이고 \\(\\widehat f(\\xi)=1\\)이 모든 정수 \\(\\xi\\)에서 성립한다고 가정한다. 옳은 판정은?",
      "Riemann–Lebesgue 보조정리에 의해 무한대로 가는 모든 주파수열에서 변환은 0으로 수렴해야 한다. 정수열에서 모순이다.",
      "그러한 함수는 유일하다",
      "연속성만으로 모순이다",
      "그러한 함수는 존재하지 않는다",
      "모든 확률밀도가 만족한다"
    ],
    "en": [
      "Use the convention \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-ix\\xi}\\,dx\\). Suppose \\(f\\in L^1\\) and \\(\\widehat f(\\xi)=1\\) for every integer \\(\\xi\\). Which assessment is correct?",
      "The Riemann–Lebesgue lemma requires the transform to tend to zero along every frequency sequence escaping to infinity, contradicting the integer sequence.",
      "Such a function is unique",
      "Continuity alone gives a contradiction",
      "No such function exists",
      "Every probability density satisfies this"
    ]
  }
});
