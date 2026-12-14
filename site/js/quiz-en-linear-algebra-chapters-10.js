// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la10.roman.ch03.q01": {
    "source": [
      "\\(f:\\mathbb Z^2\\to\\mathbb Z\\), \\(f(a,b)=6a+9b\\)일 때 상은?",
      "최대공약수가 3이고 \\(9-6=3\\)이다.",
      "0",
      "\\(6\\mathbb Z\\)",
      "\\(3\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "What is the image of \\(f:\\mathbb Z^2\\to\\mathbb Z\\), \\(f(a,b)=6a+9b\\)?",
      "The gcd is 3, and \\(9-6=3\\).",
      "0",
      "\\(6\\mathbb Z\\)",
      "\\(3\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "la10.roman.ch03.q02": {
    "source": [
      "\\(U,W\\)가 같은 벡터공간의 부분공간일 때 \\((U+W)/W\\)와 자연스럽게 동형인 공간은?",
      "\\(u\\mapsto u+W\\)는 전사이고 핵은 \\(U\\cap W\\)이다.",
      "\\(W/(U\\cap W)\\)",
      "\\(U/(U\\cap W)\\)",
      "\\(U\\cap W\\)",
      "\\(U+W\\)"
    ],
    "en": [
      "Let \\(U,W\\) be subspaces of the same vector space. Which space is naturally isomorphic to \\((U+W)/W\\)?",
      "The map \\(u\\mapsto u+W\\) is surjective with kernel \\(U\\cap W\\).",
      "\\(W/(U\\cap W)\\)",
      "\\(U/(U\\cap W)\\)",
      "\\(U\\cap W\\)",
      "\\(U+W\\)"
    ]
  },
  "la10.roman.ch03.q03": {
    "source": [
      "\\(M=\\mathbb Z/24\\mathbb Z\\), \\(N=\\langle 8\\rangle\\), \\(P=\\langle 4\\rangle\\)일 때 \\((M/N)/(P/N)\\)의 동형 유형은?",
      "제3동형정리에 의해 \\(M/P\\)이며 4차 순환군이다.",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "en": [
      "For \\(M=\\mathbb Z/24\\mathbb Z\\), \\(N=\\langle 8\\rangle\\), \\(P=\\langle 4\\rangle\\), what is the isomorphism type of \\((M/N)/(P/N)\\)?",
      "By the third isomorphism theorem it is \\(M/P\\), cyclic of order 4.",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "la10.roman.ch03.q04": {
    "source": [
      "선형사상 \\(T:\\mathbb R^9\\to\\mathbb R^7\\)의 핵 차원이 4이다. 여핵의 차원은? 답은 정수로 입력하라.",
      "상의 차원은 \\(9-4=5\\), 여핵 차원은 \\(7-5=2\\)이다."
    ],
    "en": [
      "A linear map \\(T:\\mathbb R^9\\to\\mathbb R^7\\) has kernel dimension 4. What is the cokernel dimension? Enter an integer.",
      "The image has dimension \\(9-4=5\\), so the cokernel has dimension \\(7-5=2\\)."
    ]
  },
  "la10.roman.ch03.q05": {
    "source": [
      "가군 준동형 \\(f:M\\to N\\)에서 \\(M/\\ker f\\cong N\\)이 항상 성립한다.",
      "영사상 \\(\\mathbb Z\\to\\mathbb Z\\)의 몫은 0이다. 동형정리는 상과의 동형만 보장한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every module homomorphism \\(f:M\\to N\\), one has \\(M/\\ker f\\cong N\\).",
      "The zero map \\(\\mathbb Z\\to\\mathbb Z\\) has zero quotient. The theorem guarantees an isomorphism with the image only.",
      "True",
      "False"
    ]
  },
  "la10.roman.ch03.q06": {
    "source": [
      "\\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\), \\(H=\\langle(2,3)\\rangle\\)일 때 \\(M/H\\)의 유형은?",
      "관계행렬의 원소 최대공약수는 1이고 2차 소행렬식의 최대공약수는 \\(\\gcd(216,36,36)=36\\)이다. Smith 표준형은 \\((1,36)\\)이다.",
      "\\(\\mathbb Z/6\\oplus\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\oplus\\mathbb Z/3\\)",
      "\\(\\mathbb Z/18\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z/36\\)"
    ],
    "en": [
      "Let \\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\) and \\(H=\\langle(2,3)\\rangle\\). What is the type of \\(M/H\\)?",
      "The relation matrix has entry gcd 1 and maximal-minor gcd \\(\\gcd(216,36,36)=36\\). Its Smith form is \\((1,36)\\).",
      "\\(\\mathbb Z/6\\oplus\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\oplus\\mathbb Z/3\\)",
      "\\(\\mathbb Z/18\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z/36\\)"
    ]
  },
  "la10.roman.ch03.q07": {
    "source": [
      "\\(f:M\\to N\\), \\(A\\le M\\), \\(B\\le N\\), \\(f(A)\\subseteq B\\)이다. 유도사상 \\(M/A\\to N/B\\)가 단사일 필요충분조건은?",
      "유도사상의 핵은 \\(f^{-1}(B)/A\\)이다. 예를 들어 항등사상에서 \\(A=0,B=N\\ne0\\)이면 원래 사상이 단사여도 실패한다.",
      "\\(f\\)가 단사",
      "\\(f(A)=B\\)",
      "\\(f^{-1}(B)=A\\)",
      "\\(f(M)+B=N\\)"
    ],
    "en": [
      "Let \\(f:M\\to N\\), \\(A\\le M\\), \\(B\\le N\\), and \\(f(A)\\subseteq B\\). When is the induced map \\(M/A\\to N/B\\) injective?",
      "The induced kernel is \\(f^{-1}(B)/A\\). For example, the identity with \\(A=0,B=N\\ne0\\) fails despite being injective.",
      "\\(f\\) is injective",
      "\\(f(A)=B\\)",
      "\\(f^{-1}(B)=A\\)",
      "\\(f(M)+B=N\\)"
    ]
  },
  "la10.roman.ch03.q08": {
    "source": [
      "\\(M=\\mathbb Z^2\\), \\(U=\\langle(4,0),(1,3)\\rangle\\), \\(W=\\langle(2,0),(0,6)\\rangle\\)이다. \\([M:U\\cap W]\\)는? 답은 정수로 입력하라.",
      "두 격자의 지수는 각각 12이다. 합은 \\((2,0),(1,3)\\)으로 생성되어 지수 6이다. 제2동형정리로 교집합 지수는 \\(12\\cdot12/6=24\\)이다."
    ],
    "en": [
      "Let \\(M=\\mathbb Z^2\\), \\(U=\\langle(4,0),(1,3)\\rangle\\), \\(W=\\langle(2,0),(0,6)\\rangle\\). Find \\([M:U\\cap W]\\). Enter an integer.",
      "Both lattices have index 12. Their sum is generated by \\((2,0),(1,3)\\), of index 6. The second isomorphism theorem gives intersection index \\(12\\cdot12/6=24\\)."
    ]
  },
  "la10.roman.ch03.q09": {
    "source": [
      "\\(V=\\mathbb F_2^5\\)에서 고정된 2차원 부분공간 \\(U\\)를 포함하는 4차원 부분공간의 개수는? 답은 정수로 입력하라.",
      "대응정리로 \\(V/U\\)의 2차원 부분공간과 일대일 대응한다. 이는 3차원 공간의 영이 아닌 선형함수의 핵이며, 스칼라 중복이 없어 \\(2^3-1=7\\)개이다."
    ],
    "en": [
      "How many 4-dimensional subspaces of \\(V=\\mathbb F_2^5\\) contain a fixed 2-dimensional subspace \\(U\\)? Enter an integer.",
      "By correspondence these are 2-dimensional subspaces of \\(V/U\\). Each is the kernel of a unique nonzero functional on this 3-dimensional space, giving \\(2^3-1=7\\)."
    ]
  },
  "la10.roman.ch04.q01": {
    "source": [
      "\\(R=\\mathbb Z/6\\mathbb Z\\)라 하자. 정수 가군 \\(M=\\mathbb Z/9\\mathbb Z\\)의 표준 정수 작용이 \\(R\\)-가군 작용으로 내려가도록 하는 \\(M\\)의 가장 큰 몫은?",
      "작용이 내려가려면 \\(6\\)이 몫 전체를 소멸시켜야 한다. 따라서 부분가군 \\(6M=3M\\)을 죽여야 하며, 가장 큰 몫은 \\(M/6M\\cong\\mathbb Z/3\\mathbb Z\\)이다.",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "en": [
      "Let \\(R=\\mathbb Z/6\\mathbb Z\\) and \\(M=\\mathbb Z/9\\mathbb Z\\) as an integer module. What is the largest quotient of \\(M\\) on which the usual integer action descends to an \\(R\\)-module action?",
      "The integer \\(6\\) must annihilate the quotient. Thus one must kill \\(6M=3M\\), and the largest admissible quotient is \\(M/6M\\cong\\mathbb Z/3\\mathbb Z\\).",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(0\\)"
    ]
  },
  "la10.roman.ch04.q02": {
    "source": [
      "\\(R=k[x]\\)에서 \\(M=R/(x^3)\\)이다. \\(M\\)의 부분가군은 총 몇 개인가?",
      "\\((x^3)\\)을 포함하는 아이디얼은 \\((1),(x),(x^2),(x^3)\\)뿐이다.",
      "2",
      "3",
      "4",
      "무한히 많다"
    ],
    "en": [
      "Let \\(R=k[x]\\) for a field \\(k\\) and \\(M=R/(x^3)\\). How many submodules does \\(M\\) have?",
      "The only ideals containing \\((x^3)\\) are \\((1),(x),(x^2),(x^3)\\).",
      "2",
      "3",
      "4",
      "Infinitely many"
    ]
  },
  "la10.roman.ch04.q03": {
    "source": [
      "\\(R=\\mathbb Z/6\\mathbb Z\\) 위에서 \\(R/(2)\\)가 자유가군이 아닌 이유는?",
      "영이 아닌 원소 2가 가군 전체를 소멸시킨다. 영이 아닌 자유가군의 소멸자는 0이다.",
      "소멸자가 0이 아니다",
      "유한 생성이 아니다",
      "덧셈 역원이 없다",
      "부분가군이 없다"
    ],
    "en": [
      "Why is \\(R/(2)\\) not free over \\(R=\\mathbb Z/6\\mathbb Z\\)?",
      "The nonzero element 2 annihilates the entire module. A nonzero free module has zero annihilator.",
      "Its annihilator is nonzero",
      "It is not finitely generated",
      "It has no additive inverses",
      "It has no submodules"
    ]
  },
  "la10.roman.ch04.q04": {
    "source": [
      "\\(M=\\mathbb Z/8\\oplus\\mathbb Z/12\\oplus\\mathbb Z/15\\)에서 \\(6m=0\\)인 원소의 수는? 답은 정수로 입력하라.",
      "각 성분의 해 수는 최대공약수이므로 \\(2\\cdot6\\cdot3=36\\)이다."
    ],
    "en": [
      "In \\(M=\\mathbb Z/8\\oplus\\mathbb Z/12\\oplus\\mathbb Z/15\\), how many elements satisfy \\(6m=0\\)? Enter an integer.",
      "Each component contributes the corresponding gcd, giving \\(2\\cdot6\\cdot3=36\\)."
    ]
  },
  "la10.roman.ch04.q05": {
    "source": [
      "정역 위의 유한 생성 비틀림 없는 가군은 모두 자유 가군이다.",
      "\\(R=\\mathbb Z[\\sqrt{-5}]\\)에서 이상 \\(I=(2,1+\\sqrt{-5})\\)는 비틀림이 없고 랭크가 \\(1\\)이다. 자유라면 주이상이어야 한다. 그러나 지수가 \\(2\\)이므로 생성원 \\(a+b\\sqrt{-5}\\)의 노름이 \\(a^2+5b^2=2\\)여야 하는데 정수해가 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every finitely generated torsion-free module over an integral domain is free.",
      "For \\(R=\\mathbb Z[\\sqrt{-5}]\\), the ideal \\(I=(2,1+\\sqrt{-5})\\) is torsion-free and has rank one. If it were free, it would be principal. Its index is \\(2\\), but a generator \\(a+b\\sqrt{-5}\\) would have norm \\(a^2+5b^2=2\\), which has no integer solutions.",
      "True",
      "False"
    ]
  },
  "la10.roman.ch04.q06": {
    "source": [
      "\\(R=k[x,y]\\)에서 아이디얼 \\(I=(x,y)\\)에 대한 설명 중 옳은 것은?",
      "분수체로 스칼라를 확장하면 차원이 1이므로 자유라면 계수 1이어야 한다. 그러나 생성원 하나는 x와 y를 모두 나누어야 하므로 단원이어야 하고, I는 진아이디얼이다.",
      "자유 계수 2이다",
      "꼬임이 없지만 자유가 아니다",
      "꼬임 가군이다",
      "순환가군이다"
    ],
    "en": [
      "Which statement about the ideal \\(I=(x,y)\\) in \\(R=k[x,y]\\) is correct?",
      "Extension to the fraction field gives dimension 1, so freeness would force rank 1. A single generator would divide both x and y and hence be a unit, contradicting properness.",
      "Free of rank 2",
      "Torsion-free but not free",
      "A torsion module",
      "Cyclic"
    ]
  },
  "la10.roman.ch04.q07": {
    "source": [
      "\\(R=k[t]\\)에서 \\(M=R/(t^2)\\), \\(N=R/(t)\\oplus R/(t)\\)이다. 두 가군을 구별하는 불변량은?",
      "두 공간의 k-차원은 2이고 원소 t의 작용은 둘 다 멱영이다. 그러나 \\(tM\\ne0\\), \\(tN=0\\)이다.",
      "k-차원",
      "유한 생성 여부",
      "t 작용의 멱영 여부",
      "가군 전체의 소멸자"
    ],
    "en": [
      "Over \\(R=k[t]\\), let \\(M=R/(t^2)\\) and \\(N=R/(t)\\oplus R/(t)\\). Which invariant distinguishes them?",
      "Both have k-dimension 2 and nilpotent t-action, but \\(tM\\ne0\\) whereas \\(tN=0\\).",
      "Dimension over k",
      "Finite generation",
      "Nilpotence of t-action",
      "Annihilator of the whole module"
    ]
  },
  "la10.roman.ch04.q08": {
    "source": [
      "\\(R=k[t]\\), \\(M=R/(t^4)\\oplus R/(t^2)\\)이다. \\(\\dim_k(\\ker(t^2:M\\to M)\\cap tM)\\)을 구하라. 답은 정수로 입력하라.",
      "첫 성분에서는 \\(t^2,t^3\\), 둘째에서는 t가 기저이다. 따라서 \\(2+1=3\\)이다."
    ],
    "en": [
      "Let \\(R=k[t]\\), \\(M=R/(t^4)\\oplus R/(t^2)\\). Find \\(\\dim_k(\\ker(t^2:M\\to M)\\cap tM)\\). Enter an integer.",
      "The first component has basis \\(t^2,t^3\\), and the second has basis t, giving \\(2+1=3\\)."
    ]
  },
  "la10.roman.ch04.q09": {
    "source": [
      "\\(R=\\mathbb Z/12\\mathbb Z\\), \\(M=R/(4)\\oplus R/(6)\\)이다. \\(R\\)-선형 자기준동형의 총 개수는? 답은 정수로 입력하라.",
      "각 성분 사이의 준동형 수는 생성원의 가능한 상의 수이다. 네 블록의 수는 \\(4,2,2,6\\)이므로 곱은 96이다."
    ],
    "en": [
      "Let \\(R=\\mathbb Z/12\\mathbb Z\\), \\(M=R/(4)\\oplus R/(6)\\). How many R-linear endomorphisms does M have? Enter an integer.",
      "Each block map is determined by the possible image of its generator. The four block counts are \\(4,2,2,6\\), whose product is 96."
    ]
  }
});
