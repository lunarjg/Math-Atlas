// English presentation for earlier basic-analysis questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ca-function-space.legacy-1": {
    "source": [
      "C([0,1])에 상한노름을 주면 f(x)=x²와 g(x)=x의 거리는?",
      "x−x²=1/4−(x−1/2)²의 최댓값은 1/4이다.",
      "1/4",
      "1",
      "1/2"
    ],
    "en": [
      "With the supremum norm on \\(C([0,1])\\), what is the distance between \\(f(x)=x^2\\) and \\(g(x)=x\\)?",
      "On \\([0,1]\\), \\(x-x^2=1/4-(x-1/2)^2\\) has maximum \\(1/4\\).",
      "\\(1/4\\)",
      "\\(1\\)",
      "\\(1/2\\)"
    ]
  },
  "ca-function-space.legacy-2": {
    "source": [
      "콤팩트 거리공간에서 아르첼라–아스콜리 정리로 실수 연속함수열의 균등수렴 부분열을 얻는 충분조건은?",
      "정의역 전체에 공통인 유계성과 연속성 제어가 필요하다.",
      "균등유계이고 동등연속이다",
      "함수 하나하나가 유계이다",
      "모든 함수가 미분 가능하다"
    ],
    "en": [
      "On a compact metric space, which condition lets the Arzelà–Ascoli theorem yield a uniformly convergent subsequence of real-valued continuous functions?",
      "The theorem uses bounds and continuity control common to the sequence on the whole domain.",
      "The sequence is uniformly bounded and equicontinuous.",
      "Each function is bounded individually.",
      "Each function is differentiable."
    ]
  },
  "ca-function-space.legacy-3": {
    "source": [
      "[0,1]에서 임의의 실수 연속함수를 상한노름으로 원하는 만큼 가깝게 근사할 수 있는 것은?",
      "바이어슈트라스 다항 근사 정리를 적용한다.",
      "다항함수",
      "상수함수만",
      "정수값 연속함수만"
    ],
    "en": [
      "Which class of functions can approximate any real continuous function on \\([0,1]\\) arbitrarily closely in the supremum norm?",
      "Apply the Weierstrass approximation theorem.",
      "Polynomials",
      "Only constant functions",
      "Only integer-valued continuous functions"
    ]
  },
  "ca-function-space.legacy-4": {
    "source": [
      "C([0,1])에서 상한노름 코시 수열의 극한은 어디에 속하는가?",
      "점별로 극한을 만들면 코시 조건이 균등수렴을 주고 극한도 연속이다.",
      "C([0,1])",
      "반드시 유한차 다항식 공간",
      "반드시 미분 가능한 함수 공간"
    ],
    "en": [
      "Where does the limit of a supremum-norm Cauchy sequence in \\(C([0,1])\\) belong?",
      "Take the pointwise limit first. The Cauchy condition gives uniform convergence, so the limit is continuous.",
      "\\(C([0,1])\\)",
      "Necessarily a finite-dimensional polynomial space",
      "Necessarily the space of differentiable functions"
    ]
  },
  "ca-function-space.legacy-5": {
    "source": [
      "비어 있지 않은 완비 거리공간에서 가산 개의 조밀한 열린집합의 교집합은?",
      "베르 범주 정리의 조밀한 열린집합 형태다.",
      "조밀하다",
      "반드시 열린집합이다",
      "항상 공집합이다"
    ],
    "en": [
      "In a nonempty complete metric space, what can be said about a countable intersection of dense open sets?",
      "This is the dense-open-set form of the Baire category theorem.",
      "It is dense.",
      "It is necessarily open.",
      "It is always empty."
    ]
  },
  "ca-lebesgue.legacy-1": {
    "source": [
      "[0,1]의 유리수 지시함수의 르베그 적분은?",
      "유리수는 가산집합이므로 르베그 측도가 0이다.",
      "0",
      "1",
      "존재하지 않는다"
    ],
    "en": [
      "What is the Lebesgue integral of the indicator of the rationals in \\([0,1]\\)?",
      "The rationals are countable and thus have Lebesgue measure zero.",
      "\\(0\\)",
      "\\(1\\)",
      "It does not exist."
    ]
  },
  "ca-lebesgue.legacy-2": {
    "source": [
      "0≤fₙ↑f인 가측함수열에서 적분의 극한과 f의 적분을 연결하는 정리는?",
      "비음수 단조증가 조건 아래 두 값은 무한대까지 허용해 같다.",
      "단조수렴정리",
      "평균값 정리",
      "롤의 정리"
    ],
    "en": [
      "For measurable functions with \\(0\\le f_n\\uparrow f\\), which theorem identifies the limit of the integrals with the integral of \\(f\\)?",
      "For nonnegative functions increasing pointwise, the two values agree, possibly at infinity.",
      "The monotone convergence theorem",
      "The mean value theorem",
      "Rolle's theorem"
    ]
  },
  "ca-lebesgue.legacy-3": {
    "source": [
      "[0,1]에서 fₙ=n·1_(0,1/n)이다. 점별극한과 적분값은 각각?",
      "각 점에서는 결국 0이지만 직사각형 넓이는 항상 1이다.",
      "0과 1",
      "1과 0",
      "0과 0"
    ],
    "en": [
      "On \\([0,1]\\), let \\(f_n=n\\mathbf1_{(0,1/n)}\\). What are its pointwise limit and the value of \\(\\int_0^1 f_n\\,dx\\), respectively?",
      "At each point the function is eventually zero, but the rectangle always has area \\(1\\).",
      "\\(0\\) and \\(1\\)",
      "\\(1\\) and \\(0\\)",
      "\\(0\\) and \\(0\\)"
    ]
  },
  "ca-lebesgue.legacy-4": {
    "source": [
      "지배수렴정리에서 거의 모든 점에서의 수렴과 함께 충분한 지배 조건은?",
      "적분 가능한 하나의 상계가 질량이 좁은 구간에 집중되는 현상을 제어한다.",
      "모든 n에 공통인 적분 가능 함수 g가 abs(fₙ) 이상이다",
      "각 fₙ이 각자 유계이다",
      "공통의 하한만 있다"
    ],
    "en": [
      "In the dominated convergence theorem, what domination condition suffices in addition to almost-everywhere convergence?",
      "A single integrable upper bound prevents the mass from concentrating on shrinking sets.",
      "One integrable function \\(g\\) bounds \\(\\lvert f_n\\rvert\\) for every \\(n\\).",
      "Each \\(f_n\\) is bounded individually.",
      "There is only a common lower bound."
    ]
  },
  "ca-lebesgue.legacy-5": {
    "source": [
      "서로소인 가측집합 A₁,A₂,…의 합집합의 측도는?",
      "측도는 서로소인 가측집합에 대해 가산가법적이다.",
      "각 측도의 합",
      "각 측도의 최댓값",
      "항상 1"
    ],
    "en": [
      "What is the measure of the union of pairwise disjoint measurable sets \\(A_1,A_2,\\dots\\)?",
      "A measure is countably additive on pairwise disjoint measurable sets.",
      "The sum of their measures",
      "The largest of their measures",
      "Always \\(1\\)"
    ]
  },
  "ca-mdiff.legacy-1": {
    "source": [
      "f=x²+y²의 점 (1,2)에서 기울기 벡터는?",
      "두 편도함수 2x, 2y를 해당 점에서 계산한다.",
      "(2,4)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "What is the gradient of \\(f=x^2+y^2\\) at \\((1,2)\\)?",
      "Evaluate the partial derivatives \\(2x\\) and \\(2y\\) at the given point.",
      "\\((2,4)\\)",
      "\\((1,2)\\)",
      "\\((2,2)\\)"
    ]
  },
  "ca-mdiff.legacy-2": {
    "source": [
      "f=xy의 점 (2,1)에서 단위벡터 (0,1) 방향의 방향미분은?",
      "∇f=(y,x)와 단위방향벡터의 내적을 취한다.",
      "2",
      "1",
      "0"
    ],
    "en": [
      "What is the directional derivative of \\(f=xy\\) at \\((2,1)\\) in the unit direction \\((0,1)\\)?",
      "Take the dot product of \\(\\nabla f=(y,x)\\) at the point with the unit direction vector.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-mdiff.legacy-3": {
    "source": [
      "F(x,y)=(x²,y²)의 (1,2)에서의 미분이 벡터 (3,1)에 주는 값은?",
      "미분은 대각원소가 2,4인 선형사상이다.",
      "(6,4)",
      "(3,4)",
      "(9,1)"
    ],
    "en": [
      "For \\(F(x,y)=(x^2,y^2)\\), what vector is obtained by applying the derivative at \\((1,2)\\) to \\((3,1)\\)?",
      "The derivative is the diagonal linear map with diagonal entries \\(2,4\\).",
      "\\((6,4)\\)",
      "\\((3,4)\\)",
      "\\((9,1)\\)"
    ]
  },
  "ca-mdiff.legacy-4": {
    "source": [
      "C¹ 사상 F:ℝ²→ℝ²가 한 점 근처에서 C¹ 역함수를 갖도록 보장하는 조건은?",
      "역함수 정리에서 미분의 가역성이 필요하다.",
      "그 점의 야코비 행렬식이 0이 아니다",
      "그 점의 함수값이 0이 아니다",
      "그 점의 편도함수가 모두 같다"
    ],
    "en": [
      "Which condition guarantees a local \\(C^1\\) inverse for a \\(C^1\\) map \\(F:\\mathbb{R}^2\\to\\mathbb{R}^2\\) near a point?",
      "The inverse function theorem applies when the derivative there is invertible.",
      "The Jacobian determinant at the point is nonzero.",
      "The value of the map at the point is nonzero.",
      "All partial derivatives at the point are equal."
    ]
  },
  "ca-mdiff.legacy-5": {
    "source": [
      "f=x²y의 혼합편도함수 ∂²f/(∂y∂x)는?",
      "먼저 x로 미분한 2xy를 y로 미분한다.",
      "2x",
      "2y",
      "x²"
    ],
    "en": [
      "For \\(f=x^2y\\), what is the mixed partial derivative \\(\\partial^2f/(\\partial y\\,\\partial x)\\)?",
      "First differentiate with respect to \\(x\\) to get \\(2xy\\), then differentiate with respect to \\(y\\).",
      "\\(2x\\)",
      "\\(2y\\)",
      "\\(x^2\\)"
    ]
  },
  "ca-metric-topology.legacy-1": {
    "source": [
      "거리공간에서 닫힌집합 F를 수열로 판정하는 조건은?",
      "거리공간에서는 폐포의 모든 점을 집합 안의 수열로 근사할 수 있다.",
      "F의 점들로 된 모든 수렴수열의 극한이 F에 속한다",
      "F의 모든 수열이 수렴한다",
      "F가 유한하다"
    ],
    "en": [
      "What sequential condition characterizes a closed subset \\(F\\) of a metric space?",
      "In a metric space, each point in the closure is the limit of a sequence from the set.",
      "Every convergent sequence of points in \\(F\\) has its limit in \\(F\\).",
      "Every sequence in \\(F\\) converges.",
      "\\(F\\) is finite."
    ]
  },
  "ca-metric-topology.legacy-2": {
    "source": [
      "ℝ의 부분집합 중 콤팩트한 것은?",
      "첫 집합은 유계이며 유일한 집적점 0을 포함해 닫혀 있다.",
      "{0}∪{1/n : n≥1인 정수}",
      "(0,1)",
      "양의 정수 전체"
    ],
    "en": [
      "Which subset of \\(\\mathbb R\\) is compact?",
      "The first set is bounded and closed, since it contains its only accumulation point, \\(0\\).",
      "\\(\\{0\\}\\cup\\{1/n:n\\in\\mathbb Z,\\ n\\ge1\\}\\)",
      "\\((0,1)\\)",
      "The positive integers"
    ]
  },
  "ca-metric-topology.legacy-3": {
    "source": [
      "연속함수에 의해 보존되는 연결성의 방향은?",
      "상의 분리는 연속성에 의해 원래 집합의 분리를 유도한다.",
      "연결집합의 상은 연결이다",
      "연결집합의 원상은 항상 연결이다",
      "연결집합의 부분집합은 모두 연결이다"
    ],
    "en": [
      "What does continuity preserve about connectedness?",
      "A separation of the image would pull back to a separation of the original set.",
      "The image of a connected set is connected.",
      "The preimage of a connected set is always connected.",
      "Every subset of a connected set is connected."
    ]
  },
  "ca-metric-topology.legacy-4": {
    "source": [
      "보통 거리로 (0,1)이 완비가 아님을 보이는 코시수열은?",
      "첫 수열의 실수 극한 0은 해당 공간 밖에 있다.",
      "1/(n+1), n≥1",
      "상수수열 1/2",
      "1/2와 1/3을 교대로 갖는 수열"
    ],
    "en": [
      "Which Cauchy sequence shows that \\((0,1)\\) is not complete under the usual metric?",
      "The first sequence tends to \\(0\\) in \\(\\mathbb R\\), but \\(0\\) is not in the space.",
      "\\(1/(n+1)\\) for \\(n\\ge1\\)",
      "The constant sequence \\(1/2\\)",
      "The sequence alternating between \\(1/2\\) and \\(1/3\\)"
    ]
  },
  "ca-metric-topology.legacy-5": {
    "source": [
      "두 거리 d와 2d가 같은 위상을 주는 이유는?",
      "각 열린 공을 다른 거리에서도 같은 점들의 공으로 쓸 수 있다.",
      "d에서 반지름 r인 공은 2d에서 반지름 2r인 공이다",
      "모든 공의 반지름이 같다",
      "모든 거리가 0이다"
    ],
    "en": [
      "Why do the metrics \\(d\\) and \\(2d\\) induce the same topology?",
      "Each open ball can be written as the same set of points in the other metric.",
      "A ball of radius \\(r\\) for \\(d\\) is a ball of radius \\(2r\\) for \\(2d\\), with the same center.",
      "All balls have the same radius.",
      "All distances are zero."
    ]
  },
  "ca-multilimit.legacy-1": {
    "source": [
      "f(x,y)=xy/(x²+y²)의 원점 극한을 검사할 때 y=0과 y=x를 비교하면?",
      "각각 0과 1/2로 서로 다른 경로 극한이 나온다.",
      "극한이 존재하지 않는다",
      "극한이 0이다",
      "극한이 1/2이다"
    ],
    "en": [
      "What do you conclude about the limit of \\(f(x,y)=xy/(x^2+y^2)\\) at the origin by comparing \\(y=0\\) and \\(y=x\\)?",
      "The two path limits differ: \\(0\\) on the first path and \\(1/2\\) on the second.",
      "The limit does not exist.",
      "The limit is \\(0\\).",
      "The limit is \\(1/2\\)."
    ]
  },
  "ca-multilimit.legacy-2": {
    "source": [
      "(x,y)→(0,0)에서 x²+y²의 극한은?",
      "이 식은 원점까지 거리의 제곱이다.",
      "0",
      "1",
      "경로에 따라 다르다"
    ],
    "en": [
      "What is the limit of \\(x^2+y^2\\) as \\((x,y)\\to(0,0)\\)?",
      "The expression is the squared distance to the origin.",
      "\\(0\\)",
      "\\(1\\)",
      "It depends on the path."
    ]
  },
  "ca-multilimit.legacy-3": {
    "source": [
      "두 변수 함수가 원점 근방의 모든 직선을 따라 같은 극한을 가지면?",
      "곡선 경로를 따라 다른 거동이 있을 수 있다.",
      "그 사실만으로 전체 극한은 결정되지 않는다",
      "반드시 원점에서 연속이다",
      "반드시 원점에서 미분 가능하다"
    ],
    "en": [
      "If a function of two variables has the same limit along every line through the origin, what can you conclude about its limit at the origin?",
      "The function may behave differently along a curved path.",
      "The line limits alone do not determine the full limit.",
      "It must be continuous at the origin.",
      "It must be differentiable at the origin."
    ]
  },
  "ca-multilimit.legacy-4": {
    "source": [
      "x²+y²<δ²는 어떤 근방을 나타내는가? (δ>0)",
      "유클리드 거리가 δ보다 작은 점들의 집합이다.",
      "원점 중심 반지름 δ인 열린 원판",
      "한 변이 δ인 정사각형",
      "반지름 δ²인 구면"
    ],
    "en": [
      "What neighborhood is described by \\(x^2+y^2<\\delta^2\\) for \\(\\delta>0\\)?",
      "It consists of the points at Euclidean distance strictly less than \\(\\delta\\) from the origin.",
      "The open disk of radius \\(\\delta\\) centered at the origin",
      "A square of side length \\(\\delta\\)",
      "A sphere of radius \\(\\delta^2\\)"
    ]
  },
  "ca-multilimit.legacy-5": {
    "source": [
      "f와 g가 원점에서 연속이고 g(0,0)≠0이면 f/g는 원점에서?",
      "분모가 0이 아닌 점에서 연속함수의 몫은 연속이다.",
      "연속이다",
      "반드시 상수이다",
      "반드시 미분 가능하다"
    ],
    "en": [
      "If \\(f,g\\) are continuous at the origin and \\(g(0,0)\\ne0\\), what is true of \\(f/g\\) at the origin?",
      "A quotient of continuous functions is continuous wherever its denominator is nonzero.",
      "It is continuous.",
      "It is necessarily constant.",
      "It is necessarily differentiable."
    ]
  },
  "ca-mvt.legacy-1": {
    "source": [
      "f가 [a,b]에서 연속, (a,b)에서 미분 가능하고 두 끝값이 같을 때 롤의 정리의 결론은? (a<b)",
      "평균변화율이 0인 경우의 평균값 정리다.",
      "어떤 내부점에서 도함수가 0이다",
      "함수가 반드시 상수다",
      "모든 내부점에서 도함수가 0이다"
    ],
    "en": [
      "What does Rolle's theorem conclude when \\(f\\) is continuous on \\([a,b]\\), differentiable on \\((a,b)\\), and has equal endpoint values, with \\(a<b\\)?",
      "This is the mean value theorem in the case of zero average rate of change.",
      "The derivative vanishes at some interior point.",
      "The function must be constant.",
      "The derivative vanishes at every interior point."
    ]
  },
  "ca-mvt.legacy-2": {
    "source": [
      "한 구간 전체에서 미분 가능한 f의 도함수가 0이면?",
      "평균값 정리로 임의의 두 점에서 함수값이 같음을 얻는다.",
      "f는 그 구간에서 상수다",
      "f는 항등함수다",
      "f는 반드시 0이다"
    ],
    "en": [
      "If a differentiable function \\(f\\) has derivative zero throughout an interval, what follows?",
      "The mean value theorem shows that the function values at any two points of the interval are equal.",
      "\\(f\\) is constant on the interval.",
      "\\(f\\) is the identity function.",
      "\\(f\\) must be identically zero."
    ]
  },
  "ca-mvt.legacy-3": {
    "source": [
      "[0,2]에서 연속, 내부에서 미분 가능한 f가 ∣f′∣≤3을 만족하면 ∣f(2)−f(0)∣의 보장된 상한은?",
      "평균값 정리에 의해 변화량의 절댓값은 구간 길이와 도함수 상한의 곱 이하이다.",
      "6",
      "3",
      "2"
    ],
    "en": [
      "If \\(f\\) is continuous on \\([0,2]\\), differentiable on its interior, and \\(\\lvert f'\\rvert\\le3\\), what upper bound does this give for \\(\\lvert f(2)-f(0)\\rvert\\)?",
      "By the mean value theorem, the absolute change is at most the interval length times the derivative bound.",
      "\\(6\\)",
      "\\(3\\)",
      "\\(2\\)"
    ]
  },
  "ca-mvt.legacy-4": {
    "source": [
      "f(x)=∣x∣에 [−1,1]에서 롤의 정리를 적용하지 못하는 이유는?",
      "좌우 미분계수가 다르므로 내부 미분가능성 가정이 빠진다.",
      "0에서 미분 불가능하다",
      "양 끝값이 다르다",
      "끝점에서 불연속이다"
    ],
    "en": [
      "Why does Rolle's theorem not apply to \\(f(x)=\\lvert x\\rvert\\) on \\([-1,1]\\)?",
      "The left and right derivatives differ at an interior point, so the differentiability hypothesis fails.",
      "\\(f\\) is not differentiable at \\(0\\).",
      "The endpoint values differ.",
      "\\(f\\) is discontinuous at an endpoint."
    ]
  },
  "ca-mvt.legacy-5": {
    "source": [
      "두 함수가 한 구간에서 같은 도함수를 갖는다면?",
      "차의 도함수에 평균값 정리를 적용한다.",
      "그 차가 상수다",
      "두 함수는 반드시 같다",
      "두 함수의 합이 상수다"
    ],
    "en": [
      "If two functions have the same derivative throughout an interval, what follows?",
      "Apply the mean value theorem to their difference.",
      "Their difference is constant.",
      "The functions must be equal.",
      "Their sum is constant."
    ]
  },
  "ca-notation.legacy-1": {
    "source": [
      "집합 A∩B의 원소 조건은?",
      "교집합은 두 조건의 논리곱이다.",
      "A와 B 모두에 속한다",
      "A와 B 중 정확히 하나에 속한다",
      "A에 속하고 B에 속하지 않는다"
    ],
    "en": [
      "What is the membership condition for \\(A\\cap B\\)?",
      "An intersection uses the logical conjunction of the two membership conditions.",
      "Belonging to both \\(A\\) and \\(B\\)",
      "Belonging to exactly one of \\(A\\) and \\(B\\)",
      "Belonging to \\(A\\) but not \\(B\\)"
    ]
  },
  "ca-notation.legacy-2": {
    "source": [
      "명제 “모든 x에 대해 P(x)”의 부정은?",
      "보편명제를 깨는 데는 한 반례면 충분하다.",
      "어떤 x에 대해 P(x)가 거짓이다",
      "모든 x에 대해 P(x)가 거짓이다",
      "어떤 x에 대해 P(x)가 참이다"
    ],
    "en": [
      "What is the negation of the statement “for every \\(x\\), \\(P(x)\\) holds”?",
      "A single counterexample is enough to refute a universal statement.",
      "For some \\(x\\), \\(P(x)\\) is false.",
      "For every \\(x\\), \\(P(x)\\) is false.",
      "For some \\(x\\), \\(P(x)\\) is true."
    ]
  },
  "ca-notation.legacy-3": {
    "source": [
      "f:A→B와 S⊂B에서 역상 f⁻¹(S)의 원소는?",
      "역함수의 존재와 무관하게 원상을 정의할 수 있다.",
      "f(x)∈S인 x∈A",
      "x∈S인 모든 f(x)",
      "S의 원소의 역수"
    ],
    "en": [
      "For \\(f:A\\to B\\) and \\(S\\subseteq B\\), what are the elements of \\(f^{-1}(S)\\)?",
      "The preimage is defined whether or not \\(f\\) has an inverse function.",
      "The \\(x\\in A\\) with \\(f(x)\\in S\\)",
      "All \\(f(x)\\) for \\(x\\in S\\)",
      "The reciprocals of the elements of \\(S\\)"
    ]
  },
  "ca-notation.legacy-4": {
    "source": [
      "명제 P⇒Q의 대우는?",
      "대우는 원명제와 논리적으로 동치이다.",
      "¬Q⇒¬P",
      "Q⇒P",
      "¬P⇒¬Q"
    ],
    "en": [
      "What is the contrapositive of \\(P\\Rightarrow Q\\)?",
      "The contrapositive is logically equivalent to the original implication.",
      "\\(\\neg Q\\Rightarrow\\neg P\\)",
      "\\(Q\\Rightarrow P\\)",
      "\\(\\neg P\\Rightarrow\\neg Q\\)"
    ]
  },
  "ca-notation.legacy-5": {
    "source": [
      "f:A→B가 전사라는 조건은?",
      "공역 전체가 상에 포함되어야 한다.",
      "모든 b∈B에 대해 f(a)=b인 a∈A가 있다",
      "서로 다른 입력은 서로 다른 값을 낸다",
      "A와 B는 반드시 유한집합이다"
    ],
    "en": [
      "What does it mean for \\(f:A\\to B\\) to be surjective?",
      "Its image must contain the entire codomain.",
      "For every \\(b\\in B\\), there is an \\(a\\in A\\) with \\(f(a)=b\\).",
      "Distinct inputs give distinct outputs.",
      "\\(A\\) and \\(B\\) must be finite sets."
    ]
  },
  "ca-numbers.legacy-1": {
    "source": [
      "x²<4를 만족하는 실수 x의 범위는?",
      "제곱의 부등식은 ∣x∣<2와 같다.",
      "−2<x<2",
      "x<2",
      "x>−2"
    ],
    "en": [
      "Which real numbers \\(x\\) satisfy \\(x^2<4\\)?",
      "The squared inequality is equivalent to \\(\\lvert x\\rvert<2\\).",
      "\\(-2<x<2\\)",
      "\\(x<2\\)",
      "\\(x>-2\\)"
    ]
  },
  "ca-numbers.legacy-2": {
    "source": [
      "비어 있지 않고 위로 유계인 실수 집합에 실수 상한이 존재한다는 성질은?",
      "이는 실수의 최소상계 성질이다.",
      "완비성",
      "분배법칙",
      "곱셈 교환법칙"
    ],
    "en": [
      "What property guarantees a real supremum for every nonempty subset of the reals bounded above?",
      "This is the least-upper-bound property of the real numbers.",
      "Completeness",
      "Distributivity",
      "Commutativity of multiplication"
    ]
  },
  "ca-numbers.legacy-3": {
    "source": [
      "실수의 단조증가수열이 위로 유계이면?",
      "실수의 완비성에 의해 항들의 상한으로 수렴한다.",
      "수렴한다",
      "반드시 결국 상수다",
      "반드시 0으로 간다"
    ],
    "en": [
      "What can be said about a nondecreasing real sequence bounded above?",
      "Completeness of the real numbers implies convergence to the supremum of its terms.",
      "It converges.",
      "It must eventually be constant.",
      "It must converge to zero."
    ]
  },
  "ca-numbers.legacy-4": {
    "source": [
      "유리수 공간의 완비화에서 상수수열 (q,q,…)은 무엇을 나타내는가?",
      "유리수를 완비화 속에 넣는 표준 매장이다.",
      "유리수 q의 실수상",
      "항상 실수 0",
      "무리수 하나"
    ],
    "en": [
      "What does the constant sequence \\((q,q,\\dots)\\) represent in the completion of the rationals?",
      "Constant sequences give the standard embedding of the rationals into the completion.",
      "The image of \\(q\\) in the reals",
      "Always the real number \\(0\\)",
      "An irrational number"
    ]
  },
  "ca-numbers.legacy-5": {
    "source": [
      "모든 실수 a,b에 대한 삼각부등식은?",
      "합의 거리는 각 항이 기여하는 거리의 합을 넘지 못한다.",
      "∣a+b∣≤∣a∣+∣b∣",
      "∣a+b∣≥∣a∣+∣b∣",
      "∣a+b∣=∣a∣+∣b∣"
    ],
    "en": [
      "What is the triangle inequality for real numbers \\(a,b\\)?",
      "The absolute value of the sum cannot exceed the sum of the absolute values.",
      "\\(\\lvert a+b\\rvert\\le\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert a+b\\rvert\\ge\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert a+b\\rvert=\\lvert a\\rvert+\\lvert b\\rvert\\)"
    ]
  },
  "ra.riemann.bound": {
    "source": [
      "[1,4]에서 integrable f가 2≤f≤5이면 ∫f의 가능한 범위는?",
      "구간 길이 3을 경계값에 곱한다.",
      "6 이상 15 이하",
      "2 이상 5 이하",
      "0 이상 3 이하"
    ],
    "en": [
      "If \\(f\\) is integrable on \\([1,4]\\) and \\(2\\le f\\le5\\), what is the possible range of \\(\\int f\\)?",
      "Multiply the bounds by the interval length 3.",
      "From 6 to 15, inclusive",
      "From 2 to 5, inclusive",
      "From 0 to 3, inclusive"
    ]
  },
  "ra.riemann.criterion": {
    "source": [
      "bounded f:[a,b]→ℝ가 Riemann integrable일 Lebesgue criterion은?",
      "유계 함수의 적분 가능성 판정이다.",
      "불연속점 집합이 Lebesgue null",
      "불연속점이 반드시 공집합",
      "f가 반드시 Lipschitz"
    ],
    "en": [
      "What is Lebesgue's criterion for a bounded function \\(f:[a,b]\\to\\mathbb R\\) to be Riemann integrable?",
      "This is a criterion for integrability of bounded functions.",
      "Its set of discontinuities has Lebesgue measure zero.",
      "Its set of discontinuities must be empty.",
      "\\(f\\) must be Lipschitz."
    ]
  },
  "ra.riemann.darboux": {
    "source": [
      "bounded real f on [a,b]의 Riemann integrability 조건은?",
      "상합의 infimum과 하합의 supremum이 일치해야 한다.",
      "upper Darboux integral과 lower Darboux integral이 같음",
      "모든 upper sum이 0",
      "f가 반드시 differentiable"
    ],
    "en": [
      "What is the condition for a bounded real-valued function \\(f\\) on \\([a,b]\\) to be Riemann integrable?",
      "The infimum of the upper sums must equal the supremum of the lower sums.",
      "The upper and lower Darboux integrals are equal.",
      "All upper sums are zero.",
      "\\(f\\) must be differentiable."
    ]
  },
  "ra.riemann.dirichlet": {
    "source": [
      "[0,1]에서 유리수 indicator는 Riemann integrable인가?",
      "모든 비퇴화 소구간에서 sup=1, inf=0이다.",
      "아니다",
      "그렇다, 적분 0",
      "그렇다, 적분 1"
    ],
    "en": [
      "Is the indicator function of the rationals on \\([0,1]\\) Riemann integrable?",
      "On every nondegenerate subinterval, the supremum is 1 and the infimum is 0.",
      "No",
      "Yes, with integral 0",
      "Yes, with integral 1"
    ]
  },
  "ra.riemann.lower": {
    "source": [
      "partition을 refine하면 Darboux lower sum은?",
      "각 세분 구간의 infimum은 원래 infimum 이상이다.",
      "감소하지 않는다",
      "반드시 감소한다",
      "항상 upper sum과 같다"
    ],
    "en": [
      "What happens to the lower Darboux sum when a partition is refined?",
      "The infimum over each refined subinterval is at least the original infimum.",
      "It does not decrease.",
      "It must decrease.",
      "It always equals the upper sum."
    ]
  },
  "ra.riemann.monotone": {
    "source": [
      "닫힌 유계 구간 위 유한 실수값 단조함수는?",
      "상하합 차이를 mesh와 전체 variation으로 제한한다.",
      "Riemann integrable",
      "반드시 연속",
      "반드시 differentiable"
    ],
    "en": [
      "What is true of a finite real-valued monotone function on a closed bounded interval?",
      "Bound the difference between the upper and lower sums by the mesh and the total variation.",
      "It is Riemann integrable.",
      "It must be continuous.",
      "It must be differentiable."
    ]
  },
  "ra.riemann.poly": {
    "source": [
      "∫₀¹ (3x²+2x)dx의 값은?",
      "원시함수 x³+x²에 끝점을 대입한다."
    ],
    "en": [
      "Evaluate \\(\\int_0^1(3x^2+2x)\\,dx\\).",
      "Evaluate the antiderivative \\(x^3+x^2\\) at the endpoints."
    ]
  },
  "ra.riemann.primitive": {
    "source": [
      "continuous f에 대해 F(x)=∫_a^x f(t)dt이면 내부점에서 F′(x)는?",
      "미적분학의 기본정리이다.",
      "f(x)",
      "f′(x) 항상",
      "0 항상"
    ],
    "en": [
      "For continuous \\(f\\), let \\(F(x)=\\int_a^x f(t)\\,dt\\). What is \\(F'(x)\\) at an interior point?",
      "This is the fundamental theorem of calculus.",
      "\\(f(x)\\)",
      "Always \\(f'(x)\\)",
      "Always 0"
    ]
  },
  "ra.riemann.refine": {
    "source": [
      "partition을 refine하면 Darboux upper sum은?",
      "각 세분 구간의 supremum은 원래 구간의 supremum 이하이다.",
      "증가하지 않는다",
      "반드시 엄밀히 증가한다",
      "항상 0이 된다"
    ],
    "en": [
      "What happens to the upper Darboux sum when a partition is refined?",
      "The supremum over each refined subinterval is at most the supremum over the original subinterval.",
      "It does not increase.",
      "It must strictly increase.",
      "It always becomes zero."
    ]
  },
  "ra.riemann.single": {
    "source": [
      "[0,1]에서 f(1/2)=7이고 나머지 점에서 f=0일 때 Riemann 적분은?",
      "한 점에서의 값은 적분에 영향을 주지 않는다."
    ],
    "en": [
      "On \\([0,1]\\), suppose \\(f(1/2)=7\\) and \\(f=0\\) elsewhere. What is its Riemann integral?",
      "The value at a single point does not affect the integral."
    ]
  }
});
