// Original bilingual chapter battles for freitag2.
'use strict';
MA.challenge.registerTopic("rs14.freitag.ch04",[
  {
    "id": "rs14.freitag.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 콤팩트 리만곡면 위의 정칙함수는 어떤 성질을 갖는가?",
    "why": "최대절댓값 원리에 의해 상수이다.",
    "choices": [
      "단사이다",
      "상수이다",
      "항상 영이다",
      "극점을 갖는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs14.freitag.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 \\(g=4\\)인 콤팩트 리만곡면의 표준인자 차수는?",
    "why": "\\(2g-2=6\\)이다.",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs14.freitag.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 리만곡면 위의 비상수 유리형 함수 \\(f\\)의 극점이 차수 2와 3인 두 점뿐이다. 일반적인 값의 원상 개수는?",
    "why": "사상의 차수는 극점 차수의 합인 5이다.",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs14.freitag.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 5인 연결 콤팩트 리만곡면의 오일러 특성을 구하여라. 답은 정수로 입력하라.",
    "why": "\\(2-2\\cdot5=-8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "rs14.freitag.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "음의 차수를 갖는 인자 \\(D\\)에 대해 \\(L(D)=0\\)이다.",
    "why": "비영 함수가 존재하면 유효인자 \\((f)+D\\)의 차수가 음수가 되어 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs14.freitag.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 곡면에서 차수 4인 인자 \\(D\\)가 주어졌다. \\(D\\)가 표준인자와 선형동치가 아니라면 \\(\\ell(D)\\)는?",
    "why": "\\(K-D\\)는 차수 0이며 비자명하므로 \\(\\ell(K-D)=0\\)이다. Riemann–Roch에 의해 \\(\\ell(D)=2\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs14.freitag.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 곡면에서 구면으로 가는 차수 2의 정칙사상이 있다. 다음 중 반드시 참인 것은?",
    "why": "Riemann–Hurwitz에 의해 총 분기량은 6이다. 차수 2에서는 각 분기점의 기여가 1이고 같은 섬유에 두 분기점이 있을 수 없다.",
    "choices": [
      "분기값은 4개이다",
      "분기지수 3인 점이 있다",
      "서로 다른 분기값이 6개이다",
      "비분기 피복이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs14.freitag.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 곡면의 연결 비분기 4겹 피복 \\(X\\)에서 정칙 1-형식 공간의 복소 차원을 구하여라. 답은 정수로 입력하라.",
    "why": "오일러 특성은 \\(-8\\)이므로 종수는 5이고 정칙 1-형식 공간의 차원도 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rs14.freitag.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 4인 곡면에서 비영 유리형 1-형식의 극점 차수 합이 7이다. 영점 차수의 합을 구하여라. 답은 정수로 입력하라.",
    "why": "표준인자의 차수는 6이므로 영점 차수 합에서 7을 빼면 6이다. 따라서 13이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  }
]);
MA.challenge.assignTopics("freitag2",4,["rs14.freitag.ch04"]);
MA.challenge.registerTopic("rs14.freitag.ch06",[
  {
    "id": "rs14.freitag.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "격자 \\(\\Lambda=\\mathbb Z+2i\\mathbb Z\\)에 속하는 수는?",
    "why": "실수부는 정수, 허수부는 짝수 정수여야 한다.",
    "choices": [
      "\\(i\\)",
      "\\(1/2+2i\\)",
      "\\(3-4i\\)",
      "\\(2+3i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs14.freitag.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "격자에 대한 Weierstrass 함수 \\(\\wp\\)의 대칭성은?",
    "why": "격자 합에서 \\(\\omega\\)를 \\(-\\omega\\)로 치환하면 짝함수임을 얻는다.",
    "choices": [
      "\\(\\wp(-z)=\\wp(z)\\)",
      "\\(\\wp(-z)=-\\wp(z)\\)",
      "\\(\\wp(-z)=1/\\wp(z)\\)",
      "\\(\\wp(-z)=\\wp(z)+1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs14.freitag.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 대칭 행렬 \\(\\Omega\\)가 정규화된 주기행렬의 Riemann 행렬 조건을 만족하려면 추가로 무엇이 필요한가?",
    "why": "허수부가 양의 정부호여야 한다.",
    "choices": [
      "실수부가 영이다",
      "행렬식이 1이다",
      "허수부가 음의 정부호이다",
      "허수부가 양의 정부호이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs14.freitag.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 차원 3인 아벨 다양체의 주기격자의 정수 계수를 갖는 자유 아벨군으로서의 계수를 구하여라.",
    "why": "실수 차원이 6이고 완전격자이므로 계수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rs14.freitag.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 \\(1\\)차원 복소 원환면 \\(E=\\mathbb C/\\Lambda\\)에서 \\(dz\\)는 \\(E\\) 위의 전역 유리형 함수의 미분으로 내려간다.",
    "why": "\\(0\\ne\\lambda\\in\\Lambda\\)가 정하는 고리에서 내려간 형식의 주기는 영이 아닌 \\(\\lambda\\)이다. 전역 유리형 함수의 미분은 극점을 피하는 고리에서 주기가 영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs14.freitag.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "타원곡선 \\(E=\\mathbb C/\\Lambda\\)에서 서로 다른 점 \\(P,Q\\)를 잡는다. 인자 \\(P-Q\\)가 주인자가 아닌 이유는?",
    "why": "Abel 조건은 차수 0뿐 아니라 주기격자 modulo에서 점의 차가 0일 것을 요구한다. 서로 다른 점이므로 불가능하다.",
    "choices": [
      "차수가 1이기 때문이다",
      "Abel 합이 격자 modulo에서 영이 아니기 때문이다",
      "모든 유리형 함수가 상수이기 때문이다",
      "타원곡선에는 인자가 없기 때문이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs14.freitag.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 \\(\\Lambda=\\mathbb Z+i\\mathbb Z\\)에서 \\(z\\mapsto az\\)가 토러스의 자기동형을 유도하는 경우는?",
    "why": "자기동형에는 \\(a\\Lambda=\\Lambda\\)가 필요하다. \\(i\\)는 격자를 보존하고 역원도 격자를 보존한다. 2와 \\(1+i\\)는 지수가 각각 4와 2이며, \\(1/2\\)는 격자를 보존하지 않는다.",
    "choices": [
      "\\(2\\)",
      "\\(1+i\\)",
      "\\(i\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs14.freitag.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 차원 2인 아벨 다양체에서 곱셈 사상 \\([3]\\)의 핵에 속하는 점의 개수를 구하여라. 답은 정수로 입력하라.",
    "why": "핵은 \\((\\frac13\\Lambda)/\\Lambda\\cong(\\mathbb Z/3\\mathbb Z)^4\\)이므로 81개이다.",
    "written": {
      "type": "integer",
      "expected": "81"
    }
  },
  {
    "id": "rs14.freitag.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "타원함수 \\(f\\)가 토러스에서 서로 다른 세 점에만 단순극점을 가지며 두 극점에서의 유수는 4와 7이다. 나머지 극점의 유수를 구하여라. 답은 정수로 입력하라.",
    "why": "기본 평행사변형의 마주 보는 변에서 적분이 상쇄되므로 유수의 합은 0이다. 따라서 \\(-11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-11"
    }
  }
]);
MA.challenge.assignTopics("freitag2",6,["rs14.freitag.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs14.freitag.ch04.q01",
  "rs14.freitag.ch04.q02",
  "rs14.freitag.ch04.q03",
  "rs14.freitag.ch04.q04",
  "rs14.freitag.ch04.q05",
  "rs14.freitag.ch04.q06",
  "rs14.freitag.ch04.q07",
  "rs14.freitag.ch04.q08",
  "rs14.freitag.ch04.q09",
  "rs14.freitag.ch06.q01",
  "rs14.freitag.ch06.q02",
  "rs14.freitag.ch06.q03",
  "rs14.freitag.ch06.q04",
  "rs14.freitag.ch06.q05",
  "rs14.freitag.ch06.q06",
  "rs14.freitag.ch06.q07",
  "rs14.freitag.ch06.q08",
  "rs14.freitag.ch06.q09"
] });
