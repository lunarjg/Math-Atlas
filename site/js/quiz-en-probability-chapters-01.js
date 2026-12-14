// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pr01.billingsley.ch04.q01": {
    "source": [
      "\\(\\mathcal G\\)가 부분 \\(\\sigma\\)-대수이고 \\(X\\)가 적분가능하며 \\(Y=E[X\\mid\\mathcal G]\\)일 때 반드시 성립하는 것은?",
      "조건부기댓값의 정의에서 전체 공간을 택하면 된다.",
      "\\(Y=X\\)가 거의 확실히 성립한다.",
      "\\(E[Y]=E[X]\\)",
      "\\(Y\\)는 상수이다.",
      "\\(Y\\)는 \\(X\\)와 독립이다."
    ],
    "en": [
      "If \\(\\mathcal G\\) is a sub-\\(\\sigma\\)-algebra, \\(X\\) is integrable, and \\(Y=E[X\\mid\\mathcal G]\\), which must hold?",
      "Take the entire sample space in the definition of conditional expectation.",
      "\\(Y=X\\) a.s.",
      "\\(E[Y]=E[X]\\)",
      "\\(Y\\) is constant.",
      "\\(Y\\) is independent of \\(X\\)."
    ]
  },
  "pr01.billingsley.ch04.q02": {
    "source": [
      "독립인 적분가능 확률변수 \\(X,Y\\)에 대해 항상 성립하는 것은?",
      "독립성에 의해 절댓값의 곱도 적분가능하며 기댓값이 인수분해된다.",
      "\\(E[X^2]<\\infty\\)",
      "\\(E[|XY|]=|E[X]E[Y]|\\)",
      "\\(E[XY]=E[X]E[Y]\\)",
      "\\(X+Y\\)는 유계이다."
    ],
    "en": [
      "Which always holds for independent integrable random variables \\(X,Y\\)?",
      "Independence makes the product integrable and factors its expectation.",
      "\\(E[X^2]<\\infty\\)",
      "\\(E[|XY|]=|E[X]E[Y]|\\)",
      "\\(E[XY]=E[X]E[Y]\\)",
      "\\(X+Y\\) is bounded."
    ]
  },
  "pr01.billingsley.ch04.q03": {
    "source": [
      "\\(P(X=k)=2^{-k}\\) (\\(k=1,2,\\ldots\\))일 때 \\(E[X^2]\\)을 구하라. 답은 정수로 입력하라.",
      "급수 공식 \\(\\sum_{k\\ge1}k^2r^k=r(1+r)/(1-r)^3\\)에 \\(r=1/2\\)를 대입하면 6이다."
    ],
    "en": [
      "Find \\(E[X^2]\\) when \\(P(X=k)=2^{-k}\\) for \\(k=1,2,\\ldots\\). Enter an integer.",
      "Substituting \\(r=1/2\\) into \\(\\sum_{k\\ge1}k^2r^k=r(1+r)/(1-r)^3\\) gives 6."
    ]
  },
  "pr01.billingsley.ch04.q04": {
    "source": [
      "독립인 평균 영 확률변수 \\(X_i\\)가 \\(\\operatorname{Var}(X_i)=i\\)를 만족한다. \\(n\\to\\infty\\)일 때 \\(n^{-1}\\sum_{i=1}^nX_i\\)의 분산의 극한은?",
      "분산은 \\(n(n+1)/(2n^2)\\)이므로 극한은 \\(1/2\\)이다.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(\\infty\\)"
    ],
    "en": [
      "Independent mean-zero variables \\(X_1,\\ldots,X_n\\) satisfy \\(\\operatorname{Var}(X_i)=i\\). As \\(n\\to\\infty\\), what is the limiting variance of \\(n^{-1}\\sum_{i=1}^nX_i\\)?",
      "The variance is \\(n(n+1)/(2n^2)\\), with limit \\(1/2\\).",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(\\infty\\)"
    ]
  },
  "pr01.billingsley.ch04.q05": {
    "source": [
      "\\(X_n\\ge0\\), \\(X_n\\to X\\) a.s.이면 \\(E[X]\\le\\liminf_n E[X_n]\\)이다.",
      "Fatou 보조정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X_n\\ge0\\) and \\(X_n\\to X\\) a.s., then \\(E[X]\\le\\liminf_n E[X_n]\\).",
      "Apply Fatou’s lemma.",
      "True",
      "False"
    ]
  },
  "pr01.billingsley.ch04.q06": {
    "source": [
      "\\(U\\)가 \\((-1,1)\\)에서 균등분포이고 \\(V=U^2\\)이다. 옳은 것은?",
      "대칭성으로 \\(E[UV]=E[U^3]=0\\)이고 \\(E[U]=0\\)이다. 그러나 비상수인 \\(V\\)는 \\(U\\)의 함수이므로 독립일 수 없다.",
      "독립이고 공분산이 0이다.",
      "독립이고 공분산이 양수이다.",
      "종속이고 공분산이 0이다.",
      "종속이고 공분산이 음수이다."
    ],
    "en": [
      "Let \\(U\\) be uniform on \\((-1,1)\\) and \\(V=U^2\\). Which is correct?",
      "Symmetry gives \\(E[UV]=E[U^3]=0\\) and \\(E[U]=0\\). But the nonconstant variable \\(V\\) is a function of \\(U\\), so they cannot be independent.",
      "Independent with zero covariance.",
      "Independent with positive covariance.",
      "Dependent with zero covariance.",
      "Dependent with negative covariance."
    ]
  },
  "pr01.billingsley.ch04.q07": {
    "source": [
      "독립인 \\(X_i\\)는 각각 확률 \\(1/(2i^2)\\)로 \\(i,-i\\)를 취하고, 그 외에는 0이다. \\(S_n=\\sum_{i=1}^nX_i\\), \\(Y_n=S_n/\\sqrt n\\)이다. \\(\\lim_{n\\to\\infty} E[Y_n^2]-E[(\\lim_{n\\to\\infty}Y_n)^2]\\)를 구하라. 안쪽 극한은 거의 확실한 극한이다. 답은 정수로 입력하라.",
      "\\(\\sum_i P(X_i\\ne0)=\\sum_i i^{-2}<\\infty\\)이므로 Borel–Cantelli에 따라 \\(S_n\\)은 거의 확실히 결국 상수이고 \\(Y_n\\to0\\)이다. 그러나 각 \\(X_i\\)의 평균은 0, 분산은 1이므로 독립성에 의해 \\(E[Y_n^2]=n/n=1\\)이다. 따라서 격차는 1이다."
    ],
    "en": [
      "Independent \\(X_i\\) take values \\(i,-i\\) with probability \\(1/(2i^2)\\) each and 0 otherwise. Set \\(S_n=\\sum_{i=1}^n X_i\\), \\(Y_n=S_n/\\sqrt n\\). Find \\(\\lim_{n\\to\\infty}E[Y_n^2]-E[(\\lim_{n\\to\\infty}Y_n)^2]\\), where the inside limit is almost sure. Enter an integer.",
      "Since \\(\\sum_iP(X_i\\ne0)=\\sum_i i^{-2}<\\infty\\), Borel–Cantelli makes \\(S_n\\) eventually constant almost surely, so \\(Y_n\\to0\\). But each \\(X_i\\) has mean zero and variance 1, and independence gives \\(E[Y_n^2]=n/n=1\\). The gap is 1."
    ]
  },
  "pr01.billingsley.ch04.q08": {
    "source": [
      "\\(X_n\\to X\\) 확률수렴하고 \\(\\sup_n E[|X_n|^{3/2}]<\\infty\\)이다. 반드시 성립하는 것은?",
      "꼬리 기댓값은 \\(K^{-1/2}\\sup_n E[|X_n|^{3/2}]\\) 이하이다. 균등적분가능성과 확률수렴으로 L1 수렴을 얻는다.",
      "\\(X_n\\to X\\) a.s.",
      "\\(E[|X_n-X|^2]\\to0\\)",
      "모든 \\(X_n\\)은 유계이다.",
      "\\(E[|X_n-X|]\\to0\\)"
    ],
    "en": [
      "Suppose \\(X_n\\to X\\) in probability and \\(\\sup_n E[|X_n|^{3/2}]<\\infty\\). Which must hold?",
      "Tail expectations are bounded by \\(K^{-1/2}\\sup_n E[|X_n|^{3/2}]\\). Uniform integrability and convergence in probability imply L1 convergence.",
      "\\(X_n\\to X\\) a.s.",
      "\\(E[|X_n-X|^2]\\to0\\)",
      "Every \\(X_n\\) is bounded.",
      "\\(E[|X_n-X|]\\to0\\)"
    ]
  },
  "pr01.billingsley.ch04.q09": {
    "source": [
      "독립 동일분포인 음이 아닌 \\(X_i\\)는 \\(P(X_i>x)=(1+x)^{-3}\\)을 \\(x\\ge0\\)에서 만족한다. \\(Y_i=(X_i-1)_+\\), \\(N_n=\\sum_{i=1}^n\\mathbf{1}_{\\{X_i>1\\}}\\)라 할 때 \\((\\sum_{i=1}^nY_i)/N_n\\)의 거의 확실한 극한의 두 배를 구하라. 분모가 0이면 비율을 0으로 정의한다. 답은 정수로 입력하라.",
      "꼬리적분 공식으로 \\(E[Y_i]=\\int_1^\\infty(1+x)^{-3}\\,dx=1/8\\)이고 \\(P(X_i>1)=1/8\\)이다. 강한 큰수의 법칙을 분자와 분모에 각각 적용한 뒤 \\(n\\)으로 나누면 둘 다 \\(1/8\\)로 수렴한다. 따라서 비율은 거의 확실히 1로 수렴한다. 답은 2이다."
    ],
    "en": [
      "Let \\(X_i\\) be i.i.d. nonnegative variables satisfying \\(P(X_i>x)=(1+x)^{-3}\\) for \\(x\\ge0\\). Put \\(Y_i=(X_i-1)_+\\) and \\(N_n=\\sum_{i=1}^n\\mathbf{1}_{\\{X_i>1\\}}\\). Find twice the almost sure limit of \\((\\sum_{i=1}^nY_i)/N_n\\), setting the ratio to zero when \\(N_n=0\\). Enter an integer.",
      "The tail integral gives \\(E[Y_i]=\\int_1^\\infty(1+x)^{-3}\\,dx=1/8\\), while \\(P(X_i>1)=1/8\\). The strong law applied separately to numerator and denominator after division by \\(n\\) gives \\(1/8\\) for each. Thus the ratio tends to 1 almost surely. The answer is 2."
    ]
  },
  "pr01.billingsley.ch05.q01": {
    "source": [
      "\\(X_n\\Rightarrow X\\)일 때 분포함수 \\(F_n(x)\\to F(x)\\)가 보장되는 점은?",
      "분포수렴의 분포함수 판정법이다.",
      "극한 분포함수의 모든 연속점",
      "극한 분포함수의 모든 불연속점",
      "유리수 전체",
      "정수 전체"
    ],
    "en": [
      "If \\(X_n\\Rightarrow X\\), at which points is \\(F_n(x)\\to F(x)\\) guaranteed?",
      "This is the distribution-function criterion for weak convergence.",
      "Every continuity point of the limiting CDF",
      "Every discontinuity point of the limiting CDF",
      "All rational numbers",
      "All integers"
    ]
  },
  "pr01.billingsley.ch05.q02": {
    "source": [
      "\\(X_n\\Rightarrow X\\)이고 \\(g(x)=x^2\\)이다. 추가 가정 없이 성립하는 것은?",
      "연속사상 정리에 의해 제곱의 분포수렴이 성립한다. 모멘트 수렴은 별도 조건이 필요하다.",
      "\\(E[X_n^2]\\to E[X^2]<\\infty\\)",
      "\\(X_n\\to X\\) a.s.",
      "\\(g(X_n)\\Rightarrow g(X)\\)",
      "\\(E[|X_n-X|]\\to0\\)"
    ],
    "en": [
      "Let \\(X_n\\Rightarrow X\\) and \\(g(x)=x^2\\). Which holds without additional assumptions?",
      "The continuous mapping theorem gives weak convergence of the squares. Moment convergence requires additional conditions.",
      "\\(E[X_n^2]\\to E[X^2]<\\infty\\)",
      "\\(X_n\\to X\\) a.s.",
      "\\(g(X_n)\\Rightarrow g(X)\\)",
      "\\(E[|X_n-X|]\\to0\\)"
    ]
  },
  "pr01.billingsley.ch05.q03": {
    "source": [
      "\\(X_n\\)의 특성함수가 \\(\\exp(3it-2t^2-t^2/n)\\)이다. 극한 분포의 분산을 구하라. 답은 정수로 입력하라.",
      "극한 특성함수는 평균 3, 분산 4인 정규분포의 특성함수이다. Lévy 연속성 정리를 적용한다."
    ],
    "en": [
      "The characteristic function of \\(X_n\\) is \\(\\exp(3it-2t^2-t^2/n)\\). Find the variance of the limiting distribution. Enter an integer.",
      "The limiting characteristic function is that of a normal distribution with mean 3 and variance 4. Apply Lévy’s continuity theorem."
    ]
  },
  "pr01.billingsley.ch05.q04": {
    "source": [
      "\\(X_n\\Rightarrow 7\\)일 때 반드시 성립하는 것은?",
      "상수로의 분포수렴은 그 상수로의 확률수렴과 동치이다.",
      "\\(E[X_n]\\to7\\)",
      "\\(X_n\\)은 7로 확률수렴한다.",
      "\\(P(X_n=7)\\to1\\)",
      "\\(X_n\\to7\\) a.s."
    ],
    "en": [
      "If \\(X_n\\Rightarrow 7\\), which must hold?",
      "Convergence in distribution to a constant is equivalent to convergence in probability to that constant.",
      "\\(E[X_n]\\to7\\)",
      "\\(X_n\\to7\\) in probability",
      "\\(P(X_n=7)\\to1\\)",
      "\\(X_n\\to7\\) a.s."
    ]
  },
  "pr01.billingsley.ch05.q05": {
    "source": [
      "\\(X_n\\Rightarrow X\\)이면 모든 유계 연속 실함수 \\(f\\)에 대해 \\(E[f(X_n)]\\to E[f(X)]\\)이다.",
      "약수렴의 유계 연속함수 판정법이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X_n\\Rightarrow X\\), then \\(E[f(X_n)]\\to E[f(X)]\\) for every bounded continuous real-valued function \\(f\\).",
      "This is the bounded continuous function criterion for weak convergence.",
      "True",
      "False"
    ]
  },
  "pr01.billingsley.ch05.q06": {
    "source": [
      "\\(X_n\\)이 \\([-n,n]\\)에서 균등분포이다. 특성함수의 점별 극한에 대한 올바른 설명은?",
      "\\(t\\ne0\\)에서 \\(\\sin(nt)/(nt)\\to0\\)이고 원점에서는 1이다. 극한이 원점에서 불연속이므로 확률분포의 특성함수가 아니며 분포수렴하지 않는다.",
      "항상 0이며 정규분포를 나타낸다.",
      "항상 1이며 점질량을 나타낸다.",
      "원점에서 연속인 특성함수이다.",
      "원점에서 불연속이며 확률분포의 특성함수가 아니다."
    ],
    "en": [
      "Let \\(X_n\\) be uniform on \\([-n,n]\\). Which correctly describes the pointwise limit of its characteristic functions?",
      "For \\(t\\ne0\\), \\(\\sin(nt)/(nt)\\to0\\), while the value at zero is 1. The limit is discontinuous at zero, so it is not a characteristic function and there is no weak limit.",
      "It is identically zero and represents a normal distribution.",
      "It is identically one and represents a point mass.",
      "It is a characteristic function continuous at zero.",
      "It is discontinuous at zero and is not a characteristic function."
    ]
  },
  "pr01.billingsley.ch05.q07": {
    "source": [
      "각 \\(n\\)에서 \\(X_n\\)은 표준정규이고, \\(X_n\\)과 독립인 부호 \\(\\varepsilon_n\\)은 짝수 \\(n\\)에서 확률 \\(3/4\\), 홀수 \\(n\\)에서 확률 \\(1/4\\)로 \\(+1\\)을 취하고 그 외에는 \\(-1\\)이다. \\(Y_n=\\varepsilon_n X_n\\)으로 놓고 \\(X_n+Y_n\\)의 짝수 및 홀수 부분수열의 극한 분포를 비교하라. 두 극한의 네 번째 모멘트 차이(짝수 빼기 홀수)는? 답은 정수로 입력하라.",
      "대칭성으로 \\(Y_n\\) 역시 표준정규이지만, 합은 \\(\\varepsilon_n=1\\)이면 \\(2X_n\\), 아니면 0이다. 각 부분수열의 분포는 고정된 혼합 분포이고, 네 번째 모멘트는 각각 \\(16\\cdot3\\)에 혼합 가중치 \\(3/4,\\ 1/4\\)를 곱한 값이다. 따라서 차이는 \\(48(3/4-1/4)=24\\)이다."
    ],
    "en": [
      "For each \\(n\\), \\(X_n\\) is standard normal and \\(\\varepsilon_n\\) is an independent sign, equal to \\(+1\\) with probability \\(3/4\\) for even \\(n\\) and \\(1/4\\) for odd \\(n\\), and \\(-1\\) otherwise. Put \\(Y_n=\\varepsilon_nX_n\\) and consider the limiting laws of the even and odd subsequences of \\(X_n+Y_n\\). What is the difference of their fourth moments (even minus odd)? Enter an integer.",
      "By symmetry \\(Y_n\\) is also standard normal, but the sum equals \\(2X_n\\) when \\(\\varepsilon_n=1\\) and zero otherwise. Each subsequence has a fixed mixture law; its fourth moment is \\(16\\cdot3\\) times the respective mixture weight \\(3/4\\) or \\(1/4\\). The difference is \\(48(3/4-1/4)=24\\)."
    ]
  },
  "pr01.billingsley.ch05.q08": {
    "source": [
      "\\(X_n\\Rightarrow X\\)이고 \\(X\\)는 0에서 확률 \\(1/3\\), 1에서 확률 \\(2/3\\)의 질량을 갖는다. 다음 \\(P(X_n\\in A)\\) 중 극한이 반드시 \\(2/3\\)인 것은?",
      "\\((1/2,3/2)\\)의 경계에는 극한 분포의 질량이 없으므로 Portmanteau 정리로 그 확률은 \\(2/3\\)에 수렴한다. 나머지 집합에는 경계 원자가 있다. \\(X_n=X+1/n\\)이면 \\(\\{1\\}\\), \\(X_n=X-1/n\\)이면 \\([1,\\infty)\\), \\(X_n=X+1/n\\)이면 \\((0,\\infty)\\)에 대한 주장이 각각 성립하지 않는다.",
      "\\((1/2,3/2)\\)",
      "\\(\\{1\\}\\)",
      "\\([1,\\infty)\\)",
      "\\((0,\\infty)\\)"
    ],
    "en": [
      "Suppose \\(X_n\\Rightarrow X\\), where \\(X\\) has mass \\(1/3\\) at 0 and \\(2/3\\) at 1. For which set \\(A\\) must \\(P(X_n\\in A)\\) converge to \\(2/3\\)?",
      "The boundary of \\((1/2,3/2)\\) has zero limiting mass, so the Portmanteau theorem gives probability limit \\(2/3\\). Each other boundary contains an atom: choosing \\(X_n=X+1/n\\) for \\(\\{1\\}\\) or \\((0,\\infty)\\), and \\(X_n=X-1/n\\) for \\([1,\\infty)\\), disproves the respective claim.",
      "\\((1/2,3/2)\\)",
      "\\(\\{1\\}\\)",
      "\\([1,\\infty)\\)",
      "\\((0,\\infty)\\)"
    ]
  },
  "pr01.billingsley.ch05.q09": {
    "source": [
      "\\(B_{n,1},\\ldots,B_{n,n}\\)은 각 행에서 독립인 Bernoulli 확률변수이고 성공확률은 \\(3/n\\) (\\(n\\ge3\\))이다. \\(T_n=\\sum_j B_{n,j}\\)의 극한 분포의 두 번째 모멘트를 구하라. 답은 정수로 입력하라.",
      "특성함수 \\((1+3(e^{it}-1)/n)^n\\)은 \\(\\exp(3(e^{it}-1))\\)로 수렴한다. 극한은 Poisson(3)이며 두 번째 모멘트는 \\(3+3^2=12\\)이다."
    ],
    "en": [
      "Within each row, \\(B_{n,1},\\ldots,B_{n,n}\\) are independent Bernoulli variables with success probability \\(3/n\\) for \\(n\\ge3\\). Find the second moment of the limiting distribution of \\(T_n=\\sum_j B_{n,j}\\). Enter an integer.",
      "The characteristic functions \\((1+3(e^{it}-1)/n)^n\\) converge to \\(\\exp(3(e^{it}-1))\\). The limit is Poisson(3), whose second moment is \\(3+3^2=12\\)."
    ]
  }
});
