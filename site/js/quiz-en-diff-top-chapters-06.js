// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt06.hirsch.ch07.q01": {
    "source": [
      "지향된 원 \\(M\\)에 대해 \\([0,1]\\times M\\)을 시간 방향 우선으로 지향한다. 경계 지향은?",
      "바깥쪽 법선 우선 관례에서 아래쪽 법선은 음의 시간 방향이고 위쪽은 양의 시간 방향이다.",
      "양쪽 모두 \\(M\\)",
      "아래 \\(-M\\), 위 \\(M\\)",
      "아래 \\(M\\), 위 \\(-M\\)",
      "양쪽 모두 \\(-M\\)"
    ],
    "en": [
      "For an oriented circle \\(M\\), orient \\([0,1]\\times M\\) with the time direction first. What is the induced boundary orientation?",
      "Under the outward-normal-first convention, the bottom normal is negative time and the top normal is positive time.",
      "Both \\(M\\)",
      "Bottom \\(-M\\), top \\(M\\)",
      "Bottom \\(M\\), top \\(-M\\)",
      "Both \\(-M\\)"
    ]
  },
  "dt06.hirsch.ch07.q02": {
    "source": [
      "닫힌 연결 곡면 세 개의 서로소 합을 \\(M\\)이라 하자. 곱 코보디즘 \\(M\\times[0,1]\\)의 경계 연결 성분 수는? 답은 정수로 입력하라.",
      "각 성분은 양 끝에 하나씩 경계 성분을 만든다. 따라서 6개이다."
    ],
    "en": [
      "Let \\(M\\) be the disjoint union of three closed connected surfaces. How many boundary components does the product cobordism \\(M\\times[0,1]\\) have? Enter an integer.",
      "Each component contributes one boundary component at each end, giving six."
    ]
  },
  "dt06.hirsch.ch07.q03": {
    "source": [
      "표준 지향을 가진 닫힌 원판은 어떤 지향 코보디즘을 제공하는가?",
      "원판의 유도 경계는 반시계 방향 원 하나이다.",
      "두 점 사이",
      "두 원 사이",
      "공집합에서 반시계 방향 원으로",
      "공집합에서 토러스로"
    ],
    "en": [
      "What oriented cobordism does the standard oriented closed disk provide?",
      "The induced boundary of the disk is one counterclockwise circle.",
      "Between two points",
      "Between two circles",
      "From the empty set to a counterclockwise circle",
      "From the empty set to a torus"
    ]
  },
  "dt06.hirsch.ch07.q04": {
    "source": [
      "콤팩트 지향 1차원 다양체의 경계에 양의 점이 7개 있다. 음의 점은 몇 개인가? 답은 정수로 입력하라.",
      "각 구간 성분은 양의 끝점과 음의 끝점을 하나씩 가지며 원 성분은 경계가 없다."
    ],
    "en": [
      "The boundary of a compact oriented 1-manifold has seven positive points. How many negative points does it have? Enter an integer.",
      "Each interval component has one positive and one negative endpoint, while circle components have no boundary."
    ]
  },
  "dt06.hirsch.ch07.q05": {
    "source": [
      "구면과 토러스는 서로 미분동형이 아니지만 지향 코보디즘 관계에 있다.",
      "구면은 3차원 공의 경계이고 토러스는 속이 찬 토러스의 경계이다. 필요한 지향을 선택한 뒤 서로소 합을 취한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The sphere and the torus are oriented cobordant even though they are not diffeomorphic.",
      "The sphere bounds a 3-ball and the torus bounds a solid torus. Choose the required orientations and take their disjoint union.",
      "True",
      "False"
    ]
  },
  "dt06.hirsch.ch07.q06": {
    "source": [
      "닫힌 지향 다양체 \\(A,B,C\\) 사이의 지향 코보디즘 \\(W:A\\to B\\), \\(V:B\\to C\\)를 합성할 때 올바른 조건은?",
      "공통 경계의 유도 지향은 서로 반대이다. 주어진 경계 식별과 칼라를 이용해 매끄럽게 붙인다.",
      "공통 경계의 지향이 같아야 한다",
      "두 코보디즘이 곱이어야 한다",
      "공통 경계가 연결이어야 한다",
      "공통 경계의 유도 지향이 반대이고 칼라로 붙인다"
    ],
    "en": [
      "When composing oriented cobordisms \\(W:A\\to B\\) and \\(V:B\\to C\\) between closed oriented manifolds, which condition is correct?",
      "The induced orientations on the common boundary are opposite. Use the boundary identifications and collars to glue smoothly.",
      "The common boundary orientations must agree",
      "Both cobordisms must be products",
      "The common boundary must be connected",
      "The induced boundary orientations are opposite and collars are used for gluing"
    ]
  },
  "dt06.hirsch.ch07.q07": {
    "source": [
      "콤팩트 연결 지향 3차원 다양체 \\(W\\)의 경계가 종수 2와 4인 닫힌 지향 곡면의 서로소 합이다. \\(\\chi(W)\\)는? 답은 정수로 입력하라.",
      "두 배 공간은 닫힌 지향 홀수 차원 다양체이므로 Poincaré 쌍대성에 의해 Euler 특성이 0이다. \\(2\\chi(W)=\\chi(\\partial W)= -2-6=-8\\)이다."
    ],
    "en": [
      "A compact connected oriented 3-manifold \\(W\\) has boundary consisting of closed oriented surfaces of genera 2 and 4. Find \\(\\chi(W)\\). Enter an integer.",
      "The double is a closed oriented odd-dimensional manifold, so Poincaré duality gives Euler characteristic zero. Thus \\(2\\chi(W)=\\chi(\\partial W)=-2-6=-8\\)."
    ]
  },
  "dt06.hirsch.ch07.q08": {
    "source": [
      "다음 중 콤팩트 지향 5차원 다양체의 전체 경계로 실현되는 지향 4차원 다양체는? \\(P=\\mathbb{CP}^2\\)는 복소 지향을, \\(-P\\)는 반대 지향을 갖고 \\(Q=S^2\\times S^2\\)는 곱 지향을 갖는다.",
      "\\(P\\sqcup(-P)\\)는 지향 원기둥의 경계이고 \\(Q\\)는 \\(S^2\\times D^3\\)의 경계다. 나머지는 각각 부호수가 \\(-2,1,2\\)이므로 지향 경계일 수 없다.",
      "\\(P\\sqcup(-P)\\sqcup Q\\)",
      "\\((-P)\\sqcup(-P)\\sqcup Q\\)",
      "\\(P\\sqcup Q\\sqcup Q\\)",
      "\\(P\\sqcup P\\sqcup(-Q)\\)"
    ],
    "en": [
      "Which oriented four-manifold occurs as the entire boundary of a compact oriented five-manifold? Let \\(P=\\mathbb{CP}^2\\) have its complex orientation, \\(-P\\) the opposite orientation, and \\(Q=S^2\\times S^2\\) the product orientation.",
      "The oriented cylinder bounds \\(P\\sqcup(-P)\\), and \\(S^2\\times D^3\\) bounds \\(Q\\). The remaining choices have signatures \\(-2,1,2\\), so none is an oriented boundary.",
      "\\(P\\sqcup(-P)\\sqcup Q\\)",
      "\\((-P)\\sqcup(-P)\\sqcup Q\\)",
      "\\(P\\sqcup Q\\sqcup Q\\)",
      "\\(P\\sqcup P\\sqcup(-Q)\\)"
    ]
  },
  "dt06.hirsch.ch07.q09": {
    "source": [
      "닫힌 다양체 사이의 지향 코보디즘이 항상 곱이라는 주장에 대한 반례는?",
      "바지 곡면은 원 하나에서 원 두 개로 가는 코보디즘으로 지향할 수 있다. 곱의 양 끝은 미분동형이어야 한다.",
      "원과 구간의 곱",
      "바지 곡면",
      "닫힌 원의 항등 코보디즘",
      "두 원과 구간의 곱"
    ],
    "en": [
      "Which is a counterexample to the claim that every oriented cobordism between closed manifolds is a product?",
      "A pair of pants can be oriented as a cobordism from one circle to two. The ends of a product must be diffeomorphic.",
      "The product of a circle and an interval",
      "A pair of pants",
      "The identity cobordism of a closed circle",
      "The product of two circles and an interval"
    ]
  },
  "dt06.hirsch.ch08.q01": {
    "source": [
      "\\(0\\le t\\le1\\)에서 \\(f_t(x)=x+t\\)를 실직선의 자기 사상으로 본다. 이 사상족의 성질은?",
      "각 시간의 사상은 역함수가 있는 매끄러운 미분동형이고 처음은 항등이다.",
      "주변 아이소토피이다",
      "연속이 아니다",
      "끝에서만 매장이다",
      "정칙 호모토피도 아니다"
    ],
    "en": [
      "For \\(0\\le t\\le1\\), consider \\(f_t(x)=x+t\\) as self-maps of the real line. What property does this family have?",
      "Each time slice is a smooth diffeomorphism with smooth inverse, and the initial map is the identity.",
      "It is an ambient isotopy",
      "It is discontinuous",
      "It is an embedding only at the endpoint",
      "It is not even a regular homotopy"
    ]
  },
  "dt06.hirsch.ch08.q02": {
    "source": [
      "\\(0\\le t\\le1\\)에서 \\(f_t:S^1\\to\\mathbb R^2\\)를 \\(f_t(x)=(2+t)x\\)로 정의한다. 시간 \\(1\\)에서 영상 원의 반지름은? 답은 정수로 입력하라.",
      "단위원에 양의 배율을 곱하므로 매 시간 매장이고 마지막 배율은 3이다."
    ],
    "en": [
      "For \\(0\\le t\\le1\\), define \\(f_t:S^1\\to\\mathbb R^2\\) by \\(f_t(x)=(2+t)x\\). What is the radius of the image circle at time \\(1\\)? Enter an integer.",
      "Positive scaling of the unit circle is an embedding at every time, and the final scale is three."
    ]
  },
  "dt06.hirsch.ch08.q03": {
    "source": [
      "\\(0\\le t\\le1\\)에서 \\(f_t(x)=(1-2t)x\\)를 단위원에서 평면으로 가는 사상으로 본다. 아이소토피가 아닌 이유는?",
      "\\(t=1/2\\)에서 모든 점이 원점으로 가므로 매장이 아니다.",
      "끝 사상이 연속이 아니다",
      "처음 사상이 매장이 아니다",
      "중간 사상이 단사이지 않다",
      "정의역이 콤팩트하다"
    ],
    "en": [
      "For \\(0\\le t\\le1\\), consider \\(f_t(x)=(1-2t)x\\) as maps from the unit circle to the plane. Why is this not an isotopy?",
      "At \\(t=1/2\\), all points map to the origin, so the map is not an embedding.",
      "The final map is discontinuous",
      "The initial map is not an embedding",
      "An intermediate map is not injective",
      "The domain is compact"
    ]
  },
  "dt06.hirsch.ch08.q04": {
    "source": [
      "표준 지향 원의 미분동형 \\(g(e^{i\\theta})=e^{-i\\theta}\\)의 차수는? 답은 정수로 입력하라.",
      "각도 방향을 반전하므로 기본류에 음의 부호로 작용한다."
    ],
    "en": [
      "What is the degree of the diffeomorphism \\(g(e^{i\\theta})=e^{-i\\theta}\\) of the standard oriented circle? Enter an integer.",
      "It reverses the angular direction and hence acts by a negative sign on the fundamental class."
    ]
  },
  "dt06.hirsch.ch08.q05": {
    "source": [
      "매끄러운 아이소토피는 각 시간 단면이 매장인 매끄러운 호모토피이다.",
      "이는 매장 사이의 매끄러운 아이소토피의 정의이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A smooth isotopy is a smooth homotopy whose time slices are embeddings.",
      "This is the definition of a smooth isotopy of embeddings.",
      "True",
      "False"
    ]
  },
  "dt06.hirsch.ch08.q06": {
    "source": [
      "경계 없는 매끄러운 다양체 \\(N\\) 안의 닫힌 콤팩트 부분다양체 \\(M\\)의 매끄러운 아이소토피가 주어졌다. 확장 정리가 보장하는 것은?",
      "콤팩트 부분다양체의 시간 의존 속도장을 주변으로 확장하고 콤팩트 지지를 갖도록 잘라 흐름을 적분할 수 있다.",
      "모든 확장이 유일하다",
      "항등에서 시작하는 주변 아이소토피로 확장할 수 있다",
      "주변 사상은 반드시 등거리이다",
      "부분다양체의 차원이 주변과 같아야 한다"
    ],
    "en": [
      "Given a smooth isotopy of a compact closed submanifold \\(M\\) in a smooth manifold \\(N\\) without boundary, what does the isotopy extension theorem guarantee?",
      "The time-dependent velocity field on the compact submanifold can be extended to a compactly supported ambient field and integrated.",
      "Every extension is unique",
      "It extends to an ambient isotopy starting at the identity",
      "The ambient maps must be isometries",
      "The submanifold must have the same dimension as the ambient manifold"
    ]
  },
  "dt06.hirsch.ch08.q07": {
    "source": [
      "\\(h:T^3\\to T^3\\)를 \\(h([x,y,z])=[y,z,x+y]\\)로 정의한다. \\(h\\)와 항등사상의 아이소토피를 가로막는 불변량으로 \\(H_2(T^3;\\mathbb Q)\\) 위 \\(h_*-I\\)의 랭크를 구하라. 답은 정수로 입력하라.",
      "\\(e_1,e_2,e_3\\)의 상은 \\(e_3,e_1+e_3,e_2\\)이다. 쐐기곱 기저 \\((e_1\\wedge e_2,e_1\\wedge e_3,e_2\\wedge e_3)\\)에서 \\(h_*-I\\)의 열은 \\((-1,-1,0),(0,-1,-1),(1,0,-2)\\)이고 행렬식은 \\(-1\\)이므로 랭크는 3이다."
    ],
    "en": [
      "Let \\(h:T^3\\to T^3\\) be given by \\(h([x,y,z])=[y,z,x+y]\\). Compute the rank of \\(h_*-I\\) on \\(H_2(T^3;\\mathbb Q)\\) as an obstruction to isotopy with the identity. Enter an integer.",
      "The images of \\(e_1,e_2,e_3\\) are \\(e_3,e_1+e_3,e_2\\). In the exterior-product basis \\((e_1\\wedge e_2,e_1\\wedge e_3,e_2\\wedge e_3)\\), the columns of \\(h_*-I\\) are \\((-1,-1,0),(0,-1,-1),(1,0,-2)\\); the determinant is \\(-1\\), so the rank is 3."
    ]
  },
  "dt06.hirsch.ch08.q08": {
    "source": [
      "\\(0\\le t\\le1\\)에서 매장 \\(\\mathbb R\\to\\mathbb R\\)들의 사상족 \\(f_t(x)=(1-t)x+t\\arctan x\\)에 관한 올바른 설명은?",
      "각 단면의 도함수가 양수라 모든 단면이 매장이다. \\(f_0\\)는 항등인데 \\(f_1\\)의 상은 유계 구간이므로 \\(f_1=F_1\\circ f_0\\)인 전공간 미분동형 \\(F_1\\)은 없다.",
      "중간에 도함수가 0이다",
      "모든 단면이 전사이다",
      "마지막 단면은 매장이 아니다",
      "아이소토피이지만 주변 아이소토피로 확장되지 않는다"
    ],
    "en": [
      "For \\(0\\le t\\le1\\), which statement is correct about the family of embeddings \\(f_t(x)=(1-t)x+t\\arctan x\\) from \\(\\mathbb R\\) to \\(\\mathbb R\\)?",
      "The derivative is positive on every slice, so each slice is an embedding. Since \\(f_0\\) is the identity but \\(f_1\\) has bounded image, no ambient diffeomorphism \\(F_1\\) can satisfy \\(f_1=F_1\\circ f_0\\).",
      "The derivative vanishes at an intermediate time",
      "Every slice is surjective",
      "The final slice is not an embedding",
      "It is an isotopy but does not extend to an ambient isotopy"
    ]
  },
  "dt06.hirsch.ch08.q09": {
    "source": [
      "표준 원의 매장 두 개가 \\(\\mathbb R^3\\) 안에서 각각 자명한 매듭과 삼엽매듭을 나타낸다. 어떤 설명이 옳은가?",
      "평면이 아니라 수축 가능한 3차원 공간이므로 사상으로는 호모토픽이다. 아이소토피가 있다면 콤팩트 원의 확장 정리로 여공간이 미분동형이어야 하지만 기본군이 각각 가환과 비가환이다.",
      "호모토픽이지만 아이소토픽이 아니다",
      "아이소토픽이지만 호모토픽이 아니다",
      "둘 다 아니다",
      "둘 다 성립한다"
    ],
    "en": [
      "Two embeddings of the standard circle in \\(\\mathbb R^3\\) represent the unknot and the trefoil, respectively. Which statement is correct?",
      "As maps into a contractible 3-space they are homotopic. An isotopy would extend by compactness of the circle and give diffeomorphic complements, but their fundamental groups are abelian and nonabelian, respectively.",
      "Homotopic but not isotopic",
      "Isotopic but not homotopic",
      "Neither",
      "Both"
    ]
  }
});
