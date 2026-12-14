// Original bilingual chapter battles for hormander-alpdo1.
'use strict';
MA.challenge.registerTopic("pd06.hormander.ch04",[
  {
    "id": "pd06.hormander.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f\\in C^\\infty(\\mathbb R)\\)일 때 \\((\\delta_2*f)(x)\\)는?",
    "why": "점 질량과의 합성곱은 평행이동이다.",
    "choices": [
      "\\(f(x+2)\\)",
      "\\(f(x-2)\\)",
      "\\(2f(x)\\)",
      "\\(f\\prime(x)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd06.hormander.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T\\)가 분포이고 \\(\\phi\\in C_c^\\infty(\\mathbb R)\\)일 때 \\(T*\\phi\\)의 정칙성은?",
    "why": "평행이동된 시험함수를 분포에 대입하고 임의 차수로 미분할 수 있다.",
    "choices": [
      "연속이지만 반드시 미분 가능하지는 않음",
      "반드시 해석적",
      "\\(C^\\infty\\)",
      "반드시 콤팩트 지지"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd06.hormander.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{supp}S\\subset[-3,-1]\\)이고 \\(\\operatorname{supp}T\\subset[4,8]\\)일 때, 다음 중 \\(\\operatorname{supp}(S*T)\\)를 반드시 포함하는 집합은?",
    "why": "지지는 두 지지의 Minkowski 합에 포함된다.",
    "choices": [
      "\\([1,7]\\)",
      "\\([3,5]\\)",
      "\\([-3,8]\\cap[4,8]\\)",
      "\\([5,11]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd06.hormander.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(x)=x^3-2x\\)일 때 \\((\\delta_1\\prime*f)(3)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "값은 \\(f\\prime(2)=12-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "pd06.hormander.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S=3\\delta_0-2\\delta_4\\), \\(T=5\\delta_1+\\delta_5\\)이다. \\(S*T\\)에서 \\(\\delta_5\\)의 계수는? 답은 정수로 입력하라.",
    "why": "같은 위치에 도달하는 두 항의 합은 \\(3-10=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "pd06.hormander.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\mathbf1_{[0,\\infty)}\\)이다. \\((H*H)*H\\)는?",
    "why": "양의 반직선 지지로 합성곱이 정의된다. 먼저 \\(H*H=xH\\)이고 다시 적분하면 \\(x^2H/2\\)이다.",
    "choices": [
      "\\(H\\)",
      "\\(xH\\)",
      "\\(x^2H\\)",
      "\\(x^2H/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd06.hormander.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=\\delta_0-\\delta_1\\), \\(T=\\sum_{n\\in\\mathbb Z}\\delta_n\\)이다. 옳은 결론은?",
    "why": "정수 격자 분포는 단위 평행이동에 불변이므로 두 항이 상쇄된다.",
    "choices": [
      "합성곱이 정의되지 않는다",
      "\\(S*T=0\\)",
      "\\(S*T=T\\)",
      "\\(S*T=2T\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd06.hormander.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=\\delta_0-2\\delta_1+\\delta_2\\), \\(f(x)=x^4\\)이다. \\((S*S*f)(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "네 번의 후진 차분이다. \\(0-4+6\\cdot16-4\\cdot81+256=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "pd06.hormander.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 분포의 지지의 합이 닫혀 있으면 덧셈 사상의 지지 위 제한은 반드시 proper이다.",
    "why": "두 지지가 모두 \\(\\mathbb R\\)이면 합은 닫혀 있지만 0의 역상은 비콤팩트인 직선이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hormander-alpdo1",4,["pd06.hormander.ch04"]);
MA.challenge.registerTopic("pd06.hormander.ch05",[
  {
    "id": "pd06.hormander.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\delta_a\\otimes\\delta_b\\)의 지지는?",
    "why": "두 변수에서 각각 점 평가를 한다.",
    "choices": [
      "\\(\\{(a,b)\\}\\)",
      "\\(\\{a\\}\\times\\mathbb R\\)",
      "\\(\\mathbb R\\times\\{b\\}\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd06.hormander.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\partial_y(S\\otimes T)\\)는?",
    "why": "시험함수의 두 번째 변수에 대한 미분만 두 번째 인자에 전달된다.",
    "choices": [
      "\\(S\\prime\\otimes T\\)",
      "\\(S\\prime\\otimes T\\prime\\)",
      "\\(S\\otimes T\\prime\\)",
      "\\(-S\\otimes T\\prime\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd06.hormander.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분포 \\(U\\)가 모든 곱 시험함수 \\(f(x)g(y)\\)에서 0이면?",
    "why": "곱 시험함수의 유한 선형결합은 시험함수 공간에서 조밀하다.",
    "choices": [
      "대각선에서만 0이다",
      "지지가 대각선에 포함된다",
      "상수 분포일 수 있다",
      "\\(U=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd06.hormander.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(U=\\delta_0\\prime\\otimes\\delta_0\\prime\\)이다. 원점 근방에서 \\(7xy+x^2\\)와 같은 시험함수에 대한 값을 구하라. 답은 정수로 입력하라.",
    "why": "두 번의 부호가 상쇄되고 혼합미분은 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "pd06.hormander.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(U=(\\delta_0+\\delta_1)\\otimes(\\delta_0+\\delta_2)-\\delta_0\\otimes\\delta_2\\)의 지지집합에는 몇 개의 점이 속하는가? 답은 정수로 입력하라.",
    "why": "첫 텐서곱을 전개하면 서로 다른 네 점에 점질량이 생긴다. \\((0,2)\\)의 점질량만 상쇄되므로 세 점이 남는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "pd06.hormander.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\langle U,\\phi\\rangle=\\int_{\\mathbb R}\\phi(t,t)dt\\)이다. 어느 미분이 0인가?",
    "why": "\\(\\partial_x+\\partial_y\\)는 대각선 방향 미분이므로 전미분의 적분이 0이다. 법선 미분은 적절한 시험함수에서 0이 아니다.",
    "choices": [
      "\\(\\partial_xU\\)",
      "\\((\\partial_x+\\partial_y)U\\)",
      "\\((\\partial_x-\\partial_y)U\\)",
      "\\(\\partial_yU\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd06.hormander.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U=\\delta_0\\otimes\\delta_1+\\delta_1\\otimes\\delta_0\\)이다. 단일 텐서곱으로 표현 가능한가?",
    "why": "두 점을 분리하는 시험함수로 만든 평가 행렬은 반대각선에 1을 갖는 계수 2 행렬이다. 단일 텐서곱의 행렬 계수는 최대 1이다.",
    "choices": [
      "가능, 두 인자가 같다",
      "가능, 두 인자의 지지가 서로소이다",
      "불가능, 평가 행렬의 계수가 2이다",
      "불가능, 분포의 합은 분포가 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd06.hormander.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U=(\\partial_x-2\\partial_y)^3(\\delta_0\\otimes\\delta_0)\\)이다. 원점 근방에서 \\(x^2y+xy^2\\)와 같은 시험함수에 대한 값을 구하라. 답은 정수로 입력하라.",
    "why": "혼합항만 남아 \\(-[(-6)\\cdot2+12\\cdot2]=-12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "pd06.hormander.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분포 \\(U\\)의 지지가 \\(\\{0\\}\\times\\mathbb R\\)에 포함되면 반드시 \\(U=\\delta_0\\otimes T\\)인 분포 \\(T\\)가 존재한다.",
    "why": "반례는 \\(\\delta_0\\prime\\otimes\\delta_0\\)이다. 첫 변수에서 원점 값이 0이고 미분값이 1인 시험함수로 구별된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hormander-alpdo1",5,["pd06.hormander.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pd06.hormander.ch04.q01",
  "pd06.hormander.ch04.q02",
  "pd06.hormander.ch04.q03",
  "pd06.hormander.ch04.q04",
  "pd06.hormander.ch04.q05",
  "pd06.hormander.ch04.q06",
  "pd06.hormander.ch04.q07",
  "pd06.hormander.ch04.q08",
  "pd06.hormander.ch04.q09",
  "pd06.hormander.ch05.q01",
  "pd06.hormander.ch05.q02",
  "pd06.hormander.ch05.q03",
  "pd06.hormander.ch05.q04",
  "pd06.hormander.ch05.q05",
  "pd06.hormander.ch05.q06",
  "pd06.hormander.ch05.q07",
  "pd06.hormander.ch05.q08",
  "pd06.hormander.ch05.q09"
] });
