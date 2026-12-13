// Original bilingual chapter battles for bh.
'use strict';
MA.challenge.registerTopic("ca09.bh.ch03",[
  {
    "id": "ca09.bh.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 \\(A=k[x,y]/(x^2,xy,y^3)\\)의 socle 기저는?",
    "why": "극대 아이디얼 \\((x,y)\\)에 의해 소멸되는 기저 단항식은 \\(x,y^2\\)이다.",
    "choices": [
      "\\(x,y\\)",
      "\\(x,y^2\\)",
      "\\(y^2\\)",
      "\\(1,x\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca09.bh.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 등급 다항식환 \\(S=k[x_1,x_2,x_3,x_4]\\)에서 \\(\\omega_S=S(a)\\)이다. \\(M(a)_j=M_{a+j}\\) 규약으로 \\(a\\)를 구하라. 답은 정수로 입력하라.",
    "why": "최고차 미분형식의 차수는 4이므로 \\(\\omega_S=S(-4)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "ca09.bh.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "다음 Artin 국소 \\(k\\)-대수 중 Gorenstein인 것은?",
    "why": "세 번째 환은 완전교차이며 socle은 \\(xy^2\\)로 생성된다. 나머지는 각각 socle 차원이 2, 3, 2이다.",
    "choices": [
      "\\(k[x,y]/(x,y)^2\\)",
      "\\(k[x,y]/(x,y)^3\\)",
      "\\(k[x,y]/(x^2,y^3)\\)",
      "\\(k[x,y]/(x^3,xy,y^2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca09.bh.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 등급 Cohen–Macaulay \\(k\\)-대수 \\(R\\)의 크룰 차원은 2이다. 차수 1인 정칙열 \\(s,t\\)에 대해 \\(R/(s,t)\\)의 힐베르트 급수가 \\(1+3z+2z^2+z^3\\)일 때 \\(a(R)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Artin 몫의 \\(a\\)-불변량은 마지막 비영차수인 3이다. 양의 차수인 정칙원으로 나누면 \\(a\\)-불변량이 그 차수만큼 증가하므로 \\(a(R)=3-1-1=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca09.bh.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한차원 가환 \\(k\\)-대수 \\(A\\)에서 \\(\\operatorname{Hom}_k(A,k)\\)는 \\(A\\)-가군으로 충실하다. 작용은 \\((a\\varphi)(b)=\\varphi(ab)\\)이다.",
    "why": "\\(a\\ne0\\)이면 \\(\\varphi(a)\\ne0\\)인 \\(k\\)-선형함수 \\(\\varphi\\)가 있다. 그러면 \\((a\\varphi)(1)=\\varphi(a)\\ne0\\)이므로 \\(a\\)는 가군을 소멸시키지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca09.bh.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 등급 \\(S=k[x,y,z,w]\\)에서 차수 2, 5인 정칙열 \\(f,g\\)를 택한다. \\(R=S/(f,g)\\)의 표준가군은? \\(M(a)_j=M_{a+j}\\).",
    "why": "Koszul 분해에 \\(\\operatorname{Hom}_S(-,S(-4))\\)를 적용하면 최고 Ext는 \\(R(2+5-4)=R(3)\\)이다.",
    "choices": [
      "\\(R(-7)\\)",
      "\\(R(-3)\\)",
      "\\(R(7)\\)",
      "\\(R(3)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca09.bh.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y,z]]/(xy,xz)\\)에 대해 옳은 것은?",
    "why": "최소소 아이디얼 \\((x)\\), \\((y,z)\\)의 몫 차원이 각각 2, 1이다. 완비 Cohen–Macaulay 국소환은 등차원이므로 이 환은 Cohen–Macaulay가 아니다.",
    "choices": [
      "Cohen–Macaulay가 아니다.",
      "Gorenstein이다.",
      "차원 1인 정칙환이다.",
      "차원 2인 정역이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ca09.bh.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]/(x^3,x^2y^2,y^5)\\), \\(B=k[u,v]/(u^2,uv,v^4)\\)이다. Artin 국소환 \\(A\\otimes_k B\\)의 Cohen–Macaulay type을 구하라. 답은 정수로 입력하라.",
    "why": "각 socle 기저는 \\(xy^4,x^2y\\) 및 \\(u,v^3\\)이다. 텐서곱의 최대 단항식은 이들의 네 곱이므로 type은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca09.bh.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "완비 Cohen–Macaulay 국소환 \\((R,\\mathfrak m,k)\\)의 차원이 2이고 매개변수계 \\(s,t\\)에 대해 \\(R/(s,t)\\cong k[u,v]/(u^2,uv,v^3)\\)이다. 어느 결론이 성립하는가?",
    "why": "매개변수계는 정칙열이며 type은 그 몫에서 보존된다. socle 기저는 \\(u,v^2\\)이므로 type은 2이다.",
    "choices": [
      "정칙환이다.",
      "type이 2이며 Gorenstein이 아니다.",
      "type이 1이다.",
      "깊이가 1이다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("bh",3,["ca09.bh.ch03"]);
MA.challenge.registerTopic("ca09.bh.ch06",[
  {
    "id": "ca09.bh.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H=\\langle 4,6,9\\rangle\\subset\\mathbb N\\)이다. \\(\\operatorname{gp}(H)\\) 안에서의 포화는?",
    "why": "생성원의 최대공약수는 1이고 모든 음이 아닌 정수의 4배가 H에 속한다. 음수는 포화에 속하지 않는다.",
    "choices": [
      "\\(2\\mathbb N\\)",
      "\\(H\\)",
      "\\(\\mathbb N\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca09.bh.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)의 표수는 0이고 원시 5차 단위근 \\(\\zeta\\)를 포함한다. 차수 5인 순환군의 생성원이 \\((x,y)\\mapsto(\\zeta x,\\zeta^2 y)\\)로 작용한다. 전체 차수 10인 불변 단항식의 개수는? 답은 정수로 입력하라.",
    "why": "\\(x^{10-b}y^b\\)의 가중치는 \\(10+b\\)이다. 따라서 \\(b=0,5,10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca09.bh.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H=\\langle(2,0),(0,2),(1,1)\\rangle\\)이다. 어느 점이 \\(\\operatorname{gp}(H)\\)에 속하지 않는가?",
    "why": "생성군은 두 좌표의 합이 짝수인 정수 격자이다.",
    "choices": [
      "\\((1,2)\\)",
      "\\((-1,3)\\)",
      "\\((0,-2)\\)",
      "\\((5,1)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca09.bh.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "수치반군 \\(H=\\langle3,7\\rangle\\)에서 10 이하의 음이 아닌 정수 중 H에 속하지 않는 것은 몇 개인가?",
    "why": "빠진 정수는 \\(1,2,4,5,8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ca09.bh.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 3인 체 위에서 차수 2인 군이 다항식환에 선형 작용하면 Reynolds 평균 연산자를 정의할 수 있다.",
    "why": "비항등원을 \\(g\\)라 하자. \\(2\\)가 가역이므로 \\(f\\mapsto(f+g(f))/2\\)는 불변환으로의 사영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca09.bh.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[s^4,s^3t,st^3,t^4]\\)의 분수체 안에서의 정규화는?",
    "why": "생성군은 좌표합이 4의 배수인 격자이고 원뿔은 제1사분면이다. 포화에는 빠진 \\((2,2)\\)도 들어가므로 4차 Veronese 환이 된다.",
    "choices": [
      "\\(R\\)",
      "\\(k[s,t]\\)",
      "\\(k[s^4,t^4]\\)",
      "\\(k[s^4,s^3t,s^2t^2,st^3,t^4]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca09.bh.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 2인 체 \\(k\\) 위에서 차수 2인 군의 생성원 \\(g\\)가 \\(g(x)=x+y, g(y)=y\\)로 작용한다. 불변환은?",
    "why": "\\(z=x^2+xy\\)는 불변이고 모든 다항식은 유일하게 \\(A(y,z)+xB(y,z)\\)로 표현된다. 불변 조건은 \\(yB=0\\)이므로 \\(B=0\\)이다. 평균은 사용할 수 없다.",
    "choices": [
      "\\(k[y,x^2]\\)",
      "\\(k[y,x^2+xy]\\)",
      "\\(k[x,y]\\)",
      "\\(k[y]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca09.bh.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수가 7이 아니고 원시 7차 단위근 \\(\\zeta\\)를 포함하는 체에서 차수 7인 순환군이 \\((x,y)\\mapsto(\\zeta x,\\zeta^3 y)\\)로 작용한다. 전체 차수가 1 이상 6 이하인 불변 단항식 중 두 비상수 불변 단항식의 곱으로 분해되지 않는 것의 개수는? 답은 정수로 입력하라.",
    "why": "합동식과 차수 제한을 만족하는 지수쌍은 \\((1,2),(2,4),(4,1)\\)이다. \\((2,4)=2(1,2)\\)만 분해되므로 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca09.bh.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체에서 차수 2인 군이 \\(k[x,y,z]\\)에 \\((x,y,z)\\mapsto(-x,-y,z)\\)로 작용한다. 불변환의 표시로 옳은 것은?",
    "why": "불변 단항식은 x,y 지수합이 짝수이다. \\(a=x^2,b=xy,c=y^2\\)로 생성되고 유일한 생성 관계는 \\(ac-b^2\\)이다. b의 지수를 0 또는 1로 줄이면 서로 다른 단항식이 되어 추가 관계가 없다.",
    "choices": [
      "\\(k[a,b,c,z]\\)",
      "\\(k[a,c,z]\\)",
      "\\(k[a,b,c,z]/(ac-b^2)\\)",
      "\\(k[a,b,c,z]/(ab,bc)\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("bh",6,["ca09.bh.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca09.bh.ch03.q01",
  "ca09.bh.ch03.q02",
  "ca09.bh.ch03.q03",
  "ca09.bh.ch03.q04",
  "ca09.bh.ch03.q05",
  "ca09.bh.ch03.q06",
  "ca09.bh.ch03.q07",
  "ca09.bh.ch03.q08",
  "ca09.bh.ch03.q09",
  "ca09.bh.ch06.q01",
  "ca09.bh.ch06.q02",
  "ca09.bh.ch06.q03",
  "ca09.bh.ch06.q04",
  "ca09.bh.ch06.q05",
  "ca09.bh.ch06.q06",
  "ca09.bh.ch06.q07",
  "ca09.bh.ch06.q08",
  "ca09.bh.ch06.q09"
] });
