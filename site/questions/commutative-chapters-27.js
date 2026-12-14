// Original bilingual chapter battles for sharp.
'use strict';
MA.challenge.registerTopic("ca27.sharp.ch01",[
  {
    "id": "ca27.sharp.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(2\\mathbb Z\\)를 정수환의 부분집합으로 볼 때 옳은 것은?",
    "why": "덧셈, 뺄셈, 곱셈에 닫혀 있지만 1을 포함하지 않는다.",
    "choices": [
      "정수환과 항등원을 공유한다",
      "항등원 공유를 요구하지 않으면 부분환이다",
      "곱셈에 닫혀 있지 않다",
      "덧셈 역원이 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca27.sharp.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb Z/12\\mathbb Z\\)에서 부분환 \\(S=4R\\)의 자체 곱셈 항등원은?",
    "why": "4와 8에 4를 곱하면 각각 4와 8이 된다.",
    "choices": [
      "없다",
      "\\(8\\)",
      "\\(4\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca27.sharp.ch01.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "공통 항등원을 갖는 두 부분환의 교집합에 대해 항상 옳은 것은?",
    "why": "교집합은 뺄셈과 곱셈에 닫혀 있고 공통 항등원을 포함한다.",
    "choices": [
      "공통 항등원을 갖는 부분환이다",
      "항상 체이다",
      "항상 영환이다",
      "항상 두 부분환 중 하나이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca27.sharp.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/18\\mathbb Z\\)의 항등원 1을 포함할 필요가 없는 부분환은 영부분환과 전체 환을 포함하여 몇 개인가? 답은 정수로 입력하라.",
    "why": "모든 덧셈 부분군은 약수 d에 대한 d의 배수 집합이며 곱셈에 닫혀 있다. 18의 양의 약수는 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca27.sharp.ch01.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환에서 두 멱등원의 곱은 항상 멱등원이다.",
    "why": "\\((ef)^2=e^2f^2=ef\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca27.sharp.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z\\times\\mathbb Z\\)에서 대각 부분환과 \\((0,6),(0,10)\\)을 포함하는 최소 부분환은?",
    "why": "베주 항등식으로 \\((0,2)\\)를 얻는다. 두 좌표의 차가 짝수인 집합은 부분환이며 생성원들을 포함하고, 모든 원소는 대각 원소와 \\((0,2)\\)의 정수배의 합이다.",
    "choices": [
      "전체 환",
      "대각 부분환",
      "\\(\\{(a,b):6\\mid b-a\\}\\)",
      "\\(\\{(a,b):2\\mid b-a\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca27.sharp.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "항등원 공유를 요구하지 않는다. \\(S\\)가 항등원 e를 갖는 가환환 R의 부분환일 때 반드시 성립하는 것은?",
    "why": "모든 s에 대해 es=s이므로 S는 eR에 포함된다. eR과 같을 필요는 없다.",
    "choices": [
      "\\(S=eR\\)",
      "\\(S\\subseteq eR\\)",
      "\\(e=1_R\\)",
      "\\(S\\)는 반드시 R의 아이디얼이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca27.sharp.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_2^4\\)에서 전체 환의 항등원을 포함하며 원소가 정확히 4개인 부분환의 수는? 답은 정수로 입력하라.",
    "why": "각 부분환은 1과 0,1이 아닌 원소 v로 생성되는 2차원 공간이다. 모든 원소가 멱등원이므로 이 공간은 곱셈에 닫힌다. 가능한 v는 14개이고 v와 1+v가 같은 부분환을 정확히 두 번 센다. 따라서 7개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ca27.sharp.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z[x]/(x^2-5)\\)에서 \\(2+x\\)의 곱셈이 정수 기저 \\(1,x\\)에 대해 갖는 행렬의 행렬식은?",
    "why": "두 열은 \\((2,1)^T,(5,2)^T\\)이므로 행렬식은 4-5=-1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("sharp",1,["ca27.sharp.ch01"]);
MA.challenge.registerTopic("ca27.sharp.ch06",[
  {
    "id": "ca27.sharp.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "R-가군 M의 소멸자에 대해 항상 옳은 것은?",
    "why": "모든 원소를 소멸시키는 스칼라들의 집합은 뺄셈과 임의의 스칼라 곱에 닫혀 있다.",
    "choices": [
      "항상 극대 아이디얼이다",
      "항상 영 아이디얼이다",
      "R의 아이디얼이다",
      "항상 R 전체이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca27.sharp.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/12\\mathbb Z\\)의 정수환 위 소멸자는?",
    "why": "두 성분을 모두 소멸시키려면 8과 12의 공배수여야 한다.",
    "choices": [
      "\\(24\\mathbb Z\\)",
      "\\(4\\mathbb Z\\)",
      "\\(96\\mathbb Z\\)",
      "\\(8\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca27.sharp.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아이디얼 I에 대해 \\(R/I\\)의 R-가군 생성원으로 항상 사용할 수 있는 것은?",
    "why": "모든 잉여류는 \\(r(1+I)\\)로 표현된다.",
    "choices": [
      "\\(0+I\\)",
      "I의 임의의 원소의 잉여류",
      "R의 임의의 비가역원 잉여류",
      "\\(1+I\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca27.sharp.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb F_2[x]/(x^3)\\)에서 \\(R\\) 위의 소멸자 이상이 정확히 \\((x^2)\\)인 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "그런 원소는 \\(x\\)에는 나누어지되 \\(x^2\\)에는 나누어지지 않아야 한다. 따라서 \\(x\\)와 \\(x+x^2\\)가 전부이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca27.sharp.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "충실한 가군의 모든 영이 아닌 원소는 소멸자가 영 아이디얼이다.",
    "why": "정수환 위 \\(\\mathbb Z\\oplus\\mathbb Z/3\\mathbb Z\\)는 충실하지만 \\((0,1)\\)의 소멸자는 \\(3\\mathbb Z\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca27.sharp.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\)이다. \\(M\\)에서 \\(x+y\\)의 잉여류의 소멸자 이상은?",
    "why": "\\(f(x+y)\\)가 \\((x^2,xy)\\)에 들어가면 \\(x=0\\)을 대입하여 \\(f(0,y)y=0\\)이다. \\(k[y]\\)는 정역이므로 \\(x\\mid f\\)이다. 역으로 \\(x(x+y)=x^2+xy\\)는 주어진 이상에 속한다.",
    "choices": [
      "\\((x^2,xy)\\)",
      "\\((x,y)\\)",
      "\\((x)\\)",
      "\\((y)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca27.sharp.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0\\to A\\to B\\to C\\to0\\)이 R-가군의 짧은 정확열이고 \\(I=\\operatorname{Ann}(A), J=\\operatorname{Ann}(C)\\)이다. 항상 성립하는 것은?",
    "why": "J는 B를 A의 상으로 보내고 I는 그 상을 소멸시킨다. 또한 B를 소멸시키면 A와 C도 소멸시킨다.",
    "choices": [
      "\\(\\operatorname{Ann}(B)=I\\cap J\\)",
      "\\(\\operatorname{Ann}(B)=I+J\\)",
      "\\(IJ\\subseteq\\operatorname{Ann}(B)\\subseteq I\\cap J\\)",
      "\\(I\\cap J\\subseteq IJ\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca27.sharp.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_3[t]/(t^4)\\), \\(M=R/(t^2)\\oplus R/(t^3)\\)이다. \\(tM\\)의 소멸자와 \\(M/tM\\)의 소멸자의 교집합의 원소 수는? 답은 정수로 입력하라.",
    "why": "\\(tM\\)은 \\(R/(t)\\oplus R/(t^2)\\)와 동형이므로 소멸자는 \\((t^2)\\)이다. 몫의 소멸자는 \\((t)\\)이다. 교집합은 기저 \\(t^2,t^3\\)을 가지므로 9개이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ca27.sharp.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z^2/N\\)이고 N은 \\((4,2),(2,4)\\)로 생성된다. \\(M\\)의 소멸자의 양의 생성원은? 답은 정수로 입력하라.",
    "why": "생성 행렬의 행렬식 절댓값은 12, 성분의 최대공약수는 2이다. Smith 표준형은 대각 2,6이므로 소멸자는 \\(6\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("sharp",6,["ca27.sharp.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca27.sharp.ch01.q01",
  "ca27.sharp.ch01.q02",
  "ca27.sharp.ch01.q03",
  "ca27.sharp.ch01.q04",
  "ca27.sharp.ch01.q05",
  "ca27.sharp.ch01.q06",
  "ca27.sharp.ch01.q07",
  "ca27.sharp.ch01.q08",
  "ca27.sharp.ch01.q09",
  "ca27.sharp.ch06.q01",
  "ca27.sharp.ch06.q02",
  "ca27.sharp.ch06.q03",
  "ca27.sharp.ch06.q04",
  "ca27.sharp.ch06.q05",
  "ca27.sharp.ch06.q06",
  "ca27.sharp.ch06.q07",
  "ca27.sharp.ch06.q08",
  "ca27.sharp.ch06.q09"
] });
