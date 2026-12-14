// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me20.bogachev.ch05.q01": {
    "source": [
      "르베그 측도 \\(\\lambda\\)에 대해 \\([0,3]\\)에서 \\(d\\mu=x^2d\\lambda\\)이다. 점 \\(2\\)에서 대칭구간에 대한 측도 미분값은?",
      "밀도가 연속이므로 구간 평균은 \\(2^2=4\\)로 수렴한다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)",
      "\\(8\\)"
    ],
    "en": [
      "Let \\(d\\mu=x^2d\\lambda\\) on \\([0,3]\\), where \\(\\lambda\\) is Lebesgue measure. What is the derivative of the measure at \\(2\\) using symmetric intervals?",
      "Continuity of the density gives the limiting interval average \\(2^2=4\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)",
      "\\(8\\)"
    ]
  },
  "me20.bogachev.ch05.q02": {
    "source": [
      "\\(F(x)=|x|\\)의 거의 모든 점에서의 도함수는?",
      "음의 반직선에서 기울기는 -1, 양의 반직선에서 1이다. 원점은 영집합이다.",
      "\\(\\operatorname{sgn}(x)\\)",
      "\\(|x|\\)",
      "\\(1\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the almost-everywhere derivative of \\(F(x)=|x|\\)?",
      "The slopes are -1 on the negative half-line and 1 on the positive half-line. The origin is a null set.",
      "\\(\\operatorname{sgn}(x)\\)",
      "\\(|x|\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "me20.bogachev.ch05.q03": {
    "source": [
      "\\(F(x)=\\int_0^x(3t^2+2)\\,dt\\)일 때 \\(F'(2)\\)를 구하라. 답은 정수로 입력하라.",
      "적분의 기본정리에 의해 \\(3\\cdot 4+2=14\\)이다."
    ],
    "en": [
      "Find \\(F'(2)\\) for \\(F(x)=\\int_0^x(3t^2+2)\\,dt\\). Enter an integer.",
      "The fundamental theorem of calculus gives \\(3\\cdot4+2=14\\)."
    ]
  },
  "me20.bogachev.ch05.q04": {
    "source": [
      "\\([0,1]\\)에서 칸토어 함수의 거의 모든 점에서의 도함수는?",
      "칸토어 집합의 여집합에서 국소적으로 상수이며 칸토어 집합은 르베그 영집합이다.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(2\\)",
      "존재하지 않음"
    ],
    "en": [
      "What is the almost-everywhere derivative of the Cantor function on \\([0,1]\\)?",
      "It is locally constant off the Cantor set, which has Lebesgue measure zero.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(2\\)",
      "Does not exist"
    ]
  },
  "me20.bogachev.ch05.q05": {
    "source": [
      "\\(F(x)=\\max(0,x-1)+2\\max(0,x-3)\\)이다. \\(\\int_0^4 F'(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
      "절대연속이므로 적분은 \\(F(4)-F(0)=5\\)이다."
    ],
    "en": [
      "Let \\(F(x)=\\max(0,x-1)+2\\max(0,x-3)\\). Find \\(\\int_0^4 F'(x)\\,dx\\). Enter an integer.",
      "Absolute continuity gives \\(F(4)-F(0)=5\\)."
    ]
  },
  "me20.bogachev.ch05.q06": {
    "source": [
      "\\(\\mu=\\lambda|_{[0,1]}+3\\delta_{1/2}\\)의 분포함수 \\(F(x)=\\mu(( -\\infty,x])\\)에 대해 구간 \\([1/4,3/4]\\)에는 어떤 등식이 성립하는가?",
      "해당 구간의 거의 모든 점에서 \\(F^{\\prime}=1\\)이라 적분값은 \\(1/2\\)이다. 그러나 증가량에는 원자 질량 \\(3\\)도 들어가므로 차이는 \\(3\\)이다.",
      "\\(F(3/4)-F(1/4)=1/2\\)",
      "\\(\\int_{1/4}^{3/4}F^{\\prime}(x)\\,dx=7/2\\)",
      "\\(F(3/4)-F(1/4)-\\int_{1/4}^{3/4}F^{\\prime}(x)\\,dx=3\\)",
      "\\(F(3/4)-F(1/4)-\\int_{1/4}^{3/4}F^{\\prime}(x)\\,dx=-3\\)"
    ],
    "en": [
      "Let \\(F(x)=\\mu((-\\infty,x])\\) for \\(\\mu=\\lambda|_{[0,1]}+3\\delta_{1/2}\\). Which equality holds on the interval \\([1/4,3/4]\\)?",
      "The almost-everywhere derivative equals \\(1\\) there, and integrates to \\(1/2\\). The increase also includes the atom of mass \\(3\\), so the difference is \\(3\\).",
      "\\(F(3/4)-F(1/4)=1/2\\)",
      "\\(\\int_{1/4}^{3/4}F^{\\prime}(x)\\,dx=7/2\\)",
      "\\(F(3/4)-F(1/4)-\\int_{1/4}^{3/4}F^{\\prime}(x)\\,dx=3\\)",
      "\\(F(3/4)-F(1/4)-\\int_{1/4}^{3/4}F^{\\prime}(x)\\,dx=-3\\)"
    ]
  },
  "me20.bogachev.ch05.q07": {
    "source": [
      "\\(x\\ne0\\)에서 \\(f(x)=x\\sin(1/x)\\), \\(f(0)=0\\)이다. 원점에서 어떤 성질이 성립하는가?",
      "연속이므로 절댓값 차이의 구간 평균은 0으로 수렴하지만 차분몫은 진동한다.",
      "미분 가능하지만 연속이 아니다",
      "미분 가능하고 르베그 점이 아니다",
      "연속이지만 르베그 점이 아니다",
      "르베그 점이지만 미분 가능하지 않다"
    ],
    "en": [
      "Let \\(f(x)=x\\sin(1/x)\\) for \\(x\\ne0\\), and \\(f(0)=0\\). Which property holds at the origin?",
      "Continuity makes the interval average of the absolute difference tend to zero, but the difference quotient oscillates.",
      "Differentiable but discontinuous",
      "Differentiable but not a Lebesgue point",
      "Continuous but not a Lebesgue point",
      "A Lebesgue point but not differentiable"
    ]
  },
  "me20.bogachev.ch05.q08": {
    "source": [
      "\\(C\\)를 칸토어 함수라 하고 \\(F(x)=(1+x)C(x)+2x\\)를 \\([0,1]\\)에 정의한다. \\(2(F(1)-F(0)-\\int_0^1 F^{\\prime}(x)\\,dx)\\)를 정수로 구하라.",
      "거의 모든 점에서 \\(C^{\\prime}=0\\)이므로 \\(F^{\\prime}=C+2\\)이다. 대칭성 \\(C(1-x)=1-C(x)\\)으로 \\(\\int_0^1 C=1/2\\)이고 전체 증가량은 \\(4\\)이다. 따라서 답은 \\(2(4-5/2)=3\\)이다."
    ],
    "en": [
      "Let \\(C\\) be the Cantor function and define \\(F(x)=(1+x)C(x)+2x\\) on \\([0,1]\\). Enter \\(2(F(1)-F(0)-\\int_0^1 F^{\\prime}(x)\\,dx)\\) as an integer.",
      "Almost everywhere \\(C^{\\prime}=0\\), so \\(F^{\\prime}=C+2\\). Symmetry \\(C(1-x)=1-C(x)\\) gives \\(\\int_0^1 C=1/2\\), while the total increase is \\(4\\). The answer is \\(2(4-5/2)=3\\)."
    ]
  },
  "me20.bogachev.ch05.q09": {
    "source": [
      "연속이고 단조 증가하는 함수 \\(F:[0,1]\\to\\mathbb R\\)는 도함수가 거의 모든 점에서 존재하므로 반드시 절대연속이다.",
      "칸토어 함수는 연속 단조 함수이지만 도함수의 적분은 0이고 전체 증가량은 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A continuous nondecreasing function \\(F:[0,1]\\to\\mathbb R\\) must be absolutely continuous because its derivative exists almost everywhere.",
      "The Cantor function is continuous and nondecreasing, but its derivative integrates to zero while its total increase is 1.",
      "True",
      "False"
    ]
  },
  "me20.bogachev.ch07.q01": {
    "source": [
      "실수축의 통상 위상에서 \\(\\delta_2\\)의 지지집합은?",
      "점 \\(2\\)의 모든 열린 근방은 질량 \\(1\\)을 가진다. 다른 점에는 \\(2\\)를 피하는 열린 근방이 있다.",
      "\\(\\varnothing\\)",
      "\\(\\{2\\}\\)",
      "\\([0,2]\\)",
      "\\(\\mathbb R\\)"
    ],
    "en": [
      "What is the support of \\(\\delta_2\\) on the real line with its usual topology?",
      "Every open neighborhood of \\(2\\) has mass \\(1\\). Every other point has an open neighborhood avoiding \\(2\\).",
      "\\(\\varnothing\\)",
      "\\(\\{2\\}\\)",
      "\\([0,2]\\)",
      "\\(\\mathbb R\\)"
    ]
  },
  "me20.bogachev.ch07.q02": {
    "source": [
      "무한 이산 공간 \\(\\mathbb N\\)의 콤팩트 부분집합은 무엇인가?",
      "한원소 열린집합들로 덮으면 무한 부분집합에는 유한 부분덮개가 없다.",
      "유한 부분집합 전체",
      "모든 부분집합",
      "무한 부분집합 전체",
      "공집합만"
    ],
    "en": [
      "Which subsets of the infinite discrete space \\(\\mathbb N\\) are compact?",
      "The cover by open singletons has no finite subcover for an infinite subset.",
      "All finite subsets",
      "All subsets",
      "All infinite subsets",
      "Only the empty set"
    ]
  },
  "me20.bogachev.ch07.q03": {
    "source": [
      "\\(\\mu=2\\lambda|_{[0,3]}+5\\delta_4\\)이다. \\(\\mu([1,4])\\)를 구하라. 답은 정수로 입력하라.",
      "절대연속 부분의 질량은 \\(4\\), 원자의 질량은 \\(5\\)이다."
    ],
    "en": [
      "Let \\(\\mu=2\\lambda|_{[0,3]}+5\\delta_4\\). Find \\(\\mu([1,4])\\). Enter an integer.",
      "The absolutely continuous part contributes \\(4\\) and the atom contributes \\(5\\)."
    ]
  },
  "me20.bogachev.ch07.q04": {
    "source": [
      "\\(\\mu=\\lambda|_{[0,1]}+\\delta_3\\)의 지지집합은?",
      "구간의 끝점도 모든 열린 근방에서 양의 질량을 가지며 3은 원자이다.",
      "\\((0,1)\\)",
      "\\([0,3]\\)",
      "\\(\\{3\\}\\)",
      "\\([0,1]\\cup\\{3\\}\\)"
    ],
    "en": [
      "What is the support of \\(\\mu=\\lambda|_{[0,1]}+\\delta_3\\)?",
      "The endpoints also have positive mass in every open neighborhood, and 3 is an atom.",
      "\\((0,1)\\)",
      "\\([0,3]\\)",
      "\\(\\{3\\}\\)",
      "\\([0,1]\\cup\\{3\\}\\)"
    ]
  },
  "me20.bogachev.ch07.q05": {
    "source": [
      "\\(\\mu=\\sum_{n=1}^{\\infty}2^{-n}\\delta_{1/n}\\)이다. \\(8\\mu([0,1/2])\\)를 구하라. 답은 정수로 입력하라.",
      "해당 원자는 \\(n\\ge2\\)이고 기하급수의 합은 1/2이다."
    ],
    "en": [
      "Let \\(\\mu=\\sum_{n=1}^{\\infty}2^{-n}\\delta_{1/n}\\). Find \\(8\\mu([0,1/2])\\). Enter an integer.",
      "The included atoms have \\(n\\ge2\\), and the geometric series sums to 1/2."
    ]
  },
  "me20.bogachev.ch07.q06": {
    "source": [
      "비가산 이산 공간 \\(X\\)의 가산 또는 여가산 집합으로 이루어진 \\(\\sigma\\)-대수 위에서 가산 집합에는 질량 \\(0\\), 여가산 집합에는 질량 \\(1\\)을 준다. 어떤 설명이 옳은가?",
      "서로소 열에 여가산 집합은 최대 하나이고, 그것이 없으면 합집합도 가산이므로 가산 가법이다. 콤팩트 집합은 유한하여 모두 질량 \\(0\\)이지만 \\(X\\)의 질량은 \\(1\\)이다.",
      "가산 가법적이지 않다",
      "가산 가법적이지만 콤팩트 집합에 의한 내부 근사가 성립하지 않는다",
      "모든 콤팩트 집합이 양의 질량을 가진다",
      "모든 열린 집합이 이 측도의 정의역에 속한다"
    ],
    "en": [
      "On the countable–cocountable \\(\\sigma\\)-algebra of an uncountable discrete space \\(X\\), give countable sets mass \\(0\\) and cocountable sets mass \\(1\\). Which statement holds?",
      "A disjoint sequence contains at most one cocountable set, and if it contains none then its union is countable; this proves countable additivity. Compact subsets are finite and have mass \\(0\\), whereas \\(X\\) has mass \\(1\\).",
      "It is not countably additive",
      "It is countably additive but fails inner approximation by compact sets",
      "Every compact set has positive mass",
      "Every open set is in the domain of the measure"
    ]
  },
  "me20.bogachev.ch07.q07": {
    "source": [
      "\\(\\mu=\\lambda|_{[0,1]}+\\delta_2\\), \\(A=(0,1)\\cup\\{2\\}\\)이다. 다음 중 옳은 것은?",
      "콤팩트 부분집합은 열린 구간 안에서 양 끝에 여유를 남겨야 한다. 그러나 \\([1/n,1-1/n]\\cup\\{2\\}\\)의 질량은 2로 수렴한다.",
      "A는 콤팩트이다",
      "A의 측도는 1이다",
      "콤팩트 내부 근사의 상한은 2이나 달성되지 않는다",
      "콤팩트 내부 근사의 상한은 1이다"
    ],
    "en": [
      "Let \\(\\mu=\\lambda|_{[0,1]}+\\delta_2\\) and \\(A=(0,1)\\cup\\{2\\}\\). Which statement is correct?",
      "A compact subset must stay away from the endpoints of the open interval. Yet the masses of \\([1/n,1-1/n]\\cup\\{2\\}\\) tend to 2.",
      "A is compact",
      "A has measure 1",
      "The supremum over compact subsets is 2 but is not attained",
      "The supremum over compact subsets is 1"
    ]
  },
  "me20.bogachev.ch07.q08": {
    "source": [
      "\\(\\mu=3\\lambda|_{[0,2]}+4\\delta_1+5\\delta_3\\)이다. \\(A=\\mathbb Q\\cap[0,2]\\)에 대해 \\(\\mu(\\overline A)-\\inf_{U\\supset A,\\ U\\text{ open}}\\mu(U)\\)를 구하라. 답은 정수로 입력하라.",
      "폐포는 전체 구간으로 질량 10이다. 외부 정칙성에 의해 하한은 A의 질량 4이다. 차이는 6이다."
    ],
    "en": [
      "Let \\(\\mu=3\\lambda|_{[0,2]}+4\\delta_1+5\\delta_3\\). For \\(A=\\mathbb Q\\cap[0,2]\\), find \\(\\mu(\\overline A)-\\inf_{U\\supset A,\\ U\\text{ open}}\\mu(U)\\). Enter an integer.",
      "The closure is the entire interval with mass 10. Outer regularity makes the infimum equal to the mass 4 of A. The difference is 6."
    ]
  },
  "me20.bogachev.ch07.q09": {
    "source": [
      "실수축의 유한 Radon 측도 \\(\\mu\\)와 조밀한 보렐 집합 \\(A\\)에 대해 항상 \\(\\mu(A)=\\mu(\\mathbb R)\\)이다.",
      "\\(\\mu=\\lambda|_{[0,1]}\\), \\(A=\\mathbb Q\\)이면 각각 0과 1이다. 조밀성은 측도 전질량을 보장하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every finite Radon measure \\(\\mu\\) on the real line and every dense Borel set \\(A\\), one has \\(\\mu(A)=\\mu(\\mathbb R)\\).",
      "For \\(\\mu=\\lambda|_{[0,1]}\\) and \\(A=\\mathbb Q\\), the two masses are 0 and 1. Density does not imply full measure.",
      "True",
      "False"
    ]
  }
});
