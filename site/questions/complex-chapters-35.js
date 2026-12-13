// Original bilingual chapter battles for marshall.
'use strict';
MA.challenge.registerTopic("cx35.marshall.ch06",[
  {
    "id": "cx35.marshall.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(w=1/(z-2)\\)는 원 \\(|z-1|=1\\)에서 극점을 제외한 나머지를 어디로 보내는가?",
    "why": "\\(z=2+1/w\\)이므로 원의 조건은 \\(|w+1|=|w|\\), 즉 \\(\\operatorname{Re}w=-1/2\\)이다. 이 직선은 원점을 포함하지 않아 역치환이 모든 점에서 가능하다.",
    "choices": [
      "\\(\\operatorname{Re}w=-1/2\\)",
      "\\(\\operatorname{Re}w=1/2\\)",
      "\\(\\operatorname{Im}w=-1/2\\)",
      "\\(|w-1/2|=1/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx35.marshall.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0<\\operatorname{Im}z<\\pi/2\\)에서 지수함수의 상은?",
    "why": "실수부는 모든 양의 반지름을, 허수부는 제1사분면의 편각을 준다.",
    "choices": [
      "상반평면",
      "열린 제1사분면",
      "단위원판",
      "오른쪽 반평면"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx35.marshall.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=(z-2)/(z+2)\\)에서 \\(f(z)=1/3\\)인 실수 \\(z\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(3z-6=z+2\\)이므로 \\(z=4\\)이며 분모는 0이 아니다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx35.marshall.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\leq\\operatorname{Im}z<6\\pi\\)에서 \\(e^z=-2\\)의 해 개수는? 답은 정수로 입력하라.",
    "why": "실수부는 \\(\\log 2\\), 허수부는 \\(\\pi,3\\pi,5\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx35.marshall.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "주로그 \\(\\operatorname{Log}\\)를 음의 실수축과 0을 제외한 평면에서 정의한다. \\(\\operatorname{Log}(-i)\\)는?",
    "why": "절댓값은 1이고 주편각은 \\(-\\pi/2\\)이다.",
    "choices": [
      "\\(i\\pi/2\\)",
      "\\(3i\\pi/2\\)",
      "\\(-i\\pi/2\\)",
      "\\(-i\\pi\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx35.marshall.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영역 \\(1<|z|<2\\)에서 \\(z^3\\)의 정칙 세제곱근 \\(g\\) 중 \\(g(3/2)=3/2\\)인 것은?",
    "why": "\\(g(z)/z\\)는 연결 영역에서 세제곱근 단위근만 취하므로 상수이고 초기값으로 1이다.",
    "choices": [
      "\\(g(z)=z\\)",
      "\\(g(z)=e^{2\\pi i/3}z\\)",
      "\\(g(z)=z^3\\)",
      "존재하지 않는다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx35.marshall.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E_r\\)를 반장축 길이 \\(r+r^{-1}\\), 반단축 길이 \\(r-r^{-1}\\)인 원점 중심 타원 내부(장축은 실수축)라 하자. \\(f(z)=z+1/z\\)가 \\(2<|z|<3\\)을 보내는 상은?",
    "why": "\\(z=re^{it}\\)의 상은 \\((r+r^{-1})\\cos t+i(r-r^{-1})\\sin t\\)이다. \\(r>1\\)에서 두 반축 길이 모두 증가한다. \\(E_3\\) 안이면서 \\(\\overline{E_2}\\) 밖인 각 점에 대해 타원 방정식 좌변은 \\(r\\)에 대해 엄밀히 감소하여 \\(2<r<3\\)에서 정확히 한 번 \\(1\\)이 된다.",
    "choices": [
      "\\(E_2\\)",
      "\\(E_3\\)",
      "\\(E_3\\setminus E_2\\)",
      "\\(E_3\\setminus\\overline{E_2}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx35.marshall.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=(z-1)/(z+1)\\)라 하자. 양의 방향 원 \\(|z|=2\\)의 상이 0 주위를 도는 감김수를 구하라. 답은 정수로 입력하라.",
    "why": "원 위에 영점과 극점이 없고 내부에 각각 단순 영점과 단순 극점이 하나씩 있다. 편각 원리에 따라 차는 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "cx35.marshall.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\mathbb C\\setminus\\{0\\}\\)에서 \\(z^2\\)의 정칙 로그가 존재한다.",
    "why": "로그가 존재하면 그 도함수 \\(2/z\\)의 닫힌 경로 적분은 0이어야 하지만 단위원 적분은 \\(4\\pi i\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("marshall",6,["cx35.marshall.ch06"]);
MA.challenge.registerTopic("cx35.marshall.ch11",[
  {
    "id": "cx35.marshall.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "급수 \\(\\sum_{n=1}^\\infty z^n/3^n\\)의 수렴반지름은?",
    "why": "공비의 절댓값이 1보다 작은 조건은 \\(|z|<3\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx35.marshall.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{n=1}^\\infty z^n/n^2\\)가 균등수렴하는 집합은?",
    "why": "닫힌 단위원판에서는 \\(1/n^2\\)로 지배된다. 나머지 집합에는 절댓값이 1보다 큰 점이 있어 일반항이 0으로 가지 않는다.",
    "choices": [
      "\\(|z|\\leq1\\)",
      "\\(|z|\\leq2\\)",
      "\\(1<|z|<2\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx35.marshall.ch11.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sum_{n=0}^\\infty (n+1)z^n\\)의 \\(z^4\\) 계수는? 답은 정수로 입력하라.",
    "why": "\\(n=4\\)를 대입하면 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "cx35.marshall.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P(z)=\\prod_{n\\ge1}(1+z/2^n)^n\\)라 하자. \\(P(z)P(2z)\\)가 \\(z=-8\\)에서 가지는 영점 차수는? 답은 정수로 입력하라.",
    "why": "\\(\\sum n/2^n\\)이 수렴하므로 로그 꼬리는 콤팩트 균등 수렴하며 그 지수는 0이 아니다. 따라서 \\(P\\)에서 해당 차수는 \\(3\\), \\(P(2z)\\)에서는 \\(2z=-16\\)의 차수인 \\(4\\)이며 합은 \\(7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "cx35.marshall.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\prod_{n=2}^\\infty(1-1/n^2)\\)의 값은?",
    "why": "인자를 \\((n-1)(n+1)/n^2\\)로 분해하면 부분곱은 \\((N+1)/(2N)\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2/3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx35.marshall.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P(z)=\\prod_{n\\ge1}(1-z/n)e^{z/n}\\)이고 \\(\\gamma=\\lim_{N\\to\\infty}(\\sum_{n=1}^N1/n-\\log N)\\)이라 하자. 처음에 영점을 피하는 곳에서 정의된 \\(P(z+1)/P(z)\\)의 전해석 연장은?",
    "why": "각 인자는 콤팩트 집합에서 \\(1+O(n^{-2})\\)이므로 곱은 정상 수렴한다. \\(N\\)차 부분곱의 비는 망원곱 \\((-z)/(N-z)\\)에 \\(\\exp(\\sum_{n=1}^N1/n)\\)을 곱한 것이다. 따라서 극한은 \\(-ze^\\gamma\\)이다.",
    "choices": [
      "\\(ze^\\gamma\\)",
      "\\(-ze^{-\\gamma}\\)",
      "\\(-ze^\\gamma\\)",
      "\\(-e^\\gamma\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx35.marshall.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=\\sum_{n=1}^\\infty z/(n(n+z))\\)의 정의역을 \\(\\mathbb C\\setminus\\{-1,-2,\\ldots\\}\\)로 잡는다. 옳은 설명은?",
    "why": "콤팩트 집합에서 \\(|z|\\leq M\\)이면 충분히 큰 \\(n\\)에 대해 \\(|n+z|\\geq n/2\\)이다. 꼬리는 \\(2M/n^2\\)로 지배된다. \\(-k\\) 근방에서 해당 항만 극점을 가지며 유수는 \\(-1\\)이다.",
    "choices": [
      "정의역에서 발산한다",
      "모든 제외점이 제거가능 특이점이다",
      "모든 제외점의 유수는 1이다",
      "모든 제외점은 유수가 -1인 단순 극점이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx35.marshall.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(z)=\\prod_{n\\ge1}(1+z/3^n)^2\\)라 하자. \\(52F^{\\prime\\prime\\prime}(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "원점 근방에서 항별로 미분한 로그 \\(L=\\log F\\)의 처음 세 도함수 값은 \\(2\\sum 3^{-n}=1\\), \\(-2\\sum 9^{-n}=-1/4\\), \\(4\\sum 27^{-n}=2/13\\)이다. \\(F(0)=1\\)이므로 세 번째 도함수는 \\(L^{\\prime\\prime\\prime}+3L^{\\prime}L^{\\prime\\prime}+(L^{\\prime})^3=21/52\\)이다.",
    "written": {
      "type": "integer",
      "expected": "21"
    }
  },
  {
    "id": "cx35.marshall.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 영역에서 각 인자에 영점이 없는 곱의 부분곱 \\(P_N\\)이 콤팩트 균등 수렴한다. 어떤 한 점 \\(z_0\\)에서 \\(\\inf_N |P_N(z_0)|>0\\)이면 극한 함수에는 영점이 없다.",
    "why": "한 점에서의 양의 하계로 인해 극한은 항등적으로 0일 수 없다. Hurwitz 정리에 따르면 영점 없는 함수들의 콤팩트 균등 극한은 항등적으로 0이거나 영역 전체에서 영점이 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("marshall",11,["cx35.marshall.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx35.marshall.ch06.q01",
  "cx35.marshall.ch06.q02",
  "cx35.marshall.ch06.q03",
  "cx35.marshall.ch06.q04",
  "cx35.marshall.ch06.q05",
  "cx35.marshall.ch06.q06",
  "cx35.marshall.ch06.q07",
  "cx35.marshall.ch06.q08",
  "cx35.marshall.ch06.q09",
  "cx35.marshall.ch11.q01",
  "cx35.marshall.ch11.q02",
  "cx35.marshall.ch11.q03",
  "cx35.marshall.ch11.q04",
  "cx35.marshall.ch11.q05",
  "cx35.marshall.ch11.q06",
  "cx35.marshall.ch11.q07",
  "cx35.marshall.ch11.q08",
  "cx35.marshall.ch11.q09"
] });
