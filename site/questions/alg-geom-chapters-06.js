// Original bilingual chapter battles for clo.
'use strict';
MA.challenge.registerTopic("ag06.cox.ch02",[
  {
    "id": "ag06.cox.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(x^2+y^5+xy\\)의 선도 단항식은?",
    "why": "첫 번째 지수인 \\(x\\)의 지수가 가장 큰 항을 고른다.",
    "choices": [
      "\\(y^5\\)",
      "\\(x^2\\)",
      "\\(xy\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag06.cox.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x,y]\\)에서 선도 단항식이 서로소인 두 다항식에 대해 반드시 성립하는 것은?",
    "why": "Buchberger의 서로소 판정법에 의해 두 다항식은 생성 아이디얼의 Gröbner 기저이다.",
    "choices": [
      "둘 다 단항식이다.",
      "생성 아이디얼은 전체 환이다.",
      "두 다항식은 Gröbner 기저이다.",
      "두 다항식은 항상 기약 기저이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag06.cox.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x,y]\\)에서 단항식 아이디얼 \\(\\langle x^3,xy^2\\rangle\\)에 속하는 것은?",
    "why": "\\(x^2y^3\\)은 \\(xy^2\\)의 배수이고 나머지는 어느 생성원의 배수도 아니다.",
    "choices": [
      "\\(x^2y\\)",
      "\\(y^8\\)",
      "\\(xy\\)",
      "\\(x^2y^3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag06.cox.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(2x^3-x+4\\)를 \\(x^2+1\\)로 나눈 나머지의 \\(x\\) 계수는? 답은 정수로 입력하라.",
    "why": "\\(x^2\\equiv-1\\)이므로 나머지는 \\(-3x+4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "ag06.cox.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정된 항순서와 체 위에서 같은 아이디얼의 기약 Gröbner 기저는 유일하다.",
    "why": "기약 기저의 유일성 정리이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag06.cox.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q[x,y]\\), 사전식 \\(x>y\\)에서 \\(G=\\{xy-1,y^2-y\\}\\)를 완성한 기약 Gröbner 기저는?",
    "why": "S-다항식은 \\(xy-y\\)이고 이를 이용하면 \\(y-1\\)이 얻어진다. 이어 \\(xy-1\\)에서 \\(x-1\\)을 얻는다. 두 새 생성원은 원래 생성원을 생성하며 서로소 선도항을 갖는다.",
    "choices": [
      "\\(\\{xy-1,y^2-y\\}\\)",
      "\\(\\{x-1,y-1\\}\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{x-y,y^2-y\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag06.cox.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=\\langle x-y^2,x^2-y\\rangle\\subset\\mathbb Q[x,y]\\)이다. 사전식 \\(x>y\\)와 \\(y>x\\)에서 표준 단항식 집합의 순서쌍은?",
    "why": "첫 순서에서는 \\(x-y^2,y^4-y\\), 둘째에서는 \\(y-x^2,x^4-x\\)가 기저이다. 각 쌍의 선도 단항식은 서로소이며 원래 아이디얼을 생성한다.",
    "choices": [
      "\\((\\{1,x\\},\\{1,y\\})\\)",
      "\\((\\{1,x,x^2,x^3\\},\\{1,y,y^2,y^3\\})\\)",
      "\\((\\{1,y,y^2,y^3\\},\\{1,x,x^2,x^3\\})\\)",
      "\\((\\{1,x,y,xy\\},\\{1,x,y,xy\\})\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag06.cox.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=\\langle x^2-y,xy-2\\rangle\\subset\\mathbb Q[x,y]\\)이다. 사전식 \\(y>x\\)에서 \\(y^4\\)의 표준 나머지의 \\(x^2\\) 계수는? 답은 정수로 입력하라.",
    "why": "기약 기저는 \\(y-x^2,x^3-2\\)이다. 따라서 \\(y^4\\equiv x^8\\equiv4x^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag06.cox.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=\\langle x^2,xy+y^3\\rangle\\subset\\mathbb Q[x,y]\\)이다. 사전식 \\(x>y\\)에서 \\(\\dim_{\\mathbb Q}\\mathbb Q[x,y]/I\\)를 구하라. 답은 정수로 입력하라.",
    "why": "S-다항식 \\(-xy^3\\)을 줄이면 \\(y^5\\)가 나온다. 추가 후 나머지 S-쌍은 0으로 줄어든다 (\\(y^4(xy+y^3)-xy^5=y^7\\)). 표준 단항식은 \\(1,x,y,y^2,y^3,y^4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("clo",2,["ag06.cox.ch02"]);
MA.challenge.registerTopic("ag06.cox.ch03",[
  {
    "id": "ag06.cox.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(I\\subset k[x,y,z]\\)의 첫 소거 아이디얼 \\(I_1\\)은?",
    "why": "정의에 의해 \\(x\\)가 없는 다항식만 취한다.",
    "choices": [
      "\\(I\\cap k[y,z]\\)",
      "\\(I\\cap k[x]\\)",
      "\\(I+\\langle x\\rangle\\)",
      "\\(I\\cap\\langle x\\rangle\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag06.cox.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(I=\\langle x-y^3,z-x^2\\rangle\\subset\\mathbb C[x,y,z]\\)에서 \\(x\\)를 소거한 아이디얼은?",
    "why": "\\(x=y^3\\)을 대입하면 \\(z=y^6\\)이다. 몫환은 \\(\\mathbb C[y]\\)와 동형이므로 다른 독립 관계는 없다.",
    "choices": [
      "\\(\\langle z-y^3\\rangle\\)",
      "\\(\\langle z^2-y^3\\rangle\\)",
      "\\(\\langle z-y^5\\rangle\\)",
      "\\(\\langle z-y^6\\rangle\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag06.cox.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\) 위에서 \\(V(xy-1)\\)을 \\(y\\)축으로 사영한 집합은?",
    "why": "\\(y\\ne0\\)이면 \\(x=1/y\\)가 존재하고 \\(y=0\\)이면 불가능하다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag06.cox.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 \\(x=t^3,y=t^5\\)로 매개화된 곡선의 소거 아이디얼은 \\(\\langle y^3-x^m\\rangle\\)이다. \\(m\\)을 구하라. 답은 정수로 입력하라.",
    "why": "대입하면 \\(t^{15}=t^{3m}\\)이므로 \\(m=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag06.cox.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위에서 소거 아이디얼의 영점집합은 원래 영점집합의 좌표 사영의 Zariski 닫힘과 같다.",
    "why": "이는 닫힘 정리이며 사영 자체가 닫혀 있을 필요는 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag06.cox.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C\\) 위에서 \\(I=\\langle ax-b,ax^2-c\\rangle\\subset\\mathbb C[x,a,b,c]\\)이다. \\((a,b,c)\\)로의 사영에 대한 설명 중 옳은 것은?",
    "why": "\\(a\\ne0\\)에서는 \\(ac=b^2\\)가 필요충분하다. \\(a=0\\)에서는 \\(b=c=0\\)만 가능하다. 기약 다항식 \\(ac-b^2\\)의 초곡면에서 \\(a\\ne0\\)인 부분은 조밀하다.",
    "choices": [
      "사영은 \\(V(ac-b^2)\\) 전체이다.",
      "사영의 닫힘은 \\(\\mathbb C^3\\)이다.",
      "닫힘에서 빠진 점은 정확히 \\(a=b=0,c\\ne0\\)이다.",
      "사영은 \\(a\\ne0\\)인 모든 점을 포함한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag06.cox.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=\\langle tx-1,ty\\rangle\\subset\\mathbb C[t,x,y]\\)에서 \\(t\\)를 소거한다. 소거 아이디얼과 사영의 순서쌍은?",
    "why": "\\(t\\)는 가역이고 \\(y=0\\)이다. 몫환은 \\(\\mathbb C[x,x^{-1}]\\)이므로 소거 아이디얼은 \\(\\langle y\\rangle\\)이고 \\(x\\ne0\\)만 올라간다.",
    "choices": [
      "\\((\\langle y\\rangle,\\{(x,0):x\\ne0\\})\\)",
      "\\((\\langle xy\\rangle,V(xy))\\)",
      "\\((\\langle y\\rangle,V(y))\\)",
      "\\((\\langle1\\rangle,\\varnothing)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag06.cox.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=\\langle t(x^2-1)-1,(x-1)^2(x+2)^3\\rangle\\subset\\mathbb C[t,x]\\)라 하자. 소거 아이디얼 \\(I\\cap\\mathbb C[x]\\)의 최고차항 계수 1인 생성원의 차수는? 답은 정수로 입력하라.",
    "why": "\\(t(x^2-1)=1\\)은 \\(x^2-1\\)의 역원을 추가하는 관계이다. 중국인의 나머지 정리로 두 일차 인수의 거듭제곱에 대응하는 성분을 분리하면, \\(x^2-1\\)이 멱영인 \\(x=1\\) 성분은 국소화로 사라진다. \\(x=-2\\) 성분에서는 이미 단원이므로 \\((x+2)^3\\)의 중복도는 남아 차수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag06.cox.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=\\langle t^2-x,t^3-y,x^2-1\\rangle\\subset\\mathbb C[t,x,y]\\)이다. \\(t,x\\)를 소거한 아이디얼의 monic 생성원의 상수항은? 답은 정수로 입력하라.",
    "why": "몫환은 \\(\\mathbb C[t]/\\langle t^4-1\\rangle\\)이고 \\(y=t^3\\)이다. 네 번째 단위근에서 세제곱은 순열이므로 소거 아이디얼은 \\(\\langle y^4-1\\rangle\\)이다 (몫환은 0이 아닌 멱영원이 없는 reduced 환이다).",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("clo",3,["ag06.cox.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag06.cox.ch02.q01",
  "ag06.cox.ch02.q02",
  "ag06.cox.ch02.q03",
  "ag06.cox.ch02.q04",
  "ag06.cox.ch02.q05",
  "ag06.cox.ch02.q06",
  "ag06.cox.ch02.q07",
  "ag06.cox.ch02.q08",
  "ag06.cox.ch02.q09",
  "ag06.cox.ch03.q01",
  "ag06.cox.ch03.q02",
  "ag06.cox.ch03.q03",
  "ag06.cox.ch03.q04",
  "ag06.cox.ch03.q05",
  "ag06.cox.ch03.q06",
  "ag06.cox.ch03.q07",
  "ag06.cox.ch03.q08",
  "ag06.cox.ch03.q09"
] });
