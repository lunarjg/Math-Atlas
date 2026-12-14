// Original bilingual chapter battles for narasimhan.
'use strict';
MA.challenge.registerTopic("cx29.narasimhan.ch05",[
  {
    "id": "cx29.narasimhan.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(u(z)=z^2\\bar z\\)일 때 \\(\\partial_{\\bar z}u\\)는?",
    "why": "\\(z\\)는 고정하고 \\(\\bar z\\)로 미분한다.",
    "choices": [
      "\\(2z\\bar z\\)",
      "\\(z^2\\)",
      "\\(0\\)",
      "\\(2z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx29.narasimhan.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끈한 절단 함수 \\(\\chi\\)가 \\(|z|<1\\)에서 1이고 \\(|z|>2\\)에서 0이다. \\(\\partial_{\\bar z}(\\chi z)\\)의 지지는 어디에 포함되는가?",
    "why": "곱의 미분법으로 \\(z\\partial_{\\bar z}\\chi\\)이며 두 상수 영역에서 사라진다.",
    "choices": [
      "\\(|z|<1\\)",
      "\\(|z|>2\\)",
      "\\(1\\le |z|\\le2\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx29.narasimhan.ch05.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(u(x+iy)=x^2+2iy^2\\)이다. \\(\\partial_{\\bar z}u\\)를 \\(z=3+i\\)에서 계산하라. 답은 정수로 입력하라.",
    "why": "\\(\\partial_{\\bar z}=\\tfrac12(\\partial_x+i\\partial_y)\\)이므로 \\(\\partial_{\\bar z}u=x-2y\\)이다. \\((x,y)=(3,1)\\)에서 값은 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx29.narasimhan.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K=\\{|z|=1\\}\\)에서 \\(1/z\\)를 균등 근사할 수 있는 유리함수의 허용 극점 집합은? (무한대 극점도 표시한다.)",
    "why": "0을 허용하면 함수 자체를 쓸 수 있다. 나머지는 닫힌 단위원판에서 정칙이므로 경계 적분이 0이다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{\\infty\\}\\)",
      "\\(\\{3,\\infty\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx29.narasimhan.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "같은 영역에서 \\(\\partial_{\\bar z}u=g\\)의 두 매끈한 해의 차는 정칙이다.",
    "why": "차의 Cauchy–Riemann 미분이 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx29.narasimhan.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(g\\)는 매끈하고 콤팩트 지지를 가지며 \\(\\int g(w)\\,dA(w)=4\\pi\\), \\(\\int w g(w)\\,dA(w)=-3\\pi\\)이다. \\(Tg(z)=\\pi^{-1}\\int g(w)/(z-w)\\,dA(w)\\)라 하자. \\(\\lim_{z\\to\\infty}z^2(Tg(z)-4/z)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "상수 모멘트를 빼면 적분 핵이 \\(z^2((z-w)^{-1}-z^{-1})=zw/(z-w)\\)로 바뀐다. 이 핵은 지지 위에서 \\(w\\)로 균등 수렴하므로 답은 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "cx29.narasimhan.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{|z|=1\\}\\cup\\{|z-4|=1\\}\\)의 근방에서 정칙인 모든 함수를 K 위에서 유리함수로 균등 근사하려 한다. 충분한 허용 극점 집합은?",
    "why": "마지막 집합은 구면 여집합의 각 성분과 만나므로 Runge 정리를 적용할 수 있다. 다른 집합은 모두 두 유계 원판 중 적어도 하나를 놓친다. 그 원판 경계에서 중심을 극점으로 한 역수의 적분을 비교하면 균등 근사가 불가능한 함수가 생긴다.",
    "choices": [
      "\\(\\{0,\\infty\\}\\)",
      "\\(\\{4,\\infty\\}\\)",
      "\\(\\{0,2,6\\}\\)",
      "\\(\\{0,4,\\infty\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx29.narasimhan.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 닫힌 단위원판의 근방에서 정칙이다. 그 근방에 콤팩트 지지를 가지며 원판 근방에서 1인 매끈한 \\(\\chi\\)를 택한다. \\(g=\\partial_{\\bar z}(\\chi f)\\)이고 \\(T\\)는 무한대에서 \\(Tg(z)\\to0\\)이고 \\(\\partial_{\\bar z}Tg=g\\)인 Cauchy 변환이다. \\(h=\\chi f-Tg\\)에 대한 옳은 결론은?",
    "why": "h는 전해석이고 무한대에서 0으로 수렴하므로 Liouville 정리에 의해 0이다.",
    "choices": [
      "h는 반드시 비상수이다.",
      "\\(h=0\\)",
      "h는 원판에서만 정칙이다.",
      "h는 무한대에서 극점을 가진다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx29.narasimhan.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{1\\le |z|\\le2\\}\\)에서 \\(z^{-3}+2z^{-1}\\)을 균등 근사하는 유리함수열 \\(r_n\\)이 있다. \\(\\lim_n(2\\pi i)^{-1}\\int_{|z|=3/2}z^2r_n(z)\\,dz\\)를 구하라. 원은 반시계 방향이다. 답은 정수로 입력하라.",
    "why": "균등 수렴으로 적분을 교환한다. 극한 적분의 피적분함수는 \\(z^{-1}+2z\\)이며 유수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("narasimhan",5,["cx29.narasimhan.ch05"]);
MA.challenge.registerTopic("cx29.narasimhan.ch06",[
  {
    "id": "cx29.narasimhan.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K=[-1,1]\\)의 근방에서 정칙인 함수의 다항식 균등 근사가 가능한 이유는?",
    "why": "평면 여집합이 연결이므로 Runge의 다항식 근사 형태를 적용한다.",
    "choices": [
      "K가 열린집합이다.",
      "모든 정칙함수가 다항식이다.",
      "\\(\\mathbb C\\setminus K\\)가 연결이다.",
      "K의 내부가 연결이 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cx29.narasimhan.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "서로소인 두 닫힌 원판 위에서 각각 0과 1인 함수를 다항식으로 오차 \\(1/4\\) 미만으로 근사할 수 있는가?",
    "why": "서로소 근방에서 정칙이고 합집합의 여집합이 연결이다.",
    "choices": [
      "가능하다.",
      "항등정리 때문에 불가능하다.",
      "유리함수로만 가능하다.",
      "두 원판의 반지름이 같을 때만 가능하다."
    ],
    "answerIndex": 0
  },
  {
    "id": "cx29.narasimhan.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K=\\{|z|=2\\}\\)의 다항식 볼록껍질에서 정수 격자점 \\(a+ib\\)의 개수를 구하라.",
    "why": "껍질은 닫힌 반지름 2 원판이다. 실수부가 0, ±1, ±2일 때 각각 5, 3, 1개이므로 총 13개이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "cx29.narasimhan.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\{|z|<2\\}\\)의 각 콤팩트 부분집합에서 \\(1/(z-2)\\)로 균등 수렴하는 다항식열은?",
    "why": "\\(1/(z-2)=-\\tfrac12(1-z/2)^{-1}\\)로 쓸 수 있다. \\(z/2\\)에 대한 기하급수는 원판의 각 콤팩트 부분집합에서 균등 수렴한다.",
    "choices": [
      "\\(-\\tfrac12\\sum_{k=0}^{n}(z/2)^k\\)",
      "\\(\\tfrac12\\sum_{k=0}^{n}(z/2)^k\\)",
      "\\(-\\tfrac12\\sum_{k=0}^{n}(-z/2)^k\\)",
      "\\(-\\sum_{k=0}^{n}(z/2)^k\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx29.narasimhan.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 단위원판에서 다항식의 균등 극한은 원판 내부에서 정칙이다.",
    "why": "국소 균등 극한 정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx29.narasimhan.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{|z|\\le1\\}\\)의 근방에서 정칙인 함수 f를 근사하면서 \\(p(0)=f(0)\\)과 \\(p'(0)=f'(0)\\)을 정확히 만족시키려 한다. 어떤 방법이 항상 성공하는가?",
    "why": "Taylor 일차항을 빼고 \\(z^2\\)로 나눈 정칙함수를 다항식 근사한 뒤 복원한다.",
    "choices": [
      "f를 z로 나누어 근사한다.",
      "\\((f-f(0)-zf'(0))/z^2\\)를 정칙화하여 근사한다.",
      "상수 다항식만 사용한다.",
      "근사 다항식의 상수항만 고친다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx29.narasimhan.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{|z|=1\\}\\)에서 \\(f(z)=z^{-2}+3z\\)이다. 모든 다항식 p에 대한 \\(\\sup_K|f-p|\\)의 최솟값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(z^2(f-p)\\)는 원판에 정칙하게 연장되고 0에서 1이다. 최대절댓값 원리로 하한 1이며 \\(p=3z\\)가 달성한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx29.narasimhan.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K\\)가 서로소인 두 닫힌 원판의 합집합이다. 각 원판 근방에서 정칙인 f가 각 원판 내부에 중복도 포함 각각 2개와 3개의 영점을 가지며 경계에서는 0이 아니다. 충분히 작은 균등 오차의 다항식 근사 p에 대해 반드시 참인 것은?",
    "why": "Runge로 근사가 가능하며 경계 최소 절댓값보다 오차가 작으면 각 경계에서 Rouché 정리를 적용한다. 원판 밖 영점은 통제되지 않는다.",
    "choices": [
      "p의 차수는 반드시 5이다.",
      "p는 원판 밖에서 영점을 가질 수 없다.",
      "p는 두 원판 내부에 각각 2개와 3개의 영점을 가진다(중복도 포함).",
      "p의 모든 영점은 단순하다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cx29.narasimhan.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{1\\le |z|\\le2\\}\\)에서 \\(f(z)=z^{-1}+4z\\)를 유리함수열 \\(r_n\\)이 균등 근사한다. \\(0\\)에서 모든 \\(r_n\\)의 극점 차수가 최대 \\(1\\)이고 닫힌 반지름 \\(3/2\\) 원판의 다른 점에는 극점이 없다. 이때 \\(\\lim_n \\left.\\frac{d^2}{dz^2}\\bigl(zr_n(z)\\bigr)\\right|_{z=0}\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(zr_n(z)\\)는 닫힌 반지름 \\(3/2\\) 원판 근방에서 정칙이다. 경계에서 \\(1+4z^2\\)로 균등 수렴하므로 Cauchy 미분 공식으로 \\(0\\)에서의 이계 도함수는 \\(8\\)로 수렴한다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("narasimhan",6,["cx29.narasimhan.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx29.narasimhan.ch05.q01",
  "cx29.narasimhan.ch05.q02",
  "cx29.narasimhan.ch05.q03",
  "cx29.narasimhan.ch05.q04",
  "cx29.narasimhan.ch05.q05",
  "cx29.narasimhan.ch05.q06",
  "cx29.narasimhan.ch05.q07",
  "cx29.narasimhan.ch05.q08",
  "cx29.narasimhan.ch05.q09",
  "cx29.narasimhan.ch06.q01",
  "cx29.narasimhan.ch06.q02",
  "cx29.narasimhan.ch06.q03",
  "cx29.narasimhan.ch06.q04",
  "cx29.narasimhan.ch06.q05",
  "cx29.narasimhan.ch06.q06",
  "cx29.narasimhan.ch06.q07",
  "cx29.narasimhan.ch06.q08",
  "cx29.narasimhan.ch06.q09"
] });
