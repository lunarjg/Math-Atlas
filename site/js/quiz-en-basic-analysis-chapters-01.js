// Bilingual display content for the basic analysis chapter questions.
'use strict';
MA.quizEnglish.register({
  "ba01a.abbott-s3-open-closed.q01": {
    "source": [
      "실수의 표준위상에서 \\(A=(2,5]\\)의 내부는?",
      "5의 모든 근방은 A 밖의 점을 포함하고 2와 5 사이의 점에는 A 안의 근방이 존재한다.",
      "\\((2,5]\\)",
      "\\([2,5]\\)",
      "\\(\\varnothing\\)",
      "\\((2,5)\\)"
    ],
    "en": [
      "In the usual topology of the real line, what is the interior of \\(A=(2,5]\\)?",
      "Every neighborhood of 5 meets the complement, while each point strictly between 2 and 5 has a neighborhood contained in A.",
      "\\((2,5]\\)",
      "\\([2,5]\\)",
      "\\(\\varnothing\\)",
      "\\((2,5)\\)"
    ]
  },
  "ba01a.abbott-s3-open-closed.q02": {
    "source": [
      "실수에서 열린집합들의 임의 교집합이 열리지 않을 수 있음을 보이는 예는?",
      "\\((-1/n,1/n)\\)의 교집합은 한 점 집합이며 열리지 않는다.",
      "\\(\\bigcap_{n\\ge1}(1,4)\\)",
      "\\(\\bigcap_{n\\ge1}(-n,n)\\)",
      "\\(\\bigcap_{n\\ge1}(0,n)\\)",
      "\\(\\bigcap_{n\\ge1}(-1/n,1/n)\\)"
    ],
    "en": [
      "Which example shows that an arbitrary intersection of open subsets of the real line need not be open?",
      "The intersection of \\((-1/n,1/n)\\) is a singleton, which is not open.",
      "\\(\\bigcap_{n\\ge1}(1,4)\\)",
      "\\(\\bigcap_{n\\ge1}(-n,n)\\)",
      "\\(\\bigcap_{n\\ge1}(0,n)\\)",
      "\\(\\bigcap_{n\\ge1}(-1/n,1/n)\\)"
    ]
  },
  "ba01a.abbott-s3-open-closed.q03": {
    "source": [
      "\\(A=(0,2)\\cup\\{5\\}\\)의 실수에서의 경계에 속하는 점의 개수는?",
      "경계는 \\(\\{0,2,5\\}\\)이다."
    ],
    "en": [
      "How many points lie in the boundary of \\(A=(0,2)\\cup\\{5\\}\\) in the real line?",
      "The boundary is \\(\\{0,2,5\\}\\)."
    ]
  },
  "ba01a.abbott-s3-compact.q01": {
    "source": [
      "실수의 표준위상에서 다음 중 옹골집합은?",
      "하이네–보렐 정리에 의해 닫히고 유계인 집합이다.",
      "\\(\\{0\\}\\cup\\{2^{-n}:n\\ge1\\}\\)",
      "\\(\\mathbb Z\\)",
      "\\((0,1]\\)",
      "\\(\\{2^{-n}:n\\ge1\\}\\)"
    ],
    "en": [
      "Which set is compact in the usual topology of the real line?",
      "The Heine–Borel theorem applies to the closed bounded set.",
      "\\(\\{0\\}\\cup\\{2^{-n}:n\\ge1\\}\\)",
      "\\(\\mathbb Z\\)",
      "\\((0,1]\\)",
      "\\(\\{2^{-n}:n\\ge1\\}\\)"
    ]
  },
  "ba01a.abbott-s3-compact.q02": {
    "source": [
      "비어 있지 않은 옹골집합 \\(K\\subset\\mathbb R\\)에 대해 반드시 성립하는 것은?",
      "유계이므로 상한이 존재하고 닫혀 있으므로 상한이 K에 속한다.",
      "K는 연결이다",
      "\\(\\operatorname{int}K\\ne\\varnothing\\)",
      "\\(\\sup K\\in K\\)",
      "K는 유한하다"
    ],
    "en": [
      "What must hold for a nonempty compact set \\(K\\subset\\mathbb R\\)?",
      "Boundedness gives a supremum, and closedness puts it in K.",
      "K is connected",
      "\\(\\operatorname{int}K\\ne\\varnothing\\)",
      "\\(\\sup K\\in K\\)",
      "K is finite"
    ]
  },
  "ba01a.abbott-s3-compact.q03": {
    "source": [
      "\\(K=\\{1,4,7\\}\\)의 열린 덮개 \\(\\{(0,5),(3,8),(6,9)\\}\\)에서 K를 덮는 데 필요한 최소 집합 수는?",
      "첫째 구간이 1을 덮어야 하며 둘째 구간을 추가하면 모두 덮인다. 하나로는 불가능하다."
    ],
    "en": [
      "What is the minimum number of sets from the open cover \\(\\{(0,5),(3,8),(6,9)\\}\\) needed to cover \\(K=\\{1,4,7\\}\\)?",
      "The first interval is needed for 1, and adding the second covers all points. No single interval suffices."
    ]
  },
  "ba01a.abbott-s3-connected-perfect.q01": {
    "source": [
      "실수의 부분집합 중 완전집합(perfect set)은?",
      "\\([1,2]\\)는 닫혀 있고 모든 점이 집적점이다.",
      "\\((1,2)\\)",
      "\\([1,2]\\)",
      "\\(\\{1,2\\}\\)",
      "\\([1,2]\\cup\\{4\\}\\)"
    ],
    "en": [
      "Which subset of the real line is perfect?",
      "\\([1,2]\\) is closed and every point is an accumulation point.",
      "\\((1,2)\\)",
      "\\([1,2]\\)",
      "\\(\\{1,2\\}\\)",
      "\\([1,2]\\cup\\{4\\}\\)"
    ]
  },
  "ba01a.abbott-s3-connected-perfect.q02": {
    "source": [
      "표준 칸토어 집합 구성에서 처음 네 번의 가운데 삼분의 일 제거 후 남는 닫힌 구간의 수는?",
      "매 단계 구간 수가 두 배이므로 \\(2^4=16\\)이다."
    ],
    "en": [
      "In the standard Cantor set construction, how many closed intervals remain after the first four middle-third removal steps?",
      "The number doubles at every step, giving \\(2^4=16\\)."
    ]
  },
  "ba01a.abbott-s3-connected-perfect.q03": {
    "source": [
      "실수의 표준위상에서 가산 개의 닫힌집합이 각각 내부가 비어 있으면 그 합집합의 내부도 비어 있다.",
      "베르 범주 정리에 따라 비어 있지 않은 열린구간은 이러한 집합들의 가산 합집합으로 덮일 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the usual topology of the real line, a countable union of closed sets with empty interiors has empty interior.",
      "By the Baire category theorem, no nonempty open interval can be covered by countably many such sets.",
      "True",
      "False"
    ]
  },
  "ba01a.abbott-s8-gauge-integral.q01": {
    "source": [
      "유한 닫힌구간에서 게이지 적분에 쓰이는 게이지 \\(\\delta\\)에 필요한 조건은?",
      "게이지는 각 점에서 양수이면 되며 연속일 필요는 없다.",
      "모든 점에서 양수",
      "연속함수",
      "상수함수",
      "적분값이 1"
    ],
    "en": [
      "What condition is required of a gauge \\(\\delta\\) on a finite closed interval?",
      "A gauge is positive at every point; it need not be continuous.",
      "Positive at every point",
      "Continuous",
      "Constant",
      "Integral equal to 1"
    ]
  },
  "ba01a.abbott-s8-gauge-integral.q02": {
    "source": [
      "유한 닫힌구간에서 리만 적분가능한 함수에 대한 게이지 적분은?",
      "게이지를 상수로 선택할 수 있으므로 리만 적분값과 일치한다.",
      "항상 0",
      "리만 적분과 같은 값",
      "항상 발산",
      "상적분의 두 배"
    ],
    "en": [
      "For a Riemann-integrable function on a finite closed interval, what is its gauge integral?",
      "Constant gauges suffice to recover the Riemann integral.",
      "Always zero",
      "Same value as the Riemann integral",
      "Always divergent",
      "Twice the upper integral"
    ]
  },
  "ba01a.abbott-s8-gauge-integral.q03": {
    "source": [
      "\\(f(x)=x^{-1/3}\\) (\\(0<x\\le1\\)), \\(f(0)=0\\)의 \\([0,1]\\) 위 게이지 적분값은?",
      "이상적분 \\(\\lim_{a\\downarrow0}\\frac32(1-a^{2/3})=3/2\\)가 수렴하며 게이지 적분과 같다."
    ],
    "en": [
      "What is the gauge integral of \\(f(x)=x^{-1/3}\\) (\\(0<x\\le1\\)), \\(f(0)=0\\), on \\([0,1]\\)?",
      "The convergent improper integral \\(\\lim_{a\\downarrow0}\\frac32(1-a^{2/3})=3/2\\) agrees with the gauge integral."
    ]
  },
  "ba01a.abbott-s8-baire-metric.q01": {
    "source": [
      "완비 거리공간의 정의는?",
      "모든 코시 수열이 공간 내부의 점으로 수렴해야 한다.",
      "모든 유계 수열이 수렴",
      "공간이 반드시 옹골",
      "모든 수열이 코시 수열",
      "모든 코시 수열이 공간에서 수렴"
    ],
    "en": [
      "What defines a complete metric space?",
      "Every Cauchy sequence must converge to a point of the space.",
      "Every bounded sequence converges",
      "The space must be compact",
      "Every sequence is Cauchy",
      "Every Cauchy sequence converges in the space"
    ]
  },
  "ba01a.abbott-s8-baire-metric.q02": {
    "source": [
      "표준거리의 유리수 공간 \\(\\mathbb Q\\)가 완비가 아닌 이유를 보여 주는 수열은?",
      "절삭한 유리수들은 코시 수열이나 실수 극한이 무리수이다.",
      "\\((-1)^n\\)",
      "\\(\\lfloor 10^n\\sqrt3\\rfloor/10^n\\)",
      "\\(n\\)",
      "\\(1/n\\)"
    ],
    "en": [
      "Which sequence demonstrates that \\(\\mathbb Q\\) with its usual metric is not complete?",
      "The rational truncations form a Cauchy sequence whose real limit is irrational.",
      "\\((-1)^n\\)",
      "\\(\\lfloor 10^n\\sqrt3\\rfloor/10^n\\)",
      "\\(n\\)",
      "\\(1/n\\)"
    ]
  },
  "ba01a.abbott-s8-baire-metric.q03": {
    "source": [
      "\\(\\mathbb R^2\\)에서 거리 \\(d(u,v)=\\lvert u_1-v_1\\rvert+\\lvert u_2-v_2\\rvert\\)를 사용한다. \\(d((2,-3),(-1,4))\\)는?",
      "좌표 차의 절댓값 합은 \\(3+7=10\\)이다."
    ],
    "en": [
      "In \\(\\mathbb R^2\\) with metric \\(d(u,v)=\\lvert u_1-v_1\\rvert+\\lvert u_2-v_2\\rvert\\), find \\(d((2,-3),(-1,4))\\).",
      "The sum of absolute coordinate differences is \\(3+7=10\\)."
    ]
  },
  "ba01a.abbott-s8-gamma-fourier.q01": {
    "source": [
      "실수 \\(s>0\\)에 대해 \\(\\Gamma(s)=\\int_0^\\infty t^{s-1}e^{-t}\\,dt\\)라 할 때 부분적분으로 얻는 관계는?",
      "\\(t^se^{-t}\\)의 양 끝 극한이 0이므로 \\(\\Gamma(s+1)=s\\Gamma(s)\\)이다.",
      "\\(\\Gamma(s+1)=\\Gamma(s)/s\\)",
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=(s+1)\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=s+\\Gamma(s)\\)"
    ],
    "en": [
      "For real \\(s>0\\), let \\(\\Gamma(s)=\\int_0^\\infty t^{s-1}e^{-t}\\,dt\\). Which identity follows by integration by parts?",
      "The boundary limits of \\(t^se^{-t}\\) vanish, yielding \\(\\Gamma(s+1)=s\\Gamma(s)\\).",
      "\\(\\Gamma(s+1)=\\Gamma(s)/s\\)",
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=(s+1)\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=s+\\Gamma(s)\\)"
    ]
  },
  "ba01a.abbott-s8-gamma-fourier.q02": {
    "source": [
      "감마함수의 값 \\(\\Gamma(5)/\\Gamma(3)\\)을 구하라.",
      "점화식을 두 번 적용하면 \\(4\\cdot3=12\\)이다."
    ],
    "en": [
      "Find \\(\\Gamma(5)/\\Gamma(3)\\).",
      "Two applications of the recurrence give \\(4\\cdot3=12\\)."
    ]
  },
  "ba01a.abbott-s8-gamma-fourier.q03": {
    "source": [
      "실수값 \\(2\\pi\\)-주기 홀함수 f가 \\([-\\pi,\\pi]\\)에서 리만 적분가능하면 모든 코사인 푸리에 계수는 0이다.",
      "짝함수인 코사인과 f의 곱은 홀함수이므로 대칭구간에서 적분이 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a real-valued odd \\(2\\pi\\)-periodic function f is Riemann-integrable on \\([-\\pi,\\pi]\\), all its cosine Fourier coefficients vanish.",
      "The product of f with an even cosine is odd, so its integral on the symmetric interval vanishes.",
      "True",
      "False"
    ]
  },
  "ba01a.apostol-s3-metric-balls.q01": {
    "source": [
      "거리공간 \\((X,d)\\)에서 열린 공 \\(B(a,r)\\) (\\(r>0\\))의 정의는?",
      "중심에서 거리가 반지름보다 엄격히 작은 점들의 집합이다.",
      "\\(\\{x:d(a,x)\\le r\\}\\)",
      "\\(\\{x:d(a,x)=r\\}\\)",
      "\\(\\{x:d(a,x)>r\\}\\)",
      "\\(\\{x:d(a,x)<r\\}\\)"
    ],
    "en": [
      "In a metric space \\((X,d)\\), what is the definition of the open ball \\(B(a,r)\\) (\\(r>0\\))?",
      "It consists of points whose distance from the center is strictly less than the radius.",
      "\\(\\{x:d(a,x)\\le r\\}\\)",
      "\\(\\{x:d(a,x)=r\\}\\)",
      "\\(\\{x:d(a,x)>r\\}\\)",
      "\\(\\{x:d(a,x)<r\\}\\)"
    ]
  },
  "ba01a.apostol-s3-metric-balls.q02": {
    "source": [
      "정수 전체에 이산거리(서로 다른 두 점의 거리는 1)를 주었다. 반지름 1인 열린 공 \\(B(4,1)\\)은?",
      "다른 점의 거리는 정확히 1이라 열린 공에 들어가지 않는다.",
      "\\(\\varnothing\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{3,4,5\\}\\)",
      "\\(\\{4\\}\\)"
    ],
    "en": [
      "Equip the integers with the discrete metric (distinct points have distance 1). What is \\(B(4,1)\\)?",
      "Every other point is exactly distance 1 away and is excluded.",
      "\\(\\varnothing\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{3,4,5\\}\\)",
      "\\(\\{4\\}\\)"
    ]
  },
  "ba01a.apostol-s3-metric-balls.q03": {
    "source": [
      "\\(\\mathbb R^2\\)의 유클리드 거리에서 \\((1,2)\\)와 \\((7,10)\\) 사이의 거리는?",
      "\\(\\sqrt{6^2+8^2}=10\\)이다."
    ],
    "en": [
      "What is the Euclidean distance between \\((1,2)\\) and \\((7,10)\\) in \\(\\mathbb R^2\\)?",
      "It is \\(\\sqrt{6^2+8^2}=10\\)."
    ]
  },
  "ba01a.apostol-s3-closure-boundary.q01": {
    "source": [
      "거리공간 X에서 집합 A의 폐포를 나타내는 것은?",
      "폐포의 점은 모든 열린 근방이 A와 만나는 점이다.",
      "A의 여집합",
      "A의 고립점만",
      "모든 열린 근방이 A와 만나는 점의 집합",
      "A의 내부"
    ],
    "en": [
      "In a metric space X, which describes the closure of A?",
      "A point belongs to the closure exactly when every open neighborhood meets A.",
      "The complement of A",
      "Only isolated points of A",
      "Points whose every open neighborhood meets A",
      "The interior of A"
    ]
  },
  "ba01a.apostol-s3-closure-boundary.q02": {
    "source": [
      "부분공간 \\(X=[0,2]\\)에서 \\(A=[0,1)\\)의 상대 경계는?",
      "0은 X에서 A의 내부점이다. 상대 폐포는 \\([0,1]\\)이고 상대 내부는 A이므로 경계는 1뿐이다.",
      "\\(\\{0,1\\}\\)",
      "\\([0,1]\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{0\\}\\)"
    ],
    "en": [
      "In the subspace \\(X=[0,2]\\), what is the relative boundary of \\(A=[0,1)\\)?",
      "Zero is interior relative to X. The relative closure is \\([0,1]\\) and relative interior is A, leaving only 1.",
      "\\(\\{0,1\\}\\)",
      "\\([0,1]\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{0\\}\\)"
    ]
  },
  "ba01a.apostol-s3-closure-boundary.q03": {
    "source": [
      "실수에서 \\(A=\\{2,3,8\\}\\cup(4,6)\\)의 고립점 개수는?",
      "2, 3, 8만 각각 A의 다른 점을 피하는 근방을 갖는다."
    ],
    "en": [
      "How many isolated points does \\(A=\\{2,3,8\\}\\cup(4,6)\\) have in the real line?",
      "Only 2, 3, and 8 have neighborhoods avoiding all other points of A."
    ]
  },
  "ba01a.apostol-s3-compact-metric.q01": {
    "source": [
      "거리공간에서 옹골집합 K의 닫힌 부분집합 F는 어떤 성질을 갖는가?",
      "F의 열린 덮개에 K에서의 여집합을 추가하여 유한 부분덮개를 얻는다.",
      "반드시 열린집합이다",
      "옹골이다",
      "반드시 연결이다",
      "반드시 유한이다"
    ],
    "en": [
      "In a metric space, what property does a closed subset F of a compact set K have?",
      "Add the relative complement to an open cover of F and take a finite subcover of K.",
      "It must be open",
      "It is compact",
      "It must be connected",
      "It must be finite"
    ]
  },
  "ba01a.apostol-s3-compact-metric.q02": {
    "source": [
      "이산거리의 집합 \\(X=\\{1,2,3,4,5,6\\}\\)을 반지름 \\(1/2\\)인 열린 공들로 덮는 최소 공의 수는?",
      "각 공은 중심 하나만 포함하므로 6개가 필요하다."
    ],
    "en": [
      "What is the minimum number of open balls of radius \\(1/2\\) needed to cover the discrete metric space \\(X=\\{1,2,3,4,5,6\\}\\)?",
      "Each ball contains only its center, so six are needed."
    ]
  },
  "ba01a.apostol-s3-compact-metric.q03": {
    "source": [
      "모든 거리공간에서 닫히고 유계인 부분집합은 옹골이다.",
      "무한 이산거리공간 전체는 닫히고 유계이나 한 점 집합들의 덮개에 유한 부분덮개가 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "In every metric space, every closed bounded subset is compact.",
      "An infinite discrete metric space is closed and bounded in itself, but its singleton cover has no finite subcover.",
      "True",
      "False"
    ]
  },
  "ba01a.apostol-s6-total-variation.q01": {
    "source": [
      "실수값 함수 f의 \\([a,b]\\) 위 전변동은 무엇의 상한인가?",
      "모든 분할에 대해 연속한 분할점에서의 함수값 차의 절댓값을 합한다.",
      "\\(\\sum_i f(x_i)\\)",
      "\\(\\sum_i\\lvert f(x_i)-f(x_{i-1})\\rvert\\)",
      "\\(\\sum_i(f(x_i)-f(x_{i-1}))\\)",
      "\\(\\sum_i\\lvert x_i-x_{i-1}\\rvert\\)"
    ],
    "en": [
      "For a real-valued function f on \\([a,b]\\), the total variation is the supremum of what?",
      "Sum the absolute increments over all partitions.",
      "\\(\\sum_i f(x_i)\\)",
      "\\(\\sum_i\\lvert f(x_i)-f(x_{i-1})\\rvert\\)",
      "\\(\\sum_i(f(x_i)-f(x_{i-1}))\\)",
      "\\(\\sum_i\\lvert x_i-x_{i-1}\\rvert\\)"
    ]
  },
  "ba01a.apostol-s6-total-variation.q02": {
    "source": [
      "실수값 f가 \\([a,b]\\)에서 단조감소할 때 전변동은?",
      "각 증분의 부호가 일정하므로 절댓값 합은 망원합이다.",
      "\\(f(a)-f(b)\\)",
      "\\(b-a\\)",
      "\\(f(b)-f(a)\\)",
      "\\(f(a)+f(b)\\)"
    ],
    "en": [
      "What is the total variation of a nonincreasing real-valued f on \\([a,b]\\)?",
      "The increments have one sign, so their absolute values telescope.",
      "\\(f(a)-f(b)\\)",
      "\\(b-a\\)",
      "\\(f(b)-f(a)\\)",
      "\\(f(a)+f(b)\\)"
    ]
  },
  "ba01a.apostol-s6-total-variation.q03": {
    "source": [
      "\\(f(x)=\\lvert x-2\\rvert\\)의 \\([0,5]\\) 위 전변동을 구하라.",
      "2까지 2만큼 감소하고 이후 3만큼 증가한다."
    ],
    "en": [
      "Find the total variation of \\(f(x)=\\lvert x-2\\rvert\\) on \\([0,5]\\).",
      "It decreases by 2 and then increases by 3."
    ]
  },
  "ba01a.apostol-s6-jordan-decomposition.q01": {
    "source": [
      "닫힌 유한 구간의 실수값 유계변동함수에 대한 조르당 분해는?",
      "유계변동함수는 두 단조증가(비감소) 함수의 차로 표현된다.",
      "두 연속함수의 합",
      "항상 미분가능",
      "두 비감소 함수의 차",
      "두 상수함수의 곱"
    ],
    "en": [
      "What does Jordan decomposition say about a real-valued function of bounded variation on a finite closed interval?",
      "A function of bounded variation is a difference of two nondecreasing functions.",
      "Sum of two continuous functions",
      "Always differentiable",
      "Difference of two nondecreasing functions",
      "Product of two constant functions"
    ]
  },
  "ba01a.apostol-s6-jordan-decomposition.q02": {
    "source": [
      "유계변동이 연속성을 보장하지 않는다는 반례는? 모든 함수의 정의역은 \\([0,1]\\)이다.",
      "계단함수는 단조이고 점프 불연속을 가진다.",
      "\\(x^2\\)",
      "\\(\\mathbf1_{[1/2,1]}(x)\\)",
      "\\(\\lvert x-1/2\\rvert\\)",
      "\\(\\sin x\\)"
    ],
    "en": [
      "Which example shows that bounded variation need not imply continuity? All functions have domain \\([0,1]\\).",
      "The step function is monotone and has a jump discontinuity.",
      "\\(x^2\\)",
      "\\(\\mathbf1_{[1/2,1]}(x)\\)",
      "\\(\\lvert x-1/2\\rvert\\)",
      "\\(\\sin x\\)"
    ]
  },
  "ba01a.apostol-s6-jordan-decomposition.q03": {
    "source": [
      "분할점 \\(0,1,2,3\\)에서 값이 각각 \\(1,4,-2,0\\)이며 각 사이에서 선형인 함수의 전변동은?",
      "각 선형 조각은 단조이므로 \\(3+6+2=11\\)이다."
    ],
    "en": [
      "Find the total variation of the piecewise linear function with values \\(1,4,-2,0\\) at \\(0,1,2,3\\), respectively.",
      "Each linear piece is monotone, giving \\(3+6+2=11\\)."
    ]
  },
  "ba01a.apostol-s6-rectifiable-paths.q01": {
    "source": [
      "유클리드 공간의 \\(C^1\\) 경로 \\(\\gamma:[a,b]\\to\\mathbb R^m\\)의 길이 공식은?",
      "분할에 따른 현 길이의 상한은 속력의 적분과 같다.",
      "\\(\\int_a^b\\lVert\\gamma'(t)\\rVert^2\\,dt\\)",
      "\\(\\int_a^b\\lVert\\gamma'(t)\\rVert\\,dt\\)",
      "\\(\\int_a^b\\lVert\\gamma(t)\\rVert\\,dt\\)",
      "\\(\\lVert\\gamma(b)-\\gamma(a)\\rVert\\)"
    ],
    "en": [
      "What is the length formula for a \\(C^1\\) path \\(\\gamma:[a,b]\\to\\mathbb R^m\\) in Euclidean space?",
      "The supremum of polygonal lengths equals the integral of speed.",
      "\\(\\int_a^b\\lVert\\gamma'(t)\\rVert^2\\,dt\\)",
      "\\(\\int_a^b\\lVert\\gamma'(t)\\rVert\\,dt\\)",
      "\\(\\int_a^b\\lVert\\gamma(t)\\rVert\\,dt\\)",
      "\\(\\lVert\\gamma(b)-\\gamma(a)\\rVert\\)"
    ]
  },
  "ba01a.apostol-s6-rectifiable-paths.q02": {
    "source": [
      "유클리드 평면에서 \\((0,0)\\)에서 \\((3,4)\\)로, 다시 \\((3,8)\\)로 직선 이동한 경로의 길이는?",
      "두 선분 길이 \\(5+4=9\\)이다."
    ],
    "en": [
      "What is the length of the piecewise straight path in the Euclidean plane from \\((0,0)\\) to \\((3,4)\\) and then to \\((3,8)\\)?",
      "The segment lengths sum to \\(5+4=9\\)."
    ]
  },
  "ba01a.apostol-s6-rectifiable-paths.q03": {
    "source": [
      "유계변동인 실수값 연속함수 f의 그래프 경로 \\(t\\mapsto(t,f(t))\\)는 유한 닫힌구간에서 정류가능하다.",
      "현 길이 합은 구간 길이와 f의 전변동의 합 이하이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The graph path \\(t\\mapsto(t,f(t))\\) of a continuous real-valued function of bounded variation on a finite closed interval is rectifiable.",
      "Each polygonal length is bounded by the interval length plus the total variation of f.",
      "True",
      "False"
    ]
  },
  "ba01a.apostol-s13-implicit-function.q01": {
    "source": [
      "\\(F:\\mathbb R^2\\to\\mathbb R\\)가 \\((a,b)\\) 근방에서 \\(C^1\\)이고 \\(F(a,b)=0\\)이다. y를 x의 \\(C^1\\) 함수로 국소적으로 풀 수 있게 하는 충분조건은?",
      "음함수정리는 종속변수에 대한 편미분이 0이 아니면 적용된다.",
      "\\(F_y(a,b)\\ne0\\)",
      "\\(F_x(a,b)=0\\)",
      "\\(F_y(a,b)=0\\)",
      "\\(F(a,b)=1\\)"
    ],
    "en": [
      "Let \\(F:\\mathbb R^2\\to\\mathbb R\\) be \\(C^1\\) near \\((a,b)\\) with \\(F(a,b)=0\\). Which condition suffices to solve locally for y as a \\(C^1\\) function of x?",
      "The implicit function theorem requires a nonzero partial derivative with respect to the dependent variable.",
      "\\(F_y(a,b)\\ne0\\)",
      "\\(F_x(a,b)=0\\)",
      "\\(F_y(a,b)=0\\)",
      "\\(F(a,b)=1\\)"
    ]
  },
  "ba01a.apostol-s13-implicit-function.q02": {
    "source": [
      "\\(x^2+2y^2=9\\)를 \\((1,2)\\) 근방에서 \\(y=g(x)\\)로 나타낸다. 미분 공식은?",
      "연쇄법칙으로 \\(2x+4g(x)g'(x)=0\\)이다.",
      "\\(g'(x)=-2g(x)/x\\)",
      "\\(g'(x)=-x/g(x)\\)",
      "\\(g'(x)=-x/(2g(x))\\)",
      "\\(g'(x)=x/(2g(x))\\)"
    ],
    "en": [
      "Write \\(x^2+2y^2=9\\) locally near \\((1,2)\\) as \\(y=g(x)\\). What is the derivative formula?",
      "The chain rule gives \\(2x+4g(x)g'(x)=0\\).",
      "\\(g'(x)=-2g(x)/x\\)",
      "\\(g'(x)=-x/g(x)\\)",
      "\\(g'(x)=-x/(2g(x))\\)",
      "\\(g'(x)=x/(2g(x))\\)"
    ]
  },
  "ba01a.apostol-s13-implicit-function.q03": {
    "source": [
      "\\(x^2+xy+y=0\\)의 \\((1,-1/2)\\) 근방에서 \\(y=g(x)\\)일 때 \\(g'(1)\\)은?",
      "\\(g'=-(2x+y)/(x+1)\\)에 대입하면 \\(-3/4\\)이다."
    ],
    "en": [
      "For \\(x^2+xy+y=0\\), write \\(y=g(x)\\) near \\((1,-1/2)\\). Find \\(g'(1)\\).",
      "Substitution into \\(g'=-(2x+y)/(x+1)\\) gives \\(-3/4\\)."
    ]
  },
  "ba01a.apostol-s13-unconstrained-extrema.q01": {
    "source": [
      "열린집합 \\(U\\subset\\mathbb R^n\\)에서 미분가능한 실수값 f가 내부점 p에서 국소 극값을 가지면?",
      "모든 좌표방향의 일변수 제한 함수가 극값을 가지므로 기울기가 0이다.",
      "헤세 행렬이 양의 정부호",
      "\\(\\nabla f(p)=0\\)",
      "\\(f(p)=0\\)",
      "f가 상수"
    ],
    "en": [
      "If a differentiable real-valued f on an open set \\(U\\subset\\mathbb R^n\\) has a local extremum at p, what follows?",
      "Each coordinate restriction has an extremum, so the gradient vanishes.",
      "The Hessian is positive definite",
      "\\(\\nabla f(p)=0\\)",
      "\\(f(p)=0\\)",
      "f is constant"
    ]
  },
  "ba01a.apostol-s13-unconstrained-extrema.q02": {
    "source": [
      "원점이 정지점이지만 국소 극값이 아닌 실수값 함수는? 정의역은 \\(\\mathbb R^2\\)이다.",
      "두 좌표축에서 부호가 반대이고 원점에서 기울기는 0이다.",
      "\\(-x^2-y^2\\)",
      "\\(x^4+y^4\\)",
      "\\(x^2+3y^2\\)",
      "\\(x^2-3y^2\\)"
    ],
    "en": [
      "Which real-valued function on \\(\\mathbb R^2\\) has a stationary point at the origin that is not a local extremum?",
      "The signs on the two coordinate axes are opposite, and the gradient at the origin is zero.",
      "\\(-x^2-y^2\\)",
      "\\(x^4+y^4\\)",
      "\\(x^2+3y^2\\)",
      "\\(x^2-3y^2\\)"
    ]
  },
  "ba01a.apostol-s13-unconstrained-extrema.q03": {
    "source": [
      "\\(f(x,y)=2x^2+y^2-8x+6y\\)의 유일한 최소점 좌표를 구하라.",
      "완전제곱으로 \\(2(x-2)^2+(y+3)^2-17\\)이다."
    ],
    "en": [
      "Find the coordinates of the unique minimizer of \\(f(x,y)=2x^2+y^2-8x+6y\\).",
      "Completing squares yields \\(2(x-2)^2+(y+3)^2-17\\)."
    ]
  },
  "ba01a.apostol-s13-constrained-extrema.q01": {
    "source": [
      "제약 \\(x^2+y^2=1\\) 위에서 \\(f=3x+4y\\)의 최대값은?",
      "코시–슈바르츠 부등식의 상계 5는 \\((3/5,4/5)\\)에서 달성된다.",
      "\\(4\\)",
      "\\(7\\)",
      "\\(5\\)",
      "\\(25\\)"
    ],
    "en": [
      "What is the maximum of \\(f=3x+4y\\) subject to \\(x^2+y^2=1\\)?",
      "Cauchy–Schwarz bounds f by 5, attained at \\((3/5,4/5)\\).",
      "\\(4\\)",
      "\\(7\\)",
      "\\(5\\)",
      "\\(25\\)"
    ]
  },
  "ba01a.apostol-s13-constrained-extrema.q02": {
    "source": [
      "제약 \\(x+y=6\\) 위에서 \\(x^2+y^2\\)의 최소값은?",
      "\\(x=y=3\\)에서 최소이고 값은 18이다."
    ],
    "en": [
      "Find the minimum of \\(x^2+y^2\\) subject to \\(x+y=6\\).",
      "The minimum occurs at \\(x=y=3\\) and equals 18."
    ]
  },
  "ba01a.apostol-s13-constrained-extrema.q03": {
    "source": [
      "미분가능한 목적함수 f와 제약함수 g에 대해 \\(g(p)=0\\), \\(\\nabla g(p)\\ne0\\)이고 g가 p 근방에서 \\(C^1\\)이면 제약집합 위의 국소 극값 p에서 \\(\\nabla f(p)=\\lambda\\nabla g(p)\\)인 실수 \\(\\lambda\\)가 존재한다.",
      "정칙 제약의 접공간은 g의 기울기에 수직이고 f의 미분은 그 접공간에서 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let f be differentiable and g be \\(C^1\\) near p, with \\(g(p)=0\\) and \\(\\nabla g(p)\\ne0\\). At a local extremum p of f on the constraint set there exists real \\(\\lambda\\) such that \\(\\nabla f(p)=\\lambda\\nabla g(p)\\).",
      "The tangent space of the regular constraint is orthogonal to the gradient of g, and the differential of f vanishes there.",
      "True",
      "False"
    ]
  },
  "ba01a.apostol-s15-measurable-sets.q01": {
    "source": [
      "평면의 르벡측도에서 직사각형 \\([a,b]\\times[c,d]\\) (\\(a<b,c<d\\))의 측도는?",
      "두 변의 길이를 곱한다.",
      "\\((b-a)+(d-c)\\)",
      "\\(0\\)",
      "\\(bd\\)",
      "\\((b-a)(d-c)\\)"
    ],
    "en": [
      "In planar Lebesgue measure, what is the measure of \\([a,b]\\times[c,d]\\) (\\(a<b,c<d\\))?",
      "Multiply the two side lengths.",
      "\\((b-a)+(d-c)\\)",
      "\\(0\\)",
      "\\(bd\\)",
      "\\((b-a)(d-c)\\)"
    ]
  },
  "ba01a.apostol-s15-measurable-sets.q02": {
    "source": [
      "\\(\\mathbb R^2\\)에서 가산 개의 점으로 이루어진 집합의 르벡측도는?",
      "한 점의 측도가 0이고 가산 준가법성을 적용한다.",
      "점 개수와 같다",
      "항상 양수",
      "\\(0\\)",
      "항상 무한대"
    ],
    "en": [
      "What is the Lebesgue measure of a countable set of points in \\(\\mathbb R^2\\)?",
      "Singletons have measure zero, and countable subadditivity applies.",
      "Equals the number of points",
      "Always positive",
      "\\(0\\)",
      "Always infinite"
    ]
  },
  "ba01a.apostol-s15-measurable-sets.q03": {
    "source": [
      "\\(E=([0,3]\\times[0,2])\\setminus([1,2]\\times[0,1])\\)의 평면 르벡측도는?",
      "큰 직사각형에서 작은 직사각형의 넓이를 빼면 \\(6-1=5\\)이다."
    ],
    "en": [
      "Find the planar Lebesgue measure of \\(E=([0,3]\\times[0,2])\\setminus([1,2]\\times[0,1])\\).",
      "Subtract the smaller rectangle's area from the larger: \\(6-1=5\\)."
    ]
  },
  "ba01a.apostol-s15-tonelli-fubini.q01": {
    "source": [
      "\\(f:\\mathbb R^2\\to[0,\\infty]\\)가 Borel 가측일 때 Tonelli 정리가 보장하는 것은?",
      "비음수 함수는 적분이 무한일 수 있어도 두 반복적분과 이중 르벡적분이 같다.",
      "f가 연속",
      "적분이 반드시 유한",
      "반복적분 순서를 바꾸어도 값이 같다",
      "f가 유계"
    ],
    "en": [
      "For Borel measurable \\(f:\\mathbb R^2\\to[0,\\infty]\\), what does Tonelli's theorem guarantee?",
      "For a nonnegative function, both iterated integrals equal the double Lebesgue integral, even if infinite.",
      "f is continuous",
      "The integral is necessarily finite",
      "Both integration orders yield the same value",
      "f is bounded"
    ]
  },
  "ba01a.apostol-s15-tonelli-fubini.q02": {
    "source": [
      "\\(f(x,y)=e^{-2x-3y}\\)를 \\((0,\\infty)^2\\) 위에서 르벡적분한 값은?",
      "Tonelli와 변수분리로 \\((1/2)(1/3)=1/6\\)이다.",
      "\\(1/5\\)",
      "\\(6\\)",
      "\\(5/6\\)",
      "\\(1/6\\)"
    ],
    "en": [
      "What is the Lebesgue integral of \\(f(x,y)=e^{-2x-3y}\\) over \\((0,\\infty)^2\\)?",
      "Tonelli and separation of variables give \\((1/2)(1/3)=1/6\\).",
      "\\(1/5\\)",
      "\\(6\\)",
      "\\(5/6\\)",
      "\\(1/6\\)"
    ]
  },
  "ba01a.apostol-s15-tonelli-fubini.q03": {
    "source": [
      "\\([0,2]\\times[0,3]\\)에서 \\(f(x,y)=xy\\)의 이중 르벡적분값은?",
      "연속함수이므로 Fubini로 \\(2\\cdot(9/2)=9\\)이다."
    ],
    "en": [
      "Find the double Lebesgue integral of \\(f(x,y)=xy\\) over \\([0,2]\\times[0,3]\\).",
      "By Fubini for the continuous function, the value is \\(2\\cdot(9/2)=9\\)."
    ]
  },
  "ba01a.apostol-s15-transformation-convergence.q01": {
    "source": [
      "가역 선형변환 \\(A:\\mathbb R^2\\to\\mathbb R^2\\)와 르벡 가측집합 E에 대해 \\(m(AE)\\)는?",
      "변수변환에서 야코비안의 절댓값이 면적 배율이다.",
      "\\(\\det A\\,m(E)\\)",
      "\\(m(E)\\) 항상",
      "\\(m(E)/\\lvert\\det A\\rvert\\)",
      "\\(\\lvert\\det A\\rvert m(E)\\)"
    ],
    "en": [
      "For an invertible linear map \\(A:\\mathbb R^2\\to\\mathbb R^2\\) and Lebesgue measurable E, what is \\(m(AE)\\)?",
      "The absolute Jacobian determinant is the area scaling factor.",
      "\\(\\det A\\,m(E)\\)",
      "Always \\(m(E)\\)",
      "\\(m(E)/\\lvert\\det A\\rvert\\)",
      "\\(\\lvert\\det A\\rvert m(E)\\)"
    ]
  },
  "ba01a.apostol-s15-transformation-convergence.q02": {
    "source": [
      "선형변환 \\(T(x,y)=(2x+y,3y)\\)에 의한 단위정사각형의 상의 르벡측도는?",
      "삼각행렬의 행렬식은 \\(2\\cdot3=6\\)이다."
    ],
    "en": [
      "Find the Lebesgue measure of the image of the unit square under \\(T(x,y)=(2x+y,3y)\\).",
      "The triangular matrix has determinant \\(2\\cdot3=6\\)."
    ]
  },
  "ba01a.apostol-s15-transformation-convergence.q03": {
    "source": [
      "평면의 르벡적분에서 각 \\(f_n\\)이 적분가능하고 점별로 0에 수렴하기만 하면 적분도 반드시 0에 수렴한다.",
      "\\(f_n=\\mathbf1_{[n,n+1)\\times[0,1]}\\)은 점별로 0에 수렴하지만 각 적분은 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For planar Lebesgue integration, if each \\(f_n\\) is integrable and \\(f_n\\) converges pointwise to zero, its integral must converge to zero.",
      "\\(f_n=\\mathbf1_{[n,n+1)\\times[0,1]}\\) converges pointwise to zero but every integral equals 1.",
      "True",
      "False"
    ]
  },
  "ba01a.apostol-s16-cauchy-theorem.q01": {
    "source": [
      "f가 단순연결 열린집합 U에서 정칙이고 \\(\\gamma\\)가 U 안의 조각별 \\(C^1\\) 닫힌 경로일 때 적분값은?",
      "코시 정리에 의해 닫힌 경로 적분은 0이다.",
      "\\(f(0)\\)",
      "경로 길이",
      "\\(2\\pi i\\)",
      "\\(0\\)"
    ],
    "en": [
      "If f is holomorphic on a simply connected open set U and \\(\\gamma\\) is a closed piecewise \\(C^1\\) path in U, what is its contour integral?",
      "Cauchy's theorem gives zero on every such closed path.",
      "\\(f(0)\\)",
      "The path length",
      "\\(2\\pi i\\)",
      "\\(0\\)"
    ]
  },
  "ba01a.apostol-s16-cauchy-theorem.q02": {
    "source": [
      "반시계 방향 원 \\(\\lvert z\\rvert=2\\)를 따라 \\(1/(z-3)\\)을 적분하면?",
      "특이점 3은 원 밖에 있어 원판 근방에서 정칙이다.",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "\\(6\\pi i\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the integral of \\(1/(z-3)\\) along the counterclockwise circle \\(\\lvert z\\rvert=2\\)?",
      "The singularity 3 lies outside the circle, so the function is holomorphic near the closed disk.",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "\\(6\\pi i\\)",
      "\\(0\\)"
    ]
  },
  "ba01a.apostol-s16-cauchy-theorem.q03": {
    "source": [
      "반시계 방향 단위원을 세 번 도는 경로의 원점에 대한 감김수는?",
      "반시계 방향 한 바퀴당 감김수가 1 증가한다."
    ],
    "en": [
      "What is the winding number about zero of a path traversing the unit circle three times counterclockwise?",
      "Each counterclockwise turn adds one to the winding number."
    ]
  },
  "ba01a.apostol-s16-residues.q01": {
    "source": [
      "고립 특이점 a에서 로랑급수의 어느 계수가 유수인가?",
      "유수는 \\((z-a)^{-1}\\) 항의 계수이다.",
      "\\(c_1\\)",
      "\\(c_0\\)",
      "\\(c_{-1}\\)",
      "\\(c_{-2}\\)"
    ],
    "en": [
      "Which Laurent-series coefficient is the residue at an isolated singularity a?",
      "The residue is the coefficient of \\((z-a)^{-1}\\).",
      "\\(c_1\\)",
      "\\(c_0\\)",
      "\\(c_{-1}\\)",
      "\\(c_{-2}\\)"
    ]
  },
  "ba01a.apostol-s16-residues.q02": {
    "source": [
      "\\(f(z)=e^{2z}/z^3\\)의 원점 유수는?",
      "지수급수의 \\(z^2\\) 계수는 \\(2^2/2!=2\\)이다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the residue of \\(f(z)=e^{2z}/z^3\\) at zero?",
      "The coefficient of \\(z^2\\) in the exponential series is \\(2^2/2!=2\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)",
      "\\(4\\)"
    ]
  },
  "ba01a.apostol-s16-residues.q03": {
    "source": [
      "\\(f(z)=(3z+1)/(z-2)\\)의 z=2에서 유수를 구하라.",
      "분자에 2를 대입하면 7이다."
    ],
    "en": [
      "Find the residue of \\(f(z)=(3z+1)/(z-2)\\) at z=2.",
      "Evaluate the numerator at 2 to obtain 7."
    ]
  },
  "ba01a.apostol-s16-contour-evaluation.q01": {
    "source": [
      "반시계 방향 원 \\(\\lvert z\\rvert=3\\) 위에서 \\(\\oint (z+1)/(z-1)\\,dz\\)의 값은?",
      "내부 단순극 1의 유수가 2이므로 유수정리를 적용하면 된다.",
      "\\(-4\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(4\\pi i\\)",
      "\\(0\\)"
    ],
    "en": [
      "Evaluate \\(\\oint (z+1)/(z-1)\\,dz\\) on the counterclockwise circle \\(\\lvert z\\rvert=3\\).",
      "The interior simple pole at 1 has residue 2; apply the residue theorem.",
      "\\(-4\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(4\\pi i\\)",
      "\\(0\\)"
    ]
  },
  "ba01a.apostol-s16-contour-evaluation.q02": {
    "source": [
      "반시계 방향 원 \\(\\gamma:\\lvert z\\rvert=4\\)에 대해 \\((2\\pi i)^{-1}\\oint_\\gamma (2/z+5/(z-3))\\,dz\\)의 값은?",
      "두 극 모두 내부에 있으므로 유수의 합 \\(2+5=7\\)이다."
    ],
    "en": [
      "For the counterclockwise circle \\(\\gamma:\\lvert z\\rvert=4\\), evaluate \\((2\\pi i)^{-1}\\oint_\\gamma (2/z+5/(z-3))\\,dz\\).",
      "Both poles lie inside, so the residue sum is \\(2+5=7\\)."
    ]
  },
  "ba01a.apostol-s16-contour-evaluation.q03": {
    "source": [
      "고립 특이점의 유수가 0이면 그 특이점은 반드시 제거가능하다.",
      "\\(1/z^2\\)는 원점에서 유수가 0이지만 2차 극을 가진다.",
      "참",
      "거짓"
    ],
    "en": [
      "An isolated singularity with residue zero must be removable.",
      "\\(1/z^2\\) has residue zero at the origin but a pole of order two.",
      "True",
      "False"
    ]
  },
  "ba01a.bartle-sherbert-s4-epsilon-delta.q01": {
    "source": [
      "\\(c\\)가 \\(A\\subset\\mathbb R\\)의 집적점일 때 \\(\\lim_{x\\to c,\\ x\\in A}f(x)=L\\)의 정의에서 \\(\\delta\\)는 무엇에 의존해 선택할 수 있는가?",
      "각 양의 오차 \\(\\varepsilon\\)에 대해 모든 충분히 가까운 x에 공통인 \\(\\delta\\)를 선택한다.",
      "\\(f(c)\\)만",
      "반드시 1",
      "각 x마다 별도 선택",
      "\\(\\varepsilon\\)"
    ],
    "en": [
      "If \\(c\\) is an accumulation point of \\(A\\subset\\mathbb R\\), on what may \\(\\delta\\) depend in the definition of \\(\\lim_{x\\to c,\\ x\\in A}f(x)=L\\)?",
      "For each positive tolerance \\(\\varepsilon\\), choose a single \\(\\delta\\) valid for all sufficiently close x.",
      "Only \\(f(c)\\)",
      "Must equal 1",
      "Each individual x",
      "\\(\\varepsilon\\)"
    ]
  },
  "ba01a.bartle-sherbert-s4-epsilon-delta.q02": {
    "source": [
      "\\(f(x)=7x-2\\)이고 \\(c=3\\)이다. \\(0<\\lvert x-3\\rvert<\\delta\\)이면 \\(\\lvert f(x)-19\\rvert<\\varepsilon\\)을 보장하는 선택은?",
      "오차가 \\(7\\lvert x-3\\rvert\\)이므로 \\(\\varepsilon/7\\)을 택한다.",
      "\\(7\\varepsilon\\)",
      "\\(\\varepsilon/2\\)",
      "\\(\\varepsilon\\)",
      "\\(\\varepsilon/7\\)"
    ],
    "en": [
      "Let \\(f(x)=7x-2\\) and \\(c=3\\). Which choice ensures \\(\\lvert f(x)-19\\rvert<\\varepsilon\\) whenever \\(0<\\lvert x-3\\rvert<\\delta\\)?",
      "The error is \\(7\\lvert x-3\\rvert\\), so choose \\(\\varepsilon/7\\).",
      "\\(7\\varepsilon\\)",
      "\\(\\varepsilon/2\\)",
      "\\(\\varepsilon\\)",
      "\\(\\varepsilon/7\\)"
    ]
  },
  "ba01a.bartle-sherbert-s4-epsilon-delta.q03": {
    "source": [
      "\\(\\lim_{x\\to2}(x^2+3x-4)\\)를 구하라.",
      "다항식의 연속성으로 \\(4+6-4=6\\)이다."
    ],
    "en": [
      "Find \\(\\lim_{x\\to2}(x^2+3x-4)\\).",
      "Continuity of polynomials gives \\(4+6-4=6\\)."
    ]
  },
  "ba01a.bartle-sherbert-s4-sequential-limits.q01": {
    "source": [
      "실수 함수 f의 c에서 유한한 극한 L을 판정하는 수열 조건은? c는 정의역의 집적점이다.",
      "정의역 안의 c와 다른 점들로 이루어진 c에 수렴하는 모든 수열에 대해 함수값이 L에 수렴해야 한다.",
      "함수값 수열이 유계이면 충분",
      "모든 그러한 수열에 대해 성립",
      "상수수열만 확인",
      "그러한 수열 하나에 대해 성립"
    ],
    "en": [
      "What sequential criterion characterizes a finite limit L of a real function f at an accumulation point c of its domain?",
      "For every sequence of domain points distinct from c converging to c, the function values must converge to L.",
      "Bounded function values suffice",
      "Holds for every such sequence",
      "Check only constant sequences",
      "Holds for one such sequence"
    ]
  },
  "ba01a.bartle-sherbert-s4-sequential-limits.q02": {
    "source": [
      "\\(f(x)=\\sin(1/x)\\) (\\(x\\ne0\\))의 0에서 극한이 없음을 보이는 방법은?",
      "역수가 각각 \\(2\\pi n+\\pi/2\\)와 \\(2\\pi n+3\\pi/2\\)인 두 수열의 함수값은 1과 -1이다.",
      "양의 점만 하나 확인",
      "함수값 극한이 다른 두 수열을 구성",
      "f가 유계임을 증명",
      "f(0)을 0으로 정의"
    ],
    "en": [
      "Which method proves that \\(f(x)=\\sin(1/x)\\) (\\(x\\ne0\\)) has no limit at zero?",
      "The reciprocals of \\(2\\pi n+\\pi/2\\) and \\(2\\pi n+3\\pi/2\\) give function values 1 and -1.",
      "Check just one positive point",
      "Construct two sequences with different function-value limits",
      "Prove f is bounded",
      "Define f(0) to be zero"
    ]
  },
  "ba01a.bartle-sherbert-s4-sequential-limits.q03": {
    "source": [
      "\\(\\lim_{x\\to4}(x^2-16)/(x-4)\\)를 구하라.",
      "\\(x\\ne4\\)이면 식은 \\(x+4\\)이므로 극한은 8이다."
    ],
    "en": [
      "Find \\(\\lim_{x\\to4}(x^2-16)/(x-4)\\).",
      "For \\(x\\ne4\\) the expression equals \\(x+4\\), giving limit 8."
    ]
  },
  "ba01a.bartle-sherbert-s4-one-sided-infinite.q01": {
    "source": [
      "\\(f(x)=1/(x-3)\\)의 \\(x\\to3^-\\)에서 확장실수 극한은?",
      "분모는 음수이며 0에 가까워지므로 함수값은 음의 무한대로 간다.",
      "\\(0\\)",
      "\\(3\\)",
      "\\(-\\infty\\)",
      "\\(+\\infty\\)"
    ],
    "en": [
      "What is the extended-real limit of \\(f(x)=1/(x-3)\\) as \\(x\\to3^-\\)?",
      "The denominator approaches zero through negative values, so the function tends to negative infinity.",
      "\\(0\\)",
      "\\(3\\)",
      "\\(-\\infty\\)",
      "\\(+\\infty\\)"
    ]
  },
  "ba01a.bartle-sherbert-s4-one-sided-infinite.q02": {
    "source": [
      "\\(\\lim_{x\\to+\\infty}(5x^2-1)/(2x^2+7)\\)를 구하라.",
      "분자와 분모를 \\(x^2\\)로 나누면 \\(5/2\\)이다."
    ],
    "en": [
      "Find \\(\\lim_{x\\to+\\infty}(5x^2-1)/(2x^2+7)\\).",
      "Divide numerator and denominator by \\(x^2\\) to obtain \\(5/2\\)."
    ]
  },
  "ba01a.bartle-sherbert-s4-one-sided-infinite.q03": {
    "source": [
      "실수 함수의 c에서 오른쪽 극한이 2이고 왼쪽 극한이 5라면 c에서 함수값을 적절히 정하여 양쪽 극한을 존재하게 할 수 있다.",
      "삭제근방에서의 함수값만 극한을 결정한다. 서로 다른 좌우 극한을 바꿀 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a real function has right-hand limit 2 and left-hand limit 5 at c, one can make the two-sided limit exist by choosing a suitable value at c.",
      "Only values in a punctured neighborhood determine the limit; changing the value at c cannot reconcile unequal one-sided limits.",
      "True",
      "False"
    ]
  },
  "ba01a.bartle-sherbert-s10-gauge-partitions.q01": {
    "source": [
      "닫힌구간 \\([a,b]\\)의 태그 분할 \\((I_i,t_i)\\)가 양의 게이지 \\(\\delta\\)에 대해 세밀하다는 조건은?",
      "각 분할구간은 태그 중심의 열린 게이지 근방에 포함된다.",
      "\\(\\delta(t_i)=0\\)",
      "\\(t_i\\notin I_i\\)",
      "\\(I_i\\subset(t_i-\\delta(t_i),t_i+\\delta(t_i))\\)",
      "\\(I_i=[a,b]\\) 항상"
    ],
    "en": [
      "What condition makes a tagged partition \\((I_i,t_i)\\) of \\([a,b]\\) fine for a positive gauge \\(\\delta\\)?",
      "Each partition interval is contained in the open gauge neighborhood centered at its tag.",
      "\\(\\delta(t_i)=0\\)",
      "\\(t_i\\notin I_i\\)",
      "\\(I_i\\subset(t_i-\\delta(t_i),t_i+\\delta(t_i))\\)",
      "Always \\(I_i=[a,b]\\)"
    ]
  },
  "ba01a.bartle-sherbert-s10-gauge-partitions.q02": {
    "source": [
      "유한 닫힌구간의 모든 양의 게이지에 대해 세밀한 태그 분할의 존재를 보장하는 결과는?",
      "쿠쟁 보조정리는 양의 게이지에 대해 유한한 세밀한 태그 분할을 보장한다.",
      "쿠쟁 보조정리",
      "중간값정리",
      "로피탈 법칙",
      "베르 범주 정리"
    ],
    "en": [
      "Which result guarantees a fine tagged partition for every positive gauge on a finite closed interval?",
      "Cousin's lemma guarantees a finite fine tagged partition for any positive gauge.",
      "Cousin's lemma",
      "Intermediate value theorem",
      "L'Hôpital's rule",
      "Baire category theorem"
    ]
  },
  "ba01a.bartle-sherbert-s10-gauge-partitions.q03": {
    "source": [
      "\\([0,2]\\) 위 상수함수 \\(f=4\\)의 게이지 적분값은?",
      "모든 태그 분할의 합은 \\(4(2-0)=8\\)이다."
    ],
    "en": [
      "What is the gauge integral of the constant function \\(f=4\\) over \\([0,2]\\)?",
      "Every tagged sum equals \\(4(2-0)=8\\)."
    ]
  },
  "ba01a.bartle-sherbert-s10-improper-integrals.q01": {
    "source": [
      "유한구간에서 비음수 르벡 적분가능 함수 f의 일반화 리만(게이지) 적분은?",
      "르벡 적분가능 함수는 게이지 적분가능하고 두 값이 일치한다.",
      "항상 무한대",
      "르벡 적분값과 같다",
      "르벡 적분값의 제곱",
      "항상 0"
    ],
    "en": [
      "For a nonnegative Lebesgue-integrable f on a finite interval, what is its generalized Riemann (gauge) integral?",
      "Lebesgue-integrable functions are gauge integrable with the same integral.",
      "Always infinite",
      "Equals the Lebesgue integral",
      "Square of the Lebesgue integral",
      "Always zero"
    ]
  },
  "ba01a.bartle-sherbert-s10-improper-integrals.q02": {
    "source": [
      "\\(f(x)=x^{-2/3}\\) (\\(0<x\\le8\\)), \\(f(0)=0\\)이다. \\([0,8]\\)의 게이지 적분값은?",
      "수렴하는 이상적분으로 \\([3x^{1/3}]_0^8=6\\)이다.",
      "\\(6\\)",
      "\\(3\\)",
      "\\(8\\)",
      "발산"
    ],
    "en": [
      "Let \\(f(x)=x^{-2/3}\\) (\\(0<x\\le8\\)), with \\(f(0)=0\\). What is its gauge integral on \\([0,8]\\)?",
      "The convergent improper integral gives \\([3x^{1/3}]_0^8=6\\).",
      "\\(6\\)",
      "\\(3\\)",
      "\\(8\\)",
      "Diverges"
    ]
  },
  "ba01a.bartle-sherbert-s10-improper-integrals.q03": {
    "source": [
      "\\([1,\\infty)\\)에서 \\(x^{-3}\\)의 이상적분값을 구하라.",
      "원시함수는 \\(-1/(2x^2)\\)이고 무한대에서 0으로 간다."
    ],
    "en": [
      "Find the improper integral of \\(x^{-3}\\) over \\([1,\\infty)\\).",
      "An antiderivative is \\(-1/(2x^2)\\), tending to zero at infinity."
    ]
  },
  "ba01a.bartle-sherbert-s10-convergence.q01": {
    "source": [
      "\\([0,1]\\)에서 르벡 적분가능한 함수열 \\(f_n\\)이 가측 f에 점별 수렴하고 모든 n에 대해 \\(\\lvert f_n\\rvert\\le g\\)인 적분가능한 \\(g\\ge0\\)가 있다. 어떤 정리가 적분과 극한의 교환을 보장하는가?",
      "르벡 지배수렴정리를 적용하며 이 경우 게이지 적분값도 동일하다.",
      "볼차노–바이어슈트라스 정리",
      "평균값정리",
      "지배수렴정리",
      "롤의 정리"
    ],
    "en": [
      "On \\([0,1]\\), Lebesgue-integrable \\(f_n\\) converge pointwise to measurable f and satisfy \\(\\lvert f_n\\rvert\\le g\\) for a single integrable \\(g\\ge0\\). Which theorem allows interchange of integral and limit?",
      "Apply the Lebesgue dominated convergence theorem; the gauge integrals agree as well.",
      "Bolzano–Weierstrass theorem",
      "Mean value theorem",
      "Dominated convergence theorem",
      "Rolle's theorem"
    ]
  },
  "ba01a.bartle-sherbert-s10-convergence.q02": {
    "source": [
      "\\(f_n(x)=x/n\\)을 \\([0,2]\\)에서 게이지 적분한다. \\(\\lim_{n\\to\\infty}\\int_0^2f_n(x)\\,dx\\)는?",
      "각 적분은 \\(2/n\\)이다."
    ],
    "en": [
      "For the gauge integrals of \\(f_n(x)=x/n\\) on \\([0,2]\\), find \\(\\lim_{n\\to\\infty}\\int_0^2f_n(x)\\,dx\\).",
      "Each integral equals \\(2/n\\)."
    ]
  },
  "ba01a.bartle-sherbert-s10-convergence.q03": {
    "source": [
      "유한 닫힌구간의 모든 게이지 적분가능 함수는 유계이다.",
      "\\(x^{-1/2}\\)을 \\((0,1]\\)에서 정의하고 0에서 값을 0으로 두면 비유계이지만 적분값 2를 갖는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every gauge-integrable function on a finite closed interval is bounded.",
      "The function \\(x^{-1/2}\\) on \\((0,1]\\), extended by zero at 0, is unbounded but has gauge integral 2.",
      "True",
      "False"
    ]
  },
  "ba01a.bartle-sherbert-s11-open-sets.q01": {
    "source": [
      "표준거리의 실수에서 열린집합 U의 조건은?",
      "U의 각 점 주위에 U에 포함되는 양의 반지름 열린구간이 존재한다.",
      "모든 점이 내부점",
      "유계이다",
      "모든 점이 고립점",
      "여집합이 비어 있다"
    ],
    "en": [
      "What characterizes an open subset U of the real line with its usual metric?",
      "Each point of U has a positive-radius open interval contained in U.",
      "Every point is interior",
      "It is bounded",
      "Every point is isolated",
      "Its complement is empty"
    ]
  },
  "ba01a.bartle-sherbert-s11-open-sets.q02": {
    "source": [
      "실수에서 닫힌집합의 임의 교집합은?",
      "여집합은 열린집합의 합집합이므로 열린집합이다.",
      "닫힌집합",
      "반드시 열린집합",
      "반드시 비유계",
      "반드시 유한집합"
    ],
    "en": [
      "What can be said about an arbitrary intersection of closed subsets of the real line?",
      "Its complement is a union of open sets and hence open.",
      "Closed",
      "Necessarily open",
      "Necessarily unbounded",
      "Necessarily finite"
    ]
  },
  "ba01a.bartle-sherbert-s11-open-sets.q03": {
    "source": [
      "\\(A=(-3,-1)\\cup(2,4)\\)의 실수에서 경계에 있는 점의 개수는?",
      "네 구간 끝점만 경계에 속한다."
    ],
    "en": [
      "How many boundary points does \\(A=(-3,-1)\\cup(2,4)\\) have in the real line?",
      "Only the four interval endpoints are boundary points."
    ]
  },
  "ba01a.bartle-sherbert-s11-compact-continuity.q01": {
    "source": [
      "실수의 표준위상에서 하이네–보렐 정리에 따른 옹골성의 동치조건은?",
      "실수의 부분집합은 닫히고 유계일 때 그리고 그때에만 옹골이다.",
      "닫히고 비유계",
      "열리고 유계",
      "가산",
      "닫히고 유계"
    ],
    "en": [
      "In the usual topology on the real line, what is equivalent to compactness by Heine–Borel?",
      "A subset of the real line is compact exactly when closed and bounded.",
      "Closed and unbounded",
      "Open and bounded",
      "Countable",
      "Closed and bounded"
    ]
  },
  "ba01a.bartle-sherbert-s11-compact-continuity.q02": {
    "source": [
      "연속함수 \\(f(x)=2-x^2\\)에 의한 \\([-1,3]\\)의 상은?",
      "최대값은 2, 최소값은 -7이고 중간값정리로 사이 값도 모두 얻는다.",
      "\\((-7,2)\\)",
      "\\([-7,1]\\)",
      "\\([-7,2]\\)",
      "\\([1,2]\\)"
    ],
    "en": [
      "What is the image of \\([-1,3]\\) under the continuous function \\(f(x)=2-x^2\\)?",
      "The maximum is 2 and minimum is -7; all intermediate values occur by the intermediate value theorem.",
      "\\((-7,2)\\)",
      "\\([-7,1]\\)",
      "\\([-7,2]\\)",
      "\\([1,2]\\)"
    ]
  },
  "ba01a.bartle-sherbert-s11-compact-continuity.q03": {
    "source": [
      "옹골집합 \\(K=\\{-4,-1,2\\}\\) 위에서 연속함수 \\(f(x)=x^2+x\\)의 최대값은?",
      "세 값은 12, 0, 6이므로 최대값은 12이다."
    ],
    "en": [
      "What is the maximum of the continuous function \\(f(x)=x^2+x\\) on the compact set \\(K=\\{-4,-1,2\\}\\)?",
      "The three values are 12, 0, and 6, so the maximum is 12."
    ]
  },
  "ba01a.bartle-sherbert-s11-metric-space.q01": {
    "source": [
      "거리함수 d가 만족해야 하는 삼각부등식은?",
      "두 점의 직접 거리는 중간점을 거치는 거리의 합 이하이다.",
      "\\(d(x,z)\\le d(x,y)+d(y,z)\\)",
      "\\(x\\ne y\\)이면 \\(d(x,y)<0\\)",
      "\\(d(x,z)\\ge d(x,y)+d(y,z)\\)",
      "\\(d(x,z)=d(x,y)\\) 항상"
    ],
    "en": [
      "Which triangle inequality must a metric d satisfy?",
      "Direct distance is at most the sum of distances through an intermediate point.",
      "\\(d(x,z)\\le d(x,y)+d(y,z)\\)",
      "\\(d(x,y)<0\\) if \\(x\\ne y\\)",
      "\\(d(x,z)\\ge d(x,y)+d(y,z)\\)",
      "Always \\(d(x,z)=d(x,y)\\)"
    ]
  },
  "ba01a.bartle-sherbert-s11-metric-space.q02": {
    "source": [
      "\\(\\mathbb R^2\\)에 최대거리 \\(d(u,v)=\\max_i\\lvert u_i-v_i\\rvert\\)를 준다. \\(d((2,8),(5,1))\\)는?",
      "좌표 차의 절댓값 중 최대는 7이다."
    ],
    "en": [
      "Equip \\(\\mathbb R^2\\) with the maximum metric \\(d(u,v)=\\max_i\\lvert u_i-v_i\\rvert\\). Find \\(d((2,8),(5,1))\\).",
      "The maximum absolute coordinate difference is 7."
    ]
  },
  "ba01a.bartle-sherbert-s11-metric-space.q03": {
    "source": [
      "거리공간에서 서로 다른 두 점 사이의 거리는 반드시 1보다 크다.",
      "실수 표준거리에서 0과 1/2의 거리는 1/2이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a metric space, the distance between distinct points must exceed 1.",
      "In the usual real metric, the distance between 0 and 1/2 is 1/2.",
      "True",
      "False"
    ]
  },
  "ba01a.kim-s2-euclidean-geometry.q01": {
    "source": [
      "유클리드 공간 \\(\\mathbb R^3\\)에서 벡터 \\(v=(a,b,c)\\)의 유클리드 노름은?",
      "유클리드 노름은 좌표 제곱합의 제곱근이다.",
      "\\(a+b+c\\)",
      "\\(a^2+b^2+c^2\\)",
      "\\(\\max(a,b,c)\\)",
      "\\(\\sqrt{a^2+b^2+c^2}\\)"
    ],
    "en": [
      "What is the Euclidean norm of \\(v=(a,b,c)\\) in \\(\\mathbb R^3\\)?",
      "The Euclidean norm is the square root of the sum of squared coordinates.",
      "\\(a+b+c\\)",
      "\\(a^2+b^2+c^2\\)",
      "\\(\\max(a,b,c)\\)",
      "\\(\\sqrt{a^2+b^2+c^2}\\)"
    ]
  },
  "ba01a.kim-s2-euclidean-geometry.q02": {
    "source": [
      "유클리드 공간 \\(\\mathbb R^2\\)에서 중심 (1,2), 반지름 2인 열린 공에 속하는 점은?",
      "\\((2,3)\\)의 중심까지 거리는 \\(\\sqrt2<2\\)이다.",
      "\\((0,0)\\)",
      "\\((3,2)\\)",
      "\\((2,3)\\)",
      "\\((1,4)\\)"
    ],
    "en": [
      "Which point belongs to the open Euclidean ball in \\(\\mathbb R^2\\) centered at (1,2) with radius 2?",
      "The distance from \\((2,3)\\) to the center is \\(\\sqrt2<2\\).",
      "\\((0,0)\\)",
      "\\((3,2)\\)",
      "\\((2,3)\\)",
      "\\((1,4)\\)"
    ]
  },
  "ba01a.kim-s2-euclidean-geometry.q03": {
    "source": [
      "\\(u=(2,-1,3)\\)과 \\(v=(1,4,2)\\)의 표준 내적을 구하라.",
      "\\(2-4+6=4\\)이다."
    ],
    "en": [
      "Find the standard inner product of \\(u=(2,-1,3)\\) and \\(v=(1,4,2)\\).",
      "The result is \\(2-4+6=4\\)."
    ]
  },
  "ba01a.kim-s2-cauchy-compact.q01": {
    "source": [
      "유클리드 공간 \\(\\mathbb R^n\\)에서 모든 코시 수열에 대해 성립하는 것은?",
      "각 좌표가 실수의 코시 수열이므로 좌표별 극한으로 수렴한다.",
      "항상 유한 개의 값만 취함",
      "항상 단조",
      "공간 내에서 수렴",
      "반드시 발산"
    ],
    "en": [
      "What holds for every Cauchy sequence in Euclidean \\(\\mathbb R^n\\)?",
      "Each coordinate is a real Cauchy sequence, giving a coordinatewise limit and hence convergence.",
      "Takes only finitely many values",
      "Always monotone",
      "Converges in the space",
      "Necessarily diverges"
    ]
  },
  "ba01a.kim-s2-cauchy-compact.q02": {
    "source": [
      "유클리드 평면의 다음 집합 중 옹골집합은?",
      "닫힌 원판은 닫히고 유계이다.",
      "\\(\\{(x,y):x^2+y^2\\le4\\}\\)",
      "\\(\\{(x,y):x^2+y^2<4\\}\\)",
      "\\(\\{(x,y):x>0,y>0\\}\\)",
      "\\(\\{(x,y):y=0\\}\\)"
    ],
    "en": [
      "Which subset of the Euclidean plane is compact?",
      "The closed disk is closed and bounded.",
      "\\(\\{(x,y):x^2+y^2\\le4\\}\\)",
      "\\(\\{(x,y):x^2+y^2<4\\}\\)",
      "\\(\\{(x,y):x>0,y>0\\}\\)",
      "\\(\\{(x,y):y=0\\}\\)"
    ]
  },
  "ba01a.kim-s2-cauchy-compact.q03": {
    "source": [
      "유클리드 공간에서 \\(p_n=(2+1/n,3-2/n)\\) (\\(n\\ge1\\))의 극한 좌표를 구하라.",
      "두 좌표의 극한은 각각 2와 3이다."
    ],
    "en": [
      "Find the limit coordinates of \\(p_n=(2+1/n,3-2/n)\\) (\\(n\\ge1\\)) in Euclidean space.",
      "The coordinate limits are 2 and 3."
    ]
  },
  "ba01a.kim-s2-connectedness.q01": {
    "source": [
      "유클리드 평면에서 다음 집합 중 연결집합은?",
      "직사각형은 볼록이며 임의의 두 점을 선분으로 연결할 수 있다.",
      "\\(\\{(x,y):y^2=1\\}\\)",
      "\\(\\{(x,y):x\\ne0\\}\\)",
      "\\(\\{(0,0),(1,1)\\}\\)",
      "\\([0,1]\\times[2,3]\\)"
    ],
    "en": [
      "Which subset of the Euclidean plane is connected?",
      "The rectangle is convex, so any two points are joined by a segment.",
      "\\(\\{(x,y):y^2=1\\}\\)",
      "\\(\\{(x,y):x\\ne0\\}\\)",
      "\\(\\{(0,0),(1,1)\\}\\)",
      "\\([0,1]\\times[2,3]\\)"
    ]
  },
  "ba01a.kim-s2-connectedness.q02": {
    "source": [
      "평면에서 집합 \\(([0,1]\\times[0,1])\\cup([3,4]\\times[0,1])\\cup\\{(9,9)\\}\\)의 연결성분 수는?",
      "두 직사각형과 한 점은 각각 연결이고 양의 거리로 분리되어 있다."
    ],
    "en": [
      "How many connected components does \\(([0,1]\\times[0,1])\\cup([3,4]\\times[0,1])\\cup\\{(9,9)\\}\\) have in the plane?",
      "The two rectangles and the singleton are each connected and are separated by positive distances."
    ]
  },
  "ba01a.kim-s2-connectedness.q03": {
    "source": [
      "유클리드 평면에서 연결집합들의 합집합은 교집합 조건 없이도 항상 연결이다.",
      "서로 다른 한 점 집합 둘의 합집합은 분리된다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the Euclidean plane, the union of connected sets is always connected, without any intersection condition.",
      "The union of two distinct singletons is disconnected.",
      "True",
      "False"
    ]
  },
  "ba01a.kim-s7-continuous-function-space.q01": {
    "source": [
      "실수값 연속함수공간 \\(C([0,1])\\)에서 최대노름의 정의는?",
      "연속함수의 절댓값은 옹골구간에서 최대값을 갖는다.",
      "\\(\\lVert f\\rVert_\\infty=\\min_{x\\in[0,1]}\\lvert f(x)\\rvert\\)",
      "\\(\\lVert f\\rVert_\\infty=f(0)\\)",
      "\\(\\lVert f\\rVert_\\infty=\\int_0^1f(x)\\,dx\\)",
      "\\(\\lVert f\\rVert_\\infty=\\max_{x\\in[0,1]}\\lvert f(x)\\rvert\\)"
    ],
    "en": [
      "What is the supremum norm on the real-valued continuous function space \\(C([0,1])\\)?",
      "The absolute value of a continuous function attains its maximum on the compact interval.",
      "\\(\\lVert f\\rVert_\\infty=\\min_{x\\in[0,1]}\\lvert f(x)\\rvert\\)",
      "\\(\\lVert f\\rVert_\\infty=f(0)\\)",
      "\\(\\lVert f\\rVert_\\infty=\\int_0^1f(x)\\,dx\\)",
      "\\(\\lVert f\\rVert_\\infty=\\max_{x\\in[0,1]}\\lvert f(x)\\rvert\\)"
    ]
  },
  "ba01a.kim-s7-continuous-function-space.q02": {
    "source": [
      "최대노름을 갖춘 \\(C([0,1],\\mathbb R)\\)에서 코시 수열의 극한에 대한 옳은 설명은?",
      "최대노름 코시 조건은 고른 코시 조건이며 연속함수들의 고른 극한은 연속이다.",
      "극한이 존재하지 않는다",
      "연속함수로 최대노름 수렴한다",
      "극한은 반드시 불연속",
      "반드시 상수로 수렴"
    ],
    "en": [
      "Which statement about a Cauchy sequence in \\(C([0,1],\\mathbb R)\\) with the supremum norm is correct?",
      "The supremum-norm Cauchy condition is uniform Cauchyness, and a uniform limit of continuous functions is continuous.",
      "It has no limit",
      "It converges in supremum norm to a continuous function",
      "Its limit must be discontinuous",
      "It must converge to a constant"
    ]
  },
  "ba01a.kim-s7-continuous-function-space.q03": {
    "source": [
      "\\(f(x)=3x-1\\), \\(g(x)=x+2\\)를 \\([0,1]\\) 위의 실수값 연속함수로 본다. 최대노름 거리 \\(\\lVert f-g\\rVert_\\infty\\)는?",
      "차는 \\(2x-3\\)이고 절댓값의 최대는 x=0에서 3이다."
    ],
    "en": [
      "Let \\(f(x)=3x-1\\) and \\(g(x)=x+2\\) be real-valued continuous functions on \\([0,1]\\). Find their supremum-norm distance \\(\\lVert f-g\\rVert_\\infty\\).",
      "The difference is \\(2x-3\\), whose absolute value attains its maximum 3 at x=0."
    ]
  },
  "ba01a.kim-s7-sequence-spaces.q01": {
    "source": [
      "실수 수열공간 \\(\\ell^2\\)의 원소에 대한 조건은?",
      "좌표 제곱들의 무한급수가 유한해야 한다.",
      "모든 n에서 \\(x_n=0\\)",
      "\\(\\sum_{n=1}^\\infty x_n^2=\\infty\\)",
      "모든 n에서 \\(x_n=1\\)",
      "\\(\\sum_{n=1}^\\infty x_n^2<\\infty\\)"
    ],
    "en": [
      "What condition characterizes elements of the real sequence space \\(\\ell^2\\)?",
      "The infinite sum of squared coordinates must be finite.",
      "\\(x_n=0\\) for every n",
      "\\(\\sum_{n=1}^\\infty x_n^2=\\infty\\)",
      "\\(x_n=1\\) for every n",
      "\\(\\sum_{n=1}^\\infty x_n^2<\\infty\\)"
    ]
  },
  "ba01a.kim-s7-sequence-spaces.q02": {
    "source": [
      "다음 중 \\(\\ell^2\\)에는 속하지만 \\(\\ell^1\\)에는 속하지 않는 실수 수열은? \\(n\\ge1\\)이다.",
      "제곱급수 \\(\\sum 1/n^2\\)는 수렴하고 조화급수 \\(\\sum 1/n\\)은 발산한다.",
      "\\((1/\\sqrt n)_n\\)",
      "\\((1/n^2)_n\\)",
      "\\((1/n)_n\\)",
      "\\((1)_n\\)"
    ],
    "en": [
      "Which real sequence belongs to \\(\\ell^2\\) but not to \\(\\ell^1\\)? Take \\(n\\ge1\\).",
      "The squared series \\(\\sum 1/n^2\\) converges while the harmonic series \\(\\sum 1/n\\) diverges.",
      "\\((1/\\sqrt n)_n\\)",
      "\\((1/n^2)_n\\)",
      "\\((1/n)_n\\)",
      "\\((1)_n\\)"
    ]
  },
  "ba01a.kim-s7-sequence-spaces.q03": {
    "source": [
      "\\(\\ell^2\\)에서 수열 \\(x=(3,-4,0,0,\\ldots)\\)의 표준 노름은?",
      "\\(\\sqrt{9+16}=5\\)이다."
    ],
    "en": [
      "What is the standard \\(\\ell^2\\) norm of \\(x=(3,-4,0,0,\\ldots)\\)?",
      "It is \\(\\sqrt{9+16}=5\\)."
    ]
  },
  "ba01a.kim-s7-improper-integrable-spaces.q01": {
    "source": [
      "\\([1,\\infty)\\)에서 실수 함수 f와 g가 각각 제곱적분가능하다. 코시–슈바르츠 부등식으로 얻는 것은? 적분은 이상적분으로 해석하며 f,g는 연속이다.",
      "유한구간에서 부등식을 적용하고 상한을 무한대로 보내면 곱의 절댓값도 적분가능하다.",
      "\\(\\int_1^\\infty f^2=\\int_1^\\infty g^2\\)",
      "\\(\\int_1^\\infty\\lvert fg\\rvert\\le(\\int_1^\\infty f^2)^{1/2}(\\int_1^\\infty g^2)^{1/2}\\)",
      "\\(\\int_1^\\infty fg=0\\)",
      "\\(\\int_1^\\infty\\lvert fg\\rvert=\\infty\\)"
    ],
    "en": [
      "Let real continuous functions f and g be square-integrable on \\([1,\\infty)\\) in the improper integral sense. What follows from Cauchy–Schwarz?",
      "Apply the inequality on finite intervals and let the upper endpoint tend to infinity to obtain absolute integrability of the product.",
      "\\(\\int_1^\\infty f^2=\\int_1^\\infty g^2\\)",
      "\\(\\int_1^\\infty\\lvert fg\\rvert\\le(\\int_1^\\infty f^2)^{1/2}(\\int_1^\\infty g^2)^{1/2}\\)",
      "\\(\\int_1^\\infty fg=0\\)",
      "\\(\\int_1^\\infty\\lvert fg\\rvert=\\infty\\)"
    ]
  },
  "ba01a.kim-s7-improper-integrable-spaces.q02": {
    "source": [
      "\\(f(x)=x^{-2}\\) (\\(x\\ge1\\))의 제곱적분 \\(\\int_1^\\infty f(x)^2\\,dx\\)를 구하라.",
      "\\(\\int_1^\\infty x^{-4}\\,dx=1/3\\)이다."
    ],
    "en": [
      "Find the improper squared integral \\(\\int_1^\\infty f(x)^2\\,dx\\) of \\(f(x)=x^{-2}\\) (\\(x\\ge1\\)).",
      "The value is \\(\\int_1^\\infty x^{-4}\\,dx=1/3\\)."
    ]
  },
  "ba01a.kim-s7-improper-integrable-spaces.q03": {
    "source": [
      "\\([1,\\infty)\\)에서 연속인 실수값 제곱적분가능 함수는 반드시 절대적분가능하다. 여기서 적분은 이상적분이다.",
      "\\(f(x)=1/x\\)는 제곱의 적분은 유한하지만 절댓값의 적분은 발산한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every continuous real-valued square-integrable function on \\([1,\\infty)\\) is absolutely integrable, using improper integrals.",
      "For \\(f(x)=1/x\\), the squared integral is finite but the absolute integral diverges.",
      "True",
      "False"
    ]
  },
  "ba01a.kim-s8-parameter-continuity.q01": {
    "source": [
      "\\(h:[0,1]\\times[0,2]\\to\\mathbb R\\)가 연속이다. \\(F(t)=\\int_0^1h(x,t)\\,dx\\)에 대해 반드시 성립하는 것은? 적분은 리만 적분이다.",
      "옹골 직사각형 위 고른연속성으로 t의 변화에 따른 적분 오차가 0으로 간다.",
      "F는 항상 양수",
      "F는 반드시 미분가능",
      "F는 연속",
      "F는 상수"
    ],
    "en": [
      "Let \\(h:[0,1]\\times[0,2]\\to\\mathbb R\\) be continuous and \\(F(t)=\\int_0^1h(x,t)\\,dx\\) a Riemann integral. What must hold?",
      "Uniform continuity on the compact rectangle makes the integral difference tend to zero with changes in t.",
      "F is always positive",
      "F must be differentiable",
      "F is continuous",
      "F is constant"
    ]
  },
  "ba01a.kim-s8-parameter-continuity.q02": {
    "source": [
      "h와 \\(\\partial_t h\\)가 \\([0,1]\\times[-1,1]\\)에서 연속일 때 \\(F(t)=\\int_0^1h(x,t)\\,dx\\)의 \\(-1<t<1\\)에서 도함수는?",
      "연속인 편도함수의 고른연속성을 이용하여 미분과 리만 적분을 교환한다.",
      "\\(\\int_0^1\\partial_t h(x,t)\\,dx\\)",
      "\\(0\\)",
      "\\(h(1,t)-h(0,t)\\)",
      "\\(\\int_0^1\\partial_x h(x,t)\\,dx\\)"
    ],
    "en": [
      "If h and \\(\\partial_t h\\) are continuous on \\([0,1]\\times[-1,1]\\), what is the derivative of \\(F(t)=\\int_0^1h(x,t)\\,dx\\) for \\(-1<t<1\\)?",
      "Uniform continuity of the partial derivative justifies interchanging differentiation and Riemann integration.",
      "\\(\\int_0^1\\partial_t h(x,t)\\,dx\\)",
      "\\(0\\)",
      "\\(h(1,t)-h(0,t)\\)",
      "\\(\\int_0^1\\partial_x h(x,t)\\,dx\\)"
    ]
  },
  "ba01a.kim-s8-parameter-continuity.q03": {
    "source": [
      "\\(F(t)=\\int_0^2(tx^2+t^2)\\,dx\\)일 때 \\(F'(1)\\)을 구하라.",
      "적분 안에서 미분하여 \\(\\int_0^2(x^2+2)\\,dx=8/3+4=20/3\\)이다."
    ],
    "en": [
      "For \\(F(t)=\\int_0^2(tx^2+t^2)\\,dx\\), find \\(F'(1)\\).",
      "Differentiating under the integral gives \\(\\int_0^2(x^2+2)\\,dx=8/3+4=20/3\\)."
    ]
  },
  "ba01a.kim-s8-gamma-integral.q01": {
    "source": [
      "실수 \\(s>0\\)의 감마함수 정의는?",
      "감마함수는 양의 반직선에서 거듭제곱과 지수감쇠의 곱을 이상적분한다.",
      "\\(\\int_0^1 x^{s-1}\\,dx\\)",
      "\\(\\int_0^\\infty e^{-sx}\\,dx\\)",
      "\\(\\int_0^\\infty x^se^x\\,dx\\)",
      "\\(\\int_0^\\infty x^{s-1}e^{-x}\\,dx\\)"
    ],
    "en": [
      "Which integral defines the gamma function for real \\(s>0\\)?",
      "The gamma function is the improper integral of a power times exponential decay on the positive half-line.",
      "\\(\\int_0^1 x^{s-1}\\,dx\\)",
      "\\(\\int_0^\\infty e^{-sx}\\,dx\\)",
      "\\(\\int_0^\\infty x^se^x\\,dx\\)",
      "\\(\\int_0^\\infty x^{s-1}e^{-x}\\,dx\\)"
    ]
  },
  "ba01a.kim-s8-gamma-integral.q02": {
    "source": [
      "실수 \\(s>0\\)에서 \\(\\int_0^\\infty x^{s-1}e^{-4x}\\,dx\\)를 감마함수로 표현하면?",
      "\\(u=4x\\)를 대입하면 계수는 \\(4^{-s}\\)이다.",
      "\\(4^{-1}\\Gamma(s)\\) 항상",
      "\\(4^{-s}\\Gamma(s)\\)",
      "\\(\\Gamma(4s)\\)",
      "\\(4^s\\Gamma(s)\\)"
    ],
    "en": [
      "For real \\(s>0\\), express \\(\\int_0^\\infty x^{s-1}e^{-4x}\\,dx\\) using the gamma function.",
      "Substitute \\(u=4x\\) to obtain the factor \\(4^{-s}\\).",
      "Always \\(4^{-1}\\Gamma(s)\\)",
      "\\(4^{-s}\\Gamma(s)\\)",
      "\\(\\Gamma(4s)\\)",
      "\\(4^s\\Gamma(s)\\)"
    ]
  },
  "ba01a.kim-s8-gamma-integral.q03": {
    "source": [
      "\\(\\Gamma(4)\\)의 값을 구하라.",
      "\\(\\Gamma(1)=1\\)과 점화식으로 \\(3!=6\\)이다."
    ],
    "en": [
      "Find \\(\\Gamma(4)\\).",
      "Using \\(\\Gamma(1)=1\\) and the recurrence gives \\(3!=6\\)."
    ]
  },
  "ba01a.kim-s8-integral-transform.q01": {
    "source": [
      "실수 \\(s>2\\)에서 \\(f(t)=e^{2t}\\) (\\(t\\ge0\\))의 라플라스 변환 \\(\\mathcal Lf(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\)는?",
      "감쇠율은 \\(s-2>0\\)이므로 적분값은 그 역수이다.",
      "\\(1/(s+2)\\)",
      "\\(1/(s-2)\\)",
      "\\(s-2\\)",
      "\\(e^{2s}\\)"
    ],
    "en": [
      "For real \\(s>2\\), what is the Laplace transform \\(\\mathcal Lf(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\) of \\(f(t)=e^{2t}\\) (\\(t\\ge0\\))?",
      "The decay rate is \\(s-2>0\\), so the integral is its reciprocal.",
      "\\(1/(s+2)\\)",
      "\\(1/(s-2)\\)",
      "\\(s-2\\)",
      "\\(e^{2s}\\)"
    ]
  },
  "ba01a.kim-s8-integral-transform.q02": {
    "source": [
      "\\(\\mathcal Lf(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\)에서 \\(f(t)=t\\)일 때 \\(\\mathcal Lf(2)\\)를 구하라.",
      "부분적분 또는 감마함수로 \\(1/2^2=1/4\\)이다."
    ],
    "en": [
      "With \\(\\mathcal Lf(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\) and \\(f(t)=t\\), find \\(\\mathcal Lf(2)\\).",
      "Integration by parts or the gamma function gives \\(1/2^2=1/4\\)."
    ]
  },
  "ba01a.kim-s8-integral-transform.q03": {
    "source": [
      "연속함수 \\(f(t)=e^t\\) (\\(t\\ge0\\))의 라플라스 적분 \\(\\int_0^\\infty e^{-st}f(t)\\,dt\\)는 모든 실수 \\(s>0\\)에서 수렴한다.",
      "적분함수는 \\(e^{-(s-1)t}\\)이며 s가 1 이하이면 적분이 발산한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The Laplace integral \\(\\int_0^\\infty e^{-st}f(t)\\,dt\\) of continuous \\(f(t)=e^t\\) (\\(t\\ge0\\)) converges for every real \\(s>0\\).",
      "The integrand is \\(e^{-(s-1)t}\\), whose integral diverges for \\(s\\le1\\).",
      "True",
      "False"
    ]
  },
  "ba01a.pma-s2-countability.q01": {
    "source": [
      "집합 A가 가산무한이라는 말의 의미는?",
      "자연수 전체와 A 사이에 전단사 함수가 존재한다.",
      "\\(\\mathbb R\\)과 전단사",
      "A가 공집합",
      "A가 유한",
      "\\(\\mathbb N\\)과 전단사"
    ],
    "en": [
      "What does it mean for a set A to be countably infinite?",
      "There exists a bijection between the positive integers and A.",
      "In bijection with \\(\\mathbb R\\)",
      "A is empty",
      "A is finite",
      "In bijection with \\(\\mathbb N\\)"
    ]
  },
  "ba01a.pma-s2-countability.q02": {
    "source": [
      "다음 중 비가산 집합은?",
      "비퇴화 실수구간은 비가산이고 나머지는 가산이다.",
      "\\(\\mathbb Z\\times\\mathbb Z\\)",
      "\\(\\{n^2:n\\in\\mathbb N\\}\\)",
      "\\([2,3]\\)",
      "\\(\\mathbb Q\\)"
    ],
    "en": [
      "Which of the following sets is uncountable?",
      "A nondegenerate real interval is uncountable; the other sets are countable.",
      "\\(\\mathbb Z\\times\\mathbb Z\\)",
      "\\(\\{n^2:n\\in\\mathbb N\\}\\)",
      "\\([2,3]\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "ba01a.pma-s2-countability.q03": {
    "source": [
      "두 유한집합 A, B의 원소 수가 각각 4, 7이고 교집합의 원소 수가 2이다. 합집합의 원소 수는?",
      "포함배제 원리로 \\(4+7-2=9\\)이다."
    ],
    "en": [
      "Finite sets A and B have 4 and 7 elements, respectively, with 2 common elements. How many elements does their union contain?",
      "Inclusion–exclusion gives \\(4+7-2=9\\)."
    ]
  },
  "ba01a.pma-s2-metric-topology.q01": {
    "source": [
      "거리공간 X에서 A의 집적점 p에 대한 조건은?",
      "모든 양의 반지름 열린 공이 p와 다른 A의 점을 포함해야 한다.",
      "p가 고립점",
      "모든 근방이 \\(A\\setminus\\{p\\}\\)와 만남",
      "p가 A에 속하기만 하면 됨",
      "어떤 근방 하나가 A와 만남"
    ],
    "en": [
      "What characterizes an accumulation point p of A in a metric space X?",
      "Every positive-radius open ball about p contains a point of A different from p.",
      "p is isolated",
      "Every neighborhood meets \\(A\\setminus\\{p\\}\\)",
      "It suffices that p belongs to A",
      "One neighborhood meets A"
    ]
  },
  "ba01a.pma-s2-metric-topology.q02": {
    "source": [
      "실수 표준위상에서 집합 \\(A=\\{1/n:n\\ge2\\}\\cup\\{3\\}\\)의 집적점 집합은?",
      "역수 수열의 유일한 집적점은 0이고 3은 고립점이다.",
      "\\(A\\)",
      "\\(A\\cup\\{0\\}\\)",
      "\\(\\{0,3\\}\\)",
      "\\(\\{0\\}\\)"
    ],
    "en": [
      "In the usual topology of the real line, what is the set of accumulation points of \\(A=\\{1/n:n\\ge2\\}\\cup\\{3\\}\\)?",
      "The reciprocal sequence accumulates only at zero, and 3 is isolated.",
      "\\(A\\)",
      "\\(A\\cup\\{0\\}\\)",
      "\\(\\{0,3\\}\\)",
      "\\(\\{0\\}\\)"
    ]
  },
  "ba01a.pma-s2-metric-topology.q03": {
    "source": [
      "실수에서 \\(A=\\{2,4\\}\\cup\\{6+1/n:n\\ge1\\}\\)이다. A의 고립점 중 6 미만인 정수들의 집합을 구하라.",
      "6 미만의 A의 원소는 2와 4뿐이며 모두 고립점이다."
    ],
    "en": [
      "In the real line, let \\(A=\\{2,4\\}\\cup\\{6+1/n:n\\ge1\\}\\). Find the set of integer isolated points of A less than 6.",
      "The only elements of A below 6 are 2 and 4, both isolated."
    ]
  },
  "ba01a.pma-s2-compact-connected.q01": {
    "source": [
      "거리공간에서 옹골집합 K 안의 닫힌집합들의 족이 유한교차성질을 갖는다면?",
      "전체 교집합이 비었다면 여집합들이 K를 덮고 유한 부분덮개가 존재하여 모순이다.",
      "전체 교집합이 반드시 한 점",
      "K는 유한집합",
      "전체 교집합이 비어 있지 않다",
      "집합들이 모두 같다"
    ],
    "en": [
      "A family of relatively closed subsets of a compact metric space K has the finite intersection property. What follows?",
      "An empty total intersection would make the complements an open cover with a finite subcover, a contradiction.",
      "The total intersection must be a singleton",
      "K is finite",
      "The total intersection is nonempty",
      "All sets are equal"
    ]
  },
  "ba01a.pma-s2-compact-connected.q02": {
    "source": [
      "실수에서 \\(E=[-2,-1]\\cup[0,1]\\cup[4,6]\\)의 연결성분 개수를 구하라.",
      "세 구간은 각각 연결이고 서로 양의 간격으로 분리되어 있다."
    ],
    "en": [
      "Find the number of connected components of \\(E=[-2,-1]\\cup[0,1]\\cup[4,6]\\) in the real line.",
      "Each interval is connected and the three are separated by positive gaps."
    ]
  },
  "ba01a.pma-s2-compact-connected.q03": {
    "source": [
      "실수의 모든 비어 있지 않은 완전집합은 내부가 비어 있지 않다.",
      "표준 칸토어 집합은 비어 있지 않은 완전집합이지만 내부가 비어 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nonempty perfect subset of the real line has nonempty interior.",
      "The standard Cantor set is nonempty and perfect but has empty interior.",
      "True",
      "False"
    ]
  },
  "ba01a.pma-s8-power-series-exponential.q01": {
    "source": [
      "복소 지수함수 \\(e^z\\)를 정의하는 모든 \\(z\\in\\mathbb C\\)에서 수렴하는 급수는?",
      "지수급수의 n번째 계수는 \\(1/n!\\)이고 비율판정법으로 수렴반경이 무한대이다.",
      "\\(\\sum_{n=0}^\\infty n!z^n\\)",
      "\\(\\sum_{n=1}^\\infty z^n/n\\)",
      "\\(\\sum_{n=0}^\\infty z^n/n!\\)",
      "\\(\\sum_{n=0}^\\infty z^n\\)"
    ],
    "en": [
      "Which series convergent for every \\(z\\in\\mathbb C\\) defines the complex exponential \\(e^z\\)?",
      "The exponential series has coefficient \\(1/n!\\) and infinite radius by the ratio test.",
      "\\(\\sum_{n=0}^\\infty n!z^n\\)",
      "\\(\\sum_{n=1}^\\infty z^n/n\\)",
      "\\(\\sum_{n=0}^\\infty z^n/n!\\)",
      "\\(\\sum_{n=0}^\\infty z^n\\)"
    ]
  },
  "ba01a.pma-s8-power-series-exponential.q02": {
    "source": [
      "실수 \\(x>0\\)에서 자연로그의 도함수는?",
      "지수함수의 역함수 미분법으로 도함수는 \\(1/x\\)이다.",
      "\\(1/x\\)",
      "\\(\\log x\\)",
      "\\(e^x\\)",
      "\\(x\\)"
    ],
    "en": [
      "What is the derivative of the natural logarithm for real \\(x>0\\)?",
      "The inverse-function differentiation rule for the exponential gives \\(1/x\\).",
      "\\(1/x\\)",
      "\\(\\log x\\)",
      "\\(e^x\\)",
      "\\(x\\)"
    ]
  },
  "ba01a.pma-s8-power-series-exponential.q03": {
    "source": [
      "\\(e^{3x}\\)의 원점 거듭제곱급수에서 \\(x^2\\)의 계수를 구하라.",
      "지수급수에 \\(3x\\)를 대입하면 \\(3^2/2!=9/2\\)이다."
    ],
    "en": [
      "Find the coefficient of \\(x^2\\) in the power series of \\(e^{3x}\\) at zero.",
      "Substitute \\(3x\\) into the exponential series to get \\(3^2/2!=9/2\\)."
    ]
  },
  "ba01a.pma-s8-trigonometric-fourier.q01": {
    "source": [
      "실수 \\(\\theta\\)에 대한 \\(e^{i\\theta}\\)의 표현은?",
      "지수급수의 짝수항과 홀수항을 분리하면 코사인과 사인 급수가 된다.",
      "\\(e^\\theta\\)",
      "\\(\\sin\\theta+i\\cos\\theta\\)",
      "\\(\\cos\\theta+i\\sin\\theta\\)",
      "\\(\\cos\\theta-i\\sin\\theta\\)"
    ],
    "en": [
      "What is the expression for \\(e^{i\\theta}\\) when \\(\\theta\\) is real?",
      "Separating even and odd terms of the exponential series gives the cosine and sine series.",
      "\\(e^\\theta\\)",
      "\\(\\sin\\theta+i\\cos\\theta\\)",
      "\\(\\cos\\theta+i\\sin\\theta\\)",
      "\\(\\cos\\theta-i\\sin\\theta\\)"
    ]
  },
  "ba01a.pma-s8-trigonometric-fourier.q02": {
    "source": [
      "\\(2\\pi\\)-주기 함수 \\(f(x)=2+3\\cos(2x)\\)의 실수 푸리에 전개를 \\(a_0/2+\\sum_{n\\ge1}(a_n\\cos nx+b_n\\sin nx)\\)로 쓴다. \\(a_0,a_2\\)는?",
      "상수항은 \\(a_0/2=2\\)이고 코사인 직교성으로 \\(a_2=3\\)이다.",
      "\\((4,6)\\)",
      "\\((4,3)\\)",
      "\\((2,3)\\)",
      "\\((0,3)\\)"
    ],
    "en": [
      "Write the real Fourier expansion of the \\(2\\pi\\)-periodic function \\(f(x)=2+3\\cos(2x)\\) as \\(a_0/2+\\sum_{n\\ge1}(a_n\\cos nx+b_n\\sin nx)\\). What are \\(a_0,a_2\\)?",
      "The constant term is \\(a_0/2=2\\), and cosine orthogonality gives \\(a_2=3\\).",
      "\\((4,6)\\)",
      "\\((4,3)\\)",
      "\\((2,3)\\)",
      "\\((0,3)\\)"
    ]
  },
  "ba01a.pma-s8-trigonometric-fourier.q03": {
    "source": [
      "\\(\\sin(5x)\\)의 원점 거듭제곱급수에서 \\(x\\)의 계수는?",
      "사인 급수의 첫 항은 \\(5x\\)이다."
    ],
    "en": [
      "What is the coefficient of \\(x\\) in the power series of \\(\\sin(5x)\\) at zero?",
      "The first term of the sine series is \\(5x\\)."
    ]
  },
  "ba01a.pma-s8-gamma-function.q01": {
    "source": [
      "실수 \\(x>0\\)에 대해 감마함수의 점화식은?",
      "정의 적분에 부분적분을 적용하면 \\(\\Gamma(x+1)=x\\Gamma(x)\\)이다.",
      "\\(\\Gamma(x+1)=x^2\\Gamma(x)\\)",
      "\\(\\Gamma(x+1)=\\Gamma(x)+1\\)",
      "\\(\\Gamma(x+1)=x\\Gamma(x)\\)",
      "\\(\\Gamma(x+1)=\\Gamma(x)/x\\)"
    ],
    "en": [
      "What is the recurrence for the gamma function for real \\(x>0\\)?",
      "Integration by parts in the defining integral gives \\(\\Gamma(x+1)=x\\Gamma(x)\\).",
      "\\(\\Gamma(x+1)=x^2\\Gamma(x)\\)",
      "\\(\\Gamma(x+1)=\\Gamma(x)+1\\)",
      "\\(\\Gamma(x+1)=x\\Gamma(x)\\)",
      "\\(\\Gamma(x+1)=\\Gamma(x)/x\\)"
    ]
  },
  "ba01a.pma-s8-gamma-function.q02": {
    "source": [
      "\\(\\Gamma(6)/\\Gamma(4)\\)를 구하라.",
      "점화식을 적용하면 \\(5\\cdot4=20\\)이다."
    ],
    "en": [
      "Find \\(\\Gamma(6)/\\Gamma(4)\\).",
      "The recurrence gives \\(5\\cdot4=20\\)."
    ]
  },
  "ba01a.pma-s8-gamma-function.q03": {
    "source": [
      "실수 s에 대한 감마함수 정의 이상적분 \\(\\int_0^\\infty t^{s-1}e^{-t}\\,dt\\)는 s=0에서도 수렴한다.",
      "s=0에서 적분함수는 0 근방에서 \\(1/t\\)와 같은 차수이므로 발산한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The defining improper integral \\(\\int_0^\\infty t^{s-1}e^{-t}\\,dt\\) of the gamma function converges at s=0 as well.",
      "At s=0 the integrand is comparable to \\(1/t\\) near zero, so it diverges.",
      "True",
      "False"
    ]
  },
  "ba01b.pma-s10-forms.q01": {
    "source": [
      "실수 좌표공간 \\(\\mathbb R^3\\)에서 2-형식은 어느 것인가?",
      "2-형식은 두 1-형식의 쐐기곱을 계수로 결합한다.",
      "\\(xyz\\)",
      "\\(z\\,dx\\wedge dy\\)",
      "\\(z\\,dx\\)",
      "\\(dx\\wedge dy\\wedge dz\\)"
    ],
    "en": [
      "Which expression is a 2-form on \\(\\mathbb R^3\\)?",
      "A 2-form combines wedge products of two 1-forms with scalar coefficients.",
      "\\(xyz\\)",
      "\\(z\\,dx\\wedge dy\\)",
      "\\(z\\,dx\\)",
      "\\(dx\\wedge dy\\wedge dz\\)"
    ]
  },
  "ba01b.pma-s10-forms.q02": {
    "source": [
      "\\(\\omega=(2x+y)dy+3y\\,dx\\)일 때 \\(d\\omega=c\\,dx\\wedge dy\\)의 \\(c\\)는?",
      "\\(c=\\partial_x(2x+y)-\\partial_y(3y)=2-3=-1\\)."
    ],
    "en": [
      "For \\(\\omega=(2x+y)dy+3y\\,dx\\), find \\(c\\) in \\(d\\omega=c\\,dx\\wedge dy\\).",
      "\\(c=\\partial_x(2x+y)-\\partial_y(3y)=2-3=-1\\)."
    ]
  },
  "ba01b.pma-s10-forms.q03": {
    "source": [
      "\\(F(u,v)=(u+v,2u-v)\\)일 때 \\(F^*(dx\\wedge dy)\\)는?",
      "야코비안 행렬식은 \\(-1-2=-3\\)이다.",
      "\\(3du\\wedge dv\\)",
      "\\(du\\wedge dv\\)",
      "\\(0\\)",
      "\\(-3du\\wedge dv\\)"
    ],
    "en": [
      "What is \\(F^*(dx\\wedge dy)\\) for \\(F(u,v)=(u+v,2u-v)\\)?",
      "The Jacobian determinant is \\(-1-2=-3\\).",
      "\\(3du\\wedge dv\\)",
      "\\(du\\wedge dv\\)",
      "\\(0\\)",
      "\\(-3du\\wedge dv\\)"
    ]
  },
  "ba01b.pma-s10-chains.q01": {
    "source": [
      "매끄러운 곡선 \\(\\gamma:[0,1]\\to\\mathbb R^2\\)에서 1-형식을 적분하려면 무엇을 하는가?",
      "당김형식은 매개변수 구간 위의 1-형식이다.",
      "\\(\\gamma^*\\omega\\)를 구간에서 적분",
      "곡선의 길이만 적분",
      "계수를 항상 절댓값으로 바꿈",
      "외미분만 적분"
    ],
    "en": [
      "How is a 1-form integrated along a smooth curve \\(\\gamma:[0,1]\\to\\mathbb R^2\\)?",
      "The pullback is a 1-form on the parameter interval.",
      "Integrate \\(\\gamma^*\\omega\\) on the interval",
      "Integrate only the curve length",
      "Always take absolute values of coefficients",
      "Integrate only the exterior derivative"
    ]
  },
  "ba01b.pma-s10-chains.q02": {
    "source": [
      "\\(\\gamma(t)=(t,t^2)\\), \\(0\\le t\\le1\\) 방향에서 \\(\\int_\\gamma y\\,dx\\)는?",
      "당김형식은 \\(t^2dt\\)이므로 적분은 \\(1/3\\)이다."
    ],
    "en": [
      "Evaluate \\(\\int_\\gamma y\\,dx\\) along \\(\\gamma(t)=(t,t^2)\\), \\(0\\le t\\le1\\), in increasing parameter order.",
      "The pullback is \\(t^2dt\\), giving \\(1/3\\)."
    ]
  },
  "ba01b.pma-s10-chains.q03": {
    "source": [
      "매끄러운 유향 2-사슬 \\(C\\)와 그 근방의 매끄러운 1-형식 \\(\\omega\\)에 대해 경계 방향을 유도된 방향으로 잡으면?",
      "스토크스 정리는 외미분 적분을 경계 적분으로 바꾼다.",
      "\\(\\int_C d\\omega=0\\) 항상",
      "\\(\\int_{\\partial C}\\omega=1\\) 항상",
      "\\(\\int_C d\\omega=\\int_{\\partial C}\\omega\\)",
      "\\(\\int_C d\\omega=-\\int_{\\partial C}\\omega\\)"
    ],
    "en": [
      "For a smooth oriented 2-chain \\(C\\) and a smooth 1-form \\(\\omega\\) near it, with induced boundary orientation, which identity holds?",
      "Stokes' theorem identifies the integral of the exterior derivative with the boundary integral.",
      "\\(\\int_C d\\omega=0\\) always",
      "\\(\\int_{\\partial C}\\omega=1\\) always",
      "\\(\\int_C d\\omega=\\int_{\\partial C}\\omega\\)",
      "\\(\\int_C d\\omega=-\\int_{\\partial C}\\omega\\)"
    ]
  },
  "ba01b.pma-s10-exactness.q01": {
    "source": [
      "\\(\\mathbb R^2\\setminus\\{0\\}\\)에서 닫혔으나 완전하지 않은 1-형식은?",
      "각도 1-형식의 반시계 단위원 적분은 \\(2\\pi\\)이며 외미분은 0이다.",
      "\\(dx\\)",
      "\\(d(xy)\\)",
      "\\(x\\,dy\\)",
      "\\((-y\\,dx+x\\,dy)/(x^2+y^2)\\)"
    ],
    "en": [
      "Which 1-form on \\(\\mathbb R^2\\setminus\\{0\\}\\) is closed but not exact?",
      "The angular form has integral \\(2\\pi\\) around the counterclockwise unit circle and exterior derivative zero.",
      "\\(dx\\)",
      "\\(d(xy)\\)",
      "\\(x\\,dy\\)",
      "\\((-y\\,dx+x\\,dy)/(x^2+y^2)\\)"
    ]
  },
  "ba01b.pma-s10-exactness.q02": {
    "source": [
      "\\(f(x,y)=x^2+xy\\)이고 곡선이 \\((1,0)\\)에서 \\((2,1)\\)로 향할 때 \\(\\int_\\gamma df\\)는? 곡선은 조각별 매끄럽다.",
      "끝점 값의 차이 \\(6-1=5\\)이다."
    ],
    "en": [
      "For \\(f(x,y)=x^2+xy\\), evaluate \\(\\int_\\gamma df\\) along a piecewise smooth curve from \\((1,0)\\) to \\((2,1)\\).",
      "The difference of endpoint values is \\(6-1=5\\)."
    ]
  },
  "ba01b.pma-s10-exactness.q03": {
    "source": [
      "열린 집합 위 매끄러운 완전 1-형식은 항상 닫혀 있다.",
      "\\(d(df)=0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every smooth exact 1-form on an open set is closed.",
      "\\(d(df)=0\\).",
      "True",
      "False"
    ]
  },
  "ba01b.spivak-com-s1-norms.q01": {
    "source": [
      "\\(\\mathbb R^2\\)의 표준 유클리드 노름은?",
      "내적 자기 자신 값의 제곱근이다.",
      "\\(x^2+y^2\\)",
      "\\(\\max(x,y)\\)",
      "\\(\\sqrt{x^2+y^2}\\)",
      "\\(x+y\\)"
    ],
    "en": [
      "Which is the standard Euclidean norm on \\(\\mathbb R^2\\)?",
      "It is the square root of the inner product with itself.",
      "\\(x^2+y^2\\)",
      "\\(\\max(x,y)\\)",
      "\\(\\sqrt{x^2+y^2}\\)",
      "\\(x+y\\)"
    ]
  },
  "ba01b.spivak-com-s1-norms.q02": {
    "source": [
      "표준 내적에서 \\((2,-3,1)\\cdot(4,1,-2)\\)를 구하라.",
      "\\(8-3-2=3\\)."
    ],
    "en": [
      "Compute \\((2,-3,1)\\cdot(4,1,-2)\\) with the standard inner product.",
      "\\(8-3-2=3\\)."
    ]
  },
  "ba01b.spivak-com-s1-norms.q03": {
    "source": [
      "유클리드 공간에서 \\(u,v\\)가 영벡터가 아닐 때 코시-슈바르츠 부등식의 등호 조건은?",
      "등호는 두 벡터가 선형종속일 때 정확히 성립한다.",
      "선형종속",
      "직교",
      "길이가 같음",
      "합이 영벡터가 아님"
    ],
    "en": [
      "For nonzero Euclidean vectors \\(u,v\\), when does equality hold in Cauchy–Schwarz (with absolute value)?",
      "Equality holds exactly when the vectors are linearly dependent.",
      "Linear dependence",
      "Orthogonality",
      "Equal lengths",
      "Nonzero sum"
    ]
  },
  "ba01b.spivak-com-s1-subsets.q01": {
    "source": [
      "\\(\\mathbb R^2\\)에서 집합 \\(A\\)가 열려 있다는 조건은?",
      "각 점마다 집합에 포함되는 양의 반지름 열린 공이 존재해야 한다.",
      "집합이 유계",
      "각 점에 그런 열린 공이 존재",
      "하나의 점에만 열린 공 존재",
      "경계점 모두 포함"
    ],
    "en": [
      "What does it mean for \\(A\\subseteq\\mathbb R^2\\) to be open?",
      "Every point must have a positive-radius open ball contained in the set.",
      "The set is bounded",
      "Such a ball exists at every point",
      "Such a ball exists at only one point",
      "All boundary points belong to the set"
    ]
  },
  "ba01b.spivak-com-s1-subsets.q02": {
    "source": [
      "\\(A=[-2,3]\\times[1,4]\\)에서 원점까지의 최소 유클리드 거리는?",
      "\\(y\\ge1\\)이고 \\((0,1)\\)에서 거리 1을 달성한다."
    ],
    "en": [
      "What is the minimum Euclidean distance from the origin to \\(A=[-2,3]\\times[1,4]\\)?",
      "\\(y\\ge1\\), and distance 1 is attained at \\((0,1)\\)."
    ]
  },
  "ba01b.spivak-com-s1-subsets.q03": {
    "source": [
      "유계이지만 콤팩트하지 않은 \\(\\mathbb R^2\\)의 집합은?",
      "구멍 뚫린 원판은 원점을 극한점으로 가지지만 포함하지 않아 닫히지 않았다.",
      "\\(\\{x:\\|x\\|\\le1\\}\\)",
      "\\(\\{(1,2)\\}\\)",
      "\\([0,1]^2\\)",
      "\\(\\{x:0<\\|x\\|\\le1\\}\\)"
    ],
    "en": [
      "Which bounded subset of \\(\\mathbb R^2\\) is not compact?",
      "The punctured disk omits its limit point at the origin, so it is not closed.",
      "\\(\\{x:\\|x\\|\\le1\\}\\)",
      "\\(\\{(1,2)\\}\\)",
      "\\([0,1]^2\\)",
      "\\(\\{x:0<\\|x\\|\\le1\\}\\)"
    ]
  },
  "ba01b.spivak-com-s1-continuity.q01": {
    "source": [
      "\\(f(0,0)=0\\)이고 그 외에서 \\(f(x,y)=xy/(x^2+y^2)\\)일 때 원점에서의 연속성 및 극한에 대한 올바른 판단은?",
      "\\(y=x\\)에서는 값이 \\(1/2\\)이고 \\(y=0\\)에서는 0이므로 극한이 없다.",
      "불연속",
      "연속이며 극한 0",
      "극한 \\(1/2\\)",
      "모든 방향에서 극한 0"
    ],
    "en": [
      "Let \\(f(0,0)=0\\) and \\(f(x,y)=xy/(x^2+y^2)\\) elsewhere. Which statement about continuity and the limit at the origin is correct?",
      "Along \\(y=x\\) the value is \\(1/2\\), while along \\(y=0\\) it is zero; the limit fails.",
      "Discontinuous",
      "Continuous with limit zero",
      "Limit \\(1/2\\)",
      "Limit zero in every direction"
    ]
  },
  "ba01b.spivak-com-s1-continuity.q02": {
    "source": [
      "\\(F(x,y)=(x-y,2x+y)\\)에 대해 \\(F(x,y)=(-5,11)\\)인 \\((x,y)\\)를 정수벡터로 입력하라.",
      "두 식을 더해 \\(3x=6\\)을 얻고 \\(x=2,y=7\\)이다."
    ],
    "en": [
      "For \\(F(x,y)=(x-y,2x+y)\\), enter the integer vector \\((x,y)\\) satisfying \\(F(x,y)=(-5,11)\\).",
      "Adding the equations gives \\(3x=6\\), hence \\(x=2,y=7\\)."
    ]
  },
  "ba01b.spivak-com-s1-continuity.q03": {
    "source": [
      "연속함수 \\(f:\\mathbb R^2\\to\\mathbb R\\)와 열린 집합 \\(U\\subseteq\\mathbb R\\)에 대해 \\(f^{-1}(U)\\)는 열린 집합이다.",
      "연속성의 열린집합 역상 특성이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For continuous \\(f:\\mathbb R^2\\to\\mathbb R\\) and open \\(U\\subseteq\\mathbb R\\), the set \\(f^{-1}(U)\\) is open.",
      "This is the open-preimage characterization of continuity.",
      "True",
      "False"
    ]
  },
  "ba01b.tao-a1-s2-peano.q01": {
    "source": [
      "자연수에 0을 포함할 때 페아노 공리에서 0과 후속자 \\(S\\)에 대한 조건은?",
      "0은 어떠한 자연수의 후속자도 아니다.",
      "\\(S(0)=0\\)",
      "모든 자연수는 후속자",
      "\\(S\\)는 상수함수",
      "모든 \\(n\\)에 대해 \\(S(n)\\ne0\\)"
    ],
    "en": [
      "With zero included among the natural numbers, which condition on zero and successor \\(S\\) is a Peano axiom?",
      "Zero is not the successor of any natural number.",
      "\\(S(0)=0\\)",
      "Every natural number is a successor",
      "\\(S\\) is constant",
      "\\(S(n)\\ne0\\) for every \\(n\\)"
    ]
  },
  "ba01b.tao-a1-s2-peano.q02": {
    "source": [
      "\\(S^k\\)를 \\(k\\)회 후속자 합성이라 할 때 \\(S^3(S^4(0))\\)을 자연수로 입력하라.",
      "총 일곱 번 후속자를 적용한다."
    ],
    "en": [
      "Writing \\(S^k\\) for \\(k\\) iterations of the successor, enter the natural number \\(S^3(S^4(0))\\).",
      "The successor is applied seven times in total."
    ]
  },
  "ba01b.tao-a1-s2-peano.q03": {
    "source": [
      "명제 \\(P(n)\\)을 모든 자연수에 대해 증명할 충분조건은?",
      "기초 단계와 모든 자연수에 대한 귀납 단계가 필요하다.",
      "모든 \\(n\\)에 대해 \\(P(n)\\Rightarrow P(S(n))\\)만",
      "\\(P(0)\\) 및 모든 \\(n\\)에 대해 \\(P(n)\\Rightarrow P(S(n))\\)",
      "\\(P(0)\\)만",
      "\\(P(1)\\)만"
    ],
    "en": [
      "Which is sufficient to prove \\(P(n)\\) for every natural number?",
      "Induction requires the base case and the inductive implication for every natural number.",
      "Only \\(P(n)\\Rightarrow P(S(n))\\) for every \\(n\\)",
      "\\(P(0)\\) and \\(P(n)\\Rightarrow P(S(n))\\) for every \\(n\\)",
      "Only \\(P(0)\\)",
      "Only \\(P(1)\\)"
    ]
  },
  "ba01b.tao-a1-s2-addition.q01": {
    "source": [
      "두 번째 변수에 대한 재귀로 자연수 덧셈을 정의할 때 올바른 규칙은?",
      "0을 더하면 그대로이고 후속자를 더하면 합의 후속자가 된다.",
      "\\(a+0=a,\\ a+S(b)=a+b\\)",
      "\\(a+0=S(a),\\ a+S(b)=a+b\\)",
      "\\(a+0=a,\\ a+S(b)=S(a+b)\\)",
      "\\(a+0=0,\\ a+S(b)=S(a+b)\\)"
    ],
    "en": [
      "Which rule correctly defines natural-number addition recursively in the second argument?",
      "Adding zero leaves the number unchanged, and adding a successor gives the successor of the sum.",
      "\\(a+0=a,\\ a+S(b)=a+b\\)",
      "\\(a+0=S(a),\\ a+S(b)=a+b\\)",
      "\\(a+0=a,\\ a+S(b)=S(a+b)\\)",
      "\\(a+0=0,\\ a+S(b)=S(a+b)\\)"
    ]
  },
  "ba01b.tao-a1-s2-addition.q02": {
    "source": [
      "자연수 \\(n\\)이 \\(n+4=11\\)을 만족한다. \\(n\\)은?",
      "\\(7+4=11\\)이고 덧셈 소거법칙으로 유일하다."
    ],
    "en": [
      "A natural number \\(n\\) satisfies \\(n+4=11\\). Find \\(n\\).",
      "\\(7+4=11\\), and additive cancellation gives uniqueness."
    ]
  },
  "ba01b.tao-a1-s2-addition.q03": {
    "source": [
      "자연수에서 \\(a<b\\)를 \\(b=a+c\\)인 양의 자연수 \\(c\\)의 존재로 정의한다. 반드시 성립하는 것은?",
      "두 변에 \\(d\\)를 더해도 같은 양의 차이 \\(c\\)가 남는다.",
      "모든 자연수 \\(d\\)에 대해 \\(a+d<b+d\\)",
      "\\(b<a\\)",
      "\\(a=b\\)",
      "\\(a+1=b\\) 항상"
    ],
    "en": [
      "Define \\(a<b\\) on the natural numbers by existence of a positive natural number \\(c\\) with \\(b=a+c\\). What must hold?",
      "Adding \\(d\\) to both sides preserves the same positive difference \\(c\\).",
      "\\(a+d<b+d\\) for every natural \\(d\\)",
      "\\(b<a\\)",
      "\\(a=b\\)",
      "\\(a+1=b\\) always"
    ]
  },
  "ba01b.tao-a1-s2-multiplication.q01": {
    "source": [
      "자연수 \\(a,b,c\\)에 대해 \\(ab=ac\\)에서 \\(b=c\\)를 보장하는 추가 조건은?",
      "양의 자연수에 의한 곱셈은 엄격한 순서를 보존한다.",
      "\\(b<c\\)가 가능함",
      "\\(a>0\\)",
      "\\(a=0\\)",
      "\\(b+c>0\\)"
    ],
    "en": [
      "What extra condition guarantees \\(b=c\\) from \\(ab=ac\\) for natural numbers \\(a,b,c\\)?",
      "Multiplication by a positive natural number preserves strict order.",
      "\\(b<c\\) is possible",
      "\\(a>0\\)",
      "\\(a=0\\)",
      "\\(b+c>0\\)"
    ]
  },
  "ba01b.tao-a1-s2-multiplication.q02": {
    "source": [
      "자연수 \\(n\\)에 대해 \\(3(n+2)=2n+26\\)이다. \\(n\\)은?",
      "분배법칙으로 \\(2n+(n+6)=2n+26\\)이고 소거하면 \\(n+6=26\\)이다. 따라서 20이다."
    ],
    "en": [
      "For a natural number \\(n\\), suppose \\(3(n+2)=2n+26\\). Find \\(n\\).",
      "Distributivity gives \\(2n+(n+6)=2n+26\\). Cancellation yields \\(n+6=26\\), so \\(n=20\\)."
    ]
  },
  "ba01b.tao-a1-s2-multiplication.q03": {
    "source": [
      "모든 자연수 \\(a,b,c\\)에 대해 \\(ab=ac\\)이면 \\(b=c\\)이다.",
      "\\(a=0,b=1,c=2\\)가 반례이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For all natural numbers \\(a,b,c\\), \\(ab=ac\\) implies \\(b=c\\).",
      "\\(a=0,b=1,c=2\\) is a counterexample.",
      "True",
      "False"
    ]
  },
  "ba01b.tao-a1-s4-integers.q01": {
    "source": [
      "정수 구성에서 자연수쌍 \\((a,b)\\)가 \\(a-b\\)를 나타낸다. \\((a,b)\\sim(c,d)\\)의 조건은?",
      "차이가 같다는 조건을 자연수 덧셈만으로 표현한다.",
      "\\(a+d=b+c\\)",
      "\\(a+c=b+d\\)",
      "\\(ab=cd\\)",
      "\\(a=b\\)"
    ],
    "en": [
      "In the construction of integers, \\((a,b)\\) represents \\(a-b\\). What is the condition for \\((a,b)\\sim(c,d)\\)?",
      "Equality of differences is expressed using only natural-number addition.",
      "\\(a+d=b+c\\)",
      "\\(a+c=b+d\\)",
      "\\(ab=cd\\)",
      "\\(a=b\\)"
    ]
  },
  "ba01b.tao-a1-s4-integers.q02": {
    "source": [
      "정수 \\((3,8)\\)과 \\((5,2)\\)의 합을 정수로 입력하라. \\((a,b)\\)는 \\(a-b\\)를 뜻한다.",
      "\\(-5+3=-2\\)."
    ],
    "en": [
      "Enter the sum of the integers represented by \\((3,8)\\) and \\((5,2)\\), where \\((a,b)\\) represents \\(a-b\\).",
      "\\(-5+3=-2\\)."
    ]
  },
  "ba01b.tao-a1-s4-integers.q03": {
    "source": [
      "정수 \\(a<0\\) 및 \\(b<0\\)에 대해 항상 성립하는 것은?",
      "두 음수의 곱은 양수이다.",
      "\\(a+b>0\\)",
      "\\(a=b\\)",
      "\\(ab>0\\)",
      "\\(ab<0\\)"
    ],
    "en": [
      "For integers \\(a<0\\) and \\(b<0\\), which always holds?",
      "The product of two negative integers is positive.",
      "\\(a+b>0\\)",
      "\\(a=b\\)",
      "\\(ab>0\\)",
      "\\(ab<0\\)"
    ]
  },
  "ba01b.tao-a1-s4-rationals.q01": {
    "source": [
      "정수 \\(a,b,c,d\\)와 \\(b,d\\ne0\\)에 대해 유리수 \\(a/b=c/d\\)의 조건은?",
      "분모가 0이 아니므로 교차곱으로 판정한다.",
      "\\(ac=bd\\)",
      "\\(a=c\\) 항상",
      "\\(b=d\\) 항상",
      "\\(ad=bc\\)"
    ],
    "en": [
      "For integers \\(a,b,c,d\\) with \\(b,d\\ne0\\), when are the rationals \\(a/b\\) and \\(c/d\\) equal?",
      "Nonzero denominators permit cross multiplication.",
      "\\(ac=bd\\)",
      "\\(a=c\\) always",
      "\\(b=d\\) always",
      "\\(ad=bc\\)"
    ]
  },
  "ba01b.tao-a1-s4-rationals.q02": {
    "source": [
      "유리수 \\(-7/12+5/18\\)을 기약분수로 입력하라.",
      "공통분모 36을 쓰면 \\((-21+10)/36=-11/36\\)이다."
    ],
    "en": [
      "Enter \\(-7/12+5/18\\) as a reduced fraction.",
      "Using denominator 36 gives \\((-21+10)/36=-11/36\\)."
    ]
  },
  "ba01b.tao-a1-s4-rationals.q03": {
    "source": [
      "유리수 \\(a<b\\) 사이의 유리수를 항상 주는 식은?",
      "중점과 양 끝점의 차이는 각각 \\((b-a)/2>0\\)이다.",
      "\\(b-a\\)",
      "\\((a+b)/2\\)",
      "\\(a+b\\)",
      "\\(ab\\)"
    ],
    "en": [
      "For rationals \\(a<b\\), which expression always gives a rational strictly between them?",
      "The midpoint differs from each endpoint by the positive quantity \\((b-a)/2\\).",
      "\\(b-a\\)",
      "\\((a+b)/2\\)",
      "\\(a+b\\)",
      "\\(ab\\)"
    ]
  },
  "ba01b.tao-a1-s4-order.q01": {
    "source": [
      "유리수에서 \\(x^2<2\\)인 양수 중 최대 원소가 있다는 주장을 반박하는 근거는?",
      "\\(x\\)가 조건을 만족하면 \\(y=(2x+2)/(x+2)\\)는 유리수이고 \\(y-x=(2-x^2)/(x+2)>0\\), \\(2-y^2=2(2-x^2)/(x+2)^2>0\\)이다.",
      "2가 집합의 원소이다",
      "모든 후보가 음수이다",
      "모든 후보보다 큰 조건 만족 유리수를 만들 수 있다",
      "집합이 비어 있다"
    ],
    "en": [
      "Which argument refutes the claim that positive rationals satisfying \\(x^2<2\\) have a greatest element?",
      "For such \\(x\\), the rational \\(y=(2x+2)/(x+2)\\) satisfies \\(y-x=(2-x^2)/(x+2)>0\\) and \\(2-y^2=2(2-x^2)/(x+2)^2>0\\).",
      "Two belongs to the set",
      "Every candidate is negative",
      "Every candidate admits a larger rational in the set",
      "The set is empty"
    ]
  },
  "ba01b.tao-a1-s4-order.q02": {
    "source": [
      "\\(-3/4<x<5/4\\)를 만족하는 정수 \\(x\\)의 개수는?",
      "가능한 정수는 0과 1이다."
    ],
    "en": [
      "How many integers satisfy \\(-3/4<x<5/4\\)?",
      "The possible integers are zero and one."
    ]
  },
  "ba01b.tao-a1-s4-order.q03": {
    "source": [
      "유리수 \\(a<b\\)와 \\(c<0\\)에 대해 \\(ac>bc\\)이다.",
      "음수 곱셈은 부등호 방향을 뒤집는다.",
      "참",
      "거짓"
    ],
    "en": [
      "For rationals \\(a<b\\) and \\(c<0\\), we have \\(ac>bc\\).",
      "Multiplication by a negative number reverses the inequality.",
      "True",
      "False"
    ]
  },
  "ba01b.tao-a1-s8-cardinality.q01": {
    "source": [
      "집합이 가산무한이라는 뜻은?",
      "자연수 전체와 일대일대응이 존재한다.",
      "상한 존재",
      "\\(\\mathbb N\\)과 전단사 존재",
      "유한집합임",
      "\\(\\mathbb R\\)과 전단사 존재"
    ],
    "en": [
      "What does it mean for a set to be countably infinite?",
      "There is a bijection with the natural numbers.",
      "It has an upper bound",
      "A bijection with \\(\\mathbb N\\) exists",
      "It is finite",
      "A bijection with \\(\\mathbb R\\) exists"
    ]
  },
  "ba01b.tao-a1-s8-cardinality.q02": {
    "source": [
      "0부터 시작하는 자연수에서 짝수 집합으로 가는 전단사 \\(f(n)=2n\\)에 대해 \\(f^{-1}(38)\\)은?",
      "\\(2n=38\\)의 해는 19이다."
    ],
    "en": [
      "For the bijection \\(f(n)=2n\\) from nonnegative integers to nonnegative even integers, find \\(f^{-1}(38)\\).",
      "The solution of \\(2n=38\\) is 19."
    ]
  },
  "ba01b.tao-a1-s8-cardinality.q03": {
    "source": [
      "가산무한 집합 \\(A,B\\)에 대해 \\(A\\times B\\)는?",
      "자연수쌍을 대각선 순서로 열거할 수 있다.",
      "유한",
      "비가산",
      "항상 공집합",
      "가산무한"
    ],
    "en": [
      "For countably infinite sets \\(A,B\\), what is the cardinality of \\(A\\times B\\)?",
      "Pairs of natural numbers can be enumerated diagonally.",
      "Finite",
      "Uncountable",
      "Always empty",
      "Countably infinite"
    ]
  },
  "ba01b.tao-a1-s8-sums.q01": {
    "source": [
      "가산 집합 \\(A\\) 위 비음수 함수 \\(f\\)의 합을 순서와 무관하게 정의하는 방법은?",
      "유한 부분합의 상한이 합이며 무한대도 허용한다.",
      "\\(\\sup_{F\\subset A,\\ F\\text{ finite}}\\sum_{a\\in F}f(a)\\)",
      "유한 부분합의 하한",
      "최대 항만 취함",
      "임의의 단일 항"
    ],
    "en": [
      "How can the sum of a nonnegative function \\(f\\) on a countable set \\(A\\) be defined independently of order?",
      "The supremum of finite subsums defines the sum, allowing infinity.",
      "\\(\\sup_{F\\subset A,\\ F\\text{ finite}}\\sum_{a\\in F}f(a)\\)",
      "Infimum of finite subsums",
      "Only the largest term",
      "An arbitrary single term"
    ]
  },
  "ba01b.tao-a1-s8-sums.q02": {
    "source": [
      "\\(A=\\{1,3,5,\\ldots\\}\\) 위에서 \\(\\sum_{a\\in A}2^{-a}\\)를 계산하라.",
      "첫 항 \\(1/2\\), 공비 \\(1/4\\)인 등비급수이므로 \\(2/3\\)이다."
    ],
    "en": [
      "Evaluate \\(\\sum_{a\\in A}2^{-a}\\) on \\(A=\\{1,3,5,\\ldots\\}\\).",
      "The geometric series has initial term \\(1/2\\) and ratio \\(1/4\\), giving \\(2/3\\)."
    ]
  },
  "ba01b.tao-a1-s8-sums.q03": {
    "source": [
      "가산 집합 \\(A\\)에서 실수 함수 \\(f\\)가 \\(\\sum_{a\\in A}\\lvert f(a)\\rvert<\\infty\\)를 만족한다. 열거 순서를 바꾸면?",
      "절대수렴은 재배열에 따른 합의 불변성을 보장한다.",
      "발산할 수 있다",
      "항의 개수가 유한해진다",
      "합이 보존된다",
      "항상 합이 0이 된다"
    ],
    "en": [
      "A real function \\(f\\) on countable \\(A\\) satisfies \\(\\sum_{a\\in A}\\lvert f(a)\\rvert<\\infty\\). What happens if the enumeration changes?",
      "Absolute summability guarantees invariance under rearrangement.",
      "It may diverge",
      "There are now finitely many terms",
      "The sum is preserved",
      "The sum always becomes zero"
    ]
  },
  "ba01b.tao-a1-s8-uncountable.q01": {
    "source": [
      "임의의 집합 \\(A\\)에 대해 \\(g:A\\to\\mathcal P(A)\\)가 전사일 수 없는 이유는?",
      "\\(D=\\{a\\in A:a\\notin g(a)\\}\\)가 어떤 \\(g(a)\\)와도 같을 수 없다.",
      "멱집합이 항상 공집합이다",
      "모든 함수가 단사이다",
      "\\(A\\)는 항상 유한하다",
      "대각선 집합이 상에 없다"
    ],
    "en": [
      "Why can no map \\(g:A\\to\\mathcal P(A)\\) be surjective?",
      "The diagonal set \\(D=\\{a\\in A:a\\notin g(a)\\}\\) cannot equal any \\(g(a)\\).",
      "The power set is always empty",
      "Every function is injective",
      "\\(A\\) is always finite",
      "The diagonal set is missing from the image"
    ]
  },
  "ba01b.tao-a1-s8-uncountable.q02": {
    "source": [
      "\\(A=\\{1,2,3,4,5,6\\}\\)의 부분집합 중 1을 포함하고 2와 3 중 정확히 하나를 포함하는 집합은 몇 개인가?",
      "2와 3 중 하나를 고르고 4, 5, 6의 포함 여부를 독립적으로 정하므로 \\(2\\cdot2^3=16\\)이다."
    ],
    "en": [
      "How many subsets of \\(A=\\{1,2,3,4,5,6\\}\\) contain 1 and exactly one of 2 and 3?",
      "Choose one of 2 and 3 and independently include or exclude 4, 5, and 6, giving \\(2\\cdot2^3=16\\)."
    ]
  },
  "ba01b.tao-a1-s8-uncountable.q03": {
    "source": [
      "모든 무한 부분집합 \\(A\\subseteq\\mathbb R\\)은 비가산이다.",
      "\\(\\mathbb N\\)은 실수의 가산무한 부분집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every infinite subset \\(A\\subseteq\\mathbb R\\) is uncountable.",
      "\\(\\mathbb N\\) is a countably infinite subset of the reals.",
      "True",
      "False"
    ]
  },
  "ba01b.wade-s8-vectors.q01": {
    "source": [
      "표준 내적을 갖는 \\(\\mathbb R^3\\)에서 \\(u,v\\)가 직교한다는 조건은?",
      "직교는 내적이 0이라는 뜻이다.",
      "\\(\\|u\\|=\\|v\\|\\)",
      "\\(u=v\\)",
      "\\(u\\cdot v=0\\)",
      "\\(u+v=0\\)"
    ],
    "en": [
      "What is the condition for orthogonality of \\(u,v\\) in standard \\(\\mathbb R^3\\)?",
      "Orthogonality means their inner product is zero.",
      "\\(\\|u\\|=\\|v\\|\\)",
      "\\(u=v\\)",
      "\\(u\\cdot v=0\\)",
      "\\(u+v=0\\)"
    ]
  },
  "ba01b.wade-s8-vectors.q02": {
    "source": [
      "\\(u=(2,1,-2)\\)의 유클리드 노름을 구하라.",
      "\\(\\sqrt{4+1+4}=3\\)."
    ],
    "en": [
      "Find the Euclidean norm of \\(u=(2,1,-2)\\).",
      "\\(\\sqrt{4+1+4}=3\\)."
    ]
  },
  "ba01b.wade-s8-vectors.q03": {
    "source": [
      "\\(u=(1,2),v=(3,-1)\\)의 내적이 양수일 때 두 벡터 사이 각은?",
      "내적은 1이므로 코사인이 양수이다.",
      "예각",
      "직각",
      "둔각",
      "평각"
    ],
    "en": [
      "The dot product of \\(u=(1,2)\\) and \\(v=(3,-1)\\) is positive. What is the angle between them?",
      "The dot product is one, so the cosine is positive.",
      "Acute",
      "Right",
      "Obtuse",
      "Straight"
    ]
  },
  "ba01b.wade-s8-planes.q01": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(n=(1,-2,3)\\)에 수직이고 원점을 지나는 평면은?",
      "법선과 평면 위 벡터의 내적이 0이다.",
      "\\(x=y=z\\)",
      "\\(x-2y+3z=0\\)",
      "\\(x+2y+3z=0\\)",
      "\\(x-2y+3z=1\\)"
    ],
    "en": [
      "Which plane in \\(\\mathbb R^3\\) passes through the origin with normal \\(n=(1,-2,3)\\)?",
      "The normal has zero inner product with every vector in the plane.",
      "\\(x=y=z\\)",
      "\\(x-2y+3z=0\\)",
      "\\(x+2y+3z=0\\)",
      "\\(x-2y+3z=1\\)"
    ]
  },
  "ba01b.wade-s8-planes.q02": {
    "source": [
      "선형변환 \\(T(x,y)=(2x+y,x-3y)\\)의 \\(T(-1,2)\\)를 구하라.",
      "대입하여 \\((0,-7)\\)이다."
    ],
    "en": [
      "Find \\(T(-1,2)\\) for the linear map \\(T(x,y)=(2x+y,x-3y)\\).",
      "Substitution yields \\((0,-7)\\)."
    ]
  },
  "ba01b.wade-s8-planes.q03": {
    "source": [
      "\\(T:\\mathbb R^3\\to\\mathbb R^2\\)가 \\(T(x,y,z)=(x+y,y+z)\\)일 때 영공간은?",
      "\\(x=-y,z=-y\\)이므로 한 벡터가 생성한다.",
      "\\(\\operatorname{span}\\{(1,1,1)\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^3\\)",
      "\\(\\operatorname{span}\\{(1,-1,1)\\}\\)"
    ],
    "en": [
      "What is the kernel of \\(T:\\mathbb R^3\\to\\mathbb R^2\\), \\(T(x,y,z)=(x+y,y+z)\\)?",
      "The equations give \\(x=-y,z=-y\\), yielding a one-dimensional span.",
      "\\(\\operatorname{span}\\{(1,1,1)\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^3\\)",
      "\\(\\operatorname{span}\\{(1,-1,1)\\}\\)"
    ]
  },
  "ba01b.wade-s8-topology.q01": {
    "source": [
      "\\(A=\\{(x,y):x^2+y^2<4,\\ y\\ne0\\}\\)의 \\(\\mathbb R^2\\)에서의 폐포는?",
      "원판 내부의 빠진 지름과 원주 모두 \\(A\\)의 극한점이다.",
      "\\(\\{(x,y):x^2+y^2\\le4\\}\\)",
      "\\(A\\)",
      "\\(\\{(x,y):x^2+y^2=4\\}\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "en": [
      "What is the closure of \\(A=\\{(x,y):x^2+y^2<4,\\ y\\ne0\\}\\) in \\(\\mathbb R^2\\)?",
      "Both the missing diameter and the circle consist of limit points of \\(A\\).",
      "\\(\\{(x,y):x^2+y^2\\le4\\}\\)",
      "\\(A\\)",
      "\\(\\{(x,y):x^2+y^2=4\\}\\)",
      "\\(\\mathbb R^2\\)"
    ]
  },
  "ba01b.wade-s8-topology.q02": {
    "source": [
      "점 \\((3,4)\\)에서 직선 \\(y=1\\)까지의 최소 유클리드 거리는?",
      "직선 위 점 \\((u,1)\\)까지 거리의 제곱은 \\((u-3)^2+9\\)이며 최소 거리는 3이다."
    ],
    "en": [
      "What is the minimum Euclidean distance from \\((3,4)\\) to the line \\(y=1\\)?",
      "The squared distance to \\((u,1)\\) is \\((u-3)^2+9\\), so the minimum distance is 3."
    ]
  },
  "ba01b.wade-s8-topology.q03": {
    "source": [
      "유클리드 공간의 모든 닫힌 집합은 유계이다.",
      "\\(\\mathbb R^n\\) 자체는 \\(n\\ge1\\)에서 닫혀 있고 유계가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every closed subset of Euclidean space is bounded.",
      "\\(\\mathbb R^n\\) itself is closed and unbounded for \\(n\\ge1\\).",
      "True",
      "False"
    ]
  },
  "ba01b.wade-s9-sequences.q01": {
    "source": [
      "\\(x_n\\in\\mathbb R^m\\)이 \\(a\\)로 수렴한다는 뜻은?",
      "임의의 양의 오차에 대해 충분히 뒤의 항은 그 오차보다 가깝다.",
      "어떤 한 항만 \\(a\\)에 가까움",
      "모든 항이 \\(a\\)와 같음",
      "수열이 유계임",
      "\\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N:\\|x_n-a\\|<\\varepsilon\\)"
    ],
    "en": [
      "What does convergence of \\(x_n\\in\\mathbb R^m\\) to \\(a\\) mean?",
      "For every positive tolerance, all sufficiently late terms are closer than that tolerance.",
      "Only one term is close to \\(a\\)",
      "All terms equal \\(a\\)",
      "The sequence is bounded",
      "\\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N:\\|x_n-a\\|<\\varepsilon\\)"
    ]
  },
  "ba01b.wade-s9-sequences.q02": {
    "source": [
      "\\(n\\ge1\\)에서 \\(x_n=(2+1/n,(3n-1)/n)\\)의 극한을 정수벡터로 입력하라.",
      "성분별 극한은 2와 3이다."
    ],
    "en": [
      "For \\(n\\ge1\\), enter the limit of \\(x_n=(2+1/n,(3n-1)/n)\\) as an integer vector.",
      "The coordinate limits are 2 and 3."
    ]
  },
  "ba01b.wade-s9-sequences.q03": {
    "source": [
      "\\(\\mathbb R^m\\)의 코시 수열에 대해 반드시 성립하는 것은?",
      "유클리드 공간은 완비이므로 모든 코시 수열이 수렴한다.",
      "발산",
      "공간 안의 점으로 수렴",
      "항이 모두 같음",
      "극한이 반드시 원점"
    ],
    "en": [
      "What must hold for a Cauchy sequence in \\(\\mathbb R^m\\)?",
      "Euclidean space is complete, so every Cauchy sequence converges.",
      "Diverges",
      "Converges to a point in the space",
      "All terms are equal",
      "The limit must be the origin"
    ]
  },
  "ba01b.wade-s9-compactness.q01": {
    "source": [
      "하이네-보렐 정리에 의해 \\(K\\subseteq\\mathbb R^m\\)가 콤팩트일 필요충분조건은?",
      "유클리드 공간에서는 닫히고 유계인 것이 콤팩트성과 동치이다.",
      "닫히기만 함",
      "유계이기만 함",
      "닫히고 유계",
      "열리고 유계"
    ],
    "en": [
      "By Heine–Borel, what is necessary and sufficient for \\(K\\subseteq\\mathbb R^m\\) to be compact?",
      "In Euclidean space, closedness and boundedness together characterize compactness.",
      "Merely closed",
      "Merely bounded",
      "Closed and bounded",
      "Open and bounded"
    ]
  },
  "ba01b.wade-s9-compactness.q02": {
    "source": [
      "\\(K=[-1,2]\\times[0,3]\\) 위 \\(f(x,y)=2x-y\\)의 최댓값은?",
      "\\(x=2,y=0\\)에서 최대 4를 달성한다."
    ],
    "en": [
      "Find the maximum of \\(f(x,y)=2x-y\\) on \\(K=[-1,2]\\times[0,3]\\).",
      "The maximum 4 is attained at \\(x=2,y=0\\)."
    ]
  },
  "ba01b.wade-s9-compactness.q03": {
    "source": [
      "유계 수열이 반드시 수렴하지 않음을 보이는 \\(\\mathbb R^2\\) 수열은?",
      "짝수항과 홀수항의 극한이 서로 다르다.",
      "\\(((-1)^n,1/n)\\)",
      "\\((1/n,2/n)\\)",
      "\\((2,2)\\)",
      "\\((1+1/n,0)\\)"
    ],
    "en": [
      "Which sequence in \\(\\mathbb R^2\\) shows that boundedness does not imply convergence?",
      "The even and odd subsequences have distinct limits.",
      "\\(((-1)^n,1/n)\\)",
      "\\((1/n,2/n)\\)",
      "\\((2,2)\\)",
      "\\((1+1/n,0)\\)"
    ]
  },
  "ba01b.wade-s9-function-limits.q01": {
    "source": [
      "원점 이외에서 \\(f(x,y)=x^2y/(x^4+y^2)\\)이다. 원점 극한에 대한 올바른 판단은?",
      "\\(y=x^2\\)에서 \\(1/2\\), \\(y=0\\)에서 0이다.",
      "극한 \\(1/2\\)",
      "극한 없음",
      "극한 0",
      "극한 1"
    ],
    "en": [
      "Away from the origin let \\(f(x,y)=x^2y/(x^4+y^2)\\). What holds for its limit at the origin?",
      "Along \\(y=x^2\\) the value is \\(1/2\\); along \\(y=0\\) it is zero.",
      "Limit \\(1/2\\)",
      "No limit",
      "Limit 0",
      "Limit 1"
    ]
  },
  "ba01b.wade-s9-function-limits.q02": {
    "source": [
      "\\(\\lim_{(x,y)\\to(2,-1)}(x^2+3y)\\)를 구하라.",
      "다항식은 연속이므로 \\(4-3=1\\)이다."
    ],
    "en": [
      "Evaluate \\(\\lim_{(x,y)\\to(2,-1)}(x^2+3y)\\).",
      "Polynomials are continuous, so \\(4-3=1\\)."
    ]
  },
  "ba01b.wade-s9-function-limits.q03": {
    "source": [
      "연속 실수값 함수는 비어 있지 않은 유클리드 콤팩트 집합에서 최댓값을 달성한다.",
      "극값정리의 직접적인 결론이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A continuous real-valued function attains its maximum on a nonempty Euclidean compact set.",
      "This is the extreme value theorem.",
      "True",
      "False"
    ]
  },
  "ba01b.wade-s13-curves.q01": {
    "source": [
      "조각별 \\(C^1\\) 유향 곡선 \\(\\gamma:[a,b]\\to\\mathbb R^3\\)을 따라 연속 벡터장 \\(F\\)의 일 적분은?",
      "접선과 벡터장의 내적을 매개변수로 적분한다.",
      "\\(\\int_a^b F(\\gamma(t))\\cdot\\gamma'(t)dt\\)",
      "\\(\\int_a^b\\|F(\\gamma(t))\\|dt\\)",
      "\\(\\int_a^b\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b F(\\gamma(t))dt\\)"
    ],
    "en": [
      "What is the work integral of a continuous vector field \\(F\\) along a piecewise \\(C^1\\) oriented curve \\(\\gamma:[a,b]\\to\\mathbb R^3\\)?",
      "Integrate the dot product of the field with the tangent velocity.",
      "\\(\\int_a^b F(\\gamma(t))\\cdot\\gamma'(t)dt\\)",
      "\\(\\int_a^b\\|F(\\gamma(t))\\|dt\\)",
      "\\(\\int_a^b\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b F(\\gamma(t))dt\\)"
    ]
  },
  "ba01b.wade-s13-curves.q02": {
    "source": [
      "\\(\\gamma(t)=(2t,t)\\), \\(0\\le t\\le1\\)의 증가 방향에서 \\(F=(y,x)\\)의 일 적분은?",
      "내적은 \\(4t\\)이므로 적분은 2이다."
    ],
    "en": [
      "Find the work of \\(F=(y,x)\\) along \\(\\gamma(t)=(2t,t)\\), \\(0\\le t\\le1\\), in increasing parameter order.",
      "The dot product is \\(4t\\), giving integral 2."
    ]
  },
  "ba01b.wade-s13-curves.q03": {
    "source": [
      "\\(F=\\nabla f\\)이고 \\(f\\)가 \\(C^1\\)일 때 같은 두 끝점을 갖는 조각별 매끄러운 유향 곡선의 일 적분은?",
      "선적분 기본정리에 의해 \\(f\\)의 끝점 차이로 같다.",
      "항상 양수",
      "항상 0",
      "서로 같다",
      "곡선 길이에 비례한다"
    ],
    "en": [
      "If \\(F=\\nabla f\\) for \\(C^1\\) function \\(f\\), what holds for work along piecewise smooth curves with the same ordered endpoints?",
      "The fundamental theorem of line integrals gives the same difference of endpoint values.",
      "Always positive",
      "Always zero",
      "They are equal",
      "They are proportional to curve length"
    ]
  },
  "ba01b.wade-s13-green-gauss.q01": {
    "source": [
      "평면 영역 \\(D\\)의 양의 방향 조각별 매끄러운 경계와 근방의 \\(C^1\\) 함수 \\(P,Q\\)에 대한 그린 정리는?",
      "순환형 그린 정리의 피적분함수는 \\(Q_x-P_y\\)이다.",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(P_y-Q_x)dA\\)",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(P_x+Q_y)dA\\)",
      "\\(\\oint_{\\partial D}Pdx+Qdy=0\\) 항상",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(Q_x-P_y)dA\\)"
    ],
    "en": [
      "Which is Green's theorem for a planar region \\(D\\) with positively oriented piecewise smooth boundary and \\(C^1\\) functions \\(P,Q\\) near \\(D\\)?",
      "The circulation form of Green's theorem uses \\(Q_x-P_y\\).",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(P_y-Q_x)dA\\)",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(P_x+Q_y)dA\\)",
      "\\(\\oint_{\\partial D}Pdx+Qdy=0\\) always",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(Q_x-P_y)dA\\)"
    ]
  },
  "ba01b.wade-s13-green-gauss.q02": {
    "source": [
      "단위 정육면체 \\([0,1]^3\\)의 바깥 방향 경계에서 \\(F=(2x,3y,-z)\\)의 총 플럭스는?",
      "발산은 \\(2+3-1=4\\)이며 부피가 1이다."
    ],
    "en": [
      "Find the outward flux of \\(F=(2x,3y,-z)\\) across the boundary of the unit cube \\([0,1]^3\\).",
      "The divergence is \\(2+3-1=4\\), and the volume is one."
    ]
  },
  "ba01b.wade-s13-green-gauss.q03": {
    "source": [
      "직사각형 \\([0,2]\\times[0,3]\\)의 반시계 방향 경계에서 \\(\\oint (x-y)dx+(2x+y)dy\\)는?",
      "그린 정리로 \\(Q_x-P_y=3\\)이고 넓이는 6이므로 18이다.",
      "0",
      "18",
      "-18",
      "6"
    ],
    "en": [
      "Evaluate \\(\\oint (x-y)dx+(2x+y)dy\\) around the counterclockwise boundary of \\([0,2]\\times[0,3]\\).",
      "Green's theorem gives \\(Q_x-P_y=3\\) and area 6, hence 18.",
      "0",
      "18",
      "-18",
      "6"
    ]
  },
  "ba01b.wade-s13-stokes.q01": {
    "source": [
      "\\(S=[0,2]\\times[0,1]\\times\\{0\\}\\)에 위쪽 법선을 주고 \\(F=(-y,2x,z)\\)라 하자. 유도된 경계의 순환은?",
      "회전의 세 번째 성분은 3이고 넓이는 2이므로 스토크스 정리에 의해 6이다.",
      "3",
      "0",
      "6",
      "-6"
    ],
    "en": [
      "Let \\(S=[0,2]\\times[0,1]\\times\\{0\\}\\) have upward normal and \\(F=(-y,2x,z)\\). What is the circulation along its induced boundary?",
      "The third curl component is 3 and the area is 2, so Stokes' theorem gives 6.",
      "3",
      "0",
      "6",
      "-6"
    ]
  },
  "ba01b.wade-s13-stokes.q02": {
    "source": [
      "\\(F=(0,4x,0)\\)의 회전 \\(\\nabla\\times F\\)의 세 번째 성분은?",
      "\\(\\partial_x(4x)-\\partial_y0=4\\)."
    ],
    "en": [
      "Find the third component of \\(\\nabla\\times F\\) for \\(F=(0,4x,0)\\).",
      "\\(\\partial_x(4x)-\\partial_y0=4\\)."
    ]
  },
  "ba01b.wade-s13-stokes.q03": {
    "source": [
      "스토크스 정리에서 유향 곡면의 방향을 뒤집으면 유도된 경계 방향도 뒤집힌다.",
      "경계 방향은 곡면 방향에 의해 결정된다.",
      "참",
      "거짓"
    ],
    "en": [
      "In Stokes' theorem, reversing the surface orientation reverses the induced boundary orientation.",
      "The boundary orientation is induced by the surface orientation.",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s9-metric-continuity.q01": {
    "source": [
      "거리공간 \\((X,d_X),(Y,d_Y)\\) 사이 함수 \\(f\\)가 \\(a\\in X\\)에서 연속이라는 조건은?",
      "입력 거리의 작은 변화로 출력 거리의 임의의 오차를 보장한다.",
      "\\(f\\)가 전사",
      "\\(\\forall\\varepsilon>0\\ \\exists\\delta>0:d_X(x,a)<\\delta\\Rightarrow d_Y(f(x),f(a))<\\varepsilon\\)",
      "모든 \\(x\\)에 대해 \\(f(x)=f(a)\\)",
      "\\(d_Y(f(x),f(a))=d_X(x,a)\\)"
    ],
    "en": [
      "Which condition defines continuity of \\(f\\) at \\(a\\in X\\) between metric spaces \\((X,d_X),(Y,d_Y)\\)?",
      "Small input distances must guarantee any prescribed output tolerance.",
      "\\(f\\) is surjective",
      "\\(\\forall\\varepsilon>0\\ \\exists\\delta>0:d_X(x,a)<\\delta\\Rightarrow d_Y(f(x),f(a))<\\varepsilon\\)",
      "\\(f(x)=f(a)\\) for all \\(x\\)",
      "\\(d_Y(f(x),f(a))=d_X(x,a)\\)"
    ]
  },
  "ba01b.zorich2-s9-metric-continuity.q02": {
    "source": [
      "표준 거리의 실수 전체에서 \\(f(x)=5x-1\\)에 대해 최적의 전역 Lipschitz 상수를 \\(L\\)이라 하자. \\(1/L\\)은?",
      "두 점의 출력 거리와 입력 거리의 비가 5이다."
    ],
    "en": [
      "For \\(f(x)=5x-1\\) on the real line with the usual metric, let \\(L\\) be the optimal global Lipschitz constant. Find \\(1/L\\).",
      "The ratio of output to input distances is 5 for distinct points."
    ]
  },
  "ba01b.zorich2-s9-metric-continuity.q03": {
    "source": [
      "거리공간 사이 연속함수 \\(f:X\\to Y\\)에 대해 \\(V\\subseteq Y\\)가 닫혔다면?",
      "열린집합 역상 특성을 여집합에 적용한다.",
      "\\(f^{-1}(V)\\)는 반드시 열림",
      "닫힌 집합의 상은 항상 닫힘",
      "\\(f^{-1}(V)\\)는 반드시 공집합",
      "\\(f^{-1}(V)\\)는 닫힘"
    ],
    "en": [
      "If \\(f:X\\to Y\\) is continuous between metric spaces and \\(V\\subseteq Y\\) is closed, what follows?",
      "Apply the open-preimage characterization to complements.",
      "\\(f^{-1}(V)\\) must be open",
      "Images of closed sets are always closed",
      "\\(f^{-1}(V)\\) must be empty",
      "\\(f^{-1}(V)\\) is closed"
    ]
  },
  "ba01b.zorich2-s9-compact-connected.q01": {
    "source": [
      "콤팩트 거리공간 \\(X\\)의 연속상 \\(f(X)\\)는?",
      "열린 덮개의 역상을 이용해 유한 부분덮개를 얻는다.",
      "콤팩트",
      "반드시 유한",
      "반드시 열림",
      "반드시 이산"
    ],
    "en": [
      "What holds for the continuous image \\(f(X)\\) of a compact metric space \\(X\\)?",
      "Pulling back an open cover gives a finite subcover.",
      "Compact",
      "Necessarily finite",
      "Necessarily open",
      "Necessarily discrete"
    ]
  },
  "ba01b.zorich2-s9-compact-connected.q02": {
    "source": [
      "\\(f(x)=x^2-4x+5\\)가 \\([0,4]\\)에서 갖는 최솟값은?",
      "\\((x-2)^2+1\\)로 쓰면 최솟값은 1이다."
    ],
    "en": [
      "Find the minimum of \\(f(x)=x^2-4x+5\\) on \\([0,4]\\).",
      "Writing \\((x-2)^2+1\\) gives minimum 1."
    ]
  },
  "ba01b.zorich2-s9-compact-connected.q03": {
    "source": [
      "연결 공간 \\(X\\)에서 연속함수 \\(f:X\\to\\mathbb R\\)가 값 -2와 3을 모두 취한다면?",
      "연속상은 연결이고 실수의 연결 부분집합은 구간이다.",
      "반드시 전사",
      "값은 두 개뿐",
      "0도 취한다",
      "반드시 단사"
    ],
    "en": [
      "If a continuous function \\(f:X\\to\\mathbb R\\) on a connected space takes both values -2 and 3, what follows?",
      "Continuous images are connected, and connected subsets of the reals are intervals.",
      "It must be surjective",
      "It takes only two values",
      "It also takes value zero",
      "It must be injective"
    ]
  },
  "ba01b.zorich2-s9-uniform-homeomorphism.q01": {
    "source": [
      "표준 거리의 \\(\\mathbb R\\)에서 연속이지만 균등연속이 아닌 함수는?",
      "\\(x^2\\)에서 \\(x_n=n,y_n=n+1/n\\)의 입력 거리는 0으로 가지만 출력 차이는 2로 간다.",
      "\\(f(x)=3x\\)",
      "\\(f(x)=\\sin x\\)",
      "\\(f(x)=0\\)",
      "\\(f(x)=x^2\\)"
    ],
    "en": [
      "Which continuous function on the usual real line is not uniformly continuous?",
      "For \\(x^2\\), take \\(x_n=n,y_n=n+1/n\\); input distance tends to zero but output difference tends to 2.",
      "\\(f(x)=3x\\)",
      "\\(f(x)=\\sin x\\)",
      "\\(f(x)=0\\)",
      "\\(f(x)=x^2\\)"
    ]
  },
  "ba01b.zorich2-s9-uniform-homeomorphism.q02": {
    "source": [
      "보통 거리에서 위상동형 \\(f:\\mathbb R\\to\\mathbb R\\), \\(f(x)=2x+3\\)의 \\(f^{-1}(11)\\)은?",
      "\\(2x+3=11\\)에서 \\(x=4\\)이다."
    ],
    "en": [
      "Find \\(f^{-1}(11)\\) for the homeomorphism \\(f:\\mathbb R\\to\\mathbb R\\), \\(f(x)=2x+3\\).",
      "Solving \\(2x+3=11\\) gives \\(x=4\\)."
    ]
  },
  "ba01b.zorich2-s9-uniform-homeomorphism.q03": {
    "source": [
      "콤팩트 거리공간에서 거리공간으로 가는 연속함수는 균등연속이다.",
      "하이네-칸토어 정리이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A continuous map from a compact metric space to a metric space is uniformly continuous.",
      "This is the Heine–Cantor theorem.",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s13-scalar-line.q01": {
    "source": [
      "정칙인 \\(C^1\\) 곡선 \\(\\gamma:[a,b]\\to\\mathbb R^3\\) 위 연속함수 \\(f\\)의 스칼라 선적분은?",
      "호길이 요소는 \\(ds=\\|\\gamma'(t)\\|dt\\)이다.",
      "\\(\\int_a^b\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b f(\\gamma'(t))dt\\)",
      "\\(\\int_a^b f(\\gamma(t))\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b f(\\gamma(t))dt\\)"
    ],
    "en": [
      "What is the scalar line integral of continuous \\(f\\) along a regular \\(C^1\\) curve \\(\\gamma:[a,b]\\to\\mathbb R^3\\)?",
      "The arc length element is \\(ds=\\|\\gamma'(t)\\|dt\\).",
      "\\(\\int_a^b\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b f(\\gamma'(t))dt\\)",
      "\\(\\int_a^b f(\\gamma(t))\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b f(\\gamma(t))dt\\)"
    ]
  },
  "ba01b.zorich2-s13-scalar-line.q02": {
    "source": [
      "\\(\\gamma(t)=(3t,4t)\\), \\(0\\le t\\le2\\) 위 \\(f(x,y)=x\\)의 스칼라 선적분은?",
      "속력은 5이고 적분은 \\(\\int_0^2 15t\\,dt=30\\)이다."
    ],
    "en": [
      "Compute the scalar line integral of \\(f(x,y)=x\\) along \\(\\gamma(t)=(3t,4t)\\), \\(0\\le t\\le2\\).",
      "Speed is 5, giving \\(\\int_0^2 15t\\,dt=30\\)."
    ]
  },
  "ba01b.zorich2-s13-scalar-line.q03": {
    "source": [
      "동일한 정칙 곡선을 반대 방향으로 매개화할 때 스칼라 선적분 \\(\\int_\\gamma f\\,ds\\)는?",
      "호길이 요소에는 방향 부호가 없다.",
      "값이 그대로다",
      "부호가 바뀐다",
      "항상 0이다",
      "값이 두 배가 된다"
    ],
    "en": [
      "What happens to \\(\\int_\\gamma f\\,ds\\) when the same regular curve is parametrized in the opposite direction?",
      "The arc length element carries no orientation sign.",
      "It is unchanged",
      "Its sign reverses",
      "It is always zero",
      "It doubles"
    ]
  },
  "ba01b.zorich2-s13-oriented-line.q01": {
    "source": [
      "조각별 매끄러운 유향 곡선에서 \\(\\int_\\gamma Pdx+Qdy\\)를 계산하는 올바른 표현은? \\(\\gamma(t)=(x(t),y(t))\\), \\(a\\le t\\le b\\), \\(P,Q\\)는 연속이다.",
      "각 좌표 미분을 매개변수에 대해 당긴다.",
      "\\(\\int_a^b(x'+y')dt\\)",
      "\\(\\int_a^b(P(\\gamma)x'+Q(\\gamma)y')dt\\)",
      "\\(\\int_a^b(P(\\gamma)+Q(\\gamma))dt\\)",
      "\\(\\int_a^b(P(\\gamma)x+Q(\\gamma)y)dt\\)"
    ],
    "en": [
      "For a piecewise smooth oriented curve \\(\\gamma(t)=(x(t),y(t))\\), \\(a\\le t\\le b\\), and continuous \\(P,Q\\), which expression computes \\(\\int_\\gamma Pdx+Qdy\\)?",
      "Pull back each coordinate differential to the parameter interval.",
      "\\(\\int_a^b(x'+y')dt\\)",
      "\\(\\int_a^b(P(\\gamma)x'+Q(\\gamma)y')dt\\)",
      "\\(\\int_a^b(P(\\gamma)+Q(\\gamma))dt\\)",
      "\\(\\int_a^b(P(\\gamma)x+Q(\\gamma)y)dt\\)"
    ]
  },
  "ba01b.zorich2-s13-oriented-line.q02": {
    "source": [
      "\\(\\gamma(t)=(t^2,t)\\), \\(0\\le t\\le1\\) 증가 방향에서 \\(\\int_\\gamma x\\,dy\\)는?",
      "\\(dy=dt\\)이므로 \\(\\int_0^1t^2dt=1/3\\)이다."
    ],
    "en": [
      "Evaluate \\(\\int_\\gamma x\\,dy\\) for \\(\\gamma(t)=(t^2,t)\\), \\(0\\le t\\le1\\), in increasing parameter order.",
      "Since \\(dy=dt\\), the integral is \\(\\int_0^1t^2dt=1/3\\)."
    ]
  },
  "ba01b.zorich2-s13-oriented-line.q03": {
    "source": [
      "\\([0,3]\\times[0,1]\\)의 반시계 경계에서 \\(\\oint (2y\\,dx-x\\,dy)\\)는?",
      "그린 정리로 \\(-1-2=-3\\)을 넓이 3에 곱한다.",
      "9",
      "-3",
      "0",
      "-9"
    ],
    "en": [
      "Evaluate \\(\\oint (2y\\,dx-x\\,dy)\\) around the counterclockwise boundary of \\([0,3]\\times[0,1]\\).",
      "Green's theorem multiplies \\(-1-2=-3\\) by area 3.",
      "9",
      "-3",
      "0",
      "-9"
    ]
  },
  "ba01b.zorich2-s13-surfaces.q01": {
    "source": [
      "\\(r(u,v)=(u,v,u+2v)\\), \\((u,v)\\in[0,1]^2\\)인 곡면의 넓이는?",
      "\\(r_u\\times r_v=(-1,-2,1)\\)의 노름은 \\(\\sqrt6\\)이다.",
      "\\(\\sqrt6\\)",
      "6",
      "3",
      "1"
    ],
    "en": [
      "Find the area of the surface \\(r(u,v)=(u,v,u+2v)\\), \\((u,v)\\in[0,1]^2\\).",
      "The norm of \\(r_u\\times r_v=(-1,-2,1)\\) is \\(\\sqrt6\\).",
      "\\(\\sqrt6\\)",
      "6",
      "3",
      "1"
    ]
  },
  "ba01b.zorich2-s13-surfaces.q02": {
    "source": [
      "\\(z=2\\), \\(0\\le x\\le3\\), \\(0\\le y\\le2\\)인 평면 조각에서 벡터장 \\(F=(1,0,2x+y)\\)의 위쪽 플럭스는?",
      "위쪽 법선과의 내적은 \\(2x+y\\)이며 이중적분은 \\(18+6=24\\)이다."
    ],
    "en": [
      "Find the upward flux of \\(F=(1,0,2x+y)\\) through \\(z=2\\), \\(0\\le x\\le3\\), \\(0\\le y\\le2\\).",
      "The dot product with the upward unit normal is \\(2x+y\\); its double integral is \\(18+6=24\\)."
    ]
  },
  "ba01b.zorich2-s13-surfaces.q03": {
    "source": [
      "유향 곡면의 법선 방향을 뒤집어도 모든 벡터장의 플럭스는 그대로이다.",
      "플럭스는 부호가 반전되며 0이 아닌 경우 값이 달라진다.",
      "참",
      "거짓"
    ],
    "en": [
      "Reversing the normal orientation of a surface leaves the flux of every vector field unchanged.",
      "Flux changes sign and hence changes value whenever it is nonzero.",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s14-differential-operators.q01": {
    "source": [
      "표준 직교 좌표의 \\(C^1\\) 벡터장 \\(F=(P,Q,R)\\)의 발산은?",
      "발산은 각 성분의 대응 좌표 편미분의 합이다.",
      "\\(P_y+Q_z+R_x\\)",
      "\\(P_xQ_yR_z\\)",
      "\\(P+Q+R\\)",
      "\\(P_x+Q_y+R_z\\)"
    ],
    "en": [
      "What is the divergence of a \\(C^1\\) field \\(F=(P,Q,R)\\) in standard Cartesian coordinates?",
      "Divergence sums the coordinate-matched partial derivatives.",
      "\\(P_y+Q_z+R_x\\)",
      "\\(P_xQ_yR_z\\)",
      "\\(P+Q+R\\)",
      "\\(P_x+Q_y+R_z\\)"
    ]
  },
  "ba01b.zorich2-s14-differential-operators.q02": {
    "source": [
      "\\(f(x,y,z)=xy+2z^2\\)의 \\((2,3,1)\\)에서의 기울기를 구하라.",
      "\\(\\nabla f=(y,x,4z)\\)이므로 \\((3,2,4)\\)이다."
    ],
    "en": [
      "Find the gradient of \\(f(x,y,z)=xy+2z^2\\) at \\((2,3,1)\\).",
      "\\(\\nabla f=(y,x,4z)\\) gives \\((3,2,4)\\)."
    ]
  },
  "ba01b.zorich2-s14-differential-operators.q03": {
    "source": [
      "\\(C^2\\) 스칼라 함수 \\(f\\) (\\(\\mathbb R^3\\)의 열린 집합 위)에 대해 항상 성립하는 것은?",
      "혼합 편미분이 교환되므로 기울기의 회전은 0이다.",
      "\\(\\Delta f=f\\)",
      "\\(\\nabla\\times\\nabla f=0\\)",
      "\\(\\Delta f=0\\)",
      "\\(\\nabla f=0\\)"
    ],
    "en": [
      "What always holds for a \\(C^2\\) scalar function \\(f\\) on an open subset of \\(\\mathbb R^3\\)?",
      "Equality of mixed partials makes the curl of a gradient zero.",
      "\\(\\Delta f=f\\)",
      "\\(\\nabla\\times\\nabla f=0\\)",
      "\\(\\Delta f=0\\)",
      "\\(\\nabla f=0\\)"
    ]
  },
  "ba01b.zorich2-s14-potential-fields.q01": {
    "source": [
      "열린 영역의 벡터장 \\(F\\)가 스칼라 퍼텐셜을 갖는다는 것은?",
      "미분 가능한 스칼라 함수의 기울기로 표현된다는 뜻이다.",
      "\\(F\\)가 상수",
      "\\(F\\)의 발산이 1",
      "어떤 \\(f\\)에 대해 \\(F=\\nabla f\\)",
      "\\(F\\)의 각 성분이 양수"
    ],
    "en": [
      "What does it mean for a field \\(F\\) on an open region to admit a scalar potential?",
      "It can be expressed as the gradient of a differentiable scalar function.",
      "\\(F\\) is constant",
      "The divergence is one",
      "\\(F=\\nabla f\\) for some \\(f\\)",
      "Every component is positive"
    ]
  },
  "ba01b.zorich2-s14-potential-fields.q02": {
    "source": [
      "\\(F=(2x+y,x+4y)\\)인 평면 벡터장의 퍼텐셜 \\(f\\)를 \\(f(0,0)=0\\)으로 정할 때 \\(f(2,1)\\)은?",
      "\\(f=x^2+xy+2y^2\\)이므로 \\(4+2+2=8\\)이다."
    ],
    "en": [
      "For the planar field \\(F=(2x+y,x+4y)\\), normalize its potential by \\(f(0,0)=0\\). Find \\(f(2,1)\\).",
      "\\(f=x^2+xy+2y^2\\) gives \\(4+2+2=8\\)."
    ]
  },
  "ba01b.zorich2-s14-potential-fields.q03": {
    "source": [
      "\\(\\mathbb R^2\\)에서 발산은 0이지만 스칼라 퍼텐셜이 존재하지 않는 벡터장은?",
      "\\((y,-x)\\)의 발산은 0이지만 \\(Q_x-P_y=-2\\)이므로 기울기장이 아니다.",
      "\\((y,-x)\\)",
      "\\((x,-y)\\)",
      "\\((y,x)\\)",
      "\\((1,0)\\)"
    ],
    "en": [
      "Which vector field on \\(\\mathbb R^2\\) has zero divergence but admits no scalar potential?",
      "The divergence of \\((y,-x)\\) is zero, but \\(Q_x-P_y=-2\\), so it is not a gradient field.",
      "\\((y,-x)\\)",
      "\\((x,-y)\\)",
      "\\((y,x)\\)",
      "\\((1,0)\\)"
    ]
  },
  "ba01b.zorich2-s14-flux-identities.q01": {
    "source": [
      "원점 중심의 반지름 2인 공 \\(B\\)의 바깥 방향 경계에서 \\(F=(x,2y,3z)\\)의 플럭스는?",
      "발산은 6이고 공의 부피는 \\(32\\pi/3\\)이므로 \\(64\\pi\\)이다.",
      "\\(0\\)",
      "\\(64\\pi\\)",
      "\\(32\\pi\\)",
      "\\(16\\pi\\)"
    ],
    "en": [
      "Find the outward flux of \\(F=(x,2y,3z)\\) across the boundary of the radius-2 ball \\(B\\) centered at the origin.",
      "Divergence is 6 and volume is \\(32\\pi/3\\), giving \\(64\\pi\\).",
      "\\(0\\)",
      "\\(64\\pi\\)",
      "\\(32\\pi\\)",
      "\\(16\\pi\\)"
    ]
  },
  "ba01b.zorich2-s14-flux-identities.q02": {
    "source": [
      "\\(f(x,y,z)=2x^2-y^2+3z^2\\)의 라플라시안은?",
      "\\(4-2+6=8\\)이다."
    ],
    "en": [
      "Find the Laplacian of \\(f(x,y,z)=2x^2-y^2+3z^2\\).",
      "\\(4-2+6=8\\)."
    ]
  },
  "ba01b.zorich2-s14-flux-identities.q03": {
    "source": [
      "\\(\\mathbb R^3\\)의 열린 집합 위 \\(C^2\\) 벡터장 \\(F\\)에 대해 \\(\\nabla\\cdot(\\nabla\\times F)=0\\)이다.",
      "혼합 편미분 항이 쌍으로 소거된다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a \\(C^2\\) vector field \\(F\\) on an open subset of \\(\\mathbb R^3\\), \\(\\nabla\\cdot(\\nabla\\times F)=0\\).",
      "Mixed partial derivatives cancel in pairs.",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s15-orientation-pullback.q01": {
    "source": [
      "유향 \\(k\\)차원 매끄러운 다양체에서 적분할 수 있는 형식의 차수는? 여기서는 일반적인 다양체 전체 위의 미분형식 적분을 뜻한다.",
      "적분은 다양체 차원과 같은 차수의 형식에 정의된다.",
      "\\(k\\)",
      "\\(k-1\\)",
      "\\(2k\\)",
      "항상 0"
    ],
    "en": [
      "What degree must a differential form have for ordinary integration over an oriented smooth \\(k\\)-manifold itself?",
      "Integration is defined for forms of degree equal to the manifold dimension.",
      "\\(k\\)",
      "\\(k-1\\)",
      "\\(2k\\)",
      "Always zero"
    ]
  },
  "ba01b.zorich2-s15-orientation-pullback.q02": {
    "source": [
      "\\(r(u,v)=(2u,v,u-v)\\)에 대해 \\(r^*(dx\\wedge dz)=c\\,du\\wedge dv\\)의 \\(c\\)는?",
      "\\(2du\\wedge(du-dv)=-2du\\wedge dv\\)이다."
    ],
    "en": [
      "For \\(r(u,v)=(2u,v,u-v)\\), find \\(c\\) in \\(r^*(dx\\wedge dz)=c\\,du\\wedge dv\\).",
      "\\(2du\\wedge(du-dv)=-2du\\wedge dv\\)."
    ]
  },
  "ba01b.zorich2-s15-orientation-pullback.q03": {
    "source": [
      "매끄러운 사상 \\(F:M\\to N\\)과 매끄러운 형식 \\(\\omega\\)에 대해 성립하는 것은?",
      "외미분은 당김형식 연산과 교환한다.",
      "\\(F^*\\omega=0\\) 항상",
      "\\(d(F^*\\omega)=0\\) 항상",
      "\\(d(F^*\\omega)=F^*(d\\omega)\\)",
      "\\(d(F^*\\omega)=-F^*(d\\omega)\\) 항상"
    ],
    "en": [
      "For smooth \\(F:M\\to N\\) and smooth form \\(\\omega\\), which identity holds?",
      "Exterior differentiation commutes with pullback.",
      "\\(F^*\\omega=0\\) always",
      "\\(d(F^*\\omega)=0\\) always",
      "\\(d(F^*\\omega)=F^*(d\\omega)\\)",
      "\\(d(F^*\\omega)=-F^*(d\\omega)\\) always"
    ]
  },
  "ba01b.zorich2-s15-integration.q01": {
    "source": [
      "유향 다양체에서 좌표계로 정의한 적분을 전역으로 결합할 때 일반적으로 쓰는 도구는?",
      "단위 분할은 국소 적분의 합을 구성하며 중복을 조절한다.",
      "직교 기저만",
      "푸리에 변환",
      "한 점에서의 미분",
      "단위 분할"
    ],
    "en": [
      "What tool is commonly used to combine chartwise integrals into a global integral on an oriented manifold?",
      "A partition of unity combines local integrals while accounting for overlaps.",
      "Only an orthonormal basis",
      "Fourier transform",
      "Derivative at a single point",
      "Partition of unity"
    ]
  },
  "ba01b.zorich2-s15-integration.q02": {
    "source": [
      "\\(r(u,v)=(u,v,u^2)\\), \\((u,v)\\in[0,1]^2\\)의 \\(du\\wedge dv\\) 방향 유향 곡면에서 \\(\\int_S z\\,dx\\wedge dy\\)는?",
      "당김형식은 \\(u^2du\\wedge dv\\)이므로 \\(1/3\\)이다."
    ],
    "en": [
      "Evaluate \\(\\int_S z\\,dx\\wedge dy\\) on \\(r(u,v)=(u,v,u^2)\\), \\((u,v)\\in[0,1]^2\\), with orientation induced by \\(du\\wedge dv\\).",
      "The pullback is \\(u^2du\\wedge dv\\), giving \\(1/3\\)."
    ]
  },
  "ba01b.zorich2-s15-integration.q03": {
    "source": [
      "콤팩트 유향 경계 없는 \\(2\\)차원 다양체 \\(M\\) 위 매끄러운 1-형식 \\(\\alpha\\)에 대해 \\(\\int_M d\\alpha\\)는?",
      "스토크스 정리와 빈 경계 때문에 0이다.",
      "항상 양수",
      "0",
      "1",
      "항상 음수"
    ],
    "en": [
      "For a compact oriented boundaryless 2-manifold \\(M\\) and smooth 1-form \\(\\alpha\\), what is \\(\\int_M d\\alpha\\)?",
      "Stokes' theorem and the empty boundary give zero.",
      "Always positive",
      "0",
      "1",
      "Always negative"
    ]
  },
  "ba01b.zorich2-s15-stokes-boundary.q01": {
    "source": [
      "평면의 삼각형 \\(T=\\{(x,y):x,y\\ge0,x+y\\le2\\}\\)를 \\(dx\\wedge dy\\)로 유향화한다. 유도 경계에서 \\(\\int_{\\partial T}3x\\,dy\\)는?",
      "외미분은 \\(3dx\\wedge dy\\)이고 넓이는 2이므로 6이다.",
      "3",
      "0",
      "6",
      "-6"
    ],
    "en": [
      "Orient the triangle \\(T=\\{(x,y):x,y\\ge0,x+y\\le2\\}\\) by \\(dx\\wedge dy\\). Find \\(\\int_{\\partial T}3x\\,dy\\) with induced orientation.",
      "The exterior derivative is \\(3dx\\wedge dy\\) and the area is 2, giving 6.",
      "3",
      "0",
      "6",
      "-6"
    ]
  },
  "ba01b.zorich2-s15-stokes-boundary.q02": {
    "source": [
      "구간 \\([1,3]\\)에 증가 방향을 주고 0-형식 \\(f(t)=t^2\\)를 정의한다. \\(\\int_{[1,3]}df\\)는?",
      "경계의 부호를 적용하면 \\(f(3)-f(1)=8\\)이다."
    ],
    "en": [
      "Orient \\([1,3]\\) increasingly and let the 0-form be \\(f(t)=t^2\\). Find \\(\\int_{[1,3]}df\\).",
      "The signed boundary gives \\(f(3)-f(1)=8\\)."
    ]
  },
  "ba01b.zorich2-s15-stokes-boundary.q03": {
    "source": [
      "콤팩트 유향 다양체 위 최고차 형식의 적분은 다양체 방향을 반대로 하면 부호가 바뀐다.",
      "방향을 반전하면 모든 유향 좌표 적분의 부호가 반전된다.",
      "참",
      "거짓"
    ],
    "en": [
      "The integral of a top-degree form on a compact oriented manifold changes sign when the orientation is reversed.",
      "Reversing orientation reverses the sign of each oriented chart integral.",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s16-uniform-convergence.q01": {
    "source": [
      "집합 \\(E\\)에서 실수값 함수열 \\(f_n\\)이 \\(f\\)로 균등수렴한다는 조건은?",
      "하나의 \\(N\\)이 모든 \\(x\\in E\\)에 대해 동시에 작동해야 한다.",
      "각 \\(n\\)에 대해 한 점에서만 오차가 작다",
      "\\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N\\ \\forall x\\in E:\\lvert f_n(x)-f(x)\\rvert<\\varepsilon\\)",
      "\\(N\\)이 각 \\(x\\)에 의존해도 된다",
      "모든 \\(f_n\\)이 연속이다"
    ],
    "en": [
      "Which condition defines uniform convergence of real functions \\(f_n\\) to \\(f\\) on \\(E\\)?",
      "A single \\(N\\) must work simultaneously for all \\(x\\in E\\).",
      "The error is small at only one point for each \\(n\\)",
      "\\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N\\ \\forall x\\in E:\\lvert f_n(x)-f(x)\\rvert<\\varepsilon\\)",
      "\\(N\\) may depend on each \\(x\\)",
      "All \\(f_n\\) are continuous"
    ]
  },
  "ba01b.zorich2-s16-uniform-convergence.q02": {
    "source": [
      "\\(f_n(x)=x/(n+2)\\), \\(x\\in[0,3]\\), \\(n\\ge1\\)일 때 \\(\\sup_{x\\in[0,3]}\\lvert f_4(x)\\rvert\\)는?",
      "최댓값은 \\(x=3\\)에서 \\(3/6=1/2\\)이다."
    ],
    "en": [
      "For \\(f_n(x)=x/(n+2)\\) on \\([0,3]\\), \\(n\\ge1\\), find \\(\\sup_{x\\in[0,3]}\\lvert f_4(x)\\rvert\\).",
      "The maximum occurs at \\(x=3\\) and equals \\(3/6=1/2\\)."
    ]
  },
  "ba01b.zorich2-s16-uniform-convergence.q03": {
    "source": [
      "\\([0,1]\\)에서 \\(f_n(x)=x^n\\) (\\(n\\ge1\\))은 어떤 수렴을 하는가?",
      "점별극한은 \\([0,1)\\)에서 0, 1에서 1이다. 연속함수의 균등극한은 연속이어야 하므로 균등수렴하지 않는다.",
      "균등하게 0으로 수렴",
      "점별수렴도 하지 않음",
      "균등하게 1로 수렴",
      "점별수렴하지만 균등수렴하지 않음"
    ],
    "en": [
      "How does \\(f_n(x)=x^n\\), \\(n\\ge1\\), converge on \\([0,1]\\)?",
      "The pointwise limit is zero on \\([0,1)\\) and one at 1. It is discontinuous, so convergence cannot be uniform.",
      "Uniform convergence to zero",
      "No pointwise convergence",
      "Uniform convergence to one",
      "Pointwise but not uniform convergence"
    ]
  },
  "ba01b.zorich2-s16-series.q01": {
    "source": [
      "함수급수 \\(\\sum f_n\\)에 대해 바이어슈트라스 M 판정법의 충분조건은?",
      "각 항의 절댓값을 수렴하는 비음수 수급수의 항으로 제어한다.",
      "모든 \\(x\\)에서 \\(\\lvert f_n(x)\\rvert\\le M_n\\), \\(\\sum M_n<\\infty\\)",
      "각 \\(f_n\\)이 유계라는 조건만",
      "각 \\(f_n\\)이 연속이라는 조건만",
      "\\(M_n\\to0\\)만"
    ],
    "en": [
      "Which is sufficient for the Weierstrass M-test for \\(\\sum f_n\\)?",
      "Each term is bounded in absolute value by a term of a convergent nonnegative numerical series.",
      "\\(\\lvert f_n(x)\\rvert\\le M_n\\) for all \\(x\\), \\(\\sum M_n<\\infty\\)",
      "Only boundedness of each \\(f_n\\)",
      "Only continuity of each \\(f_n\\)",
      "Only \\(M_n\\to0\\)"
    ]
  },
  "ba01b.zorich2-s16-series.q02": {
    "source": [
      "\\(x\\in[0,1]\\)에서 \\(S(x)=\\sum_{n=1}^\\infty x^n/3^n\\)일 때 \\(S(1)\\)은?",
      "공비 \\(1/3\\)인 등비급수는 \\((1/3)/(1-1/3)=1/2\\)이다."
    ],
    "en": [
      "For \\(S(x)=\\sum_{n=1}^\\infty x^n/3^n\\) on \\([0,1]\\), find \\(S(1)\\).",
      "The geometric sum is \\((1/3)/(1-1/3)=1/2\\)."
    ]
  },
  "ba01b.zorich2-s16-series.q03": {
    "source": [
      "연속 함수열 \\(f_n:[0,2]\\to\\mathbb R\\)가 \\(f\\)로 균등수렴하고 \\(\\sup\\lvert f_n-f\\rvert\\le 1/n\\)이다. 모든 \\(n\\ge1\\)에 대해 적분 오차의 절댓값에 대한 보편적 상계는?",
      "적분 오차는 구간 길이 2와 최대 오차의 곱 이하이다.",
      "항상 0",
      "\\(1/(2n)\\)",
      "\\(2/n\\)",
      "\\(1/n^2\\)"
    ],
    "en": [
      "Continuous \\(f_n:[0,2]\\to\\mathbb R\\) converge uniformly to \\(f\\) with \\(\\sup\\lvert f_n-f\\rvert\\le1/n\\). Which is a universal bound on the absolute integral error for every \\(n\\ge1\\)?",
      "The integral error is at most interval length 2 times the maximum error.",
      "Always zero",
      "\\(1/(2n)\\)",
      "\\(2/n\\)",
      "\\(1/n^2\\)"
    ]
  },
  "ba01b.zorich2-s16-differentiation-families.q01": {
    "source": [
      "\\(f_n\\in C^1([0,1])\\), \\(f_n(0)\\) 수렴, \\(f_n'\\)가 \\(g\\)로 균등수렴할 때 반드시 성립하는 것은?",
      "기본정리로 \\(f_n(x)=f_n(0)+\\int_0^x f_n'(t)dt\\)이며 균등수렴하여 극한의 도함수는 \\(g\\)이다.",
      "\\(f_n\\)은 반드시 상수함수",
      "\\(g=0\\) 항상",
      "\\(f_n\\)은 발산",
      "\\(f_n\\)은 어떤 \\(C^1\\) 함수 \\(f\\)로 균등수렴하고 \\(f'=g\\)"
    ],
    "en": [
      "Suppose \\(f_n\\in C^1([0,1])\\), \\(f_n(0)\\) converges, and \\(f_n'\\) converges uniformly to \\(g\\). What must hold?",
      "By the fundamental theorem, \\(f_n(x)=f_n(0)+\\int_0^x f_n'(t)dt\\); the uniform limit has derivative \\(g\\).",
      "Every \\(f_n\\) is constant",
      "\\(g=0\\) always",
      "\\(f_n\\) diverges",
      "\\(f_n\\) converges uniformly to a \\(C^1\\) function \\(f\\) with \\(f'=g\\)"
    ]
  },
  "ba01b.zorich2-s16-differentiation-families.q02": {
    "source": [
      "\\(f_n(x)=2x+x^2/n\\) (\\(n\\ge1\\))의 \\([0,1]\\) 위 균등극한을 \\(f\\)라 할 때 \\(f'(1/2)\\)는?",
      "극한은 \\(f(x)=2x\\)이다."
    ],
    "en": [
      "Let \\(f\\) be the uniform limit of \\(f_n(x)=2x+x^2/n\\), \\(n\\ge1\\), on \\([0,1]\\). Find \\(f'(1/2)\\).",
      "The limit is \\(f(x)=2x\\)."
    ]
  },
  "ba01b.zorich2-s16-differentiation-families.q03": {
    "source": [
      "임의의 거리공간에서 연속 실수값 함수의 균등극한은 연속이다.",
      "삼각부등식과 한 근사함수의 연속성을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A uniform limit of continuous real-valued functions on any metric space is continuous.",
      "Use the triangle inequality and continuity of one approximating function.",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s17-proper-integrals.q01": {
    "source": [
      "\\(f\\)가 \\([0,1]\\times[0,2]\\)에서 연속일 때 \\(F(t)=\\int_0^1 f(x,t)dx\\)는 \\([0,2]\\)에서 어떤 성질을 갖는가?",
      "콤팩트 직사각형에서 \\(f\\)는 균등연속이므로 매개변수 변화에 따른 적분 오차가 0으로 간다.",
      "반드시 다항식",
      "항상 미분불가능",
      "연속이다",
      "반드시 상수"
    ],
    "en": [
      "If \\(f\\) is continuous on \\([0,1]\\times[0,2]\\), what holds for \\(F(t)=\\int_0^1 f(x,t)dx\\) on \\([0,2]\\)?",
      "Uniform continuity on the compact rectangle implies continuity of the parameter integral.",
      "Necessarily polynomial",
      "Nowhere differentiable",
      "Continuous",
      "Necessarily constant"
    ]
  },
  "ba01b.zorich2-s17-proper-integrals.q02": {
    "source": [
      "\\(F(t)=\\int_0^2(tx+1)dx\\)일 때 \\(F(3)\\)은?",
      "\\(F(t)=2t+2\\)이므로 8이다."
    ],
    "en": [
      "For \\(F(t)=\\int_0^2(tx+1)dx\\), find \\(F(3)\\).",
      "\\(F(t)=2t+2\\), giving 8."
    ]
  },
  "ba01b.zorich2-s17-proper-integrals.q03": {
    "source": [
      "\\(f\\)와 \\(\\partial_t f\\)가 \\([0,1]\\times[-1,1]\\)에서 연속이다. \\(F(t)=\\int_0^1 f(x,t)dx\\)의 내부점 도함수는?",
      "적분 기호 아래 미분 정리를 적용한다.",
      "\\(\\int_0^1\\partial_t f(x,t)dx\\)",
      "\\(f(1,t)-f(0,t)\\)",
      "\\(\\int_0^1\\partial_x f(x,t)dx\\)",
      "\\(0\\) 항상"
    ],
    "en": [
      "Assume \\(f\\) and \\(\\partial_t f\\) are continuous on \\([0,1]\\times[-1,1]\\). What is the derivative of \\(F(t)=\\int_0^1 f(x,t)dx\\) at interior points?",
      "Apply differentiation under the integral sign.",
      "\\(\\int_0^1\\partial_t f(x,t)dx\\)",
      "\\(f(1,t)-f(0,t)\\)",
      "\\(\\int_0^1\\partial_x f(x,t)dx\\)",
      "\\(0\\) always"
    ]
  },
  "ba01b.zorich2-s17-improper-integrals.q01": {
    "source": [
      "매개변수 \\(t\\in E\\)에서 이상적분 \\(\\int_0^\\infty f(x,t)dx\\)가 균등수렴한다는 뜻은? 각 유한 절단 적분은 존재한다.",
      "절단 적분이 \\(t\\)의 함수로서 균등수렴해야 한다.",
      "모든 적분값이 정수",
      "\\(F_R(t)=\\int_0^R f(x,t)dx\\)가 \\(R\\to\\infty\\)에서 \\(E\\) 위 균등수렴",
      "각 \\(t\\)에서만 수렴",
      "모든 \\(t\\)에서 \\(f(x,t)=0\\)"
    ],
    "en": [
      "What does uniform convergence of \\(\\int_0^\\infty f(x,t)dx\\) for \\(t\\in E\\) mean, assuming all finite truncations exist?",
      "The truncated integrals must converge uniformly as functions of \\(t\\).",
      "Every integral is an integer",
      "\\(F_R(t)=\\int_0^R f(x,t)dx\\) converges uniformly on \\(E\\) as \\(R\\to\\infty\\)",
      "Only pointwise convergence in \\(t\\)",
      "\\(f(x,t)=0\\) for all \\(t\\)"
    ]
  },
  "ba01b.zorich2-s17-improper-integrals.q02": {
    "source": [
      "\\(t>0\\)에서 \\(F(t)=\\int_0^\\infty e^{-tx}dx\\)일 때 \\(F(4)\\)는?",
      "절단 적분은 \\((1-e^{-tR})/t\\)이며 극한은 \\(1/t\\)이다."
    ],
    "en": [
      "For \\(t>0\\), let \\(F(t)=\\int_0^\\infty e^{-tx}dx\\). Find \\(F(4)\\).",
      "The truncated integral is \\((1-e^{-tR})/t\\), tending to \\(1/t\\)."
    ]
  },
  "ba01b.zorich2-s17-improper-integrals.q03": {
    "source": [
      "\\(F_R(t)=\\int_0^R e^{-tx}dx\\)가 \\(t>0\\)에서 \\(1/t\\)로 균등수렴하지 않는 이유는?",
      "오차 \\(e^{-tR}/t\\)는 고정된 \\(R>0\\)에서 \\(t\\to0^+\\)이면 무한대로 간다.",
      "각 \\(t>0\\)에서 적분 발산",
      "극한함수가 0",
      "오차가 항상 0",
      "최대 오차의 상한이 모든 유한 \\(R\\)에서 무한대"
    ],
    "en": [
      "Why does \\(F_R(t)=\\int_0^R e^{-tx}dx\\) fail to converge uniformly to \\(1/t\\) on \\(t>0\\)?",
      "The error \\(e^{-tR}/t\\) is unbounded as \\(t\\to0^+\\) for each fixed \\(R>0\\).",
      "The integral diverges for every \\(t>0\\)",
      "The limit function is zero",
      "The error is always zero",
      "The error supremum is infinite for every finite \\(R\\)"
    ]
  },
  "ba01b.zorich2-s17-special-functions.q01": {
    "source": [
      "\\(s>0\\)에서 \\(\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}dx\\)이다. 옳은 점화식은?",
      "부분적분으로 경계항이 사라져 \\(\\Gamma(s+1)=s\\Gamma(s)\\)를 얻는다.",
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=\\Gamma(s)/s\\)",
      "\\(\\Gamma(s+1)=\\Gamma(s)+1\\)",
      "\\(\\Gamma(s+1)=s+\\Gamma(s)\\)"
    ],
    "en": [
      "For \\(s>0\\), let \\(\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}dx\\). Which recurrence is correct?",
      "Integration by parts eliminates the boundary terms and yields \\(\\Gamma(s+1)=s\\Gamma(s)\\).",
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=\\Gamma(s)/s\\)",
      "\\(\\Gamma(s+1)=\\Gamma(s)+1\\)",
      "\\(\\Gamma(s+1)=s+\\Gamma(s)\\)"
    ]
  },
  "ba01b.zorich2-s17-special-functions.q02": {
    "source": [
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\) (\\(s>0\\))일 때 \\(\\Gamma(6)/\\Gamma(3)\\)은?",
      "점화식을 세 번 적용하면 \\(5\\cdot4\\cdot3=60\\)이다."
    ],
    "en": [
      "Given \\(\\Gamma(s+1)=s\\Gamma(s)\\) for \\(s>0\\), find \\(\\Gamma(6)/\\Gamma(3)\\).",
      "Applying the recurrence three times gives \\(5\\cdot4\\cdot3=60\\)."
    ]
  },
  "ba01b.zorich2-s17-special-functions.q03": {
    "source": [
      "모든 \\(t\\in[1,2]\\)에서 \\(0\\le e^{-tx}\\le e^{-x}\\) (\\(x\\ge0\\))이므로 \\(\\int_0^\\infty e^{-tx}dx\\)는 이 매개변수 구간에서 균등수렴한다.",
      "꼬리 적분은 \\(\\int_R^\\infty e^{-x}dx=e^{-R}\\) 이하이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Since \\(0\\le e^{-tx}\\le e^{-x}\\) for \\(t\\in[1,2]\\) and \\(x\\ge0\\), the improper integral \\(\\int_0^\\infty e^{-tx}dx\\) converges uniformly on this parameter interval.",
      "The tail integral is bounded above by \\(\\int_R^\\infty e^{-x}dx=e^{-R}\\).",
      "True",
      "False"
    ]
  },
  "ba01b.zorich2-s19-orders.q01": {
    "source": [
      "\\(x\\to0^+\\)에서 \\(f(x)=o(x^2)\\)라는 뜻은?",
      "작은 o는 비율이 0으로 수렴한다는 뜻이다.",
      "\\(f(x)/x^2\\to1\\)",
      "\\(f(x)/x^2\\)가 반드시 무한대",
      "\\(f(x)=x^2\\)",
      "\\(f(x)/x^2\\to0\\)"
    ],
    "en": [
      "What does \\(f(x)=o(x^2)\\) mean as \\(x\\to0^+\\)?",
      "Little-o means that the ratio tends to zero.",
      "\\(f(x)/x^2\\to1\\)",
      "\\(f(x)/x^2\\) necessarily tends to infinity",
      "\\(f(x)=x^2\\)",
      "\\(f(x)/x^2\\to0\\)"
    ]
  },
  "ba01b.zorich2-s19-orders.q02": {
    "source": [
      "\\(x\\to0\\)에서 \\(f(x)=3x^2+7x^4\\)일 때 \\(\\lim f(x)/x^2\\)는?",
      "비율은 \\(3+7x^2\\)이다."
    ],
    "en": [
      "For \\(f(x)=3x^2+7x^4\\), find \\(\\lim_{x\\to0}f(x)/x^2\\).",
      "The ratio is \\(3+7x^2\\)."
    ]
  },
  "ba01b.zorich2-s19-orders.q03": {
    "source": [
      "\\(x\\to0\\)에서 \\(O(x^2)\\)이지만 \\(o(x^2)\\)는 아닌 함수는?",
      "\\(x^2\\)로 나눈 비율은 1이므로 유계이나 0으로 가지 않는다.",
      "\\(0\\)",
      "\\(x^2\\)",
      "\\(x^3\\)",
      "\\(x^4\\)"
    ],
    "en": [
      "Which function is \\(O(x^2)\\) but not \\(o(x^2)\\) as \\(x\\to0\\)?",
      "Its ratio to \\(x^2\\) is one, hence bounded but not tending to zero.",
      "\\(0\\)",
      "\\(x^2\\)",
      "\\(x^3\\)",
      "\\(x^4\\)"
    ]
  },
  "ba01b.zorich2-s19-expansion-algebra.q01": {
    "source": [
      "\\(x\\to0\\)에서 \\(e^{2x}\\)의 1차 점근전개는?",
      "함숫값은 1이고 도함수는 원점에서 2이다.",
      "\\(1-2x+o(x)\\)",
      "\\(2x+o(x)\\)",
      "\\(1+2x+o(x)\\)",
      "\\(2+x+o(x)\\)"
    ],
    "en": [
      "Which is the first-order asymptotic expansion of \\(e^{2x}\\) as \\(x\\to0\\)?",
      "The value at zero is one and the derivative there is two.",
      "\\(1-2x+o(x)\\)",
      "\\(2x+o(x)\\)",
      "\\(1+2x+o(x)\\)",
      "\\(2+x+o(x)\\)"
    ]
  },
  "ba01b.zorich2-s19-expansion-algebra.q02": {
    "source": [
      "\\(\\cos(3x)=1+cx^2+o(x^2)\\) (\\(x\\to0\\))의 \\(c\\)는?",
      "코사인의 2차 항은 \\(-(3x)^2/2\\)이다."
    ],
    "en": [
      "Find \\(c\\) in \\(\\cos(3x)=1+cx^2+o(x^2)\\) as \\(x\\to0\\).",
      "The quadratic cosine term is \\(-(3x)^2/2\\)."
    ]
  },
  "ba01b.zorich2-s19-expansion-algebra.q03": {
    "source": [
      "\\(f(x)=1+2x+3x^2+o(x^2)\\)일 때 \\(x\\to0\\)에서 \\(1/f(x)\\)의 2차 전개는?",
      "\\(1+ax+bx^2\\)를 곱해 1차와 2차 계수를 0으로 놓으면 \\(a=-2,b=1\\)이다.",
      "\\(1-2x+x^2+o(x^2)\\)",
      "\\(1+2x+3x^2+o(x^2)\\)",
      "\\(1-2x-3x^2+o(x^2)\\)",
      "\\(1+2x-x^2+o(x^2)\\)"
    ],
    "en": [
      "If \\(f(x)=1+2x+3x^2+o(x^2)\\), which is the second-order expansion of \\(1/f(x)\\) as \\(x\\to0\\)?",
      "Multiplying by \\(1+ax+bx^2\\) and setting linear and quadratic coefficients to zero gives \\(a=-2,b=1\\).",
      "\\(1-2x+x^2+o(x^2)\\)",
      "\\(1+2x+3x^2+o(x^2)\\)",
      "\\(1-2x-3x^2+o(x^2)\\)",
      "\\(1+2x-x^2+o(x^2)\\)"
    ]
  },
  "ba01b.zorich2-s19-asymptotic-integrals.q01": {
    "source": [
      "\\(I(\\lambda)=\\int_0^1(1+2t)e^{-\\lambda t}dt\\)에서 \\(\\lambda\\to+\\infty\\)일 때 올바른 2항 점근전개는?",
      "무한구간 적분은 \\(1/\\lambda+2/\\lambda^2\\)이고 1 이후의 꼬리는 지수적으로 작다.",
      "\\(\\lambda^{-1}-2\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(\\lambda^{-1}+2\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(2\\lambda^{-1}+\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(1+2\\lambda^{-1}+o(\\lambda^{-1})\\)"
    ],
    "en": [
      "For \\(I(\\lambda)=\\int_0^1(1+2t)e^{-\\lambda t}dt\\), which is the two-term expansion as \\(\\lambda\\to+\\infty\\)?",
      "Extending to infinity gives \\(1/\\lambda+2/\\lambda^2\\); the omitted tail beyond one is exponentially small.",
      "\\(\\lambda^{-1}-2\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(\\lambda^{-1}+2\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(2\\lambda^{-1}+\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(1+2\\lambda^{-1}+o(\\lambda^{-1})\\)"
    ]
  },
  "ba01b.zorich2-s19-asymptotic-integrals.q02": {
    "source": [
      "\\(\\lambda>0\\)에서 \\(J(\\lambda)=\\int_0^\\infty 5e^{-\\lambda t}dt\\)이다. \\(\\lim_{\\lambda\\to\\infty}\\lambda J(\\lambda)\\)는?",
      "적분은 정확히 \\(5/\\lambda\\)이다."
    ],
    "en": [
      "For \\(\\lambda>0\\), let \\(J(\\lambda)=\\int_0^\\infty 5e^{-\\lambda t}dt\\). Find \\(\\lim_{\\lambda\\to\\infty}\\lambda J(\\lambda)\\).",
      "The integral is exactly \\(5/\\lambda\\)."
    ]
  },
  "ba01b.zorich2-s19-asymptotic-integrals.q03": {
    "source": [
      "\\(x\\to0^+\\)에서 \\(r(x)=o(x^3)\\)이면 \\(r(x)=o(x^2)\\)이다.",
      "\\(r(x)/x^2=x(r(x)/x^3)\\to0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(r(x)=o(x^3)\\) as \\(x\\to0^+\\), then \\(r(x)=o(x^2)\\).",
      "\\(r(x)/x^2=x(r(x)/x^3)\\to0\\).",
      "True",
      "False"
    ]
  }
});
