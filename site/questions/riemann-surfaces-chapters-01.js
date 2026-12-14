// Original bilingual chapter battles for miranda.
'use strict';
MA.challenge.registerTopic("rs01.miranda.ch05",[
  {
    "id": "rs01.miranda.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 콤팩트 리만 곡면에서 차수 4인 인자 \\(D\\)와 차수 -2인 인자 \\(E\\)에 대해 \\(\\deg(2D-E)\\)는?",
    "why": "차수의 가법성으로 \\(8-(-2)=10\\)이다.",
    "choices": [
      "6",
      "8",
      "10",
      "12"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs01.miranda.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만 구면에서 \\(f(z)=(z-1)^4/(z+2)\\)의 무한대에서의 위수는? 답은 정수로 입력하라.",
    "why": "국소좌표 \\(w=1/z\\)에서 선도항은 \\(w^{-3}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "rs01.miranda.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 1인 연결 콤팩트 리만 곡면에서 서로 다른 점 \\(P,Q\\)에 대해 차수 0인 인자 \\(2P-2Q\\)는 언제 유효 인자인가?",
    "why": "유효 인자는 모든 계수가 비음수여야 하지만 \\(Q\\)의 계수는 -2이다.",
    "choices": [
      "항상",
      "두 점이 선형 동치일 때",
      "주인자일 때",
      "결코 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs01.miranda.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 3인 연결 콤팩트 리만 곡면의 비상수 유리형 함수가 극점 두 개에서 각각 위수 2, 5의 극을 갖고 다른 극점은 없다. 영점의 중복도 합은? 답은 정수로 입력하라.",
    "why": "주인자의 차수는 0이므로 영점의 중복도 합은 \\(2+5=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs01.miranda.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 2인 연결 콤팩트 리만 곡면에서 같은 인자를 갖는 두 영이 아닌 유리형 함수의 비는 영이 아닌 상수이다.",
    "why": "비는 영점과 극점이 없어 전역 정칙이며 콤팩트성과 연결성으로 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs01.miranda.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 연결 콤팩트 리만 곡면에서 서로 다른 점 \\(P,Q\\)에 대해 차수 0인 인자 \\(P-Q\\)가 주인자라고 가정하자. 어떤 결론이 모순을 주는가?",
    "why": "그 함수를 구면으로 가는 사상으로 보면 극의 총 위수가 1이므로 차수 1이다. 따라서 쌍정칙이며 종수가 0이어야 한다.",
    "choices": [
      "차수 2의 분기 덮개가 존재한다",
      "구면으로의 차수 1 사상이 존재한다",
      "상수 함수만 존재한다",
      "정칙 1-형식이 정확히 하나 존재한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs01.miranda.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "리만 구면에서 \\((f)=2[0]+[1]-3[\\infty]\\)이고 \\(f(2)=8\\)이다. 유리형 함수 \\(g\\)가 \\((g)=(f)+[\\infty]-[1]\\), \\(g(-1)=3\\)을 만족할 때 \\(g/f\\)는?",
    "why": "비의 인자는 \\((g/f)=[\\infty]-[1]\\)이므로 \\(g/f=c/(z-1)\\)이다. 주어진 인자와 값으로 \\(f(z)=2z^2(z-1)\\), 따라서 \\(f(-1)=-4\\)이다. \\(g(-1)/f(-1)=-3/4\\)를 대입하면 \\(c=3/2\\)이다.",
    "choices": [
      "\\(\\frac{3}{2(z-1)}\\)",
      "\\(\\frac{-3}{2(z-1)}\\)",
      "\\(\\frac{3(z-1)}{2}\\)",
      "\\(\\frac{3}{z+1}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs01.miranda.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 0인 연결 콤팩트 리만 곡면에서 차수 3인 인자 \\(D=5P-2Q\\) (\\(P\\ne Q\\))를 생각하자. \\(L(D)\\)의 복소 차원은? 답은 정수로 입력하라.",
    "why": "좌표를 \\(P=\\infty,Q=0\\)으로 잡으면 차수 5 이하이며 0에서 적어도 2차로 소멸하는 다항식 공간이다. 기저는 \\(z^2,z^3,z^4,z^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "rs01.miranda.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 1인 연결 콤팩트 리만 곡면에서 차수 0인 인자 \\(D\\)가 주인자가 아니다. \\(L(D)\\)에 대한 옳은 설명은?",
    "why": "영이 아닌 원소 \\(f\\)가 있다면 \\(D+(f)\\)는 차수 0의 유효 인자이므로 0이다. 이는 주인자가 아니라는 가정에 모순이다.",
    "choices": [
      "차원 1",
      "차원 2",
      "차원 0",
      "무한 차원"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("miranda",5,["rs01.miranda.ch05"]);
MA.challenge.registerTopic("rs01.miranda.ch07",[
  {
    "id": "rs01.miranda.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 4인 연결 콤팩트 리만 곡면에서 표준 인자 \\(K\\)의 차수는?",
    "why": "\\(\\deg K=2g-2=6\\)이다.",
    "choices": [
      "4",
      "6",
      "8",
      "10"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs01.miranda.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 3인 연결 콤팩트 리만 곡면에서 차수 9인 인자 \\(D\\)에 대해 \\(\\ell(D)\\)는? 답은 정수로 입력하라.",
    "why": "\\(K-D\\)의 차수는 -5이므로 \\(\\ell(K-D)=0\\)이다. Riemann–Roch로 \\(9+1-3=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs01.miranda.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 5인 연결 콤팩트 리만 곡면에서 다음 차수 중 모든 인자가 비특수임을 보장하는 것은?",
    "why": "차수가 8보다 크면 \\(K-D\\)의 차수가 음수이다. 나머지 차수에서는 \\(D=K-E\\)인 유효 인자 \\(E\\)를 택해 특수 인자를 얻는다.",
    "choices": [
      "5",
      "7",
      "8",
      "9"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs01.miranda.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 6인 연결 콤팩트 리만 곡면에서 차수 4인 인자 \\(D\\)가 \\(\\ell(D)=2\\)를 만족한다. \\(\\ell(K-D)\\)는? 답은 정수로 입력하라.",
    "why": "Riemann–Roch에서 \\(2-\\ell(K-D)=4+1-6=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs01.miranda.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 콤팩트 리만 곡면에서 인자 \\(D\\)가 비특수이고 \\(E\\)가 유효 인자라면 \\(D+E\\)도 비특수이다.",
    "why": "유효성으로 \\(L(K-D-E)\\subseteq L(K-D)\\)이다. 오른쪽 공간이 0이므로 왼쪽도 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs01.miranda.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 4인 연결 콤팩트 리만 곡면에서 차수 6인 인자 \\(D\\)가 \\(\\ell(D)=4\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "Riemann–Roch로 \\(\\ell(K-D)=1\\)이다. 차수 0인 인자가 영이 아닌 단면을 가지면 주인자이므로 \\(D\\sim K\\)이다.",
    "choices": [
      "\\(D\\sim K\\)",
      "\\(D\\)는 비특수이다",
      "\\(D\\)는 주인자이다",
      "\\(\\ell(K-D)=2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs01.miranda.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 연결 콤팩트 리만 곡면에서 차수 4인 인자 \\(D\\)와 서로 다른 점 \\(P,Q\\)를 택한다. \\(\\ell(D)-\\ell(D-P-Q)=1\\)일 필요충분조건은?",
    "why": "\\(\\ell(D)=3\\)이고 Riemann–Roch로 \\(\\ell(D-P-Q)=1+\\ell(K-D+P+Q)\\)이다. 마지막 항의 인자는 차수 0이므로 그 항은 해당 인자가 주인자일 때에만 1이다.",
    "choices": [
      "\\(D\\sim K+P+Q\\)",
      "\\(\\ell(K-D)>0\\)",
      "\\(D-P-Q\\)가 비특수이다",
      "\\(P+Q\\sim 0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs01.miranda.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 5인 연결 콤팩트 리만 곡면에서 점 \\(P\\)를 택하고 차수 9인 인자 \\(D=K+P\\)를 잡는다. 완전 선형계 \\(|D|\\)의 고정 부분을 제거한 이동 부분의 차수는? 답은 정수로 입력하라.",
    "why": "Riemann–Roch로 \\(\\ell(K+P)=\\ell(K)=5\\)이므로 모든 유효 대표는 \\(P\\)를 포함한다. 임의의 점 \\(R\\)에서 단 하나의 단순극만 갖는 함수는 양의 종수에서 불가능하다. 따라서 \\(\\ell(R)=1\\)이고 Riemann–Roch로 \\(\\ell(K-R)=4\\)이다. 표준 선형계에는 기저점이 없으므로 고정 인자는 정확히 \\(P\\)이고 이동 부분의 차수는 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "rs01.miranda.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 연결 콤팩트 리만 곡면에서 차수 2인 유효 인자 \\(D\\)가 \\(\\ell(D)=2\\)를 만족한다. 어떤 결론이 옳은가?",
    "why": "비상수 함수의 극 인자는 \\(D\\) 이하이다. 차수 1 사상은 양의 종수에서 불가능하므로 함수의 차수는 2이다. 또한 Riemann–Roch로 \\(\\ell(K-D)=2\\)이다.",
    "choices": [
      "곡면은 구면이다",
      "곡면은 초타원적이며 \\(D\\)는 특수이다",
      "\\(D\\)는 비특수이다",
      "모든 비상수 유리형 함수의 차수는 2이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("miranda",7,["rs01.miranda.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs01.miranda.ch05.q01",
  "rs01.miranda.ch05.q02",
  "rs01.miranda.ch05.q03",
  "rs01.miranda.ch05.q04",
  "rs01.miranda.ch05.q05",
  "rs01.miranda.ch05.q06",
  "rs01.miranda.ch05.q07",
  "rs01.miranda.ch05.q08",
  "rs01.miranda.ch05.q09",
  "rs01.miranda.ch07.q01",
  "rs01.miranda.ch07.q02",
  "rs01.miranda.ch07.q03",
  "rs01.miranda.ch07.q04",
  "rs01.miranda.ch07.q05",
  "rs01.miranda.ch07.q06",
  "rs01.miranda.ch07.q07",
  "rs01.miranda.ch07.q08",
  "rs01.miranda.ch07.q09"
] });
