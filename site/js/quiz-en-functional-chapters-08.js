// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa08.maccluer.ch03.q01": {
    "source": [
      "Banach 공간 X에서 노름공간 Y로 가는 유계 선형사상 T_n이 모든 x에서 점별 유계이다. 반드시 성립하는 것은?",
      "균등유계 정리는 정의역의 완비성으로 연산자 노름의 균등유계를 준다.",
      "노름 수렴",
      "\\(\\sup_n\\|T_n\\|<\\infty\\)",
      "모든 사상이 전사",
      "모든 사상이 단사"
    ],
    "en": [
      "Let T_n be bounded linear maps from a Banach space X to a normed space Y, pointwise bounded at every x. What must hold?",
      "The uniform boundedness theorem uses completeness of the domain to give a uniform operator norm bound.",
      "Norm convergence",
      "\\(\\sup_n\\|T_n\\|<\\infty\\)",
      "Every map is surjective",
      "Every map is injective"
    ]
  },
  "fa08.maccluer.ch03.q02": {
    "source": [
      "두 Banach 공간 사이의 유계 선형 전사에 대해 반드시 성립하는 것은?",
      "열린사상 정리에 의해 열린집합의 상은 열린집합이다.",
      "단사이다",
      "등거리이다",
      "열린사상이다",
      "핵이 영공간이다"
    ],
    "en": [
      "What must hold for a bounded linear surjection between Banach spaces?",
      "By the open mapping theorem, images of open sets are open.",
      "It is injective",
      "It is an isometry",
      "It is open",
      "Its kernel is zero"
    ]
  },
  "fa08.maccluer.ch03.q03": {
    "source": [
      "Banach 공간 사이의 모든 점에서 정의된 선형 사상 \\(T:X\\to Y\\)가 노름 수렴하는 수열을 그 극한의 상으로 약수렴시키는 경우, 무엇이 성립하는가?",
      "\\(x_n\\to x\\)이고 \\(Tx_n\\to y\\)가 노름 수렴이면 \\(Tx_n\\)은 \\(Tx\\)와 \\(y\\)로 모두 약수렴한다. 약극한의 유일성으로 그래프가 닫혀 있으므로 닫힌 그래프 정리를 적용한다.",
      "T는 유계이다",
      "T는 전사이다",
      "T는 단사이다",
      "T는 콤팩트이다"
    ],
    "en": [
      "An everywhere-defined linear map \\(T:X\\to Y\\) between Banach spaces sends norm-convergent sequences to weakly convergent sequences with the corresponding limit. What follows?",
      "If \\(x_n\\to x\\) and \\(Tx_n\\to y\\) in norm, then \\(Tx_n\\) converges weakly to both \\(Tx\\) and \\(y\\). Weak limits are unique, so the graph is closed. Now apply the closed graph theorem.",
      "T is bounded",
      "T is surjective",
      "T is injective",
      "T is compact"
    ]
  },
  "fa08.maccluer.ch03.q04": {
    "source": [
      "\\(\\ell^2\\)에서 \\(T_n x=n^{-1}x_n\\)이다. \\(6\\sup_{n\\ge2}\\|T_n\\|\\)을 구하여라. 답은 정수로 입력하라.",
      "좌표 함수의 노름은 1이므로 최대는 1/2이다."
    ],
    "en": [
      "On \\(\\ell^2\\) let \\(T_n x=n^{-1}x_n\\). Find \\(6\\sup_{n\\ge2}\\|T_n\\|\\). Enter an integer.",
      "Each coordinate functional has norm 1, so the maximum is 1/2."
    ]
  },
  "fa08.maccluer.ch03.q05": {
    "source": [
      "유계 선형 전사가 열린사상이면 반드시 단사이다.",
      "좌표 사영 \\(\\mathbb R^2\\to\\mathbb R\\)은 열린 전사지만 핵이 자명하지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "A bounded linear surjection that is open must be injective.",
      "Coordinate projection \\(\\mathbb R^2\\to\\mathbb R\\) is an open surjection with nontrivial kernel.",
      "True",
      "False"
    ]
  },
  "fa08.maccluer.ch03.q06": {
    "source": [
      "Banach 공간 \\(\\ell^2\\)에서 \\(T_nx=n^2x_n\\)이라 하자. 유한 지지 벡터 \\(x\\)마다 \\((T_nx)\\)가 유계이다. 옳은 결론은?",
      "유한 지지 조건으로 조밀한 부분집합에서만 유계성이 성립한다. \\(x_n=1/n\\)인 벡터는 제곱합 가능하지만 \\(T_nx=n\\)이므로 전체 Banach 공간에서는 점별 유계가 아니다.",
      "전체 공간에서 균등 유계성 원리를 적용할 수 있다.",
      "전체 공간이 완비가 아니라는 점이 문제이다.",
      "개별 연산자는 각각 불연속이다.",
      "조밀 집합에서의 유계성만으로 전체 공간의 점별 유계성이 따르지 않는다."
    ],
    "en": [
      "On the Banach space \\(\\ell^2\\), let \\(T_nx=n^2x_n\\). The sequence \\((T_nx)\\) is bounded for every finitely supported \\(x\\). Which inference is correct?",
      "Finite support gives boundedness on a dense set only. The vector \\(x_n=1/n\\) is square summable and satisfies \\(T_nx=n\\), so the family is not pointwise bounded on the full Banach space.",
      "The principle of uniform boundedness applies on the full space.",
      "The lack of completeness of the full space is the issue.",
      "Each individual operator is discontinuous.",
      "Dense-set boundedness does not imply pointwise boundedness on the full space."
    ]
  },
  "fa08.maccluer.ch03.q07": {
    "source": [
      "Banach 공간 X의 닫힌 부분공간 M과 Banach 공간 Y에 대해 유계 선형 전사 \\(T:X\\to Y\\)의 핵이 M이다. 반드시 옳은 것은?",
      "몫공간은 Banach 공간이고 유도 사상은 유계 전단사이므로 역도 유계이다.",
      "M은 반드시 유한차원",
      "유도 사상 \\(X/M\\to Y\\)의 역은 유계",
      "T는 반드시 등거리",
      "M은 반드시 여차원 1"
    ],
    "en": [
      "Let M be a closed subspace of a Banach space X and let \\(T:X\\to Y\\) be a bounded linear surjection onto a Banach space Y with kernel M. What must hold?",
      "The quotient is Banach and the induced map is a bounded bijection, so its inverse is bounded.",
      "M is necessarily finite-dimensional",
      "The induced map \\(X/M\\to Y\\) has bounded inverse",
      "T is necessarily isometric",
      "M necessarily has codimension 1"
    ]
  },
  "fa08.maccluer.ch03.q08": {
    "source": [
      "\\(X=C^1[0,1]\\)에 sup 노름을 주고 \\(D:X\\to C[0,1]\\)를 미분으로 둔다. \\(f_n(t)=\\sin(nt)/n\\)일 때 \\(\\|Df_n\\|_\\infty/\\|f_n\\|_\\infty\\)를 n=7에서 구하여라. 답은 정수로 입력하라.",
      "미분의 그래프는 적분 공식으로 닫혀 있지만 정의역은 불완비이다. n=7에서 사인과 코사인의 절댓값 최대는 모두 1이므로 비는 7이다."
    ],
    "en": [
      "Give \\(X=C^1[0,1]\\) the supremum norm and let \\(D:X\\to C[0,1]\\) be differentiation. For \\(f_n(t)=\\sin(nt)/n\\), find \\(\\|Df_n\\|_\\infty/\\|f_n\\|_\\infty\\) at n=7. Enter an integer.",
      "The integral formula gives a closed graph, but the domain is incomplete. At n=7 both sine and cosine attain absolute value 1, giving ratio 7."
    ]
  },
  "fa08.maccluer.ch03.q09": {
    "source": [
      "\\(\\mathbb R^3\\)에 유클리드 노름을 주고 \\(T(x,y,z)=(x+y,x-y)\\)로 둔다. 모든 \\(\\|b\\|_2\\le 1\\)에 대해 \\(Tx=b\\)인 해의 최소 노름의 최댓값을 r이라 할 때 \\(8r^2\\)을 구하여라. 답은 정수로 입력하라.",
      "최소 노름 해는 z=0이고 나머지 좌표는 \\((b_1+b_2)/2,(b_1-b_2)/2\\)이다. 따라서 \\(r^2=1/2\\)이다."
    ],
    "en": [
      "Use Euclidean norms and set \\(T(x,y,z)=(x+y,x-y)\\). Let r be the maximum, over \\(\\|b\\|_2\\le1\\), of the minimum norm of a solution to \\(Tx=b\\). Find \\(8r^2\\). Enter an integer.",
      "The minimum-norm solution has z=0 and other coordinates \\((b_1+b_2)/2,(b_1-b_2)/2\\). Thus \\(r^2=1/2\\)."
    ]
  },
  "fa08.maccluer.ch05.q01": {
    "source": [
      "단위원을 가진 복소 Banach 대수에서 \\(\\|a\\|<1\\)이면 어떤 원소가 반드시 가역인가?",
      "Neumann 급수 \\(\\sum_{n=0}^\\infty a^n\\)가 1-a의 역원이다.",
      "a",
      "\\(a^2\\)",
      "\\(1-a\\)",
      "\\(a^*a\\) (별 연산이 존재하는 경우)"
    ],
    "en": [
      "In a unital complex Banach algebra, if \\(\\|a\\|<1\\), which element must be invertible?",
      "The Neumann series \\(\\sum_{n=0}^\\infty a^n\\) is the inverse of 1-a.",
      "a",
      "\\(a^2\\)",
      "\\(1-a\\)",
      "\\(a^*a\\) (when an involution exists)"
    ]
  },
  "fa08.maccluer.ch05.q02": {
    "source": [
      "C* 대수의 정의적 노름 항등식은?",
      "C* 항등식은 모든 원소에 대해 성립한다.",
      "\\(\\|a^*a\\|=\\|a\\|^2\\)",
      "\\(\\|a+b\\|=\\|a\\|+\\|b\\|\\)",
      "\\(\\|ab\\|=\\|a\\|\\|b\\|\\)",
      "\\(a^*a=aa^*\\)"
    ],
    "en": [
      "Which is the defining norm identity of a C*-algebra?",
      "The C*-identity holds for every element.",
      "\\(\\|a^*a\\|=\\|a\\|^2\\)",
      "\\(\\|a+b\\|=\\|a\\|+\\|b\\|\\)",
      "\\(\\|ab\\|=\\|a\\|\\|b\\|\\)",
      "\\(a^*a=aa^*\\)"
    ]
  },
  "fa08.maccluer.ch05.q03": {
    "source": [
      "\\(C[0,1]\\)에서 점별 곱을 사용한다. \\(f(t)=t-2\\)의 스펙트럼은?",
      "연속함수의 가역성은 영점이 없는 것과 동치이므로 스펙트럼은 치역이다.",
      "\\([-1,2]\\)",
      "\\(\\{-2,-1\\}\\)",
      "\\([0,1]\\)",
      "\\([-2,-1]\\)"
    ],
    "en": [
      "In \\(C[0,1]\\) with pointwise multiplication, what is the spectrum of \\(f(t)=t-2\\)?",
      "A continuous function is invertible exactly when it has no zeros, so its spectrum is its range.",
      "\\([-1,2]\\)",
      "\\(\\{-2,-1\\}\\)",
      "\\([0,1]\\)",
      "\\([-2,-1]\\)"
    ]
  },
  "fa08.maccluer.ch05.q04": {
    "source": [
      "표준 연산자 노름을 갖는 \\(M_2(\\mathbb C)\\)에서 \\(A=\\operatorname{diag}(-4,2)\\)이다. \\(\\|A^*A\\|\\)를 구하여라. 답은 정수로 입력하라.",
      "대각 성분은 16과 4이므로 노름은 16이다."
    ],
    "en": [
      "In \\(M_2(\\mathbb C)\\) with the standard operator norm, let \\(A=\\operatorname{diag}(-4,2)\\). Find \\(\\|A^*A\\|\\). Enter an integer.",
      "The diagonal entries are 16 and 4, so the norm is 16."
    ]
  },
  "fa08.maccluer.ch05.q05": {
    "source": [
      "단위원을 가진 C* 대수에서 모든 자기수반 원소의 스펙트럼은 실수에 포함된다.",
      "자기수반 원소에 대한 스펙트럼 정리의 기본 귀결이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a unital C*-algebra, the spectrum of every self-adjoint element is contained in the real line.",
      "This is a fundamental spectral property of self-adjoint elements.",
      "True",
      "False"
    ]
  },
  "fa08.maccluer.ch05.q06": {
    "source": [
      "단위원을 가진 C* 대수에서 \\(a^*a=1\\)이다. 반드시 옳은 것은?",
      "\\(aa^*\\)는 자기수반이고 \\((aa^*)^2=a(a^*a)a^*=aa^*\\)이다. 단측 이동의 예에서처럼 반드시 단위원일 필요는 없다.",
      "a는 반드시 가역",
      "\\(aa^*\\)는 사영",
      "a는 반드시 자기수반",
      "\\(aa^*=0\\)"
    ],
    "en": [
      "In a unital C*-algebra, suppose \\(a^*a=1\\). What must hold?",
      "The element \\(aa^*\\) equals its adjoint, and \\((aa^*)^2=a(a^*a)a^*=aa^*\\). It need not equal the unit, as the unilateral shift shows.",
      "a is necessarily invertible",
      "\\(aa^*\\) is a projection",
      "a is necessarily self-adjoint",
      "\\(aa^*=0\\)"
    ]
  },
  "fa08.maccluer.ch05.q07": {
    "source": [
      "단위원을 보존하는 복소 대수 준동형 \\(\\phi:A\\to B\\)가 두 단위원 Banach 대수 사이에 있다. 연속성을 가정하지 않을 때 반드시 옳은 것은?",
      "가역 원소의 역원도 준동형으로 보내면 역원이므로 스펙트럼은 커질 수 없다.",
      "항상 등거리",
      "항상 단사",
      "\\(\\sigma_B(\\phi(a))\\subseteq\\sigma_A(a)\\)",
      "항상 전사"
    ],
    "en": [
      "Let \\(\\phi:A\\to B\\) be a unital complex algebra homomorphism between unital Banach algebras. Without assuming continuity, what must hold?",
      "A homomorphism sends an inverse to an inverse, so the spectrum cannot enlarge.",
      "Always isometric",
      "Always injective",
      "\\(\\sigma_B(\\phi(a))\\subseteq\\sigma_A(a)\\)",
      "Always surjective"
    ]
  },
  "fa08.maccluer.ch05.q08": {
    "source": [
      "\\(A=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\)에 대해 표준 연산자 노름과 스펙트럼 반지름 r을 사용한다. \\(\\|A^*A\\|-r(A)^2\\)를 구하여라. 답은 정수로 입력하라.",
      "A는 제곱이 0이므로 스펙트럼 반지름은 0이다. \\(A^*A\\)의 대각 성분은 0,9이다."
    ],
    "en": [
      "For \\(A=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\), use the standard operator norm and spectral radius r. Find \\(\\|A^*A\\|-r(A)^2\\). Enter an integer.",
      "Since A squares to zero, its spectral radius is zero. The diagonal entries of \\(A^*A\\) are 0 and 9."
    ]
  },
  "fa08.maccluer.ch05.q09": {
    "source": [
      "\\(C[0,1]\\)에서 \\(f(t)=2+t\\), \\(g(t)=1-t\\)이다. \\(12\\|(f-g)^{-1}-f^{-1}\\|_\\infty\\)를 구하여라. 답은 정수로 입력하라.",
      "차는 \\((1-t)/((1+2t)(2+t))\\)이다. 분자는 감소하고 양의 분모는 증가하므로 최대는 t=0에서 1/2이다."
    ],
    "en": [
      "In \\(C[0,1]\\) let \\(f(t)=2+t\\) and \\(g(t)=1-t\\). Find \\(12\\|(f-g)^{-1}-f^{-1}\\|_\\infty\\). Enter an integer.",
      "The difference is \\((1-t)/((1+2t)(2+t))\\). The numerator decreases and the positive denominator increases, so the maximum is 1/2 at t=0."
    ]
  }
});
