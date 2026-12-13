// Original bilingual chapter battles for stein-c.
'use strict';
MA.challenge.registerTopic("c08.stein.ch04",[
  {
    "id": "c08.stein.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi i x\\xi}dx\\)이고 \\(f\\)는 Schwartz 함수이다. \\(f(x-3)\\)의 변환은?",
    "why": "\\(u=x-3\\)으로 치환하면 위상 인자 \\(e^{-6\\pi i\\xi}\\)가 나온다.",
    "choices": [
      "\\(e^{6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "c08.stein.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\xi>0\\)일 때 \\(e^{-2\\pi i z\\xi}\\)가 지수적으로 감쇠하는 방향은?",
    "why": "절댓값은 \\(e^{2\\pi\\xi\\operatorname{Im}z}\\)이다.",
    "choices": [
      "실수축 양의 방향",
      "허수축 양의 방향",
      "허수축 음의 방향",
      "실수축 음의 방향"
    ],
    "answerIndex": 2
  },
  {
    "id": "c08.stein.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(x)=e^{-\\pi x^2}\\)이고 \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-2\\pi i x\\xi}dx\\)이다. \\(\\widehat f(0)\\)을 구하시오. 정수로 답하시오.",
    "why": "가우스 적분을 제곱하고 극좌표로 계산하면 \\(\\int_{\\mathbb R}e^{-\\pi x^2}dx=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "c08.stein.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(g(z)=1/(z^2+4)\\)의 실수축 적분 경로를 위로 평행 이동할 때 처음 만나는 극점은?",
    "why": "분모의 근은 \\(\\pm2i\\)이며 위쪽 근은 \\(2i\\)이다.",
    "choices": [
      "\\(2i\\)",
      "\\(-2i\\)",
      "\\(2\\)",
      "\\(4i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "c08.stein.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 전해석함수에 대해, 높이를 고정하고 직사각형의 수직변을 실수축 양쪽 무한대로 보낼 때 각 수직변 위의 적분은 0으로 수렴한다.",
    "why": "상수 함수 \\(1\\)을 적분하면 높이 \\(h>0\\)인 두 수직변 위의 적분은 각각 \\(ih\\)와 \\(-ih\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "c08.stein.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 닫힌 띠 \\(0\\le\\operatorname{Im}z\\le a\\)의 근방에서 정칙이고 그 띠에서 \\(|f(x+iy)|\\le C/(1+x^2)\\)이다. \\(a>0\\)이다. \\(\\widehat f(\\xi)=\\int_{\\mathbb R} f(x)e^{-2\\pi i x\\xi}dx\\)에 대해 옳은 상계는?",
    "why": "\\(a>0\\)에서 위쪽 경로로 이동하면 수직변은 균일 감쇠로 사라지고 \\(\\xi<0\\)에서 \\(|\\widehat f(\\xi)|\\le C\\pi e^{2\\pi a\\xi}\\)이다.",
    "choices": [
      "\\(C\\pi e^{-2\\pi a\\xi}\\), 모든 \\(\\xi>0\\)",
      "\\(0\\), 모든 \\(\\xi<0\\)",
      "\\(C\\pi e^{-\\xi^2}\\), 모든 \\(\\xi\\)",
      "\\(C\\pi e^{2\\pi a\\xi}\\), 모든 \\(\\xi<0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "c08.stein.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "푸리에 변환을 \\(\\widehat h(\\xi)=\\int_{\\mathbb R}h(x)e^{-2\\pi i x\\xi}\\,dx\\)로 정의한다. Schwartz 함수 \\(f\\)가 \\(\\widehat f(0)=2\\), \\(\\widehat f(1)=3\\), \\(\\widehat f(-1)=1\\)을 만족한다. \\(g(x)=(1+2\\cos(2\\pi x))f(x)\\)라 할 때 \\(\\widehat{f*g}(0)\\)을 정수로 입력하라.",
    "why": "코사인을 두 복소지수로 쓰면 \\(\\widehat g(0)=\\widehat f(0)+\\widehat f(-1)+\\widehat f(1)=6\\)이다. 합성곱 정리에 따라 \\(\\widehat{f*g}(0)=2\\cdot6=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "c08.stein.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(\\xi)=\\int_{\\mathbb R}e^{-x^2}e^{-i x\\xi}dx\\)이다. 복소 경로 이동으로 얻는 식은?",
    "why": "완전제곱으로 \\(-x^2-i x\\xi=-(x+i\\xi/2)^2-\\xi^2/4\\)이다. 고정 높이에서 가우스 감쇠로 수직변이 사라진다.",
    "choices": [
      "\\(\\sqrt\\pi e^{-\\xi^2}\\)",
      "\\(\\sqrt\\pi e^{\\xi^2/4}\\)",
      "\\(\\sqrt\\pi e^{-\\xi^2/4}\\)",
      "\\(\\pi e^{-\\xi^2/2}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c08.stein.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(g(z)=1/((z-i)(z-3i))\\)이고 \\(J_h=\\int_{\\mathbb R}g(x+ih)dx\\)이다. \\((J_0-J_2)/\\pi\\)를 구하시오. 정수로 답하시오.",
    "why": "높이 2까지의 양의 방향 직사각형은 \\(i\\)만 포함한다. 수직변은 \\(O(R^{-2})\\)이고 잔여는 \\(1/(-2i)=i/2\\)이므로 차는 \\(-\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("stein-c",4,["c08.stein.ch04"]);
MA.challenge.registerTopic("c08.stein.ch06",[
  {
    "id": "c08.stein.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Gamma(1/2)=\\sqrt\\pi\\)일 때 \\(\\Gamma(5/2)\\)는?",
    "why": "함수방정식 \\(\\Gamma(s+1)=s\\Gamma(s)\\)을 두 번 적용한다.",
    "choices": [
      "\\(\\sqrt\\pi/4\\)",
      "\\(3\\sqrt\\pi/4\\)",
      "\\(3\\sqrt\\pi/2\\)",
      "\\(5\\sqrt\\pi/4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "c08.stein.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "급수 \\(\\sum_{n=1}^\\infty n^{-s}\\)의 절대수렴 영역은?",
    "why": "\\(|n^{-s}|=n^{-\\operatorname{Re}s}\\)이므로 p급수 판정법을 적용한다.",
    "choices": [
      "\\(\\operatorname{Re}s>1\\)",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge1\\)",
      "\\(|s|>1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "c08.stein.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 \\(s>1\\)에 대해 \\(A(s)=\\sum_{n\\ge1}(-1)^{n-1}/n^s\\)라 하자. \\(A(2)/\\zeta(2)\\)가 \\(1/m\\)일 때 \\(m\\)을 정수로 입력하라.",
    "why": "양의 급수 \\(\\zeta(2)\\)에서 짝수 항의 부호만 바꾸려면 짝수 항의 합 \\(\\zeta(2)/4\\)를 두 번 뺀다. 따라서 비는 \\(1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "c08.stein.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "감마 함수의 유리형 해석적 연속에서 \\(s=-2\\)의 특이점 종류는?",
    "why": "\\(\\Gamma(s)=\\Gamma(s+3)/(s(s+1)(s+2))\\)에서 분자는 해당 점에서 1이고 분모는 단순 영점이다.",
    "choices": [
      "제거 가능",
      "이중극",
      "단순극",
      "본질적 특이점"
    ],
    "answerIndex": 2
  },
  {
    "id": "c08.stein.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 실수 \\(s>1\\)에서 \\(\\zeta(s)>1\\)이다.",
    "why": "첫 항이 1이고 나머지 항은 양수이며 급수는 수렴한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "c08.stein.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Re}s>1\\)에서 Euler 곱이 0이 아님을 보이는 충분한 논증은?",
    "why": "\\(\\sum_p\\sum_{k\\ge1}|p^{-ks}|/k\\)는 \\(\\sum_p p^{-\\operatorname{Re}s}/(1-2^{-\\operatorname{Re}s})\\)로 지배된다. 따라서 곱은 유한한 복소수의 지수이다.",
    "choices": [
      "각 인자가 0이 아니다.",
      "소수가 무한히 많다.",
      "각 인자의 절댓값이 1보다 크다.",
      "로그 급수가 절대수렴하고 곱은 그 합의 지수이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "c08.stein.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H(s)=s(s+1)\\Gamma(s)\\)를 \\(s=-3\\) 근방에서 유리형으로 본다. \\(6\\operatorname{Res}_{s=-3}H(s)\\)를 구하시오. 정수로 답하시오.",
    "why": "\\(H(s)=\\Gamma(s+4)/((s+2)(s+3))\\)이므로 잔여는 \\(-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "c08.stein.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Re}s>1\\)에서 \\(D(s)=\\sum_{n\\ge1,\\,\\gcd(n,6)=1}n^{-s}\\)이다. 올바른 식은?",
    "why": "절대수렴으로 Euler 곱에서 소수 2와 3의 인자를 제거할 수 있다.",
    "choices": [
      "\\(\\zeta(s)(1-6^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s})(1-3^{-s})\\)",
      "\\(\\zeta(s)/(1-6^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s}-3^{-s})\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "c08.stein.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(s>1\\)에서 \\(\\zeta(s)=\\sum_{n\\ge1}n^{-s}\\)이다. \\(\\lim_{s\\to1^+}(s-1)(\\zeta(s)-2\\zeta(2s))\\)의 값을 정수로 입력하라.",
    "why": "적분 비교로 \\(1/(s-1)\\le\\zeta(s)\\le1+1/(s-1)\\)이고 \\(\\zeta(2s)\\le\\zeta(2)\\)이다. 첫 항은 1, 두 번째 항은 0으로 수렴한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("stein-c",6,["c08.stein.ch06"]);
