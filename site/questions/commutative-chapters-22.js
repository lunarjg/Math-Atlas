// Original bilingual chapter battles for sharp.
'use strict';
MA.challenge.registerTopic("ca22.sharp.ch02",[
  {
    "id": "ca22.sharp.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)에서 \\((18,30)\\)은?",
    "why": "최대공약수가 6이며 베주 항등식이 성립한다.",
    "choices": [
      "\\((3)\\)",
      "\\((6)\\)",
      "\\((90)\\)",
      "\\((540)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca22.sharp.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)에서 \\((8)\\cap(12)\\)는?",
    "why": "공배수 전체는 최소공배수 24의 배수이다.",
    "choices": [
      "\\((4)\\)",
      "\\((96)\\)",
      "\\((24)\\)",
      "\\((2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca22.sharp.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/36\\mathbb Z\\)에서 \\(I=(\\bar 9)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "9의 배수는 0, 9, 18, 27이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca22.sharp.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체이고 \\(I=(x,y)\\subset k[x,y]\\)일 때 \\(I^2\\)의 생성계는?",
    "why": "아이디얼 곱은 생성원들의 모든 쌍별 곱으로 생성된다.",
    "choices": [
      "\\(x^2,xy,y^2\\)",
      "\\(x^2,y^2\\)",
      "\\(xy\\)",
      "\\(x,y\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca22.sharp.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/10\\mathbb Z\\)의 아이디얼 \\((\\bar 2)\\)는 환의 모든 가역원을 포함한다.",
    "why": "1은 가역원이지만 짝수 잉여류 아이디얼에 속하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca22.sharp.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y]/(xy)\\)이다. \\(R\\)에서 \\((\\bar x)\\cap(\\bar y)\\)는?",
    "why": "원래 다항식환에서 \\((x)\\cap(y)=(xy)\\)이다. 두 아이디얼 모두 \\((xy)\\)를 포함하므로 몫에서 교집합은 영 아이디얼이다.",
    "choices": [
      "\\((\\bar x+\\bar y)\\)",
      "\\((\\bar x)\\)",
      "\\((\\bar y)\\)",
      "\\((0)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca22.sharp.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y]/(x^3,y^4)\\), \\(I=(\\bar x,\\bar y)\\)이다. \\(I^n=0\\)인 최소 양의 정수 \\(n\\)은?",
    "why": "살아남는 단항식의 최대 총차수는 \\(2+3=5\\)이다. \\(x^2y^3\\)은 0이 아니고 총차수 6 이상인 단항식은 모두 소멸한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca22.sharp.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/60\\mathbb Z\\)에서 \\(I=(\\bar 4)\\), \\(J=(\\bar 6)\\)이다. \\(IJ\\)와 \\(I\\cap J\\)의 관계는?",
    "why": "곱은 \\((\\overline{24})=(\\overline{12})\\)이고 교집합도 최소공배수에 의해 \\((\\overline{12})\\)이다. 합은 \\((\\bar 2)\\)이므로 서로소 아이디얼이라는 조건은 이 등식에 필요하지 않다.",
    "choices": [
      "곱이 교집합보다 작다.",
      "같고 둘 다 영이 아니다.",
      "둘 다 영이다.",
      "교집합이 곱보다 작다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ca22.sharp.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/720\\mathbb Z\\), \\(I=(\\bar6)\\)라 하자. 두 생성원 \\(12,18\\)로 생성된 아이디얼의 상을 \\(L\\)이라 할 때 \\(I^2\\cap L\\)의 원소 중 \\(I^3\\)에 속하지 않는 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(\\gcd(12,18)=6\\)이므로 \\(L=I\\)이고 교집합은 \\(I^2\\)이다. \\(I^2=(\\overline{36})\\)에는 \\(20\\)개가 있다. \\(\\gcd(216,720)=72\\)이므로 \\(I^3=(\\overline{72})\\)에는 \\(10\\)개가 있다. 차이는 \\(10\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("sharp",2,["ca22.sharp.ch02"]);
MA.challenge.registerTopic("ca22.sharp.ch03",[
  {
    "id": "ca22.sharp.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)의 다음 아이디얼 중 극대 아이디얼은?",
    "why": "13은 소수이므로 몫환이 체이다. 나머지 몫환은 체가 아니다.",
    "choices": [
      "\\((0)\\)",
      "\\((15)\\)",
      "\\((13)\\)",
      "\\((1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca22.sharp.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[x,y]\\)의 \\((x)\\)는 어떤 아이디얼인가?",
    "why": "몫환 \\(k[y]\\)는 정역이지만 체가 아니다.",
    "choices": [
      "소이지만 극대가 아니다.",
      "극대이지만 소가 아니다.",
      "소도 극대도 아니다.",
      "단위 아이디얼이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ca22.sharp.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/105\\mathbb Z\\)의 극대 아이디얼 수는? 답은 정수로 입력하라.",
    "why": "105의 서로 다른 소인수는 3, 5, 7이다. 아이디얼 대응 정리에 의해 각각 하나의 극대 아이디얼을 준다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca22.sharp.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R[x]\\)에서 \\((x^2+1)\\)이 극대인 이유는?",
    "why": "실근이 없는 이차식은 실수체 위에서 기약이며, 체 위 일변수 다항식환에서 기약원은 극대 아이디얼을 생성한다.",
    "choices": [
      "모든 이차식이 기약이므로",
      "몫환이 실수체와 같으므로",
      "생성원이 가역원이므로",
      "생성원이 기약이므로"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca22.sharp.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원을 가진 유한 가환환에서 모든 소 아이디얼은 극대이다.",
    "why": "소 아이디얼로 나눈 몫은 유한 정역이다. 0이 아닌 원소에 의한 곱셈은 단사이고 유한성으로 전사이므로 역원이 존재한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca22.sharp.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_2[x]/(x^2(x+1))\\)에서 영 아이디얼이 소가 아님을 직접 보이는 원소 쌍은?",
    "why": "\\(\\bar x^2\\)와 \\(\\bar x+1\\)은 모두 0이 아니지만 곱은 정의 관계에 의해 0이다.",
    "choices": [
      "\\(1,\\bar x\\)",
      "\\(\\bar x^2,\\bar x+1\\)",
      "\\(\\bar x,\\bar x\\)",
      "\\(0,1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca22.sharp.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_3[x,y]/(x^2,y^2-y)\\)의 소 아이디얼 수는? 답은 정수로 입력하라.",
    "why": "모든 소 아이디얼은 멱영원 \\(\\bar x\\)를 포함한다. 이를 나눈 환은 중국인의 나머지 정리에 의해 \\(\\mathbb F_3\\times\\mathbb F_3\\)이고 소 아이디얼은 정확히 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca22.sharp.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_2[x,y]/(xy,x^2-x)\\)에서 \\(\\bar x\\)를 포함하는 소 아이디얼과 포함하지 않는 소 아이디얼은 각각 어느 몫환의 소 아이디얼에서 오는가?",
    "why": "\\(\\bar x\\)가 멱등원이므로 \\(R\\cong R/(\\bar x)\\times R/(1-\\bar x)\\)이다. 첫 몫은 \\(\\mathbb F_2[y]\\)이며, 둘째에서는 \\(x=1\\)이어서 \\(xy=0\\)에 의해 \\(y=0\\)이므로 \\(\\mathbb F_2\\)이다.",
    "choices": [
      "\\(\\mathbb F_2,\\mathbb F_2[y]\\)",
      "\\(\\mathbb F_2[y],\\mathbb F_2[y]\\)",
      "\\(\\mathbb F_2[y],\\mathbb F_2\\)",
      "\\(\\mathbb F_2,\\mathbb F_2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca22.sharp.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_2[x,y]/(x^2+x,y^2+y)\\)에서 서로 다른 극대 아이디얼의 순서 없는 쌍은 몇 개인가? 답은 정수로 입력하라.",
    "why": "두 변수 각각 0과 1에서 서로 다른 일차 인자로 분해된다. 중국인의 나머지 정리를 두 번 적용하면 네 개의 체의 직접곱이므로 극대 아이디얼은 4개이고 쌍은 \\(\\binom42=6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("sharp",3,["ca22.sharp.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca22.sharp.ch02.q01",
  "ca22.sharp.ch02.q02",
  "ca22.sharp.ch02.q03",
  "ca22.sharp.ch02.q04",
  "ca22.sharp.ch02.q05",
  "ca22.sharp.ch02.q06",
  "ca22.sharp.ch02.q07",
  "ca22.sharp.ch02.q08",
  "ca22.sharp.ch02.q09",
  "ca22.sharp.ch03.q01",
  "ca22.sharp.ch03.q02",
  "ca22.sharp.ch03.q03",
  "ca22.sharp.ch03.q04",
  "ca22.sharp.ch03.q05",
  "ca22.sharp.ch03.q06",
  "ca22.sharp.ch03.q07",
  "ca22.sharp.ch03.q08",
  "ca22.sharp.ch03.q09"
] });
