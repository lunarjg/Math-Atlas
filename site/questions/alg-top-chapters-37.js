// Original bilingual chapter battles for lee-top.
'use strict';
MA.challenge.registerTopic("at37.lee.ch01",[
  {
    "id": "at37.lee.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 점 집합에서 이산위상과 비이산위상 중 어느 것이 더 세밀한가?",
    "why": "이산위상은 모든 부분집합을 포함한다.",
    "choices": [
      "이산위상",
      "비이산위상",
      "둘이 같다",
      "비교 불가능"
    ],
    "answerIndex": 0
  },
  {
    "id": "at37.lee.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선의 표준위상에서 \\([0,1)\\)의 내부는?",
    "why": "0의 모든 열린 근방은 음수를 포함한다. 나머지 점은 내부점이다.",
    "choices": [
      "\\([0,1)\\)",
      "\\((0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at37.lee.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준위상의 실수선에서 이산위상의 실수선으로 가는 항등함수는?",
    "why": "한 점 집합의 역상은 표준위상에서 열리지 않는다.",
    "choices": [
      "위상동형",
      "연속이나 위상동형은 아님",
      "전단사이나 연속 아님",
      "단사 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "at37.lee.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=\\{a,b,c\\}\\)에서 \\(\\{a,b\\},\\{b,c\\}\\)를 열린집합으로 포함하는 가장 작은 위상에는 열린집합이 몇 개인가? 답은 정수로 입력하라.",
    "why": "교집합 \\(\\{b\\}\\)와 합집합 \\(X\\)도 열려야 한다. \\(\\varnothing,\\{b\\},\\{a,b\\},\\{b,c\\},X\\)는 위상을 이루므로 답은 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at37.lee.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 \\(A=(-2,0)\\cup(0,3)\\)의 경계점들의 합은? 답은 정수로 입력하라.",
    "why": "경계는 \\(\\{-2,0,3\\}\\)이므로 합은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at37.lee.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{a,b,c\\}\\)에서 \\(\\tau=\\{\\varnothing,X,\\{a\\},\\{a,b\\}\\}\\)이다. \\(\\overline{\\{b\\}}\\)는?",
    "why": "닫힌집합은 열린집합의 여집합이다. b를 포함하는 최소 닫힌집합은 \\(\\{b,c\\}\\)이다.",
    "choices": [
      "\\(\\{b\\}\\)",
      "\\(X\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b,c\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at37.lee.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준위상의 \\([0,1)\\)과 \\(S^1\\)이 위상동형이 아님을 보이는 올바른 논증은?",
    "why": "원은 콤팩트하지만 반열린 구간은 실수선에서 닫혀 있지 않아 콤팩트하지 않다.",
    "choices": [
      "둘의 기수가 다르다",
      "콤팩트성이 다르다",
      "둘의 연결성이 다르다",
      "둘의 Hausdorff 성질이 다르다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at37.lee.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{a,b,c\\}\\)의 위상이 \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)일 때 연속함수 \\(X\\to X\\)의 수는? 답은 정수로 입력하라.",
    "why": "열린집합의 역상이 초기구간이어야 하므로 a<b<c 순서에서 함수는 비감소여야 하고 그 역도 성립한다. 중복조합 \\(\\binom{5}{3}=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "at37.lee.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 위상의 합집합은 항상 위상이다.",
    "why": "세 점 집합에서 \\(\\{\\varnothing,X,\\{a\\}\\}\\)와 \\(\\{\\varnothing,X,\\{b\\}\\}\\)의 합집합은 \\(\\{a,b\\}\\)를 포함하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lee-top",1,["at37.lee.ch01"]);
MA.challenge.registerTopic("at37.lee.ch09",[
  {
    "id": "at37.lee.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)의 생성자는?",
    "why": "정수 k가 생성하는 부분군은 \\(k\\mathbb Z\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(2,-2\\)",
      "\\(1,-1\\)",
      "모든 정수"
    ],
    "answerIndex": 2
  },
  {
    "id": "at37.lee.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_3\\times C_2\\)가 \\(\\{1,2,3\\}\\)에 \\((\\sigma,h)\\cdot x=\\sigma(x)\\)로 작용한다. 이 작용의 핵은?",
    "why": "\\(S_3\\)의 표준 작용은 충실하고 둘째 인자는 아무 영향이 없다. 따라서 핵은 \\(\\{e\\}\\times C_2\\)이다.",
    "choices": [
      "\\(\\{e\\}\\times C_2\\)",
      "\\(S_3\\times\\{e\\}\\)",
      "\\(A_3\\times C_2\\)",
      "\\(\\{(e,e)\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at37.lee.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_3\\)에서 \\((12)\\)와 \\((23)\\)이 생성하는 부분군은?",
    "why": "두 인접 전치가 모든 순열을 생성한다.",
    "choices": [
      "\\(\\{e\\}\\)",
      "\\(A_3\\)",
      "\\(\\langle(12)\\rangle\\)",
      "\\(S_3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at37.lee.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덧셈군 \\(\\mathbb Z/18\\mathbb Z\\)에서 12의 위수는? 답은 정수로 입력하라.",
    "why": "\\(18/\\gcd(18,12)=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at37.lee.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_4\\)가 네 점에 자연스럽게 작용한다. 점 1의 안정자 크기는? 답은 정수로 입력하라.",
    "why": "나머지 세 점을 자유롭게 순열하므로 \\(3!=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at37.lee.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\mathbb Z/12\\mathbb Z\\)가 \\(X=\\mathbb Z/8\\mathbb Z\\)에 \\([g]\\cdot[x]=[x+kg]\\)로 작용하도록 하는 정수 k 중, 작용이 잘 정의되고 궤도 크기가 2인 것은? 주어진 선택지 중에서 고르라.",
    "why": "잘 정의되려면 \\(8\\mid12k\\), 궤도 크기는 \\(8/\\gcd(8,k)\\)이다. 따라서 k=4만 조건을 만족한다.",
    "choices": [
      "1",
      "2",
      "4",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "at37.lee.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군 G가 자기 자신에 켤레작용을 한다. 이 작용이 추이적일 필요충분조건은?",
    "why": "항등원의 궤도는 항등원 하나뿐이다. 추이적이면 G는 자명군이고 역도 성립한다.",
    "choices": [
      "G가 순환군",
      "G가 자명군",
      "G의 중심이 자명",
      "G가 비가환군"
    ],
    "answerIndex": 1
  },
  {
    "id": "at37.lee.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_4\\)가 \\(\\{1,2,3,4\\}\\)의 두 원소 부분집합들에 작용한다. 서로소인 두 부분집합을 각각 집합으로 고정하는 원소 수에서 두 부분집합을 서로 교환하는 원소 수를 뺀 값은? 답은 정수로 입력하라.",
    "why": "각각 고정하는 경우 \\(2!2!=4\\)개이고 교환하는 경우도 두 방향의 전단사를 독립 선택하여 4개이다. 차는 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "at37.lee.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군의 충실한 추이적 작용에서 모든 점의 안정자는 자명하다.",
    "why": "\\(S_3\\)의 세 점 자연작용은 충실하고 추이적이지만 각 안정자의 위수는 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lee-top",9,["at37.lee.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at37.lee.ch01.q01",
  "at37.lee.ch01.q02",
  "at37.lee.ch01.q03",
  "at37.lee.ch01.q04",
  "at37.lee.ch01.q05",
  "at37.lee.ch01.q06",
  "at37.lee.ch01.q07",
  "at37.lee.ch01.q08",
  "at37.lee.ch01.q09",
  "at37.lee.ch09.q01",
  "at37.lee.ch09.q02",
  "at37.lee.ch09.q03",
  "at37.lee.ch09.q04",
  "at37.lee.ch09.q05",
  "at37.lee.ch09.q06",
  "at37.lee.ch09.q07",
  "at37.lee.ch09.q08",
  "at37.lee.ch09.q09"
] });
