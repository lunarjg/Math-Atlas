// English display text recovered from reviewed Math Atlas translation batches.
'use strict';
MA.quizEnglish.register({
  "pr-count.legacy-1": {
    "source": [
      "서로 다른 책 6권 중 순서를 정해 3권을 읽는 방법은 몇 가지인가?",
      "첫째 자리부터 선택지가 각각 6, 5, 4개다.",
      "120",
      "20",
      "216"
    ],
    "en": [
      "In how many ways can three of six distinct books be chosen and read in order?",
      "There are \\(6,5,4\\) choices for the successive positions.",
      "120",
      "20",
      "216"
    ]
  },
  "pr-count.legacy-2": {
    "source": [
      "빨간 공 4개와 파란 공 3개에서 동시에 2개를 뽑는다. 적어도 하나가 파란색일 확률은?",
      "전체 21쌍에서 빨간 공끼리인 6쌍을 빼면 15쌍이다.",
      "5/7",
      "3/7",
      "6/7"
    ],
    "en": [
      "Two balls are drawn simultaneously from four red balls and three blue balls. What is the probability that at least one is blue?",
      "Subtract the six all-red pairs from the 21 pairs in total, leaving 15.",
      "\\(5/7\\)",
      "\\(3/7\\)",
      "\\(6/7\\)"
    ]
  },
  "pr-count.legacy-3": {
    "source": [
      "서로 구별되는 조교 5명에게 같은 연필 3자루를 모두 나눈다. 0자루도 허용하면 분배 수는?",
      "별 3개와 칸막이 4개의 배열 수는 7개 중 3개를 고르는 수다.",
      "35",
      "125",
      "10"
    ],
    "en": [
      "In how many ways can three identical pencils be distributed among five distinct teaching assistants if all pencils are distributed and zero pencils per person is allowed?",
      "Arranging three stars and four bars amounts to choosing three positions out of seven.",
      "35",
      "125",
      "10"
    ]
  },
  "pr-count.legacy-4": {
    "source": [
      "A,A,B,C를 모두 써서 만드는 서로 다른 문자열 수는?",
      "서로 다른 네 문자라면 4!가지이고 두 A를 바꾼 중복을 2!로 나눈다.",
      "12",
      "24",
      "6"
    ],
    "en": [
      "How many distinct strings can be formed using all four letters \\(A,A,B,C\\)?",
      "There would be \\(4!\\) arrangements of four distinct letters; divide by \\(2!\\) to account for interchanging the two A's.",
      "12",
      "24",
      "6"
    ]
  },
  "pr-count.legacy-5": {
    "source": [
      "학생 8명에서 같은 역할의 대표 2명을 뽑는 방법은?",
      "순서 있게 뽑은 8×7가지를 두 대표의 순서 2가지로 나눈다.",
      "28",
      "56",
      "64"
    ],
    "en": [
      "In how many ways can two representatives with identical roles be chosen from eight students?",
      "Divide the \\(8\\times7\\) ordered selections by the two possible orders of the representatives.",
      "28",
      "56",
      "64"
    ]
  },
  "pr-conditional.legacy-1": {
    "source": [
      "공정한 주사위를 던져 짝수임을 알았다. 눈이 4 이상일 조건부 확률은?",
      "가능한 눈 2,4,6 중 4,6이 조건을 만족한다.",
      "2/3",
      "1/2",
      "1/3"
    ],
    "en": [
      "A fair die is rolled and its outcome is known to be even. What is the conditional probability that the outcome is at least four?",
      "Of the possible outcomes \\(2,4,6\\), the outcomes \\(4,6\\) satisfy the condition.",
      "\\(2/3\\)",
      "\\(1/2\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-conditional.legacy-2": {
    "source": [
      "상자 A와 B를 같은 확률로 고른다. 빨간 공의 비율이 A에서 3/4, B에서 1/4일 때 빨간 공을 뽑았다면 A였을 확률은?",
      "베이즈 공식에서 분자는 3/8, 빨간 공이 나올 전체 확률은 1/2이다.",
      "3/4",
      "1/2",
      "3/8"
    ],
    "en": [
      "Boxes \\(A\\) and \\(B\\) are selected with equal probability. The proportions of red balls in \\(A\\) and \\(B\\) are \\(3/4\\) and \\(1/4\\), respectively. Given that a red ball is drawn, what is the probability that box \\(A\\) was selected?",
      "In Bayes' formula, the numerator is \\(3/8\\) and the total probability of drawing a red ball is \\(1/2\\).",
      "\\(3/4\\)",
      "\\(1/2\\)",
      "\\(3/8\\)"
    ]
  },
  "pr-conditional.legacy-3": {
    "source": [
      "P(B)=0.4이고 B가 일어났을 때 A의 확률은 0.3이다. 교집합의 확률은?",
      "조건부 확률과 조건 사건의 확률을 곱한다.",
      "0.12",
      "0.7",
      "0.75"
    ],
    "en": [
      "Suppose \\(P(B)=0.4\\) and the probability of \\(A\\) given \\(B\\) is \\(0.3\\). What is the probability of their intersection?",
      "Multiply the conditional probability by the probability of the conditioning event.",
      "0.12",
      "0.7",
      "0.75"
    ]
  },
  "pr-conditional.legacy-4": {
    "source": [
      "빨간 공 2개, 흰 공 3개가 있다. 되넣지 않고 뽑은 첫 공이 흰색일 때 둘째 공이 빨간색일 확률은?",
      "남은 네 공 중 두 개가 빨간색이다.",
      "1/2",
      "2/5",
      "1/4"
    ],
    "en": [
      "There are two red balls and three white balls. Two balls are drawn without replacement. Given that the first is white, what is the probability that the second is red?",
      "Two of the four remaining balls are red.",
      "\\(1/2\\)",
      "\\(2/5\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-conditional.legacy-5": {
    "source": [
      "양성 비율이 A집단에서 0.2, B집단에서 0.5이다. 전체의 1/3이 A, 나머지가 B라면 양성일 확률은?",
      "전체확률은 0.2×1/3 + 0.5×2/3 = 0.4이다.",
      "0.4",
      "0.35",
      "0.7"
    ],
    "en": [
      "The positive rates in groups \\(A\\) and \\(B\\) are \\(0.2\\) and \\(0.5\\), respectively. If one third of the population belongs to \\(A\\) and the rest to \\(B\\), what is the probability of a positive result?",
      "The total probability is \\(0.2\\times1/3+0.5\\times2/3=0.4\\).",
      "0.4",
      "0.35",
      "0.7"
    ]
  },
  "pr-variable.legacy-1": {
    "source": [
      "X가 0,1,2를 각각 0.2,0.5,0.3의 확률로 갖는다. 누적분포함수 F(1)은?",
      "F(1)은 1 이하의 확률이므로 0과 1의 질량을 더한다.",
      "0.7",
      "0.5",
      "0.3"
    ],
    "en": [
      "A random variable \\(X\\) takes values \\(0,1,2\\) with probabilities \\(0.2,0.5,0.3\\), respectively. What is the value \\(F(1)\\) of its cumulative distribution function?",
      "Since \\(F(1)\\) is the probability of a value at most one, add the masses at zero and one.",
      "0.7",
      "0.5",
      "0.3"
    ]
  },
  "pr-variable.legacy-2": {
    "source": [
      "분포함수 F가 점 a에서 0.25만큼 뛴다. P(X=a)는?",
      "점의 확률 질량은 F(a)에서 왼쪽 극한을 뺀 값이다.",
      "0.25",
      "0",
      "1"
    ],
    "en": [
      "The distribution function \\(F\\) jumps by \\(0.25\\) at \\(a\\). What is \\(P(X=a)\\)?",
      "The probability mass at a point is \\(F(a)\\) minus its left-hand limit.",
      "0.25",
      "0",
      "1"
    ]
  },
  "pr-variable.legacy-3": {
    "source": [
      "이산확률변수의 세 질량이 c, 2c, 3c이다. c는?",
      "질량의 합 6c가 1이어야 한다.",
      "1/6",
      "1/3",
      "1/5"
    ],
    "en": [
      "A discrete random variable has three probability masses \\(c,2c,3c\\). What is \\(c\\)?",
      "The sum \\(6c\\) of the masses must equal one.",
      "\\(1/6\\)",
      "\\(1/3\\)",
      "\\(1/5\\)"
    ]
  },
  "pr-variable.legacy-4": {
    "source": [
      "공정한 동전 2회를 던져 앞면 수를 X라 한다. X=1일 확률은?",
      "앞뒤와 뒤앞이 가능하고 각각 확률이 1/4이다.",
      "1/2",
      "1/3",
      "1/4"
    ],
    "en": [
      "A fair coin is tossed twice, and \\(X\\) is the number of heads. What is the probability that \\(X=1\\)?",
      "The possible outcomes are heads-tails and tails-heads, each with probability \\(1/4\\).",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-variable.legacy-5": {
    "source": [
      "누적분포함수 F에 대해 P(a < X ≤ b)는? (a < b)",
      "b 이하인 사건에서 a 이하인 부분을 뺀다.",
      "F(b) − F(a)",
      "F(b) + F(a)",
      "1 − F(b)"
    ],
    "en": [
      "For a cumulative distribution function \\(F\\), what is \\(P(a<X\\le b)\\), where \\(a<b\\)?",
      "Remove the event of values at most \\(a\\) from the event of values at most \\(b\\).",
      "\\(F(b)-F(a)\\)",
      "\\(F(b)+F(a)\\)",
      "\\(1-F(b)\\)"
    ]
  },
  "pr-expect.legacy-1": {
    "source": [
      "X의 평균이 4일 때 3X−2의 평균은?",
      "기댓값의 선형성으로 3×4−2이다.",
      "10",
      "6",
      "12"
    ],
    "en": [
      "If the mean of \\(X\\) is four, what is the mean of \\(3X-2\\)?",
      "By linearity of expectation, it is \\(3\\times4-2\\).",
      "10",
      "6",
      "12"
    ]
  },
  "pr-expect.legacy-2": {
    "source": [
      "사건 A의 확률이 0.35이다. 지시변수 1_A의 기댓값은?",
      "A에서만 값이 1이고 나머지는 0이다.",
      "0.35",
      "0.65",
      "1"
    ],
    "en": [
      "An event \\(A\\) has probability \\(0.35\\). What is the expectation of its indicator variable \\(1_A\\)?",
      "The indicator equals one on \\(A\\) and zero otherwise.",
      "0.35",
      "0.65",
      "1"
    ]
  },
  "pr-expect.legacy-3": {
    "source": [
      "매번 앞면 확률이 0.3인 동전 10회의 앞면 수 기댓값은? 시행 간 독립은 가정하지 않는다.",
      "각 시행의 지시변수 10개의 기댓값을 더한다.",
      "3",
      "독립성 없이는 계산 불가",
      "0.3¹⁰"
    ],
    "en": [
      "A coin is tossed ten times, with probability \\(0.3\\) of heads on each toss. What is the expected number of heads? Independence between trials is not assumed.",
      "Add the expectations of the ten trial indicators.",
      "3",
      "It cannot be calculated without independence.",
      "\\(0.3^{10}\\)"
    ]
  },
  "pr-expect.legacy-4": {
    "source": [
      "E[X²]=13이고 E[X]=3이면 Var(X)는?",
      "분산은 제곱의 평균에서 평균의 제곱을 뺀 값이다.",
      "4",
      "10",
      "16"
    ],
    "en": [
      "If \\(E[X^2]=13\\) and \\(E[X]=3\\), what is \\(\\operatorname{Var}(X)\\)?",
      "Variance is the mean of the square minus the square of the mean.",
      "4",
      "10",
      "16"
    ]
  },
  "pr-expect.legacy-5": {
    "source": [
      "확률 1/4로 9점, 나머지는 −3점인 게임의 평균 점수는?",
      "9×1/4−3×3/4 = 0이다.",
      "0",
      "3",
      "6"
    ],
    "en": [
      "A game awards nine points with probability \\(1/4\\) and minus three points otherwise. What is the mean score?",
      "The mean is \\(9\\times1/4-3\\times3/4=0\\).",
      "0",
      "3",
      "6"
    ]
  },
  "pr-density.legacy-1": {
    "source": [
      "0 < x < 2에서 f(x)=cx이고 그 밖에서는 0이다. 밀도가 되려면 c는?",
      "0에서 2까지 cx의 적분은 2c이다.",
      "1/2",
      "1",
      "1/4"
    ],
    "en": [
      "Let \\(f(x)=cx\\) for \\(0<x<2\\) and zero elsewhere. What must \\(c\\) be for \\(f\\) to be a probability density?",
      "Integrating \\(cx\\) from zero to two gives \\(2c\\).",
      "\\(1/2\\)",
      "1",
      "\\(1/4\\)"
    ]
  },
  "pr-density.legacy-2": {
    "source": [
      "X가 구간 [2,6]의 균등분포를 따른다. P(3 < X < 5)는?",
      "전체 구간 길이 4 중 사건 길이가 2다.",
      "1/2",
      "1/3",
      "2/3"
    ],
    "en": [
      "Let \\(X\\) be uniformly distributed on \\([2,6]\\). What is \\(P(3<X<5)\\)?",
      "The event occupies a length of two out of the total interval length of four.",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(2/3\\)"
    ]
  },
  "pr-density.legacy-3": {
    "source": [
      "X가 밀도를 가지면 특정한 점 a에 대해 P(X=a)는?",
      "한 점에서의 적분은 0이다.",
      "0",
      "f(a)",
      "1 − f(a)"
    ],
    "en": [
      "If \\(X\\) has a probability density, what is \\(P(X=a)\\) for a particular point \\(a\\)?",
      "The integral over a single point is zero.",
      "0",
      "\\(f(a)\\)",
      "\\(1-f(a)\\)"
    ]
  },
  "pr-density.legacy-4": {
    "source": [
      "0 ≤ x ≤ 1에서 F(x)=x³인 확률변수의 0 < x < 1에서의 밀도는?",
      "이 구간에서 F(x)=x³은 C¹이므로 확률밀도는 F′(x)=3x²이다.",
      "3x²",
      "x⁴/4",
      "x³"
    ],
    "en": [
      "A random variable has distribution function \\(F(x)=x^3\\) for \\(0\\le x\\le1\\). What is its density on \\(0<x<1\\)?",
      "On this interval, \\(F(x)=x^3\\) is \\(C^1\\), so the density is \\(F'(x)=3x^2\\).",
      "\\(3x^2\\)",
      "\\(x^4/4\\)",
      "\\(x^3\\)"
    ]
  },
  "pr-density.legacy-5": {
    "source": [
      "X가 비율 2의 지수분포를 따를 때 P(X>1)는?",
      "비율 λ인 지수분포의 꼬리확률은 exp(−λt)다.",
      "exp(−2)",
      "exp(−1/2)",
      "2exp(−2)"
    ],
    "en": [
      "If \\(X\\) has an exponential distribution with rate two, what is \\(P(X>1)\\)?",
      "The tail probability of an exponential distribution with rate \\(\\lambda\\) is \\(\\exp(-\\lambda t)\\).",
      "\\(\\exp(-2)\\)",
      "\\(\\exp(-1/2)\\)",
      "\\(2\\exp(-2)\\)"
    ]
  },
  "pr-moments.legacy-1": {
    "source": [
      "X의 평균이 2, 분산이 5이면 두 번째 원점 모멘트는?",
      "E[X²]=Var(X)+(E[X])²=5+4다.",
      "9",
      "5",
      "7"
    ],
    "en": [
      "If \\(X\\) has mean two and variance five, what is its second raw moment?",
      "We have \\(E[X^2]=\\operatorname{Var}(X)+(E[X])^2=5+4\\).",
      "9",
      "5",
      "7"
    ]
  },
  "pr-moments.legacy-2": {
    "source": [
      "X의 두 번째 중심 모멘트는 무엇인가?",
      "중심 모멘트는 평균에서 뺀 편차의 거듭제곱을 평균한다.",
      "분산",
      "평균",
      "표준편차"
    ],
    "en": [
      "What is the second central moment of \\(X\\)?",
      "A central moment averages a power of the deviation from the mean.",
      "Variance",
      "Mean",
      "Standard deviation"
    ]
  },
  "pr-moments.legacy-3": {
    "source": [
      "M(t)=E[exp(tX)]가 0의 근방에서 유한하다. M′(0)은?",
      "지수함수를 미분하면 X가 앞으로 나오고 t=0에서 지수항은 1이다.",
      "E[X]",
      "Var(X)",
      "E[X²]"
    ],
    "en": [
      "Suppose \\(M(t)=E[\\exp(tX)]\\) is finite in a neighborhood of zero. What is \\(M'(0)\\)?",
      "Differentiating the exponential introduces a factor of \\(X\\), and the exponential equals one at \\(t=0\\).",
      "\\(E[X]\\)",
      "\\(\\operatorname{Var}(X)\\)",
      "\\(E[X^2]\\)"
    ]
  },
  "pr-moments.legacy-4": {
    "source": [
      "독립인 X,Y의 적률생성함수가 존재한다. X+Y의 적률생성함수는?",
      "독립성으로 두 지수항의 곱의 기댓값이 분리된다.",
      "M_X(t)M_Y(t)",
      "M_X(t)+M_Y(t)",
      "M_X(t²)+M_Y(t²)"
    ],
    "en": [
      "Independent random variables \\(X,Y\\) have moment-generating functions. What is the moment-generating function of \\(X+Y\\)?",
      "By independence, the expectation of the product of the exponential factors is the product of their expectations.",
      "\\(M_X(t)M_Y(t)\\)",
      "\\(M_X(t)+M_Y(t)\\)",
      "\\(M_X(t^2)+M_Y(t^2)\\)"
    ]
  },
  "pr-moments.legacy-5": {
    "source": [
      "Y=−3X+4이고 Var(X)=2이다. Var(Y)는?",
      "상수 이동은 분산을 바꾸지 않으며 척도 −3은 제곱되어 9가 된다.",
      "18",
      "−6",
      "22"
    ],
    "en": [
      "Suppose \\(Y=-3X+4\\) and \\(\\operatorname{Var}(X)=2\\). What is \\(\\operatorname{Var}(Y)\\)?",
      "Adding a constant does not change variance, and the scale factor \\(-3\\) is squared to give nine.",
      "18",
      "\\(-6\\)",
      "22"
    ]
  },
  "pr-joint.legacy-1": {
    "source": [
      "X,Y의 결합질량 중 P(X=1,Y=0)=0.2, P(X=1,Y=1)=0.3이다. Y가 0,1만 취할 때 P(X=1)은?",
      "Y의 모든 가능한 값에 대해 결합질량을 더한다.",
      "0.5",
      "0.06",
      "0.1"
    ],
    "en": [
      "The joint masses of \\(X,Y\\) include \\(P(X=1,Y=0)=0.2\\) and \\(P(X=1,Y=1)=0.3\\). If \\(Y\\) takes only the values zero and one, what is \\(P(X=1)\\)?",
      "Sum the joint masses over all possible values of \\(Y\\).",
      "0.5",
      "0.06",
      "0.1"
    ]
  },
  "pr-joint.legacy-2": {
    "source": [
      "X,Y가 독립이고 P(X>0)=0.6, P(Y>0)=0.5이다. 두 변수 모두 양수일 확률은?",
      "독립 사건의 교집합 확률은 각 확률의 곱이다.",
      "0.3",
      "0.55",
      "1.1"
    ],
    "en": [
      "Suppose \\(X,Y\\) are independent, with \\(P(X>0)=0.6\\) and \\(P(Y>0)=0.5\\). What is the probability that both variables are positive?",
      "The probability of the intersection of independent events is the product of their probabilities.",
      "0.3",
      "0.55",
      "1.1"
    ]
  },
  "pr-joint.legacy-3": {
    "source": [
      "(0,1)² 위에서 f(x,y)=4xy이다. X의 주변밀도는? (0 < x < 1)",
      "y에 대해 0에서 1까지 적분하면 4x×1/2=2x이다.",
      "2x",
      "4x",
      "x²"
    ],
    "en": [
      "The joint density is \\(f(x,y)=4xy\\) on \\((0,1)^2\\). What is the marginal density of \\(X\\) for \\(0<x<1\\)?",
      "Integrating over \\(y\\) from zero to one gives \\(4x\\times1/2=2x\\).",
      "\\(2x\\)",
      "\\(4x\\)",
      "\\(x^2\\)"
    ]
  },
  "pr-joint.legacy-4": {
    "source": [
      "P(X=1,Y=2)=0.18이고 P(X=1)=0.6이다. X=1일 때 Y=2일 확률은?",
      "결합확률을 조건 사건의 주변확률로 나눈다.",
      "0.3",
      "0.108",
      "0.42"
    ],
    "en": [
      "Suppose \\(P(X=1,Y=2)=0.18\\) and \\(P(X=1)=0.6\\). Given \\(X=1\\), what is the probability that \\(Y=2\\)?",
      "Divide the joint probability by the marginal probability of the conditioning event.",
      "0.3",
      "0.108",
      "0.42"
    ]
  },
  "pr-joint.legacy-5": {
    "source": [
      "E[X]=2, E[Y]=3, E[XY]=7이다. 공분산은?",
      "공분산은 곱의 평균에서 평균의 곱을 뺀 값이다.",
      "1",
      "7",
      "13"
    ],
    "en": [
      "Suppose \\(E[X]=2,\\ E[Y]=3,\\ E[XY]=7\\). What is the covariance?",
      "Covariance is the expectation of the product minus the product of the expectations.",
      "1",
      "7",
      "13"
    ]
  },
  "pr-transform.legacy-1": {
    "source": [
      "X가 [0,1]에서 균등하다. Y=X²에 대해 P(Y ≤ 1/4)는?",
      "X가 음이 아니므로 사건은 X ≤ 1/2와 같다.",
      "1/2",
      "1/4",
      "1/16"
    ],
    "en": [
      "Let \\(X\\) be uniform on \\([0,1]\\). For \\(Y=X^2\\), what is \\(P(Y\\le1/4)\\)?",
      "Since \\(X\\) is nonnegative, the event is equivalent to \\(X\\le1/2\\).",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(1/16\\)"
    ]
  },
  "pr-transform.legacy-2": {
    "source": [
      "양의 확률변수 X의 밀도가 f이다. Y=2X의 y>0에서의 밀도는?",
      "역변환 x=y/2의 미분계수 절댓값 1/2을 곱한다.",
      "f(y/2)/2",
      "2f(2y)",
      "f(y)/2"
    ],
    "en": [
      "A positive random variable \\(X\\) has density \\(f\\). What is the density of \\(Y=2X\\) for \\(y>0\\)?",
      "Multiply by the absolute derivative \\(1/2\\) of the inverse transformation \\(x=y/2\\).",
      "\\(f(y/2)/2\\)",
      "\\(2f(2y)\\)",
      "\\(f(y)/2\\)"
    ]
  },
  "pr-transform.legacy-3": {
    "source": [
      "독립 균등분포 [0,1] 변수 X,Y의 최댓값이 1/2 이하일 확률은?",
      "두 변수 모두 1/2 이하여야 하므로 확률은 (1/2)²이다.",
      "1/4",
      "3/4",
      "1/2"
    ],
    "en": [
      "Let \\(X,Y\\) be independent uniform random variables on \\([0,1]\\). What is the probability that their maximum is at most \\(1/2\\)?",
      "Both variables must be at most \\(1/2\\), so the probability is \\((1/2)^2\\).",
      "\\(1/4\\)",
      "\\(3/4\\)",
      "\\(1/2\\)"
    ]
  },
  "pr-transform.legacy-4": {
    "source": [
      "X가 [−1,1]에서 균등하다. Y=X²에 대해 0<y<1에서 역상은 몇 개인가?",
      "두 점 √y와 −√y 모두 기여한다.",
      "2개",
      "1개",
      "4개"
    ],
    "en": [
      "Let \\(X\\) be uniform on \\([-1,1]\\). For the transformation \\(Y=X^2\\), how many preimages does a value \\(0<y<1\\) have?",
      "Both points \\(\\sqrt y\\) and \\(-\\sqrt y\\) contribute.",
      "Two",
      "One",
      "Four"
    ]
  },
  "pr-transform.legacy-5": {
    "source": [
      "좌표변환 u=x+y, v=x−y의 역변환 야코비 행렬식 절댓값은?",
      "정변환 행렬식은 −2이고 역변환의 행렬식은 그 역수다.",
      "1/2",
      "2",
      "1"
    ],
    "en": [
      "What is the absolute Jacobian determinant of the inverse of the coordinate transformation \\(u=x+y,\\ v=x-y\\)?",
      "The forward transformation has determinant \\(-2\\), and the inverse determinant is its reciprocal.",
      "\\(1/2\\)",
      "2",
      "1"
    ]
  },
  "pr-condmean.legacy-1": {
    "source": [
      "E[Y given X]=2X+1이고 E[X]=3이다. E[Y]는?",
      "반복기댓값으로 조건부 평균의 기댓값을 취한다.",
      "7",
      "6",
      "3"
    ],
    "en": [
      "Suppose \\(E[Y\\mid X]=2X+1\\) and \\(E[X]=3\\). What is \\(E[Y]\\)?",
      "By the law of iterated expectations, take the expectation of the conditional mean.",
      "7",
      "6",
      "3"
    ]
  },
  "pr-condmean.legacy-2": {
    "source": [
      "X,Y가 독립이고 Y가 적분 가능하다. X가 주어졌을 때 Y의 조건부 평균은?",
      "X를 아는 것이 Y의 분포를 바꾸지 않는다.",
      "E[Y]",
      "E[X]",
      "XY"
    ],
    "en": [
      "Suppose \\(X,Y\\) are independent and \\(Y\\) is integrable. What is the conditional mean of \\(Y\\) given \\(X\\)?",
      "Knowing \\(X\\) does not change the distribution of \\(Y\\).",
      "\\(E[Y]\\)",
      "\\(E[X]\\)",
      "\\(XY\\)"
    ]
  },
  "pr-condmean.legacy-3": {
    "source": [
      "X를 이미 관측했다면 X²의 조건부 기댓값은? (E[X²] 유한)",
      "주어진 정보로 완전히 결정된 값은 그대로 남는다.",
      "X²",
      "E[X]²",
      "0"
    ],
    "en": [
      "If \\(X\\) has already been observed, what is the conditional expectation of \\(X^2\\), assuming \\(E[X^2]\\) is finite?",
      "A quantity fully determined by the given information remains unchanged.",
      "\\(X^2\\)",
      "\\(E[X]^2\\)",
      "0"
    ]
  },
  "pr-condmean.legacy-4": {
    "source": [
      "두 집단의 평균이 0과 4이고 집단확률은 각각 1/2이다. 각 집단 내 분산이 1이면 전체 분산은?",
      "전체 분산은 집단 내 분산의 평균 1과 집단 평균의 분산 4의 합이다.",
      "5",
      "1",
      "4"
    ],
    "en": [
      "Two groups have means zero and four and probabilities \\(1/2\\) each. If the variance within each group is one, what is the overall variance?",
      "The total variance is the sum of the mean within-group variance, one, and the variance of the group means, four.",
      "5",
      "1",
      "4"
    ]
  },
  "pr-condmean.legacy-5": {
    "source": [
      "Y의 제곱평균이 유한하다. X만 사용해 Y를 예측할 때 평균제곱오차를 최소화하는 예측은?",
      "조건부 제곱손실을 각 X에서 최소화하는 값은 해당 조건부 분포의 평균이다.",
      "X가 주어졌을 때 Y의 조건부 평균",
      "Y의 주변 중앙값",
      "X의 분산"
    ],
    "en": [
      "Suppose \\(Y\\) has a finite second moment. When predicting \\(Y\\) using only \\(X\\), which predictor minimizes mean squared error?",
      "For each \\(X\\), the mean of the corresponding conditional distribution minimizes conditional squared loss.",
      "The conditional mean of \\(Y\\) given \\(X\\)",
      "The marginal median of \\(Y\\)",
      "The variance of \\(X\\)"
    ]
  },
  "pr-ineq.legacy-1": {
    "source": [
      "X ≥ 0이고 E[X]=3이다. 마르코프 부등식으로 P(X ≥ 12)의 상한은?",
      "비음수 변수의 꼬리 확률은 평균을 문턱값으로 나눈 값 이하다.",
      "1/4",
      "1/16",
      "3/4"
    ],
    "en": [
      "Suppose \\(X\\ge0\\) and \\(E[X]=3\\). What upper bound does Markov's inequality give for \\(P(X\\ge12)\\)?",
      "The tail probability of a nonnegative variable is at most its mean divided by the threshold.",
      "\\(1/4\\)",
      "\\(1/16\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-ineq.legacy-2": {
    "source": [
      "평균이 μ, 분산이 4이다. μ에서 6 이상 떨어질 확률에 대한 체비쇼프 상한은?",
      "분산 4를 문턱값의 제곱 36으로 나눈다.",
      "1/9",
      "1/3",
      "2/3"
    ],
    "en": [
      "A random variable has mean \\(\\mu\\) and variance four. What upper bound does Chebyshev's inequality give for the probability of a deviation of at least six from \\(\\mu\\)?",
      "Divide the variance four by the squared threshold \\(36\\).",
      "\\(1/9\\)",
      "\\(1/3\\)",
      "\\(2/3\\)"
    ]
  },
  "pr-ineq.legacy-3": {
    "source": [
      "E[X]=2이고 E[X²]가 유한하다. 옌센 부등식으로 보장되는 것은?",
      "제곱함수가 볼록하므로 제곱의 평균은 평균의 제곱 이상이다.",
      "E[X²] ≥ 4",
      "E[X²] ≤ 4",
      "E[X²] = 2"
    ],
    "en": [
      "Suppose \\(E[X]=2\\) and \\(E[X^2]\\) is finite. What does Jensen's inequality guarantee?",
      "The square function is convex, so the expectation of the square is at least the square of the expectation.",
      "\\(E[X^2]\\ge4\\)",
      "\\(E[X^2]\\le4\\)",
      "\\(E[X^2]=2\\)"
    ]
  },
  "pr-ineq.legacy-4": {
    "source": [
      "세 사건 각각의 확률이 0.1이다. 독립 가정 없이 합사건 확률의 상한으로 쓸 수 있는 것은?",
      "합집합 상계는 개별 확률의 합이다.",
      "0.3",
      "0.001",
      "0.1"
    ],
    "en": [
      "Three events each have probability \\(0.1\\). Without assuming independence, which value is an upper bound for the probability of their union?",
      "The union bound is the sum of the individual probabilities.",
      "0.3",
      "0.001",
      "0.1"
    ]
  },
  "pr-ineq.legacy-5": {
    "source": [
      "독립이고 같은 분포인 100개 관측의 분산이 각각 9이다. 표본평균이 모평균과 1 이상 차이날 확률의 체비쇼프 상한은?",
      "표본평균의 분산은 9/100이며 문턱값의 제곱은 1이다.",
      "0.09",
      "0.9",
      "0.03"
    ],
    "en": [
      "One hundred independent, identically distributed observations each have variance nine. What upper bound does Chebyshev's inequality give for the probability that the sample mean differs from the population mean by at least one?",
      "The variance of the sample mean is \\(9/100\\), and the squared threshold is one.",
      "0.09",
      "0.9",
      "0.03"
    ]
  },
  "pr-lln.legacy-1": {
    "source": [
      "독립이고 같은 분포인 관측값의 공통 평균이 7이고 분산이 유한하다. 표본평균이 확률수렴하는 값은?",
      "약한 대수의 법칙을 적용하면 표본평균이 모평균으로 확률수렴한다.",
      "7",
      "0",
      "분산"
    ],
    "en": [
      "Independent, identically distributed observations have common mean seven and finite variance. To what value does the sample mean converge in probability?",
      "By the weak law of large numbers, the sample mean converges in probability to the population mean.",
      "7",
      "0",
      "The variance"
    ]
  },
  "pr-lln.legacy-2": {
    "source": [
      "독립 시행의 성공확률이 0.4이다. 대수의 법칙을 성공 지시변수에 적용하면 무엇이 0.4로 수렴하는가?",
      "성공 비율은 지시변수의 표본평균이다.",
      "성공 비율",
      "성공 수",
      "마지막 지시변수"
    ],
    "en": [
      "Independent trials have success probability \\(0.4\\). Applying the law of large numbers to the success indicators, what converges to \\(0.4\\)?",
      "The success proportion is the sample mean of the indicators.",
      "The proportion of successes",
      "The number of successes",
      "The last indicator"
    ]
  },
  "pr-lln.legacy-3": {
    "source": [
      "독립이고 분산이 모두 16인 표본 64개의 평균의 분산은?",
      "합의 분산 64×16을 64²으로 나눈다.",
      "1/4",
      "2",
      "16"
    ],
    "en": [
      "What is the variance of the mean of 64 independent observations, each of variance 16?",
      "Divide the variance \\(64\\times16\\) of the sum by \\(64^2\\).",
      "\\(1/4\\)",
      "2",
      "16"
    ]
  },
  "pr-lln.legacy-4": {
    "source": [
      "표본평균이 μ에 확률수렴한다. 고정 ε>0보다 오차가 클 확률의 극한은?",
      "임의의 양의 허용 오차에서 벗어날 확률이 사라지는 것이 확률수렴이다.",
      "0",
      "ε",
      "1"
    ],
    "en": [
      "The sample mean converges in probability to \\(\\mu\\). For a fixed \\(\\varepsilon>0\\), what is the limiting probability that the error exceeds \\(\\varepsilon\\)?",
      "Convergence in probability means that the probability of exceeding any positive error tolerance tends to zero.",
      "0",
      "\\(\\varepsilon\\)",
      "1"
    ]
  },
  "pr-lln.legacy-5": {
    "source": [
      "모든 Xᵢ가 똑같은 공정 동전 한 번의 지시값이다. 표본평균은 n이 커져도 어떤 분포인가?",
      "완전히 종속된 복제들의 평균은 언제나 그 동전 지시값 하나다.",
      "베르누이(1/2)",
      "상수 1/2",
      "표준정규"
    ],
    "en": [
      "Every \\(X_i\\) is the same indicator of a single fair coin toss. What distribution does the sample mean retain as \\(n\\) increases?",
      "The average of perfectly dependent copies is always that single coin-toss indicator.",
      "Bernoulli\\((1/2)\\)",
      "The constant \\(1/2\\)",
      "Standard normal"
    ]
  },
  "pr-clt.legacy-1": {
    "source": [
      "독립 동일분포 표본의 모평균 5, 모표준편차 3, n=100이다. 표본평균의 표준오차는?",
      "모표준편차를 √100으로 나눈다.",
      "0.3",
      "0.03",
      "30"
    ],
    "en": [
      "An independent, identically distributed sample has population mean five, population standard deviation three, and \\(n=100\\). What is the standard error of the sample mean?",
      "Divide the population standard deviation by \\(\\sqrt{100}\\).",
      "0.3",
      "0.03",
      "30"
    ]
  },
  "pr-clt.legacy-2": {
    "source": [
      "공정한 동전 400회의 앞면 수를 정규근사할 때 사용하는 표준편차는?",
      "이항분산 np(1−p)=100의 제곱근이다.",
      "10",
      "20",
      "100"
    ],
    "en": [
      "What standard deviation is used when approximating the number of heads in 400 fair coin tosses by a normal distribution?",
      "It is the square root of the binomial variance \\(np(1-p)=100\\).",
      "10",
      "20",
      "100"
    ]
  },
  "pr-clt.legacy-3": {
    "source": [
      "유한한 양의 분산을 가진 독립 동일분포 표본에서 표준화한 표본합의 극한분포는?",
      "고전 중심극한정리에서 합의 평균을 빼고 표준편차로 나눈다.",
      "표준정규분포",
      "균등분포",
      "포아송분포"
    ],
    "en": [
      "For an independent, identically distributed sample with finite positive variance, what is the limiting distribution of the standardized sample sum?",
      "In the classical central limit theorem, subtract the mean of the sum and divide by its standard deviation.",
      "Standard normal distribution",
      "Uniform distribution",
      "Poisson distribution"
    ]
  },
  "pr-clt.legacy-4": {
    "source": [
      "독립이고 각각 평균 2, 분산 9인 확률변수 100개의 합 S에 대한 표준화는?",
      "합의 평균은 200이고 분산은 900이므로 표준편차는 30이다.",
      "(S−200)/30",
      "(S−2)/3",
      "(S−200)/900"
    ],
    "en": [
      "Let \\(S\\) be the sum of 100 independent random variables, each with mean two and variance nine. What is the standardized sum?",
      "The sum has mean 200 and variance 900, so its standard deviation is 30.",
      "\\((S-200)/30\\)",
      "\\((S-2)/3\\)",
      "\\((S-200)/900\\)"
    ]
  },
  "pr-clt.legacy-5": {
    "source": [
      "이항변수 X에 정규 연속성 보정을 적용한다. P(X ≤ 18)의 경계로 쓸 값은?",
      "18에 대응하는 폭 1의 구간은 18.5에서 끝난다.",
      "18.5",
      "17.5",
      "19"
    ],
    "en": [
      "Apply a normal approximation with continuity correction to a binomial variable \\(X\\). Which boundary should be used for \\(P(X\\le18)\\)?",
      "The unit-width interval corresponding to 18 ends at 18.5.",
      "18.5",
      "17.5",
      "19"
    ]
  },
  "pr-markov.legacy-1": {
    "source": [
      "상태 A에서 B로 갈 확률은 0.2, B에서 A로 갈 확률은 0.3이다. 정상분포의 A 확률은?",
      "양방향 흐름 0.2π_A=0.3(1−π_A)를 푼다.",
      "0.6",
      "0.4",
      "0.5"
    ],
    "en": [
      "The transition probability from state \\(A\\) to \\(B\\) is \\(0.2\\), and from \\(B\\) to \\(A\\) is \\(0.3\\). What is the stationary probability of \\(A\\)?",
      "Solve the flow-balance equation \\(0.2\\pi_A=0.3(1-\\pi_A)\\).",
      "0.6",
      "0.4",
      "0.5"
    ]
  },
  "pr-markov.legacy-2": {
    "source": [
      "전이행렬 P의 행이 출발 상태라면 두 단계 전이확률을 담는 행렬은?",
      "중간 상태별 두 전이확률의 곱을 모두 더하면 행렬곱이 된다.",
      "P²",
      "2P",
      "P의 각 원소를 제곱한 행렬"
    ],
    "en": [
      "If the rows of a transition matrix \\(P\\) represent the starting states, which matrix contains the two-step transition probabilities?",
      "Summing the products of the two transition probabilities over all intermediate states gives matrix multiplication.",
      "\\(P^2\\)",
      "\\(2P\\)",
      "The entrywise square of \\(P\\)"
    ]
  },
  "pr-markov.legacy-3": {
    "source": [
      "마르코프 성질을 나타내는 설명은?",
      "다음 상태에 관한 과거 정보가 현재 상태로 요약된다.",
      "현재 상태를 알면 과거 이력이 다음 상태의 조건부 분포를 바꾸지 않는다",
      "모든 시점의 상태가 서로 독립이다",
      "전이확률은 반드시 모두 같다"
    ],
    "en": [
      "Which statement expresses the Markov property?",
      "The current state summarizes the information from the past relevant to the next state.",
      "Given the current state, the past history does not change the conditional distribution of the next state.",
      "States at all times are mutually independent.",
      "All transition probabilities must be equal."
    ]
  },
  "pr-markov.legacy-4": {
    "source": [
      "한 상태에 들어간 뒤 계속 그 상태에 머무를 확률이 1이다. 이 상태는?",
      "자기 자신으로의 전이확률이 1이면 떠날 수 없다.",
      "흡수 상태",
      "주기 2 상태",
      "일시 상태"
    ],
    "en": [
      "After entering a state, the probability of continuing to stay in it is one. What kind of state is this?",
      "If the probability of transition to itself is one, the chain cannot leave the state.",
      "An absorbing state",
      "A state of period two",
      "A transient state"
    ]
  },
  "pr-markov.legacy-5": {
    "source": [
      "A,B 두 상태를 매 단계 반드시 번갈아 방문한다. A의 주기는?",
      "A로 되돌아올 수 있는 양의 시간 2,4,…의 최대공약수가 2다.",
      "2",
      "1",
      "무한대"
    ],
    "en": [
      "A chain necessarily alternates between two states \\(A,B\\) at each step. What is the period of \\(A\\)?",
      "The greatest common divisor of the positive possible return times \\(2,4,\\ldots\\) to \\(A\\) is two.",
      "2",
      "1",
      "Infinity"
    ]
  },
  "pr-mcmc.legacy-1": {
    "source": [
      "대칭 제안분포인 메트로폴리스 알고리즘에서 목표밀도가 현재 0.4, 제안점에서 0.1이다. 수락확률은?",
      "수락확률은 1과 목표밀도 비 0.1/0.4 중 작은 값이다.",
      "1/4",
      "1",
      "3/4"
    ],
    "en": [
      "In the Metropolis algorithm with a symmetric proposal distribution, the target density is \\(0.4\\) at the current point and \\(0.1\\) at the proposed point. What is the acceptance probability?",
      "The acceptance probability is the smaller of one and the target density ratio \\(0.1/0.4\\).",
      "\\(1/4\\)",
      "1",
      "\\(3/4\\)"
    ]
  },
  "pr-mcmc.legacy-2": {
    "source": [
      "메트로폴리스에서 제안을 거절한 뒤 다음 체인 상태는?",
      "거절은 현재 상태에서 자기 자신으로 전이하는 경우다.",
      "현재 상태",
      "직전 제안점",
      "항상 원점"
    ],
    "en": [
      "After a proposal is rejected in the Metropolis algorithm, what is the next state of the chain?",
      "Rejection corresponds to a transition from the current state to itself.",
      "The current state",
      "The previous proposed point",
      "Always the origin"
    ]
  },
  "pr-mcmc.legacy-3": {
    "source": [
      "기브스 샘플러에서 하나의 좌표를 갱신할 때 쓰는 분포는?",
      "조건부 분포에서 다시 뽑는 좌표 갱신이 결합 목표분포를 보존한다.",
      "나머지 좌표가 주어졌을 때 그 좌표의 조건부 분포",
      "그 좌표의 주변분포",
      "모든 좌표값의 경험분포"
    ],
    "en": [
      "Which distribution is used when updating one coordinate in a Gibbs sampler?",
      "Resampling a coordinate from its conditional distribution preserves the joint target distribution.",
      "The conditional distribution of that coordinate given the remaining coordinates",
      "The marginal distribution of that coordinate",
      "The empirical distribution of all coordinate values"
    ]
  },
  "pr-mcmc.legacy-4": {
    "source": [
      "같은 수의 표본에서 큰 양의 자기상관이 지속되면 표본평균의 유효표본크기는 보통 어떻게 되는가?",
      "양의 시차 상관은 평균의 분산을 독립 표본일 때보다 키운다.",
      "감소한다",
      "반드시 두 배가 된다",
      "항상 실제 표본수와 같다"
    ],
    "en": [
      "For the same number of samples, how does persistent strong positive autocorrelation usually affect the effective sample size of the sample mean?",
      "Positive lag correlations increase the variance of the mean relative to independent sampling.",
      "It decreases.",
      "It must double.",
      "It always equals the actual sample size."
    ]
  },
  "pr-mcmc.legacy-5": {
    "source": [
      "목표밀도를 정규화 상수 배까지 알 때 메트로폴리스 수락비를 계산할 수 있는 이유는?",
      "같은 목표밀도를 두 점에서 평가한 비율만 필요하다.",
      "동일한 정규화 상수가 비에서 약분된다",
      "항상 정규분포로 바꿀 수 있다",
      "제안이 무조건 수락된다"
    ],
    "en": [
      "Why can the Metropolis acceptance ratio be calculated when the target density is known only up to a normalizing constant?",
      "Only the ratio of the same target density evaluated at two points is needed.",
      "The common normalizing constant cancels in the ratio.",
      "The target can always be converted to a normal distribution.",
      "The proposal is always accepted."
    ]
  },
  "pr-poisson.legacy-1": {
    "source": [
      "분당 평균 2회인 균질 포아송 과정에서 3분간 사건 수의 기댓값은?",
      "길이 t인 구간의 평균 사건 수는 비율과 t의 곱이다.",
      "6",
      "2/3",
      "1.5"
    ],
    "en": [
      "In a homogeneous Poisson process with an average rate of two events per minute, what is the expected number of events in three minutes?",
      "The expected number of events in an interval of length \\(t\\) is the rate multiplied by \\(t\\).",
      "6",
      "\\(2/3\\)",
      "1.5"
    ]
  },
  "pr-poisson.legacy-2": {
    "source": [
      "비율 3인 균질 포아송 과정에서 첫 도착까지의 평균 시간은?",
      "도착 간격은 비율 3의 지수분포를 따른다.",
      "1/3",
      "3",
      "9"
    ],
    "en": [
      "In a homogeneous Poisson process of rate three, what is the mean waiting time until the first arrival?",
      "The interarrival times have an exponential distribution with rate three.",
      "\\(1/3\\)",
      "3",
      "9"
    ]
  },
  "pr-poisson.legacy-3": {
    "source": [
      "비율 2인 균질 포아송 과정에서 길이 1인 구간에 사건이 없을 확률은?",
      "평균 2인 포아송 분포의 0에서의 확률이다.",
      "exp(−2)",
      "1−exp(−2)",
      "2exp(−2)"
    ],
    "en": [
      "In a homogeneous Poisson process of rate two, what is the probability of no events in an interval of length one?",
      "It is the probability of zero in a Poisson distribution of mean two.",
      "\\(\\exp(-2)\\)",
      "\\(1-\\exp(-2)\\)",
      "\\(2\\exp(-2)\\)"
    ]
  },
  "pr-poisson.legacy-4": {
    "source": [
      "서로 독립인 비율 2와 5의 포아송 과정을 합치면 새 비율은?",
      "독립인 구간별 포아송 사건 수를 더하면 평균이 합쳐진다.",
      "7",
      "10",
      "3"
    ],
    "en": [
      "If two independent Poisson processes with rates two and five are superimposed, what is the new rate?",
      "When independent Poisson counts over an interval are added, their means add.",
      "7",
      "10",
      "3"
    ]
  },
  "pr-poisson.legacy-5": {
    "source": [
      "비율 10인 포아송 과정에서 각 도착을 독립적으로 확률 0.3으로 표시한다. 표시된 과정의 비율은?",
      "독립 솎아내기에서 표시된 과정은 원래 비율에 표시확률을 곱한 포아송 과정이다.",
      "3",
      "7",
      "0.3"
    ],
    "en": [
      "Each arrival in a Poisson process of rate ten is independently marked with probability \\(0.3\\). What is the rate of the marked process?",
      "Under independent thinning, the marked process is Poisson with rate equal to the original rate times the marking probability.",
      "3",
      "7",
      "0.3"
    ]
  },
  "pr-categorical.legacy-1": {
    "source": [
      "3×4 분할표에서 행과 열의 독립성을 검정한다. 통상적인 카이제곱 검정 자유도는?",
      "(행 수−1)(열 수−1)=2×3이다.",
      "6",
      "12",
      "7"
    ],
    "en": [
      "In a \\(3\\times4\\) contingency table, independence of rows and columns is tested. What are the degrees of freedom of the usual chi-square test?",
      "The degrees of freedom are (number of rows minus one) times (number of columns minus one), giving \\(2\\times3\\).",
      "6",
      "12",
      "7"
    ]
  },
  "pr-categorical.legacy-2": {
    "source": [
      "전체 100명 중 행 합계 20, 열 합계 30이다. 독립 가설에서 해당 칸의 기대도수는?",
      "독립 가정의 적합 기대도수는 행 합계와 열 합계의 곱을 전체로 나눈다.",
      "6",
      "50",
      "15"
    ],
    "en": [
      "Of 100 individuals, the row total is 20 and the column total is 30. Under the independence hypothesis, what is the expected count in that cell?",
      "The fitted expected count under independence is the product of the row and column totals divided by the overall total.",
      "6",
      "50",
      "15"
    ]
  },
  "pr-categorical.legacy-3": {
    "source": [
      "관측도수 14, 기대도수 10인 칸의 피어슨 카이제곱 통계량 기여분은?",
      "관측과 기대의 차이 4를 제곱해 기대도수 10으로 나눈다.",
      "1.6",
      "0.4",
      "16"
    ],
    "en": [
      "A cell has observed count 14 and expected count 10. What is its contribution to Pearson's chi-square statistic?",
      "Square the observed-minus-expected difference of four and divide by the expected count of ten.",
      "1.6",
      "0.4",
      "16"
    ]
  },
  "pr-categorical.legacy-4": {
    "source": [
      "두 독립 집단의 분포가 같은지 순열검정한다. 귀무가설에서 교환가능한 것은?",
      "동일분포의 독립 관측치는 귀무가설 아래 집단 배정 라벨을 바꿔도 결합법칙이 같다.",
      "관측치의 집단 라벨",
      "관측값의 수치와 단위",
      "집단별 관측치의 총개수"
    ],
    "en": [
      "A permutation test compares whether two independent groups have the same distribution. What is exchangeable under the null hypothesis?",
      "Under the null, the joint distribution of independent, identically distributed observations is unchanged when the group assignment labels are permuted.",
      "The group labels of the observations",
      "The numerical values and units of the observations",
      "The total number of observations in each group"
    ]
  },
  "pr-categorical.legacy-5": {
    "source": [
      "윌콕슨 순위합 검정에서 두 집단의 관측값을 합친 다음 무엇을 계산하는가?",
      "합친 표본의 순위를 구하고 한 집단에 속한 순위의 합을 통계량으로 쓴다.",
      "각 값의 순위",
      "각 값의 제곱근",
      "각 집단 평균의 로그"
    ],
    "en": [
      "In the Wilcoxon rank-sum test, what is calculated after pooling the observations from both groups?",
      "Rank the pooled sample and use the sum of the ranks belonging to one group as the statistic.",
      "The rank of each value",
      "The square root of each value",
      "The logarithm of each group mean"
    ]
  },
  "pr-sim.legacy-1": {
    "source": [
      "독립 모의실험 1,000회 중 사건이 230번 발생했다. 몬테카를로 확률 추정값은?",
      "사건 지시변수의 표본평균인 230/1000을 쓴다.",
      "0.23",
      "2.3",
      "0.77"
    ],
    "en": [
      "An event occurs 230 times in 1,000 independent simulations. What is the Monte Carlo estimate of its probability?",
      "Use \\(230/1000\\), the sample mean of the event indicators.",
      "0.23",
      "2.3",
      "0.77"
    ]
  },
  "pr-sim.legacy-2": {
    "source": [
      "독립 모의표본에서 몬테카를로 평균의 표준오차를 절반으로 줄이려면 반복수를 몇 배로 하는가?",
      "표준오차가 반복수의 제곱근에 반비례한다.",
      "4배",
      "2배",
      "8배"
    ],
    "en": [
      "For independent simulated observations, by what factor must the number of repetitions increase to halve the standard error of a Monte Carlo mean?",
      "The standard error is inversely proportional to the square root of the number of repetitions.",
      "A factor of four",
      "A factor of two",
      "A factor of eight"
    ]
  },
  "pr-sim.legacy-3": {
    "source": [
      "U가 (0,1)의 균등분포다. 비율 λ의 지수변수를 만드는 변환은? (λ>0)",
      "지수분포의 꼬리확률 exp(−λx)를 균등변수에 대응시킨다.",
      "−log(U)/λ",
      "λU",
      "U²/λ"
    ],
    "en": [
      "Let \\(U\\) be uniform on \\((0,1)\\). Which transformation produces an exponential random variable with rate \\(\\lambda>0\\)?",
      "Match the exponential tail probability \\(\\exp(-\\lambda x)\\) to the uniform variable.",
      "\\(-\\log(U)/\\lambda\\)",
      "\\(\\lambda U\\)",
      "\\(U^2/\\lambda\\)"
    ]
  },
  "pr-sim.legacy-4": {
    "source": [
      "중요도표집에서 목표밀도 f 대신 제안밀도 g에서 뽑는다. g>0인 지점의 표준 가중치는?",
      "g에 대한 적분에서 f에 대한 적분으로 바꾸는 밀도비다.",
      "f/g",
      "g/f",
      "f+g"
    ],
    "en": [
      "In importance sampling, draws are taken from a proposal density \\(g\\) instead of the target density \\(f\\). What is the standard weight at a point where \\(g>0\\)?",
      "It is the density ratio that converts integration with respect to \\(g\\) into integration with respect to \\(f\\).",
      "\\(f/g\\)",
      "\\(g/f\\)",
      "\\(f+g\\)"
    ]
  },
  "pr-sim.legacy-5": {
    "source": [
      "거절표집에서 f(x) ≤ M g(x)이고 두 밀도가 정규화되어 있다. 평균 수락확률은?",
      "제안밀도 g에 대해 수락확률 f/(Mg)를 적분하면 1/M이다.",
      "1/M",
      "M",
      "1/M²"
    ],
    "en": [
      "In rejection sampling, suppose \\(f(x)\\le Mg(x)\\) and both densities are normalized. What is the average acceptance probability?",
      "Integrating the acceptance probability \\(f/(Mg)\\) against the proposal density \\(g\\) gives \\(1/M\\).",
      "\\(1/M\\)",
      "\\(M\\)",
      "\\(1/M^2\\)"
    ]
  },
  "pr-sums.legacy-1": {
    "source": [
      "독립인 포아송(2), 포아송(4) 변수의 합은?",
      "독립 포아송 합의 비율 모수는 합산된다.",
      "포아송(6)",
      "포아송(8)",
      "이항(6,1/2)"
    ],
    "en": [
      "What is the distribution of the sum of independent Poisson\\((2)\\) and Poisson\\((4)\\) random variables?",
      "The rate parameters of independent Poisson variables add when the variables are summed.",
      "Poisson\\((6)\\)",
      "Poisson\\((8)\\)",
      "Binomial\\((6,1/2)\\)"
    ]
  },
  "pr-sums.legacy-2": {
    "source": [
      "독립이고 분산이 2와 5인 두 변수 합의 분산은?",
      "독립이면 공분산항이 0이라 분산을 더한다.",
      "7",
      "10",
      "3"
    ],
    "en": [
      "What is the variance of the sum of two independent variables with variances two and five?",
      "Independence makes the covariance term zero, so the variances add.",
      "7",
      "10",
      "3"
    ]
  },
  "pr-sums.legacy-3": {
    "source": [
      "공정한 주사위 두 개를 독립적으로 던져 합이 7일 확률은?",
      "가능한 36개 순서쌍 중 6개가 합 7이다.",
      "1/6",
      "1/12",
      "7/36"
    ],
    "en": [
      "Two fair dice are rolled independently. What is the probability that their sum is seven?",
      "Of the 36 possible ordered pairs, six sum to seven.",
      "\\(1/6\\)",
      "\\(1/12\\)",
      "\\(7/36\\)"
    ]
  },
  "pr-sums.legacy-4": {
    "source": [
      "독립 이산변수 X,Y의 합이 k일 확률을 구하는 방법은?",
      "서로소인 합의 각 분해를 독립성으로 계산하는 합성곱이다.",
      "모든 j에 대해 P(X=j)P(Y=k−j)를 합산",
      "P(X=k)P(Y=k)만 계산",
      "두 누적분포를 더함"
    ],
    "en": [
      "How can the probability that the sum of independent discrete random variables \\(X,Y\\) equals \\(k\\) be calculated?",
      "This is a convolution, using independence to calculate the probabilities of mutually exclusive decompositions of the sum.",
      "Sum \\(P(X=j)P(Y=k-j)\\) over all \\(j\\).",
      "Calculate only \\(P(X=k)P(Y=k)\\).",
      "Add the two cumulative distribution functions."
    ]
  },
  "pr-sums.legacy-5": {
    "source": [
      "Var(X)=Var(Y)=1, Cov(X,Y)=0.5이면 Var(X+Y)는?",
      "두 분산의 합에 공분산의 두 배를 더한다.",
      "3",
      "2",
      "2.5"
    ],
    "en": [
      "If \\(\\operatorname{Var}(X)=\\operatorname{Var}(Y)=1\\) and \\(\\operatorname{Cov}(X,Y)=0.5\\), what is \\(\\operatorname{Var}(X+Y)\\)?",
      "Add twice the covariance to the sum of the two variances.",
      "3",
      "2",
      "2.5"
    ]
  },
  "pr-model.legacy-1": {
    "source": [
      "성공확률 p 하나로 가능한 모든 베르누이 분포를 표현한다. 이 모형은?",
      "미지 분포가 실수 모수 하나로 정해진다.",
      "유한차원 모수모형",
      "항상 비모수모형",
      "결정론적 모형"
    ],
    "en": [
      "All Bernoulli distributions are parameterized by a single success probability \\(p\\). What kind of model is this?",
      "The unknown distribution is determined by one real parameter.",
      "A finite-dimensional parametric model",
      "Always a nonparametric model",
      "A deterministic model"
    ]
  },
  "pr-model.legacy-2": {
    "source": [
      "통계량을 올바르게 설명하는 것은?",
      "추정이나 검정에 쓰는 통계량은 알려지지 않은 모수를 입력으로 요구하지 않는다.",
      "관측 표본만으로 계산하는 함수",
      "참 모수값이 반드시 필요한 함수",
      "모집단 자체"
    ],
    "en": [
      "Which statement correctly describes a statistic?",
      "A statistic used for estimation or testing does not require an unknown parameter as an input.",
      "A function calculated solely from the observed sample",
      "A function that necessarily requires the true parameter value",
      "The population itself"
    ]
  },
  "pr-model.legacy-3": {
    "source": [
      "서로 다른 두 모수값이 정확히 같은 관측분포를 만든다. 문제가 되는 성질은?",
      "관측분포만으로 두 모수값을 구별할 수 없다.",
      "식별가능성",
      "표본의 유한성",
      "관측값의 정렬 가능성"
    ],
    "en": [
      "Two distinct parameter values yield exactly the same distribution of observations. Which property is at issue?",
      "The two parameter values cannot be distinguished using the distribution of observations alone.",
      "Identifiability",
      "Finiteness of the sample",
      "The ability to sort the observations"
    ]
  },
  "pr-model.legacy-4": {
    "source": [
      "자료를 훈련·테스트 집합으로 나누는 주된 목적은?",
      "학습 과정에 쓰지 않은 표본으로 일반화 오차를 평가한다.",
      "새 관측에 대한 예측 성능을 추정",
      "훈련오차를 항상 0으로 만들기",
      "관측치가 자동으로 독립이 되게 하기"
    ],
    "en": [
      "What is the main purpose of splitting data into training and test sets?",
      "Evaluate generalization error on a sample that was not used in training.",
      "To estimate predictive performance on new observations",
      "To always make the training error zero",
      "To automatically make the observations independent"
    ]
  },
  "pr-model.legacy-5": {
    "source": [
      "모집단 평균을 범위로 추정해 표본 변동성을 표현하는 대표적 방법은?",
      "신뢰구간은 반복 표집에서의 포괄률을 기준으로 설계한다.",
      "신뢰구간",
      "단일 최대우도값",
      "표본 정렬"
    ],
    "en": [
      "What is a standard way to express sampling variability by estimating a population mean with a range of values?",
      "Confidence intervals are designed according to their coverage probability under repeated sampling.",
      "A confidence interval",
      "A single maximum likelihood estimate",
      "Sorting the sample"
    ]
  },
  "pr-ecdf.legacy-1": {
    "source": [
      "자료 1,2,2,5의 경험분포함수 Fₙ(2)는?",
      "네 관측 중 세 개가 2 이하다.",
      "3/4",
      "1/2",
      "1/4"
    ],
    "en": [
      "For the data \\(1,2,2,5\\), what is the empirical distribution function \\(F_n(2)\\)?",
      "Three of the four observations are at most two.",
      "\\(3/4\\)",
      "\\(1/2\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-ecdf.legacy-2": {
    "source": [
      "중복 없는 표본 n개로 만든 경험분포함수가 각 관측점에서 뛰는 크기는?",
      "각 관측에 동일한 질량 1/n을 둔다.",
      "1/n",
      "1/n²",
      "n"
    ],
    "en": [
      "For an empirical distribution function based on \\(n\\) distinct observations, how large is its jump at each observation?",
      "Each observation is assigned the same mass \\(1/n\\).",
      "\\(1/n\\)",
      "\\(1/n^2\\)",
      "\\(n\\)"
    ]
  },
  "pr-ecdf.legacy-3": {
    "source": [
      "평균 함수 T(F)=∫x dF(x)의 플러그인 추정량은?",
      "F에 경험분포를 대입하면 각 관측에 1/n의 가중치를 주는 평균이다.",
      "표본평균",
      "표본범위",
      "표본크기"
    ],
    "en": [
      "What is the plug-in estimator of the mean functional \\(T(F)=\\int x\\,dF(x)\\)?",
      "Substituting the empirical distribution for \\(F\\) gives an average that assigns weight \\(1/n\\) to each observation.",
      "The sample mean",
      "The sample range",
      "The sample size"
    ]
  },
  "pr-ecdf.legacy-4": {
    "source": [
      "분포함수의 한 점 x에 대해 nFₙ(x)의 분포는? (독립 동일분포 표본)",
      "각 관측이 x 이하인지 나타내는 독립 베르누이 지시변수를 더한다.",
      "이항(n,F(x))",
      "포아송(F(x))",
      "표준정규"
    ],
    "en": [
      "For a fixed point \\(x\\) of the distribution function, what is the distribution of \\(nF_n(x)\\) for an independent, identically distributed sample?",
      "Sum the independent Bernoulli indicators of whether each observation is at most \\(x\\).",
      "Binomial\\((n,F(x))\\)",
      "Poisson\\((F(x))\\)",
      "Standard normal"
    ]
  },
  "pr-ecdf.legacy-5": {
    "source": [
      "x를 고정하고 F(x)=0.5, n=100이라 하자. Fₙ(x)의 표준오차는?",
      "분산은 0.5(1−0.5)/100=0.0025이다.",
      "0.05",
      "0.25",
      "0.005"
    ],
    "en": [
      "Fix \\(x\\), with \\(F(x)=0.5\\) and \\(n=100\\). What is the standard error of \\(F_n(x)\\)?",
      "The variance is \\(0.5(1-0.5)/100=0.0025\\).",
      "0.05",
      "0.25",
      "0.005"
    ]
  },
  "pr-bootstrap.legacy-1": {
    "source": [
      "표본 크기가 n인 비모수 부트스트랩에서 한 복제표본은 어떻게 만드는가?",
      "경험분포를 모집단의 대용으로 삼아 독립적으로 재표집한다.",
      "원표본에서 복원 추출로 n개 뽑기",
      "원표본 전체를 순서만 섞기",
      "모집단에서 비복원으로 n개 뽑기"
    ],
    "en": [
      "In a nonparametric bootstrap with sample size \\(n\\), how is one bootstrap replicate sample constructed?",
      "Resample independently, using the empirical distribution as a stand-in for the population distribution.",
      "Draw \\(n\\) observations with replacement from the original sample.",
      "Only shuffle the order of the entire original sample.",
      "Draw \\(n\\) observations without replacement from the population."
    ]
  },
  "pr-bootstrap.legacy-2": {
    "source": [
      "크기 4인 원표본에서 복원추출로 크기 4인 부트스트랩 표본을 만든다. 특정 관측 인덱스가 한 번도 선택되지 않을 확률은?",
      "독립 복원추출 네 번 모두 해당 관측치를 피해야 한다.",
      "(3/4)⁴",
      "1/4",
      "3/4"
    ],
    "en": [
      "A bootstrap sample of size four is drawn with replacement from an original sample of size four. What is the probability that a particular observation index is never selected?",
      "All four independent draws with replacement must avoid that observation.",
      "\\((3/4)^4\\)",
      "\\(1/4\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-bootstrap.legacy-3": {
    "source": [
      "부트스트랩으로 통계량의 표준오차를 추정하려면 반복 통계량들의 무엇을 쓰는가?",
      "복제 통계량들의 흩어짐이 원 추정량의 표집 변동성을 근사한다.",
      "표준편차",
      "최댓값",
      "표준편차를 반복수로 나눈 값"
    ],
    "en": [
      "To estimate the standard error of a statistic by bootstrap, which quantity from the replicate statistics is used?",
      "The spread of the replicate statistics approximates the sampling variability of the original estimator.",
      "Their standard deviation",
      "Their maximum",
      "Their standard deviation divided by the number of replicates"
    ]
  },
  "pr-bootstrap.legacy-4": {
    "source": [
      "95% 백분위 부트스트랩 구간은 복제 통계량의 어떤 분위수를 사용하는가?",
      "양꼬리에 각각 2.5%를 남긴 중앙 구간을 사용한다.",
      "2.5%, 97.5%",
      "5%, 95%",
      "0%, 95%"
    ],
    "en": [
      "Which percentiles of the replicate statistics are used for a 95% percentile bootstrap interval?",
      "Use the central interval leaving 2.5% in each tail.",
      "2.5th and 97.5th percentiles",
      "5th and 95th percentiles",
      "0th and 95th percentiles"
    ]
  },
  "pr-bootstrap.legacy-5": {
    "source": [
      "부트스트랩 반복수 B만 늘릴 때 직접 줄어드는 오차는?",
      "원자료는 그대로이고 경험분포에서 계산한 근사의 반복 정밀도만 높아진다.",
      "재표집을 유한 번 한 몬테카를로 오차",
      "원자료의 측정 편향",
      "원표본의 표집오차 전부"
    ],
    "en": [
      "If only the number \\(B\\) of bootstrap replicates is increased, which error is directly reduced?",
      "The original data remain unchanged; only the precision of the approximation computed by repeated sampling from the empirical distribution improves.",
      "Monte Carlo error due to a finite number of resamples",
      "Measurement bias in the original data",
      "All sampling error in the original sample"
    ]
  },
  "pr-parametric.legacy-1": {
    "source": [
      "독립 표본의 우도는 각 관측의 모형 밀도를 어떻게 결합하는가?",
      "독립 관측들의 결합밀도가 주변밀도들의 곱이다.",
      "곱한다",
      "중앙값을 구한다",
      "최댓값만 고른다"
    ],
    "en": [
      "How does the likelihood of an independent sample combine the model densities of the individual observations?",
      "The joint density of independent observations is the product of their marginal densities.",
      "Multiply them.",
      "Take their median.",
      "Select only the maximum."
    ]
  },
  "pr-parametric.legacy-2": {
    "source": [
      "로그우도 ℓ(θ)의 점수함수는?",
      "우도 최대화의 내부 정상점을 찾는 데 쓰는 모수 미분이다.",
      "θ에 대한 ℓ의 일차 도함수",
      "관측량에 대한 ℓ의 도함수",
      "ℓ의 제곱"
    ],
    "en": [
      "What is the score function of the log-likelihood \\(\\ell(\\theta)\\)?",
      "It is the parameter derivative used to locate interior stationary points in likelihood maximization.",
      "The first derivative of \\(\\ell\\) with respect to \\(\\theta\\)",
      "The derivative of \\(\\ell\\) with respect to the observed quantity",
      "The square of \\(\\ell\\)"
    ]
  },
  "pr-parametric.legacy-3": {
    "source": [
      "정규성 조건 아래 독립 동일분포 표본 하나의 피셔 정보가 I이다. n개의 정보는?",
      "독립 관측의 점수들이 더해지고 정보가 가산적이다.",
      "nI",
      "I/n",
      "√n I"
    ],
    "en": [
      "Under regularity conditions, one observation from an independent, identically distributed sample has Fisher information \\(I\\). What is the information in \\(n\\) observations?",
      "The scores of independent observations add, and information is additive.",
      "\\(nI\\)",
      "\\(I/n\\)",
      "\\(\\sqrt n\\,I\\)"
    ]
  },
  "pr-parametric.legacy-4": {
    "source": [
      "성공확률 p의 최대우도 추정값이 0.4이다. θ=2p의 최대우도 추정값은?",
      "일대일 재매개화에 대한 최대우도 추정의 불변성을 적용한다.",
      "0.8",
      "0.2",
      "0.16"
    ],
    "en": [
      "The maximum likelihood estimate of a success probability \\(p\\) is \\(0.4\\). What is the maximum likelihood estimate of \\(\\theta=2p\\)?",
      "Apply the invariance of maximum likelihood estimation under a one-to-one reparameterization.",
      "0.8",
      "0.2",
      "0.16"
    ]
  },
  "pr-parametric.legacy-5": {
    "source": [
      "표준오차가 0.1인 점추정값 2에 정규근사로 95% 왈드 구간을 붙이면?",
      "2에서 양쪽으로 1.96×0.1만큼 간다.",
      "[1.804, 2.196]",
      "[1.9, 2.1]",
      "[0.04, 3.96]"
    ],
    "en": [
      "Using a normal approximation, what is the 95% Wald interval for a point estimate of two with standard error \\(0.1\\)?",
      "Extend \\(1.96\\times0.1\\) in both directions from two.",
      "\\([1.804,2.196]\\)",
      "\\([1.9,2.1]\\)",
      "\\([0.04,3.96]\\)"
    ]
  },
  "pr-bayes.legacy-1": {
    "source": [
      "베르누이 성공확률의 사전분포가 Beta(2,3)이다. 성공 4, 실패 1을 보았다. 사후분포는?",
      "베타-베르누이 켤레성으로 성공 수와 실패 수를 각 모수에 더한다.",
      "Beta(6,4)",
      "Beta(3,7)",
      "Beta(8,3)"
    ],
    "en": [
      "The prior distribution for a Bernoulli success probability is \\(\\operatorname{Beta}(2,3)\\). Four successes and one failure are observed. What is the posterior distribution?",
      "By beta–Bernoulli conjugacy, add the numbers of successes and failures to the respective parameters.",
      "\\(\\operatorname{Beta}(6,4)\\)",
      "\\(\\operatorname{Beta}(3,7)\\)",
      "\\(\\operatorname{Beta}(8,3)\\)"
    ]
  },
  "pr-bayes.legacy-2": {
    "source": [
      "사후분포가 Beta(6,4)라면 다음 베르누이 시행의 사후예측 성공확률은?",
      "사후예측에서 성공확률 p를 사후분포로 평균내면 6/(6+4)이다.",
      "0.6",
      "0.4",
      "1.5"
    ],
    "en": [
      "If the posterior distribution is \\(\\operatorname{Beta}(6,4)\\), what is the posterior predictive probability of success on the next Bernoulli trial?",
      "Average the success probability \\(p\\) over the posterior distribution to obtain \\(6/(6+4)\\).",
      "0.6",
      "0.4",
      "1.5"
    ]
  },
  "pr-bayes.legacy-3": {
    "source": [
      "모수 θ의 사후밀도는 θ에 대해 무엇에 비례하는가?",
      "베이즈 정리에서 자료의 주변확률은 θ에 관한 정규화 상수다.",
      "우도 × 사전밀도",
      "우도 + 사전밀도",
      "우도 / 사전밀도"
    ],
    "en": [
      "As a function of the parameter \\(\\theta\\), what is its posterior density proportional to?",
      "In Bayes' theorem, the marginal probability of the data is the normalizing constant with respect to \\(\\theta\\).",
      "Likelihood times prior density",
      "Likelihood plus prior density",
      "Likelihood divided by prior density"
    ]
  },
  "pr-bayes.legacy-4": {
    "source": [
      "95% 사후 신용구간의 의미는?",
      "베이지안 구간은 자료를 관측한 뒤의 모수 분포에서 확률질량을 잰다.",
      "관측 자료에 조건부인 모수의 사후확률이 0.95인 구간",
      "구간 내의 모든 점이 같은 확률을 갖는다는 뜻",
      "다음 관측이 반드시 들어가는 구간"
    ],
    "en": [
      "What is the meaning of a 95% posterior credible interval?",
      "A Bayesian interval measures probability mass in the parameter distribution after observing the data.",
      "An interval containing the parameter with posterior probability \\(0.95\\), conditional on the observed data",
      "Every point in the interval has the same probability.",
      "An interval that necessarily contains the next observation"
    ]
  },
  "pr-bayes.legacy-5": {
    "source": [
      "가설 A 대 B의 사전 오즈가 2이고 A 대 B의 베이즈 인자가 3이다. 사후 오즈는?",
      "사후 오즈는 사전 오즈와 주변우도비의 곱이다.",
      "6",
      "5",
      "2/3"
    ],
    "en": [
      "The prior odds for hypothesis \\(A\\) versus \\(B\\) are two, and the Bayes factor for \\(A\\) versus \\(B\\) is three. What are the posterior odds?",
      "Posterior odds are the product of prior odds and the marginal likelihood ratio.",
      "6",
      "5",
      "\\(2/3\\)"
    ]
  },
  "pr-decision.legacy-1": {
    "source": [
      "θ의 사후평균이 3, 중앙값이 2이다. 제곱오차 손실에서 베이즈 추정은?",
      "사후 기대 제곱오차를 최소화하는 값은 사후평균이다.",
      "3",
      "2",
      "5"
    ],
    "en": [
      "The posterior mean of \\(\\theta\\) is 3 and its median is 2. What is the Bayes estimate under squared-error loss?",
      "The posterior mean minimizes posterior expected squared error.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(5\\)"
    ]
  },
  "pr-decision.legacy-2": {
    "source": [
      "절대오차 손실에서 사후 기대손실을 최소화하는 추정량은?",
      "절대편차의 기댓값은 분포의 중앙값에서 최소화된다.",
      "사후 중앙값",
      "사후 분산",
      "사후 최솟값"
    ],
    "en": [
      "Which estimator minimizes posterior expected loss under absolute-error loss?",
      "The expected absolute deviation is minimized at a median of the distribution.",
      "Posterior median",
      "Posterior variance",
      "Posterior minimum"
    ]
  },
  "pr-decision.legacy-3": {
    "source": [
      "두 클래스 사후확률이 각각 0.7, 0.3이다. 오분류 비용이 같으면 최적 선택은?",
      "더 큰 사후확률의 클래스를 고르면 오분류 확률이 최소다.",
      "첫째 클래스",
      "둘째 클래스",
      "항상 기권"
    ],
    "en": [
      "Two classes have posterior probabilities 0.7 and 0.3, respectively. What is the optimal choice if misclassification costs are equal?",
      "Choosing the class with greater posterior probability minimizes the probability of misclassification.",
      "The first class",
      "The second class",
      "Always abstain"
    ]
  },
  "pr-decision.legacy-4": {
    "source": [
      "모든 모수에서 다른 규칙보다 위험이 작거나 같고 적어도 한 모수에서 더 작다면, 후자의 규칙은?",
      "다른 규칙에 지배되는 규칙은 허용적이지 않다.",
      "비허용적이다",
      "항상 베이즈 규칙이다",
      "반드시 최소최대 규칙이다"
    ],
    "en": [
      "If one rule has risk no greater than another rule for every parameter value and strictly smaller risk for at least one parameter value, what can be said of the latter rule?",
      "A rule dominated by another rule is not admissible.",
      "It is inadmissible.",
      "It is always a Bayes rule.",
      "It must be a minimax rule."
    ]
  },
  "pr-decision.legacy-5": {
    "source": [
      "최소최대 결정규칙은 무엇을 최소화하는가?",
      "각 규칙의 최대 위험을 비교해 가장 작은 것을 고른다.",
      "모수 전반의 최악 위험",
      "특정 사전분포의 평균 위험만",
      "관측값의 최댓값"
    ],
    "en": [
      "What does a minimax decision rule minimize?",
      "Compare the maximum risks of the rules and choose the smallest.",
      "Worst-case risk over parameter values",
      "Only the average risk under a particular prior",
      "The maximum observation"
    ]
  },
  "pr-logistic.legacy-1": {
    "source": [
      "로지스틱 회귀의 선형예측값이 0이면 예측 성공확률은?",
      "오즈가 exp(0)=1이면 성공과 실패 확률이 같다.",
      "1/2",
      "0",
      "1"
    ],
    "en": [
      "If the linear predictor in logistic regression is 0, what is the predicted probability of success?",
      "When the odds are \\(\\exp(0)=1\\), success and failure are equally probable.",
      "\\(1/2\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "pr-logistic.legacy-2": {
    "source": [
      "다른 변수가 일정하고 로지스틱 계수가 log 2이다. x가 1 늘 때 오즈는?",
      "로그 오즈가 log 2만큼 늘어 오즈는 exp(log 2)배 된다.",
      "2배",
      "항상 확률이 2배",
      "1/2배"
    ],
    "en": [
      "Holding other variables fixed, suppose a logistic regression coefficient is \\(\\log 2\\). How do the odds change when \\(x\\) increases by 1?",
      "The log odds increase by \\(\\log 2\\), so the odds are multiplied by \\(\\exp(\\log 2)\\).",
      "They double.",
      "The probability always doubles.",
      "They are halved."
    ]
  },
  "pr-logistic.legacy-3": {
    "source": [
      "이항반응에서 오즈가 3이면 성공확률은?",
      "p/(1−p)=3을 풀면 p=3/4다.",
      "3/4",
      "1/3",
      "3/2"
    ],
    "en": [
      "If the odds for a binary response are 3, what is the probability of success?",
      "Solving \\(p/(1-p)=3\\) gives \\(p=3/4\\).",
      "\\(3/4\\)",
      "\\(1/3\\)",
      "\\(3/2\\)"
    ]
  },
  "pr-logistic.legacy-4": {
    "source": [
      "선형회귀와 로지스틱 회귀에서 같은 xβ가 각각 직접 모델링하는 값은?",
      "일반 선형회귀는 평균에 항등 링크를, 로지스틱 회귀는 성공확률에 로짓 링크를 쓴다.",
      "조건부 평균과 로그 오즈",
      "분산과 확률밀도",
      "둘 다 항상 확률"
    ],
    "en": [
      "What does the same linear predictor \\(x\\beta\\) directly model in linear regression and logistic regression, respectively?",
      "Ordinary linear regression uses the identity link for the mean; logistic regression uses the logit link for the success probability.",
      "Conditional mean and log odds",
      "Variance and probability density",
      "Both are always probabilities"
    ]
  },
  "pr-logistic.legacy-5": {
    "source": [
      "로지스틱 모델의 예측확률이 0.8인데 실제 결과는 0이다. 이 관측의 우도 기여는?",
      "실패 관측의 우도는 예측 실패확률 1−0.8이다.",
      "0.2",
      "0.8",
      "0"
    ],
    "en": [
      "A logistic model predicts probability 0.8, but the observed outcome is 0. What is this observation's contribution to the likelihood?",
      "The likelihood contribution of a failure is the predicted failure probability \\(1-0.8\\).",
      "\\(0.2\\)",
      "\\(0.8\\)",
      "\\(0\\)"
    ]
  },
  "pr-multivar.legacy-1": {
    "source": [
      "공분산행렬의 대각 성분은 무엇인가?",
      "Cov(Xᵢ,Xᵢ)는 Var(Xᵢ)다.",
      "각 성분의 분산",
      "서로 다른 성분의 평균 차",
      "항상 1"
    ],
    "en": [
      "What are the diagonal entries of a covariance matrix?",
      "\\(\\operatorname{Cov}(X_i,X_i)=\\operatorname{Var}(X_i)\\).",
      "The variance of each component",
      "Differences between means of distinct components",
      "Always 1"
    ]
  },
  "pr-multivar.legacy-2": {
    "source": [
      "열벡터 X의 공분산이 Σ이면 상수벡터 a에 대해 aᵀX의 분산은?",
      "선형결합의 분산에 모든 가중 공분산항이 더해진다.",
      "aᵀΣa",
      "aᵀa",
      "Σ의 행렬식"
    ],
    "en": [
      "If the column vector \\(X\\) has covariance matrix \\(\\Sigma\\), what is the variance of \\(a^TX\\) for a constant vector \\(a\\)?",
      "The variance of a linear combination sums all weighted covariance terms.",
      "\\(a^T\\Sigma a\\)",
      "\\(a^Ta\\)",
      "The determinant of \\(\\Sigma\\)"
    ]
  },
  "pr-multivar.legacy-3": {
    "source": [
      "공동정규인 두 변수의 공분산이 0이다. 이때 보장되는 것은?",
      "공동정규 모형에서는 교차 공분산이 0일 때 결합법칙이 분리된다.",
      "독립이다",
      "두 변수가 같다",
      "두 분산이 모두 0이다"
    ],
    "en": [
      "Two jointly normal variables have zero covariance. What is guaranteed?",
      "In a jointly normal model, zero cross-covariance implies that the joint distribution factors.",
      "They are independent.",
      "The two variables are equal.",
      "Both variances are zero."
    ]
  },
  "pr-multivar.legacy-4": {
    "source": [
      "유한한 이차모멘트를 가진 벡터의 공분산행렬이 반드시 만족하는 성질은?",
      "어떤 실수벡터 a에 대해서도 aᵀΣa는 분산으로 0 이상이다.",
      "양의 준정부호",
      "모든 원소가 양수",
      "항상 가역"
    ],
    "en": [
      "What property must the covariance matrix of a vector with finite second moments satisfy?",
      "For every real vector \\(a\\), \\(a^T\\Sigma a\\) is a variance and is therefore nonnegative.",
      "Positive semidefiniteness",
      "Every entry is positive.",
      "It is always invertible."
    ]
  },
  "pr-multivar.legacy-5": {
    "source": [
      "상수벡터 c를 확률벡터 X에 더하면 공분산행렬은?",
      "평균을 빼면 상수 이동량이 없어져 중심화 벡터가 동일하다.",
      "그대로다",
      "c만큼 커진다",
      "항상 단위행렬이 된다"
    ],
    "en": [
      "What happens to the covariance matrix when a constant vector \\(c\\) is added to a random vector \\(X\\)?",
      "Subtracting the mean eliminates the constant shift, leaving the centered vector unchanged.",
      "It remains unchanged.",
      "It increases by \\(c\\).",
      "It always becomes the identity matrix."
    ]
  },
  "pr-independence.legacy-1": {
    "source": [
      "2×2 표의 모집단 칸 확률이 차례로 0.1,0.2,0.3,0.4이다. 교차곱비는? (대각 곱 / 비대각 곱)",
      "0.1×0.4를 0.2×0.3으로 나눈다.",
      "2/3",
      "3/2",
      "1"
    ],
    "en": [
      "The population cell probabilities of a \\(2\\times2\\) table are 0.1, 0.2, 0.3, and 0.4 in order. What is the cross-product ratio (diagonal product divided by off-diagonal product)?",
      "Divide \\(0.1\\times0.4\\) by \\(0.2\\times0.3\\).",
      "\\(2/3\\)",
      "\\(3/2\\)",
      "\\(1\\)"
    ]
  },
  "pr-independence.legacy-2": {
    "source": [
      "네 칸의 확률이 모두 양수인 2×2 분할표에서 독립 가설의 오즈비는?",
      "독립이면 행과 열의 주변확률 곱으로 각 칸이 표현되어 교차곱이 같다.",
      "1",
      "0",
      "무한대"
    ],
    "en": [
      "Under the independence hypothesis, what is the odds ratio of a \\(2\\times2\\) contingency table with all four cell probabilities positive?",
      "Under independence, each cell probability is a product of row and column marginal probabilities, so the cross-products are equal.",
      "\\(1\\)",
      "\\(0\\)",
      "Infinity"
    ]
  },
  "pr-independence.legacy-3": {
    "source": [
      "X,Y의 결합법칙에서 독립임을 나타내는 일반적 조건은?",
      "독립성은 모든 사건쌍에서의 확률 분해를 요구한다.",
      "모든 측정가능한 A,B에 대해 결합 사건 확률이 주변확률의 곱이다",
      "공분산만 0이다",
      "두 변수의 평균이 같다"
    ],
    "en": [
      "What general condition expresses independence in the joint distribution of \\(X,Y\\)?",
      "Independence requires probability factorization for every pair of events.",
      "For all measurable \\(A,B\\), the joint event probability is the product of the marginal probabilities.",
      "Only the covariance is zero.",
      "The two variables have the same mean."
    ]
  },
  "pr-independence.legacy-4": {
    "source": [
      "동전 두 개를 독립적으로 던진다. 첫 동전이 앞면인지와 두 동전이 같은 면인지 여부는? (공정한 동전)",
      "첫째가 앞면이든 뒷면이든 두 면이 같을 조건부 확률은 1/2다.",
      "독립이다",
      "항상 같다",
      "항상 반대다"
    ],
    "en": [
      "Two fair coins are tossed independently. What is the relationship between the event that the first coin is heads and the event that both coins show the same face?",
      "Whether the first coin is heads or tails, the conditional probability that the faces match is \\(1/2\\).",
      "They are independent.",
      "They are always identical.",
      "They are always opposite."
    ]
  },
  "pr-independence.legacy-5": {
    "source": [
      "독립 검정에서 p값이 0.4였다. 유의수준 0.05에서 올바른 표현은?",
      "큰 p값은 자료가 귀무모형과 심하게 모순되지 않는다는 뜻이다.",
      "독립 가설을 기각할 근거가 부족하다",
      "독립일 확률이 0.4다",
      "독립이 증명됐다"
    ],
    "en": [
      "An independence test yields a p-value of 0.4. Which statement is appropriate at significance level 0.05?",
      "A large p-value means that the data are not strongly inconsistent with the null model.",
      "There is insufficient evidence to reject independence.",
      "The probability of independence is 0.4.",
      "Independence has been proved."
    ]
  },
  "pr-causal.legacy-1": {
    "source": [
      "한 사람의 잠재결과가 Y(1)=8, Y(0)=5이다. 가법적 개인 처치효과 Y(1)−Y(0)는?",
      "같은 개인이 처치를 받을 때와 받지 않을 때의 결과 차이다.",
      "3",
      "13",
      "8/5"
    ],
    "en": [
      "An individual's potential outcomes are \\(Y(1)=8\\) and \\(Y(0)=5\\). What is the additive individual treatment effect \\(Y(1)-Y(0)\\)?",
      "It is the difference between the outcomes for the same individual with and without treatment.",
      "\\(3\\)",
      "\\(13\\)",
      "\\(8/5\\)"
    ]
  },
  "pr-causal.legacy-2": {
    "source": [
      "무작위 배정의 주된 인과추론상 역할은?",
      "무작위 배정은 설계상 배정 확률이 잠재결과에 의존하지 않게 한다.",
      "배정과 잠재결과를 독립으로 만든다",
      "개인의 두 잠재결과를 모두 관측하게 한다",
      "실제 두 집단의 평균이 늘 같게 한다"
    ],
    "en": [
      "What is the primary role of random assignment in causal inference?",
      "By design, random assignment makes assignment probabilities independent of potential outcomes.",
      "It makes assignment independent of potential outcomes.",
      "It allows both potential outcomes of an individual to be observed.",
      "It ensures the actual means of the two groups are always equal."
    ]
  },
  "pr-causal.legacy-3": {
    "source": [
      "관측 연구에서 처치와 결과 양쪽에 영향을 주는 사전 변수는 어떤 문제를 만들 수 있는가?",
      "공통 원인 때문에 단순 집단 차이에 처치 효과 외의 차이가 섞일 수 있다.",
      "교란",
      "완전한 무작위화",
      "항상 측정오류만"
    ],
    "en": [
      "In an observational study, what problem can arise from a pretreatment variable that influences both treatment and outcome?",
      "A common cause can introduce differences other than the treatment effect into a simple comparison of groups.",
      "Confounding",
      "Perfect randomization",
      "Only measurement error in every case"
    ]
  },
  "pr-causal.legacy-4": {
    "source": [
      "처치효과 식별을 위한 양의성 조건은?",
      "한 층에 비교 대상 처치가 전혀 없으면 자료만으로 두 결과를 대조하기 어렵다.",
      "비교할 각 공변량 층에서 두 처치 모두 양의 확률을 갖는다",
      "모든 결과가 양수다",
      "모든 처치효과가 양수다"
    ],
    "en": [
      "What is the positivity condition for identifying treatment effects?",
      "If a comparison treatment is entirely absent in a stratum, the data alone cannot readily contrast the two outcomes.",
      "Both treatments have positive probability in every covariate stratum being compared.",
      "All outcomes are positive.",
      "All treatment effects are positive."
    ]
  },
  "pr-causal.legacy-5": {
    "source": [
      "평균처치효과 ATE의 정의는?",
      "잠재결과 차이를 대상 모집단에 걸쳐 평균한다.",
      "E[Y(1)−Y(0)]",
      "E[Y(1)Y(0)]",
      "Var(Y(1)−Y(0))"
    ],
    "en": [
      "What is the definition of the average treatment effect (ATE)?",
      "Average the difference in potential outcomes over the target population.",
      "\\(E[Y(1)-Y(0)]\\)",
      "\\(E[Y(1)Y(0)]\\)",
      "\\(\\operatorname{Var}(Y(1)-Y(0))\\)"
    ]
  },
  "pr-dag.legacy-1": {
    "source": [
      "DAG X→M→Y 외에 다른 경로가 없다. M을 조건으로 하면 X와 Y의 경로는?",
      "연쇄의 비충돌점 M에 조건을 걸면 경로가 차단된다.",
      "차단된다",
      "새 충돌점이 된다",
      "양방향으로 바뀐다"
    ],
    "en": [
      "In a DAG with no path other than \\(X\\to M\\to Y\\), what happens to the path from \\(X\\) to \\(Y\\) when conditioning on \\(M\\)?",
      "Conditioning on a noncollider \\(M\\) in a chain blocks the path.",
      "It is blocked.",
      "It becomes a new collider.",
      "It becomes bidirectional."
    ]
  },
  "pr-dag.legacy-2": {
    "source": [
      "DAG X→C←Y 외에 다른 경로가 없다. C나 그 후손을 조건화하지 않을 때 X와 Y의 경로는?",
      "두 화살표가 만나는 충돌점은 기본적으로 경로를 차단한다.",
      "차단된다",
      "항상 열린다",
      "방향이 반전된다"
    ],
    "en": [
      "In a DAG with no path other than \\(X\\to C\\leftarrow Y\\), what happens to the path between \\(X\\) and \\(Y\\) when neither \\(C\\) nor its descendants are conditioned on?",
      "A collider at which two arrows meet blocks the path by default.",
      "It is blocked.",
      "It is always open.",
      "Its direction is reversed."
    ]
  },
  "pr-dag.legacy-3": {
    "source": [
      "DAG X←Z→Y에서 Z에 조건을 걸면 이 경로는?",
      "공통 원인 Z는 경로의 비충돌점이다.",
      "차단된다",
      "인과 방향이 뒤집힌다",
      "항상 강해진다"
    ],
    "en": [
      "In the DAG \\(X\\leftarrow Z\\to Y\\), what happens to this path when conditioning on \\(Z\\)?",
      "The common cause \\(Z\\) is a noncollider on the path.",
      "It is blocked.",
      "The causal direction is reversed.",
      "It always becomes stronger."
    ]
  },
  "pr-dag.legacy-4": {
    "source": [
      "연쇄 A→B→C의 DAG에 따른 결합밀도 분해는?",
      "각 노드의 부모가 주어졌을 때의 조건부분포를 곱한다.",
      "p(a)p(b given a)p(c given b)",
      "p(a)p(b)p(c)",
      "p(a given b)p(c)만"
    ],
    "en": [
      "What is the factorization of the joint density according to the DAG \\(A\\to B\\to C\\)?",
      "Multiply the conditional distributions of each node given its parents.",
      "\\(p(a)p(b\\mid a)p(c\\mid b)\\)",
      "\\(p(a)p(b)p(c)\\)",
      "Only \\(p(a\\mid b)p(c)\\)"
    ]
  },
  "pr-dag.legacy-5": {
    "source": [
      "방향 그래프가 DAG이기 위해 금지되는 것은?",
      "DAG의 A는 방향 순환이 없다는 뜻이다.",
      "방향을 따라 원점에 돌아오는 순환",
      "한 노드에 여러 부모가 있는 것",
      "분리된 두 성분이 있는 것"
    ],
    "en": [
      "What is forbidden in a directed acyclic graph (DAG)?",
      "The A in DAG means that there are no directed cycles.",
      "A cycle returning to its starting point along directed edges",
      "A node with multiple parents",
      "Two disconnected components"
    ]
  },
  "pr-ugraph.legacy-1": {
    "source": [
      "양의 결합분포의 무방향 그래프에서 직접 연결되지 않은 두 노드는 나머지 모든 노드가 주어지면 어떤 관계인가?",
      "쌍별 마르코프 성질에서 빠진 간선이 조건부 독립을 표현한다.",
      "조건부 독립",
      "항상 같은 값",
      "무조건 음의 상관"
    ],
    "en": [
      "In an undirected graph for a positive joint distribution, how are two nonadjacent nodes related given all remaining nodes?",
      "Under the pairwise Markov property, a missing edge represents conditional independence.",
      "Conditionally independent",
      "Always equal",
      "Unconditionally negatively correlated"
    ]
  },
  "pr-ugraph.legacy-2": {
    "source": [
      "무방향 사슬 A—B—C에서 어느 집합이 A와 C를 분리하는가?",
      "A에서 C로 가는 유일한 경로가 B를 통과한다.",
      "{B}",
      "빈집합",
      "분리 집합이 없다"
    ],
    "en": [
      "In the undirected chain \\(A-B-C\\), which set separates \\(A\\) and \\(C\\)?",
      "The unique path from \\(A\\) to \\(C\\) passes through \\(B\\).",
      "\\(\\{B\\}\\)",
      "The empty set",
      "There is no separating set."
    ]
  },
  "pr-ugraph.legacy-3": {
    "source": [
      "무방향 그래프의 클리크는 어떤 정점 집합인가?",
      "클리크가 유도하는 부분그래프는 완전그래프다.",
      "서로 다른 모든 쌍이 간선으로 연결된 집합",
      "한 정점만 이웃이 있는 집합",
      "반드시 전체 그래프인 집합"
    ],
    "en": [
      "What kind of vertex set is a clique in an undirected graph?",
      "The subgraph induced by a clique is complete.",
      "A set in which every pair of distinct vertices is joined by an edge",
      "A set in which only one vertex has neighbors",
      "A set that must be the entire graph"
    ]
  },
  "pr-ugraph.legacy-4": {
    "source": [
      "양의 무방향 그래프 모형에서 비정규화 퍼텐셜의 곱을 확률분포로 만들 때 나누는 값은?",
      "분배함수로 나누어 전체 질량을 1로 맞춘다.",
      "모든 상태에 대한 퍼텐셜 곱의 합 또는 적분",
      "노드 수",
      "간선 수의 제곱"
    ],
    "en": [
      "In a positive undirected graphical model, what quantity normalizes the product of unnormalized potentials into a probability distribution?",
      "Dividing by the partition function makes the total mass equal to 1.",
      "The sum or integral of the product of potentials over all states",
      "The number of nodes",
      "The square of the number of edges"
    ]
  },
  "pr-ugraph.legacy-5": {
    "source": [
      "가역 공분산의 다변량 정규 모형에서 정밀도행렬의 (i,j) 비대각 성분이 0이면?",
      "정규 그래프 모형에서 정밀도행렬의 비대각 0은 조건부 독립을 표시한다.",
      "다른 변수들이 주어질 때 i,j가 조건부 독립이다",
      "i,j의 주변분산이 0이다",
      "두 변수의 평균이 같다"
    ],
    "en": [
      "In a multivariate normal model with invertible covariance, what does a zero off-diagonal \\((i,j)\\) entry in the precision matrix imply?",
      "In a Gaussian graphical model, an off-diagonal zero in the precision matrix represents conditional independence.",
      "Variables \\(i,j\\) are conditionally independent given the other variables.",
      "The marginal variances of \\(i,j\\) are zero.",
      "The two variables have equal means."
    ]
  },
  "pr-loglinear.legacy-1": {
    "source": [
      "2원 분할표의 로그선형 독립 모형에 들어가는 항은?",
      "결합 기대도수가 행별 효과와 열별 효과의 곱으로 분해된다.",
      "절편과 두 변수의 주효과",
      "두 변수 상호작용만",
      "행 효과만 가능"
    ],
    "en": [
      "Which terms appear in the log-linear independence model of a two-way contingency table?",
      "The joint expected counts factor into row and column effects.",
      "An intercept and the main effects of both variables",
      "Only the interaction of the two variables",
      "Only row effects are possible."
    ]
  },
  "pr-loglinear.legacy-2": {
    "source": [
      "로그선형 모형에서 로그 기대도수 차이가 log 3이다. 해당 기대도수의 비는?",
      "로그 차이에 지수함수를 취하면 원래 척도의 비가 된다.",
      "3",
      "log 3",
      "1/3"
    ],
    "en": [
      "The difference between log expected counts in a log-linear model is \\(\\log 3\\). What is the ratio of the corresponding expected counts?",
      "Exponentiating the log difference yields the ratio on the original scale.",
      "\\(3\\)",
      "\\(\\log 3\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-loglinear.legacy-3": {
    "source": [
      "모든 칸이 양수인 포화모형을 적합한 분할표에서 적합도수는?",
      "포화모형에는 각 관측도수를 재현할 만큼 충분한 자유 모수가 있다.",
      "각 칸의 관측도수",
      "모든 칸에서 같은 값",
      "각 칸에서 1"
    ],
    "en": [
      "In a contingency table with positive cells fitted by a saturated model, what are the fitted counts?",
      "A saturated model has enough free parameters to reproduce every observed count.",
      "The observed count in each cell",
      "The same value in every cell",
      "1 in each cell"
    ]
  },
  "pr-loglinear.legacy-4": {
    "source": [
      "2×2 표의 기대도수가 8,4,6,3 순서다. 이 표의 기대도수에 따른 오즈비는?",
      "대각곱 8×3과 다른 대각곱 4×6이 같다.",
      "1",
      "2",
      "1/2"
    ],
    "en": [
      "The expected counts in a \\(2\\times2\\) table are 8, 4, 6, and 3 in order. What is the odds ratio based on these expected counts?",
      "The diagonal products \\(8\\times3\\) and \\(4\\times6\\) are equal.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(1/2\\)"
    ]
  },
  "pr-loglinear.legacy-5": {
    "source": [
      "계층적 로그선형 모형에 ABC 상호작용이 있다. 계층성 때문에 포함되는 것은?",
      "계층성은 한 항을 포함하면 그 부분집합에 해당하는 항도 포함하도록 요구한다.",
      "AB, AC, BC 등 하위 차수 항",
      "A 주효과만",
      "아무 하위 항도 필요 없다"
    ],
    "en": [
      "A hierarchical log-linear model contains the \\(ABC\\) interaction. What else must be included by hierarchy?",
      "Hierarchy requires that including a term also includes the terms corresponding to its subsets.",
      "Lower-order terms such as \\(AB,AC,BC\\)",
      "Only the main effect of \\(A\\)",
      "No lower-order terms are required."
    ]
  },
  "pr-smooth.legacy-1": {
    "source": [
      "커널 밀도추정에서 대역폭 h를 크게 하면 일반적으로 곡선은 어떻게 되는가?",
      "각 관측치의 질량을 넓은 구간에 퍼뜨린다.",
      "더 매끄러워진다",
      "관측점마다 더 뾰족해진다",
      "항상 수평선이 된다"
    ],
    "en": [
      "What generally happens to the curve in kernel density estimation as the bandwidth \\(h\\) increases?",
      "The mass of each observation is spread over a wider interval.",
      "It becomes smoother.",
      "It becomes more peaked at each observation.",
      "It always becomes horizontal."
    ]
  },
  "pr-smooth.legacy-2": {
    "source": [
      "∫K=1인 커널로 f̂(x)=ΣK((x−Xᵢ)/h)/(nh)를 만든다. h>0일 때 f̂의 전체 적분은?",
      "치환적분으로 각 항의 적분이 1/n이 된다.",
      "1",
      "h",
      "n"
    ],
    "en": [
      "For a kernel with \\(\\int K=1\\), define \\(\\hat f(x)=\\sum_i K((x-X_i)/h)/(nh)\\). What is the integral of \\(\\hat f\\) over its entire domain when \\(h>0\\)?",
      "By substitution, the integral of each term is \\(1/n\\).",
      "\\(1\\)",
      "\\(h\\)",
      "\\(n\\)"
    ]
  },
  "pr-smooth.legacy-3": {
    "source": [
      "나타라야–왓슨 회귀 추정값은 무엇의 가중평균인가?",
      "목표 x와 가까운 Xᵢ에 큰 커널 가중치를 주어 대응하는 Yᵢ를 평균한다.",
      "반응변수 Yᵢ",
      "설명변수의 순위만",
      "반응변수의 분산만"
    ],
    "en": [
      "The Nadaraya–Watson regression estimate is a weighted average of what?",
      "Assign greater kernel weights to \\(X_i\\) near the target \\(x\\) and average the corresponding \\(Y_i\\).",
      "The response variables \\(Y_i\\)",
      "Only the ranks of the explanatory variables",
      "Only the variance of the response"
    ]
  },
  "pr-smooth.legacy-4": {
    "source": [
      "히스토그램에서 구간 폭이 0.5이고 해당 구간의 상대도수가 0.2이다. 밀도 높이는?",
      "막대 넓이가 상대도수가 되어야 하므로 높이는 상대도수/폭이다.",
      "0.4",
      "0.1",
      "0.7"
    ],
    "en": [
      "A histogram bin has width 0.5 and relative frequency 0.2. What is its density height?",
      "The area of the bar must equal its relative frequency, so its height is the relative frequency divided by the width.",
      "\\(0.4\\)",
      "\\(0.1\\)",
      "\\(0.7\\)"
    ]
  },
  "pr-smooth.legacy-5": {
    "source": [
      "대역폭 선택의 교차검증에서 관측치를 하나씩 제외하는 이유는?",
      "같은 점으로 적합하고 평가할 때 생기는 지나친 낙관을 줄인다.",
      "제외한 점에서 새 자료 예측오차를 가늠하기 위해",
      "표본크기를 1로 만들기 위해",
      "모든 대역폭을 같게 만들기 위해"
    ],
    "en": [
      "Why are observations omitted one at a time in cross-validation for bandwidth selection?",
      "This reduces the excessive optimism that arises when the same point is used for both fitting and evaluation.",
      "To estimate prediction error on new data using the omitted point",
      "To reduce the sample size to 1",
      "To make all bandwidths equal"
    ]
  },
  "pr-orthosmooth.legacy-1": {
    "source": [
      "정규직교계 φⱼ에서 함수 f의 j번째 푸리에 계수는?",
      "직교 투영 계수는 해당 단위 기저함수와의 내적으로 계산한다.",
      "f와 φⱼ의 내적",
      "f의 최댓값",
      "φⱼ의 분산"
    ],
    "en": [
      "What is the \\(j\\)-th Fourier coefficient of a function \\(f\\) in an orthonormal system \\(\\phi_j\\)?",
      "An orthogonal projection coefficient is computed as the inner product with the corresponding unit basis function.",
      "The inner product of \\(f\\) and \\(\\phi_j\\)",
      "The maximum of \\(f\\)",
      "The variance of \\(\\phi_j\\)"
    ]
  },
  "pr-orthosmooth.legacy-2": {
    "source": [
      "정규직교 기저에서 함수의 처음 m개 계수만 남긴 근사의 제곱 L² 절단오차는? (완비기저)",
      "서로 직교하는 잔여 성분에 피타고라스 항등식을 적용한다.",
      "버린 계수들의 제곱합",
      "남긴 계수들의 합",
      "버린 계수들의 단순 합"
    ],
    "en": [
      "For a complete orthonormal basis, what is the squared \\(L^2\\) truncation error of the approximation retaining only the first \\(m\\) coefficients of a function?",
      "Apply the Pythagorean identity to the mutually orthogonal residual components.",
      "The sum of squares of the discarded coefficients",
      "The sum of the retained coefficients",
      "The simple sum of the discarded coefficients"
    ]
  },
  "pr-orthosmooth.legacy-3": {
    "source": [
      "밀도 f에서 독립 표본 Xᵢ를 얻었다. 계수 ∫φⱼ(x)f(x)dx의 자연스러운 경험 추정량은?",
      "이 계수는 f에 대한 기저함수 값의 기댓값이다.",
      "φⱼ(Xᵢ)의 표본평균",
      "φⱼ(Xᵢ)의 최솟값",
      "Xᵢ의 표본분산"
    ],
    "en": [
      "An independent sample \\(X_i\\) is drawn from a density \\(f\\). What is a natural empirical estimator of the coefficient \\(\\int\\phi_j(x)f(x)\\,dx\\)?",
      "The coefficient is the expectation of the basis function under \\(f\\).",
      "The sample mean of \\(\\phi_j(X_i)\\)",
      "The minimum of \\(\\phi_j(X_i)\\)",
      "The sample variance of \\(X_i\\)"
    ]
  },
  "pr-orthosmooth.legacy-4": {
    "source": [
      "직교급수 평활화에서 고주파 항을 잘라 내면 어떤 효과가 있는가?",
      "빠르게 진동하는 성분을 제거하면서 더 매끄러운 근사를 얻는다.",
      "미세한 진동이 줄어든다",
      "가장 낮은 주파수만 사라진다",
      "표본수가 증가한다"
    ],
    "en": [
      "What effect does truncating high-frequency terms have in orthogonal-series smoothing?",
      "Removing rapidly oscillating components produces a smoother approximation.",
      "Fine-scale oscillations are reduced.",
      "Only the lowest frequency disappears.",
      "The sample size increases."
    ]
  },
  "pr-orthosmooth.legacy-5": {
    "source": [
      "계수 0.2에 절댓값 0.3의 하드 임계값을 적용한다. 결과는?",
      "하드 임계처리는 크기가 문턱값에 미달하는 계수를 0으로 만든다.",
      "0",
      "0.2",
      "−0.1"
    ],
    "en": [
      "Apply a hard threshold of absolute magnitude 0.3 to a coefficient of 0.2. What is the result?",
      "Hard thresholding sets coefficients with magnitude below the threshold to zero.",
      "\\(0\\)",
      "\\(0.2\\)",
      "\\(-0.1\\)"
    ]
  },
  "pr-classify.legacy-1": {
    "source": [
      "0–1 손실에서 클래스 1의 조건부 확률이 0.62이다. 베이즈 분류기의 예측은?",
      "확률이 1/2을 넘으므로 1을 고르는 편의 오분류 확률이 작다.",
      "1",
      "0",
      "0.62라는 새 클래스"
    ],
    "en": [
      "Under 0–1 loss, the conditional probability of class 1 is 0.62. What does the Bayes classifier predict?",
      "Since the probability exceeds \\(1/2\\), choosing class 1 has a smaller misclassification probability.",
      "\\(1\\)",
      "\\(0\\)",
      "A new class labeled 0.62"
    ]
  },
  "pr-classify.legacy-2": {
    "source": [
      "클래스 사후확률이 0.2, 0.5, 0.3이다. 이 지점의 최소 조건부 오분류 확률은?",
      "가장 큰 사후확률 0.5의 클래스를 예측하면 나머지 확률이 오류가 된다.",
      "0.5",
      "0.2",
      "0.3"
    ],
    "en": [
      "The class posterior probabilities are 0.2, 0.5, and 0.3. What is the minimum conditional misclassification probability at this point?",
      "Predicting the class with the largest posterior probability, 0.5, leaves the remaining probability as error.",
      "\\(0.5\\)",
      "\\(0.2\\)",
      "\\(0.3\\)"
    ]
  },
  "pr-classify.legacy-3": {
    "source": [
      "3-최근접 이웃의 라벨이 A,B,B이다. 동일 가중 다수결의 예측은?",
      "이웃 세 개 중 두 개가 B에 표를 준다.",
      "B",
      "A",
      "분류 불가"
    ],
    "en": [
      "The three nearest neighbors have labels A, B, B. What is the prediction under equally weighted majority voting?",
      "Two of the three neighbors vote for B.",
      "B",
      "A",
      "Classification is impossible."
    ]
  },
  "pr-classify.legacy-4": {
    "source": [
      "검증자료 100개 중 양성 20개, 그중 15개를 양성으로 분류했다. 민감도는?",
      "민감도는 실제 양성 가운데 예측 양성의 비율로 15/20이다.",
      "0.75",
      "0.15",
      "0.85"
    ],
    "en": [
      "Of 100 validation observations, 20 are positive, and 15 of those are classified as positive. What is the sensitivity?",
      "Sensitivity is the proportion of actual positives predicted positive, namely \\(15/20\\).",
      "\\(0.75\\)",
      "\\(0.15\\)",
      "\\(0.85\\)"
    ]
  },
  "pr-classify.legacy-5": {
    "source": [
      "거짓 음성 비용을 높이고 다른 조건을 고정한다. 양성 판정의 사후확률 문턱은 보통 어느 방향으로 이동하는가?",
      "양성을 놓치는 손실이 커져 더 작은 양성 확률에서도 양성을 선택한다.",
      "낮아진다",
      "높아진다",
      "반드시 1이 된다"
    ],
    "en": [
      "Holding other conditions fixed, increase the cost of false negatives. In which direction does the posterior probability threshold for predicting positive usually move?",
      "Missing a positive incurs greater loss, so a positive prediction is chosen even at lower positive probabilities.",
      "It decreases.",
      "It increases.",
      "It must become 1."
    ]
  },
  "pr-mixed.legacy-1": {
    "source": [
      "시간당 비율 2의 균질 포아송 과정에서 2시간 동안 도착 횟수가 정확히 1일 확률은?",
      "평균 4의 포아송 변수가 1일 확률이다.",
      "4exp(−4)",
      "2exp(−2)",
      "1−exp(−4)"
    ],
    "en": [
      "For a homogeneous Poisson process with rate 2 per hour, what is the probability of exactly one arrival in two hours?",
      "It is the probability that a Poisson random variable with mean 4 equals 1.",
      "\\(4\\exp(-4)\\)",
      "\\(2\\exp(-2)\\)",
      "\\(1-\\exp(-4)\\)"
    ]
  },
  "pr-mixed.legacy-2": {
    "source": [
      "어떤 상태에서 다음 단계에도 머물 확률이 0.7인 시간동질 마르코프 연쇄다. 그 상태에서 출발해 두 번 연속 머물 확률은?",
      "각 단계에서 여전히 같은 상태에 있다는 조건 아래 전이확률 0.7을 곱한다.",
      "0.49",
      "0.7",
      "0.91"
    ],
    "en": [
      "A time-homogeneous Markov chain remains in a particular state at the next step with probability 0.7. Starting in that state, what is the probability of remaining there for two consecutive steps?",
      "Multiply the transition probability 0.7 at each step conditional on still being in that state.",
      "\\(0.49\\)",
      "\\(0.7\\)",
      "\\(0.91\\)"
    ]
  },
  "pr-mixed.legacy-3": {
    "source": [
      "네 기호가 각각 확률 1/4로 나타난다. 밑이 2인 엔트로피는?",
      "각 기호의 정보량 −log₂(1/4)=2비트를 평균한다.",
      "2비트",
      "4비트",
      "1비트"
    ],
    "en": [
      "Four symbols each occur with probability \\(1/4\\). What is the base-2 entropy?",
      "Average the information content of each symbol, \\(-\\log_2(1/4)=2\\) bits.",
      "2 bits",
      "4 bits",
      "1 bit"
    ]
  },
  "pr-mixed.legacy-4": {
    "source": [
      "독립인 두 균질 포아송 과정의 시간당 비율은 1과 3이다. 먼저 도착하는 사건이 첫째 과정에서 나올 확률은?",
      "독립 지수 대기시간의 경쟁에서 첫째가 앞설 확률은 자기 비율을 전체 비율로 나눈 값이다.",
      "1/4",
      "1/3",
      "3/4"
    ],
    "en": [
      "Two independent homogeneous Poisson processes have hourly rates 1 and 3. What is the probability that the first arrival comes from the first process?",
      "In a race between independent exponential waiting times, the probability that the first wins is its own rate divided by the total rate.",
      "\\(1/4\\)",
      "\\(1/3\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-mixed.legacy-5": {
    "source": [
      "이진 부호 중 어떤 집합에서 한 단어도 다른 단어의 접두어가 되지 않는가?",
      "0으로 시작하는 긴 단어가 없고 10과 11은 길이가 같다. 접두어 부호는 분리 기호 없이 단어 경계를 읽을 수 있다.",
      "0, 10, 11",
      "0, 01, 10",
      "1, 10, 00"
    ],
    "en": [
      "Which set of binary codewords has no word that is a prefix of another?",
      "No longer word begins with 0, and 10 and 11 have the same length. A prefix code permits word boundaries to be read without separators.",
      "0, 10, 11",
      "0, 01, 10",
      "1, 10, 00"
    ]
  }
});
