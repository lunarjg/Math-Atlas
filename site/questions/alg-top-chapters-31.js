// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at31.may.ch21",[
  {
    "id": "at31.may.ch21.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향 원판 \\(D^2\\)의 상대 기본류는 어느 군의 생성원인가?",
    "why": "경계가 있는 지향 다양체의 기본류는 상대 호몰로지에 속한다. 원판의 경우 해당 군은 정수군이다.",
    "choices": [
      "\\(H_2(D^2;\\mathbb Z)\\)",
      "\\(H_2(D^2,S^1;\\mathbb Z)\\)",
      "\\(H_1(D^2;\\mathbb Z)\\)",
      "\\(H_0(S^1;\\mathbb Z)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at31.may.ch21.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로소인 세 개의 지향 닫힌 구간의 합집합을 \\(M\\)이라 하자. \\(H_1(M,\\partial M;\\mathbb Z)\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "각 구간은 상대 기본류 하나를 제공하며 서로소 합에서 호몰로지는 직합이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at31.may.ch21.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "증가 방향으로 지향된 \\([0,1]\\)의 기본류에 경계 사상을 적용하면?",
    "why": "지향된 1-단체의 경계는 끝점에서 시작점을 뺀 것이다.",
    "choices": [
      "\\([0]+[1]\\)",
      "\\([0]-[1]\\)",
      "\\([1]-[0]\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at31.may.ch21.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 뫼비우스 띠는 \\(\\mathbb F_2\\) 계수의 상대 기본류를 갖는다.",
    "why": "법 2에서는 지향 부호가 사라지므로 모든 콤팩트 연결 다양체에 상대 기본류가 존재한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at31.may.ch21.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 지향 3차원 다양체 \\(M\\)에서 Poincaré–Lefschetz 쌍대성으로 \\(H^1(M;\\mathbb Z)\\)와 동형인 군은?",
    "why": "상대 기본류와의 cap 곱은 절대 코호몰로지를 여차원의 상대 호몰로지로 보낸다.",
    "choices": [
      "\\(H_1(M;\\mathbb Z)\\)",
      "\\(H_3(M,\\partial M;\\mathbb Z)\\)",
      "\\(H_1(\\partial M;\\mathbb Z)\\)",
      "\\(H_2(M,\\partial M;\\mathbb Z)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at31.may.ch21.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 지향 3차원 다양체 \\(S^1\\times S^2\\)에서 서로소인 열린 3차원 공 두 개(서로소인 매장 닫힌 공의 내부)를 제거하여 \\(M\\)을 얻는다. \\(H_2(M;\\mathbb Z)\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "절제와 쌍의 정확열에서 닫힌 다양체의 기본류는 두 공의 상대 기본류의 합으로 간다. 따라서 새 경계에서 계수 1이 추가되고 원래의 2차 호몰로지 계수 1이 유지되어 합은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at31.may.ch21.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 지향 \\(n\\)차원 다양체 \\(M\\)의 경계가 세 연결 성분을 갖는다. 각 성분에 유도 지향을 주었을 때 \\(H_{n-1}(\\partial M;\\mathbb Z)\\to H_{n-1}(M;\\mathbb Z)\\)의 핵은?",
    "why": "쌍의 정확열에서 핵은 상대 최상차 호몰로지의 경계 사상 상이다. 상대 기본류의 경계는 세 성분의 기본류의 합이다.",
    "choices": [
      "\\(\\mathbb Z(1,1,1)\\)",
      "\\(\\mathbb Z(1,-1,0)\\)",
      "\\(0\\)",
      "\\(\\mathbb Z^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at31.may.ch21.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 지향 곡면의 쌍 사상 \\(f:(M,\\partial M)\\to(N,\\partial N)\\)이 있다. \\(M\\)의 경계 원 네 개 중 세 개는 \\(N\\)의 두 경계 원 중 첫째 원으로 차수 \\(3,-5,2\\)로 간다. 남은 경계 원은 \\(N\\)의 둘째 경계 원으로 간다. 모든 차수에 유도 경계 지향을 쓰면 마지막 원의 차수는?",
    "why": "상대 기본류의 경계는 유도 지향으로 잡은 모든 경계 성분의 기본류의 합이다. 자연성 때문에 표적 각 성분으로 들어가는 차수의 합은 모두 상대 차수와 같다. 첫째 성분에서 \\(3-5+2=0\\)이므로 마지막 원의 차수도 0이다.",
    "choices": [
      "\\(-5\\)",
      "\\(0\\)",
      "\\(5\\)",
      "결정 불가능"
    ],
    "answerIndex": 1
  },
  {
    "id": "at31.may.ch21.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2이고 경계 원이 3개인 콤팩트 연결 지향 곡면 \\(M\\)에서 \\(H_1(M,\\partial M;\\mathbb Z)\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "곡면의 오일러 특성은 \\(2-2g-b=-5\\)이고 절대 2차 호몰로지는 0이다. 따라서 첫 Betti 수는 6이며 쌍대성과 보편계수 정리에 의해 상대 1차 계수도 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("may",21,["at31.may.ch21"]);
MA.challenge.registerTopic("at31.may.ch22",[
  {
    "id": "at31.may.ch22.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "CW 복합체 \\(X\\)에 대해 \\(H^2(X;\\mathbb Z)\\)를 표현하는 비기점 호모토피류 집합은?",
    "why": "Eilenberg–Mac Lane 공간의 표현 정리에 의해 차수 2의 정수 코호몰로지는 해당 공간으로 가는 사상으로 표현된다.",
    "choices": [
      "\\([X,S^1]\\)",
      "\\([X,K(\\mathbb Z,3)]\\)",
      "\\([X,K(\\mathbb Z,2)]\\)",
      "\\([X,K(\\mathbb Z/2,2)]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at31.may.ch22.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([S^3,K(\\mathbb Z/5,3)]\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "표현 정리에 의해 이 집합은 \\(H^3(S^3;\\mathbb Z/5)\\)와 대응하며 이는 5원소 군이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at31.may.ch22.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K(\\mathbb Z,1)\\)의 호모토피 유형을 갖는 공간은?",
    "why": "원의 보편 덮개는 축약 가능하며 기본군은 정수군이다.",
    "choices": [
      "\\(S^1\\)",
      "\\(S^2\\)",
      "\\(\\mathbb RP^2\\)",
      "\\(S^1\\vee S^1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at31.may.ch22.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 연속 사상 \\(S^2\\to K(\\mathbb Z,1)\\)은 영호모토픽이다.",
    "why": "표현되는 군 \\(H^1(S^2;\\mathbb Z)\\)이 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at31.may.ch22.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=S^2\\vee S^2\\)에서 \\(K(\\mathbb Z,2)\\)로 가는 사상 두 개가 호모토픽인지 판정하기에 충분한 자료는?",
    "why": "보편 2차 코호몰로지류의 당김은 두 구면의 기본류에 대한 평가 두 개로 완전히 결정된다.",
    "choices": [
      "한 점에서의 함수값",
      "두 사상의 상의 교집합",
      "기본군 위 유도 사상",
      "각 구면에서 유도된 2차 정수 코호몰로지류"
    ],
    "answerIndex": 3
  },
  {
    "id": "at31.may.ch22.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^1\\cup_4 e^2\\)에서 붙임 사상의 차수는 4이다. \\([X,K(\\mathbb Z/6,2)]\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "세포 코체인에서 1차에서 2차로 가는 미분은 4배 사상이다. 따라서 2차 코호몰로지는 \\((\\mathbb Z/6)/4(\\mathbb Z/6)\\)이며 원소 수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at31.may.ch22.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb RP^2\\)라 하고 \\(f:X\\to K(\\mathbb Z,2)\\)가 영호모토픽이 아니라고 하자. \\(r:K(\\mathbb Z,2)\\to K(\\mathbb Z/2,2)\\)는 계수 감소를 나타낸다. 정수 계수 \\(H_2\\)에서 \\(f_*\\)가 영사상인지와 \\(r\\circ f\\)가 영호모토픽인지 순서대로 판정하라.",
    "why": "정수 세포 경계 \\(C_2\\to C_1\\)는 2배라서 \\(H_2(X;\\mathbb Z)=0\\)이다. 하지만 정수 2차 코호몰로지는 \\(\\mathbb Z/2\\)이며 비영류는 2차 세포 코체인 1로 표현된다. 이를 법 2로 줄이면 2차 코보더리가 0인 곳의 비영류이므로 합성은 영호모토픽이 아니다.",
    "choices": [
      "영사상 아님, 영호모토픽",
      "영사상, 영호모토픽 아님",
      "영사상, 영호모토픽",
      "영사상 아님, 영호모토픽 아님"
    ],
    "answerIndex": 1
  },
  {
    "id": "at31.may.ch22.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\times S^2\\)의 두 인자에서 당겨온 정수 2차 생성원을 \\(a,b\\)라 하자. \\(K(\\mathbb Z,2)\\)로 가는 사상이 \\(a+2b\\)를 표현한다. 이 사상이 \\(S^2\\)를 거쳐 호모토피까지 인수분해될 수 있는가?",
    "why": "인수분해되면 표현류의 제곱은 구면의 4차 코호몰로지가 0이므로 사라져야 한다. 그러나 \\((a+2b)^2=4ab\\ne0\\)이다.",
    "choices": [
      "가능하다. 정의역이 단일연결이기 때문이다.",
      "가능하다. 두 생성원의 제곱이 각각 0이기 때문이다.",
      "불가능하다. 표현류의 제곱이 0이 아니기 때문이다.",
      "불가능하다. 정의역의 기본군이 자명하지 않기 때문이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "at31.may.ch22.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)를 \\(S^2\\vee S^2\\)에 3차원 세포 두 개를 붙여 만든다. 두 붙임 사상의 구면별 차수 벡터는 \\((2,2)\\)와 \\((0,6)\\)이다. 계수 감소가 유도하는 \\([X,K(\\mathbb Z,3)]\\to[X,K(\\mathbb Z/4,3)]\\)의 핵의 원소 수는? 답은 정수로 입력하라.",
    "why": "표현 정리와 세포 코체인에 의해 원천은 정수 행렬 \\(\\bigl(\\begin{smallmatrix}2&2\\\\0&6\\end{smallmatrix}\\bigr)\\)의 여핵으로 크기가 12이다. 법 4에서 두 좌표 모두 짝수이고 두 열은 짝수 좌표의 부분군 전체를 생성한다. 따라서 법 4 여핵의 크기는 4이다. 최상차 코체인에서 감소가 전사이므로 여핵에서도 전사이다. 핵의 크기는 \\(12/4=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("may",22,["at31.may.ch22"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at31.may.ch21.q01",
  "at31.may.ch21.q02",
  "at31.may.ch21.q03",
  "at31.may.ch21.q04",
  "at31.may.ch21.q05",
  "at31.may.ch21.q06",
  "at31.may.ch21.q07",
  "at31.may.ch21.q08",
  "at31.may.ch21.q09",
  "at31.may.ch22.q01",
  "at31.may.ch22.q02",
  "at31.may.ch22.q03",
  "at31.may.ch22.q04",
  "at31.may.ch22.q05",
  "at31.may.ch22.q06",
  "at31.may.ch22.q07",
  "at31.may.ch22.q08",
  "at31.may.ch22.q09"
] });
