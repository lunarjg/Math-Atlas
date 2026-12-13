// Original bilingual chapter battles for rca.
'use strict';
MA.challenge.registerTopic("m07.rca.ch02",[
  {
    "id": "m07.rca.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수선에서 유한 정칙 Borel 측도 \\(\\mu\\)와 Borel 집합 \\(E\\)가 주어졌다. 외정칙성을 나타내는 식은?",
    "why": "외정칙성은 집합을 포함하는 열린집합의 측도 하한으로 정의된다.",
    "choices": [
      "\\(\\sup_{U\\subset E,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\inf_{E\\subset U,\\ U\\text{ open}}\\mu(U)\\)",
      "\\(\\inf_{K\\subset E,\\ K\\text{ compact}}\\mu(K)\\)",
      "\\(\\mu(\\overline E)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "m07.rca.ch02.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mu=2\\delta_0+5\\delta_2\\)일 때 \\(\\mu([-1,2])\\)를 구하라. (정수 입력)",
    "why": "두 원자가 모두 닫힌 구간에 포함되므로 \\(2+5=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "m07.rca.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_c(\\mathbb R)\\) 위의 선형 범함수 중 양의 범함수는?",
    "why": "비음수 함수의 구간 적분은 비음수이다. 나머지는 적절한 비음수 범프 함수에서 음수가 된다.",
    "choices": [
      "\\(f(0)-f(1)\\)",
      "\\(-f(0)\\)",
      "\\(\\int_0^1 f(x)\\,dx\\)",
      "\\(f(1)-2f(0)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "m07.rca.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L(f)=\\int_0^2 2f(x)\\,dx\\)를 표현하는 정칙 Borel 측도의 전체 질량은? (정수 입력)",
    "why": "표현 측도는 구간에 제한된 Lebesgue 측도의 두 배이므로 질량은 \\(2\\cdot2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "m07.rca.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Lebesgue 측도에서 유계 Borel 집합의 측도는 항상 그 폐포의 측도와 같다.",
    "why": "\\(\\mathbb Q\\cap[0,1]\\)은 측도 0이지만 폐포는 측도 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "m07.rca.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선의 두 국소유한 정칙 Borel 측도가 모든 비음수 \\(f\\in C_c(\\mathbb R)\\)에 대해 같은 적분값을 갖는다. 반드시 성립하는 것은?",
    "why": "실수 함수의 양·음 부분과 복소 함수의 실·허수 부분으로 모든 시험함수에서 일치한다. Riesz 표현의 유일성으로 측도가 같다.",
    "choices": [
      "전체 질량만 같다.",
      "원자에서만 같다.",
      "열린집합에서는 다를 수 있다.",
      "모든 Borel 집합에서 같다."
    ],
    "answerIndex": 3
  },
  {
    "id": "m07.rca.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선의 유한 정칙 Borel 측도에서 \\(\\mu(E)=3\\)인 Borel 집합이 있다. 반드시 가능한 것은?",
    "why": "내정칙성과 외정칙성으로 각각 오차를 1/2 미만으로 선택하면 차집합의 측도는 1 미만이다.",
    "choices": [
      "콤팩트 \\(K\\subset E\\subset U\\) (열린 \\(U\\))로 \\(\\mu(U\\setminus K)<1\\)",
      "열린 \\(U=E\\)",
      "콤팩트 \\(K=E\\)",
      "\\(\\mu(\\partial E)=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "m07.rca.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 정칙 Borel 측도 \\(\\mu\\)가 \\([0,2]\\)에 지지되고 \\(\\int x\\,d\\mu=6\\), \\(\\int x^2\\,d\\mu=6\\), \\(\\int 1\\,d\\mu=6\\)이다. \\(\\mu(\\{1\\})\\)은? (정수 입력)",
    "why": "\\(\\int(x-1)^2d\\mu=0\\)이므로 비음수 피적분함수는 거의 어디서나 0이다. 따라서 모든 질량 6이 1에 집중된다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "m07.rca.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_c(\\mathbb R)\\) 위에서 \\(L(f)=\\int_{\\mathbb R}f(x)\\,dx\\)라 하자. \\(L\\)은 균등노름을 갖는 \\(C_0(\\mathbb R)\\) 위의 유계 선형 범함수로 연장되는가?",
    "why": "\\([-n,n]\\)에서 1이고 균등노름이 1인 음이 아닌 콤팩트 지지 연속함수를 고르면 적분은 적어도 \\(2n\\)이다. 따라서 균등노름에 대한 유계 연장은 불가능하다.",
    "choices": [
      "연장된다. 콤팩트 집합마다 적분이 유한하기 때문이다.",
      "연장되지 않는다. 균등노름이 1인 함수들의 적분이 임의로 커질 수 있기 때문이다.",
      "연장된다. \\(C_c(\\mathbb R)\\)가 조밀하면 모든 선형 범함수가 유계 연장을 갖기 때문이다.",
      "연장되지 않는다. 원래 범함수가 양이 아니기 때문이다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rca",2,["m07.rca.ch02"]);
MA.challenge.registerTopic("m07.rca.ch06",[
  {
    "id": "m07.rca.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\nu=3\\delta_0-2i\\delta_1\\)의 전체 전변동을 구하라. (정수 입력)",
    "why": "서로 다른 원자의 절댓값을 합하면 \\(3+2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "m07.rca.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(d\\nu=i\\,d\\lambda\\)이고 \\(\\lambda\\)는 영이 아닌 유한 양의 측도이다. 극분해 \\(d\\nu=h\\,d|\\nu|\\)에서 \\(h\\)는 전변동에 대해 거의 어디서나 무엇인가?",
    "why": "\\(|i|=1\\)이므로 \\(|\\nu|=\\lambda\\)이고 Radon–Nikodym 도함수는 \\(i\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(-i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "m07.rca.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 측도 \\(\\nu\\)와 가측집합 \\(A\\)에 대해 제한 측도 \\(\\nu_A(E)=\\nu(E\\cap A)\\)의 전변동은?",
    "why": "극분해의 밀도에 지시함수를 곱하면 전변동 밀도는 그 절댓값인 지시함수이다.",
    "choices": [
      "\\(|\\nu_A|(E)=|\\nu|(E\\cap A)\\)",
      "\\(|\\nu_A|(E)=|\\nu(E)|\\)",
      "\\(|\\nu_A|(E)=|\\nu|(A)\\)",
      "\\(|\\nu_A|(E)=|\\nu|(E\\cup A)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "m07.rca.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\nu=\\delta_0-\\delta_1\\)일 때 \\(\\nu(\\{0,1\\})\\)의 값을 구하라. (정수 입력)",
    "why": "측도의 값은 부호를 포함해 더하므로 \\(1-1=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "m07.rca.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 측도의 두 극분해 밀도는 전변동 영집합에서 서로 다를 수 있다.",
    "why": "Radon–Nikodym 도함수는 전변동에 관하여 거의 어디서나 유일하다. 영집합에서 단위원 값을 바꾸어도 적분은 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "m07.rca.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 양의 측도 \\(\\lambda\\)와 \\(g\\in L^1(\\lambda)\\)에 대해 \\(d\\nu=g\\,d\\lambda\\)라 하자. \\(d(\\nu-\\overline\\nu)=h\\,d|\\nu-\\overline\\nu|\\)이다. \\(\\operatorname{Im}g\\ne0\\)인 곳에서 거의 모든 점에 대해 \\(h\\)는 무엇인가? 여기서 \\(\\overline\\nu(E)=\\overline{\\nu(E)}\\)이다.",
    "why": "\\(\\nu-\\overline\\nu\\)의 밀도는 \\(2i\\operatorname{Im}g\\), 그 전변동의 밀도는 \\(2|\\operatorname{Im}g|\\)이다. 이 둘을 나누면 답을 얻는다.",
    "choices": [
      "\\(g/|g|\\)",
      "\\(i\\)",
      "\\(\\operatorname{sgn}(\\operatorname{Im}g)\\)",
      "\\(i\\operatorname{sgn}(\\operatorname{Im}g)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "m07.rca.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 측도 \\(\\nu,\\eta\\)의 전변동이 서로 특이하다. 반드시 성립하는 것은?",
    "why": "서로소 가측 지지집합에 제한하면 합의 전변동은 각각의 전변동과 일치한다. 두 제한을 더하면 원하는 측도 등식이 된다.",
    "choices": [
      "\\(\\nu+\\eta=0\\)",
      "\\(|\\nu+\\eta|=|\\nu|+|\\eta|\\)",
      "\\(|\\nu|=|\\eta|\\)",
      "\\(|\\nu+\\eta|=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "m07.rca.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,3]\\) 위에서 \\(d\\nu=(3+4i)\\mathbf1_{[0,2]}\\,dx-3\\mathbf1_{[1,3]}\\,dx\\)이고 \\(\\eta=2\\delta_1\\)이다. \\(|\\nu+\\eta|([0,3])\\)을 정수로 입력하라.",
    "why": "길이 1인 세 구간에서 합쳐진 밀도의 절댓값은 차례로 \\(5,4,3\\)이다. 원자 질량은 이 연속 부분과 서로 특이하므로 \\(2\\)를 더해 \\(14\\)를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "m07.rca.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(|\\nu+\\eta|=|\\nu|+|\\eta|\\)가 측도 등식으로 성립하지만 두 전변동이 서로 특이하지 않은 예는?",
    "why": "같은 원자에서 양의 실수 방향으로 더하면 상쇄가 없지만 두 전변동은 같은 원자에 집중된다. 다른 선택지는 상쇄가 있거나 서로 특이하다.",
    "choices": [
      "\\(\\nu=\\delta_0,\\eta=-\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=i\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=2\\delta_0\\)",
      "\\(\\nu=\\delta_0,\\eta=\\delta_1\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("rca",6,["m07.rca.ch06"]);
