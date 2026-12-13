// English presentation for the Atiyah–Macdonald chapter battles.
'use strict';
MA.quizEnglish.register({
  "comm-atiyah-01.ch01.q01": {
    "source": [
      "환 \\(R=\\mathbb Z/30\\mathbb Z\\)에서 다음 아이디얼 중 소아이디얼인 것은 정확히 어느 것인가?",
      "정수환의 몫환에서 \\(R/(d)\\cong\\mathbb Z/d\\mathbb Z\\)이다. 따라서 \\((5)\\)의 몫환은 체이므로 소아이디얼이다. 나머지 세 몫환은 각각 6, 10, 15를 법으로 하는 정수환이며 모두 영인자를 가진다.",
      "\\((6)\\)",
      "\\((10)\\)",
      "\\((5)\\)",
      "\\((15)\\)"
    ],
    "en": [
      "In the ring \\(R=\\mathbb Z/30\\mathbb Z\\), which of the following ideals is prime?",
      "We have \\(R/(d)\\cong\\mathbb Z/d\\mathbb Z\\). The quotient by \\((5)\\) is a field, so this ideal is prime. The other three quotients are the rings of integers modulo 6, 10, and 15, respectively, each of which has zero divisors.",
      "\\((6)\\)",
      "\\((10)\\)",
      "\\((5)\\)",
      "\\((15)\\)"
    ]
  },
  "comm-atiyah-01.ch01.q02": {
    "source": [
      "\\(k\\)가 체이고 \\(I=(x^4,x^2y^3)\\subset k[x,y]\\)일 때, \\(I\\)의 근기 \\(\\sqrt I\\)는 무엇인가?",
      "\\(x^4\\in I\\)이므로 \\(x\\in\\sqrt I\\)이다. 한편 \\(I\\subseteq(x)\\)이고 \\((x)\\)는 소아이디얼이므로 \\(\\sqrt I\\subseteq(x)\\)이다. 따라서 근기는 \\((x)\\)이다. 첫 번째 보기는 \\(y\\)를 잘못 포함하며, 세 번째와 네 번째 보기는 \\(x\\)를 포함하지 않는다.",
      "\\((x,y)\\)",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((xy)\\)"
    ],
    "en": [
      "Let \\(k\\) be a field and \\(I=(x^4,x^2y^3)\\subset k[x,y]\\). What is the radical \\(\\sqrt I\\)?",
      "Since \\(x^4\\in I\\), we have \\(x\\in\\sqrt I\\). Moreover, \\(I\\subseteq(x)\\), and \\((x)\\) is prime, so \\(\\sqrt I\\subseteq(x)\\). Hence the radical is \\((x)\\). The first option incorrectly contains \\(y\\), while the third and fourth options do not contain \\(x\\).",
      "\\((x,y)\\)",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((xy)\\)"
    ]
  },
  "comm-atiyah-01.ch01.q03": {
    "source": [
      "환 \\(\\mathbb Z/360\\mathbb Z\\)의 서로 다른 극대아이디얼의 개수를 정수로 입력하시오.",
      "몫환의 아이디얼 대응정리에 따라 극대아이디얼은 360을 나누는 서로 다른 소수에 대응한다. \\(360=2^3\\cdot3^2\\cdot5\\)이므로 극대아이디얼은 \\((2),(3),(5)\\)의 세 개이다."
    ],
    "en": [
      "Enter the number of distinct maximal ideals of \\(\\mathbb Z/360\\mathbb Z\\) as an integer.",
      "By the ideal correspondence theorem, maximal ideals correspond to distinct prime divisors of 360. Since \\(360=2^3\\cdot3^2\\cdot5\\), there are exactly three maximal ideals: \\((2),(3),(5)\\)."
    ]
  },
  "comm-atiyah-01.ch01.q04": {
    "source": [
      "\\(R=\\mathbb Z/72\\mathbb Z\\)에서 영멱근기 \\(\\sqrt{(0)}\\)에 속하는 원소의 개수를 정수로 입력하시오. 영원소도 포함한다.",
      "\\(72=2^3\\cdot3^2\\)이므로 어떤 정수의 거듭제곱이 72의 배수가 되기 위한 필요충분조건은 그 정수가 2와 3 모두의 배수인 것이다. 따라서 영멱근기는 \\((6)\\)이며 원소의 개수는 \\(72/6=12\\)이다."
    ],
    "en": [
      "In \\(R=\\mathbb Z/72\\mathbb Z\\), enter the number of elements in the nilradical \\(\\sqrt{(0)}\\), including zero.",
      "Since \\(72=2^3\\cdot3^2\\), a power of an integer is divisible by 72 if and only if the integer is divisible by both 2 and 3. Thus the nilradical is \\((6)\\), which has \\(72/6=12\\) elements."
    ]
  },
  "comm-atiyah-01.ch01.q05": {
    "source": [
      "단위원을 가진 가환환 \\(R\\)의 모든 아이디얼 \\(I,J\\)에 대하여 \\(I+J=R\\)이면 \\(I\\cap J=IJ\\)이다.",
      "참이다. \\(a\\in I,b\\in J\\)에 대하여 \\(a+b=1\\)이 되도록 선택할 수 있다. 임의의 \\(z\\in I\\cap J\\)에 대해 \\(z=za+zb\\in IJ\\)이다. 반대 포함관계 \\(IJ\\subseteq I\\cap J\\)는 항상 성립한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For any ideals \\(I,J\\) of a commutative ring \\(R\\) with identity, if \\(I+J=R\\), then \\(I\\cap J=IJ\\).",
      "True. Choose \\(a\\in I,b\\in J\\) such that \\(a+b=1\\). For every \\(z\\in I\\cap J\\), we have \\(z=za+zb\\in IJ\\). The reverse inclusion \\(IJ\\subseteq I\\cap J\\) always holds.",
      "True",
      "False"
    ]
  },
  "comm-atiyah-01.ch01.q06": {
    "source": [
      "\\(R\\)을 단위원을 가진 영환이 아닌 가환환이라 하자. \\(R\\)의 모든 진아이디얼이 소아이디얼이라는 가정으로부터 반드시 성립하는 가장 정확한 결론은 무엇인가?",
      "\\((0)\\)이 소아이디얼이므로 \\(R\\)은 정역이다. 영이 아닌 비가역원 \\(a\\)가 존재한다면 \\((a^2)\\)는 진아이디얼이다. 소아이디얼이라는 가정과 \\(a^2\\in(a^2)\\)로부터 \\(a\\in(a^2)\\)이다. 따라서 \\(a=a^2b\\)이고 정역에서 소거하면 \\(ab=1\\)이 되어 모순이다. 그러므로 \\(R\\)은 체이다. 체는 체가 아닌 정역일 수 없으며, 극대아이디얼은 하나뿐이고 영이 아닌 영멱원소도 없다.",
      "\\(R\\)은 체이다.",
      "\\(R\\)은 체가 아닐 수도 있는 정역이다.",
      "\\(R\\)은 정확히 두 개의 극대아이디얼을 가진다.",
      "\\(R\\)은 영이 아닌 영멱원소를 가진다."
    ],
    "en": [
      "Let \\(R\\) be a nonzero commutative ring with identity. Suppose every proper ideal of \\(R\\) is prime. Which of the following is the most precise necessary conclusion?",
      "Since \\((0)\\) is prime, \\(R\\) is an integral domain. Suppose a nonzero nonunit \\(a\\) exists. Then \\((a^2)\\) is proper and hence prime. Since \\(a^2\\in(a^2)\\), we obtain \\(a\\in(a^2)\\). Thus \\(a=a^2b\\) for some \\(b\\), and cancellation gives \\(ab=1\\), a contradiction. Therefore \\(R\\) is a field. A field cannot be a nonfield domain, has exactly one maximal ideal, and has no nonzero nilpotent elements.",
      "\\(R\\) is a field.",
      "\\(R\\) is an integral domain that need not be a field.",
      "\\(R\\) has exactly two maximal ideals.",
      "\\(R\\) has a nonzero nilpotent element."
    ]
  },
  "comm-atiyah-01.ch01.q07": {
    "source": [
      "\\(k\\)를 체, \\(R=k[x,y]/(xy)\\)라 하고 \\(\\bar x,\\bar y\\)를 각각 \\(x,y\\)의 잉여류라 하자. 다음 중 소아이디얼이지만 극대아이디얼은 아닌 것은 정확히 어느 것인가?",
      "\\(R/(\\bar x)\\cong k[y]\\)는 정역이지만 체가 아니므로 네 번째 보기가 정답이다. \\(R\\) 자체는 영이 아닌 두 원소 \\(\\bar x,\\bar y\\)의 곱이 0이므로 정역이 아니다. 두 번째 아이디얼의 몫환은 \\(k\\)이므로 극대이다. 세 번째 아이디얼의 몫환은 \\(k[x]/(x^2)\\)이며 영이 아닌 영멱원소를 가지므로 정역이 아니다.",
      "\\((0)\\)",
      "\\((\\bar x,\\bar y)\\)",
      "\\((\\bar x+\\bar y)\\)",
      "\\((\\bar x)\\)"
    ],
    "en": [
      "Let \\(k\\) be a field and \\(R=k[x,y]/(xy)\\), with \\(\\bar x,\\bar y\\) denoting the residue classes of \\(x,y\\). Which of the following ideals is prime but not maximal?",
      "The quotient \\(R/(\\bar x)\\cong k[y]\\) is an integral domain but not a field, so the fourth option is correct. The ring \\(R\\) itself is not a domain because the nonzero elements \\(\\bar x,\\bar y\\) have product zero. The quotient by the second ideal is \\(k\\), making that ideal maximal. The quotient by the third ideal is \\(k[x]/(x^2)\\), which contains a nonzero nilpotent and is therefore not a domain.",
      "\\((0)\\)",
      "\\((\\bar x,\\bar y)\\)",
      "\\((\\bar x+\\bar y)\\)",
      "\\((\\bar x)\\)"
    ]
  },
  "comm-atiyah-01.ch01.q08": {
    "source": [
      "\\(R\\)을 단위원을 가진 영환이 아닌 가환환이라 하고 \\(a\\in R\\)라 하자. 모든 \\(r\\in R\\)에 대해 \\(1-ra\\)가 가역원이다. 이 조건과 동치인 것은 다음 중 정확히 무엇인가?",
      "\\(a\\)가 모든 극대아이디얼에 속하면 \\(1-ra\\)는 어느 극대아이디얼에도 속할 수 없으므로 가역원이다. 반대로 \\(a\\notin\\mathfrak m\\)인 극대아이디얼이 존재하면 체 \\(R/\\mathfrak m\\)에서 \\(a\\)의 역원을 나타내는 \\(r\\)을 선택하여 \\(1-ra\\in\\mathfrak m\\)을 얻으므로 모순이다. 첫 번째와 세 번째 조건은 서로 동치이지만 주어진 조건보다 강하다. 예를 들어 \\(k[[t]]\\)에서 \\(t\\)는 주어진 조건을 만족하지만 영멱원소가 아니다. 네 번째 조건은 \\(r=a^{-1}\\)을 대입하면 주어진 조건과 양립할 수 없다.",
      "\\(a\\)가 영멱원소이다.",
      "\\(a\\)가 모든 극대아이디얼에 속한다.",
      "\\(a\\)가 모든 소아이디얼에 속한다.",
      "\\(a\\)가 가역원이다."
    ],
    "en": [
      "Let \\(R\\) be a nonzero commutative ring with identity and let \\(a\\in R\\). Suppose \\(1-ra\\) is a unit for every \\(r\\in R\\). Which of the following conditions is equivalent to this property?",
      "If \\(a\\) belongs to every maximal ideal, then \\(1-ra\\) belongs to none of them and is therefore a unit. Conversely, if \\(a\\notin\\mathfrak m\\) for some maximal ideal, choose \\(r\\) representing the inverse of the residue class of \\(a\\) in the field \\(R/\\mathfrak m\\). Then \\(1-ra\\in\\mathfrak m\\), a contradiction. The first and third conditions are equivalent to each other but stronger than the given property. For example, \\(t\\in k[[t]]\\) satisfies the given property without being nilpotent. The fourth condition is incompatible with the property, as taking \\(r=a^{-1}\\) gives zero.",
      "\\(a\\) is nilpotent.",
      "\\(a\\) belongs to every maximal ideal.",
      "\\(a\\) belongs to every prime ideal.",
      "\\(a\\) is a unit."
    ]
  },
  "comm-atiyah-01.ch01.q09": {
    "source": [
      "\\(R=\\mathbb F_3[x]/(x^2(x-1)^3(x+1))\\)에서 멱등원, 즉 \\(e^2=e\\)를 만족하는 원소의 개수를 정수로 입력하시오. 0과 1도 포함한다.",
      "세 다항식 \\(x^2,(x-1)^3,x+1\\)은 쌍마다 서로소이다. 중국인의 나머지 정리에 의해 \\(R\\)은 세 몫환 \\(\\mathbb F_3[x]/(x^2)\\), \\(\\mathbb F_3[x]/((x-1)^3)\\), \\(\\mathbb F_3[x]/(x+1)\\)의 직접곱이다. 각 인자는 국소환이다. 국소환에서 멱등원 \\(e\\)에 대해 \\(e(1-e)=0\\)이고 \\(e,1-e\\) 중 하나는 가역원이므로 멱등원은 0과 1뿐이다. 각 성분에서 독립적으로 두 가지를 선택하므로 전체 개수는 \\(2^3=8\\)이다."
    ],
    "en": [
      "In \\(R=\\mathbb F_3[x]/(x^2(x-1)^3(x+1))\\), enter the number of idempotent elements, namely elements satisfying \\(e^2=e\\). Include 0 and 1.",
      "The polynomials \\(x^2,(x-1)^3,x+1\\) are pairwise coprime. By the Chinese remainder theorem, \\(R\\) is the direct product of \\(\\mathbb F_3[x]/(x^2)\\), \\(\\mathbb F_3[x]/((x-1)^3)\\), and \\(\\mathbb F_3[x]/(x+1)\\). Each factor is a local ring. For an idempotent \\(e\\) in a local ring, \\(e(1-e)=0\\), and at least one of \\(e,1-e\\) is a unit. Thus the only idempotents in each factor are 0 and 1. The choices are independent across the three factors, giving \\(2^3=8\\) idempotents."
    ]
  },
  "comm-atiyah-01.ch02.q01": {
    "source": [
      "\\(\\mathbb Z\\)-가군 \\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)의 소멸자 아이디얼 \\(\\operatorname{Ann}_{\\mathbb Z}(M)\\)은 무엇인가?",
      "정수 \\(n\\)이 \\(M\\) 전체를 소멸시키려면 12와 18 모두의 배수여야 한다. 따라서 소멸자는 \\(12\\mathbb Z\\cap18\\mathbb Z=36\\mathbb Z\\)이다. 6과 30은 두 성분을 동시에 소멸시키지 못한다. 216은 두 성분을 소멸시키지만 \\(216\\mathbb Z\\)는 실제 소멸자의 진부분집합이다.",
      "\\(6\\mathbb Z\\)",
      "\\(30\\mathbb Z\\)",
      "\\(36\\mathbb Z\\)",
      "\\(216\\mathbb Z\\)"
    ],
    "en": [
      "What is the annihilator ideal \\(\\operatorname{Ann}_{\\mathbb Z}(M)\\) of the \\(\\mathbb Z\\)-module \\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)?",
      "An integer \\(n\\) annihilates all of \\(M\\) if and only if it is divisible by both 12 and 18. Hence the annihilator is \\(12\\mathbb Z\\cap18\\mathbb Z=36\\mathbb Z\\). Neither 6 nor 30 annihilates both summands. Although 216 annihilates both, \\(216\\mathbb Z\\) is a proper subset of the actual annihilator.",
      "\\(6\\mathbb Z\\)",
      "\\(30\\mathbb Z\\)",
      "\\(36\\mathbb Z\\)",
      "\\(216\\mathbb Z\\)"
    ]
  },
  "comm-atiyah-01.ch02.q02": {
    "source": [
      "\\(R\\)을 단위원을 가진 영환이 아닌 가환환이라 하자. \\(R\\)-가군 준동형 \\(f:R^2\\to R\\)를 \\(f(u,v)=au+bv\\)로 정의한다. 이 사상이 전사이기 위한 필요충분조건은 무엇인가?",
      "사상의 상은 정확히 \\(aR+bR=(a,b)\\)이다. 따라서 전사성과 두 번째 조건은 동치이다. 첫 번째와 세 번째 조건은 \\(a=b=0\\)에서 성립하지만 사상은 전사가 아니다. 네 번째 조건은 충분하지만 필요하지 않다. 예를 들어 \\(a=1,b=0\\)이어도 전사이다.",
      "\\(ab=0\\)",
      "\\((a,b)=R\\)",
      "\\((a)\\cap(b)=(0)\\)",
      "\\(a\\)와 \\(b\\)가 모두 가역원이다."
    ],
    "en": [
      "Let \\(R\\) be a nonzero commutative ring with identity. Define an \\(R\\)-module homomorphism \\(f:R^2\\to R\\) by \\(f(u,v)=au+bv\\). Which condition is necessary and sufficient for \\(f\\) to be surjective?",
      "The image is exactly \\(aR+bR=(a,b)\\), so surjectivity is equivalent to the second condition. The first and third conditions hold when \\(a=b=0\\), but the map is not surjective. The fourth condition is sufficient but not necessary: taking \\(a=1,b=0\\) already gives a surjection.",
      "\\(ab=0\\)",
      "\\((a,b)=R\\)",
      "\\((a)\\cap(b)=(0)\\)",
      "Both \\(a\\) and \\(b\\) are units."
    ]
  },
  "comm-atiyah-01.ch02.q03": {
    "source": [
      "\\(\\mathbb Z\\)-가군 \\((\\mathbb Z/14\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/21\\mathbb Z)\\)의 원소 개수를 정수로 입력하시오.",
      "임의의 \\(\\mathbb Z\\)-가군 \\(N\\)에 대해 \\((\\mathbb Z/m\\mathbb Z)\\otimes_{\\mathbb Z}N\\cong N/mN\\)이다. 따라서 주어진 텐서곱은 \\(\\mathbb Z/\\gcd(14,21)\\mathbb Z\\cong\\mathbb Z/7\\mathbb Z\\)와 동형이다. 원소의 개수는 7이다."
    ],
    "en": [
      "Enter the number of elements of the \\(\\mathbb Z\\)-module \\((\\mathbb Z/14\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/21\\mathbb Z)\\).",
      "For any \\(\\mathbb Z\\)-module \\(N\\), we have \\((\\mathbb Z/m\\mathbb Z)\\otimes_{\\mathbb Z}N\\cong N/mN\\). Hence the given tensor product is isomorphic to \\(\\mathbb Z/\\gcd(14,21)\\mathbb Z\\cong\\mathbb Z/7\\mathbb Z\\), which has seven elements."
    ]
  },
  "comm-atiyah-01.ch02.q04": {
    "source": [
      "\\(0\\to A\\to B\\to C\\to0\\)이 유한 \\(\\mathbb Z\\)-가군의 짧은 완전열이다. \\(|B|=180\\), \\(|C|=15\\)일 때 \\(|A|\\)를 정수로 입력하시오.",
      "완전성에 의해 \\(A\\)는 \\(B\\to C\\)의 핵과 동형이고 \\(B/A\\cong C\\)이다. 따라서 유한군의 위수 공식으로부터 \\(|B|=|A||C|\\)이며 \\(|A|=180/15=12\\)이다. 완전열이 분할된다는 가정은 필요하지 않다."
    ],
    "en": [
      "Let \\(0\\to A\\to B\\to C\\to0\\) be a short exact sequence of finite \\(\\mathbb Z\\)-modules. If \\(|B|=180\\) and \\(|C|=15\\), enter \\(|A|\\) as an integer.",
      "By exactness, \\(A\\) is isomorphic to the kernel of \\(B\\to C\\), and \\(B/A\\cong C\\) after identifying \\(A\\) with its image. The order formula gives \\(|B|=|A||C|\\), so \\(|A|=180/15=12\\). No splitting assumption is needed."
    ]
  },
  "comm-atiyah-01.ch02.q05": {
    "source": [
      "짧은 완전열 \\(0\\to A\\to B\\xrightarrow{p} C\\to0\\)에서 \\(C\\)가 자유 \\(R\\)-가군이면 이 완전열은 분할된다.",
      "\\(C\\)의 기저 원소마다 전사 \\(p\\)에 대한 원상을 택한다. 이 선택을 \\(R\\)-선형으로 연장해 사상 \\(s:C\\to B\\)를 얻으면 \\(p\\circ s=\\operatorname{id}_C\\)이므로 완전열은 분할된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A short exact sequence \\(0\\to A\\to B\\xrightarrow{p} C\\to0\\) of \\(R\\)-modules splits if \\(C\\) is free.",
      "Choose a preimage under the surjection \\(p\\) for each basis element of \\(C\\). Extending this assignment \\(R\\)-linearly gives \\(s:C\\to B\\) with \\(p\\circ s=\\operatorname{id}_C\\), so the sequence splits.",
      "True",
      "False"
    ]
  },
  "comm-atiyah-01.ch02.q06": {
    "source": [
      "\\(R\\)을 단위원을 가진 가환환, \\(J(R)\\)을 모든 극대아이디얼의 교집합이라 하자. \\(I\\subseteq J(R)\\)인 아이디얼 \\(I\\)와 유한 생성 \\(R\\)-가군 \\(M\\)에 대해 원소 \\(m_1,\\ldots,m_s\\in M\\)의 잉여류가 \\(M/IM\\)을 \\(R/I\\)-가군으로 생성한다. 반드시 성립하는 결론은 무엇인가?",
      "\\(L=Rm_1+\\cdots+Rm_s\\)라 두면 가정에 의해 \\(M=L+IM\\)이다. 따라서 유한 생성 가군 \\(Q=M/L\\)은 \\(IQ=Q\\)를 만족한다. Nakayama 보조정리에 의해 \\(Q=0\\)이므로 \\(M=L\\)이다. 첫 번째와 세 번째 결론은 \\(R=\\mathbb Z/4\\mathbb Z\\), \\(I=(2)\\), \\(M=R/(2)\\), \\(s=1\\), \\(m_1=\\bar1\\)에서 실패한다. 두 번째 결론은 같은 \\(R,I\\)에 대해 \\(M=R\\), \\(m_1=1\\)로 두면 \\(IM=(2)\\ne0\\)이므로 실패한다.",
      "\\(m_1,\\ldots,m_s\\)는 \\(M\\)의 기저이다.",
      "\\(IM=0\\)이다.",
      "\\(M\\cong R^s\\)이다.",
      "\\(m_1,\\ldots,m_s\\)는 \\(M\\)을 생성한다."
    ],
    "en": [
      "Let \\(R\\) be a commutative ring with identity, and let \\(J(R)\\) be the intersection of its maximal ideals. Suppose \\(I\\) is an ideal contained in \\(J(R)\\), \\(M\\) is a finitely generated \\(R\\)-module, \\(m_1,\\ldots,m_s\\in M\\), and the residue classes of \\(m_1,\\ldots,m_s\\) generate \\(M/IM\\) as an \\(R/I\\)-module. Which conclusion necessarily follows?",
      "Set \\(L=Rm_1+\\cdots+Rm_s\\). The hypothesis gives \\(M=L+IM\\). Thus the finitely generated module \\(Q=M/L\\) satisfies \\(IQ=Q\\). Nakayama's lemma gives \\(Q=0\\), so \\(M=L\\). The first and third conclusions fail for \\(R=\\mathbb Z/4\\mathbb Z\\), \\(I=(2)\\), \\(M=R/(2)\\), \\(s=1\\), and \\(m_1=\\bar1\\). The second conclusion fails for the same \\(R,I\\) with \\(M=R\\) and \\(m_1=1\\), since \\(IM=(2)\\ne0\\).",
      "\\(m_1,\\ldots,m_s\\) form a basis of \\(M\\).",
      "\\(IM=0\\).",
      "\\(M\\cong R^s\\).",
      "\\(m_1,\\ldots,m_s\\) generate \\(M\\)."
    ]
  },
  "comm-atiyah-01.ch02.q07": {
    "source": [
      "\\(k\\)를 체, \\(R=k[t]/(t^3)\\), \\(\\bar t=t+(t^3)\\)라 하자. 포함사상 \\(i:(\\bar t)\\hookrightarrow R\\)에 \\(N=R/(\\bar t^2)\\)를 텐서하여 얻는 사상 \\(i\\otimes\\operatorname{id}_N\\)의 핵과 상의 \\(k\\)-벡터공간 차원을 순서쌍으로 나타내면 무엇인가?",
      "일반적으로 \\(M\\otimes_RR/I\\cong M/IM\\)이다. 여기서 \\(I=(\\bar t^2)\\), \\(M=(\\bar t)\\)이므로 \\(IM=0\\)이다. 따라서 정의역은 \\((\\bar t)\\)와 동형이며 기저는 \\(\\bar t,\\bar t^2\\)이다. 유도된 사상은 \\(R/(\\bar t^2)\\)로의 자연스러운 사상으로, \\(\\bar t\\)는 영이 아닌 원소로 보내고 \\(\\bar t^2\\)는 0으로 보낸다. 따라서 핵과 상의 차원은 각각 1이다. 두 번째 보기는 핵을 누락했고, 세 번째 보기는 상을 누락했으며, 네 번째 보기는 정의역의 차원이 2라는 사실과 모순된다.",
      "\\((1,1)\\)",
      "\\((0,2)\\)",
      "\\((2,0)\\)",
      "\\((0,1)\\)"
    ],
    "en": [
      "Let \\(k\\) be a field, \\(R=k[t]/(t^3)\\), and \\(\\bar t=t+(t^3)\\). Tensor the inclusion \\(i:(\\bar t)\\hookrightarrow R\\) with \\(N=R/(\\bar t^2)\\). What is the ordered pair of \\(k\\)-vector space dimensions of the kernel and image of \\(i\\otimes\\operatorname{id}_N\\), respectively?",
      "In general, \\(M\\otimes_RR/I\\cong M/IM\\). Here \\(I=(\\bar t^2)\\) and \\(M=(\\bar t)\\), so \\(IM=0\\). The domain is therefore isomorphic to \\((\\bar t)\\), with basis \\(\\bar t,\\bar t^2\\). The induced map to \\(R/(\\bar t^2)\\) sends \\(\\bar t\\) to a nonzero element and \\(\\bar t^2\\) to zero. Both the kernel and image have dimension 1. The second option misses the kernel, the third misses the image, and the fourth contradicts the fact that the domain has dimension 2.",
      "\\((1,1)\\)",
      "\\((0,2)\\)",
      "\\((2,0)\\)",
      "\\((0,1)\\)"
    ]
  },
  "comm-atiyah-01.ch02.q08": {
    "source": [
      "유한 \\(\\mathbb Z\\)-가군의 짧은 완전열 \\(0\\to\\mathbb Z/4\\mathbb Z\\to B\\to\\mathbb Z/4\\mathbb Z\\to0\\)이 존재한다고 하자. 가능한 가운데 가군 \\(B\\)의 동형류 전체를 정확히 나열한 것은 무엇인가?",
      "완전성에 의해 \\(|B|=16\\)이다. 핵의 생성원 하나와 몫의 생성원의 원상 하나로 \\(B\\)를 생성할 수 있으므로 \\(B\\)는 최대 두 개의 생성원을 필요로 한다. 유한 생성 아벨군의 구조정리에 의해 가능한 동형류는 두 번째 보기에 나열된 세 가지뿐이다. 실제로 \\(\\mathbb Z/16\\mathbb Z\\)에서는 4가 생성하는 부분군, \\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)에서는 \\((2,1)\\)이 생성하는 부분군, \\((\\mathbb Z/4\\mathbb Z)^2\\)에서는 첫 번째 성분을 핵으로 선택하면 모두 핵과 몫이 위수 4인 순환군이다. 가운데 사례에서 몫은 \\((1,0)\\)의 잉여류가 생성한다. 첫 번째 보기는 가운데 사례를 누락한다. 세 번째 보기에 포함된 \\(\\mathbb Z/4\\mathbb Z\\oplus(\\mathbb Z/2\\mathbb Z)^2\\)는 생성원 세 개가 필요하며 가능한 다른 사례들도 누락한다. 네 번째 보기는 비분할 완전열을 배제하므로 틀리다.",
      "\\(\\mathbb Z/16\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/16\\mathbb Z\\), \\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus(\\mathbb Z/2\\mathbb Z)^2\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)만 가능하다."
    ],
    "en": [
      "Suppose there is a short exact sequence of finite \\(\\mathbb Z\\)-modules \\(0\\to\\mathbb Z/4\\mathbb Z\\to B\\to\\mathbb Z/4\\mathbb Z\\to0\\). Which option lists exactly all possible isomorphism classes of the middle module \\(B\\)?",
      "Exactness gives \\(|B|=16\\). A generator of the kernel together with a lift of a generator of the quotient generates \\(B\\), so at most two generators are needed. The structure theorem for finitely generated abelian groups leaves only the three classes in the second option. All three occur: choose the subgroup generated by 4 in \\(\\mathbb Z/16\\mathbb Z\\), the subgroup generated by \\((2,1)\\) in \\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), and the first summand in \\((\\mathbb Z/4\\mathbb Z)^2\\). In each case, both the kernel and quotient are cyclic of order 4. In the middle case, the residue class of \\((1,0)\\) generates the quotient. The first option omits the middle case. The third includes \\(\\mathbb Z/4\\mathbb Z\\oplus(\\mathbb Z/2\\mathbb Z)^2\\), which requires three generators, and also omits valid cases. The fourth incorrectly excludes nonsplit exact sequences.",
      "\\(\\mathbb Z/16\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/16\\mathbb Z\\), \\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus(\\mathbb Z/2\\mathbb Z)^2\\)",
      "Only \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\) is possible."
    ]
  },
  "comm-atiyah-01.ch02.q09": {
    "source": [
      "\\(k\\)를 체, \\(R=k[x,y]/(x,y)^3\\)라 하고 \\(\\mathfrak m=(\\bar x,\\bar y)\\)라 하자. \\(R\\)-가군 \\(M=\\mathfrak m\\oplus\\mathfrak m^2\\)를 생성하는 데 필요한 원소의 최소 개수를 정수로 입력하시오.",
      "\\(R\\)은 유일한 극대아이디얼 \\(\\mathfrak m\\)을 가진 국소환이고 \\(R/\\mathfrak m\\cong k\\)이다. \\(\\mathfrak mM=\\mathfrak m^2\\oplus\\mathfrak m^3=\\mathfrak m^2\\oplus0\\)이므로 \\(M/\\mathfrak mM\\cong(\\mathfrak m/\\mathfrak m^2)\\oplus\\mathfrak m^2\\)이다. 첫 번째 성분은 \\(\\bar x,\\bar y\\)의 잉여류를 기저로 가져 차원이 2이고, 두 번째 성분은 \\(\\bar x^2,\\bar x\\bar y,\\bar y^2\\)를 기저로 가져 차원이 3이다. 모든 생성집합은 이 5차원 몫벡터공간을 생성해야 한다. 반대로 Nakayama 보조정리에 의해 몫의 기저를 들어 올린 다섯 원소가 \\(M\\)을 생성한다. 따라서 최소 개수는 5이다."
    ],
    "en": [
      "Let \\(k\\) be a field, \\(R=k[x,y]/(x,y)^3\\), and \\(\\mathfrak m=(\\bar x,\\bar y)\\). Enter the minimum number of generators of the \\(R\\)-module \\(M=\\mathfrak m\\oplus\\mathfrak m^2\\).",
      "The ring \\(R\\) is local with unique maximal ideal \\(\\mathfrak m\\) and residue field \\(R/\\mathfrak m\\cong k\\). Since \\(\\mathfrak mM=\\mathfrak m^2\\oplus\\mathfrak m^3=\\mathfrak m^2\\oplus0\\), we have \\(M/\\mathfrak mM\\cong(\\mathfrak m/\\mathfrak m^2)\\oplus\\mathfrak m^2\\). The first summand has dimension 2, with basis given by the classes of \\(\\bar x,\\bar y\\). The second has dimension 3, with basis \\(\\bar x^2,\\bar x\\bar y,\\bar y^2\\). Every generating set must span this five-dimensional quotient. Conversely, by Nakayama's lemma, five lifts of a quotient basis generate \\(M\\). Hence the minimum is 5."
    ]
  }
});
