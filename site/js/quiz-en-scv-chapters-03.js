// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sc03.range.ch05.q01": {
    "source": [
      "\\(\\rho=|z_1|^2+2|z_2|^2-1\\)의 Levi 행렬은?",
      "혼합 복소 이계미분은 대각성분 1, 2를 준다.",
      "\\(\\operatorname{diag}(2,4)\\)",
      "\\(\\operatorname{diag}(1,2)\\)",
      "\\(\\operatorname{diag}(1,-2)\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the Levi matrix of \\(\\rho=|z_1|^2+2|z_2|^2-1\\)?",
      "The mixed complex second derivatives give diagonal entries 1 and 2.",
      "\\(\\operatorname{diag}(2,4)\\)",
      "\\(\\operatorname{diag}(1,2)\\)",
      "\\(\\operatorname{diag}(1,-2)\\)",
      "\\(0\\)"
    ]
  },
  "sc03.range.ch05.q02": {
    "source": [
      "\\(\\rho=|z_1|^2+|z_2|^2-1\\)에서 \\(p=(1,0)\\)의 복소 접공간은?",
      "접조건은 \\(\\partial\\rho(p)v=v_1=0\\)이다.",
      "\\(\\mathbb C^2\\)",
      "\\(v_2=0\\)",
      "\\(v_1=0\\)",
      "\\(\\operatorname{Re}v_1=0\\)"
    ],
    "en": [
      "What is the complex tangent space at \\(p=(1,0)\\) for \\(\\rho=|z_1|^2+|z_2|^2-1\\)?",
      "The tangency condition is \\(\\partial\\rho(p)v=v_1=0\\).",
      "\\(\\mathbb C^2\\)",
      "\\(v_2=0\\)",
      "\\(v_1=0\\)",
      "\\(\\operatorname{Re}v_1=0\\)"
    ]
  },
  "sc03.range.ch05.q03": {
    "source": [
      "단위공에서 \\(\\alpha=z_1d\\bar z_2\\)의 \\(\\bar\\partial\\) 원시함수는?",
      "\\(z_1\\)은 정칙이고 \\(\\bar\\partial\\bar z_2=d\\bar z_2\\)이다.",
      "\\(z_1\\bar z_2\\)",
      "\\(\\bar z_1z_2\\)",
      "\\(z_1z_2\\)",
      "\\(\\bar z_2\\)"
    ],
    "en": [
      "Which function is a \\(\\bar\\partial\\)-primitive of \\(\\alpha=z_1d\\bar z_2\\) on the unit ball?",
      "The factor \\(z_1\\) is holomorphic and \\(\\bar\\partial\\bar z_2=d\\bar z_2\\).",
      "\\(z_1\\bar z_2\\)",
      "\\(\\bar z_1z_2\\)",
      "\\(z_1z_2\\)",
      "\\(\\bar z_2\\)"
    ]
  },
  "sc03.range.ch05.q04": {
    "source": [
      "\\(\\rho(z)=\\operatorname{Re}(2z_1+4iz_2)+|z_1|^2+|z_2|^2\\)라 하자. \\(\\sum_{j=1}^{2}|\\partial\\rho/\\partial z_j(0)|^2\\)을 구하라. 답은 정수로 입력하라.",
      "원점에서 이차항의 일계미분은 영이다. 실수 일차항의 두 Wirtinger 미분값은 \\(1,2i\\)이므로 제곱 노름은 \\(1+4=5\\)이다."
    ],
    "en": [
      "Let \\(\\rho(z)=\\operatorname{Re}(2z_1+4iz_2)+|z_1|^2+|z_2|^2\\). Find \\(\\sum_{j=1}^{2}|\\partial\\rho/\\partial z_j(0)|^2\\). Enter an integer.",
      "At the origin the quadratic terms have vanishing first derivatives. The two Wirtinger derivatives of the real linear term are \\(1,2i\\), so the squared norm is \\(1+4=5\\)."
    ]
  },
  "sc03.range.ch05.q05": {
    "source": [
      "매끄러운 함수 \\(u\\)에 대해 \\(\\bar\\partial u=\\alpha\\)이면 반드시 \\(\\bar\\partial\\alpha=0\\)이다.",
      "\\(\\bar\\partial^2=0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a smooth function \\(u\\) satisfies \\(\\bar\\partial u=\\alpha\\), then necessarily \\(\\bar\\partial\\alpha=0\\).",
      "This follows from \\(\\bar\\partial^2=0\\).",
      "True",
      "False"
    ]
  },
  "sc03.range.ch05.q06": {
    "source": [
      "\\(\\rho=\\operatorname{Re}z_2+|z_1|^2-4|z_2|^2\\)로 정의된 영역 \\(\\rho<0\\)의 원점에서 옳은 것은?",
      "복소 접공간은 \\(v_2=0\\)이고 제한 Levi 형식은 \\(|v_1|^2\\)이다. 전체 행렬은 부정부호이다.",
      "경계는 강한 유사볼록이 아니다",
      "경계는 강한 유사볼록이지만 전체 Levi 행렬은 부정부호이다",
      "전체 Levi 행렬은 양의 정부호이다",
      "원점은 경계의 특이점이다"
    ],
    "en": [
      "At the origin of the domain defined by \\(\\rho=\\operatorname{Re}z_2+|z_1|^2-4|z_2|^2<0\\), which statement is correct?",
      "The complex tangent space is \\(v_2=0\\), and the restricted Levi form is \\(|v_1|^2\\). The full matrix is indefinite.",
      "The boundary is not strictly pseudoconvex",
      "The boundary is strictly pseudoconvex but the full Levi matrix is indefinite",
      "The full Levi matrix is positive definite",
      "The origin is a singular boundary point"
    ]
  },
  "sc03.range.ch05.q07": {
    "source": [
      "\\(D=\\mathbb C^2\\setminus\\{0\\}\\)에서 \\(\\alpha=(\\bar z_1\\,d\\bar z_2-\\bar z_2\\,d\\bar z_1)/|z|^4\\)라 하자. \\(\\alpha\\wedge dz_1\\wedge dz_2\\)는 원점에서의 Bochner–Martinelli 핵의 영이 아닌 상수배이다. \\(\\bar\\partial u=\\alpha\\)에 관해 옳은 설명은?",
      "원점 밖에서 핵은 닫혀 있으므로 \\(\\bar\\partial\\alpha=0\\)이고 국소 Dolbeault 보조정리에 의해 \\(D\\)의 각 점 근방에서 해가 존재한다. 전역 해가 있다면 \\(d(u\\,dz_1\\wedge dz_2)=\\alpha\\wedge dz_1\\wedge dz_2\\)이므로 핵은 완전형식이다. 경계가 없는 단위구면에 Stokes 정리를 적용하면 그 적분은 \\(0\\)이어야 하지만, 정규화된 Bochner–Martinelli 핵의 적분은 \\(1\\)이다.",
      "형식이 닫혀 있으므로 전역 해가 존재한다.",
      "어느 점에서도 국소 해가 존재할 수 없다.",
      "제거한 점이 고립되어 있으므로 전역 해가 존재한다.",
      "모든 점의 근방에서 국소 해가 존재하지만 전역 해는 없다."
    ],
    "en": [
      "On \\(D=\\mathbb C^2\\setminus\\{0\\}\\), let \\(\\alpha=(\\bar z_1\\,d\\bar z_2-\\bar z_2\\,d\\bar z_1)/|z|^4\\). The form \\(\\alpha\\wedge dz_1\\wedge dz_2\\) is a nonzero constant multiple of the Bochner–Martinelli kernel at \\(0\\). Which statement holds for \\(\\bar\\partial u=\\alpha\\)?",
      "The kernel is closed away from \\(0\\), so \\(\\bar\\partial\\alpha=0\\) and the local Dolbeault lemma gives solutions near each point of \\(D\\). A global solution would make the kernel form exact, since \\(d(u\\,dz_1\\wedge dz_2)=\\alpha\\wedge dz_1\\wedge dz_2\\). Stokes on the closed unit sphere would then give zero, but the normalized Bochner–Martinelli kernel integrates there to \\(1\\).",
      "There is a global solution because the form is closed.",
      "There can be no local solution anywhere.",
      "There is a global solution because the puncture is isolated.",
      "Local solutions exist near every point, but no global solution exists."
    ]
  },
  "sc03.range.ch05.q08": {
    "source": [
      "\\(\\rho=\\operatorname{Re}z_3+2|z_1|^2+3|z_2|^2-7|z_3|^2\\)라 하자. 원점에서 \\(e^{2\\rho}-1\\)의 Levi 형식을 복소 접공간에 제한한 행렬의 행렬식은? 표준 기저를 사용한다. 답은 정수로 입력하라.",
      "접공간에서 \\(\\partial\\rho(v)=0\\)이므로 연쇄법칙의 제곱항은 사라진다. 제한 행렬은 \\(\\operatorname{diag}(4,6)\\)이다."
    ],
    "en": [
      "Let \\(\\rho=\\operatorname{Re}z_3+2|z_1|^2+3|z_2|^2-7|z_3|^2\\). What is the determinant of the Levi matrix of \\(e^{2\\rho}-1\\) restricted to the complex tangent space at the origin, in the standard basis? Enter an integer.",
      "On the tangent space \\(\\partial\\rho(v)=0\\), so the squared-gradient term in the chain rule vanishes. The restricted matrix is \\(\\operatorname{diag}(4,6)\\)."
    ]
  },
  "sc03.range.ch05.q09": {
    "source": [
      "\\(\\alpha=(2\\bar z_1+3z_2)d\\bar z_1+(3z_1-4\\bar z_2)d\\bar z_2\\)라 하자. 단위공에서 \\(\\bar\\partial u=\\alpha\\)인 차수 2 이하의 다항식 중 순수 정칙 단항식이 없는 유일한 \\(u\\)의 \\(u(0,1/2)\\) 값의 2배는? 답은 정수로 입력하라.",
      "적분하면 \\(u=\\bar z_1^2+3z_2\\bar z_1+3z_1\\bar z_2-2\\bar z_2^2\\)이다. 두 해의 차는 정칙이므로 정규화로 유일하다. 대입하면 \\(-1/2\\)이다."
    ],
    "en": [
      "Let \\(\\alpha=(2\\bar z_1+3z_2)d\\bar z_1+(3z_1-4\\bar z_2)d\\bar z_2\\). Among polynomials of degree at most 2 solving \\(\\bar\\partial u=\\alpha\\) on the unit ball, take the unique one with no purely holomorphic monomials. What is twice \\(u(0,1/2)\\)? Enter an integer.",
      "Integration gives \\(u=\\bar z_1^2+3z_2\\bar z_1+3z_1\\bar z_2-2\\bar z_2^2\\). The difference of two solutions is holomorphic, so normalization gives uniqueness. Substitution yields \\(-1/2\\)."
    ]
  },
  "sc03.range.ch06.q01": {
    "source": [
      "정칙영역의 정칙 볼록껍질을 정의할 때 사용하는 함수족은?",
      "영역 전체에서 정칙인 모든 함수에 대한 절댓값 부등식을 사용한다.",
      "상수함수만",
      "유계 다항식만",
      "영역의 모든 정칙함수",
      "실수값 연속함수만"
    ],
    "en": [
      "Which family of functions defines the holomorphic hull in a domain of holomorphy?",
      "The hull uses absolute-value inequalities for all functions holomorphic on the entire domain.",
      "Constant functions only",
      "Bounded polynomials only",
      "All holomorphic functions on the domain",
      "Real-valued continuous functions only"
    ]
  },
  "sc03.range.ch06.q02": {
    "source": [
      "\\(\\mathbb C^2\\setminus\\{0\\}\\)의 모든 정칙함수에 대해 옳은 것은?",
      "Hartogs 연장정리에 의해 고립된 구멍을 메울 수 있다.",
      "전해석함수로 유일하게 연장된다",
      "원점에서 반드시 극을 갖는다",
      "반드시 상수이다",
      "원점에서 본질적 특이점을 갖는다"
    ],
    "en": [
      "Which statement holds for every holomorphic function on \\(\\mathbb C^2\\setminus\\{0\\}\\)?",
      "Hartogs extension removes the isolated hole.",
      "It extends uniquely to an entire function",
      "It necessarily has a pole at the origin",
      "It is necessarily constant",
      "It has an essential singularity at the origin"
    ]
  },
  "sc03.range.ch06.q03": {
    "source": [
      "\\(D=\\{(z,w):|z|<1,|w|<1\\}\\)에서 \\(K=\\{|z|=|w|=1/2\\}\\)의 정칙 볼록껍질은?",
      "두 변수에 차례로 최대절댓값 원리를 적용하고 좌표함수로 바깥점을 분리한다.",
      "\\(K\\)",
      "\\(D\\)",
      "\\(\\{|z|+|w|\\le1/2\\}\\)",
      "\\(\\{|z|\\le1/2,|w|\\le1/2\\}\\)"
    ],
    "en": [
      "In \\(D=\\{(z,w):|z|<1,|w|<1\\}\\), what is the holomorphic hull of \\(K=\\{|z|=|w|=1/2\\}\\)?",
      "Apply the maximum modulus principle successively in both variables and separate exterior points by coordinate functions.",
      "\\(K\\)",
      "\\(D\\)",
      "\\(\\{|z|+|w|\\le1/2\\}\\)",
      "\\(\\{|z|\\le1/2,|w|\\le1/2\\}\\)"
    ]
  },
  "sc03.range.ch06.q04": {
    "source": [
      "\\(\\mathbb C^2\\)에 상대적인 \\(K=\\{(0,0),(1,0),(0,1)\\}\\)의 정칙 볼록껍질에는 점이 몇 개 있는가? 답은 정수로 입력하라.",
      "\\(p\\notin K\\)이면 각 \\(q\\in K\\)에서 영이지만 \\(p\\)에서는 영이 아닌 아핀 일차함수를 택할 수 있다. 이 함수들의 곱은 \\(K\\)에서 영이지만 \\(p\\)에서는 영이 아니므로 \\(p\\)는 껍질에 속하지 않는다. 따라서 점은 \\(3\\)개이다."
    ],
    "en": [
      "How many points are in the holomorphic hull of \\(K=\\{(0,0),(1,0),(0,1)\\}\\) relative to \\(\\mathbb C^2\\)? Enter an integer.",
      "For any \\(p\\notin K\\), choose for each \\(q\\in K\\) an affine linear function vanishing at \\(q\\) but not at \\(p\\). Their product vanishes on \\(K\\) and is nonzero at \\(p\\), excluding \\(p\\) from the hull. Thus the hull has \\(3\\) points."
    ]
  },
  "sc03.range.ch06.q05": {
    "source": [
      "정칙영역에서 모든 콤팩트 집합의 정칙 볼록껍질은 그 영역 안에서 콤팩트하다.",
      "이는 정칙영역의 정칙 볼록성이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a domain of holomorphy, the holomorphic hull of every compact set is compact in the domain.",
      "This is holomorphic convexity of domains of holomorphy.",
      "True",
      "False"
    ]
  },
  "sc03.range.ch06.q06": {
    "source": [
      "\\(D=\\{1<|z|<3,|w|<2\\}\\), \\(K=\\{|z|=2,|w|=1\\}\\)일 때 영역에 상대적인 정칙 볼록껍질은?",
      "\\(z,1/z,w\\)가 각각 반지름의 상한과 하한을 강제한다. 고정된 \\(z\\)에서 최대절댓값 원리를 적용하면 나머지 포함관계가 성립한다.",
      "\\(\\{1<|z|\\le2,|w|\\le1\\}\\)",
      "\\(\\{|z|=2,|w|\\le1\\}\\)",
      "\\(K\\)",
      "\\(D\\)"
    ],
    "en": [
      "Let \\(D=\\{1<|z|<3,|w|<2\\}\\) and \\(K=\\{|z|=2,|w|=1\\}\\). What is the holomorphic hull relative to the domain?",
      "The functions \\(z,1/z,w\\) enforce the radial upper and lower bounds. The maximum modulus principle at fixed \\(z\\) gives the reverse inclusion.",
      "\\(\\{1<|z|\\le2,|w|\\le1\\}\\)",
      "\\(\\{|z|=2,|w|\\le1\\}\\)",
      "\\(K\\)",
      "\\(D\\)"
    ]
  },
  "sc03.range.ch06.q07": {
    "source": [
      "\\(H=\\{|z|<1,\\,1/2<|w|<1\\}\\cup\\{|z|<1/2,\\,|w|<1\\}\\)라 하자. \\(H\\)의 모든 정칙함수에 대해 성립하는 것은?",
      "\\(1/2<|w|<1\\)에서 \\(w\\)에 대한 Laurent 급수로 전개하면 각 계수는 \\(|z|<1\\)에서 \\(z\\)의 정칙함수이다. \\(w\\)의 원판 전체가 포함되는 \\(|z|<1/2\\)에서 음의 지수 계수는 영이므로 항등정리에 의해 어디서나 영이다. 남은 Taylor 급수는 이중원판 전체로의 정칙 연장을 준다.",
      "\\(|z|<1/2,\\,|w|<1\\)까지만 연장된다.",
      "\\(w\\)에 대한 음의 지수 Laurent 계수 중 영이 아닌 것이 반드시 있다.",
      "\\(|z|<1,\\,|w|<1\\)로 정칙 연장된다.",
      "반드시 \\(w\\)에 의존하지 않는다."
    ],
    "en": [
      "Let \\(H=\\{|z|<1,\\,1/2<|w|<1\\}\\cup\\{|z|<1/2,\\,|w|<1\\}\\). What must hold for every function holomorphic on \\(H\\)?",
      "Expand in Laurent series in \\(w\\) on \\(1/2<|w|<1\\). The Laurent coefficients depend holomorphically on \\(z\\) for \\(|z|<1\\). The negative coefficients vanish for \\(|z|<1/2\\), where the whole \\(w\\)-disk is present, and then vanish identically by the identity theorem. The resulting Taylor series extends the function to the bidisk.",
      "It extends only to \\(|z|<1/2,\\,|w|<1\\).",
      "It must have a nonzero negative Laurent coefficient in \\(w\\).",
      "It extends holomorphically to \\(|z|<1,\\,|w|<1\\).",
      "It must be independent of \\(w\\)."
    ]
  },
  "sc03.range.ch06.q08": {
    "source": [
      "\\(1/(1-2z-w)\\)의 원점 Taylor 급수를 생각하자. \\(|z|^2+|w|^2<m/50\\)의 모든 점에서 이 급수가 절대수렴하게 하는 최대 양의 정수 \\(m\\)은?",
      "\\(k\\)차 항들의 절댓값 합은 \\((2|z|+|w|)^k\\)이므로 절대수렴은 \\(2|z|+|w|<1\\)과 동치이다. 코시–슈바르츠 부등식 \\(2|z|+|w|\\le\\sqrt5\\sqrt{|z|^2+|w|^2}\\)으로 \\(m\\le10\\)이면 충분하다. \\(m>10\\)이면 점 \\((2/5,1/5)\\)가 공 안에 들어가지만 \\(2|z|+|w|=1\\)이므로 그 점에서 절댓값의 합은 발산한다."
    ],
    "en": [
      "Consider the Taylor series at \\(0\\) of \\(1/(1-2z-w)\\). What is the largest positive integer \\(m\\) for which the series converges absolutely everywhere on \\(|z|^2+|w|^2<m/50\\)?",
      "The degree-\\(k\\) terms have sum of absolute values \\((2|z|+|w|)^k\\), so absolute convergence is equivalent to \\(2|z|+|w|<1\\). Cauchy–Schwarz gives \\(2|z|+|w|\\le\\sqrt5\\sqrt{|z|^2+|w|^2}\\), proving convergence for \\(m\\le10\\). For \\(m>10\\), the point \\((2/5,1/5)\\) lies in the ball and has \\(2|z|+|w|=1\\), so the sum diverges there."
    ]
  },
  "sc03.range.ch06.q09": {
    "source": [
      "\\(A=\\{1/2<|z|<2\\}\\)라 하자. \\(f(z,w)=z^{-3}(1-w)^{-2}+z^{-1}w^2\\)를 \\(A\\times\\{|w|<1\\}\\)에서 Laurent–Taylor 전개한다. \\(z^{-3}w^4\\)의 계수에서 \\(z^{-1}w^2\\)의 계수의 7배를 빼면? 답은 정수로 입력하라.",
      "\\((1-w)^{-2}=\\sum_{j\\ge0}(j+1)w^j\\)이고 Laurent 지수가 다르므로 두 계수는 5와 1이다. 결과는 \\(5-7=-2\\)이다."
    ],
    "en": [
      "Expand \\(f(z,w)=z^{-3}(1-w)^{-2}+z^{-1}w^2\\) in a Laurent–Taylor series on \\(A\\times\\{|w|<1\\}\\), where \\(A=\\{1/2<|z|<2\\}\\). Subtract seven times the coefficient of \\(z^{-1}w^2\\) from the coefficient of \\(z^{-3}w^4\\). Enter an integer.",
      "Since \\((1-w)^{-2}=\\sum_{j\\ge0}(j+1)w^j\\) and the Laurent exponents differ, the coefficients are 5 and 1. The result is \\(5-7=-2\\)."
    ]
  }
});
