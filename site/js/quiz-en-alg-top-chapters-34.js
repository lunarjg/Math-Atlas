// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at34.may.ch05.q01": {
    "source": [
      "하우스도르프 공간 \\(X\\)의 콤팩트 생성화 \\(kX\\)에서 열린 집합을 판정하는 조건은?",
      "모든 콤팩트 부분공간과의 교집합이 그 부분공간에서 열려 있어야 한다. 이는 콤팩트 하우스도르프 시험공간에 의한 최종 위상과 같다.",
      "유한 부분집합에서만 검사",
      "모든 콤팩트 부분공간에서 검사",
      "모든 열린 부분공간에서 조밀함",
      "모든 점에서 닫힘"
    ],
    "en": [
      "For a Hausdorff space \\(X\\), what characterizes open subsets of its compactly generated refinement \\(kX\\)?",
      "The intersection with every compact subspace must be relatively open. This agrees with the final topology tested by compact Hausdorff spaces.",
      "Test only finite subsets",
      "Test every compact subspace",
      "Be dense in every open subspace",
      "Be closed at every point"
    ]
  },
  "at34.may.ch05.q02": {
    "source": [
      "이산 공간 \\(D\\)가 세 점을 갖는다. 기점 조건 없이 콤팩트 생성 콤팩트-열린 함수공간 \\(C(D,\\{0,1\\})\\)의 점 개수는? 공역도 이산이다. 답은 정수로 입력하라.",
      "모든 함수가 연속이므로 \\(2^3=8\\)이다."
    ],
    "en": [
      "Let \\(D\\) be a three-point discrete space. How many points does the compactly generated compact-open mapping space \\(C(D,\\{0,1\\})\\) have, with discrete target and no basepoint condition? Enter an integer.",
      "Every function is continuous, giving \\(2^3=8\\)."
    ]
  },
  "at34.may.ch05.q03": {
    "source": [
      "기점이 없는 공간 \\(X=[0,1]\\)과 하우스도르프 공간 \\(Y\\)에 대해 콤팩트-열린 위상의 평가 사상 \\(C(X,Y)\\times X\\to Y\\)은 보통 곱 위상에서 어떠한가?",
      "정의역 \\(X\\)가 국소 콤팩트 하우스도르프이므로 평가 사상은 연속이다.",
      "항상 연속",
      "공역이 이산일 때만 연속",
      "항상 불연속",
      "함수공간이 유한할 때만 연속"
    ],
    "en": [
      "For unbased spaces \\(X=[0,1]\\) and Hausdorff \\(Y\\), what holds for evaluation \\(C(X,Y)\\times X\\to Y\\) with the compact-open topology and ordinary product topology?",
      "Evaluation is continuous because \\(X\\) is locally compact Hausdorff.",
      "Always continuous",
      "Continuous only for discrete targets",
      "Always discontinuous",
      "Continuous only for finite mapping spaces"
    ]
  },
  "at34.may.ch05.q04": {
    "source": [
      "하우스도르프 공간 \\(X\\)가 거리화 가능하면 \\(kX=X\\)이다.",
      "닫히지 않은 집합에서 그 밖의 극한점으로 수렴하는 수열을 택하면 수열과 극한점이 콤팩트 시험공간을 이룬다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a Hausdorff space \\(X\\) is metrizable, then \\(kX=X\\).",
      "A nonclosed set admits a sequence converging to a point outside it; the sequence together with its limit is a compact test subspace.",
      "True",
      "False"
    ]
  },
  "at34.may.ch05.q05": {
    "source": [
      "기점 없는 콤팩트 생성 하우스도르프 공간에서 곱을 \\(k(X\\times Y)\\)로 정의한다. 이 곱의 점 집합은?",
      "콤팩트 생성화는 위상만 바꾸고 점 집합은 보존한다.",
      "서로소 합",
      "연속 함수들의 집합",
      "순서쌍의 집합",
      "대각선 부분집합"
    ],
    "en": [
      "In unbased compactly generated Hausdorff spaces, define the product as \\(k(X\\times Y)\\). What is its underlying set?",
      "Compact generation changes only the topology, not the underlying set.",
      "Disjoint union",
      "Set of continuous functions",
      "Set of ordered pairs",
      "Diagonal subset"
    ]
  },
  "at34.may.ch05.q06": {
    "source": [
      "\\(X\\)가 콤팩트 생성 하우스도르프이고 \\(Y\\)가 하우스도르프이다. 집합 사상 \\(f:X\\to kY\\)에 대해 \\(X\\to Y\\)로 본 사상이 연속이라고 하자. 무엇이 성립하는가?",
      "모든 콤팩트 시험공간에서 합성은 \\(Y\\)로 연속이며 콤팩트 생성화의 정의에 의해 \\(kY\\)로도 연속이다. 따라서 \\(X\\)의 최종 위상으로 결론을 얻는다.",
      "상이 유한해야 한다",
      "역함수가 연속이다",
      "닫힌 사상이어야 한다",
      "원래 사상도 연속이다"
    ],
    "en": [
      "Let \\(X\\) be compactly generated Hausdorff and \\(Y\\) Hausdorff. Suppose a set map \\(f:X\\to kY\\), viewed as a map to \\(Y\\), is continuous. What follows?",
      "Every composite from a compact test space is continuous into \\(Y\\), hence into \\(kY\\) by definition. The final topology on \\(X\\) gives the result.",
      "Its image must be finite",
      "Its inverse is continuous",
      "It must be a closed map",
      "The original map is continuous"
    ]
  },
  "at34.may.ch05.q07": {
    "source": [
      "기점 있는 CW 공간 \\(X=\\mathbb{RP}^2\\vee S^1\\)과 \\(Y=K(\\mathbb Z/4,1)\\)를 생각하자. 콤팩트 생성 기점 보존 콤팩트-열린 함수공간의 경로 성분 중 \\(S^1\\) 성분의 양의 생성원이 \\(\\pi_1(Y)\\)에서 위수 \\(4\\)인 원소로 가는 것은 몇 개인가? 답은 정수로 입력하라.",
      "기점 보존 지수법칙에 따라 경로 성분은 기점 고정 호모토피류이다. \\(K(\\mathbb Z/4,1)\\)로 가는 사상은 기본군 준동형으로 분류된다. \\(\\mathbb Z/2*\\mathbb Z\\)의 \\(\\mathbb Z/2\\) 인자의 생성원은 \\(0,2\\) 중 하나로, 무한 순환 인자의 생성원은 조건에 따라 \\(1,3\\) 중 하나로 간다. 따라서 \\(2\\cdot2=4\\)개이다."
    ],
    "en": [
      "Let \\(X=\\mathbb{RP}^2\\vee S^1\\) and \\(Y=K(\\mathbb Z/4,1)\\) be based CW spaces. In the compactly generated based compact-open mapping space, how many path components have the property that the positive generator of the \\(S^1\\) summand maps to an element of order \\(4\\) in \\(\\pi_1(Y)\\)? Enter an integer.",
      "By the based exponential law, the components are based homotopy classes. Maps into \\(K(\\mathbb Z/4,1)\\) are classified by homomorphisms on the fundamental group. The \\(\\mathbb Z/2\\) factor of \\(\\mathbb Z/2*\\mathbb Z\\) has two possible generator images, \\(0,2\\), and the infinite cyclic factor has two allowed images, \\(1,3\\). Thus there are \\(2\\cdot2=4\\) components."
    ]
  },
  "at34.may.ch05.q08": {
    "source": [
      "콤팩트 생성 하우스도르프 공간의 기점 없는 범주에서 \\(Z\\times_k X\\to Y\\)의 연속 사상에 대응하는 것은? 여기서 \\(\\times_k\\)는 콤팩트 생성 곱이다.",
      "콤팩트 생성 콤팩트-열린 함수공간을 사용하면 지수법칙이 성립한다. 일반 콤팩트-열린 위상만으로는 역방향 연속성이 보장되지 않는다.",
      "\\(Y\\to C(X,Z)\\)",
      "\\(Z\\to kC(X,Y)\\)",
      "\\(X\\to Z\\sqcup Y\\)",
      "\\(Z\\to X\\times Y\\)"
    ],
    "en": [
      "In the unbased category of compactly generated Hausdorff spaces, what corresponds to a continuous map \\(Z\\times_k X\\to Y\\), where \\(\\times_k\\) is the compactly generated product?",
      "The exponential law holds with the compactly generated compact-open mapping space. The ordinary compact-open topology alone does not guarantee continuity in the reverse direction.",
      "\\(Y\\to C(X,Z)\\)",
      "\\(Z\\to kC(X,Y)\\)",
      "\\(X\\to Z\\sqcup Y\\)",
      "\\(Z\\to X\\times Y\\)"
    ]
  },
  "at34.may.ch05.q09": {
    "source": [
      "기점 있는 유한 CW 복합체 \\(X=S^2\\vee S^3\\)와 \\(Y=S^2\\)를 취한다. 콤팩트 생성 기점 보존 함수공간에서 상수 사상을 기점으로 한 \\(\\pi_1\\)의 자유 아벨 랭크는? 곱은 콤팩트 생성 곱이다. 답은 정수로 입력하라.",
      "기점 보존 지수법칙으로 \\(\\pi_1\\cong[\\Sigma X,S^2]_*\\cong\\pi_3(S^2)\\oplus\\pi_4(S^2)\\cong\\mathbb Z\\oplus\\mathbb Z/2\\)이므로 랭크는 1이다."
    ],
    "en": [
      "Let \\(X=S^2\\vee S^3\\) and \\(Y=S^2\\) be based finite CW complexes. What is the free abelian rank of \\(\\pi_1\\) of the compactly generated based mapping space at the constant map? Use compactly generated products. Enter an integer.",
      "The based exponential law gives \\(\\pi_1\\cong[\\Sigma X,S^2]_*\\cong\\pi_3(S^2)\\oplus\\pi_4(S^2)\\cong\\mathbb Z\\oplus\\mathbb Z/2\\), of rank 1."
    ]
  },
  "at34.may.ch14.q01": {
    "source": [
      "정수 계수 보통 특이 호몰로지에서 원판 \\(D^2\\)의 양의 차수 호몰로지는?",
      "원판은 점과 호모토피 동치이고 차원 공리에 의해 점의 양의 차수 호몰로지는 0이다.",
      "모두 0",
      "모두 \\(\\mathbb Z\\)",
      "2차에서만 \\(\\mathbb Z\\)",
      "1차에서만 \\(\\mathbb Z\\)"
    ],
    "en": [
      "For ordinary singular homology with integer coefficients, what is the positive-degree homology of the disk \\(D^2\\)?",
      "The disk is homotopy equivalent to a point, whose positive-degree homology vanishes by the dimension axiom.",
      "All zero",
      "All \\(\\mathbb Z\\)",
      "\\(\\mathbb Z\\) only in degree 2",
      "\\(\\mathbb Z\\) only in degree 1"
    ]
  },
  "at34.may.ch14.q02": {
    "source": [
      "세 개의 서로소인 원의 합집합 \\(X\\)에 대해 정수 계수 축소 호몰로지 \\(\\widetilde H_0(X)\\)의 랭크는?",
      "각 경로 성분은 0차 생성원 하나를 주며 증대 사상의 핵은 랭크 \\(3-1=2\\)이다."
    ],
    "en": [
      "Let \\(X\\) be the disjoint union of three circles. What is the rank of reduced integer homology \\(\\widetilde H_0(X)\\)?",
      "Each path component contributes one degree-zero generator, and the augmentation kernel has rank \\(3-1=2\\)."
    ]
  },
  "at34.may.ch14.q03": {
    "source": [
      "정수 계수 특이 호몰로지에서 포함 \\(S^1\\hookrightarrow D^2\\)가 유도하는 1차 호몰로지 사상은?",
      "원판은 축약 가능하므로 공역 호몰로지가 0이다.",
      "동형사상",
      "단사이지만 전사가 아님",
      "영사상",
      "정의되지 않음"
    ],
    "en": [
      "In integer singular homology, what is the map on first homology induced by \\(S^1\\hookrightarrow D^2\\)?",
      "The disk is contractible, so the target homology group is zero.",
      "An isomorphism",
      "Injective but not surjective",
      "The zero map",
      "Undefined"
    ]
  },
  "at34.may.ch14.q04": {
    "source": [
      "정수 계수 특이 호몰로지에서 포함 \\(\\{0\\}\\hookrightarrow\\mathbb R\\)는 모든 차수에서 동형을 유도한다.",
      "선형 축약은 변형 수축을 주므로 호모토피 공리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "In integer singular homology, the inclusion \\(\\{0\\}\\hookrightarrow\\mathbb R\\) induces isomorphisms in all degrees.",
      "Linear contraction gives a deformation retraction, so the homotopy axiom applies.",
      "True",
      "False"
    ]
  },
  "at34.may.ch14.q05": {
    "source": [
      "정수 계수 특이 호몰로지에서 \\(A\\)가 \\(X\\)의 변형 수축이면 상대군 \\(H_n(X,A)\\)는?",
      "포함이 모든 차수에서 동형을 유도하므로 쌍의 긴 완전열에서 상대군은 0이다.",
      "절대 호몰로지와 항상 같음",
      "모든 차수에서 0",
      "0차에서만 비자명",
      "항상 무한 순환군"
    ],
    "en": [
      "In integer singular homology, if \\(A\\) is a deformation retract of \\(X\\), what is \\(H_n(X,A)\\)?",
      "The inclusion induces isomorphisms in all degrees, so the long exact sequence of the pair forces the relative groups to vanish.",
      "Always equal to absolute homology",
      "Zero in every degree",
      "Nontrivial only in degree zero",
      "Always infinite cyclic"
    ]
  },
  "at34.may.ch14.q06": {
    "source": [
      "정수 계수 특이 호몰로지에서 \\(X=S^1\\times S^1\\), \\(A=S^1\\times\\{1\\}\\)이고 보통 곱 위상을 사용한다. \\(H_1(X,A)\\)는?",
      "두 공간은 연결되어 0차 포함 사상이 동형이다. 1차 포함은 첫 번째 직합 인자의 삽입이므로 상대군은 그 여핵인 \\(\\mathbb Z\\)이다.",
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "In integer singular homology let \\(X=S^1\\times S^1\\), \\(A=S^1\\times\\{1\\}\\), with the ordinary product topology. What is \\(H_1(X,A)\\)?",
      "Both spaces are connected, so inclusion induces an isomorphism in degree zero. In degree one it inserts the first summand, and the relative group is its cokernel \\(\\mathbb Z\\).",
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "at34.may.ch14.q07": {
    "source": [
      "연결 유한 CW 복합체 \\(X\\)의 \\(H_1(X;\\mathbb Z)=\\mathbb Z^4\\)이고, 부분복합체 \\(A\\subset X\\)는 두 원의 쐐기합이다. 두 생성원의 상이 각각 \\((4,2,0,0)\\), \\((2,4,2,0)\\)일 때 \\(H_1(X,A;\\mathbb Z)\\)의 비틀림 부분군의 위수는? 답은 정수로 입력하라.",
      "0차 포함 사상은 동형이므로 상대군은 1차 포함 사상의 여핵이다. 이 행렬의 계수는 \\(2\\)이고 영이 아닌 최대 소행렬식의 절댓값은 \\(12,8,4\\)이다. 최대공약수는 두 비영인 Smith 불변인자의 곱이므로 비틀림 부분군의 위수는 \\(4\\)이다."
    ],
    "en": [
      "Let \\(X\\) be a connected finite CW complex with \\(H_1(X;\\mathbb Z)=\\mathbb Z^4\\), and let \\(A\\subset X\\) be a subcomplex that is a wedge of two circles. Suppose its two generators map to \\((4,2,0,0)\\) and \\((2,4,2,0)\\). What is the order of the torsion subgroup of \\(H_1(X,A;\\mathbb Z)\\)? Enter an integer.",
      "The map in degree zero is an isomorphism, so take the cokernel of the degree-one map. The rank of its matrix is \\(2\\), and its nonzero maximal minors have absolute values \\(12,8,4\\). Their greatest common divisor is the product of the two nonzero Smith invariant factors, hence the torsion order is \\(4\\)."
    ]
  },
  "at34.may.ch14.q08": {
    "source": [
      "정수 계수 특이 호몰로지에서 \\(X=[0,2]\\), \\(A=\\{0,2\\}\\), \\(U=[0,1)\\)이다. \\((X\\setminus U,A\\setminus U)\\hookrightarrow(X,A)\\)에 대한 설명으로 옳은 것은?",
      "\\(\\overline U\\)는 \\(\\operatorname{int}_X A\\)에 포함되지 않는다. 삭제 후 쌍은 \\(([1,2],\\{2\\})\\)로 상대군이 모두 0이지만 원래 쌍의 1차 상대군은 \\(\\mathbb Z\\)이다.",
      "절제 공리로 모든 차수에서 동형",
      "두 쌍 모두 1차 상대군이 0",
      "1차 상대군에서 동형이 아니다",
      "삭제 후 1차 상대군의 랭크가 더 크다"
    ],
    "en": [
      "In integer singular homology let \\(X=[0,2]\\), \\(A=\\{0,2\\}\\), and \\(U=[0,1)\\). Which statement about \\((X\\setminus U,A\\setminus U)\\hookrightarrow(X,A)\\) is correct?",
      "The closure of \\(U\\) is not contained in \\(\\operatorname{int}_X A\\). The remaining pair \\(([1,2],\\{2\\})\\) has zero relative homology, whereas the original pair has first relative group \\(\\mathbb Z\\).",
      "Excision gives isomorphisms in every degree",
      "Both first relative groups vanish",
      "It is not an isomorphism in degree one",
      "The remaining first relative group has larger rank"
    ]
  },
  "at34.may.ch14.q09": {
    "source": [
      "연결 CW 복합체 \\(X\\)를 열린 집합 \\(U,V\\)로 덮는다. 두 집합은 축약 가능하고 교집합은 서로소인 네 개의 축약 가능한 경로 성분으로 이루어진다. 정수 계수 \\(H_1(X)\\)의 랭크는?",
      "Mayer–Vietoris 완전열에서 \\(H_1(X)\\)는 \\(\\mathbb Z^4\\to\\mathbb Z^2\\)의 핵이다. 각 생성원은 동일한 벡터 \\((1,-1)\\)로 가므로 랭크는 3이다."
    ],
    "en": [
      "A connected CW complex \\(X\\) is covered by open sets \\(U,V\\). Both are contractible, and their intersection consists of four disjoint contractible path components. What is the rank of integer \\(H_1(X)\\)?",
      "Mayer–Vietoris identifies \\(H_1(X)\\) with the kernel of \\(\\mathbb Z^4\\to\\mathbb Z^2\\). Each generator maps to the same vector \\((1,-1)\\), so the rank is 3."
    ]
  }
});
