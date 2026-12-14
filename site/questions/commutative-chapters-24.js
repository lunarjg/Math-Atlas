// Original bilingual chapter battles for sharp.
'use strict';
MA.challenge.registerTopic("ca24.sharp.ch09",[
  {
    "id": "ca24.sharp.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R\\)-가군 \\(M,N\\)에 대해 자연스러운 동형은?",
    "why": "직합의 보편성에 의해 각 성분의 사상을 독립적으로 지정한다.",
    "choices": [
      "\\(\\operatorname{Hom}_R(M\\oplus N,R)\\cong M\\otimes_R N\\)",
      "\\(\\operatorname{Hom}_R(M\\oplus N,R)\\cong \\operatorname{Hom}_R(M,R)\\oplus\\operatorname{Hom}_R(N,R)\\)",
      "\\(M\\oplus N\\cong M\\otimes_R N\\)",
      "\\(M\\oplus N\\cong R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca24.sharp.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/18\\mathbb Z\\)를 소아이디얼 \\((3)\\)에서 국소화하면 어떤 가군을 얻는가?",
    "why": "2가 가역이므로 18이 생성하는 아이디얼은 9가 생성하는 아이디얼과 같다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\mathbb Z\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca24.sharp.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\)이다. \\(M\\)의 소멸자 아이디얼은?",
    "why": "순환 가군의 생성원 1의 잉여류를 소멸시키는 원소가 정확히 주어진 아이디얼이다.",
    "choices": [
      "\\((x^2,xy)\\)",
      "\\((x)\\)",
      "\\((x,y)\\)",
      "\\((0)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca24.sharp.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/15\\mathbb Z\\)에서 \\(3m=0\\)인 원소의 수를 구하라. 답은 정수로 입력하라.",
    "why": "각 성분에서 3개씩 가능하므로 9개이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ca24.sharp.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(M=k[x]/(x^5)\\)라 하자. \\(x^2M\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "\\(x^2,x^3,x^4\\)의 잉여류가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca24.sharp.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\), \\(M=R/(x)\\oplus R/(y)\\)이다. \\(M\\)의 지지집합과 소멸자를 올바르게 짝지은 것은?",
    "why": "직합의 지지는 합집합이고 소멸자는 교집합이다. 서로소인 두 소원소에 대해 \\((x)\\cap(y)=(xy)\\)이다.",
    "choices": [
      "\\(V(x,y), (x,y)\\)",
      "\\(V(xy),(0)\\)",
      "\\(V(x),(x)\\)",
      "\\(V(xy),(xy)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca24.sharp.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z\\)에서 모든 소아이디얼에서의 국소화가 유한 생성이지만 가군 자체는 유한 생성이 아닌 반례는?",
    "why": "모든 소수 \\(p\\)에 대한 직합은 \\((p)\\)에서 한 성분만 남고 영 소아이디얼에서는 0이다. 유한 개 생성원은 유한 개 성분만 생성한다.",
    "choices": [
      "\\(\\mathbb Q\\)",
      "\\(\\bigoplus_{p\\text{ prime}}\\mathbb Z/p\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/30\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca24.sharp.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x]\\), \\(M=R/(x^4(x-1)^2)\\oplus R/(x^3(x-1))\\)이다. \\(N=M_{(x)}\\)에서 \\(x^2\\)의 곱셈 사상의 핵 차원에서 상 차원을 뺀 값을 구하라. 차원은 \\(k\\) 위에서 센다. 답은 정수로 입력하라.",
    "why": "국소화하면 길이 4와 3인 절단 다항식 가군이 남는다. 핵 차원은 2+2=4, 상 차원은 2+1=3이므로 차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca24.sharp.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 가환환 \\(R\\)과 가군 \\(M\\)에 대해 \\(\\operatorname{Supp}M=V(\\operatorname{Ann}_R M)\\)이다.",
    "why": "반례로 \\(R=\\mathbb Z\\), \\(M=\\mathbb Q/\\mathbb Z\\)를 택한다. 소멸자는 0이지만 영 소아이디얼에서 국소화하면 0이다. 유한 생성 가정이 있으면 등식이 성립한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("sharp",9,["ca24.sharp.ch09"]);
MA.challenge.registerTopic("ca24.sharp.ch16",[
  {
    "id": "ca24.sharp.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[x,y]/(xy)\\)에서 다음 중 영인수가 아닌 원소는?",
    "why": "\\(R\\)은 \\(k[x]\\times k[y]\\)에 자연스럽게 매장된다. \\(x+y\\)의 두 성분은 모두 0이 아니므로 곱셈이 단사이다.",
    "choices": [
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(x^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca24.sharp.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\)에서 다음 중 \\(R\\)-정칙열인 것은? 마지막 몫은 0이 아니어야 한다.",
    "why": "\\(x^2\\)는 영인수가 아니며 \\(y\\)는 \\(R/(x^2)\\)에서 곱셈이 단사이다.",
    "choices": [
      "\\((x^2,y)\\)",
      "\\((x,xy)\\)",
      "\\((0,y)\\)",
      "\\((1,x)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca24.sharp.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y,z]_{(x,y,z)}\\)에서 \\(I=(x,y)R\\)의 \\(R\\)에 대한 grade는?",
    "why": "\\(x,y\\)는 정칙열이고 \\(I\\)의 높이는 2이다. grade는 높이를 넘지 않는다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca24.sharp.ch16.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[x,y]\\)에서 정칙열 \\((x^3,y^4)\\)로 나눈 몫의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "기저는 \\(x^iy^j\\), \\(0\\le i<3\\), \\(0\\le j<4\\)인 단항식들이다. 따라서 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ca24.sharp.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y,z]_{(x,y,z)}\\), \\(M=R/(x,y)\\)이다. 극대 아이디얼에 대한 \\(M\\)의 grade에서 \\(R\\)의 grade를 빼라. 답은 정수로 입력하라.",
    "why": "\\(M\\)은 1차원 정칙 국소환과 같고 \\(z\\)가 정칙이다. 두 grade는 각각 1과 3이므로 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ca24.sharp.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\)에서 \\((x,(x-1)y)\\)의 정칙성과 역순의 정칙성을 판정하라. 마지막 몫은 0이 아니어야 한다.",
    "why": "첫 순서에서는 두 번째 원소가 \\(-y\\)로 내려간다. 역순에서는 \\(x\\)가 \\(x-1,y\\) 어느 것과도 공통 소인수를 갖지 않아 몫에서 영인수가 아니다. 최종 몫은 \\(k\\)이다.",
    "choices": [
      "첫 순서만",
      "역순만",
      "둘 다 아니다",
      "둘 다 정칙열"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca24.sharp.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]_{(x,y)}\\), \\(M=R/(x)\\oplus R/(x,y)\\), \\(I=(y)\\)이다. \\(\\operatorname{grade}(I,M)\\)과 그 이유는?",
    "why": "모든 \\(I\\)의 원소가 두 번째 성분을 소멸시키므로 정칙열은 양의 길이를 가질 수 없다.",
    "choices": [
      "0: 두 번째 성분이 소멸한다",
      "1: 첫 번째 성분에서 y가 정칙이다",
      "2: 환의 차원이 2이다",
      "1: I가 주아이디얼이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca24.sharp.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y,z]_{(x,y,z)}\\), \\(M=R/(xy)\\), \\(I=(x,z)\\)라 하자. \\(\\operatorname{grade}(I,M)-\\dim_R(M/IM)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)는 \\(M\\) 위의 비영인수여서 grade는 적어도 \\(1\\)이다. \\(\\mathfrak p=(x,z)\\)에서 국소화하면 \\(y\\)가 가역이 되어 \\(M_{\\mathfrak p}\\cong R_{\\mathfrak p}/(x)\\)는 차원 \\(1\\)인 정칙 국소환이다. 국소 깊이 공식으로 grade는 바로 \\(1\\)이다. 또한 \\(M/IM\\cong R/(x,z)\\)의 차원도 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "ca24.sharp.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뇌터 환 위의 유한 생성 가군에서 정칙열을 어떤 순서로 재배열해도 정칙열이다. 최종 몫은 영 가군이 아니어야 한다.",
    "why": "\\(R=k[x,y]\\times k[t]\\)에서 \\(a=(x,1), b=(y,0)\\)를 택한다. \\(a\\)는 정칙이고 \\(R/aR\\cong k[y]\\)에서 \\(b\\)는 정칙이다. 최종 몫은 \\(k\\)이다. 그러나 \\(b\\)는 두 번째 성분을 소멸시키므로 역순은 정칙이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("sharp",16,["ca24.sharp.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca24.sharp.ch09.q01",
  "ca24.sharp.ch09.q02",
  "ca24.sharp.ch09.q03",
  "ca24.sharp.ch09.q04",
  "ca24.sharp.ch09.q05",
  "ca24.sharp.ch09.q06",
  "ca24.sharp.ch09.q07",
  "ca24.sharp.ch09.q08",
  "ca24.sharp.ch09.q09",
  "ca24.sharp.ch16.q01",
  "ca24.sharp.ch16.q02",
  "ca24.sharp.ch16.q03",
  "ca24.sharp.ch16.q04",
  "ca24.sharp.ch16.q05",
  "ca24.sharp.ch16.q06",
  "ca24.sharp.ch16.q07",
  "ca24.sharp.ch16.q08",
  "ca24.sharp.ch16.q09"
] });
