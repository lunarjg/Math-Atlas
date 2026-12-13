// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "c10.stein.ch05.q01": {
    "source": [
      "\\(f(z)=z-2\\)에 대해 원점 중심의 반지름 3인 원 위의 \\(\\log|f|\\) 평균은?",
      "Jensen 공식으로 \\(\\log 2+\\log(3/2)=\\log 3\\)이다.",
      "\\(0\\)",
      "\\(\\log 2\\)",
      "\\(\\log 3\\)",
      "\\(\\log 6\\)"
    ],
    "en": [
      "For \\(f(z)=z-2\\), what is the mean of \\(\\log|f|\\) on the circle of radius 3 centered at the origin?",
      "Jensen’s formula gives \\(\\log 2+\\log(3/2)=\\log 3\\).",
      "\\(0\\)",
      "\\(\\log 2\\)",
      "\\(\\log 3\\)",
      "\\(\\log 6\\)"
    ]
  },
  "c10.stein.ch05.q02": {
    "source": [
      "\\(f(z)=\\exp(z^3-z)\\)의 증가 차수는?",
      "최대절댓값의 로그는 \\(r^3-r\\) 이상, \\(r^3+r\\) 이하이므로 차수는 3이다.",
      "2",
      "3",
      "4",
      "무한대"
    ],
    "en": [
      "What is the order of growth of \\(f(z)=\\exp(z^3-z)\\)?",
      "The logarithm of the maximum modulus lies between \\(r^3-r\\) and \\(r^3+r\\), so the order is 3.",
      "2",
      "3",
      "4",
      "Infinity"
    ]
  },
  "c10.stein.ch05.q03": {
    "source": [
      "영점이 양의 정수 전체이고 모두 단순할 때, 표준 정준인자 \\(E_p\\)를 사용한 정준곱의 최소 종수 \\(p\\)는?",
      "조화급수는 발산하지만 \\(\\sum n^{-2}\\)는 수렴한다. 종수 0의 곱은 음의 실수점에서 발산한다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "For simple zeros at all positive integers, what is the least genus \\(p\\) of a canonical product using the standard factors \\(E_p\\)?",
      "The harmonic series diverges but \\(\\sum n^{-2}\\) converges. The genus-zero product diverges at negative real points.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "c10.stein.ch05.q04": {
    "source": [
      "\\(f(z)=\\sin(\\pi z)\\)의 열린 원판 \\(|z|<7/2\\) 안의 영점 수를 중복도 포함하여 구하라. 정수로 답하라.",
      "영점은 정수이며 모두 단순하다. -3부터 3까지 총 7개이다."
    ],
    "en": [
      "Count the zeros of \\(f(z)=\\sin(\\pi z)\\) in \\(|z|<7/2\\), with multiplicity. Give an integer answer.",
      "The zeros are integers and are all simple. There are seven, from -3 through 3."
    ]
  },
  "c10.stein.ch05.q05": {
    "source": [
      "영점이 없는 비상수 전해석함수가 존재한다.",
      "\\(e^z\\)가 그러한 예이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A nonconstant zero-free entire function exists.",
      "\\(e^z\\) is such an example.",
      "True",
      "False"
    ]
  },
  "c10.stein.ch05.q06": {
    "source": [
      "증가 차수가 1 미만인 전해석함수 \\(f\\)가 영점 없이 \\(f(0)=2\\)를 만족한다. 가능한 함수는?",
      "Hadamard 분해에서 영점 곱은 없고 지수의 다항식 차수는 1 미만이므로 상수이다.",
      "\\(2e^z\\)",
      "\\(2+z\\)",
      "\\(2e^{z^2}\\)",
      "\\(2\\)"
    ],
    "en": [
      "An entire function \\(f\\) of order less than 1 is zero-free and satisfies \\(f(0)=2\\). Which function is possible?",
      "\\(f\\) has no zero factors in its Hadamard factorization, and the polynomial in the exponential has degree less than 1, hence is constant.",
      "\\(2e^z\\)",
      "\\(2+z\\)",
      "\\(2e^{z^2}\\)",
      "\\(2\\)"
    ]
  },
  "c10.stein.ch05.q07": {
    "source": [
      "전해석함수 \\(f\\)가 \\(f(0)=1\\)과 \\(M(R)=\\max_{|z|=R}|f(z)|\\le e^{R^2}\\)을 모든 \\(R>0\\)에서 만족한다. \\(r>0\\)에 대해 \\(n(r)\\)이 \\(|z|\\le r\\)의 영점 개수를 중복도까지 센 값일 때, 반지름 \\(2r\\)에 Jensen 공식을 적용해 얻는 상계는?",
      "반지름 \\(2r\\)에서 각 내부 영점은 적어도 \\(\\log 2\\)를 기여한다. 따라서 \\(n(r)\\log 2\\le 4r^2\\)이다. 경계 영점이 있으면 반지름을 위에서 접근시켜 같은 부등식을 얻는다.",
      "\\(r^2/\\log 2\\)",
      "\\(2r^2/\\log 2\\)",
      "\\(4r^2/\\log 2\\)",
      "\\(4r^2\\log 2\\)"
    ],
    "en": [
      "An entire function satisfies \\(f(0)=1\\) and \\(M(R)=\\max_{|z|=R}|f(z)|\\le e^{R^2}\\) for every \\(R>0\\). For \\(r>0\\) let \\(n(r)\\) count zeros in \\(|z|\\le r\\), with multiplicity. What upper bound does Jensen’s formula at radius \\(2r\\) give?",
      "At radius \\(2r\\), each zero in the smaller disk contributes at least \\(\\log 2\\). Thus \\(n(r)\\log 2\\le 4r^2\\). If there are boundary zeros, approach the radius from above to obtain the same inequality.",
      "\\(r^2/\\log 2\\)",
      "\\(2r^2/\\log 2\\)",
      "\\(4r^2/\\log 2\\)",
      "\\(4r^2\\log 2\\)"
    ]
  },
  "c10.stein.ch05.q08": {
    "source": [
      "전해석함수 \\(f\\)가 \\(f(0)=1\\)을 만족하고 닫힌 원판 \\(|z|\\le 4\\) 안의 영점은 절댓값 1인 단순 영점 두 개와 절댓값 2인 영점 하나뿐이다. 원 위의 \\(\\log|f|\\) 평균이 \\(\\log 128\\)이면 절댓값 2인 영점의 중복도는? 정수로 답하라.",
      "Jensen 공식에서 두 단순 영점은 \\(2\\log 4\\)를, 나머지 영점은 \\(m\\log 2\\)를 기여한다. 따라서 \\(4+m=7\\)이고 \\(m=3\\)이다."
    ],
    "en": [
      "An entire function \\(f\\) satisfies \\(f(0)=1\\). Its only zeros in the closed disk \\(|z|\\le 4\\) are two simple zeros of modulus 1 and one zero of modulus 2. If the mean of \\(\\log|f|\\) on the boundary is \\(\\log 128\\), find the multiplicity of the zero of modulus 2. Give an integer answer.",
      "In Jensen’s formula the two simple zeros contribute \\(2\\log 4\\), and the remaining zero contributes \\(m\\log 2\\). Hence \\(4+m=7\\) and \\(m=3\\)."
    ]
  },
  "c10.stein.ch05.q09": {
    "source": [
      "차수가 2 미만인 전해석함수 \\(f\\)의 유일한 영점은 1이며 중복도 4이다. \\(f(0)=1\\), \\(f'(0)=0\\)일 때 \\(f''(0)\\)을 구하라. 정수로 답하라.",
      "Hadamard 분해로 \\(f(z)=(1-z)^4e^{az}\\)이다. 로그미분에서 \\(a=4\\)이고 \\((f'/f)'(0)=-4\\)이다. 따라서 \\(f''(0)=-4\\)이다."
    ],
    "en": [
      "An entire function \\(f\\) of order less than 2 has exactly one zero, at 1 with multiplicity 4. Given \\(f(0)=1\\) and \\(f'(0)=0\\), find \\(f''(0)\\). Give an integer answer.",
      "Hadamard factorization gives \\(f(z)=(1-z)^4e^{az}\\). Logarithmic differentiation yields \\(a=4\\) and \\((f'/f)'(0)=-4\\). Hence \\(f''(0)=-4\\)."
    ]
  },
  "c10.stein.ch07.q01": {
    "source": [
      "\\(\\zeta\\)가 \\(s=1\\)에서 단순극을 갖는다. \\(-\\zeta^{\\prime}(s)/\\zeta(s)\\)의 \\(s=1\\)에서의 유수는?",
      "\\(\\zeta(s)=(s-1)^{-1}h(s)\\)이며 \\(h\\)는 \\(1\\) 근방에서 정칙이고 \\(h(1)\\ne0\\)이다. 따라서 \\(-\\zeta^{\\prime}/\\zeta=1/(s-1)-h^{\\prime}/h\\)이고 유수는 \\(1\\)이다.",
      "0",
      "1",
      "-1",
      "2"
    ],
    "en": [
      "Suppose \\(\\zeta\\) has a simple pole at \\(s=1\\). What is the residue of \\(-\\zeta^{\\prime}(s)/\\zeta(s)\\) at \\(s=1\\)?",
      "Write \\(\\zeta(s)=(s-1)^{-1}h(s)\\), with \\(h\\) holomorphic near \\(1\\) and \\(h(1)\\ne0\\). Then \\(-\\zeta^{\\prime}/\\zeta=1/(s-1)-h^{\\prime}/h\\), giving residue \\(1\\).",
      "0",
      "1",
      "-1",
      "2"
    ]
  },
  "c10.stein.ch07.q02": {
    "source": [
      "von Mangoldt 함수는 소수 거듭제곱 \\(p^k\\)에서 \\(\\Lambda(p^k)=\\log p\\)이고 다른 자연수에서 \\(0\\)이다. 자연수 \\(n\\)에 대해 \\(\\sum_{d\\mid n}\\Lambda(d)\\)는?",
      "\\(p^a\\)가 \\(n\\)의 소인수분해에 나타나면 \\(p\\)의 양의 거듭제곱 약수가 \\(a\\)개이므로 \\(a\\log p\\)를 더한다. 모든 소인수에 대해 더하면 \\(\\log n\\)이다.",
      "\\(\\Lambda(n)\\)",
      "\\(n\\log n\\)",
      "\\(\\log n\\)",
      "\\(\\log(n+1)\\)"
    ],
    "en": [
      "The von Mangoldt function satisfies \\(\\Lambda(p^k)=\\log p\\) on prime powers and is \\(0\\) on all other positive integers. What is \\(\\sum_{d\\mid n}\\Lambda(d)\\) for a positive integer \\(n\\)?",
      "If \\(p^a\\) occurs in the prime factorization of \\(n\\), its \\(a\\) positive-power divisors contribute \\(a\\log p\\). Summing over prime factors gives \\(\\log n\\).",
      "\\(\\Lambda(n)\\)",
      "\\(n\\log n\\)",
      "\\(\\log n\\)",
      "\\(\\log(n+1)\\)"
    ]
  },
  "c10.stein.ch07.q03": {
    "source": [
      "\\(t\\ne0\\)일 때 \\(\\zeta(1+it)\\ne0\\)을 사용하라. \\(-\\zeta'/\\zeta\\)는 \\(1+it\\) 근방에서 어떤 성질을 갖는가?",
      "제타 함수는 그 점에서 해석적이고 영이 아니므로 로그미분도 근방에서 해석적이다.",
      "단순극을 갖는다.",
      "이중극을 갖는다.",
      "본질적 특이점을 갖는다.",
      "해석적이다."
    ],
    "en": [
      "Use \\(\\zeta(1+it)\\ne0\\) for \\(t\\ne0\\). What property does \\(-\\zeta'/\\zeta\\) have near \\(1+it\\)?",
      "The zeta function is holomorphic and nonzero at that point, so its logarithmic derivative is holomorphic nearby.",
      "It has a simple pole.",
      "It has a double pole.",
      "It has an essential singularity.",
      "It is holomorphic."
    ]
  },
  "c10.stein.ch07.q04": {
    "source": [
      "소수 \\(p\\)에 대해 \\(\\psi(x)=\\sum_{p^k\\le x,\\ k\\ge1}\\log p\\)라 하자. \\(\\psi(20)-\\psi(10)=\\log N\\)인 양의 정수 \\(N\\)을 구하라. 정수로 답하라.",
      "해당 소수 거듭제곱은 11, 13, 16, 17, 19이다. 따라서 \\(N=11\\cdot13\\cdot2\\cdot17\\cdot19=92378\\)이다."
    ],
    "en": [
      "Set \\(\\psi(x)=\\sum_{p^k\\le x,\\ k\\ge1}\\log p\\), where \\(p\\) ranges over primes. Find the positive integer \\(N\\) such that \\(\\psi(20)-\\psi(10)=\\log N\\). Give an integer answer.",
      "The relevant prime powers are 11, 13, 16, 17, and 19. Thus \\(N=11\\cdot13\\cdot2\\cdot17\\cdot19=92378\\)."
    ]
  },
  "c10.stein.ch07.q05": {
    "source": [
      "소수정리의 점근식만으로 \\(\\pi(x)-x/\\log x\\)가 유계임을 결론 내릴 수 있다.",
      "점근적 동치는 상대오차가 0으로 간다는 뜻이며 절대오차의 유계성을 보장하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "The asymptotic statement of the prime number theorem alone implies that \\(\\pi(x)-x/\\log x\\) is bounded.",
      "Asymptotic equivalence means that the relative error tends to zero, not that the absolute error is bounded.",
      "True",
      "False"
    ]
  },
  "c10.stein.ch07.q06": {
    "source": [
      "비음수 계수 \\(a_n\\)의 Dirichlet 급수 \\(F(s)=\\sum a_n n^{-s}\\)가 \\(\\Re s>1\\)에서 수렴한다. Wiener–Ikehara 정리를 적용하여 \\(\\sum_{n\\le x}a_n\\sim x\\)를 얻기에 충분한 추가 조건은?",
      "두 번째 조건은 정리의 충분조건이다. 나머지 세 경우의 부분합은 각각 0, \\(2\\lfloor x\\rfloor\\), \\(\\lfloor\\sqrt{x}\\rfloor\\)이다.",
      "\\(F(s)=0\\)이다.",
      "\\(F(s)-1/(s-1)\\)이 직선 \\(\\Re s=1\\)의 모든 점 근방으로 해석적으로 확장된다.",
      "\\(F(s)=2\\zeta(s)\\)이다.",
      "\\(F(s)=\\zeta(2s)\\)이다."
    ],
    "en": [
      "A Dirichlet series \\(F(s)=\\sum a_n n^{-s}\\) with nonnegative coefficients converges for \\(\\Re s>1\\). Which additional condition suffices for Wiener–Ikehara to yield \\(\\sum_{n\\le x}a_n\\sim x\\)?",
      "The second condition suffices by the theorem. In the other three cases the partial sums are respectively 0, \\(2\\lfloor x\\rfloor\\), and \\(\\lfloor\\sqrt{x}\\rfloor\\).",
      "\\(F(s)=0\\).",
      "\\(F(s)-1/(s-1)\\) extends holomorphically to a neighborhood of every point on \\(\\Re s=1\\).",
      "\\(F(s)=2\\zeta(s)\\).",
      "\\(F(s)=\\zeta(2s)\\)."
    ]
  },
  "c10.stein.ch07.q07": {
    "source": [
      "\\(\\psi(x)=\\sum_{p^k\\le x,\\ k\\ge1}\\log p\\)에 대해 \\(\\psi(x)=x+O(x^{3/4})\\)라고 가정한다. \\(\\theta(x)=\\sum_{p\\le x}\\log p\\)에 대해 보장되는 결론은?",
      "높은 소수 거듭제곱의 기여는 \\(O(\\sqrt{x}\\log^2 x)=O(x^{3/4})\\)이다. 따라서 같은 오차 상계가 유지된다.",
      "\\(\\theta(x)=x+O(x^{3/4})\\)",
      "\\(\\theta(x)\\sim 2x\\)",
      "\\(\\theta(x)=O(\\sqrt{x})\\)",
      "\\(\\theta(x)\\sim x^2\\)"
    ],
    "en": [
      "Let \\(\\psi(x)=\\sum_{p^k\\le x,\\ k\\ge1}\\log p\\) and assume \\(\\psi(x)=x+O(x^{3/4})\\). Which conclusion is guaranteed for \\(\\theta(x)=\\sum_{p\\le x}\\log p\\)?",
      "Higher prime powers contribute \\(O(\\sqrt{x}\\log^2 x)=O(x^{3/4})\\). Thus the same error bound is retained.",
      "\\(\\theta(x)=x+O(x^{3/4})\\)",
      "\\(\\theta(x)\\sim 2x\\)",
      "\\(\\theta(x)=O(\\sqrt{x})\\)",
      "\\(\\theta(x)\\sim x^2\\)"
    ]
  },
  "c10.stein.ch07.q08": {
    "source": [
      "\\(\\sigma\\downarrow1\\)일 때 세 복소함수 \\(A(\\sigma),B(\\sigma),C(\\sigma)\\)의 절댓값이 각각 \\(a(\\sigma-1)^{-1},b(\\sigma-1)^2,c(\\sigma-1)\\)와 점근적으로 같다고 하자. 여기서 \\(a,b,c>0\\)이다. \\(\\sigma>1\\)이 \\(1\\)에 충분히 가까울 때 \\(|A(\\sigma)|^m|B(\\sigma)|^4|C(\\sigma)|\\)가 양의 상수로 아래에서 유계일 수 있게 하는 최소 음이 아닌 정수 \\(m\\)을 구하라. 정수로 답하라.",
      "곱은 양의 상수의 \\((\\sigma-1)^{9-m}\\)배와 점근적으로 같다. 지수가 양수면 \\(0\\)으로 가고, \\(0\\)이면 양의 극한을 가지므로 최소값은 \\(9\\)이다. 이는 제타함수 비영점 증명에서 쓰는 극·영점 차수 비교와 같은 원리이다."
    ],
    "en": [
      "As \\(\\sigma\\downarrow1\\), suppose the absolute values of three complex-valued functions \\(A(\\sigma),B(\\sigma),C(\\sigma)\\) are asymptotic to \\(a(\\sigma-1)^{-1},b(\\sigma-1)^2,c(\\sigma-1)\\), respectively, where \\(a,b,c>0\\). Find the least nonnegative integer \\(m\\) for which \\(|A(\\sigma)|^m|B(\\sigma)|^4|C(\\sigma)|\\) is bounded below by a positive constant for \\(\\sigma>1\\) sufficiently close to \\(1\\). Give an integer answer.",
      "The product is asymptotic to a positive constant times \\((\\sigma-1)^{9-m}\\). It tends to zero for a positive exponent, and has a positive limit for exponent zero, so the minimum is \\(9\\). This is the same pole-and-zero order comparison used in the zeta nonvanishing argument."
    ]
  },
  "c10.stein.ch07.q09": {
    "source": [
      "\\(\\pi(x)\\sim x/\\log x\\)를 사용하라. \\(\\lim_{x\\to\\infty}(\\pi(x^3)-\\pi(x^2))\\log x/x^3=1/m\\)일 때 양의 정수 \\(m\\)을 구하라. 정수로 답하라.",
      "첫 항은 \\(1/3\\)으로 수렴하고 두 번째 항은 \\(1/(2x)\\)와 점근적으로 같아 0으로 수렴한다. 따라서 3이다."
    ],
    "en": [
      "Use \\(\\pi(x)\\sim x/\\log x\\). Find the positive integer \\(m\\) for which \\(\\lim_{x\\to\\infty}(\\pi(x^3)-\\pi(x^2))\\log x/x^3=1/m\\). Give an integer answer.",
      "The first term tends to \\(1/3\\), and the second is asymptotic to \\(1/(2x)\\) and tends to zero. Hence the answer is 3."
    ]
  }
});
