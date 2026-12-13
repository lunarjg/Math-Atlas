// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca05.matsumura.ch03.q01": {
    "source": [
      "포함 \\(\\mathbb Z\\subset\\mathbb Z[i]\\)에서 아이디얼 \\((2)\\)의 확대는 어떤 성질을 갖는가?",
      "\\((2)=((1+i)^2)\\)이고 \\(1+i\\)는 소원이므로 확대는 일차 아이디얼이지만 소아이디얼은 아니다.",
      "소아이디얼",
      "소가 아닌 일차 아이디얼",
      "단위 아이디얼",
      "영 아이디얼"
    ],
    "en": [
      "Under \\(\\mathbb Z\\subset\\mathbb Z[i]\\), what property does the extension of \\((2)\\) have?",
      "Since \\((2)=((1+i)^2)\\) and \\(1+i\\) is prime, the extension is primary but not prime.",
      "Prime",
      "Primary but not prime",
      "Unit ideal",
      "Zero ideal"
    ]
  },
  "ca05.matsumura.ch03.q02": {
    "source": [
      "포함 \\(k[x]\\subset k[x,y]\\)에서 \\((y-x^2)\\)의 수축은? 여기서 \\(k\\)는 체이다.",
      "대입 \\(y=x^2\\)의 핵이 해당 아이디얼이며 \\(k[x]\\) 위에서는 항등사상이다.",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((0)\\)",
      "\\((1)\\)"
    ],
    "en": [
      "For a field \\(k\\), what is the contraction of \\((y-x^2)\\) under \\(k[x]\\subset k[x,y]\\)?",
      "Substitution \\(y=x^2\\) has the given ideal as its kernel and restricts to the identity on \\(k[x]\\).",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((0)\\)",
      "\\((1)\\)"
    ]
  },
  "ca05.matsumura.ch03.q03": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[t^4]\\), \\(B=k[t]\\)라 하자. \\(B\\)의 \\(A\\)-가군으로서의 최소 생성원 수는? 정수로 입력하시오.",
      "나머지 차수에 따라 \\(1,t,t^2,t^3\\)이 자유기저이다. 분수체로 스칼라를 확장하면 차원이 4이므로 더 적게 생성할 수 없다."
    ],
    "en": [
      "For a field \\(k\\), let \\(A=k[t^4]\\) and \\(B=k[t]\\). What is the minimum number of generators of \\(B\\) as an \\(A\\)-module? Enter an integer.",
      "Grouping exponents modulo 4 gives the free basis \\(1,t,t^2,t^3\\). Extending scalars to the fraction field gives dimension 4, proving minimality."
    ]
  },
  "ca05.matsumura.ch03.q04": {
    "source": [
      "모든 단사 정수적 환 확장 \\(A\\subset B\\)에서 \\(A\\)의 모든 소아이디얼은 \\(B\\)의 어떤 소아이디얼의 수축이다.",
      "이는 lying-over 정리이다. 단사성과 정수성이 가정되어 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "In every injective integral ring extension \\(A\\subset B\\), every prime of \\(A\\) is the contraction of a prime of \\(B\\).",
      "This is the lying-over theorem; injectivity and integrality are assumed.",
      "True",
      "False"
    ]
  },
  "ca05.matsumura.ch03.q05": {
    "source": [
      "체 \\(k\\)에 대해 \\(k[x]\\subset k[x,x^{-1}]\\)에서 \\((x)\\) 위에 놓이는 소아이디얼이 없는 이유는?",
      "\\(x\\)가 확대환에서 단원이므로 \\((x)\\)를 포함하는 진아이디얼이 없다. 이 확장은 정수적이지 않다.",
      "확장이 단사가 아니다",
      "기저환이 정역이 아니다",
      "확대환에 소아이디얼이 전혀 없다",
      "\\(x\\)가 확대환에서 단원이 된다"
    ],
    "en": [
      "For a field \\(k\\), why is there no prime over \\((x)\\) in \\(k[x]\\subset k[x,x^{-1}]\\)?",
      "\\(x\\) becomes a unit, so no proper ideal contains it. The extension is not integral.",
      "The extension is not injective",
      "The base is not a domain",
      "The extension has no prime ideals",
      "\\(x\\) becomes a unit in the extension"
    ]
  },
  "ca05.matsumura.ch03.q06": {
    "source": [
      "\\(A=\\mathbb Q[u]\\subset B=\\mathbb Q[t]\\)에서 \\(u=t^3\\)이다. \\((u-1)\\) 위에 놓이는 서로 다른 소아이디얼 수는? 정수로 입력하시오.",
      "몫은 \\(\\mathbb Q[t]/(t^3-1)\\)이고 \\(t^3-1=(t-1)(t^2+t+1)\\)이다. 두 인수는 서로 다른 기약다항식이다. 몫의 모든 소아이디얼은 체 \\(A/(u-1)\\) 위에 놓인다."
    ],
    "en": [
      "Let \\(A=\\mathbb Q[u]\\subset B=\\mathbb Q[t]\\) with \\(u=t^3\\). How many distinct primes lie over \\((u-1)\\)? Enter an integer.",
      "The quotient is \\(\\mathbb Q[t]/(t^3-1)\\), with distinct irreducible factors \\(t-1\\) and \\(t^2+t+1\\). Every prime of this quotient lies over the zero ideal of the field \\(A/(u-1)\\)."
    ]
  },
  "ca05.matsumura.ch03.q07": {
    "source": [
      "정수적 확장 \\(A\\subset B\\)에서 \\(P\\subsetneq Q\\)가 \\(B\\)의 소아이디얼이다. 반드시 성립하는 것은?",
      "수축은 포함을 보존한다. 정수적 확장의 incomparability 정리에 의해 서로 비교 가능한 서로 다른 소아이디얼의 수축은 같을 수 없다.",
      "\\(P\\cap A\\subsetneq Q\\cap A\\)",
      "두 수축은 항상 같다",
      "\\(P\\cap A\\)는 극대이다",
      "\\(Q\\cap A=(0)\\)"
    ],
    "en": [
      "In an integral extension \\(A\\subset B\\), let \\(P\\subsetneq Q\\) be primes of \\(B\\). What must hold?",
      "Contraction preserves inclusion. By incomparability for integral extensions, distinct comparable primes cannot have equal contractions.",
      "\\(P\\cap A\\subsetneq Q\\cap A\\)",
      "The contractions are always equal",
      "\\(P\\cap A\\) is maximal",
      "\\(Q\\cap A=(0)\\)"
    ]
  },
  "ca05.matsumura.ch03.q08": {
    "source": [
      "\\(A=\\mathbb F_5[x]\\), \\(B=A[y]/(y^2-x)\\)라 하자. 섬유환 \\(B/xB\\)에서 멱영인 원소의 개수를 정수로 입력하라. 0도 포함한다.",
      "섬유환은 \\(\\mathbb F_5[y]/(y^2)\\)이다. 상수항이 0인 원소만 멱영이고 \\(y\\)의 계수는 다섯 가지이므로 답은 5이다."
    ],
    "en": [
      "Let \\(A=\\mathbb F_5[x]\\) and \\(B=A[y]/(y^2-x)\\). Enter the number of nilpotent elements of the fiber ring \\(B/xB\\), including zero.",
      "The fiber ring is \\(\\mathbb F_5[y]/(y^2)\\). Its nilpotent elements are precisely those with zero constant coefficient, with five possibilities for the coefficient of \\(y\\)."
    ]
  },
  "ca05.matsumura.ch03.q09": {
    "source": [
      "체 \\(k\\)에 대해 \\(A=k[t^2,t^3]\\subset B=k[t]\\)이다. \\(I=(t^2)A\\)에 대해 옳은 것은?",
      "\\(t\\)는 모닉 다항식 \\(X^2-t^2\\)의 근이므로 정수적이다. \\(t^3\\)은 \\(IB\\cap A\\)에 속하지만 \\(t\\)가 \\(A\\)에 없으므로 \\(I\\)에는 속하지 않는다.",
      "확장은 정수적이지 않다",
      "\\(IB\\cap A=I\\)",
      "\\(IB\\cap A\\)는 \\(I\\)를 진포함한다",
      "\\(IB=B\\)"
    ],
    "en": [
      "For a field \\(k\\), let \\(A=k[t^2,t^3]\\subset B=k[t]\\) and \\(I=(t^2)A\\). Which statement is correct?",
      "\\(t\\) satisfies the monic polynomial \\(X^2-t^2\\). Also \\(t^3\\) belongs to \\(IB\\cap A\\) but not to \\(I\\), since \\(t\\) is not in \\(A\\).",
      "The extension is not integral",
      "\\(IB\\cap A=I\\)",
      "\\(IB\\cap A\\) strictly contains \\(I\\)",
      "\\(IB=B\\)"
    ]
  },
  "ca05.matsumura.ch04.q01": {
    "source": [
      "체 \\(K=k(t)\\)에서 \\(v=\\operatorname{ord}_t\\)이고 \\(V=\\{0\\}\\cup\\{f:v(f)\\ge0\\}\\)이다. 다음 중 \\(V\\)의 단원은?",
      "단원은 값이 0인 원소이다. \\(1+t\\)의 값은 0이다.",
      "\\(t\\)",
      "\\(1+t\\)",
      "\\(t^{-1}\\)",
      "\\(0\\)"
    ],
    "en": [
      "In \\(K=k(t)\\), let \\(v=\\operatorname{ord}_t\\) and \\(V=\\{0\\}\\cup\\{f:v(f)\\ge0\\}\\). Which is a unit of \\(V\\)?",
      "Units are precisely elements of value zero. The value of \\(1+t\\) is zero.",
      "\\(t\\)",
      "\\(1+t\\)",
      "\\(t^{-1}\\)",
      "\\(0\\)"
    ]
  },
  "ca05.matsumura.ch04.q02": {
    "source": [
      "\\(V=\\mathbb F_7[t]_{(t)}\\)의 잉여체를 \\(\\mathbb F_7\\)과 동일시한다. \\((3t^2+t^4)/(2t^2+t^3)\\)의 잉여류를 \\(0\\)부터 \\(6\\) 사이의 정수로 입력하라.",
      "\\(t^2\\)를 약분해 \\((3+t^2)/(2+t)\\)로 쓴 뒤 \\(t=0\\)을 대입한다. \\(\\mathbb F_7\\)에서 \\(2^{-1}=4\\)이므로 \\(3\\cdot4=5\\)이다."
    ],
    "en": [
      "Identify the residue field of \\(V=\\mathbb F_7[t]_{(t)}\\) with \\(\\mathbb F_7\\). Enter the residue of \\((3t^2+t^4)/(2t^2+t^3)\\) as an integer from \\(0\\) to \\(6\\).",
      "Cancel \\(t^2\\) to obtain \\((3+t^2)/(2+t)\\) and set \\(t=0\\). In \\(\\mathbb F_7\\), \\(2^{-1}=4\\), so \\(3\\cdot4=5\\)."
    ]
  },
  "ca05.matsumura.ch04.q03": {
    "source": [
      "분수체 \\(K\\)를 갖는 부치환 \\(V\\)에서 영이 아닌 \\(a,b\\in V\\)에 대해 \\(v(a)<v(b)\\)이다. 옳은 것은?",
      "\\(v(b/a)>0\\)이므로 \\(b/a\\)는 극대 아이디얼에 속한다. 따라서 \\((b)\\)는 \\((a)\\)에 진포함된다.",
      "\\((b)\\subsetneq(a)\\)",
      "\\((a)\\subsetneq(b)\\)",
      "\\((a)=(b)\\)",
      "두 아이디얼은 비교 불가능하다"
    ],
    "en": [
      "Let \\(V\\) be a valuation ring with fraction field \\(K\\). For nonzero \\(a,b\\in V\\), suppose \\(v(a)<v(b)\\). Which statement is correct?",
      "Since \\(v(b/a)>0\\), the quotient belongs to the maximal ideal. Thus \\((b)\\) is strictly contained in \\((a)\\).",
      "\\((b)\\subsetneq(a)\\)",
      "\\((a)\\subsetneq(b)\\)",
      "\\((a)=(b)\\)",
      "The ideals are incomparable"
    ]
  },
  "ca05.matsumura.ch04.q04": {
    "source": [
      "분수체 \\(K\\)를 갖는 부치환 \\(V\\)의 임의의 두 아이디얼은 포함관계로 비교 가능하다.",
      "비교 불가능하면 \\(a\\in I\\setminus J\\), \\(b\\in J\\setminus I\\)를 고를 수 있다. \\(a/b\\) 또는 \\(b/a\\)가 \\(V\\)에 속하므로 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Any two ideals of a valuation ring \\(V\\) with fraction field \\(K\\) are comparable by inclusion.",
      "Otherwise choose \\(a\\in I\\setminus J\\) and \\(b\\in J\\setminus I\\). Either \\(a/b\\) or \\(b/a\\) belongs to \\(V\\), a contradiction.",
      "True",
      "False"
    ]
  },
  "ca05.matsumura.ch04.q05": {
    "source": [
      "\\(K=k(x,y)\\)에서 \\(R=k[x,y]_{(x,y)}\\)이다. \\(x\\)-진 부치환 \\(V=\\{0\\}\\cup\\{f:v_x(f)\\ge0\\}\\)에 대해 옳은 것은?",
      "\\(R\\)의 분모는 상수항이 0이 아니므로 값 0이다. 따라서 \\(R\\subset V\\)이다. 그러나 극대 아이디얼의 수축은 \\((x)R\\)이며 \\(y\\)는 \\(V\\)의 단원이다.",
      "\\(V\\)는 \\(R\\)을 지배한다",
      "\\(R\\)은 \\(V\\)에 포함되지 않는다",
      "\\(R\\subset V\\)이지만 \\(V\\)는 \\(R\\)을 지배하지 않는다",
      "\\(V=R\\)"
    ],
    "en": [
      "In \\(K=k(x,y)\\), let \\(R=k[x,y]_{(x,y)}\\). Which statement holds for the \\(x\\)-adic valuation ring \\(V=\\{0\\}\\cup\\{f:v_x(f)\\ge0\\}\\)?",
      "Denominators in \\(R\\) have nonzero constant term and value zero, so \\(R\\subset V\\). But the maximal ideal contracts to \\((x)R\\), and \\(y\\) is a unit of \\(V\\).",
      "\\(V\\) dominates \\(R\\)",
      "\\(R\\) is not contained in \\(V\\)",
      "\\(R\\subset V\\), but \\(V\\) does not dominate \\(R\\)",
      "\\(V=R\\)"
    ]
  },
  "ca05.matsumura.ch04.q06": {
    "source": [
      "\\(K=k((x))((y))\\)에서 값군 \\(\\mathbb Z^2\\)에 사전식 순서를 주고 \\(v(f)=(\\operatorname{ord}_y f,\\operatorname{ord}_x a)\\)라 하자. \\(a\\)는 \\(f\\)의 첫 번째 영 아닌 \\(y\\) 계수이다. \\(V=\\{0\\}\\cup\\{f:v(f)\\ge(0,0)\\}\\)의 Krull 차원은? 정수로 입력하시오.",
      "값군은 \\(x,y\\)의 값으로 생성되는 \\(\\mathbb Z^2\\) 전체이다. 볼록 부분군은 \\(0\\), \\(\\{0\\}\\times\\mathbb Z\\), \\(\\mathbb Z^2\\)뿐이다. 부치환의 소아이디얼과 볼록 부분군의 역순 대응에 의해 차원은 2이다."
    ],
    "en": [
      "In \\(K=k((x))((y))\\), give \\(\\mathbb Z^2\\) the lexicographic order and set \\(v(f)=(\\operatorname{ord}_y f,\\operatorname{ord}_x a)\\), where \\(a\\) is the leading nonzero coefficient in \\(y\\). What is the Krull dimension of \\(V=\\{0\\}\\cup\\{f:v(f)\\ge(0,0)\\}\\)? Enter an integer.",
      "The value group is all of \\(\\mathbb Z^2\\), generated by the values of \\(x,y\\). Its only convex subgroups are \\(0\\), \\(\\{0\\}\\times\\mathbb Z\\), and \\(\\mathbb Z^2\\). The order-reversing correspondence with prime ideals gives dimension 2."
    ]
  },
  "ca05.matsumura.ch04.q07": {
    "source": [
      "분수체 \\(K\\)를 갖는 부치환 \\(V\\)의 값군이 순서군 \\(\\mathbb Q\\) 전체이다. 극대 아이디얼 \\(M\\)에 대해 옳은 것은?",
      "양의 값에는 최소 원소가 없으므로 \\(M\\)은 주아이디얼이 아니다. 모든 유한 생성 아이디얼은 값이 최소인 생성원 하나로 생성되므로 \\(M\\)은 유한 생성도 아니다.",
      "\\(M=(0)\\)",
      "\\(M\\)은 영 아닌 주아이디얼이다",
      "\\(M\\)은 유한 생성이지만 주아이디얼이 아니다",
      "\\(M\\)은 유한 생성이 아니다"
    ],
    "en": [
      "Let a valuation ring \\(V\\) with fraction field \\(K\\) have value group the ordered group \\(\\mathbb Q\\). Which statement about its maximal ideal \\(M\\) is correct?",
      "There is no least positive value, so \\(M\\) is not principal. Every finitely generated ideal is generated by a generator of least value, hence \\(M\\) is not finitely generated.",
      "\\(M=(0)\\)",
      "\\(M\\) is a nonzero principal ideal",
      "\\(M\\) is finitely generated but not principal",
      "\\(M\\) is not finitely generated"
    ]
  },
  "ca05.matsumura.ch04.q08": {
    "source": [
      "\\(K=k(t)\\)에서 \\(V=k[t]_{(t)}\\)이다. \\(I=(t^3)\\), \\(J=(t^7)\\)에 대해 \\(V\\)-가군 \\((I+J)/(IJ)\\)의 길이는? 정수로 입력하시오.",
      "\\(I+J=(t^3)\\)이고 \\(IJ=(t^{10})\\)이다. 몫은 \\(V/(t^7)\\)과 동형이며 \\(t\\)의 거듭제곱에 따른 여과의 각 인자는 잉여체이다."
    ],
    "en": [
      "In \\(K=k(t)\\), let \\(V=k[t]_{(t)}\\). For \\(I=(t^3)\\) and \\(J=(t^7)\\), find the length of the \\(V\\)-module \\((I+J)/(IJ)\\). Enter an integer.",
      "We have \\(I+J=(t^3)\\) and \\(IJ=(t^{10})\\). The quotient is isomorphic to \\(V/(t^7)\\), whose filtration by powers of \\(t\\) has residue field factors."
    ]
  },
  "ca05.matsumura.ch04.q09": {
    "source": [
      "분수체 \\(K\\)를 갖는 부치환 \\(V\\)와 국소환 \\(R\\)에 대해 \\(R\\subset V\\subset K\\), \\(\\operatorname{Frac}(R)=K\\)이고 \\(V\\)가 \\(R\\)을 지배한다. \\(R\\) 자체도 부치환이면 반드시 성립하는 것은?",
      "만약 \\(z\\in V\\setminus R\\)이면 \\(z^{-1}\\in R\\)이고 이는 \\(R\\)의 비단원이다. 지배에 의해 \\(z^{-1}\\)은 \\(V\\)의 극대 아이디얼에 속하지만 \\(z\\)가 \\(V\\)에 있으므로 단원이다. 모순이다.",
      "\\(V\\)는 반드시 체이다",
      "\\(V=R\\)",
      "\\(R\\)의 극대 아이디얼은 반드시 영이다",
      "\\(V\\)는 반드시 이산 부치환이다"
    ],
    "en": [
      "Let \\(R\\subset V\\subset K\\), where \\(V\\) is a valuation ring, \\(R\\) is local, both have fraction field \\(K\\), and \\(V\\) dominates \\(R\\). If \\(R\\) is itself a valuation ring, what must hold?",
      "If \\(z\\in V\\setminus R\\), then \\(z^{-1}\\in R\\) is a nonunit of \\(R\\). Domination puts it in the maximal ideal of \\(V\\), but it is a unit since \\(z\\in V\\). This is a contradiction.",
      "\\(V\\) must be a field",
      "\\(V=R\\)",
      "The maximal ideal of \\(R\\) must be zero",
      "\\(V\\) must be a discrete valuation ring"
    ]
  }
});
