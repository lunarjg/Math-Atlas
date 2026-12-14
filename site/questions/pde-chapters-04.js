// Original bilingual chapter battles for folland-pde.
'use strict';
MA.challenge.registerTopic("pd04.folland.ch03",[
  {
    "id": "pd04.folland.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(-\\Delta\\)의 기본해는?",
    "why": "구면을 통한 음의 법선 미분의 적분이 1이다.",
    "choices": [
      "\\(-1/(4\\pi|x|)\\)",
      "\\(1/(4\\pi|x|)\\)",
      "\\(1/|x|^2\\)",
      "\\(\\log|x|\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd04.folland.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 닫힌 곡면에서 \\(-\\Delta\\)의 단층 퍼텐셜에 매끄러운 밀도를 사용한다. 경계에서 연속인 것은?",
    "why": "단층 퍼텐셜의 값은 연속이나 법선 미분에는 일반적으로 점프가 있다.",
    "choices": [
      "법선 미분만",
      "모든 이계 미분",
      "퍼텐셜의 값",
      "어느 것도 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd04.folland.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반지름 3인 구면에 밀도 2를 둔다. 핵 \\(1/(4\\pi|x-y|)\\)의 단층 퍼텐셜의 중심값은? 답은 정수로 입력하라.",
    "why": "면적은 \\(36\\pi\\)이므로 값은 \\(2\\cdot36\\pi/(12\\pi)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "pd04.folland.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 유계 영역의 경계에 지지된 단층 퍼텐셜은 경계 밖의 각 연결 성분에서 조화함수이다.",
    "why": "핵은 특이점 밖에서 조화적이며 경계 밖에서는 적분 안에서 미분할 수 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd04.folland.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=1/(4\\pi|x-y|)\\), \\(D\\phi=\\int_{\\partial\\Omega}\\partial_{\\nu_y}G\\,\\phi\\,dS_y\\)이고 법선은 외향이다. \\(\\phi=1\\)일 때 내부값은?",
    "why": "발산정리와 \\(\\Delta_yG=-\\delta_x\\)에 의해 내부값은 -1이다.",
    "choices": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd04.folland.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위구에서 \\(-\\Delta\\)의 단층 퍼텐셜 밀도가 구면조화함수 \\(Y_2\\)이다. 경계값은?",
    "why": "내외부 해는 각각 \\(ar^2Y_2,ar^{-3}Y_2\\)이다. 외향 미분의 외부값 빼기 내부값은 \\(-5aY_2=-Y_2\\)이다.",
    "choices": [
      "\\(Y_2/5\\)",
      "\\(Y_2/3\\)",
      "\\(-Y_2/5\\)",
      "\\(2Y_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd04.folland.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반지름 2와 4인 두 동심 구면의 상수 밀도를 각각 \\(a,b\\)라 하자. \\(-\\Delta\\)의 기본해를 쓰는 두 단층 퍼텐셜의 합이 반지름 4 밖에서 0이고 중심값이 12이다. 안쪽 구면 밀도 \\(a\\)를 정수로 구하라.",
    "why": "바깥 퍼텐셜은 \\((4a+16b)/r\\), 중심값은 \\(2a+4b\\)이다. 첫 식이 0이므로 \\(b=-a/4\\); 중심값 식에서 \\(a=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "pd04.folland.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 유계 연결 영역에서 조화함수의 내부 Neumann 문제를 푼다. 주어진 매끄러운 외향 법선 미분 \\(g\\)에 필요한 조건과 유일성은?",
    "why": "발산정리로 총 유량은 0이어야 하고 Green 항등식으로 두 해의 차이는 상수이다. 이 조건은 가해성에도 충분하다.",
    "choices": [
      "조건 없이 유일",
      "\\(\\int g\\,dS=0\\), 상수 차이까지 유일",
      "\\(g>0\\), 유일",
      "경계값도 반드시 지정"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd04.folland.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "바깥으로 향한 법선을 쓰는 단위 구면에서 \\(G=1/(4\\pi|x-y|)\\), \\(D\\phi=\\int_{S^2}\\partial_{\\nu_y}G\\,\\phi\\,dS_y\\)이다. \\(\\phi(y)=k y_3\\)이고 내부에서 \\(D\\phi(0,0,1/2)=-3\\)일 때 정수 \\(k\\)를 구하라. 이중층의 위아래 법선 미분은 연속이라고 써도 된다.",
    "why": "\\(Y_1(\\theta)=\\theta_3\\)로 두면 내부와 외부는 \\(arY_1,br^{-2}Y_1\\)이고 법선 미분의 연속성은 \\(a=-2b\\)이다. 값의 외부 빼기 내부 점프는 \\(b-a=k\\)이다. 주어진 값에서 \\(a=-6\\), \\(b=3\\), 따라서 \\(k=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("folland-pde",3,["pd04.folland.ch03"]);
MA.challenge.registerTopic("pd04.folland.ch08",[
  {
    "id": "pd04.folland.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "푸리에 변환을 \\(\\hat u(\\xi)=\\int e^{-ix\\xi}u(x)\\,dx\\)로 정의한다. \\(\\partial_x\\)의 기호는?",
    "why": "부분적분으로 얻는다.",
    "choices": [
      "\\(-i\\xi\\)",
      "\\(\\xi^2\\)",
      "\\(i\\xi\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd04.folland.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^n\\)에서 기호 \\((1+|\\xi|^2)^{-3/2}\\)의 정확한 차수는?",
    "why": "큰 주파수에서 \\(|\\xi|^{-3}\\)과 비교 가능하고 미분마다 차수가 하나씩 감소한다.",
    "choices": [
      "-3",
      "-2",
      "0",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd04.folland.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 4인 타원적 Fourier 승수 \\((1+|\\xi|^2)^2\\)의 역연산자는 \\(H^2\\)를 어느 \\(H^s\\)로 동형 사상하는가? 정수 \\(s\\)를 구하라.",
    "why": "역승수의 차수는 -4이므로 Sobolev 지수가 4 증가한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "pd04.folland.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에서 차수 2인 미분 연산자 \\(\\partial_{x_1}^2\\)는 타원적이다.",
    "why": "주기호 \\(-\\xi_1^2\\)는 \\((0,1)\\)에서 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd04.folland.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린집합에서 고전적 의사미분 연산자 \\(P\\)가 적절한 지지(proper support)를 가진다. 항상 성립하는 것은?",
    "why": "의사국소성에 의해 새로운 특이 지지를 만들지 않는다.",
    "choices": [
      "모든 분포를 매끄럽게 만든다",
      "항상 가역이다",
      "항상 미분 연산자이다",
      "\\(\\operatorname{sing\\,supp}Pu\\subseteq\\operatorname{sing\\,supp}u\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd04.folland.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "스칼라 고전적 기호 \\(a\\in S^2\\), \\(b\\in S^3\\)의 적절히 지지된 Kohn–Nirenberg 연산자를 생각한다. 교환자의 보장되는 최대 차수는?",
    "why": "차수 5인 곱 \\(ab-ba\\)가 소거되고 첫 미분 항은 차수 4이다.",
    "choices": [
      "5",
      "4",
      "3",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd04.folland.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=-i\\partial_x\\), \\(X u=xu\\), \\([A,B]=AB-BA\\)로 둔다. \\(S=[[D^4,X^2],X]\\)의 모든 항을 \\(X\\)가 \\(D\\) 왼쪽에 있도록 정리할 때, 항 \\(XD^2u\\)의 정수 계수를 구하라.",
    "why": "첫 교환자는 \\(-8iXD^3-12D^2\\)이다. \\([D^m,X]=-imD^{m-1}\\)이므로 바깥 교환자에서 \\(XD^2\\)의 계수는 \\((-8i)(-3i)=-24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-24"
    }
  },
  {
    "id": "pd04.folland.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린집합에서 적절히 지지된 타원적 고전적 연산자 \\(P\\)의 차수가 2이고 분포 \\(u\\)에 대해 \\(Pu\\in H^3_{\\mathrm{loc}}\\)이다. 보장되는 정칙성은?",
    "why": "차수 -2의 국소 매개역을 적용하면 2차 정칙성을 얻고 평활 나머지는 모든 국소 Sobolev 공간에 속한다.",
    "choices": [
      "\\(H^6_{\\mathrm{loc}}\\)",
      "\\(C^\\infty\\)",
      "\\(H^5_{\\mathrm{loc}}\\)",
      "\\(H^7_{\\mathrm{loc}}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd04.folland.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb R/(2\\pi\\mathbb Z)\\)에서 Fourier 모드 \\(e^{ikx}\\)에 대한 승수 \\(p(k)=(k^2-4)(k^2-9)\\)를 생각한다. 타원적 연산자 \\(P\\)의 복소수 핵 차원은? 답은 정수로 입력하라.",
    "why": "주기호는 \\(\\xi^4\\)이지만 유한 주파수 \\(k=\\pm2,\\pm3\\)에서 승수가 0이다. 네 모드가 핵의 기저이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("folland-pde",8,["pd04.folland.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pd04.folland.ch03.q01",
  "pd04.folland.ch03.q02",
  "pd04.folland.ch03.q03",
  "pd04.folland.ch03.q04",
  "pd04.folland.ch03.q05",
  "pd04.folland.ch03.q06",
  "pd04.folland.ch03.q07",
  "pd04.folland.ch03.q08",
  "pd04.folland.ch03.q09",
  "pd04.folland.ch08.q01",
  "pd04.folland.ch08.q02",
  "pd04.folland.ch08.q03",
  "pd04.folland.ch08.q04",
  "pd04.folland.ch08.q05",
  "pd04.folland.ch08.q06",
  "pd04.folland.ch08.q07",
  "pd04.folland.ch08.q08",
  "pd04.folland.ch08.q09"
] });
