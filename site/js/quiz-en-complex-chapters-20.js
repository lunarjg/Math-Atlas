// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx20.gamelin.ch13.q01": {
    "source": [
      "\\(K=\\{z:1\\le |z|\\le2\\}\\)에서 모든 근방 정칙함수를 균등하게 근사할 수 있는 유리함수의 허용 극점 집합은?",
      "Runge 정리에 따라 여집합의 두 성분에 각각 극점 하나를 허용하면 된다.",
      "\\(\\{\\infty\\}\\)",
      "\\(\\{0,\\infty\\}\\)",
      "\\(\\{3,\\infty\\}\\)",
      "\\(\\{1,2\\}\\)"
    ],
    "en": [
      "Which allowed pole set permits uniform rational approximation on \\(K=\\{z:1\\le |z|\\le2\\}\\) of every function holomorphic near K?",
      "Runge’s theorem applies when one pole is allowed in each complementary component.",
      "\\(\\{\\infty\\}\\)",
      "\\(\\{0,\\infty\\}\\)",
      "\\(\\{3,\\infty\\}\\)",
      "\\(\\{1,2\\}\\)"
    ]
  },
  "cx20.gamelin.ch13.q02": {
    "source": [
      "\\(K=[-2,-1]\\cup[1,2]\\)에서 왼쪽 구간에는 0, 오른쪽에는 1인 함수를 다항식으로 균등근사할 수 있는 이유는?",
      "여집합이 연결이고 함수는 서로 분리된 근방에서 정칙이다. Runge 정리가 적용된다.",
      "K가 연결이다",
      "함수가 전해석적이다",
      "여집합이 연결이고 근방에서 정칙이다",
      "K가 원판이다"
    ],
    "en": [
      "Why can the function equal to 0 on the left interval and 1 on the right interval of \\(K=[-2,-1]\\cup[1,2]\\) be uniformly approximated by polynomials?",
      "The complement is connected and the function is holomorphic on disjoint neighborhoods. Runge’s theorem applies.",
      "K is connected",
      "The function is entire",
      "The complement is connected and the function is holomorphic near K",
      "K is a disk"
    ]
  },
  "cx20.gamelin.ch13.q03": {
    "source": [
      "\\(|z|\\le1\\)에서 \\(1/(1-z/2)\\)의 원점에서의 3차 Taylor 다항식의 최대 절대 오차에 8을 곱한 값은? 답은 정수로 입력하라.",
      "나머지는 \\((z/2)^4/(1-z/2)\\)이다. 분자의 절댓값은 \\(1/16\\) 이하이고 분모의 절댓값은 \\(1/2\\) 이상이며 \\(z=1\\)에서 두 경계값에 동시에 도달하므로 최대 오차는 \\(1/8\\)이다."
    ],
    "en": [
      "On \\(|z|\\le1\\), what is eight times the maximum absolute error of the degree-3 Taylor polynomial about zero for \\(1/(1-z/2)\\)? Enter an integer.",
      "The remainder is \\((z/2)^4/(1-z/2)\\). The numerator has modulus at most \\(1/16\\) and the denominator has modulus at least \\(1/2\\), with both bounds attained at \\(z=1\\), so the maximum error is \\(1/8\\)."
    ]
  },
  "cx20.gamelin.ch13.q04": {
    "source": [
      "단위원 위의 \\(\\bar z\\)는 다항식의 균등극한이다.",
      "거짓. 양의 방향 원주 적분은 다항식에서 0이지만 \\(\\bar z=1/z\\)에서는 \\(2\\pi i\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On the unit circle, \\(\\bar z\\) is a uniform limit of polynomials.",
      "False. The positively oriented circle integral vanishes for polynomials but equals \\(2\\pi i\\) for \\(\\bar z=1/z\\).",
      "True",
      "False"
    ]
  },
  "cx20.gamelin.ch13.q05": {
    "source": [
      "닫힌 단위원판에서 \\(|z|\\)를 다항식으로 균등근사할 수 없는 이유는?",
      "균등극한은 내부에서 정칙이어야 하지만 절댓값 함수는 정칙이 아니다.",
      "내부 정칙성 실패",
      "여집합 비연결",
      "경계 불연속",
      "함수 비유계"
    ],
    "en": [
      "Why is uniform polynomial approximation of \\(|z|\\) on the closed unit disk impossible?",
      "The uniform limit must be holomorphic in the interior, whereas the modulus function is not.",
      "Failure of interior holomorphicity",
      "Disconnected complement",
      "Boundary discontinuity",
      "Unboundedness"
    ]
  },
  "cx20.gamelin.ch13.q06": {
    "source": [
      "\\(K=\\{|z|\\le1\\}\\cup\\{|z-4|\\le1\\}\\)에서 첫 원판에는 \\(z\\), 둘째에는 \\(0\\)인 함수에 대한 설명 중 옳은 것은?",
      "Runge 정리로 균등근사가 가능하다. 그러나 항등정리에 의해 두 원판에서 동시에 정확히 일치하는 다항식은 없다.",
      "정확히 일치하는 상수 다항식이 있다",
      "근사도 불가능하다",
      "정확히 일치하는 일차 다항식이 있다",
      "균등근사는 가능하지만 정확한 일치는 불가능하다"
    ],
    "en": [
      "For the function equal to \\(z\\) on the first disk and \\(0\\) on the second disk of \\(K=\\{|z|\\le1\\}\\cup\\{|z-4|\\le1\\}\\), which statement is correct?",
      "Runge gives uniform approximation, but the identity theorem excludes a polynomial agreeing exactly on both disks.",
      "A constant polynomial agrees exactly",
      "Even approximation is impossible",
      "A linear polynomial agrees exactly",
      "Uniform approximation is possible but exact agreement is impossible"
    ]
  },
  "cx20.gamelin.ch13.q07": {
    "source": [
      "\\(|z|=2\\)에서 \\(f(z)=12/z+z^2\\)를 모든 다항식으로 근사할 때 최대절대오차의 최솟값은? 답은 정수로 입력하라.",
      "\\(f-p\\)를 반지름 2인 원에서 양의 방향으로 적분하면 절댓값이 \\(24\\pi\\)이므로 \\(24\\pi\\le4\\pi\\|f-p\\|_\\infty\\)이다. \\(p=z^2\\)에서 하한 6을 달성한다."
    ],
    "en": [
      "What is the minimum uniform error over all polynomials when approximating \\(f(z)=12/z+z^2\\) on \\(|z|=2\\)? Enter an integer.",
      "Integrating \\(f-p\\) around the positively oriented circle of radius 2 gives modulus \\(24\\pi\\), so \\(24\\pi\\le4\\pi\\|f-p\\|_\\infty\\). The polynomial \\(p=z^2\\) attains the lower bound 6."
    ]
  },
  "cx20.gamelin.ch13.q08": {
    "source": [
      "\\(|z|\\le1\\)에서 \\(z^5+2z^2\\)를 차수 4 이하 다항식으로 근사할 때 최소 최대절대오차에 10을 곱한 값은? 답은 정수로 입력하라.",
      "오차의 5차 계수는 1이므로 Cauchy 계수 부등식으로 최대오차는 1 이상이다. \\(p=2z^2\\)가 달성한다."
    ],
    "en": [
      "On \\(|z|\\le1\\), what is ten times the least uniform error in approximating \\(z^5+2z^2\\) by polynomials of degree at most 4? Enter an integer.",
      "The fifth coefficient of the error is 1, so Cauchy’s coefficient estimate gives a lower bound of 1, attained by \\(p=2z^2\\)."
    ]
  },
  "cx20.gamelin.ch13.q09": {
    "source": [
      "\\(K=\\{|z|=1\\}\\cup\\{|z|=3\\}\\)에서 모든 근방 정칙함수에 대한 Runge 근사를 보장하는 최소 극점 집합은?",
      "Runge 정리는 내부 원판, 중간 원환, 외부에 각각 한 극점을 허용하면 적용된다. 내부 또는 중간 성분을 빼면 각각 안쪽 원주 적분 또는 바깥쪽과 안쪽 원주 적분의 차가 모든 근사함수에서 0이지만, 빠진 성분에 단순극을 둔 함수에서는 0이 아니다. 외부를 빼면 근사함수는 무한대에서 정칙이므로 바깥쪽 원에서 근사함수를 \\(z^2\\)로 나눈 함수의 적분이 0이지만, 목표 함수 \\(f(z)=z\\)에서는 \\(2\\pi i\\)이다.",
      "\\(\\{0,\\infty\\}\\)",
      "\\(\\{0,2,\\infty\\}\\)",
      "\\(\\{0,1/2,\\infty\\}\\)",
      "\\(\\{2,4,\\infty\\}\\)"
    ],
    "en": [
      "Which minimal allowed pole set guarantees Runge approximation of every function holomorphic near \\(K=\\{|z|=1\\}\\cup\\{|z|=3\\}\\)?",
      "Runge applies with a pole allowed in each of the inner disk, middle annulus, and exterior. Omitting the inner or middle component forces the inner-circle integral or the outer-minus-inner integral, respectively, to vanish for every approximant, but not for a target with a simple pole in that component. Omitting the exterior makes each approximant holomorphic at infinity, so its integral after division by \\(z^2\\) around the outer circle is zero, whereas for the target \\(f(z)=z\\) this integral is \\(2\\pi i\\).",
      "\\(\\{0,\\infty\\}\\)",
      "\\(\\{0,2,\\infty\\}\\)",
      "\\(\\{0,1/2,\\infty\\}\\)",
      "\\(\\{2,4,\\infty\\}\\)"
    ]
  },
  "cx20.gamelin.ch15.q01": {
    "source": [
      "원환 \\(1<|z|<4\\)에서 안쪽 경계값 0, 바깥쪽 경계값 2인 연속 경계 Dirichlet 해는?",
      "로그 반지름은 원환에서 조화이고 주어진 경계값을 만족한다. 최대원리로 유일하다.",
      "\\(|z|-1\\)",
      "\\(|z|/2\\)",
      "\\(\\log|z|/\\log2\\)",
      "\\(2\\log|z|\\)"
    ],
    "en": [
      "Which harmonic function solves the continuous Dirichlet problem on \\(1<|z|<4\\) with inner value 0 and outer value 2?",
      "The logarithm of the radius is harmonic on the annulus and meets the boundary data. The maximum principle gives uniqueness.",
      "\\(|z|-1\\)",
      "\\(|z|/2\\)",
      "\\(\\log|z|/\\log2\\)",
      "\\(2\\log|z|\\)"
    ]
  },
  "cx20.gamelin.ch15.q02": {
    "source": [
      "직사각형 \\(0<x<2,0<y<3\\)의 경계값이 \\(g(x,y)=xy+2x\\)일 때 연속 Dirichlet 해의 \\((1,2)\\)에서의 값은? 답은 정수로 입력하라.",
      "주어진 다항식 자체가 조화이며 경계값을 만족한다. 유일성으로 해는 이 다항식이고 값은 4이다."
    ],
    "en": [
      "On the rectangle \\(0<x<2,0<y<3\\), the boundary data are \\(g(x,y)=xy+2x\\). What is the continuous Dirichlet solution at \\((1,2)\\)? Enter an integer.",
      "The given polynomial is harmonic and satisfies the boundary data. Uniqueness identifies it as the solution, with value 4."
    ]
  },
  "cx20.gamelin.ch15.q03": {
    "source": [
      "유계 영역의 폐포에서 연속인 두 실수값 조화함수 \\(u,v\\)가 경계에서 \\(|u-v|\\le3\\)을 만족한다. 내부에서 \\(|u-v|\\)에 대해 보장되는 최선의 보편 상한은?",
      "차와 그 음수에 최대원리를 적용한다. 상수 차 3이 상한을 달성한다.",
      "0",
      "3",
      "6",
      "상한 없음"
    ],
    "en": [
      "Two real-valued harmonic functions \\(u,v\\), continuous on the closure of a bounded domain, satisfy \\(|u-v|\\le3\\) on the boundary. What is the sharp universal interior bound on \\(|u-v|\\)?",
      "Apply the maximum principle to the difference and its negative. A constant difference of 3 attains the bound.",
      "0",
      "3",
      "6",
      "No bound"
    ]
  },
  "cx20.gamelin.ch15.q04": {
    "source": [
      "뚫린 원판 \\(0<|z|<1\\)에서 원주에는 0, 원점에는 1인 연속 경계자료를 갖는 폐포 연속 조화해가 존재한다.",
      "거짓. 폐포 연속이면 원점 근방에서 유계이므로 제거가능 특이점 정리로 원판 전체에 조화 확장된다. 최대원리로 0이어야 한다.",
      "참",
      "거짓"
    ],
    "en": [
      "There is a harmonic solution continuous on the closure of \\(0<|z|<1\\) with boundary data 0 on the circle and 1 at the origin.",
      "False. Continuity on the closure implies boundedness near the origin, so the removable singularity theorem extends the solution harmonically to the disk. The maximum principle forces zero.",
      "True",
      "False"
    ]
  },
  "cx20.gamelin.ch15.q05": {
    "source": [
      "단위원판 경계에서 \\(g(e^{it})=2+\\cos(3t)\\)일 때 해의 중심값은?",
      "평균값 성질로 경계 평균인 2이다.",
      "2",
      "0",
      "1",
      "3"
    ],
    "en": [
      "For boundary data \\(g(e^{it})=2+\\cos(3t)\\) on the unit disk, what is the solution at the center?",
      "By the mean value property, the value is the boundary average, 2.",
      "2",
      "0",
      "1",
      "3"
    ]
  },
  "cx20.gamelin.ch15.q06": {
    "source": [
      "상반평면에서 실축 경계값 0인 폐포 연속 조화함수에 대한 옳은 설명은?",
      "\\(u(x,y)=y\\)와 0은 서로 다른 해이다. 유계 영역의 최대원리를 무한대 조건 없이 적용할 수 없다.",
      "항상 유일하다",
      "해가 없다",
      "성장 조건 없이는 유일하지 않다",
      "모든 해가 상수이다"
    ],
    "en": [
      "Which statement about harmonic functions on the upper half-plane, continuous up to the real axis with zero boundary data, is correct?",
      "The functions \\(u(x,y)=y\\) and zero are distinct solutions. The bounded-domain maximum principle cannot be applied without control at infinity.",
      "Always unique",
      "No solution exists",
      "Uniqueness fails without growth conditions",
      "Every solution is constant"
    ]
  },
  "cx20.gamelin.ch15.q07": {
    "source": [
      "원환 \\(1<|z|<8\\)에서 안쪽 경계값은 \\(10\\cos t\\), 바깥쪽 경계값은 \\(17\\cos t\\)이다. 폐포에서 연속인 조화해 \\(u\\)에 대해 \\(3u(3)\\)을 구하시오. 답은 정수로 입력하라.",
      "조화함수 \\(u(re^{it})=(ar+b/r)\\cos t\\)로 두면 두 경계조건은 \\(a+b=10,\\ 8a+b/8=17\\)이므로 \\(a=2,b=8\\)이다. 최대원리로 이 해는 유일하며 \\(3u(3)=3(6+8/3)=26\\)이다."
    ],
    "en": [
      "On \\(1<|z|<8\\), the boundary values are \\(10\\cos t\\) on the inner circle and \\(17\\cos t\\) on the outer circle. Find \\(3u(3)\\) for the harmonic solution \\(u\\) continuous on the closure. Enter an integer.",
      "The harmonic candidate \\(u(re^{it})=(ar+b/r)\\cos t\\) meets both boundaries when \\(a+b=10,\\ 8a+b/8=17\\), hence \\(a=2,b=8\\). The maximum principle gives uniqueness, and \\(3u(3)=3(6+8/3)=26\\)."
    ]
  },
  "cx20.gamelin.ch15.q08": {
    "source": [
      "단위원판의 연속 경계자료 \\(g(e^{it})=a\\cos t+ b\\cos(2t)\\)에 대한 해 u가 \\(u(1/2)=5\\), \\(u(-1/2)=1\\)을 만족한다. b는? (a,b는 실수이다.) 답은 정수로 입력하라.",
      "유일성으로 \\(u(z)=\\operatorname{Re}(az+bz^2)\\)이다. 두 관측식을 더하면 \\(b/2=6\\)이므로 \\(b=12\\)이다."
    ],
    "en": [
      "The continuous Dirichlet solution u on the unit disk for \\(g(e^{it})=a\\cos t+b\\cos(2t)\\) satisfies \\(u(1/2)=5\\) and \\(u(-1/2)=1\\). Find b. (a and b are real.) Enter an integer.",
      "By uniqueness, \\(u(z)=\\operatorname{Re}(az+bz^2)\\). Adding the two observations yields \\(b/2=6\\), so \\(b=12\\)."
    ]
  },
  "cx20.gamelin.ch15.q09": {
    "source": [
      "원환 \\(1<|z|<2\\)의 안쪽 경계값 0, 바깥쪽 경계값 1인 해 u에 대해 옳은 것은?",
      "유일성으로 \\(u=\\log|z|/\\log2\\)이다. 조화켤레의 미분은 원주를 따라 적분하면 \\(2\\pi/\\log2\\)이므로 전역 단일값 조화켤레는 없다.",
      "해가 존재하지 않는다",
      "해는 상수이다",
      "전역 단일값 조화켤레가 존재한다",
      "해는 유일하지만 전역 단일값 조화켤레는 없다"
    ],
    "en": [
      "For the continuous Dirichlet solution u on \\(1<|z|<2\\) with inner value 0 and outer value 1, which statement holds?",
      "Uniqueness gives \\(u=\\log|z|/\\log2\\). The conjugate differential has period \\(2\\pi/\\log2\\) around a circle, so no global single-valued harmonic conjugate exists.",
      "No solution exists",
      "The solution is constant",
      "A global single-valued harmonic conjugate exists",
      "The solution is unique but has no global single-valued harmonic conjugate"
    ]
  }
});
