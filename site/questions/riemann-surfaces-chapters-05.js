// Original bilingual chapter battles for miranda.
'use strict';
MA.challenge.registerTopic("rs05.miranda.ch02",[
  {
    "id": "rs05.miranda.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원점에서 \\(f(z)=z^3(1+z)\\)의 국소 차수는?",
    "why": "첫 비영 항은 \\(z^3\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs05.miranda.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 콤팩트 리만 곡면에서 복소평면으로 가는 정칙 함수는?",
    "why": "절댓값이 최댓값을 가지므로 최대절댓값 원리에 의해 상수이다.",
    "choices": [
      "항상 전사",
      "항상 단사",
      "항상 상수",
      "항상 극점을 가짐"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs05.miranda.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 구면에서 \\(f(z)=1/z^5\\)의 무한대에서의 영점 차수를 구하라. 답은 정수로 입력하라.",
    "why": "좌표 \\(w=1/z\\)에서 함수는 \\(w^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rs05.miranda.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점에서 국소 차수가 각각 2와 4인 정칙 사상 \\(f,g\\)가 원점을 원점으로 보낸다. \\(g\\circ f\\)의 국소 차수는? 답은 정수로 입력하라.",
    "why": "합성의 국소 차수는 두 차수의 곱이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "rs05.miranda.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비상수 정칙 사상의 국소 차수가 1이면 그 점 근방에서 정칙 역함수가 존재한다.",
    "why": "국소 좌표에서 미분이 0이 아니므로 역함수 정리가 적용된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs05.miranda.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "리만 구면의 사상 \\(f(z)=z^2+1/z\\)에서 무한대의 국소 차수와 전체 차수의 순서쌍은?",
    "why": "무한대에서 극점 차수는 2이고 원점에서 1이다. 극점 차수의 합은 3이다.",
    "choices": [
      "\\((1,3)\\)",
      "\\((2,2)\\)",
      "\\((2,3)\\)",
      "\\((3,3)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs05.miranda.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "리만 구면의 사상 \\(f(z)=z+z^{-1}\\)의 분기값, 즉 국소 차수가 \\(1\\)보다 큰 점들의 상은 무엇인가?",
    "why": "\\(\\mathbb C\\setminus\\{0\\}\\)에서 도함수 \\(1-z^{-2}\\)가 \\(0\\)인 점은 \\(z=\\pm1\\)뿐이며, 그 상은 \\(\\pm2\\)이다. \\(0\\)과 \\(\\infty\\)는 단순 극점이므로 분기점이 아니다.",
    "choices": [
      "\\(\\{-2,2\\}\\)",
      "\\(\\{-1,1\\}\\)",
      "\\(\\{-2,2,\\infty\\}\\)",
      "\\(\\{\\infty\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs05.miranda.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점에서 국소 차수가 2인 두 정칙 함수의 합이 비상수일 때 그 합의 원점에서의 국소 차수에 관해 반드시 성립하는 것은?",
    "why": "두 함수의 일차항 계수는 모두 \\(0\\)이다. 이차항은 상쇄될 수 있다. 예를 들어 \\(z^2\\)와 \\(-z^2+z^3\\)의 합의 원점에서의 국소 차수는 \\(3\\)이다.",
    "choices": [
      "국소 차수는 1",
      "국소 차수는 정확히 2",
      "국소 차수는 정확히 4",
      "국소 차수는 적어도 2"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs05.miranda.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "리만 구면의 사상 \\(f(z)=(z^2-1)^3/z^2\\)에서 섬유 \\(f^{-1}(0)\\)에 속하는 점들의 \\(e_p-1\\)의 합을 구하라. \\(e_p\\)는 국소 차수이다. 답은 정수로 입력하라.",
    "why": "영점은 \\(1,-1\\)뿐이며 각각 차수 3이다. 무한대는 극점이다. 따라서 합은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("miranda",2,["rs05.miranda.ch02"]);
MA.challenge.registerTopic("rs05.miranda.ch04",[
  {
    "id": "rs05.miranda.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소평면에서 \\(0\\)부터 \\(1+i\\)까지 \\(dz\\)의 조각별 매끄러운 경로를 따른 적분은?",
    "why": "원시함수는 \\(z\\)이다.",
    "choices": [
      "\\(1+i\\)",
      "\\(1-i\\)",
      "\\(0\\)",
      "\\(2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs05.miranda.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "좌표 변환 \\(w=2z\\)에서 1-형식 \\(z\\,dz\\)의 표현은?",
    "why": "\\(z=w/2\\), \\(dz=dw/2\\)이므로 계수는 \\(w/4\\)이다.",
    "choices": [
      "\\(w\\,dw\\)",
      "\\(2w\\,dw\\)",
      "\\(w\\,dw/4\\)",
      "\\(w\\,dw/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs05.miranda.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\gamma(t)=e^{-3it}\\), \\(0\\le t\\le 2\\pi\\)일 때 \\((2\\pi i)^{-1}\\int_\\gamma dz/z\\)를 구하라. 답은 정수로 입력하라.",
    "why": "원점에 대한 감김수는 -3이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "rs05.miranda.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma\\)가 \\(0\\to 2\\to 2+i\\to 0\\) 순서로 세 선분을 따라가는 경로라 하자. \\(z=x+iy\\)일 때 \\(\\int_\\gamma x\\,dy\\)를 구하라. 답은 정수로 입력하라.",
    "why": "세 선분에서의 적분값은 각각 \\(0\\), \\(2\\), \\(-1\\)이다. 마지막 선분에서는 \\(x=2y\\)이고 \\(y\\)가 \\(1\\)에서 \\(0\\)으로 감소하므로 적분값은 \\(\\int_1^0 2y\\,dy=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "rs05.miranda.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만 곡면의 한 점에서 유리형 \\(1\\)-형식이 단순 극점을 갖더라도, 국소 좌표를 바꾸어 그 점에서 계수를 정칙으로 만들 수 있다.",
    "why": "국소 좌표 변환의 도함수는 그 점에서 정칙이고 \\(0\\)이 아니다. 이 인자를 곱해도 계수의 극점은 사라지지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs05.miranda.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환영역 \\(1<|z|<4\\)에서 \\(\\omega=(z^{-2}+az^{-1})dz\\), \\(a\\in\\mathbb C\\)이다. 전역 정칙 원시함수가 존재할 필요충분조건은?",
    "why": "반지름 2인 양의 방향 원의 주기는 \\(2\\pi ia\\)이다. \\(a=0\\)이면 \\(-1/z\\)가 원시함수이다.",
    "choices": [
      "\\(a=1\\)",
      "\\(a=0\\)",
      "\\(a\\in\\mathbb R\\)",
      "\\(a\\in i\\mathbb R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs05.miranda.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 토러스 \\(X=\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 내려온 형식 \\(dz\\)에 관한 옳은 설명은?",
    "why": "평행이동은 \\(dz\\)를 보존한다. 0에서 1까지의 선분은 몫에서 닫힌 경로이고 적분은 1이므로 전역 원시함수는 없다.",
    "choices": [
      "전역 형식이 아니다",
      "모든 주기가 0이다",
      "정칙이 아니다",
      "정칙이지만 전역 원시함수가 없다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs05.miranda.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 리만 곡면에서 정칙 1-형식의 모든 닫힌 경로 적분이 0이다. 어떤 결론이 반드시 성립하는가?",
    "why": "기준점에서 경로 적분으로 함수를 정의하면 주기 소멸로 잘 정의되며 국소 원시함수와 상수만큼 차이 나므로 정칙이고 미분은 주어진 형식이다.",
    "choices": [
      "곡면은 단일연결이다",
      "전역 정칙 원시함수가 존재한다",
      "형식은 반드시 0이다",
      "곡면은 콤팩트이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs05.miranda.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=z^2(z-1)^3\\)이고 \\(\\gamma\\)는 중심 0, 반지름 2인 양의 방향 원이다. \\((2\\pi i)^{-1}\\int_\\gamma f^*(dw/w)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "경로 근방에서 당김은 \\((2/z+3/(z-1))dz\\)이다. 두 극점이 모두 내부에 있으므로 정규화한 적분은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("miranda",4,["rs05.miranda.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs05.miranda.ch02.q01",
  "rs05.miranda.ch02.q02",
  "rs05.miranda.ch02.q03",
  "rs05.miranda.ch02.q04",
  "rs05.miranda.ch02.q05",
  "rs05.miranda.ch02.q06",
  "rs05.miranda.ch02.q07",
  "rs05.miranda.ch02.q08",
  "rs05.miranda.ch02.q09",
  "rs05.miranda.ch04.q01",
  "rs05.miranda.ch04.q02",
  "rs05.miranda.ch04.q03",
  "rs05.miranda.ch04.q04",
  "rs05.miranda.ch04.q05",
  "rs05.miranda.ch04.q06",
  "rs05.miranda.ch04.q07",
  "rs05.miranda.ch04.q08",
  "rs05.miranda.ch04.q09"
] });
