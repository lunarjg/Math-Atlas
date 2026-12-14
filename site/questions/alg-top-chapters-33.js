// Original bilingual chapter battles for dieck.
'use strict';
MA.challenge.registerTopic("at33.dieck.ch01",[
  {
    "id": "at33.dieck.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=\\{a,b,c\\}\\)의 위상이 \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)일 때 \\(\\overline{\\{b\\}}\\)는?",
    "why": "\\(b\\)를 포함하는 최소 닫힌집합은 \\(\\{b,c\\}\\)이다.",
    "choices": [
      "\\(\\{b\\}\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b,c\\}\\)",
      "\\(X\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at33.dieck.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,1]\\)의 두 끝점을 동일시한 몫공간은 무엇과 위상동형인가?",
    "why": "\\(t\\mapsto e^{2\\pi it}\\)가 유도하는 연속 전단사는 콤팩트 공간에서 하우스도르프 공간으로 가므로 위상동형이다.",
    "choices": [
      "닫힌 원판",
      "원",
      "실직선",
      "두 점 이산공간"
    ],
    "answerIndex": 1
  },
  {
    "id": "at33.dieck.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "6점 이산공간을 크기 2, 1, 3인 세 동치류로 나눈 몫공간의 열린집합 수는? 답은 정수로 입력하라.",
    "why": "몫은 3점 이산공간이므로 \\(2^3=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "at33.dieck.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(Y=[0,2]\\subset\\mathbb R\\)의 부분공간 위상에서 열린집합은?",
    "why": "\\([0,1)=Y\\cap(-1,1)\\)이다. 나머지는 내부점 1에서 열린 근방을 포함하지 않는다.",
    "choices": [
      "\\([0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\{1\\}\\)",
      "\\([1,2]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at33.dieck.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(q:\\mathbb R\\to[0,\\infty),\\ q(x)=x^2\\)는 표준 위상에 대해 몫사상이다.",
    "why": "연속 전사이고 연속 단면 \\(s(t)=\\sqrt t\\)가 있으므로 몫사상이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at33.dieck.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실직선의 모든 정수를 하나의 점으로 동일시한 몫을 \\(Y\\)라 하자. 다음 중 참인 것은?",
    "why": "정수 전체는 닫혀 있다. 정수가 아닌 두 점은 정수를 피하는 서로소 구간으로, 정수류와 다른 점은 그 점 주변의 작은 닫힌 구간의 내부와 그 닫힌 구간의 여집합을 이용해 분리할 수 있다. 따라서 하우스도르프이다. 몫은 비콤팩트이다: \\(x\\mapsto |x|\\sin^2(\\pi x)\\)가 유도하는 연속 실함수는 유계가 아니다.",
    "choices": [
      "이산공간이다",
      "콤팩트이다",
      "하우스도르프가 아니다",
      "하우스도르프이지만 콤팩트가 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at33.dieck.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{a,b,c,d\\}\\)에서 열린집합은 \\(a\\in U\\Rightarrow b\\in U\\), \\(c\\in U\\Rightarrow d\\in U\\)를 만족하는 집합이다. \\(b\\)와 \\(c\\)만 동일시한 몫의 열린집합 수는? 답은 정수로 입력하라.",
    "why": "몫에서 열린집합은 \\(a\\Rightarrow [b]=[c]\\Rightarrow d\\)를 만족한다. 가능한 집합은 공집합, 마지막 한 점, 마지막 두 점, 전체의 네 개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at33.dieck.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb R\\times\\{0,1\\}\\)에서 두 번째 인자는 이산공간이다. \\(x\\ne0\\)인 경우에만 \\((x,0)\\sim(x,1)\\)로 동일시한다. 몫에 대한 옳은 설명은?",
    "why": "각 동치류는 닫혀 있으므로 몫은 \\(T_1\\)이다. 두 원점의 모든 열린 근방은 충분히 작은 0 아닌 좌표의 동치류를 공통으로 포함하므로 하우스도르프가 아니다.",
    "choices": [
      "하우스도르프이다",
      "\\(T_1\\)이지만 하우스도르프가 아니다",
      "\\(T_1\\)이 아니다",
      "이산공간이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at33.dieck.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소인 길이가 양수인 세 닫힌 구간의 합에서 각 구간의 왼쪽 끝점들을 하나로 동일시하고, 첫째와 둘째 구간의 오른쪽 끝점도 서로 동일시한다. 그 몫에서 공통 왼쪽 끝점의 동치류를 제거하면 연결성분은 몇 개인가? 답은 정수로 입력하라.",
    "why": "첫째와 둘째의 남은 반열린 구간은 공통 오른쪽 끝점에서 만나 연결된다. 셋째는 이들과 분리된 연결 열린닫힌 부분공간이다. 따라서 2개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("dieck",1,["at33.dieck.ch01"]);
MA.challenge.registerTopic("at33.dieck.ch04",[
  {
    "id": "at33.dieck.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f,g:S^1\\to\\mathbb R^2\\)가 임의의 연속사상일 때 항상 \\(f\\)에서 \\(g\\)로 가는 호모토피를 주는 식은?",
    "why": "선형 보간은 연속이고 시간 0과 1에서 각각 원하는 사상이다.",
    "choices": [
      "\\(tf(x)\\)",
      "\\(f(x)+tg(x)\\)",
      "\\((1-t)f(x)+tg(x)\\)",
      "\\((1-t)g(x)+tf(x)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at33.dieck.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=\\mathbb R^2\\setminus\\{0\\}\\)에서 단위원으로의 강한 변형수축을 주는 호모토피는?",
    "why": "양의 스칼라 배율이므로 원점을 지나지 않고, 단위원 위에서는 항상 항등이다.",
    "choices": [
      "\\(H(x,t)=((1-t)+t/\\|x\\|)x\\)",
      "\\(H(x,t)=(1-t)x\\)",
      "\\(H(x,t)=tx/\\|x\\|\\)",
      "\\(H(x,t)=x/\\|x\\|\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at33.dieck.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X\\)가 서로소인 네 닫힌 원판의 위상적 합일 때, \\(X\\)와 호모토피 동치인 유한 이산공간의 점 개수는? 답은 정수로 입력하라.",
    "why": "각 원판을 중심으로 수축할 수 있고 호모토피 동치는 경로성분의 전단사를 유도한다. 따라서 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at33.dieck.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점이 0인 \\(\\mathbb R\\)에서 \\(f(x)=x\\), \\(g(x)=2x\\) 사이의 기점 고정 호모토피는?",
    "why": "\\((1+t)x\\)는 두 끝 사상을 연결하며 모든 시간에 0을 고정한다. 나머지는 기점 또는 끝 조건을 위반한다.",
    "choices": [
      "\\((1+t)x+t(1-t)\\)",
      "\\((1+t)x\\)",
      "\\((2-t)x\\)",
      "\\(x+t\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at33.dieck.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(S^1\\)의 서로 다른 두 점을 값으로 갖는 상수사상 \\(S^1\\to S^1\\)은 기점을 고정할 필요가 없다면 서로 호모토픽이다.",
    "why": "두 값을 잇는 경로를 \\(\\gamma\\)라 하면 \\(H(x,t)=\\gamma(t)\\)가 호모토피이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at33.dieck.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\subset X\\)이고 \\(H:X\\times I\\to Y\\)가 호모토피이다. \\(I=[0,1]\\)이다. \\(H\\)가 \\((X/A)\\times I\\) 위의 호모토피로 내려가기 위한 필요충분조건은?",
    "why": "각 시간에 \\(A\\) 위에서 상수여야 몫의 동치류에 대해 잘 정의된다. \\(I\\)가 국소콤팩트 하우스도르프이므로 몫사상과 \\(I\\)의 항등사상의 곱은 몫사상이며, 따라서 내려간 사상은 연속이다.",
    "choices": [
      "처음과 마지막 시간에만 A 위에서 상수이다",
      "모든 시간에 X 전체에서 상수이다",
      "A가 닫혀 있다",
      "각 시간에 A 위에서 상수이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at33.dieck.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구별되는 세 원의 위상적 합을 \\(X\\), \\(S^1\\sqcup\\{p\\}\\)를 \\(Y\\)라 하자. 정확히 원 하나를 \\(\\{p\\}\\)로 보내고, 나머지 두 원에서 \\(S^1\\)로 가는 사상의 차수가 각각 \\(\\{-1,0,1\\}\\)에 속하는 사상 \\(X\\to Y\\)의 비기점 호모토피류는 몇 개인가? 답은 정수로 입력하라.",
    "why": "호모토피 동안 각 원은 처음 택한 공역 성분 안에 머문다. 원 성분으로 가는 사상은 차수로 호모토피류를 분류한다. \\(p\\)로 갈 원을 세 가지 방법으로 택하고, 나머지 두 원의 차수를 독립적으로 세 가지씩 택하므로 \\(3\\cdot3^2=27\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "at33.dieck.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D^2\\)의 항등사상에서 상수사상으로 가는 호모토피가 모든 시간에 \\(S^1=\\partial D^2\\)를 자기 자신 안으로 보낼 수 있는가?",
    "why": "경계에 제한하면 차수 \\(1\\)인 \\(S^1\\)의 항등사상과 차수 \\(0\\)인 \\(S^1\\)로의 상수사상 사이의 호모토피를 얻게 된다. 차수는 호모토피 불변량이므로 불가능하다.",
    "choices": [
      "불가능하다. 경계에서 사상의 차수가 바뀌어야 한다.",
      "가능하다. 경계 위의 모든 사상은 경계 안에서 수축한다.",
      "가능하다. 원판의 수축은 항상 경계를 보존한다.",
      "불가능하다. 원판 자체가 수축 가능하지 않다."
    ],
    "answerIndex": 0
  },
  {
    "id": "at33.dieck.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 서로소인 두 닫힌 원판의 합이고 \\(Y\\)는 서로소인 세 닫힌 구간의 합이다. X의 첫째 원판 중심과 Y의 첫째 구간 왼쪽 끝점을 기점으로 삼는다. 기점 보존 사상의 기점 고정 호모토피류는 몇 개인가? 답은 정수로 입력하라.",
    "why": "첫째 원판은 첫째 구간으로 가야 한다. 둘째 원판은 세 구간 중 하나로 간다. 같은 성분 선택을 갖는 두 사상은 각 구간에서 선형 보간으로 기점을 고정하며 연결된다. 다른 선택은 시간 경로로 연결될 수 없다. 따라서 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("dieck",4,["at33.dieck.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at33.dieck.ch01.q01",
  "at33.dieck.ch01.q02",
  "at33.dieck.ch01.q03",
  "at33.dieck.ch01.q04",
  "at33.dieck.ch01.q05",
  "at33.dieck.ch01.q06",
  "at33.dieck.ch01.q07",
  "at33.dieck.ch01.q08",
  "at33.dieck.ch01.q09",
  "at33.dieck.ch04.q01",
  "at33.dieck.ch04.q02",
  "at33.dieck.ch04.q03",
  "at33.dieck.ch04.q04",
  "at33.dieck.ch04.q05",
  "at33.dieck.ch04.q06",
  "at33.dieck.ch04.q07",
  "at33.dieck.ch04.q08",
  "at33.dieck.ch04.q09"
] });
