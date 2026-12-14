// Original bilingual chapter battles for rotman-ha.
'use strict';
MA.challenge.registerTopic("ha01.rotman.ch02",[
  {
    "id": "ha01.rotman.ch02.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군에서 \\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/6,\\mathbb Z/9)\\)의 덧셈군은?",
    "why": "1의 상은 6배가 0인 원소이며, 9를 법으로 0, 3, 6이다.",
    "choices": [
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/9\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha01.rotman.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/8\\otimes_{\\mathbb Z}\\mathbb Z/12\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "\\((\\mathbb Z/8)/12(\\mathbb Z/8)\\)와 동형이며 최대공약수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha01.rotman.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환 \\(R\\)의 오른쪽 가군 \\(U\\)와 왼쪽 가군 \\(V,W\\)에 대해 항상 성립하는 자연 동형은?",
    "why": "텐서곱의 균형 이중선형 보편성으로 유한 직합에 대해 분배된다.",
    "choices": [
      "\\(U\\otimes_R(V\\oplus W)\\cong U\\)",
      "\\(U\\otimes_R(V\\oplus W)\\cong V\\oplus W\\)",
      "\\(U\\otimes_R(V\\oplus W)\\cong (U\\otimes_R V)\\oplus(U\\otimes_R W)\\)",
      "\\(U\\otimes_R(V\\oplus W)\\cong 0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha01.rotman.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(\\dim_k\\operatorname{Hom}_k(k^3,k^5)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "선형사상은 5행 3열 행렬로 표현된다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "ha01.rotman.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군의 단사 \\(2:\\mathbb Z\\to\\mathbb Z\\)에 \\(\\mathbb Z/2\\)를 텐서하면 여전히 단사이다.",
    "why": "유도 사상은 영이 아닌 군 \\(\\mathbb Z/2\\) 위의 영사상이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha01.rotman.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\bigoplus_{i\\ge1}\\mathbb Z e_i\\)이고 \\(B\\)는 모든 \\(e_i-2e_{i+1}\\)로 생성된 부분군이다. \\(\\operatorname{Hom}_{\\mathbb Z}(A/B,\\mathbb Z)\\)는?",
    "why": "준동형은 수열 \\(a_i=f(e_i+B)\\)로 정해지고 관계식은 \\(a_i=2a_{i+1}\\)이다. 따라서 각 \\(a_i\\)는 \\(2\\)의 모든 거듭제곱으로 나누어져야 하므로 모두 영이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\prod_{i\\ge1}\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha01.rotman.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 가군 사상 \\(f:\\mathbb Z^2\\to\\mathbb Z^2\\)의 행렬이 \\(\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\)이다. \\(\\operatorname{coker}(f)\\otimes\\mathbb Z/6\\)은?",
    "why": "행렬식은 6이고 성분의 최대공약수는 1이므로 Smith 불변인자는 1, 6이다. 텐서 후에도 순환군 6차가 남는다.",
    "choices": [
      "\\(\\mathbb Z/6\\)",
      "\\((\\mathbb Z/6)^2\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha01.rotman.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_3[x]/(x^4)\\)에서 \\(M=R/(x^2)\\), \\(N=R/(x^3)\\)이다. \\(\\operatorname{Hom}_R(M,N)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "1의 상은 \\(x^2\\)에 의해 소멸되어야 한다. \\(N\\)에서 이는 \\(x,x^2\\)의 선형생성공간이므로 원소 수는 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ha01.rotman.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가환 단위원 환 \\(R\\)에서 오른쪽 가군 \\(U\\)와 왼쪽 가군 \\(V\\)가 주어졌다. 추가 구조 없이 \\(U\\otimes_R V\\)에 항상 주어지는 구조는?",
    "why": "균형 관계를 적용한 텐서곱은 아벨군이다. 일반적으로 두 인자의 작용만으로 왼쪽 또는 오른쪽 R-작용이 내려오지 않는다.",
    "choices": [
      "자연스러운 양쪽 R-가군",
      "아벨군",
      "자연스러운 왼쪽 R-가군",
      "단위원을 가진 환"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rotman-ha",2,["ha01.rotman.ch02"]);
MA.challenge.registerTopic("ha01.rotman.ch03",[
  {
    "id": "ha01.rotman.ch03.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군 중 사영 가군은?",
    "why": "자유 가군은 사영이다. 나머지는 영이 아닌 유한 비틀림군으로 자유 아벨군의 직합인자가 될 수 없다.",
    "choices": [
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z/7\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/9\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha01.rotman.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군 \\(\\mathbb Q/\\mathbb Z\\)가 단사인 이유는?",
    "why": "모든 양의 정수 n에 대한 n배 사상이 전사이므로 가분군이며, Baer 판정법에 의해 단사이다.",
    "choices": [
      "가분군이기 때문이다.",
      "유한 생성이기 때문이다.",
      "자유 가군이기 때문이다.",
      "비틀림이 없기 때문이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ha01.rotman.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb F_2\\times\\mathbb F_2\\)에서 왼쪽 가군 \\(R(1,0)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "멱등원 (1,0)이 생성하는 직합인자는 첫 성분만 자유롭게 선택할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha01.rotman.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단위원 환에서 모든 사영 왼쪽 가군은 평탄하다.",
    "why": "사영 가군은 자유 가군의 직합인자이며 자유 가군은 평탄하고 평탄성은 직합인자에 전달된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha01.rotman.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_5\\) 위의 2차원 자유 가군에서 1차원 부분가군 하나를 고정한다. 그 부분가군의 직합 여공간은 몇 개인가? 답은 정수로 입력하라.",
    "why": "전체 직선은 \\((25-1)/(5-1)=6\\)개이며 고정한 직선을 제외하면 모두 여공간이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha01.rotman.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 가군 \\(\\mathbb Q\\)의 평탄성과 사영성은?",
    "why": "국소화이므로 평탄하다. 사영 정수 가군은 자유인데, 영이 아닌 가분군은 자유 아벨군일 수 없다.",
    "choices": [
      "둘 다 아니다.",
      "평탄하지만 사영이 아니다.",
      "사영이지만 평탄하지 않다.",
      "둘 다 성립한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha01.rotman.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[\\epsilon]/(\\epsilon^2)\\)에서 \\(k\\)는 체이다. 왼쪽 가군 \\(R/(\\epsilon)\\)이 평탄하지 않음을 보이는 방법은?",
    "why": "오른쪽 아이디얼 \\((\\epsilon)\\)의 포함을 텐서하면 정의역은 \\((\\epsilon)/(\\epsilon)^2\\cong k\\)이고 상은 0이다. 따라서 단사성이 깨진다.",
    "choices": [
      "자유 가군과의 직합을 취한다.",
      "항등사상을 텐서한다.",
      "영가군의 포함을 텐서한다.",
      "\\((\\epsilon)\\hookrightarrow R\\)을 \\(R/(\\epsilon)\\)과 텐서한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ha01.rotman.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/8\\)에서 왼쪽 가군 \\(M=R/(4)\\)를 생각하자. 오른쪽 아이디얼 \\((4)\\hookrightarrow R\\)을 M과 텐서한 사상의 커널 원소 수는? 답은 정수로 입력하라.",
    "why": "정의역은 \\((4)/(4)^2=(4)\\)이며 원소가 두 개이다. 유도 사상은 M에서 4가 0이므로 영사상이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha01.rotman.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "포함 \\(\\mathbb Z/6\\hookrightarrow\\mathbb Z/30\\)이 \\(1\\)을 \\(5\\)로 보낸다. \\(\\mathbb Z/6\\to\\mathbb Q/\\mathbb Z\\), \\(1\\mapsto1/3+\\mathbb Z\\)인 사상을 확장한 사상들에서 \\(1+30\\mathbb Z\\)의 상의 가능한 위수 집합은?",
    "why": "\\(\\mathbb Q/\\mathbb Z\\)는 주입적이므로 확장이 존재한다. 생성원의 상 \\(z\\)는 \\(5z=1/3+\\mathbb Z\\)를 만족해야 하며, 이 식에서 \\(15z=0\\)이므로 정의역의 관계식도 충족된다. 해는 \\((1+3j)/15+\\mathbb Z\\), \\(0\\le j<5\\)이다. 분자가 \\(3\\)으로 나누어지지 않으며 \\(j=3\\)일 때만 \\(5\\)로 나누어지므로 위수는 \\(15\\) 또는 \\(3\\)이다.",
    "choices": [
      "\\(\\{3\\}\\)",
      "\\(\\{5,15\\}\\)",
      "\\(\\{3,15\\}\\)",
      "\\(\\{6,30\\}\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("rotman-ha",3,["ha01.rotman.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha01.rotman.ch02.q01",
  "ha01.rotman.ch02.q02",
  "ha01.rotman.ch02.q03",
  "ha01.rotman.ch02.q04",
  "ha01.rotman.ch02.q05",
  "ha01.rotman.ch02.q06",
  "ha01.rotman.ch02.q07",
  "ha01.rotman.ch02.q08",
  "ha01.rotman.ch02.q09",
  "ha01.rotman.ch03.q01",
  "ha01.rotman.ch03.q02",
  "ha01.rotman.ch03.q03",
  "ha01.rotman.ch03.q04",
  "ha01.rotman.ch03.q05",
  "ha01.rotman.ch03.q06",
  "ha01.rotman.ch03.q07",
  "ha01.rotman.ch03.q08",
  "ha01.rotman.ch03.q09"
] });
