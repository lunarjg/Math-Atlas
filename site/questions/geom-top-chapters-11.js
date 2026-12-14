// Original bilingual chapter battles for thurston-3dgt.
'use strict';
MA.challenge.registerTopic("gt11.thurston.ch03",[
  {
    "id": "gt11.thurston.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 유클리드 평면에서 정수 평행이동군 \\(\\mathbb Z^2\\)의 몫은?",
    "why": "정사각형의 마주 보는 변을 같은 방향으로 붙이면 토러스이다.",
    "choices": [
      "구면",
      "토러스",
      "원통",
      "뫼비우스 띠"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt11.thurston.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 연결 평탄 리만 다양체의 보편 덮개는 무엇인가?",
    "why": "덮개도 완비이고 단일연결이며 곡률이 0이므로 유클리드 공간이다.",
    "choices": [
      "항상 구면",
      "항상 쌍곡 공간",
      "같은 차원의 유클리드 공간",
      "항상 콤팩트 공간"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt11.thurston.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^3\\)의 표준 둥근 계량에서 대척점 사상으로 생성된 군의 몫은?",
    "why": "대척점 사상은 고정점 없는 등거리 involution이며 몫은 실사영 3차원 공간이다.",
    "choices": [
      "\\(\\mathbb{RP}^3\\)",
      "\\(S^2\\)",
      "\\(T^3\\)",
      "\\(S^2\\times S^1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt11.thurston.ch03.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 평면에서 \\(g(x,y)=(x+1,-y)\\), \\(h(x,y)=(x,y+1)\\)로 생성된 군의 몫에 대한 설명은?",
    "why": "모든 원소는 \\(g^mh^n\\) 꼴이다. 고정점이 있으려면 먼저 \\(m=0\\), 다음 \\(n=0\\)이어야 한다. 평행이동 부분군은 지수 2의 격자이고 g는 방향을 뒤집으므로 몫은 콤팩트 비가향 평탄 곡면인 클라인 병이다.",
    "choices": [
      "고정점 때문에 다양체가 아니다",
      "비콤팩트 원통이다",
      "가향 토러스이다",
      "클라인 병이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt11.thurston.ch03.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 쌍곡 평면의 연결 열린 부분집합 \\(U\\)에 유도 계량을 준다. U가 완비이고 비어 있지 않다면 반드시 성립하는 것은?",
    "why": "포함 사상은 국소 등거리 사상이다. 완비 연결 정의역에서 연결 대상으로 가는 국소 등거리 사상은 덮개이므로 전사이다. 따라서 U는 전체 평면이다.",
    "choices": [
      "U는 반드시 콤팩트하다",
      "U는 전체 쌍곡 평면이다",
      "U는 진부분집합인 원판일 수 있다",
      "U의 곡률은 0이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt11.thurston.ch03.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면에서 평행이동 \\((x,y)\\mapsto(x+6,y)\\)으로 생성된 군으로 나눈 평탄한 원기둥을 생각하자. 한 점에서 출발하는 길이 \\(r\\) 미만의 접벡터들 위에서 지수사상이 단사인 반지름 \\(r\\)의 최댓값을 구하라. 답은 정수로 입력하라.",
    "why": "접벡터 두 개의 끝점은 그 차이가 영이 아닌 \\((6m,0)\\), \\(m\\in\\mathbb Z\\)일 때에만 몫에서 동일시된다. 길이 \\(3\\) 미만인 두 벡터의 차이는 길이 \\(6\\) 미만이지만, \\(r>3\\)이면 \\((3,0)\\)과 \\((-3,0)\\)이 모두 허용되어 같은 점으로 간다. 최댓값은 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt11.thurston.ch03.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^3\\)에서 벡터 \\((2,0,0),(1,3,0),(0,1,4)\\)가 생성하는 평행이동 격자의 몫 부피는? 답은 정수로 입력하라.",
    "why": "기본 평행육면체의 부피는 행렬식의 절댓값인 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "gt11.thurston.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡률 \\(-1\\)인 닫힌 가향 종수 3 곡면이 연결된 5겹 비분기 덮개를 갖는다. 유도 계량을 준 덮개 곡면의 종수는? 답은 정수로 입력하라.",
    "why": "덮개는 가향이고 면적은 5배이다. Gauss–Bonnet에 의해 오일러 지표도 5배이므로 \\(2-2g=5(-4)=-20\\), 따라서 \\(g=11\\).",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "gt11.thurston.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률이 항상 \\(1\\)인 콤팩트 연결 \\(3\\)-차원 리만 다양체의 리만 보편덮개는 콤팩트하다.",
    "why": "올린 계량은 완비이고 보편덮개의 단면곡률도 \\(1\\)이다. 완비이고 단일연결이며 단면곡률이 \\(1\\)인 \\(3\\)-차원 공간형은 표준 구면 \\(S^3\\)과 등거리이므로 콤팩트하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("thurston-3dgt",3,["gt11.thurston.ch03"]);
MA.challenge.registerTopic("gt11.thurston.ch04",[
  {
    "id": "gt11.thurston.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R\\)에 정수 평행이동군이 작용할 때 0의 안정자는?",
    "why": "0을 고정하는 평행이동은 항등원뿐이다.",
    "choices": [
      "자명군",
      "전체 정수군",
      "짝수 정수군",
      "무한 순환군"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt11.thurston.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "쌍곡 평면의 등거리군의 이산 부분군에서 내부 점의 안정자는 어떤 성질을 갖는가?",
    "why": "점 안정자는 콤팩트 직교군과 동형인 군의 닫힌 이산 부분군이므로 유한하다.",
    "choices": [
      "항상 무한",
      "항상 자명",
      "유한",
      "항상 위수 2"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt11.thurston.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)의 평행이동군 중 벡터 \\((1,0),(\\sqrt2,0)\\)로 생성된 부분군은?",
    "why": "무리수의 정수배를 정수로 근사하면 0에 수렴하는 비영 평행이동이 존재한다.",
    "choices": [
      "유한군",
      "이산군이 아니다",
      "평면 전체의 격자",
      "위수 2의 군"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt11.thurston.ch04.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 \\(a(z)=2z\\), \\(b(z)=z+1\\)로 생성된 쌍곡 등거리군에 대한 설명은?",
    "why": "\\(a^{-n}ba^n(z)=z+2^{-n}\\)은 서로 다른 비항등원이며 항등원으로 수렴한다. 따라서 이산군이 아니다.",
    "choices": [
      "두 생성원이 이산 순환군을 생성하므로 전체도 이산이다",
      "유한군이다",
      "자유롭게 작용하므로 반드시 이산이다",
      "이산군이 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt11.thurston.ch04.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Gamma\\)가 쌍곡 평면 등거리군의 이산 부분군이다. \\(\\Gamma\\)의 작용이 자유로울 필요충분조건은?",
    "why": "점 안정자는 유한하므로 비자명 안정자는 유한 위수 원소를 포함한다. 역으로 유한 위수 등거리는 유한 궤도의 유일한 최소 포위구 중심을 고정한다. 따라서 무꼬임 조건과 동치이다.",
    "choices": [
      "무꼬임군이다",
      "가환군이다",
      "유한 생성군이다",
      "방향을 보존한다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt11.thurston.ch04.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정십이각형에서 서로 마주 보는 두 꼭짓점을 한 쌍으로 고정한다. 이 쌍을 그대로 보존하면서 두 꼭짓점을 서로 바꾸는 정십이각형의 회전은 몇 개인가? 답은 정수로 입력하라.",
    "why": "한 꼭짓점을 맞은편 꼭짓점으로 보내는 회전은 반 바퀴 회전 하나뿐이다. 그 회전은 맞은편 꼭짓점을 원래 꼭짓점으로 보내므로 답은 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt11.thurston.ch04.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z^2\\)의 부분군 \\(H=\\langle(2,0),(1,3)\\rangle\\)에 의한 몫에서 \\((0,1)+H\\)의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "\\((0,k)=s(2,0)+t(1,3)\\)라면 \\(2s+t=0\\), \\(k=3t\\)이다. 따라서 \\(t\\)는 짝수이며 가능한 최소 양의 \\(k\\)는 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt11.thurston.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "방향 보존 정육면체 회전군 G가 서로 다른 두 면의 순서쌍에 대각 작용한다. 이 작용의 궤도 개수는? 답은 정수로 입력하라.",
    "why": "G는 첫째 면에 추이적으로 작용하므로 순서쌍의 궤도는 첫째 면을 고정한 안정자 H의 나머지 면 궤도와 일대일 대응한다. H는 네 회전으로 이루어져 반대 면을 고정하고 인접한 네 면을 순환시킨다. 따라서 2개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt11.thurston.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡 평면에 자유롭고 적절히 불연속적으로 작용하는 등거리군은 반드시 콤팩트 몫을 갖는다.",
    "why": "상반평면에서 z를 z+1로 보내는 평행이동의 순환군은 자유롭고 적절히 불연속적으로 작용한다. 높이 함수는 몫에서 잘 정의되고 위로 유계가 아니므로 몫은 비콤팩트이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("thurston-3dgt",4,["gt11.thurston.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt11.thurston.ch03.q01",
  "gt11.thurston.ch03.q02",
  "gt11.thurston.ch03.q03",
  "gt11.thurston.ch03.q04",
  "gt11.thurston.ch03.q05",
  "gt11.thurston.ch03.q06",
  "gt11.thurston.ch03.q07",
  "gt11.thurston.ch03.q08",
  "gt11.thurston.ch03.q09",
  "gt11.thurston.ch04.q01",
  "gt11.thurston.ch04.q02",
  "gt11.thurston.ch04.q03",
  "gt11.thurston.ch04.q04",
  "gt11.thurston.ch04.q05",
  "gt11.thurston.ch04.q06",
  "gt11.thurston.ch04.q07",
  "gt11.thurston.ch04.q08",
  "gt11.thurston.ch04.q09"
] });
