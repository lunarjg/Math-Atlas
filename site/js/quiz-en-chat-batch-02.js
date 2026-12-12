// Authored English translations, batch 02/10 (partial until all 300 are present).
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
  }
});
