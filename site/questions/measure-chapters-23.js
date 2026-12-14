// Original bilingual chapter battles for bress.
'use strict';
MA.challenge.registerTopic("me23.bressoud.ch04",[
  {
    "id": "me23.bressoud.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수선에서 \\(A=\\{1/n:n\\ge1\\}\\)의 폐포는?",
    "why": "유일한 추가 극한점은 0이다.",
    "choices": [
      "\\(A\\)",
      "\\(A\\cup\\{0\\}\\)",
      "\\([0,1]\\)",
      "\\(\\mathbb R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me23.bressoud.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 어느 집합이 nowhere dense인가?",
    "why": "정수 집합은 닫혀 있고 어떤 열린 구간도 포함하지 않는다.",
    "choices": [
      "\\(\\mathbb Q\\)",
      "\\((0,1)\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb R\\setminus\\mathbb Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me23.bressoud.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 삼진 Cantor 집합의 네 번째 제거 단계에서 새로 제거하는 열린 구간은 몇 개인가? 답은 정수로 입력하라.",
    "why": "첫 단계에서 하나를 제거하고 매 단계 개수가 두 배가 되므로 \\(2^3=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "me23.bressoud.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,3]\\)에서 \\(f(x)=1\\) (\\(x=1\\)일 때), 그 외에는 \\(f(x)=2\\)이다. Riemann 적분값은? 답은 정수로 입력하라.",
    "why": "한 점에서의 변경은 유계 Riemann 적분값을 바꾸지 않으므로 \\(2\\cdot3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me23.bressoud.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선의 nowhere dense 집합 두 개의 합집합도 nowhere dense이다.",
    "why": "각 폐포의 여집합은 열린 조밀 집합이고 그 유한 교집합도 열린 조밀 집합이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me23.bressoud.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 Cantor 함수 \\(C\\)에 대해 \\(C(1)-C(0)=1\\)이지만 \\(C'=0\\) 거의 모든 곳에서 성립한다. 어떤 설명이 옳은가?",
    "why": "Cantor 함수는 연속이고 단조이지만 절대연속이 아니다. 거의 모든 곳에서의 도함수만으로 증가량을 복원할 수 없다.",
    "choices": [
      "연속성이 실패한다",
      "절대연속성이 실패한다",
      "단조성이 실패한다",
      "거의 모든 곳에서 미분 가능하지 않다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me23.bressoud.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(x)=\\int_0^x \\mathbf1_E(t)\\,dt\\)를 Lebesgue 적분으로 정의한다. \\(E\\subset[0,1]\\)은 닫힌 nowhere dense 집합이고 측도가 양수이다. 어느 명제가 옳은가?",
    "why": "적분으로 정의된 함수는 절대연속이고 여집합의 열린 구간에서는 상수이다. 전체 증가량은 양수이다.",
    "choices": [
      "전체에서 상수이다",
      "절대연속이 아니다",
      "조밀한 열린 집합에서 국소적으로 상수이지만 전체에서 상수가 아니다",
      "모든 점에서 도함수가 1이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me23.bressoud.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "르베그 측도가 \\(1/2\\)인 닫힌 어디에서도 조밀하지 않은 집합 \\(E\\subset[0,1]\\)에 대해, \\(D\\)를 \\(E\\)의 상대위상에서 조밀한 가산 부분집합이라 하자. \\(\\mathbf1_D\\)의 상 Darboux 적분과 르베그 적분은 각각 얼마인가?",
    "why": "내부가 \\(E\\)와 만나는 모든 길이가 양수인 분할구간은 \\(D\\)와도 만난다. 분할점은 유한하므로 제외해도 \\(E\\)의 측도는 바뀌지 않는다. 따라서 상합은 모두 \\(1/2\\) 이상이다. 외부 정칙성으로 콤팩트한 \\(E\\)를 덮으며 길이가 \\(1/2\\)에 임의로 가까운 유한 열린구간 합집합을 잡을 수 있다. 그 경계에서 분할하면 상합은 그 길이 이하이다. \\(D\\)는 가산이므로 르베그 적분은 \\(0\\)이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((1/2,1/2)\\)",
      "\\((1,0)\\)",
      "\\((1/2,0)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "me23.bressoud.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "길이 1인 닫힌 구간에서 단계 \\(n\\ge1\\)마다 남은 각 구간의 중앙에서 길이 \\(4^{-n}\\)인 열린 구간을 제거한다. 극한 집합을 \\(E\\)라 할 때 \\(F(x)=\\int_0^x 10\\mathbf1_E(t)\\,dt\\) (Lebesgue 적분)의 \\(F(1)\\)은? 답은 정수로 입력하라.",
    "why": "제거 총길이는 \\(\\sum_{n\\ge1}2^{n-1}4^{-n}=1/2\\)이다. 남은 구간의 길이는 단계마다 감소하여 0으로 가므로 극한 집합은 닫힌 nowhere dense 집합이다. 적분값은 \\(10(1-1/2)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("bress",4,["me23.bressoud.ch04"]);
MA.challenge.registerTopic("me23.bressoud.ch08",[
  {
    "id": "me23.bressoud.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(2\\pi\\)-주기 함수 \\(f(x)=3\\sin x-2\\cos(2x)\\)의 실수 Fourier 급수에서 2차 코사인 계수는?",
    "why": "삼각함수의 직교성으로 주어진 코사인 항의 계수가 그대로 얻어진다.",
    "choices": [
      "\\(-2\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me23.bressoud.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([-\\pi,\\pi]\\)에서 \\(f(x)=x^3\\)을 끝점 값은 무시하고 주기적으로 연장한다. 어떤 계수들이 반드시 0인가?",
    "why": "홀함수와 코사인의 곱은 홀함수이므로 상수 및 모든 코사인 계수가 0이다.",
    "choices": [
      "모든 사인 계수",
      "모든 홀수 차수 계수",
      "상수 및 모든 코사인 계수",
      "모든 짝수 차수 계수"
    ],
    "answerIndex": 2
  },
  {
    "id": "me23.bressoud.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(x)=4+6\\cos x\\)의 한 주기 평균값은? 답은 정수로 입력하라.",
    "why": "코사인의 한 주기 적분은 0이므로 평균은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "me23.bressoud.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=2\\sin x+4\\cos(3x)\\)에 대해 \\(\\frac1\\pi\\int_{-\\pi}^{\\pi}|f(x)|^2\\,dx\\)를 구하라. 답은 정수로 입력하라.",
    "why": "직교성 및 각 제곱 적분이 \\(\\pi\\)라는 사실로 \\(2^2+4^2=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "me23.bressoud.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속 함수들의 Fourier 부분합이 균등수렴하면 그 극한은 연속이다.",
    "why": "각 부분합은 삼각다항식이고 연속 함수의 균등극한은 연속이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me23.bressoud.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(2\\pi\\)-주기 함수가 \\((-\\pi,0)\\)에서 2, \\((0,\\pi)\\)에서 8이고 \\(f(0)=99\\)이다. Fourier 부분합의 0에서의 극한은?",
    "why": "구간별 상수 함수는 Dirichlet 수렴 정리의 조건을 만족한다. 극한은 좌우 극한의 평균 \\((2+8)/2=5\\)이며 점값은 계수에 영향을 주지 않는다.",
    "choices": [
      "\\(2\\)",
      "\\(5\\)",
      "\\(8\\)",
      "\\(99\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me23.bressoud.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(x)=\\operatorname{sgn}(\\sin x)\\)의 Fourier 부분합에 대해 어느 설명이 옳은가?",
    "why": "유계 함수이므로 \\(L^2\\)에 속해 평균제곱 수렴한다. 점별 극한은 점프에서 좌우 평균인 0, 나머지에서 함수값이다. 불연속 극한이므로 균등수렴은 불가능하다.",
    "choices": [
      "균등수렴한다",
      "평균제곱 수렴하지 않는다",
      "어느 점에서도 점별수렴하지 않는다",
      "평균제곱 수렴하지만 균등수렴하지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me23.bressoud.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계이고 구간별 연속인 \\(2\\pi\\)-주기함수 \\(f\\)가 \\(f(0)=1\\)을 만족하고 복소 푸리에 계수가 \\(\\sum_{n\\in\\mathbb Z}|c_n|<\\infty\\), \\(\\sum_{n\\in\\mathbb Z}c_n=0\\)을 만족한다. 반드시 성립하는 것은?",
    "why": "절대 가합성에 의해 급수는 연속함수 \\(g\\)로 균등 수렴하고, \\(L^2\\)에서의 유일성에 의해 \\(g=f\\)가 거의 모든 점에서 성립한다. 원점에서 급수의 값은 \\(\\sum_n c_n=0\\)이므로 \\(f(0)\\)과 다르다.",
    "choices": [
      "급수는 \\(f\\)의 연속 대표로 균등 수렴하지만 원점에서의 값은 \\(0\\)이다.",
      "급수는 균등 수렴하고 원점에서의 값은 \\(1\\)이다.",
      "급수는 원점에서 수렴하지 않는다.",
      "가정에 의해 모든 계수가 \\(0\\)이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "me23.bressoud.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(2\\pi\\)-주기 함수 \\(f\\in L^2\\)의 복소 Fourier 계수를 \\(c_n=\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}f(x)e^{-inx}\\,dx\\)라 하자. \\(c_0=2\\), \\(c_{1}=c_{-1}=3\\), \\(c_2=4i\\), \\(c_{-2}=-4i\\)이고 나머지는 0이다. \\(\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}|f(x)-2-6\\cos x|^2\\,dx\\)는? 답은 정수로 입력하라.",
    "why": "상수 및 1차 계수를 빼면 남는 계수는 \\(4i,-4i\\)뿐이다. Parseval 등식으로 \\(16+16=32\\)이다.",
    "written": {
      "type": "integer",
      "expected": "32"
    }
  }
]);
MA.challenge.assignTopics("bress",8,["me23.bressoud.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me23.bressoud.ch04.q01",
  "me23.bressoud.ch04.q02",
  "me23.bressoud.ch04.q03",
  "me23.bressoud.ch04.q04",
  "me23.bressoud.ch04.q05",
  "me23.bressoud.ch04.q06",
  "me23.bressoud.ch04.q07",
  "me23.bressoud.ch04.q08",
  "me23.bressoud.ch04.q09",
  "me23.bressoud.ch08.q01",
  "me23.bressoud.ch08.q02",
  "me23.bressoud.ch08.q03",
  "me23.bressoud.ch08.q04",
  "me23.bressoud.ch08.q05",
  "me23.bressoud.ch08.q06",
  "me23.bressoud.ch08.q07",
  "me23.bressoud.ch08.q08",
  "me23.bressoud.ch08.q09"
] });
