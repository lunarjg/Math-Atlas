// Original bilingual Folland chapter battles: Fourier analysis and distributions.
'use strict';
MA.challenge.registerTopic("measure-folland-01.ch08",[
  {
    "id": "measure-folland-01.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)이고 \\(g(x)=f(x-3)\\)일 때, 모든 \\(f\\)와 \\(\\xi\\)에 대해 성립하는 \\(\\widehat g(\\xi)\\)의 공식은 무엇인가?",
    "why": "\\(y=x-3\\)으로 치환하면 지수함수에서 \\(e^{-6\\pi i\\xi}\\)가 분리된다. 따라서 공간에서의 평행이동은 주파수에서의 위상인자 곱셈에 대응한다.",
    "choices": [
      "\\(e^{6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(e^{-6\\pi i\\xi}\\widehat f(\\xi)\\)",
      "\\(\\widehat f(\\xi-3)\\)",
      "\\(3\\widehat f(\\xi)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-folland-01.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. 실숫값 함수 \\(f\\in L^1(\\mathbb R)\\)가 홀함수일 때 반드시 성립하는 것은 무엇인가?",
    "why": "코사인 항과 홀함수의 곱은 홀함수이므로 적분이 0이다. 사인 항만 남으므로 푸리에 변환은 순허수 값을 가지며 홀함수이다.",
    "choices": [
      "\\(\\widehat f\\)는 실숫값 짝함수이다.",
      "\\(\\widehat f\\)는 음이 아닌 실숫값 함수이다.",
      "\\(\\widehat f\\)는 순허수 값을 가지는 홀함수이다.",
      "\\(\\widehat f\\)는 반드시 영함수이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "measure-folland-01.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f=2\\mathbf 1_{[-1,2]}-\\mathbf 1_{[0,4]}\\)일 때 \\(\\widehat f(0)\\)의 값을 정수로 입력하라.",
    "why": "주파수 0에서 푸리에 변환은 함수의 적분이다. 두 구간의 길이가 각각 3과 4이므로 \\(\\widehat f(0)=2\\cdot3-4=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "measure-folland-01.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\cap L^2(\\mathbb R)\\)이고 \\(\\int_{\\mathbb R}|f(x)|^2\\,dx=12\\)이다. \\(g(x)=2f(3x)\\)일 때 \\(\\int_{\\mathbb R}|\\widehat g(\\xi)|^2\\,d\\xi\\)의 값을 구하라. 답은 정수로 입력하라.",
    "why": "Plancherel 정리에 의해 구하는 값은 \\(\\|g\\|_2^2\\)이다. 변수 치환으로 \\(\\|g\\|_2^2=\\frac43\\|f\\|_2^2=16\\)을 얻는다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "measure-folland-01.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. 어떤 \\(f\\in L^1(\\mathbb R)\\)의 푸리에 변환이 모든 정수 주파수에서 1이라면, 이는 Riemann–Lebesgue 보조정리에 모순된다.",
    "why": "Riemann–Lebesgue 보조정리에 의해 \\(|\\xi|\\to\\infty\\)이면 \\(\\widehat f(\\xi)\\to0\\)이다. 따라서 정수 주파수에서도 0으로 수렴해야 하므로 모든 정수에서 1일 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-folland-01.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)가 \\(f*f=f\\)를 거의 모든 곳에서 만족한다. 가능한 모든 \\(f\\)를 분류한 것은 무엇인가?",
    "why": "합성곱 정리에 의해 \\((\\widehat f)^2=\\widehat f\\)이므로 \\(\\widehat f\\)의 값은 0 또는 1이다. 연속성과 실수직선의 연결성에 의해 상수함수여야 한다. Riemann–Lebesgue 보조정리는 상수 1을 배제한다. 푸리에 변환의 단사성에 의해 \\(f=0\\)이 거의 모든 곳에서 성립한다.",
    "choices": [
      "적분이 1인 모든 함수",
      "모든 지시함수",
      "모든 가우스 함수",
      "거의 모든 곳에서 0인 함수뿐이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "measure-folland-01.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)이고 어떤 \\(R>0\\)에 대해 \\(f\\)는 \\([-R,R]\\) 밖에서 거의 모든 곳에서 0이다. 또한 모든 \\(\\xi\\in(1,2)\\)에서 \\(\\widehat f(\\xi)=0\\)이다. 반드시 성립하는 결론은 무엇인가?",
    "why": "콤팩트 지지 조건으로 인해 \\(F(z)=\\int_{-R}^{R}f(x)e^{-2\\pi ixz}\\,dx\\)는 전해석함수이다. 실수 구간에서 영이므로 항등정리에 의해 \\(F\\equiv0\\)이다. 푸리에 변환의 단사성을 적용하면 \\(f=0\\)이 거의 모든 곳에서 성립한다.",
    "choices": [
      "\\(f=0\\)이 거의 모든 곳에서 성립한다.",
      "\\(f\\)는 반드시 영함수가 아닌 홀함수이다.",
      "\\(\\int_{\\mathbb R}f(x)\\,dx\\ne0\\)이다.",
      "\\(\\widehat f(3)\\ne0\\)이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-folland-01.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. \\(f\\in L^1(\\mathbb R)\\)이고 모든 실수 \\(\\xi\\)에서 \\(\\widehat f(\\xi)=0\\)일 때 \\(f=0\\)이 거의 모든 곳에서 성립한다. 그러나 주파수 집합을 \\(\\mathbb Z\\)로 제한하면 이 결론은 실패한다. 다음 중 그 반례는 무엇인가?",
    "why": "\\(h=\\mathbf 1_{[0,1]}\\)이라 하면 \\(f(x)=h(x)-h(x-1)\\)의 푸리에 변환은 \\((1-e^{-2\\pi i\\xi})\\widehat h(\\xi)\\)이다. 따라서 모든 정수에서 영이지만 원래 함수는 영함수가 아니다. 나머지 세 함수는 모두 적분이 양수이므로 정수 주파수 0에서 이미 조건을 만족하지 못한다.",
    "choices": [
      "\\(f=\\mathbf 1_{[0,1]}\\)",
      "\\(f=\\mathbf 1_{[0,1]}-\\mathbf 1_{[1,2]}\\)",
      "\\(f=\\mathbf 1_{[0,1]}+\\mathbf 1_{[1,2]}\\)",
      "\\(f(x)=e^{-\\pi x^2}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-folland-01.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "푸리에 변환을 \\(\\widehat f(\\xi)=\\int_{\\mathbb R}f(x)e^{-2\\pi ix\\xi}\\,dx\\)로 정의한다. 실숫값 Schwartz 함수 \\(f\\)가 \\(\\int_{\\mathbb R}f(x)\\,dx=2\\), \\(\\int_{\\mathbb R}xf(x)\\,dx=3\\), \\(\\int_{\\mathbb R}x^2f(x)\\,dx=7\\)을 만족한다. \\(g=f*f\\)라 할 때 \\(-\\frac{\\widehat g''(0)}{4\\pi^2}\\)의 값을 정수로 입력하라.",
    "why": "적분 기호 아래에서 미분하면 \\(\\widehat f(0)=2\\), \\(\\widehat f'(0)=-6\\pi i\\), \\(\\widehat f''(0)=-28\\pi^2\\)이다. 합성곱 정리와 곱의 미분법으로 \\(\\widehat g''(0)=2(\\widehat f'(0))^2+2\\widehat f(0)\\widehat f''(0)=-184\\pi^2\\)이다. 따라서 구하는 값은 46이다.",
    "written": {
      "type": "integer",
      "expected": "46"
    }
  }
]);
MA.challenge.assignTopics("folland",8,["measure-folland-01.ch08"]);
MA.challenge.registerTopic("measure-folland-01.ch09",[
  {
    "id": "measure-folland-01.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분포 미분을 \\(\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle\\)로 정의한다. \\(\\delta_a\\)를 점 \\(a\\)에서의 Dirac 분포라 하자. 임의의 테스트 함수 \\(\\varphi\\in C_c^\\infty(\\mathbb R)\\)에 대한 \\(\\langle\\delta_2',\\varphi\\rangle\\)는 무엇인가?",
    "why": "분포 미분의 정의에 의해 \\(\\langle\\delta_2',\\varphi\\rangle=-\\langle\\delta_2,\\varphi'\\rangle=-\\varphi'(2)\\)이다.",
    "choices": [
      "\\(\\varphi'(2)\\)",
      "\\(-\\varphi(2)\\)",
      "\\(\\varphi''(2)\\)",
      "\\(-\\varphi'(2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "measure-folland-01.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다음 실수직선 위의 함수 중 테스트 함수 공간 \\(C_c^\\infty(\\mathbb R)\\)에 속하는 것은 무엇인가?",
    "why": "두 번째 함수는 경계점에서 모든 차수의 미분이 0으로 연장되는 표준 범프 함수이며 지지집합은 \\([-1,1]\\)이다. 첫 번째 함수는 콤팩트 지지를 갖지 않고, 세 번째 함수는 경계에서 미분 가능하지 않으며, 네 번째 함수는 불연속이다.",
    "choices": [
      "\\(e^{-x^2}\\)",
      "\\(\\varphi(x)=\\begin{cases}e^{-1/(1-x^2)},&|x|<1\\\\0,&|x|\\ge1\\end{cases}\\)",
      "\\(\\max(1-|x|,0)\\)",
      "\\(\\mathbf 1_{[-1,1]}(x)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-folland-01.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=|x-2|\\)가 정의하는 정칙분포를 \\(T_f\\)라 하자. 분포 미분의 의미에서 \\(T_f''=c\\delta_2\\)이다. 정수 \\(c\\)를 구하라.",
    "why": "첫 번째 분포 미분은 거의 모든 곳에서 \\(\\operatorname{sgn}(x-2)\\)인 함수가 정의하는 정칙분포이다. 이 함수는 2에서 -1부터 1로 점프하므로 두 번째 분포 미분은 \\(2\\delta_2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "measure-folland-01.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소적분가능 함수 \\(f(x)=x\\mathbf{1}_{(0,1)}(x)\\)가 정의하는 정칙분포를 \\(T_f\\)라고 하자. \\(T_f'\\)에서 정칙분포 \\(T_{\\mathbf{1}_{(0,1)}}\\)를 빼면 \\(c\\delta_1\\)이다. 정수 \\(c\\)를 구하라.",
    "why": "부분적분하면 \\(\\langle T_f',\\varphi\\rangle=-\\int_0^1x\\varphi'(x)\\,dx=\\int_0^1\\varphi(x)\\,dx-\\varphi(1)\\)이다. \\(x=0\\)의 경계항은 0이므로 남는 분포는 \\(-\\delta_1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "measure-folland-01.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 분포 \\(T\\in\\mathcal D'(\\mathbb R)\\)에 대해 \\(\\operatorname{supp}(T')=\\operatorname{supp}(T)\\)가 항상 성립한다.",
    "why": "분포 미분은 지지집합을 확대하지 않지만 축소할 수 있다. 예를 들어 상수함수 1이 정의하는 정칙분포의 지지집합은 \\(\\mathbb R\\) 전체이지만 그 미분은 영분포이므로 지지집합이 공집합이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-folland-01.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분포 \\(T\\in\\mathcal D'(\\mathbb R)\\)가 \\(x^2T=0\\)을 만족한다. 매끄러운 함수와 분포의 곱은 \\(\\langle aT,\\varphi\\rangle=\\langle T,a\\varphi\\rangle\\)로 정의한다. 가능한 모든 \\(T\\)를 정확히 분류한 것은 무엇인가? 각 보기에서 계수는 임의의 복소수이다.",
    "why": "원점을 포함하지 않는 곳에서는 \\(x^2\\)의 역수를 매끄럽게 취할 수 있으므로 \\(T\\)의 지지집합은 원점에 포함된다. 한 점에 지지된 분포의 구조정리에 의해 \\(T\\)는 Dirac 분포의 유한 개 미분의 선형결합이다. \\(k\\ge2\\)이면 \\(x^2\\delta_0^{(k)}=k(k-1)\\delta_0^{(k-2)}\\)이고, 0차와 1차 항은 소멸한다. Dirac 분포의 서로 다른 차수 미분들은 선형독립이므로 2차 이상 항의 계수는 모두 0이어야 한다.",
    "choices": [
      "\\(T=a\\delta_0+b\\delta_0'\\)",
      "\\(T=a\\delta_0\\)",
      "\\(T=a\\delta_0+b\\delta_0'+c\\delta_0''\\)",
      "함수 \\(x\\mapsto a+bx\\)가 정의하는 정칙분포"
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-folland-01.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\in\\mathcal D'(\\mathbb R)\\)가 \\(T'=\\delta_0\\)을 만족한다. 가능한 모든 해를 정확히 분류한 것은 무엇인가? \\(H=\\mathbf 1_{(0,\\infty)}\\)이고 \\(T_h\\)는 국소적분가능 함수 \\(h\\)가 정의하는 정칙분포이다. 각 보기의 \\(c\\)는 임의의 복소수이다.",
    "why": "부분적분에 의해 \\(T_H'=\\delta_0\\)이다. 따라서 \\((T-T_H)'=0\\)이다. 연결된 실수직선에서 미분이 영인 분포는 상수함수가 정의하는 정칙분포뿐이다. 그러므로 모든 해는 \\(T_{H+c}\\)이며, 이들은 실제로 주어진 방정식을 만족한다.",
    "choices": [
      "\\(T=\\delta_0'+c\\delta_0\\)",
      "\\(T=T_{|x|+c}\\)",
      "\\(T=T_{H+c}\\)",
      "\\(T=T_H+c\\delta_0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "measure-folland-01.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f_n(x)=n\\mathbf 1_{(0,1/n)}(x)-n\\mathbf 1_{(-1/n,0)}(x)\\)라 하자. 각 함수가 정의하는 정칙분포를 \\(T_{f_n}\\)이라 한다. \\(nT_{f_n}\\)의 \\(\\mathcal D'(\\mathbb R)\\)에서의 극한은 무엇인가? 분포 수렴은 모든 테스트 함수에 대한 작용값의 수렴을 의미한다.",
    "why": "임의의 테스트 함수 \\(\\varphi\\)에 대해 변수 치환으로 \\(\\langle nT_{f_n},\\varphi\\rangle=n\\int_0^1[\\varphi(t/n)-\\varphi(-t/n)]\\,dt\\)이다. Taylor 전개에 의해 대괄호 안은 \\(2t\\varphi'(0)/n+O(n^{-2})\\)이며 나머지항은 \\(t\\in[0,1]\\)에서 균등하다. 따라서 극한은 \\(\\varphi'(0)\\int_0^1 2t\\,dt=\\varphi'(0)\\)이다. 이는 \\(-\\delta_0'\\)의 작용값이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_0'\\)",
      "\\(-\\delta_0'\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "measure-folland-01.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수 분포들의 벡터공간 \\(\\mathcal D'(\\mathbb R)\\)에서 \\(V=\\{T:(x-1)^2(x+2)^3T=0\\}\\)라 하자. 매끄러운 함수와 분포의 곱은 \\(\\langle aT,\\varphi\\rangle=\\langle T,a\\varphi\\rangle\\)로 정의한다. \\(V\\)의 복소 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "다항식이 영이 아닌 곳에서는 그 역수를 국소적으로 취할 수 있으므로 모든 해의 지지집합은 두 점 1과 -2에 포함된다. 한 점에 지지된 분포의 구조정리를 각각 적용한다. 1 근방에서 \\((x+2)^3\\)은 가역이므로 허용되는 항은 \\(\\delta_1,\\delta_1'\\)이다. -2 근방에서는 \\((x-1)^2\\)이 가역이므로 허용되는 항은 \\(\\delta_{-2},\\delta_{-2}',\\delta_{-2}''\\)이다. 이 다섯 분포는 모두 방정식을 만족하고 선형독립이며 모든 해를 생성한다. 따라서 차원은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("folland",9,["measure-folland-01.ch09"]);
