// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me25.royden.ch06.q01": {
    "source": [
      "\\(f\\in L^1(\\mathbb R)\\)일 때 중심 구간 평균이 \\(f(x)\\)로 수렴하는 점에 대한 보장은?",
      "Lebesgue 미분정리는 거의 모든 점에서의 수렴을 보장한다.",
      "모든 점",
      "거의 모든 점",
      "유리수점만",
      "연속점만"
    ],
    "en": [
      "For \\(f\\in L^1(\\mathbb R)\\), at which points is convergence of centered interval averages to \\(f(x)\\) guaranteed?",
      "The Lebesgue differentiation theorem guarantees convergence almost everywhere.",
      "Every point",
      "Almost every point",
      "Only rational points",
      "Only continuity points"
    ]
  },
  "me25.royden.ch06.q02": {
    "source": [
      "\\(F(x)=\\int_0^x \\mathbf1_{(1,3)}(t)\\,dt\\)이다. \\(F\\)가 미분 불가능한 점의 집합은?",
      "두 경계에서 좌우 기울기가 다르다.",
      "\\(\\varnothing\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{1,3\\}\\)",
      "\\([1,3]\\)"
    ],
    "en": [
      "Let \\(F(x)=\\int_0^x \\mathbf1_{(1,3)}(t)\\,dt\\). Where is \\(F\\) not differentiable?",
      "The one-sided slopes differ at both endpoints.",
      "\\(\\varnothing\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{1,3\\}\\)",
      "\\([1,3]\\)"
    ]
  },
  "me25.royden.ch06.q03": {
    "source": [
      "\\(F(x)=\\int_0^x(2t+1)\\,dt\\)일 때 \\(F^{\\prime}(4)\\)를 구하라. 답은 정수로 입력하라.",
      "피적분함수가 연속이므로 \\(F^{\\prime}(4)=9\\)."
    ],
    "en": [
      "Find \\(F^{\\prime}(4)\\) for \\(F(x)=\\int_0^x(2t+1)\\,dt\\). Enter an integer.",
      "The integrand is continuous, so \\(F^{\\prime}(4)=9\\)."
    ]
  },
  "me25.royden.ch06.q04": {
    "source": [
      "\\(f(x)=|x-2|\\)의 \\([0,5]\\)에서의 전변동을 구하라. 답은 정수로 입력하라.",
      "감소량 2와 증가량 3을 더하면 \\(5\\)이다."
    ],
    "en": [
      "Find the total variation of \\(f(x)=|x-2|\\) on \\([0,5]\\). Enter an integer.",
      "Add the decrease of 2 and the increase of 3 to obtain \\(5\\)."
    ]
  },
  "me25.royden.ch06.q05": {
    "source": [
      "\\([0,1]\\)에서 절대연속인 함수는 유계변동 함수이다.",
      "절대연속 함수의 전변동은 \\(\\int_0^1|f\\prime|\\)와 같다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every absolutely continuous function on \\([0,1]\\) has bounded variation.",
      "The total variation of an absolutely continuous function equals \\(\\int_0^1|f\\prime|\\).",
      "True",
      "False"
    ]
  },
  "me25.royden.ch06.q06": {
    "source": [
      "연속이고 단조증가하는 \\(F:[0,1]\\to\\mathbb R\\)가 \\(F^{\\prime}=0\\) a.e.를 만족한다. 반드시 성립하는 것은?",
      "단조성은 유계변동을 보장하지만 Cantor 함수는 상수성과 절대연속성의 반례이다.",
      "상수이다",
      "절대연속이다",
      "모든 점에서 미분 가능하다",
      "유계변동이다"
    ],
    "en": [
      "A continuous nondecreasing \\(F:[0,1]\\to\\mathbb R\\) satisfies \\(F^{\\prime}=0\\) a.e. What must hold?",
      "Monotonicity implies bounded variation, but the Cantor function is a counterexample to constancy and absolute continuity.",
      "It is constant",
      "It is absolutely continuous",
      "It is differentiable everywhere",
      "It has bounded variation"
    ]
  },
  "me25.royden.ch06.q07": {
    "source": [
      "가측집합 \\(E,F\\subset\\mathbb R\\)에 대해 \\(x\\)에서 \\(E\\)의 밀도는 1, \\(F\\)의 밀도는 \\(1/3\\)이다. \\(E\\triangle F\\)의 \\(x\\)에서의 밀도는?",
      "\\((E\\triangle F)\\triangle F^c=E^c\\)이고 \\(E^c\\)의 밀도가 0이다. 따라서 \\(E\\triangle F\\)와 \\(F^c\\)의 밀도는 모두 \\(2/3\\)이다.",
      "0",
      "\\(1/3\\)",
      "\\(2/3\\)",
      "1"
    ],
    "en": [
      "Measurable sets \\(E,F\\subset\\mathbb R\\) have densities \\(1\\) and \\(1/3\\) at \\(x\\), respectively. What is the density of \\(E\\triangle F\\) at \\(x\\)?",
      "The symmetric difference of \\(E\\triangle F\\) and \\(F^c\\) is \\(E^c\\), which has density zero. Thus \\(E\\triangle F\\) has the same density \\(2/3\\) as \\(F^c\\).",
      "0",
      "\\(1/3\\)",
      "\\(2/3\\)",
      "1"
    ]
  },
  "me25.royden.ch06.q08": {
    "source": [
      "\\(F_n(x)=\\min(nx,1)\\) on \\([0,1]\\)이다. 도함수의 a.e. 극한과 적분에 관한 옳은 설명은?",
      "도함수는 \\((0,1/n)\\)에서 \\(n\\), 나머지에서 a.e. 0이다. 적분은 1이지만 a.e. 극한은 0이다.",
      "도함수는 a.e. 1로 수렴한다",
      "도함수 적분은 1이고 극한 함수의 적분은 0이다",
      "도함수는 L1에서 0으로 수렴한다",
      "적분 가능한 공통 지배함수가 존재한다"
    ],
    "en": [
      "Let \\(F_n(x)=\\min(nx,1)\\) on \\([0,1]\\). Which statement about the a.e. limit and integrals of the derivatives is correct?",
      "The derivative is \\(n\\) on \\((0,1/n)\\) and zero a.e. elsewhere. Its integral is 1, but its a.e. limit is zero.",
      "The derivatives converge to 1 a.e.",
      "The derivative integrals are 1 and the integral of their limit is 0",
      "The derivatives converge to zero in L1",
      "An integrable common dominating function exists"
    ]
  },
  "me25.royden.ch06.q09": {
    "source": [
      "표준 Cantor 함수 \\(C\\)에 대해 \\(F(x)=3C(x)-2x\\)이다. \\(F(1)-F(0)-\\int_0^1F^{\\prime}(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
      "끝점 차이는 1이고 도함수는 a.e. \\(-2\\)이므로 차이는 3이다."
    ],
    "en": [
      "For the standard Cantor function \\(C\\), let \\(F(x)=3C(x)-2x\\). Find \\(F(1)-F(0)-\\int_0^1F^{\\prime}(x)\\,dx\\). Enter an integer.",
      "The endpoint increment is 1 and the derivative is \\(-2\\) a.e., giving 3."
    ]
  },
  "me25.royden.ch21.q01": {
    "source": [
      "유한 Borel 측도 \\(\\mu\\)의 외정칙성을 나타내는 식은? \\(E\\)는 Borel 집합이다.",
      "외정칙성은 열린 상위집합의 측도의 하한으로 정의된다.",
      "\\(\\mu(E)=\\sup_{U\\supset E}\\mu(U)\\)",
      "\\(\\mu(E)=\\mu(\\overline E)\\)",
      "\\(\\mu(E)=\\inf_{U\\supset E,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\mu(E)=\\mu(\\operatorname{int}E)\\)"
    ],
    "en": [
      "Which formula expresses outer regularity of a finite Borel measure \\(\\mu\\), for a Borel set \\(E\\)?",
      "Outer regularity is defined by the infimum of measures of open supersets.",
      "\\(\\mu(E)=\\sup_{U\\supset E}\\mu(U)\\)",
      "\\(\\mu(E)=\\mu(\\overline E)\\)",
      "\\(\\mu(E)=\\inf_{U\\supset E,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\mu(E)=\\mu(\\operatorname{int}E)\\)"
    ]
  },
  "me25.royden.ch21.q02": {
    "source": [
      "\\(\\mathbb R\\) 위 측도 \\(\\delta_2+4\\delta_5\\)의 지지는?",
      "두 원자점의 모든 열린 근방은 양의 측도를 갖고 다른 점은 영측 근방을 갖는다.",
      "\\(\\{2,5\\}\\)",
      "\\([2,5]\\)",
      "\\(\\{5\\}\\)",
      "\\(\\mathbb R\\)"
    ],
    "en": [
      "What is the support of \\(\\delta_2+4\\delta_5\\) on \\(\\mathbb R\\)?",
      "Every open neighborhood of either atom has positive measure; other points have null neighborhoods.",
      "\\(\\{2,5\\}\\)",
      "\\([2,5]\\)",
      "\\(\\{5\\}\\)",
      "\\(\\mathbb R\\)"
    ]
  },
  "me25.royden.ch21.q03": {
    "source": [
      "\\(\\mu=2\\delta_0+7\\delta_1+3\\delta_2\\)일 때 \\(\\inf_{U\\supset[0,1],\\ U\\text{ open}}\\mu(U)\\)를 구하라. 답은 정수로 입력하라.",
      "0과 1은 반드시 포함하고 2는 제외할 수 있으므로 \\(2+7=9\\)이다."
    ],
    "en": [
      "For \\(\\mu=2\\delta_0+7\\delta_1+3\\delta_2\\), find \\(\\inf_{U\\supset[0,1],\\ U\\text{ open}}\\mu(U)\\). Enter an integer.",
      "Every such set contains 0 and 1, and 2 can be excluded, giving \\(2+7=9\\)."
    ]
  },
  "me25.royden.ch21.q04": {
    "source": [
      "\\(X=\\{1,2,3,4\\}\\)에 이산 위상과 계수 측도를 준다. 측도가 2인 콤팩트 부분집합의 개수는? 답은 정수로 입력하라.",
      "모든 부분집합이 콤팩트이므로 \\(\\binom42=6\\)이다."
    ],
    "en": [
      "Equip \\(X=\\{1,2,3,4\\}\\) with the discrete topology and counting measure. How many compact subsets have measure 2? Enter an integer.",
      "Every subset is compact, so the count is \\(\\binom42=6\\)."
    ]
  },
  "me25.royden.ch21.q05": {
    "source": [
      "실수선 위 Lebesgue 측도에서 영측 Borel 집합의 폐포는 항상 영측이다.",
      "\\(\\mathbb Q\\)는 영측이지만 폐포는 실수선 전체이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The closure of a Lebesgue-null Borel subset of the real line is always null.",
      "\\(\\mathbb Q\\) is null, but its closure is the entire real line.",
      "True",
      "False"
    ]
  },
  "me25.royden.ch21.q06": {
    "source": [
      "비가산 집합 \\(X\\)에 이산 위상을 주고 모든 부분집합에 계수 측도를 준다. 옳은 것은?",
      "콤팩트 집합은 유한하고 모든 집합은 열려 있다. 무한 집합은 임의로 큰 유한 부분집합을 가지므로 내정칙성도 성립한다.",
      "국소 유한하지 않다",
      "시그마 유한하다",
      "콤팩트 집합에서 유한하고 내외정칙이다",
      "모든 열린 집합의 측도가 유한하다"
    ],
    "en": [
      "Give an uncountable set \\(X\\) the discrete topology and equip all subsets with counting measure. Which statement is true?",
      "Compact sets are finite and every set is open. Infinite sets have arbitrarily large finite subsets, so inner regularity also holds.",
      "It is not locally finite",
      "It is sigma-finite",
      "It is finite on compact sets and both inner and outer regular",
      "Every open set has finite measure"
    ]
  },
  "me25.royden.ch21.q07": {
    "source": [
      "비가산 집합 \\(X\\)에 여가산 위상을 주고, 가산 Borel 집합의 측도를 0, 여가산 Borel 집합의 측도를 1이라 하자. 이 측도에 대해 옳은 것은?",
      "비어 있지 않은 열린집합은 모두 측도 1이다. 무한 집합에는 가산 무한 부분집합이 닫힌 이산 부분공간으로 들어 있으므로 콤팩트 집합은 모두 유한하다. 따라서 \\(X\\)를 콤팩트 집합으로 내부 근사하면 질량 1에 도달할 수 없다.",
      "지지가 공집합이다",
      "지지는 전체이고 콤팩트 집합에 의한 내부 정칙성은 실패한다",
      "모든 한 점 집합은 질량 1이다",
      "무한 콤팩트 집합에만 질량이 있다"
    ],
    "en": [
      "Give an uncountable set \\(X\\) the cocountable topology and assign mass zero to countable Borel sets and mass one to cocountable Borel sets. Which statement is correct?",
      "Every nonempty open set has mass one. Every infinite subset has a countably infinite closed discrete subspace, so compact subsets are finite. Consequently compact subsets cannot approximate the mass of \\(X\\) from below.",
      "The support is empty",
      "The support is all of \\(X\\), but inner regularity by compact sets fails",
      "Every singleton has mass one",
      "Only infinite compact sets have positive mass"
    ]
  },
  "me25.royden.ch21.q08": {
    "source": [
      "\\([0,1]\\)에서 \\(\\mu_n=\\delta_{1/n}\\)이다. 연속함수에 대한 적분 수렴으로 정의한 약수렴과 집합별 수렴에 관해 옳은 것은?",
      "연속함수 값은 \\(f(1/n)\\to f(0)\\)이지만 \\(\\mu_n(\\{0\\})=0\\)이고 \\(\\delta_0(\\{0\\})=1\\)이다.",
      "약극한이 없다",
      "모든 Borel 집합에서 극한 측도로 수렴한다",
      "약극한은 Lebesgue 측도이다",
      "약극한은 \\(\\delta_0\\)이지만 집합별 수렴은 성립하지 않는다"
    ],
    "en": [
      "On \\([0,1]\\), let \\(\\mu_n=\\delta_{1/n}\\). Which statement about weak convergence (tested against continuous functions) and setwise convergence is correct?",
      "Continuity gives \\(f(1/n)\\to f(0)\\), but \\(\\mu_n(\\{0\\})=0\\) while \\(\\delta_0(\\{0\\})=1\\).",
      "There is no weak limit",
      "Convergence to the limit measure holds on every Borel set",
      "The weak limit is Lebesgue measure",
      "The weak limit is \\(\\delta_0\\), but setwise convergence fails"
    ]
  },
  "me25.royden.ch21.q09": {
    "source": [
      "\\([0,1]\\)의 서로 다른 모든 유리수를 \\((q_n)_{n\\ge1}\\)로 열거하고 \\(\\mu=\\sum_{n\\ge1}2^{-n}\\delta_{q_n}\\)로 둔다. 지지의 Lebesgue 측도와 원자 집합의 Lebesgue 측도의 차를 구하라. 답은 정수로 입력하라.",
      "유리수의 조밀성으로 지지는 전체 구간이고 원자 집합은 가산이므로 차는 1이다."
    ],
    "en": [
      "Enumerate all distinct rationals in \\([0,1]\\) as \\((q_n)_{n\\ge1}\\) and let \\(\\mu=\\sum_{n\\ge1}2^{-n}\\delta_{q_n}\\). Find the Lebesgue measure of the support minus the Lebesgue measure of the set of atoms. Enter an integer.",
      "Density of the rationals makes the support the entire interval, whereas the atoms form a countable set, giving 1."
    ]
  }
});
