// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx28.lang.ch12.q01": {
    "source": [
      "\\(f(z)=z^2-1\\)의 닫힌 원판 \\(|z|\\le2\\)에서 최대 절댓값은?",
      "삼각부등식으로 5 이하이고 \\(z=2i\\)에서 등호가 성립한다.",
      "3",
      "4",
      "5",
      "6"
    ],
    "en": [
      "What is the maximum modulus of \\(f(z)=z^2-1\\) on \\(|z|\\le2\\)?",
      "The triangle inequality gives 5, attained at \\(z=2i\\).",
      "3",
      "4",
      "5",
      "6"
    ]
  },
  "cx28.lang.ch12.q02": {
    "source": [
      "\\(f\\)가 닫힌 단위원판의 근방에서 정칙이고 경계에서 \\(|f|=2\\)이며 영점이 없다. 가능한 함수는?",
      "\\(f\\)와 \\(1/f\\)에 최대절댓값 원리를 적용하면 절댓값이 일정하다.",
      "\\(2z\\)",
      "\\(2i\\)",
      "\\(2z^2\\)",
      "\\(z+1\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic near the closed unit disk, zero-free there, with \\(|f|=2\\) on the boundary. Which function is possible?",
      "Apply the maximum modulus principle to both \\(f\\) and \\(1/f\\); the modulus is constant.",
      "\\(2z\\)",
      "\\(2i\\)",
      "\\(2z^2\\)",
      "\\(z+1\\)"
    ]
  },
  "cx28.lang.ch12.q03": {
    "source": [
      "\\(f(z)=z^3(z-2)\\)를 원점의 영점을 제거하여 \\(g(z)=f(z)/z^3\\)로 정칙화한다. \\(|g(0)|\\)은? 답은 정수로 입력하라.",
      "연장된 함수는 \\(z-2\\)이다."
    ],
    "en": [
      "Remove the zero at the origin from \\(f(z)=z^3(z-2)\\) by extending \\(g(z)=f(z)/z^3\\) holomorphically. Find \\(|g(0)|\\). Enter an integer.",
      "The extension is \\(z-2\\)."
    ]
  },
  "cx28.lang.ch12.q04": {
    "source": [
      "\\(f(z)=(z-1)^2(z+3)\\)의 \\(|z|<2\\) 안 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
      "1만 원판 내부에 있고 중복도는 2이다."
    ],
    "en": [
      "Count the zeros of \\(f(z)=(z-1)^2(z+3)\\) in \\(|z|<2\\), with multiplicity. Enter an integer.",
      "Only 1 lies inside, with multiplicity 2."
    ]
  },
  "cx28.lang.ch12.q05": {
    "source": [
      "비상수 정칙함수는 연결된 열린 원판 내부에서 절댓값의 국소 최댓값을 가질 수 없다.",
      "최대절댓값 원리의 직접 적용이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A nonconstant holomorphic function cannot have a local maximum of its modulus inside a connected open disk.",
      "This is the maximum modulus principle.",
      "True",
      "False"
    ]
  },
  "cx28.lang.ch12.q06": {
    "source": [
      "함수 \\(f\\)는 \\(|z|\\le4\\)의 근방에서 정칙이고 \\(f(0)=1\\)이다. \\(|z|=4\\) 위에 영점이 없고 그 원에서 \\(|f|\\le8\\)일 때, \\(|z|\\le1\\) 안의 영점 수는 중복도를 포함하여 최대 얼마인가?",
      "Jensen 공식으로 \\(n\\log4\\le\\log8\\), 즉 \\(n\\le1\\)이다. \\(f(z)=1-z\\)는 경계에서 최댓값 \\(5\\)를 가지며 이 상한을 달성한다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "Let \\(f(0)=1\\), with \\(f\\) holomorphic on a neighborhood of \\(|z|\\le4\\), no zeros on \\(|z|=4\\), and \\(|f|\\le8\\) on that circle. What is the largest possible number of zeros in \\(|z|\\le1\\), counted with multiplicity?",
      "Jensen’s formula gives \\(n\\log4\\le\\log8\\), so \\(n\\le1\\). The function \\(f(z)=1-z\\) attains this bound and has boundary maximum \\(5\\).",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "cx28.lang.ch12.q07": {
    "source": [
      "함수 \\(f\\)는 닫힌 단위원판의 근방에서 정칙이며 경계에서 \\(|f|\\le1\\)이다. \\(f(0)=1/2\\), \\(f(1/2)=4/5\\)라면 \\(f(-1/2)\\)는 얼마인가?",
      "\\(g=(f-1/2)/(1-f/2)\\)라 놓는다. 경계에서 절댓값이 \\(1\\) 이하이며 \\(g(0)=0\\), \\(g(1/2)=1/2\\)이다. \\(g(z)/z\\)의 정칙 연장이 내부에서 경계의 상한에 도달하므로 항등적으로 \\(1\\)이다. 따라서 \\(f=(z+1/2)/(1+z/2)\\)이며 \\(f(-1/2)=0\\)이다.",
      "\\(1/5\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(1/2\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic on a neighborhood of the closed unit disk, with \\(|f|\\le1\\) on the boundary, \\(f(0)=1/2\\), and \\(f(1/2)=4/5\\). What is \\(f(-1/2)\\)?",
      "Put \\(g=(f-1/2)/(1-f/2)\\). It has boundary modulus at most \\(1\\), vanishes at \\(0\\), and \\(g(1/2)=1/2\\). The extension of \\(g(z)/z\\) attains its boundary bound inside, so it is identically \\(1\\). Hence \\(f=(z+1/2)/(1+z/2)\\) and \\(f(-1/2)=0\\).",
      "\\(1/5\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(1/2\\)"
    ]
  },
  "cx28.lang.ch12.q08": {
    "source": [
      "\\(f\\)는 닫힌 단위원판 근방에서 정칙이고 경계에서 \\(|f|=1\\)이다. 내부의 유일한 영점은 \\(a=1/3\\)이며 단순하다. \\(|f(0)|\\)은?",
      "\\(B(z)=(z-a)/(1-az)\\)로 나누면 영점 없는 정칙함수이고 경계 절댓값은 1이다. 역수에도 최대절댓값 원리를 적용한다.",
      "\\(1/3\\)",
      "\\(1/9\\)",
      "\\(2/3\\)",
      "\\(1\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic near the closed unit disk with \\(|f|=1\\) on the boundary. Its only interior zero is simple at \\(a=1/3\\). Find \\(|f(0)|\\).",
      "Divide by \\(B(z)=(z-a)/(1-az)\\) to obtain a zero-free holomorphic function of boundary modulus 1. Apply the maximum modulus principle also to its reciprocal.",
      "\\(1/3\\)",
      "\\(1/9\\)",
      "\\(2/3\\)",
      "\\(1\\)"
    ]
  },
  "cx28.lang.ch12.q09": {
    "source": [
      "\\(f(z)=z^2h(z)\\)이고 \\(h(0)=1\\)이다. \\(h\\)는 닫힌 반지름 6 원판 근방에서 정칙이며 경계 영점이 없다. \\(h\\)의 내부 영점은 절댓값 2인 점들뿐이다. 경계에서 \\(\\log|f|\\)의 평균이 \\(\\log108\\)이면 \\(f\\)의 내부 영점 수를 중복도까지 포함해 구하라. 답은 정수로 입력하라.",
      "정칙화 후 평균은 \\(\\log108-2\\log6=\\log3\\)이다. Jensen 공식으로 \\(h\\)의 영점은 하나이며 원점의 두 영점을 더한다."
    ],
    "en": [
      "Let \\(f(z)=z^2h(z)\\), where \\(h(0)=1\\) and \\(h\\) is holomorphic near the closed disk of radius 6, with no boundary zeros. All interior zeros of \\(h\\) have modulus 2. If the boundary mean of \\(\\log|f|\\) is \\(\\log108\\), count all interior zeros of \\(f\\) with multiplicity. Enter an integer.",
      "After removing the origin zero, the mean is \\(\\log108-2\\log6=\\log3\\). Jensen gives one zero of \\(h\\); add the double zero at the origin."
    ]
  },
  "cx28.lang.ch13.q01": {
    "source": [
      "\\(e^{z^2}/(z-1)^3\\)의 유한 평면에서 극점은?",
      "지수함수는 영점이 없으므로 분모의 영점이 상쇄되지 않는다.",
      "1에서 3차 극점",
      "극점 없음",
      "0에서 2차 극점",
      "1에서 단순극점"
    ],
    "en": [
      "What are the poles of \\(e^{z^2}/(z-1)^3\\) in the finite plane?",
      "The exponential has no zeros, so the denominator zero is not canceled.",
      "A triple pole at 1",
      "No poles",
      "A double pole at 0",
      "A simple pole at 1"
    ]
  },
  "cx28.lang.ch13.q02": {
    "source": [
      "\\(\\sin z/z\\)를 원점에서 정칙 연장한 전해석함수의 원점 값은?",
      "Taylor 전개의 첫 항은 \\(z\\)이다.",
      "0",
      "1",
      "-1",
      "2"
    ],
    "en": [
      "What is the value at the origin of the entire extension of \\(\\sin z/z\\)?",
      "The first Taylor term of sine is \\(z\\).",
      "0",
      "1",
      "-1",
      "2"
    ]
  },
  "cx28.lang.ch13.q03": {
    "source": [
      "\\(f(z)=(z^2+1)^3e^z\\)의 복소평면 전체 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
      "두 근 \\(i,-i\\)가 각각 중복도 3이다."
    ],
    "en": [
      "Count all zeros of \\(f(z)=(z^2+1)^3e^z\\) in the complex plane with multiplicity. Enter an integer.",
      "The roots \\(i,-i\\) each have multiplicity 3."
    ]
  },
  "cx28.lang.ch13.q04": {
    "source": [
      "\\(f(z)=e^{z^4}\\)에 대해 \\(M(r)=\\max_{|z|=r}|f(z)|\\)라 하자. \\(\\log M(2)\\)를 구하라. 답은 정수로 입력하라.",
      "실수 양의 반지름에서 \\(\\operatorname{Re}(z^4)=r^4\\)가 최대이다."
    ],
    "en": [
      "For \\(f(z)=e^{z^4}\\), let \\(M(r)=\\max_{|z|=r}|f(z)|\\). Find \\(\\log M(2)\\). Enter an integer.",
      "The maximum of \\(\\operatorname{Re}(z^4)\\) is \\(r^4\\), attained on the positive real axis."
    ]
  },
  "cx28.lang.ch13.q05": {
    "source": [
      "영점이 없는 모든 전해석함수는 어떤 전해석함수 \\(g\\)에 대해 \\(e^g\\)로 표현된다.",
      "단일연결 평면에서 \\(f'/f\\)의 원시함수를 취하고 상수를 조정한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every zero-free entire function can be written as \\(e^g\\) for some entire function \\(g\\).",
      "Take a primitive of \\(f'/f\\) on the simply connected plane and adjust its additive constant.",
      "True",
      "False"
    ]
  },
  "cx28.lang.ch13.q06": {
    "source": [
      "전해석함수 \\(f\\)가 \\(|f(z)|\\le C(1+|z|^{5/2})\\)를 만족하며 \\(f(0)=f(1)=f(2)=0\\)이다. 무엇이 성립하는가?",
      "Cauchy 추정으로 3차 이상 Taylor 계수가 모두 0이다. 차수 2 이하 다항식의 서로 다른 세 영점은 항등적 소멸을 강제한다.",
      "\\(f(z)=z(z-1)(z-2)\\)",
      "\\(f(z)=e^z\\)",
      "차수 2인 다항식이다.",
      "\\(f\\equiv0\\)"
    ],
    "en": [
      "An entire function satisfies \\(|f(z)|\\le C(1+|z|^{5/2})\\) and \\(f(0)=f(1)=f(2)=0\\). What follows?",
      "Cauchy estimates kill all Taylor coefficients of degree at least 3. A polynomial of degree at most 2 with three distinct zeros vanishes identically.",
      "\\(f(z)=z(z-1)(z-2)\\)",
      "\\(f(z)=e^z\\)",
      "It is a polynomial of degree 2.",
      "\\(f\\equiv0\\)"
    ]
  },
  "cx28.lang.ch13.q07": {
    "source": [
      "유리형 함수 \\(f\\)의 유일한 극점은 0의 2차 극점이고 주부분은 \\(3/z^2-1/z\\)이다. 무한대에서 \\(f\\to2\\)이면 무엇인가?",
      "주부분을 빼면 전해석함수이며 무한대에서 2로 수렴한다. Liouville 정리로 상수 2이다.",
      "\\(3/z^2-1/z\\)",
      "\\(2+3/z^2-1/z\\)",
      "\\(2+3/z^2+1/z\\)",
      "\\(2+3/z\\)"
    ],
    "en": [
      "A meromorphic function has only one pole, of order 2 at 0, with principal part \\(3/z^2-1/z\\). If \\(f\\to2\\) at infinity, which is it?",
      "Subtract the principal part to obtain an entire function tending to 2 at infinity. Liouville’s theorem makes it constant 2.",
      "\\(3/z^2-1/z\\)",
      "\\(2+3/z^2-1/z\\)",
      "\\(2+3/z^2+1/z\\)",
      "\\(2+3/z\\)"
    ]
  },
  "cx28.lang.ch13.q08": {
    "source": [
      "영점이 없는 전해석함수 \\(f\\)가 유한 위수 \\(\\rho<2\\)를 가지며 \\(f(0)=1\\), \\(f'(0)=0\\)이다. 가능한 함수는?",
      "Hadamard 인수분해로 \\(f=e^{az+b}\\)이다. 두 초기 조건으로 \\(e^b=1\\), \\(a=0\\)이다.",
      "\\(e^z\\)",
      "\\(e^{z^2}\\)",
      "\\(1\\)",
      "\\(1+z^2\\)"
    ],
    "en": [
      "A zero-free entire function has finite order \\(\\rho<2\\), with \\(f(0)=1\\) and \\(f'(0)=0\\). Which function is possible?",
      "Hadamard factorization gives \\(f=e^{az+b}\\). The initial conditions imply \\(e^b=1\\) and \\(a=0\\).",
      "\\(e^z\\)",
      "\\(e^{z^2}\\)",
      "\\(1\\)",
      "\\(1+z^2\\)"
    ]
  },
  "cx28.lang.ch13.q09": {
    "source": [
      "복소평면의 유리형 함수 \\(f\\)는 \\(1,-1\\)에 단순극점이 있고 그 밖의 극점은 없다. 무한대에서 \\(f(z)-z^2\\to0\\)이며 \\(f(0)=2\\), \\(f'(0)=-4\\)이면 \\(f(2)\\)를 구하라. 답은 정수로 입력하라.",
      "두 주부분과 \\(z^2\\)을 빼면 전해석함수이며 무한대에서 \\(0\\)으로 수렴하므로 항등적으로 \\(0\\)이다. \\(f=z^2+A/(z-1)+B/(z+1)\\)로 쓰면 \\(-A+B=2\\), \\(-A-B=-4\\)여서 \\(A=1,B=3\\)이다. 따라서 \\(f(2)=6\\)이다."
    ],
    "en": [
      "Let \\(f\\) be meromorphic on \\(\\mathbb C\\) with simple poles at \\(1\\) and \\(-1\\), no other poles, and \\(f(z)-z^2\\to0\\) at infinity. If \\(f(0)=2\\) and \\(f'(0)=-4\\), find \\(f(2)\\). Enter an integer.",
      "Subtract the two principal parts and \\(z^2\\); the remainder is entire and tends to zero, so it vanishes. Write \\(f=z^2+A/(z-1)+B/(z+1)\\). Then \\(-A+B=2\\) and \\(-A-B=-4\\), so \\(A=1,B=3\\), giving \\(f(2)=6\\)."
    ]
  }
});
