// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mt32.rudin.ch16.q01": {
    "source": [
      "\\(1/(1-z)\\)의 원점 Taylor 급수의 수렴반경은?",
      "가장 가까운 특이점은 \\(1\\)이다.",
      "0",
      "1",
      "2",
      "무한대"
    ],
    "en": [
      "What is the radius of convergence of the Taylor series of \\(1/(1-z)\\) at zero?",
      "The nearest singularity is \\(1\\).",
      "0",
      "1",
      "2",
      "Infinity"
    ]
  },
  "mt32.rudin.ch16.q02": {
    "source": [
      "\\(\\sum_{n\\ge0}z^{2n}\\)이 원점 근방에서 정의하는 함수를 정칙 유리함수로 연장할 수 있는 최대 영역은?",
      "기하급수의 합은 \\(1/(1-z^2)\\)이고 극점은 \\(\\pm1\\)뿐이다.",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{1\\}\\)",
      "\\(\\mathbb C\\setminus\\{-1,1\\}\\)",
      "\\(\\{|z|<1\\}\\)"
    ],
    "en": [
      "What is the largest domain containing \\(0\\) on which the germ \\(\\sum_{n\\ge0}z^{2n}\\) extends as a holomorphic rational function?",
      "Summing the geometric series gives \\(1/(1-z^2)\\), whose only poles are \\(\\pm1\\).",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{1\\}\\)",
      "\\(\\mathbb C\\setminus\\{-1,1\\}\\)",
      "\\(\\{|z|<1\\}\\)"
    ]
  },
  "mt32.rudin.ch16.q03": {
    "source": [
      "원점에서 값이 0인 로그 \\(\\log(1+z)\\)의 함수싹을 \\(z=1\\)까지 실축을 따라 연속한다. 그 점에서 이계도함수의 4배는? 답은 정수로 입력하라.",
      "이계도함수는 \\(-1/(1+z)^2\\)이므로 답은 -1이다."
    ],
    "en": [
      "Continue the germ of \\(\\log(1+z)\\) vanishing at zero along the real axis to \\(z=1\\). What is four times its second derivative there? Enter an integer.",
      "The second derivative is \\(-1/(1+z)^2\\), giving -1."
    ]
  },
  "mt32.rudin.ch16.q04": {
    "source": [
      "\\(\\sqrt z\\)의 양의 함수싹을 1에서 시작하여 단위원을 반시계 방향으로 한 바퀴 돌면 값은?",
      "편각이 \\(2\\pi\\) 증가하여 부호가 바뀐다.",
      "-1",
      "0",
      "1",
      "2"
    ],
    "en": [
      "Continue the positive germ of \\(\\sqrt z\\) at 1 once counterclockwise along the unit circle. What is the final value?",
      "The argument increases by \\(2\\pi\\), reversing the sign.",
      "-1",
      "0",
      "1",
      "2"
    ]
  },
  "mt32.rudin.ch16.q05": {
    "source": [
      "연결 영역에서 정칙함수의 해석적 연속이 존재하면 그 영역 위에서 유일하다.",
      "원래 함수싹과 일치하므로 항등정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a single-valued holomorphic continuation to a connected domain exists, it is unique.",
      "Apply the identity theorem to the common germ.",
      "True",
      "False"
    ]
  },
  "mt32.rudin.ch16.q06": {
    "source": [
      "\\(f(z)=\\log(z-1)-\\log(z+1)\\)의 국소 함수싹을 두 점 \\(\\pm1\\)을 각각 한 번 양의 방향으로 감는 폐곡선을 따라 연속한다. 변화량은?",
      "각 로그의 변화량이 \\(2\\pi i\\)로 같아 상쇄된다.",
      "\\(4\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "0"
    ],
    "en": [
      "Continue a local germ of \\(f(z)=\\log(z-1)-\\log(z+1)\\) along a closed path winding once positively around each of \\(\\pm1\\). What is the increment?",
      "Both logarithms gain \\(2\\pi i\\), so the increments cancel.",
      "\\(4\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "0"
    ]
  },
  "mt32.rudin.ch16.q07": {
    "source": [
      "\\(f\\)가 상반원판에서 정칙이고 지름까지 연속이며 지름에서 순허수 값을 갖는다. 하반원판으로의 반사 연속은?",
      "\\(-if\\)에 Schwarz 반사원리를 적용하면 된다.",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(f(\\bar z)\\)",
      "\\(-f(\\bar z)\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic on the upper half-disk, continuous up to its diameter, and purely imaginary there. Which formula extends it to the lower half-disk?",
      "Apply Schwarz reflection to \\(-if\\).",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(f(\\bar z)\\)",
      "\\(-f(\\bar z)\\)"
    ]
  },
  "mt32.rudin.ch16.q08": {
    "source": [
      "원점 근방에서 \\(s(0)=1\\)인 \\(1-z\\)의 정칙 제곱근을 \\(s\\)라 하자. \\(h=1/(2-s)+1/(2+s)\\)는 평면 전체로 유리형 연장된다. 유일한 극점에서의 유수를 구하라. 답은 정수로 입력하라.",
      "두 분수를 합하면 \\(h=4/(4-s^2)=4/(z+3)\\)이다. 제곱근의 가지 선택이 사라지며 \\(-3\\)에서의 유수는 \\(4\\)이다."
    ],
    "en": [
      "Near \\(0\\) let \\(s\\) be the holomorphic square root of \\(1-z\\) with \\(s(0)=1\\). The germ \\(h=1/(2-s)+1/(2+s)\\) extends meromorphically to the plane. Find its residue at its only pole. Enter an integer.",
      "Combining the two fractions gives \\(h=4/(4-s^2)=4/(z+3)\\); the square-root branch cancels, and the residue at \\(-3\\) is \\(4\\)."
    ]
  },
  "mt32.rudin.ch16.q09": {
    "source": [
      "\\(f(z)=1/(z^2-1)\\)의 0에서의 함수싹을 허수축을 따라 \\(2i\\)까지 연속한다. 그 점에서 Taylor 급수 수렴반경의 제곱은? 답은 정수로 입력하라.",
      "두 극점까지의 거리가 모두 \\(\\sqrt5\\)이며 제거 불가능하다."
    ],
    "en": [
      "Continue the germ of \\(f(z)=1/(z^2-1)\\) at zero along the imaginary axis to \\(2i\\). What is the square of the new Taylor radius? Enter an integer.",
      "Both nonremovable poles are at distance \\(\\sqrt5\\)."
    ]
  },
  "mt32.rudin.ch17.q01": {
    "source": [
      "단위원판의 \\(H^2\\)에 속하는 함수는?",
      "다항식은 유계이다. 나머지는 Taylor 계수가 제곱합 가능하지 않다.",
      "\\((1-z)^{-1}\\)",
      "\\((1-z)^{-2}\\)",
      "\\(1+z^3\\)",
      "\\((1+z)^{-1}\\)"
    ],
    "en": [
      "Which function belongs to \\(H^2\\) on the unit disk?",
      "The polynomial is bounded; the other Taylor coefficient sequences are not square summable.",
      "\\((1-z)^{-1}\\)",
      "\\((1-z)^{-2}\\)",
      "\\(1+z^3\\)",
      "\\((1+z)^{-1}\\)"
    ]
  },
  "mt32.rudin.ch17.q02": {
    "source": [
      "\\(0<p<q<\\infty\\)일 때 단위원판 Hardy 공간의 포함관계는?",
      "정규화된 원주 측도에서 Hölder 부등식을 적용한다.",
      "\\(H^q\\subset H^p\\)",
      "\\(H^p\\subset H^q\\)",
      "항상 같다",
      "서로소이다"
    ],
    "en": [
      "For \\(0<p<q<\\infty\\), which inclusion holds for Hardy spaces on the unit disk?",
      "Apply Hölder’s inequality with normalized circle measure.",
      "\\(H^q\\subset H^p\\)",
      "\\(H^p\\subset H^q\\)",
      "Always equal",
      "Disjoint"
    ]
  },
  "mt32.rudin.ch17.q03": {
    "source": [
      "정규화된 Hardy 노름에 대해 \\(\\|2-z+3z^4\\|_{H^2}^2\\)는? 답은 정수로 입력하라.",
      "Parseval에 의해 \\(4+1+9=14\\)이다."
    ],
    "en": [
      "With the normalized Hardy norm, compute \\(\\|2-z+3z^4\\|_{H^2}^2\\). Enter an integer.",
      "Parseval gives \\(4+1+9=14\\)."
    ]
  },
  "mt32.rudin.ch17.q04": {
    "source": [
      "\\(B(z)=(z-a)/(1-\\bar a z)\\), \\(|a|<1\\)일 때 단위원 위의 절댓값은?",
      "단위원에서 분자와 분모의 절댓값이 같다.",
      "0",
      "\\(|a|\\)",
      "\\(1-|a|\\)",
      "1"
    ],
    "en": [
      "For \\(B(z)=(z-a)/(1-\\bar a z)\\), \\(|a|<1\\), what is its modulus on the unit circle?",
      "The numerator and denominator have equal modulus on the circle.",
      "0",
      "\\(|a|\\)",
      "\\(1-|a|\\)",
      "1"
    ]
  },
  "mt32.rudin.ch17.q05": {
    "source": [
      "모든 \\(H^2\\) 함수는 단위원판에서 유계이다.",
      "\\(\\sum_{n\\ge1}z^n/n=-\\log(1-z)\\)는 계수 제곱합이 유한하지만 실축에서 발산한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every \\(H^2\\) function is bounded on the unit disk.",
      "The coefficients of \\(\\sum_{n\\ge1}z^n/n=-\\log(1-z)\\) are square summable, but the function diverges along the real radius.",
      "True",
      "False"
    ]
  },
  "mt32.rudin.ch17.q06": {
    "source": [
      "\\(a\\)가 단위원판 안에 있다. 정규화된 \\(\\|f\\|_{H^2}\\le1\\)인 함수들의 \\(|f(a)|\\)에 대한 최적 상계는?",
      "\\(f(z)=\\sum c_nz^n\\)에 코시–슈바르츠 부등식을 적용하면 상계는 \\((\\sum|a|^{2n})^{1/2}=(1-|a|^2)^{-1/2}\\)이다. 노름이 \\(1\\)인 함수 \\(\\sqrt{1-|a|^2}/(1-\\bar a z)\\)가 등호를 달성한다.",
      "\\(1/2\\)",
      "\\((1-|a|^2)^{-1/2}\\)",
      "\\(1+2(1-|a|^2)^{-1/2}\\)",
      "\\((1-|a|^2)^{1/2}/2\\)"
    ],
    "en": [
      "Let \\(a\\) lie in the unit disk. Which upper bound for \\(|f(a)|\\) over normalized \\(\\|f\\|_{H^2}\\le1\\) is sharp?",
      "For \\(f(z)=\\sum c_nz^n\\), Cauchy–Schwarz bounds the evaluation by \\((\\sum|a|^{2n})^{1/2}=(1-|a|^2)^{-1/2}\\). Equality is attained by the normalized function \\(\\sqrt{1-|a|^2}/(1-\\bar a z)\\).",
      "\\(1/2\\)",
      "\\((1-|a|^2)^{-1/2}\\)",
      "\\(1+2(1-|a|^2)^{-1/2}\\)",
      "\\((1-|a|^2)^{1/2}/2\\)"
    ]
  },
  "mt32.rudin.ch17.q07": {
    "source": [
      "정규화된 Hardy 공간 \\(H^2\\)에서 \\((z^2-z^3)H^2\\)의 직교여공간은?",
      "\\(f=\\sum c_nz^n\\)이 각 \\(z^{n+2}-z^{n+3}\\)에 직교하면 모든 \\(n\\ge0\\)에서 \\(c_{n+2}=c_{n+3}\\)이다. 제곱합이 유한하므로 이 상수 꼬리는 영이다. 역으로 \\(1,z\\)는 주어진 부분공간에 직교한다.",
      "\\(\\{0\\}\\)",
      "\\(\\operatorname{span}\\{1\\}\\)",
      "\\(\\operatorname{span}\\{1,z\\}\\)",
      "\\(z^2 H^2\\)"
    ],
    "en": [
      "Which subspace is the orthogonal complement of \\((z^2-z^3)H^2\\) in the normalized Hardy space \\(H^2\\)?",
      "If \\(f=\\sum c_nz^n\\) is orthogonal to each \\(z^{n+2}-z^{n+3}\\), then \\(c_{n+2}=c_{n+3}\\) for all \\(n\\ge0\\). Square summability forces the constant tail to vanish. Conversely, \\(1,z\\) are orthogonal to the given subspace.",
      "\\(\\{0\\}\\)",
      "\\(\\operatorname{span}\\{1\\}\\)",
      "\\(\\operatorname{span}\\{1,z\\}\\)",
      "\\(z^2 H^2\\)"
    ]
  },
  "mt32.rudin.ch17.q08": {
    "source": [
      "\\(f\\in H^2\\), \\(f(0)=2\\), \\(f(1/2)=0\\)일 때 정규화된 \\(\\|f\\|_{H^2}^2\\)의 최솟값은? 답은 정수로 입력하라.",
      "Blaschke 인자 \\(B=(z-1/2)/(1-z/2)\\)로 나누면 \\(g=f/B\\in H^2\\), 노름은 같고 \\(g(0)=-4\\)이다. Parseval로 하한 16, 상수 \\(g=-4\\)에서 달성된다."
    ],
    "en": [
      "Among \\(f\\in H^2\\) satisfying \\(f(0)=2\\) and \\(f(1/2)=0\\), find the minimum normalized \\(\\|f\\|_{H^2}^2\\). Enter an integer.",
      "Divide by the Blaschke factor \\(B=(z-1/2)/(1-z/2)\\). Then \\(g=f/B\\in H^2\\) has the same norm and \\(g(0)=-4\\). Parseval gives 16, attained by \\(g=-4\\)."
    ]
  },
  "mt32.rudin.ch17.q09": {
    "source": [
      "\\(f(z)=1/(1-z/2)\\)이고 \\(P\\)는 \\(H^2\\)에서 차수 1 이하 다항식 공간으로의 직교사영이다. \\(48\\|f-Pf\\|_{H^2}^2\\)는? 답은 정수로 입력하라.",
      "직교 단항식 기저에서 꼬리 제곱합은 \\(\\sum_{n=2}^\\infty4^{-n}=1/12\\)이다."
    ],
    "en": [
      "Let \\(f(z)=1/(1-z/2)\\) and let \\(P\\) be the orthogonal projection in \\(H^2\\) onto polynomials of degree at most 1. Compute \\(48\\|f-Pf\\|_{H^2}^2\\). Enter an integer.",
      "In the orthonormal monomial basis the squared tail is \\(\\sum_{n=2}^\\infty4^{-n}=1/12\\)."
    ]
  }
});
