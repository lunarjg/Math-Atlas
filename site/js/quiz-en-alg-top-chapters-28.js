// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at28.spanier.ch03.q01": {
    "source": [
      "삼각형의 경계 복합체에서 한 꼭짓점의 링크는 무엇인가?",
      "나머지 두 꼭짓점은 각각 해당 꼭짓점과 변을 이루지만 세 꼭짓점 전체는 단체가 아니다.",
      "한 변",
      "두 고립점",
      "한 점",
      "원"
    ],
    "en": [
      "What is the link of a vertex in the boundary complex of a triangle?",
      "The other two vertices each form an edge with the chosen vertex, but all three do not form a simplex.",
      "An edge",
      "Two isolated points",
      "One point",
      "A circle"
    ]
  },
  "at28.spanier.ch03.q02": {
    "source": [
      "정사면체 경계의 무게중심 세분에서 꼭짓점 수는? 답은 정수로 입력하라.",
      "비어 있지 않은 면마다 꼭짓점 하나가 생기므로 \\(4+6+4=14\\)이다."
    ],
    "en": [
      "How many vertices does the barycentric subdivision of the boundary of a tetrahedron have? Enter an integer.",
      "Each nonempty face contributes one vertex, giving \\(4+6+4=14\\)."
    ]
  },
  "at28.spanier.ch03.q03": {
    "source": [
      "한 변의 두 끝점을 같은 꼭짓점으로 보내는 꼭짓점 사상은 어떤 조건에서 단체 사상인가?",
      "단체의 꼭짓점 집합의 상이 단체이면 충분하며 차원 감소는 허용된다.",
      "항상",
      "두 끝점의 상이 서로 다를 때만",
      "대상에 2차원 단체가 있을 때만",
      "절대 불가능"
    ],
    "en": [
      "When is a vertex map from an edge sending both endpoints to the same vertex simplicial?",
      "The image vertex set of each simplex must be a simplex; a drop in dimension is allowed.",
      "Always",
      "Only if the endpoints have distinct images",
      "Only if the target has a 2-simplex",
      "Never"
    ]
  },
  "at28.spanier.ch03.q04": {
    "source": [
      "연결 그래프 복합체에 꼭짓점 7개와 변 10개가 있다. 첫째 Betti 수는? 답은 정수로 입력하라.",
      "생성나무의 변 6개를 축약하면 원 4개의 쐐기합이 된다."
    ],
    "en": [
      "A connected graph complex has 7 vertices and 10 edges. What is its first Betti number? Enter an integer.",
      "Collapsing the 6 edges of a spanning tree yields a wedge of 4 circles."
    ]
  },
  "at28.spanier.ch03.q05": {
    "source": [
      "유한 단체 복합체와 그 무게중심 세분의 기하적 실현은 서로 위상동형이다.",
      "각 단체를 같은 기하적 영역 안에서 작은 단체들로 분할한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The barycentric subdivision of a finite simplicial complex has a realization homeomorphic to the original realization.",
      "Each simplex is partitioned into smaller simplices within the same geometric region.",
      "True",
      "False"
    ]
  },
  "at28.spanier.ch03.q06": {
    "source": [
      "\\(K,L\\)은 각각 순환 방향을 택한 삼각형의 경계 복합체이다. 차수 \\(5\\)인 연속사상 \\(|K|\\to|L|\\)과 호모토픽한 단체 사상을 얻으려면 \\(L\\)을 세분하지 않고 \\(K\\)를 무게중심 세분해야 하는 최소 횟수는?",
      "각 변은 대상의 순환을 따라 부호를 붙여 최대 한 걸음만 기여하고 차수 \\(5\\)에는 순이동 \\(15\\)걸음이 필요하다. \\(r\\)번 세분하면 변은 \\(3\\cdot2^r\\)개이므로 \\(r\\ge3\\)이다. \\(r=3\\)이면 처음 \\(15\\)개 변으로 양의 방향으로 전진하고 나머지 변을 시작 꼭짓점으로 보내면 된다. 차수가 호모토피류를 결정한다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "en": [
      "Let \\(K\\) and \\(L\\) both be the boundary complex of a triangle with a chosen cyclic orientation. For a continuous map \\(|K|\\to|L|\\) of degree \\(5\\), what is the least number of barycentric subdivisions of \\(K\\) needed for a simplicial map homotopic to it, without subdividing \\(L\\)?",
      "Each edge can contribute at most one signed step along the target cycle, and degree \\(5\\) needs \\(15\\) net steps. After \\(r\\) subdivisions there are \\(3\\cdot2^r\\) edges, so \\(r\\ge3\\). At \\(r=3\\), walk positively along \\(15\\) edges and map the remaining edges to the starting vertex. The resulting degree determines the homotopy class.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ]
  },
  "at28.spanier.ch03.q07": {
    "source": [
      "\\(A\\subseteq K\\)는 부분복합체이다. 두 단체 사상 \\(f,g:K\\to L\\)은 \\(A\\)에서 일치한다. \\(K\\)의 각 단체 \\(\\sigma\\)에 대해 꼭짓점 상들의 합집합 \\(f(\\sigma)\\cup g(\\sigma)\\)이 \\(L\\)의 단체를 이룬다. 반드시 성립하는 것은?",
      "선형 보간은 각 정의역 단체에서 해당 대상 단체를 벗어나지 않고 공통 면에서 일치한다. \\(|A|\\)의 각 점에서는 시간에 따라 값이 변하지 않는다.",
      "두 사상은 \\(K\\) 전체에서 일치한다.",
      "두 실현은 \\(|A|\\)에 상대하여 호모토픽하다.",
      "두 실현은 위상동형이다.",
      "두 실현 사이의 모든 호모토피는 공통 제한 사상을 \\(|A|\\)에서 시간에 따라 보존한다."
    ],
    "en": [
      "Let \\(A\\subseteq K\\) be a subcomplex. Simplicial maps \\(f,g:K\\to L\\) agree on \\(A\\); for every simplex \\(\\sigma\\) of \\(K\\), the union of the vertex images \\(f(\\sigma)\\cup g(\\sigma)\\) spans a simplex of \\(L\\). What must hold?",
      "Linear interpolation stays in the target simplex on each domain simplex, agrees on common faces, and is constant in time at every point of \\(|A|\\).",
      "The maps agree on all of \\(K\\).",
      "Their realizations are homotopic relative to \\(|A|\\).",
      "Their realizations are homeomorphisms.",
      "Every homotopy between their realizations keeps their common restriction to \\(|A|\\) unchanged."
    ]
  },
  "at28.spanier.ch03.q08": {
    "source": [
      "구면에서 서로소인 원판 세 개의 내부를 제거한 공간 \\(P\\)를 경계가 부분복합체가 되도록 삼각분할한다. 경계 전체를 한 점으로 축약한 몫 \\(P/\\partial P\\)의 첫째와 둘째 정수 Betti 수의 합은?",
      "경계 성분들을 각각 원판으로 막으면 구면이고, 이 원판들을 각각 한 점으로 축약해도 호모토피 유형은 변하지 않는다. 그렇게 생긴 세 점을 서로 동일시하면 독립적인 루프 두 개가 생긴다. 또는 상대 호몰로지와 쌍대성으로 \\(b_1=2\\), \\(b_2=1\\)을 얻는다."
    ],
    "en": [
      "Let \\(P\\) be a triangulated sphere with the interiors of three disjoint disks removed, whose boundary is a subcomplex. Collapse its entire boundary to one point in \\(P/\\partial P\\). What is the sum of the first and second integral Betti numbers of the quotient? Enter an integer.",
      "Capping each boundary component with a disk gives a sphere; collapsing the three capping disks separately does not change its homotopy type. Identifying the three resulting points creates two independent loops. Equivalently, relative homology and duality give \\(b_1=2\\) and \\(b_2=1\\)."
    ]
  },
  "at28.spanier.ch03.q09": {
    "source": [
      "삼각분할된 원환면에서 한 꼭짓점을 제거한 공간과 호모토피 동치인 것은?",
      "제거한 점 주위의 작은 원판을 뚫은 원환면으로 변형수축할 수 있고, 이는 두 원의 쐐기합으로 수축된다.",
      "구면",
      "원 하나",
      "원환면",
      "두 원의 쐐기합"
    ],
    "en": [
      "Which space is homotopy equivalent to a triangulated torus with one vertex removed?",
      "The punctured torus deformation retracts onto a torus with an open disk removed, which retracts onto a wedge of two circles.",
      "A sphere",
      "One circle",
      "A torus",
      "A wedge of two circles"
    ]
  },
  "at28.spanier.ch07.q01": {
    "source": [
      "기점을 보존하는 사상 \\(S^2\\to S^1\\)의 호모토피류는 몇 종류인가?",
      "단일연결인 정의역에서 사상을 보편덮개 \\(\\mathbb R\\)로 올릴 수 있고 그곳에서 기점을 고정하여 수축한다.",
      "1",
      "2",
      "가산 무한",
      "비가산 무한"
    ],
    "en": [
      "How many based homotopy classes of maps \\(S^2\\to S^1\\) are there?",
      "The simply connected domain permits a lift to the universal cover \\(\\mathbb R\\), where it contracts relative to the basepoint.",
      "1",
      "2",
      "Countably infinitely many",
      "Uncountably infinitely many"
    ]
  },
  "at28.spanier.ch07.q02": {
    "source": [
      "곱공간 \\(S^2\\times S^2\\times S^1\\)의 둘째 호모토피군의 자유 계수는? 답은 정수로 입력하라.",
      "곱의 호모토피군은 각 인자의 호모토피군의 곱이며 \\(\\pi_2(S^2)=\\mathbb Z\\), \\(\\pi_2(S^1)=0\\)이다."
    ],
    "en": [
      "What is the free rank of the second homotopy group of \\(S^2\\times S^2\\times S^1\\)? Enter an integer.",
      "Homotopy groups preserve products, and \\(\\pi_2(S^2)=\\mathbb Z\\) while \\(\\pi_2(S^1)=0\\)."
    ]
  },
  "at28.spanier.ch07.q03": {
    "source": [
      "포함 \\(S^1\\hookrightarrow D^2\\)에 대한 상대 호모토피 경계 사상 \\(\\pi_2(D^2,S^1)\\to\\pi_1(S^1)\\)은 무엇인가?",
      "원판의 양의 차수 호모토피군이 자명하므로 쌍의 정확열에서 동형이다.",
      "영사상",
      "단사이지만 전사가 아님",
      "동형",
      "전사이지만 단사가 아님"
    ],
    "en": [
      "What is the relative homotopy boundary map \\(\\pi_2(D^2,S^1)\\to\\pi_1(S^1)\\) for the inclusion \\(S^1\\hookrightarrow D^2\\)?",
      "The positive-degree homotopy groups of the disk vanish, so the exact sequence of the pair makes this an isomorphism.",
      "Zero map",
      "Injective but not surjective",
      "Isomorphism",
      "Surjective but not injective"
    ]
  },
  "at28.spanier.ch07.q04": {
    "source": [
      "덮개 \\(p:S^1\\to S^1,\\ p(z)=z^6\\)에서 기점이 \\(1\\)이고 감김수가 18인 루프를 1에서 시작하여 올렸다. 올린 루프의 감김수는? 답은 정수로 입력하라.",
      "18은 6의 배수이므로 올림은 닫히며 감김수는 \\(18/6=3\\)이다."
    ],
    "en": [
      "Lift a loop based at \\(1\\) of winding number 18 through the covering \\(p:S^1\\to S^1,\\ p(z)=z^6\\), starting at 1. What is the winding number of the lifted loop? Enter an integer.",
      "Since 18 is divisible by 6, the lift closes and has winding number \\(18/6=3\\)."
    ]
  },
  "at28.spanier.ch07.q05": {
    "source": [
      "\\(n\\ge1\\)일 때, 모든 기점 보존 사상 \\(S^n\\to X\\)이 기점을 고정한 채 상수 사상으로 호모토픽이라는 조건은 \\(\\pi_n(X)\\)가 자명하다는 조건과 동치이다.",
      "호모토피군은 바로 이러한 기점 보존 호모토피류로 정의된다.",
      "참",
      "거짓"
    ],
    "en": [
      "For \\(n\\ge1\\), every based map \\(S^n\\to X\\) is based null-homotopic if and only if \\(\\pi_n(X)\\) is trivial.",
      "The homotopy group is defined by these based homotopy classes.",
      "True",
      "False"
    ]
  },
  "at28.spanier.ch07.q06": {
    "source": [
      "원환면 \\(T^2\\)에 꼭짓점 하나, 1차원 셀 두 개, 2차원 셀 하나를 갖는 표준 CW 구조를 준다. \\(A=S^1\\vee S^1\\)는 1-골격이고 \\(a,b\\)는 \\(\\pi_1(A)\\)의 자유 생성원이다. 상대 경계 사상 \\(\\pi_2(T^2,A)\\to\\pi_1(A)\\)의 상은?",
      "정확성에 의해 이 상은 \\(\\pi_1(A)\\to\\pi_1(T^2)\\)의 핵이다. 2차원 셀을 붙이면 관계식 \\([a,b]\\) 하나를 추가하므로 핵은 그 정규 폐포이다.",
      "\\(a\\)가 생성하는 순환 부분군",
      "\\(\\pi_1(A)\\) 전체",
      "자명한 부분군",
      "\\([a,b]\\)의 정규 폐포"
    ],
    "en": [
      "Give the torus \\(T^2\\) its standard CW structure with one vertex, two 1-cells and one 2-cell. Let \\(A=S^1\\vee S^1\\) be the 1-skeleton, and let \\(a,b\\) be the free generators of \\(\\pi_1(A)\\). What is the image of the relative boundary map \\(\\pi_2(T^2,A)\\to\\pi_1(A)\\)?",
      "Exactness identifies the image with the kernel of \\(\\pi_1(A)\\to\\pi_1(T^2)\\). Attaching the 2-cell imposes exactly the relator \\([a,b]\\); the kernel is its normal closure.",
      "The cyclic subgroup generated by \\(a\\)",
      "All of \\(\\pi_1(A)\\)",
      "The trivial subgroup",
      "The normal closure of \\([a,b]\\)"
    ]
  },
  "at28.spanier.ch07.q07": {
    "source": [
      "CW 복합체 \\(X=S^2\\vee S^1\\)의 보편덮개에 대한 설명 중 옳은 것은?",
      "원의 보편덮개인 직선의 각 정수 꼭짓점에 구면 하나를 붙이면 단일연결 덮개가 된다.",
      "구면 하나",
      "직선의 각 정수점에 구면 하나를 붙인 공간",
      "평면",
      "원들의 유한 쐐기합"
    ],
    "en": [
      "Which description of the universal cover of the CW complex \\(X=S^2\\vee S^1\\) is correct?",
      "Attaching a sphere at every integer vertex of the universal cover of the circle produces a simply connected covering space.",
      "One sphere",
      "A line with a sphere attached at each integer point",
      "A plane",
      "A finite wedge of circles"
    ]
  },
  "at28.spanier.ch07.q08": {
    "source": [
      "\\(S^2\\)에 차수 5인 사상으로 3차원 셀 하나를 붙여 \\(X\\)를 만든다. \\(\\pi_2(X)\\)의 원소 수는? 답은 정수로 입력하라.",
      "셀룰러 경계는 5의 곱이므로 \\(H_2(X;\\mathbb Z)=\\mathbb Z/5\\mathbb Z\\)이다. 단일연결성이 유지되므로 Hurewicz 정리를 적용한다."
    ],
    "en": [
      "Form \\(X\\) by attaching one 3-cell to \\(S^2\\) by a map of degree 5. How many elements does \\(\\pi_2(X)\\) have? Enter an integer.",
      "The cellular boundary is multiplication by 5, giving \\(H_2(X;\\mathbb Z)=\\mathbb Z/5\\mathbb Z\\). Simple connectivity is preserved, so Hurewicz applies."
    ]
  },
  "at28.spanier.ch07.q09": {
    "source": [
      "두 원의 쐐기합의 연결 4겹 덮개에서 쐐기점 위의 층을 \\(1,2,3,4\\)로 표시한다. 양의 생성원 \\(a,b\\)를 올리면 각각 층을 \\((1\\ 2\\ 3\\ 4)\\), \\((1\\ 2)\\)로 순열시킨다. \\(a,b,a^{-1},b^{-1}\\)의 순서로 지날 때, 어느 층에서 시작한 올림이 닫히는가?",
      "주어진 순서로 각 출발 층을 추적하면 \\(1\\mapsto4\\), \\(2\\mapsto1\\), \\(3\\mapsto3\\), \\(4\\mapsto2\\)이다. 유일한 고정 층은 \\(3\\)이다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "en": [
      "In a connected four-sheet covering of a wedge of two circles, label the sheets over the wedge point \\(1,2,3,4\\). Lifting the positive generators \\(a,b\\) permutes the sheets by \\((1\\ 2\\ 3\\ 4)\\) and \\((1\\ 2)\\), respectively. Traverse \\(a\\), then \\(b\\), then \\(a^{-1}\\), then \\(b^{-1}\\). From which starting sheet does the lift close?",
      "Tracking the four possible start labels in the stated traversal order gives \\(1\\mapsto4\\), \\(2\\mapsto1\\), \\(3\\mapsto3\\), \\(4\\mapsto2\\). The only fixed sheet is \\(3\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ]
  }
});
