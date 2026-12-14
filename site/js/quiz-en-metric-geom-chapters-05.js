// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mg05.bbi.ch03.q01": {
    "source": [
      "최대 거리로 정의한 곱공간에서 두 성분의 거리가 각각 \\(3,4\\)이다. 곱 거리는?",
      "최댓값은 \\(4\\)이다.",
      "3",
      "4",
      "5",
      "7"
    ],
    "en": [
      "In a product with the maximum metric, the component distances are \\(3,4\\). What is the product distance?",
      "The maximum is \\(4\\).",
      "3",
      "4",
      "5",
      "7"
    ]
  },
  "mg05.bbi.ch03.q02": {
    "source": [
      "\\(\\mathbb R\\) 위에 거리 \\(d_s(x,y)=|x-y|^{1/2}\\)를 주자. 참인 설명은?",
      "반지름 \\(r\\)인 \\(d_s\\) 열린 공은 유클리드 반지름 \\(r^2\\)의 열린 공이다. 따라서 위상은 바뀌지 않으며, 두 점을 구분하고 유계가 아닌 거리이다.",
      "이산 위상이다.",
      "지름이 유한하다.",
      "표준 위상과 같다.",
      "서로 다른 점 사이의 거리가 0일 수 있다."
    ],
    "en": [
      "On \\(\\mathbb R\\), put \\(d_s(x,y)=|x-y|^{1/2}\\). Which statement is true?",
      "The open \\(d_s\\)-ball of radius \\(r\\) is the Euclidean ball of radius \\(r^2\\). In particular the topology does not change; the metric is unbounded and separates points.",
      "Its topology is discrete.",
      "It has finite diameter.",
      "Its topology is the usual topology.",
      "Distinct points can have distance zero."
    ]
  },
  "mg05.bbi.ch03.q03": {
    "source": [
      "길이 \\(2\\), \\(5\\)인 두 구간의 서로소 합에서 각 성분 안에는 유클리드 거리를 준다. 성분이 서로 다른 두 점 사이의 거리를 일정한 값 \\(c\\)로 정해 거리함수를 만들 수 있는 가장 작은 양의 정수 \\(c\\)는?",
      "다른 성분을 거치는 우회 거리는 \\(2c\\)이므로, 길이가 더 긴 성분에서 \\(5\\le2c\\)가 필요하다. 같은 성분의 두 점과 다른 성분의 한 점으로 된 삼각형의 나머지 부등식은 \\(c\\)에 음이 아닌 성분 내부 거리를 더하므로 자동이다. 따라서 \\(c=3\\)이다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)"
    ],
    "en": [
      "Take the disjoint union of intervals of lengths \\(2\\) and \\(5\\), with Euclidean distances within each component. Which is the smallest integer \\(c>0\\) that can be the constant distance between components in a metric?",
      "A detour through the other component has length \\(2c\\), so the larger component forces \\(5\\le2c\\). This suffices for all triangles: if two vertices share a component then the other inequalities add a nonnegative within-component distance to \\(c\\). Thus \\(c=3\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "mg05.bbi.ch03.q04": {
    "source": [
      "유클리드 평면에서 단위원 전체를 한 점으로 축약한 몫 거리를 생각하자. 원 밖의 두 점 \\(x=(2,0),y=(-2,0)\\) 사이 몫 거리는?",
      "직접 거리 4와 축약점을 경유하는 거리 \\(1+1\\) 중 작은 값은 2이다. 축약점을 반복 방문해도 더 짧아지지 않는다.",
      "2",
      "3",
      "4",
      "0"
    ],
    "en": [
      "Collapse the entire unit circle in the Euclidean plane to a point, using the quotient metric. What is the quotient distance between \\(x=(2,0),y=(-2,0)\\)?",
      "Take the minimum of the direct distance 4 and the route through the collapsed point, \\(1+1\\). Repeated visits cannot shorten it.",
      "2",
      "3",
      "4",
      "0"
    ]
  },
  "mg05.bbi.ch03.q05": {
    "source": [
      "\\(X=(0,1)\\)에 유클리드 거리를, \\(Y=\\mathbb R\\)에 \\(d_Y(s,t)=\\min(1,|s-t|)\\)를 준다. 최대 거리 곱의 완비화는?",
      "최대 거리의 코시 조건은 성분별 코시 조건과 동치이다. 절단 거리는 작은 거리에서 원래 거리와 같으므로 Y는 완비이다. X의 완비화만 필요하다.",
      "\\((0,1)\\times\\mathbb R\\)",
      "\\([0,1]\\times\\mathbb R\\)",
      "\\([0,1]\\times[-1,1]\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "en": [
      "Give \\(X=(0,1)\\) the Euclidean metric and \\(Y=\\mathbb R\\) the metric \\(d_Y(s,t)=\\min(1,|s-t|)\\). What is the completion of their maximum-metric product?",
      "The maximum-metric Cauchy condition is coordinatewise. The truncated metric agrees with the original at small distances, so Y is complete. Only X needs completion.",
      "\\((0,1)\\times\\mathbb R\\)",
      "\\([0,1]\\times\\mathbb R\\)",
      "\\([0,1]\\times[-1,1]\\)",
      "\\(\\mathbb R^2\\)"
    ]
  },
  "mg05.bbi.ch03.q06": {
    "source": [
      "좌표축에 평행하고 변 길이가 3인 정사각형의 네 꼭짓점에 맨해튼 거리를 제한한다. 지름을 구하라. 답은 정수로 입력하라.",
      "좌표축에 평행한 정사각형에서 대각 꼭짓점의 거리는 \\(3+3=6\\)이다."
    ],
    "en": [
      "Restrict the Manhattan metric to the four vertices of a square of side 3 aligned with the coordinate axes. Find its diameter. Enter an integer.",
      "Opposite vertices have distance \\(3+3=6\\), the maximum."
    ]
  },
  "mg05.bbi.ch03.q07": {
    "source": [
      "길이 4인 원형 그래프와 길이 10인 원형 그래프를 한 점에서 붙인다. 경로 거리의 지름은? 답은 정수로 입력하라.",
      "각 원의 지름은 2와 5이다. 서로 다른 원의 점 사이 거리는 접합점까지의 거리의 합이며 최대 7이다."
    ],
    "en": [
      "Glue metric circles of circumferences 4 and 10 at a single point. Find the diameter in the path metric. Enter an integer.",
      "The individual diameters are 2 and 5. Cross-circle distances are sums of distances to the gluing point, attaining 7."
    ]
  },
  "mg05.bbi.ch03.q08": {
    "source": [
      "\\(\\mathbb R^2\\)에 유클리드 거리를 주고 \\(\\mathbb Z^2\\)의 평행이동으로 몫을 취한다. \\(x=(0,0),y=(7/4,11/4)\\)의 몫 거리의 제곱에 16을 곱한 값을 구하라. 답은 정수로 입력하라.",
      "각 좌표에서 가장 가까운 정수는 2와 3이다. 따라서 제곱 거리는 \\(1/16+1/16\\)이다."
    ],
    "en": [
      "Quotient Euclidean \\(\\mathbb R^2\\) by translations in \\(\\mathbb Z^2\\). Find 16 times the squared quotient distance between \\(x=(0,0),y=(7/4,11/4)\\). Enter an integer.",
      "The nearest integers in the two coordinates are 2 and 3. Thus the squared distance is \\(1/16+1/16\\)."
    ]
  },
  "mg05.bbi.ch03.q09": {
    "source": [
      "완비 거리공간의 닫힌 부분집합은 제한 거리로 완비이다.",
      "코시 수열은 전체 공간에서 수렴하며 닫힘에 의해 극한이 부분집합에 속한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A closed subset of a complete metric space is complete in the restricted metric.",
      "A Cauchy sequence converges in the ambient space, and closedness puts its limit in the subset.",
      "True",
      "False"
    ]
  },
  "mg05.bbi.ch04.q01": {
    "source": [
      "유클리드 평면의 삼각형과 같은 변 길이를 가진 유클리드 비교 삼각형의 대응각 관계는?",
      "SSS 합동에 의해 대응각은 같다.",
      "항상 같다.",
      "항상 더 작다.",
      "항상 더 크다.",
      "결정할 수 없다."
    ],
    "en": [
      "How do the corresponding angles of a Euclidean triangle and its Euclidean comparison triangle relate?",
      "SSS congruence gives equal corresponding angles.",
      "Always equal.",
      "Always smaller.",
      "Always larger.",
      "Cannot be determined."
    ]
  },
  "mg05.bbi.ch04.q02": {
    "source": [
      "CAT(0) 공간에서 두 점을 잇는 측지선에 대해 무엇이 성립하는가?",
      "삼각형 비교를 두 측지선이 만드는 퇴화 삼각형에 적용하면 대응점의 거리가 0이다.",
      "존재하지 않는다.",
      "항상 두 개이다.",
      "유일하다.",
      "길이가 서로 다를 수 있다."
    ],
    "en": [
      "What holds for geodesics joining two points in a CAT(0) space?",
      "Comparison for the degenerate triangle formed by two geodesics forces corresponding points to have distance zero.",
      "None exists.",
      "There are always two.",
      "It is unique.",
      "Their lengths may differ."
    ]
  },
  "mg05.bbi.ch04.q03": {
    "source": [
      "단위 둥근 구면의 표준 내재 거리에서 국소 곡률은?",
      "반지름 R인 둥근 구면의 가우스 곡률은 \\(1/R^2\\)이다.",
      "-1",
      "0",
      "2",
      "1"
    ],
    "en": [
      "What is the local curvature of the unit round sphere with its standard intrinsic metric?",
      "A round sphere of radius R has Gaussian curvature \\(1/R^2\\).",
      "-1",
      "0",
      "2",
      "1"
    ]
  },
  "mg05.bbi.ch04.q04": {
    "source": [
      "세 길이 1인 가지를 중심에서 붙인 거리 나무에서 세 끝점 A,B,C를 잡는다. M은 AB의 중점이다. 실제 거리 CM과 유클리드 비교 거리의 관계는?",
      "실제 M은 중심이므로 CM은 1이다. 비교 삼각형은 변 2인 정삼각형이므로 비교 거리는 \\(\\sqrt3\\)이다.",
      "실제 거리가 더 크다.",
      "실제 거리가 더 작다.",
      "두 거리가 같다.",
      "비교 삼각형이 존재하지 않는다."
    ],
    "en": [
      "In a metric tripod with three unit branches, let A,B,C be the tips and M the midpoint of AB. Compare CM with its Euclidean comparison distance.",
      "M is the branch point, so CM is 1. The comparison triangle is equilateral with side 2, giving comparison distance \\(\\sqrt3\\).",
      "The actual distance is larger.",
      "The actual distance is smaller.",
      "The distances are equal.",
      "No comparison triangle exists."
    ]
  },
  "mg05.bbi.ch04.q05": {
    "source": [
      "표준 경로 거리를 가진 원은 국소 CAT(0)이지만 전역 CAT(0)이 아니다. 그 이유를 올바르게 설명한 것은?",
      "작은 공은 구간과 등거리이지만 대척점 사이에는 두 최단 호가 있어 전역 측지선 유일성이 실패한다.",
      "작은 공도 양의 곡률을 가진다.",
      "원이 완비가 아니다.",
      "대척점 사이 최단 측지선이 유일하지 않다.",
      "원이 연결되어 있지 않다."
    ],
    "en": [
      "A metric circle with its standard path metric is locally CAT(0) but not globally CAT(0). Which explanation is correct?",
      "Small balls are isometric to intervals, but antipodal points have two shortest arcs, violating global geodesic uniqueness.",
      "Even small balls have positive curvature.",
      "The circle is incomplete.",
      "Shortest geodesics between antipodal points are not unique.",
      "The circle is disconnected."
    ]
  },
  "mg05.bbi.ch04.q06": {
    "source": [
      "세 변의 길이가 \\(4,5,6\\)인 유클리드 비교삼각형에서 길이 \\(4\\)와 \\(5\\)인 변의 끼인각이 \\(\\theta\\)이다. \\(40\\cos\\theta\\)를 구하라. 답은 정수로 입력하라.",
      "코사인 법칙에 따라 \\(40\\cos\\theta=4^2+5^2-6^2=5\\)이다."
    ],
    "en": [
      "Let \\(\\theta\\) be the angle between sides of lengths \\(4\\) and \\(5\\) in a Euclidean comparison triangle whose third side has length \\(6\\). Find \\(40\\cos\\theta\\). Enter an integer.",
      "The cosine rule gives \\(40\\cos\\theta=4^2+5^2-6^2=5\\)."
    ]
  },
  "mg05.bbi.ch04.q07": {
    "source": [
      "CAT(0) 공간에서 \\(d(x,y)=6,d(z,x)=5,d(z,y)=7\\)이다. 중점 부등식이 주는 \\(d(z,m)^2\\)의 상계는? 여기서 m은 xy의 중점이다. 답은 정수로 입력하라.",
      "중점 부등식의 우변은 \\((25+49)/2-36/4=28\\)이다. 유클리드 비교 삼각형에서 등호가 성립한다."
    ],
    "en": [
      "In a CAT(0) space, \\(d(x,y)=6,d(z,x)=5,d(z,y)=7\\). What upper bound for \\(d(z,m)^2\\) is given by the midpoint inequality, where m is the midpoint of xy? Enter an integer.",
      "The right-hand side of the midpoint inequality is \\((25+49)/2-36/4=28\\). Equality holds in the Euclidean comparison triangle."
    ]
  },
  "mg05.bbi.ch04.q08": {
    "source": [
      "극좌표로 정의한 부채꼴의 두 경계 반직선을 붙여 전체 각이 \\(3\\pi\\)인 유클리드 원뿔을 만든다. 꼭짓점에서 거리 4인 두 점의 작은 각 간격이 \\(3\\pi/2\\)일 때, 내재 거리의 제곱은? 답은 정수로 입력하라.",
      "각 간격이 양쪽 모두 \\(\\pi\\) 이상이므로 원뿔 거리 공식에서 각을 \\(\\pi\\)로 절단한다. 최단 경로는 꼭짓점을 지나며 길이는 8, 제곱은 64이다."
    ],
    "en": [
      "Glue the boundary rays of a planar sector (understood in polar coordinates) to form a Euclidean cone of total angle \\(3\\pi\\). Two points at radius 4 have smaller angular separation \\(3\\pi/2\\). Find their squared intrinsic distance. Enter an integer.",
      "Both angular separations are at least \\(\\pi\\), so the cone distance formula truncates the angle to \\(\\pi\\). The shortest path goes through the apex, with length 8 and square 64."
    ]
  },
  "mg05.bbi.ch04.q09": {
    "source": [
      "유클리드 평면의 볼록 부분집합은 제한 거리로 CAT(0)이다.",
      "볼록성으로 직선 선분이 부분집합에 남으며 모든 삼각형은 유클리드 비교 삼각형과 합동이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A convex subset of the Euclidean plane is CAT(0) with its restricted metric.",
      "Convexity keeps straight segments inside the subset, and every triangle is congruent to its Euclidean comparison triangle.",
      "True",
      "False"
    ]
  }
});
