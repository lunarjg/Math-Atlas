// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "od04.andrews.ch02.q01": {
    "source": [
      "상승 계승 \\((3)_4\\)의 값은?",
      "\\(3\\cdot4\\cdot5\\cdot6=360\\).",
      "120",
      "240",
      "360",
      "720"
    ],
    "en": [
      "What is the rising factorial \\((3)_4\\)?",
      "\\(3\\cdot4\\cdot5\\cdot6=360\\).",
      "120",
      "240",
      "360",
      "720"
    ]
  },
  "od04.andrews.ch02.q02": {
    "source": [
      "\\({}_2F_1(2,3;4;z)\\)의 \\(z^2\\) 계수는?",
      "\\((2)_2(3)_2/((4)_2 2!)=72/40=9/5\\).",
      "\\(9/5\\)",
      "\\(3/2\\)",
      "\\(18/5\\)",
      "\\(6/5\\)"
    ],
    "en": [
      "What is the coefficient of \\(z^2\\) in \\({}_2F_1(2,3;4;z)\\)?",
      "The coefficient is \\((2)_2(3)_2/((4)_2 2!)=9/5\\).",
      "\\(9/5\\)",
      "\\(3/2\\)",
      "\\(18/5\\)",
      "\\(6/5\\)"
    ]
  },
  "od04.andrews.ch02.q03": {
    "source": [
      "\\({}_2F_1(1,1;3;1)\\)의 값은?",
      "Gauss 공식에서 \\(c-a-b=1>0\\)이고 감마함수 비는 \\(2\\)이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "Evaluate \\({}_2F_1(1,1;3;1)\\).",
      "Gauss summation applies since \\(c-a-b=1>0\\), and the gamma quotient is \\(2\\).",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "od04.andrews.ch02.q04": {
    "source": [
      "\\({}_2F_1(-3,2;2;z)\\)의 최고차항 계수를 구하라. 답은 정수로 입력하라.",
      "이 다항식은 \\((1-z)^3\\)이다."
    ],
    "en": [
      "Find the leading coefficient of \\({}_2F_1(-3,2;2;z)\\). Enter an integer.",
      "The polynomial equals \\((1-z)^3\\)."
    ]
  },
  "od04.andrews.ch02.q05": {
    "source": [
      "\\(y={}_2F_1(2,4;2;z)\\)일 때 \\(y\\prime(0)\\)을 구하라. 답은 정수로 입력하라.",
      "일차 계수는 \\(ab/c=4\\)이다."
    ],
    "en": [
      "For \\(y={}_2F_1(2,4;2;z)\\), find \\(y\\prime(0)\\). Enter an integer.",
      "The linear coefficient is \\(ab/c=4\\)."
    ]
  },
  "od04.andrews.ch02.q06": {
    "source": [
      "\\({}_2F_1(2,2;3;z)\\)를 정의하는 멱급수에 \\(z=-1\\)을 직접 대입하면 어떤 결과인가?",
      "계수는 \\(2(n+1)/(n+2)\\)이므로 항의 절댓값이 2로 수렴한다. 교대하더라도 항이 0으로 가지 않는다.",
      "0",
      "1",
      "2",
      "발산한다"
    ],
    "en": [
      "What happens when \\(z=-1\\) is substituted into the defining power series of \\({}_2F_1(2,2;3;z)\\)?",
      "The coefficient is \\(2(n+1)/(n+2)\\), tending to 2. Alternation does not make the terms tend to zero.",
      "0",
      "1",
      "2",
      "The series diverges"
    ]
  },
  "od04.andrews.ch02.q07": {
    "source": [
      "\\(z(1-z)y\\prime\\prime+(3-5z)y\\prime-4y=0\\)의 \\(z=1\\)에서 두 지표근의 곱은?",
      "\\(t=1-z\\)로 바꾸면 최저차 계수는 \\(r(r-1)+2r=r(r+1)\\)이다.",
      "-1",
      "0",
      "1",
      "2"
    ],
    "en": [
      "What is the product of the two indicial roots at \\(z=1\\) of \\(z(1-z)y\\prime\\prime+(3-5z)y\\prime-4y=0\\)?",
      "Setting \\(t=1-z\\) gives the indicial polynomial \\(r(r-1)+2r=r(r+1)\\).",
      "-1",
      "0",
      "1",
      "2"
    ]
  },
  "od04.andrews.ch02.q08": {
    "source": [
      "\\(y={}_2F_1(-4,3;1;z)\\)에 대해 \\(y\\prime(1)\\)을 구하라. 답은 정수로 입력하라.",
      "미분 공식으로 \\(-12{}_2F_1(-3,4;2;1)\\)이고 Chu–Vandermonde 공식에서 \\((-2)_3/(2)_3=0\\)이다."
    ],
    "en": [
      "Find \\(y\\prime(1)\\) for \\(y={}_2F_1(-4,3;1;z)\\). Enter an integer.",
      "Differentiation gives \\(-12{}_2F_1(-3,4;2;1)\\). Chu–Vandermonde gives \\((-2)_3/(2)_3=0\\)."
    ]
  },
  "od04.andrews.ch02.q09": {
    "source": [
      "미분방정식 \\(z(1-z)y^{\\prime\\prime}-3zy^\\prime-2y=0\\)에는 원점에서 정칙이며 \\(y(0)=1\\)인 해가 존재한다.",
      "원점에 대입하면 \\(-2y(0)=0\\)이므로 \\(y(0)=1\\)과 모순된다. 이 예에서 \\(c=0\\)이면 원점에서 값이 1인 정칙 Gauss 급수 해를 잡을 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "The differential equation \\(z(1-z)y^{\\prime\\prime}-3zy^\\prime-2y=0\\) admits a solution holomorphic at zero with \\(y(0)=1\\).",
      "Evaluating at zero forces \\(-2y(0)=0\\), which contradicts \\(y(0)=1\\). This is the obstruction to normalizing an analytic Gauss-series solution at \\(c=0\\) in this example.",
      "True",
      "False"
    ]
  },
  "od04.andrews.ch03.q01": {
    "source": [
      "\\(z=1/2\\)에서 위 매개변수의 대칭성으로 \\({}_2F_1(1,2;3;z)\\)와 같음이 보장되는 식은?",
      "계수 공식이 \\(a,b\\)에 대해 대칭이므로 두 매개변수를 맞바꾸어도 함수는 변하지 않는다.",
      "\\({}_2F_1(3,2;1;z)\\)",
      "\\({}_2F_1(1,3;2;z)\\)",
      "\\({}_2F_1(2,1;3;z)\\)",
      "\\({}_2F_1(2,3;1;z)\\)"
    ],
    "en": [
      "At \\(z=1/2\\), which expression is guaranteed by symmetry of the upper parameters to equal \\({}_2F_1(1,2;3;z)\\)?",
      "The coefficient formula is symmetric in \\(a\\) and \\(b\\), so exchanging those two parameters preserves the function.",
      "\\({}_2F_1(3,2;1;z)\\)",
      "\\({}_2F_1(1,3;2;z)\\)",
      "\\({}_2F_1(2,1;3;z)\\)",
      "\\({}_2F_1(2,3;1;z)\\)"
    ]
  },
  "od04.andrews.ch03.q02": {
    "source": [
      "Euler 변환으로 \\({}_2F_1(2,3;4;z)\\)를 \\((1-z)^p{}_2F_1(2,1;4;z)\\)로 나타낼 때 \\(p\\)는?",
      "\\(p=c-a-b=4-2-3=-1\\).",
      "-1",
      "0",
      "1",
      "2"
    ],
    "en": [
      "Under Euler transformation, write \\({}_2F_1(2,3;4;z)=(1-z)^p{}_2F_1(2,1;4;z)\\). What is \\(p\\)?",
      "\\(p=c-a-b=-1\\).",
      "-1",
      "0",
      "1",
      "2"
    ]
  },
  "od04.andrews.ch03.q03": {
    "source": [
      "Pfaff 변환에서 \\(z=-2\\)에 대응하는 새 변수 \\(z/(z-1)\\)는?",
      "\\((-2)/(-3)=2/3\\)으로 단위원 내부이다.",
      "\\(-2/3\\)",
      "\\(2/3\\)",
      "\\(3/2\\)",
      "\\(-3/2\\)"
    ],
    "en": [
      "What is the transformed argument \\(z/(z-1)\\) in Pfaff transformation at \\(z=-2\\)?",
      "\\((-2)/(-3)=2/3\\), inside the unit disk.",
      "\\(-2/3\\)",
      "\\(2/3\\)",
      "\\(3/2\\)",
      "\\(-3/2\\)"
    ]
  },
  "od04.andrews.ch03.q04": {
    "source": [
      "\\({}_2F_1(-2,5;1;1)\\)을 구하라. 답은 정수로 입력하라.",
      "Chu–Vandermonde 공식으로 \\((-4)_2/(1)_2=12/2=6\\)."
    ],
    "en": [
      "Evaluate \\({}_2F_1(-2,5;1;1)\\). Enter an integer.",
      "Chu–Vandermonde gives \\((-4)_2/(1)_2=6\\)."
    ]
  },
  "od04.andrews.ch03.q05": {
    "source": [
      "\\({}_2F_1(1/2,1;3/2;z^2)=\\operatorname{arctanh}(z)/z\\)이다. \\(z^2\\) 계수의 역수를 구하라. 답은 정수로 입력하라.",
      "급수의 첫 비상수 계수는 \\((1/2)/(3/2)=1/3\\)이다."
    ],
    "en": [
      "Using \\({}_2F_1(1/2,1;3/2;z^2)=\\operatorname{arctanh}(z)/z\\), find the reciprocal of the coefficient of \\(z^2\\). Enter an integer.",
      "The first nonconstant coefficient is \\((1/2)/(3/2)=1/3\\)."
    ]
  },
  "od04.andrews.ch03.q06": {
    "source": [
      "원점에서 출발해 음의 실축을 따라 해석적으로 연장한 \\({}_2F_1(2,1;3;-2)\\)의 값은?",
      "Euler 적분으로 이 연장은 \\(2\\int_0^1(1-t)(1+2t)^{-2}\\,dt\\)이다. \\(u=1+2t\\)로 치환하면 \\(\\frac12\\int_1^3(3u^{-2}-u^{-1})\\,du=1-\\frac12\\log3\\)을 얻는다.",
      "\\(\\frac13\\)",
      "\\(\\frac19\\)",
      "\\(\\frac12\\log3\\)",
      "\\(1-\\frac12\\log3\\)"
    ],
    "en": [
      "Evaluate \\({}_2F_1(2,1;3;-2)\\) by analytic continuation from zero along the negative real axis.",
      "The Euler integral represents this continuation as \\(2\\int_0^1(1-t)(1+2t)^{-2}\\,dt\\). Substituting \\(u=1+2t\\) gives \\(\\frac12\\int_1^3(3u^{-2}-u^{-1})\\,du=1-\\frac12\\log 3\\).",
      "\\(\\frac13\\)",
      "\\(\\frac19\\)",
      "\\(\\frac12\\log3\\)",
      "\\(1-\\frac12\\log3\\)"
    ]
  },
  "od04.andrews.ch03.q07": {
    "source": [
      "\\(0<z<1\\)에서 \\(f(z)={}_2F_1(3,3;4;z)\\)라 하자. \\(\\lim_{z\\to1^-}(1-z)^2f(z)\\)는?",
      "Euler 변환으로 남는 함수는 \\({}_2F_1(1,1;4;z)\\)이다. Gauss 공식의 수렴 조건은 \\(4-1-1=2>0\\)이고 값은 \\(6/4=3/2\\)이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(3/2\\)",
      "\\(3\\)"
    ],
    "en": [
      "For \\(0<z<1\\), let \\(f(z)={}_2F_1(3,3;4;z)\\). Find \\(\\lim_{z\\to1^-}(1-z)^2f(z)\\).",
      "Euler transformation leaves \\({}_2F_1(1,1;4;z)\\). Gauss summation applies since \\(4-1-1=2>0\\), giving \\(3/2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(3/2\\)",
      "\\(3\\)"
    ]
  },
  "od04.andrews.ch03.q08": {
    "source": [
      "\\([z^4](1-z)^3{}_2F_1(2,5;2;z)\\)를 구하라. 대괄호는 Taylor 계수 추출이다. 답은 정수로 입력하라.",
      "Euler 변환 또는 이항급수로 곱은 \\((1-z)^{-2}\\)이다. 따라서 계수는 \\(4+1=5\\)이다."
    ],
    "en": [
      "Find \\([z^4](1-z)^3{}_2F_1(2,5;2;z)\\), where brackets denote Taylor coefficient extraction. Enter an integer.",
      "Euler transformation or the binomial series reduces the product to \\((1-z)^{-2}\\). Its coefficient is \\(4+1=5\\)."
    ]
  },
  "od04.andrews.ch03.q09": {
    "source": [
      "Gauss 합 공식의 조건 \\(\\operatorname{Re}(c-a-b)>0\\)은 모든 종료 초기하급수가 \\(z=1\\)에서 수렴하기 위한 필요조건이다.",
      "반례는 \\(a=-1,b=4,c=1\\)이다. 급수는 \\(1-4z\\)이고 \\(c-a-b=-2\\)인데도 1에서 유한하다.",
      "참",
      "거짓"
    ],
    "en": [
      "The Gauss summation condition \\(\\operatorname{Re}(c-a-b)>0\\) is necessary for every terminating hypergeometric series to converge at \\(z=1\\).",
      "Take \\(a=-1,b=4,c=1\\). The series is \\(1-4z\\), finite at 1 despite \\(c-a-b=-2\\).",
      "True",
      "False"
    ]
  }
});
