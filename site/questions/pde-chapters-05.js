// Original bilingual chapter battles for john-pde.
'use strict';
MA.challenge.registerTopic("pd05.john.ch03",[
  {
    "id": "pd05.john.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(u_x+3u_y=0\\)의 특성 직선은?",
    "why": "법선 \\((-3,1)\\)과 수송 벡터의 내적은 0이다.",
    "choices": [
      "\\(x+3y=C\\)",
      "\\(y-3x=C\\)",
      "\\(x=C\\)",
      "\\(y=C\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd05.john.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u_{xx}-4u_{yy}=0\\)에서 비특성 초기 직선은?",
    "why": "주기호는 \\(\\xi^2-4\\eta^2\\)이며 \\(x=0\\)의 법선에서 1이다. 나머지 법선에서는 0이다.",
    "choices": [
      "\\(y=2x\\)",
      "\\(y=-2x\\)",
      "\\(x=0\\)",
      "\\(y=2x+1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd05.john.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u_t-2u_x=0\\), \\(u(x,0)=x^2\\)일 때 \\(u(1,2)\\)는? 답은 정수로 입력하라.",
    "why": "특성을 따라 \\(x+2t\\)가 일정하므로 \\(u=(x+2t)^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "pd05.john.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "해석적 계수의 3계 선형 PDE에서 비특성 초곡면에 대한 표준 Cauchy 데이터는?",
    "why": "법선 방향 0, 1, 2계 미분을 지정한다.",
    "choices": [
      "함수와 1·2계 법선 미분",
      "함수만",
      "3계 법선 미분만",
      "모든 차수의 미분"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd05.john.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u_{xx}+2u_{xy}-u_{yy}=0\\)의 주기호를 \\(\\xi=2,\\eta=-1\\)에서 평가하라. 미분을 실수 변수로 치환하는 관례를 쓴다. 답은 정수로 입력하라.",
    "why": "\\(4-4-1=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "pd05.john.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u_{xy}=0\\)에서 \\(u(x,0)=x^2\\), \\(u_y(x,0)=x\\)를 만족하는 국소 \\(C^2\\) 해의 개수에 대한 올바른 설명은?",
    "why": "\\(u_{xy}=0\\)이면 초기선에서 \\(u_y(x,0)\\)는 \\(x\\)에 대해 상수여야 한다. 주어진 값은 \\(x\\) 자체이므로 모순이다.",
    "choices": [
      "유일한 해",
      "정확히 두 해",
      "무한히 많은 해",
      "해 없음"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd05.john.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u_t+xu_x=0\\)에서 초기 곡선 \\(t=x^2\\)의 비특성 조건은?",
    "why": "정의함수 \\(t-x^2\\)에 수송 연산자를 적용하면 \\(1-2x^2\\)이다.",
    "choices": [
      "\\(x\\ne0\\)",
      "\\(2x^2\\ne1\\)",
      "\\(x^2\\ne1\\)",
      "모든 점"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd05.john.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u_{tt}-u_{xx}=0\\), \\(u(x,0)=x^3\\), \\(u_t(x,0)=-6x\\)일 때 \\(u(2,1)\\)은? 답은 정수로 입력하라.",
    "why": "d’Alembert 공식으로 \\((27+1)/2+\\frac12\\int_1^3 -6s\\,ds=14-12=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "pd05.john.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "해석적 계수의 선형 PDE에서 초기 초곡면이 특성이면 영 Cauchy 데이터에 대한 해는 반드시 비유일하다.",
    "why": "반례로 \\(xu_x+u=0\\)에서 초기면 \\(x=0\\)을 택한다. 이 면은 특성이고, \\((xu)_x=0\\)이므로 \\(xu\\)는 \\(x\\)에 대해 일정하며 \\(x=0\\)에서 0이다. 따라서 \\(u\\)는 \\(x\\ne0\\)에서 0이고 연속성으로 \\(x=0\\)에서도 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("john-pde",3,["pd05.john.ch03"]);
MA.challenge.registerTopic("pd05.john.ch06",[
  {
    "id": "pd05.john.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다음 중 \\(\\mathbb R^2\\)에서 타원형인 4계 연산자는?",
    "why": "\\(\\xi^4+\\eta^4\\)는 영이 아닌 모든 실수 공변수에서 양수이다. 나머지는 영이 아닌 실수 영점을 갖는다.",
    "choices": [
      "\\(\\partial_x^4-\\partial_y^4\\)",
      "\\(\\partial_x^2\\partial_y^2\\)",
      "\\(\\partial_x^4+\\partial_y^4\\)",
      "\\(\\partial_x^4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd05.john.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P=\\Delta^2+\\partial_x^3-7\\)의 실수 치환 주기호는?",
    "why": "4계 항만 남기면 \\((\\xi^2+\\eta^2)^2\\)이다.",
    "choices": [
      "\\((\\xi^2+\\eta^2)^2\\)",
      "\\(\\xi^4+\\eta^4\\)",
      "\\((\\xi^2+\\eta^2)^2+\\xi^3\\)",
      "\\(\\xi^2+\\eta^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd05.john.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Delta^2(x^2y^2)\\)의 상수값은? 답은 정수로 입력하라.",
    "why": "첫 Laplacian은 \\(2y^2+2x^2\\), 두 번째는 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "pd05.john.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 계수의 동차 홀수 차수 주기호가 \\(\\mathbb R^2\\)에서 타원형일 수 없는 이유는?",
    "why": "단위원에서 서로 반대인 점의 값은 부호가 반대이고 연속 경로가 있으므로 영점이 존재한다.",
    "choices": [
      "항상 상수이므로",
      "단위원에서 부호 변화가 영점을 강제하므로",
      "모든 홀수 차수 다항식이 항등적으로 0이므로",
      "저계 항이 없으므로"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd05.john.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에서 \\(u(x,y)=\\cos(2x-y)\\)라 하자. \\((\\Delta^2u)(0,0)\\)의 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\Delta u=-(2^2+(-1)^2)u=-5u\\)이므로 \\(\\Delta^2u=25u\\)이다. 원점에서 \\(u(0,0)=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "pd05.john.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 매개변수 \\(a\\)에 대해 \\(p(\\xi,\\eta)=\\xi^4+a\\xi^2\\eta^2+\\eta^4\\)가 실수 공변수에서 타원형일 필요충분조건은?",
    "why": "\\(p=(\\xi^2-\\eta^2)^2+(a+2)\\xi^2\\eta^2\\)이다. \\(a>-2\\)이면 양수이고, 등호에서는 대각선에서 0, 더 작으면 축과 대각선 사이에 영점이 있다.",
    "choices": [
      "\\(a\\ge-2\\)",
      "\\(a>0\\)",
      "\\(a\\ne-2\\)",
      "\\(a>-2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd05.john.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Delta^2u=0\\)의 모든 다항식 해가 조화함수라는 주장을 반박하는 다항식은?",
    "why": "\\(\\Delta(x^2+y^2)=4\\)이지만 그 Laplacian은 0이다. 다른 선택지는 조화함수이거나 4계 방정식을 만족하지 않는다.",
    "choices": [
      "\\(x^2+y^2\\)",
      "\\(xy\\)",
      "\\(x^4\\)",
      "\\(x^2-y^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd05.john.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^2\\)에서 5차 동차 실수 다항식 중 \\(\\Delta^2u=0\\)인 공간의 차원은? 답은 정수로 입력하라.",
    "why": "정의역 차원은 6, 공역인 1차 동차 공간 차원은 2이다. \\(\\Delta^2x^5=120x\\), \\(\\Delta^2y^5=120y\\)로 전사이므로 핵 차원은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pd05.john.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상수계수 타원형 연산자 \\(P\\)의 전체 Fourier 기호는 모든 영이 아닌 실수 주파수에서 반드시 영이 아니다.",
    "why": "반례 \\(P=\\Delta^2-1\\)은 타원형이지만 Fourier 기호 \\(|\\xi|^4-1\\)은 단위 구면에서 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("john-pde",6,["pd05.john.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pd05.john.ch03.q01",
  "pd05.john.ch03.q02",
  "pd05.john.ch03.q03",
  "pd05.john.ch03.q04",
  "pd05.john.ch03.q05",
  "pd05.john.ch03.q06",
  "pd05.john.ch03.q07",
  "pd05.john.ch03.q08",
  "pd05.john.ch03.q09",
  "pd05.john.ch06.q01",
  "pd05.john.ch06.q02",
  "pd05.john.ch06.q03",
  "pd05.john.ch06.q04",
  "pd05.john.ch06.q05",
  "pd05.john.ch06.q06",
  "pd05.john.ch06.q07",
  "pd05.john.ch06.q08",
  "pd05.john.ch06.q09"
] });
