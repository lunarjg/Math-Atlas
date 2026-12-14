// Original bilingual chapter battles for coddington-levinson.
'use strict';
MA.challenge.registerTopic("od05.coddington.ch07",[
  {
    "id": "od05.coddington.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "구간 \\([0,\\pi]\\)에서 \\(-y''=\\lambda y\\)의 Dirichlet 조건에 대한 최저 고유값은?",
    "why": "고유함수는 \\(\\sin(nx)\\), 고유값은 \\(n^2\\)이며 양의 정수 n 중 최소는 1이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "od05.coddington.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 자기수반 Sturm–Liouville 문제에서 서로 다른 고유값의 실수 고유함수는 어떤 내적에 대해 직교하는가? \\(-(py')'+qy=\\lambda wy\\).",
    "why": "방정식을 교차 곱하여 빼고 적분하면 경계항이 소멸하여 가중치 w에 대한 직교성이 나온다.",
    "choices": [
      "\\(\\int p uv\\)",
      "\\(\\int q uv\\)",
      "\\(\\int w uv\\)",
      "\\(\\int u'v\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od05.coddington.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(-y''=\\lambda y\\)의 \\([0,1]\\) Neumann 문제에서 영 고유값의 고유공간은?",
    "why": "영 고유값에서 해는 일차함수이며 양 끝의 도함수 조건으로 상수만 남는다.",
    "choices": [
      "상수함수 공간",
      "일차함수 전체",
      "영공간",
      "이차함수 공간"
    ],
    "answerIndex": 0
  },
  {
    "id": "od05.coddington.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,\\pi]\\)에서 \\(-4y''=\\lambda y\\)에 \\(y(0)=y'(\\pi)=0\\)을 부과한다. 최저 고윳값은? 답은 정수로 입력하라.",
    "why": "에너지 적분으로 고윳값은 양수이다. \\(y(x)=C\\sin(\\sqrt{\\lambda}x/2)\\)에 오른쪽 조건을 적용하면 최소 양의 주파수는 \\(1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "od05.coddington.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 실수 Sturm–Liouville 문제에서 분리형 자기수반 경계조건을 부과하면 각 고유공간은 1차원이다.",
    "why": "한쪽 경계조건이 초기자료 공간을 1차원으로 제한하며 초기값 유일성이 적용된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "od05.coddington.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]\\)에서 \\(-y''\\)에 \\(y'(0)=-y(0),\\ y(1)=0\\)을 부과한다. 최저 고유값은?",
    "why": "이차형식은 \\(\\int_0^1|y'|^2-|y(0)|^2\\ge0\\)이다. Cauchy–Schwarz로 부등식이 성립하고 \\(y=1-x\\)에서 영이 된다.",
    "choices": [
      "음수",
      "0",
      "양수",
      "최저값 없음"
    ],
    "answerIndex": 1
  },
  {
    "id": "od05.coddington.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구간 \\([0,2\\pi]\\)에서 \\(-y''\\)에 주기 경계조건을 부과한다. 분리형 조건의 단순성 결론이 실패하는 예는?",
    "why": "고유값 1에서 사인과 코사인이 독립이고 함수와 도함수 모두 주기 조건을 만족한다.",
    "choices": [
      "\\(\\lambda=0,\\ y=1\\)",
      "\\(\\lambda=-1,\\ y=e^x\\)",
      "\\(\\lambda=1,\\ y=x\\)",
      "\\(\\lambda=1,\\ y=\\sin x,\\cos x\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od05.coddington.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,\\pi]\\)에서 \\(V(x)=-10+x/(2\\pi)\\)이다. \\(-y^{\\prime\\prime}+Vy\\)의 음의 Dirichlet 고윳값을 중복도까지 세어라. 답은 정수로 입력하라.",
    "why": "\\(-10\\le V\\le-19/2\\)이므로 최소최대 원리에서 \\(n^2-10\\le\\lambda_n\\le n^2-19/2\\)이다. 따라서 \\(\\lambda_3<0<\\lambda_4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "od05.coddington.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]\\)에서 \\(-u''+Vu=\\lambda u\\), \\(V(x)=2/(1+x^2)-3\\)에 \\(u'(0)=0,\\ u'(1)=u(1)\\)을 부과한다. 최저 고유함수를 \\(u(0)=1\\)로 정규화했을 때 \\(3\\int_0^1u(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(u(x)=1+x^2\\)는 경계조건과 \\(\\lambda=-3\\)인 방정식을 만족한다. 내부 영점이 없으므로 Sturm 진동 정리에 따라 최저 고유함수이고, 적분에 3을 곱하면 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("coddington-levinson",7,["od05.coddington.ch07"]);
MA.challenge.registerTopic("od05.coddington.ch08",[
  {
    "id": "od05.coddington.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연속인 q에 대해 \\(y''+q(x)y=0\\)의 비자명한 해가 내부점에서 영이면 무엇이 반드시 성립하는가?",
    "why": "함수와 도함수가 동시에 영이면 초기값 유일성에 의해 항등적으로 영이다.",
    "choices": [
      "\\(y'\\ne0\\)",
      "\\(y'=0\\)",
      "\\(q=0\\)",
      "\\(q>0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od05.coddington.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속인 \\(q_2>q_1\\)에 대해 Sturm 비교 정리가 보장하는 것은?",
    "why": "낮은 계수 방정식의 해의 연속한 두 영점 사이에는 높은 계수 방정식의 모든 비자명한 해의 영점이 존재한다.",
    "choices": [
      "두 해의 영점 일치",
      "높은 계수 해는 영점이 없다",
      "낮은 계수 해의 연속한 두 영점 사이에 높은 계수 해의 영점 존재",
      "두 해의 진폭 일치"
    ],
    "answerIndex": 2
  },
  {
    "id": "od05.coddington.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y''-y=0\\)의 비자명한 실수 해가 실수축에서 가질 수 있는 서로 다른 영점의 최대 개수는?",
    "why": "해는 \\(Ae^x+Be^{-x}\\)이며 영점 조건은 \\(Ae^{2x}+B=0\\)이다. 최대 하나이며 sinh가 달성한다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "od05.coddington.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(y=\\cos(3x)\\)의 \\((0,\\pi)\\) 내부 영점 개수를 구하라. 답은 정수로 입력하라.",
    "why": "영점은 \\(\\pi/6,\\pi/2,5\\pi/6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "od05.coddington.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "같은 연속 계수의 방정식 \\(y''+q(x)y=0\\)의 선형독립인 두 실수 해는 공통 영점을 가질 수 없다.",
    "why": "공통 영점에서는 Wronskian이 영이 되어 선형독립성과 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "od05.coddington.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속인 \\(q(x)\\le0\\)인 구간에서 \\(y''+qy=0\\)의 비자명한 실수 해가 서로 다른 두 영점을 갖는다고 가정한다. 어떤 결론이 옳은가?",
    "why": "두 영점 사이에서 부분적분하면 \\(\\int (y')^2=\\int qy^2\\le0\\)이므로 해가 영이며 유일성에 모순이다.",
    "choices": [
      "q는 항등적으로 영이다",
      "해는 반드시 주기적이다",
      "두 영점 사이에 정확히 하나의 추가 영점이 있다",
      "가정 자체가 모순이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "od05.coddington.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "엄격한 Sturm 비교에서 \\(q_2>q_1\\)을 단순히 \\(q_2\\ge q_1\\)로 바꾸면 열린 영점 간격에 영점이 있다는 결론이 항상 성립하지 않는다. 반례는?",
    "why": "두 계수가 1이고 두 해가 sin x이면 연속 영점 0과 pi 사이에 영점이 없다.",
    "choices": [
      "\\(q_1=q_2=1,\\ u=v=\\sin x\\)",
      "\\(q_1=1,q_2=4,\\ u=\\sin x,v=\\sin 2x\\)",
      "\\(q_1=q_2=1,\\ u=\\sin x,v=\\cos x\\)",
      "\\(q_1=1,q_2=9,\\ u=\\sin x,v=\\cos 3x\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od05.coddington.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속인 \\(q(x)>4\\)가 \\([0,2\\pi]\\)에서 성립한다. 비교해 \\(\\sin(2x)\\)의 서로 겹치지 않는 연속 영점 사이 열린 구간을 모두 사용하면, 임의의 비자명한 해 \\(y''+qy=0\\)에 대해 보장되는 내부 영점 개수의 하한은? 답은 정수로 입력하라.",
    "why": "비교해의 영점은 \\(k\\pi/2\\) (k=0,1,2,3,4)이다. 네 열린 구간마다 적어도 하나의 서로 다른 영점이 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "od05.coddington.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x>0\\)에서 \\(x^2y''+xy'+4y=0\\), \\(y(1)=0,\\ y'(1)=2\\)를 만족하는 해의 \\((1,e^{2\\pi})\\) 내부 영점 개수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(t=\\log x\\)로 치환하면 \\(Y''+4Y=0\\)이며 \\(Y=\\sin(2t)\\)이다. 내부 영점은 \\(t=\\pi/2,\\pi,3\\pi/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("coddington-levinson",8,["od05.coddington.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "od05.coddington.ch07.q01",
  "od05.coddington.ch07.q02",
  "od05.coddington.ch07.q03",
  "od05.coddington.ch07.q04",
  "od05.coddington.ch07.q05",
  "od05.coddington.ch07.q06",
  "od05.coddington.ch07.q07",
  "od05.coddington.ch07.q08",
  "od05.coddington.ch07.q09",
  "od05.coddington.ch08.q01",
  "od05.coddington.ch08.q02",
  "od05.coddington.ch08.q03",
  "od05.coddington.ch08.q04",
  "od05.coddington.ch08.q05",
  "od05.coddington.ch08.q06",
  "od05.coddington.ch08.q07",
  "od05.coddington.ch08.q08",
  "od05.coddington.ch08.q09"
] });
