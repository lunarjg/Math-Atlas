// Original bilingual chapter battles for lickorish-kt.
'use strict';
MA.challenge.registerTopic("gt01.lickorish.ch04",[
  {
    "id": "gt01.lickorish.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 교대 도표의 검은 Tait 그래프가 삼각형이다. 흰 Tait 그래프는?",
    "why": "평면 쌍대는 두 면을 꼭짓점으로 가지며 세 변 모두 두 면을 잇는다.",
    "choices": [
      "삼각형",
      "두 꼭짓점을 잇는 평행 변 3개",
      "경로 그래프",
      "고리 3개인 한 꼭짓점"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.lickorish.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 교대 도표의 검은 Tait 그래프에 꼭짓점 5개, 변 8개가 있다. 흰 영역 수는? 답은 정수로 입력하라.",
    "why": "검은 그래프로 해석하면 Euler 공식에서 면 수는 \\(2-5+8=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt01.lickorish.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 교대 도표의 검은 Tait 그래프가 고리 없는 나무이고 변이 4개이다. 축약성은?",
    "why": "모든 변이 다리이므로 모든 교차가 제거 가능한 교차(nugatory crossing)이다.",
    "choices": [
      "축약 도표이다",
      "정확히 한 교차만 제거 가능하다",
      "네 교차 모두 제거 가능하다",
      "그래프만으로 판단할 수 없다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt01.lickorish.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 축약 교대 도표의 검은 Tait 그래프에 다리가 존재할 수 있다.",
    "why": "다리는 쌍대 그래프의 고리에 대응하고 제거 가능한 교차를 나타낸다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.lickorish.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 교대 링크의 투영에서 서로 다른 두 검은 영역이 한 교차점에서 만난다. 이 교차점은 검은 Tait 그래프에 어떤 요소를 주는가?",
    "why": "검은 영역마다 꼭짓점이 하나씩 있고, 교차점은 두 영역에 대응하는 꼭짓점을 잇는 변 하나를 준다.",
    "choices": [
      "두 영역의 꼭짓점을 잇는 변 하나",
      "각 꼭짓점에 달린 고리 하나씩",
      "교차점에 놓인 새 꼭짓점 하나",
      "두 영역의 꼭짓점을 잇는 변 두 개"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt01.lickorish.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "길이 8의 순환 그래프에서 짧은 호를 따라 변 3개만큼 떨어진 두 꼭짓점을 현 하나로 연결하여 검은 평면 Tait 그래프를 얻는다. 흰 Tait 그래프에서 차수가 4인 꼭짓점에 닿으며 동시에 차수가 6인 꼭짓점에도 닿는 변은 몇 개인가? 답은 정수로 입력하라.",
    "why": "현이 내부를 길이 \\(3+1=4\\)와 \\(5+1=6\\)인 두 면으로 나눈다. 두 면이 공유하는 변은 현 하나뿐이므로 쌍대의 두 꼭짓점을 잇는 변도 정확히 하나다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt01.lickorish.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 축약 교대 도표의 검은 Tait 그래프가 두 삼각형을 한 꼭짓점에서 붙인 평면 그래프이다. 반드시 성립하는 것은?",
    "why": "고리와 다리는 없지만 공유 꼭짓점에서 평면 그래프를 분리할 수 있어 도표의 연결합 분해가 존재한다.",
    "choices": [
      "도표가 비연결이다",
      "제거 가능한 교차가 있다",
      "검은 그래프가 2-연결이다",
      "도표가 비자명한 교차 수를 가진 두 도표의 연결합으로 분해된다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt01.lickorish.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 교대 도표의 검은 Tait 그래프는 삼각형에 새 꼭짓점 두 개를 길이 2의 경로로 붙이고, 삼각형의 한 꼭짓점에 고리 하나를 추가한 것이다. 제거 가능한 교차를 모두 제거한 뒤 남는 교차 수는? 답은 정수로 입력하라.",
    "why": "경로의 두 변은 다리이고 추가 변은 고리이다. 이를 제거하거나 수축하면 삼각형만 남고 그 변들은 제거 가능하지 않다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt01.lickorish.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "교대 도표의 투영이 두 개의 분리된 연결 성분으로 이루어지고 총 교차 수가 9이다. 전체 A 상태와 B 상태의 원 수 합은?",
    "why": "각 연결 성분에서 두 상태 원 수 합은 교차 수에 2를 더한 값이다. 합하면 \\(9+4=13\\)이다.",
    "choices": [
      "9",
      "11",
      "13",
      "15"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("lickorish-kt",4,["gt01.lickorish.ch04"]);
MA.challenge.registerTopic("gt01.lickorish.ch05",[
  {
    "id": "gt01.lickorish.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 축약 교대 매듭 도표의 교차 수가 7이다. Jones 다항식의 지수 폭은?",
    "why": "양쪽 adequacy와 상태 원 수 공식으로 bracket 폭은 28이고 변수 변환 후 폭은 7이다.",
    "choices": [
      "4",
      "7",
      "14",
      "28"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.lickorish.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "writhe가 3인 도표의 bracket 최고 A 지수가 11이다. 정규화 후 최고 A 지수는? Jones 정규화는 \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\)이며 양의 교차의 writhe 기여는 +1이다. 답은 정수로 입력하라.",
    "why": "정규화 인자는 지수를 \\(-3(3)=-9\\)만큼 이동하므로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt01.lickorish.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 축약 교대 도표에서 교차 수 6, 전체 A 상태 원 수 4이다. bracket 최고 A 지수는?",
    "why": "A-adequacy로 최고 지수는 \\(6+2(4-1)=12\\)이다.",
    "choices": [
      "6",
      "8",
      "10",
      "12"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt01.lickorish.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 교대 도표라면 축약성 없이도 Jones 지수 폭이 항상 교차 수와 같다.",
    "why": "교차 하나인 Reidemeister I 꼬임을 가진 자명 매듭은 Jones 다항식이 1이므로 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.lickorish.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭의 Jones 다항식이 \\(t^{-1}+t^{-3}-t^{-4}\\)이다. 거울상의 Jones 다항식은?",
    "why": "거울 반사는 변수를 역수로 바꾼다.",
    "choices": [
      "\\(t+t^3-t^4\\)",
      "\\(-t-t^3+t^4\\)",
      "\\(t^{-1}+t^{-3}-t^{-4}\\)",
      "\\(t+t^3+t^4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt01.lickorish.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 축약 교대 매듭 도표에서 교차 수 10, 전체 B 상태 원 수 5, writhe 2이다. Jones 최고 t 지수는? Jones 정규화는 \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\)이며 양의 교차의 writhe 기여는 +1이다. 답은 정수로 입력하라.",
    "why": "B-adequacy로 bracket 최저 지수는 \\(-10-2(5-1)=-18\\)이다. 정규화 후 -24이며 변수 변환으로 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt01.lickorish.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 축약 교대 도표의 교차 수가 8이고 전체 A 상태 원 수가 5이다. bracket 최고차항 계수와 최저차항 계수의 순서쌍은?",
    "why": "상태 원 수 합은 10이므로 B 상태 원 수도 5이다. 양쪽 극단 계수는 \\((-1)^{5-1}=1\\)이다.",
    "choices": [
      "\\((-1,-1)\\)",
      "\\((1,-1)\\)",
      "\\((1,1)\\)",
      "\\((-1,1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt01.lickorish.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 축약 교대 링크 도표의 검은 Tait 그래프가 두 꼭짓점을 잇는 평행 변 6개로 이루어진다. 링크 행렬식 \\(|V(-1)|\\)은? Jones 정규화는 \\(V(t)=(-A^3)^{-w}\\langle D\\rangle,\\ t=A^{-4}\\)이며 양의 교차의 writhe 기여는 +1이다. 반정수 지수는 \\(t=-1\\)에서 \\(t^{1/2}=i\\)로 평가한다.",
    "why": "교대 링크의 행렬식은 Tait 그래프의 신장 트리 수이다. 각 변 하나가 신장 트리이므로 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt01.lickorish.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 축약 교대 매듭 도표의 교차 수가 11이다. 같은 매듭의 다른 도표가 교차 10개를 가진다는 주장에 대한 올바른 판정은?",
    "why": "Jones 폭은 11이다. 임의의 연결 매듭 도표에서 Jones 폭은 교차 수 이하이므로 10개는 불가능하다.",
    "choices": [
      "비교대 도표라면 가능하다",
      "Jones 폭의 상계에 위배된다",
      "writhe가 0이면 가능하다",
      "거울상 여부를 알아야 판정할 수 있다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lickorish-kt",5,["gt01.lickorish.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt01.lickorish.ch04.q01",
  "gt01.lickorish.ch04.q02",
  "gt01.lickorish.ch04.q03",
  "gt01.lickorish.ch04.q04",
  "gt01.lickorish.ch04.q05",
  "gt01.lickorish.ch04.q06",
  "gt01.lickorish.ch04.q07",
  "gt01.lickorish.ch04.q08",
  "gt01.lickorish.ch04.q09",
  "gt01.lickorish.ch05.q01",
  "gt01.lickorish.ch05.q02",
  "gt01.lickorish.ch05.q03",
  "gt01.lickorish.ch05.q04",
  "gt01.lickorish.ch05.q05",
  "gt01.lickorish.ch05.q06",
  "gt01.lickorish.ch05.q07",
  "gt01.lickorish.ch05.q08",
  "gt01.lickorish.ch05.q09"
] });
