// Original bilingual chapter battles for robinson.
'use strict';
MA.challenge.registerTopic("gt01.robinson.ch07",[
  {
    "id": "gt01.robinson.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "오른쪽 순열부터 적용할 때 \\((12)(23)\\)은?",
    "why": "\\(1\\mapsto2\\mapsto3\\mapsto1\\)인 순환이다.",
    "choices": [
      "\\((132)\\)",
      "\\((123)\\)",
      "\\((13)\\)",
      "\\((23)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.robinson.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\langle(123)(45)\\rangle\\)이 여섯 점에 작용한다. 궤도 수는? 답은 정수로 입력하라.",
    "why": "궤도는 \\(\\{1,2,3\\},\\{4,5\\},\\{6\\}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt01.robinson.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정사각형의 꼭짓점에 작용하는 위수 8의 이면체군에서 두 점짜리 블록은?",
    "why": "대각선의 양 끝점은 다른 대각선으로 옮겨지거나 그대로 유지된다.",
    "choices": [
      "인접한 두 꼭짓점",
      "임의의 두 꼭짓점",
      "마주 보는 두 꼭짓점",
      "그러한 블록은 없다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt01.robinson.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 60인 군이 12점에 추이적으로 작용한다. 점 안정자 위수는? 답은 정수로 입력하라.",
    "why": "궤도-안정자 정리로 \\(60/12=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt01.robinson.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부분군 \\(H\\le G\\)에 대한 왼쪽 잉여류 작용의 핵은?",
    "why": "모든 잉여류를 고정하는 원소는 모든 켤레 부분군에 속한다.",
    "choices": [
      "\\(\\bigcap_{g\\in G}gHg^{-1}\\)",
      "\\(N_G(H)\\)",
      "\\(H\\)",
      "\\(Z(G)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt01.robinson.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 추이적 작용에서 점 안정자가 극대 진부분군이다. 반드시 성립하는 것은?",
    "why": "점이 포함된 블록은 안정자와 전체 군 사이의 부분군에 대응하므로 비자명한 블록이 없다.",
    "choices": [
      "정칙 작용이다",
      "군이 단순하다",
      "2중 추이적이다",
      "원시 작용이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt01.robinson.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 충실 원시 순열군의 비자명 정규부분군에 대해 반드시 성립하는 것은?",
    "why": "정규부분군의 궤도는 블록계를 이루며, 충실성 때문에 모두 한 점일 수 없다.",
    "choices": [
      "항상 순환군이다",
      "추이적으로 작용한다",
      "항상 정칙 작용한다",
      "점 안정자에 포함된다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.robinson.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_5\\)가 서로 다른 두 점의 순서쌍에 자연스럽게 작용한다. \\((1,2)\\)의 안정자가 갖는 궤도는 몇 개인가? 답은 정수로 입력하라.",
    "why": "두 항이 모두 1 또는 2인 경우 두 궤도, 정확히 한 항만 1 또는 2인 경우 네 궤도, 두 항이 모두 나머지 세 점에서 오는 경우 한 궤도이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "gt01.robinson.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "충실한 추이적 작용의 차수가 소수이면 반드시 2중 추이적이다.",
    "why": "소수 \\(p>2\\)에 대해 \\(C_p\\)의 정칙 작용은 점 안정자가 자명하므로 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("robinson",7,["gt01.robinson.ch07"]);
MA.challenge.registerTopic("gt01.robinson.ch10",[
  {
    "id": "gt01.robinson.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 \\(G\\)와 부분군 \\(H\\)에 대한 표준 이송의 공역은?",
    "why": "이송은 잉여류 대표에서 얻은 인자들의 곱을 \\(H/[H,H]\\)에서 취한다.",
    "choices": [
      "\\(H/[H,H]\\)",
      "\\(G/H\\)",
      "\\(N_G(H)\\)",
      "\\([H,H]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt01.robinson.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=C_{15}=\\langle a\\rangle\\), \\(H=\\langle a^5\\rangle\\)이다. 이송 \\(V(a)\\)의 위수는? 답은 정수로 입력하라.",
    "why": "아벨군의 이송은 지수 거듭제곱이므로 \\(V(a)=a^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt01.robinson.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H\\le G\\)이고 \\(z\\in H\\cap Z(G)\\)이다. 이송 \\(V(z)\\)는?",
    "why": "모든 잉여류가 고정되고 각 인자는 \\(z\\)이다.",
    "choices": [
      "\\(z[H,H]\\)",
      "\\([H,H]\\)",
      "\\(z^{[G:H]}[H,H]\\)",
      "\\(z^{|H|}[H,H]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt01.robinson.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=S_3\\), \\(H=\\langle(12)\\rangle\\)이다. \\(|\\ker V|\\)는? 답은 정수로 입력하라.",
    "why": "\\((12)\\)의 왼쪽 잉여류 작용에는 고정점 하나와 길이 2의 순환 하나가 있다. 이송 인자는 각각 \\((12)\\)와 항등원이므로 전사이다. 핵의 위수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt01.robinson.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군의 Sylow \\(p\\)-부분군 \\(P\\)가 \\(Z(N_G(P))\\)에 포함된다. Burnside 정규 여부분군 정리의 결론은?",
    "why": "해당 가정은 정규 p-여부분군의 존재를 보장한다.",
    "choices": [
      "P가 반드시 정규이다",
      "정규 p-여부분군이 존재한다",
      "군이 반드시 아벨군이다",
      "군의 위수가 p의 거듭제곱이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt01.robinson.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=A_4\\), \\(P\\)는 Sylow 2-부분군이다. 이송 \\(G\\to P\\)가 자명한 이유는?",
    "why": "\\(P\\cong C_2^2\\)이고 \\(G/[G,G]\\cong C_3\\)이다. 이송은 아벨화를 경유하며 위수가 서로소인 군 사이의 준동형은 자명하다.",
    "choices": [
      "P가 정규이기 때문이다",
      "지수가 짝수이기 때문이다",
      "P가 비아벨군이기 때문이다",
      "아벨화와 P의 위수가 서로소이기 때문이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt01.robinson.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_4\\), \\(H=\\operatorname{Stab}_G(4)\\cong S_3\\)라 하자. 이송 \\(V:G\\to H/[H,H]\\)의 상의 위수는?",
    "why": "전치 하나는 네 잉여류 가운데 두 개를 고정한다. 두 고정 잉여류는 각각 \\(H\\)의 전치 인자를 내고, 길이 2의 궤도는 전치의 제곱을 내므로 이송값은 자명하다. 전치가 \\(G\\)를 생성하므로 상은 자명하다.",
    "choices": [
      "2",
      "3",
      "4",
      "1"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt01.robinson.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_7\\rtimes C_3\\)에서 생성원 \\(b\\)가 \\(a\\)를 \\(a^2\\)로 켤레시킨다. \\(H=\\langle a\\rangle\\)에 대한 이송의 핵 위수는? 답은 정수로 입력하라.",
    "why": "\\(a\\)의 이송은 세 고정 잉여류에서 \\(a^{1+2+4}=1\\)이다. \\(b\\)의 이송은 길이 3 순환에서 \\(b^3=1\\)이다. 따라서 핵은 전체 군이다.",
    "written": {
      "type": "integer",
      "expected": "21"
    }
  },
  {
    "id": "gt01.robinson.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군에서 Sylow 부분군이 아벨군이면 항상 정규 p-여부분군이 존재한다.",
    "why": "\\(S_3\\)의 Sylow 3-부분군은 순환군이지만 위수 2의 정규부분군은 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("robinson",10,["gt01.robinson.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt01.robinson.ch07.q01",
  "gt01.robinson.ch07.q02",
  "gt01.robinson.ch07.q03",
  "gt01.robinson.ch07.q04",
  "gt01.robinson.ch07.q05",
  "gt01.robinson.ch07.q06",
  "gt01.robinson.ch07.q07",
  "gt01.robinson.ch07.q08",
  "gt01.robinson.ch07.q09",
  "gt01.robinson.ch10.q01",
  "gt01.robinson.ch10.q02",
  "gt01.robinson.ch10.q03",
  "gt01.robinson.ch10.q04",
  "gt01.robinson.ch10.q05",
  "gt01.robinson.ch10.q06",
  "gt01.robinson.ch10.q07",
  "gt01.robinson.ch10.q08",
  "gt01.robinson.ch10.q09"
] });
