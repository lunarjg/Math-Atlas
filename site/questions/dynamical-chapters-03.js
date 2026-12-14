// Original bilingual chapter battles for devaney-chaos.
'use strict';
MA.challenge.registerTopic("dy03.devaney.ch07",[
  {
    "id": "dy03.devaney.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "위상 켤레를 정의하는 조건은?",
    "why": "위상동형사상은 동역학의 합성 순서를 보존해야 한다.",
    "choices": [
      "연속 전사만 존재",
      "위상동형사상 \\(h\\)가 \\(hf=gh\\)를 만족",
      "임의의 전단사 존재",
      "두 공간의 차원이 같음"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy03.devaney.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수에서 \\(f(x)=2x+3\\)을 \\(g(y)=2y\\)로 켤레시키는 평행이동은?",
    "why": "\\(h(x)=x+3\\)이면 \\(h(f(x))=2x+6=g(h(x))\\)이다.",
    "choices": [
      "\\(x-3\\)",
      "\\(x+1\\)",
      "\\(x+3\\)",
      "\\(x-1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy03.devaney.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 위에서 \\(f(x)=x^2\\)이고 위상동형 \\(h(x)=x-3\\)에 대해 \\(g=hfh^{-1}\\)라 하자. \\(g\\)로 \\(-2\\)에 가는 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(h^{-1}(-2)=1\\)의 \\(f\\)에 의한 원상은 \\(-1,1\\)이다. 여기에 일대일 대응인 \\(h\\)를 적용하면 원상 두 개를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dy03.devaney.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(h(x)=-x+4\\), \\(f(x)=x+7\\)이고 \\(g=hfh^{-1}\\)이다. \\(g(0)\\)은? 답은 정수로 입력하라.",
    "why": "\\(h^{-1}(0)=4\\), \\(f(4)=11\\), \\(h(11)=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "dy03.devaney.ch07.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반켤레를 연속 전사 \\(h\\)와 관계식 \\(hf=gh\\)로 정의하면, 모든 위상 켤레는 반켤레이다.",
    "why": "위상동형사상은 연속 전사이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy03.devaney.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 위의 \\(f(z)=z^2\\), \\(g(z)=z^3\\)에 대해 \\(hf=gh\\)인 위상동형사상이 존재할 수 없는 이유는?",
    "why": "고정점은 각각 \\(z=1\\)과 \\(z=\\pm1\\)이다. 켤레는 고정점 수를 보존한다.",
    "choices": [
      "둘 다 전사이기 때문",
      "둘 다 비단사이기 때문",
      "원이 콤팩트하기 때문",
      "고정점 수가 다르기 때문"
    ],
    "answerIndex": 3
  },
  {
    "id": "dy03.devaney.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 이산 공간에서 \\(f\\)는 길이 6인 한 순환이고 \\(g\\)는 길이 4인 한 순환이다. \\(f\\)에서 \\(g\\)로의 반켤레에 대한 판정은?",
    "why": "\\(f^6(x)=x\\)이면 \\(g^6(h(x))=h(x)\\)이어야 하지만 최소주기 4는 6을 나누지 않는다.",
    "choices": [
      "존재하지 않는다",
      "정확히 4개 존재한다",
      "정확히 6개 존재한다",
      "모든 전사가 반켤레이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy03.devaney.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{0,1\\}^{\\mathbb N}\\)에서 왼쪽 이동 \\(\\sigma\\)와 첫 기호를 지우는 사상 \\(h=\\sigma\\)를 생각하자. 옳은 것은?",
    "why": "\\(h\\)는 연속 전사이고 이동과 가환하지만, 첫 기호만 다른 두 점을 동일시한다.",
    "choices": [
      "켤레이지만 반켤레가 아니다",
      "반켤레이지만 켤레가 아니다",
      "전사가 아니다",
      "이동과 가환하지 않는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy03.devaney.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 순열 \\(f\\)는 길이 2, 3, 6인 순환을 각각 하나씩 가진다. \\(f^6\\)의 고정점 수에서 \\(f^2\\)와 \\(f^3\\)의 고정점 집합의 합집합 크기를 빼면? 답은 정수로 입력하라.",
    "why": "\\(f^6\\)은 11점을 고정하고 합집합은 길이 2, 3인 순환의 5점이다. 차는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("devaney-chaos",7,["dy03.devaney.ch07"]);
MA.challenge.registerTopic("dy03.devaney.ch08",[
  {
    "id": "dy03.devaney.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "위상적 전이성의 열린집합 정의는?",
    "why": "임의의 비어 있지 않은 열린집합 쌍 사이에 양의 반복으로 이동하는 점이 있어야 한다.",
    "choices": [
      "모든 점이 고정된다",
      "모든 궤도가 주기적이다",
      "임의의 비어 있지 않은 열린집합 \\(U,V\\)에 대해 어떤 \\(n\\ge1\\)에서 \\(f^n(U)\\cap V\\ne\\varnothing\\)",
      "모든 열린집합이 불변이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy03.devaney.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "한쪽 이진 전이동 공간에서 유한 단어로 시작하는 원통집합마다 주기점이 존재하는 이유는?",
    "why": "지정된 단어를 무한 반복하면 그 원통에 속하는 주기점이 된다.",
    "choices": [
      "지정 단어를 무한 반복할 수 있다",
      "모든 수열이 주기적이다",
      "모든 원통은 한 점이다",
      "이동은 항등사상이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy03.devaney.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X\\)가 서로소인 원 \\(C_1,C_2\\)의 합집합이고 한 사상이 두 원을 교환하지 않고 각각 무리각 회전시킨다. \\(C_1\\)에서 출발한 순방향 궤도는 몇 개의 연결 성분을 방문할 수 있는가? 답은 정수로 입력하라.",
    "why": "궤도는 불변인 \\(C_1\\)을 벗어나지 않으므로 한 연결 성분만 방문한다. 각 원에 조밀한 궤도가 있어도 합집합 위에서 전이적일 필요는 없다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dy03.devaney.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "이진 수열의 거리 \\(d(x,y)=2^{-k}\\)에서 \\(k\\)는 처음 다른 기호의 인덱스(0부터)이다. 처음 다른 인덱스가 9인 두 수열이 이동 후 처음 거리 1에 도달하는 반복 횟수는? 답은 정수로 입력하라.",
    "why": "9번 이동하면 처음 다른 기호가 인덱스 0에 온다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dy03.devaney.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 이산 공간의 한 순환 순열은 위상적으로 전이적이지만 초기조건에 민감하지 않다.",
    "why": "모든 점은 서로의 궤도에 속하지만 한 점만 포함하는 열린 근방에서는 다른 초기조건을 선택할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy03.devaney.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 위의 무리수 회전은 전이적이다. Devaney 혼돈이 아닌 이유를 가장 정확히 설명한 것은?",
    "why": "무리수 회전에는 주기점이 없고 표준 원 거리에서 등거리사상이므로 민감성도 없다.",
    "choices": [
      "전이성이 없기 때문",
      "연속성이 없기 때문",
      "주기점은 조밀하지만 민감성이 없기 때문",
      "주기점이 없고 민감성도 없기 때문"
    ],
    "answerIndex": 3
  },
  {
    "id": "dy03.devaney.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속 사상 \\(f\\)가 콤팩트 거리공간 \\(X\\)에서 전이적이고 주기점이 조밀하다. 연속 전사 반켤레 \\(h:X\\to Y\\)의 상 \\(Y\\)는 무한 거리공간이다. 유도된 연속 사상 \\(g\\)에 대해 옳은 것은?",
    "why": "열린집합의 역상으로 전이성이 내려가고 주기점의 상은 주기점이므로 조밀하다. 무한 거리공간에서 두 조건은 민감성을 함의한다.",
    "choices": [
      "전이성만 보장된다",
      "전이성, 조밀한 주기점, 민감성이 모두 성립한다",
      "주기점이 반드시 사라진다",
      "민감성은 반드시 실패한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy03.devaney.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속된 두 개의 1을 금지한 단방향 이진 부분 시프트에서, \\(101\\)로 시작하는 원통을 시프트해 \\(1001\\)로 시작하는 원통과 만나게 하는 최소 양의 횟수 \\(n\\)은?",
    "why": "\\(n=1\\)에서는 \\(101\\)의 두 번째 기호가 0이어서 겹치는 부분이 맞지 않는다. \\(n=2\\)에서는 공통 기호가 1이고 이어 붙인 \\(101001\\)은 허용된다. 뒤에 0을 계속 붙이면 원하는 점을 얻는다.",
    "choices": [
      "\\(n=1\\)",
      "\\(n=3\\)",
      "\\(n=2\\)",
      "그런 반복은 없다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dy03.devaney.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "인접한 두 1을 금지하는 한쪽 이진 부분이동에서 최소주기 4인 점의 수는? 답은 정수로 입력하라.",
    "why": "순환 경계까지 검사하면 길이 4 단어는 0000, 1000, 0100, 0010, 0001, 1010, 0101이다. 주기 1 또는 2인 세 단어를 제외하면 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("devaney-chaos",8,["dy03.devaney.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dy03.devaney.ch07.q01",
  "dy03.devaney.ch07.q02",
  "dy03.devaney.ch07.q03",
  "dy03.devaney.ch07.q04",
  "dy03.devaney.ch07.q05",
  "dy03.devaney.ch07.q06",
  "dy03.devaney.ch07.q07",
  "dy03.devaney.ch07.q08",
  "dy03.devaney.ch07.q09",
  "dy03.devaney.ch08.q01",
  "dy03.devaney.ch08.q02",
  "dy03.devaney.ch08.q03",
  "dy03.devaney.ch08.q04",
  "dy03.devaney.ch08.q05",
  "dy03.devaney.ch08.q06",
  "dy03.devaney.ch08.q07",
  "dy03.devaney.ch08.q08",
  "dy03.devaney.ch08.q09"
] });
