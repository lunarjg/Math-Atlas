// Original bilingual chapter battles for ratcliffe-fhm.
'use strict';
MA.challenge.registerTopic("gt12.ratcliffe.ch06",[
  {
    "id": "gt12.ratcliffe.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "쌍곡평면을 하나의 측지선에 대한 반사로 생성되는 군으로 나눈다. 자연스러운 몫 거리공간은 무엇인가?",
    "why": "반사가 측지선의 양쪽을 바꾸고 측지선 위의 점을 모두 고정한다. 따라서 한쪽 닫힌 반평면이 몫을 나타내며, 그 경계는 원래 측지선의 상이다.",
    "choices": [
      "경계가 없는 쌍곡평면",
      "측지선 경계가 있는 닫힌 쌍곡 반평면",
      "원뿔점 하나가 있는 쌍곡 원판",
      "쌍곡 원기둥"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt12.ratcliffe.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면에서 \\(g(z)=4z\\)의 축은?",
    "why": "경계 고정점은 \\(0,\\infty\\)이므로 이를 잇는 허수축이다.",
    "choices": [
      "\\(y=1\\)",
      "\\(x=1\\)",
      "\\(x=0\\)",
      "\\(|z|=1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt12.ratcliffe.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(g(z)=z+1\\)의 순환군의 극한집합은?",
    "why": "양방향 궤도 모두 경계점 \\(\\infty\\)로 수렴한다.",
    "choices": [
      "\\(\\{\\infty\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{0,\\infty\\}\\)",
      "\\(\\mathbb R\\cup\\{\\infty\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt12.ratcliffe.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "쌍곡평면의 회전 \\(R\\)의 정확한 위수가 \\(12\\)이다. 같은 중심을 가진 부분군 \\(\\langle R^4,R^6\\rangle\\)의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(4\\)와 \\(6\\)의 정수 선형결합으로 얻는 지수는 짝수뿐이며 \\(6-4=2\\)가 가능하다. 따라서 부분군은 \\(\\langle R^2\\rangle\\)이고 위수는 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt12.ratcliffe.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면에서 측지선 \\(|z|=1\\) 및 \\(|z|=e^2\\)에 대한 반사를 각각 \\(r_1,r_2\\)라 하자. \\(r_2\\circ r_1\\)의 쌍곡 이동거리를 구하라. 답은 정수로 입력하라.",
    "why": "반지름 \\(\\rho\\)인 반원에 대한 반사는 \\(z\\mapsto \\rho^2/\\overline z\\)이다. 따라서 \\(r_2\\circ r_1(z)=e^4z\\)이고, 그 축인 허수축에서의 이동거리는 \\(\\log(e^4)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt12.ratcliffe.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡평면의 두 측지선이 점 \\(p\\)에서 각 \\(\\pi/\\sqrt{5}\\)로 만난다. 두 측지선에 대한 반사가 생성하는 군에 대해 옳은 것은?",
    "why": "두 반사의 합성은 \\(p\\)를 중심으로 각 \\(2\\pi/\\sqrt{5}\\)만큼 회전시킨다. 이 각이 \\(2\\pi\\)의 무리수배이므로 그 회전의 서로 다른 거듭제곱 중 항등변환으로 수렴하는 수열이 존재한다. 따라서 군은 이산이 아니다.",
    "choices": [
      "위수 10인 군이다.",
      "이산군이고 \\(p\\)의 안정자는 자명하다.",
      "이산군이고 두 반사의 합성은 포물형이다.",
      "이산군이 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "gt12.ratcliffe.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡평면에서 \\(p\\)를 중심으로 하는 위수 \\(4\\)의 회전군으로 나눈다. \\(p\\)의 상의 작은 근방에 대해 옳은 것은?",
    "why": "극좌표에서 각도 좌표의 주기가 \\(2\\pi\\)에서 \\(\\pi/2\\)로 줄어든다. 각도 좌표를 네 배 하면 위상적으로 원판이지만, 작은 거리 원의 둘레와 반지름의 비는 매끄러운 쌍곡곡면의 \\(2\\pi\\)가 아니라 \\(\\pi/2\\)로 수렴한다.",
    "choices": [
      "위상적으로 반원판이며 측지선 경계가 있다.",
      "공간은 위상적으로 원판이고 몫 계량은 원뿔각 \\(2\\pi\\)를 갖는다.",
      "공간은 위상적으로 원판이고 몫 계량은 원뿔각 \\(\\pi/2\\)를 갖는다.",
      "원뿔점을 제거하면 근방이 네 연결 성분으로 갈라진다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gt12.ratcliffe.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 방향 보존 쌍곡 오비폴드의 바탕 곡면은 종수 2이고 원뿔점 위수는 2, 3, 6이다. 면적을 \\(A\\)라 할 때 \\(6A/(2\\pi)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "오비폴드 Gauss–Bonnet에 의해 \\(A/(2\\pi)=2+1/2+2/3+5/6=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "gt12.ratcliffe.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡평면에 자유롭게 작용하는 모든 비자명한 이산군의 모든 비항등원은 양의 이동거리를 갖는다.",
    "why": "\\(z\\mapsto z+1\\)의 순환군은 자유 이산 작용이지만 이동거리의 하한은 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("ratcliffe-fhm",6,["gt12.ratcliffe.ch06"]);
MA.challenge.registerTopic("gt12.ratcliffe.ch07",[
  {
    "id": "gt12.ratcliffe.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathrm{PSL}_2(\\mathbb Z)\\)에서 행렬 \\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)의 상의 위수는?",
    "why": "제곱은 \\(-I\\)이고 원래 행렬은 \\(\\pm I\\)가 아니다.",
    "choices": [
      "1",
      "2",
      "4",
      "무한"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt12.ratcliffe.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathrm{PSL}_2(\\mathbb R)\\)의 원소를 나타내는 행렬의 대각합이 5이다. 유형은?",
    "why": "절대 대각합이 2보다 크므로 쌍곡형이다.",
    "choices": [
      "쌍곡형",
      "타원형",
      "포물형",
      "항등원"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt12.ratcliffe.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모듈러 군의 표준 기본영역 \\(\\{|\\Re z|\\le 1/2, |z|\\ge1\\}\\)에서 수직 경계 두 개를 짝짓는 변환은?",
    "why": "평행이동 \\(z\\mapsto z+1\\)은 왼쪽 경계를 오른쪽으로 보낸다.",
    "choices": [
      "\\(z\\mapsto -1/z\\)",
      "\\(z\\mapsto 2z\\)",
      "\\(z\\mapsto z+1\\)",
      "\\(z\\mapsto z/(z+1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt12.ratcliffe.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "쌍곡 삼각형의 각이 \\(\\pi/2,\\pi/4,\\pi/8\\)이다. 반사군의 기본 삼각형 면적을 \\(A\\)라 할 때 \\(8A/\\pi\\)를 구하라. 답은 정수로 입력하라.",
    "why": "각 결손 공식으로 \\(A=\\pi(1-1/2-1/4-1/8)=\\pi/8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt12.ratcliffe.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathrm{PSL}_2(\\mathbb Z)\\)의 원소 \\(z\\mapsto (3z-4)/(z-1)\\)의 유일한 경계 고정점을 정수로 구하라.",
    "why": "행렬 \\(\\begin{pmatrix}3&-4\\\\1&-1\\end{pmatrix}\\)의 행렬식은 \\(1\\)이고 \\(\\infty\\)는 고정되지 않는다. 고정점 방정식 \\(z(z-1)=3z-4\\)는 \\((z-2)^2=0\\)을 주므로 답은 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt12.ratcliffe.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathrm{PSL}_2(\\mathbb Z)\\)의 지수 6인 부분군이 유한 위수 비항등원을 갖지 않고 첨점이 3개이다. 몫 곡면의 종수는?",
    "why": "모듈러 오비폴드 면적은 \\(\\pi/3\\)이므로 몫 면적은 \\(2\\pi\\). 따라서 \\(2g-2+3=1\\)에서 \\(g=0\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt12.ratcliffe.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathrm{PSL}_2(\\mathbb C)\\)의 원소 \\(g(z)=2iz\\)가 생성하는 군에 대한 옳은 설명은?",
    "why": "배율의 절댓값이 2이므로 비영 정수 거듭제곱은 항등원 근방에 모이지 않는다. 축을 따라 이동하면서 회전하는 록소드롬 원소이며 극한집합은 \\(\\{0,\\infty\\}\\)이다.",
    "choices": [
      "유한 회전군이다",
      "이산이며 극한집합이 두 점이다",
      "포물형 순환군이다",
      "이산이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt12.ratcliffe.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathrm{PSL}_2(\\mathbb Z)\\)에서 \\(S(z)=-1/z\\), \\(T(z)=z+1\\)이다. \\(ST^3ST^{-2}\\)를 나타내는 행렬식 1인 행렬의 대각합 절댓값을 구하라. 곱에서는 맨 오른쪽 사상을 먼저 적용한다. 답은 정수로 입력하라.",
    "why": "행렬을 곱하면 \\(\\begin{pmatrix}-1&2\\\\3&-7\\end{pmatrix}\\)이므로 절댓값은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "gt12.ratcliffe.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡 삼각형 반사군의 방향 보존 부분군에서 각이 \\(\\pi/3\\)인 꼭짓점의 안정자는 위수 6이다.",
    "why": "전체 안정자는 위수 6인 이면체군이지만 방향 보존 부분은 두 반사의 합성으로 생성되는 위수 3의 회전군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("ratcliffe-fhm",7,["gt12.ratcliffe.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt12.ratcliffe.ch06.q01",
  "gt12.ratcliffe.ch06.q02",
  "gt12.ratcliffe.ch06.q03",
  "gt12.ratcliffe.ch06.q04",
  "gt12.ratcliffe.ch06.q05",
  "gt12.ratcliffe.ch06.q06",
  "gt12.ratcliffe.ch06.q07",
  "gt12.ratcliffe.ch06.q08",
  "gt12.ratcliffe.ch06.q09",
  "gt12.ratcliffe.ch07.q01",
  "gt12.ratcliffe.ch07.q02",
  "gt12.ratcliffe.ch07.q03",
  "gt12.ratcliffe.ch07.q04",
  "gt12.ratcliffe.ch07.q05",
  "gt12.ratcliffe.ch07.q06",
  "gt12.ratcliffe.ch07.q07",
  "gt12.ratcliffe.ch07.q08",
  "gt12.ratcliffe.ch07.q09"
] });
