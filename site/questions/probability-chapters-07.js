// Original bilingual chapter battles for legall.
'use strict';
MA.challenge.registerTopic("pb07.legall.ch04",[
  {
    "id": "pb07.legall.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 Brown 운동 \\(B\\)에 대해 \\(X_t=B_t+3t\\)의 이차변동은?",
    "why": "연속 유한변동 항은 이차변동에 기여하지 않는다.",
    "choices": [
      "\\(0\\)",
      "\\(t\\)",
      "\\(4t\\)",
      "\\(9t\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb07.legall.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속 국소 마팅게일 \\(M\\)이 \\(M_0=0\\), \\([M]_t=0\\)을 모든 시간에 만족한다. 무엇이 성립하는가?",
    "why": "국소화 후 제곱 마팅게일 항등식을 적용하면 각 정지 과정의 제곱 평균이 0이다.",
    "choices": [
      "결정론적 비상수 함수이다.",
      "엄밀히 증가한다.",
      "거의 확실하게 모든 시간에 0이다.",
      "분산이 양수이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "pb07.legall.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Brown 운동에 대해 \\(Y_t=e^{B_t-t/2}\\)의 확률미분은?",
    "why": "Itô 공식에서 시간 미분과 이차변동 보정이 상쇄된다.",
    "choices": [
      "\\(Y_t\\,dB_t\\)",
      "\\(Y_t\\,dt\\)",
      "\\(Y_t\\,dB_t+Y_t\\,dt\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb07.legall.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 Brown 운동 \\(B\\)에 대해 \\([2B,-3B]_2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "공변동의 쌍선형성으로 \\(-6[B]_2=-12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "pb07.legall.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 브라운 운동 \\(B\\)에서 \\(M=\\int_0^2 h(s)\\,dB_s\\)이되, \\(h\\)가 \\([0,1)\\)에서 \\(2\\), \\([1,2]\\)에서 \\(-1\\)이다. \\(\\mathbb E[M^2]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Itô 등거리 공식에 의해 \\(\\mathbb E[M^2]=\\int_0^2 h(s)^2\\,ds=4+1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "pb07.legall.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Brown 운동에 대해 \\(\\tau=\\inf\\{t:B_t=1\\}\\)이다. 옳은 설명은?",
    "why": "Brown 운동은 1에 거의 확실하게 도달한다. 유계 정지시간 \\(t\\wedge\\tau\\)에서는 평균이 0이나 극한은 1이므로 균등적분가능성이 실패한다.",
    "choices": [
      "정지 과정은 균등적분가능하다.",
      "정지 과정은 마팅게일이 아니다.",
      "정지 과정의 모든 시각 평균은 1이다.",
      "정지 과정은 마팅게일이나 균등적분가능하지 않다."
    ],
    "answerIndex": 3
  },
  {
    "id": "pb07.legall.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_t=B_t+t\\), \\(Y_t=B_t-t\\)이다. 곱 \\(X_tY_t\\)의 국소 마팅게일 부분을 제외한 미분은?",
    "why": "곱 공식에서 \\(Y_t-X_t=-2t\\)이고 \\(d[X,Y]_t=dt\\)이다.",
    "choices": [
      "\\(-2t\\,dt\\)",
      "\\((1-2t)\\,dt\\)",
      "\\((1+2t)\\,dt\\)",
      "\\(dt\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb07.legall.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_t=1+B_t\\), \\(\\tau=\\inf\\{t:X_t\\notin(0,4)\\}\\)이다. \\(E[\\int_0^\\tau X_s\\,ds]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(u(x)=(16x-x^3)/3\\)은 경계에서 0이고 \\(u''/2=-x\\)이다. \\(t\\wedge\\tau\\)에 Itô 공식을 적용한다. 정지 과정은 유계이고 출구시간은 거의 확실히 유한하므로 지배수렴과 단조수렴으로 답은 \\(u(1)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "pb07.legall.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 연속 국소 마팅게일은 유한한 결정론적 시간 구간에서 자동으로 제곱적분가능한 마팅게일이다.",
    "why": "독립인 Cauchy 확률변수 \\(Z\\)를 초기 정보에 포함하고 \\(M_t=ZB_t\\)로 두면 국소화가 가능하지만 양의 시간에서 제곱 평균은 무한하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("legall",4,["pb07.legall.ch04"]);
MA.challenge.registerTopic("pb07.legall.ch06",[
  {
    "id": "pb07.legall.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "시간동질 Markov 과정의 전이 연산자 \\(P_t\\)가 만족하는 관계는?",
    "why": "Chapman–Kolmogorov 관계이다.",
    "choices": [
      "\\(P_{s+t}=P_s+P_t\\)",
      "\\(P_{s+t}=P_s-P_t\\)",
      "\\(P_{s+t}=P_sP_t\\)",
      "\\(P_{s+t}=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb07.legall.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "보존적인 Markov 전이 연산자에 대해 유계 함수 \\(f\\)의 sup 노름은 어떻게 되는가?",
    "why": "확률측도에 대한 평균이므로 절댓값은 sup 노름 이하이다.",
    "choices": [
      "\\(\\|P_tf\\|_\\infty\\leq\\|f\\|_\\infty\\)",
      "\\(\\|P_tf\\|_\\infty>\\|f\\|_\\infty\\)",
      "\\(P_tf=0\\)",
      "Always \\(P_tf=f\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb07.legall.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "강한 Markov 성질을 갖는 과정에서 거의 확실히 유한한 정지시간 \\(T\\)와 유계 가측 함수 \\(f\\)에 대해 옳은 식은?",
    "why": "강한 Markov 성질은 정지시간 이후의 조건부 전이를 현재 상태로 결정한다.",
    "choices": [
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=f(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=P_sf(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=P_Tf(X_T)\\)",
      "\\(E[f(X_{T+s})\\mid\\mathcal F_T]=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb07.legall.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 상태 연속시간 Markov 연쇄에서 한 상태의 다른 두 상태로의 전이율이 2와 5이다. 생성행렬의 해당 대각 원소를 구하라. 답은 정수로 입력하라.",
    "why": "생성행렬의 행 합은 0이므로 대각 원소는 \\(-2-5=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "pb07.legall.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 위 표준 Brown 운동의 전이 반군에 대해 \\(f(x)=x^2\\)일 때 \\(P_3f(2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(E[(2+B_3)^2]=4+3=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "pb07.legall.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상태 \\(0,1,2\\)의 연속시간 Markov 연쇄가 각각 다음 상태로만 전이한다: \\(0\\to1\\)의 율은 2, \\(1\\to2\\)의 율은 3, 2는 흡수상태이다. 상태 0에서 시작할 때 2의 최초 도달시간의 Laplace 변환 \\(E_0[e^{-T_2}]\\)은?",
    "why": "강한 Markov 성질로 두 독립 지수 대기시간의 합이다. 변환은 \\((2/3)(3/4)=1/2\\)이다.",
    "choices": [
      "\\(1/3\\)",
      "\\(2/5\\)",
      "\\(3/4\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pb07.legall.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 브라운 운동 \\(B\\)에 대해 \\(Y_t=|B_t|\\)라 하자. 유계 가측함수 \\(f:[0,\\infty)\\to\\mathbb R\\)에 대해, 현재 상태가 \\(y>0\\)일 때 시간 간격 \\(s>0\\)의 전이 연산자는?",
    "why": "먼저 \\(B\\)의 현재 값으로 조건을 준다. 독립인 가우스 증가량의 대칭성으로 \\(|y+B_s|\\)와 \\(|-y+B_s|\\)의 분포가 같아, 조건부 기댓값은 현재 \\(|B|\\)에만 의존한다. 다시 \\(Y\\)의 과거로 조건을 주면 이 마르코프 전이 연산자를 얻는다.",
    "choices": [
      "\\(f(y)\\)",
      "\\(\\mathbb E[f(y+|B_s|)]\\)",
      "\\(\\mathbb E[f(|y+B_s|)]\\)",
      "\\(\\mathbb E[f(|B_s|)]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb07.legall.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속시간 Markov 연쇄에서 0은 율 1로 1로, 율 1로 흡수상태 2로 전이한다. 1은 율 1로 0으로만 전이한다. 1에서 시작하여 2에 도달하기까지의 평균 시간을 구하라. 답은 정수로 입력하라.",
    "why": "각 0 방문에서 흡수 확률은 1/2이므로 평균 시간은 유한하다. 최초 전이 분석으로 \\(h_0=1/2+h_1/2\\), \\(h_1=1+h_0\\)이므로 \\(h_1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "pb07.legall.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "이산시간을 포함한 모든 시간동질 Markov 과정의 가측 함수에 의한 상은 반드시 Markov 과정이다.",
    "why": "결정론적 순환 \\(0\\to1\\to2\\to3\\to0\\)에서 초기 상태를 균등 선택하고 0,1을 A, 2,3을 B로 보낸다. 현재 A일 때 다음 B의 확률은 직전 B이면 0, 직전 A이면 1이다. 따라서 일반 Markov 성질도 실패한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("legall",6,["pb07.legall.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pb07.legall.ch04.q01",
  "pb07.legall.ch04.q02",
  "pb07.legall.ch04.q03",
  "pb07.legall.ch04.q04",
  "pb07.legall.ch04.q05",
  "pb07.legall.ch04.q06",
  "pb07.legall.ch04.q07",
  "pb07.legall.ch04.q08",
  "pb07.legall.ch04.q09",
  "pb07.legall.ch06.q01",
  "pb07.legall.ch06.q02",
  "pb07.legall.ch06.q03",
  "pb07.legall.ch06.q04",
  "pb07.legall.ch06.q05",
  "pb07.legall.ch06.q06",
  "pb07.legall.ch06.q07",
  "pb07.legall.ch06.q08",
  "pb07.legall.ch06.q09"
] });
