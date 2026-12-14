// Original bilingual chapter battles for lang-ca.
'use strict';
MA.challenge.registerTopic("cx43.lang.ch14",[
  {
    "id": "cx43.lang.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "격자 \\(\\Lambda=\\mathbb Z+2i\\mathbb Z\\)에서 다음 중 격자 원소는?",
    "why": "실수부는 정수, 허수부는 짝수 정수여야 한다.",
    "choices": [
      "\\(i\\)",
      "\\(3-4i\\)",
      "\\(1/2\\)",
      "\\(2+3i\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx43.lang.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "극이 없는 타원함수는 어떤 함수인가?",
    "why": "기본 평행사변형에서 유계이고 주기성으로 전평면에서 유계이므로 Liouville 정리를 적용한다.",
    "choices": [
      "일차함수",
      "비상수 지수함수",
      "상수함수",
      "임의의 다항함수"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx43.lang.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Weierstrass 함수 \\(\\wp\\)의 도함수 \\(\\wp'\\)의 대칭성은?",
    "why": "\\(\\wp\\)는 짝함수이므로 그 도함수는 홀함수이다.",
    "choices": [
      "홀함수",
      "짝함수",
      "둘 다 아님",
      "항상 상수"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx43.lang.ch14.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\omega_1,\\omega_2\\)가 \\(\\mathbb R\\) 위에서 선형독립이고 \\(\\Lambda=\\mathbb Z\\omega_1+\\mathbb Z\\omega_2\\)라 하자. \\(\\mathbb C/\\Lambda\\)에서 \\(2h=0\\)을 만족하는 영이 아닌 원소 \\(h\\)는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(a,b\\in\\{0,1\\}\\)에 대해 \\((a\\omega_1+b\\omega_2)/2\\)가 각 원소의 대표가 된다. 네 대표 중 정확히 세 개가 영이 아닌 원소를 준다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx43.lang.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "주기격자를 법으로 하여 타원함수의 극은 정확히 두 개이며 차수가 각각 2, 3이다. 영점의 총 중복도는? 답은 정수로 입력하라.",
    "why": "편각 원리에서 마주 보는 변의 적분이 상쇄되어 영점과 극의 총 차수가 같다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "cx43.lang.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기본영역에서 정확히 단순극 하나와 이중극 하나를 갖는 타원함수의 단순극 유수가 4이다. 이중극의 Laurent 전개에서 반드시 성립하는 것은?",
    "why": "경계 적분이 상쇄되므로 유수의 합은 0이다. 이중극의 최고차 계수는 0이 아니어야 하지만 유수는 별개이다.",
    "choices": [
      "\\(a_{-2}=-4\\)",
      "\\(a_{-1}=0\\)",
      "\\(a_{-2}=4\\)",
      "\\(a_{-1}=-4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx43.lang.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자에 대한 비상수 짝 타원함수 \\(f\\)가 원점에서만 극을 갖고 그 차수가 2이다(격자를 법으로 하여). 반드시 성립하는 것은?",
    "why": "최고차 계수를 맞춰 \\(a\\wp\\)를 빼면 짝대칭으로 단순극 항도 없고, 남은 함수는 정칙 타원함수이므로 상수이다.",
    "choices": [
      "\\(f=\\wp'\\)",
      "\\(f=a\\wp+b\\), \\(a\\ne0\\)",
      "\\(f=\\wp^2\\)",
      "\\(f\\)는 상수이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx43.lang.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T=\\mathbb C/\\Lambda\\)를 복소 토러스, \\(\\wp\\)를 그 Weierstrass 함수라 하자. 유한한 값 \\(w\\)가 \\(\\wp:T\\to\\mathbb P^1\\)에서 서로 다른 원상을 두 개 갖는다. \\(\\wp(3z)=w\\)를 만족하는 서로 다른 \\(z\\in T\\)는 몇 개인가? 답은 정수로 입력하라.",
    "why": "토러스에서 \\(3\\)배 사상은 전사이고 핵 \\((\\tfrac13\\Lambda)/\\Lambda\\)의 원소 수는 \\(9\\)이다. 따라서 \\(\\wp\\)에 대한 \\(w\\)의 두 원상은 \\(3\\)배 사상에서 원상을 각각 아홉 개씩 가지므로 서로 다른 해는 \\(18\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "cx43.lang.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 \\(\\Lambda\\)에 대한 비상수 타원함수 \\(f\\)가 \\(f(z+\\omega/2)=-f(z)\\)를 만족하면, \\(\\omega\\in\\Lambda\\setminus2\\Lambda\\)일 때 기본영역의 극의 총 차수는 짝수이다.",
    "why": "반주기 평행이동은 토러스에서 고정점 없는 대합이며 극을 같은 차수의 쌍으로 묶는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("lang-ca",14,["cx43.lang.ch14"]);
MA.challenge.registerTopic("cx43.lang.ch16",[
  {
    "id": "cx43.lang.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Re}s>1\\)에서 \\(\\zeta(s)\\)의 Euler 곱은?",
    "why": "소인수분해의 유일성과 절대수렴으로 각 소수의 기하급수를 곱한다.",
    "choices": [
      "\\(\\prod_p(1-p^{-s})\\)",
      "\\(\\prod_p(1+p^{-s})\\)",
      "\\(\\prod_p(1-p^{-s})^{-1}\\)",
      "\\(\\sum_p p^{-s}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx43.lang.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(\\sigma>1\\)에서 \\(\\zeta(\\sigma)=\\sum_{n\\ge1}n^{-\\sigma}\\)에 적분판정법을 적용해 얻는 경계는?",
    "why": "\\(x^{-\\sigma}\\)는 감소함수이다. 구간의 왼쪽 끝점에서 높이를 잡은 직사각형으로 \\(\\int_1^\\infty x^{-\\sigma}dx\\le\\zeta(\\sigma)\\), 오른쪽 끝점으로 \\(\\zeta(\\sigma)-1\\le\\int_1^\\infty x^{-\\sigma}dx\\)를 얻는다. 적분값은 \\(1/(\\sigma-1)\\)이다.",
    "choices": [
      "\\(\\frac1{\\sigma-1}\\le\\zeta(\\sigma)\\le 1+\\frac1{\\sigma-1}\\)",
      "\\(\\frac1{\\sigma}\\le\\zeta(\\sigma)\\le 1+\\frac1{\\sigma}\\)",
      "\\(\\zeta(\\sigma)\\le\\frac1{\\sigma-1}\\)",
      "\\(\\zeta(\\sigma)\\ge 2+\\frac1{\\sigma-1}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx43.lang.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(-\\zeta'(s)/\\zeta(s)=\\sum_{n\\ge1}a_n n^{-s}\\)에서 \\(a_{12}\\)는? (\\(\\operatorname{Re}s>1\\))",
    "why": "계수는 von Mangoldt 함수이며 12는 소수의 거듭제곱이 아니다.",
    "choices": [
      "\\(\\log 12\\)",
      "\\(\\log 2\\)",
      "\\(\\log 3\\)",
      "\\(0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx43.lang.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\psi(x)=\\sum_{n\\le x}\\Lambda(n)\\)라 하자. \\(\\exp(\\psi(6))\\)은? 답은 정수로 입력하라.",
    "why": "소수 거듭제곱 2, 3, 4, 5가 기여하므로 \\(2\\cdot3\\cdot2\\cdot5=60\\).",
    "written": {
      "type": "integer",
      "expected": "60"
    }
  },
  {
    "id": "cx43.lang.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Re}s>1\\)에서 \\(1/\\zeta(s)=\\sum_{n\\ge1}b_n n^{-s}\\)로 전개할 때 \\(b_{30}\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Euler 곱의 역수는 \\(\\prod_p(1-p^{-s})\\)이다. \\(30=2\\cdot3\\cdot5\\)에는 제곱 소인수가 없으므로 계수는 \\((-1)^3=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "cx43.lang.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(t\\ne0\\)이고 \\(\\zeta(1+it)\\)가 영점이라고 가정하자. \\(3+4\\cos u+\\cos 2u\\ge0\\)에서 얻는 \\(|\\zeta(\\sigma)|^3|\\zeta(\\sigma+it)|^4|\\zeta(\\sigma+2it)|\\ge1\\)을 \\(\\sigma\\downarrow1\\)에 적용하면?",
    "why": "첫 인자는 \\(O((\\sigma-1)^{-3})\\), 둘째는 \\(O((\\sigma-1)^4)\\), 셋째는 유계이므로 곱은 0으로 수렴하여 모순이다.",
    "choices": [
      "곱은 반드시 무한대로 발산한다.",
      "곱이 0으로 수렴하여 모순이다.",
      "세 번째 인자는 반드시 극을 갖는다.",
      "영점의 존재가 증명된다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx43.lang.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\psi(x)\\sim x\\)에서 \\(\\theta(x)=\\sum_{p\\le x}\\log p\\sim x\\)를 얻기 위한 올바른 추정은?",
    "why": "차이는 지수 2 이상인 소수 거듭제곱의 기여이다. 지수는 최대 \\(\\log_2 x\\), 각 지수에서 소수는 최대 \\(\\sqrt x\\)개이고 각 항은 최대 \\(\\log x\\)이므로 오차는 \\(o(x)\\)이다.",
    "choices": [
      "모든 \\(x\\)에서 \\(\\psi-\\theta=0\\)이다.",
      "\\(\\psi-\\theta\\sim x\\)",
      "\\(0\\le\\psi-\\theta=O(\\sqrt x(\\log x)^2)\\)",
      "\\(\\theta=O(1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx43.lang.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Lambda(n)\\)을 폰 망골트 함수라 하고 \\(\\psi(x)=\\sum_{n\\le x}\\Lambda(n)\\)로 두자. \\(c\\int_1^\\infty \\psi(x)x^{-6}\\,dx=-\\zeta^\\prime(5)/\\zeta(5)\\)를 만족하는 정수 \\(c\\)를 구하라.",
    "why": "피적분함수를 이루는 각 항이 음이 아니므로 합과 적분을 바꿀 수 있다. \\(n\\)의 기여는 \\(\\Lambda(n)\\int_n^\\infty x^{-6}\\,dx=\\Lambda(n)n^{-5}/5\\)이다. 이 합은 양수인 로그미분 급수 \\(-\\zeta^\\prime(5)/\\zeta(5)\\)의 \\(1/5\\)배이므로 \\(c=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "cx43.lang.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\zeta(s)\\)가 \\(\\operatorname{Re}s>1\\)에서 영점을 갖지 않는다는 사실만으로, 일반 유리형 함수의 해석적 연속 원리에 의해 \\(\\operatorname{Re}s=1\\)에서도 영점이 없다고 결론 내릴 수 있다.",
    "why": "일반적으로 불가능하다. 예를 들어 \\(s-(1+i)\\)는 열린 반평면에서 영점이 없지만 경계에서 영점을 갖는다. 제타 함수에는 추가적인 추정이 필요하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lang-ca",16,["cx43.lang.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx43.lang.ch14.q01",
  "cx43.lang.ch14.q02",
  "cx43.lang.ch14.q03",
  "cx43.lang.ch14.q04",
  "cx43.lang.ch14.q05",
  "cx43.lang.ch14.q06",
  "cx43.lang.ch14.q07",
  "cx43.lang.ch14.q08",
  "cx43.lang.ch14.q09",
  "cx43.lang.ch16.q01",
  "cx43.lang.ch16.q02",
  "cx43.lang.ch16.q03",
  "cx43.lang.ch16.q04",
  "cx43.lang.ch16.q05",
  "cx43.lang.ch16.q06",
  "cx43.lang.ch16.q07",
  "cx43.lang.ch16.q08",
  "cx43.lang.ch16.q09"
] });
