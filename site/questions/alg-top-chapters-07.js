// Original bilingual chapter battles for lee-top.
'use strict';
MA.challenge.registerTopic("alg-top-lee-03.ch12",[
  {
    "id": "alg-top-lee-03.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수군이 실수직선에 \\(n\\cdot x=x+2n\\)으로 작용한다. 몫공간은?",
    "why": "길이 2인 구간의 양 끝을 붙인 원이다.",
    "choices": [
      "닫힌 구간",
      "원",
      "실수직선",
      "두 점"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-lee-03.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소평면에서 \\(C_4\\)가 \\(z\\mapsto iz\\)로 생성되는 작용을 한다. 자유 작용이 되는 최대 불변 부분집합은?",
    "why": "비항등 회전의 고정점은 모두 원점뿐이다.",
    "choices": [
      "전체 평면",
      "원점만",
      "원점을 뺀 평면",
      "실수축"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-lee-03.ch12.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_{12}\\)가 단위원에 \\(z\\mapsto e^{2\\pi i/12}z\\)로 생성되는 작용을 한다. 한 궤도의 점 개수는? 답은 정수로 입력하라.",
    "why": "작용이 자유이므로 궤도 크기는 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "alg-top-lee-03.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수의 덧셈군이 실수직선에 평행이동으로 작용하면 자유 작용이지만 적절 불연속 작용은 아니다.",
    "why": "영이 아닌 평행이동은 고정점이 없지만 임의의 열린 구간은 충분히 작은 비영 유리수만큼 이동한 구간과 만난다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-03.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면 \\(S^2\\)의 대척점 작용에 의한 몫사상의 덱 변환군은?",
    "why": "자유인 두 원소 군 작용이며 연결 피복의 덱 변환은 한 점의 상으로 결정된다.",
    "choices": [
      "\\(C_2\\)",
      "\\(C_4\\)",
      "\\(\\mathbb Z\\)",
      "자명군"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-03.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수평면에서 \\(a(x,y)=(x+1,y)\\), \\(b(x,y)=(-x,y+1)\\)이 생성하는 군의 몫은?",
    "why": "단위 정사각형의 좌우 변은 같은 방향, 위아래 변은 반대 방향으로 붙는다. 이는 클라인 병이다.",
    "choices": [
      "토러스",
      "구면",
      "사영평면",
      "클라인 병"
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-lee-03.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 정규 피복의 덱 군이 \\(S_4\\)이다. 교대군 \\(A_4\\)로 전체공간을 먼저 몫내어 얻은 중간 피복의 밑공간 위 덱 군의 크기는? 답은 정수로 입력하라.",
    "why": "정규부분군이므로 중간 피복은 정규이고 덱 군은 \\(S_4/A_4\\)이다. 지수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "alg-top-lee-03.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군이 비어 있지 않은 연결 국소 경로 연결 공간에 위상동형으로 자유롭게 작용한다. 각 점이 모든 비항등 군 원소에 의한 자기 이동과 서로소인 열린 근방을 갖는다면, 몫사상에 대해 반드시 참인 것은?",
    "why": "근방의 이동들이 균등 피복을 이루며 군은 각 섬유에 추이적으로 작용한다.",
    "choices": [
      "전체공간은 단순 연결이다",
      "정규 피복이다",
      "군은 유한하다",
      "몫은 콤팩트하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-lee-03.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "어느 피복의 한 섬유가 \\(\\{1,2,3,4,5,6\\}\\)의 세 원소 부분집합들로 표지되어 있다. 밑공간의 한 루프가 이 부분집합들에 \\((1\\,2)(3\\,4)\\)의 작용을 유도한다. 이 루프의 리프트가 시작점으로 돌아오는 섬유의 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "리프트가 닫히는 것과 모노드로미가 시작점의 표지를 고정하는 것은 동치이다. 고정된 세 원소 부분집합에는 두 원소 궤도 두 개 중 하나와 고정점 두 개 중 하나가 들어가야 하므로 \\(2\\cdot2=4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lee-top",12,["alg-top-lee-03.ch12"]);
MA.challenge.registerTopic("alg-top-lee-03.ch13",[
  {
    "id": "alg-top-lee-03.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\(i:S^1\\to D^2\\)가 유도하는 정수 계수 1차 호몰로지 사상은?",
    "why": "원판은 축약 가능하므로 목표군이 영군이다.",
    "choices": [
      "영사상이며 단사가 아니다.",
      "동형사상이다.",
      "단사이지만 전사가 아니다.",
      "영사상이 아니다."
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-03.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 위의 사상 \\(f(z)=\\bar z^5\\)가 표준 생성원에 대해 \\(H_1(S^1;\\mathbb Z)\\)에 유도하는 곱셈 정수는?",
    "why": "켤레는 차수 -1, 다섯제곱은 차수 5이므로 합성 차수는 -5이다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  },
  {
    "id": "alg-top-lee-03.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "공간 \\(X\\)가 \\(S^2\\)를 변형 수축으로 갖는다. 반드시 참인 것은?",
    "why": "변형 수축은 호모토피 동치이므로 모든 호몰로지군이 보존된다.",
    "choices": [
      "\\(X\\)는 구면과 위상동형이다",
      "\\(H_1(X;\\mathbb Z)=\\mathbb Z\\)",
      "\\(H_2(X;\\mathbb Z)\\cong\\mathbb Z\\)",
      "\\(X\\)는 콤팩트하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-lee-03.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 공간 사이의 상수 사상은 양의 모든 차수에서 영 호몰로지 사상을 유도한다.",
    "why": "상수 사상은 한 점을 경유하고 한 점의 양의 차수 호몰로지는 영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-03.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "공간 \\(X\\)가 경로 연결 성분을 세 개 갖는다. 축소 호몰로지 \\(\\widetilde H_0(X;\\mathbb Z)\\)와 동형인 군은?",
    "why": "0차 호몰로지에는 경로 연결 성분마다 생성원이 하나 있다. 세 생성원의 계수 합을 취하는 증대사상의 핵은 \\(\\mathbb Z^2\\)이다.",
    "choices": [
      "자명군",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-lee-03.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속사상 \\(f:\\mathbb{RP}^2\\to T^2\\)에 대해, 정수 계수 1차 호몰로지 사상 \\(f_*\\)가 반드시 만족하는 것은?",
    "why": "\\(H_1(\\mathbb{RP}^2;\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\)이고 \\(H_1(T^2;\\mathbb Z)\\cong\\mathbb Z^2\\)이다. 위수가 2인 생성원은 목표군에 그런 원소가 없으므로 0으로 가야 한다.",
    "choices": [
      "상은 위수 2인 부분군이다.",
      "영사상이다.",
      "단사이다.",
      "전사이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-lee-03.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 덮개 \\(X=U\\cup V\\)에서 \\(U,V\\)는 축약 가능하고 \\(U\\cap V\\)는 정확히 두 개의 경로 연결 성분을 갖는다. 정수 계수 \\(H_1(X)\\)는?",
    "why": "Mayer–Vietoris 열에서 \\(H_1(X)\\)는 \\(\\mathbb Z^2\\to\\mathbb Z^2\\)의 핵과 동형이다. 두 성분 생성원이 같은 벡터 (1,-1)로 가므로 핵은 무한 순환군이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-lee-03.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 덮개 \\(X=U\\cup V\\)에서 \\(U,V\\)는 축약 가능하고 교집합은 세 원의 쐐기합과 호모토피 동치이다. 정수 계수 \\(H_2(X)\\)의 랭크는?",
    "why": "Mayer–Vietoris 열의 양쪽 영군 사이에서 연결사상이 \\(H_2(X)\\cong H_1(U\\cap V)\\)를 준다. 후자는 랭크 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "alg-top-lee-03.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합 \\(X=S^1\\vee S^1\\)에서 기본 루프를 \\(a,b\\)라 하자. 기점을 보존하는 사상 \\(f:X\\to X\\)가 기본군에서 \\(a\\mapsto a^2b,\\ b\\mapsto a^{-1}b^2\\)를 유도한다. 정수 계수 1차 호몰로지에서 \\(\\operatorname{coker}f_*\\)의 원소 개수를 정수로 입력하라.",
    "why": "아벨화하면 두 열이 \\((2,1)\\), \\((-1,2)\\)인 정수 행렬을 얻는다. 두 열이 생성하는 격자의 지수는 행렬식의 절댓값 \\(5\\)이므로 여핵의 원소는 5개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("lee-top",13,["alg-top-lee-03.ch13"]);
