// Authored English translations, batch 02/10: probability (110), equations (190).
'use strict';
MA.quizEnglish.register({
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
  "pr-process.legacy-1": {
    "source": [
      "시점마다의 확률변수 Xₜ 전체를 무엇이라 하는가?",
      "시간 등의 지표를 따라 정의된 확률변수들의 모음이다.",
      "확률과정",
      "우도비",
      "분위수"
    ],
    "en": [
      "What is the entire collection of random variables \\(X_t\\) indexed by time called?",
      "It is a collection of random variables defined along an index such as time.",
      "A stochastic process",
      "A likelihood ratio",
      "A quantile"
    ]
  },
  "pr-process.legacy-2": {
    "source": [
      "비율 4의 포아송 과정에서 겹치지 않는 두 구간의 사건 수 사이의 관계는?",
      "포아송 과정에는 독립 증분 성질이 있다.",
      "독립이다",
      "항상 같다",
      "항상 합이 4다"
    ],
    "en": [
      "In a Poisson process of rate 4, how are the event counts in two disjoint intervals related?",
      "A Poisson process has independent increments.",
      "They are independent.",
      "They are always equal.",
      "Their sum is always 4."
    ]
  },
  "pr-process.legacy-3": {
    "source": [
      "독립 베르누이(1/2) 시행에서 시점 t까지의 성공 수를 Sₜ라 한다. Sₜ₊₁−Sₜ의 분포는?",
      "증분은 바로 다음 한 시행의 지시값이다.",
      "베르누이(1/2)",
      "균등[0,1]",
      "이항(t,1/2)"
    ],
    "en": [
      "In independent Bernoulli(1/2) trials, let \\(S_t\\) be the number of successes through time \\(t\\). What is the distribution of \\(S_{t+1}-S_t\\)?",
      "The increment is simply the indicator of the next trial.",
      "Bernoulli(1/2)",
      "Uniform on \\([0,1]\\)",
      "Binomial\\((t,1/2)\\)"
    ]
  },
  "pr-process.legacy-4": {
    "source": [
      "마르코프 과정에서 과거 전체를 알고 현재 상태도 알 때 다음 상태의 조건부 분포는 무엇으로 정해지는가?",
      "마르코프 성질은 현재 상태에 조건화하면 추가 과거 정보가 필요 없다는 뜻이다.",
      "현재 상태와 전이법칙",
      "과거 최댓값만",
      "무조건 정상분포"
    ],
    "en": [
      "In a Markov process, if the entire past and current state are known, what determines the conditional distribution of the next state?",
      "The Markov property means that no additional past information is needed after conditioning on the current state.",
      "The current state and transition law",
      "Only the past maximum",
      "Always the stationary distribution"
    ]
  },
  "pr-process.legacy-5": {
    "source": [
      "표준 브라운 운동 B에서 B(3)−B(1)의 분산은?",
      "증분의 분산은 경과 시간 3−1이다.",
      "2",
      "3",
      "4"
    ],
    "en": [
      "For standard Brownian motion \\(B\\), what is the variance of \\(B(3)-B(1)\\)?",
      "The variance of the increment is the elapsed time \\(3-1\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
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
  "pr-stationary.legacy-1": {
    "source": [
      "약정상 과정의 평균함수는 시간에 따라 어떻게 되는가?",
      "약정상성은 일정한 평균과 시차에만 의존하는 공분산을 요구한다.",
      "상수다",
      "반드시 증가한다",
      "반드시 0이다"
    ],
    "en": [
      "How does the mean function of a weakly stationary process vary with time?",
      "Weak stationarity requires a constant mean and covariance depending only on the lag.",
      "It is constant.",
      "It must increase.",
      "It must be zero."
    ]
  },
  "pr-stationary.legacy-2": {
    "source": [
      "약정상 과정에서 자기공분산 γ(0)은 무엇인가?",
      "시차 0에서는 같은 시점의 값끼리 공분산을 취한다.",
      "한 시점 값의 분산",
      "두 독립 시점 값의 곱",
      "평균의 두 배"
    ],
    "en": [
      "What is the autocovariance \\(\\gamma(0)\\) of a weakly stationary process?",
      "At lag zero, the covariance is taken between the value at a time and itself.",
      "The variance at a single time",
      "The product of values at two independent times",
      "Twice the mean"
    ]
  },
  "pr-stationary.legacy-3": {
    "source": [
      "Xₜ=Z가 모든 t에서 같고 Var(Z)=2이다. 자기공분산 γ(h)는?",
      "어느 두 시점의 변수도 같은 Z이므로 공분산이 2다.",
      "모든 h에서 2",
      "h≠0이면 0",
      "항상 h²"
    ],
    "en": [
      "Suppose \\(X_t=Z\\) for all \\(t\\) and \\(\\operatorname{Var}(Z)=2\\). What is the autocovariance \\(\\gamma(h)\\)?",
      "The variables at any two times are the same \\(Z\\), so their covariance is 2.",
      "2 for every \\(h\\)",
      "0 if \\(h\\ne0\\)",
      "Always \\(h^2\\)"
    ]
  },
  "pr-stationary.legacy-4": {
    "source": [
      "분산 1인 평균 0의 독립 동일분포 과정에서 시차 1의 자기상관은?",
      "서로 다른 시점은 독립이어서 공분산이 0이다.",
      "0",
      "1",
      "−1"
    ],
    "en": [
      "What is the lag-one autocorrelation of an i.i.d. process with mean 0 and variance 1?",
      "Distinct times are independent, so the covariance is zero.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ]
  },
  "pr-stationary.legacy-5": {
    "source": [
      "엄격정상 과정에 대해 항상 성립하는 것은?",
      "정상성은 표본경로 자체가 아니라 분포의 시간 이동 불변성이다.",
      "모든 유한차원 분포가 공통 시간 이동에 불변이다",
      "모든 경로가 상수다",
      "모든 시점이 독립이다"
    ],
    "en": [
      "Which statement always holds for a strictly stationary process?",
      "Stationarity concerns time-shift invariance of distributions, not of sample paths themselves.",
      "All finite-dimensional distributions are invariant under a common time shift.",
      "All paths are constant.",
      "All time points are independent."
    ]
  },
  "pr-renewal.legacy-1": {
    "source": [
      "서로 독립이고 동일분포인 양의 도착간격 평균이 4분이다. 장기 평균 갱신률은?",
      "각 갱신에 평균 4분이 걸리므로 단위시간 갱신 수는 평균 간격의 역수다.",
      "분당 1/4",
      "분당 4",
      "분당 16"
    ],
    "en": [
      "Independent, identically distributed positive interarrival times have mean 4 minutes. What is the long-run average renewal rate?",
      "Each renewal takes 4 minutes on average, so the number of renewals per unit time is the reciprocal of the mean interarrival time.",
      "1/4 per minute",
      "4 per minute",
      "16 per minute"
    ]
  },
  "pr-renewal.legacy-2": {
    "source": [
      "갱신시각 Tₙ을 최초 n개 간격의 합으로 정의한다. N(t) ≥ n과 같은 사건은?",
      "n번째 갱신시각이 이미 지나야 적어도 n번의 갱신이 있었다.",
      "Tₙ ≤ t",
      "Tₙ > t",
      "Tₙ₊₁ ≤ 0"
    ],
    "en": [
      "Define the renewal time \\(T_n\\) as the sum of the first \\(n\\) interarrival times. Which event is equivalent to \\(N(t)\\ge n\\)?",
      "For at least \\(n\\) renewals to have occurred, the \\(n\\)-th renewal must already have taken place.",
      "\\(T_n\\le t\\)",
      "\\(T_n>t\\)",
      "\\(T_{n+1}\\le0\\)"
    ]
  },
  "pr-renewal.legacy-3": {
    "source": [
      "항상 3분 간격으로 갱신하고 첫 갱신은 3분이다. 10분까지의 갱신 횟수는?",
      "시각 3,6,9분에 갱신한다.",
      "3",
      "4",
      "2"
    ],
    "en": [
      "Renewals occur at exactly 3-minute intervals, starting at minute 3. How many renewals occur by minute 10?",
      "Renewals occur at minutes 3, 6, and 9.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(2\\)"
    ]
  },
  "pr-renewal.legacy-4": {
    "source": [
      "한 주기의 평균 보상이 6이고 평균 길이가 2이다. 갱신보상정리에서 장기 단위시간 평균 보상은?",
      "한 주기 평균 보상을 평균 주기 길이로 나눈다.",
      "3",
      "12",
      "1/3"
    ],
    "en": [
      "The mean reward per cycle is 6 and the mean cycle length is 2. According to the renewal reward theorem, what is the long-run mean reward per unit time?",
      "Divide the mean reward per cycle by the mean cycle length.",
      "\\(3\\)",
      "\\(12\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-renewal.legacy-5": {
    "source": [
      "도착간격이 독립인 비율 λ의 지수분포일 때 갱신계수 과정은?",
      "지수 도착간격을 가진 갱신과정이 균질 포아송 과정이다.",
      "비율 λ의 포아송 과정",
      "시간불변 상수 과정",
      "브라운 운동"
    ],
    "en": [
      "If the interarrival times are independent exponential random variables of rate \\(\\lambda\\), what is the renewal counting process?",
      "A renewal process with exponential interarrival times is a homogeneous Poisson process.",
      "A Poisson process of rate \\(\\lambda\\)",
      "A constant process invariant in time",
      "Brownian motion"
    ]
  },
  "pr-queues.legacy-1": {
    "source": [
      "M/M/1 대기행렬의 도착률 λ=2, 서비스율 μ=5이다. 이용률은?",
      "단일 서버에서 제공 부하는 λ/μ이다.",
      "0.4",
      "2.5",
      "0.6"
    ],
    "en": [
      "An M/M/1 queue has arrival rate \\(\\lambda=2\\) and service rate \\(\\mu=5\\). What is its utilization?",
      "For a single server, the offered load is \\(\\lambda/\\mu\\).",
      "\\(0.4\\)",
      "\\(2.5\\)",
      "\\(0.6\\)"
    ]
  },
  "pr-queues.legacy-2": {
    "source": [
      "정상상태 M/M/1 대기행렬의 이용률이 0.6이다. 시스템이 비어 있을 확률은?",
      "정상 분포는 P(N=n)=(1−ρ)ρⁿ이며 n=0을 대입한다.",
      "0.4",
      "0.6",
      "0.36"
    ],
    "en": [
      "An M/M/1 queue in steady state has utilization 0.6. What is the probability that the system is empty?",
      "The stationary distribution is \\(P(N=n)=(1-\\rho)\\rho^n\\); substitute \\(n=0\\).",
      "\\(0.4\\)",
      "\\(0.6\\)",
      "\\(0.36\\)"
    ]
  },
  "pr-queues.legacy-3": {
    "source": [
      "안정적인 시스템에서 단위시간당 평균 도착률이 3이고 평균 체류시간이 2이다. 리틀 법칙에 따른 시스템 내 평균 고객 수는?",
      "L=λW로 대기와 서비스를 합친 전체 고객 수를 구한다.",
      "6",
      "1.5",
      "5"
    ],
    "en": [
      "A stable system has mean arrival rate 3 per unit time and mean sojourn time 2. What is the mean number of customers in the system according to Little's law?",
      "Use \\(L=\\lambda W\\) to obtain the total number of customers waiting or in service.",
      "\\(6\\)",
      "\\(1.5\\)",
      "\\(5\\)"
    ]
  },
  "pr-queues.legacy-4": {
    "source": [
      "표준 무한용량 M/M/1에서 양의 재귀적 정상상태를 위한 조건은?",
      "장기적인 서비스 능력이 도착 부하보다 커야 정상확률이 정규화된다.",
      "λ < μ",
      "λ > μ",
      "λ = μ만"
    ],
    "en": [
      "What condition ensures a positive recurrent steady state for a standard infinite-capacity M/M/1 queue?",
      "Long-run service capacity must exceed the arrival load for the stationary probabilities to be normalizable.",
      "\\(\\lambda<\\mu\\)",
      "\\(\\lambda>\\mu\\)",
      "Only \\(\\lambda=\\mu\\)"
    ]
  },
  "pr-queues.legacy-5": {
    "source": [
      "M/M/1에서 현재 고객이 한 명 이상 있다. 다음 사건이 도착일 확률은? (λ=1, μ=3)",
      "독립 지수 도착·서비스 시계가 경쟁하므로 도착률을 합한 비율로 나눈다.",
      "1/4",
      "3/4",
      "1/3"
    ],
    "en": [
      "There is at least one customer in an M/M/1 queue. What is the probability that the next event is an arrival, given \\(\\lambda=1,\\mu=3\\)?",
      "Independent exponential arrival and service clocks compete, so divide the arrival rate by the sum of the rates.",
      "\\(1/4\\)",
      "\\(3/4\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-martingale.legacy-1": {
    "source": [
      "과거 전체 정보가 주어졌을 때 다음 값의 조건부 기댓값이 현재 값과 같은 적분가능한 적응과정은?",
      "마팅게일은 주어진 정보에 관해 예측 가능한 평균 변화가 없다.",
      "마팅게일",
      "갱신과정",
      "단순히 독립인 모든 과정"
    ],
    "en": [
      "What is an integrable adapted process whose conditional expectation at the next time, given all past information, equals its current value?",
      "A martingale has no predictable mean change relative to the given information.",
      "A martingale",
      "A renewal process",
      "Any process with independent values"
    ]
  },
  "pr-martingale.legacy-2": {
    "source": [
      "공정한 ±1 독립 보행 Sₙ에 대해 과거가 주어졌을 때 Sₙ₊₁−Sₙ의 조건부 평균은?",
      "독립인 다음 걸음이 +1,−1을 같은 확률로 취한다.",
      "0",
      "1",
      "Sₙ"
    ],
    "en": [
      "For a fair random walk \\(S_n\\) with independent steps of \\(\\pm1\\), what is the conditional mean of \\(S_{n+1}-S_n\\) given the past?",
      "The independent next step takes values \\(+1\\) and \\(-1\\) with equal probability.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(S_n\\)"
    ]
  },
  "pr-martingale.legacy-3": {
    "source": [
      "공정 보행에서 S₀=0이다. Sₙ²에서 어떤 결정론적 양을 빼면 마팅게일이 되는가?",
      "한 걸음 후 제곱의 조건부 평균은 Sₙ²+1이다.",
      "n",
      "n²",
      "√n"
    ],
    "en": [
      "For a fair random walk with \\(S_0=0\\), what deterministic quantity must be subtracted from \\(S_n^2\\) to obtain a martingale?",
      "The conditional mean of the square after one step is \\(S_n^2+1\\).",
      "\\(n\\)",
      "\\(n^2\\)",
      "\\(\\sqrt n\\)"
    ]
  },
  "pr-martingale.legacy-4": {
    "source": [
      "마팅게일 M에서 E[M₀]=4이고 각 Mₙ이 적분 가능하다. 고정 n에서 E[Mₙ]은?",
      "조건부 기대 등식에 반복기댓값을 적용한다.",
      "4",
      "4n",
      "0"
    ],
    "en": [
      "For a martingale \\(M\\) with \\(E[M_0]=4\\) and each \\(M_n\\) integrable, what is \\(E[M_n]\\) for fixed \\(n\\)?",
      "Apply iterated expectation to the conditional expectation identity.",
      "\\(4\\)",
      "\\(4n\\)",
      "\\(0\\)"
    ]
  },
  "pr-martingale.legacy-5": {
    "source": [
      "동전 던지기의 자연 여과에서 다음 중 정지시간은?",
      "현재까지의 관측만으로 첫 앞면이 이미 나왔는지 결정할 수 있다.",
      "처음 앞면이 나오는 시각",
      "첫 10회 중 마지막 앞면 시각(없으면 0)",
      "첫째와 둘째 결과가 같으면 1, 다르면 2"
    ],
    "en": [
      "Which of the following is a stopping time for the natural filtration of coin tossing?",
      "The observations so far determine whether the first head has already occurred.",
      "The time of the first head",
      "The time of the last head among the first ten tosses (0 if none)",
      "1 if the first two outcomes match, and 2 otherwise"
    ]
  },
  "pr-diffusion.legacy-1": {
    "source": [
      "표준 브라운 운동 B에서 B(t)−B(s)는 어떤 분포인가? (t>s)",
      "브라운 운동의 증분은 시간차에 비례한 분산의 중심 정규분포다.",
      "평균 0, 분산 t−s인 정규분포",
      "평균 t−s인 포아송분포",
      "[s,t] 균등분포"
    ],
    "en": [
      "For standard Brownian motion \\(B\\), what is the distribution of \\(B(t)-B(s)\\) when \\(t>s\\)?",
      "Brownian increments are centered normal random variables with variance proportional to the elapsed time.",
      "Normal with mean 0 and variance \\(t-s\\)",
      "Poisson with mean \\(t-s\\)",
      "Uniform on \\([s,t]\\)"
    ]
  },
  "pr-diffusion.legacy-2": {
    "source": [
      "X(t)=2t+3B(t)이고 B는 표준 브라운 운동이다. X(4)의 평균은?",
      "브라운 항의 평균이 0이어서 드리프트 2×4만 남는다.",
      "8",
      "12",
      "36"
    ],
    "en": [
      "Let \\(X(t)=2t+3B(t)\\), where \\(B\\) is standard Brownian motion. What is the mean of \\(X(4)\\)?",
      "The Brownian term has mean zero, leaving only the drift \\(2\\times4\\).",
      "\\(8\\)",
      "\\(12\\)",
      "\\(36\\)"
    ]
  },
  "pr-diffusion.legacy-3": {
    "source": [
      "X(t)=μt+σB(t)의 분산은?",
      "결정론적 드리프트는 분산에 영향을 주지 않고 B(t)의 분산은 t이다.",
      "σ²t",
      "μ²t",
      "σt²"
    ],
    "en": [
      "What is the variance of \\(X(t)=\\mu t+\\sigma B(t)\\)?",
      "The deterministic drift does not affect variance, and the variance of \\(B(t)\\) is \\(t\\).",
      "\\(\\sigma^2t\\)",
      "\\(\\mu^2t\\)",
      "\\(\\sigma t^2\\)"
    ]
  },
  "pr-diffusion.legacy-4": {
    "source": [
      "표준 브라운 운동에서 Cov(B(2),B(5))는?",
      "B(5)를 B(2)와 독립인 이후 증분의 합으로 분해한다.",
      "2",
      "5",
      "10"
    ],
    "en": [
      "For standard Brownian motion, what is \\(\\operatorname{Cov}(B(2),B(5))\\)?",
      "Decompose \\(B(5)\\) into \\(B(2)\\) and a subsequent increment independent of it.",
      "\\(2\\)",
      "\\(5\\)",
      "\\(10\\)"
    ]
  },
  "pr-diffusion.legacy-5": {
    "source": [
      "표준 브라운 운동의 시점 1에서 3까지의 증분과 4에서 5까지의 증분의 관계는?",
      "겹치지 않는 시간 구간의 증분은 독립이다.",
      "독립이다",
      "항상 같다",
      "항상 부호가 반대다"
    ],
    "en": [
      "How are the increments of standard Brownian motion from time 1 to 3 and from time 4 to 5 related?",
      "Increments over disjoint time intervals are independent.",
      "They are independent.",
      "They are always equal.",
      "Their signs are always opposite."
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
  "ode-basic.legacy-1": {
    "source": [
      "(y″)³+y′=t의 미분방정식 차수는?",
      "가장 높은 도함수는 y″이다.",
      "2",
      "3",
      "1"
    ],
    "en": [
      "What is the order of the differential equation \\((y'')^3+y'=t\\)?",
      "The highest derivative is \\(y''\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "ode-basic.legacy-2": {
    "source": [
      "y′=2y, y(0)=3의 해는?",
      "초기값과 도함수 조건을 모두 대입한다.",
      "3e^(2t)",
      "2e^(3t)",
      "3+2t"
    ],
    "en": [
      "What is the solution of \\(y'=2y,\\ y(0)=3\\)?",
      "Substitute into both the initial condition and the differential equation.",
      "\\(3e^{2t}\\)",
      "\\(2e^{3t}\\)",
      "\\(3+2t\\)"
    ]
  },
  "ode-basic.legacy-3": {
    "source": [
      "y′=y(1−y)의 상수해는?",
      "상수해에서는 우변이 0이다.",
      "0과 1",
      "1만 존재",
      "모든 실수"
    ],
    "en": [
      "What are the constant solutions of \\(y'=y(1-y)\\)?",
      "The right-hand side is zero for a constant solution.",
      "0 and 1",
      "Only 1",
      "All real numbers"
    ]
  },
  "ode-basic.legacy-4": {
    "source": [
      "다음 중 y에 관한 선형식은?",
      "y와 도함수의 계수는 독립변수에만 의존할 수 있다.",
      "y′+t²y=sin t",
      "y′+y²=t",
      "yy′=1"
    ],
    "en": [
      "Which of the following equations is linear in \\(y\\)?",
      "The coefficients of \\(y\\) and its derivatives may depend only on the independent variable.",
      "\\(y'+t^2y=\\sin t\\)",
      "\\(y'+y^2=t\\)",
      "\\(yy'=1\\)"
    ]
  },
  "ode-basic.legacy-5": {
    "source": [
      "y′=t−y의 방향장에서 (2,3)을 지나는 해의 기울기는?",
      "주어진 점에서 우변 2−3을 계산한다.",
      "−1",
      "1",
      "5"
    ],
    "en": [
      "In the slope field of \\(y'=t-y\\), what is the slope of the solution through \\((2,3)\\)?",
      "Evaluate the right-hand side \\(2-3\\) at the given point.",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(5\\)"
    ]
  },
  "ode-first.legacy-1": {
    "source": [
      "y′=ty, y(0)=2의 해는?",
      "변수를 분리해 적분하면 지수가 t²/2이다.",
      "2exp(t²/2)",
      "2exp(t)",
      "exp(t²)+1"
    ],
    "en": [
      "What is the solution of \\(y'=ty,\\ y(0)=2\\)?",
      "Separating variables and integrating gives the exponent \\(t^2/2\\).",
      "\\(2\\exp(t^2/2)\\)",
      "\\(2\\exp(t)\\)",
      "\\(\\exp(t^2)+1\\)"
    ]
  },
  "ode-first.legacy-2": {
    "source": [
      "y′+3y=t에 쓸 적분인자는?",
      "μ′=3μ이면 좌변이 (μy)′ 꼴이다.",
      "e^(3t)",
      "e^(t²/2)",
      "3t"
    ],
    "en": [
      "What integrating factor can be used for \\(y'+3y=t\\)?",
      "If \\(\\mu'=3\\mu\\), the left-hand side takes the form \\((\\mu y)'\\).",
      "\\(e^{3t}\\)",
      "\\(e^{t^2/2}\\)",
      "\\(3t\\)"
    ]
  },
  "ode-first.legacy-3": {
    "source": [
      "y′=1+y², y(0)=0의 해가 유한한 최대 열린 구간은?",
      "해 tan t에서 처음으로 나타나는 양쪽 극을 찾는다.",
      "(−π/2,π/2)",
      "(−π,π)",
      "실수 전체"
    ],
    "en": [
      "What is the maximal open interval on which the solution of \\(y'=1+y^2,\\ y(0)=0\\) is finite?",
      "Find the first poles of the solution \\(\\tan t\\) on either side.",
      "\\((-\\pi/2,\\pi/2)\\)",
      "\\((-\\pi,\\pi)\\)",
      "All of \\(\\mathbb R\\)"
    ]
  },
  "ode-first.legacy-4": {
    "source": [
      "(2xy+1)dx+x²dy=0의 해곡선을 주는 보존량은?",
      "x²y+x의 전미분을 취하면 주어진 식이다.",
      "x²y+x",
      "xy²+y",
      "2xy+x²"
    ],
    "en": [
      "Which conserved quantity describes the solution curves of \\((2xy+1)\\,dx+x^2\\,dy=0\\)?",
      "Taking the total differential of \\(x^2y+x\\) yields the given expression.",
      "\\(x^2y+x\\)",
      "\\(xy^2+y\\)",
      "\\(2xy+x^2\\)"
    ]
  },
  "ode-first.legacy-5": {
    "source": [
      "y′+y=y²에서 영이 아닌 해에 쓰는 치환은?",
      "u′=−y′/y²를 쓰면 u′−u=−1이 된다.",
      "u=1/y",
      "u=e^y",
      "u=y³"
    ],
    "en": [
      "What substitution is used for nonzero solutions of \\(y'+y=y^2\\)?",
      "Using \\(u'=-y'/y^2\\) gives \\(u'-u=-1\\).",
      "\\(u=1/y\\)",
      "\\(u=e^y\\)",
      "\\(u=y^3\\)"
    ]
  },
  "ode-models.legacy-1": {
    "source": [
      "20°C 방에서 80°C인 물체가 뉴턴 냉각 법칙을 따라 10분 후 50°C다. 20분 후 온도는?",
      "주위와의 온도 차가 10분마다 절반이 된다.",
      "35°C",
      "25°C",
      "40°C"
    ],
    "en": [
      "An object initially at 80°C in a room at 20°C cools according to Newton's law and reaches 50°C after 10 minutes. What is its temperature after 20 minutes?",
      "The temperature difference from the surroundings halves every 10 minutes.",
      "35°C",
      "25°C",
      "40°C"
    ]
  },
  "ode-models.legacy-2": {
    "source": [
      "반감기가 3시간인 물질 80g은 9시간 후 얼마인가?",
      "반감기 세 번 동안 80(1/2)³으로 감소한다.",
      "10g",
      "20g",
      "30g"
    ],
    "en": [
      "A substance with a half-life of 3 hours initially weighs 80 g. How much remains after 9 hours?",
      "After three half-lives, the amount decreases to \\(80(1/2)^3\\).",
      "10 g",
      "20 g",
      "30 g"
    ]
  },
  "ode-models.legacy-3": {
    "source": [
      "용액이 잘 섞인 100L 탱크에서 분당 2L를 빼고 같은 양의 순수를 넣는다. 소금량 S의 식은?",
      "유출량은 유량 2에 농도 S/100을 곱한다.",
      "S′=−S/50",
      "S′=−2S",
      "S′=−S/100"
    ],
    "en": [
      "A well-mixed 100 L tank has 2 L of solution removed each minute and the same amount of pure water added. Which equation governs the amount of salt \\(S\\)?",
      "The outflow of salt is the flow rate 2 times the concentration \\(S/100\\).",
      "\\(S'=-S/50\\)",
      "\\(S'=-2S\\)",
      "\\(S'=-S/100\\)"
    ]
  },
  "ode-models.legacy-4": {
    "source": [
      "개체수 P의 증가율이 P′=0.1P(1−P/400)이다. 0보다 큰 평형 개체수는?",
      "증가율의 두 인자 중 두 번째가 0이 되어야 한다.",
      "400",
      "40",
      "4"
    ],
    "en": [
      "A population \\(P\\) has growth rate \\(P'=0.1P(1-P/400)\\). What is its positive equilibrium population?",
      "The second of the two factors in the growth rate must vanish.",
      "\\(400\\)",
      "\\(40\\)",
      "\\(4\\)"
    ]
  },
  "ode-models.legacy-5": {
    "source": [
      "아래 방향이 양이고 낙하 속도가 v≥0이다. 선형 저항에서 mv′=mg−kv이면 종단 속도는?",
      "중력과 저항이 같아져 가속도가 0이다.",
      "mg/k",
      "k/mg",
      "g/k"
    ],
    "en": [
      "Take downward as positive and let the falling speed be \\(v\\ge0\\). Under linear drag, \\(mv'=mg-kv\\). What is the terminal velocity?",
      "Gravity and drag balance, making acceleration zero.",
      "\\(mg/k\\)",
      "\\(k/(mg)\\)",
      "\\(g/k\\)"
    ]
  },
  "ode-second.legacy-1": {
    "source": [
      "y″−4y′+4y=0의 독립인 해 한 쌍은?",
      "특성근 2가 중복되어 두 번째 해에 t가 붙는다.",
      "e^(2t), te^(2t)",
      "e^(2t), e^(−2t)",
      "cos(2t), sin(2t)"
    ],
    "en": [
      "Which pair consists of linearly independent solutions of \\(y''-4y'+4y=0\\)?",
      "The characteristic root 2 is repeated, so the second solution has a factor of \\(t\\).",
      "\\(e^{2t},te^{2t}\\)",
      "\\(e^{2t},e^{-2t}\\)",
      "\\(\\cos(2t),\\sin(2t)\\)"
    ]
  },
  "ode-second.legacy-2": {
    "source": [
      "y″+9y=0, y(0)=0, y′(0)=6의 해는?",
      "초기 속도는 사인 계수의 세 배다.",
      "2sin(3t)",
      "6sin(3t)",
      "2cos(3t)"
    ],
    "en": [
      "What is the solution of \\(y''+9y=0,\\ y(0)=0,\\ y'(0)=6\\)?",
      "The initial velocity is three times the sine coefficient.",
      "\\(2\\sin(3t)\\)",
      "\\(6\\sin(3t)\\)",
      "\\(2\\cos(3t)\\)"
    ]
  },
  "ode-second.legacy-3": {
    "source": [
      "y″+y=cos t에 합당한 특수해 후보는?",
      "우변이 동차해와 공명하므로 t를 곱한다.",
      "t(Acos t+Bsin t)",
      "Acos t+Bsin t",
      "Aexp(t)"
    ],
    "en": [
      "Which trial particular solution is appropriate for \\(y''+y=\\cos t\\)?",
      "The forcing term resonates with a homogeneous solution, so multiply by \\(t\\).",
      "\\(t(A\\cos t+B\\sin t)\\)",
      "\\(A\\cos t+B\\sin t\\)",
      "\\(A\\exp(t)\\)"
    ]
  },
  "ode-second.legacy-4": {
    "source": [
      "y₁=e^t, y₂=e^(−t)에 대해 W=y₁y₂′−y₁′y₂의 값은?",
      "두 곱의 값은 각각 −1과 1이다.",
      "−2",
      "0",
      "2e^t"
    ],
    "en": [
      "For \\(y_1=e^t,\\ y_2=e^{-t}\\), what is \\(W=y_1y_2'-y_1'y_2\\)?",
      "The two products are \\(-1\\) and 1, respectively.",
      "\\(-2\\)",
      "\\(0\\)",
      "\\(2e^t\\)"
    ]
  },
  "ode-second.legacy-5": {
    "source": [
      "y″+2y′+5y=0의 실수해가 보이는 거동은?",
      "특성근은 −1±2i이므로 진폭이 e^(−t)로 줄어든다.",
      "감쇠 진동",
      "무감쇠 진동",
      "단조 지수 성장"
    ],
    "en": [
      "What behavior do real solutions of \\(y''+2y'+5y=0\\) exhibit?",
      "The characteristic roots are \\(-1\\pm2i\\), so the amplitude decays as \\(e^{-t}\\).",
      "Damped oscillations",
      "Undamped oscillations",
      "Monotone exponential growth"
    ]
  },
  "ode-higher.legacy-1": {
    "source": [
      "(D−1)³y=0의 일반해는? D는 미분이다.",
      "삼중근 1의 해에 0차부터 2차까지 다항식을 곱한다.",
      "e^t(A+Bt+Ct²)",
      "Ae^t+Be^(2t)+Ce^(3t)",
      "A+Bt+Ct²"
    ],
    "en": [
      "What is the general solution of \\((D-1)^3y=0\\), where \\(D\\) denotes differentiation?",
      "For the triple root 1, multiply the exponential solution by polynomials of degrees 0 through 2.",
      "\\(e^t(A+Bt+Ct^2)\\)",
      "\\(Ae^t+Be^{2t}+Ce^{3t}\\)",
      "\\(A+Bt+Ct^2\\)"
    ]
  },
  "ode-higher.legacy-2": {
    "source": [
      "y‴−y′=0의 해공간을 생성하는 함수는?",
      "특성식 r(r−1)(r+1)=0을 푼다.",
      "1, e^t, e^(−t)",
      "1, t, t²",
      "e^t, te^t, t²e^t"
    ],
    "en": [
      "Which functions span the solution space of \\(y'''-y'=0\\)?",
      "Solve the characteristic equation \\(r(r-1)(r+1)=0\\).",
      "\\(1,e^t,e^{-t}\\)",
      "\\(1,t,t^2\\)",
      "\\(e^t,te^t,t^2e^t\\)"
    ]
  },
  "ode-higher.legacy-3": {
    "source": [
      "최고차 계수가 1이고 연속계수를 갖는 4차 선형 동차식의 해공간 차원은?",
      "한 점에서 0차부터 3차까지 초기값이 해를 결정한다.",
      "4",
      "2",
      "5"
    ],
    "en": [
      "What is the dimension of the solution space of a fourth-order homogeneous linear equation with leading coefficient 1 and continuous coefficients?",
      "Initial values of derivatives of orders 0 through 3 at one point determine a solution.",
      "\\(4\\)",
      "\\(2\\)",
      "\\(5\\)"
    ]
  },
  "ode-higher.legacy-4": {
    "source": [
      "(D²+1)²y=0에서 cos t, sin t 외에 더 필요한 기본해는?",
      "근 ±i가 모두 두 번 나타난다.",
      "t cos t, t sin t",
      "cos(2t), sin(2t)",
      "1, t"
    ],
    "en": [
      "For \\((D^2+1)^2y=0\\), which additional fundamental solutions are needed besides \\(\\cos t,\\sin t\\)?",
      "The roots \\(\\pm i\\) both occur twice.",
      "\\(t\\cos t,t\\sin t\\)",
      "\\(\\cos(2t),\\sin(2t)\\)",
      "\\(1,t\\)"
    ]
  },
  "ode-higher.legacy-5": {
    "source": [
      "L이 선형일 때 Ly₁=f, Ly₂=f라면 y₁−y₂가 만족하는 식은?",
      "선형성에 의해 우변의 차는 f−f이다.",
      "L(y₁−y₂)=0",
      "L(y₁−y₂)=2f",
      "L(y₁−y₂)=f²"
    ],
    "en": [
      "If \\(L\\) is linear and \\(Ly_1=f,\\ Ly_2=f\\), which equation does \\(y_1-y_2\\) satisfy?",
      "By linearity, the difference of the right-hand sides is \\(f-f\\).",
      "\\(L(y_1-y_2)=0\\)",
      "\\(L(y_1-y_2)=2f\\)",
      "\\(L(y_1-y_2)=f^2\\)"
    ]
  },
  "ode-series.legacy-1": {
    "source": [
      "y″+y=0에 y=Σaₙxⁿ을 대입한 점화식은?",
      "y″의 xⁿ 계수는 (n+2)(n+1)aₙ₊₂이다.",
      "aₙ₊₂=−aₙ/((n+2)(n+1))",
      "aₙ₊₂=−aₙ",
      "aₙ₊₁=aₙ/(n+1)"
    ],
    "en": [
      "What recurrence results from substituting \\(y=\\sum_n a_nx^n\\) into \\(y''+y=0\\)?",
      "The coefficient of \\(x^n\\) in \\(y''\\) is \\((n+2)(n+1)a_{n+2}\\).",
      "\\(a_{n+2}=-a_n/((n+2)(n+1))\\)",
      "\\(a_{n+2}=-a_n\\)",
      "\\(a_{n+1}=a_n/(n+1)\\)"
    ]
  },
  "ode-series.legacy-2": {
    "source": [
      "y″=xy, y(0)=1, y′(0)=0에서 x³의 계수는?",
      "y‴(0)=y(0)+0·y′(0)=1이고 3!로 나눈다.",
      "1/6",
      "1/3",
      "0"
    ],
    "en": [
      "For \\(y''=xy,\\ y(0)=1,\\ y'(0)=0\\), what is the coefficient of \\(x^3\\)?",
      "We have \\(y'''(0)=y(0)+0\\cdot y'(0)=1\\), and divide by \\(3!\\).",
      "\\(1/6\\)",
      "\\(1/3\\)",
      "\\(0\\)"
    ]
  },
  "ode-series.legacy-3": {
    "source": [
      "x²y″+xy′−4y=0에서 y=xʳ의 지표방정식은?",
      "r(r−1)+r−4를 정리한다.",
      "r²−4=0",
      "r²+r−4=0",
      "r(r−1)−4=0"
    ],
    "en": [
      "What is the indicial equation obtained from \\(y=x^r\\) in \\(x^2y''+xy'-4y=0\\)?",
      "Simplify \\(r(r-1)+r-4\\).",
      "\\(r^2-4=0\\)",
      "\\(r^2+r-4=0\\)",
      "\\(r(r-1)-4=0\\)"
    ]
  },
  "ode-series.legacy-4": {
    "source": [
      "표준형 y″+p(x)y′+q(x)y=0에서 x=0이 보통점인 충분조건은?",
      "계수가 그 점에서 해석적이면 보통점 멱급수 전개가 가능하다.",
      "p와 q가 0 부근에서 해석적이다",
      "p(0)=q(0)=0이다",
      "p와 q가 서로 같다"
    ],
    "en": [
      "For the standard form \\(y''+p(x)y'+q(x)y=0\\), what is a sufficient condition for \\(x=0\\) to be an ordinary point?",
      "If the coefficients are analytic at that point, a power series expansion at an ordinary point is possible.",
      "\\(p\\) and \\(q\\) are analytic near 0.",
      "\\(p(0)=q(0)=0\\).",
      "\\(p\\) and \\(q\\) are equal."
    ]
  },
  "ode-series.legacy-5": {
    "source": [
      "프로베니우스 해법의 기본 가정 꼴은?",
      "지표 r을 미정으로 두어 정칙특이점 주위에서 선도 차수를 맞춘다.",
      "xʳΣaₙxⁿ (a₀≠0)",
      "e^(rx)만 사용",
      "Σaₙsin(nx)만 사용"
    ],
    "en": [
      "What is the basic ansatz in the Frobenius method?",
      "Leave the exponent \\(r\\) undetermined to match the leading order near a regular singular point.",
      "\\(x^r\\sum_n a_nx^n\\), with \\(a_0\\ne0\\)",
      "Use only \\(e^{rx}\\)",
      "Use only \\(\\sum_n a_n\\sin(nx)\\)"
    ]
  },
  "ode-laplace.legacy-1": {
    "source": [
      "Y(s)=L{y}(s)라 하면 L{y′}는?",
      "부분적분의 아랫끝에서 초기값 항이 생긴다.",
      "sY(s)−y(0)",
      "sY(s)+y(0)",
      "Y(s)/s"
    ],
    "en": [
      "If \\(Y(s)=\\mathcal L\\{y\\}(s)\\), what is \\(\\mathcal L\\{y'\\}\\)?",
      "The initial-value term arises from the lower endpoint in integration by parts.",
      "\\(sY(s)-y(0)\\)",
      "\\(sY(s)+y(0)\\)",
      "\\(Y(s)/s\\)"
    ]
  },
  "ode-laplace.legacy-2": {
    "source": [
      "L⁻¹{1/(s+2)}는?",
      "지수 e^(at)의 변환은 1/(s−a)이다.",
      "e^(−2t)",
      "e^(2t)",
      "2sin t"
    ],
    "en": [
      "What is \\(\\mathcal L^{-1}\\{1/(s+2)\\}\\)?",
      "The transform of \\(e^{at}\\) is \\(1/(s-a)\\).",
      "\\(e^{-2t}\\)",
      "\\(e^{2t}\\)",
      "\\(2\\sin t\\)"
    ]
  },
  "ode-laplace.legacy-3": {
    "source": [
      "y″+4y=0, y(0)=0, y′(0)=1의 변환 Y(s)는?",
      "변환 후 방정식은 (s²+4)Y=1이다.",
      "1/(s²+4)",
      "s/(s²+4)",
      "1/(s+4)"
    ],
    "en": [
      "What is the transform \\(Y(s)\\) of the solution of \\(y''+4y=0,\\ y(0)=0,\\ y'(0)=1\\)?",
      "After transformation, the equation is \\((s^2+4)Y=1\\).",
      "\\(1/(s^2+4)\\)",
      "\\(s/(s^2+4)\\)",
      "\\(1/(s+4)\\)"
    ]
  },
  "ode-laplace.legacy-4": {
    "source": [
      "a>0이고 u가 단위 계단이면 u(t−a)f(t−a)의 변환은?",
      "적분의 시작점을 a로 이동해 변수를 바꾼다.",
      "e^(−as)F(s)",
      "e^(as)F(s)",
      "F(s−a)"
    ],
    "en": [
      "If \\(a>0\\) and \\(u\\) is the unit step function, what is the transform of \\(u(t-a)f(t-a)\\)?",
      "Shift the lower limit of integration to \\(a\\) and change variables.",
      "\\(e^{-as}F(s)\\)",
      "\\(e^{as}F(s)\\)",
      "\\(F(s-a)\\)"
    ]
  },
  "ode-laplace.legacy-5": {
    "source": [
      "F(s)G(s)를 역변환하면 시간 영역의 어떤 연산인가?",
      "두 함수의 합성곱은 ∫₀ᵗ f(t−u)g(u)du이다.",
      "합성곱",
      "점별 곱",
      "도함수의 합"
    ],
    "en": [
      "Taking the inverse transform of \\(F(s)G(s)\\) corresponds to which time-domain operation?",
      "The convolution of two functions is \\(\\int_0^t f(t-u)g(u)\\,du\\).",
      "Convolution",
      "Pointwise multiplication",
      "Sum of derivatives"
    ]
  },
  "ode-linsys.legacy-1": {
    "source": [
      "x′=Ax에서 Av=λv이면 초기값 v에서 출발하는 해는?",
      "도함수가 A를 곱한 것과 일치하고 t=0에서 v이다.",
      "e^(λt)v",
      "e^t λv",
      "v+λt"
    ],
    "en": [
      "In \\(x'=Ax\\), if \\(Av=\\lambda v\\), what solution starts at the initial value \\(v\\)?",
      "Its derivative agrees with multiplication by \\(A\\), and its value at \\(t=0\\) is \\(v\\).",
      "\\(e^{\\lambda t}v\\)",
      "\\(e^t\\lambda v\\)",
      "\\(v+\\lambda t\\)"
    ]
  },
  "ode-linsys.legacy-2": {
    "source": [
      "A=diag(−2,3), x(0)=(1,2)일 때 둘째 성분은?",
      "대각계의 둘째 방정식은 x₂′=3x₂이다.",
      "2e^(3t)",
      "2e^(−2t)",
      "3e^(2t)"
    ],
    "en": [
      "If \\(A=\\operatorname{diag}(-2,3)\\) and \\(x(0)=(1,2)\\), what is the second component?",
      "The second equation of the diagonal system is \\(x_2'=3x_2\\).",
      "\\(2e^{3t}\\)",
      "\\(2e^{-2t}\\)",
      "\\(3e^{2t}\\)"
    ]
  },
  "ode-linsys.legacy-3": {
    "source": [
      "기본행렬 Φ(t)의 열은 어떤 성질을 가져야 하나?",
      "각 열이 해이고 계의 전체 해공간을 생성한다.",
      "동차계의 선형독립인 해",
      "항상 단위벡터",
      "모두 같은 초기값"
    ],
    "en": [
      "What property must the columns of a fundamental matrix \\(\\Phi(t)\\) have?",
      "Each column is a solution, and the columns span the system's entire solution space.",
      "Linearly independent solutions of the homogeneous system",
      "Always unit vectors",
      "All have the same initial value"
    ]
  },
  "ode-linsys.legacy-4": {
    "source": [
      "상수행렬 A에 대해 t=0의 행렬지수 e^(tA)는?",
      "멱급수에서 0차항만 남는다.",
      "단위행렬",
      "영행렬",
      "A"
    ],
    "en": [
      "For a constant matrix \\(A\\), what is the matrix exponential \\(e^{tA}\\) at \\(t=0\\)?",
      "Only the degree-zero term of the power series remains.",
      "The identity matrix",
      "The zero matrix",
      "\\(A\\)"
    ]
  },
  "ode-linsys.legacy-5": {
    "source": [
      "x′=Ax+b(t)의 해에서 외력이 만드는 항은?",
      "시각 s의 입력을 e^((t−s)A)로 시각 t까지 전파한다.",
      "∫₀ᵗe^((t−s)A)b(s)ds",
      "e^(tA)b(t)",
      "∫₀ᵗAb(t)ds"
    ],
    "en": [
      "In the solution of \\(x'=Ax+b(t)\\), which term is contributed by the external forcing?",
      "The input at time \\(s\\) is propagated to time \\(t\\) by \\(e^{(t-s)A}\\).",
      "\\(\\int_0^t e^{(t-s)A}b(s)\\,ds\\)",
      "\\(e^{tA}b(t)\\)",
      "\\(\\int_0^t Ab(t)\\,ds\\)"
    ]
  },
  "ode-numeric.legacy-1": {
    "source": [
      "y′=t+y, y(0)=1에서 보폭 0.1로 전진 오일러 한 걸음을 하면?",
      "왼쪽 끝 기울기 1에 보폭 0.1을 곱해 더한다.",
      "1.1",
      "1.2",
      "1.01"
    ],
    "en": [
      "Starting from \\(y'=t+y,\\ y(0)=1\\), what does one forward Euler step of size 0.1 give?",
      "Multiply the slope 1 at the left endpoint by the step size 0.1 and add it.",
      "\\(1.1\\)",
      "\\(1.2\\)",
      "\\(1.01\\)"
    ]
  },
  "ode-numeric.legacy-2": {
    "source": [
      "전진 오일러법으로 y′=−4y를 적분할 때 크기가 매 걸음 줄어드는 양의 보폭 범위는?",
      "증폭인자 1−4h가 −1과 1 사이여야 한다.",
      "0<h<1/2",
      "0<h<1",
      "h>1/2"
    ],
    "en": [
      "When integrating \\(y'=-4y\\) by forward Euler, which positive step sizes make the magnitude decrease at every step?",
      "The amplification factor \\(1-4h\\) must lie strictly between \\(-1\\) and 1.",
      "\\(0<h<1/2\\)",
      "\\(0<h<1\\)",
      "\\(h>1/2\\)"
    ]
  },
  "ode-numeric.legacy-3": {
    "source": [
      "충분히 매끄러운 비강성 문제에서 고전적 RK4의 보폭을 절반으로 줄이면 고정 시간의 주도 오차는 약 몇 배인가?",
      "전역 오차의 주도항은 h⁴에 비례한다.",
      "1/16배",
      "1/4배",
      "1/2배"
    ],
    "en": [
      "For a sufficiently smooth nonstiff problem, by approximately what factor does the leading error at a fixed time change when the classical RK4 step size is halved?",
      "The leading term in the global error is proportional to \\(h^4\\).",
      "A factor of 1/16",
      "A factor of 1/4",
      "A factor of 1/2"
    ]
  },
  "ode-numeric.legacy-4": {
    "source": [
      "후진 오일러법을 y′=−ay에 쓸 때(a>0) 한 걸음의 증폭인자는?",
      "새 시점의 y로 기울기를 계산해 방정식을 푼다.",
      "1/(1+ah)",
      "1−ah",
      "1/(1−ah)"
    ],
    "en": [
      "What is the amplification factor of one backward Euler step applied to \\(y'=-ay\\), where \\(a>0\\)?",
      "Compute the slope using the new value of \\(y\\) and solve the resulting equation.",
      "\\(1/(1+ah)\\)",
      "\\(1-ah\\)",
      "\\(1/(1-ah)\\)"
    ]
  },
  "ode-numeric.legacy-5": {
    "source": [
      "적응형 적분에서 추정 오차가 허용 한도를 넘은 걸음은 어떻게 하는가?",
      "보폭을 줄이면 국소 절단 오차를 줄일 수 있다.",
      "보폭을 줄여 다시 계산한다",
      "그 결과를 그대로 확정한다",
      "초기값을 바꾼다"
    ],
    "en": [
      "In adaptive integration, what is done with a step whose estimated error exceeds the tolerance?",
      "Reducing the step size can reduce the local truncation error.",
      "Reduce the step size and recompute.",
      "Accept the result unchanged.",
      "Change the initial value."
    ]
  },
  "ode-equilibria.legacy-1": {
    "source": [
      "x′=x(1−x), y′=−y에서 (1,0)의 선형화 고유값은?",
      "x 성분의 도함수 1−2x를 x=1에서 계산한다.",
      "−1, −1",
      "1, −1",
      "0, −1"
    ],
    "en": [
      "What are the eigenvalues of the linearization at \\((1,0)\\) for \\(x'=x(1-x),\\ y'=-y\\)?",
      "Evaluate the derivative \\(1-2x\\) of the first component at \\(x=1\\).",
      "\\(-1,-1\\)",
      "\\(1,-1\\)",
      "\\(0,-1\\)"
    ]
  },
  "ode-equilibria.legacy-2": {
    "source": [
      "평형점의 야코비안에 실수 고유값 −2와 1이 있다. 이 평형점은?",
      "한 방향은 수축하고 다른 방향은 팽창한다.",
      "안장점",
      "흡인 나선점",
      "중심점"
    ],
    "en": [
      "The Jacobian at an equilibrium has real eigenvalues \\(-2\\) and 1. What type of equilibrium is it?",
      "One direction contracts and the other expands.",
      "A saddle point",
      "An attracting spiral",
      "A center"
    ]
  },
  "ode-equilibria.legacy-3": {
    "source": [
      "x′=−x³에서 원점 안정성을 선형화만으로 판정할 수 있는가?",
      "쌍곡성이 없어서 고차항을 직접 살펴야 한다.",
      "고유값이 0이라 결론을 낼 수 없다",
      "항상 불안정이다",
      "항상 중심이다"
    ],
    "en": [
      "Can the stability of the origin for \\(x'=-x^3\\) be determined by linearization alone?",
      "Hyperbolicity fails, so the higher-order terms must be examined directly.",
      "No conclusion can be drawn because the eigenvalue is zero.",
      "It is always unstable.",
      "It is always a center."
    ]
  },
  "ode-equilibria.legacy-4": {
    "source": [
      "x′=y, y′=−sin x에서 (0,0)의 야코비안 아래 왼쪽 항은?",
      "−sin x를 x로 미분하여 0에서 평가한다.",
      "−1",
      "0",
      "1"
    ],
    "en": [
      "For \\(x'=y,\\ y'=-\\sin x\\), what is the lower-left entry of the Jacobian at \\((0,0)\\)?",
      "Differentiate \\(-\\sin x\\) with respect to \\(x\\) and evaluate at 0.",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "ode-equilibria.legacy-5": {
    "source": [
      "평형 근방에서 양의 정부호 V에 대해 궤도를 따른 V′가 음의 정부호라면 무엇을 보장하는가?",
      "리아푸노프 함수가 평형 밖에서 엄격히 감소한다.",
      "국소 점근안정",
      "모든 궤도가 주기적",
      "반드시 유한 시간에 도달"
    ],
    "en": [
      "Near an equilibrium, suppose a positive definite function \\(V\\) has negative definite derivative \\(V'\\) along trajectories. What does this guarantee?",
      "The Lyapunov function decreases strictly away from the equilibrium.",
      "Local asymptotic stability",
      "All trajectories are periodic.",
      "The equilibrium is necessarily reached in finite time."
    ]
  },
  "ode-pde.legacy-1": {
    "source": [
      "구간 (0,L)에서 양 끝 온도가 0인 열방정식의 분리해 공간 고유함수는?",
      "사인은 양 끝의 동차 디리클레 조건을 만족한다.",
      "sin(nπx/L), n≥1",
      "cos(nπx/L), n≥0",
      "상수함수만 가능"
    ],
    "en": [
      "For the heat equation on \\((0,L)\\) with temperature zero at both endpoints, what are the spatial eigenfunctions of separated solutions?",
      "Sine functions satisfy the homogeneous Dirichlet conditions at both endpoints.",
      "\\(\\sin(n\\pi x/L),\\ n\\ge1\\)",
      "\\(\\cos(n\\pi x/L),\\ n\\ge0\\)",
      "Only constant functions are possible."
    ]
  },
  "ode-pde.legacy-2": {
    "source": [
      "uₜ=κuₓₓ의 초기 모드 sin(kx)의 시간 인자는?",
      "공간 두 번 미분은 −k²를 곱한다.",
      "e^(−κk²t)",
      "e^(κkt)",
      "cos(κkt)"
    ],
    "en": [
      "For \\(u_t=\\kappa u_{xx}\\), what is the time factor corresponding to the initial mode \\(\\sin(kx)\\)?",
      "Taking two spatial derivatives multiplies the mode by \\(-k^2\\).",
      "\\(e^{-\\kappa k^2t}\\)",
      "\\(e^{\\kappa kt}\\)",
      "\\(\\cos(\\kappa kt)\\)"
    ]
  },
  "ode-pde.legacy-3": {
    "source": [
      "uₜₜ=c²uₓₓ에서 공간모드 sin(kx)의 시간 각진동수는?(c,k>0)",
      "시간 계수는 T″+(ck)²T=0을 만족한다.",
      "ck",
      "ck²",
      "c/k"
    ],
    "en": [
      "For \\(u_{tt}=c^2u_{xx}\\), what is the angular frequency in time of the spatial mode \\(\\sin(kx)\\), where \\(c,k>0\\)?",
      "The time coefficient satisfies \\(T''+(ck)^2T=0\\).",
      "\\(ck\\)",
      "\\(ck^2\\)",
      "\\(c/k\\)"
    ]
  },
  "ode-pde.legacy-4": {
    "source": [
      "초기 온도를 고유함수 급수로 펼칠 때 각 계수를 분리하는 성질은?",
      "다른 모드끼리의 내적이 0이어서 한 계수를 추출할 수 있다.",
      "직교성",
      "양의성",
      "모든 항의 주기가 같음"
    ],
    "en": [
      "When expanding the initial temperature in an eigenfunction series, which property allows individual coefficients to be isolated?",
      "Distinct modes have zero inner product, allowing one coefficient to be extracted.",
      "Orthogonality",
      "Positivity",
      "All terms have the same period."
    ]
  },
  "ode-pde.legacy-5": {
    "source": [
      "단열된 끝점에서 열방정식의 경계조건은?",
      "열유속은 온도의 법선 방향 기울기에 비례한다.",
      "공간 법선 도함수가 0",
      "온도가 0",
      "시간 도함수가 항상 양수"
    ],
    "en": [
      "What boundary condition is imposed at an insulated endpoint for the heat equation?",
      "Heat flux is proportional to the normal derivative of temperature.",
      "The spatial normal derivative is zero.",
      "The temperature is zero.",
      "The time derivative is always positive."
    ]
  },
  "ode-boundary.legacy-1": {
    "source": [
      "−y″=λy, y(0)=y(π)=0의 가장 작은 고유값은?",
      "sin(nx)가 고유함수이고 고유값은 n² (n≥1)이다.",
      "1",
      "0",
      "π"
    ],
    "en": [
      "What is the smallest eigenvalue of \\(-y''=\\lambda y,\\ y(0)=y(\\pi)=0\\)?",
      "The eigenfunctions are \\(\\sin(nx)\\), with eigenvalues \\(n^2\\) for \\(n\\ge1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(\\pi\\)"
    ]
  },
  "ode-boundary.legacy-2": {
    "source": [
      "y″=0, y(0)=1, y(2)=5의 해는?",
      "직선이므로 끝점 두 개가 기울기 2를 결정한다.",
      "1+2x",
      "1+4x",
      "5−2x"
    ],
    "en": [
      "What is the solution of \\(y''=0,\\ y(0)=1,\\ y(2)=5\\)?",
      "The solution is a straight line, and the two endpoint values determine its slope to be 2.",
      "\\(1+2x\\)",
      "\\(1+4x\\)",
      "\\(5-2x\\)"
    ]
  },
  "ode-boundary.legacy-3": {
    "source": [
      "−y″=λy에서 양 끝에 y′=0을 주면 λ=0의 고유함수 예시는?",
      "상수함수는 방정식과 노이만 조건을 동시에 만족한다.",
      "y=1",
      "y=x",
      "y=sin x"
    ],
    "en": [
      "For \\(-y''=\\lambda y\\) with \\(y'=0\\) at both endpoints, what is an example of an eigenfunction for \\(\\lambda=0\\)?",
      "A constant function satisfies both the equation and the Neumann conditions.",
      "\\(y=1\\)",
      "\\(y=x\\)",
      "\\(y=\\sin x\\)"
    ]
  },
  "ode-boundary.legacy-4": {
    "source": [
      "자기수반 정칙 슈투름–리우빌 문제의 서로 다른 고유값에 속한 고유함수들은?",
      "그린 항등식에서 경계항이 사라져 가중내적이 0이 된다.",
      "가중내적에서 직교한다",
      "항상 같은 부호이다",
      "동일한 영점을 가진다"
    ],
    "en": [
      "How are eigenfunctions belonging to distinct eigenvalues of a regular self-adjoint Sturm–Liouville problem related?",
      "The boundary terms in Green's identity vanish, making their weighted inner product zero.",
      "They are orthogonal in the weighted inner product.",
      "They always have the same sign.",
      "They have identical zeros."
    ]
  },
  "ode-boundary.legacy-5": {
    "source": [
      "사격법으로 y(a), y(b)가 주어진 2차식을 풀 때 보통 조절하는 양은?",
      "초기값 문제를 반복해 오른쪽 경계 오차가 0이 되도록 한다.",
      "초기 기울기 y′(a)",
      "고정된 끝점 b",
      "독립변수의 단위"
    ],
    "en": [
      "When solving a second-order equation with prescribed \\(y(a),y(b)\\) using the shooting method, which quantity is usually adjusted?",
      "Repeatedly solve an initial value problem until the right boundary error is zero.",
      "The initial slope \\(y'(a)\\)",
      "The fixed endpoint \\(b\\)",
      "The units of the independent variable"
    ]
  },
  "ode-plane.legacy-1": {
    "source": [
      "실수 2×2 행렬 A에서 det A<0이면 x′=Ax의 원점은?",
      "두 고유값은 실수이고 부호가 반대이다.",
      "안장점",
      "중심점",
      "안정 결절점"
    ],
    "en": [
      "For a real \\(2\\times2\\) matrix \\(A\\) with \\(\\det A<0\\), what type of equilibrium is the origin of \\(x'=Ax\\)?",
      "The two eigenvalues are real and have opposite signs.",
      "A saddle point",
      "A center",
      "A stable node"
    ]
  },
  "ode-plane.legacy-2": {
    "source": [
      "tr A=−3, det A=2인 2차원 선형계의 고유값은?",
      "특성다항식은 λ²+3λ+2이다.",
      "−1, −2",
      "1, 2",
      "−3, 2"
    ],
    "en": [
      "What are the eigenvalues of a two-dimensional linear system with \\(\\operatorname{tr}A=-3,\\ \\det A=2\\)?",
      "The characteristic polynomial is \\(\\lambda^2+3\\lambda+2\\).",
      "\\(-1,-2\\)",
      "\\(1,2\\)",
      "\\(-3,2\\)"
    ]
  },
  "ode-plane.legacy-3": {
    "source": [
      "x′=−y, y′=x에서 (1,0)을 지나는 궤도는?",
      "반지름 제곱은 일정하고 (1,0)에서 속도는 위쪽이다.",
      "반시계 방향 단위원",
      "시계 방향 단위원",
      "원점으로 가는 직선"
    ],
    "en": [
      "For \\(x'=-y,\\ y'=x\\), what is the trajectory through \\((1,0)\\)?",
      "The squared radius is constant, and the velocity at \\((1,0)\\) points upward.",
      "The counterclockwise unit circle",
      "The clockwise unit circle",
      "A straight line toward the origin"
    ]
  },
  "ode-plane.legacy-4": {
    "source": [
      "tr A=2, det A=5인 평면 선형계의 원점은?",
      "고유값은 1±2i라서 회전하면서 멀어진다.",
      "불안정 나선점",
      "안정 나선점",
      "안장점"
    ],
    "en": [
      "For a planar linear system with \\(\\operatorname{tr}A=2,\\ \\det A=5\\), what type of equilibrium is the origin?",
      "The eigenvalues are \\(1\\pm2i\\), so solutions rotate while moving away.",
      "An unstable spiral",
      "A stable spiral",
      "A saddle point"
    ]
  },
  "ode-plane.legacy-5": {
    "source": [
      "서로 다른 실수 고유값을 갖는 평면 선형계에서 각 고유벡터가 만드는 직선은?",
      "그 직선 위 해는 고유벡터의 스칼라배로 남는다.",
      "흐름에 대해 불변이다",
      "시간마다 수직이 된다",
      "항상 평형점만 담는다"
    ],
    "en": [
      "In a planar linear system with distinct real eigenvalues, what property does the line spanned by each eigenvector have?",
      "Solutions on that line remain scalar multiples of the eigenvector.",
      "It is invariant under the flow.",
      "The lines become perpendicular at each time.",
      "It always contains only equilibria."
    ]
  },
  "ode-planar-system.legacy-1": {
    "source": [
      "두 1차식 x′=2x+y, y′=−x+3y를 벡터식으로 쓸 때 계수행렬의 둘째 행은?",
      "둘째 도함수 식에서 x와 y의 계수를 순서대로 읽는다.",
      "(−1,3)",
      "(1,3)",
      "(2,1)"
    ],
    "en": [
      "When writing \\(x'=2x+y,\\ y'=-x+3y\\) as a vector equation, what is the second row of the coefficient matrix?",
      "Read the coefficients of \\(x\\) and \\(y\\) in order from the second derivative equation.",
      "\\((-1,3)\\)",
      "\\((1,3)\\)",
      "\\((2,1)\\)"
    ]
  },
  "ode-planar-system.legacy-2": {
    "source": [
      "X′=AX에서 A=diag(−1,2), X(0)=(2,3)이면 X(t)는?",
      "서로 결합되지 않은 두 스칼라 초기값 문제를 푼다.",
      "(2e^(−t),3e^(2t))",
      "(2e^t,3e^(−2t))",
      "(2−t,3+2t)"
    ],
    "en": [
      "For \\(X'=AX\\) with \\(A=\\operatorname{diag}(-1,2)\\) and \\(X(0)=(2,3)\\), what is \\(X(t)\\)?",
      "Solve the two uncoupled scalar initial value problems.",
      "\\((2e^{-t},3e^{2t})\\)",
      "\\((2e^t,3e^{-2t})\\)",
      "\\((2-t,3+2t)\\)"
    ]
  },
  "ode-planar-system.legacy-3": {
    "source": [
      "x′=y, y′=−4x에서 두 식을 하나로 합친 x의 방정식은?",
      "첫 식을 미분하고 둘째 식으로 y′를 대체한다.",
      "x″+4x=0",
      "x″−4x=0",
      "x′+4x=0"
    ],
    "en": [
      "Combining \\(x'=y,\\ y'=-4x\\), what single equation does \\(x\\) satisfy?",
      "Differentiate the first equation and substitute for \\(y'\\) using the second.",
      "\\(x''+4x=0\\)",
      "\\(x''-4x=0\\)",
      "\\(x'+4x=0\\)"
    ]
  },
  "ode-planar-system.legacy-4": {
    "source": [
      "x′=Ax에서 서로 독립인 두 해 X₁, X₂를 알 때 평면계의 일반해는?",
      "선형 동차식의 중첩과 해공간의 차원 2를 쓴다.",
      "c₁X₁+c₂X₂",
      "c₁X₁X₂",
      "X₁∘X₂"
    ],
    "en": [
      "Given two linearly independent solutions \\(X_1,X_2\\) of \\(x'=Ax\\), what is the general solution of the planar system?",
      "Use superposition for homogeneous linear equations and the fact that the solution space has dimension 2.",
      "\\(c_1X_1+c_2X_2\\)",
      "\\(c_1X_1X_2\\)",
      "\\(X_1\\circ X_2\\)"
    ]
  },
  "ode-planar-system.legacy-5": {
    "source": [
      "A의 두 고유값이 1,2이고 대응 고유벡터가 v,w이다. 초기 벡터 v−w의 해는?",
      "초기 벡터를 고유방향 성분으로 나누어 각각 전파한다.",
      "e^t v−e^(2t) w",
      "e^t(v−w)",
      "e^(2t)(v−w)"
    ],
    "en": [
      "The eigenvalues of \\(A\\) are 1 and 2, with corresponding eigenvectors \\(v,w\\). What solution starts at \\(v-w\\)?",
      "Decompose the initial vector into eigenvector components and propagate each separately.",
      "\\(e^tv-e^{2t}w\\)",
      "\\(e^t(v-w)\\)",
      "\\(e^{2t}(v-w)\\)"
    ]
  },
  "ode-phase.legacy-1": {
    "source": [
      "x′=y, y′=x−y의 x-널클라인은 어디인가?",
      "x-널클라인은 첫째 성분이 0인 점의 집합이다.",
      "y=0",
      "x=y",
      "x=0"
    ],
    "en": [
      "Where is the \\(x\\)-nullcline for \\(x'=y,\\ y'=x-y\\)?",
      "The \\(x\\)-nullcline is the set of points where the first component vanishes.",
      "\\(y=0\\)",
      "\\(x=y\\)",
      "\\(x=0\\)"
    ]
  },
  "ode-phase.legacy-2": {
    "source": [
      "x′=y, y′=−x에서 (0,2)의 속도 방향은?",
      "속도 벡터는 (2,0)이다.",
      "오른쪽",
      "왼쪽",
      "아래쪽"
    ],
    "en": [
      "For \\(x'=y,\\ y'=-x\\), in which direction does the velocity point at \\((0,2)\\)?",
      "The velocity vector is \\((2,0)\\).",
      "Right",
      "Left",
      "Down"
    ]
  },
  "ode-phase.legacy-3": {
    "source": [
      "평면 자율계의 해가 유일하면 서로 다른 두 궤적이 정칙점에서 만날 수 있는가?",
      "교점을 초기조건으로 한 해의 유일성을 적용한다.",
      "만나면 같은 궤적이다",
      "직각으로만 만난다",
      "언제나 교차한다"
    ],
    "en": [
      "If solutions of a planar autonomous system are unique, can two distinct trajectories meet at a regular point?",
      "Apply uniqueness to the solution with the intersection as initial condition.",
      "If they meet, they are the same trajectory.",
      "They meet only at right angles.",
      "They always cross."
    ]
  },
  "ode-phase.legacy-4": {
    "source": [
      "x′=x, y′=−y에서 (1,1)을 지나는 궤도 위에 일정한 값은?",
      "(xy)′=xy−xy=0이다.",
      "xy",
      "x+y",
      "x²+y²"
    ],
    "en": [
      "For \\(x'=x,\\ y'=-y\\), which quantity is constant along the trajectory through \\((1,1)\\)?",
      "\\((xy)'=xy-xy=0\\).",
      "\\(xy\\)",
      "\\(x+y\\)",
      "\\(x^2+y^2\\)"
    ]
  },
  "ode-phase.legacy-5": {
    "source": [
      "안장점으로 정방향 시간에 접근하는 궤도들이 이루는 집합은?",
      "안정 다양체의 점은 시간이 지날수록 평형점에 접근한다.",
      "안정 다양체",
      "불안정 다양체",
      "널클라인 전체"
    ],
    "en": [
      "What is the set formed by trajectories approaching a saddle point in forward time?",
      "Points of the stable manifold approach the equilibrium as time increases.",
      "The stable manifold",
      "The unstable manifold",
      "The entire nullcline"
    ]
  },
  "ode-linalg.legacy-1": {
    "source": [
      "행렬 diag(2,2,−1)의 고유값 2에 대한 고유공간 차원은?",
      "첫째와 둘째 좌표축이 그 고유공간을 생성한다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "What is the dimension of the eigenspace corresponding to eigenvalue 2 of \\(\\operatorname{diag}(2,2,-1)\\)?",
      "The first and second coordinate axes span that eigenspace.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ]
  },
  "ode-linalg.legacy-2": {
    "source": [
      "3×3 실수행렬에 서로 다른 실수 고유값이 세 개 있으면 무엇이 가능한가?",
      "서로 다른 고유값의 고유벡터는 선형독립이다.",
      "실수 기저에서 대각화",
      "반드시 직교행렬이다",
      "A²=I이다"
    ],
    "en": [
      "What is possible if a real \\(3\\times3\\) matrix has three distinct real eigenvalues?",
      "Eigenvectors corresponding to distinct eigenvalues are linearly independent.",
      "Diagonalization over a real basis",
      "The matrix must be orthogonal.",
      "\\(A^2=I\\)."
    ]
  },
  "ode-linalg.legacy-3": {
    "source": [
      "고유값 λ의 조르당 사슬에서 (A−λI)w=v, v≠0, (A−λI)v=0이면 w는?",
      "w는 첫 작용에서는 사라지지 않지만 두 번째 작용에서 사라진다.",
      "일반화 고유벡터",
      "영벡터",
      "λ의 고유벡터"
    ],
    "en": [
      "In a Jordan chain for eigenvalue \\(\\lambda\\), suppose \\((A-\\lambda I)w=v,\\ v\\ne0,\\ (A-\\lambda I)v=0\\). What is \\(w\\)?",
      "\\(w\\) is not annihilated by the first application but is annihilated by the second.",
      "A generalized eigenvector",
      "The zero vector",
      "An eigenvector for \\(\\lambda\\)"
    ]
  },
  "ode-linalg.legacy-4": {
    "source": [
      "실수행렬의 고유값에 1+3i가 있으면 함께 존재하는 값은?",
      "실수계수 특성다항식의 비실근은 켤레쌍이다.",
      "1−3i",
      "−1+3i",
      "3+i"
    ],
    "en": [
      "If \\(1+3i\\) is an eigenvalue of a real matrix, which other eigenvalue must occur?",
      "Nonreal roots of a characteristic polynomial with real coefficients occur in conjugate pairs.",
      "\\(1-3i\\)",
      "\\(-1+3i\\)",
      "\\(3+i\\)"
    ]
  },
  "ode-linalg.legacy-5": {
    "source": [
      "A와 B=P⁻¹AP가 반드시 공유하는 값은?",
      "닮음변환은 같은 선형사상의 기저만 바꾼다.",
      "특성다항식",
      "모든 성분",
      "각 열의 길이"
    ],
    "en": [
      "What must \\(A\\) and \\(B=P^{-1}AP\\) share?",
      "A similarity transformation changes only the basis of the same linear map.",
      "The characteristic polynomial",
      "All entries",
      "The length of each column"
    ]
  },
  "ode-nonlinear.legacy-1": {
    "source": [
      "x′=x²−y, y′=x+y에서 (0,1)의 속도는?",
      "우변에 x=0, y=1을 대입한다.",
      "(−1,1)",
      "(1,−1)",
      "(0,0)"
    ],
    "en": [
      "For \\(x'=x^2-y,\\ y'=x+y\\), what is the velocity at \\((0,1)\\)?",
      "Substitute \\(x=0,\\ y=1\\) into the right-hand sides.",
      "\\((-1,1)\\)",
      "\\((1,-1)\\)",
      "\\((0,0)\\)"
    ]
  },
  "ode-nonlinear.legacy-2": {
    "source": [
      "자율계 z′=F(z)의 평형점 p를 찾는 식은?",
      "상수 궤도에서는 시간도함수가 0이다.",
      "F(p)=0",
      "DF(p)=0",
      "F(p)=p"
    ],
    "en": [
      "Which equation determines an equilibrium \\(p\\) of the autonomous system \\(z'=F(z)\\)?",
      "The time derivative of a constant trajectory is zero.",
      "\\(F(p)=0\\)",
      "\\(DF(p)=0\\)",
      "\\(F(p)=p\\)"
    ]
  },
  "ode-nonlinear.legacy-3": {
    "source": [
      "x′=f(x,y), y′=g(x,y)에서 f≠0인 곳의 궤도 기울기는?",
      "시간에 대한 두 도함수의 비 dy/dx를 구한다.",
      "g/f",
      "f/g",
      "fg"
    ],
    "en": [
      "For \\(x'=f(x,y),\\ y'=g(x,y)\\), what is the slope of a trajectory where \\(f\\ne0\\)?",
      "Take the ratio of the time derivatives to obtain \\(dy/dx\\).",
      "\\(g/f\\)",
      "\\(f/g\\)",
      "\\(fg\\)"
    ]
  },
  "ode-nonlinear.legacy-4": {
    "source": [
      "x′=x(1−y), y′=y(x−1)에서 x=0으로 출발한 해는?",
      "x=0 위에서 첫 성분은 0이고 해가 유일하다.",
      "x=0을 유지한다",
      "즉시 x=1이 된다",
      "항상 원점에 멈춘다"
    ],
    "en": [
      "For \\(x'=x(1-y),\\ y'=y(x-1)\\), what happens to a solution starting on \\(x=0\\)?",
      "On \\(x=0\\), the first component is zero, and solutions are unique.",
      "It remains on \\(x=0\\).",
      "It immediately reaches \\(x=1\\).",
      "It always stays at the origin."
    ]
  },
  "ode-nonlinear.legacy-5": {
    "source": [
      "y′=y², y(0)=1의 해가 t=1에서 막히는 이유는?",
      "해는 1/(1−t)이므로 매끄러운 벡터장도 유한 시간 발산이 가능하다.",
      "크기가 무한대로 발산한다",
      "우변이 불연속이다",
      "매 시점에 해가 여러 개다"
    ],
    "en": [
      "Why does the solution of \\(y'=y^2,\\ y(0)=1\\) fail to extend through \\(t=1\\)?",
      "The solution is \\(1/(1-t)\\), so finite-time blow-up is possible even for a smooth vector field.",
      "Its magnitude diverges to infinity.",
      "The right-hand side is discontinuous.",
      "There are multiple solutions at each time."
    ]
  },
  "ode-global.legacy-1": {
    "source": [
      "V=x²+y²이고 x′=−x, y′=−2y이면 V′는?",
      "연쇄법칙으로 2xx′+2yy′를 계산한다.",
      "−2x²−4y²",
      "−x²−2y²",
      "−2x−4y"
    ],
    "en": [
      "If \\(V=x^2+y^2\\) and \\(x'=-x,\\ y'=-2y\\), what is \\(V'\\)?",
      "By the chain rule, compute \\(2xx'+2yy'\\).",
      "\\(-2x^2-4y^2\\)",
      "\\(-x^2-2y^2\\)",
      "\\(-2x-4y\\)"
    ]
  },
  "ode-global.legacy-2": {
    "source": [
      "원주 위 모든 점에서 벡터장이 엄격히 원판 안으로 향한다. 내부에서 출발한 해는?",
      "최초의 바깥 통과는 경계의 안쪽 방향과 모순된다.",
      "정방향으로 원판 밖에 나갈 수 없다",
      "반드시 원주로 나간다",
      "모두 주기해이다"
    ],
    "en": [
      "A vector field points strictly into a disk at every point of its boundary circle. What happens to a solution starting in the interior?",
      "A first outward crossing would contradict the inward direction of the field at the boundary.",
      "It cannot leave the disk in forward time.",
      "It must reach the boundary circle.",
      "Every such solution is periodic."
    ]
  },
  "ode-global.legacy-3": {
    "source": [
      "단순연결 평면 영역에서 발산이 항상 양이면 그 안에 완전히 포함된 주기궤도는?",
      "닫힌 궤도의 바깥 플럭스는 0인데 면적분은 양수가 된다.",
      "존재할 수 없다",
      "하나만 있다",
      "반드시 무한히 많다"
    ],
    "en": [
      "If the divergence is everywhere positive in a simply connected planar region, what can be said about a periodic orbit lying entirely in that region?",
      "The outward flux across a closed trajectory is zero, whereas the area integral is positive.",
      "No such orbit can exist.",
      "Exactly one exists.",
      "There must be infinitely many."
    ]
  },
  "ode-global.legacy-4": {
    "source": [
      "보존량 H가 있는 평면계에서 해는 어디를 따라가는가?",
      "궤도에서 dH/dt=0이다.",
      "초기점과 같은 H 등위집합",
      "항상 H의 경사 방향",
      "서로 다른 모든 등위선을 가로지름"
    ],
    "en": [
      "In a planar system with a conserved quantity \\(H\\), what set does a solution follow?",
      "Along a trajectory, \\(dH/dt=0\\).",
      "The level set of \\(H\\) through the initial point",
      "Always the gradient direction of \\(H\\)",
      "It crosses all distinct level curves."
    ]
  },
  "ode-global.legacy-5": {
    "source": [
      "콤팩트한 양의 불변집합에서 V′≤0일 때 라살 원리로 찾는 집합은?",
      "극한 거동은 감소가 멈춘 곳 가운데 불변인 부분에 놓인다.",
      "V′=0 안의 최대 불변집합",
      "V의 모든 임계점의 합",
      "V가 최대인 점 하나"
    ],
    "en": [
      "On a compact positively invariant set with \\(V'\\le0\\), what set does LaSalle's invariance principle identify?",
      "The limiting behavior lies in the invariant portion of the set where the decrease stops.",
      "The largest invariant subset of \\(V'=0\\)",
      "The union of all critical points of \\(V\\)",
      "A single point maximizing \\(V\\)"
    ]
  },
  "ode-cycles.legacy-1": {
    "source": [
      "한계주기(limit cycle)를 중심 주위의 주기곡선족과 구별하는 조건은?",
      "한계주기는 고립된 주기궤도이다.",
      "근처 다른 주기궤도에서 고립되어 있다",
      "반드시 원이다",
      "항상 안정적이다"
    ],
    "en": [
      "What distinguishes a limit cycle from a family of periodic curves around a center?",
      "A limit cycle is an isolated periodic orbit.",
      "It is isolated from other nearby periodic orbits.",
      "It must be a circle.",
      "It is always stable."
    ]
  },
  "ode-cycles.legacy-2": {
    "source": [
      "횡단면 귀환사상 P의 고정점에서 P′=0.4이면 대응하는 주기궤도는 국소적으로?",
      "한 바퀴마다 횡방향 변위가 축소된다.",
      "점근안정",
      "반발",
      "중립"
    ],
    "en": [
      "If the derivative of a transverse return map \\(P\\) at a fixed point is \\(P'=0.4\\), what is the local stability of the corresponding periodic orbit?",
      "The transverse displacement contracts with each circuit.",
      "Asymptotically stable",
      "Repelling",
      "Neutral"
    ]
  },
  "ode-cycles.legacy-3": {
    "source": [
      "r′=r(1−r²), θ′=1에서 원점 밖의 해가 접근하는 주기궤도는?",
      "0<r<1에서는 증가하고 r>1에서는 감소한다.",
      "r=1",
      "r=2",
      "r=0"
    ],
    "en": [
      "For \\(r'=r(1-r^2),\\ \\theta'=1\\), which periodic orbit do solutions starting away from the origin approach?",
      "For \\(0<r<1\\), the radius increases; for \\(r>1\\), it decreases.",
      "\\(r=1\\)",
      "\\(r=2\\)",
      "\\(r=0\\)"
    ]
  },
  "ode-cycles.legacy-4": {
    "source": [
      "ω-극한집합을 결정할 때 살피는 시간 방향은?",
      "앞으로 무한히 긴 시간열을 따라 생기는 축적점들을 모은다.",
      "t→+∞",
      "t→−∞",
      "t→0"
    ],
    "en": [
      "Which time direction is considered when determining the \\(\\omega\\)-limit set?",
      "Collect accumulation points arising along sequences of times tending to positive infinity.",
      "\\(t\\to+\\infty\\)",
      "\\(t\\to-\\infty\\)",
      "\\(t\\to0\\)"
    ]
  },
  "ode-cycles.legacy-5": {
    "source": [
      "평면 C¹ 자율계에서 비어 있지 않은 콤팩트 ω-극한집합에 평형점이 없다면?",
      "푸앵카레–벤딕손 정리의 주기궤도 결론이다.",
      "하나의 주기궤도이다",
      "반드시 안장점이다",
      "항상 이상끌개이다"
    ],
    "en": [
      "In a planar \\(C^1\\) autonomous system, what is a nonempty compact \\(\\omega\\)-limit set containing no equilibria?",
      "This is the periodic-orbit conclusion of the Poincaré–Bendixson theorem.",
      "A single periodic orbit",
      "Necessarily a saddle point",
      "Always a strange attractor"
    ]
  },
  "ode-bio.legacy-1": {
    "source": [
      "로트카–볼테라 식 x′=x(a−by), y′=y(−c+dx)에서 양의 공존 평형은? (계수는 양수)",
      "각 괄호를 0으로 둔다.",
      "(c/d,a/b)",
      "(a/b,c/d)",
      "(a/d,c/b)"
    ],
    "en": [
      "For the Lotka–Volterra system \\(x'=x(a-by),\\ y'=y(-c+dx)\\), what is the positive coexistence equilibrium when all coefficients are positive?",
      "Set each parenthesized factor equal to zero.",
      "\\((c/d,a/b)\\)",
      "\\((a/b,c/d)\\)",
      "\\((a/d,c/b)\\)"
    ]
  },
  "ode-bio.legacy-2": {
    "source": [
      "포식자가 없는 로트카–볼테라 계에서 먹이 x′=ax, a>0의 시간 거동은?",
      "해는 x(0)e^(at)이다.",
      "지수 성장",
      "선형 성장",
      "유한한 수용량 도달"
    ],
    "en": [
      "In the absence of predators, how does the prey population governed by \\(x'=ax,\\ a>0\\) in a Lotka–Volterra system evolve?",
      "The solution is \\(x(0)e^{at}\\).",
      "Exponential growth",
      "Linear growth",
      "Convergence to a finite carrying capacity"
    ]
  },
  "ode-bio.legacy-3": {
    "source": [
      "SIR 모형 I′=(βS−γ)I에서 I>0인 초기에 감염자 수가 늘 조건은?",
      "감염 유입률이 회복률보다 커야 한다.",
      "βS>γ",
      "βS<γ",
      "S=0"
    ],
    "en": [
      "In the SIR model \\(I'=(\\beta S-\\gamma)I\\), what condition ensures that the infected population initially increases when \\(I>0\\)?",
      "The infection inflow rate must exceed the recovery rate.",
      "\\(\\beta S>\\gamma\\)",
      "\\(\\beta S<\\gamma\\)",
      "\\(S=0\\)"
    ]
  },
  "ode-bio.legacy-4": {
    "source": [
      "경쟁모형 x′=x(1−x−αy)에서 x>0일 때 다른 종 y가 증가하면 x′는? (α>0)",
      "편도함수는 −αx이다.",
      "감소한다",
      "증가한다",
      "변하지 않는다"
    ],
    "en": [
      "In the competition model \\(x'=x(1-x-\\alpha y)\\), how does \\(x'\\) change as the other species \\(y\\) increases, assuming \\(x>0,\\alpha>0\\)?",
      "The partial derivative is \\(-\\alpha x\\).",
      "It decreases.",
      "It increases.",
      "It remains unchanged."
    ]
  },
  "ode-bio.legacy-5": {
    "source": [
      "로지스틱 식 P′=rP(1−P/K)에서 한 순간의 개체수 증가량이 최대가 되는 P는? (r,K>0)",
      "아래로 열린 이차식의 꼭짓점을 찾는다.",
      "K/2",
      "K",
      "K/4"
    ],
    "en": [
      "For the logistic equation \\(P'=rP(1-P/K)\\), at what population \\(P\\) is the instantaneous growth rate maximized, assuming \\(r,K>0\\)?",
      "Find the vertex of the downward-opening quadratic.",
      "\\(K/2\\)",
      "\\(K\\)",
      "\\(K/4\\)"
    ]
  },
  "ode-circuits.legacy-1": {
    "source": [
      "직렬 RLC 회로에서 전하 q와 전류 i의 관계는?",
      "전류는 단위 시간당 전하 변화량이다.",
      "i=q′",
      "i=q″",
      "q=i′"
    ],
    "en": [
      "What is the relationship between charge \\(q\\) and current \\(i\\) in a series RLC circuit?",
      "Current is the rate of change of charge per unit time.",
      "\\(i=q'\\)",
      "\\(i=q''\\)",
      "\\(q=i'\\)"
    ]
  },
  "ode-circuits.legacy-2": {
    "source": [
      "외부 전압이 없는 직렬 RLC 회로의 방정식은?",
      "인덕터, 저항, 축전기의 전압강하를 더한다.",
      "Lq″+Rq′+q/C=0",
      "Rq″+Lq′+Cq=0",
      "Lq′+Rq+q/C=0"
    ],
    "en": [
      "What is the equation of a series RLC circuit with no external voltage?",
      "Add the voltage drops across the inductor, resistor, and capacitor.",
      "\\(Lq''+Rq'+q/C=0\\)",
      "\\(Rq''+Lq'+Cq=0\\)",
      "\\(Lq'+Rq+q/C=0\\)"
    ]
  },
  "ode-circuits.legacy-3": {
    "source": [
      "R=0인 이상적 LC 회로의 고유 각진동수는?",
      "q″+q/(LC)=0과 진동방정식을 비교한다.",
      "1/√(LC)",
      "√(LC)",
      "1/(LC)"
    ],
    "en": [
      "What is the natural angular frequency of an ideal LC circuit with \\(R=0\\)?",
      "Compare \\(q''+q/(LC)=0\\) with the harmonic oscillator equation.",
      "\\(1/\\sqrt{LC}\\)",
      "\\(\\sqrt{LC}\\)",
      "\\(1/(LC)\\)"
    ]
  },
  "ode-circuits.legacy-4": {
    "source": [
      "E=Li²/2+q²/(2C)인 무전원 직렬 RLC 회로에서 E′는?",
      "회로식을 i로 곱하면 저항에서 소산되는 전력이 남는다.",
      "−Ri²",
      "−Rq²",
      "0 (R과 무관)"
    ],
    "en": [
      "In an unforced series RLC circuit with \\(E=Li^2/2+q^2/(2C)\\), what is \\(E'\\)?",
      "Multiplying the circuit equation by \\(i\\) leaves the power dissipated by the resistor.",
      "\\(-Ri^2\\)",
      "\\(-Rq^2\\)",
      "0, regardless of \\(R\\)"
    ]
  },
  "ode-circuits.legacy-5": {
    "source": [
      "RL 직렬회로에서 전압을 0으로 두면 전류의 감쇠 시간상수는?",
      "Li′+Ri=0의 해는 i(0)e^(−Rt/L)이다.",
      "L/R",
      "R/L",
      "LR"
    ],
    "en": [
      "What is the decay time constant of the current in a series RL circuit with zero applied voltage?",
      "The solution of \\(Li'+Ri=0\\) is \\(i(0)e^{-Rt/L}\\).",
      "\\(L/R\\)",
      "\\(R/L\\)",
      "\\(LR\\)"
    ]
  },
  "ode-mechanics.legacy-1": {
    "source": [
      "질량 2, 스프링 상수 18, 마찰이 없는 진동계의 고유 각진동수는?",
      "각진동수는 √(k/m)이다.",
      "3",
      "9",
      "6"
    ],
    "en": [
      "What is the natural angular frequency of a frictionless oscillator with mass 2 and spring constant 18?",
      "The angular frequency is \\(\\sqrt{k/m}\\).",
      "\\(3\\)",
      "\\(9\\)",
      "\\(6\\)"
    ]
  },
  "ode-mechanics.legacy-2": {
    "source": [
      "mx″+cx′+kx=0에서 임계감쇠 조건은?",
      "특성방정식의 판별식이 0이다.",
      "c²=4mk",
      "c=mk",
      "c²=mk"
    ],
    "en": [
      "For \\(mx''+cx'+kx=0\\), what is the critical damping condition?",
      "The discriminant of the characteristic equation is zero.",
      "\\(c^2=4mk\\)",
      "\\(c=mk\\)",
      "\\(c^2=mk\\)"
    ]
  },
  "ode-mechanics.legacy-3": {
    "source": [
      "작은 각도의 단진자 θ″+(g/ℓ)sin θ=0의 선형화 주기는?",
      "sin θ를 θ로 근사한 단순 조화진동의 주기이다.",
      "2π√(ℓ/g)",
      "2π√(g/ℓ)",
      "πℓ/g"
    ],
    "en": [
      "What is the period of the small-angle linearization of the simple pendulum \\(\\theta''+(g/\\ell)\\sin\\theta=0\\)?",
      "It is the period of simple harmonic motion obtained by approximating \\(\\sin\\theta\\) by \\(\\theta\\).",
      "\\(2\\pi\\sqrt{\\ell/g}\\)",
      "\\(2\\pi\\sqrt{g/\\ell}\\)",
      "\\(\\pi\\ell/g\\)"
    ]
  },
  "ode-mechanics.legacy-4": {
    "source": [
      "힘 −U′(x)만 작용하는 질량 m의 보존 에너지는?",
      "시간 미분을 하면 x′(mx″+U′)=0이다.",
      "m(x′)²/2+U(x)",
      "m(x′)²+2U′(x)",
      "mx′+U(x)"
    ],
    "en": [
      "What is the conserved energy of a mass \\(m\\) subject only to the force \\(-U'(x)\\)?",
      "Differentiating with respect to time gives \\(x'(mx''+U')=0\\).",
      "\\(m(x')^2/2+U(x)\\)",
      "\\(m(x')^2+2U'(x)\\)",
      "\\(mx'+U(x)\\)"
    ]
  },
  "ode-mechanics.legacy-5": {
    "source": [
      "무감쇠계 x″+4x=cos(ωt)에서 양의 공명 각진동수는?",
      "외력 주파수가 고유 각진동수 √4와 일치해야 한다.",
      "2",
      "4",
      "1/2"
    ],
    "en": [
      "What is the positive resonant angular frequency of the undamped system \\(x''+4x=\\cos(\\omega t)\\)?",
      "The forcing frequency must equal the natural angular frequency \\(\\sqrt4\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-lorenz.legacy-1": {
    "source": [
      "로렌츠 계 x′=σ(y−x), y′=ρx−y−xz, z′=xy−βz의 대칭은?",
      "첫 두 식은 부호가 뒤집히고 마지막 식은 같다.",
      "(x,y,z)→(−x,−y,z)",
      "(x,y,z)→(x,−y,−z)",
      "(x,y,z)→(−x,−y,−z)"
    ],
    "en": [
      "What symmetry does the Lorenz system \\(x'=\\sigma(y-x),\\ y'=\\rho x-y-xz,\\ z'=xy-\\beta z\\) possess?",
      "The first two right-hand sides change sign, while the last remains unchanged.",
      "\\((x,y,z)\\mapsto(-x,-y,z)\\)",
      "\\((x,y,z)\\mapsto(x,-y,-z)\\)",
      "\\((x,y,z)\\mapsto(-x,-y,-z)\\)"
    ]
  },
  "ode-lorenz.legacy-2": {
    "source": [
      "표준 로렌츠 계에서 σ,β>0일 때 모든 ρ에 대해 존재하는 평형은?",
      "원점을 대입하면 세 도함수가 모두 0이다.",
      "(0,0,0)",
      "(1,1,1)",
      "(ρ,ρ,ρ)"
    ],
    "en": [
      "In the standard Lorenz system with \\(\\sigma,\\beta>0\\), which equilibrium exists for every \\(\\rho\\)?",
      "Substituting the origin makes all three derivatives zero.",
      "\\((0,0,0)\\)",
      "\\((1,1,1)\\)",
      "\\((\\rho,\\rho,\\rho)\\)"
    ]
  },
  "ode-lorenz.legacy-3": {
    "source": [
      "표준 로렌츠 계의 두 비영 평형에서 z좌표는?",
      "평형에서 y=x이고 x≠0이므로 ρ−1−z=0이다.",
      "ρ−1",
      "ρ+1",
      "σβ"
    ],
    "en": [
      "What is the \\(z\\)-coordinate of the two nonzero equilibria of the standard Lorenz system?",
      "At equilibrium, \\(y=x\\) and \\(x\\ne0\\), so \\(\\rho-1-z=0\\).",
      "\\(\\rho-1\\)",
      "\\(\\rho+1\\)",
      "\\(\\sigma\\beta\\)"
    ]
  },
  "ode-lorenz.legacy-4": {
    "source": [
      "표준 로렌츠 계의 발산은?",
      "각 성분을 대응 좌표로 미분하여 더한다.",
      "−σ−1−β",
      "σ+ρ+β",
      "xy−βz"
    ],
    "en": [
      "What is the divergence of the standard Lorenz system?",
      "Differentiate each component with respect to its corresponding coordinate and add.",
      "\\(-\\sigma-1-\\beta\\)",
      "\\(\\sigma+\\rho+\\beta\\)",
      "\\(xy-\\beta z\\)"
    ]
  },
  "ode-lorenz.legacy-5": {
    "source": [
      "표준 로렌츠 계에서 원점의 xy-선형화 행렬식은?",
      "2×2 블록의 행은 (−σ,σ)와 (ρ,−1)이다.",
      "σ(1−ρ)",
      "σ(1+ρ)",
      "β(1−ρ)"
    ],
    "en": [
      "What is the determinant of the \\(xy\\)-linearization at the origin of the standard Lorenz system?",
      "The rows of the \\(2\\times2\\) block are \\((-\\sigma,\\sigma)\\) and \\((\\rho,-1)\\).",
      "\\(\\sigma(1-\\rho)\\)",
      "\\(\\sigma(1+\\rho)\\)",
      "\\(\\beta(1-\\rho)\\)"
    ]
  },
  "ode-maps.legacy-1": {
    "source": [
      "반복사상 f(x)=3x(1−x)의 영이 아닌 고정점은?",
      "x≠0에서 고정점 식을 x로 나누면 1=3(1−x)이다.",
      "2/3",
      "1/3",
      "1/2"
    ],
    "en": [
      "What is the nonzero fixed point of the iterated map \\(f(x)=3x(1-x)\\)?",
      "For \\(x\\ne0\\), divide the fixed-point equation by \\(x\\) to obtain \\(1=3(1-x)\\).",
      "\\(2/3\\)",
      "\\(1/3\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-maps.legacy-2": {
    "source": [
      "1차원 사상의 고정점 p에서 f′(p)=−0.6이면 작은 변위는?",
      "선형화에서 매 반복마다 −0.6을 곱한다.",
      "부호를 바꾸며 감소",
      "부호를 바꾸며 증가",
      "항상 같은 부호로 증가"
    ],
    "en": [
      "If a one-dimensional map has a fixed point \\(p\\) with \\(f'(p)=-0.6\\), how do small perturbations behave?",
      "In the linearization, each iteration multiplies the perturbation by \\(-0.6\\).",
      "They decrease in magnitude while alternating sign.",
      "They increase in magnitude while alternating sign.",
      "They always increase with the same sign."
    ]
  },
  "ode-maps.legacy-3": {
    "source": [
      "점 x가 최소 주기 2가 되기 위한 조건은?",
      "두 번 만에 돌아오고 한 번에서는 돌아오지 않아야 한다.",
      "f(f(x))=x이고 f(x)≠x",
      "f(x)=x",
      "f(f(x))=f(x)"
    ],
    "en": [
      "What condition makes a point \\(x\\) have least period 2?",
      "It must return after two iterations but not after one.",
      "\\(f(f(x))=x\\) and \\(f(x)\\ne x\\)",
      "\\(f(x)=x\\)",
      "\\(f(f(x))=f(x)\\)"
    ]
  },
  "ode-maps.legacy-4": {
    "source": [
      "2주기 궤도 p→q→p의 승수는?",
      "반복합성 f∘f의 도함수에 연쇄법칙을 쓴다.",
      "f′(p)f′(q)",
      "f′(p)+f′(q)",
      "f′(p)/f′(q)"
    ],
    "en": [
      "What is the multiplier of a period-two orbit \\(p\\to q\\to p\\)?",
      "Apply the chain rule to the derivative of the second iterate \\(f\\circ f\\).",
      "\\(f'(p)f'(q)\\)",
      "\\(f'(p)+f'(q)\\)",
      "\\(f'(p)/f'(q)\\)"
    ]
  },
  "ode-maps.legacy-5": {
    "source": [
      "로지스틱 사상 f(x)=rx(1−x)에서 0≤r≤4일 때 [0,1]이 불변인 이유는?",
      "포물선의 최댓값은 x=1/2에서 r/4이다.",
      "그 구간에서 0≤f(x)≤r/4≤1",
      "f가 그 구간에서 단조증가한다",
      "모든 점이 고정점이다"
    ],
    "en": [
      "Why is \\([0,1]\\) invariant under the logistic map \\(f(x)=rx(1-x)\\) when \\(0\\le r\\le4\\)?",
      "The maximum of the parabola is \\(r/4\\) at \\(x=1/2\\).",
      "On the interval, \\(0\\le f(x)\\le r/4\\le1\\).",
      "\\(f\\) is increasing throughout the interval.",
      "Every point is fixed."
    ]
  },
  "ode-homoclinic.legacy-1": {
    "source": [
      "동일한 안장 평형으로 t→±∞에서 접근하는 비상수 궤도를 무엇이라 하는가?",
      "정방향과 역방향 극한이 같은 평형이다.",
      "호모클리닉 궤도",
      "헤테로클리닉 궤도",
      "중심점"
    ],
    "en": [
      "What is a nonconstant trajectory approaching the same saddle equilibrium as \\(t\\to\\pm\\infty\\) called?",
      "Its forward and backward limits are the same equilibrium.",
      "A homoclinic orbit",
      "A heteroclinic orbit",
      "A center"
    ]
  },
  "ode-homoclinic.legacy-2": {
    "source": [
      "서로 다른 두 안장점 p와 q를 잇는 궤도가 t→−∞에서 p로, t→∞에서 q로 간다. 이 궤도는?",
      "p에서 나와 q로 들어가므로 불안정과 안정 다양체의 교집합이다.",
      "Wᵘ(p)∩Wˢ(q)에 속한다",
      "Wˢ(p)∩Wᵘ(q)에 속한다",
      "두 점의 안정집합에만 속한다"
    ],
    "en": [
      "A trajectory connecting distinct saddles \\(p,q\\) tends to \\(p\\) as \\(t\\to-\\infty\\) and to \\(q\\) as \\(t\\to\\infty\\). Where does it lie?",
      "It leaves \\(p\\) and enters \\(q\\), so it lies in the intersection of the unstable and stable manifolds.",
      "In \\(W^u(p)\\cap W^s(q)\\)",
      "In \\(W^s(p)\\cap W^u(q)\\)",
      "Only in the stable sets of both points"
    ]
  },
  "ode-homoclinic.legacy-3": {
    "source": [
      "평면 연속 자율계의 호모클리닉 루프가 주기궤도가 아닌 이유는?",
      "유한 시간에 같은 비평형점으로 돌아오지 않는다.",
      "안장점 접근에 무한 시간이 걸린다",
      "두 평형점이 있어야 한다",
      "스스로 직각 교차한다"
    ],
    "en": [
      "Why is a homoclinic loop of a continuous planar autonomous system not a periodic orbit?",
      "It does not return to the same nonequilibrium point in finite time.",
      "Approaching the saddle takes infinite time.",
      "Two equilibria are required.",
      "It intersects itself at right angles."
    ]
  },
  "ode-homoclinic.legacy-4": {
    "source": [
      "미분동형사상의 쌍곡 안장에 횡단 호모클리닉 점이 있다. 어떤 현상의 고전적 충분조건인가?",
      "스메일–버코프 정리가 안장 근처의 상징동역학을 준다.",
      "반복 사상의 말발굽 동역학",
      "모든 주기점의 소멸",
      "전체 공간의 강한 수축"
    ],
    "en": [
      "A hyperbolic saddle of a diffeomorphism has a transverse homoclinic point. This is a classical sufficient condition for what phenomenon?",
      "The Smale–Birkhoff theorem yields symbolic dynamics near the saddle.",
      "Horseshoe dynamics of the iterated map",
      "The disappearance of all periodic points",
      "Strong contraction of the whole space"
    ]
  },
  "ode-homoclinic.legacy-5": {
    "source": [
      "호모클리닉 궤도 위 평형이 아닌 한 점을 유한 시간 앞으로 이동하면?",
      "시간 원점을 옮겨도 정·역방향 극한점은 바뀌지 않는다.",
      "같은 호모클리닉 궤도 위에 있다",
      "반드시 안장점에 닿는다",
      "주기가 2가 된다"
    ],
    "en": [
      "What happens if a nonequilibrium point on a homoclinic orbit is advanced by a finite time?",
      "Shifting the time origin changes neither the forward nor the backward limit.",
      "It remains on the same homoclinic orbit.",
      "It must reach the saddle.",
      "Its period becomes 2."
    ]
  },
  "ode-exist.legacy-1": {
    "source": [
      "y′=f(t,y)에서 초기점 주위의 연속인 f에 어떤 성질을 더하면 국소해의 유일성이 보장되는가?",
      "피카르–린델뢰프 정리는 상태변수의 차이를 제어한다.",
      "y에 대한 국소 립시츠 조건(근방에서 t에 균일)",
      "t에 대한 단조성",
      "f의 양수성"
    ],
    "en": [
      "For \\(y'=f(t,y)\\), what additional property of \\(f\\), continuous near the initial point, guarantees local uniqueness?",
      "The Picard–Lindelöf theorem controls differences in the state variable.",
      "A local Lipschitz condition in \\(y\\), uniformly in \\(t\\) near the initial point",
      "Monotonicity in \\(t\\)",
      "Positivity of \\(f\\)"
    ]
  },
  "ode-exist.legacy-2": {
    "source": [
      "y′=1+y², y(0)=0은 매끄러운 우변을 가진다. 전역해가 보장되는가?",
      "국소 존재와 전역 존재는 별개이다.",
      "아니다. tan t가 유한 시간에 발산한다",
      "항상 전역해이다",
      "초기부터 해가 없다"
    ],
    "en": [
      "The equation \\(y'=1+y^2,\\ y(0)=0\\) has a smooth right-hand side. Is a global solution guaranteed?",
      "Local existence and global existence are distinct.",
      "No. \\(\\tan t\\) blows up in finite time.",
      "There is always a global solution.",
      "No solution exists even initially."
    ]
  },
  "ode-exist.legacy-3": {
    "source": [
      "y′=√(max(y,0)), y(0)=0에서 상수해 이외의 해를 만들 수 있는 이유는?",
      "t≥a에서 포물선이 방정식을 만족하고 0해에 미분 가능하게 이어진다.",
      "0에서 한동안 머문 뒤 y=(t−a)²/4로 출발할 수 있다",
      "0에서 우변이 음수이다",
      "모든 해가 처음부터 선형이다"
    ],
    "en": [
      "For \\(y'=\\sqrt{\\max(y,0)},\\ y(0)=0\\), why can a solution other than the constant solution be constructed?",
      "For \\(t\\ge a\\), the parabola satisfies the equation and joins the zero solution differentiably.",
      "It can stay at zero for a while and then depart along \\(y=(t-a)^2/4\\).",
      "The right-hand side is negative at zero.",
      "All solutions are linear from the outset."
    ]
  },
  "ode-exist.legacy-4": {
    "source": [
      "y(0)=a인 초기값 문제 y′=f(t,y)의 적분식은?",
      "미분방정식을 적분하고 초기값을 넣는다.",
      "y(t)=a+∫₀ᵗf(s,y(s))ds",
      "y(t)=∫₀ᵗy(s)ds",
      "y(t)=a+t f(t,a)"
    ],
    "en": [
      "What is the integral equation for the initial value problem \\(y'=f(t,y),\\ y(0)=a\\)?",
      "Integrate the differential equation and insert the initial value.",
      "\\(y(t)=a+\\int_0^t f(s,y(s))\\,ds\\)",
      "\\(y(t)=\\int_0^t y(s)\\,ds\\)",
      "\\(y(t)=a+tf(t,a)\\)"
    ]
  },
  "ode-exist.legacy-5": {
    "source": [
      "f가 모든 y에서 같은 립시츠 상수 L을 갖는다. 같은 t=0에서 두 해의 초기 차가 d이면 두 해가 모두 존재하는 t≥0에서 차의 상계는?",
      "그뢴월 부등식으로 초기값 의존성을 제어한다.",
      "d exp(Lt)",
      "d−Lt",
      "d/(1+Lt)"
    ],
    "en": [
      "Suppose \\(f\\) has the same Lipschitz constant \\(L\\) for all \\(y\\). If two solutions have initial separation \\(d\\) at \\(t=0\\), what bounds their separation at \\(t\\ge0\\) where both exist?",
      "Grönwall's inequality controls dependence on initial values.",
      "\\(d\\exp(Lt)\\)",
      "\\(d-Lt\\)",
      "\\(d/(1+Lt)\\)"
    ]
  },
  "ode-flowline.legacy-1": {
    "source": [
      "x′=x−x³에서 양의 평형점은?",
      "x(1−x²)=0을 푼다.",
      "1",
      "2",
      "1/2"
    ],
    "en": [
      "What is the positive equilibrium of \\(x'=x-x^3\\)?",
      "Solve \\(x(1-x^2)=0\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-flowline.legacy-2": {
    "source": [
      "x′=x−x³에서 0<x<1인 해의 방향은?",
      "우변의 두 인자가 모두 양수이다.",
      "증가한다",
      "감소한다",
      "방향이 주기적으로 바뀐다"
    ],
    "en": [
      "For \\(x'=x-x^3\\), how does a solution with \\(0<x<1\\) move?",
      "Both factors on the right-hand side are positive.",
      "It increases.",
      "It decreases.",
      "Its direction changes periodically."
    ]
  },
  "ode-flowline.legacy-3": {
    "source": [
      "x′=−(x−2)에서 평형 2는?",
      "2보다 작을 때 우변이 양수, 클 때 음수이다.",
      "양쪽에서 끌어당긴다",
      "양쪽으로 밀어낸다",
      "왼쪽에서만 끌어당긴다"
    ],
    "en": [
      "For \\(x'=-(x-2)\\), how does the equilibrium 2 behave?",
      "The right-hand side is positive below 2 and negative above 2.",
      "It attracts from both sides.",
      "It repels from both sides.",
      "It attracts only from the left."
    ]
  },
  "ode-flowline.legacy-4": {
    "source": [
      "직선 위의 매끄러운 자율 미분방정식에서 비상수 주기해가 없는 이유는?",
      "유일성 때문에 평형을 건널 수 없고 부호가 일정한 구간 안에서 움직인다.",
      "평형 사이 해가 단조롭게 움직인다",
      "기울기는 항상 1이다",
      "모든 해가 유한 시간에 멈춘다"
    ],
    "en": [
      "Why does a smooth autonomous differential equation on the real line have no nonconstant periodic solutions?",
      "By uniqueness, solutions cannot cross equilibria and move within intervals where the sign of the vector field is constant.",
      "Solutions between equilibria move monotonically.",
      "The slope is always 1.",
      "Every solution stops in finite time."
    ]
  },
  "ode-flowline.legacy-5": {
    "source": [
      "x′=x²에서 원점의 성질은?",
      "0 아닌 곳에서는 흐름이 모두 오른쪽이다.",
      "왼쪽에서 끌고 오른쪽에서 민다",
      "양쪽에서 끈다",
      "양쪽에서 민다"
    ],
    "en": [
      "For \\(x'=x^2\\), what is the behavior of the origin?",
      "At every nonzero point the flow points to the right.",
      "It attracts from the left and repels from the right.",
      "It attracts from both sides.",
      "It repels from both sides."
    ]
  },
  "ode-bifurcate.legacy-1": {
    "source": [
      "x′=μ−x²에서 μ가 음수에서 양수로 바뀌면?",
      "μ<0에서는 평형이 없고, μ=0에서는 하나, μ>0에서는 x=±√μ 두 개가 존재하는 saddle-node bifurcation이다.",
      "평형 두 개가 생긴다",
      "모든 해가 주기화된다",
      "평형 두 개가 사라진다"
    ],
    "en": [
      "For \\(x'=\\mu-x^2\\), what happens when \\(\\mu\\) changes from negative to positive?",
      "There are no equilibria for \\(\\mu<0\\), one for \\(\\mu=0\\), and two, \\(x=\\pm\\sqrt\\mu\\), for \\(\\mu>0\\). This is a saddle-node bifurcation.",
      "Two equilibria appear.",
      "All solutions become periodic.",
      "Two equilibria disappear."
    ]
  },
  "ode-bifurcate.legacy-2": {
    "source": [
      "x′=μx−x²의 평형 가지는?",
      "x(μ−x)=0이며 두 가지는 μ=0에서 안정성을 교환한다.",
      "x=0과 x=μ",
      "x=±√μ",
      "x=μ² 하나"
    ],
    "en": [
      "What are the equilibrium branches of \\(x'=\\mu x-x^2\\)?",
      "We have \\(x(\\mu-x)=0\\), and the two branches exchange stability at \\(\\mu=0\\).",
      "\\(x=0\\) and \\(x=\\mu\\)",
      "\\(x=\\pm\\sqrt\\mu\\)",
      "Only \\(x=\\mu^2\\)"
    ]
  },
  "ode-bifurcate.legacy-3": {
    "source": [
      "x′=μx−x³에서 μ>0일 때 안정한 평형은?",
      "비영 평형의 도함수는 μ−3μ=−2μ이다.",
      "±√μ",
      "0만",
      "모든 실수"
    ],
    "en": [
      "For \\(x'=\\mu x-x^3\\), which equilibria are stable when \\(\\mu>0\\)?",
      "The derivative at each nonzero equilibrium is \\(\\mu-3\\mu=-2\\mu\\).",
      "\\(\\pm\\sqrt\\mu\\)",
      "Only 0",
      "All real numbers"
    ]
  },
  "ode-bifurcate.legacy-4": {
    "source": [
      "x′=μ+x²의 두 평형(μ<0) 중 안정한 것은?",
      "도함수 2x가 음수인 쪽이 안정하다.",
      "음의 평형",
      "양의 평형",
      "둘 다 안정"
    ],
    "en": [
      "Of the two equilibria of \\(x'=\\mu+x^2\\) for \\(\\mu<0\\), which is stable?",
      "The equilibrium at which the derivative \\(2x\\) is negative is stable.",
      "The negative equilibrium",
      "The positive equilibrium",
      "Both are stable."
    ]
  },
  "ode-bifurcate.legacy-5": {
    "source": [
      "분기값을 찾을 때 스칼라 평형 f(x,μ)=0과 함께 검사하는 퇴화 조건은?",
      "평형해 가지가 갈라지거나 충돌할 때 선형화가 쌍곡성을 잃을 수 있다.",
      "∂f/∂x=0",
      "∂f/∂μ=1",
      "항상 x=μ"
    ],
    "en": [
      "When locating a bifurcation value, what degeneracy condition is checked alongside the scalar equilibrium equation \\(f(x,\\mu)=0\\)?",
      "When equilibrium branches split or collide, the linearization may lose hyperbolicity.",
      "\\(\\partial f/\\partial x=0\\)",
      "\\(\\partial f/\\partial\\mu=1\\)",
      "Always \\(x=\\mu\\)"
    ]
  },
  "ode-circle.legacy-1": {
    "source": [
      "원 위에서 θ′=2일 때 한 바퀴 도는 데 걸리는 시간은? (라디안)",
      "각도 2π를 각속도 2로 나눈다.",
      "π",
      "2π",
      "4π"
    ],
    "en": [
      "On a circle, how long does one revolution take when \\(\\theta'=2\\), with angles measured in radians?",
      "Divide the angle \\(2\\pi\\) by the angular velocity 2.",
      "\\(\\pi\\)",
      "\\(2\\pi\\)",
      "\\(4\\pi\\)"
    ]
  },
  "ode-circle.legacy-2": {
    "source": [
      "θ′=1+0.5 sin θ에 평형점이 몇 개인가?",
      "우변은 0.5 이상이어서 0이 되지 않는다.",
      "0",
      "1",
      "2"
    ],
    "en": [
      "How many equilibria does \\(\\theta'=1+0.5\\sin\\theta\\) have?",
      "The right-hand side is at least 0.5 and therefore never vanishes.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "ode-circle.legacy-3": {
    "source": [
      "θ′=−sin θ에서 θ=0 (mod 2π)의 안정성은?",
      "도함수 −cos(0)=−1이다.",
      "점근안정",
      "불안정",
      "중립"
    ],
    "en": [
      "For \\(\\theta'=-\\sin\\theta\\), what is the stability of \\(\\theta=0\\pmod{2\\pi}\\)?",
      "The derivative is \\(-\\cos(0)=-1\\).",
      "Asymptotically stable",
      "Unstable",
      "Neutral"
    ]
  },
  "ode-circle.legacy-4": {
    "source": [
      "연속인 f가 원 전체에서 양수이면 θ′=f(θ)의 한 바퀴 시간은?",
      "dt=dθ/f(θ)를 적분한다.",
      "∫₀²π 1/f(θ) dθ",
      "∫₀²π f(θ) dθ",
      "2π f(0)"
    ],
    "en": [
      "If a continuous function \\(f\\) is positive everywhere on the circle, what is the time for one revolution under \\(\\theta'=f(\\theta)\\)?",
      "Integrate \\(dt=d\\theta/f(\\theta)\\).",
      "\\(\\int_0^{2\\pi}1/f(\\theta)\\,d\\theta\\)",
      "\\(\\int_0^{2\\pi}f(\\theta)\\,d\\theta\\)",
      "\\(2\\pi f(0)\\)"
    ]
  },
  "ode-circle.legacy-5": {
    "source": [
      "위상차 φ′=Δω−K sin φ에서 위상 고정을 위한 평형이 존재할 조건은? (K>0)",
      "sin φ=Δω/K의 우변이 사인의 값 범위에 속해야 한다.",
      "−K≤Δω≤K",
      "Δω>K만",
      "Δω<−K만"
    ],
    "en": [
      "For the phase difference equation \\(\\phi'=\\Delta\\omega-K\\sin\\phi\\), what condition ensures an equilibrium for phase locking, given \\(K>0\\)?",
      "The right-hand side of \\(\\sin\\phi=\\Delta\\omega/K\\) must lie in the range of sine.",
      "\\(-K\\le\\Delta\\omega\\le K\\)",
      "Only \\(\\Delta\\omega>K\\)",
      "Only \\(\\Delta\\omega<-K\\)"
    ]
  },
  "ode-hopf.legacy-1": {
    "source": [
      "r′=μr−r³, θ′=1에서 μ>0일 때 안정 주기의 반지름은?",
      "양의 반지름 평형에서 r²=μ이고 반지름 변위는 감소한다.",
      "√μ",
      "μ²",
      "1/μ"
    ],
    "en": [
      "For \\(r'=\\mu r-r^3,\\ \\theta'=1\\) with \\(\\mu>0\\), what is the radius of the stable periodic orbit?",
      "At the positive radial equilibrium, \\(r^2=\\mu\\), and radial perturbations decay.",
      "\\(\\sqrt\\mu\\)",
      "\\(\\mu^2\\)",
      "\\(1/\\mu\\)"
    ]
  },
  "ode-hopf.legacy-2": {
    "source": [
      "호프 분기에서 선형화의 어떤 고유값이 허수축을 통과하는가?",
      "평형의 진동 모드가 안정성을 잃거나 얻는다.",
      "비영 허수부를 갖는 켤레쌍",
      "항상 하나의 0만",
      "모든 고유값이 동시에 1"
    ],
    "en": [
      "Which eigenvalues of the linearization cross the imaginary axis in a Hopf bifurcation?",
      "An oscillatory mode of the equilibrium loses or gains stability.",
      "A conjugate pair with nonzero imaginary parts",
      "Always just one zero eigenvalue",
      "All eigenvalues equal 1 simultaneously"
    ]
  },
  "ode-hopf.legacy-3": {
    "source": [
      "r′=μr+r³, θ′=1에서 μ<0인 작은 주기의 반지름 방향 안정성은?",
      "r²=−μ인 점의 반지름 도함수는 −2μ>0이다.",
      "불안정",
      "안정",
      "모든 반지름에서 중립"
    ],
    "en": [
      "For \\(r'=\\mu r+r^3,\\ \\theta'=1\\) with \\(\\mu<0\\), what is the radial stability of the small periodic orbit?",
      "At \\(r^2=-\\mu\\), the radial derivative is \\(-2\\mu>0\\).",
      "Unstable",
      "Stable",
      "Neutral at every radius"
    ]
  },
  "ode-hopf.legacy-4": {
    "source": [
      "r′=r(μ−r²), θ′=3에서 μ>0인 주기해의 주기는?",
      "각속도가 일정하므로 한 바퀴 시간을 계산한다.",
      "2π/3",
      "3π",
      "2π√μ"
    ],
    "en": [
      "For \\(r'=r(\\mu-r^2),\\ \\theta'=3\\) with \\(\\mu>0\\), what is the period of the periodic solution?",
      "Since the angular velocity is constant, compute the time for one revolution.",
      "\\(2\\pi/3\\)",
      "\\(3\\pi\\)",
      "\\(2\\pi\\sqrt\\mu\\)"
    ]
  },
  "ode-hopf.legacy-5": {
    "source": [
      "평형 주위에서 탄생하지 않고, 주기궤도가 안장점의 분리곡선에 부딪혀 사라지는 경우는?",
      "궤도 전체와 분리곡선의 위치 관계가 바뀐다.",
      "전역 분기",
      "항상 초임계 호프 분기",
      "선형 좌표변환"
    ],
    "en": [
      "What kind of bifurcation occurs when a periodic orbit disappears by colliding with a saddle separatrix rather than being born near an equilibrium?",
      "The relative positions of the entire orbit and the separatrix change.",
      "A global bifurcation",
      "Always a supercritical Hopf bifurcation",
      "A linear change of coordinates"
    ]
  },
  "ode-fractal.legacy-1": {
    "source": [
      "가운데 1/3을 반복해서 제거한 칸토어 집합의 자기유사 차원은?",
      "축척 1/3인 복사본 두 개여서 2(1/3)ᴰ=1이다.",
      "log 2 / log 3",
      "log 3 / log 2",
      "1/3"
    ],
    "en": [
      "What is the self-similarity dimension of the Cantor set formed by repeatedly removing the middle third?",
      "There are two copies with scaling factor \\(1/3\\), so \\(2(1/3)^D=1\\).",
      "\\(\\log 2/\\log 3\\)",
      "\\(\\log 3/\\log 2\\)",
      "\\(1/3\\)"
    ]
  },
  "ode-fractal.legacy-2": {
    "source": [
      "코흐 곡선은 한 조각을 길이 1/3짜리 네 조각으로 바꾼다. 길이의 단계별 배수는?",
      "길이 합은 새 조각 수와 축척의 곱이다.",
      "4/3",
      "3/4",
      "4/9"
    ],
    "en": [
      "The Koch curve replaces each segment with four segments of one-third the length. By what factor does the length change at each stage?",
      "The total length is multiplied by the product of the number of new segments and the scaling factor.",
      "\\(4/3\\)",
      "\\(3/4\\)",
      "\\(4/9\\)"
    ]
  },
  "ode-fractal.legacy-3": {
    "source": [
      "시에르핀스키 삼각형의 자기유사 차원은?",
      "절반 크기의 조각 세 개라 3(1/2)ᴰ=1이다.",
      "log 3 / log 2",
      "log 2 / log 3",
      "3/2"
    ],
    "en": [
      "What is the self-similarity dimension of the Sierpiński triangle?",
      "There are three half-scale pieces, so \\(3(1/2)^D=1\\).",
      "\\(\\log 3/\\log 2\\)",
      "\\(\\log 2/\\log 3\\)",
      "\\(3/2\\)"
    ]
  },
  "ode-fractal.legacy-4": {
    "source": [
      "상자 크기를 절반으로 할 때 필요한 상자 수가 대략 네 배라면 상자차원 추정값은?",
      "2ᴰ=4를 푼다.",
      "2",
      "4",
      "1/2"
    ],
    "en": [
      "If halving the box size approximately quadruples the number of boxes needed, what is the estimated box-counting dimension?",
      "Solve \\(2^D=4\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-fractal.legacy-5": {
    "source": [
      "표준 삼등분 칸토어 구성에서 n단계에 남은 구간들의 전체 길이는? (초기 길이 1)",
      "매 단계에서 직전 길이의 2/3만 남긴다.",
      "(2/3)ⁿ",
      "(1/3)ⁿ",
      "2ⁿ"
    ],
    "en": [
      "In the standard middle-third Cantor construction, what is the total length of the remaining intervals at stage \\(n\\), starting from length 1?",
      "At each stage, only two-thirds of the preceding length remains.",
      "\\((2/3)^n\\)",
      "\\((1/3)^n\\)",
      "\\(2^n\\)"
    ]
  },
  "ode-strange.legacy-1": {
    "source": [
      "가까운 초기조건 간 거리가 작을 때 대략 d(t)≈d(0)e^(λt)로 자란다. 민감한 의존성에 해당하는 부호는?",
      "양의 최대 리아푸노프 지수는 국소 오차의 평균 지수성장을 나타낸다.",
      "λ>0",
      "λ<0",
      "λ=0만"
    ],
    "en": [
      "For nearby initial conditions, suppose their small separation grows approximately as \\(d(t)\\approx d(0)e^{\\lambda t}\\). Which sign corresponds to sensitive dependence?",
      "A positive maximal Lyapunov exponent represents average exponential growth of local errors.",
      "\\(\\lambda>0\\)",
      "\\(\\lambda<0\\)",
      "Only \\(\\lambda=0\\)"
    ]
  },
  "ode-strange.legacy-2": {
    "source": [
      "포앵카레 단면이 3차원 흐름의 정칙점에서 횡단이면 그 단면의 차원은?",
      "흐름 방향에 횡단인 여차원 1의 단면이다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "If a Poincaré section is transverse at a regular point of a three-dimensional flow, what is the dimension of the section?",
      "It has codimension one and is transverse to the flow direction.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ]
  },
  "ode-strange.legacy-3": {
    "source": [
      "이상끌개에서 반복적인 늘임과 접힘 중 접힘이 하는 역할은?",
      "국소적 분리와 전체적 유계성이 함께 나타날 수 있다.",
      "늘어난 궤도들이 유계 영역 안에 머물도록 한다",
      "모든 궤도가 한 고정점이 되게 한다",
      "시간을 이산화해야만 하게 한다"
    ],
    "en": [
      "In the repeated stretching and folding of a strange attractor, what role does folding play?",
      "Local separation and global boundedness can coexist.",
      "It keeps stretched trajectories within a bounded region.",
      "It makes every trajectory a single fixed point.",
      "It necessarily discretizes time."
    ]
  },
  "ode-strange.legacy-4": {
    "source": [
      "끌개로 향하는 초기점들의 집합은?",
      "장시간 후 해당 끌개에 접근하는 점을 모은 집합이다.",
      "흡인 영역",
      "고유공간",
      "널클라인"
    ],
    "en": [
      "What is the set of initial points whose trajectories tend to an attractor called?",
      "It consists of points that approach the attractor after a long time.",
      "The basin of attraction",
      "An eigenspace",
      "A nullcline"
    ]
  },
  "ode-strange.legacy-5": {
    "source": [
      "연속시간 매끄러운 자율 흐름의 비평형 주기궤도에서 접선 방향의 한 주기 승수는?",
      "시간을 조금 옮긴 해는 같은 궤도 위에서 한 바퀴 뒤 같은 위상 차를 갖는다.",
      "1",
      "0",
      "−1"
    ],
    "en": [
      "For a nonequilibrium periodic orbit of a smooth autonomous continuous-time flow, what is the one-period multiplier in the tangent direction?",
      "A small time shift gives a solution on the same orbit with the same phase difference after one revolution.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ]
  },
  "ode-kuramoto.legacy-1": {
    "source": [
      "질서변수 z=(1/N)Σe^(iθⱼ)에서 모든 위상이 같으면 크기 r은?",
      "같은 단위벡터의 평균은 길이 1이다.",
      "1",
      "0",
      "N"
    ],
    "en": [
      "For the order parameter \\(z=(1/N)\\sum_j e^{i\\theta_j}\\), what is its magnitude \\(r\\) when all phases are equal?",
      "The average of identical unit vectors has length 1.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(N\\)"
    ]
  },
  "ode-kuramoto.legacy-2": {
    "source": [
      "두 진동자의 위상이 정확히 π만큼 다르면 질서변수의 크기는?",
      "서로 반대인 단위벡터가 상쇄된다.",
      "0",
      "1",
      "1/2"
    ],
    "en": [
      "If the phases of two oscillators differ by exactly \\(\\pi\\), what is the magnitude of the order parameter?",
      "The two opposite unit vectors cancel.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(1/2\\)"
    ]
  },
  "ode-kuramoto.legacy-3": {
    "source": [
      "표준 식 θᵢ′=ωᵢ+(K/N)Σsin(θⱼ−θᵢ)에서 결합 K=0일 때는?",
      "상호작용 항이 사라진다.",
      "각 진동자가 고유 진동수로 움직인다",
      "즉시 동기화된다",
      "모두 정지한다"
    ],
    "en": [
      "In the standard equation \\(\\theta_i'=\\omega_i+(K/N)\\sum_j\\sin(\\theta_j-\\theta_i)\\), what happens when the coupling \\(K=0\\)?",
      "The interaction term vanishes.",
      "Each oscillator moves at its natural frequency.",
      "They synchronize immediately.",
      "All oscillators stop."
    ]
  },
  "ode-kuramoto.legacy-4": {
    "source": [
      "θ₁′=ω₁+(K/2)sin(θ₂−θ₁), θ₂′=ω₂+(K/2)sin(θ₁−θ₂)이다. φ=θ₂−θ₁이면 φ′는?",
      "두 식을 빼고 사인의 홀함수 성질을 쓴다.",
      "ω₂−ω₁−K sin φ",
      "ω₂−ω₁+K cos φ",
      "ω₁+ω₂"
    ],
    "en": [
      "Suppose \\(\\theta_1'=\\omega_1+(K/2)\\sin(\\theta_2-\\theta_1)\\) and \\(\\theta_2'=\\omega_2+(K/2)\\sin(\\theta_1-\\theta_2)\\). If \\(\\phi=\\theta_2-\\theta_1\\), what is \\(\\phi'\\)?",
      "Subtract the two equations and use the oddness of sine.",
      "\\(\\omega_2-\\omega_1-K\\sin\\phi\\)",
      "\\(\\omega_2-\\omega_1+K\\cos\\phi\\)",
      "\\(\\omega_1+\\omega_2\\)"
    ]
  },
  "ode-kuramoto.legacy-5": {
    "source": [
      "z=re^(iψ)인 평균장 표기에서 (1/N)Σsin(θⱼ−θᵢ)는?",
      "e^(−iθᵢ)z의 허수부를 취한다.",
      "r sin(ψ−θᵢ)",
      "r cos(ψ+θᵢ)",
      "sin(rθᵢ)"
    ],
    "en": [
      "In the mean-field notation \\(z=re^{i\\psi}\\), what is \\((1/N)\\sum_j\\sin(\\theta_j-\\theta_i)\\)?",
      "Take the imaginary part of \\(e^{-i\\theta_i}z\\).",
      "\\(r\\sin(\\psi-\\theta_i)\\)",
      "\\(r\\cos(\\psi+\\theta_i)\\)",
      "\\(\\sin(r\\theta_i)\\)"
    ]
  },
  "ode-reduce.legacy-1": {
    "source": [
      "y″=F(y,y′)에서 독립변수 t가 식에 직접 등장하지 않고 궤도에서 y′≠0일 때 v(y)=y′로 두면 y″는?",
      "dv/dt=(dv/dy)(dy/dt)에 연쇄법칙을 적용한다.",
      "v dv/dy",
      "dv/dy",
      "v²"
    ],
    "en": [
      "In \\(y''=F(y,y')\\), the independent variable \\(t\\) does not appear explicitly. If \\(y'\\ne0\\) along a trajectory and \\(v(y)=y'\\), what is \\(y''\\)?",
      "Apply the chain rule \\(dv/dt=(dv/dy)(dy/dt)\\).",
      "\\(v\\,dv/dy\\)",
      "\\(dv/dy\\)",
      "\\(v^2\\)"
    ]
  },
  "ode-reduce.legacy-2": {
    "source": [
      "y″=F(t,y′)에는 y가 직접 등장하지 않는다. 차수를 낮추는 치환은?",
      "v′=F(t,v)가 1차 방정식이다.",
      "v=y′",
      "v=e^y",
      "v=ty"
    ],
    "en": [
      "The equation \\(y''=F(t,y')\\) does not explicitly contain \\(y\\). Which substitution reduces its order?",
      "The equation \\(v'=F(t,v)\\) is first order.",
      "\\(v=y'\\)",
      "\\(v=e^y\\)",
      "\\(v=ty\\)"
    ]
  },
  "ode-reduce.legacy-3": {
    "source": [
      "y″=−y³에 y′를 곱해 얻는 보존량은?",
      "이 양의 도함수는 y′(y″+y³)=0이다.",
      "(y′)²/2+y⁴/4",
      "(y′)²/2−y⁴/4",
      "y′+y⁴"
    ],
    "en": [
      "Which conserved quantity is obtained by multiplying \\(y''=-y^3\\) by \\(y'\\)?",
      "The derivative of this quantity is \\(y'(y''+y^3)=0\\).",
      "\\((y')^2/2+y^4/4\\)",
      "\\((y')^2/2-y^4/4\\)",
      "\\(y'+y^4\\)"
    ]
  },
  "ode-reduce.legacy-4": {
    "source": [
      "두 탱크가 외부 유출입 없이 용질을 주고받는다. 용질량 x,y의 관계는?",
      "탱크 사이 이동은 전체 질량을 바꾸지 않는다.",
      "x′+y′=0",
      "x′−y′=0이 항상 성립",
      "x+y=0"
    ],
    "en": [
      "Two tanks exchange solute without external inflow or outflow. What relation holds between the amounts \\(x,y\\) of solute?",
      "Transfer between the tanks does not change the total mass.",
      "\\(x'+y'=0\\)",
      "\\(x'-y'=0\\) always holds.",
      "\\(x+y=0\\)"
    ]
  },
  "ode-reduce.legacy-5": {
    "source": [
      "2차 진동식 q″+q+q³=0에 p=q′를 쓰면 p′는?",
      "원래 2차 도함수가 새 변수의 1차 도함수이다.",
      "−q−q³",
      "p+q³",
      "−p−p³"
    ],
    "en": [
      "For the second-order oscillator equation \\(q''+q+q^3=0\\), let \\(p=q'\\). What is \\(p'\\)?",
      "The original second derivative is the first derivative of the new variable.",
      "\\(-q-q^3\\)",
      "\\(p+q^3\\)",
      "\\(-p-p^3\\)"
    ]
  },
  "ode-picard.legacy-1": {
    "source": [
      "y′=y, y(0)=1의 피카르 반복을 y₀(t)=1로 시작할 때 y₂(t)는?",
      "y₁=1+t를 적분식에 다시 대입한다.",
      "1+t+t²/2",
      "1+t²",
      "e^t"
    ],
    "en": [
      "For \\(y'=y,\\ y(0)=1\\), start Picard iteration with \\(y_0(t)=1\\). What is \\(y_2(t)\\)?",
      "Substitute \\(y_1=1+t\\) back into the integral equation.",
      "\\(1+t+t^2/2\\)",
      "\\(1+t^2\\)",
      "\\(e^t\\)"
    ]
  },
  "ode-picard.legacy-2": {
    "source": [
      "피카르 적분연산자의 균등노름 립시츠 상계를 Lh로 잡았다. 수축을 보장하는 조건은?",
      "반복 사이의 거리가 매번 1보다 작은 인자로 줄어든다.",
      "Lh<1",
      "Lh>1",
      "h=L"
    ],
    "en": [
      "Suppose \\(Lh\\) is an upper bound for the Lipschitz constant of the Picard integral operator in the uniform norm. Which condition guarantees a contraction?",
      "Distances between iterates shrink at each step by a factor smaller than 1.",
      "\\(Lh<1\\)",
      "\\(Lh>1\\)",
      "\\(h=L\\)"
    ]
  },
  "ode-picard.legacy-3": {
    "source": [
      "클레로 식 y=xy′+(y′)²에서 기울기 c인 직선해는?",
      "y′=c를 대입한다.",
      "y=cx+c²",
      "y=cx²+c",
      "y=c²x"
    ],
    "en": [
      "In Clairaut's equation \\(y=xy'+(y')^2\\), what is the straight-line solution with slope \\(c\\)?",
      "Substitute \\(y'=c\\).",
      "\\(y=cx+c^2\\)",
      "\\(y=cx^2+c\\)",
      "\\(y=c^2x\\)"
    ]
  },
  "ode-picard.legacy-4": {
    "source": [
      "직선족 y=cx+c²의 포락선을 매개변수 제거로 얻으면?",
      "x+2c=0으로부터 c=−x/2를 대입한다.",
      "y=−x²/4",
      "y=x²/4",
      "y=−x²"
    ],
    "en": [
      "What is the envelope of the family of lines \\(y=cx+c^2\\), obtained by eliminating the parameter?",
      "From \\(x+2c=0\\), substitute \\(c=-x/2\\).",
      "\\(y=-x^2/4\\)",
      "\\(y=x^2/4\\)",
      "\\(y=-x^2\\)"
    ]
  },
  "ode-picard.legacy-5": {
    "source": [
      "y′=f(t,y)에서 f와 ∂f/∂y가 초기점 주위에서 연속이면 어떤 결론이 따르는가?",
      "작은 직사각형에서 ∂f/∂y가 유계이므로 상태변수에 립시츠이다.",
      "그 초기값에서 국소해가 유일하다",
      "반드시 주기해가 있다",
      "항상 전역에서 유계다"
    ],
    "en": [
      "For \\(y'=f(t,y)\\), what follows if \\(f\\) and \\(\\partial f/\\partial y\\) are continuous near the initial point?",
      "On a small rectangle, \\(\\partial f/\\partial y\\) is bounded, so \\(f\\) is Lipschitz in the state variable.",
      "The local solution for that initial value is unique.",
      "A periodic solution must exist.",
      "It is always globally bounded."
    ]
  },
  "ode-wronsk.legacy-1": {
    "source": [
      "y″+p(t)y′+q(t)y=0의 두 해의 론스키안 W가 만족하는 식은?",
      "W를 미분하고 각 y″를 원식으로 치환한다.",
      "W′=−pW",
      "W′=qW",
      "W″=pW"
    ],
    "en": [
      "Which equation does the Wronskian \\(W\\) of two solutions of \\(y''+p(t)y'+q(t)y=0\\) satisfy?",
      "Differentiate \\(W\\) and substitute for each \\(y''\\) using the original equation.",
      "\\(W'=-pW\\)",
      "\\(W'=qW\\)",
      "\\(W''=pW\\)"
    ]
  },
  "ode-wronsk.legacy-2": {
    "source": [
      "연속계수 동차 선형계에서 기본해 후보들의 행렬식이 어떤 시점에 0이 아니면?",
      "행렬식 진화식은 초기 행렬식에 지수 인자를 곱한다.",
      "같은 정의구간에서 계속 0이 아니다",
      "매 주기마다 0이 된다",
      "항상 정확히 1이다"
    ],
    "en": [
      "In a homogeneous linear system with continuous coefficients, what happens if the determinant of a matrix of candidate fundamental solutions is nonzero at some time?",
      "The determinant evolution formula multiplies the initial determinant by an exponential factor.",
      "It remains nonzero throughout the same interval of definition.",
      "It becomes zero once every period.",
      "It is always exactly 1."
    ]
  },
  "ode-wronsk.legacy-3": {
    "source": [
      "n차 선형 방정식을 1차 벡터계로 바꿀 때 자연스러운 상태는?",
      "n개의 초기조건을 담고 연속된 성분의 도함수를 다음 성분으로 쓴다.",
      "(y,y′,…,y⁽ⁿ⁻¹⁾)",
      "y만 사용",
      "최고차 도함수 하나"
    ],
    "en": [
      "When converting an \\(n\\)-th order linear equation into a first-order vector system, what is the natural state vector?",
      "It encodes \\(n\\) initial conditions and uses the next component as the derivative of each preceding component.",
      "\\((y,y',\\ldots,y^{(n-1)})\\)",
      "Use only \\(y\\).",
      "Only the highest-order derivative"
    ]
  },
  "ode-wronsk.legacy-4": {
    "source": [
      "연속계수 x′=A(t)x+b(t)에서 한 점의 초기 벡터를 임의로 정하면?",
      "선형 성장 상계로 구간 안의 유한 시간 발산을 배제한다.",
      "계수가 연속인 전체 구간에 유일해가 있다",
      "초기 벡터가 고유벡터일 때만 해가 있다",
      "반드시 유계해만 있다"
    ],
    "en": [
      "For \\(x'=A(t)x+b(t)\\) with continuous coefficients, what follows from prescribing an arbitrary initial vector at one point?",
      "A linear growth bound rules out finite-time blow-up within the interval.",
      "A unique solution exists on the entire interval where the coefficients are continuous.",
      "A solution exists only when the initial vector is an eigenvector.",
      "Only bounded solutions exist."
    ]
  },
  "ode-wronsk.legacy-5": {
    "source": [
      "x′=A(t)x의 기본행렬 Φ에서 det Φ의 로그 절댓값의 도함수는?",
      "리우빌 공식으로 (det Φ)′=(tr A)det Φ이다.",
      "tr A(t)",
      "det A(t)",
      "tr Φ(t)"
    ],
    "en": [
      "For a fundamental matrix \\(\\Phi\\) of \\(x'=A(t)x\\), what is the derivative of the logarithm of the absolute value of \\(\\det\\Phi\\)?",
      "By Liouville's formula, \\((\\det\\Phi)'=(\\operatorname{tr}A)\\det\\Phi\\).",
      "\\(\\operatorname{tr}A(t)\\)",
      "\\(\\det A(t)\\)",
      "\\(\\operatorname{tr}\\Phi(t)\\)"
    ]
  },
  "ode-proof.legacy-1": {
    "source": [
      "완비 거리공간에서 수축사상의 반복열이 수렴한다는 것을 보일 때 주로 쓰는 것은?",
      "수축률 q<1이므로 꼬리 거리의 합을 제어할 수 있다.",
      "연속한 차이들을 기하급수로 합산하여 코시성을 보인다",
      "반복열이 처음부터 상수임을 보인다",
      "사상이 전단사임을 먼저 보인다"
    ],
    "en": [
      "What is the main argument for convergence of the sequence of iterates of a contraction on a complete metric space?",
      "Because the contraction factor satisfies \\(q<1\\), the sum of the tail distances can be controlled.",
      "Sum consecutive differences using a geometric series to establish the Cauchy property.",
      "Show that the sequence is constant from the outset.",
      "First show that the map is bijective."
    ]
  },
  "ode-proof.legacy-2": {
    "source": [
      "두 해의 차이 d(t)≥0이 t≥0에서 d(t)≤L∫₀ᵗd(s)ds이면 결론은? (d 연속, L≥0)",
      "그뢴월 부등식에서 초기 오차 항이 0이다.",
      "d(t)=0",
      "d(t)≥1",
      "d(t)=Lt"
    ],
    "en": [
      "Suppose the difference between two solutions satisfies \\(d(t)\\ge0\\) and \\(d(t)\\le L\\int_0^t d(s)\\,ds\\) for \\(t\\ge0\\), where \\(d\\) is continuous and \\(L\\ge0\\). What follows?",
      "In Grönwall's inequality, the initial error term is zero.",
      "\\(d(t)=0\\)",
      "\\(d(t)\\ge1\\)",
      "\\(d(t)=Lt\\)"
    ]
  },
  "ode-proof.legacy-3": {
    "source": [
      "피카르 반복의 극한을 적분식에 대입할 때 반복열의 균등수렴과 f의 연속성이 하는 역할은?",
      "콤팩트 영역에서의 균등연속성과 균등수렴으로 적분 오차를 제어한다.",
      "적절한 콤팩트 영역에서 피적분함수의 극한과 적분을 교환한다",
      "적분구간을 무한대로 늘린다",
      "극한함수가 상수임을 보인다"
    ],
    "en": [
      "When substituting the limit of Picard iterates into the integral equation, what roles do uniform convergence of the iterates and continuity of \\(f\\) play?",
      "Uniform continuity on a compact region and uniform convergence control the integration error.",
      "They permit exchanging the limit of the integrands with integration on a suitable compact region.",
      "They extend the integration interval to infinity.",
      "They show that the limit function is constant."
    ]
  },
  "ode-proof.legacy-4": {
    "source": [
      "국소 유일해들을 서로 겹치는 시간 구간에서 이어 붙일 수 있는 이유는?",
      "초기점 위치를 겹치는 구간 안으로 바꾸어 유일성을 적용한다.",
      "겹치는 구간 안 한 점에서 값이 같으면 유일성으로 일치한다",
      "모든 국소해가 선형이기 때문이다",
      "항상 초깃값이 0이기 때문이다"
    ],
    "en": [
      "Why can locally unique solutions be joined on overlapping time intervals?",
      "Move the initial point into the overlapping interval and apply uniqueness.",
      "If their values agree at one point of the overlap, uniqueness makes them agree there throughout.",
      "All local solutions are linear.",
      "The initial value is always zero."
    ]
  },
  "ode-proof.legacy-5": {
    "source": [
      "열린 상태공간 안의 콤팩트 집합에 해가 계속 머문다. 자율 C¹ 벡터장에서 유한한 최대 순방향 시간을 배제하는 논리는?",
      "경계나 무한대로 탈출하지 않아 국소 존재 정리로 끝점 너머로 연장한다.",
      "콤팩트성으로 국소 연장 시간을 균일하게 확보한다",
      "그 집합 안의 벡터장이 항상 0이다",
      "모든 해가 직선이기 때문이다"
    ],
    "en": [
      "A solution remains in a compact subset of an open state space. For an autonomous \\(C^1\\) vector field, what argument rules out a finite maximal forward existence time?",
      "Since the solution escapes neither to the boundary nor to infinity, the local existence theorem extends it beyond the endpoint.",
      "Compactness provides a uniform local extension time.",
      "The vector field is always zero on that set.",
      "All solutions are straight lines."
    ]
  },
  "ode-manifold.legacy-1": {
    "source": [
      "매끄러운 다양체 M의 벡터장 X에서 X(p)는 어디에 속하는가?",
      "적분곡선이 p를 지날 때 가능한 속도 벡터이다.",
      "접공간 TₚM",
      "모든 p에 공통인 법선공간",
      "실수 한 점에만 속한다"
    ],
    "en": [
      "For a vector field \\(X\\) on a smooth manifold \\(M\\), where does \\(X(p)\\) belong?",
      "It is a possible velocity vector of an integral curve passing through \\(p\\).",
      "The tangent space \\(T_pM\\)",
      "A normal space common to all \\(p\\)",
      "Only a single real number"
    ]
  },
  "ode-manifold.legacy-2": {
    "source": [
      "좌표변환 z=φ(x) 아래 x′=F(x)라면 z′는?",
      "곡선 φ(x(t))를 연쇄법칙으로 미분한다.",
      "Dφ(x)F(x)",
      "φ(F(x))",
      "Dφ(x)+F(x)"
    ],
    "en": [
      "Under the coordinate change \\(z=\\phi(x)\\), if \\(x'=F(x)\\), what is \\(z'\\)?",
      "Differentiate the curve \\(\\phi(x(t))\\) using the chain rule.",
      "\\(D\\phi(x)F(x)\\)",
      "\\(\\phi(F(x))\\)",
      "\\(D\\phi(x)+F(x)\\)"
    ]
  },
  "ode-manifold.legacy-3": {
    "source": [
      "자율계의 국소 흐름 Φ에서 정의되는 범위 안의 합성 법칙은?",
      "해의 유일성으로 s 이후 다시 t만큼 흘리는 것은 총 t+s와 같다.",
      "Φₜ∘Φₛ=Φₜ₊ₛ",
      "Φₜ∘Φₛ=Φₜₛ",
      "Φₜ∘Φₛ=Φₜ−ₛ"
    ],
    "en": [
      "For the local flow \\(\\Phi\\) of an autonomous system, what composition law holds wherever defined?",
      "By uniqueness, flowing for time \\(s\\) and then time \\(t\\) is equivalent to flowing for time \\(t+s\\).",
      "\\(\\Phi_t\\circ\\Phi_s=\\Phi_{t+s}\\)",
      "\\(\\Phi_t\\circ\\Phi_s=\\Phi_{ts}\\)",
      "\\(\\Phi_t\\circ\\Phi_s=\\Phi_{t-s}\\)"
    ]
  },
  "ode-manifold.legacy-4": {
    "source": [
      "경계 없는 콤팩트 다양체 위 매끄러운 벡터장의 적분곡선은?",
      "콤팩트성으로 유한 시간 탈출을 배제해 완비성을 얻는다.",
      "양방향으로 모든 실수 시간까지 연장된다",
      "항상 닫힌 궤도이다",
      "모두 고립 평형점이다"
    ],
    "en": [
      "What is true of integral curves of a smooth vector field on a compact manifold without boundary?",
      "Compactness rules out finite-time escape and gives completeness.",
      "They extend in both directions for all real times.",
      "They are always closed orbits.",
      "They are all isolated equilibria."
    ]
  },
  "ode-manifold.legacy-5": {
    "source": [
      "단위구면 위에 접하는 유클리드 공간의 매끄러운 벡터장 F라면 구면 위에서 만족하는 식은?",
      "반지름 제곱의 시간도함수는 2x·F(x)이다.",
      "x·F(x)=0",
      "F(x)=x",
      "x·F(x)=1"
    ],
    "en": [
      "If a smooth vector field \\(F\\) in Euclidean space is tangent to the unit sphere, which equation holds on the sphere?",
      "The time derivative of the squared radius is \\(2x\\cdot F(x)\\).",
      "\\(x\\cdot F(x)=0\\)",
      "\\(F(x)=x\\)",
      "\\(x\\cdot F(x)=1\\)"
    ]
  }
});
