// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa05.brezis.ch02.q01": {
    "source": [
      "Banach 공간 \\(X\\)에서 노름공간 \\(Y\\)로 가는 유계 선형 연산자족이 각 점에서 유계이다. 반드시 성립하는 것은?",
      "균등 유계성 원리에 의해 연산자 노름의 상한이 유한하다.",
      "연산자족은 유한하다",
      "연산자 노름은 균등 유계이다",
      "모든 연산자가 콤팩트하다",
      "모든 연산자가 같다"
    ],
    "en": [
      "A family of bounded linear operators from a Banach space \\(X\\) to a normed space \\(Y\\) is pointwise bounded. What must hold?",
      "The uniform boundedness principle gives a finite supremum of the operator norms.",
      "The family is finite",
      "The operator norms are uniformly bounded",
      "Every operator is compact",
      "All operators are equal"
    ]
  },
  "fa05.brezis.ch02.q02": {
    "source": [
      "\\(T:\\mathbb R^2\\to\\mathbb R\\), \\(T(x,y)=3x-4y\\)이다. 정의역에 최대 노름을 줄 때 연산자 노름은? 답은 정수로 입력하라.",
      "삼각부등식으로 상계는 7이고 \\((1,-1)\\)에서 달성된다."
    ],
    "en": [
      "Let \\(T:\\mathbb R^2\\to\\mathbb R\\), \\(T(x,y)=3x-4y\\). What is its operator norm with the maximum norm on the domain? Enter an integer.",
      "The triangle inequality gives the upper bound 7, attained at \\((1,-1)\\)."
    ]
  },
  "fa05.brezis.ch02.q03": {
    "source": [
      "Banach 공간 사이의 선형 전단사 \\(T\\)가 유계이다. 반드시 성립하는 것은?",
      "열린 사상 정리에 의해 역연산자가 유계이다.",
      "등거리 사상이다",
      "정의역은 유한차원이다",
      "역연산자가 유계이다",
      "연산자 노름은 1이다"
    ],
    "en": [
      "A linear bijection \\(T\\) between Banach spaces is bounded. What must hold?",
      "The open mapping theorem implies that the inverse is bounded.",
      "It is an isometry",
      "The domain is finite-dimensional",
      "The inverse is bounded",
      "Its operator norm is 1"
    ]
  },
  "fa05.brezis.ch02.q04": {
    "source": [
      "\\(\\ell^2\\)에서 \\(T_nx=(2-1/n)x_n\\)으로 정의한다. \\(\\sup_{n\\ge1}\\|T_n\\|\\)은? 답은 정수로 입력하라.",
      "좌표함수의 노름은 1이므로 상한은 \\(2\\)이다."
    ],
    "en": [
      "On \\(\\ell^2\\), define \\(T_nx=(2-1/n)x_n\\). Find \\(\\sup_{n\\ge1}\\|T_n\\|\\). Enter an integer.",
      "Each coordinate functional has norm 1, so the supremum is \\(2\\)."
    ]
  },
  "fa05.brezis.ch02.q05": {
    "source": [
      "Banach 공간 사이의 모든 곳에서 정의된 선형 연산자가 닫힌 그래프를 가지면 유계이다.",
      "닫힌 그래프 정리의 가정이 모두 충족된다.",
      "참",
      "거짓"
    ],
    "en": [
      "An everywhere-defined linear operator between Banach spaces is bounded if its graph is closed.",
      "All hypotheses of the closed graph theorem are satisfied.",
      "True",
      "False"
    ]
  },
  "fa05.brezis.ch02.q06": {
    "source": [
      "유한 지지 수열 공간 \\(c_{00}\\)에 상한 노름을 주고 \\(T_nx=nx_n\\)이라 하자. 옳은 것은?",
      "각 수열은 유한 지지이므로 점별 유계이지만 \\(\\|T_n\\|=n\\)이다. 정의역이 완비가 아니다.",
      "점별 유계가 아니다",
      "각 연산자가 비유계이다",
      "균등 유계이다",
      "점별 유계이나 균등 유계가 아니다"
    ],
    "en": [
      "Equip the finitely supported sequence space \\(c_{00}\\) with the supremum norm and set \\(T_nx=nx_n\\). Which statement is correct?",
      "Each sequence has finite support, giving pointwise boundedness, but \\(\\|T_n\\|=n\\). The domain is incomplete.",
      "Not pointwise bounded",
      "Each operator is unbounded",
      "Uniformly bounded",
      "Pointwise bounded but not uniformly bounded"
    ]
  },
  "fa05.brezis.ch02.q07": {
    "source": [
      "\\(X=C[0,1]\\)에 상한 노름을 주고 \\(D(A)=C^1[0,1]\\), \\(Af=f\\prime\\)이라 하자. 옳은 것은?",
      "함수와 도함수의 균등수렴에 적분 기본정리를 적용하면 그래프가 닫힌다. \\(f_n(t)=t^n\\)은 노름 1, 도함수 노름 n이므로 비유계이다.",
      "닫힌 비유계 연산자이다",
      "닫히지 않은 유계 연산자이다",
      "정의역은 상한 노름으로 완비이다",
      "모든 곳에서 정의된다"
    ],
    "en": [
      "Equip \\(X=C[0,1]\\) with the supremum norm and let \\(D(A)=C^1[0,1]\\), \\(Af=f\\prime\\). Which statement is correct?",
      "The fundamental theorem of calculus applied to uniform limits of functions and derivatives gives closedness. The functions \\(f_n(t)=t^n\\) have norm 1 and derivative norm n, proving unboundedness.",
      "Closed and unbounded",
      "Bounded but not closed",
      "Its domain is complete in the supremum norm",
      "Everywhere defined"
    ]
  },
  "fa05.brezis.ch02.q08": {
    "source": [
      "Banach 공간 \\(X,Y\\) 사이의 유계 선형 연산자열 \\(T_n\\)에 대해 모든 \\(x\\)에서 \\(T_nx\\)가 수렴한다. 극한 연산자에 대해 옳은 것은?",
      "점별 수렴은 점별 유계성을 주고 균등 유계성 원리는 공통 노름 상계를 준다. 극한에 부등식을 넘기면 선형 극한은 유계이다.",
      "반드시 노름 수렴한다",
      "극한은 유계 선형이다",
      "극한은 반드시 전사이다",
      "극한은 반드시 유한 랭크이다"
    ],
    "en": [
      "For bounded linear operators \\(T_n\\) between Banach spaces \\(X,Y\\), suppose \\(T_nx\\) converges for every \\(x\\). What is true of the limit operator?",
      "Pointwise convergence gives pointwise boundedness; uniform boundedness gives a common norm bound. Passing the inequality to the limit shows that the linear limit is bounded.",
      "Convergence is necessarily in operator norm",
      "The limit is bounded and linear",
      "The limit is necessarily surjective",
      "The limit necessarily has finite rank"
    ]
  },
  "fa05.brezis.ch02.q09": {
    "source": [
      "\\(\\ell^2\\)에서 \\(D(A)=\\{x:(nx_n)\\in\\ell^2\\}\\), \\(Ax=(nx_n)\\)이다. 정의역에 그래프 노름 \\(\\|x\\|_G=\\|x\\|_2+\\|Ax\\|_2\\)을 준다. \\(B=5A\\)의 이 정의역에서 \\(\\ell^2\\)로의 연산자 노름은? 답은 정수로 입력하라.",
      "상계는 5이고 표준기저 \\(e_n\\)에서 비율은 \\(5n/(1+n)\\)으로 5에 수렴한다."
    ],
    "en": [
      "On \\(\\ell^2\\), let \\(D(A)=\\{x:(nx_n)\\in\\ell^2\\}\\), \\(Ax=(nx_n)\\). Equip the domain with the graph norm \\(\\|x\\|_G=\\|x\\|_2+\\|Ax\\|_2\\). Find the operator norm of \\(B=5A\\) from this domain to \\(\\ell^2\\). Enter an integer.",
      "The upper bound is 5, and on the standard basis \\(e_n\\) the ratio is \\(5n/(1+n)\\), tending to 5."
    ]
  },
  "fa05.brezis.ch07.q01": {
    "source": [
      "강연속 수축 반군의 생성원 \\(A\\)에 대해 \\(\\lambda>0\\)일 때 반드시 성립하는 것은?",
      "Hille–Yosida 정리에 의해 resolvent가 존재하고 노름은 \\(1/\\lambda\\) 이하이다.",
      "\\(A=0\\)",
      "\\(D(A)=X\\)",
      "\\(\\|(\\lambda I-A)^{-1}\\|\\le1/\\lambda\\)",
      "\\(\\|A\\|\\le1\\)"
    ],
    "en": [
      "For the generator \\(A\\) of a strongly continuous contraction semigroup, what must hold for \\(\\lambda>0\\)?",
      "By Hille–Yosida, the resolvent exists and has norm at most \\(1/\\lambda\\).",
      "\\(A=0\\)",
      "\\(D(A)=X\\)",
      "\\(\\|(\\lambda I-A)^{-1}\\|\\le1/\\lambda\\)",
      "\\(\\|A\\|\\le1\\)"
    ]
  },
  "fa05.brezis.ch07.q02": {
    "source": [
      "\\(\\mathbb R\\)에서 반군 \\(T(t)x=e^{-6t}x\\)의 생성원을 \\(Ax=ax\\)라 할 때 \\(a\\)는? 답은 정수로 입력하라.",
      "0에서 지수함수의 우미분은 \\(-6\\)이다."
    ],
    "en": [
      "On \\(\\mathbb R\\), the semigroup \\(T(t)x=e^{-6t}x\\) has generator \\(Ax=ax\\). Find \\(a\\). Enter an integer.",
      "The right derivative of the exponential at zero is \\(-6\\)."
    ]
  },
  "fa05.brezis.ch07.q03": {
    "source": [
      "강연속 반군 \\(T(t)\\)의 생성원 정의역은?",
      "생성원은 0에서의 강한 우미분이 존재하는 벡터에 정의된다.",
      "\\(\\lim_{h\\downarrow0}(T(h)x-x)/h\\)가 노름으로 존재하는 벡터의 집합",
      "반군의 모든 고정점",
      "반군의 모든 고유벡터",
      "항상 전체 공간"
    ],
    "en": [
      "What is the domain of the generator of a strongly continuous semigroup \\(T(t)\\)?",
      "The generator is defined on vectors for which the strong right derivative at zero exists.",
      "The vectors for which \\(\\lim_{h\\downarrow0}(T(h)x-x)/h\\) exists in norm",
      "All fixed points of the semigroup",
      "All eigenvectors of the semigroup",
      "Always the entire space"
    ]
  },
  "fa05.brezis.ch07.q04": {
    "source": [
      "유클리드 노름의 \\(\\mathbb R^2\\)에서 \\(A=\\operatorname{diag}(-2,-7)\\)이다. \\(\\|(3I-A)^{-1}\\|^{-1}\\)은? 답은 정수로 입력하라.",
      "역행렬의 대각성분은 \\(1/5,1/10\\)이므로 노름의 역수는 5이다."
    ],
    "en": [
      "On Euclidean \\(\\mathbb R^2\\), let \\(A=\\operatorname{diag}(-2,-7)\\). Find \\(\\|(3I-A)^{-1}\\|^{-1}\\). Enter an integer.",
      "The inverse has diagonal entries \\(1/5,1/10\\), so the reciprocal of its norm is 5."
    ]
  },
  "fa05.brezis.ch07.q05": {
    "source": [
      "강연속 수축 반군의 생성원은 반드시 유계 연산자이다.",
      "반례로 \\(\\ell^2\\)에서 \\(T(t)x=(e^{-nt}x_n)\\)은 강연속 수축 반군이지만 생성원은 표준기저에서 \\(-ne_n\\)을 준다.",
      "참",
      "거짓"
    ],
    "en": [
      "The generator of a strongly continuous contraction semigroup must be bounded.",
      "For a counterexample, \\(T(t)x=(e^{-nt}x_n)\\) on \\(\\ell^2\\) is a strongly continuous contraction semigroup, but its generator maps standard basis vectors to \\(-ne_n\\).",
      "True",
      "False"
    ]
  },
  "fa05.brezis.ch07.q06": {
    "source": [
      "\\(X=C[0,1]\\), \\(D(A)=\\{f\\in C^1[0,1]:f(0)=0\\}\\), \\(Af=-f\\prime\\)이고 상한 노름을 사용한다. 수축 강연속 반군의 생성원이 될 수 없는 직접적인 이유는?",
      "정의역의 폐포는 0에서 사라지는 함수들의 진부분공간에 포함된다. 강연속 반군 생성원의 정의역은 조밀해야 한다.",
      "정의역이 무한차원이다",
      "정의역이 조밀하지 않다",
      "미분은 선형이 아니다",
      "공간이 완비가 아니다"
    ],
    "en": [
      "Let \\(X=C[0,1]\\), \\(D(A)=\\{f\\in C^1[0,1]:f(0)=0\\}\\), \\(Af=-f\\prime\\), with the supremum norm. What directly prevents it from generating a strongly continuous contraction semigroup?",
      "The domain closure lies in the proper subspace of functions vanishing at zero. A strongly continuous semigroup generator must have dense domain.",
      "The domain is infinite-dimensional",
      "The domain is not dense",
      "Differentiation is not linear",
      "The space is incomplete"
    ]
  },
  "fa05.brezis.ch07.q07": {
    "source": [
      "유클리드 노름의 \\(\\mathbb R^2\\)에서 \\(A(x,y)=(-x+4y,-y)\\)이다. 옳은 것은?",
      "행렬 지수는 강연속 반군을 생성한다. \\(v=(1,1)\\)에서 \\(\\langle Av,v\\rangle=2>0\\)이므로 0에서 제곱 노름이 증가하여 수축이 아니다.",
      "양의 실수 resolvent가 존재하지 않는다",
      "수축 반군을 생성한다",
      "어떤 강연속 반군도 생성하지 않는다",
      "강연속 반군을 생성하지만 수축은 아니다"
    ],
    "en": [
      "On Euclidean \\(\\mathbb R^2\\), let \\(A(x,y)=(-x+4y,-y)\\). Which statement is correct?",
      "The matrix exponential generates a strongly continuous semigroup. For \\(v=(1,1)\\), \\(\\langle Av,v\\rangle=2>0\\), so the squared norm increases at zero and the semigroup is not contractive.",
      "No positive real resolvent exists",
      "It generates a contraction semigroup",
      "It generates no strongly continuous semigroup",
      "It generates a strongly continuous semigroup but not a contraction semigroup"
    ]
  },
  "fa05.brezis.ch07.q08": {
    "source": [
      "\\(X=L^2(0,1)\\), \\(D(A)=H^1(0,1)\\) (경계조건 없음), \\(Af=f\\prime\\)이다. 왜 수축 반군 생성원이 아닌가?",
      "모든 \\(\\lambda>0\\)에 대해 \\(e^{\\lambda s}\\)는 정의역의 영이 아닌 원소이며 \\((\\lambda I-A)e^{\\lambda s}=0\\)이다. 따라서 양의 실수 resolvent 조건이 실패한다.",
      "정의역이 조밀하지 않다",
      "연산자가 선형이 아니다",
      "양의 실수에서 resolvent가 존재하지 않는다",
      "공간이 완비가 아니다"
    ],
    "en": [
      "Let \\(X=L^2(0,1)\\), \\(D(A)=H^1(0,1)\\) (no boundary conditions), and \\(Af=f\\prime\\). Why is it not a contraction semigroup generator?",
      "For every \\(\\lambda>0\\), \\(e^{\\lambda s}\\) is a nonzero domain element satisfying \\((\\lambda I-A)e^{\\lambda s}=0\\). Thus the positive real resolvent condition fails.",
      "The domain is not dense",
      "The operator is not linear",
      "The resolvent does not exist at positive real numbers",
      "The space is incomplete"
    ]
  },
  "fa05.brezis.ch07.q09": {
    "source": [
      "\\(\\ell^2\\)에서 \\(Ax=(-n^2x_n)\\), \\(D(A)=\\{x:(n^2x_n)\\in\\ell^2\\}\\)이다. \\(R=(2I-A)^{-1}\\)라 할 때 \\(\\|AR\\|\\)과 \\(\\|R\\|\\)의 비 \\(\\|AR\\|/\\|R\\|\\)는? 답은 정수로 입력하라.",
      "역연산자는 대각성분 \\(1/(2+n^2)\\)을 가지며 정의역으로 사상한다. 노름은 \\(1/3\\)이다. \\(AR\\)의 대각성분 절댓값 \\(n^2/(2+n^2)\\)의 상한은 1이므로 비는 3이다."
    ],
    "en": [
      "On \\(\\ell^2\\), let \\(Ax=(-n^2x_n)\\), \\(D(A)=\\{x:(n^2x_n)\\in\\ell^2\\}\\). With \\(R=(2I-A)^{-1}\\), find the ratio \\(\\|AR\\|/\\|R\\|\\). Enter an integer.",
      "The inverse has diagonal entries \\(1/(2+n^2)\\) and maps into the domain. Its norm is \\(1/3\\). The supremum of the absolute diagonal entries \\(n^2/(2+n^2)\\) of \\(AR\\) is 1, giving ratio 3."
    ]
  }
});
