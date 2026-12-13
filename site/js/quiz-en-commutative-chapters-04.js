// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "commutative-eisenbud-03.ch12.q01": {
    "source": [
      "Noether 국소환 \\((R,\\mathfrak m)\\)에서 \\(\\ell(R/\\mathfrak m^{n+1})\\)의 최종 다항식이 \\(3n^2+5n+2\\)이다. 차원과 중복도는?",
      "차원은 차수 2이고 중복도는 \\(2!\\cdot3=6\\)이다.",
      "(2, 3)",
      "(2, 6)",
      "(3, 6)",
      "(1, 3)"
    ],
    "en": [
      "For a Noetherian local ring \\((R,\\mathfrak m)\\), the eventual polynomial of \\(\\ell(R/\\mathfrak m^{n+1})\\) is \\(3n^2+5n+2\\). What are its dimension and multiplicity?",
      "The dimension is the degree 2, and the multiplicity is \\(2!\\cdot3=6\\).",
      "(2, 3)",
      "(2, 6)",
      "(3, 6)",
      "(1, 3)"
    ]
  },
  "commutative-eisenbud-03.ch12.q02": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(\\mathfrak m=(x,y)\\)일 때 \\(\\ell(R/\\mathfrak m^5)\\)를 구하라. 답은 정수로 입력하라.",
      "전체 차수 0부터 4까지의 단항식이 기저이므로 \\(1+2+3+4+5=15\\)이다."
    ],
    "en": [
      "For \\(R=k[[x,y]]\\) and \\(\\mathfrak m=(x,y)\\), find \\(\\ell(R/\\mathfrak m^5)\\). Enter an integer.",
      "Monomials of total degrees 0 through 4 form a basis, giving \\(1+2+3+4+5=15\\)."
    ]
  },
  "commutative-eisenbud-03.ch12.q03": {
    "source": [
      "\\(R=k[[x,y]]/(x^2)\\)의 최대 아이디얼에 대한 중복도는?",
      "차수 \\(j\\ge1\\)에서 살아남는 단항식은 \\(y^j,xy^{j-1}\\)이다. 길이 다항식은 \\(1+2n\\)이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the multiplicity of \\(R=k[[x,y]]/(x^2)\\) with respect to its maximal ideal?",
      "For degree \\(j\\ge1\\), the surviving monomials are \\(y^j,xy^{j-1}\\). The length polynomial is \\(1+2n\\).",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "commutative-eisenbud-03.ch12.q04": {
    "source": [
      "Noether 국소환 \\(R\\)의 최대 아이디얼을 \\(\\mathfrak m\\)이라 하자. \\(\\ell(R/\\mathfrak m^{n+1})\\)이 충분히 큰 \\(n\\)에 대해 일정한 양의 값을 가지면 \\(R\\)은 Artin 환이다.",
      "두 연속한 길이의 차는 \\(\\ell(\\mathfrak m^{n+1}/\\mathfrak m^{n+2})\\)이므로 충분히 큰 \\(n\\)에서 이 몫이 0이다. Nakayama 보조정리를 유한 생성 가군 \\(\\mathfrak m^{n+1}\\)에 적용하면 \\(\\mathfrak m^{n+1}=0\\)이 되고, 따라서 \\(R\\)은 유한 길이를 가진다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(\\mathfrak m\\) be the maximal ideal of a Noetherian local ring \\(R\\). If \\(\\ell(R/\\mathfrak m^{n+1})\\) is a positive constant for all sufficiently large \\(n\\), then \\(R\\) is Artinian.",
      "The difference of consecutive lengths is \\(\\ell(\\mathfrak m^{n+1}/\\mathfrak m^{n+2})\\), which vanishes for large \\(n\\). Nakayama’s lemma applied to the finitely generated module \\(\\mathfrak m^{n+1}\\) gives \\(\\mathfrak m^{n+1}=0\\); hence \\(R\\) has finite length and is Artinian.",
      "True",
      "False"
    ]
  },
  "commutative-eisenbud-03.ch12.q05": {
    "source": [
      "\\(R=k[[t]]\\)에서 \\(I=(t^4)\\)이다. \\(\\ell(R/I^{n+1})\\)은?",
      "\\(I^{n+1}=(t^{4n+4})\\)이므로 길이는 \\(4n+4\\)이다.",
      "\\(n+1\\)",
      "\\(4n\\)",
      "\\((n+1)^4\\)",
      "\\(4n+4\\)"
    ],
    "en": [
      "Let \\(I=(t^4)\\) in \\(R=k[[t]]\\). What is \\(\\ell(R/I^{n+1})\\)?",
      "Since \\(I^{n+1}=(t^{4n+4})\\), the length is \\(4n+4\\).",
      "\\(n+1\\)",
      "\\(4n\\)",
      "\\((n+1)^4\\)",
      "\\(4n+4\\)"
    ]
  },
  "commutative-eisenbud-03.ch12.q06": {
    "source": [
      "\\(R=k[[x,y]]/(x^5)\\)에서 \\(H(n)=\\ell(R/\\mathfrak m^{n+1})\\)이다. 모든 \\(n\\ge N\\)에서 최종 다항식과 일치하는 최소 비음수 정수 \\(N\\)을 구하라.",
      "\\(H(n)=\\sum_{i=0}^{\\min(4,n)}(n-i+1)\\). 최종 다항식은 \\(5n-5\\)이다. \\(n=3\\)에서 생략된 항은 0이고 \\(n=2\\)에서는 실제 길이 6과 다항식 값 5가 다르다."
    ],
    "en": [
      "In \\(R=k[[x,y]]/(x^5)\\), let \\(H(n)=\\ell(R/\\mathfrak m^{n+1})\\). Find the least nonnegative integer \\(N\\) such that it agrees with its eventual polynomial for every \\(n\\ge N\\).",
      "\\(H(n)=\\sum_{i=0}^{\\min(4,n)}(n-i+1)\\). The eventual polynomial is \\(5n-5\\). At \\(n=3\\) the omitted term is zero, whereas at \\(n=2\\) the actual length 6 differs from the polynomial value 5."
    ]
  },
  "commutative-eisenbud-03.ch12.q07": {
    "source": [
      "Noether 국소환에서 \\(I\\)는 최대 아이디얼을 근기로 갖는다. 큰 \\(n\\)에서 \\(\\ell(R/I^{n+1})=7n+9\\)이다. 반드시 성립하는 것은?",
      "Hilbert–Samuel 정리에 의해 차원은 1이고 \\(I\\)에 대한 중복도는 7이다. 정칙성이나 정역 여부는 결정되지 않는다. 예를 들어 \\(R=k[[t,u]]/(tu,u^3)\\), \\(I=(t^7)\\)이면 \\(u,u^2\\)가 살아남아 길이는 \\(7(n+1)+2=7n+9\\)이다. 이 환은 정역도 정칙환도 아니고 최대 아이디얼의 중복도는 1이다.",
      "차원 1, I-중복도 7",
      "정칙 국소환",
      "정역",
      "최대 아이디얼에 대한 중복도 7"
    ],
    "en": [
      "In a Noetherian local ring, the radical of \\(I\\) is the maximal ideal. For large \\(n\\), \\(\\ell(R/I^{n+1})=7n+9\\). What must hold?",
      "The Hilbert–Samuel theorem gives dimension 1 and multiplicity 7 with respect to \\(I\\). Regularity and being a domain are not determined. For \\(R=k[[t,u]]/(tu,u^3)\\) and \\(I=(t^7)\\), the length is \\(7(n+1)+2=7n+9\\), since \\(u,u^2\\) also survive. This ring is neither a domain nor regular, and its maximal-ideal multiplicity is one.",
      "Dimension 1, I-multiplicity 7",
      "Regular local ring",
      "Integral domain",
      "Multiplicity 7 with respect to the maximal ideal"
    ]
  },
  "commutative-eisenbud-03.ch12.q08": {
    "source": [
      "\\(R=k[[x,y,z]]/(xy,xz)\\)의 최대 아이디얼에 대한 중복도를 구하라. 답은 정수로 입력하라.",
      "살아남는 단항식은 \\(y,z\\)의 단항식과 양의 차수의 \\(x\\) 거듭제곱이다. 길이는 \\(\\binom{n+2}{2}+n\\)이므로 차원 2, 중복도 1이다."
    ],
    "en": [
      "Find the multiplicity of \\(R=k[[x,y,z]]/(xy,xz)\\) with respect to its maximal ideal. Enter an integer.",
      "The surviving monomials are monomials in \\(y,z\\) and positive powers of \\(x\\). The length is \\(\\binom{n+2}{2}+n\\), giving dimension 2 and multiplicity 1."
    ]
  },
  "commutative-eisenbud-03.ch12.q09": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(I=\\mathfrak m^3\\)이다. \\(I\\)와 \\(\\mathfrak m\\)의 중복도 관계는?",
      "\\(I^{n+1}=\\mathfrak m^{3(n+1)}\\)이므로 차수 2의 최고차항 계수는 9배가 된다.",
      "\\(e(I)=e(\\mathfrak m)\\)",
      "\\(e(I)=3e(\\mathfrak m)\\)",
      "\\(e(I)=9e(\\mathfrak m)\\)",
      "\\(e(I)=27e(\\mathfrak m)\\)"
    ],
    "en": [
      "Let \\(R=k[[x,y]]\\) and \\(I=\\mathfrak m^3\\). How are their multiplicities related?",
      "Since \\(I^{n+1}=\\mathfrak m^{3(n+1)}\\), the leading coefficient of the degree-two polynomial is multiplied by 9.",
      "\\(e(I)=e(\\mathfrak m)\\)",
      "\\(e(I)=3e(\\mathfrak m)\\)",
      "\\(e(I)=9e(\\mathfrak m)\\)",
      "\\(e(I)=27e(\\mathfrak m)\\)"
    ]
  },
  "commutative-eisenbud-03.ch15.q01": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 \\(x^2+y^5+xy^3\\)의 선도 단항식은?",
      "사전식 순서는 먼저 \\(x\\)의 지수를 비교한다.",
      "\\(x^2\\)",
      "\\(y^5\\)",
      "\\(xy^3\\)",
      "\\(y^3\\)"
    ],
    "en": [
      "Under lexicographic order \\(x>y\\), what is the leading monomial of \\(x^2+y^5+xy^3\\)?",
      "Lexicographic order compares the exponent of \\(x\\) first.",
      "\\(x^2\\)",
      "\\(y^5\\)",
      "\\(xy^3\\)",
      "\\(y^3\\)"
    ]
  },
  "commutative-eisenbud-03.ch15.q02": {
    "source": [
      "\\(k[x,y]/(x^3,xy,y^2)\\)의 \\(k\\)-벡터공간 차원을 구하라. 답은 정수로 입력하라.",
      "표준 단항식은 \\(1,x,x^2,y\\)이다."
    ],
    "en": [
      "Find the dimension of \\(k[x,y]/(x^3,xy,y^2)\\) as a \\(k\\)-vector space. Enter an integer.",
      "The standard monomials are \\(1,x,x^2,y\\)."
    ]
  },
  "commutative-eisenbud-03.ch15.q03": {
    "source": [
      "\\(\\mathbb Q[x,y]\\)에서 \\(x>y\\)인 사전식 순서를 사용하자. Gröbner 기저 \\(\\{x-y,y^2-3\\}\\)에 대한 \\(x^2y+x\\)의 정규형은?",
      "\\(x\\)를 \\(y\\)로 환원하면 \\(y^3+y\\)가 되고, \\(y^2\\)를 3으로 환원하면 \\(4y\\)를 얻는다.",
      "\\(3y\\)",
      "\\(4y\\)",
      "\\(y^2+y\\)",
      "\\(4\\)"
    ],
    "en": [
      "In \\(\\mathbb Q[x,y]\\) use lexicographic order \\(x>y\\). What is the normal form of \\(x^2y+x\\) modulo the Gröbner basis \\(\\{x-y,y^2-3\\}\\)?",
      "Reducing \\(x\\) to \\(y\\) gives \\(y^3+y\\), and reducing \\(y^2\\) to \\(3\\) gives \\(4y\\).",
      "\\(3y\\)",
      "\\(4y\\)",
      "\\(y^2+y\\)",
      "\\(4\\)"
    ]
  },
  "commutative-eisenbud-03.ch15.q04": {
    "source": [
      "모든 단항식 아이디얼의 단항식 생성 집합은 모든 항순서에 대해 Gröbner 기저이다.",
      "단항식의 선도 단항식은 자기 자신이며 초기 아이디얼은 원래 단항식 아이디얼과 같다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every monomial generating set of a monomial ideal is a Gröbner basis for every term order.",
      "The leading monomial of a monomial is itself, and the initial ideal equals the original monomial ideal.",
      "True",
      "False"
    ]
  },
  "commutative-eisenbud-03.ch15.q05": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 아이디얼 \\(I=(x+y^2)\\subset k[x,y]\\)를 생각하자. 다음 중 \\(k[x,y]/I\\)의 \\(k\\)-벡터공간 기저를 이루는 단항식 잉여류들의 모임은?",
      "생성자 하나가 Gröbner 기저이며 선도 단항식은 \\(x\\)이다. \\(x\\)로 나누어지지 않는 단항식, 즉 \\(1,y,y^2,\\ldots\\)의 잉여류가 기저이다.",
      "\\(1,x,x^2,\\ldots\\)",
      "\\(1,x,y\\)",
      "\\(y,y^2,y^3,\\ldots\\)",
      "\\(1,y,y^2,\\ldots\\)"
    ],
    "en": [
      "For lexicographic order \\(x>y\\), consider \\(I=(x+y^2)\\subset k[x,y]\\). Which family of monomial residue classes is a \\(k\\)-basis for \\(k[x,y]/I\\)?",
      "The single generator is a Gröbner basis with leading monomial \\(x\\). The standard monomials are precisely \\(1,y,y^2,\\ldots\\), whose residue classes form a basis.",
      "\\(1,x,x^2,\\ldots\\)",
      "\\(1,x,y\\)",
      "\\(y,y^2,y^3,\\ldots\\)",
      "\\(1,y,y^2,\\ldots\\)"
    ]
  },
  "commutative-eisenbud-03.ch15.q06": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 \\(I=(x^2-y,xy-1)\\)이다. 다음 중 \\(I\\)의 축약 Gröbner 기저는?",
      "S-다항식으로 \\(x-y^2\\)를 얻고 이를 이용해 \\(y^3-1\\)을 얻는다. 역으로 두 원래 생성자는 이 두 다항식으로 환원된다. 선도 단항식이 서로소이고 나머지 항은 표준 단항식이다.",
      "\\(\\{x^2-y,xy-1\\}\\)",
      "\\(\\{x-y,y^2-1\\}\\)",
      "\\(\\{x-y^2,y^3-1\\}\\)",
      "\\(\\{x,y\\}\\)"
    ],
    "en": [
      "Under lexicographic order \\(x>y\\), let \\(I=(x^2-y,xy-1)\\). Which is its reduced Gröbner basis?",
      "The S-polynomial yields \\(x-y^2\\), which then yields \\(y^3-1\\). Conversely, both original generators reduce to zero by these two polynomials. Their leading monomials are relatively prime and their tails are standard monomials.",
      "\\(\\{x^2-y,xy-1\\}\\)",
      "\\(\\{x-y,y^2-1\\}\\)",
      "\\(\\{x-y^2,y^3-1\\}\\)",
      "\\(\\{x,y\\}\\)"
    ]
  },
  "commutative-eisenbud-03.ch15.q07": {
    "source": [
      "\\(k[x,y,z]/(x^2,xy,y^3,z^2)\\)에서 전체 차수 3인 표준 단항식의 개수를 구하라. 답은 정수로 입력하라.",
      "\\(z\\)의 지수는 0 또는 1이다. \\(z\\)가 없으면 가능한 차수 3 단항식이 없고, \\(z\\)가 있으면 나머지 차수 2는 \\(y^2\\)만 가능하다. 따라서 \\(y^2z\\) 하나이다."
    ],
    "en": [
      "Find the number of standard monomials of total degree 3 in \\(k[x,y,z]/(x^2,xy,y^3,z^2)\\). Enter an integer.",
      "The exponent of \\(z\\) is 0 or 1. Without \\(z\\), no degree-three monomial survives; with \\(z\\), only \\(y^2\\) can supply the remaining degree two. Thus only \\(y^2z\\) survives."
    ]
  },
  "commutative-eisenbud-03.ch15.q08": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 \\(I=(x^2,xy-y^2)\\)를 생각하자. Buchberger 알고리즘의 첫 S-다항식을 두 생성자로 완전히 환원한 뒤 선도계수를 1로 만들면 무엇을 얻는가?",
      "최소공배수 \\(x^2y\\)에서 선도항을 소거하면 \\(xy^2\\)가 남는다. \\(xy-y^2\\)로 이를 환원하면 \\(y^3\\)이며, 어느 선도 단항식도 이 항을 나누지 못한다.",
      "\\(0\\)",
      "\\(y^2\\)",
      "\\(xy^2\\)",
      "\\(y^3\\)"
    ],
    "en": [
      "In lexicographic order \\(x>y\\), consider \\(I=(x^2,xy-y^2)\\). What monic polynomial is obtained by fully reducing their S-polynomial with the two generators and normalizing its leading coefficient?",
      "Canceling the leading terms at \\(x^2y\\) leaves \\(xy^2\\). Reducing by \\(xy-y^2\\) gives \\(y^3\\), which is divisible by neither leading monomial.",
      "\\(0\\)",
      "\\(y^2\\)",
      "\\(xy^2\\)",
      "\\(y^3\\)"
    ]
  },
  "commutative-eisenbud-03.ch15.q09": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 \\(I=(x^2-y^3,xy-y^2)\\)이다. 축약 Gröbner 기저에서 순수한 \\(y\\) 다항식의 차수를 구하라. 답은 정수로 입력하라.",
      "첫 S-다항식 \\(xy^2-y^4\\)를 두 번째 생성자로 환원하면 \\(y^3-y^4\\)이다. \\(g_3=y^4-y^3\\)을 추가한다. 첫 생성자와 \\(g_3\\)의 선도 단항식은 서로소이고, 두 번째와 \\(g_3\\)의 S-다항식은 \\(xy^3-y^5\\)로서 \\(y^4-y^5\\)를 거쳐 0으로 환원된다. 세 다항식은 축약 기저이므로 차수는 4이다."
    ],
    "en": [
      "Under lexicographic order \\(x>y\\), let \\(I=(x^2-y^3,xy-y^2)\\). Find the degree of the polynomial involving only \\(y\\) in the reduced Gröbner basis. Enter an integer.",
      "The first S-polynomial \\(xy^2-y^4\\) reduces by the second generator to \\(y^3-y^4\\). Add \\(g_3=y^4-y^3\\). The first generator and \\(g_3\\) have relatively prime leading monomials; the S-polynomial of the second and \\(g_3\\) is \\(xy^3-y^5\\), reducing through \\(y^4-y^5\\) to zero. The three polynomials form a reduced basis, so the degree is 4."
    ]
  }
});
