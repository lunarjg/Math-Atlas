// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at17.switzer.ch07.q01": {
    "source": [
      "축소 정수 호몰로지에서 \\(X=S^2\\vee S^4\\)일 때 \\(\\widetilde H_4(X)\\)는?",
      "쐐기합 공리에 의해 4차 구면만 기여한다.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "en": [
      "In reduced integral homology, what is \\(\\widetilde H_4(X)\\) for \\(X=S^2\\vee S^4\\)?",
      "By the wedge axiom, only the 4-sphere contributes.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ]
  },
  "at17.switzer.ch07.q02": {
    "source": [
      "축소 코호몰로지 이론 \\(E\\)에서 \\(E^1(X)\\)와 자연스럽게 동형인 군은?",
      "현수 동형은 코호몰로지 차수를 1만큼 올린다.",
      "\\(E^0(\\Sigma X)\\)",
      "\\(E^1(\\Sigma X)\\)",
      "\\(E^2(\\Sigma X)\\)",
      "\\(E^3(\\Sigma X)\\)"
    ],
    "en": [
      "For a reduced cohomology theory \\(E\\), which group is naturally isomorphic to \\(E^1(X)\\)?",
      "The suspension isomorphism raises cohomological degree by one.",
      "\\(E^0(\\Sigma X)\\)",
      "\\(E^1(\\Sigma X)\\)",
      "\\(E^2(\\Sigma X)\\)",
      "\\(E^3(\\Sigma X)\\)"
    ]
  },
  "at17.switzer.ch07.q03": {
    "source": [
      "세 점으로 이루어진 이산 공간의 축소 유리수 0차 호몰로지 차원은? 답을 정수로 입력하라.",
      "증대 사상의 핵은 차원 2이다."
    ],
    "en": [
      "What is the dimension of reduced rational homology in degree zero of a discrete three-point space? Enter an integer.",
      "The augmentation kernel has dimension two."
    ]
  },
  "at17.switzer.ch07.q04": {
    "source": [
      "축소 호몰로지 이론 \\(E\\)에서 정수 \\(n\\)이 짝수이면 \\(E_n(S^0)\\cong\\mathbb Q\\)이고 홀수이면 0이다. \\(E_5(S^1\\vee S^3\\vee S^6)\\)의 유리 벡터 공간 차원을 구하라. 답을 정수로 입력하라.",
      "현수 동형과 유한 쐐기합 공리에 따라 \\(E_4(S^0)\\), \\(E_2(S^0)\\), \\(E_{-1}(S^0)\\)을 더한다. 처음 두 항만 살아남는다."
    ],
    "en": [
      "In a reduced homology theory \\(E\\), the coefficient group \\(E_n(S^0)\\) is \\(\\mathbb Q\\) for even \\(n\\) and zero for odd \\(n\\). Find the rational vector-space dimension of \\(E_5(S^1\\vee S^3\\vee S^6)\\). Enter an integer.",
      "Suspension and the finite wedge axiom give the direct sum of \\(E_4(S^0)\\), \\(E_2(S^0)\\), and \\(E_{-1}(S^0)\\). Only the first two summands are nonzero."
    ]
  },
  "at17.switzer.ch07.q05": {
    "source": [
      "기점이 0차 셀인 수축 가능한 CW 복합체 \\(X\\)와 \\(Y\\)에 대해 모든 축소 호몰로지 이론 \\(E\\)는 모든 기점 보존 사상 \\(X\\to Y\\)를 각 차수에서 동형으로 보낸다.",
      "두 공간 모두 기점을 0차 셀로 택하면 점과 기점을 보존하는 호모토피 동치이다. 양쪽의 축소 호몰로지는 모두 0이므로 유도 준동형은 동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X\\) and \\(Y\\) are based contractible CW complexes with basepoints that are 0-cells, then every based map \\(X\\to Y\\) induces an isomorphism in every degree of any reduced homology theory.",
      "Both based complexes are based homotopy equivalent to a point. Their reduced groups vanish, and the map between zero groups is an isomorphism.",
      "True",
      "False"
    ]
  },
  "at17.switzer.ch07.q06": {
    "source": [
      "\\(X\\)는 차수 6인 사상 \\(S^2\\to S^2\\)의 사상 원뿔이다. 축소 정수 코호몰로지에서 3차 군은?",
      "코호몰로지 완전열에서 6배 사상의 여핵이다.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)"
    ],
    "en": [
      "Let \\(X\\) be the mapping cone of a degree-six map \\(S^2\\to S^2\\). What is its reduced integral cohomology in degree three?",
      "The cohomology exact sequence identifies it with the cokernel of multiplication by six.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)"
    ]
  },
  "at17.switzer.ch07.q07": {
    "source": [
      "\\(X=S^2\\times S^4\\)이고 \\(A=(S^2\\times\\{*\\})\\cup(\\{*\\}\\times S^4)\\)이다. 쌍 \\((X,A)\\)의 완전열에서 \\(H_6(X;\\mathbb Z)\\to H_6(X,A;\\mathbb Z)\\)는 어떤 사상인가?",
      "\\(A\\simeq S^2\\vee S^4\\)이므로 \\(H_6(A)=H_5(A)=0\\)이고 주어진 사상은 동형이다. \\(X/A\\cong S^2\\wedge S^4\\cong S^6\\)이므로 두 군은 \\(\\mathbb Z\\)이다.",
      "\\(\\mathbb Z\\to\\mathbb Z\\)인 동형",
      "\\(\\mathbb Z\\to\\mathbb Z\\)인 영사상",
      "\\(\\mathbb Z\\to\\mathbb Z/2\\)인 전사",
      "\\(\\mathbb Z\\to\\mathbb Z\\)인 지수 2의 단사"
    ],
    "en": [
      "Let \\(X=S^2\\times S^4\\) and \\(A=(S^2\\times\\{*\\})\\cup(\\{*\\}\\times S^4)\\). In the exact sequence of the pair \\((X,A)\\), what is the map \\(H_6(X;\\mathbb Z)\\to H_6(X,A;\\mathbb Z)\\)?",
      "Since \\(A\\simeq S^2\\vee S^4\\), we have \\(H_6(A)=H_5(A)=0\\), so the map is an isomorphism. The quotient \\(X/A\\cong S^2\\wedge S^4\\cong S^6\\) identifies both groups with \\(\\mathbb Z\\).",
      "An isomorphism \\(\\mathbb Z\\to\\mathbb Z\\)",
      "The zero map \\(\\mathbb Z\\to\\mathbb Z\\)",
      "A surjection \\(\\mathbb Z\\to\\mathbb Z/2\\)",
      "An injection \\(\\mathbb Z\\to\\mathbb Z\\) with image of index two"
    ]
  },
  "at17.switzer.ch07.q08": {
    "source": [
      "보통 정수 코호몰로지에서 무한 쐐기합 \\(X=\\bigvee_{j\\ge1}S^2\\)의 축소 2차 군은?",
      "코호몰로지 쐐기합 공리는 직합이 아니라 직곱을 준다.",
      "\\(\\bigoplus_{j\\ge1}\\mathbb Z\\)",
      "\\(\\prod_{j\\ge1}\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(0\\)"
    ],
    "en": [
      "In ordinary integral cohomology, what is the reduced degree-two group of the infinite wedge \\(X=\\bigvee_{j\\ge1}S^2\\)?",
      "The cohomology wedge axiom gives a product rather than a direct sum.",
      "\\(\\bigoplus_{j\\ge1}\\mathbb Z\\)",
      "\\(\\prod_{j\\ge1}\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(0\\)"
    ]
  },
  "at17.switzer.ch07.q09": {
    "source": [
      "\\(X\\)는 \\(S^2\\vee S^2\\)에 두 3차 셀을 붙인 CW 복합체이다. 정수 셀 경계 행렬이 \\(\\begin{pmatrix}2&4\\\\0&6\\end{pmatrix}\\)이다. \\(H^3(X;\\mathbb Z)\\)의 원소 수는? 답을 정수로 입력하라.",
      "코경계는 전치 행렬이며 여핵의 크기는 행렬식 절댓값 12이다."
    ],
    "en": [
      "Let \\(X\\) be obtained by attaching two 3-cells to \\(S^2\\vee S^2\\). The integral cellular boundary matrix is \\(\\begin{pmatrix}2&4\\\\0&6\\end{pmatrix}\\). How many elements does \\(H^3(X;\\mathbb Z)\\) have? Enter an integer.",
      "The coboundary is the transpose, whose cokernel has order equal to the absolute determinant, twelve."
    ]
  },
  "at17.switzer.ch08.q01": {
    "source": [
      "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(E_j=K(\\mathbb Z,j)\\)인 표준 Eilenberg–Mac Lane 스펙트럼에서 \\(\\pi_0 E\\)는?",
      "표준 구조 사상은 해당 정수 군 사이에 동형을 유도한다.",
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)"
    ],
    "en": [
      "Use sequential spectra with structure maps \\(\\Sigma E_j\\to E_{j+1}\\) and \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\). What is \\(\\pi_0 E\\) for the standard Eilenberg–Mac Lane spectrum with \\(E_j=K(\\mathbb Z,j)\\)?",
      "The standard structure maps induce isomorphisms on the indicated integer groups.",
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "at17.switzer.ch08.q02": {
    "source": [
      "\\(\\Omega\\)-스펙트럼 \\(E\\)의 수반 구조 사상 \\(E_j\\to\\Omega E_{j+1}\\)은 약한 호모토피 동치이다. \\(\\pi_2(E_0)\\cong\\mathbb Z/5\\)이면 \\(\\pi_3(E_1)\\)는 어떤 군과 동형인가?",
      "수반 구조 사상은 \\(\\pi_2(E_0)\\cong\\pi_2(\\Omega E_1)\\)을 유도하고, 루프 공간의 차수 이동으로 우변은 \\(\\pi_3(E_1)\\)이다.",
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Z/25\\)",
      "\\(\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "en": [
      "The adjoint structure maps \\(E_j\\to\\Omega E_{j+1}\\) of an \\(\\Omega\\)-spectrum \\(E\\) are weak homotopy equivalences. If \\(\\pi_2(E_0)\\cong\\mathbb Z/5\\), which group is isomorphic to \\(\\pi_3(E_1)\\)?",
      "The adjoint induces \\(\\pi_2(E_0)\\cong\\pi_2(\\Omega E_1)\\), and the loop-space shift identifies the latter with \\(\\pi_3(E_1)\\).",
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Z/25\\)",
      "\\(\\mathbb Z\\)",
      "\\(0\\)"
    ]
  },
  "at17.switzer.ch08.q03": {
    "source": [
      "안정 차수 규약 \\(\\pi_k(\\Sigma^r E)=\\pi_{k-r}(E)\\)를 사용한다. \\(H\\mathbb Q\\)의 유일한 비영 호모토피 군은 0차에 있다. \\(\\Sigma^7H\\mathbb Q\\)의 비영 군 차수는? 답을 정수로 입력하라.",
      "차수 이동으로 \\(k-7=0\\)이다."
    ],
    "en": [
      "Use the stable grading \\(\\pi_k(\\Sigma^r E)=\\pi_{k-r}(E)\\). The only nonzero homotopy group of \\(H\\mathbb Q\\) is in degree zero. In which degree is the nonzero group of \\(\\Sigma^7H\\mathbb Q\\)? Enter an integer.",
      "The shift gives \\(k-7=0\\)."
    ]
  },
  "at17.switzer.ch08.q04": {
    "source": [
      "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(E_j=S^{j+4}\\)이고 구조 사상은 표준 현수 동형이다. \\(\\pi_4 E\\)의 정수 자유 계수(rank)는? 답을 정수로 입력하라.",
      "구면의 차수 군은 정수이고 현수는 차수를 보존한다."
    ],
    "en": [
      "Use sequential spectra with structure maps \\(\\Sigma E_j\\to E_{j+1}\\) and \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\). Let \\(E_j=S^{j+4}\\) with the standard suspension identifications as structure maps. What is the integral rank of \\(\\pi_4 E\\)? Enter an integer.",
      "The degree groups of spheres are infinite cyclic and suspension preserves degree."
    ]
  },
  "at17.switzer.ch08.q05": {
    "source": [
      "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. 모든 구조 사상이 상수 사상인 순차 스펙트럼은 각 층이 비수축 공간이더라도 모든 안정 호모토피 군이 0이다.",
      "직접극한의 모든 전이 사상이 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Use sequential spectra with structure maps \\(\\Sigma E_j\\to E_{j+1}\\) and \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\). A sequential spectrum whose structure maps are all constant has zero stable homotopy groups, even if its levels are noncontractible.",
      "All transition homomorphisms in the direct limit are zero.",
      "True",
      "False"
    ]
  },
  "at17.switzer.ch08.q06": {
    "source": [
      "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(E_j=S^j\\)이고 각 구조 사상은 차수 2인 사상이다. \\(\\pi_0 E\\)는?",
      "충분히 큰 층에서 정수 군의 전이 사상은 2배이다. 직접극한은 2를 가역화한 정수환의 덧셈군이다.",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/2]\\)"
    ],
    "en": [
      "Use sequential spectra with structure maps \\(\\Sigma E_j\\to E_{j+1}\\) and \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\). Let \\(E_j=S^j\\) with each structure map of degree two. What is \\(\\pi_0 E\\)?",
      "In sufficiently high levels the transition maps on the degree groups multiply by two. Their direct limit is the additive group of the integers with two inverted.",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/2]\\)"
    ]
  },
  "at17.switzer.ch08.q07": {
    "source": [
      "안정 호모토피 범주에서 \\(H\\mathbb Z\\)의 5배 자기 사상의 여섬유를 \\(C\\)라 한다. \\(\\pi_k(\\Sigma^{-2}C)=\\pi_{k+2}(C)\\) 규약에서 \\(\\Sigma^{-2}C\\)의 비영 안정 호모토피 군은?",
      "완전열에서 0차 여핵만 남고 역현수로 차수가 -2가 된다.",
      "\\(\\pi_2=\\mathbb Z/5\\)",
      "\\(\\pi_{-2}=\\mathbb Z/5\\)",
      "\\(\\pi_{-1}=\\mathbb Z\\)",
      "\\(\\pi_0=\\mathbb Z/5\\)"
    ],
    "en": [
      "In the stable homotopy category let \\(C\\) be the cofiber of multiplication by five on \\(H\\mathbb Z\\). Using \\(\\pi_k(\\Sigma^{-2}C)=\\pi_{k+2}(C)\\), which stable homotopy group of \\(\\Sigma^{-2}C\\) is nonzero?",
      "Exactness leaves only the degree-zero cokernel, and desuspension moves it to degree minus two.",
      "\\(\\pi_2=\\mathbb Z/5\\)",
      "\\(\\pi_{-2}=\\mathbb Z/5\\)",
      "\\(\\pi_{-1}=\\mathbb Z\\)",
      "\\(\\pi_0=\\mathbb Z/5\\)"
    ]
  },
  "at17.switzer.ch08.q08": {
    "source": [
      "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(f:E\\to F\\)가 모든 \\(j\\ge 10\\)에서 층별 약한 호모토피 동치이다. 반드시 성립하는 것은?",
      "직접극한은 공종인 꼬리 부분만으로 계산되므로 모든 안정 호모토피 군에서 동형이다. 초기 층의 동치는 필요하지 않다.",
      "모든 층에서 위상동형이다.",
      "0차 안정 군만 동형이다.",
      "안정 약한 동치이다.",
      "초기 층도 반드시 약한 동치이다."
    ],
    "en": [
      "Use sequential spectra with structure maps \\(\\Sigma E_j\\to E_{j+1}\\) and \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\). Suppose \\(f:E\\to F\\) is a levelwise weak homotopy equivalence for every \\(j\\ge 10\\). What must hold?",
      "The cofinal tail computes the direct limit, so all stable homotopy groups are isomorphic under the map. Equivalence at initial levels is unnecessary.",
      "It is a homeomorphism at every level.",
      "It induces an isomorphism only in stable degree zero.",
      "It is a stable weak equivalence.",
      "It must also be a weak equivalence at the initial levels."
    ]
  },
  "at17.switzer.ch08.q09": {
    "source": [
      "구면 스펙트럼 \\(S\\)의 안정 군은 \\(\\pi_0 S=\\mathbb Z\\), \\(\\pi_1 S=\\mathbb Z/2\\), \\(\\pi_2 S=\\mathbb Z/2\\)이다. 4배 자기 사상의 여섬유 \\(M\\)에 대해 \\(\\pi_2 M\\)의 원소 수는? 답을 정수로 입력하라.",
      "완전열에서 2차의 여핵과 1차의 핵이 각각 크기 2이므로 확장군의 크기는 4이다. 분할 여부는 필요 없다."
    ],
    "en": [
      "The sphere spectrum \\(S\\) has stable groups \\(\\pi_0 S=\\mathbb Z\\), \\(\\pi_1 S=\\mathbb Z/2\\), and \\(\\pi_2 S=\\mathbb Z/2\\). How many elements does \\(\\pi_2 M\\) have for the cofiber \\(M\\) of multiplication by four? Enter an integer.",
      "Exactness gives an extension of the degree-one kernel by the degree-two cokernel, each of order two. Its order is four regardless of splitting."
    ]
  }
});
