// Original bilingual chapter battles for gunning.
'use strict';
MA.challenge.registerTopic("sc04.gunning.ch05",[
  {
    "id": "sc04.gunning.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C^3\\)에서 \\(z-x^2=0\\), \\(xy-z^2=0\\)으로 정의한 해석공간의 원점에서 자리스키 접공간의 복소 차원은?",
    "why": "두 생성원의 일차항은 각각 \\(z\\), \\(0\\)이므로 접공간은 평면 \\(v_z=0\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc04.gunning.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb C\\{t\\}/(t^4)\\)에서 영이 아닌 원소는?",
    "why": "차수 4 이상인 항만 사라진다.",
    "choices": [
      "\\(t^4\\)",
      "\\(t^3\\)",
      "\\(t^5\\)",
      "\\(t^6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc04.gunning.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb C\\{x,y\\}/(x+y^2+y^3)\\)라 하자. 다음 중 해석적 국소환의 동형사상은?",
    "why": "\\(x=-y^2-y^3\\)을 대입하면 \\(A\\to\\mathbb C\\{y\\}\\)가 정의되고 이는 \\(y\\)를 \\(A\\)에서의 상으로 보내는 사상의 역이다. \\(x\\)의 상으로 이루어진 급수에는 \\(y\\)에 관한 일차항이 없으므로 \\(x\\)를 쓰는 사상은 전사가 아니다.",
    "choices": [
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[x]\\)",
      "\\(\\mathbb C\\to A,\\ c\\mapsto[c]\\)",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[y^2]\\)",
      "\\(\\mathbb C\\{t\\}\\to A,\\ t\\mapsto[y]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc04.gunning.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C\\{x,y\\}/(x^2,y^3)\\)의 복소 벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "기저는 \\(x^iy^j\\), \\(0\\le i<2,0\\le j<3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "sc04.gunning.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z^3-w^2=0\\)의 원점에서 중복도는? 답은 정수로 입력하라.",
    "why": "초곡면 중복도는 정의식의 최저 비영 차수인 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sc04.gunning.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)를 \\(y^3-x^2y+x^4=0\\)으로 정의한 평면 해석적 싹이라 하자. 원점에서의 접원뿔은 스킴 구조까지 포함하여 무엇인가?",
    "why": "초곡면의 해석적 싹에서 접원뿔은 정의식의 영이 아닌 최저차 동차 부분으로 정의된다. 여기서는 \\(y^3-x^2y=y(y-x)(y+x)\\)이므로 서로 다른 세 일차식의 곱이다.",
    "choices": [
      "서로 다른 세 축소 직선",
      "중복도 \\(3\\)인 직선 하나",
      "직선 두 개이며 하나의 중복도가 \\(2\\)",
      "평면 전체"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc04.gunning.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb C\\{x,y\\}/(xy)\\)를 두 축의 함수쌍으로 나타낼 때 상은?",
    "why": "두 제한의 상수항은 같아야 하고, 그런 쌍은 \\(f(x)+g(y)-f(0)\\)로 연장된다.",
    "choices": [
      "\\(f=g\\)",
      "\\(f(0)=g(0)=0\\)",
      "\\(f(0)=g(0)\\)",
      "\\(f\\equiv0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc04.gunning.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\((0,0)\\)에서 \\(w^6=z^9\\)로 정의되는 해석적 싹은 기약 가지를 몇 개 갖는가? 답은 정수로 입력하라.",
    "why": "\\(w^6-z^9=\\prod_{\\xi^3=1}(w^2-\\xi z^3)\\)으로 인수분해된다. 각 인수는 해석적으로 기약이다. \\(\\xi z^3\\)의 정칙 제곱근이 있다면 영점 차수가 \\(3/2\\)여야 하므로 불가능하다. 그런데 Weierstrass 준비정리에 의해 이 일계수 이차식이 가약이면 그런 정칙근이 존재해야 한다. 서로 다른 세 인수가 세 개의 기약 가지를 이룬다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sc04.gunning.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C\\{x,y\\}/(xy)\\)와 \\(\\mathbb C\\{x,y\\}/(y^2-x^3)\\)는 차원과 접공간 차원이 같으므로 동형이다.",
    "why": "둘 다 차원 1, 접공간 차원 2이지만 전자는 영인수가 있고 후자는 정역이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gunning",5,["sc04.gunning.ch05"]);
MA.challenge.registerTopic("sc04.gunning.ch06",[
  {
    "id": "sc04.gunning.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^1\\)에서 \\(H^0(\\mathcal O(3))\\)의 차원은?",
    "why": "두 변수의 3차 동차 단항식이 네 개이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc04.gunning.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^2\\) 위의 구조층에 대해 \\(H^1(\\mathbb C^2,\\mathcal O)\\)는?",
    "why": "\\(\\mathbb C^2\\)는 Stein 공간이므로 Cartan 정리 B를 적용한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc04.gunning.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순서가 주어진 두 열린집합 \\(U_1,U_2\\)의 덮개에서, 첫 지표를 생략한 항의 부호가 양인 표준 교대 Čech 미분을 사용한다. 가법 1-코체인 \\(h\\)가 코경계일 필요충분조건은?",
    "why": "Čech 미분은 교집합에서 두 제한의 차이다.",
    "choices": [
      "\\(h=0\\)",
      "국소 단면 \\(s_1,s_2\\)가 존재하여 \\(h=s_2|_{U_1\\cap U_2}-s_1|_{U_1\\cap U_2}\\)이다.",
      "\\(h\\ne0\\)",
      "\\(h=1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc04.gunning.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^1\\)에서 \\(\\chi(\\mathcal O(-4))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Riemann–Roch에 의해 \\(\\chi=1-4=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "sc04.gunning.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 리만 곡면의 종수가 3일 때 \\(\\dim H^1(X,\\mathcal O_X)\\)는? 답은 정수로 입력하라.",
    "why": "Serre 쌍대성으로 정칙 1-형식 공간의 차원인 종수와 같다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sc04.gunning.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^1\\)에서 서로 다른 두 점의 축소 부분공간을 \\(D\\)라 하자. 제한사상 \\(H^0(\\mathcal O)\\to H^0(\\mathcal O_D)\\)의 여핵은?",
    "why": "전역 정칙함수는 상수이므로 상은 대각선이다. 여핵은 1차원이며 \\(H^1(\\mathcal I_D)\\)와 동형이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb C^3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc04.gunning.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^1\\)의 표준 두 아핀 덮개에서 \\(\\mathcal O(-3)\\)의 코경계가 \\(f(z)+z^{-3}g(1/z)\\) 꼴이 되도록 전이 규약을 잡는다. 여기서 \\(f,g\\)는 전해석함수이다. 어느 Laurent 단항식이 비영 코호몰로지류인가?",
    "why": "첫 항은 비음 지수, 둘째 항은 -3 이하 지수를 제거한다. -1과 -2만 남는다.",
    "choices": [
      "\\(z^2\\)",
      "\\(z^{-4}\\)",
      "\\(z^{-2}\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc04.gunning.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)가 종수 2인 콤팩트 연결 리만 곡면이고 \\(D\\)가 차수 5인 유효 약수일 때 \\(h^0(X,\\mathcal O(D))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\deg(K-D)=-3\\)이므로 Serre 쌍대성으로 \\(h^1=0\\). Riemann–Roch로 \\(h^0=5+1-2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sc04.gunning.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 리만 곡면 \\(X\\) 위의 연접 해석층의 짧은 완전열 \\(0\\to\\mathcal S\\to\\mathcal F\\to\\mathcal G\\to0\\)에서 \\(\\mathcal S\\)의 지지가 유한개의 점으로 이루어져 있다. 이때 사상 \\(H^1(X,\\mathcal F)\\to H^1(X,\\mathcal G)\\)가 단사가 아닐 수도 있다.",
    "why": "지지가 유한한 연접층은 마천루층의 유한 직접합이며 양의 차수에서 코호몰로지가 사라진다. \\(H^1(X,\\mathcal S)=H^2(X,\\mathcal S)=0\\)이므로 긴 완전열에서 주어진 사상은 동형이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gunning",6,["sc04.gunning.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sc04.gunning.ch05.q01",
  "sc04.gunning.ch05.q02",
  "sc04.gunning.ch05.q03",
  "sc04.gunning.ch05.q04",
  "sc04.gunning.ch05.q05",
  "sc04.gunning.ch05.q06",
  "sc04.gunning.ch05.q07",
  "sc04.gunning.ch05.q08",
  "sc04.gunning.ch05.q09",
  "sc04.gunning.ch06.q01",
  "sc04.gunning.ch06.q02",
  "sc04.gunning.ch06.q03",
  "sc04.gunning.ch06.q04",
  "sc04.gunning.ch06.q05",
  "sc04.gunning.ch06.q06",
  "sc04.gunning.ch06.q07",
  "sc04.gunning.ch06.q08",
  "sc04.gunning.ch06.q09"
] });
