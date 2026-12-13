// English presentation for the Eisenbud chapter battles.
'use strict';
MA.quizEnglish.register({
  "comm-eisenbud-01.ch03.q01": {
    "source": [
      "체 \\(k\\)에 대하여 \\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\)라 하자. \\(M\\)에서 \\(x\\)의 잉여류의 소멸자 아이디얼은 무엇인가?",
      "\\(fx\\in(x^2,xy)=x(x,y)\\)일 필요충분조건은 \\(f\\in(x,y)\\)이다. 따라서 \\(\\operatorname{Ann}_R(\\bar x)=(x,y)\\)이며, 이는 \\(M\\)의 관련 소아이디얼이다.",
      "\\((x)\\)",
      "\\((x,y)\\)",
      "\\((y)\\)",
      "\\((x^2,xy)\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]\\) for a field \\(k\\), and let \\(M=R/(x^2,xy)\\). What is the annihilator ideal of the residue class of \\(x\\) in \\(M\\)?",
      "We have \\(fx\\in(x^2,xy)=x(x,y)\\) if and only if \\(f\\in(x,y)\\). Hence \\(\\operatorname{Ann}_R(\\bar x)=(x,y)\\), which is an associated prime of \\(M\\).",
      "\\((x)\\)",
      "\\((x,y)\\)",
      "\\((y)\\)",
      "\\((x^2,xy)\\)"
    ]
  },
  "comm-eisenbud-01.ch03.q02": {
    "source": [
      "\\(R=k[x,y]\\)에서 \\(I=(x^2,y)\\)라 하자. \\(I\\)에 대한 올바른 설명은 무엇인가?",
      "\\(R/I\\cong k[x]/(x^2)\\)이다. 이 몫환의 모든 영인자는 멱영원이고, \\(\\sqrt I=(x,y)\\)이다. 따라서 \\(I\\)는 \\((x,y)\\)-일차 아이디얼이지만 소아이디얼은 아니다.",
      "\\(I\\)는 소아이디얼이다.",
      "\\(I\\)는 \\((x)\\)-일차 아이디얼이다.",
      "\\(I\\)는 \\((x,y)\\)-일차 아이디얼이지만 소아이디얼은 아니다.",
      "\\(I\\)는 일차 아이디얼이 아니다."
    ],
    "en": [
      "Let \\(I=(x^2,y)\\) in \\(R=k[x,y]\\). Which statement about \\(I\\) is correct?",
      "We have \\(R/I\\cong k[x]/(x^2)\\). Every zero divisor in this quotient is nilpotent, and \\(\\sqrt I=(x,y)\\). Thus \\(I\\) is \\((x,y)\\)-primary but not prime.",
      "\\(I\\) is prime.",
      "\\(I\\) is \\((x)\\)-primary.",
      "\\(I\\) is \\((x,y)\\)-primary but not prime.",
      "\\(I\\) is not primary."
    ]
  },
  "comm-eisenbud-01.ch03.q03": {
    "source": [
      "\\(\\mathbb Z\\)-가군 \\(M=\\mathbb Z/72\\mathbb Z\\oplus\\mathbb Z/25\\mathbb Z\\)의 서로 다른 관련 소아이디얼은 몇 개인가?",
      "유한 순환 \\(\\mathbb Z\\)-가군 \\(\\mathbb Z/n\\mathbb Z\\)의 관련 소아이디얼은 \\(n\\)의 소인수에 대응한다. \\(72=2^3\\cdot3^2\\), \\(25=5^2\\)이므로 직접합의 관련 소아이디얼은 \\((2),(3),(5)\\)이다."
    ],
    "en": [
      "How many distinct associated prime ideals does the \\(\\mathbb Z\\)-module \\(M=\\mathbb Z/72\\mathbb Z\\oplus\\mathbb Z/25\\mathbb Z\\) have?",
      "The associated primes of a finite cyclic \\(\\mathbb Z\\)-module \\(\\mathbb Z/n\\mathbb Z\\) correspond to the prime divisors of \\(n\\). Since \\(72=2^3\\cdot3^2\\) and \\(25=5^2\\), the associated primes of the direct sum are \\((2),(3),(5)\\)."
    ]
  },
  "comm-eisenbud-01.ch03.q04": {
    "source": [
      "뇌터 환 \\(R\\)의 유한 생성 가군 \\(M\\)에서 지지집합 \\(\\operatorname{Supp}_R(M)\\)의 모든 극소 원소는 \\(M\\)의 관련 소아이디얼이다.",
      "유한 생성 가군의 지지집합은 \\(V(\\operatorname{Ann}_R M)\\)이다. 뇌터 환 위의 유한 생성 가군에 대한 관련 소아이디얼 정리에 의해 지지집합의 모든 극소 소아이디얼은 관련 소아이디얼이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(M\\) be a finitely generated module over a Noetherian ring \\(R\\). Every minimal element of \\(\\operatorname{Supp}_R(M)\\) is an associated prime of \\(M\\).",
      "The support of a finitely generated module is \\(V(\\operatorname{Ann}_R M)\\). The associated-prime theorem for finitely generated modules over Noetherian rings implies that every minimal prime in the support is associated.",
      "True",
      "False"
    ]
  },
  "comm-eisenbud-01.ch03.q05": {
    "source": [
      "\\(R=k[x,y]\\), \\(I=(xy)\\)라 하자. 다음 중 \\(R/I\\)에서 영인자가 아닌 원소는 무엇인가?",
      "\\(I=(x)\\cap(y)\\)는 극소 일차 분해이다. 따라서 영인자들의 집합은 관련 소아이디얼 \\((x)/I\\)와 \\((y)/I\\)의 합집합이다. \\(x+y\\)는 어느 쪽에도 속하지 않으므로 영인자가 아니다.",
      "\\(\\bar x\\)",
      "\\(\\overline{y^2}\\)",
      "\\(\\overline{x+y}\\)",
      "\\(\\overline{x^2}\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]\\) and \\(I=(xy)\\). Which of the following elements is not a zero divisor in \\(R/I\\)?",
      "The decomposition \\(I=(x)\\cap(y)\\) is a minimal primary decomposition. Thus the set of zero divisors is the union of the associated primes \\((x)/I\\) and \\((y)/I\\). Since \\(x+y\\) belongs to neither prime, its residue class is not a zero divisor.",
      "\\(\\bar x\\)",
      "\\(\\overline{y^2}\\)",
      "\\(\\overline{x+y}\\)",
      "\\(\\overline{x^2}\\)"
    ]
  },
  "comm-eisenbud-01.ch03.q06": {
    "source": [
      "\\(R=k[x,y]\\)에서 \\(I=(x^3,x^2y)\\)라 하자. 다음 중 \\(I\\)의 극소 일차 분해는 무엇인가?",
      "단항식 아이디얼의 교집합은 생성 단항식들의 최소공배수로 계산할 수 있다. \\((x^2)\\cap(x^3,y)=(x^3,x^2y)\\)이다. 첫 성분은 \\((x)\\)-일차이고 둘째 성분은 \\((x,y)\\)-일차이다. 두 성분 모두 생략할 수 없고 근기가 서로 다르므로 극소 일차 분해이다.",
      "\\((x)\\cap(x^3,y)\\)",
      "\\((x^2)\\cap(x^3,y)\\)",
      "\\((x^3)\\cap(x^2,y)\\)",
      "\\((x^2)\\cap(y)\\)"
    ],
    "en": [
      "Let \\(I=(x^3,x^2y)\\) in \\(R=k[x,y]\\). Which of the following is a minimal primary decomposition of \\(I\\)?",
      "Intersections of monomial ideals can be computed using least common multiples of their monomial generators. We obtain \\((x^2)\\cap(x^3,y)=(x^3,x^2y)\\). The first component is \\((x)\\)-primary and the second is \\((x,y)\\)-primary. Neither component is redundant, and their radicals are distinct.",
      "\\((x)\\cap(x^3,y)\\)",
      "\\((x^2)\\cap(x^3,y)\\)",
      "\\((x^3)\\cap(x^2,y)\\)",
      "\\((x^2)\\cap(y)\\)"
    ]
  },
  "comm-eisenbud-01.ch03.q07": {
    "source": [
      "\\(R=k[x,y,z]\\), \\(I=(x^2,xy,xz)\\)라 하자. \\(\\mathfrak m=(x,y,z)\\)에 대한 포화 아이디얼을 \\(J=I:\\mathfrak m^\\infty=\\bigcup_{n\\ge1}(I:\\mathfrak m^n)\\)라 정의한다. \\(\\dim_k(J/I)\\)를 구하여라.",
      "\\(I=(x)\\mathfrak m=(x)\\cap\\mathfrak m^2\\)이다. \\(\\mathfrak m x\\subset I\\)이므로 \\((x)\\subset J\\)이다. 반대로 \\(f\\in J\\)이면 어떤 \\(n\\)에 대하여 \\(y^nf\\in I\\subset(x)\\)이다. \\((x)\\)는 소아이디얼이고 \\(y\\notin(x)\\)이므로 \\(f\\in(x)\\)이다. 따라서 \\(J=(x)\\)이고, \\(J/I\\cong R/\\mathfrak m\\cong k\\)이다."
    ],
    "en": [
      "Let \\(R=k[x,y,z]\\), \\(I=(x^2,xy,xz)\\), and \\(\\mathfrak m=(x,y,z)\\). Define the saturation \\(J=I:\\mathfrak m^\\infty=\\bigcup_{n\\ge1}(I:\\mathfrak m^n)\\). Compute \\(\\dim_k(J/I)\\).",
      "We have \\(I=(x)\\mathfrak m=(x)\\cap\\mathfrak m^2\\). Since \\(\\mathfrak m x\\subset I\\), we obtain \\((x)\\subset J\\). Conversely, if \\(f\\in J\\), then \\(y^nf\\in I\\subset(x)\\) for some \\(n\\). As \\((x)\\) is prime and \\(y\\notin(x)\\), we have \\(f\\in(x)\\). Thus \\(J=(x)\\), and \\(J/I\\cong R/\\mathfrak m\\cong k\\)."
    ]
  },
  "comm-eisenbud-01.ch03.q08": {
    "source": [
      "\\(R=k[x,y]\\)에서 \\(I=(x^2,xy)\\)라 할 때, 모든 정수 \\(n\\ge1\\)에 대하여 \\(I=(x)\\cap Q_n\\)이 극소 일차 분해가 되고 \\(Q_n\\)들이 서로 다른 일차 아이디얼이 되도록 하는 선택은 무엇인가?",
      "\\(Q_n=(x^2,xy,y^n)\\)이면 근기가 극대 아이디얼 \\((x,y)\\)이므로 일차 아이디얼이다. 단항식 교집합을 계산하면 \\((x)\\cap Q_n=(x^2,xy,xy^n)=(x^2,xy)\\)이다. 두 성분은 서로 포함되지 않으며, \\(Q_n\\cap k[y]=(y^n)\\)이므로 서로 다르다. 이는 매장된 일차 성분의 비유일성을 보여 준다.",
      "\\(Q_n=(x,y^n)\\)",
      "\\(Q_n=(x^2,y^{n+1})\\)",
      "\\(Q_n=(x^2,xy,y^n)\\)",
      "\\(Q_n=(x^{n+2},xy,y^n)\\)"
    ],
    "en": [
      "Let \\(I=(x^2,xy)\\) in \\(R=k[x,y]\\). Which choice gives a minimal primary decomposition \\(I=(x)\\cap Q_n\\) for every integer \\(n\\ge1\\), with the primary ideals \\(Q_n\\) pairwise distinct?",
      "For \\(Q_n=(x^2,xy,y^n)\\), the radical is the maximal ideal \\((x,y)\\), so \\(Q_n\\) is primary. Computing the monomial intersection gives \\((x)\\cap Q_n=(x^2,xy,xy^n)=(x^2,xy)\\). Neither component contains the other, and the ideals are distinct because \\(Q_n\\cap k[y]=(y^n)\\). This demonstrates the nonuniqueness of embedded primary components.",
      "\\(Q_n=(x,y^n)\\)",
      "\\(Q_n=(x^2,y^{n+1})\\)",
      "\\(Q_n=(x^2,xy,y^n)\\)",
      "\\(Q_n=(x^{n+2},xy,y^n)\\)"
    ]
  },
  "comm-eisenbud-01.ch03.q09": {
    "source": [
      "\\(R=k[x,y,z]\\), \\(I=(x)\\cap(y,z)^2\\cap(x,y,z)^3\\), \\(\\mathfrak p=(y,z)\\)라 하자. \\(R_{\\mathfrak p}\\)-가군 \\((R/I)_{\\mathfrak p}\\)의 길이를 구하여라.",
      "\\(x\\notin\\mathfrak p\\)이므로 국소화하면 \\((x)\\)와 \\((x,y,z)^3\\)는 단위 아이디얼이 된다. 따라서 \\(I_{\\mathfrak p}=\\mathfrak p^2R_{\\mathfrak p}\\)이다. \\(R_{\\mathfrak p}\\)는 잉여체 \\(k(x)\\)를 갖는 2차원 정칙 국소환이다. 여과 \\(0\\subset\\mathfrak pR_{\\mathfrak p}/\\mathfrak p^2R_{\\mathfrak p}\\subset R_{\\mathfrak p}/\\mathfrak p^2R_{\\mathfrak p}\\)의 두 몫의 길이는 각각 2와 1이다. 따라서 전체 길이는 3이다."
    ],
    "en": [
      "Let \\(R=k[x,y,z]\\), \\(I=(x)\\cap(y,z)^2\\cap(x,y,z)^3\\), and \\(\\mathfrak p=(y,z)\\). Compute the length of \\((R/I)_{\\mathfrak p}\\) as an \\(R_{\\mathfrak p}\\)-module.",
      "Since \\(x\\notin\\mathfrak p\\), both \\((x)\\) and \\((x,y,z)^3\\) become unit ideals after localization. Hence \\(I_{\\mathfrak p}=\\mathfrak p^2R_{\\mathfrak p}\\). The ring \\(R_{\\mathfrak p}\\) is a two-dimensional regular local ring with residue field \\(k(x)\\). The filtration \\(0\\subset\\mathfrak pR_{\\mathfrak p}/\\mathfrak p^2R_{\\mathfrak p}\\subset R_{\\mathfrak p}/\\mathfrak p^2R_{\\mathfrak p}\\) has successive quotients of lengths 2 and 1. Thus the total length is 3."
    ]
  },
  "comm-eisenbud-01.ch07.q01": {
    "source": [
      "\\(R=k[x]_{(x)}\\)의 극대 아이디얼 \\((x)R\\)에 대한 완비화는 어느 환과 동형인가?",
      "모든 \\(n\\ge1\\)에 대하여 \\(R/(x^n)R\\cong k[x]/(x^n)\\)이다. 이 몫환들의 역극한은 형식적 멱급수환 \\(k[[x]]\\)이다.",
      "\\(k[x]\\)",
      "\\(k(x)\\)",
      "\\(k[[x]]\\)",
      "\\(k((x))\\)"
    ],
    "en": [
      "Which ring is isomorphic to the completion of \\(R=k[x]_{(x)}\\) with respect to its maximal ideal \\((x)R\\)?",
      "For every \\(n\\ge1\\), we have \\(R/(x^n)R\\cong k[x]/(x^n)\\). The inverse limit of these quotient rings is the formal power series ring \\(k[[x]]\\).",
      "\\(k[x]\\)",
      "\\(k(x)\\)",
      "\\(k[[x]]\\)",
      "\\(k((x))\\)"
    ]
  },
  "comm-eisenbud-01.ch07.q02": {
    "source": [
      "\\(f(T)=T^2-2\\)라 하자. \\(f(a)\\equiv0\\pmod{49}\\)이고 \\(a\\equiv3\\pmod7\\)인 정수 \\(a\\) 중 \\(0\\le a<49\\)를 만족하는 것을 구하여라.",
      "\\(a=3+7t\\)로 놓으면 \\(f(a)\\equiv7+42t=7(1+6t)\\pmod{49}\\)이다. 따라서 \\(1+6t\\equiv0\\pmod7\\), 즉 \\(t\\equiv1\\pmod7\\)이다. 원하는 값은 \\(a=10\\)이다. 또한 \\(f'(3)=6\\not\\equiv0\\pmod7\\)이므로 이 올림은 유일하다."
    ],
    "en": [
      "Let \\(f(T)=T^2-2\\). Find the integer \\(a\\) satisfying \\(0\\le a<49\\), \\(f(a)\\equiv0\\pmod{49}\\), and \\(a\\equiv3\\pmod7\\).",
      "Write \\(a=3+7t\\). Then \\(f(a)\\equiv7+42t=7(1+6t)\\pmod{49}\\). Hence \\(1+6t\\equiv0\\pmod7\\), so \\(t\\equiv1\\pmod7\\). The required value is \\(a=10\\). Moreover, \\(f'(3)=6\\not\\equiv0\\pmod7\\), so the lift is unique."
    ]
  },
  "comm-eisenbud-01.ch07.q03": {
    "source": [
      "\\(\\mathbb Z_5\\)를 5진 정수환이라 하자. 다음 중 \\(T^2+1\\)의 근 \\(a\\in\\mathbb Z_5\\)에 대한 올바른 설명은 무엇인가?",
      "잉여체 \\(\\mathbb F_5\\)에서 근은 2와 3이다. 두 근 모두에서 도함수 \\(2T\\)는 0이 아니다. Hensel 보조정리에 의해 각각 유일한 5진 정수 근으로 올라간다. 모든 5진 정수 근은 이 두 잉여류 중 하나로 환원되므로 정확히 두 근이 존재한다.",
      "근이 존재하지 않는다.",
      "정확히 한 근이 존재한다.",
      "정확히 두 근이 존재한다.",
      "무한히 많은 근이 존재한다."
    ],
    "en": [
      "Let \\(\\mathbb Z_5\\) denote the ring of 5-adic integers. Which statement about the roots \\(a\\in\\mathbb Z_5\\) of \\(T^2+1\\) is correct?",
      "The roots in the residue field \\(\\mathbb F_5\\) are 2 and 3. The derivative \\(2T\\) is nonzero at both roots. By Hensel's lemma, each lifts uniquely to a root in \\(\\mathbb Z_5\\). Every 5-adic integer root reduces to one of these two roots, so there are exactly two.",
      "There are no roots.",
      "There is exactly one root.",
      "There are exactly two roots.",
      "There are infinitely many roots."
    ]
  },
  "comm-eisenbud-01.ch07.q04": {
    "source": [
      "모든 완비 뇌터 국소환 \\((R,\\mathfrak m)\\)에서, 임의의 다항식 \\(f\\in R[T]\\)의 잉여체 위의 근은 반드시 \\(R\\) 위의 근으로 올라간다.",
      "반례로 \\(R=\\mathbb Z_3\\), \\(f(T)=T^2-3\\)을 취한다. 잉여체에서 0은 근이지만, \\(a^2=3\\)이면 \\(2v_3(a)=1\\)이어야 하므로 불가능하다. 단순근에 대한 Hensel 보조정리에서 도함수 조건을 일반적으로 제거할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "In every complete Noetherian local ring \\((R,\\mathfrak m)\\), every root of the reduction of an arbitrary polynomial \\(f\\in R[T]\\) over the residue field necessarily lifts to a root in \\(R\\).",
      "Take \\(R=\\mathbb Z_3\\) and \\(f(T)=T^2-3\\). The reduction has the root 0, but \\(a^2=3\\) would imply \\(2v_3(a)=1\\), which is impossible. The derivative condition in the simple-root version of Hensel's lemma cannot be omitted in general.",
      "True",
      "False"
    ]
  },
  "comm-eisenbud-01.ch07.q05": {
    "source": [
      "\\(R=k[[x,y]]\\), \\(\\mathfrak m=(x,y)\\)라 하자. 급수 \\(\\sum_{n=0}^{\\infty}x^ny^n\\)의 \\(\\mathfrak m\\)-진 극한은 무엇인가?",
      "\\((xy)^n\\in\\mathfrak m^{2n}\\)이므로 급수는 완비환 \\(R\\)에서 수렴한다. 부분합에 \\(1-xy\\)를 곱하면 \\(1-(xy)^{N+1}\\)이 된다. 극한을 취하면 급수의 합은 \\((1-xy)^{-1}\\)이다.",
      "\\((1-x-y)^{-1}\\)",
      "\\((1-xy)^{-1}\\)",
      "\\((1-x)^{-1}(1-y)^{-1}\\)",
      "극한이 존재하지 않는다."
    ],
    "en": [
      "Let \\(R=k[[x,y]]\\) and \\(\\mathfrak m=(x,y)\\). What is the \\(\\mathfrak m\\)-adic limit of the series \\(\\sum_{n=0}^{\\infty}x^ny^n\\)?",
      "Since \\((xy)^n\\in\\mathfrak m^{2n}\\), the series converges in the complete ring \\(R\\). Multiplying the partial sum by \\(1-xy\\) gives \\(1-(xy)^{N+1}\\). Passing to the limit shows that the sum is \\((1-xy)^{-1}\\).",
      "\\((1-x-y)^{-1}\\)",
      "\\((1-xy)^{-1}\\)",
      "\\((1-x)^{-1}(1-y)^{-1}\\)",
      "The limit does not exist."
    ]
  },
  "comm-eisenbud-01.ch07.q06": {
    "source": [
      "\\(R=\\mathbb Q[x]_{(x)}\\), \\(\\widehat R=\\mathbb Q[[x]]\\), \\(f(T)=T^2-(1+x)\\)라 하자. 다음 중 올바른 설명은 무엇인가?",
      "잉여체 \\(\\mathbb Q\\)에서 \\(f\\)는 서로 다른 단순근 1과 -1을 갖는다. Hensel 보조정리에 의해 \\(\\widehat R\\)에서는 정확히 두 근이 존재한다. 그러나 \\(\\mathbb Q(x)\\)에서 \\(1+x\\)는 제곱이 아니다. 기약다항식 \\(1+x\\)에 대응하는 이산 부치가 1인데, 모든 유리함수의 제곱은 짝수 부치를 갖기 때문이다. 따라서 \\(R\\)에는 근이 없다.",
      "\\(R\\)과 \\(\\widehat R\\) 모두 근이 없다.",
      "\\(R\\)에는 근이 없고 \\(\\widehat R\\)에는 정확히 두 근이 있다.",
      "\\(R\\)과 \\(\\widehat R\\) 모두 정확히 두 근이 있다.",
      "\\(R\\)에는 근이 없고 \\(\\widehat R\\)에는 정확히 한 근이 있다."
    ],
    "en": [
      "Let \\(R=\\mathbb Q[x]_{(x)}\\), \\(\\widehat R=\\mathbb Q[[x]]\\), and \\(f(T)=T^2-(1+x)\\). Which statement is correct?",
      "Over the residue field \\(\\mathbb Q\\), the polynomial has two distinct simple roots, 1 and -1. Hensel's lemma gives exactly two roots in \\(\\widehat R\\). However, \\(1+x\\) is not a square in \\(\\mathbb Q(x)\\): its valuation at the irreducible polynomial \\(1+x\\) is 1, whereas every square of a rational function has even valuation. Hence there are no roots in \\(R\\).",
      "Neither \\(R\\) nor \\(\\widehat R\\) contains a root.",
      "There are no roots in \\(R\\) and exactly two roots in \\(\\widehat R\\).",
      "Both \\(R\\) and \\(\\widehat R\\) contain exactly two roots.",
      "There are no roots in \\(R\\) and exactly one root in \\(\\widehat R\\)."
    ]
  },
  "comm-eisenbud-01.ch07.q07": {
    "source": [
      "\\(\\mathbb Z/125\\mathbb Z\\)에서 \\(a^2\\equiv25\\pmod{125}\\)를 만족하는 잉여류 \\(a\\)는 몇 개인가?",
      "합동식을 5로 줄이면 \\(5\\mid a\\)이므로 \\(a=5b\\)이고 \\(b\\)는 25를 법으로 정해진다. 원래 합동식은 \\(b^2\\equiv1\\pmod5\\)와 동치다. \\(b\\equiv1,-1\\pmod5\\) 각각에 대해 25를 법으로 하는 잉여류가 5개씩 있으므로 답은 10이다."
    ],
    "en": [
      "How many residue classes \\(a\\) in \\(\\mathbb Z/125\\mathbb Z\\) satisfy \\(a^2\\equiv25\\pmod{125}\\)?",
      "Reduction modulo 5 gives \\(5\\mid a\\), so write \\(a=5b\\) with \\(b\\) defined modulo 25. The original congruence is equivalent to \\(b^2\\equiv1\\pmod5\\). Each of \\(b\\equiv1,-1\\pmod5\\) has five classes modulo 25, giving ten solutions."
    ]
  },
  "comm-eisenbud-01.ch07.q08": {
    "source": [
      "\\(R=\\mathbb F_2[[t]]\\), \\(f(T)=T^4+T+t\\)라 하자. \\(R[T]\\)에서 \\(f\\)의 서로 다른 모닉 기약인수들의 차수에 대한 올바른 설명은 무엇인가?",
      "\\(t\\)를 법으로 환원하면 \\(\\bar f(T)=T^4+T=T(T+1)(T^2+T+1)\\)이다. 세 인수는 서로소이고 각각 \\(\\mathbb F_2[T]\\)에서 기약이다. Hensel의 인수분해 보조정리에 의해 각각 차수 1, 1, 2인 모닉 인수로 유일하게 올라간다. 이차 인수가 더 분해된다면 모닉 일차 인수들의 환원이 \\(T^2+T+1\\)의 분해를 주므로 모순이다.",
      "차수 4인 기약인수 하나",
      "차수 2인 기약인수 두 개",
      "차수 1과 3인 기약인수 두 개",
      "차수 1, 1, 2인 기약인수 세 개"
    ],
    "en": [
      "Let \\(R=\\mathbb F_2[[t]]\\) and \\(f(T)=T^4+T+t\\). Which statement correctly describes the degrees of the distinct monic irreducible factors of \\(f\\) in \\(R[T]\\)?",
      "Reducing modulo \\(t\\) gives \\(\\bar f(T)=T^4+T=T(T+1)(T^2+T+1)\\). These three factors are pairwise coprime and irreducible in \\(\\mathbb F_2[T]\\). Hensel's factorization lemma lifts them uniquely to monic factors of degrees 1, 1, and 2. If the quadratic factor were reducible, reducing its monic linear factors would give a factorization of \\(T^2+T+1\\), a contradiction.",
      "One irreducible factor of degree 4",
      "Two irreducible factors of degree 2",
      "Two irreducible factors of degrees 1 and 3",
      "Three irreducible factors of degrees 1, 1, and 2"
    ]
  },
  "comm-eisenbud-01.ch07.q09": {
    "source": [
      "\\(R=k[x,y]_{(x,y)}\\), \\(\\mathfrak m=(x,y)R\\), \\(M=R/(x^2,xy^2,y^4)\\)라 하자. \\(\\mathfrak m\\)-진 완비화 \\(\\widehat M=\\varprojlim_n M/\\mathfrak m^nM\\)의 \\(k\\)-벡터공간 차원을 구하여라.",
      "\\(\\mathfrak m^4\\subset(x^2,xy^2,y^4)\\)이므로 \\(\\mathfrak m^4M=0\\)이다. 따라서 역계는 결국 \\(M\\)에서 안정화되고 \\(\\widehat M\\cong M\\)이다. 주어진 단항식 아이디얼에 속하지 않는 단항식은 \\(1,y,y^2,y^3,x,xy\\)이다. 이들의 잉여류는 기저를 이룬다. 국소화는 이미 극대 아이디얼 \\((x,y)\\)만을 갖는 이 몫환을 바꾸지 않는다. 따라서 차원은 6이다."
    ],
    "en": [
      "Let \\(R=k[x,y]_{(x,y)}\\), \\(\\mathfrak m=(x,y)R\\), and \\(M=R/(x^2,xy^2,y^4)\\). Compute the dimension over \\(k\\) of the \\(\\mathfrak m\\)-adic completion \\(\\widehat M=\\varprojlim_n M/\\mathfrak m^nM\\).",
      "Since \\(\\mathfrak m^4\\subset(x^2,xy^2,y^4)\\), we have \\(\\mathfrak m^4M=0\\). Thus the inverse system eventually stabilizes at \\(M\\), giving \\(\\widehat M\\cong M\\). The monomials outside the given monomial ideal are \\(1,y,y^2,y^3,x,xy\\), whose residue classes form a basis. Localization does not change this quotient, which already has the unique maximal ideal generated by \\(x,y\\). Hence the dimension is 6."
    ]
  }
});
