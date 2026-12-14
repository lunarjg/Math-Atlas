// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca26.altman.ch02.q01": {
    "source": [
      "\\(\\mathbb Z\\)에서 다음 중 극대 아이디얼이 아닌 소아이디얼은?",
      "영 아이디얼의 몫은 정역이지만 체는 아니다. \\((2)\\)와 \\((5)\\)의 몫은 체이고 \\((6)\\)의 몫에는 영인수가 있다.",
      "\\((2)\\)",
      "\\((5)\\)",
      "\\((0)\\)",
      "\\((6)\\)"
    ],
    "en": [
      "Which ideal of \\(\\mathbb Z\\) is prime but not maximal?",
      "The quotient by the zero ideal is a domain but not a field. The quotients by \\((2)\\) and \\((5)\\) are fields, whereas the quotient by \\((6)\\) has zero divisors.",
      "\\((2)\\)",
      "\\((5)\\)",
      "\\((0)\\)",
      "\\((6)\\)"
    ]
  },
  "ca26.altman.ch02.q02": {
    "source": [
      "체 \\(k\\)에 대해 \\(k[x,y]/(xy)\\)에서 소아이디얼인 것은?",
      "\\((x)\\)로 나눈 몫은 \\(k[y]\\)이다. 영아이디얼은 영인수 때문에 소가 아니며, \\((x^2)\\)는 \\(x\\)를 포함하지 않고 \\((x,y^2)\\)의 몫에는 멱영원이 있다.",
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((x,y^2)\\)"
    ],
    "en": [
      "Which ideal of \\(k[x,y]/(xy)\\) is prime, where \\(k\\) is a field?",
      "The quotient by \\((x)\\) is \\(k[y]\\). The zero ideal fails because of zero divisors; \\((x^2)\\) omits \\(x\\), and the quotient by \\((x,y^2)\\) has a nonzero nilpotent.",
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((x,y^2)\\)"
    ]
  },
  "ca26.altman.ch02.q03": {
    "source": [
      "체 \\(k\\)에 대해 \\(k\\times k[t]/(t^3)\\)의 서로 다른 소아이디얼은 몇 개인가? 답은 정수로 입력하라.",
      "곱환의 소아이디얼은 두 성분의 소아이디얼에서 각각 얻는다. 체는 영 소아이디얼 하나, 둘째 성분은 유일한 소아이디얼 \\((t)\\) 하나를 갖는다."
    ],
    "en": [
      "For a field \\(k\\), how many distinct prime ideals does \\(k\\times k[t]/(t^3)\\) have? Enter an integer.",
      "Prime ideals of a product ring come from either factor. The field has just its zero prime, and the second factor has just the prime \\((t)\\)."
    ]
  },
  "ca26.altman.ch02.q04": {
    "source": [
      "\\(\\mathbb F_3[x]\\)에서 \\(x^2+1\\)을 포함하는 소아이디얼에 대한 몫환의 원소 수는? 답은 정수로 입력하라.",
      "세 원소를 대입하면 근이 없으므로 이차식은 기약이다. 따라서 해당 소아이디얼은 유일하며 몫은 2차원 벡터공간이다."
    ],
    "en": [
      "How many elements are in the quotient of \\(\\mathbb F_3[x]\\) by a prime ideal containing \\(x^2+1\\)? Enter an integer.",
      "The quadratic has no root in the three-element field, so it is irreducible. The prime ideal is unique and its quotient has dimension two."
    ]
  },
  "ca26.altman.ch02.q05": {
    "source": [
      "단위원을 보존하는 환 준동형에 의한 소아이디얼의 역상은 항상 소아이디얼이다.",
      "역상은 단위원을 포함하지 않으며 곱이 역상에 속하면 한 인수도 역상에 속한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The inverse image of a prime ideal under a unital ring homomorphism is always prime.",
      "The inverse image omits the identity and satisfies the prime product condition.",
      "True",
      "False"
    ]
  },
  "ca26.altman.ch02.q06": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[x,y]/(xy)\\)라 하자. \\(x+y\\)를 가역화한 환의 최소 소아이디얼 수와 구조는?",
      "두 최소 소아이디얼은 모두 곱셈집합과 만나지 않는다. 국소화 후 \\((x)+(y)\\)는 단위원을 포함하고 교집합은 영이므로 중국인의 나머지 정리에 의해 두 Laurent 다항식환의 곱이다.",
      "하나, 정역",
      "둘, 정역",
      "하나, 체",
      "둘, 두 Laurent 다항식환의 곱"
    ],
    "en": [
      "Let \\(A=k[x,y]/(xy)\\) over a field \\(k\\). What are the number of minimal primes and the structure after inverting \\(x+y\\)?",
      "Both minimal primes avoid the multiplicative set. After localization their sum is the unit ideal and their intersection is zero, so the Chinese remainder theorem gives a product of two Laurent polynomial rings.",
      "One, a domain",
      "Two, a domain",
      "One, a field",
      "Two, a product of two Laurent polynomial rings"
    ]
  },
  "ca26.altman.ch02.q07": {
    "source": [
      "\\(A=k[x,y]\\)에서 \\(P=(x)\\), \\(Q=(x,y)\\)라 하자. \\(A_P\\)에서 \\(Q\\)의 확대와 \\(P\\)의 확대는 각각 무엇인가?",
      "\\(y\\)는 \\(P\\) 밖에 있어 가역이다. 따라서 \\(Q\\)의 확대는 전체 환이고 \\(P\\)의 확대는 국소환의 유일한 극대아이디얼이다.",
      "전체 환, 유일한 극대아이디얼",
      "둘 다 고유 소아이디얼",
      "영아이디얼, 전체 환",
      "둘 다 전체 환"
    ],
    "en": [
      "In \\(A=k[x,y]\\) let \\(P=(x)\\) and \\(Q=(x,y)\\). What are the extensions of \\(Q\\) and \\(P\\) to \\(A_P\\), respectively?",
      "Since \\(y\\) lies outside \\(P\\), it becomes a unit. Thus the extension of \\(Q\\) is the whole ring, while that of \\(P\\) is the unique maximal ideal.",
      "Whole ring, unique maximal ideal",
      "Both proper prime ideals",
      "Zero ideal, whole ring",
      "Both whole ring"
    ]
  },
  "ca26.altman.ch02.q08": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[t^2,t^3]\\subset k[t]=B\\)이다. \\(A\\)의 소아이디얼 \\((t^2,t^3)\\)을 \\(B\\)로 확대하면?",
      "확대는 \\((t^2)\\)이다. \\(t^2\\)는 속하지만 \\(t\\)는 속하지 않으므로 소가 아니다. 원래 몫은 \\(k\\)이다.",
      "\\((t)\\)이며 소이다",
      "\\((t^2)\\)이며 소가 아니다",
      "\\((t^3)\\)이며 소이다",
      "\\(B\\)이다"
    ],
    "en": [
      "For a field \\(k\\), let \\(A=k[t^2,t^3]\\subset k[t]=B\\). What happens when the prime ideal \\((t^2,t^3)\\) of \\(A\\) is extended to \\(B\\)?",
      "The extension is \\((t^2)\\), which contains \\(t^2\\) but not \\(t\\) and hence is not prime. The original quotient is \\(k\\).",
      "\\((t)\\), prime",
      "\\((t^2)\\), not prime",
      "\\((t^3)\\), prime",
      "\\(B\\)"
    ]
  },
  "ca26.altman.ch02.q09": {
    "source": [
      "\\(A=\\mathbb F_2[x,y]/(x^2+x,y^2+y)\\)에서 \\(x+y\\)를 가역화한 환의 소아이디얼 수는? 답은 정수로 입력하라.",
      "중국인의 나머지 정리로 네 점 \\((0,0),(0,1),(1,0),(1,1)\\)에 대응하는 네 체의 곱이다. 합이 1인 두 점만 남는다."
    ],
    "en": [
      "How many prime ideals remain in \\(A=\\mathbb F_2[x,y]/(x^2+x,y^2+y)\\) after inverting \\(x+y\\)? Enter an integer.",
      "The Chinese remainder theorem gives four field factors indexed by \\((0,0),(0,1),(1,0),(1,1)\\). Only the two points with sum 1 survive."
    ]
  },
  "ca26.altman.ch03.q01": {
    "source": [
      "\\(\\mathbb Z\\)에서 \\(\\sqrt{(72)}\\)는?",
      "\\(72=2^3\\cdot3^2\\)이므로 서로 다른 소인수의 곱이 근기를 생성한다.",
      "\\((6)\\)",
      "\\((12)\\)",
      "\\((36)\\)",
      "\\((72)\\)"
    ],
    "en": [
      "What is \\(\\sqrt{(72)}\\) in \\(\\mathbb Z\\)?",
      "Since \\(72=2^3\\cdot3^2\\), the product of its distinct prime factors generates the radical.",
      "\\((6)\\)",
      "\\((12)\\)",
      "\\((36)\\)",
      "\\((72)\\)"
    ]
  },
  "ca26.altman.ch03.q02": {
    "source": [
      "임의의 가환 단위원환에서 아이디얼 \\(I,J\\)에 대해 항상 성립하는 것은?",
      "\\(IJ\\subseteq I\\cap J\\)이고 두 근기에 속하는 원소의 적당한 두 거듭제곱을 곱하면 \\(IJ\\)에 속한다.",
      "\\(\\sqrt{I+J}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt{IJ}=I\\cap J\\)",
      "\\(\\sqrt{IJ}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt I=I\\)"
    ],
    "en": [
      "Which identity always holds for ideals \\(I,J\\) in a commutative ring with identity?",
      "We have \\(IJ\\subseteq I\\cap J\\), and multiplying suitable powers of an element in both radicals puts a power in \\(IJ\\).",
      "\\(\\sqrt{I+J}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt{IJ}=I\\cap J\\)",
      "\\(\\sqrt{IJ}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt I=I\\)"
    ]
  },
  "ca26.altman.ch03.q03": {
    "source": [
      "\\(\\mathbb F_5[t]/(t^4)\\)의 멱영근기의 \\(\\mathbb F_5\\) 차원은? 답은 정수로 입력하라.",
      "상수항이 영인 원소가 정확히 멱영원이며 기저는 \\(t,t^2,t^3\\)이다."
    ],
    "en": [
      "What is the \\(\\mathbb F_5\\)-dimension of the nilradical of \\(\\mathbb F_5[t]/(t^4)\\)? Enter an integer.",
      "Exactly the elements with zero constant term are nilpotent; a basis is \\(t,t^2,t^3\\)."
    ]
  },
  "ca26.altman.ch03.q04": {
    "source": [
      "\\(k[x,y]/(x^3,y^4)\\)에서 멱영근기 \\(N\\)에 대해 \\(N^m=0\\)인 최소 양의 정수 \\(m\\)은?",
      "\\(N=(x,y)\\)이며 살아남는 최대 총차수 단항식은 \\(x^2y^3\\)이다. 총차수 6 이상은 모두 사라진다."
    ],
    "en": [
      "In \\(k[x,y]/(x^3,y^4)\\), where \\(k\\) is a field, what is the least positive integer \\(m\\) such that the nilradical \\(N\\) satisfies \\(N^m=0\\)?",
      "Here \\(N=(x,y)\\). The highest-degree surviving monomial is \\(x^2y^3\\); every monomial of total degree at least 6 vanishes."
    ]
  },
  "ca26.altman.ch03.q05": {
    "source": [
      "근기 아이디얼들의 임의의 교집합은 근기 아이디얼이다.",
      "어떤 거듭제곱이 교집합에 속하면 각 근기 아이디얼에 속하므로 원소 자체도 각각에 속한다.",
      "참",
      "거짓"
    ],
    "en": [
      "An arbitrary intersection of radical ideals is radical.",
      "If a power lies in the intersection, it lies in every radical ideal, so the element itself lies in each one.",
      "True",
      "False"
    ]
  },
  "ca26.altman.ch03.q06": {
    "source": [
      "체 \\(k\\)에 대해 \\(I_n=(t^n)\\), \\(n\\ge1\\)을 \\(k[t]\\)의 아이디얼이라 하자. \\(\\sqrt{\\bigcap_n I_n}\\)과 \\(\\bigcap_n\\sqrt{I_n}\\)은 각각?",
      "영이 아닌 다항식은 유한한 \\(t\\)-차수만 가지므로 교집합은 영이다. 각 근기는 \\((t)\\)이다.",
      "\\((t),(t)\\)",
      "\\((0),(t)\\)",
      "\\((t),(0)\\)",
      "\\((0),(0)\\)"
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(I_n=(t^n)\\) for \\(n\\ge1\\) in \\(k[t]\\). What are \\(\\sqrt{\\bigcap_n I_n}\\) and \\(\\bigcap_n\\sqrt{I_n}\\), respectively?",
      "A nonzero polynomial has finite order of vanishing at \\(t=0\\), so the intersection is zero. Each individual radical is \\((t)\\).",
      "\\((t),(t)\\)",
      "\\((0),(t)\\)",
      "\\((t),(0)\\)",
      "\\((0),(0)\\)"
    ]
  },
  "ca26.altman.ch03.q07": {
    "source": [
      "\\(\\varphi:\\mathbb Q[x,y]\\to\\mathbb Q[t]\\)가 \\(x\\mapsto t^2,\\ y\\mapsto t\\)를 만족할 때 \\(\\varphi^{-1}(\\sqrt{((t^2-1)^2)})\\)는?",
      "\\(t^2-1\\)은 서로 다른 일차 인자의 곱이므로 주어진 근기는 \\((t^2-1)\\)이다. 합성사상 \\(\\mathbb Q[x,y]\\to\\mathbb Q[t]/(t^2-1)\\)은 \\(x=1\\)과 \\(y^2=1\\)을 강제하는 몫을 유도하며 그 몫은 \\(\\mathbb Q[y]/(y^2-1)\\)이다.",
      "\\((x-y^2)\\)",
      "\\((x-1,(y^2-1)^2)\\)",
      "\\((x-1,y-1)\\)",
      "\\((x-1,y^2-1)\\)"
    ],
    "en": [
      "If \\(\\varphi:\\mathbb Q[x,y]\\to\\mathbb Q[t]\\) sends \\(x\\mapsto t^2,\\ y\\mapsto t\\), what is \\(\\varphi^{-1}(\\sqrt{((t^2-1)^2)})\\)?",
      "The radical is \\((t^2-1)\\) because \\(t^2-1\\) is a product of distinct linear factors. The composite map to \\(\\mathbb Q[t]/(t^2-1)\\) imposes \\(x=1\\) and \\(y^2=1\\), giving the isomorphic quotient \\(\\mathbb Q[y]/(y^2-1)\\).",
      "\\((x-y^2)\\)",
      "\\((x-1,(y^2-1)^2)\\)",
      "\\((x-1,y-1)\\)",
      "\\((x-1,y^2-1)\\)"
    ]
  },
  "ca26.altman.ch03.q08": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[x,y]\\)에서 근기 아이디얼 \\(I=(y)\\)와 \\(J=(y-x^2)\\)의 합에 대한 올바른 판정은?",
      "각 몫은 \\(k[x]\\)이므로 두 아이디얼은 소이다. 합은 \\((y,x^2)\\)이고 몫에서 \\(x\\)는 영이 아닌 멱영원이다. 근기는 \\((x,y)\\)이다.",
      "합은 근기가 아니며 근기는 \\((x,y)\\)",
      "합은 소아이디얼",
      "합은 전체 환",
      "합의 근기는 \\((y)\\)"
    ],
    "en": [
      "Let \\(k\\) be a field. In \\(A=k[x,y]\\), which statement about the sum of the radical ideals \\(I=(y)\\) and \\(J=(y-x^2)\\) is correct?",
      "Each quotient is \\(k[x]\\), so both ideals are prime. Their sum is \\((y,x^2)\\), and the image of \\(x\\) is nonzero nilpotent. The radical is \\((x,y)\\).",
      "The sum is not radical and its radical is \\((x,y)\\)",
      "The sum is prime",
      "The sum is the whole ring",
      "The radical of the sum is \\((y)\\)"
    ]
  },
  "ca26.altman.ch03.q09": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[x,y]/(x^2y^3)\\)에서 멱영근기 \\(N\\)을 구하고 \\(N^m=0\\)인 최소 양의 정수 \\(m\\)을 입력하라.",
      "\\(k[x,y]\\)의 유일인수분해로 근기는 \\((xy)\\)이다. \\((xy)^2=x^2y^2\\)는 원래 아이디얼에 속하지 않지만 \\((xy)^3\\)은 속한다."
    ],
    "en": [
      "Let \\(k\\) be a field. Find the nilradical \\(N\\) of \\(A=k[x,y]/(x^2y^3)\\) and enter the least positive integer \\(m\\) with \\(N^m=0\\).",
      "Unique factorization in \\(k[x,y]\\) gives radical \\((xy)\\). The element \\((xy)^2=x^2y^2\\) is not in the original ideal, but \\((xy)^3\\) is."
    ]
  }
});
