// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sc04.gunning.ch05.q01": {
    "source": [
      "\\(\\mathbb C^3\\)에서 \\(z-x^2=0\\), \\(xy-z^2=0\\)으로 정의한 해석공간의 원점에서 자리스키 접공간의 복소 차원은?",
      "두 생성원의 일차항은 각각 \\(z\\), \\(0\\)이므로 접공간은 평면 \\(v_z=0\\)이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "en": [
      "At the origin, what is the complex dimension of the Zariski tangent space of the analytic space defined by \\(z-x^2=0\\) and \\(xy-z^2=0\\) in \\(\\mathbb C^3\\)?",
      "The linear terms of the two generators are \\(z\\) and \\(0\\), respectively, so the tangent space is the plane \\(v_z=0\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ]
  },
  "sc04.gunning.ch05.q02": {
    "source": [
      "\\(A=\\mathbb C\\{t\\}/(t^4)\\)에서 영이 아닌 원소는?",
      "차수 4 이상인 항만 사라진다.",
      "\\(t^4\\)",
      "\\(t^3\\)",
      "\\(t^5\\)",
      "\\(t^6\\)"
    ],
    "en": [
      "Which element is nonzero in \\(A=\\mathbb C\\{t\\}/(t^4)\\)?",
      "Exactly the terms of degree at least four vanish.",
      "\\(t^4\\)",
      "\\(t^3\\)",
      "\\(t^5\\)",
      "\\(t^6\\)"
    ]
  },
  "sc04.gunning.ch05.q03": {
    "source": [
      "\\(A=\\mathbb C\\{x,y\\}/(x+y^2+y^3)\\)라 하자. 다음 중 해석적 국소환의 동형사상은?",
      "\\(x=-y^2-y^3\\)을 대입하면 \\(A\\to\\mathbb C\\{y\\}\\)가 정의되고 이는 \\(y\\)를 \\(A\\)에서의 상으로 보내는 사상의 역이다. \\(x\\)의 상으로 이루어진 급수에는 \\(y\\)에 관한 일차항이 없으므로 \\(x\\)를 쓰는 사상은 전사가 아니다.",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[x]\\)",
      "\\(\\mathbb C\\to A,\\ c\\mapsto[c]\\)",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[y^2]\\)",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[y]\\)"
    ],
    "en": [
      "Let \\(A=\\mathbb C\\{x,y\\}/(x+y^2+y^3)\\). Which homomorphism is an isomorphism of analytic local rings?",
      "Substituting \\(x=-y^2-y^3\\) defines a map \\(A\\to\\mathbb C\\{y\\}\\) which is inverse to the map sending \\(y\\) to its class in \\(A\\). The corresponding map using \\(x\\) is not onto since every series in the class of \\(x\\) has zero linear coefficient in \\(y\\).",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[x]\\)",
      "\\(\\mathbb C\\to A,\\ c\\mapsto[c]\\)",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[y^2]\\)",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[y]\\)"
    ]
  },
  "sc04.gunning.ch05.q04": {
    "source": [
      "\\(\\mathbb C\\{x,y\\}/(x^2,y^3)\\)의 복소 벡터공간 차원은? 답은 정수로 입력하라.",
      "기저는 \\(x^iy^j\\), \\(0\\le i<2,0\\le j<3\\)이다."
    ],
    "en": [
      "Find the complex vector-space dimension of \\(\\mathbb C\\{x,y\\}/(x^2,y^3)\\). Enter an integer.",
      "A basis consists of \\(x^iy^j\\) with \\(0\\le i<2,0\\le j<3\\)."
    ]
  },
  "sc04.gunning.ch05.q05": {
    "source": [
      "\\(z^3-w^2=0\\)의 원점에서 중복도는? 답은 정수로 입력하라.",
      "초곡면 중복도는 정의식의 최저 비영 차수인 2이다."
    ],
    "en": [
      "Find the multiplicity at the origin of \\(z^3-w^2=0\\). Enter an integer.",
      "The hypersurface multiplicity is the lowest nonzero degree of its defining equation, namely 2."
    ]
  },
  "sc04.gunning.ch05.q06": {
    "source": [
      "\\(X\\)를 \\(y^3-x^2y+x^4=0\\)으로 정의한 평면 해석적 싹이라 하자. 원점에서의 접원뿔은 스킴 구조까지 포함하여 무엇인가?",
      "초곡면의 해석적 싹에서 접원뿔은 정의식의 영이 아닌 최저차 동차 부분으로 정의된다. 여기서는 \\(y^3-x^2y=y(y-x)(y+x)\\)이므로 서로 다른 세 일차식의 곱이다.",
      "서로 다른 세 축소 직선",
      "중복도 \\(3\\)인 직선 하나",
      "직선 두 개이며 하나의 중복도가 \\(2\\)",
      "평면 전체"
    ],
    "en": [
      "Let \\(X\\) be the plane analytic germ defined by \\(y^3-x^2y+x^4=0\\). What is the tangent cone, with its scheme structure, at the origin?",
      "For a hypersurface germ the tangent cone is defined by the lowest nonzero homogeneous part. Here that part is \\(y^3-x^2y=y(y-x)(y+x)\\), a product of three distinct linear forms.",
      "Three distinct reduced lines",
      "One line of multiplicity three",
      "Two lines, one of multiplicity two",
      "The whole plane"
    ]
  },
  "sc04.gunning.ch05.q07": {
    "source": [
      "\\(A=\\mathbb C\\{x,y\\}/(xy)\\)를 두 축의 함수쌍으로 나타낼 때 상은?",
      "두 제한의 상수항은 같아야 하고, 그런 쌍은 \\(f(x)+g(y)-f(0)\\)로 연장된다.",
      "\\(f=g\\)",
      "\\(f(0)=g(0)=0\\)",
      "\\(f(0)=g(0)\\)",
      "\\(f\\equiv0\\)"
    ],
    "en": [
      "What is the image of \\(A=\\mathbb C\\{x,y\\}/(xy)\\) under restriction to the two axes?",
      "The constant terms must agree, and every such pair extends as \\(f(x)+g(y)-f(0)\\).",
      "\\(f=g\\)",
      "\\(f(0)=g(0)=0\\)",
      "\\(f(0)=g(0)\\)",
      "\\(f\\equiv0\\)"
    ]
  },
  "sc04.gunning.ch05.q08": {
    "source": [
      "\\((0,0)\\)에서 \\(w^6=z^9\\)로 정의되는 해석적 싹은 기약 가지를 몇 개 갖는가? 답은 정수로 입력하라.",
      "\\(w^6-z^9=\\prod_{\\xi^3=1}(w^2-\\xi z^3)\\)으로 인수분해된다. 각 인수는 해석적으로 기약이다. \\(\\xi z^3\\)의 정칙 제곱근이 있다면 영점 차수가 \\(3/2\\)여야 하므로 불가능하다. 그런데 Weierstrass 준비정리에 의해 이 일계수 이차식이 가약이면 그런 정칙근이 존재해야 한다. 서로 다른 세 인수가 세 개의 기약 가지를 이룬다."
    ],
    "en": [
      "How many irreducible analytic branches does the germ \\(w^6=z^9\\) have at \\((0,0)\\)? Enter an integer.",
      "Factor \\(w^6-z^9=\\prod_{\\xi^3=1}(w^2-\\xi z^3)\\). Each factor is analytically irreducible: a holomorphic square root of \\(\\xi z^3\\) would have nonintegral vanishing order \\(3/2\\), and a factorization of this monic quadratic would give such a root by Weierstrass preparation. The three distinct factors give three branches."
    ]
  },
  "sc04.gunning.ch05.q09": {
    "source": [
      "\\(\\mathbb C\\{x,y\\}/(xy)\\)와 \\(\\mathbb C\\{x,y\\}/(y^2-x^3)\\)는 차원과 접공간 차원이 같으므로 동형이다.",
      "둘 다 차원 1, 접공간 차원 2이지만 전자는 영인수가 있고 후자는 정역이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The rings \\(\\mathbb C\\{x,y\\}/(xy)\\) and \\(\\mathbb C\\{x,y\\}/(y^2-x^3)\\) are isomorphic because their dimensions and tangent-space dimensions agree.",
      "Both have dimension one and tangent dimension two, but the former has zero divisors and the latter is a domain.",
      "True",
      "False"
    ]
  },
  "sc04.gunning.ch06.q01": {
    "source": [
      "\\(\\mathbb P^1\\)에서 \\(H^0(\\mathcal O(3))\\)의 차원은?",
      "두 변수의 3차 동차 단항식이 네 개이다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the dimension of \\(H^0(\\mathbb P^1,\\mathcal O(3))\\)?",
      "There are four homogeneous monomials of degree three in two variables.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ]
  },
  "sc04.gunning.ch06.q02": {
    "source": [
      "\\(\\mathbb C^2\\) 위의 구조층에 대해 \\(H^1(\\mathbb C^2,\\mathcal O)\\)는?",
      "\\(\\mathbb C^2\\)는 Stein 공간이므로 Cartan 정리 B를 적용한다.",
      "\\(0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "What is \\(H^1(\\mathbb C^2,\\mathcal O)\\)?",
      "Cartan theorem B applies because \\(\\mathbb C^2\\) is Stein.",
      "\\(0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "sc04.gunning.ch06.q03": {
    "source": [
      "순서가 주어진 두 열린집합 \\(U_1,U_2\\)의 덮개에서, 첫 지표를 생략한 항의 부호가 양인 표준 교대 Čech 미분을 사용한다. 가법 1-코체인 \\(h\\)가 코경계일 필요충분조건은?",
      "Čech 미분은 교집합에서 두 제한의 차이다.",
      "\\(h=0\\)",
      "국소 단면 \\(s_1,s_2\\)가 존재하여 \\(h=s_2|_{U_1\\cap U_2}-s_1|_{U_1\\cap U_2}\\)이다.",
      "\\(h\\ne0\\)",
      "\\(h=1\\)"
    ],
    "en": [
      "For the ordered two-set cover \\(U_1,U_2\\), use the standard alternating Čech differential, with omission of the first index carrying a positive sign. When is an additive 1-cochain \\(h\\) a coboundary?",
      "The Čech differential is the difference of the two restrictions on the intersection.",
      "\\(h=0\\)",
      "There exist local sections \\(s_1,s_2\\) with \\(h=s_2|_{U_1\\cap U_2}-s_1|_{U_1\\cap U_2}\\)",
      "\\(h\\ne0\\)",
      "\\(h=1\\)"
    ]
  },
  "sc04.gunning.ch06.q04": {
    "source": [
      "\\(\\mathbb P^1\\)에서 \\(\\chi(\\mathcal O(-4))\\)를 구하라. 답은 정수로 입력하라.",
      "Riemann–Roch에 의해 \\(\\chi=1-4=-3\\)이다."
    ],
    "en": [
      "Find \\(\\chi(\\mathbb P^1,\\mathcal O(-4))\\). Enter an integer.",
      "Riemann–Roch gives \\(\\chi=1-4=-3\\)."
    ]
  },
  "sc04.gunning.ch06.q05": {
    "source": [
      "콤팩트 연결 리만 곡면의 종수가 3일 때 \\(\\dim H^1(X,\\mathcal O_X)\\)는? 답은 정수로 입력하라.",
      "Serre 쌍대성으로 정칙 1-형식 공간의 차원인 종수와 같다."
    ],
    "en": [
      "Find \\(\\dim H^1(X,\\mathcal O_X)\\) for a compact connected Riemann surface of genus three. Enter an integer.",
      "By Serre duality this equals the dimension of holomorphic one-forms, namely the genus."
    ]
  },
  "sc04.gunning.ch06.q06": {
    "source": [
      "\\(\\mathbb P^1\\)에서 서로 다른 두 점의 축소 부분공간을 \\(D\\)라 하자. 제한사상 \\(H^0(\\mathcal O)\\to H^0(\\mathcal O_D)\\)의 여핵은?",
      "전역 정칙함수는 상수이므로 상은 대각선이다. 여핵은 1차원이며 \\(H^1(\\mathcal I_D)\\)와 동형이다.",
      "\\(0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb C^3\\)"
    ],
    "en": [
      "Let \\(D\\) be the reduced subspace of two distinct points in \\(\\mathbb P^1\\). What is the cokernel of restriction \\(H^0(\\mathcal O)\\to H^0(\\mathcal O_D)\\)?",
      "Global holomorphic functions are constant, so the image is the diagonal. The cokernel is one-dimensional and isomorphic to \\(H^1(\\mathcal I_D)\\).",
      "\\(0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb C^3\\)"
    ]
  },
  "sc04.gunning.ch06.q07": {
    "source": [
      "\\(\\mathbb P^1\\)의 표준 두 아핀 덮개에서 \\(\\mathcal O(-3)\\)의 코경계가 \\(f(z)+z^{-3}g(1/z)\\) 꼴이 되도록 전이 규약을 잡는다. 여기서 \\(f,g\\)는 전해석함수이다. 어느 Laurent 단항식이 비영 코호몰로지류인가?",
      "첫 항은 비음 지수, 둘째 항은 -3 이하 지수를 제거한다. -1과 -2만 남는다.",
      "\\(z^2\\)",
      "\\(z^{-4}\\)",
      "\\(z^{-2}\\)",
      "\\(1\\)"
    ],
    "en": [
      "On the standard two affine charts of \\(\\mathbb P^1\\), use the transition convention for \\(\\mathcal O(-3)\\) in which coboundaries are sums of entire functions in \\(z\\) and \\(z^{-3}g(1/z)\\) with \\(g\\) entire. Which Laurent monomial represents a nonzero class?",
      "The first summand removes nonnegative powers and the second removes powers at most -3. Only -1 and -2 survive.",
      "\\(z^2\\)",
      "\\(z^{-4}\\)",
      "\\(z^{-2}\\)",
      "\\(1\\)"
    ]
  },
  "sc04.gunning.ch06.q08": {
    "source": [
      "\\(X\\)가 종수 2인 콤팩트 연결 리만 곡면이고 \\(D\\)가 차수 5인 유효 약수일 때 \\(h^0(X,\\mathcal O(D))\\)를 구하라. 답은 정수로 입력하라.",
      "\\(\\deg(K-D)=-3\\)이므로 Serre 쌍대성으로 \\(h^1=0\\). Riemann–Roch로 \\(h^0=5+1-2=4\\)이다."
    ],
    "en": [
      "Let \\(X\\) be a compact connected Riemann surface of genus two and \\(D\\) an effective divisor of degree five. Find \\(h^0(X,\\mathcal O(D))\\). Enter an integer.",
      "Since \\(\\deg(K-D)=-3\\), Serre duality gives \\(h^1=0\\). Riemann–Roch yields \\(h^0=5+1-2=4\\)."
    ]
  },
  "sc04.gunning.ch06.q09": {
    "source": [
      "콤팩트 리만 곡면 \\(X\\) 위의 연접 해석층의 짧은 완전열 \\(0\\to\\mathcal S\\to\\mathcal F\\to\\mathcal G\\to0\\)에서 \\(\\mathcal S\\)의 지지가 유한개의 점으로 이루어져 있다. 이때 사상 \\(H^1(X,\\mathcal F)\\to H^1(X,\\mathcal G)\\)가 단사가 아닐 수도 있다.",
      "지지가 유한한 연접층은 마천루층의 유한 직접합이며 양의 차수에서 코호몰로지가 사라진다. \\(H^1(X,\\mathcal S)=H^2(X,\\mathcal S)=0\\)이므로 긴 완전열에서 주어진 사상은 동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(0\\to\\mathcal S\\to\\mathcal F\\to\\mathcal G\\to0\\) be a short exact sequence of coherent analytic sheaves on a compact Riemann surface \\(X\\), with \\(\\mathcal S\\) supported on finitely many points. The map \\(H^1(X,\\mathcal F)\\to H^1(X,\\mathcal G)\\) can fail to be injective.",
      "A coherent sheaf with finite support is a finite direct sum of skyscraper sheaves and is acyclic in positive degrees. Since \\(H^1(X,\\mathcal S)=H^2(X,\\mathcal S)=0\\), the long exact sequence makes the indicated map an isomorphism.",
      "True",
      "False"
    ]
  }
});
