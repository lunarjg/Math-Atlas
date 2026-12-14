// Original bilingual chapter battles for rca.
'use strict';
MA.challenge.registerTopic("mt29.rudin.ch12",[
  {
    "id": "mt29.rudin.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^2+2\\)의 닫힌 단위원판에서 최대 절댓값은?",
    "why": "삼각부등식으로 3 이하이고 \\(z=1\\)에서 달성한다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt29.rudin.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 정칙인 \\(f\\)가 \\(f(0)=0\\), \\(|f|\\le 1\\)을 만족한다. \\(|f(1/2)|\\)의 최적 상계는?",
    "why": "슈바르츠 보조정리로 \\(1/2\\) 이하이며 항등함수가 달성한다.",
    "choices": [
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(3/4\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt29.rudin.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면 전체에서 정칙인 비상수 함수이면서 실수축의 모든 점에서 절댓값이 \\(1\\)인 것은?",
    "why": "실수 \\(x\\)에 대해 \\(|e^{ix}|=1\\)이지만 \\(|e^{i(x+iy)}|=e^{-y}\\)이다. 직선 위에서 절댓값이 일정하다는 조건은 내부에서 최댓값을 달성한다는 조건과 다르다.",
    "choices": [
      "\\(e^z\\)",
      "\\(z\\)",
      "\\(1\\)",
      "\\(e^{iz}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt29.rudin.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\log\\max_{|z|\\le1}|e^{z^2-2z}|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "최대절댓값 원리에 의해 단위원만 보면 된다. \\(z=e^{i\\theta}\\)에서 \\(c=\\cos\\theta\\)로 두면 절댓값의 로그는 \\(\\cos(2\\theta)-2\\cos\\theta=2c^2-2c-1\\)이다. 볼록 이차함수이므로 \\([-1,1]\\)의 끝점에서 최댓값을 가지며, 큰 값은 \\(c=-1\\)에서의 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mt29.rudin.ch12.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 열린집합에서 정칙인 비상수 함수의 절댓값은 내부 국소 최댓값을 가질 수 없다.",
    "why": "강한 최대절댓값 원리이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt29.rudin.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판의 정칙 자기 사상 \\(f\\)가 \\(f(0)=1/2\\), \\(f(1/2)=0\\)을 만족한다. 가능한 함수는?",
    "why": "\\(g=(1/2-f)/(1-f/2)\\)는 원점을 고정하고 \\(g(1/2)=1/2\\)이다. 슈바르츠 등호 조건으로 \\(g(z)=z\\)이다. \\(f\\)에 대해 풀면 보기의 원판 자기동형을 얻으며, 이 사상은 실제로 주어진 조건을 만족한다.",
    "choices": [
      "\\((1/2-z)/(1-z/2)\\)",
      "\\(1/2-z\\)",
      "\\((1/2-z)/(1+z/2)\\)",
      "\\(1/2-2z^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt29.rudin.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(1<|z|<4\\)에서 정칙이고 폐포에서 연속인 \\(f\\)가 \\(|z|=1\\), \\(|z|=4\\)에서 각각 \\(|f|\\le 2,32\\)를 만족한다. \\(|z|=2\\)에서의 최적 상계는?",
    "why": "\\(f/z^2\\)는 양쪽 경계에서 2 이하이므로 내부에서도 그렇다. \\(f=2z^2\\)가 달성한다.",
    "choices": [
      "\\(4\\)",
      "\\(6\\)",
      "\\(8\\)",
      "\\(16\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt29.rudin.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 영점이 없는 정칙함수 \\(f\\)가 \\(f(0)=1\\), \\(|f|\\le e^2\\)를 만족한다. 이러한 함수들의 \\(|f(1/2)|\\)의 하한을 \\(m\\)이라 할 때 \\(-\\log m\\)을 구하라. 답은 정수로 입력하라.",
    "why": "음이 아닌 조화함수 \\(u=2-\\log|f|\\)는 \\(u(0)=2\\)를 만족한다. 하르나크 부등식으로 \\(u(1/2)\\le6\\)이므로 \\(|f(1/2)|\\ge e^{-4}\\)이다. 분수 \\((1+z)/(1-z)\\)의 실수부가 원판에서 양수이므로 \\(f(z)=\\exp(2-2(1+z)/(1-z))\\)는 조건을 만족하고 \\(e^{-4}\\)를 달성한다. 따라서 \\(-\\log m=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "mt29.rudin.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)는 우반평면에서 정칙이고 그 폐포에서 연속이다. 모든 실수 \\(y\\)에 대해 \\(|f(iy)|\\le5\\)이고, 어떤 상수 \\(C>0\\)에 대해 우반평면에서 \\(|f(z)|\\le C(1+|z|)\\)라 하자. \\(|f(1)|\\)의 가능한 최댓값은? 답은 정수로 입력하라.",
    "why": "\\(\\varepsilon>0\\)에 대해 \\(f(z)/(1+\\varepsilon z)^2\\)의 허수축 위 절댓값은 \\(5\\) 이하이다. 반지름 \\(R\\)인 오른쪽 반원에서는 \\(C(1+R)/(1+\\varepsilon^2R^2)\\) 이하이며 이 상계는 영으로 간다. 큰 반원판에 최대절댓값 원리를 적용한 뒤 \\(\\varepsilon\\downarrow0\\)으로 보내면 \\(|f(1)|\\le5\\)이다. 상수함수 \\(5\\)가 달성한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("rca",12,["mt29.rudin.ch12"]);
MA.challenge.registerTopic("mt29.rudin.ch13",[
  {
    "id": "mt29.rudin.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K=\\{z:|z|\\le1\\}\\)에서 \\(1/(2-z)\\)를 균등 근사하는 다항식열은?",
    "why": "기하급수 전개이며 비율의 절댓값은 최대 \\(1/2\\)이다.",
    "choices": [
      "\\(\\sum_{k=0}^n z^k/2^{k+1}\\)",
      "\\(\\sum_{k=0}^n z^k/2^k\\)",
      "\\(\\sum_{k=0}^n (-z)^k/2^{k+1}\\)",
      "\\(\\sum_{k=0}^n z^k\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt29.rudin.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K=\\{z:1\\le |z|\\le2\\}\\)에서 모든 근방 정칙함수의 Runge 근사에 충분한 유한 극점 집합은? 무한대 극점은 다항식 부분으로 허용한다.",
    "why": "여집합의 유일한 유계 연결성분인 \\(|z|<1\\)에 극점 하나가 필요하며 0이면 충분하다.",
    "choices": [
      "\\(\\{3\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{4,5\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt29.rudin.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원 위에서 \\(1/z\\)를 다항식으로 균등 근사할 수 없는 이유는?",
    "why": "다항식의 원주 적분은 0이지만 \\(1/z\\)의 적분은 \\(2\\pi i\\)이며 균등수렴은 적분과 교환된다.",
    "choices": [
      "다항식은 모두 유계이다.",
      "단위원은 콤팩트하지 않다.",
      "원주 적분이 일치할 수 없다.",
      "유리함수는 연속이 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "mt29.rudin.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로소인 세 닫힌 원판의 합집합을 \\(K\\)라 하자. 모든 근방 정칙함수를 Runge 근사하기 위해 필요한 유한 극점 위치의 최소 개수는? 다항식은 허용한다. 답은 정수로 입력하라.",
    "why": "여집합이 연결되어 유계 연결성분이 없다. 따라서 다항식만으로 충분하다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "mt29.rudin.ch13.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 집합의 근방에서 정칙인 함수는 그 집합에 극점이 없는 유리함수로 균등 근사할 수 있다.",
    "why": "Runge 정리이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt29.rudin.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{|z|=1\\}\\), \\(f(z)=1/z^2\\)라 하자. 다항식 부분의 차수에 제한을 두지 않을 때 \\(K\\) 위에서 \\(f\\)를 유리함수로 균등 근사하기에 충분한 유한 극점 집합은?",
    "why": "\\(f\\)의 원주 적분은 영이지만, 양의 방향으로 \\(\\int_K zf(z)\\,dz=2\\pi i\\)이다. 모든 극점이 원판 밖에 있는 근사함수의 가중 적분은 영이므로 균등수렴이 불가능하다. 허용점 \\(1/2\\)은 원 안에 있으므로 Runge 정리로 충분하다.",
    "choices": [
      "\\(\\{2\\}\\)",
      "\\(\\{-2,3\\}\\)",
      "\\(\\varnothing\\)",
      "\\(\\{1/2\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt29.rudin.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{|z|=1\\}\\)에서 \\(f(z)=z^{-2}+z\\)를 근사하는 다항식의 최소 균등 오차는?",
    "why": "오차에 \\(z^2\\)를 곱하면 원점에서 값이 1인 다항식이 된다. 최대절댓값 원리로 오차는 1 이상이고 \\(p=z\\)가 달성한다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt29.rudin.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 위의 \\(f(z)=3z^{-1}+4z\\)를 원 위에 극점이 없는 짝유리함수 \\(r\\)로 근사할 때 최소 균등 오차는? 답은 정수로 입력하라.",
    "why": "단위원의 각 점 \\(z\\)에서 \\(r(z)=r(-z)\\), \\(f(-z)=-f(z)\\)이다. 두 오차의 차는 \\(2f(z)\\)이므로 적어도 한 오차의 절댓값은 \\(|f(z)|\\) 이상이다. \\(|f(1)|=7\\)에서 하계 \\(7\\)을 얻고, \\(r=0\\)은 삼각부등식에 의해 이 하계를 달성한다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "mt29.rudin.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{1\\le |z|\\le 2\\}\\)에서 \\(f(z)=1/(z-1/2)\\)를 \\(\\sum_{j=1}^N a_j z^{-j}\\)로 근사한다. 로랑 급수 절단 \\(a_j=2^{1-j}\\)을 사용할 때 균등 오차가 \\(1/16\\) 미만이 되는 최소 양의 정수 \\(N\\)은?",
    "why": "꼬리의 절댓값은 \\(2^{1-N}\\) 이하이고 \\(z=1\\)에서 달성된다. 따라서 \\(N>5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("rca",13,["mt29.rudin.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt29.rudin.ch12.q01",
  "mt29.rudin.ch12.q02",
  "mt29.rudin.ch12.q03",
  "mt29.rudin.ch12.q04",
  "mt29.rudin.ch12.q05",
  "mt29.rudin.ch12.q06",
  "mt29.rudin.ch12.q07",
  "mt29.rudin.ch12.q08",
  "mt29.rudin.ch12.q09",
  "mt29.rudin.ch13.q01",
  "mt29.rudin.ch13.q02",
  "mt29.rudin.ch13.q03",
  "mt29.rudin.ch13.q04",
  "mt29.rudin.ch13.q05",
  "mt29.rudin.ch13.q06",
  "mt29.rudin.ch13.q07",
  "mt29.rudin.ch13.q08",
  "mt29.rudin.ch13.q09"
] });
