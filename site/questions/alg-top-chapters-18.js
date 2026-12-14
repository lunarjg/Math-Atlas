// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at18.may.ch08",[
  {
    "id": "at18.may.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점이 경계에 있는 \\(D^3\\)에서 경계 포함 \\(S^2\\hookrightarrow D^3\\)의 축소 호모토피 여섬유는?",
    "why": "경계 포함은 cofibration이므로 몫 \\(D^3/S^2\\cong S^3\\)으로 계산한다.",
    "choices": [
      "\\(S^2\\)",
      "\\(D^3\\)",
      "\\(S^3\\)",
      "\\(S^4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at18.may.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점 보존 사상 \\(*\\to S^4\\)의 호모토피 섬유는 무엇과 호모토피 동치인가?",
    "why": "호모토피 섬유의 경로 모형은 기점에서 기점으로 가는 경로들의 공간이다.",
    "choices": [
      "\\(S^4\\)",
      "\\(\\Omega S^4\\)",
      "\\(\\Sigma S^4\\)",
      "\\(*\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at18.may.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점 보존 차수 7 사상 \\(S^2\\to S^2\\)의 호모토피 여섬유 \\(C\\)에 대해 \\(H_2(C;\\mathbb Z)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "여섬유 호몰로지 완전열에서 이 군은 7배 사상의 여핵이므로 \\(\\mathbb Z/7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at18.may.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곱의 기점에서 기점을 잡은 사영 \\(S^2\\times S^3\\to S^2\\)의 호모토피 섬유는?",
    "why": "사영은 fibration이며 실제 섬유는 \\(S^3\\)이다.",
    "choices": [
      "\\(S^3\\)",
      "\\(S^2\\)",
      "\\(S^5\\)",
      "\\(\\Omega S^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at18.may.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점 보존 항등사상 \\(S^3\\to S^3\\)의 호모토피 여섬유는 축약 가능하다.",
    "why": "항등사상의 사상원뿔은 공간의 원뿔과 호모토피 동치이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at18.may.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 보존 fibration \\(F\\to E\\to B\\)에서 \\(E\\)가 축약 가능하고 \\(B\\)가 경로 연결이다. 연결사상 \\(\\Omega B\\to F\\)에 대해 반드시 성립하는 것은?",
    "why": "호모토피 완전열과 성분 수준의 완전성으로 모든 호모토피 군과 경로 성분에서 동형 또는 전단사를 얻는다.",
    "choices": [
      "항상 위상동형이다",
      "항상 상수이다",
      "항상 단사인 연속함수이다",
      "약한 호모토피 동치이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at18.may.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 보존 사상 \\(f:S^3\\vee S^3\\to S^3\\vee S^3\\)의 \\(H_3\\) 행렬이 \\(\\begin{pmatrix}2&1\\\\4&2\\end{pmatrix}\\)이다. 호모토피 여섬유 \\(C_f\\)의 \\(H_4(C_f;\\mathbb Z)\\)의 자유 랭크는? 답은 정수로 입력하라.",
    "why": "완전열에서 해당 군은 주어진 행렬이 정하는 사상의 핵이다. 행렬의 랭크가 1이므로 핵의 자유 랭크는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at18.may.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 보존 fibration 사이의 가환 사상에서 두 연결사상을 \\(\\partial:\\pi_2(B)\\to\\pi_1(F)\\), \\(\\partial^{\\prime}:\\pi_2(B^{\\prime})\\to\\pi_1(F^{\\prime})\\)라 하자. 기저와 섬유의 유도사상이 각각 \\(b_*,a_*\\)이고 동일한 연결사상 부호 규약을 쓴다. 반드시 성립하는 식은?",
    "why": "호모토피 완전열의 자연성으로 연결사상 사각형이 가환한다.",
    "choices": [
      "\\(a_*\\partial=0\\)",
      "\\(a_*\\partial=\\partial^{\\prime} b_*\\)",
      "\\(\\partial^{\\prime} b_*=0\\)",
      "\\(a_*\\partial=-\\partial^{\\prime} b_*\\)가 항상 성립"
    ],
    "answerIndex": 1
  },
  {
    "id": "at18.may.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 보존 fibration \\(F\\to E\\to S^2\\)에서 \\(E\\)는 경로 연결이고 \\(\\pi_2(E)\\to\\pi_2(S^2)\\)의 상은 \\(4\\mathbb Z\\), \\(\\pi_1(E)=0\\)이다. 기점 성분의 \\(\\pi_1(F)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "연결사상은 전사이고 핵은 \\(4\\mathbb Z\\)이다. 따라서 섬유의 기본군은 \\(\\mathbb Z/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("may",8,["at18.may.ch08"]);
MA.challenge.registerTopic("at18.may.ch24",[
  {
    "id": "at18.may.ch24.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점 있는 \\(S^2\\) 위 복소 Hopf 선다발 \\(L\\)에 대해 축소 복소 K군의 원소는?",
    "why": "축소군은 기점 제한의 핵이므로 가상 랭크가 0인 \\([L]-[1]\\)이 해당한다.",
    "choices": [
      "\\([L]\\)",
      "\\([1]\\)",
      "\\([L]-[1]\\)",
      "\\([L]+[1]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at18.may.ch24.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점 있는 \\(S^1\\)의 축소 복소 K군과 축소 실 K군의 순서쌍은?",
    "why": "복소 선다발을 포함한 모든 복소 벡터다발은 원 위에서 자명하다. 실 K군의 축소 부분은 첫 Stiefel–Whitney 류로 검출되는 \\(\\mathbb Z/2\\)이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((0,\\mathbb Z/2)\\)",
      "\\((\\mathbb Z/2,0)\\)",
      "\\((\\mathbb Z,\\mathbb Z)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at18.may.ch24.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 K이론에서 \\(X=S^2\\vee S^4\\vee S^5\\)의 축소 \\(K^0\\)군의 자유 랭크는? 답은 정수로 입력하라.",
    "why": "유한 쐐기합에서 축소군은 직합이고 Bott 주기성으로 짝수 구면은 각각 \\(\\mathbb Z\\), 홀수 구면은 0을 준다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at18.may.ch24.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 K환 \\(K^0(S^2)\\)에서 \\(u=[L]-1\\)을 Hopf 생성원으로 잡으면 \\(u^2\\)는?",
    "why": "\\(\\operatorname{ch}(u)\\)는 2차 코호몰로지에 놓이므로 제곱이 0이다. \\(K^0(S^2)\\)는 비틀림이 없는 군이므로 \\(u^2=0\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(u\\)",
      "\\(2u\\)",
      "\\(1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at18.may.ch24.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점 있는 유한 CW 복합체의 축소 복소 K군에 속하는 모든 원소는 기점에서 랭크가 같은 두 벡터다발의 가상 차이로 표현할 수 있다.",
    "why": "Grothendieck 군의 원소는 두 다발의 차이이며, 기점에 제한했을 때 0이라는 조건은 기점에서 두 다발의 랭크가 같다는 뜻이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at18.may.ch24.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 보존 차수 5 사상 \\(S^3\\to S^3\\)의 사상원뿔 \\(C\\)에 대한 축소 복소 \\(K^0(C)\\)는?",
    "why": "여섬유 K완전열에서 \\(\\widetilde K^{-1}(S^3)=\\mathbb Z\\) 위의 5배 사상의 여핵이 해당 군이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/5\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at18.may.ch24.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 K이론에서 \\(S^2\\)의 Hopf 선다발 \\(L\\)에 대해 \\([L^{\\otimes 3}]-[L^{\\otimes(-2)}]=ku\\)이고 \\(u=[L]-1\\)이다. 정수 \\(k\\)는?",
    "why": "첫 Chern 류는 텐서 거듭제곱에 대해 지수만큼 곱해지고 \\(c_1(u)\\)는 생성원이다. 따라서 \\(k=3-(-2)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at18.may.ch24.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 있는 \\(S^4\\) 위의 랭크 2 복소 벡터다발 \\(E\\)에 대해 둘째 Chern 류가 코호몰로지 생성원의 3배이다. 축소 복소 K군에서 \\([E]-2[1]\\)에 대해 옳은 것은? 여기서 \\([1]\\)은 자명한 복소 선다발의 류이다.",
    "why": "\\(c_1=0\\)이므로 Chern 지표의 4차 성분은 \\(-c_2\\)이다. Bott 생성원의 Chern 지표는 4차 정수 코호몰로지의 생성원이므로 주어진 원소는 부호를 제외하면 생성원의 3배이다.",
    "choices": [
      "0이다",
      "부호를 제외하면 생성원의 3배이다",
      "위수가 3이다",
      "부호를 제외하면 생성원의 6배이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at18.may.ch24.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 있는 \\(S^2\\times S^2\\)에서 두 사영으로 당긴 Hopf 선다발을 \\(L,M\\)이라 하자. \\(\\operatorname{ch}([L^{\\otimes 2}\\otimes M^{\\otimes 3}])\\)의 4차 성분을 \\(c_1(L)c_1(M)\\)의 정수배로 쓸 때 계수는?",
    "why": "두 첫 Chern 류를 \\(x,y\\)라 하면 \\(x^2=y^2=0\\)이다. \\(\\exp(2x+3y)\\)의 4차 성분은 \\(6xy\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("may",24,["at18.may.ch24"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at18.may.ch08.q01",
  "at18.may.ch08.q02",
  "at18.may.ch08.q03",
  "at18.may.ch08.q04",
  "at18.may.ch08.q05",
  "at18.may.ch08.q06",
  "at18.may.ch08.q07",
  "at18.may.ch08.q08",
  "at18.may.ch08.q09",
  "at18.may.ch24.q01",
  "at18.may.ch24.q02",
  "at18.may.ch24.q03",
  "at18.may.ch24.q04",
  "at18.may.ch24.q05",
  "at18.may.ch24.q06",
  "at18.may.ch24.q07",
  "at18.may.ch24.q08",
  "at18.may.ch24.q09"
] });
