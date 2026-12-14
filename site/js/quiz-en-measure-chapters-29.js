// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mt29.rudin.ch12.q01": {
    "source": [
      "\\(f(z)=z^2+2\\)의 닫힌 단위원판에서 최대 절댓값은?",
      "삼각부등식으로 3 이하이고 \\(z=1\\)에서 달성한다.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the maximum modulus of \\(f(z)=z^2+2\\) on the closed unit disk?",
      "The triangle inequality gives 3, attained at \\(z=1\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ]
  },
  "mt29.rudin.ch12.q02": {
    "source": [
      "단위원판에서 정칙인 \\(f\\)가 \\(f(0)=0\\), \\(|f|\\le 1\\)을 만족한다. \\(|f(1/2)|\\)의 최적 상계는?",
      "슈바르츠 보조정리로 \\(1/2\\) 이하이며 항등함수가 달성한다.",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(3/4\\)",
      "\\(1\\)"
    ],
    "en": [
      "If \\(f\\) is holomorphic on the unit disk, \\(f(0)=0\\), and \\(|f|\\le 1\\), what is the sharp upper bound for \\(|f(1/2)|\\)?",
      "Schwarz’s lemma gives \\(1/2\\), attained by the identity.",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(3/4\\)",
      "\\(1\\)"
    ]
  },
  "mt29.rudin.ch12.q03": {
    "source": [
      "평면 전체에서 정칙인 비상수 함수이면서 실수축의 모든 점에서 절댓값이 \\(1\\)인 것은?",
      "실수 \\(x\\)에 대해 \\(|e^{ix}|=1\\)이지만 \\(|e^{i(x+iy)}|=e^{-y}\\)이다. 직선 위에서 절댓값이 일정하다는 조건은 내부에서 최댓값을 달성한다는 조건과 다르다.",
      "\\(e^z\\)",
      "\\(z\\)",
      "\\(1\\)",
      "\\(e^{iz}\\)"
    ],
    "en": [
      "Which function is nonconstant and holomorphic on the plane, yet has modulus \\(1\\) at every point of the real axis?",
      "For real \\(x\\), \\(|e^{ix}|=1\\), but \\(|e^{i(x+iy)}|=e^{-y}\\). Constancy of modulus along a line is not an interior maximum condition.",
      "\\(e^z\\)",
      "\\(z\\)",
      "\\(1\\)",
      "\\(e^{iz}\\)"
    ]
  },
  "mt29.rudin.ch12.q04": {
    "source": [
      "\\(\\log\\max_{|z|\\le1}|e^{z^2-2z}|\\)를 구하라. 답은 정수로 입력하라.",
      "최대절댓값 원리에 의해 단위원만 보면 된다. \\(z=e^{i\\theta}\\)에서 \\(c=\\cos\\theta\\)로 두면 절댓값의 로그는 \\(\\cos(2\\theta)-2\\cos\\theta=2c^2-2c-1\\)이다. 볼록 이차함수이므로 \\([-1,1]\\)의 끝점에서 최댓값을 가지며, 큰 값은 \\(c=-1\\)에서의 \\(3\\)이다."
    ],
    "en": [
      "Find \\(\\log\\max_{|z|\\le1}|e^{z^2-2z}|\\). Enter an integer.",
      "The maximum modulus principle reduces the problem to the circle. For \\(z=e^{i\\theta}\\) put \\(c=\\cos\\theta\\). The log modulus there is \\(\\cos(2\\theta)-2\\cos\\theta=2c^2-2c-1\\). This convex quadratic reaches its maximum on \\([-1,1]\\) at an endpoint; the larger value is \\(3\\) at \\(c=-1\\)."
    ]
  },
  "mt29.rudin.ch12.q05": {
    "source": [
      "연결 열린집합에서 정칙인 비상수 함수의 절댓값은 내부 국소 최댓값을 가질 수 없다.",
      "강한 최대절댓값 원리이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The modulus of a nonconstant holomorphic function on a connected open set cannot have an interior local maximum.",
      "This is the strong maximum modulus principle.",
      "True",
      "False"
    ]
  },
  "mt29.rudin.ch12.q06": {
    "source": [
      "단위원판의 정칙 자기 사상 \\(f\\)가 \\(f(0)=1/2\\), \\(f(1/2)=0\\)을 만족한다. 가능한 함수는?",
      "\\(g=(1/2-f)/(1-f/2)\\)는 원점을 고정하고 \\(g(1/2)=1/2\\)이다. 슈바르츠 등호 조건으로 \\(g(z)=z\\)이다. \\(f\\)에 대해 풀면 보기의 원판 자기동형을 얻으며, 이 사상은 실제로 주어진 조건을 만족한다.",
      "\\((1/2-z)/(1-z/2)\\)",
      "\\(1/2-z\\)",
      "\\((1/2-z)/(1+z/2)\\)",
      "\\(1/2-2z^2\\)"
    ],
    "en": [
      "Which holomorphic self-map \\(f\\) of the unit disk satisfies \\(f(0)=1/2\\) and \\(f(1/2)=0\\)?",
      "The map \\(g=(1/2-f)/(1-f/2)\\) fixes zero and satisfies \\(g(1/2)=1/2\\). Equality in Schwarz’s lemma gives \\(g(z)=z\\). Solving for \\(f\\) gives the listed disk automorphism, so it does satisfy the hypotheses.",
      "\\((1/2-z)/(1-z/2)\\)",
      "\\(1/2-z\\)",
      "\\((1/2-z)/(1+z/2)\\)",
      "\\(1/2-2z^2\\)"
    ]
  },
  "mt29.rudin.ch12.q07": {
    "source": [
      "\\(1<|z|<4\\)에서 정칙이고 폐포에서 연속인 \\(f\\)가 \\(|z|=1\\), \\(|z|=4\\)에서 각각 \\(|f|\\le 2,32\\)를 만족한다. \\(|z|=2\\)에서의 최적 상계는?",
      "\\(f/z^2\\)는 양쪽 경계에서 2 이하이므로 내부에서도 그렇다. \\(f=2z^2\\)가 달성한다.",
      "\\(4\\)",
      "\\(6\\)",
      "\\(8\\)",
      "\\(16\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic on \\(1<|z|<4\\), continuous on its closure, and bounded in modulus by 2 and 32 on \\(|z|=1\\) and \\(|z|=4\\), respectively. What is the sharp bound on \\(|z|=2\\)?",
      "The modulus of \\(f/z^2\\) is at most 2 on both boundaries and hence throughout. Equality is attained by \\(f=2z^2\\).",
      "\\(4\\)",
      "\\(6\\)",
      "\\(8\\)",
      "\\(16\\)"
    ]
  },
  "mt29.rudin.ch12.q08": {
    "source": [
      "단위원판에서 영점이 없는 정칙함수 \\(f\\)가 \\(f(0)=1\\), \\(|f|\\le e^2\\)를 만족한다. 이러한 함수들의 \\(|f(1/2)|\\)의 하한을 \\(m\\)이라 할 때 \\(-\\log m\\)을 구하라. 답은 정수로 입력하라.",
      "음이 아닌 조화함수 \\(u=2-\\log|f|\\)는 \\(u(0)=2\\)를 만족한다. 하르나크 부등식으로 \\(u(1/2)\\le6\\)이므로 \\(|f(1/2)|\\ge e^{-4}\\)이다. 분수 \\((1+z)/(1-z)\\)의 실수부가 원판에서 양수이므로 \\(f(z)=\\exp(2-2(1+z)/(1-z))\\)는 조건을 만족하고 \\(e^{-4}\\)를 달성한다. 따라서 \\(-\\log m=4\\)이다."
    ],
    "en": [
      "Let \\(m\\) be the infimum of \\(|f(1/2)|\\) among zero-free holomorphic functions on the unit disk satisfying \\(f(0)=1\\) and \\(|f|\\le e^2\\). Find \\(-\\log m\\). Enter an integer.",
      "The nonnegative harmonic function \\(u=2-\\log|f|\\) satisfies \\(u(0)=2\\). Harnack gives \\(u(1/2)\\le6\\), hence \\(|f(1/2)|\\ge e^{-4}\\). The zero-free function \\(f(z)=\\exp(2-2(1+z)/(1-z))\\) satisfies the hypotheses and attains \\(e^{-4}\\), since the fraction has positive real part in the disk. Thus \\(-\\log m=4\\)."
    ]
  },
  "mt29.rudin.ch12.q09": {
    "source": [
      "\\(f\\)는 우반평면에서 정칙이고 그 폐포에서 연속이다. 모든 실수 \\(y\\)에 대해 \\(|f(iy)|\\le5\\)이고, 어떤 상수 \\(C>0\\)에 대해 우반평면에서 \\(|f(z)|\\le C(1+|z|)\\)라 하자. \\(|f(1)|\\)의 가능한 최댓값은? 답은 정수로 입력하라.",
      "\\(\\varepsilon>0\\)에 대해 \\(f(z)/(1+\\varepsilon z)^2\\)의 허수축 위 절댓값은 \\(5\\) 이하이다. 반지름 \\(R\\)인 오른쪽 반원에서는 \\(C(1+R)/(1+\\varepsilon^2R^2)\\) 이하이며 이 상계는 영으로 간다. 큰 반원판에 최대절댓값 원리를 적용한 뒤 \\(\\varepsilon\\downarrow0\\)으로 보내면 \\(|f(1)|\\le5\\)이다. 상수함수 \\(5\\)가 달성한다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic on the right half-plane and continuous on its closure. Suppose \\(|f(iy)|\\le5\\) for all real \\(y\\), and \\(|f(z)|\\le C(1+|z|)\\) there for some constant \\(C>0\\). What is the largest possible value of \\(|f(1)|\\)? Enter an integer.",
      "For \\(\\varepsilon>0\\), the function \\(f(z)/(1+\\varepsilon z)^2\\) has boundary modulus at most \\(5\\) on the imaginary axis. On the right semicircle of radius \\(R\\), its modulus is at most \\(C(1+R)/(1+\\varepsilon^2R^2)\\), which tends to zero. Apply the maximum modulus principle on large half-disks and then let \\(\\varepsilon\\downarrow0\\). This gives \\(|f(1)|\\le5\\), attained by the constant \\(5\\)."
    ]
  },
  "mt29.rudin.ch13.q01": {
    "source": [
      "\\(K=\\{z:|z|\\le1\\}\\)에서 \\(1/(2-z)\\)를 균등 근사하는 다항식열은?",
      "기하급수 전개이며 비율의 절댓값은 최대 \\(1/2\\)이다.",
      "\\(\\sum_{k=0}^n z^k/2^{k+1}\\)",
      "\\(\\sum_{k=0}^n z^k/2^k\\)",
      "\\(\\sum_{k=0}^n (-z)^k/2^{k+1}\\)",
      "\\(\\sum_{k=0}^n z^k\\)"
    ],
    "en": [
      "Which polynomial sequence uniformly approximates \\(1/(2-z)\\) on \\(K=\\{z:|z|\\le1\\}\\)?",
      "This is the geometric expansion, with ratio of modulus at most \\(1/2\\).",
      "\\(\\sum_{k=0}^n z^k/2^{k+1}\\)",
      "\\(\\sum_{k=0}^n z^k/2^k\\)",
      "\\(\\sum_{k=0}^n (-z)^k/2^{k+1}\\)",
      "\\(\\sum_{k=0}^n z^k\\)"
    ]
  },
  "mt29.rudin.ch13.q02": {
    "source": [
      "\\(K=\\{z:1\\le |z|\\le2\\}\\)에서 모든 근방 정칙함수의 Runge 근사에 충분한 유한 극점 집합은? 무한대 극점은 다항식 부분으로 허용한다.",
      "여집합의 유일한 유계 연결성분인 \\(|z|<1\\)에 극점 하나가 필요하며 0이면 충분하다.",
      "\\(\\{3\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{4,5\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "Which finite pole set suffices for Runge approximation of every function holomorphic near \\(K=\\{z:1\\le |z|\\le2\\}\\)? Allow a pole at infinity through the polynomial part.",
      "The only bounded complementary component is \\(|z|<1\\); one pole there suffices, and zero is such a pole.",
      "\\(\\{3\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{4,5\\}\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "mt29.rudin.ch13.q03": {
    "source": [
      "단위원 위에서 \\(1/z\\)를 다항식으로 균등 근사할 수 없는 이유는?",
      "다항식의 원주 적분은 0이지만 \\(1/z\\)의 적분은 \\(2\\pi i\\)이며 균등수렴은 적분과 교환된다.",
      "다항식은 모두 유계이다.",
      "단위원은 콤팩트하지 않다.",
      "원주 적분이 일치할 수 없다.",
      "유리함수는 연속이 아니다."
    ],
    "en": [
      "Why can \\(1/z\\) not be uniformly approximated by polynomials on the unit circle?",
      "Polynomial contour integrals vanish, whereas the integral of \\(1/z\\) is \\(2\\pi i\\); uniform convergence preserves the integral.",
      "All polynomials are bounded.",
      "The unit circle is not compact.",
      "The contour integrals cannot agree.",
      "Rational functions are not continuous."
    ]
  },
  "mt29.rudin.ch13.q04": {
    "source": [
      "서로소인 세 닫힌 원판의 합집합을 \\(K\\)라 하자. 모든 근방 정칙함수를 Runge 근사하기 위해 필요한 유한 극점 위치의 최소 개수는? 다항식은 허용한다. 답은 정수로 입력하라.",
      "여집합이 연결되어 유계 연결성분이 없다. 따라서 다항식만으로 충분하다."
    ],
    "en": [
      "Let \\(K\\) be the union of three pairwise disjoint closed disks. What is the minimum number of finite pole locations needed for Runge approximation of every function holomorphic near \\(K\\)? Polynomials are allowed. Enter an integer.",
      "The complement is connected and has no bounded component. Polynomials alone suffice."
    ]
  },
  "mt29.rudin.ch13.q05": {
    "source": [
      "콤팩트 집합의 근방에서 정칙인 함수는 그 집합에 극점이 없는 유리함수로 균등 근사할 수 있다.",
      "Runge 정리이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A function holomorphic on a neighborhood of a compact set can be uniformly approximated there by rational functions with no poles on the set.",
      "This is Runge’s theorem.",
      "True",
      "False"
    ]
  },
  "mt29.rudin.ch13.q06": {
    "source": [
      "\\(K=\\{|z|=1\\}\\), \\(f(z)=1/z^2\\)라 하자. 다항식 부분의 차수에 제한을 두지 않을 때 \\(K\\) 위에서 \\(f\\)를 유리함수로 균등 근사하기에 충분한 유한 극점 집합은?",
      "\\(f\\)의 원주 적분은 영이지만, 양의 방향으로 \\(\\int_K zf(z)\\,dz=2\\pi i\\)이다. 모든 극점이 원판 밖에 있는 근사함수의 가중 적분은 영이므로 균등수렴이 불가능하다. 허용점 \\(1/2\\)은 원 안에 있으므로 Runge 정리로 충분하다.",
      "\\(\\{2\\}\\)",
      "\\(\\{-2,3\\}\\)",
      "\\(\\varnothing\\)",
      "\\(\\{1/2\\}\\)"
    ],
    "en": [
      "Let \\(K=\\{|z|=1\\}\\) and \\(f(z)=1/z^2\\). Which finite pole set suffices to approximate \\(f\\) uniformly on \\(K\\) by rational functions, allowing an unrestricted polynomial part?",
      "The unweighted contour integral of \\(f\\) vanishes, but \\(\\int_K zf(z)\\,dz=2\\pi i\\) for positive orientation. Approximants with all poles outside the disk would give a zero weighted integral, contradicting uniform convergence. The allowed point \\(1/2\\) lies inside the circle, so Runge’s theorem gives sufficiency.",
      "\\(\\{2\\}\\)",
      "\\(\\{-2,3\\}\\)",
      "\\(\\varnothing\\)",
      "\\(\\{1/2\\}\\)"
    ]
  },
  "mt29.rudin.ch13.q07": {
    "source": [
      "\\(K=\\{|z|=1\\}\\)에서 \\(f(z)=z^{-2}+z\\)를 근사하는 다항식의 최소 균등 오차는?",
      "오차에 \\(z^2\\)를 곱하면 원점에서 값이 1인 다항식이 된다. 최대절댓값 원리로 오차는 1 이상이고 \\(p=z\\)가 달성한다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "en": [
      "What is the minimum uniform error of polynomial approximation to \\(f(z)=z^{-2}+z\\) on \\(K=\\{|z|=1\\}\\)?",
      "Multiplying the error by \\(z^2\\) gives a polynomial with value 1 at zero. The maximum modulus principle gives a lower bound of 1, attained by \\(p=z\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ]
  },
  "mt29.rudin.ch13.q08": {
    "source": [
      "단위원 위의 \\(f(z)=3z^{-1}+4z\\)를 원 위에 극점이 없는 짝유리함수 \\(r\\)로 근사할 때 최소 균등 오차는? 답은 정수로 입력하라.",
      "단위원의 각 점 \\(z\\)에서 \\(r(z)=r(-z)\\), \\(f(-z)=-f(z)\\)이다. 두 오차의 차는 \\(2f(z)\\)이므로 적어도 한 오차의 절댓값은 \\(|f(z)|\\) 이상이다. \\(|f(1)|=7\\)에서 하계 \\(7\\)을 얻고, \\(r=0\\)은 삼각부등식에 의해 이 하계를 달성한다."
    ],
    "en": [
      "On the unit circle, approximate \\(f(z)=3z^{-1}+4z\\) by even rational functions \\(r\\) with no poles on the circle. What is the minimum uniform error? Enter an integer.",
      "For every \\(z\\) on the circle, \\(r(z)=r(-z)\\) and \\(f(-z)=-f(z)\\). The two errors differ by \\(2f(z)\\), so at least one has modulus at least \\(|f(z)|\\). Since \\(|f(1)|=7\\), the error is at least \\(7\\). Choosing \\(r=0\\) attains that bound by the triangle inequality."
    ]
  },
  "mt29.rudin.ch13.q09": {
    "source": [
      "\\(K=\\{1\\le |z|\\le 2\\}\\)에서 \\(f(z)=1/(z-1/2)\\)를 \\(\\sum_{j=1}^N a_j z^{-j}\\)로 근사한다. 로랑 급수 절단 \\(a_j=2^{1-j}\\)을 사용할 때 균등 오차가 \\(1/16\\) 미만이 되는 최소 양의 정수 \\(N\\)은?",
      "꼬리의 절댓값은 \\(2^{1-N}\\) 이하이고 \\(z=1\\)에서 달성된다. 따라서 \\(N>5\\)이다."
    ],
    "en": [
      "On \\(K=\\{1\\le |z|\\le 2\\}\\), approximate \\(f(z)=1/(z-1/2)\\) by \\(\\sum_{j=1}^N a_j z^{-j}\\). Using the Laurent truncation \\(a_j=2^{1-j}\\), find the least positive integer \\(N\\) giving uniform error strictly below \\(1/16\\).",
      "The tail is bounded by \\(2^{1-N}\\), with equality at \\(z=1\\). Thus \\(N>5\\)."
    ]
  }
});
