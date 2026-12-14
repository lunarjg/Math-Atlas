// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pb06.klenke.ch05.q01": {
    "source": [
      "\\(X\\)가 확률 1/2씩 -2와 4를 취한다. 분산은?",
      "평균은 1이고 편차의 제곱은 모두 9이다.",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(10\\)"
    ],
    "en": [
      "\\(X\\) takes values -2 and 4 with equal probabilities. What is its variance?",
      "The mean is 1 and both squared deviations are 9.",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(10\\)"
    ]
  },
  "pb06.klenke.ch05.q02": {
    "source": [
      "독립인 \\(X,Y\\)의 분산이 각각 2, 3이다. \\(\\operatorname{Var}(2X-Y)\\)는?",
      "독립성으로 공분산이 0이므로 8+3=11이다.",
      "\\(7\\)",
      "\\(11\\)",
      "\\(13\\)",
      "\\(17\\)"
    ],
    "en": [
      "Independent \\(X,Y\\) have variances 2 and 3. Find \\(\\operatorname{Var}(2X-Y)\\).",
      "Independence gives zero covariance, so the variance is 8+3=11.",
      "\\(7\\)",
      "\\(11\\)",
      "\\(13\\)",
      "\\(17\\)"
    ]
  },
  "pb06.klenke.ch05.q03": {
    "source": [
      "\\(E|X|^4<\\infty\\)이면 반드시 성립하는 것은?",
      "\\(|x|^2\\le 1+|x|^4\\)이다. 유계성, 평균 0, 지수 적분가능성은 보장되지 않는다.",
      "\\(E|X|^2<\\infty\\)",
      "\\(X\\)는 거의 확실하게 유계",
      "\\(EX=0\\)",
      "\\(E e^{|X|}<\\infty\\)"
    ],
    "en": [
      "Which must hold if \\(E|X|^4<\\infty\\)?",
      "\\(|x|^2\\le 1+|x|^4\\). Boundedness, zero mean and exponential integrability are not guaranteed.",
      "\\(E|X|^2<\\infty\\)",
      "\\(X\\) is essentially bounded",
      "\\(EX=0\\)",
      "\\(E e^{|X|}<\\infty\\)"
    ]
  },
  "pb06.klenke.ch05.q04": {
    "source": [
      "\\(X\\)는 성공확률 1/4인 Bernoulli 변수이다. \\(16E[X^3]\\)을 구하라. 답은 정수로 입력하라.",
      "\\(X^3=X\\)이므로 16/4=4이다."
    ],
    "en": [
      "\\(X\\) is Bernoulli with success probability 1/4. Find \\(16E[X^3]\\). Enter an integer.",
      "Since \\(X^3=X\\), the answer is 16/4=4."
    ]
  },
  "pb06.klenke.ch05.q05": {
    "source": [
      "독립 동일분포 변수들이 유한한 절대 일차 모멘트를 가지면 표본평균은 거의 확실하게 기댓값으로 수렴한다.",
      "강한 대수의 법칙이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For i.i.d. variables with finite absolute first moment, the sample mean converges almost surely to the expectation.",
      "This is the strong law of large numbers.",
      "True",
      "False"
    ]
  },
  "pb06.klenke.ch05.q06": {
    "source": [
      "\\(Z\\)는 \\(\\{1,2\\}\\) 위의 균등변수이며 독립 동일분포인 공정한 부호 \\(\\varepsilon_i\\)들의 열과 독립이다. \\(X_i=Z\\varepsilon_i\\)라 할 때 옳은 진술은?",
      "모든 \\(X_i\\)의 절댓값이 같은 비상수 변수 \\(Z\\)이므로 변수들은 독립이 아니다. 표본평균은 부호들의 표본평균에 \\(Z\\)를 곱한 값이며 부호들의 표본평균은 거의 확실하게 영으로 수렴한다.",
      "변수들은 독립이며 표본평균은 거의 확실하게 0으로 수렴한다.",
      "변수들은 독립이 아니며 표본평균은 거의 확실하게 Z로 수렴한다.",
      "변수들은 독립이며 표본평균은 거의 확실하게 Z로 수렴한다.",
      "변수들은 독립이 아니며 표본평균은 거의 확실하게 0으로 수렴한다."
    ],
    "en": [
      "Let \\(Z\\) be uniform on \\(\\{1,2\\}\\), independent of i.i.d. fair signs \\(\\varepsilon_i\\). Put \\(X_i=Z\\varepsilon_i\\). Which statement is correct?",
      "The absolute values of all \\(X_i\\) are equal to the same nonconstant \\(Z\\), so the variables are not independent. Their sample mean is \\(Z\\) times the sign sample mean, which converges almost surely to zero.",
      "The variables are independent, and their sample mean converges to 0 almost surely.",
      "The variables are dependent, and their sample mean converges to Z almost surely.",
      "The variables are independent, and their sample mean converges to Z almost surely.",
      "The variables are dependent, and their sample mean converges to 0 almost surely."
    ]
  },
  "pb06.klenke.ch05.q07": {
    "source": [
      "독립인 중심화 변수 \\(X_n\\)의 분산이 \\(n\\)이다. \\(S_n=\\sum_{k=1}^n X_k\\)일 때 반드시 성립하는 것은?",
      "\\(E(S_n/n)^2=(n+1)/(2n)\\)이므로 극한은 1/2이다. 반면 \\(S_n/n^{3/2}\\)의 이차 모멘트는 0으로 간다. 정규 변수의 경우 \\(S_n/n\\)은 0으로 확률수렴하지 않는다.",
      "\\(S_n/n\\to0\\) in \\(L^2\\)",
      "\\(S_n/n\\)은 0으로 확률수렴",
      "\\(S_n/n^{3/2}\\to0\\) in \\(L^2\\)",
      "\\(E S_n^2=n\\)"
    ],
    "en": [
      "Independent centered variables \\(X_n\\) have variance \\(n\\). What must hold for \\(S_n=\\sum_{k=1}^n X_k\\)?",
      "\\(E(S_n/n)^2=(n+1)/(2n)\\) tends to 1/2, whereas the second moment of \\(S_n/n^{3/2}\\) tends to zero. Gaussian variables give a counterexample to convergence of \\(S_n/n\\) in probability to zero.",
      "\\(S_n/n\\to0\\) in \\(L^2\\)",
      "\\(S_n/n\\) converges in probability to zero",
      "\\(S_n/n^{3/2}\\to0\\) in \\(L^2\\)",
      "\\(E S_n^2=n\\)"
    ]
  },
  "pb06.klenke.ch05.q08": {
    "source": [
      "독립 동일분포 \\(X_i\\)가 평균 0, 이차 모멘트 2, 사차 모멘트 10을 가진다. \\(E(X_1+X_2+X_3)^4\\)를 구하라. 답은 정수로 입력하라.",
      "홀수 지수가 1인 항은 소멸한다. 남는 항은 \\(3\\cdot10+6\\binom32\\cdot4=102\\)이다."
    ],
    "en": [
      "I.i.d. \\(X_i\\) have mean 0, second moment 2 and fourth moment 10. Find \\(E(X_1+X_2+X_3)^4\\). Enter an integer.",
      "Terms containing a factor of exponent one vanish. The remaining terms give \\(3\\cdot10+6\\binom32\\cdot4=102\\)."
    ]
  },
  "pb06.klenke.ch05.q09": {
    "source": [
      "독립 사건 \\(A_n\\)의 확률은 \\(1/n^2\\)이다. \\(X_n=n^2\\mathbf1_{A_n}\\)이고 \\(T_n=n^{-1}\\sum_{k=1}^n X_k\\)이다. \\(\\lim_n ET_n-\\lim_n T_n\\)의 거의 확실한 값을 구하라. 답은 정수로 입력하라.",
      "Borel–Cantelli에 의해 유한 번만 발생하므로 표본평균은 0으로 간다. 각 기댓값은 1이므로 차는 1이다."
    ],
    "en": [
      "Independent events \\(A_n\\) have probabilities \\(1/n^2\\). Set \\(X_n=n^2\\mathbf1_{A_n}\\) and \\(T_n=n^{-1}\\sum_{k=1}^n X_k\\). Find the almost sure value of \\(\\lim_n ET_n-\\lim_n T_n\\). Enter an integer.",
      "By Borel–Cantelli only finitely many events occur, so the sample mean tends to zero. Each expectation is 1, giving difference 1."
    ]
  },
  "pb06.klenke.ch06.q01": {
    "source": [
      "거의 확실한 수렴이 항상 함의하는 것은?",
      "거의 확실한 수렴은 확률수렴을 함의한다. 나머지는 추가 조건이 필요하다.",
      "\\(L^1\\) 수렴",
      "확률수렴",
      "\\(L^2\\) 수렴",
      "기댓값 수렴"
    ],
    "en": [
      "What does almost sure convergence always imply?",
      "Almost sure convergence implies convergence in probability. The other properties require additional assumptions.",
      "Convergence in \\(L^1\\)",
      "Convergence in probability",
      "Convergence in \\(L^2\\)",
      "Convergence of expectations"
    ]
  },
  "pb06.klenke.ch06.q02": {
    "source": [
      "\\(X_n\\)이 분포상 상수 3으로 수렴한다. 반드시 성립하는 것은?",
      "상수로의 분포수렴은 확률수렴과 동치이다.",
      "\\(EX_n\\to3\\)",
      "거의 확실한 수렴",
      "\\(L^1\\) 수렴",
      "\\(P(|X_n-3|>1)\\to0\\)"
    ],
    "en": [
      "\\(X_n\\) converges in distribution to the constant 3. What must hold?",
      "Convergence in distribution to a constant is equivalent to convergence in probability.",
      "\\(EX_n\\to3\\)",
      "Almost sure convergence",
      "Convergence in \\(L^1\\)",
      "\\(P(|X_n-3|>1)\\to0\\)"
    ]
  },
  "pb06.klenke.ch06.q03": {
    "source": [
      "\\(X_n\\to X\\) 거의 확실하게, \\(|X_n|\\le Y\\)이고 \\(EY<\\infty\\)이다. 반드시 성립하는 것은?",
      "\\(|X|\\le Y\\) 거의 확실하게 성립하고 지배수렴정리를 차이에 적용한다.",
      "\\(E|X_n-X|\\to0\\)",
      "\\(E|X_n-X|^2\\to0\\)",
      "\\(X_n=X\\) eventually a.s.",
      "\\(X\\)는 본질적으로 유계"
    ],
    "en": [
      "Suppose \\(X_n\\to X\\) almost surely, \\(|X_n|\\le Y\\), and \\(EY<\\infty\\). What must hold?",
      "\\(|X|\\le Y\\) almost surely; apply dominated convergence to the absolute difference.",
      "\\(E|X_n-X|\\to0\\)",
      "\\(E|X_n-X|^2\\to0\\)",
      "\\(X_n=X\\) eventually a.s.",
      "\\(X\\) is essentially bounded"
    ]
  },
  "pb06.klenke.ch06.q04": {
    "source": [
      "\\(U\\)가 \\((0,1)\\) 위의 균등변수이고 \\(X_n=U^n\\)이라 하자. \\(\\lim_{n\\to\\infty}nP(X_n>e^{-1})\\)을 구하여라. 답은 정수로 입력하라.",
      "확률이 \\(1-e^{-1/n}\\)이므로 배율을 곱한 극한은 \\(1\\)이다."
    ],
    "en": [
      "Let \\(U\\) be uniform on \\((0,1)\\) and set \\(X_n=U^n\\). Find \\(\\lim_{n\\to\\infty}nP(X_n>e^{-1})\\). Enter an integer.",
      "The probability is \\(1-e^{-1/n}\\), so the scaled limit is \\(1\\)."
    ]
  },
  "pb06.klenke.ch06.q05": {
    "source": [
      "확률수렴하면 반드시 전체 수열이 거의 확실하게 수렴한다.",
      "독립 사건의 확률이 1/n이면 지시변수는 확률수렴으로 0에 가지만 두 번째 Borel–Cantelli 정리에 의해 무한 번 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Convergence in probability implies almost sure convergence of the entire sequence.",
      "Indicators of independent events of probability 1/n converge in probability to zero but equal one infinitely often by the second Borel–Cantelli lemma.",
      "True",
      "False"
    ]
  },
  "pb06.klenke.ch06.q06": {
    "source": [
      "\\(X_n\\to X\\) 확률수렴하고 \\(\\sup_n E|X_n|^2<\\infty\\)이다. 반드시 성립하는 가장 강한 아래 결론은?",
      "이차 모멘트 유계성은 균등적분가능성을 주므로 Vitali 정리에 의해 L1 수렴한다. \\(X_n=\\sqrt n\\mathbf1_{\\{U<1/n\\}}\\)은 L2 수렴 반례이다. 독립 지시변수는 거의 확실한 수렴 반례이다.",
      "거의 확실한 수렴",
      "\\(L^2\\) 수렴",
      "\\(L^1\\) 수렴",
      "\\(L^\\infty\\) 수렴"
    ],
    "en": [
      "Suppose \\(X_n\\to X\\) in probability and \\(\\sup_n E|X_n|^2<\\infty\\). Which of the following conclusions must hold?",
      "The second-moment bound gives uniform integrability, hence L1 convergence by Vitali. \\(X_n=\\sqrt n\\mathbf1_{\\{U<1/n\\}}\\) disproves L2 convergence. Independent indicators of probability 1/n disprove almost sure convergence.",
      "Almost sure convergence",
      "Convergence in \\(L^2\\)",
      "Convergence in \\(L^1\\)",
      "Convergence in \\(L^\\infty\\)"
    ]
  },
  "pb06.klenke.ch06.q07": {
    "source": [
      "\\(Z\\)가 대칭 Rademacher 변수이고 \\(X_n=(-1)^n Z\\), \\(Y_n=Z\\)이다. 옳은 것은?",
      "두 주변분포는 항상 Z의 분포이나 합은 짝수에서 2Z, 홀수에서 0이다. 따라서 합의 분포는 수렴하지 않는다.",
      "\\(X_n\\)은 Z로 확률수렴",
      "\\(X_n,Y_n\\)은 각각 분포수렴하지만 합은 분포수렴하지 않음",
      "합은 0으로 분포수렴",
      "\\(X_n-Y_n\\)은 0으로 확률수렴"
    ],
    "en": [
      "Let \\(Z\\) be symmetric Rademacher, \\(X_n=(-1)^n Z\\), and \\(Y_n=Z\\). Which is correct?",
      "Both marginal laws are always the law of Z, but the sum is 2Z for even n and zero for odd n. Thus the sum has no distributional limit.",
      "\\(X_n\\) converges in probability to Z",
      "\\(X_n,Y_n\\) each converge in distribution but their sum does not",
      "The sum converges in distribution to zero",
      "\\(X_n-Y_n\\) converges in probability to zero"
    ]
  },
  "pb06.klenke.ch06.q08": {
    "source": [
      "\\(U\\)는 (0,1) 균등분포이고 \\(X_n=\\mathbf1_{\\{U<1/2+1/(4n)\\}}\\), \\(X=\\mathbf1_{\\{U<1/2\\}}\\)이다. \\(D_n=X_n-X\\)라 할 때 \\(\\lim_n 16n\\operatorname{Cov}(D_n,X)\\)을 구하라. 답은 정수로 입력하라.",
      "차이는 길이 \\(1/(4n)\\)인 구간에서만 1이고 그 구간에서 X는 0이다. 따라서 \\(E(D_nX)=0\\), \\(ED_n=1/(4n)\\), \\(EX=1/2\\)이므로 공분산은 \\(-1/(8n)\\)이다. 답은 -2이다."
    ],
    "en": [
      "Let \\(U\\) be uniform on (0,1), \\(X_n=\\mathbf1_{\\{U<1/2+1/(4n)\\}}\\), and \\(X=\\mathbf1_{\\{U<1/2\\}}\\). Set \\(D_n=X_n-X\\). Find \\(\\lim_n 16n\\operatorname{Cov}(D_n,X)\\). Enter an integer.",
      "The difference is one only on an interval of length \\(1/(4n)\\), where X is zero. Hence \\(E(D_nX)=0\\), \\(ED_n=1/(4n)\\), and \\(EX=1/2\\), giving covariance \\(-1/(8n)\\). The answer is -2."
    ]
  },
  "pb06.klenke.ch06.q09": {
    "source": [
      "\\(X_n\\)은 확률 1/2씩 \\(-1+1/n\\)과 \\(2+1/n\\)을 취한다. 분포극한을 \\(X\\)라 할 때 \\(4\\lim_n P(X_n\\le -1)-4P(X\\le -1)\\)을 구하라. 답은 정수로 입력하라.",
      "극한은 -1과 2에 각각 질량 1/2을 갖는다. 첫 확률은 항상 0이고 극한 변수의 확률은 1/2이다. -1은 분포함수의 불연속점이므로 모순이 아니다. 답은 -2이다."
    ],
    "en": [
      "\\(X_n\\) takes values \\(-1+1/n\\) and \\(2+1/n\\) with equal probabilities. Let \\(X\\) be its distributional limit. Find \\(4\\lim_n P(X_n\\le -1)-4P(X\\le -1)\\). Enter an integer.",
      "The limit has mass 1/2 at each of -1 and 2. The first probability is always zero, whereas the limiting variable has probability 1/2. There is no contradiction because -1 is a discontinuity of the limiting CDF. The answer is -2."
    ]
  }
});
