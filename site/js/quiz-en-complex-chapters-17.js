// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx17.needham.ch10.q01": {
    "source": [
      "속도장 \\(V(x,y)=(-y,x)\\)에서 \\((2,0)\\)의 순간 이동 방향은?",
      "속도는 \\((0,2)\\)이다.",
      "오른쪽",
      "왼쪽",
      "위쪽",
      "아래쪽"
    ],
    "en": [
      "For the velocity field \\(V(x,y)=(-y,x)\\), what is the instantaneous direction of motion at \\((2,0)\\)?",
      "The velocity is \\((0,2)\\).",
      "Right",
      "Left",
      "Up",
      "Down"
    ]
  },
  "cx17.needham.ch10.q02": {
    "source": [
      "장 \\(V=(3x,-2y)\\)의 발산을 구하라. 정수로 입력하라.",
      "발산은 \\(3-2=1\\)이다."
    ],
    "en": [
      "Find the divergence of \\(V=(3x,-2y)\\). Enter an integer.",
      "The divergence is \\(3-2=1\\)."
    ]
  },
  "cx17.needham.ch10.q03": {
    "source": [
      "장 \\(V=(x,-y)\\)의 원점에서 국소 지수는?",
      "작은 반시계 원의 상은 시계 방향으로 한 바퀴 돈다.",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "What is the local index of \\(V=(x,-y)\\) at the origin?",
      "The image of a small counterclockwise circle makes one clockwise turn.",
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "cx17.needham.ch10.q04": {
    "source": [
      "장 \\(V=(-2y,2x)\\)의 스칼라 회전 \\(\\partial_x V_y-\\partial_y V_x\\)을 구하라. 정수로 입력하라.",
      "두 편미분의 차는 \\(2-(-2)=4\\)이다."
    ],
    "en": [
      "Find the scalar curl \\(\\partial_x V_y-\\partial_y V_x\\) of \\(V=(-2y,2x)\\). Enter an integer.",
      "The difference of the partial derivatives is \\(2-(-2)=4\\)."
    ]
  },
  "cx17.needham.ch10.q05": {
    "source": [
      "장 \\(V=(x,y)\\)의 단위원 바깥쪽 플럭스는 양수이다.",
      "단위원에서 바깥 단위 법선과 장이 같으므로 플럭스는 \\(2\\pi\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The outward flux of \\(V=(x,y)\\) across the unit circle is positive.",
      "On the unit circle the field equals the outward unit normal, so the flux is \\(2\\pi\\).",
      "True",
      "False"
    ]
  },
  "cx17.needham.ch10.q06": {
    "source": [
      "삼각형 \\(T=\\{(x,y):x\\ge0,\\ y\\ge0,\\ x+y\\le2\\}\\)에서 장 \\(V=(1+x^2,-2xy+y)\\)를 생각하자. 경사진 변 \\(x+y=2\\)을 통과하는 바깥쪽 플럭스는?",
      "발산은 \\(1\\)이므로 전체 플럭스는 삼각형의 넓이 \\(2\\)이다. \\(y=0\\)에서 플럭스는 \\(0\\)이고, \\(x=0\\)에선 왼쪽을 향한 법선 성분이 \\(-1\\)이므로 플럭스는 \\(-2\\)이다. 따라서 경사진 변에서는 \\(4\\)이다.",
      "\\(0\\)",
      "\\(4\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ],
    "en": [
      "Let \\(T=\\{(x,y):x\\ge0,\\ y\\ge0,\\ x+y\\le2\\}\\) and \\(V=(1+x^2,-2xy+y)\\). What is the outward flux through the slanted edge \\(x+y=2\\)?",
      "The divergence is \\(1\\), so the total flux is the area \\(2\\). The flux across \\(y=0\\) is \\(0\\); across \\(x=0\\), the leftward normal component is \\(-1\\), giving flux \\(-2\\). Thus the slanted edge contributes \\(4\\).",
      "\\(0\\)",
      "\\(4\\)",
      "\\(2\\)",
      "\\(-2\\)"
    ]
  },
  "cx17.needham.ch10.q07": {
    "source": [
      "닫힌 단위원판에서 연속이고 경계에서 영이 아닌 장이 내부에 정확히 두 고립 영점을 갖는다. 경계에서 \\(V(e^{it})=e^{3it}\\)이면 두 국소 지수의 가능한 쌍은?",
      "경계 감김수 \\(3\\)은 내부 지수의 합이므로 보기에선 \\((1,2)\\)만 가능하다. 작은 양수 \\(a\\)에 대해 \\((z-a)(z+a)^2\\)는 두 지수를 실현한다. 경계 근처의 고리에서 \\(a\\)를 반지름에 따라 연속적으로 \\(0\\)으로 줄이면 영점을 추가하지 않고 경계값을 \\(z^3\\)으로 만들 수 있다.",
      "\\((1,1)\\)",
      "\\((2,-1)\\)",
      "\\((3,1)\\)",
      "\\((1,2)\\)"
    ],
    "en": [
      "A continuous field on the closed unit disk is nonzero on its boundary and has exactly two isolated interior zeros. If \\(V(e^{it})=e^{3it}\\) on the boundary, which pair of local indices is possible?",
      "The boundary winding \\(3\\) equals the sum of the interior indices, leaving only \\((1,2)\\) among the choices. For small positive \\(a\\), \\((z-a)(z+a)^2\\) realizes these indices. In an outer collar, continuously decreasing \\(a\\) to \\(0\\) as a function of radius gives the boundary value \\(z^3\\) without adding zeros.",
      "\\((1,1)\\)",
      "\\((2,-1)\\)",
      "\\((3,1)\\)",
      "\\((1,2)\\)"
    ]
  },
  "cx17.needham.ch10.q08": {
    "source": [
      "원점에서 영인 장 \\(V(x,y)=(x^2+y^2,2xy)\\)의 원점 국소 지수를 구하라. 정수로 입력하라.",
      "작은 원 위에서 첫 성분 \\(x^2+y^2\\)는 양수이다. 따라서 장의 방향은 열린 오른쪽 반원 안에 머물고 감김수는 \\(0\\)이다."
    ],
    "en": [
      "Compute the local index at the origin of the planar field \\(V(x,y)=(x^2+y^2,2xy)\\). Enter an integer.",
      "The first component \\(x^2+y^2\\) is positive on a small circle. The field directions stay in the open right semicircle, so their winding number is \\(0\\)."
    ]
  },
  "cx17.needham.ch10.q09": {
    "source": [
      "원점을 뺀 평면에서 \\(V=(-y,x)/(x^2+y^2)\\)이다. 반시계 단위원에서 순환이 0이 아닌데도 회전이 0인 이유는?",
      "원판 전체에서 장이 정의되지 않으므로 원판에 Green 정리를 적용할 수 없다.",
      "회전이 실제로 0이 아니다",
      "경계 방향이 시계 방향이다",
      "원판 내부에 정의되지 않는 점이 있다",
      "발산이 양수이다"
    ],
    "en": [
      "On the punctured plane let \\(V=(-y,x)/(x^2+y^2)\\). Why can its circulation around the counterclockwise unit circle be nonzero even though its curl vanishes?",
      "The field is not defined throughout the disk, so Green’s theorem cannot be applied to that disk.",
      "The curl is actually nonzero",
      "The boundary is clockwise",
      "The field is undefined at an interior point",
      "The divergence is positive"
    ]
  },
  "cx17.needham.ch11.q01": {
    "source": [
      "경로 \\(C\\)를 실수축에 반사한 경로 \\(\\overline C\\)의 방향을 원래 매개변수에서 유도한다. 임의의 연속 함수 \\(f\\)에 대해 \\(J=\\int_C f(z)\\,dz\\)라 하면, \\(\\int_{\\overline C}\\overline{f(\\overline w)}\\,dw\\)를 항상 주는 식은?",
      "반사 경로를 \\(w(t)=\\overline{z(t)}\\)로 매개화하면 피적분식은 \\(f(z(t))z^\\prime(t)\\)의 켤레이다. 따라서 적분값은 \\(\\overline J\\)이다.",
      "\\(J\\)",
      "\\(\\overline J\\)",
      "\\(-J\\)",
      "\\(-\\overline J\\)"
    ],
    "en": [
      "Reflect a path \\(C\\) across the real axis, giving \\(\\overline C\\) the orientation induced by the original parametrization. Writing \\(J=\\int_C f(z)\\,dz\\), which expression always gives \\(\\int_{\\overline C}\\overline{f(\\overline w)}\\,dw\\) for any continuous \\(f\\)?",
      "Parametrize the reflected path by \\(w(t)=\\overline{z(t)}\\). Its integrand is the conjugate of \\(f(z(t))z^\\prime(t)\\), so the result is \\(\\overline J\\).",
      "\\(J\\)",
      "\\(\\overline J\\)",
      "\\(-J\\)",
      "\\(-\\overline J\\)"
    ]
  },
  "cx17.needham.ch11.q02": {
    "source": [
      "직선 경로 \\(z(t)=t(1+i)\\), \\(0\\le t\\le2\\)에서 \\(\\int_C \\overline z\\,dz\\)의 실수부를 구하라. 정수로 입력하라.",
      "피적분식은 \\(2t\\,dt\\)이므로 적분은 4이다."
    ],
    "en": [
      "Find the real part of \\(\\int_C \\overline z\\,dz\\) along \\(z(t)=t(1+i)\\), \\(0\\le t\\le2\\). Enter an integer.",
      "The integrand is \\(2t\\,dt\\), giving 4."
    ]
  },
  "cx17.needham.ch11.q03": {
    "source": [
      "반시계 방향의 단순 폐곡선 \\(C\\)에서 임의의 실평면 벡터장 \\(V=(P,Q)\\)에 대해 순환을 실수부, 바깥쪽 플럭스를 허수부로 주는 식은?",
      "\\((P-iQ)(dx+i\\,dy)\\)의 실수부는 \\(P\\,dx+Q\\,dy\\), 허수부는 \\(P\\,dy-Q\\,dx\\)이다.",
      "\\(\\int_C(P+iQ)\\,dz\\)",
      "\\(\\int_C(Q-iP)\\,dz\\)",
      "\\(\\int_C(P+iQ)\\,d\\overline z\\)",
      "\\(\\int_C(P-iQ)\\,dz\\)"
    ],
    "en": [
      "For every real planar field \\(V=(P,Q)\\), which formula on a counterclockwise simple closed curve \\(C\\) gives circulation as its real part and outward flux as its imaginary part?",
      "The real part of \\((P-iQ)(dx+i\\,dy)\\) is \\(P\\,dx+Q\\,dy\\) and the imaginary part is \\(P\\,dy-Q\\,dx\\).",
      "\\(\\int_C(P+iQ)\\,dz\\)",
      "\\(\\int_C(Q-iP)\\,dz\\)",
      "\\(\\int_C(P+iQ)\\,d\\overline z\\)",
      "\\(\\int_C(P-iQ)\\,dz\\)"
    ]
  },
  "cx17.needham.ch11.q04": {
    "source": [
      "꼭짓점 \\(0,3,3+2i,2i\\)를 이 순서로 잇고 닫는 경로 \\(C\\)에서 \\(\\operatorname{Im}\\int_C \\overline z\\,dz\\)를 구하라. 정수로 입력하라.",
      "허수부는 \\(\\int_C(x\\,dy-y\\,dx)\\)로 반시계 면적의 두 배인 12이다."
    ],
    "en": [
      "Find \\(\\operatorname{Im}\\int_C \\overline z\\,dz\\) for the closed polygon through \\(0,3,3+2i,2i\\) in that order. Enter an integer.",
      "The imaginary part is \\(\\int_C(x\\,dy-y\\,dx)\\), twice the positively oriented area, hence 12."
    ]
  },
  "cx17.needham.ch11.q05": {
    "source": [
      "연속 함수 \\(f\\)에 대해 경로의 방향을 뒤집으면 \\(\\int_C f(z)\\,dz\\)는 항상 원래 값의 복소켤레가 된다.",
      "방향 반전은 부호를 바꾼다. 예를 들어 \\(f=1\\)이고 0에서 1로 가면 적분은 1, 역방향은 -1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a continuous function \\(f\\), reversing the path always changes \\(\\int_C f(z)\\,dz\\) to its complex conjugate.",
      "Reversal changes the sign. For example, with \\(f=1\\) from 0 to 1 the integral is 1, and in reverse it is -1.",
      "True",
      "False"
    ]
  },
  "cx17.needham.ch11.q06": {
    "source": [
      "환영역 \\(1<|z|<3\\)에서 \\(f(z)=1/z\\)이다. \\(f\\)에 대응하는 장 \\(V=(\\operatorname{Re}f,-\\operatorname{Im}f)\\)에 관한 옳은 설명은?",
      "장은 방사형 \\(V=(x,y)/(x^2+y^2)\\)이다. 반지름 2의 원에서 순환은 0이고 바깥쪽 플럭스는 \\(2\\pi\\)이다. 따라서 발산이 영역에서 0이어도 전역 복소 원시함수는 없다.",
      "순환은 0이나 플럭스는 0이 아니므로 복소 원시함수가 없다",
      "순환이 0이므로 복소 원시함수가 있다",
      "플럭스가 0이고 순환은 0이 아니다",
      "영역에서 발산이 양수이다"
    ],
    "en": [
      "On the annulus \\(1<|z|<3\\), let \\(f(z)=1/z\\). Which statement about \\(V=(\\operatorname{Re}f,-\\operatorname{Im}f)\\) is correct?",
      "The field is radial: \\(V=(x,y)/(x^2+y^2)\\). On the radius-2 circle its circulation is zero and outward flux is \\(2\\pi\\). Thus even though divergence vanishes on the domain, no global complex primitive exists.",
      "Circulation is zero but flux is nonzero, so no complex primitive exists",
      "Zero circulation implies a complex primitive exists",
      "Flux is zero but circulation is nonzero",
      "Divergence is positive on the domain"
    ]
  },
  "cx17.needham.ch11.q07": {
    "source": [
      "직사각형 \\([0,4]\\times[0,3]\\)에서 열린 정사각형 \\((1,2)\\times(1,2)\\)을 제거한다. 바깥 경계는 반시계 방향, 안쪽 경계는 시계 방향인 전체 경계를 \\(C\\)라 한다. \\(\\operatorname{Im}\\int_C (x^2-2iy)\\,dz\\)를 구하라. 정수로 입력하라.",
      "허수부는 장 \\((x^2,2y)\\)의 바깥쪽 플럭스이다. 발산 \\(2x+2\\)의 평균은 큰 직사각형에서 \\(6\\), 구멍에서 \\(5\\)이므로 답은 \\(12\\cdot6-5=67\\)이다."
    ],
    "en": [
      "Remove the open square \\((1,2)\\times(1,2)\\) from the rectangle \\([0,4]\\times[0,3]\\). Orient the full boundary \\(C\\) counterclockwise on the outside and clockwise around the hole. Find \\(\\operatorname{Im}\\int_C (x^2-2iy)\\,dz\\). Enter an integer.",
      "The imaginary part is the outward flux of \\((x^2,2y)\\). The mean of its divergence \\(2x+2\\) is \\(6\\) on the outer rectangle and \\(5\\) on the square removed, so the answer is \\(12\\cdot6-5=67\\)."
    ]
  },
  "cx17.needham.ch11.q08": {
    "source": [
      "전 평면에서 \\(f(z)=a x+i b y\\)이고 \\(a,b\\)는 실수이다. 모든 반시계 직사각형 경계에서 \\(\\int_C f(z)\\,dz=0\\)이라면 반드시 성립하는 조건은?",
      "실수부의 Green 적분은 0이고 허수부는 \\((a-b)\\)에 면적을 곱한 값이다. 따라서 \\(a=b\\)이다.",
      "\\(a=-b\\)",
      "\\(a=0\\)",
      "\\(a=b\\)",
      "\\(b=0\\)"
    ],
    "en": [
      "On the whole plane let \\(f(z)=a x+i b y\\), with real \\(a,b\\). If \\(\\int_C f(z)\\,dz=0\\) for every counterclockwise rectangular boundary, what must hold?",
      "The real part vanishes by Green’s theorem, and the imaginary part is \\((a-b)\\) times the area. Hence \\(a=b\\).",
      "\\(a=-b\\)",
      "\\(a=0\\)",
      "\\(a=b\\)",
      "\\(b=0\\)"
    ]
  },
  "cx17.needham.ch11.q09": {
    "source": [
      "닫힌 단위원판에서 \\(f(z)=\\overline z^2\\)이다. 0에서 1로 가는 경로 A는 실수축 선분이고 경로 B는 \\(0,i,1\\)을 순서대로 잇는 선분이다. 두 적분에 대한 옳은 설명은?",
      "A의 적분은 \\(1/3\\)이다. B의 첫 선분은 \\(-i/3\\), 둘째 선분은 \\((1-i)(-i/3)=(-1-i)/3\\)이므로 합은 \\((-1-2i)/3\\)이다.",
      "두 값은 같다",
      "B의 실수부는 A의 실수부와 부호가 반대이다",
      "B의 허수부는 양수이다",
      "A의 적분은 0이다"
    ],
    "en": [
      "On the closed unit disk let \\(f(z)=\\overline z^2\\). Path A is the real segment from 0 to 1, and path B consists of the segments through \\(0,i,1\\) in that order. Which statement about the integrals is correct?",
      "The integral along A is \\(1/3\\). Along B the first segment gives \\(-i/3\\) and the second gives \\((1-i)(-i/3)=(-1-i)/3\\), totaling \\((-1-2i)/3\\).",
      "The values are equal",
      "The real parts along B and A have opposite signs",
      "The imaginary part along B is positive",
      "The integral along A is zero"
    ]
  }
});
