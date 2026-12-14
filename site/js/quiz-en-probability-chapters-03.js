// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pb03.williams.ch06.q01": {
    "source": [
      "\\(P(X=-3)=1/4, P(X=1)=3/4\\)일 때 \\(E|X|\\)는?",
      "\\(3/4+3/4=3/2\\)이다.",
      "0",
      "1",
      "\\(3/2\\)",
      "3"
    ],
    "en": [
      "If \\(P(X=-3)=1/4, P(X=1)=3/4\\), what is \\(E|X|\\)?",
      "\\(3/4+3/4=3/2\\).",
      "0",
      "1",
      "\\(3/2\\)",
      "3"
    ]
  },
  "pb03.williams.ch06.q02": {
    "source": [
      "\\(X\\ge0\\), \\(EX=6\\)일 때 반드시 성립하는 것은?",
      "Markov 부등식으로 \\(P(X\\ge12)\\le1/2\\)이다.",
      "\\(X\\le6\\) a.s.",
      "\\(P(X\\ge12)\\le1/2\\)",
      "\\(EX^2=36\\)",
      "\\(P(X=6)>0\\)"
    ],
    "en": [
      "If \\(X\\ge0\\) and \\(EX=6\\), which must hold?",
      "Markov’s inequality gives \\(P(X\\ge12)\\le1/2\\).",
      "\\(X\\le6\\) a.s.",
      "\\(P(X\\ge12)\\le1/2\\)",
      "\\(EX^2=36\\)",
      "\\(P(X=6)>0\\)"
    ]
  },
  "pb03.williams.ch06.q03": {
    "source": [
      "\\(X\\)가 \\(-5,2,9\\)를 각각 확률 \\(1/2,1/4,1/4\\)로 취한다. \\(E[\\min(X,2)]\\)의 두 배는? 답은 정수로 입력하라.",
      "절단 후 평균은 \\(-5/2+2/4+2/4=-3/2\\)이다."
    ],
    "en": [
      "\\(X\\) takes \\(-5,2,9\\) with probabilities \\(1/2,1/4,1/4\\), respectively. Find twice \\(E[\\min(X,2)]\\). Enter an integer.",
      "After truncation the mean is \\(-5/2+2/4+2/4=-3/2\\)."
    ]
  },
  "pb03.williams.ch06.q04": {
    "source": [
      "\\(X\\in\\{-2,4\\}\\), \\(EX=1\\)이다. \\(EX^2\\)를 구하라. 답은 정수로 입력하라.",
      "\\(P(X=4)=1/2\\)이므로 \\(EX^2=(4+16)/2=10\\)이다."
    ],
    "en": [
      "Let \\(X\\in\\{-2,4\\}\\) and \\(EX=1\\). Find \\(EX^2\\). Enter an integer.",
      "\\(P(X=4)=1/2\\), so \\(EX^2=(4+16)/2=10\\)."
    ]
  },
  "pb03.williams.ch06.q05": {
    "source": [
      "\\(X\\)가 적분가능하면 \\(E[|X|\\mathbf1_{\\{|X|>n\\}}]\\to0\\)이다.",
      "피적분함수는 거의 확실히 0으로 수렴하고 \\(|X|\\)로 지배되므로 지배수렴정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X\\) is integrable, then \\(E[|X|\\mathbf1_{\\{|X|>n\\}}]\\to0\\).",
      "The integrands converge almost surely to zero and are dominated by \\(|X|\\); apply dominated convergence.",
      "True",
      "False"
    ]
  },
  "pb03.williams.ch06.q06": {
    "source": [
      "\\(U\\)가 \\((0,1)\\)에서 균등분포이고 \\(X_n=n\\mathbf1_{\\{U<1/n\\}}\\)이다. 옳은 것은?",
      "각 \\(U>0\\)에서 결국 0이지만 \\(EX_n=1\\)이다. 따라서 평균 수렴도 적분가능한 공통 지배함수도 없다.",
      "거의 확실히 1로 수렴한다.",
      "평균에서 0으로 수렴한다.",
      "적분가능한 공통 지배함수가 있다.",
      "거의 확실히 0으로 수렴하지만 기댓값은 1이다."
    ],
    "en": [
      "Let \\(U\\) be uniform on \\((0,1)\\) and \\(X_n=n\\mathbf1_{\\{U<1/n\\}}\\). Which is correct?",
      "For every \\(U>0\\) the sequence is eventually zero, but \\(EX_n=1\\). Hence neither convergence in mean nor an integrable common dominator holds.",
      "It converges almost surely to 1.",
      "It converges in mean to 0.",
      "There is an integrable common dominator.",
      "It converges almost surely to 0 but its expectation is 1."
    ]
  },
  "pb03.williams.ch06.q07": {
    "source": [
      "\\(P(X=k)=P(X=-k)=1/(2k(k+1))\\), \\(k\\ge1\\)이다. 옳은 것은?",
      "대칭 절단의 평균은 0이지만 양의 부분과 음의 부분의 평균은 각각 \\(\\sum_{k\\ge1}1/(2(k+1))=\\infty\\)이다. 따라서 기댓값은 정의되지 않는다.",
      "대칭 절단 평균은 0이나 기댓값은 정의되지 않는다.",
      "기댓값은 0이다.",
      "기댓값은 양의 무한대이다.",
      "절대적분가능하다."
    ],
    "en": [
      "Let \\(P(X=k)=P(X=-k)=1/(2k(k+1))\\) for \\(k\\ge1\\). Which is correct?",
      "Symmetric truncations have mean zero, but both positive and negative parts have expectation \\(\\sum_{k\\ge1}1/(2(k+1))=\\infty\\). Thus the expectation is undefined.",
      "Symmetric truncations have mean zero, but the expectation is undefined.",
      "The expectation is zero.",
      "The expectation is positive infinity.",
      "It is absolutely integrable."
    ]
  },
  "pb03.williams.ch06.q08": {
    "source": [
      "\\(X,Y\\)는 유한한 실수값 확률변수이고 \\(X+Y\\)와 \\(X-Y\\)가 적분가능하다. 반드시 옳은 것은?",
      "\\(2X=(X+Y)+(X-Y)\\), \\(2Y=(X+Y)-(X-Y)\\)에 삼각부등식을 적용하면 둘 다 적분가능하다. 독립성이나 동일 분포는 필요 없다.",
      "독립이다.",
      "동일 분포이다.",
      "둘 다 적분가능하다.",
      "둘 다 평균이 0이다."
    ],
    "en": [
      "Let \\(X,Y\\) be finite real-valued random variables with \\(X+Y\\) and \\(X-Y\\) integrable. What must hold?",
      "Apply the triangle inequality to \\(2X=(X+Y)+(X-Y)\\) and \\(2Y=(X+Y)-(X-Y)\\). Both are integrable; independence and identical distributions are unnecessary.",
      "They are independent.",
      "They are identically distributed.",
      "Both are integrable.",
      "Both have mean zero."
    ]
  },
  "pb03.williams.ch06.q09": {
    "source": [
      "양의 정수값 확률변수 \\(N\\)에 대해 \\(P(N\\ge k)=2^{1-k}\\)이다. \\(E[(N-2)^+]\\)의 4배를 구하라.",
      "Tonelli 정리로 \\(E[(N-2)^+]=\\sum_{k=3}^\\infty P(N\\ge k)=1/2\\)이다."
    ],
    "en": [
      "For a positive integer-valued random variable \\(N\\), suppose \\(P(N\\ge k)=2^{1-k}\\). Find four times \\(E[(N-2)^+]\\).",
      "By Tonelli’s theorem, \\(E[(N-2)^+]=\\sum_{k=3}^\\infty P(N\\ge k)=1/2\\)."
    ]
  },
  "pb03.williams.ch07.q01": {
    "source": [
      "독립 동일분포 확률변수 \\(X_i\\)의 평균이 3이고 분산이 유한하다. \\(S_n=\\sum_{i=1}^n X_i\\)일 때 강한 대수의 법칙의 결론은?",
      "유한 분산은 적분가능성을 보장하며 강한 법칙에 의해 표본평균은 거의 확실히 3으로 수렴한다.",
      "\\(S_n\\to3\\) a.s.",
      "\\(S_n/n\\to3\\) a.s.",
      "\\(S_n/n\\to0\\) a.s.",
      "\\(S_n=3n\\) a.s."
    ],
    "en": [
      "Let \\(X_i\\) be i.i.d. with mean 3 and finite variance, and let \\(S_n=\\sum_{i=1}^n X_i\\). What is the conclusion of the strong law?",
      "Finite variance implies integrability, and the strong law gives almost sure convergence of the sample mean to 3.",
      "\\(S_n\\to3\\) a.s.",
      "\\(S_n/n\\to3\\) a.s.",
      "\\(S_n/n\\to0\\) a.s.",
      "\\(S_n=3n\\) a.s."
    ]
  },
  "pb03.williams.ch07.q02": {
    "source": [
      "사건 \\(A_n\\)에 대해 \\(\\sum_n P(A_n)<\\infty\\)이다. 독립성 가정 없이 무엇이 성립하는가?",
      "제1 Borel–Cantelli 보조정리에 의해 무한히 자주 발생할 확률은 0이다.",
      "모든 사건이 서로소이다.",
      "모든 사건의 확률이 0이다.",
      "거의 확실히 한 번도 발생하지 않는다.",
      "\\(P(A_n\\text{ i.o.})=0\\)"
    ],
    "en": [
      "For events \\(A_n\\), suppose \\(\\sum_n P(A_n)<\\infty\\). What holds without independence?",
      "The first Borel–Cantelli lemma gives probability zero for infinitely many occurrences.",
      "The events are pairwise disjoint.",
      "Every event has probability zero.",
      "Almost surely none occurs.",
      "\\(P(A_n\\text{ i.o.})=0\\)"
    ]
  },
  "pb03.williams.ch07.q03": {
    "source": [
      "독립인 \\(X_1,\\ldots,X_{12}\\)의 분산이 각각 3이다. 합의 분산은? 답은 정수로 입력하라.",
      "독립성으로 공분산이 0이므로 \\(12\\cdot3=36\\)이다."
    ],
    "en": [
      "Independent variables \\(X_1,\\ldots,X_{12}\\) each have variance 3. Find the variance of their sum. Enter an integer.",
      "Independence makes the covariances zero, giving \\(12\\cdot3=36\\)."
    ]
  },
  "pb03.williams.ch07.q04": {
    "source": [
      "독립 동일분포인 \\(X_i\\)의 평균은 0, 분산은 9이다. \\(S_n=\\sum_{i=1}^nX_i\\)일 때 Chebyshev 부등식의 표준 상계 \\(\\operatorname{Var}(S_{25}/25)/2^2\\)에 100을 곱한 값은? 답은 정수로 입력하라.",
      "표본평균의 분산은 \\(9/25\\)이므로 \\(100\\cdot9/(25\\cdot4)=9\\)이다."
    ],
    "en": [
      "Let \\(X_i\\) be i.i.d. with mean zero and variance 9, and let \\(S_n=\\sum_{i=1}^nX_i\\). Find 100 times the standard Chebyshev bound \\(\\operatorname{Var}(S_{25}/25)/2^2\\). Enter an integer.",
      "The sample mean has variance \\(9/25\\), giving \\(100\\cdot9/(25\\cdot4)=9\\)."
    ]
  },
  "pb03.williams.ch07.q05": {
    "source": [
      "동일 분포이고 적분가능하다는 가정만으로 표본평균이 공통 평균으로 거의 확실히 수렴한다.",
      "반례로 \\(X_i=Z\\)를 택하고 \\(Z\\)가 확률 \\(1/2\\)씩 0과 2를 취하게 하면 표본평균은 항상 \\(Z\\)이고 공통 평균은 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Identical distributions and integrability alone imply almost sure convergence of the sample mean to the common mean.",
      "For a counterexample take \\(X_i=Z\\), where \\(Z\\) takes 0 and 2 with probability \\(1/2\\) each. The sample mean is always \\(Z\\), whereas the common mean is 1.",
      "True",
      "False"
    ]
  },
  "pb03.williams.ch07.q06": {
    "source": [
      "\\(X_i\\ge0\\), \\(S_n=\\sum_{i=1}^n X_i\\)이고 \\(S_{k^2}/k^2\\to a<\\infty\\) a.s.이다. 전체 수열의 수렴을 보장하는 핵심 부등식은?",
      "\\(k^2\\le n<(k+1)^2\\)에서 합의 단조성으로 양쪽 상하계가 성립한다. 연속 제곱수의 비가 1로 수렴하므로 두 경계가 모두 \\(a\\)로 수렴한다.",
      "\\(S_n=S_{k^2}\\)",
      "\\(S_{k^2}/(k+1)^2\\le S_n/n\\le S_{(k+1)^2}/k^2\\)",
      "\\(S_n/n\\le S_{k^2}/k^2\\)",
      "\\(S_n/n\\ge S_{(k+1)^2}/k^2\\)"
    ],
    "en": [
      "Let \\(X_i\\ge0\\), \\(S_n=\\sum_{i=1}^n X_i\\), and suppose \\(S_{k^2}/k^2\\to a<\\infty\\) a.s. Which key inequality guarantees convergence of the full sequence?",
      "For \\(k^2\\le n<(k+1)^2\\), monotonicity of the sums gives the stated bounds. The ratio of consecutive squares tends to 1, so both bounds tend to \\(a\\).",
      "\\(S_n=S_{k^2}\\)",
      "\\(S_{k^2}/(k+1)^2\\le S_n/n\\le S_{(k+1)^2}/k^2\\)",
      "\\(S_n/n\\le S_{k^2}/k^2\\)",
      "\\(S_n/n\\ge S_{(k+1)^2}/k^2\\)"
    ]
  },
  "pb03.williams.ch07.q07": {
    "source": [
      "쌍별 독립인 \\(X_i\\)가 공통 평균 \\(\\mu\\)와 공통 유한 분산을 갖는다. 제곱부분수열에서 표본평균이 \\(\\mu\\)로 거의 확실히 수렴함을 보이는 데 충분한 논증은?",
      "공분산이 0이므로 Chebyshev 상계는 각 고정된 양의 오차에 대해 \\(C/k^2\\)이다. 제1 Borel–Cantelli를 적용하고 오차 \\(1/m\\)에 대한 가산 교집합을 취한다.",
      "제2 Borel–Cantelli만 적용한다.",
      "확률수렴이면 항상 거의 확실한 수렴이다.",
      "Chebyshev와 제1 Borel–Cantelli 및 가산 교집합을 사용한다.",
      "상호 독립성이 없으므로 불가능하다."
    ],
    "en": [
      "Pairwise independent \\(X_i\\) have common mean \\(\\mu\\) and common finite variance. Which argument suffices to prove almost sure convergence of the sample mean to \\(\\mu\\) along the square subsequence?",
      "Covariances vanish, so Chebyshev gives a bound \\(C/k^2\\) for each fixed positive tolerance. Apply the first Borel–Cantelli lemma and take the countable intersection over tolerances \\(1/m\\).",
      "Apply only the second Borel–Cantelli lemma.",
      "Convergence in probability always implies almost sure convergence.",
      "Use Chebyshev, the first Borel–Cantelli lemma, and a countable intersection.",
      "It is impossible without mutual independence."
    ]
  },
  "pb03.williams.ch07.q08": {
    "source": [
      "독립 동일분포인 \\(X_i\\)가 \\(P(X_i=k)=c/k^3\\), \\(k\\ge1\\)을 만족한다. 여기서 \\(c\\)는 정규화 상수이다. 옳은 것은?",
      "평균은 \\(c\\sum k^{-2}<\\infty\\)이고 이차 모멘트는 \\(c\\sum k^{-1}=\\infty\\)이다. 유한 분산을 요구하는 쉬운 증명은 직접 적용되지 않지만 적분가능한 iid 변수의 일반 강한 법칙은 적용된다.",
      "일반 강한 법칙은 적용되지만 유한 분산 증명은 직접 적용되지 않는다.",
      "평균이 무한하다.",
      "분산이 유한하다.",
      "표본평균은 거의 확실히 무한대로 발산한다."
    ],
    "en": [
      "Let i.i.d. \\(X_i\\) satisfy \\(P(X_i=k)=c/k^3\\) for \\(k\\ge1\\), where \\(c\\) is the normalizing constant. Which is correct?",
      "The mean is \\(c\\sum k^{-2}<\\infty\\), whereas the second moment is \\(c\\sum k^{-1}=\\infty\\). The elementary finite-variance proof does not apply directly, but the general strong law for integrable i.i.d. variables does.",
      "The general strong law applies, but the finite-variance proof does not apply directly.",
      "The mean is infinite.",
      "The variance is finite.",
      "The sample mean diverges almost surely to infinity."
    ]
  },
  "pb03.williams.ch07.q09": {
    "source": [
      "독립 동일분포인 \\(X_i\\)가 \\(-4,2\\)를 각각 확률 \\(3/4,1/4\\)로 취한다. \\(S_n=\\sum_{i=1}^nX_i\\)일 때 \\((S_{n^2}+S_{2n^2})/n^2\\)의 거의 확실한 극한의 두 배를 구하라. 답은 정수로 입력하라.",
      "평균은 \\(-3+1/2=-5/2\\)이다. 강한 법칙으로 두 부분수열의 정규화된 평균은 동시에 이 값으로 수렴한다. 주어진 식의 극한은 \\(3(-5/2)\\)이므로 두 배는 \\(-15\\)이다."
    ],
    "en": [
      "Let i.i.d. \\(X_i\\) take \\(-4,2\\) with probabilities \\(3/4,1/4\\), respectively. With \\(S_n=\\sum_{i=1}^nX_i\\), find twice the almost sure limit of \\((S_{n^2}+S_{2n^2})/n^2\\). Enter an integer.",
      "The mean is \\(-3+1/2=-5/2\\). By the strong law both normalized subsequence averages converge simultaneously to this value. The displayed limit is \\(3(-5/2)\\), so twice it is \\(-15\\)."
    ]
  }
});
