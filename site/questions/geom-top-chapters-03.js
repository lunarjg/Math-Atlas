// Original bilingual chapter battles for hempel-3m.
'use strict';
MA.challenge.registerTopic("gt03.hempel.ch03",[
  {
    "id": "gt03.hempel.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 3차원 다양체 \\(M\\)이 \\(S^3\\)와 위상동형이 아니라고 하자. \\(M\\#S^3\\)는 무엇과 위상동형인가?",
    "why": "구면에서 열린 공을 제거하면 닫힌 공이 남으므로 제거한 공을 다시 붙이는 것과 같다.",
    "choices": [
      "\\(M\\)",
      "\\(M\\sqcup S^3\\)",
      "\\(S^3\\)",
      "점 \\(p\\in M\\)에 대해 \\(M\\setminus\\{p\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt03.hempel.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 가향 3차원 다양체 \\(M=\\#_{i=1}^{4}(S^2\\times S^1)\\)의 첫째 Betti 수는? 답은 정수로 입력하라.",
    "why": "연결합의 첫째 호몰로지는 직합이며 각 인자의 계수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt03.hempel.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 가향 3차원 다양체 내부의 매끄러운 비분리 매장 2-구면에 대해 반드시 성립하는 것은?",
    "why": "매장된 공의 경계는 내부와 외부를 분리한다.",
    "choices": [
      "항상 공을 경계짓는다",
      "항상 경계 성분이다",
      "공을 경계짓지 않는다",
      "다양체가 단일연결이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt03.hempel.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 닫힌 연결 가향 3차원 다양체의 기본군이 각각 \\(C_2,C_3\\)이다. 연결합의 기본군은?",
    "why": "붙이는 구면은 단일연결이므로 van Kampen 정리에 의해 자유곱을 얻는다.",
    "choices": [
      "\\(C_6\\)",
      "\\(C_2*C_3\\)",
      "\\(C_2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt03.hempel.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계가 각각 2개와 3개의 연결 성분을 갖는 두 콤팩트 연결 가향 3차원 다양체를 내부 공을 제거하여 연결합한다. 결과의 경계 성분 수는? 답은 정수로 입력하라.",
    "why": "새로 생긴 구면 경계끼리 붙이므로 기존 경계만 남는다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt03.hempel.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체 \\(M\\)의 기본군이 \\(\\mathbb Z\\)이고 \\(M=A\\#B\\)이다. 닫힌 연결 가향 인자에 대해 군론만으로 얻는 결론은?",
    "why": "두 비자명 군의 자유곱은 가환군이 아니다. 따라서 한 인자의 기본군은 자명하고 다른 인자의 기본군은 무한 순환군이다.",
    "choices": [
      "두 기본군 모두 무한 순환군이다",
      "두 기본군 모두 유한 비자명군이다",
      "두 기본군 모두 자명하다",
      "정확히 한 기본군이 자명하다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt03.hempel.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체에서 서로소인 매장 구면 7개를 따라 절단하니 연결 성분 4개가 생겼다. 각 성분을 꼭짓점, 각 구면을 변으로 하는 쌍대 다중그래프의 첫째 Betti 수는? 루프와 평행변을 허용한다. 답은 정수로 입력하라.",
    "why": "원래 다양체가 연결이므로 그래프도 연결이다. 따라서 계수는 7-4+1=4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt03.hempel.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체가 소수(prime)이고 내부에 공을 경계짓지 않는 분리 매장 구면이 있다고 가정한다. 옳은 결론은?",
    "why": "절단 후 양쪽을 공으로 막으면 연결합 분해를 얻는다. 소수성이면 한 인자가 3차원 구면이고, 그쪽 절단 성분은 공이므로 모순이다.",
    "choices": [
      "가정들이 모순이다",
      "기본군이 반드시 무한 순환군이다",
      "구면은 경계 연결합 분해만 준다",
      "소수성은 경계가 있을 때만 정의된다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt03.hempel.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체에서 연결합의 두 인자가 모두 비자명한 기본군을 가지면 연결합 구면은 공을 경계짓지 않는다.",
    "why": "어느 쪽이 공이라면 그쪽을 공으로 막은 인자는 3차원 구면이 되어 기본군이 자명하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("hempel-3m",3,["gt03.hempel.ch03"]);
MA.challenge.registerTopic("gt03.hempel.ch04",[
  {
    "id": "gt03.hempel.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 연결 가향 3차원 다양체 \\(M\\)의 경계 성분 \\(F\\)에 대해 \\(\\pi_1(F)\\to\\pi_1(M)\\)이 단사가 아니다. 루프 정리가 보장하는 것은?",
    "why": "루프 정리는 경계가 F에서 영호모토픽이 아닌 적절히 매장된 원판을 제공한다.",
    "choices": [
      "비분리 매장 구면",
      "경계가 F에서 본질적인 적절히 매장된 원판",
      "경계가 없는 매장 원환면",
      "다양체 전체가 공이라는 결론"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt03.hempel.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "고체 원환면 \\(M=S^1\\times D^2\\)에서 포함이 유도하는 \\(H_1(\\partial M;\\mathbb Z)\\to H_1(M;\\mathbb Z)\\)의 핵의 계수는? 답은 정수로 입력하라.",
    "why": "자오선은 죽고 경도선은 생성원으로 간다. 따라서 핵은 무한 순환군이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt03.hempel.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 가향 3차원 다양체 \\(M\\)에서 \\(\\pi_2(M)\\ne0\\)이다. 구면 정리가 보장하는 것은?",
    "why": "구면 정리는 영호모토픽이 아닌 매장 구면을 내부에서 제공한다.",
    "choices": [
      "모든 매장 구면이 비분리이다",
      "모든 구면 사상이 매장이다",
      "영호모토픽이 아닌 매장 구면이 존재한다",
      "기본군이 자명하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt03.hempel.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가향 3차원 다양체 \\(S^2\\times[0,1]\\)의 둘째 호모토피군의 아벨군 계수는? 답은 정수로 입력하라.",
    "why": "구간을 수축하면 구면과 호모토피 동치이고 구면의 둘째 호모토피군은 정수군이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt03.hempel.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가향 3차원 다양체 \\(M=T^2\\times[0,1]\\)에서 경계 성분 하나의 포함에 대한 옳은 설명은?",
    "why": "경계 성분으로 변형 수축할 수 있으므로 기본군 사상은 동형이다.",
    "choices": [
      "기본군 사상은 동형이다",
      "기본군 사상은 영사상이다",
      "기본군 사상의 핵은 계수 1이다",
      "루프 정리의 비단사 가정이 성립한다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt03.hempel.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 닫힌 가향 곡면 \\(F\\)가 콤팩트 연결 가향 3차원 다양체의 경계 성분이다. 포함이 유도하는 기본군 사상의 상이 가환군이다. 반드시 존재하는 것은?",
    "why": "종수 2 곡면의 기본군은 비가환이므로 비자명한 교환자가 핵에 속한다. 루프 정리를 적용하면 압축 원판을 얻는다.",
    "choices": [
      "기본군에 대한 포함의 역함수",
      "경계가 분리 원인 압축 원판만 존재한다는 보장",
      "내부의 비분리 구면",
      "경계에서 본질적인 원을 경계로 갖는 적절히 매장된 원판"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt03.hempel.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체 \\(M\\)의 기본군은 위수 8인 군이다. 보편 덮개 \\(\\widetilde M\\)에서 작은 열린 공 하나씩을 서로소로 6개 제거하여 \\(N\\)을 얻는다. \\(\\pi_2(N)\\)의 아벨군 계수는? 답은 정수로 입력하라.",
    "why": "보편 덮개는 닫힌 단일연결 가향 3차원 다양체이다. Poincaré 쌍대성으로 둘째 호몰로지는 0이다. 공 제거에 대한 상대 호몰로지 완전열에서 기본류가 여섯 상대 생성원의 합으로 가므로 둘째 호몰로지는 계수 5이다. 공 제거는 기본군을 바꾸지 않으므로 Hurewicz 정리를 적용한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt03.hempel.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체 \\(M\\)의 매끄러운 분리 매장 구면 \\(S\\)를 따라 자른 두 조각을 공으로 막아 \\(A,B\\)를 얻었다. 두 인자의 기본군은 각각 유한 비자명군이다. 포함 \\(S\\hookrightarrow M\\)에 대한 옳은 설명은?",
    "why": "보편 덮개에서 구멍 뚫린 \\(A\\)의 각 올림은 경계 구면을 \\(|\\pi_1(A)|\\)개 갖고 \\(B\\)도 마찬가지다. 쌍대 그래프는 자유곱에 대응하는 트리다. 모든 꼭짓점의 차수가 적어도 2여서 올림 구면에 대응하는 변을 제거하면 두 무한 부분트리가 남는다. 따라서 구면 양쪽 모두 폐포가 비콤팩트다. 가향 다양체에서 분리 구면이 보통 2차 호몰로지에서 0이려면 한쪽 폐포가 콤팩트해야 한다. 유한 경계 사슬의 계수는 한쪽에서 1, 다른 쪽에서 0이어야 하기 때문이다. 올림이 호몰로지에서 비영이므로 원래 포함도 영호모토픽이 아니다.",
    "choices": [
      "분리 구면이므로 영호모토픽이다",
      "보편 덮개에서 확인할 수 있듯 영호모토픽이 아니다",
      "두 인자의 기본군이 유한하므로 영호모토픽이다",
      "밑공간의 보통 호몰로지에서 구면의 류가 비영이므로 영호모토픽이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt03.hempel.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 가향 3차원 다양체의 모든 경계 성분이 원환면이고 각 경계 포함이 기본군의 단사 준동형을 유도하면 \\(\\pi_2(M)=0\\)이다.",
    "why": "내부에서 연결합한 \\((T^2\\times[0,1])\\#(S^2\\times S^1)\\)이 반례다. 각 경계 원환면의 기본군은 첫째 자유 인자에 단사로 들어간다. 둘째 인자의 구면 섬유는 공을 피하면서 닫힌 곡선과 한 번 교차할 수 있으므로 호몰로지에서 비영이며 영호모토픽이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hempel-3m",4,["gt03.hempel.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt03.hempel.ch03.q01",
  "gt03.hempel.ch03.q02",
  "gt03.hempel.ch03.q03",
  "gt03.hempel.ch03.q04",
  "gt03.hempel.ch03.q05",
  "gt03.hempel.ch03.q06",
  "gt03.hempel.ch03.q07",
  "gt03.hempel.ch03.q08",
  "gt03.hempel.ch03.q09",
  "gt03.hempel.ch04.q01",
  "gt03.hempel.ch04.q02",
  "gt03.hempel.ch04.q03",
  "gt03.hempel.ch04.q04",
  "gt03.hempel.ch04.q05",
  "gt03.hempel.ch04.q06",
  "gt03.hempel.ch04.q07",
  "gt03.hempel.ch04.q08",
  "gt03.hempel.ch04.q09"
] });
