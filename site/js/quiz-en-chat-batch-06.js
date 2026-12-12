// Math Atlas English translations — batch 06.
'use strict';
MA.quizEnglish.register({
  "ex.modular.q04": {
    "source": [
      "q=e^(2πiz)일 때 Im z→∞에서 q는?",
      "|q|=e^(−2π Im z)이다.",
      "0으로 수렴",
      "1로 수렴",
      "무한대로 발산"
    ],
    "en": [
      "If q=e^(2πiz), what happens to q as Im z→∞?",
      "|q|=e^(−2π Im z).",
      "It converges to 0",
      "It converges to 1",
      "It diverges to infinity"
    ]
  },
  "ex.modular.q05": {
    "source": [
      "cusp form의 infinity에서 Fourier constant term은?",
      "cusp에서 사라진다는 조건이다."
    ],
    "en": [
      "What is the constant term in the Fourier expansion of a cusp form at infinity?",
      "This is the condition that the form vanishes at the cusp."
    ]
  },
  "ex.modular.q06": {
    "source": [
      "weight 4,6의 modular forms f,g의 곱은 어느 weight인가?",
      "automorphy factor가 곱해져 지수가 더해진다."
    ],
    "en": [
      "What is the weight of the product of modular forms f and g of weights 4 and 6?",
      "The automorphy factors multiply, so their exponents add."
    ]
  },
  "ex.modular.q07": {
    "source": [
      "E₄의 표준 constant term은?",
      "normalized Eisenstein series의 정규화이다."
    ],
    "en": [
      "What is the standard constant term of E₄?",
      "This follows from the normalization of the Eisenstein series."
    ]
  },
  "ex.modular.q08": {
    "source": [
      "Δ(q)=q∏_{n≥1}(1−qⁿ)^24의 첫 nonzero coefficient는?",
      "product의 constant term이 1이다."
    ],
    "en": [
      "What is the first nonzero coefficient of Δ(q)=q∏_{n≥1}(1−qⁿ)^24?",
      "The constant term of the product is 1."
    ]
  },
  "ex.modular.q09": {
    "source": [
      "upper half-plane의 점 z 조건은?",
      "modular group의 자연스러운 작용 공간이다.",
      "Im z>0",
      "Re z>0",
      "Im z=0"
    ],
    "en": [
      "What condition must a point z in the upper half-plane satisfy?",
      "The upper half-plane is the natural space on which the modular group acts.",
      "Im z>0",
      "Re z>0",
      "Im z=0"
    ]
  },
  "ex.modular.q10": {
    "source": [
      "weight 0인 holomorphic modular form이 compactified modular curve 전체에서 holomorphic이면?",
      "compact connected Riemann surface의 최대원리이다.",
      "상수",
      "반드시 cusp form",
      "모든 rational function"
    ],
    "en": [
      "What can be said of a weight-zero holomorphic modular form that is holomorphic on the entire compactified modular curve?",
      "Apply the maximum principle on a compact connected Riemann surface.",
      "It is constant",
      "It must be a cusp form",
      "It can be any rational function"
    ]
  },
  "ex.length.q01": {
    "source": [
      "곡선의 metric length는?",
      "모든 partition을 고려한다.",
      "partition에 따른 거리 합의 supremum",
      "두 끝점 거리만 항상",
      "매개변수 길이"
    ],
    "en": [
      "How is the metric length of a curve defined?",
      "Consider all partitions.",
      "The supremum of the sums of distances over partitions",
      "Always just the distance between the endpoints",
      "The length of the parameter interval"
    ]
  },
  "ex.length.q02": {
    "source": [
      "R에서 경로 0→3→1의 piecewise linear length는?",
      "3+2이다."
    ],
    "en": [
      "What is the length of the piecewise linear path 0→3→1 in R?",
      "It is 3+2."
    ]
  },
  "ex.length.q03": {
    "source": [
      "length space에서 거리 d(x,y)는?",
      "intrinsic metric 정의이다.",
      "x에서 y로 가는 곡선 길이들의 infimum",
      "모든 길이의 최대값",
      "항상 0"
    ],
    "en": [
      "How is the distance d(x,y) in a length space characterized?",
      "This is the definition of an intrinsic metric.",
      "The infimum of the lengths of curves from x to y",
      "The maximum of all lengths",
      "Always 0"
    ]
  },
  "ex.length.q04": {
    "source": [
      "geodesic segment γ:[0,L]→X가 arclength parameter를 갖고 minimizing이면 d(γ(s),γ(t))는?",
      "부분경로도 최소이다.",
      "|s−t|",
      "s+t",
      "항상 L"
    ],
    "en": [
      "If a minimizing geodesic segment γ:[0,L]→X is parametrized by arc length, what is d(γ(s),γ(t))?",
      "Every subpath is also minimizing.",
      "|s−t|",
      "s+t",
      "Always L"
    ]
  },
  "ex.length.q05": {
    "source": [
      "Euclidean R²에서 (0,0)과 (3,4)의 minimizing geodesic length는?",
      "직선 거리이다."
    ],
    "en": [
      "What is the length of a minimizing geodesic between (0,0) and (3,4) in Euclidean R²?",
      "It is the straight-line distance."
    ]
  },
  "ex.length.q06": {
    "source": [
      "단위원 S¹의 intrinsic metric에서 antipodal points 사이 거리는?",
      "반원 길이가 최소이다.",
      "π",
      "2",
      "2π"
    ],
    "en": [
      "What is the distance between antipodal points on the unit circle S¹ with its intrinsic metric?",
      "A semicircle has minimal length.",
      "π",
      "2",
      "2π"
    ]
  },
  "ex.length.q07": {
    "source": [
      "1-Lipschitz map은 곡선 길이를 어떻게 바꾸는가?",
      "각 partition 거리 합에 적용한다.",
      "늘리지 않는다",
      "항상 두 배",
      "항상 보존"
    ],
    "en": [
      "How does a 1-Lipschitz map affect the length of a curve?",
      "Apply the Lipschitz inequality to the sum of distances for each partition.",
      "It does not increase the length",
      "It always doubles the length",
      "It always preserves the length"
    ]
  },
  "ex.length.q08": {
    "source": [
      "R²에 l¹ metric을 쓰면 (0,0)에서 (2,3)의 거리는?",
      "좌표 차이 절댓값의 합이다."
    ],
    "en": [
      "With the l¹ metric on R², what is the distance from (0,0) to (2,3)?",
      "It is the sum of the absolute coordinate differences."
    ]
  },
  "ex.length.q09": {
    "source": [
      "length space가 반드시 geodesic space인가?",
      "최소 길이를 달성하지 않는 예가 있다.",
      "아니다",
      "그렇다",
      "유한공간에서만 아니다"
    ],
    "en": [
      "Is every length space necessarily a geodesic space?",
      "There are examples in which the infimum of curve lengths is not attained.",
      "No",
      "Yes",
      "No, but only for finite spaces"
    ]
  },
  "ex.length.q10": {
    "source": [
      "완비 locally compact length space의 Hopf–Rinow 결론은?",
      "닫힌 유계집합의 compactness와 minimizing geodesic이다.",
      "proper geodesic space",
      "항상 compact",
      "항상 Euclidean"
    ],
    "en": [
      "What does the Hopf–Rinow theorem imply for a complete, locally compact length space?",
      "Closed bounded sets are compact, and minimizing geodesics exist.",
      "It is a proper geodesic space",
      "It is always compact",
      "It is always Euclidean"
    ]
  },
  "ex.cat0.q01": {
    "source": [
      "CAT(0) 비교삼각형의 기준공간은?",
      "curvature upper bound 0이다.",
      "Euclidean plane",
      "구면",
      "hyperbolic plane만"
    ],
    "en": [
      "What is the model space for CAT(0) comparison triangles?",
      "The curvature upper bound is 0.",
      "The Euclidean plane",
      "The sphere",
      "Only the hyperbolic plane"
    ]
  },
  "ex.cat0.q02": {
    "source": [
      "Euclidean Rⁿ은 CAT(0)인가?",
      "비교거리에서 등호가 성립한다.",
      "그렇다",
      "아니다",
      "n=1만 그렇다"
    ],
    "en": [
      "Is Euclidean Rⁿ a CAT(0) space?",
      "Equality holds for the comparison distances.",
      "Yes",
      "No",
      "Only when n=1"
    ]
  },
  "ex.cat0.q03": {
    "source": [
      "metric tree는 geodesic metric일 때 CAT(0)인가?",
      "삼각형이 tripod로 퇴화한다.",
      "그렇다",
      "아니다",
      "유한할 때만"
    ],
    "en": [
      "Is a metric tree with a geodesic metric a CAT(0) space?",
      "Its triangles degenerate to tripods.",
      "Yes",
      "No",
      "Only when it is finite"
    ]
  },
  "ex.cat0.q04": {
    "source": [
      "CAT(0) 공간에서 두 점을 잇는 geodesic은?",
      "거리의 convexity로 두 geodesic이 일치한다.",
      "유일",
      "항상 두 개",
      "항상 무한히 많음"
    ],
    "en": [
      "What can be said of a geodesic joining two points in a CAT(0) space?",
      "Convexity of distance implies that any two such geodesics coincide.",
      "It is unique",
      "There are always two",
      "There are always infinitely many"
    ]
  },
  "ex.cat0.q05": {
    "source": [
      "complete CAT(0) 공간의 nonempty closed convex subset에 대한 nearest-point projection은?",
      "CAT(0) projection theorem이다.",
      "잘 정의되고 1-Lipschitz",
      "항상 다가함수",
      "모든 점을 0으로 보냄"
    ],
    "en": [
      "What can be said of the nearest-point projection onto a nonempty closed convex subset of a complete CAT(0) space?",
      "This is the CAT(0) projection theorem.",
      "It is well-defined and 1-Lipschitz",
      "It is always multivalued",
      "It maps every point to 0"
    ]
  },
  "ex.cat0.q06": {
    "source": [
      "CAT(0) space에서 geodesic midpoint m에 대해 d(z,m)²의 상계는?",
      "CN inequality이다.",
      "(d(z,x)²+d(z,y)²)/2−d(x,y)²/4",
      "d(z,x)²+d(z,y)²",
      "항상 0"
    ],
    "en": [
      "In a CAT(0) space, what is the upper bound for d(z,m)², where m is the midpoint of the geodesic from x to y?",
      "This is the CN inequality.",
      "(d(z,x)²+d(z,y)²)/2−d(x,y)²/4",
      "d(z,x)²+d(z,y)²",
      "Always 0"
    ]
  },
  "ex.cat0.q07": {
    "source": [
      "unit circle with intrinsic metric은 CAT(0)인가?",
      "antipodal pair의 geodesic이 유일하지 않다.",
      "아니다",
      "그렇다",
      "반지름이 작으면 그렇다"
    ],
    "en": [
      "Is the unit circle with its intrinsic metric a CAT(0) space?",
      "The geodesic between antipodal points is not unique.",
      "No",
      "Yes",
      "Yes, if the radius is small"
    ]
  },
  "ex.cat0.q08": {
    "source": [
      "CAT(0) 공간은 일반적으로 contractible인가?",
      "한 점으로 geodesic contraction한다.",
      "그렇다",
      "아니다",
      "compact인 경우만"
    ],
    "en": [
      "Is a CAT(0) space contractible in general?",
      "Contract the space to a point along geodesics.",
      "Yes",
      "No",
      "Only if it is compact"
    ]
  }
});
