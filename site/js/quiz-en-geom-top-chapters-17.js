// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gt17.rourke.ch05.q01": {
    "source": [
      "PL 7차원 다양체 내부의 2차원 및 4차원 부분다양체를 일반위치에 놓으면?",
      "\\(2+4<7\\)이므로 교차가 없다.",
      "서로소",
      "점에서 반드시 교차",
      "곡선에서 반드시 교차",
      "한쪽이 다른 쪽에 포함"
    ],
    "en": [
      "What happens when 2- and 4-dimensional submanifolds in the interior of a PL 7-manifold are placed in general position?",
      "Since \\(2+4<7\\), the intersection is empty.",
      "Disjoint",
      "Must meet at points",
      "Must meet along curves",
      "One contains the other"
    ]
  },
  "gt17.rourke.ch05.q02": {
    "source": [
      "유한 단체 복합체의 서로 다른 두 삼각형을 꼭짓점에서 정한 뒤 각각 아핀 사상으로 \\(\\mathbb R^5\\)에 보낸다. 두 삼각형의 합집합에 있는 서로 다른 꼭짓점들의 상이 아핀 독립이면, 두 삼각형의 상의 교차는?",
      "아핀 독립인 전체 꼭짓점 집합에서 아핀 좌표는 유일하다. 교차점의 좌표는 각 삼각형의 꼭짓점 집합 밖에서 모두 \\(0\\)이어야 하므로 공통 꼭짓점들의 볼록껍질에 정확히 속한다.",
      "항상 공집합",
      "공통 꼭짓점들로 이루어진 면의 상. 공통 꼭짓점이 없으면 공집합",
      "항상 한 선분",
      "한 삼각형 상의 전체"
    ],
    "en": [
      "Two distinct triangles of a finite simplicial complex are mapped affinely into \\(\\mathbb R^5\\). Suppose the images of the distinct vertices belonging to either triangle form an affinely independent set. What is the intersection of the image triangles?",
      "Affine coordinates relative to the full vertex set are unique. At an intersection point, the coordinates outside each triangle must be \\(0\\), so the intersection is exactly the convex hull of the shared vertices.",
      "Always empty",
      "The image of the face spanned by the common vertices, or the empty set if there are none",
      "Always a segment",
      "The entire image of one triangle"
    ]
  },
  "gt17.rourke.ch05.q03": {
    "source": [
      "유한 PL 복합체의 일반위치 사상에서 서로소인 두 단체의 상이 만나는 것을 차원만으로 배제하는 조건은? 단체 차원은 \\(p,q\\), 표적은 \\(\\mathbb R^m\\)이다.",
      "교차 차원 상계가 음수여야 한다.",
      "\\(p+q=m\\)",
      "\\(p+q>m\\)",
      "\\(p+q<m\\)",
      "\\(p=q=m\\)"
    ],
    "en": [
      "For a general-position PL map of a finite complex into \\(\\mathbb R^m\\), which condition on the dimensions \\(p,q\\) of two disjoint simplices rules out intersection of their images by dimension alone?",
      "The intersection dimension bound must be negative.",
      "\\(p+q=m\\)",
      "\\(p+q>m\\)",
      "\\(p+q<m\\)",
      "\\(p=q=m\\)"
    ]
  },
  "gt17.rourke.ch05.q04": {
    "source": [
      "\\(\\mathbb R^4\\)에서 한 점에서 횡단 교차하는 두 가향 PL 원판이 그 점 근방에서 평면 조각이다. 그 점에서 두 순서기저를 \\((e_1,e_3)\\), \\((e_2,e_4)\\)로 주고 주변 공간은 표준 방향을 준다. 첫째 원판을 앞에 놓았을 때 교차 부호를 \\(+1\\) 또는 \\(-1\\)로 입력하라. 답은 정수로 입력하라.",
      "이어 붙인 기저 \\((e_1,e_3,e_2,e_4)\\)는 표준 기저에서 가운데 두 벡터를 한 번 바꾼 것이므로 행렬식의 부호는 \\(-1\\)이다."
    ],
    "en": [
      "Two oriented PL disks in \\(\\mathbb R^4\\) cross transversely at a point and lie in affine planes near that point. Their ordered tangent bases are \\((e_1,e_3)\\) and \\((e_2,e_4)\\); the ambient orientation is standard. With the first disk ordered before the second, enter the local intersection sign, \\(+1\\) or \\(-1\\). Enter an integer.",
      "The concatenated basis \\((e_1,e_3,e_2,e_4)\\) is obtained from the standard basis by one swap, so its determinant has sign \\(-1\\)."
    ]
  },
  "gt17.rourke.ch05.q05": {
    "source": [
      "모든 유한 3차원 PL 복합체에 대해 꼭짓점 일반위치에 의한 표준 매장 논증이 적용되는 차원 \\(2d+1\\)을 구하라. 답은 정수로 입력하라.",
      "\\(2\\cdot3+1=7\\)이다."
    ],
    "en": [
      "Compute the dimension \\(2d+1\\) in which the standard vertex-general-position embedding argument applies to every finite 3-dimensional PL complex. Enter an integer.",
      "\\(2\\cdot3+1=7\\)."
    ]
  },
  "gt17.rourke.ch05.q06": {
    "source": [
      "\\(\\mathbb R^5\\)에서 경계를 고정한 두 PL 3-공의 내부를 일반위치로 만들었다. 경계끼리는 만나지 않는다. 무엇이 보장되는가?",
      "내부끼리의 교차는 최대 1차원이다. 경계와 상대 내부의 교차나 교차 제거는 주어진 조건만으로 보장되지 않는다.",
      "두 공은 서로소",
      "내부 교차는 반드시 한 점",
      "내부 교차는 반드시 원",
      "내부 교차 차원은 최대 1"
    ],
    "en": [
      "Two PL 3-balls in \\(\\mathbb R^5\\) have interiors in general position, with their boundaries fixed and mutually disjoint. What is guaranteed?",
      "The interior-interior intersection has dimension at most one. The assumptions do not guarantee avoidance of the other boundary or removal of intersections.",
      "The balls are disjoint",
      "The interiors meet in exactly one point",
      "The interiors meet in a circle",
      "The interior intersection has dimension at most 1"
    ]
  },
  "gt17.rourke.ch05.q07": {
    "source": [
      "\\(S^2\\times S^2\\)에서 두 인자 구면 \\(A=S^2\\times\\{b\\}\\), \\(B=\\{a\\}\\times S^2\\)를 잡는다. 각각의 호몰로지류를 보존하는 일반위치 변형에 대해 옳은 것은?",
      "곱 방향에서 교차수는 1이므로 기하학적 교차를 모두 없앨 수 없다.",
      "항상 서로소로 만들 수 있다",
      "적어도 한 교차점이 남는다",
      "교차점은 반드시 짝수 개다",
      "교차 차원은 반드시 1이다"
    ],
    "en": [
      "In \\(S^2\\times S^2\\), take the factor spheres \\(A=S^2\\times\\{b\\}\\) and \\(B=\\{a\\}\\times S^2\\). What holds for general-position deformations preserving their homology classes?",
      "With product orientations the intersection number is 1, so not all geometric intersections can be removed.",
      "They can always be made disjoint",
      "At least one intersection point remains",
      "The number of intersections must be even",
      "The intersection must be one-dimensional"
    ]
  },
  "gt17.rourke.ch05.q08": {
    "source": [
      "\\(\\mathbb R^2\\)에서 엄밀히 볼록한 육각형의 꼭짓점 여섯 개를 택하고 모든 쌍을 직선 변으로 잇는다. 어떤 세 변도 내부의 한 점에서 만나지 않는다고 하자. 변 내부에서 생기는 교차점은 몇 개인가? 답은 정수로 입력하라.",
      "꼭짓점 네 개를 고를 때마다 그들이 이루는 볼록 사각형의 두 대각선만 내부에서 교차한다. 내부에서 교차하는 변 쌍은 이 방식으로 유일하게 생기며 삼중 교차가 없으므로 교차점은 \\(\\binom64=15\\)개이다."
    ],
    "en": [
      "Join every pair of vertices of a strictly convex hexagon in \\(\\mathbb R^2\\) by a straight edge. Assume no three edges meet at a point in their interiors. How many edge-interior crossing points occur? Enter an integer.",
      "For each four vertices, exactly the two diagonals of their convex quadrilateral cross in their interiors. Every crossing pair arises uniquely this way, and no triple crossing identifies two such points, giving \\(\\binom64=15\\)."
    ]
  },
  "gt17.rourke.ch05.q09": {
    "source": [
      "4-공에 적절히 매장된 두 일반위치 PL 2-공은 경계를 고정한 채 4-공 안에서 항상 서로소인 적절히 매장된 2-공으로 대체할 수 있다. (두 경계는 서로소이다.)",
      "Hopf 연결을 경계로 하는 두 좌표 원판은 교차수가 1이다. 경계를 고정한 적절한 원판들의 교차수는 연결수와 같으므로 서로소일 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two general-position properly embedded PL 2-disks in a 4-ball with disjoint boundaries can always be replaced by disjoint properly embedded disks in that ball with the same boundaries.",
      "The coordinate disks bounding a Hopf link have intersection number 1. The intersection number of proper spanning disks equals the boundary linking number, so disjoint replacements are impossible.",
      "True",
      "False"
    ]
  },
  "gt17.rourke.ch07.q01": {
    "source": [
      "닫힌 연결 PL 3차원 다양체의 오일러 표수는?",
      "\\(\\mathbb F_2\\) 계수 Poincaré 쌍대성으로 홀수 차원에서는 상쇄된다.",
      "0",
      "1",
      "2",
      "방향 가능성에 따라 다름"
    ],
    "en": [
      "What is the Euler characteristic of a closed connected PL 3-manifold?",
      "Poincaré duality over \\(\\mathbb F_2\\) gives cancellation in odd dimensions.",
      "0",
      "1",
      "2",
      "Depends on orientability"
    ]
  },
  "gt17.rourke.ch07.q02": {
    "source": [
      "\\(M=(S^1\\times S^2)\\mathbin{\\#}(S^1\\times S^2)\\)의 기본군은?",
      "3-공 하나의 내부를 제거해도 기본군은 변하지 않는다. 연결합에서 붙이는 구면 \\(S^2\\)는 단순 연결이므로 van Kampen 정리에 의해 기본군은 \\(\\mathbb Z*\\mathbb Z\\)이다.",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z*\\mathbb Z\\)",
      "자명군"
    ],
    "en": [
      "What is the fundamental group of \\(M=(S^1\\times S^2)\\mathbin{\\#}(S^1\\times S^2)\\)?",
      "Removing the interior of a 3-ball does not change the fundamental group. The gluing sphere \\(S^2\\) is simply connected, so van Kampen gives \\(\\mathbb Z*\\mathbb Z\\).",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z*\\mathbb Z\\)",
      "Trivial group"
    ]
  },
  "gt17.rourke.ch07.q03": {
    "source": [
      "표준 PL 매장 \\(S^1\\subset S^3\\)의 여집합의 기본군은?",
      "여집합은 고체 원환체의 내부와 위상동형이며 원으로 변형 수축한다.",
      "자명군",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "en": [
      "What is the fundamental group of the complement of the standard PL unknot \\(S^1\\subset S^3\\)?",
      "The complement is homeomorphic to the interior of a solid torus and retracts onto a circle.",
      "Trivial group",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z^2\\)"
    ]
  },
  "gt17.rourke.ch07.q04": {
    "source": [
      "닫힌 연결 가향 PL 4차원 다양체의 유리수 Betti 수가 \\(b_1=2,b_2=7\\)이다. 오일러 표수는? 답은 정수로 입력하라.",
      "쌍대성으로 \\(1-2+7-2+1=5\\)이다."
    ],
    "en": [
      "A closed connected orientable PL 4-manifold has rational Betti numbers \\(b_1=2,b_2=7\\). Compute its Euler characteristic. Enter an integer.",
      "Duality gives \\(1-2+7-2+1=5\\)."
    ]
  },
  "gt17.rourke.ch07.q05": {
    "source": [
      "\\(S^6\\)에 표준 매장된 \\(S^2\\)의 여집합에서 정수 호몰로지군 \\(H_3\\)의 자유 랭크를 구하라.",
      "Alexander 쌍대성으로 \\(\\widetilde H_3\\cong\\widetilde H^2(S^2)\\cong\\mathbb Z\\)이다."
    ],
    "en": [
      "Find the rank of the integral homology group \\(H_3\\) of the complement of a standard \\(S^2\\) in \\(S^6\\). Enter an integer.",
      "Alexander duality gives \\(\\widetilde H_3\\cong\\widetilde H^2(S^2)\\cong\\mathbb Z\\)."
    ]
  },
  "gt17.rourke.ch07.q06": {
    "source": [
      "닫힌 연결 PL 6차원 다양체에서 닫힌 국소 평탄 PL 3차원 부분다양체를 제거한다. 포함 사상의 \\(\\pi_1,\\pi_2\\)에 대해 일반위치만으로 보장되는 것은?",
      "2차원 사상은 피할 수 있지만 3차원 영호모토피는 교차할 수 있다. 따라서 기본군 동형과 2차 호모토피군 전사가 보장된다. 표준 적도 \\(S^3\\subset S^6\\)의 여집합은 \\(S^2\\)와 호모토피 동치이므로 \\(\\pi_2\\)에서 단사는 보장되지 않는다.",
      "두 군 모두 항상 동형",
      "기본군 전사만 보장",
      "2차 호모토피군 단사만 보장",
      "기본군 동형 및 2차 호모토피군 전사"
    ],
    "en": [
      "Remove a closed locally flat PL 3-dimensional submanifold from a closed connected PL 6-manifold. What does general position alone guarantee for the inclusion on \\(\\pi_1\\) and \\(\\pi_2\\)?",
      "Two-dimensional maps can avoid the submanifold, but three-dimensional null-homotopies may meet it. Thus inclusion is an isomorphism on the fundamental group and surjective on the second homotopy group. The standard equatorial \\(S^3\\subset S^6\\) has complement homotopy equivalent to \\(S^2\\), so injectivity on \\(\\pi_2\\) cannot be guaranteed.",
      "Always isomorphisms on both groups",
      "Only surjectivity on the fundamental group",
      "Only injectivity on the second homotopy group",
      "Isomorphism on the fundamental group and surjectivity on the second homotopy group"
    ]
  },
  "gt17.rourke.ch07.q07": {
    "source": [
      "닫힌 단일연결 가향 PL 4차원 다양체의 오일러 표수가 2이다. 반드시 성립하는 결론은?",
      "쌍대성과 \\(\\chi=2\\)에서 \\(b_2=0\\)이다. 보편계수정리와 \\(H_1=0\\)으로 \\(H^2\\cong\\operatorname{Hom}(H_2,\\mathbb Z)=0\\)이므로 쌍대성으로 \\(H_2\\)에 있을 수 있는 비틀림도 배제된다. 나머지 중간 차수 호몰로지도 쌍대성으로 사라진다. Hurewicz 정리로 4차 생성원을 구면 사상으로 실현하면, 단순 연결 공간에 대한 Whitehead 정리의 호몰로지 판에 의해 \\(S^4\\)와 호모토피 동치이다.",
      "표준 PL 4-구면과 PL 동형임이 이 계산으로 증명된다",
      "기본군이 무한 순환군이다",
      "4-구면과 호모토피 동치이다",
      "2차 Betti 수가 2이다"
    ],
    "en": [
      "A closed simply connected orientable PL 4-manifold has Euler characteristic 2. Which conclusion necessarily follows?",
      "Duality and \\(\\chi=2\\) give \\(b_2=0\\). The universal coefficient theorem and \\(H_1=0\\) give \\(H^2\\cong\\operatorname{Hom}(H_2,\\mathbb Z)=0\\), so duality also eliminates possible torsion in \\(H_2\\). After the other intermediate groups vanish by duality, Hurewicz realizes a generator in degree \\(4\\), and the simply connected homology form of Whitehead gives a homotopy equivalence with \\(S^4\\).",
      "This calculation proves PL homeomorphism to the standard 4-sphere",
      "Its fundamental group is infinite cyclic",
      "It is homotopy equivalent to the 4-sphere",
      "Its second Betti number is 2"
    ]
  },
  "gt17.rourke.ch07.q08": {
    "source": [
      "\\(\\mathbb{RP}^2\\)를 \\(S^7\\) 안에 PL 매장하고 그 여집합을 \\(U\\)라 하자. 정수 호몰로지군 \\(H_4(U;\\mathbb Z)\\)의 비틀림 부분군의 위수를 구하라. 자명군의 위수는 \\(1\\)이다.",
      "Alexander 쌍대성으로 \\(H_4(U;\\mathbb Z)\\cong H^2(\\mathbb{RP}^2;\\mathbb Z)\\)이다. \\(H_2(\\mathbb{RP}^2;\\mathbb Z)=0\\), \\(H_1(\\mathbb{RP}^2;\\mathbb Z)=\\mathbb Z/2\\)이므로 보편계수정리에서 이 코호몰로지군은 \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/2,\\mathbb Z)\\cong\\mathbb Z/2\\)이다. 따라서 위수는 \\(2\\)이다."
    ],
    "en": [
      "Embed \\(\\mathbb{RP}^2\\) piecewise linearly in \\(S^7\\) and let \\(U\\) be its complement. Find the order of the torsion subgroup of \\(H_4(U;\\mathbb Z)\\). The trivial group has order \\(1\\). Enter an integer.",
      "Alexander duality gives \\(H_4(U;\\mathbb Z)\\cong H^2(\\mathbb{RP}^2;\\mathbb Z)\\). Since \\(H_2(\\mathbb{RP}^2;\\mathbb Z)=0\\) and \\(H_1(\\mathbb{RP}^2;\\mathbb Z)=\\mathbb Z/2\\), the universal coefficient theorem identifies this cohomology group with \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/2,\\mathbb Z)\\cong\\mathbb Z/2\\). The order is \\(2\\)."
    ]
  },
  "gt17.rourke.ch07.q09": {
    "source": [
      "닫힌 연결 PL 3차원 다양체가 정수 호몰로지 3-구면이면 반드시 단일연결이다.",
      "Poincaré 호몰로지 구면은 정수 호몰로지가 구면과 같지만 기본군은 위수 120인 이진 정이십면체군이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A closed connected PL 3-manifold with the integral homology of a 3-sphere must be simply connected.",
      "The Poincaré homology sphere has the integral homology of a sphere but fundamental group the binary icosahedral group of order 120.",
      "True",
      "False"
    ]
  }
});
