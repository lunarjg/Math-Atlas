// Original bilingual chapter battles for spanier.
'use strict';
MA.challenge.registerTopic("at16.spanier.ch06",[
  {
    "id": "at16.spanier.ch06.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 비가향 3차원 다양체의 정수 계수 최고차 호몰로지는?",
    "why": "정수 기본류가 존재하지 않으므로 0이다.",
    "choices": [
      "정수군",
      "2차 순환군",
      "0",
      "무한 생성군"
    ],
    "answerIndex": 2
  },
  {
    "id": "at16.spanier.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=S^1\\times \\mathbb R^2\\)라 하자. \\(H_c^3(X;\\mathbb Q)\\)의 차원에서 \\(H^3(X;\\mathbb Q)\\)의 차원을 뺀 값을 구하라. 정수로 답하라.",
    "why": "\\(X\\)는 연결 가향 3차원 다양체이므로 \\(H_c^3(X;\\mathbb Q)\\cong H_0(X;\\mathbb Q)\\cong\\mathbb Q\\)이다. 반면 \\(X\\)는 \\(S^1\\)과 호모토피 동치이므로 보통의 3차 코호몰로지는 0이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at16.spanier.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "방향이 주어진 닫힌 연결 \\(n\\)차원 다양체 \\(M\\)에서 \\(H^0(M;\\mathbb Z)\\)의 상수류 \\(2\\)와 기본류 \\([M]\\)의 캡곱 \\(2\\frown[M]\\)은?",
    "why": "상수류 \\(1\\)과 캡곱하면 기본류가 보존된다. 선형성에 의해 상수류가 \\(2\\)이면 결과는 \\(2[M]\\)이다.",
    "choices": [
      "\\([M]\\)",
      "\\(2[M]\\)",
      "\\(0\\)",
      "\\(-2[M]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at16.spanier.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향을 준 토러스 \\(T^2=S^1\\times S^1\\)에서 \\(a,b\\in H^1(T^2;\\mathbb Z)\\)를 각 원 인자의 양의 생성원의 당김이라 하자. \\(\\langle (2a+b)\\smile(a+2b),[T^2]\\rangle\\)을 구하라. 정수로 답하라.",
    "why": "\\(a^2=b^2=0\\), \\(b\\smile a=-a\\smile b\\)이므로 전개하면 \\(3a\\smile b\\)가 된다. 인자 순서에 맞는 곱 방향에 의해 \\(\\langle a\\smile b,[T^2]\\rangle=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at16.spanier.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계를 가진 콤팩트 가향 4차원 다양체 \\(M\\)에서 \\(H^1(M;\\mathbb Z)\\)와 Poincaré–Lefschetz 쌍대인 군은? 단, 선택지의 호몰로지는 정수 계수로 취한다.",
    "why": "절대 코호몰로지는 상대 호몰로지와 차수 4−1에서 대응한다.",
    "choices": [
      "\\(H_1(M)\\)",
      "\\(H_3(M)\\)",
      "\\(H_1(M,\\partial M)\\)",
      "\\(H_3(M,\\partial M)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at16.spanier.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 5차원 다양체에서 \\(H_1(M;\\mathbb Z)=\\mathbb Z/7\\)이다. \\(H_3(M;\\mathbb Z)\\)의 비틀림 부분군은?",
    "why": "쌍대성으로 \\(H_3\\cong H^2\\)이고 보편계수정리에서 비틀림은 \\(\\operatorname{Ext}(H_1,\\mathbb Z)=\\mathbb Z/7\\)이다.",
    "choices": [
      "\\(\\mathbb Z/7\\)",
      "0",
      "\\(\\mathbb Z/49\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at16.spanier.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 6차원 다양체의 Euler 특성이 2이고 유리수 Betti 수가 \\(b_1=1,b_2=4\\)이다. \\(b_3\\)은? 정수로 답하라.",
    "why": "쌍대성으로 \\(2=2-2+8-b_3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at16.spanier.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 비가향 \\(n\\)차원 다양체 \\(N\\)의 방향 국소계수를 \\(\\mathcal O\\)라 하자. 항상 성립하는 것은?",
    "why": "국소계수 기본류와 cap product를 취하면 \\(H^0(N;\\mathbb Z)\\cong H_n(N;\\mathcal O)\\)이다.",
    "choices": [
      "\\(H_n(N;\\mathbb Z)=\\mathbb Z\\)",
      "\\(H^0(N;\\mathcal O)=\\mathbb Z\\)",
      "\\(H_n(N;\\mathcal O)=\\mathbb Z\\)",
      "\\(H_n(N;\\mathbb F_2)=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at16.spanier.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 닫힌 연결 가향 4차원 다양체의 유리수 중간차수 교차형식은 양의 정부호이다.",
    "why": "반례는 \\(S^2\\times S^2\\)이다. 두 인자의 기본류는 자기교차 0, 상호교차 1이므로 부정부호이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("spanier",6,["at16.spanier.ch06"]);
MA.challenge.registerTopic("at16.spanier.ch09",[
  {
    "id": "at16.spanier.ch09.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제1사분면 호몰로지 스펙트럼 열이 \\(H_*\\)에 강수렴한다. \\(H_4\\)의 여과 몫에 기여할 수 있는 위치는?",
    "why": "전체 차수는 p+q이다.",
    "choices": [
      "\\((4,4)\\)",
      "\\((1,3)\\)",
      "\\((2,3)\\)",
      "\\((0,5)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at16.spanier.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\pi_4(S^3)\\cong\\mathbb Z/2\\)라고 하자. \\(\\pi_4(S^3\\times S^3)\\)의 최소 생성원 수는? 정수로 답하라.",
    "why": "곱의 호모토피 군은 두 2차 순환군의 직합이며 2차원 이진 벡터공간이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at16.spanier.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Hopf 사상 \\(\\eta:S^3\\to S^2\\)가 \\(\\pi_3(S^2)\\cong\\mathbb Z\\)의 생성원이라 하자. 차수가 \\(-2\\)인 기점 보존 사상 \\(g:S^3\\to S^3\\)에 대해 \\([\\eta\\circ g]\\)는?",
    "why": "\\([g]=-2[\\operatorname{id}_{S^3}]\\)이고 \\(\\eta_*\\)는 군 준동형이므로 \\([\\eta\\circ g]=-2[\\eta]\\)이다.",
    "choices": [
      "\\(-2[\\eta]\\)",
      "\\(2[\\eta]\\)",
      "\\(4[\\eta]\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at16.spanier.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "코호몰로지 스펙트럼 열에서 \\(d_r\\)의 이중 차수는 \\((r,1-r)\\)이다. \\(E_3^{2,6}\\)에서 출발하는 \\(d_3\\)의 도착항 \\(E_3^{p,q}\\)의 두 번째 첨자 \\(q\\)를 구하라. 정수로 답하라.",
    "why": "\\(d_3\\)의 이중 차수는 \\((3,-2)\\)이므로 도착항은 \\(E_3^{5,4}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at16.spanier.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^4\\)의 3차 호모토피 군은?",
    "why": "셀룰러 근사로 4차원 구면은 3-연결이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/3\\)",
      "0"
    ],
    "answerIndex": 3
  },
  {
    "id": "at16.spanier.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 계수 강수렴 스펙트럼 열에서 한 전체 차수의 비영 여과 몫이 두 개이고 각각 \\(\\mathbb Z/4\\)이다. 목표 군에 대해 반드시 성립하는 것은?",
    "why": "짧은 완전열에서 유한군의 위수는 곱해지지만 분할 여부는 결정되지 않는다.",
    "choices": [
      "\\(\\mathbb Z/16\\)과 동형",
      "\\((\\mathbb Z/4)^2\\)와 동형",
      "위수가 16",
      "지수가 2"
    ],
    "answerIndex": 2
  },
  {
    "id": "at16.spanier.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Hopf 올다발 \\(S^3\\to S^7\\to S^4\\)에서 \\(\\pi_6(S^3)=\\mathbb Z/12\\)임을 사용하라. \\(\\pi_7(S^4)\\)에서 \\(\\pi_7(S^7)\\)의 상의 지수는? 정수로 답하라.",
    "why": "긴 완전열에서 몫은 \\(\\pi_6(S^3)\\) 전체와 동형이다. 이는 \\(\\pi_6(S^7)=0\\)이기 때문이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "at16.spanier.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단일연결 밑공간 \\(S^5\\) 위의 올다발 \\(S^2\\to E\\to S^5\\)를 생각하자. 정수 호몰로지 Serre 스펙트럼 열로 반드시 얻는 결론은?",
    "why": "비영 위치는 \\((0,0),(0,2),(5,0),(5,2)\\)뿐이다. 가능한 미분은 모두 영이고 전체 차수 7에는 하나의 몫만 있다.",
    "choices": [
      "\\(H_4(E)=\\mathbb Z\\)",
      "\\(H_7(E)=\\mathbb Z\\)",
      "\\(H_2(E)=0\\)",
      "\\(H_5(E)=\\mathbb Z/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at16.spanier.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 기점 보존 사상 \\(f:S^3\\to S^2\\)에 대해 붙임 공간 \\(S^2\\cup_fD^4\\)의 정수 코호몰로지 환은 \\(S^2\\vee S^4\\)의 것과 동형이다.",
    "why": "Hopf 사상을 붙이면 \\(\\mathbb{CP}^2\\)가 된다. 그 2차 생성원의 제곱은 4차 생성원이지만, \\(S^2\\vee S^4\\)에서는 이 제곱이 0이다. 가법적 셀룰러 군만으로는 곱을 복원할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("spanier",9,["at16.spanier.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at16.spanier.ch06.q01",
  "at16.spanier.ch06.q02",
  "at16.spanier.ch06.q03",
  "at16.spanier.ch06.q04",
  "at16.spanier.ch06.q05",
  "at16.spanier.ch06.q06",
  "at16.spanier.ch06.q07",
  "at16.spanier.ch06.q08",
  "at16.spanier.ch06.q09",
  "at16.spanier.ch09.q01",
  "at16.spanier.ch09.q02",
  "at16.spanier.ch09.q03",
  "at16.spanier.ch09.q04",
  "at16.spanier.ch09.q05",
  "at16.spanier.ch09.q06",
  "at16.spanier.ch09.q07",
  "at16.spanier.ch09.q08",
  "at16.spanier.ch09.q09"
] });
