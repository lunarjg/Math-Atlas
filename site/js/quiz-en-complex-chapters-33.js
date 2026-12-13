// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx33.needham.ch02.q01": {
    "source": [
      "\\(f(z)=z^2\\)에서 점 \\(1+i\\)의 미소 길이 확대율은?",
      "\\(|f'(1+i)|=|2+2i|=2\\sqrt2\\)이다.",
      "\\(2\\)",
      "\\(4\\)",
      "\\(2\\sqrt2\\)",
      "\\(\\sqrt2\\)"
    ],
    "en": [
      "What is the infinitesimal length scale of \\(f(z)=z^2\\) at \\(1+i\\)?",
      "The scale is \\(|f'(1+i)|=2\\sqrt2\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(2\\sqrt2\\)",
      "\\(\\sqrt2\\)"
    ]
  },
  "cx33.needham.ch02.q02": {
    "source": [
      "\\(w=1/z\\)는 직선 \\(\\operatorname{Re}z=1\\)을 어디로 보내는가?",
      "\\(w=u+iv\\)로 놓으면 \\(u=u^2+v^2\\)이고 원점은 도달하지 않는다.",
      "허수축",
      "중심 \\(1/2\\), 반지름 \\(1/2\\)인 원에서 원점 제외",
      "단위원",
      "실수축"
    ],
    "en": [
      "Under \\(w=1/z\\), what is the image of the line \\(\\operatorname{Re}z=1\\)?",
      "Writing \\(w=u+iv\\) gives \\(u=u^2+v^2\\); zero is omitted.",
      "Imaginary axis",
      "Circle centered at \\(1/2\\) with radius \\(1/2\\), excluding zero",
      "Unit circle",
      "Real axis"
    ]
  },
  "cx33.needham.ch02.q03": {
    "source": [
      "\\(f(z)=3z+\\overline z\\)의 실수 야코비 행렬식은? 답은 정수로 입력하라.",
      "\\(f(x+iy)=4x+2iy\\)이므로 행렬식은 8이다."
    ],
    "en": [
      "Find the real Jacobian determinant of \\(f(z)=3z+\\overline z\\). Enter an integer.",
      "The real coordinate map is \\((x,y)\\mapsto(4x,2y)\\), so the determinant is 8."
    ]
  },
  "cx33.needham.ch02.q04": {
    "source": [
      "\\(w=e^z\\)에서 직선 \\(\\operatorname{Im}z=\\pi/3\\)의 상은?",
      "\\(e^{x+i\\pi/3}=e^xe^{i\\pi/3}\\)이고 크기는 모든 양수이다.",
      "편각 \\(\\pi/3\\)인 열린 반직선",
      "단위원",
      "원점을 포함한 직선",
      "수직선"
    ],
    "en": [
      "What is the image of \\(\\operatorname{Im}z=\\pi/3\\) under \\(w=e^z\\)?",
      "The modulus ranges over all positive numbers while the argument is fixed.",
      "Open ray of argument \\(\\pi/3\\)",
      "Unit circle",
      "Line including the origin",
      "Vertical line"
    ]
  },
  "cx33.needham.ch02.q05": {
    "source": [
      "\\(f(z)=(z-2)^4\\)에서 2 중심의 작은 원을 반시계 방향으로 한 바퀴 돌 때 상의 원점에 대한 감김수는? 답은 정수로 입력하라.",
      "\\(z=2+re^{it}\\)이면 상은 \\(r^4e^{4it}\\)이다."
    ],
    "en": [
      "What is the winding number about zero of the image under \\(f(z)=(z-2)^4\\) of a small circle centered at 2 traversed once counterclockwise? Enter an integer.",
      "The image is \\(r^4e^{4it}\\), which makes four positive turns."
    ]
  },
  "cx33.needham.ch02.q06": {
    "source": [
      "\\(f(z)=z^2+z\\)에서 서로 다른 두 점의 상이 같다면 두 점의 중점은?",
      "\\((z-w)(z+w+1)=0\\)이므로 \\(z+w=-1\\)이다. 이는 임계점과 일치한다.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(-1\\)",
      "\\(-1/2\\)"
    ],
    "en": [
      "If two distinct points have the same image under \\(f(z)=z^2+z\\), what is their midpoint?",
      "Factoring gives \\((z-w)(z+w+1)=0\\). Distinctness forces the midpoint to be the critical point.",
      "\\(0\\)",
      "\\(1/2\\)",
      "\\(-1\\)",
      "\\(-1/2\\)"
    ]
  },
  "cx33.needham.ch02.q07": {
    "source": [
      "실수 \\(c\\notin\\{-2,2\\}\\)에 대하여 \\(f(z)=z^3-3z\\)의 값 \\(c\\)의 서로 다른 실수 역상 개수를 \\(n(c)\\)라 하자. \\(n(-3)+n(0)+n(3)\\)을 구하라. 답은 정수로 입력하라.",
      "실수축에서 \\(f\\)는 \\((-\\infty,-1)\\)와 \\((1,\\infty)\\)에서 증가하고 \\((-1,1)\\)에서 감소한다. 극댓값과 극솟값은 \\(2,-2\\)이다. 따라서 \\((-2,2)\\)에서는 역상이 세 개이고 그 바깥에서는 하나이므로 합은 \\(5\\)이다."
    ],
    "en": [
      "For real \\(c\\notin\\{-2,2\\}\\), let \\(n(c)\\) be the number of distinct real preimages of \\(c\\) under \\(f(z)=z^3-3z\\). Find \\(n(-3)+n(0)+n(3)\\). Enter an integer.",
      "On the real axis \\(f\\) increases on \\((-\\infty,-1)\\) and \\((1,\\infty)\\) and decreases on \\((-1,1)\\). The local maximum and minimum are \\(2,-2\\). Hence values in \\((-2,2)\\) have three preimages and values outside the closed interval have one, giving \\(5\\)."
    ]
  },
  "cx33.needham.ch02.q08": {
    "source": [
      "\\(f(z)=z+1/z\\)가 \\(|z|>1\\)에서 쌍정칙으로 보내는 상은?",
      "\\(f(z)=w\\)의 두 근은 곱이 \\(1\\)이고, 단위원 위의 근은 \\(w=2\\cos\\theta\\in[-2,2]\\)일 때에만 존재한다. 그 구간 밖에서는 정확히 한 근만 원 밖에 있고, 구간 위에서는 두 근이 단위원 위에 있다. 또한 \\(f^{\\prime}(z)=1-z^{-2}\\ne0\\)이다.",
      "\\(\\mathbb C\\setminus[-1,1]\\)",
      "\\(\\mathbb C\\setminus[-2,2]\\)",
      "\\(\\{w:|w|>2\\}\\)",
      "\\(\\{w:|w|>1\\}\\)"
    ],
    "en": [
      "Onto which image is \\(f(z)=z+1/z\\) a biholomorphic map from \\(|z|>1\\)?",
      "The two roots of \\(f(z)=w\\) have product \\(1\\), and a root on the unit circle occurs precisely when \\(w=2\\cos\\theta\\in[-2,2]\\). Off that interval exactly one root is outside the circle; on it both roots are on the circle. Also \\(f^{\\prime}(z)=1-z^{-2}\\ne0\\) in the domain.",
      "\\(\\mathbb C\\setminus[-1,1]\\)",
      "\\(\\mathbb C\\setminus[-2,2]\\)",
      "\\(\\{w:|w|>2\\}\\)",
      "\\(\\{w:|w|>1\\}\\)"
    ]
  },
  "cx33.needham.ch02.q09": {
    "source": [
      "정칙함수 \\(f(z)=z^3\\)는 원점에서 출발하는 모든 두 매끄러운 정칙 호의 출발 접선 방향각 차이를 보존한다. 상에서의 접선 방향은 할선의 극한 방향으로 본다.",
      "원점에서 도함수가 0이다. 양의 실수축과 편각 \\(\\pi/6\\)인 반직선의 상 방향각 차이는 \\(\\pi/2\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The holomorphic map \\(f(z)=z^3\\) preserves the difference of outgoing tangent directions for every pair of regular smooth arcs starting at zero, where image tangents are understood as limiting ray directions.",
      "The derivative vanishes at zero. Rays of arguments zero and \\(\\pi/6\\) map to rays differing by \\(\\pi/2\\).",
      "True",
      "False"
    ]
  },
  "cx33.needham.ch12.q01": {
    "source": [
      "속도장이 \\(\\nabla u\\)이고 \\(u=x^2-y^2\\)일 때 유선이 놓이는 곡선족은?",
      "속도는 \\((2x,-2y)\\)이므로 흐름을 따라 \\(xy\\)가 일정하다.",
      "\\(x^2+y^2=C\\)",
      "\\(x^2-y^2=C\\)",
      "\\(xy=C\\)",
      "\\(x+y=C\\)"
    ],
    "en": [
      "For velocity field \\(\\nabla u\\) with \\(u=x^2-y^2\\), which family contains the streamlines?",
      "The velocity is \\((2x,-2y)\\), so \\(xy\\) is constant along trajectories.",
      "\\(x^2+y^2=C\\)",
      "\\(x^2-y^2=C\\)",
      "\\(xy=C\\)",
      "\\(x+y=C\\)"
    ]
  },
  "cx33.needham.ch12.q02": {
    "source": [
      "\\(u=x^3-3xy^2\\)의 점 \\((2,1)\\)에서 속도 \\(\\nabla u\\)의 수평 성분은? 답은 정수로 입력하라.",
      "\\(u_x=3x^2-3y^2=9\\)이다."
    ],
    "en": [
      "Find the horizontal component of \\(\\nabla u\\) at \\((2,1)\\) for \\(u=x^3-3xy^2\\). Enter an integer.",
      "Differentiation gives \\(u_x=3x^2-3y^2=9\\)."
    ]
  },
  "cx33.needham.ch12.q03": {
    "source": [
      "\\(u=e^x\\cos y\\)의 조화켤레 중 원점에서 0인 것은?",
      "\\(v_x=-u_y,\\ v_y=u_x\\)를 만족하는 것은 \\(e^x\\sin y\\)이다.",
      "\\(e^x\\sin y\\)",
      "\\(-e^x\\sin y\\)",
      "\\(e^{-x}\\sin y\\)",
      "\\(e^x\\cos y-1\\)"
    ],
    "en": [
      "Which harmonic conjugate of \\(u=e^x\\cos y\\) vanishes at the origin?",
      "The Cauchy–Riemann equations give \\(v=e^x\\sin y\\) with the required normalization.",
      "\\(e^x\\sin y\\)",
      "\\(-e^x\\sin y\\)",
      "\\(e^{-x}\\sin y\\)",
      "\\(e^x\\cos y-1\\)"
    ]
  },
  "cx33.needham.ch12.q04": {
    "source": [
      "퍼텐셜 \\(u=\\log|z|\\)의 기울기 흐름에서 유선의 모양은? 정의역은 \\(z\\ne0\\)이다.",
      "\\(\\nabla u=(x,y)/(x^2+y^2)\\)는 바깥쪽 방사 방향이다.",
      "동심원",
      "원점에서 시작하되 원점을 제외한 반직선",
      "평행 수평선",
      "포물선"
    ],
    "en": [
      "What are the streamlines of the gradient flow of \\(u=\\log|z|\\) on \\(z\\ne0\\)?",
      "The gradient is \\((x,y)/(x^2+y^2)\\), pointing radially outward.",
      "Concentric circles",
      "Rays from the origin excluding the origin",
      "Parallel horizontal lines",
      "Parabolas"
    ]
  },
  "cx33.needham.ch12.q05": {
    "source": [
      "\\(u=\\operatorname{Re}(z^4)\\)에서 원점으로 접근하거나 원점에서 멀어지는 방사형 유선의 반직선 개수는? 서로 반대 방향도 따로 센다. 답은 정수로 입력하라.",
      "극좌표에서 기울기의 단위 각방향 성분는 \\(-4r^3\\sin(4\\theta)\\)이므로 한 바퀴에 8개의 방향이 있다."
    ],
    "en": [
      "For \\(u=\\operatorname{Re}(z^4)\\), how many radial streamline rays approach or depart from the origin? Count opposite rays separately. Enter an integer.",
      "The component of the gradient along the unit angular vector is \\(-4r^3\\sin(4\\theta)\\), which vanishes in eight directions per turn."
    ]
  },
  "cx33.needham.ch12.q06": {
    "source": [
      "\\(D=\\mathbb C\\setminus\\{-1,1\\}\\), \\(u(z)=\\log|z-1|-\\log|z+1|\\)이다. 조화켤레의 미분형식 \\(\\omega=-u_y\\,dx+u_x\\,dy\\)에 대해 옳은 것은?",
      "\\(\\omega=d\\arg(z-1)-d\\arg(z+1)\\)이므로 양의 작은 원 둘의 주기는 각각 \\(2\\pi,-2\\pi\\)이다. 두 구멍을 함께 한 바퀴 감으면 주기는 상쇄되지만 개별 주기가 0이 아니므로 전역 조화켤레는 없다.",
      "전역 조화켤레가 존재한다.",
      "\\(1\\)을 한 바퀴 감는 작은 원에서 주기는 \\(0\\)이다.",
      "두 구멍을 모두 한 바퀴 감는 큰 원에서 주기는 \\(4\\pi\\)이다.",
      "두 구멍을 함께 감는 큰 원에서 주기는 0이지만 전역 조화켤레는 없다."
    ],
    "en": [
      "On \\(D=\\mathbb C\\setminus\\{-1,1\\}\\), let \\(u(z)=\\log|z-1|-\\log|z+1|\\). What holds for the conjugate differential \\(\\omega=-u_y\\,dx+u_x\\,dy\\)?",
      "Since \\(\\omega=d\\arg(z-1)-d\\arg(z+1)\\), the small counterclockwise circles about \\(1,-1\\) have periods \\(2\\pi,-2\\pi\\), respectively. The periods cancel on a loop winding once about both points, but a nonzero individual period prevents a global conjugate.",
      "A global harmonic conjugate exists.",
      "The period on a small circle about \\(1\\) is \\(0\\).",
      "The period on a large circle about both punctures is \\(4\\pi\\).",
      "The period on a large circle about both punctures is zero, but there is no global harmonic conjugate."
    ]
  },
  "cx33.needham.ch12.q07": {
    "source": [
      "\\(u=\\operatorname{Re}(z^3-3z)\\)의 임계점 중 헤시안 행렬식이 음수인 점은 복소평면 전체에 몇 개 있는가? 답은 정수로 입력하라.",
      "복소 퍼텐셜의 도함수는 \\(3z^2-3\\)이고 근은 \\(\\pm1\\)이다. 각 점에서 헤시안 행렬식은 \\(-|6z|^2=-36\\)이다."
    ],
    "en": [
      "How many critical points of \\(u=\\operatorname{Re}(z^3-3z)\\) in the complex plane have negative Hessian determinant? Enter an integer.",
      "The complex potential has derivative \\(3z^2-3\\) with roots \\(\\pm1\\). At both, the Hessian determinant is \\(-|6z|^2=-36\\)."
    ]
  },
  "cx33.needham.ch12.q08": {
    "source": [
      "단위원판에서 조화 퍼텐셜 \\(u\\)가 경계까지 연속이고 경계값이 \\(u(e^{it})=2+\\cos(2t)\\)이다. 원점에서의 속도와 퍼텐셜은?",
      "경계값과 일치하는 조화함수 \\(2+x^2-y^2\\)가 최대원리에 의해 유일하다. 원점에서 기울기는 0이고 값은 2이다.",
      "\\(((1,0),2)\\)",
      "\\(((0,0),0)\\)",
      "\\(((0,0),2)\\)",
      "\\(((2,0),1)\\)"
    ],
    "en": [
      "A harmonic potential \\(u\\) on the unit disk is continuous up to the boundary and satisfies \\(u(e^{it})=2+\\cos(2t)\\). What are its velocity and potential at zero?",
      "By the maximum principle the unique solution is \\(2+x^2-y^2\\). Its gradient vanishes at zero and its value is 2.",
      "\\(((1,0),2)\\)",
      "\\(((0,0),0)\\)",
      "\\(((0,0),2)\\)",
      "\\(((2,0),1)\\)"
    ]
  },
  "cx33.needham.ch12.q09": {
    "source": [
      "단위원판에서 \\(u=\\operatorname{Re}(e^z)\\)의 기울기 흐름에는 정지점이 없지만, 모든 유선이 직선인 것은 아니다.",
      "\\(e^z\\ne0\\)이므로 정지점이 없다. 속도 방향은 \\(-y\\)이고 \\(0<y<1\\)에서 수직 속도 성분이 0이 아니므로 방향이 변하는 유선이 존재한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The gradient flow of \\(u=\\operatorname{Re}(e^z)\\) on the unit disk has no stationary points, but not all streamlines are straight.",
      "The derivative \\(e^z\\) never vanishes. The velocity direction is \\(-y\\) and the vertical component is nonzero for \\(0<y<1\\), so some trajectories change direction.",
      "True",
      "False"
    ]
  }
});
