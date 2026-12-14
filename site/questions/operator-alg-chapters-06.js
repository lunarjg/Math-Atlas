// Original bilingual chapter battles for davidson-cstar.
'use strict';
MA.challenge.registerTopic("oa06.davidson.ch05",[
  {
    "id": "oa06.davidson.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "등거리 \\(V\\)에 대해 항상 성립하는 식은?",
    "why": "등거리의 정의는 \\(V^*V=I\\)이다.",
    "choices": [
      "\\(VV^*=I\\)",
      "\\(V^*V=I\\)",
      "\\(V^2=I\\)",
      "\\(V=V^*\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa06.davidson.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단측 이동 \\(S\\)의 Toeplitz 대수에서 \\(I-SS^*\\)는 무엇인가?",
    "why": "이동의 치역은 첫 기저벡터의 직교여공간이다.",
    "choices": [
      "항등원",
      "영연산자",
      "계수 1 직교사영",
      "유니터리"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa06.davidson.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P=I-SS^*\\)일 때 \\(S^2P(S^*)^3\\)의 작용은? 기저는 \\(e_0,e_1,\\ldots\\)이다.",
    "why": "세 번 후진한 뒤 첫 좌표만 남기고 두 번 전진한다.",
    "choices": [
      "\\(e_3\\mapsto e_2\\), 나머지는 0",
      "\\(e_2\\mapsto e_3\\), 나머지는 0",
      "모든 벡터를 0으로 보냄",
      "항등 작용"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa06.davidson.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단측 이동 \\(S\\)에 대해 교환자 \\(S^*S^4-S^4S^*\\)의 랭크를 구하여라. 답은 정수로 입력하라.",
    "why": "\\(S^*S=I\\)이므로 교환자는 \\(S^3(I-SS^*)\\)이다. 괄호 안 연산자는 첫 기저 직선 위의 사영이고 전방 이동은 그 직선 위에서 단사이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "oa06.davidson.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단측 이동 \\(S\\)는 자신이 생성하는 Toeplitz 대수에서 왼쪽 역원을 가지지만 오른쪽 역원은 가지지 않는다.",
    "why": "수반은 왼쪽 역원이다. 오른쪽 역원이 있으면 \\(S\\)가 전사여야 하지만 출력의 첫 좌표가 항상 영이므로 전사가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa06.davidson.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T=S^2+\\frac12 S^*\\)의 Fredholm 지수는?",
    "why": "기호 \\(z^2+\\frac12 z^{-1}\\)는 단위원에서 영이 아니며 \\(z^2\\)로 영점 없는 호모토피를 갖는다. 감김수는 2이고 지수는 -2이다.",
    "choices": [
      "0",
      "1",
      "2",
      "-2"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa06.davidson.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "등거리 \\(V=S\\oplus I\\)에서 \\(S\\)는 단측 이동이고 두 번째 공간은 1차원이다. \\(C^*(V)\\)의 구조는?",
    "why": "Toeplitz 기호를 1에서 평가하는 문자가 있으므로 생성 대수는 \\(A\\mapsto A\\oplus\\sigma(A)(1)\\)의 그래프이며 Toeplitz 대수와 동형이다.",
    "choices": [
      "가환 대수",
      "Toeplitz 대수",
      "복소수 대수",
      "콤팩트 연산자 대수"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa06.davidson.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=S\\oplus S\\oplus I\\)에서 마지막 공간은 3차원이다. \\(V^5(V^*)^5-V^2(V^*)^2\\)의 보통 연산자 대각합을 구하라. 답은 정수로 입력하라.",
    "why": "각 이동 성분에서 인덱스 2,3,4의 기저 위 음의 사영이다. 항등 성분은 상쇄되어 대각합은 -6이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "oa06.davidson.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P=I-SS^*\\), \\(E_{ij}=S^iP(S^*)^j\\)라 하자. \\(A=E_{01}+2E_{12}+3E_{20}\\)일 때 \\(\\operatorname{Tr}(A^3-A^*A)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "세 기저벡터 위에서 가중 순환의 세제곱은 각각 6을 곱하므로 대각합은 18이다. \\(A^*A\\)의 대각합은 \\(1+4+9=14\\)이므로 답은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("davidson-cstar",5,["oa06.davidson.ch05"]);
MA.challenge.registerTopic("oa06.davidson.ch06",[
  {
    "id": "oa06.davidson.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "무리수 \\(\\theta\\)에 대해 \\(VU=e^{2\\pi i\\theta}UV\\)인 유니터리 생성원에서 \\(VUV^*\\)는?",
    "why": "관계식 오른쪽에 \\(V^*\\)를 곱한다.",
    "choices": [
      "\\(U^*\\)",
      "\\(U\\)",
      "\\(e^{2\\pi i\\theta}U\\)",
      "\\(V\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa06.davidson.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무리수 회전대수의 정규화된 표준 대각합 \\(\\tau\\)에 대해 \\(\\tau(U^2V^{-3})\\)는?",
    "why": "표준 대각합은 Fourier 전개의 상수항만 취한다.",
    "choices": [
      "0",
      "1",
      "2",
      "-3"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa06.davidson.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무리수 회전대수에서 \\(U^m\\)이 \\(V\\)와 가환하는 정수 \\(m\\)의 집합은?",
    "why": "가환 조건은 \\(m\\theta\\in\\mathbb Z\\)이며 무리성으로 \\(m=0\\)뿐이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(2\\mathbb Z\\)",
      "\\(3\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa06.davidson.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=2I+U-3V\\)일 때 표준 대각합 \\(\\tau(X^*X)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "서로 다른 Fourier 단항식은 대각합 내적에서 직교하므로 \\(4+1+9=14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "oa06.davidson.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무리수 회전대수는 영이 아닌 유한차원 단위원 보존 표현을 갖는다.",
    "why": "차원이 \\(n>0\\)이면 관계식의 행렬식을 취하여 \\(e^{2\\pi i n\\theta}=1\\)을 얻는데 이는 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa06.davidson.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(VU=\\lambda UV\\), \\(\\lambda=e^{2\\pi i\\theta}\\)이고 \\(\\theta\\)는 무리수이다. \\(A=U^2V\\), \\(B=UV^3\\)가 생성하는 대수에 대한 옳은 설명은?",
    "why": "\\(BA=\\lambda^5 AB\\)이고 \\(5\\theta\\)도 무리수이므로 단순성에 의해 생성 대수는 해당 회전대수와 동형이다. 지수 격자의 지수는 5이므로 원래 대수 전체는 아니다. 실제로 모든 단어와 그 노름 극한의 Fourier 계수는 생성된 격자에 지지되므로 주변 대수의 일부 지표쌍은 나타나지 않는다.",
    "choices": [
      "가환이다",
      "원래 대수 전체이다",
      "\\(A_{5\\theta}\\)와 동형인 진부분대수이다",
      "유한차원이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa06.davidson.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\theta=\\sqrt2-1\\)이다. \\(A_\\theta\\)에서 사영의 정규화된 표준 대각합 값으로 가능한 것은?",
    "why": "사영의 대각합은 \\((\\mathbb Z+\\theta\\mathbb Z)\\cap[0,1]\\)에 속하며 이 범위의 값은 실현된다. 무리성으로 나머지 유리수 비정수는 제외된다.",
    "choices": [
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(3/4\\)",
      "\\(2\\theta\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa06.davidson.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\theta\\)가 무리수이고 \\(X=(I+U+V)^2\\)이다. \\(\\tau(X)\\)가 아니라 \\(\\tau((I-U)X^*)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(X\\)의 상수항은 1, \\(U\\)의 계수는 2이다. 직교성으로 결과는 \\(1-2=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "oa06.davidson.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(VU=\\lambda UV\\), \\(\\lambda=e^{2\\pi i\\theta}\\)이고 \\(\\theta\\)가 무리수이다. \\(W=U^2V^{-1}\\), \\(Z=U^{-3}V^4\\)일 때 \\(ZWZ^*W^*=\\lambda^k I\\)를 만족하는 정수 \\(k\\)를 구하라.",
    "why": "\\(\\lambda=e^{2\\pi i\\theta}\\)로 두면 \\(ZW\\)의 위상 지수는 8, \\(WZ\\)의 위상 지수는 3이다. 차는 5이며 무리성으로 유일하다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("davidson-cstar",6,["oa06.davidson.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "oa06.davidson.ch05.q01",
  "oa06.davidson.ch05.q02",
  "oa06.davidson.ch05.q03",
  "oa06.davidson.ch05.q04",
  "oa06.davidson.ch05.q05",
  "oa06.davidson.ch05.q06",
  "oa06.davidson.ch05.q07",
  "oa06.davidson.ch05.q08",
  "oa06.davidson.ch05.q09",
  "oa06.davidson.ch06.q01",
  "oa06.davidson.ch06.q02",
  "oa06.davidson.ch06.q03",
  "oa06.davidson.ch06.q04",
  "oa06.davidson.ch06.q05",
  "oa06.davidson.ch06.q06",
  "oa06.davidson.ch06.q07",
  "oa06.davidson.ch06.q08",
  "oa06.davidson.ch06.q09"
] });
