// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "od05.coddington.ch07.q01": {
    "source": [
      "구간 \\([0,\\pi]\\)에서 \\(-y''=\\lambda y\\)의 Dirichlet 조건에 대한 최저 고유값은?",
      "고유함수는 \\(\\sin(nx)\\), 고유값은 \\(n^2\\)이며 양의 정수 n 중 최소는 1이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the lowest Dirichlet eigenvalue of \\(-y''=\\lambda y\\) on \\([0,\\pi]\\)?",
      "The eigenfunctions are \\(\\sin(nx)\\) with eigenvalues \\(n^2\\) for positive integers n.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "od05.coddington.ch07.q02": {
    "source": [
      "정칙 자기수반 Sturm–Liouville 문제에서 서로 다른 고유값의 실수 고유함수는 어떤 내적에 대해 직교하는가? \\(-(py')'+qy=\\lambda wy\\).",
      "방정식을 교차 곱하여 빼고 적분하면 경계항이 소멸하여 가중치 w에 대한 직교성이 나온다.",
      "\\(\\int p uv\\)",
      "\\(\\int q uv\\)",
      "\\(\\int w uv\\)",
      "\\(\\int u'v\\)"
    ],
    "en": [
      "For a regular self-adjoint Sturm–Liouville problem, under which inner product are real eigenfunctions for distinct eigenvalues orthogonal? \\(-(py')'+qy=\\lambda wy\\).",
      "Subtracting the cross-multiplied equations and integrating eliminates the boundary term and yields orthogonality with weight w.",
      "\\(\\int p uv\\)",
      "\\(\\int q uv\\)",
      "\\(\\int w uv\\)",
      "\\(\\int u'v\\)"
    ]
  },
  "od05.coddington.ch07.q03": {
    "source": [
      "\\(-y''=\\lambda y\\)의 \\([0,1]\\) Neumann 문제에서 영 고유값의 고유공간은?",
      "영 고유값에서 해는 일차함수이며 양 끝의 도함수 조건으로 상수만 남는다.",
      "상수함수 공간",
      "일차함수 전체",
      "영공간",
      "이차함수 공간"
    ],
    "en": [
      "What is the zero eigenspace of the Neumann problem \\(-y''=\\lambda y\\) on \\([0,1]\\)?",
      "At eigenvalue zero the solutions are affine; the derivative conditions leave only constants.",
      "Constant functions",
      "All affine functions",
      "Zero space",
      "Quadratic functions"
    ]
  },
  "od05.coddington.ch07.q04": {
    "source": [
      "\\([0,\\pi]\\)에서 \\(-4y''=\\lambda y\\)에 \\(y(0)=y'(\\pi)=0\\)을 부과한다. 최저 고윳값은? 답은 정수로 입력하라.",
      "에너지 적분으로 고윳값은 양수이다. \\(y(x)=C\\sin(\\sqrt{\\lambda}x/2)\\)에 오른쪽 조건을 적용하면 최소 양의 주파수는 \\(1/2\\)이다."
    ],
    "en": [
      "On \\([0,\\pi]\\), impose \\(y(0)=y'(\\pi)=0\\) on \\(-4y''=\\lambda y\\). Find the lowest eigenvalue. Enter an integer.",
      "The energy identity gives positive eigenvalues. Imposing the right boundary condition on \\(C\\sin(\\sqrt{\\lambda}x/2)\\) gives \\(1/2\\) as the smallest positive frequency."
    ]
  },
  "od05.coddington.ch07.q05": {
    "source": [
      "정칙 실수 Sturm–Liouville 문제에서 분리형 자기수반 경계조건을 부과하면 각 고유공간은 1차원이다.",
      "한쪽 경계조건이 초기자료 공간을 1차원으로 제한하며 초기값 유일성이 적용된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every eigenspace of a regular real Sturm–Liouville problem with separated self-adjoint boundary conditions is one-dimensional.",
      "One endpoint condition restricts initial data to a line, and uniqueness of the initial-value problem applies.",
      "True",
      "False"
    ]
  },
  "od05.coddington.ch07.q06": {
    "source": [
      "\\([0,1]\\)에서 \\(-y''\\)에 \\(y'(0)=-y(0),\\ y(1)=0\\)을 부과한다. 최저 고유값은?",
      "이차형식은 \\(\\int_0^1|y'|^2-|y(0)|^2\\ge0\\)이다. Cauchy–Schwarz로 부등식이 성립하고 \\(y=1-x\\)에서 영이 된다.",
      "음수",
      "0",
      "양수",
      "최저값 없음"
    ],
    "en": [
      "For \\(-y''\\) on \\([0,1]\\) with \\(y'(0)=-y(0),\\ y(1)=0\\), what is the lowest eigenvalue?",
      "The quadratic form \\(\\int_0^1|y'|^2-|y(0)|^2\\ge0\\) is nonnegative by Cauchy–Schwarz, and \\(y=1-x\\) attains zero.",
      "Negative",
      "Zero",
      "Positive",
      "No lowest eigenvalue"
    ]
  },
  "od05.coddington.ch07.q07": {
    "source": [
      "구간 \\([0,2\\pi]\\)에서 \\(-y''\\)에 주기 경계조건을 부과한다. 분리형 조건의 단순성 결론이 실패하는 예는?",
      "고유값 1에서 사인과 코사인이 독립이고 함수와 도함수 모두 주기 조건을 만족한다.",
      "\\(\\lambda=0,\\ y=1\\)",
      "\\(\\lambda=-1,\\ y=e^x\\)",
      "\\(\\lambda=1,\\ y=x\\)",
      "\\(\\lambda=1,\\ y=\\sin x,\\cos x\\)"
    ],
    "en": [
      "For \\(-y''\\) on \\([0,2\\pi]\\) with periodic boundary conditions, which example shows that simplicity for separated conditions fails?",
      "At eigenvalue 1, sine and cosine are independent and both satisfy periodic conditions on values and derivatives.",
      "\\(\\lambda=0,\\ y=1\\)",
      "\\(\\lambda=-1,\\ y=e^x\\)",
      "\\(\\lambda=1,\\ y=x\\)",
      "\\(\\lambda=1,\\ y=\\sin x,\\cos x\\)"
    ]
  },
  "od05.coddington.ch07.q08": {
    "source": [
      "\\([0,\\pi]\\)에서 \\(V(x)=-10+x/(2\\pi)\\)이다. \\(-y^{\\prime\\prime}+Vy\\)의 음의 Dirichlet 고윳값을 중복도까지 세어라. 답은 정수로 입력하라.",
      "\\(-10\\le V\\le-19/2\\)이므로 최소최대 원리에서 \\(n^2-10\\le\\lambda_n\\le n^2-19/2\\)이다. 따라서 \\(\\lambda_3<0<\\lambda_4\\)이다."
    ],
    "en": [
      "On \\([0,\\pi]\\), set \\(V(x)=-10+x/(2\\pi)\\). Count the strictly negative Dirichlet eigenvalues of \\(-y^{\\prime\\prime}+Vy\\), with multiplicity. Enter an integer.",
      "The bounds \\(-10\\le V\\le-19/2\\) and the min–max principle give \\(n^2-10\\le\\lambda_n\\le n^2-19/2\\). Thus \\(\\lambda_3<0<\\lambda_4\\)."
    ]
  },
  "od05.coddington.ch07.q09": {
    "source": [
      "\\([0,1]\\)에서 \\(-u''+Vu=\\lambda u\\), \\(V(x)=2/(1+x^2)-3\\)에 \\(u'(0)=0,\\ u'(1)=u(1)\\)을 부과한다. 최저 고유함수를 \\(u(0)=1\\)로 정규화했을 때 \\(3\\int_0^1u(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
      "\\(u(x)=1+x^2\\)는 경계조건과 \\(\\lambda=-3\\)인 방정식을 만족한다. 내부 영점이 없으므로 Sturm 진동 정리에 따라 최저 고유함수이고, 적분에 3을 곱하면 \\(4\\)이다."
    ],
    "en": [
      "On \\([0,1]\\), impose \\(u'(0)=0,\\ u'(1)=u(1)\\) on \\(-u''+Vu=\\lambda u\\), with \\(V(x)=2/(1+x^2)-3\\). Normalize the lowest eigenfunction by \\(u(0)=1\\) and find \\(3\\int_0^1u(x)\\,dx\\). Enter an integer.",
      "Substitution verifies that \\(u(x)=1+x^2\\) satisfies the boundary conditions and the equation for \\(\\lambda=-3\\). It has no interior zeros, so Sturm oscillation identifies it as the lowest eigenfunction. Three times its integral is \\(4\\)."
    ]
  },
  "od05.coddington.ch08.q01": {
    "source": [
      "연속인 q에 대해 \\(y''+q(x)y=0\\)의 비자명한 해가 내부점에서 영이면 무엇이 반드시 성립하는가?",
      "함수와 도함수가 동시에 영이면 초기값 유일성에 의해 항등적으로 영이다.",
      "\\(y'\\ne0\\)",
      "\\(y'=0\\)",
      "\\(q=0\\)",
      "\\(q>0\\)"
    ],
    "en": [
      "If a nontrivial solution of \\(y''+q(x)y=0\\) with continuous q vanishes at an interior point, what must hold?",
      "If both value and derivative vanish, initial-value uniqueness forces the zero solution.",
      "\\(y'\\ne0\\)",
      "\\(y'=0\\)",
      "\\(q=0\\)",
      "\\(q>0\\)"
    ]
  },
  "od05.coddington.ch08.q02": {
    "source": [
      "연속인 \\(q_2>q_1\\)에 대해 Sturm 비교 정리가 보장하는 것은?",
      "낮은 계수 방정식의 해의 연속한 두 영점 사이에는 높은 계수 방정식의 모든 비자명한 해의 영점이 존재한다.",
      "두 해의 영점 일치",
      "높은 계수 해는 영점이 없다",
      "낮은 계수 해의 연속한 두 영점 사이에 높은 계수 해의 영점 존재",
      "두 해의 진폭 일치"
    ],
    "en": [
      "For continuous coefficients \\(q_2>q_1\\), what does Sturm comparison guarantee?",
      "Between consecutive zeros of a solution for the smaller coefficient, every nontrivial solution for the larger coefficient has a zero.",
      "Coincident zeros",
      "No zeros for the larger coefficient",
      "A zero of the larger-coefficient solution between consecutive zeros of the smaller-coefficient solution",
      "Equal amplitudes"
    ]
  },
  "od05.coddington.ch08.q03": {
    "source": [
      "\\(y''-y=0\\)의 비자명한 실수 해가 실수축에서 가질 수 있는 서로 다른 영점의 최대 개수는?",
      "해는 \\(Ae^x+Be^{-x}\\)이며 영점 조건은 \\(Ae^{2x}+B=0\\)이다. 최대 하나이며 sinh가 달성한다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(\\infty\\)"
    ],
    "en": [
      "What is the maximum number of distinct real zeros of a nontrivial real solution of \\(y''-y=0\\)?",
      "Solutions have form \\(Ae^x+Be^{-x}\\). The zero equation \\(Ae^{2x}+B=0\\) has at most one root, attained by sinh.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(\\infty\\)"
    ]
  },
  "od05.coddington.ch08.q04": {
    "source": [
      "\\(y=\\cos(3x)\\)의 \\((0,\\pi)\\) 내부 영점 개수를 구하라. 답은 정수로 입력하라.",
      "영점은 \\(\\pi/6,\\pi/2,5\\pi/6\\)이다."
    ],
    "en": [
      "Count the zeros of \\(y=\\cos(3x)\\) in \\((0,\\pi)\\). Enter an integer.",
      "The zeros are \\(\\pi/6,\\pi/2,5\\pi/6\\)."
    ]
  },
  "od05.coddington.ch08.q05": {
    "source": [
      "같은 연속 계수의 방정식 \\(y''+q(x)y=0\\)의 선형독립인 두 실수 해는 공통 영점을 가질 수 없다.",
      "공통 영점에서는 Wronskian이 영이 되어 선형독립성과 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two linearly independent real solutions of \\(y''+q(x)y=0\\) with continuous q cannot share a zero.",
      "A shared zero would make the Wronskian vanish, contradicting linear independence.",
      "True",
      "False"
    ]
  },
  "od05.coddington.ch08.q06": {
    "source": [
      "연속인 \\(q(x)\\le0\\)인 구간에서 \\(y''+qy=0\\)의 비자명한 실수 해가 서로 다른 두 영점을 갖는다고 가정한다. 어떤 결론이 옳은가?",
      "두 영점 사이에서 부분적분하면 \\(\\int (y')^2=\\int qy^2\\le0\\)이므로 해가 영이며 유일성에 모순이다.",
      "q는 항등적으로 영이다",
      "해는 반드시 주기적이다",
      "두 영점 사이에 정확히 하나의 추가 영점이 있다",
      "가정 자체가 모순이다"
    ],
    "en": [
      "Suppose a nontrivial real solution of \\(y''+qy=0\\) has two distinct zeros on an interval where q is continuous and \\(q(x)\\le0\\). Which conclusion is correct?",
      "Integration by parts between the zeros gives \\(\\int (y')^2=\\int qy^2\\le0\\), forcing the zero solution by uniqueness.",
      "q is identically zero",
      "The solution must be periodic",
      "Exactly one additional zero lies between them",
      "The assumptions are contradictory"
    ]
  },
  "od05.coddington.ch08.q07": {
    "source": [
      "엄격한 Sturm 비교에서 \\(q_2>q_1\\)을 단순히 \\(q_2\\ge q_1\\)로 바꾸면 열린 영점 간격에 영점이 있다는 결론이 항상 성립하지 않는다. 반례는?",
      "두 계수가 1이고 두 해가 sin x이면 연속 영점 0과 pi 사이에 영점이 없다.",
      "\\(q_1=q_2=1,\\ u=v=\\sin x\\)",
      "\\(q_1=1,q_2=4,\\ u=\\sin x,v=\\sin 2x\\)",
      "\\(q_1=q_2=1,\\ u=\\sin x,v=\\cos x\\)",
      "\\(q_1=1,q_2=9,\\ u=\\sin x,v=\\cos 3x\\)"
    ],
    "en": [
      "Which example disproves the open-interval zero conclusion of strict Sturm comparison when \\(q_2>q_1\\) is weakened to \\(q_2\\ge q_1\\)?",
      "With both coefficients equal to 1 and both solutions equal to sine, neither has a zero strictly between 0 and pi.",
      "\\(q_1=q_2=1,\\ u=v=\\sin x\\)",
      "\\(q_1=1,q_2=4,\\ u=\\sin x,v=\\sin 2x\\)",
      "\\(q_1=q_2=1,\\ u=\\sin x,v=\\cos x\\)",
      "\\(q_1=1,q_2=9,\\ u=\\sin x,v=\\cos 3x\\)"
    ]
  },
  "od05.coddington.ch08.q08": {
    "source": [
      "연속인 \\(q(x)>4\\)가 \\([0,2\\pi]\\)에서 성립한다. 비교해 \\(\\sin(2x)\\)의 서로 겹치지 않는 연속 영점 사이 열린 구간을 모두 사용하면, 임의의 비자명한 해 \\(y''+qy=0\\)에 대해 보장되는 내부 영점 개수의 하한은? 답은 정수로 입력하라.",
      "비교해의 영점은 \\(k\\pi/2\\) (k=0,1,2,3,4)이다. 네 열린 구간마다 적어도 하나의 서로 다른 영점이 있다."
    ],
    "en": [
      "Let \\(q(x)>4\\) be continuous on \\([0,2\\pi]\\). Using all disjoint open intervals between consecutive zeros of the comparison solution \\(\\sin(2x)\\), what lower bound on interior zeros of any nontrivial solution of \\(y''+qy=0\\) follows? Enter an integer.",
      "The comparison zeros are \\(k\\pi/2\\) for k=0,1,2,3,4. Each of the four disjoint open intervals contains a distinct zero."
    ]
  },
  "od05.coddington.ch08.q09": {
    "source": [
      "\\(x>0\\)에서 \\(x^2y''+xy'+4y=0\\), \\(y(1)=0,\\ y'(1)=2\\)를 만족하는 해의 \\((1,e^{2\\pi})\\) 내부 영점 개수를 구하라. 답은 정수로 입력하라.",
      "\\(t=\\log x\\)로 치환하면 \\(Y''+4Y=0\\)이며 \\(Y=\\sin(2t)\\)이다. 내부 영점은 \\(t=\\pi/2,\\pi,3\\pi/2\\)이다."
    ],
    "en": [
      "For \\(x>0\\), solve \\(x^2y''+xy'+4y=0\\) with \\(y(1)=0,\\ y'(1)=2\\) and count its zeros in \\((1,e^{2\\pi})\\). Enter an integer.",
      "With \\(t=\\log x\\), the equation becomes \\(Y''+4Y=0\\) and the initial data give \\(Y=\\sin(2t)\\). Interior zeros occur at \\(t=\\pi/2,\\pi,3\\pi/2\\)."
    ]
  }
});
