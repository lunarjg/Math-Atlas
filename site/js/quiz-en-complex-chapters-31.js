// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx31.brown.ch05.q01": {
    "source": [
      "\\(\\sum_{n=1}^\\infty z^n/n\\)의 수렴반경은?",
      "계수의 연속항 비의 극한이 1이므로 반경은 1이다.",
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n=1}^\\infty z^n/n\\)?",
      "The ratio of consecutive coefficients tends to 1, so the radius is 1.",
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ]
  },
  "cx31.brown.ch05.q02": {
    "source": [
      "\\(1/(z-2)\\)의 원점 중심 Taylor 급수에서 \\(z^2\\)의 계수는?",
      "\\(-\\frac12\\sum_{n\\ge0}(z/2)^n\\)을 사용하면 계수는 \\(-1/8\\)이다.",
      "\\(1/8\\)",
      "\\(-1/4\\)",
      "\\(-1/8\\)",
      "\\(1/4\\)"
    ],
    "en": [
      "What is the coefficient of \\(z^2\\) in the Taylor series of \\(1/(z-2)\\) about zero?",
      "Expand as \\(-\\frac12\\sum_{n\\ge0}(z/2)^n\\); the coefficient is \\(-1/8\\).",
      "\\(1/8\\)",
      "\\(-1/4\\)",
      "\\(-1/8\\)",
      "\\(1/4\\)"
    ]
  },
  "cx31.brown.ch05.q03": {
    "source": [
      "\\(z^3e^{2z}\\)의 원점에서의 영점 차수를 구하라. 답은 정수로 입력하라.",
      "지수함수의 상수항이 1이므로 첫 비영항은 \\(z^3\\)이다."
    ],
    "en": [
      "Find the order of the zero of \\(z^3e^{2z}\\) at zero. Enter an integer.",
      "The exponential has constant term 1, so the first nonzero term is \\(z^3\\)."
    ]
  },
  "cx31.brown.ch05.q04": {
    "source": [
      "\\(1/(z-3)\\)의 \\(|z|>3\\)에서의 Laurent 전개는?",
      "\\(z^{-1}(1-3/z)^{-1}\\)에 기하급수를 적용한다.",
      "\\(\\sum_{n\\ge0}3^nz^{-n-1}\\)",
      "\\(-\\sum_{n\\ge0}3^nz^{-n-1}\\)",
      "\\(\\sum_{n\\ge0}z^n/3^{n+1}\\)",
      "\\(\\sum_{n\\ge0}3^nz^{-n}\\)"
    ],
    "en": [
      "Which Laurent expansion of \\(1/(z-3)\\) holds for \\(|z|>3\\)?",
      "Apply the geometric series to \\(z^{-1}(1-3/z)^{-1}\\).",
      "\\(\\sum_{n\\ge0}3^nz^{-n-1}\\)",
      "\\(-\\sum_{n\\ge0}3^nz^{-n-1}\\)",
      "\\(\\sum_{n\\ge0}z^n/3^{n+1}\\)",
      "\\(\\sum_{n\\ge0}3^nz^{-n}\\)"
    ]
  },
  "cx31.brown.ch05.q05": {
    "source": [
      "\\(\\cos z-1+z^2/2\\)의 \\(z^4\\) 계수의 역수를 구하라. 답은 정수로 입력하라.",
      "코사인 전개의 상수항과 이차항이 소거되고 \\(z^4\\)의 계수는 \\(1/4!\\)이다. 역수는 \\(24\\)이다."
    ],
    "en": [
      "Find the reciprocal of the coefficient of \\(z^4\\) in \\(\\cos z-1+z^2/2\\). Enter an integer.",
      "The constant and quadratic terms cancel in the cosine series. Its \\(z^4\\) coefficient is \\(1/4!\\), so the reciprocal is \\(24\\)."
    ]
  },
  "cx31.brown.ch05.q06": {
    "source": [
      "\\(f(z)=1/(z-1)+2/(z-4)\\)의 \\(1<|z|<4\\)에서 Laurent 상수항은?",
      "첫 항은 음의 거듭제곱만 가지며 둘째 항의 Taylor 상수항은 \\(-1/2\\)이다.",
      "\\(0\\)",
      "\\(-3/2\\)",
      "\\(1/2\\)",
      "\\(-1/2\\)"
    ],
    "en": [
      "Find the constant Laurent coefficient of \\(f(z)=1/(z-1)+2/(z-4)\\) on \\(1<|z|<4\\).",
      "The first summand has only negative powers; the second has Taylor constant term \\(-1/2\\).",
      "\\(0\\)",
      "\\(-3/2\\)",
      "\\(1/2\\)",
      "\\(-1/2\\)"
    ]
  },
  "cx31.brown.ch05.q07": {
    "source": [
      "\\(f(z)=3/(z-2)-5/(z+1)\\)의 \\(|z|>2\\)에서 Laurent 전개의 \\(z^{-2}\\) 계수를 구하라. 답은 정수로 입력하라.",
      "각 항을 역거듭제곱으로 전개하면 계수는 \\(3\\cdot2-5\\cdot(-1)=11\\)이다."
    ],
    "en": [
      "Find the coefficient of \\(z^{-2}\\) in the Laurent expansion of \\(f(z)=3/(z-2)-5/(z+1)\\) on \\(|z|>2\\). Enter an integer.",
      "Expanding each summand in inverse powers gives \\(3\\cdot2-5\\cdot(-1)=11\\)."
    ]
  },
  "cx31.brown.ch05.q08": {
    "source": [
      "원점 근처에서 \\(F(z)=\\sum_{k\\ge1}(4^kz^{2k}+3^kz^{3k})\\)라 하고 \\(G(z)=F(z)-F(-z)\\)라 하자. \\(G\\)의 원점 멱급수의 수렴 반지름은?",
      "\\(4^k z^{2k}\\) 항은 모두 소거되고 홀수 \\(k\\)인 \\(2\\cdot3^kz^{3k}\\)만 남는다. 남은 항의 공비는 \\(9z^6\\)이므로 반지름은 \\(3^{-1/3}\\)이다.",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(3^{-1/3}\\)",
      "\\(1\\)"
    ],
    "en": [
      "Let \\(F(z)=\\sum_{k\\ge1}(4^kz^{2k}+3^kz^{3k})\\) near zero and put \\(G(z)=F(z)-F(-z)\\). What is the radius of convergence of the power series of \\(G\\) about zero?",
      "All \\(4^k z^{2k}\\) terms cancel, and the only remaining terms are \\(2\\cdot3^kz^{3k}\\) for odd \\(k\\). Their common ratio is \\(9z^6\\), so the radius is \\(3^{-1/3}\\).",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(3^{-1/3}\\)",
      "\\(1\\)"
    ]
  },
  "cx31.brown.ch05.q09": {
    "source": [
      "원점 중심 Laurent 급수가 \\(0<|z|<2\\)에서 \\(e^{1/z}\\)를 나타내면 음의 차수 계수 중 유한 개만 비영일 수 있다.",
      "지수급수와 Laurent 전개의 유일성에 의해 모든 \\(n\\ge1\\)에 대해 \\(z^{-n}\\)의 계수는 \\(1/n!\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A Laurent series about zero representing \\(e^{1/z}\\) on \\(0<|z|<2\\) can have only finitely many nonzero negative-power coefficients.",
      "By the exponential series and uniqueness of Laurent expansions, the coefficient of \\(z^{-n}\\) is \\(1/n!\\) for every \\(n\\ge1\\).",
      "True",
      "False"
    ]
  },
  "cx31.brown.ch08.q01": {
    "source": [
      "\\(w=z^2\\)에 의한 제1사분면(축 제외)의 상은?",
      "편각이 \\((0,\\pi/2)\\)에서 \\((0,\\pi)\\)로 두 배가 되고 모든 양의 절댓값이 가능하다.",
      "\\(\\operatorname{Im}w>0\\)",
      "\\(\\operatorname{Re}w>0\\)",
      "\\(\\operatorname{Im}w<0\\)",
      "\\(\\operatorname{Re}w<0\\)"
    ],
    "en": [
      "What is the image of the open first quadrant under \\(w=z^2\\)?",
      "Arguments double from \\((0,\\pi/2)\\) to \\((0,\\pi)\\), and every positive modulus occurs.",
      "\\(\\operatorname{Im}w>0\\)",
      "\\(\\operatorname{Re}w>0\\)",
      "\\(\\operatorname{Im}w<0\\)",
      "\\(\\operatorname{Re}w<0\\)"
    ]
  },
  "cx31.brown.ch08.q02": {
    "source": [
      "\\(w=e^z\\)에 의한 직선 \\(\\operatorname{Re}z=\\log 2\\)의 상은?",
      "절댓값은 2이고 허수부가 모든 실수를 움직이므로 원 전체를 얻는다.",
      "\\(|w|<2\\)",
      "\\(\\operatorname{Re}w=2\\)",
      "\\(|w|=2\\)",
      "\\(|w|>2\\)"
    ],
    "en": [
      "What is the image of the line \\(\\operatorname{Re}z=\\log 2\\) under \\(w=e^z\\)?",
      "The modulus is 2 and the imaginary part ranges over all real numbers, giving the entire circle.",
      "\\(|w|<2\\)",
      "\\(\\operatorname{Re}w=2\\)",
      "\\(|w|=2\\)",
      "\\(|w|>2\\)"
    ]
  },
  "cx31.brown.ch08.q03": {
    "source": [
      "\\(0<\\operatorname{Im}z<5\\pi\\)에서 \\(e^z=-1\\)의 서로 다른 해 개수를 구하라. 답은 정수로 입력하라.",
      "해는 \\(z=(2k+1)\\pi i\\)이고 허용되는 허수부는 \\(\\pi,3\\pi\\)이다."
    ],
    "en": [
      "How many distinct solutions of \\(e^z=-1\\) lie in \\(0<\\operatorname{Im}z<5\\pi\\)? Enter an integer.",
      "The solutions are \\(z=(2k+1)\\pi i\\); the allowed imaginary parts are \\(\\pi,3\\pi\\)."
    ]
  },
  "cx31.brown.ch08.q04": {
    "source": [
      "\\(w=1/z\\)에 의한 \\(\\operatorname{Re}z>1\\)의 상은?",
      "\\(w=u+iv\\)라 하면 \\(u/(u^2+v^2)>1\\)은 \\((u-1/2)^2+v^2<1/4\\)와 동치이다. 이 원판은 0을 포함하지 않는다.",
      "\\(|w+1/2|<1/2\\)",
      "\\(|w-1/2|<1/2\\)",
      "\\(|w-1|<1\\)",
      "\\(|w-1/2|>1/2\\)"
    ],
    "en": [
      "What is the image of \\(\\operatorname{Re}z>1\\) under \\(w=1/z\\)?",
      "Writing \\(w=u+iv\\), the inequality \\(u/(u^2+v^2)>1\\) is equivalent to \\((u-1/2)^2+v^2<1/4\\). This disk excludes zero.",
      "\\(|w+1/2|<1/2\\)",
      "\\(|w-1/2|<1/2\\)",
      "\\(|w-1|<1\\)",
      "\\(|w-1/2|>1/2\\)"
    ]
  },
  "cx31.brown.ch08.q05": {
    "source": [
      "\\(w=z^4\\)에서 \\(w=16\\)의 원상 중 실수인 점은 몇 개인가? 답은 정수로 입력하라.",
      "실수 방정식 \\(z^4=16\\)의 해는 \\(2,-2\\)뿐이다."
    ],
    "en": [
      "How many real preimages of \\(w=16\\) are there under \\(w=z^4\\)? Enter an integer.",
      "The only real solutions of \\(z^4=16\\) are \\(2,-2\\)."
    ]
  },
  "cx31.brown.ch08.q06": {
    "source": [
      "주로그 \\(\\operatorname{Log}\\)의 편각 범위를 \\((-\\pi,\\pi)\\)로 정한다. \\(D=\\{z:1<|z|<e^2,\\ \\operatorname{Im}z<0\\}\\)의 \\(w=\\operatorname{Log}z\\)에 의한 상은?",
      "실수부는 \\(\\log|z|\\), 허수부는 주편각이다. 역함수 \\(e^w\\)로 직사각형의 모든 점이 얻어진다.",
      "\\(0<\\operatorname{Re}w<2,\\ 0<\\operatorname{Im}w<\\pi\\)",
      "\\(1<\\operatorname{Re}w<e^2,\\ -\\pi<\\operatorname{Im}w<0\\)",
      "\\(0<\\operatorname{Re}w<2,\\ -2\\pi<\\operatorname{Im}w<0\\)",
      "\\(0<\\operatorname{Re}w<2,\\ -\\pi<\\operatorname{Im}w<0\\)"
    ],
    "en": [
      "Use the principal logarithm with argument in \\((-\\pi,\\pi)\\). What is the image of \\(D=\\{z:1<|z|<e^2,\\ \\operatorname{Im}z<0\\}\\) under \\(w=\\operatorname{Log}z\\)?",
      "The real part is \\(\\log|z|\\) and the imaginary part is the principal argument. The inverse \\(e^w\\) shows that every point of the rectangle occurs.",
      "\\(0<\\operatorname{Re}w<2,\\ 0<\\operatorname{Im}w<\\pi\\)",
      "\\(1<\\operatorname{Re}w<e^2,\\ -\\pi<\\operatorname{Im}w<0\\)",
      "\\(0<\\operatorname{Re}w<2,\\ -2\\pi<\\operatorname{Im}w<0\\)",
      "\\(0<\\operatorname{Re}w<2,\\ -\\pi<\\operatorname{Im}w<0\\)"
    ]
  },
  "cx31.brown.ch08.q07": {
    "source": [
      "\\(T(z)=(z-i)/(z+i)\\)라 하자. \\(T(z)^7=1/128\\)의 서로 다른 해 중 \\(\\operatorname{Re}z<0\\), \\(\\operatorname{Im}z>1\\)을 모두 만족하는 해는 몇 개인가? 답은 정수로 입력하라.",
      "\\(w=T(z)\\)인 일곱 후보는 \\(w=e^{2\\pi i k/7}/2\\)이다. \\(z=i(1+w)/(1-w)\\)에서 실수부가 음수일 조건은 \\(\\operatorname{Im}w>0\\)이며, 허수부가 \\(1\\)보다 클 조건은 \\(\\cos(2\\pi k/7)>1/2\\)이다. 두 조건을 만족하는 것은 \\(k=1\\)뿐이다."
    ],
    "en": [
      "Let \\(T(z)=(z-i)/(z+i)\\). How many distinct solutions of \\(T(z)^7=1/128\\) satisfy both \\(\\operatorname{Re}z<0\\) and \\(\\operatorname{Im}z>1\\)? Enter an integer.",
      "The seven candidates are \\(w=e^{2\\pi i k/7}/2\\). In \\(z=i(1+w)/(1-w)\\), the real part is negative exactly when \\(\\operatorname{Im}w>0\\); the imaginary part exceeds \\(1\\) exactly when \\(\\cos(2\\pi k/7)>1/2\\). Only \\(k=1\\) satisfies both."
    ]
  },
  "cx31.brown.ch08.q08": {
    "source": [
      "\\(w=z^2\\)가 전단사 정칙 사상으로 \\(\\mathbb C\\setminus[0,\\infty)\\)에 보내는 영역은?",
      "상반평면의 편각 \\((0,\\pi)\\)는 두 배가 되어 \\((0,2\\pi)\\)를 정확히 한 번 덮는다. 역함수는 이 편각 범위의 제곱근 가지이다.",
      "\\(\\operatorname{Im}z>0\\)",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\operatorname{Re}z>0,\\ \\operatorname{Im}z>0\\)",
      "\\(z\\ne0\\)"
    ],
    "en": [
      "Which domain is mapped biholomorphically onto \\(\\mathbb C\\setminus[0,\\infty)\\) by \\(w=z^2\\)?",
      "Arguments in \\((0,\\pi)\\) double to cover \\((0,2\\pi)\\) exactly once. The inverse is the corresponding square-root branch.",
      "\\(\\operatorname{Im}z>0\\)",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\operatorname{Re}z>0,\\ \\operatorname{Im}z>0\\)",
      "\\(z\\ne0\\)"
    ]
  },
  "cx31.brown.ch08.q09": {
    "source": [
      "연결 열린집합 \\(D\\subset\\mathbb C\\setminus\\{0\\}\\)에서 정칙 로그가 존재하면 \\(z\\mapsto z^2\\)는 \\(D\\)에서 반드시 단사이다.",
      "반례는 \\(D=\\mathbb C\\setminus(-\\infty,0]\\)이다. 주로그가 존재하지만 \\(i,-i\\)가 모두 속하고 제곱은 모두 \\(-1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a connected open set \\(D\\subset\\mathbb C\\setminus\\{0\\}\\) admits a holomorphic logarithm, then \\(z\\mapsto z^2\\) must be injective on \\(D\\).",
      "Take \\(D=\\mathbb C\\setminus(-\\infty,0]\\). The principal logarithm exists there, but both \\(i\\) and \\(-i\\) belong to it and square to \\(-1\\).",
      "True",
      "False"
    ]
  }
});
