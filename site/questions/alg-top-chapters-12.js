// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at12.may.ch04",[
  {
    "id": "at12.may.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "삼각형 그래프에서 한 변의 내부만 제거하면 남은 공간의 호모토피 유형은?",
    "why": "남은 두 변은 하나의 경로를 이루므로 축약 가능하다.",
    "choices": [
      "원",
      "점",
      "두 점",
      "두 원의 쐐기합"
    ],
    "answerIndex": 1
  },
  {
    "id": "at12.may.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 유한 그래프의 spanning tree를 한 점으로 수축할 때 얻는 몫사상은?",
    "why": "트리는 축약 가능한 CW 부분복합체이므로 몫사상은 호모토피 동치이다.",
    "choices": [
      "항상 위상동형",
      "항상 덮개사상",
      "호모토피 동치",
      "기본군에서 항상 영사상을 유도하는 사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "at12.may.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정육면체의 모서리 그래프의 spanning tree에 포함되지 않는 변의 수는? 정수로 입력하시오.",
    "why": "꼭짓점 8개, 변 12개이고 트리에는 7개의 변이 있으므로 \\(12-7=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at12.may.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "트리의 서로 다른 두 꼭짓점을 동일시하여 얻는 그래프의 호모토피 유형은?",
    "why": "두 꼭짓점 사이의 유일한 단순 경로가 원이 되고 나머지 가지는 수축된다.",
    "choices": [
      "원",
      "점",
      "두 원의 쐐기합",
      "두 연결 성분"
    ],
    "answerIndex": 0
  },
  {
    "id": "at12.may.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 연결 그래프에서 다리(제거하면 연결이 끊어지는 변)는 모든 spanning tree에 포함된다.",
    "why": "다리를 포함하지 않으면 그 양쪽 성분을 연결할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at12.may.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "한 점에서 네 원 \\(a,b,c,d\\)를 붙인 그래프에서 \\(a,b\\) 전체를 한 점으로 축약한다. 이 몫사상이 유도하는 기본군 사상의 핵을 정확하게 설명한 것은?",
    "why": "기본군은 네 생성원의 자유군이고, 몫사상은 \\(a,b\\)만 죽이며 나머지 두 생성원은 보존한다. \\(a,b\\)의 정규폐포로 나눈 자유군이 정확히 \\(c,d\\)의 자유군이므로 핵이 그 정규폐포와 일치한다.",
    "choices": [
      "자명 부분군",
      "\\(a,b\\)가 생성하는 부분군 자체",
      "\\(c,d\\)의 정규폐포",
      "\\(a,b\\)의 정규폐포"
    ],
    "answerIndex": 3
  },
  {
    "id": "at12.may.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소인 두 연결 그래프의 첫 Betti 수가 각각 2와 4이다. 두 그래프 사이에 끝점만 기존 그래프에 속하는 변 3개를 추가한다. 결과의 첫 Betti 수는? 정수로 입력하시오.",
    "why": "첫 변은 성분을 연결하고 나머지 두 변은 각각 독립 순환을 추가한다. 따라서 \\(2+4+2=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "at12.may.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 유한 그래프 \\(G\\)의 연결 부분그래프 \\(A\\)에 기점 \\(x\\in A\\)를 잡고 \\(i:A\\hookrightarrow G\\)라 하자. \\(i_*:\\pi_1(A,x)\\to\\pi_1(G,x)\\)의 상에 대해 반드시 성립하는 것은?",
    "why": "\\(A\\)의 생성 트리를 \\(G\\)의 생성 트리로 확장한다. 이렇게 고른 \\(G\\)의 생성 트리에서 \\(A\\)에 속하는 변은 원래 \\(A\\)의 생성 트리와 정확히 일치한다. 트리 밖의 변으로 얻는 자유기저에서 \\(A\\)의 생성원은 \\(G\\)의 생성원의 일부이므로 상은 자유인자이다.",
    "choices": [
      "항상 전체 기본군이다.",
      "기본군의 자유인자이다.",
      "항상 유한 위수 부분군이다.",
      "항상 정규 부분군이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at12.may.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "첫 Betti 수가 3인 연결 유한 그래프의 연결 4겹 덮개 그래프의 첫 Betti 수는? 정수로 입력하시오.",
    "why": "꼭짓점과 변의 수가 각각 4배가 되므로 Euler 특성은 \\(4(1-3)=-8\\)이다. 연결성이 있으므로 첫 Betti 수는 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("may",4,["at12.may.ch04"]);
MA.challenge.registerTopic("at12.may.ch11",[
  {
    "id": "at12.may.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "공간 \\(S^3\\)의 최대 연결성 정수는?",
    "why": "\\(\\pi_1,\\pi_2\\)는 소멸하지만 \\(\\pi_3\\cong\\mathbb Z\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "at12.may.ch11.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점이 있는 2-connected CW 복합체 \\(X\\)에 대해 Freudenthal 정리가 현수사상 \\(\\pi_5(X)\\to\\pi_6(\\Sigma X)\\)에 보장하는 것은?",
    "why": "2-connected이면 차수 4 이하에서 동형이고 5에서 전사이다. 단사성은 일반적으로 보장되지 않는다.",
    "choices": [
      "항상 영사상",
      "항상 단사이나 전사가 보장되지 않음",
      "전사이며 단사는 일반적으로 보장되지 않음",
      "항상 동형"
    ],
    "answerIndex": 2
  },
  {
    "id": "at12.may.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점이 있는 1-연결 CW 복합체 \\(X\\)에 Freudenthal 현수 정리를 적용한다. \\(\\pi_{5+k}(\\Sigma^kX)\\to\\pi_{6+k}(\\Sigma^{k+1}X)\\)가 정리의 동형 범위에 들어가는 최소의 음이 아닌 정수 \\(k\\)는? 정수로 입력하시오.",
    "why": "\\(\\Sigma^kX\\)는 적어도 \\((1+k)\\)-연결이다. Freudenthal의 동형 범위는 원래 차수가 연결성의 두 배 이하인 경우이므로 \\(5+k\\le 2(1+k)\\)에서 최소 \\(k=3\\)을 얻는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at12.may.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부분복합체의 합으로 주어진 CW 삼중항 \\(X=A\\cup B\\), \\(C=A\\cap B\\)에서 \\(C\\)는 경로 연결이고 그 안에 기점을 잡는다. 두 쌍 \\((A,C),(B,C)\\)는 각각 2-connected, 3-connected이다. 호모토피 절제 정리가 \\(\\pi_4(A,C)\\to\\pi_4(X,B)\\)에 보장하는 것은?",
    "why": "Blakers–Massey의 동형 범위는 \\(i<2+3\\)이므로 동형이다.",
    "choices": [
      "동형",
      "전사이지만 단사가 아님",
      "단사이지만 전사가 아님",
      "단사도 전사도 아님"
    ],
    "answerIndex": 0
  },
  {
    "id": "at12.may.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점이 있는 경로 연결 CW 복합체의 축소 현수는 단일 연결이다.",
    "why": "두 원뿔의 합으로 현수를 나타내고 van Kampen 정리를 적용하면 기본군이 자명하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at12.may.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^1\\vee S^1\\)에 대한 현수사상 \\(\\pi_1(X)\\to\\pi_2(\\Sigma X)\\)의 핵은?",
    "why": "현수는 두 2차원 구의 쐐기합이다. Hurewicz 정리와 호몰로지 현수의 자연성으로 이 사상은 아벨화와 일치한다. 따라서 핵은 교환자 부분군이다.",
    "choices": [
      "자명 부분군",
      "기본군 전체",
      "순환 생성원 하나의 정규폐포",
      "교환자 부분군"
    ],
    "answerIndex": 3
  },
  {
    "id": "at12.may.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "경로 연결인 CW 복합체 \\(C\\)를 출발점으로 하여 \\(A\\)는 3차원 이상의 셀들만, \\(B\\)는 5차원 이상의 셀들만 붙여 만든다. \\(X=A\\cup_C B\\)로 두고 \\(C\\) 안에 기점을 잡는다. 셀 차원으로 얻는 최소의 연결성 하한만 사용하면, 호모토피 절제 정리가 \\(\\pi_i(A,C)\\to\\pi_i(X,B)\\)의 동형을 보장하는 최대 차수 \\(i\\)는? 정수로 입력하시오.",
    "why": "상대 셀룰러 근사로 \\((A,C)\\)는 적어도 2-연결, \\((B,C)\\)는 적어도 4-연결이다. Blakers–Massey 정리는 \\(i<2+4\\)에서 동형을 보장하므로 최대값은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at12.may.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^0\\)에 경로 연결 공간용 Freudenthal 정리를 적용하려 한다. 올바른 판단은?",
    "why": "\\(S^0\\)는 경로 연결이 아니며 그 축소 현수는 \\(S^1\\)이므로 단일 연결도 아니다.",
    "choices": [
      "가정이 충족되고 현수는 단일 연결",
      "가정이 실패하고 현수는 원",
      "가정이 실패하고 현수는 축약 가능",
      "가정이 충족되고 현수는 2차원 구"
    ],
    "answerIndex": 1
  },
  {
    "id": "at12.may.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점이 있는 CW 복합체 \\(X=S^2\\vee S^4\\)에 대해 \\(\\pi_4(\\Sigma^2 X)\\)의 자유 아벨 군으로서의 랭크는? 정수로 입력하시오.",
    "why": "두 번 현수하면 \\(S^4\\vee S^6\\)이며 3-connected이다. Hurewicz 정리에 의해 \\(\\pi_4\\cong H_4\\cong\\mathbb Z\\)이므로 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("may",11,["at12.may.ch11"]);
