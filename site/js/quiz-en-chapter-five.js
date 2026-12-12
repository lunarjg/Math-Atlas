// English for the fifth question in each short applied-math chapter pool.
'use strict';
MA.quizEnglish.register({
  "ap.ode.q05": {
    "source": [
      "\\(y'=-3y,\\ y_0=4,\\ h=1/6\\)에서 전진 Euler 두 단계 후 \\(y_2\\)는?",
      "한 단계의 증폭인자는 \\(1-3h=1/2\\)이므로 \\(y_2=4(1/2)^2=1\\)이다."
    ],
    "en": [
      "For \\(y'=-3y,\\ y_0=4,\\ h=1/6\\), find \\(y_2\\) after two forward Euler steps.",
      "The amplification factor is \\(1-3h=1/2\\), so \\(y_2=4(1/2)^2=1\\)."
    ]
  },
  "ap.duality.q05": {
    "source": [
      "\\((x-1)^2\\)를 \\(4-x\\le0\\)에서 최소화할 때, 이 제약의 최적 KKT 승수는?",
      "최적점은 \\(x=4\\)이다. 정상성 \\(2(x-1)-\\lambda=0\\)에서 \\(\\lambda=6\\)이다."
    ],
    "en": [
      "Minimize \\((x-1)^2\\) subject to \\(4-x\\le0\\). What is the optimal KKT multiplier for this constraint?",
      "The minimizer is \\(x=4\\). Stationarity gives \\(2(x-1)-\\lambda=0\\), so \\(\\lambda=6\\)."
    ]
  },
  "ap.matrixsolve.q05": {
    "source": [
      "\\(A=\\begin{pmatrix}3&1\\\\1&2\\end{pmatrix}\\), \\(b=(7,4)^{\\mathsf T}\\)일 때 \\(Ax=b\\)의 해에서 두 번째 좌표는?",
      "둘째 식을 세 배 한 뒤 첫째 식을 빼면 \\(5x_2=12-7=5\\)이다."
    ],
    "en": [
      "Let \\(A=\\begin{pmatrix}3&1\\\\1&2\\end{pmatrix}\\) and \\(b=(7,4)^{\\mathsf T}\\). Find the second coordinate of the solution of \\(Ax=b\\).",
      "Subtract the first equation from three times the second to get \\(5x_2=12-7=5\\)."
    ]
  },
  "ap.channel.q05": {
    "source": [
      "소거 확률 \\(2/5\\)인 이진 소거 채널의 용량은 사용당 몇 비트인가?",
      "균등한 입력의 1비트는 소거되지 않을 때만 전달되므로 용량은 \\(1-2/5=3/5\\)이다."
    ],
    "en": [
      "What is the capacity in bits per use of a binary erasure channel with erasure probability \\(2/5\\)?",
      "A uniform input supplies one bit on a nonerased use, so capacity is \\(1-2/5=3/5\\)."
    ]
  },
  "ap.decision.q05": {
    "source": [
      "\\(\\theta\\)의 사후확률이 \\(\\theta=-1\\)에서 \\(1/3\\), \\(\\theta=2\\)에서 \\(2/3\\)이다. 제곱오차 손실에서 베이즈 행동은?",
      "사후평균 \\((-1)/3+2(2/3)=1\\)이 사후 기대손실을 최소화한다."
    ],
    "en": [
      "The posterior puts probability \\(1/3\\) on \\(\\theta=-1\\) and \\(2/3\\) on \\(\\theta=2\\). What is the Bayes action under squared error?",
      "The posterior mean \\((-1)/3+2(2/3)=1\\) minimizes posterior expected loss."
    ]
  },
  "ap.descent.q05": {
    "source": [
      "\\(f(x)=2(x-1)^2\\)에서 \\(x_0=5\\), 스텝 크기 \\(1/8\\)로 경사하강법을 한 번 적용한 \\(x_1\\)은?",
      "\\(f'(5)=16\\)이므로 \\(x_1=5-16/8=3\\)이다."
    ],
    "en": [
      "Apply one gradient-descent step to \\(f(x)=2(x-1)^2\\) from \\(x_0=5\\) with step size \\(1/8\\). Find \\(x_1\\).",
      "Since \\(f'(5)=16\\), we have \\(x_1=5-16/8=3\\)."
    ]
  },
  "ap.fdm.q05": {
    "source": [
      "\\(u_t=2u_{xx}\\)를 표준 1차원 FTCS로 근사한다. \\(\\Delta x=1/2\\)에서 von Neumann 안정성을 위한 최대 \\(\\Delta t\\)는?",
      "확산수 \\(2\\Delta t/(\\Delta x)^2\\)가 \\(1/2\\) 이하여야 하므로 \\(\\Delta t\\le1/16\\)이다."
    ],
    "en": [
      "For the standard one-dimensional FTCS scheme for \\(u_t=2u_{xx}\\), find the largest von Neumann stable \\(\\Delta t\\) when \\(\\Delta x=1/2\\).",
      "The diffusion number \\(2\\Delta t/(\\Delta x)^2\\) must be at most \\(1/2\\), giving \\(\\Delta t\\le1/16\\)."
    ]
  },
  "ap.eigen.q05": {
    "source": [
      "\\(A=\\operatorname{diag}(-1,4)\\), \\(x=(2,1)^{\\mathsf T}\\)의 Rayleigh 몫은?",
      "분자가 \\(-1\\cdot 4+4=0\\), 분모가 \\(4+1=5\\)이다."
    ],
    "en": [
      "Find the Rayleigh quotient of \\(A=\\operatorname{diag}(-1,4)\\) at \\(x=(2,1)^{\\mathsf T}\\).",
      "The numerator is \\(-1\\cdot4+4=0\\) and the denominator is \\(4+1=5\\)."
    ]
  },
  "ap.sourcecode.q05": {
    "source": [
      "이진 접두 코드에 길이가 \\(1,3,3,3,3\\)인 다섯 코드어를 둘 수 있는가?",
      "Kraft 합은 \\(1/2+4/8=1\\)이다. 예를 들어 \\(0,100,101,110,111\\)이 가능하다.",
      "가능하다",
      "코드어가 다섯 개라서 불가능하다",
      "길이 1과 3을 섞을 수 없어 불가능하다"
    ],
    "en": [
      "Can a binary prefix code have five codewords of lengths \\(1,3,3,3,3\\)?",
      "The Kraft sum is \\(1/2+4/8=1\\). One example is \\(0,100,101,110,111\\).",
      "Yes.",
      "No, because there are five codewords.",
      "No, because lengths one and three cannot be mixed."
    ]
  },
  "ap.forms.q05": {
    "source": [
      "1-형식 \\(\\alpha=x^3\\,dy-2y\\,dx\\)에 대해 \\(x=1\\)에서 \\(d\\alpha\\)의 \\(dx\\wedge dy\\) 계수는?",
      "\\(d\\alpha=(3x^2+2)\\,dx\\wedge dy\\)이므로 계수는 \\(5\\)이다."
    ],
    "en": [
      "For the one-form \\(\\alpha=x^3\\,dy-2y\\,dx\\), find the coefficient of \\(dx\\wedge dy\\) in \\(d\\alpha\\) at \\(x=1\\).",
      "Since \\(d\\alpha=(3x^2+2)\\,dx\\wedge dy\\), the coefficient is \\(5\\)."
    ]
  },
  "ap.convex.q05": {
    "source": [
      "\\(f(x,y)=x^2+4xy+y^2\\)는 \\(\\mathbb R^2\\)에서 볼록한가?",
      "직선 \\((x,y)=(t,-t)\\)에 제한하면 \\(-2t^2\\)로 볼록하지 않다.",
      "볼록하다",
      "볼록하지 않다",
      "원점의 열린 근방에서만 볼록하다"
    ],
    "en": [
      "Is \\(f(x,y)=x^2+4xy+y^2\\) convex on \\(\\mathbb R^2\\)?",
      "Along \\((x,y)=(t,-t)\\), the restriction is \\(-2t^2\\), which is not convex.",
      "It is convex.",
      "It is not convex.",
      "It is convex only on an open neighborhood of the origin."
    ]
  },
  "ap.entropy.q05": {
    "source": [
      "네 기호의 확률이 \\((1/2,1/4,1/4,0)\\)이다. \\(0\\log_2 0=0\\)으로 둘 때 Shannon 엔트로피는 몇 비트인가?",
      "세 비영 확률의 기여가 각각 \\(1/2\\)비트이므로 합은 \\(3/2\\)이다."
    ],
    "en": [
      "Four symbols have probabilities \\((1/2,1/4,1/4,0)\\). With \\(0\\log_2 0=0\\), find the Shannon entropy in bits.",
      "Each nonzero probability contributes \\(1/2\\) bit, so the sum is \\(3/2\\)."
    ]
  },
  "ap.leastsq.q05": {
    "source": [
      "\\((2,3,5)\\)를 \\(\\operatorname{span}\\{(1,2,2)\\}\\)에 직교투영한다. 투영점의 첫 좌표는?",
      "방향벡터와의 내적을 그 벡터의 제곱길이로 나누면 \\((2+6+10)/(1+4+4)=2\\)이다."
    ],
    "en": [
      "Project \\((2,3,5)\\) orthogonally onto \\(\\operatorname{span}\\{(1,2,2)\\}\\). What is the first coordinate of the projection?",
      "The projection coefficient is \\((2+6+10)/(1+4+4)=2\\), and the direction vector has first coordinate one."
    ]
  },
  "ap.asympt.q05": {
    "source": [
      "\\(\\sqrt n(T_n-3)\\Rightarrow N(0,2)\\)이고 \\(g(t)=t^2\\)이다. \\(\\sqrt n(g(T_n)-9)\\)의 점근분산은?",
      "델타 방법에서 \\(g'(3)=6\\)이므로 점근분산은 \\(6^2\\cdot2=72\\)이다."
    ],
    "en": [
      "Suppose \\(\\sqrt n(T_n-3)\\Rightarrow N(0,2)\\) and \\(g(t)=t^2\\). Find the asymptotic variance of \\(\\sqrt n(g(T_n)-9)\\).",
      "By the delta method, \\(g'(3)=6\\), so the asymptotic variance is \\(6^2\\cdot 2=72\\)."
    ]
  },
  "ap.estimation.q05": {
    "source": [
      "Bernoulli 모형에서 독립 관측값이 \\(0,1,1,0,1,1\\)이다. 성공확률 \\(p\\)의 최대우도추정량 값은?",
      "성공 4회, 전체 6회이므로 최대우도추정값은 \\(4/6=2/3\\)이다."
    ],
    "en": [
      "In a Bernoulli model the independent observations are \\(0,1,1,0,1,1\\). Find the maximum likelihood estimate of the success probability \\(p\\).",
      "There are four successes out of six trials, so the maximum likelihood estimate is \\(4/6=2/3\\)."
    ]
  },
  "ap.hamilton.q05": {
    "source": [
      "정준 변수 \\(q,p\\)의 Hamiltonian이 \\(H(q,p)=p^2/2+3q^2\\)이다. \\((q,p)=(-2,1)\\)에서 \\(\\dot p\\)는?",
      "\\(\\dot p=-\\partial H/\\partial q=-6q\\)이므로 값은 \\(12\\)이다."
    ],
    "en": [
      "Let \\(H(q,p)=p^2/2+3q^2\\) in canonical coordinates. Find \\(\\dot p\\) at \\((q,p)=(-2,1)\\).",
      "Since \\(\\dot p=-\\partial H/\\partial q=-6q\\), the value is \\(12\\)."
    ]
  },
  "ap.variational.q05": {
    "source": [
      "절대연속인 \\(y\\) 중 \\(y(0)=1,\\ y(2)=5\\)를 만족하는 함수에 대해 \\(\\int_0^2(y'(x))^2\\,dx\\)의 최솟값은?",
      "Cauchy–Schwarz로 \\(4^2\\le 2\\int_0^2(y')^2\\,dx\\)이며 \\(y(x)=1+2x\\)에서 등호이다."
    ],
    "en": [
      "Among absolutely continuous \\(y\\) with \\(y(0)=1\\) and \\(y(2)=5\\), what is the minimum of \\(\\int_0^2(y'(x))^2\\,dx\\)?",
      "Cauchy–Schwarz gives \\(4^2\\le 2\\int_0^2(y')^2\\,dx\\), with equality at \\(y(x)=1+2x\\)."
    ]
  },
  "ap.lp.q05": {
    "source": [
      "\\(x+y\\le6,\\ x\\le4,\\ x,y\\ge0\\)일 때 \\(4x+3y\\)의 최댓값은?",
      "\\(4x+3y=3(x+y)+x\\le18+4=22\\)이고 \\((4,2)\\)에서 달성한다."
    ],
    "en": [
      "Maximize \\(4x+3y\\) subject to \\(x+y\\le6,\\ x\\le4,\\ x,y\\ge0\\).",
      "We have \\(4x+3y=3(x+y)+x\\le18+4=22\\), attained at \\((4,2)\\)."
    ]
  },
  "ap.roots.q05": {
    "source": [
      "\\(f(x)=x^2-7\\)에 Newton 방법을 \\(x_0=3\\)에서 한 번 적용한 \\(x_1\\)은?",
      "\\(x_1=3-(9-7)/6=8/3\\)이다."
    ],
    "en": [
      "Apply one Newton step to \\(f(x)=x^2-7\\) from \\(x_0=3\\). Find \\(x_1\\).",
      "The Newton update is \\(x_1=3-(9-7)/6=8/3\\)."
    ]
  },
  "ap.interp.q05": {
    "source": [
      "\\((-1,1),(0,2),(2,10)\\)을 지나는 차수 2 이하의 보간다항식 \\(p\\)에 대해 \\(p(1)\\)은?",
      "세 점을 잇는 이차식은 \\(p(x)=x^2+2x+2\\)이므로 \\(p(1)=5\\)이다."
    ],
    "en": [
      "Let \\(p\\) be the polynomial of degree at most two interpolating \\((-1,1),(0,2),(2,10)\\). Find \\(p(1)\\).",
      "The polynomial \\(p(x)=x^2+2x+2\\) matches all three data points, hence \\(p(1)=5\\)."
    ]
  },
  "ap.quad.q05": {
    "source": [
      "\\([0,2]\\)에서 \\(f(x)=x^2+2x\\)에 대해 한 구간 중점 공식의 근삿값을 정확한 적분값에서 빼면?",
      "정확한 적분은 \\(20/3\\), 중점 근사는 \\(2f(1)=6\\)이므로 차이는 \\(2/3\\)이다."
    ],
    "en": [
      "On \\([0,2]\\), subtract the one-panel midpoint approximation for \\(f(x)=x^2+2x\\) from the exact integral.",
      "The exact integral is \\(20/3\\) and the midpoint estimate is \\(2f(1)=6\\), so the difference is \\(2/3\\)."
    ]
  },
  "ap.quantum.q05": {
    "source": [
      "정규화 상태 \\(\\psi=(1/2,\\sqrt3/2)^{\\mathsf T}\\)에서 관측량 \\(A=\\operatorname{diag}(2,6)\\)의 기댓값은?",
      "각 고유값에 측정 확률을 곱해 더하면 \\(2(1/4)+6(3/4)=5\\)이다."
    ],
    "en": [
      "For the normalized state \\(\\psi=(1/2,\\sqrt3/2)^{\\mathsf T}\\), find the expectation of \\(A=\\operatorname{diag}(2,6)\\).",
      "Weighting each eigenvalue by its measurement probability gives \\(2(1/4)+6(3/4)=5\\)."
    ]
  },
  "ap.testing.q05": {
    "source": [
      "여덟 가설을 검정한다. Bonferroni 방법으로 가족별 오류율을 \\(0.04\\) 이하로 제한할 때 동일하게 배분한 개별 유의수준은?",
      "전체 한도를 여덟 검정에 나누면 \\(0.04/8=0.005=1/200\\)이다."
    ],
    "en": [
      "Use Bonferroni to control the family-wise error rate at \\(0.04\\) for eight hypotheses. What is the equal per-test significance level?",
      "Dividing the family-wise level among the eight tests gives \\(0.04/8=0.005=1/200\\)."
    ]
  },
  "ap.control.q05": {
    "source": [
      "두 상태의 선형계에서 \\(A=\\operatorname{diag}(0,1)\\)이고 입력벡터가 \\(B=(1,1)^{\\mathsf T}\\)이다. 제어가능성 행렬 \\([B\\;AB]\\)의 계수(rank)는?",
      "\\(AB=(0,1)^{\\mathsf T}\\)이므로 두 열은 선형독립이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "A two-state linear system has \\(A=\\operatorname{diag}(0,1)\\) and \\(B=(1,1)^{\\mathsf T}\\). What is the rank of \\([B\\;AB]\\)?",
      "Since \\(AB=(0,1)^{\\mathsf T}\\), the two columns are linearly independent.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "ap.lowerbound.q05": {
    "source": [
      "두 단순가설의 사전확률이 각각 \\(1/2\\)이고 두 분포의 총변동거리 \\(\\sup_A|P(A)-Q(A)|\\)가 \\(2/5\\)이다. 최소 평균 오류확률은?",
      "동일 사전확률에서 최적 오류확률은 \\((1-\\operatorname{TV}(P,Q))/2=3/10\\)이다."
    ],
    "en": [
      "Two simple hypotheses are equally likely and have total variation distance \\(\\sup_A|P(A)-Q(A)|=2/5\\). Find the minimum average error probability.",
      "For equal priors the optimal average error is \\((1-\\operatorname{TV}(P,Q))/2=3/10\\)."
    ]
  }
});
