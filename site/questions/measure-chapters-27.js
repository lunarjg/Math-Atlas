// Original bilingual chapter battles for royden.
'use strict';
MA.challenge.registerTopic("mt27.royden.ch11",[
  {
    "id": "mt27.royden.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 직선에서 \\(A=(0,1)\\cap\\mathbb Q\\)의 폐포는?",
    "why": "유리수의 조밀성으로 양 끝점을 포함한 닫힌 구간이다.",
    "choices": [
      "\\((0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\mathbb R\\)",
      "\\(A\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt27.royden.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무한 집합에 여유한 위상을 주었다. 서로 다른 두 점에 대한 설명 중 옳은 것은?",
    "why": "한 점을 제외한 집합은 열리지만 두 비어 있지 않은 열린집합은 항상 만난다.",
    "choices": [
      "분리할 열린집합이 전혀 없다",
      "서로소 열린 근방이 존재한다",
      "각 점을 포함하고 다른 점을 제외하는 열린집합이 존재하지만 서로소 열린 근방은 없다",
      "모든 한원소 집합이 열린다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt27.royden.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\{a,b,c\\}\\), \\(\\tau=\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)에서 \\(\\{b\\}\\)의 폐포는?",
    "why": "닫힌집합 중 b를 포함하는 최소 집합은 b,c로 이루어진다.",
    "choices": [
      "\\(\\{b,c\\}\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b\\}\\)",
      "\\(X\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt27.royden.ch11.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "이산 위상을 가진 4원소 집합의 열린집합 수는? 답은 정수로 입력하라.",
    "why": "모든 부분집합이 열리므로 \\(2^4=16\\).",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "mt27.royden.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 직선에서 \\(A=[0,2)\\cup\\{3,5\\}\\)의 경계점 수는? 답은 정수로 입력하라.",
    "why": "폐포에서 내부를 빼면 \\(\\{0,2,3,5\\}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "mt27.royden.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 직선에서 모든 정수를 하나의 점으로 식별한 몫공간에 대해 옳은 것은?",
    "why": "정수 집합은 닫혀 있어 몫은 T1이다. 정수가 아닌 점 주위에 정수를 피하는 닫힌 구간을 잡으면 그 내부와 구간의 여집합이 포화 열린 분리 근방을 준다. 몫은 비콤팩트이다: 정수에서 0이고 각 구간 중앙에서 높이가 무한히 증가하는 연속 삼각형 함수가 몫으로 내려간다.",
    "choices": [
      "T1이 아니다",
      "하우스도르프이지만 콤팩트하지 않다",
      "콤팩트 하우스도르프이다",
      "T1이지만 하우스도르프가 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt27.royden.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 집합 \\(X,Y\\)에 여유한 위상을 준다. 비상수 함수 \\(f:X\\to Y\\)가 연속일 필요충분조건은?",
    "why": "각 한원소 집합의 역상은 연속성이 있으면 닫힌 진부분집합이라 유한하다. 역으로 유한 집합의 역상이 유한 개의 유한한 섬유의 합집합이면 닫혀 있다.",
    "choices": [
      "단사이다.",
      "전사이다.",
      "상이 유한하다.",
      "모든 섬유가 유한하다."
    ],
    "answerIndex": 3
  },
  {
    "id": "mt27.royden.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P=\\{a,b,c,d\\}\\)에 순서 관계 \\(a<b<d,\\ a<c<d\\)만 생성 관계로 주고 상집합을 열린집합으로 삼는다. 연속함수 \\(P\\to\\{0,1\\}\\)의 수는? 공역의 열린집합은 공집합, \\(\\{1\\}\\), 전체이다. 답은 정수로 입력하라.",
    "why": "1의 역상은 상집합이다. 가능한 것은 공집합, \\(\\{d\\},\\{b,d\\},\\{c,d\\},\\{b,c,d\\},P\\)로 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "mt27.royden.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 콤팩트 부분집합이 닫힌 공간은 반드시 하우스도르프이다.",
    "why": "비가산 집합의 여가산 위상이 반례이다. 무한 부분집합 K에서 서로 다른 점의 열을 골라 그 꼬리들의 여집합으로 K의 유한 부분덮개 없는 열린덮개를 만든다. 따라서 콤팩트 부분집합은 유한하여 닫히지만 비어 있지 않은 열린집합은 항상 만난다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("royden",11,["mt27.royden.ch11"]);
MA.challenge.registerTopic("mt27.royden.ch12",[
  {
    "id": "mt27.royden.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 공간에서 실수로 가는 연속함수의 상에 대해 반드시 옳은 것은?",
    "why": "연속상은 콤팩트이며 실수의 콤팩트 부분집합은 닫히고 유계이다.",
    "choices": [
      "닫히고 유계이다",
      "열리고 유계이다",
      "유한하다",
      "연결이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt27.royden.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]^{I}\\)에 곱위상을 준다. 임의의 지표집합 I에 대해 콤팩트성을 보장하는 정리는?",
    "why": "각 인자가 콤팩트이므로 Tychonoff 정리를 적용한다.",
    "choices": [
      "Baire 범주 정리",
      "Urysohn 보조정리",
      "Tychonoff 정리",
      "중간값 정리"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt27.royden.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 거리공간에서 가산 개의 조밀 열린집합의 교집합은 어떤 성질을 갖는가?",
    "why": "Baire 범주 정리에 의해 조밀하다.",
    "choices": [
      "항상 열린다",
      "조밀하다",
      "항상 닫힌다",
      "항상 공집합이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt27.royden.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\{0,1\\}^{\\mathbb N}\\)의 곱위상에서 처음 네 좌표 중 정확히 두 개가 1인 점들의 집합을 처음 네 좌표를 모두 고정하는 서로소 원통집합들로 분해한다. 원통집합 수는? 답은 정수로 입력하라.",
    "why": "1의 위치를 고르면 되므로 \\(\\binom42=6\\).",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "mt27.royden.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=[0,3]\\)에서 연속함수 \\(f:X\\to[0,1]\\)가 \\(f(0)=0,f(3)=1\\)을 만족한다. \\(f^{-1}(\\{1/4,1/2,3/4\\})\\)의 가능한 최소 원소 수는? 답은 정수로 입력하라.",
    "why": "중간값 정리로 세 값마다 적어도 한 점이 필요하며 \\(f(x)=x/3\\)에서 정확히 세 점이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mt27.royden.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb Q\\)에 보통의 위상을 준다. Baire 정리와 관련하여 옳은 설명은?",
    "why": "각 한원소 집합은 닫히고 내부가 비어 있다. 그 여집합들은 조밀 열린집합이지만 전체 교집합은 공집합이다. 따라서 이 위상을 유도하는 완비 거리는 존재하지 않는다.",
    "choices": [
      "보통 거리는 완비이다",
      "다른 완비 거리가 반드시 존재한다",
      "이 위상을 유도하는 완비 거리는 존재하지 않는다",
      "유리수는 국소 콤팩트이므로 Baire 공간이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt27.royden.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 콤팩트 하우스도르프 공간이고 \\(A,B\\)는 서로소 닫힌집합이다. 반드시 성립하는 것은?",
    "why": "콤팩트 하우스도르프 공간은 정규이고 Urysohn 보조정리를 적용할 수 있다. 연결 공간에서는 비상수 이산값 연속함수가 불가능하다.",
    "choices": [
      "연속 \\(f:X\\to[0,1]\\)로 A에서 0, B에서 1을 얻을 수 있다",
      "항상 A와 B를 분리하는 열린 동시에 닫힌 집합이 있다",
      "A와 B는 반드시 열린다",
      "X는 반드시 거리화 가능하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt27.royden.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{0,1\\}^{\\mathbb N}\\)에 거리 \\(d(x,y)=\\sum_{n\\ge1}2^{-n}|x_n-y_n|\\)를 준다. \\(X\\)를 덮는 반지름 \\(1/16\\)의 열린 공은 최소 몇 개 필요한가? 답은 정수로 입력하라.",
    "why": "각 공은 앞 네 좌표가 중심과 같은 원통 안에 있고, 그 안에서 중심의 꼬리를 완전히 뒤집은 점 하나만 빠진다. 빠진 점까지 덮으려면 원통마다 공이 두 개 필요하고 서로 다른 중심을 택하면 충분하다. 원통은 \\(16\\)개이므로 답은 \\(32\\)이다.",
    "written": {
      "type": "integer",
      "expected": "32"
    }
  },
  {
    "id": "mt27.royden.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 콤팩트 하우스도르프 공간들의 곱에서 각 인자의 조밀 열린집합들의 곱은 항상 조밀 열린집합이다.",
    "why": "\\([0,1]^{\\mathbb N}\\)에서 각 인자의 \\((0,1)\\)을 택한다. 곱은 조밀하지만 기본 열린집합은 유한 좌표만 제한하므로 내부가 비어 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("royden",12,["mt27.royden.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt27.royden.ch11.q01",
  "mt27.royden.ch11.q02",
  "mt27.royden.ch11.q03",
  "mt27.royden.ch11.q04",
  "mt27.royden.ch11.q05",
  "mt27.royden.ch11.q06",
  "mt27.royden.ch11.q07",
  "mt27.royden.ch11.q08",
  "mt27.royden.ch11.q09",
  "mt27.royden.ch12.q01",
  "mt27.royden.ch12.q02",
  "mt27.royden.ch12.q03",
  "mt27.royden.ch12.q04",
  "mt27.royden.ch12.q05",
  "mt27.royden.ch12.q06",
  "mt27.royden.ch12.q07",
  "mt27.royden.ch12.q08",
  "mt27.royden.ch12.q09"
] });
