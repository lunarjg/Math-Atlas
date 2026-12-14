// Original bilingual chapter battles for marshall.
'use strict';
MA.challenge.registerTopic("cx32.marshall.ch03",[
  {
    "id": "cx32.marshall.ch03.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 단위원판에서 \\(|2+z|\\)의 최댓값은?",
    "why": "삼각부등식으로 3 이하이며 \\(z=1\\)에서 달성한다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx32.marshall.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 정칙인 \\(f\\)가 \\(|f|\\le 1\\)이고 \\(f(i/2)=i\\)이다. 가능한 함수는?",
    "why": "내부에서 최대 절댓값을 달성하므로 상수이며 값은 \\(i\\)이다.",
    "choices": [
      "\\(f(z)=z\\)",
      "\\(f(z)=i\\)",
      "\\(f(z)=2z\\)",
      "\\(f(z)=-i\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx32.marshall.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 단위원판에서 \\(|e^{3z}|\\)의 최댓값을 \\(M\\)이라 하자. \\(\\log M\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(|e^{3z}|=e^{3\\operatorname{Re}z}\\)이고 실수부의 최댓값은 1이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx32.marshall.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 단위원판에서 \\(|3-z|\\)의 최솟값을 달성하는 점은?",
    "why": "\\(|3-z|\\ge 3-|z|\\ge 2\\)이다. 두 등호가 모두 성립하려면 \\(|z|=1\\)이고 \\(z\\)가 양의 실수여야 하므로 \\(z=1\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx32.marshall.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 영역에서 정칙인 비상수 함수의 실수부는 내부에서 국소 최댓값을 가질 수 없다.",
    "why": "실수부는 조화함수이며 강한 최대원리에 의해 상수이면 원래 함수도 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx32.marshall.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 정칙인 \\(f\\)가 \\(|f|\\le1\\), \\(f(0)=f(1/2)=0\\), \\(f(-1/2)=2/5\\)를 만족한다. 다음 중 옳은 것은?",
    "why": "\\(B=z(z-1/2)/(1-z/2)\\)로 두자. Schwarz 보조정리를 두 영점에 차례로 적용하면 \\(|f/B|\\le1\\)이다. \\(B(-1/2)=2/5\\)이므로 최대원리에 의해 \\(f/B\\equiv1\\)이다.",
    "choices": [
      "\\(z(z-1/2)\\)",
      "\\(-z(z-1/2)/(1-z/2)\\)",
      "\\(z(z-1/2)/(1+z/2)\\)",
      "\\(z(z-1/2)/(1-z/2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx32.marshall.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 단위원판 근방에서 정칙인 \\(f\\)가 경계에서 \\(|f(z)|\\le |2-z|\\)를 만족한다. \\(|f(0)|\\)의 가능한 최댓값은? 답은 정수로 입력하라.",
    "why": "\\(f/(2-z)\\)에 최대원리를 적용하면 2 이하이다. \\(f(z)=2-z\\)가 달성한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx32.marshall.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환형 영역 \\(1<|z|<4\\)에서 정칙이고 폐포에서 연속인 \\(f\\)가 안쪽 경계에서 \\(|f|\\le2\\), 바깥쪽에서 \\(|f|\\le8\\)이다. \\(|z|=2\\)에서 \\(|f|\\)의 최선의 보편적 상계는?",
    "why": "\\(f/z\\)의 두 경계 상계가 모두 2이므로 최대원리로 4를 얻는다. \\(f(z)=2z\\)가 달성한다.",
    "choices": [
      "3",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx32.marshall.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(|f|\\le 1\\)인 정칙함수 중 \\(f(0)=1/3\\)인 함수에 대해 \\(|f'(0)|\\)의 최댓값을 \\(M\\)이라 하자. \\(9M\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(g=(f-1/3)/(1-f/3)\\)에 Schwarz 보조정리를 적용하면 \\(|f'(0)|\\le8/9\\)이다. \\(f(z)=(z+1/3)/(1+z/3)\\)에서 등호이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("marshall",3,["cx32.marshall.ch03"]);
MA.challenge.registerTopic("cx32.marshall.ch04",[
  {
    "id": "cx32.marshall.ch04.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 단위원 \\(C\\)에 대해 \\(\\int_C z^2\\,dz\\)는?",
    "why": "원시함수 \\(z^3/3\\)가 존재하므로 닫힌 경로 적분은 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\pi i\\)",
      "\\(\\pi i\\)",
      "\\(2\\pi\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx32.marshall.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 원 \\(C:|z|=2\\)에 대해 \\(\\frac{1}{2\\pi i}\\int_C\\frac{z^2+1}{z-1}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Cauchy 적분공식으로 분자의 \\(z=1\\)에서의 값인 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx32.marshall.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이가 3인 경로 \\(\\gamma\\) 위에서 \\(|h|\\le 2\\)이다. 이 정보만으로 얻는 \\(|\\int_\\gamma h(z)\\,dz|\\)의 최선의 보편적 상계는?",
    "why": "ML 부등식으로 6이며 길이 3의 직선과 상수 함수 2에서 달성된다.",
    "choices": [
      "2",
      "3",
      "6",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx32.marshall.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 원 \\(C:|\\zeta|=2\\) 위에서 \\(\\frac1{\\zeta-z}\\)를 \\(\\frac1\\zeta+\\frac z{\\zeta^2}\\)로 근사한다. \\(|z|\\le1\\)에서 오차의 최선의 균일 상계는?",
    "why": "오차는 \\(z^2/(\\zeta^2(\\zeta-z))\\)이며 절댓값은 1/4 이하이다. \\(z=1,\\zeta=2\\)에서 달성된다.",
    "choices": [
      "\\(1/8\\)",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx32.marshall.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 단위원 위에서 다항식 수열이 \\(1/z\\)에 균일수렴할 수 있다.",
    "why": "균일수렴이면 경로 적분도 수렴하지만 다항식의 적분은 0이고 \\(1/z\\)의 적분은 \\(2\\pi i\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx32.marshall.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 방향 원 \\(C:|\\zeta|=3\\)의 Cauchy 적분공식을 Riemann 합으로 근사하여 \\(|z|\\le2\\)에서 정칙함수 \\(f\\)를 근사한다. \\(f\\)는 닫힌 반지름 3 원판 근방에서 정칙이다. 균일수렴을 보장하는 핵심 이유는?",
    "why": "분모가 1 이상 떨어져 있고 매개변수화된 적분함수가 경로 매개변수와 \\(z\\)의 콤팩트 곱에서 연속이므로 균일연속이다.",
    "choices": [
      "모든 Riemann 합이 정확하다.",
      "각 합은 반드시 다항식이다.",
      "점별수렴은 언제나 균일수렴이다.",
      "적분함수가 해당 콤팩트 곱에서 균일연속이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cx32.marshall.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 닫힌 원판 \\(|z|\\le2\\) 근방에서 정칙이고 \\(|z|=2\\)에서 \\(|f(z)|\\le1\\)이다. \\(f(iz)=-f(z)\\)도 성립한다. 닫힌 단위원판에서 차수 \\(N\\) Taylor 절단의 오차를 0이 아닐 수 있는 항들의 Cauchy 계수 상계로 각각 추정해 합한다. 이 합이 \\(1/120\\) 이하가 되는 최소 비음이 아닌 정수 \\(N\\)은?",
    "why": "대칭성에 의해 차수를 \\(4\\)로 나눈 나머지가 \\(2\\)인 항만 남는다. \\(N=5\\)에서는 상계가 \\(2^{-6}/(1-2^{-4})=1/60\\)이다. \\(N=6\\)에서는 다음 항이 차수 \\(10\\)이므로 상계는 \\(2^{-10}/(1-2^{-4})=1/960\\)이고, 상계는 증가하지 않으므로 최소값은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx32.marshall.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 \\(C\\) 위에서 \\(g(z)=z^{-2}+z\\)를 다항식 \\(p\\)로 근사할 때 \\(\\sup_C|g-p|\\)의 최솟값은?",
    "why": "양의 방향 적분 \\(\\int_C z(g-p)\\,dz=2\\pi i\\)와 ML 부등식으로 오차는 1 이상이다. \\(p=z\\)에서 달성된다.",
    "choices": [
      "1",
      "0",
      "\\(1/2\\)",
      "2"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx32.marshall.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 방향 단위원 \\(C\\)에서 \\(f(z)=1/(3-z)\\)이다. \\(I=\\frac1{2\\pi i}\\int_C f(z)z^{-4}\\,dz\\)라 하자. \\(I\\)를 이용해 \\(1/I\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Cauchy 계수 공식으로 \\(I\\)는 3차 Taylor 계수이다. 기하급수 전개에서 그 값은 \\(3^{-4}\\)이므로 역수는 81이다.",
    "written": {
      "type": "integer",
      "expected": "81"
    }
  }
]);
MA.challenge.assignTopics("marshall",4,["cx32.marshall.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx32.marshall.ch03.q01",
  "cx32.marshall.ch03.q02",
  "cx32.marshall.ch03.q03",
  "cx32.marshall.ch03.q04",
  "cx32.marshall.ch03.q05",
  "cx32.marshall.ch03.q06",
  "cx32.marshall.ch03.q07",
  "cx32.marshall.ch03.q08",
  "cx32.marshall.ch03.q09",
  "cx32.marshall.ch04.q01",
  "cx32.marshall.ch04.q02",
  "cx32.marshall.ch04.q03",
  "cx32.marshall.ch04.q04",
  "cx32.marshall.ch04.q05",
  "cx32.marshall.ch04.q06",
  "cx32.marshall.ch04.q07",
  "cx32.marshall.ch04.q08",
  "cx32.marshall.ch04.q09"
] });
