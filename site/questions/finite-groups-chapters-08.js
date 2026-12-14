// Original bilingual chapter battles for isaacs-fgt.
'use strict';
MA.challenge.registerTopic("fg08.isaacs.ch06",[
  {
    "id": "fg08.isaacs.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_7^{+}\\rtimes\\langle 2\\rangle\\)가 \\(\\mathbb F_7\\)에 아핀 사상으로 작용한다. 점 \\(1\\)의 안정자군에 있는 항등원이 아닌 사상은 몇 개인가?",
    "why": "각 기울기 \\(a\\in\\{1,2,4\\}\\)에 대해 \\(1\\)을 고정하려면 평행이동 성분이 \\(1-a\\)로 유일하게 정해진다. 세 사상 중 항등원 하나를 빼면 두 개이다.",
    "choices": [
      "2",
      "1",
      "3",
      "6"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg08.isaacs.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Frobenius 군 \\(G=K\\rtimes H\\)에서 \\(|K|=13, |H|=3\\)이다. \\(H\\)의 켤레 부분군 수는?",
    "why": "보충군은 자기 정규화 부분군이므로 지수는 13이다.",
    "choices": [
      "3",
      "4",
      "13",
      "39"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg08.isaacs.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_5\\)가 \\(C_2^4\\)에 고정점 없이 작용한다. 비항등원들의 궤도 수는?",
    "why": "15개 원소가 크기 5인 궤도로 분할된다.",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg08.isaacs.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G=C_{11}\\rtimes C_5\\)가 충실한 작용으로 정의된 Frobenius 군이다. 항등원이 아닌 원소 \\(x\\in C_{11}\\)의 켤레류의 크기는? 답은 정수로 입력하라.",
    "why": "핵은 아벨이고 보충군은 \\(x\\ne1\\)을 자유롭게 움직이므로 중심화군은 핵 전체와 같다. 켤레류의 크기는 그 지수 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fg08.isaacs.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "충실한 아핀 작용 \\(\\mathbb F_q^+\\rtimes\\mathbb F_q^\\times\\)에서 항등원이 아닌 평행이동은 고정점이 없다.",
    "why": "평행이동이 \\(x\\)를 고정하면 \\(x+b=x\\)이므로 이동량 \\(b\\)가 영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg08.isaacs.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=\\mathbb F_7^2\\)에서 \\(C_6=\\langle t\\rangle\\)의 작용을 정의한다. 어느 대각행렬을 \\(t\\)에 대응시키면 Frobenius 군이 되는가?",
    "why": "각 고윳값의 위수가 6이어야 한다. 3과 5는 위수 6이고 2,4는 위수 3, 6은 위수 2이다.",
    "choices": [
      "\\(\\operatorname{diag}(3,2)\\)",
      "\\(\\operatorname{diag}(6,5)\\)",
      "\\(\\operatorname{diag}(4,2)\\)",
      "\\(\\operatorname{diag}(3,5)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg08.isaacs.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Frobenius 군의 핵이 \\(C_3^2\\)일 때 가능한 보충군은?",
    "why": "보충군 위수는 8을 나눈다. 또한 두 서로 다른 involution은 각각 -I로 작용해야 하므로 불가능하다. \\(C_8\\)은 \\(\\mathbb F_9^\\times\\)의 곱셈으로 작용한다.",
    "choices": [
      "\\(C_6\\)",
      "\\(C_8\\)",
      "\\(C_2^2\\)",
      "\\(C_5\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg08.isaacs.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_{19}\\rtimes C_9\\)가 Frobenius 군이다. 위수가 정확히 3인 원소 수를 구하라. 답은 정수로 입력하라.",
    "why": "핵에는 없고 19개의 보충군은 서로 항등원에서만 만난다. 각각 위수 3인 원소가 2개이므로 38이다.",
    "written": {
      "type": "integer",
      "expected": "38"
    }
  },
  {
    "id": "fg08.isaacs.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\mathbb F_{16}^{+}\\rtimes\\mathbb F_{16}^{\\times}\\)에서 위수 5인 원소의 켤레류 수를 구하라. 답은 정수로 입력하라.",
    "why": "모든 해당 원소는 보충군 원소와 켤레이다. 아벨 몫으로의 상이 다르면 켤레일 수 없다. 순환 보충군에는 4개가 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",6,["fg08.isaacs.ch06"]);
MA.challenge.registerTopic("fg08.isaacs.ch07",[
  {
    "id": "fg08.isaacs.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(J(P)\\)를 최대 위수 아벨 부분군들이 생성하는 Thompson 부분군이라 하자. \\(P=C_9\\times C_3\\)이면 \\(J(P)\\)는?",
    "why": "아벨 군 자체가 최대 위수 아벨 부분군이다.",
    "choices": [
      "\\(P\\)",
      "\\(1\\)",
      "\\(C_3\\)",
      "\\(C_9\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg08.isaacs.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(J(P)\\)를 최대 위수 아벨 부분군들이 생성하는 부분군이라 하자. 항상 성립하는 것은?",
    "why": "자기동형은 아벨성과 위수를 보존하여 생성 부분군들의 집합을 순열한다.",
    "choices": [
      "항상 순환군이다",
      "항상 중심과 같다",
      "특성 부분군이다",
      "항상 진부분군이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg08.isaacs.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 8인 이면군 \\(D_8\\)의 최대 위수 아벨 부분군의 위수는?",
    "why": "회전 부분군의 위수는 4이고 전체 군은 비가환이다.",
    "choices": [
      "2",
      "4",
      "8",
      "1"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg08.isaacs.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D_{16}=\\langle r,s\\mid r^8=s^2=1,srs=r^{-1}\\rangle\\)에서 \\(s\\)를 포함하는 아벨 부분군의 최대 위수는? 답은 정수로 입력하라.",
    "why": "그런 부분군은 모두 \\(C_{D_{16}}(s)=\\{1,r^4,s,r^4s\\}\\)에 포함되고, 이 중심화군 자체가 아벨군이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fg08.isaacs.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "최대 위수 아벨 부분군들이 생성하는 \\(J(P)\\)는 항상 아벨 군이다.",
    "why": "\\(Q_8\\)의 서로 다른 위수 4인 순환 부분군들이 전체 비가환 군을 생성한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg08.isaacs.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P=V\\rtimes C_2\\), \\(V=\\mathbb F_2^4\\)이고 생성원은 두 쌍의 기저벡터를 각각 교환한다. 최대 위수 아벨 부분군들이 생성하는 \\(J(P)\\)는?",
    "why": "밖의 원소를 포함하는 아벨 부분군의 V와의 교집합은 2차원 고정공간에 포함된다. 따라서 위수는 최대 8이고 V의 위수 16보다 작다.",
    "choices": [
      "\\(P\\)",
      "\\(V\\)",
      "\\(Z(P)\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg08.isaacs.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\)가 유한 p-군이고 \\(J(P)\\)가 최대 위수 아벨 부분군들로 생성된다. 반드시 성립하는 포함관계는?",
    "why": "모든 최대 위수 아벨 부분군 A는 AZ(P)가 아벨이므로 중심을 포함한다. 따라서 Z(P)는 J(P)의 중심에 포함된다. 역포함은 앞의 반직접곱 유형에서 실패하며 J(P)가 아벨일 필요도 없다.",
    "choices": [
      "\\(Z(P)\\le Z(J(P))\\)",
      "\\(Z(J(P))\\le Z(P)\\)",
      "\\(J(P)\\le Z(P)\\)",
      "\\(P\\le J(P)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg08.isaacs.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\)는 \\(\\mathbb F_3\\) 위의 3차 상삼각 단위행렬군이다. 최대 위수 아벨 부분군의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "중심의 위수는 3이고 중심 몫은 2차원이다. 교환자는 행렬의 (1,2),(2,3) 좌표의 행렬식으로 주어진다. 따라서 최대 아벨 부분군은 몫의 직선의 역상이며 직선은 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fg08.isaacs.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P=D_8\\times Q_8\\)에서 최대 위수 아벨 부분군들이 생성하는 \\(J(P)\\)의 중심 위수를 구하라. 답은 정수로 입력하라.",
    "why": "사영으로 최대 위수는 16 이하이고 위수 4인 아벨 부분군들의 직접곱이 달성한다. 각 인자의 위수 4인 아벨 부분군들이 해당 인자를 생성하므로 J(P)=P이다. 중심 위수는 2 곱하기 2이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",7,["fg08.isaacs.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg08.isaacs.ch06.q01",
  "fg08.isaacs.ch06.q02",
  "fg08.isaacs.ch06.q03",
  "fg08.isaacs.ch06.q04",
  "fg08.isaacs.ch06.q05",
  "fg08.isaacs.ch06.q06",
  "fg08.isaacs.ch06.q07",
  "fg08.isaacs.ch06.q08",
  "fg08.isaacs.ch06.q09",
  "fg08.isaacs.ch07.q01",
  "fg08.isaacs.ch07.q02",
  "fg08.isaacs.ch07.q03",
  "fg08.isaacs.ch07.q04",
  "fg08.isaacs.ch07.q05",
  "fg08.isaacs.ch07.q06",
  "fg08.isaacs.ch07.q07",
  "fg08.isaacs.ch07.q08",
  "fg08.isaacs.ch07.q09"
] });
