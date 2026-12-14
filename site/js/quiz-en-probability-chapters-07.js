// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pb07.legall.ch04.q01": {
    "source": [
      "표준 Brown 운동 \\(B\\)에 대해 \\(X_t=B_t+3t\\)의 이차변동은?",
      "연속 유한변동 항은 이차변동에 기여하지 않는다.",
      "\\(0\\)",
      "\\(t\\)",
      "\\(4t\\)",
      "\\(9t\\)"
    ],
    "en": [
      "For standard Brownian motion \\(B\\), what is the quadratic variation of \\(X_t=B_t+3t\\)?",
      "The continuous finite-variation term contributes no quadratic variation.",
      "\\(0\\)",
      "\\(t\\)",
      "\\(4t\\)",
      "\\(9t\\)"
    ]
  },
  "pb07.legall.ch04.q02": {
    "source": [
      "연속 국소 마팅게일 \\(M\\)이 \\(M_0=0\\), \\([M]_t=0\\)을 모든 시간에 만족한다. 무엇이 성립하는가?",
      "국소화 후 제곱 마팅게일 항등식을 적용하면 각 정지 과정의 제곱 평균이 0이다.",
      "결정론적 비상수 함수이다.",
      "엄밀히 증가한다.",
      "거의 확실하게 모든 시간에 0이다.",
      "분산이 양수이다."
    ],
    "en": [
      "A continuous local martingale \\(M\\) satisfies \\(M_0=0\\) and \\([M]_t=0\\) for all times. What follows?",
      "After localization, the square-martingale identity gives zero second moment for each stopped process.",
      "It is a deterministic nonconstant function.",
      "It is strictly increasing.",
      "It is almost surely zero at all times.",
      "It has positive variance."
    ]
  },
  "pb07.legall.ch04.q03": {
    "source": [
      "표준 Brown 운동에 대해 \\(Y_t=e^{B_t-t/2}\\)의 확률미분은?",
      "Itô 공식에서 시간 미분과 이차변동 보정이 상쇄된다.",
      "\\(Y_t\\,dB_t\\)",
      "\\(Y_t\\,dt\\)",
      "\\(Y_t\\,dB_t+Y_t\\,dt\\)",
      "\\(0\\)"
    ],
    "en": [
      "For standard Brownian motion, what is the stochastic differential of \\(Y_t=e^{B_t-t/2}\\)?",
      "The time derivative cancels the quadratic-variation correction in Itô’s formula.",
      "\\(Y_t\\,dB_t\\)",
      "\\(Y_t\\,dt\\)",
      "\\(Y_t\\,dB_t+Y_t\\,dt\\)",
      "\\(0\\)"
    ]
  },
  "pb07.legall.ch04.q04": {
    "source": [
      "표준 Brown 운동 \\(B\\)에 대해 \\([2B,-3B]_2\\)를 구하라. 답은 정수로 입력하라.",
      "공변동의 쌍선형성으로 \\(-6[B]_2=-12\\)이다."
    ],
    "en": [
      "For standard Brownian motion \\(B\\), compute \\([2B,-3B]_2\\). Enter an integer.",
      "Bilinearity of covariation gives \\(-6[B]_2=-12\\)."
    ]
  },
  "pb07.legall.ch04.q05": {
    "source": [
      "표준 브라운 운동 \\(B\\)에서 \\(M=\\int_0^2 h(s)\\,dB_s\\)이되, \\(h\\)가 \\([0,1)\\)에서 \\(2\\), \\([1,2]\\)에서 \\(-1\\)이다. \\(\\mathbb E[M^2]\\)을 구하라. 답은 정수로 입력하라.",
      "Itô 등거리 공식에 의해 \\(\\mathbb E[M^2]=\\int_0^2 h(s)^2\\,ds=4+1=5\\)이다."
    ],
    "en": [
      "For standard Brownian motion \\(B\\), set \\(M=\\int_0^2 h(s)\\,dB_s\\), where \\(h\\) is \\(2\\) on \\([0,1)\\) and \\(-1\\) on \\([1,2]\\). Compute \\(\\mathbb E[M^2]\\). Enter an integer.",
      "The Itô isometry gives \\(\\mathbb E[M^2]=\\int_0^2 h(s)^2\\,ds=4+1=5\\)."
    ]
  },
  "pb07.legall.ch04.q06": {
    "source": [
      "표준 Brown 운동에 대해 \\(\\tau=\\inf\\{t:B_t=1\\}\\)이다. 옳은 설명은?",
      "Brown 운동은 1에 거의 확실하게 도달한다. 유계 정지시간 \\(t\\wedge\\tau\\)에서는 평균이 0이나 극한은 1이므로 균등적분가능성이 실패한다.",
      "정지 과정은 균등적분가능하다.",
      "정지 과정은 마팅게일이 아니다.",
      "정지 과정의 모든 시각 평균은 1이다.",
      "정지 과정은 마팅게일이나 균등적분가능하지 않다."
    ],
    "en": [
      "For standard Brownian motion let \\(\\tau=\\inf\\{t:B_t=1\\}\\). Which statement is correct?",
      "Brownian motion hits 1 almost surely. The bounded stopping times \\(t\\wedge\\tau\\) give mean zero, but the limit is 1, so uniform integrability fails.",
      "The stopped process is uniformly integrable.",
      "The stopped process is not a martingale.",
      "Its mean is 1 at every time.",
      "It is a martingale but is not uniformly integrable."
    ]
  },
  "pb07.legall.ch04.q07": {
    "source": [
      "\\(X_t=B_t+t\\), \\(Y_t=B_t-t\\)이다. 곱 \\(X_tY_t\\)의 국소 마팅게일 부분을 제외한 미분은?",
      "곱 공식에서 \\(Y_t-X_t=-2t\\)이고 \\(d[X,Y]_t=dt\\)이다.",
      "\\(-2t\\,dt\\)",
      "\\((1-2t)\\,dt\\)",
      "\\((1+2t)\\,dt\\)",
      "\\(dt\\)"
    ],
    "en": [
      "Let \\(X_t=B_t+t\\), \\(Y_t=B_t-t\\). What is the differential of the finite-variation part of \\(X_tY_t\\)?",
      "In the product formula, \\(Y_t-X_t=-2t\\) and \\(d[X,Y]_t=dt\\).",
      "\\(-2t\\,dt\\)",
      "\\((1-2t)\\,dt\\)",
      "\\((1+2t)\\,dt\\)",
      "\\(dt\\)"
    ]
  },
  "pb07.legall.ch04.q08": {
    "source": [
      "\\(X_t=1+B_t\\), \\(\\tau=\\inf\\{t:X_t\\notin(0,4)\\}\\)이다. \\(E[\\int_0^\\tau X_s\\,ds]\\)를 구하라. 답은 정수로 입력하라.",
      "\\(u(x)=(16x-x^3)/3\\)은 경계에서 0이고 \\(u''/2=-x\\)이다. \\(t\\wedge\\tau\\)에 Itô 공식을 적용한다. 정지 과정은 유계이고 출구시간은 거의 확실히 유한하므로 지배수렴과 단조수렴으로 답은 \\(u(1)=5\\)이다."
    ],
    "en": [
      "Let \\(X_t=1+B_t\\) and \\(\\tau=\\inf\\{t:X_t\\notin(0,4)\\}\\). Compute \\(E[\\int_0^\\tau X_s\\,ds]\\). Enter an integer.",
      "\\(u(x)=(16x-x^3)/3\\) vanishes at the boundary and satisfies \\(u''/2=-x\\). Apply Itô’s formula at \\(t\\wedge\\tau\\). Boundedness of the stopped process and almost sure finiteness of the exit time allow dominated and monotone convergence, giving \\(u(1)=5\\)."
    ]
  },
  "pb07.legall.ch04.q09": {
    "source": [
      "모든 연속 국소 마팅게일은 유한한 결정론적 시간 구간에서 자동으로 제곱적분가능한 마팅게일이다.",
      "독립인 Cauchy 확률변수 \\(Z\\)를 초기 정보에 포함하고 \\(M_t=ZB_t\\)로 두면 국소화가 가능하지만 양의 시간에서 제곱 평균은 무한하다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every continuous local martingale is automatically a square-integrable martingale on each finite deterministic time interval.",
      "Include an independent Cauchy variable \\(Z\\) in the initial information and set \\(M_t=ZB_t\\). Localization is possible, but the second moment is infinite at positive times.",
      "True",
      "False"
    ]
  },
  "pb07.legall.ch06.q01": {
    "source": [
      "시간동질 Markov 과정의 전이 연산자 \\(P_t\\)가 만족하는 관계는?",
      "Chapman–Kolmogorov 관계이다.",
      "\\(P_{s+t}=P_s+P_t\\)",
      "\\(P_{s+t}=P_s-P_t\\)",
      "\\(P_{s+t}=P_sP_t\\)",
      "\\(P_{s+t}=0\\)"
    ],
    "en": [
      "Which identity holds for the transition operators \\(P_t\\) of a time-homogeneous Markov process?",
      "This is the Chapman–Kolmogorov identity.",
      "\\(P_{s+t}=P_s+P_t\\)",
      "\\(P_{s+t}=P_s-P_t\\)",
      "\\(P_{s+t}=P_sP_t\\)",
      "\\(P_{s+t}=0\\)"
    ]
  },
  "pb07.legall.ch06.q02": {
    "source": [
      "보존적인 Markov 전이 연산자에 대해 유계 함수 \\(f\\)의 sup 노름은 어떻게 되는가?",
      "확률측도에 대한 평균이므로 절댓값은 sup 노름 이하이다.",
      "\\(\\|P_tf\\|_\\infty\\leq\\|f\\|_\\infty\\)",
      "\\(\\|P_tf\\|_\\infty>\\|f\\|_\\infty\\)",
      "\\(P_tf=0\\)",
      "Always \\(P_tf=f\\)"
    ],
    "en": [
      "For a conservative Markov transition operator, what happens to the sup norm of a bounded function \\(f\\)?",
      "An average against a probability measure is bounded in absolute value by the sup norm.",
      "\\(\\|P_tf\\|_\\infty\\leq\\|f\\|_\\infty\\)",
      "\\(\\|P_tf\\|_\\infty>\\|f\\|_\\infty\\)",
      "\\(P_tf=0\\)",
      "Always \\(P_tf=f\\)"
    ]
  },
  "pb07.legall.ch06.q03": {
    "source": [
      "강한 Markov 성질을 갖는 과정에서 거의 확실히 유한한 정지시간 \\(T\\)와 유계 가측 함수 \\(f\\)에 대해 옳은 식은?",
      "강한 Markov 성질은 정지시간 이후의 조건부 전이를 현재 상태로 결정한다.",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=f(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=P_sf(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=P_Tf(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=0\\)"
    ],
    "en": [
      "For a strong Markov process, an almost surely finite stopping time \\(T\\), and bounded measurable \\(f\\), which identity holds?",
      "The strong Markov property determines the conditional transition after a stopping time from the current state.",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=f(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=P_sf(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=P_Tf(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=0\\)"
    ]
  },
  "pb07.legall.ch06.q04": {
    "source": [
      "유한 상태 연속시간 Markov 연쇄에서 한 상태의 다른 두 상태로의 전이율이 2와 5이다. 생성행렬의 해당 대각 원소를 구하라. 답은 정수로 입력하라.",
      "생성행렬의 행 합은 0이므로 대각 원소는 \\(-2-5=-7\\)이다."
    ],
    "en": [
      "In a finite-state continuous-time Markov chain, the rates from one state to the other two states are 2 and 5. Find the corresponding diagonal generator entry. Enter an integer.",
      "The generator row sums to zero, so the diagonal entry is \\(-2-5=-7\\)."
    ]
  },
  "pb07.legall.ch06.q05": {
    "source": [
      "실수 위 표준 Brown 운동의 전이 반군에 대해 \\(f(x)=x^2\\)일 때 \\(P_3f(2)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(E[(2+B_3)^2]=4+3=7\\)이다."
    ],
    "en": [
      "For the transition semigroup of standard Brownian motion on the real line, compute \\(P_3f(2)\\) for \\(f(x)=x^2\\). Enter an integer.",
      "\\(E[(2+B_3)^2]=4+3=7\\)."
    ]
  },
  "pb07.legall.ch06.q06": {
    "source": [
      "상태 \\(0,1,2\\)의 연속시간 Markov 연쇄가 각각 다음 상태로만 전이한다: \\(0\\to1\\)의 율은 2, \\(1\\to2\\)의 율은 3, 2는 흡수상태이다. 상태 0에서 시작할 때 2의 최초 도달시간의 Laplace 변환 \\(E_0[e^{-T_2}]\\)은?",
      "강한 Markov 성질로 두 독립 지수 대기시간의 합이다. 변환은 \\((2/3)(3/4)=1/2\\)이다.",
      "\\(1/3\\)",
      "\\(2/5\\)",
      "\\(3/4\\)",
      "\\(1/2\\)"
    ],
    "en": [
      "A continuous-time Markov chain on \\(0,1,2\\) jumps only from \\(0\\to1\\) at rate 2 and from \\(1\\to2\\) at rate 3; state 2 is absorbing. Starting at 0, what is \\(E_0[e^{-T_2}]\\) for the first hitting time of 2?",
      "By the strong Markov property, the time is a sum of two independent exponential holding times. Its transform is \\((2/3)(3/4)=1/2\\).",
      "\\(1/3\\)",
      "\\(2/5\\)",
      "\\(3/4\\)",
      "\\(1/2\\)"
    ]
  },
  "pb07.legall.ch06.q07": {
    "source": [
      "표준 브라운 운동 \\(B\\)에 대해 \\(Y_t=|B_t|\\)라 하자. 유계 가측함수 \\(f:[0,\\infty)\\to\\mathbb R\\)에 대해, 현재 상태가 \\(y>0\\)일 때 시간 간격 \\(s>0\\)의 전이 연산자는?",
      "먼저 \\(B\\)의 현재 값으로 조건을 준다. 독립인 가우스 증가량의 대칭성으로 \\(|y+B_s|\\)와 \\(|-y+B_s|\\)의 분포가 같아, 조건부 기댓값은 현재 \\(|B|\\)에만 의존한다. 다시 \\(Y\\)의 과거로 조건을 주면 이 마르코프 전이 연산자를 얻는다.",
      "\\(f(y)\\)",
      "\\(\\mathbb E[f(y+|B_s|)]\\)",
      "\\(\\mathbb E[f(|y+B_s|)]\\)",
      "\\(\\mathbb E[f(|B_s|)]\\)"
    ],
    "en": [
      "Let \\(B\\) be standard Brownian motion and \\(Y_t=|B_t|\\). For bounded measurable \\(f:[0,\\infty)\\to\\mathbb R\\), what is the transition operator of \\(Y\\) at a present state \\(y>0\\) over a time increment \\(s>0\\)?",
      "Condition first on the present value of \\(B\\). By symmetry of its independent Gaussian increment, \\(|y+B_s|\\) and \\(|-y+B_s|\\) have the same law, so the conditional expectation depends only on \\(|B|\\) at the present time. Conditioning on the history of \\(Y\\) gives the stated Markov operator.",
      "\\(f(y)\\)",
      "\\(\\mathbb E[f(y+|B_s|)]\\)",
      "\\(\\mathbb E[f(|y+B_s|)]\\)",
      "\\(\\mathbb E[f(|B_s|)]\\)"
    ]
  },
  "pb07.legall.ch06.q08": {
    "source": [
      "연속시간 Markov 연쇄에서 0은 율 1로 1로, 율 1로 흡수상태 2로 전이한다. 1은 율 1로 0으로만 전이한다. 1에서 시작하여 2에 도달하기까지의 평균 시간을 구하라. 답은 정수로 입력하라.",
      "각 0 방문에서 흡수 확률은 1/2이므로 평균 시간은 유한하다. 최초 전이 분석으로 \\(h_0=1/2+h_1/2\\), \\(h_1=1+h_0\\)이므로 \\(h_1=3\\)이다."
    ],
    "en": [
      "In a continuous-time Markov chain, state 0 jumps to 1 at rate 1 and to absorbing state 2 at rate 1. State 1 jumps only to 0 at rate 1. Find the mean time to hit 2 starting at 1. Enter an integer.",
      "Absorption has probability 1/2 on each visit to 0, so the mean time is finite. First-step analysis gives \\(h_0=1/2+h_1/2\\), \\(h_1=1+h_0\\), hence \\(h_1=3\\)."
    ]
  },
  "pb07.legall.ch06.q09": {
    "source": [
      "이산시간을 포함한 모든 시간동질 Markov 과정의 가측 함수에 의한 상은 반드시 Markov 과정이다.",
      "결정론적 순환 \\(0\\to1\\to2\\to3\\to0\\)에서 초기 상태를 균등 선택하고 0,1을 A, 2,3을 B로 보낸다. 현재 A일 때 다음 B의 확률은 직전 B이면 0, 직전 A이면 1이다. 따라서 일반 Markov 성질도 실패한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Allowing discrete time, every measurable function of a time-homogeneous Markov process is necessarily a Markov process.",
      "Take a deterministic cycle \\(0\\to1\\to2\\to3\\to0\\) with uniform initial state, mapping 0,1 to A and 2,3 to B. Given current A, the probability of next B is 0 if the previous state was B and 1 if it was A. Thus even the ordinary Markov property fails.",
      "True",
      "False"
    ]
  }
});
