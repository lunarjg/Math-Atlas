// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at34.may.ch05",[
  {
    "id": "at34.may.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "하우스도르프 공간 \\(X\\)의 콤팩트 생성화 \\(kX\\)에서 열린 집합을 판정하는 조건은?",
    "why": "모든 콤팩트 부분공간과의 교집합이 그 부분공간에서 열려 있어야 한다. 이는 콤팩트 하우스도르프 시험공간에 의한 최종 위상과 같다.",
    "choices": [
      "유한 부분집합에서만 검사",
      "모든 콤팩트 부분공간에서 검사",
      "모든 열린 부분공간에서 조밀함",
      "모든 점에서 닫힘"
    ],
    "answerIndex": 1
  },
  {
    "id": "at34.may.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "이산 공간 \\(D\\)가 세 점을 갖는다. 기점 조건 없이 콤팩트 생성 콤팩트-열린 함수공간 \\(C(D,\\{0,1\\})\\)의 점 개수는? 공역도 이산이다. 답은 정수로 입력하라.",
    "why": "모든 함수가 연속이므로 \\(2^3=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "at34.may.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점이 없는 공간 \\(X=[0,1]\\)과 하우스도르프 공간 \\(Y\\)에 대해 콤팩트-열린 위상의 평가 사상 \\(C(X,Y)\\times X\\to Y\\)은 보통 곱 위상에서 어떠한가?",
    "why": "정의역 \\(X\\)가 국소 콤팩트 하우스도르프이므로 평가 사상은 연속이다.",
    "choices": [
      "항상 연속",
      "공역이 이산일 때만 연속",
      "항상 불연속",
      "함수공간이 유한할 때만 연속"
    ],
    "answerIndex": 0
  },
  {
    "id": "at34.may.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "하우스도르프 공간 \\(X\\)가 거리화 가능하면 \\(kX=X\\)이다.",
    "why": "닫히지 않은 집합에서 그 밖의 극한점으로 수렴하는 수열을 택하면 수열과 극한점이 콤팩트 시험공간을 이룬다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at34.may.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점 없는 콤팩트 생성 하우스도르프 공간에서 곱을 \\(k(X\\times Y)\\)로 정의한다. 이 곱의 점 집합은?",
    "why": "콤팩트 생성화는 위상만 바꾸고 점 집합은 보존한다.",
    "choices": [
      "서로소 합",
      "연속 함수들의 집합",
      "순서쌍의 집합",
      "대각선 부분집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "at34.may.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)가 콤팩트 생성 하우스도르프이고 \\(Y\\)가 하우스도르프이다. 집합 사상 \\(f:X\\to kY\\)에 대해 \\(X\\to Y\\)로 본 사상이 연속이라고 하자. 무엇이 성립하는가?",
    "why": "모든 콤팩트 시험공간에서 합성은 \\(Y\\)로 연속이며 콤팩트 생성화의 정의에 의해 \\(kY\\)로도 연속이다. 따라서 \\(X\\)의 최종 위상으로 결론을 얻는다.",
    "choices": [
      "상이 유한해야 한다",
      "역함수가 연속이다",
      "닫힌 사상이어야 한다",
      "원래 사상도 연속이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at34.may.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 있는 CW 공간 \\(X=\\mathbb{RP}^2\\vee S^1\\)과 \\(Y=K(\\mathbb Z/4,1)\\)를 생각하자. 콤팩트 생성 기점 보존 콤팩트-열린 함수공간의 경로 성분 중 \\(S^1\\) 성분의 양의 생성원이 \\(\\pi_1(Y)\\)에서 위수 \\(4\\)인 원소로 가는 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "기점 보존 지수법칙에 따라 경로 성분은 기점 고정 호모토피류이다. \\(K(\\mathbb Z/4,1)\\)로 가는 사상은 기본군 준동형으로 분류된다. \\(\\mathbb Z/2*\\mathbb Z\\)의 \\(\\mathbb Z/2\\) 인자의 생성원은 \\(0,2\\) 중 하나로, 무한 순환 인자의 생성원은 조건에 따라 \\(1,3\\) 중 하나로 간다. 따라서 \\(2\\cdot2=4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at34.may.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 생성 하우스도르프 공간의 기점 없는 범주에서 \\(Z\\times_k X\\to Y\\)의 연속 사상에 대응하는 것은? 여기서 \\(\\times_k\\)는 콤팩트 생성 곱이다.",
    "why": "콤팩트 생성 콤팩트-열린 함수공간을 사용하면 지수법칙이 성립한다. 일반 콤팩트-열린 위상만으로는 역방향 연속성이 보장되지 않는다.",
    "choices": [
      "\\(Y\\to C(X,Z)\\)",
      "\\(Z\\to kC(X,Y)\\)",
      "\\(X\\to Z\\sqcup Y\\)",
      "\\(Z\\to X\\times Y\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at34.may.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 있는 유한 CW 복합체 \\(X=S^2\\vee S^3\\)와 \\(Y=S^2\\)를 취한다. 콤팩트 생성 기점 보존 함수공간에서 상수 사상을 기점으로 한 \\(\\pi_1\\)의 자유 아벨 랭크는? 곱은 콤팩트 생성 곱이다. 답은 정수로 입력하라.",
    "why": "기점 보존 지수법칙으로 \\(\\pi_1\\cong[\\Sigma X,S^2]_*\\cong\\pi_3(S^2)\\oplus\\pi_4(S^2)\\cong\\mathbb Z\\oplus\\mathbb Z/2\\)이므로 랭크는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("may",5,["at34.may.ch05"]);
MA.challenge.registerTopic("at34.may.ch14",[
  {
    "id": "at34.may.ch14.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수 보통 특이 호몰로지에서 원판 \\(D^2\\)의 양의 차수 호몰로지는?",
    "why": "원판은 점과 호모토피 동치이고 차원 공리에 의해 점의 양의 차수 호몰로지는 0이다.",
    "choices": [
      "모두 0",
      "모두 \\(\\mathbb Z\\)",
      "2차에서만 \\(\\mathbb Z\\)",
      "1차에서만 \\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at34.may.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 개의 서로소인 원의 합집합 \\(X\\)에 대해 정수 계수 축소 호몰로지 \\(\\widetilde H_0(X)\\)의 랭크는?",
    "why": "각 경로 성분은 0차 생성원 하나를 주며 증대 사상의 핵은 랭크 \\(3-1=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at34.may.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수 특이 호몰로지에서 포함 \\(S^1\\hookrightarrow D^2\\)가 유도하는 1차 호몰로지 사상은?",
    "why": "원판은 축약 가능하므로 공역 호몰로지가 0이다.",
    "choices": [
      "동형사상",
      "단사이지만 전사가 아님",
      "영사상",
      "정의되지 않음"
    ],
    "answerIndex": 2
  },
  {
    "id": "at34.may.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수 특이 호몰로지에서 포함 \\(\\{0\\}\\hookrightarrow\\mathbb R\\)는 모든 차수에서 동형을 유도한다.",
    "why": "선형 축약은 변형 수축을 주므로 호모토피 공리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at34.may.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수 특이 호몰로지에서 \\(A\\)가 \\(X\\)의 변형 수축이면 상대군 \\(H_n(X,A)\\)는?",
    "why": "포함이 모든 차수에서 동형을 유도하므로 쌍의 긴 완전열에서 상대군은 0이다.",
    "choices": [
      "절대 호몰로지와 항상 같음",
      "모든 차수에서 0",
      "0차에서만 비자명",
      "항상 무한 순환군"
    ],
    "answerIndex": 1
  },
  {
    "id": "at34.may.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 계수 특이 호몰로지에서 \\(X=S^1\\times S^1\\), \\(A=S^1\\times\\{1\\}\\)이고 보통 곱 위상을 사용한다. \\(H_1(X,A)\\)는?",
    "why": "두 공간은 연결되어 0차 포함 사상이 동형이다. 1차 포함은 첫 번째 직합 인자의 삽입이므로 상대군은 그 여핵인 \\(\\mathbb Z\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at34.may.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 유한 CW 복합체 \\(X\\)의 \\(H_1(X;\\mathbb Z)=\\mathbb Z^4\\)이고, 부분복합체 \\(A\\subset X\\)는 두 원의 쐐기합이다. 두 생성원의 상이 각각 \\((4,2,0,0)\\), \\((2,4,2,0)\\)일 때 \\(H_1(X,A;\\mathbb Z)\\)의 비틀림 부분군의 위수는? 답은 정수로 입력하라.",
    "why": "0차 포함 사상은 동형이므로 상대군은 1차 포함 사상의 여핵이다. 이 행렬의 계수는 \\(2\\)이고 영이 아닌 최대 소행렬식의 절댓값은 \\(12,8,4\\)이다. 최대공약수는 두 비영인 Smith 불변인자의 곱이므로 비틀림 부분군의 위수는 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at34.may.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 계수 특이 호몰로지에서 \\(X=[0,2]\\), \\(A=\\{0,2\\}\\), \\(U=[0,1)\\)이다. \\((X\\setminus U,A\\setminus U)\\hookrightarrow(X,A)\\)에 대한 설명으로 옳은 것은?",
    "why": "\\(\\overline U\\)는 \\(\\operatorname{int}_X A\\)에 포함되지 않는다. 삭제 후 쌍은 \\(([1,2],\\{2\\})\\)로 상대군이 모두 0이지만 원래 쌍의 1차 상대군은 \\(\\mathbb Z\\)이다.",
    "choices": [
      "절제 공리로 모든 차수에서 동형",
      "두 쌍 모두 1차 상대군이 0",
      "1차 상대군에서 동형이 아니다",
      "삭제 후 1차 상대군의 랭크가 더 크다"
    ],
    "answerIndex": 2
  },
  {
    "id": "at34.may.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 CW 복합체 \\(X\\)를 열린 집합 \\(U,V\\)로 덮는다. 두 집합은 축약 가능하고 교집합은 서로소인 네 개의 축약 가능한 경로 성분으로 이루어진다. 정수 계수 \\(H_1(X)\\)의 랭크는?",
    "why": "Mayer–Vietoris 완전열에서 \\(H_1(X)\\)는 \\(\\mathbb Z^4\\to\\mathbb Z^2\\)의 핵이다. 각 생성원은 동일한 벡터 \\((1,-1)\\)로 가므로 랭크는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("may",14,["at34.may.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at34.may.ch05.q01",
  "at34.may.ch05.q02",
  "at34.may.ch05.q03",
  "at34.may.ch05.q04",
  "at34.may.ch05.q05",
  "at34.may.ch05.q06",
  "at34.may.ch05.q07",
  "at34.may.ch05.q08",
  "at34.may.ch05.q09",
  "at34.may.ch14.q01",
  "at34.may.ch14.q02",
  "at34.may.ch14.q03",
  "at34.may.ch14.q04",
  "at34.may.ch14.q05",
  "at34.may.ch14.q06",
  "at34.may.ch14.q07",
  "at34.may.ch14.q08",
  "at34.may.ch14.q09"
] });
