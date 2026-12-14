// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca18.eisenbud.ch19.q01": {
    "source": [
      "정칙 국소환 \\(R=k[[x,y,z]]\\)에서 \\(R/(x,y)\\)의 자유 분해를 생각하자. 표시된 자유 가군들이 차례로 나타나는, 증대 사상을 생략한 최소 자유 분해는?",
      "\\(x,y\\)는 정칙열이므로 Koszul 분해가 최소이다.",
      "\\(0\\to R\\to R\\)",
      "\\(0\\to R\\to R^2\\to R\\)",
      "\\(0\\to R^2\\to R\\)",
      "\\(0\\to R\\to R^3\\to R\\)"
    ],
    "en": [
      "Consider \\(R/(x,y)\\) over the regular local ring \\(R=k[[x,y,z]]\\). Which list of free modules, with augmentation omitted, gives its minimal free resolution?",
      "The Koszul resolution is minimal because \\(x,y\\) form a regular sequence.",
      "\\(0\\to R\\to R\\)",
      "\\(0\\to R\\to R^2\\to R\\)",
      "\\(0\\to R^2\\to R\\)",
      "\\(0\\to R\\to R^3\\to R\\)"
    ]
  },
  "ca18.eisenbud.ch19.q02": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(M=R/(x^2,xy,y^2)\\)일 때 \\(\\dim_k\\operatorname{Tor}_1^R(M,k)\\)를 구하라. 답은 정수로 입력하라.",
      "아이디얼의 최소 생성원은 세 개이다."
    ],
    "en": [
      "For \\(R=k[[x,y]]\\) and \\(M=R/(x^2,xy,y^2)\\), find \\(\\dim_k\\operatorname{Tor}_1^R(M,k)\\). Enter an integer.",
      "The ideal has three minimal generators."
    ]
  },
  "ca18.eisenbud.ch19.q03": {
    "source": [
      "\\(R=k[[x,y,z]]\\)에서 \\(M=R/(x)\\)의 깊이는?",
      "\\(M\\)은 두 변수의 정칙 국소환이며 \\(y,z\\)가 최대 정칙열이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "en": [
      "What is the depth of \\(M=R/(x)\\) over \\(R=k[[x,y,z]]\\)?",
      "\\(M\\) is a regular local ring in two variables, and \\(y,z\\) form a maximal regular sequence.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ]
  },
  "ca18.eisenbud.ch19.q04": {
    "source": [
      "\\(R=k[[t]]\\) 위 복합체 \\(0\\to R\\xrightarrow{t}R\\to0\\)는 최소 자유 복합체이다.",
      "미분의 성분이 극대 아이디얼에 속한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The complex \\(0\\to R\\xrightarrow{t}R\\to0\\) over \\(R=k[[t]]\\) is a minimal free complex.",
      "The differential has its entry in the maximal ideal.",
      "True",
      "False"
    ]
  },
  "ca18.eisenbud.ch19.q05": {
    "source": [
      "\\(R=k[[x,y]]\\)에서 \\(R/(x)\\otimes_R R/(y)\\)와 동형인 가군은?",
      "몫 가군의 텐서곱은 아이디얼의 합에 대한 몫이다.",
      "\\(R\\)",
      "\\(R/(xy)\\)",
      "\\(R/(x)\\)",
      "\\(k\\)"
    ],
    "en": [
      "Which module is isomorphic to \\(R/(x)\\otimes_R R/(y)\\) over \\(R=k[[x,y]]\\)?",
      "The tensor product of the quotient modules is the quotient by the sum of the ideals.",
      "\\(R\\)",
      "\\(R/(xy)\\)",
      "\\(R/(x)\\)",
      "\\(k\\)"
    ]
  },
  "ca18.eisenbud.ch19.q06": {
    "source": [
      "\\(R=k[[x,y,z]]\\), \\(M=R/(xy,xz,yz)\\)라 하자. \\(\\dim_k\\operatorname{Tor}_2^R(M,k)\\)를 구하라. 답은 정수로 입력하라.",
      "세 생성원 사이의 두 관계 \\((z,-y,0)\\), \\((z,0,-x)\\)가 자유 기저이다. 실제로 관계 \\(axy+bxz+cyz=0\\)를 각각 \\(y,x\\)로 나눈 몫환에서 보면 \\(b\\in(y)\\), \\(c\\in(x)\\)이고, 이를 대입해 \\(a\\)가 정해진다. 두 관계의 성분이 극대 아이디얼에 속하므로 분해는 최소이고 두 번째 Betti 수는 \\(2\\)이다."
    ],
    "en": [
      "Let \\(R=k[[x,y,z]]\\) and \\(M=R/(xy,xz,yz)\\). Find \\(\\dim_k\\operatorname{Tor}_2^R(M,k)\\). Enter an integer.",
      "The relations \\((z,-y,0)\\) and \\((z,0,-x)\\) form a free basis. In any relation \\(axy+bxz+cyz=0\\), reduction modulo \\(y\\) and modulo \\(x\\) forces \\(b\\in(y)\\) and \\(c\\in(x)\\), respectively; substitution then determines \\(a\\). The entries lie in the maximal ideal, so the resolution is minimal and the second Betti number is \\(2\\)."
    ]
  },
  "ca18.eisenbud.ch19.q07": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(M=R/(x^2,xy)\\), \\(S=R/(y)\\)라 하자. \\(M\\)의 최소 자유 분해에 \\(S\\)를 텐서한 뒤 양의 차수 호몰로지는?",
      "관계 열벡터 \\((-y,x)\\)와 생성원 행벡터 \\((x^2,xy)\\)는 환 변경 뒤 각각 \\((0,x)\\)와 \\((x^2,0)\\)이 된다. \\(S=k[[x]]\\)에서 \\(x\\)는 비영인자이므로 첫 사상은 단사이며 다음 사상의 핵은 둘째 성분이다. 따라서 \\(H_1\\cong S/(x)\\), \\(H_2=0\\)이다.",
      "\\(H_1=S\\)이고 나머지는 모두 영",
      "\\(H_1\\cong S/(x)\\)이고 나머지는 모두 영",
      "모두 영",
      "\\(H_2=S\\)이고 나머지는 모두 영"
    ],
    "en": [
      "Let \\(R=k[[x,y]]\\), \\(M=R/(x^2,xy)\\), and \\(S=R/(y)\\). What is the positive-degree homology of the minimal free resolution of \\(M\\) after tensoring with \\(S\\)?",
      "The relation column \\((-y,x)\\) and generator row \\((x^2,xy)\\) become \\((0,x)\\) and \\((x^2,0)\\), respectively. Since \\(x\\) is a nonzerodivisor in \\(S=k[[x]]\\), the first map is injective and the kernel of the second is its second coordinate. Thus \\(H_1\\cong S/(x)\\) and \\(H_2=0\\).",
      "\\(H_1=S\\), all others zero",
      "\\(H_1\\cong S/(x)\\), all others zero",
      "All zero",
      "\\(H_2=S\\), all others zero"
    ]
  },
  "ca18.eisenbud.ch19.q08": {
    "source": [
      "\\(R=k[[x,y,z,w]]\\) 위 유한 생성 가군 \\(M\\)의 최소 자유 분해에서 마지막 비영 항이 3차에 있다. \\(\\operatorname{depth}_R M\\)은? 답은 정수로 입력하라.",
      "최소성으로 사영 차원이 3이다. Auslander–Buchsbaum 공식으로 깊이는 \\(4-3=1\\)이다."
    ],
    "en": [
      "A finitely generated module \\(M\\) over \\(R=k[[x,y,z,w]]\\) has its last nonzero minimal free resolution term in degree 3. Find \\(\\operatorname{depth}_R M\\). Enter an integer.",
      "Minimality gives projective dimension 3. The Auslander–Buchsbaum formula gives depth \\(4-3=1\\)."
    ]
  },
  "ca18.eisenbud.ch19.q09": {
    "source": [
      "\\(R=k[[x,y]]\\) 위 유한 생성 가군 \\(M\\)이 깊이 2이고 \\(\\dim_k M/\\mathfrak mM=4\\)이다. 반드시 성립하는 것은?",
      "정칙성으로 유한 사영 차원이고 Auslander–Buchsbaum 공식으로 사영 차원 0이다. 국소환 위 유한 사영 가군은 자유이며 Nakayama 보조정리로 계수는 4이다.",
      "\\(M\\cong R^2\\)",
      "\\(M\\cong R^4\\)",
      "\\(M\\)은 유한 길이이다",
      "\\(M\\)은 비자유이다"
    ],
    "en": [
      "A finitely generated module \\(M\\) over \\(R=k[[x,y]]\\) has depth 2 and \\(\\dim_k M/\\mathfrak mM=4\\). What must hold?",
      "Regularity gives finite projective dimension, and Auslander–Buchsbaum gives projective dimension zero. A finite projective module over a local ring is free, with rank 4 by Nakayama’s lemma.",
      "\\(M\\cong R^2\\)",
      "\\(M\\cong R^4\\)",
      "\\(M\\) has finite length",
      "\\(M\\) is not free"
    ]
  },
  "ca18.eisenbud.ch21.q01": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(A=R/(x^3)\\)이다. 표준 가군 \\(\\omega_A=\\operatorname{Ext}^1_R(A,R)\\)는?",
      "길이 1의 자유 분해를 쌍대화하면 \\(x^3\\) 곱셈의 여핵인 \\(A\\)를 얻는다.",
      "\\(A\\)",
      "\\(R\\)",
      "\\(k\\)",
      "\\(0\\)"
    ],
    "en": [
      "Let \\(R=k[[x,y]]\\) and \\(A=R/(x^3)\\). What is the canonical module \\(\\omega_A=\\operatorname{Ext}^1_R(A,R)\\)?",
      "Dualizing the length-one free resolution gives the cokernel of multiplication by \\(x^3\\), namely \\(A\\).",
      "\\(A\\)",
      "\\(R\\)",
      "\\(k\\)",
      "\\(0\\)"
    ]
  },
  "ca18.eisenbud.ch21.q02": {
    "source": [
      "\\(A=k[[x,y]]/(x^2,y^3)\\)의 socle의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
      "두 변수 모두에 의해 소멸되는 단항식은 \\(xy^2\\) 하나뿐이다."
    ],
    "en": [
      "Find the \\(k\\)-dimension of the socle of \\(A=k[[x,y]]/(x^2,y^3)\\). Enter an integer.",
      "The only basis monomial annihilated by both variables is \\(xy^2\\)."
    ]
  },
  "ca18.eisenbud.ch21.q03": {
    "source": [
      "\\(A=k[[x,y]]/(x^2,xy,y^2)\\)에 대한 옳은 판정은?",
      "0차원 국소환은 Cohen–Macaulay이고 socle은 \\(x,y\\)의 상으로 생성되어 차원이 2이므로 Gorenstein이 아니다.",
      "정칙이다",
      "Gorenstein이다",
      "Cohen–Macaulay이지만 Gorenstein은 아니다",
      "Cohen–Macaulay이 아니다"
    ],
    "en": [
      "Which statement about \\(A=k[[x,y]]/(x^2,xy,y^2)\\) is correct?",
      "A zero-dimensional local ring is Cohen–Macaulay. Its socle has dimension 2, spanned by the classes of \\(x,y\\), so it is not Gorenstein.",
      "It is regular",
      "It is Gorenstein",
      "It is Cohen–Macaulay but not Gorenstein",
      "It is not Cohen–Macaulay"
    ]
  },
  "ca18.eisenbud.ch21.q04": {
    "source": [
      "\\(A=k[[x,y,z]]/(xy)\\)는 2차원 Gorenstein 국소환이다.",
      "정칙 국소환에서 비영인 비영인자 하나로 나눈 초곡면 환이다.",
      "참",
      "거짓"
    ],
    "en": [
      "\\(A=k[[x,y,z]]/(xy)\\) is a two-dimensional Gorenstein local ring.",
      "It is a hypersurface quotient of a regular local ring by a nonzero nonzerodivisor.",
      "True",
      "False"
    ]
  },
  "ca18.eisenbud.ch21.q05": {
    "source": [
      "\\(A=k[[t]]\\)의 표준 가군을 \\(A\\)로 잡는다. \\(\\operatorname{Ext}^1_A(A/(t^4),A)\\)는?",
      "자유 분해를 쌍대화하면 \\(t^4\\) 곱셈의 여핵을 얻는다.",
      "\\(0\\)",
      "\\(A\\)",
      "\\(A/(t)\\)",
      "\\(A/(t^4)\\)"
    ],
    "en": [
      "Take \\(A\\) as the canonical module of \\(A=k[[t]]\\). What is \\(\\operatorname{Ext}^1_A(A/(t^4),A)\\)?",
      "Dualizing the free resolution gives the cokernel of multiplication by \\(t^4\\).",
      "\\(0\\)",
      "\\(A\\)",
      "\\(A/(t)\\)",
      "\\(A/(t^4)\\)"
    ]
  },
  "ca18.eisenbud.ch21.q06": {
    "source": [
      "\\(A=k[[x,y,z]]/(x,y)^3\\)의 표준 가군의 최소 생성원 수를 구하라. 답은 정수로 입력하라.",
      "\\(z\\)는 정칙이고 \\(A\\)는 1차원 Cohen–Macaulay이다. 표준 가군을 \\(z\\)로 나누면 Artin 몫의 표준 가군이다. 그 최소 생성원 수는 socle 차원이며 \\(x^2,xy,y^2\\)가 기저이다."
    ],
    "en": [
      "Find the minimal number of generators of the canonical module of \\(A=k[[x,y,z]]/(x,y)^3\\). Enter an integer.",
      "\\(z\\) is regular and \\(A\\) is one-dimensional Cohen–Macaulay. Reduction of the canonical module modulo \\(z\\) gives the canonical module of the Artinian quotient. Its minimal number of generators equals the socle dimension, with basis \\(x^2,xy,y^2\\)."
    ]
  },
  "ca18.eisenbud.ch21.q07": {
    "source": [
      "\\(A=k[[x,y]]/(x^2,xy,y^3)\\)이고 \\(\\omega_A=\\operatorname{Hom}_k(A,k)\\)이다. \\(A\\)-가군 \\(\\omega_A/y\\omega_A\\)와 동형인 것은?",
      "이는 \\((0:_A y)\\)의 \\(k\\)-쌍대이다. \\(0:_A y\\)는 \\(x,y^2\\)가 기저이며 극대 아이디얼이 그 전체를 소멸시키므로, 쌍대도 \\(k^2\\)이다.",
      "\\(A/(y)\\)",
      "\\(k^2\\)",
      "\\(k\\)",
      "\\(A/(x)\\)"
    ],
    "en": [
      "Let \\(A=k[[x,y]]/(x^2,xy,y^3)\\) and \\(\\omega_A=\\operatorname{Hom}_k(A,k)\\). Which \\(A\\)-module is isomorphic to \\(\\omega_A/y\\omega_A\\)?",
      "This quotient is the \\(k\\)-dual of \\((0:_A y)\\). The annihilator has basis \\(x,y^2\\) and is killed by the whole maximal ideal, so its dual is \\(k^2\\).",
      "\\(A/(y)\\)",
      "\\(k^2\\)",
      "\\(k\\)",
      "\\(A/(x)\\)"
    ]
  },
  "ca18.eisenbud.ch21.q08": {
    "source": [
      "\\(A=k[[x,y]]/(x^3,x^2y,xy^2,y^4)\\)이다. \\(\\omega_A\\)의 최소 생성원 수를 구하라. 답은 정수로 입력하라.",
      "Artin 국소환에서 표준 가군의 최소 생성원 수는 socle 차원이다. 살아남는 단항식 중 두 변수 모두에 의해 소멸되는 것은 \\(x^2,xy,y^3\\)이다."
    ],
    "en": [
      "Let \\(A=k[[x,y]]/(x^3,x^2y,xy^2,y^4)\\). Find the minimal number of generators of \\(\\omega_A\\). Enter an integer.",
      "For an Artinian local ring the minimal number of generators of the canonical module equals the socle dimension. The surviving monomials annihilated by both variables are \\(x^2,xy,y^3\\)."
    ]
  },
  "ca18.eisenbud.ch21.q09": {
    "source": [
      "\\(A=k[[x,y,z]]/(x^2,xy,y^2)\\)이고 \\(B=A/(z)\\)이다. 옳은 설명은?",
      "\\(z\\)는 정칙이고 \\(A\\)는 Cohen–Macaulay이다. 따라서 \\(\\omega_B\\cong\\omega_A/z\\omega_A\\)이다. \\(B\\)의 socle 차원이 2이므로 두 환 모두 Gorenstein이 아니다.",
      "\\(A\\)만 Gorenstein이다",
      "\\(B\\)만 Gorenstein이다",
      "\\(\\omega_B\\cong\\omega_A/z\\omega_A\\)이고 둘 다 Gorenstein이 아니다",
      "\\(z\\)는 영인자이다"
    ],
    "en": [
      "Let \\(A=k[[x,y,z]]/(x^2,xy,y^2)\\) and \\(B=A/(z)\\). Which statement is correct?",
      "\\(z\\) is regular and \\(A\\) is Cohen–Macaulay. Hence \\(\\omega_B\\cong\\omega_A/z\\omega_A\\). The socle dimension of \\(B\\) is 2, so neither ring is Gorenstein.",
      "Only \\(A\\) is Gorenstein",
      "Only \\(B\\) is Gorenstein",
      "\\(\\omega_B\\cong\\omega_A/z\\omega_A\\) and neither is Gorenstein",
      "\\(z\\) is a zero divisor"
    ]
  }
});
