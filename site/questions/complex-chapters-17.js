// Original bilingual chapter battles for needham.
'use strict';
MA.challenge.registerTopic("cx17.needham.ch10",[
  {
    "id": "cx17.needham.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "속도장 \\(V(x,y)=(-y,x)\\)에서 \\((2,0)\\)의 순간 이동 방향은?",
    "why": "속도는 \\((0,2)\\)이다.",
    "choices": [
      "오른쪽",
      "왼쪽",
      "위쪽",
      "아래쪽"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx17.needham.ch10.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "장 \\(V=(3x,-2y)\\)의 발산을 구하라. 정수로 입력하라.",
    "why": "발산은 \\(3-2=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx17.needham.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "장 \\(V=(x,-y)\\)의 원점에서 국소 지수는?",
    "why": "작은 반시계 원의 상은 시계 방향으로 한 바퀴 돈다.",
    "choices": [
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx17.needham.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "장 \\(V=(-2y,2x)\\)의 스칼라 회전 \\(\\partial_x V_y-\\partial_y V_x\\)을 구하라. 정수로 입력하라.",
    "why": "두 편미분의 차는 \\(2-(-2)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx17.needham.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "장 \\(V=(x,y)\\)의 단위원 바깥쪽 플럭스는 양수이다.",
    "why": "단위원에서 바깥 단위 법선과 장이 같으므로 플럭스는 \\(2\\pi\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx17.needham.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "삼각형 \\(T=\\{(x,y):x\\ge0,\\ y\\ge0,\\ x+y\\le2\\}\\)에서 장 \\(V=(1+x^2,-2xy+y)\\)를 생각하자. 경사진 변 \\(x+y=2\\)을 통과하는 바깥쪽 플럭스는?",
    "why": "발산은 \\(1\\)이므로 전체 플럭스는 삼각형의 넓이 \\(2\\)이다. \\(y=0\\)에서 플럭스는 \\(0\\)이고, \\(x=0\\)에선 왼쪽을 향한 법선 성분이 \\(-1\\)이므로 플럭스는 \\(-2\\)이다. 따라서 경사진 변에서는 \\(4\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(4\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx17.needham.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 단위원판에서 연속이고 경계에서 영이 아닌 장이 내부에 정확히 두 고립 영점을 갖는다. 경계에서 \\(V(e^{it})=e^{3it}\\)이면 두 국소 지수의 가능한 쌍은?",
    "why": "경계 감김수 \\(3\\)은 내부 지수의 합이므로 보기에선 \\((1,2)\\)만 가능하다. 작은 양수 \\(a\\)에 대해 \\((z-a)(z+a)^2\\)는 두 지수를 실현한다. 경계 근처의 고리에서 \\(a\\)를 반지름에 따라 연속적으로 \\(0\\)으로 줄이면 영점을 추가하지 않고 경계값을 \\(z^3\\)으로 만들 수 있다.",
    "choices": [
      "\\((1,1)\\)",
      "\\((2,-1)\\)",
      "\\((3,1)\\)",
      "\\((1,2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx17.needham.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점에서 영인 장 \\(V(x,y)=(x^2+y^2,2xy)\\)의 원점 국소 지수를 구하라. 정수로 입력하라.",
    "why": "작은 원 위에서 첫 성분 \\(x^2+y^2\\)는 양수이다. 따라서 장의 방향은 열린 오른쪽 반원 안에 머물고 감김수는 \\(0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "cx17.needham.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점을 뺀 평면에서 \\(V=(-y,x)/(x^2+y^2)\\)이다. 반시계 단위원에서 순환이 0이 아닌데도 회전이 0인 이유는?",
    "why": "원판 전체에서 장이 정의되지 않으므로 원판에 Green 정리를 적용할 수 없다.",
    "choices": [
      "회전이 실제로 0이 아니다",
      "경계 방향이 시계 방향이다",
      "원판 내부에 정의되지 않는 점이 있다",
      "발산이 양수이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("needham",10,["cx17.needham.ch10"]);
MA.challenge.registerTopic("cx17.needham.ch11",[
  {
    "id": "cx17.needham.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경로 \\(C\\)를 실수축에 반사한 경로 \\(\\overline C\\)의 방향을 원래 매개변수에서 유도한다. 임의의 연속 함수 \\(f\\)에 대해 \\(J=\\int_C f(z)\\,dz\\)라 하면, \\(\\int_{\\overline C}\\overline{f(\\overline w)}\\,dw\\)를 항상 주는 식은?",
    "why": "반사 경로를 \\(w(t)=\\overline{z(t)}\\)로 매개화하면 피적분식은 \\(f(z(t))z^\\prime(t)\\)의 켤레이다. 따라서 적분값은 \\(\\overline J\\)이다.",
    "choices": [
      "\\(J\\)",
      "\\(\\overline J\\)",
      "\\(-J\\)",
      "\\(-\\overline J\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx17.needham.ch11.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "직선 경로 \\(z(t)=t(1+i)\\), \\(0\\le t\\le2\\)에서 \\(\\int_C \\overline z\\,dz\\)의 실수부를 구하라. 정수로 입력하라.",
    "why": "피적분식은 \\(2t\\,dt\\)이므로 적분은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx17.needham.ch11.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반시계 방향의 단순 폐곡선 \\(C\\)에서 임의의 실평면 벡터장 \\(V=(P,Q)\\)에 대해 순환을 실수부, 바깥쪽 플럭스를 허수부로 주는 식은?",
    "why": "\\((P-iQ)(dx+i\\,dy)\\)의 실수부는 \\(P\\,dx+Q\\,dy\\), 허수부는 \\(P\\,dy-Q\\,dx\\)이다.",
    "choices": [
      "\\(\\int_C(P+iQ)\\,dz\\)",
      "\\(\\int_C(Q-iP)\\,dz\\)",
      "\\(\\int_C(P+iQ)\\,d\\overline z\\)",
      "\\(\\int_C(P-iQ)\\,dz\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx17.needham.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "꼭짓점 \\(0,3,3+2i,2i\\)를 이 순서로 잇고 닫는 경로 \\(C\\)에서 \\(\\operatorname{Im}\\int_C \\overline z\\,dz\\)를 구하라. 정수로 입력하라.",
    "why": "허수부는 \\(\\int_C(x\\,dy-y\\,dx)\\)로 반시계 면적의 두 배인 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "cx17.needham.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속 함수 \\(f\\)에 대해 경로의 방향을 뒤집으면 \\(\\int_C f(z)\\,dz\\)는 항상 원래 값의 복소켤레가 된다.",
    "why": "방향 반전은 부호를 바꾼다. 예를 들어 \\(f=1\\)이고 0에서 1로 가면 적분은 1, 역방향은 -1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx17.needham.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환영역 \\(1<|z|<3\\)에서 \\(f(z)=1/z\\)이다. \\(f\\)에 대응하는 장 \\(V=(\\operatorname{Re}f,-\\operatorname{Im}f)\\)에 관한 옳은 설명은?",
    "why": "장은 방사형 \\(V=(x,y)/(x^2+y^2)\\)이다. 반지름 2의 원에서 순환은 0이고 바깥쪽 플럭스는 \\(2\\pi\\)이다. 따라서 발산이 영역에서 0이어도 전역 복소 원시함수는 없다.",
    "choices": [
      "순환은 0이나 플럭스는 0이 아니므로 복소 원시함수가 없다",
      "순환이 0이므로 복소 원시함수가 있다",
      "플럭스가 0이고 순환은 0이 아니다",
      "영역에서 발산이 양수이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx17.needham.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "직사각형 \\([0,4]\\times[0,3]\\)에서 열린 정사각형 \\((1,2)\\times(1,2)\\)을 제거한다. 바깥 경계는 반시계 방향, 안쪽 경계는 시계 방향인 전체 경계를 \\(C\\)라 한다. \\(\\operatorname{Im}\\int_C (x^2-2iy)\\,dz\\)를 구하라. 정수로 입력하라.",
    "why": "허수부는 장 \\((x^2,2y)\\)의 바깥쪽 플럭스이다. 발산 \\(2x+2\\)의 평균은 큰 직사각형에서 \\(6\\), 구멍에서 \\(5\\)이므로 답은 \\(12\\cdot6-5=67\\)이다.",
    "written": {
      "type": "integer",
      "expected": "67"
    }
  },
  {
    "id": "cx17.needham.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전 평면에서 \\(f(z)=a x+i b y\\)이고 \\(a,b\\)는 실수이다. 모든 반시계 직사각형 경계에서 \\(\\int_C f(z)\\,dz=0\\)이라면 반드시 성립하는 조건은?",
    "why": "실수부의 Green 적분은 0이고 허수부는 \\((a-b)\\)에 면적을 곱한 값이다. 따라서 \\(a=b\\)이다.",
    "choices": [
      "\\(a=-b\\)",
      "\\(a=0\\)",
      "\\(a=b\\)",
      "\\(b=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx17.needham.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 단위원판에서 \\(f(z)=\\overline z^2\\)이다. 0에서 1로 가는 경로 A는 실수축 선분이고 경로 B는 \\(0,i,1\\)을 순서대로 잇는 선분이다. 두 적분에 대한 옳은 설명은?",
    "why": "A의 적분은 \\(1/3\\)이다. B의 첫 선분은 \\(-i/3\\), 둘째 선분은 \\((1-i)(-i/3)=(-1-i)/3\\)이므로 합은 \\((-1-2i)/3\\)이다.",
    "choices": [
      "두 값은 같다",
      "B의 실수부는 A의 실수부와 부호가 반대이다",
      "B의 허수부는 양수이다",
      "A의 적분은 0이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("needham",11,["cx17.needham.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx17.needham.ch10.q01",
  "cx17.needham.ch10.q02",
  "cx17.needham.ch10.q03",
  "cx17.needham.ch10.q04",
  "cx17.needham.ch10.q05",
  "cx17.needham.ch10.q06",
  "cx17.needham.ch10.q07",
  "cx17.needham.ch10.q08",
  "cx17.needham.ch10.q09",
  "cx17.needham.ch11.q01",
  "cx17.needham.ch11.q02",
  "cx17.needham.ch11.q03",
  "cx17.needham.ch11.q04",
  "cx17.needham.ch11.q05",
  "cx17.needham.ch11.q06",
  "cx17.needham.ch11.q07",
  "cx17.needham.ch11.q08",
  "cx17.needham.ch11.q09"
] });
