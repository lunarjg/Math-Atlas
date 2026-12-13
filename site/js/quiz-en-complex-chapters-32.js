// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx32.marshall.ch03.q01": {
    "source": [
      "닫힌 단위원판에서 \\(|2+z|\\)의 최댓값은?",
      "삼각부등식으로 3 이하이며 \\(z=1\\)에서 달성한다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "What is the maximum of \\(|2+z|\\) on the closed unit disk?",
      "The triangle inequality gives 3, attained at \\(z=1\\).",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "cx32.marshall.ch03.q02": {
    "source": [
      "단위원판에서 정칙인 \\(f\\)가 \\(|f|\\le 1\\)이고 \\(f(i/2)=i\\)이다. 가능한 함수는?",
      "내부에서 최대 절댓값을 달성하므로 상수이며 값은 \\(i\\)이다.",
      "\\(f(z)=z\\)",
      "\\(f(z)=i\\)",
      "\\(f(z)=2z\\)",
      "\\(f(z)=-i\\)"
    ],
    "en": [
      "A holomorphic function \\(f\\) on the unit disk satisfies \\(|f|\\le 1\\) and \\(f(i/2)=i\\). Which function is possible?",
      "The modulus attains its maximum in the interior, so the function is constant with value \\(i\\).",
      "\\(f(z)=z\\)",
      "\\(f(z)=i\\)",
      "\\(f(z)=2z\\)",
      "\\(f(z)=-i\\)"
    ]
  },
  "cx32.marshall.ch03.q03": {
    "source": [
      "닫힌 단위원판에서 \\(|e^{3z}|\\)의 최댓값을 \\(M\\)이라 하자. \\(\\log M\\)을 구하라. 답은 정수로 입력하라.",
      "\\(|e^{3z}|=e^{3\\operatorname{Re}z}\\)이고 실수부의 최댓값은 1이다."
    ],
    "en": [
      "Let \\(M\\) be the maximum of \\(|e^{3z}|\\) on the closed unit disk. Find \\(\\log M\\). Enter an integer.",
      "\\(|e^{3z}|=e^{3\\operatorname{Re}z}\\), and the maximum real part is 1."
    ]
  },
  "cx32.marshall.ch03.q04": {
    "source": [
      "닫힌 단위원판에서 \\(|3-z|\\)의 최솟값을 달성하는 점은?",
      "\\(|3-z|\\ge 3-|z|\\ge 2\\)이다. 두 등호가 모두 성립하려면 \\(|z|=1\\)이고 \\(z\\)가 양의 실수여야 하므로 \\(z=1\\)이다.",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(0\\)"
    ],
    "en": [
      "Where does \\(|3-z|\\) attain its minimum on the closed unit disk?",
      "We have \\(|3-z|\\ge 3-|z|\\ge 2\\). Equality in both inequalities requires \\(|z|=1\\) and \\(z\\) real and positive, hence \\(z=1\\).",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(0\\)"
    ]
  },
  "cx32.marshall.ch03.q05": {
    "source": [
      "연결된 영역에서 정칙인 비상수 함수의 실수부는 내부에서 국소 최댓값을 가질 수 없다.",
      "실수부는 조화함수이며 강한 최대원리에 의해 상수이면 원래 함수도 상수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The real part of a nonconstant holomorphic function on a domain cannot have an interior local maximum.",
      "The real part is harmonic; the strong maximum principle and the Cauchy–Riemann equations would force the function to be constant.",
      "True",
      "False"
    ]
  },
  "cx32.marshall.ch03.q06": {
    "source": [
      "단위원판에서 정칙인 \\(f\\)가 \\(|f|\\le1\\), \\(f(0)=f(1/2)=0\\), \\(f(-1/2)=2/5\\)를 만족한다. 다음 중 옳은 것은?",
      "\\(B=z(z-1/2)/(1-z/2)\\)로 두자. Schwarz 보조정리를 두 영점에 차례로 적용하면 \\(|f/B|\\le1\\)이다. \\(B(-1/2)=2/5\\)이므로 최대원리에 의해 \\(f/B\\equiv1\\)이다.",
      "\\(z(z-1/2)\\)",
      "\\(-z(z-1/2)/(1-z/2)\\)",
      "\\(z(z-1/2)/(1+z/2)\\)",
      "\\(z(z-1/2)/(1-z/2)\\)"
    ],
    "en": [
      "A holomorphic function \\(f\\) on the unit disk satisfies \\(|f|\\le1\\), \\(f(0)=f(1/2)=0\\), and \\(f(-1/2)=2/5\\). Which formula is forced?",
      "Set \\(B=z(z-1/2)/(1-z/2)\\). Applying Schwarz’s lemma successively at the two zeros gives \\(|f/B|\\le1\\). Since \\(B(-1/2)=2/5\\), the maximum modulus principle forces \\(f/B\\equiv1\\).",
      "\\(z(z-1/2)\\)",
      "\\(-z(z-1/2)/(1-z/2)\\)",
      "\\(z(z-1/2)/(1+z/2)\\)",
      "\\(z(z-1/2)/(1-z/2)\\)"
    ]
  },
  "cx32.marshall.ch03.q07": {
    "source": [
      "닫힌 단위원판 근방에서 정칙인 \\(f\\)가 경계에서 \\(|f(z)|\\le |2-z|\\)를 만족한다. \\(|f(0)|\\)의 가능한 최댓값은? 답은 정수로 입력하라.",
      "\\(f/(2-z)\\)에 최대원리를 적용하면 2 이하이다. \\(f(z)=2-z\\)가 달성한다."
    ],
    "en": [
      "Suppose \\(f\\) is holomorphic near the closed unit disk and satisfies \\(|f(z)|\\le |2-z|\\) on its boundary. Find the largest possible \\(|f(0)|\\). Enter an integer.",
      "Apply the maximum principle to \\(f/(2-z)\\) to obtain 2. Equality is attained by \\(f(z)=2-z\\)."
    ]
  },
  "cx32.marshall.ch03.q08": {
    "source": [
      "환형 영역 \\(1<|z|<4\\)에서 정칙이고 폐포에서 연속인 \\(f\\)가 안쪽 경계에서 \\(|f|\\le2\\), 바깥쪽에서 \\(|f|\\le8\\)이다. \\(|z|=2\\)에서 \\(|f|\\)의 최선의 보편적 상계는?",
      "\\(f/z\\)의 두 경계 상계가 모두 2이므로 최대원리로 4를 얻는다. \\(f(z)=2z\\)가 달성한다.",
      "3",
      "4",
      "6",
      "8"
    ],
    "en": [
      "Let \\(f\\) be holomorphic on \\(1<|z|<4\\) and continuous on its closure, with \\(|f|\\le2\\) on the inner boundary and \\(|f|\\le8\\) on the outer boundary. What is the sharp universal bound on \\(|f|\\) at \\(|z|=2\\)?",
      "Both boundary bounds for \\(f/z\\) are 2, so the maximum principle gives 4. The function \\(f(z)=2z\\) attains it.",
      "3",
      "4",
      "6",
      "8"
    ]
  },
  "cx32.marshall.ch03.q09": {
    "source": [
      "단위원판에서 \\(|f|\\le 1\\)인 정칙함수 중 \\(f(0)=1/3\\)인 함수에 대해 \\(|f'(0)|\\)의 최댓값을 \\(M\\)이라 하자. \\(9M\\)을 구하라. 답은 정수로 입력하라.",
      "\\(g=(f-1/3)/(1-f/3)\\)에 Schwarz 보조정리를 적용하면 \\(|f'(0)|\\le8/9\\)이다. \\(f(z)=(z+1/3)/(1+z/3)\\)에서 등호이다."
    ],
    "en": [
      "Among holomorphic functions on the unit disk with \\(|f|\\le1\\) and \\(f(0)=1/3\\), let \\(M\\) be the maximum of \\(|f'(0)|\\). Find \\(9M\\). Enter an integer.",
      "Apply Schwarz’s lemma to \\(g=(f-1/3)/(1-f/3)\\) to get \\(|f'(0)|\\le8/9\\). Equality holds for \\(f(z)=(z+1/3)/(1+z/3)\\)."
    ]
  },
  "cx32.marshall.ch04.q01": {
    "source": [
      "양의 방향 단위원 \\(C\\)에 대해 \\(\\int_C z^2\\,dz\\)는?",
      "원시함수 \\(z^3/3\\)가 존재하므로 닫힌 경로 적분은 0이다.",
      "\\(0\\)",
      "\\(2\\pi i\\)",
      "\\(\\pi i\\)",
      "\\(2\\pi\\)"
    ],
    "en": [
      "Evaluate \\(\\int_C z^2\\,dz\\) for the positively oriented unit circle \\(C\\).",
      "The primitive \\(z^3/3\\) exists, so the closed contour integral is zero.",
      "\\(0\\)",
      "\\(2\\pi i\\)",
      "\\(\\pi i\\)",
      "\\(2\\pi\\)"
    ]
  },
  "cx32.marshall.ch04.q02": {
    "source": [
      "양의 방향 원 \\(C:|z|=2\\)에 대해 \\(\\frac{1}{2\\pi i}\\int_C\\frac{z^2+1}{z-1}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
      "Cauchy 적분공식으로 분자의 \\(z=1\\)에서의 값인 2이다."
    ],
    "en": [
      "For the positively oriented circle \\(C:|z|=2\\), evaluate \\(\\frac{1}{2\\pi i}\\int_C\\frac{z^2+1}{z-1}\\,dz\\). Enter an integer.",
      "Cauchy’s integral formula gives the numerator evaluated at \\(z=1\\), namely 2."
    ]
  },
  "cx32.marshall.ch04.q03": {
    "source": [
      "길이가 3인 경로 \\(\\gamma\\) 위에서 \\(|h|\\le 2\\)이다. 이 정보만으로 얻는 \\(|\\int_\\gamma h(z)\\,dz|\\)의 최선의 보편적 상계는?",
      "ML 부등식으로 6이며 길이 3의 직선과 상수 함수 2에서 달성된다.",
      "2",
      "3",
      "6",
      "9"
    ],
    "en": [
      "On a path \\(\\gamma\\) of length 3, suppose \\(|h|\\le2\\). What is the sharp universal bound for \\(|\\int_\\gamma h(z)\\,dz|\\) from this information alone?",
      "The ML inequality gives 6, attained on a straight segment of length 3 with constant integrand 2.",
      "2",
      "3",
      "6",
      "9"
    ]
  },
  "cx32.marshall.ch04.q04": {
    "source": [
      "양의 방향 원 \\(C:|\\zeta|=2\\) 위에서 \\(\\frac1{\\zeta-z}\\)를 \\(\\frac1\\zeta+\\frac z{\\zeta^2}\\)로 근사한다. \\(|z|\\le1\\)에서 오차의 최선의 균일 상계는?",
      "오차는 \\(z^2/(\\zeta^2(\\zeta-z))\\)이며 절댓값은 1/4 이하이다. \\(z=1,\\zeta=2\\)에서 달성된다.",
      "\\(1/8\\)",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)"
    ],
    "en": [
      "On the positively oriented circle \\(C:|\\zeta|=2\\), approximate \\(\\frac1{\\zeta-z}\\) by \\(\\frac1\\zeta+\\frac z{\\zeta^2}\\). What is the sharp uniform error bound for \\(|z|\\le1\\)?",
      "The remainder is \\(z^2/(\\zeta^2(\\zeta-z))\\), of modulus at most 1/4, attained at \\(z=1,\\zeta=2\\).",
      "\\(1/8\\)",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)"
    ]
  },
  "cx32.marshall.ch04.q05": {
    "source": [
      "양의 방향 단위원 위에서 다항식 수열이 \\(1/z\\)에 균일수렴할 수 있다.",
      "균일수렴이면 경로 적분도 수렴하지만 다항식의 적분은 0이고 \\(1/z\\)의 적분은 \\(2\\pi i\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A sequence of polynomials can converge uniformly to \\(1/z\\) on the positively oriented unit circle.",
      "Uniform convergence implies convergence of contour integrals, but polynomial integrals vanish whereas the integral of \\(1/z\\) is \\(2\\pi i\\).",
      "True",
      "False"
    ]
  },
  "cx32.marshall.ch04.q06": {
    "source": [
      "양의 방향 원 \\(C:|\\zeta|=3\\)의 Cauchy 적분공식을 Riemann 합으로 근사하여 \\(|z|\\le2\\)에서 정칙함수 \\(f\\)를 근사한다. \\(f\\)는 닫힌 반지름 3 원판 근방에서 정칙이다. 균일수렴을 보장하는 핵심 이유는?",
      "분모가 1 이상 떨어져 있고 매개변수화된 적분함수가 경로 매개변수와 \\(z\\)의 콤팩트 곱에서 연속이므로 균일연속이다.",
      "모든 Riemann 합이 정확하다.",
      "각 합은 반드시 다항식이다.",
      "점별수렴은 언제나 균일수렴이다.",
      "적분함수가 해당 콤팩트 곱에서 균일연속이다."
    ],
    "en": [
      "Approximate the Cauchy integral formula on the positively oriented circle \\(C:|\\zeta|=3\\) by Riemann sums to approximate \\(f\\) on \\(|z|\\le2\\). Assume \\(f\\) is holomorphic near the closed disk of radius 3. What is the key reason for uniform convergence?",
      "The denominator stays at least 1 away from zero, and the parametrized integrand is continuous on the compact product of the parameter interval and the target disk, hence uniformly continuous.",
      "Every Riemann sum is exact.",
      "Every sum is necessarily a polynomial.",
      "Pointwise convergence always implies uniform convergence.",
      "The integrand is uniformly continuous on the relevant compact product."
    ]
  },
  "cx32.marshall.ch04.q07": {
    "source": [
      "\\(f\\)가 닫힌 원판 \\(|z|\\le2\\) 근방에서 정칙이고 \\(|z|=2\\)에서 \\(|f(z)|\\le1\\)이다. \\(f(iz)=-f(z)\\)도 성립한다. 닫힌 단위원판에서 차수 \\(N\\) Taylor 절단의 오차를 0이 아닐 수 있는 항들의 Cauchy 계수 상계로 각각 추정해 합한다. 이 합이 \\(1/120\\) 이하가 되는 최소 비음이 아닌 정수 \\(N\\)은?",
      "대칭성에 의해 차수를 \\(4\\)로 나눈 나머지가 \\(2\\)인 항만 남는다. \\(N=5\\)에서는 상계가 \\(2^{-6}/(1-2^{-4})=1/60\\)이다. \\(N=6\\)에서는 다음 항이 차수 \\(10\\)이므로 상계는 \\(2^{-10}/(1-2^{-4})=1/960\\)이고, 상계는 증가하지 않으므로 최소값은 \\(6\\)이다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic near \\(|z|\\le2\\), bounded in modulus by \\(1\\) on \\(|z|=2\\), and satisfy \\(f(iz)=-f(z)\\). On the closed unit disk, bound the error of the degree-\\(N\\) Taylor truncation by summing the individual Cauchy coefficient bounds for the terms that can be nonzero. What is the least nonnegative integer \\(N\\) for which this sum is at most \\(1/120\\)?",
      "The symmetry permits only degrees congruent to \\(2\\) modulo \\(4\\). At \\(N=5\\) the bound is \\(2^{-6}/(1-2^{-4})=1/60\\). At \\(N=6\\) the next permitted degree is \\(10\\), giving \\(2^{-10}/(1-2^{-4})=1/960\\). As the bound is nonincreasing, the least such \\(N\\) is \\(6\\)."
    ]
  },
  "cx32.marshall.ch04.q08": {
    "source": [
      "단위원 \\(C\\) 위에서 \\(g(z)=z^{-2}+z\\)를 다항식 \\(p\\)로 근사할 때 \\(\\sup_C|g-p|\\)의 최솟값은?",
      "양의 방향 적분 \\(\\int_C z(g-p)\\,dz=2\\pi i\\)와 ML 부등식으로 오차는 1 이상이다. \\(p=z\\)에서 달성된다.",
      "1",
      "0",
      "\\(1/2\\)",
      "2"
    ],
    "en": [
      "When approximating \\(g(z)=z^{-2}+z\\) on the unit circle \\(C\\) by a polynomial \\(p\\), what is the minimum of \\(\\sup_C|g-p|\\)?",
      "The positively oriented integral \\(\\int_C z(g-p)\\,dz=2\\pi i\\) and the ML inequality give an error of at least 1. The choice \\(p=z\\) attains it.",
      "1",
      "0",
      "\\(1/2\\)",
      "2"
    ]
  },
  "cx32.marshall.ch04.q09": {
    "source": [
      "양의 방향 단위원 \\(C\\)에서 \\(f(z)=1/(3-z)\\)이다. \\(I=\\frac1{2\\pi i}\\int_C f(z)z^{-4}\\,dz\\)라 하자. \\(I\\)를 이용해 \\(1/I\\)를 구하라. 답은 정수로 입력하라.",
      "Cauchy 계수 공식으로 \\(I\\)는 3차 Taylor 계수이다. 기하급수 전개에서 그 값은 \\(3^{-4}\\)이므로 역수는 81이다."
    ],
    "en": [
      "On the positively oriented unit circle \\(C\\), let \\(f(z)=1/(3-z)\\) and \\(I=\\frac1{2\\pi i}\\int_C f(z)z^{-4}\\,dz\\). Find \\(1/I\\). Enter an integer.",
      "By Cauchy’s coefficient formula, \\(I\\) is the third Taylor coefficient. The geometric expansion gives \\(3^{-4}\\), whose reciprocal is 81."
    ]
  }
});
