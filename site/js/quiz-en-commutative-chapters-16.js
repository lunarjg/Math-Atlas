// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca16.altman.ch17.q01": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x)\\)에서 연관 소 아이디얼은? 여기서 \\(k\\)는 체이다.",
      "\\(M\\)은 \\(k[y]\\) 위 자유 계수 1 모듈이므로 모든 비영 원소의 소멸자는 \\((x)\\)이다.",
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((y)\\)",
      "\\((x,y)\\)"
    ],
    "en": [
      "For \\(R=k[x,y]\\) and \\(M=R/(x)\\), which prime is associated? Here \\(k\\) is a field.",
      "Every nonzero element has annihilator \\((x)\\) since \\(M\\) is free of rank one over \\(k[y]\\).",
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((y)\\)",
      "\\((x,y)\\)"
    ]
  },
  "ca16.altman.ch17.q02": {
    "source": [
      "\\(R=k[t]\\)에서 \\(R/(t^2(t-1)^3)\\)의 서로 다른 연관 소 아이디얼 개수는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
      "중국인의 나머지 정리로 두 일차 소 아이디얼의 거듭제곱 몫으로 분해된다. 각각 하나의 연관 소 아이디얼을 갖는다."
    ],
    "en": [
      "How many distinct associated primes does \\(R/(t^2(t-1)^3)\\) have over \\(R=k[t]\\)? Here \\(k\\) is a field. Enter an integer.",
      "The Chinese remainder theorem splits the module into two prime-power quotients, each with one associated prime."
    ]
  },
  "ca16.altman.ch17.q03": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\)에서 \\(\\bar x\\)의 소멸자는? 여기서 \\(k\\)는 체이다.",
      "아이디얼 몫 \\((x^2,xy):x=(x,y)\\)이다.",
      "\\((x)\\)",
      "\\((y)\\)",
      "\\((x^2,xy)\\)",
      "\\((x,y)\\)"
    ],
    "en": [
      "What is the annihilator of \\(\\bar x\\) in \\(M=R/(x^2,xy)\\) over \\(R=k[x,y]\\)? Here \\(k\\) is a field.",
      "The ideal quotient \\((x^2,xy):x\\) equals \\((x,y)\\).",
      "\\((x)\\)",
      "\\((y)\\)",
      "\\((x^2,xy)\\)",
      "\\((x,y)\\)"
    ]
  },
  "ca16.altman.ch17.q04": {
    "source": [
      "\\(R\\)이 정역이고 \\(M\\)이 비영 자유 \\(R\\)-모듈이면 \\(\\operatorname{Ass}_R M=\\{(0)\\}\\)이다.",
      "모든 비영 벡터는 비영 좌표를 가지며 그 좌표의 소멸자는 영 아이디얼이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(R\\) is a domain and \\(M\\) is a nonzero free \\(R\\)-module, then \\(\\operatorname{Ass}_R M=\\{(0)\\}\\).",
      "Every nonzero vector has a nonzero coordinate with zero annihilator.",
      "True",
      "False"
    ]
  },
  "ca16.altman.ch17.q05": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[x,y]\\), \\(M=R/(xy)\\)라 하자. 다음 중 \\(M\\)에서 곱셈이 단사인 원소는?",
      "\\((xy)=(x)\\cap(y)\\)이므로 두 소 아이디얼의 합집합 밖에 있는 \\(x+y\\)만 가능하다.",
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(xy\\)"
    ],
    "en": [
      "Which element acts injectively by multiplication on \\(M=R/(xy)\\) over \\(R=k[x,y]\\)? Here \\(k\\) is a field.",
      "Since \\((xy)=(x)\\cap(y)\\), only \\(x+y\\) lies outside the union of the two primes.",
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(xy\\)"
    ]
  },
  "ca16.altman.ch17.q06": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[x,y,z]\\), \\(I=(x^2,xy)\\), \\(\\mathfrak p=(x,z)\\)라 하자. \\(R_{\\mathfrak p}\\) 위 모듈 \\((R/I)_{\\mathfrak p}\\)의 연관 소 아이디얼 집합은?",
      "\\(y\\notin\\mathfrak p\\)이므로 \\(I R_{\\mathfrak p}=xR_{\\mathfrak p}\\)이다. 이 소 아이디얼로 나눈 몫은 정역이므로 연관 소 아이디얼은 \\(xR_{\\mathfrak p}\\) 하나뿐이다. 특히 극대 아이디얼 \\(\\mathfrak p R_{\\mathfrak p}\\)과는 다르다.",
      "\\(\\{xR_{\\mathfrak p}\\}\\)",
      "\\(\\{\\mathfrak p R_{\\mathfrak p}\\}\\)",
      "\\(\\{xR_{\\mathfrak p},\\mathfrak p R_{\\mathfrak p}\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "Let \\(R=k[x,y,z]\\) over a field \\(k\\), \\(I=(x^2,xy)\\), and \\(\\mathfrak p=(x,z)\\). What is the associated-prime set of \\((R/I)_{\\mathfrak p}\\) as an \\(R_{\\mathfrak p}\\)-module?",
      "Because \\(y\\notin\\mathfrak p\\), the element \\(y\\) becomes a unit and \\(I R_{\\mathfrak p}=xR_{\\mathfrak p}\\). The quotient by this prime is a domain, so its only associated prime as an \\(R_{\\mathfrak p}\\)-module is \\(xR_{\\mathfrak p}\\), not the maximal ideal.",
      "\\(\\{xR_{\\mathfrak p}\\}\\)",
      "\\(\\{\\mathfrak p R_{\\mathfrak p}\\}\\)",
      "\\(\\{xR_{\\mathfrak p},\\mathfrak p R_{\\mathfrak p}\\}\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "ca16.altman.ch17.q07": {
    "source": [
      "\\(R=k[x,y]_{(x,y)}\\), \\(M=R/(x^3,x^2y,y^2)\\)에서 socle \\(0:_M(x,y)\\)의 \\(k\\)-차원은? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
      "표준 단항식은 \\(1,x,x^2,y,xy\\)이다. 두 변수 모두로 곱해 영이 되는 기저 원소는 \\(x^2,xy\\)뿐이며 다른 항의 곱은 상쇄되지 않는다."
    ],
    "en": [
      "For \\(R=k[x,y]_{(x,y)}\\) and \\(M=R/(x^3,x^2y,y^2)\\), find the \\(k\\)-dimension of the socle \\(0:_M(x,y)\\). Here \\(k\\) is a field. Enter an integer.",
      "The standard monomials are \\(1,x,x^2,y,xy\\). Only \\(x^2,xy\\) are killed by both variables, and the other products cannot cancel."
    ]
  },
  "ca16.altman.ch17.q08": {
    "source": [
      "\\(R=k[u,v]\\), \\(M=R/(u^2v,uv^2)\\)에 대해 \\(\\operatorname{Ass}_R M\\)은? 여기서 \\(k\\)는 체이다.",
      "\\((\\overline{uv})\\cong R/(u,v)\\)이고 그 몫은 \\(R/(uv)\\)이다. 후자의 연관 소 아이디얼은 \\((u),(v)\\)이며 이들은 원래 모듈의 최소 지지 소 아이디얼이므로 연관된다. 완전열로 다른 후보는 없다.",
      "\\(\\{(u),(v)\\}\\)",
      "\\(\\{(u,v)\\}\\)",
      "\\(\\{(u),(v),(u,v)\\}\\)",
      "\\(\\{(u),(u,v)\\}\\)"
    ],
    "en": [
      "For \\(R=k[u,v]\\) and \\(M=R/(u^2v,uv^2)\\), what is \\(\\operatorname{Ass}_R M\\)? Here \\(k\\) is a field.",
      "The submodule \\((\\overline{uv})\\cong R/(u,v)\\) has quotient \\(R/(uv)\\). The latter has associated primes \\((u),(v)\\), which are minimal in the original support and hence associated. The exact sequence excludes all others.",
      "\\(\\{(u),(v)\\}\\)",
      "\\(\\{(u,v)\\}\\)",
      "\\(\\{(u),(v),(u,v)\\}\\)",
      "\\(\\{(u),(u,v)\\}\\)"
    ]
  },
  "ca16.altman.ch17.q09": {
    "source": [
      "\\(R=k[x,y]\\), \\(M=R/(x^2,xy(y-1))\\), \\(f=x+y\\)라 하자. \\(f\\)로 곱하는 사상 \\(M\\to M\\)의 핵의 서로 다른 연관 소 아이디얼 수는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
      "부분모듈 \\((\\bar x)\\)는 \\(R/(x,y(y-1))\\)와 동형이고, 중국인의 나머지 정리로 연관 소 아이디얼이 \\((x,y),(x,y-1)\\)이다. 그 몫 \\(R/(x)\\)의 유일한 연관 소 아이디얼 \\((x)\\)도 \\(M\\)의 최소 지지 소 아이디얼이어서 연관된다. 완전열로 다른 후보는 없다. 곱셈의 핵의 연관 소 아이디얼은 \\(M\\)의 연관 소 아이디얼 중 \\(f\\)를 포함하는 것인데, 목록에서 \\((x,y)\\) 하나뿐이다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\), \\(M=R/(x^2,xy(y-1))\\), and \\(f=x+y\\). How many distinct prime ideals are associated to the kernel of multiplication by \\(f\\) on \\(M\\)? Here \\(k\\) is a field. Enter an integer.",
      "The submodule \\((\\bar x)\\) is isomorphic to \\(R/(x,y(y-1))\\), whose associated primes are \\((x,y),(x,y-1)\\) by CRT. The quotient \\(R/(x)\\) contributes \\((x)\\), a minimal prime in the support of \\(M\\); the exact sequence allows no further primes. A prime is associated to the kernel precisely when it is associated to \\(M\\) and contains \\(f\\), as seen by taking an element with that annihilator. Only \\((x,y)\\) qualifies."
    ]
  },
  "ca16.altman.ch19.q01": {
    "source": [
      "\\(R=k[t]\\)에서 \\(R/(t^4)\\)의 모듈 길이는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
      "\\(t\\)의 거듭제곱 여과의 네 인자가 모두 \\(R/(t)\\)이다."
    ],
    "en": [
      "What is the module length of \\(R/(t^4)\\) over \\(R=k[t]\\)? Here \\(k\\) is a field. Enter an integer.",
      "The filtration by powers of \\(t\\) has four factors isomorphic to \\(R/(t)\\)."
    ]
  },
  "ca16.altman.ch19.q02": {
    "source": [
      "짧은 완전열 \\(0\\to A\\to B\\to C\\to0\\)에서 \\(\\ell(B)=7\\), \\(\\ell(C)=3\\)이면 \\(\\ell(A)\\)는?",
      "길이 가법성으로 \\(7-3=4\\)이다.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(7\\)",
      "\\(10\\)"
    ],
    "en": [
      "In a short exact sequence \\(0\\to A\\to B\\to C\\to0\\), if \\(\\ell(B)=7\\) and \\(\\ell(C)=3\\), what is \\(\\ell(A)\\)?",
      "Length additivity gives \\(7-3=4\\).",
      "\\(3\\)",
      "\\(4\\)",
      "\\(7\\)",
      "\\(10\\)"
    ]
  },
  "ca16.altman.ch19.q03": {
    "source": [
      "\\(R=\\mathbb R[t]\\)에서 \\(R/(t^2+1)\\)의 \\(R\\)-모듈 길이는?",
      "다항식이 실수 위 기약이므로 몫은 단순 모듈이다. 실수 벡터공간 차원과 길이는 다르다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)",
      "\\(\\infty\\)"
    ],
    "en": [
      "What is the \\(R\\)-module length of \\(R/(t^2+1)\\) for \\(R=\\mathbb R[t]\\)?",
      "The polynomial is irreducible over the reals, so the quotient is simple. Real vector-space dimension is not module length.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)",
      "\\(\\infty\\)"
    ]
  },
  "ca16.altman.ch19.q04": {
    "source": [
      "모든 유한 길이 모듈의 모든 부분모듈은 유한 길이를 갖는다.",
      "부분모듈의 엄격한 사슬은 원래 모듈의 사슬이므로 길이가 유계이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every submodule of a finite-length module has finite length.",
      "Every strict chain in the submodule is a chain in the original module, so its length is bounded.",
      "True",
      "False"
    ]
  },
  "ca16.altman.ch19.q05": {
    "source": [
      "\\(R=k[x,y]\\) 위 모듈 중 유한 길이를 갖는 것은? 여기서 \\(k\\)는 체이다.",
      "\\(R/(x,y)^2\\)는 유한 차원 \\(k\\)-벡터공간이다. 나머지는 다항식환의 무한 엄격 사슬을 포함하거나 그 환으로 전사한다.",
      "\\(R\\)",
      "\\(R/(x)\\)",
      "\\(R/(xy)\\)",
      "\\(R/(x,y)^2\\)"
    ],
    "en": [
      "Which module over \\(R=k[x,y]\\) has finite length? Here \\(k\\) is a field.",
      "\\(R/(x,y)^2\\) is finite-dimensional over \\(k\\). Each other module is or surjects onto a polynomial ring with an infinite strict chain.",
      "\\(R\\)",
      "\\(R/(x)\\)",
      "\\(R/(xy)\\)",
      "\\(R/(x,y)^2\\)"
    ]
  },
  "ca16.altman.ch19.q06": {
    "source": [
      "\\(R=\\mathbb Q[t]\\)에서 \\(M=R/((t^2+1)^3(t-2)^2)\\)이다. \\(t^4-1\\)을 곱하는 사상 \\(M\\to M\\)의 상의 \\(R\\)-모듈 길이는? 답은 정수로 입력하라.",
      "중국인의 나머지 정리로 두 기약 인자에 대응하는 성분으로 나눈다. \\(t^4-1=(t^2+1)(t^2-1)\\)은 \\(t^2+1\\)로 정확히 한 번 나누어지고 \\(t=2\\)에서는 영이 아니다. 첫 성분의 상은 길이 \\(3-1=2\\), 두 번째 성분에서는 곱셈이 가역이라 상의 길이가 \\(2\\)이다."
    ],
    "en": [
      "For \\(R=\\mathbb Q[t]\\) and \\(M=R/((t^2+1)^3(t-2)^2)\\), find the \\(R\\)-module length of the image of multiplication by \\(t^4-1\\) on \\(M\\). Enter an integer.",
      "CRT splits the module into the two prime-power components. The polynomial \\(t^4-1=(t^2+1)(t^2-1)\\) has valuation one at \\(t^2+1\\) and valuation zero at \\(t-2\\). Its image in the first component has length \\(3-1=2\\) and the second component is unchanged, giving total length \\(4\\)."
    ]
  },
  "ca16.altman.ch19.q07": {
    "source": [
      "\\(R=k[x,y]\\), \\(I=(x^2,y)\\), \\(J=(x,y^3)\\)이다. \\(R/(I\\cap J)\\)의 \\(R\\)-모듈 길이는? 여기서 \\(k\\)는 체이다.",
      "자연스러운 완전열 \\(0\\to R/(I\\cap J)\\to R/I\\oplus R/J\\to R/(I+J)\\to 0\\)을 쓴다. 두 몫의 길이는 \\(2,3\\)이고 \\(I+J=(x,y)\\)이므로 마지막 길이는 \\(1\\)이다. 길이는 \\(2+3-1=4\\)이다.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]\\), \\(I=(x^2,y)\\), and \\(J=(x,y^3)\\). What is the \\(R\\)-module length of \\(R/(I\\cap J)\\)? Here \\(k\\) is a field.",
      "Use the exact sequence \\(0\\to R/(I\\cap J)\\to R/I\\oplus R/J\\to R/(I+J)\\to 0\\). The two summands have lengths \\(2,3\\), and \\(I+J=(x,y)\\) gives final length \\(1\\). Thus the length is \\(2+3-1=4\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)"
    ]
  },
  "ca16.altman.ch19.q08": {
    "source": [
      "\\(R=k[x,y]\\), \\(I=(x,y)^2\\), \\(J=(x-1,y)^3\\)이다. \\(R/(I\\cap J)\\)의 길이는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
      "두 아이디얼은 서로소이다. 각 국소 성분의 잉여체는 \\(k\\)이며 차수 2 미만과 3 미만의 단항식 수가 각각 3과 6이다. 길이 합은 9이다."
    ],
    "en": [
      "Let \\(R=k[x,y]\\), \\(I=(x,y)^2\\), and \\(J=(x-1,y)^3\\). Find the length of \\(R/(I\\cap J)\\). Here \\(k\\) is a field. Enter an integer.",
      "The ideals are comaximal. Both local factors have residue field \\(k\\), and their monomial bases of degrees below 2 and 3 have sizes 3 and 6. The sum is 9."
    ]
  },
  "ca16.altman.ch19.q09": {
    "source": [
      "국소환 \\((R,\\mathfrak m)\\) 위 유한 길이 모듈 \\(M\\)에서 \\(\\ell(M)=\\dim_{R/\\mathfrak m}(M/\\mathfrak m M)\\)이다. 반드시 성립하는 것은?",
      "몫은 잉여체 위 벡터공간이므로 그 길이는 주어진 차원이다. 길이 가법성으로 \\(\\ell(\\mathfrak m M)=0\\)이므로 \\(\\mathfrak m M=0\\)이다.",
      "\\(M=0\\)",
      "\\(\\mathfrak m M=0\\)",
      "\\(M\\cong R\\)",
      "\\(\\mathfrak m=0\\)"
    ],
    "en": [
      "For a finite-length module \\(M\\) over a local ring \\((R,\\mathfrak m)\\), suppose \\(\\ell(M)=\\dim_{R/\\mathfrak m}(M/\\mathfrak m M)\\). What must hold?",
      "The quotient has length equal to its residue-field dimension. Additivity gives \\(\\ell(\\mathfrak m M)=0\\), hence \\(\\mathfrak m M=0\\).",
      "\\(M=0\\)",
      "\\(\\mathfrak m M=0\\)",
      "\\(M\\cong R\\)",
      "\\(\\mathfrak m=0\\)"
    ]
  }
});
