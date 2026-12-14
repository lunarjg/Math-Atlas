// Original bilingual chapter battles for stein-c.
'use strict';
MA.challenge.registerTopic("cx26.stein.ch09",[
  {
    "id": "cx26.stein.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Lambda=\\mathbb Z+i\\mathbb Z\\)에 대한 바이어슈트라스 함수 \\(\\wp\\)의 \\(z=0\\)에서의 극 차수는?",
    "why": "로랑 전개의 주부분은 \\(z^{-2}\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx26.stein.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)가 기본영역에서 중복도를 포함해 극을 3개 갖는다. 영점의 총 중복도는?",
    "why": "편각 원리에서 마주 보는 변의 적분이 상쇄된다.",
    "choices": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx26.stein.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\wp\\)가 격자에 대한 바이어슈트라스 함수일 때 \\(\\wp^2+\\wp^{\\prime}\\)의 원점 극 차수를 구하라. 답은 정수로 입력하라.",
    "why": "두 항의 극 차수는 각각 \\(4,3\\)이므로 최고차 항은 상쇄되지 않는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx26.stein.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a\\notin\\Lambda\\)이고 \\(2a\\notin\\Lambda\\)이다. \\(\\wp(z)-\\wp(a)\\)의 영점은 격자 법으로 무엇인가?",
    "why": "짝함수이므로 \\(a,-a\\)가 서로 다른 영점이며 극의 총 차수가 2이므로 둘 다 단순하다.",
    "choices": [
      "\\(a,-a\\)",
      "\\(a\\) (이중 영점)",
      "\\(0,a\\)",
      "\\(-a\\) (이중 영점)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx26.stein.ch09.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소평면 전체에서 정칙인 타원함수는 상수이다.",
    "why": "콤팩트한 기본 평행사변형에서 유계이고 주기성으로 전평면에서 유계이다. 리우빌 정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx26.stein.ch09.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)의 유일한 극은 격자 법으로 원점에 있고, 주부분은 \\(z^{-3}+2z^{-2}\\)이다. 가능한 \\(f\\)는?",
    "why": "\\(\\wp^{\\prime}\\sim-2z^{-3}\\), \\(\\wp\\sim z^{-2}\\)이므로 주부분을 맞춘 뒤 차이는 상수이다.",
    "choices": [
      "\\(\\wp^{\\prime}+2\\wp\\)",
      "\\(-2\\wp^{\\prime}+\\wp\\)",
      "\\(-\\wp^{\\prime}/2+2\\wp\\)",
      "\\(\\wp^2+2\\wp\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx26.stein.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Lambda\\)에 대한 \\(\\wp\\)의 서로 다른 세 비영 반주기 값을 \\(e_1,e_2,e_3\\)라 하자. \\(\\prod_{j=1}^3(\\wp-e_j)^2/(\\wp^{\\prime})^2\\)의 기본영역 내 영점 총 중복도를 구하라. 답은 정수로 입력하라.",
    "why": "미분방정식 \\((\\wp^{\\prime})^2=4\\prod_j(\\wp-e_j)\\)으로 몫은 \\((\\wp^{\\prime})^2/16\\)이다. 원점에서 6차 극만 있으므로 영점 총 차수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx26.stein.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Lambda=\\mathbb Z+i\\mathbb Z\\)에서 영점이 \\(1/5,2/5\\), 극이 \\(i/5,b\\)인 타원함수를 원한다(모두 단순). 가능한 \\(b\\)는?",
    "why": "타원함수의 인자 합 조건은 \\(3/5-i/5-b\\in\\Lambda\\)이다. 차수가 0이고 이 조건을 만족하는 인자는 주인자이다.",
    "choices": [
      "\\(3/5+i/5\\)",
      "\\((3-i)/5\\)",
      "\\((1-i)/5\\)",
      "\\((2-i)/5\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx26.stein.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자에 대한 타원함수 중 원점에서만 최대 7차 극을 허용하고 홀함수인 것들의 복소 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "홀수 음의 지수만 가능하며 유수 합 조건으로 1차 항은 없다. \\(\\wp^{\\prime},\\wp^{(3)},\\wp^{(5)}\\)가 각각 3,5,7차 주항을 제공한다. 주부분을 제거하면 홀 상수는 0이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("stein-c",9,["cx26.stein.ch09"]);
MA.challenge.registerTopic("cx26.stein.ch10",[
  {
    "id": "cx26.stein.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta(z+\\tau)/\\theta(z)\\)의 유리형 연장식은?",
    "why": "급수에서 지표를 \\(n+1\\)로 바꾸면 된다.",
    "choices": [
      "\\(1\\)",
      "\\(e^{-\\pi i\\tau-2\\pi iz}\\)",
      "\\(e^{\\pi i\\tau+2\\pi iz}\\)",
      "\\(-1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx26.stein.ch10.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. 임의의 \\(a\\in\\mathbb C\\)에 대해 \\(\\theta(z+a)/\\theta(z)\\)가 \\(\\tau\\) 이동에서 얻는 승수는?",
    "why": "분자와 분모의 준주기 승수를 나누면 \\(e^{-2\\pi ia}\\)이다.",
    "choices": [
      "\\(e^{-2\\pi iz}\\)",
      "\\(e^{2\\pi ia}\\)",
      "\\(e^{-2\\pi ia}\\)",
      "\\(e^{-\\pi i\\tau}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx26.stein.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta(z)^3\\)의 기본영역 내 영점 총 중복도를 구하라. 답은 정수로 입력하라.",
    "why": "세타 함수는 격자 법으로 단순 영점 하나를 가지므로 세제곱의 중복도는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx26.stein.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta^{\\prime}/\\theta\\)는 항상 \\(\\mathbb Z+\\tau\\mathbb Z\\)에 대한 타원함수이다.",
    "why": "\\(\\tau\\) 이동 시 로그미분에 \\(-2\\pi i\\)가 더해지므로 거짓이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx26.stein.ch10.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(\\theta\\)의 격자 법 유일한 영점은?",
    "why": "\\(z=(1+\\tau)/2\\)에서 급수의 \\(n,-n-1\\) 항이 상쇄된다. 기본영역 영점 수는 1이다.",
    "choices": [
      "\\((1+\\tau)/2\\)",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(\\tau/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx26.stein.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(F(z)=e^{2\\pi imz}\\theta(z+\\tau/3)\\theta(z+2\\tau/3)/\\theta(z)^2\\)가 타원함수가 되게 하는 정수 \\(m\\)은?",
    "why": "1 이동은 자동으로 불변이다. \\(\\tau\\) 이동 승수는 \\(e^{2\\pi i(m-1)\\tau}\\)이며 허수부가 양수이므로 정확히 \\(m=1\\)이다.",
    "choices": [
      "-1",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx26.stein.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(h=(1+\\tau)/2\\), \\(a=1/4\\)라 하자. \\(F(z)=\\theta(z)^4/[\\theta(z)^2\\theta(z+a)\\theta(z-a)]\\)의 기본영역 내 극 총 차수를 구하라. 답은 정수로 입력하라.",
    "why": "승수는 상쇄된다. \\(h\\)에서 분모의 2차 영점이 분자의 4차 영점과 상쇄되어 2차 영점이 남는다. \\(h\\pm a\\)는 서로 및 \\(h\\)와 격자 법으로 달라 각각 단순 극이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx26.stein.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(G=(\\theta^{\\prime}/\\theta)^{\\prime}\\)라 하자. 격자 법으로 \\(G\\)의 유일한 극에서의 주부분은? \\(h=(1+\\tau)/2\\)이다.",
    "why": "로그미분의 준주기 가산 상수는 미분하면 사라진다. 단순 영점에서 로그미분은 \\(1/(z-h)\\)와 정칙항의 합이므로 미분의 주부분은 음의 이차항이다.",
    "choices": [
      "\\((z-h)^{-1}\\)",
      "\\((z-h)^{-2}\\)",
      "\\(-(z-h)^{-1}\\)",
      "\\(-(z-h)^{-2}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx26.stein.ch10.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi i nz}\\), \\(\\operatorname{Im}\\tau>0\\)라 하자. \\(F(z)=e^{2\\pi imz}[\\theta(z+(2+\\tau)/5)\\theta(z+1/3)/\\theta(z)^2]^r\\)가 \\(\\mathbb Z+\\tau\\mathbb Z\\)에 대한 타원함수가 되도록 하는 정수 \\(m\\)이 존재하는 최소 양의 정수 \\(r\\)을 구하라.",
    "why": "1 이동은 자동으로 불변이고 \\(\\tau\\) 이동 승수는 \\(e^{2\\pi i[(m-r/5)\\tau-11r/15]}\\)이다. 그 절댓값이 1이려면 \\(m=r/5\\)여야 하며, 이때 위상이 자명하려면 정확히 \\(15\\mid r\\)이어야 하므로 \\(r=15\\), \\(m=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  }
]);
MA.challenge.assignTopics("stein-c",10,["cx26.stein.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx26.stein.ch09.q01",
  "cx26.stein.ch09.q02",
  "cx26.stein.ch09.q03",
  "cx26.stein.ch09.q04",
  "cx26.stein.ch09.q05",
  "cx26.stein.ch09.q06",
  "cx26.stein.ch09.q07",
  "cx26.stein.ch09.q08",
  "cx26.stein.ch09.q09",
  "cx26.stein.ch10.q01",
  "cx26.stein.ch10.q02",
  "cx26.stein.ch10.q03",
  "cx26.stein.ch10.q04",
  "cx26.stein.ch10.q05",
  "cx26.stein.ch10.q06",
  "cx26.stein.ch10.q07",
  "cx26.stein.ch10.q08",
  "cx26.stein.ch10.q09"
] });
