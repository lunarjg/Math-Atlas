// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fg08.isaacs.ch06.q01": {
    "source": [
      "\\(\\mathbb F_7^{+}\\rtimes\\langle 2\\rangle\\)가 \\(\\mathbb F_7\\)에 아핀 사상으로 작용한다. 점 \\(1\\)의 안정자군에 있는 항등원이 아닌 사상은 몇 개인가?",
      "각 기울기 \\(a\\in\\{1,2,4\\}\\)에 대해 \\(1\\)을 고정하려면 평행이동 성분이 \\(1-a\\)로 유일하게 정해진다. 세 사상 중 항등원 하나를 빼면 두 개이다.",
      "2",
      "1",
      "3",
      "6"
    ],
    "en": [
      "Let \\(\\mathbb F_7^{+}\\rtimes\\langle2\\rangle\\) act affinely on \\(\\mathbb F_7\\). How many nonidentity transformations are in the stabilizer of the point \\(1\\)?",
      "For each slope \\(a\\in\\{1,2,4\\}\\), fixing \\(1\\) uniquely forces translation term \\(1-a\\). Removing the identity from the three transformations leaves two.",
      "2",
      "1",
      "3",
      "6"
    ]
  },
  "fg08.isaacs.ch06.q02": {
    "source": [
      "Frobenius 군 \\(G=K\\rtimes H\\)에서 \\(|K|=13, |H|=3\\)이다. \\(H\\)의 켤레 부분군 수는?",
      "보충군은 자기 정규화 부분군이므로 지수는 13이다.",
      "3",
      "4",
      "13",
      "39"
    ],
    "en": [
      "In a Frobenius group \\(G=K\\rtimes H\\) with \\(|K|=13, |H|=3\\), how many conjugates does \\(H\\) have?",
      "The complement is self-normalizing, so its index is 13.",
      "3",
      "4",
      "13",
      "39"
    ]
  },
  "fg08.isaacs.ch06.q03": {
    "source": [
      "\\(C_5\\)가 \\(C_2^4\\)에 고정점 없이 작용한다. 비항등원들의 궤도 수는?",
      "15개 원소가 크기 5인 궤도로 분할된다.",
      "2",
      "3",
      "4",
      "5"
    ],
    "en": [
      "Suppose \\(C_5\\) acts fixed-point-freely on \\(C_2^4\\). How many orbits are there on nonidentity elements?",
      "The 15 elements split into orbits of size 5.",
      "2",
      "3",
      "4",
      "5"
    ]
  },
  "fg08.isaacs.ch06.q04": {
    "source": [
      "\\(G=C_{11}\\rtimes C_5\\)가 충실한 작용으로 정의된 Frobenius 군이다. 항등원이 아닌 원소 \\(x\\in C_{11}\\)의 켤레류의 크기는? 답은 정수로 입력하라.",
      "핵은 아벨이고 보충군은 \\(x\\ne1\\)을 자유롭게 움직이므로 중심화군은 핵 전체와 같다. 켤레류의 크기는 그 지수 \\(5\\)이다."
    ],
    "en": [
      "Let \\(G=C_{11}\\rtimes C_5\\) be Frobenius with faithful action. What is the size of the conjugacy class in \\(G\\) of a nonidentity element \\(x\\in C_{11}\\)? Enter an integer.",
      "The abelian kernel centralizes \\(x\\), and the complement acts freely on nonidentity elements of the kernel. Thus the centralizer is the kernel, and its index is \\(5\\)."
    ]
  },
  "fg08.isaacs.ch06.q05": {
    "source": [
      "충실한 아핀 작용 \\(\\mathbb F_q^+\\rtimes\\mathbb F_q^\\times\\)에서 항등원이 아닌 평행이동은 고정점이 없다.",
      "평행이동이 \\(x\\)를 고정하면 \\(x+b=x\\)이므로 이동량 \\(b\\)가 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the faithful affine action of \\(\\mathbb F_q^+\\rtimes\\mathbb F_q^\\times\\), every nonidentity translation is fixed-point-free.",
      "If a translation fixes \\(x\\), then \\(x+b=x\\), forcing its translation parameter \\(b\\) to be zero.",
      "True",
      "False"
    ]
  },
  "fg08.isaacs.ch06.q06": {
    "source": [
      "\\(V=\\mathbb F_7^2\\)에서 \\(C_6=\\langle t\\rangle\\)의 작용을 정의한다. 어느 대각행렬을 \\(t\\)에 대응시키면 Frobenius 군이 되는가?",
      "각 고윳값의 위수가 6이어야 한다. 3과 5는 위수 6이고 2,4는 위수 3, 6은 위수 2이다.",
      "\\(\\operatorname{diag}(3,2)\\)",
      "\\(\\operatorname{diag}(6,5)\\)",
      "\\(\\operatorname{diag}(4,2)\\)",
      "\\(\\operatorname{diag}(3,5)\\)"
    ],
    "en": [
      "Which diagonal matrix for the generator \\(t\\) of \\(C_6\\) acting on \\(V=\\mathbb F_7^2\\) yields a Frobenius group?",
      "Each eigenvalue must have order 6. The elements 3 and 5 have order 6, whereas 2 and 4 have order 3 and 6 has order 2.",
      "\\(\\operatorname{diag}(3,2)\\)",
      "\\(\\operatorname{diag}(6,5)\\)",
      "\\(\\operatorname{diag}(4,2)\\)",
      "\\(\\operatorname{diag}(3,5)\\)"
    ]
  },
  "fg08.isaacs.ch06.q07": {
    "source": [
      "Frobenius 군의 핵이 \\(C_3^2\\)일 때 가능한 보충군은?",
      "보충군 위수는 8을 나눈다. 또한 두 서로 다른 involution은 각각 -I로 작용해야 하므로 불가능하다. \\(C_8\\)은 \\(\\mathbb F_9^\\times\\)의 곱셈으로 작용한다.",
      "\\(C_6\\)",
      "\\(C_8\\)",
      "\\(C_2^2\\)",
      "\\(C_5\\)"
    ],
    "en": [
      "Which group can be a complement of a Frobenius group with kernel \\(C_3^2\\)?",
      "The complement order divides 8. Distinct involutions are impossible since each must act as -I. Multiplication by \\(\\mathbb F_9^\\times\\) realizes \\(C_8\\).",
      "\\(C_6\\)",
      "\\(C_8\\)",
      "\\(C_2^2\\)",
      "\\(C_5\\)"
    ]
  },
  "fg08.isaacs.ch06.q08": {
    "source": [
      "\\(G=C_{19}\\rtimes C_9\\)가 Frobenius 군이다. 위수가 정확히 3인 원소 수를 구하라. 답은 정수로 입력하라.",
      "핵에는 없고 19개의 보충군은 서로 항등원에서만 만난다. 각각 위수 3인 원소가 2개이므로 38이다."
    ],
    "en": [
      "Let \\(G=C_{19}\\rtimes C_9\\) be Frobenius. Count elements of order exactly 3. Enter an integer.",
      "None lie in the kernel. The 19 complements intersect pairwise trivially and each has two such elements, giving 38."
    ]
  },
  "fg08.isaacs.ch06.q09": {
    "source": [
      "\\(G=\\mathbb F_{16}^{+}\\rtimes\\mathbb F_{16}^{\\times}\\)에서 위수 5인 원소의 켤레류 수를 구하라. 답은 정수로 입력하라.",
      "모든 해당 원소는 보충군 원소와 켤레이다. 아벨 몫으로의 상이 다르면 켤레일 수 없다. 순환 보충군에는 4개가 있다."
    ],
    "en": [
      "In \\(G=\\mathbb F_{16}^{+}\\rtimes\\mathbb F_{16}^{\\times}\\), count conjugacy classes of elements of order 5. Enter an integer.",
      "Every such element is conjugate into the complement. Distinct complement elements have distinct images in the abelian quotient and cannot be conjugate. There are four of order 5."
    ]
  },
  "fg08.isaacs.ch07.q01": {
    "source": [
      "\\(J(P)\\)를 최대 위수 아벨 부분군들이 생성하는 Thompson 부분군이라 하자. \\(P=C_9\\times C_3\\)이면 \\(J(P)\\)는?",
      "아벨 군 자체가 최대 위수 아벨 부분군이다.",
      "\\(P\\)",
      "\\(1\\)",
      "\\(C_3\\)",
      "\\(C_9\\)"
    ],
    "en": [
      "Let \\(J(P)\\) be the Thompson subgroup generated by abelian subgroups of maximum order. What is \\(J(P)\\) for \\(P=C_9\\times C_3\\)?",
      "The abelian group itself has maximum order.",
      "\\(P\\)",
      "\\(1\\)",
      "\\(C_3\\)",
      "\\(C_9\\)"
    ]
  },
  "fg08.isaacs.ch07.q02": {
    "source": [
      "\\(J(P)\\)를 최대 위수 아벨 부분군들이 생성하는 부분군이라 하자. 항상 성립하는 것은?",
      "자기동형은 아벨성과 위수를 보존하여 생성 부분군들의 집합을 순열한다.",
      "항상 순환군이다",
      "항상 중심과 같다",
      "특성 부분군이다",
      "항상 진부분군이다"
    ],
    "en": [
      "Let \\(J(P)\\) be generated by abelian subgroups of maximum order. Which statement always holds?",
      "Automorphisms preserve commutativity and order, permuting the generating subgroups.",
      "It is always cyclic",
      "It always equals the center",
      "It is characteristic",
      "It is always proper"
    ]
  },
  "fg08.isaacs.ch07.q03": {
    "source": [
      "위수 8인 이면군 \\(D_8\\)의 최대 위수 아벨 부분군의 위수는?",
      "회전 부분군의 위수는 4이고 전체 군은 비가환이다.",
      "2",
      "4",
      "8",
      "1"
    ],
    "en": [
      "What is the maximum order of an abelian subgroup of the dihedral group \\(D_8\\) of order 8?",
      "The rotation subgroup has order 4 and the whole group is nonabelian.",
      "2",
      "4",
      "8",
      "1"
    ]
  },
  "fg08.isaacs.ch07.q04": {
    "source": [
      "\\(D_{16}=\\langle r,s\\mid r^8=s^2=1,srs=r^{-1}\\rangle\\)에서 \\(s\\)를 포함하는 아벨 부분군의 최대 위수는? 답은 정수로 입력하라.",
      "그런 부분군은 모두 \\(C_{D_{16}}(s)=\\{1,r^4,s,r^4s\\}\\)에 포함되고, 이 중심화군 자체가 아벨군이다."
    ],
    "en": [
      "In \\(D_{16}=\\langle r,s\\mid r^8=s^2=1,srs=r^{-1}\\rangle\\), what is the largest order of an abelian subgroup containing \\(s\\)? Enter an integer.",
      "Every such subgroup lies in \\(C_{D_{16}}(s)=\\{1,r^4,s,r^4s\\}\\), and this centralizer is abelian."
    ]
  },
  "fg08.isaacs.ch07.q05": {
    "source": [
      "최대 위수 아벨 부분군들이 생성하는 \\(J(P)\\)는 항상 아벨 군이다.",
      "\\(Q_8\\)의 서로 다른 위수 4인 순환 부분군들이 전체 비가환 군을 생성한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The subgroup \\(J(P)\\) generated by abelian subgroups of maximum order is always abelian.",
      "Distinct cyclic subgroups of order 4 in \\(Q_8\\) generate the whole nonabelian group.",
      "True",
      "False"
    ]
  },
  "fg08.isaacs.ch07.q06": {
    "source": [
      "\\(P=V\\rtimes C_2\\), \\(V=\\mathbb F_2^4\\)이고 생성원은 두 쌍의 기저벡터를 각각 교환한다. 최대 위수 아벨 부분군들이 생성하는 \\(J(P)\\)는?",
      "밖의 원소를 포함하는 아벨 부분군의 V와의 교집합은 2차원 고정공간에 포함된다. 따라서 위수는 최대 8이고 V의 위수 16보다 작다.",
      "\\(P\\)",
      "\\(V\\)",
      "\\(Z(P)\\)",
      "\\(1\\)"
    ],
    "en": [
      "Let \\(P=V\\rtimes C_2\\), where \\(V=\\mathbb F_2^4\\) and the generator swaps two disjoint pairs of basis vectors. What is \\(J(P)\\), generated by abelian subgroups of maximum order?",
      "An abelian subgroup meeting the outside of V intersects V in the two-dimensional fixed space, so its order is at most 8, less than 16.",
      "\\(P\\)",
      "\\(V\\)",
      "\\(Z(P)\\)",
      "\\(1\\)"
    ]
  },
  "fg08.isaacs.ch07.q07": {
    "source": [
      "\\(P\\)가 유한 p-군이고 \\(J(P)\\)가 최대 위수 아벨 부분군들로 생성된다. 반드시 성립하는 포함관계는?",
      "모든 최대 위수 아벨 부분군 A는 AZ(P)가 아벨이므로 중심을 포함한다. 따라서 Z(P)는 J(P)의 중심에 포함된다. 역포함은 앞의 반직접곱 유형에서 실패하며 J(P)가 아벨일 필요도 없다.",
      "\\(Z(P)\\le Z(J(P))\\)",
      "\\(Z(J(P))\\le Z(P)\\)",
      "\\(J(P)\\le Z(P)\\)",
      "\\(P\\le J(P)\\)"
    ],
    "en": [
      "Let \\(P\\) be a finite p-group and \\(J(P)\\) generated by abelian subgroups of maximum order. Which inclusion necessarily holds?",
      "Every maximum-order abelian subgroup A contains Z(P), since AZ(P) is abelian. Thus Z(P) lies in Z(J(P)). The reverse fails for suitable semidirect products, and J(P) need not be abelian.",
      "\\(Z(P)\\le Z(J(P))\\)",
      "\\(Z(J(P))\\le Z(P)\\)",
      "\\(J(P)\\le Z(P)\\)",
      "\\(P\\le J(P)\\)"
    ]
  },
  "fg08.isaacs.ch07.q08": {
    "source": [
      "\\(P\\)는 \\(\\mathbb F_3\\) 위의 3차 상삼각 단위행렬군이다. 최대 위수 아벨 부분군의 개수를 구하라. 답은 정수로 입력하라.",
      "중심의 위수는 3이고 중심 몫은 2차원이다. 교환자는 행렬의 (1,2),(2,3) 좌표의 행렬식으로 주어진다. 따라서 최대 아벨 부분군은 몫의 직선의 역상이며 직선은 4개이다."
    ],
    "en": [
      "Let \\(P\\) be the group of upper unitriangular 3-by-3 matrices over \\(\\mathbb F_3\\). Count its maximum-order abelian subgroups. Enter an integer.",
      "The center has order 3 and the central quotient has dimension two. Commutation is determined by the determinant of the (1,2) and (2,3) coordinates. Maximum abelian subgroups are preimages of lines, of which there are four."
    ]
  },
  "fg08.isaacs.ch07.q09": {
    "source": [
      "\\(P=D_8\\times Q_8\\)에서 최대 위수 아벨 부분군들이 생성하는 \\(J(P)\\)의 중심 위수를 구하라. 답은 정수로 입력하라.",
      "사영으로 최대 위수는 16 이하이고 위수 4인 아벨 부분군들의 직접곱이 달성한다. 각 인자의 위수 4인 아벨 부분군들이 해당 인자를 생성하므로 J(P)=P이다. 중심 위수는 2 곱하기 2이다."
    ],
    "en": [
      "For \\(P=D_8\\times Q_8\\), find the order of the center of \\(J(P)\\), generated by maximum-order abelian subgroups. Enter an integer.",
      "Projections bound the maximum order by 16, attained by products of order-four abelian subgroups. Such subgroups generate each factor, hence J(P)=P. The center has order 2 times 2."
    ]
  }
});
