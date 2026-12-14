// Original bilingual chapter battles for ss-fourier.
'use strict';
MA.challenge.registerTopic("fo01.stein.ch07",[
  {
    "id": "fo01.stein.ch07.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\mathbb Z/4\\mathbb Z\\)에서 \\(\\hat f(k)=\\sum_x f(x)e^{-2\\pi ikx/4}\\)이다. \\(f=(1,0,2,0)\\)일 때 \\(\\hat f(1)\\)은?",
    "why": "\\(1+2(-1)=-1\\)이다.",
    "choices": [
      "\\(3\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(-3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo01.stein.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/5\\mathbb Z\\)에서 비정규화 Fourier 변환을 사용한다. \\(f=(2,1,0,0,-1)\\)이면 \\(\\sum_k|\\hat f(k)|^2\\)는? 답은 정수로 입력하라.",
    "why": "Parseval 등식으로 \\(5(4+1+1)=30\\)이다.",
    "written": {
      "type": "integer",
      "expected": "30"
    }
  },
  {
    "id": "fo01.stein.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/6\\mathbb Z\\)에서 \\(f(x)=e^{2\\pi i2x/6}\\)이다. 비정규화 Fourier 변환에서 음의 지수 관례를 쓰면 유일한 비영 계수의 위치는?",
    "why": "문자 직교성으로 \\(k=2\\)에서만 합이 6이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo01.stein.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\mathbb Z/8\\mathbb Z\\)에서 \\(f\\)는 짝수 잉여류의 지시함수이다. 비정규화 Fourier 변환의 비영 계수 개수는? 답은 정수로 입력하라.",
    "why": "부분군의 소멸자는 \\(k=0,4\\)로 이루어진다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fo01.stein.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 아벨군에서 비정규화 Fourier 변환과 합으로 정의한 합성곱은 \\(\\widehat{f*g}=\\hat f\\hat g\\)를 만족한다.",
    "why": "이중합에서 \\(x=y+z\\)로 치환하고 문자의 곱셈성을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo01.stein.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z/12\\mathbb Z\\)에서 \\(f(x+4)=f(x)\\)이고 \\(f(x+2)=-f(x)\\)이다. 가능한 모든 비정규화 푸리에 지지집합을 포함하는 가장 작은 집합은?",
    "why": "비영 계수의 지표 \\(k\\)는 \\(e^{2\\pi i4k/12}=1\\), \\(e^{2\\pi i2k/12}=-1\\)을 만족해야 한다. 두 조건의 공통해는 \\(3,9\\)이고 각 경우 해당 주파수의 지표 \\(e^{2\\pi ikx/12}\\)를 취하면 실제로 나타난다.",
    "choices": [
      "\\(\\{0,6\\}\\)",
      "\\(\\{0,3,6,9\\}\\)",
      "\\(\\{3\\}\\)",
      "\\(\\{3,9\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo01.stein.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z/12\\mathbb Z\\)의 복소 함수공간에서 \\(Sf(x)=f(x-1)\\)라 하자. \\(T=(I+S+S^2)(I-S^2)\\)의 핵의 복소 차원은?",
    "why": "푸리에 기저에서 \\(S\\)의 고윳값은 서로 다른 12제곱근이다. 첫 인자는 원시 세제곱근 두 개에서, 둘째 인자는 \\(1,-1\\)에서 소멸한다. 네 값은 서로 다르므로 핵의 차원은 \\(4\\)이다.",
    "choices": [
      "\\(4\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(8\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo01.stein.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z/9\\mathbb Z\\)에서 \\(f\\)는 \\(\\{0,1,3\\}\\)의 지시함수이다. 합으로 정의한 합성곱에서 \\(\\sum_x(f*f)(x)^2\\)는? 답은 정수로 입력하라.",
    "why": "합 \\(0,1,2,3,4,6\\)의 순서쌍 개수는 각각 \\(1,2,1,2,2,1\\)이다. 제곱합은 15이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "fo01.stein.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z/4\\mathbb Z\\)에서 비정규화 Fourier 변환의 절댓값만으로 함수를 유일하게 복원할 수 없음을 보이는 쌍은?",
    "why": "서로 다른 두 점의 지시함수는 모든 Fourier 계수의 절댓값이 1이다.",
    "choices": [
      "\\((0,0,0,0),(1,0,0,0)\\)",
      "\\((1,0,0,0),(0,1,0,0)\\)",
      "\\((1,1,1,1),(1,0,0,0)\\)",
      "\\((2,0,0,0),(1,0,0,0)\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("ss-fourier",7,["fo01.stein.ch07"]);
MA.challenge.registerTopic("fo01.stein.ch08",[
  {
    "id": "fo01.stein.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "법 8의 주 Dirichlet 문자 \\(\\chi_0\\)에 대해 \\(\\chi_0(6)\\)은?",
    "why": "\\(\\gcd(6,8)=2\\)이므로 단위원군 밖에서는 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo01.stein.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "법 15의 서로 다른 Dirichlet 문자는 몇 개인가? 주 문자도 포함한다. 답은 정수로 입력하라.",
    "why": "단위원군의 쌍대군 크기는 \\(\\varphi(15)=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "fo01.stein.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "법 5의 비주 문자 \\(\\chi\\)에 대해 \\(\\sum_{a=1}^{5}\\chi(a)\\)는?",
    "why": "비주 문자는 주 문자와 직교하고 5에서는 0이다.",
    "choices": [
      "\\(4\\)",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo01.stein.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "법 7의 모든 Dirichlet 문자에 대해 \\(\\sum_\\chi \\chi(3)\\overline{\\chi(10)}\\)을 구하라. 답은 정수로 입력하라.",
    "why": "3과 10은 같은 단위원 잉여류이므로 각 항은 1이고 문자는 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fo01.stein.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "법 12의 모든 잉여류에 대해 Dirichlet 정리는 그 잉여류에 속하는 소수가 무한히 많음을 보장한다.",
    "why": "서로소 조건이 필요하다. 예를 들어 0의 잉여류에는 소수가 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo01.stein.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\chi\\)를 법 \\(4\\)의 비주지표라 하자. \\(\\operatorname{Re}s>1\\)에서 \\(\\zeta(s)L(s,\\chi)^2\\)의 Dirichlet 급수 중 \\(675^{-s}\\)의 계수는?",
    "why": "\\(675=3^3\\,5^2\\), \\(\\chi(3)=-1\\), \\(\\chi(5)=1\\)이다. \\(3\\)에 대한 인자 \\((1-x)^{-1}(1+x)^{-2}\\)의 \\(x^3\\) 계수는 \\(1-2+3-4=-2\\)이다. \\(5\\)에 대한 인자 \\((1-x)^{-3}\\)의 \\(x^2\\) 계수는 \\(6\\)이어서 답은 \\(-12\\)이다.",
    "choices": [
      "\\(12\\)",
      "\\(-6\\)",
      "\\(0\\)",
      "\\(-12\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo01.stein.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(n\\)이 홀수일 때 \\(1_{n\\equiv3\\ (8)}-1_{n\\equiv5\\ (8)}\\)를 법 \\(8\\)의 홀수 지표들로 나타낸 식은? 홀수 지표는 \\(\\chi(-1)=-1\\)인 지표를 뜻한다.",
    "why": "지표 직교성의 두 표현을 빼고 \\(5\\equiv-3\\pmod8\\)를 사용한다. 각 지표의 계수에는 \\(1-\\chi(-1)\\)가 곱해지므로 짝수 지표는 소거되고 홀수 지표는 \\(2/4\\)의 계수를 갖는다.",
    "choices": [
      "\\(\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(\\frac12\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(\\frac14\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(-\\frac12\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo01.stein.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "법 13의 모든 문자에 대해 \\(\\sum_\\chi |1+\\chi(5)+\\chi(8)|^2\\)을 구하라. 답은 정수로 입력하라.",
    "why": "세 단위원 \\(1,5,8\\)은 서로 다르므로 교차항은 직교성으로 소멸한다. 대각항은 \\(3\\cdot12=36\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "fo01.stein.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "법 10의 주 문자 \\(\\chi_0\\)에 대해 실수 \\(s>1\\)에서 \\(L(s,\\chi_0)\\)는?",
    "why": "절대수렴 Euler 곱에서 10을 나누는 소수 2와 5의 인자를 제거한다.",
    "choices": [
      "\\(\\zeta(s)\\)",
      "\\(\\zeta(s)(1-10^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s})(1-5^{-s})\\)",
      "\\(\\zeta(s)/(1-5^{-s})\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("ss-fourier",8,["fo01.stein.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fo01.stein.ch07.q01",
  "fo01.stein.ch07.q02",
  "fo01.stein.ch07.q03",
  "fo01.stein.ch07.q04",
  "fo01.stein.ch07.q05",
  "fo01.stein.ch07.q06",
  "fo01.stein.ch07.q07",
  "fo01.stein.ch07.q08",
  "fo01.stein.ch07.q09",
  "fo01.stein.ch08.q01",
  "fo01.stein.ch08.q02",
  "fo01.stein.ch08.q03",
  "fo01.stein.ch08.q04",
  "fo01.stein.ch08.q05",
  "fo01.stein.ch08.q06",
  "fo01.stein.ch08.q07",
  "fo01.stein.ch08.q08",
  "fo01.stein.ch08.q09"
] });
