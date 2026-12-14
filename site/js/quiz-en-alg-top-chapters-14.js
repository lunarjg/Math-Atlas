// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at14.dk.ch10.q01": {
    "source": [
      "유리수 계수 Serre 호몰로지 스펙트럴 수열에서 밑공간이 \\(S^2\\), 섬유가 \\(S^3\\)이다. 전체공간의 5차 Betti 수는?",
      "\\((2,3)\\) 항은 들어오거나 나가는 가능한 비영 미분이 없어 살아남는다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "In the rational homological Serre spectral sequence with base \\(S^2\\) and fiber \\(S^3\\), what is the fifth Betti number of the total space?",
      "The term \\((2,3)\\) survives because no nonzero differential can enter or leave it.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "at14.dk.ch10.q02": {
    "source": [
      "아벨군 \\(H\\)의 여과 \\(0\\subset F_0H\\subset H\\)에서 두 연속 몫 \\(F_0H/0\\)과 \\(H/F_0H\\)가 모두 \\(\\mathbb Z/2\\)이다. 가능한 \\(H\\)는?",
      "위수 4인 두 아벨군 모두 이런 여과를 가진다. \\(\\mathbb Z/4\\)에서는 위수 2인 부분군을, \\((\\mathbb Z/2)^2\\)에서는 한 인자를 \\(F_0H\\)로 잡는다.",
      "\\(\\mathbb Z/4\\)만",
      "\\((\\mathbb Z/2)^2\\)만",
      "둘 다 가능",
      "둘 다 불가능"
    ],
    "en": [
      "An abelian group \\(H\\) has a filtration \\(0\\subset F_0H\\subset H\\) with both successive quotients \\(F_0H/0\\) and \\(H/F_0H\\) isomorphic to \\(\\mathbb Z/2\\). Which describes the possibilities for \\(H\\)?",
      "Both abelian groups of order four admit such a filtration. In \\(\\mathbb Z/4\\) use the subgroup of order two, and in \\((\\mathbb Z/2)^2\\) use one factor.",
      "Only \\(\\mathbb Z/4\\)",
      "Only \\((\\mathbb Z/2)^2\\)",
      "Both are possible",
      "Neither is possible"
    ]
  },
  "at14.dk.ch10.q03": {
    "source": [
      "유리수 계수의 제1사분면 호몰로지 스펙트럴 수열에서 총차수 2인 \\(E^2\\) 항이 \\(E^2_{0,2}\\cong\\mathbb Q^4\\) 하나뿐이다. \\(d_2:E^2_{2,1}\\to E^2_{0,2}\\)의 랭크가 3이면 \\(\\dim_{\\mathbb Q}E^3_{0,2}\\)는? 정수로 입력하시오.",
      "\\((0,2)\\)에서 나가는 \\(d_2\\)는 공역의 가로 차수가 음수라 0이다. 따라서 \\(E^3_{0,2}\\)는 4차원 공간을 들어오는 미분의 3차원 상으로 나눈 것이므로 차원은 1이다."
    ],
    "en": [
      "In a first-quadrant homological spectral sequence over \\(\\mathbb Q\\), the only nonzero \\(E^2\\)-term of total degree 2 is \\(E^2_{0,2}\\cong\\mathbb Q^4\\). If \\(d_2:E^2_{2,1}\\to E^2_{0,2}\\) has rank 3, what is \\(\\dim_{\\mathbb Q}E^3_{0,2}\\)? Enter an integer.",
      "The outgoing \\(d_2\\) is zero because its target column is negative. Thus \\(E^3_{0,2}\\) is the four-dimensional term modulo the three-dimensional image of the incoming differential, leaving dimension 1."
    ]
  },
  "at14.dk.ch10.q04": {
    "source": [
      "유한 여과를 가진 사슬복합체 사이의 여과 보존 사상이 \\(E^2\\)에서 동형이다. 무엇이 보장되는가?",
      "후속 페이지에서도 동형이며 유한 여과에 대한 짧은 완전열의 귀납으로 호몰로지 동형을 얻는다.",
      "호몰로지 동형",
      "사슬군별 동형",
      "여과 단계별 사슬군 동형",
      "사슬 미분이 모두 0"
    ],
    "en": [
      "A filtration-preserving map between finitely filtered chain complexes induces an isomorphism on \\(E^2\\). What is guaranteed?",
      "All later pages are isomorphic, and induction on the finite filtrations gives a homology isomorphism.",
      "A homology isomorphism",
      "An isomorphism of chain groups in every degree",
      "An isomorphism of chain groups at every filtration level",
      "All chain differentials vanish"
    ]
  },
  "at14.dk.ch10.q05": {
    "source": [
      "제1사분면 호몰로지 스펙트럴 수열에서는 \\(d_3:E^3_{2,1}\\to E^3_{0,3}\\)가 비영일 수 있다.",
      "호몰로지 \\(d_3\\)의 이중차수는 \\((-3,2)\\)이다. \\((2,1)\\)에서 나가는 \\(d_3\\)의 위치는 \\((-1,3)\\)이고 제1사분면 밖이므로 미분은 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A first-quadrant homological spectral sequence can have a nonzero \\(d_3:E^3_{2,1}\\to E^3_{0,3}\\).",
      "A homological \\(d_3\\) has bidegree \\((-3,2)\\). From \\((2,1)\\) it lands at \\((-1,3)\\), outside the first quadrant, and must vanish.",
      "True",
      "False"
    ]
  },
  "at14.dk.ch10.q06": {
    "source": [
      "섬유화 \\(S^1\\to E\\to S^2\\)의 정수 호몰로지 Serre 수열에서 \\(H_1(E)=\\mathbb Z/5\\)이다. 가능한 transgression \\(d_2:E^2_{2,0}\\to E^2_{0,1}\\)은?",
      "유일한 1차 항의 몫이 5차 순환군이므로 정수 사이의 미분은 절댓값 5인 곱셈이다.",
      "0",
      "\\(\\pm1\\)",
      "\\(\\pm25\\)",
      "\\(\\pm5\\)"
    ],
    "en": [
      "For a fibration \\(S^1\\to E\\to S^2\\), suppose \\(H_1(E)=\\mathbb Z/5\\). What can the integral homological transgression \\(d_2:E^2_{2,0}\\to E^2_{0,1}\\) be?",
      "The sole total-degree-one term has cokernel of order five, so the differential is multiplication by an integer of absolute value five.",
      "0",
      "\\(\\pm1\\)",
      "\\(\\pm25\\)",
      "\\(\\pm5\\)"
    ]
  },
  "at14.dk.ch10.q07": {
    "source": [
      "섬유화 \\(T^2\\to E\\to S^2\\)의 유리수 계수 코호몰로지 Serre 스펙트럴 수열에서 \\(d_2:E_2^{0,1}\\to E_2^{2,0}\\)가 전사이다. \\(b_2(E)\\)는? 정수로 입력하시오.",
      "기저를 \\(a,b\\)로 잡아 \\(d_2a=u,d_2b=0\\)으로 두면 \\(d_2(ab)=ub\\ne0\\)이다. 총차수 2의 두 항이 모두 사라진다."
    ],
    "en": [
      "For a fibration \\(T^2\\to E\\to S^2\\) over the rationals, the cohomological Serre differential \\(d_2:E_2^{0,1}\\to E_2^{2,0}\\) is surjective. Find \\(b_2(E)\\). Enter an integer.",
      "Choose a basis \\(a,b\\) with \\(d_2a=u,d_2b=0\\). Then \\(d_2(ab)=ub\\ne0\\). Both total-degree-two terms disappear."
    ]
  },
  "at14.dk.ch10.q08": {
    "source": [
      "\\(S^2\\) 위의 두 원다발 사이에 밑공간 항등사상을 덮는 다발 사상이 있고 섬유에서 차수 3이다. 정수 호몰로지 transgression이 정의역 다발에서는 \\(m\\)배, 공역 다발에서는 \\(n\\)배라면 필요한 관계는?",
      "자연성 사각형에서 정의역 밑공간 항은 항등, 공역 섬유 항은 3배이므로 \\(n=3m\\)이다.",
      "\\(m=3n\\)",
      "\\(n=3m\\)",
      "\\(n=m+3\\)",
      "\\(mn=3\\)"
    ],
    "en": [
      "A map between two circle bundles over \\(S^2\\) covers the identity and has degree three on fibers. If their integral homological transgressions are multiplication by \\(m\\) for the source bundle and \\(n\\) for the target bundle, what relation is necessary?",
      "In the naturality square the base term maps by the identity and the fiber term by multiplication by three, giving \\(n=3m\\).",
      "\\(m=3n\\)",
      "\\(n=3m\\)",
      "\\(n=m+3\\)",
      "\\(mn=3\\)"
    ]
  },
  "at14.dk.ch10.q09": {
    "source": [
      "\\(S^1\\) 위의 \\(T^2\\) 다발의 모노드로미가 \\(H_1(T^2;\\mathbb Q)\\)에서 \\(\\mathrm{diag}(-1,1)\\)이다. 전체공간의 총 유리수 Betti 수는? 정수로 입력하시오.",
      "섬유의 0,1,2차에서 불변공간 차원은 1,1,0이다. 원 위의 국소계수 호몰로지 0차와 1차는 각각 여핵과 핵이며 차원이 같다. 미분은 없으므로 합은 4이다."
    ],
    "en": [
      "A torus bundle over \\(S^1\\) has monodromy \\(\\mathrm{diag}(-1,1)\\) on \\(H_1(T^2;\\mathbb Q)\\). Find the total rational Betti number of its total space. Enter an integer.",
      "The invariant dimensions in fiber degrees zero, one, and two are 1, 1, 0. Over the circle, local-coefficient homology in degrees zero and one is the cokernel and kernel, of equal dimension. No differentials occur, giving four."
    ]
  },
  "at14.dk.ch11.q01": {
    "source": [
      "유한 그래프에서 끝점 차수가 1인 간선과 그 끝점을 제거한다. 이 연산은?",
      "끝점은 간선의 자유 면이므로 기본 수축이다.",
      "기본 수축",
      "기본 팽창",
      "일반적으로 호모토피 유형 변경",
      "항상 연결성 파괴"
    ],
    "en": [
      "In a finite graph, an edge with a valence-one endpoint is removed together with that endpoint. What is this operation?",
      "The endpoint is a free face of the edge, so this is an elementary collapse.",
      "Elementary collapse",
      "Elementary expansion",
      "Generally changes homotopy type",
      "Always destroys connectivity"
    ]
  },
  "at14.dk.ch11.q02": {
    "source": [
      "정점 8개인 유한 나무를 한 정점으로 기본 수축하는 데 필요한 수축 횟수는? 정수로 입력하시오.",
      "각 수축은 정점 하나와 간선 하나를 제거한다."
    ],
    "en": [
      "How many elementary collapses are needed to reduce a finite tree with eight vertices to a single vertex? Enter an integer.",
      "Each collapse removes one vertex and one edge."
    ]
  },
  "at14.dk.ch11.q03": {
    "source": [
      "유한 연결 CW 복합체 사이의 호모토피 동치 \\(f:X\\to Y\\)에서 Whitehead torsion은 어느 군의 원소인가?",
      "공역 기본군의 군환 K1을 자명한 단원들로 나눈 Whitehead 군에 속한다.",
      "\\(H_1(Y;\\mathbb Z)\\)",
      "\\(\\pi_2(Y)\\)",
      "\\(\\mathrm{Wh}(\\pi_1Y)\\)",
      "\\(H^2(X;\\mathbb Z)\\)"
    ],
    "en": [
      "For a homotopy equivalence \\(f:X\\to Y\\) of finite connected CW complexes, in which group does its Whitehead torsion lie?",
      "It lies in the Whitehead group of the target fundamental group, obtained from group-ring K1 by quotienting out trivial units.",
      "\\(H_1(Y;\\mathbb Z)\\)",
      "\\(\\pi_2(Y)\\)",
      "\\(\\mathrm{Wh}(\\pi_1Y)\\)",
      "\\(H^2(X;\\mathbb Z)\\)"
    ]
  },
  "at14.dk.ch11.q04": {
    "source": [
      "연결일 필요가 없는 유한 CW 복합체에서 기본 수축을 한 번 하면 오일러 특성은 변하지 않는다.",
      "기본 수축은 차원이 하나 차이 나는 셀 두 개를 제거한다. 오일러 특성의 교대합에서 두 기여가 상쇄된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A single elementary collapse of a finite CW complex preserves its Euler characteristic even if the complex is disconnected.",
      "An elementary collapse removes two cells of consecutive dimensions. Their contributions cancel in the alternating sum for the Euler characteristic.",
      "True",
      "False"
    ]
  },
  "at14.dk.ch11.q05": {
    "source": [
      "수축 가능한 유한 단체 복합체 \\(X\\)가 자유 면을 하나도 갖지 않고 한 점도 아니다. 첫 기본 수축 가능 여부와 점과의 단순 호모토피 동치 여부는?",
      "자유 면이 없어 기본 수축을 시작할 수 없다. 반면 수축 가능하므로 기본군이 자명하고, 자명군의 Whitehead 군이 0이므로 점으로 가는 호모토피 동치는 단순하다. 던스 모자의 삼각분할이 이런 예이다.",
      "첫 수축 가능, 점과 단순 호모토피 동치",
      "첫 수축 가능, 점과 단순 호모토피 동치 아님",
      "첫 수축 불가능, 점과 단순 호모토피 동치 아님",
      "첫 수축 불가능, 점과 단순 호모토피 동치"
    ],
    "en": [
      "Let \\(X\\) be a contractible finite simplicial complex with no free face, and suppose it is not a single point. Can it begin an elementary collapse, and is it simple homotopy equivalent to a point?",
      "There is no free face, so no elementary collapse can begin. Contractibility makes the fundamental group trivial; its Whitehead group is zero, so the equivalence to a point is simple. A triangulated dunce hat gives an example.",
      "Can begin a collapse and is simple homotopy equivalent to a point",
      "Can begin a collapse but is not simple homotopy equivalent to a point",
      "Cannot begin a collapse and is not simple homotopy equivalent to a point",
      "Cannot begin a collapse but is simple homotopy equivalent to a point"
    ]
  },
  "at14.dk.ch11.q06": {
    "source": [
      "유한 연결 CW 복합체의 호모토피 동치 \\(f:X\\to Y\\), \\(g:Y\\to Z\\)에 대해 \\(\\tau(f)=a\\), \\(\\tau(g)=-g_*a\\)이다. 무엇이 성립하는가?",
      "합성 공식으로 합성의 torsion은 0이다. 개별 torsion의 소멸은 필요하지 않다.",
      "두 사상 모두 반드시 단순하다",
      "합성은 단순하다",
      "합성은 호모토피 동치가 아니다",
      "반드시 a=0이다"
    ],
    "en": [
      "For homotopy equivalences \\(f:X\\to Y\\), \\(g:Y\\to Z\\) of finite connected CW complexes, suppose \\(\\tau(f)=a\\) and \\(\\tau(g)=-g_*a\\). What follows?",
      "The composition formula gives zero torsion for the composite; the individual torsions need not vanish.",
      "Both maps must be simple",
      "The composite is simple",
      "The composite is not a homotopy equivalence",
      "Necessarily a=0"
    ]
  },
  "at14.dk.ch11.q07": {
    "source": [
      "유한 연결 CW 쌍 \\((Y,X)\\)에서 \\(X\\)에 상대 2-셀 3개, 상대 3-셀 3개만 붙였다. 포함이 호모토피 동치이고 상대 보편덮개 경계행렬이 \\(A\\)이다. 증대 사상을 각 성분에 적용하여 얻는 정수 행렬의 행렬식 절댓값은? 정수로 입력하시오.",
      "상대 보편피복 사슬복합체는 비순환이고 2차와 3차에만 사슬군이 있으므로 \\(A\\)는 가역이다. 증대 사상 \\(\\mathbb Z[\\pi_1Y]\\to\\mathbb Z\\)은 환 준동형이므로 정수 행렬의 행렬식은 \\(\\pm1\\)이다."
    ],
    "en": [
      "In a finite connected CW pair \\((Y,X)\\), only three relative 2-cells and three relative 3-cells are attached. The inclusion is a homotopy equivalence and the relative universal-cover boundary matrix is \\(A\\). What is the absolute determinant of its augmentation matrix? Enter an integer.",
      "The relative universal-cover complex is acyclic and supported only in degrees 2 and 3, so \\(A\\) is invertible. Augmentation \\(\\mathbb Z[\\pi_1Y]\\to\\mathbb Z\\) is a ring homomorphism, hence the augmented matrix is invertible over the integers with determinant \\(\\pm1\\)."
    ]
  },
  "at14.dk.ch11.q08": {
    "source": [
      "유한 연결 CW 복합체의 포함 \\(X\\hookrightarrow Y\\)가 기본군 동형과 정수 호몰로지 동형을 유도한다. 호모토피 동치를 보장하기 위해 추가로 충분한 조건은?",
      "보편덮개 사이의 호몰로지 동형은 단일연결 공간에 대한 Whitehead 정리로 호모토피 동치를 주며 원래 사상도 약한 동치가 된다.",
      "보편덮개에서 호몰로지 동형",
      "Euler 지표 일치",
      "같은 수의 정점",
      "기본군의 아벨화 일치"
    ],
    "en": [
      "An inclusion \\(X\\hookrightarrow Y\\) of finite connected CW complexes induces isomorphisms on fundamental groups and integral homology. Which additional condition suffices to guarantee a homotopy equivalence?",
      "A homology isomorphism on universal covers gives a homotopy equivalence by the simply connected Whitehead theorem, hence the original map is a weak equivalence.",
      "A homology isomorphism on universal covers",
      "Equal Euler characteristics",
      "Equal numbers of vertices",
      "Isomorphic abelianizations of fundamental groups"
    ]
  },
  "at14.dk.ch11.q09": {
    "source": [
      "유한 연결 CW 복합체 \\(X\\)의 Whitehead 군이 \\(\\mathbb Z\\)라고 하자. 자기 호모토피 동치 \\(f\\)가 이 군에 -1배로 작용하고 \\(\\tau(f)=7\\)이다. \\(\\tau(f^5)\\)를 정수로 구하라.",
      "합성 공식으로 \\(\\tau(f^5)=\\sum_{j=0}^{4} f_*^j\\tau(f)=7-7+7-7+7=7\\)이다."
    ],
    "en": [
      "Suppose a finite connected CW complex \\(X\\) has Whitehead group \\(\\mathbb Z\\). A self-homotopy equivalence \\(f\\) acts by multiplication by -1 on this group and has \\(\\tau(f)=7\\). Find the integer \\(\\tau(f^5)\\). Enter an integer.",
      "The composition formula gives \\(\\tau(f^5)=\\sum_{j=0}^{4} f_*^j\\tau(f)=7-7+7-7+7=7\\)."
    ]
  }
});
