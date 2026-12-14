// Original bilingual chapter battles for hartman-ode.
'use strict';
MA.challenge.registerTopic("od02.hartman.ch07",[
  {
    "id": "od02.hartman.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "해의 유일성이 성립하는 평면 자율계의 비상수 주기궤도는 어떤 성질을 갖는가?",
    "why": "해의 유일성에 의해 최소주기 동안 자기교차가 없다. (해의 유일성을 가정한다.)",
    "choices": [
      "평형점을 지난다",
      "단순 폐곡선이다",
      "항상 원이다",
      "항상 안정하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "od02.hartman.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C^1\\) 평면 벡터장의 양의 반궤도가 정의역의 콤팩트 부분집합에 갇혀 있고 그 오메가 극한집합에 평형점이 없다. 극한집합은 무엇인가?",
    "why": "Poincaré–Bendixson 정리에 의해 주기궤도이다.",
    "choices": [
      "공집합",
      "평형점 하나",
      "주기궤도 하나",
      "조밀한 토러스"
    ],
    "answerIndex": 2
  },
  {
    "id": "od02.hartman.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x'=-y,\\ y'=x\\)에서 초기점 \\((3,4)\\)의 궤도가 보존하는 \\(x^2+y^2\\)의 값을 구하라. 답은 정수로 입력하라.",
    "why": "미분하면 0이고 초기값은 \\(9+16=25\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "od02.hartman.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "극좌표계 \\(r'=r(1-r),\\ \\theta'=1\\)에서 \\(r(0)=2\\)인 해의 오메가 극한집합은?",
    "why": "반지름은 1로 감소하고 각도는 무한히 증가한다.",
    "choices": [
      "\\(r=1\\)",
      "\\(r=2\\)",
      "원점",
      "공집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "od02.hartman.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면 자율계의 주기궤도는 반드시 고립되어 있다.",
    "why": "선형 중심 \\(x'=-y,\\ y'=x\\)에는 연속적인 주기궤도 족이 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "od02.hartman.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x'=-y+x(1-x^2-y^2),\\ y'=x+y(1-x^2-y^2)\\)에서 환대 \\(1/2\\le r\\le2\\)에 대한 옳은 설명은?",
    "why": "\\(r'=r(1-r^2),\\theta'=1\\)이므로 양 경계에서 안쪽을 향하고 모든 해는 단위원에 접근한다.",
    "choices": [
      "양의 불변이 아니다",
      "평형점이 있다",
      "주기궤도가 없다",
      "양의 불변이며 유일한 주기궤도가 있다"
    ],
    "answerIndex": 3
  },
  {
    "id": "od02.hartman.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환대 \\(1<r<3\\)에서 \\(r'=0,\\theta'=1\\)이다. 발산이 0이라는 사실 대신 발산이 엄밀히 양수인 벡터장을 고려할 때, Bendixson 판정법을 환대 전체에 곧바로 적용할 수 없는 이유는?",
    "why": "환대는 단일연결이 아니므로 폐곡선 내부 전체에서 Green 정리를 적용할 수 있다는 보장이 없다.",
    "choices": [
      "발산은 좌표와 무관하지 않아서",
      "환대가 단일연결이 아니어서",
      "평형점이 반드시 있어서",
      "각속도가 일정해서"
    ],
    "answerIndex": 1
  },
  {
    "id": "od02.hartman.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(r'=-r(r^2-1)(r^2-4)(r^2-9),\\theta'=1\\)에서 양쪽 반지름 방향으로 점근 안정인 비상수 주기궤도의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "양의 근은 1, 2, 3이다. 반지름 미분의 부호는 차례로 양, 음, 양, 음이므로 1과 3만 안정이다. 스칼라 자율계의 비상수 반지름은 주기적일 수 없다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "od02.hartman.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면의 \\(C^1\\) 벡터장이 단순 주기궤도 내부에 정확히 5개의 쌍곡 평형점을 갖는다. 모두 안장점 또는 지수 +1인 평형점이다. 안장점의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "주기궤도의 지수는 1이다. 안장점 수를 \\(s\\)라 하면 \\(5-2s=1\\)이므로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("hartman-ode",7,["od02.hartman.ch07"]);
MA.challenge.registerTopic("od02.hartman.ch10",[
  {
    "id": "od02.hartman.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x'=Ax\\)에서 모든 고윳값의 실수부가 음수이면 원점은?",
    "why": "행렬 지수는 지수적으로 감소한다.",
    "choices": [
      "지수 안정",
      "불안정",
      "항상 중심",
      "판정 불가"
    ],
    "answerIndex": 0
  },
  {
    "id": "od02.hartman.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x'=(-3+e^{-t})x,\\ t\\ge0,\\ x(0)=1\\)에서 \\(\\lim_{t\\to\\infty}t^{-1}\\log|x(t)|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\log|x(t)|=-3t+1-e^{-t}\\)이므로 극한은 -3이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "od02.hartman.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\|e^{At}\\|\\le 2e^{-4t}\\)이고 연속 섭동 \\(B(t)\\)가 \\(\\sup_{t\\ge0}\\|B(t)\\|\\le1\\)을 만족한다. 유도 행렬 노름을 사용할 때 변분상수법과 Gronwall 부등식이 보장하는 추정은? 여기서 \\(\\Phi(t,s)\\)는 \\(x'=(A+B(t))x\\)의 전이행렬이며 \\(t\\ge s\\ge0\\)이다.",
    "why": "감쇠 인자 \\(e^{4(t-s)}\\)를 곱한 뒤 Gronwall을 적용하면 성장 인자는 \\(e^{2(t-s)}\\)이다.",
    "choices": [
      "\\(\\|\\Phi(t,s)\\|\\le e^{-4(t-s)}\\)",
      "\\(\\|\\Phi(t,s)\\|\\le2e^{-2(t-s)}\\)",
      "\\(\\|\\Phi(t,s)\\|\\le e^{-6(t-s)}\\)",
      "\\(\\|\\Phi(t,s)\\|\\le e^{-(t-s)}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "od02.hartman.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x'=-2x+f(t)\\)에서 연속 함수 \\(f(t)\\to0\\)이면 모든 해의 극한은?",
    "why": "변분상수 적분을 고정된 큰 시각 전후로 나누면 초기 구간은 감쇠하고 나머지는 임의로 작아진다.",
    "choices": [
      "초기값",
      "1",
      "0",
      "존재하지 않는다"
    ],
    "answerIndex": 2
  },
  {
    "id": "od02.hartman.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=0\\)인 스칼라 계에서 \\(B(t)\\to0\\)이면 \\(x'=B(t)x\\)의 모든 해가 유계이다.",
    "why": "\\(B(t)=1/(1+t)\\)이면 \\(x(t)=x(0)(1+t)\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "od02.hartman.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 Hurwitz 행렬이고 연속 행렬 \\(B(t)\\to0\\)이다. \\(x'=(A+B(t))x\\)에 대해 반드시 성립하는 것은? 시간 범위는 \\(t\\ge0\\)이다.",
    "why": "충분히 늦은 시각 이후에는 작은 섭동 정리를 적용한다. 유한한 초기 구간의 전이행렬은 유계이므로 상수를 확대하면 전체 반직선에서 균일 지수 안정이다.",
    "choices": [
      "모든 순간 행렬이 Hurwitz이다",
      "유클리드 노름이 항상 감소한다",
      "섭동의 절대적분이 유한하다",
      "균일 지수 안정이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "od02.hartman.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}-1&4\\\\0&-1\\end{pmatrix}\\), \\(B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\)이다. 섭동된 계의 안정성은?",
    "why": "특성방정식은 \\((\\lambda+1)^2-4=0\\)으로 고윳값은 1과 -3이다. 따라서 안장점이다.",
    "choices": [
      "지수 안정",
      "중심",
      "안장점",
      "영행렬"
    ],
    "answerIndex": 2
  },
  {
    "id": "od02.hartman.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x'=-x,\\ y'=-3y+e^{-t}x\\), \\((x(0),y(0))=(4,-4)\\)일 때 \\(\\lim_{t\\to\\infty}e^{2t}y(t)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(x=4e^{-t}\\)이고 적분인자를 적용하면 \\(y=4e^{-2t}-8e^{-3t}\\)이다. 따라서 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "od02.hartman.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속 행렬 \\(B(t)\\)의 대각합이 \\(2/(1+t)\\)이고 \\(A=\\operatorname{diag}(-2,-5)\\)이다. \\(\\Phi'=(A+B(t))\\Phi,\\Phi(0)=I\\)일 때 \\(\\lim_{t\\to\\infty}t^{-1}\\log\\det\\Phi(t)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Liouville 공식에 의해 행렬식은 \\(e^{-7t}(1+t)^2>0\\)이다. 로그를 취하고 시간으로 나누면 -7이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  }
]);
MA.challenge.assignTopics("hartman-ode",10,["od02.hartman.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "od02.hartman.ch07.q01",
  "od02.hartman.ch07.q02",
  "od02.hartman.ch07.q03",
  "od02.hartman.ch07.q04",
  "od02.hartman.ch07.q05",
  "od02.hartman.ch07.q06",
  "od02.hartman.ch07.q07",
  "od02.hartman.ch07.q08",
  "od02.hartman.ch07.q09",
  "od02.hartman.ch10.q01",
  "od02.hartman.ch10.q02",
  "od02.hartman.ch10.q03",
  "od02.hartman.ch10.q04",
  "od02.hartman.ch10.q05",
  "od02.hartman.ch10.q06",
  "od02.hartman.ch10.q07",
  "od02.hartman.ch10.q08",
  "od02.hartman.ch10.q09"
] });
