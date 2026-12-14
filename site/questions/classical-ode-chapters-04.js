// Original bilingual chapter battles for aar-special.
'use strict';
MA.challenge.registerTopic("od04.andrews.ch02",[
  {
    "id": "od04.andrews.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상승 계승 \\((3)_4\\)의 값은?",
    "why": "\\(3\\cdot4\\cdot5\\cdot6=360\\).",
    "choices": [
      "120",
      "240",
      "360",
      "720"
    ],
    "answerIndex": 2
  },
  {
    "id": "od04.andrews.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\({}_2F_1(2,3;4;z)\\)의 \\(z^2\\) 계수는?",
    "why": "\\((2)_2(3)_2/((4)_2 2!)=72/40=9/5\\).",
    "choices": [
      "\\(9/5\\)",
      "\\(3/2\\)",
      "\\(18/5\\)",
      "\\(6/5\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od04.andrews.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\({}_2F_1(1,1;3;1)\\)의 값은?",
    "why": "Gauss 공식에서 \\(c-a-b=1>0\\)이고 감마함수 비는 \\(2\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "od04.andrews.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\({}_2F_1(-3,2;2;z)\\)의 최고차항 계수를 구하라. 답은 정수로 입력하라.",
    "why": "이 다항식은 \\((1-z)^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "od04.andrews.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y={}_2F_1(2,4;2;z)\\)일 때 \\(y\\prime(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "일차 계수는 \\(ab/c=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "od04.andrews.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\({}_2F_1(2,2;3;z)\\)를 정의하는 멱급수에 \\(z=-1\\)을 직접 대입하면 어떤 결과인가?",
    "why": "계수는 \\(2(n+1)/(n+2)\\)이므로 항의 절댓값이 2로 수렴한다. 교대하더라도 항이 0으로 가지 않는다.",
    "choices": [
      "0",
      "1",
      "2",
      "발산한다"
    ],
    "answerIndex": 3
  },
  {
    "id": "od04.andrews.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z(1-z)y\\prime\\prime+(3-5z)y\\prime-4y=0\\)의 \\(z=1\\)에서 두 지표근의 곱은?",
    "why": "\\(t=1-z\\)로 바꾸면 최저차 계수는 \\(r(r-1)+2r=r(r+1)\\)이다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "od04.andrews.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(y={}_2F_1(-4,3;1;z)\\)에 대해 \\(y\\prime(1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "미분 공식으로 \\(-12{}_2F_1(-3,4;2;1)\\)이고 Chu–Vandermonde 공식에서 \\((-2)_3/(2)_3=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "od04.andrews.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "미분방정식 \\(z(1-z)y^{\\prime\\prime}-3zy^\\prime-2y=0\\)에는 원점에서 정칙이며 \\(y(0)=1\\)인 해가 존재한다.",
    "why": "원점에 대입하면 \\(-2y(0)=0\\)이므로 \\(y(0)=1\\)과 모순된다. 이 예에서 \\(c=0\\)이면 원점에서 값이 1인 정칙 Gauss 급수 해를 잡을 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("aar-special",2,["od04.andrews.ch02"]);
MA.challenge.registerTopic("od04.andrews.ch03",[
  {
    "id": "od04.andrews.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z=1/2\\)에서 위 매개변수의 대칭성으로 \\({}_2F_1(1,2;3;z)\\)와 같음이 보장되는 식은?",
    "why": "계수 공식이 \\(a,b\\)에 대해 대칭이므로 두 매개변수를 맞바꾸어도 함수는 변하지 않는다.",
    "choices": [
      "\\({}_2F_1(3,2;1;z)\\)",
      "\\({}_2F_1(1,3;2;z)\\)",
      "\\({}_2F_1(2,1;3;z)\\)",
      "\\({}_2F_1(2,3;1;z)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od04.andrews.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Euler 변환으로 \\({}_2F_1(2,3;4;z)\\)를 \\((1-z)^p{}_2F_1(2,1;4;z)\\)로 나타낼 때 \\(p\\)는?",
    "why": "\\(p=c-a-b=4-2-3=-1\\).",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 0
  },
  {
    "id": "od04.andrews.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Pfaff 변환에서 \\(z=-2\\)에 대응하는 새 변수 \\(z/(z-1)\\)는?",
    "why": "\\((-2)/(-3)=2/3\\)으로 단위원 내부이다.",
    "choices": [
      "\\(-2/3\\)",
      "\\(2/3\\)",
      "\\(3/2\\)",
      "\\(-3/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "od04.andrews.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\({}_2F_1(-2,5;1;1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Chu–Vandermonde 공식으로 \\((-4)_2/(1)_2=12/2=6\\).",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "od04.andrews.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\({}_2F_1(1/2,1;3/2;z^2)=\\operatorname{arctanh}(z)/z\\)이다. \\(z^2\\) 계수의 역수를 구하라. 답은 정수로 입력하라.",
    "why": "급수의 첫 비상수 계수는 \\((1/2)/(3/2)=1/3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "od04.andrews.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점에서 출발해 음의 실축을 따라 해석적으로 연장한 \\({}_2F_1(2,1;3;-2)\\)의 값은?",
    "why": "Euler 적분으로 이 연장은 \\(2\\int_0^1(1-t)(1+2t)^{-2}\\,dt\\)이다. \\(u=1+2t\\)로 치환하면 \\(\\frac12\\int_1^3(3u^{-2}-u^{-1})\\,du=1-\\frac12\\log3\\)을 얻는다.",
    "choices": [
      "\\(\\frac13\\)",
      "\\(\\frac19\\)",
      "\\(\\frac12\\log3\\)",
      "\\(1-\\frac12\\log3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od04.andrews.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0<z<1\\)에서 \\(f(z)={}_2F_1(3,3;4;z)\\)라 하자. \\(\\lim_{z\\to1^-}(1-z)^2f(z)\\)는?",
    "why": "Euler 변환으로 남는 함수는 \\({}_2F_1(1,1;4;z)\\)이다. Gauss 공식의 수렴 조건은 \\(4-1-1=2>0\\)이고 값은 \\(6/4=3/2\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(3/2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od04.andrews.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([z^4](1-z)^3{}_2F_1(2,5;2;z)\\)를 구하라. 대괄호는 Taylor 계수 추출이다. 답은 정수로 입력하라.",
    "why": "Euler 변환 또는 이항급수로 곱은 \\((1-z)^{-2}\\)이다. 따라서 계수는 \\(4+1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "od04.andrews.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Gauss 합 공식의 조건 \\(\\operatorname{Re}(c-a-b)>0\\)은 모든 종료 초기하급수가 \\(z=1\\)에서 수렴하기 위한 필요조건이다.",
    "why": "반례는 \\(a=-1,b=4,c=1\\)이다. 급수는 \\(1-4z\\)이고 \\(c-a-b=-2\\)인데도 1에서 유한하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("aar-special",3,["od04.andrews.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "od04.andrews.ch02.q01",
  "od04.andrews.ch02.q02",
  "od04.andrews.ch02.q03",
  "od04.andrews.ch02.q04",
  "od04.andrews.ch02.q05",
  "od04.andrews.ch02.q06",
  "od04.andrews.ch02.q07",
  "od04.andrews.ch02.q08",
  "od04.andrews.ch02.q09",
  "od04.andrews.ch03.q01",
  "od04.andrews.ch03.q02",
  "od04.andrews.ch03.q03",
  "od04.andrews.ch03.q04",
  "od04.andrews.ch03.q05",
  "od04.andrews.ch03.q06",
  "od04.andrews.ch03.q07",
  "od04.andrews.ch03.q08",
  "od04.andrews.ch03.q09"
] });
