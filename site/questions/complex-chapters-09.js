// Original bilingual chapter battles for cartan-af.
'use strict';
MA.challenge.registerTopic("c09.cartan.ch01",[
  {
    "id": "c09.cartan.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sum_{n\\ge1} z^n/n^2\\)의 수렴 영역은?",
    "why": "근판정법으로 반경은 1이고 경계에서는 \\(\\sum 1/n^2\\)로 절대수렴한다.",
    "choices": [
      "\\(|z|<1\\)",
      "\\(|z|\\le1\\)",
      "\\(|z|>1\\)",
      "복소평면 전체"
    ],
    "answerIndex": 1
  },
  {
    "id": "c09.cartan.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sum_{n\\ge0} 5^n(z-2)^n\\)의 수렴반경을 \\(R\\)이라 할 때 \\(1/R\\)은? 정수로 답하시오.",
    "why": "공비의 절댓값이 1 미만이어야 하므로 \\(R=1/5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "c09.cartan.ch01.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "수렴반경이 3인 멱급수 \\(\\sum a_nz^n\\)에 대해 반드시 균등수렴하는 집합은?",
    "why": "닫힌 반경 2 원판은 수렴원 내부의 컴팩트 집합이다. 나머지 집합은 경계 또는 외부를 포함하거나 경계에 접근하므로 기하급수 \\(\\sum(z/3)^n\\)가 반례이다.",
    "choices": [
      "\\(|z|<3\\)",
      "\\(|z|=3\\)",
      "\\(|z|\\le2\\)",
      "\\(|z|\\le4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c09.cartan.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\sum_{n\\ge0}(n+1)z^n\\)일 때 \\(f^{(3)}(0)\\)은? 정수로 답하시오.",
    "why": "항별 미분으로 \\(3!\\cdot4=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "c09.cartan.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 유한 수렴반경을 가진 멱급수의 도함수 급수는 원래 급수와 같은 수렴반경을 가진다.",
    "why": "\\(n^{1/n}\\to1\\)이므로 계수에 붙는 인자 \\(n\\)은 Cauchy–Hadamard 공식의 반경을 바꾸지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "c09.cartan.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\sum a_nz^n\\)이 \\(z=2\\)에서 수렴하고 \\(z=-3\\)에서 발산한다. 가능한 수렴반경 전체는?",
    "why": "반경은 2 이상 3 이하이다. 내부 반경은 기하급수로 실현된다. 반경 2는 \\(\\sum(z/2)^n/n^2\\), 반경 3은 \\(\\sum(z/3)^n\\)으로 실현된다.",
    "choices": [
      "\\((2,3)\\)",
      "\\([2,3)\\)",
      "\\((2,3]\\)",
      "\\([2,3]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "c09.cartan.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=1/(1-z)\\), \\(g(z)=1/(1+z)\\)의 원점 Taylor 급수를 곱한다. 곱의 수렴반경과 홀수차 계수는?",
    "why": "수렴원 내부에서 Cauchy 곱은 \\(1/(1-z^2)\\)이다. 짝수차 계수는 1, 홀수차는 0이므로 반경은 1이다.",
    "choices": [
      "반경 1, 모두 0",
      "반경 2, 모두 0",
      "반경 1, 모두 1",
      "반경 무한대, 모두 0"
    ],
    "answerIndex": 0
  },
  {
    "id": "c09.cartan.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a_n=2^n\\) (짝수 \\(n\\)), \\(a_n=7^n\\) (홀수 \\(n\\))라 하자. \\(\\sum a_nz^n\\)의 수렴반경을 \\(R\\)이라 할 때 \\(1/R\\)은? 정수로 답하시오.",
    "why": "두 부분수열의 \\(n\\)제곱근은 각각 2와 7이다. 비율판정 대신 상극한 공식을 적용하면 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "c09.cartan.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\sum_{n\\ge1}z^n/n\\)의 부분합에 대한 설명 중 옳은 것은?",
    "why": "\\(z=-1\\)에서는 교대급수로 수렴하지만 절대수렴하지 않는다. \\(z=1\\)에서는 발산하고, 열린 단위원판 전체에서 균등수렴한다면 부분합의 차이가 균등하게 작아야 하지만 실수 \\(z\\to1^-\\)에서 꼬리합은 조화급수 꼬리에 접근한다.",
    "choices": [
      "열린 단위원판 전체에서 균등수렴한다.",
      "경계 모든 점에서 절대수렴한다.",
      "\\(z=-1\\)에서 조건수렴한다.",
      "\\(z=1\\)에서 수렴한다."
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("cartan-af",1,["c09.cartan.ch01"]);
MA.challenge.registerTopic("c09.cartan.ch04",[
  {
    "id": "c09.cartan.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z,w)=\\bar z+w^2\\)의 정칙성은?",
    "why": "\\(w\\)에 대해서는 다항식이나 \\(z\\)에 대한 켤레 함수는 어디에서도 복소미분 가능하지 않다.",
    "choices": [
      "두 변수 각각에 대해 정칙이다.",
      "\\(w\\)에 대해서만 정칙이다.",
      "\\(z\\)에 대해서만 정칙이다.",
      "어느 변수에 대해서도 정칙이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "c09.cartan.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원점 근방에서 \\(f(z,w)=1/(1-z-w)\\)의 \\(z^2w^3\\) 계수는? 정수로 답하시오.",
    "why": "기하급수의 5차 항 \\((z+w)^5\\)에서 이항계수 \\(\\binom52=10\\)을 얻는다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "c09.cartan.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z=x+iy\\), \\(w=s+it\\)일 때 다음 중 \\(\\mathbb R^4\\)에서 조화인 함수는?",
    "why": "\\(\\Delta(x^2-s^2)=2-2=0\\)이고 나머지 세 함수의 라플라시안은 각각 4, 4, 4이다.",
    "choices": [
      "\\(x^2+y^2\\)",
      "\\(s^2+t^2\\)",
      "\\(x^2+s^2\\)",
      "\\(x^2-s^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "c09.cartan.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z,w)=z^3w^2+zw^4\\)에 대해 \\(\\partial_z^2\\partial_w f(1,1)\\)을 구하시오. 정수로 답하시오.",
    "why": "첫 항은 \\(12zw\\)가 되고 둘째 항은 두 번의 z 미분으로 사라진다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "c09.cartan.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "열린 집합 \\(U\\subset\\mathbb C^2\\)에서 공동 정칙인 함수의 실수부는 \\(\\mathbb R^4\\)의 라플라시안에 대해 조화이다.",
    "why": "각 복소변수에 대한 Cauchy–Riemann 방정식으로 각 변수 쌍의 라플라시안이 0이고 그 합도 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "c09.cartan.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 단위원판의 곱에서 함수 \\(f\\)가 각 변수에 대해 별도로 정칙이다. 추가 연속성 가정 없이 무엇을 결론 내릴 수 있는가?",
    "why": "Hartogs의 별도 정칙성 정리에 의해 공동 정칙이며 각 점 근방에서 다변수 Taylor 전개를 갖는다.",
    "choices": [
      "공동 정칙이며 국소 Taylor 전개가 존재한다.",
      "공동 연속성만 보장되고 공동 정칙성은 보장되지 않는다.",
      "실수부가 조화가 아님이 보장된다.",
      "원점에서만 공동 정칙성이 보장된다."
    ],
    "answerIndex": 0
  },
  {
    "id": "c09.cartan.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 급수 \\(\\sum_{n\\ge0}(2z)^n\\)과 \\(\\sum_{m\\ge0}(3w)^m\\)을 곱한 다변수 급수 \\(\\sum_{m,n\\ge0}2^n3^m z^n w^m\\)의 절대수렴 집합은?",
    "why": "\\(m=0\\)인 행과 \\(n=0\\)인 열만 보아도 각각 \\(2|z|<1\\), \\(3|w|<1\\)이어야 한다. 이 두 조건이면 절댓값의 이중합은 수렴하는 기하급수 두 개의 곱이다.",
    "choices": [
      "\\(6|zw|<1\\)",
      "\\(2|z|+3|w|<1\\)",
      "\\(|z|<1/2,\\ |w|<1/3\\)",
      "\\(|z|\\le1/2,\\ |w|\\le1/3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c09.cartan.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z=x+iy\\), \\(w=s+it\\)라 하자. \\(x^2+y^2+s^2+t^2=4\\)인 구면 위에서 \\(u(z,w)=4x^2+8t^2+xs\\)의 정규화된 표면 평균을 정수로 입력하라.",
    "why": "좌표를 바꾸는 대칭으로 네 좌표의 제곱 평균이 같고 그 합은 4이므로 각각 1이다. \\(x\\)의 부호를 바꾸면 \\(xs\\)가 부호를 바꾸므로 그 평균은 0이다. 답은 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "c09.cartan.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(z,w)=\\operatorname{Re}(z\\bar w)\\)에 대한 설명 중 옳은 것은?",
    "why": "각 변수 고정 시 실수 선형이므로 별도 조화이고 전체 조화이다. 그러나 \\(\\partial_z\\partial_{\\bar w}u=1/2\\)이다. 공동 정칙 함수의 실수부는 모든 이러한 혼합 미분이 0이어야 한다.",
    "choices": [
      "공동 정칙 함수의 실수부이다.",
      "전체 조화이지만 어떤 열린 근방에서도 공동 정칙 함수의 실수부가 아니다.",
      "전체 조화이지만 별도 조화가 아니다.",
      "전체 조화가 아니다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cartan-af",4,["c09.cartan.ch04"]);
