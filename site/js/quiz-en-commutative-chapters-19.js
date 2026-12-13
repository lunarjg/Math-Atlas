// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca19.altman.ch13.q01": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x)\\)이다. 지지집합은?",
      "소 아이디얼에서 국소화한 몫이 영이 아닐 조건은 \\(x\\in\\mathfrak p\\)이다.",
      "\\(V(y)\\)",
      "\\(V(x)\\)",
      "\\(D(x)\\)",
      "\\(\\operatorname{Spec}R\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(M=R/(x)\\). What is its support?",
      "The localized quotient is nonzero exactly when \\(x\\in\\mathfrak p\\).",
      "\\(V(y)\\)",
      "\\(V(x)\\)",
      "\\(D(x)\\)",
      "\\(\\operatorname{Spec}R\\)"
    ]
  },
  "ca19.altman.ch13.q02": {
    "source": [
      "\\(\\mathbb Z/12\\mathbb Z\\)를 \\((3)\\)에서 국소화하면?",
      "\\(4\\)가 가역이므로 몫의 관계는 \\(3=0\\)으로 줄어든다.",
      "\\(0\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/12\\mathbb Z\\)"
    ],
    "en": [
      "What is the localization of \\(\\mathbb Z/12\\mathbb Z\\) at \\((3)\\)?",
      "Since \\(4\\) becomes a unit, the quotient relation reduces to \\(3=0\\).",
      "\\(0\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/12\\mathbb Z\\)"
    ]
  },
  "ca19.altman.ch13.q03": {
    "source": [
      "\\(\\mathbb Z/180\\mathbb Z\\)의 지지집합에 속하는 소 아이디얼의 개수는? 답은 정수로 입력하라.",
      "\\(180=2^2 3^2 5\\)이므로 세 소 아이디얼이 해당한다."
    ],
    "en": [
      "How many prime ideals belong to the support of \\(\\mathbb Z/180\\mathbb Z\\)? Enter an integer.",
      "As \\(180=2^2 3^2 5\\), exactly three prime ideals occur."
    ]
  },
  "ca19.altman.ch13.q04": {
    "source": [
      "\\(R=k[x]\\), \\(M=R/(x)\\oplus R/(x-1)\\)이다. 소멸자 아이디얼은?",
      "직합의 소멸자는 두 소멸자의 교집합이며 서로 소이므로 곱과 같다.",
      "\\((x(x-1))\\)",
      "\\((x)\\)",
      "\\((x-1)\\)",
      "\\(R\\)"
    ],
    "en": [
      "Let \\(R=k[x]\\) and \\(M=R/(x)\\oplus R/(x-1)\\). What is its annihilator?",
      "The annihilator of a direct sum is the intersection of the annihilators, which equals their product here because they are comaximal.",
      "\\((x(x-1))\\)",
      "\\((x)\\)",
      "\\((x-1)\\)",
      "\\(R\\)"
    ]
  },
  "ca19.altman.ch13.q05": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R^2\\oplus R/(x)\\)이다. 분수체 \\(K=k(x,y)\\) 위에서 \\(M\\otimes_R K\\)의 차원은? 답은 정수로 입력하라.",
      "분수체에서 \\(x\\)가 가역이므로 비틀림 성분은 사라지고 자유 성분만 남는다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(M=R^2\\oplus R/(x)\\). What is the dimension of \\(M\\otimes_R K\\) over the fraction field \\(K=k(x,y)\\)? Enter an integer.",
      "The torsion summand vanishes because \\(x\\) is invertible in the fraction field, leaving only the free summand."
    ]
  },
  "ca19.altman.ch13.q06": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x^2,xy(y-1))\\)라 하자. 부분가군 \\(xM\\)의 지지 집합은?",
      "\\(xM\\)의 생성원인 \\(x\\)의 소멸자는 \\((x^2,xy(y-1)):x=(x,y(y-1))\\)이다. 이를 포함하는 소 아이디얼은 \\((x,y),(x,y-1)\\) 두 개이다.",
      "\\(V(x)\\)",
      "\\(V(y(y-1))\\)",
      "\\(V(x,y)\\)",
      "\\(V(x,y)\\cup V(x,y-1)\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(M=R/(x^2,xy(y-1))\\). What is the support of the submodule \\(xM\\)?",
      "The generator \\(x\\) of \\(xM\\) has annihilator \\((x^2,xy(y-1)):x=(x,y(y-1))\\). The primes containing it are exactly \\((x,y),(x,y-1)\\).",
      "\\(V(x)\\)",
      "\\(V(y(y-1))\\)",
      "\\(V(x,y)\\)",
      "\\(V(x,y)\\cup V(x,y-1)\\)"
    ]
  },
  "ca19.altman.ch13.q07": {
    "source": [
      "소수 \\(p\\) 전체를 지표로 한 \\(\\mathbb Z\\)-가군 \\(P=\\prod_p\\mathbb Z/p\\mathbb Z\\)를 생각하자. 어느 진술이 옳은가?",
      "각 성분이 \\(1\\)인 원소를 소멸시키는 영 아닌 정수는 없다. 따라서 이 원소는 모든 소 아이디얼에서 국소화한 뒤에도 영이 아니며 \\(\\operatorname{Ann}P=0\\)이다.",
      "\\(P\\)는 꼬임 가군이다.",
      "\\(\\operatorname{Supp}P=\\operatorname{Spec}\\mathbb Z\\)이다.",
      "지지는 극대 아이디얼만 포함한다.",
      "\\(\\operatorname{Ann}P\\ne0\\)이다."
    ],
    "en": [
      "Let \\(P=\\prod_p\\mathbb Z/p\\mathbb Z\\) be the product over all primes, considered as a \\(\\mathbb Z\\)-module. Which statement is correct?",
      "The element whose coordinates are all \\(1\\) is not killed by any nonzero integer, so it survives after localization at every prime and \\(\\operatorname{Ann}P=0\\).",
      "\\(P\\) is a torsion module.",
      "\\(\\operatorname{Supp}P=\\operatorname{Spec}\\mathbb Z\\).",
      "The support contains only maximal ideals.",
      "\\(\\operatorname{Ann}P\\ne0\\)."
    ]
  },
  "ca19.altman.ch13.q08": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x^3,x^2y)\\oplus R/(x,y)\\)이다. \\(\\mathfrak p=(x)\\)에서 \\(M_{\\mathfrak p}\\)의 \\(R_{\\mathfrak p}\\)-길이는? 답은 정수로 입력하라.",
      "\\(y\\)가 가역이 되어 두 번째 성분은 사라지고 첫 번째는 \\(R_{\\mathfrak p}/(x^2)\\)가 된다. DVR의 균등화원 \\(x\\)에 의한 여과의 두 몫이 잉여체이다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(M=R/(x^3,x^2y)\\oplus R/(x,y)\\). What is the length of \\(M_{\\mathfrak p}\\) over \\(R_{\\mathfrak p}\\) at \\(\\mathfrak p=(x)\\)? Enter an integer.",
      "Inverting \\(y\\) kills the second summand and reduces the first to \\(R_{\\mathfrak p}/(x^2)\\). The filtration by the DVR uniformizer \\(x\\) has two residue-field factors."
    ]
  },
  "ca19.altman.ch13.q09": {
    "source": [
      "\\(\\mathbb Z\\)-가군 \\(\\mathbb Q/\\mathbb Z\\)의 지지집합은 그 소멸자 아이디얼의 영점집합과 같다.",
      "소멸자는 영이지만 모든 원소가 비틀림 원소이므로 \\((0)\\)에서의 국소화는 영이다. 따라서 등식이 성립하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "The support of the \\(\\mathbb Z\\)-module \\(\\mathbb Q/\\mathbb Z\\) equals the vanishing set of its annihilator.",
      "The annihilator is zero, but every element is torsion, so localization at \\((0)\\) is zero. Thus the equality fails.",
      "True",
      "False"
    ]
  },
  "ca19.altman.ch20.q01": {
    "source": [
      "표준 등급환 \\(S=k[x,y,z]\\)에서 \\(\\dim_k S_2\\)는?",
      "차수 2 단항식은 중복조합으로 \\(\\binom{4}{2}=6\\)개이다.",
      "3",
      "4",
      "6",
      "9"
    ],
    "en": [
      "In the standard graded ring \\(S=k[x,y,z]\\), what is \\(\\dim_k S_2\\)?",
      "There are \\(\\binom{4}{2}=6\\) monomials of degree two.",
      "3",
      "4",
      "6",
      "9"
    ]
  },
  "ca19.altman.ch20.q02": {
    "source": [
      "표준 등급환 \\(A=k[x,y]/(x^3,y^4)\\)에서 \\(\\dim_k A_4\\)는? 답은 정수로 입력하라.",
      "살아남는 차수 4 단항식은 \\(xy^3,x^2y^2\\)뿐이다."
    ],
    "en": [
      "For the standard graded ring \\(A=k[x,y]/(x^3,y^4)\\), what is \\(\\dim_k A_4\\)? Enter an integer.",
      "The only surviving degree-four monomials are \\(xy^3,x^2y^2\\)."
    ]
  },
  "ca19.altman.ch20.q03": {
    "source": [
      "\\(S=k[x,y]\\)의 등급 이동을 \\(S(-3)_n=S_{n-3}\\)으로 정의한다. Hilbert 급수는?",
      "등급 이동은 급수에 \\(t^3\\)을 곱하며 \\(H_S(t)=1/(1-t)^2\\)이다.",
      "\\(t^3/(1-t)^2\\)",
      "\\(1/(1-t)^3\\)",
      "\\(t^2/(1-t)^3\\)",
      "\\(1/(1-t)^2\\)"
    ],
    "en": [
      "Let \\(S=k[x,y]\\) and define the grading shift by \\(S(-3)_n=S_{n-3}\\). What is the Hilbert series of \\(S(-3)\\)?",
      "The grading shift multiplies the series by \\(t^3\\), and \\(H_S(t)=1/(1-t)^2\\).",
      "\\(t^3/(1-t)^2\\)",
      "\\(1/(1-t)^3\\)",
      "\\(t^2/(1-t)^3\\)",
      "\\(1/(1-t)^2\\)"
    ]
  },
  "ca19.altman.ch20.q04": {
    "source": [
      "차수 보존 짧은 완전열 \\(0\\to L\\to M\\to N\\to0\\)에서 \\(\\dim_k M_5=11\\), \\(\\dim_k N_5=7\\)이다. \\(\\dim_k L_5\\)는?",
      "차수별 완전성과 벡터공간 차원의 가법성으로 \\(11-7=4\\)이다.",
      "3",
      "4",
      "7",
      "18"
    ],
    "en": [
      "In a degree-preserving short exact sequence \\(0\\to L\\to M\\to N\\to0\\), suppose \\(\\dim_k M_5=11\\) and \\(\\dim_k N_5=7\\). What is \\(\\dim_k L_5\\)?",
      "Degreewise exactness and additivity of vector-space dimension give \\(11-7=4\\).",
      "3",
      "4",
      "7",
      "18"
    ]
  },
  "ca19.altman.ch20.q05": {
    "source": [
      "표준 등급환 \\(k[x,y,z]/(z)\\)의 차수 8 성분의 차원은? 답은 정수로 입력하라.",
      "두 변수 다항식환과 등급 동형이며 차수 8 단항식은 9개이다."
    ],
    "en": [
      "What is the dimension of the degree-eight component of the standard graded ring \\(k[x,y,z]/(z)\\)? Enter an integer.",
      "It is graded-isomorphic to a polynomial ring in two variables, with nine monomials of degree eight."
    ]
  },
  "ca19.altman.ch20.q06": {
    "source": [
      "\\(A=k[x,y]/(x^2,xy)\\)이다. \\(x\\)의 곱셈 \\(A(-1)\\to A\\)의 핵의 Hilbert 급수는?",
      "\\((0:_A x)=(x,y)\\)이고 차수 1에서 차원 2, 차수 2 이상에서 차원 1이다. 이동을 적용하면 \\(2t^2+t^3/(1-t)\\)이다.",
      "\\(0\\)",
      "\\(t/(1-t)\\)",
      "\\(2t+t^2/(1-t)\\)",
      "\\(2t^2+t^3/(1-t)\\)"
    ],
    "en": [
      "Let \\(A=k[x,y]/(x^2,xy)\\). What is the Hilbert series of the kernel of multiplication by \\(x\\), viewed as \\(A(-1)\\to A\\)?",
      "The annihilator \\((0:_A x)=(x,y)\\) has dimension two in degree one and dimension one in every higher degree. Shifting gives \\(2t^2+t^3/(1-t)\\).",
      "\\(0\\)",
      "\\(t/(1-t)\\)",
      "\\(2t+t^2/(1-t)\\)",
      "\\(2t^2+t^3/(1-t)\\)"
    ]
  },
  "ca19.altman.ch20.q07": {
    "source": [
      "\\(S=k[x,y,z]\\)이고 유한 생성 등급 \\(S\\)-가군 \\(M\\)의 Hilbert 급수가 \\((1-t^4)/(1-t)^3\\)이다. 충분히 큰 \\(n\\)에서 Hilbert 다항식은?",
      "계수 차이는 \\(\\binom{n+2}{2}-\\binom{n-2}{2}=4n-2\\)이다.",
      "\\(4n-2\\)",
      "\\(4n+2\\)",
      "\\(n^2+4\\)",
      "\\(4\\)"
    ],
    "en": [
      "Let \\(S=k[x,y,z]\\) and suppose a finitely generated graded \\(S\\)-module \\(M\\) has Hilbert series \\((1-t^4)/(1-t)^3\\). What is its Hilbert polynomial for sufficiently large \\(n\\)?",
      "The coefficient difference is \\(\\binom{n+2}{2}-\\binom{n-2}{2}=4n-2\\).",
      "\\(4n-2\\)",
      "\\(4n+2\\)",
      "\\(n^2+4\\)",
      "\\(4\\)"
    ]
  },
  "ca19.altman.ch20.q08": {
    "source": [
      "표준 등급환 \\(S=k[x,y,z]\\)에서 \\(I=(x^2,xy)\\), \\(J=(x^2,y^2)\\)라 하자. \\(S/(I\\cap J)\\)의 \\(6\\)차 성분의 차원은? 답은 정수로 입력하라.",
      "두 단항 아이디얼의 교집합은 \\((x^2,xy^2)\\)이다. \\(x\\)가 없는 \\(6\\)차 단항식은 \\(7\\)개이고, \\(x\\)가 정확히 한 번 나오면 \\(y\\)의 지수는 \\(0,1\\)만 허용된다. 따라서 \\(7+2=9\\)이다."
    ],
    "en": [
      "In standard graded \\(S=k[x,y,z]\\), let \\(I=(x^2,xy)\\) and \\(J=(x^2,y^2)\\). Find the dimension of the degree-six component of \\(S/(I\\cap J)\\). Enter an integer.",
      "The monomial intersection is \\((x^2,xy^2)\\). There are \\(7\\) degree-six monomials without \\(x\\), and with exactly one \\(x\\) the exponent of \\(y\\) can only be \\(0\\) or \\(1\\). The dimension is \\(7+2=9\\)."
    ]
  },
  "ca19.altman.ch20.q09": {
    "source": [
      "표준 등급 \\(k[x,y]\\)-가군 \\(k[x,y]/(x)\\)와 \\(k[x,y]/(x)\\oplus k\\)는 Hilbert 다항식이 같으므로 Hilbert 함수도 모든 차수에서 같다. 여기서 \\(k\\)는 차수 0에 놓인다.",
      "두 다항식은 상수 1이지만 차수 0의 차원은 각각 1과 2이다. 유한 길이 성분은 결국 사라지므로 다항식에 나타나지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "The standard graded \\(k[x,y]\\)-modules \\(k[x,y]/(x)\\) and \\(k[x,y]/(x)\\oplus k\\) have the same Hilbert polynomial, so their Hilbert functions agree in every degree. Here \\(k\\) is concentrated in degree zero.",
      "Both polynomials are the constant 1, but the degree-zero dimensions are 1 and 2. The finite-length summand eventually vanishes and is invisible to the polynomial.",
      "True",
      "False"
    ]
  }
});
