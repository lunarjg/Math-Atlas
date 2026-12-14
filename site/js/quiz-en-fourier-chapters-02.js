// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fo02.duo.ch03.q01": {
    "source": [
      "원에서 \\(H e^{inx}=-i\\operatorname{sgn}(n)e^{inx}\\)로 정의한다. \\(H\\cos x\\)는?",
      "\\(\\cos x\\)를 두 지수함수로 분해하면 \\(\\sin x\\)를 얻는다.",
      "\\(-\\sin x\\)",
      "\\(\\sin x\\)",
      "\\(\\cos x\\)",
      "\\(0\\)"
    ],
    "en": [
      "On the circle define \\(H e^{inx}=-i\\operatorname{sgn}(n)e^{inx}\\). What is \\(H\\cos x\\)?",
      "Expanding the cosine into two exponentials gives \\(\\sin x\\).",
      "\\(-\\sin x\\)",
      "\\(\\sin x\\)",
      "\\(\\cos x\\)",
      "\\(0\\)"
    ]
  },
  "fo02.duo.ch03.q02": {
    "source": [
      "원에서 승수 \\(-i\\operatorname{sgn}(n)\\)인 Hilbert 변환을 사용한다. \\(f=4+3\\cos x-2\\sin 2x\\)일 때 \\(Hf(0)\\)은? 답은 정수로 입력하라.",
      "\\(Hf=3\\sin x+2\\cos 2x\\)이다."
    ],
    "en": [
      "Use the circular Hilbert transform with multiplier \\(-i\\operatorname{sgn}(n)\\). For \\(f=4+3\\cos x-2\\sin 2x\\), find \\(Hf(0)\\). Enter an integer.",
      "We have \\(Hf=3\\sin x+2\\cos 2x\\)."
    ]
  },
  "fo02.duo.ch03.q03": {
    "source": [
      "실선에서 \\(Hf(x)=\\pi^{-1}\\operatorname{pv}\\int f(y)/(x-y)\\,dy\\)이다. \\(f=1_{[1,3]}\\)일 때 \\(Hf(0)\\)은?",
      "특이점이 지지집합 밖에 있으므로 \\(-\\pi^{-1}\\int_1^3 dy/y=-\\log(3)/\\pi\\)이다.",
      "\\(0\\)",
      "\\(\\log(3)/\\pi\\)",
      "\\(-\\log(3)/\\pi\\)",
      "\\(-2/\\pi\\)"
    ],
    "en": [
      "On the real line let \\(Hf(x)=\\pi^{-1}\\operatorname{pv}\\int f(y)/(x-y)\\,dy\\). For \\(f=1_{[1,3]}\\), find \\(Hf(0)\\).",
      "The singularity is outside the support, so \\(-\\pi^{-1}\\int_1^3 dy/y=-\\log(3)/\\pi\\).",
      "\\(0\\)",
      "\\(\\log(3)/\\pi\\)",
      "\\(-\\log(3)/\\pi\\)",
      "\\(-2/\\pi\\)"
    ]
  },
  "fo02.duo.ch03.q04": {
    "source": [
      "원에서 승수 \\(-i\\operatorname{sgn}(n)\\), \\(\\operatorname{sgn}(0)=0\\)인 Hilbert 변환은 모든 \\(L^2\\) 함수에 대해 \\(H^2f=-f\\)를 만족한다.",
      "상수 함수는 반례이다. 실제로 \\(H^2f=-f+\\widehat f(0)\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The circular Hilbert transform with multiplier \\(-i\\operatorname{sgn}(n)\\) and \\(\\operatorname{sgn}(0)=0\\) satisfies \\(H^2f=-f\\) for every \\(L^2\\) function.",
      "A constant function is a counterexample. In fact \\(H^2f=-f+\\widehat f(0)\\).",
      "True",
      "False"
    ]
  },
  "fo02.duo.ch03.q05": {
    "source": [
      "실선에서 Fourier 변환은 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}dx\\)이고 \\(H\\)의 승수는 \\(-i\\operatorname{sgn}(\\xi)\\)이다. \\(\\|f\\|_2^2=17\\)이면 \\(\\|Hf\\|_2^2\\)는? 답은 정수로 입력하라.",
      "승수의 절댓값은 거의 모든 점에서 1이므로 Plancherel 정리를 적용한다."
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}dx\\) and the multiplier \\(-i\\operatorname{sgn}(\\xi)\\) for \\(H\\). If \\(\\|f\\|_2^2=17\\), find \\(\\|Hf\\|_2^2\\). Enter an integer.",
      "The multiplier has modulus one almost everywhere, so Plancherel applies."
    ]
  },
  "fo02.duo.ch03.q06": {
    "source": [
      "원에서 \\(H\\)의 승수는 \\(-i\\operatorname{sgn}(n)\\)이다. 평균이 0인 복소 \\(L^2\\) 함수 \\(g\\)에 대해 \\((I+iH)f=g\\)가 풀릴 필요충분조건은?",
      "승수는 양의 모드에서 2, 음의 모드에서 0이다. 따라서 음의 계수가 모두 0이어야 하며 \\(f=g/2\\)로 충분하다.",
      "음의 Fourier 계수가 모두 0",
      "양의 Fourier 계수가 모두 0",
      "실수값 함수",
      "모든 계수의 절댓값이 동일"
    ],
    "en": [
      "On the circle let \\(H\\) have multiplier \\(-i\\operatorname{sgn}(n)\\). For a mean-zero complex \\(L^2\\) function \\(g\\), what is necessary and sufficient for \\((I+iH)f=g\\) to be solvable?",
      "The multiplier is two on positive modes and zero on negative modes. Thus all negative coefficients must vanish, and \\(f=g/2\\) suffices.",
      "All negative Fourier coefficients vanish",
      "All positive Fourier coefficients vanish",
      "The function is real-valued",
      "All coefficients have equal modulus"
    ]
  },
  "fo02.duo.ch03.q07": {
    "source": [
      "원 위 Hilbert 변환 \\(H\\)의 승수는 \\(-i\\operatorname{sgn}(n)\\)이다. \\(\\operatorname{span}_{\\mathbb C}\\{e^{inx}:-2\\le n\\le6\\}\\)에서 \\(f(0)=f'(0)=f''(0)=0\\)을 만족하는 부분공간을 \\(V\\)라 하자. \\(I+iH\\)를 \\(V\\)에 제한한 복소 선형 사상의 랭크는? 답은 정수로 입력하라.",
      "처음 세 도함숫값 조건(0차 포함)은 서로 다른 세 모드에 대한 Vandermonde 행렬로 독립이므로 \\(\\dim_{\\mathbb C}V=9-3=6\\)이다. \\(I+iH\\)의 핵에 남을 수 있는 모드는 \\(-2,-1\\)뿐인데, 함숫값과 일차 도함숫값 조건만으로도 두 계수가 모두 0이 된다."
    ],
    "en": [
      "On the circle, \\(H\\) has multiplier \\(-i\\operatorname{sgn}(n)\\). Let \\(V\\) be the subspace of \\(\\operatorname{span}_{\\mathbb C}\\{e^{inx}:-2\\le n\\le6\\}\\) satisfying \\(f(0)=f'(0)=f''(0)=0\\). What is the rank of the complex-linear map \\(I+iH\\) restricted to \\(V\\)? Enter an integer.",
      "The three evaluation conditions are independent by the Vandermonde matrix on any three distinct modes, so \\(\\dim_{\\mathbb C}V=9-3=6\\). The only possible kernel modes of \\(I+iH\\) are \\(-2,-1\\), and the first two evaluation conditions already force both coefficients to be zero."
    ]
  },
  "fo02.duo.ch03.q08": {
    "source": [
      "실선에서 \\(H\\)는 대칭 주값 핵 \\(1/(\\pi x)\\)로 정의한다. \\(f=1_{[0,1]}\\)에 대해 \\(H\\)가 \\(L^\\infty\\)에서 유계라는 주장을 반박하는 사실은?",
      "대칭 절단으로 적분하면 거의 모든 점에서 \\(Hf(x)=\\pi^{-1}\\log|x/(x-1)|\\)이며 끝점 근방에서 본질적으로 비유계이다.",
      "\\(Hf\\)는 거의 모든 점에서 0",
      "절단 적분은 모든 점에서 발산",
      "입력 함수가 비유계",
      "출력 함수가 본질적으로 비유계"
    ],
    "en": [
      "On the real line define \\(H\\) by the symmetric principal-value kernel \\(1/(\\pi x)\\). For \\(f=1_{[0,1]}\\), which fact disproves boundedness of \\(H\\) on \\(L^\\infty\\)?",
      "Symmetric truncation gives \\(Hf(x)=\\pi^{-1}\\log|x/(x-1)|\\) almost everywhere, which is essentially unbounded near the endpoints.",
      "The output vanishes almost everywhere",
      "The truncated integral diverges everywhere",
      "The input is unbounded",
      "The output is essentially unbounded"
    ]
  },
  "fo02.duo.ch03.q09": {
    "source": [
      "실직선에서 Fourier 변환의 지수를 \\(-2\\pi ix\\xi\\)로 택하고 \\(H\\)의 승수를 \\(-i\\operatorname{sgn}(\\xi)\\)로 둔다. 복소 \\(L^2\\) 함수 \\(f\\)에 대해 \\(g(x)=e^{4\\pi ix}f(x)\\)라 하자. \\(Hf=if\\)와 \\(Hg=-ig\\)가 동시에 성립하기 위한 필요충분조건은?",
      "첫 등식은 \\(\\widehat f\\)를 음의 주파수에 제한한다. 둘째 등식은 \\(\\widehat g(\\xi)=\\widehat f(\\xi-2)\\)를 양의 주파수에 제한하므로, 교집합을 취하면 \\(\\widehat f\\)는 거의 모든 점에서 \\((-2,0)\\) 밖에서 0이어야 한다.",
      "\\(\\widehat f\\)는 \\((0,2)\\) 밖에서 거의 어디서나 0이다",
      "\\(\\widehat f\\)는 \\((-\\infty,-2)\\) 밖에서 거의 어디서나 0이다",
      "\\(\\widehat f\\)는 \\((-2,0)\\) 밖에서 거의 어디서나 0이다",
      "\\(\\widehat f\\)는 \\((-2,2)\\) 밖에서 거의 어디서나 0이다"
    ],
    "en": [
      "Use the Fourier transform with exponent \\(-2\\pi ix\\xi\\) on the real line and the multiplier \\(-i\\operatorname{sgn}(\\xi)\\) for \\(H\\). For complex \\(f\\in L^2\\), set \\(g(x)=e^{4\\pi ix}f(x)\\). What condition is necessary and sufficient for both \\(Hf=if\\) and \\(Hg=-ig\\)?",
      "The first equation confines \\(\\widehat f\\) to negative frequencies. The second confines \\(\\widehat g(\\xi)=\\widehat f(\\xi-2)\\) to positive frequencies, so the intersection requires \\(\\widehat f=0\\) almost everywhere off \\((-2,0)\\).",
      "\\(\\widehat f\\) vanishes almost everywhere off \\((0,2)\\)",
      "\\(\\widehat f\\) vanishes almost everywhere off \\((-\\infty,-2)\\)",
      "\\(\\widehat f\\) vanishes almost everywhere off \\((-2,0)\\)",
      "\\(\\widehat f\\) vanishes almost everywhere off \\((-2,2)\\)"
    ]
  },
  "fo02.duo.ch05.q01": {
    "source": [
      "실선의 특이핵 \\(K(t)=1/t\\)에 대해 \\(0<\\epsilon<R\\)일 때 \\(\\int_{\\epsilon<|t|<R}K(t)dt\\)는?",
      "홀함수이므로 대칭 영역에서 상쇄된다.",
      "\\(0\\)",
      "\\(\\log(R/\\epsilon)\\)",
      "\\(2\\log(R/\\epsilon)\\)",
      "\\(R-\\epsilon\\)"
    ],
    "en": [
      "For the singular kernel \\(K(t)=1/t\\) on the real line and \\(0<\\epsilon<R\\), what is \\(\\int_{\\epsilon<|t|<R}K(t)dt\\)?",
      "The kernel is odd, so the contributions cancel on the symmetric region.",
      "\\(0\\)",
      "\\(\\log(R/\\epsilon)\\)",
      "\\(2\\log(R/\\epsilon)\\)",
      "\\(R-\\epsilon\\)"
    ]
  },
  "fo02.duo.ch05.q02": {
    "source": [
      "실선에서 \\(f(t)=3t+t^2\\) (\\(|t|<1\\))이다. \\(\\lim_{\\epsilon\\downarrow0}\\int_{\\epsilon<|t|<1} f(t)/t\\,dt\\)를 구하라. 답은 정수로 입력하라.",
      "피적분함수는 \\(3+t\\)이고 홀수 부분은 상쇄된다. 극한은 6이다."
    ],
    "en": [
      "On the real line let \\(f(t)=3t+t^2\\) for \\(|t|<1\\). Find \\(\\lim_{\\epsilon\\downarrow0}\\int_{\\epsilon<|t|<1} f(t)/t\\,dt\\). Enter an integer.",
      "The integrand is \\(3+t\\); the odd part cancels and the limit is six."
    ]
  },
  "fo02.duo.ch05.q03": {
    "source": [
      "평면에서 \\(K(x)=x_1/|x|^3\\)이다. \\(\\lambda>0\\)에 대한 동차성은?",
      "분자는 1차, 분모는 3차이므로 차수는 -2이다.",
      "\\(K(\\lambda x)=K(x)\\)",
      "\\(K(\\lambda x)=\\lambda^{-1}K(x)\\)",
      "\\(K(\\lambda x)=\\lambda^{-2}K(x)\\)",
      "\\(K(\\lambda x)=\\lambda^2K(x)\\)"
    ],
    "en": [
      "In the plane let \\(K(x)=x_1/|x|^3\\). What is its homogeneity for \\(\\lambda>0\\)?",
      "The numerator has degree one and the denominator degree three, giving degree minus two.",
      "\\(K(\\lambda x)=K(x)\\)",
      "\\(K(\\lambda x)=\\lambda^{-1}K(x)\\)",
      "\\(K(\\lambda x)=\\lambda^{-2}K(x)\\)",
      "\\(K(\\lambda x)=\\lambda^2K(x)\\)"
    ]
  },
  "fo02.duo.ch05.q04": {
    "source": [
      "실선에서 크기 조건 \\(|K(t)|\\le 1/|t|\\)만으로 모든 매끄러운 콤팩트 지지 함수에 대한 대칭 주값 합성곱의 존재가 보장된다.",
      "\\(K(t)=1/|t|\\)와 원점 근방에서 1인 매끄러운 콤팩트 지지 함수를 택하면 원점에서 로그 발산한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On the real line the size condition \\(|K(t)|\\le 1/|t|\\) alone guarantees existence of the symmetric principal-value convolution for every smooth compactly supported function.",
      "Choose \\(K(t)=1/|t|\\) and a smooth compactly supported function equal to one near zero. The convolution diverges logarithmically at zero.",
      "True",
      "False"
    ]
  },
  "fo02.duo.ch05.q05": {
    "source": [
      "평면에서 \\(K(x)=x_1/|x|^3\\)이고 \\(A=\\{x:1<|x|<4\\}\\)이다. \\(\\int_A x_1 K(x)dx/\\pi\\)를 구하라. 답은 정수로 입력하라.",
      "극좌표에서 적분은 \\(\\int_1^4 dr\\int_0^{2\\pi}\\cos^2\\theta d\\theta=3\\pi\\)이다."
    ],
    "en": [
      "In the plane let \\(K(x)=x_1/|x|^3\\) and \\(A=\\{x:1<|x|<4\\}\\). Find \\(\\int_A x_1 K(x)dx/\\pi\\). Enter an integer.",
      "In polar coordinates the integral is \\(\\int_1^4 dr\\int_0^{2\\pi}\\cos^2\\theta d\\theta=3\\pi\\)."
    ]
  },
  "fo02.duo.ch05.q06": {
    "source": [
      "실선에서 \\(K(t)=1/t\\)이다. \\(\\int_{-1}^{-a\\epsilon}dt/t+\\int_{b\\epsilon}^{1}dt/t\\)의 \\(\\epsilon\\downarrow0\\) 극한은? 여기서 \\(a,b>0\\)은 고정이다.",
      "두 적분은 각각 \\(\\log(a\\epsilon)\\)와 \\(-\\log(b\\epsilon)\\)이므로 비대칭 절단은 일반적으로 대칭 주값과 다르다.",
      "\\(0\\)",
      "\\(\\log(a/b)\\)",
      "\\(\\log(b/a)\\)",
      "\\(\\log(ab)\\)"
    ],
    "en": [
      "On the real line let \\(K(t)=1/t\\). Find the limit of \\(\\int_{-1}^{-a\\epsilon}dt/t+\\int_{b\\epsilon}^{1}dt/t\\) as \\(\\epsilon\\downarrow0\\), with fixed \\(a,b>0\\).",
      "The integrals are \\(\\log(a\\epsilon)\\) and \\(-\\log(b\\epsilon)\\), so asymmetric truncation generally differs from the symmetric principal value.",
      "\\(0\\)",
      "\\(\\log(a/b)\\)",
      "\\(\\log(b/a)\\)",
      "\\(\\log(ab)\\)"
    ]
  },
  "fo02.duo.ch05.q07": {
    "source": [
      "평면에서 Fourier 변환을 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\cdot\\xi}dx\\)로 정의한다. Riesz 변환 \\(R_j\\)의 승수는 \\(-i\\xi_j/|\\xi|\\)이다. \\(f\\in L^2\\)이고 \\(\\|f\\|_2^2=12\\)일 때 \\(\\|R_1^2f\\|_2^2+2\\|R_1R_2f\\|_2^2+\\|R_2^2f\\|_2^2\\)는? 답은 정수로 입력하라.",
      "Plancherel 정리에서 제곱 승수의 가중합은 \\((\\xi_1^2+\\xi_2^2)^2/|\\xi|^4=1\\)이다."
    ],
    "en": [
      "In the plane use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\cdot\\xi}dx\\). The Riesz transform \\(R_j\\) has multiplier \\(-i\\xi_j/|\\xi|\\). For \\(f\\in L^2\\) with \\(\\|f\\|_2^2=12\\), find \\(\\|R_1^2f\\|_2^2+2\\|R_1R_2f\\|_2^2+\\|R_2^2f\\|_2^2\\). Enter an integer.",
      "By Plancherel the weighted sum of squared multiplier moduli is \\((\\xi_1^2+\\xi_2^2)^2/|\\xi|^4=1\\)."
    ]
  },
  "fo02.duo.ch05.q08": {
    "source": [
      "평면에서 극좌표로 \\(K(r,\\theta)=\\cos(2\\theta)/r^2\\)라 하자. \\(\\epsilon e^{\\cos(2\\theta)}<r<1\\)인 영역에서 \\(K\\)를 적분하고 \\(\\epsilon\\downarrow0\\)으로 보낼 때 극한값은?",
      "반지름 적분을 하면 \\(\\int_0^{2\\pi}\\cos(2\\theta)(-\\log\\epsilon-\\cos(2\\theta))\\,d\\theta\\)이다. 각도 평균이 0이어서 로그항이 소거되고 남은 항은 \\(-\\pi\\)다.",
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(-2\\pi\\)",
      "\\(-\\pi\\)"
    ],
    "en": [
      "In polar coordinates on the plane let \\(K(r,\\theta)=\\cos(2\\theta)/r^2\\). Integrate \\(K\\) over the region \\(\\epsilon e^{\\cos(2\\theta)}<r<1\\) and take \\(\\epsilon\\downarrow0\\). What is the limit?",
      "Radial integration gives \\(\\int_0^{2\\pi}\\cos(2\\theta)(-\\log\\epsilon-\\cos(2\\theta))\\,d\\theta\\). The angular mean is zero, canceling the logarithmic term and leaving \\(-\\pi\\).",
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(-2\\pi\\)",
      "\\(-\\pi\\)"
    ]
  },
  "fo02.duo.ch05.q09": {
    "source": [
      "실직선에서 \\(0<|t|<1/2\\)일 때 \\(f_\\alpha(t)=\\operatorname{sgn}(t)/(\\log(1/|t|))^\\alpha\\)로 두고 \\(f_\\alpha(0)=0\\)으로 둔다. \\(\\alpha>0\\)일 때 대칭 주값 \\(\\lim_{\\epsilon\\downarrow0}\\int_{\\epsilon<|t|<1/2} f_\\alpha(-t)\\,dt/t\\)가 유한하기 위한 필요충분조건은?",
      "피적분함수는 짝함수이며, \\(u=\\log(1/t)\\)를 대입하면 적분은 \\(-2\\int_{\\log 2}^{\\log(1/\\epsilon)}u^{-\\alpha}\\,du\\)가 된다. 따라서 \\(\\alpha>1\\)일 때에만 유한하다.",
      "\\(0<\\alpha<1\\)",
      "\\(\\alpha>1\\)",
      "\\(\\alpha\\ge1\\)",
      "모든 \\(\\alpha>0\\)"
    ],
    "en": [
      "On the real line put \\(f_\\alpha(t)=\\operatorname{sgn}(t)/(\\log(1/|t|))^\\alpha\\) for \\(0<|t|<1/2\\) and \\(f_\\alpha(0)=0\\). For \\(\\alpha>0\\), what condition is necessary and sufficient for a finite symmetric principal value \\(\\lim_{\\epsilon\\downarrow0}\\int_{\\epsilon<|t|<1/2} f_\\alpha(-t)\\,dt/t\\)?",
      "The integrand is even, and substituting \\(u=\\log(1/t)\\) yields \\(-2\\int_{\\log 2}^{\\log(1/\\epsilon)}u^{-\\alpha}\\,du\\). It is finite in the limit exactly when \\(\\alpha>1\\).",
      "\\(0<\\alpha<1\\)",
      "\\(\\alpha>1\\)",
      "\\(\\alpha\\ge1\\)",
      "All \\(\\alpha>0\\)"
    ]
  }
});
