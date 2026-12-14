// Original bilingual chapter battles for weibel.
'use strict';
MA.challenge.registerTopic("ha04.weibel.ch08",[
  {
    "id": "ha04.weibel.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단체 아벨군은 단체 범주 \\(\\Delta\\)에서 아벨군 범주로 가는 어떤 함자인가?",
    "why": "순서 보존 사상의 방향을 뒤집는다.",
    "choices": [
      "공변",
      "반변",
      "상수 함자만",
      "충실 함자만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha04.weibel.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단체 아벨군에서 \\(d_1s_1:A_2\\to A_2\\)는 무엇인가?",
    "why": "단체 항등식 \\(d_js_j=1\\)을 적용한다.",
    "choices": [
      "\\(0\\)",
      "\\(s_0d_0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha04.weibel.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상수 단체 아벨군 \\(A_n=\\mathbb Z^7\\)의 정규화 사슬군 \\(N_3=A_3/\\sum_i s_iA_2\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "퇴화 사상이 항등이므로 몫은 영군이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "ha04.weibel.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 2-단체의 자유 정수 단체 사슬에서 교대 면 미분을 쓴다. \\([012]\\)의 경계는?",
    "why": "\\(\\partial=\\sum_i(-1)^id_i\\)에서 꼭짓점을 차례로 삭제한다.",
    "choices": [
      "\\([12]-[02]+[01]\\)",
      "\\([12]+[02]+[01]\\)",
      "\\([02]-[12]+[01]\\)",
      "\\([01]-[12]-[02]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha04.weibel.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화 사슬군이 차수 0, 1, 2에서 각각 랭크 2, 5, 4인 차수별로 자유인 단체 아벨군이 있다. Dold–Kan 분해에 따른 \\(A_2\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "순서 보존 전사 개수는 각각 1, 2, 1이므로 \\(2+2\\cdot5+4=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "ha04.weibel.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단체 아벨군 \\(A\\)의 정규화 사슬 복합체가 1차와 0차에서 \\(\\mathbb Z^2\\)이고 다른 차수에서는 0이다. 미분이 \\((x,y)\\mapsto(4x+2y,6x+3y)\\)이면 \\((\\pi_0A,\\pi_1A)\\)는?",
    "why": "미분의 핵은 \\((-1,2)\\)로 자유 생성된다. 상은 원시 벡터 \\((2,3)\\)가 생성하는 격자 전체이므로 여핵은 \\(\\mathbb Z\\)이다. 정규화 호몰로지가 단체 호모토피군을 계산한다.",
    "choices": [
      "\\((\\mathbb Z\\oplus\\mathbb Z/2,\\mathbb Z)\\)",
      "\\((\\mathbb Z,0)\\)",
      "\\((0,\\mathbb Z)\\)",
      "\\((\\mathbb Z,\\mathbb Z)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha04.weibel.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단체 아벨군 \\(A\\)의 비정규화 사슬 복합체를 \\(C\\), 퇴화 부분복합체를 \\(D\\), 몫을 \\(N=C/D\\)라 하자. 사슬 사상 \\(f:C\\to B\\)가 주어졌을 때 항상 성립하는 것은?",
    "why": "사슬 복합체의 정규화 분해 \\(C\\cong N\\oplus D\\)에서 \\(D\\)는 축약 가능하다. 따라서 \\(D\\) 위에서 \\(f\\)는 영 사상과 사슬 호모토픽이고, \\(N\\) 위에서의 성분을 몫 사상과 합성하면 \\(f\\)와 사슬 호모토픽이다.",
    "choices": [
      "\\(f\\) 자체가 반드시 \\(N\\)을 거쳐 인수분해된다.",
      "\\(f\\)는 \\(N\\)을 거치는 사슬 사상과 사슬 호모토픽이다.",
      "\\(f\\)가 퇴화 사슬에 비영이면 영 사상과 사슬 호모토픽일 수 없다.",
      "\\(D\\)가 0이 아니면 \\(C\\to N\\)은 유사동형일 수 없다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha04.weibel.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 단체 벡터공간 \\(A\\)에서 \\(\\dim_k A_0=1\\), \\(\\dim_k A_1=4\\), \\(\\dim_k A_2=12\\), \\(\\dim_k A_3=28\\)이고 정규화 사슬은 3차를 넘으면 0이다. \\(\\pi_0A\\cong k\\)이고 \\(\\pi_1A=0\\)일 때, \\(\\dim_k\\pi_2 A-\\dim_k\\pi_3 A\\)는? 답은 정수로 입력하라.",
    "why": "Dold–Kan 분해로 정규화 사슬 차원은 차례로 \\(1,3,5,3\\)이다. 사슬과 호몰로지의 오일러 특성을 비교하면 \\(1-3+5-3=1+\\dim_k\\pi_2 A-\\dim_k\\pi_3 A\\)이므로 답은 \\(-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "ha04.weibel.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 단체 아벨군 사상 \\(f:A\\to B\\)에 대해, 정규화 사슬 사상 \\(N(f)\\)가 호몰로지에 동형을 유도하면 \\(f\\)는 정규화 사슬 수준에서 사슬 호모토피 역을 갖는다.",
    "why": "\\(\\mathbb Z\\xrightarrow{2}\\mathbb Z\\)를 1차와 0차에 놓고 \\(\\mathbb Z/2\\)를 0차에 놓자. 몫 사상은 유사동형이지만 반대 방향 사슬 사상은 0뿐이므로 역이 없다. Dold–Kan 대응으로 이 사슬 사상은 단체 아벨군 사상에서 온다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("weibel",8,["ha04.weibel.ch08"]);
MA.challenge.registerTopic("ha04.weibel.ch10",[
  {
    "id": "ha04.weibel.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "코사슬 관례에서 \\(D(\\mathbb Z)\\)는 호모토피 범주에서 어떤 사상들을 가역화하여 얻는가?",
    "why": "모든 코호몰로지에서 동형을 유도하는 유사동형을 가역화한다.",
    "choices": [
      "영 사상",
      "모든 단사 사상",
      "유사동형",
      "모든 전사 사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha04.weibel.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "코사슬 복합체 \\(C\\)에 대해 \\(C[1]^n=C^{n+1}\\), \\(d_{C[1]}=-d_C\\)이다. \\(H^4(C[1])\\)은?",
    "why": "이동은 코호몰로지 차수를 하나 올린다.",
    "choices": [
      "\\(H^5(C)\\)",
      "\\(H^3(C)\\)",
      "\\(H^4(C)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha04.weibel.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 가군을 차수 0에 놓는다. \\(D(\\mathbb Z)\\)에서 \\(\\operatorname{Hom}(\\mathbb Z,\\mathbb Z^4)\\)의 정수 랭크는?",
    "why": "차수 0의 유도 범주 사상은 보통 가군 사상과 같아 \\(\\mathbb Z^4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha04.weibel.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "코사슬 사상 \\(f:A\\to B\\)의 표준 사상뿔 삼각형에서 세 번째 대상은?",
    "why": "표준 삼각형은 \\(A\\to B\\to\\operatorname{Cone}(f)\\to A[1]\\)이다.",
    "choices": [
      "\\(A[-1]\\)",
      "\\(B[1]\\)",
      "\\(\\ker f\\)",
      "\\(\\operatorname{Cone}(f)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha04.weibel.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 0의 정수 가군 사이의 곱하기 9 사상 \\(f:\\mathbb Z\\to\\mathbb Z\\)에 대해 표준 코사슬 사상뿔의 \\(H^0\\)의 원소 수는?",
    "why": "사상뿔은 차수 -1, 0에서 곱하기 9이므로 여핵은 \\(\\mathbb Z/9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ha04.weibel.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "코사슬 복합체 \\(C=(\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2)\\)를 차수 -2,-1,0에 놓고 마지막 사상은 몫 사상으로 둔다. 옳은 판정은?",
    "why": "완전하므로 유도 범주에서 영이다. 축약 가능하려면 마지막 전사가 분할되어야 하지만 \\(\\mathbb Z\\)에는 비영 2-비틀림이 없다.",
    "choices": [
      "호모토피 범주에서도 영이다",
      "유도 범주에서 영이지만 호모토피 범주에서는 영이 아니다",
      "유도 범주에서 영이 아니다",
      "마지막 전사가 분할된다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha04.weibel.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C\\)를 \\(\\mathbb Z\\xrightarrow{12}\\mathbb Z\\)가 코체인 차수 \\(-1,0\\)에 놓인 복합체라 하고 \\(R=\\mathbb Z_{(3)}\\)라 하자. \\(V=C\\otimes^{\\mathbf L}_{\\mathbb Z} R\\)일 때 \\(D(R)\\)에서 \\(V\\)와 \\(V\\otimes_R^{\\mathbf L}R/(3)\\)는 각각 무엇과 동형인가?",
    "why": "\\(C\\)는 유계 자유 복합체이며 \\(R\\)에서 12와 3은 단원배 관계이다. 따라서 \\(V\\simeq R/(3)\\)이고, 계수를 \\(R/(3)\\)으로 바꾼 자유 모형에서는 미분이 0이라 차수 \\(-1,0\\)의 두 복사본이 남는다.",
    "choices": [
      "\\(R/(3)\\), \\(R/(3)\\oplus(R/(3))[1]\\)",
      "\\(R/(3)\\), \\(R/(3)\\)",
      "\\(0\\), \\(0\\)",
      "\\(R/(3)\\), \\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha04.weibel.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 가군을 차수 0에 놓는다. \\(f:\\mathbb Z/8\\to\\mathbb Z/12\\)를 \\(f(1)=6\\)으로 정의하고 표준 코체인 사상뿔을 \\(T=\\operatorname{Cone}(f)\\)라 하자. \\(\\operatorname{Hom}_{D(\\mathbb Z)}(\\mathbb Z/12,T)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "\\(H^{-1}T=\\ker f\\cong \\mathbb Z/4\\)이고 \\(H^0T=\\operatorname{coker}f\\cong\\mathbb Z/6\\)이다. 절단 삼각형에 \\(\\operatorname{Hom}_{D(\\mathbb Z)}(\\mathbb Z/12,-)\\)를 적용하면 \\(\\operatorname{Ext}^1(\\mathbb Z/12,\\mathbb Z/4)\\)에서 시작해 \\(\\operatorname{Hom}(\\mathbb Z/12,\\mathbb Z/6)\\)으로 끝나는 짧은 정확열을 얻는다(음의 Ext는 소멸하고 \\(\\mathbb Z\\)의 전역 차원은 1이다). 양 끝의 원소 수는 4와 6이므로 답은 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ha04.weibel.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 사영 정수 가군 코사슬 복합체 사이의 모든 유사동형은 사슬 호모토피 동치이다.",
    "why": "사상뿔은 유계 비순환 사영 복합체이다. 최고 차수부터 완전열을 분할하면 축약 가능하므로 원래 사상은 호모토피 동치이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("weibel",10,["ha04.weibel.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha04.weibel.ch08.q01",
  "ha04.weibel.ch08.q02",
  "ha04.weibel.ch08.q03",
  "ha04.weibel.ch08.q04",
  "ha04.weibel.ch08.q05",
  "ha04.weibel.ch08.q06",
  "ha04.weibel.ch08.q07",
  "ha04.weibel.ch08.q08",
  "ha04.weibel.ch08.q09",
  "ha04.weibel.ch10.q01",
  "ha04.weibel.ch10.q02",
  "ha04.weibel.ch10.q03",
  "ha04.weibel.ch10.q04",
  "ha04.weibel.ch10.q05",
  "ha04.weibel.ch10.q06",
  "ha04.weibel.ch10.q07",
  "ha04.weibel.ch10.q08",
  "ha04.weibel.ch10.q09"
] });
