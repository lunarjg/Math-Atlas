// Original bilingual chapter battles for vermani.
'use strict';
MA.challenge.registerTopic("ha16.vermani.ch10",[
  {
    "id": "ha16.vermani.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 영이 아닌 가군의 사영 차원은?",
    "why": "모든 벡터 공간은 자유 가군이다.",
    "choices": [
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha16.vermani.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨군 \\(\\mathbb Q\\)의 \\(\\mathbb Z\\) 위 사영 차원은?",
    "why": "\\(\\mathbb Z\\)는 유전환이므로 사영 차원은 1 이하이다. \\(\\mathbb Q\\)는 영이 아닌 가분군인데 자유 아벨군은 가분 원소를 갖지 않는다. \\(\\mathbb Z\\) 위 사영 가군은 자유이므로 차원은 1이다.",
    "choices": [
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha16.vermani.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수환 위에서 단사 가군인 것은?",
    "why": "\\(\\mathbb Q\\)는 가분 가군이며 정수환 위 가분 가군은 단사이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha16.vermani.ch10.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[x,y,z]\\)의 대역 차원을 구하라. \\(k\\)는 체이다. 답은 정수로 입력하라.",
    "why": "힐베르트 syzygy 정리로 상계 3, 원점의 잉여체의 Koszul 분해로 하계 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ha16.vermani.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\)에서 \\(M=R/(x)\\oplus R\\)의 사영 차원을 구하라. 답은 정수로 입력하라.",
    "why": "직합의 사영 차원은 각 성분의 최댓값이다. 첫 성분은 1, 둘째는 0이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ha16.vermani.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[t]\\)라 하자. 정칙 가군 \\(R\\)의 사영 차원과 단사 차원을 순서대로 구하라.",
    "why": "\\(R\\)은 자유이므로 사영 차원은 0이다. 주 아이디얼 정역이므로 전체 차원은 1 이하이고, \\(\\operatorname{Ext}^1_R(R/(t),R)\\cong R/(t)\\ne0\\)이므로 단사 차원은 1이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha16.vermani.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정확열 \\(0\\to A\\to P\\to B\\to0\\)에서 \\(P\\)는 사영이고 \\(\\operatorname{pd}B=4\\)이다. 반드시 성립하는 것은?",
    "why": "차원 이동으로 양의 차수에서 \\(\\operatorname{Ext}^i(A,-)\\cong\\operatorname{Ext}^{i+1}(B,-)\\)이다. 따라서 정확히 3이다.",
    "choices": [
      "\\(\\operatorname{pd}A=0\\)",
      "\\(\\operatorname{pd}A=2\\)",
      "\\(\\operatorname{pd}A=3\\)",
      "\\(\\operatorname{pd}A=4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha16.vermani.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y,z]\\), \\(I=(x,y,z)\\)일 때 \\(\\operatorname{pd}_R I+\\operatorname{pd}_R(R/(x,y))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "잉여체의 Koszul 분해는 길이 3이고 차원 이동으로 I의 차원은 2이다. 정칙열 x,y의 Koszul 분해는 길이 2이며 원점에서 최소이다. 합은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha16.vermani.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 가환 Noether 환에서 유한 생성 가군의 유한 평탄 차원은 반드시 0이다.",
    "why": "정수환 위 \\(\\mathbb Z/2\\mathbb Z\\)는 길이 1의 자유 분해를 가지지만 평탄하지 않다. 2의 곱셈 단사성이 텐서 후 사라진다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("vermani",10,["ha16.vermani.ch10"]);
MA.challenge.registerTopic("ha16.vermani.ch12",[
  {
    "id": "ha16.vermani.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아벨 군 \\(A\\)에 대해 \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z,A)\\)는?",
    "why": "정수환 자체는 자유 가군이다.",
    "choices": [
      "\\(0\\)",
      "\\(A\\)",
      "\\(A/2A\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha16.vermani.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/4\\mathbb Z,\\mathbb Z)\\)는 어느 군과 동형인가?",
    "why": "4의 곱셈으로 주어진 자유 분해에 Hom을 적용하면 여핵은 정수의 4배 부분군에 대한 몫이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha16.vermani.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨군의 짧은 정확열 \\(0\\to A\\to B\\to C\\to0\\)에 대해 다음 중 분할의 충분조건은?",
    "why": "\\(A\\)가 가분이면 단사 가군이므로 \\(A\\)의 항등 사상이 \\(B\\to A\\)로 연장된다. 다른 조건은 \\(0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0\\)에서 실패한다.",
    "choices": [
      "A가 자유이다.",
      "A가 가분군이다.",
      "B가 자유이다.",
      "C가 유한군이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha16.vermani.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6,\\mathbb Q/\\mathbb Z)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "6의 곱셈으로 주어지는 자유 분해를 텐서하면 \\(\\mathbb Q/\\mathbb Z\\)에서 6배 사상의 핵이 나온다. 이 핵은 \\(1/6+\\mathbb Z\\)가 생성하므로 원소가 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ha16.vermani.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 생성 자유 아벨 군의 사슬 복합체가 0,1,2차에서 각각 계수 2,5,1이고 나머지는 0이다. 유리수 계수 호몰로지의 오일러 지표를 구하라. 답은 정수로 입력하라.",
    "why": "오일러 지표는 사슬군 계수의 교대합과 같으므로 2−5+1=−2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ha16.vermani.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유 아벨 사슬 복합체가 \\(H_1\\cong\\mathbb Z/6\\mathbb Z\\), \\(H_2\\cong\\mathbb Z\\)를 갖는다. \\(H^2(-;\\mathbb Z/4\\mathbb Z)\\)의 동형 유형은?",
    "why": "보편계수 정리의 비자연적 분할을 사용한다. Ext 항은 \\(\\mathbb Z/2\\mathbb Z\\), Hom 항은 \\(\\mathbb Z/4\\mathbb Z\\)이다.",
    "choices": [
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\((\\mathbb Z/2\\mathbb Z)^3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha16.vermani.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0\\to\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\mathbb Z/3\\mathbb Z\\to0\\)에 \\(\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z/3\\mathbb Z)\\)를 적용한다. 연결 사상 \\(\\operatorname{Hom}(\\mathbb Z,\\mathbb Z/3\\mathbb Z)\\to\\operatorname{Ext}^1(\\mathbb Z/3\\mathbb Z,\\mathbb Z/3\\mathbb Z)\\)은?",
    "why": "앞 사상은 3의 곱셈이므로 0이고 뒤 Ext 항은 자유성으로 0이다. 정확성으로 연결 사상은 동형이다.",
    "choices": [
      "영사상",
      "단사이지만 전사가 아님",
      "전사이지만 단사가 아님",
      "동형"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha16.vermani.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 자유 아벨 사슬 복합체 C,D는 각각 1차에서 0차로 가는 미분만 가지며 그 행렬은 각각 \\(\\operatorname{diag}(2,6)\\), \\((4)\\)이다. 총 텐서 복합체의 \\(H_1(C\\otimes D)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "두 복합체의 양의 차수 호몰로지는 0이다. Künneth 정리로 1차 호몰로지는 \\(\\operatorname{Tor}_1(\\mathbb Z/2\\oplus\\mathbb Z/6,\\mathbb Z/4)\\cong(\\mathbb Z/2)^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha16.vermani.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 자유 아벨 사슬 복합체 두 개의 유리수 계수 호몰로지가 모든 차수에서 동형이면 정수 계수 코호몰로지도 모든 차수에서 동형이다.",
    "why": "1차에서 0차로의 미분이 각각 2와 3의 곱셈인 복합체를 비교하라. 유리수 호몰로지는 모두 0이지만 정수 1차 코호몰로지는 각각 \\(\\mathbb Z/2\\), \\(\\mathbb Z/3\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("vermani",12,["ha16.vermani.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha16.vermani.ch10.q01",
  "ha16.vermani.ch10.q02",
  "ha16.vermani.ch10.q03",
  "ha16.vermani.ch10.q04",
  "ha16.vermani.ch10.q05",
  "ha16.vermani.ch10.q06",
  "ha16.vermani.ch10.q07",
  "ha16.vermani.ch10.q08",
  "ha16.vermani.ch10.q09",
  "ha16.vermani.ch12.q01",
  "ha16.vermani.ch12.q02",
  "ha16.vermani.ch12.q03",
  "ha16.vermani.ch12.q04",
  "ha16.vermani.ch12.q05",
  "ha16.vermani.ch12.q06",
  "ha16.vermani.ch12.q07",
  "ha16.vermani.ch12.q08",
  "ha16.vermani.ch12.q09"
] });
