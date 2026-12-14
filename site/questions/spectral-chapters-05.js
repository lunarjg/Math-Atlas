// Original bilingual chapter battles for hislop-sigal.
'use strict';
MA.challenge.registerTopic("sp05.hislop.ch03",[
  {
    "id": "sp05.hislop.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반직선에서 \\(-u\\prime\\prime=-9u\\)를 만족하는 영이 아닌 제곱적분 가능 해의 형태는?",
    "why": "일반해의 증가 지수항은 제곱적분 가능성에 의해 제외된다.",
    "choices": [
      "\\(Ce^{3x}\\)",
      "\\(Ce^{-3x}\\)",
      "\\(C\\cos 3x\\)",
      "\\(Cx\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp05.hislop.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u(x)=e^{-2|x|}\\)일 때 \\(e^{a|x|}u\\in L^2(\\mathbb R)\\)인 실수 \\(a\\)의 범위는?",
    "why": "제곱의 지수는 \\(2(a-2)|x|\\)이므로 음의 계수가 필요하다.",
    "choices": [
      "\\(a\\le2\\)",
      "\\(a>2\\)",
      "\\(a<2\\)",
      "\\(a=2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp05.hislop.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Agmon 가중치 \\(e^F\\)를 사용하는 에너지 항에서 유효 퍼텐셜은 무엇인가? \\(H=-\\Delta+V\\), 고유값 \\(E\\), 실수 가중함수 \\(F\\)이다.",
    "why": "부분적분 후 가중치 미분의 제곱이 차감된다.",
    "choices": [
      "\\(V-E-|\\nabla F|^2\\)",
      "\\(V+E\\)",
      "\\(V-E+|\\nabla F|^2\\)",
      "\\(E-V\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp05.hislop.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x>0\\)에서 \\(u(x)=e^{-4x}\\)라 하자. \\(4\\|e^{2x}u\\|_{L^2(0,\\infty)}^2\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "제곱 피적분함수는 \\(e^{-4x}\\)이며 양의 반직선에서 적분하면 \\(1/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "sp05.hislop.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V-E\\ge 20\\)인 외부 영역에서 \\(F=a|x|\\)를 쓴다. \\(V-E-|\\nabla F|^2\\ge 4\\)를 이 하한만으로 보장하는 최대 음이 아닌 정수 \\(a\\)는?",
    "why": "\\(20-a^2\\ge4\\)이므로 최대값은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sp05.hislop.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(x)=e^{-3x}(1+x)^{-1}\\)인 양의 반직선 함수에 대해 임계 가중치 \\(e^{3x}\\)를 곱한다. 결과의 성질은?",
    "why": "결과는 \\((1+x)^{-1}\\)로 제곱적분 가능하지만 적분 가능하지 않다.",
    "choices": [
      "둘 다 불가능",
      "둘 다 가능",
      "적분만 가능",
      "제곱적분만 가능"
    ],
    "answerIndex": 3
  },
  {
    "id": "sp05.hislop.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 유계 퍼텐셜 \\(V\\)가 무한대에서 0으로 수렴하고 \\(H=-\\Delta+V\\)의 고유값이 \\(-4\\)이다. 표준 Agmon 외부 양성 조건으로 보장되는 가중 제곱적분 범위는?",
    "why": "\\(V+4-a^2\\)가 외부에서 양의 하한을 가지려면 \\(a<2\\)이면 충분하다. 임계값은 이 논증으로 보장되지 않는다.",
    "choices": [
      "\\(0\\le a\\le2\\)",
      "\\(0\\le a<2\\)",
      "\\(2<a<4\\)",
      "\\(a\\ge4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp05.hislop.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(x,y)=e^{-3|x|-4|y|}\\)이다. \\(e^{a\\sqrt{x^2+y^2}}u\\in L^2(\\mathbb R^2)\\)인 최대 음이 아닌 정수 \\(a\\)는?",
    "why": "\\(3|x|+4|y|\\ge3\\sqrt{x^2+y^2}\\)이므로 2는 가능하다. \\(a\\ge3\\)이면 \\(x>0,0<y<1\\)에서 가중 함수가 \\(e^{-4}\\) 이상이므로 발산한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sp05.hislop.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속 함수 \\(u\\)에 대해 \\(e^{|x|}u\\in L^2(\\mathbb R)\\)이면 반드시 \\(e^{|x|}u(x)\\to0\\) (\\(x\\to+\\infty\\))이다.",
    "why": "정수 \\(n\\ge1\\)에서 높이 1, 반폭 \\(2^{-n-2}\\)인 삼각형 봉우리의 합을 \\(f\\)라 하면 연속이고 제곱적분 가능하지만 0으로 수렴하지 않는다. \\(u=e^{-|x|}f\\)가 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hislop-sigal",3,["sp05.hislop.ch03"]);
MA.challenge.registerTopic("sp05.hislop.ch08",[
  {
    "id": "sp05.hislop.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "조밀하게 정의된 연산자 \\(T\\)가 자기수반이기 위한 조건은?",
    "why": "작용과 정의역이 모두 수반과 일치해야 한다.",
    "choices": [
      "대칭성만",
      "닫힘만",
      "\\(T=T^*\\) (정의역 포함)",
      "유계성만"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp05.hislop.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 함수 \\(u\\)에 대한 분포 의미의 Kato 부등식은? \\(s=\\overline u/|u|\\)이며 영점에서는 0으로 둔다. \\(u,\\Delta u\\in L^1_{\\mathrm{loc}}\\)라 가정한다.",
    "why": "국소 적분 가능한 \\(u,\\Delta u\\)에 대해 절댓값의 볼록성으로 해당 부등식이 성립한다.",
    "choices": [
      "\\(\\Delta|u|\\ge\\operatorname{Re}(s\\Delta u)\\)",
      "\\(\\Delta|u|\\le\\operatorname{Re}(s\\Delta u)\\)",
      "\\(\\Delta|u|=-|\\Delta u|\\)",
      "\\(\\Delta|u|=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp05.hislop.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비유계 자기수반 \\(A\\)와 유계 자기수반 \\(B\\)에 대해 \\(A+B\\)가 자기수반인 정의역은?",
    "why": "유계 대칭 섭동 정리에 의해 원래 정의역을 유지한다.",
    "choices": [
      "\\(D(B)\\)",
      "\\(D(A)\\)",
      "\\(\\{0\\}\\)",
      "\\(D(A^2)\\)만"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp05.hislop.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분포 의미에서 \\((|x|)\\prime\\prime=c\\delta_0\\)이다. 정수 \\(c\\)는?",
    "why": "일차 미분의 점프는 \\(1-(-1)=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sp05.hislop.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\operatorname{diag}(-2,3)\\)이다. \\(A^*A\\)의 대각합은? 답은 정수로 입력하라.",
    "why": "대각성분은 4와 9이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "sp05.hislop.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T=-i\\,d/dx\\)를 \\(L^2(0,1)\\)의 \\(C_c^\\infty(0,1)\\)에서 정의한다. 어느 설명이 옳은가?",
    "why": "부분적분으로 대칭이다. 수반 정의역은 \\(H^1(0,1)\\)이고 폐포 정의역은 \\(H_0^1(0,1)\\)이므로 본질적 자기수반이 아니다.",
    "choices": [
      "자기수반이다",
      "대칭이 아니다",
      "대칭이지만 본질적 자기수반이 아니다",
      "본질적 자기수반이지만 자기수반은 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp05.hislop.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 자기수반이고 대칭 섭동 \\(B\\)가 \\(D(A)\\)에서 \\(\\|Bu\\|\\le\\frac34\\|Au\\|+7\\|u\\|\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "상대 유계 상수가 1 미만이므로 Kato–Rellich 정리를 적용한다. 양성이나 유계성은 따르지 않는다.",
    "choices": [
      "합은 양의 연산자이다",
      "합은 유계이다",
      "섭동은 영연산자이다",
      "합은 \\(D(A)\\)에서 자기수반이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "sp05.hislop.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(x)=e^{5ix}\\)이다. \\((|u|)\\prime\\prime-\\operatorname{Re}(\\overline u u\\prime\\prime/|u|)\\)의 상수값을 구하라. 답은 정수로 입력하라.",
    "why": "절댓값은 1이고 \\(u\\prime\\prime=-25u\\)이므로 차이는 25이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "sp05.hislop.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비유계 자기수반 연산자 \\(A\\)에 대한 대칭 섭동의 최적 상대 경계가 정확히 \\(1\\)이면, \\(D(A)\\) 위에서의 합은 자기수반일 수 없다.",
    "why": "\\(B=A\\)로 두면 최적 상대 경계는 \\(1\\)이다. 더 작은 경계는 \\(A\\)가 유계임을 강제하기 때문이다. 하지만 \\(A+B=2A\\)는 같은 정의역에서 자기수반이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hislop-sigal",8,["sp05.hislop.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sp05.hislop.ch03.q01",
  "sp05.hislop.ch03.q02",
  "sp05.hislop.ch03.q03",
  "sp05.hislop.ch03.q04",
  "sp05.hislop.ch03.q05",
  "sp05.hislop.ch03.q06",
  "sp05.hislop.ch03.q07",
  "sp05.hislop.ch03.q08",
  "sp05.hislop.ch03.q09",
  "sp05.hislop.ch08.q01",
  "sp05.hislop.ch08.q02",
  "sp05.hislop.ch08.q03",
  "sp05.hislop.ch08.q04",
  "sp05.hislop.ch08.q05",
  "sp05.hislop.ch08.q06",
  "sp05.hislop.ch08.q07",
  "sp05.hislop.ch08.q08",
  "sp05.hislop.ch08.q09"
] });
