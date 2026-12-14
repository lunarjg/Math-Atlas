// Original bilingual chapter battles for matsumura.
'use strict';
MA.challenge.registerTopic("ca14.matsumura.ch09",[
  {
    "id": "ca14.matsumura.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\mathbb Q[x]/(x^4)\\)에서 \\(D(x)=a\\)인 \\(\\mathbb Q\\)-유도가 존재할 조건은?",
    "why": "관계식의 미분은 \\(4x^3a=0\\)이며 이는 상수항이 0이라는 조건과 동치이다.",
    "choices": [
      "\\(a=1\\)",
      "\\(a\\in(x)\\)",
      "\\(a\\in(x^3)\\)인 경우에만",
      "\\(a=0\\)인 경우에만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca14.matsumura.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(D=x^2\\frac{d}{dx}\\)일 때 \\(D^2(x^3)\\)의 \\(x^5\\) 계수를 구하라. 답은 정수로 입력하라.",
    "why": "첫 미분은 \\(3x^4\\), 다음은 \\(12x^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ca14.matsumura.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_5(x)\\)에서 표준 유도 \\(d/dx\\)의 핵은?",
    "why": "\\(1,x,\\ldots,x^4\\)는 \\(\\mathbb F_5(x^5)\\) 위 기저이며 미분하면 상수 기저 성분만 남을 수 있다.",
    "choices": [
      "\\(\\mathbb F_5\\)",
      "\\(\\mathbb F_5(x)\\)",
      "\\(\\mathbb F_5(x^5)\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca14.matsumura.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 \\(\\mathbb Q\\)-유도 \\(D:\\mathbb Q[x]\\to\\mathbb Q[x]\\)는 \\((x)\\)-진 위상에서 연속이다.",
    "why": "Leibniz 법칙으로 \\(D((x)^{n+1})\\subseteq(x)^n\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca14.matsumura.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb Q[x,x^{-1}]\\), \\(D(x)=x^2\\)일 때 \\(D(x^{-1})\\)는?",
    "why": "\\(D(xx^{-1})=0\\)을 풀면 \\(-1\\)이다.",
    "choices": [
      "\\(x\\)",
      "\\(0\\)",
      "\\(x^{-2}\\)",
      "\\(-1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca14.matsumura.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[x,y]/(x^2,xy,y^3)\\)에서 \\(\\dim_{\\mathbb Q}\\operatorname{Der}_{\\mathbb Q}(A,A)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "기저는 \\(1,x,y,y^2\\)이다. \\(a=D(x),b=D(y)\\)라 하면 \\(xa=0,y^2b=0\\)으로 두 상수항이 사라진다. \\(ya+xb=0\\)은 추가로 \\(a\\)의 \\(y\\) 계수를 없앤다. 자유도는 \\(2+3=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ca14.matsumura.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[t^3,t^5]\\subseteq \\mathbb Q[t]\\)라 하자. \\(t^n\\frac{d}{dt}\\)가 \\(A\\) 위의 유도로 제한되는 가장 작은 정수 \\(n>1\\)은?",
    "why": "두 생성원의 상의 차수는 \\(n+2\\)와 \\(n+4\\)이다. 두 차수가 모두 \\(3\\)과 \\(5\\)로 생성되는 반군에 속해야 한다. \\(n=2,3,4,5\\)일 때 각각 \\((4,6),(5,7),(6,8),(7,9)\\)를 얻으며 처음 가능한 쌍은 \\((6,8)\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca14.matsumura.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=(x^2+y)\\partial_x+2xy\\partial_y\\)를 \\(\\mathbb Q[[x,y]]\\) 위 연속 유도로 정의한다. 다음 중 \\(D\\)가 내려가는 몫환은?",
    "why": "\\(D(y-x^2)=-2x^3\\)이므로 첫 후보는 실패한다. \\(D(y)=2xy\\)이므로 \\((y)\\)는 보존된다. \\(D(x)=x^2+y\\)는 \\((x)\\)에 속하지 않고 \\(D(x^2)=2x^3+2xy\\)는 \\((x^2)\\)에 속하지 않는다.",
    "choices": [
      "\\(\\mathbb Q[[x,y]]/(y-x^2)\\)",
      "\\(\\mathbb Q[[x,y]]/(y)\\)",
      "\\(\\mathbb Q[[x,y]]/(x)\\)",
      "\\(\\mathbb Q[[x,y]]/(x^2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca14.matsumura.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb F_3(u,v)\\)에서 \\(L=K(u^{1/3},v^{1/3})\\)라 하자. \\(\\dim_L\\operatorname{Der}_K(L,L)\\)는? 답은 정수로 입력하라.",
    "why": "두 세제곱근은 독립적인 3-기저를 이루며 확장 차수는 9이다. 두 세제곱 관계식의 미분은 자동으로 0이므로 두 생성원의 미분값을 자유롭게 지정한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("matsumura",9,["ca14.matsumura.ch09"]);
MA.challenge.registerTopic("ca14.matsumura.ch11",[
  {
    "id": "ca14.matsumura.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=\\mathbb Q[x]_{(x)}\\)의 \\((x)\\)-진 완비화는?",
    "why": "각 절단환은 \\(\\mathbb Q[x]/(x^n)\\)이며 역극한은 멱급수환이다.",
    "choices": [
      "\\(\\mathbb Q(x)\\)",
      "\\(\\mathbb Q[[x]]\\)",
      "\\(\\mathbb Q[x]\\)",
      "\\(\\mathbb Q((x))\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca14.matsumura.ch11.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q[[t]]\\)에서 \\((1-2t)^{-1}\\)의 \\(t^4\\) 계수는? 답은 정수로 입력하라.",
    "why": "기하급수의 해당 계수는 \\(2^4=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "ca14.matsumura.ch11.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q[[x,y]]\\)에서 다음 중 단원인 것은?",
    "why": "상수항이 0이 아닌 급수만 단원이다.",
    "choices": [
      "\\(x+y\\)",
      "\\(xy\\)",
      "\\(2+x^2y\\)",
      "\\(x(1+y)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca14.matsumura.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[[t]]\\to\\mathbb Q\\)인 단위원 보존 \\(\\mathbb Q\\)-대수 사상으로 \\(t\\mapsto1\\)인 것이 존재한다.",
    "why": "단원 \\(1-t\\)가 0으로 가므로 불가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca14.matsumura.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f\\in t\\mathbb Q[[t]]\\)가 \\(f+f^2=t\\)를 만족한다. \\(t^2\\) 계수는?",
    "why": "일차 계수는 1이고 이차 계수에 1을 더하면 0이다. 계수 재귀로 해가 유일하게 존재한다.",
    "choices": [
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca14.matsumura.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[[x,y]]/(y^2-x^3)\\)에서 \\(\\dim_{\\mathbb Q}R/(x^4)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(y^2=x^3\\)으로 환원하면 \\(R\\)은 \\(\\mathbb Q[[x]]\\) 위 기저 \\(1,y\\)를 갖는다. 유일성은 \\(x=s^2,y=s^3\\) 대입에서 짝수 및 홀수 차수가 분리됨으로 확인된다. 따라서 길이는 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ca14.matsumura.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q[[x,y]]\\to\\mathbb Q[[t]]\\)인 연속 \\(\\mathbb Q\\)-대수 사상에서 \\(x\\mapsto t^2,y\\mapsto t^5\\)이다. 핵은?",
    "why": "\\(y^2-x^5\\)로 나누어 나머지를 \\(a(x)+yb(x)\\)로 쓸 수 있다. 대입 후 짝수와 홀수 차수가 분리되어 두 급수 모두 0이어야 한다.",
    "choices": [
      "\\((y-x^2)\\)",
      "\\((y^2-x^5)\\)",
      "\\((x^2-y^5)\\)",
      "\\((0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca14.matsumura.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[[s,t]]\\)에서 \\(F=Z^2-(s^2+t)\\)이다. \\(t=0\\)에서의 해 \\(Z=s\\)를 \\(R\\)의 해로 올릴 수 있는가?",
    "why": "\\(Z=s+ta(s)+O(t^2)\\)라 하면 \\(2sa(s)=1\\)이 필요하지만 불가능하다. 완비성만으로 해를 올릴 수 없다.",
    "choices": [
      "가능하며 유일하다",
      "가능하며 정확히 두 개이다",
      "불가능하다",
      "가능하며 무한히 많다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca14.matsumura.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[[t]]\\)에서 \\(z\\equiv1\\pmod t\\)인 해 \\(z^3=1+3t\\)에 대해 \\(t^3\\) 계수의 3배를 구하라. 답은 정수로 입력하라.",
    "why": "단순근이므로 Hensel 보조정리로 유일한 해가 존재한다. \\(z=1+at+bt^2+ct^3+\\cdots\\)에서 \\(a=1,b=-1,3c+6ab+a^3=0\\)이므로 \\(3c=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("matsumura",11,["ca14.matsumura.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca14.matsumura.ch09.q01",
  "ca14.matsumura.ch09.q02",
  "ca14.matsumura.ch09.q03",
  "ca14.matsumura.ch09.q04",
  "ca14.matsumura.ch09.q05",
  "ca14.matsumura.ch09.q06",
  "ca14.matsumura.ch09.q07",
  "ca14.matsumura.ch09.q08",
  "ca14.matsumura.ch09.q09",
  "ca14.matsumura.ch11.q01",
  "ca14.matsumura.ch11.q02",
  "ca14.matsumura.ch11.q03",
  "ca14.matsumura.ch11.q04",
  "ca14.matsumura.ch11.q05",
  "ca14.matsumura.ch11.q06",
  "ca14.matsumura.ch11.q07",
  "ca14.matsumura.ch11.q08",
  "ca14.matsumura.ch11.q09"
] });
