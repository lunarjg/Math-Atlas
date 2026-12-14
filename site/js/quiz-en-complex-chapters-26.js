// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx26.stein.ch09.q01": {
    "source": [
      "\\(\\Lambda=\\mathbb Z+i\\mathbb Z\\)에 대한 바이어슈트라스 함수 \\(\\wp\\)의 \\(z=0\\)에서의 극 차수는?",
      "로랑 전개의 주부분은 \\(z^{-2}\\)이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "What is the pole order at \\(z=0\\) of the Weierstrass function \\(\\wp\\) for \\(\\Lambda=\\mathbb Z+i\\mathbb Z\\)?",
      "The principal part of its Laurent expansion is \\(z^{-2}\\).",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "cx26.stein.ch09.q02": {
    "source": [
      "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)가 기본영역에서 중복도를 포함해 극을 3개 갖는다. 영점의 총 중복도는?",
      "편각 원리에서 마주 보는 변의 적분이 상쇄된다.",
      "1",
      "2",
      "3",
      "6"
    ],
    "en": [
      "An elliptic function \\(f\\) for a lattice \\(\\Lambda\\) has three poles counted with multiplicity in a fundamental domain. What is the total zero multiplicity?",
      "Opposite edge integrals cancel in the argument principle.",
      "1",
      "2",
      "3",
      "6"
    ]
  },
  "cx26.stein.ch09.q03": {
    "source": [
      "\\(\\wp\\)가 격자에 대한 바이어슈트라스 함수일 때 \\(\\wp^2+\\wp^{\\prime}\\)의 원점 극 차수를 구하라. 답은 정수로 입력하라.",
      "두 항의 극 차수는 각각 \\(4,3\\)이므로 최고차 항은 상쇄되지 않는다."
    ],
    "en": [
      "Find the pole order at the origin of \\(\\wp^2+\\wp^{\\prime}\\), where \\(\\wp\\) is the Weierstrass function. Enter an integer.",
      "The pole orders are \\(4,3\\), respectively, so the leading term cannot cancel."
    ]
  },
  "cx26.stein.ch09.q04": {
    "source": [
      "\\(a\\notin\\Lambda\\)이고 \\(2a\\notin\\Lambda\\)이다. \\(\\wp(z)-\\wp(a)\\)의 영점은 격자 법으로 무엇인가?",
      "짝함수이므로 \\(a,-a\\)가 서로 다른 영점이며 극의 총 차수가 2이므로 둘 다 단순하다.",
      "\\(a,-a\\)",
      "\\(a\\) (이중 영점)",
      "\\(0,a\\)",
      "\\(-a\\) (이중 영점)"
    ],
    "en": [
      "Suppose \\(a\\notin\\Lambda\\) and \\(2a\\notin\\Lambda\\). What are the zeros of \\(\\wp(z)-\\wp(a)\\) modulo the lattice?",
      "Evenness gives two distinct zeros \\(a,-a\\). The total pole order is two, so both are simple.",
      "\\(a,-a\\)",
      "\\(a\\) (double zero)",
      "\\(0,a\\)",
      "\\(-a\\) (double zero)"
    ]
  },
  "cx26.stein.ch09.q05": {
    "source": [
      "복소평면 전체에서 정칙인 타원함수는 상수이다.",
      "콤팩트한 기본 평행사변형에서 유계이고 주기성으로 전평면에서 유계이다. 리우빌 정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "An elliptic function holomorphic on the entire complex plane is constant.",
      "It is bounded on a compact fundamental parallelogram and hence globally bounded by periodicity. Apply Liouville’s theorem.",
      "True",
      "False"
    ]
  },
  "cx26.stein.ch09.q06": {
    "source": [
      "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)의 유일한 극은 격자 법으로 원점에 있고, 주부분은 \\(z^{-3}+2z^{-2}\\)이다. 가능한 \\(f\\)는?",
      "\\(\\wp^{\\prime}\\sim-2z^{-3}\\), \\(\\wp\\sim z^{-2}\\)이므로 주부분을 맞춘 뒤 차이는 상수이다.",
      "\\(\\wp^{\\prime}+2\\wp\\)",
      "\\(-2\\wp^{\\prime}+\\wp\\)",
      "\\(-\\wp^{\\prime}/2+2\\wp\\)",
      "\\(\\wp^2+2\\wp\\)"
    ],
    "en": [
      "An elliptic function \\(f\\) has its only pole modulo \\(\\Lambda\\) at zero, with principal part \\(z^{-3}+2z^{-2}\\). Which expression is possible?",
      "Use \\(\\wp^{\\prime}\\sim-2z^{-3}\\) and \\(\\wp\\sim z^{-2}\\). After matching principal parts the difference is constant.",
      "\\(\\wp^{\\prime}+2\\wp\\)",
      "\\(-2\\wp^{\\prime}+\\wp\\)",
      "\\(-\\wp^{\\prime}/2+2\\wp\\)",
      "\\(\\wp^2+2\\wp\\)"
    ]
  },
  "cx26.stein.ch09.q07": {
    "source": [
      "\\(\\Lambda\\)에 대한 \\(\\wp\\)의 서로 다른 세 비영 반주기 값을 \\(e_1,e_2,e_3\\)라 하자. \\(\\prod_{j=1}^3(\\wp-e_j)^2/(\\wp^{\\prime})^2\\)의 기본영역 내 영점 총 중복도를 구하라. 답은 정수로 입력하라.",
      "미분방정식 \\((\\wp^{\\prime})^2=4\\prod_j(\\wp-e_j)\\)으로 몫은 \\((\\wp^{\\prime})^2/16\\)이다. 원점에서 6차 극만 있으므로 영점 총 차수는 6이다."
    ],
    "en": [
      "Let \\(e_1,e_2,e_3\\) be the distinct values of \\(\\wp\\) at the three nonzero half-periods. Find the total zero multiplicity per fundamental domain of \\(\\prod_{j=1}^3(\\wp-e_j)^2/(\\wp^{\\prime})^2\\). Enter an integer.",
      "The differential equation \\((\\wp^{\\prime})^2=4\\prod_j(\\wp-e_j)\\) reduces the quotient to \\((\\wp^{\\prime})^2/16\\). Its sole pole has order six, so the total zero multiplicity is six."
    ]
  },
  "cx26.stein.ch09.q08": {
    "source": [
      "\\(\\Lambda=\\mathbb Z+i\\mathbb Z\\)에서 영점이 \\(1/5,2/5\\), 극이 \\(i/5,b\\)인 타원함수를 원한다(모두 단순). 가능한 \\(b\\)는?",
      "타원함수의 인자 합 조건은 \\(3/5-i/5-b\\in\\Lambda\\)이다. 차수가 0이고 이 조건을 만족하는 인자는 주인자이다.",
      "\\(3/5+i/5\\)",
      "\\((3-i)/5\\)",
      "\\((1-i)/5\\)",
      "\\((2-i)/5\\)"
    ],
    "en": [
      "For \\(\\Lambda=\\mathbb Z+i\\mathbb Z\\), an elliptic function is sought with simple zeros at \\(1/5,2/5\\) and simple poles at \\(i/5,b\\). Which \\(b\\) is possible?",
      "The elliptic divisor condition is \\(3/5-i/5-b\\in\\Lambda\\). A degree-zero divisor satisfying this condition is principal.",
      "\\(3/5+i/5\\)",
      "\\((3-i)/5\\)",
      "\\((1-i)/5\\)",
      "\\((2-i)/5\\)"
    ]
  },
  "cx26.stein.ch09.q09": {
    "source": [
      "격자에 대한 타원함수 중 원점에서만 최대 7차 극을 허용하고 홀함수인 것들의 복소 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
      "홀수 음의 지수만 가능하며 유수 합 조건으로 1차 항은 없다. \\(\\wp^{\\prime},\\wp^{(3)},\\wp^{(5)}\\)가 각각 3,5,7차 주항을 제공한다. 주부분을 제거하면 홀 상수는 0이다."
    ],
    "en": [
      "Find the complex dimension of the space of odd elliptic functions with no poles except a possible pole of order at most seven at the origin modulo the lattice. Enter an integer.",
      "Only odd negative powers occur, and the residue condition removes the simple-pole term. The functions \\(\\wp^{\\prime},\\wp^{(3)},\\wp^{(5)}\\) supply leading orders 3, 5, 7. Removing principal parts leaves an odd constant, hence zero."
    ]
  },
  "cx26.stein.ch10.q01": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta(z+\\tau)/\\theta(z)\\)의 유리형 연장식은?",
      "급수에서 지표를 \\(n+1\\)로 바꾸면 된다.",
      "\\(1\\)",
      "\\(e^{-\\pi i\\tau-2\\pi iz}\\)",
      "\\(e^{\\pi i\\tau+2\\pi iz}\\)",
      "\\(-1\\)"
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). What is the meromorphic extension of \\(\\theta(z+\\tau)/\\theta(z)\\)?",
      "Reindex the series by \\(n+1\\).",
      "\\(1\\)",
      "\\(e^{-\\pi i\\tau-2\\pi iz}\\)",
      "\\(e^{\\pi i\\tau+2\\pi iz}\\)",
      "\\(-1\\)"
    ]
  },
  "cx26.stein.ch10.q02": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. 임의의 \\(a\\in\\mathbb C\\)에 대해 \\(\\theta(z+a)/\\theta(z)\\)가 \\(\\tau\\) 이동에서 얻는 승수는?",
      "분자와 분모의 준주기 승수를 나누면 \\(e^{-2\\pi ia}\\)이다.",
      "\\(e^{-2\\pi iz}\\)",
      "\\(e^{2\\pi ia}\\)",
      "\\(e^{-2\\pi ia}\\)",
      "\\(e^{-\\pi i\\tau}\\)"
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). For arbitrary \\(a\\in\\mathbb C\\), what multiplier does \\(\\theta(z+a)/\\theta(z)\\) acquire under translation by \\(\\tau\\)?",
      "Dividing the quasi-periodic multipliers gives \\(e^{-2\\pi ia}\\).",
      "\\(e^{-2\\pi iz}\\)",
      "\\(e^{2\\pi ia}\\)",
      "\\(e^{-2\\pi ia}\\)",
      "\\(e^{-\\pi i\\tau}\\)"
    ]
  },
  "cx26.stein.ch10.q03": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta(z)^3\\)의 기본영역 내 영점 총 중복도를 구하라. 답은 정수로 입력하라.",
      "세타 함수는 격자 법으로 단순 영점 하나를 가지므로 세제곱의 중복도는 3이다."
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Find the total zero multiplicity of \\(\\theta(z)^3\\) in a fundamental domain. Enter an integer.",
      "Theta has one simple zero modulo the lattice, so its cube has total multiplicity three."
    ]
  },
  "cx26.stein.ch10.q04": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta^{\\prime}/\\theta\\)는 항상 \\(\\mathbb Z+\\tau\\mathbb Z\\)에 대한 타원함수이다.",
      "\\(\\tau\\) 이동 시 로그미분에 \\(-2\\pi i\\)가 더해지므로 거짓이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Assertion: \\(\\theta^{\\prime}/\\theta\\) is elliptic for \\(\\mathbb Z+\\tau\\mathbb Z\\).",
      "Translation by \\(\\tau\\) adds \\(-2\\pi i\\) to the logarithmic derivative, so the assertion is false.",
      "True",
      "False"
    ]
  },
  "cx26.stein.ch10.q05": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta\\)의 격자 법 유일한 영점은?",
      "\\(z=(1+\\tau)/2\\)에서 급수의 \\(n,-n-1\\) 항이 상쇄된다. 기본영역 영점 수는 1이다.",
      "\\((1+\\tau)/2\\)",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(\\tau/2\\)"
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Where is the unique zero of \\(\\theta\\) modulo the lattice?",
      "At \\(z=(1+\\tau)/2\\), terms indexed by \\(n,-n-1\\) cancel. The fundamental-domain zero count is one.",
      "\\((1+\\tau)/2\\)",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(\\tau/2\\)"
    ]
  },
  "cx26.stein.ch10.q06": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(F(z)=e^{2\\pi imz}\\theta(z+\\tau/3)\\theta(z+2\\tau/3)/\\theta(z)^2\\)가 타원함수가 되게 하는 정수 \\(m\\)은?",
      "1 이동은 자동으로 불변이다. \\(\\tau\\) 이동 승수는 \\(e^{2\\pi i(m-1)\\tau}\\)이며 허수부가 양수이므로 정확히 \\(m=1\\)이다.",
      "-1",
      "1",
      "2",
      "3"
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Which integer \\(m\\) makes \\(F(z)=e^{2\\pi imz}\\theta(z+\\tau/3)\\theta(z+2\\tau/3)/\\theta(z)^2\\) elliptic?",
      "Translation by 1 is automatic. The multiplier under \\(\\tau\\) is \\(e^{2\\pi i(m-1)\\tau}\\), which equals one precisely for \\(m=1\\) since the imaginary part is positive.",
      "-1",
      "1",
      "2",
      "3"
    ]
  },
  "cx26.stein.ch10.q07": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(h=(1+\\tau)/2\\), \\(a=1/4\\)라 하자. \\(F(z)=\\theta(z)^4/[\\theta(z)^2\\theta(z+a)\\theta(z-a)]\\)의 기본영역 내 극 총 차수를 구하라. 답은 정수로 입력하라.",
      "승수는 상쇄된다. \\(h\\)에서 분모의 2차 영점이 분자의 4차 영점과 상쇄되어 2차 영점이 남는다. \\(h\\pm a\\)는 서로 및 \\(h\\)와 격자 법으로 달라 각각 단순 극이다."
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Put \\(h=(1+\\tau)/2\\), \\(a=1/4\\). Find the total pole order per fundamental domain of \\(F(z)=\\theta(z)^4/[\\theta(z)^2\\theta(z+a)\\theta(z-a)]\\). Enter an integer.",
      "The multipliers cancel. At \\(h\\), the denominator zero of order two cancels against the numerator zero of order four, leaving a double zero. The points \\(h\\pm a\\) are distinct modulo the lattice from each other and from \\(h\\), giving two simple poles."
    ]
  },
  "cx26.stein.ch10.q08": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(G=(\\theta^{\\prime}/\\theta)^{\\prime}\\)라 하자. 격자 법으로 \\(G\\)의 유일한 극에서의 주부분은? \\(h=(1+\\tau)/2\\)이다.",
      "로그미분의 준주기 가산 상수는 미분하면 사라진다. 단순 영점에서 로그미분은 \\(1/(z-h)\\)와 정칙항의 합이므로 미분의 주부분은 음의 이차항이다.",
      "\\((z-h)^{-1}\\)",
      "\\((z-h)^{-2}\\)",
      "\\(-(z-h)^{-1}\\)",
      "\\(-(z-h)^{-2}\\)"
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Let \\(G=(\\theta^{\\prime}/\\theta)^{\\prime}\\). What is its principal part at its unique pole modulo the lattice? Put \\(h=(1+\\tau)/2\\).",
      "Differentiation removes the additive quasi-period of the logarithmic derivative. At a simple zero the logarithmic derivative is \\(1/(z-h)\\) plus a holomorphic term, so its derivative has the stated negative quadratic principal part.",
      "\\((z-h)^{-1}\\)",
      "\\((z-h)^{-2}\\)",
      "\\(-(z-h)^{-1}\\)",
      "\\(-(z-h)^{-2}\\)"
    ]
  },
  "cx26.stein.ch10.q09": {
    "source": [
      "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(F(z)=e^{2\\pi imz}[\\theta(z+(2+\\tau)/5)\\theta(z+1/3)/\\theta(z)^2]^r\\)가 \\(\\mathbb Z+\\tau\\mathbb Z\\)에 대한 타원함수가 되도록 하는 정수 \\(m\\)이 존재하는 최소 양의 정수 \\(r\\)을 구하라.",
      "1 이동은 자동으로 불변이고 \\(\\tau\\) 이동 승수는 \\(e^{2\\pi i[(m-r/5)\\tau-11r/15]}\\)이다. 그 절댓값이 1이려면 \\(m=r/5\\)여야 하며, 이때 위상이 자명하려면 정확히 \\(15\\mid r\\)이어야 하므로 \\(r=15\\), \\(m=3\\)이다."
    ],
    "en": [
      "Let \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\). Find the least positive integer \\(r\\) such that an integer \\(m\\) makes \\(F(z)=e^{2\\pi imz}[\\theta(z+(2+\\tau)/5)\\theta(z+1/3)/\\theta(z)^2]^r\\) elliptic for \\(\\mathbb Z+\\tau\\mathbb Z\\).",
      "The shift by 1 is automatic, and the shift by \\(\\tau\\) has multiplier \\(e^{2\\pi i[(m-r/5)\\tau-11r/15]}\\). Its modulus is one precisely when \\(m=r/5\\); its phase is then trivial exactly when \\(15\\mid r\\), giving \\(r=15\\) and \\(m=3\\)."
    ]
  }
});
