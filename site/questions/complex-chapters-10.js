// Original bilingual chapter battles for stein-c.
'use strict';
MA.challenge.registerTopic("c10.stein.ch05",[
  {
    "id": "c10.stein.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z-2\\)에 대해 원점 중심의 반지름 3인 원 위의 \\(\\log|f|\\) 평균은?",
    "why": "Jensen 공식으로 \\(\\log 2+\\log(3/2)=\\log 3\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\log 2\\)",
      "\\(\\log 3\\)",
      "\\(\\log 6\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c10.stein.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\exp(z^3-z)\\)의 증가 차수는?",
    "why": "최대절댓값의 로그는 \\(r^3-r\\) 이상, \\(r^3+r\\) 이하이므로 차수는 3이다.",
    "choices": [
      "2",
      "3",
      "4",
      "무한대"
    ],
    "answerIndex": 1
  },
  {
    "id": "c10.stein.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영점이 양의 정수 전체이고 모두 단순할 때, 표준 정준인자 \\(E_p\\)를 사용한 정준곱의 최소 종수 \\(p\\)는?",
    "why": "조화급수는 발산하지만 \\(\\sum n^{-2}\\)는 수렴한다. 종수 0의 곱은 음의 실수점에서 발산한다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "c10.stein.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\sin(\\pi z)\\)의 열린 원판 \\(|z|<7/2\\) 안의 영점 수를 중복도 포함하여 구하라. 정수로 답하라.",
    "why": "영점은 정수이며 모두 단순하다. -3부터 3까지 총 7개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "c10.stein.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "영점이 없는 비상수 전해석함수가 존재한다.",
    "why": "\\(e^z\\)가 그러한 예이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "c10.stein.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "증가 차수가 1 미만인 전해석함수 \\(f\\)가 영점 없이 \\(f(0)=2\\)를 만족한다. 가능한 함수는?",
    "why": "Hadamard 분해에서 영점 곱은 없고 지수의 다항식 차수는 1 미만이므로 상수이다.",
    "choices": [
      "\\(2e^z\\)",
      "\\(2+z\\)",
      "\\(2e^{z^2}\\)",
      "\\(2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "c10.stein.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석함수 \\(f\\)가 \\(f(0)=1\\)과 \\(M(R)=\\max_{|z|=R}|f(z)|\\le e^{R^2}\\)을 모든 \\(R>0\\)에서 만족한다. \\(r>0\\)에 대해 \\(n(r)\\)이 \\(|z|\\le r\\)의 영점 개수를 중복도까지 센 값일 때, 반지름 \\(2r\\)에 Jensen 공식을 적용해 얻는 상계는?",
    "why": "반지름 \\(2r\\)에서 각 내부 영점은 적어도 \\(\\log 2\\)를 기여한다. 따라서 \\(n(r)\\log 2\\le 4r^2\\)이다. 경계 영점이 있으면 반지름을 위에서 접근시켜 같은 부등식을 얻는다.",
    "choices": [
      "\\(r^2/\\log 2\\)",
      "\\(2r^2/\\log 2\\)",
      "\\(4r^2/\\log 2\\)",
      "\\(4r^2\\log 2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c10.stein.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석함수 \\(f\\)가 \\(f(0)=1\\)을 만족하고 닫힌 원판 \\(|z|\\le 4\\) 안의 영점은 절댓값 1인 단순 영점 두 개와 절댓값 2인 영점 하나뿐이다. 원 위의 \\(\\log|f|\\) 평균이 \\(\\log 128\\)이면 절댓값 2인 영점의 중복도는? 정수로 답하라.",
    "why": "Jensen 공식에서 두 단순 영점은 \\(2\\log 4\\)를, 나머지 영점은 \\(m\\log 2\\)를 기여한다. 따라서 \\(4+m=7\\)이고 \\(m=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "c10.stein.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수가 2 미만인 전해석함수 \\(f\\)의 유일한 영점은 1이며 중복도 4이다. \\(f(0)=1\\), \\(f'(0)=0\\)일 때 \\(f''(0)\\)을 구하라. 정수로 답하라.",
    "why": "Hadamard 분해로 \\(f(z)=(1-z)^4e^{az}\\)이다. 로그미분에서 \\(a=4\\)이고 \\((f'/f)'(0)=-4\\)이다. 따라서 \\(f''(0)=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  }
]);
MA.challenge.assignTopics("stein-c",5,["c10.stein.ch05"]);
MA.challenge.registerTopic("c10.stein.ch07",[
  {
    "id": "c10.stein.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\zeta\\)가 \\(s=1\\)에서 단순극을 갖는다. \\(-\\zeta^{\\prime}(s)/\\zeta(s)\\)의 \\(s=1\\)에서의 유수는?",
    "why": "\\(\\zeta(s)=(s-1)^{-1}h(s)\\)이며 \\(h\\)는 \\(1\\) 근방에서 정칙이고 \\(h(1)\\ne0\\)이다. 따라서 \\(-\\zeta^{\\prime}/\\zeta=1/(s-1)-h^{\\prime}/h\\)이고 유수는 \\(1\\)이다.",
    "choices": [
      "0",
      "1",
      "-1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "c10.stein.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "von Mangoldt 함수는 소수 거듭제곱 \\(p^k\\)에서 \\(\\Lambda(p^k)=\\log p\\)이고 다른 자연수에서 \\(0\\)이다. 자연수 \\(n\\)에 대해 \\(\\sum_{d\\mid n}\\Lambda(d)\\)는?",
    "why": "\\(p^a\\)가 \\(n\\)의 소인수분해에 나타나면 \\(p\\)의 양의 거듭제곱 약수가 \\(a\\)개이므로 \\(a\\log p\\)를 더한다. 모든 소인수에 대해 더하면 \\(\\log n\\)이다.",
    "choices": [
      "\\(\\Lambda(n)\\)",
      "\\(n\\log n\\)",
      "\\(\\log n\\)",
      "\\(\\log(n+1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c10.stein.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(t\\ne0\\)일 때 \\(\\zeta(1+it)\\ne0\\)을 사용하라. \\(-\\zeta'/\\zeta\\)는 \\(1+it\\) 근방에서 어떤 성질을 갖는가?",
    "why": "제타 함수는 그 점에서 해석적이고 영이 아니므로 로그미분도 근방에서 해석적이다.",
    "choices": [
      "단순극을 갖는다.",
      "이중극을 갖는다.",
      "본질적 특이점을 갖는다.",
      "해석적이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "c10.stein.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "소수 \\(p\\)에 대해 \\(\\psi(x)=\\sum_{p^k\\le x,\\ k\\ge1}\\log p\\)라 하자. \\(\\psi(20)-\\psi(10)=\\log N\\)인 양의 정수 \\(N\\)을 구하라. 정수로 답하라.",
    "why": "해당 소수 거듭제곱은 11, 13, 16, 17, 19이다. 따라서 \\(N=11\\cdot13\\cdot2\\cdot17\\cdot19=92378\\)이다.",
    "written": {
      "type": "integer",
      "expected": "92378"
    }
  },
  {
    "id": "c10.stein.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "소수정리의 점근식만으로 \\(\\pi(x)-x/\\log x\\)가 유계임을 결론 내릴 수 있다.",
    "why": "점근적 동치는 상대오차가 0으로 간다는 뜻이며 절대오차의 유계성을 보장하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "c10.stein.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비음수 계수 \\(a_n\\)의 Dirichlet 급수 \\(F(s)=\\sum a_n n^{-s}\\)가 \\(\\Re s>1\\)에서 수렴한다. Wiener–Ikehara 정리를 적용하여 \\(\\sum_{n\\le x}a_n\\sim x\\)를 얻기에 충분한 추가 조건은?",
    "why": "두 번째 조건은 정리의 충분조건이다. 나머지 세 경우의 부분합은 각각 0, \\(2\\lfloor x\\rfloor\\), \\(\\lfloor\\sqrt{x}\\rfloor\\)이다.",
    "choices": [
      "\\(F(s)=0\\)이다.",
      "\\(F(s)-1/(s-1)\\)이 직선 \\(\\Re s=1\\)의 모든 점 근방으로 해석적으로 확장된다.",
      "\\(F(s)=2\\zeta(s)\\)이다.",
      "\\(F(s)=\\zeta(2s)\\)이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "c10.stein.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\psi(x)=\\sum_{p^k\\le x,\\ k\\ge1}\\log p\\)에 대해 \\(\\psi(x)=x+O(x^{3/4})\\)라고 가정한다. \\(\\theta(x)=\\sum_{p\\le x}\\log p\\)에 대해 보장되는 결론은?",
    "why": "높은 소수 거듭제곱의 기여는 \\(O(\\sqrt{x}\\log^2 x)=O(x^{3/4})\\)이다. 따라서 같은 오차 상계가 유지된다.",
    "choices": [
      "\\(\\theta(x)=x+O(x^{3/4})\\)",
      "\\(\\theta(x)\\sim 2x\\)",
      "\\(\\theta(x)=O(\\sqrt{x})\\)",
      "\\(\\theta(x)\\sim x^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "c10.stein.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\sigma\\downarrow1\\)일 때 세 복소함수 \\(A(\\sigma),B(\\sigma),C(\\sigma)\\)의 절댓값이 각각 \\(a(\\sigma-1)^{-1},b(\\sigma-1)^2,c(\\sigma-1)\\)와 점근적으로 같다고 하자. 여기서 \\(a,b,c>0\\)이다. \\(\\sigma>1\\)이 \\(1\\)에 충분히 가까울 때 \\(|A(\\sigma)|^m|B(\\sigma)|^4|C(\\sigma)|\\)가 양의 상수로 아래에서 유계일 수 있게 하는 최소 음이 아닌 정수 \\(m\\)을 구하라. 정수로 답하라.",
    "why": "곱은 양의 상수의 \\((\\sigma-1)^{9-m}\\)배와 점근적으로 같다. 지수가 양수면 \\(0\\)으로 가고, \\(0\\)이면 양의 극한을 가지므로 최소값은 \\(9\\)이다. 이는 제타함수 비영점 증명에서 쓰는 극·영점 차수 비교와 같은 원리이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "c10.stein.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\pi(x)\\sim x/\\log x\\)를 사용하라. \\(\\lim_{x\\to\\infty}(\\pi(x^3)-\\pi(x^2))\\log x/x^3=1/m\\)일 때 양의 정수 \\(m\\)을 구하라. 정수로 답하라.",
    "why": "첫 항은 \\(1/3\\)으로 수렴하고 두 번째 항은 \\(1/(2x)\\)와 점근적으로 같아 0으로 수렴한다. 따라서 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("stein-c",7,["c10.stein.ch07"]);
