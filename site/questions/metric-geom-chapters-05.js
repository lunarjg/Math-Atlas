// Original bilingual chapter battles for bbi-metric.
'use strict';
MA.challenge.registerTopic("mg05.bbi.ch03",[
  {
    "id": "mg05.bbi.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "최대 거리로 정의한 곱공간에서 두 성분의 거리가 각각 \\(3,4\\)이다. 곱 거리는?",
    "why": "최댓값은 \\(4\\)이다.",
    "choices": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg05.bbi.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\) 위에 거리 \\(d_s(x,y)=|x-y|^{1/2}\\)를 주자. 참인 설명은?",
    "why": "반지름 \\(r\\)인 \\(d_s\\) 열린 공은 유클리드 반지름 \\(r^2\\)의 열린 공이다. 따라서 위상은 바뀌지 않으며, 두 점을 구분하고 유계가 아닌 거리이다.",
    "choices": [
      "이산 위상이다.",
      "지름이 유한하다.",
      "표준 위상과 같다.",
      "서로 다른 점 사이의 거리가 0일 수 있다."
    ],
    "answerIndex": 2
  },
  {
    "id": "mg05.bbi.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이 \\(2\\), \\(5\\)인 두 구간의 서로소 합에서 각 성분 안에는 유클리드 거리를 준다. 성분이 서로 다른 두 점 사이의 거리를 일정한 값 \\(c\\)로 정해 거리함수를 만들 수 있는 가장 작은 양의 정수 \\(c\\)는?",
    "why": "다른 성분을 거치는 우회 거리는 \\(2c\\)이므로, 길이가 더 긴 성분에서 \\(5\\le2c\\)가 필요하다. 같은 성분의 두 점과 다른 성분의 한 점으로 된 삼각형의 나머지 부등식은 \\(c\\)에 음이 아닌 성분 내부 거리를 더하므로 자동이다. 따라서 \\(c=3\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg05.bbi.ch03.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 평면에서 단위원 전체를 한 점으로 축약한 몫 거리를 생각하자. 원 밖의 두 점 \\(x=(2,0),y=(-2,0)\\) 사이 몫 거리는?",
    "why": "직접 거리 4와 축약점을 경유하는 거리 \\(1+1\\) 중 작은 값은 2이다. 축약점을 반복 방문해도 더 짧아지지 않는다.",
    "choices": [
      "2",
      "3",
      "4",
      "0"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg05.bbi.ch03.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=(0,1)\\)에 유클리드 거리를, \\(Y=\\mathbb R\\)에 \\(d_Y(s,t)=\\min(1,|s-t|)\\)를 준다. 최대 거리 곱의 완비화는?",
    "why": "최대 거리의 코시 조건은 성분별 코시 조건과 동치이다. 절단 거리는 작은 거리에서 원래 거리와 같으므로 Y는 완비이다. X의 완비화만 필요하다.",
    "choices": [
      "\\((0,1)\\times\\mathbb R\\)",
      "\\([0,1]\\times\\mathbb R\\)",
      "\\([0,1]\\times[-1,1]\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg05.bbi.ch03.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "좌표축에 평행하고 변 길이가 3인 정사각형의 네 꼭짓점에 맨해튼 거리를 제한한다. 지름을 구하라. 답은 정수로 입력하라.",
    "why": "좌표축에 평행한 정사각형에서 대각 꼭짓점의 거리는 \\(3+3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "mg05.bbi.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "길이 4인 원형 그래프와 길이 10인 원형 그래프를 한 점에서 붙인다. 경로 거리의 지름은? 답은 정수로 입력하라.",
    "why": "각 원의 지름은 2와 5이다. 서로 다른 원의 점 사이 거리는 접합점까지의 거리의 합이며 최대 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "mg05.bbi.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^2\\)에 유클리드 거리를 주고 \\(\\mathbb Z^2\\)의 평행이동으로 몫을 취한다. \\(x=(0,0),y=(7/4,11/4)\\)의 몫 거리의 제곱에 16을 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "각 좌표에서 가장 가까운 정수는 2와 3이다. 따라서 제곱 거리는 \\(1/16+1/16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mg05.bbi.ch03.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 거리공간의 닫힌 부분집합은 제한 거리로 완비이다.",
    "why": "코시 수열은 전체 공간에서 수렴하며 닫힘에 의해 극한이 부분집합에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("bbi-metric",3,["mg05.bbi.ch03"]);
MA.challenge.registerTopic("mg05.bbi.ch04",[
  {
    "id": "mg05.bbi.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면의 삼각형과 같은 변 길이를 가진 유클리드 비교 삼각형의 대응각 관계는?",
    "why": "SSS 합동에 의해 대응각은 같다.",
    "choices": [
      "항상 같다.",
      "항상 더 작다.",
      "항상 더 크다.",
      "결정할 수 없다."
    ],
    "answerIndex": 0
  },
  {
    "id": "mg05.bbi.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "CAT(0) 공간에서 두 점을 잇는 측지선에 대해 무엇이 성립하는가?",
    "why": "삼각형 비교를 두 측지선이 만드는 퇴화 삼각형에 적용하면 대응점의 거리가 0이다.",
    "choices": [
      "존재하지 않는다.",
      "항상 두 개이다.",
      "유일하다.",
      "길이가 서로 다를 수 있다."
    ],
    "answerIndex": 2
  },
  {
    "id": "mg05.bbi.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 둥근 구면의 표준 내재 거리에서 국소 곡률은?",
    "why": "반지름 R인 둥근 구면의 가우스 곡률은 \\(1/R^2\\)이다.",
    "choices": [
      "-1",
      "0",
      "2",
      "1"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg05.bbi.ch04.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 길이 1인 가지를 중심에서 붙인 거리 나무에서 세 끝점 A,B,C를 잡는다. M은 AB의 중점이다. 실제 거리 CM과 유클리드 비교 거리의 관계는?",
    "why": "실제 M은 중심이므로 CM은 1이다. 비교 삼각형은 변 2인 정삼각형이므로 비교 거리는 \\(\\sqrt3\\)이다.",
    "choices": [
      "실제 거리가 더 크다.",
      "실제 거리가 더 작다.",
      "두 거리가 같다.",
      "비교 삼각형이 존재하지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "mg05.bbi.ch04.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 경로 거리를 가진 원은 국소 CAT(0)이지만 전역 CAT(0)이 아니다. 그 이유를 올바르게 설명한 것은?",
    "why": "작은 공은 구간과 등거리이지만 대척점 사이에는 두 최단 호가 있어 전역 측지선 유일성이 실패한다.",
    "choices": [
      "작은 공도 양의 곡률을 가진다.",
      "원이 완비가 아니다.",
      "대척점 사이 최단 측지선이 유일하지 않다.",
      "원이 연결되어 있지 않다."
    ],
    "answerIndex": 2
  },
  {
    "id": "mg05.bbi.ch04.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "세 변의 길이가 \\(4,5,6\\)인 유클리드 비교삼각형에서 길이 \\(4\\)와 \\(5\\)인 변의 끼인각이 \\(\\theta\\)이다. \\(40\\cos\\theta\\)를 구하라. 답은 정수로 입력하라.",
    "why": "코사인 법칙에 따라 \\(40\\cos\\theta=4^2+5^2-6^2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "mg05.bbi.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "CAT(0) 공간에서 \\(d(x,y)=6,d(z,x)=5,d(z,y)=7\\)이다. 중점 부등식이 주는 \\(d(z,m)^2\\)의 상계는? 여기서 m은 xy의 중점이다. 답은 정수로 입력하라.",
    "why": "중점 부등식의 우변은 \\((25+49)/2-36/4=28\\)이다. 유클리드 비교 삼각형에서 등호가 성립한다.",
    "written": {
      "type": "integer",
      "expected": "28"
    }
  },
  {
    "id": "mg05.bbi.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "극좌표로 정의한 부채꼴의 두 경계 반직선을 붙여 전체 각이 \\(3\\pi\\)인 유클리드 원뿔을 만든다. 꼭짓점에서 거리 4인 두 점의 작은 각 간격이 \\(3\\pi/2\\)일 때, 내재 거리의 제곱은? 답은 정수로 입력하라.",
    "why": "각 간격이 양쪽 모두 \\(\\pi\\) 이상이므로 원뿔 거리 공식에서 각을 \\(\\pi\\)로 절단한다. 최단 경로는 꼭짓점을 지나며 길이는 8, 제곱은 64이다.",
    "written": {
      "type": "integer",
      "expected": "64"
    }
  },
  {
    "id": "mg05.bbi.ch04.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면의 볼록 부분집합은 제한 거리로 CAT(0)이다.",
    "why": "볼록성으로 직선 선분이 부분집합에 남으며 모든 삼각형은 유클리드 비교 삼각형과 합동이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("bbi-metric",4,["mg05.bbi.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mg05.bbi.ch03.q01",
  "mg05.bbi.ch03.q02",
  "mg05.bbi.ch03.q03",
  "mg05.bbi.ch03.q04",
  "mg05.bbi.ch03.q05",
  "mg05.bbi.ch03.q06",
  "mg05.bbi.ch03.q07",
  "mg05.bbi.ch03.q08",
  "mg05.bbi.ch03.q09",
  "mg05.bbi.ch04.q01",
  "mg05.bbi.ch04.q02",
  "mg05.bbi.ch04.q03",
  "mg05.bbi.ch04.q04",
  "mg05.bbi.ch04.q05",
  "mg05.bbi.ch04.q06",
  "mg05.bbi.ch04.q07",
  "mg05.bbi.ch04.q08",
  "mg05.bbi.ch04.q09"
] });
