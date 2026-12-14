// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mg04.bridson.ch04.q01": {
    "source": [
      "\\(N(x,y)=|x+y|+|x-y|\\)와 같은 식은?",
      "절댓값이 큰 좌표를 기준으로 부호를 나누면 두 항의 합은 그 절댓값의 두 배이다.",
      "\\(|x|+|y|\\)",
      "\\(2|x+y|\\)",
      "\\(2\\max(|x|,|y|)\\)",
      "\\(\\sqrt{x^2+y^2}\\)"
    ],
    "en": [
      "Which expression equals \\(N(x,y)=|x+y|+|x-y|\\)?",
      "Splitting by the coordinate of larger absolute value gives twice that absolute value.",
      "\\(|x|+|y|\\)",
      "\\(2|x+y|\\)",
      "\\(2\\max(|x|,|y|)\\)",
      "\\(\\sqrt{x^2+y^2}\\)"
    ]
  },
  "mg04.bridson.ch04.q02": {
    "source": [
      "\\(\\mathbb R^2\\)에 최대 노름을 준다. \\((0,0)\\)과 \\((4,2)\\)의 거리 중점인 점은?",
      "양 끝점까지 거리가 모두 2여야 한다. \\((2,0)\\)은 이를 만족한다.",
      "\\((1,1)\\)",
      "\\((2,0)\\)",
      "\\((2,3)\\)",
      "\\((3,1)\\)"
    ],
    "en": [
      "Equip \\(\\mathbb R^2\\) with the maximum norm. Which point is a metric midpoint of \\((0,0)\\) and \\((4,2)\\)?",
      "Both endpoint distances must equal 2. The point \\((2,0)\\) satisfies this.",
      "\\((1,1)\\)",
      "\\((2,0)\\)",
      "\\((2,3)\\)",
      "\\((3,1)\\)"
    ]
  },
  "mg04.bridson.ch04.q03": {
    "source": [
      "\\(N(x,y)=|x|+2|y|\\)에서 선형함수 \\(f(x,y)=3x-4y\\)의 쌍대 노름은?",
      "\\(|f|\\le 3N\\)이고 \\((1,0)\\)에서 등호이다.",
      "\\(2\\)",
      "\\(4\\)",
      "\\(7\\)",
      "\\(3\\)"
    ],
    "en": [
      "For \\(N(x,y)=|x|+2|y|\\), what is the dual norm of \\(f(x,y)=3x-4y\\)?",
      "\\(|f|\\le 3N\\), with equality at \\((1,0)\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(7\\)",
      "\\(3\\)"
    ]
  },
  "mg04.bridson.ch04.q04": {
    "source": [
      "\\(N(x,y,z)=|x-y|+|y-z|+|z|\\)에서 \\((3,-1,2)\\)의 노름을 구하라. 답은 정수로 입력하라.",
      "가역 선형 좌표변환으로 얻은 노름이며 값은 \\(4+3+2=9\\)이다."
    ],
    "en": [
      "Find the norm of \\((3,-1,2)\\) under \\(N(x,y,z)=|x-y|+|y-z|+|z|\\). Enter an integer.",
      "This norm comes from an invertible linear coordinate change; its value is \\(4+3+2=9\\)."
    ]
  },
  "mg04.bridson.ch04.q05": {
    "source": [
      "모든 노름공간에서 아핀 선분은 상수 속도 측지선이다.",
      "두 매개변수 사이 거리는 \\(|t-s|N(v-u)\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In every normed space, an affine segment is a constant-speed geodesic.",
      "The distance between parameters is \\(|t-s|N(v-u)\\).",
      "True",
      "False"
    ]
  },
  "mg04.bridson.ch04.q06": {
    "source": [
      "\\(N(x,y)=\\max(|x|,|y|,|x+y|)\\)에서 \\((0,0)\\)과 \\((2,0)\\) 사이 측지선에 관한 옳은 설명은?",
      "시작점에서 거리 \\(s\\in[0,2]\\)인 측지선 위의 점을 \\((a,b)\\)라 하자. 양 끝점까지의 거리로부터 \\(|a|\\le s\\)와 \\(|2-a|\\le2-s\\)이므로 \\(a=s\\)이다. 좌표의 합에도 같은 경계를 적용하면 \\(|s+b|\\le s\\)와 \\(|2-s-b|\\le2-s\\)이므로 \\(b=0\\)이다.",
      "유일하다",
      "중점이 무한히 많다",
      "측지선이 없다",
      "중점은 정확히 두 개이다"
    ],
    "en": [
      "For \\(N(x,y)=\\max(|x|,|y|,|x+y|)\\), which statement about geodesics from \\((0,0)\\) to \\((2,0)\\) is correct?",
      "If the geodesic point at distance \\(s\\in[0,2]\\) from the start is \\((a,b)\\), the endpoint distance bounds give \\(|a|\\le s\\) and \\(|2-a|\\le2-s\\), so \\(a=s\\). Applying the same bounds to the sum coordinate gives \\(|s+b|\\le s\\) and \\(|2-s-b|\\le2-s\\), so \\(b=0\\).",
      "It is unique",
      "There are infinitely many midpoints",
      "No geodesic exists",
      "There are exactly two midpoints"
    ]
  },
  "mg04.bridson.ch04.q07": {
    "source": [
      "유한 지지 실수 수열 공간에 합 노름을 준다. \\(s_n=\\sum_{k=1}^n2^{-k}e_k\\)에 대한 옳은 설명은?",
      "꼬리 합은 0으로 수렴하지만 좌표별 극한은 무한 지지를 갖는다. 따라서 코시이나 공간 안에서 수렴하지 않는다.",
      "코시가 아니다",
      "공간 안에서 수렴한다",
      "코시이지만 공간 안에서 수렴하지 않는다",
      "유계가 아니다"
    ],
    "en": [
      "Give the space of finitely supported real sequences the sum norm. Which statement about \\(s_n=\\sum_{k=1}^n2^{-k}e_k\\) is correct?",
      "Tail sums tend to zero, but the coordinatewise limit has infinite support. Thus the sequence is Cauchy without a limit in the space.",
      "It is not Cauchy",
      "It converges in the space",
      "It is Cauchy but does not converge in the space",
      "It is unbounded"
    ]
  },
  "mg04.bridson.ch04.q08": {
    "source": [
      "\\(N(x,y)=|x+y|+2|x-y|\\)에서 \\(T(x,y)=(2x+y,x+2y)\\)의 연산자 노름을 구하라. 답은 정수로 입력하라.",
      "합 좌표는 3배, 차 좌표는 그대로이다. 비율은 최대 3이며 \\(x=y\\ne0\\)에서 달성된다."
    ],
    "en": [
      "Find the operator norm of \\(T(x,y)=(2x+y,x+2y)\\) under \\(N(x,y)=|x+y|+2|x-y|\\). Enter an integer.",
      "The sum coordinate is tripled and the difference coordinate is unchanged. The ratio is at most 3, attained when \\(x=y\\ne0\\)."
    ]
  },
  "mg04.bridson.ch04.q09": {
    "source": [
      "\\(\\mathbb R^3\\)의 합 노름에서 \\(u=(2,-3,4)\\)와 부분공간 \\(H=\\{(t,t,t):t\\in\\mathbb R\\}\\) 사이 거리를 구하라. 답은 정수로 입력하라.",
      "\\(|2-t|+|-3-t|+|4-t|\\ge7\\)이며 중앙값 \\(t=2\\)에서 7이다."
    ],
    "en": [
      "In the sum norm on \\(\\mathbb R^3\\), find the distance from \\(u=(2,-3,4)\\) to \\(H=\\{(t,t,t):t\\in\\mathbb R\\}\\). Enter an integer.",
      "\\(|2-t|+|-3-t|+|4-t|\\ge7\\), with equality at the median \\(t=2\\)."
    ]
  },
  "mg04.bridson.ch05.q01": {
    "source": [
      "두 거리공간의 곱에 합 거리를 준다. 두 좌표 거리가 각각 3, 5이면 곱 거리는?",
      "정의에 따라 \\(3+5=8\\)이다.",
      "\\(5\\)",
      "\\(8\\)",
      "\\(34\\)",
      "\\(15\\)"
    ],
    "en": [
      "Equip a product of two metric spaces with the sum metric. If the coordinate distances are 3 and 5, what is the product distance?",
      "By definition, \\(3+5=8\\).",
      "\\(5\\)",
      "\\(8\\)",
      "\\(34\\)",
      "\\(15\\)"
    ]
  },
  "mg04.bridson.ch05.q02": {
    "source": [
      "실수선 두 개를 각각 원점에서 붙이고 경로 거리를 준다. 서로 다른 복사본의 좌표 -3과 4 사이 거리는?",
      "모든 경로는 접합점을 지나므로 \\(3+4=7\\)이다.",
      "\\(1\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(7\\)"
    ],
    "en": [
      "Glue two copies of the real line at their origins and use the path metric. What is the distance between coordinates -3 and 4 in different copies?",
      "Every path passes through the gluing point, so the distance is \\(3+4=7\\).",
      "\\(1\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(7\\)"
    ]
  },
  "mg04.bridson.ch05.q03": {
    "source": [
      "거리 \\(d\\)를 \\(\\min(d,2)\\)로 바꾼다. 항상 보존되는 것은?",
      "반지름 2 미만의 열린 공은 같으므로 위상이 같다. 실수선에서는 지름과 큰 거리 및 측지성이 달라진다.",
      "위상",
      "지름",
      "모든 거리",
      "측지공간 성질"
    ],
    "en": [
      "Replace a metric \\(d\\) by \\(\\min(d,2)\\). What is always preserved?",
      "Open balls of radius less than 2 are unchanged, so the topology is preserved. On the real line, diameter, large distances and geodesicity change.",
      "Topology",
      "Diameter",
      "All distances",
      "Being geodesic"
    ]
  },
  "mg04.bridson.ch05.q04": {
    "source": [
      "길이가 13인 거리 원에서 호 길이 좌표 2와 11 사이의 내재적 거리를 구하라. 답은 정수로 입력하라.",
      "두 호의 길이는 9와 4이므로 최솟값은 4이다."
    ],
    "en": [
      "On a metric circle of circumference 13, find the intrinsic distance between arc-length coordinates 2 and 11. Enter an integer.",
      "The two arcs have lengths 9 and 4, so the minimum is 4."
    ]
  },
  "mg04.bridson.ch05.q05": {
    "source": [
      "최대 곱 거리에서 두 완비 거리공간의 곱은 완비이다.",
      "코시 수열의 각 좌표가 코시이고 좌표별 극한으로 최대 거리에서도 수렴한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The product of two complete metric spaces with the maximum product metric is complete.",
      "Each coordinate of a Cauchy sequence is Cauchy, and coordinatewise convergence implies convergence in the maximum metric.",
      "True",
      "False"
    ]
  },
  "mg04.bridson.ch05.q06": {
    "source": [
      "\\(X=\\mathbb R\\setminus\\{0\\}\\)에 유클리드 부분공간 거리를 준다. \\(X\\)의 완비화에 관한 옳은 설명은?",
      "실수선에서 조밀하므로 완비화는 실수선이다. 원래 공간은 -1과 1을 잇는 연속 경로조차 없지만 완비화는 측지공간이다.",
      "두 원점이 추가된다",
      "한 점이 추가되고 측지공간이 된다",
      "완비화도 비연결이다",
      "이미 완비이다"
    ],
    "en": [
      "Give \\(X=\\mathbb R\\setminus\\{0\\}\\) the Euclidean subspace metric. Which statement about its completion is correct?",
      "It is dense in the real line, so its completion is the real line. The original space has no continuous path from -1 to 1, whereas the completion is geodesic.",
      "Two origins are added",
      "One point is added and the completion is geodesic",
      "The completion is disconnected",
      "It is already complete"
    ]
  },
  "mg04.bridson.ch05.q07": {
    "source": [
      "\\(\\mathbb R\\)에서 양의 정수 평행이동으로 생성되는 군의 궤도 공간에 \\(\\bar d([x],[y])=\\inf_{n\\in\\mathbb Z}|x-y-n|\\)을 준다. 옳은 설명은?",
      "가장 가까운 정수까지 거리는 최대 \\(1/2\\)이고 반정수에서 달성된다. 반정수 차이의 두 점 사이에는 서로 다른 두 최단 호가 있다.",
      "지름은 1이다",
      "서로 다른 모든 궤도의 거리는 0이다",
      "지름은 \\(1/2\\)이고 측지선은 항상 유일하지는 않다",
      "완비가 아니다"
    ],
    "en": [
      "On the orbit space of \\(\\mathbb R\\) under the group generated by translation by 1, use \\(\\bar d([x],[y])=\\inf_{n\\in\\mathbb Z}|x-y-n|\\). Which statement is correct?",
      "Distance to the nearest integer is at most \\(1/2\\), attained at half-integers. Points differing by a half-integer have two distinct shortest arcs.",
      "The diameter is 1",
      "All distinct orbits have distance zero",
      "The diameter is \\(1/2\\) and geodesics are not always unique",
      "It is not complete"
    ]
  },
  "mg04.bridson.ch05.q08": {
    "source": [
      "두 실직선 복사본의 원점끼리, 또 좌표 \\(6\\)인 점끼리 붙인다. 경로 거리에서 첫 복사본의 좌표 \\(1\\)인 점과 둘째 복사본의 좌표 \\(4\\)인 점의 거리를 구하라. 답은 정수로 입력하라.",
      "경로는 먼저 붙인 점을 지나야 한다. 처음 지나는 점의 좌표가 \\(a\\in\\{0,6\\}\\)이면 공통 좌표 사상이 \\(1\\)-Lipschitz이므로 길이는 \\(|1-a|+|4-a|\\) 이상이다. 각 붙인 점을 거치는 직접 경로가 이 하한을 달성하므로 거리는 \\(\\min(5,7)=5\\)이다."
    ],
    "en": [
      "Glue two copies of the real line by identifying their two origins and also identifying their points of coordinate \\(6\\). In the path metric, what is the distance from coordinate \\(1\\) in the first copy to coordinate \\(4\\) in the second? Enter an integer.",
      "A path must first reach an identified point. If that point is \\(a\\in\\{0,6\\}\\), its length is at least \\(|1-a|+|4-a|\\), because the common coordinate is globally \\(1\\)-Lipschitz. Direct travel through each identified point attains its bound, giving \\(\\min(5,7)=5\\)."
    ]
  },
  "mg04.bridson.ch05.q09": {
    "source": [
      "둘레가 \\(14\\)인 거리 원에서 호 길이 좌표가 각각 \\(\\{0,4,9\\}\\), \\(\\{2,6\\}\\)인 집합을 \\(A,B\\)라 하자. 두 집합 사이의 하우스도르프 거리를 구하라. 답은 정수로 입력하라.",
      "원의 짧은 호를 이용하면 \\(A\\)의 각 점에서 \\(B\\)까지의 거리는 \\(2,2,3\\)이고, \\(B\\)의 각 점에서 \\(A\\)까지의 거리는 \\(2,2\\)이다. 두 방향의 최댓값 중 큰 값인 \\(3\\)이 하우스도르프 거리이다."
    ],
    "en": [
      "On the metric circle of circumference \\(14\\), let \\(A\\) and \\(B\\) have arc-length coordinates \\(\\{0,4,9\\}\\) and \\(\\{2,6\\}\\), respectively. Find the Hausdorff distance between \\(A\\) and \\(B\\). Enter an integer.",
      "The distances from the points of \\(A\\) to \\(B\\) are \\(2,2,3\\), using shortest arcs on the circle. The distances from the points of \\(B\\) to \\(A\\) are \\(2,2\\). The Hausdorff distance is the maximum of the two directed maxima, namely \\(3\\)."
    ]
  }
});
