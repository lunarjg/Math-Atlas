// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gt03.hempel.ch03.q01": {
    "source": [
      "닫힌 연결 가향 3차원 다양체 \\(M\\)이 \\(S^3\\)와 위상동형이 아니라고 하자. \\(M\\#S^3\\)는 무엇과 위상동형인가?",
      "구면에서 열린 공을 제거하면 닫힌 공이 남으므로 제거한 공을 다시 붙이는 것과 같다.",
      "\\(M\\)",
      "\\(M\\sqcup S^3\\)",
      "\\(S^3\\)",
      "점 \\(p\\in M\\)에 대해 \\(M\\setminus\\{p\\}\\)"
    ],
    "en": [
      "Let \\(M\\) be a closed connected orientable 3-manifold not homeomorphic to \\(S^3\\). What is \\(M\\#S^3\\) homeomorphic to?",
      "Removing an open ball from the sphere leaves a closed ball, so the operation simply replaces the removed ball.",
      "\\(M\\)",
      "\\(M\\sqcup S^3\\)",
      "\\(S^3\\)",
      "\\(M\\setminus\\{p\\}\\) for a point \\(p\\in M\\)"
    ]
  },
  "gt03.hempel.ch03.q02": {
    "source": [
      "닫힌 가향 3차원 다양체 \\(M=\\#_{i=1}^{4}(S^2\\times S^1)\\)의 첫째 Betti 수는? 답은 정수로 입력하라.",
      "연결합의 첫째 호몰로지는 직합이며 각 인자의 계수는 1이다."
    ],
    "en": [
      "What is the first Betti number of the closed orientable 3-manifold \\(M=\\#_{i=1}^{4}(S^2\\times S^1)\\)? Enter an integer.",
      "First homology of a connected sum is the direct sum, and each summand has rank one."
    ]
  },
  "gt03.hempel.ch03.q03": {
    "source": [
      "연결 가향 3차원 다양체 내부의 매끄러운 비분리 매장 2-구면에 대해 반드시 성립하는 것은?",
      "매장된 공의 경계는 내부와 외부를 분리한다.",
      "항상 공을 경계짓는다",
      "항상 경계 성분이다",
      "공을 경계짓지 않는다",
      "다양체가 단일연결이다"
    ],
    "en": [
      "What must hold for a smooth nonseparating embedded 2-sphere in the interior of a connected orientable 3-manifold?",
      "The boundary of an embedded ball separates its interior from its exterior.",
      "It always bounds a ball",
      "It is always a boundary component",
      "It does not bound a ball",
      "The manifold is simply connected"
    ]
  },
  "gt03.hempel.ch03.q04": {
    "source": [
      "두 닫힌 연결 가향 3차원 다양체의 기본군이 각각 \\(C_2,C_3\\)이다. 연결합의 기본군은?",
      "붙이는 구면은 단일연결이므로 van Kampen 정리에 의해 자유곱을 얻는다.",
      "\\(C_6\\)",
      "\\(C_2*C_3\\)",
      "\\(C_2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "Two closed connected orientable 3-manifolds have fundamental groups \\(C_2,C_3\\), respectively. What is the fundamental group of their connected sum?",
      "The gluing sphere is simply connected, so van Kampen gives the free product.",
      "\\(C_6\\)",
      "\\(C_2*C_3\\)",
      "\\(C_2\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "gt03.hempel.ch03.q05": {
    "source": [
      "경계가 각각 2개와 3개의 연결 성분을 갖는 두 콤팩트 연결 가향 3차원 다양체를 내부 공을 제거하여 연결합한다. 결과의 경계 성분 수는? 답은 정수로 입력하라.",
      "새로 생긴 구면 경계끼리 붙이므로 기존 경계만 남는다."
    ],
    "en": [
      "Two compact connected orientable 3-manifolds have two and three boundary components, respectively. Form their connected sum by removing interior balls. How many boundary components does the result have? Enter an integer.",
      "The newly created spherical boundaries are glued together, leaving precisely the original boundaries."
    ]
  },
  "gt03.hempel.ch03.q06": {
    "source": [
      "닫힌 연결 가향 3차원 다양체 \\(M\\)의 기본군이 \\(\\mathbb Z\\)이고 \\(M=A\\#B\\)이다. 닫힌 연결 가향 인자에 대해 군론만으로 얻는 결론은?",
      "두 비자명 군의 자유곱은 가환군이 아니다. 따라서 한 인자의 기본군은 자명하고 다른 인자의 기본군은 무한 순환군이다.",
      "두 기본군 모두 무한 순환군이다",
      "두 기본군 모두 유한 비자명군이다",
      "두 기본군 모두 자명하다",
      "정확히 한 기본군이 자명하다"
    ],
    "en": [
      "A closed connected orientable 3-manifold \\(M\\) has fundamental group \\(\\mathbb Z\\) and splits as \\(M=A\\#B\\). What follows from group theory alone about the closed connected orientable summands?",
      "A free product of two nontrivial groups is nonabelian. Hence one summand has trivial fundamental group and the other has infinite cyclic fundamental group.",
      "Both fundamental groups are infinite cyclic",
      "Both fundamental groups are finite and nontrivial",
      "Both fundamental groups are trivial",
      "Exactly one fundamental group is trivial"
    ]
  },
  "gt03.hempel.ch03.q07": {
    "source": [
      "닫힌 연결 가향 3차원 다양체에서 서로소인 매장 구면 7개를 따라 절단하니 연결 성분 4개가 생겼다. 각 성분을 꼭짓점, 각 구면을 변으로 하는 쌍대 다중그래프의 첫째 Betti 수는? 루프와 평행변을 허용한다. 답은 정수로 입력하라.",
      "원래 다양체가 연결이므로 그래프도 연결이다. 따라서 계수는 7-4+1=4이다."
    ],
    "en": [
      "Cutting a closed connected orientable 3-manifold along seven disjoint embedded spheres produces four connected components. What is the first Betti number of the dual multigraph, with components as vertices and spheres as edges? Allow loops and parallel edges. Enter an integer.",
      "The original manifold is connected, so the graph is connected. Its rank is 7-4+1=4."
    ]
  },
  "gt03.hempel.ch03.q08": {
    "source": [
      "닫힌 연결 가향 3차원 다양체가 소수(prime)이고 내부에 공을 경계짓지 않는 분리 매장 구면이 있다고 가정한다. 옳은 결론은?",
      "절단 후 양쪽을 공으로 막으면 연결합 분해를 얻는다. 소수성이면 한 인자가 3차원 구면이고, 그쪽 절단 성분은 공이므로 모순이다.",
      "가정들이 모순이다",
      "기본군이 반드시 무한 순환군이다",
      "구면은 경계 연결합 분해만 준다",
      "소수성은 경계가 있을 때만 정의된다"
    ],
    "en": [
      "Suppose a closed connected orientable prime 3-manifold contains a separating embedded sphere that does not bound a ball. Which conclusion is correct?",
      "Capping both sides after cutting yields a connected sum. Primeness forces one summand to be a 3-sphere, so that cut component is a ball, a contradiction.",
      "The assumptions are inconsistent",
      "The fundamental group must be infinite cyclic",
      "The sphere gives only a boundary connected sum",
      "Primeness is defined only for manifolds with boundary"
    ]
  },
  "gt03.hempel.ch03.q09": {
    "source": [
      "닫힌 연결 가향 3차원 다양체에서 연결합의 두 인자가 모두 비자명한 기본군을 가지면 연결합 구면은 공을 경계짓지 않는다.",
      "어느 쪽이 공이라면 그쪽을 공으로 막은 인자는 3차원 구면이 되어 기본군이 자명하다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a connected sum of closed connected orientable 3-manifolds, if both summands have nontrivial fundamental groups, the connected-sum sphere does not bound a ball.",
      "If either side were a ball, capping it with a ball would give a 3-sphere with trivial fundamental group.",
      "True",
      "False"
    ]
  },
  "gt03.hempel.ch04.q01": {
    "source": [
      "콤팩트 연결 가향 3차원 다양체 \\(M\\)의 경계 성분 \\(F\\)에 대해 \\(\\pi_1(F)\\to\\pi_1(M)\\)이 단사가 아니다. 루프 정리가 보장하는 것은?",
      "루프 정리는 경계가 F에서 영호모토픽이 아닌 적절히 매장된 원판을 제공한다.",
      "비분리 매장 구면",
      "경계가 F에서 본질적인 적절히 매장된 원판",
      "경계가 없는 매장 원환면",
      "다양체 전체가 공이라는 결론"
    ],
    "en": [
      "For a boundary component \\(F\\) of a compact connected orientable 3-manifold \\(M\\), the map \\(\\pi_1(F)\\to\\pi_1(M)\\) is not injective. What does the loop theorem guarantee?",
      "The loop theorem supplies a properly embedded disk whose boundary is not null-homotopic in F.",
      "A nonseparating embedded sphere",
      "A properly embedded disk with essential boundary in F",
      "An embedded torus without boundary",
      "The conclusion that the entire manifold is a ball"
    ]
  },
  "gt03.hempel.ch04.q02": {
    "source": [
      "고체 원환면 \\(M=S^1\\times D^2\\)에서 포함이 유도하는 \\(H_1(\\partial M;\\mathbb Z)\\to H_1(M;\\mathbb Z)\\)의 핵의 계수는? 답은 정수로 입력하라.",
      "자오선은 죽고 경도선은 생성원으로 간다. 따라서 핵은 무한 순환군이다."
    ],
    "en": [
      "For the solid torus \\(M=S^1\\times D^2\\), what is the rank of the kernel of the inclusion-induced map \\(H_1(\\partial M;\\mathbb Z)\\to H_1(M;\\mathbb Z)\\)? Enter an integer.",
      "The meridian dies and the longitude maps to a generator. Thus the kernel is infinite cyclic."
    ]
  },
  "gt03.hempel.ch04.q03": {
    "source": [
      "연결 가향 3차원 다양체 \\(M\\)에서 \\(\\pi_2(M)\\ne0\\)이다. 구면 정리가 보장하는 것은?",
      "구면 정리는 영호모토픽이 아닌 매장 구면을 내부에서 제공한다.",
      "모든 매장 구면이 비분리이다",
      "모든 구면 사상이 매장이다",
      "영호모토픽이 아닌 매장 구면이 존재한다",
      "기본군이 자명하다"
    ],
    "en": [
      "Let \\(M\\) be a connected orientable 3-manifold with \\(\\pi_2(M)\\ne0\\). What does the sphere theorem guarantee?",
      "The sphere theorem provides a non-null-homotopic embedded sphere in the interior.",
      "Every embedded sphere is nonseparating",
      "Every sphere map is an embedding",
      "A non-null-homotopic embedded sphere exists",
      "The fundamental group is trivial"
    ]
  },
  "gt03.hempel.ch04.q04": {
    "source": [
      "가향 3차원 다양체 \\(S^2\\times[0,1]\\)의 둘째 호모토피군의 아벨군 계수는? 답은 정수로 입력하라.",
      "구간을 수축하면 구면과 호모토피 동치이고 구면의 둘째 호모토피군은 정수군이다."
    ],
    "en": [
      "What is the rank of the second homotopy group of the orientable 3-manifold \\(S^2\\times[0,1]\\) as an abelian group? Enter an integer.",
      "Contracting the interval gives a homotopy equivalence with the sphere, whose second homotopy group is infinite cyclic."
    ]
  },
  "gt03.hempel.ch04.q05": {
    "source": [
      "가향 3차원 다양체 \\(M=T^2\\times[0,1]\\)에서 경계 성분 하나의 포함에 대한 옳은 설명은?",
      "경계 성분으로 변형 수축할 수 있으므로 기본군 사상은 동형이다.",
      "기본군 사상은 동형이다",
      "기본군 사상은 영사상이다",
      "기본군 사상의 핵은 계수 1이다",
      "루프 정리의 비단사 가정이 성립한다"
    ],
    "en": [
      "For the orientable 3-manifold \\(M=T^2\\times[0,1]\\), which statement about the inclusion of one boundary component is correct?",
      "There is a deformation retraction onto the boundary component, so the induced fundamental group map is an isomorphism.",
      "The fundamental group map is an isomorphism",
      "The fundamental group map is trivial",
      "Its kernel has rank one",
      "The noninjectivity hypothesis of the loop theorem holds"
    ]
  },
  "gt03.hempel.ch04.q06": {
    "source": [
      "종수 2인 닫힌 가향 곡면 \\(F\\)가 콤팩트 연결 가향 3차원 다양체의 경계 성분이다. 포함이 유도하는 기본군 사상의 상이 가환군이다. 반드시 존재하는 것은?",
      "종수 2 곡면의 기본군은 비가환이므로 비자명한 교환자가 핵에 속한다. 루프 정리를 적용하면 압축 원판을 얻는다.",
      "기본군에 대한 포함의 역함수",
      "경계가 분리 원인 압축 원판만 존재한다는 보장",
      "내부의 비분리 구면",
      "경계에서 본질적인 원을 경계로 갖는 적절히 매장된 원판"
    ],
    "en": [
      "A closed orientable genus-two surface \\(F\\) is a boundary component of a compact connected orientable 3-manifold. The image of its inclusion-induced fundamental group map is abelian. What must exist?",
      "The genus-two surface group is nonabelian, so a nontrivial commutator lies in the kernel. The loop theorem then gives a compressing disk.",
      "An inverse to the inclusion-induced fundamental group map",
      "A guarantee that all compressing disks have separating boundary",
      "A nonseparating sphere in the interior",
      "A properly embedded disk with essential boundary in the boundary surface"
    ]
  },
  "gt03.hempel.ch04.q07": {
    "source": [
      "닫힌 연결 가향 3차원 다양체 \\(M\\)의 기본군은 위수 8인 군이다. 보편 덮개 \\(\\widetilde M\\)에서 작은 열린 공 하나씩을 서로소로 6개 제거하여 \\(N\\)을 얻는다. \\(\\pi_2(N)\\)의 아벨군 계수는? 답은 정수로 입력하라.",
      "보편 덮개는 닫힌 단일연결 가향 3차원 다양체이다. Poincaré 쌍대성으로 둘째 호몰로지는 0이다. 공 제거에 대한 상대 호몰로지 완전열에서 기본류가 여섯 상대 생성원의 합으로 가므로 둘째 호몰로지는 계수 5이다. 공 제거는 기본군을 바꾸지 않으므로 Hurewicz 정리를 적용한다."
    ],
    "en": [
      "A closed connected orientable 3-manifold \\(M\\) has fundamental group of order 8. Remove six pairwise disjoint small open balls from its universal cover \\(\\widetilde M\\) to obtain \\(N\\). What is the rank of \\(\\pi_2(N)\\) as an abelian group? Enter an integer.",
      "The universal cover is closed, simply connected and orientable. Poincaré duality gives zero second homology. In the relative homology sequence for ball removal, the fundamental class maps to the sum of the six relative generators, giving second homology of rank five. Ball removal preserves the fundamental group, so Hurewicz applies."
    ]
  },
  "gt03.hempel.ch04.q08": {
    "source": [
      "닫힌 연결 가향 3차원 다양체 \\(M\\)의 매끄러운 분리 매장 구면 \\(S\\)를 따라 자른 두 조각을 공으로 막아 \\(A,B\\)를 얻었다. 두 인자의 기본군은 각각 유한 비자명군이다. 포함 \\(S\\hookrightarrow M\\)에 대한 옳은 설명은?",
      "보편 덮개에서 구멍 뚫린 \\(A\\)의 각 올림은 경계 구면을 \\(|\\pi_1(A)|\\)개 갖고 \\(B\\)도 마찬가지다. 쌍대 그래프는 자유곱에 대응하는 트리다. 모든 꼭짓점의 차수가 적어도 2여서 올림 구면에 대응하는 변을 제거하면 두 무한 부분트리가 남는다. 따라서 구면 양쪽 모두 폐포가 비콤팩트다. 가향 다양체에서 분리 구면이 보통 2차 호몰로지에서 0이려면 한쪽 폐포가 콤팩트해야 한다. 유한 경계 사슬의 계수는 한쪽에서 1, 다른 쪽에서 0이어야 하기 때문이다. 올림이 호몰로지에서 비영이므로 원래 포함도 영호모토픽이 아니다.",
      "분리 구면이므로 영호모토픽이다",
      "보편 덮개에서 확인할 수 있듯 영호모토픽이 아니다",
      "두 인자의 기본군이 유한하므로 영호모토픽이다",
      "밑공간의 보통 호몰로지에서 구면의 류가 비영이므로 영호모토픽이 아니다"
    ],
    "en": [
      "A smoothly embedded separating sphere \\(S\\) in a closed connected orientable 3-manifold \\(M\\) cuts it into two pieces. Capping them yields \\(A\\) and \\(B\\), each with finite nontrivial fundamental group. Which statement about the inclusion \\(S\\hookrightarrow M\\) is correct?",
      "In the universal cover, there are \\(|\\pi_1(A)|\\) lifts of the boundary sphere at each lift of the punctured \\(A\\), and similarly for \\(B\\). The dual graph is the free product tree. Both types of vertex have degree at least two, so removing a lifted edge leaves two infinite subtrees and neither side of the lifted sphere is compact. A separating sphere in an orientable manifold is zero in ordinary second homology only if one side has compact closure: a finite bounding chain must have coefficient one on one side and zero on the other. Thus the lifted inclusion is homologically nonzero, so the original map cannot be null-homotopic.",
      "Null-homotopic since it separates",
      "Not null-homotopic, as seen in the universal cover",
      "Null-homotopic since both groups are finite",
      "Not null-homotopic because its class in ordinary homology of the base is nonzero"
    ]
  },
  "gt03.hempel.ch04.q09": {
    "source": [
      "콤팩트 연결 가향 3차원 다양체의 모든 경계 성분이 원환면이고 각 경계 포함이 기본군의 단사 준동형을 유도하면 \\(\\pi_2(M)=0\\)이다.",
      "내부에서 연결합한 \\((T^2\\times[0,1])\\#(S^2\\times S^1)\\)이 반례다. 각 경계 원환면의 기본군은 첫째 자유 인자에 단사로 들어간다. 둘째 인자의 구면 섬유는 공을 피하면서 닫힌 곡선과 한 번 교차할 수 있으므로 호몰로지에서 비영이며 영호모토픽이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "If every boundary component of a compact connected orientable 3-manifold is a torus and each boundary inclusion is injective on fundamental groups, then \\(\\pi_2(M)=0\\).",
      "Take \\((T^2\\times[0,1])\\#(S^2\\times S^1)\\) with the gluing balls in the interior. Each boundary torus still injects, since it injects into the first free factor. A sphere fiber of the second factor can avoid the ball and still meets a closed curve once, so the sphere is homologically nonzero and not null-homotopic.",
      "True",
      "False"
    ]
  }
});
