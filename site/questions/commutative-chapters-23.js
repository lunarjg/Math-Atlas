// Original bilingual chapter battles for altman-kleiman.
'use strict';
MA.challenge.registerTopic("co23.altman.ch25",[
  {
    "id": "co23.altman.ch25.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)의 분수 아이디얼 \\(I=(2/3)\\mathbb Z\\)의 역아이디얼은?",
    "why": "생성원의 역수를 취하면 곱이 \\(\\mathbb Z\\)이다.",
    "choices": [
      "\\(2\\mathbb Z\\)",
      "\\((3/2)\\mathbb Z\\)",
      "\\((3/4)\\mathbb Z\\)",
      "\\((2/3)\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "co23.altman.ch25.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정역 \\(R\\)에서 영이 아닌 분수 아이디얼 \\(I\\subseteq J\\)에 대해 항상 성립하는 것은? ",
    "why": "\\(xJ\\subseteq R\\)이면 \\(xI\\subseteq R\\)이다.",
    "choices": [
      "\\(I^{-1}\\subsetneq J^{-1}\\)",
      "\\(IJ=R\\)",
      "\\(J^{-1}\\subseteq I^{-1}\\)",
      "\\(I=J\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "co23.altman.ch25.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(I=(6/35)\\mathbb Z\\), \\(J=(14/15)\\mathbb Z\\)라 하자. \\(IJ\\)의 양의 생성원을 기약분수로 쓸 때 분모는? 답은 정수로 입력하라.",
    "why": "생성원의 곱은 \\(4/25\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "co23.altman.ch25.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(I=(1/12)\\mathbb Z\\), \\(J=(1/18)\\mathbb Z\\)일 때 \\(I+J\\)의 양의 생성원의 역수는? 답은 정수로 입력하라.",
    "why": "공통 분모 36에서 분자는 3과 2이므로 합은 \\((1/36)\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "co23.altman.ch25.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역의 영이 아닌 주분수 아이디얼은 항상 가역이다.",
    "why": "\\((a)(a^{-1})=R\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "co23.altman.ch25.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y]\\), \\(I=(x,y)\\)이다. \\(I^{-1}=\\{f\\in k(x,y):fI\\subseteq R\\}\\)와 \\(II^{-1}\\)은?",
    "why": "기약분수의 분모는 서로소인 \\(x,y\\)를 모두 나누므로 단원이다. 따라서 역아이디얼은 \\(R\\), 곱은 \\(I\\)이다.",
    "choices": [
      "\\(I,R\\)",
      "\\(R,R\\)",
      "\\(I,I^2\\)",
      "\\(R,I\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "co23.altman.ch25.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "국소 정역 \\(R\\)에서 분수 아이디얼 \\(I,J\\)가 \\(IJ=R\\)을 만족한다. 반드시 성립하는 것은?",
    "why": "\\(1=\\sum a_i b_i\\)에서 어떤 곱은 단원이다. 그 곱을 \\(ab\\)라 하면 모든 \\(z\\in I\\)에 대해 \\(z/a=zb/(ab)\\in R\\)이므로 \\(I=aR\\)이다.",
    "choices": [
      "I는 주분수 아이디얼이다.",
      "I는 반드시 R의 진아이디얼이다.",
      "R은 반드시 DVR이다.",
      "I와 J는 같다."
    ],
    "answerIndex": 0
  },
  {
    "id": "co23.altman.ch25.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\) (\\(k\\)는 체), \\(I=(x,y)\\), \\(J=(x^2,xy,y^2)\\), \\(K=(x^2,y^2)\\)라 하자. 이상들의 관계로 옳은 것은?",
    "why": "두 곱의 생성원은 모두 총차수 \\(3\\)인 단항식 네 개로 정리된다. 하지만 \\(xy\\)는 \\(J\\)에는 속하고 단항식 이상 \\(K\\)에는 속하지 않는다.",
    "choices": [
      "\\(IJ=IK,\\ J=K\\)",
      "\\(IJ\\subsetneq IK,\\ J\\subsetneq K\\)",
      "\\(IJ=IK,\\ K\\subsetneq J\\)",
      "\\(IK\\subsetneq IJ,\\ K\\subsetneq J\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "co23.altman.ch25.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "DVR \\(R\\)의 균등화원은 \\(\\pi\\)이다. \\(I=\\pi^{-4}R\\), \\(J=\\pi^7R\\)이고 \\((I\\cap J)(I+J)^{-1}=\\pi^nR\\)일 때 \\(n\\)은? 답은 정수로 입력하라.",
    "why": "교집합의 지수는 7, 합의 지수는 -4이므로 차는 11이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",25,["co23.altman.ch25"]);
MA.challenge.registerTopic("co23.altman.ch26",[
  {
    "id": "co23.altman.ch26.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "부치 \\(v:K^\\times\\to\\Gamma\\)의 부치환에서 영이 아닌 원소가 단원일 필요충분조건은?",
    "why": "원소와 역원 모두 부치가 음이 아니어야 하므로 부치는 0이다.",
    "choices": [
      "\\(v(a)>0\\)",
      "\\(v(a)<0\\)",
      "\\(v(a)=0\\)",
      "\\(v(a)\\ne0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "co23.altman.ch26.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부치환 \\(V\\)의 두 아이디얼 \\(A,B\\)에 대해 항상 성립하는 것은?",
    "why": "주아이디얼들이 전순서이고, 서로 포함되지 않는 두 아이디얼에서 각각 상대방에 속하지 않는 원소를 택하면 모순이다.",
    "choices": [
      "\\(A\\subseteq B\\) 또는 \\(B\\subseteq A\\)",
      "\\(AB=A+B\\)",
      "\\(A\\cap B=0\\)",
      "\\(A=B\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "co23.altman.ch26.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "값군이 \\(\\mathbb Z\\)인 전사 부치에서 \\(v(a)=8,v(b)=3,v(c)=5\\)이다. \\(aV+bV+cV\\)의 생성원의 부치는? 답은 정수로 입력하라.",
    "why": "가장 작은 부치의 원소가 나머지를 나누므로 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "co23.altman.ch26.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(v(a)=2,v(b)=6\\)인 정수값 부치에서 \\(v(a+b)\\)는?",
    "why": "두 부치가 다르면 합의 부치는 작은 쪽과 같다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "co23.altman.ch26.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 부치환은 Noetherian이다.",
    "why": "값군이 \\(\\mathbb Q\\)인 전사 부치의 극대 아이디얼은 양의 최소 부치가 없어 유한 생성되지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "co23.altman.ch26.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사전식 순서를 갖는 \\(\\mathbb Z^2\\) 위 전사 부치의 부치환 \\(V\\)에서 \\(P\\)를 영과 값의 첫째 좌표가 양수인 원소들의 이상으로 놓는다. \\(P^2\\)의 비영 원소들의 값은?",
    "why": "두 인자의 첫 좌표는 각각 적어도 \\(1\\)이므로 곱의 첫 좌표는 적어도 \\(2\\)이며 합을 취해도 유지된다. 첫 좌표가 적어도 \\(2\\)인 원소를 값 \\((1,0)\\)인 원소로 나누면 두 인자가 모두 \\(P\\)에 속한다.",
    "choices": [
      "\\(\\{(i,j):i\\ge1\\}\\)",
      "\\(\\{(i,j):i\\ge2\\}\\)",
      "\\(\\{(i,j):i\\ge2,\\ j\\ge0\\}\\)",
      "\\(\\{(2,j):j\\in\\mathbb Z\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "co23.altman.ch26.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "값군이 사전식 순서의 \\(\\mathbb Z^2\\)인 전사 부치의 부치환에 대해 옳은 것은?",
    "why": "최소 양의 값은 \\((0,1)\\)이므로 극대 아이디얼은 주아이디얼이다. 그러나 값군이 순서군으로서 \\(\\mathbb Z\\)와 동형이 아니므로 DVR은 아니다.",
    "choices": [
      "체이다.",
      "극대 아이디얼은 주아이디얼이지만 DVR은 아니다.",
      "극대 아이디얼은 주아이디얼이 아니다.",
      "DVR이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "co23.altman.ch26.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "부치환 \\(V\\)의 영이 아닌 유한 생성 아이디얼 \\(I\\)에 대해 반드시 옳은 것은?",
    "why": "유한 생성원 중 최소 부치를 가진 원소가 전체를 생성한다. 영이 아닌 주아이디얼은 분수 아이디얼로서 가역이다.",
    "choices": [
      "I는 극대 아이디얼이다.",
      "V는 Noetherian이다.",
      "I는 분수 아이디얼로서 가역이다.",
      "I의 생성원은 반드시 단원이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "co23.altman.ch26.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사전식 순서의 \\(\\mathbb Z^2\\) 값을 갖는 부치에서 \\(v(a)=(1,0)\\), \\(v(b)=(1,2)\\), \\(v(c)=(-3,-7)\\)이다. \\(a^n/b^{2n-1}\\in cV\\)인 양의 정수 \\(n\\)은 몇 개인가?",
    "why": "\\(a^n/(cb^{2n-1})\\)의 값은 \\((4-n,9-4n)\\)이다. 첫 좌표가 양수인 \\(n=1,2,3\\)은 모두 가능하다. \\(n=4\\)에서는 둘째 좌표가 음수이고, 그 뒤에는 첫 좌표가 음수이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",26,["co23.altman.ch26"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "co23.altman.ch25.q01",
  "co23.altman.ch25.q02",
  "co23.altman.ch25.q03",
  "co23.altman.ch25.q04",
  "co23.altman.ch25.q05",
  "co23.altman.ch25.q06",
  "co23.altman.ch25.q07",
  "co23.altman.ch25.q08",
  "co23.altman.ch25.q09",
  "co23.altman.ch26.q01",
  "co23.altman.ch26.q02",
  "co23.altman.ch26.q03",
  "co23.altman.ch26.q04",
  "co23.altman.ch26.q05",
  "co23.altman.ch26.q06",
  "co23.altman.ch26.q07",
  "co23.altman.ch26.q08",
  "co23.altman.ch26.q09"
] });
