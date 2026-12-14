// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "kt05.srinivas.ch02.q01": {
    "source": [
      "연결 CW 복합체 X의 완전 정규부분군 P에 대한 plus construction의 기본군은?",
      "기본군에서 P를 죽인다. 따라서 \\(\\pi_1(X^+)=\\pi_1(X)/P\\).",
      "P",
      "\\(\\pi_1(X)/P\\)",
      "\\(\\pi_1(X)\\)",
      "항상 자명군"
    ],
    "en": [
      "What is the fundamental group of the plus construction of a connected CW complex X with respect to a perfect normal subgroup P?",
      "The construction kills P in the fundamental group, giving \\(\\pi_1(X^+)=\\pi_1(X)/P\\).",
      "P",
      "\\(\\pi_1(X)/P\\)",
      "\\(\\pi_1(X)\\)",
      "Always the trivial group"
    ]
  },
  "kt05.srinivas.ch02.q02": {
    "source": [
      "연결 CW 복합체 \\(X\\)에 하나 이상의 2차원 셀만 붙여 \\(Y\\)를 얻었다. 포함 \\(X\\to Y\\)가 plus 구성이 될 수 없는 이유는?",
      "상대 사슬 복합체에는 2차에만 비영 자유 아벨군이 있으므로 \\(H_2(Y,X;\\mathbb Z)\\ne0\\)이다. 반면 plus 구성은 정수 호몰로지 동형을 유도하므로 상대 호몰로지가 소멸해야 한다.",
      "2차원 셀은 기본군을 바꿀 수 없다.",
      "연결성은 셀을 붙이면 보존되지 않는다.",
      "\\(H_2(Y,X;\\mathbb Z)\\)가 0이 아니다.",
      "부분복합체 포함은 연속 사상이 아니다."
    ],
    "en": [
      "Let \\(Y\\) be obtained from a connected CW complex \\(X\\) by attaching at least one 2-cell and no other cells. Why can the inclusion \\(X\\to Y\\) not be a plus construction?",
      "The relative cellular chain complex is nonzero free abelian in degree 2 and zero elsewhere, so \\(H_2(Y,X;\\mathbb Z)\\ne0\\). A plus construction induces an integral homology isomorphism and thus has zero relative homology.",
      "A 2-cell cannot change the fundamental group.",
      "Attaching cells does not preserve connectedness.",
      "\\(H_2(Y,X;\\mathbb Z)\\) is nonzero.",
      "The inclusion of a subcomplex is not continuous."
    ]
  },
  "kt05.srinivas.ch02.q03": {
    "source": [
      "완전군 P의 아벨화는?",
      "정의상 \\(P=[P,P]\\)이다.",
      "자명군",
      "P 자체 (항상)",
      "무한 순환군",
      "위수 2인 군"
    ],
    "en": [
      "What is the abelianization of a perfect group P?",
      "By definition, \\(P=[P,P]\\).",
      "Trivial group",
      "P itself (always)",
      "Infinite cyclic group",
      "Group of order 2"
    ]
  },
  "kt05.srinivas.ch02.q04": {
    "source": [
      "\\(H_2(X;\\mathbb Z)\\cong\\mathbb Z^4\\oplus\\mathbb Z/3\\)이다. plus construction 이후 제2 Betti 수는? 답은 정수로 입력하라.",
      "호몰로지가 보존되고 자유부분의 계수는 4이다."
    ],
    "en": [
      "Suppose \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z^4\\oplus\\mathbb Z/3\\). What is the second Betti number after the plus construction? Enter an integer.",
      "Homology is preserved, and the free rank is 4."
    ]
  },
  "kt05.srinivas.ch02.q05": {
    "source": [
      "\\(\\pi_1(X)=A_5\\times C_7\\)이고 P는 첫 번째 인자이다. plus construction 이후 기본군의 위수는? 답은 정수로 입력하라.",
      "완전군 \\(A_5\\)를 죽이면 \\(C_7\\)이 남는다."
    ],
    "en": [
      "Let \\(\\pi_1(X)=A_5\\times C_7\\), and let P be the first factor. What is the order of the fundamental group after the plus construction? Enter an integer.",
      "Killing the perfect group \\(A_5\\) leaves \\(C_7\\)."
    ]
  },
  "kt05.srinivas.ch02.q06": {
    "source": [
      "연결 CW 복합체 X의 기본군 G가 완전군이고 \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/5\\)이다. G 전체에 대한 plus construction의 제2 호모토피군은?",
      "결과 공간은 단일연결이고 호몰로지가 보존된다. Hurewicz 정리를 적용한다.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/25\\)",
      "\\(\\mathbb Z/5\\)"
    ],
    "en": [
      "Let X be a connected CW complex with perfect fundamental group G and \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/5\\). What is the second homotopy group of the plus construction with respect to G?",
      "The resulting space is simply connected and has unchanged homology. Apply the Hurewicz theorem.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/25\\)",
      "\\(\\mathbb Z/5\\)"
    ]
  },
  "kt05.srinivas.ch02.q07": {
    "source": [
      "연결 CW 복합체 X에서 정규부분군 N을 죽이는 사상이 정수 호몰로지 동형을 유도한다고 하자. 반드시 성립하는 조건은?",
      "제1 호몰로지는 기본군의 아벨화이다. 몫 사상의 아벨화가 단사이므로 \\(N\\subseteq[G,G]\\)이다. 여기서 \\(G=\\pi_1(X)\\)이다.",
      "N은 자명하다",
      "\\(N\\subseteq[G,G]\\)",
      "G는 아벨군이다",
      "N은 유한하다"
    ],
    "en": [
      "Suppose a map from a connected CW complex X induces the quotient by a normal subgroup N on fundamental groups and an integral homology isomorphism. Which condition must hold?",
      "First homology is the abelianization of the fundamental group. Injectivity on abelianizations forces \\(N\\subseteq[G,G]\\), where \\(G=\\pi_1(X)\\).",
      "N is trivial",
      "\\(N\\subseteq[G,G]\\)",
      "G is abelian",
      "N is finite"
    ]
  },
  "kt05.srinivas.ch02.q08": {
    "source": [
      "유한 연결 CW 복합체 X에 2-셀 8개와 3-셀 m개만 붙여 plus construction Y를 얻었다. \\(m-10\\)을 구하여라. 답은 정수로 입력하라.",
      "호몰로지 보존으로 Euler 특성이 같다. 따라서 \\(8-m=0\\)이고 답은 -2이다."
    ],
    "en": [
      "A plus construction Y of a finite connected CW complex X is obtained by attaching only eight 2-cells and m 3-cells. Find \\(m-10\\). Enter an integer.",
      "Homology preservation gives equal Euler characteristics. Thus \\(8-m=0\\), and the answer is -2."
    ]
  },
  "kt05.srinivas.ch02.q09": {
    "source": [
      "연결 비수축 가능 CW 복합체가 완전 기본군을 가지며 양의 차수 정수 축소 호몰로지가 모두 0이면, 기본군 전체에 대한 plus construction은 수축 가능하다.",
      "결과는 단일연결 비순환 CW 복합체이다. Hurewicz 정리와 Whitehead 정리에 의해 수축 가능하다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a connected noncontractible CW complex has perfect fundamental group and vanishing reduced integral homology in every positive degree, its plus construction with respect to the entire fundamental group is contractible.",
      "The result is a simply connected acyclic CW complex, hence contractible by the Hurewicz and Whitehead theorems.",
      "True",
      "False"
    ]
  },
  "kt05.srinivas.ch03.q01": {
    "source": [
      "작은 범주 C의 nerve에서 2-단체는 무엇인가?",
      "nerve의 n-단체는 합성 가능한 n개의 사상으로 이루어진다.",
      "객체 두 개",
      "임의의 사상 두 개",
      "합성 가능한 사상 두 개",
      "항상 동형사상 두 개"
    ],
    "en": [
      "What is a 2-simplex in the nerve of a small category C?",
      "An n-simplex of the nerve is a string of n composable morphisms.",
      "Two objects",
      "Two arbitrary morphisms",
      "Two composable morphisms",
      "Always two isomorphisms"
    ]
  },
  "kt05.srinivas.ch03.q02": {
    "source": [
      "종말 객체가 있는 작은 범주의 분류공간은 어떤 호모토피 유형인가?",
      "항등 함자에서 종말 객체로의 상수 함자로 자연변환이 존재한다.",
      "점",
      "원",
      "2차원 구면",
      "두 점"
    ],
    "en": [
      "What is the homotopy type of the classifying space of a small category with a terminal object?",
      "There is a natural transformation from the identity functor to the constant functor at the terminal object.",
      "A point",
      "A circle",
      "A 2-sphere",
      "Two points"
    ]
  },
  "kt05.srinivas.ch03.q03": {
    "source": [
      "군 G를 하나의 객체를 가진 범주로 보았을 때 BG의 기본군은?",
      "nerve의 2-단체가 군의 곱 관계를 부과하므로 기본군은 G이다.",
      "자명군",
      "G",
      "G의 중심",
      "G의 아벨화"
    ],
    "en": [
      "Viewing a group G as a one-object category, what is the fundamental group of BG?",
      "The 2-simplices of the nerve impose the multiplication relations of G, giving fundamental group G.",
      "Trivial group",
      "G",
      "Center of G",
      "Abelianization of G"
    ]
  },
  "kt05.srinivas.ch03.q04": {
    "source": [
      "4원소 전순서집합을 범주로 본다. nerve의 비퇴화 2-단체 개수는? 답은 정수로 입력하라.",
      "엄격히 증가하는 세 원소의 사슬이므로 4개이다."
    ],
    "en": [
      "View a totally ordered set of four elements as a category. How many nondegenerate 2-simplices does its nerve have? Enter an integer.",
      "These are strictly increasing chains of three elements, so there are four."
    ]
  },
  "kt05.srinivas.ch03.q05": {
    "source": [
      "객체 a,b만 있고 비항등 사상은 a에서 b로 가는 서로 다른 사상 3개뿐인 범주의 분류공간의 Euler 특성은? 답은 정수로 입력하라.",
      "비퇴화 셀은 꼭짓점 2개와 변 3개뿐이므로 -1이다."
    ],
    "en": [
      "A category has only objects a and b, and its only nonidentity morphisms are three distinct arrows from a to b. What is the Euler characteristic of its classifying space? Enter an integer.",
      "The only nondegenerate cells are two vertices and three edges, giving -1."
    ]
  },
  "kt05.srinivas.ch03.q06": {
    "source": [
      "작은 범주 C의 항등 함자와 어떤 상수 함자 사이에 자연변환의 유한 지그재그가 존재한다. BC에 대한 결론은?",
      "각 자연변환은 실현에서 호모토피를 준다. 방향과 무관하게 이어 붙이면 항등 사상이 상수 사상과 호모토픽이다.",
      "반드시 종말 객체가 있다",
      "반드시 유한 공간이다",
      "수축 가능하다",
      "기본군이 무한 순환군이다"
    ],
    "en": [
      "Suppose the identity functor of a small category C and a constant functor are connected by a finite zigzag of natural transformations. What follows about BC?",
      "Each natural transformation induces a homotopy on realizations. Concatenating these homotopies, reversing them as necessary, makes the identity homotopic to a constant map.",
      "It must have a terminal object",
      "It must be a finite space",
      "It is contractible",
      "Its fundamental group is infinite cyclic"
    ]
  },
  "kt05.srinivas.ch03.q07": {
    "source": [
      "P를 \\(\\{1,2,3\\}\\)의 공집합이 아닌 진부분집합들의 포함 순서 범주라 하자. BP의 호모토피 유형은?",
      "객체는 6개이고 엄격한 포함 관계는 6개이다. 더 긴 엄격 사슬은 없으며 그래프는 육각형이다.",
      "점",
      "두 점",
      "2차원 구면",
      "원"
    ],
    "en": [
      "Let P be the inclusion poset of nonempty proper subsets of \\(\\{1,2,3\\}\\), viewed as a category. What is the homotopy type of BP?",
      "There are six objects and six strict inclusions. There are no longer strict chains, and the resulting graph is a hexagon.",
      "A point",
      "Two points",
      "A 2-sphere",
      "A circle"
    ]
  },
  "kt05.srinivas.ch03.q08": {
    "source": [
      "범주 \\(C\\)에는 두 대상 \\(a,b\\)가 있고 항등이 아닌 사상은 \\(a\\to b\\)인 세 사상뿐이다. 곱범주 \\(C\\times C\\)의 신경에는 비퇴화 2-단체가 몇 개인가? 답은 정수로 입력하라.",
      "각 좌표에는 비항등 사상이 최대 한 번 나타난다. 두 단계가 모두 곱범주에서 비항등이려면 두 좌표에서 비항등 사상이 한 번씩, 서로 다른 단계에 나타나야 한다. 단계 배치가 두 가지이고 각 좌표에서 사상을 고르는 방법은 세 가지이므로 \\(2\\cdot3^2=18\\)이다."
    ],
    "en": [
      "Let \\(C\\) have two objects \\(a,b\\), with exactly three nonidentity morphisms, all from \\(a\\) to \\(b\\). How many nondegenerate 2-simplices are in the nerve of \\(C\\times C\\)? Enter an integer.",
      "Each coordinate can have at most one nonidentity step. To have two nonidentity steps in the product, each coordinate must have one, in different positions. There are two assignments of positions and three choices of arrow in each coordinate, giving \\(2\\cdot3^2=18\\)."
    ]
  },
  "kt05.srinivas.ch03.q09": {
    "source": [
      "작은 범주 사이의 함자가 분류공간의 호모토피 동치를 유도하면 반드시 범주의 동치이다.",
      "두 원소 전순서 범주에서 한 객체 항등사상만 있는 범주로의 함자는 반례이다. 두 분류공간은 수축 가능하지만 원래 범주의 두 객체는 동형이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "A functor between small categories that induces a homotopy equivalence of classifying spaces must be an equivalence of categories.",
      "The functor from the two-element chain category to the terminal category is a counterexample. Both classifying spaces are contractible, but the two objects of the source are not isomorphic.",
      "True",
      "False"
    ]
  }
});
