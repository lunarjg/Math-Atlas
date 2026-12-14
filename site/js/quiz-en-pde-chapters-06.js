// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pd06.hormander.ch04.q01": {
    "source": [
      "\\(f\\in C^\\infty(\\mathbb R)\\)일 때 \\((\\delta_2*f)(x)\\)는?",
      "점 질량과의 합성곱은 평행이동이다.",
      "\\(f(x+2)\\)",
      "\\(f(x-2)\\)",
      "\\(2f(x)\\)",
      "\\(f\\prime(x)\\)"
    ],
    "en": [
      "For \\(f\\in C^\\infty(\\mathbb R)\\), what is \\((\\delta_2*f)(x)\\)?",
      "Convolution with a point mass is translation.",
      "\\(f(x+2)\\)",
      "\\(f(x-2)\\)",
      "\\(2f(x)\\)",
      "\\(f\\prime(x)\\)"
    ]
  },
  "pd06.hormander.ch04.q02": {
    "source": [
      "\\(T\\)가 분포이고 \\(\\phi\\in C_c^\\infty(\\mathbb R)\\)일 때 \\(T*\\phi\\)의 정칙성은?",
      "평행이동된 시험함수를 분포에 대입하고 임의 차수로 미분할 수 있다.",
      "연속이지만 반드시 미분 가능하지는 않음",
      "반드시 해석적",
      "\\(C^\\infty\\)",
      "반드시 콤팩트 지지"
    ],
    "en": [
      "If \\(T\\) is a distribution and \\(\\phi\\in C_c^\\infty(\\mathbb R)\\), what regularity does \\(T*\\phi\\) have?",
      "The translated test function can be differentiated to arbitrary order before applying the distribution.",
      "Continuous but not necessarily differentiable",
      "Necessarily analytic",
      "\\(C^\\infty\\)",
      "Necessarily compactly supported"
    ]
  },
  "pd06.hormander.ch04.q03": {
    "source": [
      "\\(\\operatorname{supp}S\\subset[-3,-1]\\)이고 \\(\\operatorname{supp}T\\subset[4,8]\\)일 때, 다음 중 \\(\\operatorname{supp}(S*T)\\)를 반드시 포함하는 집합은?",
      "지지는 두 지지의 Minkowski 합에 포함된다.",
      "\\([1,7]\\)",
      "\\([3,5]\\)",
      "\\([-3,8]\\cap[4,8]\\)",
      "\\([5,11]\\)"
    ],
    "en": [
      "If \\(\\operatorname{supp}S\\subset[-3,-1]\\) and \\(\\operatorname{supp}T\\subset[4,8]\\), which set is guaranteed to contain \\(\\operatorname{supp}(S*T)\\)?",
      "The support is contained in the Minkowski sum.",
      "\\([1,7]\\)",
      "\\([3,5]\\)",
      "\\([-3,8]\\cap[4,8]\\)",
      "\\([5,11]\\)"
    ]
  },
  "pd06.hormander.ch04.q04": {
    "source": [
      "\\(f(x)=x^3-2x\\)일 때 \\((\\delta_1\\prime*f)(3)\\)을 구하라. 답은 정수로 입력하라.",
      "값은 \\(f\\prime(2)=12-2\\)이다."
    ],
    "en": [
      "For \\(f(x)=x^3-2x\\), compute \\((\\delta_1\\prime*f)(3)\\). Enter an integer.",
      "The value is \\(f\\prime(2)=12-2\\)."
    ]
  },
  "pd06.hormander.ch04.q05": {
    "source": [
      "\\(S=3\\delta_0-2\\delta_4\\), \\(T=5\\delta_1+\\delta_5\\)이다. \\(S*T\\)에서 \\(\\delta_5\\)의 계수는? 답은 정수로 입력하라.",
      "같은 위치에 도달하는 두 항의 합은 \\(3-10=-7\\)이다."
    ],
    "en": [
      "Let \\(S=3\\delta_0-2\\delta_4\\) and \\(T=5\\delta_1+\\delta_5\\). Find the coefficient of \\(\\delta_5\\) in \\(S*T\\). Enter an integer.",
      "The two contributions at that location sum to \\(3-10=-7\\)."
    ]
  },
  "pd06.hormander.ch04.q06": {
    "source": [
      "\\(H=\\mathbf1_{[0,\\infty)}\\)이다. \\((H*H)*H\\)는?",
      "양의 반직선 지지로 합성곱이 정의된다. 먼저 \\(H*H=xH\\)이고 다시 적분하면 \\(x^2H/2\\)이다.",
      "\\(H\\)",
      "\\(xH\\)",
      "\\(x^2H\\)",
      "\\(x^2H/2\\)"
    ],
    "en": [
      "Let \\(H=\\mathbf1_{[0,\\infty)}\\). What is \\((H*H)*H\\)?",
      "Positive half-line supports permit convolution. First \\(H*H=xH\\); integrating once more gives \\(x^2H/2\\).",
      "\\(H\\)",
      "\\(xH\\)",
      "\\(x^2H\\)",
      "\\(x^2H/2\\)"
    ]
  },
  "pd06.hormander.ch04.q07": {
    "source": [
      "\\(S=\\delta_0-\\delta_1\\), \\(T=\\sum_{n\\in\\mathbb Z}\\delta_n\\)이다. 옳은 결론은?",
      "정수 격자 분포는 단위 평행이동에 불변이므로 두 항이 상쇄된다.",
      "합성곱이 정의되지 않는다",
      "\\(S*T=0\\)",
      "\\(S*T=T\\)",
      "\\(S*T=2T\\)"
    ],
    "en": [
      "Let \\(S=\\delta_0-\\delta_1\\) and \\(T=\\sum_{n\\in\\mathbb Z}\\delta_n\\). Which conclusion is correct?",
      "The integer lattice distribution is invariant under unit translation, so the terms cancel.",
      "The convolution is undefined",
      "\\(S*T=0\\)",
      "\\(S*T=T\\)",
      "\\(S*T=2T\\)"
    ]
  },
  "pd06.hormander.ch04.q08": {
    "source": [
      "\\(S=\\delta_0-2\\delta_1+\\delta_2\\), \\(f(x)=x^4\\)이다. \\((S*S*f)(0)\\)을 구하라. 답은 정수로 입력하라.",
      "네 번의 후진 차분이다. \\(0-4+6\\cdot16-4\\cdot81+256=24\\)이다."
    ],
    "en": [
      "Let \\(S=\\delta_0-2\\delta_1+\\delta_2\\) and \\(f(x)=x^4\\). Compute \\((S*S*f)(0)\\). Enter an integer.",
      "This is the fourth backward difference: \\(0-4+6\\cdot16-4\\cdot81+256=24\\)."
    ]
  },
  "pd06.hormander.ch04.q09": {
    "source": [
      "두 분포의 지지의 합이 닫혀 있으면 덧셈 사상의 지지 위 제한은 반드시 proper이다.",
      "두 지지가 모두 \\(\\mathbb R\\)이면 합은 닫혀 있지만 0의 역상은 비콤팩트인 직선이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If the sum of the supports of two distributions is closed, the addition map restricted to their supports must be proper.",
      "If both supports are \\(\\mathbb R\\), their sum is closed but the inverse image of zero is a noncompact line.",
      "True",
      "False"
    ]
  },
  "pd06.hormander.ch05.q01": {
    "source": [
      "\\(\\delta_a\\otimes\\delta_b\\)의 지지는?",
      "두 변수에서 각각 점 평가를 한다.",
      "\\(\\{(a,b)\\}\\)",
      "\\(\\{a\\}\\times\\mathbb R\\)",
      "\\(\\mathbb R\\times\\{b\\}\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "en": [
      "What is the support of \\(\\delta_a\\otimes\\delta_b\\)?",
      "It evaluates at a point in each variable.",
      "\\(\\{(a,b)\\}\\)",
      "\\(\\{a\\}\\times\\mathbb R\\)",
      "\\(\\mathbb R\\times\\{b\\}\\)",
      "\\(\\mathbb R^2\\)"
    ]
  },
  "pd06.hormander.ch05.q02": {
    "source": [
      "\\(\\partial_y(S\\otimes T)\\)는?",
      "시험함수의 두 번째 변수에 대한 미분만 두 번째 인자에 전달된다.",
      "\\(S\\prime\\otimes T\\)",
      "\\(S\\prime\\otimes T\\prime\\)",
      "\\(S\\otimes T\\prime\\)",
      "\\(-S\\otimes T\\prime\\)"
    ],
    "en": [
      "What is \\(\\partial_y(S\\otimes T)\\)?",
      "Differentiation in the second variable transfers only to the second factor.",
      "\\(S\\prime\\otimes T\\)",
      "\\(S\\prime\\otimes T\\prime\\)",
      "\\(S\\otimes T\\prime\\)",
      "\\(-S\\otimes T\\prime\\)"
    ]
  },
  "pd06.hormander.ch05.q03": {
    "source": [
      "분포 \\(U\\)가 모든 곱 시험함수 \\(f(x)g(y)\\)에서 0이면?",
      "곱 시험함수의 유한 선형결합은 시험함수 공간에서 조밀하다.",
      "대각선에서만 0이다",
      "지지가 대각선에 포함된다",
      "상수 분포일 수 있다",
      "\\(U=0\\)"
    ],
    "en": [
      "If a distribution \\(U\\) vanishes on every product test function \\(f(x)g(y)\\), what follows?",
      "Finite linear combinations of product test functions are dense in the test function space.",
      "It vanishes only on the diagonal",
      "Its support lies on the diagonal",
      "It may be a constant distribution",
      "\\(U=0\\)"
    ]
  },
  "pd06.hormander.ch05.q04": {
    "source": [
      "\\(U=\\delta_0\\prime\\otimes\\delta_0\\prime\\)이다. 원점 근방에서 \\(7xy+x^2\\)와 같은 시험함수에 대한 값을 구하라. 답은 정수로 입력하라.",
      "두 번의 부호가 상쇄되고 혼합미분은 7이다."
    ],
    "en": [
      "Let \\(U=\\delta_0\\prime\\otimes\\delta_0\\prime\\). Find its value on a test function equal to \\(7xy+x^2\\) near the origin. Enter an integer.",
      "The two signs cancel and the mixed derivative is 7."
    ]
  },
  "pd06.hormander.ch05.q05": {
    "source": [
      "\\(U=(\\delta_0+\\delta_1)\\otimes(\\delta_0+\\delta_2)-\\delta_0\\otimes\\delta_2\\)의 지지집합에는 몇 개의 점이 속하는가? 답은 정수로 입력하라.",
      "첫 텐서곱을 전개하면 서로 다른 네 점에 점질량이 생긴다. \\((0,2)\\)의 점질량만 상쇄되므로 세 점이 남는다."
    ],
    "en": [
      "How many points belong to the support of \\(U=(\\delta_0+\\delta_1)\\otimes(\\delta_0+\\delta_2)-\\delta_0\\otimes\\delta_2\\)? Enter an integer.",
      "Expanding the first tensor gives four point masses at distinct points. Only the mass at \\((0,2)\\) cancels, so three points remain."
    ]
  },
  "pd06.hormander.ch05.q06": {
    "source": [
      "\\(\\langle U,\\phi\\rangle=\\int_{\\mathbb R}\\phi(t,t)dt\\)이다. 어느 미분이 0인가?",
      "\\(\\partial_x+\\partial_y\\)는 대각선 방향 미분이므로 전미분의 적분이 0이다. 법선 미분은 적절한 시험함수에서 0이 아니다.",
      "\\(\\partial_xU\\)",
      "\\((\\partial_x+\\partial_y)U\\)",
      "\\((\\partial_x-\\partial_y)U\\)",
      "\\(\\partial_yU\\)"
    ],
    "en": [
      "Let \\(\\langle U,\\phi\\rangle=\\int_{\\mathbb R}\\phi(t,t)dt\\). Which derivative vanishes?",
      "The sum is the tangential derivative, whose integral vanishes. Normal differentiation is nonzero on suitable test functions.",
      "\\(\\partial_xU\\)",
      "\\((\\partial_x+\\partial_y)U\\)",
      "\\((\\partial_x-\\partial_y)U\\)",
      "\\(\\partial_yU\\)"
    ]
  },
  "pd06.hormander.ch05.q07": {
    "source": [
      "\\(U=\\delta_0\\otimes\\delta_1+\\delta_1\\otimes\\delta_0\\)이다. 단일 텐서곱으로 표현 가능한가?",
      "두 점을 분리하는 시험함수로 만든 평가 행렬은 반대각선에 1을 갖는 계수 2 행렬이다. 단일 텐서곱의 행렬 계수는 최대 1이다.",
      "가능, 두 인자가 같다",
      "가능, 두 인자의 지지가 서로소이다",
      "불가능, 평가 행렬의 계수가 2이다",
      "불가능, 분포의 합은 분포가 아니다"
    ],
    "en": [
      "Can \\(U=\\delta_0\\otimes\\delta_1+\\delta_1\\otimes\\delta_0\\) be expressed as a single tensor product?",
      "Test functions separating the two points give an anti-diagonal matrix of rank two. A single tensor product has matrix rank at most one.",
      "Yes, with equal factors",
      "Yes, with disjoint factor supports",
      "No, the evaluation matrix has rank two",
      "No, a sum of distributions is not a distribution"
    ]
  },
  "pd06.hormander.ch05.q08": {
    "source": [
      "\\(U=(\\partial_x-2\\partial_y)^3(\\delta_0\\otimes\\delta_0)\\)이다. 원점 근방에서 \\(x^2y+xy^2\\)와 같은 시험함수에 대한 값을 구하라. 답은 정수로 입력하라.",
      "혼합항만 남아 \\(-[(-6)\\cdot2+12\\cdot2]=-12\\)이다."
    ],
    "en": [
      "Let \\(U=(\\partial_x-2\\partial_y)^3(\\delta_0\\otimes\\delta_0)\\). Evaluate it on a test function equal to \\(x^2y+xy^2\\) near the origin. Enter an integer.",
      "Only mixed terms survive, giving \\(-[(-6)\\cdot2+12\\cdot2]=-12\\)."
    ]
  },
  "pd06.hormander.ch05.q09": {
    "source": [
      "분포 \\(U\\)의 지지가 \\(\\{0\\}\\times\\mathbb R\\)에 포함되면 반드시 \\(U=\\delta_0\\otimes T\\)인 분포 \\(T\\)가 존재한다.",
      "반례는 \\(\\delta_0\\prime\\otimes\\delta_0\\)이다. 첫 변수에서 원점 값이 0이고 미분값이 1인 시험함수로 구별된다.",
      "참",
      "거짓"
    ],
    "en": [
      "If the support of \\(U\\) lies in \\(\\{0\\}\\times\\mathbb R\\), there must exist a distribution \\(T\\) such that \\(U=\\delta_0\\otimes T\\).",
      "A counterexample is \\(\\delta_0\\prime\\otimes\\delta_0\\). A first-variable test function with value zero and derivative one at the origin distinguishes it.",
      "True",
      "False"
    ]
  }
});
