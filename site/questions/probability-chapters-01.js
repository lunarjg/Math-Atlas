// Original bilingual chapter battles for billingsley.
'use strict';
MA.challenge.registerTopic("pr01.billingsley.ch04",[
  {
    "id": "pr01.billingsley.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathcal G\\)가 부분 \\(\\sigma\\)-대수이고 \\(X\\)가 적분가능하며 \\(Y=E[X\\mid\\mathcal G]\\)일 때 반드시 성립하는 것은?",
    "why": "조건부기댓값의 정의에서 전체 공간을 택하면 된다.",
    "choices": [
      "\\(Y=X\\)가 거의 확실히 성립한다.",
      "\\(E[Y]=E[X]\\)",
      "\\(Y\\)는 상수이다.",
      "\\(Y\\)는 \\(X\\)와 독립이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "pr01.billingsley.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 적분가능 확률변수 \\(X,Y\\)에 대해 항상 성립하는 것은?",
    "why": "독립성에 의해 절댓값의 곱도 적분가능하며 기댓값이 인수분해된다.",
    "choices": [
      "\\(E[X^2]<\\infty\\)",
      "\\(E[|XY|]=|E[X]E[Y]|\\)",
      "\\(E[XY]=E[X]E[Y]\\)",
      "\\(X+Y\\)는 유계이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "pr01.billingsley.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P(X=k)=2^{-k}\\) (\\(k=1,2,\\ldots\\))일 때 \\(E[X^2]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "급수 공식 \\(\\sum_{k\\ge1}k^2r^k=r(1+r)/(1-r)^3\\)에 \\(r=1/2\\)를 대입하면 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "pr01.billingsley.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 평균 영 확률변수 \\(X_i\\)가 \\(\\operatorname{Var}(X_i)=i\\)를 만족한다. \\(n\\to\\infty\\)일 때 \\(n^{-1}\\sum_{i=1}^nX_i\\)의 분산의 극한은?",
    "why": "분산은 \\(n(n+1)/(2n^2)\\)이므로 극한은 \\(1/2\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pr01.billingsley.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\ge0\\), \\(X_n\\to X\\) a.s.이면 \\(E[X]\\le\\liminf_n E[X_n]\\)이다.",
    "why": "Fatou 보조정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pr01.billingsley.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U\\)가 \\((-1,1)\\)에서 균등분포이고 \\(V=U^2\\)이다. 옳은 것은?",
    "why": "대칭성으로 \\(E[UV]=E[U^3]=0\\)이고 \\(E[U]=0\\)이다. 그러나 비상수인 \\(V\\)는 \\(U\\)의 함수이므로 독립일 수 없다.",
    "choices": [
      "독립이고 공분산이 0이다.",
      "독립이고 공분산이 양수이다.",
      "종속이고 공분산이 0이다.",
      "종속이고 공분산이 음수이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "pr01.billingsley.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립인 \\(X_i\\)는 각각 확률 \\(1/(2i^2)\\)로 \\(i,-i\\)를 취하고, 그 외에는 0이다. \\(S_n=\\sum_{i=1}^nX_i\\), \\(Y_n=S_n/\\sqrt n\\)이다. \\(\\lim_{n\\to\\infty} E[Y_n^2]-E[(\\lim_{n\\to\\infty}Y_n)^2]\\)를 구하라. 안쪽 극한은 거의 확실한 극한이다. 답은 정수로 입력하라.",
    "why": "\\(\\sum_i P(X_i\\ne0)=\\sum_i i^{-2}<\\infty\\)이므로 Borel–Cantelli에 따라 \\(S_n\\)은 거의 확실히 결국 상수이고 \\(Y_n\\to0\\)이다. 그러나 각 \\(X_i\\)의 평균은 0, 분산은 1이므로 독립성에 의해 \\(E[Y_n^2]=n/n=1\\)이다. 따라서 격차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "pr01.billingsley.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\to X\\) 확률수렴하고 \\(\\sup_n E[|X_n|^{3/2}]<\\infty\\)이다. 반드시 성립하는 것은?",
    "why": "꼬리 기댓값은 \\(K^{-1/2}\\sup_n E[|X_n|^{3/2}]\\) 이하이다. 균등적분가능성과 확률수렴으로 L1 수렴을 얻는다.",
    "choices": [
      "\\(X_n\\to X\\) a.s.",
      "\\(E[|X_n-X|^2]\\to0\\)",
      "모든 \\(X_n\\)은 유계이다.",
      "\\(E[|X_n-X|]\\to0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pr01.billingsley.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립 동일분포인 음이 아닌 \\(X_i\\)는 \\(P(X_i>x)=(1+x)^{-3}\\)을 \\(x\\ge0\\)에서 만족한다. \\(Y_i=(X_i-1)_+\\), \\(N_n=\\sum_{i=1}^n\\mathbf{1}_{\\{X_i>1\\}}\\)라 할 때 \\((\\sum_{i=1}^nY_i)/N_n\\)의 거의 확실한 극한의 두 배를 구하라. 분모가 0이면 비율을 0으로 정의한다. 답은 정수로 입력하라.",
    "why": "꼬리적분 공식으로 \\(E[Y_i]=\\int_1^\\infty(1+x)^{-3}\\,dx=1/8\\)이고 \\(P(X_i>1)=1/8\\)이다. 강한 큰수의 법칙을 분자와 분모에 각각 적용한 뒤 \\(n\\)으로 나누면 둘 다 \\(1/8\\)로 수렴한다. 따라서 비율은 거의 확실히 1로 수렴한다. 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("billingsley",4,["pr01.billingsley.ch04"]);
MA.challenge.registerTopic("pr01.billingsley.ch05",[
  {
    "id": "pr01.billingsley.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X_n\\Rightarrow X\\)일 때 분포함수 \\(F_n(x)\\to F(x)\\)가 보장되는 점은?",
    "why": "분포수렴의 분포함수 판정법이다.",
    "choices": [
      "극한 분포함수의 모든 연속점",
      "극한 분포함수의 모든 불연속점",
      "유리수 전체",
      "정수 전체"
    ],
    "answerIndex": 0
  },
  {
    "id": "pr01.billingsley.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\Rightarrow X\\)이고 \\(g(x)=x^2\\)이다. 추가 가정 없이 성립하는 것은?",
    "why": "연속사상 정리에 의해 제곱의 분포수렴이 성립한다. 모멘트 수렴은 별도 조건이 필요하다.",
    "choices": [
      "\\(E[X_n^2]\\to E[X^2]<\\infty\\)",
      "\\(X_n\\to X\\) a.s.",
      "\\(g(X_n)\\Rightarrow g(X)\\)",
      "\\(E[|X_n-X|]\\to0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pr01.billingsley.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\)의 특성함수가 \\(\\exp(3it-2t^2-t^2/n)\\)이다. 극한 분포의 분산을 구하라. 답은 정수로 입력하라.",
    "why": "극한 특성함수는 평균 3, 분산 4인 정규분포의 특성함수이다. Lévy 연속성 정리를 적용한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pr01.billingsley.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\Rightarrow 7\\)일 때 반드시 성립하는 것은?",
    "why": "상수로의 분포수렴은 그 상수로의 확률수렴과 동치이다.",
    "choices": [
      "\\(E[X_n]\\to7\\)",
      "\\(X_n\\)은 7로 확률수렴한다.",
      "\\(P(X_n=7)\\to1\\)",
      "\\(X_n\\to7\\) a.s."
    ],
    "answerIndex": 1
  },
  {
    "id": "pr01.billingsley.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\Rightarrow X\\)이면 모든 유계 연속 실함수 \\(f\\)에 대해 \\(E[f(X_n)]\\to E[f(X)]\\)이다.",
    "why": "약수렴의 유계 연속함수 판정법이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pr01.billingsley.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\)이 \\([-n,n]\\)에서 균등분포이다. 특성함수의 점별 극한에 대한 올바른 설명은?",
    "why": "\\(t\\ne0\\)에서 \\(\\sin(nt)/(nt)\\to0\\)이고 원점에서는 1이다. 극한이 원점에서 불연속이므로 확률분포의 특성함수가 아니며 분포수렴하지 않는다.",
    "choices": [
      "항상 0이며 정규분포를 나타낸다.",
      "항상 1이며 점질량을 나타낸다.",
      "원점에서 연속인 특성함수이다.",
      "원점에서 불연속이며 확률분포의 특성함수가 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "pr01.billingsley.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "각 \\(n\\)에서 \\(X_n\\)은 표준정규이고, \\(X_n\\)과 독립인 부호 \\(\\varepsilon_n\\)은 짝수 \\(n\\)에서 확률 \\(3/4\\), 홀수 \\(n\\)에서 확률 \\(1/4\\)로 \\(+1\\)을 취하고 그 외에는 \\(-1\\)이다. \\(Y_n=\\varepsilon_n X_n\\)으로 놓고 \\(X_n+Y_n\\)의 짝수 및 홀수 부분수열의 극한 분포를 비교하라. 두 극한의 네 번째 모멘트 차이(짝수 빼기 홀수)는? 답은 정수로 입력하라.",
    "why": "대칭성으로 \\(Y_n\\) 역시 표준정규이지만, 합은 \\(\\varepsilon_n=1\\)이면 \\(2X_n\\), 아니면 0이다. 각 부분수열의 분포는 고정된 혼합 분포이고, 네 번째 모멘트는 각각 \\(16\\cdot3\\)에 혼합 가중치 \\(3/4,\\ 1/4\\)를 곱한 값이다. 따라서 차이는 \\(48(3/4-1/4)=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "pr01.billingsley.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\Rightarrow X\\)이고 \\(X\\)는 0에서 확률 \\(1/3\\), 1에서 확률 \\(2/3\\)의 질량을 갖는다. 다음 \\(P(X_n\\in A)\\) 중 극한이 반드시 \\(2/3\\)인 것은?",
    "why": "\\((1/2,3/2)\\)의 경계에는 극한 분포의 질량이 없으므로 Portmanteau 정리로 그 확률은 \\(2/3\\)에 수렴한다. 나머지 집합에는 경계 원자가 있다. \\(X_n=X+1/n\\)이면 \\(\\{1\\}\\), \\(X_n=X-1/n\\)이면 \\([1,\\infty)\\), \\(X_n=X+1/n\\)이면 \\((0,\\infty)\\)에 대한 주장이 각각 성립하지 않는다.",
    "choices": [
      "\\((1/2,3/2)\\)",
      "\\(\\{1\\}\\)",
      "\\([1,\\infty)\\)",
      "\\((0,\\infty)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pr01.billingsley.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(B_{n,1},\\ldots,B_{n,n}\\)은 각 행에서 독립인 Bernoulli 확률변수이고 성공확률은 \\(3/n\\) (\\(n\\ge3\\))이다. \\(T_n=\\sum_j B_{n,j}\\)의 극한 분포의 두 번째 모멘트를 구하라. 답은 정수로 입력하라.",
    "why": "특성함수 \\((1+3(e^{it}-1)/n)^n\\)은 \\(\\exp(3(e^{it}-1))\\)로 수렴한다. 극한은 Poisson(3)이며 두 번째 모멘트는 \\(3+3^2=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("billingsley",5,["pr01.billingsley.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pr01.billingsley.ch04.q01",
  "pr01.billingsley.ch04.q02",
  "pr01.billingsley.ch04.q03",
  "pr01.billingsley.ch04.q04",
  "pr01.billingsley.ch04.q05",
  "pr01.billingsley.ch04.q06",
  "pr01.billingsley.ch04.q07",
  "pr01.billingsley.ch04.q08",
  "pr01.billingsley.ch04.q09",
  "pr01.billingsley.ch05.q01",
  "pr01.billingsley.ch05.q02",
  "pr01.billingsley.ch05.q03",
  "pr01.billingsley.ch05.q04",
  "pr01.billingsley.ch05.q05",
  "pr01.billingsley.ch05.q06",
  "pr01.billingsley.ch05.q07",
  "pr01.billingsley.ch05.q08",
  "pr01.billingsley.ch05.q09"
] });
