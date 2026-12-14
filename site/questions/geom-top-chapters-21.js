// Original bilingual chapter battles for ratcliffe-fhm.
'use strict';
MA.challenge.registerTopic("gt21.ratcliffe.ch11",[
  {
    "id": "gt21.ratcliffe.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 연결 쌍곡 다양체의 보편 리만 피복은 무엇인가?",
    "why": "완비 단일연결 상수 곡률 -1 공간의 유일성을 적용한다.",
    "choices": [
      "유클리드 공간",
      "쌍곡 공간",
      "구면",
      "평탄 토러스"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt21.ratcliffe.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "쌍곡 공간에 자유롭고 제대로 불연속적으로 작용하는 등거리변환군의 몫에서 유도되는 계량의 성질은?",
    "why": "몫 사상은 국소 등거리 피복이며 완비성과 곡률을 보존한다.",
    "choices": [
      "양의 곡률",
      "반드시 콤팩트",
      "완비이며 단면곡률 -1",
      "반드시 단일연결"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt21.ratcliffe.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반공간 모형에서 높이 \\(t=4\\)인 호로구면 위의 유클리드 길이 12인 선분의 유도 계량 길이는?",
    "why": "호로구면의 길이 요소는 유클리드 길이 요소를 높이로 나눈 것이다.",
    "choices": [
      "3",
      "4",
      "12",
      "48"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt21.ratcliffe.ch11.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 가향 쌍곡 곡면의 종수가 5이다. 오일러 특성을 구하라. 답은 정수로 입력하라.",
    "why": "가향 종수 5 곡면의 오일러 특성은 \\(2-2\\cdot5=-8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "gt21.ratcliffe.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 쌍곡 다양체는 반드시 유한 부피를 갖는다.",
    "why": "쌍곡 공간 자체가 완비이지만 무한 부피이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt21.ratcliffe.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡 등거리변환 \\(g\\)가 한 측지선을 따라 길이 \\(6\\)만큼 평행이동한다. \\(g^4\\)에 대해 항상 참인 것은?",
    "why": "등거리변환은 축을 따라 평행이동하고 횡방향으로 회전할 수도 있다. 축에서 \\(g^4\\)의 변위가 최솟값 \\(4\\cdot6\\)을 갖는다.",
    "choices": [
      "축의 모든 점을 고정한다",
      "최소 변위는 6이다",
      "최소 변위는 10이다",
      "최소 변위는 24이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt21.ratcliffe.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 \\(g(z)=3z\\), \\(h(z)=z+1\\)이 생성하는 군이 제대로 불연속적이지 않은 이유는?",
    "why": "\\(g^{-k}hg^k\\)는 \\(3^{-k}\\)만큼의 평행이동이므로 서로 다른 원소들이 항등원으로 수렴한다.",
    "choices": [
      "두 생성원이 방향을 뒤집는다.",
      "서로 다른 군 원소들이 항등원으로 수렴한다.",
      "모든 원소가 내부 고정점을 갖는다.",
      "두 생성원이 유한 차수이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt21.ratcliffe.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "4차원 상반공간에서 수평 평행이동 격자의 유클리드 기본영역 부피가 648이다. 높이 \\(t\\geq 3\\)인 첨점 몫의 쌍곡 부피를 구하라. 답은 정수로 입력하라.",
    "why": "부피는 \\(648\\int_3^\\infty t^{-4}dt=648/(3\\cdot27)=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "gt21.ratcliffe.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가향 유한 넓이 완비 쌍곡 곡면의 종수는 2이고 첨점은 3개이다. 연결된 5겹 정칙 피복에서 각 첨점의 주변 루프가 덱 변환군에서 차수 5를 갖는다. 피복 곡면의 종수를 구하라. 답은 정수로 입력하라.",
    "why": "각 첨점은 하나로 올라간다. 오일러 특성은 \\(5(2-4-3)=-25\\)이고 \\(2-2g-3=-25\\)에서 종수는 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("ratcliffe-fhm",11,["gt21.ratcliffe.ch11"]);
MA.challenge.registerTopic("gt21.ratcliffe.ch12",[
  {
    "id": "gt21.ratcliffe.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비초등 이산 쌍곡 등거리변환군의 극한집합은 어떻게 정의되는가?",
    "why": "내부 한 점의 궤도가 무한원 경계에 갖는 집적점 집합이며 기준점과 무관하다.",
    "choices": [
      "내부 고정점 집합",
      "기본영역의 꼭짓점 전체",
      "내부 궤도의 무한원 경계 집적점 집합",
      "모든 호로구면의 합집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt21.ratcliffe.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비초등 볼록 코콤팩트 쌍곡 다양체에서 반드시 콤팩트한 부분은?",
    "why": "볼록 코콤팩트성은 극한집합의 볼록 포락선의 몫이 콤팩트하다는 뜻이다.",
    "choices": [
      "볼록 핵",
      "전체 다양체",
      "보편 피복",
      "무한원 경계의 모든 열린 부분집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt21.ratcliffe.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면에서 \\(z\\mapsto z+1\\)로 생성한 군의 극한집합은?",
    "why": "내부 점 \\(z\\)의 궤도 \\(z+k\\)는 \\(|k|\\to\\infty\\)에서 유일한 이상점 \\(\\infty\\)로 모인다.",
    "choices": [
      "이상경계 전체",
      "이상점 두 개",
      "높이 1의 직선 전체",
      "한 점 \\(\\infty\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt21.ratcliffe.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 1이고 지오데식 경계 성분이 4개인 콤팩트 가향 쌍곡 곡면을 볼록 핵으로 갖는 완비 곡면이 있다. 볼록 핵의 넓이를 \\(2\\pi\\)로 나눈 값을 구하라. 답은 정수로 입력하라.",
    "why": "Gauss–Bonnet에 의해 넓이는 \\(-2\\pi\\chi\\)이며 \\(\\chi=2-2-4=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt21.ratcliffe.ch12.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기하적으로 유한한 완비 쌍곡 다양체의 전체 부피는 반드시 유한하다.",
    "why": "콤팩트 쌍곡 바지 곡면의 지오데식 경계에 깔때기 끝을 붙이면 볼록 코콤팩트이지만 전체 넓이는 무한하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt21.ratcliffe.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 쌍곡 곡면군을 쌍곡 3공간의 한 완전 지오데식 평면을 보존하도록 표준 매장한다. 극한집합과 볼록 핵에 대한 설명으로 옳은 것은?",
    "why": "평면 위의 작용이 코콤팩트이므로 극한집합은 평면의 무한원 원 전체이고 볼록 포락선은 평면 자체이다.",
    "choices": [
      "극한집합은 구면 전체이고 핵은 3차원이다.",
      "극한집합은 원이고 핵은 닫힌 곡면이다.",
      "극한집합은 두 점이고 핵은 닫힌 측지선이다.",
      "극한집합은 공집합이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt21.ratcliffe.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "꼬임 없는 유한 생성 비초등 볼록 코콤팩트 Fuchsian 군의 무한 지수 정규 부분군이 비자명하다. 이 부분군에 대해 반드시 옳은 것은?",
    "why": "비자명 정규 부분군은 같은 극한집합을 갖는다. 같은 볼록 포락선의 몫은 무한 겹 피복이므로 콤팩트할 수 없다.",
    "choices": [
      "극한집합은 공집합이다.",
      "반드시 볼록 코콤팩트이다.",
      "볼록 핵은 비콤팩트이다.",
      "반드시 포물형 원소를 포함한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gt21.ratcliffe.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡 3공간의 한 평면을 보존하도록 표준 매장된 닫힌 곡면군의 볼록 핵 넓이가 \\(12\\pi\\)이다. 핵의 양쪽 거리 \\(r\\) 이내 근방의 부피를 \\(V(r)\\)라 할 때, \\(V(r)=a\\pi(r+\\sinh(2r)/2)\\)를 만족하는 정수 \\(a\\)를 구하라.",
    "why": "수직 거리 좌표에서 부피 요소는 \\(\\cosh^2 t\\,dt\\,dA\\)이다. 따라서 \\(V(r)=12\\pi\\int_{-r}^r\\cosh^2 t\\,dt=12\\pi(r+\\sinh(2r)/2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "gt21.ratcliffe.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기하적으로 유한한 가향 쌍곡 곡면의 볼록 핵은 종수 3, 첨점 2개, 지오데식 경계 5개이다. 기본군의 자유군 계수(자유 생성원 수)에서 전체 끝의 개수를 뺀 값을 구하라. 답은 정수로 입력하라.",
    "why": "핵의 기본군 계수는 \\(2\\cdot3+2+5-1=12\\)이고 완비 곡면에는 첨점 2개와 깔때기 5개가 있다. 차이는 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("ratcliffe-fhm",12,["gt21.ratcliffe.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt21.ratcliffe.ch11.q01",
  "gt21.ratcliffe.ch11.q02",
  "gt21.ratcliffe.ch11.q03",
  "gt21.ratcliffe.ch11.q04",
  "gt21.ratcliffe.ch11.q05",
  "gt21.ratcliffe.ch11.q06",
  "gt21.ratcliffe.ch11.q07",
  "gt21.ratcliffe.ch11.q08",
  "gt21.ratcliffe.ch11.q09",
  "gt21.ratcliffe.ch12.q01",
  "gt21.ratcliffe.ch12.q02",
  "gt21.ratcliffe.ch12.q03",
  "gt21.ratcliffe.ch12.q04",
  "gt21.ratcliffe.ch12.q05",
  "gt21.ratcliffe.ch12.q06",
  "gt21.ratcliffe.ch12.q07",
  "gt21.ratcliffe.ch12.q08",
  "gt21.ratcliffe.ch12.q09"
] });
