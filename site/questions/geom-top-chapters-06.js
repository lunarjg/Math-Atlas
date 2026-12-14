// Original bilingual chapter battles for hempel-3m.
'use strict';
MA.challenge.registerTopic("gt06.hempel.ch11",[
  {
    "id": "gt06.hempel.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군의 확대 \\(1\\to N\\to G\\to Q\\to1\\)에서 몫군 \\(G/N\\)은 무엇과 동형인가?",
    "why": "정확열에서 \\(N\\)은 전사 \\(G\\to Q\\)의 핵이므로 제1동형정리를 적용한다.",
    "choices": [
      "\\(N\\)",
      "\\(G\\)",
      "\\(Q\\)",
      "\\(N\\times Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt06.hempel.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분할 군 확대에서 항상 성립하는 것은?",
    "why": "준동형 단면은 반직접곱 분해를 준다.",
    "choices": [
      "직접곱이다",
      "반직접곱이다",
      "핵이 자명하다",
      "몫군이 유한하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt06.hempel.ch11.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정확열 \\(1\\to C_7\\to G\\to C_4\\to1\\)에서 군 \\(G\\)의 위수는? 답은 정수로 입력하라.",
    "why": "핵의 위수와 지표를 곱하면 28이다.",
    "written": {
      "type": "integer",
      "expected": "28"
    }
  },
  {
    "id": "gt06.hempel.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 가향 종수 3 곡면 위의 자명한 원다발 전체 공간의 첫 Betti 수는? 답은 정수로 입력하라.",
    "why": "곱 공간이므로 6+1=7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "gt06.hempel.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 공간 사이의 섬유화에 연속 단면이 있으면 기본군 위의 유도 사상도 준동형 단면을 갖는다.",
    "why": "단면의 상에 기점을 잡고 합성의 함자성을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt06.hempel.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구면 위의 주 원다발 \\(S^1\\to E\\to S^2\\)의 Euler 수가 \\(4\\)이다. 섬유를 포함하여 유도한 \\(\\pi_1(S^1)\\to\\pi_1(E)\\)의 핵과 상은 각각 무엇인가?",
    "why": "호모토피 정확열에서 경계 사상 \\(\\pi_2(S^2)\\to\\pi_1(S^1)\\)은 부호를 제외하면 \\(4\\)배 사상이다. \\(\\pi_1(S^2)=0\\)이므로 포함 유도 사상은 전사이고 핵은 \\(4\\mathbb Z\\), 상은 \\(C_4\\)이다.",
    "choices": [
      "\\(\\{0\\}\\), \\(\\mathbb Z\\)",
      "\\(4\\mathbb Z\\), \\(\\mathbb Z\\)",
      "\\(\\mathbb Z\\), \\(\\{0\\}\\)",
      "\\(4\\mathbb Z\\), \\(C_4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt06.hempel.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle a,t\\mid tat^{-1}=a^{-1}\\rangle\\)에서 \\(a\\mapsto0,t\\mapsto1\\)로 정의된 정수군 몫에 대한 설명은?",
    "why": "\\(t\\)의 거듭제곱이 단면을 준다. 반직접곱 \\(\\mathbb Z\\rtimes\\mathbb Z\\)에서 \\(a\\)는 무한 순환 핵의 생성원이고 \\(t\\)의 켤레작용은 이를 역원으로 보내므로 핵은 중심에 포함되지 않는다.",
    "choices": [
      "분할되지만 핵은 중심에 있지 않다",
      "분할되지 않는 중심 확대이다",
      "핵은 유한하다",
      "G는 아벨군이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt06.hempel.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "중심 확대 \\(1\\to\\mathbb Z\\to G\\to C_5\\to1\\)에서 핵의 생성원을 \\(h\\), 몫의 생성원의 올림을 \\(x\\)라 하자. \\(x^5=h^2\\)일 때 이 확대와 군 \\(G\\)에 대한 옳은 결론은?",
    "why": "모든 올림은 \\(xh^k\\)이고 그 다섯제곱은 \\(h^{2+5k}\\ne1\\)이므로 단면이 없다. \\(G\\)는 서로 가환하는 \\(x,h\\)로 생성되고 두 생성원 사이의 유일한 관계는 \\(5x=2h\\)이다. \\(5,2\\)가 서로소이므로 \\(G\\cong\\mathbb Z\\)이다.",
    "choices": [
      "분할되며 무한 순환군이다",
      "분할되며 핵이 자명하다",
      "분할되지 않으며 무한 순환군이다",
      "분할되지 않으며 유한군이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt06.hempel.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle x,y,h\\mid h\\text{ central},[x,y]=h^6\\rangle\\)의 아벨화에서 꼬임 부분군의 위수는? 답은 정수로 입력하라.",
    "why": "아벨화하면 교환자가 사라져 6h=0만 남는다. 따라서 꼬임 부분군은 순환군 C6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("hempel-3m",11,["gt06.hempel.ch11"]);
MA.challenge.registerTopic("gt06.hempel.ch12",[
  {
    "id": "gt06.hempel.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Seifert 섬유화에서 예외 섬유의 중복도는 기저 orbifold에서 무엇을 나타내는가?",
    "why": "예외 섬유는 해당 중복도를 위수로 갖는 원뿔점에 대응한다.",
    "choices": [
      "기저의 종수",
      "원뿔점의 위수",
      "전체 공간의 Betti 수",
      "경계 성분의 개수"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt06.hempel.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 가향 기저 orbifold 위의 가향 Seifert 공간에서 정칙 섬유의 기본군 원소 h로 생성되는 부분군을 나누면 무엇을 얻는가?",
    "why": "표준 제시에서 h를 1로 놓으면 기저 orbifold의 기본군 제시가 된다.",
    "choices": [
      "항상 자명군",
      "항상 무한 순환군",
      "기저의 보통 호몰로지군",
      "기저의 orbifold 기본군"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt06.hempel.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "바탕 공간이 \\(S^2\\)이고 원뿔점의 위수가 \\(2,3,7\\)인 오비폴드에서, 오비폴드 Euler 지표에 \\(-42\\)를 곱하면 얼마인가? 답은 정수로 입력하라.",
    "why": "지표는 \\(2-3+1/2+1/3+1/7=-1/42\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt06.hempel.ch12.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "위수 \\(3\\)인 원뿔점이 있는 연결 오비폴드의 연결 \\(12\\)중 오비폴드 덮개가 매끄러운 곡면이다. 해당 원뿔점의 원상에 점이 몇 개 있는가? 답은 정수로 입력하라.",
    "why": "덮개공간에 원뿔점이 없으므로 각 원상점의 국소 차수는 \\(3\\)이다. 국소 차수의 합이 \\(12\\)이므로 원상점은 \\(12/3=4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt06.hempel.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 Seifert 섬유화의 정칙 섬유는 전체 공간의 기본군에서 무한 위수를 갖는다.",
    "why": "Hopf 섬유화의 전체 공간은 단일 연결이므로 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt06.hempel.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 Seifert 섬유공간의 기저 오비폴드가 \\(S^2(2,4,4)\\)이다. 원뿔점이 없는 연결 \\(8\\)중 가향 오비폴드 덮개 \\(\\widetilde B\\)가 주어졌을 때, \\(\\widetilde B\\)의 미분동형 유형은?",
    "why": "기저의 오비폴드 Euler 지표는 \\(-1+1/2+1/4+1/4=0\\)이다. 유한 오비폴드 덮개에서 지표는 차수만큼 곱해지므로, 닫힌 연결 가향 곡면 \\(\\widetilde B\\)는 Euler 지표 \\(0\\)인 토러스이다.",
    "choices": [
      "토러스",
      "종수 2 곡면",
      "구면",
      "Klein 병"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt06.hempel.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 가향 Seifert 공간의 기저가 쌍곡 오비폴드 \\(S^2(2,3,11)\\)이다. 전체 공간의 기본군에 대해 반드시 성립하는 것은?",
    "why": "기본군은 기저의 삼각군으로 전사한다. 이 삼각군은 서로 다른 고정점을 갖는 비자명한 유한 차수 회전들을 포함하는 비아벨 무한군이다. 따라서 전체 공간의 기본군도 무한이고 비아벨이다.",
    "choices": [
      "유한 아벨군이다",
      "유한 비아벨군이다",
      "무한 비아벨군이다",
      "무한 아벨군이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt06.hempel.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 가향 Seifert 공간의 기저가 토러스이고 예외 섬유가 없다. 정칙 섬유의 방향을 보존하는 주 원다발에서 전체 공간의 첫 Betti 수가 2라면 무엇이 성립하는가?",
    "why": "Euler 수가 0이면 첫 Betti 수는 3이고, 0이 아니면 2이다. 따라서 Euler 류가 비자명하여 단면이 없다.",
    "choices": [
      "Euler 수는 0이다",
      "연속 단면이 없다",
      "기본군은 유한하다",
      "기저 기본군은 자명하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt06.hempel.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Seifert 군의 제시가 \\(\\langle x,y,h\\mid h\\text{ central},x^3h=y^5h=xyh^2=1\\rangle\\)일 때 아벨화의 위수는? 답은 정수로 입력하라.",
    "why": "관계행렬의 행은 (3,0,1), (0,5,1), (1,1,2)이다. 행렬식의 절댓값은 30-3-5=22이다.",
    "written": {
      "type": "integer",
      "expected": "22"
    }
  }
]);
MA.challenge.assignTopics("hempel-3m",12,["gt06.hempel.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt06.hempel.ch11.q01",
  "gt06.hempel.ch11.q02",
  "gt06.hempel.ch11.q03",
  "gt06.hempel.ch11.q04",
  "gt06.hempel.ch11.q05",
  "gt06.hempel.ch11.q06",
  "gt06.hempel.ch11.q07",
  "gt06.hempel.ch11.q08",
  "gt06.hempel.ch11.q09",
  "gt06.hempel.ch12.q01",
  "gt06.hempel.ch12.q02",
  "gt06.hempel.ch12.q03",
  "gt06.hempel.ch12.q04",
  "gt06.hempel.ch12.q05",
  "gt06.hempel.ch12.q06",
  "gt06.hempel.ch12.q07",
  "gt06.hempel.ch12.q08",
  "gt06.hempel.ch12.q09"
] });
