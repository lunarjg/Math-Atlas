// Original bilingual chapter battles for lam1.
'use strict';
MA.challenge.registerTopic("ri01.lam.ch03",[
  {
    "id": "ri01.lam.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소수체 위 순환군 \\(C_7\\)의 단순 좌 가군의 가능한 차원은?",
    "why": "군환은 가환 반단순환이며 모든 단순 성분은 복소수체이다.",
    "choices": [
      "1",
      "2",
      "3",
      "7"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri01.lam.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3[C_3]\\)에서 생성원 \\(g\\)에 대해 Jacobson 근기는 어느 아이디얼인가?",
    "why": "군환은 \\(\\mathbb F_3[t]/(t^3)\\)이며 \\(t=g-1\\)이다.",
    "choices": [
      "\\((0)\\)",
      "\\(((g-1)^2)\\)",
      "\\((g-1)\\)",
      "\\((1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri01.lam.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 \\(G\\)와 표수 0인 체 \\(k\\)에 대해 유한차원 좌 \\(kG\\)-가군의 부분가군은 어떤 성질을 갖는가?",
    "why": "Maschke 정리에 의해 모든 부분가군은 가군 직합 보충을 갖는다.",
    "choices": [
      "항상 단순하다",
      "직합 보충을 갖는다",
      "항상 자유 가군이다",
      "항상 충실하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri01.lam.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H=\\langle(12)\\rangle\\subset S_3\\)에 대해 왼쪽 정규가군 \\(\\mathbb C[S_3]\\)의 \\(H\\)-고정 부분공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(H\\)는 군 원소로 이루어진 기저에 왼쪽 곱셈으로 작용한다. 고정 벡터의 계수는 각 궤도에서 일정하고 궤도는 \\(6/2=3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ri01.lam.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수체 위 유한군의 모든 1차원 표현은 교환자 부분군에서 자명하다.",
    "why": "표현의 상이 가환군 \\(\\mathbb C^\\times\\)에 포함된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri01.lam.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수 좌 \\(G\\)-가군 \\(V\\)가 서로 동형이 아닌 유한차원 단순 가군 \\(U,W\\)에 대해 \\(U^{\\oplus2}\\oplus W^{\\oplus3}\\)와 동형이다. \\(\\operatorname{End}_G(V)\\)의 환 구조는?",
    "why": "유한차원 단순 복소수 가군에 Schur 보조정리를 적용하면 교차 Hom은 0이고 각 자기준동형환은 복소수체이다.",
    "choices": [
      "\\(M_5(\\mathbb C)\\)",
      "\\(\\mathbb C^5\\)",
      "\\(M_6(\\mathbb C)\\)",
      "\\(M_2(\\mathbb C)\\times M_3(\\mathbb C)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri01.lam.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수체 위 \\(C_5\\)의 단순 좌 군환 가군 중 비자명한 것의 자기준동형환은?",
    "why": "비자명한 5차 단위근은 켤레쌍을 이루며 대응하는 실수 기약 이차인수의 몫체는 복소수체이다.",
    "choices": [
      "\\(\\mathbb R\\)",
      "\\(\\mathbb C\\)",
      "\\(M_2(\\mathbb R)\\)",
      "\\(\\mathbb H\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri01.lam.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "위수 24인 유한군의 복소수 기약 표현 차원이 \\(1,1,2,3,d\\)로 모두 나열되었다. \\(d\\)를 구하라. 답은 정수로 입력하라.",
    "why": "차원 제곱합 공식에서 \\(d^2=24-1-1-4-9=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ri01.lam.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)의 원소 \\(h\\)의 위수는 2이다. 단순 복소 표현 \\(U\\)의 차원이 4이고 \\(h\\)의 \\(U\\) 위 대각합이 \\(-2\\)라 하자. 왼쪽 정규가군 \\(\\mathbb C[G]\\)의 \\(U\\)-동질성분에서 \\(h\\)의 \\(-1\\)-고유공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(U\\)에서 두 고유값의 중복도 합은 4이고 차는 \\(-2\\)이므로 \\(-1\\)의 중복도는 3이다. 정규가군에 \\(U\\)가 네 번 나타나므로 동질성분에서는 \\(4\\cdot3=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("lam1",3,["ri01.lam.ch03"]);
MA.challenge.registerTopic("ri01.lam.ch04",[
  {
    "id": "ri01.lam.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다음 중 소환이 아닌 환은?",
    "why": "직접곱의 두 좌표 아이디얼은 비영이지만 곱이 0이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(M_2(\\mathbb Q)\\)",
      "\\(\\mathbb Q\\times\\mathbb Q\\)",
      "\\(\\mathbb Q[x]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri01.lam.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 단위원환이 좌 원시환일 필요충분조건은?",
    "why": "단순 가군은 극대 아이디얼에 의한 몫이며 충실하려면 그 아이디얼이 0이어야 한다.",
    "choices": [
      "체이다",
      "정역이다",
      "Noether 환이다",
      "축소환이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri01.lam.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=M_3(\\mathbb Q)\\)의 충실 단순 좌 가군은 어느 것인가? 작용은 표준 행렬 작용 또는 좌 정칙 작용이다.",
    "why": "열벡터 공간은 모든 행렬의 작용 아래 단순하며 작용의 핵은 0이다.",
    "choices": [
      "\\(R\\)",
      "\\(\\mathbb Q^3\\)",
      "\\((\\mathbb Q^3)^{\\oplus2}\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri01.lam.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=M_4(\\mathbb F_2)\\)의 표준 단순 좌 가군 \\(V=\\mathbb F_2^4\\)의 자기준동형환 원소 수는? 답은 정수로 입력하라.",
    "why": "모든 행렬과 교환하는 선형사상은 스칼라뿐이므로 원소 수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ri01.lam.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 좌 원시 단위원환은 Jacobson 근기가 0이다.",
    "why": "Jacobson 근기는 모든 단순 좌 가군을 소멸시키며 충실 단순 가군의 소멸자는 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri01.lam.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한차원 \\(\\mathbb Q\\)-벡터공간 \\(V\\)에 대해 \\(R=\\operatorname{End}_{\\mathbb Q}(V)\\)이다. 옳은 것은?",
    "why": "자연 좌 가군은 충실 단순이지만 유한 계수(rank) 사상들이 비영 진 아이디얼을 이룬다.",
    "choices": [
      "소환이 아니다",
      "단순환이다",
      "좌 원시환이지만 단순환은 아니다",
      "가환환이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri01.lam.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원환 \\(R\\)의 충실 단순 좌 가군 \\(V\\)에 대해 \\(D=\\operatorname{End}_R(V)^{op}\\)이고 \\(V\\)는 유한차원 우 \\(D\\)-공간이다. 밀도정리로 얻는 결론은?",
    "why": "우 \\(D\\)-기저 전체의 상을 지정할 수 있으므로 자연 작용은 전사이고 충실성으로 단사이다.",
    "choices": [
      "\\(R\\cong D\\) 항상",
      "\\(R\\) 가환",
      "\\(R\\) 비단순",
      "\\(R\\cong\\operatorname{End}_D(V)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri01.lam.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R\\)을 크기 \\(2,1,3\\)의 대각 블록을 갖는 \\(\\mathbb F_3\\) 위 블록 상삼각행렬환이라 하자. 모든 왼쪽 원시 아이디얼의 교집합의 \\(\\mathbb F_3\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "엄밀히 위쪽인 블록들로 이루어진 아이디얼은 멱영이어서 모든 단순 가군에 자명하게 작용한다. 그 몫은 세 단순 행렬환의 곱으로 Jacobson 근기가 0이므로 교집합은 정확히 이 아이디얼이다. 차원은 \\(2\\cdot1+2\\cdot3+1\\cdot3=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "ri01.lam.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(\\mathbb Q)\\times M_3(\\mathbb Q)\\times\\mathbb Q\\)에서 서로 다른 소 아이디얼 두 개의 교집합으로 얻을 수 있는 서로 다른 아이디얼의 수는? 답은 정수로 입력하라.",
    "why": "소 아이디얼은 세 좌표 사영의 핵뿐이다. 두 핵의 교집합은 남은 한 좌표 성분이므로 세 개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lam1",4,["ri01.lam.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ri01.lam.ch03.q01",
  "ri01.lam.ch03.q02",
  "ri01.lam.ch03.q03",
  "ri01.lam.ch03.q04",
  "ri01.lam.ch03.q05",
  "ri01.lam.ch03.q06",
  "ri01.lam.ch03.q07",
  "ri01.lam.ch03.q08",
  "ri01.lam.ch03.q09",
  "ri01.lam.ch04.q01",
  "ri01.lam.ch04.q02",
  "ri01.lam.ch04.q03",
  "ri01.lam.ch04.q04",
  "ri01.lam.ch04.q05",
  "ri01.lam.ch04.q06",
  "ri01.lam.ch04.q07",
  "ri01.lam.ch04.q08",
  "ri01.lam.ch04.q09"
] });
