// Original bilingual Marshall chapter battles: harmonic functions and conformal maps.
'use strict';
MA.challenge.registerTopic("complex-marshall-01.ch07",[
  {
    "id": "complex-marshall-01.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수 \\(u(x,y)=3x^2+axy-3y^2+2x\\)가 주어져 있다. 이 함수가 평면 전체에서 조화함수가 되도록 하는 실수 \\(a\\)의 집합은?",
    "why": "\\(u_{xx}=6\\), \\(u_{yy}=-6\\)이므로 모든 실수 \\(a\\)에 대해 \\(\\Delta u=0\\)이다. 혼합항 \\(axy\\)는 라플라시안에 기여하지 않는다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\{-3,3\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-marshall-01.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실함수 \\(u\\)가 닫힌 단위원판의 근방에서 조화함수이고, 단위원 위에서 \\(u(e^{it})=7+4\\cos t-3\\sin(2t)\\)를 만족한다. \\(u(0)\\)의 값을 구하여라.",
    "why": "평균값 성질에 의해 \\(u(0)=\\frac{1}{2\\pi}\\int_0^{2\\pi}u(e^{it})\\,dt\\)이다. 두 삼각함수 항의 평균은 모두 0이므로 상수항 7만 남는다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "complex-marshall-01.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 조화이고 닫힌 단위원판에서 연속인 실함수 \\(u\\)가 경계조건 \\(u(e^{it})=2+\\cos(2t)\\)를 만족한다. 극좌표에서 \\(u(re^{it})\\)는 무엇인가?",
    "why": "\\(r^2\\cos(2t)=\\operatorname{Re}(z^2)\\)는 조화함수이고 주어진 경계값을 만족한다. 디리클레 문제의 유일성에 의해 정답은 \\(2+r^2\\cos(2t)\\)이다. 다른 보기의 비상수항은 원점을 제외한 영역에서도 일반적으로 라플라시안이 0이 아니다.",
    "choices": [
      "\\(2+r\\cos(2t)\\)",
      "\\(2+r^2\\cos(2t)\\)",
      "\\(2+r^3\\cos(2t)\\)",
      "\\(2+r^4\\cos(2t)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-marshall-01.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실함수 \\(u\\)가 단위원판에서 조화이고 \\(u\\geq0\\)이며 \\(u(0)=0\\)이면, 반드시 \\(u\\equiv0\\)이다.",
    "why": "원점을 중심으로 하는 임의의 반지름 \\(0<r<1\\)인 원에서 \\(u\\)의 평균은 0이다. 연속인 비음수 함수의 평균이 0이므로 그 원 위에서 \\(u\\)는 항등적으로 0이다. 모든 반지름에 적용하면 원판 전체에서 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-01.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면 전체에서 조화인 함수 \\(u(x,y)=x^3-3xy^2\\)의 조화켤레를 \\(v\\)라 하자. 즉, \\(u+iv\\)가 정칙이고 \\(v(0,0)=0\\)이다. \\(v(2,1)\\)을 구하여라.",
    "why": "코시–리만 방정식에서 \\(v_y=3x^2-3y^2\\), \\(v_x=6xy\\)이다. 정규화 조건을 적용하면 \\(v(x,y)=3x^2y-y^3\\)이고, 따라서 \\(v(2,1)=12-1=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "complex-marshall-01.ch07.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실함수 \\(u\\)가 단위원판에서 조화이고 닫힌 단위원판에서 연속이다. 경계에서 \\(u(e^{it})=a+b\\cos t+c\\cos(2t)\\)이며 \\(a,b,c\\in\\mathbb R\\)이다. 추가로 \\(u(0)=2\\), \\(u(1/2)=4\\), \\(u(-1/2)=3\\)을 만족한다. 경계값 함수는 무엇인가?",
    "why": "디리클레 문제의 유일성으로 \\(u(re^{it})=a+br\\cos t+cr^2\\cos(2t)\\)이다. 원점에서 \\(a=2\\)를 얻는다. 나머지 두 조건의 차를 취하면 \\(b=1\\), 합을 취하면 \\(4+c/2=7\\)이므로 \\(c=6\\)이다.",
    "choices": [
      "\\(2+\\cos t+3\\cos(2t)\\)",
      "\\(2-\\cos t+6\\cos(2t)\\)",
      "\\(2+2\\cos t+6\\cos(2t)\\)",
      "\\(2+\\cos t+6\\cos(2t)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "complex-marshall-01.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 단위원판 \\(D^*=\\{z:0<|z|<1\\}\\)에서 \\(u_a(z)=a\\log|z|+\\operatorname{Re}(z^2)\\)를 정의한다. \\(a\\)는 실수이다. \\(D^*\\) 전체에서 단일값 조화켤레를 갖는 것과 원점까지 조화함수로 확장되는 것을 비교한 설명 중 옳은 것은?",
    "why": "조화켤레가 존재하려면 정칙함수의 도함수 \\(a/z+2z\\)가 원시함수를 가져야 한다. 원점을 한 번 도는 양의 방향 원에 대한 적분은 \\(2\\pi ia\\)이므로 이는 \\(a=0\\)일 때에만 가능하다. 또한 \\(a\\neq0\\)이면 로그항이 원점에서 발산하므로 조화 확장이 불가능하다. \\(a=0\\)이면 두 성질이 모두 성립한다.",
    "choices": [
      "두 성질 모두 \\(a=0\\)일 때에만 성립한다.",
      "조화켤레는 모든 \\(a\\)에 대해 존재하지만 조화 확장은 \\(a=0\\)일 때에만 가능하다.",
      "조화 확장은 모든 \\(a\\)에 대해 가능하지만 조화켤레는 \\(a=0\\)일 때에만 존재한다.",
      "두 성질 모두 \\(a\\neq0\\)일 때에만 성립한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-01.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 단위원판에서 양의 조화함수 \\(u\\)가 \\(u(0)=3\\)을 만족한다. 가능한 \\(u(1/2)\\)의 최댓값은?",
    "why": "하르나크 부등식으로 \\(u(1/2)\\le ((1+1/2)/(1-1/2))u(0)=9\\)이다. 함수 \\(u(z)=3\\operatorname{Re}((1+z)/(1-z))\\)는 단위원판에서 양의 조화함수이고 등호를 달성한다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "complex-marshall-01.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판 \\(D\\)에서 조화이고 \\(\\overline D\\setminus\\{1\\}\\)에서 연속인 실함수 \\(u\\)가 \\(\\partial D\\setminus\\{1\\}\\)에서 0이다. 원판 내부에서의 유계성은 가정하지 않는다. 가능한 함수들에 관한 설명 중 옳은 것은?",
    "why": "\\(P(z)=\\operatorname{Re}\\frac{1+z}{1-z}=\\frac{1-|z|^2}{|1-z|^2}\\)는 원판 내부에서 양의 조화함수이며, 1을 제외한 경계에서 연속적으로 0이 된다. 따라서 모든 실수 \\(c\\)에 대해 \\(cP\\)가 조건을 만족한다. 반면 유계인 해는 푸아송 표현의 유계수렴 또는 지배수렴을 적용하면 0이어야 한다. 실제로 고정된 내부점에서 반지름 \\(r\\)인 원의 푸아송 공식을 적용한 뒤 \\(r\\to1\\)로 보내면 경계 적분이 0으로 수렴한다.",
    "choices": [
      "영함수만 가능하다.",
      "비영 해는 존재하지만 모두 원판 내부에서 유계이다.",
      "서로 다른 해가 무한히 많으며, 유계인 해는 영함수뿐이다.",
      "모든 해는 원판 내부에서 비음수이다."
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("marshall",7,["complex-marshall-01.ch07"]);
MA.challenge.registerTopic("complex-marshall-01.ch08",[
  {
    "id": "complex-marshall-01.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "영역 \\(\\Omega\\)에서 실함수 \\(u\\in C^2(\\Omega)\\)가 정의되어 있고, \\(f:G\\to\\Omega\\)는 등각사상이다. 합성함수 \\(u\\circ f\\)의 라플라시안에 대한 올바른 변환 공식은?",
    "why": "연쇄법칙과 코시–리만 방정식을 적용하면 \\(f\\)의 실수 야코비 행렬은 회전과 \\(|f'|\\)배 확대의 합성이다. 따라서 라플라시안은 \\(|f'|^2\\)배로 변환된다. 이 공식에서 조화성의 등각불변성이 바로 따른다.",
    "choices": [
      "\\(\\Delta(u\\circ f)=(\\Delta u)\\circ f\\)",
      "\\(\\Delta(u\\circ f)=|f'|^2((\\Delta u)\\circ f)\\)",
      "\\(\\Delta(u\\circ f)=|f'|((\\Delta u)\\circ f)\\)",
      "\\(\\Delta(u\\circ f)=|f'|^{-2}((\\Delta u)\\circ f)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-marshall-01.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상반평면 \\(\\mathbb H\\)에서 \\(u(w)=\\operatorname{Im}w\\)라 하고, 단위원판에서 상반평면으로 가는 등각사상을 \\(f(z)=i\\frac{1+z}{1-z}\\)라 하자. 조화함수 \\(U=u\\circ f\\)에 대해 \\(U(3/4)\\)를 구하여라.",
    "why": "실수 \\(r\\in(-1,1)\\)에 대해 \\(f(r)=i(1+r)/(1-r)\\)이다. 따라서 \\(U(3/4)=(7/4)/(1/4)=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "complex-marshall-01.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "수평 띠 영역 \\(S=\\{z:0<\\operatorname{Im}z<\\pi\\}\\)에서 \\(f(z)=e^z\\)는 상반평면으로 가는 등각사상이다. 상반평면에서 \\(h(w)=\\operatorname{Arg}(w)/\\pi\\)이며 \\(0<\\operatorname{Arg}(w)<\\pi\\)이다. \\(h\\circ f\\)는 무엇인가?",
    "why": "\\(z=x+iy\\in S\\)이면 \\(e^z=e^xe^{iy}\\)이고 \\(0<y<\\pi\\)이다. 따라서 지정된 편각은 정확히 \\(y\\)이다. 합성함수는 \\(y/\\pi\\)이며 아래쪽 경계에서 0, 위쪽 경계에서 1이다.",
    "choices": [
      "\\(x/\\pi\\)",
      "\\(1-y/\\pi\\)",
      "\\(e^x\\sin y/\\pi\\)",
      "\\(y/\\pi\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "complex-marshall-01.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "조화함수를 임의의 매끄러운 평면 미분동형사상과 합성하면 합성함수도 조화함수이다.",
    "why": "\\(u(x,y)=x^2-y^2\\)는 조화함수이지만 평면 미분동형사상 \\(f(x,y)=(2x,y)\\)와 합성하면 \\(4x^2-y^2\\)가 된다. 이 함수의 라플라시안은 6으로, 조화함수가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-marshall-01.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판의 자기동형사상 \\(\\phi(z)=\\frac{z+1/2}{1+z/2}\\)와 조화함수 \\(u(w)=10\\operatorname{Re}w\\)가 주어져 있다. \\(U=u\\circ\\phi\\)라 하자. \\(\\frac{1}{2\\pi}\\int_0^{2\\pi}U(\\frac34e^{it})\\,dt\\)의 값을 구하여라.",
    "why": "조화성의 등각불변성에 의해 \\(U\\)는 단위원판에서 조화이다. 평균값 성질을 적용하면 적분값은 \\(U(0)=u(\\phi(0))=10\\cdot\\frac12=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "complex-marshall-01.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면 \\(\\mathbb H\\)에서 유계인 실조화함수 \\(u\\)가 실축의 모든 0이 아닌 점까지 연속적으로 확장되고, 양의 실축에서 경계값 0, 음의 실축에서 경계값 1을 갖는다. 원점에서의 경계 연속성은 요구하지 않는다. \\(u(i)\\)의 값과 이러한 해의 유일성에 대한 옳은 설명은?",
    "why": "함수 \\(\\operatorname{Arg}(w)/\\pi\\)는 요구된 조건을 만족하며 \\(i\\)에서 값이 \\(1/2\\)이다. 두 유계 해의 차를 케일리 변환으로 단위원판에 옮기면 원점과 무한대에 대응하는 두 경계점을 제외하고 경계값이 0인 유계 조화함수를 얻는다. 반지름이 1로 증가하는 원에 대한 푸아송 공식과 지배수렴정리를 적용하면 그 차는 항등적으로 0이다.",
    "choices": [
      "\\(u(i)=1/2\\)이고 유계인 해는 유일하다.",
      "\\(u(i)=1/2\\)이지만 유계인 해는 유일하지 않다.",
      "\\(u(i)=0\\)이고 유계인 해는 유일하다.",
      "경계값이 불연속이므로 유계인 해가 존재하지 않는다."
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-01.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "부채꼴 영역 \\(W=\\{re^{i\\theta}:r>0,\\ 0<\\theta<\\pi/3\\}\\)에서 유계인 실조화함수 \\(u\\)가 두 경계 반직선의 원점 이외의 점까지 연속적으로 확장된다. 경계값은 \\(\\theta=0\\)에서 2, \\(\\theta=\\pi/3\\)에서 14이다. \\(u(2e^{i\\pi/12})\\)를 구하여라.",
    "why": "등각사상 \\(w=z^3\\)은 부채꼴을 상반평면으로 옮긴다. 상반평면에서 대응하는 유계 디리클레 해는 \\(h(w)=2+12\\operatorname{Arg}(w)/\\pi\\)이다. 유계 해의 유일성은 단위원판으로 옮긴 뒤 유한 개의 예외 경계점을 허용하는 푸아송 표현으로 얻어진다. 따라서 \\(u(re^{i\\theta})=2+36\\theta/\\pi\\)이고, \\(\\theta=\\pi/12\\)를 대입하면 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "complex-marshall-01.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원환 영역 \\(A=\\{z:1<|z|<e^2\\}\\)에서 조화이고 닫힌 원환 영역에서 연속인 실함수 \\(u\\)가 안쪽 경계에서 0, 바깥쪽 경계에서 6이다. 국소 로그 좌표를 이용하여 얻는 해와 전역 단일값 조화켤레의 존재 여부를 올바르게 설명한 것은?",
    "why": "로그 좌표 \\(\\zeta=\\log z\\)의 실수부는 \\(\\log|z|\\)로 전역에서 잘 정의된다. 수직 띠 \\(0<\\operatorname{Re}\\zeta<2\\)의 선형 해를 내려보내면 \\(u(z)=3\\log|z|\\)이다. 최대원리에 의한 유일성으로 이것이 유일한 해이다. 국소 조화켤레는 \\(3\\arg z\\)이고 원점을 한 바퀴 돌면 \\(6\\pi\\)만큼 변하므로 전역 단일값 조화켤레는 존재하지 않는다.",
    "choices": [
      "\\(u(z)=6\\log|z|\\)이고 전역 조화켤레가 존재하지 않는다.",
      "\\(u(z)=3\\log|z|\\)이고 전역 조화켤레가 존재한다.",
      "\\(u(z)=3\\log|z|\\)이고 전역 조화켤레가 존재하지 않는다.",
      "\\(u(z)=6\\frac{|z|-1}{e^2-1}\\)이고 전역 조화켤레가 존재한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-marshall-01.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "수평 띠 영역 \\(S=\\{x+iy:0<y<\\pi\\}\\)에서 조화이고 \\(\\overline S\\)에서 연속인 실함수 \\(u\\)가 아래쪽 경계에서 0, 위쪽 경계에서 1이다. 유계성 가정을 제거했을 때 디리클레 문제의 유일성에 관한 올바른 설명은?",
    "why": "기본 해는 \\(u_0(x+iy)=y/\\pi\\)이다. 등각사상 \\(e^z\\)를 통해 상반평면의 조화함수 \\(\\operatorname{Im}w\\)를 당겨오면 \\(e^x\\sin y\\)를 얻는다. 마찬가지로 \\(-\\operatorname{Im}(1/w)\\)를 당겨오면 \\(e^{-x}\\sin y\\)를 얻는다. 두 함수 모두 양쪽 경계에서 0이므로 임의의 실수 \\(a,b\\)에 대해 \\(u_0+(ae^x+be^{-x})\\sin y\\)가 해이다. 따라서 유일성은 실패하며 양의 비유계 해와 부호가 변하는 해가 모두 존재한다.",
    "choices": [
      "경계값이 유계이므로 모든 해가 자동으로 유계이며 유일하다.",
      "유일성은 실패하고, 서로 독립인 두 영경계 조화함수 \\(e^x\\sin y\\)와 \\(e^{-x}\\sin y\\)를 기본 해에 더할 수 있다.",
      "유일성은 실패하지만 모든 해는 반드시 음이 아닌 함수이다.",
      "유계성 가정이 없으면 주어진 경계값을 만족하는 해는 존재하지 않는다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("marshall",8,["complex-marshall-01.ch08"]);
