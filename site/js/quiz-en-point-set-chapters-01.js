// English presentation for point-set chapter battles.
'use strict';
MA.quizEnglish.register({
  "ps01a.munkres.7.complete.q01": {
    "source": [
      "실수의 부분공간 중 유클리드 거리로 완비인 것은?",
      "닫힌 구간은 완비 공간인 실수의 닫힌 부분집합이다. 나머지는 실수에서 닫혀 있지 않다.",
      "\\([2,5]\\)",
      "\\((2,5]\\)",
      "\\(\\mathbb Q\\)",
      "\\((0,\\infty)\\)"
    ],
    "en": [
      "Which subspace of the real line is complete in the Euclidean metric?",
      "A closed interval is a closed subset of the complete real line. The others are not closed in the real line.",
      "\\([2,5]\\)",
      "\\((2,5]\\)",
      "\\(\\mathbb Q\\)",
      "\\((0,\\infty)\\)"
    ]
  },
  "ps01a.munkres.7.complete.q02": {
    "source": [
      "\\(\\mathbb R^3\\)의 최대 거리에서 \\((1,-2,4)\\)와 \\((5,1,-1)\\) 사이의 거리를 구하라.",
      "좌표별 차의 절댓값은 \\(4,3,5\\)이므로 최댓값은 5이다."
    ],
    "en": [
      "Find the maximum-metric distance between \\((1,-2,4)\\) and \\((5,1,-1)\\) in \\(\\mathbb R^3\\).",
      "The absolute coordinate differences are \\(4,3,5\\), whose maximum is 5."
    ]
  },
  "ps01a.munkres.7.complete.q03": {
    "source": [
      "완비 거리공간의 닫힌 부분공간은 유도 거리로 완비이다.",
      "코시 수열의 극한은 전체 공간에 존재하고 닫힘에 의해 부분공간에 속한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A closed subspace of a complete metric space is complete in the induced metric.",
      "A Cauchy sequence converges in the ambient space, and closedness puts its limit in the subspace.",
      "True",
      "False"
    ]
  },
  "ps01a.munkres.7.convergence.q01": {
    "source": [
      "\\([0,1]\\)에서 \\(f_n(x)=x^n\\)의 수렴을 정확히 설명한 것은?",
      "극한은 \\(x<1\\)에서 0이고 1에서 1이므로 불연속이다. 연속함수의 균등 극한은 연속이다.",
      "균등 수렴한다.",
      "점별 수렴하지만 균등 수렴하지 않는다.",
      "어느 점에서도 수렴하지 않는다.",
      "점별 극한은 상수 1이다."
    ],
    "en": [
      "Which describes the convergence of \\(f_n(x)=x^n\\) on \\([0,1]\\)?",
      "The limit is 0 for \\(x<1\\) and 1 at 1, hence discontinuous. A uniform limit of continuous functions is continuous.",
      "Uniform convergence.",
      "Pointwise but not uniform convergence.",
      "No pointwise convergence anywhere.",
      "The pointwise limit is the constant 1."
    ]
  },
  "ps01a.munkres.7.convergence.q02": {
    "source": [
      "\\([0,2]\\)에서 \\(f(x)=3x-1\\), \\(g(x)=x+2\\)의 균등 거리를 구하라.",
      "\\(|2x-3|\\)의 최대는 끝점에서 얻으며 \\(\\max(3,1)=3\\)이다."
    ],
    "en": [
      "Find the uniform distance between \\(f(x)=3x-1\\) and \\(g(x)=x+2\\) on \\([0,2]\\).",
      "The maximum of \\(|2x-3|\\) occurs at an endpoint and equals \\(\\max(3,1)=3\\)."
    ]
  },
  "ps01a.munkres.7.convergence.q03": {
    "source": [
      "유한 집합을 정의역으로 하는 실함수열이 점별 수렴하더라도 균등 수렴하지 않을 수 있다.",
      "유한 개의 점 각각에서 오차가 작아지는 지표 중 최댓값을 취하면 모든 점에서 동시에 오차가 작아진다.",
      "참",
      "거짓"
    ],
    "en": [
      "A pointwise convergent sequence of real functions on a finite domain may fail to converge uniformly.",
      "Take the maximum of the finitely many convergence thresholds; beyond it the error is small at every point simultaneously.",
      "True",
      "False"
    ]
  },
  "ps01a.munkres.7.compactness.q01": {
    "source": [
      "공집합이 아닌 완비 거리공간 \\(X\\)에서 모든 양의 정수 \\(n\\)에 대해 반지름 \\(1/n\\)인 열린 공 유한 개가 \\(X\\)를 덮는다. 반드시 성립하는 결론은?",
      "임의의 \\(\\varepsilon>0\\)에 대해 \\(1/n<\\varepsilon\\)를 택하면 반지름 \\(\\varepsilon\\)인 공으로 이루어진 유한 덮개가 있다. 따라서 전유계이며, 완비성과 합치면 콤팩트하다.",
      "유한집합이다.",
      "연결공간이다.",
      "콤팩트하다.",
      "이산공간이다."
    ],
    "en": [
      "For every positive integer \\(n\\), finitely many open balls of radius \\(1/n\\) cover a nonempty complete metric space \\(X\\). What must hold?",
      "For any \\(\\varepsilon>0\\), choose \\(1/n<\\varepsilon\\). The finite cover by balls of radius \\(1/n\\) gives a finite cover by balls of radius \\(\\varepsilon\\), so the space is totally bounded. Together with completeness, this gives compactness.",
      "It is a finite set.",
      "It is connected.",
      "It is compact.",
      "It is discrete."
    ]
  },
  "ps01a.munkres.7.compactness.q02": {
    "source": [
      "\\(C([0,1],\\mathbb R)\\)의 균등 거리에서 상대 콤팩트인 함수족은?",
      "\\(\\{x\\mapsto ax: |a|\\le2\\}\\)는 균등 유계이고 동등연속이므로 아르젤라–아스콜리 정리에 의해 상대 콤팩트하다. 나머지는 두 조건 중 적어도 하나를 만족하지 않는다.",
      "\\(\\{x\\mapsto n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto x^n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto nx:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto ax: |a|\\le 2\\}\\)"
    ],
    "en": [
      "Which family is relatively compact in \\(C([0,1],\\mathbb R)\\) with the uniform metric?",
      "The family \\(\\{x\\mapsto ax: |a|\\le2\\}\\) is uniformly bounded and equicontinuous, so it is relatively compact by Arzelà–Ascoli. Each other family fails at least one of these conditions.",
      "\\(\\{x\\mapsto n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto x^n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto nx:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto ax: |a|\\le 2\\}\\)"
    ]
  },
  "ps01a.munkres.7.compactness.q03": {
    "source": [
      "서로 다른 두 점의 거리가 모두 3인 8점 거리공간에서 반지름 2인 열린 공으로 공간을 덮는 데 필요한 최소 개수는?",
      "각 공은 중심 한 점만 포함한다. 따라서 여덟 개가 필요하다."
    ],
    "en": [
      "In an eight-point metric space with distance 3 between distinct points, what is the minimum number of open balls of radius 2 needed to cover it?",
      "Each ball contains only its center, so eight are necessary."
    ]
  },
  "ps01a.munkres.14.free-subgroups.q01": {
    "source": [
      "자유군의 모든 부분군에 대해 성립하는 것은?",
      "Nielsen–Schreier 정리에 의해 부분군도 자유군이다.",
      "유한 생성이다.",
      "자유군이다.",
      "정규부분군이다.",
      "순환군이다."
    ],
    "en": [
      "What holds for every subgroup of a free group?",
      "The Nielsen–Schreier theorem says that every subgroup is free.",
      "It is finitely generated.",
      "It is free.",
      "It is normal.",
      "It is cyclic."
    ]
  },
  "ps01a.munkres.14.free-subgroups.q02": {
    "source": [
      "계수 3인 자유군의 지수 5 부분군의 자유 계수를 구하라.",
      "Schreier 공식은 \\(1+5(3-1)=11\\)을 준다."
    ],
    "en": [
      "Find the free rank of an index-5 subgroup of a free group of rank 3.",
      "The Schreier formula gives \\(1+5(3-1)=11\\)."
    ]
  },
  "ps01a.munkres.14.free-subgroups.q03": {
    "source": [
      "유한 계수 자유군의 유한 지수 부분군은 유한 생성이다.",
      "Schreier 공식으로 부분군의 계수가 유한하다.",
      "참",
      "거짓"
    ],
    "en": [
      "A finite-index subgroup of a finite-rank free group is finitely generated.",
      "Its rank is finite by the Schreier formula.",
      "True",
      "False"
    ]
  },
  "ps01a.munkres.14.graphs.q01": {
    "source": [
      "연결 그래프에서 모든 꼭짓점을 포함하는 신장 트리를 축약하면 무엇을 얻는가?",
      "트리의 모든 꼭짓점이 한 점으로 합쳐지며 남은 간선은 고리가 된다.",
      "항상 2차원 구면",
      "항상 원 하나",
      "원들의 쐐기합(한 점일 수도 있음)",
      "원들의 분리합"
    ],
    "en": [
      "What results from collapsing a spanning tree in a connected finite graph?",
      "All vertices merge into one point, and the remaining edges become loops.",
      "Always a 2-sphere",
      "Always one circle",
      "A wedge of circles (possibly a point)",
      "A disjoint union of circles"
    ]
  },
  "ps01a.munkres.14.graphs.q02": {
    "source": [
      "꼭짓점 6개와 간선 10개를 가진 연결 유한 그래프의 기본군의 자유 계수는?",
      "신장 트리는 5개 간선을 가지므로 \\(10-5=5\\)개의 고리가 남는다."
    ],
    "en": [
      "What is the free rank of the fundamental group of a connected finite graph with 6 vertices and 10 edges?",
      "A spanning tree has 5 edges, leaving \\(10-5=5\\) loops."
    ]
  },
  "ps01a.munkres.14.graphs.q03": {
    "source": [
      "두 생성원을 가진 자유군의 모든 비자명 부분군은 유한 지수이다.",
      "\\(F(a,b)\\)의 \\(\\langle a\\rangle\\)는 지수가 무한하다. 서로 다른 \\(b^n\\)은 서로 다른 코셋을 준다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nontrivial subgroup of a free group on two generators has finite index.",
      "In \\(F(a,b)\\), \\(\\langle a\\rangle\\) has infinite index: distinct powers \\(b^n\\) give distinct cosets.",
      "True",
      "False"
    ]
  },
  "ps01a.munkres.14.coverings.q01": {
    "source": [
      "\\(F(a,b)\\to\\mathbb Z/3\\)에서 \\(a\\mapsto1,b\\mapsto0\\)인 준동형의 핵에 대응하는 연결 피복의 성질은?",
      "전사 준동형의 핵은 정규이며 지수는 3이다.",
      "2겹 정칙 피복",
      "무한겹 비정칙 피복",
      "1겹 피복",
      "3겹 정칙 피복"
    ],
    "en": [
      "For the homomorphism \\(F(a,b)\\to\\mathbb Z/3\\) with \\(a\\mapsto1,b\\mapsto0\\), which property holds for the connected covering corresponding to its kernel?",
      "The kernel of the surjection is normal and has index 3.",
      "A regular two-sheeted covering",
      "An infinite-sheeted nonregular covering",
      "A one-sheeted covering",
      "A regular three-sheeted covering"
    ]
  },
  "ps01a.munkres.14.coverings.q02": {
    "source": [
      "연결 피복에 대응하는 부분군이 정규일 때 피복변환군은 무엇과 동형인가?",
      "정규 부분군의 정규화군은 전체 기본군이므로 피복변환군은 그 몫군이다.",
      "기본군을 해당 부분군으로 나눈 몫군",
      "해당 부분군 자체",
      "항상 기본군의 아벨화",
      "항상 자명군"
    ],
    "en": [
      "For a connected covering corresponding to a normal subgroup, what is the deck transformation group isomorphic to?",
      "The normalizer of a normal subgroup is the entire fundamental group, so the deck group is the quotient.",
      "The fundamental group modulo that subgroup",
      "The subgroup itself",
      "Always the abelianization of the fundamental group",
      "Always the trivial group"
    ]
  },
  "ps01a.munkres.14.coverings.q03": {
    "source": [
      "원 4개의 쐐기합의 연결 6겹 피복 그래프에서 간선 수를 구하라.",
      "기저의 각 간선은 6개 간선으로 올라가므로 \\(4\\cdot6=24\\)이다."
    ],
    "en": [
      "Find the number of edges in a connected six-sheeted covering graph of a wedge of four circles.",
      "Each base edge lifts to 6 edges, giving \\(4\\cdot6=24\\)."
    ]
  },
  "ps01a.hy.2.closure.q01": {
    "source": [
      "실수에서 \\(A=(1,4)\\cup\\{7\\}\\)의 폐포는?",
      "구간의 두 끝점이 추가되고 고립된 점 7은 이미 포함되어 있다.",
      "\\((1,4)\\cup\\{7\\}\\)",
      "\\([1,7]\\)",
      "\\([1,4]\\cup\\{7\\}\\)",
      "\\([1,4]\\)"
    ],
    "en": [
      "What is the closure of \\(A=(1,4)\\cup\\{7\\}\\) in the real line?",
      "The two endpoints are added, and the isolated point 7 is already included.",
      "\\((1,4)\\cup\\{7\\}\\)",
      "\\([1,7]\\)",
      "\\([1,4]\\cup\\{7\\}\\)",
      "\\([1,4]\\)"
    ]
  },
  "ps01a.hy.2.closure.q02": {
    "source": [
      "\\(\\mathbb R\\)에서 \\((0,2)\\cup(3,5)\\cup\\{9\\}\\)의 경계에 속하는 점의 개수는?",
      "경계는 \\(\\{0,2,3,5,9\\}\\)이다."
    ],
    "en": [
      "How many points belong to the boundary of \\((0,2)\\cup(3,5)\\cup\\{9\\}\\) in \\(\\mathbb R\\)?",
      "The boundary is \\(\\{0,2,3,5,9\\}\\)."
    ]
  },
  "ps01a.hy.2.closure.q03": {
    "source": [
      "집합의 폐포는 그 집합을 포함하는 모든 닫힌집합의 교집합이다.",
      "폐포는 주어진 집합을 포함하는 최소 닫힌집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The closure of a set is the intersection of all closed sets containing it.",
      "The closure is the smallest closed set containing the given set.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.2.finite.q01": {
    "source": [
      "\\(X=\\{a,b\\}\\)의 열린집합은 \\(\\varnothing,\\{a\\},X\\)이다. \\(f:X\\to X\\)가 두 점을 교환할 때 무엇이 성립하는가?",
      "\\(f^{-1}(\\{a\\})=\\{b\\}\\)는 열려 있지 않다.",
      "위상동형이다.",
      "연속이지만 전사가 아니다.",
      "단사가 아니다.",
      "전단사이지만 연속이 아니다."
    ],
    "en": [
      "Let the open sets of \\(X=\\{a,b\\}\\) be \\(\\varnothing,\\{a\\},X\\). What holds for the map \\(f:X\\to X\\) interchanging the points?",
      "\\(f^{-1}(\\{a\\})=\\{b\\}\\) is not open.",
      "A homeomorphism.",
      "Continuous but not surjective.",
      "Not injective.",
      "Bijective but not continuous."
    ]
  },
  "ps01a.hy.2.finite.q02": {
    "source": [
      "5점 이산공간의 열린집합 개수는?",
      "모든 부분집합이 열려 있으므로 \\(2^5=32\\)이다."
    ],
    "en": [
      "How many open sets does a five-point discrete space have?",
      "Every subset is open, so there are \\(2^5=32\\)."
    ]
  },
  "ps01a.hy.2.finite.q03": {
    "source": [
      "유한 위상공간은 항상 하우스도르프이다.",
      "두 점 이상의 비이산 위상 중 자명 위상은 서로 다른 점을 분리할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every finite topological space is Hausdorff.",
      "An indiscrete space with at least two points cannot separate distinct points.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.2.compact-connected.q01": {
    "source": [
      "연결공간에서 실수로 가는 연속함수의 상은 반드시 무엇인가?",
      "연속상은 연결성을 보존한다. 실수의 연결 부분집합은 구간(또는 공집합)이다.",
      "실수의 연결 부분집합",
      "유계 집합",
      "닫힌집합",
      "열린집합"
    ],
    "en": [
      "What must the image of a continuous real-valued function on a connected space be?",
      "Continuous images preserve connectedness. Connected subsets of the real line are intervals or the empty set.",
      "A connected subset of the real line",
      "A bounded set",
      "A closed set",
      "An open set"
    ]
  },
  "ps01a.hy.2.compact-connected.q02": {
    "source": [
      "콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전단사는 무엇인가?",
      "닫힌 부분집합은 콤팩트이고 그 연속상은 하우스도르프 공간에서 닫혀 있으므로 역함수가 연속이다.",
      "반드시 등거리사상",
      "위상동형",
      "반드시 국소 상수함수",
      "반드시 상수함수"
    ],
    "en": [
      "What is a continuous bijection from a compact space to a Hausdorff space?",
      "Closed subsets are compact, and their images are closed in the Hausdorff codomain, so the inverse is continuous.",
      "Necessarily an isometry",
      "A homeomorphism",
      "Necessarily locally constant",
      "Necessarily constant"
    ]
  },
  "ps01a.hy.2.compact-connected.q03": {
    "source": [
      "\\([0,1]\\cup[2,3]\\cup[4,5]\\cup\\{8\\}\\)의 연결성분 개수를 구하라.",
      "세 구간과 고립점 각각이 연결이며 서로 간격으로 분리된다."
    ],
    "en": [
      "Find the number of connected components of \\([0,1]\\cup[2,3]\\cup[4,5]\\cup\\{8\\}\\).",
      "Each of the three intervals and the isolated point is connected and separated from the others by gaps."
    ]
  },
  "ps01a.hy.4.homotopy.q01": {
    "source": [
      "\\(f,g:X\\to\\mathbb R^2\\)가 연속일 때 두 함수를 잇는 호모토피는?",
      "선형 보간은 연속이고 \\(t=0,1\\)에서 각각 \\(f,g\\)이다.",
      "\\(tf(x)+tg(x)\\)",
      "\\(f(x)+tg(x)\\)",
      "\\((1-t)(f(x)+g(x))\\)",
      "\\((1-t)f(x)+tg(x)\\)"
    ],
    "en": [
      "For continuous \\(f,g:X\\to\\mathbb R^2\\), which formula gives a homotopy from \\(f\\) to \\(g\\)?",
      "Linear interpolation is continuous and equals \\(f,g\\) at \\(t=0,1\\), respectively.",
      "\\(tf(x)+tg(x)\\)",
      "\\(f(x)+tg(x)\\)",
      "\\((1-t)(f(x)+g(x))\\)",
      "\\((1-t)f(x)+tg(x)\\)"
    ]
  },
  "ps01a.hy.4.homotopy.q02": {
    "source": [
      "\\(H(x,t)=(1-t)x+2t\\)가 실수 직선을 수축시킨다. \\(H(14,1/2)\\)는?",
      "\\(14/2+2/2=8\\)이다."
    ],
    "en": [
      "The map \\(H(x,t)=(1-t)x+2t\\) contracts the real line. Find \\(H(14,1/2)\\).",
      "\\(14/2+2/2=8\\)."
    ]
  },
  "ps01a.hy.4.homotopy.q03": {
    "source": [
      "공집합이 아닌 수축가능한 공간은 경로연결이다.",
      "수축 호모토피는 각 점에서 동일한 끝점까지의 경로를 제공한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A nonempty contractible space is path-connected.",
      "A contraction supplies a path from each point to a common endpoint.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.4.loops.q01": {
    "source": [
      "원 \\(S^1\\)에서 기점 1인 루프 \\(t\\mapsto e^{6\\pi it}\\)의 역경로가 나타내는 기본군 원소는? 표준 반시계 생성원을 1로 둔다.",
      "원래 감김수는 3이고 역경로는 부호를 바꾼다.",
      "\\(-3\\)",
      "\\(3\\)",
      "\\(-6\\)",
      "\\(0\\)"
    ],
    "en": [
      "What element of the fundamental group of \\(S^1\\) is represented by the reverse of the loop \\(t\\mapsto e^{6\\pi it}\\) based at 1? Use the counterclockwise generator 1.",
      "The original winding number is 3; reversing a loop changes its sign.",
      "\\(-3\\)",
      "\\(3\\)",
      "\\(-6\\)",
      "\\(0\\)"
    ]
  },
  "ps01a.hy.4.loops.q02": {
    "source": [
      "표준 생성원에 대한 감김수가 각각 7과 -4인 두 원의 루프를 차례로 합성한다. 결과의 감김수는?",
      "감김수는 루프 합성에서 더해져 3이 된다."
    ],
    "en": [
      "Concatenate two loops in the circle with winding numbers 7 and -4 relative to the standard generator. Find the resulting winding number.",
      "Winding numbers add under concatenation, giving 3."
    ]
  },
  "ps01a.hy.4.loops.q03": {
    "source": [
      "모든 경로연결 공간의 기본군은 자명하다.",
      "원은 경로연결이지만 기본군이 \\(\\mathbb Z\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every path-connected space has trivial fundamental group.",
      "The circle is path-connected but has fundamental group \\(\\mathbb Z\\).",
      "True",
      "False"
    ]
  },
  "ps01a.hy.4.equivalence.q01": {
    "source": [
      "\\(S^1\\times[0,1]\\)의 변형수축 대상이 될 수 있는 부분공간은?",
      "\\(H((z,s),t)=(z,(1-t)s)\\)는 \\(S^1\\times\\{0\\}\\)를 점별로 고정하는 변형수축이다.",
      "\\(\\{(1,0)\\}\\)",
      "\\(S^1\\times\\{0\\}\\)",
      "\\(\\{1,-1\\}\\times\\{0\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "Which subspace can be a deformation retract of \\(S^1\\times[0,1]\\)?",
      "\\(H((z,s),t)=(z,(1-t)s)\\) is a deformation retraction fixing \\(S^1\\times\\{0\\}\\) pointwise.",
      "\\(\\{(1,0)\\}\\)",
      "\\(S^1\\times\\{0\\}\\)",
      "\\(\\{1,-1\\}\\times\\{0\\}\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "ps01a.hy.4.equivalence.q02": {
    "source": [
      "호모토피 동치인 경로연결 공간에 대해 반드시 성립하는 것은?",
      "호모토피 역함수는 적절한 기점 선택과 기점변환을 통해 기본군의 역동형을 유도한다.",
      "위상동형이다.",
      "같은 기수를 가진다.",
      "기본군이 동형이다.",
      "둘 다 콤팩트하거나 둘 다 비콤팩트이다."
    ],
    "en": [
      "What must hold for homotopy-equivalent path-connected spaces?",
      "Homotopy inverses induce inverse fundamental-group isomorphisms with appropriate basepoints and basepoint changes.",
      "They are homeomorphic.",
      "They have equal cardinality.",
      "Their fundamental groups are isomorphic.",
      "Both are compact or both are noncompact."
    ]
  },
  "ps01a.hy.4.equivalence.q03": {
    "source": [
      "\\(S^1\\times S^1\\times[0,1]^3\\)의 기본군은 자유 아벨군이다. 그 계수를 구하라.",
      "세 구간은 수축가능하고 두 원의 기본군의 곱은 \\(\\mathbb Z^2\\)이다."
    ],
    "en": [
      "The fundamental group of \\(S^1\\times S^1\\times[0,1]^3\\) is free abelian. Find its rank.",
      "The three intervals are contractible, and the product of the two circle groups is \\(\\mathbb Z^2\\)."
    ]
  },
  "ps01a.hy.7.relative.q01": {
    "source": [
      "부분공간 \\(A\\subseteq X\\)에 대한 상대 특이 사슬군 \\(C_n(X,A)\\)의 정의는?",
      "상대 사슬 복합체는 부분 사슬 복합체에 대한 몫이다.",
      "\\(C_n(X)/C_n(A)\\)",
      "\\(C_n(A)/C_n(X)\\)",
      "\\(C_n(X)\\oplus C_n(A)\\)",
      "\\(H_n(X)/H_n(A)\\)"
    ],
    "en": [
      "How is the relative singular chain group \\(C_n(X,A)\\) defined for \\(A\\subseteq X\\)?",
      "The relative chain complex is the quotient by the subcomplex.",
      "\\(C_n(X)/C_n(A)\\)",
      "\\(C_n(A)/C_n(X)\\)",
      "\\(C_n(X)\\oplus C_n(A)\\)",
      "\\(H_n(X)/H_n(A)\\)"
    ]
  },
  "ps01a.hy.7.relative.q02": {
    "source": [
      "\\(X\\)가 닫힌 2차원 원판 3개의 분리합이고 \\(A\\)는 그 경계 원들의 분리합이다. \\(H_2(X,A;\\mathbb Z)\\)의 계수는?",
      "각 원판-경계 쌍이 상대 2차 호몰로지에 \\(\\mathbb Z\\) 하나씩 기여한다."
    ],
    "en": [
      "Let \\(X\\) be the disjoint union of three closed 2-disks and \\(A\\) the union of their boundary circles. Find the rank of \\(H_2(X,A;\\mathbb Z)\\).",
      "Each disk-boundary pair contributes one copy of \\(\\mathbb Z\\) to relative degree-2 homology."
    ]
  },
  "ps01a.hy.7.relative.q03": {
    "source": [
      "모든 \\(n\\)에 대해 \\(H_n(X,X;\\mathbb Z)=0\\)이다.",
      "상대 사슬 복합체 자체가 영 복합체이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For all \\(n\\), \\(H_n(X,X;\\mathbb Z)=0\\).",
      "The relative chain complex itself is zero.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.7.exact.q01": {
    "source": [
      "아벨군의 완전열 \\(0\\to A\\xrightarrow{f}B\\xrightarrow{g}C\\to0\\)에서 반드시 성립하는 것은?",
      "중간 항에서 완전하다는 것은 앞 사상의 상이 뒤 사상의 핵과 같다는 뜻이다. 분할은 보장되지 않는다.",
      "\\(\\operatorname{im}g=0\\)",
      "\\(\\operatorname{im}f=\\ker g\\)",
      "\\(\\ker f=A\\)",
      "\\(B=A\\oplus C\\)"
    ],
    "en": [
      "In an exact sequence of abelian groups \\(0\\to A\\xrightarrow{f}B\\xrightarrow{g}C\\to0\\), which must hold?",
      "Exactness at the middle term means that the preceding image equals the following kernel. Splitting is not guaranteed.",
      "\\(\\operatorname{im}g=0\\)",
      "\\(\\operatorname{im}f=\\ker g\\)",
      "\\(\\ker f=A\\)",
      "\\(B=A\\oplus C\\)"
    ]
  },
  "ps01a.hy.7.exact.q02": {
    "source": [
      "완전열 \\(0\\to\\mathbb Z^2\\to\\mathbb Z^7\\to C\\to0\\)에서 \\(C\\)의 자유 계수는?",
      "유리수와 텐서하여 차원을 계산하면 \\(7-2=5\\)이다."
    ],
    "en": [
      "In the exact sequence \\(0\\to\\mathbb Z^2\\to\\mathbb Z^7\\to C\\to0\\), find the free rank of \\(C\\).",
      "Tensoring with the rationals and taking dimensions gives \\(7-2=5\\)."
    ]
  },
  "ps01a.hy.7.exact.q03": {
    "source": [
      "정확열 \\(0\\to\\mathbb Z/3\\xrightarrow{[x]\\mapsto[3x]}\\mathbb Z/9\\xrightarrow{\\pi}\\mathbb Z/3\\to0\\)에서 표준 사영 \\(\\pi\\)에는 군 준동형인 오른쪽 역함수가 존재한다.",
      "\\(\\mathbb Z/9\\)에서 3을 곱해 0이 되는 원소는 모두 3의 배수이므로 \\(\\pi\\)가 이들을 0으로 보낸다. 따라서 \\([1]\\)의 상을 정해 오른쪽 역함수를 만들 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the exact sequence \\(0\\to\\mathbb Z/3\\xrightarrow{[x]\\mapsto[3x]}\\mathbb Z/9\\xrightarrow{\\pi}\\mathbb Z/3\\to0\\), the standard projection \\(\\pi\\) admits a group-homomorphic right inverse.",
      "Every element of \\(\\mathbb Z/9\\) annihilated by multiplication by 3 is a multiple of 3 and maps to zero under \\(\\pi\\). No such element can be the image of \\([1]\\) under a right inverse.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.7.mv.q01": {
    "source": [
      "공간 \\(X=U\\cup V\\)에서 \\(U,V\\)가 열린 수축가능 공간이고 교집합이 원과 호모토피 동치이다. \\(H_2(X;\\mathbb Z)\\)는?",
      "Mayer–Vietoris 완전열에서 \\(H_2(X)\\cong H_1(U\\cap V)\\cong\\mathbb Z\\)이다.",
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "en": [
      "Let \\(X=U\\cup V\\), where \\(U,V\\) are open contractible spaces and their intersection is homotopy equivalent to a circle. What is \\(H_2(X;\\mathbb Z)\\)?",
      "The Mayer–Vietoris sequence gives \\(H_2(X)\\cong H_1(U\\cap V)\\cong\\mathbb Z\\).",
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)"
    ]
  },
  "ps01a.hy.7.mv.q02": {
    "source": [
      "Mayer–Vietoris 완전열에서 교집합의 n차 호몰로지 다음에 오는 항은? 계수는 정수이다.",
      "교집합의 두 포함사상이 두 부분공간의 호몰로지 직합으로 가는 사상을 유도한다.",
      "\\(H_{n-1}(X)\\)",
      "\\(H_{n+1}(X)\\)",
      "\\(H_n(U\\cap V)\\)",
      "\\(H_n(U)\\oplus H_n(V)\\)"
    ],
    "en": [
      "In the Mayer–Vietoris sequence, what term follows the degree-n homology of the intersection? Use integer coefficients.",
      "The two inclusions from the intersection induce a map to the direct sum of the homology groups of the two pieces.",
      "\\(H_{n-1}(X)\\)",
      "\\(H_{n+1}(X)\\)",
      "\\(H_n(U\\cap V)\\)",
      "\\(H_n(U)\\oplus H_n(V)\\)"
    ]
  },
  "ps01a.hy.7.mv.q03": {
    "source": [
      "\\(X=U\\cup V\\)에서 \\(U,V\\)는 열린 수축가능 공간이며 교집합은 정확히 6개의 경로성분을 가진다. \\(H_1(X;\\mathbb Z)\\)의 자유 계수는?",
      "완전열에서 \\(H_1(X)\\)는 \\(H_0(U\\cap V)\\to H_0(U)\\oplus H_0(V)\\)의 핵이다. 이 사상의 계수는 1이므로 핵의 계수는 \\(6-1=5\\)이다."
    ],
    "en": [
      "Let \\(X=U\\cup V\\), with \\(U,V\\) open and contractible and their intersection having exactly six path components. Find the free rank of \\(H_1(X;\\mathbb Z)\\).",
      "Exactness identifies \\(H_1(X)\\) with the kernel of \\(H_0(U\\cap V)\\to H_0(U)\\oplus H_0(V)\\). That map has rank 1, so its kernel has rank \\(6-1=5\\)."
    ]
  },
  "ps01a.hy.8.axioms.q01": {
    "source": [
      "호모토픽인 두 쌍의 사상이 같은 호몰로지 준동형을 유도한다는 공리는?",
      "호모토피 공리는 호몰로지 함자의 호모토피 불변성을 말한다.",
      "절제 공리",
      "호모토피 공리",
      "차원 공리",
      "완전성 공리"
    ],
    "en": [
      "Which axiom says that homotopic maps of pairs induce the same homology homomorphism?",
      "The homotopy axiom expresses homotopy invariance of the homology functor.",
      "Excision axiom",
      "Homotopy axiom",
      "Dimension axiom",
      "Exactness axiom"
    ]
  },
  "ps01a.hy.8.axioms.q02": {
    "source": [
      "정수 계수 보통 호몰로지에서 한 점 공간의 \\(H_4\\)의 계수를 구하라.",
      "차원 공리에 의해 양의 차수의 점 호몰로지는 0이다."
    ],
    "en": [
      "Find the rank of \\(H_4\\) of a one-point space in ordinary integral homology.",
      "The dimension axiom makes the positive-degree homology of a point zero."
    ]
  },
  "ps01a.hy.8.axioms.q03": {
    "source": [
      "일반화 호몰로지 이론은 보통 호몰로지의 차원 공리를 반드시 만족해야 한다.",
      "일반화 호몰로지는 차원 공리를 생략하며 점의 여러 차수에서 비자명한 계수군을 가질 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "A generalized homology theory must satisfy the dimension axiom of ordinary homology.",
      "Generalized homology omits the dimension axiom and may have nontrivial coefficient groups of a point in several degrees.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.8.reduced.q01": {
    "source": [
      "비어 있지 않은 기점 CW 복합체 \\(X\\)의 축소 현수에 대해 보통 축소 호몰로지가 만족하는 식은? \\(n\\ge1\\)이다.",
      "현수 동형은 축소 호몰로지의 차수를 하나 올린다.",
      "\\(\\widetilde H_n(\\Sigma X)\\cong\\widetilde H_{n+1}(X)\\)",
      "\\(\\widetilde H_n(\\Sigma X)\\cong\\widetilde H_n(X)\\)",
      "\\(\\widetilde H_n(\\Sigma X)\\cong\\widetilde H_{n-1}(X)\\)",
      "\\(\\widetilde H_n(\\Sigma X)=0\\)"
    ],
    "en": [
      "Which formula holds for ordinary reduced homology of the reduced suspension of a nonempty based CW complex \\(X\\), for \\(n\\ge1\\)?",
      "The suspension isomorphism shifts reduced homology up by one degree.",
      "\\(\\widetilde H_n(\\Sigma X)\\cong\\widetilde H_{n+1}(X)\\)",
      "\\(\\widetilde H_n(\\Sigma X)\\cong\\widetilde H_n(X)\\)",
      "\\(\\widetilde H_n(\\Sigma X)\\cong\\widetilde H_{n-1}(X)\\)",
      "\\(\\widetilde H_n(\\Sigma X)=0\\)"
    ]
  },
  "ps01a.hy.8.reduced.q02": {
    "source": [
      "7개의 점으로 이루어진 이산공간의 정수 계수 축소 0차 호몰로지의 계수는?",
      "증대 사상 \\(\\mathbb Z^7\\to\\mathbb Z\\)의 핵의 계수는 6이다."
    ],
    "en": [
      "Find the rank of reduced degree-zero integral homology of a discrete seven-point space.",
      "The kernel of the augmentation \\(\\mathbb Z^7\\to\\mathbb Z\\) has rank 6."
    ]
  },
  "ps01a.hy.8.reduced.q03": {
    "source": [
      "공집합이 아닌 경로연결 공간의 보통 축소 0차 호몰로지는 0이다.",
      "경로성분이 하나이므로 증대 사상은 동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A nonempty path-connected space has zero ordinary reduced degree-zero homology.",
      "There is one path component, so the augmentation is an isomorphism.",
      "True",
      "False"
    ]
  },
  "ps01a.hy.8.coefficients.q01": {
    "source": [
      "사슬 복합체 \\(0\\to\\mathbb Z\\xrightarrow{6}\\mathbb Z\\to0\\)에서 두 비영 항의 차수는 2, 1이다. 1차 호몰로지는?",
      "1차 경계 사상은 0이고 2차 경계 사상의 상은 \\(6\\mathbb Z\\)이다.",
      "\\(\\mathbb Z\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)"
    ],
    "en": [
      "In the chain complex \\(0\\to\\mathbb Z\\xrightarrow{6}\\mathbb Z\\to0\\), the nonzero terms have degrees 2 and 1. What is degree-one homology?",
      "The degree-one boundary is zero and the image of the degree-two boundary is \\(6\\mathbb Z\\).",
      "\\(\\mathbb Z\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)"
    ]
  },
  "ps01a.hy.8.coefficients.q02": {
    "source": [
      "공간 \\(X\\)의 호몰로지에서 \\(H_1(X;\\mathbb Z)=\\mathbb Z/5\\)이다. 유리수 계수 \\(H_1(X;\\mathbb Q)\\)는?",
      "유리수는 평탄한 정수 모듈이며 유한 비틀림군을 텐서하면 0이 된다.",
      "\\(0\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Q^5\\)"
    ],
    "en": [
      "Suppose \\(H_1(X;\\mathbb Z)=\\mathbb Z/5\\). What is \\(H_1(X;\\mathbb Q)\\)?",
      "The rationals are flat over the integers, and tensoring a finite torsion group with them gives zero.",
      "\\(0\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Q^5\\)"
    ]
  },
  "ps01a.hy.8.coefficients.q03": {
    "source": [
      "사슬 복합체 \\(0\\to(\\mathbb Z/2)^3\\xrightarrow{d}(\\mathbb Z/2)^4\\to0\\)에서 두 비영 항은 차수 2, 1이고 \\(d\\)의 선형 계수는 2이다. 1차 호몰로지의 원소 개수는?",
      "몫 벡터공간의 차원은 \\(4-2=2\\)이므로 원소 수는 \\(2^2=4\\)이다."
    ],
    "en": [
      "In \\(0\\to(\\mathbb Z/2)^3\\xrightarrow{d}(\\mathbb Z/2)^4\\to0\\), the nonzero terms have degrees 2 and 1, and \\(d\\) has linear rank 2. How many elements are in degree-one homology?",
      "The quotient vector space has dimension \\(4-2=2\\), hence \\(2^2=4\\) elements."
    ]
  },
  "ps01a.kelley.2.directed.q01": {
    "source": [
      "유향집합의 정의에서 임의의 두 지표 \\(i,j\\)에 필요한 조건은?",
      "유향성에는 공통 상계만 필요하며 전순서나 최소 상계는 필요하지 않다.",
      "두 지표가 항상 비교 가능하다.",
      "두 지표의 최소 상계가 존재한다.",
      "두 지표 이상의 공통 상계가 존재한다.",
      "모든 지표가 최대 원소이다."
    ],
    "en": [
      "In the definition of a directed set, what is required for any two indices \\(i,j\\)?",
      "Directedness requires a common upper bound, not a total order or least upper bound.",
      "They are always comparable.",
      "They have a least upper bound.",
      "They have a common upper bound.",
      "Every index is a greatest element."
    ]
  },
  "ps01a.kelley.2.directed.q02": {
    "source": [
      "\\(D=\\mathcal P(\\{1,2,3,4,5\\})\\)를 포함관계로 유향화한다. \\(\\{1,3\\}\\)과 \\(\\{2,3\\}\\)의 공통 상계는 몇 개인가?",
      "합집합 \\(\\{1,2,3\\}\\)을 반드시 포함하고 4,5의 포함 여부는 자유이므로 \\(2^2=4\\)이다."
    ],
    "en": [
      "Order \\(D=\\mathcal P(\\{1,2,3,4,5\\})\\) by inclusion. How many common upper bounds do \\(\\{1,3\\}\\) and \\(\\{2,3\\}\\) have?",
      "The union \\(\\{1,2,3\\}\\) is required, and 4 and 5 are optional, giving \\(2^2=4\\)."
    ]
  },
  "ps01a.kelley.2.directed.q03": {
    "source": [
      "자연수를 통상적인 순서로 지표화한 모든 수열은 네트이다.",
      "자연수의 통상 순서는 유향 순서이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every sequence indexed by the naturally ordered natural numbers is a net.",
      "The natural order on the natural numbers is directed.",
      "True",
      "False"
    ]
  },
  "ps01a.kelley.2.limits.q01": {
    "source": [
      "네트 \\((x_i)\\)가 \\(x\\)에 수렴한다는 뜻은?",
      "각 근방마다 그 이후의 모든 항이 근방에 들어가는 지표가 존재해야 한다.",
      "모든 근방에 적어도 한 번 속한다.",
      "모든 근방에 모든 항이 속한다.",
      "어떤 한 근방에 결국 속한다.",
      "모든 근방에 결국 속한다."
    ],
    "en": [
      "What does it mean for a net \\((x_i)\\) to converge to \\(x\\)?",
      "For each neighborhood there must be an index after which all terms lie in it.",
      "It belongs to every neighborhood at least once.",
      "All terms belong to every neighborhood.",
      "It is eventually in some neighborhood.",
      "It is eventually in every neighborhood of x."
    ]
  },
  "ps01a.kelley.2.limits.q02": {
    "source": [
      "4점 자명 위상 공간에서 임의의 네트가 가지는 서로 다른 극한점 수는?",
      "모든 점의 유일한 열린 근방은 전체 공간이므로 모든 점에 수렴한다."
    ],
    "en": [
      "How many distinct limits does any net have in a four-point indiscrete space?",
      "The only open neighborhood of each point is the whole space, so the net converges to every point."
    ]
  },
  "ps01a.kelley.2.limits.q03": {
    "source": [
      "하우스도르프 공간에서 모든 네트는 적어도 하나의 극한을 가진다.",
      "하우스도르프성은 유일성만 보장한다. 실수의 수열 \\(x_n=n\\)은 극한이 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every net in a Hausdorff space has at least one limit.",
      "Hausdorffness guarantees uniqueness, not existence. The sequence \\(x_n=n\\) in the real line has no limit.",
      "True",
      "False"
    ]
  },
  "ps01a.kelley.2.subnets.q01": {
    "source": [
      "임의의 위상공간에서 \\(x\\in\\overline A\\)를 네트로 특징짓는 조건은?",
      "근방을 역포함으로 유향화하여 각 근방과 A의 교집합에서 점을 선택하면 원하는 네트를 얻는다. 역은 극한 정의로 성립한다.",
      "A의 점들로 이루어진 x에 수렴하는 네트가 존재한다.",
      "A의 모든 네트가 x에 수렴한다.",
      "A의 모든 수열이 x에 수렴한다.",
      "A의 어떤 유한 부분집합이 x를 포함한다."
    ],
    "en": [
      "Which net condition characterizes \\(x\\in\\overline A\\) in an arbitrary topological space?",
      "Direct neighborhoods by reverse inclusion and choose a point of A in each. The converse follows from convergence.",
      "There exists a net in A converging to x.",
      "Every net in A converges to x.",
      "Every sequence in A converges to x.",
      "Some finite subset of A contains x."
    ]
  },
  "ps01a.kelley.2.subnets.q02": {
    "source": [
      "콤팩트 공간의 임의의 네트에 대해 반드시 존재하는 것은?",
      "콤팩트성은 모든 네트가 수렴 부분네트를 갖는 것과 동치이다.",
      "수렴하는 부분수열",
      "수렴하는 부분네트",
      "전체 네트의 유일한 극한",
      "결국 상수가 되는 부분네트"
    ],
    "en": [
      "What must exist for every net in a compact space?",
      "Compactness is equivalent to every net having a convergent subnet.",
      "A convergent subsequence",
      "A convergent subnet",
      "A unique limit of the whole net",
      "An eventually constant subnet"
    ]
  },
  "ps01a.kelley.2.subnets.q03": {
    "source": [
      "이산공간 \\(\\{0,1,2,3,4\\}\\)에서 수열 \\(x_n=n\\bmod 3\\)의 서로 다른 부분수열 극한의 개수는?",
      "0,1,2가 각각 무한히 나타나고 이산공간에서 수렴하는 수열은 결국 상수이다."
    ],
    "en": [
      "In the discrete space \\(\\{0,1,2,3,4\\}\\), how many distinct subsequential limits does \\(x_n=n\\bmod 3\\) have?",
      "Each of 0, 1, and 2 occurs infinitely often, and convergent sequences in a discrete space are eventually constant."
    ]
  },
  "ps01a.kelley.4.embedding.q01": {
    "source": [
      "위상적 매장의 정의는?",
      "상에는 공역의 부분공간 위상을 주며, 역함수도 연속이어야 한다.",
      "모든 연속 단사",
      "모든 연속 전사",
      "모든 열린 사상",
      "상에 대한 위상동형인 사상"
    ],
    "en": [
      "What is the definition of a topological embedding?",
      "The image has the subspace topology, and the inverse must also be continuous.",
      "Any continuous injection",
      "Any continuous surjection",
      "Any open map",
      "A map that is a homeomorphism onto its image"
    ]
  },
  "ps01a.kelley.4.embedding.q02": {
    "source": [
      "3점 이산공간 \\(X\\)에서 4점 이산공간 \\(Y\\)로 가는 서로 다른 위상적 매장의 수를 구하라.",
      "이산공간 사이의 모든 단사는 매장이므로 \\(4\\cdot3\\cdot2=24\\)이다."
    ],
    "en": [
      "How many distinct topological embeddings are there from a three-point discrete space \\(X\\) to a four-point discrete space \\(Y\\)?",
      "Every injection between discrete spaces is an embedding, so there are \\(4\\cdot3\\cdot2=24\\)."
    ]
  },
  "ps01a.kelley.4.embedding.q03": {
    "source": [
      "콤팩트 공간에서 하우스도르프 공간으로 가는 연속 단사는 매장이다.",
      "상에 대한 연속 전단사이며 상은 하우스도르프이므로 콤팩트-하우스도르프 정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A continuous injection from a compact space to a Hausdorff space is an embedding.",
      "It is a continuous bijection onto its Hausdorff image, so the compact-to-Hausdorff theorem applies.",
      "True",
      "False"
    ]
  },
  "ps01a.kelley.4.countability.q01": {
    "source": [
      "Urysohn 거리화 정리의 충분조건은? 여기서 정칙은 T1을 포함한다.",
      "정칙 T1 공간이 가산 기저를 가지면 거리화 가능하다.",
      "정칙이고 제2가산이다.",
      "하우스도르프이고 제1가산이다.",
      "T1이고 분리가능이다.",
      "정칙이고 제1가산이다."
    ],
    "en": [
      "What is a sufficient condition in the Urysohn metrization theorem? Here regular includes T1.",
      "A regular T1 space with a countable base is metrizable.",
      "Regular and second-countable.",
      "Hausdorff and first-countable.",
      "T1 and separable.",
      "Regular and first-countable."
    ]
  },
  "ps01a.kelley.4.countability.q02": {
    "source": [
      "이산 위상을 가진 9점 공간의 기저가 가질 수 있는 최소 원소 수는?",
      "각 한원소 집합이 기저에 반드시 들어가고 이 집합들만으로 기저가 된다."
    ],
    "en": [
      "What is the minimum number of elements of a base for a nine-point discrete space?",
      "Every singleton must be in the base, and the singletons alone form a base."
    ]
  },
  "ps01a.kelley.4.countability.q03": {
    "source": [
      "모든 거리화 가능한 공간은 제2가산이다.",
      "비가산 이산공간은 이산 거리로 거리화 가능하지만 모든 한원소 집합이 기저에 필요하다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every metrizable space is second-countable.",
      "An uncountable discrete space is metrizable by the discrete metric but requires every singleton in a base.",
      "True",
      "False"
    ]
  },
  "ps01a.kelley.4.product.q01": {
    "source": [
      "가산 개의 거리화 가능 공간의 곱에 곱위상을 주면 무엇이 성립하는가?",
      "각 거리를 1로 절단하고 가중치 \\(2^{-n}\\)로 합하면 곱위상을 유도하는 거리를 얻는다.",
      "반드시 콤팩트이다.",
      "거리화 가능하다.",
      "반드시 이산이다.",
      "반드시 연결이다."
    ],
    "en": [
      "What holds for a countable product of metrizable spaces with the product topology?",
      "Truncate each metric at 1 and sum with weights \\(2^{-n}\\) to obtain a metric inducing the product topology.",
      "It is necessarily compact.",
      "It is metrizable.",
      "It is necessarily discrete.",
      "It is necessarily connected."
    ]
  },
  "ps01a.kelley.4.product.q02": {
    "source": [
      "집합족이 국소유한이라는 것은 무엇을 의미하는가?",
      "국소유한성은 점마다 적절한 근방에서 만나는 집합의 개수에 관한 조건이다.",
      "집합족 전체가 유한하다.",
      "각 집합이 유한하다.",
      "각 점에 유한 개의 집합만 만나는 근방이 있다.",
      "각 점이 정확히 한 집합에 속한다."
    ],
    "en": [
      "What does it mean for a family of subsets to be locally finite?",
      "Local finiteness bounds the number of members meeting a suitable neighborhood of each point.",
      "The entire family is finite.",
      "Each member is finite.",
      "Each point has a neighborhood meeting only finitely many members.",
      "Each point belongs to exactly one member."
    ]
  },
  "ps01a.kelley.4.product.q03": {
    "source": [
      "\\(\\mathbb R^2\\)에 거리 \\(d((x,y),(u,v))=2|x-u|+3|y-v|\\)를 준다. \\((1,4)\\)와 \\((4,2)\\) 사이의 거리는?",
      "\\(2\\cdot3+3\\cdot2=12\\)이다."
    ],
    "en": [
      "Equip \\(\\mathbb R^2\\) with \\(d((x,y),(u,v))=2|x-u|+3|y-v|\\). Find the distance between \\((1,4)\\) and \\((4,2)\\).",
      "\\(2\\cdot3+3\\cdot2=12\\)."
    ]
  },
  "ps01a.kelley.7.pointwise.q01": {
    "source": [
      "함수 전체의 공간 \\(Y^X\\)에 주는 점별 수렴 위상과 같은 것은?",
      "함수를 X로 지표화한 Y의 좌표들의 모임으로 보면 각 평가 사상이 곱의 좌표 사상이다.",
      "곱위상",
      "상자 위상",
      "이산 위상",
      "자명 위상"
    ],
    "en": [
      "Which topology on the space of all functions \\(Y^X\\) is the topology of pointwise convergence?",
      "Viewing functions as X-indexed tuples in Y, each evaluation map is a product projection.",
      "Product topology",
      "Box topology",
      "Discrete topology",
      "Indiscrete topology"
    ]
  },
  "ps01a.kelley.7.pointwise.q02": {
    "source": [
      "정의역이 4점 집합이고 공역이 3점 집합인 모든 함수의 개수는?",
      "각 정의역 점마다 세 가지 선택이 있으므로 \\(3^4=81\\)이다."
    ],
    "en": [
      "How many functions are there from a four-element set to a three-element set?",
      "Each domain point has three choices, so there are \\(3^4=81\\)."
    ]
  },
  "ps01a.kelley.7.pointwise.q03": {
    "source": [
      "점별 수렴 위상에서 고정된 점에 대한 평가 사상은 연속이다.",
      "각 평가 사상은 곱위상의 좌표 사상이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Evaluation at a fixed point is continuous in the topology of pointwise convergence.",
      "Each evaluation map is a coordinate projection in the product topology.",
      "True",
      "False"
    ]
  },
  "ps01a.kelley.7.compact-open.q01": {
    "source": [
      "\\(C(X,Y)\\)의 콤팩트-열린 위상의 표준 부분기저는?",
      "정의역의 콤팩트 집합 K를 공역의 열린집합 U 안으로 보내는 함수들의 모임이 부분기저를 이룬다.",
      "\\(\\{f:f(U)\\subset K\\},\\ U\\text{ 열림},\\ K\\text{ 콤팩트}\\)",
      "\\(\\{f:f(K)\\subset U\\},\\ K\\text{ 콤팩트},\\ U\\text{ 열림}\\)",
      "\\(\\{f:f(K)=K\\},\\ K\\subset X=Y\\)",
      "\\(\\{f:f(X)=Y\\}\\)"
    ],
    "en": [
      "What is the standard subbase for the compact-open topology on \\(C(X,Y)\\)?",
      "The sets of functions carrying a compact domain subset K into an open codomain subset U form the subbase.",
      "\\(\\{f:f(U)\\subset K\\},\\ U\\text{ open},\\ K\\text{ compact}\\)",
      "\\(\\{f:f(K)\\subset U\\},\\ K\\text{ compact},\\ U\\text{ open}\\)",
      "\\(\\{f:f(K)=K\\},\\ K\\subset X=Y\\)",
      "\\(\\{f:f(X)=Y\\}\\)"
    ]
  },
  "ps01a.kelley.7.compact-open.q02": {
    "source": [
      "3점 이산공간 \\(X=\\{a,b,c\\}\\)와 \\(Y=\\{0,1,2,3\\}\\)에 대해 \\(f(\\{a,b\\})\\subset\\{0,1\\}\\)인 연속함수의 수를 구하라. Y도 이산이다.",
      "a,b에는 각각 2가지, c에는 4가지 선택이 있어 \\(2\\cdot2\\cdot4=16\\)이다."
    ],
    "en": [
      "Let \\(X=\\{a,b,c\\}\\) and \\(Y=\\{0,1,2,3\\}\\) be discrete. Count continuous maps with \\(f(\\{a,b\\})\\subset\\{0,1\\}\\).",
      "There are two choices each for a and b and four for c, giving \\(2\\cdot2\\cdot4=16\\)."
    ]
  },
  "ps01a.kelley.7.compact-open.q03": {
    "source": [
      "콤팩트-열린 위상은 항상 점별 수렴 위상보다 엄밀히 더 섬세하다.",
      "정의역이 유한 이산공간이면 콤팩트 집합이 유한이므로 두 위상은 일치한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The compact-open topology is always strictly finer than the topology of pointwise convergence.",
      "For a finite discrete domain, compact subsets are finite, so the two topologies coincide.",
      "True",
      "False"
    ]
  },
  "ps01a.kelley.7.uniform.q01": {
    "source": [
      "콤팩트 거리공간 \\(X\\)에서 연속 실함수족이 균등 유계이고 동등연속이면 균등 위상에서 어떤 성질을 갖는가?",
      "Arzelà–Ascoli 정리에 의해 상대 콤팩트이다. 함수족 자체의 닫힘은 가정되지 않았다.",
      "함수족 자체가 반드시 닫혀 있다.",
      "함수족이 유한이다.",
      "폐포가 콤팩트이다.",
      "모든 함수가 상수이다."
    ],
    "en": [
      "If a family of continuous real functions on a compact metric space \\(X\\) is uniformly bounded and equicontinuous, what holds in the uniform topology?",
      "Arzelà–Ascoli gives relative compactness. The family itself is not assumed closed.",
      "The family itself must be closed.",
      "The family is finite.",
      "Its closure is compact.",
      "All functions are constant."
    ]
  },
  "ps01a.kelley.7.uniform.q02": {
    "source": [
      "\\([0,1]\\)의 함수족 중 동등연속이 아닌 것은?",
      "\\(\\sin(nx)\\)의 값은 \\(x=0\\)과 \\(x=\\pi/(2n)\\)에서 1만큼 차이가 나므로 이 함수족은 0에서 동등연속이 아니다. 나머지 함수족 각각은 공통 립시츠 상수를 가진다.",
      "\\(\\{x\\mapsto x/n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto ax:|a|\\le1\\}\\)",
      "\\(\\{x\\mapsto \\sin(nx):n\\ge1\\}\\)"
    ],
    "en": [
      "Which family on \\([0,1]\\) is not equicontinuous?",
      "The values of \\(\\sin(nx)\\) at \\(0\\) and \\(\\pi/(2n)\\) differ by 1, so this family is not equicontinuous at zero. Each of the other families has a common Lipschitz bound.",
      "\\(\\{x\\mapsto x/n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto n:n\\ge1\\}\\)",
      "\\(\\{x\\mapsto ax:|a|\\le1\\}\\)",
      "\\(\\{x\\mapsto \\sin(nx):n\\ge1\\}\\)"
    ]
  },
  "ps01a.kelley.7.uniform.q03": {
    "source": [
      "\\([-2,2]\\)에서 \\(f(x)=x^2+1\\), \\(g(x)=1\\)의 균등 거리를 구하라.",
      "\\(\\sup_{|x|\\le2}|x^2|=4\\)이다."
    ],
    "en": [
      "Find the uniform distance between \\(f(x)=x^2+1\\) and \\(g(x)=1\\) on \\([-2,2]\\).",
      "\\(\\sup_{|x|\\le2}|x^2|=4\\)."
    ]
  },
  "ps01a.steen.1.bases.q01": {
    "source": [
      "집합 \\(X\\) 위의 위상에 반드시 포함되어야 하는 집합은?",
      "위상의 공리에 의해 공집합과 전체 집합이 열린집합이다.",
      "모든 한원소 집합",
      "\\(\\varnothing,X\\)",
      "모든 진부분집합",
      "모든 가산 부분집합"
    ],
    "en": [
      "Which sets must belong to every topology on a set \\(X\\)?",
      "The topology axioms require the empty set and the whole set to be open.",
      "\\(\\{x\\}\\text{ for every }x\\in X\\)",
      "\\(\\varnothing,X\\)",
      "\\(\\text{All proper subsets of }X\\)",
      "\\(\\text{All countable subsets of }X\\)"
    ]
  },
  "ps01a.steen.1.bases.q02": {
    "source": [
      "8점 집합을 크기가 2, 3, 3인 세 블록으로 분할하고 블록들의 합집합을 열린집합으로 정한다. 열린집합 수는?",
      "각 블록의 포함 여부가 독립적이므로 \\(2^3=8\\)이다."
    ],
    "en": [
      "Partition an eight-point set into three blocks of sizes 2, 3, and 3. Declare unions of blocks open. How many open sets are there?",
      "Each block can independently be included or excluded, giving \\(2^3=8\\)."
    ]
  },
  "ps01a.steen.1.bases.q03": {
    "source": [
      "위상들의 임의 교집합은 같은 기저 집합 위의 위상이다.",
      "각 위상은 공집합, 전체집합 및 필요한 합집합과 유한 교집합을 포함하므로 공통 원소들의 모임도 같은 공리를 만족한다.",
      "참",
      "거짓"
    ],
    "en": [
      "An arbitrary intersection of topologies on the same underlying set is a topology on that set.",
      "Each topology contains the empty set, the whole set, and the required unions and finite intersections, so their intersection satisfies the same axioms.",
      "True",
      "False"
    ]
  },
  "ps01a.steen.1.interior.q01": {
    "source": [
      "임의의 위상공간에서 집합 \\(A\\)의 경계와 같은 식은?",
      "경계점은 모든 근방이 A와 그 여집합을 모두 만나는 점이다.",
      "\\(\\overline A\\cup\\overline{X\\setminus A}\\)",
      "\\(A\\setminus\\overline A\\)",
      "\\(\\overline A\\cap\\overline{X\\setminus A}\\)",
      "\\(\\operatorname{int}(A)\\cap\\operatorname{int}(X\\setminus A)\\)"
    ],
    "en": [
      "Which expression equals the boundary of a set \\(A\\) in an arbitrary topological space \\(X\\)?",
      "A boundary point is one whose every neighborhood meets both A and its complement.",
      "\\(\\overline A\\cup\\overline{X\\setminus A}\\)",
      "\\(A\\setminus\\overline A\\)",
      "\\(\\overline A\\cap\\overline{X\\setminus A}\\)",
      "\\(\\operatorname{int}(A)\\cap\\operatorname{int}(X\\setminus A)\\)"
    ]
  },
  "ps01a.steen.1.interior.q02": {
    "source": [
      "\\(X=\\{a,b,c,d,e\\}\\)에서 열린집합은 \\(\\varnothing,\\{a,b\\},\\{a,b,c\\},X\\)이다. \\(\\{a,b,d,e\\}\\)의 내부 원소 수는?",
      "그 집합에 포함되는 최대 열린집합은 \\(\\{a,b\\}\\)이다."
    ],
    "en": [
      "Let \\(X=\\{a,b,c,d,e\\}\\) have open sets \\(\\varnothing,\\{a,b\\},\\{a,b,c\\},X\\). How many points are in the interior of \\(\\{a,b,d,e\\}\\)?",
      "The largest open set contained in it is \\(\\{a,b\\}\\)."
    ]
  },
  "ps01a.steen.1.interior.q03": {
    "source": [
      "두 집합의 합집합의 내부는 항상 두 내부의 합집합과 같다.",
      "실수에서 \\(A=(-\\infty,0]\\), \\(B=[0,\\infty)\\)이면 합집합의 내부는 전체 실수지만 각 내부의 합집합에는 0이 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "The interior of a union of two sets always equals the union of their interiors.",
      "In the real line take \\(A=(-\\infty,0]\\), \\(B=[0,\\infty)\\). The union has interior the whole line, but the union of the interiors omits 0.",
      "True",
      "False"
    ]
  },
  "ps01a.steen.1.subspaces.q01": {
    "source": [
      "위상 \\(\\tau_1\\subseteq\\tau_2\\)가 같은 집합 X에 주어졌다. 어느 항등사상이 항상 연속인가?",
      "더 거친 위상의 열린집합은 더 섬세한 위상에서도 열려 있다.",
      "\\((X,\\tau_1)\\to(X,\\tau_2)\\)",
      "둘 다 아님",
      "둘 다",
      "\\((X,\\tau_2)\\to(X,\\tau_1)\\)"
    ],
    "en": [
      "Let \\(\\tau_1\\subseteq\\tau_2\\) be topologies on the same set X. Which identity map is always continuous?",
      "Every open set in the coarser topology is open in the finer topology.",
      "\\((X,\\tau_1)\\to(X,\\tau_2)\\)",
      "\\(\\text{Neither}\\)",
      "\\(\\text{Both}\\)",
      "\\((X,\\tau_2)\\to(X,\\tau_1)\\)"
    ]
  },
  "ps01a.steen.1.subspaces.q02": {
    "source": [
      "\\(A=[0,2)\\)를 실수의 부분공간으로 본다. A에서 열린집합이지만 실수에서는 열려 있지 않은 것은?",
      "\\([0,1)=A\\cap(-1,1)\\)이지만 실수에서는 0의 열린 근방을 포함하지 않는다.",
      "\\([0,1)\\)",
      "\\((0,1)\\)",
      "\\(\\{1\\}\\)",
      "\\([1,3/2]\\)"
    ],
    "en": [
      "Give \\(A=[0,2)\\) the subspace topology of the real line. Which set is open in A but not in the real line?",
      "\\([0,1)=A\\cap(-1,1)\\), but it contains no open real-line neighborhood of 0.",
      "\\([0,1)\\)",
      "\\((0,1)\\)",
      "\\(\\{1\\}\\)",
      "\\([1,3/2]\\)"
    ]
  },
  "ps01a.steen.1.subspaces.q03": {
    "source": [
      "\\(X=\\{1,2,3,4,5\\}\\)의 위상이 \\(\\varnothing,\\{1\\},\\{1,2\\},\\{1,2,3\\},X\\)로 이루어진다. \\(A=\\{2,4,5\\}\\)의 유도 위상의 열린집합 수는?",
      "A와 교차시키면 서로 다른 결과는 \\(\\varnothing,\\{2\\},A\\)뿐이다."
    ],
    "en": [
      "Let the topology on \\(X=\\{1,2,3,4,5\\}\\) consist of \\(\\varnothing,\\{1\\},\\{1,2\\},\\{1,2,3\\},X\\). How many open sets are in the induced topology on \\(A=\\{2,4,5\\}\\)?",
      "Intersecting with A gives only three distinct sets: \\(\\varnothing,\\{2\\},A\\)."
    ]
  },
  "ps01a.steen.6.particular-point.q01": {
    "source": [
      "최소 두 점인 집합 X에 특정점 p를 포함하는 모든 집합과 공집합을 열린집합으로 준다. 이 공간에 대해 성립하는 것은?",
      "모든 비어 있지 않은 열린집합은 p를 공유한다.",
      "하우스도르프이다.",
      "T1이다.",
      "임의의 두 비어 있지 않은 열린집합이 만난다.",
      "이산이다."
    ],
    "en": [
      "On a set X with at least two points, take the empty set and all sets containing a fixed point p as open. Which property holds?",
      "Every nonempty open set contains p.",
      "It is Hausdorff.",
      "It is T1.",
      "Any two nonempty open sets intersect.",
      "It is discrete."
    ]
  },
  "ps01a.steen.6.particular-point.q02": {
    "source": [
      "6점 집합에서 특정점 하나를 고정하고 공집합과 그 점을 포함하는 모든 집합을 열리게 한다. 열린집합 개수는?",
      "나머지 5점은 자유롭게 선택할 수 있으므로 \\(2^5+1=33\\)이다."
    ],
    "en": [
      "On a six-point set, fix a particular point and declare the empty set and all sets containing it open. How many open sets are there?",
      "The other five points can be chosen freely, giving \\(2^5+1=33\\)."
    ]
  },
  "ps01a.steen.6.particular-point.q03": {
    "source": [
      "두 점 이상인 특정점 위상에서 특정점 하나로 이루어진 집합은 조밀하다.",
      "모든 비어 있지 않은 열린집합이 그 점을 만나므로 폐포가 전체 공간이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a particular-point topology on at least two points, the singleton containing the particular point is dense.",
      "Every nonempty open set meets that point, so its closure is the whole space.",
      "True",
      "False"
    ]
  },
  "ps01a.steen.6.cofinite.q01": {
    "source": [
      "무한 집합 위의 유한 여집합 위상에 대한 올바른 설명은?",
      "열린 덮개의 비어 있지 않은 한 원소를 고르면 유한 개의 점만 남는다. 또한 두 비어 있지 않은 열린집합은 항상 만난다.",
      "하우스도르프이지만 비콤팩트이다.",
      "이산 위상이다.",
      "T1이 아니다.",
      "콤팩트이지만 하우스도르프가 아니다."
    ],
    "en": [
      "Which statement about the cofinite topology on an infinite set is correct?",
      "One nonempty member of an open cover leaves only finitely many points to cover. Also any two nonempty open sets intersect.",
      "Hausdorff but not compact.",
      "It is discrete.",
      "It is not T1.",
      "Compact but not Hausdorff."
    ]
  },
  "ps01a.steen.6.cofinite.q02": {
    "source": [
      "무한 집합 X의 유한 여집합 위상에서 서로 다른 세 점으로 이루어진 집합 A의 폐포에 속한 점은 몇 개인가?",
      "유한 부분집합은 닫혀 있으므로 A의 폐포는 A이다."
    ],
    "en": [
      "In the cofinite topology on an infinite set X, how many points are in the closure of a set A consisting of three distinct points?",
      "Every finite subset is closed, so the closure of A is A."
    ]
  },
  "ps01a.steen.6.cofinite.q03": {
    "source": [
      "유한 여집합 위상에서 서로 다른 항으로 이루어진 무한 수열의 극한은 존재하지 않는다.",
      "임의의 점의 근방은 유한 개의 점만 제외하므로 서로 다른 항들의 수열은 모든 점에 수렴한다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the cofinite topology, an infinite sequence of distinct terms has no limit.",
      "Every neighborhood omits only finitely many points, so a sequence of distinct terms converges to every point.",
      "True",
      "False"
    ]
  },
  "ps01a.steen.6.standard-counterexamples.q01": {
    "source": [
      "유계이고 닫힌 부분집합이 콤팩트일 필요는 없음을 보여주는 거리공간은? 제시된 공간 자체를 그 부분집합으로 사용한다.",
      "무한 이산공간은 전체로서 닫히고 유계이지만 한원소 열린 덮개는 유한 부분덮개를 갖지 않는다.",
      "거리 1인 무한 이산공간",
      "통상 거리의 닫힌 단위 구간",
      "유한 거리공간",
      "통상 거리의 한 점 공간"
    ],
    "en": [
      "Which metric space, taken as a subset of itself, shows that closed bounded subsets need not be compact?",
      "The infinite discrete space is closed in itself and bounded, but its singleton open cover has no finite subcover.",
      "An infinite discrete space with distinct-point distance 1",
      "The closed unit interval with the usual metric",
      "A finite metric space",
      "A one-point space with the usual metric"
    ]
  },
  "ps01a.steen.6.standard-counterexamples.q02": {
    "source": [
      "통상 위상의 \\(\\mathbb Q\\)에 대한 올바른 설명은?",
      "서로 다른 유리수 사이의 무리수로 두 점을 열린닫힌 부분집합으로 분리할 수 있다. 또한 유리수에는 고립점이 없다.",
      "경로연결이다.",
      "이산이 아니지만 모든 연결성분이 한 점이다.",
      "콤팩트이다.",
      "모든 점이 고립점이다."
    ],
    "en": [
      "Which describes \\(\\mathbb Q\\) with its usual topology?",
      "An irrational number between two rationals separates them by clopen subsets. No rational is isolated.",
      "It is path-connected.",
      "It is nondiscrete but every connected component is a singleton.",
      "It is compact.",
      "Every point is isolated."
    ]
  },
  "ps01a.steen.6.standard-counterexamples.q03": {
    "source": [
      "실수의 부분공간 \\(\\{1/n:1\\le n\\le 9\\}\\cup\\{0\\}\\)의 경로성분 수는?",
      "유한 실수 부분공간은 이산이며 모든 경로성분이 한 점이다."
    ],
    "en": [
      "How many path components does the real subspace \\(\\{1/n:1\\le n\\le 9\\}\\cup\\{0\\}\\) have?",
      "A finite real subspace is discrete, so every path component is a singleton."
    ]
  },
  "ps01a.steen.7.necessary.q01": {
    "source": [
      "하우스도르프이면서 거리화 불가능한 공간은?",
      "비가산 곱은 하우스도르프이지만 한 점의 가산 근방기저가 존재하지 않는다. 각 기본 근방은 유한 좌표만 제한하므로 가산 개로 모든 좌표를 제한할 수 없다.",
      "비가산 이산공간",
      "유리수의 통상 위상",
      "실수 직선의 부분공간",
      "비가산 지표 집합 I에 대한 두 점 이산공간의 곱(곱위상)"
    ],
    "en": [
      "Which space is Hausdorff but not metrizable?",
      "The uncountable product is Hausdorff but not first-countable. Basic neighborhoods restrict only finitely many coordinates, so countably many cannot control every coordinate.",
      "An uncountable discrete space",
      "The rationals with their usual topology",
      "A subspace of the usual real line",
      "The product of two-point discrete spaces over an uncountable index set I, with the product topology"
    ]
  },
  "ps01a.steen.7.necessary.q02": {
    "source": [
      "이산 거리에서 서로 다른 점의 거리를 1로 둔다. 11점 공간에서 반지름 \\(1/2\\)인 열린 공으로 공간을 덮는 데 필요한 최소 개수는?",
      "각 열린 공에는 중심점 하나만 들어가므로 열한 개가 필요하다."
    ],
    "en": [
      "Use the discrete metric with distinct-point distance 1. How many open balls of radius \\(1/2\\) are minimally needed to cover an eleven-point space?",
      "Each open ball contains only its center, so eleven are required."
    ]
  },
  "ps01a.steen.7.necessary.q03": {
    "source": [
      "모든 거리화 가능 공간은 하우스도르프이다.",
      "서로 다른 두 점의 거리의 3분의 1을 반지름으로 하는 열린 공들은 서로소이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every metrizable space is Hausdorff.",
      "Open balls with radii one-third of the distance between two distinct points are disjoint.",
      "True",
      "False"
    ]
  },
  "ps01a.steen.7.sorgenfrey.q01": {
    "source": [
      "하한 위상(기저가 [a,b)인 실수 직선)에 대해 올바른 것은?",
      "유리수는 조밀하고 \\([x,x+1/n)\\)이 국소기저이다. 가산 기저가 있다면 각 x마다 \\([x,x+1)\\) 안에서 x를 포함하는 서로 다른 기저 원소를 택할 수 있어 모순이다. 분리가능 거리공간은 제2가산이다.",
      "분리가능이고 제1가산이지만 거리화 불가능하다.",
      "제2가산이다.",
      "이산이다.",
      "하우스도르프가 아니다."
    ],
    "en": [
      "Which holds for the lower-limit topology on the real line (with base [a,b))?",
      "The rationals are dense and \\([x,x+1/n)\\) is a local base. Any base must contain distinct members containing x inside \\([x,x+1)\\) for each x, so it is uncountable. A separable metric space is second-countable.",
      "Separable and first-countable but not metrizable.",
      "Second-countable.",
      "Discrete.",
      "Not Hausdorff."
    ]
  },
  "ps01a.steen.7.sorgenfrey.q02": {
    "source": [
      "하한 위상을 가진 실수 직선에서 \\([0,2)\\cap[1,5)\\)에 속하는 정수의 개수는?",
      "교집합은 \\([1,2)\\)로 정수 1만 포함한다."
    ],
    "en": [
      "In the lower-limit real line, how many integers belong to \\([0,2)\\cap[1,5)\\)?",
      "The intersection is \\([1,2)\\), containing only the integer 1."
    ]
  },
  "ps01a.steen.7.sorgenfrey.q03": {
    "source": [
      "하한 실수 직선에서 \\([0,1)\\)은 열린집합이지만 닫힌집합은 아니다.",
      "여집합 \\(( -\\infty,0)\\cup[1,\\infty)\\)도 하한 위상에서 열려 있으므로 이 구간은 열린닫힌집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the lower-limit real line, \\([0,1)\\) is open but not closed.",
      "Its complement \\((-\\infty,0)\\cup[1,\\infty)\\) is also open in the lower-limit topology, so the interval is clopen.",
      "True",
      "False"
    ]
  },
  "ps01a.steen.7.criteria.q01": {
    "source": [
      "Nagata–Smirnov 거리화 정리에서 정칙 T1 공간에 추가할 필요충분조건은?",
      "정칙 T1 공간의 거리화 가능성은 시그마 국소유한 기저의 존재와 동치이다.",
      "가산 개의 유한 집합족의 합집합인 열린 덮개가 존재한다.",
      "가산 개의 국소유한 집합족의 합집합인 기저가 존재한다.",
      "각 점이 가산 근방기저를 가진다.",
      "가산 개의 점이 전체 공간에서 조밀하다."
    ],
    "en": [
      "In the Nagata–Smirnov metrization theorem, which additional condition on a regular T1 space is necessary and sufficient?",
      "Metrizability of a regular T1 space is equivalent to the existence of a sigma-locally finite base.",
      "It has an open cover that is a countable union of finite families.",
      "It has a base that is a countable union of locally finite families.",
      "Each point has a countable local base.",
      "It has a countable dense subset."
    ]
  },
  "ps01a.steen.7.criteria.q02": {
    "source": [
      "가산 기저가 없는 비가산 이산공간은 Nagata–Smirnov 정리와 왜 모순되지 않는가?",
      "각 점의 한원소 근방은 기저 원소 하나만 만난다. 국소유한 집합족 자체는 비가산일 수 있다.",
      "이산공간은 정칙 T1이 아니다.",
      "거리화 가능한 공간은 모두 가산이다.",
      "한원소 집합들의 기저 자체가 국소유한이다.",
      "한원소 집합들은 열려 있지 않다."
    ],
    "en": [
      "Why does an uncountable discrete space without a countable base not contradict the Nagata–Smirnov theorem?",
      "Each singleton neighborhood meets exactly one base member. A locally finite family may be uncountable.",
      "Discrete spaces are not regular T1.",
      "All metrizable spaces are countable.",
      "Its singleton base is itself locally finite.",
      "Singletons are not open."
    ]
  },
  "ps01a.steen.7.criteria.q03": {
    "source": [
      "\\(\\mathbb R\\)에서 \\(\\mathcal U=\\{(n-2,n+2):n\\in\\mathbb Z\\}\\)라 하자. 근방 \\((-1/2,1/2)\\)과 만나는 서로 다른 U의 원소 개수는?",
      "교집합이 비어 있지 않을 조건은 \\(-5/2<n<5/2\\)이며 정수는 -2,-1,0,1,2이다."
    ],
    "en": [
      "On \\(\\mathbb R\\), let \\(\\mathcal U=\\{(n-2,n+2):n\\in\\mathbb Z\\}\\). How many distinct members meet the neighborhood \\((-1/2,1/2)\\)?",
      "The intersection is nonempty exactly when \\(-5/2<n<5/2\\), giving integers -2,-1,0,1,2."
    ]
  },
  "ps01b.armstrong.1.homeomorphism.q01": {
    "source": [
      "다음 중 원 \\(S^1\\)과 위상동형인 공간은?",
      "정사각형 중심에서 방사 방향으로 원에 사영하면 위상동형을 얻는다.",
      "정사각형의 둘레",
      "닫힌 원판",
      "열린 구간",
      "구면 \\(S^2\\)"
    ],
    "en": [
      "Which space is homeomorphic to the circle \\(S^1\\)?",
      "Radial projection from the center of the square onto the circle is a homeomorphism.",
      "Boundary of a square",
      "Closed disk",
      "Open interval",
      "Sphere \\(S^2\\)"
    ]
  },
  "ps01b.armstrong.1.homeomorphism.q02": {
    "source": [
      "실수직선에서 서로 다른 점 6개를 제거하면 연결성분은 몇 개인가?",
      "점들을 순서대로 나열하면 양 끝의 두 반직선과 사이의 다섯 구간이 남는다."
    ],
    "en": [
      "How many connected components remain after deleting six distinct points from the real line?",
      "Ordering the points leaves two outer rays and five intervening intervals."
    ]
  },
  "ps01b.armstrong.1.homeomorphism.q03": {
    "source": [
      "위상동형은 연결성분의 개수를 보존한다.",
      "위상동형과 역함수가 모두 연결집합을 연결집합으로 보내므로 성분 사이에 전단사가 유도된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A homeomorphism preserves the number of connected components.",
      "Both the homeomorphism and its inverse preserve connectedness, inducing a bijection of components.",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.1.graphs.q01": {
    "source": [
      "연결된 유한 그래프에 새 꼭짓점 하나와 이를 기존 꼭짓점에 잇는 변 하나를 추가한다. 오일러 특성의 변화는?",
      "\\(V-E\\)에서 두 항이 각각 1씩 증가한다.",
      "\\(2\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ],
    "en": [
      "Add one new vertex and one edge joining it to an old vertex of a connected finite graph. How does the Euler characteristic change?",
      "Both terms in \\(V-E\\) increase by one.",
      "\\(2\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ]
  },
  "ps01b.armstrong.1.graphs.q02": {
    "source": [
      "꼭짓점 9개, 변 13개인 유한 그래프의 오일러 특성을 구하라.",
      "\\(9-13=-4\\)이다."
    ],
    "en": [
      "Find the Euler characteristic of a finite graph with 9 vertices and 13 edges.",
      "\\(9-13=-4\\)."
    ]
  },
  "ps01b.armstrong.1.graphs.q03": {
    "source": [
      "삼각형의 한 변 중간에 꼭짓점을 삽입하여 변을 둘로 나누면 그래프의 어떤 양이 변하는가?",
      "꼭짓점과 변이 각각 하나 증가하고 바탕 공간은 그대로이다.",
      "오일러 특성",
      "공간의 위상동형 유형",
      "꼭짓점의 수",
      "연결성분의 수"
    ],
    "en": [
      "Insert a vertex in the interior of one edge of a triangular graph, splitting that edge into two. Which quantity changes?",
      "One vertex and one edge are added, without changing the underlying space.",
      "Euler characteristic",
      "Homeomorphism type",
      "Number of vertices",
      "Number of connected components"
    ]
  },
  "ps01b.armstrong.1.surfaces.q01": {
    "source": [
      "정육면체의 표면과 위상동형인 공간은?",
      "중심에서 단위구면으로 방사 사영하면 연속인 역함수를 가진다.",
      "토러스",
      "닫힌 원판",
      "원통의 옆면",
      "\\(S^2\\)"
    ],
    "en": [
      "Which space is homeomorphic to the surface of a cube?",
      "Radial projection from the center onto the unit sphere has a continuous inverse.",
      "Torus",
      "Closed disk",
      "Lateral surface of a cylinder",
      "\\(S^2\\)"
    ]
  },
  "ps01b.armstrong.1.surfaces.q02": {
    "source": [
      "삼각분할된 닫힌 곡면에 꼭짓점 10개, 변 24개, 삼각형 16개가 있다. 오일러 특성은?",
      "\\(10-24+16=2\\)이다."
    ],
    "en": [
      "A triangulated closed surface has 10 vertices, 24 edges and 16 triangles. What is its Euler characteristic?",
      "\\(10-24+16=2\\)."
    ]
  },
  "ps01b.armstrong.1.surfaces.q03": {
    "source": [
      "닫힌 원판과 원은 경계 원을 공유하므로 위상동형이다.",
      "원에서 서로 다른 두 점을 제거하면 연결이 끊기지만 원판에서 임의의 두 점을 제거해도 경로연결이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A closed disk and its boundary circle are homeomorphic because they share the boundary circle.",
      "Deleting two distinct points disconnects the circle, whereas deleting any two points from the disk leaves it path connected.",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.4.quotient.q01": {
    "source": [
      "전사 \\(q:X\\to Y\\)가 몫사상일 때 \\(U\\subseteq Y\\)가 열린 집합일 필요충분조건은?",
      "몫위상의 정의이다.",
      "\\(q^{-1}(U)\\)가 연결됨",
      "\\(q^{-1}(U)\\)가 열림",
      "\\(q^{-1}(U)\\)가 닫힘",
      "\\(U\\)가 유한함"
    ],
    "en": [
      "For a quotient map \\(q:X\\to Y\\), when is \\(U\\subseteq Y\\) open?",
      "This is the defining property of the quotient topology.",
      "\\(q^{-1}(U)\\) is connected",
      "\\(q^{-1}(U)\\) is open",
      "\\(q^{-1}(U)\\) is closed",
      "\\(U\\) is finite"
    ]
  },
  "ps01b.armstrong.4.quotient.q02": {
    "source": [
      "이산공간 \\(X=\\{0,1,\\ldots,14\\}\\)에서 4로 나눈 나머지가 같은 점을 동일시한다. 몫공간의 점 개수는?",
      "나머지 0, 1, 2, 3이 모두 나타난다."
    ],
    "en": [
      "In the discrete space \\(X=\\{0,1,\\ldots,14\\}\\), identify points having the same remainder modulo 4. How many points are in the quotient?",
      "All four residues 0, 1, 2 and 3 occur."
    ]
  },
  "ps01b.armstrong.4.quotient.q03": {
    "source": [
      "몫사상은 항상 연속이다.",
      "열린 집합의 역상이 열려 있다는 것이 몫위상의 조건에 포함된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every quotient map is continuous.",
      "The quotient condition includes openness of the inverse image of every open set.",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.4.gluing.q01": {
    "source": [
      "정사각형 \\([0,1]^2\\)에서 \\((0,t)\\sim(1,t)\\)만 부과한다. 몫공간은?",
      "첫째 좌표의 양 끝만 같은 방향으로 붙이면 원과 구간의 곱이 된다.",
      "토러스",
      "실사영평면",
      "원통 \\(S^1\\times[0,1]\\)",
      "뫼비우스 띠"
    ],
    "en": [
      "On the square \\([0,1]^2\\), impose only \\((0,t)\\sim(1,t)\\). What is the quotient?",
      "Identifying the endpoints of the first coordinate without reversal gives a circle times an interval.",
      "Torus",
      "Real projective plane",
      "Cylinder \\(S^1\\times[0,1]\\)",
      "Möbius band"
    ]
  },
  "ps01b.armstrong.4.gluing.q02": {
    "source": [
      "정육각형의 경계에서 서로 마주 보는 꼭짓점 세 쌍만 각각 동일시하고 다른 점은 동일시하지 않는다. 몫 그래프의 변과 꼭짓점 개수 차이 \\(E-V\\)는?",
      "변의 내부는 그대로 6개이고 꼭짓점은 3개이다."
    ],
    "en": [
      "In the boundary of a hexagon, identify the three pairs of opposite vertices and no other points. Find \\(E-V\\) in the quotient graph.",
      "There are six unchanged edge interiors and three vertex classes."
    ]
  },
  "ps01b.armstrong.4.gluing.q03": {
    "source": [
      "정사각형에서 \\((0,t)\\sim(1,1-t)\\)만 부과한 몫의 경계는 몇 개의 연결성분을 갖는가?",
      "뫼비우스 띠가 되며 위와 아래의 변이 하나의 경계 원으로 연결된다.",
      "\\(2\\)",
      "\\(0\\)",
      "\\(4\\)",
      "\\(1\\)"
    ],
    "en": [
      "Identify only \\((0,t)\\sim(1,1-t)\\) in a square. How many connected components does the boundary of the quotient have?",
      "The quotient is a Möbius band; the top and bottom edges join into one boundary circle.",
      "\\(2\\)",
      "\\(0\\)",
      "\\(4\\)",
      "\\(1\\)"
    ]
  },
  "ps01b.armstrong.4.collapse.q01": {
    "source": [
      "닫힌 원판의 경계 전체를 한 점으로 축약하면 어떤 공간을 얻는가?",
      "원판 내부는 평면과 위상동형이고 경계 축약점은 그 한 점 콤팩트화의 무한원점이다.",
      "\\(S^2\\)",
      "\\(S^1\\)",
      "토러스",
      "뫼비우스 띠"
    ],
    "en": [
      "What space results from collapsing the entire boundary of a closed disk to one point?",
      "The disk interior is homeomorphic to the plane, and the collapsed boundary is its point at infinity in the one-point compactification.",
      "\\(S^2\\)",
      "\\(S^1\\)",
      "Torus",
      "Möbius band"
    ]
  },
  "ps01b.armstrong.4.collapse.q02": {
    "source": [
      "나무 그래프의 꼭짓점은 8개이고 변은 7개이다. 그중 서로 만나지 않는 두 변을 각각 한 점으로 축약하면 몫 그래프의 꼭짓점은 몇 개인가?",
      "각 변의 두 끝점이 하나가 되어 꼭짓점 수가 1씩 감소한다."
    ],
    "en": [
      "A tree has 8 vertices and 7 edges. Collapse two disjoint edges individually to points. How many vertices does the quotient graph have?",
      "Each collapse merges two endpoints, reducing the vertex count by one."
    ]
  },
  "ps01b.armstrong.4.collapse.q03": {
    "source": [
      "평면의 닫힌 단위원판에서 수평 지름 전체를 한 점으로 축약하면 구면 \\(S^2\\)와 위상동형인 공간이 된다.",
      "원점을 향한 선형 수축은 수평 지름을 자기 안으로 보내므로 몫공간의 수축을 유도한다. 이 몫공간은 축약 가능하지만 \\(S^2\\)는 그렇지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "Collapsing the entire horizontal diameter of the closed unit disk in the plane to one point produces a space homeomorphic to \\(S^2\\).",
      "The linear contraction toward the origin takes the horizontal diameter into itself, so it induces a contraction of the quotient. The quotient is contractible, unlike \\(S^2\\).",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.9.degree.q01": {
    "source": [
      "표준 방향을 준 원 위에서 \\(f(z)=z^{-4}\\)의 차수는?",
      "원이 역방향으로 네 번 감긴다.",
      "\\(0\\)",
      "\\(-1\\)",
      "\\(-4\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the degree of \\(f(z)=z^{-4}\\) on the standard oriented circle?",
      "The map winds around the circle four times in the negative direction.",
      "\\(0\\)",
      "\\(-1\\)",
      "\\(-4\\)",
      "\\(4\\)"
    ]
  },
  "ps01b.armstrong.9.degree.q02": {
    "source": [
      "방향이 주어진 \\(S^2\\)의 자기 사상 \\(f,g\\)의 차수가 각각 \\(-3,5\\)이다. \\(f\\circ g\\)의 차수는?",
      "최고차 호몰로지 위의 곱셈 사상들이 합성되므로 \\((-3)5=-15\\)이다."
    ],
    "en": [
      "Self-maps \\(f,g\\) of an oriented \\(S^2\\) have degrees \\(-3,5\\), respectively. Find the degree of \\(f\\circ g\\).",
      "The multiplication maps on top homology compose to give \\((-3)5=-15\\)."
    ]
  },
  "ps01b.armstrong.9.degree.q03": {
    "source": [
      "같은 방향의 구면 \\(S^n\\) 사이의 호모토픽 사상들은 차수가 같다 (\\(n\\ge1\\)).",
      "호모토픽 사상은 호몰로지에서 같은 사상을 유도한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Homotopic maps between oriented spheres \\(S^n\\) have equal degree (\\(n\\ge1\\)).",
      "Homotopic maps induce identical homology homomorphisms.",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.9.lefschetz.q01": {
    "source": [
      "\\(S^2\\)의 자기 사상 \\(f\\)가 차수 \\(-1\\)을 갖는다. 유리수 계수 레프셰츠 수 \\(L(f)\\)는?",
      "\\(H_0,H_2\\)에서의 트레이스가 각각 1과 -1이므로 합은 0이다.",
      "\\(2\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(0\\)"
    ],
    "en": [
      "A self-map \\(f\\) of \\(S^2\\) has degree \\(-1\\). What is its rational Lefschetz number \\(L(f)\\)?",
      "The traces on \\(H_0,H_2\\) are 1 and -1, so their sum is zero.",
      "\\(2\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ps01b.armstrong.9.lefschetz.q02": {
    "source": [
      "토러스의 자기 사상이 \\(H_1(-;\\mathbb Q)\\)에서 행렬 \\(A=\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\)를 유도한다. 레프셰츠 수는?",
      "\\(H_2\\)에서 행렬식 6이 작용하므로 \\(1-5+6=2\\)이다."
    ],
    "en": [
      "A self-map of the torus induces \\(A=\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\) on \\(H_1(-;\\mathbb Q)\\). Find its Lefschetz number.",
      "The action on \\(H_2\\) is multiplication by the determinant 6, so \\(1-5+6=2\\)."
    ]
  },
  "ps01b.armstrong.9.lefschetz.q03": {
    "source": [
      "유한 CW 복합체 \\(X\\)의 항등사상의 레프셰츠 수는 무엇과 같은가?",
      "각 호몰로지 벡터공간의 항등사상 트레이스는 차원이고 교대합은 오일러 특성이다.",
      "오일러 특성",
      "최고차 베티 수",
      "연결성분 수 (항상)",
      "최고차 세포의 수"
    ],
    "en": [
      "For a finite CW complex \\(X\\), what equals the Lefschetz number of its identity map?",
      "Each identity on homology has trace equal to its dimension, and the alternating sum is the Euler characteristic.",
      "Euler characteristic",
      "Top Betti number",
      "Number of components (always)",
      "Number of top-dimensional cells"
    ]
  },
  "ps01b.armstrong.9.fixedpoints.q01": {
    "source": [
      "유한 다면체의 연속 자기 사상 \\(f\\)에 대해 \\(L(f)=-3\\)이다. 반드시 성립하는 것은?",
      "레프셰츠 고정점 정리는 레프셰츠 수가 0이 아니면 고정점이 존재함을 보장한다.",
      "모든 점이 고정점이다",
      "고정점이 적어도 하나 존재한다",
      "고정점이 정확히 3개이다",
      "고정점이 없다"
    ],
    "en": [
      "A continuous self-map \\(f\\) of a finite polyhedron satisfies \\(L(f)=-3\\). What must hold?",
      "The Lefschetz fixed-point theorem guarantees a fixed point when the Lefschetz number is nonzero.",
      "Every point is fixed",
      "At least one fixed point exists",
      "There are exactly three fixed points",
      "There are no fixed points"
    ]
  },
  "ps01b.armstrong.9.fixedpoints.q02": {
    "source": [
      "원 위 회전 \\(f(z)=e^{2\\pi i/5}z\\)의 고정점 개수는?",
      "\\(z\\ne0\\)이고 회전 인자가 1이 아니므로 \\(f(z)=z\\)는 불가능하다."
    ],
    "en": [
      "How many fixed points does the circle rotation \\(f(z)=e^{2\\pi i/5}z\\) have?",
      "Since \\(z\\ne0\\) and the rotation factor is not 1, \\(f(z)=z\\) is impossible."
    ]
  },
  "ps01b.armstrong.9.fixedpoints.q03": {
    "source": [
      "레프셰츠 수가 0인 유한 다면체의 자기 사상은 반드시 고정점이 없다.",
      "원의 항등사상은 레프셰츠 수 \\(1-1=0\\)이지만 모든 점을 고정한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A self-map of a finite polyhedron with Lefschetz number zero must be fixed-point-free.",
      "The identity on a circle has Lefschetz number \\(1-1=0\\) but fixes every point.",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.10.coverings.q01": {
    "source": [
      "원 위 사상 \\(p(z)=z^7\\)에 대한 설명으로 옳은 것은?",
      "충분히 짧은 열린 호의 역상은 서로소인 일곱 열린 호이다.",
      "위상동형이다",
      "단사이지만 전사가 아니다",
      "분기점을 갖는 덮개이다",
      "7겹 덮개사상이다"
    ],
    "en": [
      "Which statement about the circle map \\(p(z)=z^7\\) is correct?",
      "The inverse image of a sufficiently short open arc consists of seven disjoint open arcs.",
      "It is a homeomorphism",
      "It is injective but not surjective",
      "It is a branched covering with branch points",
      "It is a seven-sheeted covering"
    ]
  },
  "ps01b.armstrong.10.coverings.q02": {
    "source": [
      "원 위의 덮개사상 \\(p(z)=z^{12}\\)에 대해 \\(p^{-1}(-1)\\)의 점 개수는?",
      "단위원 위에 서로 다른 12개의 12제곱근이 존재한다."
    ],
    "en": [
      "For the circle covering \\(p(z)=z^{12}\\), how many points lie in \\(p^{-1}(-1)\\)?",
      "There are twelve distinct twelfth roots of -1 on the unit circle."
    ]
  },
  "ps01b.armstrong.10.coverings.q03": {
    "source": [
      "연결된 밑공간 위의 덮개에서 올의 기수는 모든 밑점에서 같다.",
      "균등하게 덮이는 근방에서 올의 기수는 국소적으로 일정하고, 연결성에 의해 전체에서 일정하다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a covering of a connected base, all fibers have the same cardinality.",
      "Fiber cardinality is locally constant on evenly covered neighborhoods, hence constant on a connected base.",
      "True",
      "False"
    ]
  },
  "ps01b.armstrong.10.lifting.q01": {
    "source": [
      "덮개 \\(p:\\mathbb R\\to S^1\\), \\(p(t)=e^{2\\pi it}\\)에서 시작점 0을 갖는 \\(\\gamma(s)=e^{-6\\pi is}\\) (\\(0\\le s\\le1\\))의 올린 경로의 끝점은?",
      "유일한 올림은 \\(-3s\\)이다.",
      "\\(-3\\)",
      "\\(3\\)",
      "\\(-6\\)",
      "\\(0\\)"
    ],
    "en": [
      "For the covering \\(p:\\mathbb R\\to S^1\\), \\(p(t)=e^{2\\pi it}\\), what is the endpoint of the lift of \\(\\gamma(s)=e^{-6\\pi is}\\) (\\(0\\le s\\le1\\)) starting at 0?",
      "The unique lift is \\(-3s\\).",
      "\\(-3\\)",
      "\\(3\\)",
      "\\(-6\\)",
      "\\(0\\)"
    ]
  },
  "ps01b.armstrong.10.lifting.q02": {
    "source": [
      "원 위의 덮개 \\(p(z)=z^9\\)의 덮개 변환 군의 원소 수는?",
      "9제곱근을 곱하는 회전이 모두 덮개 변환이며, 연결된 덮개의 변환은 한 점의 상으로 결정된다."
    ],
    "en": [
      "How many elements are in the deck transformation group of the circle covering \\(p(z)=z^9\\)?",
      "Multiplication by any ninth root of unity is a deck transformation; a deck transformation of a connected cover is determined by one point image."
    ]
  },
  "ps01b.armstrong.10.lifting.q03": {
    "source": [
      "원 위의 6겹 덮개 \\(z\\mapsto z^6\\)이 기본군 \\(\\mathbb Z\\)에 유도하는 부분군은?",
      "올린 원을 한 바퀴 돌면 밑의 원을 여섯 바퀴 돈다.",
      "\\(3\\mathbb Z\\)",
      "\\(6\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)"
    ],
    "en": [
      "Which subgroup of \\(\\mathbb Z\\) is the image on fundamental groups of the six-sheeted circle cover \\(z\\mapsto z^6\\)?",
      "A single circuit of the covering circle projects to six circuits of the base circle.",
      "\\(3\\mathbb Z\\)",
      "\\(6\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)"
    ]
  },
  "ps01b.armstrong.10.knots.q01": {
    "source": [
      "표준 자명매듭의 \\(S^3\\) 안의 여공간의 기본군은?",
      "자명매듭의 여공간은 열린 솔리드 토러스와 위상동형이고 원으로 변형수축된다.",
      "\\(\\mathbb Z^2\\)",
      "두 생성원의 자유군",
      "\\(\\mathbb Z\\)",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of the complement in \\(S^3\\) of the standard unknot?",
      "The complement of the unknot is homeomorphic to an open solid torus and deformation retracts onto a circle.",
      "\\(\\mathbb Z^2\\)",
      "Free group on two generators",
      "\\(\\mathbb Z\\)",
      "Trivial group"
    ]
  },
  "ps01b.armstrong.10.knots.q02": {
    "source": [
      "매듭군이 \\(G=\\langle a,b\\mid a^2=b^3\\rangle\\)로 주어져 있다. 아벨화 \\(G_{ab}\\)의 자유 아벨 랭크는?",
      "아벨화의 관계는 \\(2a-3b=0\\) 하나이고 두 생성원 중 독립 관계가 하나이므로 랭크는 1이다."
    ],
    "en": [
      "A knot group has presentation \\(G=\\langle a,b\\mid a^2=b^3\\rangle\\). What is the free abelian rank of \\(G_{ab}\\)?",
      "Abelianization gives one independent relation \\(2a-3b=0\\) on two generators, leaving rank one."
    ]
  },
  "ps01b.armstrong.10.knots.q03": {
    "source": [
      "매듭 여공간의 기본군은 모든 매듭에 대해 자명군이다.",
      "자명매듭의 여공간만 보더라도 기본군은 무한 순환군이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The fundamental group of every knot complement is trivial.",
      "Even the unknot complement has infinite cyclic fundamental group.",
      "True",
      "False"
    ]
  },
  "ps01b.crossley.5.sums.q01": {
    "source": [
      "두 비어 있지 않은 공간의 위상적 서로소 합에서 각 합성분은 어떤 집합인가?",
      "각 합성분의 여집합도 다른 열린 합성분이다.",
      "열리고 닫힌 집합",
      "열리지만 닫히지 않은 집합",
      "닫히지만 열리지 않은 집합",
      "항상 한 점 집합"
    ],
    "en": [
      "In the topological disjoint union of two nonempty spaces, what is each summand?",
      "The complement of each summand is the other open summand.",
      "Both open and closed",
      "Open but not closed",
      "Closed but not open",
      "Always a singleton"
    ]
  },
  "ps01b.crossley.5.sums.q02": {
    "source": [
      "연결된 공간 4개와 각각 두 연결성분을 갖는 공간 3개의 위상적 서로소 합의 연결성분 수는?",
      "각 성분이 별개로 남아 \\(4+3\\cdot2=10\\)이다."
    ],
    "en": [
      "Find the number of components of a topological disjoint union of four connected nonempty spaces and three spaces with two components each.",
      "Components remain separate, giving \\(4+3\\cdot2=10\\)."
    ]
  },
  "ps01b.crossley.5.sums.q03": {
    "source": [
      "콤팩트 공간의 유한 위상적 합은 콤팩트이다.",
      "각 합성분에 열린 덮개의 유한 부분덮개를 택하고 유한 번 합치면 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A finite topological sum of compact spaces is compact.",
      "Choose a finite subcover on each summand and combine finitely many such subcovers.",
      "True",
      "False"
    ]
  },
  "ps01b.crossley.5.products.q01": {
    "source": [
      "곱위상을 갖는 \\(X\\times Y\\)의 표준 기저는?",
      "열린 직사각형들이 곱위상의 기저를 이룬다.",
      "대각선만",
      "\\(U\\times V\\) (각각 열린 집합)",
      "\\(U\\times V\\) (각각 닫힌 집합)",
      "두 점의 모든 집합"
    ],
    "en": [
      "What is the standard basis of the product topology on \\(X\\times Y\\)?",
      "Open rectangles form a basis for the product topology.",
      "Only the diagonal",
      "\\(U\\times V\\) (both open)",
      "\\(U\\times V\\) (both closed)",
      "All two-point subsets"
    ]
  },
  "ps01b.crossley.5.products.q02": {
    "source": [
      "연결성분이 각각 3개와 5개인 두 공간의 곱의 연결성분 개수는?",
      "연결집합의 곱은 연결이고 연결성분의 사영은 한 성분에 포함되어 성분은 성분들의 곱이다. 따라서 \\(3\\cdot5=15\\)이다."
    ],
    "en": [
      "How many components does the product of spaces with three and five components have?",
      "Products of connected sets are connected; projections of a component lie in components, so components are precisely products of components. Hence \\(3\\cdot5=15\\)."
    ]
  },
  "ps01b.crossley.5.products.q03": {
    "source": [
      "\\(X=\\{0,1\\}\\)에 위상 \\(\\{\\varnothing,\\{1\\},X\\}\\)를 준다. \\(X\\times X\\)에서 점 \\((0,1)\\)을 포함하는 최소 열린 근방은?",
      "0의 최소 열린 근방은 X이고 1의 최소 열린 근방은 한 점 집합이다.",
      "\\(\\{1\\}\\times X\\)",
      "\\(X\\times X\\)",
      "\\(X\\times\\{1\\}\\)",
      "\\(\\{(0,1)\\}\\)"
    ],
    "en": [
      "Give \\(X=\\{0,1\\}\\) the topology \\(\\{\\varnothing,\\{1\\},X\\}\\). What is the smallest open neighborhood of \\((0,1)\\) in \\(X\\times X\\)?",
      "The smallest open neighborhood of 0 is X; that of 1 is its singleton.",
      "\\(\\{1\\}\\times X\\)",
      "\\(X\\times X\\)",
      "\\(X\\times\\{1\\}\\)",
      "\\(\\{(0,1)\\}\\)"
    ]
  },
  "ps01b.crossley.5.quotients.q01": {
    "source": [
      "연속사상 \\(f:X\\to Z\\)가 몫사상 \\(q:X\\to Y\\)의 각 올 위에서 일정하다. 유도사상 \\(g:Y\\to Z\\)에 관해 옳은 것은?",
      "올 위에서 일정하므로 잘 정의되고 전사성으로 유일하며 몫의 보편성으로 연속이다.",
      "항상 단사이다",
      "항상 열린 사상이다",
      "연속일 필요가 없다",
      "유일한 연속사상이 존재한다"
    ],
    "en": [
      "A continuous map \\(f:X\\to Z\\) is constant on every fiber of a quotient map \\(q:X\\to Y\\). What is true of the induced map \\(g:Y\\to Z\\)?",
      "Constancy on fibers gives well-definedness, surjectivity gives uniqueness, and the quotient property gives continuity.",
      "It is always injective",
      "It is always open",
      "It need not be continuous",
      "There is a unique continuous map"
    ]
  },
  "ps01b.crossley.5.quotients.q02": {
    "source": [
      "유한 이산공간 \\(\\{1,\\ldots,10\\}\\)에서 1,2,3을 한 점으로, 4,5를 다른 한 점으로 합친다. 몫공간의 열린 집합 수는?",
      "몫은 7점 이산공간이므로 \\(2^7=128\\)이다."
    ],
    "en": [
      "In the finite discrete space \\(\\{1,\\ldots,10\\}\\), merge 1,2,3 into one point and 4,5 into another. How many open sets does the quotient have?",
      "The quotient is discrete with seven points, so it has \\(2^7=128\\) open sets."
    ]
  },
  "ps01b.crossley.5.quotients.q03": {
    "source": [
      "연속 전사는 언제나 몫사상이다.",
      "두 점 이산공간에서 두 점 비이산공간으로 가는 항등 전단사는 연속이지만 몫사상은 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every continuous surjection is a quotient map.",
      "The identity bijection from a two-point discrete space to a two-point indiscrete space is continuous but not quotient.",
      "True",
      "False"
    ]
  },
  "ps01b.crossley.11.wedge.q01": {
    "source": [
      "두 밑점 공간의 쐐기합은 어떻게 구성하는가?",
      "쐐기합은 두 밑점을 공유하게 만든 몫공간이다.",
      "곱에서 두 밑점만 제거",
      "서로소 합에서 두 밑점을 동일시",
      "곱에서 대각선을 제거",
      "모든 점을 하나로 축약"
    ],
    "en": [
      "How is the wedge of two based spaces constructed?",
      "The wedge is the quotient identifying the two basepoints.",
      "Remove just the two basepoints from the product",
      "Identify the basepoints in their disjoint union",
      "Remove the diagonal from the product",
      "Collapse all points to one"
    ]
  },
  "ps01b.crossley.11.wedge.q02": {
    "source": [
      "원 5개의 쐐기합을 한 꼭짓점과 5개의 루프로 나타낸다. 오일러 특성은?",
      "\\(1-5=-4\\)이다."
    ],
    "en": [
      "Represent a wedge of five circles by one vertex and five loops. What is its Euler characteristic?",
      "\\(1-5=-4\\)."
    ]
  },
  "ps01b.crossley.11.wedge.q03": {
    "source": [
      "경로연결인 두 밑점 공간의 쐐기합은 경로연결이다.",
      "각 점에서 공통 밑점으로 가는 경로를 이어 붙일 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "The wedge of two path-connected based spaces is path connected.",
      "Paths from each point to the common basepoint can be concatenated.",
      "True",
      "False"
    ]
  },
  "ps01b.crossley.11.fiberbundles.q01": {
    "source": [
      "올 \\(F\\)를 가진 올다발 \\(p:E\\to B\\)의 국소 자명화 조건은?",
      "국소 곱 구조가 밑공간으로의 사영을 보존하는 것이 정의이다.",
      "모든 올이 한 점",
      "사영이 단사",
      "각 밑점 근방 \\(U\\)에서 \\(p^{-1}(U)\\cong U\\times F\\)이고 사영과 호환",
      "전체 공간이 반드시 \\(B\\times F\\)"
    ],
    "en": [
      "What is the local triviality condition for a fiber bundle \\(p:E\\to B\\) with fiber \\(F\\)?",
      "The definition requires local product structure preserving the projection to the base.",
      "Every fiber is a singleton",
      "The projection is injective",
      "Each base point has a neighborhood \\(U\\) with \\(p^{-1}(U)\\cong U\\times F\\) compatible with projection",
      "The total space must be \\(B\\times F\\)"
    ]
  },
  "ps01b.crossley.11.fiberbundles.q02": {
    "source": [
      "원 위 4겹 덮개를 이산 올을 가진 올다발로 본다. 서로 다른 밑점 3개 위의 올들의 합집합에 점이 몇 개 있는가?",
      "서로 다른 올은 서로소이고 각 올은 4점이다."
    ],
    "en": [
      "View a four-sheeted circle covering as a bundle with discrete fiber. How many points lie over three distinct base points?",
      "Distinct fibers are disjoint and each contains four points."
    ]
  },
  "ps01b.crossley.11.fiberbundles.q03": {
    "source": [
      "뫼비우스 띠를 구간 올을 가진 원 위 다발로 본다. 이 다발이 원통과 전역적으로 자명하지 않음을 보이는 위상 불변량은?",
      "뫼비우스 띠는 경계가 한 성분이고 원통은 두 성분이며, 나머지 양은 같다.",
      "전체 공간의 연결성분 수",
      "기본군의 동형 유형",
      "오일러 특성",
      "경계의 연결성분 수"
    ],
    "en": [
      "View the Möbius band as an interval bundle over the circle. Which invariant distinguishes its total space from the cylinder?",
      "The Möbius band has one boundary component and the cylinder has two; the other listed quantities agree.",
      "Number of components of the total space",
      "Isomorphism type of the fundamental group",
      "Euler characteristic",
      "Number of boundary components"
    ]
  },
  "ps01b.crossley.11.vectorbundles.q01": {
    "source": [
      "실수 랭크 2 벡터다발의 전이함수는 각 밑점에서 어느 군의 원소인가?",
      "올별 선형 동형사상이므로 가역 실수 2차 정사각행렬이다.",
      "\\(GL(2,\\mathbb R)\\)",
      "\\(\\mathbb R^2\\)",
      "순열군 \\(S_2\\)",
      "덧셈군 \\(\\mathbb Z\\)"
    ],
    "en": [
      "For a real rank-two vector bundle, to which group does a transition function belong at each base point?",
      "Transition maps are fiberwise linear isomorphisms, hence invertible real two-by-two matrices.",
      "\\(GL(2,\\mathbb R)\\)",
      "\\(\\mathbb R^2\\)",
      "Permutation group \\(S_2\\)",
      "Additive group \\(\\mathbb Z\\)"
    ]
  },
  "ps01b.crossley.11.vectorbundles.q02": {
    "source": [
      "같은 밑공간 위 랭크 3과 랭크 4의 실수 벡터다발의 휘트니 합의 랭크는?",
      "각 올에서 벡터공간의 직합을 취하므로 \\(3+4=7\\)이다."
    ],
    "en": [
      "What is the rank of the Whitney sum of real vector bundles of ranks three and four over the same base?",
      "Fiberwise direct sums add the dimensions: \\(3+4=7\\)."
    ]
  },
  "ps01b.crossley.11.vectorbundles.q03": {
    "source": [
      "모든 실수 벡터다발은 어디서도 영이 아닌 연속 단면을 갖는다.",
      "원 위 뫼비우스 실선다발의 단면은 구간에서 연속함수로 표현되고 양 끝 값이 반대이다. 중간값 정리에 의해 영점을 갖는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every real vector bundle admits a nowhere-zero continuous section.",
      "A section of the Möbius real line bundle is represented on an interval by a continuous function with opposite endpoint values. The intermediate value theorem forces a zero.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.0.functions.q01": {
    "source": [
      "함수 \\(f:X\\to Y\\)와 \\(A,B\\subseteq Y\\)에 대해 항상 성립하는 것은?",
      "함숫값이 교집합에 속하는 것은 두 집합 모두에 속하는 것과 같다.",
      "\\(f^{-1}(A)=A\\)",
      "\\(f^{-1}(A\\cup B)=f^{-1}(A)\\cap f^{-1}(B)\\)",
      "\\(f^{-1}(A\\cap B)=f^{-1}(A)\\cap f^{-1}(B)\\)",
      "\\(f^{-1}(A\\cap B)=f^{-1}(A)\\cup f^{-1}(B)\\)"
    ],
    "en": [
      "For a function \\(f:X\\to Y\\) and \\(A,B\\subseteq Y\\), which identity always holds?",
      "A function value lies in the intersection exactly when it lies in both sets.",
      "\\(f^{-1}(A)=A\\)",
      "\\(f^{-1}(A\\cup B)=f^{-1}(A)\\cap f^{-1}(B)\\)",
      "\\(f^{-1}(A\\cap B)=f^{-1}(A)\\cap f^{-1}(B)\\)",
      "\\(f^{-1}(A\\cap B)=f^{-1}(A)\\cup f^{-1}(B)\\)"
    ]
  },
  "ps01b.engelking.0.functions.q02": {
    "source": [
      "원소가 3개인 집합에서 원소가 5개인 집합으로 가는 단사함수의 개수는?",
      "정의역의 세 원소에 서로 다른 상을 순서대로 정하므로 \\(5\\cdot4\\cdot3=60\\)개이다."
    ],
    "en": [
      "How many injections are there from a three-element set to a five-element set?",
      "The three distinct images can be chosen successively in \\(5\\), \\(4\\), and \\(3\\) ways, giving 60 injections."
    ]
  },
  "ps01b.engelking.0.functions.q03": {
    "source": [
      "임의의 함수에 대해 역상 연산은 공집합을 포함한 임의의 합집합을 보존한다.",
      "어떤 합집합에 함숫값이 속하려면 적어도 한 구성 집합에 속해야 한다. 빈 합집합의 역상도 공집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For any function, taking inverse images preserves arbitrary unions, including the empty union.",
      "Membership of a function value in a union means membership in at least one member. The inverse image of the empty union is empty.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.0.cardinals.q01": {
    "source": [
      "다음 중 가산 무한집합은?",
      "유리수는 정수와 양의 정수의 쌍으로 열거할 수 있고 무한하다.",
      "\\([0,1]\\)",
      "\\(\\mathcal P(\\mathbb N)\\)",
      "\\(\\{1,2,3\\}\\)",
      "\\(\\mathbb Q\\)"
    ],
    "en": [
      "Which set is countably infinite?",
      "The rationals can be enumerated using pairs of integers and positive integers and are infinite.",
      "\\([0,1]\\)",
      "\\(\\mathcal P(\\mathbb N)\\)",
      "\\(\\{1,2,3\\}\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "ps01b.engelking.0.cardinals.q02": {
    "source": [
      "원소 8개인 집합의 부분집합 중 정확히 두 원소를 가진 것은 몇 개인가?",
      "\\(\\binom82=28\\)이다."
    ],
    "en": [
      "How many subsets of an eight-element set have exactly two elements?",
      "\\(\\binom82=28\\)."
    ]
  },
  "ps01b.engelking.0.cardinals.q03": {
    "source": [
      "칸토어-슈뢰더-베른슈타인 정리를 적용할 수 있는 조건은?",
      "양방향 단사의 존재로 두 집합 사이의 전단사를 얻는다.",
      "A에서 B로, B에서 A로 각각 단사가 존재",
      "A에서 B로 단사가 하나 존재",
      "A에서 B로 상수함수가 존재",
      "A와 B가 모두 무한집합"
    ],
    "en": [
      "Under which hypothesis can the Cantor–Schröder–Bernstein theorem be applied?",
      "Injections in both directions imply a bijection between the sets.",
      "There are injections in both directions between A and B",
      "There is one injection from A to B",
      "There is a constant function from A to B",
      "Both A and B are infinite"
    ]
  },
  "ps01b.engelking.0.ordinals.q01": {
    "source": [
      "표준 순서의 순서수 \\(\\omega\\)에서 최대 원소는?",
      "모든 유한 순서수 n에 대해 더 큰 n+1이 여전히 \\(\\omega\\)의 원소이다.",
      "\\(\\omega\\)",
      "존재하지 않는다",
      "0",
      "1"
    ],
    "en": [
      "What is the greatest element of the ordinal \\(\\omega\\) with its usual order?",
      "For every finite ordinal n, the larger n+1 is still an element of \\(\\omega\\).",
      "\\(\\omega\\)",
      "None",
      "0",
      "1"
    ]
  },
  "ps01b.engelking.0.ordinals.q02": {
    "source": [
      "유한 순서수 9를 폰 노이만 방식으로 나타낼 때 그 원소 개수는?",
      "순서수 9는 0부터 8까지의 순서수들의 집합이다."
    ],
    "en": [
      "How many elements does the finite ordinal 9 have in the von Neumann representation?",
      "The ordinal 9 is the set of ordinals from 0 through 8."
    ]
  },
  "ps01b.engelking.0.ordinals.q03": {
    "source": [
      "순서수 덧셈에서 \\(1+\\omega=\\omega+1\\)이다.",
      "\\(1+\\omega=\\omega\\)인 반면 \\(\\omega+1\\)은 최대 원소를 추가한 더 큰 순서수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In ordinal addition, \\(1+\\omega=\\omega+1\\).",
      "\\(1+\\omega=\\omega\\), whereas \\(\\omega+1\\) is the larger ordinal obtained by adding a greatest element.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.4.metrization.q01": {
    "source": [
      "거리화 가능 공간에서 반드시 성립하는 성질은?",
      "서로 다른 두 점 사이 거리의 절반보다 작은 반지름의 공을 사용하면 분리된다.",
      "콤팩트",
      "가산 집합",
      "연결",
      "하우스도르프"
    ],
    "en": [
      "Which property must hold in every metrizable space?",
      "Disjoint balls of radius less than half the distance separate distinct points.",
      "Compact",
      "Countable",
      "Connected",
      "Hausdorff"
    ]
  },
  "ps01b.engelking.4.metrization.q02": {
    "source": [
      "\\(X=\\{1,2,3,4,5\\}\\)에 이산거리(서로 다른 점 사이 거리 1)를 준다. \\(X\\)의 서로 다른 열린 집합 개수는?",
      "모든 부분집합이 열리므로 \\(2^5=32\\)이다."
    ],
    "en": [
      "Equip \\(X=\\{1,2,3,4,5\\}\\) with the discrete metric (distance 1 between distinct points). How many distinct open subsets are there?",
      "Every subset is open, giving \\(2^5=32\\)."
    ]
  },
  "ps01b.engelking.4.metrization.q03": {
    "source": [
      "거리화 가능 공간의 모든 부분공간도 거리화 가능하다.",
      "거리함수를 부분공간의 점 쌍에 제한하면 부분공간 위상을 유도한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every subspace of a metrizable space is metrizable.",
      "Restricting a compatible metric to pairs of points in the subspace induces its subspace topology.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.4.completeness.q01": {
    "source": [
      "보통 거리의 실수 부분공간 중 완비인 것은?",
      "실수의 닫힌 부분집합은 완비이다. 다른 세 집합은 실수에서 닫혀 있지 않다.",
      "\\([2,\\infty)\\)",
      "\\((2,\\infty)\\)",
      "\\(\\mathbb Q\\)",
      "\\((0,1]\\)"
    ],
    "en": [
      "Which subspace of the real line with the usual metric is complete?",
      "A closed subset of the complete real line is complete; the other three are not closed in it.",
      "\\([2,\\infty)\\)",
      "\\((2,\\infty)\\)",
      "\\(\\mathbb Q\\)",
      "\\((0,1]\\)"
    ]
  },
  "ps01b.engelking.4.completeness.q02": {
    "source": [
      "유클리드 거리의 유리수 공간 \\(\\mathbb Q\\)의 완비화에서 두 코시 수열 \\(a_n=3+1/n\\), \\(b_n=8-1/n\\)이 나타내는 점 사이 거리는?",
      "완비화의 거리는 수열 사이 거리의 극한이므로 \\(|3-8|=5\\)이다."
    ],
    "en": [
      "In the completion of the rationals \\(\\mathbb Q\\) with the usual metric, find the distance between the points represented by the Cauchy sequences \\(a_n=3+1/n\\) and \\(b_n=8-1/n\\).",
      "The completion metric is the limit of distances between the sequences, namely \\(|3-8|=5\\)."
    ]
  },
  "ps01b.engelking.4.completeness.q03": {
    "source": [
      "다음 중 완비이지만 전유계가 아닌 거리공간은?",
      "무한 이산거리공간의 코시 수열은 결국 일정하고 반지름 1/2의 유한 공으로는 덮을 수 없다.",
      "보통 거리의 열린 구간 (0,1)",
      "무한 이산거리공간",
      "보통 거리의 닫힌 구간 [0,1]",
      "유한 이산거리공간"
    ],
    "en": [
      "Which metric space is complete but not totally bounded?",
      "Cauchy sequences are eventually constant, but finitely many radius-1/2 balls cannot cover the space.",
      "Open interval (0,1) with usual metric",
      "An infinite discrete metric space",
      "Closed interval [0,1] with usual metric",
      "A finite discrete metric space"
    ]
  },
  "ps01b.engelking.4.bases.q01": {
    "source": [
      "분리 가능(separable) 거리공간은 반드시 어떤 성질을 갖는가?",
      "가산 조밀집합을 중심으로 양의 유리수 반지름을 사용한 공들이 가산 기저를 이룬다.",
      "완비성",
      "이산성",
      "제2가산성",
      "콤팩트성"
    ],
    "en": [
      "Which property must a separable metric space have?",
      "Balls centered at a countable dense set with positive rational radii form a countable basis.",
      "Completeness",
      "Discreteness",
      "Second countability",
      "Compactness"
    ]
  },
  "ps01b.engelking.4.bases.q02": {
    "source": [
      "유한 거리공간 \\(X\\)에서 점이 13개라면 최소 조밀 부분집합의 원소 개수는?",
      "유한 거리공간은 이산위상을 가지므로 모든 부분집합은 닫혀 있다. 조밀집합은 X 자체여야 한다."
    ],
    "en": [
      "If a finite metric space \\(X\\) has 13 points, how many elements are in a smallest dense subset?",
      "A finite metric space is discrete, so all subsets are closed and only X itself is dense."
    ]
  },
  "ps01b.engelking.4.bases.q03": {
    "source": [
      "제1가산인 모든 거리공간은 제2가산이다.",
      "비가산 이산거리공간은 각 점에 한 원소 국소기저가 있지만 모든 한 점 집합이 기저에 있어야 하므로 가산 기저가 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every first-countable metric space is second-countable.",
      "An uncountable discrete metric space has a one-element local base at each point, but any global basis must contain every singleton.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.5.refinements.q01": {
    "source": [
      "열린 덮개 \\(\\mathcal V\\)가 열린 덮개 \\(\\mathcal U\\)의 세분이라는 조건은?",
      "세분은 원래 덮개의 집합 안에 들어가는 더 작은 집합들로 공간을 덮는다.",
      "V의 각 집합이 U의 어떤 집합에 포함된다",
      "U의 각 집합이 V의 어떤 집합에 포함된다",
      "두 덮개가 같은 원소 수를 갖는다",
      "두 덮개가 서로소이다"
    ],
    "en": [
      "What does it mean for an open cover \\(\\mathcal V\\) to refine an open cover \\(\\mathcal U\\)?",
      "A refinement covers the space by sets each lying inside an original cover member.",
      "Each member of V is contained in some member of U",
      "Each member of U is contained in some member of V",
      "The covers have equal cardinality",
      "The two covers are disjoint"
    ]
  },
  "ps01b.engelking.5.refinements.q02": {
    "source": [
      "\\(X=\\{1,2,3,4,5,6\\}\\)는 이산공간이다. 덮개 \\(\\mathcal U=\\{\\{1,2,3\\},\\{3,4,5\\},\\{5,6\\}\\}\\)의 세분으로 모든 한 점 집합을 택한다. 세분의 원소 수는?",
      "각 점에 정확히 한 개의 한 점 집합이 있고 각각 원래 덮개의 한 원소에 포함된다."
    ],
    "en": [
      "Let \\(X=\\{1,2,3,4,5,6\\}\\) be discrete. Refine \\(\\mathcal U=\\{\\{1,2,3\\},\\{3,4,5\\},\\{5,6\\}\\}\\) by taking all singletons. How many members does the refinement have?",
      "There is one singleton per point, and each is contained in an original cover member."
    ]
  },
  "ps01b.engelking.5.refinements.q03": {
    "source": [
      "콤팩트 공간의 모든 열린 덮개는 유한 열린 세분을 갖는다.",
      "유한 부분덮개 자체가 세분이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every open cover of a compact space has a finite open refinement.",
      "A finite subcover is itself a refinement.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.5.localfiniteness.q01": {
    "source": [
      "실수직선에서 다음 집합족 중 국소 유한한 것은? (각각 표시된 정수 범위로 지표화한다.)",
      "유계 근방은 유한 개의 정수 중심 구간만 만난다. 나머지 집합족은 0의 모든 근방에서 무한 개의 원소와 만난다.",
      "\\(\\{\\{1/n\\}:n\\ge1\\}\\)",
      "\\(\\{(n-1,n+1):n\\in\\mathbb Z\\}\\)",
      "\\(\\{(-n,n):n\\ge1\\}\\)",
      "\\(\\{(0,1/n):n\\ge1\\}\\)"
    ],
    "en": [
      "Which family on the real line, indexed by \\(n\\in\\mathbb Z\\) or \\(n\\ge1\\) as indicated, is locally finite?",
      "A bounded neighborhood meets only finitely many intervals centered at integers. Every neighborhood of 0 meets infinitely many members of each other family.",
      "\\(\\{\\{1/n\\}:n\\ge1\\}\\)",
      "\\(\\{(n-1,n+1):n\\in\\mathbb Z\\}\\)",
      "\\(\\{(-n,n):n\\ge1\\}\\)",
      "\\(\\{(0,1/n):n\\ge1\\}\\)"
    ]
  },
  "ps01b.engelking.5.localfiniteness.q02": {
    "source": [
      "실수직선 위 국소 유한 덮개 \\(\\{(n-2,n+2):n\\in\\mathbb Z\\}\\)에서 점 \\(1/2\\)를 포함하는 원소는 몇 개인가?",
      "조건은 \\(-3/2<n<5/2\\)이므로 정수 -1,0,1,2가 가능하다."
    ],
    "en": [
      "In the locally finite cover \\(\\{(n-2,n+2):n\\in\\mathbb Z\\}\\) of the real line, how many members contain \\(1/2\\)?",
      "The condition is \\(-3/2<n<5/2\\), giving integers -1,0,1,2."
    ]
  },
  "ps01b.engelking.5.localfiniteness.q03": {
    "source": [
      "공간 X의 닫힌 집합들의 국소 유한족에 대해 반드시 성립하는 것은?",
      "합집합 밖의 점에는 유한 개의 원소만 만나는 근방이 있으며, 그 유한 닫힌 집합들을 빼면 합집합과 만나지 않는 열린 근방이 된다.",
      "집합족이 유한하다",
      "각 원소가 콤팩트하다",
      "전체 합집합이 닫혀 있다",
      "전체 합집합이 열려 있다"
    ],
    "en": [
      "What must hold for a locally finite family of closed subsets of a space X?",
      "Outside the union, take a neighborhood meeting finitely many members and remove those finitely many closed sets to obtain an open neighborhood disjoint from the union.",
      "The family is finite",
      "Every member is compact",
      "The union of the family is closed",
      "The union of the family is open"
    ]
  },
  "ps01b.engelking.5.paracompactness.q01": {
    "source": [
      "하우스도르프 파라콤팩트 공간의 정의에 들어가는 덮개 조건은?",
      "파라콤팩트성은 콤팩트성의 유한 부분덮개 조건을 국소 유한 열린 세분 조건으로 약화한다.",
      "모든 열린 덮개가 유한 부분덮개를 갖는다",
      "모든 열린 덮개가 서로소 부분덮개를 갖는다",
      "모든 열린 덮개가 한 원소로 줄어든다",
      "모든 열린 덮개가 국소 유한 열린 세분을 갖는다"
    ],
    "en": [
      "Which covering condition defines paracompactness for a Hausdorff space?",
      "Paracompactness replaces compactness’s finite-subcover condition with a locally finite open refinement condition.",
      "Every open cover admits a finite subcover",
      "Every open cover admits a pairwise disjoint subcover",
      "Every open cover reduces to one member",
      "Every open cover admits a locally finite open refinement"
    ]
  },
  "ps01b.engelking.5.paracompactness.q02": {
    "source": [
      "파라콤팩트 하우스도르프 공간의 단위분할에서 한 점 x에서 0이 아닌 함수값이 \\(1/4,1/8,t/8\\) 세 개뿐이다. 정수 t를 구하라.",
      "단위분할의 합은 1이므로 \\(2+1+t=8\\)이고 t=5이다."
    ],
    "en": [
      "In a partition of unity on a paracompact Hausdorff space, the only nonzero values at a point x are \\(1/4,1/8,t/8\\). Find the integer t.",
      "The values sum to one, so \\(2+1+t=8\\) and t=5."
    ]
  },
  "ps01b.engelking.5.paracompactness.q03": {
    "source": [
      "모든 하우스도르프 파라콤팩트 공간은 콤팩트이다.",
      "실수직선은 거리화 가능하므로 파라콤팩트이지만 열린 덮개 \\(\\{(-n,n):n\\ge1\\}\\)에 유한 부분덮개가 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every Hausdorff paracompact space is compact.",
      "The real line is metrizable and hence paracompact, but \\(\\{(-n,n):n\\ge1\\}\\) has no finite subcover.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.7.coveringdimension.q01": {
    "source": [
      "비어 있지 않은 정상 \\(T_1\\) 공간 X에서 \\(\\dim X\\le n\\)이라는 르베그 덮개 차원의 조건은?",
      "중복도는 한 점을 동시에 포함하는 덮개 원소의 최대 개수이고, 차원 조건은 이 값의 상한을 세분으로 제어한다.",
      "모든 열린 집합이 n+1개의 점을 가짐",
      "모든 유한 열린 덮개에 중복도가 최대 n+1인 유한 열린 세분이 존재",
      "모든 유한 열린 덮개가 n+1개 이하 원소를 가짐",
      "모든 열린 덮개에 유한 부분덮개가 존재"
    ],
    "en": [
      "For a nonempty normal \\(T_1\\) space X, what is the Lebesgue covering dimension condition \\(\\dim X\\le n\\)?",
      "Multiplicity is the maximum number of cover members containing a common point; the dimension condition bounds this using refinements.",
      "Every open set contains n+1 points",
      "Every finite open cover has a finite open refinement of multiplicity at most n+1",
      "Every finite open cover has at most n+1 members",
      "Every open cover has a finite subcover"
    ]
  },
  "ps01b.engelking.7.coveringdimension.q02": {
    "source": [
      "\\(X=[0,4]\\)에 부분공간 위상을 주고 열린 덮개 \\(\\{[0,2),(1,3.5),(2,4],(2.5,4]\\}\\)를 생각하자. 이 덮개의 최대 중복도는?",
      "구간 (2.5,3.5)의 점은 마지막 세 원소에 속하며 첫 원소와 마지막 원소는 서로소이므로 네 원소에 동시에 속할 수 없다."
    ],
    "en": [
      "Give \\(X=[0,4]\\) its subspace topology. What is the maximum multiplicity of the open cover \\(\\{[0,2),(1,3.5),(2,4],(2.5,4]\\}\\)?",
      "Points in (2.5,3.5) lie in the last three members; the first and last are disjoint, excluding multiplicity four."
    ]
  },
  "ps01b.engelking.7.coveringdimension.q03": {
    "source": [
      "비어 있지 않은 유한 이산공간의 르베그 덮개 차원은 0이다.",
      "한 점 집합으로 이루어진 유한 열린 세분은 중복도 1을 갖고 비어 있지 않은 공간의 차원은 -1이 될 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nonempty finite discrete space has Lebesgue covering dimension zero.",
      "The finite singleton refinement has multiplicity one, and a nonempty space cannot have dimension -1.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.7.inductive.q01": {
    "source": [
      "작은 귀납적 차원에서 \\(\\operatorname{ind}\\varnothing\\)의 표준 값은?",
      "귀납 정의는 공집합의 차원을 -1로 놓고 열린 근방의 경계 차원을 사용한다.",
      "\\(1\\)",
      "무한대",
      "\\(-1\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the conventional value of \\(\\operatorname{ind}\\varnothing\\) for small inductive dimension?",
      "The recursive definition starts with dimension -1 for the empty space and uses dimensions of boundaries of open neighborhoods.",
      "\\(1\\)",
      "Infinity",
      "\\(-1\\)",
      "\\(0\\)"
    ]
  },
  "ps01b.engelking.7.inductive.q02": {
    "source": [
      "표준 위상을 갖는 \\(\\mathbb R\\)에서 \\(U=(0,1)\\cup(2,3)\\cup(5,7)\\)의 경계에 속한 점의 개수는?",
      "세 구간의 폐포가 서로소이고 각각 두 끝점이 경계이다."
    ],
    "en": [
      "In the usual topology on \\(\\mathbb R\\), how many points belong to the boundary of \\(U=(0,1)\\cup(2,3)\\cup(5,7)\\)?",
      "The closures of the three intervals are disjoint, and each interval has two boundary points."
    ]
  },
  "ps01b.engelking.7.inductive.q03": {
    "source": [
      "정칙 \\(T_1\\) 공간에서 각 점이 임의의 열린 근방 안에 경계가 공집합인 열린 근방을 갖는다. 공간이 비어 있지 않다면 작은 귀납적 차원은?",
      "각 점에 열린닫힌 국소기저가 있다는 뜻으로 작은 귀납적 차원의 0 이하 조건이다. 비어 있지 않으므로 0이다.",
      "\\(-1\\)",
      "\\(1\\)",
      "결정할 수 없다",
      "\\(0\\)"
    ],
    "en": [
      "In a regular \\(T_1\\) space, every point has an open neighborhood with empty boundary inside any given open neighborhood. If the space is nonempty, what is its small inductive dimension?",
      "This is a clopen local basis at each point, precisely the condition for small inductive dimension at most zero. Nonemptiness gives zero.",
      "\\(-1\\)",
      "\\(1\\)",
      "Cannot be determined",
      "\\(0\\)"
    ]
  },
  "ps01b.engelking.7.standarddimensions.q01": {
    "source": [
      "다음 중 르베그 덮개 차원이 1인 공간은?",
      "구간은 1차원, 칸토어 집합과 한 점 공간은 0차원, 원판은 2차원이다.",
      "닫힌 구간 [0,1]",
      "칸토어 집합",
      "평면의 닫힌 단위원판",
      "한 점 공간"
    ],
    "en": [
      "Which space has Lebesgue covering dimension one?",
      "The interval has dimension one, the Cantor set and a point have dimension zero, and the disk has dimension two.",
      "Closed interval [0,1]",
      "Cantor set",
      "Closed unit disk in the plane",
      "One-point space"
    ]
  },
  "ps01b.engelking.7.standarddimensions.q02": {
    "source": [
      "표준 위상의 큐브 \\([0,1]^3\\)과 \\([0,1]^4\\)의 르베그 덮개 차원을 더하라.",
      "n차원 표준 큐브의 덮개 차원은 n이므로 \\(3+4=7\\)이다."
    ],
    "en": [
      "Add the Lebesgue covering dimensions of the usual cubes \\([0,1]^3\\) and \\([0,1]^4\\).",
      "The standard n-dimensional cube has covering dimension n, so \\(3+4=7\\)."
    ]
  },
  "ps01b.engelking.7.standarddimensions.q03": {
    "source": [
      "모든 비어 있지 않은 0차원 콤팩트 거리공간은 유한집합이다.",
      "칸토어 집합은 콤팩트 거리공간이고 열린닫힌 기저를 갖는 0차원 공간이지만 비가산이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nonempty zero-dimensional compact metric space is finite.",
      "The Cantor set is compact and metrizable, has a clopen basis and dimension zero, but is uncountable.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.8.entourages.q01": {
    "source": [
      "균등공간 X의 모든 entourage가 반드시 포함하는 부분집합은?",
      "모든 entourage는 대각선을 포함한다는 것이 균등구조의 공리이다.",
      "\\(X\\times X\\) 전체",
      "어떤 고정된 한 점과 모든 점의 쌍",
      "대각선 \\(\\{(x,x):x\\in X\\}\\)",
      "대각선의 여집합"
    ],
    "en": [
      "Which subset must be contained in every entourage of a uniform space X?",
      "Containing the diagonal is an axiom for every entourage of a uniformity.",
      "All of \\(X\\times X\\)",
      "All pairs with some fixed first coordinate",
      "Diagonal \\(\\{(x,x):x\\in X\\}\\)",
      "Complement of the diagonal"
    ]
  },
  "ps01b.engelking.8.entourages.q02": {
    "source": [
      "\\(X=\\{0,1,2,3,4\\}\\)에 거리 \\(d(x,y)=|x-y|\\)를 준다. entourage \\(E=\\{(x,y):d(x,y)<2\\}\\)의 순서쌍 개수는?",
      "대각선 5개와 인접한 네 쌍의 양방향 8개를 합하면 13이다."
    ],
    "en": [
      "Give \\(X=\\{0,1,2,3,4\\}\\) the metric \\(d(x,y)=|x-y|\\). How many ordered pairs are in the entourage \\(E=\\{(x,y):d(x,y)<2\\}\\)?",
      "There are five diagonal pairs and eight ordered pairs from four adjacent pairs, totaling 13."
    ]
  },
  "ps01b.engelking.8.entourages.q03": {
    "source": [
      "균등구조에서 entourage의 상위집합(같은 X의 제곱 안에서)도 entourage이다.",
      "entourage들의 족은 필터이므로 위쪽으로 닫혀 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Any superset of an entourage within the square of the same X is an entourage.",
      "The family of entourages is a filter and hence upward closed.",
      "True",
      "False"
    ]
  },
  "ps01b.engelking.8.uniformcontinuity.q01": {
    "source": [
      "보통 거리의 실수직선 전체에서 균등연속인 함수는?",
      "\\(f(x)=5x\\)는 립시츠 상수 5를 가지므로 균등연속이다. 다른 함수는 큰 양의 \\(x\\)에서 입력 차이가 0으로 가도 출력 차이가 0으로 가지 않는 점쌍을 잡을 수 있다.",
      "\\(f(x)=x^2\\)",
      "\\(f(x)=x^3\\)",
      "\\(f(x)=e^x\\)",
      "\\(f(x)=5x\\)"
    ],
    "en": [
      "Which function is uniformly continuous on the entire real line with the usual metric?",
      "\\(f(x)=5x\\) is Lipschitz with constant 5, hence uniformly continuous. Each other function has pairs of inputs tending to large positive values whose input differences go to zero but output differences do not.",
      "\\(f(x)=x^2\\)",
      "\\(f(x)=x^3\\)",
      "\\(f(x)=e^x\\)",
      "\\(f(x)=5x\\)"
    ]
  },
  "ps01b.engelking.8.uniformcontinuity.q02": {
    "source": [
      "\\(f(x)=7x-2\\)의 최소 비음수 립시츠 상수를 구하라 (실수직선의 보통 거리).",
      "서로 다른 두 점에서 \\(|f(x)-f(y)|/|x-y|=7\\)이다."
    ],
    "en": [
      "Find the smallest nonnegative Lipschitz constant for \\(f(x)=7x-2\\) on the real line with its usual metric.",
      "For any two distinct points, \\(|f(x)-f(y)|/|x-y|=7\\)."
    ]
  },
  "ps01b.engelking.8.uniformcontinuity.q03": {
    "source": [
      "실수직선 위 \\(d(x,y)=|x-y|\\)와 \\(\\rho(x,y)=|\\arctan x-\\arctan y|\\)에 대해 옳은 것은?",
      "아크탄젠트는 열린 구간으로의 위상동형이다. 하지만 \\(\\rho(n,n+1)\\to0\\)인 반면 \\(d(n,n+1)=1\\)이므로 역방향 항등사상은 균등연속이 아니다.",
      "같은 위상을 유도하지만 다른 균등구조를 유도한다",
      "같은 균등구조를 유도한다",
      "서로 다른 위상을 유도한다",
      "둘 중 하나는 거리가 아니다"
    ],
    "en": [
      "On the real line, which statement about \\(d(x,y)=|x-y|\\) and \\(\\rho(x,y)=|\\arctan x-\\arctan y|\\) is true?",
      "Arctangent is a homeomorphism onto an open interval. But \\(\\rho(n,n+1)\\to0\\) while \\(d(n,n+1)=1\\), so the reverse identity is not uniformly continuous.",
      "They induce the same topology but different uniformities",
      "They induce the same uniformity",
      "They induce different topologies",
      "One of them is not a metric"
    ]
  },
  "ps01b.engelking.8.proximity.q01": {
    "source": [
      "거리공간에서 비어 있지 않은 두 집합 A,B에 대해 거리로 유도된 근접관계 \\(A\\,\\delta\\,B\\)의 조건은?",
      "근접성은 두 집합 사이 거리의 하한이 0이라는 조건으로 정의된다.",
      "모든 점 쌍의 거리가 0",
      "\\(\\inf\\{d(a,b):a\\in A,b\\in B\\}=0\\)",
      "두 집합이 동일함",
      "두 집합의 원소 수가 같음"
    ],
    "en": [
      "For nonempty subsets A,B of a metric space, what defines the metric-induced proximity \\(A\\,\\delta\\,B\\)?",
      "Metric proximity is defined by zero infimum of distances between the sets.",
      "All cross-pair distances are zero",
      "\\(\\inf\\{d(a,b):a\\in A,b\\in B\\}=0\\)",
      "The sets are identical",
      "The sets have the same cardinality"
    ]
  },
  "ps01b.engelking.8.proximity.q02": {
    "source": [
      "정수의 부분집합 \\(A=\\{1,4,9\\}\\)와 \\(B=\\{13,20\\}\\) 사이의 거리 \\(\\inf\\{ |a-b|:a\\in A,b\\in B\\}\\)는? (보통 거리)",
      "가장 가까운 점은 9와 13이며 차이는 4이다."
    ],
    "en": [
      "Find the distance \\(\\inf\\{ |a-b|:a\\in A,b\\in B\\}\\) between \\(A=\\{1,4,9\\}\\) and \\(B=\\{13,20\\}\\) in the usual metric.",
      "The closest pair is 9 and 13, with distance four."
    ]
  },
  "ps01b.engelking.8.proximity.q03": {
    "source": [
      "거리로 유도된 근접관계에서 서로 근접한 두 집합은 반드시 교집합이 비어 있지 않다.",
      "실수직선에서 (0,1)과 (1,2)는 서로소이지만 두 집합 사이 거리의 하한은 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a metric-induced proximity, two near sets must intersect.",
      "The intervals (0,1) and (1,2) are disjoint, but the infimum of distances between them is zero.",
      "True",
      "False"
    ]
  },
  "ps01b.mendelson.2.metricaxioms.q01": {
    "source": [
      "실수직선 위 \\(d(x,y)=(x-y)^2\\)가 거리함수가 아닌 이유는?",
      "0,1,2를 사용하면 \\(d(0,2)=4>1+1\\)이다.",
      "대칭성을 위반한다",
      "음수 값을 갖는다",
      "서로 다른 점 사이에서 0이 된다",
      "삼각부등식을 위반한다"
    ],
    "en": [
      "Why is \\(d(x,y)=(x-y)^2\\) not a metric on the real line?",
      "Using 0,1,2 gives \\(d(0,2)=4>1+1\\).",
      "It violates symmetry",
      "It takes negative values",
      "It vanishes for distinct points",
      "It violates the triangle inequality"
    ]
  },
  "ps01b.mendelson.2.metricaxioms.q02": {
    "source": [
      "평면에 맨해튼 거리 \\(d((x,y),(u,v))=|x-u|+|y-v|\\)를 준다. 점 \\((-3,5)\\)와 \\((4,-2)\\) 사이 거리는?",
      "두 좌표의 절댓값 차이는 각각 7이므로 합은 14이다."
    ],
    "en": [
      "Equip the plane with Manhattan distance \\(d((x,y),(u,v))=|x-u|+|y-v|\\). Find the distance between \\((-3,5)\\) and \\((4,-2)\\).",
      "The absolute coordinate differences are both seven, giving fourteen."
    ]
  },
  "ps01b.mendelson.2.metricaxioms.q03": {
    "source": [
      "임의의 거리공간에서 \\(|d(x,z)-d(y,z)|\\le d(x,y)\\)가 성립한다.",
      "삼각부등식에서 \\(d(x,z)-d(y,z)\\)와 그 반대 부호의 값이 모두 \\(d(x,y)\\) 이하임을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "In every metric space, \\(|d(x,z)-d(y,z)|\\le d(x,y)\\).",
      "The triangle inequality bounds both \\(d(x,z)-d(y,z)\\) and its negative by \\(d(x,y)\\).",
      "True",
      "False"
    ]
  },
  "ps01b.mendelson.2.balls.q01": {
    "source": [
      "평면의 최대거리 \\(d_\\infty((x,y),(u,v))=\\max(|x-u|,|y-v|)\\)에서 원점 중심 반지름 2의 열린 공은?",
      "최댓값이 2 미만이라는 조건은 두 좌표의 절댓값이 모두 2 미만이라는 뜻이다.",
      "\\((-2,2)\\times(-2,2)\\)",
      "\\([-2,2]\\times[-2,2]\\)",
      "\\(\\{(x,y):x^2+y^2<4\\}\\)",
      "\\(\\{(x,y):|x|+|y|<2\\}\\)"
    ],
    "en": [
      "Under the maximum metric \\(d_\\infty((x,y),(u,v))=\\max(|x-u|,|y-v|)\\) on the plane, what is the open ball of radius 2 centered at the origin?",
      "The maximum is less than two exactly when both absolute coordinates are less than two.",
      "\\((-2,2)\\times(-2,2)\\)",
      "\\([-2,2]\\times[-2,2]\\)",
      "\\(\\{(x,y):x^2+y^2<4\\}\\)",
      "\\(\\{(x,y):|x|+|y|<2\\}\\)"
    ]
  },
  "ps01b.mendelson.2.balls.q02": {
    "source": [
      "정수 격자 \\(\\mathbb Z^2\\)에 유클리드 거리를 준다. 원점 중심 반지름 3의 열린 공 안에 격자점은 몇 개인가?",
      "각 좌표는 -2부터 2까지여야 하고 이 25개 점은 모두 제곱거리 8 이하로 공에 들어간다."
    ],
    "en": [
      "Give the integer lattice \\(\\mathbb Z^2\\) the Euclidean metric. How many lattice points lie in the open ball of radius 3 centered at the origin?",
      "Both coordinates must be between -2 and 2, and all 25 such points have squared distance at most eight."
    ]
  },
  "ps01b.mendelson.2.balls.q03": {
    "source": [
      "거리공간 X에서 열린 공 \\(B(x,r)\\)의 폐포와 닫힌 공 \\(\\{y:d(x,y)\\le r\\}\\) 사이에 항상 성립하는 관계는?",
      "닫힌 공은 거리함수의 연속성으로 닫혀 있고 열린 공을 포함한다. 이산거리에서 r=1이면 포함관계는 엄격할 수 있다.",
      "항상 두 집합은 서로소이다",
      "열린 공의 폐포가 닫힌 공에 포함된다",
      "닫힌 공이 열린 공의 폐포에 포함된다",
      "항상 두 집합이 같다"
    ],
    "en": [
      "In a metric space X, which relation always holds between the closure of the open ball \\(B(x,r)\\) and the closed ball \\(\\{y:d(x,y)\\le r\\}\\)?",
      "The closed ball is closed by continuity of the distance function and contains the open ball. In a discrete metric at r=1 the inclusion can be strict.",
      "They are always disjoint",
      "The closure of the open ball is contained in the closed ball",
      "The closed ball is contained in the closure of the open ball",
      "They are always equal"
    ]
  },
  "ps01b.mendelson.2.sequences.q01": {
    "source": [
      "유클리드 평면의 수열 \\(x_n=(1/n,(-1)^n)\\)에 대한 설명으로 옳은 것은? (\\(n\\ge1\\))",
      "짝수항과 홀수항의 극한이 각각 (0,1), (0,-1)로 서로 다르다.",
      "(0,1)로 수렴한다",
      "코시 수열이지만 수렴하지 않는다",
      "수렴하지 않으며 두 부분수열 극한을 갖는다",
      "원점으로 수렴한다"
    ],
    "en": [
      "Which statement about the sequence \\(x_n=(1/n,(-1)^n)\\) in the Euclidean plane is correct? (\\(n\\ge1\\))",
      "The even and odd subsequences converge to (0,1) and (0,-1), respectively.",
      "It converges to (0,1)",
      "It is Cauchy but does not converge",
      "It does not converge and has two subsequential limits",
      "It converges to the origin"
    ]
  },
  "ps01b.mendelson.2.sequences.q02": {
    "source": [
      "보통 거리의 실수직선에서 점 7과 집합 \\(A=[-2,1]\\cup[11,13]\\) 사이 거리 \\(d(7,A)\\)는?",
      "두 구간까지의 거리는 각각 6과 4이므로 최솟값 4를 취한다."
    ],
    "en": [
      "On the real line with usual distance, find the distance \\(d(7,A)\\) from 7 to \\(A=[-2,1]\\cup[11,13]\\).",
      "The distances to the two intervals are six and four, so the minimum is four."
    ]
  },
  "ps01b.mendelson.2.sequences.q03": {
    "source": [
      "거리공간에서 모든 유계 수열은 수렴한다.",
      "실수직선에서 \\((-1)^n\\)은 유계이지만 짝수항과 홀수항의 극한이 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every bounded sequence in a metric space converges.",
      "The sequence \\((-1)^n\\) in the real line is bounded, but its even and odd subsequences have different limits.",
      "True",
      "False"
    ]
  }
});
