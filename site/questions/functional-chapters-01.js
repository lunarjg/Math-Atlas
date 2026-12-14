// Original bilingual chapter battles for brezis.
'use strict';
MA.challenge.registerTopic("fa01.brezis.ch08",[
  {
    "id": "fa01.brezis.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "구간 \\((0,2)\\)에서 \\(u(x)=|x-1|\\)의 약도함수는?",
    "why": "연속인 조각별 선형 함수이므로 약도함수는 거의 모든 점에서 고전적 기울기와 같다.",
    "choices": [
      "\\(1\\)",
      "\\(\\operatorname{sgn}(x-1)\\)",
      "\\(-1\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa01.brezis.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H^1(0,1)\\)에서 어느 함수가 \\(H_0^1(0,1)\\)에 속하는가?",
    "why": "양 끝점의 경계 자취이 모두 영이어야 한다.",
    "choices": [
      "\\(x\\)",
      "\\(1-x\\)",
      "\\(x(1-x)\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa01.brezis.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "구간 \\((0,1)\\)의 함수 \\(u(x)=3x^2\\)에 대해 \\(\\int_0^1|u'|^2\\,dx\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(36\\int_0^1x^2\\,dx=12\\).",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "fa01.brezis.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H^1(0,1)\\)에서 \\(a(u,v)=\\int_0^1u' v'\\,dx\\)가 강제적이지 않음을 보이는 함수는?",
    "why": "영이 아닌 상수 함수의 에너지는 영이다.",
    "choices": [
      "\\(u=1\\)",
      "\\(u=x\\)",
      "\\(u=x^2\\)",
      "\\(u=\\sin(\\pi x)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa01.brezis.ch08.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in L^2(0,1)\\), \\(V=\\{v\\in H^1(0,1):v(0)=0\\}\\)라 하자. \\(u\\in V\\)가 모든 \\(v\\in V\\)에 대해 \\(\\int_0^1u'v'\\,dx=\\int_0^1fv\\,dx\\)를 만족하면 반드시 \\(u'(1)=0\\)이고 \\(u'(0)=\\int_0^1 f\\,dx\\)이다.",
    "why": "콤팩트 지지 시험 함수로부터 \\(u''=-f\\)가 분포 의미에서 성립하므로 \\(u'\\in H^1(0,1)\\)이고 양 끝 자취가 존재한다. 부분적분과 \\(v(1)\\)의 자유로부터 \\(u'(1)=0\\)이고, \\(u''=-f\\)를 적분하면 \\(u'(0)=\\int_0^1 f\\,dx\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa01.brezis.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in L^2(0,1)\\)의 적분이 3이라고 하자. \\(-u''=f\\), \\(u(0)=0,\\ u'(1)+u(1)=2\\)의 약한 정식화는 \\(V=\\{v\\in H^1(0,1):v(0)=0\\}\\)를 사용한다. 다음 중 어느 진술이 옳은가?",
    "why": "부분적분으로 좌변은 \\(\\int_0^1u'v'\\,dx+u(1)v(1)\\), 우변은 \\(\\int_0^1fv\\,dx+2v(1)\\)이다. Poincaré 부등식과 자취 추정으로 Lax–Milgram을 적용한다. 분포 방정식으로 \\(u'\\in H^1\\)이고, 적분하면 \\(u'(0)=u'(1)+3=5-u(1)\\)이다.",
    "choices": [
      "좌변에는 \\(u(1)v(1)\\)이 필요 없고 \\(u'(0)=5\\)이다.",
      "우변의 경계항은 \\(-2v(1)\\)이고 \\(u'(0)=1-u(1)\\)이다.",
      "\\(\\int_0^1 f\\,dx\\ne0\\)이므로 약해가 존재하지 않는다.",
      "유일한 약해가 존재하고 \\(u'(0)+u(1)=5\\)이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa01.brezis.ch08.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구간 \\((0,1)\\)에서 \\(-u''=24x\\), \\(u(0)=u(1)=0\\)의 유일한 약해에 대해 \\(2u(1/2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "적분과 경계조건으로 \\(u=4x-4x^3\\)를 얻는다. 이 고전해는 약해이며 Poincaré 부등식으로 유일하다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fa01.brezis.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in L^2(0,1)\\)에 대한 순수 Neumann 문제 \\(-u''=f, u'(0)=u'(1)=0\\)의 해 존재 및 유일성 조건은?",
    "why": "상수 시험 함수로 평균 영 조건을 얻고, 평균 영 부분공간에서 Poincaré 부등식과 Lax–Milgram 정리를 적용한다.",
    "choices": [
      "항상 유일하다",
      "\\(\\int_0^1 f=0\\)일 때 존재하며 상수 차이까지 유일하다",
      "항상 존재하지만 유일하지 않다",
      "평균이 영이어도 존재하지 않는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa01.brezis.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V_h=\\operatorname{span}\\{x(1-x)\\}\\)에서 \\(\\int_0^1u_h'v'\\,dx=\\int_0^1 10x^2v\\,dx\\)를 모든 \\(v\\in V_h\\)에 대해 만족시키는 \\(u_h=cx(1-x)\\)의 \\(2c\\)를 구하라. 답은 정수로 입력하라.",
    "why": "기저 함수로 시험하면 \\(c/3=10(1/4-1/5)=1/2\\). 이는 Galerkin 근사이며 전체 시험 공간의 약해라고 단정할 수 없다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("brezis",8,["fa01.brezis.ch08"]);
MA.challenge.registerTopic("fa01.brezis.ch09",[
  {
    "id": "fa01.brezis.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Omega=(0,1)^2\\)에서 \\(u(x,y)=xy^2\\)의 약기울기는?",
    "why": "매끄러운 함수의 약편도함수는 고전적 편도함수와 같다.",
    "choices": [
      "\\((2xy,y^2)\\)",
      "\\((y,2x)\\)",
      "\\((y^2,2xy)\\)",
      "\\((xy,xy)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa01.brezis.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 정사각형에서 \\(u=x(1-x)\\)가 \\(H_0^1\\)에 속하지 않는 이유는?",
    "why": "수평 변에서 경계 자취이 거의 모든 점에서 영이 아니다.",
    "choices": [
      "기울기가 적분 불가능하다",
      "수평 변의 경계 자취이 영이 아니다",
      "수직 변의 경계 자취이 영이 아니다",
      "함수가 연속이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa01.brezis.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Omega=(0,2)^2\\), \\(u=x+2y\\)일 때 \\(\\int_\\Omega |\\nabla u|^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "기울기의 제곱 노름은 5이고 면적은 4이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "fa01.brezis.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 Lipschitz 영역 \\(\\Omega\\)에서 \\(H_0^1(\\Omega)\\) 위 Dirichlet 에너지의 강제성을 직접 보장하는 부등식은?",
    "why": "Poincaré 부등식은 함수의 \\(L^2\\) 노름을 기울기의 노름으로 제어한다.",
    "choices": [
      "Poincaré 부등식",
      "Young 부등식",
      "삼각 부등식",
      "Jensen 부등식"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa01.brezis.ch09.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "삼차원 단위 공에서 \\(u_\\alpha(x)=|x|^{-\\alpha}\\), \\(\\alpha>0\\)라 하자. \\(u_\\alpha\\in H^1\\)이면 \\(u_\\alpha\\)는 반드시 \\(L^8\\)에도 속한다.",
    "why": "구면좌표에서 기울기의 제곱 적분에는 \\(\\int_0^1r^{-2\\alpha}\\,dr\\)가 들어가므로 \\(H^1\\) 조건은 \\(\\alpha<1/2\\)이다. 이 범위에서는 반지름 \\(\\varepsilon\\)인 안쪽 구면의 부분적분 경계항이 \\(O(\\varepsilon^{2-\\alpha})\\)이므로 고전적 기울기가 약기울기다. \\(L^8\\) 조건은 \\(\\int_0^1r^{2-8\\alpha}\\,dr<\\infty\\), 즉 \\(\\alpha<3/8\\)이므로 \\(\\alpha=2/5\\)가 반례다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa01.brezis.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 Lipschitz 영역 \\(\\Omega\\subset\\mathbb R^2\\)에서 \\(a(u,v)=\\int_\\Omega (A\\nabla u)\\cdot\\nabla v\\), \\(A=\\begin{pmatrix}2&3\\\\-3&1\\end{pmatrix}\\)이다. \\(H_0^1\\)에서 어떤 결론이 옳은가?",
    "why": "반대칭 부분은 이차형식에서 사라져 \\(a(u,u)\\ge\\|\\nabla u\\|_2^2\\)이다. 연속성과 강제성으로 Lax–Milgram을 적용한다.",
    "choices": [
      "비대칭이므로 강제성이 없다",
      "모든 우변에 해가 없다",
      "상수 함수만 해가 된다",
      "모든 연속 선형 우변에 유일한 약해가 있다"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa01.brezis.ch09.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Omega=(0,1)^2\\)에서 영 Dirichlet 조건과 \\(-\\Delta u=2\\pi^2\\sin(\\pi x)\\sin(\\pi y)\\)를 만족하는 약해의 \\(4u(1/2,1/2)\\)를 구하라. 매끄러운 대표 함수을 사용하라. 답은 정수로 입력하라.",
    "why": "변수분리 함수 \\(u=\\sin(\\pi x)\\sin(\\pi y)\\)가 방정식과 경계를 만족한다. 에너지 유일성으로 이것이 약해이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fa01.brezis.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 Lipschitz 영역에서 \\(u_n\\rightharpoonup u\\)가 \\(H_0^1(\\Omega)\\)에서 성립한다. 반드시 성립하는 결론은?",
    "why": "Rellich 콤팩트성과 약극한의 유일성으로 전체 수열이 \\(L^2\\)에서 강수렴한다.",
    "choices": [
      "\\(\\nabla u_n\\to\\nabla u\\)가 \\(L^2\\)에서 성립한다",
      "균등수렴한다",
      "\\(u_n\\to u\\)가 \\(L^2\\)에서 성립한다",
      "어떤 항 이후에는 모든 항이 극한과 같다."
    ],
    "answerIndex": 2
  },
  {
    "id": "fa01.brezis.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Omega=(0,1)^2\\), \\(\\phi=x(1-x)y(1-y)\\), \\(\\psi=(2x-1)\\phi\\)라 하자. \\(V_h=\\operatorname{span}\\{\\phi,\\psi\\}\\)에서 \\(\\int_\\Omega\\nabla u_h\\cdot\\nabla v\\,dx\\,dy=\\int_\\Omega 312xv\\,dx\\,dy\\)를 모든 \\(v\\in V_h\\)에 대해 만족하는 \\(u_h=c\\phi+d\\psi\\)의 \\(c+d\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(x\\mapsto1-x\\)에서 \\(\\phi\\)는 짝이고 \\(\\psi\\)는 홀이므로 두 함수는 에너지 내적에서 직교한다. 일차원 적분을 곱해 에너지는 각각 \\(1/45,\\ 13/1575\\), 우변은 각각 \\(13/3,\\ 13/15\\)이다. 따라서 \\(c=195,\\ d=105\\)이고 합은 300이다.",
    "written": {
      "type": "integer",
      "expected": "300"
    }
  }
]);
MA.challenge.assignTopics("brezis",9,["fa01.brezis.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa01.brezis.ch08.q01",
  "fa01.brezis.ch08.q02",
  "fa01.brezis.ch08.q03",
  "fa01.brezis.ch08.q04",
  "fa01.brezis.ch08.q05",
  "fa01.brezis.ch08.q06",
  "fa01.brezis.ch08.q07",
  "fa01.brezis.ch08.q08",
  "fa01.brezis.ch08.q09",
  "fa01.brezis.ch09.q01",
  "fa01.brezis.ch09.q02",
  "fa01.brezis.ch09.q03",
  "fa01.brezis.ch09.q04",
  "fa01.brezis.ch09.q05",
  "fa01.brezis.ch09.q06",
  "fa01.brezis.ch09.q07",
  "fa01.brezis.ch09.q08",
  "fa01.brezis.ch09.q09"
] });
