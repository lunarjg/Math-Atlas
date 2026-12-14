// Original bilingual chapter battles for rolfsen-kl.
'use strict';
MA.challenge.registerTopic("gt09.rolfsen.ch03",[
  {
    "id": "gt09.rolfsen.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G=\\langle a,b\\mid aba^{-1}=b^{-1}\\rangle\\)의 아벨화는?",
    "why": "가환화하면 관계는 \\(2b=0\\) 하나뿐이다.",
    "choices": [
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt09.rolfsen.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Wirtinger 교차점에서 위쪽 호의 생성원을 \\(x\\), 두 아래쪽 호의 생성원을 \\(y,z\\)라 하자. 두 가능한 켤레 부호를 허용할 때, 다음 중 나타날 수 있는 관계는?",
    "why": "두 아래쪽 생성원 사이의 관계는 \\(z=x^\\varepsilon yx^{-\\varepsilon}\\)이며, 부호 \\(\\varepsilon\\in\\{1,-1\\}\\)는 교차점의 관례에 따른다.",
    "choices": [
      "\\(z=xy\\)",
      "\\(z=x^2\\)",
      "\\(z=xyx^{-1}\\)",
      "\\(z=1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt09.rolfsen.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "세 성분 링크의 \\(S^3\\) 안 여공간의 첫 정수 호몰로지의 계수(rank)는?",
    "why": "Alexander 쌍대성으로 각 성분의 자오선이 자유 생성원 하나를 준다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt09.rolfsen.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\langle x,y\\mid x^2=y^5\\rangle\\)에서 아벨화의 동형사상을 \\([y]\\mapsto 2\\)로 정규화한다. \\([x^{-3}y^4]\\)의 정수 상은?",
    "why": "관계로 \\([x]\\mapsto5\\)이므로 \\(-15+8=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "gt09.rolfsen.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭군의 아벨화가 무한 순환군이라는 사실만으로 매듭군 자체가 가환임을 결론낼 수 있다.",
    "why": "세잎매듭군은 비가환이지만 아벨화는 무한 순환군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt09.rolfsen.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle x,y\\mid x^2=y^3\\rangle\\)에서 \\(h=x^2\\)라 하자. 어느 설명이 옳은가?",
    "why": "\\(h=y^3\\)이므로 두 생성원과 가환한다. 몫은 \\(C_2*C_3\\)이고 아벨화에서 \\(h\\)의 상은 6이므로 무한 위수이다.",
    "choices": [
      "중심에 없고 유한 위수이다",
      "중심에 있고 몫은 가환이다",
      "중심에 있고 위수 6이다",
      "중심에 있고 무한 위수이며 몫은 \\(C_2*C_3\\)이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt09.rolfsen.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 매듭 외부공간을 자오선 환대를 따라 붙여 연결합 외부공간을 만든다. 각 자오선이 무한 위수일 때 옳은 것은?",
    "why": "van Kampen 정리와 amalgamated free product의 정규형 정리에 의해 각 인자군은 단사로 들어가며 자오선이 동일시된다.",
    "choices": [
      "각 인자군은 단사로 들어가고 자오선이 동일시된다",
      "두 인자군의 직접곱이다",
      "두 자오선이 모두 자명해진다",
      "각 인자군의 교환자 부분군이 사라진다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt09.rolfsen.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "방향이 주어진 두 성분 링크 \\(K_1\\cup K_2\\)의 연결수가 \\(-2\\)이다. 외부공간을 \\(X\\), \\(K_1\\) 주위 경계 원환면을 \\(T_1\\)이라 하자. 양의 자오선 기저 \\((m_1,m_2)\\)로 \\(H_1(X;\\mathbb Z)\\)를 나타낼 때, 포함 사상 \\(H_1(T_1;\\mathbb Z)\\to H_1(X;\\mathbb Z)\\)의 상은?",
    "why": "\\(T_1\\)의 자오선은 \\(m_1\\)으로 간다. 선호 경도는 \\(K_1\\)과의 연결수가 \\(0\\)이고 \\(K_2\\)와의 연결수가 \\(-2\\)이므로 \\(-2m_2\\)로 간다. 따라서 상의 두 번째 좌표는 짝수이고 첫 번째 좌표에는 제한이 없다.",
    "choices": [
      "\\(\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus2\\mathbb Z\\)",
      "\\(2\\mathbb Z\\oplus\\mathbb Z\\)",
      "\\(\\mathbb Z\\oplus0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt09.rolfsen.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle a,b\\mid a^4=b^6,\\ a^2b^2=1\\rangle\\)의 아벨화의 원소 수는? 답은 정수로 입력하라.",
    "why": "관계 행렬의 행은 \\((4,-6),(2,2)\\)이다. 행렬식 절댓값은 \\(20\\)이며 격자의 지수와 같다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  }
]);
MA.challenge.assignTopics("rolfsen-kl",3,["gt09.rolfsen.ch03"]);
MA.challenge.registerTopic("gt09.rolfsen.ch04",[
  {
    "id": "gt09.rolfsen.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 PL 3차원 다양체의 조합적 삼각분할에서 꼭짓점의 링크는?",
    "why": "내부 꼭짓점의 별은 3차원 공의 원뿔 구조를 가지므로 링크는 2차원 구면이다.",
    "choices": [
      "원",
      "원환면",
      "2차원 구면",
      "2차원 원판"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt09.rolfsen.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "방향 가능한 PL 3차원 다양체 내부의 PL 매장 원의 정칙근방은 무엇과 PL 동형인가?",
    "why": "정칙근방은 원 위의 원판 다발이며 방향 가능성으로 비틀림이 없어 solid torus이다.",
    "choices": [
      "속이 찬 원환면",
      "3차원 공",
      "구면과 구간의 곱",
      "속이 찬 Klein 병"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt09.rolfsen.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 그래프가 꼭짓점 7개와 변 11개를 가진다. 방향 가능한 PL 3차원 다양체 내부에 매장된 이 그래프의 정칙근방 경계의 종수는? 답은 정수로 입력하라.",
    "why": "정칙근방은 핸들체이며 종수는 그래프의 첫 Betti 수인 \\(11-7+1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt09.rolfsen.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 PL 3차원 다양체의 삼각분할에 꼭짓점 9개, 변 35개, 사면체 26개가 있다. 삼각형 면의 수는? 답은 정수로 입력하라.",
    "why": "각 사면체는 면 4개, 각 면은 사면체 2개에 접하므로 \\(4\\cdot26/2=52\\)이다.",
    "written": {
      "type": "integer",
      "expected": "52"
    }
  },
  {
    "id": "gt09.rolfsen.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계가 있는 조합적 PL \\(3\\)-차원 다양체에서, 경계에 놓인 변의 링크는 PL 원과 동형이다.",
    "why": "경계에 놓인 \\(1\\)-단체의 링크는 차원 \\(3-1-1=1\\)인 PL 공, 즉 닫힌 구간이다. 원은 내부 변의 링크이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt09.rolfsen.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원환면 \\(T^2\\)의 PL 현수 \\(\\Sigma T^2\\)를 생각하자. 어느 설명이 옳은가?",
    "why": "두 원뿔의 교집합에 해당하는 적절한 열린 근방은 연결이므로 van Kampen으로 단순연결이다. 그러나 현수 꼭짓점의 링크는 원환면이므로 다양체가 아니다.",
    "choices": [
      "기본군이 무한 순환군인 닫힌 다양체이다",
      "단순연결이지만 3차원 PL 다양체가 아니다",
      "닫힌 PL 3차원 다양체이며 3차원 구면이다",
      "경계가 원환면인 PL 다양체이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt09.rolfsen.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 PL 종수 \\(3\\) 핸들체를 단일 \\(0\\)-핸들과 세 개의 \\(1\\)-핸들로 나타낸다. 한 \\(1\\)-핸들의 중앙 단면 원판을 따라 자르고, 나머지 두 \\(1\\)-핸들에 대해서는 아무것도 하지 않는다. 결과의 경계와 기본군은?",
    "why": "중앙 단면 원판의 양쪽이 잘린 공간의 경계에 생긴다. 잘린 핸들의 두 절반은 각각 한 원판을 따라 \\(0\\)-핸들에 붙은 공이므로 \\(0\\)-핸들에 흡수할 수 있다. 따라서 남은 공간은 종수 \\(2\\) 핸들체이고 기본군은 \\(F_2\\)이다.",
    "choices": [
      "원환면, \\(\\mathbb Z^2\\)",
      "구면, 자명군",
      "종수 3의 곡면, \\(F_3\\)",
      "종수 2의 곡면, \\(F_2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt09.rolfsen.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세잎매듭과 자명매듭의 정칙근방을 각각 3차원 구면 안에서 취한다. 어느 설명이 옳은가?",
    "why": "두 근방은 모두 속이 찬 원환면이다. 그러나 외부공간의 기본군은 각각 비가환군과 무한 순환군이므로 주변 PL 동형은 없다.",
    "choices": [
      "근방 자체가 서로 PL 동형이 아니다",
      "외부공간은 모두 속이 찬 원환면이다",
      "근방 자체는 PL 동형이지만 주변 PL 동형은 없다",
      "외부공간의 첫 호몰로지가 서로 다르다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt09.rolfsen.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 방향 가능 PL 3차원 다양체 \\(M\\)의 경계는 종수 2와 3인 두 닫힌 곡면의 서로소 합이다. \\(b_1(M)=7\\)일 때 유리수 계수 \\(b_2(M)\\)는? 답은 정수로 입력하라.",
    "why": "두 배 공간의 Euler 특성이 0이므로 \\(2\\chi(M)=\\chi(\\partial M)=-6\\). 경계가 비어 있지 않아 \\(b_3=0\\)이고 \\(1-7+b_2=-3\\)이므로 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("rolfsen-kl",4,["gt09.rolfsen.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt09.rolfsen.ch03.q01",
  "gt09.rolfsen.ch03.q02",
  "gt09.rolfsen.ch03.q03",
  "gt09.rolfsen.ch03.q04",
  "gt09.rolfsen.ch03.q05",
  "gt09.rolfsen.ch03.q06",
  "gt09.rolfsen.ch03.q07",
  "gt09.rolfsen.ch03.q08",
  "gt09.rolfsen.ch03.q09",
  "gt09.rolfsen.ch04.q01",
  "gt09.rolfsen.ch04.q02",
  "gt09.rolfsen.ch04.q03",
  "gt09.rolfsen.ch04.q04",
  "gt09.rolfsen.ch04.q05",
  "gt09.rolfsen.ch04.q06",
  "gt09.rolfsen.ch04.q07",
  "gt09.rolfsen.ch04.q08",
  "gt09.rolfsen.ch04.q09"
] });
