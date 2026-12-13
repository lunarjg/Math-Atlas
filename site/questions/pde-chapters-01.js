// Original bilingual chapter battles for evans.
'use strict';
MA.challenge.registerTopic("pd01.evans.ch04",[
  {
    "id": "pd01.evans.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수선에서 \\(\\hat f(\\xi)=\\int f(x)e^{-ix\\xi}dx\\)이다. Schwartz 함수 \\(f\\)의 도함수의 변환은?",
    "why": "부분적분에서 경계항이 사라져 \\(i\\xi\\hat f\\)를 얻는다.",
    "choices": [
      "\\(-i\\xi\\hat f\\)",
      "\\(i\\xi\\hat f\\)",
      "\\(\\xi^2\\hat f\\)",
      "\\(\\hat f\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd01.evans.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 \\(-u''+u=\\delta_0\\)의 무한대에서 소멸하는 기본해는?",
    "why": "원점 밖에서 동차방정식을 만족하고 도함수의 점프가 \\(-1\\)이어야 한다. 따라서 계수는 \\(1/2\\)이다.",
    "choices": [
      "\\(e^{-|x|}\\)",
      "\\(-e^{-|x|}/2\\)",
      "\\(e^{-|x|}/2\\)",
      "\\(e^{|x|}/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd01.evans.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선의 유계 열방정식 해 \\(u_t=u_{xx}\\)의 초기값이 \\(3+2\\cos x\\)이다. \\(u(0,\\log 2)\\)를 구하라. 여기서 함수의 인수 순서는 \\((x,t)\\)이다. 답은 정수로 입력하라.",
    "why": "\\(u=3+2e^{-t}\\cos x\\)이며 유계 해의 유일성으로 충분하다. 대입하면 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pd01.evans.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반직선 시간에서 \\(v'+2v=0\\), \\(v(0)=3\\)이다. Laplace 변환 \\(V(s)\\)는?",
    "why": "\\(sV-3+2V=0\\)이므로 \\(V=3/(s+2)\\)이다.",
    "choices": [
      "\\(3/(s+2)\\)",
      "\\(3/(s-2)\\)",
      "\\(1/(s+2)\\)",
      "\\(3s/(s+2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd01.evans.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 \\(f=2\\mathbf{1}_{[0,3]}\\), \\(g=3\\mathbf{1}_{[1,2]}\\)이다. \\((f*g)(3)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(g(3-y)\\ne0\\)인 \\(y\\)의 범위가 \\([1,2]\\)이므로 \\([0,3]\\)과의 교집합에서만 적분한다. 이 구간의 길이는 1이고 적분함수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "pd01.evans.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선에서 \\(-u''=f\\)이고 \\(f\\)는 매끄러운 콤팩트 지지 함수이다. 양쪽 무한대에서 \\(u\\)가 0으로 수렴하는 해의 존재 조건은?",
    "why": "지지 밖에서 해는 아핀이고 소멸 조건 때문에 0이다. 두 번 적분하면 두 모멘트가 0이어야 한다. 역으로 \\(u(x)=-\\int_{-\\infty}^x(x-y)f(y)dy\\)는 두 조건 아래 지지 밖에서 0이다.",
    "choices": [
      "\\(\\int f=0\\)만",
      "\\(\\int xf=0\\)만",
      "조건 없음",
      "\\(\\int f=\\int xf=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd01.evans.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선의 유계 해 \\(u_t-u_{xx}=6e^{-t}\\cos x\\), \\(u(x,0)=0\\)에 대해 \\(e^2u(0,2)\\)를 구하라. 여기서 함수의 인수 순서는 \\((x,t)\\)이다. 답은 정수로 입력하라.",
    "why": "Duhamel 공식에서 각 시간의 열반군 인자는 \\(e^{-(t-s)}\\)이다. 따라서 \\(u=6te^{-t}\\cos x\\)이고 답은 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "pd01.evans.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선에서 열방정식의 유계 해 \\(u\\)의 초기값은 \\(f(x)=(a+bx+cx^2)e^{-x^2}\\)이다. 서로 다른 두 양의 시간에 \\(u(0,t)=0\\)이면 반드시 무엇이 성립하는가?",
    "why": "열핵의 짝대칭으로 \\(b\\)항은 사라진다. 가우스 적분으로 \\(u(0,t)\\)는 양의 인자와 \\(a+c/(2(1+1/(4t)))\\)의 곱이다. 두 시간에서 \\(c\\)의 계수가 서로 다르므로 \\(a=c=0\\)이다.",
    "choices": [
      "\\(a=b=0\\)",
      "\\(a=c=0\\)",
      "\\(b=c=0\\)",
      "\\(a+c=1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd01.evans.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선에서 짝인 국소 적분 가능 함수 \\(G\\)가 분포 의미로 \\(-G''=\\delta_0\\)과 \\(\\int_{-1}^1G(x)\\,dx=0\\)을 만족하면 \\(\\int_{-2}^2G(x)\\,dx=-1\\)이다.",
    "why": "두 기본해의 차이는 아핀 함수이므로 짝인 기본해는 \\(G=-|x|/2+C\\)이다. 첫 적분 조건은 \\(C=1/4\\)이고 두 번째 적분은 \\(-2+4C=-1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("evans",4,["pd01.evans.ch04"]);
MA.challenge.registerTopic("pd01.evans.ch08",[
  {
    "id": "pd01.evans.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,1]\\)에서 양 끝값을 고정하고 \\(J[u]=\\int_0^1(u')^2dx\\)를 최소화한다. \\(u(0)=1,u(1)=4\\)일 때 최소화 함수는?",
    "why": "Euler–Lagrange 방정식은 \\(u''=0\\)이다. 엄격 볼록성과 고정 끝값으로 유일하다.",
    "choices": [
      "\\(1+3x^2\\)",
      "\\(4-3x\\)",
      "\\(1+3x\\)",
      "\\(1+3x^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd01.evans.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H_0^1(0,1)\\)에서 \\(J[u]=\\int_0^1((u')^2-48u)dx\\)를 최소화하는 함수에 대해 \\(u(1/2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(-2u''=48\\)이고 영 경계값으로 \\(u=12x(1-x)\\)이다. 엄격 볼록성으로 유일하며 값은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "pd01.evans.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(J[u]=\\int_0^1((u')^2+u^2)dx\\)에서 \\(u(0)=0\\)만 고정하고 오른쪽 끝값은 자유롭다. 매끄러운 정류점의 자연 경계 조건은?",
    "why": "부분적분의 경계항은 \\(2u'(1)h(1)\\)이고 \\(h(1)\\)은 임의이므로 도함수가 0이다.",
    "choices": [
      "\\(u'(1)=0\\)",
      "\\(u(1)=1\\)",
      "\\(u'(0)=0\\)",
      "\\(u'(1)=1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd01.evans.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(J[u]=\\int_0^1(1+x)(u')^2\\,dx\\)를 \\(u(0)=0,\\ u(1)=1\\) 아래 고려한다. 매끄러운 정류점이 내부에서 만족하는 Euler–Lagrange 방정식은?",
    "why": "적분함수의 \\(u'\\)에 대한 편미분은 \\(2(1+x)u'\\)이고 \\(u\\)에 대한 편미분은 0이다.",
    "choices": [
      "\\(xu''=0\\)",
      "\\(u'=1\\)",
      "\\(xu'=u\\)",
      "\\(((1+x)u')'=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd01.evans.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H^1(0,2)\\)에서 \\(u(0)=0,u(2)=6\\)일 때 \\(\\int_0^2(u')^2dx\\)의 최솟값은? 답은 정수로 입력하라.",
    "why": "Cauchy–Schwarz 부등식으로 적분값은 \\(6^2/2=18\\) 이상이고 \\(u=3x\\)에서 등호이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "pd01.evans.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(\\pi-x)=-u(x)\\)를 만족하는 \\(H_0^1(0,\\pi)\\)의 함수로 제한한다. 모든 허용 함수에 대해 \\(\\int_0^\\pi((u')^2-\\lambda u^2)\\,dx\\ge0\\)가 성립하는 가장 큰 실수 \\(\\lambda\\)는?",
    "why": "반대칭성과 연속인 대표에 의해 \\(u(\\pi/2)=0\\)이다. 길이가 \\(\\pi/2\\)인 두 반구간에 날카로운 Dirichlet Poincaré 부등식을 적용하면 \\(\\lambda=4\\)가 가능하고, 허용 함수 \\(u(x)=\\sin 2x\\)가 등호를 이루므로 더 큰 값은 불가능하다.",
    "choices": [
      "1",
      "2",
      "4",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd01.evans.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H_0^1(0,1)\\)에서 \\(\\int_0^1u\\,dx=2\\)라는 제약 아래 \\(\\int_0^1(u')^2dx\\)의 최솟값을 구하라. 답은 정수로 입력하라.",
    "why": "승수 방정식으로 \\(u''\\)는 상수이다. 영 경계값과 제약으로 \\(u=12x(1-x)\\)이다. 허용 변분과의 교차항은 0이고 제곱항은 비음수이므로 유일한 최소이며 에너지는 \\(144/3=48\\)이다.",
    "written": {
      "type": "integer",
      "expected": "48"
    }
  },
  {
    "id": "pd01.evans.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H_0^1(0,\\pi)\\)에서 \\(J[u]=\\int_0^\\pi((u')^2-u^2)dx\\)의 최소화 함수 전체는?",
    "why": "최적 Poincaré 부등식으로 \\(J\\ge0\\)이고 등호는 첫 Dirichlet 고유공간에서만 성립한다.",
    "choices": [
      "영함수만",
      "모든 상수 함수",
      "\\(u=A\\sin x\\), \\(A\\in\\mathbb R\\)",
      "\\(u=A\\sin 2x\\), \\(A\\in\\mathbb R\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd01.evans.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H_0^1(0,\\pi)\\)에서 함수범함수 \\(J[u]=\\int_0^\\pi((u')^2-2u^2)\\,dx\\)의 정류점 \\(u=0\\)은 국소 최댓값도 국소 최솟값도 아니다.",
    "why": "\\(J[\\varepsilon\\sin x]=-\\varepsilon^2\\pi/2<0\\)이고 \\(J[\\varepsilon\\sin 3x]=7\\varepsilon^2\\pi/2>0\\)이다. 두 함수 모두 \\(\\varepsilon\\to0\\)일 때 \\(H^1\\)에서 0으로 수렴한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("evans",8,["pd01.evans.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pd01.evans.ch04.q01",
  "pd01.evans.ch04.q02",
  "pd01.evans.ch04.q03",
  "pd01.evans.ch04.q04",
  "pd01.evans.ch04.q05",
  "pd01.evans.ch04.q06",
  "pd01.evans.ch04.q07",
  "pd01.evans.ch04.q08",
  "pd01.evans.ch04.q09",
  "pd01.evans.ch08.q01",
  "pd01.evans.ch08.q02",
  "pd01.evans.ch08.q03",
  "pd01.evans.ch08.q04",
  "pd01.evans.ch08.q05",
  "pd01.evans.ch08.q06",
  "pd01.evans.ch08.q07",
  "pd01.evans.ch08.q08",
  "pd01.evans.ch08.q09"
] });
