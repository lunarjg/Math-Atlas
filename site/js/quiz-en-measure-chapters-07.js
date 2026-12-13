// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "m07.rca.ch02.q01": {
    "source": [
      "실수선에서 유한 정칙 Borel 측도 \\(\\mu\\)와 Borel 집합 \\(E\\)가 주어졌다. 외정칙성을 나타내는 식은?",
      "외정칙성은 집합을 포함하는 열린집합의 측도 하한으로 정의된다.",
      "\\(\\sup_{U\\subset E,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\inf_{E\\subset U,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\inf_{K\\subset E,\\ K\\text{ compact}}\\mu(K)\\)",
      "\\(\\mu(\\overline E)\\)"
    ],
    "en": [
      "Let \\(\\mu\\) be a finite regular Borel measure on the real line and \\(E\\) a Borel set. Which formula expresses outer regularity?",
      "Outer regularity is defined by the infimum of the measures of open supersets.",
      "\\(\\sup_{U\\subset E,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\inf_{E\\subset U,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\inf_{K\\subset E,\\ K\\text{ compact}}\\mu(K)\\)",
      "\\(\\mu(\\overline E)\\)"
    ]
  },
  "m07.rca.ch02.q02": {
    "source": [
      "\\(\\mu=2\\delta_0+5\\delta_2\\)일 때 \\(\\mu([-1,2])\\)를 구하라. (정수 입력)",
      "두 원자가 모두 닫힌 구간에 포함되므로 \\(2+5=7\\)이다."
    ],
    "en": [
      "For \\(\\mu=2\\delta_0+5\\delta_2\\), find \\(\\mu([-1,2])\\). (Enter an integer.)",
      "Both atoms lie in the closed interval, so \\(2+5=7\\)."
    ]
  },
  "m07.rca.ch02.q03": {
    "source": [
      "\\(C_c(\\mathbb R)\\) 위의 선형 범함수 중 양의 범함수는?",
      "비음수 함수의 구간 적분은 비음수이다. 나머지는 적절한 비음수 범프 함수에서 음수가 된다.",
      "\\(f(0)-f(1)\\)",
      "\\(-f(0)\\)",
      "\\(\\int_0^1 f(x)\\,dx\\)",
      "\\(f(1)-2f(0)\\)"
    ],
    "en": [
      "Which linear functional on \\(C_c(\\mathbb R)\\) is positive?",
      "The integral of a nonnegative function over an interval is nonnegative. Each other functional is negative on a suitable nonnegative bump function.",
      "\\(f(0)-f(1)\\)",
      "\\(-f(0)\\)",
      "\\(\\int_0^1 f(x)\\,dx\\)",
      "\\(f(1)-2f(0)\\)"
    ]
  },
  "m07.rca.ch02.q04": {
    "source": [
      "\\(L(f)=\\int_0^2 2f(x)\\,dx\\)를 표현하는 정칙 Borel 측도의 전체 질량은? (정수 입력)",
      "표현 측도는 구간에 제한된 Lebesgue 측도의 두 배이므로 질량은 \\(2\\cdot2=4\\)이다."
    ],
    "en": [
      "What is the total mass of the regular Borel measure representing \\(L(f)=\\int_0^2 2f(x)\\,dx\\)? (Enter an integer.)",
      "The representing measure is twice Lebesgue measure restricted to the interval, so its mass is \\(2\\cdot2=4\\)."
    ]
  },
  "m07.rca.ch02.q05": {
    "source": [
      "Lebesgue 측도에서 유계 Borel 집합의 측도는 항상 그 폐포의 측도와 같다.",
      "\\(\\mathbb Q\\cap[0,1]\\)은 측도 0이지만 폐포는 측도 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every bounded Borel set has the same Lebesgue measure as its closure.",
      "\\(\\mathbb Q\\cap[0,1]\\) has measure zero, but its closure has measure one.",
      "True",
      "False"
    ]
  },
  "m07.rca.ch02.q06": {
    "source": [
      "실수선의 두 국소유한 정칙 Borel 측도가 모든 비음수 \\(f\\in C_c(\\mathbb R)\\)에 대해 같은 적분값을 갖는다. 반드시 성립하는 것은?",
      "실수 함수의 양·음 부분과 복소 함수의 실·허수 부분으로 모든 시험함수에서 일치한다. Riesz 표현의 유일성으로 측도가 같다.",
      "전체 질량만 같다.",
      "원자에서만 같다.",
      "열린집합에서는 다를 수 있다.",
      "모든 Borel 집합에서 같다."
    ],
    "en": [
      "Two locally finite regular Borel measures on the real line agree on integrals of all nonnegative \\(f\\in C_c(\\mathbb R)\\). What must hold?",
      "Positive and negative parts, followed by real and imaginary parts, give agreement on all test functions. Uniqueness in the Riesz representation theorem gives equality of the measures.",
      "Only their total masses agree.",
      "They agree only on atoms.",
      "They may differ on open sets.",
      "They agree on every Borel set."
    ]
  },
  "m07.rca.ch02.q07": {
    "source": [
      "실수선의 유한 정칙 Borel 측도에서 \\(\\mu(E)=3\\)인 Borel 집합이 있다. 반드시 가능한 것은?",
      "내정칙성과 외정칙성으로 각각 오차를 1/2 미만으로 선택하면 차집합의 측도는 1 미만이다.",
      "콤팩트 \\(K\\subset E\\subset U\\) (열린 \\(U\\))로 \\(\\mu(U\\setminus K)<1\\)",
      "열린 \\(U=E\\)",
      "콤팩트 \\(K=E\\)",
      "\\(\\mu(\\partial E)=0\\)"
    ],
    "en": [
      "For a finite regular Borel measure on the real line, a Borel set satisfies \\(\\mu(E)=3\\). Which is necessarily possible?",
      "Inner and outer regularity allow each error to be less than 1/2, giving a difference of measure less than 1.",
      "Compact \\(K\\subset E\\subset U\\) (open \\(U\\)) with \\(\\mu(U\\setminus K)<1\\)",
      "An open set \\(U=E\\)",
      "A compact set \\(K=E\\)",
      "\\(\\mu(\\partial E)=0\\)"
    ]
  },
  "m07.rca.ch02.q08": {
    "source": [
      "양의 정칙 Borel 측도 \\(\\mu\\)가 \\([0,2]\\)에 지지되고 \\(\\int x\\,d\\mu=6\\), \\(\\int x^2\\,d\\mu=6\\), \\(\\int 1\\,d\\mu=6\\)이다. \\(\\mu(\\{1\\})\\)은? (정수 입력)",
      "\\(\\int(x-1)^2d\\mu=0\\)이므로 비음수 피적분함수는 거의 어디서나 0이다. 따라서 모든 질량 6이 1에 집중된다."
    ],
    "en": [
      "A positive regular Borel measure \\(\\mu\\) is supported on \\([0,2]\\), with \\(\\int x\\,d\\mu=6\\), \\(\\int x^2\\,d\\mu=6\\), and \\(\\int 1\\,d\\mu=6\\). Find \\(\\mu(\\{1\\})\\). (Enter an integer.)",
      "\\(\\int(x-1)^2d\\mu=0\\), so the nonnegative integrand vanishes almost everywhere. All mass 6 is therefore concentrated at 1."
    ]
  },
  "m07.rca.ch02.q09": {
    "source": [
      "\\(C_c(\\mathbb R)\\) 위에서 \\(L(f)=\\int_{\\mathbb R}f(x)\\,dx\\)라 하자. \\(L\\)은 균등노름을 갖는 \\(C_0(\\mathbb R)\\) 위의 유계 선형 범함수로 연장되는가?",
      "\\([-n,n]\\)에서 1이고 균등노름이 1인 음이 아닌 콤팩트 지지 연속함수를 고르면 적분은 적어도 \\(2n\\)이다. 따라서 균등노름에 대한 유계 연장은 불가능하다.",
      "연장된다. 콤팩트 집합마다 적분이 유한하기 때문이다.",
      "연장되지 않는다. 균등노름이 1인 함수들의 적분이 임의로 커질 수 있기 때문이다.",
      "연장된다. \\(C_c(\\mathbb R)\\)가 조밀하면 모든 선형 범함수가 유계 연장을 갖기 때문이다.",
      "연장되지 않는다. 원래 범함수가 양이 아니기 때문이다."
    ],
    "en": [
      "On \\(C_c(\\mathbb R)\\), let \\(L(f)=\\int_{\\mathbb R}f(x)\\,dx\\). Does \\(L\\) extend to a bounded linear functional on \\(C_0(\\mathbb R)\\) with the supremum norm?",
      "Choose nonnegative compactly supported continuous functions of supremum norm 1 that equal 1 on \\([-n,n]\\). Their integrals are at least \\(2n\\), ruling out a bounded extension.",
      "Yes, because the integral is finite on each compact set.",
      "No, because functions of supremum norm 1 can have arbitrarily large integrals.",
      "Yes, because density of \\(C_c(\\mathbb R)\\) makes every linear functional extend boundedly.",
      "No, because the original functional is not positive."
    ]
  },
  "m07.rca.ch06.q01": {
    "source": [
      "\\(\\nu=3\\delta_0-2i\\delta_1\\)의 전체 전변동을 구하라. (정수 입력)",
      "서로 다른 원자의 절댓값을 합하면 \\(3+2=5\\)이다."
    ],
    "en": [
      "Find the total variation of \\(\\nu=3\\delta_0-2i\\delta_1\\) on the whole space. (Enter an integer.)",
      "Sum the absolute values of the distinct atomic weights: \\(3+2=5\\)."
    ]
  },
  "m07.rca.ch06.q02": {
    "source": [
      "\\(d\\nu=i\\,d\\lambda\\)이고 \\(\\lambda\\)는 영이 아닌 유한 양의 측도이다. 극분해 \\(d\\nu=h\\,d|\\nu|\\)에서 \\(h\\)는 전변동에 대해 거의 어디서나 무엇인가?",
      "\\(|i|=1\\)이므로 \\(|\\nu|=\\lambda\\)이고 Radon–Nikodym 도함수는 \\(i\\)이다.",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(-i\\)"
    ],
    "en": [
      "Let \\(d\\nu=i\\,d\\lambda\\), where \\(\\lambda\\) is a nonzero finite positive measure. What is \\(h\\) almost everywhere with respect to total variation in the polar decomposition \\(d\\nu=h\\,d|\\nu|\\)?",
      "Since \\(|i|=1\\), \\(|\\nu|=\\lambda\\), and the Radon–Nikodym derivative is \\(i\\).",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(-i\\)"
    ]
  },
  "m07.rca.ch06.q03": {
    "source": [
      "복소 측도 \\(\\nu\\)와 가측집합 \\(A\\)에 대해 제한 측도 \\(\\nu_A(E)=\\nu(E\\cap A)\\)의 전변동은?",
      "극분해의 밀도에 지시함수를 곱하면 전변동 밀도는 그 절댓값인 지시함수이다.",
      "\\(|\\nu_A|(E)=|\\nu|(E\\cap A)\\)",
      "\\(|\\nu_A|(E)=|\\nu(E)|\\)",
      "\\(|\\nu_A|(E)=|\\nu|(A)\\)",
      "\\(|\\nu_A|(E)=|\\nu|(E\\cup A)\\)"
    ],
    "en": [
      "For a complex measure \\(\\nu\\) and measurable set \\(A\\), what is the variation of the restriction \\(\\nu_A(E)=\\nu(E\\cap A)\\)?",
      "Multiplying the polar density by the indicator gives a variation density equal to the absolute value of that indicator.",
      "\\(|\\nu_A|(E)=|\\nu|(E\\cap A)\\)",
      "\\(|\\nu_A|(E)=|\\nu(E)|\\)",
      "\\(|\\nu_A|(E)=|\\nu|(A)\\)",
      "\\(|\\nu_A|(E)=|\\nu|(E\\cup A)\\)"
    ]
  },
  "m07.rca.ch06.q04": {
    "source": [
      "\\(\\nu=\\delta_0-\\delta_1\\)일 때 \\(\\nu(\\{0,1\\})\\)의 값을 구하라. (정수 입력)",
      "측도의 값은 부호를 포함해 더하므로 \\(1-1=0\\)이다."
    ],
    "en": [
      "For \\(\\nu=\\delta_0-\\delta_1\\), find \\(\\nu(\\{0,1\\})\\). (Enter an integer.)",
      "Measure values are added with their signs, giving \\(1-1=0\\)."
    ]
  },
  "m07.rca.ch06.q05": {
    "source": [
      "복소 측도의 두 극분해 밀도는 전변동 영집합에서 서로 다를 수 있다.",
      "Radon–Nikodym 도함수는 전변동에 관하여 거의 어디서나 유일하다. 영집합에서 단위원 값을 바꾸어도 적분은 같다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two polar densities of a complex measure may differ on a set of zero total variation.",
      "The Radon–Nikodym derivative is unique almost everywhere with respect to total variation. Changing unit-modulus values on a null set leaves integrals unchanged.",
      "True",
      "False"
    ]
  },
  "m07.rca.ch06.q06": {
    "source": [
      "유한 양의 측도 \\(\\lambda\\)와 \\(g\\in L^1(\\lambda)\\)에 대해 \\(d\\nu=g\\,d\\lambda\\)라 하자. \\(d(\\nu-\\overline\\nu)=h\\,d|\\nu-\\overline\\nu|\\)이다. \\(\\operatorname{Im}g\\ne0\\)인 곳에서 거의 모든 점에 대해 \\(h\\)는 무엇인가? 여기서 \\(\\overline\\nu(E)=\\overline{\\nu(E)}\\)이다.",
      "\\(\\nu-\\overline\\nu\\)의 밀도는 \\(2i\\operatorname{Im}g\\), 그 전변동의 밀도는 \\(2|\\operatorname{Im}g|\\)이다. 이 둘을 나누면 답을 얻는다.",
      "\\(g/|g|\\)",
      "\\(i\\)",
      "\\(\\operatorname{sgn}(\\operatorname{Im}g)\\)",
      "\\(i\\operatorname{sgn}(\\operatorname{Im}g)\\)"
    ],
    "en": [
      "Let \\(d\\nu=g\\,d\\lambda\\), where \\(\\lambda\\) is a finite positive measure and \\(g\\in L^1(\\lambda)\\). Write \\(d(\\nu-\\overline\\nu)=h\\,d|\\nu-\\overline\\nu|\\). What is \\(h\\) almost everywhere on \\(\\{\\operatorname{Im}g\\ne0\\}\\)? Here \\(\\overline\\nu(E)=\\overline{\\nu(E)}\\).",
      "The density of \\(\\nu-\\overline\\nu\\) is \\(2i\\operatorname{Im}g\\), and its variation has density \\(2|\\operatorname{Im}g|\\). Their ratio is the polar density.",
      "\\(g/|g|\\)",
      "\\(i\\)",
      "\\(\\operatorname{sgn}(\\operatorname{Im}g)\\)",
      "\\(i\\operatorname{sgn}(\\operatorname{Im}g)\\)"
    ]
  },
  "m07.rca.ch06.q07": {
    "source": [
      "복소 측도 \\(\\nu,\\eta\\)의 전변동이 서로 특이하다. 반드시 성립하는 것은?",
      "서로소 가측 지지집합에 제한하면 합의 전변동은 각각의 전변동과 일치한다. 두 제한을 더하면 원하는 측도 등식이 된다.",
      "\\(\\nu+\\eta=0\\)",
      "\\(|\\nu+\\eta|=|\\nu|+|\\eta|\\)",
      "\\(|\\nu|=|\\eta|\\)",
      "\\(|\\nu+\\eta|=0\\)"
    ],
    "en": [
      "The total variations of complex measures \\(\\nu,\\eta\\) are mutually singular. What must hold?",
      "On disjoint measurable carrying sets, the variation of the sum agrees with the respective variations. Adding the two restrictions gives the measure identity.",
      "\\(\\nu+\\eta=0\\)",
      "\\(|\\nu+\\eta|=|\\nu|+|\\eta|\\)",
      "\\(|\\nu|=|\\eta|\\)",
      "\\(|\\nu+\\eta|=0\\)"
    ]
  },
  "m07.rca.ch06.q08": {
    "source": [
      "\\([0,3]\\) 위에서 \\(d\\nu=(3+4i)\\mathbf1_{[0,2]}\\,dx-3\\mathbf1_{[1,3]}\\,dx\\)이고 \\(\\eta=2\\delta_1\\)이다. \\(|\\nu+\\eta|([0,3])\\)을 정수로 입력하라.",
      "길이 1인 세 구간에서 합쳐진 밀도의 절댓값은 차례로 \\(5,4,3\\)이다. 원자 질량은 이 연속 부분과 서로 특이하므로 \\(2\\)를 더해 \\(14\\)를 얻는다."
    ],
    "en": [
      "On \\([0,3]\\), let \\(d\\nu=(3+4i)\\mathbf1_{[0,2]}\\,dx-3\\mathbf1_{[1,3]}\\,dx\\) and \\(\\eta=2\\delta_1\\). Enter \\(|\\nu+\\eta|([0,3])\\) as an integer.",
      "The combined density has modulus \\(5,4,3\\) on the three unit-length intervals. The atom is singular to the absolutely continuous part, so its mass \\(2\\) gives a total of \\(14\\)."
    ]
  },
  "m07.rca.ch06.q09": {
    "source": [
      "\\(|\\nu+\\eta|=|\\nu|+|\\eta|\\)가 측도 등식으로 성립하지만 두 전변동이 서로 특이하지 않은 예는?",
      "같은 원자에서 양의 실수 방향으로 더하면 상쇄가 없지만 두 전변동은 같은 원자에 집중된다. 다른 선택지는 상쇄가 있거나 서로 특이하다.",
      "\\(\\nu=\\delta_0,\\eta=-\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=i\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=2\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=\\delta_1\\)"
    ],
    "en": [
      "Which example satisfies the measure identity \\(|\\nu+\\eta|=|\\nu|+|\\eta|\\) without mutually singular variations?",
      "Adding positive real weights at the same atom produces no cancellation, yet both variations are concentrated at that atom. The other choices either exhibit cancellation or are mutually singular.",
      "\\(\\nu=\\delta_0,\\eta=-\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=i\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=2\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=\\delta_1\\)"
    ]
  }
});
