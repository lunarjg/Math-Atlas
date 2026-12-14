// Original bilingual chapter battles for lang-ca.
'use strict';
MA.challenge.registerTopic("cx28.lang.ch12",[
  {
    "id": "cx28.lang.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^2-1\\)의 닫힌 원판 \\(|z|\\le2\\)에서 최대 절댓값은?",
    "why": "삼각부등식으로 5 이하이고 \\(z=2i\\)에서 등호가 성립한다.",
    "choices": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx28.lang.ch12.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f\\)가 닫힌 단위원판의 근방에서 정칙이고 경계에서 \\(|f|=2\\)이며 영점이 없다. 가능한 함수는?",
    "why": "\\(f\\)와 \\(1/f\\)에 최대절댓값 원리를 적용하면 절댓값이 일정하다.",
    "choices": [
      "\\(2z\\)",
      "\\(2i\\)",
      "\\(2z^2\\)",
      "\\(z+1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx28.lang.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=z^3(z-2)\\)를 원점의 영점을 제거하여 \\(g(z)=f(z)/z^3\\)로 정칙화한다. \\(|g(0)|\\)은? 답은 정수로 입력하라.",
    "why": "연장된 함수는 \\(z-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx28.lang.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(z-1)^2(z+3)\\)의 \\(|z|<2\\) 안 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "1만 원판 내부에 있고 중복도는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx28.lang.ch12.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비상수 정칙함수는 연결된 열린 원판 내부에서 절댓값의 국소 최댓값을 가질 수 없다.",
    "why": "최대절댓값 원리의 직접 적용이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx28.lang.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "함수 \\(f\\)는 \\(|z|\\le4\\)의 근방에서 정칙이고 \\(f(0)=1\\)이다. \\(|z|=4\\) 위에 영점이 없고 그 원에서 \\(|f|\\le8\\)일 때, \\(|z|\\le1\\) 안의 영점 수는 중복도를 포함하여 최대 얼마인가?",
    "why": "Jensen 공식으로 \\(n\\log4\\le\\log8\\), 즉 \\(n\\le1\\)이다. \\(f(z)=1-z\\)는 경계에서 최댓값 \\(5\\)를 가지며 이 상한을 달성한다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx28.lang.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "함수 \\(f\\)는 닫힌 단위원판의 근방에서 정칙이며 경계에서 \\(|f|\\le1\\)이다. \\(f(0)=1/2\\), \\(f(1/2)=4/5\\)라면 \\(f(-1/2)\\)는 얼마인가?",
    "why": "\\(g=(f-1/2)/(1-f/2)\\)라 놓는다. 경계에서 절댓값이 \\(1\\) 이하이며 \\(g(0)=0\\), \\(g(1/2)=1/2\\)이다. \\(g(z)/z\\)의 정칙 연장이 내부에서 경계의 상한에 도달하므로 항등적으로 \\(1\\)이다. 따라서 \\(f=(z+1/2)/(1+z/2)\\)이며 \\(f(-1/2)=0\\)이다.",
    "choices": [
      "\\(1/5\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx28.lang.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)는 닫힌 단위원판 근방에서 정칙이고 경계에서 \\(|f|=1\\)이다. 내부의 유일한 영점은 \\(a=1/3\\)이며 단순하다. \\(|f(0)|\\)은?",
    "why": "\\(B(z)=(z-a)/(1-az)\\)로 나누면 영점 없는 정칙함수이고 경계 절댓값은 1이다. 역수에도 최대절댓값 원리를 적용한다.",
    "choices": [
      "\\(1/3\\)",
      "\\(1/9\\)",
      "\\(2/3\\)",
      "\\(1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx28.lang.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=z^2h(z)\\)이고 \\(h(0)=1\\)이다. \\(h\\)는 닫힌 반지름 6 원판 근방에서 정칙이며 경계 영점이 없다. \\(h\\)의 내부 영점은 절댓값 2인 점들뿐이다. 경계에서 \\(\\log|f|\\)의 평균이 \\(\\log108\\)이면 \\(f\\)의 내부 영점 수를 중복도까지 포함해 구하라. 답은 정수로 입력하라.",
    "why": "정칙화 후 평균은 \\(\\log108-2\\log6=\\log3\\)이다. Jensen 공식으로 \\(h\\)의 영점은 하나이며 원점의 두 영점을 더한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lang-ca",12,["cx28.lang.ch12"]);
MA.challenge.registerTopic("cx28.lang.ch13",[
  {
    "id": "cx28.lang.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(e^{z^2}/(z-1)^3\\)의 유한 평면에서 극점은?",
    "why": "지수함수는 영점이 없으므로 분모의 영점이 상쇄되지 않는다.",
    "choices": [
      "1에서 3차 극점",
      "극점 없음",
      "0에서 2차 극점",
      "1에서 단순극점"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx28.lang.ch13.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sin z/z\\)를 원점에서 정칙 연장한 전해석함수의 원점 값은?",
    "why": "Taylor 전개의 첫 항은 \\(z\\)이다.",
    "choices": [
      "0",
      "1",
      "-1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx28.lang.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(z^2+1)^3e^z\\)의 복소평면 전체 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "두 근 \\(i,-i\\)가 각각 중복도 3이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx28.lang.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=e^{z^4}\\)에 대해 \\(M(r)=\\max_{|z|=r}|f(z)|\\)라 하자. \\(\\log M(2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "실수 양의 반지름에서 \\(\\operatorname{Re}(z^4)=r^4\\)가 최대이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "cx28.lang.ch13.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "영점이 없는 모든 전해석함수는 어떤 전해석함수 \\(g\\)에 대해 \\(e^g\\)로 표현된다.",
    "why": "단일연결 평면에서 \\(f'/f\\)의 원시함수를 취하고 상수를 조정한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx28.lang.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석함수 \\(f\\)가 \\(|f(z)|\\le C(1+|z|^{5/2})\\)를 만족하며 \\(f(0)=f(1)=f(2)=0\\)이다. 무엇이 성립하는가?",
    "why": "Cauchy 추정으로 3차 이상 Taylor 계수가 모두 0이다. 차수 2 이하 다항식의 서로 다른 세 영점은 항등적 소멸을 강제한다.",
    "choices": [
      "\\(f(z)=z(z-1)(z-2)\\)",
      "\\(f(z)=e^z\\)",
      "차수 2인 다항식이다.",
      "\\(f\\equiv0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx28.lang.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리형 함수 \\(f\\)의 유일한 극점은 0의 2차 극점이고 주부분은 \\(3/z^2-1/z\\)이다. 무한대에서 \\(f\\to2\\)이면 무엇인가?",
    "why": "주부분을 빼면 전해석함수이며 무한대에서 2로 수렴한다. Liouville 정리로 상수 2이다.",
    "choices": [
      "\\(3/z^2-1/z\\)",
      "\\(2+3/z^2-1/z\\)",
      "\\(2+3/z^2+1/z\\)",
      "\\(2+3/z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx28.lang.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영점이 없는 전해석함수 \\(f\\)가 유한 위수 \\(\\rho<2\\)를 가지며 \\(f(0)=1\\), \\(f'(0)=0\\)이다. 가능한 함수는?",
    "why": "Hadamard 인수분해로 \\(f=e^{az+b}\\)이다. 두 초기 조건으로 \\(e^b=1\\), \\(a=0\\)이다.",
    "choices": [
      "\\(e^z\\)",
      "\\(e^{z^2}\\)",
      "\\(1\\)",
      "\\(1+z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx28.lang.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소평면의 유리형 함수 \\(f\\)는 \\(1,-1\\)에 단순극점이 있고 그 밖의 극점은 없다. 무한대에서 \\(f(z)-z^2\\to0\\)이며 \\(f(0)=2\\), \\(f'(0)=-4\\)이면 \\(f(2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 주부분과 \\(z^2\\)을 빼면 전해석함수이며 무한대에서 \\(0\\)으로 수렴하므로 항등적으로 \\(0\\)이다. \\(f=z^2+A/(z-1)+B/(z+1)\\)로 쓰면 \\(-A+B=2\\), \\(-A-B=-4\\)여서 \\(A=1,B=3\\)이다. 따라서 \\(f(2)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("lang-ca",13,["cx28.lang.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx28.lang.ch12.q01",
  "cx28.lang.ch12.q02",
  "cx28.lang.ch12.q03",
  "cx28.lang.ch12.q04",
  "cx28.lang.ch12.q05",
  "cx28.lang.ch12.q06",
  "cx28.lang.ch12.q07",
  "cx28.lang.ch12.q08",
  "cx28.lang.ch12.q09",
  "cx28.lang.ch13.q01",
  "cx28.lang.ch13.q02",
  "cx28.lang.ch13.q03",
  "cx28.lang.ch13.q04",
  "cx28.lang.ch13.q05",
  "cx28.lang.ch13.q06",
  "cx28.lang.ch13.q07",
  "cx28.lang.ch13.q08",
  "cx28.lang.ch13.q09"
] });
