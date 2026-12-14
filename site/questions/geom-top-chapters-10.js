// Original bilingual chapter battles for hempel-3m.
'use strict';
MA.challenge.registerTopic("gt10.hempel.ch05",[
  {
    "id": "gt10.hempel.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자유군에서 다음 중 축약된 단어는?",
    "why": "세 번째 단어에는 인접한 역원 쌍이 없다.",
    "choices": [
      "\\(abb^{-1}\\)",
      "\\(a^{-1}ab\\)",
      "\\(ab^{-1}a\\)",
      "\\(baa^{-1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt10.hempel.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(a,b)\\)에서 \\(aba^{-1}b^{-1}\\)의 아벨화에 대한 설명은?",
    "why": "교환자는 아벨화에서 항등원이지만 원래 단어는 축약되어 있고 비자명하다.",
    "choices": [
      "원래 단어도 항등원이다.",
      "아벨화에서만 항등원이다.",
      "아벨화에서 무한 차수이다.",
      "아벨화에서 차수 2이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt10.hempel.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(a,b)\\)의 자기동형을 정의하는 생성원 대응은?",
    "why": "\\(a\\mapsto ab,b\\mapsto b\\)의 역은 \\(a\\mapsto ab^{-1},b\\mapsto b\\)이다. 나머지는 아벨화에서 가역이 아니다.",
    "choices": [
      "\\(a\\mapsto ab,b\\mapsto b\\)",
      "\\(a\\mapsto a^2,b\\mapsto b\\)",
      "\\(a\\mapsto a,b\\mapsto a\\)",
      "\\(a\\mapsto [a,b],b\\mapsto b\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt10.hempel.ch05.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\langle a^2,b\\rangle\\le F(a,b)\\)에 대한 옳은 설명은?",
    "why": "두 생성원의 교대 거듭제곱은 축약 후 비자명하므로 자유 기저이다. 유한 지표라면 Schreier 공식으로 지표 1이어야 하지만 a의 지수합은 H에서 짝수이다.",
    "choices": [
      "지표 2이다.",
      "순환군이다.",
      "전체 자유군이다.",
      "계수 2인 무한 지표 부분군이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "gt10.hempel.ch05.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b)\\)에서 \\(u=aba^{-1}\\), \\(v=b^2\\)이다. \\(\\langle u,v\\rangle\\)에 대해 옳은 것은?",
    "why": "교대하는 비영 거듭제곱을 전개하면 a와 그 역원 사이에 비영 b 거듭제곱이 남아 항등원이 되지 않는다. 따라서 자유 계수는 2이지만 주변 아벨화의 상은 b 방향뿐이다.",
    "choices": [
      "순환군이다.",
      "자유 계수는 2이고 주변 아벨화의 상은 계수 1이다.",
      "주변 아벨화에 단사로 사상된다.",
      "유한군이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt10.hempel.ch05.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(a^3b^{-2}a^{-5}ba\\)에서 a의 지수합을 구하라. 답은 정수로 입력하라.",
    "why": "\\(3-5+1=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "gt10.hempel.ch05.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "계수 4인 자유군의 지표 5 부분군의 자유 계수를 구하라. 답은 정수로 입력하라.",
    "why": "Schreier 공식으로 \\(1+5(4-1)=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "gt10.hempel.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유군 \\(F(a,b)\\)에서 \\(u=a^2ba^{-2}\\), \\(v=ab^2a^{-1}\\)이다. \\(uvu^{-1}v^{-1}\\)에 켤레인 원소들 가운데, \\(a^{\\pm1},b^{\\pm1}\\)에 대한 축약 단어 길이의 최솟값을 구하라. 답은 정수로 입력하라.",
    "why": "곱을 전개하고 바깥의 \\(a^2,a^{-2}\\)를 켤레변환으로 없애면 \\(ba^{-1}b^2ab^{-1}a^{-1}b^{-2}a\\)를 얻는다. 이 단어는 순환 축약되어 있으므로 그 켤레류에서 최소 길이를 가지며, 그 길이는 \\(1+1+2+1+1+1+2+1=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "gt10.hempel.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "꼭짓점 하나와 고리 변 두 개로 이루어진 그래프 \\(R=S^1\\vee S^1\\)를 생각하자. \\(R\\)의 모든 연결 이중 덮개 그래프에는 두 꼭짓점 사이를 잇는 변이 정확히 두 개 있다. 기저 그래프의 변 하나의 각 리프트를 변 하나로 센다.",
    "why": "두 기저 원의 순회가 모두 두 시트를 바꾸는 연결 이중 덮개를 택할 수 있다. 이때 두 원 각각의 리프트 두 개가 모두 서로 다른 꼭짓점을 연결하므로 그런 변은 두 개가 아니라 네 개이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hempel-3m",5,["gt10.hempel.ch05"]);
MA.challenge.registerTopic("gt10.hempel.ch07",[
  {
    "id": "gt10.hempel.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 3차원 다양체 두 개의 연결합의 기본군은 어떻게 계산하는가?",
    "why": "접합 구면은 단일연결이므로 van Kampen 정리가 자유곱을 준다.",
    "choices": [
      "직접곱",
      "텐서곱",
      "자유곱",
      "교환자 부분군"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt10.hempel.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^2\\times S^1\\)이 기약이 아님을 보여 주는 사실은?",
    "why": "\\(S^2\\times\\{p\\}\\)의 여공간은 \\(S^2\\times(S^1\\setminus\\{p\\})\\)로 연결이다. 따라서 이 구면은 비분리이고, 공을 경계로 가질 수 없다.",
    "choices": [
      "비분리적 매장 구면이 존재한다.",
      "기본군이 유한하다.",
      "모든 매장 구면이 공을 경계로 갖는다.",
      "경계가 비어 있지 않다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gt10.hempel.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 가향 3차원 다양체에 대한 Kneser 자유곱 정리의 결론은?",
    "why": "기본군의 자유곱 분해는 해당 인자들을 기본군으로 갖는 연결합 분해로 실현된다.",
    "choices": [
      "모든 기본군은 자유군이다.",
      "모든 매장 구면은 비분리적이다.",
      "기본군의 직접곱 분해가 연결합을 준다.",
      "기본군의 자유곱 분해가 대응하는 연결합으로 실현된다."
    ],
    "answerIndex": 3
  },
  {
    "id": "gt10.hempel.ch07.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체 M의 기본군이 \\(C_3*C_5\\)이다. 반드시 성립하는 것은? (C는 순환군.)",
    "why": "Kneser 정리로 두 비자명 인자를 실현하는 연결합이 존재한다. 접합 구면 양쪽의 기본군이 비자명이므로 어느 쪽도 공이 아니다.",
    "choices": [
      "M은 기약이다.",
      "M에는 공을 경계로 갖지 않는 분리 구면이 있다.",
      "M의 기본군은 유한하다.",
      "M의 기본군은 자유군이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt10.hempel.ch07.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 방향 가능 소수 \\(3\\)-다양체 \\(M\\)의 기본군이 유한하다. 매장된 양쪽 구면에 관해 반드시 옳은 것은?",
    "why": "비분리 구면을 따라 자른 뒤 두 경계 성분을 다시 붙이면 van Kampen 정리에 따라 기본군에 무한 순환 자유곱 인자가 생긴다. 따라서 기본군이 유한하면 모든 구면은 분리한다. 분리 구면이 만드는 연결합의 한 인자는 소수성으로 \\(S^3\\)이므로 원래 구면의 한쪽은 공이다.",
    "choices": [
      "어떤 구면은 비분리이다.",
      "기본군이 자명한 경우에만 모든 구면이 공을 경계로 갖는다.",
      "모든 구면이 공을 경계로 갖는다.",
      "분리 구면은 있을 수 없다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gt10.hempel.ch07.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^2\\times S^1\\) 네 개의 연결합의 첫 번째 Betti 수를 구하라. 답은 정수로 입력하라.",
    "why": "기본군은 계수 4의 자유군이고 아벨화는 계수 4의 자유 아벨군이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt10.hempel.ch07.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 가향 3차원 다양체 M의 첫 번째 Betti 수가 7이다. \\(\\chi(M)-b_2(M)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Poincaré 쌍대성으로 \\(b_2=b_1=7\\), \\(\\chi=0\\)이므로 -7이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "gt10.hempel.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=L(3,1)\\#L(5,1)\\#(S^2\\times S^1)\\)에서 \\(\\mathbb F_3\\) 계수 첫 번째 Betti 수와 \\(\\mathbb F_5\\) 계수 첫 번째 Betti 수의 곱에 2를 더한 값을 구하라. 답은 정수로 입력하라.",
    "why": "정수 첫 호몰로지는 \\(C_3\\oplus C_5\\oplus\\mathbb Z\\)이다. 각 체에서 해당 소수 차수 인자와 자유 인자가 각각 차원 1을 주므로 \\(2+2\\cdot2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt10.hempel.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체의 첫 정수 호몰로지가 순환군이면 기본군은 두 비자명 인자의 자유곱으로 분해될 수 없다.",
    "why": "\\(L(7,1)\\#L(11,1)\\)의 기본군은 \\(C_7*C_{11}\\)이지만 첫 정수 호몰로지는 중국인의 나머지 정리에 의해 \\(C_{77}\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hempel-3m",7,["gt10.hempel.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt10.hempel.ch05.q01",
  "gt10.hempel.ch05.q02",
  "gt10.hempel.ch05.q03",
  "gt10.hempel.ch05.q04",
  "gt10.hempel.ch05.q05",
  "gt10.hempel.ch05.q06",
  "gt10.hempel.ch05.q07",
  "gt10.hempel.ch05.q08",
  "gt10.hempel.ch05.q09",
  "gt10.hempel.ch07.q01",
  "gt10.hempel.ch07.q02",
  "gt10.hempel.ch07.q03",
  "gt10.hempel.ch07.q04",
  "gt10.hempel.ch07.q05",
  "gt10.hempel.ch07.q06",
  "gt10.hempel.ch07.q07",
  "gt10.hempel.ch07.q08",
  "gt10.hempel.ch07.q09"
] });
