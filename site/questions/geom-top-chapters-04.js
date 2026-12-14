// Original bilingual chapter battles for lickorish-kt.
'use strict';
MA.challenge.registerTopic("gt04.lickorish.ch08",[
  {
    "id": "gt04.lickorish.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규화된 Conway 다항식에서 unknot의 값은?",
    "why": "정규화 조건에 의해 1이다.",
    "choices": [
      "0",
      "1",
      "\\(z\\)",
      "\\(z^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt04.lickorish.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭 \\(K\\)의 Conway 다항식이 \\(1-2z^2+z^4\\)이다. 연결합 \\(K\\#K\\)의 \\(z^2\\) 계수는?",
    "why": "연결합에서는 다항식을 곱하므로 계수는 -4이다.",
    "choices": [
      "-2",
      "4",
      "-4",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt04.lickorish.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서명을 \\(V+V^T\\)의 양의 고윳값 수에서 음의 고윳값 수를 뺀 값으로 정의한다. 매듭의 Seifert 행렬 \\(V=\\begin{pmatrix}-1&1\\\\0&-1\\end{pmatrix}\\)의 서명은?",
    "why": "대칭화의 고윳값은 -3과 -1이다.",
    "choices": [
      "2",
      "0",
      "-2",
      "1"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt04.lickorish.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "방향 있는 두 성분 링크의 Conway 다항식은 \\(-3z+2z^3\\)이다. \\(\\nabla_+-\\nabla_-=z\\nabla_0\\)를 쓰고 양의 교차를 linking number에 양으로 셀 때, 두 성분의 연결수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)의 계수는 두 성분의 linking number이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "gt04.lickorish.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 slice 매듭의 고전적 서명은 0이다.",
    "why": "slice 매듭의 Seifert 형식은 대수적으로 metabolic이므로 서명이 소멸한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt04.lickorish.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭의 Conway 다항식이 \\(1-z^2\\)이고 고전적 서명이 0이라고 가정하자. 매끄러운 slice 가능성에 대한 올바른 결론은?",
    "why": "행렬식은 \\(|\\nabla(2i)|=5\\)이다. slice 매듭의 행렬식은 완전제곱이어야 하므로 불가능하다.",
    "choices": [
      "서명만으로 slice이다.",
      "행렬식 조건이 slice를 배제한다.",
      "행렬식은 9이다.",
      "Conway 다항식은 항상 slice를 보장한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt04.lickorish.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K_2\\)의 양의 교차 하나를 바꾸어 \\(K_1\\)을, 이어 \\(K_1\\)의 양의 교차 하나를 바꾸어 \\(K_0\\)을 얻는다. 각 단계에서 \\(\\nabla_+-\\nabla_-=z\\nabla_0\\)이고, 방향을 보존해 평활화한 링크의 Conway 다항식은 각각 \\(2z-z^3\\), \\(-z+3z^3\\)이다. \\(\\nabla(K_2)=1+4z^2+z^4\\)일 때 \\(\\nabla(K_0)\\)은?",
    "why": "두 skein 관계를 더하면 \\(\\nabla(K_2)-\\nabla(K_0)=z[(2z-z^3)+(-z+3z^3)]=z^2+2z^4\\)이다.",
    "choices": [
      "\\(1+5z^2+3z^4\\)",
      "\\(1+2z^2+2z^4\\)",
      "\\(1+3z^2+z^4\\)",
      "\\(1+3z^2-z^4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt04.lickorish.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭의 Seifert 행렬이 \\(V=\\begin{pmatrix}a&1\\\\0&3\\end{pmatrix}\\), \\(a\\in\\mathbb Z\\)이다. \\(\\Delta(t)=\\det(tV-V^T)\\)로 두고 매듭 행렬식 \\(|\\Delta(-1)|=25\\)일 때, \\(a\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대칭화의 행렬식은 \\(12a-1\\)이다. \\(12a-1=25\\)이면 \\(a\\)가 정수가 아니고, \\(12a-1=-25\\)이면 \\(a=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "gt04.lickorish.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭 \\(J\\)의 서명은 -4이고 \\(K\\)의 서명은 2이다. 서명은 \\(V+V^T\\)의 서명으로 정의한다. \\(J\\#J\\#\\overline K\\)의 매끄러운 4-ball genus에 대한 서명 부등식이 주는 정수 하한은? 여기서 막대는 거울상이다.",
    "why": "서명은 가법적이고 거울상에서 부호가 바뀐다. 합은 -10이며 \\(2g_4\\geq |\\sigma|\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("lickorish-kt",8,["gt04.lickorish.ch08"]);
MA.challenge.registerTopic("gt04.lickorish.ch11",[
  {
    "id": "gt04.lickorish.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매듭 외부공간의 기본군에서 meridian의 아벨화 상은 무엇인가?",
    "why": "Alexander 쌍대성에 의해 meridian은 무한 순환 아벨화의 생성원이다.",
    "choices": [
      "항등원",
      "위수 2인 원소",
      "무한 순환군의 생성원",
      "항상 위수 3인 원소"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt04.lickorish.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Wirtinger 관계 \\(c=aba^{-1}\\)에서 \\(b\\)를 표현하면?",
    "why": "왼쪽에 역원, 오른쪽에 원래 원소를 곱한다.",
    "choices": [
      "\\(a^{-1}ca\\)",
      "\\(aca^{-1}\\)",
      "\\(ca^2\\)",
      "\\(a^{-1}c^{-1}a\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt04.lickorish.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "unknot 외부공간의 기본군은?",
    "why": "외부공간은 solid torus이며 원으로 변형수축한다.",
    "choices": [
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(F_2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt04.lickorish.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 \\(G=\\langle x,y\\mid x^3=y^5\\rangle\\)에서 아벨화의 생성원 \\(u\\)를 \\([x]=5u\\)로 선택한다. \\([y]=ku\\)일 때 정수 \\(k\\)는?",
    "why": "아벨화 관계는 \\(3[x]=5[y]\\)이므로 \\(k=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt04.lickorish.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 성분 링크의 외부공간 기본군의 아벨화는 링크의 linking number에 관계없이 자유 아벨군 rank 2이다.",
    "why": "Alexander 쌍대성으로 각 성분의 meridian이 독립적인 생성원이 된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt04.lickorish.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭군 \\(G=\\langle a,b\\mid aba=bab\\rangle\\)에서 \\(a,b\\)를 각각 \\((12),(23)\\)으로 보내는 사상에 대한 결론은?",
    "why": "두 관계식의 상은 모두 \\((13)\\)이고 두 전치는 \\(S_3\\)를 생성한다. 따라서 비가환 몫이 존재한다.",
    "choices": [
      "관계를 만족하지 않는다.",
      "비가환 군으로의 전사 준동형이다.",
      "상은 순환군이다.",
      "군 자체가 유한군임을 증명한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gt04.lickorish.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 매듭 외부공간의 연결합 분해에서 두 외부공간을 핵이 meridian인 원환띠를 따라 붙인다. 각 외부공간의 기본군을 \\(G_1,G_2\\)라 할 때 van Kampen 정리가 주는 군은?",
    "why": "annulus의 기본군은 무한 순환군이며 두 meridian 부분군을 동일시한다.",
    "choices": [
      "\\(G_1\\times G_2\\)",
      "\\(G_1*G_2\\)",
      "\\(G_1*_{\\mathbb Z}G_2\\)",
      "\\(G_1\\oplus\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt04.lickorish.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "토러스 매듭군 \\(G=\\langle x,y\\mid x^2=y^5\\rangle\\)에서 정오각형의 대칭군 \\(D_{10}\\)으로 가는 전사 준동형의 개수를 구하라. 대칭군의 위수는 10이다. 답은 정수로 입력하라.",
    "why": "\\(x^2=y^5\\)는 두 생성원과 가환하므로 전사에서 그 상은 \\(D_{10}\\)의 자명한 중심에 놓인다. 따라서 \\(x\\)의 상은 반사(5가지), \\(y\\)의 상은 항등원이 아닌 회전(4가지)이어야 하며, 모든 쌍이 군을 생성한다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "gt04.lickorish.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "어떤 매듭군 \\(G\\)에서 대칭군 \\(S_4\\)로 가는 전사 \\(\\rho\\)가 주어진다. \\(H=\\rho^{-1}(\\langle(1234)\\rangle)\\)에 담긴 \\(G\\)의 가장 큰 정규부분군에 대응하는 연결 정규덮개의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "두 서로 다른 켤레 순환부분군을 잡으면 각 군의 유일한 위수 2 원소가 서로 달라 교집합이 자명하다. 따라서 \\(\\langle(1234)\\rangle\\)의 정규 핵은 자명하고 \\(H\\)의 정규 핵은 \\(\\ker\\rho\\)여서 지표는 \\(24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  }
]);
MA.challenge.assignTopics("lickorish-kt",11,["gt04.lickorish.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt04.lickorish.ch08.q01",
  "gt04.lickorish.ch08.q02",
  "gt04.lickorish.ch08.q03",
  "gt04.lickorish.ch08.q04",
  "gt04.lickorish.ch08.q05",
  "gt04.lickorish.ch08.q06",
  "gt04.lickorish.ch08.q07",
  "gt04.lickorish.ch08.q08",
  "gt04.lickorish.ch08.q09",
  "gt04.lickorish.ch11.q01",
  "gt04.lickorish.ch11.q02",
  "gt04.lickorish.ch11.q03",
  "gt04.lickorish.ch11.q04",
  "gt04.lickorish.ch11.q05",
  "gt04.lickorish.ch11.q06",
  "gt04.lickorish.ch11.q07",
  "gt04.lickorish.ch11.q08",
  "gt04.lickorish.ch11.q09"
] });
