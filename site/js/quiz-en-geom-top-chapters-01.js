// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gt01.lickorish.ch04.q01": {
    "source": [
      "연결 교대 도표의 검은 Tait 그래프가 삼각형이다. 흰 Tait 그래프는?",
      "평면 쌍대는 두 면을 꼭짓점으로 가지며 세 변 모두 두 면을 잇는다.",
      "삼각형",
      "두 꼭짓점을 잇는 평행 변 3개",
      "경로 그래프",
      "고리 3개인 한 꼭짓점"
    ],
    "en": [
      "The black Tait graph of a connected alternating diagram is a triangle. What is its white Tait graph?",
      "The plane dual has two vertices corresponding to the two faces, joined by three edges.",
      "A triangle",
      "Two vertices joined by three parallel edges",
      "A path graph",
      "One vertex with three loops"
    ]
  },
  "gt01.lickorish.ch04.q02": {
    "source": [
      "연결 교대 도표의 검은 Tait 그래프에 꼭짓점 5개, 변 8개가 있다. 흰 영역 수는? 답은 정수로 입력하라.",
      "검은 그래프로 해석하면 Euler 공식에서 면 수는 \\(2-5+8=5\\)이다."
    ],
    "en": [
      "A Tait graph of a connected alternating diagram has 5 vertices and 8 edges. How many white regions are there, if the graph represents black regions? Enter an integer.",
      "Taking the graph to be the black graph, Euler’s formula gives \\(2-5+8=5\\) faces."
    ]
  },
  "gt01.lickorish.ch04.q03": {
    "source": [
      "연결 교대 도표의 검은 Tait 그래프가 고리 없는 나무이고 변이 4개이다. 축약성은?",
      "모든 변이 다리이므로 모든 교차가 제거 가능한 교차(nugatory crossing)이다.",
      "축약 도표이다",
      "정확히 한 교차만 제거 가능하다",
      "네 교차 모두 제거 가능하다",
      "그래프만으로 판단할 수 없다"
    ],
    "en": [
      "The black Tait graph of a connected alternating diagram is a loopless tree with four edges. Is the diagram reduced?",
      "Every edge is a bridge, so every crossing is nugatory.",
      "It is reduced",
      "Exactly one crossing is nugatory",
      "All four crossings are nugatory",
      "The graph does not determine this"
    ]
  },
  "gt01.lickorish.ch04.q04": {
    "source": [
      "연결 축약 교대 도표의 검은 Tait 그래프에 다리가 존재할 수 있다.",
      "다리는 쌍대 그래프의 고리에 대응하고 제거 가능한 교차를 나타낸다.",
      "참",
      "거짓"
    ],
    "en": [
      "The black Tait graph of a connected reduced alternating diagram can contain a bridge.",
      "A bridge corresponds to a loop in the dual and represents a nugatory crossing.",
      "True",
      "False"
    ]
  },
  "gt01.lickorish.ch04.q05": {
    "source": [
      "연결 교대 링크의 투영에서 서로 다른 두 검은 영역이 한 교차점에서 만난다. 이 교차점은 검은 Tait 그래프에 어떤 요소를 주는가?",
      "검은 영역마다 꼭짓점이 하나씩 있고, 교차점은 두 영역에 대응하는 꼭짓점을 잇는 변 하나를 준다.",
      "두 영역의 꼭짓점을 잇는 변 하나",
      "각 꼭짓점에 달린 고리 하나씩",
      "교차점에 놓인 새 꼭짓점 하나",
      "두 영역의 꼭짓점을 잇는 변 두 개"
    ],
    "en": [
      "A connected alternating link projection has two black regions that meet at a crossing. In the black Tait graph, what does that crossing contribute?",
      "Each black region is a vertex, and the crossing gives one edge between the two corresponding vertices.",
      "One edge between the two region vertices",
      "One loop at each vertex",
      "A new vertex at the crossing",
      "Two edges between the two region vertices"
    ]
  },
  "gt01.lickorish.ch04.q06": {
    "source": [
      "길이 8의 순환 그래프에서 짧은 호를 따라 변 3개만큼 떨어진 두 꼭짓점을 현 하나로 연결하여 검은 평면 Tait 그래프를 얻는다. 흰 Tait 그래프에서 차수가 4인 꼭짓점에 닿으며 동시에 차수가 6인 꼭짓점에도 닿는 변은 몇 개인가? 답은 정수로 입력하라.",
      "현이 내부를 길이 \\(3+1=4\\)와 \\(5+1=6\\)인 두 면으로 나눈다. 두 면이 공유하는 변은 현 하나뿐이므로 쌍대의 두 꼭짓점을 잇는 변도 정확히 하나다."
    ],
    "en": [
      "The black plane Tait graph is formed from a cycle of length 8 by adding a chord between vertices three edges apart along the shorter arc. How many edges of the white Tait graph join its degree-4 and degree-6 vertices? Enter an integer.",
      "The chord cuts the interior into faces of lengths \\(3+1=4\\) and \\(5+1=6\\). Their only shared edge is the chord, so their dual vertices are joined by exactly one edge."
    ]
  },
  "gt01.lickorish.ch04.q07": {
    "source": [
      "연결 축약 교대 도표의 검은 Tait 그래프가 두 삼각형을 한 꼭짓점에서 붙인 평면 그래프이다. 반드시 성립하는 것은?",
      "고리와 다리는 없지만 공유 꼭짓점에서 평면 그래프를 분리할 수 있어 도표의 연결합 분해가 존재한다.",
      "도표가 비연결이다",
      "제거 가능한 교차가 있다",
      "검은 그래프가 2-연결이다",
      "도표가 비자명한 교차 수를 가진 두 도표의 연결합으로 분해된다"
    ],
    "en": [
      "The black Tait graph of a connected reduced alternating diagram is a plane graph formed by joining two triangles at one vertex. What must hold?",
      "There are no loops or bridges, but the shared cut vertex yields a connected-sum decomposition of the diagram.",
      "The diagram is disconnected",
      "There is a nugatory crossing",
      "The black graph is 2-connected",
      "The diagram decomposes as a connected sum of two diagrams with nonzero crossing counts"
    ]
  },
  "gt01.lickorish.ch04.q08": {
    "source": [
      "연결 교대 도표의 검은 Tait 그래프는 삼각형에 새 꼭짓점 두 개를 길이 2의 경로로 붙이고, 삼각형의 한 꼭짓점에 고리 하나를 추가한 것이다. 제거 가능한 교차를 모두 제거한 뒤 남는 교차 수는? 답은 정수로 입력하라.",
      "경로의 두 변은 다리이고 추가 변은 고리이다. 이를 제거하거나 수축하면 삼각형만 남고 그 변들은 제거 가능하지 않다."
    ],
    "en": [
      "The black Tait graph of a connected alternating diagram is a triangle with a pendant path of length two and a loop at a triangle vertex. How many crossings remain after all nugatory crossings are removed? Enter an integer.",
      "The two path edges are bridges and the added edge is a loop. Deleting loops and contracting bridges leaves the triangle, whose edges are not nugatory."
    ]
  },
  "gt01.lickorish.ch04.q09": {
    "source": [
      "교대 도표의 투영이 두 개의 분리된 연결 성분으로 이루어지고 총 교차 수가 9이다. 전체 A 상태와 B 상태의 원 수 합은?",
      "각 연결 성분에서 두 상태 원 수 합은 교차 수에 2를 더한 값이다. 합하면 \\(9+4=13\\)이다.",
      "9",
      "11",
      "13",
      "15"
    ],
    "en": [
      "An alternating diagram has two disconnected projection components and nine crossings in total. What is the sum of its all-A and all-B state circle counts?",
      "For each connected projection component the sum equals its crossing count plus two. Summing gives \\(9+4=13\\).",
      "9",
      "11",
      "13",
      "15"
    ]
  },
  "gt01.lickorish.ch05.q01": {
    "source": [
      "연결 축약 교대 매듭 도표의 교차 수가 7이다. Jones 다항식의 지수 폭은?",
      "양쪽 adequacy와 상태 원 수 공식으로 bracket 폭은 28이고 변수 변환 후 폭은 7이다.",
      "4",
      "7",
      "14",
      "28"
    ],
    "en": [
      "A connected reduced alternating knot diagram has seven crossings. What is the exponent span of its Jones polynomial?",
      "Adequacy at both ends and the state-circle identity give bracket span 28, hence Jones span 7.",
      "4",
      "7",
      "14",
      "28"
    ]
  },
  "gt01.lickorish.ch05.q02": {
    "source": [
      "writhe가 3인 도표의 bracket 최고 A 지수가 11이다. 정규화 후 최고 A 지수는? Jones 정규화는 \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\)이며 양의 교차의 writhe 기여는 +1이다. 답은 정수로 입력하라.",
      "정규화 인자는 지수를 \\(-3(3)=-9\\)만큼 이동하므로 2이다."
    ],
    "en": [
      "A diagram of writhe 3 has bracket highest A-exponent 11. What is the highest A-exponent after normalization? Use \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\), with a positive crossing contributing +1 to the writhe. Enter an integer.",
      "The normalization shifts exponents by \\(-3(3)=-9\\), giving 2."
    ]
  },
  "gt01.lickorish.ch05.q03": {
    "source": [
      "연결 축약 교대 도표에서 교차 수 6, 전체 A 상태 원 수 4이다. bracket 최고 A 지수는?",
      "A-adequacy로 최고 지수는 \\(6+2(4-1)=12\\)이다.",
      "6",
      "8",
      "10",
      "12"
    ],
    "en": [
      "A connected reduced alternating diagram has six crossings and four all-A state circles. What is its highest bracket A-exponent?",
      "A-adequacy gives highest exponent \\(6+2(4-1)=12\\).",
      "6",
      "8",
      "10",
      "12"
    ]
  },
  "gt01.lickorish.ch05.q04": {
    "source": [
      "연결 교대 도표라면 축약성 없이도 Jones 지수 폭이 항상 교차 수와 같다.",
      "교차 하나인 Reidemeister I 꼬임을 가진 자명 매듭은 Jones 다항식이 1이므로 반례이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every connected alternating diagram, the Jones span equals the crossing count even without reducedness.",
      "An unknot with a single Reidemeister I curl has Jones polynomial 1 and is a counterexample.",
      "True",
      "False"
    ]
  },
  "gt01.lickorish.ch05.q05": {
    "source": [
      "매듭의 Jones 다항식이 \\(t^{-1}+t^{-3}-t^{-4}\\)이다. 거울상의 Jones 다항식은?",
      "거울 반사는 변수를 역수로 바꾼다.",
      "\\(t+t^3-t^4\\)",
      "\\(-t-t^3+t^4\\)",
      "\\(t^{-1}+t^{-3}-t^{-4}\\)",
      "\\(t+t^3+t^4\\)"
    ],
    "en": [
      "A knot has Jones polynomial \\(t^{-1}+t^{-3}-t^{-4}\\). What is the Jones polynomial of its mirror?",
      "Mirroring inverts the variable.",
      "\\(t+t^3-t^4\\)",
      "\\(-t-t^3+t^4\\)",
      "\\(t^{-1}+t^{-3}-t^{-4}\\)",
      "\\(t+t^3+t^4\\)"
    ]
  },
  "gt01.lickorish.ch05.q06": {
    "source": [
      "연결 축약 교대 매듭 도표에서 교차 수 10, 전체 B 상태 원 수 5, writhe 2이다. Jones 최고 t 지수는? Jones 정규화는 \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\)이며 양의 교차의 writhe 기여는 +1이다. 답은 정수로 입력하라.",
      "B-adequacy로 bracket 최저 지수는 \\(-10-2(5-1)=-18\\)이다. 정규화 후 -24이며 변수 변환으로 6이다."
    ],
    "en": [
      "A connected reduced alternating knot diagram has ten crossings, five all-B state circles and writhe 2. What is its highest t-exponent? Use \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\), with a positive crossing contributing +1 to the writhe. Enter an integer.",
      "B-adequacy gives lowest bracket exponent \\(-10-2(5-1)=-18\\). Normalization gives -24, hence the highest t-exponent is 6."
    ]
  },
  "gt01.lickorish.ch05.q07": {
    "source": [
      "연결 축약 교대 도표의 교차 수가 8이고 전체 A 상태 원 수가 5이다. bracket 최고차항 계수와 최저차항 계수의 순서쌍은?",
      "상태 원 수 합은 10이므로 B 상태 원 수도 5이다. 양쪽 극단 계수는 \\((-1)^{5-1}=1\\)이다.",
      "\\((-1,-1)\\)",
      "\\((1,-1)\\)",
      "\\((1,1)\\)",
      "\\((-1,1)\\)"
    ],
    "en": [
      "A connected reduced alternating diagram has eight crossings and five all-A state circles. What is the ordered pair of highest and lowest bracket coefficients?",
      "The state-circle sum is 10, so the all-B count is also 5. Both extreme coefficients are \\((-1)^{5-1}=1\\).",
      "\\((-1,-1)\\)",
      "\\((1,-1)\\)",
      "\\((1,1)\\)",
      "\\((-1,1)\\)"
    ]
  },
  "gt01.lickorish.ch05.q08": {
    "source": [
      "연결 축약 교대 링크 도표의 검은 Tait 그래프가 두 꼭짓점을 잇는 평행 변 6개로 이루어진다. 링크 행렬식 \\(|V(-1)|\\)은? Jones 정규화는 \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\)이며 양의 교차의 writhe 기여는 +1이다. 반정수 지수는 \\(t=-1\\)에서 \\(t^{1/2}=i\\)로 평가한다.",
      "교대 링크의 행렬식은 Tait 그래프의 신장 트리 수이다. 각 변 하나가 신장 트리이므로 6이다."
    ],
    "en": [
      "The black Tait graph of a connected reduced alternating link diagram consists of six parallel edges joining two vertices. What is the link determinant \\(|V(-1)|\\)? Use \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\), with a positive crossing contributing +1 to the writhe. For half-integral powers use \\(t^{1/2}=i\\) at \\(t=-1\\). Enter an integer.",
      "The determinant of an alternating link equals the spanning-tree count of its Tait graph. Each individual edge is a spanning tree, giving 6."
    ]
  },
  "gt01.lickorish.ch05.q09": {
    "source": [
      "연결 축약 교대 매듭 도표의 교차 수가 11이다. 같은 매듭의 다른 도표가 교차 10개를 가진다는 주장에 대한 올바른 판정은?",
      "Jones 폭은 11이다. 임의의 연결 매듭 도표에서 Jones 폭은 교차 수 이하이므로 10개는 불가능하다.",
      "비교대 도표라면 가능하다",
      "Jones 폭의 상계에 위배된다",
      "writhe가 0이면 가능하다",
      "거울상 여부를 알아야 판정할 수 있다"
    ],
    "en": [
      "A connected reduced alternating knot diagram has eleven crossings. How should one assess a claim that another diagram of the same knot has ten crossings?",
      "The Jones span is 11. For any connected knot diagram the Jones span is at most its crossing count, ruling out ten crossings.",
      "It is possible for a nonalternating diagram",
      "It violates the Jones span bound",
      "It is possible if the writhe is zero",
      "One must know whether the diagram is a mirror"
    ]
  }
});
