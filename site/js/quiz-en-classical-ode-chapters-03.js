// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "od03.coddington.ch04.q01": {
    "source": [
      "\\(Y'=A(z)Y\\)에서 \\(A(z)\\)가 원점에 제거 불가능한 고립 특이점을 갖는다. 원점이 제1종 특이점일 조건은?",
      "계수의 극 차수가 정확히 1이어야 한다.",
      "제거 가능",
      "단순극",
      "이중극",
      "본질적 특이점"
    ],
    "en": [
      "Suppose that \\(A(z)\\) in \\(Y'=A(z)Y\\) has a nonremovable isolated singularity at zero. What makes zero a singularity of the first kind?",
      "The coefficient matrix must have a pole of order exactly one.",
      "Removable",
      "Simple pole",
      "Double pole",
      "Essential singularity"
    ]
  },
  "od03.coddington.ch04.q02": {
    "source": [
      "\\(zY'=RY\\), \\(R=\\operatorname{diag}(2,-1)\\)의 기본행렬은?",
      "각 성분은 \\(z^r\\)이고 두 열은 독립이다.",
      "\\(\\operatorname{diag}(e^{2z},e^{-z})\\)",
      "\\(\\operatorname{diag}(z^{-2},z)\\)",
      "\\(\\operatorname{diag}(z^2,z^{-1})\\)",
      "\\(I\\)"
    ],
    "en": [
      "Which is a fundamental matrix for \\(zY'=RY\\), \\(R=\\operatorname{diag}(2,-1)\\)?",
      "Each component is \\(z^r\\), and the columns are independent.",
      "\\(\\operatorname{diag}(e^{2z},e^{-z})\\)",
      "\\(\\operatorname{diag}(z^{-2},z)\\)",
      "\\(\\operatorname{diag}(z^2,z^{-1})\\)",
      "\\(I\\)"
    ]
  },
  "od03.coddington.ch04.q03": {
    "source": [
      "\\(zY'=RY\\), \\(R=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)의 양의 방향 모노드로미는? 기본행렬 \\(I+R\\log z\\)를 사용한다.",
      "\\(R^2=0\\)이므로 \\(e^{2\\pi iR}=I+2\\pi iR\\)이다.",
      "\\(I+2\\pi iR\\)",
      "\\(I\\)",
      "\\(R\\)",
      "\\(I-2\\pi iR\\)"
    ],
    "en": [
      "What is the positive monodromy of \\(zY'=RY\\), \\(R=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), in the fundamental matrix \\(I+R\\log z\\)?",
      "Since \\(R^2=0\\), \\(e^{2\\pi iR}=I+2\\pi iR\\).",
      "\\(I+2\\pi iR\\)",
      "\\(I\\)",
      "\\(R\\)",
      "\\(I-2\\pi iR\\)"
    ]
  },
  "od03.coddington.ch04.q04": {
    "source": [
      "\\(zy'= -3y\\)의 영이 아닌 해의 Laurent 최저 지수를 구하라. 답은 정수로 입력하라.",
      "해는 \\(Cz^{-3}\\)이다."
    ],
    "en": [
      "Find the lowest Laurent exponent of a nonzero solution of \\(zy'=-3y\\). Enter an integer.",
      "The solution is \\(Cz^{-3}\\)."
    ]
  },
  "od03.coddington.ch04.q05": {
    "source": [
      "\\(zY'=\\operatorname{diag}(1,2,-2)Y\\)의 원점에서 정칙인 해 공간의 복소 차원은? 답은 정수로 입력하라.",
      "양의 지수 두 개만 정칙 해를 준다."
    ],
    "en": [
      "Find the complex dimension of the solution space holomorphic at zero for \\(zY'=\\operatorname{diag}(1,2,-2)Y\\). Enter an integer.",
      "Only the two positive exponents give holomorphic solutions."
    ]
  },
  "od03.coddington.ch04.q06": {
    "source": [
      "\\(zu'=u+zv,\\ zv'=0\\)의 모든 해에 대한 설명 중 옳은 것은? 정칙성은 원점에서 판단한다.",
      "\\(v=C\\), \\((u/z)'=C/z\\)이므로 \\(u=z(D+C\\log z)\\)이다.",
      "모든 해가 정칙이다",
      "정칙 해 공간은 1차원이다",
      "영이 아닌 정칙 해는 없다",
      "모든 해에 로그가 필요하다"
    ],
    "en": [
      "Which statement about all solutions of \\(zu'=u+zv,\\ zv'=0\\) is correct?",
      "\\(v=C\\) and \\((u/z)'=C/z\\), hence \\(u=z(D+C\\log z)\\).",
      "All solutions are holomorphic at zero",
      "The space of solutions holomorphic at zero is one-dimensional",
      "No nonzero solution is holomorphic at zero",
      "Every solution requires a logarithm"
    ]
  },
  "od03.coddington.ch04.q07": {
    "source": [
      "\\(zY'=(R+zB)Y\\), \\(R=\\operatorname{diag}(0,1)\\)이다. \\(Y=\\sum_{n\\ge0}v_nz^n\\), \\(v_0=e_1\\)인 정칙 해가 존재할 필요충분조건은? 여기서 B는 상수행렬이다.",
      "\\((I-R)v_1=Be_1\\)의 가해 조건은 \\(B_{21}=0\\)이다. 이후 \\(nI-R\\)은 가역이고 역행렬이 \\(O(1/n)\\)이므로 급수가 수렴한다.",
      "\\(B_{11}=0\\)",
      "\\(B_{12}=0\\)",
      "\\(B_{22}=0\\)",
      "\\(B_{21}=0\\)"
    ],
    "en": [
      "Let \\(zY'=(R+zB)Y\\), \\(R=\\operatorname{diag}(0,1)\\), with constant \\(B\\). What is necessary and sufficient for a holomorphic solution \\(Y=\\sum_{n\\ge0}v_nz^n\\), \\(v_0=e_1\\)?",
      "Solvability of \\((I-R)v_1=Be_1\\) requires \\(B_{21}=0\\). For later indices \\(nI-R\\) is invertible with inverse \\(O(1/n)\\), ensuring convergence.",
      "\\(B_{11}=0\\)",
      "\\(B_{12}=0\\)",
      "\\(B_{22}=0\\)",
      "\\(B_{21}=0\\)"
    ]
  },
  "od03.coddington.ch04.q08": {
    "source": [
      "\\(zY'=RY\\), \\(R=\\begin{pmatrix}2&1&0\\\\0&2&0\\\\0&0&-1\\end{pmatrix}\\)의 원점에서 유리형인 해 공간의 복소 차원을 구하라. 답은 정수로 입력하라.",
      "크기 2 Jordan 블록에서 로그 없는 해는 하나이고, \\(z^{-1}\\) 해도 허용된다."
    ],
    "en": [
      "Find the complex dimension of solutions meromorphic at zero for \\(zY'=RY\\), \\(R=\\begin{pmatrix}2&1&0\\\\0&2&0\\\\0&0&-1\\end{pmatrix}\\). Enter an integer.",
      "The size-two Jordan block contributes one log-free solution, and the \\(z^{-1}\\) solution is also allowed."
    ]
  },
  "od03.coddington.ch04.q09": {
    "source": [
      "제1종 특이점 근방에서 잔차행렬의 대각합이 정수이면, 원점 주위 모노드로미의 행렬식은 1이다.",
      "Liouville 공식에 의해 모노드로미 행렬식은 \\(\\exp(2\\pi i\\operatorname{tr} R)\\)이고, \\(\\operatorname{tr} R\\)가 정수이면 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "At a singularity of the first kind, if the residue matrix has integer trace, then the determinant of the monodromy around zero is 1.",
      "By Liouville’s formula the monodromy determinant is \\(\\exp(2\\pi i\\operatorname{tr}R)\\), which is 1 when \\(\\operatorname{tr}R\\) is an integer.",
      "True",
      "False"
    ]
  },
  "od03.coddington.ch05.q01": {
    "source": [
      "\\(Y'=z^{-3}BY\\), \\(B\\ne0\\) 상수행렬의 계수 극 차수에서 1을 뺀 Poincaré 계수는?",
      "극 차수는 3이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "For \\(Y'=z^{-3}BY\\) with constant \\(B\\ne0\\), what is the Poincaré rank of the displayed system (pole order minus one)?",
      "The pole order is three.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "od03.coddington.ch05.q02": {
    "source": [
      "\\(y'=2z^{-3}y\\)의 영이 아닌 해는?",
      "\\(2z^{-3}\\)의 원시함수는 \\(-z^{-2}\\)이다.",
      "\\(e^{-1/z^2}\\)",
      "\\(e^{1/z^2}\\)",
      "\\(z^2\\)",
      "\\(e^{2/z}\\)"
    ],
    "en": [
      "Which is a nonzero solution of \\(y'=2z^{-3}y\\)?",
      "An antiderivative of \\(2z^{-3}\\) is \\(-z^{-2}\\).",
      "\\(e^{-1/z^2}\\)",
      "\\(e^{1/z^2}\\)",
      "\\(z^2\\)",
      "\\(e^{2/z}\\)"
    ]
  },
  "od03.coddington.ch05.q03": {
    "source": [
      "\\(y=e^{1/z}\\)가 \\(z=re^{i\\theta}\\), \\(r\\to0^+\\)에서 0으로 수렴하는 방향은?",
      "절댓값은 \\(e^{\\cos\\theta/r}\\)이다.",
      "\\(\\theta=0\\)",
      "\\(\\theta=\\pi/3\\)",
      "\\(\\theta=\\pi/2\\)",
      "\\(\\theta=\\pi\\)"
    ],
    "en": [
      "Along which ray \\(z=re^{i\\theta}\\), \\(r\\to0^+\\), does \\(y=e^{1/z}\\) tend to zero?",
      "The modulus is \\(e^{\\cos\\theta/r}\\).",
      "\\(\\theta=0\\)",
      "\\(\\theta=\\pi/3\\)",
      "\\(\\theta=\\pi/2\\)",
      "\\(\\theta=\\pi\\)"
    ]
  },
  "od03.coddington.ch05.q04": {
    "source": [
      "\\(y'=(4z^{-2}-2z^{-1})y\\)의 해를 \\(Cz^me^{a/z}\\)로 쓸 때 정수 \\(a\\)는?",
      "로그미분에서 \\(-a=4\\)이다."
    ],
    "en": [
      "Writing a nonzero solution of \\(y'=(4z^{-2}-2z^{-1})y\\) as \\(Cz^me^{a/z}\\), find the integer \\(a\\).",
      "Logarithmic differentiation gives \\(-a=4\\)."
    ]
  },
  "od03.coddington.ch05.q05": {
    "source": [
      "\\(Y'=z^{-2}\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}Y\\)에서 원점까지 정칙 연장되는 해 공간의 복소 차원은? 답은 정수로 입력하라.",
      "\\(v=C, u=D-C/z\\)이므로 \\(C=0\\)이어야 한다."
    ],
    "en": [
      "Find the complex dimension of solutions extending holomorphically to zero for \\(Y'=z^{-2}\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}Y\\). Enter an integer.",
      "\\(v=C, u=D-C/z\\), so \\(C=0\\) is necessary and sufficient."
    ]
  },
  "od03.coddington.ch05.q06": {
    "source": [
      "\\(u'=z^{-2}v,\\ v'=0\\)에 \\(Y=\\operatorname{diag}(z^{-1},1)X\\)를 적용하면?",
      "\\(u=x_1/z\\)를 미분하면 \\(zx_1'=x_1+x_2\\), \\(zx_2'=0\\)이다.",
      "\\(zX'=0\\)",
      "\\(zX'=\\begin{pmatrix}-1&1\\\\0&0\\end{pmatrix}X\\)",
      "\\(zX'=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}X\\)",
      "\\(zX'=\\begin{pmatrix}1&0\\\\1&0\\end{pmatrix}X\\)"
    ],
    "en": [
      "What system results from applying \\(Y=\\operatorname{diag}(z^{-1},1)X\\) to \\(u'=z^{-2}v,\\ v'=0\\)?",
      "Differentiating \\(u=x_1/z\\) gives \\(zx_1'=x_1+x_2\\), \\(zx_2'=0\\).",
      "\\(zX'=0\\)",
      "\\(zX'=\\begin{pmatrix}-1&1\\\\0&0\\end{pmatrix}X\\)",
      "\\(zX'=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}X\\)",
      "\\(zX'=\\begin{pmatrix}1&0\\\\1&0\\end{pmatrix}X\\)"
    ]
  },
  "od03.coddington.ch05.q07": {
    "source": [
      "\\(z^2y'=y-z\\)의 형식적 멱급수 해에 대한 설명은?",
      "\\(a_0=0,a_1=1,a_n=(n-1)a_{n-1}\\)이므로 \\(a_n=(n-1)!\\)이고 수렴반경은 0이다.",
      "형식해가 없다",
      "유일한 형식해는 발산한다",
      "유일한 형식해는 다항식이다",
      "서로 다른 두 수렴 형식해가 있다"
    ],
    "en": [
      "Which statement describes the formal power series solution of \\(z^2y'=y-z\\)?",
      "\\(a_0=0,a_1=1,a_n=(n-1)a_{n-1}\\), so \\(a_n=(n-1)!\\) and the radius of convergence is zero.",
      "No formal solution exists",
      "The unique formal solution diverges",
      "The unique formal solution is a polynomial",
      "There are two distinct convergent formal solutions"
    ]
  },
  "od03.coddington.ch05.q08": {
    "source": [
      "\\(y(z)=e^{1/z^2+1/z}\\)라 하자. \\(k=0,1,\\ldots,7\\) 중 \\(z=re^{ik\\pi/4}\\), \\(r\\to0^+\\)에서 \\(y(z)\\)가 0으로 수렴하게 하는 \\(k\\)는 몇 개인가? 답은 정수로 입력하라.",
      "\\(\\log|y|=r^{-2}\\cos(k\\pi/2)+r^{-1}\\cos(k\\pi/4)\\)이다. 주항이 음인 \\(k=2,6\\)과 주항이 0이지만 다음 항이 음인 \\(k=3,5\\)에서만 감쇠한다."
    ],
    "en": [
      "Let \\(y(z)=e^{1/z^2+1/z}\\). How many integers \\(k=0,1,\\ldots,7\\) yield \\(y(z)\\to0\\) along \\(z=re^{ik\\pi/4}\\) as \\(r\\to0^+\\)?",
      "We have \\(\\log|y|=r^{-2}\\cos(k\\pi/2)+r^{-1}\\cos(k\\pi/4)\\). Decay occurs for \\(k=2,6\\), where the leading coefficient is negative, and \\(k=3,5\\), where it vanishes but the next coefficient is negative."
    ]
  },
  "od03.coddington.ch05.q09": {
    "source": [
      "계수행렬 \\(A(z)\\)의 대각합이 원점에서 이중극을 가지면, 원점에서 가역 유리형인 게이지로 \\(Y'=A(z)Y\\)를 극이 최대 단순극인 계로 바꿀 수 있다.",
      "\\(Y=G X\\)이면 새 계수의 대각합은 \\(\\operatorname{tr} A-(\\det G)'/(\\det G)\\)이다. 영이 아닌 유리형 함수의 로그 미분은 최대 단순극이므로 이중극은 사라지지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If the trace of \\(A(z)\\) has a double pole at zero, an invertible meromorphic gauge can transform \\(Y'=A(z)Y\\) to a system whose coefficient has at most a simple pole at zero.",
      "Under \\(Y=GX\\) the new coefficient has trace \\(\\operatorname{tr} A-(\\det G)'/(\\det G)\\). The logarithmic derivative of a nonzero meromorphic germ has at most a simple pole, so it cannot cancel the double pole.",
      "True",
      "False"
    ]
  }
});
