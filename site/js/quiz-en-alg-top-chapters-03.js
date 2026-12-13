// English presentation for the Munkres chapter battles.
'use strict';
MA.quizEnglish.register({
  "alg-top-munkres-01.ch03.q01": {
    "source": [
      "부분공간 \\(A\\subseteq X\\)에 대한 상대 특이 사슬군 \\(C_n(X,A;\\mathbb Z)\\)의 정의로 옳은 것은?",
      "상대 사슬군은 \\(C_n(X;\\mathbb Z)/C_n(A;\\mathbb Z)\\)로 정의된다. 직합은 부분공간의 사슬을 제거하지 않으며, 경계 사상의 핵은 절대 순환군이다. 호몰로지군의 몫은 상대 사슬군의 정의가 아니다.",
      "\\(C_n(X;\\mathbb Z)\\oplus C_n(A;\\mathbb Z)\\)",
      "\\(C_n(X;\\mathbb Z)/C_n(A;\\mathbb Z)\\)",
      "\\(\\ker(\\partial_n:C_n(X;\\mathbb Z)\\to C_{n-1}(X;\\mathbb Z))\\)",
      "\\(H_n(X;\\mathbb Z)/\\operatorname{im}(H_n(A;\\mathbb Z)\\to H_n(X;\\mathbb Z))\\)"
    ],
    "en": [
      "Which of the following is the definition of the relative singular chain group \\(C_n(X,A;\\mathbb Z)\\) for a subspace \\(A\\subseteq X\\)?",
      "The relative chain group is defined as \\(C_n(X;\\mathbb Z)/C_n(A;\\mathbb Z)\\). The direct sum does not eliminate chains in the subspace, while the kernel of the boundary map is the absolute cycle group. A quotient of homology groups is not the definition of a relative chain group.",
      "\\(C_n(X;\\mathbb Z)\\oplus C_n(A;\\mathbb Z)\\)",
      "\\(C_n(X;\\mathbb Z)/C_n(A;\\mathbb Z)\\)",
      "\\(\\ker(\\partial_n:C_n(X;\\mathbb Z)\\to C_{n-1}(X;\\mathbb Z))\\)",
      "\\(H_n(X;\\mathbb Z)/\\operatorname{im}(H_n(A;\\mathbb Z)\\to H_n(X;\\mathbb Z))\\)"
    ]
  },
  "alg-top-munkres-01.ch03.q02": {
    "source": [
      "모든 호몰로지의 계수가 정수라고 하자. 사슬 \\(c\\in C_n(X)\\)가 \\(\\partial c\\in C_{n-1}(A)\\)를 만족한다. 상대 호몰로지의 연결 준동형 \\(\\delta:H_n(X,A)\\to H_{n-1}(A)\\)는 상대 순환의 호몰로지류 \\([c]\\)를 어디로 보내는가? 단, \\(n\\geq 1\\)이고 표준 연결 준동형의 부호 규약을 사용한다.",
      "\\(\\partial c\\)는 A에 속하며 \\(\\partial^2c=0\\)이므로 A의 순환이다. 연결 준동형은 그 호몰로지류를 반환한다. c 자체는 A의 사슬일 필요가 없고, 상대 순환이라는 조건은 절대 경계가 0이라는 뜻이 아니다. 따라서 나머지 선택지는 일반적으로 성립하지 않는다.",
      "항상 영원소",
      "A에서의 \\([c]\\)",
      "A에서의 \\([\\partial c]\\)",
      "X에서의 \\([\\partial c]\\)"
    ],
    "en": [
      "Suppose all homology groups have integer coefficients. Let \\(c\\in C_n(X)\\) satisfy \\(\\partial c\\in C_{n-1}(A)\\). Where does the connecting homomorphism \\(\\delta:H_n(X,A)\\to H_{n-1}(A)\\) send the relative homology class \\([c]\\)? Assume \\(n\\geq 1\\) and use the standard sign convention for the connecting homomorphism.",
      "The chain \\(\\partial c\\) lies in A and is a cycle because \\(\\partial^2c=0\\). The connecting homomorphism returns its homology class in A. The chain c need not belong to A, and being a relative cycle does not imply having zero absolute boundary. The remaining choices therefore do not hold in general.",
      "Always the zero element",
      "\\([c]\\) in A",
      "\\([\\partial c]\\) in A",
      "\\([\\partial c]\\) in X"
    ]
  },
  "alg-top-munkres-01.ch03.q03": {
    "source": [
      "정수 계수 특이 호몰로지를 사용한다. 부분공간 \\(A\\subseteq X\\)와 집합 \\(U\\subseteq A\\)에 대해 절단 정리를 직접 적용하여 포함 사상이 모든 차수에서 \\(H_n(X\\setminus U,A\\setminus U)\\cong H_n(X,A)\\)를 유도함을 보장하는 조건은?",
      "표준 절단 정리의 조건은 \\(X\\)에서 취한 \\(U\\)의 폐포가 \\(A\\)의 내부에 포함되는 것이다. \\(X=S^1\\), \\(A=U=\\{p\\}\\)이면 \\(U\\)는 축약 가능하고 \\(A\\)는 경로 연결이지만, 점을 제거한 공간의 첫 호몰로지는 0이고 원래 쌍의 첫 상대 호몰로지는 \\(\\mathbb Z\\)이다.",
      "\\(U\\subseteq A\\)",
      "\\(U\\)가 축약 가능하다.",
      "\\(A\\)가 경로 연결이다.",
      "\\(\\overline U^{\\,X}\\subseteq\\operatorname{int}_X(A)\\)"
    ],
    "en": [
      "Use singular homology with integer coefficients. For a subspace \\(A\\subseteq X\\) and a subset \\(U\\subseteq A\\), which condition guarantees by the standard excision theorem that inclusion induces \\(H_n(X\\setminus U,A\\setminus U)\\cong H_n(X,A)\\) in every degree?",
      "The standard excision hypothesis is that the closure of \\(U\\) in \\(X\\) lies inside the interior of \\(A\\). For \\(X=S^1\\) and \\(A=U=\\{p\\}\\), the set \\(U\\) is contractible and \\(A\\) is path connected, but removal makes the first relative homology zero whereas the original pair has first relative homology \\(\\mathbb Z\\).",
      "\\(U\\subseteq A\\)",
      "\\(U\\) is contractible.",
      "\\(A\\) is path-connected.",
      "\\(\\overline U^{\\,X}\\subseteq\\operatorname{int}_X(A)\\)"
    ]
  },
  "alg-top-munkres-01.ch03.q04": {
    "source": [
      "X가 축약 가능한 공간이고 A가 X의 서로 다른 다섯 점으로 이루어진 이산 부분공간이라고 하자. \\(H_1(X,A;\\mathbb Z)\\)의 자유 아벨군 계수를 정수로 입력하라.",
      "긴 완전열에서 \\(H_1(X)=0\\)이므로 \\(H_1(X,A)\\cong\\ker(H_0(A)\\to H_0(X))\\)이다. 이 사상은 \\(\\mathbb Z^5\\to\\mathbb Z\\)의 좌표 합 사상이다. 핵은 자유 계수 4인 아벨군이다."
    ],
    "en": [
      "Let X be a contractible space, and let A be a discrete subspace consisting of five distinct points of X. Enter the free abelian rank of \\(H_1(X,A;\\mathbb Z)\\) as an integer.",
      "Since \\(H_1(X)=0\\), the long exact sequence gives \\(H_1(X,A)\\cong\\ker(H_0(A)\\to H_0(X))\\). This map is the coordinate-sum homomorphism \\(\\mathbb Z^5\\to\\mathbb Z\\). Its kernel is free abelian of rank 4."
    ]
  },
  "alg-top-munkres-01.ch03.q05": {
    "source": [
      "정수 계수 특이 호몰로지를 사용한다. A가 X의 변형 수축 대상이면 모든 \\(n\\geq 0\\)에 대해 \\(H_n(X,A;\\mathbb Z)=0\\)이다.",
      "포함 사상 \\(A\\hookrightarrow X\\)가 호모토피 동치이므로 모든 차수에서 호몰로지 동형을 유도한다. 쌍의 긴 완전열에 완전성을 적용하면 모든 상대 호몰로지군이 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Use singular homology with integer coefficients. If A is a deformation retract of X, then \\(H_n(X,A;\\mathbb Z)=0\\) for every \\(n\\geq 0\\).",
      "The inclusion \\(A\\hookrightarrow X\\) is a homotopy equivalence and therefore induces homology isomorphisms in every degree. Exactness of the long exact sequence of the pair forces all relative homology groups to vanish.",
      "True",
      "False"
    ]
  },
  "alg-top-munkres-01.ch03.q06": {
    "source": [
      "X와 A가 경로 연결이고 \\(A\\subseteq X\\)라고 하자. 정수 계수에서 \\(H_1(A)\\cong\\mathbb Z\\), \\(H_1(X)\\cong\\mathbb Z\\), \\(H_2(A)=H_2(X)=0\\)이다. 또한 \\(H_1(X,A)\\cong\\mathbb Z/6\\mathbb Z\\)이다. 포함 사상이 유도하는 \\(H_1(A)\\to H_1(X)\\)에 관하여 반드시 성립하는 것은?",
      "포함 유도 사상은 어떤 정수 k에 의한 곱셈이다. A와 X가 경로 연결이므로 0차 호몰로지 사상은 동형이다. 따라서 긴 완전열에 의해 \\(H_1(X,A)\\cong\\mathbb Z/k\\mathbb Z\\)이며 \\(|k|=6\\)이다. 영사상은 무한 순환 여핵을, 동형은 영 여핵을, 3배 사상은 위수 3인 여핵을 갖는다.",
      "영사상이다.",
      "동형사상이다.",
      "적절한 생성원에 관하여 3배 사상이다.",
      "적절한 생성원에 관하여 6배 사상이다."
    ],
    "en": [
      "Let X and A be path-connected spaces with \\(A\\subseteq X\\). With integer coefficients, suppose \\(H_1(A)\\cong\\mathbb Z\\), \\(H_1(X)\\cong\\mathbb Z\\), and \\(H_2(A)=H_2(X)=0\\). Suppose also that \\(H_1(X,A)\\cong\\mathbb Z/6\\mathbb Z\\). Which statement must hold for the inclusion-induced map \\(H_1(A)\\to H_1(X)\\)?",
      "The inclusion-induced map is multiplication by some integer k. Since A and X are path-connected, the induced map on zeroth homology is an isomorphism. The long exact sequence therefore gives \\(H_1(X,A)\\cong\\mathbb Z/k\\mathbb Z\\), so \\(|k|=6\\). The zero map has an infinite cyclic cokernel, an isomorphism has zero cokernel, and multiplication by 3 has a cokernel of order 3.",
      "It is the zero map.",
      "It is an isomorphism.",
      "It is multiplication by 3 with respect to suitable generators.",
      "It is multiplication by 6 with respect to suitable generators."
    ]
  },
  "alg-top-munkres-01.ch03.q07": {
    "source": [
      "비어 있지 않은 경로 연결 CW 복합체 A가 경로 연결 CW 복합체 X의 부분복합체라고 하자. 모든 정수 계수 상대 호몰로지군이 0이라고 가정한다. 이 조건만으로 반드시 결론 내릴 수 있는 가장 강한 명제는?",
      "긴 완전열에 의해 포함 사상은 모든 차수의 정수 계수 호몰로지에서 동형을 유도한다. 그러나 호몰로지 동치가 반드시 호모토피 동치는 아니다. 예를 들어 비자명한 완전 기본군을 갖는 비축약 가능 비순환 CW 복합체 X와 그 안의 한 점 A를 택할 수 있다. 구체적으로 푸앵카레 호몰로지 3구에서 열린 3차원 공을 제거한 공간에 CW 구조를 주면 이러한 예를 얻는다. 이 예에서 기본군 동형, 호모토피 동치, 변형 수축은 모두 실패한다.",
      "포함 사상은 모든 정수 계수 호몰로지군에서 동형을 유도한다.",
      "포함 사상은 기본군의 동형을 유도한다.",
      "포함 사상은 호모토피 동치이다.",
      "A는 X의 강한 변형 수축 대상이다."
    ],
    "en": [
      "Let A be a nonempty path-connected CW subcomplex of a path-connected CW complex X. Assume that all relative homology groups with integer coefficients vanish. What is the strongest conclusion that necessarily follows from this assumption alone?",
      "The long exact sequence implies that inclusion induces isomorphisms on integer homology in every degree. However, a homology equivalence need not be a homotopy equivalence. For example, take a noncontractible acyclic CW complex X with a nontrivial perfect fundamental group and let A be a point. A concrete example is obtained by removing an open 3-ball from the Poincare homology 3-sphere and choosing a CW structure. In this example, the fundamental group isomorphism, homotopy equivalence, and deformation retraction all fail.",
      "Inclusion induces isomorphisms on all integer homology groups.",
      "Inclusion induces an isomorphism on fundamental groups.",
      "Inclusion is a homotopy equivalence.",
      "A is a strong deformation retract of X."
    ]
  },
  "alg-top-munkres-01.ch03.q08": {
    "source": [
      "서로 다른 두 점 \\(p,q\\in\\mathbb R^3\\)에 대해 \\(H_3(\\mathbb R^3,\\mathbb R^3\\setminus\\{p,q\\};\\mathbb Z)\\)의 자유 계수를 정수로 입력하라.",
      "두 점 주위의 서로소 열린 공을 택하고 두 공 바깥을 절제한다. 남은 쌍은 공과 그 중심을 뺀 공으로 이루어진 두 쌍의 분리합이다. 각 쌍의 3차 상대 호몰로지는 긴 완전열에 의해 뚫린 공의 2차 호몰로지 \\(H_2(S^2)\\cong\\mathbb Z\\)와 동형이므로 전체 자유 계수는 2이다."
    ],
    "en": [
      "For distinct points \\(p,q\\in\\mathbb R^3\\), enter the free rank of \\(H_3(\\mathbb R^3,\\mathbb R^3\\setminus\\{p,q\\};\\mathbb Z)\\) as an integer.",
      "Choose disjoint open balls around the two points and excise the complement of the balls. The remaining pair is a disjoint union of two pairs, each an open ball relative to the ball punctured at its center. The long exact sequence identifies each third relative homology group with the punctured ball’s second homology, \\(H_2(S^2)\\cong\\mathbb Z\\), so the total free rank is 2."
    ]
  },
  "alg-top-munkres-01.ch03.q09": {
    "source": [
      "공간의 삼중쌍 \\(B\\subseteq A\\subseteq X\\)에 대해 정수 계수 상대 호몰로지가 \\(H_3(A,B)=0\\), \\(H_3(X,B)\\cong\\mathbb Z^2\\), \\(H_2(A,B)\\cong\\mathbb Z^5\\), \\(H_2(X,B)\\cong\\mathbb Z^3\\)이다. 포함 유도 사상 \\(H_2(A,B)\\to H_2(X,B)\\)의 상은 자유 계수 2를 갖는다. \\(H_3(X,A;\\mathbb Z)\\)의 자유 계수를 구하라. 답은 정수로 입력하라.",
      "삼중쌍의 긴 완전열은 \\(0\\to\\mathbb Z^2\\to H_3(X,A)\\to\\mathbb Z^5\\to\\mathbb Z^3\\)의 완전한 구간을 제공한다. 마지막 사상의 핵은 자유 계수 \\(5-2=3\\)을 갖는다. 따라서 \\(H_3(X,A)\\)는 자유 계수 2인 군과 자유 계수 3인 군의 확장이며, 핵이 자유 아벨군이므로 이 확장은 분할된다. 답은 5이다."
    ],
    "en": [
      "For a triple of spaces \\(B\\subseteq A\\subseteq X\\), suppose the relative integer homology groups satisfy \\(H_3(A,B)=0\\), \\(H_3(X,B)\\cong\\mathbb Z^2\\), \\(H_2(A,B)\\cong\\mathbb Z^5\\), and \\(H_2(X,B)\\cong\\mathbb Z^3\\). The image of the inclusion-induced map \\(H_2(A,B)\\to H_2(X,B)\\) has free rank 2. Find the free rank of \\(H_3(X,A;\\mathbb Z)\\). Enter an integer.",
      "The long exact sequence of the triple provides the exact segment \\(0\\to\\mathbb Z^2\\to H_3(X,A)\\to\\mathbb Z^5\\to\\mathbb Z^3\\). The kernel of the last map has free rank \\(5-2=3\\). Thus \\(H_3(X,A)\\) is an extension of a free abelian group of rank 3 by one of rank 2. The extension splits because the quotient is free abelian. The answer is 5."
    ]
  },
  "alg-top-munkres-01.ch06.q01": {
    "source": [
      "어떤 공간 X에 대해 \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/6\\mathbb Z\\)이고 \\(H_1(X;\\mathbb Z)=0\\)이라고 하자. \\(H_2(X;\\mathbb Z/4\\mathbb Z)\\)와 동형인 아벨군은?",
      "호몰로지의 보편 계수 정리에서 1차 정수 호몰로지가 0이므로 Tor 항이 사라진다. 따라서 답은 \\((\\mathbb Z/6\\mathbb Z)\\otimes(\\mathbb Z/4\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\)이다. 위수는 2이므로 영군, 위수 4인 순환군, 위수 6인 순환군은 모두 제외된다.",
      "영군",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)"
    ],
    "en": [
      "Suppose a space X satisfies \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/6\\mathbb Z\\) and \\(H_1(X;\\mathbb Z)=0\\). Which abelian group is isomorphic to \\(H_2(X;\\mathbb Z/4\\mathbb Z)\\)?",
      "The Tor term in the universal coefficient theorem for homology vanishes because first integer homology is zero. Thus the answer is \\((\\mathbb Z/6\\mathbb Z)\\otimes(\\mathbb Z/4\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\). Its order is 2, excluding the trivial group and the cyclic groups of orders 4 and 6.",
      "The trivial group",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)"
    ]
  },
  "alg-top-munkres-01.ch06.q02": {
    "source": [
      "어떤 공간 X에 대해 \\(H_3(X;\\mathbb Z)=0\\)이고 \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/5\\mathbb Z\\)이다. \\(H_3(X;\\mathbb F_5)\\)는 어떤 벡터 공간과 동형인가?",
      "보편 계수 정리에서 텐서곱 항은 0이지만 \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/5\\mathbb Z,\\mathbb F_5)\\cong\\mathbb F_5\\)이다. 따라서 차원은 정확히 1이며, 차원 0, 2, 5인 나머지 선택지는 모두 틀리다.",
      "영벡터 공간",
      "\\(\\mathbb F_5^2\\)",
      "\\(\\mathbb F_5\\)",
      "\\(\\mathbb F_5^5\\)"
    ],
    "en": [
      "Suppose a space X satisfies \\(H_3(X;\\mathbb Z)=0\\) and \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/5\\mathbb Z\\). Which vector space is isomorphic to \\(H_3(X;\\mathbb F_5)\\)?",
      "The tensor-product term in the universal coefficient theorem vanishes, but \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/5\\mathbb Z,\\mathbb F_5)\\cong\\mathbb F_5\\). The dimension is exactly 1, excluding the alternatives of dimensions 0, 2, and 5.",
      "The zero vector space",
      "\\(\\mathbb F_5^2\\)",
      "\\(\\mathbb F_5\\)",
      "\\(\\mathbb F_5^5\\)"
    ]
  },
  "alg-top-munkres-01.ch06.q03": {
    "source": [
      "유한 CW 복합체 X에 대해 \\(H_n(X;\\mathbb Z)\\cong\\mathbb Z^2\\oplus\\mathbb Z/12\\mathbb Z\\), \\(H_{n-1}(X;\\mathbb Z)\\cong\\mathbb Z/18\\mathbb Z\\)라고 하자. 단, \\(n\\geq 2\\)이다. \\(H_n(X;\\mathbb Q)\\)와 동형인 벡터 공간은?",
      "유리수체는 정수 위의 평탄 가군이므로 Tor 항이 사라진다. 유한 꼬임군과 유리수체의 텐서곱도 0이다. 따라서 자유 부분만 남아 \\(H_n(X;\\mathbb Q)\\cong\\mathbb Q^2\\)이다. 차원 0, 3, 4는 모두 실제 자유 계수와 일치하지 않는다.",
      "영벡터 공간",
      "\\(\\mathbb Q^3\\)",
      "\\(\\mathbb Q^4\\)",
      "\\(\\mathbb Q^2\\)"
    ],
    "en": [
      "Let X be a finite CW complex with \\(H_n(X;\\mathbb Z)\\cong\\mathbb Z^2\\oplus\\mathbb Z/12\\mathbb Z\\) and \\(H_{n-1}(X;\\mathbb Z)\\cong\\mathbb Z/18\\mathbb Z\\), where \\(n\\geq 2\\). Which vector space is isomorphic to \\(H_n(X;\\mathbb Q)\\)?",
      "The rational numbers form a flat module over the integers, so the Tor term vanishes. Tensoring a finite torsion group with the rationals also gives zero. Only the free part remains, yielding \\(H_n(X;\\mathbb Q)\\cong\\mathbb Q^2\\). Dimensions 0, 3, and 4 are inconsistent with the actual free rank.",
      "The zero vector space",
      "\\(\\mathbb Q^3\\)",
      "\\(\\mathbb Q^4\\)",
      "\\(\\mathbb Q^2\\)"
    ]
  },
  "alg-top-munkres-01.ch06.q04": {
    "source": [
      "어떤 공간 X와 정수 \\(n\\geq 2\\)에 대해 \\(H_n(X;\\mathbb Z)\\cong\\mathbb Z^2\\oplus\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/9\\mathbb Z\\)이고 \\(H_{n-1}(X;\\mathbb Z)\\cong\\mathbb Z/10\\mathbb Z\\oplus\\mathbb Z/15\\mathbb Z\\)이다. \\(\\dim_{\\mathbb F_3}H_n(X;\\mathbb F_3)\\)를 구하라. 답은 정수로 입력하라.",
      "텐서곱 항에서 자유 부분이 차원 2를, 위수 6과 9인 순환군이 각각 차원 1을 제공한다. Tor 항에서는 위수 15인 순환군만 차원 1을 제공한다. 위수 10인 순환군은 기여하지 않는다. 전체 차원은 \\(2+1+1+1=5\\)이다."
    ],
    "en": [
      "For a space X and an integer \\(n\\geq 2\\), suppose \\(H_n(X;\\mathbb Z)\\cong\\mathbb Z^2\\oplus\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/9\\mathbb Z\\) and \\(H_{n-1}(X;\\mathbb Z)\\cong\\mathbb Z/10\\mathbb Z\\oplus\\mathbb Z/15\\mathbb Z\\). Find \\(\\dim_{\\mathbb F_3}H_n(X;\\mathbb F_3)\\). Enter an integer.",
      "In the tensor-product term, the free part contributes dimension 2, and the cyclic groups of orders 6 and 9 each contribute dimension 1. In the Tor term, only the cyclic group of order 15 contributes dimension 1. The cyclic group of order 10 contributes nothing. The total dimension is \\(2+1+1+1=5\\)."
    ]
  },
  "alg-top-munkres-01.ch06.q05": {
    "source": [
      "임의의 공간 X와 정수 \\(n\\geq 1\\)에 대해 \\(H_n(X;\\mathbb Z)=0\\)이면 모든 소수 p에 대해 \\(H_n(X;\\mathbb F_p)=0\\)이다.",
      "거짓이다. 보편 계수 정리의 Tor 항은 한 차수 아래의 정수 호몰로지에서 발생할 수 있다. 예를 들어 \\(X=\\mathbb{RP}^2\\), \\(n=2\\), \\(p=2\\)이면 \\(H_2(X;\\mathbb Z)=0\\)이지만 \\(H_1(X;\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\)이므로 \\(H_2(X;\\mathbb F_2)\\cong\\mathbb F_2\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every space X and integer \\(n\\geq 1\\), if \\(H_n(X;\\mathbb Z)=0\\), then \\(H_n(X;\\mathbb F_p)=0\\) for every prime p.",
      "This is false. The Tor term in the universal coefficient theorem can arise from integer homology one degree lower. For example, take \\(X=\\mathbb{RP}^2\\), \\(n=2\\), and \\(p=2\\). Then \\(H_2(X;\\mathbb Z)=0\\), but \\(H_1(X;\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\), so \\(H_2(X;\\mathbb F_2)\\cong\\mathbb F_2\\).",
      "True",
      "False"
    ]
  },
  "alg-top-munkres-01.ch06.q06": {
    "source": [
      "경로 연결 유한 CW 복합체 X에 대해 \\(H_1(X;\\mathbb Z)\\)의 꼬임 부분은 순환군이고 그 위수는 12의 약수라고 하자. \\(\\dim_{\\mathbb Q}H_1(X;\\mathbb Q)=1\\), \\(\\dim_{\\mathbb F_2}H_1(X;\\mathbb F_2)=2\\), \\(\\dim_{\\mathbb F_3}H_1(X;\\mathbb F_3)=1\\)이다. 또한 \\(H_1(X;\\mathbb Z/4\\mathbb Z)\\)의 위수는 16이다. 정수 계수 1차 호몰로지군은?",
      "유리수 계수 차원으로부터 자유 계수는 1이다. 경로 연결성에 의해 0차 정수 호몰로지는 자유이므로 1차 보편 계수 정리에서 Tor 항이 없다. 꼬임군의 위수를 d라고 하면 소수체 차원 조건으로 \\(2\\mid d\\), \\(3\\nmid d\\)를 얻는다. d는 12의 약수이므로 2 또는 4이다. 계수군을 \\(\\mathbb Z/4\\mathbb Z\\)로 바꾸면 위수는 \\(4\\gcd(d,4)=16\\)이므로 d는 4이다. d가 2이면 위수가 8이고, d가 6 또는 12이면 소수 3에 대한 차원이 2가 되어 조건에 어긋난다.",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/12\\mathbb Z\\)"
    ],
    "en": [
      "Let X be a path-connected finite CW complex whose torsion subgroup in \\(H_1(X;\\mathbb Z)\\) is cyclic and has order dividing 12. Suppose \\(\\dim_{\\mathbb Q}H_1(X;\\mathbb Q)=1\\), \\(\\dim_{\\mathbb F_2}H_1(X;\\mathbb F_2)=2\\), and \\(\\dim_{\\mathbb F_3}H_1(X;\\mathbb F_3)=1\\). Suppose also that \\(H_1(X;\\mathbb Z/4\\mathbb Z)\\) has order 16. What is the first integer homology group?",
      "The rational dimension gives free rank 1. Path-connectedness makes zeroth integer homology free, so the Tor term in degree 1 vanishes. Writing d for the order of the torsion subgroup, the prime-field dimensions imply \\(2\\mid d\\) and \\(3\\nmid d\\). Since d divides 12, it is either 2 or 4. With coefficients in \\(\\mathbb Z/4\\mathbb Z\\), the order is \\(4\\gcd(d,4)=16\\), forcing d to be 4. The value d=2 would give order 8, while d=6 or d=12 would give dimension 2 over the field of three elements.",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/12\\mathbb Z\\)"
    ]
  },
  "alg-top-munkres-01.ch06.q07": {
    "source": [
      "경로 연결 공간 \\(X\\)에서 \\(H_1(X;\\mathbb Z)\\cong\\mathbb Z/8\\mathbb Z\\)이다. 계수군의 단사 \\(j:\\mathbb Z/2\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\), \\(j(1)=2\\)가 유도하는 \\(j_*:H_1(X;\\mathbb Z/2\\mathbb Z)\\to H_1(X;\\mathbb Z/4\\mathbb Z)\\)의 상은 무엇인가?",
      "\\(H_0(X;\\mathbb Z)\\)는 자유 아벨군이므로 보편 계수 정리의 자연성에 따라 \\(j_*\\)는 \\(\\mathbb Z/8\\mathbb Z\\)에 \\(j\\)를 텐서한 사상으로 식별된다. 계수군 \\(G\\)가 각각 \\(\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\)이면 \\(8G=0\\)이므로 \\((\\mathbb Z/8\\mathbb Z)\\otimes G\\cong G/8G=G\\)이다. 따라서 유도 사상의 상은 \\(\\{0,2\\}\\)이다.",
      "영부분군",
      "\\(\\mathbb Z/4\\mathbb Z\\) 전체",
      "\\(\\mathbb Z/4\\mathbb Z\\)에서 \\(2\\)가 생성하는 부분군",
      "\\(\\mathbb Z/4\\mathbb Z\\)에서 \\(1\\)과 \\(3\\)으로 이루어진 부분집합"
    ],
    "en": [
      "Let \\(X\\) be path connected with \\(H_1(X;\\mathbb Z)\\cong\\mathbb Z/8\\mathbb Z\\). What is the image of \\(j_*:H_1(X;\\mathbb Z/2\\mathbb Z)\\to H_1(X;\\mathbb Z/4\\mathbb Z)\\), induced by the coefficient injection \\(j:\\mathbb Z/2\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\), \\(j(1)=2\\)?",
      "Since \\(H_0(X;\\mathbb Z)\\) is free abelian, the natural universal coefficient isomorphism identifies \\(j_*\\) with tensoring \\(j\\) by \\(\\mathbb Z/8\\mathbb Z\\). For either coefficient group \\(G\\), we have \\(8G=0\\), so \\((\\mathbb Z/8\\mathbb Z)\\otimes G\\cong G/8G=G\\). The image is therefore \\(\\{0,2\\}\\).",
      "The zero subgroup",
      "All of \\(\\mathbb Z/4\\mathbb Z\\)",
      "The subgroup generated by \\(2\\) in \\(\\mathbb Z/4\\mathbb Z\\)",
      "The subset consisting of \\(1\\) and \\(3\\) in \\(\\mathbb Z/4\\mathbb Z\\)"
    ]
  },
  "alg-top-munkres-01.ch06.q08": {
    "source": [
      "경로 연결 유한 CW 복합체 X에 대해 3차보다 높은 모든 정수 계수 호몰로지군이 0이다. 각 \\(n=1,2,3\\)에서 \\(b_n=\\dim_{\\mathbb Q}H_n(X;\\mathbb Q)\\), \\(d_n=\\dim_{\\mathbb F_2}H_n(X;\\mathbb F_2)\\)라고 하자. \\((b_1,b_2,b_3)=(1,2,1)\\), \\((d_1,d_2,d_3)=(3,7,5)\\)이다. \\(H_3(X;\\mathbb Z)\\)의 2-일차 꼬임 부분을 소수 거듭제곱 위수의 순환군들로 분해할 때 순환 인자의 개수를 구하라. 답은 정수로 입력하라.",
      "정수 계수 n차 호몰로지의 2-일차 순환 인자 수를 \\(t_n\\)이라 하자. 보편 계수 정리에 의해 \\(d_n=b_n+t_n+t_{n-1}\\)이다. 0차 호몰로지가 자유이므로 \\(t_0=0\\)이다. 따라서 \\(t_1=3-1=2\\), \\(t_2=7-2-2=3\\), \\(t_3=5-1-3=1\\)이다. 요구된 개수는 1이며, 개별 순환 인자의 위수는 알 필요가 없다."
    ],
    "en": [
      "Let X be a path-connected finite CW complex whose integer homology vanishes above degree 3. For \\(n=1,2,3\\), write \\(b_n=\\dim_{\\mathbb Q}H_n(X;\\mathbb Q)\\) and \\(d_n=\\dim_{\\mathbb F_2}H_n(X;\\mathbb F_2)\\). Suppose \\((b_1,b_2,b_3)=(1,2,1)\\) and \\((d_1,d_2,d_3)=(3,7,5)\\). Find the number of cyclic factors in the prime-power decomposition of the 2-primary torsion subgroup of \\(H_3(X;\\mathbb Z)\\). Enter an integer.",
      "Let \\(t_n\\) denote the number of 2-primary cyclic factors in degree n of integer homology. The universal coefficient theorem gives \\(d_n=b_n+t_n+t_{n-1}\\). Zeroth homology is free, so \\(t_0=0\\). Consequently, \\(t_1=3-1=2\\), \\(t_2=7-2-2=3\\), and \\(t_3=5-1-3=1\\). The required number is 1; the individual orders of the cyclic factors need not be determined."
    ]
  },
  "alg-top-munkres-01.ch06.q09": {
    "source": [
      "공간 X에 대해 \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/8\\mathbb Z\\)이고 \\(H_3(X;\\mathbb Z)\\cong\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)이다. 계수의 짧은 완전열 \\(0\\to\\mathbb Z\\xrightarrow{4}\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\to0\\)에서 유도되는 연결 준동형 \\(\\beta:H_3(X;\\mathbb Z/4\\mathbb Z)\\to H_2(X;\\mathbb Z)\\)의 상의 위수를 구하라. 답은 정수로 입력하라.",
      "계수의 긴 완전열에 의해 \\(\\operatorname{im}\\beta=\\ker(4:H_2(X;\\mathbb Z)\\to H_2(X;\\mathbb Z))\\)이다. 위수 12인 순환군에서 4배 사상의 핵은 위수 4이고, 위수 8인 순환군에서도 핵의 위수는 4이다. 따라서 상의 위수는 \\(4\\cdot4=16\\)이다. 3차 정수 호몰로지의 자유 부분과 꼬임 부분은 연결 준동형의 핵에는 영향을 주지만 상의 위수에는 영향을 주지 않는다."
    ],
    "en": [
      "Suppose a space X satisfies \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/8\\mathbb Z\\) and \\(H_3(X;\\mathbb Z)\\cong\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\). Consider the connecting homomorphism \\(\\beta:H_3(X;\\mathbb Z/4\\mathbb Z)\\to H_2(X;\\mathbb Z)\\) induced by the short exact sequence of coefficient groups \\(0\\to\\mathbb Z\\xrightarrow{4}\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\to0\\). Find the order of its image. Enter an integer.",
      "Exactness of the coefficient long exact sequence gives \\(\\operatorname{im}\\beta=\\ker(4:H_2(X;\\mathbb Z)\\to H_2(X;\\mathbb Z))\\). Multiplication by 4 has a kernel of order 4 on the cyclic group of order 12 and also a kernel of order 4 on the cyclic group of order 8. The image therefore has order \\(4\\cdot4=16\\). The free and torsion parts of third integer homology affect the kernel of the connecting homomorphism but not the order of its image."
    ]
  }
});
