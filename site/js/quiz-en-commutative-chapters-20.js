// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca20.sharp.ch14.q01": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[t^3,t^5]\\)의 분수체는?",
      "\\(t=(t^3)^2/t^5\\)이므로 분수체는 \\(k(t)\\)이다.",
      "\\(k(t^3)\\)",
      "\\(k(t)\\)",
      "\\(k[t]\\)",
      "\\(k(t^5)\\)"
    ],
    "en": [
      "For a field \\(k\\), what is the fraction field of \\(A=k[t^3,t^5]\\)?",
      "Since \\(t=(t^3)^2/t^5\\), the fraction field is \\(k(t)\\).",
      "\\(k(t^3)\\)",
      "\\(k(t)\\)",
      "\\(k[t]\\)",
      "\\(k(t^5)\\)"
    ]
  },
  "ca20.sharp.ch14.q02": {
    "source": [
      "\\(k[x,y,z]/(z-x^2-y^3)\\)의 Krull 차원을 구하라. 답은 정수로 입력하라.",
      "\\(z\\)를 제거하면 두 변수 다항식환이다."
    ],
    "en": [
      "Find the Krull dimension of \\(k[x,y,z]/(z-x^2-y^3)\\). Enter an integer.",
      "Eliminating \\(z\\) gives a polynomial ring in two variables."
    ]
  },
  "ca20.sharp.ch14.q03": {
    "source": [
      "\\(A=k[x,y]/(y^2-x^3)\\)에서 \\(k[x]\\) 위의 자유 가군 기저는?",
      "Monic 다항식 \\(y^2-x^3\\)으로 나누면 유일한 일차 이하 나머지를 얻는다.",
      "\\(1,x\\)",
      "\\(x,y\\)",
      "\\(1,y\\)",
      "\\(1,y,y^2\\)"
    ],
    "en": [
      "Which is a free module basis of \\(A=k[x,y]/(y^2-x^3)\\) over \\(k[x]\\)?",
      "Division by the monic polynomial \\(y^2-x^3\\) gives a unique remainder of degree at most one in \\(y\\).",
      "\\(1,x\\)",
      "\\(x,y\\)",
      "\\(1,y\\)",
      "\\(1,y,y^2\\)"
    ]
  },
  "ca20.sharp.ch14.q04": {
    "source": [
      "\\(k\\)가 체일 때 \\(k[x,x^{-1}]\\)은 유한 생성 \\(k\\)-대수이다.",
      "\\(x,x^{-1}\\) 두 원소가 대수로 생성한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a field \\(k\\), the ring \\(k[x,x^{-1}]\\) is a finitely generated \\(k\\)-algebra.",
      "The two elements \\(x,x^{-1}\\) generate it as an algebra.",
      "True",
      "False"
    ]
  },
  "ca20.sharp.ch14.q05": {
    "source": [
      "\\(k\\)가 대수적으로 닫힌 체일 때 \\(k[x]/(x^4(x-1)^2)\\)의 극대 아이디얼 개수는? 답은 정수로 입력하라.",
      "서로 다른 근은 \\(0,1\\)뿐이며 중복도는 극대 아이디얼 개수에 영향을 주지 않는다."
    ],
    "en": [
      "If \\(k\\) is algebraically closed, how many maximal ideals does \\(k[x]/(x^4(x-1)^2)\\) have? Enter an integer.",
      "The only distinct roots are \\(0,1\\); multiplicities do not affect the number of maximal ideals."
    ]
  },
  "ca20.sharp.ch14.q06": {
    "source": [
      "\\(A=k[t^4,t^6,t^9]\\)의 정규화는 \\(k[t]\\)이다. \\(k[t]\\)에서 도체 아이디얼 \\(\\{b\\in k[t]:b\\,k[t]\\subseteq A\\}\\)은?",
      "지수 반군에는 \\(12,13,14,15\\)가 들어가고 \\(4\\)를 계속 더할 수 있으므로 모든 \\(n\\ge12\\)가 들어간다. \\(11\\)은 들어가지 않는다. 지수 \\(j\\le11\\)의 비영 계수를 가진 다항식에 \\(t^{11-j}\\)를 곱하면 허용되지 않는 \\(11\\)차 항이 생긴다. 따라서 도체는 \\((t^{12})\\)이다.",
      "\\((t^9)\\)",
      "\\((t^{10})\\)",
      "\\((t^{11})\\)",
      "\\((t^{12})\\)"
    ],
    "en": [
      "The normalization of \\(A=k[t^4,t^6,t^9]\\) is \\(k[t]\\). What is the conductor ideal \\(\\{b\\in k[t]:b\\,k[t]\\subseteq A\\}\\) in \\(k[t]\\)?",
      "The exponent semigroup contains \\(12,13,14,15\\), hence all \\(n\\ge12\\) by adding \\(4\\), but it does not contain \\(11\\). Any polynomial with a nonzero coefficient at exponent \\(j\\le11\\) acquires a forbidden term of degree \\(11\\) when multiplied by \\(t^{11-j}\\). Thus the conductor is \\((t^{12})\\).",
      "\\((t^9)\\)",
      "\\((t^{10})\\)",
      "\\((t^{11})\\)",
      "\\((t^{12})\\)"
    ]
  },
  "ca20.sharp.ch14.q07": {
    "source": [
      "\\(A=k[x,y]/(xy)\\)에 대해 다음 중 Noether 정규화를 주는 부분대수는?",
      "\\(s=x+y\\)는 초월적이며 \\(x^2-sx=0\\), \\(y=s-x\\)이다. 따라서 \\(A\\)는 \\(k[s]\\) 위 유한이다. \\(k[x]\\)나 \\(k[y]\\) 위에서는 다른 축으로 몫을 취하면 유한성이 실패한다.",
      "\\(k[x]\\)",
      "\\(k[x+y]\\)",
      "\\(k[y]\\)",
      "\\(k\\)"
    ],
    "en": [
      "Which subalgebra gives a Noether normalization of \\(A=k[x,y]/(xy)\\)?",
      "The element \\(s=x+y\\) is transcendental, \\(x^2-sx=0\\), and \\(y=s-x\\). Thus \\(A\\) is finite over \\(k[s]\\). Finiteness over either \\(k[x]\\) or \\(k[y]\\) fails upon quotienting onto the other axis.",
      "\\(k[x]\\)",
      "\\(k[x+y]\\)",
      "\\(k[y]\\)",
      "\\(k\\)"
    ]
  },
  "ca20.sharp.ch14.q08": {
    "source": [
      "\\(A=k[u,v,w]/(uv,uw)\\)의 Krull 차원은? 답은 정수로 입력하라.",
      "최소 소 아이디얼은 \\((u)\\)와 \\((v,w)\\)의 상이다. 성분 차원은 각각 2와 1이므로 최대값은 2이다."
    ],
    "en": [
      "What is the Krull dimension of \\(A=k[u,v,w]/(uv,uw)\\)? Enter an integer.",
      "The minimal primes are the images of \\((u)\\) and \\((v,w)\\). Their component dimensions are 2 and 1, so the maximum is 2."
    ]
  },
  "ca20.sharp.ch14.q09": {
    "source": [
      "\\(k\\)가 임의의 체이고 \\(A=k[x,y]/(y^3-x)\\)일 때 옳은 것은?",
      "\\(A\\)는 \\(k[y]\\)와 동형이므로 정규이다. 또한 \\(k[x]\\) 위 기저는 \\(1,y,y^2\\)이고 분수체 확장 차수는 3이다. 이는 표수와 무관하다.",
      "\\(A\\)는 정규이고 분수체 확장 차수는 3이다.",
      "\\(A\\)는 정규가 아니다.",
      "\\(A\\)는 \\(k[x]\\) 위 유한이 아니다.",
      "분수체 확장 차수는 1이다."
    ],
    "en": [
      "For an arbitrary field \\(k\\) and \\(A=k[x,y]/(y^3-x)\\), which statement is correct?",
      "\\(A\\) is isomorphic to \\(k[y]\\), hence normal. Its basis over \\(k[x]\\) is \\(1,y,y^2\\), and the fraction field extension has degree 3, regardless of characteristic.",
      "\\(A\\) is normal and the fraction field extension has degree 3.",
      "\\(A\\) is not normal.",
      "\\(A\\) is not finite over \\(k[x]\\).",
      "The fraction field extension has degree 1."
    ]
  },
  "ca20.sharp.ch17.q01": {
    "source": [
      "\\(R=k[x,y]_{(x,y)}/(x^2)\\)의 깊이는? 답은 정수로 입력하라.",
      "\\(y\\)는 비영인자이고 차원은 1이므로 깊이는 1이다."
    ],
    "en": [
      "What is the depth of \\(R=k[x,y]_{(x,y)}/(x^2)\\)? Enter an integer.",
      "\\(y\\) is a nonzerodivisor and the dimension is 1, so the depth is 1."
    ]
  },
  "ca20.sharp.ch17.q02": {
    "source": [
      "\\(R=k[x,y]_{(x,y)}\\)에서 다음 중 매개변수계는?",
      "\\((x^2,y^3)\\)의 근기는 극대 아이디얼이다. 다른 쌍은 모두 높이 1인 소 아이디얼에 포함된다.",
      "\\((x,xy)\\)",
      "\\((y,xy)\\)",
      "\\((x^2,y^3)\\)",
      "\\((x^2,x^3)\\)"
    ],
    "en": [
      "Which of the following is a system of parameters in \\(R=k[x,y]_{(x,y)}\\)?",
      "The radical of \\((x^2,y^3)\\) is the maximal ideal. Every other pair lies in a height-one prime.",
      "\\((x,xy)\\)",
      "\\((y,xy)\\)",
      "\\((x^2,y^3)\\)",
      "\\((x^2,x^3)\\)"
    ]
  },
  "ca20.sharp.ch17.q03": {
    "source": [
      "\\(R=k[x,y]_{(x,y)}/(xy)\\)에서 비영인자는?",
      "연관 소 아이디얼은 \\((x),(y)\\)의 상뿐이다. \\(x+y\\)는 어느 쪽에도 속하지 않는다.",
      "\\(x\\)",
      "\\(x+y\\)",
      "\\(y\\)",
      "\\(xy\\)"
    ],
    "en": [
      "Which element is a nonzerodivisor in \\(R=k[x,y]_{(x,y)}/(xy)\\)?",
      "The only associated primes are the images of \\((x),(y)\\). The element \\(x+y\\) lies in neither.",
      "\\(x\\)",
      "\\(x+y\\)",
      "\\(y\\)",
      "\\(xy\\)"
    ]
  },
  "ca20.sharp.ch17.q04": {
    "source": [
      "\\(k[x,y]_{(x,y)}/(x^2,y^3)\\)의 길이를 구하라. 답은 정수로 입력하라.",
      "\\(x^iy^j\\)에서 \\(0\\le i<2\\), \\(0\\le j<3\\)인 단항식들이 기저이며 잉여체는 \\(k\\)이다."
    ],
    "en": [
      "Find the length of \\(k[x,y]_{(x,y)}/(x^2,y^3)\\). Enter an integer.",
      "The monomials \\(x^iy^j\\) with \\(0\\le i<2\\), \\(0\\le j<3\\) form a basis, and the residue field is \\(k\\)."
    ]
  },
  "ca20.sharp.ch17.q05": {
    "source": [
      "\\(k[x]_{(x)}/(x^4)\\)는 Cohen–Macaulay 환이다.",
      "영차원 비영 Noether 국소환은 깊이와 차원이 모두 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "\\(k[x]_{(x)}/(x^4)\\) is Cohen–Macaulay.",
      "A nonzero zero-dimensional Noetherian local ring has depth and dimension both zero.",
      "True",
      "False"
    ]
  },
  "ca20.sharp.ch17.q06": {
    "source": [
      "\\(S=k[x,y,z,w]_{(x,y,z,w)}\\), \\(I=(x,y)\\), \\(J=(z,w)\\), \\(A=S/(I\\cap J)\\)라 하자. \\(A\\)의 차원과 깊이는?",
      "두 성분의 차원은 모두 \\(2\\)이다. 짧은 완전열 \\(0\\to A\\to S/I\\oplus S/J\\to S/(I+J)\\to0\\)에서 가운데 항의 깊이는 \\(2\\), 오른쪽 항은 잉여체로서 깊이 \\(0\\)이다. 깊이 보조정리로 \\(\\operatorname{depth}A=1\\)이다.",
      "차원 \\(2\\), 깊이 \\(0\\)",
      "차원 \\(2\\), 깊이 \\(1\\)",
      "차원 \\(2\\), 깊이 \\(2\\)",
      "차원 \\(4\\), 깊이 \\(1\\)"
    ],
    "en": [
      "Let \\(S=k[x,y,z,w]_{(x,y,z,w)}\\), \\(I=(x,y)\\), \\(J=(z,w)\\), and \\(A=S/(I\\cap J)\\). What are the dimension and depth of \\(A\\)?",
      "Both components have dimension \\(2\\). In \\(0\\to A\\to S/I\\oplus S/J\\to S/(I+J)\\to0\\), the middle term has depth \\(2\\) and the last is the residue field of depth \\(0\\). The depth lemma gives \\(\\operatorname{depth}A=1\\).",
      "Dimension \\(2\\), depth \\(0\\)",
      "Dimension \\(2\\), depth \\(1\\)",
      "Dimension \\(2\\), depth \\(2\\)",
      "Dimension \\(4\\), depth \\(1\\)"
    ]
  },
  "ca20.sharp.ch17.q07": {
    "source": [
      "\\(R=k[a,b,c,d]_{(a,b,c,d)}/(ab,c^2)\\)의 깊이를 구하라. 답은 정수로 입력하라.",
      "정칙 국소환에서 \\(ab,c^2\\)는 정칙열이다. 첫 몫에서 \\(c\\)는 독립 다항식 변수이므로 \\(c^2\\)는 비영인자이다. 깊이는 \\(4-2=2\\)이다."
    ],
    "en": [
      "Find the depth of \\(R=k[a,b,c,d]_{(a,b,c,d)}/(ab,c^2)\\). Enter an integer.",
      "The elements \\(ab,c^2\\) form a regular sequence in the regular local ring. In the first quotient, \\(c\\) is an independent polynomial variable, so \\(c^2\\) is a nonzerodivisor. The depth is \\(4-2=2\\)."
    ]
  },
  "ca20.sharp.ch17.q08": {
    "source": [
      "\\(R=k[x,y,z]_{(x,y,z)}/(xy,xz)\\)에서 매개변수계 \\((x+y,z)\\)에 관한 옳은 설명은?",
      "차원은 2이고 두 원소로 몫을 취하면 \\(k[x]_{(x)}/(x^2)\\)이다. \\(x+y\\)는 두 최소 소 아이디얼 \\((x),(y,z)\\)를 피하며 원래 아이디얼은 이들의 교집합이다. 첫 몫에서는 비영 원소 \\(x\\)가 \\(z\\)에 의해 소멸되므로 정칙열이 아니다.",
      "첫 원소부터 영인자이다.",
      "첫 원소는 비영인자이나 두 번째에서 정칙성이 실패한다.",
      "두 원소는 정칙열이다.",
      "두 원소로 생성한 아이디얼은 극대 아이디얼을 근기로 갖지 않는다."
    ],
    "en": [
      "Which statement about the system of parameters \\((x+y,z)\\) in \\(R=k[x,y,z]_{(x,y,z)}/(xy,xz)\\) is correct?",
      "The dimension is 2, and quotienting by both elements gives \\(k[x]_{(x)}/(x^2)\\). The element \\(x+y\\) avoids the two minimal primes \\((x),(y,z)\\), whose intersection is the original ideal. In the first quotient, the nonzero element \\(x\\) is annihilated by \\(z\\), so the sequence is not regular.",
      "The first element is already a zero divisor.",
      "The first element is a nonzerodivisor, but regularity fails at the second.",
      "The two elements form a regular sequence.",
      "The ideal generated by the two elements does not have the maximal ideal as its radical."
    ]
  },
  "ca20.sharp.ch17.q09": {
    "source": [
      "\\(S=k[x,y,z]_{(x,y,z)}\\), \\(R=S/(x^2,xy,y^2)\\)에 대해 옳은 것은?",
      "\\(z\\)는 비영인자이고 차원은 1이다. 따라서 Cohen–Macaulay이지만 \\(x\\)의 상은 비영 멱영원이다.",
      "Cohen–Macaulay이지만 축소환은 아니다.",
      "축소환이지만 Cohen–Macaulay이 아니다.",
      "깊이가 0이다.",
      "차원이 2이다."
    ],
    "en": [
      "Let \\(S=k[x,y,z]_{(x,y,z)}\\) and \\(R=S/(x^2,xy,y^2)\\). Which statement is correct?",
      "\\(z\\) is a nonzerodivisor and the dimension is 1. Thus the ring is Cohen–Macaulay, but the image of \\(x\\) is a nonzero nilpotent.",
      "It is Cohen–Macaulay but not reduced.",
      "It is reduced but not Cohen–Macaulay.",
      "Its depth is 0.",
      "Its dimension is 2."
    ]
  }
});
