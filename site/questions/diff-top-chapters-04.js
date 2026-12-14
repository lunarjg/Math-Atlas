// Original bilingual chapter battles for milnor-tdv.
'use strict';
MA.challenge.registerTopic("dt04.milnor.ch04",[
  {
    "id": "dt04.milnor.ch04.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원에서 \\(f(z)=z^6\\)의 모듈로 2 차수는?",
    "why": "모든 값은 정칙값이며 원상이 6개이므로 짝수이다.",
    "choices": [
      "0",
      "1",
      "3",
      "6"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt04.milnor.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^2\\)에서 높이 함수 \\(h(x,y,z)=z\\)를 생각하자. 두 극점 중 임계점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "두 극점에서 접평면은 수평이므로 미분이 영이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dt04.milnor.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상수 사상 \\(S^1\\to S^1\\)의 상에 속하지 않는 값은 어떤 종류의 값인가?",
    "why": "빈 섬유에서는 정칙값 조건이 공허하게 성립한다.",
    "choices": [
      "임계값",
      "정칙값",
      "정칙값도 임계값도 아님",
      "정칙값이면서 임계값"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt04.milnor.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:S^1\\to S^1\\), \\(f(e^{it})=e^{i3t}\\)에서 \\(-1\\)의 원상 개수는? 답은 정수로 입력하라.",
    "why": "\\(3t\\equiv\\pi\\pmod{2\\pi}\\)는 한 주기에서 세 해를 갖는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dt04.milnor.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 다양체 \\(S^2\\)의 자기 사상이 항등사상과 매끄럽게 호모토픽이면 전사이다.",
    "why": "모듈로 2 차수가 1이며 빠진 값이 있으면 차수가 0이 된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt04.milnor.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 다양체 사이의 같은 차원 매끄러운 사상 \\(f:M\\to N\\), \\(g:N\\to P\\)가 있다. \\(p\\)는 \\(g\\)의 정칙값이며 그 세 역상은 모두 \\(f\\)의 정칙값이다. 그중 한 섬유가 다섯 점이고 다른 두 섬유는 각각 적어도 두 점이다. 합성 섬유의 홀짝성으로 허용되는 최소 크기는?",
    "why": "다섯 점인 섬유로부터 \\(f\\)의 모듈로 \\(2\\) 차수는 \\(1\\)로 정해진다. 다른 두 섬유도 홀수여야 하므로 각각 최소 \\(3\\)점이고 전체는 \\(5+3+3=11\\)이다.",
    "choices": [
      "\\(9\\)",
      "\\(10\\)",
      "\\(11\\)",
      "\\(13\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt04.milnor.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:[0,1]\\to\\mathbb R\\), \\(f(t)=t\\)에서 정칙값 \\(1/2\\)와 \\(2\\)의 섬유 홀짝성이 다른 이유는?",
    "why": "정의역에 경계가 있어 경계의 상을 지나는 동안 원상 하나가 사라질 수 있다.",
    "choices": [
      "공역이 비연결이다",
      "미분이 영이다",
      "정의역이 비콤팩트이다",
      "정의역에 경계가 있다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt04.milnor.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:S^1\\to S^1\\)를 \\((\\cos 4t,\\sin 5t)\\)를 정규화한 단위벡터로 정의한다. 정칙값 \\((1,0)\\)의 역상 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "두 성분은 동시에 0이 될 수 없다. \\(\\sin 5t=0\\)이면 \\(t=j\\pi/5\\)이고, \\(\\cos(4j\\pi/5)>0\\)인 \\(j\\)는 \\(5\\)를 법으로 \\(0,2,3\\)이다. 한 주기에 각 잉여류가 두 번 나타나고, 그 점에서 둘째 성분의 미분이 0이 아니므로 \\(6\\)개의 정칙 역상점이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt04.milnor.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\to\\mathbb{RP}^2\\)의 표준 이중 덮개에 대해 옳은 것은?",
    "why": "모든 섬유가 두 점이므로 모듈로 2 차수는 0이지만 전사이다.",
    "choices": [
      "차수 1이며 전사",
      "차수 0이며 전사",
      "차수 0이며 비전사",
      "비지향 공역이라 차수 정의 불가"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("milnor-tdv",4,["dt04.milnor.ch04"]);
MA.challenge.registerTopic("dt04.milnor.ch05",[
  {
    "id": "dt04.milnor.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향의 \\(\\mathbb R^2\\)에서 선형사상 \\((x,y)\\mapsto(y,x+y)\\)의 국소 부호는?",
    "why": "행렬식이 -1이므로 지향을 뒤집는다.",
    "choices": [
      "+1",
      "-1",
      "0",
      "+2"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt04.milnor.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향 단위원의 사상 \\(z\\mapsto\\bar z^4\\)의 정수 차수는?",
    "why": "각 정칙 섬유의 네 점에서 국소 부호가 모두 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "dt04.milnor.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "지향된 원판의 경계 지향을 바깥 법선 우선 규약으로 정한다. 표준 평면 지향에서 경계의 진행 방향은?",
    "why": "바깥 법선 다음에 반시계 접벡터를 놓으면 양의 기저가 된다.",
    "choices": [
      "반시계",
      "시계",
      "두 방향 모두",
      "경계는 지향 불가"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt04.milnor.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙값의 원상 중 양의 국소 부호가 8개, 음의 국소 부호가 3개이면 정수 차수는?",
    "why": "부호 합은 8-3=5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dt04.milnor.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 지향 가능 다양체에서 한 점의 지향을 지정하면 전체 지향이 유일하게 결정된다.",
    "why": "두 지향의 상대 부호는 국소 상수이고 연결성에 의해 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt04.milnor.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 경계 지향을 가진 \\(S^2\\)의 반대점 사상 \\(A(x)=-x\\)의 정수 차수와 모듈로 2 차수의 순서쌍은?",
    "why": "주변 공간 \\(\\mathbb R^3\\)에서 행렬식은 -1이고 바깥 법선은 바깥 법선으로 간다. 따라서 접공간 지향 부호는 -1이며 이를 2로 줄이면 1이다.",
    "choices": [
      "(1, 1)",
      "(-1, 0)",
      "(-1, 1)",
      "(0, 1)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt04.milnor.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 지향 다양체 사이의 같은 차원 사상에서 정칙값 섬유의 점이 6개이고 정수 차수가 -2이다. 정의역의 지향만 뒤집으면 양의 국소 부호를 갖는 점은 몇 개인가?",
    "why": "원래 양의 점과 음의 점은 각각 2개와 4개이다. 정의역 지향을 뒤집으면 부호가 모두 바뀐다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt04.milnor.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 지향을 준 \\(T^2=\\mathbb R^2/\\mathbb Z^2\\)에서 \\(f,g\\)가 각각 정수 행렬 \\(A=\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}\\), \\(B=\\begin{pmatrix}1&2\\\\1&-1\\end{pmatrix}\\)로 유도된 사상이라 하자. \\(g\\circ f\\)의 정수 차수를 구하라.",
    "why": "가역 정수 행렬이 유도한 사상은 격자의 지수인 행렬식 절댓값만큼 역상점을 가지며 모든 국소 부호가 행렬식 부호이다. 따라서 합성의 차수는 \\(\\det B\\det A=(-3)\\cdot7=-21\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-21"
    }
  },
  {
    "id": "dt04.milnor.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 지향 가능 닫힌 다양체 \\(M\\)의 자기 미분동형사상 \\(f\\)가 한 점에서 지향을 뒤집는다. 정의역과 공역에 같은 지향을 사용하다가 양쪽 지향을 동시에 뒤집으면 차수는?",
    "why": "연결성에 의해 국소 부호는 항상 -1이다. 양쪽 지향을 동시에 뒤집으면 상대 부호는 변하지 않는다.",
    "choices": [
      "1",
      "-1",
      "0",
      "지향 선택에 따라 다름"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("milnor-tdv",5,["dt04.milnor.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt04.milnor.ch04.q01",
  "dt04.milnor.ch04.q02",
  "dt04.milnor.ch04.q03",
  "dt04.milnor.ch04.q04",
  "dt04.milnor.ch04.q05",
  "dt04.milnor.ch04.q06",
  "dt04.milnor.ch04.q07",
  "dt04.milnor.ch04.q08",
  "dt04.milnor.ch04.q09",
  "dt04.milnor.ch05.q01",
  "dt04.milnor.ch05.q02",
  "dt04.milnor.ch05.q03",
  "dt04.milnor.ch05.q04",
  "dt04.milnor.ch05.q05",
  "dt04.milnor.ch05.q06",
  "dt04.milnor.ch05.q07",
  "dt04.milnor.ch05.q08",
  "dt04.milnor.ch05.q09"
] });
