// Original bilingual chapter battles for rolfsen-kl.
'use strict';
MA.challenge.registerTopic("gt13.rolfsen.ch02",[
  {
    "id": "gt13.rolfsen.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 매장은 매끄럽다고 가정한다. 연결된 닫힌 가향 곡면이 3차원 다양체에 매장되어 있다. 여차원은?",
    "why": "차원의 차는 3−2=1이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt13.rolfsen.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 토러스 \\(T^2\\subset S^3\\)의 여집합의 두 성분의 폐포는 무엇인가?",
    "why": "표준 종수 1 Heegaard 분해의 두 조각은 꽉 찬 토러스이다.",
    "choices": [
      "두 3차원 공",
      "두 구면",
      "두 꽉 찬 토러스",
      "두 원통"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt13.rolfsen.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 매장은 매끄럽다고 가정한다. 가향 3차원 다양체에 매장된 연결된 닫힌 비가향 곡면의 법선 선다발은?",
    "why": "접다발과 법선 다발의 첫 Stiefel–Whitney 류의 합이 0이므로 법선 다발은 비자명하다.",
    "choices": [
      "비자명하다",
      "항상 자명하다",
      "계수가 2인 벡터다발이다",
      "존재하지 않는다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt13.rolfsen.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^3\\)에서 반지름이 서로 다른 동심 구면 네 개의 합집합을 제거한다. 남은 공간의 연결 성분 수를 구하라. 답은 정수로 입력하라.",
    "why": "가장 작은 구면 안쪽에 하나, 연속하는 두 반지름 사이마다 하나씩 세 개, 가장 큰 구면 바깥쪽에 하나가 있다. 이 영역들은 각각 연결이고 반지름 함수의 연속성 때문에 서로 다른 영역 사이에는 경로가 없으므로 답은 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt13.rolfsen.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유향 \\(3\\)-다양체에서 양쪽이 있는 닫힌 곡면을 따라 절단한다. 절단으로 생긴 곡면의 두 복사본을 원래 곡면과 자연스럽게 동일시하면, 양쪽 복사본의 유도 경계 방향은 서로 같다.",
    "why": "두 복사본의 바깥쪽 법선 방향이 서로 반대이다. 바깥쪽 법선 우선 관례에서 주변 방향은 고정되어 있으므로 유도 경계 방향도 서로 반대이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt13.rolfsen.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 매장은 매끄럽다고 가정한다. 연결된 닫힌 가향 3차원 다양체 \\(M\\)에서 연결된 닫힌 양면 곡면 \\(F\\)에 대해 어떤 조건이 분리성과 동치인가?",
    "why": "분리하면 한쪽 영역의 경계이므로 호몰로지 류가 0이다. 분리하지 않으면 한 번 횡단하는 폐곡선이 있어 교차수가 1이다.",
    "choices": [
      "\\(\\chi(F)=0\\)",
      "\\(\\pi_1(F)=0\\)",
      "법선 다발이 자명함",
      "\\([F]=0\\in H_2(M;\\mathbb Z)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt13.rolfsen.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 매장은 매끄럽다고 가정한다. \\(S^3\\)에 매장된 종수 2의 닫힌 가향 곡면이 나누는 두 영역의 폐포를 \\(A,B\\)라 하자. 유리수 계수 첫 Betti 수의 합은?",
    "why": "Mayer–Vietoris에서 \\(H_2(S^3)=H_1(S^3)=0\\)이므로 \\(H_1(F)\\cong H_1(A)\\oplus H_1(B)\\). 차원은 4이다.",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt13.rolfsen.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소인 닫힌 유향 곡면 두 개의 종수가 각각 \\(1,2\\)이다. 각 곡면에서 열린 원판 하나를 제거하고, 생긴 두 경계 원을 원통으로 이어 방향이 연장되게 한다. 이어서 연결된 곡면의 서로소인 두 열린 원판을 제거하고, 그 두 경계 원을 새 원통으로 이어 다시 방향이 연장되게 한다. 결과의 Euler 특성을 구하라. 답은 정수로 입력하라.",
    "why": "처음 두 곡면의 Euler 특성의 합은 \\(0-2=-2\\)이다. 두 단계에서 원판을 총 네 개 제거하여 특성이 \\(4\\)만큼 줄어든다. 원통과 붙이는 원은 모두 Euler 특성이 \\(0\\)이므로 결과는 \\(-6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "gt13.rolfsen.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2의 손잡이체 두 개를 경계의 항등사상으로 이중화한다. 얻은 닫힌 3차원 다양체의 첫 정수 호몰로지의 계수(rank)는?",
    "why": "경계에서 손잡이체로의 \\(H_1\\) 사상은 전사이고 두 복사본에 동일하다. Mayer–Vietoris의 몫은 \\((\\mathbb Z^2\\oplus\\mathbb Z^2)/\\operatorname{diag}(\\mathbb Z^2)\\cong\\mathbb Z^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("rolfsen-kl",2,["gt13.rolfsen.ch02"]);
MA.challenge.registerTopic("gt13.rolfsen.ch10",[
  {
    "id": "gt13.rolfsen.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 위의 곡면 올화에서 한 바퀴 돌 때 올에 유도되는 자기동형을 무엇이라 하는가?",
    "why": "이를 모노드로미라고 한다.",
    "choices": [
      "분기 지수",
      "교차 형식",
      "모노드로미",
      "법선 벡터"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt13.rolfsen.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 좌표에서 분기 덮개의 국소 모형 \\(z\\mapsto z^3\\)의 원점에서 분기 지수는?",
    "why": "원점 근처의 일반점은 원상 세 개를 갖는다.",
    "choices": [
      "1",
      "3",
      "6",
      "9"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt13.rolfsen.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2/\\mathbb Z^2\\)에서 기울기 \\(\\sqrt{2}\\)인 평행 직선들의 상을 잎으로 하는 엽층을 생각하자. 각 잎의 상에 대해 옳은 것은?",
    "why": "각 잎은 첫 번째 좌표를 한 바퀴 돌 때마다 두 번째 좌표를 \\(\\sqrt{2}\\)만큼 전진한다. 무리수 회전의 궤도는 원에 조밀하므로 각 잎은 모든 수직 원에 조밀하게 만나며, 따라서 원환면에 조밀하다.",
    "choices": [
      "원환면에 조밀하다.",
      "매장된 닫힌 원이다.",
      "한 점이다.",
      "잎마다 경계가 있다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gt13.rolfsen.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면의 연결 이중 분기 덮개가 정확히 여덟 점에서 단순 분기한다. 분기값을 만나지 않고 그중 정확히 세 점을 한쪽 원판 안에 두는 단순 닫힌 곡선을 잡는다. 이 곡선의 전체 역상은 연결 성분이 몇 개인가? 답은 정수로 입력하라.",
    "why": "분기값 하나 주위의 모노드로미는 두 덮개 층을 바꾼다. 곡선 주위의 모노드로미는 이런 전치 세 개의 곱이므로 역시 전치이다. 두 층이 하나의 궤도를 이루어 역상은 연결 원 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt13.rolfsen.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 위의 연결된 곡면 다발의 각 올은 전체 공간의 여차원 1 엽층의 잎이다.",
    "why": "국소 다발 자명화가 엽층의 국소 곱 좌표를 제공한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt13.rolfsen.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "토러스의 자기동형이 \\(H_1\\)에 행렬 \\(A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\)으로 작용한다. 그 사상 토러스의 첫 정수 호몰로지는?",
    "why": "Wang 완전열에서 \\(H_1\\cong\\mathbb Z\\oplus\\operatorname{coker}(A-I)\\). 행렬 \\(A-I\\)의 행렬식은 −1이므로 여핵은 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt13.rolfsen.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 닫힌 3차원 다양체가 원 위의 연결된 곡면 다발이라면 어떤 결론이 반드시 성립하는가?",
    "why": "호모토피 완전열에서 올의 연결성 때문에 \\(\\pi_1(M)\\to\\pi_1(S^1)=\\mathbb Z\\)가 전사이다. 따라서 기본군은 무한이다.",
    "choices": [
      "기본군이 무한이다",
      "모든 잎이 구면이다",
      "전체 공간이 단일연결이다",
      "모노드로미가 항등이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt13.rolfsen.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구면의 연결된 4겹 분기 덮개에서 분기값 6개의 모노드로미 순환형은 각각 \\((4),(4),(2,2),(2,2),(2,1,1),(2,1,1)\\)이다. 덮개 곡면의 오일러 지표는? 답은 정수로 입력하라.",
    "why": "각 결손은 3,3,2,2,1,1이다. 따라서 \\(4\\cdot2-12=-4\\).",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "gt13.rolfsen.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원환면의 선형 자기동형 \\(A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\)의 사상원환면을 밑공간 원의 연결 \\(3\\)겹 덮개를 따라 당긴다. 당김 공간의 \\(H_1(-;\\mathbb Z)\\)에서 꼬임 부분군의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "새 모노드로미는 \\(A^3=\\begin{pmatrix}1&6\\\\0&1\\end{pmatrix}\\)이다. \\(A^3-I\\)의 상은 첫 좌표축의 \\(6\\mathbb Z\\)이므로 여핵은 \\(\\mathbb Z\\oplus\\mathbb Z/6\\)이다. 사상원환면의 첫 호몰로지에는 원 방향의 자유 \\(\\mathbb Z\\)만 추가되므로 꼬임 부분군의 위수는 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("rolfsen-kl",10,["gt13.rolfsen.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt13.rolfsen.ch02.q01",
  "gt13.rolfsen.ch02.q02",
  "gt13.rolfsen.ch02.q03",
  "gt13.rolfsen.ch02.q04",
  "gt13.rolfsen.ch02.q05",
  "gt13.rolfsen.ch02.q06",
  "gt13.rolfsen.ch02.q07",
  "gt13.rolfsen.ch02.q08",
  "gt13.rolfsen.ch02.q09",
  "gt13.rolfsen.ch10.q01",
  "gt13.rolfsen.ch10.q02",
  "gt13.rolfsen.ch10.q03",
  "gt13.rolfsen.ch10.q04",
  "gt13.rolfsen.ch10.q05",
  "gt13.rolfsen.ch10.q06",
  "gt13.rolfsen.ch10.q07",
  "gt13.rolfsen.ch10.q08",
  "gt13.rolfsen.ch10.q09"
] });
