// Original bilingual chapter battles for stein-h.
'use strict';
MA.challenge.registerTopic("fo04.steinh.ch08",[
  {
    "id": "fo04.steinh.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\phi(x)=x^2-6x\\)의 정상점은?",
    "why": "\\(\\phi\\prime(x)=2x-6=0\\)에서 3이다.",
    "choices": [
      "0",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo04.steinh.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a\\in C_c^\\infty((1,2))\\)일 때 \\(I(\\lambda)=\\int e^{i\\lambda x^2}a(x)dx\\)의 감쇠에 대한 가장 강한 일반적 결론은?",
    "why": "지지에서 위상 도함수가 0이 아니므로 부분적분을 임의 횟수 반복할 수 있다.",
    "choices": [
      "\\(O(1)\\)",
      "\\(O(\\lambda^{-1/2})\\)",
      "\\(O(\\lambda^{-1})\\)",
      "모든 양의 정수 \\(N\\)에 대해 \\(O(\\lambda^{-N})\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo04.steinh.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\phi(x)=x^7+x^9\\)에서 원점의 최초 비영 도함수 차수를 구하라. 답은 정수로 입력하라.",
    "why": "최저 비영 단항식의 차수가 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fo04.steinh.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\phi(x)=2x^3-x\\)에 대해 \\(\\phi^{(3)}(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(2\\cdot3!=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "fo04.steinh.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 매끄러운 위상의 정상점에서 이계 도함수가 반드시 0인 것은 아니다.",
    "why": "\\(\\phi(x)=x^2\\)의 원점에서 일계 도함수는 0이고 이계 도함수는 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo04.steinh.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\phi\\in C^4([0,1])\\)가 실수값이고 \\(|\\phi^{(4)}|\\ge1\\)이며 \\(a\\in C^1([0,1])\\)이다. van der Corput의 4차 추정으로 보장되는 감쇠 지수는?",
    "why": "진폭의 상한과 도함수의 적분으로 상수를 제어하며 감쇠는 \\(\\lambda^{-1/4}\\)이다.",
    "choices": [
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(1\\)",
      "\\(4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo04.steinh.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a\\in C_c^\\infty(\\mathbb R)\\), \\(a(0)=1\\)일 때 \\(\\int e^{i\\lambda x^2/2}a(x)dx\\)의 선도항은? \\(\\lambda\\to+\\infty\\).",
    "why": "정상위상 공식에서 헤시안은 1이고 부호는 양수이다.",
    "choices": [
      "\\(e^{i\\pi/4}\\sqrt{2\\pi/\\lambda}\\)",
      "\\(e^{-i\\pi/4}\\sqrt{2\\pi/\\lambda}\\)",
      "\\(2\\pi/\\lambda\\)",
      "\\(\\sqrt{\\pi/\\lambda}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo04.steinh.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\phi(x)=x^3\\)이고 \\(a\\in C_c^\\infty((-1,1))\\)는 \\(0\\) 근방에서 \\(1\\)이다. \\(\\lambda\\ge1\\)에 대해 \\(|x|<\\delta\\)와 그 바깥을 나누고, 바깥에서는 한 번만 부분적분한다. 이 두 상계의 크기를 맞추려면 \\(\\delta\\)를 어떻게 택하는가?",
    "why": "안쪽의 상계는 \\(O(\\delta)\\)이다. 바깥에서는 경계항과 \\((a/\\phi\\prime)\\prime\\)의 적분으로 \\(O(\\lambda^{-1}\\delta^{-2})\\)를 얻는다. 두 크기를 맞추면 \\(\\delta=\\lambda^{-1/3}\\)이다.",
    "choices": [
      "\\(\\lambda^{-1/2}\\)",
      "\\(\\lambda^{-1/4}\\)",
      "\\(\\lambda^{-1/3}\\)",
      "\\(\\lambda^{-1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo04.steinh.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a\\in C_c^\\infty(\\mathbb R^3)\\), \\(a(0)=1\\), \\(\\phi=x_1^2+x_2^2-x_3^2\\)이다. 정상위상 선도항의 위상 인자가 \\(e^{i\\pi s/4}\\)일 때 헤시안의 부호수 \\(s\\)는? 답은 정수로 입력하라.",
    "why": "양의 고윳값 두 개와 음의 고윳값 한 개이므로 \\(s=2-1=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("stein-h",8,["fo04.steinh.ch08"]);
MA.challenge.registerTopic("fo04.steinh.ch09",[
  {
    "id": "fo04.steinh.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Phi(x,y)=xy^2+x^2y\\)의 혼합 도함수 \\(\\partial_x\\partial_y\\Phi\\)는?",
    "why": "두 변수로 각각 미분하면 \\(2y+2x\\)이다.",
    "choices": [
      "\\(xy\\)",
      "\\(2y+2x\\)",
      "\\(2xy\\)",
      "\\(x^2+y^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo04.steinh.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Phi(x,y)=x_1y_1+2x_1y_2+3x_2y_1+7x_2y_2\\)의 혼합 헤시안 행렬식을 구하라. 답은 정수로 입력하라.",
    "why": "행렬식은 \\(7-6=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fo04.steinh.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T_\\lambda f(x)=\\int e^{i\\lambda xy}f(y)dy\\)를 실직선에서 정의한다. \\(\\widehat f(\\xi)=\\int e^{-iy\\xi}f(y)dy\\), \\(\\lambda>0\\)일 때 정확한 \\(L^2\\) 연산자 노름은?",
    "why": "\\(T_\\lambda f(x)=\\widehat f(-\\lambda x)\\)이므로 Plancherel과 변수변환을 적용한다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\pi/\\lambda\\)",
      "\\(\\sqrt{2\\pi/\\lambda}\\)",
      "\\(\\lambda^{-1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo04.steinh.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x,y\\in\\mathbb R^4\\)이고 \\(\\Phi=x_1y_2+x_3y_4\\)이다. 혼합 헤시안의 계수(rank)는? 답은 정수로 입력하라.",
    "why": "서로 다른 행과 열에 두 개의 독립적인 비영 성분이 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fo04.steinh.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위상 \\(\\Phi(x,y)=u(x)+v(y)\\)의 혼합 헤시안은 항상 영행렬이다. 여기서 두 함수는 매끄럽다.",
    "why": "각 항은 한 변수군에만 의존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo04.steinh.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x,y\\in\\mathbb R^3\\), 실수 매끄러운 위상과 매끄러운 콤팩트 지지 진폭을 갖는 진동적분 연산자에서 혼합 헤시안이 진폭의 지지 근방에서 가역이다. 표준 비퇴화 \\(L^2\\) 추정의 감쇠율은?",
    "why": "혼합 헤시안 비퇴화 정리의 지수는 차원의 절반인 \\(3/2\\)이다.",
    "choices": [
      "\\(\\lambda^{-1/3}\\)",
      "\\(\\lambda^{-1}\\)",
      "\\(\\lambda^{-3}\\)",
      "\\(\\lambda^{-3/2}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo04.steinh.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T_\\lambda f(x)=a(x)\\int e^{i\\lambda(x^2+y^2)}b(y)f(y)dy\\)이고 \\(a,b\\)는 비영 매끄러운 콤팩트 지지 함수이다. 정확한 \\(L^2\\) 노름은?",
    "why": "계수 1 연산자이며 Cauchy–Schwarz의 등호는 \\(f\\)를 적분 커널의 켤레에 비례하게 택하면 달성된다.",
    "choices": [
      "\\(0\\)",
      "\\(\\|a\\|_2\\|b\\|_2\\)",
      "\\(\\lambda^{-1/2}\\|a\\|_2\\|b\\|_2\\)",
      "\\(\\lambda^{-1}\\|a\\|_2\\|b\\|_2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo04.steinh.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 위에서 \\(T_\\lambda\\)의 커널은 \\(e^{i\\lambda x^2y}a(x,y)\\)이며, 진폭은 매끄럽고 콤팩트 지지를 갖는다. \\(T_\\lambda T_\\lambda^*\\)의 \\((x,z)\\) 커널을 \\(y\\)에 대해 반복 부분적분하여 얻는 균일 상계는?",
    "why": "합성 위상은 \\((x^2-z^2)y\\)이므로 미분값은 \\(x^2-z^2\\)이다. 값이 작을 때는 절댓값 적분 상계를 쓰며, 클 때는 부분적분하므로 \\(x=z\\)와 \\(x=-z\\)를 모두 반영한다.",
    "choices": [
      "\\(C_N(1+\\lambda|x-z|)^{-N}\\)",
      "\\(C_N(1+\\lambda|x^2-z^2|)^{-N}\\)",
      "\\(C_N(1+\\lambda(x^2+z^2))^{-N}\\)",
      "\\(C_N(1+\\lambda|x+z|)^{-N}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo04.steinh.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x,y\\in\\mathbb R^2\\), \\(\\Phi=x_1y_1+x_2y_2+x_1x_2y_1\\)이다. 혼합 헤시안의 행렬식이 5가 되는 \\(x_2\\)의 값을 구하라. 답은 정수로 입력하라.",
    "why": "혼합 헤시안의 행은 \\((1+x_2,0)\\), \\((x_1,1)\\)이므로 \\(1+x_2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("stein-h",9,["fo04.steinh.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fo04.steinh.ch08.q01",
  "fo04.steinh.ch08.q02",
  "fo04.steinh.ch08.q03",
  "fo04.steinh.ch08.q04",
  "fo04.steinh.ch08.q05",
  "fo04.steinh.ch08.q06",
  "fo04.steinh.ch08.q07",
  "fo04.steinh.ch08.q08",
  "fo04.steinh.ch08.q09",
  "fo04.steinh.ch09.q01",
  "fo04.steinh.ch09.q02",
  "fo04.steinh.ch09.q03",
  "fo04.steinh.ch09.q04",
  "fo04.steinh.ch09.q05",
  "fo04.steinh.ch09.q06",
  "fo04.steinh.ch09.q07",
  "fo04.steinh.ch09.q08",
  "fo04.steinh.ch09.q09"
] });
