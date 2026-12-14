// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt11.lee.ch20.q01": {
    "source": [
      "리 군 \\(G\\)의 지수사상의 정의역은?",
      "모든 좌불변 벡터장은 완비이므로 정의역은 \\(T_eG\\) 전체이다.",
      "\\(G\\)",
      "\\(T^*G\\)",
      "\\(T_eG\\)",
      "\\(G\\times G\\)"
    ],
    "en": [
      "What is the domain of the Lie group exponential of \\(G\\)?",
      "Every left-invariant vector field is complete, so the domain is all of \\(T_eG\\).",
      "\\(G\\)",
      "\\(T^*G\\)",
      "\\(T_eG\\)",
      "\\(G\\times G\\)"
    ]
  },
  "dt11.lee.ch20.q02": {
    "source": [
      "양의 차원인 리 군의 지수사상에서 표준 접공간 동일시 아래 \\(d\\exp_0\\)는 어떤 사상인가?",
      "곡선 \\(t\\mapsto\\exp(tX)\\)의 초기 속도는 \\(X\\)이다.",
      "항등사상",
      "영사상",
      "음의 항등사상",
      "비선형 사상"
    ],
    "en": [
      "For a positive-dimensional Lie group, what is \\(d\\exp_0\\) under the canonical tangent-space identification?",
      "The initial velocity of \\(t\\mapsto\\exp(tX)\\) is \\(X\\).",
      "Identity",
      "Zero map",
      "Negative identity",
      "A nonlinear map"
    ]
  },
  "dt11.lee.ch20.q03": {
    "source": [
      "가환 리 군에서 \\(\\exp(X+Y)\\)는?",
      "두 일매개 부분군의 곱은 초기 속도가 \\(X+Y\\)인 일매개 부분군이다.",
      "\\(\\exp(X)\\)",
      "\\(\\exp(X)\\exp(Y)\\)",
      "\\(\\exp(X-Y)\\)",
      "\\(e\\)"
    ],
    "en": [
      "In an abelian Lie group, what is \\(\\exp(X+Y)\\)?",
      "The product of the two one-parameter subgroups is a one-parameter subgroup with initial velocity \\(X+Y\\).",
      "\\(\\exp(X)\\)",
      "\\(\\exp(X)\\exp(Y)\\)",
      "\\(\\exp(X-Y)\\)",
      "\\(e\\)"
    ]
  },
  "dt11.lee.ch20.q04": {
    "source": [
      "\\(A=\\begin{pmatrix}0&-3\\\\0&0\\end{pmatrix}\\)일 때 \\(\\exp(2A)\\)의 우상단 성분은? 답은 정수로 입력하라.",
      "\\(A^2=0\\)이므로 \\(\\exp(2A)=I+2A\\)이다."
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}0&-3\\\\0&0\\end{pmatrix}\\), find the upper-right entry of \\(\\exp(2A)\\). Enter an integer.",
      "Since \\(A^2=0\\), \\(\\exp(2A)=I+2A\\)."
    ]
  },
  "dt11.lee.ch20.q05": {
    "source": [
      "몫 리 군 \\(T^2=\\mathbb R^2/\\mathbb Z^2\\)에서 몫 좌표로 리 대수를 \\(\\mathbb R^2\\)와 동일시한다. \\(X=(1/3,2/9)\\)에 대해 \\(\\exp(tX)=e\\)를 만족하는 가장 작은 양의 실수 \\(t\\)는? 답은 정수로 입력하라.",
      "지수는 \\(tX\\)의 격자류이다. \\(t/3\\)을 정수 \\(m\\)으로 놓으면 두 번째 좌표는 \\(2m/3\\)이어서 \\(m\\)은 \\(3\\)의 배수이다. 최소 양의 \\(m\\)이 \\(3\\)이므로 \\(t=9\\)이다."
    ],
    "en": [
      "Identify the Lie algebra of the quotient Lie group \\(T^2=\\mathbb R^2/\\mathbb Z^2\\) with \\(\\mathbb R^2\\) using the quotient coordinates. For \\(X=(1/3,2/9)\\), what is the least positive real \\(t\\) for which \\(\\exp(tX)=e\\)? Enter an integer.",
      "The exponential is the lattice class of \\(tX\\). Setting \\(t/3=m\\in\\mathbb Z\\), the second coordinate is \\(2m/3\\), which is integral exactly when \\(m\\) is divisible by \\(3\\). The smallest positive \\(m\\) is \\(3\\), giving \\(t=9\\)."
    ]
  },
  "dt11.lee.ch20.q06": {
    "source": [
      "\\(GL^+(2,\\mathbb R)\\)의 원소 \\(D=\\operatorname{diag}(-2,-3)\\)에 대한 설명으로 옳은 것은?",
      "\\(e^A=D\\)이면 \\(A\\)는 \\(D\\)와 가환하여 실대각행렬이어야 한다. 그 지수는 양의 대각성분을 가지므로 불가능하다. 그러나 양의 행렬식 성분은 연결이다.",
      "항등성분 밖에 있다",
      "실대각행렬의 지수이다",
      "실비대각행렬의 지수이다",
      "항등성분에 있지만 실행렬의 지수가 아니다"
    ],
    "en": [
      "Which statement about \\(D=\\operatorname{diag}(-2,-3)\\) in \\(GL^+(2,\\mathbb R)\\) is correct?",
      "If \\(e^A=D\\), then \\(A\\) commutes with \\(D\\) and must be real diagonal. Its exponential has positive diagonal entries, a contradiction. The positive-determinant component is nevertheless connected.",
      "It lies outside the identity component",
      "It is the exponential of a real diagonal matrix",
      "It is the exponential of a real nondiagonal matrix",
      "It lies in the identity component but is not a real matrix exponential"
    ]
  },
  "dt11.lee.ch20.q07": {
    "source": [
      "\\(J=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\), \\(H=\\operatorname{diag}(1,-1)\\)라 하자. 행렬 지수사상에서 \\(d\\exp_{\\pi J}(H)\\)는?",
      "\\(JH=-HJ\\)이므로 미분 적분식은 \\(\\int_0^1 e^{(1-2s)\\pi J}H\\,ds\\)이다. 사인과 코사인의 적분이 모두 0이다.",
      "\\(H\\)",
      "\\(-H\\)",
      "\\(0\\)",
      "\\(\\pi JH\\)"
    ],
    "en": [
      "Let \\(J=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\) and \\(H=\\operatorname{diag}(1,-1)\\). What is \\(d\\exp_{\\pi J}(H)\\) for the matrix exponential?",
      "Since \\(JH=-HJ\\), the differential integral is \\(\\int_0^1 e^{(1-2s)\\pi J}H\\,ds\\). Both sine and cosine integrate to zero.",
      "\\(H\\)",
      "\\(-H\\)",
      "\\(0\\)",
      "\\(\\pi JH\\)"
    ]
  },
  "dt11.lee.ch20.q08": {
    "source": [
      "\\(A=\\operatorname{diag}(2,-5,1)\\)이고 \\(B\\)는 임의의 실 3차 정사각행렬이다. 모든 실수 \\(t\\)에 대해 \\(\\det(e^{tA}e^{tB})=e^{3t}\\)일 때 \\(\\operatorname{tr}B\\)는? 답은 정수로 입력하라.",
      "행렬식의 곱셈성과 \\(\\det e^C=e^{\\operatorname{tr}C}\\)로 \\(-2+\\operatorname{tr}B=3\\)이다. 가환성은 필요하지 않다."
    ],
    "en": [
      "Let \\(A=\\operatorname{diag}(2,-5,1)\\) and let \\(B\\) be any real 3-by-3 matrix. If \\(\\det(e^{tA}e^{tB})=e^{3t}\\) for every real \\(t\\), find \\(\\operatorname{tr}B\\). Enter an integer.",
      "Multiplicativity of determinant and \\(\\det e^C=e^{\\operatorname{tr}C}\\) give \\(-2+\\operatorname{tr}B=3\\). Commutativity is unnecessary."
    ]
  },
  "dt11.lee.ch20.q09": {
    "source": [
      "연결 리 군에서 \\(\\exp\\)가 전사이면 반드시 피복사상이다.",
      "단위 사원수 군에서 지수는 \\(\\cos r+u\\sin r\\)로 전사이다. 그러나 -1의 역상은 반지름 \\(\\pi\\)인 구면을 포함하여 이산적이지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "If the exponential of a connected Lie group is surjective, it must be a covering map.",
      "For the unit quaternion group the exponential is \\(\\cos r+u\\sin r\\), hence surjective. But the fiber over -1 contains a sphere of radius \\(\\pi\\) and is not discrete.",
      "True",
      "False"
    ]
  },
  "dt11.lee.ch21.q01": {
    "source": [
      "자유롭고 고유한 매끄러운 \\(k\\)차원 리 군 작용이 \\(n\\)차원 다양체에 주어질 때 몫의 차원을 모든 경우에 주는 식은?",
      "몫 사영의 미분은 전사이며 각 올인 궤도의 차원은 \\(k\\)이다.",
      "\\(n+k\\)",
      "\\(n-k\\)",
      "\\(nk\\)",
      "\\(k\\)"
    ],
    "en": [
      "Which formula always gives the quotient dimension for a free proper smooth action of a \\(k\\)-dimensional Lie group on an \\(n\\)-dimensional manifold?",
      "The quotient projection is a surjective submersion with \\(k\\)-dimensional fibers.",
      "\\(n+k\\)",
      "\\(n-k\\)",
      "\\(nk\\)",
      "\\(k\\)"
    ]
  },
  "dt11.lee.ch21.q02": {
    "source": [
      "\\(S^1\\)이 \\(\\mathbb C^2\\)에 스칼라 곱으로 작용한다. 자유롭지 않은 점은?",
      "영벡터만 모든 군 원소에 의해 고정된다. 비영벡터의 안정자는 자명하다.",
      "\\((0,0)\\)",
      "\\((1,0)\\)",
      "\\((0,i)\\)",
      "\\((1,1)\\)"
    ],
    "en": [
      "Let \\(S^1\\) act on \\(\\mathbb C^2\\) by scalar multiplication. At which point is the action not free?",
      "Only the zero vector is fixed by the entire group. Every nonzero vector has trivial stabilizer.",
      "\\((0,0)\\)",
      "\\((1,0)\\)",
      "\\((0,i)\\)",
      "\\((1,1)\\)"
    ]
  },
  "dt11.lee.ch21.q03": {
    "source": [
      "정수군이 \\(\\mathbb R\\)에 \\(n\\cdot x=x+2n\\)으로 작용한다. 몫은 어떤 다양체와 미분동형인가?",
      "\\(x\\mapsto e^{\\pi ix}\\)는 정확히 궤도들을 섬유로 가지는 전사 국소 미분동형이다.",
      "\\(\\mathbb R\\)",
      "\\([0,2]\\)",
      "\\(S^2\\)",
      "\\(S^1\\)"
    ],
    "en": [
      "The integers act on \\(\\mathbb R\\) by \\(n\\cdot x=x+2n\\). To which manifold is the quotient diffeomorphic?",
      "The map \\(x\\mapsto e^{\\pi ix}\\) is a surjective local diffeomorphism whose fibers are precisely the orbits.",
      "\\(\\mathbb R\\)",
      "\\([0,2]\\)",
      "\\(S^2\\)",
      "\\(S^1\\)"
    ]
  },
  "dt11.lee.ch21.q04": {
    "source": [
      "\\(SO(3)\\)이 자기 자신에 좌곱으로 작용한다. 몫의 차원은? 답은 정수로 입력하라.",
      "작용이 추이적이므로 몫은 한 점이다."
    ],
    "en": [
      "Let \\(SO(3)\\) act on itself by left multiplication. Find the quotient dimension. Enter an integer.",
      "The action is transitive, so the quotient is a point."
    ]
  },
  "dt11.lee.ch21.q05": {
    "source": [
      "대칭군 \\(S_5\\)가 \\(\\mathbb R^5\\)에 좌표를 순열하여 작용한다. 점 \\((1,1,2,2,2)\\)의 궤도에는 몇 개의 점이 있는가? 답은 정수로 입력하라.",
      "안정자는 값이 같은 좌표들을 각각 순열하는 \\(S_2\\times S_3\\)이다. 궤도–안정자 정리에 의해 궤도 크기는 \\(5!/(2!3!)=10\\)이다."
    ],
    "en": [
      "The symmetric group \\(S_5\\) acts on \\(\\mathbb R^5\\) by permuting coordinates. How many points are in the orbit of \\((1,1,2,2,2)\\)? Enter an integer.",
      "The stabilizer is \\(S_2\\times S_3\\), permuting coordinates of equal value within each block. The orbit–stabilizer theorem gives orbit size \\(5!/(2!3!)=10\\)."
    ]
  },
  "dt11.lee.ch21.q06": {
    "source": [
      "\\(\\mathbb R\\)이 \\(M=\\mathbb R^2\\setminus\\{0\\}\\)에 \\(t\\cdot(x,y)=(e^t x,e^{-t}y)\\)로 작용한다. 어떤 진술이 옳은가?",
      "적어도 하나의 좌표가 비영이므로 점을 고정하려면 \\(t=0\\)이어야 한다. 각 궤도는 사분면 안의 쌍곡선 한 가지 또는 좌표축의 반직선이어서 \\(M\\)에서 닫혀 있다. 그러나 점 \\(p_n=(1,e^{-n})\\)과 같은 궤도에 있는 \\((-n)\\cdot p_n=(e^{-n},1)\\)은 각각 서로 다른 궤도 위의 \\((1,0)\\), \\((0,1)\\)에 수렴한다. 몫에서 한 점열이 두 다른 극한을 가지므로 Hausdorff가 아니며 작용은 고유하지 않다.",
      "자유롭지 않지만 고유하다",
      "자유롭고 고유하며 몫은 Hausdorff이다",
      "자유롭고 모든 궤도가 닫혀 있지만 몫은 Hausdorff가 아니다",
      "자유롭지만 일부 궤도가 닫혀 있지 않으므로 몫은 Hausdorff가 아니다"
    ],
    "en": [
      "Let \\(\\mathbb R\\) act on \\(M=\\mathbb R^2\\setminus\\{0\\}\\) by \\(t\\cdot(x,y)=(e^t x,e^{-t}y)\\). Which statement is correct?",
      "At least one coordinate is nonzero, so a stabilizing \\(t\\) must be \\(0\\). Each orbit is a hyperbola branch in one quadrant or a coordinate ray, closed in \\(M\\). But \\(p_n=(1,e^{-n})\\) and \\((-n)\\cdot p_n=(e^{-n},1)\\) lie on the same orbit for each \\(n\\), and they converge to \\((1,0)\\) and \\((0,1)\\), on distinct orbits. One sequence in the quotient has two distinct limits; the quotient is not Hausdorff and the action is not proper.",
      "Not free but proper",
      "Free and proper, with Hausdorff quotient",
      "Free with all orbits closed, but the quotient is not Hausdorff",
      "Free with some nonclosed orbits, so the quotient is not Hausdorff"
    ]
  },
  "dt11.lee.ch21.q07": {
    "source": [
      "\\(\\mathbb R_{>0}\\)이 \\(\\mathbb R^3\\setminus\\{0\\}\\)에 양의 스칼라 곱으로 작용한다. 몫에 대한 옳은 설명은?",
      "극좌표에서 작용은 양의 반지름 좌표에 대한 곱이다. 이는 자유롭고 고유하며 단위 방향이 궤도를 유일하게 나타낸다.",
      "\\(\\mathbb{RP}^2\\)이며 작용은 자유롭다",
      "\\(S^2\\)이며 작용은 자유롭고 고유하다",
      "\\(S^2\\)이지만 작용은 고유하지 않다",
      "\\(\\mathbb R^2\\)이며 작용은 자유롭지 않다"
    ],
    "en": [
      "Let \\(\\mathbb R_{>0}\\) act on \\(\\mathbb R^3\\setminus\\{0\\}\\) by positive scalar multiplication. Which description of the quotient is correct?",
      "In polar coordinates the action is multiplication on the positive radial coordinate. It is free and proper, and each orbit has a unique unit direction.",
      "\\(\\mathbb{RP}^2\\), with a free action",
      "\\(S^2\\), with a free proper action",
      "\\(S^2\\), but the action is not proper",
      "\\(\\mathbb R^2\\), with a nonfree action"
    ]
  },
  "dt11.lee.ch21.q08": {
    "source": [
      "\\(SO(5)\\)가 순서 있는 정규직교 2-프레임 공간 \\(V_2(\\mathbb R^5)\\)에 작용한다. 이 공간을 \\(SO(5)/H\\)로 나타낼 때 안정자 \\(H\\)의 차원에서 몫의 차원을 뺀 값은? 답은 정수로 입력하라.",
      "프레임을 고정하는 군은 직교여공간의 \\(SO(3)\\)이다. 따라서 안정자 차원은 3, 몫 차원은 \\(10-3=7\\)이고 차이는 -4이다."
    ],
    "en": [
      "Let \\(SO(5)\\) act on the space \\(V_2(\\mathbb R^5)\\) of ordered orthonormal 2-frames. Writing it as \\(SO(5)/H\\), subtract the quotient dimension from the stabilizer dimension. Enter an integer.",
      "The stabilizer is \\(SO(3)\\) on the orthogonal complement. Its dimension is 3, the quotient dimension is \\(10-3=7\\), and the difference is -4."
    ]
  },
  "dt11.lee.ch21.q09": {
    "source": [
      "자유롭고 고유한 작용의 몫 사영은 항상 전역 매끄러운 단면을 가진다.",
      "Hopf 작용 \\(S^1\\curvearrowright S^3\\)은 자유롭고 고유하며 몫은 \\(S^2\\)이다. 단면이 있으면 주다발이 자명해져 \\(S^3\\cong S^2\\times S^1\\)이지만 기본군이 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "The quotient projection of a free proper action always admits a global smooth section.",
      "The Hopf action \\(S^1\\curvearrowright S^3\\) is free and proper with quotient \\(S^2\\). A section would trivialize the principal bundle, giving \\(S^3\\cong S^2\\times S^1\\), contrary to their fundamental groups.",
      "True",
      "False"
    ]
  }
});
