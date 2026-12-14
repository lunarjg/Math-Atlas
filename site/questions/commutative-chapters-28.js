// Original bilingual chapter battles for reid.
'use strict';
MA.challenge.registerTopic("ca28.reid.ch01",[
  {
    "id": "ca28.reid.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/18\\mathbb Z\\)에서 단원인 원소는?",
    "why": "18과 서로소인 수는 5뿐이다.",
    "choices": [
      "6",
      "9",
      "5",
      "12"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca28.reid.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[x,y]/(x,y-1)\\)과 동형인 환은?",
    "why": "점 (0,1)에서의 평가 사상의 핵이 주어진 이상이다.",
    "choices": [
      "\\(k\\)",
      "\\(k[x]\\)",
      "\\(k[y]\\)",
      "\\(k\\times k\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca28.reid.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)에서 \\((12)+(18)\\)은?",
    "why": "최대공약수는 6이다.",
    "choices": [
      "(36)",
      "(6)",
      "(216)",
      "(3)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca28.reid.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/20\\mathbb Z\\)의 멱등원 개수를 구하라. 답은 정수로 입력하라.",
    "why": "중국인의 나머지 정리로 4와 5의 몫환으로 분해된다. 각 인자는 멱등원이 0, 1뿐이므로 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca28.reid.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환환에서 두 소이상의 교집합은 항상 소이상이다.",
    "why": "정수환에서 \\((2)\\cap(3)=(6)\\)은 소이상이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca28.reid.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(R=k[x,y]/(y-x^2,x^3)\\)에서 \\(x+y\\)의 잉여류를 \\(u\\)라 하자. 옳은 설명은?",
    "why": "\\(y\\)를 소거하면 몫환은 \\(k[x]/(x^3)\\)와 동형이며 \\(u\\)는 \\(x+x^2\\)에 대응한다. 따라서 표수와 무관하게 \\(u^2=x^2\\ne0\\), \\(u^3=0\\)이다.",
    "choices": [
      "\\(u\\)는 단원이다.",
      "\\(u=0\\)이다.",
      "\\(u\\ne0\\)이고 \\(u^2=0\\)이다.",
      "\\(u^2\\ne0\\)이고 \\(u^3=0\\)이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ca28.reid.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[t]/(t^4)\\)에서 \\(I=(\\bar t^2)\\)이다. \\(\\operatorname{Ann}(I)+I\\)는?",
    "why": "곱이 0이 되려면 상수항과 일차항이 모두 0이어야 한다. 따라서 소멸자도 I이고 합은 I이다.",
    "choices": [
      "0",
      "R",
      "\\((\\bar t^2)\\)",
      "\\((\\bar t)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca28.reid.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k[x,y]/(x^3,y^4,x^2y,xy^2)\\)의 k-차원을 구하라. 답은 정수로 입력하라.",
    "why": "살아남는 단항식은 \\(1,x,x^2,y,y^2,y^3,xy\\)뿐이며 단항식 이상이므로 독립이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ca28.reid.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/72\\mathbb Z\\)에서 멱영원 전체의 개수에서 단원 전체의 개수를 빼라. 답은 정수로 입력하라.",
    "why": "멱영원은 6의 배수로 12개이다. 단원은 72에 1/2와 2/3을 곱한 24개이므로 차는 -12이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  }
]);
MA.challenge.assignTopics("reid",1,["ca28.reid.ch01"]);
MA.challenge.registerTopic("ca28.reid.ch02",[
  {
    "id": "ca28.reid.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)-가군 \\(\\mathbb Z/15\\mathbb Z\\)의 소멸자는?",
    "why": "생성원 1을 소멸시키는 정수는 15의 배수이다.",
    "choices": [
      "(0)",
      "(15)",
      "(5)",
      "(3)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca28.reid.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)에서 \\(\\mathbb Z/8\\mathbb Z\\)로 가는 가군 준동형은 무엇으로 유일하게 결정되는가?",
    "why": "모든 정수 n의 상은 1의 상의 n배이다.",
    "choices": [
      "0의 상",
      "핵만",
      "상의 크기만",
      "1의 상"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca28.reid.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x]\\)에서 \\(R/(x)\\oplus R/(x^2)\\)의 최소 생성원 수는?",
    "why": "x배 가군으로 나눈 몫은 k 위 2차원이며 표준 생성원 두 개면 충분하다.",
    "choices": [
      "2",
      "1",
      "3",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca28.reid.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/24\\mathbb Z\\)에서 6배 사상의 핵의 원소 수를 구하라. 답은 정수로 입력하라.",
    "why": "핵은 4의 배수 여섯 개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca28.reid.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유 정수 가군의 모든 몫가군은 자유 가군이다.",
    "why": "\\(\\mathbb Z/2\\mathbb Z\\)는 자유 정수 가군의 몫이지만 비영 꼬임 원소가 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca28.reid.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[t]/(t^2)\\)에서 \\(R\\to R/(t)\\)인 표준 전사에 R-선형 오른쪽 역이 존재하는가?",
    "why": "오른쪽 역은 1을 t에 의해 소멸되는 원소로 보내야 한다. 그런 원소는 모두 (t)에 속해 몫에서 0이므로 불가능하다.",
    "choices": [
      "항상 존재한다",
      "표수가 2일 때만 존재한다",
      "어떤 체에서도 존재하지 않는다",
      "표수가 0일 때만 존재한다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca28.reid.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(R=k[x,y]\\)에서 \\(I=(x,y)\\)라 하자. 어떤 소아이디얼 \\(\\mathfrak p\\)에서 \\(I_{\\mathfrak p}\\)가 자유 \\(R_{\\mathfrak p}\\)-가군이 아닌가?",
    "why": "\\((x,y)\\)가 아닌 소아이디얼에서는 \\(x,y\\) 중 하나가 단원이 되어 국소화한 이상이 환 전체가 된다. \\((x,y)\\)에서는 분수체 위 랭크가 하나인 반면 극대 이상을 곱해 얻은 부분가군으로 나눈 몫은 차원 2이므로, 순환 가군이 아니어서 자유일 수 없다.",
    "choices": [
      "없다",
      "\\((x,y)\\)만",
      "\\((x)\\)와 \\((y)\\)만",
      "모든 소아이디얼"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca28.reid.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)에 대해 \\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/8\\mathbb Z,M)\\)의 원소 수를 구하라. 답은 정수로 입력하라.",
    "why": "1의 상은 8에 의해 소멸되어야 한다. 각 성분의 가능한 상은 최대공약수에 따라 4개와 2개이므로 총 8개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ca28.reid.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t]\\), \\(M=A/(t^3)\\oplus A/(t^2)\\)라 하고, \\(\\pi:A/(t^4)\\to A/(t^2)\\)를 몫사상이라 하자. \\(\\operatorname{Hom}_A(M,A/(t^4))\\)에서 \\(\\pi\\)를 뒤에 합성하는 사상의 상의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "두 순환 생성원의 \\(A/(t^4)\\)에서의 상은 각각 \\((t)\\)와 \\((t^2)\\)에 놓인다. \\(t^2\\)로 나눈 몫에서는 첫 생성원의 상이 \\(t\\)의 일차원 생성공간을 이루고, 둘째 생성원의 상은 영이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("reid",2,["ca28.reid.ch02"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca28.reid.ch01.q01",
  "ca28.reid.ch01.q02",
  "ca28.reid.ch01.q03",
  "ca28.reid.ch01.q04",
  "ca28.reid.ch01.q05",
  "ca28.reid.ch01.q06",
  "ca28.reid.ch01.q07",
  "ca28.reid.ch01.q08",
  "ca28.reid.ch01.q09",
  "ca28.reid.ch02.q01",
  "ca28.reid.ch02.q02",
  "ca28.reid.ch02.q03",
  "ca28.reid.ch02.q04",
  "ca28.reid.ch02.q05",
  "ca28.reid.ch02.q06",
  "ca28.reid.ch02.q07",
  "ca28.reid.ch02.q08",
  "ca28.reid.ch02.q09"
] });
