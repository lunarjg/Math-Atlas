// Original bilingual chapter battles for roman-ala.
'use strict';
MA.challenge.registerTopic("la10.roman.ch03",[
  {
    "id": "la10.roman.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f:\\mathbb Z^2\\to\\mathbb Z\\), \\(f(a,b)=6a+9b\\)일 때 상은?",
    "why": "최대공약수가 3이고 \\(9-6=3\\)이다.",
    "choices": [
      "0",
      "\\(6\\mathbb Z\\)",
      "\\(3\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la10.roman.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(U,W\\)가 같은 벡터공간의 부분공간일 때 \\((U+W)/W\\)와 자연스럽게 동형인 공간은?",
    "why": "\\(u\\mapsto u+W\\)는 전사이고 핵은 \\(U\\cap W\\)이다.",
    "choices": [
      "\\(W/(U\\cap W)\\)",
      "\\(U/(U\\cap W)\\)",
      "\\(U\\cap W\\)",
      "\\(U+W\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la10.roman.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=\\mathbb Z/24\\mathbb Z\\), \\(N=\\langle 8\\rangle\\), \\(P=\\langle 4\\rangle\\)일 때 \\((M/N)/(P/N)\\)의 동형 유형은?",
    "why": "제3동형정리에 의해 \\(M/P\\)이며 4차 순환군이다.",
    "choices": [
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la10.roman.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "선형사상 \\(T:\\mathbb R^9\\to\\mathbb R^7\\)의 핵 차원이 4이다. 여핵의 차원은? 답은 정수로 입력하라.",
    "why": "상의 차원은 \\(9-4=5\\), 여핵 차원은 \\(7-5=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la10.roman.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가군 준동형 \\(f:M\\to N\\)에서 \\(M/\\ker f\\cong N\\)이 항상 성립한다.",
    "why": "영사상 \\(\\mathbb Z\\to\\mathbb Z\\)의 몫은 0이다. 동형정리는 상과의 동형만 보장한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la10.roman.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\), \\(H=\\langle(2,3)\\rangle\\)일 때 \\(M/H\\)의 유형은?",
    "why": "관계행렬의 원소 최대공약수는 1이고 2차 소행렬식의 최대공약수는 \\(\\gcd(216,36,36)=36\\)이다. Smith 표준형은 \\((1,36)\\)이다.",
    "choices": [
      "\\(\\mathbb Z/6\\oplus\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\oplus\\mathbb Z/3\\)",
      "\\(\\mathbb Z/18\\oplus\\mathbb Z/2\\)",
      "\\(\\mathbb Z/36\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la10.roman.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:M\\to N\\), \\(A\\le M\\), \\(B\\le N\\), \\(f(A)\\subseteq B\\)이다. 유도사상 \\(M/A\\to N/B\\)가 단사일 필요충분조건은?",
    "why": "유도사상의 핵은 \\(f^{-1}(B)/A\\)이다. 예를 들어 항등사상에서 \\(A=0,B=N\\ne0\\)이면 원래 사상이 단사여도 실패한다.",
    "choices": [
      "\\(f\\)가 단사",
      "\\(f(A)=B\\)",
      "\\(f^{-1}(B)=A\\)",
      "\\(f(M)+B=N\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la10.roman.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z^2\\), \\(U=\\langle(4,0),(1,3)\\rangle\\), \\(W=\\langle(2,0),(0,6)\\rangle\\)이다. \\([M:U\\cap W]\\)는? 답은 정수로 입력하라.",
    "why": "두 격자의 지수는 각각 12이다. 합은 \\((2,0),(1,3)\\)으로 생성되어 지수 6이다. 제2동형정리로 교집합 지수는 \\(12\\cdot12/6=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "la10.roman.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=\\mathbb F_2^5\\)에서 고정된 2차원 부분공간 \\(U\\)를 포함하는 4차원 부분공간의 개수는? 답은 정수로 입력하라.",
    "why": "대응정리로 \\(V/U\\)의 2차원 부분공간과 일대일 대응한다. 이는 3차원 공간의 영이 아닌 선형함수의 핵이며, 스칼라 중복이 없어 \\(2^3-1=7\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("roman-ala",3,["la10.roman.ch03"]);
MA.challenge.registerTopic("la10.roman.ch04",[
  {
    "id": "la10.roman.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=\\mathbb Z/6\\mathbb Z\\)라 하자. 정수 가군 \\(M=\\mathbb Z/9\\mathbb Z\\)의 표준 정수 작용이 \\(R\\)-가군 작용으로 내려가도록 하는 \\(M\\)의 가장 큰 몫은?",
    "why": "작용이 내려가려면 \\(6\\)이 몫 전체를 소멸시켜야 한다. 따라서 부분가군 \\(6M=3M\\)을 죽여야 하며, 가장 큰 몫은 \\(M/6M\\cong\\mathbb Z/3\\mathbb Z\\)이다.",
    "choices": [
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la10.roman.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x]\\)에서 \\(M=R/(x^3)\\)이다. \\(M\\)의 부분가군은 총 몇 개인가?",
    "why": "\\((x^3)\\)을 포함하는 아이디얼은 \\((1),(x),(x^2),(x^3)\\)뿐이다.",
    "choices": [
      "2",
      "3",
      "4",
      "무한히 많다"
    ],
    "answerIndex": 2
  },
  {
    "id": "la10.roman.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb Z/6\\mathbb Z\\) 위에서 \\(R/(2)\\)가 자유가군이 아닌 이유는?",
    "why": "영이 아닌 원소 2가 가군 전체를 소멸시킨다. 영이 아닌 자유가군의 소멸자는 0이다.",
    "choices": [
      "소멸자가 0이 아니다",
      "유한 생성이 아니다",
      "덧셈 역원이 없다",
      "부분가군이 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "la10.roman.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=\\mathbb Z/8\\oplus\\mathbb Z/12\\oplus\\mathbb Z/15\\)에서 \\(6m=0\\)인 원소의 수는? 답은 정수로 입력하라.",
    "why": "각 성분의 해 수는 최대공약수이므로 \\(2\\cdot6\\cdot3=36\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "la10.roman.ch04.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정역 위의 유한 생성 비틀림 없는 가군은 모두 자유 가군이다.",
    "why": "\\(R=\\mathbb Z[\\sqrt{-5}]\\)에서 이상 \\(I=(2,1+\\sqrt{-5})\\)는 비틀림이 없고 랭크가 \\(1\\)이다. 자유라면 주이상이어야 한다. 그러나 지수가 \\(2\\)이므로 생성원 \\(a+b\\sqrt{-5}\\)의 노름이 \\(a^2+5b^2=2\\)여야 하는데 정수해가 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la10.roman.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\)에서 아이디얼 \\(I=(x,y)\\)에 대한 설명 중 옳은 것은?",
    "why": "분수체로 스칼라를 확장하면 차원이 1이므로 자유라면 계수 1이어야 한다. 그러나 생성원 하나는 x와 y를 모두 나누어야 하므로 단원이어야 하고, I는 진아이디얼이다.",
    "choices": [
      "자유 계수 2이다",
      "꼬임이 없지만 자유가 아니다",
      "꼬임 가군이다",
      "순환가군이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "la10.roman.ch04.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[t]\\)에서 \\(M=R/(t^2)\\), \\(N=R/(t)\\oplus R/(t)\\)이다. 두 가군을 구별하는 불변량은?",
    "why": "두 공간의 k-차원은 2이고 원소 t의 작용은 둘 다 멱영이다. 그러나 \\(tM\\ne0\\), \\(tN=0\\)이다.",
    "choices": [
      "k-차원",
      "유한 생성 여부",
      "t 작용의 멱영 여부",
      "가군 전체의 소멸자"
    ],
    "answerIndex": 3
  },
  {
    "id": "la10.roman.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[t]\\), \\(M=R/(t^4)\\oplus R/(t^2)\\)이다. \\(\\dim_k(\\ker(t^2:M\\to M)\\cap tM)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "첫 성분에서는 \\(t^2,t^3\\), 둘째에서는 t가 기저이다. 따라서 \\(2+1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "la10.roman.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/12\\mathbb Z\\), \\(M=R/(4)\\oplus R/(6)\\)이다. \\(R\\)-선형 자기준동형의 총 개수는? 답은 정수로 입력하라.",
    "why": "각 성분 사이의 준동형 수는 생성원의 가능한 상의 수이다. 네 블록의 수는 \\(4,2,2,6\\)이므로 곱은 96이다.",
    "written": {
      "type": "integer",
      "expected": "96"
    }
  }
]);
MA.challenge.assignTopics("roman-ala",4,["la10.roman.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la10.roman.ch03.q01",
  "la10.roman.ch03.q02",
  "la10.roman.ch03.q03",
  "la10.roman.ch03.q04",
  "la10.roman.ch03.q05",
  "la10.roman.ch03.q06",
  "la10.roman.ch03.q07",
  "la10.roman.ch03.q08",
  "la10.roman.ch03.q09",
  "la10.roman.ch04.q01",
  "la10.roman.ch04.q02",
  "la10.roman.ch04.q03",
  "la10.roman.ch04.q04",
  "la10.roman.ch04.q05",
  "la10.roman.ch04.q06",
  "la10.roman.ch04.q07",
  "la10.roman.ch04.q08",
  "la10.roman.ch04.q09"
] });
