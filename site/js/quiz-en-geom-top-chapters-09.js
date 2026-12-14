// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gt09.rolfsen.ch03.q01": {
    "source": [
      "\\(G=\\langle a,b\\mid aba^{-1}=b^{-1}\\rangle\\)의 아벨화는?",
      "가환화하면 관계는 \\(2b=0\\) 하나뿐이다.",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "What is the abelianization of \\(G=\\langle a,b\\mid aba^{-1}=b^{-1}\\rangle\\)?",
      "After imposing commutativity, the only relation is \\(2b=0\\).",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "gt09.rolfsen.ch03.q02": {
    "source": [
      "Wirtinger 교차점에서 위쪽 호의 생성원을 \\(x\\), 두 아래쪽 호의 생성원을 \\(y,z\\)라 하자. 두 가능한 켤레 부호를 허용할 때, 다음 중 나타날 수 있는 관계는?",
      "두 아래쪽 생성원 사이의 관계는 \\(z=x^\\varepsilon yx^{-\\varepsilon}\\)이며, 부호 \\(\\varepsilon\\in\\{1,-1\\}\\)는 교차점의 관례에 따른다.",
      "\\(z=xy\\)",
      "\\(z=x^2\\)",
      "\\(z=xyx^{-1}\\)",
      "\\(z=1\\)"
    ],
    "en": [
      "At a Wirtinger crossing let \\(x\\) be the over-arc generator and \\(y,z\\) the generators of the two under-arcs. Allowing both conjugation signs, which relation can occur?",
      "The two under-arc generators satisfy \\(z=x^\\varepsilon yx^{-\\varepsilon}\\), where \\(\\varepsilon\\in\\{1,-1\\}\\) is determined by the crossing convention.",
      "\\(z=xy\\)",
      "\\(z=x^2\\)",
      "\\(z=xyx^{-1}\\)",
      "\\(z=1\\)"
    ]
  },
  "gt09.rolfsen.ch03.q03": {
    "source": [
      "세 성분 링크의 \\(S^3\\) 안 여공간의 첫 정수 호몰로지의 계수(rank)는?",
      "Alexander 쌍대성으로 각 성분의 자오선이 자유 생성원 하나를 준다."
    ],
    "en": [
      "What is the rank of the first integral homology of the complement of a three-component link in \\(S^3\\)? Enter an integer.",
      "By Alexander duality, each component contributes one free meridian generator."
    ]
  },
  "gt09.rolfsen.ch03.q04": {
    "source": [
      "\\(\\langle x,y\\mid x^2=y^5\\rangle\\)에서 아벨화의 동형사상을 \\([y]\\mapsto 2\\)로 정규화한다. \\([x^{-3}y^4]\\)의 정수 상은?",
      "관계로 \\([x]\\mapsto5\\)이므로 \\(-15+8=-7\\)이다."
    ],
    "en": [
      "For \\(\\langle x,y\\mid x^2=y^5\\rangle\\), normalize the abelianization isomorphism by \\([y]\\mapsto 2\\). What integer is the image of \\([x^{-3}y^4]\\)?",
      "The relation forces \\([x]\\mapsto5\\), giving \\(-15+8=-7\\)."
    ]
  },
  "gt09.rolfsen.ch03.q05": {
    "source": [
      "매듭군의 아벨화가 무한 순환군이라는 사실만으로 매듭군 자체가 가환임을 결론낼 수 있다.",
      "세잎매듭군은 비가환이지만 아벨화는 무한 순환군이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The fact that a knot group has infinite cyclic abelianization alone implies that the group is abelian.",
      "The trefoil group is nonabelian but has infinite cyclic abelianization.",
      "True",
      "False"
    ]
  },
  "gt09.rolfsen.ch03.q06": {
    "source": [
      "\\(G=\\langle x,y\\mid x^2=y^3\\rangle\\)에서 \\(h=x^2\\)라 하자. 어느 설명이 옳은가?",
      "\\(h=y^3\\)이므로 두 생성원과 가환한다. 몫은 \\(C_2*C_3\\)이고 아벨화에서 \\(h\\)의 상은 6이므로 무한 위수이다.",
      "중심에 없고 유한 위수이다",
      "중심에 있고 몫은 가환이다",
      "중심에 있고 위수 6이다",
      "중심에 있고 무한 위수이며 몫은 \\(C_2*C_3\\)이다"
    ],
    "en": [
      "Let \\(h=x^2\\) in \\(G=\\langle x,y\\mid x^2=y^3\\rangle\\). Which statement is correct?",
      "Since \\(h=y^3\\), it commutes with both generators. The quotient is \\(C_2*C_3\\), and its image in the abelianization is 6, so it has infinite order.",
      "It is noncentral and has finite order",
      "It is central and the quotient is abelian",
      "It is central and has order 6",
      "It is central, has infinite order, and the quotient is \\(C_2*C_3\\)"
    ]
  },
  "gt09.rolfsen.ch03.q07": {
    "source": [
      "두 매듭 외부공간을 자오선 환대를 따라 붙여 연결합 외부공간을 만든다. 각 자오선이 무한 위수일 때 옳은 것은?",
      "van Kampen 정리와 amalgamated free product의 정규형 정리에 의해 각 인자군은 단사로 들어가며 자오선이 동일시된다.",
      "각 인자군은 단사로 들어가고 자오선이 동일시된다",
      "두 인자군의 직접곱이다",
      "두 자오선이 모두 자명해진다",
      "각 인자군의 교환자 부분군이 사라진다"
    ],
    "en": [
      "Two knot exteriors are glued along meridional annuli to form a connected-sum exterior. If each meridian has infinite order, which statement holds?",
      "Van Kampen and the normal form theorem for amalgamated free products give injective factor maps and identify the meridians.",
      "Both factor groups embed and the meridians are identified",
      "It is the direct product of the factors",
      "Both meridians become trivial",
      "The commutator subgroup of each factor vanishes"
    ]
  },
  "gt09.rolfsen.ch03.q08": {
    "source": [
      "방향이 주어진 두 성분 링크 \\(K_1\\cup K_2\\)의 연결수가 \\(-2\\)이다. 외부공간을 \\(X\\), \\(K_1\\) 주위 경계 원환면을 \\(T_1\\)이라 하자. 양의 자오선 기저 \\((m_1,m_2)\\)로 \\(H_1(X;\\mathbb Z)\\)를 나타낼 때, 포함 사상 \\(H_1(T_1;\\mathbb Z)\\to H_1(X;\\mathbb Z)\\)의 상은?",
      "\\(T_1\\)의 자오선은 \\(m_1\\)으로 간다. 선호 경도는 \\(K_1\\)과의 연결수가 \\(0\\)이고 \\(K_2\\)와의 연결수가 \\(-2\\)이므로 \\(-2m_2\\)로 간다. 따라서 상의 두 번째 좌표는 짝수이고 첫 번째 좌표에는 제한이 없다.",
      "\\(\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus2\\mathbb Z\\)",
      "\\(2\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus0\\)"
    ],
    "en": [
      "An oriented two-component link \\(K_1\\cup K_2\\) has linking number \\(-2\\). Write \\(X\\) for its exterior and \\(T_1\\) for the boundary torus around \\(K_1\\). In the positive meridian basis \\((m_1,m_2)\\) of \\(H_1(X;\\mathbb Z)\\), what is the image of the inclusion map \\(H_1(T_1;\\mathbb Z)\\to H_1(X;\\mathbb Z)\\)?",
      "The meridian of \\(T_1\\) maps to \\(m_1\\). The preferred longitude has linking numbers \\(0\\) with \\(K_1\\) and \\(-2\\) with \\(K_2\\), so it maps to \\(-2m_2\\). Thus the second coordinate is even and the first is unrestricted.",
      "\\(\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus2\\mathbb Z\\)",
      "\\(2\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus0\\)"
    ]
  },
  "gt09.rolfsen.ch03.q09": {
    "source": [
      "\\(G=\\langle a,b\\mid a^4=b^6,\\ a^2b^2=1\\rangle\\)의 아벨화의 원소 수는? 답은 정수로 입력하라.",
      "관계 행렬의 행은 \\((4,-6),(2,2)\\)이다. 행렬식 절댓값은 \\(20\\)이며 격자의 지수와 같다."
    ],
    "en": [
      "How many elements does the abelianization of \\(G=\\langle a,b\\mid a^4=b^6,\\ a^2b^2=1\\rangle\\) have? Enter an integer.",
      "The relation matrix has rows \\((4,-6),(2,2)\\). The absolute determinant is \\(20\\), equal to the lattice index."
    ]
  },
  "gt09.rolfsen.ch04.q01": {
    "source": [
      "닫힌 PL 3차원 다양체의 조합적 삼각분할에서 꼭짓점의 링크는?",
      "내부 꼭짓점의 별은 3차원 공의 원뿔 구조를 가지므로 링크는 2차원 구면이다.",
      "원",
      "원환면",
      "2차원 구면",
      "2차원 원판"
    ],
    "en": [
      "What is the link of a vertex in a combinatorial triangulation of a closed PL 3-manifold?",
      "The star of an interior vertex is a PL 3-ball given by a cone on a PL 2-sphere.",
      "Circle",
      "Torus",
      "2-sphere",
      "2-disk"
    ]
  },
  "gt09.rolfsen.ch04.q02": {
    "source": [
      "방향 가능한 PL 3차원 다양체 내부의 PL 매장 원의 정칙근방은 무엇과 PL 동형인가?",
      "정칙근방은 원 위의 원판 다발이며 방향 가능성으로 비틀림이 없어 solid torus이다.",
      "속이 찬 원환면",
      "3차원 공",
      "구면과 구간의 곱",
      "속이 찬 Klein 병"
    ],
    "en": [
      "What is a regular neighborhood of a PL embedded circle in the interior of an orientable PL 3-manifold PL homeomorphic to?",
      "The neighborhood is a disk bundle over the circle; orientability makes it trivial, giving a solid torus.",
      "Solid torus",
      "3-ball",
      "Product of a sphere and an interval",
      "Solid Klein bottle"
    ]
  },
  "gt09.rolfsen.ch04.q03": {
    "source": [
      "연결 그래프가 꼭짓점 7개와 변 11개를 가진다. 방향 가능한 PL 3차원 다양체 내부에 매장된 이 그래프의 정칙근방 경계의 종수는? 답은 정수로 입력하라.",
      "정칙근방은 핸들체이며 종수는 그래프의 첫 Betti 수인 \\(11-7+1=5\\)이다."
    ],
    "en": [
      "A connected graph has 7 vertices and 11 edges. What is the genus of the boundary of its regular neighborhood when embedded in the interior of an orientable PL 3-manifold? Enter an integer.",
      "The neighborhood is a handlebody of genus equal to the first Betti number of the graph, \\(11-7+1=5\\)."
    ]
  },
  "gt09.rolfsen.ch04.q04": {
    "source": [
      "닫힌 PL 3차원 다양체의 삼각분할에 꼭짓점 9개, 변 35개, 사면체 26개가 있다. 삼각형 면의 수는? 답은 정수로 입력하라.",
      "각 사면체는 면 4개, 각 면은 사면체 2개에 접하므로 \\(4\\cdot26/2=52\\)이다."
    ],
    "en": [
      "A triangulation of a closed PL 3-manifold has 9 vertices, 35 edges, and 26 tetrahedra. How many triangular faces are there? Enter an integer.",
      "Each tetrahedron has four faces and each face belongs to two tetrahedra, so \\(4\\cdot26/2=52\\)."
    ]
  },
  "gt09.rolfsen.ch04.q05": {
    "source": [
      "경계가 있는 조합적 PL \\(3\\)-차원 다양체에서, 경계에 놓인 변의 링크는 PL 원과 동형이다.",
      "경계에 놓인 \\(1\\)-단체의 링크는 차원 \\(3-1-1=1\\)인 PL 공, 즉 닫힌 구간이다. 원은 내부 변의 링크이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a combinatorial PL \\(3\\)-manifold with boundary, the link of an edge lying in the boundary is PL homeomorphic to a circle.",
      "The link of a boundary \\(1\\)-simplex is a PL ball of dimension \\(3-1-1=1\\), namely a closed interval. A circle is the link of an interior edge.",
      "True",
      "False"
    ]
  },
  "gt09.rolfsen.ch04.q06": {
    "source": [
      "원환면 \\(T^2\\)의 PL 현수 \\(\\Sigma T^2\\)를 생각하자. 어느 설명이 옳은가?",
      "두 원뿔의 교집합에 해당하는 적절한 열린 근방은 연결이므로 van Kampen으로 단순연결이다. 그러나 현수 꼭짓점의 링크는 원환면이므로 다양체가 아니다.",
      "기본군이 무한 순환군인 닫힌 다양체이다",
      "단순연결이지만 3차원 PL 다양체가 아니다",
      "닫힌 PL 3차원 다양체이며 3차원 구면이다",
      "경계가 원환면인 PL 다양체이다"
    ],
    "en": [
      "Consider the PL suspension \\(\\Sigma T^2\\) of the torus. Which statement is correct?",
      "Van Kampen applied to open neighborhoods of the two cones with connected intersection gives simple connectivity. But each suspension vertex has torus link, so the space is not a manifold.",
      "It is a closed manifold with infinite cyclic fundamental group",
      "It is simply connected but not a PL 3-manifold",
      "It is a closed PL 3-manifold homeomorphic to the 3-sphere",
      "It is a PL manifold with torus boundary"
    ]
  },
  "gt09.rolfsen.ch04.q07": {
    "source": [
      "표준 PL 종수 \\(3\\) 핸들체를 단일 \\(0\\)-핸들과 세 개의 \\(1\\)-핸들로 나타낸다. 한 \\(1\\)-핸들의 중앙 단면 원판을 따라 자르고, 나머지 두 \\(1\\)-핸들에 대해서는 아무것도 하지 않는다. 결과의 경계와 기본군은?",
      "중앙 단면 원판의 양쪽이 잘린 공간의 경계에 생긴다. 잘린 핸들의 두 절반은 각각 한 원판을 따라 \\(0\\)-핸들에 붙은 공이므로 \\(0\\)-핸들에 흡수할 수 있다. 따라서 남은 공간은 종수 \\(2\\) 핸들체이고 기본군은 \\(F_2\\)이다.",
      "원환면, \\(\\mathbb Z^2\\)",
      "구면, 자명군",
      "종수 3의 곡면, \\(F_3\\)",
      "종수 2의 곡면, \\(F_2\\)"
    ],
    "en": [
      "Present the standard PL genus-\\(3\\) handlebody as one \\(0\\)-handle and three \\(1\\)-handles. Cut along the middle cross-sectional disk of one \\(1\\)-handle, leaving the other two handles untouched. What are the boundary and fundamental group of the cut-open manifold?",
      "The two sides of the middle disk become boundary disks. Each half of the cut handle is a ball attached to the \\(0\\)-handle along one disk, so it can be absorbed into the \\(0\\)-handle. The remaining space is a genus-\\(2\\) handlebody with fundamental group \\(F_2\\).",
      "Torus, \\(\\mathbb Z^2\\)",
      "Sphere, trivial group",
      "Genus-3 surface, \\(F_3\\)",
      "Genus-2 surface, \\(F_2\\)"
    ]
  },
  "gt09.rolfsen.ch04.q08": {
    "source": [
      "세잎매듭과 자명매듭의 정칙근방을 각각 3차원 구면 안에서 취한다. 어느 설명이 옳은가?",
      "두 근방은 모두 속이 찬 원환면이다. 그러나 외부공간의 기본군은 각각 비가환군과 무한 순환군이므로 주변 PL 동형은 없다.",
      "근방 자체가 서로 PL 동형이 아니다",
      "외부공간은 모두 속이 찬 원환면이다",
      "근방 자체는 PL 동형이지만 주변 PL 동형은 없다",
      "외부공간의 첫 호몰로지가 서로 다르다"
    ],
    "en": [
      "Take regular neighborhoods of a trefoil and an unknot in the 3-sphere. Which statement is correct?",
      "Both neighborhoods are solid tori, but their exterior groups are respectively nonabelian and infinite cyclic, ruling out an ambient PL homeomorphism.",
      "The neighborhoods are not PL homeomorphic",
      "Both exteriors are solid tori",
      "The neighborhoods are PL homeomorphic but not ambiently PL homeomorphic",
      "The exteriors have different first homology groups"
    ]
  },
  "gt09.rolfsen.ch04.q09": {
    "source": [
      "콤팩트 연결 방향 가능 PL 3차원 다양체 \\(M\\)의 경계는 종수 2와 3인 두 닫힌 곡면의 서로소 합이다. \\(b_1(M)=7\\)일 때 유리수 계수 \\(b_2(M)\\)는? 답은 정수로 입력하라.",
      "두 배 공간의 Euler 특성이 0이므로 \\(2\\chi(M)=\\chi(\\partial M)=-6\\). 경계가 비어 있지 않아 \\(b_3=0\\)이고 \\(1-7+b_2=-3\\)이므로 3이다."
    ],
    "en": [
      "A compact connected orientable PL 3-manifold \\(M\\) has boundary consisting of two disjoint closed surfaces of genera 2 and 3. If \\(b_1(M)=7\\), what is \\(b_2(M)\\) over the rationals? Enter an integer.",
      "The double has Euler characteristic zero, so \\(2\\chi(M)=\\chi(\\partial M)=-6\\). Nonempty boundary gives \\(b_3=0\\), hence \\(1-7+b_2=-3\\), yielding 3."
    ]
  }
});
