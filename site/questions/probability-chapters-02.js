// Original bilingual chapter battles for klenke.
'use strict';
MA.challenge.registerTopic("pr02.klenke.ch08",[
  {
    "id": "pr02.klenke.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "적분가능한 \\(X\\)와 자명한 시그마 대수 \\(\\mathcal G\\)에 대해 \\(E[X\\mid\\mathcal G]\\)는?",
    "why": "자명한 시그마 대수에 대한 조건부 기댓값은 상수이며 적분을 보존한다.",
    "choices": [
      "\\(X\\)",
      "\\(E[X]\\)",
      "\\(|X|\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pr02.klenke.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 적분가능 확률변수 \\(X,Y\\)에 대해 \\(E[X\\mid\\sigma(Y)]\\)는?",
    "why": "독립성에 의해 모든 조건 사건에서 적분이 평균과 사건 확률의 곱이다.",
    "choices": [
      "\\(Y\\)",
      "\\(X+Y\\)",
      "\\(E[X]\\)",
      "\\(E[Y]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pr02.klenke.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "공정한 육면체 주사위 눈 \\(X\\)가 짝수라는 조건에서 \\(E[X\\mid X\\text{ is even}]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "2, 4, 6이 같은 조건부 확률을 가지므로 평균은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pr02.klenke.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "네 등확률 원자에서 \\(X\\)의 값은 순서대로 1, 5, 7, 11이다. 처음 두 원자와 나머지 두 원자로 생성된 시그마 대수에 대한 조건부 기댓값의 분산은? 답은 정수로 입력하라.",
    "why": "조건부 평균은 3과 9이며 각각 확률 1/2이다. 평균 6에서의 제곱편차는 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "pr02.klenke.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X\\in L^2\\)이면 \\(E[X\\mid\\mathcal G]\\)도 \\(L^2\\)에 속한다.",
    "why": "조건부 Jensen 부등식과 적분 보존을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pr02.klenke.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립인 공정한 비트 \\(U,V\\)와 \\(W=U+V\\pmod 2\\)에 대해 옳은 것은?",
    "why": "각 W 값에서 U는 공정하지만 V는 U와 W로 결정된다. 따라서 조건부 독립은 실패한다.",
    "choices": [
      "U와 V는 독립이 아니다.",
      "W가 주어지면 U와 V는 독립이다.",
      "U와 V는 독립이지만 W가 주어지면 조건부 독립이 아니다.",
      "W는 상수이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "pr02.klenke.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\in L^2\\), \\(\\mathcal G\\subseteq\\mathcal H\\), \\(A=E[X\\mid\\mathcal G]\\), \\(B=E[X\\mid\\mathcal H]\\)이다. \\(E[(X-A)^2]-E[(X-B)^2]\\)는?",
    "why": "X-B는 H-가측인 B-A와 직교한다. 제곱을 전개하면 결론이 나온다.",
    "choices": [
      "\\(0\\)",
      "\\(E[X^2]\\)",
      "\\(-E[(B-A)^2]\\)",
      "\\(E[(B-A)^2]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pr02.klenke.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "네 사건 \\(A,B,C,D\\)가 표본공간을 분할하며 각 확률은 \\(1/4\\)이다. \\(\\mathcal G=\\sigma(A\\cup B,C\\cup D)\\)이고, \\(X\\)는 각 사건에서 각각 \\(2,-2,4,-4\\) 값을 갖는다. \\(E[|X|\\mid\\mathcal G]\\)와 \\(|E[X\\mid\\mathcal G]|\\)를 비교한 것으로 옳은 것은?",
    "why": "두 조건부 원자마다 \\(X\\)의 평균은 0이지만 \\(|X|\\)의 평균은 각각 2와 4이다. 따라서 \\(\\mathcal G\\)에 대한 조건부 기댓값을 취하기 전에 절댓값을 적용하면 두 원자 모두에서 값이 커진다.",
    "choices": [
      "두 결과 모두 0",
      "두 결과 모두 각 원자에서 2와 4",
      "절댓값을 먼저 취한 결과는 각 원자에서 2와 4, 나중에 취한 결과는 0",
      "절댓값을 먼저 취한 결과는 0, 나중에 취한 결과는 각 원자에서 2와 4"
    ],
    "answerIndex": 2
  },
  {
    "id": "pr02.klenke.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "잠재 변수 \\(H\\)는 0, 1을 각각 확률 1/2로 취한다. H가 주어지면 U,V는 독립인 Bernoulli 변수이며 성공확률은 H=0일 때 1/4, H=1일 때 3/4이다. \\(40E[V\\mid U=1]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Bayes 공식으로 H=1의 사후확률은 3/4이다. 조건부 독립에 의해 평균은 1/16+9/16=5/8이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  }
]);
MA.challenge.assignTopics("klenke",8,["pr02.klenke.ch08"]);
MA.challenge.registerTopic("pr02.klenke.ch09",[
  {
    "id": "pr02.klenke.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "여과 \\((\\mathcal F_n)\\)에 적응된 적분가능 과정이 마팅게일이 되기 위한 조건은?",
    "why": "다음 시점의 조건부 평균이 현재 값과 같아야 한다.",
    "choices": [
      "\\(E[M_{n+1}]=0\\)",
      "\\(E[M_{n+1}\\mid\\mathcal F_n]=M_n\\)",
      "\\(M_{n+1}\\ge M_n\\)",
      "\\(M_n\\ge0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pr02.klenke.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제곱적분가능 마팅게일 \\(M_n\\)에 대해 \\(M_n^2\\)는 반드시 무엇인가?",
    "why": "조건부 Jensen 부등식에 의해 제곱 과정은 서브마팅게일이다.",
    "choices": [
      "엄격한 감소 과정",
      "항상 마팅게일",
      "서브마팅게일",
      "결정론적 과정"
    ],
    "answerIndex": 2
  },
  {
    "id": "pr02.klenke.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "마팅게일 \\(M_n\\)의 초기값이 7이다. \\(E[M_{20}]\\)은? 답은 정수로 입력하라.",
    "why": "마팅게일의 평균은 시간에 따라 일정하다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "pr02.klenke.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 평균 0, 분산 3의 증분 \\(D_i\\)에 대해 \\(M_n=\\sum_{i=1}^n D_i\\)이다. \\(E[M_6^2]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "교차항의 평균이 0이므로 6개의 분산을 합한다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "pr02.klenke.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정지시간 \\(T\\)와 이산시간 마팅게일 \\(M_n\\)에 대해 \\(M_{n\\wedge T}\\)는 같은 여과에 대한 마팅게일이다.",
    "why": "정지된 증분은 원래 증분에 이전 시점에서 가측인 지시함수를 곱한 것이다. 각 고정 시점에서 적분가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pr02.klenke.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "0에서 시작하는 공정한 단순 대칭 랜덤워크의 자연 여과에서 T는 처음 1에 도달하는 시간이다. 옳은 것은?",
    "why": "재귀성으로 T는 거의 확실히 유한하고 정지값은 1이다. 유계 정지시간에 대한 정리를 T에 그대로 적용할 수 없다.",
    "choices": [
      "T는 유계이다.",
      "정지값의 평균은 0이다.",
      "T는 거의 확실히 무한이다.",
      "T는 거의 확실히 유한하지만 정지값의 평균은 1이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "pr02.klenke.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립 공정 부호 \\(D_1,D_2,\\ldots\\)와 \\(M_n=\\sum_{i=1}^n D_i\\)에 대해 \\(\\mathcal G_n=\\sigma(D_1,\\ldots,D_{n+1})\\)이다. 이 여과에서 M은?",
    "why": "다음 증분이 이미 알려져 있으므로 조건부 평균은 M_n+D_{n+1}이다. 증분은 양과 음 모두 가능하다.",
    "choices": [
      "적응되어 있지만 서브마팅게일도 슈퍼마팅게일도 아니다.",
      "마팅게일이다.",
      "적응되지 않는다.",
      "슈퍼마팅게일이지만 마팅게일은 아니다."
    ],
    "answerIndex": 0
  },
  {
    "id": "pr02.klenke.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "독립 공정 동전에서 \\(M_n=2^n\\mathbf1_{\\{\\text{first }n\\text{ tosses are heads}\\}}\\)이다. 자연 여과에서 옳은 것은?",
    "why": "다음 앞면 확률 1/2로 마팅게일 조건이 성립한다. 거의 확실히 뒷면이 나오므로 극한은 0이나 평균은 항상 1이다. 따라서 균등적분가능하지 않다.",
    "choices": [
      "균등적분가능하며 L1 수렴한다.",
      "마팅게일이며 거의 확실히 0으로 수렴하지만 L1 수렴하지 않는다.",
      "마팅게일이 아니다.",
      "거의 확실히 무한대로 발산한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "pr02.klenke.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "0에서 시작하는 공정 단순 대칭 랜덤워크에서 T는 -2 또는 5에 처음 도달하는 시간이다. 자연 여과에서 \\(E[T]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "7회 연속 같은 방향의 증분이 나오면 구간을 탈출하므로 T는 기하급수 꼬리를 갖는다. 유계 정지시간 T∧n에 M과 M²-n을 적용하고 극한을 취하면 E[M_T]=0, E[T]=E[M_T²]이다. 5에 도달할 확률은 2/7이므로 E[T]=10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("klenke",9,["pr02.klenke.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pr02.klenke.ch08.q01",
  "pr02.klenke.ch08.q02",
  "pr02.klenke.ch08.q03",
  "pr02.klenke.ch08.q04",
  "pr02.klenke.ch08.q05",
  "pr02.klenke.ch08.q06",
  "pr02.klenke.ch08.q07",
  "pr02.klenke.ch08.q08",
  "pr02.klenke.ch08.q09",
  "pr02.klenke.ch09.q01",
  "pr02.klenke.ch09.q02",
  "pr02.klenke.ch09.q03",
  "pr02.klenke.ch09.q04",
  "pr02.klenke.ch09.q05",
  "pr02.klenke.ch09.q06",
  "pr02.klenke.ch09.q07",
  "pr02.klenke.ch09.q08",
  "pr02.klenke.ch09.q09"
] });
