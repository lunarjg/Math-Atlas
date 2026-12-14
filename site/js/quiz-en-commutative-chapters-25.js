// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca25.matsumura.ch01.q01": {
    "source": [
      "\\(R=\\mathbb Z/12\\mathbb Z\\)에서 \\(4\\)의 annihilator는?",
      "\\(12\\mid4a\\)와 \\(3\\mid a\\)는 동치이다.",
      "\\((2)\\)",
      "\\((3)\\)",
      "\\((4)\\)",
      "\\((6)\\)"
    ],
    "en": [
      "What is the annihilator of \\(4\\) in \\(R=\\mathbb Z/12\\mathbb Z\\)?",
      "\\(12\\mid4a\\) is equivalent to \\(3\\mid a\\).",
      "\\((2)\\)",
      "\\((3)\\)",
      "\\((4)\\)",
      "\\((6)\\)"
    ]
  },
  "ca25.matsumura.ch01.q02": {
    "source": [
      "\\(R\\)-가군 \\(M\\)과 부분가군 \\(N\\)에 대해 항상 성립하는 것은?",
      "\\(M\\)을 소멸시키는 원소는 모든 잉여류도 소멸시킨다.",
      "\\(\\operatorname{Ann}(M/N)=\\operatorname{Ann}(M)\\)",
      "\\(\\operatorname{Ann}(N)=\\operatorname{Ann}(M/N)\\)",
      "\\(\\operatorname{Ann}(M)\\subseteq\\operatorname{Ann}(M/N)\\)",
      "\\(\\operatorname{Ann}(M/N)=(0)\\)"
    ],
    "en": [
      "Which always holds for an \\(R\\)-module \\(M\\) and a submodule \\(N\\)?",
      "An element annihilating \\(M\\) also annihilates every coset.",
      "\\(\\operatorname{Ann}(M/N)=\\operatorname{Ann}(M)\\)",
      "\\(\\operatorname{Ann}(N)=\\operatorname{Ann}(M/N)\\)",
      "\\(\\operatorname{Ann}(M)\\subseteq\\operatorname{Ann}(M/N)\\)",
      "\\(\\operatorname{Ann}(M/N)=(0)\\)"
    ]
  },
  "ca25.matsumura.ch01.q03": {
    "source": [
      "체 \\(k\\) 위에서 \\(k[x]/(x^3)\\)의 단원이 아닌 원소는?",
      "상수항이 0인 원소는 멱영이고, 나머지는 유한 기하급수로 역원을 얻는다.",
      "\\(1+x\\)",
      "\\(1-x^2\\)",
      "\\(1+x+x^2\\)",
      "\\(x+x^2\\)"
    ],
    "en": [
      "Which element of \\(k[x]/(x^3)\\), for a field \\(k\\), is not a unit?",
      "Elements with zero constant term are nilpotent; the others have inverses given by finite geometric series.",
      "\\(1+x\\)",
      "\\(1-x^2\\)",
      "\\(1+x+x^2\\)",
      "\\(x+x^2\\)"
    ]
  },
  "ca25.matsumura.ch01.q04": {
    "source": [
      "\\(\\mathbb Z/8\\mathbb Z\\)에서 \\(2a=0\\)을 만족하는 원소 수를 구하라. 답은 정수로 입력하라.",
      "해는 \\(0,4\\)이다."
    ],
    "en": [
      "Count the elements satisfying \\(2a=0\\) in \\(\\mathbb Z/8\\mathbb Z\\). Enter an integer.",
      "The solutions are \\(0,4\\)."
    ]
  },
  "ca25.matsumura.ch01.q05": {
    "source": [
      "\\(k\\)가 체일 때 \\(k[x,y]/(x^2,xy,y^3)\\)의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
      "살아남는 단항식 기저는 \\(1,x,y,y^2\\)이다."
    ],
    "en": [
      "For a field \\(k\\), find the \\(k\\)-dimension of \\(k[x,y]/(x^2,xy,y^3)\\). Enter an integer.",
      "The surviving monomial basis is \\(1,x,y,y^2\\)."
    ]
  },
  "ca25.matsumura.ch01.q06": {
    "source": [
      "\\(R=k[x]\\), \\(M=R/(x^2)\\oplus R/(x(x-1))\\)이다. \\(\\operatorname{Ann}_R M\\)은?",
      "직합의 annihilator는 두 아이디얼의 교집합이다. PID에서 이는 최소공배수로 생성된다.",
      "\\((x^2(x-1))\\)",
      "\\((x)\\)",
      "\\((x^3(x-1))\\)",
      "\\((x^2)\\)"
    ],
    "en": [
      "Let \\(R=k[x]\\) and \\(M=R/(x^2)\\oplus R/(x(x-1))\\). What is \\(\\operatorname{Ann}_R M\\)?",
      "The annihilator of a direct sum is the intersection of the two ideals, generated in this PID by their least common multiple.",
      "\\((x^2(x-1))\\)",
      "\\((x)\\)",
      "\\((x^3(x-1))\\)",
      "\\((x^2)\\)"
    ]
  },
  "ca25.matsumura.ch01.q07": {
    "source": [
      "충실한 가군의 모든 비영 몫도 충실하다는 주장에 대한 반례는? 각 가군은 \\(\\mathbb Z\\)-가군이다.",
      "\\(\\mathbb Z\\)는 충실하지만 \\(\\mathbb Z/5\\mathbb Z\\)의 annihilator는 \\((5)\\)이다. 나머지는 몫이 충실하거나 원래 가군이 충실하지 않다.",
      "\\(\\mathbb Z^2/(\\mathbb Z\\oplus0)\\)",
      "\\(\\mathbb Z/7\\mathbb Z\\)의 자기 자신",
      "\\(\\mathbb Z/5\\mathbb Z\\) (원래 가군 \\(\\mathbb Z\\))",
      "\\(\\mathbb Z/(0)\\)"
    ],
    "en": [
      "Which is a counterexample to the claim that every nonzero quotient of a faithful module is faithful? All modules are \\(\\mathbb Z\\)-modules.",
      "\\(\\mathbb Z\\) is faithful, but the annihilator of \\(\\mathbb Z/5\\mathbb Z\\) is \\((5)\\). In the other cases the quotient is faithful or the original module is not.",
      "\\(\\mathbb Z^2/(\\mathbb Z\\oplus0)\\)",
      "\\(\\mathbb Z/7\\mathbb Z\\) as a quotient of itself",
      "\\(\\mathbb Z/5\\mathbb Z\\) (original module \\(\\mathbb Z\\))",
      "\\(\\mathbb Z/(0)\\)"
    ]
  },
  "ca25.matsumura.ch01.q08": {
    "source": [
      "\\(R=\\mathbb Z/60\\mathbb Z\\), \\(M=R/(6)\\oplus R/(10)\\)이다. \\(R\\)에서의 소멸자 이상이 정확히 \\((30)\\)인 \\(M\\)의 원소는 몇 개인가? 답은 정수로 입력하라.",
      "정확히 \\((30)\\)으로 소멸되는 것은 가법 위수가 \\(30\\)이라는 뜻이다. 중국인의 나머지 정리로 \\(M\\cong C_2^2\\oplus C_3\\oplus C_5\\)이다. 세 일차 성분에서 각각 영이 아닌 원소를 골라야 하므로 개수는 \\(3\\cdot2\\cdot4=24\\)이다."
    ],
    "en": [
      "Let \\(R=\\mathbb Z/60\\mathbb Z\\) and \\(M=R/(6)\\oplus R/(10)\\). How many elements of \\(M\\) have annihilator exactly \\((30)\\) in \\(R\\)? Enter an integer.",
      "Having annihilator \\((30)\\) is equivalent to having additive order \\(30\\). By the Chinese remainder theorem, \\(M\\cong C_2^2\\oplus C_3\\oplus C_5\\). One must choose a nonzero element in all three primary components, giving \\(3\\cdot2\\cdot4=24\\)."
    ]
  },
  "ca25.matsumura.ch01.q09": {
    "source": [
      "모든 가환 단위원 환에서 \\(\\operatorname{Ann}(N)=\\operatorname{Ann}(M/N)=I\\)이면 \\(\\operatorname{Ann}(M)=I\\)이다.",
      "\\(M=\\mathbb Z/9\\mathbb Z\\), \\(N=3M\\)이면 두 annihilator는 \\((3)\\)이나 전체는 \\((9)\\)이다. 일반적으로 \\(I^2\\subseteq\\operatorname{Ann}(M)\\subseteq I\\)만 보장된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Over every commutative ring with identity, if \\(\\operatorname{Ann}(N)=\\operatorname{Ann}(M/N)=I\\), then \\(\\operatorname{Ann}(M)=I\\).",
      "For \\(M=\\mathbb Z/9\\mathbb Z\\), \\(N=3M\\), both annihilators are \\((3)\\), but the whole module has annihilator \\((9)\\). In general only \\(I^2\\subseteq\\operatorname{Ann}(M)\\subseteq I\\) is guaranteed.",
      "True",
      "False"
    ]
  },
  "ca25.matsumura.ch02.q01": {
    "source": [
      "\\(\\mathbb Z\\)의 소아이디얼은?",
      "\\(\\mathbb Z/(11)\\)은 체이다. 다른 몫은 정역이 아니다.",
      "\\((4)\\)",
      "\\((11)\\)",
      "\\((15)\\)",
      "\\((1)\\)"
    ],
    "en": [
      "Which is a prime ideal of \\(\\mathbb Z\\)?",
      "\\(\\mathbb Z/(11)\\) is a field; the other quotients are not domains.",
      "\\((4)\\)",
      "\\((11)\\)",
      "\\((15)\\)",
      "\\((1)\\)"
    ]
  },
  "ca25.matsumura.ch02.q02": {
    "source": [
      "\\(R=k[x,y]\\)에서 \\(R_{(x)}\\)의 단원이 아닌 것은?",
      "국소화의 유일한 극대 아이디얼은 \\((x)R_{(x)}\\)이며 \\(xy\\)만 그 안에 있다.",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(1+x\\)",
      "\\(xy\\)"
    ],
    "en": [
      "Which is not a unit in \\(R_{(x)}\\), where \\(R=k[x,y]\\) and \\(k\\) is a field?",
      "The unique maximal ideal is \\((x)R_{(x)}\\), and only \\(xy\\) belongs to it.",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(1+x\\)",
      "\\(xy\\)"
    ]
  },
  "ca25.matsumura.ch02.q03": {
    "source": [
      "\\(R=k[t]\\)에서 \\(R/(t^2(t-1))\\)의 지지는?",
      "순환가군의 지지는 annihilator를 포함하는 소아이디얼들의 집합이다.",
      "\\(\\{(t),(t-1)\\}\\)",
      "\\(\\{(0)\\}\\)",
      "\\(\\{(t)\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "What is the support of \\(R/(t^2(t-1))\\) over \\(R=k[t]\\), for a field \\(k\\)?",
      "The support of a cyclic module consists of the prime ideals containing its annihilator.",
      "\\(\\{(t),(t-1)\\}\\)",
      "\\(\\{(0)\\}\\)",
      "\\(\\{(t)\\}\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "ca25.matsumura.ch02.q04": {
    "source": [
      "\\(\\mathbb Z/210\\mathbb Z\\)의 서로 다른 소아이디얼 수를 구하라. 답은 정수로 입력하라.",
      "\\(210=2\\cdot3\\cdot5\\cdot7\\)이므로 네 소수에 대응한다."
    ],
    "en": [
      "Count the distinct prime ideals of \\(\\mathbb Z/210\\mathbb Z\\). Enter an integer.",
      "Since \\(210=2\\cdot3\\cdot5\\cdot7\\), there are four corresponding primes."
    ]
  },
  "ca25.matsumura.ch02.q05": {
    "source": [
      "\\(R=\\mathbb Z\\), \\(M=\\mathbb Z/18\\mathbb Z\\oplus\\mathbb Z/25\\mathbb Z\\)이다. \\(M_{(3)}\\)의 원소 수를 구하라. 답은 정수로 입력하라.",
      "2와 25가 단원이 되어 첫 성분은 \\(\\mathbb Z/9\\mathbb Z\\)와 동형이고 둘째는 0이다."
    ],
    "en": [
      "Let \\(R=\\mathbb Z\\) and \\(M=\\mathbb Z/18\\mathbb Z\\oplus\\mathbb Z/25\\mathbb Z\\). Find the cardinality of \\(M_{(3)}\\). Enter an integer.",
      "Both 2 and 25 become units, so the first summand is isomorphic to \\(\\mathbb Z/9\\mathbb Z\\) and the second vanishes."
    ]
  },
  "ca25.matsumura.ch02.q06": {
    "source": [
      "\\(R=k[x,y]\\), \\(I=(xy,y^2)\\), \\(S=\\{1,x,x^2,\\ldots\\}\\)이다. \\(S^{-1}I\\)의 \\(R\\)로의 축약은?",
      "\\(x\\)가 단원이 되어 확장 아이디얼은 \\((y)\\)이다. \\(R/(y)=k[x]\\)에서 \\(x\\)는 영인수가 아니므로 축약은 정확히 \\((y)\\)이다.",
      "\\((xy,y^2)\\)",
      "\\((x,y)\\)",
      "\\((y)\\)",
      "\\(R\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]\\), \\(I=(xy,y^2)\\), and \\(S=\\{1,x,x^2,\\ldots\\}\\), with \\(k\\) a field. What is the contraction of \\(S^{-1}I\\) to \\(R\\)?",
      "Inverting \\(x\\) makes the extended ideal equal to \\((y)\\). Since \\(x\\) is not a zero divisor in \\(R/(y)=k[x]\\), the contraction is exactly \\((y)\\).",
      "\\((xy,y^2)\\)",
      "\\((x,y)\\)",
      "\\((y)\\)",
      "\\(R\\)"
    ]
  },
  "ca25.matsumura.ch02.q07": {
    "source": [
      "\\(R=k[x,y]/(xy)\\) (\\(k\\)는 체)에서 \\(x\\)를 가역화한다. 남는 소아이디얼의 구조를 올바르게 설명한 것은?",
      "\\(x\\)가 단원이므로 \\(xy=0\\)에서 \\(y=0\\)이다. 국소화는 \\(k[x,x^{-1}]\\)와 동형이며 소아이디얼은 \\(R\\)에서 \\(x\\)를 포함하지 않는 소아이디얼에 대응한다.",
      "\\(k[y]\\)의 모든 소아이디얼에 대응한다.",
      "\\(k[x,x^{-1}]\\)의 소아이디얼에 대응한다.",
      "\\(R\\)의 모든 소아이디얼이 남는다.",
      "소아이디얼이 하나도 남지 않는다."
    ],
    "en": [
      "Invert \\(x\\) in \\(R=k[x,y]/(xy)\\), where \\(k\\) is a field. Which correctly describes the remaining prime ideals?",
      "As \\(x\\) becomes a unit, \\(xy=0\\) forces \\(y=0\\). The localization is isomorphic to \\(k[x,x^{-1}]\\), and its primes correspond to primes of \\(R\\) not containing \\(x\\).",
      "They correspond to all primes of \\(k[y]\\).",
      "They correspond to primes of \\(k[x,x^{-1}]\\).",
      "Every prime of \\(R\\) remains.",
      "No prime remains."
    ]
  },
  "ca25.matsumura.ch02.q08": {
    "source": [
      "\\(R=\\mathbb F_5[t]/((t^2-1)^2(t^2+2))\\)에서 \\(t-1\\)을 가역화한 환의 서로 다른 소아이디얼은 몇 개인가? 답은 정수로 입력하라.",
      "\\(t^2-1=(t-1)(t+1)\\)이며 \\(3\\)은 \\(\\mathbb F_5\\)에서 제곱이 아니므로 \\(t^2+2\\)는 기약이다. 세 다른 기약인자가 세 소아이디얼을 정하고, 그중 \\(t-1\\)을 포함하는 소아이디얼만 사라진다."
    ],
    "en": [
      "In \\(R=\\mathbb F_5[t]/((t^2-1)^2(t^2+2))\\), invert \\(t-1\\). How many distinct prime ideals does the resulting ring have? Enter an integer.",
      "The three distinct irreducible factors are \\(t-1\\), \\(t+1\\), and \\(t^2+2\\); the last is irreducible because \\(3\\) is not a square in \\(\\mathbb F_5\\). Only the prime containing \\(t-1\\) disappears upon localization."
    ]
  },
  "ca25.matsumura.ch02.q09": {
    "source": [
      "가환 단위원 환 \\(R\\)과 유한 생성 \\(R\\)-가군 \\(M\\)에 대해 모든 극대 아이디얼 \\(\\mathfrak m\\)에서 \\(M_{\\mathfrak m}=0\\)이면 \\(M=0\\)이다.",
      "비영 원소 \\(u\\)가 있다면 그 고유 annihilator를 포함하는 극대 아이디얼을 택한다. 그 밖의 원소는 \\(u\\)를 소멸시키지 못하므로 해당 국소화에서 \\(u/1\\ne0\\)이다. 실제로 유한 생성 가정도 불필요하다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a commutative ring \\(R\\) with identity and a finitely generated \\(R\\)-module \\(M\\), if \\(M_{\\mathfrak m}=0\\) at every maximal ideal \\(\\mathfrak m\\), then \\(M=0\\).",
      "If \\(u\\ne0\\), choose a maximal ideal containing its proper annihilator. No element outside that ideal kills \\(u\\), so \\(u/1\\ne0\\) in that localization. Finite generation is in fact unnecessary.",
      "True",
      "False"
    ]
  }
});
