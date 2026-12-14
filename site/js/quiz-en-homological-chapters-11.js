// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha11.cartan.ch02.q01": {
    "source": [
      "가법 함자 F가 영대상을 보내는 대상은?",
      "항등사상이 영사상이므로 그 상도 항등사상이면서 영사상이다.",
      "임의의 단순 대상",
      "영대상",
      "항상 생성원",
      "항상 비영 대상"
    ],
    "en": [
      "What is the image of a zero object under an additive functor F?",
      "The identity of a zero object is zero, so its image is both an identity and zero.",
      "An arbitrary simple object",
      "A zero object",
      "Always a generator",
      "Always a nonzero object"
    ]
  },
  "ha11.cartan.ch02.q02": {
    "source": [
      "가법 반변 함자 F와 합성 가능한 f,g에 대해 옳은 식은?",
      "반변성은 합성 순서를 뒤집고 가법성은 부호를 보존한다.",
      "\\(F(g\\circ f)=F(g)\\circ F(f)\\)",
      "\\(F(-f)=F(f)\\)",
      "\\(F(g\\circ f)=F(f)\\circ F(g)\\)",
      "\\(F(0)=1\\)"
    ],
    "en": [
      "For an additive contravariant functor F and composable f,g, which identity holds?",
      "Contravariance reverses composition, while additivity preserves signs.",
      "\\(F(g\\circ f)=F(g)\\circ F(f)\\)",
      "\\(F(-f)=F(f)\\)",
      "\\(F(g\\circ f)=F(f)\\circ F(g)\\)",
      "\\(F(0)=1\\)"
    ]
  },
  "ha11.cartan.ch02.q03": {
    "source": [
      "가법 공변 함자가 반드시 보존하는 것은?",
      "분할 정확열은 쌍곱의 포함 및 사영 관계로 표현된다.",
      "분할 짧은 정확열",
      "모든 단사",
      "모든 전사",
      "모든 무한 곱"
    ],
    "en": [
      "What must an additive covariant functor preserve?",
      "Split exact sequences are expressed by biproduct inclusion and projection identities.",
      "Split short exact sequences",
      "All monomorphisms",
      "All epimorphisms",
      "All infinite products"
    ]
  },
  "ha11.cartan.ch02.q04": {
    "source": [
      "\\(F(A)=A/5A\\)라 하자. \\(A=\\mathbb Z/15\\oplus\\mathbb Z/7\\)일 때 F(A)의 원소 수는? 답은 정수로 입력하라.",
      "첫 성분의 몫은 위수 5이고 둘째 성분에서 5배 사상은 전단사이다."
    ],
    "en": [
      "Let \\(F(A)=A/5A\\). How many elements does F(A) have for \\(A=\\mathbb Z/15\\oplus\\mathbb Z/7\\)? Enter an integer.",
      "The first quotient has order 5, and multiplication by 5 is bijective on the second summand."
    ]
  },
  "ha11.cartan.ch02.q05": {
    "source": [
      "가법 함자는 사상의 합을 보존한다.",
      "이는 Hom 군 위에서 군 준동형이라는 정의이다.",
      "참",
      "거짓"
    ],
    "en": [
      "An additive functor preserves sums of morphisms.",
      "This is the defining homomorphism property on Hom groups.",
      "True",
      "False"
    ]
  },
  "ha11.cartan.ch02.q06": {
    "source": [
      "\\(F=\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/4,-)\\)에 대해 \\(0\\to\\mathbb Z/2\\to\\mathbb Z/8\\to\\mathbb Z/4\\to0\\)에서 첫 사상은 1을 4로 보낸다. F를 적용한 마지막 사상의 상은?",
      "8에서 4에 의해 소멸되는 원소는 짝수이며 4로의 몫에서 0,2만 얻는다.",
      "전체 군",
      "영부분군",
      "위수 3인 부분군",
      "위수 2인 부분군"
    ],
    "en": [
      "Let \\(F=\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/4,-)\\). In \\(0\\to\\mathbb Z/2\\to\\mathbb Z/8\\to\\mathbb Z/4\\to0\\) the first map sends 1 to 4. What is the image of the last map after applying F?",
      "The elements annihilated by 4 in the middle group are even; reduction modulo 4 gives only 0 and 2.",
      "The whole group",
      "The zero subgroup",
      "A subgroup of order 3",
      "A subgroup of order 2"
    ]
  },
  "ha11.cartan.ch02.q07": {
    "source": [
      "모든 아벨 군 A에 대해 \\(F(A)=A/6A\\), \\(G(A)=A[6]\\) (6에 의해 소멸되는 부분군)이다. 자연변환 \\(F\\to G\\)에 대한 옳은 설명은?",
      "G(Z)는 0이다. Z에서 A로 1을 임의의 a로 보내는 사상에 자연성을 적용하면 모든 잉여류의 상이 0이다.",
      "자연동형이 존재한다",
      "영변환만 존재한다",
      "정확히 6개 존재한다",
      "모든 성분이 단사인 변환이 존재한다"
    ],
    "en": [
      "For every abelian group A let \\(F(A)=A/6A\\) and \\(G(A)=A[6]\\) (the subgroup annihilated by 6). Which statement about natural transformations \\(F\\to G\\) is correct?",
      "G(Z) is zero. Naturality for maps from Z sending 1 to arbitrary a forces every residue class to map to zero.",
      "A natural isomorphism exists",
      "Only the zero transformation exists",
      "Exactly six exist",
      "A componentwise injective transformation exists"
    ]
  },
  "ha11.cartan.ch02.q08": {
    "source": [
      "아벨군에서 \\(A\\mapsto A/12A\\)로부터 \\(A\\mapsto A/18A\\)로 가는 자연변환은 몇 개인가? 답은 정수로 입력하라.",
      "\\(\\mathbb Z\\)에서 출발하는 사상에 대한 자연성으로, 자연변환은 \\(\\mathbb Z\\)에서 1의 잉여류가 가는 값 \\(c\\in\\mathbb Z/18\\)로 결정된다. 작용은 \\([a]\\mapsto[ca]\\)이고, 잘 정의될 조건은 18을 법으로 \\(12c=0\\)인 것이다. 그런 잉여류는 \\(\\gcd(12,18)=6\\)개이다."
    ],
    "en": [
      "On abelian groups, how many natural transformations are there from \\(A\\mapsto A/12A\\) to \\(A\\mapsto A/18A\\)? Enter an integer.",
      "By naturality for maps from \\(\\mathbb Z\\), a transformation is determined by the image \\(c\\in\\mathbb Z/18\\) of the class of 1 at \\(\\mathbb Z\\). It acts by \\([a]\\mapsto[ca]\\) and is well-defined precisely when \\(12c=0\\) modulo 18. There are \\(\\gcd(12,18)=6\\) such residues."
    ]
  },
  "ha11.cartan.ch02.q09": {
    "source": [
      "\\(f:\\mathbb Z^2\\to\\mathbb Z^2\\)의 행렬이 \\(\\begin{pmatrix}2&4\\\\6&18\\end{pmatrix}\\)이다. \\(F(A)=A/18A\\)를 적용한 사상의 핵의 원소 수는? 답은 정수로 입력하라.",
      "Smith 불변인자는 2와 6이다(최대공약수 2, 행렬식 12). 따라서 핵의 크기는 gcd(2,18)과 gcd(6,18)의 곱인 12이다."
    ],
    "en": [
      "Let \\(f:\\mathbb Z^2\\to\\mathbb Z^2\\) have matrix \\(\\begin{pmatrix}2&4\\\\6&18\\end{pmatrix}\\). How many elements are in the kernel of F(f) for \\(F(A)=A/18A\\)? Enter an integer.",
      "The Smith factors are 2 and 6 (entry gcd 2, determinant 12). The kernel size is the product of gcd(2,18) and gcd(6,18), namely 12."
    ]
  },
  "ha11.cartan.ch03.q01": {
    "source": [
      "공변 가법 함자 F의 첫 왼쪽 위성 \\(S_1F(A)\\)를 자유 표시 \\(0\\to K\\to P\\to A\\to0\\)로 계산하는 식은?",
      "왼쪽 위성은 F를 적용한 포함 사상의 핵이다.",
      "\\(F(P)\\)",
      "\\(\\operatorname{coker}(F(K)\\to F(P))\\)",
      "\\(\\ker(F(K)\\to F(P))\\)",
      "\\(F(A)\\)"
    ],
    "en": [
      "Which formula computes the first left satellite \\(S_1F(A)\\) of a covariant additive functor using a free presentation \\(0\\to K\\to P\\to A\\to0\\)?",
      "The left satellite is the kernel of the induced inclusion map.",
      "\\(F(P)\\)",
      "\\(\\operatorname{coker}(F(K)\\to F(P))\\)",
      "\\(\\ker(F(K)\\to F(P))\\)",
      "\\(F(A)\\)"
    ]
  },
  "ha11.cartan.ch03.q02": {
    "source": [
      "공변 가법 함자 F와 단사 대상 I에 대해 첫 오른쪽 위성 \\(S^1F(I)\\)는?",
      "I 자체를 단사 매장 대상으로 택하면 여핵 대상이 0이다.",
      "영대상",
      "항상 F(I)",
      "항상 I",
      "항상 비영 대상"
    ],
    "en": [
      "For a covariant additive functor F and an injective object I, what is its first right satellite \\(S^1F(I)\\)?",
      "Choose the identity embedding of I; its cokernel object is zero.",
      "The zero object",
      "Always F(I)",
      "Always I",
      "Always a nonzero object"
    ]
  },
  "ha11.cartan.ch03.q03": {
    "source": [
      "오른쪽 완전 공변 가법 함자의 첫 왼쪽 위성은 표준적으로 무엇과 일치하는가?",
      "사영 해소의 첫 호몰로지를 오른쪽 완전성으로 표시의 핵과 동일시한다.",
      "영차 오른쪽 유도 함자",
      "함자 자체",
      "첫 오른쪽 유도 함자",
      "첫 왼쪽 유도 함자"
    ],
    "en": [
      "With what does the first left satellite of a right exact covariant additive functor canonically agree?",
      "Right exactness identifies first homology of a projective resolution with the presentation kernel.",
      "The zeroth right derived functor",
      "The functor itself",
      "The first right derived functor",
      "The first left derived functor"
    ]
  },
  "ha11.cartan.ch03.q04": {
    "source": [
      "\\(F(A)=A\\otimes_{\\mathbb Z}\\mathbb Z/14\\)이다. \\(S_1F(\\mathbb Z/21)\\)의 원소 수는? 답은 정수로 입력하라.",
      "자유 표시에서 21배 사상을 적용하면 14를 법으로 7배 사상이다. 핵은 짝수 잉여류 7개이다."
    ],
    "en": [
      "Let \\(F(A)=A\\otimes_{\\mathbb Z}\\mathbb Z/14\\). How many elements are in \\(S_1F(\\mathbb Z/21)\\)? Enter an integer.",
      "The presentation map becomes multiplication by 7 modulo 14. Its kernel consists of seven even residues."
    ]
  },
  "ha11.cartan.ch03.q05": {
    "source": [
      "공변 가법 함자의 첫 왼쪽 위성은 자유 표시의 선택에 무관하게 자연동형까지 결정된다.",
      "사영성으로 비교 사상을 올리고 두 올림의 차이는 표시의 핵에서 오는 사상을 통해 인수분해되어 위성 위에서 사라진다.",
      "참",
      "거짓"
    ],
    "en": [
      "The first left satellite of a covariant additive functor is determined up to natural isomorphism independently of the free presentation.",
      "Projectivity gives comparison lifts; differences of lifts factor through the presentation kernel and vanish on the satellite.",
      "True",
      "False"
    ]
  },
  "ha11.cartan.ch03.q06": {
    "source": [
      "\\(F(A)=A[9]\\)이다. \\(S_1F(A)\\)와 \\(S^1F(A)\\)에 대한 설명 중 옳은 것은?",
      "F는 왼쪽 완전이므로 왼쪽 위성은 0이다. 오른쪽 위성은 Ext의 첫 군이며 A/9A와 자연동형이다.",
      "둘 다 항상 0이다",
      "왼쪽은 항상 0이고 오른쪽은 A/9A와 자연동형이다",
      "오른쪽만 항상 0이다",
      "둘 다 F와 자연동형이다"
    ],
    "en": [
      "Let \\(F(A)=A[9]\\). Which statement about \\(S_1F(A)\\) and \\(S^1F(A)\\) is correct?",
      "F is left exact, so its left satellite vanishes. Its right satellite is first Ext, naturally isomorphic to A/9A.",
      "Both always vanish",
      "The left always vanishes and the right is naturally isomorphic to A/9A",
      "Only the right always vanishes",
      "Both are naturally isomorphic to F"
    ]
  },
  "ha11.cartan.ch03.q07": {
    "source": [
      "\\(F(A)=A/8A\\)이고 \\(0\\to\\mathbb Z\\xrightarrow{4}\\mathbb Z\\to\\mathbb Z/4\\to0\\)이다. 연결 사상 \\(S_1F(\\mathbb Z/4)\\to F(\\mathbb Z)\\)의 상은?",
      "정확성에 의해 상은 8을 법으로 한 4배 사상의 핵, 즉 짝수 잉여류이다.",
      "영부분군",
      "홀수 잉여류 집합",
      "2가 생성하는 부분군",
      "4가 생성하는 부분군"
    ],
    "en": [
      "Let \\(F(A)=A/8A\\) and consider \\(0\\to\\mathbb Z\\xrightarrow{4}\\mathbb Z\\to\\mathbb Z/4\\to0\\). What is the image of the connecting map \\(S_1F(\\mathbb Z/4)\\to F(\\mathbb Z)\\)?",
      "Exactness identifies the image with the kernel of multiplication by 4 modulo 8, namely the even residues.",
      "The zero subgroup",
      "The set of odd residues",
      "The subgroup generated by 2",
      "The subgroup generated by 4"
    ]
  },
  "ha11.cartan.ch03.q08": {
    "source": [
      "\\(F(A)=A/16A\\)이고 \\(f:\\mathbb Z/8\\to\\mathbb Z/32\\)는 1을 12로 보낸다. \\(S_1F(f)\\)의 상의 원소 수는? 답은 정수로 입력하라.",
      "자유 표시의 중간 올림은 12배, 핵 쪽 올림은 3배이다. 16을 법으로 8배의 핵은 짝수 잉여류이고 3배는 그 위에서 전단사이므로 상은 8개이다."
    ],
    "en": [
      "Let \\(F(A)=A/16A\\) and let \\(f:\\mathbb Z/8\\to\\mathbb Z/32\\) send 1 to 12. How many elements are in the image of \\(S_1F(f)\\)? Enter an integer.",
      "The lift on free generators is multiplication by 12 and the relation lift is multiplication by 3. The kernel of multiplication by 8 modulo 16 consists of even residues; multiplication by 3 is bijective there, giving eight elements."
    ]
  },
  "ha11.cartan.ch03.q09": {
    "source": [
      "\\(F(A)=\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/6,A^{\\oplus2})\\)라 하자. 첫 오른쪽 위성 함자 \\(S^1F(\\mathbb Z/15\\oplus\\mathbb Q/\\mathbb Z\\oplus\\mathbb Z/8)\\)의 위수는? 답은 정수로 입력하라.",
      "유한 직합은 정확하며 이 Hom 함자와 교환하므로 \\(S^1F(A)\\cong(A/6A)^{\\oplus2}\\)이다. \\(\\mathbb Q/\\mathbb Z\\) 위의 6배 사상은 전사이고 나머지 두 몫군의 위수는 3과 2이다. 따라서 전체 위수는 \\((3\\cdot2)^2=36\\)이다."
    ],
    "en": [
      "Let \\(F(A)=\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/6,A^{\\oplus2})\\). What is the order of the first right satellite \\(S^1F(\\mathbb Z/15\\oplus\\mathbb Q/\\mathbb Z\\oplus\\mathbb Z/8)\\)? Enter an integer.",
      "Finite direct sums are exact and commute with this Hom functor, so \\(S^1F(A)\\cong(A/6A)^{\\oplus2}\\). Multiplication by 6 is surjective on \\(\\mathbb Q/\\mathbb Z\\), and the other two quotient orders are 3 and 2. The resulting order is \\((3\\cdot2)^2=36\\)."
    ]
  }
});
