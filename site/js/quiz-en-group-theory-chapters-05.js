// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gp05.lyndon.ch03.q01": {
    "source": [
      "표준 생성원 \\(a,b\\)에 대한 자유군의 Cayley 그래프에서 단순 폐경로는 몇 개 존재하는가?",
      "이 그래프는 트리이다. 비어 있지 않은 축약 단어는 항등원이 아니다.",
      "0",
      "1",
      "2",
      "무한히 많다"
    ],
    "en": [
      "How many simple cycles are there in the Cayley graph of the free group on its standard generators \\(a,b\\)?",
      "The graph is a tree: no nonempty reduced word represents the identity.",
      "0",
      "1",
      "2",
      "Infinitely many"
    ]
  },
  "gp05.lyndon.ch03.q02": {
    "source": [
      "표시 \\(\\langle a,b\\mid a^3,b^2\\rangle\\)의 표준 표시 복합체의 오일러 지표는?",
      "꼭짓점 1개, 변 2개, 2-셀 2개이므로 \\(1-2+2=1\\)이다.",
      "-1",
      "0",
      "1",
      "2"
    ],
    "en": [
      "What is the Euler characteristic of the standard presentation complex of \\(\\langle a,b\\mid a^3,b^2\\rangle\\)?",
      "There is one vertex, two edges and two 2-cells, so \\(1-2+2=1\\).",
      "-1",
      "0",
      "1",
      "2"
    ]
  },
  "gp05.lyndon.ch03.q03": {
    "source": [
      "연결 그래프에서 최대 트리를 한 점으로 축약할 때 기본군에 일어나는 변화는?",
      "트리는 축약 가능하며 이 몫은 호모토피 동치이다.",
      "항상 자명해진다",
      "동형 유형이 유지된다",
      "항상 지수 2 부분군이 된다",
      "항상 아벨군이 된다"
    ],
    "en": [
      "What happens to the fundamental group of a connected graph when a maximal tree is collapsed to a point?",
      "A tree is contractible, and the quotient is a homotopy equivalence.",
      "It always becomes trivial",
      "Its isomorphism type is preserved",
      "It always becomes an index-two subgroup",
      "It always becomes abelian"
    ]
  },
  "gp05.lyndon.ch03.q04": {
    "source": [
      "연결 유한 그래프에 꼭짓점 8개와 무향 변 13개가 있다. 기본군의 자유 계수를 구하라. 답은 정수로 입력하라.",
      "최대 트리의 변은 7개이므로 계수는 \\(13-7=6\\)이다."
    ],
    "en": [
      "A connected finite graph has 8 vertices and 13 unoriented edges. Find the free rank of its fundamental group. Enter an integer.",
      "A maximal tree has 7 edges, giving rank \\(13-7=6\\)."
    ]
  },
  "gp05.lyndon.ch03.q05": {
    "source": [
      "나무를 밑공간으로 하는 연결 덮개 그래프의 겹수는 항상 하나이다.",
      "나무에는 두 꼭짓점을 잇는 기약 경로가 유일하다. 한 기준 꼭짓점에서 이를 올리면 각 겹마다 나무의 복사본 하나가 얻어진다. 덮개가 연결이므로 복사본은 하나뿐이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every connected covering graph over a tree has exactly one sheet.",
      "A tree is simply connected, so lifting the unique reduced path from a fixed base vertex gives one connected copy of the tree per sheet. Connectedness forces just one copy.",
      "True",
      "False"
    ]
  },
  "gp05.lyndon.ch03.q06": {
    "source": [
      "정사각형 격자인 \\(\\mathbb Z^2\\)의 표준 Cayley 그래프에 모든 단위 정사각형을 2-셀로 붙인다. 얻은 공간에 대한 옳은 설명은?",
      "격자의 모든 정사각형을 채우면 평면의 셀 분할을 얻는다. 평면은 축약 가능하다.",
      "기본군은 정수군이다",
      "기본군은 계수 2 자유군이다",
      "단순 연결이지만 축약 불가능하다",
      "축약 가능하다"
    ],
    "en": [
      "Attach a 2-cell to every unit square of the standard Cayley graph of \\(\\mathbb Z^2\\). Which statement about the resulting space is correct?",
      "Filling all unit squares gives a cell decomposition of the plane, which is contractible.",
      "Its fundamental group is infinite cyclic",
      "Its fundamental group is free of rank two",
      "It is simply connected but not contractible",
      "It is contractible"
    ]
  },
  "gp05.lyndon.ch03.q07": {
    "source": [
      "연결 그래프 \\(X\\)의 기본군은 계수 3 자유군이다. 연결 4겹 피복 그래프에서 한 꼭짓점에 고리 변 두 개를 추가한다. 새 기본군은?",
      "피복의 계수는 Schreier 공식으로 \\(1+4(3-1)=9\\)이다. 고리 두 개가 계수를 2 증가시킨다.",
      "\\(F_9\\)",
      "\\(F_{10}\\)",
      "\\(F_{11}\\)",
      "\\(F_{14}\\)"
    ],
    "en": [
      "The fundamental group of a connected graph \\(X\\) is free of rank 3. Add two loop edges at one vertex of a connected four-sheeted covering graph. What is the new fundamental group?",
      "The Schreier formula gives rank \\(1+4(3-1)=9\\) for the cover. The two loops increase it by 2.",
      "\\(F_9\\)",
      "\\(F_{10}\\)",
      "\\(F_{11}\\)",
      "\\(F_{14}\\)"
    ]
  },
  "gp05.lyndon.ch03.q08": {
    "source": [
      "표시 \\(\\langle a,b\\mid [a,b]\\rangle\\)에서 \\([a,b]=aba^{-1}b^{-1}\\)로 둔다. 경계 단어 \\(a^3b^4a^{-3}b^{-4}\\)인 van Kampen 도표의 최소 2-셀 수를 구하라. 답은 정수로 입력하라.",
      "격자에 도표를 사상하면 경계의 부호 있는 면적은 12이고 각 2-셀의 기여는 ±1이다. 따라서 최소 12개가 필요하며 3×4 직사각형이 이를 실현한다."
    ],
    "en": [
      "In the presentation \\(\\langle a,b\\mid [a,b]\\rangle\\), let \\([a,b]=aba^{-1}b^{-1}\\). Find the minimum number of 2-cells in a van Kampen diagram with boundary word \\(a^3b^4a^{-3}b^{-4}\\). Enter an integer.",
      "Mapping the diagram to the square grid gives signed boundary area 12, with each cell contributing ±1. At least 12 cells are required, and a 3-by-4 rectangle realizes the bound."
    ]
  },
  "gp05.lyndon.ch03.q09": {
    "source": [
      "원 두 개의 쐐기합의 연결 6겹 피복에서 최대 트리 밖의 변 중 서로 다른 세 개를 택하여 각각을 최대 트리 경로로 닫은 고리에 2-셀을 붙인다. 얻은 공간의 기본군의 자유 계수를 구하라. 답은 정수로 입력하라.",
      "피복의 계수는 \\(1+6(2-1)=7\\)이다. 지정된 고리는 서로 다른 자유 기저 원소이므로 세 생성원을 제거하여 계수 4를 얻는다."
    ],
    "en": [
      "In a connected six-sheeted cover of a wedge of two circles, choose three distinct edges outside a maximal tree. Attach a 2-cell along each loop formed by closing one chosen edge along the tree. Find the free rank of the resulting fundamental group. Enter an integer.",
      "The cover has rank \\(1+6(2-1)=7\\). The specified loops are distinct free basis elements, so killing them leaves rank 4."
    ]
  },
  "gp05.lyndon.ch04.q01": {
    "source": [
      "자유곱 \\(A*B\\)의 축약 정규형에서 연속한 두 음절은 어떤 조건을 만족하는가?",
      "축약형은 항등원이 아닌 원소들이 서로 다른 인자에서 번갈아 나타난다.",
      "같은 인자에 속한다",
      "서로 다른 인자에 속한다",
      "서로 역원이다",
      "반드시 교환한다"
    ],
    "en": [
      "In a reduced normal form in \\(A*B\\), what condition must two consecutive syllables satisfy?",
      "A reduced form alternates nonidentity elements from different factors.",
      "They belong to the same factor",
      "They belong to different factors",
      "They are inverses",
      "They necessarily commute"
    ]
  },
  "gp05.lyndon.ch04.q02": {
    "source": [
      "\\(G=\\langle a,t\\mid t^{-1}a^2t=a^3\\rangle\\)에서 Britton 축약이 즉시 가능한 부분 단어는?",
      "\\(a^4\\)는 \\(\\langle a^2\\rangle\\)에 속하므로 첫 형태의 pinch이다. 나머지 역방향 지수는 3의 배수가 아니거나 안정 문자의 부호가 같다.",
      "\\(t^{-1}a^4t\\)",
      "\\(ta^2t^{-1}\\)",
      "\\(ta^3t\\)",
      "\\(ta^4t^{-1}\\)"
    ],
    "en": [
      "In \\(G=\\langle a,t\\mid t^{-1}a^2t=a^3\\rangle\\), which subword admits an immediate Britton reduction?",
      "The element \\(a^4\\) belongs to \\(\\langle a^2\\rangle\\), giving a pinch. The reverse-direction exponents are not multiples of 3, or the stable letters have the same sign.",
      "\\(t^{-1}a^4t\\)",
      "\\(ta^2t^{-1}\\)",
      "\\(ta^3t\\)",
      "\\(ta^4t^{-1}\\)"
    ]
  },
  "gp05.lyndon.ch04.q03": {
    "source": [
      "\\(C_2*C_3=\\langle a,b\\mid a^2=b^3=1\\rangle\\)에서 \\(ab\\)의 위수는?",
      "모든 양의 거듭제곱은 길이가 양수인 축약형이다.",
      "2",
      "3",
      "6",
      "무한"
    ],
    "en": [
      "What is the order of \\(ab\\) in \\(C_2*C_3=\\langle a,b\\mid a^2=b^3=1\\rangle\\)?",
      "Every positive power is a nonempty reduced word.",
      "2",
      "3",
      "6",
      "Infinite"
    ]
  },
  "gp05.lyndon.ch04.q04": {
    "source": [
      "\\(C_3*C_2=\\langle a,b\\mid a^3=b^2=1\\rangle\\)에서 \\(a^2baabbaa\\)의 축약 음절 수를 구하라. 답은 정수로 입력하라.",
      "\\(a^2ba^2b^2a^2=a^2ba^4=a^2ba\\)이므로 3이다."
    ],
    "en": [
      "In \\(C_3*C_2=\\langle a,b\\mid a^3=b^2=1\\rangle\\), find the reduced syllable length of \\(a^2baabbaa\\). Enter an integer.",
      "We have \\(a^2ba^2b^2a^2=a^2ba^4=a^2ba\\), giving length 3."
    ]
  },
  "gp05.lyndon.ch04.q05": {
    "source": [
      "HNN 확장에서 기저군의 자연 사상은 단사이다.",
      "연관 부분군 사이의 동형을 사용한 HNN 확장에서는 Britton 정리가 기저군의 매장을 보장한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The natural map from the base group into an HNN extension is injective.",
      "For an HNN extension defined by an isomorphism between associated subgroups, Britton’s lemma guarantees the embedding of the base group.",
      "True",
      "False"
    ]
  },
  "gp05.lyndon.ch04.q06": {
    "source": [
      "\\(G=\\langle a,t\\mid t^{-1}a^2t=a^2\\rangle\\)라 하자. \\(a^2\\)와 그 정규 폐포로 나눈 몫에 관한 설명으로 옳은 것은?",
      "관계식에 의해 \\(a^2\\)는 \\(t\\)와 가환하고 \\(a\\)와도 가환하므로 중심에 속한다. 이를 죽이면 켤레 관계는 자명해지고, \\(\\langle a,t\\mid a^2=1\\rangle\\cong C_2*\\mathbb Z\\)가 남는다.",
      "\\(a^2\\)는 중심에 속하지 않고 몫은 랭크 \\(2\\)인 자유군이다.",
      "\\(a^2\\)는 중심에 속하고 몫은 \\(C_2\\times\\mathbb Z\\)이다.",
      "\\(a^2\\)는 중심에 속하고 몫은 \\(C_2*\\mathbb Z\\)이다.",
      "이미 \\(G\\)에서 \\(a^2=1\\)이다."
    ],
    "en": [
      "Let \\(G=\\langle a,t\\mid t^{-1}a^2t=a^2\\rangle\\). Which statement about \\(a^2\\) and the quotient by its normal closure is correct?",
      "The relation makes \\(a^2\\) commute with \\(t\\), and it already commutes with \\(a\\), so it is central. Killing it removes the conjugacy relation and leaves \\(\\langle a,t\\mid a^2=1\\rangle\\cong C_2*\\mathbb Z\\).",
      "\\(a^2\\) is not central and the quotient is free of rank two.",
      "\\(a^2\\) is central and the quotient is \\(C_2\\times\\mathbb Z\\).",
      "\\(a^2\\) is central and the quotient is \\(C_2*\\mathbb Z\\).",
      "\\(a^2=1\\) already in \\(G\\)."
    ]
  },
  "gp05.lyndon.ch04.q07": {
    "source": [
      "\\(C_2*C_3\\)에서 \\(a,b\\)를 각각 위수 2, 3인 표준 생성원이라 하자. \\(aba^{-1}b^{-1}\\)에 대한 옳은 설명은?",
      "이 단어는 길이 4인 순환 축약형이므로 모든 양의 거듭제곱이 축약되어 있고 위수는 무한이다. 아벨화에서는 교환자가 사라진다.",
      "위수 6이고 아벨화에서 자명하지 않다",
      "위수가 무한이고 아벨화에서 자명하다",
      "위수 2이고 아벨화에서 자명하다",
      "항등원이다"
    ],
    "en": [
      "Let \\(a,b\\) be the standard generators of orders 2 and 3 in \\(C_2*C_3\\). Which statement about \\(aba^{-1}b^{-1}\\) is correct?",
      "It is cyclically reduced of length 4, so all positive powers are reduced and it has infinite order. As a commutator, it vanishes in the abelianization.",
      "It has order 6 and is nontrivial in the abelianization",
      "It has infinite order and is trivial in the abelianization",
      "It has order 2 and is trivial in the abelianization",
      "It is the identity"
    ]
  },
  "gp05.lyndon.ch04.q08": {
    "source": [
      "\\(G=\\langle a,t\\mid t^{-1}a^2t=a^3\\rangle\\)에서 \\(t^{-2}a^{-8}t^2\\)가 \\(a^k\\)와 같을 때 정수 \\(k\\)를 구하라.",
      "안쪽 pinch에서 지수 -8은 -12가 되고 바깥 pinch에서 -18이 된다. 기저군의 매장으로 지수는 유일하다."
    ],
    "en": [
      "In \\(G=\\langle a,t\\mid t^{-1}a^2t=a^3\\rangle\\), find the integer \\(k\\) such that \\(t^{-2}a^{-8}t^2=a^k\\).",
      "The inner pinch changes the exponent from -8 to -12, and the outer pinch changes it to -18. The base-group embedding ensures uniqueness."
    ]
  },
  "gp05.lyndon.ch04.q09": {
    "source": [
      "\\(G=C_4*_{C_2}C_6=\\langle a,b\\mid a^4=b^6=1,a^2=b^3\\rangle\\)에서 \\(z=a^2=b^3\\)라 하자. \\(G/\\langle z\\rangle\\)의 아벨화의 위수를 구하라. 답은 정수로 입력하라.",
      "\\(z\\)는 두 인자의 생성원과 교환하므로 중심 원소이다. 이를 죽이면 표시가 \\(C_2*C_3\\)의 표시가 되고 아벨화는 \\(C_2\\times C_3\\)이므로 위수는 6이다."
    ],
    "en": [
      "Let \\(z=a^2=b^3\\) in \\(G=C_4*_{C_2}C_6=\\langle a,b\\mid a^4=b^6=1,a^2=b^3\\rangle\\). Find the order of the abelianization of \\(G/\\langle z\\rangle\\). Enter an integer.",
      "The element \\(z\\) commutes with both factor generators and is central. Killing it yields the presentation of \\(C_2*C_3\\), whose abelianization is \\(C_2\\times C_3\\) of order 6."
    ]
  }
});
