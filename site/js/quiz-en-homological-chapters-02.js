// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha02.weibel.ch04.q01": {
    "source": [
      "정수환 위의 가군 \\(\\mathbb Z/7\\mathbb Z\\)의 사영 차원은?",
      "7을 곱하는 단사 사상으로 길이 1의 자유 분해를 얻는다. 비영 유한 비틀림 가군은 자유 가군이 아니므로 사영적이지 않다.",
      "0",
      "1",
      "2",
      "무한"
    ],
    "en": [
      "What is the projective dimension of \\(\\mathbb Z/7\\mathbb Z\\) over the integers?",
      "Multiplication by 7 gives a free resolution of length 1. A nonzero finite torsion module is not free and hence not projective.",
      "0",
      "1",
      "2",
      "Infinite"
    ]
  },
  "ha02.weibel.ch04.q02": {
    "source": [
      "체 \\(k\\) 위의 다항식환 \\(R=k[x,y]\\)에서 \\(R/(x)\\)의 사영 차원은?",
      "\\(x\\)는 비영인자이므로 \\(0\\to R\\xrightarrow{x}R\\to R/(x)\\to0\\)은 자유 분해이다. 영이 아닌 비틀림 가군 \\(R/(x)\\)는 정역 위의 자유 가군의 직합인자가 될 수 없다.",
      "0",
      "1",
      "2",
      "무한"
    ],
    "en": [
      "What is the projective dimension of \\(R/(x)\\) over the polynomial ring \\(R=k[x,y]\\), where \\(k\\) is a field?",
      "Because \\(x\\) is a nonzero divisor, \\(0\\to R\\xrightarrow{x}R\\to R/(x)\\to0\\) is a free resolution. The nonzero torsion module \\(R/(x)\\) cannot be a direct summand of a free module over a domain.",
      "0",
      "1",
      "2",
      "Infinite"
    ]
  },
  "ha02.weibel.ch04.q03": {
    "source": [
      "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/18)\\)의 원소 수는? 답은 정수로 입력하라.",
      "자유 분해에 Hom을 적용하면 18차 순환군에서 12배 사상의 여핵을 얻는다. 원소 수는 최대공약수 6이다."
    ],
    "en": [
      "How many elements does \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/18)\\) have? Enter an integer.",
      "Applying Hom to the free resolution gives the cokernel of multiplication by 12 on the cyclic group of order 18. Its order is the gcd, 6."
    ]
  },
  "ha02.weibel.ch04.q04": {
    "source": [
      "임의의 환 R 위에서 사영 가군 P에 대해 모든 왼쪽 R-가군 N과 \\(i>0\\)에 대하여 \\(\\operatorname{Ext}^i_R(P,N)=0\\)이다.",
      "길이 0의 사영 분해를 사용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Over any ring R, for a projective left R-module P, \\(\\operatorname{Ext}^i_R(P,N)=0\\) for every left R-module N and \\(i>0\\).",
      "Use a projective resolution of length zero.",
      "True",
      "False"
    ]
  },
  "ha02.weibel.ch04.q05": {
    "source": [
      "\\(R=k[t]/(t^2)\\)에서 k를 체라 하고 \\(M=R/(t)\\)라 하자. M의 자유 분해에서 t를 곱하는 사상을 반복할 수 있는 이유는?",
      "t배 사상의 핵과 상은 모두 (t)이므로 정확하다.",
      "t가 단원이므로",
      "t배 사상이 단사이므로",
      "M이 자유이므로",
      "t배 사상의 핵과 상이 같으므로"
    ],
    "en": [
      "Let \\(R=k[t]/(t^2)\\) for a field k and \\(M=R/(t)\\). Why can multiplication by t be repeated in a free resolution of M?",
      "The kernel and image of multiplication by t are both (t), giving exactness.",
      "t is a unit",
      "Multiplication by t is injective",
      "M is free",
      "The kernel and image of multiplication by t coincide"
    ]
  },
  "ha02.weibel.ch04.q06": {
    "source": [
      "왼쪽 \\(R\\)-가군의 정확열 \\(0\\to K\\to P\\to M\\to0\\)에서 \\(P\\)는 사영이고, 체 \\(k\\)는 \\(R\\)의 중심 부분환이다. 어떤 왼쪽 \\(R\\)-가군 \\(N\\)에 대해 \\(\\dim_k\\operatorname{Hom}_R(P,N)=5\\), \\(\\dim_k\\operatorname{Hom}_R(K,N)=4\\), \\(\\dim_k\\operatorname{Hom}_R(M,N)=3\\), \\(\\dim_k\\operatorname{Ext}^1_R(K,N)=2\\)이다. \\(\\dim_k\\operatorname{Ext}^1_R(M,N)+\\dim_k\\operatorname{Ext}^2_R(M,N)\\)은?",
      "첫 제한 사상의 랭크는 \\(5-3=2\\)이므로 1차 Ext의 차원은 \\(4-2=2\\)이다. \\(P\\)가 사영이므로 차원 이동으로 2차 Ext의 차원도 2이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "In an exact sequence of left \\(R\\)-modules \\(0\\to K\\to P\\to M\\to0\\), suppose \\(P\\) is projective and a field \\(k\\) lies in the center of \\(R\\). For a left \\(R\\)-module \\(N\\), suppose \\(\\dim_k\\operatorname{Hom}_R(P,N)=5\\), \\(\\dim_k\\operatorname{Hom}_R(K,N)=4\\), \\(\\dim_k\\operatorname{Hom}_R(M,N)=3\\), and \\(\\dim_k\\operatorname{Ext}^1_R(K,N)=2\\). What is \\(\\dim_k\\operatorname{Ext}^1_R(M,N)+\\dim_k\\operatorname{Ext}^2_R(M,N)\\)?",
      "The first restriction map has rank \\(5-3=2\\), so the first Ext group has dimension \\(4-2=2\\). Since \\(P\\) is projective, dimension shifting gives dimension 2 for the second Ext group as well.",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "ha02.weibel.ch04.q07": {
    "source": [
      "체 k에 대해 \\(R=k[x,y,z]\\), \\(M=R/(x,y,z)\\)이다. \\(\\sum_{i=1}^3\\dim_k\\operatorname{Ext}^i_R(M,M)\\)을 구하라. 답은 정수로 입력하라.",
      "정칙열의 Koszul 분해의 랭크는 1,3,3,1이다. M으로 Hom을 취하면 미분이 모두 0이므로 합은 7이다."
    ],
    "en": [
      "For a field k, let \\(R=k[x,y,z]\\) and \\(M=R/(x,y,z)\\). Compute \\(\\sum_{i=1}^3\\dim_k\\operatorname{Ext}^i_R(M,M)\\). Enter an integer.",
      "The Koszul resolution on the regular sequence has ranks 1,3,3,1. Applying Hom into M kills all differentials, so the sum is 7."
    ]
  },
  "ha02.weibel.ch04.q08": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\), \\(N=R/(x,y)\\)라 하자. 순서쌍 \\((\\operatorname{pd}_R M,\\dim_k\\operatorname{Ext}^1_R(M,N))\\)은?",
      "\\(ax^2+bxy=0\\)이면 \\(ax+by=0\\)이므로 관계가 \\((-y,x)\\)로 자유 생성된다. 따라서 랭크 \\(1,2,1\\)의 길이 2인 자유 분해를 얻으며, \\(\\operatorname{Hom}_R(-,N)\\)에서 두 미분이 모두 0이므로 2차 Ext가 비영이고 1차 Ext의 차원은 2이다.",
      "\\((2,2)\\)",
      "\\((2,1)\\)",
      "\\((1,2)\\)",
      "\\((1,1)\\)"
    ],
    "en": [
      "For a field \\(k\\), let \\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\), and \\(N=R/(x,y)\\). What is the pair \\((\\operatorname{pd}_R M,\\dim_k\\operatorname{Ext}^1_R(M,N))\\)?",
      "If \\(ax^2+bxy=0\\), then \\(ax+by=0\\), so the relations are freely generated by \\((-y,x)\\). This gives a length-two free resolution with ranks \\(1,2,1\\); both differentials after \\(\\operatorname{Hom}_R(-,N)\\) are zero, so the second Ext group is nonzero and the first has dimension 2.",
      "\\((2,2)\\)",
      "\\((2,1)\\)",
      "\\((1,2)\\)",
      "\\((1,1)\\)"
    ]
  },
  "ha02.weibel.ch04.q09": {
    "source": [
      "체 k에 대해 \\(R=k[u,v]/(u^2,v^2)\\), \\(M=R/(u,v)\\)이다. \\(\\dim_k\\operatorname{Ext}^4_R(M,M)\\)은? 답은 정수로 입력하라.",
      "두 쌍대수 환의 주기적 랭크 1 자유 분해를 k 위에서 텐서하고 총복합체를 취한다. 체 위 Künneth 정리로 분해가 정확하며 4차 랭크는 5이다. M으로 Hom을 취하면 미분은 0이다."
    ],
    "en": [
      "For a field k, let \\(R=k[u,v]/(u^2,v^2)\\) and \\(M=R/(u,v)\\). What is \\(\\dim_k\\operatorname{Ext}^4_R(M,M)\\)? Enter an integer.",
      "Tensor the periodic rank-one free resolutions over the two dual-number rings over k and totalize. The Künneth theorem over a field gives a resolution with rank 5 in degree 4. Applying Hom into M kills the differentials."
    ]
  },
  "ha02.weibel.ch05.q01": {
    "source": [
      "호몰로지형 스펙트럴 시퀀스에서 \\(d_r\\)의 쌍차수가 \\((-r,r-1)\\)이다. \\(d_3\\)의 출발점이 (5,2)이면 도착점은?",
      "첫 색인에서 3을 빼고 둘째에 2를 더한다.",
      "(8,0)",
      "(2,4)",
      "(2,5)",
      "(5,1)"
    ],
    "en": [
      "In a homological spectral sequence with \\(d_r\\) of bidegree \\((-r,r-1)\\), what is the target bidegree of \\(d_3\\) starting at (5,2)?",
      "Subtract 3 from the first index and add 2 to the second.",
      "(8,0)",
      "(2,4)",
      "(2,5)",
      "(5,1)"
    ]
  },
  "ha02.weibel.ch05.q02": {
    "source": [
      "체 위 코호몰로지형 스펙트럴 시퀀스에서 \\(d_r\\)의 쌍차수는 \\((r,1-r)\\)이다. 어떤 위치의 \\(E_2\\) 차원이 9이고 들어오는 \\(d_2\\)의 랭크가 2, 나가는 랭크가 3이다. 같은 위치의 \\(E_3\\) 차원은? 답은 정수로 입력하라.",
      "다음 페이지는 핵을 상으로 나눈 것이다. 차원은 \\(9-3-2=4\\)이다."
    ],
    "en": [
      "In a cohomological spectral sequence over a field with \\(d_r\\) of bidegree \\((r,1-r)\\), an \\(E_2\\) term has dimension 9, incoming differential rank 2 and outgoing rank 3. What is its \\(E_3\\) dimension? Enter an integer.",
      "The next page is the kernel modulo the image, of dimension \\(9-3-2=4\\)."
    ]
  },
  "ha02.weibel.ch05.q03": {
    "source": [
      "유한 증가 필터 \\(0=F_{-1}H\\subset F_0H\\subset F_1H=H\\)를 갖는 아벨군에서 두 연관 등급 조각이 모두 \\(\\mathbb Z/2\\)이다. H로 가능한 군은?",
      "4차 순환군의 2차 부분군과 그 몫은 모두 2차 순환군이다.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/8\\)",
      "\\(\\mathbb Z/4\\)"
    ],
    "en": [
      "An abelian group H has a finite increasing filtration \\(0=F_{-1}H\\subset F_0H\\subset F_1H=H\\) with both associated graded pieces isomorphic to \\(\\mathbb Z/2\\). Which group is possible for H?",
      "The order-two subgroup of the cyclic group of order four and its quotient are both cyclic of order two.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/8\\)",
      "\\(\\mathbb Z/4\\)"
    ]
  },
  "ha02.weibel.ch05.q04": {
    "source": [
      "제1사분면 코호몰로지형 스펙트럴 시퀀스에서 \\(d_r\\)의 쌍차수가 \\((r,1-r)\\)이고 \\(E_2\\)가 \\(q=0\\) 행에만 지지되면 \\(E_2=E_\\infty\\)이다.",
      "\\(r\\ge2\\)에서 나가는 미분은 음의 q로 가고 들어오는 미분의 출발 행은 양의 q이므로 모두 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a first-quadrant cohomological spectral sequence with \\(d_r\\) of bidegree \\((r,1-r)\\), if \\(E_2\\) is supported only in row \\(q=0\\), then \\(E_2=E_\\infty\\).",
      "For \\(r\\ge2\\), outgoing differentials land in negative q and incoming differentials originate in positive q, so all vanish.",
      "True",
      "False"
    ]
  },
  "ha02.weibel.ch05.q05": {
    "source": [
      "체 위 유한 필터를 가진 코체인 복합체의 스펙트럴 시퀀스가 코호몰로지에 수렴한다. \\(E_\\infty^{p,q}\\)에서 \\(p+q=6\\)인 비영 항의 차원이 2,5,8이면 \\(\\dim H^6\\)은? 답은 정수로 입력하라.",
      "유한 필터의 연관 등급 차원의 합은 전체 차원이다."
    ],
    "en": [
      "A spectral sequence of a finitely filtered cochain complex over a field converges to its cohomology. The nonzero \\(E_\\infty^{p,q}\\) terms with \\(p+q=6\\) have dimensions 2,5,8. What is \\(\\dim H^6\\)? Enter an integer.",
      "The dimension is the sum of the dimensions of the associated graded pieces."
    ]
  },
  "ha02.weibel.ch05.q06": {
    "source": [
      "체 위 제1사분면 호몰로지형 스펙트럴 시퀀스에서 \\(d_r\\)의 쌍차수는 \\((-r,r-1)\\)이다. \\(E^2\\)의 비영 항은 \\((5,0),(2,2),(3,1),(0,5)\\)에만 있고 차원은 각각 \\(3,2,2,1\\)이다. \\((5,0)\\)에서 출발하는 \\(d_2\\)의 랭크가 2이고 극한에서 \\(H_5=0\\)이다. \\(H_4\\)의 차원은?",
      "\\(d_2\\)가 \\((5,0)\\)에 1차원만 남기고 \\((3,1)\\)을 없앤다. 이 1차원은 \\(H_5=0\\)과 쌍차수 제약에 의해 \\(d_3\\)으로 \\((2,2)\\)에 단사적으로 들어가며, \\((2,2)\\)는 \\(d_2\\)로 \\((0,5)\\)에도 갈 수 없으므로 \\(H_4\\)는 1차원이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "A first-quadrant homological spectral sequence over a field has differentials of bidegree \\((-r,r-1)\\). Its only nonzero \\(E^2\\) terms are at \\((5,0),(2,2),(3,1),(0,5)\\), of dimensions \\(3,2,2,1\\), respectively. The \\(d_2\\) out of \\((5,0)\\) has rank 2, the sequence converges, and \\(H_5=0\\). What is the dimension of \\(H_4\\)?",
      "The \\(d_2\\) leaves one dimension at \\((5,0)\\) and wipes out \\((3,1)\\). Since \\(H_5=0\\), the bidegrees force that survivor to map injectively by \\(d_3\\) to \\((2,2)\\); there is no \\(d_2\\) from \\((2,2)\\) to \\((0,5)\\), so \\(H_4\\) has dimension 1.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "ha02.weibel.ch05.q07": {
    "source": [
      "체 위 제1사분면 코호몰로지형 스펙트럴 시퀀스가 유한 필터를 갖는 H에 수렴한다. \\(d_r\\)의 쌍차수는 \\((r,1-r)\\)이다. \\(E_2\\)의 유일한 비영 항 (0,3), (2,2), (4,1)의 차원은 각각 5,7,6이다. 두 연속 \\(d_2\\)의 랭크가 각각 3,2일 때 \\(\\dim H^4\\)는? 답은 정수로 입력하라.",
      "(2,2)의 다음 페이지 차원은 \\(7-3-2=2\\)이다. 이 위치에는 이후 가능한 미분이 없고 총차수 4의 다른 항도 없다."
    ],
    "en": [
      "A first-quadrant cohomological spectral sequence over a field converges to finitely filtered H. The bidegree of \\(d_r\\) is \\((r,1-r)\\). The only nonzero \\(E_2\\) terms at (0,3), (2,2), (4,1) have dimensions 5,7,6 respectively. If the two successive \\(d_2\\) maps have ranks 3 and 2, what is \\(\\dim H^4\\)? Enter an integer.",
      "The next-page dimension at (2,2) is \\(7-3-2=2\\). No later differential can touch this position, and there are no other terms of total degree 4."
    ]
  },
  "ha02.weibel.ch05.q08": {
    "source": [
      "아벨군의 유한 필터가 주는 스펙트럴 시퀀스의 극한에서 \\(H^n\\)의 비영 연관 등급 조각은 \\(\\mathbb Z/9\\)와 \\((\\mathbb Z/3)^2\\)뿐이다. \\(H^n\\)의 지수가 27이라면 \\(H^n\\)의 동형 유형은?",
      "연관 등급 조각의 크기를 곱하면 81이다. 유한 아벨 3-군의 분류에 따라 지수가 27이면 27차 순환 직합인자가 있고, 남은 인자의 크기는 3이다.",
      "\\(\\mathbb Z/81\\)",
      "\\(\\mathbb Z/27\\oplus\\mathbb Z/3\\)",
      "\\(\\mathbb Z/9\\oplus\\mathbb Z/9\\)",
      "\\(\\mathbb Z/9\\oplus(\\mathbb Z/3)^2\\)"
    ],
    "en": [
      "At the limit of a spectral sequence with a finite filtration of the abutment by abelian groups, the only nonzero associated graded pieces in degree \\(n\\) are \\(\\mathbb Z/9\\) and \\((\\mathbb Z/3)^2\\). If \\(H^n\\) has exponent 27, what is its isomorphism type?",
      "Multiplying the orders of the graded pieces gives 81. By the classification of finite abelian 3-groups, exponent 27 gives a cyclic summand of order 27, leaving a summand of order 3.",
      "\\(\\mathbb Z/81\\)",
      "\\(\\mathbb Z/27\\oplus\\mathbb Z/3\\)",
      "\\(\\mathbb Z/9\\oplus\\mathbb Z/9\\)",
      "\\(\\mathbb Z/9\\oplus(\\mathbb Z/3)^2\\)"
    ]
  },
  "ha02.weibel.ch05.q09": {
    "source": [
      "제1사분면 코호몰로지형 스펙트럴 시퀀스가 유한 필터를 갖는 H에 수렴한다. \\(d_r\\)의 쌍차수는 \\((r,1-r)\\)이다. \\(E_2\\)의 비영 항은 (0,1), (2,0)뿐이며 \\(H^1=H^2=0\\)이다. 무엇이 성립하는가?",
      "유일한 가능한 미분의 핵과 여핵이 각각 두 극한 항이다. 수렴과 소멸에 의해 둘 다 0이므로 동형이다.",
      "\\(d_2:E_2^{0,1}\\to E_2^{2,0}\\)는 동형이다",
      "두 항은 반드시 자유 아벨군이다",
      "2차 미분은 0이다",
      "\\(d_2\\)의 핵은 비영이다"
    ],
    "en": [
      "A first-quadrant cohomological spectral sequence converges to finitely filtered H. The bidegree of \\(d_r\\) is \\((r,1-r)\\). The only nonzero \\(E_2\\) terms are at (0,1) and (2,0), and \\(H^1=H^2=0\\). What follows?",
      "The kernel and cokernel of the only possible differential are the two limiting terms. Convergence and vanishing force both to be zero, so it is an isomorphism.",
      "\\(d_2:E_2^{0,1}\\to E_2^{2,0}\\) is an isomorphism",
      "Both terms must be free abelian groups",
      "The second differential is zero",
      "The kernel of \\(d_2\\) is nonzero"
    ]
  }
});
