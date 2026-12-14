// Original bilingual chapter battles for dieck.
'use strict';
MA.challenge.registerTopic("at20.dieck.ch16",[
  {
    "id": "at20.dieck.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 닫힌 삼각형을 한 꼭짓점에서만 붙인 공간에서 그 꼭짓점 p의 국소 호몰로지 \\(H_1(X,X\\setminus\\{p\\};\\mathbb Z)\\)는?",
    "why": "공간은 축약 가능하고 p를 제거하면 축약 가능한 두 성분이 남는다. 쌍의 완전열에서 축소 0차 호몰로지가 정수군이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at20.dieck.ch16.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "뫼비우스 띠의 중심 원을 한 바퀴 돌 때 정수 국소 방향군에 유도되는 자기동형은?",
    "why": "띠의 횡방향 좌표가 반전되므로 국소 방향 생성자의 부호가 바뀐다.",
    "choices": [
      "영사상",
      "항등사상",
      "음의 항등사상",
      "2배 사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "at20.dieck.ch16.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 삼각분할 3-다양체에서 일관된 방향을 준 삼각분할 기본 순환의 어떤 정수배를 취한다. 한 사면체의 계수가 \\(5\\)라면 다른 사면체의 계수는?",
    "why": "공유 면에서 경계가 상쇄되려면 두 계수가 같아야 한다. 쌍대 인접 그래프가 연결되어 모든 계수는 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at20.dieck.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 원판의 경계점 p에서 \\(H_2(D^2,D^2\\setminus\\{p\\};\\mathbb Z)\\)는?",
    "why": "원판과 경계점 하나를 제거한 원판은 모두 축약 가능하다. 쌍의 완전열에서 군은 0이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at20.dieck.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 비가향 닫힌 2-다양체도 \\(\\mathbb F_2\\) 계수로 기본류를 갖는다.",
    "why": "부호 반전은 표수 2에서 항등이므로 국소 생성자가 전역적으로 일치한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at20.dieck.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정사각형의 마주 보는 변을 \\((0,y)\\sim(1,1-y)\\), \\((x,0)\\sim(x,1)\\)로 붙여 \\(K\\)를 만든다. 각 변의 자연스러운 좌표 증가 방향을 기준으로, \\(H_1(K;\\mathbb Z),H_2(K;\\mathbb Z)\\)의 순서쌍은?",
    "why": "정사각형의 테두리에서 수평 변은 같은 방향으로 식별되어 서로 상쇄되지만, 수직 변은 뒤집혀 두 항이 같은 부호가 된다. 따라서 셀 경계는 수직 생성자의 \\(\\pm2\\)배이고, 1차 경계는 영이어서 \\((\\mathbb Z\\oplus\\mathbb Z/2,0)\\)을 얻는다.",
    "choices": [
      "\\((\\mathbb Z^2,\\mathbb Z)\\)",
      "\\((\\mathbb Z,0)\\)",
      "\\((\\mathbb Z/2,0)\\)",
      "\\((\\mathbb Z\\oplus\\mathbb Z/2,0)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at20.dieck.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구면 \\(S^2\\)의 서로 다른 세 점을 하나로 식별한 몫 X에서 식별점 p의 \\(H_2(X,X\\setminus\\{p\\};\\mathbb Q)\\) 차원은? 답은 정수로 입력하라.",
    "why": "서로소인 세 작은 원판의 중심을 붙인 근방을 절제로 사용한다. 근방은 축약 가능하고 뚫린 근방은 세 원의 서로소 합과 호모토피 동치이다. 따라서 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at20.dieck.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 비가향 삼각분할 표면 M에서 \\(\\mathbb Z/4\\) 계수의 2-순환을 생각하자. 한 삼각형의 계수로 가능한 값의 집합은?",
    "why": "인접 면을 따라 계수는 부호를 제외하고 같고 방향 반전 고리는 a=-a를 강제한다. 0과 2는 이 조건을 만족하며 실제로 모든 면에 같은 값을 주면 순환이다.",
    "choices": [
      "{0}",
      "{0,2}",
      "{1,3}",
      "{0,1,2,3}"
    ],
    "answerIndex": 1
  },
  {
    "id": "at20.dieck.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 가향 닫힌 표면에서 서로소인 네 닫힌 원판의 내부를 제거하여 \\(M\\)을 얻는다. 유도 경계 방향을 갖는 네 경계 원의 \\(H_1(M;\\mathbb Z)\\) 안의 상을 \\(b_1,b_2,b_3,b_4\\)라 하자. 이들이 생성하는 군에서 \\(b_1+2b_2,\\ b_2+2b_3,\\ b_3+3b_4\\)가 생성하는 부분군의 지수는? 답은 정수로 입력하라.",
    "why": "쌍의 완전열에서 \\(H_2(M,\\partial M;\\mathbb Z)\\)는 상대 기본류가 생성하고, 그 경계는 네 경계 성분 생성자의 합이다. 따라서 유일한 관계는 \\(b_1+b_2+b_3+b_4=0\\)이므로, 앞의 세 원소를 기저로 주어진 생성자들의 열행렬을 쓰면 \\(\\begin{pmatrix}1&0&-3\\\\2&1&-3\\\\0&2&-2\\end{pmatrix}\\)이다. 행렬식의 절댓값은 \\(8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("dieck",16,["at20.dieck.ch16"]);
MA.challenge.registerTopic("at20.dieck.ch18",[
  {
    "id": "at20.dieck.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가향 원통 \\(M=S^1\\times[0,1]\\)에서 정수 Poincaré–Lefschetz 쌍대 사상 \\(H^1(M)\\to H_1(M,\\partial M)\\)의 생성자 상을 나타내는 것은? 부호는 무시한다.",
    "why": "원 방향 코호몰로지 생성자는 원 방향 고리와 한 번 교차하는 횡단 호에 쌍대이다. 호의 끝점은 경계에 있다.",
    "choices": [
      "중심 원",
      "경계 원",
      "두 경계를 잇는 수직 호",
      "상대 영사슬"
    ],
    "answerIndex": 2
  },
  {
    "id": "at20.dieck.ch18.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(U=\\mathbb R^2\\setminus\\{(0,0),(1,0)\\}\\)에서 \\(H_c^1(U;\\mathbb Q)\\)의 차원은? 아래첨자 c는 콤팩트 지지를 뜻한다. 답은 정수로 입력하라.",
    "why": "가향 열린 표면의 콤팩트 지지 쌍대성으로 보통 1차 호몰로지와 동형이다. 두 뚫린 점 주위의 고리가 독립 생성자이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at20.dieck.ch18.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 곱 방향의 \\(S^2\\times S^2\\)에서 정수 교차형식에 대해 \\(a=[S^2\\times\\{p\\}]\\), \\(b=[\\{p\\}\\times S^2]\\)라 하자. \\((a+b)\\cdot(a-b)\\)는?",
    "why": "평행 이동으로 자기 교차는 0이고 곱 방향에서 두 교차수는 +1이다. 쌍선형성으로 -1+1=0이다.",
    "choices": [
      "0",
      "1",
      "2",
      "-2"
    ],
    "answerIndex": 0
  },
  {
    "id": "at20.dieck.ch18.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^3\\) 안에 매장된 원 두 개의 서로소 합 A에 대해 Alexander 쌍대성으로 \\(\\widetilde H_2(S^3\\setminus A;\\mathbb Z)\\)를 계산할 때 사용하는 군은?",
    "why": "콤팩트 국소 축약 가능 집합에 대해 쌍대 차수는 3-2-1=0이며 축소 코호몰로지를 사용한다.",
    "choices": [
      "\\(H^1(A;\\mathbb Z)\\)",
      "\\(\\widetilde H^0(A;\\mathbb Z)\\)",
      "\\(H^2(A;\\mathbb Z)\\)",
      "\\(H^0(A;\\mathbb Z)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at20.dieck.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가향 연결 열린 다양체 \\(\\mathbb R^3\\)에서 보통 정수 코호몰로지와 콤팩트 지지 정수 코호몰로지는 모든 차수에서 동형이다.",
    "why": "보통 0차 군은 정수군이지만 콤팩트 지지 0차 군은 0이다. 또한 콤팩트 지지 3차 군은 정수군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at20.dieck.ch18.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 4-다양체 M의 정수 자유부분 교차형식이 어떤 정수 기저에서 대각행렬 diag(1,2)라고 주장한다. 무엇이 문제인가?",
    "why": "정수 Poincaré 쌍대성과 보편계수 정리에 의해 자유부분의 교차형식은 완전한 정수 쌍대 짝짓기이다. 행렬식 2는 단위원이 아니다.",
    "choices": [
      "교차형식은 항상 반대칭이다",
      "계수 1이 금지된다",
      "모든 4-다양체의 2차 호몰로지는 0이다",
      "정수 자유부분의 형식은 유니모듈러여야 한다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at20.dieck.ch18.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^4\\)의 서로소인 두 열린 공 안에 각각 \\(S^1\\vee S^2\\)와 매끄러운 사영평면 \\(\\mathbb{RP}^2\\)가 매장되어 있다고 하자. 그 상들의 합집합을 \\(A\\)라 할 때, \\(S^4\\setminus A\\)의 \\(\\mathbb F_2\\) 계수 양의 차수 Betti 수의 합은? 답은 정수로 입력하라.",
    "why": "\\(A\\)는 콤팩트 국소 축약 가능 집합으로, 축소 코호몰로지의 차수 \\(0,1,2\\)에서 차원은 각각 \\(1,2,2\\)이다. 두 성분이 축소 \\(0\\)차에 기여하고, 각 성분이 \\(1\\)차와 \\(2\\)차에 하나씩 기여한다. Alexander 쌍대성으로 이들은 여집합의 차수 \\(3,2,1\\)에 대응하므로 합은 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at20.dieck.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가향 콤팩트 3-다양체 \\(M=S^1\\times D^2\\)에서 정수 계수 제한 사상 \\(H^1(M;\\mathbb Z)\\to H^1(\\partial M;\\mathbb Z)\\)을 생각하자. 경계의 경도 \\(l\\)은 원 인자를 따르고, 자오선 \\(m\\)은 원판의 경계이다. \\(u=2l+3m\\), \\(v=3l+5m\\)라 할 때, 상에 속하는 코호몰로지류의 평가값 \\((\\phi(u),\\phi(v))\\) 전체는?",
    "why": "포함은 \\(m\\)을 영으로, \\(l\\)을 생성자로 보낸다. 이는 쌍대 상대 원판의 경계가 자오선이라는 사실과도 일치한다. 따라서 제한된 류는 \\(l\\)에서 임의의 정수 \\(t\\), \\(m\\)에서 \\(0\\)으로 평가되어 쌍은 \\((2t,3t)\\)이다.",
    "choices": [
      "\\(\\{(2t,3t):t\\in\\mathbb Z\\}\\)",
      "\\(\\{(3t,5t):t\\in\\mathbb Z\\}\\)",
      "\\(\\{(3t,-2t):t\\in\\mathbb Z\\}\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at20.dieck.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 닫힌 연결 가향 표면 F에서 서로소인 두 열린 원판을 제거한 M을 생각하자. 유리수 계수 사상 \\(H^1(M,\\partial M)\\to H^1(M)\\)의 계수(rank)는? 답은 정수로 입력하라.",
    "why": "오일러 특성은 -6이므로 1차 Betti 수는 7이다. 상대 쌍대성으로 상대 1차 코호몰로지 차원도 7이다. 쌍의 완전열에서 경계의 0차 군 차원 2에서 M의 상 차원 1을 빼면 핵 차원 1이다. 따라서 계수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("dieck",18,["at20.dieck.ch18"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at20.dieck.ch16.q01",
  "at20.dieck.ch16.q02",
  "at20.dieck.ch16.q03",
  "at20.dieck.ch16.q04",
  "at20.dieck.ch16.q05",
  "at20.dieck.ch16.q06",
  "at20.dieck.ch16.q07",
  "at20.dieck.ch16.q08",
  "at20.dieck.ch16.q09",
  "at20.dieck.ch18.q01",
  "at20.dieck.ch18.q02",
  "at20.dieck.ch18.q03",
  "at20.dieck.ch18.q04",
  "at20.dieck.ch18.q05",
  "at20.dieck.ch18.q06",
  "at20.dieck.ch18.q07",
  "at20.dieck.ch18.q08",
  "at20.dieck.ch18.q09"
] });
