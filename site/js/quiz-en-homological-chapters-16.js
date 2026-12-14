// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha16.vermani.ch10.q01": {
    "source": [
      "체 \\(k\\) 위의 영이 아닌 가군의 사영 차원은?",
      "모든 벡터 공간은 자유 가군이다.",
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "en": [
      "What is the projective dimension of a nonzero module over a field \\(k\\)?",
      "Every vector space is free.",
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ]
  },
  "ha16.vermani.ch10.q02": {
    "source": [
      "아벨군 \\(\\mathbb Q\\)의 \\(\\mathbb Z\\) 위 사영 차원은?",
      "\\(\\mathbb Z\\)는 유전환이므로 사영 차원은 1 이하이다. \\(\\mathbb Q\\)는 영이 아닌 가분군인데 자유 아벨군은 가분 원소를 갖지 않는다. \\(\\mathbb Z\\) 위 사영 가군은 자유이므로 차원은 1이다.",
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "en": [
      "What is the projective dimension of the abelian group \\(\\mathbb Q\\) over \\(\\mathbb Z\\)?",
      "The integers are hereditary, so the dimension is at most 1. The nonzero group \\(\\mathbb Q\\) is divisible, unlike any nonzero free abelian group. Projective abelian groups are free, so its dimension is 1.",
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ]
  },
  "ha16.vermani.ch10.q03": {
    "source": [
      "정수환 위에서 단사 가군인 것은?",
      "\\(\\mathbb Q\\)는 가분 가군이며 정수환 위 가분 가군은 단사이다.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "en": [
      "Which module is injective over the integers?",
      "\\(\\mathbb Q\\) is divisible, and divisible abelian groups are injective.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z^2\\)"
    ]
  },
  "ha16.vermani.ch10.q04": {
    "source": [
      "\\(R=k[x,y,z]\\)의 대역 차원을 구하라. \\(k\\)는 체이다. 답은 정수로 입력하라.",
      "힐베르트 syzygy 정리로 상계 3, 원점의 잉여체의 Koszul 분해로 하계 3이다."
    ],
    "en": [
      "Find the global dimension of \\(R=k[x,y,z]\\), where \\(k\\) is a field. Enter an integer.",
      "Hilbert’s syzygy theorem gives the upper bound 3; the Koszul resolution of the residue field at the origin gives the lower bound 3."
    ]
  },
  "ha16.vermani.ch10.q05": {
    "source": [
      "\\(R=k[x,y]\\)에서 \\(M=R/(x)\\oplus R\\)의 사영 차원을 구하라. 답은 정수로 입력하라.",
      "직합의 사영 차원은 각 성분의 최댓값이다. 첫 성분은 1, 둘째는 0이다."
    ],
    "en": [
      "Find the projective dimension of \\(M=R/(x)\\oplus R\\) over \\(R=k[x,y]\\). Enter an integer.",
      "The projective dimension of a direct sum is the maximum of the dimensions of its summands, here 1 and 0."
    ]
  },
  "ha16.vermani.ch10.q06": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[t]\\)라 하자. 정칙 가군 \\(R\\)의 사영 차원과 단사 차원을 순서대로 구하라.",
      "\\(R\\)은 자유이므로 사영 차원은 0이다. 주 아이디얼 정역이므로 전체 차원은 1 이하이고, \\(\\operatorname{Ext}^1_R(R/(t),R)\\cong R/(t)\\ne0\\)이므로 단사 차원은 1이다.",
      "\\((0,0)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ],
    "en": [
      "Over \\(R=k[t]\\) for a field \\(k\\), what are the projective and injective dimensions of the regular module \\(R\\), respectively?",
      "The regular module is free, so its projective dimension is 0. A PID has global dimension at most 1, and \\(\\operatorname{Ext}^1_R(R/(t),R)\\cong R/(t)\\ne0\\), so the injective dimension is 1.",
      "\\((0,0)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ]
  },
  "ha16.vermani.ch10.q07": {
    "source": [
      "정확열 \\(0\\to A\\to P\\to B\\to0\\)에서 \\(P\\)는 사영이고 \\(\\operatorname{pd}B=4\\)이다. 반드시 성립하는 것은?",
      "차원 이동으로 양의 차수에서 \\(\\operatorname{Ext}^i(A,-)\\cong\\operatorname{Ext}^{i+1}(B,-)\\)이다. 따라서 정확히 3이다.",
      "\\(\\operatorname{pd}A=0\\)",
      "\\(\\operatorname{pd}A=2\\)",
      "\\(\\operatorname{pd}A=3\\)",
      "\\(\\operatorname{pd}A=4\\)"
    ],
    "en": [
      "In an exact sequence \\(0\\to A\\to P\\to B\\to0\\), suppose \\(P\\) is projective and \\(\\operatorname{pd}B=4\\). What must hold?",
      "Dimension shifting gives \\(\\operatorname{Ext}^i(A,-)\\cong\\operatorname{Ext}^{i+1}(B,-)\\) for positive degrees, so the dimension is exactly 3.",
      "\\(\\operatorname{pd}A=0\\)",
      "\\(\\operatorname{pd}A=2\\)",
      "\\(\\operatorname{pd}A=3\\)",
      "\\(\\operatorname{pd}A=4\\)"
    ]
  },
  "ha16.vermani.ch10.q08": {
    "source": [
      "\\(R=k[x,y,z]\\), \\(I=(x,y,z)\\)일 때 \\(\\operatorname{pd}_R I+\\operatorname{pd}_R(R/(x,y))\\)를 구하라. 답은 정수로 입력하라.",
      "잉여체의 Koszul 분해는 길이 3이고 차원 이동으로 I의 차원은 2이다. 정칙열 x,y의 Koszul 분해는 길이 2이며 원점에서 최소이다. 합은 4이다."
    ],
    "en": [
      "For \\(R=k[x,y,z]\\) and \\(I=(x,y,z)\\), compute \\(\\operatorname{pd}_R I+\\operatorname{pd}_R(R/(x,y))\\). Enter an integer.",
      "The residue field has a Koszul resolution of length 3, so dimension shifting gives dimension 2 for I. The Koszul resolution for the regular sequence x,y has length 2 and is minimal at the origin. The sum is 4."
    ]
  },
  "ha16.vermani.ch10.q09": {
    "source": [
      "모든 가환 Noether 환에서 유한 생성 가군의 유한 평탄 차원은 반드시 0이다.",
      "정수환 위 \\(\\mathbb Z/2\\mathbb Z\\)는 길이 1의 자유 분해를 가지지만 평탄하지 않다. 2의 곱셈 단사성이 텐서 후 사라진다.",
      "참",
      "거짓"
    ],
    "en": [
      "Over every commutative Noetherian ring, a finitely generated module of finite flat dimension must have flat dimension zero.",
      "Over the integers, \\(\\mathbb Z/2\\mathbb Z\\) has a free resolution of length one but is not flat: injectivity of multiplication by 2 is lost after tensoring.",
      "True",
      "False"
    ]
  },
  "ha16.vermani.ch12.q01": {
    "source": [
      "아벨 군 \\(A\\)에 대해 \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z,A)\\)는?",
      "정수환 자체는 자유 가군이다.",
      "\\(0\\)",
      "\\(A\\)",
      "\\(A/2A\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "For an abelian group \\(A\\), what is \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z,A)\\)?",
      "The integers form a free module over themselves.",
      "\\(0\\)",
      "\\(A\\)",
      "\\(A/2A\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "ha16.vermani.ch12.q02": {
    "source": [
      "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/4\\mathbb Z,\\mathbb Z)\\)는 어느 군과 동형인가?",
      "4의 곱셈으로 주어진 자유 분해에 Hom을 적용하면 여핵은 정수의 4배 부분군에 대한 몫이다.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "en": [
      "Which group is isomorphic to \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/4\\mathbb Z,\\mathbb Z)\\)?",
      "Applying Hom to the free resolution given by multiplication by 4 yields the cokernel of multiplication by 4.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "ha16.vermani.ch12.q03": {
    "source": [
      "아벨군의 짧은 정확열 \\(0\\to A\\to B\\to C\\to0\\)에 대해 다음 중 분할의 충분조건은?",
      "\\(A\\)가 가분이면 단사 가군이므로 \\(A\\)의 항등 사상이 \\(B\\to A\\)로 연장된다. 다른 조건은 \\(0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0\\)에서 실패한다.",
      "A가 자유이다.",
      "A가 가분군이다.",
      "B가 자유이다.",
      "C가 유한군이다."
    ],
    "en": [
      "Which condition suffices for a short exact sequence of abelian groups \\(0\\to A\\to B\\to C\\to0\\) to split?",
      "If \\(A\\) is divisible, it is injective, so its identity extends to a retraction \\(B\\to A\\). The other conditions fail in \\(0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0\\).",
      "A is free.",
      "A is divisible.",
      "B is free.",
      "C is finite."
    ]
  },
  "ha16.vermani.ch12.q04": {
    "source": [
      "\\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6,\\mathbb Q/\\mathbb Z)\\)의 원소 수는? 답은 정수로 입력하라.",
      "6의 곱셈으로 주어지는 자유 분해를 텐서하면 \\(\\mathbb Q/\\mathbb Z\\)에서 6배 사상의 핵이 나온다. 이 핵은 \\(1/6+\\mathbb Z\\)가 생성하므로 원소가 6개이다."
    ],
    "en": [
      "How many elements are in \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6,\\mathbb Q/\\mathbb Z)\\)? Enter an integer.",
      "Tensoring the free resolution given by multiplication by 6 gives the kernel of multiplication by 6 on \\(\\mathbb Q/\\mathbb Z\\). That kernel is generated by \\(1/6+\\mathbb Z\\), giving 6 elements."
    ]
  },
  "ha16.vermani.ch12.q05": {
    "source": [
      "유한 생성 자유 아벨 군의 사슬 복합체가 0,1,2차에서 각각 계수 2,5,1이고 나머지는 0이다. 유리수 계수 호몰로지의 오일러 지표를 구하라. 답은 정수로 입력하라.",
      "오일러 지표는 사슬군 계수의 교대합과 같으므로 2−5+1=−2이다."
    ],
    "en": [
      "A chain complex of finitely generated free abelian groups has ranks 2,5,1 in degrees 0,1,2 respectively and is zero elsewhere. Find the Euler characteristic of its rational homology. Enter an integer.",
      "The Euler characteristic equals the alternating sum of chain ranks, 2−5+1=−2."
    ]
  },
  "ha16.vermani.ch12.q06": {
    "source": [
      "자유 아벨 사슬 복합체가 \\(H_1\\cong\\mathbb Z/6\\mathbb Z\\), \\(H_2\\cong\\mathbb Z\\)를 갖는다. \\(H^2(-;\\mathbb Z/4\\mathbb Z)\\)의 동형 유형은?",
      "보편계수 정리의 비자연적 분할을 사용한다. Ext 항은 \\(\\mathbb Z/2\\mathbb Z\\), Hom 항은 \\(\\mathbb Z/4\\mathbb Z\\)이다.",
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\((\\mathbb Z/2\\mathbb Z)^3\\)"
    ],
    "en": [
      "A free abelian chain complex has \\(H_1\\cong\\mathbb Z/6\\mathbb Z\\) and \\(H_2\\cong\\mathbb Z\\). What is the isomorphism type of \\(H^2(-;\\mathbb Z/4\\mathbb Z)\\)?",
      "Use the noncanonical splitting in the universal coefficient theorem. The Ext term is \\(\\mathbb Z/2\\mathbb Z\\), and the Hom term is \\(\\mathbb Z/4\\mathbb Z\\).",
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\((\\mathbb Z/2\\mathbb Z)^3\\)"
    ]
  },
  "ha16.vermani.ch12.q07": {
    "source": [
      "\\(0\\to\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\mathbb Z/3\\mathbb Z\\to0\\)에 \\(\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z/3\\mathbb Z)\\)를 적용한다. 연결 사상 \\(\\operatorname{Hom}(\\mathbb Z,\\mathbb Z/3\\mathbb Z)\\to\\operatorname{Ext}^1(\\mathbb Z/3\\mathbb Z,\\mathbb Z/3\\mathbb Z)\\)은?",
      "앞 사상은 3의 곱셈이므로 0이고 뒤 Ext 항은 자유성으로 0이다. 정확성으로 연결 사상은 동형이다.",
      "영사상",
      "단사이지만 전사가 아님",
      "전사이지만 단사가 아님",
      "동형"
    ],
    "en": [
      "Apply \\(\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z/3\\mathbb Z)\\) to \\(0\\to\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\mathbb Z/3\\mathbb Z\\to0\\). What is the connecting map \\(\\operatorname{Hom}(\\mathbb Z,\\mathbb Z/3\\mathbb Z)\\to\\operatorname{Ext}^1(\\mathbb Z/3\\mathbb Z,\\mathbb Z/3\\mathbb Z)\\)?",
      "The preceding map is multiplication by 3, hence zero, and the following Ext term vanishes by freeness. Exactness makes the connecting map an isomorphism.",
      "Zero map",
      "Injective but not surjective",
      "Surjective but not injective",
      "Isomorphism"
    ]
  },
  "ha16.vermani.ch12.q08": {
    "source": [
      "두 자유 아벨 사슬 복합체 C,D는 각각 1차에서 0차로 가는 미분만 가지며 그 행렬은 각각 \\(\\operatorname{diag}(2,6)\\), \\((4)\\)이다. 총 텐서 복합체의 \\(H_1(C\\otimes D)\\)의 원소 수는? 답은 정수로 입력하라.",
      "두 복합체의 양의 차수 호몰로지는 0이다. Künneth 정리로 1차 호몰로지는 \\(\\operatorname{Tor}_1(\\mathbb Z/2\\oplus\\mathbb Z/6,\\mathbb Z/4)\\cong(\\mathbb Z/2)^2\\)이다."
    ],
    "en": [
      "Two free abelian chain complexes C,D have only degrees 1 and 0, with differential matrices \\(\\operatorname{diag}(2,6)\\) and \\((4)\\), respectively. Find the order of \\(H_1(C\\otimes D)\\) for the total tensor complex. Enter an integer.",
      "Both complexes have zero positive-degree homology. The Künneth theorem identifies degree-one homology with \\(\\operatorname{Tor}_1(\\mathbb Z/2\\oplus\\mathbb Z/6,\\mathbb Z/4)\\cong(\\mathbb Z/2)^2\\)."
    ]
  },
  "ha16.vermani.ch12.q09": {
    "source": [
      "유한 생성 자유 아벨 사슬 복합체 두 개의 유리수 계수 호몰로지가 모든 차수에서 동형이면 정수 계수 코호몰로지도 모든 차수에서 동형이다.",
      "1차에서 0차로의 미분이 각각 2와 3의 곱셈인 복합체를 비교하라. 유리수 호몰로지는 모두 0이지만 정수 1차 코호몰로지는 각각 \\(\\mathbb Z/2\\), \\(\\mathbb Z/3\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two chain complexes of finitely generated free abelian groups have isomorphic rational homology in every degree, then their integral cohomology is isomorphic in every degree.",
      "Compare the complexes with differentials multiplication by 2 and by 3 from degree 1 to degree 0. Both have zero rational homology, but their integral degree-one cohomology groups are \\(\\mathbb Z/2\\) and \\(\\mathbb Z/3\\), respectively.",
      "True",
      "False"
    ]
  }
});
