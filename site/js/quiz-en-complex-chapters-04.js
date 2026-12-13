// English presentation for the Marshall chapter battles.
'use strict';
MA.quizEnglish.register({
  "complex-marshall-01.ch07.q01": {
    "source": [
      "함수 \\(u(x,y)=3x^2+axy-3y^2+2x\\)가 주어져 있다. 이 함수가 평면 전체에서 조화함수가 되도록 하는 실수 \\(a\\)의 집합은?",
      "\\(u_{xx}=6\\), \\(u_{yy}=-6\\)이므로 모든 실수 \\(a\\)에 대해 \\(\\Delta u=0\\)이다. 혼합항 \\(axy\\)는 라플라시안에 기여하지 않는다.",
      "\\(\\{0\\}\\)",
      "\\(\\{-3,3\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "Let \\(u(x,y)=3x^2+axy-3y^2+2x\\). What is the set of real values of \\(a\\) for which \\(u\\) is harmonic on the entire plane?",
      "Since \\(u_{xx}=6\\) and \\(u_{yy}=-6\\), we have \\(\\Delta u=0\\) for every real \\(a\\). The mixed term \\(axy\\) makes no contribution to the Laplacian.",
      "\\(\\{0\\}\\)",
      "\\(\\{-3,3\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "complex-marshall-01.ch07.q02": {
    "source": [
      "실함수 \\(u\\)가 닫힌 단위원판의 근방에서 조화함수이고, 단위원 위에서 \\(u(e^{it})=7+4\\cos t-3\\sin(2t)\\)를 만족한다. \\(u(0)\\)의 값을 구하여라.",
      "평균값 성질에 의해 \\(u(0)=\\frac{1}{2\\pi}\\int_0^{2\\pi}u(e^{it})\\,dt\\)이다. 두 삼각함수 항의 평균은 모두 0이므로 상수항 7만 남는다."
    ],
    "en": [
      "Let \\(u\\) be a real-valued harmonic function on a neighborhood of the closed unit disk satisfying \\(u(e^{it})=7+4\\cos t-3\\sin(2t)\\) on the unit circle. Find \\(u(0)\\).",
      "By the mean value property, \\(u(0)=\\frac{1}{2\\pi}\\int_0^{2\\pi}u(e^{it})\\,dt\\). Both trigonometric terms have zero average, leaving the constant term 7."
    ]
  },
  "complex-marshall-01.ch07.q03": {
    "source": [
      "단위원판에서 조화이고 닫힌 단위원판에서 연속인 실함수 \\(u\\)가 경계조건 \\(u(e^{it})=2+\\cos(2t)\\)를 만족한다. 극좌표에서 \\(u(re^{it})\\)는 무엇인가?",
      "\\(r^2\\cos(2t)=\\operatorname{Re}(z^2)\\)는 조화함수이고 주어진 경계값을 만족한다. 디리클레 문제의 유일성에 의해 정답은 \\(2+r^2\\cos(2t)\\)이다. 다른 보기의 비상수항은 원점을 제외한 영역에서도 일반적으로 라플라시안이 0이 아니다.",
      "\\(2+r\\cos(2t)\\)",
      "\\(2+r^2\\cos(2t)\\)",
      "\\(2+r^3\\cos(2t)\\)",
      "\\(2+r^4\\cos(2t)\\)"
    ],
    "en": [
      "Let \\(u\\) be a real-valued function harmonic in the unit disk and continuous on its closure, with boundary values \\(u(e^{it})=2+\\cos(2t)\\). What is \\(u(re^{it})\\) in polar coordinates?",
      "The function \\(r^2\\cos(2t)=\\operatorname{Re}(z^2)\\) is harmonic and gives the required boundary data. Uniqueness of the Dirichlet problem yields \\(2+r^2\\cos(2t)\\). The nonconstant terms in the other choices do not have identically zero Laplacian even away from the origin.",
      "\\(2+r\\cos(2t)\\)",
      "\\(2+r^2\\cos(2t)\\)",
      "\\(2+r^3\\cos(2t)\\)",
      "\\(2+r^4\\cos(2t)\\)"
    ]
  },
  "complex-marshall-01.ch07.q04": {
    "source": [
      "실함수 \\(u\\)가 단위원판에서 조화이고 \\(u\\geq0\\)이며 \\(u(0)=0\\)이면, 반드시 \\(u\\equiv0\\)이다.",
      "원점을 중심으로 하는 임의의 반지름 \\(0<r<1\\)인 원에서 \\(u\\)의 평균은 0이다. 연속인 비음수 함수의 평균이 0이므로 그 원 위에서 \\(u\\)는 항등적으로 0이다. 모든 반지름에 적용하면 원판 전체에서 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a real-valued function \\(u\\) is harmonic in the unit disk, satisfies \\(u\\geq0\\), and has \\(u(0)=0\\), then necessarily \\(u\\equiv0\\).",
      "On every circle centered at the origin with radius \\(0<r<1\\), the average of \\(u\\) is zero. A continuous nonnegative function with zero average must vanish everywhere on that circle. Varying the radius proves the assertion throughout the disk.",
      "True",
      "False"
    ]
  },
  "complex-marshall-01.ch07.q05": {
    "source": [
      "평면 전체에서 조화인 함수 \\(u(x,y)=x^3-3xy^2\\)의 조화켤레를 \\(v\\)라 하자. 즉, \\(u+iv\\)가 정칙이고 \\(v(0,0)=0\\)이다. \\(v(2,1)\\)을 구하여라.",
      "코시–리만 방정식에서 \\(v_y=3x^2-3y^2\\), \\(v_x=6xy\\)이다. 정규화 조건을 적용하면 \\(v(x,y)=3x^2y-y^3\\)이고, 따라서 \\(v(2,1)=12-1=11\\)이다."
    ],
    "en": [
      "Let \\(v\\) be the harmonic conjugate of the entire harmonic function \\(u(x,y)=x^3-3xy^2\\), so that \\(u+iv\\) is holomorphic and \\(v(0,0)=0\\). Find \\(v(2,1)\\).",
      "The Cauchy–Riemann equations give \\(v_y=3x^2-3y^2\\) and \\(v_x=6xy\\). The normalization yields \\(v(x,y)=3x^2y-y^3\\), hence \\(v(2,1)=12-1=11\\)."
    ]
  },
  "complex-marshall-01.ch07.q06": {
    "source": [
      "실함수 \\(u\\)가 단위원판에서 조화이고 닫힌 단위원판에서 연속이다. 경계에서 \\(u(e^{it})=a+b\\cos t+c\\cos(2t)\\)이며 \\(a,b,c\\in\\mathbb R\\)이다. 추가로 \\(u(0)=2\\), \\(u(1/2)=4\\), \\(u(-1/2)=3\\)을 만족한다. 경계값 함수는 무엇인가?",
      "디리클레 문제의 유일성으로 \\(u(re^{it})=a+br\\cos t+cr^2\\cos(2t)\\)이다. 원점에서 \\(a=2\\)를 얻는다. 나머지 두 조건의 차를 취하면 \\(b=1\\), 합을 취하면 \\(4+c/2=7\\)이므로 \\(c=6\\)이다.",
      "\\(2+\\cos t+3\\cos(2t)\\)",
      "\\(2-\\cos t+6\\cos(2t)\\)",
      "\\(2+2\\cos t+6\\cos(2t)\\)",
      "\\(2+\\cos t+6\\cos(2t)\\)"
    ],
    "en": [
      "Let \\(u\\) be real-valued, harmonic in the unit disk, and continuous on its closure. Its boundary values have the form \\(u(e^{it})=a+b\\cos t+c\\cos(2t)\\), where \\(a,b,c\\in\\mathbb R\\). Suppose additionally that \\(u(0)=2\\), \\(u(1/2)=4\\), and \\(u(-1/2)=3\\). Determine the boundary function.",
      "Uniqueness of the Dirichlet problem gives \\(u(re^{it})=a+br\\cos t+cr^2\\cos(2t)\\). Evaluation at the origin gives \\(a=2\\). Subtracting the remaining two equations yields \\(b=1\\), while adding them gives \\(4+c/2=7\\), hence \\(c=6\\).",
      "\\(2+\\cos t+3\\cos(2t)\\)",
      "\\(2-\\cos t+6\\cos(2t)\\)",
      "\\(2+2\\cos t+6\\cos(2t)\\)",
      "\\(2+\\cos t+6\\cos(2t)\\)"
    ]
  },
  "complex-marshall-01.ch07.q07": {
    "source": [
      "뚫린 단위원판 \\(D^*=\\{z:0<|z|<1\\}\\)에서 \\(u_a(z)=a\\log|z|+\\operatorname{Re}(z^2)\\)를 정의한다. \\(a\\)는 실수이다. \\(D^*\\) 전체에서 단일값 조화켤레를 갖는 것과 원점까지 조화함수로 확장되는 것을 비교한 설명 중 옳은 것은?",
      "조화켤레가 존재하려면 정칙함수의 도함수 \\(a/z+2z\\)가 원시함수를 가져야 한다. 원점을 한 번 도는 양의 방향 원에 대한 적분은 \\(2\\pi ia\\)이므로 이는 \\(a=0\\)일 때에만 가능하다. 또한 \\(a\\neq0\\)이면 로그항이 원점에서 발산하므로 조화 확장이 불가능하다. \\(a=0\\)이면 두 성질이 모두 성립한다.",
      "두 성질 모두 \\(a=0\\)일 때에만 성립한다.",
      "조화켤레는 모든 \\(a\\)에 대해 존재하지만 조화 확장은 \\(a=0\\)일 때에만 가능하다.",
      "조화 확장은 모든 \\(a\\)에 대해 가능하지만 조화켤레는 \\(a=0\\)일 때에만 존재한다.",
      "두 성질 모두 \\(a\\neq0\\)일 때에만 성립한다."
    ],
    "en": [
      "On the punctured unit disk \\(D^*=\\{z:0<|z|<1\\}\\), define \\(u_a(z)=a\\log|z|+\\operatorname{Re}(z^2)\\), where \\(a\\) is real. Which statement correctly compares the existence of a single-valued harmonic conjugate on all of \\(D^*\\) with harmonic extendibility across the origin?",
      "A harmonic conjugate exists precisely when the holomorphic derivative \\(a/z+2z\\) has a primitive. Its integral around a positively oriented circle enclosing the origin is \\(2\\pi ia\\), so this is possible exactly when \\(a=0\\). If \\(a\\neq0\\), the logarithmic term diverges at the origin, preventing harmonic extension. Both properties hold when \\(a=0\\).",
      "Both properties hold exactly when \\(a=0\\).",
      "A harmonic conjugate exists for every \\(a\\), but harmonic extension is possible only when \\(a=0\\).",
      "Harmonic extension is possible for every \\(a\\), but a harmonic conjugate exists only when \\(a=0\\).",
      "Both properties hold exactly when \\(a\\neq0\\)."
    ]
  },
  "complex-marshall-01.ch07.q08": {
    "source": [
      "열린 단위원판에서 양의 조화함수 \\(u\\)가 \\(u(0)=3\\)을 만족한다. 가능한 \\(u(1/2)\\)의 최댓값은?",
      "하르나크 부등식으로 \\(u(1/2)\\le ((1+1/2)/(1-1/2))u(0)=9\\)이다. 함수 \\(u(z)=3\\operatorname{Re}((1+z)/(1-z))\\)는 단위원판에서 양의 조화함수이고 등호를 달성한다."
    ],
    "en": [
      "Let \\(u\\) be a positive harmonic function on the open unit disk with \\(u(0)=3\\). What is the largest possible value of \\(u(1/2)\\)?",
      "Harnack’s inequality gives \\(u(1/2)\\le ((1+1/2)/(1-1/2))u(0)=9\\). The positive harmonic function \\(u(z)=3\\operatorname{Re}((1+z)/(1-z))\\) attains equality."
    ]
  },
  "complex-marshall-01.ch07.q09": {
    "source": [
      "단위원판 \\(D\\)에서 조화이고 \\(\\overline D\\setminus\\{1\\}\\)에서 연속인 실함수 \\(u\\)가 \\(\\partial D\\setminus\\{1\\}\\)에서 0이다. 원판 내부에서의 유계성은 가정하지 않는다. 가능한 함수들에 관한 설명 중 옳은 것은?",
      "\\(P(z)=\\operatorname{Re}\\frac{1+z}{1-z}=\\frac{1-|z|^2}{|1-z|^2}\\)는 원판 내부에서 양의 조화함수이며, 1을 제외한 경계에서 연속적으로 0이 된다. 따라서 모든 실수 \\(c\\)에 대해 \\(cP\\)가 조건을 만족한다. 반면 유계인 해는 푸아송 표현의 유계수렴 또는 지배수렴을 적용하면 0이어야 한다. 실제로 고정된 내부점에서 반지름 \\(r\\)인 원의 푸아송 공식을 적용한 뒤 \\(r\\to1\\)로 보내면 경계 적분이 0으로 수렴한다.",
      "영함수만 가능하다.",
      "비영 해는 존재하지만 모두 원판 내부에서 유계이다.",
      "서로 다른 해가 무한히 많으며, 유계인 해는 영함수뿐이다.",
      "모든 해는 원판 내부에서 비음수이다."
    ],
    "en": [
      "Let \\(D\\) be the unit disk. A real-valued function \\(u\\) is harmonic in \\(D\\), continuous on \\(\\overline D\\setminus\\{1\\}\\), and zero on \\(\\partial D\\setminus\\{1\\}\\). No boundedness assumption is imposed inside the disk. Which statement about the possible functions is correct?",
      "The function \\(P(z)=\\operatorname{Re}\\frac{1+z}{1-z}=\\frac{1-|z|^2}{|1-z|^2}\\) is positive and harmonic in the disk and extends continuously to zero at every boundary point except 1. Thus \\(cP\\) satisfies the conditions for every real \\(c\\). On the other hand, any bounded solution must vanish by dominated convergence in the Poisson representation. Apply the Poisson formula on circles of radius \\(r\\) at a fixed interior point and let \\(r\\to1\\); the boundary integral converges to zero.",
      "Only the zero function is possible.",
      "Nonzero solutions exist, but all of them are bounded inside the disk.",
      "There are infinitely many distinct solutions, and the zero function is the only bounded solution.",
      "Every solution is nonnegative inside the disk."
    ]
  },
  "complex-marshall-01.ch08.q01": {
    "source": [
      "영역 \\(\\Omega\\)에서 실함수 \\(u\\in C^2(\\Omega)\\)가 정의되어 있고, \\(f:G\\to\\Omega\\)는 등각사상이다. 합성함수 \\(u\\circ f\\)의 라플라시안에 대한 올바른 변환 공식은?",
      "연쇄법칙과 코시–리만 방정식을 적용하면 \\(f\\)의 실수 야코비 행렬은 회전과 \\(|f'|\\)배 확대의 합성이다. 따라서 라플라시안은 \\(|f'|^2\\)배로 변환된다. 이 공식에서 조화성의 등각불변성이 바로 따른다.",
      "\\(\\Delta(u\\circ f)=(\\Delta u)\\circ f\\)",
      "\\(\\Delta(u\\circ f)=|f'|^2((\\Delta u)\\circ f)\\)",
      "\\(\\Delta(u\\circ f)=|f'|((\\Delta u)\\circ f)\\)",
      "\\(\\Delta(u\\circ f)=|f'|^{-2}((\\Delta u)\\circ f)\\)"
    ],
    "en": [
      "Let \\(u\\in C^2(\\Omega)\\) be real-valued and let \\(f:G\\to\\Omega\\) be a conformal map. Which is the correct transformation formula for the Laplacian of \\(u\\circ f\\)?",
      "By the chain rule and the Cauchy–Riemann equations, the real Jacobian of \\(f\\) is a rotation followed by scaling by \\(|f'|\\). Consequently, the Laplacian transforms by the factor \\(|f'|^2\\). Conformal invariance of harmonicity follows immediately.",
      "\\(\\Delta(u\\circ f)=(\\Delta u)\\circ f\\)",
      "\\(\\Delta(u\\circ f)=|f'|^2((\\Delta u)\\circ f)\\)",
      "\\(\\Delta(u\\circ f)=|f'|((\\Delta u)\\circ f)\\)",
      "\\(\\Delta(u\\circ f)=|f'|^{-2}((\\Delta u)\\circ f)\\)"
    ]
  },
  "complex-marshall-01.ch08.q02": {
    "source": [
      "상반평면 \\(\\mathbb H\\)에서 \\(u(w)=\\operatorname{Im}w\\)라 하고, 단위원판에서 상반평면으로 가는 등각사상을 \\(f(z)=i\\frac{1+z}{1-z}\\)라 하자. 조화함수 \\(U=u\\circ f\\)에 대해 \\(U(3/4)\\)를 구하여라.",
      "실수 \\(r\\in(-1,1)\\)에 대해 \\(f(r)=i(1+r)/(1-r)\\)이다. 따라서 \\(U(3/4)=(7/4)/(1/4)=7\\)이다."
    ],
    "en": [
      "On the upper half-plane \\(\\mathbb H\\), let \\(u(w)=\\operatorname{Im}w\\), and let \\(f(z)=i\\frac{1+z}{1-z}\\) be the conformal map from the unit disk onto \\(\\mathbb H\\). For the harmonic function \\(U=u\\circ f\\), find \\(U(3/4)\\).",
      "For real \\(r\\in(-1,1)\\), we have \\(f(r)=i(1+r)/(1-r)\\). Hence \\(U(3/4)=(7/4)/(1/4)=7\\)."
    ]
  },
  "complex-marshall-01.ch08.q03": {
    "source": [
      "수평 띠 영역 \\(S=\\{z:0<\\operatorname{Im}z<\\pi\\}\\)에서 \\(f(z)=e^z\\)는 상반평면으로 가는 등각사상이다. 상반평면에서 \\(h(w)=\\operatorname{Arg}(w)/\\pi\\)이며 \\(0<\\operatorname{Arg}(w)<\\pi\\)이다. \\(h\\circ f\\)는 무엇인가?",
      "\\(z=x+iy\\in S\\)이면 \\(e^z=e^xe^{iy}\\)이고 \\(0<y<\\pi\\)이다. 따라서 지정된 편각은 정확히 \\(y\\)이다. 합성함수는 \\(y/\\pi\\)이며 아래쪽 경계에서 0, 위쪽 경계에서 1이다.",
      "\\(x/\\pi\\)",
      "\\(1-y/\\pi\\)",
      "\\(e^x\\sin y/\\pi\\)",
      "\\(y/\\pi\\)"
    ],
    "en": [
      "On the horizontal strip \\(S=\\{z:0<\\operatorname{Im}z<\\pi\\}\\), the map \\(f(z)=e^z\\) is conformal onto the upper half-plane. Define \\(h(w)=\\operatorname{Arg}(w)/\\pi\\) there, using \\(0<\\operatorname{Arg}(w)<\\pi\\). What is \\(h\\circ f\\)?",
      "For \\(z=x+iy\\in S\\), we have \\(e^z=e^xe^{iy}\\) with \\(0<y<\\pi\\). The specified argument is therefore exactly \\(y\\). The composition is \\(y/\\pi\\), taking boundary values 0 on the lower edge and 1 on the upper edge.",
      "\\(x/\\pi\\)",
      "\\(1-y/\\pi\\)",
      "\\(e^x\\sin y/\\pi\\)",
      "\\(y/\\pi\\)"
    ]
  },
  "complex-marshall-01.ch08.q04": {
    "source": [
      "조화함수를 임의의 매끄러운 평면 미분동형사상과 합성하면 합성함수도 조화함수이다.",
      "\\(u(x,y)=x^2-y^2\\)는 조화함수이지만 평면 미분동형사상 \\(f(x,y)=(2x,y)\\)와 합성하면 \\(4x^2-y^2\\)가 된다. 이 함수의 라플라시안은 6으로, 조화함수가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Composing a harmonic function with an arbitrary smooth diffeomorphism of the plane always gives a harmonic function.",
      "The function \\(u(x,y)=x^2-y^2\\) is harmonic. Its composition with the planar diffeomorphism \\(f(x,y)=(2x,y)\\) is \\(4x^2-y^2\\), with Laplacian 6, so it is not harmonic.",
      "True",
      "False"
    ]
  },
  "complex-marshall-01.ch08.q05": {
    "source": [
      "단위원판의 자기동형사상 \\(\\phi(z)=\\frac{z+1/2}{1+z/2}\\)와 조화함수 \\(u(w)=10\\operatorname{Re}w\\)가 주어져 있다. \\(U=u\\circ\\phi\\)라 하자. \\(\\frac{1}{2\\pi}\\int_0^{2\\pi}U(\\frac34e^{it})\\,dt\\)의 값을 구하여라.",
      "조화성의 등각불변성에 의해 \\(U\\)는 단위원판에서 조화이다. 평균값 성질을 적용하면 적분값은 \\(U(0)=u(\\phi(0))=10\\cdot\\frac12=5\\)이다."
    ],
    "en": [
      "Let \\(\\phi(z)=\\frac{z+1/2}{1+z/2}\\) be an automorphism of the unit disk and let \\(u(w)=10\\operatorname{Re}w\\). Define \\(U=u\\circ\\phi\\). Evaluate \\(\\frac{1}{2\\pi}\\int_0^{2\\pi}U(\\frac34e^{it})\\,dt\\).",
      "By conformal invariance of harmonicity, \\(U\\) is harmonic in the unit disk. The mean value property gives the integral as \\(U(0)=u(\\phi(0))=10\\cdot\\frac12=5\\)."
    ]
  },
  "complex-marshall-01.ch08.q06": {
    "source": [
      "상반평면 \\(\\mathbb H\\)에서 유계인 실조화함수 \\(u\\)가 실축의 모든 0이 아닌 점까지 연속적으로 확장되고, 양의 실축에서 경계값 0, 음의 실축에서 경계값 1을 갖는다. 원점에서의 경계 연속성은 요구하지 않는다. \\(u(i)\\)의 값과 이러한 해의 유일성에 대한 옳은 설명은?",
      "함수 \\(\\operatorname{Arg}(w)/\\pi\\)는 요구된 조건을 만족하며 \\(i\\)에서 값이 \\(1/2\\)이다. 두 유계 해의 차를 케일리 변환으로 단위원판에 옮기면 원점과 무한대에 대응하는 두 경계점을 제외하고 경계값이 0인 유계 조화함수를 얻는다. 반지름이 1로 증가하는 원에 대한 푸아송 공식과 지배수렴정리를 적용하면 그 차는 항등적으로 0이다.",
      "\\(u(i)=1/2\\)이고 유계인 해는 유일하다.",
      "\\(u(i)=1/2\\)이지만 유계인 해는 유일하지 않다.",
      "\\(u(i)=0\\)이고 유계인 해는 유일하다.",
      "경계값이 불연속이므로 유계인 해가 존재하지 않는다."
    ],
    "en": [
      "Let \\(u\\) be a bounded real-valued harmonic function on the upper half-plane \\(\\mathbb H\\), extending continuously to every nonzero point of the real axis, with boundary value 0 on the positive real axis and 1 on the negative real axis. Continuity at the origin is not required. Which statement about \\(u(i)\\) and uniqueness is correct?",
      "The function \\(\\operatorname{Arg}(w)/\\pi\\) satisfies the required conditions and has value \\(1/2\\) at \\(i\\). Pulling the difference of two bounded solutions back to the disk by a Cayley transform gives a bounded harmonic function with zero boundary values except possibly at the two points corresponding to zero and infinity. The Poisson formula on circles with radii tending to 1 and dominated convergence show that this difference vanishes identically.",
      "\\(u(i)=1/2\\), and the bounded solution is unique.",
      "\\(u(i)=1/2\\), but the bounded solution is not unique.",
      "\\(u(i)=0\\), and the bounded solution is unique.",
      "No bounded solution exists because the boundary data are discontinuous."
    ]
  },
  "complex-marshall-01.ch08.q07": {
    "source": [
      "부채꼴 영역 \\(W=\\{re^{i\\theta}:r>0,\\ 0<\\theta<\\pi/3\\}\\)에서 유계인 실조화함수 \\(u\\)가 두 경계 반직선의 원점 이외의 점까지 연속적으로 확장된다. 경계값은 \\(\\theta=0\\)에서 2, \\(\\theta=\\pi/3\\)에서 14이다. \\(u(2e^{i\\pi/12})\\)를 구하여라.",
      "등각사상 \\(w=z^3\\)은 부채꼴을 상반평면으로 옮긴다. 상반평면에서 대응하는 유계 디리클레 해는 \\(h(w)=2+12\\operatorname{Arg}(w)/\\pi\\)이다. 유계 해의 유일성은 단위원판으로 옮긴 뒤 유한 개의 예외 경계점을 허용하는 푸아송 표현으로 얻어진다. 따라서 \\(u(re^{i\\theta})=2+36\\theta/\\pi\\)이고, \\(\\theta=\\pi/12\\)를 대입하면 5이다."
    ],
    "en": [
      "Let \\(u\\) be a bounded real-valued harmonic function on the sector \\(W=\\{re^{i\\theta}:r>0,\\ 0<\\theta<\\pi/3\\}\\), extending continuously to both boundary rays away from the origin. Its boundary values are 2 on \\(\\theta=0\\) and 14 on \\(\\theta=\\pi/3\\). Find \\(u(2e^{i\\pi/12})\\).",
      "The conformal map \\(w=z^3\\) sends the sector onto the upper half-plane. The corresponding bounded Dirichlet solution is \\(h(w)=2+12\\operatorname{Arg}(w)/\\pi\\). Uniqueness among bounded solutions follows by transferring to the disk and using the Poisson representation with finitely many exceptional boundary points. Hence \\(u(re^{i\\theta})=2+36\\theta/\\pi\\), which equals 5 when \\(\\theta=\\pi/12\\)."
    ]
  },
  "complex-marshall-01.ch08.q08": {
    "source": [
      "원환 영역 \\(A=\\{z:1<|z|<e^2\\}\\)에서 조화이고 닫힌 원환 영역에서 연속인 실함수 \\(u\\)가 안쪽 경계에서 0, 바깥쪽 경계에서 6이다. 국소 로그 좌표를 이용하여 얻는 해와 전역 단일값 조화켤레의 존재 여부를 올바르게 설명한 것은?",
      "로그 좌표 \\(\\zeta=\\log z\\)의 실수부는 \\(\\log|z|\\)로 전역에서 잘 정의된다. 수직 띠 \\(0<\\operatorname{Re}\\zeta<2\\)의 선형 해를 내려보내면 \\(u(z)=3\\log|z|\\)이다. 최대원리에 의한 유일성으로 이것이 유일한 해이다. 국소 조화켤레는 \\(3\\arg z\\)이고 원점을 한 바퀴 돌면 \\(6\\pi\\)만큼 변하므로 전역 단일값 조화켤레는 존재하지 않는다.",
      "\\(u(z)=6\\log|z|\\)이고 전역 조화켤레가 존재하지 않는다.",
      "\\(u(z)=3\\log|z|\\)이고 전역 조화켤레가 존재한다.",
      "\\(u(z)=3\\log|z|\\)이고 전역 조화켤레가 존재하지 않는다.",
      "\\(u(z)=6\\frac{|z|-1}{e^2-1}\\)이고 전역 조화켤레가 존재한다."
    ],
    "en": [
      "Let \\(u\\) be real-valued, harmonic on the annulus \\(A=\\{z:1<|z|<e^2\\}\\), and continuous on its closure, with boundary value 0 on the inner circle and 6 on the outer circle. Which statement correctly identifies the solution obtained using local logarithmic coordinates and the existence of a global single-valued harmonic conjugate?",
      "The real part of the logarithmic coordinate \\(\\zeta=\\log z\\) is the globally defined function \\(\\log|z|\\). Descending the linear solution on the vertical strip \\(0<\\operatorname{Re}\\zeta<2\\) gives \\(u(z)=3\\log|z|\\). Uniqueness follows from the maximum principle. A local harmonic conjugate is \\(3\\arg z\\), which changes by \\(6\\pi\\) around the origin. Thus no global single-valued harmonic conjugate exists.",
      "\\(u(z)=6\\log|z|\\), and no global harmonic conjugate exists.",
      "\\(u(z)=3\\log|z|\\), and a global harmonic conjugate exists.",
      "\\(u(z)=3\\log|z|\\), and no global harmonic conjugate exists.",
      "\\(u(z)=6\\frac{|z|-1}{e^2-1}\\), and a global harmonic conjugate exists."
    ]
  },
  "complex-marshall-01.ch08.q09": {
    "source": [
      "수평 띠 영역 \\(S=\\{x+iy:0<y<\\pi\\}\\)에서 조화이고 \\(\\overline S\\)에서 연속인 실함수 \\(u\\)가 아래쪽 경계에서 0, 위쪽 경계에서 1이다. 유계성 가정을 제거했을 때 디리클레 문제의 유일성에 관한 올바른 설명은?",
      "기본 해는 \\(u_0(x+iy)=y/\\pi\\)이다. 등각사상 \\(e^z\\)를 통해 상반평면의 조화함수 \\(\\operatorname{Im}w\\)를 당겨오면 \\(e^x\\sin y\\)를 얻는다. 마찬가지로 \\(-\\operatorname{Im}(1/w)\\)를 당겨오면 \\(e^{-x}\\sin y\\)를 얻는다. 두 함수 모두 양쪽 경계에서 0이므로 임의의 실수 \\(a,b\\)에 대해 \\(u_0+(ae^x+be^{-x})\\sin y\\)가 해이다. 따라서 유일성은 실패하며 양의 비유계 해와 부호가 변하는 해가 모두 존재한다.",
      "경계값이 유계이므로 모든 해가 자동으로 유계이며 유일하다.",
      "유일성은 실패하고, 서로 독립인 두 영경계 조화함수 \\(e^x\\sin y\\)와 \\(e^{-x}\\sin y\\)를 기본 해에 더할 수 있다.",
      "유일성은 실패하지만 모든 해는 반드시 음이 아닌 함수이다.",
      "유계성 가정이 없으면 주어진 경계값을 만족하는 해는 존재하지 않는다."
    ],
    "en": [
      "Let \\(u\\) be real-valued, harmonic on the horizontal strip \\(S=\\{x+iy:0<y<\\pi\\}\\), and continuous on \\(\\overline S\\), with boundary value 0 on the lower edge and 1 on the upper edge. Which statement about uniqueness of the Dirichlet problem is correct when boundedness is not assumed?",
      "A basic solution is \\(u_0(x+iy)=y/\\pi\\). Pulling back the upper-half-plane harmonic function \\(\\operatorname{Im}w\\) by the conformal map \\(e^z\\) gives \\(e^x\\sin y\\). Pulling back \\(-\\operatorname{Im}(1/w)\\) similarly gives \\(e^{-x}\\sin y\\). Both vanish on the two boundary edges. Thus \\(u_0+(ae^x+be^{-x})\\sin y\\) is a solution for arbitrary real \\(a,b\\). Uniqueness fails, and both positive unbounded solutions and sign-changing solutions exist.",
      "Since the boundary values are bounded, every solution is automatically bounded and the solution is unique.",
      "Uniqueness fails, and the two linearly independent zero-boundary harmonic functions \\(e^x\\sin y\\) and \\(e^{-x}\\sin y\\) can be added to the basic solution.",
      "Uniqueness fails, but every solution must be nonnegative.",
      "Without the boundedness assumption, no solution with the prescribed boundary values exists."
    ]
  }
});
