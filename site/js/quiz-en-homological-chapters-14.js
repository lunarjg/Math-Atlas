// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha14.cartan.ch07.q01": {
    "source": [
      "정역 \\(R\\)의 분수체 \\(K\\)에 대해 항상 성립하는 것은?",
      "국소화는 평탄하다.",
      "K는 항상 자유 가군이다.",
      "K는 평탄하다.",
      "K는 항상 유한 생성이다.",
      "K는 항상 사영 가군이다."
    ],
    "en": [
      "For the fraction field \\(K\\) of a domain \\(R\\), which always holds?",
      "Localization is flat.",
      "K is always free.",
      "K is flat.",
      "K is always finitely generated.",
      "K is always projective."
    ]
  },
  "ha14.cartan.ch07.q02": {
    "source": [
      "\\(R\\)이 주이상정역이고 \\(M\\)이 유한 생성 무꼬임 가군이면?",
      "주이상정역 위의 유한 생성 무꼬임 가군은 자유이다.",
      "항상 순환 가군이다.",
      "항상 단순 가군이다.",
      "자유 가군이다.",
      "항상 영 가군이다."
    ],
    "en": [
      "If \\(R\\) is a PID and \\(M\\) is finitely generated and torsion-free, what follows?",
      "A finitely generated torsion-free module over a PID is free.",
      "It is always cyclic.",
      "It is always simple.",
      "It is free.",
      "It is always zero."
    ]
  },
  "ha14.cartan.ch07.q03": {
    "source": [
      "\\(R\\)이 정역이고 \\(0\\ne a\\in R\\)일 때 \\(\\operatorname{Tor}_1^R(R/(a),M)\\)은?",
      "곱셈 \\(a\\)로 주어진 길이 1의 자유 분해를 텐서하면 핵을 얻는다.",
      "\\(\\ker(a:M\\to M)\\)",
      "\\(M/aM\\)",
      "\\(aM\\)",
      "\\(M\\)"
    ],
    "en": [
      "For a domain \\(R\\) and \\(0\\ne a\\in R\\), what is \\(\\operatorname{Tor}_1^R(R/(a),M)\\)?",
      "Tensor the length-one free resolution given by multiplication by \\(a\\) and take the kernel.",
      "\\(\\ker(a:M\\to M)\\)",
      "\\(M/aM\\)",
      "\\(aM\\)",
      "\\(M\\)"
    ]
  },
  "ha14.cartan.ch07.q04": {
    "source": [
      "\\(M=\\mathbb Z/24\\oplus\\mathbb Z/10\\)이라 하자. \\(\\mathbb Z[1/2]\\otimes_{\\mathbb Z}M\\)의 원소 수는? 답은 정수로 입력하라.",
      "2를 가역화하면 각 순환군의 2-일차 성분은 사라지고 홀수 위수 성분은 그대로 남는다. 남은 두 위수는 3과 5이므로 답은 15이다."
    ],
    "en": [
      "Let \\(M=\\mathbb Z/24\\oplus\\mathbb Z/10\\). How many elements are in \\(\\mathbb Z[1/2]\\otimes_{\\mathbb Z}M\\)? Enter an integer.",
      "Inverting 2 kills the 2-primary components and leaves the odd-order components unchanged. Their orders are 3 and 5, giving 15 elements."
    ]
  },
  "ha14.cartan.ch07.q05": {
    "source": [
      "정역 위의 모든 평탄 가군은 무꼬임이다.",
      "영이 아닌 원소에 의한 곱셈의 단사성이 평탄성으로 보존된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every flat module over a domain is torsion-free.",
      "Flatness preserves injectivity of multiplication by any nonzero element.",
      "True",
      "False"
    ]
  },
  "ha14.cartan.ch07.q06": {
    "source": [
      "\\(R=k[x,y]\\), \\(I=(x,y)\\)이다. \\(I\\)의 무꼬임성과 평탄성에 대한 올바른 설명은?",
      "부분가군이므로 무꼬임이다. 분해 \\(0\\to R\\to R^2\\to I\\to0\\)의 첫 사상은 \\((-y,x)\\)이고 잉여체와 텐서하면 영이므로 첫 Tor가 영이 아니다.",
      "평탄하지만 무꼬임이 아니다.",
      "무꼬임이지만 평탄하지 않다.",
      "둘 다 성립한다.",
      "둘 다 성립하지 않는다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(I=(x,y)\\). Which statement about torsion-freeness and flatness of \\(I\\) is correct?",
      "It is torsion-free as a submodule of a domain. In the resolution \\(0\\to R\\to R^2\\to I\\to0\\), the first map is \\((-y,x)\\); tensoring with the residue field makes it zero, so the first Tor is nonzero.",
      "Flat but not torsion-free.",
      "Torsion-free but not flat.",
      "Both hold.",
      "Neither holds."
    ]
  },
  "ha14.cartan.ch07.q07": {
    "source": [
      "\\(R\\)이 정역, \\(K\\)가 분수체, \\(M\\)이 무꼬임 가군이다. 자연 사상 \\(M\\to K\\otimes_R M\\)에 대한 설명은?",
      "국소화의 핵은 꼬임 부분가군이다. 전사성은 일반적으로 실패한다. 예를 들어 \\(\\mathbb Z\\to\\mathbb Q\\)이다.",
      "항상 전사이고 단사가 아니다.",
      "항상 동형이다.",
      "항상 단사이나 전사일 필요는 없다.",
      "항상 영 사상이다."
    ],
    "en": [
      "Let \\(R\\) be a domain, \\(K\\) its fraction field and \\(M\\) torsion-free. Which statement about the natural map \\(M\\to K\\otimes_R M\\) holds?",
      "The kernel of localization is the torsion submodule. Surjectivity can fail, as in \\(\\mathbb Z\\to\\mathbb Q\\).",
      "Always surjective but not injective.",
      "Always an isomorphism.",
      "Always injective but not necessarily surjective.",
      "Always zero."
    ]
  },
  "ha14.cartan.ch07.q08": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x^2,y^3)\\)이다. \\(\\dim_k\\operatorname{Tor}_1^R(M,M)\\)을 구하라. 답은 정수로 입력하라.",
      "정칙열의 Koszul 분해를 M과 텐서하면 미분이 모두 영이다. M의 차원은 6이고 첫 항은 \\(M^2\\)이다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(M=R/(x^2,y^3)\\). Find \\(\\dim_k\\operatorname{Tor}_1^R(M,M)\\). Enter an integer.",
      "Tensoring the Koszul resolution of the regular sequence with M kills all differentials. M has dimension 6 and the degree-one term is \\(M^2\\)."
    ]
  },
  "ha14.cartan.ch07.q09": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x,y)^2\\)이다. \\(\\dim_k\\operatorname{Ext}_R^2(M,R)\\)을 구하라. 답은 정수로 입력하라.",
      "자유 분해의 마지막 사상은 열 \\((-y,x,0),(0,-y,x)\\)이다. 쌍대 여핵은 생성자 u,v와 관계 \\(yu=0,xu=yv,xv=0\\)을 가지며 기저는 \\(u,v,xu\\)이다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(M=R/(x,y)^2\\). Find \\(\\dim_k\\operatorname{Ext}_R^2(M,R)\\). Enter an integer.",
      "The last map in the free resolution has columns \\((-y,x,0),(0,-y,x)\\). Its dual cokernel has generators u,v and relations \\(yu=0,xu=yv,xv=0\\), with basis \\(u,v,xu\\)."
    ]
  },
  "ha14.cartan.ch08.q01": {
    "source": [
      "증대 \\(\\epsilon:A\\to k\\)의 핵은 무엇인가?",
      "증대 사상의 핵은 증대 이상이다.",
      "증대 이상",
      "Jacobson 근기",
      "중심",
      "분수체"
    ],
    "en": [
      "What is the kernel of an augmentation \\(\\epsilon:A\\to k\\) called?",
      "The kernel of the augmentation is the augmentation ideal.",
      "Augmentation ideal",
      "Jacobson radical",
      "Center",
      "Fraction field"
    ]
  },
  "ha14.cartan.ch08.q02": {
    "source": [
      "체 \\(k\\) 위 증대 대수 \\(A\\)에서 \\(I=\\ker\\epsilon\\)이다. 벡터공간으로 항상 성립하는 분해는?",
      "단위원 사상이 증대의 절단이므로 \\(A=k1\\oplus I\\)이다.",
      "\\(A=I\\)",
      "\\(A=I^2\\)",
      "\\(A=k\\)",
      "\\(A=k1\\oplus I\\)"
    ],
    "en": [
      "For an augmented algebra \\(A\\) over a field \\(k\\), let \\(I=\\ker\\epsilon\\). Which vector-space decomposition always holds?",
      "The unit map splits the augmentation, giving \\(A=k1\\oplus I\\).",
      "\\(A=I\\)",
      "\\(A=I^2\\)",
      "\\(A=k\\)",
      "\\(A=k1\\oplus I\\)"
    ]
  },
  "ha14.cartan.ch08.q03": {
    "source": [
      "증대 대수 \\(A\\)의 증대 이상이 \\(I\\)일 때 \\(\\operatorname{Tor}_1^A(k,k)\\)는?",
      "증대 완전열에 텐서를 적용하면 \\(I\\otimes_A k=I/I^2\\)를 얻는다.",
      "\\(I^2\\)",
      "\\(I/I^2\\)",
      "\\(A/I\\)",
      "\\(A\\)"
    ],
    "en": [
      "For an augmented algebra \\(A\\) with augmentation ideal \\(I\\), what is \\(\\operatorname{Tor}_1^A(k,k)\\)?",
      "Applying tensor to the augmentation exact sequence identifies the first Tor with \\(I\\otimes_A k=I/I^2\\).",
      "\\(I^2\\)",
      "\\(I/I^2\\)",
      "\\(A/I\\)",
      "\\(A\\)"
    ]
  },
  "ha14.cartan.ch08.q04": {
    "source": [
      "\\(A=k[x,y,z]/(x^2-x,yz)\\)를 원점에서 증강하고 증강 아이디얼을 \\(I\\)라 하자. \\(\\dim_k I/I^2\\)는? 답은 정수로 입력하라.",
      "관계 \\(x=x^2\\)에 의해 \\(x\\)의 류가 \\(I/I^2\\)에서 0이다. 나머지 관계의 일차 부분은 0이므로 \\(y,z\\)의 류가 기저이다."
    ],
    "en": [
      "Augment \\(A=k[x,y,z]/(x^2-x,yz)\\) at the origin and let \\(I\\) be the augmentation ideal. What is \\(\\dim_k I/I^2\\)? Enter an integer.",
      "The relation \\(x=x^2\\) kills the class of \\(x\\) in \\(I/I^2\\). The other relation has no linear term, so the classes of \\(y,z\\) form a basis."
    ]
  },
  "ha14.cartan.ch08.q05": {
    "source": [
      "모든 증대 대수에서 벡터공간 분해 \\(A=k1\\oplus I\\)는 성분별 곱셈을 갖는 대수의 직곱 분해이다.",
      "일반적으로 \\(1i=i\\)이지만 직곱에서는 서로 다른 성분의 곱이 영이다. 예를 들어 \\(k[x]\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every augmented algebra, the vector-space splitting \\(A=k1\\oplus I\\) is a direct product decomposition of algebras with componentwise multiplication.",
      "In general \\(1i=i\\), whereas cross-products vanish in a direct product. Take \\(k[x]\\) as a counterexample.",
      "True",
      "False"
    ]
  },
  "ha14.cartan.ch08.q06": {
    "source": [
      "\\(A=k[t]/(t^3)\\)에 \\(t\\mapsto0\\) 증대를 준다. k의 자유 분해에서 곱셈 t 다음에 올 미분과 그 이유는?",
      "\\(\\ker(t\\cdot)=(t^2)\\)이므로 다음 미분은 t의 제곱에 의한 곱셈이다.",
      "t: 핵이 (t)이므로",
      "0: t가 단사이므로",
      "t²: 핵이 (t²)이므로",
      "1: t가 영 사상이므로"
    ],
    "en": [
      "Augment \\(A=k[t]/(t^3)\\) by \\(t\\mapsto0\\). In a free resolution of k, which differential can precede multiplication by t (in the next higher degree), and why?",
      "The kernel of multiplication by t is \\((t^2)\\), so the next differential is multiplication by its square.",
      "t: the kernel is (t)",
      "0: multiplication by t is injective",
      "t²: the kernel is (t²)",
      "1: multiplication by t is zero"
    ]
  },
  "ha14.cartan.ch08.q07": {
    "source": [
      "\\(A=k\\oplus V\\)이고 \\(V^2=0\\), \\(\\dim_k V=2\\)이다. 정규화된 bar 복합체로 계산한 \\(\\operatorname{Tor}_n^A(k,k)\\)의 차원은?",
      "양 끝 증대 항과 내부 곱셈 항이 모두 영이다. 따라서 호몰로지는 \\(V^{\\otimes n}\\)이다.",
      "\\(n\\)",
      "\\(2n\\)",
      "\\(1\\)",
      "\\(2^n\\)"
    ],
    "en": [
      "Let \\(A=k\\oplus V\\), with \\(V^2=0\\) and \\(\\dim_k V=2\\). What is the dimension of \\(\\operatorname{Tor}_n^A(k,k)\\) computed by the normalized bar complex?",
      "Both endpoint augmentation terms and internal multiplication terms vanish. Hence homology is \\(V^{\\otimes n}\\).",
      "\\(n\\)",
      "\\(2n\\)",
      "\\(1\\)",
      "\\(2^n\\)"
    ]
  },
  "ha14.cartan.ch08.q08": {
    "source": [
      "\\(A=k[x,y]/(x^2,xy,y^3)\\)를 원점에서 증강한다. 정규화 bar 복합체를 사용하면 \\(\\dim_k\\operatorname{Tor}_2^A(k,k)\\)는? 답은 정수로 입력하라.",
      "증강 아이디얼의 기저는 \\(x,y,z=y^2\\)이고 유일한 비영 기저 곱은 \\(yy=z\\)이다. 따라서 2차 미분의 랭크는 1이다. 3차 미분의 상은 \\(z\\otimes x,x\\otimes z,z\\otimes z,z\\otimes y-y\\otimes z\\)로 생성되어 차원 4이다. 답은 \\(9-1-4=4\\)이다."
    ],
    "en": [
      "Augment \\(A=k[x,y]/(x^2,xy,y^3)\\) at the origin. Using the normalized bar complex, what is \\(\\dim_k\\operatorname{Tor}_2^A(k,k)\\)? Enter an integer.",
      "The augmentation ideal has basis \\(x,y,z=y^2\\), with only one nonzero product of basis elements, \\(yy=z\\). Thus the degree-two differential has rank 1. The degree-three image is spanned by \\(z\\otimes x,x\\otimes z,z\\otimes z,z\\otimes y-y\\otimes z\\), of dimension 4. The answer is \\(9-1-4=4\\)."
    ]
  },
  "ha14.cartan.ch08.q09": {
    "source": [
      "\\(A=k[x,y]\\)에 원점 증대를 준다. \\(M=A/(x,y)^2\\)에 대해 \\(\\sum_{i=0}^2(-1)^i\\dim_k\\operatorname{Tor}_i^A(k,M)\\)을 구하라. 답은 정수로 입력하라.",
      "Koszul 복합체를 M과 텐서하면 항의 차원이 3,6,3이다. 호몰로지의 Euler 특성은 복합체의 것과 같아 0이다."
    ],
    "en": [
      "Augment \\(A=k[x,y]\\) at the origin. For \\(M=A/(x,y)^2\\), compute \\(\\sum_{i=0}^2(-1)^i\\dim_k\\operatorname{Tor}_i^A(k,M)\\). Enter an integer.",
      "Tensoring the Koszul complex with M gives term dimensions 3,6,3. The Euler characteristic of homology equals that of the complex, namely zero."
    ]
  }
});
