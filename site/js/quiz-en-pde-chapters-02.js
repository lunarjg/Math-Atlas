// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pd02.gilbarg.ch03.q01": {
    "source": [
      "유계 영역 \\(\\Omega\\)에서 \\(\\Delta u=0\\)의 고전해 \\(u\\)가 폐포에서 연속이다. 최댓값이 반드시 달성되는 곳은?",
      "약한 최대 원리에 의해 경계에서 달성된다.",
      "내부에서만",
      "경계",
      "폐포 밖",
      "어디에서도 달성되지 않음"
    ],
    "en": [
      "Where must a classical solution of \\(\\Delta u=0\\) on a bounded domain, continuous on its closure, attain its maximum?",
      "The weak maximum principle ensures attainment on the boundary.",
      "Only in the interior",
      "On the boundary",
      "Outside the closure",
      "Nowhere"
    ]
  },
  "pd02.gilbarg.ch03.q02": {
    "source": [
      "단위 원판에서 \\(u\\in C^2(B)\\cap C(\\overline B)\\), \\(\\Delta u\\le0\\)이고 경계에서 \\(u(x,y)=2x-3\\)이다. \\(\\overline B\\) 위 \\(u\\)의 최솟값을 구하라. 답은 정수로 입력하라.",
      "약한 최소 원리에 따라 경계에서 최솟값을 달성한다. 경계에서 \\(x=-1\\)일 때 \\(2x-3=-5\\)가 최소이다."
    ],
    "en": [
      "On the unit disk let \\(u\\in C^2(B)\\cap C(\\overline B)\\), with \\(\\Delta u\\le0\\) and \\(u(x,y)=2x-3\\) on the boundary. Find the minimum of \\(u\\) on \\(\\overline B\\). Enter an integer.",
      "The weak minimum principle gives a boundary minimum. On the boundary \\(2x-3\\) is smallest at \\(x=-1\\), giving \\(-5\\)."
    ]
  },
  "pd02.gilbarg.ch03.q03": {
    "source": [
      "연결 영역에서 \\(u\\in C^2\\), \\(\\Delta u\\ge0\\)이고 내부에서 전역 최댓값을 달성한다. 무엇이 성립하는가?",
      "강한 최대 원리에 의해 상수이다.",
      "반드시 양수",
      "반드시 영",
      "상수",
      "반드시 엄밀히 볼록"
    ],
    "en": [
      "On a connected domain, \\(u\\in C^2\\), \\(\\Delta u\\ge0\\), and \\(u\\) attains its global maximum in the interior. What follows?",
      "The strong maximum principle implies that u is constant.",
      "Strictly positive",
      "Identically zero",
      "Constant",
      "Strictly convex"
    ]
  },
  "pd02.gilbarg.ch03.q04": {
    "source": [
      "구간 \\([0,2]\\)에서 \\(u\\in C^2\\), \\(u''=0\\), \\(u(0)=1,u(2)=7\\)이다. \\(u(1)\\)은? 답은 정수로 입력하라.",
      "해는 일차함수이므로 중점값은 양 끝값의 평균이다."
    ],
    "en": [
      "On \\([0,2]\\), let \\(u\\in C^2\\), \\(u''=0\\), and \\(u(0)=1,u(2)=7\\). Find \\(u(1)\\). Enter an integer.",
      "The solution is affine, so its midpoint value is the average of the endpoint values."
    ]
  },
  "pd02.gilbarg.ch03.q05": {
    "source": [
      "단위 원판에서 \\(u=1-x^2-y^2\\)이다. 어느 진술이 옳은가?",
      "라플라시안은 -4이고 원점에서 엄밀한 최댓값을 갖는다.",
      "초조화이며 내부 최댓값을 갖는다",
      "조화이다",
      "준조화이며 내부 최솟값을 갖는다",
      "라플라시안이 양수이다"
    ],
    "en": [
      "On the unit disk, let \\(u=1-x^2-y^2\\). Which statement is correct?",
      "Its Laplacian is -4, and it has a strict maximum at the origin.",
      "It is superharmonic and has an interior maximum",
      "It is harmonic",
      "It is subharmonic and has an interior minimum",
      "Its Laplacian is positive"
    ]
  },
  "pd02.gilbarg.ch03.q06": {
    "source": [
      "단위 공 \\(B\\subset\\mathbb R^3\\)에서 \\(L=\\Delta-2\\)이다. \\(u\\in C^2(B)\\cap C(\\overline B)\\)가 \\(Lu\\ge -4|x|^2+12\\), \\(u|_{\\partial B}\\le 2\\)를 만족한다. \\(u(0)\\)의 가장 좋은 보편적 상계는?",
      "\\(v(x)=2|x|^2\\)는 \\(Lv=12-4|x|^2\\)이고 경계값이 2이다. 따라서 \\(L(u-v)\\ge0\\), \\(u-v\\le0\\)인 경계 조건과 최대 원리로 \\(u\\le v\\)이며, \\(u=v\\)에서 \\(u(0)=0\\)이다.",
      "2",
      "1",
      "-1",
      "0"
    ],
    "en": [
      "On the unit ball \\(B\\subset\\mathbb R^3\\), let \\(L=\\Delta-2\\). Suppose \\(u\\in C^2(B)\\cap C(\\overline B)\\) satisfies \\(Lu\\ge -4|x|^2+12\\) and \\(u|_{\\partial B}\\le 2\\). What is the sharp universal upper bound on \\(u(0)\\)?",
      "For \\(v(x)=2|x|^2\\), one has \\(Lv=12-4|x|^2\\) and boundary value 2. The maximum principle for \\(u-v\\), with \\(L(u-v)\\ge0\\) and nonpositive boundary data, gives \\(u\\le v\\). Taking \\(u=v\\) attains \\(u(0)=0\\).",
      "2",
      "1",
      "-1",
      "0"
    ]
  },
  "pd02.gilbarg.ch03.q07": {
    "source": [
      "반지름 2인 삼차원 공 \\(B\\)에서 폐포까지 연속인 \\(\\Delta u=-12\\)의 고전해가 \\(\\partial B\\)에서 \\(u=3\\)을 만족한다. 최댓값은? 답은 정수로 입력하라.",
      "\\(v=11-2|x|^2\\)가 조건을 만족한다. 차이는 경계에서 영인 조화함수이므로 최대 원리로 영이다. 중심값은 11이다."
    ],
    "en": [
      "In the three-dimensional ball of radius 2, find the maximum of the classical solution continuous on the closure with \\(\\Delta u=-12\\) and \\(u=3\\) on \\(\\partial B\\). Enter an integer.",
      "The function \\(v=11-2|x|^2\\) satisfies the data. The difference is harmonic with zero boundary values and vanishes by the maximum principle. The center value is 11."
    ]
  },
  "pd02.gilbarg.ch03.q08": {
    "source": [
      "삼차원 단위 공 \\(B\\)에서 \\(u\\in C^2(B)\\cap C^1(\\overline B)\\), \\(\\Delta u\\ge6\\)이고 경계에서 \\(u\\le0\\)이다. \\(u(p)=0\\)인 경계점 \\(p\\)에서 단위 외향 법선 \\(\\nu\\)에 대한 \\(\\partial_\\nu u(p)\\)의 가장 좋은 보편적 하계는?",
      "\\(v=|x|^2-1\\)로 두면 \\(u-v\\)는 준조화이며 경계에서 비양수이므로 공 안에서 \\(u-v\\le0\\)이다. \\((u-v)(p)=0\\)에서 안쪽 차분몫으로 \\(\\partial_\\nu(u-v)(p)\\ge0\\)을 얻는다. 따라서 하계는 \\(2\\)이며 \\(u=v\\)에서 달성된다. \\(u-v\\)가 항등적으로 영이 아니면 강한 최대 원리와 Hopf 보조정리에 의해 법선 미분 부등식은 엄격하다.",
      "0",
      "2",
      "3",
      "6"
    ],
    "en": [
      "On the three-dimensional unit ball \\(B\\), let \\(u\\in C^2(B)\\cap C^1(\\overline B)\\), with \\(\\Delta u\\ge6\\) and \\(u\\le0\\) on the boundary. At a boundary point \\(p\\) where \\(u(p)=0\\), what is the sharp universal lower bound for the derivative \\(\\partial_\\nu u(p)\\) in the outward unit normal direction?",
      "For \\(v=|x|^2-1\\), the difference \\(u-v\\) is subharmonic and nonpositive on the boundary, hence nonpositive inside. Since \\((u-v)(p)=0\\), the one-sided difference quotient gives \\(\\partial_\\nu(u-v)(p)\\ge0\\). The lower bound is \\(2\\), attained by \\(u=v\\). If \\(u-v\\) is not identically zero, the strong maximum principle and Hopf lemma sharpen the normal-derivative inequality to a strict one.",
      "0",
      "2",
      "3",
      "6"
    ]
  },
  "pd02.gilbarg.ch03.q09": {
    "source": [
      "유계 구간에서 \\(u''+u=0\\)이고 양 끝값이 영인 고전해는 반드시 영이다.",
      "\\([0,\\pi]\\)에서 \\(u=\\sin x\\)가 반례이다. 양의 영차 계수 때문에 일반적인 최대 원리를 적용할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every classical solution of \\(u''+u=0\\) on a bounded interval with zero endpoint values is identically zero.",
      "On \\([0,\\pi]\\), \\(u=\\sin x\\) is a counterexample. The positive zeroth-order coefficient prevents application of the usual maximum principle.",
      "True",
      "False"
    ]
  },
  "pd02.gilbarg.ch04.q01": {
    "source": [
      "3차원에서 \\(\\Delta=\\sum_i\\partial_i^2\\)일 때 분포 의미로 \\(-\\Delta\\Phi=\\delta_0\\)인 표준 기본해는?",
      "구면을 통한 음의 기울기 플럭스가 1이 되는 함수이다.",
      "\\(-1/(4\\pi|x|)\\)",
      "\\(\\log|x|/(2\\pi)\\)",
      "\\(1/(4\\pi|x|)\\)",
      "\\(|x|^2/6\\)"
    ],
    "en": [
      "In three dimensions, with \\(\\Delta=\\sum_i\\partial_i^2\\), which is the standard fundamental solution satisfying \\(-\\Delta\\Phi=\\delta_0\\) distributionally?",
      "Its negative gradient has unit flux through a sphere centered at the origin.",
      "\\(-1/(4\\pi|x|)\\)",
      "\\(\\log|x|/(2\\pi)\\)",
      "\\(1/(4\\pi|x|)\\)",
      "\\(|x|^2/6\\)"
    ]
  },
  "pd02.gilbarg.ch04.q02": {
    "source": [
      "5차원에서 \\(u(x)=2|x|^2\\)의 고전적 라플라시안은? 답은 정수로 입력하라.",
      "각 좌표의 이계 미분은 4이므로 합은 20이다."
    ],
    "en": [
      "In five dimensions, find the classical Laplacian of \\(u(x)=2|x|^2\\). Enter an integer.",
      "Each pure second derivative is 4, so their sum is 20."
    ]
  },
  "pd02.gilbarg.ch04.q03": {
    "source": [
      "2차원에서 \\(\\Delta\\Phi=\\delta_0\\)인 표준 로그 기본해는?",
      "반지름 \\(r\\)인 원에서 법선 미분의 적분이 1이어야 한다.",
      "\\(\\log|x|/(2\\pi)\\)",
      "\\(-\\log|x|/(2\\pi)\\)",
      "\\(1/|x|\\)",
      "\\(|x|^2/4\\)"
    ],
    "en": [
      "In two dimensions, which standard logarithmic fundamental solution satisfies \\(\\Delta\\Phi=\\delta_0\\) distributionally?",
      "The integral of the normal derivative over a circle of radius r must equal 1.",
      "\\(\\log|x|/(2\\pi)\\)",
      "\\(-\\log|x|/(2\\pi)\\)",
      "\\(1/|x|\\)",
      "\\(|x|^2/4\\)"
    ]
  },
  "pd02.gilbarg.ch04.q04": {
    "source": [
      "3차원에서 \\(u=|x|^4\\)이다. \\(|x|=2\\)에서 고전적 \\(\\Delta u\\)의 값은? 답은 정수로 입력하라.",
      "방사형 공식으로 \\(\\Delta r^4=12r^2+8r^2=20r^2\\)이다."
    ],
    "en": [
      "In three dimensions let \\(u=|x|^4\\). Find the classical value of \\(\\Delta u\\) at \\(|x|=2\\). Enter an integer.",
      "The radial formula gives \\(\\Delta r^4=12r^2+8r^2=20r^2\\)."
    ]
  },
  "pd02.gilbarg.ch04.q05": {
    "source": [
      "3차원에서 \\(f\\in C_c^\\infty\\)이고 \\(\\Phi=1/(4\\pi|x|)\\)이다. \\(u=\\Phi*f\\)가 만족하는 식은?",
      "분포 미분은 합성곱과 교환한다. 모든 도함수를 매끄러운 콤팩트 지지 함수 \\(f\\)에 옮겨 계산할 수 있으므로 \\(u\\)는 매끄럽고 식은 고전적으로도 성립한다.",
      "\\(\\Delta u=0\\)",
      "\\(\\Delta u=f\\)",
      "\\(u=f\\)",
      "\\(-\\Delta u=f\\)"
    ],
    "en": [
      "In three dimensions let \\(f\\in C_c^\\infty\\) and \\(\\Phi=1/(4\\pi|x|)\\). Which equation does \\(u=\\Phi*f\\) satisfy?",
      "Distributional differentiation commutes with convolution. Derivatives of any order may be transferred to the smooth compactly supported \\(f\\), so \\(u\\) is smooth and the equation also holds classically.",
      "\\(\\Delta u=0\\)",
      "\\(\\Delta u=f\\)",
      "\\(u=f\\)",
      "\\(-\\Delta u=f\\)"
    ]
  },
  "pd02.gilbarg.ch04.q06": {
    "source": [
      "\\(f\\in C_c^\\infty(\\mathbb R^3)\\)는 방사형이며 닫힌 단위 공에 지지된다. \\(u=(1/(4\\pi|x|))*f\\)라 하자. \\(\\int_{\\mathbb R^3}f(x)\\,dx=0\\)이면 \\(|x|>1\\)에서 반드시 무엇이 성립하는가?",
      "\\(u\\)는 방사형이며 공 밖에서 조화이고 무한대에서 0으로 수렴하므로 \\(u=C/|x|\\)이다. 반지름 \\(R>1\\)인 구면을 통과하는 \\(-\\nabla u\\)의 플럭스가 \\(4\\pi C=\\int f=0\\)이므로 \\(C=0\\)이다.",
      "\\(u\\)는 반드시 양수이다.",
      "\\(u\\)는 항등적으로 0이다.",
      "\\(u=1/|x|\\)이다.",
      "\\(u\\)는 방사형일 수 없다."
    ],
    "en": [
      "Let \\(f\\in C_c^\\infty(\\mathbb R^3)\\) be radial and supported in the closed unit ball, and let \\(u=(1/(4\\pi|x|))*f\\). If \\(\\int_{\\mathbb R^3}f(x)\\,dx=0\\), what must hold for \\(|x|>1\\)?",
      "Outside the ball, \\(u\\) is radial, harmonic, and decays to zero, so \\(u=C/|x|\\). The flux of \\(-\\nabla u\\) through a sphere of radius \\(R>1\\) is \\(4\\pi C=\\int f=0\\), hence \\(C=0\\).",
      "\\(u\\) is strictly positive.",
      "\\(u\\) is identically zero.",
      "\\(u=1/|x|\\).",
      "\\(u\\) cannot be radial."
    ]
  },
  "pd02.gilbarg.ch04.q07": {
    "source": [
      "\\(e_1=(1,0,0)\\)이고 \\(\\mathbb R^3\\)에서 \\(u(x)=3/|x-e_1|-5/|x+e_1|+|x|^2\\)이다. \\(\\delta_p\\)를 \\(p\\)에 놓인 Dirac 질량이라 하자. 분포 식 \\(-\\Delta u=4\\pi(a\\delta_{e_1}+b\\delta_{-e_1})+c\\)에서 정수 \\(2a-b+c\\)를 구하라.",
      "기본해 항등식을 각각의 극점으로 평행이동하면 \\(a=3\\), \\(b=-5\\)이다. 매끄러운 항은 \\(-\\Delta|x|^2=-6\\)을 주므로 \\(c=-6\\)이고 답은 5이다."
    ],
    "en": [
      "On \\(\\mathbb R^3\\), let \\(e_1=(1,0,0)\\) and \\(u(x)=3/|x-e_1|-5/|x+e_1|+|x|^2\\). Write \\(\\delta_p\\) for the Dirac mass at \\(p\\). In the distributional identity \\(-\\Delta u=4\\pi(a\\delta_{e_1}+b\\delta_{-e_1})+c\\), find the integer \\(2a-b+c\\).",
      "Translating the fundamental-solution identity to each pole gives \\(a=3\\), \\(b=-5\\). The smooth term gives \\(-\\Delta|x|^2=-6\\), hence \\(c=-6\\) and the answer is 5."
    ]
  },
  "pd02.gilbarg.ch04.q08": {
    "source": [
      "\\(u\\in L^1_{\\mathrm{loc}}(\\mathbb R^3)\\)이고 \\(\\Delta u=0\\)이 분포 의미에서 성립한다. 어떤 \\(C>0\\)에 대해 \\(|u(x)|\\le C(1+\\sqrt{|x|})\\)가 거의 모든 점에서 성립한다면 무엇이 따라오는가?",
      "Weyl 보조정리로 매끄러운 조화 대표 함수를 얻으며, 연속성이 거의 모든 점에서의 상계를 모든 점으로 확장한다. 고정된 \\(x\\)에서 내부 기울기 추정은 \\(|\\nabla u(x)|\\le C_3 R^{-1}\\sup_{B_R(x)}|u|\\)를 주고, 우변은 \\(R\\to\\infty\\)일 때 0이다. 따라서 \\(u\\)는 거의 모든 점에서 상수이다.",
      "주어진 점별 함수가 반드시 모든 곳에서 연속이다.",
      "주어진 점별 함수가 반드시 모든 곳에서 0이다.",
      "거의 모든 점에서 상수이다.",
      "거의 모든 점에서 비상수 아핀 함수와 일치한다."
    ],
    "en": [
      "Let \\(u\\in L^1_{\\mathrm{loc}}(\\mathbb R^3)\\) with \\(\\Delta u=0\\) distributionally. Suppose \\(|u(x)|\\le C(1+\\sqrt{|x|})\\) almost everywhere for some \\(C>0\\). What follows?",
      "Weyl's lemma gives a smooth harmonic representative, and continuity extends the almost-everywhere bound to every point of this representative. At fixed \\(x\\) the interior gradient estimate gives \\(|\\nabla u(x)|\\le C_3 R^{-1}\\sup_{B_R(x)}|u|\\), whose right side tends to zero as \\(R\\to\\infty\\). Thus \\(u\\) is constant almost everywhere.",
      "The given pointwise function must be continuous everywhere.",
      "The given pointwise function must vanish everywhere.",
      "It is constant almost everywhere.",
      "It agrees almost everywhere with a nonconstant affine function."
    ]
  },
  "pd02.gilbarg.ch04.q09": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(f\\)가 단위 공의 지시함수이면 \\(V=(1/(4\\pi|x|))*f\\)는 전체 공간에서 분포 의미로 \\(-\\Delta V=f\\)를 만족하지만 단위 구면을 가로지르는 \\(C^2\\) 대표 함수는 없다.",
      "기본해 항등식과 콤팩트 지지 함수와의 합성곱으로 분포 방정식이 성립한다. 구면을 가로질러 \\(C^2\\)인 대표 함수의 라플라시안은 연속이어야 하지만, 그 음수는 구면 안에서 1, 밖에서 0과 같아야 하므로 불가능하다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(f\\) is the indicator of the unit ball in \\(\\mathbb R^3\\), then \\(V=(1/(4\\pi|x|))*f\\) satisfies \\(-\\Delta V=f\\) distributionally on the whole space but has no \\(C^2\\) representative across the unit sphere.",
      "The fundamental-solution identity and convolution with the compactly supported density give the distributional equation. A \\(C^2\\) representative across the sphere would have a continuous Laplacian, but its negative would have to equal 1 inside and 0 outside, which is impossible.",
      "True",
      "False"
    ]
  }
});
