// Original bilingual chapter battles for eisenbud.
'use strict';
MA.challenge.registerTopic("commutative-eisenbud-03.ch12",[
  {
    "id": "commutative-eisenbud-03.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Noether 국소환 \\((R,\\mathfrak m)\\)에서 \\(\\ell(R/\\mathfrak m^{n+1})\\)의 최종 다항식이 \\(3n^2+5n+2\\)이다. 차원과 중복도는?",
    "why": "차원은 차수 2이고 중복도는 \\(2!\\cdot3=6\\)이다.",
    "choices": [
      "(2, 3)",
      "(2, 6)",
      "(3, 6)",
      "(1, 3)"
    ],
    "answerIndex": 1
  },
  {
    "id": "commutative-eisenbud-03.ch12.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[[x,y]]\\), \\(\\mathfrak m=(x,y)\\)일 때 \\(\\ell(R/\\mathfrak m^5)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "전체 차수 0부터 4까지의 단항식이 기저이므로 \\(1+2+3+4+5=15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "commutative-eisenbud-03.ch12.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[[x,y]]/(x^2)\\)의 최대 아이디얼에 대한 중복도는?",
    "why": "차수 \\(j\\ge1\\)에서 살아남는 단항식은 \\(y^j,xy^{j-1}\\)이다. 길이 다항식은 \\(1+2n\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "commutative-eisenbud-03.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Noether 국소환 \\(R\\)의 최대 아이디얼을 \\(\\mathfrak m\\)이라 하자. \\(\\ell(R/\\mathfrak m^{n+1})\\)이 충분히 큰 \\(n\\)에 대해 일정한 양의 값을 가지면 \\(R\\)은 Artin 환이다.",
    "why": "두 연속한 길이의 차는 \\(\\ell(\\mathfrak m^{n+1}/\\mathfrak m^{n+2})\\)이므로 충분히 큰 \\(n\\)에서 이 몫이 0이다. Nakayama 보조정리를 유한 생성 가군 \\(\\mathfrak m^{n+1}\\)에 적용하면 \\(\\mathfrak m^{n+1}=0\\)이 되고, 따라서 \\(R\\)은 유한 길이를 가진다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "commutative-eisenbud-03.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[t]]\\)에서 \\(I=(t^4)\\)이다. \\(\\ell(R/I^{n+1})\\)은?",
    "why": "\\(I^{n+1}=(t^{4n+4})\\)이므로 길이는 \\(4n+4\\)이다.",
    "choices": [
      "\\(n+1\\)",
      "\\(4n\\)",
      "\\((n+1)^4\\)",
      "\\(4n+4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "commutative-eisenbud-03.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y]]/(x^5)\\)에서 \\(H(n)=\\ell(R/\\mathfrak m^{n+1})\\)이다. 모든 \\(n\\ge N\\)에서 최종 다항식과 일치하는 최소 비음수 정수 \\(N\\)을 구하라.",
    "why": "\\(H(n)=\\sum_{i=0}^{\\min(4,n)}(n-i+1)\\). 최종 다항식은 \\(5n-5\\)이다. \\(n=3\\)에서 생략된 항은 0이고 \\(n=2\\)에서는 실제 길이 6과 다항식 값 5가 다르다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "commutative-eisenbud-03.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Noether 국소환에서 \\(I\\)는 최대 아이디얼을 근기로 갖는다. 큰 \\(n\\)에서 \\(\\ell(R/I^{n+1})=7n+9\\)이다. 반드시 성립하는 것은?",
    "why": "Hilbert–Samuel 정리에 의해 차원은 1이고 \\(I\\)에 대한 중복도는 7이다. 정칙성이나 정역 여부는 결정되지 않는다. 예를 들어 \\(R=k[[t,u]]/(tu,u^3)\\), \\(I=(t^7)\\)이면 \\(u,u^2\\)가 살아남아 길이는 \\(7(n+1)+2=7n+9\\)이다. 이 환은 정역도 정칙환도 아니고 최대 아이디얼의 중복도는 1이다.",
    "choices": [
      "차원 1, I-중복도 7",
      "정칙 국소환",
      "정역",
      "최대 아이디얼에 대한 중복도 7"
    ],
    "answerIndex": 0
  },
  {
    "id": "commutative-eisenbud-03.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y,z]]/(xy,xz)\\)의 최대 아이디얼에 대한 중복도를 구하라. 답은 정수로 입력하라.",
    "why": "살아남는 단항식은 \\(y,z\\)의 단항식과 양의 차수의 \\(x\\) 거듭제곱이다. 길이는 \\(\\binom{n+2}{2}+n\\)이므로 차원 2, 중복도 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "commutative-eisenbud-03.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y]]\\), \\(I=\\mathfrak m^3\\)이다. \\(I\\)와 \\(\\mathfrak m\\)의 중복도 관계는?",
    "why": "\\(I^{n+1}=\\mathfrak m^{3(n+1)}\\)이므로 차수 2의 최고차항 계수는 9배가 된다.",
    "choices": [
      "\\(e(I)=e(\\mathfrak m)\\)",
      "\\(e(I)=3e(\\mathfrak m)\\)",
      "\\(e(I)=9e(\\mathfrak m)\\)",
      "\\(e(I)=27e(\\mathfrak m)\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("eisenbud",12,["commutative-eisenbud-03.ch12"]);
MA.challenge.registerTopic("commutative-eisenbud-03.ch15",[
  {
    "id": "commutative-eisenbud-03.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(x^2+y^5+xy^3\\)의 선도 단항식은?",
    "why": "사전식 순서는 먼저 \\(x\\)의 지수를 비교한다.",
    "choices": [
      "\\(x^2\\)",
      "\\(y^5\\)",
      "\\(xy^3\\)",
      "\\(y^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "commutative-eisenbud-03.ch15.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k[x,y]/(x^3,xy,y^2)\\)의 \\(k\\)-벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "표준 단항식은 \\(1,x,x^2,y\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "commutative-eisenbud-03.ch15.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q[x,y]\\)에서 \\(x>y\\)인 사전식 순서를 사용하자. Gröbner 기저 \\(\\{x-y,y^2-3\\}\\)에 대한 \\(x^2y+x\\)의 정규형은?",
    "why": "\\(x\\)를 \\(y\\)로 환원하면 \\(y^3+y\\)가 되고, \\(y^2\\)를 3으로 환원하면 \\(4y\\)를 얻는다.",
    "choices": [
      "\\(3y\\)",
      "\\(4y\\)",
      "\\(y^2+y\\)",
      "\\(4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "commutative-eisenbud-03.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단항식 아이디얼의 단항식 생성 집합은 모든 항순서에 대해 Gröbner 기저이다.",
    "why": "단항식의 선도 단항식은 자기 자신이며 초기 아이디얼은 원래 단항식 아이디얼과 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "commutative-eisenbud-03.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사전식 순서 \\(x>y\\)에서 아이디얼 \\(I=(x+y^2)\\subset k[x,y]\\)를 생각하자. 다음 중 \\(k[x,y]/I\\)의 \\(k\\)-벡터공간 기저를 이루는 단항식 잉여류들의 모임은?",
    "why": "생성자 하나가 Gröbner 기저이며 선도 단항식은 \\(x\\)이다. \\(x\\)로 나누어지지 않는 단항식, 즉 \\(1,y,y^2,\\ldots\\)의 잉여류가 기저이다.",
    "choices": [
      "\\(1,x,x^2,\\ldots\\)",
      "\\(1,x,y\\)",
      "\\(y,y^2,y^3,\\ldots\\)",
      "\\(1,y,y^2,\\ldots\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "commutative-eisenbud-03.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(I=(x^2-y,xy-1)\\)이다. 다음 중 \\(I\\)의 축약 Gröbner 기저는?",
    "why": "S-다항식으로 \\(x-y^2\\)를 얻고 이를 이용해 \\(y^3-1\\)을 얻는다. 역으로 두 원래 생성자는 이 두 다항식으로 환원된다. 선도 단항식이 서로소이고 나머지 항은 표준 단항식이다.",
    "choices": [
      "\\(\\{x^2-y,xy-1\\}\\)",
      "\\(\\{x-y,y^2-1\\}\\)",
      "\\(\\{x-y^2,y^3-1\\}\\)",
      "\\(\\{x,y\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "commutative-eisenbud-03.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k[x,y,z]/(x^2,xy,y^3,z^2)\\)에서 전체 차수 3인 표준 단항식의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)의 지수는 0 또는 1이다. \\(z\\)가 없으면 가능한 차수 3 단항식이 없고, \\(z\\)가 있으면 나머지 차수 2는 \\(y^2\\)만 가능하다. 따라서 \\(y^2z\\) 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "commutative-eisenbud-03.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(I=(x^2,xy-y^2)\\)를 생각하자. Buchberger 알고리즘의 첫 S-다항식을 두 생성자로 완전히 환원한 뒤 선도계수를 1로 만들면 무엇을 얻는가?",
    "why": "최소공배수 \\(x^2y\\)에서 선도항을 소거하면 \\(xy^2\\)가 남는다. \\(xy-y^2\\)로 이를 환원하면 \\(y^3\\)이며, 어느 선도 단항식도 이 항을 나누지 못한다.",
    "choices": [
      "\\(0\\)",
      "\\(y^2\\)",
      "\\(xy^2\\)",
      "\\(y^3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "commutative-eisenbud-03.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(I=(x^2-y^3,xy-y^2)\\)이다. 축약 Gröbner 기저에서 순수한 \\(y\\) 다항식의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "첫 S-다항식 \\(xy^2-y^4\\)를 두 번째 생성자로 환원하면 \\(y^3-y^4\\)이다. \\(g_3=y^4-y^3\\)을 추가한다. 첫 생성자와 \\(g_3\\)의 선도 단항식은 서로소이고, 두 번째와 \\(g_3\\)의 S-다항식은 \\(xy^3-y^5\\)로서 \\(y^4-y^5\\)를 거쳐 0으로 환원된다. 세 다항식은 축약 기저이므로 차수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("eisenbud",15,["commutative-eisenbud-03.ch15"]);
