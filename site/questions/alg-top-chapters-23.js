// Original bilingual chapter battles for lee-top.
'use strict';
MA.challenge.registerTopic("at23.lee.ch04",[
  {
    "id": "at23.lee.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=[0,1]\\cup[2,3]\\)에서 연결 성분인 것은?",
    "why": "두 구간은 각각 연결이고 서로 열린닫힌 집합으로 분리된다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\([2,3]\\)",
      "\\(\\{1,2\\}\\)",
      "\\(X\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at23.lee.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,1]\\)의 양 끝점을 동일시한 몫공간에 반드시 성립하는 것은?",
    "why": "몫사상은 연속 전사이므로 콤팩트성과 연결성을 보존한다.",
    "choices": [
      "비콤팩트이다",
      "비연결이다",
      "콤팩트이고 연결이다",
      "이산공간이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "at23.lee.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R\\setminus\\{-4,0,2,7\\}\\)의 연결 성분 수를 구하라. 답은 정수로 입력하라.",
    "why": "서로 다른 네 점을 제거하면 다섯 열린 구간이 남는다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at23.lee.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K\\subset\\mathbb R^2\\)가 콤팩트일 때 반드시 콤팩트인 집합은?",
    "why": "좌표 사영은 연속이므로 콤팩트 집합의 상은 콤팩트이다. 둘째와 셋째 집합은 유계가 아니고, \\(K=\\{(0,0)\\}\\)이면 넷째 집합은 닫혀 있지 않다.",
    "choices": [
      "첫째 좌표 사영의 상",
      "\\(\\mathbb R^2\\setminus K\\)",
      "\\(K\\cup\\mathbb R\\times\\{0\\}\\)",
      "\\(K\\cup(0,1)^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at23.lee.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비어 있지 않은 연결 공간에서 이산공간으로 가는 모든 연속함수는 상수함수이다.",
    "why": "연속상은 연결이고 이산공간의 비어 있지 않은 연결 부분집합은 한 점이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at23.lee.ch04.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\{(x,\\sin(1/x)):0<x\\le1\\}\\), \\(X=\\overline G\\subset\\mathbb R^2\\)이다. 옳은 것은?",
    "why": "\\(G\\)는 구간의 연속상이므로 연결이고, 그 폐포 \\(X\\)도 연결이며 닫히고 유계이므로 콤팩트이다. 수직 선분에서 그래프로 가는 경로에서 첫째 좌표가 마지막으로 0인 시각을 잡으면, 그 직후의 아무리 짧은 시간 구간에도 첫째 좌표가 충분히 작은 모든 양수를 지난다. 따라서 둘째 좌표가 그 시각에 임의로 가까이에서 \\(1\\)과 \\(-1\\)을 모두 취해 연속성에 모순된다.",
    "choices": [
      "비연결이고 콤팩트이다",
      "경로연결이고 비콤팩트이다",
      "경로연결이고 콤팩트이다",
      "연결이고 콤팩트이지만 경로연결은 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at23.lee.ch04.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 구간 6개의 위상합에서 각 쌍 \\((1,2),(2,3),(3,1),(4,5)\\)에 대해 두 구간의 끝점을 하나씩 골라 서로 동일시한다. 이 네 동일시가 생성하는 동치관계로 몫을 취한다. 몫공간의 연결 성분 수는? 답은 정수로 입력하라.",
    "why": "각 구간의 상은 연결이며 네 동일시는 \\(\\{1,2,3\\},\\{4,5\\},\\{6\\}\\) 각각의 상을 연결로 만든다. 서로 다른 묶음 사이에는 동일시가 없으므로 각 묶음의 원상은 열린닫힌 집합인 구간들의 합이다. 따라서 세 묶음의 상이 정확히 연결 성분이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at23.lee.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 공간 \\(X\\)에서 하우스도르프 공간 \\(Y\\)로 가는 연속 전사 \\(f\\)가 있다. 반드시 옳은 것은?",
    "why": "닫힌 부분집합은 콤팩트이고 그 상은 하우스도르프 공간에서 닫혀 있다. 따라서 닫힌 연속 전사는 몫사상이다.",
    "choices": [
      "항상 단사이다",
      "항상 몫사상이다",
      "항상 열린 사상이다",
      "정의역은 반드시 하우스도르프이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at23.lee.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=[0,10]\\)에서 \\(A=[1,2]\\cup[4,5]\\cup[7,8]\\) 전체를 한 점 \\(p\\)로 축약한다. 몫공간에서 \\(p\\)를 제거한 공간의 연결 성분 수는? 답은 정수로 입력하라.",
    "why": "\\(X\\setminus A\\)는 열린 포화 부분집합이고 몫사상의 제한은 위상동형이다. 남는 구간은 \\([0,1),(2,4),(5,7),(8,10]\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lee-top",4,["at23.lee.ch04"]);
MA.challenge.registerTopic("at23.lee.ch08",[
  {
    "id": "at23.lee.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(p(t)=e^{2\\pi it}\\)에 대해 경로 \\(\\gamma(s)=e^{2\\pi i(2s+1/4)}\\), \\(0\\le s\\le1\\), 의 시작값이 \\(5/4\\)인 올리기는?",
    "why": "지수의 차이가 정수 1인 올리기가 시작값을 만족하며 올리기의 유일성이 적용된다.",
    "choices": [
      "\\(2s+1/4\\)",
      "\\(s+5/4\\)",
      "\\(2s+5/4\\)",
      "\\(-2s+5/4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at23.lee.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "루프 \\(\\gamma(t)=e^{2\\pi i(3t^2-5t)}\\), \\(0\\le t\\le1\\), 의 반시계 방향을 양으로 하는 감김수를 구하라. 답은 정수로 입력하라.",
    "why": "실수 올리기의 끝값에서 시작값을 빼면 \\(3-5=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "at23.lee.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원에서 한 점을 제거한 부분공간에 상이 포함되는 루프의 감김수는?",
    "why": "한 점을 제거한 원은 열린 구간과 위상동형이므로 연속 실수 각도를 선택할 수 있다. 루프의 각도 시작값과 끝값은 같다.",
    "choices": [
      "0",
      "1",
      "-1",
      "루프에 따라 임의의 정수"
    ],
    "answerIndex": 0
  },
  {
    "id": "at23.lee.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 루프 \\(\\alpha,\\beta\\)가 같은 기점을 갖고 감김수가 각각 4와 -1이다. \\(\\alpha*\\beta^{-1}\\)의 감김수는?",
    "why": "역경로는 감김수의 부호를 바꾸고 이어붙이기는 감김수를 더한다. 따라서 \\(4+1=5\\)이다.",
    "choices": [
      "3",
      "-5",
      "-3",
      "5"
    ],
    "answerIndex": 3
  },
  {
    "id": "at23.lee.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p(t)=e^{2\\pi it}\\)에 대한 원 위 경로의 두 실수 올리기의 차이는 항상 일정한 정수이다.",
    "why": "차이는 연속 정수값 함수이고 경로의 정의역은 연결이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at23.lee.ch08.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:S^1\\to S^1\\)가 연속이고 \\(f(z)\\ne -z\\)를 모든 \\(z\\)에서 만족한다. 반드시 옳은 것은?",
    "why": "\\((1-t)z+tf(z)\\)는 영이 아니므로 이를 절댓값으로 나누면 항등사상에서 \\(f\\)로 가는 호모토피를 얻는다. 따라서 차수는 1이다.",
    "choices": [
      "차수는 0이다",
      "차수는 1이다",
      "반드시 단사이다",
      "반드시 항등사상이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at23.lee.ch08.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma(t)=e^{2\\pi i(2t+\\sin(2\\pi t))}\\)이다. \\(\\eta(0)=1\\)이고 \\(\\eta(t)^3=\\gamma(t)^6\\)인 연속 경로 \\(\\eta:[0,1]\\to S^1\\)의 감김수는? 답은 정수로 입력하라.",
    "why": "\\(\\eta/\\gamma^2\\)는 세제곱근 단위근 집합에 값을 갖는 연속함수이고 시작값은 1이다. 연결성으로 항상 1이다. 따라서 \\(\\eta=\\gamma^2\\)는 루프이며 감김수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at23.lee.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속사상 \\(f:D^2\\to S^1\\)의 경계 제한이 \\(z\\mapsto z^m\\)이다. 가능한 모든 정수 \\(m\\)으로 이루어진 집합은?",
    "why": "원판에서 경계 루프를 중심으로 수축한 뒤 \\(f\\)를 합성하면 경계상의 루프는 영호모토픽이다. 감김수는 \\(m\\)이므로 0이어야 하고 상수사상으로 실현된다.",
    "choices": [
      "모든 정수의 집합",
      "짝수의 집합",
      "\\(\\{0\\}\\)",
      "양의 정수의 집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "at23.lee.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면의 루프 \\(\\gamma(t)=2e^{2\\pi it}+e^{-4\\pi it}\\), \\(0\\le t\\le1\\), 의 원점에 대한 감김수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(H(s,t)=2e^{2\\pi it}+se^{-4\\pi it}\\)는 \\(0\\le s\\le1\\)에서 절댓값이 적어도 1이다. 원점을 피하는 호모토피이므로 정규화한 루프의 감김수는 반지름 2인 원의 감김수 1과 같다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("lee-top",8,["at23.lee.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at23.lee.ch04.q01",
  "at23.lee.ch04.q02",
  "at23.lee.ch04.q03",
  "at23.lee.ch04.q04",
  "at23.lee.ch04.q05",
  "at23.lee.ch04.q06",
  "at23.lee.ch04.q07",
  "at23.lee.ch04.q08",
  "at23.lee.ch04.q09",
  "at23.lee.ch08.q01",
  "at23.lee.ch08.q02",
  "at23.lee.ch08.q03",
  "at23.lee.ch08.q04",
  "at23.lee.ch08.q05",
  "at23.lee.ch08.q06",
  "at23.lee.ch08.q07",
  "at23.lee.ch08.q08",
  "at23.lee.ch08.q09"
] });
