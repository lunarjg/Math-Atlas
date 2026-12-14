// Original bilingual chapter battles for narasimhan.
'use strict';
MA.challenge.registerTopic("cx39.narasimhan.ch10",[
  {
    "id": "cx39.narasimhan.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 \\(|f|\\ge 1/4\\)인 유계 정칙함수 \\(f\\)의 코로나 역원은?",
    "why": "\\(1/f\\)는 정칙이고 절댓값이 \\(4\\) 이하이다.",
    "choices": [
      "\\(f\\)",
      "\\(1/f\\)",
      "\\(4f\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx39.narasimhan.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(f_1=z\\), \\(f_2=1-z\\)일 때 \\(|f_1|+|f_2|\\)의 정확한 최솟값은?",
    "why": "삼각부등식으로 \\(1\\) 이상이며 \\(z=0\\)에서 등호이다.",
    "choices": [
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx39.narasimhan.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 정칙함수 \\(f_1\\),\\(f_2\\)에 대해 \\(f_1g_1+f_2g_2=1\\)이고 각 \\(|g_j|\\le 5\\)라면 반드시 성립하는 것은?",
    "why": "\\(1\\le 5(|f_1|+|f_2|)\\)이다.",
    "choices": [
      "\\(|f_1|+|f_2|\\ge 1/5\\)",
      "\\(|f_1|\\ge 1/5\\)",
      "\\(|f_2|\\ge 1/5\\)",
      "\\(|f_1|+|f_2|\\ge 5\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx39.narasimhan.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f_1=z^2\\), \\(f_2=1-2z\\)이고 \\(g_2=1+2z\\)일 때 상수 \\(g_1\\)이 베주 항등식 \\(f_1g_1+f_2g_2=1\\)을 만족한다. \\(g_1\\)은? 답은 정수로 입력하라.",
    "why": "곱은 \\(1-4z^2\\)이므로 \\(g_1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx39.narasimhan.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 공통 영점이 없는 유계 정칙함수 두 개는 항상 유계 코로나 해를 갖는다.",
    "why": "\\(1-z\\)와 \\((1-z)^2\\)는 공통 영점이 없지만 \\(z\\to 1\\)에서 동시에 \\(0\\)으로 간다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx39.narasimhan.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(f_1=z\\), \\(f_2=1-z\\)를 \\(h_1=f_1+zf_2\\), \\(h_2=f_2\\)로 바꾼다. \\(h_1u+h_2v=1\\)인 해는?",
    "why": "\\(f_1+f_2=1\\)이고 \\(f_1=h_1-zh_2\\)이므로 \\(u=1\\), \\(v=1-z\\)이다.",
    "choices": [
      "\\((1,1)\\)",
      "\\((1,z)\\)",
      "\\((0,1)\\)",
      "\\((1,1-z)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx39.narasimhan.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(f_1=z\\), \\(f_2=1-z\\)의 각 성분에 \\(S(z)=\\exp (-(1+z)/(1-z))\\)를 곱한다. 옳은 것은?",
    "why": "\\(S\\)는 영점 없는 유계 정칙함수지만 실수축을 따라 \\(1\\)로 접근하면 \\(0\\)으로 간다. 따라서 공통 영점은 없으나 균일 하한이 없다. 실제로 원판에서 \\(\\operatorname{Re}((1+z)/(1-z))=(1-|z|^2)/|1-z|^2>0\\)이므로 \\(S\\)는 유계이다. 수정된 두 함수의 절댓값 합이 그 반지름을 따라 \\(0\\)으로 가므로 유계 해는 없다.",
    "choices": [
      "공통 영점이 생긴다",
      "공통 영점은 없지만 유계 해는 없다",
      "\\(S\\)의 역원이 유계이다",
      "원래 해가 그대로 성립한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx39.narasimhan.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 유계 정칙함수 \\(g_1,g_2\\)가 \\(zg_1+(1-z)g_2=1\\)과 \\(g_1(0)=-2\\)를 만족한다. \\(g_2^\\prime(0)\\)의 값은 무엇인가? 답은 정수로 입력하라.",
    "why": "\\(0\\)을 대입하면 \\(g_2(0)=1\\)이다. 식을 미분하고 \\(0\\)을 대입하면 \\(g_1(0)-g_2(0)+g_2^\\prime(0)=0\\)이므로 \\(g_2^\\prime(0)=3\\)이다. 실제로 \\(g_1=1-3(1-z)\\), \\(g_2=1+3z\\)는 주어진 조건을 만족하는 유계 해이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx39.narasimhan.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(f_1=z(z-1/2)\\), \\(f_2=(z-1/2)(z+1/2)\\), \\(f_3=z(z+1/2)\\)라 하자. 유계 정칙함수를 계수로 하는 선형결합으로 \\(1\\)을 나타내는 데 필요한 생성원의 최소 개수는? 답은 정수로 입력하라.",
    "why": "어느 두 생성원도 원판 안에 공통 영점이 있으므로 한 개나 두 개로는 불가능하다. 세 생성원을 쓰면 전개하여 \\(2f_1-4f_2+2f_3=1\\)임을 확인할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("narasimhan",10,["cx39.narasimhan.ch10"]);
MA.challenge.registerTopic("cx39.narasimhan.ch11",[
  {
    "id": "cx39.narasimhan.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면에서 \\(u(x,y)=x^2-2y^2\\)의 분류는?",
    "why": "라플라시안은 \\(-2\\)이므로 초조화이지만 준조화가 아니다.",
    "choices": [
      "조화",
      "준조화이지만 조화 아님",
      "초조화이지만 조화 아님",
      "둘 다 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx39.narasimhan.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 경계값 \\(\\cos (3\\theta )\\)의 조화 확장은?",
    "why": "실수부 \\(\\Re (z^3)\\)는 조화이며 경계값이 일치한다.",
    "choices": [
      "\\(r^3\\cos (3\\theta )\\)",
      "\\(r \\cos (3\\theta )\\)",
      "\\(r^2\\cos (3\\theta )\\)",
      "\\(\\cos (3\\theta )\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx39.narasimhan.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 조화함수 \\(x+y\\)와 \\(2x-y\\)의 점별 최댓값은 평면에서 어떤 함수인가?",
    "why": "유한 최댓값은 준조화이며 두 아핀 함수의 값이 같은 직선에서 미분 불가능하다.",
    "choices": [
      "항상 조화",
      "준조화이지만 조화 아님",
      "초조화이지만 조화 아님",
      "연속이 아님"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx39.narasimhan.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 경계값 \\(6+4\\cos \\theta -2\\sin (2\\theta )\\)를 갖는 조화함수의 원점 값은? 답은 정수로 입력하라.",
    "why": "평균값 정리에서 비상수 푸리에 항의 평균은 \\(0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx39.narasimhan.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면에서 매끄러운 실함수가 원점을 중심으로 하는 모든 원에서 준평균 부등식을 만족하면 평면 전체에서 준조화이다.",
    "why": "\\(u(x,y)=x^3\\)을 택하자. 대칭성에 의해 원점을 중심으로 하는 모든 원에서 평균은 \\(u(0,0)=0\\)이다. 하지만 \\(x<0\\)에서 \\(\\Delta u=6x<0\\)이므로 준조화가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx39.narasimhan.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 단위원판에서 바깥 원의 경계값은 \\(0\\), 빠진 원점의 경계값은 \\(1\\)로 지정한다. 모든 경계점에서 연속인 조화해에 대해 옳은 것은?",
    "why": "원점 근처 유계이므로 제거 가능하다. 확장된 해는 최대원리에 의해 \\(0\\)이므로 원점 경계값과 모순이다.",
    "choices": [
      "유일한 해가 \\(\\log  r\\)이다",
      "상수 \\(1\\)이 해이다",
      "해가 무한히 많다",
      "해가 없다"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx39.narasimhan.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(u=\\log |z-1/2|\\)를 영점에서 \\(-\\infty\\)로 정의한다. 원판에서 조화이고 경계까지 연속으로 연장되어 같은 경계값을 갖는 함수는?",
    "why": "\\(|z|=1\\)에서 \\(|z-1/2|=|1-z/2|\\)이고 \\(1-z/2\\)는 원판에서 영점이 없다.",
    "choices": [
      "\\(\\log |z-1/2|\\)",
      "\\(\\log |z|\\)",
      "\\(\\log |1-z/2|\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx39.narasimhan.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환영역 \\(e^{-2}<|z|<1\\)에서 안쪽 경계값 \\(7\\), 바깥 경계값 \\(-3\\)인 연속 디리클레 해의 \\(|z|=e^{-1}\\)에서 값은? 답은 정수로 입력하라.",
    "why": "유일성 및 회전 대칭으로 해는 \\(A \\log  r+B\\)이다. \\(B=-3\\), \\(A=-5\\)이므로 중간 로그 반지름에서 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx39.narasimhan.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(u=|z|^4-3|z|^2+4\\)이다. \\(u+c|z|^2\\)가 원판 전체에서 준조화가 되게 하는 최소 정수 \\(c\\)는?",
    "why": "라플라시안은 \\(16|z|^2-12+4c\\)이다. 원점에서 \\(c\\ge 3\\)이 필요하며 이 조건은 충분하다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("narasimhan",11,["cx39.narasimhan.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx39.narasimhan.ch10.q01",
  "cx39.narasimhan.ch10.q02",
  "cx39.narasimhan.ch10.q03",
  "cx39.narasimhan.ch10.q04",
  "cx39.narasimhan.ch10.q05",
  "cx39.narasimhan.ch10.q06",
  "cx39.narasimhan.ch10.q07",
  "cx39.narasimhan.ch10.q08",
  "cx39.narasimhan.ch10.q09",
  "cx39.narasimhan.ch11.q01",
  "cx39.narasimhan.ch11.q02",
  "cx39.narasimhan.ch11.q03",
  "cx39.narasimhan.ch11.q04",
  "cx39.narasimhan.ch11.q05",
  "cx39.narasimhan.ch11.q06",
  "cx39.narasimhan.ch11.q07",
  "cx39.narasimhan.ch11.q08",
  "cx39.narasimhan.ch11.q09"
] });
