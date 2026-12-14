// Original bilingual chapter battles for aschbacher.
'use strict';
MA.challenge.registerTopic("fg03.aschbacher.ch03",[
  {
    "id": "fg03.aschbacher.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)의 자기동형사상에 의한 자기 자신 위의 켤레 작용의 핵은?",
    "why": "모든 원소와 교환하는 원소가 정확히 중심을 이룬다.",
    "choices": [
      "\\(G\\)",
      "\\(Z(G)\\)",
      "\\([G,G]\\)",
      "\\(\\{1\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg03.aschbacher.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대칭군 \\(S_3\\)에서 다음 중 군 자기동형인 사상은?",
    "why": "고정된 원소로 켤레를 취하는 사상은 자기동형이다. 비가환군에서 역원 사상은 곱의 순서를 반대로 하며, 제곱 사상과 상수 사상은 단사가 아니다.",
    "choices": [
      "\\(g\\mapsto g^{-1}\\)",
      "\\(g\\mapsto g^2\\)",
      "\\(g\\mapsto(12)g(12)^{-1}\\)",
      "\\(g\\mapsto1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg03.aschbacher.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H\\)가 \\(N\\)에 자기동형사상으로 작용한다. 항상 부분군인 집합은?",
    "why": "공통 고정점은 곱과 역원에 대해 닫혀 있다. 나머지는 항등원을 포함하지 않을 수 있거나 항상 포함하지 않는다.",
    "choices": [
      "\\(C_N(H)\\)",
      "위수가 정확히 2인 원소들",
      "비항등원 전체",
      "크기가 2인 궤도에 속하는 원소들"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg03.aschbacher.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_{15}\\)의 역원 작용 \\(x\\mapsto x^{-1}\\)에서 크기 2인 궤도의 수는? 답은 정수로 입력하라.",
    "why": "홀수 위수이므로 항등원 외 14개가 쌍을 이룬다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fg03.aschbacher.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_{12}\\)의 자기동형사상 \\(x\\mapsto x^5\\)의 고정 부분군의 위수는? 답은 정수로 입력하라.",
    "why": "고정점은 \\(x^4=1\\)의 해이므로 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fg03.aschbacher.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N=C_9\\), \\(H=C_6\\)이고 생성자가 \\(x\\mapsto x^4\\)로 작용한다. \\(N\\rtimes H\\)의 중심은?",
    "why": "4의 위수는 3이고 고정 부분군은 위수 3이다. 두 군이 아벨 군이므로 중심은 고정 부분군과 작용 핵의 직접곱이다.",
    "choices": [
      "\\(C_9\\)",
      "\\(C_6\\)",
      "\\(C_3\\)",
      "\\(C_3\\times C_2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg03.aschbacher.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N=S_3\\), \\(H=\\operatorname{Inn}(N)\\)이라 하자. 자연스러운 작용으로 만든 \\(N\\rtimes H\\)에서 정규 인자 \\(N\\)의 중심화 부분군의 위수는?",
    "why": "\\((n,h)\\)의 켤레 작용을 \\(N\\)에 제한하면 \\(\\operatorname{Inn}_n\\circ h\\)이다. 각 \\(n\\in N\\)에 대해 이것이 항등일 필요충분조건은 \\(h=\\operatorname{Inn}_{n^{-1}}\\)이다. 따라서 중심화 부분군의 원소는 6개이다.",
    "choices": [
      "1",
      "6",
      "12",
      "36"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg03.aschbacher.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N=C_5\\times C_5\\)에서 \\(C_4\\)의 생성자가 \\((a,b)\\mapsto(2a,-b)\\)로 작용한다(덧셈 표기). 크기 4인 궤도의 수는? 답은 정수로 입력하라.",
    "why": "생성자의 제곱은 \\((a,b)\\mapsto(-a,b)\\)이다. a가 0이 아닌 20개 원소만 크기 4의 궤도에 속하므로 5개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fg03.aschbacher.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(H\\)가 유한군 \\(N\\)에 충실하게 자기동형사상으로 작용하면, 어떤 원소의 안정자는 반드시 자명하다.",
    "why": "반례로 \\(\\operatorname{GL}_2(\\mathbb F_2)\\)가 \\(C_2^2\\)에 자연스럽게 작용한다. 비영 원소의 안정자 위수는 2이고 영 원소의 안정자는 전체 군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("aschbacher",3,["fg03.aschbacher.ch03"]);
MA.challenge.registerTopic("fg03.aschbacher.ch04",[
  {
    "id": "fg03.aschbacher.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표현 \\(\\rho:G\\to\\operatorname{GL}(V)\\)가 충실할 필요충분조건은?",
    "why": "충실성은 표현 준동형의 단사성과 동치이다.",
    "choices": [
      "\\(\\ker\\rho=\\{1\\}\\)",
      "\\(V^G=0\\)",
      "\\(\\dim V=1\\)",
      "\\(\\rho(G)\\)가 아벨 군이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg03.aschbacher.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 표현 \\(V=W\\oplus U\\)의 핵은?",
    "why": "두 성분 모두에서 항등으로 작용해야 한다.",
    "choices": [
      "\\(\\ker W\\cup\\ker U\\)",
      "\\(\\ker W\\ker U\\)",
      "\\(\\ker W\\cap\\ker U\\)",
      "\\(G\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg03.aschbacher.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_2\\)의 복소 표현에서 생성자의 행렬이 \\(\\operatorname{diag}(1,-1,-1)\\)이다. 고정공간은?",
    "why": "고유값 1의 고유공간을 구하면 된다.",
    "choices": [
      "\\(0\\)",
      "\\(\\langle e_1\\rangle\\)",
      "\\(\\langle e_2,e_3\\rangle\\)",
      "\\(\\mathbb C^3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg03.aschbacher.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S_4\\)의 네 좌표 순열 복소 표현에서 좌표 합이 0인 불변공간의 차원은? 답은 정수로 입력하라.",
    "why": "좌표 합은 계수 1인 선형 사상이므로 핵의 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fg03.aschbacher.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_3\\)의 복소 정칙 표현에서 비자명한 두 원소의 행렬 자취의 합은? 답은 정수로 입력하라.",
    "why": "두 원소 모두 기저를 고정점 없이 순열하므로 각각 자취가 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "fg03.aschbacher.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_3\\)의 생성자가 \\(\\mathbb F_3^2\\)에서 \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)로 작용한다. 옳은 것은?",
    "why": "행렬의 위수는 3이다. 유일한 불변 직선은 고유공간이므로 불변 여공간이 없다.",
    "choices": [
      "작용은 자명하다",
      "기약 표현이다",
      "두 불변 직선의 직접합이다",
      "충실하지만 완전가약이 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg03.aschbacher.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G\\)의 복소 기약 표현 \\(V\\)가 충실하고 \\(z\\in Z(G)\\)의 위수가 6이다. \\(z\\)의 작용은?",
    "why": "Schur 보조정리에 의해 스칼라이고 충실성으로 그 스칼라의 위수는 정확히 6이다.",
    "choices": [
      "원시 6차 단위근의 스칼라배",
      "항등사상",
      "위수 3인 스칼라배",
      "서로 다른 두 고유값을 갖는 행렬"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg03.aschbacher.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_{12}\\)의 생성자가 복소 3차원 공간에서 \\(\\operatorname{diag}(\\zeta^2,\\zeta^3,\\zeta^4)\\)로 작용한다. \\(\\zeta=e^{2\\pi i/12}\\)이다. 세 좌표 중 정확히 두 좌표에서 항등으로 작용하는 군 원소의 수는? 답은 정수로 입력하라.",
    "why": "지수 k는 각각 6,4,3의 배수일 때 해당 좌표를 고정한다. 0부터 11까지 정확히 두 조건을 만족하는 것은 k=6뿐이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fg03.aschbacher.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군의 충실한 복소 표현은 반드시 충실한 기약 부분표현을 포함한다.",
    "why": "\\(C_2\\times C_2\\)의 두 독립적인 비자명한 1차원 지표의 직접합은 충실하지만 각 기약 성분의 핵은 위수 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("aschbacher",4,["fg03.aschbacher.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg03.aschbacher.ch03.q01",
  "fg03.aschbacher.ch03.q02",
  "fg03.aschbacher.ch03.q03",
  "fg03.aschbacher.ch03.q04",
  "fg03.aschbacher.ch03.q05",
  "fg03.aschbacher.ch03.q06",
  "fg03.aschbacher.ch03.q07",
  "fg03.aschbacher.ch03.q08",
  "fg03.aschbacher.ch03.q09",
  "fg03.aschbacher.ch04.q01",
  "fg03.aschbacher.ch04.q02",
  "fg03.aschbacher.ch04.q03",
  "fg03.aschbacher.ch04.q04",
  "fg03.aschbacher.ch04.q05",
  "fg03.aschbacher.ch04.q06",
  "fg03.aschbacher.ch04.q07",
  "fg03.aschbacher.ch04.q08",
  "fg03.aschbacher.ch04.q09"
] });
