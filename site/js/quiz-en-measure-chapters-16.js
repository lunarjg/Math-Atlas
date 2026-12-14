// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me16.cohn.ch08.q01": {
    "source": [
      "유리수 집합에 통상적인 부분공간 위상을 주자. 어떤 설명이 옳은가?",
      "가산이고 고립점이 없어 각 한원소 집합이 nowhere dense이다. Baire 정리에 의해 완비 거리화할 수 없다.",
      "콤팩트이다",
      "분리가능하지만 Polish가 아니다",
      "Polish이다",
      "분리가능하지 않다"
    ],
    "en": [
      "Equip the rationals with their usual subspace topology. Which statement is correct?",
      "It is countable with no isolated points, so each singleton is nowhere dense. The Baire theorem rules out complete metrizability.",
      "It is compact",
      "It is separable but not Polish",
      "It is Polish",
      "It is not separable"
    ]
  },
  "me16.cohn.ch08.q02": {
    "source": [
      "실수의 열린 구간 \\((0,1)\\)에 대해 완비이며 통상 위상을 유도하는 거리는?",
      "로그 오즈 함수는 실수 전체로의 위상동형이다. 그 함수로 실수의 완비 거리를 당겨오면 된다.",
      "\\(|x-y|\\)",
      "\\(|x^2-y^2|\\)",
      "\\(|\\log(x/(1-x))-\\log(y/(1-y))|\\)",
      "\\(|\\arctan x-\\arctan y|\\)"
    ],
    "en": [
      "Which metric on \\((0,1)\\) is complete and induces the usual topology?",
      "The log-odds function is a homeomorphism onto the real line. Pull back its complete metric.",
      "\\(|x-y|\\)",
      "\\(|x^2-y^2|\\)",
      "\\(|\\log(x/(1-x))-\\log(y/(1-y))|\\)",
      "\\(|\\arctan x-\\arctan y|\\)"
    ]
  },
  "me16.cohn.ch08.q03": {
    "source": [
      "이산 공간 \\(X=\\{0,1,2\\}\\)의 가산 무한 곱에서, 처음 네 좌표를 각각 한 값으로 지정하여 얻을 수 있는 서로 다른 원통집합은 몇 개인가? 답은 정수로 입력하라.",
      "각 좌표에 세 가지 선택이 있으므로 \\(3^4=81\\)이다."
    ],
    "en": [
      "In the countably infinite product of the discrete space \\(X=\\{0,1,2\\}\\), how many distinct cylinders are obtained by fixing each of the first four coordinates to a single value? Enter an integer.",
      "Each coordinate has three choices, giving \\(3^4=81\\)."
    ]
  },
  "me16.cohn.ch08.q04": {
    "source": [
      "닫힌 집합 \\(F=\\{(x,y)\\in\\mathbb R^2:xy=1\\}\\)의 첫 좌표 사영은?",
      "\\(x\\ne0\\)이면 \\(y=1/x\\)가 존재하고, 0에서는 불가능하다.",
      "\\(\\mathbb R\\setminus\\{0\\}\\)",
      "\\(\\mathbb R\\)",
      "\\([0,\\infty)\\)",
      "\\(\\{1\\}\\)"
    ],
    "en": [
      "What is the first-coordinate projection of the closed set \\(F=\\{(x,y)\\in\\mathbb R^2:xy=1\\}\\)?",
      "For \\(x\\ne0\\) take \\(y=1/x\\); no witness exists at zero.",
      "\\(\\mathbb R\\setminus\\{0\\}\\)",
      "\\(\\mathbb R\\)",
      "\\([0,\\infty)\\)",
      "\\(\\{1\\}\\)"
    ]
  },
  "me16.cohn.ch08.q05": {
    "source": [
      "Polish 공간의 해석집합은 모든 유한 Borel 측도의 완비화에서 가측이다.",
      "해석집합의 보편가측성 정리이다. Borel 집합일 필요는 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every analytic subset of a Polish space is measurable in the completion of every finite Borel measure.",
      "This is the universal measurability theorem for analytic sets; Borelness is not required.",
      "True",
      "False"
    ]
  },
  "me16.cohn.ch08.q06": {
    "source": [
      "Polish 공간 \\(X,Y,Z\\)와 Borel 집합 \\(B\\subset X\\times Y\\), \\(C\\subset X\\times Z\\)가 있다. 모든 \\(x\\in X\\)가 \\(B\\) 또는 \\(C\\) 중 정확히 한 곳에서 첫 좌표로 나타난다. \\(A=\\pi_X(B)\\)에 대하여 반드시 무엇이 성립하는가?",
      "두 사영은 해석집합이며, 가정에 의해 하나는 다른 하나의 여집합이다. 따라서 Souslin 정리에 의해 \\(A\\)는 Borel이다.",
      "\\(A\\)는 닫혀 있다",
      "\\(A\\)는 콤팩트이다",
      "\\(B\\)는 닫혀 있다",
      "\\(A\\)는 Borel이다"
    ],
    "en": [
      "Let \\(X,Y,Z\\) be Polish and let \\(B\\subset X\\times Y\\) and \\(C\\subset X\\times Z\\) be Borel. Each \\(x\\in X\\) occurs as a first coordinate in exactly one of \\(B\\) and \\(C\\). What must hold for \\(A=\\pi_X(B)\\)?",
      "The two projections are analytic, and the hypothesis says they are complements. Thus \\(A\\) is Borel by Souslin’s theorem.",
      "\\(A\\) is closed",
      "\\(A\\) is compact",
      "\\(B\\) is closed",
      "\\(A\\) is Borel"
    ]
  },
  "me16.cohn.ch08.q07": {
    "source": [
      "\\(X=\\{0,1\\}^6\\), \\(Y=\\{0,1\\}^{\\mathbb N}\\)이다. 관계 \\(F\\subset X\\times Y\\)는 \\(\\sum_{i=1}^6 x_i=3\\)이고, \\(y_1=0\\)일 때는 \\(\\sum_{i=1}^4 x_i=2\\), \\(y_1=1\\)일 때는 \\(\\sum_{i=3}^6 x_i=2\\)인 쌍으로 이루어진다. \\(\\pi_X(F)\\)의 원소 수는? 답은 정수로 입력하라.",
      "각 증인 유형은 \\(\\binom42\\binom21=12\\)개를 허용한다. 두 유형을 모두 허용하려면 두 네 좌표 블록의 겹친 부분에 1이 하나 있어야 하므로, 세 연속 좌표쌍 각각에 1이 하나씩 있다. 교집합은 \\(2^3=8\\)개이므로 답은 \\(12+12-8=16\\)이다."
    ],
    "en": [
      "Let \\(X=\\{0,1\\}^6\\) and \\(Y=\\{0,1\\}^{\\mathbb N}\\). The relation \\(F\\subset X\\times Y\\) consists of pairs with \\(\\sum_{i=1}^6 x_i=3\\) such that \\(\\sum_{i=1}^4 x_i=2\\) if \\(y_1=0\\), and \\(\\sum_{i=3}^6 x_i=2\\) if \\(y_1=1\\). How many elements are in \\(\\pi_X(F)\\)? Enter an integer.",
      "Each witness type allows \\(\\binom42\\binom21=12\\) strings. A string admitting both types must have one 1 in the overlap of the two four-coordinate blocks, hence one 1 in each of the three consecutive pairs. The intersection has \\(2^3=8\\) strings, so the answer is \\(12+12-8=16\\)."
    ]
  },
  "me16.cohn.ch08.q08": {
    "source": [
      "Polish 공간 \\(X\\)와 콤팩트 거리공간 \\(K\\)에 대해 닫힌 \\(F\\subset X\\times K\\)를 사영한다. 사영이 닫혀 있음을 보이는 올바른 논증은?",
      "사영 안의 수렴열에 대해 증인을 하나씩 택한다. 콤팩트성으로 증인의 수렴 부분열을 얻고 닫힘을 적용한다.",
      "연속 사상은 항상 닫힌 사상이다",
      "증인열의 수렴 부분열을 택해 극한 쌍에 닫힘을 적용한다",
      "모든 해석집합은 닫혀 있다",
      "모든 증인열 자체가 수렴한다"
    ],
    "en": [
      "Let \\(X\\) be Polish, \\(K\\) compact metrizable, and \\(F\\subset X\\times K\\) closed. Which argument correctly proves that its projection is closed?",
      "Choose witnesses for a convergent sequence in the projection. Compactness gives a convergent subsequence of witnesses, and closedness supplies the limit pair.",
      "Continuous maps are always closed",
      "Take a convergent subsequence of witnesses and use closedness on the limit pair",
      "Every analytic set is closed",
      "Every witness sequence converges"
    ]
  },
  "me16.cohn.ch08.q09": {
    "source": [
      "해석집합 \\(A\\subset[0,1]\\)의 Lebesgue 외측측도는 \\(9/16\\)이며, \\(A\\cap[0,1/2]\\)의 외측측도는 \\(1/4\\)이다. \\(A\\)의 왼쪽 부분은 그대로 두고 오른쪽 부분 \\(A\\cap(1/2,1]\\)을 \\(x\\mapsto 2x+1\\)로 옮겨 합집합 \\(D\\)를 만든다. 완비 Lebesgue 측도에 대해 \\(16\\lambda(D)\\)를 구하라. 답은 정수로 입력하라.",
      "\\([0,1]\\)의 해석집합은 유한 Borel Lebesgue 측도의 완비화에서 가측이므로, 두 부분의 측도는 각각 \\(1/4\\), \\(9/16-1/4=5/16\\)이다. 오른쪽 부분은 두 배로 늘어나고 왼쪽 부분과 겹치지 않으므로 \\(16\\lambda(D)=16(1/4+2\\cdot5/16)=14\\)이다."
    ],
    "en": [
      "An analytic set \\(A\\subset[0,1]\\) has Lebesgue outer measure \\(9/16\\), and \\(A\\cap[0,1/2]\\) has outer measure \\(1/4\\). Leave the left part in place, move the right part \\(A\\cap(1/2,1]\\) by \\(x\\mapsto 2x+1\\), and take their union \\(D\\). Compute \\(16\\lambda(D)\\) for completed Lebesgue measure. Enter an integer.",
      "Analytic sets in \\([0,1]\\) are measurable in the completion of finite Borel Lebesgue measure, so the two parts have measures \\(1/4\\) and \\(9/16-1/4=5/16\\). The right part doubles in measure and stays disjoint from the left part, so \\(16\\lambda(D)=16(1/4+2\\cdot5/16)=14\\)."
    ]
  },
  "me16.cohn.ch10.q01": {
    "source": [
      "독립인 두 주사위가 각각 1부터 6까지 균등하다. 합이 4라는 조건 아래 첫 주사위가 1일 확률은?",
      "가능한 순서쌍은 \\((1,3)\\), \\((2,2)\\), \\((3,1)\\)로 동일 확률이다.",
      "\\(1/6\\)",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)"
    ],
    "en": [
      "Two independent dice are uniform on 1 through 6. Given that their sum is 4, what is the probability that the first die is 1?",
      "The possible ordered pairs are \\((1,3)\\), \\((2,2)\\), and \\((3,1)\\), equally likely.",
      "\\(1/6\\)",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)"
    ]
  },
  "me16.cohn.ch10.q02": {
    "source": [
      "독립인 Bernoulli 변수 8개의 성공확률이 각각 \\(1/4\\)이다. 성공 횟수의 분산에 8을 곱한 값은? 답은 정수로 입력하라.",
      "분산은 \\(8(1/4)(3/4)=3/2\\)이므로 답은 12이다."
    ],
    "en": [
      "Eight independent Bernoulli variables each have success probability \\(1/4\\). What is eight times the variance of their sum? Enter an integer.",
      "The variance is \\(8(1/4)(3/4)=3/2\\), so the answer is 12."
    ]
  },
  "me16.cohn.ch10.q03": {
    "source": [
      "단위원 위 균등확률에서 반원을 나타내는 사건 \\(A\\)와 그 여사건은 독립인가?",
      "교집합 확률은 0이지만 주변확률의 곱은 \\(1/4\\)이다.",
      "독립이다",
      "독립이 아니다",
      "경계점 때문에 결정할 수 없다",
      "완비화 후에만 독립이다"
    ],
    "en": [
      "Under uniform probability on the unit circle, are a semicircle event \\(A\\) and its complement independent?",
      "Their intersection has probability zero, but the product of their probabilities is \\(1/4\\).",
      "Yes",
      "No",
      "The boundary points prevent a decision",
      "Only after completion"
    ]
  },
  "me16.cohn.ch10.q04": {
    "source": [
      "균등한 \\(U\\in[0,1]\\)에 대해 \\(X=\\mathbf1_{\\{U<1/3\\}}\\)이다. \\(X\\)의 분포는?",
      "1의 역상 길이는 \\(1/3\\)이고 0의 역상 길이는 \\(2/3\\)이다.",
      "\\((2/3)\\delta_0+(1/3)\\delta_1\\)",
      "\\((1/3)\\delta_0+(2/3)\\delta_1\\)",
      "\\(\\delta_{1/3}\\)",
      "균등분포"
    ],
    "en": [
      "For uniform \\(U\\in[0,1]\\), let \\(X=\\mathbf1_{\\{U<1/3\\}}\\). What is the distribution of \\(X\\)?",
      "The preimages of 1 and 0 have lengths \\(1/3\\) and \\(2/3\\), respectively.",
      "\\((2/3)\\delta_0+(1/3)\\delta_1\\)",
      "\\((1/3)\\delta_0+(2/3)\\delta_1\\)",
      "\\(\\delta_{1/3}\\)",
      "Uniform distribution"
    ]
  },
  "me16.cohn.ch10.q05": {
    "source": [
      "확률공간에서 사건열 \\(A_n\\)이 \\(\\sum_n P(A_n)<\\infty\\)를 만족하면 독립성 없이도 무한히 많은 \\(A_n\\)이 발생할 확률은 0이다.",
      "첫 번째 Borel–Cantelli 보조정리는 독립성을 요구하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If events \\(A_n\\) satisfy \\(\\sum_n P(A_n)<\\infty\\), then the probability that infinitely many occur is zero, even without independence.",
      "The first Borel–Cantelli lemma requires no independence.",
      "True",
      "False"
    ]
  },
  "me16.cohn.ch10.q06": {
    "source": [
      "독립인 균등 비트 \\(U,V\\)에 대해 \\(W=(U+V)\\bmod 2\\)이다. 무엇이 옳은가?",
      "네 등확률 결과에서 각 변수쌍은 네 값을 균등하게 취한다. 그러나 세 변수는 결정적 관계를 만족하므로 상호 독립이 아니다.",
      "어떤 두 변수도 독립이 아니다",
      "세 변수는 상호 독립이다",
      "\\(W\\)는 상수이다",
      "쌍별 독립이지만 상호 독립은 아니다"
    ],
    "en": [
      "For independent fair bits \\(U,V\\), let \\(W=(U+V)\\bmod 2\\). Which statement is correct?",
      "Across the four equiprobable outcomes each pair is uniform on four values. The deterministic relation prevents mutual independence.",
      "No pair is independent",
      "The three are mutually independent",
      "\\(W\\) is constant",
      "They are pairwise but not mutually independent"
    ]
  },
  "me16.cohn.ch10.q07": {
    "source": [
      "단위 정사각형에서 두 좌표가 독립 균등이다. \\(A=\\{x<1/2\\}\\), \\(B=\\{y<x\\}\\)일 때 \\(8P(A\\mid B)\\)는? 답은 정수로 입력하라.",
      "교집합 넓이는 \\(\\int_0^{1/2}x\\,dx=1/8\\)이고 \\(P(B)=1/2\\)이다. 조건부 확률은 \\(1/4\\)이다."
    ],
    "en": [
      "The coordinates of the unit square are independent uniform variables. For \\(A=\\{x<1/2\\}\\) and \\(B=\\{y<x\\}\\), what is \\(8P(A\\mid B)\\)? Enter an integer.",
      "The intersection has area \\(\\int_0^{1/2}x\\,dx=1/8\\) and \\(P(B)=1/2\\). The conditional probability is \\(1/4\\)."
    ]
  },
  "me16.cohn.ch10.q08": {
    "source": [
      "단위 정사각형의 두 균등 Borel 확률의 곱을 완비화한다. \\([0,1]\\)의 비 Lebesgue 가측 집합 \\(N\\)에 대해 \\(E=\\{0\\}\\times N\\)은 어떤 성질을 갖는가?",
      "E는 Borel 영집합인 수직선에 포함되어 완비화에서 가측이다. 하지만 첫 좌표 0에서의 단면은 N이므로 Lebesgue 가측이 아니다.",
      "Borel이다",
      "완비화에서 가측이지만 모든 수직 단면이 가측인 것은 아니다",
      "완비화에서도 비가측이다",
      "확률이 양수이다"
    ],
    "en": [
      "Complete the product of the uniform Borel probabilities on the unit square. For a non-Lebesgue-measurable subset \\(N\\) of \\([0,1]\\), which property holds for \\(E=\\{0\\}\\times N\\)?",
      "E lies in a Borel null vertical line and is measurable in the completion. Its section at first coordinate zero is N, which is not Lebesgue measurable.",
      "It is Borel",
      "It is measurable in the completion, but not every vertical section is measurable",
      "It is nonmeasurable even in the completion",
      "It has positive probability"
    ]
  },
  "me16.cohn.ch10.q09": {
    "source": [
      "공정한 동전으로 성공확률 \\(p=1/3\\) 또는 \\(p=2/3\\)를 한 번 선택한다. 선택한 \\(p\\)를 고정하면 시행들은 독립이다. 첫 성공 시각을 \\(T\\)라 할 때 \\(45P(T\\le4\\mid T>2)\\)는? 답은 정수로 입력하라.",
      "처음 두 번 실패할 가능도는 각각 \\(4/9\\), \\(1/9\\)이므로 두 모형의 조건부 확률은 \\(4/5\\), \\(1/5\\)이다. 다음 두 번 중 성공할 확률을 가중하면 \\((4/5)(5/9)+(1/5)(8/9)=28/45\\)이다."
    ],
    "en": [
      "A fair coin selects a success probability \\(p=1/3\\) or \\(p=2/3\\) once. Conditional on the selected \\(p\\), the trials are independent. If \\(T\\) is the first success time, what is \\(45P(T\\le4\\mid T>2)\\)? Enter an integer.",
      "The two initial failures have likelihoods \\(4/9\\) and \\(1/9\\), giving posterior model weights \\(4/5\\) and \\(1/5\\). Weighting the chances of success within the next two trials gives \\((4/5)(5/9)+(1/5)(8/9)=28/45\\)."
    ]
  }
});
