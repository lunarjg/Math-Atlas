// Original bilingual chapter battles for gamelin.
'use strict';
MA.challenge.registerTopic("cx37.gamelin.ch12",[
  {
    "id": "cx37.gamelin.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "현 거리 \\(\\chi(z,w)=|z-w|/(\\sqrt{1+|z|^2}\\sqrt{1+|w|^2})\\)에서 \\(\\chi(0,\\infty)\\)는?",
    "why": "\\(w\\to\\infty\\)로 보내면 1이다.",
    "choices": [
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx37.gamelin.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(f_n(z)=n+z\\)의 구면 국소균등 극한은?",
    "why": "\\(|f_n|\\ge n-1\\)이므로 무한대로 균등 수렴한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\infty\\)",
      "\\(z\\)",
      "극한 없음"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx37.gamelin.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 \\(f_n(z)=1/(z-1/n)\\)의 구면 국소균등 극한은?",
    "why": "역수 함수는 현 거리의 등거리사상이고 \\(z-1/n\\to z\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\infty\\)",
      "\\(z\\)",
      "\\(1/z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx37.gamelin.ch12.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규화된 현 거리 \\(\\chi(z,\\infty)=1/\\sqrt{1+|z|^2}\\)에서 \\(\\chi(2i,\\infty)^{-2}\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(1+|2i|^2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "cx37.gamelin.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=z^3\\)의 구면 미분 \\(f^\\#=|f'|/(1+|f|^2)\\)에 대해 \\(2f^\\#(1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(f^\\#(1)=3/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx37.gamelin.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(f_n(z)=nz\\)인 족이 원점에서 정규가 아닌 이유는?",
    "why": "\\(f_n^\\#(0)=n\\)이므로 Marty 정리의 국소 유계 조건을 위반한다.",
    "choices": [
      "원점에서 구면 미분이 유계가 아니다",
      "모든 함수에 극점이 있다",
      "함수가 두 값을 생략한다",
      "원판이 콤팩트하지 않다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx37.gamelin.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 영역에서 유리형 함수열이 구면 국소균등하게 상수 아닌 함수 \\(f\\)로 수렴한다. \\(f\\)가 유한한 닫힌 원판에서 반드시 성립하는 것은?",
    "why": "극한이 유계이므로 충분히 큰 항은 극점이 없고 유클리드 거리로도 균등 수렴한다.",
    "choices": [
      "모든 항이 극점이 없다",
      "모든 항의 영점 수가 같다",
      "충분히 큰 항은 유클리드 균등 수렴한다",
      "극한은 상수이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx37.gamelin.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f_n(z)=(z^2-1/n)/(z^3)\\)의 \\(0<|z|<2\\)에서의 극한을 원점까지 유리형으로 연장한다. 극한의 원점 차수에서 각 항의 원점 차수를 뺀 값을 구하라. 영점 차수는 양수, 극점 차수는 음수이다. 답은 정수로 입력하라.",
    "why": "극한은 \\(1/z\\)로 차수 -1이고 각 항은 차수 -3이므로 차이는 2이다. 원점을 포함한 구면 균등 수렴은 주장하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx37.gamelin.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영역에서 유리형 함수들이 서로 다른 두 고정된 구면 값을 생략하면 반드시 정규족이다.",
    "why": "단위원판에서 \\(f_n(z)=e^{nz}\\)는 \\(0\\)과 \\(\\infty\\)를 생략한다. 그러나 \\(n\\ge 2\\)에서 \\(1/n\\to 0\\)인데도 \\(f_n(1/n)=e\\)와 \\(f_n(0)=1\\)의 현 거리는 일정한 양수이므로, 이 족은 원점에서 구면 등연속이 아니어서 정규가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gamelin",12,["cx37.gamelin.ch12"]);
MA.challenge.registerTopic("cx37.gamelin.ch14",[
  {
    "id": "cx37.gamelin.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "감마 함수 \\(\\Gamma(z+1)=z\\Gamma(z)\\)와 \\(\\Gamma(1)=1\\)에서 \\(\\Gamma(5)\\)는?",
    "why": "\\(4!=24\\)이다.",
    "choices": [
      "\\(5\\)",
      "\\(24\\)",
      "\\(120\\)",
      "\\(4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx37.gamelin.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "급수 \\(\\zeta(s)=\\sum_{n=1}^\\infty n^{-s}\\)가 절대 수렴하는 정확한 영역은?",
    "why": "절댓값 급수는 지수 \\(\\operatorname{Re}s\\)인 p급수이다.",
    "choices": [
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge1\\)",
      "\\(|s|>1\\)",
      "\\(\\operatorname{Re}s>1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx37.gamelin.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "베타 함수 \\(B(a,b)=\\int_0^1 t^{a-1}(1-t)^{b-1}dt\\)에서 \\(B(2,3)\\)은?",
    "why": "적분하면 \\(1/2-2/3+1/4=1/12\\)이다.",
    "choices": [
      "\\(1/12\\)",
      "\\(1/6\\)",
      "\\(1/4\\)",
      "\\(1/3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx37.gamelin.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Gamma(z)\\)의 \\(z=-3\\)에서의 유수를 6배 한 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\Gamma(z)=\\Gamma(z+4)/(z(z+1)(z+2)(z+3))\\)이므로 유수는 \\(1/(-3\\cdot(-2)\\cdot(-1))=-1/6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "cx37.gamelin.ch14.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 제타 함수의 오일러 곱에서 \\(s=2\\)이고 소수가 \\(2\\)일 때, 해당 인자 \\((1-2^{-s})^{-1}\\)에 \\(3\\)을 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "해당 인자는 \\((1-2^{-2})^{-1}=(3/4)^{-1}=4/3\\)이므로 \\(3\\)을 곱하면 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx37.gamelin.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(z)=\\Gamma(z)\\sin(\\pi z)\\)의 \\(z=-2\\)에서의 유리형 연장에 대한 설명으로 옳은 것은?",
    "why": "반사 공식으로 \\(F(z)=\\pi/\\Gamma(1-z)\\)이고 \\(\\Gamma(3)=2\\)이므로 제거 후 값은 \\(\\pi/2\\)이다.",
    "choices": [
      "단순 극점",
      "단순 영점",
      "제거 가능하며 값은 \\(\\pi/2\\)",
      "제거 가능하며 값은 \\(-\\pi/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx37.gamelin.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P_N(z)=\\prod_{n=1}^N(1-z^2/n^2)\\)의 극한에 관한 옳은 설명은?",
    "why": "콤팩트 집합에서 \\(\\sum |z|^2/n^2\\)가 균등 수렴한다. 따라서 곱은 국소균등 수렴하고, 사인 곱 공식에 의해 극한은 \\(\\sin(\\pi z)/(\\pi z)\\)의 제거 가능한 연장이다.",
    "choices": [
      "원점에서 극점이 생긴다",
      "극한은 전해석 함수이며 원점 값은 1이다",
      "극한은 항등적으로 0이다",
      "극한은 모든 정수에서 영점을 갖는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx37.gamelin.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H(z)=\\Gamma(z)/\\Gamma(2z)\\)를 유리형으로 연장한다. \\(z=-1/2\\)에서의 차수에서 \\(z=-1\\)에서의 차수를 뺀 값을 구하라. 영점은 양수, 극점은 음수로 센다. 답은 정수로 입력하라.",
    "why": "감마 함수는 영점이 없고 비양의 정수에서 단순 극점을 갖는다. 첫 점에서는 분모만 단순 극점이므로 차수 1, 둘째 점에서는 두 단순 극점이 상쇄되어 차수 0이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx37.gamelin.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "감마 함수의 함수 방정식 \\(F(z+1)=zF(z)\\)과 \\(F(1)=1\\)만으로 유리형 함수 \\(F\\)가 유일하게 결정된다.",
    "why": "\\(F(z)=e^{2\\pi iz}\\Gamma(z)\\)도 두 조건을 만족하지만 감마 함수와 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gamelin",14,["cx37.gamelin.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx37.gamelin.ch12.q01",
  "cx37.gamelin.ch12.q02",
  "cx37.gamelin.ch12.q03",
  "cx37.gamelin.ch12.q04",
  "cx37.gamelin.ch12.q05",
  "cx37.gamelin.ch12.q06",
  "cx37.gamelin.ch12.q07",
  "cx37.gamelin.ch12.q08",
  "cx37.gamelin.ch12.q09",
  "cx37.gamelin.ch14.q01",
  "cx37.gamelin.ch14.q02",
  "cx37.gamelin.ch14.q03",
  "cx37.gamelin.ch14.q04",
  "cx37.gamelin.ch14.q05",
  "cx37.gamelin.ch14.q06",
  "cx37.gamelin.ch14.q07",
  "cx37.gamelin.ch14.q08",
  "cx37.gamelin.ch14.q09"
] });
