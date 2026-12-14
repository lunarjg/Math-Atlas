// Original bilingual chapter battles for rotman-ha.
'use strict';
MA.challenge.registerTopic("ha07.rotman.ch08",[
  {
    "id": "ha07.rotman.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R\\)이 환이고 \\(P\\)가 사영 오른쪽 \\(R\\)-가군일 때, 모든 왼쪽 가군 \\(M\\)에 대해 반드시 성립하는 것은?",
    "why": "사영 가군은 평탄하므로 양의 차수 Tor가 소멸한다.",
    "choices": [
      "\\(P\\otimes_R M=0\\)",
      "\\(\\operatorname{Tor}_1^R(P,M)=0\\)",
      "\\(M=0\\)",
      "\\(P\\cong R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha07.rotman.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/18)\\)은 어느 군과 동형인가?",
    "why": "12의 곱셈의 핵은 18차 순환군에서 위수 6인 순환군이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha07.rotman.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/8,\\mathbb Z/20)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "자유 분해로 계산하면 \\((\\mathbb Z/20)/8(\\mathbb Z/20)\\)이며 위수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha07.rotman.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Tor}_0^R(A,B)\\)의 표준적 표현은? 여기서 \\(A\\)는 오른쪽, \\(B\\)는 왼쪽 가군이다.",
    "why": "Tor는 텐서곱의 왼쪽 유도 함자이다.",
    "choices": [
      "\\(A\\otimes_R B\\)",
      "\\(A\\oplus B\\)",
      "\\(0\\)",
      "\\(\\operatorname{Hom}_{\\mathbb Z}(A,B)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha07.rotman.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 \\(\\mathbb Z\\)-가군은 길이 1 이하의 사영 분해를 갖는다.",
    "why": "자유 아벨 군의 부분군은 자유 아벨 군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha07.rotman.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 환 \\(R=k[x]/(x^2)\\)에서 \\(k=R/(x)\\)로 둔다. \\(\\operatorname{Tor}_n^R(k,k)\\)의 구조는?",
    "why": "모든 미분이 x의 곱셈인 자유 분해는 정확하다. k와 텐서하면 미분이 모두 0이다.",
    "choices": [
      "양의 차수에서 모두 0",
      "홀수 차수에서만 k",
      "짝수 차수에서만 k",
      "모든 음이 아닌 차수에서 k"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha07.rotman.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "포함 \\(i:\\mathbb Z/4\\to\\mathbb Z/12\\)를 \\(i(1)=3\\)으로 정의한다. \\(\\operatorname{Tor}_1^{\\mathbb Z}(i,\\mathbb Z/6)\\)의 상은 어떤 군과 동형인가?",
    "why": "표준 자유 분해 사이의 사슬 사상은 차수 \\(0\\)에서 \\(3\\)배, 차수 \\(1\\)에서 항등이다. \\(\\mathbb Z/6\\)과 텐서한 뒤 유도 사상은 \\(4\\)배의 핵을 \\(12\\)배의 핵에 포함시킨다. 앞의 핵은 위수 \\(2\\)인 순환군이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha07.rotman.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Z/4\\oplus\\mathbb Z/9\\), \\(B=\\mathbb Z/6\\oplus\\mathbb Z/8\\)일 때 \\(\\operatorname{Tor}_1^{\\mathbb Z}(A,B)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "직합에 대한 가법성과 최대공약수 공식으로 위수는 \\(2\\cdot4\\cdot3\\cdot1=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ha07.rotman.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\)에서 \\(k=R/(x,y)\\)이다. \\(\\sum_{i\\ge0}\\dim_k\\operatorname{Tor}_i^R(k,k)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "정칙열 x,y의 Koszul 분해를 k와 텐서하면 미분이 0이고 차원은 1,2,1이다. 합은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("rotman-ha",8,["ha07.rotman.ch08"]);
MA.challenge.registerTopic("ha07.rotman.ch10",[
  {
    "id": "ha07.rotman.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "호몰로지형 스펙트럼 열에서 \\(d_r\\)의 이중차수가 \\((-r,r-1)\\)이다. 전체 차수의 변화는?",
    "why": "두 차수 변화를 더하면 -1이다.",
    "choices": [
      "0",
      "1",
      "-1",
      "-2"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha07.rotman.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "코호몰로지형 스펙트럼 열에서 \\(d_r\\)의 이중차수가 \\((r,1-r)\\)이다. \\(d_3\\)의 출발점이 \\((2,5)\\)이면 도착점은?",
    "why": "각 좌표에 3과 -2를 더한다.",
    "choices": [
      "\\((5,3)\\)",
      "\\((5,2)\\)",
      "\\((0,8)\\)",
      "\\((3,5)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha07.rotman.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위 스펙트럼 열의 한 위치에서 현재 차원이 11, 나가는 미분의 랭크가 4, 들어오는 미분의 랭크가 2이다. 다음 페이지의 해당 차원은? 답은 정수로 입력하라.",
    "why": "핵의 차원에서 상의 차원을 빼면 \\(11-4-2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha07.rotman.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 증가 필터로 강하게 수렴하는 호몰로지형 스펙트럼 열에서 \\(E^\\infty_{p,q}\\)는 무엇인가?",
    "why": "수렴은 목표 호몰로지의 연관 등급 조각을 준다.",
    "choices": [
      "\\(H_{p+q}\\)",
      "\\(F_pH_{p+q}/F_{p-1}H_{p+q}\\)",
      "\\(F_pH_q\\)",
      "\\(H_p\\oplus H_q\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha07.rotman.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제1사분면 스펙트럼 열에서 \\(E^2\\)가 q=0 행에만 지지되면 모든 \\(d_r\\), \\(r\\ge2\\), 는 0이다.",
    "why": "표준 호몰로지형 또는 코호몰로지형 미분은 해당 행 밖으로 이동하므로 비영 항을 연결하지 못한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha07.rotman.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 필터를 가진 아벨 군 H의 연관 등급이 두 조각 \\(\\mathbb Z/3\\), \\(\\mathbb Z/3\\)뿐이다. H에 대해 반드시 성립하는 것은?",
    "why": "짧은 완전열에서 위수는 곱해지지만 분할 여부는 결정되지 않는다.",
    "choices": [
      "H는 순환군이다",
      "H의 지수는 3이다",
      "H는 두 조각의 직합이다",
      "H의 위수는 9이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha07.rotman.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "제1사분면 호몰로지형 스펙트럼 열의 \\(E^2\\)에서 비영 항은 \\((4,0),(2,1),(0,3)\\)에만 있다. \\(d_2=0\\)일 때 가능한 비영 고차 미분은?",
    "why": "이중차수 \\((-r,r-1)\\)를 적용하면 r=4에서만 두 지지점이 연결된다.",
    "choices": [
      "\\(d_3:(4,0)\\to(0,3)\\)",
      "\\(d_3:(2,1)\\to(0,3)\\)",
      "\\(d_4:(4,0)\\to(0,3)\\)",
      "\\(d_5:(4,0)\\to(0,3)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha07.rotman.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 위 제1사분면 호몰로지형 스펙트럼 열이 유한 필터의 H로 강하게 수렴한다. \\(E^2_{3,0},E^2_{1,1},E^2_{0,2}\\)의 차원이 각각 7,5,4이고 나머지는 0이다. \\(d_2:(3,0)\\to(1,1)\\)의 랭크가 3이고 \\(d_3:(3,0)\\to(0,2)\\)의 랭크가 2이면 \\(\\dim H_2\\)는? 답은 정수로 입력하라.",
    "why": "두 미분 이후 전체 차수 2의 조각은 각각 2와 2이다. 다른 미분은 불가능하고 필터의 차원을 합하면 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha07.rotman.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 위 유계 필터 사슬 복합체의 스펙트럼 열에서 두 번째 페이지의 전체 짝수 차수 차원 합은 19, 홀수 차수 차원 합은 13이다. 목표 호몰로지의 전체 홀수 차수 차원 합이 4라면 전체 짝수 차수 차원 합은? 답은 정수로 입력하라.",
    "why": "각 미분은 짝수와 홀수 차원에서 같은 수를 제거한다. Euler 특성은 6으로 보존되므로 답은 10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("rotman-ha",10,["ha07.rotman.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha07.rotman.ch08.q01",
  "ha07.rotman.ch08.q02",
  "ha07.rotman.ch08.q03",
  "ha07.rotman.ch08.q04",
  "ha07.rotman.ch08.q05",
  "ha07.rotman.ch08.q06",
  "ha07.rotman.ch08.q07",
  "ha07.rotman.ch08.q08",
  "ha07.rotman.ch08.q09",
  "ha07.rotman.ch10.q01",
  "ha07.rotman.ch10.q02",
  "ha07.rotman.ch10.q03",
  "ha07.rotman.ch10.q04",
  "ha07.rotman.ch10.q05",
  "ha07.rotman.ch10.q06",
  "ha07.rotman.ch10.q07",
  "ha07.rotman.ch10.q08",
  "ha07.rotman.ch10.q09"
] });
