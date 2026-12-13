// English presentation for earlier statistics questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ap.asympt.q01": {
    "source": [
      "√n(Tₙ−2)⇒N(0,3), g(t)=t²일 때 √n(g(Tₙ)−4)의 점근분산은?",
      "g'(2)=4이므로 4²·3=48이다."
    ],
    "en": [
      "If \\(\\sqrt n(T_n-2)\\Rightarrow N(0,3)\\) and \\(g(t)=t^2\\), what is the asymptotic variance of \\(\\sqrt n(g(T_n)-4)\\)?",
      "Since \\(g'(2)=4\\), the variance is \\(4^2\\cdot3=48\\)."
    ]
  },
  "ap.asympt.q02": {
    "source": [
      "Xₙ⇒N(0,1), Yₙ→P 2이면 Xₙ+Yₙ의 극한분포는?",
      "Slutsky 정리에 의해 상수만큼 이동한다.",
      "N(2,1)",
      "N(0,3)",
      "N(0,1)"
    ],
    "en": [
      "If \\(X_n\\Rightarrow N(0,1)\\) and \\(Y_n\\to2\\) in probability, what is the limiting distribution of \\(X_n+Y_n\\)?",
      "Slutsky's theorem shifts the distribution by the constant.",
      "\\(N(2,1)\\)",
      "\\(N(0,3)\\)",
      "\\(N(0,1)\\)"
    ]
  },
  "ap.asympt.q03": {
    "source": [
      "√n Tₙ⇒N(0,1)이고 g(t)=t²이면 n g(Tₙ)의 극한분포는?",
      "연속사상 정리를 √n Tₙ의 제곱에 적용한다.",
      "자유도 1인 χ² 분포",
      "N(0,1)",
      "상수 0"
    ],
    "en": [
      "If \\(\\sqrt n T_n\\Rightarrow N(0,1)\\) and \\(g(t)=t^2\\), what is the limiting distribution of \\(ng(T_n)\\)?",
      "Apply the continuous mapping theorem to the square of \\(\\sqrt n T_n\\).",
      "Chi-square distribution with one degree of freedom.",
      "\\(N(0,1)\\)",
      "The constant \\(0\\)."
    ]
  },
  "ap.asympt.q04": {
    "source": [
      "√n(Tₙ−1)⇒N(0,4), g(t)=3t+2일 때 √n(g(Tₙ)−5)의 점근분산은?",
      "기울기 제곱 9를 4에 곱한다."
    ],
    "en": [
      "If \\(\\sqrt n(T_n-1)\\Rightarrow N(0,4)\\) and \\(g(t)=3t+2\\), what is the asymptotic variance of \\(\\sqrt n(g(T_n)-5)\\)?",
      "Multiply \\(4\\) by the squared slope \\(9\\)."
    ]
  },
  "ap.estimation.q01": {
    "source": [
      "독립 동일분포 X₁,…,X₈의 분산이 6이면 표본평균의 분산은?",
      "독립성으로 Var(X̄)=6/8이다."
    ],
    "en": [
      "If iid random variables \\(X_1,\\dots,X_8\\) have variance \\(6\\), what is the variance of the sample mean?",
      "Independence gives \\(\\operatorname{Var}(\\bar X)=6/8\\)."
    ]
  },
  "ap.estimation.q02": {
    "source": [
      "Bernoulli(p) 독립표본 (1,1,0,1,0)의 p에 대한 최대우도추정량은?",
      "우도 최댓값은 성공 비율에서 얻어진다."
    ],
    "en": [
      "What is the maximum likelihood estimate of \\(p\\) from independent Bernoulli observations \\((1,1,0,1,0)\\)?",
      "The likelihood is maximized at the observed proportion of successes."
    ]
  },
  "ap.estimation.q03": {
    "source": [
      "충분통계량 S와 제곱적분 가능한 불편추정량 T에 대해 E[T|S]는?",
      "반복 기댓값과 총분산 법칙을 쓴다.",
      "불편성을 유지하며 분산이 증가하지 않는다",
      "반드시 분산 0이다",
      "항상 편향이 크다"
    ],
    "en": [
      "Given a sufficient statistic \\(S\\) and a square-integrable unbiased estimator \\(T\\), what is true of the conditional expectation of \\(T\\) given \\(S\\)?",
      "Use iterated expectation and the law of total variance.",
      "It remains unbiased, and its variance does not increase.",
      "Its variance must be zero.",
      "It always has larger bias."
    ]
  },
  "ap.estimation.q04": {
    "source": [
      "N(θ,1) 독립표본 4개에서 정칙 불편추정량의 Cramér–Rao 분산 하한은?",
      "각 관측 정보량 1의 합은 4이다."
    ],
    "en": [
      "For four iid \\(N(\\theta,1)\\) observations, what is the Cramér–Rao variance lower bound for a regular unbiased estimator?",
      "The total Fisher information is \\(4\\), since each observation contributes \\(1\\)."
    ]
  },
  "ap.lowerbound.q01": {
    "source": [
      "두 확률분포 P,Q의 total variation이 0이면?",
      "TV=0은 두 측도가 동일하다는 의미이다.",
      "모든 검정의 두 분포 하 기각확률이 같다",
      "완벽히 구별 가능하다",
      "KL divergence가 반드시 무한대다"
    ],
    "en": [
      "What follows if the total variation distance between distributions \\(P,Q\\) is zero?",
      "Zero total variation means the two measures are identical.",
      "Every test has equal rejection probabilities under the two distributions.",
      "They can be perfectly distinguished.",
      "Their KL divergence must be infinite."
    ]
  },
  "ap.lowerbound.q02": {
    "source": [
      "두 단순가설의 total variation 거리가 1/4이다. 동일 사전확률로 최적 검정할 때 평균 오류 확률은?",
      "최소 오류는 (1−TV)/2=3/8이다."
    ],
    "en": [
      "Two simple hypotheses have total variation distance \\(1/4\\). Under equal priors, what is the average error probability of an optimal test?",
      "The minimum error is \\((1-\\mathrm{TV})/2=3/8\\)."
    ]
  },
  "ap.lowerbound.q03": {
    "source": [
      "Le Cam 두 점 방법에서 두 모수의 거리와 두 분포의 TV에 대한 바람직한 조합은?",
      "모수 차이는 손실을 만들고 분포 유사성은 구분을 어렵게 한다.",
      "모수는 멀고 TV는 작다",
      "모수와 TV 모두 0",
      "모수는 같고 TV는 1"
    ],
    "en": [
      "In Le Cam's two-point method, what is a useful combination of parameter distance and total variation distance?",
      "Parameter separation produces loss, while distributional similarity makes discrimination difficult.",
      "The parameters are far apart and total variation is small.",
      "Both distances are zero.",
      "The parameters coincide and total variation is one."
    ]
  },
  "ap.lowerbound.q04": {
    "source": [
      "P,Q의 KL divergence D(P||Q)가 0이면 두 분포의 TV는?",
      "Pinsker 부등식 또는 KL 등호 조건으로 TV=0이다.",
      "0",
      "1",
      "무한대"
    ],
    "en": [
      "If the KL divergence \\(D(P\\Vert Q)=0\\), what is the total variation distance?",
      "Pinsker's inequality or the equality condition for KL divergence gives zero.",
      "\\(0\\)",
      "\\(1\\)",
      "Infinity."
    ]
  },
  "ap.testing.q01": {
    "source": [
      "검정이 대립가설에서 기각확률 0.85를 가지면 그 점의 제2종 오류 확률은?",
      "1−0.85=0.15이다."
    ],
    "en": [
      "A test has rejection probability \\(0.85\\) at an alternative parameter value. What is its type II error probability there?",
      "\\(1-0.85=0.15\\)."
    ]
  },
  "ap.testing.q02": {
    "source": [
      "5개 가설의 가족별 오류율을 0.05 이하로 제한하는 Bonferroni 개별 유의수준은?",
      "합집합 상계로 0.05/5=0.01이다."
    ],
    "en": [
      "What individual Bonferroni significance level controls the familywise error rate at \\(0.05\\) for five hypotheses?",
      "The union bound gives \\(0.05/5=0.01\\)."
    ]
  },
  "ap.testing.q03": {
    "source": [
      "단순 귀무가설과 단순 대립가설의 고정 수준에서 Neyman–Pearson 보조정리가 제시하는 최강력 검정은?",
      "대립 대 귀무 우도비가 큰 관측을 우선 기각한다.",
      "우도비 검정(필요시 무작위화)",
      "항상 양측 t 검정",
      "표본 중앙값만 사용"
    ],
    "en": [
      "What most powerful test does the Neyman–Pearson lemma prescribe at a fixed level for a simple null versus a simple alternative?",
      "Reject observations with large alternative-to-null likelihood ratio first.",
      "A likelihood-ratio test, randomized if necessary.",
      "Always a two-sided t-test.",
      "A test using only the sample median."
    ]
  },
  "ap.testing.q04": {
    "source": [
      "p-value 0.03 자체가 의미하지 않는 것은?",
      "p-value는 가설의 사후확률이 아니다.",
      "귀무가설이 참일 사후확률이 0.03이다",
      "유효한 p-value라면 0.05 수준에서 기각 가능",
      "관측된 검정통계량에 의존하는 수치이다"
    ],
    "en": [
      "What does a p-value of \\(0.03\\) NOT imply?",
      "A p-value is not the posterior probability of a hypothesis.",
      "The posterior probability that the null hypothesis is true is \\(0.03\\).",
      "With a valid p-value, rejection at level \\(0.05\\) is possible.",
      "It is a number depending on the observed test statistic."
    ]
  },
  "pr-anova.legacy-1": {
    "source": [
      "일원 분산분석에서 독립적인 네 집단의 평균이 모두 같은지 검정한다. 집단 간 자유도는?",
      "네 집단 평균과 전체평균 사이의 독립 대조가 세 개다.",
      "3",
      "4",
      "5"
    ],
    "en": [
      "One-way ANOVA tests whether four independent group means are equal. What are the between-group degrees of freedom?",
      "There are three independent contrasts between the four group means and the grand mean.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)"
    ]
  },
  "pr-anova.legacy-2": {
    "source": [
      "세 집단에 관측이 총 24개이다. 집단 내 잔차 자유도는?",
      "집단별 평균을 하나씩 추정하므로 24−3이다.",
      "21",
      "23",
      "22"
    ],
    "en": [
      "There are 24 observations across three groups. What are the within-group residual degrees of freedom?",
      "One mean is estimated for each group, giving \\(24-3\\).",
      "\\(21\\)",
      "\\(23\\)",
      "\\(22\\)"
    ]
  },
  "pr-anova.legacy-3": {
    "source": [
      "일원 분산분석에서 집단 간 평균제곱이 12, 집단 내 평균제곱이 3이다. F 통계량은?",
      "집단 차이를 나타내는 평균제곱을 오차 평균제곱으로 나눈다.",
      "4",
      "9",
      "0.25"
    ],
    "en": [
      "In one-way ANOVA, the between-group mean square is 12 and the within-group mean square is 3. What is the \\(F\\) statistic?",
      "Divide the mean square representing group differences by the error mean square.",
      "\\(4\\)",
      "\\(9\\)",
      "\\(0.25\\)"
    ]
  },
  "pr-anova.legacy-4": {
    "source": [
      "일원 분산분석에서 전체 중심화 제곱합은 무엇의 합인가?",
      "각 관측의 전체평균 편차를 두 편차로 쪼개면 교차항의 합이 0이다.",
      "집단 간 제곱합과 집단 내 제곱합",
      "잔차 제곱합과 총 표본수",
      "집단 간 평균제곱과 집단 내 평균제곱"
    ],
    "en": [
      "In one-way ANOVA, the total centered sum of squares is the sum of what?",
      "Decomposing each observation's deviation from the grand mean into two deviations makes the sum of the cross terms zero.",
      "The between-group and within-group sums of squares",
      "The residual sum of squares and total sample size",
      "The between-group and within-group mean squares"
    ]
  },
  "pr-anova.legacy-5": {
    "source": [
      "절편이 있는 선형회귀에서 범주가 세 개인 설명변수 하나를 완전히 표현하는 독립 지시변수 수는?",
      "기준 범주 하나를 정하고 나머지 두 범주를 표시하면 완전한 공선성을 피한다.",
      "2",
      "3",
      "1"
    ],
    "en": [
      "In linear regression with an intercept, how many independent indicator variables are needed to fully represent a single explanatory variable with three categories?",
      "Choose one reference category and indicate the remaining two to avoid perfect collinearity.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "pr-asymptotic.legacy-1": {
    "source": [
      "√n(Tₙ−θ)가 평균 0, 분산 v의 정규분포로 분포수렴하고 g′(θ)=3이다. 델타 방법에서 √n(g(Tₙ)−g(θ))의 극한분산은?",
      "일차 테일러 전개에서 미분계수가 붙으므로 분산에는 그 제곱이 곱해진다.",
      "9v",
      "3v",
      "v/3"
    ],
    "en": [
      "Suppose \\(\\sqrt n(T_n-\\theta)\\) converges in distribution to a normal distribution of mean 0 and variance \\(v\\), and \\(g'(\\theta)=3\\). By the delta method, what is the limiting variance of \\(\\sqrt n(g(T_n)-g(\\theta))\\)?",
      "The first-order Taylor expansion introduces the derivative, so the variance is multiplied by its square.",
      "\\(9v\\)",
      "\\(3v\\)",
      "\\(v/3\\)"
    ]
  },
  "pr-asymptotic.legacy-2": {
    "source": [
      "한 관측의 피셔 정보가 4인 정규성 조건하 모형에서 효율적인 최대우도추정량의 근사분산은?",
      "표본 정보 nI의 역수가 정규근사 분산이다.",
      "1/(4n)",
      "4/n",
      "1/4"
    ],
    "en": [
      "In a model satisfying regularity conditions with Fisher information 4 per observation, what is the approximate variance of an efficient maximum likelihood estimator?",
      "The reciprocal of the sample information \\(nI\\) is the variance of the normal approximation.",
      "\\(1/(4n)\\)",
      "\\(4/n\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-asymptotic.legacy-3": {
    "source": [
      "추정량의 편향이 1/n이고 분산이 2/n이다. n×MSE의 극한은?",
      "n을 곱한 평균제곱오차는 2+1/n이다.",
      "2",
      "3",
      "0"
    ],
    "en": [
      "An estimator has bias \\(1/n\\) and variance \\(2/n\\). What is the limit of \\(n\\times\\mathrm{MSE}\\)?",
      "The mean squared error multiplied by \\(n\\) is \\(2+1/n\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(0\\)"
    ]
  },
  "pr-asymptotic.legacy-4": {
    "source": [
      "Zₙ이 표준정규로 분포수렴하고 Sₙ이 2로 확률수렴한다. Zₙ/Sₙ의 극한분산은?",
      "슬루츠키 정리로 극한은 표준정규 변수를 2로 나눈 분포다.",
      "1/4",
      "1/2",
      "2"
    ],
    "en": [
      "Suppose \\(Z_n\\) converges in distribution to a standard normal variable and \\(S_n\\) converges in probability to 2. What is the limiting variance of \\(Z_n/S_n\\)?",
      "By Slutsky's theorem, the limiting distribution is that of a standard normal variable divided by 2.",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(2\\)"
    ]
  },
  "pr-asymptotic.legacy-5": {
    "source": [
      "검정의 수준을 고정했다. 고정한 대립모수에서 검정이 일치한다는 말은?",
      "검정의 대립가설에 대한 일치성은 잘못된 귀무가설을 점근적으로 기각함을 뜻한다.",
      "표본수가 커지면 그 대립모수에서 검정력이 1로 간다",
      "귀무가설 아래 기각확률이 1로 간다",
      "모든 표본크기에서 오류가 0이다"
    ],
    "en": [
      "The level of a test is fixed. What does it mean for the test to be consistent at a fixed alternative parameter value?",
      "Consistency against an alternative means asymptotically rejecting the false null hypothesis.",
      "The power at that alternative tends to 1 as the sample size grows.",
      "The rejection probability under the null tends to 1.",
      "The error is zero at every sample size."
    ]
  },
  "pr-axioms.legacy-1": {
    "source": [
      "P(A)=0.5, P(B)=0.4, P(A∩B)=0.2이다. P(A∪B)는?",
      "합 0.9에서 두 번 센 교집합 0.2를 한 번 뺀다.",
      "0.7",
      "0.9",
      "0.2"
    ],
    "en": [
      "Suppose \\(P(A)=0.5,\\ P(B)=0.4,\\ P(A\\cap B)=0.2\\). What is \\(P(A\\cup B)\\)?",
      "Subtract the intersection probability \\(0.2\\), counted twice, from the sum \\(0.9\\).",
      "0.7",
      "0.9",
      "0.2"
    ]
  },
  "pr-axioms.legacy-2": {
    "source": [
      "A와 B가 서로 배반이고 각각 확률이 0.3, 0.4이면 둘 다 일어나지 않을 확률은?",
      "합사건의 확률이 0.7이므로 여사건은 0.3이다.",
      "0.3",
      "0.12",
      "0.7"
    ],
    "en": [
      "Events \\(A\\) and \\(B\\) are mutually exclusive and have probabilities \\(0.3\\) and \\(0.4\\), respectively. What is the probability that neither occurs?",
      "The union has probability \\(0.7\\), so its complement has probability \\(0.3\\).",
      "0.3",
      "0.12",
      "0.7"
    ]
  },
  "pr-axioms.legacy-3": {
    "source": [
      "A가 B의 부분집합이다. 항상 성립하는 관계는?",
      "B는 A와 B에서 A를 뺀 사건의 서로소 합이다.",
      "P(A) ≤ P(B)",
      "P(A) = 1 − P(B)",
      "P(A∩B) = 0"
    ],
    "en": [
      "Suppose \\(A\\subseteq B\\). Which relation always holds?",
      "The event \\(B\\) is the disjoint union of \\(A\\) and \\(B\\setminus A\\).",
      "\\(P(A)\\le P(B)\\)",
      "\\(P(A)=1-P(B)\\)",
      "\\(P(A\\cap B)=0\\)"
    ]
  },
  "pr-axioms.legacy-4": {
    "source": [
      "두 사건 A, B가 독립이고 각각 확률이 0.5이면 둘 중 정확히 하나만 일어날 확률은?",
      "A만과 B만은 각각 0.25이며 서로 배반이다.",
      "0.5",
      "0.25",
      "0.75"
    ],
    "en": [
      "Two independent events \\(A,B\\) each have probability \\(0.5\\). What is the probability that exactly one occurs?",
      "The events that only \\(A\\) occurs and that only \\(B\\) occurs each have probability \\(0.25\\) and are mutually exclusive.",
      "0.5",
      "0.25",
      "0.75"
    ]
  },
  "pr-axioms.legacy-5": {
    "source": [
      "P(Aₙ)=2⁻ⁿ이고 n=1,2,…에서 사건들이 쌍마다 배반이다. 합사건의 확률은?",
      "가산가법성에 의해 확률은 첫 항 1/2인 등비급수의 합이다.",
      "1",
      "1/2",
      "0"
    ],
    "en": [
      "Suppose \\(P(A_n)=2^{-n}\\) for \\(n=1,2,\\ldots\\), and the events are pairwise disjoint. What is the probability of their union?",
      "By countable additivity, the probability is the sum of a geometric series with first term \\(1/2\\).",
      "1",
      "\\(1/2\\)",
      "0"
    ]
  },
  "pr-estimate.legacy-1": {
    "source": [
      "모수 θ를 추정하는 T에 대해 모든 θ에서 Eθ[T]=θ라 한다. T의 성질은?",
      "추정량의 평균이 목표 모수와 같다는 것이 불편성이다.",
      "불편성",
      "완전성",
      "충분성"
    ],
    "en": [
      "An estimator \\(T\\) of a parameter \\(\\theta\\) satisfies \\(E_\\theta[T]=\\theta\\) for every \\(\\theta\\). What property does \\(T\\) have?",
      "Unbiasedness means that the expectation of the estimator equals the target parameter.",
      "Unbiasedness",
      "Completeness",
      "Sufficiency"
    ]
  },
  "pr-estimate.legacy-2": {
    "source": [
      "추정량의 편향이 2, 분산이 3이다. 평균제곱오차는?",
      "평균제곱오차는 분산에 편향의 제곱을 더한 값이다.",
      "7",
      "5",
      "13"
    ],
    "en": [
      "An estimator has bias two and variance three. What is its mean squared error?",
      "Mean squared error is the variance plus the squared bias.",
      "7",
      "5",
      "13"
    ]
  },
  "pr-estimate.legacy-3": {
    "source": [
      "베르누이 독립표본 10개 중 성공이 7개이다. 성공확률의 최대우도추정값은?",
      "로그우도 7 log p + 3 log(1−p)를 최대화하는 비율은 7/10이다.",
      "0.7",
      "0.3",
      "7"
    ],
    "en": [
      "An independent Bernoulli sample of size ten contains seven successes. What is the maximum likelihood estimate of the success probability?",
      "The proportion maximizing the log-likelihood \\(7\\log p+3\\log(1-p)\\) is \\(7/10\\).",
      "0.7",
      "0.3",
      "7"
    ]
  },
  "pr-estimate.legacy-4": {
    "source": [
      "모평균이 2θ인 모형에서 표본평균이 6이다. 첫 모멘트를 맞추는 적률추정값은?",
      "이론 평균 2θ를 관측 평균 6과 같게 놓는다.",
      "3",
      "6",
      "12"
    ],
    "en": [
      "In a model with population mean \\(2\\theta\\), the observed sample mean is six. What is the method-of-moments estimate obtained by matching the first moment?",
      "Equate the theoretical mean \\(2\\theta\\) with the observed mean six.",
      "3",
      "6",
      "12"
    ]
  },
  "pr-estimate.legacy-5": {
    "source": [
      "θ의 추정량 Tₙ이 표본수가 커질수록 θ로 확률수렴한다. 이를 무엇이라 하는가?",
      "일치성은 추정량이 목표 모수로 확률수렴한다는 성질이다.",
      "일치성",
      "대칭성",
      "독립성"
    ],
    "en": [
      "An estimator \\(T_n\\) of \\(\\theta\\) converges in probability to \\(\\theta\\) as the sample size increases. What is this property called?",
      "Consistency means that an estimator converges in probability to its target parameter.",
      "Consistency",
      "Symmetry",
      "Independence"
    ]
  },
  "pr-interval.legacy-1": {
    "source": [
      "같은 표본과 같은 정규 평균 문제에서 95% 구간 대신 99% 양측 신뢰구간을 쓰면 어떻게 되는가?",
      "더 큰 신뢰수준은 더 큰 정규 임계값을 요구한다.",
      "넓어진다",
      "좁아진다",
      "중심이 항상 0이 된다"
    ],
    "en": [
      "For the same sample and normal-mean problem, what happens if a 99% two-sided confidence interval is used instead of a 95% interval?",
      "A higher confidence level requires a larger normal critical value.",
      "It becomes wider.",
      "It becomes narrower.",
      "Its center always becomes zero."
    ]
  },
  "pr-interval.legacy-2": {
    "source": [
      "모표준편차 2를 아는 정규표본 100개의 평균은 3이다. 양측 95% 신뢰구간의 반폭은? (z=1.96)",
      "평균의 표준오차 2/10에 1.96을 곱한다.",
      "0.392",
      "0.196",
      "3.92"
    ],
    "en": [
      "A normal sample of size 100 has mean 3 and known population standard deviation 2. What is the half-width of the two-sided 95% confidence interval (using \\(z=1.96\\))?",
      "Multiply the standard error of the mean, \\(2/10\\), by 1.96.",
      "\\(0.392\\)",
      "\\(0.196\\)",
      "\\(3.92\\)"
    ]
  },
  "pr-interval.legacy-3": {
    "source": [
      "피벗이란 무엇인가?",
      "알려진 피벗 분포의 분위수로부터 모수 구간을 역산할 수 있다.",
      "자료와 모수로 만들지만 분포는 미지 모수에 의존하지 않는 양",
      "자료를 사용하지 않는 사전평균",
      "항상 0인 추정량만"
    ],
    "en": [
      "What is a pivotal quantity?",
      "Quantiles of a known pivot distribution can be inverted to obtain an interval for the parameter.",
      "A quantity formed from the data and parameter whose distribution does not depend on unknown parameters",
      "A prior mean that does not use the data",
      "Only an estimator that is always zero"
    ]
  },
  "pr-interval.legacy-4": {
    "source": [
      "양측 검정과 그 검정을 역전한 95% 신뢰구간의 관계는?",
      "각 단순가설에 대한 검정의 채택 영역을 모수 관점에서 모은다.",
      "유의수준 0.05에서 기각되지 않는 모수값의 집합이다",
      "p값의 95% 분위수 하나다",
      "관측값의 95%를 담는다"
    ],
    "en": [
      "How is a two-sided test related to the 95% confidence interval obtained by inverting that test?",
      "Collect the acceptance regions of the tests for each simple hypothesis from the parameter's perspective.",
      "The interval is the set of parameter values not rejected at significance level 0.05.",
      "It is a single 95th percentile of the p-value.",
      "It contains 95% of the observations."
    ]
  },
  "pr-interval.legacy-5": {
    "source": [
      "표준오차가 1/√n에 비례할 때 신뢰수준을 고정하고 반폭을 1/3로 줄이려면 표본수를 몇 배로 하는가?",
      "반폭은 √n에 반비례하므로 제곱 배수만큼 표본을 늘려야 한다.",
      "9배",
      "3배",
      "27배"
    ],
    "en": [
      "If the standard error is proportional to \\(1/\\sqrt n\\), by what factor must the sample size increase to reduce the half-width to one-third while holding the confidence level fixed?",
      "The half-width is inversely proportional to \\(\\sqrt n\\), so the sample size must increase by the square of the reduction factor.",
      "A factor of 9",
      "A factor of 3",
      "A factor of 27"
    ]
  },
  "pr-reduce.legacy-1": {
    "source": [
      "베르누이 독립표본에서 성공 수 K가 주어졌다. 0<p<1에서 성공이 k회인 구체적 배열들의 조건부 확률은?",
      "각 배열의 우도가 pᵏ(1−p)ⁿ⁻ᵏ로 같아 조건화하면 p가 사라진다.",
      "모든 배열에서 같다",
      "p가 클수록 처음에 성공한 배열이 더 크다",
      "마지막에 성공한 배열만 양수다"
    ],
    "en": [
      "In an independent Bernoulli sample, the number of successes \\(K\\) is given. For \\(0<p<1\\), how do the conditional probabilities of specific arrangements with \\(k\\) successes compare?",
      "Every arrangement has likelihood \\(p^k(1-p)^{n-k}\\), so conditioning eliminates \\(p\\).",
      "They are equal for all arrangements.",
      "As \\(p\\) increases, arrangements with early successes become more probable.",
      "Only arrangements with a final success have positive probability."
    ]
  },
  "pr-reduce.legacy-2": {
    "source": [
      "충분통계량 T의 정의에 해당하는 것은?",
      "T가 관측 자료에 들어 있는 모수에 관한 정보를 모두 보존한다.",
      "T가 주어졌을 때 전체 표본의 조건부분포가 모수에 의존하지 않는다",
      "T의 기댓값이 항상 모수다",
      "T가 절대 음수가 아니다"
    ],
    "en": [
      "Which statement defines a sufficient statistic \\(T\\)?",
      "\\(T\\) retains all the information about the parameter contained in the observed data.",
      "Given \\(T\\), the conditional distribution of the full sample does not depend on the parameter.",
      "The expectation of \\(T\\) is always the parameter.",
      "\\(T\\) is never negative."
    ]
  },
  "pr-reduce.legacy-3": {
    "source": [
      "우도 fθ(x)가 gθ(T(x))h(x)로 인수분해되고 h는 θ와 무관하다. 인수분해 정리에서 얻는 결론은?",
      "모수에 의존하는 부분이 전부 T를 통해 자료를 본다.",
      "T가 충분통계량이다",
      "T가 반드시 정규분포다",
      "h가 항상 1이다"
    ],
    "en": [
      "Suppose the likelihood \\(f_\\theta(x)\\) factors as \\(g_\\theta(T(x))h(x)\\), where \\(h\\) does not depend on \\(\\theta\\). What does the factorization theorem imply?",
      "All parameter-dependent parts depend on the data only through \\(T\\).",
      "\\(T\\) is a sufficient statistic.",
      "\\(T\\) must be normally distributed.",
      "\\(h\\) is always 1."
    ]
  },
  "pr-reduce.legacy-4": {
    "source": [
      "분산이 알려진 정규모형의 독립표본에서 미지 평균에 대한 충분통계량의 한 예는?",
      "제곱합을 전개하면 평균 모수와 자료가 함께 나오는 항은 표본합을 통해서만 나타난다.",
      "표본평균",
      "표본범위만",
      "첫 관측의 부호만"
    ],
    "en": [
      "For an independent sample from a normal model with known variance, what is an example of a sufficient statistic for the unknown mean?",
      "Expanding the sum of squares shows that the term involving both the mean parameter and the data depends on the sample only through its sum.",
      "The sample mean",
      "Only the sample range",
      "Only the sign of the first observation"
    ]
  },
  "pr-reduce.legacy-5": {
    "source": [
      "확률변수 U의 분포가 모든 모수값에서 같다. 이런 통계량은?",
      "보조통계량의 정의는 통계량의 분포가 모수에 의존하지 않는다는 것이다.",
      "보조통계량",
      "항상 완비충분통계량",
      "항상 최대우도추정량"
    ],
    "en": [
      "The distribution of a statistic \\(U\\) is the same for every parameter value. What is such a statistic called?",
      "An ancillary statistic has a distribution that does not depend on the parameter.",
      "An ancillary statistic",
      "Always a complete sufficient statistic",
      "Always a maximum likelihood estimator"
    ]
  },
  "pr-regress.legacy-1": {
    "source": [
      "회귀식 E[Y given x]=2+3x에서 x=4일 때 예측 평균은?",
      "절편 2에 기울기 3과 x의 곱을 더한다.",
      "14",
      "12",
      "20"
    ],
    "en": [
      "In the regression equation \\(E[Y\\mid x]=2+3x\\), what is the predicted mean at \\(x=4\\)?",
      "Add the intercept two to the product of the slope three and \\(x\\).",
      "14",
      "12",
      "20"
    ]
  },
  "pr-regress.legacy-2": {
    "source": [
      "보통최소제곱법이 최소화하는 양은?",
      "예측오차를 제곱해 모든 관측치에 대해 합산한 기준을 쓴다.",
      "잔차 제곱합",
      "잔차 절댓값 합",
      "잔차 최댓값"
    ],
    "en": [
      "What quantity does ordinary least squares minimize?",
      "It uses a criterion that squares the prediction errors and sums them over all observations.",
      "The sum of squared residuals",
      "The sum of absolute residuals",
      "The maximum residual"
    ]
  },
  "pr-regress.legacy-3": {
    "source": [
      "절편을 포함한 단순회귀에서 기울기의 최소제곱 추정량은?",
      "절편을 최적화한 뒤 남는 정규방정식을 기울기에 대해 푼 식이다.",
      "중심화 교차곱의 합 / x의 중심화 제곱합",
      "y의 평균 / x의 평균",
      "x의 표준편차 / y의 표준편차"
    ],
    "en": [
      "In simple regression with an intercept, what is the least squares estimator of the slope?",
      "After optimizing the intercept, solve the remaining normal equation for the slope.",
      "The sum of centered cross-products divided by the centered sum of squares of \\(x\\)",
      "The mean of \\(y\\) divided by the mean of \\(x\\)",
      "The standard deviation of \\(x\\) divided by that of \\(y\\)"
    ]
  },
  "pr-regress.legacy-4": {
    "source": [
      "실제 y=8, 예측값 6이다. 잔차 y−ŷ는?",
      "관측값에서 예측값을 뺀다.",
      "2",
      "−2",
      "14"
    ],
    "en": [
      "The observed value is \\(y=8\\) and the predicted value is six. What is the residual \\(y-\\hat y\\)?",
      "Subtract the predicted value from the observed value.",
      "2",
      "\\(-2\\)",
      "14"
    ]
  },
  "pr-regress.legacy-5": {
    "source": [
      "절편을 포함한 최소제곱 회귀에서 잔차의 합은?",
      "절편에 대한 정상조건은 모든 잔차의 합이 0임을 뜻한다.",
      "0",
      "항상 표본 수와 같다",
      "항상 잔차 제곱합과 같다"
    ],
    "en": [
      "In least squares regression with an intercept, what is the sum of the residuals?",
      "The first-order condition for the intercept states that the sum of all residuals is zero.",
      "0",
      "Always the sample size",
      "Always the sum of squared residuals"
    ]
  },
  "pr-sampling.legacy-1": {
    "source": [
      "분산 25인 독립 동일분포 표본 100개의 평균의 표준오차는?",
      "표준편차 5를 √100으로 나눈다.",
      "0.5",
      "0.25",
      "5"
    ],
    "en": [
      "What is the standard error of the mean of 100 independent, identically distributed observations with variance 25?",
      "Divide the standard deviation five by \\(\\sqrt{100}\\).",
      "0.5",
      "0.25",
      "5"
    ]
  },
  "pr-sampling.legacy-2": {
    "source": [
      "정규모집단에서 크기 8의 독립표본을 뽑아 표본표준편차로 평균을 표준화한다. t 분포의 자유도는?",
      "표본평균을 추정하면서 자유도 하나가 소모된다.",
      "7",
      "8",
      "9"
    ],
    "en": [
      "An independent sample of size eight is drawn from a normal population, and the mean is standardized using the sample standard deviation. How many degrees of freedom does the resulting \\(t\\)-distribution have?",
      "Estimating the sample mean uses one degree of freedom.",
      "7",
      "8",
      "9"
    ]
  },
  "pr-sampling.legacy-3": {
    "source": [
      "정규 독립표본 n개의 불편표본분산이 S²이다. (n−1)S²/σ²의 분포는?",
      "평균을 추정한 표준화 잔차 제곱합의 분포다.",
      "자유도 n−1의 카이제곱",
      "표준정규",
      "자유도 n의 t"
    ],
    "en": [
      "For an independent normal sample of size \\(n\\), let \\(S^2\\) denote the unbiased sample variance. What is the distribution of \\((n-1)S^2/\\sigma^2\\)?",
      "It is the distribution of the sum of squared standardized residuals after estimating the mean.",
      "Chi-square with \\(n-1\\) degrees of freedom",
      "Standard normal",
      "\\(t\\)-distribution with \\(n\\) degrees of freedom"
    ]
  },
  "pr-sampling.legacy-4": {
    "source": [
      "독립 베르누이(0.5) 표본 4개의 표본평균이 정확히 0.5일 확률은?",
      "성공 2개인 6가지 배열이 각각 확률 1/16이다.",
      "6/16",
      "4/16",
      "8/16"
    ],
    "en": [
      "What is the probability that the sample mean of four independent Bernoulli\\((0.5)\\) observations is exactly \\(0.5\\)?",
      "There are six arrangements with two successes, each having probability \\(1/16\\).",
      "\\(6/16\\)",
      "\\(4/16\\)",
      "\\(8/16\\)"
    ]
  },
  "pr-sampling.legacy-5": {
    "source": [
      "정규 독립표본의 표본평균과 표본분산 사이의 관계는?",
      "정규모형에서 평균 방향과 그 직교 잔차 성분이 독립이다.",
      "서로 독립이다",
      "항상 같다",
      "합이 항상 1이다"
    ],
    "en": [
      "What is the relationship between the sample mean and sample variance of an independent normal sample?",
      "In a normal model, the component in the mean direction and its orthogonal residual component are independent.",
      "They are independent.",
      "They are always equal.",
      "Their sum is always one."
    ]
  },
  "pr-special.legacy-1": {
    "source": [
      "성공확률 1/4인 독립 시행에서 첫 성공까지 걸린 시행 횟수의 평균은?",
      "첫 시행부터 세는 기하분포의 평균은 1/p이다.",
      "4",
      "3",
      "1/4"
    ],
    "en": [
      "In independent trials with success probability \\(1/4\\), what is the expected number of trials until the first success?",
      "The geometric distribution counting trials from the first trial has mean \\(1/p\\).",
      "4",
      "3",
      "\\(1/4\\)"
    ]
  },
  "pr-special.legacy-2": {
    "source": [
      "평균 3인 포아송 확률변수의 분산은?",
      "포아송 분포의 평균과 분산은 같은 모수다.",
      "3",
      "9",
      "√3"
    ],
    "en": [
      "What is the variance of a Poisson random variable with mean three?",
      "The mean and variance of a Poisson distribution are equal to the same parameter.",
      "3",
      "9",
      "\\(\\sqrt3\\)"
    ]
  },
  "pr-special.legacy-3": {
    "source": [
      "독립 시행 5번, 성공확률 0.2이면 한 번도 성공하지 않을 확률은?",
      "다섯 번 모두 실패할 확률을 곱한다.",
      "0.8⁵",
      "0.2⁵",
      "1−0.8⁵"
    ],
    "en": [
      "In five independent trials with success probability \\(0.2\\), what is the probability of no successes?",
      "Multiply the probabilities of failure on all five trials.",
      "\\(0.8^5\\)",
      "\\(0.2^5\\)",
      "\\(1-0.8^5\\)"
    ]
  },
  "pr-special.legacy-4": {
    "source": [
      "평균 10, 표준편차 2인 정규분포를 표준화할 때 X=13의 z값은?",
      "평균에서 얼마나 떨어졌는지 표준편차 단위로 재면 (13−10)/2다.",
      "1.5",
      "0.75",
      "6"
    ],
    "en": [
      "For a normal distribution with mean ten and standard deviation two, what is the standardized \\(z\\)-score for \\(X=13\\)?",
      "Measure the deviation from the mean in standard deviation units: \\((13-10)/2\\).",
      "1.5",
      "0.75",
      "6"
    ]
  },
  "pr-special.legacy-5": {
    "source": [
      "빨간 공 5개와 흰 공 7개에서 복원 없이 4개를 뽑을 때 빨간 공 수의 분포는?",
      "유한 모집단에서 비복원 추출한 성공 개수를 센다.",
      "초기하분포",
      "포아송분포",
      "기하분포"
    ],
    "en": [
      "Four balls are drawn without replacement from five red balls and seven white balls. What is the distribution of the number of red balls?",
      "It counts successes in a sample drawn without replacement from a finite population.",
      "Hypergeometric distribution",
      "Poisson distribution",
      "Geometric distribution"
    ]
  },
  "pr-test.legacy-1": {
    "source": [
      "유의수준 0.05에서 p값이 0.03이다. 정해진 기각 규칙의 결론은?",
      "p값이 유의수준 이하이므로 기각한다. p값은 가설의 사후확률과 다르다.",
      "귀무가설 기각",
      "귀무가설이 참일 확률 0.03",
      "귀무가설이 거짓일 확률 0.97"
    ],
    "en": [
      "At significance level \\(0.05\\), a test gives a \\(p\\)-value of \\(0.03\\). What conclusion follows from the specified rejection rule?",
      "The \\(p\\)-value is at most the significance level, so reject. A \\(p\\)-value is not a posterior probability of a hypothesis.",
      "Reject the null hypothesis.",
      "The probability that the null hypothesis is true is \\(0.03\\).",
      "The probability that the null hypothesis is false is \\(0.97\\)."
    ]
  },
  "pr-test.legacy-2": {
    "source": [
      "참인 귀무가설을 기각하는 오류는?",
      "제1종 오류의 확률을 유의수준으로 통제한다.",
      "제1종 오류",
      "제2종 오류",
      "표집틀 오류"
    ],
    "en": [
      "What error is made by rejecting a true null hypothesis?",
      "The significance level controls the probability of a Type I error.",
      "Type I error",
      "Type II error",
      "Sampling frame error"
    ]
  },
  "pr-test.legacy-3": {
    "source": [
      "특정 대립모수 아래 제2종 오류 확률이 0.2이다. 이 대립에서의 검정력은?",
      "검정력은 대립이 참일 때 올바르게 기각할 확률이다.",
      "0.8",
      "0.2",
      "0.04"
    ],
    "en": [
      "For a particular alternative parameter, the probability of a Type II error is \\(0.2\\). What is the power against that alternative?",
      "Power is the probability of correctly rejecting the null when the alternative is true.",
      "0.8",
      "0.2",
      "0.04"
    ]
  },
  "pr-test.legacy-4": {
    "source": [
      "공정 동전을 귀무가설로 놓고 앞면 쪽 단측 검정을 한다. 3번 던져 전부 앞면이면 정확한 p값은?",
      "귀무가설에서 앞면이 3개 이상인 경우는 세 번 모두 앞면인 한 가지다.",
      "1/8",
      "1/4",
      "3/8"
    ],
    "en": [
      "Test the null hypothesis of a fair coin against the one-sided alternative favoring heads. If all three tosses are heads, what is the exact \\(p\\)-value?",
      "Under the null, the only outcome with at least three heads is heads on all three tosses.",
      "\\(1/8\\)",
      "\\(1/4\\)",
      "\\(3/8\\)"
    ]
  },
  "pr-test.legacy-5": {
    "source": [
      "각각 유의수준 0.01인 검정 5개의 귀무가설이 모두 참이다. 하나 이상 잘못 기각할 확률의 본페로니 상한은?",
      "전체 오류 사건은 개별 오류 사건의 합집합이고 각 확률 합이 0.05다.",
      "0.05",
      "0.01⁵",
      "0.5"
    ],
    "en": [
      "Five tests each have significance level \\(0.01\\), and all five null hypotheses are true. What is the Bonferroni upper bound on the probability of at least one false rejection?",
      "The overall error event is the union of the individual error events, whose probabilities sum to \\(0.05\\).",
      "0.05",
      "\\(0.01^5\\)",
      "0.5"
    ]
  }
});
