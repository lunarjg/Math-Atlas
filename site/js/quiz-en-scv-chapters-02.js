// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sc02.range.ch03.q01": {
    "source": [
      "\\(\\mathbb C^3\\)의 한 점에서 \\((2,1)\\)형식 공간의 복소 차원은?",
      "기저 선택 수는 \\(\\binom32\\binom31=9\\)이다.",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(18\\)"
    ],
    "en": [
      "What is the complex dimension of the space of \\((2,1)\\)-forms at a point of \\(\\mathbb C^3\\)?",
      "The basis count is \\(\\binom32\\binom31=9\\).",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(18\\)"
    ]
  },
  "sc02.range.ch03.q02": {
    "source": [
      "\\(\\alpha=z_1d\\bar z_2\\)일 때 \\(\\partial\\alpha\\)는?",
      "계수에 \\(\\partial\\)를 적용하면 된다.",
      "\\(0\\)",
      "\\(dz_1\\wedge d\\bar z_2\\)",
      "\\(d\\bar z_1\\wedge d\\bar z_2\\)",
      "\\(dz_2\\wedge d\\bar z_1\\)"
    ],
    "en": [
      "For \\(\\alpha=z_1d\\bar z_2\\), what is \\(\\partial\\alpha\\)?",
      "Apply \\(\\partial\\) to the coefficient.",
      "\\(0\\)",
      "\\(dz_1\\wedge d\\bar z_2\\)",
      "\\(d\\bar z_1\\wedge d\\bar z_2\\)",
      "\\(dz_2\\wedge d\\bar z_1\\)"
    ]
  },
  "sc02.range.ch03.q03": {
    "source": [
      "에르미트 행렬 \\(H=\\begin{pmatrix}2&i\\\\-i&1\\end{pmatrix}\\)의 성질은?",
      "선도 주행렬식이 \\(2\\)와 \\(1\\)이므로 양의 정부호이다.",
      "양의 정부호",
      "음의 정부호",
      "부정부호",
      "특이행렬"
    ],
    "en": [
      "Which property does the Hermitian matrix \\(H=\\begin{pmatrix}2&i\\\\-i&1\\end{pmatrix}\\) have?",
      "The leading principal minors are 2 and 1, so it is positive definite.",
      "Positive definite",
      "Negative definite",
      "Indefinite",
      "Singular"
    ]
  },
  "sc02.range.ch03.q04": {
    "source": [
      "\\(\\alpha=dz_2\\wedge dz_1\\wedge d\\bar z_2\\)를 \\(dz_1\\wedge d\\bar z_2\\wedge dz_2\\)의 배수로 쓸 때 정수 계수를 구하라.",
      "두 번의 인접 교환이 필요하므로 부호는 양수이다."
    ],
    "en": [
      "Express \\(\\alpha=dz_2\\wedge dz_1\\wedge d\\bar z_2\\) as an integer multiple of \\(dz_1\\wedge d\\bar z_2\\wedge dz_2\\). Find the coefficient.",
      "Two adjacent transpositions are required, so the sign is positive."
    ]
  },
  "sc02.range.ch03.q05": {
    "source": [
      "\\(u=3|z_1|^2-5|z_2|^2\\)의 복소 Hessian \\((u_{z_j\\bar z_k})\\)의 행렬식을 구하라. 답은 정수로 입력하라.",
      "대각성분은 3과 -5이고 비대각성분은 0이다."
    ],
    "en": [
      "Find the determinant of the complex Hessian \\((u_{z_j\\bar z_k})\\) of \\(u=3|z_1|^2-5|z_2|^2\\). Enter an integer.",
      "The diagonal entries are 3 and -5 and the off-diagonal entries vanish."
    ]
  },
  "sc02.range.ch03.q06": {
    "source": [
      "\\(\\mathbb C^2\\)에서 표준 Kähler 형식을 \\(\\omega_0\\)라 하자. 실수 매끄러운 함수 \\(f\\)에 대해 \\(e^f\\omega_0\\)가 Kähler일 필요충분조건은?",
      "닫힘은 \\(df\\wedge\\omega_0=0\\)과 동치이다. 실수 4차원에서 이 쐐기곱은 1형식에서 3형식으로의 동형이므로 \\(df=0\\)이다.",
      "\\(f\\)가 조화함수",
      "\\(f\\)가 유계",
      "\\(f\\)가 다중조화함수",
      "\\(f\\)가 상수"
    ],
    "en": [
      "Let \\(\\omega_0\\) be the standard Kähler form on \\(\\mathbb C^2\\). For smooth real \\(f\\), when is \\(e^f\\omega_0\\) Kähler?",
      "Closedness is equivalent to \\(df\\wedge\\omega_0=0\\). In real dimension four, wedging with \\(\\omega_0\\) is an isomorphism from 1-forms to 3-forms, so \\(df=0\\).",
      "\\(f\\) is harmonic",
      "\\(f\\) is bounded",
      "\\(f\\) is pluriharmonic",
      "\\(f\\) is constant"
    ]
  },
  "sc02.range.ch03.q07": {
    "source": [
      "\\(\\alpha=\\bar z_1 dz_2\\), \\(\\beta=z_2d\\bar z_1\\)라 하자. \\(\\alpha+\\beta\\)에 대한 옳은 설명은?",
      "합은 \\(d(z_2\\bar z_1)\\)이므로 닫혀 있다. 그러나 \\(\\partial\\beta=dz_2\\wedge d\\bar z_1\\) 및 \\(\\bar\\partial\\alpha=-\\partial\\beta\\)는 각각 0이 아니다.",
      "닫혀 있지 않다",
      "닫혀 있지만 두 성분은 각각 닫혀 있지 않다",
      "두 성분이 각각 닫혀 있다",
      "순수 (1,0)형이다"
    ],
    "en": [
      "Let \\(\\alpha=\\bar z_1 dz_2\\) and \\(\\beta=z_2d\\bar z_1\\). Which statement about \\(\\alpha+\\beta\\) is correct?",
      "The sum is \\(d(z_2\\bar z_1)\\), hence closed. But \\(\\partial\\beta=dz_2\\wedge d\\bar z_1\\) and \\(\\bar\\partial\\alpha=-\\partial\\beta\\) are both nonzero.",
      "It is not closed",
      "It is closed but neither component is closed",
      "Both components are closed",
      "It has pure type (1,0)"
    ]
  },
  "sc02.range.ch03.q08": {
    "source": [
      "\\(\\mathbb C^3\\)의 한 점에서 \\(\\omega=dz_1\\wedge d\\bar z_1+dz_2\\wedge d\\bar z_2\\)라 하자. \\((1,1)\\)-형식에 대한 사상 \\(\\alpha\\mapsto\\alpha\\wedge\\omega\\)의 핵의 복소 차원은? 답은 정수로 입력하라.",
      "\\(\\alpha=\\sum a_{jk}dz_j\\wedge d\\bar z_k\\)로 쓰자. \\(12,21\\) 항의 쐐기곱은 \\(0\\)이고 \\(11,22\\) 항은 같은 기저 벡터에 계수 \\(a_{11}+a_{22}\\)를 준다. \\(33,13,31,23,32\\) 항은 각각 다른 항이 기여하지 않는 기저 벡터에 기여하므로 해당 계수는 모두 \\(0\\)이어야 한다. 따라서 \\(a_{12},a_{21}\\), \\(a_{11}=-a_{22}\\)의 세 자유도가 있다."
    ],
    "en": [
      "At a point of \\(\\mathbb C^3\\), set \\(\\omega=dz_1\\wedge d\\bar z_1+dz_2\\wedge d\\bar z_2\\). What is the complex dimension of the kernel of \\(\\alpha\\mapsto\\alpha\\wedge\\omega\\) on \\((1,1)\\)-forms? Enter an integer.",
      "Write \\(\\alpha=\\sum a_{jk}dz_j\\wedge d\\bar z_k\\). The terms with indices \\(12\\) and \\(21\\) wedge to zero, and the \\(11\\) and \\(22\\) terms give the same basis vector with coefficient \\(a_{11}+a_{22}\\). The \\(33,13,31,23,32\\) terms must have zero coefficients: each contributes to at least one distinct basis vector not hit by any other term. Thus \\(a_{12},a_{21}\\), and \\(a_{11}=-a_{22}\\) give three free parameters."
    ]
  },
  "sc02.range.ch03.q09": {
    "source": [
      "\\(\\mathbb C^2\\)에서 \\(u\\)가 매끄러운 강한 다중준조화함수이고 \\(\\phi:\\mathbb R\\to\\mathbb R\\)가 \\(\\phi^\\prime>0\\)을 만족하는 매끄러운 함수이면, 합성함수 \\(\\phi\\circ u\\)도 강한 다중준조화함수이다.",
      "\\(u(z)=|z_1|^2+|z_2|^2\\), \\(\\phi(t)=1-e^{-t}\\)로 두자. \\((r,0)\\)에서 방향 \\((1,0)\\)에 대한 \\(\\phi\\circ u\\)의 복소 헤시안 값은 \\(e^{-r^2}(1-r^2)\\)이고, \\(r>1\\)에서 음수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(u\\) is smooth and strictly plurisubharmonic on \\(\\mathbb C^2\\) and \\(\\phi:\\mathbb R\\to\\mathbb R\\) is smooth with \\(\\phi^\\prime>0\\), then \\(\\phi\\circ u\\) is strictly plurisubharmonic.",
      "Take \\(u(z)=|z_1|^2+|z_2|^2\\) and \\(\\phi(t)=1-e^{-t}\\). The complex Hessian of \\(\\phi\\circ u\\) in direction \\((1,0)\\) at \\((r,0)\\) is \\(e^{-r^2}(1-r^2)\\), which is negative for \\(r>1\\).",
      "True",
      "False"
    ]
  },
  "sc02.range.ch04.q01": {
    "source": [
      "다중원판의 반복 Cauchy 적분에서 각 원의 방향은?",
      "각 변수의 Cauchy 공식은 양의 경계 방향을 사용한다.",
      "반시계 방향",
      "시계 방향",
      "교대로 반시계와 시계",
      "방향이 무관하다"
    ],
    "en": [
      "In the iterated Cauchy integral on a polydisc, how is each circle oriented?",
      "The one-variable Cauchy formula uses positive boundary orientation in each variable.",
      "Counterclockwise",
      "Clockwise",
      "Alternating counterclockwise and clockwise",
      "Orientation is irrelevant"
    ]
  },
  "sc02.range.ch04.q02": {
    "source": [
      "\\(n\\ge2\\)일 때 \\(\\mathbb C^n\\)의 Bochner–Martinelli 경계 적분 핵은 적분 변수에서 어떤 형인가?",
      "핵은 \\(n\\)개의 정칙 미분과 \\(n-1\\)개의 반정칙 미분을 포함한다.",
      "\\((n,n)\\)",
      "\\((n-1,n)\\)",
      "\\((n,n-1)\\)",
      "\\((1,0)\\)"
    ],
    "en": [
      "What is the bidegree of the Bochner–Martinelli boundary kernel in the integration variable on \\(\\mathbb C^n\\) for \\(n\\ge2\\)?",
      "The kernel contains \\(n\\) holomorphic and \\(n-1\\) antiholomorphic differentials.",
      "\\((n,n)\\)",
      "\\((n-1,n)\\)",
      "\\((n,n-1)\\)",
      "\\((1,0)\\)"
    ]
  },
  "sc02.range.ch04.q03": {
    "source": [
      "이중원판 \\(|z_1|<1,\\ |z_2|<2\\)의 반복 코시 공식에 쓰이는 구별 경계는 어느 집합인가?",
      "각 일변수 적분은 해당 변수의 경계 원을 따른다. 두 원의 곱인 \\(|z_1|=1,\\ |z_2|=2\\)의 토러스는 전체 위상적 경계의 진부분집합이다.",
      "\\(\\{|z_1|=1,\\ |z_2|\\le 2\\}\\)",
      "\\(\\{|z_1|=1,\\ |z_2|=2\\}\\)",
      "\\(\\{|z_1|\\le1,\\ |z_2|=2\\}\\)",
      "\\(\\{|z_1|^2+|z_2|^2=5\\}\\)"
    ],
    "en": [
      "Which set is the distinguished boundary used by the iterated Cauchy formula for the bidisc \\(|z_1|<1,\\ |z_2|<2\\)?",
      "Each one-variable integral runs over its own boundary circle. Their product is the torus with \\(|z_1|=1\\) and \\(|z_2|=2\\), a proper subset of the full topological boundary.",
      "\\(\\{|z_1|=1,\\ |z_2|\\le 2\\}\\)",
      "\\(\\{|z_1|=1,\\ |z_2|=2\\}\\)",
      "\\(\\{|z_1|\\le1,\\ |z_2|=2\\}\\)",
      "\\(\\{|z_1|^2+|z_2|^2=5\\}\\)"
    ]
  },
  "sc02.range.ch04.q04": {
    "source": [
      "양의 방향 단위원 두 개에서 \\((2\\pi i)^{-2}\\int\\int \\frac{(z_1+z_2)^4}{z_1^3z_2^3}\\,dz_1dz_2\\)를 구하라. 적분은 반복 적분이다. 답은 정수로 입력하라.",
      "\\(z_1^2z_2^2\\)의 계수는 \\(\\binom42=6\\)이다."
    ],
    "en": [
      "Evaluate the iterated integral \\((2\\pi i)^{-2}\\int\\int \\frac{(z_1+z_2)^4}{z_1^3z_2^3}\\,dz_1dz_2\\) over two positively oriented unit circles. Enter an integer.",
      "The coefficient of \\(z_1^2z_2^2\\) is \\(\\binom42=6\\)."
    ]
  },
  "sc02.range.ch04.q05": {
    "source": [
      "단위공 \\(B\\subset\\mathbb C^2\\)에서 정규화된 Bochner–Martinelli 핵 \\(K(\\zeta,z)\\)를 사용한다. \\(\\int_{\\partial B}(2\\zeta_1-7)K(\\zeta,0)\\)의 값을 구하라. 경계는 바깥 방향이다. 답은 정수로 입력하라.",
      "정칙함수에 대한 복원 공식으로 원점 값 -7을 얻는다."
    ],
    "en": [
      "Use the normalized Bochner–Martinelli kernel \\(K(\\zeta,z)\\) on the unit ball \\(B\\subset\\mathbb C^2\\). Evaluate \\(\\int_{\\partial B}(2\\zeta_1-7)K(\\zeta,0)\\) with outward boundary orientation. Enter an integer.",
      "The reproduction formula for holomorphic functions gives the value -7 at the origin."
    ]
  },
  "sc02.range.ch04.q06": {
    "source": [
      "\\(n\\ge2\\)이고 \\(0<r<1\\)이다. 닫힌 껍질 \\(r\\le |z|\\le1\\)의 근방에서 정칙인 함수에 대해 열린 껍질 내부의 점을 평가할 때 Bochner–Martinelli 공식의 안쪽 구면 경계 항을 제거할 수 있는 이유는?",
      "Hartogs 확장으로 안쪽 공까지 정칙 확장된다. 평가점은 안쪽 공 밖에 있으므로 그 공에서 핵과 함수의 곱은 닫혀 있고 Stokes 정리에 의해 안쪽 적분은 0이다.",
      "안쪽 구면의 면적이 0이다",
      "핵이 안쪽 구면에서 항상 0이다",
      "모든 경계 성분의 적분이 각각 0이다",
      "Hartogs 확장과 Stokes 정리를 적용할 수 있다"
    ],
    "en": [
      "Let \\(n\\ge2\\) and \\(0<r<1\\). For a function holomorphic on a neighborhood of the closed shell \\(r\\le |z|\\le1\\), why can the inner spherical boundary term in the Bochner–Martinelli formula be dropped for evaluation points in the open shell?",
      "Hartogs extension fills the inner ball holomorphically. The evaluation point lies outside that ball, so the product of the function and kernel is closed there; Stokes gives zero inner integral.",
      "The inner sphere has zero area",
      "The kernel always vanishes on the inner sphere",
      "Every boundary component integral is zero separately",
      "Hartogs extension and Stokes theorem apply"
    ]
  },
  "sc02.range.ch04.q07": {
    "source": [
      "닫힌 이중원판 근방에서 정칙인 \\(f\\)에 대해 \\(g(z)=f(z,z^2)\\)라 하자. \\(g\\)의 원점에서의 2차 Taylor 계수를 복원하는 반복 Cauchy 적분의 핵은? 공통 정규화는 \\((2\\pi i)^{-2}\\)이다.",
      "합성에서 2차 계수는 \\(f\\)의 \\(z_1^2\\) 및 \\(z_2\\) 계수의 합이다. 각 계수에 반복 Cauchy 공식을 적용한다.",
      "\\(\\frac1{\\zeta_1^3\\zeta_2}+\\frac1{\\zeta_1\\zeta_2^2}\\)",
      "\\(\\frac1{\\zeta_1^2\\zeta_2^2}\\)",
      "\\(\\frac2{\\zeta_1^3\\zeta_2}+\\frac1{\\zeta_1\\zeta_2^2}\\)",
      "\\(\\frac1{\\zeta_1^3\\zeta_2^2}\\)"
    ],
    "en": [
      "For \\(f\\) holomorphic near the closed bidisc, set \\(g(z)=f(z,z^2)\\). Which iterated Cauchy kernel reproduces the second Taylor coefficient of \\(g\\) at zero? Use common normalization \\((2\\pi i)^{-2}\\).",
      "The second coefficient of the composition is the sum of the \\(z_1^2\\) and \\(z_2\\) coefficients of \\(f\\). Apply the iterated Cauchy formula to each.",
      "\\(\\frac1{\\zeta_1^3\\zeta_2}+\\frac1{\\zeta_1\\zeta_2^2}\\)",
      "\\(\\frac1{\\zeta_1^2\\zeta_2^2}\\)",
      "\\(\\frac2{\\zeta_1^3\\zeta_2}+\\frac1{\\zeta_1\\zeta_2^2}\\)",
      "\\(\\frac1{\\zeta_1^3\\zeta_2^2}\\)"
    ]
  },
  "sc02.range.ch04.q08": {
    "source": [
      "두 원 모두 양의 방향을 주고, \\(I(R)=\\frac{1}{(2\\pi i)^2}\\int_{|z_1|=R}\\int_{|z_2|=1}\\frac{z_1+z_2}{(z_1-1/2)(z_1-2)(z_2-1/2)}\\,dz_2\\,dz_1\\)라 하자. \\(3[I(3)-I(1)]\\)을 구하라. 답은 정수로 입력하라.",
      "안쪽 코시 적분으로 분자의 \\(z_2\\)는 \\(1/2\\)로 바뀐다. 바깥 적분의 반지름을 \\(1\\)에서 \\(3\\)으로 키우면 \\(z_1=2\\)의 기여만 새로 더해지며 그 값은 \\((2+1/2)/(2-1/2)=5/3\\)이다. 따라서 답은 \\(5\\)이다."
    ],
    "en": [
      "Let \\(I(R)=\\frac{1}{(2\\pi i)^2}\\int_{|z_1|=R}\\int_{|z_2|=1}\\frac{z_1+z_2}{(z_1-1/2)(z_1-2)(z_2-1/2)}\\,dz_2\\,dz_1\\), with both circles positively oriented. Find \\(3[I(3)-I(1)]\\). Enter an integer.",
      "The inner Cauchy integral replaces \\(z_2\\) in the numerator by \\(1/2\\). Increasing the outer radius from \\(1\\) to \\(3\\) adds only the contribution at \\(z_1=2\\), equal to \\((2+1/2)/(2-1/2)=5/3\\). The requested value is \\(5\\)."
    ]
  },
  "sc02.range.ch04.q09": {
    "source": [
      "\\(\\mathbb C^2\\) 단위공에서 닫힌 단위공에서 매끄러운 모든 함수는 Bochner–Martinelli 경계 적분만으로 내부에서 복원된다.",
      "반례는 \\(f(z)=1-|z|^2\\)이다. 경계에서는 0이지만 원점에서는 1이다. 일반적으로 내부의 \\(\\bar\\partial f\\) 항이 필요하다.",
      "참",
      "거짓"
    ],
    "en": [
      "On the unit ball in \\(\\mathbb C^2\\), every smooth function on the closed ball is reproduced in the interior by the Bochner–Martinelli boundary integral alone.",
      "A counterexample is \\(f(z)=1-|z|^2\\). It vanishes on the boundary but equals 1 at the origin. In general an interior term involving \\(\\bar\\partial f\\) is needed.",
      "True",
      "False"
    ]
  }
});
