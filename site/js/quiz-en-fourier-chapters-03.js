// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fo03.grafakos.ch04.q01": {
    "source": [
      "정규화 측도 \\(dx/(2\\pi)\\)를 갖는 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f(x)=e^{3ix}\\)의 Fourier 계수 \\(\\widehat f(n)=\\int f(x)e^{-inx}\\,dx/(2\\pi)\\)가 0이 아닌 지표는?",
      "지수함수의 직교성에 의해 지표는 3이다.",
      "\\(-3\\)",
      "\\(0\\)",
      "\\(3\\)",
      "\\(6\\)"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure \\(dx/(2\\pi)\\), at which index is the Fourier coefficient \\(\\widehat f(n)=\\int f(x)e^{-inx}\\,dx/(2\\pi)\\) of \\(f(x)=e^{3ix}\\) nonzero?",
      "Orthogonality of the exponentials gives index 3.",
      "\\(-3\\)",
      "\\(0\\)",
      "\\(3\\)",
      "\\(6\\)"
    ]
  },
  "fo03.grafakos.ch04.q02": {
    "source": [
      "정규화 측도의 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 Fejér 평균 \\(\\sigma_N=N^{-1}\\sum_{k=0}^{N-1}S_k\\)를 사용한다. 여기서 \\(S_k\\)는 \\(|n|\\le k\\)인 Fourier 부분합이다. \\(\\sigma_5(e^{2ix})\\)는?",
      "다섯 부분합 중 세 개가 해당 모드를 포함한다.",
      "\\(2e^{2ix}/5\\)",
      "\\(3e^{2ix}/5\\)",
      "\\(e^{2ix}\\)",
      "\\(0\\)"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, use the Fejér mean \\(\\sigma_N=N^{-1}\\sum_{k=0}^{N-1}S_k\\), where \\(S_k\\) retains Fourier modes \\(|n|\\le k\\). What is \\(\\sigma_5(e^{2ix})\\)?",
      "Three of the five partial sums contain this mode.",
      "\\(2e^{2ix}/5\\)",
      "\\(3e^{2ix}/5\\)",
      "\\(e^{2ix}\\)",
      "\\(0\\)"
    ]
  },
  "fo03.grafakos.ch04.q03": {
    "source": [
      "정규화 측도의 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f=2\\cos x+4\\sin(3x)\\)이다. \\(\\|f\\|_2^2\\)를 구하라. 답은 정수로 입력하라.",
      "직교성과 각 삼각함수의 제곱 평균으로 \\(4/2+16/2=10\\)이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, let \\(f=2\\cos x+4\\sin(3x)\\). Find \\(\\|f\\|_2^2\\). Enter an integer.",
      "Orthogonality and the mean squares give \\(4/2+16/2=10\\)."
    ]
  },
  "fo03.grafakos.ch04.q04": {
    "source": [
      "정규화 측도의 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f\\in L^1\\)이다. \\(\\widehat f(n)=\\int f(x)e^{-inx}\\,dx/(2\\pi)\\)에 대해 반드시 성립하는 것은?",
      "Riemann–Lebesgue 보조정리를 적용한다.",
      "\\(\\widehat f(n)\\to0\\) as \\(|n|\\to\\infty\\)",
      "\\(\\sum_n|\\widehat f(n)|<\\infty\\)",
      "\\(\\widehat f(n)=0\\) for all \\(n<0\\)",
      "\\(\\widehat f(n)\\in\\mathbb R\\) for all \\(n\\)"
    ],
    "en": [
      "Let \\(f\\in L^1\\) on \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure. Which must hold for \\(\\widehat f(n)=\\int f(x)e^{-inx}\\,dx/(2\\pi)\\)?",
      "Apply the Riemann–Lebesgue lemma.",
      "\\(\\widehat f(n)\\to0\\) as \\(|n|\\to\\infty\\)",
      "\\(\\sum_n|\\widehat f(n)|<\\infty\\)",
      "\\(\\widehat f(n)=0\\) for all \\(n<0\\)",
      "\\(\\widehat f(n)\\in\\mathbb R\\) for all \\(n\\)"
    ]
  },
  "fo03.grafakos.ch04.q05": {
    "source": [
      "정규화 측도의 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 연속 함수의 Fejér 평균은 원래 함수에 균등 수렴한다.",
      "Fejér 핵은 양의 근사 항등원이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, the Fejér means of every continuous function converge uniformly to that function.",
      "The Fejér kernels form a positive approximate identity.",
      "True",
      "False"
    ]
  },
  "fo03.grafakos.ch04.q06": {
    "source": [
      "정규화된 측도를 쓰는 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f\\in L^1\\)이고 모든 정수 \\(n\\)에 대해 \\(\\widehat f(n)=(-1)^n\\widehat f(-n)\\)이다. 반드시 성립하는 것은?",
      "\\(h(x)=f(\\pi-x)\\)로 두고 치환하면 \\(\\widehat h(n)=(-1)^n\\widehat f(-n)\\)이다. 따라서 Fourier 계수의 유일성으로 \\(h=f\\)가 거의 어디서나 성립한다.",
      "\\(f(x)=f(x+\\pi)\\)가 거의 어디서나 성립한다",
      "\\(f(x)=f(-x)\\)가 거의 어디서나 성립한다",
      "\\(f(x)=f(\\pi-x)\\)가 거의 어디서나 성립한다",
      "\\(f\\)는 거의 어디서나 실숫값이다"
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, suppose \\(f\\in L^1\\) and \\(\\widehat f(n)=(-1)^n\\widehat f(-n)\\) for every integer \\(n\\). What must hold?",
      "For \\(h(x)=f(\\pi-x)\\), a change of variables gives \\(\\widehat h(n)=(-1)^n\\widehat f(-n)\\). Thus Fourier uniqueness gives \\(h=f\\) almost everywhere.",
      "\\(f(x)=f(x+\\pi)\\) almost everywhere",
      "\\(f(x)=f(-x)\\) almost everywhere",
      "\\(f(x)=f(\\pi-x)\\) almost everywhere",
      "\\(f\\) is real-valued almost everywhere"
    ]
  },
  "fo03.grafakos.ch04.q07": {
    "source": [
      "정규화된 측도를 쓰는 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f(x)=Ae^{ix}+Be^{-2ix}+Ce^{4ix}\\)라 하자. \\(S_k\\)는 \\(|n|\\le k\\)인 모드를 남기며 \\(\\sigma_3=(S_0+S_1+S_2)/3\\)이다. \\(S_2f(0)=5\\), \\(\\sigma_3f(0)=3\\), \\(f(\\pi)=0\\)이면 \\(\\|f\\|_2^2\\)는? 답은 정수로 입력하라.",
      "첫 두 조건은 \\(A+B=5\\), \\(2A+B=9\\)이므로 \\(A=4,B=1\\)이다. 마지막 조건 \\(-A+B+C=0\\)에서 \\(C=3\\)을 얻고, Parseval 항등식으로 \\(16+1+9=26\\)이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, let \\(f(x)=Ae^{ix}+Be^{-2ix}+Ce^{4ix}\\). Let \\(S_k\\) retain the modes \\(|n|\\le k\\), and set \\(\\sigma_3=(S_0+S_1+S_2)/3\\). If \\(S_2f(0)=5\\), \\(\\sigma_3f(0)=3\\), and \\(f(\\pi)=0\\), what is \\(\\|f\\|_2^2\\)? Enter an integer.",
      "The first two constraints give \\(A+B=5\\) and \\(2A+B=9\\), so \\(A=4,B=1\\). The last gives \\(-A+B+C=0\\), hence \\(C=3\\); Parseval gives \\(16+1+9=26\\)."
    ]
  },
  "fo03.grafakos.ch04.q08": {
    "source": [
      "정규화 측도의 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f\\in L^1\\)의 Fourier 계수가 절대합 가능하다. 가장 강한 필연적 결론은?",
      "Weierstrass 판정법으로 급수가 연속 함수에 균등 수렴하고 Fourier 유일성으로 그 함수는 원래 함수와 거의 어디서나 같다. 미분 가능성은 보장되지 않는다.",
      "원래 함수가 모든 점에서 연속이다.",
      "연속 대표원이 존재한다.",
      "연속 미분 가능한 대표원이 존재한다.",
      "삼각다항식이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, the Fourier coefficients of \\(f\\in L^1\\) are absolutely summable. Which is the strongest necessary conclusion?",
      "The Weierstrass test gives uniform convergence to a continuous function, which equals the original function almost everywhere by Fourier uniqueness. Differentiability is not guaranteed.",
      "The original function is continuous at every point.",
      "It has a continuous representative.",
      "It has a continuously differentiable representative.",
      "It is a trigonometric polynomial."
    ]
  },
  "fo03.grafakos.ch04.q09": {
    "source": [
      "정규화 측도의 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(f(x)=1+2e^{ix}+3e^{-2ix}\\)이고 \\(g=f*f\\)이다. 합성곱은 정규화 측도로 정의한다. \\(\\|g\\|_2^2\\)는? 답은 정수로 입력하라.",
      "합성곱의 계수는 원래 계수의 제곱이다. Parseval로 \\(1+16+81=98\\)이다."
    ],
    "en": [
      "On \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\) with normalized measure, let \\(f(x)=1+2e^{ix}+3e^{-2ix}\\) and \\(g=f*f\\), with convolution defined using normalized measure. Find \\(\\|g\\|_2^2\\). Enter an integer.",
      "Convolution squares the coefficients. Parseval gives \\(1+16+81=98\\)."
    ]
  },
  "fo03.grafakos.ch06.q01": {
    "source": [
      "실선에서 Fourier 변환을 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. Schwartz 함수의 평행이동 \\(f(x-2)\\)에 대응하는 승수는?",
      "변수 치환으로 음의 부호를 갖는 위상 인자가 나온다.",
      "\\(e^{4\\pi i\\xi}\\)",
      "\\(2\\xi\\)",
      "\\(e^{-2\\pi i\\xi}\\)",
      "\\(e^{-4\\pi i\\xi}\\)"
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). Which multiplier corresponds to translation \\(f(x-2)\\) of a Schwartz function?",
      "A change of variables gives the phase factor with a negative sign.",
      "\\(e^{4\\pi i\\xi}\\)",
      "\\(2\\xi\\)",
      "\\(e^{-2\\pi i\\xi}\\)",
      "\\(e^{-4\\pi i\\xi}\\)"
    ]
  },
  "fo03.grafakos.ch06.q02": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)이다. 유계 가측 승수 \\(m\\)의 \\(L^2\\) 연산자 노름은?",
      "Plancherel 정리와 본질적 상한에 가까운 집합에 지지된 Fourier 변환을 사용한다.",
      "\\(\\|m\\|_\\infty\\)",
      "\\(\\|m\\|_1\\)",
      "\\(\\|m\\|_2\\)",
      "\\(|m(0)|\\)"
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). What is the \\(L^2\\) operator norm of a bounded measurable multiplier \\(m\\)?",
      "Use Plancherel and Fourier transforms supported on sets where the modulus approaches its essential supremum.",
      "\\(\\|m\\|_\\infty\\)",
      "\\(\\|m\\|_1\\)",
      "\\(\\|m\\|_2\\)",
      "\\(|m(0)|\\)"
    ]
  },
  "fo03.grafakos.ch06.q03": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)이다. \\(P_j\\)는 \\(2^j\\le|\\xi|<2^{j+1}\\)의 지시함수 승수이며 \\(j\\in\\mathbb Z\\)이다. \\(f\\in L^2\\)이고 \\(\\|f\\|_2=5\\)일 때 \\(\\sum_j\\|P_jf\\|_2^2\\)는? 답은 정수로 입력하라.",
      "띠들이 영측도 집합을 제외하고 분할하므로 Plancherel로 \\(25\\)이다."
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). Let \\(P_j\\) be the indicator multiplier of \\(2^j\\le|\\xi|<2^{j+1}\\), for \\(j\\in\\mathbb Z\\). If \\(f\\in L^2\\) and \\(\\|f\\|_2=5\\), find \\(\\sum_j\\|P_jf\\|_2^2\\). Enter an integer.",
      "The bands partition frequency space up to a null set, so Plancherel gives \\(25\\)."
    ]
  },
  "fo03.grafakos.ch06.q04": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)이다. \\(K\\in L^1\\)일 때 \\(Tf=K*f\\)의 모든 \\(1\\le p\\le\\infty\\)에 공통인 노름 상계는?",
      "Young 합성곱 부등식을 적용한다.",
      "\\(|K(0)|\\)",
      "\\(\\|K\\|_2\\)",
      "\\(\\|K\\|_1\\)",
      "\\(0\\)"
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). For \\(K\\in L^1\\), which bound for the operator norm of \\(Tf=K*f\\) holds for every \\(1\\le p\\le\\infty\\)?",
      "Apply Young’s convolution inequality.",
      "\\(|K(0)|\\)",
      "\\(\\|K\\|_2\\)",
      "\\(\\|K\\|_1\\)",
      "\\(0\\)"
    ]
  },
  "fo03.grafakos.ch06.q05": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)를 사용한다. 유계 가측 승수의 값을 한 점에서만 바꾸면 \\(L^2\\) 승수 연산자가 바뀐다.",
      "한 점은 영측도이므로 Plancherel 표현에서 연산자는 동일하다.",
      "참",
      "거짓"
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). Changing a bounded measurable multiplier at just one point changes its \\(L^2\\) multiplier operator.",
      "A singleton has measure zero, so the operators agree in the Plancherel representation.",
      "True",
      "False"
    ]
  },
  "fo03.grafakos.ch06.q06": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)이다. \\(m(\\xi)=\\sin(\\log|\\xi|)\\) for \\(\\xi\\ne0\\), \\(m(0)=0\\)이다. 일차원 Mikhlin 정리로 보장되는 범위는?",
      "\\(|m|\\le1\\)이고 \\(|\\xi m'(\\xi)|\\le1\\)이다. 원점에서의 연속성은 필요하지 않으며 강한 끝점 유계성은 이 정리로 보장되지 않는다.",
      "\\(p=2\\) only",
      "\\(1<p<\\infty\\)",
      "\\(1\\le p\\le\\infty\\)",
      "\\(0<p<1\\)"
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). Let \\(m(\\xi)=\\sin(\\log|\\xi|)\\) for \\(\\xi\\ne0\\), with \\(m(0)=0\\). Which range is guaranteed by the one-dimensional Mikhlin theorem?",
      "Both \\(|m|\\le1\\) and \\(|\\xi m'(\\xi)|\\le1\\) hold. Continuity at zero is unnecessary, and strong endpoint boundedness is not guaranteed by this theorem.",
      "\\(p=2\\) only",
      "\\(1<p<\\infty\\)",
      "\\(1\\le p\\le\\infty\\)",
      "\\(0<p<1\\)"
    ]
  },
  "fo03.grafakos.ch06.q07": {
    "source": [
      "실직선에서 Fourier 변환에 지수 \\(-2\\pi ix\\xi\\)를 사용한다. \\(P_j\\)는 \\(2^j\\le|\\xi|<2^{j+2}\\)의 지시함수 승수이며 \\(Q_j=P_j-P_{j+1}/2\\)로 둔다. \\(\\|f\\|_2^2=14\\)일 때 \\(\\int_{\\mathbb R}\\sum_{j\\in\\mathbb Z}|Q_jf(x)|^2\\,dx\\)는? 답은 정수로 입력하라.",
      "\\(2^k\\le|\\xi|<2^{k+1}\\)에서 \\(P_j\\)의 승수는 \\(j=k-1,k\\)에서만 1이다. 따라서 \\(Q_j\\)의 0이 아닌 값은 \\(j=k-2,k-1,k\\)에서 각각 \\(-1/2,1/2,1\\)이고, 제곱합은 \\(3/2\\)이다. Tonelli와 Plancherel을 적용하면 \\(21\\)을 얻는다."
    ],
    "en": [
      "On the real line use Fourier exponent \\(-2\\pi ix\\xi\\). Let \\(P_j\\) be the indicator multiplier of \\(2^j\\le|\\xi|<2^{j+2}\\), and set \\(Q_j=P_j-P_{j+1}/2\\). If \\(\\|f\\|_2^2=14\\), what is \\(\\int_{\\mathbb R}\\sum_{j\\in\\mathbb Z}|Q_jf(x)|^2\\,dx\\)? Enter an integer.",
      "For \\(2^k\\le|\\xi|<2^{k+1}\\), the multipliers of \\(P_j\\) are one only at \\(j=k-1,k\\). Thus the nonzero values for \\(Q_j\\) at \\(j=k-2,k-1,k\\) are \\(-1/2,1/2,1\\), respectively, with squared sum \\(3/2\\). Tonelli and Plancherel yield \\(21\\)."
    ]
  },
  "fo03.grafakos.ch06.q08": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)이다. 매끄러운 동차 dyadic 분할 \\(\\sum_{j\\in\\mathbb Z}\\psi(2^{-j}\\xi)=1\\) for \\(\\xi\\ne0\\)에서 \\(\\psi\\)는 원점에서 떨어진 콤팩트 지지를 갖는다. Schwartz 함수에 대한 표준 Littlewood–Paley 양방향 제곱함수 노름 동치의 범위는?",
      "매끄러운 띠 분할에 대한 표준 정리는 열린 범위에서 성립한다. 강한 L1 및 L∞ 끝점까지 일반적으로 확장되지 않는다.",
      "\\(0<p\\le1\\)",
      "\\(p=1\\)",
      "\\(p=\\infty\\)",
      "\\(1<p<\\infty\\)"
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). Consider a smooth homogeneous dyadic partition \\(\\sum_{j\\in\\mathbb Z}\\psi(2^{-j}\\xi)=1\\) for \\(\\xi\\ne0\\), with \\(\\psi\\) compactly supported away from zero. What is the standard range of the two-sided Littlewood–Paley square-function norm equivalence for Schwartz functions?",
      "The standard theorem for smooth band decompositions holds in the open range. It does not generally extend to the strong L1 and L∞ endpoints.",
      "\\(0<p\\le1\\)",
      "\\(p=1\\)",
      "\\(p=\\infty\\)",
      "\\(1<p<\\infty\\)"
    ]
  },
  "fo03.grafakos.ch06.q09": {
    "source": [
      "실선에서 \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\)이다. \\(P\\)와 \\(Q\\)는 각각 \\([1,4]\\), \\([3,6]\\)의 지시함수 승수이다. \\(\\widehat f=2\\mathbf1_{[0,7]}\\)인 \\(L^2\\) 함수에 대해 \\(\\|(P+Q)f\\|_2^2\\)는? 답은 정수로 입력하라.",
      "겹치지 않는 부분의 총 길이는 4이고 겹치는 부분의 길이는 1이다. Plancherel로 \\(4\\cdot4+16\\cdot1=32\\)이다."
    ],
    "en": [
      "On the real line use \\(\\widehat f(\\xi)=\\int f(x)e^{-2\\pi ix\\xi}\\,dx\\). Let \\(P\\) and \\(Q\\) be indicator multipliers of \\([1,4]\\) and \\([3,6]\\), respectively. For the \\(L^2\\) function with \\(\\widehat f=2\\mathbf1_{[0,7]}\\), find \\(\\|(P+Q)f\\|_2^2\\). Enter an integer.",
      "The nonoverlapping part has total length 4 and the overlap has length 1. Plancherel gives \\(4\\cdot4+16\\cdot1=32\\)."
    ]
  }
});
