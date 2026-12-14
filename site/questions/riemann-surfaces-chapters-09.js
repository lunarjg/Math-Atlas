// Original bilingual chapter battles for forster.
'use strict';
MA.challenge.registerTopic("rs09.forster.ch22",[
  {
    "id": "rs09.forster.ch22.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원점을 포함한 단위원판 전체에서 조화인 함수는?",
    "why": "\\(xy\\)의 라플라시안은 \\(0\\)이다. 두 제곱항 다항식의 라플라시안은 \\(0\\)이 아니며, \\(\\log|z|\\)는 원점에서 실수값을 갖지 않는다.",
    "choices": [
      "\\(x^2+y^2\\)",
      "\\(x^2+2y^2\\)",
      "\\(xy\\)",
      "\\(\\log|z|\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs09.forster.ch22.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계값이 \\(\\cos(2\\theta)\\)인 단위원판의 연속 디리클레 해는?",
    "why": "\\(\\operatorname{Re}(z^2)\\)는 조화이고 경계값이 일치한다. 유일성은 최대 원리에서 따른다.",
    "choices": [
      "\\(x^2+y^2\\)",
      "\\(x^2-y^2\\)",
      "\\(2xy\\)",
      "\\(x-y\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs09.forster.ch22.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판의 경계값이 \\(4-6\\sin\\theta\\)일 때 중심에서 해의 값은? 답은 정수로 입력하라.",
    "why": "평균값 성질에서 사인 항의 평균은 0이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "rs09.forster.ch22.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 콤팩트 경계 없는 리만 곡면 위의 실수값 조화함수에 대해 항상 옳은 것은?",
    "why": "콤팩트성으로 최대값을 달성하고 강한 최대 원리에 의해 상수이다.",
    "choices": [
      "항상 양수이다",
      "항상 0이다",
      "항상 비상수이다",
      "항상 상수이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs09.forster.ch22.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 경계 있는 리만 곡면에서 경계가 비어 있지 않다면, 같은 연속 경계값을 갖는 두 연속 조화 확장은 일치한다.",
    "why": "차의 경계값이 0이므로 최대·최소 원리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs09.forster.ch22.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\phi(z)=(z-1/2)/(1-z/2)\\)이고 단위원의 경계값이 \\(g(\\zeta)=\\operatorname{Im}(\\phi(\\zeta))\\)이다. 원판에서 연속 조화해가 \\(0\\)인 점들은 어디인가?",
    "why": "\\(\\operatorname{Im}\\phi\\)는 조화이고 경계값이 일치하므로 유일한 해이다. 계산하면 \\(\\operatorname{Im}\\phi(x+iy)=3y/(4|1-z/2|^2)\\)이므로 실수 지름 위에서만 영이 된다.",
    "choices": [
      "실수축 위의 지름",
      "허수축 위의 지름",
      "한 점 \\(1/2\\)",
      "원판 안에는 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs09.forster.ch22.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수축의 구간 \\([-1,1]\\)의 지시함수를 상반평면으로 푸아송 확장한 함수를 \\(u\\)라 하자. \\(18u(i)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(i\\)에서의 푸아송 핵은 \\(1/(\\pi(1+t^2))\\)이다. \\([-1,1]\\)에서 적분하면 \\((\\arctan(1)-\\arctan(-1))/\\pi=1/2\\)이므로 답은 \\(9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "rs09.forster.ch22.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 원판 \\(0<|z|<1\\)에서 바깥 경계까지 연속이고 경계값이 \\(0\\)인 조화함수를 생각한다. 어느 추가 조건이 유일성을 보장하는가?",
    "why": "원점 근방에서 유계이면 제거 가능 특이점 정리에 의해 조화 확장이 존재한다. 다른 조건은 각각 \\(\\log|z|\\) 또는 그 음수도 허용한다.",
    "choices": [
      "회전 불변이다",
      "0 이하이다",
      "원점 근방에서 유계이다",
      "0 이상이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs09.forster.ch22.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 조화이고 닫힌 원판까지 연속인 음이 아닌 함수 \\(u\\)가 \\(u(0)=4\\)를 만족한다. 모든 그런 \\(u\\)에 대해 \\(u(1/2)\\le B\\)가 되게 하는 최소 정수 \\(B\\)는?",
    "why": "음이 아닌 경계값의 평균은 \\(4\\)이다. \\(1/2\\)에서의 푸아송 핵의 최댓값은 \\((1+1/2)/(1-1/2)=3\\)이므로 \\(u(1/2)\\le12\\)이다. 임의의 \\(\\varepsilon>0\\)에 대해 핵이 \\(3-\\varepsilon\\)보다 큰 \\(1\\) 근방의 작은 호에 지지되고 평균이 \\(4\\)인 음이 아닌 연속 경계값을 고를 수 있다. 이 해의 값은 \\(12-4\\varepsilon\\)보다 크므로 상계는 최적이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("forster",22,["rs09.forster.ch22"]);
MA.challenge.registerTopic("rs09.forster.ch23",[
  {
    "id": "rs09.forster.ch23.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "제2가산 공간의 정의는?",
    "why": "위상의 가산 기저가 존재하는 것이다.",
    "choices": [
      "점이 가산개이다",
      "가산 기저가 존재한다",
      "모든 열린집합이 유한하다",
      "모든 점이 고립점이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs09.forster.ch23.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제2가산 공간의 임의의 부분공간에 대해 항상 성립하는 것은?",
    "why": "원래 가산 기저의 원소를 부분공간과 교차하면 가산 기저를 얻는다.",
    "choices": [
      "제2가산이다",
      "콤팩트하다",
      "연결이다",
      "이산이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs09.forster.ch23.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "7개의 점으로 이루어진 이산 공간의 기저가 가질 수 있는 최소 원소 수는? 답은 정수로 입력하라.",
    "why": "각 한원소 집합은 반드시 기저에 포함되며 이들만으로 충분하다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs09.forster.ch23.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제2가산 공간에서 서로소인 비어 있지 않은 열린집합들의 족은 어떤 크기를 가질 수 있는가?",
    "why": "각 열린집합에 포함된 첫 번째 기저 원소를 배정하면 가산 집합으로 단사이다.",
    "choices": [
      "항상 유한",
      "항상 무한",
      "비가산일 수 있다",
      "최대 가산"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs09.forster.ch23.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X\\)가 서로소인 원판 3개의 위상적 합이라 하자. \\(X\\)의 각 연결성분에서 상수인 실수값 함수들의 벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "각 성분에서 독립적으로 상수 하나를 선택한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs09.forster.ch23.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 제2가산 리만 곡면 사이의 비상수 정칙 사상 \\(f:X\\to Y\\)에 대해, 각 \\(y\\in Y\\) 위의 섬유 \\(f^{-1}(y)\\)에 관한 옳은 설명은?",
    "why": "국소 좌표와 항등정리에 의해 각 섬유는 이산 부분공간이다. 가산 기저에서 각 섬유점에 대해 그 점에서만 섬유와 만나는 기저 근방을 택하면 서로 다른 점에 서로 다른 기저 근방이 대응하므로 섬유는 가산 이하이다. 예를 들어 \\(\\exp:\\mathbb C\\to\\mathbb C\\)에서 \\(1\\) 위의 섬유는 무한이고 \\(0\\) 위의 섬유는 비어 있다.",
    "choices": [
      "섬유는 항상 유한하다.",
      "섬유는 가산 이하이며 무한일 수 있다.",
      "섬유는 반드시 비어 있지 않다.",
      "섬유가 무한이면 반드시 비가산이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "rs09.forster.ch23.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "제2가산 공간의 Hausdorff 몫공간은 항상 제2가산이다.",
    "why": "\\(\\mathbb R\\)에서 모든 정수를 한 점 \\(p\\)로 합친 몫을 보자. 정수가 아닌 점과 \\(\\mathbb Z\\)는 서로소인 포화 열린집합으로 분리되므로 이 몫은 Hausdorff이다. \\(p\\)의 가산 근방 기저가 \\((U_n)\\)라면, 각 \\(U_n\\)의 원상에서 정수가 아닌 점 \\(x_n\\)을 \\(|x_n-n|<1/4\\)가 되도록 고를 수 있다. \\(\\{x_n\\}\\)은 닫혀 있고 \\(\\mathbb Z\\)와 만나지 않으므로 그 여집합은 몫에서 \\(p\\)의 근방을 주지만 어떤 \\(U_n\\)도 전부 포함하지 않는다. 이는 기저 조건과 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs09.forster.ch23.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Hausdorff 국소 복소 좌표 공간이 시그마 콤팩트하다고 하자. 제2가산성을 증명하는 올바른 논증은?",
    "why": "각 콤팩트 집합을 유한개의 좌표 근방으로 덮고 이들을 모두 합치면 가산 좌표 덮개이다. 각 좌표 근방의 가산 기저를 합치면 된다.",
    "choices": [
      "콤팩트 집합은 항상 유한하다",
      "Hausdorff 공간은 항상 제2가산이다",
      "가산 콤팩트 덮개의 각 집합에서 유한 좌표 덮개를 선택한다",
      "모든 좌표 근방은 서로소이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs09.forster.ch23.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 제2가산 리만 곡면 \\(X\\)에서 서로 다른 점 4개를 제거한다. 제거 후 연결성분 수에서 제거한 점의 수를 빼라. 답은 정수로 입력하라.",
    "why": "연결 곡면은 국소 경로 연결이므로 경로 연결이다. 유한개의 제거점을 중심으로 서로소인 작은 좌표 원판을 잡아 경로의 해당 부분을 뚫린 원판 안의 경로로 우회할 수 있다. 따라서 연결성분은 하나이고 \\(1-4=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  }
]);
MA.challenge.assignTopics("forster",23,["rs09.forster.ch23"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs09.forster.ch22.q01",
  "rs09.forster.ch22.q02",
  "rs09.forster.ch22.q03",
  "rs09.forster.ch22.q04",
  "rs09.forster.ch22.q05",
  "rs09.forster.ch22.q06",
  "rs09.forster.ch22.q07",
  "rs09.forster.ch22.q08",
  "rs09.forster.ch22.q09",
  "rs09.forster.ch23.q01",
  "rs09.forster.ch23.q02",
  "rs09.forster.ch23.q03",
  "rs09.forster.ch23.q04",
  "rs09.forster.ch23.q05",
  "rs09.forster.ch23.q06",
  "rs09.forster.ch23.q07",
  "rs09.forster.ch23.q08",
  "rs09.forster.ch23.q09"
] });
