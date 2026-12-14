// Original bilingual chapter battles for gilbarg-trudinger.
'use strict';
MA.challenge.registerTopic("pd07.gilbarg.ch05",[
  {
    "id": "pd07.gilbarg.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 노름공간의 닫힌 선형부분공간은 어떤 공간인가?",
    "why": "닫힌 부분공간은 모든 코시 수열의 극한을 포함한다.",
    "choices": [
      "반드시 유한차원",
      "Banach 공간",
      "반드시 Hilbert 공간",
      "반드시 비분리 공간"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd07.gilbarg.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실 Hilbert 공간에서 \\(x\\perp y\\), \\(\\|x\\|=3,\\|y\\|=4\\)일 때 \\(\\|x-y\\|\\)는?",
    "why": "피타고라스 항등식으로 제곱은 \\(9+16=25\\)이다.",
    "choices": [
      "1",
      "7",
      "5",
      "25"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd07.gilbarg.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C[0,1]\\)에 최대 노름을 주고 \\(F(f)=\\int_0^1 f(t)\\,dt\\)라 하자. 연산자 노름은?",
    "why": "적분의 절댓값은 최대 노름 이하이고 \\(f=1\\)에서 등호이다.",
    "choices": [
      "1",
      "0",
      "2",
      "무한대"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd07.gilbarg.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^3\\)의 표준 내적에서 \\((2,-1,4)\\)를 \\((1,1,0)\\)에 수직인 평면에 직교사영한다. 사영의 세 번째 좌표는? 답은 정수로 입력하라.",
    "why": "법선의 세 번째 좌표가 0이므로 변하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pd07.gilbarg.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Hilbert 공간의 모든 코시 수열은 노름에서 수렴한다.",
    "why": "Hilbert 공간은 내적 노름에 대해 완비이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd07.gilbarg.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=C[0,1]\\)에 적분 노름 \\(\\|f\\|_1\\)을 주고 \\(T_n f=n\\int_0^{1/n}f(t)\\,dt\\)라 하자. 옳은 것은?",
    "why": "각 함수에서 평균은 \\(f(0)\\)으로 수렴한다. 그러나 지지집합이 \\([0,1/n]\\)인 연속 삼각형 함수로 \\(\\|T_n\\|=n\\)을 얻는다. 공간은 완비가 아니다.",
    "choices": [
      "점별 유계가 아니다",
      "연산자 노름은 모두 1이다",
      "균등유계 원리와 모순이다",
      "점별 유계이나 연산자 노름은 비유계이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd07.gilbarg.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실 Hilbert 공간에서 유계 자기수반 연산자 \\(A\\)가 \\(\\langle Ax,x\\rangle\\ge 2\\|x\\|^2\\)를 만족한다. 반드시 옳은 것은?",
    "why": "Cauchy–Schwarz로 \\(\\|Ax\\|\\ge2\\|x\\|\\)이므로 치역은 닫혀 있다. 치역의 직교여공간은 핵과 같아 0이다.",
    "choices": [
      "\\(A\\)는 반드시 스칼라 연산자이다",
      "\\(A\\)는 전단사이고 \\(\\|A^{-1}\\|\\le1/2\\)",
      "\\(A\\)의 치역은 진부분공간이다",
      "\\(\\|A\\|\\le2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd07.gilbarg.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2(0,1)\\)에서 \\(f(t)=12t^2\\)를 \\(\\operatorname{span}\\{1,t\\}\\)에 직교사영하면 \\(a+bt\\)이다. \\(a+b\\)를 구하라. 답은 정수로 입력하라.",
    "why": "직교 조건은 \\(a+b/2=4\\), \\(a/2+b/3=3\\)이다. 따라서 \\(b=12,a=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "pd07.gilbarg.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)에 유클리드 노름을 주고 \\(M=\\{(x,y,z):x+2y+2z=0\\}\\)라 하자. 몫공간 \\(\\mathbb R^3/M\\)에서 \\((2,2,3)\\)의 동치류의 노름은? 답은 정수로 입력하라.",
    "why": "대표 벡터들의 최소 노름은 \\(M\\)의 법선 방향 성분의 길이이다. 따라서 \\(|2+4+6|/\\|(1,2,2)\\|=12/3=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("gilbarg-trudinger",5,["pd07.gilbarg.ch05"]);
MA.challenge.registerTopic("pd07.gilbarg.ch06",[
  {
    "id": "pd07.gilbarg.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Delta u=0\\)인 고전해를 뜻하는 조건은?",
    "why": "고전해는 여기서 내부에서 두 번 연속 미분 가능하고 방정식을 점별로 만족한다.",
    "choices": [
      "\\(u\\in C^2(\\Omega),\\ \\Delta u=0\\) 점별",
      "\\(u\\in L^2\\)만 만족",
      "경계에서만 방정식 만족",
      "모든 연속함수"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd07.gilbarg.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0<\\alpha<1\\)이고 \\(f\\in C^{0,\\alpha}\\)일 때 Poisson 방정식의 표준 내부 Schauder 정칙성은?",
    "why": "내부 Schauder 정리는 \\(\\Delta u=f\\)의 해에 국소적으로 두 차수의 Hölder 정칙성을 더한다.",
    "choices": [
      "\\(C^{0,\\alpha}\\)만",
      "\\(C^\\infty\\) 항상",
      "\\(C^{2,\\alpha}_{\\mathrm{loc}}\\)",
      "\\(C^{3,\\alpha}_{\\mathrm{loc}}\\) 항상"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd07.gilbarg.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(Lu=2u_{xx}+2u_{xy}+2u_{yy}\\)의 주계수 행렬의 최소 고윳값은?",
    "why": "행렬의 대각성분은 2, 비대각성분은 1이므로 고윳값은 1과 3이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "pd07.gilbarg.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(\\Delta u=8\\), 경계에서 \\(u=0\\)이다. 고전해의 중심값은? 답은 정수로 입력하라.",
    "why": "\\(u=2(x^2+y^2-1)\\)은 조건을 만족하고 최대원리로 유일하다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "pd07.gilbarg.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 연결 영역에서 경계까지 연속인 조화함수는 경계값이 모두 0이면 항등적으로 0이다.",
    "why": "최대원리를 함수와 그 음수에 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pd07.gilbarg.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 유계 영역에서 \\(L_t=(1-t)\\Delta+tL\\)로 연속성 방법을 적용한다. \\(L\\)은 균등 타원형이고 계수는 Hölder 연속이며 영차 계수는 0 이하이다. 동차 Dirichlet 조건에서 가역인 매개변수 집합의 닫힘을 보이는 핵심은?",
    "why": "균일 Schauder 추정과 최대원리로 \\(\\|u\\|_{2,\\alpha}\\le C\\|L_tu\\|_{0,\\alpha}\\)를 얻는다. 균일 역노름과 연산자 노름 연속성으로 극한에서도 가역성을 얻는다.",
    "choices": [
      "각 해의 점별 미분 가능성만",
      "매개변수별 상수가 발산해도 되는 추정",
      "영차 계수의 양성",
      "매개변수에 독립적인 선험적 추정"
    ],
    "answerIndex": 3
  },
  {
    "id": "pd07.gilbarg.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\((0,\\pi)\\)에서 \\(u''+cu=0\\), 양 끝에서 \\(u=0\\)이다. 다음 중 유일성이 실패하는 경우는?",
    "why": "\\(c=4\\)이면 \\(\\sin(2x)\\)가 비영 해이다. 나머지 비양수 계수에서는 최대원리 또는 에너지 항등식으로 유일하다.",
    "choices": [
      "\\(c=0\\)",
      "\\(c=-1\\)",
      "\\(c=4\\)",
      "\\(c=-4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pd07.gilbarg.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "타원 영역 \\(x^2/4+y^2<1\\)에서 \\(4u_{xx}+u_{yy}=8\\)이고 경곗값이 \\(u=x^2-4y^2\\)이다. \\(u_{xx}(0,0)\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "\\(x^2-4y^2\\)에 주어진 연산자를 적용하면 영이다. 보정항 \\(2(x^2/4+y^2-1)\\)은 경계에서 영이고, 연산자를 적용하면 \\(8\\)이다. 최대 원리로 해가 유일하며, \\(x\\)의 이계 미분은 두 항에서 \\(2+1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "pd07.gilbarg.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0<x<1\\)에서 \\((1+x)u''+2u'=6(1+x)\\), \\(u(0)=0,u(1)=2\\)이다. \\(u'(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "적분인자로 \\(((1+x)^2u')'=6(1+x)^2\\)이다. 따라서 \\(u'=2(1+x)+C/(1+x)^2\\). 경계 차는 \\(3+C/2=2\\)이므로 \\(C=-2\\), 초기 미분은 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("gilbarg-trudinger",6,["pd07.gilbarg.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pd07.gilbarg.ch05.q01",
  "pd07.gilbarg.ch05.q02",
  "pd07.gilbarg.ch05.q03",
  "pd07.gilbarg.ch05.q04",
  "pd07.gilbarg.ch05.q05",
  "pd07.gilbarg.ch05.q06",
  "pd07.gilbarg.ch05.q07",
  "pd07.gilbarg.ch05.q08",
  "pd07.gilbarg.ch05.q09",
  "pd07.gilbarg.ch06.q01",
  "pd07.gilbarg.ch06.q02",
  "pd07.gilbarg.ch06.q03",
  "pd07.gilbarg.ch06.q04",
  "pd07.gilbarg.ch06.q05",
  "pd07.gilbarg.ch06.q06",
  "pd07.gilbarg.ch06.q07",
  "pd07.gilbarg.ch06.q08",
  "pd07.gilbarg.ch06.q09"
] });
