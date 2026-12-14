// Original bilingual chapter battles for lyndon.
'use strict';
MA.challenge.registerTopic("gp05.lyndon.ch03",[
  {
    "id": "gp05.lyndon.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 생성원 \\(a,b\\)에 대한 자유군의 Cayley 그래프에서 단순 폐경로는 몇 개 존재하는가?",
    "why": "이 그래프는 트리이다. 비어 있지 않은 축약 단어는 항등원이 아니다.",
    "choices": [
      "0",
      "1",
      "2",
      "무한히 많다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp05.lyndon.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표시 \\(\\langle a,b\\mid a^3,b^2\\rangle\\)의 표준 표시 복합체의 오일러 지표는?",
    "why": "꼭짓점 1개, 변 2개, 2-셀 2개이므로 \\(1-2+2=1\\)이다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp05.lyndon.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 그래프에서 최대 트리를 한 점으로 축약할 때 기본군에 일어나는 변화는?",
    "why": "트리는 축약 가능하며 이 몫은 호모토피 동치이다.",
    "choices": [
      "항상 자명해진다",
      "동형 유형이 유지된다",
      "항상 지수 2 부분군이 된다",
      "항상 아벨군이 된다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp05.lyndon.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 유한 그래프에 꼭짓점 8개와 무향 변 13개가 있다. 기본군의 자유 계수를 구하라. 답은 정수로 입력하라.",
    "why": "최대 트리의 변은 7개이므로 계수는 \\(13-7=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gp05.lyndon.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "나무를 밑공간으로 하는 연결 덮개 그래프의 겹수는 항상 하나이다.",
    "why": "나무에는 두 꼭짓점을 잇는 기약 경로가 유일하다. 한 기준 꼭짓점에서 이를 올리면 각 겹마다 나무의 복사본 하나가 얻어진다. 덮개가 연결이므로 복사본은 하나뿐이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp05.lyndon.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정사각형 격자인 \\(\\mathbb Z^2\\)의 표준 Cayley 그래프에 모든 단위 정사각형을 2-셀로 붙인다. 얻은 공간에 대한 옳은 설명은?",
    "why": "격자의 모든 정사각형을 채우면 평면의 셀 분할을 얻는다. 평면은 축약 가능하다.",
    "choices": [
      "기본군은 정수군이다",
      "기본군은 계수 2 자유군이다",
      "단순 연결이지만 축약 불가능하다",
      "축약 가능하다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp05.lyndon.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 그래프 \\(X\\)의 기본군은 계수 3 자유군이다. 연결 4겹 피복 그래프에서 한 꼭짓점에 고리 변 두 개를 추가한다. 새 기본군은?",
    "why": "피복의 계수는 Schreier 공식으로 \\(1+4(3-1)=9\\)이다. 고리 두 개가 계수를 2 증가시킨다.",
    "choices": [
      "\\(F_9\\)",
      "\\(F_{10}\\)",
      "\\(F_{11}\\)",
      "\\(F_{14}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp05.lyndon.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표시 \\(\\langle a,b\\mid [a,b]\\rangle\\)에서 \\([a,b]=aba^{-1}b^{-1}\\)로 둔다. 경계 단어 \\(a^3b^4a^{-3}b^{-4}\\)인 van Kampen 도표의 최소 2-셀 수를 구하라. 답은 정수로 입력하라.",
    "why": "격자에 도표를 사상하면 경계의 부호 있는 면적은 12이고 각 2-셀의 기여는 ±1이다. 따라서 최소 12개가 필요하며 3×4 직사각형이 이를 실현한다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "gp05.lyndon.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 두 개의 쐐기합의 연결 6겹 피복에서 최대 트리 밖의 변 중 서로 다른 세 개를 택하여 각각을 최대 트리 경로로 닫은 고리에 2-셀을 붙인다. 얻은 공간의 기본군의 자유 계수를 구하라. 답은 정수로 입력하라.",
    "why": "피복의 계수는 \\(1+6(2-1)=7\\)이다. 지정된 고리는 서로 다른 자유 기저 원소이므로 세 생성원을 제거하여 계수 4를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lyndon",3,["gp05.lyndon.ch03"]);
MA.challenge.registerTopic("gp05.lyndon.ch04",[
  {
    "id": "gp05.lyndon.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자유곱 \\(A*B\\)의 축약 정규형에서 연속한 두 음절은 어떤 조건을 만족하는가?",
    "why": "축약형은 항등원이 아닌 원소들이 서로 다른 인자에서 번갈아 나타난다.",
    "choices": [
      "같은 인자에 속한다",
      "서로 다른 인자에 속한다",
      "서로 역원이다",
      "반드시 교환한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp05.lyndon.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\langle a,t\\mid t^{-1}a^2t=a^3\\rangle\\)에서 Britton 축약이 즉시 가능한 부분 단어는?",
    "why": "\\(a^4\\)는 \\(\\langle a^2\\rangle\\)에 속하므로 첫 형태의 pinch이다. 나머지 역방향 지수는 3의 배수가 아니거나 안정 문자의 부호가 같다.",
    "choices": [
      "\\(t^{-1}a^4t\\)",
      "\\(ta^2t^{-1}\\)",
      "\\(ta^3t\\)",
      "\\(ta^4t^{-1}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp05.lyndon.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_2*C_3=\\langle a,b\\mid a^2=b^3=1\\rangle\\)에서 \\(ab\\)의 위수는?",
    "why": "모든 양의 거듭제곱은 길이가 양수인 축약형이다.",
    "choices": [
      "2",
      "3",
      "6",
      "무한"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp05.lyndon.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_3*C_2=\\langle a,b\\mid a^3=b^2=1\\rangle\\)에서 \\(a^2baabbaa\\)의 축약 음절 수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(a^2ba^2b^2a^2=a^2ba^4=a^2ba\\)이므로 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gp05.lyndon.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "HNN 확장에서 기저군의 자연 사상은 단사이다.",
    "why": "연관 부분군 사이의 동형을 사용한 HNN 확장에서는 Britton 정리가 기저군의 매장을 보장한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp05.lyndon.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle a,t\\mid t^{-1}a^2t=a^2\\rangle\\)라 하자. \\(a^2\\)와 그 정규 폐포로 나눈 몫에 관한 설명으로 옳은 것은?",
    "why": "관계식에 의해 \\(a^2\\)는 \\(t\\)와 가환하고 \\(a\\)와도 가환하므로 중심에 속한다. 이를 죽이면 켤레 관계는 자명해지고, \\(\\langle a,t\\mid a^2=1\\rangle\\cong C_2*\\mathbb Z\\)가 남는다.",
    "choices": [
      "\\(a^2\\)는 중심에 속하지 않고 몫은 랭크 \\(2\\)인 자유군이다.",
      "\\(a^2\\)는 중심에 속하고 몫은 \\(C_2\\times\\mathbb Z\\)이다.",
      "\\(a^2\\)는 중심에 속하고 몫은 \\(C_2*\\mathbb Z\\)이다.",
      "이미 \\(G\\)에서 \\(a^2=1\\)이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gp05.lyndon.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2*C_3\\)에서 \\(a,b\\)를 각각 위수 2, 3인 표준 생성원이라 하자. \\(aba^{-1}b^{-1}\\)에 대한 옳은 설명은?",
    "why": "이 단어는 길이 4인 순환 축약형이므로 모든 양의 거듭제곱이 축약되어 있고 위수는 무한이다. 아벨화에서는 교환자가 사라진다.",
    "choices": [
      "위수 6이고 아벨화에서 자명하지 않다",
      "위수가 무한이고 아벨화에서 자명하다",
      "위수 2이고 아벨화에서 자명하다",
      "항등원이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp05.lyndon.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle a,t\\mid t^{-1}a^2t=a^3\\rangle\\)에서 \\(t^{-2}a^{-8}t^2\\)가 \\(a^k\\)와 같을 때 정수 \\(k\\)를 구하라.",
    "why": "안쪽 pinch에서 지수 -8은 -12가 되고 바깥 pinch에서 -18이 된다. 기저군의 매장으로 지수는 유일하다.",
    "written": {
      "type": "integer",
      "expected": "-18"
    }
  },
  {
    "id": "gp05.lyndon.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_4*_{C_2}C_6=\\langle a,b\\mid a^4=b^6=1,a^2=b^3\\rangle\\)에서 \\(z=a^2=b^3\\)라 하자. \\(G/\\langle z\\rangle\\)의 아벨화의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)는 두 인자의 생성원과 교환하므로 중심 원소이다. 이를 죽이면 표시가 \\(C_2*C_3\\)의 표시가 되고 아벨화는 \\(C_2\\times C_3\\)이므로 위수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("lyndon",4,["gp05.lyndon.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gp05.lyndon.ch03.q01",
  "gp05.lyndon.ch03.q02",
  "gp05.lyndon.ch03.q03",
  "gp05.lyndon.ch03.q04",
  "gp05.lyndon.ch03.q05",
  "gp05.lyndon.ch03.q06",
  "gp05.lyndon.ch03.q07",
  "gp05.lyndon.ch03.q08",
  "gp05.lyndon.ch03.q09",
  "gp05.lyndon.ch04.q01",
  "gp05.lyndon.ch04.q02",
  "gp05.lyndon.ch04.q03",
  "gp05.lyndon.ch04.q04",
  "gp05.lyndon.ch04.q05",
  "gp05.lyndon.ch04.q06",
  "gp05.lyndon.ch04.q07",
  "gp05.lyndon.ch04.q08",
  "gp05.lyndon.ch04.q09"
] });
