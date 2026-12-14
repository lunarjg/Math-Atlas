// Original bilingual chapter battles for forster.
'use strict';
MA.challenge.registerTopic("rs04.forster.ch18",[
  {
    "id": "rs04.forster.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 리만 곡면에서 유리형 미분형식의 잔류값 합은?",
    "why": "전역 잔류값 정리에 의해 0이다.",
    "choices": [
      "0",
      "1",
      "종수",
      "극점 수"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs04.forster.ch18.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만 구면에서 원점의 주부가 \\(2/z\\)이고 다른 유한 극점이 없으며 무한대에서 정칙인 함수 중 하나는?",
    "why": "\\(2/z+3\\)은 조건을 만족한다.",
    "choices": [
      "\\(2z\\)",
      "\\(1/z\\)",
      "\\(2/z+3\\)",
      "\\(2/z+z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs04.forster.ch18.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 콤팩트 리만 곡면에서, 각 점의 주부가 서로 같은 두 유리형 함수의 차이로 나타나는 함수 전체의 복소 차원은? 답은 정수로 입력하라.",
    "why": "이러한 차이는 전역 정칙이므로 상수이다. 모든 상수는 같은 주부를 가진 두 상수 함수의 차이로 나타난다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "rs04.forster.ch18.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "한 점의 국소좌표 \\(z\\)에서 미분형식의 주부가 \\((4z^{-3}-7z^{-1})dz\\)이다. 잔류값은? 답은 정수로 입력하라.",
    "why": "\\(z^{-1}dz\\)의 계수이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "rs04.forster.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 1인 콤팩트 리만 곡면에서 한 점에만 정확히 1차 극을 갖는 유리형 함수는?",
    "why": "그러한 함수는 차수 1의 구면 사상을 주므로 존재하지 않는다.",
    "choices": [
      "항상 존재",
      "존재하지 않음",
      "두 개만 존재",
      "모든 0이 아닌 상수 함수가 조건을 만족함"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs04.forster.ch18.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 콤팩트 곡면에서 유효 약수 \\(D\\)의 차수가 5이다. \\(D\\)가 허용하는 함수 주부의 실현 가능 부분공간의 복소 차원은?",
    "why": "Riemann–Roch로 \\(l(D)=4\\)이고 주부 사상의 핵은 상수이므로 3이다.",
    "choices": [
      "2",
      "4",
      "5",
      "3"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs04.forster.ch18.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 연결 콤팩트 리만 곡면에서 서로 다른 네 점에만 각각 2차 이하의 극을 허용한다. 유리형 미분형식으로 실현할 수 있는 주부 공간의 복소 차원은? 답은 정수로 입력하라.",
    "why": "주부 계수 8개에 잔류값 합이 0이라는 필요충분조건 하나가 있다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs04.forster.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 1인 연결 콤팩트 리만 곡면에서 서로 다른 점 \\(p,q\\)에 중심을 둔 좌표 \\(u,v\\)에 대해 정칙 미분형식 \\(\\omega\\)가 각각 \\((2+O(u))\\,du\\), \\((3+O(v))\\,dv\\)이다. 다른 극 없이 함수 주부 \\(3/u\\)와 \\(b/v\\)를 실현하려면 \\(b\\)는?",
    "why": "주부와 정칙 미분형식의 잔류값 짝짓기는 \\(6+3b=0\\)이어야 하며 종수 1에서는 충분하다.",
    "choices": [
      "2",
      "-3",
      "-2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs04.forster.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 양수인 콤팩트 리만 곡면에서도 모든 함수 주부 지정은 그 주부 자체의 \\(z^{-1}\\) 계수 합이 0이면 실현된다.",
    "why": "종수 1에서 서로 다른 두 점에 중심을 둔 국소좌표 \\(u,v\\)를 택해 비영 정칙 미분형식을 각각 \\(du,dv\\)로 쓰자. \\(z=u,\\ w=2v\\)로 놓으면 주부 \\(1/z\\)와 \\(-1/w\\)의 계수 합은 0이지만 이 미분형식과 곱한 뒤의 잔류값 합은 \\(1-1/2\\ne 0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("forster",18,["rs04.forster.ch18"]);
MA.challenge.registerTopic("rs04.forster.ch26",[
  {
    "id": "rs04.forster.ch26.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 열린 리만 곡면에서 닫힌 이산 집합에 유한 주부를 지정할 때 Mittag–Leffler 정리가 보장하는 것은?",
    "why": "지정 주부를 가지며 다른 극이 없는 유리형 함수가 존재한다.",
    "choices": [
      "유리형 함수의 존재",
      "유일성",
      "유계성",
      "다항식의 존재"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs04.forster.ch26.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소평면에서 모든 양의 정수를 단순 영점으로, 다른 영점 없이 갖는 전해석 함수의 존재를 직접 보장하는 정리는?",
    "why": "Weierstrass 영점 지정 정리이다.",
    "choices": [
      "Liouville 정리",
      "잔류값 정리",
      "Weierstrass 정리",
      "최대절댓값 원리"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs04.forster.ch26.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=\\cos z-1\\)의 원점에서의 영점 차수는? 답은 정수로 입력하라.",
    "why": "Taylor 전개는 \\(\\cos z-1=-z^2/2+O(z^4)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs04.forster.ch26.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=1/(e^z-1)\\)의 원점 Laurent 전개에서 \\(z^{-1}\\)의 계수는? 답은 정수로 입력하라.",
    "why": "\\(e^z-1=z+O(z^2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "rs04.forster.ch26.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소평면에서 \\(1/n\\) (\\(n\\)은 양의 정수) 모두에 극을 갖는 유리형 함수가 존재하지 않는 이유는?",
    "why": "극점이 정의역 내부의 0에 집적한다.",
    "choices": [
      "극점이 무한히 많아서",
      "극점이 정의역 내부에 집적해서",
      "잔류값이 반드시 양수여서",
      "평면이 콤팩트해서"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs04.forster.ch26.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 열린 리만 곡면에서 같은 영점 약수를 갖는 두 영이 아닌 정칙 함수 \\(f,g\\)에 대해 항상 성립하는 것은?",
    "why": "같은 차수의 국소 영점 인자가 분자와 분모에서 상쇄된다. 남는 두 비소멸 정칙 인자의 비는 영점 없는 정칙 함수이다.",
    "choices": [
      "\\(f=g\\)",
      "\\(f/g\\)는 상수",
      "모든 공통 영점은 연장된 \\(f/g\\)의 단순 영점이다.",
      "\\(f/g\\)는 영점 없는 정칙 함수로 연장됨"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs04.forster.ch26.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^*\\)에서 유리형 함수 \\(f\\)의 주부가 \\(z=1\\)에서 \\(3/(z-1)^2\\)이고 다른 극은 없다. \\(g\\)는 1에서 정확히 5차 영점을 갖는 정칙 함수이다. \\(fg\\)의 1에서의 영점 차수는? 답은 정수로 입력하라.",
    "why": "유리형 함수의 한 점에서의 위수는 곱에서 더해지므로 \\(-2+5=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs04.forster.ch26.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^*\\)에서 모든 양의 정수 \\(n\\)에 대해 \\(1/n\\)에서 단순 극을 갖고 다른 극이 없는 함수와, 같은 점들에서 정확히 2차 영점을 갖고 다른 영점이 없는 정칙 함수에 관한 옳은 설명은?",
    "why": "집적점 0은 정의역 밖이다. 두 지정은 각각 Mittag–Leffler와 Weierstrass로 가능하며 곱은 정칙이다.",
    "choices": [
      "둘 다 존재하며 곱은 정칙",
      "극 지정만 가능",
      "영점 지정만 가능",
      "둘 다 불가능"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs04.forster.ch26.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 리만 곡면에서 모든 영점 없는 정칙 함수는 전역 정칙 함수의 지수함수이다.",
    "why": "\\(\\mathbb C^*\\)의 함수 \\(z\\)는 영점이 없지만 단위원에서 \\(dz/z\\)의 적분이 \\(2\\pi i\\)이므로 정칙 로그가 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("forster",26,["rs04.forster.ch26"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs04.forster.ch18.q01",
  "rs04.forster.ch18.q02",
  "rs04.forster.ch18.q03",
  "rs04.forster.ch18.q04",
  "rs04.forster.ch18.q05",
  "rs04.forster.ch18.q06",
  "rs04.forster.ch18.q07",
  "rs04.forster.ch18.q08",
  "rs04.forster.ch18.q09",
  "rs04.forster.ch26.q01",
  "rs04.forster.ch26.q02",
  "rs04.forster.ch26.q03",
  "rs04.forster.ch26.q04",
  "rs04.forster.ch26.q05",
  "rs04.forster.ch26.q06",
  "rs04.forster.ch26.q07",
  "rs04.forster.ch26.q08",
  "rs04.forster.ch26.q09"
] });
