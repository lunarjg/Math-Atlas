// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pb04.klenke.ch02.q01": {
    "source": [
      "독립인 사건 A,B의 확률이 각각 \\(2/5\\), \\(3/4\\)이다. 둘 다 일어나지 않을 확률은?",
      "여사건도 독립이므로 \\((3/5)(1/4)=3/20\\)이다.",
      "\\(1/20\\)",
      "\\(3/20\\)",
      "\\(7/20\\)",
      "\\(9/20\\)"
    ],
    "en": [
      "Independent events \\(A\\) and \\(B\\) have probabilities \\(2/5\\) and \\(3/4\\). What is the probability that neither occurs?",
      "The complements are independent, so \\((3/5)(1/4)=3/20\\).",
      "\\(1/20\\)",
      "\\(3/20\\)",
      "\\(7/20\\)",
      "\\(9/20\\)"
    ]
  },
  "pb04.klenke.ch02.q02": {
    "source": [
      "균등한 \\(12\\)개 표본점에서 \\(A\\)의 크기는 \\(4\\), \\(B\\)의 크기는 \\(6\\)이다. 독립이 되려면 교집합의 크기는?",
      "\\(12(4/12)(6/12)=2\\)이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "en": [
      "On a uniform \\(12\\)-point space, \\(A\\) has size \\(4\\) and \\(B\\) has size \\(6\\). What intersection size makes them independent?",
      "The required size is \\(12(4/12)(6/12)=2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ]
  },
  "pb04.klenke.ch02.q03": {
    "source": [
      "X,Y가 독립이고 각각 실수값을 갖는다. 반드시 독립인 쌍은?",
      "각 변수에 별도로 가측함수를 적용하면 독립성이 보존된다.",
      "\\((X,X)\\)",
      "\\((X+Y,Y)\\)",
      "\\((X,X+Y)\\)",
      "\\((X^2,|Y|)\\)"
    ],
    "en": [
      "Let \\(X\\) and \\(Y\\) be independent real-valued variables. Which pair must be independent?",
      "Separate measurable transformations preserve independence.",
      "\\((X,X)\\)",
      "\\((X+Y,Y)\\)",
      "\\((X,X+Y)\\)",
      "\\((X^2,|Y|)\\)"
    ]
  },
  "pb04.klenke.ch02.q04": {
    "source": [
      "독립인 두 사건 A,B에 대해 \\(P(A)=1/3\\), \\(P(B)=1/2\\)이다. \\(12P(A\\cup B)\\)를 구하라. 답은 정수로 입력하라.",
      "합집합 확률은 \\(1/3+1/2-1/6=2/3\\)이다. 따라서 \\(8\\)이다."
    ],
    "en": [
      "For independent events A,B with \\(P(A)=1/3\\) and \\(P(B)=1/2\\), find \\(12P(A\\cup B)\\). Enter an integer.",
      "Inclusion–exclusion gives \\(1/3+1/2-1/6=2/3\\), hence \\(8\\)."
    ]
  },
  "pb04.klenke.ch02.q05": {
    "source": [
      "확률이 \\(0\\)인 사건은 모든 사건과 독립이다.",
      "교집합 확률과 확률의 곱이 모두 \\(0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "An event of probability zero is independent of every event.",
      "Both the intersection probability and the product of probabilities vanish.",
      "True",
      "False"
    ]
  },
  "pb04.klenke.ch02.q06": {
    "source": [
      "\\(U\\)가 \\(\\{0,1,2\\}\\)에서 균등분포를 따르고, 같은 집합에 값을 갖는 임의의 확률변수 \\(V\\)와 독립이라 하자. \\(W=(U+V)\\bmod3\\)일 때 \\(U\\)와 \\(W\\)의 독립성의 필요충분조건은?",
      "고정된 \\(V\\)의 값을 더하는 것은 독립인 균등변수 \\(U\\)의 가능한 값들을 순열하므로 \\(W\\)는 언제나 균등분포이다. \\(U=u\\)가 주어지면 \\(W\\)의 분포는 \\(V\\)의 분포를 \\(u\\)만큼 평행이동한 것이어서 \\(V\\)가 균등분포일 때에만 원래 균등분포와 일치한다.",
      "V의 분포에 아무 조건이 필요 없다.",
      "V가 균등분포를 따른다.",
      "V가 거의 확실하게 상수이다.",
      "V가 0을 취할 확률이 0이다."
    ],
    "en": [
      "Let \\(U\\) be uniform on \\(\\{0,1,2\\}\\) and independent of \\(V\\), an arbitrary variable taking values in the same set. Put \\(W=(U+V)\\bmod3\\). Which condition is necessary and sufficient for \\(U\\) and \\(W\\) to be independent?",
      "For every law of \\(V\\), the unconditional law of \\(W\\) is uniform because adding a fixed \\(V\\) permutes the values of the independent uniform \\(U\\). Given \\(U=u\\), the law of \\(W\\) is the translate of the law of \\(V\\) by \\(u\\), so it equals the unconditional uniform law exactly when \\(V\\) is uniform.",
      "No condition on the law of V is needed.",
      "V is uniform.",
      "V is constant almost surely.",
      "V assigns zero probability to 0."
    ]
  },
  "pb04.klenke.ch02.q07": {
    "source": [
      "독립인 공정한 비트 X,Y에 대해 \\(C=\\{X\\le Y\\}\\)이다. \\(C\\)로 조건화한 뒤 옳은 것은?",
      "조건부 표본점은 \\((0,0),(0,1),(1,1)\\)이다. \\(P(X=1,Y=0|C)=0\\)이지만 주변확률의 곱은 \\(1/9\\)이다.",
      "독립이고 둘 다 공정하다.",
      "독립이지만 공정하지 않다.",
      "종속이고 둘 다 공정하지 않다.",
      "종속이지만 둘 다 공정하다."
    ],
    "en": [
      "Let X,Y be independent fair bits and \\(C=\\{X\\le Y\\}\\). Which statement holds after conditioning on \\(C\\)?",
      "The conditional outcomes are \\((0,0),(0,1),(1,1)\\). The joint probability of \\(X=1,Y=0\\) is zero, whereas the product of the marginals is \\(1/9\\).",
      "Independent and both fair.",
      "Independent but not fair.",
      "Dependent and neither fair.",
      "Dependent but both fair."
    ]
  },
  "pb04.klenke.ch02.q08": {
    "source": [
      "\\(X\\)는 \\(-2,-1,1,2\\)에서 균등하고 \\(Y=X^2\\)이다. \\(16(P(X=2,Y=4)-P(X=2)P(Y=4))\\)를 구하라. 답은 정수로 입력하라.",
      "대칭성으로 \\(E[XY]=0\\)이지만 해당 차이는 \\(1/4-(1/4)(1/2)=1/8\\)이다. 따라서 \\(2\\)이다."
    ],
    "en": [
      "\\(X\\) is uniform on \\(-2,-1,1,2\\) and \\(Y=X^2\\). Find \\(16(P(X=2,Y=4)-P(X=2)P(Y=4))\\). Enter an integer.",
      "Symmetry gives \\(E[XY]=0\\), but the specified difference is \\(1/4-(1/4)(1/2)=1/8\\), giving \\(2\\)."
    ]
  },
  "pb04.klenke.ch02.q09": {
    "source": [
      "독립인 공정한 비트 \\(4\\)개에서 \\(A\\)는 처음 세 비트의 합이 짝수인 사건, \\(B\\)는 마지막 세 비트의 합이 짝수인 사건, \\(C\\)는 첫 비트와 마지막 비트가 같은 사건이다. \\(32(P(A\\cap B\\cap C)-P(A)P(B)P(C))\\)를 구하라. 답은 정수로 입력하라.",
      "A,B의 두 독립 선형 제약은 \\(4\\)개 해를 갖고 \\(C\\)를 함의한다. 각 사건 확률은 \\(1/2\\)이므로 \\(32(1/4-1/8)=4\\)이다."
    ],
    "en": [
      "For four independent fair bits, \\(A\\) is the event that the first three have even sum, \\(B\\) that the last three have even sum, and \\(C\\) that the first and last bits agree. Find \\(32(P(A\\cap B\\cap C)-P(A)P(B)P(C))\\). Enter an integer.",
      "The two independent binary linear constraints A,B have four solutions and imply \\(C\\). Each event has probability \\(1/2\\), so \\(32(1/4-1/8)=4\\)."
    ]
  },
  "pb04.klenke.ch03.q01": {
    "source": [
      "확률생성함수 \\(G(s)=(1+2s+3s^2)/6\\)인 변수 \\(X\\)에 대해 \\(P(X=1)\\)은?",
      "s의 계수는 \\(2/6=1/3\\)이다.",
      "\\(1/3\\)",
      "\\(1/6\\)",
      "\\(1/2\\)",
      "\\(2/3\\)"
    ],
    "en": [
      "For a variable \\(X\\) with probability generating function \\(G(s)=(1+2s+3s^2)/6\\), what is \\(P(X=1)\\)?",
      "The coefficient of s is \\(2/6=1/3\\).",
      "\\(1/3\\)",
      "\\(1/6\\)",
      "\\(1/2\\)",
      "\\(2/3\\)"
    ]
  },
  "pb04.klenke.ch03.q02": {
    "source": [
      "\\(G(s)=s^2(1+s)^2/4\\)인 변수의 평균은?",
      "\\(G'(1)=2+1=3\\)이다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the mean of a variable with \\(G(s)=s^2(1+s)^2/4\\)?",
      "\\(G'(1)=2+1=3\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ]
  },
  "pb04.klenke.ch03.q03": {
    "source": [
      "독립인 비음이 아닌 정수값 변수 X,Y의 생성함수가 G,H이다. \\(2X+Y\\)의 생성함수는?",
      "독립성으로 \\(E[s^{2X+Y}]=G(s^2)H(s)\\)이다.",
      "\\(2G(s)H(s)\\)",
      "\\(G(s^2)H(s)\\)",
      "\\(G(s)^2H(s)\\)",
      "\\(G(2s)H(s)\\)"
    ],
    "en": [
      "Independent nonnegative integer-valued X,Y have PGFs G,H. What is the PGF of \\(2X+Y\\)?",
      "Independence gives \\(E[s^{2X+Y}]=G(s^2)H(s)\\).",
      "\\(2G(s)H(s)\\)",
      "\\(G(s^2)H(s)\\)",
      "\\(G(s)^2H(s)\\)",
      "\\(G(2s)H(s)\\)"
    ]
  },
  "pb04.klenke.ch03.q04": {
    "source": [
      "\\(G(s)=(1+s+s^3)/3\\)일 때 \\(3E[X(X-1)]\\)을 구하라. 답은 정수로 입력하라.",
      "\\(G''(1)=6/3\\)이므로 답은 \\(6\\)이다."
    ],
    "en": [
      "If \\(G(s)=(1+s+s^3)/3\\), find \\(3E[X(X-1)]\\). Enter an integer.",
      "\\(G''(1)=6/3\\), so the answer is \\(6\\)."
    ]
  },
  "pb04.klenke.ch03.q05": {
    "source": [
      "두 비음이 아닌 정수값 변수의 확률생성함수가 \\(0<s<1\\)에서 같으면 분포가 같다.",
      "멱급수의 유일성으로 모든 계수가 같다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two nonnegative integer-valued variables have equal PGFs on \\(0<s<1\\), their distributions agree.",
      "Uniqueness of power series gives equality of all coefficients.",
      "True",
      "False"
    ]
  },
  "pb04.klenke.ch03.q06": {
    "source": [
      "X,Y는 각각 \\(0,1,2\\)에서 균등하다. 결합확률 행렬은 행과 열을 \\(0,1,2\\) 순서로 두고 \\((1/9)\\) 곱하기 행렬 \\(\\begin{pmatrix}1&2&0\\\\0&1&2\\\\2&0&1\\end{pmatrix}\\)이다. 어느 진술이 옳은가?",
      "\\(P(X+Y=1)=2/9\\), \\(P(X+Y=2)=3/9\\), \\(P(X+Y=3)=2/9\\)이며 양 끝은 \\(1/9\\)이다. 따라서 합의 생성함수는 주변 생성함수의 곱과 같지만 \\(P(X=0,Y=1)=2/9\\)로 독립은 아니다.",
      "독립이며 합의 생성함수는 곱과 다르다.",
      "독립이며 합의 생성함수는 곱과 같다.",
      "종속이며 합의 생성함수는 곱과 다르다.",
      "종속이지만 합의 생성함수는 곱과 같다."
    ],
    "en": [
      "X,Y are each uniform on \\(0,1,2\\). Their joint probability matrix, with rows and columns ordered \\(0,1,2\\), is \\((1/9)\\) times \\(\\begin{pmatrix}1&2&0\\\\0&1&2\\\\2&0&1\\end{pmatrix}\\). Which statement is correct?",
      "The sum probabilities are \\(1,2,3,2,1\\) divided by \\(9\\). Thus its PGF equals the product of marginal PGFs, yet \\(P(X=0,Y=1)=2/9\\), so independence fails.",
      "Independent, with sum PGF different from the product.",
      "Independent, with sum PGF equal to the product.",
      "Dependent, with sum PGF different from the product.",
      "Dependent, with sum PGF equal to the product."
    ]
  },
  "pb04.klenke.ch03.q07": {
    "source": [
      "독립이고 동일 분포인 비음이 아닌 정수값 변수 X,Y의 합의 생성함수가 \\((1+s^2)^2/4\\)이다. \\(X\\)의 분포는?",
      "\\(G(s)^2=(1+s^2)^2/4\\)이고 \\(0\\le s\\le 1\\)에서 G(s)는 양수이므로 양의 제곱근을 택한다. 계수는 \\(0\\)과 \\(2\\)에 각각 \\(1/2\\)이다.",
      "\\(0,2\\)에 각각 \\(1/2\\)",
      "\\(0,1\\)에 각각 \\(1/2\\)",
      "\\(1\\)에 확률 \\(1\\)",
      "\\(0,1,2\\)에 각각 \\(1/3\\)"
    ],
    "en": [
      "Independent identically distributed nonnegative integer-valued X,Y have sum PGF \\((1+s^2)^2/4\\). What is the distribution of \\(X\\)?",
      "Since \\(G(s)^2=(1+s^2)^2/4\\) and G(s) is positive on \\(0\\le s\\le 1\\), take the positive square root. Its coefficients assign mass \\(1/2\\) to each of \\(0\\) and \\(2\\).",
      "Mass \\(1/2\\) each at \\(0\\) and \\(2\\)",
      "Mass \\(1/2\\) each at \\(0\\) and \\(1\\)",
      "Mass \\(1\\) at \\(1\\)",
      "Mass \\(1/3\\) each at \\(0,1,2\\)"
    ]
  },
  "pb04.klenke.ch03.q08": {
    "source": [
      "\\(N\\)은 \\(1,3\\)에서 균등하고, \\(N\\)과 독립인 iid 변수 Z_i는 \\(0,2\\)에서 균등하다. \\(S=Z_1+\\cdots +Z_N\\)일 때 \\(16P(S=2)\\)를 구하라. 답은 정수로 입력하라.",
      "생성함수는 \\((H+H^3)/2\\), \\(H=(1+s^2)/2\\)이다. \\(s^2\\)의 계수는 \\(1/4+3/16=7/16\\)이다."
    ],
    "en": [
      "\\(N\\) is uniform on \\(1,3\\) and independent of iid variables Z_i uniform on \\(0,2\\). For \\(S=Z_1+\\cdots +Z_N\\), find \\(16P(S=2)\\). Enter an integer.",
      "The PGF is \\((H+H^3)/2\\) with \\(H=(1+s^2)/2\\). The coefficient of \\(s^2\\) is \\(1/4+3/16=7/16\\)."
    ]
  },
  "pb04.klenke.ch03.q09": {
    "source": [
      "독립인 X,Y의 생성함수는 각각 \\((1+s+s^2)/3\\), \\((1+s^3)/2\\)이다. \\(T=X+Y\\)로 두고 6(P(T가 짝수)−P(T≤3))을 구하라. 답은 정수로 입력하라.",
      "곱은 \\((1+s+s^2+s^3+s^4+s^5)/6\\)이다. 짝수 확률은 \\(3/6\\), \\(3\\) 이하 확률은 \\(4/6\\)이므로 답은 \\(-1\\)이다."
    ],
    "en": [
      "Independent X,Y have PGFs \\((1+s+s^2)/3\\) and \\((1+s^3)/2\\). Let \\(T=X+Y\\). Find 6(P(T is even)−P(T≤3)). Enter an integer.",
      "The product is \\((1+s+s^2+s^3+s^4+s^5)/6\\). The two probabilities are \\(3/6\\) and \\(4/6\\), giving \\(-1\\)."
    ]
  }
});
