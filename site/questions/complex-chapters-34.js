// Original bilingual chapter battles for freitag1.
'use strict';
MA.challenge.registerTopic("cx34.freitag.ch04",[
  {
    "id": "cx34.freitag.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(P(z)=\\prod_{n=1}^{\\infty}(1+z/2^n)\\)의 영점은?",
    "why": "임의의 콤팩트 집합에서 \\(\\sum |z|/2^n\\)이 균등 수렴하므로 곱은 정칙이고 인자의 영점 이외에서는 0이 아니다.",
    "choices": [
      "\\(2^n\\)",
      "\\(-2^n\\)",
      "\\(-n\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx34.freitag.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sum_{n=1}^{\\infty}z^n/n^2\\)가 정칙함을 멱급수 정리로 보장하는 최대 열린 원판은?",
    "why": "근판정법에서 \\((n^{-2})^{1/n}\\to1\\)이므로 수렴반경은 1이다.",
    "choices": [
      "\\(|z|<1/2\\)",
      "\\(|z|<2\\)",
      "\\(|z|<1\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx34.freitag.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=\\sum_{n=1}^{\\infty}3z/(n(n+1))\\)일 때 \\(F^{\\prime}(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "망원급수 \\(\\sum 1/(n(n+1))=1\\)이므로 \\(F(z)=3z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx34.freitag.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f_n(z)=z^n\\)의 열린 단위원판에서의 수렴에 대한 옳은 설명은?",
    "why": "반지름 \\(r<1\\)인 닫힌 원판에서는 상한이 \\(r^n\\)이지만 열린 단위원판 전체에서는 상한이 1이다.",
    "choices": [
      "콤팩트 균등 수렴하지만 전체에서 균등 수렴하지 않는다.",
      "전체에서 균등 수렴한다.",
      "점별 수렴하지 않는다.",
      "극한은 상수 1이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "cx34.freitag.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G(z)=\\prod_{n=1}^{\\infty}(1+z^2/4^n)\\)의 \\(z^2\\) 계수에 12를 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "곱은 콤팩트 균등 수렴한다. 해당 계수는 \\(\\sum 4^{-n}=1/3\\)이므로 답은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx34.freitag.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H(z)=\\prod_{n=1}^{\\infty}(1-z/n)e^{z/n}\\)에 대한 옳은 설명은?",
    "why": "각 인자는 콤팩트 집합에서 \\(1+O(n^{-2})\\)이고 지수 인자는 영점이 없다. 따라서 양의 정수에서만 단순 영점을 갖는 전해석 함수이다.",
    "choices": [
      "곱은 모든 점에서 0이다.",
      "원점에서 극을 갖는다.",
      "모든 정수에서 이중 영점을 갖는다.",
      "양의 정수에서만 단순 영점을 갖는다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cx34.freitag.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(z)=\\sum_{n\\ge1}(1/(z-n)+1/n)\\)를 유리형 함수로 보자. 극을 피하는 곳에서 계산한 \\(F(z+1)-F(z)\\)의 유리형 연장은?",
    "why": "보정된 합항은 극 밖의 콤팩트 집합에서 \\(O(n^{-2})\\)이다. 같은 절단 차수 \\(N\\)의 두 유한합을 빼면 보정항이 소거되고 나머지가 망원합 \\(1/z-1/(z-N)\\)이 된다. 극한은 \\(1/z\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1/z\\)",
      "\\(-1/z\\)",
      "\\(1/(z-1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx34.freitag.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P(z)=\\prod_{n=1}^{\\infty}(1-z/3^n)\\)일 때 \\(208[z^2]P(z)\\)를 구하라. \\([z^2]\\)는 Taylor 계수를 뜻한다. 답은 정수로 입력하라.",
    "why": "콤팩트 균등 수렴으로 유한곱의 계수 극한을 취한다. 계수는 \\(((\\sum 3^{-n})^2-\\sum 9^{-n})/2=(1/4-1/8)/2=1/16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "cx34.freitag.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 인자가 전해석이고 어디서도 0이 아니며 그 유한곱이 콤팩트 균등 수렴하면, 극한도 반드시 어디서도 0이 아니다.",
    "why": "모든 인자를 상수 \\(1/2\\)로 두면 유한곱은 \\(2^{-N}\\)이고 극한은 항등적으로 0이다. Hurwitz 정리는 이 경우를 배제하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("freitag1",4,["cx34.freitag.ch04"]);
MA.challenge.registerTopic("cx34.freitag.ch07",[
  {
    "id": "cx34.freitag.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sum_{n=1}^{\\infty}n^{-(s+2)}\\)의 절대수렴 영역은?",
    "why": "절댓값 급수는 \\(\\sum n^{-(\\operatorname{Re}s+2)}\\)이므로 지수가 1보다 커야 한다.",
    "choices": [
      "\\(\\operatorname{Re}s>-1\\)",
      "\\(\\operatorname{Re}s>0\\)",
      "\\(\\operatorname{Re}s\\ge-1\\)",
      "\\(\\operatorname{Re}s>2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx34.freitag.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Re}s>1\\)에서 \\((1-5^{-s})\\zeta(s)\\)의 Dirichlet 급수에 계수가 0이 아닌 항의 인덱스는?",
    "why": "\\(5^{-s}\\zeta(s)\\)는 5의 배수에 해당하는 항을 정확히 제거한다.",
    "choices": [
      "5의 배수",
      "소수만",
      "5로 나누어떨어지지 않는 양의 정수",
      "5의 거듭제곱"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx34.freitag.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\zeta(s)^2\\)의 절대수렴 Dirichlet 급수에서 \\(72^{-s}\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "계수는 양의 약수 개수이다. \\(72=2^3 3^2\\)이므로 \\((3+1)(2+1)=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "cx34.freitag.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\prod_p(1+p^{-s})\\)를 \\(\\operatorname{Re}s>1\\)에서 전개하면 어떤 계수가 나오는가?",
    "why": "각 소수는 최대 한 번 선택되므로 제곱인수가 없는 양의 정수에만 계수 1이 붙는다.",
    "choices": [
      "모든 양의 정수에서 1",
      "소수에서만 1",
      "완전제곱수에서만 1",
      "제곱인수가 없는 양의 정수에서만 1"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx34.freitag.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D(s)=(1+2^{-s}+2\\cdot4^{-s})(1+3^{-s})\\)에서 \\(12^{-s}\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "12를 만드는 유일한 인덱스 곱은 \\(4\\cdot3\\)이므로 계수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx34.freitag.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D(s)=\\sum_{n\\ge1}(-1)^{n-1}n^{-s}\\)에 대한 옳은 설명은?",
    "why": "교대 부호의 부분합이 유계이고 부분합 공식에서 \\(\\int_1^\\infty x^{-\\operatorname{Re}s-1}dx\\)가 수렴하므로 우반평면 \\(\\operatorname{Re}s>0\\)에서 콤팩트 균등 수렴한다. 절대수렴은 \\(\\operatorname{Re}s>1\\)에서만 성립한다.",
    "choices": [
      "실수부가 양수이면 항상 절대수렴한다.",
      "실수부가 양수인 영역에서 정칙이며 실수부가 1 이하인 부분에서는 절대수렴하지 않는다.",
      "실수부가 1 이하이면 항상 발산한다.",
      "모든 복소수에서 급수가 수렴한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx34.freitag.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "보정 Euler 곱 \\(E(s)=\\prod_p\\frac{1-2p^{-s}}{(1-p^{-s})^2}\\)의 반평면 \\(\\operatorname{Re}s>1/2\\)에서 옳은 설명은?",
    "why": "\\(x=p^{-s}\\)로 두면 인자에서 \\(1\\)을 뺀 값은 \\(-x^2/(1-x)^2\\)이므로, \\(\\operatorname{Re}s\\ge\\sigma>1/2\\)에서 \\(O(p^{-2\\sigma})\\)이다. 따라서 곱은 콤팩트 균등 수렴하며 영점은 인자의 영점뿐이다. \\(2p^{-s}=1\\)의 실수부는 \\(\\log2/\\log p\\)이고 이것이 \\(1/2\\)보다 큰 것은 \\(p=2,3\\)이다.",
    "choices": [
      "정칙이며 영점의 실수부는 \\(1\\) 또는 \\(\\log2/\\log3\\)뿐이고 둘 다 나타난다.",
      "정칙이며 영점의 실수부는 \\(1\\)뿐이다.",
      "정칙이며 영점이 없다.",
      "\\(s=1\\)에서 극을 갖는다."
    ],
    "answerIndex": 0
  },
  {
    "id": "cx34.freitag.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Re}s>1\\)에서 \\(\\zeta(s)^3/\\zeta(2s)\\)의 Dirichlet 급수 중 \\(36^{-s}\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "Euler 인자는 \\((1-x^2)/(1-x)^3=(1+x)/(1-x)^2\\)이며 \\(x=p^{-s}\\)이다. \\(x^2\\) 계수는 \\(3+2=5\\)이다. \\(36=2^2 3^2\\)이므로 계수는 25이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "cx34.freitag.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "절대수렴하는 Dirichlet 급수의 계수가 모두 음이 아닌 실수이면 그 절대수렴 영역에서 영점이 없다.",
    "why": "반례는 \\(1+4\\cdot2^{-s}\\)이다. 모든 복소수에서 절대수렴하지만 \\(s=2+i\\pi/\\log2\\)에서 두 항이 상쇄된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("freitag1",7,["cx34.freitag.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx34.freitag.ch04.q01",
  "cx34.freitag.ch04.q02",
  "cx34.freitag.ch04.q03",
  "cx34.freitag.ch04.q04",
  "cx34.freitag.ch04.q05",
  "cx34.freitag.ch04.q06",
  "cx34.freitag.ch04.q07",
  "cx34.freitag.ch04.q08",
  "cx34.freitag.ch04.q09",
  "cx34.freitag.ch07.q01",
  "cx34.freitag.ch07.q02",
  "cx34.freitag.ch07.q03",
  "cx34.freitag.ch07.q04",
  "cx34.freitag.ch07.q05",
  "cx34.freitag.ch07.q06",
  "cx34.freitag.ch07.q07",
  "cx34.freitag.ch07.q08",
  "cx34.freitag.ch07.q09"
] });
