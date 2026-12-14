// Original bilingual chapter battles for benedetti-petronio.
'use strict';
MA.challenge.registerTopic("gt14.benedetti.ch03",[
  {
    "id": "gt14.benedetti.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 쌍곡 3차원 다양체 사이의 기본군 동형을 실현하는 사상은?",
    "why": "Mostow 강성에 의해 주어진 동형은 등거리사상으로 실현된다(기점 선택에 따른 내부 자기동형까지).",
    "choices": [
      "임의의 상수 사상",
      "등거리사상",
      "반드시 비자명한 덮개",
      "반드시 수축사상"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt14.benedetti.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률이 \\(-1\\)인 두 닫힌 쌍곡 \\(3\\)-다양체 사이의 기본군 동형을 잡는다. 비자명한 원소의 켤레류에 대응하는 닫힌 측지선에서 반드시 보존되는 것은?",
    "why": "Mostow 강성 정리가 기본군 동형을 등거리변환으로 실현한다. 등거리변환은 대응하는 닫힌 측지선을 보내며 그 길이를 보존한다.",
    "choices": [
      "임의의 좌표 차트에 나타나는 점들의 좌표",
      "임의로 선택한 삼각분할의 꼭짓점 수",
      "닫힌 측지선의 길이",
      "임의로 선택한 생성 집합의 크기"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt14.benedetti.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Mostow 강성의 차원 가정을 제거할 수 없음을 보여 주는 예는?",
    "why": "종수 2인 닫힌 곡면에는 서로 등거리이지 않은 곡률 \\(-1\\) 계량이 존재한다.",
    "choices": [
      "종수 \\(2\\) 곡면 위의 서로 등거리 동형이 아닌 두 곡률 \\(-1\\) 계량",
      "동일한 쌍곡 3차원 다양체의 항등사상",
      "쌍곡 공간의 회전",
      "동일 계량의 좌표 변경"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt14.benedetti.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "부피가 7인 닫힌 쌍곡 3차원 다양체의 4겹 연결 덮개에 올린 계량의 부피는? 답은 정수로 입력하라.",
    "why": "국소 등거리 덮개의 부피는 차수만큼 증가하여 \\(4\\cdot7=28\\)이다.",
    "written": {
      "type": "integer",
      "expected": "28"
    }
  },
  {
    "id": "gt14.benedetti.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 쌍곡 3차원 다양체의 모든 자기 호모토피 동치는 등거리사상과 호모토픽이다.",
    "why": "강성으로 기본군의 외부 자기동형을 실현하고, 쌍곡 다양체는 비구면적이므로 같은 외부 동형은 같은 자유 호모토피류를 준다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt14.benedetti.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 쌍곡 3차원 다양체 M의 기본군에 지수 2인 부분군 H가 있다. H가 M의 기본군과 동형이라는 주장에 대한 올바른 판단은?",
    "why": "H의 덮개는 부피가 두 배이다. 동형이면 강성에 의해 부피가 같아야 하므로 양의 부피와 모순이다.",
    "choices": [
      "항상 참",
      "H가 정규일 때만 참",
      "M이 가향이면 참",
      "항상 거짓"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt14.benedetti.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 쌍곡 3차원 다양체 M의 등거리사상 f가 기본군에 내부 자기동형을 유도한다. 무엇이 성립하는가?",
    "why": "외부 자기동형이 자명하므로 강성의 유일성에 의해 항등 등거리사상이다.",
    "choices": [
      "f는 반드시 방향을 뒤집는다",
      "f는 항등사상이다",
      "f의 고정점은 없다",
      "f의 위수는 반드시 2이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt14.benedetti.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M,N\\)은 닫힌 연결 \\(3\\)-다양체이며 기본군이 동형이다. \\(M\\)의 계량은 일정한 단면곡률 \\(-1\\)과 부피 \\(24\\)를 갖고, \\(N\\)의 계량 \\(g_N\\)은 일정한 단면곡률 \\(-4\\)를 갖는다. \\(g_N\\)으로 잰 \\(N\\)의 부피를 구하라. 답은 정수로 입력하라.",
    "why": "계량에 \\(4\\)를 곱하면 단면곡률이 \\(1/4\\)배가 되므로 \\(4g_N\\)의 단면곡률은 \\(-1\\)이다. Mostow 강성으로 이 정규화한 계량에서의 부피는 \\(24\\)이다. \\(3\\)차원에서 계량을 \\(4\\)배 하면 부피가 \\(4^{3/2}=8\\)배가 되므로 원래 부피는 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt14.benedetti.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 쌍곡 3차원 다양체 M의 기본군 자기동형을 실현하는 자기 호모토피 동치 f가 방향 기본류를 음수로 보낸다. f의 차수는? 답은 정수로 입력하라.",
    "why": "강성으로 f는 등거리사상과 호모토픽이다. 등거리사상의 차수는 \\(\\pm1\\)이고 음수 조건으로 \\(-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("benedetti-petronio",3,["gt14.benedetti.ch03"]);
MA.challenge.registerTopic("gt14.benedetti.ch04",[
  {
    "id": "gt14.benedetti.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "쌍곡 등거리변환의 이산군에서 한 고정된 점을 Margulis 상수보다 작은 거리만큼 움직이는 원소들이 생성하는 부분군에 대해 Margulis 보조정리가 보장하는 성질은?",
    "why": "Margulis 보조정리는 유한 지수 멱영 부분군의 존재를 보장한다.",
    "choices": [
      "항상 자명함",
      "항상 자유군 랭크 2",
      "가상 멱영성",
      "항상 유한함"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt14.benedetti.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 쌍곡 3차원 다양체에서 충분히 작은 Margulis 두께 기준에 대한 얇은 부분의 연결 성분은?",
    "why": "콤팩트성은 첨점을 배제하고 얇은 성분은 짧은 닫힌 측지선 주변의 관이다.",
    "choices": [
      "Margulis 관",
      "랭크 2 첨점",
      "쌍곡 공간 전체",
      "측지 평면 전체"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt14.benedetti.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비자명한 포물형 등거리사상의 쌍곡 공간 내부 변위의 하한은?",
    "why": "포물형 원소는 내부 고정점이 없지만 무한원 고정점을 향하면 변위가 0에 접근한다.",
    "choices": [
      "항상 1",
      "양의 최소값",
      "무한대",
      "0 (달성되지 않음)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt14.benedetti.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "짧은 닫힌 측지선 하나에 관한 \\(3\\)차원 Margulis 관의 닫힌 고체 원환면 경계 \\(T^2\\)를 생각하자. 이 경계의 자오선과 경도를 각각 관 안의 첫 정수 호몰로지로 보낸다. 두 상이 생성하는 자유 아벨 부분군의 랭크는?",
    "why": "자오선은 관 안에서 원판을 경계로 하므로 영으로 가고, 경도는 중심 원의 호몰로지류를 생성한다. 따라서 랭크는 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt14.benedetti.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반공간의 곡률 \\(-1\\) 계량에서 수평 평행이동 격자 \\(\\mathbb Z^2\\)로 나눈 첨점을 생각하자. 높이 \\(1\\)과 높이 \\(2\\)의 두 원환면 단면에 유도된 내재 거리계량은 서로 등거리 동형이다.",
    "why": "높이 \\(t\\)의 수평 계량은 \\((dx^2+dy^2)/t^2\\)이므로 단면의 넓이는 \\(t^{-2}\\)이다. 두 높이의 넓이는 \\(1\\)과 \\(1/4\\)로 다르므로 등거리 동형일 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt14.benedetti.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 가향 쌍곡 3차원 다양체의 덮개변환군에서 같은 점을 Margulis 상수보다 작게 움직이는 두 비자명한 원소가 있다. 무엇이 반드시 성립하는가?",
    "why": "생성군은 가상 멱영이므로 초등군이다. 닫힌 다양체의 무비틀림 이산군에는 포물형 원소가 없으므로 이 부분군은 무한 순환군이다.",
    "choices": [
      "두 원소는 반드시 같다",
      "두 원소는 공통 원소의 거듭제곱이다",
      "두 원소는 자유군 랭크 2를 생성한다",
      "두 원소는 포물형이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt14.benedetti.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "충분히 작은 Margulis 기준을 사용하는 유한 부피의 비콤팩트 가향 쌍곡 3차원 다양체에서 얇은 성분의 기본군이 랭크 2 자유 아벨군이다. 이 성분에 대한 올바른 결론은?",
    "why": "충분히 작은 Margulis 기준에서 관의 기본군은 순환군이고 랭크 2인 경우는 토러스 첨점이다.",
    "choices": [
      "짧은 측지선의 관이다",
      "콤팩트 구면이다",
      "토러스 첨점이다",
      "기본군이 유한하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt14.benedetti.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반공간 모형에서 포물형 평행이동 \\(g(x,y,t)=(x+6,y,t)\\)을 생각하자. \\(\\cosh d(p,gp)=3\\)인 점의 높이 t는? 답은 정수로 입력하라.",
    "why": "거리 공식은 \\(\\cosh d=1+36/(2t^2)\\)이다. 따라서 \\(t^2=9\\)이고 높이는 양수이므로 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt14.benedetti.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반공간 모델에서 \\(p=(0,0,1)\\)이고, \\(\\Gamma\\)는 수평 평행이동 벡터 \\((2,0),(1,3)\\)이 생성하는 격자이다. \\(\\cosh d(p,gp)\\le6\\)을 만족하는 비항등원 \\(g\\in\\Gamma\\)는 몇 개인가? 답은 정수로 입력하라.",
    "why": "이동벡터는 \\((2m+n,3n)\\)이고 거리 조건은 \\((2m+n)^2+9n^2\\le10\\)과 동치이다. \\(n=0\\)이면 비항등 해는 \\(m=\\pm1\\) 두 개이다. \\(n=\\pm1\\)이면 각각 \\(2m+n=\\pm1\\)인 두 해가 있고, 그 밖의 \\(n\\)은 불가능하다. 따라서 총 \\(6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("benedetti-petronio",4,["gt14.benedetti.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt14.benedetti.ch03.q01",
  "gt14.benedetti.ch03.q02",
  "gt14.benedetti.ch03.q03",
  "gt14.benedetti.ch03.q04",
  "gt14.benedetti.ch03.q05",
  "gt14.benedetti.ch03.q06",
  "gt14.benedetti.ch03.q07",
  "gt14.benedetti.ch03.q08",
  "gt14.benedetti.ch03.q09",
  "gt14.benedetti.ch04.q01",
  "gt14.benedetti.ch04.q02",
  "gt14.benedetti.ch04.q03",
  "gt14.benedetti.ch04.q04",
  "gt14.benedetti.ch04.q05",
  "gt14.benedetti.ch04.q06",
  "gt14.benedetti.ch04.q07",
  "gt14.benedetti.ch04.q08",
  "gt14.benedetti.ch04.q09"
] });
