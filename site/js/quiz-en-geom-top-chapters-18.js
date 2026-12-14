// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gt18.ratcliffe.ch09.q01": {
    "source": [
      "곡률 -1인 닫힌 가향 종수 3 곡면의 넓이는?",
      "Gauss–Bonnet에 의해 넓이는 \\(-2\\pi(2-6)=8\\pi\\)이다.",
      "\\(2\\pi\\)",
      "\\(4\\pi\\)",
      "\\(8\\pi\\)",
      "\\(12\\pi\\)"
    ],
    "en": [
      "What is the area of a closed orientable genus-3 surface of curvature -1?",
      "Gauss–Bonnet gives \\(-2\\pi(2-6)=8\\pi\\).",
      "\\(2\\pi\\)",
      "\\(4\\pi\\)",
      "\\(8\\pi\\)",
      "\\(12\\pi\\)"
    ]
  },
  "gt18.ratcliffe.ch09.q02": {
    "source": [
      "닫힌 쌍곡곡면의 기본군에서 \\(C_3=\\mathbb Z/3\\mathbb Z\\)로 가는 전사의 핵에 대응하는 덮개를 취한다. 길이 \\(\\ell\\)인 단순 닫힌 측지선의 기본군 원소가 \\(C_3\\)의 생성원으로 가면, 그 측지선의 전체 역상은 어떤가?",
      "측지선을 한 바퀴 돌 때 덮개 층 세 개가 한 순환으로 바뀐다. 따라서 전체 역상은 하나의 닫힌 측지선이며, 세 번 돌아야 원래 층으로 돌아오므로 길이는 \\(3\\ell\\)이다.",
      "길이 \\(\\ell\\)인 측지선 세 개",
      "길이 \\(3\\ell\\)인 측지선 한 개",
      "길이 \\(\\ell\\)인 측지선 한 개",
      "길이 \\(3\\ell\\)인 측지선 세 개"
    ],
    "en": [
      "Take the cover of a closed hyperbolic surface corresponding to the kernel of a surjection of its fundamental group onto \\(C_3=\\mathbb Z/3\\mathbb Z\\). A simple closed geodesic of length \\(\\ell\\) maps to a generator of \\(C_3\\). What is its full preimage?",
      "One circuit of the geodesic permutes the three sheets in a single cycle. The full preimage is one closed geodesic, and it takes three circuits to return to the starting sheet, so its length is \\(3\\ell\\).",
      "Three geodesics of length \\(\\ell\\)",
      "One geodesic of length \\(3\\ell\\)",
      "One geodesic of length \\(\\ell\\)",
      "Three geodesics of length \\(3\\ell\\)"
    ]
  },
  "gt18.ratcliffe.ch09.q03": {
    "source": [
      "곡률 \\(-1\\)인 쌍곡평면에서 네 꼭짓점이 모두 이상 경계에 있고 사각형이 볼록하다. 이 이상 사각형의 넓이는?",
      "한 대각선으로 나누면 각이 모두 \\(0\\)인 이상 삼각형 두 개가 나온다. 각 삼각형의 넓이는 \\(\\pi\\)이므로 합은 \\(2\\pi\\)이다.",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(3\\pi\\)",
      "\\(4\\pi\\)"
    ],
    "en": [
      "A convex quadrilateral in the hyperbolic plane of curvature \\(-1\\) has all four vertices on the ideal boundary. What is its area?",
      "One diagonal splits it into two ideal triangles, each with all three angles equal to \\(0\\). Each triangle has area \\(\\pi\\), so the total is \\(2\\pi\\).",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(3\\pi\\)",
      "\\(4\\pi\\)"
    ]
  },
  "gt18.ratcliffe.ch09.q04": {
    "source": [
      "팔각형 하나의 변들을 네 쌍으로 붙여 닫힌 곡면을 얻었다. 여덟 꼭짓점이 모두 한 점으로 동일시되고 각 변의 내부는 지정된 짝의 내부하고만 동일시된다. 결과 곡면의 Euler 특성을 구하라. 답은 정수로 입력하라.",
      "몫의 셀 구조에는 꼭짓점 \\(1\\)개, 변 \\(4\\)개, 면 \\(1\\)개가 있으므로 Euler 특성은 \\(1-4+1=-2\\)이다."
    ],
    "en": [
      "Glue the sides of one octagon in four pairs to obtain a closed surface. All eight vertices are identified to a single point, and the interior of each edge is identified only with the interior of its paired edge. Find the Euler characteristic of the resulting surface. Enter an integer.",
      "The quotient cell structure has one vertex, four edges, and one face, so its Euler characteristic is \\(1-4+1=-2\\)."
    ]
  },
  "gt18.ratcliffe.ch09.q05": {
    "source": [
      "곡률 -1인 닫힌 가향 곡면의 모든 비자명한 자유 호모토피류에는 유일한 닫힌 측지선이 존재한다. (매개화의 시작점은 무시한다.)",
      "각 비자명한 덱 변환은 쌍곡형이며 유일한 축을 갖는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nontrivial free homotopy class on a closed orientable surface of curvature -1 contains a unique closed geodesic, up to shifting its parameter.",
      "Every nonidentity deck transformation is hyperbolic and has a unique axis.",
      "True",
      "False"
    ]
  },
  "gt18.ratcliffe.ch09.q06": {
    "source": [
      "종수 2인 닫힌 가향 곡면의 연결 3겹 덮개를 한 점에서 뚫었다. 그 기본군은?",
      "덮개의 오일러 지표는 -6이므로 종수 4이다. 한 점을 제거하면 계수 8인 자유군을 얻는다.",
      "\\(\\mathbb Z^8\\)",
      "\\(F_6\\)",
      "\\(F_7\\)",
      "\\(F_8\\)"
    ],
    "en": [
      "A connected three-sheeted cover of a closed orientable genus-2 surface is punctured at one point. What is its fundamental group?",
      "The cover has Euler characteristic -6 and genus 4. Removing one point gives a free group of rank 8.",
      "\\(\\mathbb Z^8\\)",
      "\\(F_6\\)",
      "\\(F_7\\)",
      "\\(F_8\\)"
    ]
  },
  "gt18.ratcliffe.ch09.q07": {
    "source": [
      "유한 넓이의 완비 가향 쌍곡 곡면에 관한 다음 주장 중 거짓인 것은?",
      "세 점을 제거한 구면은 완비 유한 넓이 쌍곡 구조를 가지지만 콤팩트하지 않다. 나머지는 표준 곡면 및 쌍곡기하 정리이다.",
      "보편 덮개는 쌍곡평면이다.",
      "반드시 콤팩트하다.",
      "기본군은 비틀림이 없다.",
      "오일러 지표는 음수이다."
    ],
    "en": [
      "Which statement about complete orientable finite-area hyperbolic surfaces is false?",
      "The thrice-punctured sphere admits a complete finite-area hyperbolic metric but is not compact. The other statements are standard surface and hyperbolic geometry results.",
      "The universal cover is the hyperbolic plane.",
      "It must be compact.",
      "Its fundamental group is torsion-free.",
      "Its Euler characteristic is negative."
    ]
  },
  "gt18.ratcliffe.ch09.q08": {
    "source": [
      "닫힌 비유향 종수 \\(5\\) 곡면의 방향 이중 덮개를 \\(\\widetilde S\\)라 하고, 비항등 덮개변환을 \\(\\tau\\)라 하자. 유리수 계수 \\(H_1(\\widetilde S;\\mathbb Q)\\)에 작용하는 \\(\\tau_*\\)의 대각합을 구하라. 답은 정수로 입력하라.",
      "기저 곡면의 Euler 특성은 \\(2-5=-3\\)이고 첫 유리 Betti 수는 \\(4\\)이다. 이중 덮개의 Euler 특성은 \\(-6\\)이므로 유향 덮개의 첫 Betti 수는 \\(8\\)이다. 유리수 계수에서 두 층에 대한 평균화로 \\(+1\\) 고유공간은 기저의 첫 호몰로지와 동형이므로 그 차원은 \\(4\\)이다. 나머지 \\(4\\)차원은 \\(-1\\) 고유공간이어서 대각합은 \\(0\\)이다."
    ],
    "en": [
      "Let \\(\\widetilde S\\) be the orientation double cover of a closed nonorientable surface of genus \\(5\\), and let \\(\\tau\\) be its nonidentity deck transformation. Find the trace of \\(\\tau_*\\) on \\(H_1(\\widetilde S;\\mathbb Q)\\). Enter an integer.",
      "The base has Euler characteristic \\(2-5=-3\\) and first rational Betti number \\(4\\). The double cover has Euler characteristic \\(-6\\) and is orientable, so its first Betti number is \\(8\\). Over \\(\\mathbb Q\\), averaging over the two sheets identifies the \\(+1\\) eigenspace with the first homology of the base; its dimension is \\(4\\). The other four dimensions form the \\(-1\\) eigenspace, giving trace \\(0\\)."
    ]
  },
  "gt18.ratcliffe.ch09.q09": {
    "source": [
      "종수 4인 닫힌 가향 쌍곡 곡면을 분리 단순 닫힌 측지선 하나로 자른다. 한 성분의 넓이가 \\(6\\pi\\)이면 다른 성분의 종수는? 답은 정수로 입력하라.",
      "첫 성분은 측지 경계 하나를 가지므로 오일러 지표 -3=1−2g에서 종수 2이다. 전체 종수 4에서 빼면 2이다."
    ],
    "en": [
      "Cut a closed orientable genus-4 hyperbolic surface of curvature -1 along a separating simple closed geodesic. If one component has area \\(6\\pi\\), what is the genus of the other? Enter an integer.",
      "The first component has one geodesic boundary and Euler characteristic -3=1−2g, hence genus 2. Subtracting from the total genus 4 gives 2."
    ]
  },
  "gt18.ratcliffe.ch10.q01": {
    "source": [
      "비틀림 없는 이산군 \\(\\Gamma<\\mathrm{Isom}^+(\\mathbb H^3)\\)의 몫의 기본군은?",
      "작용은 자유이고 제대로 불연속적이며 쌍곡공간은 단일연결이다.",
      "\\(\\Gamma\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{1\\}\\)",
      "\\(\\Gamma\\times\\mathbb Z\\)"
    ],
    "en": [
      "What is the fundamental group of the quotient by a discrete torsion-free group \\(\\Gamma<\\mathrm{Isom}^+(\\mathbb H^3)\\)?",
      "The action is free and properly discontinuous, and hyperbolic space is simply connected.",
      "\\(\\Gamma\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{1\\}\\)",
      "\\(\\Gamma\\times\\mathbb Z\\)"
    ]
  },
  "gt18.ratcliffe.ch10.q02": {
    "source": [
      "상반공간 모형에서 수평면 위의 두 독립적인 평행이동이 생성하는 군에 의한 수평면의 몫은?",
      "두 평행이동은 평면 격자를 생성하므로 몫은 평탄 토러스이다.",
      "구면",
      "원통",
      "토러스",
      "뫼비우스 띠"
    ],
    "en": [
      "In the upper half-space model, what is the quotient of a horizontal horosphere by two independent horizontal translations?",
      "The translations generate a planar lattice, so the quotient is a flat torus.",
      "Sphere",
      "Cylinder",
      "Torus",
      "Möbius band"
    ]
  },
  "gt18.ratcliffe.ch10.q03": {
    "source": [
      "닫힌 가향 쌍곡 3-다양체의 기본군에서 항등원이 아닌 원소의 등거리변환 유형은?",
      "자유 작용은 타원형을 배제하고 콤팩트 몫은 포물형을 배제한다.",
      "타원형",
      "록소드롬형",
      "포물형",
      "반사"
    ],
    "en": [
      "Which isometry type occurs for every nonidentity element of the fundamental group of a closed orientable hyperbolic 3-manifold?",
      "Freeness excludes elliptic elements, and compactness excludes parabolic elements.",
      "Elliptic",
      "Loxodromic",
      "Parabolic",
      "Reflection"
    ]
  },
  "gt18.ratcliffe.ch10.q04": {
    "source": [
      "곡률 \\(-1\\)의 상반공간에서 수평 평행이동 격자로 나눈 첨점의 높이 \\(1\\) 단면 넓이가 \\(16\\)이다. 높이 \\(t\\ge2\\)인 끝부분의 쌍곡 부피를 구하라. 답은 정수로 입력하라.",
      "높이 \\(t\\)의 수평 면적은 \\(16/t^2\\)이고 수직 길이 요소는 \\(dt/t\\)이다. 따라서 부피는 \\(\\int_2^\\infty 16t^{-3}\\,dt=2\\)이다."
    ],
    "en": [
      "In curvature-\\(-1\\) upper half-space, quotient by a horizontal translation lattice so the cusp cross-section at height \\(1\\) has area \\(16\\). Find the hyperbolic volume of the end above height \\(t=2\\). Enter an integer.",
      "The horizontal area at height \\(t\\) is \\(16/t^2\\), and the vertical length element is \\(dt/t\\). Thus the volume is \\(\\int_2^\\infty 16t^{-3}\\,dt=2\\)."
    ]
  },
  "gt18.ratcliffe.ch10.q05": {
    "source": [
      "완비 쌍곡 3-다양체의 보편 덮개는 축약 가능하다.",
      "보편 덮개는 쌍곡 3-공간이며 이는 유클리드 3-공간과 위상동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The universal cover of a complete hyperbolic 3-manifold is contractible.",
      "The universal cover is hyperbolic 3-space, homeomorphic to Euclidean 3-space.",
      "True",
      "False"
    ]
  },
  "gt18.ratcliffe.ch10.q06": {
    "source": [
      "닫힌 가향 쌍곡 3-다양체의 기본군에 대해 반드시 배제되는 성질은?",
      "비자명한 원소는 록소드롬형이고 그 중심화군은 이산성과 자유 작용에 의해 무한 순환군이다. 따라서 계수 2인 자유 아벨 부분군은 없다. 나머지 성질은 모두 성립한다.",
      "유한 생성",
      "비틀림 없음",
      "무한 순환 부분군을 포함함",
      "\\(\\mathbb Z^2\\) 부분군을 포함함"
    ],
    "en": [
      "Which of the following group properties is necessarily excluded for the fundamental group of a closed orientable hyperbolic 3-manifold?",
      "Nonidentity elements are loxodromic and their centralizers are infinite cyclic by discreteness and freeness. Thus no rank-two free abelian subgroup exists. The other properties all hold.",
      "Finitely generated",
      "Torsion-free",
      "Contains an infinite cyclic subgroup",
      "Contains a subgroup \\(\\mathbb Z^2\\)"
    ]
  },
  "gt18.ratcliffe.ch10.q07": {
    "source": [
      "닫힌 연결 쌍곡 \\(3\\)-다양체 \\(M\\)의 덮개 \\(N\\)은 자연사상 \\(\\pi_1(M)\\to H_1(M;\\mathbb F_2)\\)의 핵으로 정해진다. \\(M\\)의 자기동형에 관하여 반드시 성립하는 것은?",
      "자연성 때문에 기본군의 임의의 자기동형이 주어진 핵을 보존한다. Mostow 강성으로 자기호모토피 동치의 작용은 등거리변환으로 실현되고, 덮개 올림 판정에 따라 그 등거리변환은 \\(N\\)으로 등거리 올림을 갖는다.",
      "모든 자기호모토피 동치는 \\(N\\)으로 올릴 수 있는 등거리변환과 호모토픽이다.",
      "방향을 뒤집는 등거리변환은 \\(N\\)에 올릴 수 없다.",
      "자기 등거리변환을 올리려면 \\(N=M\\)이어야 한다.",
      "기본군에 자명하게 작용하는 등거리변환만 올릴 수 있다."
    ],
    "en": [
      "For a closed connected hyperbolic \\(3\\)-manifold \\(M\\), let \\(N\\) be the cover determined by the kernel of the natural map \\(\\pi_1(M)\\to H_1(M;\\mathbb F_2)\\). What must hold about self-equivalences of \\(M\\)?",
      "Naturality makes the kernel invariant under every automorphism of the fundamental group. By Mostow rigidity a self-homotopy equivalence is homotopic to an isometry. The covering-space lifting criterion then gives an isometric lift of that isometry to \\(N\\).",
      "Every self-homotopy equivalence is homotopic to an isometry that lifts to \\(N\\).",
      "An orientation-reversing self-isometry cannot lift to \\(N\\).",
      "A self-isometry can lift only when \\(N=M\\).",
      "Only isometries acting trivially on the fundamental group can lift."
    ]
  },
  "gt18.ratcliffe.ch10.q08": {
    "source": [
      "한 첨점을 가진 가향 유한 부피 쌍곡 3-다양체의 기본군에서 전사 \\(\\phi:\\Gamma\\to\\mathbb Z/12\\mathbb Z\\)가 주어진다. 첨점 부분군의 상이 4로 생성될 때 핵에 대응하는 연결 덮개의 첨점 수는? 답은 정수로 입력하라.",
      "첨점의 원상 성분은 몫군에서 첨점 부분군 상의 잉여류에 대응한다. 상의 크기는 3이므로 12/3=4이다."
    ],
    "en": [
      "For an orientable one-cusped finite-volume hyperbolic 3-manifold, let \\(\\phi:\\Gamma\\to\\mathbb Z/12\\mathbb Z\\) be surjective. If the image of the cusp subgroup is generated by 4, how many cusps does the connected cover corresponding to the kernel have? Enter an integer.",
      "Lifted cusp components correspond to cosets of the cusp subgroup image in the quotient group. Its order is 3, so 12/3=4."
    ]
  },
  "gt18.ratcliffe.ch10.q09": {
    "source": [
      "연결 유향 유한부피 쌍곡 \\(3\\)-다양체의 첨점이 세 개이고, 각각의 단면이 원환면이라 하자. 첨점을 잘라 얻은 콤팩트 코어 \\(M\\)에서 포함 사상 \\(H_1(\\partial M;\\mathbb Q)\\to H_1(M;\\mathbb Q)\\)의 상의 차원을 구하라. 답은 정수로 입력하라.",
      "\\(b_2(M)=b_1(M)-1\\)인데, 경계가 원환면들이어서 \\(\\chi(M)=0\\)이고 \\(b_3(M)=0\\)이기 때문이다. 쌍의 긴 완전열에서 \\(H_2(\\partial M)\\to H_2(M)\\)의 상은 차원 \\(2\\)이다. 실제로 경계의 기본류 세 개 사이의 관계는 상대 기본류의 경계로 주어지는 하나뿐이다. 따라서 \\(H_2(M)\\to H_2(M,\\partial M)\\)의 랭크는 \\(b_1(M)-3\\)이다. Poincaré–Lefschetz 쌍대성으로 상대 공간의 차원이 \\(b_1(M)\\)이므로 \\(H_2(M,\\partial M)\\to H_1(\\partial M)\\)의 상은 차원 \\(3\\)이다. 완전성으로 포함 사상의 핵이 이 상이고, \\(H_1(\\partial M)\\)의 차원은 \\(6\\)이므로 요구한 랭크는 \\(3\\)이다."
    ],
    "en": [
      "A connected oriented finite-volume hyperbolic \\(3\\)-manifold has three cusps, each with torus cross-section. Truncate the cusps to form a compact core \\(M\\). Find the dimension of the image of \\(H_1(\\partial M;\\mathbb Q)\\to H_1(M;\\mathbb Q)\\). Enter an integer.",
      "We have \\(b_2(M)=b_1(M)-1\\) because the torus boundary gives \\(\\chi(M)=0\\) and \\(b_3(M)=0\\). In the pair sequence the image of \\(H_2(\\partial M)\\to H_2(M)\\) has dimension \\(2\\), since the boundary of the relative fundamental class is the only relation between the three boundary fundamental classes. Thus \\(H_2(M)\\to H_2(M,\\partial M)\\) has rank \\(b_1(M)-3\\). By Poincaré–Lefschetz duality the relative group has dimension \\(b_1(M)\\), so the next arrow to \\(H_1(\\partial M)\\) has image of dimension \\(3\\). This image is the kernel of inclusion, whose domain has dimension \\(6\\), so inclusion has rank \\(3\\)."
    ]
  }
});
