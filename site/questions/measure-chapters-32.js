// Original bilingual chapter battles for rca.
'use strict';
MA.challenge.registerTopic("mt32.rudin.ch16",[
  {
    "id": "mt32.rudin.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(1/(1-z)\\)의 원점 Taylor 급수의 수렴반경은?",
    "why": "가장 가까운 특이점은 \\(1\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "무한대"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt32.rudin.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{n\\ge0}z^{2n}\\)이 원점 근방에서 정의하는 함수를 정칙 유리함수로 연장할 수 있는 최대 영역은?",
    "why": "기하급수의 합은 \\(1/(1-z^2)\\)이고 극점은 \\(\\pm1\\)뿐이다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{1\\}\\)",
      "\\(\\mathbb C\\setminus\\{-1,1\\}\\)",
      "\\(\\{|z|<1\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt32.rudin.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점에서 값이 0인 로그 \\(\\log(1+z)\\)의 함수싹을 \\(z=1\\)까지 실축을 따라 연속한다. 그 점에서 이계도함수의 4배는? 답은 정수로 입력하라.",
    "why": "이계도함수는 \\(-1/(1+z)^2\\)이므로 답은 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "mt32.rudin.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sqrt z\\)의 양의 함수싹을 1에서 시작하여 단위원을 반시계 방향으로 한 바퀴 돌면 값은?",
    "why": "편각이 \\(2\\pi\\) 증가하여 부호가 바뀐다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt32.rudin.ch16.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 영역에서 정칙함수의 해석적 연속이 존재하면 그 영역 위에서 유일하다.",
    "why": "원래 함수싹과 일치하므로 항등정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt32.rudin.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=\\log(z-1)-\\log(z+1)\\)의 국소 함수싹을 두 점 \\(\\pm1\\)을 각각 한 번 양의 방향으로 감는 폐곡선을 따라 연속한다. 변화량은?",
    "why": "각 로그의 변화량이 \\(2\\pi i\\)로 같아 상쇄된다.",
    "choices": [
      "\\(4\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "0"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt32.rudin.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 상반원판에서 정칙이고 지름까지 연속이며 지름에서 순허수 값을 갖는다. 하반원판으로의 반사 연속은?",
    "why": "\\(-if\\)에 Schwarz 반사원리를 적용하면 된다.",
    "choices": [
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(f(\\bar z)\\)",
      "\\(-f(\\bar z)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt32.rudin.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 근방에서 \\(s(0)=1\\)인 \\(1-z\\)의 정칙 제곱근을 \\(s\\)라 하자. \\(h=1/(2-s)+1/(2+s)\\)는 평면 전체로 유리형 연장된다. 유일한 극점에서의 유수를 구하라. 답은 정수로 입력하라.",
    "why": "두 분수를 합하면 \\(h=4/(4-s^2)=4/(z+3)\\)이다. 제곱근의 가지 선택이 사라지며 \\(-3\\)에서의 유수는 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "mt32.rudin.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=1/(z^2-1)\\)의 0에서의 함수싹을 허수축을 따라 \\(2i\\)까지 연속한다. 그 점에서 Taylor 급수 수렴반경의 제곱은? 답은 정수로 입력하라.",
    "why": "두 극점까지의 거리가 모두 \\(\\sqrt5\\)이며 제거 불가능하다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("rca",16,["mt32.rudin.ch16"]);
MA.challenge.registerTopic("mt32.rudin.ch17",[
  {
    "id": "mt32.rudin.ch17.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판의 \\(H^2\\)에 속하는 함수는?",
    "why": "다항식은 유계이다. 나머지는 Taylor 계수가 제곱합 가능하지 않다.",
    "choices": [
      "\\((1-z)^{-1}\\)",
      "\\((1-z)^{-2}\\)",
      "\\(1+z^3\\)",
      "\\((1+z)^{-1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt32.rudin.ch17.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0<p<q<\\infty\\)일 때 단위원판 Hardy 공간의 포함관계는?",
    "why": "정규화된 원주 측도에서 Hölder 부등식을 적용한다.",
    "choices": [
      "\\(H^q\\subset H^p\\)",
      "\\(H^p\\subset H^q\\)",
      "항상 같다",
      "서로소이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt32.rudin.ch17.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화된 Hardy 노름에 대해 \\(\\|2-z+3z^4\\|_{H^2}^2\\)는? 답은 정수로 입력하라.",
    "why": "Parseval에 의해 \\(4+1+9=14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "mt32.rudin.ch17.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(B(z)=(z-a)/(1-\\bar a z)\\), \\(|a|<1\\)일 때 단위원 위의 절댓값은?",
    "why": "단위원에서 분자와 분모의 절댓값이 같다.",
    "choices": [
      "0",
      "\\(|a|\\)",
      "\\(1-|a|\\)",
      "1"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt32.rudin.ch17.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 \\(H^2\\) 함수는 단위원판에서 유계이다.",
    "why": "\\(\\sum_{n\\ge1}z^n/n=-\\log(1-z)\\)는 계수 제곱합이 유한하지만 실축에서 발산한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt32.rudin.ch17.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a\\)가 단위원판 안에 있다. 정규화된 \\(\\|f\\|_{H^2}\\le1\\)인 함수들의 \\(|f(a)|\\)에 대한 최적 상계는?",
    "why": "\\(f(z)=\\sum c_nz^n\\)에 코시–슈바르츠 부등식을 적용하면 상계는 \\((\\sum|a|^{2n})^{1/2}=(1-|a|^2)^{-1/2}\\)이다. 노름이 \\(1\\)인 함수 \\(\\sqrt{1-|a|^2}/(1-\\bar a z)\\)가 등호를 달성한다.",
    "choices": [
      "\\(1/2\\)",
      "\\((1-|a|^2)^{-1/2}\\)",
      "\\(1+2(1-|a|^2)^{-1/2}\\)",
      "\\((1-|a|^2)^{1/2}/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt32.rudin.ch17.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정규화된 Hardy 공간 \\(H^2\\)에서 \\((z^2-z^3)H^2\\)의 직교여공간은?",
    "why": "\\(f=\\sum c_nz^n\\)이 각 \\(z^{n+2}-z^{n+3}\\)에 직교하면 모든 \\(n\\ge0\\)에서 \\(c_{n+2}=c_{n+3}\\)이다. 제곱합이 유한하므로 이 상수 꼬리는 영이다. 역으로 \\(1,z\\)는 주어진 부분공간에 직교한다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\operatorname{span}\\{1\\}\\)",
      "\\(\\operatorname{span}\\{1,z\\}\\)",
      "\\(z^2 H^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt32.rudin.ch17.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in H^2\\), \\(f(0)=2\\), \\(f(1/2)=0\\)일 때 정규화된 \\(\\|f\\|_{H^2}^2\\)의 최솟값은? 답은 정수로 입력하라.",
    "why": "Blaschke 인자 \\(B=(z-1/2)/(1-z/2)\\)로 나누면 \\(g=f/B\\in H^2\\), 노름은 같고 \\(g(0)=-4\\)이다. Parseval로 하한 16, 상수 \\(g=-4\\)에서 달성된다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "mt32.rudin.ch17.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=1/(1-z/2)\\)이고 \\(P\\)는 \\(H^2\\)에서 차수 1 이하 다항식 공간으로의 직교사영이다. \\(48\\|f-Pf\\|_{H^2}^2\\)는? 답은 정수로 입력하라.",
    "why": "직교 단항식 기저에서 꼬리 제곱합은 \\(\\sum_{n=2}^\\infty4^{-n}=1/12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("rca",17,["mt32.rudin.ch17"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt32.rudin.ch16.q01",
  "mt32.rudin.ch16.q02",
  "mt32.rudin.ch16.q03",
  "mt32.rudin.ch16.q04",
  "mt32.rudin.ch16.q05",
  "mt32.rudin.ch16.q06",
  "mt32.rudin.ch16.q07",
  "mt32.rudin.ch16.q08",
  "mt32.rudin.ch16.q09",
  "mt32.rudin.ch17.q01",
  "mt32.rudin.ch17.q02",
  "mt32.rudin.ch17.q03",
  "mt32.rudin.ch17.q04",
  "mt32.rudin.ch17.q05",
  "mt32.rudin.ch17.q06",
  "mt32.rudin.ch17.q07",
  "mt32.rudin.ch17.q08",
  "mt32.rudin.ch17.q09"
] });
