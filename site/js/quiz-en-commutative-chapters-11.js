// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca11.eisenbud.ch18.q01": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[[x,y]]/(x^2,xy)\\)이다. \\(R\\)의 깊이는?",
      "영이 아닌 \\(x\\)의 잉여류가 극대 아이디얼 전체에 의해 소멸하므로 깊이는 0이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "Let \\(R=k[[x,y]]/(x^2,xy)\\) over a field \\(k\\). What is its depth?",
      "The nonzero class of \\(x\\) is annihilated by the maximal ideal, so the depth is zero.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "ca11.eisenbud.ch18.q02": {
    "source": [
      "\\(R=k[[x,y,z]]/(xy)\\)에서 다음 중 비영인자(regular element)는?",
      "연관 소아이디얼은 \\((x),(y)\\)이고 \\(x+y\\)는 어느 쪽에도 속하지 않는다.",
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(xy\\)"
    ],
    "en": [
      "Which element is a nonzerodivisor in \\(R=k[[x,y,z]]/(xy)\\)?",
      "The associated primes are \\((x),(y)\\), and \\(x+y\\) belongs to neither.",
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(xy\\)"
    ]
  },
  "ca11.eisenbud.ch18.q03": {
    "source": [
      "\\(S=k[[a,b,c,d]]\\), \\(M=S/(a^2,b^3)\\)일 때 \\(\\operatorname{depth}_S M\\)을 구하라. 답은 정수로 입력하라.",
      "두 거듭제곱은 정칙열이므로 몫은 차원 \\(4-2=2\\)인 Cohen–Macaulay 환이다."
    ],
    "en": [
      "Find \\(\\operatorname{depth}_S M\\) for \\(S=k[[a,b,c,d]]\\) and \\(M=S/(a^2,b^3)\\). Enter an integer.",
      "The two powers form a regular sequence, so the quotient is Cohen–Macaulay of dimension \\(4-2=2\\)."
    ]
  },
  "ca11.eisenbud.ch18.q04": {
    "source": [
      "\\(S=k[[x,y,z]]\\), \\(M=S/(x,y)\\oplus S/(z)\\)이다. 옳은 것은?",
      "직합의 깊이는 최소값 1, 차원은 최대값 2이므로 CM이 아니다.",
      "깊이 2, CM",
      "깊이 1, CM 아님",
      "깊이 0",
      "차원 1"
    ],
    "en": [
      "Let \\(S=k[[x,y,z]]\\) and \\(M=S/(x,y)\\oplus S/(z)\\). Which statement is correct?",
      "The direct sum has depth equal to the minimum, 1, and dimension equal to the maximum, 2; it is not CM.",
      "Depth 2, CM",
      "Depth 1, not CM",
      "Depth 0",
      "Dimension 1"
    ]
  },
  "ca11.eisenbud.ch18.q05": {
    "source": [
      "\\(R=k[[t^2,t^3]]\\)에서 \\(t^2\\)는 매개변수이자 비영인자이다.",
      "이 환은 1차원 국소 정역이며 \\(R/(t^2)\\)는 유한 길이이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In \\(R=k[[t^2,t^3]]\\), \\(t^2\\) is both a parameter and a nonzerodivisor.",
      "This is a one-dimensional local domain and \\(R/(t^2)\\) has finite length.",
      "True",
      "False"
    ]
  },
  "ca11.eisenbud.ch18.q06": {
    "source": [
      "\\(R=k[[x,y,z]]/(xy)\\), \\(I=(x,z)\\)일 때 \\(\\operatorname{grade}(I,R)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(z\\)는 비영인자이다. \\(I\\)는 높이 1인 소아이디얼이며 그곳에서 국소화하면 깊이는 차원 1 이하이다. 따라서 grade는 1이다."
    ],
    "en": [
      "Find \\(\\operatorname{grade}(I,R)\\) for \\(R=k[[x,y,z]]/(xy)\\) and \\(I=(x,z)\\). Enter an integer.",
      "The element \\(z\\) is regular. The prime \\(I\\) has height one, and localization there bounds the grade by dimension one. Hence the grade is one."
    ]
  },
  "ca11.eisenbud.ch18.q07": {
    "source": [
      "\\(S=k[[x,y,z,w]]\\)에서 \\(I=(x,y)\\cap(z,w)\\)라 하자. \\(S/I\\)의 차원과 깊이에 관한 설명으로 옳은 것은?",
      "두 최소 소아이디얼의 몫 차원이 모두 2이다. 교집합에 대한 완전열 \\(0\\to S/I\\to S/(x,y)\\oplus S/(z,w)\\to k\\to0\\)에서 가운데 항의 깊이는 2, 끝 항의 깊이는 0이므로 깊이 보조정리에 의해 \\(\\operatorname{depth}(S/I)=1\\)이다.",
      "차원 1, 깊이 1",
      "차원 2, 깊이 2",
      "차원 2, 깊이 1",
      "차원 2, 깊이 0"
    ],
    "en": [
      "Let \\(S=k[[x,y,z,w]]\\) and \\(I=(x,y)\\cap(z,w)\\). Which description of the dimension and depth of \\(S/I\\) is correct?",
      "Both minimal primes have quotient dimension 2. In the intersection exact sequence \\(0\\to S/I\\to S/(x,y)\\oplus S/(z,w)\\to k\\to0\\), the middle term has depth 2 and the last term depth 0, so the depth lemma gives \\(\\operatorname{depth}(S/I)=1\\).",
      "Dimension 1, depth 1",
      "Dimension 2, depth 2",
      "Dimension 2, depth 1",
      "Dimension 2, depth 0"
    ]
  },
  "ca11.eisenbud.ch18.q08": {
    "source": [
      "\\(S=k[[x,y,z,w]]\\) 위의 0이 아닌 유한 가군 \\(M\\)의 최소 자유분해 길이는 3이다. 최소 자유 덮개 \\(F_0\\to M\\)의 핵인 첫 번째 관계 가군 \\(\\Omega^1M\\)의 깊이 \\(\\operatorname{depth}_S\\Omega^1M\\)을 정수로 구하라.",
      "\\(M\\)의 최소 자유분해를 한 단계에서 자르면 첫 관계 가군에 대한 길이 2의 최소 자유분해가 된다. 따라서 Auslander–Buchsbaum 공식에 의해 깊이는 \\(4-2=2\\)이다."
    ],
    "en": [
      "A nonzero finite module \\(M\\) over \\(S=k[[x,y,z,w]]\\) has a minimal free resolution of length 3. Find the depth \\(\\operatorname{depth}_S\\Omega^1M\\) of its first syzygy \\(\\Omega^1M=\\ker(F_0\\to M)\\), where \\(F_0\\to M\\) is the minimal free cover. Enter an integer.",
      "Truncating the minimal free resolution of \\(M\\) gives a minimal free resolution of length 2 for its first syzygy. Auslander–Buchsbaum therefore gives depth \\(4-2=2\\)."
    ]
  },
  "ca11.eisenbud.ch18.q09": {
    "source": [
      "\\(S=k[[x,y,z]]\\), \\(I=(x,y)\\cap(z)\\)이다. \\(S/I\\)가 CM이 아닌 이유는?",
      "최소 소아이디얼 \\((x,y),(z)\\)의 몫 차원이 각각 1,2이다. 완비 정칙 국소환의 CM 몫은 등차원이어야 한다.",
      "영이 아닌 멱영원이 있어서",
      "정역이 아니어서",
      "최소 소아이디얼들의 몫 차원이 달라서",
      "극대 아이디얼이 세 원소로 생성되어서"
    ],
    "en": [
      "Let \\(S=k[[x,y,z]]\\) and \\(I=(x,y)\\cap(z)\\). Why is \\(S/I\\) not CM?",
      "The minimal primes \\((x,y),(z)\\) give quotient dimensions one and two. A CM quotient of a complete regular local ring must be equidimensional.",
      "It has a nonzero nilpotent",
      "It is not a domain",
      "Its minimal primes have different quotient dimensions",
      "Its maximal ideal has three generators"
    ]
  },
  "ca11.eisenbud.ch20.q01": {
    "source": [
      "\\(R=k[[x,y]]\\)에서 \\(M\\)은 행렬 \\(A=\\begin{pmatrix}x&y&0\\\\0&x&y\\end{pmatrix}\\)의 여핵이다. \\(\\operatorname{Fitt}_0(M)\\)은?",
      "두 행을 모두 사용하는 소행렬식은 \\(x^2,xy,y^2\\)이다.",
      "\\((x,y)\\)",
      "\\((x^2,xy,y^2)\\)",
      "\\((xy)\\)",
      "\\(R\\)"
    ],
    "en": [
      "Over \\(R=k[[x,y]]\\), let \\(M\\) be the cokernel of \\(A=\\begin{pmatrix}x&y&0\\\\0&x&y\\end{pmatrix}\\). Find \\(\\operatorname{Fitt}_0(M)\\).",
      "The maximal minors are \\(x^2,xy,y^2\\).",
      "\\((x,y)\\)",
      "\\((x^2,xy,y^2)\\)",
      "\\((xy)\\)",
      "\\(R\\)"
    ]
  },
  "ca11.eisenbud.ch20.q02": {
    "source": [
      "\\(R=k[[t]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}t^2&t\\\\0&t^4\\end{pmatrix}\\)이다. \\(M\\)의 길이는? 답은 정수로 입력하라.",
      "DVR에서 비영 행렬식의 값매김은 여핵의 길이이다. 행렬식은 \\(t^6\\)이다."
    ],
    "en": [
      "Let \\(R=k[[t]]\\) and \\(M=\\operatorname{coker}\\begin{pmatrix}t^2&t\\\\0&t^4\\end{pmatrix}\\). Find the length of \\(M\\). Enter an integer.",
      "Over a DVR the valuation of the nonzero determinant equals the cokernel length. The determinant is \\(t^6\\)."
    ]
  },
  "ca11.eisenbud.ch20.q03": {
    "source": [
      "\\(R=k[[x,y]]\\)에서 \\(A=\\begin{pmatrix}1&x\\\\y&xy\\end{pmatrix}\\)의 여핵은?",
      "둘째 열은 첫째 열의 \\(x\\)배이며 첫째 열은 단위 성분을 가진다. 따라서 여핵은 자유 계수 1이다.",
      "\\(R\\)",
      "\\(R/(x)\\)",
      "\\(R/(y)\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the cokernel of \\(A=\\begin{pmatrix}1&x\\\\y&xy\\end{pmatrix}\\) over \\(R=k[[x,y]]\\)?",
      "The second column is \\(x\\) times the first, which has a unit entry. Thus the cokernel is free of rank one.",
      "\\(R\\)",
      "\\(R/(x)\\)",
      "\\(R/(y)\\)",
      "\\(0\\)"
    ]
  },
  "ca11.eisenbud.ch20.q04": {
    "source": [
      "\\(R=k[[x]]\\)에서 \\(R\\xrightarrow{x}R\\to R/(x)\\to0\\)은 최소 자유분해이다.",
      "\\(x\\)의 곱셈은 단사이고 상은 \\((x)\\)이며 행렬 성분이 극대 아이디얼에 속한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Over \\(R=k[[x]]\\), the sequence \\(R\\xrightarrow{x}R\\to R/(x)\\to0\\) is a minimal free resolution.",
      "Multiplication by \\(x\\) is injective with image \\((x)\\), and its matrix entry lies in the maximal ideal.",
      "True",
      "False"
    ]
  },
  "ca11.eisenbud.ch20.q05": {
    "source": [
      "\\(R=k[[x,y]]\\)에서 \\(M=\\operatorname{coker}\\begin{pmatrix}x&0\\\\0&y\\end{pmatrix}\\)이다. \\(M_{(x)}\\)의 최소 생성원 수는?",
      "국소화하면 \\(y\\)가 단위가 되어 둘째 성분이 사라지고 첫째 성분은 잉여체가 된다.",
      "0",
      "2",
      "1",
      "3"
    ],
    "en": [
      "Let \\(M=\\operatorname{coker}\\begin{pmatrix}x&0\\\\0&y\\end{pmatrix}\\) over \\(R=k[[x,y]]\\). What is the minimal number of generators of \\(M_{(x)}\\)?",
      "Localization makes \\(y\\) a unit, eliminating the second summand and leaving the residue field in the first.",
      "0",
      "2",
      "1",
      "3"
    ]
  },
  "ca11.eisenbud.ch20.q06": {
    "source": [
      "\\(R=k[[x,y]]\\)에서 \\(M=R/(x^2,xy,y^2)\\)이다. 표시 행렬 \\(A=(x^2\\;xy\\;y^2)\\)의 관계 행렬로 \\(B=\\begin{pmatrix}-y&0\\\\x&-y\\\\0&x\\end{pmatrix}\\)를 사용한다. 최소 자유분해의 전체 Betti 수의 합은? 답은 정수로 입력하라.",
      "\\(x^2a+xyb+y^2c=0\\)이면 \\(x\\mid c\\), \\(y\\mid a\\)이고 대입하면 관계는 \\(B\\)의 열로 생성된다. \\(B\\)는 단사이고 모든 성분이 극대 아이디얼에 속하므로 Betti 수는 \\(1,3,2\\)이다. 합은 6이다."
    ],
    "en": [
      "Over \\(R=k[[x,y]]\\), let \\(M=R/(x^2,xy,y^2)\\). Use the presentation row \\(A=(x^2\\;xy\\;y^2)\\) and relation matrix \\(B=\\begin{pmatrix}-y&0\\\\x&-y\\\\0&x\\end{pmatrix}\\). Find the sum of all Betti numbers in a minimal free resolution. Enter an integer.",
      "If \\(x^2a+xyb+y^2c=0\\), then \\(x\\mid c\\) and \\(y\\mid a\\); substitution expresses the relation in the columns of \\(B\\). The map \\(B\\) is injective and all entries lie in the maximal ideal. The Betti numbers are \\(1,3,2\\), summing to six."
    ]
  },
  "ca11.eisenbud.ch20.q07": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}x&y\\\\0&0\\end{pmatrix}\\)이다. \\(\\operatorname{Fitt}_0(M)\\)과 \\(\\operatorname{Fitt}_1(M)\\)은 순서대로 무엇인가?",
      "2차 소행렬식은 0이고 1차 소행렬식은 \\(x,y\\)를 생성한다. 자유 성분이 있어도 두 번째 Fitting 아이디얼은 비자명하다.",
      "\\((x,y),R\\)",
      "\\(0,R\\)",
      "\\((x,y),0\\)",
      "\\(0,(x,y)\\)"
    ],
    "en": [
      "Let \\(M=\\operatorname{coker}\\begin{pmatrix}x&y\\\\0&0\\end{pmatrix}\\) over \\(R=k[[x,y]]\\). What are \\(\\operatorname{Fitt}_0(M)\\) and \\(\\operatorname{Fitt}_1(M)\\), respectively?",
      "The determinant vanishes, while the entries generate \\((x,y)\\). The free summand does not force the second Fitting ideal to vanish.",
      "\\((x,y),R\\)",
      "\\(0,R\\)",
      "\\((x,y),0\\)",
      "\\(0,(x,y)\\)"
    ]
  },
  "ca11.eisenbud.ch20.q08": {
    "source": [
      "\\(R=k[[t]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}t^3&t^2&0\\\\0&t^5&t^4\\end{pmatrix}\\)이다. Smith 표준형에서 더 큰 지수의 순환 성분 \\(R/(t^b)\\)의 \\(b\\)는? 답은 정수로 입력하라.",
      "성분들의 최소 값매김은 2이고 최대 소행렬식들의 값매김은 8,7,6이다. 따라서 두 지수의 합은 6이고 큰 지수는 \\(6-2=4\\)이다."
    ],
    "en": [
      "Let \\(M=\\operatorname{coker}\\begin{pmatrix}t^3&t^2&0\\\\0&t^5&t^4\\end{pmatrix}\\) over \\(R=k[[t]]\\). In Smith normal form, find the larger exponent \\(b\\) in the cyclic summand \\(R/(t^b)\\). Enter an integer.",
      "The minimum entry valuation is two; the maximal minors have valuations eight, seven and six. The exponents sum to six, so the larger is \\(6-2=4\\)."
    ]
  },
  "ca11.eisenbud.ch20.q09": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}x&0\\\\y&x\\\\0&y\\end{pmatrix}\\)이다. \\(M\\)의 사영 차원과 계수(rank)는?",
      "비영 2차 소행렬식 \\(x^2\\) 때문에 분수체 위에서 열 계수는 2이고 원래 사상도 단사이다. 성분이 극대 아이디얼에 있으므로 길이 1의 분해는 최소이며 여핵 계수는 \\(3-2=1\\)이다.",
      "0, 1",
      "1, 1",
      "2, 1",
      "1, 2"
    ],
    "en": [
      "Let \\(M=\\operatorname{coker}\\begin{pmatrix}x&0\\\\y&x\\\\0&y\\end{pmatrix}\\) over \\(R=k[[x,y]]\\). What are its projective dimension and rank?",
      "The nonzero minor \\(x^2\\) gives column rank two over the fraction field and injectivity over the domain. All entries lie in the maximal ideal, so the length-one resolution is minimal and the cokernel has rank \\(3-2=1\\).",
      "0, 1",
      "1, 1",
      "2, 1",
      "1, 2"
    ]
  }
});
