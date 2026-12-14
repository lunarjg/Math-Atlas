// Original bilingual chapter battles for altman-kleiman.
'use strict';
MA.challenge.registerTopic("cm29.altman.ch04",[
  {
    "id": "cm29.altman.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/12\\mathbb Z\\)의 원소 \\([8]\\)의 소멸 아이디얼은?",
    "why": "\\(12\\mid 8n\\)과 \\(3\\mid n\\)은 동치이다.",
    "choices": [
      "\\((2)\\)",
      "\\((3)\\)",
      "\\((4)\\)",
      "\\((12)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cm29.altman.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가군 준동형 \\(f:M\\to N\\)에 대해 항상 성립하는 것은?",
    "why": "제1동형정리에 의해 몫가군은 상과 동형이다.",
    "choices": [
      "\\(M\\cong N\\)",
      "\\(\\ker f=0\\)",
      "\\(M/\\ker f\\cong\\operatorname{im} f\\)",
      "\\(f\\)는 전사이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cm29.altman.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)-가군 \\(\\mathbb Z\\oplus\\mathbb Z/5\\mathbb Z\\)의 최소 생성원 수는?",
    "why": "두 표준 생성원이 충분하고, 5배 가군으로 나눈 몫은 2차원 \\(\\mathbb F_5\\)-벡터 공간이다.",
    "choices": [
      "0",
      "1",
      "2",
      "5"
    ],
    "answerIndex": 2
  },
  {
    "id": "cm29.altman.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:\\mathbb Z^3\\to\\mathbb Z\\), \\(f(a,b,c)=6a+10b+15c\\)일 때 핵의 계급를 구하여라. 답은 정수로 입력하라.",
    "why": "유리수체 위에서 이 사상은 계급 1이므로 핵의 계급는 \\(3-1=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cm29.altman.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 생성 가군의 모든 몫가군은 유한 생성이다.",
    "why": "생성원들의 상이 몫가군을 생성한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cm29.altman.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x_1,x_2,\\ldots]\\)이고 \\(I=(x_1,x_2,\\ldots)\\)이다. 옳은 것은? 여기서 \\(k\\)는 체이다.",
    "why": "\\(R\\)은 계수 1의 자유 가군이다. 유한 개의 아이디얼 생성 후보는 유한 개의 변수만 포함하며, 그 변수들을 0으로 보내면 후보는 모두 사라지지만 다른 변수는 남는다.",
    "choices": [
      "I는 유한 생성 자유 가군이다.",
      "R은 유한 생성이지만 I는 유한 생성이 아니다.",
      "R/I는 유한 생성이 아니다.",
      "R은 유한 생성이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cm29.altman.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/6\\mathbb Z\\)에서 \\(M=2R\\), \\(N=3R\\)이다. 옳은 것은?",
    "why": "두 아이디얼의 합은 R이고 교집합은 0이다. 각각 원소 수가 3과 2이므로 어느 쪽도 R 위의 자유 가군이 아니다.",
    "choices": [
      "M과 N은 모두 자유 가군이다.",
      "M과 N의 교집합은 0이 아니다.",
      "M과 N의 합은 R의 진부분가군이다.",
      "\\(R=M\\oplus N\\)이고 둘 다 자유 가군이 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cm29.altman.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)이다. \\(6M\\cap 4M\\)의 원소 수를 구하여라. 답은 정수로 입력하라.",
    "why": "첫 성분의 교집합은 0이다. 둘째 성분에서 4의 배수는 2의 배수 전체이므로 교집합은 6의 배수 전체이며 원소가 3개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cm29.altman.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}4&6\\\\2&8\\end{pmatrix}\\)이고 \\(M=\\mathbb Z^2/A\\mathbb Z^2\\)이다. \\(2M\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "행렬식은 20이고 모든 성분의 최대공약수는 2이다. 따라서 불변인자는 2와 10이며 2배 상의 크기는 \\(1\\cdot5=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",4,["cm29.altman.ch04"]);
MA.challenge.registerTopic("cm29.altman.ch10",[
  {
    "id": "cm29.altman.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환 R 위의 정사각행렬 A에 대해 Cayley–Hamilton 정리가 보장하는 것은?",
    "why": "특성다항식 \\(p(t)=\\det(tI-A)\\)에 대해 \\(p(A)=0\\)이다.",
    "choices": [
      "\\(p(A)=0\\)",
      "\\(A=0\\)",
      "\\(\\det A=0\\)",
      "\\(A^2=A\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cm29.altman.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A\\)가 정수환 위의 2차 정사각행렬이고 \\(\\operatorname{tr}A=3\\), \\(\\det A=2\\)이다. \\(A^2\\)는?",
    "why": "특성다항식은 \\(t^2-3t+2\\)이다.",
    "choices": [
      "\\(3A+2I\\)",
      "\\(2A-3I\\)",
      "\\(3A-2I\\)",
      "\\(-3A+2I\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cm29.altman.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환환 위의 정사각행렬 A의 특성다항식 상수항이 가역원이다. 반드시 성립하는 것은?",
    "why": "상수항은 부호를 제외하면 행렬식이다. 행렬식이 가역원이므로 수반행렬 공식에 의해 A는 가역이다.",
    "choices": [
      "A는 멱영이다.",
      "A는 가역이다.",
      "A는 항등행렬이다.",
      "A는 영행렬이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cm29.altman.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 행렬 \\(A=\\begin{pmatrix}1&2&0\\\\0&-2&4\\\\0&0&3\\end{pmatrix}\\)의 특성다항식의 상수항을 구하여라.",
    "why": "삼각행렬이므로 특성다항식은 \\((t-1)(t+2)(t-3)\\)이고 상수항은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cm29.altman.ch10.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "임의의 가환환 위 멱영 \\(n\\times n\\) 행렬의 특성다항식은 항상 \\(t^n\\)이다.",
    "why": "\\(\\mathbb Z/4\\mathbb Z\\) 위의 \\(1\\times1\\) 행렬 \\((2)\\)는 제곱이 영이지만 특성다항식은 \\(t-2\\ne t\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cm29.altman.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(R=k[x]\\), \\(M=R/(x^3)\\oplus R/(x-1)\\)이다. \\(x\\)를 곱하는 연산자를 소멸시키는 \\(k[t]\\)의 최소차수 일계수 다항식은?",
    "why": "두 성분을 소멸시키려면 각각 \\(t^3\\), \\(t-1\\)로 나누어떨어져야 한다. 서로소이므로 그 곱이 최소차수 일계수 다항식이다.",
    "choices": [
      "\\(t^3\\)",
      "\\(t^2(t-1)\\)",
      "\\(t^3(t-1)\\)",
      "\\(t^3(t-1)^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cm29.altman.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x]\\) 위의 가군 \\(M=\\bigoplus_{n\\ge1}R/(x^n)\\)에서 u는 x의 곱셈이다. 옳은 것은?",
    "why": "각 원소는 유한 개 성분만 가지므로 충분히 큰 거듭제곱으로 소멸한다. 그러나 n번째 성분의 1은 \\(u^{n-1}\\)로 소멸하지 않는다.",
    "choices": [
      "u는 가역이다.",
      "u는 멱영이다.",
      "M은 유한 생성이다.",
      "u는 국소 멱영이지만 멱영은 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cm29.altman.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 2차 행렬 A의 특성다항식이 \\(t^2+t-3\\)이다. \\(A^4=bA+cI\\)를 다항식 나머지로 표현할 때 정수 b를 구하여라.",
    "why": "\\(t^2\\equiv-t+3\\), \\(t^3\\equiv4t-3\\), \\(t^4\\equiv-7t+12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "cm29.altman.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/27\\mathbb Z\\) 위의 2차 행렬 A가 \\(\\operatorname{tr}A=3\\), \\(\\det A=9\\)를 만족한다. 모든 그러한 A에 대해 \\(A^n=0\\)을 보장하는 최소 양의 정수 n은?",
    "why": "\\(A^2=3A-9I\\)이므로 \\(A^3=-27I=0\\)이다. 동반행렬 \\(\\begin{pmatrix}0&-9\\\\1&3\\end{pmatrix}\\)의 제곱은 왼쪽 아래 성분이 3이므로 0이 아니다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",10,["cm29.altman.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cm29.altman.ch04.q01",
  "cm29.altman.ch04.q02",
  "cm29.altman.ch04.q03",
  "cm29.altman.ch04.q04",
  "cm29.altman.ch04.q05",
  "cm29.altman.ch04.q06",
  "cm29.altman.ch04.q07",
  "cm29.altman.ch04.q08",
  "cm29.altman.ch04.q09",
  "cm29.altman.ch10.q01",
  "cm29.altman.ch10.q02",
  "cm29.altman.ch10.q03",
  "cm29.altman.ch10.q04",
  "cm29.altman.ch10.q05",
  "cm29.altman.ch10.q06",
  "cm29.altman.ch10.q07",
  "cm29.altman.ch10.q08",
  "cm29.altman.ch10.q09"
] });
