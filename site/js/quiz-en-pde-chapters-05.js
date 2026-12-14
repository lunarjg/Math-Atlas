// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pd05.john.ch03.q01": {
    "source": [
      "\\(u_x+3u_y=0\\)의 특성 직선은?",
      "법선 \\((-3,1)\\)과 수송 벡터의 내적은 0이다.",
      "\\(x+3y=C\\)",
      "\\(y-3x=C\\)",
      "\\(x=C\\)",
      "\\(y=C\\)"
    ],
    "en": [
      "Which lines are characteristic for \\(u_x+3u_y=0\\)?",
      "The normal \\((-3,1)\\) is orthogonal to the transport vector.",
      "\\(x+3y=C\\)",
      "\\(y-3x=C\\)",
      "\\(x=C\\)",
      "\\(y=C\\)"
    ]
  },
  "pd05.john.ch03.q02": {
    "source": [
      "\\(u_{xx}-4u_{yy}=0\\)에서 비특성 초기 직선은?",
      "주기호는 \\(\\xi^2-4\\eta^2\\)이며 \\(x=0\\)의 법선에서 1이다. 나머지 법선에서는 0이다.",
      "\\(y=2x\\)",
      "\\(y=-2x\\)",
      "\\(x=0\\)",
      "\\(y=2x+1\\)"
    ],
    "en": [
      "Which initial line is noncharacteristic for \\(u_{xx}-4u_{yy}=0\\)?",
      "The principal symbol is \\(\\xi^2-4\\eta^2\\); it equals 1 on the normal to \\(x=0\\) and vanishes on the other normals.",
      "\\(y=2x\\)",
      "\\(y=-2x\\)",
      "\\(x=0\\)",
      "\\(y=2x+1\\)"
    ]
  },
  "pd05.john.ch03.q03": {
    "source": [
      "\\(u_t-2u_x=0\\), \\(u(x,0)=x^2\\)일 때 \\(u(1,2)\\)는? 답은 정수로 입력하라.",
      "특성을 따라 \\(x+2t\\)가 일정하므로 \\(u=(x+2t)^2\\)이다."
    ],
    "en": [
      "For \\(u_t-2u_x=0\\), \\(u(x,0)=x^2\\), find \\(u(1,2)\\). Enter an integer.",
      "Along characteristics \\(x+2t\\) is constant, so \\(u=(x+2t)^2\\)."
    ]
  },
  "pd05.john.ch03.q04": {
    "source": [
      "해석적 계수의 3계 선형 PDE에서 비특성 초곡면에 대한 표준 Cauchy 데이터는?",
      "법선 방향 0, 1, 2계 미분을 지정한다.",
      "함수와 1·2계 법선 미분",
      "함수만",
      "3계 법선 미분만",
      "모든 차수의 미분"
    ],
    "en": [
      "What are the standard Cauchy data on a noncharacteristic hypersurface for a third-order linear PDE with analytic coefficients?",
      "Prescribe normal derivatives of orders 0, 1, and 2.",
      "The function and its first two normal derivatives",
      "The function alone",
      "Only the third normal derivative",
      "Derivatives of every order"
    ]
  },
  "pd05.john.ch03.q05": {
    "source": [
      "\\(u_{xx}+2u_{xy}-u_{yy}=0\\)의 주기호를 \\(\\xi=2,\\eta=-1\\)에서 평가하라. 미분을 실수 변수로 치환하는 관례를 쓴다. 답은 정수로 입력하라.",
      "\\(4-4-1=-1\\)이다."
    ],
    "en": [
      "Evaluate the principal symbol of \\(u_{xx}+2u_{xy}-u_{yy}=0\\) at \\(\\xi=2,\\eta=-1\\), replacing derivatives by real variables. Enter an integer.",
      "The value is \\(4-4-1=-1\\)."
    ]
  },
  "pd05.john.ch03.q06": {
    "source": [
      "\\(u_{xy}=0\\)에서 \\(u(x,0)=x^2\\), \\(u_y(x,0)=x\\)를 만족하는 국소 \\(C^2\\) 해의 개수에 대한 올바른 설명은?",
      "\\(u_{xy}=0\\)이면 초기선에서 \\(u_y(x,0)\\)는 \\(x\\)에 대해 상수여야 한다. 주어진 값은 \\(x\\) 자체이므로 모순이다.",
      "유일한 해",
      "정확히 두 해",
      "무한히 많은 해",
      "해 없음"
    ],
    "en": [
      "How many local \\(C^2\\) solutions of \\(u_{xy}=0\\) satisfy \\(u(x,0)=x^2\\) and \\(u_y(x,0)=x\\)?",
      "The equation makes \\(u_y(x,0)\\) constant in \\(x\\) along the initial line, contradicting the prescribed value \\(x\\).",
      "A unique solution",
      "Exactly two solutions",
      "Infinitely many solutions",
      "No solution"
    ]
  },
  "pd05.john.ch03.q07": {
    "source": [
      "\\(u_t+xu_x=0\\)에서 초기 곡선 \\(t=x^2\\)의 비특성 조건은?",
      "정의함수 \\(t-x^2\\)에 수송 연산자를 적용하면 \\(1-2x^2\\)이다.",
      "\\(x\\ne0\\)",
      "\\(2x^2\\ne1\\)",
      "\\(x^2\\ne1\\)",
      "모든 점"
    ],
    "en": [
      "For \\(u_t+xu_x=0\\), when is the initial curve \\(t=x^2\\) noncharacteristic?",
      "Applying the transport operator to the defining function \\(t-x^2\\) gives \\(1-2x^2\\).",
      "\\(x\\ne0\\)",
      "\\(2x^2\\ne1\\)",
      "\\(x^2\\ne1\\)",
      "Every point"
    ]
  },
  "pd05.john.ch03.q08": {
    "source": [
      "\\(u_{tt}-u_{xx}=0\\), \\(u(x,0)=x^3\\), \\(u_t(x,0)=-6x\\)일 때 \\(u(2,1)\\)은? 답은 정수로 입력하라.",
      "d’Alembert 공식으로 \\((27+1)/2+\\frac12\\int_1^3 -6s\\,ds=14-12=2\\)이다."
    ],
    "en": [
      "For \\(u_{tt}-u_{xx}=0\\), \\(u(x,0)=x^3\\), \\(u_t(x,0)=-6x\\), find \\(u(2,1)\\). Enter an integer.",
      "d’Alembert’s formula gives \\((27+1)/2+\\frac12\\int_1^3 -6s\\,ds=14-12=2\\)."
    ]
  },
  "pd05.john.ch03.q09": {
    "source": [
      "해석적 계수의 선형 PDE에서 초기 초곡면이 특성이면 영 Cauchy 데이터에 대한 해는 반드시 비유일하다.",
      "반례로 \\(xu_x+u=0\\)에서 초기면 \\(x=0\\)을 택한다. 이 면은 특성이고, \\((xu)_x=0\\)이므로 \\(xu\\)는 \\(x\\)에 대해 일정하며 \\(x=0\\)에서 0이다. 따라서 \\(u\\)는 \\(x\\ne0\\)에서 0이고 연속성으로 \\(x=0\\)에서도 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a linear PDE with analytic coefficients, a characteristic initial hypersurface necessarily implies nonuniqueness for zero Cauchy data.",
      "For a counterexample, take \\(xu_x+u=0\\) with initial hypersurface \\(x=0\\), which is characteristic. Since \\((xu)_x=0\\), \\(xu\\) is constant in \\(x\\) and vanishes at \\(x=0\\). Thus \\(u=0\\) for \\(x\\ne0\\) and also at \\(x=0\\) by continuity.",
      "True",
      "False"
    ]
  },
  "pd05.john.ch06.q01": {
    "source": [
      "다음 중 \\(\\mathbb R^2\\)에서 타원형인 4계 연산자는?",
      "\\(\\xi^4+\\eta^4\\)는 영이 아닌 모든 실수 공변수에서 양수이다. 나머지는 영이 아닌 실수 영점을 갖는다.",
      "\\(\\partial_x^4-\\partial_y^4\\)",
      "\\(\\partial_x^2\\partial_y^2\\)",
      "\\(\\partial_x^4+\\partial_y^4\\)",
      "\\(\\partial_x^4\\)"
    ],
    "en": [
      "Which fourth-order operator is elliptic on \\(\\mathbb R^2\\)?",
      "The symbol \\(\\xi^4+\\eta^4\\) is positive at every nonzero real covector. The others have nonzero real zeros.",
      "\\(\\partial_x^4-\\partial_y^4\\)",
      "\\(\\partial_x^2\\partial_y^2\\)",
      "\\(\\partial_x^4+\\partial_y^4\\)",
      "\\(\\partial_x^4\\)"
    ]
  },
  "pd05.john.ch06.q02": {
    "source": [
      "\\(P=\\Delta^2+\\partial_x^3-7\\)의 실수 치환 주기호는?",
      "4계 항만 남기면 \\((\\xi^2+\\eta^2)^2\\)이다.",
      "\\((\\xi^2+\\eta^2)^2\\)",
      "\\(\\xi^4+\\eta^4\\)",
      "\\((\\xi^2+\\eta^2)^2+\\xi^3\\)",
      "\\(\\xi^2+\\eta^2\\)"
    ],
    "en": [
      "What is the principal symbol of \\(P=\\Delta^2+\\partial_x^3-7\\) under real-variable substitution?",
      "Keeping only fourth-order terms gives \\((\\xi^2+\\eta^2)^2\\).",
      "\\((\\xi^2+\\eta^2)^2\\)",
      "\\(\\xi^4+\\eta^4\\)",
      "\\((\\xi^2+\\eta^2)^2+\\xi^3\\)",
      "\\(\\xi^2+\\eta^2\\)"
    ]
  },
  "pd05.john.ch06.q03": {
    "source": [
      "\\(\\Delta^2(x^2y^2)\\)의 상수값은? 답은 정수로 입력하라.",
      "첫 Laplacian은 \\(2y^2+2x^2\\), 두 번째는 8이다."
    ],
    "en": [
      "Find the constant value of \\(\\Delta^2(x^2y^2)\\). Enter an integer.",
      "The first Laplacian gives \\(2y^2+2x^2\\), and the second gives 8."
    ]
  },
  "pd05.john.ch06.q04": {
    "source": [
      "실수 계수의 동차 홀수 차수 주기호가 \\(\\mathbb R^2\\)에서 타원형일 수 없는 이유는?",
      "단위원에서 서로 반대인 점의 값은 부호가 반대이고 연속 경로가 있으므로 영점이 존재한다.",
      "항상 상수이므로",
      "단위원에서 부호 변화가 영점을 강제하므로",
      "모든 홀수 차수 다항식이 항등적으로 0이므로",
      "저계 항이 없으므로"
    ],
    "en": [
      "Why can a real homogeneous principal symbol of odd degree not be elliptic on \\(\\mathbb R^2\\)?",
      "Antipodal values on the unit circle have opposite signs, and continuity along a connecting path forces a zero.",
      "It is always constant",
      "A sign change on the unit circle forces a zero",
      "Every odd-degree polynomial vanishes identically",
      "There are no lower-order terms"
    ]
  },
  "pd05.john.ch06.q05": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(u(x,y)=\\cos(2x-y)\\)라 하자. \\((\\Delta^2u)(0,0)\\)의 값을 구하라. 답은 정수로 입력하라.",
      "\\(\\Delta u=-(2^2+(-1)^2)u=-5u\\)이므로 \\(\\Delta^2u=25u\\)이다. 원점에서 \\(u(0,0)=1\\)이다."
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(u(x,y)=\\cos(2x-y)\\). Find \\((\\Delta^2u)(0,0)\\). Enter an integer.",
      "As \\(\\Delta u=-(2^2+(-1)^2)u=-5u\\), one has \\(\\Delta^2u=25u\\). At the origin, \\(u(0,0)=1\\)."
    ]
  },
  "pd05.john.ch06.q06": {
    "source": [
      "실수 매개변수 \\(a\\)에 대해 \\(p(\\xi,\\eta)=\\xi^4+a\\xi^2\\eta^2+\\eta^4\\)가 실수 공변수에서 타원형일 필요충분조건은?",
      "\\(p=(\\xi^2-\\eta^2)^2+(a+2)\\xi^2\\eta^2\\)이다. \\(a>-2\\)이면 양수이고, 등호에서는 대각선에서 0, 더 작으면 축과 대각선 사이에 영점이 있다.",
      "\\(a\\ge-2\\)",
      "\\(a>0\\)",
      "\\(a\\ne-2\\)",
      "\\(a>-2\\)"
    ],
    "en": [
      "For a real parameter \\(a\\), what is the necessary and sufficient condition for \\(p(\\xi,\\eta)=\\xi^4+a\\xi^2\\eta^2+\\eta^4\\) to be elliptic on real covectors?",
      "Write \\(p=(\\xi^2-\\eta^2)^2+(a+2)\\xi^2\\eta^2\\). It is positive for \\(a>-2\\); equality gives diagonal zeros, and smaller values give a zero between an axis and a diagonal.",
      "\\(a\\ge-2\\)",
      "\\(a>0\\)",
      "\\(a\\ne-2\\)",
      "\\(a>-2\\)"
    ]
  },
  "pd05.john.ch06.q07": {
    "source": [
      "\\(\\Delta^2u=0\\)의 모든 다항식 해가 조화함수라는 주장을 반박하는 다항식은?",
      "\\(\\Delta(x^2+y^2)=4\\)이지만 그 Laplacian은 0이다. 다른 선택지는 조화함수이거나 4계 방정식을 만족하지 않는다.",
      "\\(x^2+y^2\\)",
      "\\(xy\\)",
      "\\(x^4\\)",
      "\\(x^2-y^2\\)"
    ],
    "en": [
      "Which polynomial refutes the claim that every polynomial solution of \\(\\Delta^2u=0\\) is harmonic?",
      "The Laplacian of \\(x^2+y^2\\) is 4, whose Laplacian is zero. The other choices are harmonic or fail the fourth-order equation.",
      "\\(x^2+y^2\\)",
      "\\(xy\\)",
      "\\(x^4\\)",
      "\\(x^2-y^2\\)"
    ]
  },
  "pd05.john.ch06.q08": {
    "source": [
      "\\(\\mathbb R^2\\)에서 5차 동차 실수 다항식 중 \\(\\Delta^2u=0\\)인 공간의 차원은? 답은 정수로 입력하라.",
      "정의역 차원은 6, 공역인 1차 동차 공간 차원은 2이다. \\(\\Delta^2x^5=120x\\), \\(\\Delta^2y^5=120y\\)로 전사이므로 핵 차원은 4이다."
    ],
    "en": [
      "Find the dimension of the space of real homogeneous polynomials of degree 5 on \\(\\mathbb R^2\\) satisfying \\(\\Delta^2u=0\\). Enter an integer.",
      "The domain has dimension 6 and the degree-one target has dimension 2. Since \\(\\Delta^2x^5=120x\\) and \\(\\Delta^2y^5=120y\\), the map is surjective and its kernel has dimension 4."
    ]
  },
  "pd05.john.ch06.q09": {
    "source": [
      "상수계수 타원형 연산자 \\(P\\)의 전체 Fourier 기호는 모든 영이 아닌 실수 주파수에서 반드시 영이 아니다.",
      "반례 \\(P=\\Delta^2-1\\)은 타원형이지만 Fourier 기호 \\(|\\xi|^4-1\\)은 단위 구면에서 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The full Fourier symbol of a constant-coefficient elliptic operator \\(P\\) must be nonzero at every nonzero real frequency.",
      "The elliptic operator \\(P=\\Delta^2-1\\) has full Fourier symbol \\(|\\xi|^4-1\\), which vanishes on the unit sphere.",
      "True",
      "False"
    ]
  }
});
