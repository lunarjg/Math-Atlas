// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at11.massey.ch01.q01": {
    "source": [
      "두 닫힌 원판에서 각각 경계의 한 점을 골라 그 두 점만 동일시한다. 동일시된 점은 어떤 점인가?",
      "동일시된 점의 작은 근방은 두 반원판을 그 점에서만 붙인 모양이다. 그 안의 어떤 열린 근방도 양쪽 원판을 만나므로 그 점을 빼면 연결이 끊긴다. 원판이나 반원판의 해당 점을 뺀 근방은 연결이므로 2차원 다양체의 점이 아니다.",
      "곡면의 내부점",
      "곡면의 경계점",
      "곡면의 점이 아님",
      "고립점"
    ],
    "en": [
      "Identify one boundary point of each of two closed disks, with no other identifications. What kind of point is the resulting identified point?",
      "A small neighborhood consists of two half-disks joined only at that point. Every open neighborhood inside it meets both disks, so removing the point disconnects it. A punctured disk or half-disk neighborhood is connected, hence this is not a surface-manifold point.",
      "An interior point of a surface",
      "A boundary point of a surface",
      "Not a surface-manifold point",
      "An isolated point"
    ]
  },
  "at11.massey.ch01.q02": {
    "source": [
      "뫼비우스 띠의 중심 원을 따라 한 바퀴 이동할 때 국소 방향은 어떻게 되는가?",
      "띠의 끝을 붙이는 반사가 횡방향을 뒤집으므로 국소 방향이 반전된다.",
      "보존된다",
      "반전된다",
      "두 방향 모두 사라진다",
      "경계에서만 정의된다"
    ],
    "en": [
      "What happens to a local orientation after transport once around the core circle of a Möbius band?",
      "The reflection used to identify the ends reverses the transverse direction and hence the local orientation.",
      "Preserved",
      "Reversed",
      "Both orientations disappear",
      "Defined only on the boundary"
    ]
  },
  "at11.massey.ch01.q03": {
    "source": [
      "구면에서 서로소인 두 닫힌 원판의 내부를 제거한다. 남은 두 경계 원에 원통의 양 끝을 하나씩 붙인다. 결과가 가향이라고 할 때, 얻는 곡면은?",
      "구면의 남은 부분도 원통이다. 두 원통을 모든 경계에서 붙이면 닫힌 연결 곡면이며 오일러 지표는 0이다. 가향인 경우 토러스이다.",
      "구면",
      "클라인 병",
      "토러스",
      "사영평면"
    ],
    "en": [
      "Remove the interiors of two disjoint closed disks from a sphere, then glue the ends of a cylinder to the two remaining boundary circles. If the result is orientable, which surface is it?",
      "The remaining part of the sphere is itself a cylinder. Joining both cylinders along their boundaries gives a closed connected surface of Euler characteristic zero. In the orientable case this is a torus.",
      "Sphere",
      "Klein bottle",
      "Torus",
      "Projective plane"
    ]
  },
  "at11.massey.ch01.q04": {
    "source": [
      "세 경계 원을 가진 연결 콤팩트 곡면의 경계 원 중 두 개를 각각 닫힌 원판으로 막는다. 결과의 경계 성분 수를 정수로 입력하시오.",
      "붙인 두 경계 원은 각각 원판으로 메워져 내부가 되고, 붙이지 않은 세 번째 경계 원만 경계에 남는다."
    ],
    "en": [
      "Cap exactly two boundary circles of a connected compact surface with three boundary circles by gluing on closed disks. Enter the resulting number of boundary components as an integer.",
      "The two capped circles become interior seams, and the third circle remains the entire boundary."
    ]
  },
  "at11.massey.ch01.q05": {
    "source": [
      "닫힌 연결 곡면에서 매장된 분리 원 하나를 따라 자른다. 결과의 연결 성분 수를 정수로 입력하시오.",
      "분리 원의 두 쪽은 서로 다른 보완 성분에 있다. 원에서 떨어진 보완 성분은 없으므로 이 두 쪽이 정확히 두 성분을 준다."
    ],
    "en": [
      "Cut a closed connected surface along one embedded separating circle. Enter the resulting number of connected components as an integer.",
      "The two sides of a separating circle lie in distinct complementary components. Every component meets one of the sides in a punctured collar, so there are exactly two."
    ]
  },
  "at11.massey.ch01.q06": {
    "source": [
      "닫힌 비가향 연결 곡면의 방향 이중덮개에 대한 설명 중 옳은 것은?",
      "방향 반전 루프가 두 국소 방향을 교환하므로 덮개는 연결이다. 덮개 위에서는 선택된 국소 방향이 전역 방향을 준다.",
      "항상 비연결이다",
      "연결이고 가향하다",
      "연결이고 비가향하다",
      "항상 경계가 있다"
    ],
    "en": [
      "Which statement about the orientation double cover of a closed connected nonorientable surface is correct?",
      "An orientation-reversing loop exchanges the two local orientations, making the cover connected. The chosen local orientations define a global orientation upstairs.",
      "Always disconnected",
      "Connected and orientable",
      "Connected and nonorientable",
      "Always has boundary"
    ]
  },
  "at11.massey.ch01.q07": {
    "source": [
      "닫힌 가향 연결 곡면에서 서로소인 두 원을 자른 결과가 연결이라고 하자. 두 원은 각각 양면이다. 네 경계를 모두 원판으로 막으면 원래 곡면과 비교하여 무엇이 성립하는가?",
      "자르기는 오일러 지표를 보존하고 네 원판은 지표를 4 증가시킨다. 가향성과 연결성이 유지되므로 손잡이 두 개가 제거된다.",
      "손잡이 하나 감소",
      "손잡이 두 개 감소",
      "손잡이 두 개 증가",
      "비가향해짐"
    ],
    "en": [
      "Cut a closed connected orientable surface along two disjoint two-sided circles, and suppose the cut surface is connected. Cap all four boundary circles. How does the resulting surface compare with the original?",
      "Cutting preserves Euler characteristic, and the four caps increase it by four. Connectedness and orientability are preserved, so two handles are removed.",
      "One fewer handle",
      "Two fewer handles",
      "Two more handles",
      "Becomes nonorientable"
    ]
  },
  "at11.massey.ch01.q08": {
    "source": [
      "세 경계 원을 가진 연결 곡면의 3겹 덮개가 있다. 세 경계 원을 따라 한 바퀴 돌 때 각 섬유의 세 점에 유도되는 모노드로미 순열은 각각 전치, 3-순환, 전치이다. 덮개 곡면의 경계 성분 수를 정수로 입력하시오.",
      "경계 원 위 덮개의 연결 성분은 모노드로미 순열의 순환과 일대일로 대응한다. 전치는 고정점까지 합쳐 두 순환, 3-순환은 한 순환을 주므로 합은 5이다."
    ],
    "en": [
      "A connected surface has three boundary circles and a three-sheeted covering surface. The monodromy permutations of the three sheets around its respective boundary circles are a transposition, a 3-cycle, and a transposition. Enter the number of boundary components of the covering surface as an integer.",
      "The components over each circle are the cycles of its monodromy, including fixed points. Each transposition contributes two cycles and the 3-cycle contributes one, giving five components."
    ]
  },
  "at11.massey.ch01.q09": {
    "source": [
      "비가향한 연결 곡면에서 매장된 모든 양면 원은 분리 원이다.",
      "클라인 병을 원의 반사를 붙임 사상으로 하는 사상 토러스로 나타내면, 섬유 원은 양면이다. 하지만 이 원을 따라 잘라도 연결된 원통이 남는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every embedded two-sided circle in a connected nonorientable surface is separating.",
      "In the Klein bottle viewed as the mapping torus of a circle reflection, a fiber circle is two-sided, but cutting along it leaves a connected cylinder.",
      "True",
      "False"
    ]
  },
  "at11.massey.ch15.q01": {
    "source": [
      "계수환이 \\(\\mathbb F_2\\)일 때 \\(\\mathbb RP^4\\)의 차수 1 생성원 \\(x\\)에 대해 다음 중 영인 것은?",
      "코호몰로지 환은 \\(\\mathbb F_2[x]/(x^5)\\)이다.",
      "\\(x\\)",
      "\\(x^2\\)",
      "\\(x^4\\)",
      "\\(x^5\\)"
    ],
    "en": [
      "Over \\(\\mathbb F_2\\), which of the following is zero for the degree-one generator \\(x\\) of \\(\\mathbb RP^4\\)?",
      "The cohomology ring is \\(\\mathbb F_2[x]/(x^5)\\).",
      "\\(x\\)",
      "\\(x^2\\)",
      "\\(x^4\\)",
      "\\(x^5\\)"
    ]
  },
  "at11.massey.ch15.q02": {
    "source": [
      "\\(\\mathbb CP^3\\)의 정수 코호몰로지에서 표준 차수 2 생성원 \\(u\\)의 제곱은 어느 군의 생성원인가?",
      "컵곱은 차수를 더하며 \\(u^2\\)는 차수 4의 생성원이다.",
      "\\(H^2\\)",
      "\\(H^3\\)",
      "\\(H^4\\)",
      "\\(H^6\\)"
    ],
    "en": [
      "In the integral cohomology of \\(\\mathbb CP^3\\), which group is generated by the square of the standard degree-two generator \\(u\\)?",
      "Cup products add degrees, and \\(u^2\\) generates degree four.",
      "\\(H^2\\)",
      "\\(H^3\\)",
      "\\(H^4\\)",
      "\\(H^6\\)"
    ]
  },
  "at11.massey.ch15.q03": {
    "source": [
      "\\(\\mathbb RP^3\\)에서 정수 계수와 \\(\\mathbb F_2\\) 계수의 차수 1 코호몰로지를 비교하면?",
      "\\(H_0=\\mathbb Z\\)이므로 1차 보편계수정리의 Ext 항이 0이다. 따라서 1차 코호몰로지는 \\(\\operatorname{Hom}(\\mathbb Z/2,A)\\)로, \\(A=\\mathbb Z\\)일 때는 0이고 \\(A=\\mathbb F_2\\)일 때는 0이 아니다.",
      "둘 다 영",
      "정수만 비영",
      "\\(\\mathbb F_2\\) 계수만 비영",
      "둘 다 비영"
    ],
    "en": [
      "How do degree-one cohomology groups of \\(\\mathbb RP^3\\) compare over the integers and over \\(\\mathbb F_2\\)?",
      "Since \\(H_0=\\mathbb Z\\), the degree-one universal coefficient Ext term vanishes. Thus degree one is \\(\\operatorname{Hom}(\\mathbb Z/2,A)\\), which is zero for \\(A=\\mathbb Z\\) and nonzero for \\(A=\\mathbb F_2\\).",
      "Both zero",
      "Only integral is nonzero",
      "Only mod-two is nonzero",
      "Both nonzero"
    ]
  },
  "at11.massey.ch15.q04": {
    "source": [
      "표준 포함 \\(\\iota:\\mathbb CP^2\\hookrightarrow\\mathbb CP^5\\)를 생각하자. \\(\\mathbb CP^5\\)의 정수 코호몰로지의 표준 2차 생성원을 \\(u\\)라 할 때, \\(\\iota^*(u^k)\\ne0\\)인 양의 정수 \\(k\\)의 개수를 입력하시오.",
      "표준 포함은 2차 생성원을 \\(\\mathbb CP^2\\)의 2차 생성원 \\(v\\)로 보낸다. 이 환은 \\(\\mathbb Z[v]/(v^3)\\)이므로 \\(k=1,2\\)만 해당한다."
    ],
    "en": [
      "Consider the standard inclusion \\(\\iota:\\mathbb CP^2\\hookrightarrow\\mathbb CP^5\\). For the standard integral degree-two generator \\(u\\) of \\(\\mathbb CP^5\\), enter the number of positive integers \\(k\\) with \\(\\iota^*(u^k)\\ne0\\).",
      "The pullback takes \\(u\\) to the degree-two generator \\(v\\) of \\(\\mathbb CP^2\\). The ring \\(\\mathbb Z[v]/(v^3)\\) is nonzero on the powers with \\(k=1,2\\) only."
    ]
  },
  "at11.massey.ch15.q05": {
    "source": [
      "\\(\\mathbb F_2\\) 계수로 \\(\\mathbb RP^4\\times\\mathbb RP^5\\)의 4차 코호몰로지 차원을 정수로 입력하시오.",
      "Künneth 정리에 의해 4차 성분의 기저는 \\(a^ib^{4-i}\\)이다. \\(i=0,1,2,3,4\\) 모두 각 사영공간의 절단 차수에 걸리지 않으므로 차원은 5이다."
    ],
    "en": [
      "Enter the dimension of \\(H^4(\\mathbb RP^4\\times\\mathbb RP^5;\\mathbb F_2)\\) as an integer.",
      "By Künneth the degree-four basis consists of \\(a^ib^{4-i}\\). For each \\(i=0,1,2,3,4\\), neither power exceeds the corresponding projective dimension, so the dimension is five."
    ]
  },
  "at11.massey.ch15.q06": {
    "source": [
      "연속사상 \\(f:\\mathbb RP^5\\to\\mathbb RP^2\\)의 \\(\\mathbb F_2\\) 계수의 1차 유도사상은?",
      "표적 생성원 \\(y\\)는 \\(y^3=0\\)이다. 이를 비영 생성원 \\(x\\)로 보내면 \\(x^3\\ne0\\)이므로 곱의 자연성에 모순이다.",
      "반드시 영",
      "반드시 동형",
      "항상 단사이나 전사가 아님",
      "항상 전사이나 단사가 아님"
    ],
    "en": [
      "What is the induced map in degree-one mod-two cohomology for a continuous map \\(f:\\mathbb RP^5\\to\\mathbb RP^2\\)?",
      "The target generator satisfies \\(y^3=0\\). Sending it to the nonzero generator \\(x\\) contradicts naturality of cup products because \\(x^3\\ne0\\).",
      "Necessarily zero",
      "Necessarily an isomorphism",
      "Always injective but not surjective",
      "Always surjective but not injective"
    ]
  },
  "at11.massey.ch15.q07": {
    "source": [
      "연속사상 \\(f:\\mathbb CP^2\\to\\mathbb CP^2\\)가 표준 방향에 대해 차수 \\(9\\)를 갖는다. 정수 코호몰로지의 표준 2차 생성원 \\(u\\)에 대해 \\(f^*(u)=mu\\)라 할 때, 가능한 정수 \\(m\\)의 집합은?",
      "최고차 생성원 \\(u^2\\)의 당김을 비교하면 \\(m^2=9\\)이다. 좌표별 세제곱 사상은 좌표 사영직선에서 차수 3이므로 \\(m=3\\)을 실현한다. 복소켤레는 그 직선의 방향을 뒤집어 \\(u\\)에 \\(-1\\)을 곱하므로 합성으로 \\(m=-3\\)도 실현된다.",
      "\\(\\{-3,3\\}\\)",
      "\\(\\{3\\}\\)",
      "\\(\\{-9,9\\}\\)",
      "\\(\\{9\\}\\)"
    ],
    "en": [
      "A continuous map \\(f:\\mathbb CP^2\\to\\mathbb CP^2\\) has degree \\(9\\) for the standard orientation. If \\(f^*(u)=mu\\) for the standard integral degree-two generator \\(u\\), what is the set of possible integers \\(m\\)?",
      "Comparing the pullback of the top generator \\(u^2\\) gives \\(m^2=9\\). Cubing the homogeneous coordinates restricts to a degree-three map on a coordinate projective line and realizes \\(m=3\\). Complex conjugation reverses that line’s orientation and sends \\(u\\) to \\(-u\\), so composition realizes \\(m=-3\\) as well.",
      "\\(\\{-3,3\\}\\)",
      "\\(\\{3\\}\\)",
      "\\(\\{-9,9\\}\\)",
      "\\(\\{9\\}\\)"
    ]
  },
  "at11.massey.ch15.q08": {
    "source": [
      "\\(\\mathbb RP^3\\times\\mathbb RP^3\\)에서 \\(\\mathbb F_2\\) 계수의 1차 생성원들의 당김을 \\(a,b\\)라 하자. \\((a+b)^k\\ne0\\)인 최대 비음수 정수 \\(k\\)는?",
      "Künneth 환은 \\(\\mathbb F_2[a,b]/(a^4,b^4)\\)이다. 세제곱에는 비영 단항식이 남지만 특성 2에서 네제곱은 \\(a^4+b^4=0\\)이다."
    ],
    "en": [
      "In \\(\\mathbb RP^3\\times\\mathbb RP^3\\), let \\(a,b\\) be the pullbacks of the mod-two degree-one generators. What is the largest nonnegative integer \\(k\\) with \\((a+b)^k\\ne0\\)?",
      "The Künneth ring is \\(\\mathbb F_2[a,b]/(a^4,b^4)\\). The cube has nonzero monomials, but in characteristic two the fourth power is \\(a^4+b^4=0\\)."
    ]
  },
  "at11.massey.ch15.q09": {
    "source": [
      "\\(\\mathbb RP^2\\)와 \\(S^1\\vee S^2\\)는 계수 \\(\\mathbb F_2\\)의 등급 코호몰로지 벡터공간이 동형이므로 코호몰로지 환도 동형이다.",
      "사영평면의 차수 1 생성원은 제곱이 비영이지만 쐐기합의 차수 1 생성원은 원에서 당겨오므로 제곱이 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The graded mod-two cohomology vector spaces of \\(\\mathbb RP^2\\) and \\(S^1\\vee S^2\\) are isomorphic, so their cohomology rings are also isomorphic.",
      "The projective-plane generator has nonzero square, whereas the degree-one generator of the wedge is pulled back from the circle and squares to zero.",
      "True",
      "False"
    ]
  }
});
