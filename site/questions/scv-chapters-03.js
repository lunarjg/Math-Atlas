// Original bilingual chapter battles for range.
'use strict';
MA.challenge.registerTopic("sc03.range.ch05",[
  {
    "id": "sc03.range.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\rho=|z_1|^2+2|z_2|^2-1\\)의 Levi 행렬은?",
    "why": "혼합 복소 이계미분은 대각성분 1, 2를 준다.",
    "choices": [
      "\\(\\operatorname{diag}(2,4)\\)",
      "\\(\\operatorname{diag}(1,2)\\)",
      "\\(\\operatorname{diag}(1,-2)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc03.range.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\rho=|z_1|^2+|z_2|^2-1\\)에서 \\(p=(1,0)\\)의 복소 접공간은?",
    "why": "접조건은 \\(\\partial\\rho(p)v=v_1=0\\)이다.",
    "choices": [
      "\\(\\mathbb C^2\\)",
      "\\(v_2=0\\)",
      "\\(v_1=0\\)",
      "\\(\\operatorname{Re}v_1=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc03.range.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위공에서 \\(\\alpha=z_1d\\bar z_2\\)의 \\(\\bar\\partial\\) 원시함수는?",
    "why": "\\(z_1\\)은 정칙이고 \\(\\bar\\partial\\bar z_2=d\\bar z_2\\)이다.",
    "choices": [
      "\\(z_1\\bar z_2\\)",
      "\\(\\bar z_1z_2\\)",
      "\\(z_1z_2\\)",
      "\\(\\bar z_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc03.range.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\rho(z)=\\operatorname{Re}(2z_1+4iz_2)+|z_1|^2+|z_2|^2\\)라 하자. \\(\\sum_{j=1}^{2}|\\partial\\rho/\\partial z_j(0)|^2\\)을 구하라. 답은 정수로 입력하라.",
    "why": "원점에서 이차항의 일계미분은 영이다. 실수 일차항의 두 Wirtinger 미분값은 \\(1,2i\\)이므로 제곱 노름은 \\(1+4=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "sc03.range.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 함수 \\(u\\)에 대해 \\(\\bar\\partial u=\\alpha\\)이면 반드시 \\(\\bar\\partial\\alpha=0\\)이다.",
    "why": "\\(\\bar\\partial^2=0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc03.range.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\rho=\\operatorname{Re}z_2+|z_1|^2-4|z_2|^2\\)로 정의된 영역 \\(\\rho<0\\)의 원점에서 옳은 것은?",
    "why": "복소 접공간은 \\(v_2=0\\)이고 제한 Levi 형식은 \\(|v_1|^2\\)이다. 전체 행렬은 부정부호이다.",
    "choices": [
      "경계는 강한 유사볼록이 아니다",
      "경계는 강한 유사볼록이지만 전체 Levi 행렬은 부정부호이다",
      "전체 Levi 행렬은 양의 정부호이다",
      "원점은 경계의 특이점이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc03.range.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\mathbb C^2\\setminus\\{0\\}\\)에서 \\(\\alpha=(\\bar z_1\\,d\\bar z_2-\\bar z_2\\,d\\bar z_1)/|z|^4\\)라 하자. \\(\\alpha\\wedge dz_1\\wedge dz_2\\)는 원점에서의 Bochner–Martinelli 핵의 영이 아닌 상수배이다. \\(\\bar\\partial u=\\alpha\\)에 관해 옳은 설명은?",
    "why": "원점 밖에서 핵은 닫혀 있으므로 \\(\\bar\\partial\\alpha=0\\)이고 국소 Dolbeault 보조정리에 의해 \\(D\\)의 각 점 근방에서 해가 존재한다. 전역 해가 있다면 \\(d(u\\,dz_1\\wedge dz_2)=\\alpha\\wedge dz_1\\wedge dz_2\\)이므로 핵은 완전형식이다. 경계가 없는 단위구면에 Stokes 정리를 적용하면 그 적분은 \\(0\\)이어야 하지만, 정규화된 Bochner–Martinelli 핵의 적분은 \\(1\\)이다.",
    "choices": [
      "형식이 닫혀 있으므로 전역 해가 존재한다.",
      "어느 점에서도 국소 해가 존재할 수 없다.",
      "제거한 점이 고립되어 있으므로 전역 해가 존재한다.",
      "모든 점의 근방에서 국소 해가 존재하지만 전역 해는 없다."
    ],
    "answerIndex": 3
  },
  {
    "id": "sc03.range.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\rho=\\operatorname{Re}z_3+2|z_1|^2+3|z_2|^2-7|z_3|^2\\)라 하자. 원점에서 \\(e^{2\\rho}-1\\)의 Levi 형식을 복소 접공간에 제한한 행렬의 행렬식은? 표준 기저를 사용한다. 답은 정수로 입력하라.",
    "why": "접공간에서 \\(\\partial\\rho(v)=0\\)이므로 연쇄법칙의 제곱항은 사라진다. 제한 행렬은 \\(\\operatorname{diag}(4,6)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "sc03.range.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\alpha=(2\\bar z_1+3z_2)d\\bar z_1+(3z_1-4\\bar z_2)d\\bar z_2\\)라 하자. 단위공에서 \\(\\bar\\partial u=\\alpha\\)인 차수 2 이하의 다항식 중 순수 정칙 단항식이 없는 유일한 \\(u\\)의 \\(u(0,1/2)\\) 값의 2배는? 답은 정수로 입력하라.",
    "why": "적분하면 \\(u=\\bar z_1^2+3z_2\\bar z_1+3z_1\\bar z_2-2\\bar z_2^2\\)이다. 두 해의 차는 정칙이므로 정규화로 유일하다. 대입하면 \\(-1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("range",5,["sc03.range.ch05"]);
MA.challenge.registerTopic("sc03.range.ch06",[
  {
    "id": "sc03.range.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙영역의 정칙 볼록껍질을 정의할 때 사용하는 함수족은?",
    "why": "영역 전체에서 정칙인 모든 함수에 대한 절댓값 부등식을 사용한다.",
    "choices": [
      "상수함수만",
      "유계 다항식만",
      "영역의 모든 정칙함수",
      "실수값 연속함수만"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc03.range.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^2\\setminus\\{0\\}\\)의 모든 정칙함수에 대해 옳은 것은?",
    "why": "Hartogs 연장정리에 의해 고립된 구멍을 메울 수 있다.",
    "choices": [
      "전해석함수로 유일하게 연장된다",
      "원점에서 반드시 극을 갖는다",
      "반드시 상수이다",
      "원점에서 본질적 특이점을 갖는다"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc03.range.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D=\\{(z,w):|z|<1,|w|<1\\}\\)에서 \\(K=\\{|z|=|w|=1/2\\}\\)의 정칙 볼록껍질은?",
    "why": "두 변수에 차례로 최대절댓값 원리를 적용하고 좌표함수로 바깥점을 분리한다.",
    "choices": [
      "\\(K\\)",
      "\\(D\\)",
      "\\(\\{|z|+|w|\\le1/2\\}\\)",
      "\\(\\{|z|\\le1/2,|w|\\le1/2\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc03.range.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C^2\\)에 상대적인 \\(K=\\{(0,0),(1,0),(0,1)\\}\\)의 정칙 볼록껍질에는 점이 몇 개 있는가? 답은 정수로 입력하라.",
    "why": "\\(p\\notin K\\)이면 각 \\(q\\in K\\)에서 영이지만 \\(p\\)에서는 영이 아닌 아핀 일차함수를 택할 수 있다. 이 함수들의 곱은 \\(K\\)에서 영이지만 \\(p\\)에서는 영이 아니므로 \\(p\\)는 껍질에 속하지 않는다. 따라서 점은 \\(3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sc03.range.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙영역에서 모든 콤팩트 집합의 정칙 볼록껍질은 그 영역 안에서 콤팩트하다.",
    "why": "이는 정칙영역의 정칙 볼록성이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc03.range.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\{1<|z|<3,|w|<2\\}\\), \\(K=\\{|z|=2,|w|=1\\}\\)일 때 영역에 상대적인 정칙 볼록껍질은?",
    "why": "\\(z,1/z,w\\)가 각각 반지름의 상한과 하한을 강제한다. 고정된 \\(z\\)에서 최대절댓값 원리를 적용하면 나머지 포함관계가 성립한다.",
    "choices": [
      "\\(\\{1<|z|\\le2,|w|\\le1\\}\\)",
      "\\(\\{|z|=2,|w|\\le1\\}\\)",
      "\\(K\\)",
      "\\(D\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc03.range.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\{|z|<1,\\,1/2<|w|<1\\}\\cup\\{|z|<1/2,\\,|w|<1\\}\\)라 하자. \\(H\\)의 모든 정칙함수에 대해 성립하는 것은?",
    "why": "\\(1/2<|w|<1\\)에서 \\(w\\)에 대한 Laurent 급수로 전개하면 각 계수는 \\(|z|<1\\)에서 \\(z\\)의 정칙함수이다. \\(w\\)의 원판 전체가 포함되는 \\(|z|<1/2\\)에서 음의 지수 계수는 영이므로 항등정리에 의해 어디서나 영이다. 남은 Taylor 급수는 이중원판 전체로의 정칙 연장을 준다.",
    "choices": [
      "\\(|z|<1/2,\\,|w|<1\\)까지만 연장된다.",
      "\\(w\\)에 대한 음의 지수 Laurent 계수 중 영이 아닌 것이 반드시 있다.",
      "\\(|z|<1,\\,|w|<1\\)로 정칙 연장된다.",
      "반드시 \\(w\\)에 의존하지 않는다."
    ],
    "answerIndex": 2
  },
  {
    "id": "sc03.range.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(1/(1-2z-w)\\)의 원점 Taylor 급수를 생각하자. \\(|z|^2+|w|^2<m/50\\)의 모든 점에서 이 급수가 절대수렴하게 하는 최대 양의 정수 \\(m\\)은?",
    "why": "\\(k\\)차 항들의 절댓값 합은 \\((2|z|+|w|)^k\\)이므로 절대수렴은 \\(2|z|+|w|<1\\)과 동치이다. 코시–슈바르츠 부등식 \\(2|z|+|w|\\le\\sqrt5\\sqrt{|z|^2+|w|^2}\\)으로 \\(m\\le10\\)이면 충분하다. \\(m>10\\)이면 점 \\((2/5,1/5)\\)가 공 안에 들어가지만 \\(2|z|+|w|=1\\)이므로 그 점에서 절댓값의 합은 발산한다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "sc03.range.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\{1/2<|z|<2\\}\\)라 하자. \\(f(z,w)=z^{-3}(1-w)^{-2}+z^{-1}w^2\\)를 \\(A\\times\\{|w|<1\\}\\)에서 Laurent–Taylor 전개한다. \\(z^{-3}w^4\\)의 계수에서 \\(z^{-1}w^2\\)의 계수의 7배를 빼면? 답은 정수로 입력하라.",
    "why": "\\((1-w)^{-2}=\\sum_{j\\ge0}(j+1)w^j\\)이고 Laurent 지수가 다르므로 두 계수는 5와 1이다. 결과는 \\(5-7=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("range",6,["sc03.range.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sc03.range.ch05.q01",
  "sc03.range.ch05.q02",
  "sc03.range.ch05.q03",
  "sc03.range.ch05.q04",
  "sc03.range.ch05.q05",
  "sc03.range.ch05.q06",
  "sc03.range.ch05.q07",
  "sc03.range.ch05.q08",
  "sc03.range.ch05.q09",
  "sc03.range.ch06.q01",
  "sc03.range.ch06.q02",
  "sc03.range.ch06.q03",
  "sc03.range.ch06.q04",
  "sc03.range.ch06.q05",
  "sc03.range.ch06.q06",
  "sc03.range.ch06.q07",
  "sc03.range.ch06.q08",
  "sc03.range.ch06.q09"
] });
