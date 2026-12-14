// Original bilingual chapter battles for brown-coh.
'use strict';
MA.challenge.registerTopic("ha15.brown.ch01",[
  {
    "id": "ha15.brown.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 위의 사슬복합체 \\(0\\to\\mathbb Z\\xrightarrow{6}\\mathbb Z\\to0\\)에서 오른쪽 항이 0차일 때 \\(H_0\\)는?",
    "why": "여핵은 \\(\\mathbb Z/6\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha15.brown.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/8)\\)는?",
    "why": "12를 곱하는 사상의 핵은 \\(\\mathbb Z/8\\)에서 위수 4인 순환군이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z/8\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha15.brown.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\to A\\to B\\to P\\to0\\)이 가군의 완전열이고 \\(P\\)가 사영 가군이면 반드시 성립하는 것은?",
    "why": "항등사상을 들어 올리면 절단이 생긴다.",
    "choices": [
      "완전열이 분할된다.",
      "A가 단사이다.",
      "B가 자유이다.",
      "A가 0이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ha15.brown.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위 유한차원 사슬복합체에서 \\(\\dim C_2=9\\), \\(\\operatorname{rank}d_2=4\\), \\(\\operatorname{rank}d_3=3\\)이다. \\(\\dim H_2\\)는? 답은 정수로 입력하라.",
    "why": "\\(9-4-3=2\\).",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha15.brown.ch01.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사슬 호모토픽인 두 사슬 사상은 호몰로지에서 같은 사상을 유도한다.",
    "why": "사이클에서 두 사상의 차이는 경계이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha15.brown.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복합체 \\(\\mathbb Q\\otimes_{\\mathbb Z}^{\\mathbf L}(\\mathbb Z/8\\oplus\\mathbb Z/9)\\)의 코호몰로지는?",
    "why": "\\(\\mathbb Q\\)는 국소화이므로 평탄하고, 유한 아벨군을 텐서하면 0이다. 따라서 높은 Tor와 0차 텐서 항이 모두 소멸한다.",
    "choices": [
      "\\(H^0=\\mathbb Q\\)",
      "\\(H^{-1}=\\mathbb Z/8\\)",
      "\\(H^0=\\mathbb Q^2\\)",
      "모든 \\(i\\)에서 \\(H^i=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha15.brown.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사슬 복합체 \\(C=(\\mathbb Z^2\\xrightarrow{\\operatorname{diag}(1,2)}\\mathbb Z^2)\\)와 \\(D=(\\mathbb Z\\xrightarrow{2}\\mathbb Z)\\)를 각각 차수 1과 0에 놓는다. 둘째 좌표로의 사영 \\(C\\to D\\)에 대해 옳은 것은?",
    "why": "첫째 좌표는 항등 미분을 갖는 수축 가능한 직합인자이다. 따라서 사영은 차수별 동형이 아니지만 사슬 호모토피 동치이다.",
    "choices": [
      "사슬 동형이다.",
      "사슬 호모토피 동치이지만 사슬 동형은 아니다.",
      "사슬 사상이 아니다.",
      "0차 호몰로지에서 영이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha15.brown.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Z/4\\oplus\\mathbb Z/9\\), \\(B=\\mathbb Z/6\\oplus\\mathbb Z/12\\)일 때 \\(\\operatorname{Ext}^1_{\\mathbb Z}(A,B)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "순환군 자유 분해에서 \\(\\operatorname{Ext}^1(\\mathbb Z/n,B)=B/nB\\). 네 최대공약수의 곱은 \\(2\\cdot4\\cdot3\\cdot3=72\\)이다.",
    "written": {
      "type": "integer",
      "expected": "72"
    }
  },
  {
    "id": "ha15.brown.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "짧은 완전열 \\(0\\to A\\to B\\to C\\to0\\)인 체 위 사슬복합체에서 \\(\\dim H_2(B)=7\\), \\(\\dim H_2(C)=5\\), 연결사상 \\(H_2(C)\\to H_1(A)\\)의 계수가 3이다. \\(H_2(A)\\to H_2(B)\\)의 계수는? 답은 정수로 입력하라.",
    "why": "완전성으로 가운데 사상의 상은 2차원이고 그 핵은 \\(7-2=5\\)차원이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("brown-coh",1,["ha15.brown.ch01"]);
MA.challenge.registerTopic("ha15.brown.ch07",[
  {
    "id": "ha15.brown.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)가 자기 자신에 왼쪽 곱셈으로 작용한다. 정수 계수 등변 호몰로지 \\(H_1^G(G;\\mathbb Z)\\)는?",
    "why": "Borel 공간은 \\(EG\\)와 동형이며 축약 가능하다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha15.brown.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "호몰로지형 스펙트럼 열에서 위치 \\((3,5)\\)로 들어오는 \\(d_4\\)의 출발점은?",
    "why": "쌍차수 \\((-4,3)\\)를 거꾸로 적용하면 출발점은 \\((7,2)\\)이다.",
    "choices": [
      "\\((7,8)\\)",
      "\\((-1,8)\\)",
      "\\((7,2)\\)",
      "\\((3,1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha15.brown.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 \\(G\\)와 유리수 \\(G\\)-가군 \\(M\\)에 대해 \\(H_2(G;M)\\)는?",
    "why": "군 위 평균화로 자명 가군이 사영이므로 양의 차수 군 호몰로지는 소멸한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Q^2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha15.brown.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=C_2\\)가 7개의 점에 작용하며 고정점이 3개이다. \\(\\dim_{\\mathbb Q} H_0^G(X;\\mathbb Q)\\)는? 답은 정수로 입력하라.",
    "why": "고정점 궤도 3개와 두 원소 궤도 2개로 총 5개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha15.brown.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제1사분면 호몰로지 스펙트럼열에서 \\(E^2\\)가 오직 \\(q=0\\) 행에만 지지되면 모든 \\(d_r\\) (\\(r\\ge2\\))가 0이다.",
    "why": "미분은 행을 \\(r-1\\)만큼 증가시키므로 비영인 두 항을 연결하지 못한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha15.brown.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2\\)가 원 \\(S^1\\)에 반 바퀴 회전으로 작용한다. 정수 계수 \\(H_1^{C_2}(S^1)\\)는?",
    "why": "자유 작용이므로 Borel 공간은 몫 원과 호모토피 동치이다. 따라서 1차 호몰로지는 무한 순환군이다.",
    "choices": [
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha15.brown.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "제1사분면 호몰로지형 스펙트럼 열의 \\(E^2\\)에서 비영 항은 \\(E^2_{2,0}=\\mathbb Z/4\\)와 \\(E^2_{0,1}=\\mathbb Z/6\\)뿐이다. 두 항을 잇는 \\(d_2\\)가 비영이면 \\(E^\\infty_{0,1}\\)의 위수는?",
    "why": "상의 위수는 4와 6을 모두 나누므로 비영이면 2이다. 여핵의 위수는 3이고 이후 가능한 미분이 없다.",
    "choices": [
      "1",
      "2",
      "6",
      "3"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha15.brown.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2\\)가 두 점에는 자명하게, 다른 두 점에는 교환으로 작용한다. \\(\\mathbb F_2\\) 계수 \\(\\dim H_4^{C_2}(X;\\mathbb F_2)\\)는? 답은 정수로 입력하라.",
    "why": "Borel 공간은 \\(BC_2\\) 두 개와 축약 가능한 성분 하나의 분리합이다. 표준 주기 분해를 \\(\\mathbb F_2\\)와 텐서하면 미분이 0이므로 각 고정점 성분이 1을 기여한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha15.brown.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "제1사분면 체 계수 호몰로지 스펙트럼열의 \\(E^2\\)에서 비영인 항은 \\((4,0),(2,1),(0,2)\\)에 있고 차원은 각각 5,4,3이다. 두 연속 \\(d_2\\)의 계수가 각각 2,1이면 \\(\\dim E^\\infty_{2,1}\\)은? 답은 정수로 입력하라.",
    "why": "\\(d_2^2=0\\)이므로 가운데 호몰로지 차원은 \\(4-1-2=1\\)이다. 이후 비영인 항 사이에 가능한 미분이 없다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("brown-coh",7,["ha15.brown.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha15.brown.ch01.q01",
  "ha15.brown.ch01.q02",
  "ha15.brown.ch01.q03",
  "ha15.brown.ch01.q04",
  "ha15.brown.ch01.q05",
  "ha15.brown.ch01.q06",
  "ha15.brown.ch01.q07",
  "ha15.brown.ch01.q08",
  "ha15.brown.ch01.q09",
  "ha15.brown.ch07.q01",
  "ha15.brown.ch07.q02",
  "ha15.brown.ch07.q03",
  "ha15.brown.ch07.q04",
  "ha15.brown.ch07.q05",
  "ha15.brown.ch07.q06",
  "ha15.brown.ch07.q07",
  "ha15.brown.ch07.q08",
  "ha15.brown.ch07.q09"
] });
