// English presentation for the Rotman chapter battles.
'use strict';
MA.quizEnglish.register({
  "alg-top-rotman-01.ch07.q01": {
    "source": [
      "꼭짓점 집합이 \\(\\{a,b,c,d\\}\\)이고 극대 단체가 \\(\\{a,b,c\\}\\), \\(\\{b,c,d\\}\\)인 추상 단체 복합체를 생각하자. 다음 중 이 복합체에 속하지 않는 단체는?",
      "추상 단체 복합체는 단체의 모든 부분집합을 포함해야 한다. 따라서 두 극대 단체의 모든 면이 포함되지만, \\(\\{a,d\\}\\)는 어느 극대 단체에도 포함되지 않는다.",
      "\\(\\{a,c\\}\\)",
      "\\(\\{b,d\\}\\)",
      "\\(\\{a,d\\}\\)",
      "\\(\\{b,c\\}\\)"
    ],
    "en": [
      "Consider an abstract simplicial complex with vertex set \\(\\{a,b,c,d\\}\\) and maximal simplices \\(\\{a,b,c\\}\\) and \\(\\{b,c,d\\}\\). Which of the following is not a simplex of this complex?",
      "An abstract simplicial complex contains every subset of each of its simplices. Thus, all faces of the two maximal simplices are included, but \\(\\{a,d\\}\\) is contained in neither maximal simplex.",
      "\\(\\{a,c\\}\\)",
      "\\(\\{b,d\\}\\)",
      "\\(\\{a,d\\}\\)",
      "\\(\\{b,c\\}\\)"
    ]
  },
  "alg-top-rotman-01.ch07.q02": {
    "source": [
      "4차원 단체의 경계 복합체에는 정확히 몇 개의 2차원 단체가 존재하는가?",
      "4차원 단체에는 5개의 꼭짓점이 있다. 2차원 단체는 3개의 꼭짓점으로 결정되며 모두 경계에 속한다. 따라서 개수는 \\(\\binom{5}{3}=10\\)이다."
    ],
    "en": [
      "How many 2-simplices are contained in the boundary complex of a 4-simplex?",
      "A 4-simplex has five vertices. Each 2-simplex is determined by three vertices and lies in the boundary. Hence there are \\(\\binom{5}{3}=10\\) such simplices."
    ]
  },
  "alg-top-rotman-01.ch07.q03": {
    "source": [
      "단체 사상 \\(f:K\\to L\\)이 2차원 단체 \\([a,b,c]\\)의 꼭짓점을 각각 \\(u,u,v\\)로 보낸다. 여기서 \\(u\\ne v\\)이다. 기하학적 실현에서 이 단체의 상은 무엇인가?",
      "단체 사상의 기하학적 실현은 각 단체 위에서 아핀 사상이다. 따라서 상은 서로 다른 상 꼭짓점들의 볼록껍질인 변 \\([u,v]\\)이다. 단체 사상은 단체의 차원을 감소시킬 수 있다.",
      "2차원 단체",
      "변 \\([u,v]\\)",
      "꼭짓점 \\(u\\)",
      "공집합"
    ],
    "en": [
      "A simplicial map \\(f:K\\to L\\) sends the vertices of a 2-simplex \\([a,b,c]\\) to \\(u,u,v\\), respectively, where \\(u\\ne v\\). What is the image of this simplex under the geometric realization of the map?",
      "The geometric realization of a simplicial map is affine on each simplex. Its image is therefore the convex hull of the distinct image vertices, namely the edge \\([u,v]\\). A simplicial map may decrease the dimension of a simplex.",
      "A 2-simplex",
      "The edge \\([u,v]\\)",
      "The vertex \\(u\\)",
      "The empty set"
    ]
  },
  "alg-top-rotman-01.ch07.q04": {
    "source": [
      "두 유한 단체 복합체의 기하학적 실현이 위상동형이면 두 복합체의 꼭짓점 개수도 반드시 같다.",
      "반례로 하나의 변으로 이루어진 복합체와 그 변을 중점에서 두 변으로 세분한 복합체를 생각하자. 두 기하학적 실현은 모두 닫힌 구간과 위상동형이지만 꼭짓점 개수는 각각 2개와 3개이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If the geometric realizations of two finite simplicial complexes are homeomorphic, then the complexes must have the same number of vertices.",
      "Consider a complex consisting of a single edge and its subdivision into two edges at the midpoint. Both realizations are homeomorphic to a closed interval, but they have two and three vertices, respectively.",
      "True",
      "False"
    ]
  },
  "alg-top-rotman-01.ch07.q05": {
    "source": [
      "단체 사슬 복합체에서 방향이 주어진 2차원 단체 \\([a,b,c]\\)의 경계는 무엇인가?",
      "단체 경계 연산자는 각 꼭짓점을 순서대로 제거하고 교대 부호를 부여한다. 따라서 \\(\\partial[a,b,c]=[b,c]-[a,c]+[a,b]\\)이다.",
      "\\([b,c]+[a,c]+[a,b]\\)",
      "\\([b,c]-[a,c]+[a,b]\\)",
      "\\([a,b]-[b,c]+[a,c]\\)",
      "\\([a]+[b]+[c]\\)"
    ],
    "en": [
      "What is the boundary of the oriented 2-simplex \\([a,b,c]\\) in the simplicial chain complex?",
      "The simplicial boundary operator deletes each vertex in turn with alternating signs. Hence \\(\\partial[a,b,c]=[b,c]-[a,c]+[a,b]\\).",
      "\\([b,c]+[a,c]+[a,b]\\)",
      "\\([b,c]-[a,c]+[a,b]\\)",
      "\\([a,b]-[b,c]+[a,c]\\)",
      "\\([a]+[b]+[c]\\)"
    ]
  },
  "alg-top-rotman-01.ch07.q06": {
    "source": [
      "어떤 유한 연결 2차원 단체 복합체 \\(K\\)에는 꼭짓점 8개, 변 21개, 2차원 단체 12개가 있다. 또한 \\(H_2(K;\\mathbb Z)\\cong\\mathbb Z^2\\)이다. \\(H_1(K;\\mathbb Z)\\)의 자유 부분의 랭크는 얼마인가?",
      "단체 개수로 계산한 오일러 특성은 \\(\\chi(K)=8-21+12=-1\\)이다. 연결성이 있으므로 \\(\\beta_0=1\\)이고, 가정에 의해 \\(\\beta_2=2\\)이다. 오일러-푸앵카레 공식 \\(-1=1-\\beta_1+2\\)에서 \\(\\beta_1=4\\)를 얻는다."
    ],
    "en": [
      "A finite connected 2-dimensional simplicial complex has 8 vertices, 21 edges, and 12 triangles. Suppose that \\(H_2(K;\\mathbb Z)\\cong\\mathbb Z^2\\). What is the free rank of \\(H_1(K;\\mathbb Z)\\)?",
      "The Euler characteristic is \\(\\chi(K)=8-21+12=-1\\). Connectedness gives \\(\\beta_0=1\\), and the hypothesis gives \\(\\beta_2=2\\). The Euler–Poincaré formula yields \\(-1=1-\\beta_1+2\\), so \\(\\beta_1=4\\)."
    ]
  },
  "alg-top-rotman-01.ch07.q07": {
    "source": [
      "두 개의 3차원 단체의 경계 복합체를 각각 \\(K_1,K_2\\)라 하자. 두 복합체를 하나의 공통 변과 그 두 꼭짓점을 따라 붙여 \\(K\\)를 만든다. 그 외에는 단체를 공유하지 않는다. \\((H_1(K;\\mathbb Z),H_2(K;\\mathbb Z))\\)는 무엇인가?",
      "각 경계 복합체의 실현은 2차원 구면이다. 교집합은 하나의 닫힌 변이므로 축약 가능하다. 축소 호몰로지의 Mayer–Vietoris 완전열에 의해 양의 차수에서 합집합의 호몰로지는 두 구면의 호몰로지의 직합이다. 따라서 \\(H_1(K)=0\\), \\(H_2(K)=\\mathbb Z^2\\)이다.",
      "\\((\\mathbb Z,\\mathbb Z)\\)",
      "\\((0,\\mathbb Z)\\)",
      "\\((0,\\mathbb Z^2)\\)",
      "\\((\\mathbb Z^2,0)\\)"
    ],
    "en": [
      "Let \\(K_1,K_2\\) be the boundary complexes of two 3-simplices. Form \\(K\\) by identifying a single edge and its endpoints in the two complexes, with no other simplices shared. What is \\((H_1(K;\\mathbb Z),H_2(K;\\mathbb Z))\\)?",
      "Each boundary complex realizes a 2-sphere. Their intersection is a closed edge and is therefore contractible. The reduced Mayer–Vietoris sequence identifies the positive-dimensional homology of the union with the direct sum of the homology groups of the two spheres. Thus \\(H_1(K)=0\\) and \\(H_2(K)=\\mathbb Z^2\\).",
      "\\((\\mathbb Z,\\mathbb Z)\\)",
      "\\((0,\\mathbb Z)\\)",
      "\\((0,\\mathbb Z^2)\\)",
      "\\((\\mathbb Z^2,0)\\)"
    ]
  },
  "alg-top-rotman-01.ch07.q08": {
    "source": [
      "하나의 닫힌 2차원 단체와 그 모든 면으로 이루어진 복합체를 무게중심 세분한다. 세분된 복합체의 변은 정확히 몇 개인가?",
      "무게중심 세분의 변은 원래 복합체의 공집합이 아닌 두 면 사이의 엄격한 포함관계에 대응한다. 꼭짓점과 변 사이에 6개, 꼭짓점과 2차원 단체 사이에 3개, 변과 2차원 단체 사이에 3개의 포함관계가 있다. 따라서 총 \\(6+3+3=12\\)개의 변이 생긴다."
    ],
    "en": [
      "Take the barycentric subdivision of the complex consisting of a single closed 2-simplex and all its faces. How many edges does the subdivided complex have?",
      "An edge of the barycentric subdivision corresponds to a strict inclusion between two nonempty faces of the original complex. There are six vertex-edge inclusions, three vertex-triangle inclusions, and three edge-triangle inclusions. The total is \\(6+3+3=12\\)."
    ]
  },
  "alg-top-rotman-01.ch07.q09": {
    "source": [
      "유한 단체 복합체 \\(K\\)의 기하학적 실현이 연결 닫힌 가향 2차원 다양체이다. \\(K\\)에는 꼭짓점 12개와 변 42개가 있다. 다음 중 이 다양체의 위상형으로 반드시 옳은 것은?",
      "닫힌 삼각분할 곡면에서 각 변은 정확히 두 삼각형에 속하므로 \\(3f_2=2f_1=84\\)이다. 따라서 \\(f_2=28\\)이고 \\(\\chi=12-42+28=-2\\)이다. 연결 닫힌 가향 곡면의 분류 정리에 의해 \\(\\chi=2-2g\\)이므로 \\(g=2\\)이다.",
      "2차원 구면",
      "토러스",
      "종수 2인 가향 닫힌 곡면",
      "클라인 병"
    ],
    "en": [
      "The geometric realization of a finite simplicial complex \\(K\\) is a connected closed orientable 2-manifold. The complex has 12 vertices and 42 edges. Which of the following must be its topological type?",
      "In a triangulation of a closed surface, every edge belongs to exactly two triangles. Hence \\(3f_2=2f_1=84\\), giving \\(f_2=28\\). Its Euler characteristic is \\(12-42+28=-2\\). By the classification of connected closed orientable surfaces, \\(\\chi=2-2g\\), so \\(g=2\\).",
      "The 2-sphere",
      "The torus",
      "The closed orientable surface of genus 2",
      "The Klein bottle"
    ]
  },
  "alg-top-rotman-01.ch08.q01": {
    "source": [
      "하나의 0차원 셀과 하나의 1차원 셀로 이루어진 CW 복합체에서 1차원 셀의 양 끝점을 모두 유일한 0차원 셀에 붙인다. 얻어지는 공간은 무엇인가?",
      "이 구성은 닫힌 구간의 양 끝점을 서로 동일시하는 몫공간이다. 따라서 \\([0,1]/(0\\sim1)\\cong S^1\\)이다.",
      "닫힌 구간",
      "원",
      "2차원 구면",
      "두 점으로 이루어진 이산 공간"
    ],
    "en": [
      "A CW complex consists of one 0-cell and one 1-cell, with both endpoints of the 1-cell attached to the unique 0-cell. What space is obtained?",
      "This construction identifies the two endpoints of a closed interval. Hence \\([0,1]/(0\\sim1)\\cong S^1\\).",
      "A closed interval",
      "A circle",
      "A 2-sphere",
      "A discrete space consisting of two points"
    ]
  },
  "alg-top-rotman-01.ch08.q02": {
    "source": [
      "유한 CW 복합체 \\(X\\)에는 0차원 셀 3개, 1차원 셀 5개, 2차원 셀 4개, 3차원 셀 1개가 있고 그 이상의 셀은 없다. \\(\\chi(X)\\)를 구하여라.",
      "유한 CW 복합체의 오일러 특성은 차원별 셀 개수의 교대합이다. 따라서 \\(\\chi(X)=3-5+4-1=1\\)이다."
    ],
    "en": [
      "A finite CW complex \\(X\\) has three 0-cells, five 1-cells, four 2-cells, and one 3-cell, with no higher-dimensional cells. Compute \\(\\chi(X)\\).",
      "The Euler characteristic of a finite CW complex is the alternating sum of its cell counts. Therefore \\(\\chi(X)=3-5+4-1=1\\)."
    ]
  },
  "alg-top-rotman-01.ch08.q03": {
    "source": [
      "CW 복합체 \\(X\\)의 몫공간 \\(X^2/X^1\\)의 위상형을 결정하기에 충분한 정보는? \\(X^2\\)에는 유한 개의 셀이 있고 2차원 셀이 적어도 하나 있다.",
      "1차원 골격 전체를 한 점으로 축약하면 각 2차원 셀의 경계가 한 점으로 보내진다. 따라서 각 셀은 \\(D^2/S^1\\cong S^2\\)를 만들고, 몫공간은 이 구면들의 쐐기합이다. 필요한 정보는 2차원 셀의 개수뿐이다.",
      "0차원 셀의 개수",
      "1차원 셀의 붙임사상",
      "2차원 셀의 개수",
      "모든 2차원 셀의 붙임사상이 영호모토픽인지 여부"
    ],
    "en": [
      "Let \\(X^2\\) be the 2-skeleton of a CW complex \\(X\\). Which information is sufficient to determine the homeomorphism type of \\(X^2/X^1\\)? Assume that \\(X^2\\) has finitely many cells and at least one 2-cell.",
      "Collapsing the entire 1-skeleton to a point sends the boundary of each 2-cell to that point. Each cell therefore contributes a sphere \\(D^2/S^1\\cong S^2\\), and the quotient is a wedge of these spheres. Only the number of 2-cells is needed.",
      "The number of 0-cells",
      "The attaching maps of the 1-cells",
      "The number of 2-cells",
      "Whether all the attaching maps of the 2-cells are null-homotopic"
    ]
  },
  "alg-top-rotman-01.ch08.q04": {
    "source": [
      "연결 CW 복합체에 1차원 셀이 하나도 없으면 그 공간은 단일 연결이다.",
      "셀룰러 근사 정리에 의해 0차원 셀을 기점으로 하여 그 점을 고정하면 모든 루프는 1차원 골격 안의 루프와 호모토픽이다. 1차원 셀이 없으면 이 골격은 이산적인 0차원 골격이므로 그 루프는 상수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A connected CW complex with no 1-cells is simply connected.",
      "By cellular approximation relative to the basepoint, every loop is homotopic to one in the 1-skeleton. With no 1-cells this skeleton is discrete, so that loop is constant.",
      "True",
      "False"
    ]
  },
  "alg-top-rotman-01.ch08.q05": {
    "source": [
      "CW 복합체 \\(X\\)가 하나의 0차원 셀과 세 개의 2차원 셀로만 이루어져 있다. \\(H_2(X;\\mathbb Z)\\)는 무엇인가?",
      "모든 2차원 셀의 경계는 유일한 0차원 셀에 붙는다. 셀룰러 사슬군은 \\(C_2=\\mathbb Z^3\\), \\(C_1=C_3=0\\)이다. 따라서 \\(H_2=\\ker\\partial_2/\\operatorname{im}\\partial_3=\\mathbb Z^3\\)이다.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z^3\\)"
    ],
    "en": [
      "A CW complex \\(X\\) consists of one 0-cell and three 2-cells, with no other cells. What is \\(H_2(X;\\mathbb Z)\\)?",
      "The boundary of every 2-cell is attached to the unique 0-cell. The cellular chain groups satisfy \\(C_2=\\mathbb Z^3\\) and \\(C_1=C_3=0\\). Hence \\(H_2=\\ker\\partial_2/\\operatorname{im}\\partial_3=\\mathbb Z^3\\).",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z^3\\)"
    ]
  },
  "alg-top-rotman-01.ch08.q06": {
    "source": [
      "원 \\(S^1\\)에 차수가 각각 18과 30인 두 붙임사상을 사용하여 두 개의 2차원 셀을 붙인 CW 복합체 \\(X\\)를 생각하자. \\(H_1(X;\\mathbb Z)\\)의 원소 개수를 구하여라.",
      "셀룰러 경계사상은 \\(\\partial_2:\\mathbb Z^2\\to\\mathbb Z\\), \\((a,b)\\mapsto18a+30b\\)이다. 그 상은 \\(\\gcd(18,30)\\mathbb Z=6\\mathbb Z\\)이다. 또한 \\(\\partial_1=0\\)이므로 \\(H_1(X)\\cong\\mathbb Z/6\\mathbb Z\\)이고 원소 개수는 6이다."
    ],
    "en": [
      "Form a CW complex \\(X\\) by attaching two 2-cells to a circle \\(S^1\\) using attaching maps of degrees 18 and 30. Determine the number of elements of \\(H_1(X;\\mathbb Z)\\).",
      "The cellular boundary map is \\(\\partial_2:\\mathbb Z^2\\to\\mathbb Z\\), given by \\((a,b)\\mapsto18a+30b\\). Its image is \\(\\gcd(18,30)\\mathbb Z=6\\mathbb Z\\). Since \\(\\partial_1=0\\), we have \\(H_1(X)\\cong\\mathbb Z/6\\mathbb Z\\), which has six elements."
    ]
  },
  "alg-top-rotman-01.ch08.q07": {
    "source": [
      "하나의 0차원 셀과 두 개의 1차원 셀 \\(a,b\\)를 갖는 CW 복합체에 하나의 2차원 셀을 붙인다. 다음 중 결과 공간의 기본군이 \\(\\mathbb Z^2\\)가 되는 붙임 단어는?",
      "van Kampen 정리에 의해 기본군은 \\(\\langle a,b\\mid w\\rangle\\)이다. 교환자 \\(aba^{-1}b^{-1}\\)를 관계로 부과하면 두 생성원이 가환하므로 기본군은 \\(\\mathbb Z^2\\)가 된다. 다른 보기의 관계는 각각 아벨화에서 비자명한 관계를 부과하여 아벨화의 자유 계수를 1로 감소시킨다.",
      "\\(a^2b^2\\)",
      "\\(aba^{-1}b^{-1}\\)",
      "\\(ab\\)",
      "\\(aba^{-1}b\\)"
    ],
    "en": [
      "Attach a single 2-cell to a CW complex with one 0-cell and two 1-cells \\(a,b\\). Which attaching word makes the fundamental group of the resulting space isomorphic to \\(\\mathbb Z^2\\)?",
      "By van Kampen's theorem, the fundamental group has presentation \\(\\langle a,b\\mid w\\rangle\\). Imposing the commutator relation \\(aba^{-1}b^{-1}\\) makes the two generators commute, giving \\(\\mathbb Z^2\\). Each other word imposes a nontrivial relation in the abelianization, reducing its free rank to one.",
      "\\(a^2b^2\\)",
      "\\(aba^{-1}b^{-1}\\)",
      "\\(ab\\)",
      "\\(aba^{-1}b\\)"
    ]
  },
  "alg-top-rotman-01.ch08.q08": {
    "source": [
      "하나의 1차원 셀을 가진 원 \\(X^1=S^1\\)에 차수가 각각 2와 3인 사상으로 두 2차원 셀을 붙인다. 이어서 3차원 셀 하나를 붙였을 때, 그 셀룰러 경계의 두 2차원 셀에 대한 계수가 같은 방향 선택에 대해 각각 \\(6\\)과 \\(k\\)이다. \\(k\\)를 구하여라.",
      "셀룰러 경계에서 \\(\\partial_2\\partial_3=0\\)이다. \\(\\partial_2(a,b)=2a+3b\\), \\(\\partial_3(1)=(6,k)\\)이므로 \\(12+3k=0\\)이고 \\(k=-4\\)이다."
    ],
    "en": [
      "Start with the circle \\(X^1=S^1\\) with one 1-cell, and attach two 2-cells by maps of degrees 2 and 3. Then attach one 3-cell whose cellular boundary has coefficients \\(6\\) and \\(k\\) on those same two oriented 2-cells. Find \\(k\\).",
      "Cellular boundaries satisfy \\(\\partial_2\\partial_3=0\\). Since \\(\\partial_2(a,b)=2a+3b\\) and \\(\\partial_3(1)=(6,k)\\), we get \\(12+3k=0\\), hence \\(k=-4\\)."
    ]
  },
  "alg-top-rotman-01.ch08.q09": {
    "source": [
      "연결된 2차원 CW 복합체 \\(X\\)가 하나의 0차원 셀, 하나의 1차원 셀, 두 개의 2차원 셀을 갖는다. \\(X\\)가 단일 연결이라고 가정한다. 다음 중 반드시 성립하는 것은?",
      "두 2차원 셀의 붙임사상 차수를 \\(m,n\\)이라 하면 기본군은 \\(\\mathbb Z/\\gcd(m,n)\\mathbb Z\\)이다. 단일 연결성이 있으므로 \\(\\gcd(m,n)=1\\)이고 셀룰러 경계사상 \\(\\mathbb Z^2\\to\\mathbb Z\\)는 전사이다. 그 핵은 \\(\\mathbb Z\\)와 동형이므로 \\(H_2(X)\\cong\\mathbb Z\\)이다. Hurewicz 정리로 \\(H_2(X)\\)의 생성원을 나타내는 사상 \\(S^2\\to X\\)를 선택할 수 있다. 이 사상은 모든 차수에서 호몰로지 동형을 유도한다. 두 공간이 단일 연결 CW 복합체이므로 호몰로지 Whitehead 정리에 의해 호모토피 동치이다.",
      "\\(X\\)는 축약 가능하다.",
      "\\(X\\)는 \\(S^2\\)와 호모토피 동치이다.",
      "\\(X\\)는 \\(S^2\\vee S^2\\)와 호모토피 동치이다.",
      "\\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\)이다."
    ],
    "en": [
      "A connected 2-dimensional CW complex \\(X\\) has one 0-cell, one 1-cell, and two 2-cells. Assume that \\(X\\) is simply connected. Which of the following must hold?",
      "Let \\(m,n\\) be the degrees of the two attaching maps. The fundamental group is \\(\\mathbb Z/\\gcd(m,n)\\mathbb Z\\). Simple connectedness implies \\(\\gcd(m,n)=1\\), so the cellular boundary map \\(\\mathbb Z^2\\to\\mathbb Z\\) is surjective. Its kernel is isomorphic to \\(\\mathbb Z\\), giving \\(H_2(X)\\cong\\mathbb Z\\). By the Hurewicz theorem, there is a map \\(S^2\\to X\\) representing a generator of \\(H_2(X)\\). This map induces isomorphisms on homology in every degree. Since both spaces are simply connected CW complexes, the homological Whitehead theorem implies that the map is a homotopy equivalence.",
      "\\(X\\) is contractible.",
      "\\(X\\) is homotopy equivalent to \\(S^2\\).",
      "\\(X\\) is homotopy equivalent to \\(S^2\\vee S^2\\).",
      "\\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\)."
    ]
  }
});
