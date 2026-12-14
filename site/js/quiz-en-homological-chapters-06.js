// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha06.vermani.ch07.q01": {
    "source": [
      "왼쪽 \\(R\\)-가군에서 \\(\\operatorname{Ext}_R^n(A,B)\\)의 첫째 변수에 대한 방향은?",
      "첫째 변수의 사상은 사영 분해를 통해 반대 방향의 Hom 사상을 유도한다.",
      "공변",
      "반변",
      "항상 상수",
      "정의되지 않음"
    ],
    "en": [
      "For left \\(R\\)-modules, what is the variance of \\(\\operatorname{Ext}_R^n(A,B)\\) in its first variable?",
      "A map in the first variable induces a Hom map in the opposite direction via projective resolutions.",
      "Covariant",
      "Contravariant",
      "Always constant",
      "Undefined"
    ]
  },
  "ha06.vermani.ch07.q02": {
    "source": [
      "표준 자유 분해를 사용하여 \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Q/\\mathbb Z)\\)를 계산하라.",
      "이 Ext 군은 \\((\\mathbb Q/\\mathbb Z)/12(\\mathbb Q/\\mathbb Z)\\)이다. 임의의 유리수 잉여류는 그 대표를 12로 나눈 잉여류의 12배이므로 몫은 0이다.",
      "\\(0\\)",
      "\\(\\mathbb Z/12\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "Use the standard free resolution to compute \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Q/\\mathbb Z)\\).",
      "This Ext group is \\((\\mathbb Q/\\mathbb Z)/12(\\mathbb Q/\\mathbb Z)\\). Every rational residue is 12 times the residue obtained by dividing a representative by 12, so the quotient is zero.",
      "\\(0\\)",
      "\\(\\mathbb Z/12\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "ha06.vermani.ch07.q03": {
    "source": [
      "\\(R=\\mathbb F_3[t]\\)에서 \\(\\operatorname{Ext}_R^1(R/(t^4),R/(t^7))\\)의 \\(\\mathbb F_3\\)-차원을 구하라. 답은 정수로 입력하라.",
      "\\(t^4\\) 곱셈으로 주어진 자유 분해를 적용하면 몫은 \\(R/(t^4)\\)이다."
    ],
    "en": [
      "Over \\(R=\\mathbb F_3[t]\\), find the \\(\\mathbb F_3\\)-dimension of \\(\\operatorname{Ext}_R^1(R/(t^4),R/(t^7))\\). Enter an integer.",
      "The free resolution given by multiplication by \\(t^4\\) yields the quotient \\(R/(t^4)\\)."
    ]
  },
  "ha06.vermani.ch07.q04": {
    "source": [
      "모든 왼쪽 \\(R\\)-가군 \\(B\\)에 대해 사영 가군 \\(P\\)는 \\(\\operatorname{Ext}_R^2(P,B)=0\\)을 만족한다.",
      "사영 가군은 길이 0인 사영 분해를 갖는다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every left \\(R\\)-module \\(B\\), a projective module \\(P\\) satisfies \\(\\operatorname{Ext}_R^2(P,B)=0\\).",
      "A projective module has a projective resolution of length zero.",
      "True",
      "False"
    ]
  },
  "ha06.vermani.ch07.q05": {
    "source": [
      "\\(R=k\\times k\\)이고 \\(k\\)는 체이다. 왼쪽 가군 \\(P=k\\times0\\)에 대한 옳은 설명은?",
      "환 자체의 직합 인자이므로 사영이다. 두 성분의 차원이 서로 달라 자유 가군일 수 없다.",
      "자유이지만 사영이 아니다",
      "사영도 자유도 아니다",
      "계수 1인 자유 가군이다",
      "사영이지만 자유가 아니다"
    ],
    "en": [
      "Let \\(R=k\\times k\\), where \\(k\\) is a field. Which statement about the left module \\(P=k\\times0\\) is correct?",
      "It is projective as a direct summand of the ring. It cannot be free because its two component dimensions differ.",
      "Free but not projective",
      "Neither projective nor free",
      "Free of rank one",
      "Projective but not free"
    ]
  },
  "ha06.vermani.ch07.q06": {
    "source": [
      "체 \\(k\\) 위의 \\(2\\times2\\) 위삼각행렬 환을 \\(R\\)라 하자. 대각 성분 중 \\(i\\)번째 성분으로 작용하는 1차원 왼쪽 \\(R\\)-가군을 \\(S_i\\)라 할 때, \\((\\dim_k\\operatorname{Ext}^1_R(S_2,S_1),\\dim_k\\operatorname{Ext}^1_R(S_1,S_2))\\)는?",
      "대각 행렬 단위 \\(e_i\\)에 대해 \\(Re_1=S_1\\)이고, \\(Re_2\\)의 윗오른쪽 성분이 \\(S_1\\)인 부분가군이며 몫은 \\(S_2\\)이다. 사영 분해 \\(0\\to Re_1\\to Re_2\\to S_2\\to0\\)에서 \\(\\operatorname{Hom}_R(Re_2,S_1)\\cong e_2S_1=0\\)이므로 첫 Ext의 차원은 1이다. \\(S_1\\)이 사영이므로 두 번째는 0이다.",
      "\\((1,0)\\)",
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((0,0)\\)"
    ],
    "en": [
      "Let \\(R\\) be the ring of \\(2\\times2\\) upper-triangular matrices over a field \\(k\\). Let \\(S_i\\) be the one-dimensional left \\(R\\)-module on which a matrix acts by its \\(i\\)-th diagonal entry. What is \\((\\dim_k\\operatorname{Ext}^1_R(S_2,S_1),\\dim_k\\operatorname{Ext}^1_R(S_1,S_2))\\)?",
      "For the diagonal matrix idempotents \\(e_i\\), we have \\(Re_1=S_1\\), while the upper-right entry gives a submodule \\(S_1\\) of \\(Re_2\\) with quotient \\(S_2\\). In the projective resolution \\(0\\to Re_1\\to Re_2\\to S_2\\to0\\), we have \\(\\operatorname{Hom}_R(Re_2,S_1)\\cong e_2S_1=0\\), so the first Ext group has dimension 1. Since \\(S_1\\) is projective, the second is zero.",
      "\\((1,0)\\)",
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((0,0)\\)"
    ]
  },
  "ha06.vermani.ch07.q07": {
    "source": [
      "\\(R=k[\\epsilon]/(\\epsilon^2)\\)에서 \\(M=k\\oplus R\\oplus k\\), \\(k=R/(\\epsilon)\\)이다. \\(\\dim_k\\operatorname{Ext}_R^5(M,M)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(k\\)의 분해는 모든 양의 차수에서 \\(\\epsilon\\) 곱셈이다. 대상이 \\(R\\)이면 핵과 상이 같고, 대상이 \\(k\\)이면 미분이 0이다. 첫째 변수의 자유 인자는 기여하지 않아 차원은 4이다."
    ],
    "en": [
      "Over \\(R=k[\\epsilon]/(\\epsilon^2)\\), let \\(M=k\\oplus R\\oplus k\\), with \\(k=R/(\\epsilon)\\). Find \\(\\dim_k\\operatorname{Ext}_R^5(M,M)\\). Enter an integer.",
      "The resolution of \\(k\\) uses multiplication by \\(\\epsilon\\) in every positive degree. With target \\(R\\), kernel equals image; with target \\(k\\), the differential is zero. The free summand in the first variable contributes nothing, giving dimension 4."
    ]
  },
  "ha06.vermani.ch07.q08": {
    "source": [
      "정확열 \\(0\\to\\mathbb Z/4\\xrightarrow{1\\mapsto 4}\\mathbb Z/16\\xrightarrow{p}\\mathbb Z/4\\to0\\)에서 \\(p\\)는 표준 몫 사상이다. \\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/8,-)\\)의 긴 정확열에 나오는 연결 사상 \\(\\delta:\\operatorname{Hom}(\\mathbb Z/8,\\mathbb Z/4)\\to\\operatorname{Ext}^1(\\mathbb Z/8,\\mathbb Z/4)\\)의 상의 위수는?",
      "정확성에 의해 핵은 \\(\\mathbb Z/16\\)로 올릴 수 있는 준동형의 집합이다. \\(\\mathbb Z/16\\)에서 8배가 0인 원소는 짝수 잉여류이고 이를 \\(p\\)로 보내면 크기 2인 부분군이다. 정의역의 크기가 4이므로 상의 위수는 2이다.",
      "1",
      "2",
      "4",
      "8"
    ],
    "en": [
      "In the exact sequence \\(0\\to\\mathbb Z/4\\xrightarrow{1\\mapsto 4}\\mathbb Z/16\\xrightarrow{p}\\mathbb Z/4\\to0\\), let \\(p\\) be the canonical quotient. What is the order of the image of the connecting map \\(\\delta:\\operatorname{Hom}(\\mathbb Z/8,\\mathbb Z/4)\\to\\operatorname{Ext}^1(\\mathbb Z/8,\\mathbb Z/4)\\) in the long exact sequence for \\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/8,-)\\)?",
      "By exactness, the kernel consists of maps that lift to \\(\\mathbb Z/16\\). The elements killed by 8 in \\(\\mathbb Z/16\\) are the even residues, whose images under \\(p\\) form a subgroup of order 2. The domain has order 4, so the image has order 2.",
      "1",
      "2",
      "4",
      "8"
    ]
  },
  "ha06.vermani.ch07.q09": {
    "source": [
      "준동형 \\(f:\\mathbb Z/12\\to\\mathbb Z/18\\)를 \\(f(1)=6\\)으로 정의하자. \\(f^*:\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/18,\\mathbb Z/24)\\to\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/24)\\)의 상의 위수는? 답은 정수로 입력하라.",
      "표준 자유 분해 사이에서 0차 올림은 6의 곱셈이고 \\(6\\cdot12=18\\cdot4\\)이므로 1차 올림은 4의 곱셈이다. 두 Ext 군은 각각 \\(\\mathbb Z/6,\\mathbb Z/12\\)와 동일시되고, 유도 사상의 상은 12를 법으로 한 4의 잉여류로 생성되므로 위수는 3이다."
    ],
    "en": [
      "Define \\(f:\\mathbb Z/12\\to\\mathbb Z/18\\) by \\(f(1)=6\\). What is the order of the image of \\(f^*:\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/18,\\mathbb Z/24)\\to\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/24)\\)? Enter an integer.",
      "Between the standard free resolutions the degree-zero lift is multiplication by 6, and \\(6\\cdot12=18\\cdot4\\) makes the degree-one lift multiplication by 4. The two Ext groups identify with \\(\\mathbb Z/6,\\mathbb Z/12\\), respectively, and the image is generated by the residue of 4 modulo 12, of order 3."
    ]
  },
  "ha06.vermani.ch09.q01": {
    "source": [
      "자유 아벨군 사슬 복합체 \\(C\\)와 아벨군 \\(G\\)에 대한 코호몰로지 보편계수 짧은 완전열의 왼쪽 항은?",
      "코호몰로지 차수 \\(n\\)의 핵 항은 이전 호몰로지의 Ext이다.",
      "\\(H_n(C)\\otimes G\\)",
      "\\(\\operatorname{Tor}_1(H_n(C),G)\\)",
      "\\(\\operatorname{Ext}^1_{\\mathbb Z}(H_{n-1}(C),G)\\)",
      "\\(\\operatorname{Hom}(H_{n+1}(C),G)\\)"
    ],
    "en": [
      "For a chain complex \\(C\\) of free abelian groups and an abelian group \\(G\\), what is the left term of the cohomological universal coefficient short exact sequence?",
      "The kernel term in cohomological degree \\(n\\) is Ext of the preceding homology group.",
      "\\(H_n(C)\\otimes G\\)",
      "\\(\\operatorname{Tor}_1(H_n(C),G)\\)",
      "\\(\\operatorname{Ext}^1_{\\mathbb Z}(H_{n-1}(C),G)\\)",
      "\\(\\operatorname{Hom}(H_{n+1}(C),G)\\)"
    ]
  },
  "ha06.vermani.ch09.q02": {
    "source": [
      "자유 아벨군 사슬 복합체에서 \\(H_2(C)=\\mathbb Z^2\\oplus\\mathbb Z/9\\), \\(H_1(C)=\\mathbb Z/6\\)이다. \\(\\dim_{\\mathbb F_3} H_2(C\\otimes\\mathbb F_3)\\)을 구하라. 답은 정수로 입력하라.",
      "텐서 항의 차원은 3이고 이전 차수의 Tor 항의 차원은 1이다."
    ],
    "en": [
      "For a free abelian chain complex, let \\(H_2(C)=\\mathbb Z^2\\oplus\\mathbb Z/9\\) and \\(H_1(C)=\\mathbb Z/6\\). Find \\(\\dim_{\\mathbb F_3} H_2(C\\otimes\\mathbb F_3)\\). Enter an integer.",
      "The tensor term has dimension 3 and the Tor term from the preceding degree has dimension 1."
    ]
  },
  "ha06.vermani.ch09.q03": {
    "source": [
      "자유 아벨군 사슬 복합체에 대한 코호몰로지 보편계수 짧은 완전열은 분해되지만 일반적으로 자연 분해되지는 않는다.",
      "분해는 존재하지만 사슬 사상에 대해 자연인 분해를 일반적으로 선택할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "The cohomological universal coefficient short exact sequence for a free abelian chain complex splits, but in general does not split naturally.",
      "A splitting exists, but in general it cannot be chosen naturally with respect to chain maps.",
      "True",
      "False"
    ]
  },
  "ha06.vermani.ch09.q04": {
    "source": [
      "자유 아벨군 사슬 복합체 \\(C\\)에서 \\(H_4(C)=\\mathbb Z/7\\), \\(H_3(C)=\\mathbb Z^3\\)이다. \\(H^4(\\operatorname{Hom}(C,\\mathbb Z))\\)는?",
      "이전 차수는 자유이므로 Ext가 0이고 유한군에서 정수군으로 가는 Hom도 0이다.",
      "\\(0\\)",
      "\\(\\mathbb Z/7\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z^3\\oplus\\mathbb Z/7\\)"
    ],
    "en": [
      "For a free abelian chain complex \\(C\\), let \\(H_4(C)=\\mathbb Z/7\\) and \\(H_3(C)=\\mathbb Z^3\\). What is \\(H^4(\\operatorname{Hom}(C,\\mathbb Z))\\)?",
      "The preceding group is free, so Ext vanishes; Hom from a finite group to the integers also vanishes.",
      "\\(0\\)",
      "\\(\\mathbb Z/7\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z^3\\oplus\\mathbb Z/7\\)"
    ]
  },
  "ha06.vermani.ch09.q05": {
    "source": [
      "자유 아벨군 사슬 복합체에서 \\(H_{n-1}(C)\\)가 자유이면 임의의 아벨군 \\(G\\)에 대해 어느 자연 사상이 동형인가?",
      "이전 차수의 Tor가 사라져 호몰로지 보편계수열의 왼쪽 사상이 동형이다.",
      "\\(H_{n-1}(C)\\otimes G\\to H_n(C\\otimes G)\\)",
      "\\(H_n(C)\\otimes G\\to H_n(C\\otimes G)\\)",
      "\\(H_n(C\\otimes G)\\to\\operatorname{Tor}_1(H_n(C),G)\\)",
      "\\(H_n(C)\\to H_n(C\\otimes G)\\)"
    ],
    "en": [
      "For a free abelian chain complex with free \\(H_{n-1}(C)\\), which natural map is an isomorphism for every abelian group \\(G\\)?",
      "Tor of the preceding homology group vanishes, so the left map in the homological universal coefficient sequence is an isomorphism.",
      "\\(H_{n-1}(C)\\otimes G\\to H_n(C\\otimes G)\\)",
      "\\(H_n(C)\\otimes G\\to H_n(C\\otimes G)\\)",
      "\\(H_n(C\\otimes G)\\to\\operatorname{Tor}_1(H_n(C),G)\\)",
      "\\(H_n(C)\\to H_n(C\\otimes G)\\)"
    ]
  },
  "ha06.vermani.ch09.q06": {
    "source": [
      "자유 아벨군 사슬 복합체의 \\(H_5(C)\\)는 유한 생성이고 \\(H_4(C)=\\mathbb Z/12\\)이다. \\(H^5(\\operatorname{Hom}(C,\\mathbb Z))\\cong\\mathbb Z^3\\oplus\\mathbb Z/12\\)이며 \\(H^5(\\operatorname{Hom}(C,\\mathbb F_2))\\)의 차원은 7이다. \\(H_5(C)\\)의 2-일차 성분의 순환 직합 인자 수는? 답은 정수로 입력하라.",
      "정수 계수로 자유 계수 3을 얻는다. mod 2 Ext 항은 차원 1이고 Hom 항은 자유 계수와 2-일차 순환 인자 수의 합이므로 7에서 3과 1을 빼면 된다."
    ],
    "en": [
      "For a free abelian chain complex, \\(H_5(C)\\) is finitely generated and \\(H_4(C)=\\mathbb Z/12\\). Suppose \\(H^5(\\operatorname{Hom}(C,\\mathbb Z))\\cong\\mathbb Z^3\\oplus\\mathbb Z/12\\) and \\(H^5(\\operatorname{Hom}(C,\\mathbb F_2))\\) has dimension 7. How many cyclic summands occur in the 2-primary component of \\(H_5(C)\\)? Enter an integer.",
      "Integral coefficients give free rank 3. The mod 2 Ext term has dimension 1, and the Hom term counts free rank plus 2-primary cyclic summands, so subtract 3 and 1 from 7."
    ]
  },
  "ha06.vermani.ch09.q07": {
    "source": [
      "\\(C\\)가 차수 1,0에서만 \\(\\mathbb Z/4\\)이고 미분은 2배라고 하자. \\(G=\\mathbb Z/2\\)일 때 \\(H_1(C\\otimes G)\\)에 대한 옳은 설명은?",
      "텐서 후 미분은 0이므로 실제 군은 \\(\\mathbb Z/2\\)이다. 자유 복합체 가정 없이 표준 보편계수열을 적용하면 양 끝 항이 모두 위수 2여서 모순이다.",
      "위수 4이며 표준 완전열이 성립한다",
      "0이다",
      "무한 순환군이다",
      "위수 2이며 표준 완전열을 적용할 수 없다"
    ],
    "en": [
      "Let \\(C\\) have \\(\\mathbb Z/4\\) only in degrees 1 and 0, with differential multiplication by 2. For \\(G=\\mathbb Z/2\\), which statement about \\(H_1(C\\otimes G)\\) is correct?",
      "After tensoring, the differential is zero, so the actual group is \\(\\mathbb Z/2\\). Applying the standard universal coefficient sequence without the free-complex hypothesis would give two end terms of order 2, a contradiction.",
      "It has order 4 and the standard exact sequence holds",
      "It is zero",
      "It is infinite cyclic",
      "It has order 2 and the standard exact sequence is not applicable"
    ]
  },
  "ha06.vermani.ch09.q08": {
    "source": [
      "자유 아벨군 복합체 \\(C\\)는 차수 1에서 \\(\\mathbb Z a\\oplus\\mathbb Z b\\), 차수 0에서 \\(\\mathbb Z c\\)이고 \\(da=0,db=5c\\)이다. 사슬 자기동형 \\(f(a)=a,f(b)=b+a,f(c)=c\\)에 대해 \\(H^1(\\operatorname{Hom}(C,\\mathbb F_5))\\)의 보편계수열은 어떤 성질을 갖는가?",
      "쌍대 좌표 \\((s,t)\\)에서 제한 사상은 \\(s\\)이고 \\(f^*(s,t)=(s,t+s)\\)이다. 따라서 1의 올림 중 고정점이 없어 이 자기동형과 양립하는 분해가 없다.",
      "분해 자체가 없다",
      "모든 분해가 자기동형과 양립한다",
      "분해는 있지만 자기동형과 양립하는 분해는 없다",
      "Ext 항이 0이다"
    ],
    "en": [
      "Let a free abelian complex \\(C\\) have \\(\\mathbb Z a\\oplus\\mathbb Z b\\) in degree 1 and \\(\\mathbb Z c\\) in degree 0, with \\(da=0,db=5c\\). For the chain automorphism \\(f(a)=a,f(b)=b+a,f(c)=c\\), what property does the universal coefficient sequence for \\(H^1(\\operatorname{Hom}(C,\\mathbb F_5))\\) have?",
      "In dual coordinates \\((s,t)\\), restriction is \\(s\\) and \\(f^*(s,t)=(s,t+s)\\). No lift of 1 is fixed, so no splitting is compatible with this automorphism.",
      "There is no splitting at all",
      "Every splitting is compatible with the automorphism",
      "Splittings exist, but none is compatible with the automorphism",
      "The Ext term is zero"
    ]
  },
  "ha06.vermani.ch09.q09": {
    "source": [
      "자유 아벨 사슬 복합체 \\(C\\)에서 \\(H_3(C)=\\mathbb Z/8\\oplus\\mathbb Z/15\\), \\(H_2(C)=\\mathbb Z/12\\oplus\\mathbb Z\\)라 하자. \\(H^3(\\operatorname{Hom}(C,\\mathbb Z/18))\\)에서 덧셈 위수가 정확히 6인 원소는 몇 개인가? 답은 정수로 입력하라.",
      "보편계수열의 Hom 항은 \\(\\mathbb Z/2\\oplus\\mathbb Z/3\\), Ext 항은 \\(\\mathbb Z/6\\)이다. 분할을 통해 전체 군의 2-성분과 3-성분은 각각 \\((\\mathbb Z/2)^2\\), \\((\\mathbb Z/3)^2\\)임을 얻는다. 위수 6의 원소는 두 성분에서 모두 비영이므로 \\((4-1)(9-1)=24\\)개이다."
    ],
    "en": [
      "Let \\(C\\) be a free abelian chain complex with \\(H_3(C)=\\mathbb Z/8\\oplus\\mathbb Z/15\\) and \\(H_2(C)=\\mathbb Z/12\\oplus\\mathbb Z\\). How many elements in \\(H^3(\\operatorname{Hom}(C,\\mathbb Z/18))\\) have exact additive order 6? Enter an integer.",
      "The Hom term in the universal coefficient sequence is \\(\\mathbb Z/2\\oplus\\mathbb Z/3\\), and the Ext term is \\(\\mathbb Z/6\\). A splitting gives primary parts \\((\\mathbb Z/2)^2\\) and \\((\\mathbb Z/3)^2\\), respectively. An element has order 6 exactly when both components are nonzero, giving \\((4-1)(9-1)=24\\)."
    ]
  }
});
