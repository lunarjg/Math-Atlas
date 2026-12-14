// Original bilingual chapter battles for klenke.
'use strict';
MA.challenge.registerTopic("pb06.klenke.ch05",[
  {
    "id": "pb06.klenke.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X\\)가 확률 1/2씩 -2와 4를 취한다. 분산은?",
    "why": "평균은 1이고 편차의 제곱은 모두 9이다.",
    "choices": [
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(10\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb06.klenke.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 \\(X,Y\\)의 분산이 각각 2, 3이다. \\(\\operatorname{Var}(2X-Y)\\)는?",
    "why": "독립성으로 공분산이 0이므로 8+3=11이다.",
    "choices": [
      "\\(7\\)",
      "\\(11\\)",
      "\\(13\\)",
      "\\(17\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb06.klenke.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(E|X|^4<\\infty\\)이면 반드시 성립하는 것은?",
    "why": "\\(|x|^2\\le 1+|x|^4\\)이다. 유계성, 평균 0, 지수 적분가능성은 보장되지 않는다.",
    "choices": [
      "\\(E|X|^2<\\infty\\)",
      "\\(X\\)는 거의 확실하게 유계",
      "\\(EX=0\\)",
      "\\(E e^{|X|}<\\infty\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb06.klenke.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X\\)는 성공확률 1/4인 Bernoulli 변수이다. \\(16E[X^3]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(X^3=X\\)이므로 16/4=4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pb06.klenke.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립 동일분포 변수들이 유한한 절대 일차 모멘트를 가지면 표본평균은 거의 확실하게 기댓값으로 수렴한다.",
    "why": "강한 대수의 법칙이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb06.klenke.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Z\\)는 \\(\\{1,2\\}\\) 위의 균등변수이며 독립 동일분포인 공정한 부호 \\(\\varepsilon_i\\)들의 열과 독립이다. \\(X_i=Z\\varepsilon_i\\)라 할 때 옳은 진술은?",
    "why": "모든 \\(X_i\\)의 절댓값이 같은 비상수 변수 \\(Z\\)이므로 변수들은 독립이 아니다. 표본평균은 부호들의 표본평균에 \\(Z\\)를 곱한 값이며 부호들의 표본평균은 거의 확실하게 영으로 수렴한다.",
    "choices": [
      "변수들은 독립이며 표본평균은 거의 확실하게 0으로 수렴한다.",
      "변수들은 독립이 아니며 표본평균은 거의 확실하게 Z로 수렴한다.",
      "변수들은 독립이며 표본평균은 거의 확실하게 Z로 수렴한다.",
      "변수들은 독립이 아니며 표본평균은 거의 확실하게 0으로 수렴한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "pb06.klenke.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립인 중심화 변수 \\(X_n\\)의 분산이 \\(n\\)이다. \\(S_n=\\sum_{k=1}^n X_k\\)일 때 반드시 성립하는 것은?",
    "why": "\\(E(S_n/n)^2=(n+1)/(2n)\\)이므로 극한은 1/2이다. 반면 \\(S_n/n^{3/2}\\)의 이차 모멘트는 0으로 간다. 정규 변수의 경우 \\(S_n/n\\)은 0으로 확률수렴하지 않는다.",
    "choices": [
      "\\(S_n/n\\to0\\) in \\(L^2\\)",
      "\\(S_n/n\\)은 0으로 확률수렴",
      "\\(S_n/n^{3/2}\\to0\\) in \\(L^2\\)",
      "\\(E S_n^2=n\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb06.klenke.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립 동일분포 \\(X_i\\)가 평균 0, 이차 모멘트 2, 사차 모멘트 10을 가진다. \\(E(X_1+X_2+X_3)^4\\)를 구하라. 답은 정수로 입력하라.",
    "why": "홀수 지수가 1인 항은 소멸한다. 남는 항은 \\(3\\cdot10+6\\binom32\\cdot4=102\\)이다.",
    "written": {
      "type": "integer",
      "expected": "102"
    }
  },
  {
    "id": "pb06.klenke.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립 사건 \\(A_n\\)의 확률은 \\(1/n^2\\)이다. \\(X_n=n^2\\mathbf1_{A_n}\\)이고 \\(T_n=n^{-1}\\sum_{k=1}^n X_k\\)이다. \\(\\lim_n ET_n-\\lim_n T_n\\)의 거의 확실한 값을 구하라. 답은 정수로 입력하라.",
    "why": "Borel–Cantelli에 의해 유한 번만 발생하므로 표본평균은 0으로 간다. 각 기댓값은 1이므로 차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("klenke",5,["pb06.klenke.ch05"]);
MA.challenge.registerTopic("pb06.klenke.ch06",[
  {
    "id": "pb06.klenke.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거의 확실한 수렴이 항상 함의하는 것은?",
    "why": "거의 확실한 수렴은 확률수렴을 함의한다. 나머지는 추가 조건이 필요하다.",
    "choices": [
      "\\(L^1\\) 수렴",
      "확률수렴",
      "\\(L^2\\) 수렴",
      "기댓값 수렴"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb06.klenke.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\)이 분포상 상수 3으로 수렴한다. 반드시 성립하는 것은?",
    "why": "상수로의 분포수렴은 확률수렴과 동치이다.",
    "choices": [
      "\\(EX_n\\to3\\)",
      "거의 확실한 수렴",
      "\\(L^1\\) 수렴",
      "\\(P(|X_n-3|>1)\\to0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pb06.klenke.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X_n\\to X\\) 거의 확실하게, \\(|X_n|\\le Y\\)이고 \\(EY<\\infty\\)이다. 반드시 성립하는 것은?",
    "why": "\\(|X|\\le Y\\) 거의 확실하게 성립하고 지배수렴정리를 차이에 적용한다.",
    "choices": [
      "\\(E|X_n-X|\\to0\\)",
      "\\(E|X_n-X|^2\\to0\\)",
      "\\(X_n=X\\) eventually a.s.",
      "\\(X\\)는 본질적으로 유계"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb06.klenke.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(U\\)가 \\((0,1)\\) 위의 균등변수이고 \\(X_n=U^n\\)이라 하자. \\(\\lim_{n\\to\\infty}nP(X_n>e^{-1})\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "확률이 \\(1-e^{-1/n}\\)이므로 배율을 곱한 극한은 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "pb06.klenke.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "확률수렴하면 반드시 전체 수열이 거의 확실하게 수렴한다.",
    "why": "독립 사건의 확률이 1/n이면 지시변수는 확률수렴으로 0에 가지만 두 번째 Borel–Cantelli 정리에 의해 무한 번 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb06.klenke.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\to X\\) 확률수렴하고 \\(\\sup_n E|X_n|^2<\\infty\\)이다. 반드시 성립하는 가장 강한 아래 결론은?",
    "why": "이차 모멘트 유계성은 균등적분가능성을 주므로 Vitali 정리에 의해 L1 수렴한다. \\(X_n=\\sqrt n\\mathbf1_{\\{U<1/n\\}}\\)은 L2 수렴 반례이다. 독립 지시변수는 거의 확실한 수렴 반례이다.",
    "choices": [
      "거의 확실한 수렴",
      "\\(L^2\\) 수렴",
      "\\(L^1\\) 수렴",
      "\\(L^\\infty\\) 수렴"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb06.klenke.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Z\\)가 대칭 Rademacher 변수이고 \\(X_n=(-1)^n Z\\), \\(Y_n=Z\\)이다. 옳은 것은?",
    "why": "두 주변분포는 항상 Z의 분포이나 합은 짝수에서 2Z, 홀수에서 0이다. 따라서 합의 분포는 수렴하지 않는다.",
    "choices": [
      "\\(X_n\\)은 Z로 확률수렴",
      "\\(X_n,Y_n\\)은 각각 분포수렴하지만 합은 분포수렴하지 않음",
      "합은 0으로 분포수렴",
      "\\(X_n-Y_n\\)은 0으로 확률수렴"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb06.klenke.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U\\)는 (0,1) 균등분포이고 \\(X_n=\\mathbf1_{\\{U<1/2+1/(4n)\\}}\\), \\(X=\\mathbf1_{\\{U<1/2\\}}\\)이다. \\(D_n=X_n-X\\)라 할 때 \\(\\lim_n 16n\\operatorname{Cov}(D_n,X)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "차이는 길이 \\(1/(4n)\\)인 구간에서만 1이고 그 구간에서 X는 0이다. 따라서 \\(E(D_nX)=0\\), \\(ED_n=1/(4n)\\), \\(EX=1/2\\)이므로 공분산은 \\(-1/(8n)\\)이다. 답은 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "pb06.klenke.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\)은 확률 1/2씩 \\(-1+1/n\\)과 \\(2+1/n\\)을 취한다. 분포극한을 \\(X\\)라 할 때 \\(4\\lim_n P(X_n\\le -1)-4P(X\\le -1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "극한은 -1과 2에 각각 질량 1/2을 갖는다. 첫 확률은 항상 0이고 극한 변수의 확률은 1/2이다. -1은 분포함수의 불연속점이므로 모순이 아니다. 답은 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("klenke",6,["pb06.klenke.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pb06.klenke.ch05.q01",
  "pb06.klenke.ch05.q02",
  "pb06.klenke.ch05.q03",
  "pb06.klenke.ch05.q04",
  "pb06.klenke.ch05.q05",
  "pb06.klenke.ch05.q06",
  "pb06.klenke.ch05.q07",
  "pb06.klenke.ch05.q08",
  "pb06.klenke.ch05.q09",
  "pb06.klenke.ch06.q01",
  "pb06.klenke.ch06.q02",
  "pb06.klenke.ch06.q03",
  "pb06.klenke.ch06.q04",
  "pb06.klenke.ch06.q05",
  "pb06.klenke.ch06.q06",
  "pb06.klenke.ch06.q07",
  "pb06.klenke.ch06.q08",
  "pb06.klenke.ch06.q09"
] });
