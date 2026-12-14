// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx30.gamelin.ch03.q01": {
    "source": [
      "\\(u=x^2-y^2\\)의 조화켤레 중 원점에서 0인 것은?",
      "Cauchy–Riemann 방정식에서 \\(v_x=2y, v_y=2x\\)이므로 \\(v=2xy\\)이다.",
      "\\(-2xy\\)",
      "\\(2xy\\)",
      "\\(x^2+y^2\\)",
      "\\(xy\\)"
    ],
    "en": [
      "Which harmonic conjugate of \\(u=x^2-y^2\\) vanishes at the origin?",
      "The Cauchy–Riemann equations give \\(v_x=2y, v_y=2x\\), hence \\(v=2xy\\).",
      "\\(-2xy\\)",
      "\\(2xy\\)",
      "\\(x^2+y^2\\)",
      "\\(xy\\)"
    ]
  },
  "cx30.gamelin.ch03.q02": {
    "source": [
      "\\(\\gamma(t)=t+it^2\\), \\(0\\le t\\le1\\)일 때 \\(\\operatorname{Re}\\int_\\gamma 6z\\,dz\\)를 구하라. 답은 정수로 입력하라.",
      "원시함수는 \\(3z^2\\)이고 끝점에서의 차는 \\(6i\\)이다."
    ],
    "en": [
      "For \\(\\gamma(t)=t+it^2\\), \\(0\\le t\\le1\\), find \\(\\operatorname{Re}\\int_\\gamma 6z\\,dz\\). Enter an integer.",
      "The primitive is \\(3z^2\\); its endpoint difference is \\(6i\\)."
    ]
  },
  "cx30.gamelin.ch03.q03": {
    "source": [
      "\\(u=x^2+ay^2+3x\\)가 조화함수일 조건은?",
      "라플라시안은 \\(2+2a\\)이다.",
      "0",
      "1",
      "-1",
      "-2"
    ],
    "en": [
      "For which value is \\(u=x^2+ay^2+3x\\) harmonic?",
      "The Laplacian is \\(2+2a\\).",
      "0",
      "1",
      "-1",
      "-2"
    ]
  },
  "cx30.gamelin.ch03.q04": {
    "source": [
      "\\(u=\\operatorname{Re}(z^3)\\)의 단위원 위 최댓값과 최솟값의 차를 구하라. 답은 정수로 입력하라.",
      "경계값은 \\(\\cos(3t)\\)이므로 양 극값은 1과 -1이다."
    ],
    "en": [
      "Find the difference between the maximum and minimum of \\(u=\\operatorname{Re}(z^3)\\) on the unit circle. Enter an integer.",
      "The boundary values are \\(\\cos(3t)\\), with extrema 1 and -1."
    ]
  },
  "cx30.gamelin.ch03.q05": {
    "source": [
      "단위원판에서 조화함수 \\(u\\)가 연속적으로 경계까지 연장되고 경계값이 \\(4+2\\cos t\\)이다. \\(u(0)\\)은?",
      "평균값 성질과 코사인의 평균 0을 적용한다.",
      "0",
      "2",
      "6",
      "4"
    ],
    "en": [
      "A harmonic function \\(u\\) on the unit disk extends continuously to the boundary with values \\(4+2\\cos t\\). What is \\(u(0)\\)?",
      "Apply the mean-value property and the zero average of cosine.",
      "0",
      "2",
      "6",
      "4"
    ]
  },
  "cx30.gamelin.ch03.q06": {
    "source": [
      "\\(1<|z|<3\\)에서 \\(u=\\log|z|\\)의 전역 조화켤레가 존재하지 않는 이유는?",
      "켤레의 미분형식 \\(-u_y dx+u_x dy\\)는 반지름 2인 양의 방향 원에서 적분값 \\(2\\pi\\)를 갖는다.",
      "조화함수가 아니므로",
      "닫힌 곡선에서 켤레 미분형식의 적분이 0이 아니므로",
      "국소 켤레도 없으므로",
      "경계에서 발산하므로"
    ],
    "en": [
      "Why does \\(u=\\log|z|\\) have no global harmonic conjugate on \\(1<|z|<3\\)?",
      "The conjugate differential \\(-u_y dx+u_x dy\\) has integral \\(2\\pi\\) around the positively oriented circle of radius 2.",
      "It is not harmonic",
      "The conjugate differential has a nonzero period",
      "It has no local conjugate",
      "It diverges at the boundary"
    ]
  },
  "cx30.gamelin.ch03.q07": {
    "source": [
      "\\(D=\\mathbb C\\setminus\\{0,1\\}\\)에서 \\(u=a\\log|z|+3\\log|z-1|\\)이다. 두 점을 모두 한 번씩 양의 방향으로 감는 곡선에서 켤레 미분형식의 적분이 0일 때 정수 \\(a\\)를 구하라.",
      "각 로그 항의 주기는 감김수에 \\(2\\pi\\)를 곱한 값이다. 따라서 \\(2\\pi(a+3)=0\\)이다. 개별 구멍의 주기는 여전히 0이 아니다."
    ],
    "en": [
      "On \\(D=\\mathbb C\\setminus\\{0,1\\}\\), let \\(u=a\\log|z|+3\\log|z-1|\\). Find the integer \\(a\\) for which the conjugate differential has zero integral on a curve winding once positively around both points.",
      "Each logarithmic term contributes \\(2\\pi\\) times its winding number. Thus \\(2\\pi(a+3)=0\\). The individual periods remain nonzero."
    ]
  },
  "cx30.gamelin.ch03.q08": {
    "source": [
      "\\(D=\\{z:|z-1/2|>1\\}\\)에서 \\(u=\\operatorname{Re}(1/z)+2\\log|z|+b\\log|z-1|\\), \\(b\\in\\mathbb R\\)이다. 전역 조화켤레의 존재 조건은?",
      "첫 항의 켤레 미분은 완전미분이다. 제외된 원판 안의 두 점에 대한 모든 닫힌 곡선의 감김수는 서로 같으므로, 켤레 미분의 주기는 \\(2\\pi(2+b)\\)에 공통 감김수를 곱한 값이다. 원판을 한 번 감는 곡선도 존재하므로 모든 주기는 정확히 \\(b=-2\\)일 때 사라진다.",
      "\\(b=-2\\)",
      "\\(b=0\\)",
      "\\(b=2\\)",
      "그런 실수는 없다"
    ],
    "en": [
      "On \\(D=\\{z:|z-1/2|>1\\}\\), let \\(u=\\operatorname{Re}(1/z)+2\\log|z|+b\\log|z-1|\\) with \\(b\\in\\mathbb R\\). When does a global harmonic conjugate exist?",
      "The first term has exact conjugate differential. Every closed curve outside the removed disk winds equally about the two points inside it; its conjugate period is \\(2\\pi(2+b)\\) times that common winding number. A curve winding once around the disk exists, so all periods vanish exactly when \\(b=-2\\).",
      "\\(b=-2\\)",
      "\\(b=0\\)",
      "\\(b=2\\)",
      "No such real number exists"
    ]
  },
  "cx30.gamelin.ch03.q09": {
    "source": [
      "연결 열린집합에서 조화함수 \\(u\\)가 내부 최댓값을 가지면, 전역 조화켤레의 존재를 가정하지 않아도 \\(u\\)는 상수이다.",
      "조화함수의 강한 최대 원리는 평균값 성질에서 따르며 전역 켤레를 요구하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a harmonic function \\(u\\) on a connected open set attains an interior maximum, it is constant even without assuming a global harmonic conjugate.",
      "The strong maximum principle for harmonic functions follows from the mean-value property and requires no global conjugate.",
      "True",
      "False"
    ]
  },
  "cx30.gamelin.ch05.q01": {
    "source": [
      "급수 \\(\\sum_{n=1}^\\infty n^2(z-1)^n/3^n\\)의 수렴반경은?",
      "계수의 n제곱근 극한은 \\(1/3\\)이다.",
      "1",
      "2",
      "3",
      "9"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n=1}^\\infty n^2(z-1)^n/3^n\\)?",
      "The nth root of the coefficient magnitude tends to \\(1/3\\).",
      "1",
      "2",
      "3",
      "9"
    ]
  },
  "cx30.gamelin.ch05.q02": {
    "source": [
      "\\(f(z)=1/(1-2z)\\)의 원점 Taylor 급수에서 \\(z^5\\)의 계수를 구하라. 답은 정수로 입력하라.",
      "기하급수의 계수는 \\(2^n\\)이다."
    ],
    "en": [
      "Find the coefficient of \\(z^5\\) in the Taylor series of \\(f(z)=1/(1-2z)\\) at zero. Enter an integer.",
      "The geometric series has coefficients \\(2^n\\)."
    ]
  },
  "cx30.gamelin.ch05.q03": {
    "source": [
      "\\(\\sum_{n=1}^\\infty z^n/n\\)은 \\(z=-1\\)에서 어떻게 수렴하는가?",
      "교대급수 판정으로 수렴하지만 절댓값 급수는 조화급수이다.",
      "절대수렴",
      "조건수렴",
      "발산",
      "유한합"
    ],
    "en": [
      "How does \\(\\sum_{n=1}^\\infty z^n/n\\) converge at \\(z=-1\\)?",
      "The alternating series test gives convergence, but the absolute series is harmonic.",
      "Absolutely",
      "Conditionally",
      "Diverges",
      "Terminates"
    ]
  },
  "cx30.gamelin.ch05.q04": {
    "source": [
      "\\(f(z)=\\sum_{n=0}^\\infty (n+1)z^n\\)일 때 \\(f^{(3)}(0)\\)을 구하라. 답은 정수로 입력하라.",
      "3차 계수 4에 \\(3!\\)을 곱한다."
    ],
    "en": [
      "For \\(f(z)=\\sum_{n=0}^\\infty (n+1)z^n\\), find \\(f^{(3)}(0)\\). Enter an integer.",
      "Multiply the third coefficient, 4, by \\(3!\\)."
    ]
  },
  "cx30.gamelin.ch05.q05": {
    "source": [
      "\\(\\sum_{n=0}^\\infty z^{2n}\\)의 합이 정칙인 최대 원점 중심 열린 원판은?",
      "합은 \\(1/(1-z^2)\\)이고 가장 가까운 극점은 \\(\\pm1\\)이다.",
      "\\(|z|<1\\)",
      "\\(|z|<2\\)",
      "\\(|z|<1/2\\)",
      "\\(\\mathbb C\\)"
    ],
    "en": [
      "What is the largest open disk centered at zero on which the sum of \\(\\sum_{n=0}^\\infty z^{2n}\\) is holomorphic?",
      "The sum is \\(1/(1-z^2)\\), with nearest poles at \\(\\pm1\\).",
      "\\(|z|<1\\)",
      "\\(|z|<2\\)",
      "\\(|z|<1/2\\)",
      "\\(\\mathbb C\\)"
    ]
  },
  "cx30.gamelin.ch05.q06": {
    "source": [
      "\\(f(z)=\\sum_{n=1}^\\infty z^n/n^2\\)에 관한 옳은 설명은?",
      "닫힌 단위원판에서 Weierstrass M 판정으로 균등수렴한다. 그러나 \\(f\\)가 1 근방에서 정칙 연장된다면 도함수가 유계여야 하는데 \\(f'(r)=\\sum r^{n-1}/n\\)은 \\(r\\uparrow1\\)에서 발산한다.",
      "닫힌 원판에서 균등수렴하지 않는다",
      "1에서 급수가 발산한다",
      "닫힌 원판에서 연속이지만 1 근방으로 정칙 연장할 수 없다",
      "수렴반경이 1보다 크다"
    ],
    "en": [
      "Which statement about \\(f(z)=\\sum_{n=1}^\\infty z^n/n^2\\) is correct?",
      "The Weierstrass M-test gives uniform convergence on the closed unit disk. A holomorphic extension near 1 would have bounded derivative there, but \\(f'(r)=\\sum r^{n-1}/n\\) diverges as \\(r\\uparrow1\\).",
      "It does not converge uniformly on the closed disk",
      "The series diverges at 1",
      "It is continuous on the closed disk but has no holomorphic extension near 1",
      "Its radius exceeds 1"
    ]
  },
  "cx30.gamelin.ch05.q07": {
    "source": [
      "\\(f(z)=z^2/(1-z^2)^2+z^3/(1-z^3)^2-1/(1-z^6)^2\\)의 원점 Taylor 급수에서 처음 12개 계수(\\(z^0\\)부터 \\(z^{11}\\)까지) 중 0이 아닌 것은 몇 개인가? 답은 정수로 입력하라.",
      "첫 두 항의 지수는 각각 양의 짝수와 양의 3의 배수이며 계수는 해당 배수의 몫이다. 마지막 항은 상수항 \\(-1\\)과 6차 항 \\(-2\\)에만 기여한다. 6차 항의 합은 \\(3+2-2=3\\)이고 0이 아닌 차수는 \\(0,2,3,4,6,8,9,10\\)이다."
    ],
    "en": [
      "In the Taylor series of \\(f(z)=z^2/(1-z^2)^2+z^3/(1-z^3)^2-1/(1-z^6)^2\\) at zero, how many of the first 12 coefficients (from \\(z^0\\) through \\(z^{11}\\)) are nonzero? Enter an integer.",
      "The first two terms have nonzero coefficients at positive multiples of 2 and 3, respectively, with each coefficient the corresponding quotient. The last term contributes only at degrees 0 and 6, with coefficients \\(-1\\) and \\(-2\\). The degree-six coefficient is \\(3+2-2=3\\), leaving the nonzero degrees \\(0,2,3,4,6,8,9,10\\)."
    ]
  },
  "cx30.gamelin.ch05.q08": {
    "source": [
      "\\(f(z)=(z^2+az+b)/((z^2-2z+2)(z-3))\\), \\(a,b\\in\\mathbb R\\)이다. 원점 Taylor 급수의 수렴반경이 \\(3\\)인 쌍 \\((a,b)\\)는?",
      "거리 \\(\\sqrt2\\)인 두 극점 \\(1\\pm i\\)를 모두 제거해야 한다. 최고차항 계수가 1인 분자는 따라서 \\(z^2-2z+2\\)이다. 이 경우 \\(3\\)의 극점은 남는다.",
      "\\((2,2)\\)",
      "\\((-2,1)\\)",
      "\\((-4,3)\\)",
      "\\((-2,2)\\)"
    ],
    "en": [
      "For \\(f(z)=(z^2+az+b)/((z^2-2z+2)(z-3))\\) with \\(a,b\\in\\mathbb R\\), which pair \\((a,b)\\) makes the radius of the Taylor series at zero equal to \\(3\\)?",
      "Both poles \\(1\\pm i\\) at distance \\(\\sqrt2\\) must be removed. The monic numerator must therefore be \\(z^2-2z+2\\). Then the pole at \\(3\\) remains.",
      "\\((2,2)\\)",
      "\\((-2,1)\\)",
      "\\((-4,3)\\)",
      "\\((-2,2)\\)"
    ]
  },
  "cx30.gamelin.ch05.q09": {
    "source": [
      "원점 Taylor 급수의 수렴반경이 1이면 그 합은 단위원의 모든 점에서 정칙 연장이 불가능하다.",
      "반례는 \\(\\sum_{n=0}^\\infty z^n=1/(1-z)\\)이다. 1 이외의 모든 경계점 근방에서 정칙 연장된다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a Taylor series centered at zero has radius 1, its sum cannot extend holomorphically near any point of the unit circle.",
      "A counterexample is \\(\\sum_{n=0}^\\infty z^n=1/(1-z)\\), which extends holomorphically near every boundary point except 1.",
      "True",
      "False"
    ]
  }
});
