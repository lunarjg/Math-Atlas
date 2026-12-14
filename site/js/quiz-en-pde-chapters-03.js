// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pd03.evans.ch09.q01": {
    "source": [
      "비어 있지 않은 완비 거리공간에서 수축상수가 \\(1/3\\)인 자기 사상의 고정점 개수는?",
      "공간이 비어 있지 않으면 Banach 고정점 정리에 의해 정확히 하나이다.",
      "0개",
      "1개",
      "2개",
      "무한히 많음"
    ],
    "en": [
      "How many fixed points does a self-map of a nonempty complete metric space with contraction constant \\(1/3\\) have?",
      "The Banach fixed-point theorem gives exactly one.",
      "Zero",
      "One",
      "Two",
      "Infinitely many"
    ]
  },
  "pd03.evans.ch09.q02": {
    "source": [
      "\\(X=C([0,1])\\)에 균등 노름을 주고 \\((Tu)(t)=\\int_0^t u(s)/4\\,ds\\)로 정의한다. 최적 Lipschitz 상수는?",
      "적분으로 상계 \\(1/4\\)를 얻고 상수함수 1과 0에서 등호가 성립한다.",
      "\\(1\\)",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(0\\)"
    ],
    "en": [
      "Equip \\(X=C([0,1])\\) with the supremum norm and define \\((Tu)(t)=\\int_0^t u(s)/4\\,ds\\). What is the optimal Lipschitz constant?",
      "Integration gives the upper bound \\(1/4\\), attained by the constant functions 1 and 0.",
      "\\(1\\)",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(0\\)"
    ]
  },
  "pd03.evans.ch09.q03": {
    "source": [
      "\\([0,1]\\)에서 \\(u'(t)=-3u(t)^3,\\ u(0)=1\\)인 양의 해를 생각하자. \\(u(1)^{-2}\\)를 구하라. 답은 정수로 입력하라.",
      "양의 해에서 연쇄법칙을 쓰면 \\((u^{-2})'=-2u^{-3}u'=6\\)이다. 초기값이 1이므로 \\(u(1)^{-2}=7\\)이다."
    ],
    "en": [
      "Let \\(u\\) be the positive solution of \\(u'(t)=-3u(t)^3,\\ u(0)=1\\) on \\([0,1]\\). Find \\(u(1)^{-2}\\). Enter an integer.",
      "The chain rule for the positive solution gives \\((u^{-2})'=-2u^{-3}u'=6\\). Its initial value is 1, so \\(u(1)^{-2}=7\\)."
    ]
  },
  "pd03.evans.ch09.q04": {
    "source": [
      "모든 연속 자기 사상 \\(T:(0,1)\\to(0,1)\\)이 수축이면 고정점을 가진다.",
      "\\(T(x)=x/2\\)는 수축이지만 고정점 0이 공간 밖에 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every continuous contraction \\(T:(0,1)\\to(0,1)\\) has a fixed point.",
      "The contraction \\(T(x)=x/2\\) has its only fixed point, 0, outside the space.",
      "True",
      "False"
    ]
  },
  "pd03.evans.ch09.q05": {
    "source": [
      "유계 열린 구간에서 연속함수열이 균등 유계이고 공통 Lipschitz 상수를 가진다. 닫힌 구간으로 연속 확장한 뒤 보장되는 것은?",
      "Arzelà–Ascoli 정리에 의해 균등 수렴 부분열이 존재한다.",
      "균등 수렴 부분열",
      "전체 수열의 균등 수렴",
      "미분계수의 균등 수렴",
      "극한의 해석성"
    ],
    "en": [
      "A sequence of continuous functions on a bounded open interval is uniformly bounded and has a common Lipschitz constant. After continuous extension to the closed interval, what is guaranteed?",
      "Arzelà–Ascoli guarantees a uniformly convergent subsequence.",
      "A uniformly convergent subsequence",
      "Uniform convergence of the entire sequence",
      "Uniform convergence of derivatives",
      "Analyticity of the limit"
    ]
  },
  "pd03.evans.ch09.q06": {
    "source": [
      "\\(K=\\{u\\in C([0,1],\\mathbb R):0\\le u\\le1\\}\\)에 균등 노름을 준다. \\((Tu)(t)=\\int_0^1t(1-s)^{-1/2}\\min\\{1,4u(s)\\}\\,ds/2\\)이다. \\(T\\)의 고정점에 대해 어느 진술이 옳은가?",
      "영상은 \\(ct\\), \\(0\\le c\\le1\\)인 함수에 들어가므로 콤팩트한 집합 안에 있다. 적분핵이 적분 가능하고 절단 함수가 Lipschitz이므로 \\(T\\)는 연속이다. 영함수는 고정점이다. 작은 \\(c>0\\)에서는 \\(T(ct)=(8c/3)t\\)이고, \\(c=1\\)에서는 \\(T(t)\\)의 계수가 1보다 작다. 따라서 중간값 정리로 양의 계수의 고정점도 있다.",
      "고정점이 없다.",
      "모든 고정점은 상수함수이다.",
      "고정점은 영함수뿐이다.",
      "고정점이 적어도 두 개 있다."
    ],
    "en": [
      "Equip \\(K=\\{u\\in C([0,1],\\mathbb R):0\\le u\\le1\\}\\) with the supremum norm. Define \\((Tu)(t)=\\int_0^1t(1-s)^{-1/2}\\min\\{1,4u(s)\\}\\,ds/2\\). Which statement about the fixed points of \\(T\\) is correct?",
      "The image lies in the compact family \\(ct\\), \\(0\\le c\\le1\\). The kernel is integrable and the truncation is Lipschitz, so \\(T\\) is continuous. Zero is fixed. For small \\(c>0\\), \\(T(ct)=(8c/3)t\\), while at \\(c=1\\) the output coefficient is strictly less than 1. The intermediate value theorem therefore gives a fixed point with positive coefficient as well.",
      "There is no fixed point.",
      "Every fixed point is constant.",
      "The zero function is the only fixed point.",
      "There are at least two fixed points."
    ]
  },
  "pd03.evans.ch09.q07": {
    "source": [
      "\\(C([0,2])\\)에서 \\((Tu)(t)=\\int_0^t(t-s)u(s)\\,ds\\)이다. 균등 노름에 대한 \\(6\\|T^2\\|\\)을 구하라. 답은 정수로 입력하라.",
      "합성 핵은 \\((t-s)^3/6\\)이다. 양의 핵이므로 상수함수 1에서 노름이 달성되어 \\(6\\cdot 2^4/24=4\\)이다."
    ],
    "en": [
      "On \\(C([0,2])\\), let \\((Tu)(t)=\\int_0^t(t-s)u(s)\\,ds\\). Find \\(6\\|T^2\\|\\) in the supremum norm. Enter an integer.",
      "The composed kernel is \\((t-s)^3/6\\). Positivity gives norm attainment at the constant function 1, hence \\(6\\cdot 2^4/24=4\\)."
    ]
  },
  "pd03.evans.ch09.q08": {
    "source": [
      "\\(\\mathbb R^2\\)의 유클리드 노름에서 \\(T(x,y)=(-3x+4,y/2+1)\\)이다. \\(0<\\lambda\\le1\\)로 완화 사상 \\(S_\\lambda=(1-\\lambda)I+\\lambda T\\)를 만든다. \\(S_\\lambda\\)의 Lipschitz 상수를 최소화하는 \\(\\lambda\\)는?",
      "선형 부분이 대각이므로 상수는 \\(\\max\\{|1-4\\lambda|,1-\\lambda/2\\}\\)이다. 감소하는 두 번째 항과 증가하는 \\(4\\lambda-1\\)의 교차점 \\(4\\lambda-1=1-\\lambda/2\\)에서 최소이며, 따라서 \\(\\lambda=4/9\\)이다.",
      "\\(1/4\\)",
      "\\(4/9\\)",
      "\\(1/2\\)",
      "\\(1\\)"
    ],
    "en": [
      "Use the Euclidean norm on \\(\\mathbb R^2\\), and let \\(T(x,y)=(-3x+4,y/2+1)\\). For \\(0<\\lambda\\le1\\), define the relaxation \\(S_\\lambda=(1-\\lambda)I+\\lambda T\\). Which \\(\\lambda\\) minimizes the Lipschitz constant of \\(S_\\lambda\\)?",
      "The diagonal linear part gives the constant \\(\\max\\{|1-4\\lambda|,1-\\lambda/2\\}\\). It is minimized where the decreasing second term meets the increasing term \\(4\\lambda-1\\): \\(4\\lambda-1=1-\\lambda/2\\), giving \\(\\lambda=4/9\\).",
      "\\(1/4\\)",
      "\\(4/9\\)",
      "\\(1/2\\)",
      "\\(1\\)"
    ]
  },
  "pd03.evans.ch09.q09": {
    "source": [
      "완비 거리공간에서 \\(T\\)는 수축상수 \\(1/2\\)인 자기 사상이고 \\(x_{n+1}=Tx_n\\), \\(d(x_1,x_0)=3\\)이다. 표준 기하급수 오차 추정만으로 \\(d(x_n,x_*)\\le 3/16\\)을 보장하는 최소의 정수 \\(n\\ge0\\)은? \\(x_*\\)는 고정점이다.",
      "\\(d(x_{j+1},x_j)\\le3\\cdot2^{-j}\\)이므로 \\(d(x_n,x_*)\\le6\\cdot2^{-n}\\)이다. 이 상계가 \\(3/16\\) 이하가 되려면 \\(n\\ge5\\)여야 한다."
    ],
    "en": [
      "On a complete metric space, let \\(T\\) be a self-map with contraction constant \\(1/2\\), \\(x_{n+1}=Tx_n\\), and \\(d(x_1,x_0)=3\\). What is the least integer \\(n\\ge0\\) for which the standard geometric-series error estimate guarantees \\(d(x_n,x_*)\\le3/16\\), where \\(x_*\\) is the fixed point?",
      "Successive steps satisfy \\(d(x_{j+1},x_j)\\le3\\cdot2^{-j}\\), and summing the tail gives \\(d(x_n,x_*)\\le6\\cdot2^{-n}\\). This bound is at most \\(3/16\\) exactly when \\(n\\ge5\\)."
    ]
  },
  "pd03.evans.ch10.q01": {
    "source": [
      "\\(u_t+H(u_x)=0\\)의 점성 부분해에 대해 매끄러운 시험함수 \\(\\phi\\)가 내부점에서 위로 접할 때 필요한 조건은?",
      "부분해 정의에서 \\(u-\\phi\\)의 국소 최대점에 부등식 \\(\\phi_t+H(\\phi_x)\\le0\\)을 적용한다.",
      "\\(\\phi_t+H(\\phi_x)\\le0\\)",
      "\\(\\phi_t+H(\\phi_x)>0\\)",
      "\\(\\phi_x=0\\)",
      "\\(\\phi_t=0\\)"
    ],
    "en": [
      "For a viscosity subsolution of \\(u_t+H(u_x)=0\\), what condition is required when a smooth test function \\(\\phi\\) touches from above at an interior point?",
      "The subsolution definition imposes \\(\\phi_t+H(\\phi_x)\\le0\\) at a local maximum of \\(u-\\phi\\).",
      "\\(\\phi_t+H(\\phi_x)\\le0\\)",
      "\\(\\phi_t+H(\\phi_x)>0\\)",
      "\\(\\phi_x=0\\)",
      "\\(\\phi_t=0\\)"
    ]
  },
  "pd03.evans.ch10.q02": {
    "source": [
      "\\(H(p)=p^2/2\\)의 Legendre 변환 \\(L\\)에 대해 \\(L(6)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(6p-p^2/2\\)의 최대는 \\(p=6\\)에서 18이다."
    ],
    "en": [
      "For the Legendre transform \\(L\\) of \\(H(p)=p^2/2\\), find \\(L(6)\\). Enter an integer.",
      "The maximum of \\(6p-p^2/2\\) is 18 at \\(p=6\\)."
    ]
  },
  "pd03.evans.ch10.q03": {
    "source": [
      "실선에서 \\(t\\ge0\\)일 때 \\(u_t+3u_x=0\\), \\(u(x,0)=\\sin x\\)의 고전해는?",
      "특성선에서 \\(x-3t\\)가 일정하다.",
      "\\(\\sin(x+3t)\\)",
      "\\(3\\sin x\\)",
      "\\(\\sin(x-3t)\\)",
      "\\(\\sin(3x-t)\\)"
    ],
    "en": [
      "On the real line for \\(t\\ge0\\), what is the classical solution of \\(u_t+3u_x=0\\), \\(u(x,0)=\\sin x\\)?",
      "The quantity \\(x-3t\\) is constant along characteristics.",
      "\\(\\sin(x+3t)\\)",
      "\\(3\\sin x\\)",
      "\\(\\sin(x-3t)\\)",
      "\\(\\sin(3x-t)\\)"
    ]
  },
  "pd03.evans.ch10.q04": {
    "source": [
      "\\(u(x,t)=f(x)-ct\\)가 실선에서 \\(u_t+u_x^2/2=0\\)의 고전해이고 \\(c\\)는 실수, \\(f\\)는 \\(C^1\\) 함수라 하자. 그러면 \\(f\\)는 반드시 아핀 함수이다.",
      "방정식은 \\((f')^2=2c\\)가 된다. \\(f'\\)는 연속이고 정의역은 연결이므로 상수 크기를 가진 \\(f'\\)는 부호를 바꿀 수 없고 상수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Suppose \\(u(x,t)=f(x)-ct\\) is a classical solution of \\(u_t+u_x^2/2=0\\) on the real line, with \\(c\\) real and \\(f\\in C^1\\). Then \\(f\\) must be affine.",
      "The equation gives \\((f')^2=2c\\). Since \\(f'\\) is continuous on a connected domain and has constant magnitude, it cannot change sign and must be constant.",
      "True",
      "False"
    ]
  },
  "pd03.evans.ch10.q05": {
    "source": [
      "\\(H(p)=|p|\\)의 Legendre 변환은?",
      "\\(\\sup_p(vp-|p|)\\)는 \\(|v|\\le1\\)이면 0, 아니면 무한대이다.",
      "\\(|v|\\)",
      "\\(v^2\\)",
      "모든 점에서 0",
      "\\(|v|\\le1\\)에서 0, 그 밖에서 \\(+\\infty\\)"
    ],
    "en": [
      "What is the Legendre transform of \\(H(p)=|p|\\)?",
      "The supremum \\(\\sup_p(vp-|p|)\\) is zero for \\(|v|\\le1\\) and infinite otherwise.",
      "\\(|v|\\)",
      "\\(v^2\\)",
      "Zero everywhere",
      "Zero for \\(|v|\\le1\\), \\(+\\infty\\) otherwise"
    ]
  },
  "pd03.evans.ch10.q06": {
    "source": [
      "실선에서 \\(u_t+u_x^2/2=0\\), \\(u(x,0)=|x|\\)의 Hopf–Lax 해에 대해 \\(u(7,2)\\)를 구하라. 인수 순서는 \\((x,t)\\)이다. 답은 정수로 입력하라.",
      "\\(|y|+(7-y)^2/4\\)의 최소점은 \\(y=5\\)이고 최솟값은 6이다."
    ],
    "en": [
      "On the real line, find \\(u(7,2)\\) for the Hopf–Lax solution of \\(u_t+u_x^2/2=0\\), \\(u(x,0)=|x|\\). The arguments are ordered as \\((x,t)\\). Enter an integer.",
      "The minimum of \\(|y|+(7-y)^2/4\\) occurs at \\(y=5\\) and equals 6."
    ]
  },
  "pd03.evans.ch10.q07": {
    "source": [
      "\\(t>0\\)에서 실선에서 \\(u_t+u_x^2/2=0\\)을 고려한다. \\(u(x,t)=-|x|-t/2\\)에 대한 옳은 판정은?",
      "모서리의 위쪽 시험함수 기울기는 \\([-1,1]\\)에 속하고 시간 미분은 \\(-1/2\\)이다. 아래쪽 시험함수는 없다. 나머지 점에서는 고전해이다.",
      "부분해만",
      "점성해이지만 고전해는 아님",
      "상해만",
      "부분해도 상해도 아님"
    ],
    "en": [
      "For \\(t>0\\), consider on the real line \\(u_t+u_x^2/2=0\\). Which classification of \\(u(x,t)=-|x|-t/2\\) is correct?",
      "At the corner, upper test slopes lie in \\([-1,1]\\) and the time derivative is \\(-1/2\\). There is no lower test function. Elsewhere the equation holds classically.",
      "Subsolution only",
      "Viscosity solution but not classical solution",
      "Supersolution only",
      "Neither subsolution nor supersolution"
    ]
  },
  "pd03.evans.ch10.q08": {
    "source": [
      "\\(H:\\mathbb R^n\\to\\mathbb R\\)는 전역 Lipschitz이다. \\(u\\)와 \\(v\\)는 각각 \\(\\mathbb R^n\\times(0,T)\\)에서 \\(w_t+H(Dw)=0\\)의 점성 부분해와 상해이고, 둘 다 \\(\\mathbb R^n\\times[0,T]\\)에서 유계 균등연속이다. \\(\\sup_x(u(x,0)-v(x,0))=2\\)일 때 모든 \\(t\\in[0,T]\\)에 대한 \\(\\sup_x(u(x,t)-v(x,t))\\)의 가장 작은 보편적 상계는?",
      "\\(v+2\\)도 상해이며 초기값에서 \\(u\\le v+2\\)이므로 비교 원리로 순서가 유지된다. \\(v(x,t)=-H(0)t,\\ u=v+2\\)는 둘 다 고전해이고 차가 항상 2이므로 이 상계는 날카롭다.",
      "0",
      "1",
      "2",
      "유한한 상계가 없다."
    ],
    "en": [
      "Let \\(H:\\mathbb R^n\\to\\mathbb R\\) be globally Lipschitz. On \\(\\mathbb R^n\\times(0,T)\\), let \\(u\\) be a viscosity subsolution and \\(v\\) a viscosity supersolution of \\(w_t+H(Dw)=0\\), both bounded uniformly continuous on \\(\\mathbb R^n\\times[0,T]\\). If \\(\\sup_x(u(x,0)-v(x,0))=2\\), what is the least universal upper bound on \\(\\sup_x(u(x,t)-v(x,t))\\) for all \\(t\\in[0,T]\\)?",
      "The shift \\(v+2\\) is still a supersolution, and comparison propagates the initial inequality \\(u\\le v+2\\). For \\(v(x,t)=-H(0)t\\) and \\(u=v+2\\), both are classical solutions with difference 2 for all time, so the bound is sharp.",
      "0",
      "1",
      "2",
      "There is no finite upper bound."
    ]
  },
  "pd03.evans.ch10.q09": {
    "source": [
      "실선에서 \\(u_t+u_x^2/2=0,\\ u(x,0)=\\cos(2x)\\)의 초기점 \\(y\\)에서 출발한 특성선의 위치를 \\(X_t(y)\\)라 하자. \\(X_t\\)가 단사가 아닌 양의 시간 \\(t\\)들의 하한을 \\(\\tau\\)라 하면 \\(24\\tau\\)는? 답은 정수로 입력하라.",
      "특성선의 속도는 초기 기울기 \\(-2\\sin(2y)\\)이므로 \\(X_t'(y)=1-4t\\cos(2y)\\)이다. \\(t\\le1/4\\)에서는 양의 도함수를 갖는 점이 모든 구간에 있어 엄격히 증가한다. \\(t>1/4\\)에서는 원점 근처에서 감소하지만 \\(y\\to\\infty\\)에서 \\(X_t(y)\\to\\infty\\)하므로 단사가 아니다. 따라서 \\(\\tau=1/4\\)이고 답은 6이다."
    ],
    "en": [
      "For \\(u_t+u_x^2/2=0,\\ u(x,0)=\\cos(2x)\\) on the real line, write \\(X_t(y)\\) for the characteristic position at time \\(t\\) starting at \\(y\\). Let \\(\\tau\\) be the infimum of positive times \\(t\\) for which \\(X_t\\) is not injective. Find \\(24\\tau\\). Enter an integer.",
      "The speed is the initial slope \\(-2\\sin(2y)\\), so \\(X_t'(y)=1-4t\\cos(2y)\\). For \\(t\\le1/4\\) the derivative is nonnegative and positive on a subinterval of every interval, so \\(X_t\\) is strictly increasing. For \\(t>1/4\\) it decreases near zero but tends to infinity as \\(y\\to\\infty\\), so it is not injective. Thus \\(\\tau=1/4\\) and the answer is 6."
    ]
  }
});
