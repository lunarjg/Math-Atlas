// Original bilingual chapter battles for teschl-ode.
'use strict';
MA.challenge.registerTopic("od01.teschl.ch04",[
  {
    "id": "od01.teschl.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(y\\prime=2zy,\\ y(0)=1\\)의 해는?",
    "why": "적분하면 \\(y=e^{z^2}\\)이며 초기조건을 만족한다.",
    "choices": [
      "\\(e^{2z}\\)",
      "\\(e^{-z^2}\\)",
      "\\(e^{z^2}\\)",
      "\\(1+z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od01.teschl.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y\\prime=z/(1+z^2),\\ y(0)=0\\)의 원점 Taylor 급수의 수렴반경은?",
    "why": "도함수는 \\(\\pm i\\)에서 극점을 가지며 단위원판에서 정칙이다. 따라서 해의 수렴반경은 1이다.",
    "choices": [
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "od01.teschl.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z^2y\\prime\\prime+zy\\prime-9y=0\\)의 지표근은?",
    "why": "\\(y=z^r\\)를 대입하면 \\(r^2-9=0\\)이다.",
    "choices": [
      "\\(-3,3\\)",
      "\\(0,9\\)",
      "\\(-9,9\\)",
      "\\(1,9\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od01.teschl.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(y\\prime=zy+2,\\ y(0)=3\\)일 때 \\(y\\prime\\prime(0)\\)은? 답은 정수로 입력하라.",
    "why": "미분하면 \\(y\\prime\\prime=y+zy\\prime\\)이므로 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "od01.teschl.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙함수 \\(a,b\\)가 정의된 단일연결 영역에서 \\(y\\prime=ay+b\\)의 모든 초기값 해는 영역 전체로 단일값 정칙 연장된다.",
    "why": "\\(a\\)의 원시함수와 적분인자를 사용하면 정칙 원시함수로 전역 해를 구성할 수 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "od01.teschl.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(zy\\prime-y=z\\)의 \\(z=1\\) 근방 해를 원점 둘레로 반시계 한 바퀴 해석적 연장한다. 돌아온 해와 원래 해의 차이는?",
    "why": "\\((y/z)\\prime=1/z\\)이므로 \\(y=z(C+\\log z)\\)이다. 로그의 증가량은 \\(2\\pi i\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\pi i\\)",
      "\\(-2\\pi iz\\)",
      "\\(2\\pi iz\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od01.teschl.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z^2y\\prime\\prime+zy\\prime+(z-1)y=0\\)의 원점 근방 정칙 해 공간의 복소 차원은?",
    "why": "계수 비교로 \\((n^2-1)a_n+a_{n-1}=0\\), \\(a_{-1}=0\\)이다. \\(a_0=0\\), \\(a_1\\)만 자유이고 이후 계수는 유일하며 비율판정으로 수렴한다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "od01.teschl.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(y\\prime=(2/z+3/(z-1))y\\), \\(y(2)=1\\)의 해를 다항식으로 연장한다. 그 다항식의 차수는? 답은 정수로 입력하라.",
    "why": "로그 도함수로부터 \\(y=Cz^2(z-1)^3\\)이며 초기값으로 \\(C=1/4\\)이다. 차수는 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "od01.teschl.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(y\\prime\\prime+(1/z)y\\prime=0\\)의 두 독립 국소 해의 Wronskian을 \\(W(1)=4\\)로 정규화한다. \\(W(-2)\\)는? (원점을 피하여 연장.) 답은 정수로 입력하라.",
    "why": "Abel 항등식으로 \\(W\\prime=-W/z\\)이므로 \\(zW=4\\)이다. 단일값이므로 경로와 무관하게 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("teschl-ode",4,["od01.teschl.ch04"]);
MA.challenge.registerTopic("od01.teschl.ch05",[
  {
    "id": "od01.teschl.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(-y\\prime\\prime=\\lambda y\\), \\(y(0)=y(\\pi)=0\\)의 가장 작은 고유값은?",
    "why": "고유값은 \\(n^2\\), \\(n=1,2,\\ldots\\)이다.",
    "choices": [
      "-1",
      "0",
      "1",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "od01.teschl.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y\\prime\\prime=0\\), \\(y\\prime(0)=y\\prime(1)=0\\)의 해 공간은?",
    "why": "일반해 \\(a+bx\\)에서 \\(b=0\\)만 요구된다.",
    "choices": [
      "영함수만",
      "모든 상수함수",
      "모든 일차 이하 다항식",
      "해 없음"
    ],
    "answerIndex": 1
  },
  {
    "id": "od01.teschl.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(-y\\prime\\prime=f\\)의 \\([0,1]\\) 동차 Dirichlet Green 함수에서 \\(x\\)에 대한 도함수의 점프 \\(G_x(s+,s)-G_x(s-,s)\\)는? \\(0<s<1\\).",
    "why": "\\(-G_{xx}=\\delta_s\\)를 점프 주변에서 적분하면 점프는 -1이다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 0
  },
  {
    "id": "od01.teschl.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(y\\prime\\prime=4\\), \\(y(0)=y(2)=0\\)일 때 \\(y(1)\\)은? 답은 정수로 입력하라.",
    "why": "두 경계조건으로 \\(y=2x^2-4x\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "od01.teschl.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속 실함수 \\(q\\ge0\\)에 대해 \\(-y\\prime\\prime+qy=0\\), \\(y(0)=y(1)=0\\)의 실수해는 영함수뿐이다.",
    "why": "부분적분하면 \\(\\int_0^1((y\\prime)^2+qy^2)dx=0\\)이므로 \\(y\\prime=0\\)이고 경계값으로 \\(y=0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "od01.teschl.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(y\\prime\\prime+y=f\\), \\(y(0)=y(\\pi)=0\\)에서 다음 중 해가 존재하는 우변은?",
    "why": "공명 조건은 \\(\\int_0^\\pi f(x)\\sin x\\,dx=0\\)이다. \\(\\cos x\\)만 이를 만족한다. 실제로 \\(y=x\\sin x/2\\)가 해이다.",
    "choices": [
      "\\(1\\)",
      "\\(\\sin x\\)",
      "\\(\\sin^2 x\\)",
      "\\(\\cos x\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od01.teschl.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(-y\\prime\\prime=\\lambda y\\)의 구간 \\([0,1]\\), \\(y(0)=0,\\ y\\prime(1)=2y(1)\\)의 음의 고유값 개수는?",
    "why": "\\(\\lambda=-k^2\\), \\(k>0\\)이면 해는 \\(A\\sinh(kx)\\)이고 \\(k\\coth k=2\\)이다. 좌변은 1에서 무한대로 엄격히 증가한다. 도함수의 부호는 \\(\\sinh k\\cosh k-k>0\\)에서 따른다. 따라서 하나이다.",
    "choices": [
      "0",
      "1",
      "2",
      "무한히 많음"
    ],
    "answerIndex": 1
  },
  {
    "id": "od01.teschl.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(-y\\prime\\prime=12x^2-4\\), \\(y\\prime(0)=y\\prime(1)=0\\), \\(\\int_0^1 y(x)dx=0\\)일 때 \\(15y(0)\\)은? 답은 정수로 입력하라.",
    "why": "적분하면 \\(y=-x^4+2x^2+C\\)이며 양쪽 Neumann 조건을 만족한다. 평균 조건으로 \\(C=1/5-2/3=-7/15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "od01.teschl.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구간 \\([0,2]\\)에서 \\(y(0)=y(2)=0\\)이며 연속 미분 가능하고 구간별로 두 번 미분 가능한 해 \\(y\\)가 \\(-y\\prime\\prime=f\\)를 만족한다. \\(f\\)는 \\((0,1)\\)에서 \\(2\\), \\((1,2)\\)에서 \\(-2\\)이다. \\(y\\prime(1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "왼쪽 해는 \\(-x^2+ax\\), 오른쪽 해는 \\((2-x)^2+b(2-x)\\)이다. 연속성이 \\(a-b=2\\)를, 도함수의 연속성이 \\(a=-b\\)를 준다. 따라서 \\(a=1\\)이고 \\(y\\prime(1)=a-2=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("teschl-ode",5,["od01.teschl.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "od01.teschl.ch04.q01",
  "od01.teschl.ch04.q02",
  "od01.teschl.ch04.q03",
  "od01.teschl.ch04.q04",
  "od01.teschl.ch04.q05",
  "od01.teschl.ch04.q06",
  "od01.teschl.ch04.q07",
  "od01.teschl.ch04.q08",
  "od01.teschl.ch04.q09",
  "od01.teschl.ch05.q01",
  "od01.teschl.ch05.q02",
  "od01.teschl.ch05.q03",
  "od01.teschl.ch05.q04",
  "od01.teschl.ch05.q05",
  "od01.teschl.ch05.q06",
  "od01.teschl.ch05.q07",
  "od01.teschl.ch05.q08",
  "od01.teschl.ch05.q09"
] });
