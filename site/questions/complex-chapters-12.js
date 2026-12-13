// Original bilingual chapter battles for gamelin.
'use strict';
MA.challenge.registerTopic("cx12.gamelin.ch09",[
  {
    "id": "cx12.gamelin.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 쌍곡 선요소를 \\(2|dz|/(1-|z|^2)\\)로 정한다. 원점에서 \\(1/2\\)까지의 거리는?",
    "why": "반지름 방향 측지선을 적분하면 \\(\\log((1+r)/(1-r))=\\log 3\\)이다.",
    "choices": [
      "\\(\\log 2\\)",
      "\\(\\log 3\\)",
      "\\(2\\log 3\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx12.gamelin.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판 정칙 자기 사상 \\(f\\)가 \\(f(0)=0\\), \\(f(1/3)=i/3\\)을 만족한다. 가능한 사상은?",
    "why": "영이 아닌 점에서 슈바르츠 보조정리의 등호가 성립하므로 회전이며 회전 인자는 \\(i\\)이다.",
    "choices": [
      "\\(z\\mapsto -iz\\)",
      "\\(z\\mapsto iz^2\\)",
      "\\(z\\mapsto iz\\)",
      "\\(z\\mapsto z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx12.gamelin.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면에서 \\(C(w)=(w-i)/(w+i)\\)를 사용한다. \\(C(2i)\\)는?",
    "why": "분자와 분모는 각각 \\(i,3i\\)이다.",
    "choices": [
      "\\(1/3\\)",
      "\\(-1/3\\)",
      "\\(i/3\\)",
      "\\(3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx12.gamelin.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 원판 자기 사상 \\(f\\)가 \\(f(0)=0\\)을 만족한다. \\(|f\\prime(0)|\\)의 가능한 최댓값을 정수로 입력하라.",
    "why": "슈바르츠 보조정리로 상한은 1이며 항등 사상이 이를 달성한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx12.gamelin.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면의 쌍곡 선요소 \\(|dw|/\\operatorname{Im}w\\)에 대해 \\(w\\mapsto 2w+1\\)은 등거리 사상이다.",
    "why": "분자와 분모가 모두 두 배가 되며 역함수도 상반평면을 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx12.gamelin.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정칙 원판 자기 사상 \\(f\\)가 \\(f(0)=1/2\\), \\(f(1/2)=0\\)을 만족한다. 반드시 성립하는 것은?",
    "why": "두 점의 유사쌍곡 거리가 모두 \\(1/2\\)이므로 슈바르츠–피크 등호에 의해 자기동형이다. 두 점 조건이 회전 인자까지 결정한다.",
    "choices": [
      "\\(f(z)=1/2-z\\)",
      "\\(f(z)=z^2-1/4\\)",
      "\\(f(z)=(z-1/2)/(1-z/2)\\)",
      "\\(f(z)=(1/2-z)/(1-z/2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx12.gamelin.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판의 정칙 자기 사상 \\(f\\)가 \\(f(1/2)=1/3\\)이고 \\(f(0)\\in\\mathbb R\\)이다. \\(f(0)\\)의 가능한 값 전체는?",
    "why": "\\(t=f(0)\\)라 하면 슈바르츠–피크 부등식으로 \\(|(t-1/3)/(1-t/3)|\\le1/2\\)이므로 \\(-1/5\\le t\\le5/7\\)이다. 역으로 \\(\\phi_a(z)=(z-a)/(1-az)\\)에 대해 \\(g=\\phi_{1/3}\\circ f\\circ\\phi_{1/2}^{-1}\\)가 \\(g(0)=0\\), \\(g(-1/2)=\\phi_{1/3}(t)\\)가 되도록 \\(g(z)=-2\\phi_{1/3}(t)z\\)를 택하면 이 구간의 모든 값을 얻는다.",
    "choices": [
      "\\([-1/2,1/2]\\)",
      "\\([-1/5,5/7]\\)",
      "\\((-1/5,5/7)\\)",
      "\\([0,5/7]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx12.gamelin.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정칙 원판 자기 사상 \\(f\\)가 \\(f(0)=f\\prime(0)=0\\)을 만족한다. \\(f(1/2)=1/4\\)이면 \\(f\\prime\\prime(0)\\)의 값을 정수로 입력하라.",
    "why": "슈바르츠 보조정리를 두 번 적용하면 \\(|f(z)|\\le |z|^2\\)이다. 내부 등호로 \\(f(z)/z^2\\)가 상수 1이므로 이계도함수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx12.gamelin.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "선요소가 \\(|dw|/\\operatorname{Im}w\\)인 상반평면에서 \\(p=(-3+4i)/5\\)와 \\(q=(3+4i)/5\\) 사이의 쌍곡 거리를 \\(d\\)라 하자. \\(e^{d/2}\\)를 정수로 입력하라.",
    "why": "실수 Möbius 자기동형 \\(w\\mapsto (w+1)/(1-w)\\)은 쌍곡 등거리이고 두 점을 각각 \\(i/2,2i\\)로 보낸다. 허수축 측지선을 따라 \\(d=\\int_{1/2}^2dy/y=\\log 4\\)이므로 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("gamelin",9,["cx12.gamelin.ch09"]);
MA.challenge.registerTopic("cx12.gamelin.ch10",[
  {
    "id": "cx12.gamelin.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(u(x,y)=x^2-y^2\\)의 조화켤레 중 원점에서 0인 것은?",
    "why": "코시–리만 방정식은 \\(v_y=2x, v_x=2y\\)를 준다.",
    "choices": [
      "\\(-2xy\\)",
      "\\(x^2+y^2\\)",
      "\\(2xy\\)",
      "\\(xy\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx12.gamelin.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반원판에서 정칙이고 지름까지 연속인 \\(f\\)가 지름에서 순허수 값을 갖는다. 이 조건을 만족하는 모든 \\(f\\)에 적용되는 하반원판 반사 공식은?",
    "why": "\\(-if\\)에 실수 경계값 반사 원리를 적용하고 다시 \\(i\\)를 곱한다.",
    "choices": [
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(f(\\bar z)\\)",
      "\\(-f(\\bar z)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx12.gamelin.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "극좌표 \\(z=re^{i\\theta}\\)를 사용한다. 원점을 뺀 평면에서 조화함수인 것은?",
    "why": "\\(r^{-2}\\cos(2\\theta)=\\operatorname{Re}(z^{-2})\\)는 조화이다. 극좌표에서 \\(\\Delta(r^p\\cos(m\\theta))=(p^2-m^2)r^{p-2}\\cos(m\\theta)\\)이므로 나머지 선택지는 조화가 아니다.",
    "choices": [
      "\\(r^{-2}\\cos\\theta\\)",
      "\\(r\\cos(2\\theta)\\)",
      "\\(r^2\\)",
      "\\(r^{-2}\\cos(2\\theta)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx12.gamelin.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u(x,y)=e^{2x}\\cos(ay)+xy\\)가 평면 전체에서 조화이다. \\(a\\ge0\\)일 때 \\(a\\)를 정수로 입력하라.",
    "why": "\\(\\Delta(xy)=0\\)이므로 \\(\\Delta u=(4-a^2)e^{2x}\\cos(ay)\\)이다. \\(y=0\\)에서 0이 되려면 \\(a^2=4\\)여야 하고, \\(a\\ge0\\)이므로 \\(a=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx12.gamelin.ch10.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원판에서 조화이고 닫힌 원판까지 연속인 실함수의 경계값이 모두 7이면 내부에서도 7이다.",
    "why": "최대·최소 원리를 적용하면 내부 값은 7 이상이면서 7 이하이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx12.gamelin.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반원판에서 조화인 \\(u\\)가 열린 지름까지 연속이고 지름에서 0이다. 지름을 가로지르는 조화 확장에 관한 옳은 설명은?",
    "why": "조화 반사 원리에 의해 홀반사가 조화 확장을 준다. 조화함수의 실해석성으로 확장은 유일하다.",
    "choices": [
      "짝반사가 항상 조화이다.",
      "홀반사가 유일한 조화 확장을 준다.",
      "법선 도함수가 0이라는 추가 조건이 필요하다.",
      "지름의 양 끝점에서 연속이어야만 국소 확장이 가능하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx12.gamelin.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반원판에서 정칙이고 열린 지름까지 연속인 \\(f\\)가 지름에서 \\(|f|=1\\)을 만족한다. 지름의 각 점 근방에서 하반원판 쪽에서 모든 이러한 \\(f\\)에 적용되는 공식은?",
    "why": "경계에서 영이 아니므로 연속성에 의해 작은 근방에서는 \\(f\\)가 영이 아니다. 하반원판에서 \\(1/\\overline{f(\\bar z)}\\)는 정칙이며, 지름에서는 \\(|f(x)|=1\\)이므로 원래 함수와 일치한다. 따라서 지름을 가로질러 정칙으로 이어진다.",
    "choices": [
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(1/\\overline{f(\\bar z)}\\)",
      "\\(1/f(\\bar z)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx12.gamelin.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(z)=3\\log|z-1|-2\\log|z+1|\\)의 국소 조화켤레 \\(v\\)를 \\(u+iv\\)가 정칙이 되도록 잡는다. 양의 방향 원 \\(\\gamma_1(t)=2e^{it}\\)과 \\(\\gamma_2(t)=1+\\tfrac12e^{it}\\)를 각각 한 바퀴 돌 때 켤레값의 변화량을 \\(\\Delta_1,\\Delta_2\\)라 하자. \\((\\Delta_1-\\Delta_2)/(2\\pi)\\)를 정수로 입력하라.",
    "why": "\\(v\\)는 국소적으로 \\(3\\arg(z-1)-2\\arg(z+1)\\)에 상수를 더한 것이다. 첫 원은 두 점을 모두 감싸므로 \\(\\Delta_1=2\\pi(3-2)\\)이고, 둘째 원은 \\(1\\)만 감싸므로 \\(\\Delta_2=2\\pi\\cdot3\\)이다. 따라서 답은 \\(-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "cx12.gamelin.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반원판에서 정칙인 \\(f\\)가 열린 지름까지 연속이고 그 위에서 \\(\\operatorname{Re}f(x)=x^2\\)이다. 반사로 확장한 함수의 \\(\\operatorname{Re}f\\prime\\prime(0)\\)을 정수로 입력하라.",
    "why": "\\(f(z)-z^2\\)는 지름에서 순허수이므로 반사 가능하다. 확장 후 실축에서 실수부를 두 번 미분하면 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("gamelin",10,["cx12.gamelin.ch10"]);
