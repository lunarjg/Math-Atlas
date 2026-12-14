// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha18.cartan.ch09.q01": {
    "source": [
      "체 \\(k\\) 위의 결합대수 \\(A\\)에서 항상 성립하는 식은?",
      "결합법칙이 정의에 포함된다. 가환성이나 멱등성은 요구되지 않는다.",
      "\\(ab=ba\\)",
      "\\(a^2=a\\)",
      "\\((ab)c=a(bc)\\)",
      "\\(ab=0\\)"
    ],
    "en": [
      "Which identity always holds in an associative algebra \\(A\\) over a field \\(k\\)?",
      "Associativity is part of the definition; commutativity and idempotence are not required.",
      "\\(ab=ba\\)",
      "\\(a^2=a\\)",
      "\\((ab)c=a(bc)\\)",
      "\\(ab=0\\)"
    ]
  },
  "ha18.cartan.ch09.q02": {
    "source": [
      "왼쪽 \\(A\\)-가군 \\(M\\)에 대응하는 대수 준동형의 공역은?",
      "작용 \\(a\\mapsto(m\\mapsto am)\\)은 합성과 곱셈을 보존한다.",
      "\\(\\operatorname{End}_k(M)\\)",
      "\\(k\\)",
      "\\(M\\)",
      "\\(A^{\\mathrm{op}}\\)"
    ],
    "en": [
      "What is the codomain of the algebra homomorphism associated with a left \\(A\\)-module \\(M\\) over \\(k\\)?",
      "The action \\(a\\mapsto(m\\mapsto am)\\) preserves multiplication via composition.",
      "\\(\\operatorname{End}_k(M)\\)",
      "\\(k\\)",
      "\\(M\\)",
      "\\(A^{\\mathrm{op}}\\)"
    ]
  },
  "ha18.cartan.ch09.q03": {
    "source": [
      "\\(A=M_2(k)\\)의 중심은?",
      "행렬 단위들과 가환하려면 대각행렬이며 두 대각 성분이 같아야 한다.",
      "모든 대각행렬",
      "\\(kI_2\\)",
      "모든 상삼각행렬",
      "영공간"
    ],
    "en": [
      "What is the center of \\(A=M_2(k)\\)?",
      "Commuting with the matrix units forces a diagonal matrix with equal diagonal entries.",
      "All diagonal matrices",
      "\\(kI_2\\)",
      "All upper triangular matrices",
      "The zero space"
    ]
  },
  "ha18.cartan.ch09.q04": {
    "source": [
      "\\(A=k[t]/(t^5)\\)의 체 \\(k\\) 위 차원을 구하라. 답은 정수로 입력하라.",
      "\\(1,t,t^2,t^3,t^4\\)의 잉여류가 기저이다."
    ],
    "en": [
      "Find the dimension of \\(A=k[t]/(t^5)\\) over \\(k\\). Enter an integer.",
      "The residue classes of \\(1,t,t^2,t^3,t^4\\) form a basis."
    ]
  },
  "ha18.cartan.ch09.q05": {
    "source": [
      "모든 단위원을 가진 결합 \\(k\\)-대수에서 왼쪽 정규표현은 충실하다.",
      "왼쪽 곱셈이 영이면 단위원에 적용하여 \\(a=a1=0\\)을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "The left regular representation of every unital associative \\(k\\)-algebra is faithful.",
      "If left multiplication by \\(a\\) is zero, evaluation at the unit gives \\(a=a1=0\\).",
      "True",
      "False"
    ]
  },
  "ha18.cartan.ch09.q06": {
    "source": [
      "\\(A\\)를 체 위의 유한차원 단위원 대수라 하자. \\(ab=1\\)이면 반드시 무엇이 성립하는가?",
      "왼쪽 곱셈에 대해 \\(L_aL_b=I\\)이므로 유한차원성에 의해 \\(L_bL_a=I\\)이다. 단위원에 적용한다.",
      "\\(a=b\\)",
      "\\(a^2=1\\)",
      "\\(b^2=1\\)",
      "\\(ba=1\\)"
    ],
    "en": [
      "Let \\(A\\) be a finite-dimensional unital algebra over a field. If \\(ab=1\\), what must hold?",
      "Since \\(L_aL_b=I\\), finite dimensionality gives \\(L_bL_a=I\\). Evaluate at the unit.",
      "\\(a=b\\)",
      "\\(a^2=1\\)",
      "\\(b^2=1\\)",
      "\\(ba=1\\)"
    ]
  },
  "ha18.cartan.ch09.q07": {
    "source": [
      "\\(A\\)가 체 위의 상삼각 \\(2\\times2\\) 행렬 대수이고 \\(e=E_{11}\\)일 때, 왼쪽 아이디얼 \\(Ae\\)에 대한 설명 중 옳은 것은?",
      "\\(Ae=ke\\)이며 \\(A=Ae\\oplus A(1-e)\\)이므로 사영가군이다. 그러나 \\(eE_{12}=E_{12}\\notin Ae\\)이다.",
      "양쪽 아이디얼이며 자유가군이다.",
      "사영가군이지만 양쪽 아이디얼은 아니다.",
      "차원이 2이다.",
      "왼쪽 아이디얼이 아니다."
    ],
    "en": [
      "Let \\(A\\) be the upper triangular \\(2\\times2\\) matrix algebra over a field and \\(e=E_{11}\\). Which statement about the left ideal \\(Ae\\) is correct?",
      "We have \\(Ae=ke\\) and \\(A=Ae\\oplus A(1-e)\\), so it is projective. But \\(eE_{12}=E_{12}\\notin Ae\\).",
      "It is a two-sided ideal and free.",
      "It is projective but not a two-sided ideal.",
      "It has dimension 2.",
      "It is not a left ideal."
    ]
  },
  "ha18.cartan.ch09.q08": {
    "source": [
      "\\(A=k[x]/(x^6)\\), \\(M=A/(x^4)\\), \\(N=A/(x^2)\\)일 때 \\(\\dim_k\\operatorname{Hom}_A(N,M)\\)을 구하라. 답은 정수로 입력하라.",
      "준동형은 \\(1\\)의 상으로 결정되고 그 상은 \\(x^2\\)에 의해 소멸되어야 한다. 가능한 상은 \\(x^2,x^3\\)의 선형결합이다."
    ],
    "en": [
      "For \\(A=k[x]/(x^6)\\), \\(M=A/(x^4)\\), and \\(N=A/(x^2)\\), find \\(\\dim_k\\operatorname{Hom}_A(N,M)\\). Enter an integer.",
      "A map is determined by the image of \\(1\\), which must be annihilated by \\(x^2\\). The possible images span \\(x^2,x^3\\)."
    ]
  },
  "ha18.cartan.ch09.q09": {
    "source": [
      "\\(A=M_3(k)\\)이고 \\(M=k^3\\)은 표준 왼쪽 가군이다. \\(\\dim_k\\operatorname{End}_A(M\\oplus M\\oplus M)\\)을 구하라. 답은 정수로 입력하라.",
      "행렬 단위들과 가환하는 선형사상은 스칼라뿐이다. 따라서 세 복사본 사이의 아홉 블록 각각에 스칼라 하나가 대응한다."
    ],
    "en": [
      "Let \\(A=M_3(k)\\) and let \\(M=k^3\\) be its standard left module. Find \\(\\dim_k\\operatorname{End}_A(M\\oplus M\\oplus M)\\). Enter an integer.",
      "Only scalar maps commute with all matrix units. Each of the nine blocks between the three copies therefore contributes one scalar."
    ]
  },
  "ha18.cartan.ch10.q01": {
    "source": [
      "\\(A=\\mathbb F_3[s]/(s^2-1)\\)에서 \\(\\mathbb F_3\\)-대수 증강 \\(A\\to\\mathbb F_3\\)은 몇 개인가?",
      "\\(s\\)의 상은 제곱이 1인 원소여야 한다. \\(\\mathbb F_3\\)에서 그러한 원소는 1과 \\(-1\\)뿐이며 모두 증강을 정의한다.",
      "2",
      "0",
      "1",
      "3"
    ],
    "en": [
      "How many \\(\\mathbb F_3\\)-algebra augmentations \\(A\\to\\mathbb F_3\\) are there for \\(A=\\mathbb F_3[s]/(s^2-1)\\)?",
      "The image of \\(s\\) must square to 1. Over \\(\\mathbb F_3\\) the only possibilities are 1 and \\(-1\\), and both define augmentations.",
      "2",
      "0",
      "1",
      "3"
    ]
  },
  "ha18.cartan.ch10.q02": {
    "source": [
      "증대사상 \\(\\varepsilon\\)으로 정의되는 자명한 왼쪽 가군 \\(k\\)의 작용은?",
      "스칼라 작용을 증대사상을 따라 당겨오면 \\(a\\cdot c=\\varepsilon(a)c\\)이다.",
      "\\(a\\cdot c=0\\)",
      "\\(a\\cdot c=c\\)",
      "\\(a\\cdot c=\\varepsilon(a)c\\)",
      "\\(a\\cdot c=\\varepsilon(a)\\)"
    ],
    "en": [
      "What is the action on the trivial left module \\(k\\) defined by an augmentation \\(\\varepsilon\\)?",
      "Restricting scalars along the augmentation gives \\(a\\cdot c=\\varepsilon(a)c\\).",
      "\\(a\\cdot c=0\\)",
      "\\(a\\cdot c=c\\)",
      "\\(a\\cdot c=\\varepsilon(a)c\\)",
      "\\(a\\cdot c=\\varepsilon(a)\\)"
    ]
  },
  "ha18.cartan.ch10.q03": {
    "source": [
      "군대수 \\(kG\\)의 표준 증대사상은 각 군 원소 \\(g\\)를 어디로 보내는가?",
      "표준 증대는 계수의 합을 취하므로 각 기저 원소의 상은 \\(1\\)이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(g^{-1}\\)"
    ],
    "en": [
      "Where does the standard augmentation of the group algebra \\(kG\\) send each group element \\(g\\)?",
      "The standard augmentation sums coefficients, so each group basis element maps to \\(1\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(g^{-1}\\)"
    ]
  },
  "ha18.cartan.ch10.q04": {
    "source": [
      "\\(A=k[x,y]/(x^2,y^3)\\)에서 두 변수를 영으로 보내는 증대의 핵의 차원을 구하라. 답은 정수로 입력하라.",
      "단항식 기저의 크기는 \\(2\\cdot3=6\\)이고 상수항 하나를 제외한다."
    ],
    "en": [
      "For \\(A=k[x,y]/(x^2,y^3)\\), find the dimension of the kernel of the augmentation sending both variables to zero. Enter an integer.",
      "The monomial basis has size \\(2\\cdot3=6\\); exclude the constant monomial."
    ]
  },
  "ha18.cartan.ch10.q05": {
    "source": [
      "\\(A=k\\times k\\)에서 첫째 사영으로 증강한다. 증강 아이디얼에 속하는 영도 항등원도 아닌 멱등원이 존재한다.",
      "\\((0,1)\\)은 첫째 사영의 핵에 속하며, 영이 아닌 멱등원이지만 \\(A\\)의 항등원은 \\((1,1)\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Augment \\(A=k\\times k\\) by projection onto the first factor. Its augmentation ideal contains a nonzero idempotent different from the identity of \\(A\\).",
      "The element \\((0,1)\\) belongs to the kernel and is a nonzero idempotent, while the identity of \\(A\\) is \\((1,1)\\).",
      "True",
      "False"
    ]
  },
  "ha18.cartan.ch10.q06": {
    "source": [
      "\\(A=k[t]/(t^3)\\)의 증대가 \\(t\\mapsto0\\)일 때 자명한 가군 \\(k\\)에 대한 설명은?",
      "사영이라면 증대가 가군 사상으로 분할된다. 그러나 \\(t\\)에 의해 소멸되는 원소는 \\((t^2)\\)에 속하여 증대값이 영이므로 \\(1\\)의 올림이 될 수 없다.",
      "자유가군이다.",
      "사영가군이지만 자유가군은 아니다.",
      "증대의 핵과 동형이다.",
      "사영가군이 아니다."
    ],
    "en": [
      "For \\(A=k[t]/(t^3)\\) augmented by \\(t\\mapsto0\\), which statement about the trivial module \\(k\\) is correct?",
      "Projectivity would split the augmentation as a module map. But every element annihilated by \\(t\\) lies in \\((t^2)\\) and has augmentation zero, so cannot lift \\(1\\).",
      "It is free.",
      "It is projective but not free.",
      "It is isomorphic to the augmentation ideal.",
      "It is not projective."
    ]
  },
  "ha18.cartan.ch10.q07": {
    "source": [
      "유한군 \\(G\\)와 체 \\(k\\)에 대해 표준 증대 \\(kG\\to k\\)가 왼쪽 가군 사상으로 분할될 필요충분조건은?",
      "분할에서 \\(1\\)의 상은 모든 군 원소에 의해 고정되므로 \\(c\\sum_{g\\in G}g\\) 꼴이다. 증대값이 \\(1\\)이려면 \\(c|G|=1\\)이어야 한다.",
      "군이 가환일 때에만",
      "\\(|G|\\cdot1_k\\ne0\\)일 때에만",
      "군이 순환군일 때에만",
      "항상"
    ],
    "en": [
      "For a finite group \\(G\\) and a field \\(k\\), when does the standard augmentation \\(kG\\to k\\) split as a left module map?",
      "The image of \\(1\\) under a splitting is fixed by every group element, hence has the form \\(c\\sum_{g\\in G}g\\). Its augmentation is one exactly when \\(c|G|=1\\).",
      "Exactly when the group is abelian",
      "Exactly when \\(|G|\\cdot1_k\\ne0\\)",
      "Exactly when the group is cyclic",
      "Always"
    ]
  },
  "ha18.cartan.ch10.q08": {
    "source": [
      "\\(A=k[x,y,z]/(x^2,xy,y^2,z^3)\\)에서 변수들을 영으로 보내는 증대의 핵을 \\(I\\)라 하자. \\(\\dim_k\\operatorname{Tor}_1^A(k,k)\\)를 구하라. 답은 정수로 입력하라.",
      "증대 완전열에 텐서곱을 적용하면 \\(\\operatorname{Tor}_1^A(k,k)\\cong I/I^2\\)이다. 관계식에 일차항이 없으므로 세 변수의 잉여류가 기저이다."
    ],
    "en": [
      "Let \\(I\\) be the augmentation ideal of \\(A=k[x,y,z]/(x^2,xy,y^2,z^3)\\), with all variables sent to zero. Find \\(\\dim_k\\operatorname{Tor}_1^A(k,k)\\). Enter an integer.",
      "Tensoring the augmentation exact sequence gives \\(\\operatorname{Tor}_1^A(k,k)\\cong I/I^2\\). Since the relations have no linear terms, the three variable classes form a basis."
    ]
  },
  "ha18.cartan.ch10.q09": {
    "source": [
      "\\(A=k[s]/(s(s-1)^2)\\)이고 \\(k_0,k_1\\)은 각각 \\(s=0,1\\)에서의 증강으로 주어진 가군이다. \\(\\dim_k\\operatorname{Tor}_2^A(k_0,k_1)\\)는? 답은 정수로 입력하라.",
      "중국인의 나머지 정리로 \\(A\\cong k\\times k[s]/((s-1)^2)\\)이다. \\(k_0\\)는 첫째 인자의 정칙 가군에 해당하고 \\(A\\)의 직합인자이므로 사영이며, 양의 Tor가 소멸한다."
    ],
    "en": [
      "Let \\(A=k[s]/(s(s-1)^2)\\), and give \\(k_0,k_1\\) their module structures by augmentation at \\(s=0,1\\), respectively. What is \\(\\dim_k\\operatorname{Tor}_2^A(k_0,k_1)\\)? Enter an integer.",
      "The Chinese remainder theorem gives \\(A\\cong k\\times k[s]/((s-1)^2)\\). The module \\(k_0\\) is the regular module of the first factor and hence a projective direct summand of \\(A\\). Positive Tor therefore vanishes."
    ]
  }
});
