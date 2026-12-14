// Original bilingual chapter battles for altman-kleiman.
'use strict';
MA.challenge.registerTopic("ca26.altman.ch02",[
  {
    "id": "ca26.altman.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)에서 다음 중 극대 아이디얼이 아닌 소아이디얼은?",
    "why": "영 아이디얼의 몫은 정역이지만 체는 아니다. \\((2)\\)와 \\((5)\\)의 몫은 체이고 \\((6)\\)의 몫에는 영인수가 있다.",
    "choices": [
      "\\((2)\\)",
      "\\((5)\\)",
      "\\((0)\\)",
      "\\((6)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca26.altman.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[x,y]/(xy)\\)에서 소아이디얼인 것은?",
    "why": "\\((x)\\)로 나눈 몫은 \\(k[y]\\)이다. 영아이디얼은 영인수 때문에 소가 아니며, \\((x^2)\\)는 \\(x\\)를 포함하지 않고 \\((x,y^2)\\)의 몫에는 멱영원이 있다.",
    "choices": [
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((x,y^2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca26.altman.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대해 \\(k\\times k[t]/(t^3)\\)의 서로 다른 소아이디얼은 몇 개인가? 답은 정수로 입력하라.",
    "why": "곱환의 소아이디얼은 두 성분의 소아이디얼에서 각각 얻는다. 체는 영 소아이디얼 하나, 둘째 성분은 유일한 소아이디얼 \\((t)\\) 하나를 갖는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca26.altman.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3[x]\\)에서 \\(x^2+1\\)을 포함하는 소아이디얼에 대한 몫환의 원소 수는? 답은 정수로 입력하라.",
    "why": "세 원소를 대입하면 근이 없으므로 이차식은 기약이다. 따라서 해당 소아이디얼은 유일하며 몫은 2차원 벡터공간이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ca26.altman.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원을 보존하는 환 준동형에 의한 소아이디얼의 역상은 항상 소아이디얼이다.",
    "why": "역상은 단위원을 포함하지 않으며 곱이 역상에 속하면 한 인수도 역상에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca26.altman.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[x,y]/(xy)\\)라 하자. \\(x+y\\)를 가역화한 환의 최소 소아이디얼 수와 구조는?",
    "why": "두 최소 소아이디얼은 모두 곱셈집합과 만나지 않는다. 국소화 후 \\((x)+(y)\\)는 단위원을 포함하고 교집합은 영이므로 중국인의 나머지 정리에 의해 두 Laurent 다항식환의 곱이다.",
    "choices": [
      "하나, 정역",
      "둘, 정역",
      "하나, 체",
      "둘, 두 Laurent 다항식환의 곱"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca26.altman.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]\\)에서 \\(P=(x)\\), \\(Q=(x,y)\\)라 하자. \\(A_P\\)에서 \\(Q\\)의 확대와 \\(P\\)의 확대는 각각 무엇인가?",
    "why": "\\(y\\)는 \\(P\\) 밖에 있어 가역이다. 따라서 \\(Q\\)의 확대는 전체 환이고 \\(P\\)의 확대는 국소환의 유일한 극대아이디얼이다.",
    "choices": [
      "전체 환, 유일한 극대아이디얼",
      "둘 다 고유 소아이디얼",
      "영아이디얼, 전체 환",
      "둘 다 전체 환"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca26.altman.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t^2,t^3]\\subset k[t]=B\\)이다. \\(A\\)의 소아이디얼 \\((t^2,t^3)\\)을 \\(B\\)로 확대하면?",
    "why": "확대는 \\((t^2)\\)이다. \\(t^2\\)는 속하지만 \\(t\\)는 속하지 않으므로 소가 아니다. 원래 몫은 \\(k\\)이다.",
    "choices": [
      "\\((t)\\)이며 소이다",
      "\\((t^2)\\)이며 소가 아니다",
      "\\((t^3)\\)이며 소이다",
      "\\(B\\)이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca26.altman.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb F_2[x,y]/(x^2+x,y^2+y)\\)에서 \\(x+y\\)를 가역화한 환의 소아이디얼 수는? 답은 정수로 입력하라.",
    "why": "중국인의 나머지 정리로 네 점 \\((0,0),(0,1),(1,0),(1,1)\\)에 대응하는 네 체의 곱이다. 합이 1인 두 점만 남는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",2,["ca26.altman.ch02"]);
MA.challenge.registerTopic("ca26.altman.ch03",[
  {
    "id": "ca26.altman.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)에서 \\(\\sqrt{(72)}\\)는?",
    "why": "\\(72=2^3\\cdot3^2\\)이므로 서로 다른 소인수의 곱이 근기를 생성한다.",
    "choices": [
      "\\((6)\\)",
      "\\((12)\\)",
      "\\((36)\\)",
      "\\((72)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca26.altman.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 가환 단위원환에서 아이디얼 \\(I,J\\)에 대해 항상 성립하는 것은?",
    "why": "\\(IJ\\subseteq I\\cap J\\)이고 두 근기에 속하는 원소의 적당한 두 거듭제곱을 곱하면 \\(IJ\\)에 속한다.",
    "choices": [
      "\\(\\sqrt{I+J}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt{IJ}=I\\cap J\\)",
      "\\(\\sqrt{IJ}=\\sqrt I\\cap\\sqrt J\\)",
      "\\(\\sqrt I=I\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca26.altman.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_5[t]/(t^4)\\)의 멱영근기의 \\(\\mathbb F_5\\) 차원은? 답은 정수로 입력하라.",
    "why": "상수항이 영인 원소가 정확히 멱영원이며 기저는 \\(t,t^2,t^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca26.altman.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[x,y]/(x^3,y^4)\\)에서 멱영근기 \\(N\\)에 대해 \\(N^m=0\\)인 최소 양의 정수 \\(m\\)은?",
    "why": "\\(N=(x,y)\\)이며 살아남는 최대 총차수 단항식은 \\(x^2y^3\\)이다. 총차수 6 이상은 모두 사라진다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca26.altman.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "근기 아이디얼들의 임의의 교집합은 근기 아이디얼이다.",
    "why": "어떤 거듭제곱이 교집합에 속하면 각 근기 아이디얼에 속하므로 원소 자체도 각각에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca26.altman.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(I_n=(t^n)\\), \\(n\\ge1\\)을 \\(k[t]\\)의 아이디얼이라 하자. \\(\\sqrt{\\bigcap_n I_n}\\)과 \\(\\bigcap_n\\sqrt{I_n}\\)은 각각?",
    "why": "영이 아닌 다항식은 유한한 \\(t\\)-차수만 가지므로 교집합은 영이다. 각 근기는 \\((t)\\)이다.",
    "choices": [
      "\\((t),(t)\\)",
      "\\((0),(t)\\)",
      "\\((t),(0)\\)",
      "\\((0),(0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca26.altman.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\varphi:\\mathbb Q[x,y]\\to\\mathbb Q[t]\\)가 \\(x\\mapsto t^2,\\ y\\mapsto t\\)를 만족할 때 \\(\\varphi^{-1}(\\sqrt{((t^2-1)^2)})\\)는?",
    "why": "\\(t^2-1\\)은 서로 다른 일차 인자의 곱이므로 주어진 근기는 \\((t^2-1)\\)이다. 합성사상 \\(\\mathbb Q[x,y]\\to\\mathbb Q[t]/(t^2-1)\\)은 \\(x=1\\)과 \\(y^2=1\\)을 강제하는 몫을 유도하며 그 몫은 \\(\\mathbb Q[y]/(y^2-1)\\)이다.",
    "choices": [
      "\\((x-y^2)\\)",
      "\\((x-1,(y^2-1)^2)\\)",
      "\\((x-1,y-1)\\)",
      "\\((x-1,y^2-1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca26.altman.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[x,y]\\)에서 근기 아이디얼 \\(I=(y)\\)와 \\(J=(y-x^2)\\)의 합에 대한 올바른 판정은?",
    "why": "각 몫은 \\(k[x]\\)이므로 두 아이디얼은 소이다. 합은 \\((y,x^2)\\)이고 몫에서 \\(x\\)는 영이 아닌 멱영원이다. 근기는 \\((x,y)\\)이다.",
    "choices": [
      "합은 근기가 아니며 근기는 \\((x,y)\\)",
      "합은 소아이디얼",
      "합은 전체 환",
      "합의 근기는 \\((y)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca26.altman.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[x,y]/(x^2y^3)\\)에서 멱영근기 \\(N\\)을 구하고 \\(N^m=0\\)인 최소 양의 정수 \\(m\\)을 입력하라.",
    "why": "\\(k[x,y]\\)의 유일인수분해로 근기는 \\((xy)\\)이다. \\((xy)^2=x^2y^2\\)는 원래 아이디얼에 속하지 않지만 \\((xy)^3\\)은 속한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",3,["ca26.altman.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca26.altman.ch02.q01",
  "ca26.altman.ch02.q02",
  "ca26.altman.ch02.q03",
  "ca26.altman.ch02.q04",
  "ca26.altman.ch02.q05",
  "ca26.altman.ch02.q06",
  "ca26.altman.ch02.q07",
  "ca26.altman.ch02.q08",
  "ca26.altman.ch02.q09",
  "ca26.altman.ch03.q01",
  "ca26.altman.ch03.q02",
  "ca26.altman.ch03.q03",
  "ca26.altman.ch03.q04",
  "ca26.altman.ch03.q05",
  "ca26.altman.ch03.q06",
  "ca26.altman.ch03.q07",
  "ca26.altman.ch03.q08",
  "ca26.altman.ch03.q09"
] });
