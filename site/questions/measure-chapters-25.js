// Original bilingual chapter battles for royden.
'use strict';
MA.challenge.registerTopic("me25.royden.ch06",[
  {
    "id": "me25.royden.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f\\in L^1(\\mathbb R)\\)일 때 중심 구간 평균이 \\(f(x)\\)로 수렴하는 점에 대한 보장은?",
    "why": "Lebesgue 미분정리는 거의 모든 점에서의 수렴을 보장한다.",
    "choices": [
      "모든 점",
      "거의 모든 점",
      "유리수점만",
      "연속점만"
    ],
    "answerIndex": 1
  },
  {
    "id": "me25.royden.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(x)=\\int_0^x \\mathbf1_{(1,3)}(t)\\,dt\\)이다. \\(F\\)가 미분 불가능한 점의 집합은?",
    "why": "두 경계에서 좌우 기울기가 다르다.",
    "choices": [
      "\\(\\varnothing\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{1,3\\}\\)",
      "\\([1,3]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me25.royden.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(x)=\\int_0^x(2t+1)\\,dt\\)일 때 \\(F^{\\prime}(4)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "피적분함수가 연속이므로 \\(F^{\\prime}(4)=9\\).",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "me25.royden.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=|x-2|\\)의 \\([0,5]\\)에서의 전변동을 구하라. 답은 정수로 입력하라.",
    "why": "감소량 2와 증가량 3을 더하면 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "me25.royden.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]\\)에서 절대연속인 함수는 유계변동 함수이다.",
    "why": "절대연속 함수의 전변동은 \\(\\int_0^1|f\\prime|\\)와 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me25.royden.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속이고 단조증가하는 \\(F:[0,1]\\to\\mathbb R\\)가 \\(F^{\\prime}=0\\) a.e.를 만족한다. 반드시 성립하는 것은?",
    "why": "단조성은 유계변동을 보장하지만 Cantor 함수는 상수성과 절대연속성의 반례이다.",
    "choices": [
      "상수이다",
      "절대연속이다",
      "모든 점에서 미분 가능하다",
      "유계변동이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me25.royden.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가측집합 \\(E,F\\subset\\mathbb R\\)에 대해 \\(x\\)에서 \\(E\\)의 밀도는 1, \\(F\\)의 밀도는 \\(1/3\\)이다. \\(E\\triangle F\\)의 \\(x\\)에서의 밀도는?",
    "why": "\\((E\\triangle F)\\triangle F^c=E^c\\)이고 \\(E^c\\)의 밀도가 0이다. 따라서 \\(E\\triangle F\\)와 \\(F^c\\)의 밀도는 모두 \\(2/3\\)이다.",
    "choices": [
      "0",
      "\\(1/3\\)",
      "\\(2/3\\)",
      "1"
    ],
    "answerIndex": 2
  },
  {
    "id": "me25.royden.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F_n(x)=\\min(nx,1)\\) on \\([0,1]\\)이다. 도함수의 a.e. 극한과 적분에 관한 옳은 설명은?",
    "why": "도함수는 \\((0,1/n)\\)에서 \\(n\\), 나머지에서 a.e. 0이다. 적분은 1이지만 a.e. 극한은 0이다.",
    "choices": [
      "도함수는 a.e. 1로 수렴한다",
      "도함수 적분은 1이고 극한 함수의 적분은 0이다",
      "도함수는 L1에서 0으로 수렴한다",
      "적분 가능한 공통 지배함수가 존재한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me25.royden.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Cantor 함수 \\(C\\)에 대해 \\(F(x)=3C(x)-2x\\)이다. \\(F(1)-F(0)-\\int_0^1F^{\\prime}(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
    "why": "끝점 차이는 1이고 도함수는 a.e. \\(-2\\)이므로 차이는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("royden",6,["me25.royden.ch06"]);
MA.challenge.registerTopic("me25.royden.ch21",[
  {
    "id": "me25.royden.ch21.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 Borel 측도 \\(\\mu\\)의 외정칙성을 나타내는 식은? \\(E\\)는 Borel 집합이다.",
    "why": "외정칙성은 열린 상위집합의 측도의 하한으로 정의된다.",
    "choices": [
      "\\(\\mu(E)=\\sup_{U\\supset E}\\mu(U)\\)",
      "\\(\\mu(E)=\\mu(\\overline E)\\)",
      "\\(\\mu(E)=\\inf_{U\\supset E,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\mu(E)=\\mu(\\operatorname{int}E)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me25.royden.ch21.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\) 위 측도 \\(\\delta_2+4\\delta_5\\)의 지지는?",
    "why": "두 원자점의 모든 열린 근방은 양의 측도를 갖고 다른 점은 영측 근방을 갖는다.",
    "choices": [
      "\\(\\{2,5\\}\\)",
      "\\([2,5]\\)",
      "\\(\\{5\\}\\)",
      "\\(\\mathbb R\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me25.royden.ch21.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mu=2\\delta_0+7\\delta_1+3\\delta_2\\)일 때 \\(\\inf_{U\\supset[0,1],\\ U\\text{ open}}\\mu(U)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "0과 1은 반드시 포함하고 2는 제외할 수 있으므로 \\(2+7=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "me25.royden.ch21.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\{1,2,3,4\\}\\)에 이산 위상과 계수 측도를 준다. 측도가 2인 콤팩트 부분집합의 개수는? 답은 정수로 입력하라.",
    "why": "모든 부분집합이 콤팩트이므로 \\(\\binom42=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me25.royden.ch21.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선 위 Lebesgue 측도에서 영측 Borel 집합의 폐포는 항상 영측이다.",
    "why": "\\(\\mathbb Q\\)는 영측이지만 폐포는 실수선 전체이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "me25.royden.ch21.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가산 집합 \\(X\\)에 이산 위상을 주고 모든 부분집합에 계수 측도를 준다. 옳은 것은?",
    "why": "콤팩트 집합은 유한하고 모든 집합은 열려 있다. 무한 집합은 임의로 큰 유한 부분집합을 가지므로 내정칙성도 성립한다.",
    "choices": [
      "국소 유한하지 않다",
      "시그마 유한하다",
      "콤팩트 집합에서 유한하고 내외정칙이다",
      "모든 열린 집합의 측도가 유한하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me25.royden.ch21.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가산 집합 \\(X\\)에 여가산 위상을 주고, 가산 Borel 집합의 측도를 0, 여가산 Borel 집합의 측도를 1이라 하자. 이 측도에 대해 옳은 것은?",
    "why": "비어 있지 않은 열린집합은 모두 측도 1이다. 무한 집합에는 가산 무한 부분집합이 닫힌 이산 부분공간으로 들어 있으므로 콤팩트 집합은 모두 유한하다. 따라서 \\(X\\)를 콤팩트 집합으로 내부 근사하면 질량 1에 도달할 수 없다.",
    "choices": [
      "지지가 공집합이다",
      "지지는 전체이고 콤팩트 집합에 의한 내부 정칙성은 실패한다",
      "모든 한 점 집합은 질량 1이다",
      "무한 콤팩트 집합에만 질량이 있다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me25.royden.ch21.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]\\)에서 \\(\\mu_n=\\delta_{1/n}\\)이다. 연속함수에 대한 적분 수렴으로 정의한 약수렴과 집합별 수렴에 관해 옳은 것은?",
    "why": "연속함수 값은 \\(f(1/n)\\to f(0)\\)이지만 \\(\\mu_n(\\{0\\})=0\\)이고 \\(\\delta_0(\\{0\\})=1\\)이다.",
    "choices": [
      "약극한이 없다",
      "모든 Borel 집합에서 극한 측도로 수렴한다",
      "약극한은 Lebesgue 측도이다",
      "약극한은 \\(\\delta_0\\)이지만 집합별 수렴은 성립하지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me25.royden.ch21.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]\\)의 서로 다른 모든 유리수를 \\((q_n)_{n\\ge1}\\)로 열거하고 \\(\\mu=\\sum_{n\\ge1}2^{-n}\\delta_{q_n}\\)로 둔다. 지지의 Lebesgue 측도와 원자 집합의 Lebesgue 측도의 차를 구하라. 답은 정수로 입력하라.",
    "why": "유리수의 조밀성으로 지지는 전체 구간이고 원자 집합은 가산이므로 차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("royden",21,["me25.royden.ch21"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me25.royden.ch06.q01",
  "me25.royden.ch06.q02",
  "me25.royden.ch06.q03",
  "me25.royden.ch06.q04",
  "me25.royden.ch06.q05",
  "me25.royden.ch06.q06",
  "me25.royden.ch06.q07",
  "me25.royden.ch06.q08",
  "me25.royden.ch06.q09",
  "me25.royden.ch21.q01",
  "me25.royden.ch21.q02",
  "me25.royden.ch21.q03",
  "me25.royden.ch21.q04",
  "me25.royden.ch21.q05",
  "me25.royden.ch21.q06",
  "me25.royden.ch21.q07",
  "me25.royden.ch21.q08",
  "me25.royden.ch21.q09"
] });
