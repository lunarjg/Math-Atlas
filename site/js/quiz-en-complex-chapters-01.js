// English presentation for the Conway chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca-conway-01.ch06.q01": {
    "source": [
      "닫힌 단위원판에서 \\(f(z)=z^2+2z+2\\)의 절댓값의 최댓값은?",
      "삼각부등식으로 \\(|f(z)|\\le 1+2+2=5\\)이고 \\(z=1\\)에서 등호가 성립한다.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)"
    ],
    "en": [
      "What is the maximum of \\(|f(z)|\\) on the closed unit disk for \\(f(z)=z^2+2z+2\\)?",
      "The triangle inequality gives \\(|f(z)|\\le 1+2+2=5\\), with equality at \\(z=1\\).",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)"
    ]
  },
  "ca-conway-01.ch06.q02": {
    "source": [
      "연결 열린집합 \\(D\\)에서 정칙인 \\(f\\)에 대해 \\(|f|\\)가 내부점에서 국소 최댓값을 갖는다. 반드시 성립하는 것은?",
      "최대절댓값 정리에 의해 \\(f\\)는 \\(D\\)에서 상수이다.",
      "그 점에서만 \\(f=0\\)이다.",
      "\\(f\\)는 상수이다.",
      "\\(f\\)는 단사이다.",
      "\\(f\\)는 실수값만 갖는다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic on a connected open set \\(D\\). If \\(|f|\\) has a local maximum at an interior point, which statement must hold?",
      "By the maximum modulus theorem, \\(f\\) is constant on \\(D\\).",
      "\\(f=0\\) only at that point.",
      "\\(f\\) is constant.",
      "\\(f\\) is injective.",
      "\\(f\\) takes only real values."
    ]
  },
  "ca-conway-01.ch06.q03": {
    "source": [
      "\\(f(z)=3+z\\)일 때 \\( |z|\\le 1\\)에서 \\(|f(z)|\\)의 최솟값을 구하라.",
      "역삼각부등식으로 \\(|3+z|\\ge 3-|z|\\ge 2\\)이고 \\(z=-1\\)에서 달성된다."
    ],
    "en": [
      "Find the minimum of \\(|f(z)|\\) on \\(|z|\\le 1\\), where \\(f(z)=3+z\\).",
      "The reverse triangle inequality gives \\(|3+z|\\ge 3-|z|\\ge 2\\), attained at \\(z=-1\\)."
    ]
  },
  "ca-conway-01.ch06.q04": {
    "source": [
      "\\(f\\)가 닫힌 단위원판의 근방에서 정칙이고 \\(f(0)=0\\), \\(|f(z)|\\le 8\\) (\\(|z|=1\\))이다. \\(|f(1/2)|\\)의 가능한 최댓값을 구하라.",
      "\\(g(z)=f(z)/z\\)의 원점 특이점은 제거 가능하다. 경계에서 \\(|g|\\le 8\\)이므로 \\(|f(1/2)|\\le 4\\). \\(f(z)=8z\\)에서 달성된다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic on a neighborhood of the closed unit disk, with \\(f(0)=0\\) and \\(|f(z)|\\le 8\\) for \\(|z|=1\\). Find the largest possible value of \\(|f(1/2)|\\).",
      "The singularity of \\(g(z)=f(z)/z\\) at zero is removable. On the boundary \\(|g|\\le 8\\), so \\(|f(1/2)|\\le 4\\). Equality is attained by \\(f(z)=8z\\)."
    ]
  },
  "ca-conway-01.ch06.q05": {
    "source": [
      "비상수 정칙함수 \\(f\\)의 절댓값은 정의역 내부에서 국소 최솟값을 가질 수 없다.",
      "반례는 \\(f(z)=z\\)이다. 원점에서 \\(|f|=0\\)인 국소 최솟값을 갖는다. 영점이 없을 때에는 \\(1/f\\)에 최대절댓값 정리를 적용할 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "The modulus of a nonconstant holomorphic function cannot have a local minimum in the interior of its domain.",
      "A counterexample is \\(f(z)=z\\), whose modulus has a local minimum of zero at the origin. In the absence of zeros, the maximum modulus theorem applies to \\(1/f\\).",
      "True",
      "False"
    ]
  },
  "ca-conway-01.ch06.q06": {
    "source": [
      "\\(f\\)가 닫힌 단위원판의 근방에서 정칙이고 \\(|f|\\le 1\\) (\\(|z|=1\\)), \\(f(1/2)=0\\)이다. \\(|f(0)|\\)의 가능한 최댓값은?",
      "\\(B(z)=(z-1/2)/(1-z/2)\\)는 경계에서 절댓값이 1이다. \\(f/B\\)는 제거 가능 특이점을 채우면 정칙이고 경계에서 절댓값이 1 이하이다. 따라서 \\(|f(0)|\\le |B(0)|=1/2\\). \\(f=B\\)에서 달성된다.",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(3/4\\)",
      "\\(1\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic on a neighborhood of the closed unit disk, with \\(|f|\\le 1\\) on \\(|z|=1\\) and \\(f(1/2)=0\\). What is the largest possible value of \\(|f(0)|\\)?",
      "\\(B(z)=(z-1/2)/(1-z/2)\\) has modulus one on the boundary. After removing the singularity, \\(f/B\\) is holomorphic and has boundary modulus at most one. Hence \\(|f(0)|\\le |B(0)|=1/2\\), attained by \\(f=B\\).",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(3/4\\)",
      "\\(1\\)"
    ]
  },
  "ca-conway-01.ch06.q07": {
    "source": [
      "\\(f\\)가 \\(1\\le |z|\\le 4\\)의 근방에서 정칙이고 \\(|f|\\le 2\\) (\\(|z|=1\\)), \\(|f|\\le 32\\) (\\(|z|=4\\))이다. \\(|f(2)|\\)의 가능한 최댓값을 구하라.",
      "\\(g(z)=f(z)/z^2\\)는 양쪽 경계에서 \\(|g|\\le 2\\)이다. 환형 영역의 최대절댓값 정리로 \\(|f(2)|\\le 8\\). \\(f(z)=2z^2\\)에서 달성된다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic on a neighborhood of \\(1\\le |z|\\le 4\\), with \\(|f|\\le 2\\) on \\(|z|=1\\) and \\(|f|\\le 32\\) on \\(|z|=4\\). Find the largest possible value of \\(|f(2)|\\).",
      "\\(g(z)=f(z)/z^2\\) has modulus at most two on both boundary circles. The maximum modulus theorem on the annulus gives \\(|f(2)|\\le 8\\), attained by \\(f(z)=2z^2\\)."
    ]
  },
  "ca-conway-01.ch06.q08": {
    "source": [
      "\\(f\\)가 \\(|z|>1\\)에서 정칙이고 \\(|z|=1\\)까지 연속이다. \\(|z|=1\\)에서 \\(|f(z)|\\le1\\)이고, 무한대에서 \\(f(z)=O(|z|^2)\\)이다. 가능한 \\(|f(2)|\\)의 최댓값은?",
      "\\(g(w)=w^2f(1/w)\\)는 \\(w=0\\) 근방에서 유계라서 원점까지 정칙으로 연장된다. 단위원에서 \\(|g|\\le1\\)이므로 \\(|g(1/2)|\\le1\\), 즉 \\(|f(2)|\\le4\\)이다. \\(f(z)=z^2\\)에서 달성된다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)",
      "\\(8\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic for \\(|z|>1\\) and continuous up to \\(|z|=1\\). Suppose \\(|f(z)|\\le1\\) on \\(|z|=1\\) and \\(f(z)=O(|z|^2)\\) at infinity. What is the largest possible value of \\(|f(2)|\\)?",
      "The function \\(g(w)=w^2f(1/w)\\) is bounded near zero, so it extends holomorphically there. Its boundary modulus is at most 1, so \\(|g(1/2)|\\le1\\) and hence \\(|f(2)|\\le4\\), attained by \\(f(z)=z^2\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)",
      "\\(8\\)"
    ]
  },
  "ca-conway-01.ch06.q09": {
    "source": [
      "\\(f\\)가 닫힌 환형 영역 \\(1\\le |z|\\le3\\)의 근방에서 영점 없이 정칙이다. \\(|z|=1\\)에서 \\(|f|\\ge2\\), \\(|z|=3\\)에서 \\(|f|\\ge18\\)이고 \\(|f(2)|=8\\)이다. 환형 영역에서 반드시 성립하는 것은?",
      "\\(g(z)=z^2/f(z)\\)는 환형 영역 근방에서 정칙이고 양쪽 경계에서 \\(|g|\\le1/2\\)이다. 내부점 2에서 \\(|g(2)|=1/2\\)이므로 최대절댓값 정리의 등호 조건에 의해 \\(g\\)는 절댓값 \\(1/2\\)인 상수이다. 따라서 \\(f(z)=cz^2\\), \\(|c|=2\\)이다.",
      "\\(f(z)=cz\\), \\(|c|=4\\)",
      "\\(f(z)=cz^3\\), \\(|c|=1\\)",
      "\\(f(z)=cz^2\\), \\(|c|=2\\)",
      "\\(f(z)\\equiv8\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic and zero-free on a neighborhood of the closed annulus \\(1\\le |z|\\le3\\). Suppose \\(|f|\\ge2\\) on \\(|z|=1\\), \\(|f|\\ge18\\) on \\(|z|=3\\), and \\(|f(2)|=8\\). Which statement must hold on the annulus?",
      "\\(g(z)=z^2/f(z)\\) is holomorphic near the annulus and satisfies \\(|g|\\le1/2\\) on both boundary circles. At the interior point 2, \\(|g(2)|=1/2\\), so the equality case of the maximum modulus theorem forces \\(g\\) to be a constant of modulus \\(1/2\\). Hence \\(f(z)=cz^2\\) with \\(|c|=2\\).",
      "\\(f(z)=cz\\), \\(|c|=4\\)",
      "\\(f(z)=cz^3\\), \\(|c|=1\\)",
      "\\(f(z)=cz^2\\), \\(|c|=2\\)",
      "\\(f(z)\\equiv8\\)"
    ]
  },
  "ca-conway-01.ch08.q01": {
    "source": [
      "\\(K=\\{z:|z|\\le 1\\}\\)의 근방에서 정칙인 함수에 대한 설명으로 옳은 것은?",
      "\\(\\mathbb C\\setminus K\\)가 연결이므로 Runge 정리의 다항식 근사 형태를 적용할 수 있다.",
      "\\(K\\) 위에서 다항식으로 균등근사할 수 있다.",
      "반드시 다항식이다.",
      "반드시 상수이다.",
      "\\(K\\) 위에서 다항식으로 균등근사할 수 없다."
    ],
    "en": [
      "Which statement holds for every function holomorphic on a neighborhood of \\(K=\\{z:|z|\\le 1\\}\\)?",
      "Since \\(\\mathbb C\\setminus K\\) is connected, the polynomial approximation form of Runge’s theorem applies.",
      "It can be uniformly approximated on \\(K\\) by polynomials.",
      "It must be a polynomial.",
      "It must be constant.",
      "It cannot be uniformly approximated on \\(K\\) by polynomials."
    ]
  },
  "ca-conway-01.ch08.q02": {
    "source": [
      "\\(K=\\{z:|z|\\le 1\\}\\)에서 \\(1/(2-z)\\)를 \\(p(z)=1/2+z/4+z^2/8\\)로 근사한다. \\(8\\max_{z\\in K}|1/(2-z)-p(z)|\\)를 구하라.",
      "나머지는 \\(z^3/[8(2-z)]\\)이다. \\(|z|\\le 1\\)이면 절댓값은 \\(1/8\\) 이하이며 \\(z=1\\)에서 달성된다."
    ],
    "en": [
      "On \\(K=\\{z:|z|\\le 1\\}\\), approximate \\(1/(2-z)\\) by \\(p(z)=1/2+z/4+z^2/8\\). Find \\(8\\max_{z\\in K}|1/(2-z)-p(z)|\\).",
      "The remainder is \\(z^3/[8(2-z)]\\). For \\(|z|\\le 1\\) its modulus is at most \\(1/8\\), attained at \\(z=1\\)."
    ]
  },
  "ca-conway-01.ch08.q03": {
    "source": [
      "\\(K=\\{z:|z|=1\\}\\) 위에서 \\(f(z)=1/z\\)를 균등근사할 수 있는 함수열은?",
      "\\(1/z\\) 자체가 허용된 유리함수이다. 다항식 또는 원점에 극이 없는 정칙함수로는 원주 적분이 0인 반면 \\(f\\)의 적분은 \\(2\\pi i\\)이므로 균등근사할 수 없다.",
      "다항식",
      "닫힌 단위원판의 근방에서 정칙인 함수",
      "원점에만 유한 극을 허용하는 유리함수",
      "상수함수"
    ],
    "en": [
      "Which class contains a sequence converging uniformly to \\(f(z)=1/z\\) on \\(K=\\{z:|z|=1\\}\\)?",
      "The function \\(1/z\\) itself is an allowed rational function. Polynomial or holomorphic approximants on the disk have zero contour integral, whereas the integral of \\(f\\) is \\(2\\pi i\\).",
      "Polynomials",
      "Functions holomorphic on a neighborhood of the closed unit disk",
      "Rational functions with finite poles allowed only at zero",
      "Constant functions"
    ]
  },
  "ca-conway-01.ch08.q04": {
    "source": [
      "닫힌 단위원판에서 \\(f(z)=e^z(z-1/3)^2(z+1/2)\\)를 균등 오차 \\(1/20\\) 미만으로 근사하는 다항식을 \\(p\\)라 하자. \\(p\\)는 열린 단위원판에 중복도를 포함해 몇 개의 영점을 갖는가?",
      "\\(|z|=1\\)에서 \\(|f(z)|\\ge 2/(9e)>1/20\\)이다. 루셰 정리에 의해 \\(p\\)와 \\(f\\)는 원판에서 같은 수의 영점을 갖고, \\(f\\)의 영점은 중복도를 포함하여 3개다."
    ],
    "en": [
      "Suppose a polynomial \\(p\\) approximates \\(f(z)=e^z(z-1/3)^2(z+1/2)\\) on the closed unit disk with uniform error less than \\(1/20\\). How many zeros does \\(p\\) have in the open unit disk, counted with multiplicity?",
      "On \\(|z|=1\\), \\(|f(z)|\\ge 2/(9e)>1/20\\). By Rouché’s theorem, \\(p\\) and \\(f\\) have the same number of zeros in the disk, and \\(f\\) has three, counted with multiplicity."
    ]
  },
  "ca-conway-01.ch08.q05": {
    "source": [
      "콤팩트 집합 \\(K\\subset\\mathbb C\\)의 근방에 정칙인 함수 \\(f_n\\)이 같은 조건을 만족하는 함수 \\(f\\)로 \\(K\\)에서 균등수렴한다고 하자. 그러면 \\(f_n^\\prime\\)은 \\(K\\)의 내부에 포함된 모든 콤팩트 집합 위에서 \\(f^\\prime\\)로 균등수렴한다.",
      "내부의 콤팩트 부분집합 위에서는 중심을 어디에 잡아도 \\(K\\) 안에 드는 공통 반지름의 원을 택할 수 있다. 코시 미분 공식으로 도함수의 오차를 그 반지름으로 나눈 전체 균등 오차로 제어한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Suppose functions \\(f_n\\) holomorphic near a compact set \\(K\\subset\\mathbb C\\) converge uniformly on \\(K\\) to a function \\(f\\) holomorphic near \\(K\\). Then \\(f_n^\\prime\\) converges uniformly to \\(f^\\prime\\) on every compact subset of the interior of \\(K\\).",
      "Circles about points in any such compact subset can be chosen with a common positive radius and contained in \\(K\\). The Cauchy derivative formula bounds the derivative error by the uniform error divided by this radius.",
      "True",
      "False"
    ]
  },
  "ca-conway-01.ch08.q06": {
    "source": [
      "\\(K=\\{z:|z-2|\\le 1/4\\}\\cup\\{z:|z+2|\\le 1/4\\}\\)이다. 첫 원판 근방에서 \\(f=1\\), 둘째 원판 근방에서 \\(f=-1\\)이다. 임의의 \\(\\varepsilon>0\\)에 대해 가능한 것은?",
      "두 원판의 여집합은 연결이다. Runge 정리로 다항식 \\(p\\)를 택하여 \\(\\max_K|p-f|<\\varepsilon\\)로 만들 수 있다. 비연결 근방에서 정의된 \\(f\\)에 항등정리를 두 원판 사이에 적용할 수 없다.",
      "상수함수로 오차를 \\(\\varepsilon\\) 미만으로 만든다.",
      "다항식으로 오차를 \\(\\varepsilon\\) 미만으로 만든다.",
      "한 다항식이 두 원판에서 정확히 \\(f\\)와 일치한다.",
      "다항식 근사에는 양의 고정 하한이 있다."
    ],
    "en": [
      "Let \\(K=\\{z:|z-2|\\le 1/4\\}\\cup\\{z:|z+2|\\le 1/4\\}\\). Set \\(f=1\\) near the first disk and \\(f=-1\\) near the second. Which is possible for every \\(\\varepsilon>0\\)?",
      "The complement of the two disks is connected. Runge’s theorem gives a polynomial \\(p\\) with \\(\\max_K|p-f|<\\varepsilon\\). The identity theorem cannot be applied across the two components of the neighborhood on which \\(f\\) is defined.",
      "A constant function gives error less than \\(\\varepsilon\\).",
      "A polynomial gives error less than \\(\\varepsilon\\).",
      "A single polynomial agrees exactly with \\(f\\) on both disks.",
      "Polynomial approximation has a fixed positive error lower bound."
    ]
  },
  "ca-conway-01.ch08.q07": {
    "source": [
      "\\(K=\\{z:|z-2|=1/2\\}\\cup\\{z:|z+2|=1/2\\}\\)이다. \\(K\\)의 근방에서 정칙인 모든 함수를 \\(K\\) 위에서 유리함수로 균등근사할 수 있도록 유한 극의 허용 위치를 미리 정한다. 필요한 서로 다른 유한 극 위치의 최소 개수는? 무한대의 극은 허용한다.",
      "두 원주 내부는 서로 다른 유계 여집합 성분이다. 각각 한 점을 허용하면 Runge 정리로 충분하다. 어느 한 내부에 허용점이 없으면 그 내부 중심 \\(a\\)에 대한 \\(1/(z-a)\\)를 해당 원주에서 근사할 수 없다. 원주 적분이 각각 0과 \\(2\\pi i\\)로 다르기 때문이다. 따라서 최소 2개이다."
    ],
    "en": [
      "Let \\(K=\\{z:|z-2|=1/2\\}\\cup\\{z:|z+2|=1/2\\}\\). Choose allowed finite pole locations in advance so that every function holomorphic near \\(K\\) can be uniformly approximated on \\(K\\) by rational functions with poles only at those locations (and possibly infinity). What is the minimum number of distinct finite locations?",
      "The two interiors are distinct bounded components of the complement. One allowed point in each suffices by Runge’s theorem. If either interior has no allowed point, \\(1/(z-a)\\), with \\(a\\) its center, cannot be approximated on its circle: the contour integrals are zero and \\(2\\pi i\\), respectively. Thus two are necessary."
    ]
  },
  "ca-conway-01.ch08.q08": {
    "source": [
      "\\(K=\\{z:|z|\\le 1\\}\\)이고 \\(f\\)는 \\(K\\) 근방에서 정칙이다. 다항식으로 균등근사하면서 \\(p(0)=f(0)\\), \\(p'(0)=f'(0)\\)을 정확히 만족시킬 수 있는가?",
      "\\(g(z)=(f(z)-f(0)-f'(0)z)/z^2\\)의 원점 특이점은 제거 가능하다. Runge 정리로 \\(g\\)를 다항식 \\(q\\)로 균등근사하고 \\(p=f(0)+f'(0)z+z^2q\\)로 놓으면 두 보간 조건이 정확히 성립하며 오차는 \\(\\max_K|g-q|\\) 이하이다.",
      "항상 가능하다.",
      "\\(f(0)=0\\)일 때만 가능하다.",
      "\\(f\\)가 다항식일 때만 가능하다.",
      "두 조건을 동시에 만족시키는 근사는 불가능하다."
    ],
    "en": [
      "Let \\(K=\\{z:|z|\\le 1\\}\\) and let \\(f\\) be holomorphic near \\(K\\). Can polynomial approximants converge uniformly while satisfying \\(p(0)=f(0)\\) and \\(p'(0)=f'(0)\\) exactly?",
      "The singularity of \\(g(z)=(f(z)-f(0)-f'(0)z)/z^2\\) at zero is removable. Approximate \\(g\\) uniformly by polynomials \\(q\\) using Runge’s theorem and set \\(p=f(0)+f'(0)z+z^2q\\). Both interpolation conditions hold exactly, and the error is at most \\(\\max_K|g-q|\\).",
      "Always possible.",
      "Possible only if \\(f(0)=0\\).",
      "Possible only if \\(f\\) is a polynomial.",
      "Approximation satisfying both conditions is impossible."
    ]
  },
  "ca-conway-01.ch08.q09": {
    "source": [
      "\\(K=\\{z:|z|=1\\}\\)에서 \\(f(z)=z^{-2}+z\\)를 다항식으로 근사한다. \\(\\inf_{p\\in\\mathbb C[z]}\\max_K|f-p|\\)는?",
      "\\(h(z)=1+z^3-z^2p(z)\\)는 다항식이고 \\(h(0)=1\\)이다. 원주에서 \\(|h|=|f-p|\\)이므로 최대절댓값 정리에 의해 오차는 1 이상이다. \\(p(z)=z\\)이면 오차가 정확히 1이다.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "Approximate \\(f(z)=z^{-2}+z\\) on \\(K=\\{z:|z|=1\\}\\) by polynomials. What is \\(\\inf_{p\\in\\mathbb C[z]}\\max_K|f-p|\\)?",
      "\\(h(z)=1+z^3-z^2p(z)\\) is a polynomial with \\(h(0)=1\\). On the circle \\(|h|=|f-p|\\), so the maximum modulus theorem gives an error of at least one. The polynomial \\(p(z)=z\\) attains error one.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  }
});
