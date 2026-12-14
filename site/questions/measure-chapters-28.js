// Original bilingual chapter battles for rca.
'use strict';
MA.challenge.registerTopic("mt28.rudin.ch10",[
  {
    "id": "mt28.rudin.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f\\)가 단위원판에서 정칙이고 \\(|x|<1/4\\)인 모든 실수 \\(x\\)에 대해 \\(f(x)=x+ix^2\\)를 만족한다. \\(f(i/2)\\)의 값은?",
    "why": "정칙함수 \\(f(z)-(z+iz^2)\\)가 원판 안의 실수 구간에서 영이므로 항등정리에 의해 항등적으로 영이다. \\(z=i/2\\)를 대입하면 \\(i/2-i/4=i/4\\)이다.",
    "choices": [
      "\\(-i/4\\)",
      "\\(3i/4\\)",
      "\\(i/4\\)",
      "\\(i/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt28.rudin.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 단위원에서 \\(\\int_{|z|=1} \\frac{e^z}{z-2}\\,dz\\)의 값은?",
    "why": "피적분함수가 닫힌 원판의 근방에서 정칙이므로 코시 정리를 적용한다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\pi i e^2\\)",
      "\\(2\\pi i\\)",
      "\\(-\\pi i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt28.rudin.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점 중심 원판에서 정칙인 \\(f\\)가 \\(f(\\bar z)=\\overline{f(z)}\\)를 만족한다. 원점에서의 Taylor 계수에 대해 반드시 성립하는 것은?",
    "why": "\\(f(z)=\\sum a_nz^n\\)이면 \\(\\overline{f(\\bar z)}=\\sum\\bar a_nz^n\\)이다. 두 함수가 같으므로 Taylor 전개의 유일성에 의해 각 \\(n\\)에서 \\(a_n=\\bar a_n\\)이다.",
    "choices": [
      "짝수 지표의 계수가 영이다",
      "모든 계수가 실수이다",
      "모든 계수가 순허수이다",
      "모든 계수가 음이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt28.rudin.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(\\sin z-z)/z^2\\)를 원점으로 정칙 연장한다. 원점에서의 영점 차수는? 답은 정수로 입력하라.",
    "why": "분자의 첫 영이 아닌 항은 \\(-z^3/3!\\)이다. \\(z^2\\)로 나누면 영이 아닌 일차항이 남는다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "mt28.rudin.ch10.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f\\)가 전해석함수이면 \\(z\\mapsto\\overline{f(z)}\\)도 전해석함수이다.",
    "why": "\\(f(z)=z\\)가 반례이다. \\(\\bar z\\)의 원점에서의 차분몫은 실수 방향에서 \\(1\\), 순허수 방향에서 \\(-1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt28.rudin.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 닫힌 단위원판의 근방에서 정칙이고 영점이 없으며 단위원에서 \\(|f|=1\\)이다. 반드시 성립하는 것은?",
    "why": "\\(f\\)와 \\(1/f\\)에 최대절댓값 원리를 각각 적용하면 원판 내부에서 \\(|f|\\le1\\)과 \\(|f|\\ge1\\)을 얻는다. 내부에서 최댓값을 달성하므로 \\(f\\)는 원판에서 상수이다.",
    "choices": [
      "원판에서 단사이다",
      "\\(|f(0)|<1\\)",
      "원판에서 절댓값 \\(1\\)인 상수이다",
      "원판에서 \\(f(z)=z\\)이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt28.rudin.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0<|z|<1\\)에서 정칙인 함수 중 원점으로 정칙 연장되지 않으면서 모든 \\(n\\ge2\\)에 대해 \\(f(1/n)=0\\)인 것은?",
    "why": "\\(\\sin(\\pi/z)\\)는 지정된 영점을 가지며 \\(z=it\\), \\(t\\to0^+\\)에서 비유계이다. 다른 선택지는 지정된 영점 조건을 만족하지 않는다.",
    "choices": [
      "\\(z\\sin(\\pi z)\\)",
      "\\(1/z\\)",
      "\\(e^{1/z}\\)",
      "\\(\\sin(\\pi/z)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt28.rudin.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 근방에서 정의된 \\(1+6z+5z^2\\)의 정칙 제곱근 \\(f\\)가 \\(f(0)=1\\)을 만족한다. \\(f^{(3)}(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "상수항이 1이므로 국소 제곱근이 존재한다. \\(f=1+az+bz^2+cz^3+\\cdots\\)를 대입하면 \\(a=3,b=-2,c=6\\)이므로 답은 36이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "mt28.rudin.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 방향 원 \\(|z|=2\\)에서 \\(\\frac{1}{2\\pi i}\\int \\frac{z^4}{(z-1)^2(z+1)}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
    "why": "부분분수 분해 또는 작은 원들에 대한 코시 공식으로 \\(z=1\\)의 기여는 \\((z^4/(z+1))^\\prime|_{z=1}=7/4\\), \\(z=-1\\)의 기여는 \\(1/4\\)이다. 합은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("rca",10,["mt28.rudin.ch10"]);
MA.challenge.registerTopic("mt28.rudin.ch11",[
  {
    "id": "mt28.rudin.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 조화함수 \\(u:\\mathbb R^2\\to\\mathbb R\\)의 조화성을 보존하는 변환은?",
    "why": "\\((x,y)\\mapsto(-y,x)\\)는 회전이므로 라플라시안을 보존한다. 조화함수 \\(u=x^2-y^2\\)를 대입하면 첫째와 셋째가 배제되고, \\(u=xy\\)는 마지막 전단변환을 배제한다.",
    "choices": [
      "\\((x,y)\\mapsto u(2x,y)\\)",
      "\\((x,y)\\mapsto u(-y,x)\\)",
      "\\((x,y)\\mapsto u(x^2,y)\\)",
      "\\((x,y)\\mapsto u(x+y,y)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt28.rudin.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면 영역 위의 실수값 조화함수 \\(u,v\\)의 곱 \\(uv\\)가 조화일 필요충분조건은?",
    "why": "\\(\\Delta u=\\Delta v=0\\)이므로 곱의 미분법칙에서 \\(\\Delta(uv)=2\\nabla u\\cdot\\nabla v\\)를 얻는다.",
    "choices": [
      "두 함수가 모두 상수일 때에만",
      "두 함수의 기울기가 같을 때에만",
      "두 함수가 모두 음이 아니면 언제나",
      "모든 점에서 두 기울기 벡터가 직교할 때에만"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt28.rudin.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u(x,y)=2xy\\)의 조화켤레 \\(v\\) 중 \\(v(0,0)=0\\)이고 \\(u+iv\\)가 정칙인 것은?",
    "why": "코시–리만 방정식에서 \\(v_y=2y, v_x=-2x\\)이므로 \\(v=y^2-x^2\\).",
    "choices": [
      "\\(y^2-x^2\\)",
      "\\(x^2-y^2\\)",
      "\\(2xy\\)",
      "\\(x^2+y^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt28.rudin.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 단위원판 근방의 실수값 조화함수 \\(u\\)에 대해 \\(\\int_{|z|=1}\\partial u/\\partial n\\,ds\\)를 구하라. \\(n\\)은 바깥 방향 단위 법선이다. 답은 정수로 입력하라.",
    "why": "발산정리에 의해 원판 위에서 \\(\\Delta u=0\\)을 적분한 값이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "mt28.rudin.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 열린집합에서 실수값 조화함수가 내부에서 전역 최댓값을 달성하면 상수이다.",
    "why": "조화함수의 강한 최대 원리이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt28.rudin.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 조화인 실수값 \\(u\\)가 실수축까지 연속이고 실수축에서 값이 \\(0\\)이다. 어느 추가 조건에서 \\(u=0\\)이 반드시 따르는가?",
    "why": "유계인 \\(u\\)를 홀수 반사하면 평면 전체에서 유계인 조화함수가 된다. 따라서 상수이고 홀수 대칭에 의해 영이다. 다른 세 조건의 반례는 각각 \\(y,-y,xy\\)이다.",
    "choices": [
      "음이 아니다",
      "양이 아니다",
      "절댓값이 유계이다",
      "다항식 성장 조건을 만족한다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt28.rudin.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C\\setminus\\{3\\}\\)에서 \\(u(z)=\\log|z-3|\\)라 하자. \\(v(z)=u(1/\\bar z)\\)에 대한 옳은 설명은?",
    "why": "\\(|1/\\bar z-3|=|1-3z|/|z|\\)이므로 \\(v(z)=\\log|1-3z|-\\log|z|\\)이다. \\(0,1/3\\)을 제외하면 조화이며 두 제외점은 모두 제거 불가능한 로그 특이점이다.",
    "choices": [
      "\\(|z|=1\\)인 점에서만 조화이다",
      "\\(0,1/3\\)을 제외하면 조화이고 두 특이점은 제거 불가능하다",
      "\\(0\\)으로는 조화 연장되지만 \\(1/3\\)으로는 연장되지 않는다",
      "유일한 특이점은 \\(3\\)이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt28.rudin.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판 \\(D\\)에서 경계값 \\(\\cos\\theta+2\\sin(2\\theta)\\)의 연속 조화 확장을 \\(u\\)라 하자. \\(\\pi^{-1}\\int_D|\\nabla u|^2\\,dA\\)를 구하라. 답은 정수로 입력하라.",
    "why": "조화 확장은 \\(r\\cos\\theta+2r^2\\sin(2\\theta)\\)이다. Green 항등식에 의해 \\(\\int_D|\\nabla u|^2dA=\\int_{\\partial D}u\\,\\partial_nu\\,ds\\)이다. 바깥 방향 법선미분은 \\(\\cos\\theta+4\\sin(2\\theta)\\)이므로 교차항은 직교성에 의해 적분값이 \\(0\\)이고 제곱항은 \\(\\pi+8\\pi=9\\pi\\)를 기여한다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "mt28.rudin.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(z)=3\\log|z-1|-2\\log|z+1|\\)라 하자. \\(C\\)는 반시계 방향 원 \\(|z-1|=1/2\\)와 시계 방향 원 \\(|z|=3\\)을 합한 적분 경로이다. \\(d^cu=-u_y\\,dx+u_x\\,dy\\)에 대해 \\((2\\pi)^{-1}\\int_C d^cu\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(d^c\\log|z-a|\\)의 적분을 \\(2\\pi\\)로 나누면 \\(a\\)에 대한 감김수이다. 첫 원은 \\(3\\)을, 둘째 원은 \\(-3+2=-1\\)을 기여하므로 합은 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("rca",11,["mt28.rudin.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt28.rudin.ch10.q01",
  "mt28.rudin.ch10.q02",
  "mt28.rudin.ch10.q03",
  "mt28.rudin.ch10.q04",
  "mt28.rudin.ch10.q05",
  "mt28.rudin.ch10.q06",
  "mt28.rudin.ch10.q07",
  "mt28.rudin.ch10.q08",
  "mt28.rudin.ch10.q09",
  "mt28.rudin.ch11.q01",
  "mt28.rudin.ch11.q02",
  "mt28.rudin.ch11.q03",
  "mt28.rudin.ch11.q04",
  "mt28.rudin.ch11.q05",
  "mt28.rudin.ch11.q06",
  "mt28.rudin.ch11.q07",
  "mt28.rudin.ch11.q08",
  "mt28.rudin.ch11.q09"
] });
