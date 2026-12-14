// Original bilingual chapter battles for cartan-eilenberg.
'use strict';
MA.challenge.registerTopic("ha03.cartan.ch11",[
  {
    "id": "ha03.cartan.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\) 위 왼쪽 가군 \\(M\\)의 Yoneda 대수에서 차수 2와 3인 원소의 곱은 어느 차수인가?",
    "why": "확장을 이어 붙이면 길이가 더해진다.",
    "choices": [
      "\\(1\\)",
      "\\(3\\)",
      "\\(5\\)",
      "\\(6\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha03.cartan.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수의 자명한 군 작용을 사용한 군 코호몰로지에서 차수 3, 5인 원소의 컵 곱을 교환할 때 등급 가환성 공식의 부호는?",
    "why": "등급 가환성의 부호는 \\((-1)^{15}=-1\\)이다.",
    "choices": [
      "\\(+1\\)",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(+2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha03.cartan.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb F_2[x]/(x^2)\\), \\(k=R/(x)\\)라 하자. \\(\\operatorname{Ext}_R^4(k,k)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "모든 미분이 \\(x\\)의 곱셈인 자유 분해에 \\(\\operatorname{Hom}_R(-,k)\\)를 적용하면 미분이 모두 0이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ha03.cartan.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자명한 유리수 계수의 군 코호몰로지에서 차수 1인 원소 \\(u\\)에 대해 항상 성립하는 것은?",
    "why": "등급 가환성으로 \\(2u^2=0\\)이고 2가 가역이다.",
    "choices": [
      "\\(u^2=0\\)",
      "\\(u=0\\)",
      "\\(u^2=u\\)",
      "\\(u\\)는 항상 가역이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ha03.cartan.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\Lambda_{\\mathbb Q}(u,v,w,z)\\)에서 생성원의 차수는 모두 1이다. \\(u\\)를 왼쪽에서 곱하는 사상 \\(A^2\\to A^3\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "나머지 세 생성원 중 두 개를 고른 단항식만 독립적인 비영 상을 준다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ha03.cartan.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k=\\mathbb F_3\\), \\(R=k[x]/(x^3)\\)라 하자. \\(R\\)-가군 \\(k=R/(x)\\)의 Yoneda 대수는?",
    "why": "자유 분해의 미분은 \\(x\\)와 \\(x^2\\)의 곱셈을 번갈아 사용한다. 2차 이동의 항등 사상으로 주어지는 2차 생성원은 곱셈으로 2주기성을 구현한다. 1차 생성원은 짝수 위치와 홀수 위치에서 각각 \\(1\\)과 \\(-x\\)를 곱하는 차수 1 사상으로 올릴 수 있어, 그 제곱은 \\(-x\\)를 곱하므로 \\(k\\)로 내리면 0이다.",
    "choices": [
      "\\(\\Lambda_k(u),\\;|u|=1\\)",
      "\\(k[v],\\;|v|=2\\)",
      "\\(k[u],\\;|u|=1\\)",
      "\\(\\Lambda_k(u)\\otimes_k k[v],\\;|u|=1,\\;|v|=2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha03.cartan.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명한 정수 계수에서 \\(G=C_{18}\\times C_{30}\\)라 하자. 각 인자의 2차 생성원을 사영 사상으로 당겨 얻은 원소를 각각 \\(s,t\\in H^2(G;\\mathbb Z)\\)라 할 때, 컵 곱 \\(st(2s+3t)\\)의 덧셈 위수는?",
    "why": "코호몰로지 Künneth 정리의 외적 단사 사상에 의해 \\(s^2t\\)와 \\(st^2\\)는 서로 다른 텐서 직합 성분을 생성하며 각 위수는 \\(\\gcd(18,30)=6\\)이다. 따라서 \\(2s^2t\\)와 \\(3st^2\\)의 위수는 각각 3과 2이므로 합의 위수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ha03.cartan.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명한 \\(\\mathbb F_5\\) 계수에서 \\(A=H^*((C_5)^2;\\mathbb F_5)=\\Lambda(a,b)\\otimes\\mathbb F_5[x,y]\\), \\(|a|=|b|=1\\), \\(|x|=|y|=2\\)라 하자. \\(ax+by\\)로 왼쪽에서 곱하는 사상 \\(A^3\\to A^6\\)의 랭크는?",
    "why": "\\(A^3\\)의 기저는 \\(ax,ay,bx,by\\)이다. 부호를 고려해 곱하면 상은 \\(abx^2,abxy,aby^2\\)를 기저로 갖는다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha03.cartan.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명한 \\(\\mathbb F_2\\) 계수에서 \\(G=C_4\\times C_2\\)라 하자. \\(H^1(G;\\mathbb F_2)\\)에는 서로 독립이고 제곱이 서로 같은 비영 원소 두 개가 존재한다.",
    "why": "두 인자에서 온 1차 생성원을 \\(a,b\\)라 하자. 1차 원소의 제곱은 계수열 \\(0\\to\\mathbb Z/2\\to\\mathbb Z/4\\to\\mathbb Z/2\\to0\\)의 Bockstein이고, \\(a\\)는 \\(\\mathbb Z/4\\) 값 준동형으로 올릴 수 있지만 \\(b\\)는 올릴 수 없다. 따라서 \\(a^2=0\\)이므로 독립인 \\(b,a+b\\)의 제곱은 둘 다 \\(b^2\\ne0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("cartan-eilenberg",11,["ha03.cartan.ch11"]);
MA.challenge.registerTopic("ha03.cartan.ch12",[
  {
    "id": "ha03.cartan.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자명한 정수 계수에서 \\(H_1(C_7;\\mathbb Z)\\)는?",
    "why": "첫 호몰로지는 군의 아벨화이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/7\\)",
      "\\(\\mathbb Z/49\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha03.cartan.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_8\\)이 \\(\\mathbb Z/12\\)에 자명하게 작용한다. \\(H^2(C_8;\\mathbb Z/12)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "짝수 양의 차수 코호몰로지는 \\(M/8M\\)이고 크기는 \\(\\gcd(8,12)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha03.cartan.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_2\\)의 생성원이 \\(M=\\mathbb Z\\)에 \\(-1\\)로 작용한다. \\(H^0(C_2;M)\\)은?",
    "why": "불변원은 \\(m=-m\\)을 만족하므로 0뿐이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha03.cartan.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 15인 유한군 \\(G\\)와 임의의 왼쪽 \\(\\mathbb Q[G]\\)-가군 \\(M\\)에 대해 \\(H^3(G;M)\\)은?",
    "why": "15로 나눈 평균 연산으로 불변원 함자가 완전하므로 양의 차수 코호몰로지가 소멸한다.",
    "choices": [
      "항상 \\(M\\)",
      "항상 \\(0\\)",
      "항상 \\(\\mathbb Q\\)",
      "항상 \\(\\mathbb Z/15\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha03.cartan.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=C_4\\times C_6\\)에 자명한 정수 계수를 사용한다. \\(H_1(G;\\mathbb Z)\\)의 원소 수는?",
    "why": "군이 아벨군이므로 첫 호몰로지의 크기는 \\(4\\cdot6=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ha03.cartan.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_4\\)의 생성원 \\(g\\)가 \\(M=\\mathbb Z\\oplus\\mathbb Z/8\\)의 두 성분에 모두 \\(-1\\)로 작용한다. \\((H^1(C_4;M),H^2(C_4;M))\\)의 동형 유형은?",
    "why": "노름 \\(1+g+g^2+g^3\\)은 0이고 \\((g-1)M=2M\\)이다. 따라서 \\(H^1=M/2M\\cong(\\mathbb Z/2)^2\\)이고 \\(H^2=\\ker(g-1)\\)는 두 번째 성분의 2-비틀림 부분인 \\(\\mathbb Z/2\\)이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((\\mathbb Z/2,(\\mathbb Z/2)^2)\\)",
      "\\(((\\mathbb Z/2)^2,\\mathbb Z/2)\\)",
      "\\(((\\mathbb Z/2)^2,0)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha03.cartan.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명한 정수 계수에서 \\(H_3(C_4\\times C_6;\\mathbb Z)\\)의 원소 수는?",
    "why": "Künneth 완전열의 텐서 항은 \\(\\mathbb Z/4\\oplus\\mathbb Z/6\\), Tor 항은 \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/4,\\mathbb Z/6)=\\mathbb Z/2\\)이다. 크기를 곱하면 48이다.",
    "written": {
      "type": "integer",
      "expected": "48"
    }
  },
  {
    "id": "ha03.cartan.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G\\)는 위수 30인 군이고 \\(P\\)는 Sylow 5-부분군이다. 자명한 \\(\\mathbb F_5\\) 계수에서 제한 사상 \\(H^2(G;\\mathbb F_5)\\to H^2(P;\\mathbb F_5)\\)에 대해 반드시 성립하는 것은?",
    "why": "제한 후 전이는 지수 6의 곱셈이고 이는 체에서 가역이므로 제한은 단사이다.",
    "choices": [
      "항상 영 사상이다.",
      "항상 전사이나 단사가 아니다.",
      "핵의 차원이 1 이상이다.",
      "단사이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ha03.cartan.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)의 위수가 왼쪽 \\(\\mathbb Z[G]\\)-가군 \\(M\\)의 모든 원소를 소멸시키면 모든 양의 차수 군 코호몰로지가 소멸한다.",
    "why": "반례로 \\(G=C_3\\), 자명한 \\(M=\\mathbb F_3\\)를 취하면 \\(H^1(G;M)=\\mathbb F_3\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cartan-eilenberg",12,["ha03.cartan.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha03.cartan.ch11.q01",
  "ha03.cartan.ch11.q02",
  "ha03.cartan.ch11.q03",
  "ha03.cartan.ch11.q04",
  "ha03.cartan.ch11.q05",
  "ha03.cartan.ch11.q06",
  "ha03.cartan.ch11.q07",
  "ha03.cartan.ch11.q08",
  "ha03.cartan.ch11.q09",
  "ha03.cartan.ch12.q01",
  "ha03.cartan.ch12.q02",
  "ha03.cartan.ch12.q03",
  "ha03.cartan.ch12.q04",
  "ha03.cartan.ch12.q05",
  "ha03.cartan.ch12.q06",
  "ha03.cartan.ch12.q07",
  "ha03.cartan.ch12.q08",
  "ha03.cartan.ch12.q09"
] });
