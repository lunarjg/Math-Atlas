// Original bilingual chapter battles for hatcher.
'use strict';
MA.challenge.registerTopic("at35.hatcher.ch00",[
  {
    "id": "at35.hatcher.ch00.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 원환 영역 \\(1\\le |z|\\le 3\\)의 강한 변형수축으로 얻을 수 있는 부분공간은?",
    "why": "반지름을 선형으로 2까지 이동하면 중간 원을 고정한다. 원환 영역은 비가축이고 나머지 후보는 가축이다.",
    "choices": [
      "한 점",
      "\\(|z|=2\\)",
      "실축 위의 반지름 선분",
      "원환 영역 안의 닫힌 원판"
    ],
    "answerIndex": 1
  },
  {
    "id": "at35.hatcher.ch00.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정사각형의 경계 전체를 한 점으로 식별한 몫공간은?",
    "why": "정사각형은 닫힌 2차원 원판과 위상동형이며 경계를 축약하면 2차원 구면이다.",
    "choices": [
      "\\(S^1\\)",
      "\\(T^2\\)",
      "\\(S^2\\)",
      "\\(\\mathbb{RP}^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at35.hatcher.ch00.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사상 \\(f:S^1\\to S^1\\)의 사상실린더 \\(M_f\\)는 항상 어느 부분공간으로 강하게 변형수축하는가?",
    "why": "실린더 좌표를 접합 끝으로 이동하면 공역을 점별로 고정한다. 정의역 끝으로의 수축은 일반적으로 보장되지 않는다.",
    "choices": [
      "공역 원",
      "정의역 원",
      "공역의 한 점",
      "두 원의 분리합"
    ],
    "answerIndex": 0
  },
  {
    "id": "at35.hatcher.ch00.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정육면체의 1차원 골격을 그래프로 본다. 최대 나무를 한 점으로 축약하면 남는 원의 쐐기합에서 원의 개수는? 답은 정수로 입력하라.",
    "why": "꼭짓점 8개, 모서리 12개이며 최대 나무는 7개 모서리를 갖는다. 따라서 \\(12-7=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at35.hatcher.ch00.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 원판 \\(D^2\\)에서 경계 원 \\(S^1\\)으로의 수축 사상(retraction)이 존재한다.",
    "why": "수축이 존재하면 포함이 기본군에서 단사여야 한다. 그러나 \\(\\mathbb Z\\to 0\\)은 단사가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at35.hatcher.ch00.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 CW 복합체 \\(X\\)의 비어 있지 않은 가축 부분복합체 \\(A\\)에 대해 몫사상 \\(X\\to X/A\\)가 호모토피 동치인 근거는?",
    "why": "부분복합체 포함은 호모토피 확장 성질을 갖는다. A의 축약을 X로 확장하면 몫을 통해 인수분해되는 호모토피 역을 구성할 수 있다.",
    "choices": [
      "모든 몫사상은 호모토피 동치이다.",
      "A가 닫혀 있기만 하면 충분하다.",
      "X가 유한이므로 몫사상은 위상동형이다.",
      "부분복합체의 호모토피 확장 성질과 A의 가축성"
    ],
    "answerIndex": 3
  },
  {
    "id": "at35.hatcher.ch00.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 위의 차수 3 사상으로 만든 사상실린더에서 정의역 끝을 한 점으로 축약한다. 결과 공간의 기본군은?",
    "why": "결과는 사상원뿔이며 공역 원에 차수 3으로 2차원 세포를 붙인 공간이다. van Kampen 정리에 의해 생성원 a에 관계 \\(a^3=1\\)을 부과한다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at35.hatcher.ch00.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "꼭짓점이 \\(1,\\dots,5\\)인 완전 그래프 \\(K_5\\)에서 \\(\\{1,2,3\\}\\)과 \\(\\{1,2,4\\}\\) 위의 두 삼각형 부분그래프의 합을 한 점으로 축약한다. 몫의 첫째 베티 수는? 축약되는 부분그래프에 속하지 않는 변은 고리나 평행변이 되더라도 모두 센다. 답은 정수로 입력하라.",
    "why": "두 삼각형은 변 \\(12\\)를 공유하므로 축약되는 부분그래프에는 꼭짓점 네 개와 변 다섯 개가 있다. 연결인 몫에는 꼭짓점 \\(5-4+1=2\\)개와 변 \\(10-5=5\\)개가 남는다. 따라서 첫째 베티 수는 \\(5-2+1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at35.hatcher.ch00.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 CW 구조의 토러스에서 두 1차원 세포 중 하나와 유일한 0차원 세포로 이루어진 부분복합체를 축약한다. 몫공간의 정수 계수 둘째 Betti 수는?",
    "why": "남은 원에 붙는 2차원 세포의 부착어는 교환자에서 한 생성원을 지운 것이므로 영호모토픽이다. 세포 경계가 0이고 3차원 세포가 없어 \\(H_2\\cong\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("hatcher",0,["at35.hatcher.ch00"]);
MA.challenge.registerTopic("at35.hatcher.ch04",[
  {
    "id": "at35.hatcher.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 기준점을 갖는 구면의 곱에서 \\(\\pi_2(S^2\\times S^3)\\)는?",
    "why": "곱의 호모토피 군은 각 인자의 곱이고 \\(\\pi_2(S^2)=\\mathbb Z\\), \\(\\pi_2(S^3)=0\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at35.hatcher.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기준점을 보존하는 차수 -4 사상 \\(f:S^3\\to S^3\\)가 \\(\\pi_3\\)에 유도하는 준동형은?",
    "why": "Hurewicz 동형의 자연성에 의해 최고차 호몰로지에서의 차수와 같은 정수배이다.",
    "choices": [
      "\\(n\\mapsto -4n\\)",
      "\\(n\\mapsto 4n\\)",
      "\\(n\\mapsto -n\\)",
      "\\(n\\mapsto 0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at35.hatcher.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기준점을 선택한 피복사상 \\(p:E\\to B\\)에 대해 항상 동형인 유도 사상의 차수 범위는?",
    "why": "차수 2 이상에서 구면은 단일연결이고 호모토피도 올릴 수 있으므로 동형이다. 차수 1에서는 일반적으로 단사일 뿐이다.",
    "choices": [
      "\\(n=1\\)",
      "\\(n\\ge 1\\)",
      "\\(n=0\\)",
      "\\(n\\ge 2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at35.hatcher.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 기준점을 갖는 쐐기합 \\(S^2\\vee S^2\\vee S^3\\)의 \\(\\pi_2\\)의 자유 아벨 군 계수(rank)는? 답은 정수로 입력하라.",
    "why": "공간은 단일연결이므로 Hurewicz 정리에 의해 \\(\\pi_2\\cong H_2\\cong\\mathbb Z^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at35.hatcher.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기준점을 보존하는 사상 \\(S^2\\to S^3\\)은 모두 기준점을 고정하는 영호모토피를 갖는다.",
    "why": "\\(S^3\\)은 2-연결이므로 \\(\\pi_2(S^3)=0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at35.hatcher.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점을 보존하는 차수 \\(5\\)의 사상 \\(S^2\\to S^2\\)을 따라 Hopf 파이브레이션 \\(S^1\\to S^3\\to S^2\\)을 당긴다. 호환되는 기점을 택할 때, 당김 파이브레이션의 연결 사상 \\(\\pi_2(S^2)\\to\\pi_1(S^1)\\)에 대한 올바른 설명은?",
    "why": "완전열에서 원래의 연결 사상은 동형이다. 자연성에 따라 당김의 연결 사상은 \\(\\pi_2(S^2)\\)에서의 \\(5\\)배 사상과 원래 연결 사상의 합성이며, 생성원 선택에 따른 부호를 제외하면 \\(5\\)배이다. 따라서 단사이고 상의 지수는 \\(5\\)이다.",
    "choices": [
      "영 사상이다.",
      "동형이다.",
      "단사이고 상의 지수는 \\(5\\)이다.",
      "전사이고 핵의 위수는 \\(5\\)이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "at35.hatcher.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기준점을 보존하는 포함 \\(i:S^2\\vee S^2\\hookrightarrow S^2\\times S^2\\)에 대해 옳은 것은?",
    "why": "두 공간은 단일연결이며 포함은 \\(H_2\\)에서 동형이므로 자연적 Hurewicz 동형으로 \\(\\pi_2\\)에서도 동형이다. 그러나 \\(H_4\\)가 달라 호모토피 동치는 아니다.",
    "choices": [
      "\\(\\pi_2\\)에서 영사상이다.",
      "호모토피 동치이다.",
      "\\(\\pi_2\\)에서 동형이지만 호모토피 동치는 아니다.",
      "\\(\\pi_2\\)에서 전사가 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "at35.hatcher.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기준점 보존 차수 6 사상 \\(f:S^2\\to S^2\\)의 사상경로 올다발에서 호모토피 섬유 F를 택한다. \\(\\pi_1(F)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "상수 경로를 기준점으로 택한다. 완전열은 \\(\\mathbb Z\\xrightarrow{6}\\mathbb Z\\to\\pi_1(F)\\to 0\\)을 주므로 \\(\\pi_1(F)\\cong\\mathbb Z/6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at35.hatcher.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쐐기점 기준의 사상 \\(g:S^2\\vee S^2\\to S^2\\)가 두 구면에서 각각 차수 8과 12를 갖는다. 유도 사상 \\(g_*:\\pi_2(S^2\\vee S^2)\\to\\pi_2(S^2)\\)의 영상의 지수는? 답은 정수로 입력하라.",
    "why": "단일연결 공간의 Hurewicz 동형과 자연성으로 유도 사상은 \\((a,b)\\mapsto 8a+12b\\)이다. 영상은 최대공약수에 의해 \\(4\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("hatcher",4,["at35.hatcher.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at35.hatcher.ch00.q01",
  "at35.hatcher.ch00.q02",
  "at35.hatcher.ch00.q03",
  "at35.hatcher.ch00.q04",
  "at35.hatcher.ch00.q05",
  "at35.hatcher.ch00.q06",
  "at35.hatcher.ch00.q07",
  "at35.hatcher.ch00.q08",
  "at35.hatcher.ch00.q09",
  "at35.hatcher.ch04.q01",
  "at35.hatcher.ch04.q02",
  "at35.hatcher.ch04.q03",
  "at35.hatcher.ch04.q04",
  "at35.hatcher.ch04.q05",
  "at35.hatcher.ch04.q06",
  "at35.hatcher.ch04.q07",
  "at35.hatcher.ch04.q08",
  "at35.hatcher.ch04.q09"
] });
