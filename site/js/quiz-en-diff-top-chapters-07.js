// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt07.lee.ch15.q01": {
    "source": [
      "표준 지향 평면에서 순서기저 \\(((1,2),(3,4))\\)의 지향은?",
      "열벡터 행렬의 행렬식은 \\(4-6=-2\\)이므로 음이다.",
      "양",
      "음",
      "둘 다",
      "기저가 아님"
    ],
    "en": [
      "In the standard oriented plane, what is the orientation of the ordered basis \\(((1,2),(3,4))\\)?",
      "The determinant of the column matrix is \\(4-6=-2\\), hence negative.",
      "Positive",
      "Negative",
      "Both",
      "Not a basis"
    ]
  },
  "dt07.lee.ch15.q02": {
    "source": [
      "표준 지향의 \\([0,1]^3\\)에서 면 \\(y=0\\)의 유도 지향을 \\((\\partial_x,\\partial_z)\\)와 비교하여 같으면 1, 반대면 -1을 입력하라. 바깥 법선 우선 관례를 쓴다. 답은 정수로 입력하라.",
      "바깥 법선은 \\(-\\partial_y\\)이고 이를 앞에 붙인 기저의 행렬식은 1이다."
    ],
    "en": [
      "For the standard oriented \\([0,1]^3\\), enter 1 if the induced orientation on the face \\(y=0\\) agrees with \\((\\partial_x,\\partial_z)\\), and -1 otherwise. Use the outward-normal-first convention. Enter an integer.",
      "The outward normal is \\(-\\partial_y\\); prepending it gives determinant 1."
    ]
  },
  "dt07.lee.ch15.q03": {
    "source": [
      "연결 지향 다양체에서 두 양의 최고차 형식 \\(\\omega,\\eta\\)에 대해 반드시 성립하는 것은?",
      "최고차 외대수는 각 점에서 1차원이며 양의 형식끼리의 비는 매끄럽고 양수이다.",
      "\\(\\eta=-\\omega\\)",
      "\\(\\eta=\\omega\\)",
      "\\(\\eta=f\\omega,\\ f>0\\)",
      "\\(\\eta=f\\omega,\\ f<0\\)"
    ],
    "en": [
      "On a connected oriented manifold, what must hold for two positive top forms \\(\\omega,\\eta\\)?",
      "The top exterior power is one-dimensional at each point, and the ratio of positive forms is smooth and positive.",
      "\\(\\eta=-\\omega\\)",
      "\\(\\eta=\\omega\\)",
      "\\(\\eta=f\\omega,\\ f>0\\)",
      "\\(\\eta=f\\omega,\\ f<0\\)"
    ]
  },
  "dt07.lee.ch15.q04": {
    "source": [
      "연결 지향가능 다양체의 지향은 한 점에서 지정하면 유일하게 결정된다.",
      "두 지향의 상대 부호는 국소 상수이며 연결성으로 전역 상수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a connected orientable manifold, specifying the orientation at one point uniquely determines the orientation.",
      "The relative sign of two orientations is locally constant and therefore constant by connectedness.",
      "True",
      "False"
    ]
  },
  "dt07.lee.ch15.q05": {
    "source": [
      "표준 지향 원 \\(S^1\\)에서 사상 \\(z\\mapsto\\bar z\\)의 성질은?",
      "각도 좌표에서 \\(t\\mapsto-t\\)이므로 미분의 부호가 음이다.",
      "지향 반전 미분동형",
      "지향 보존 미분동형",
      "상수 사상",
      "국소 미분동형이 아님"
    ],
    "en": [
      "On the standard oriented circle \\(S^1\\), what is the property of \\(z\\mapsto\\bar z\\)?",
      "In angular coordinates the map is \\(t\\mapsto-t\\), so its derivative has negative sign.",
      "Orientation-reversing diffeomorphism",
      "Orientation-preserving diffeomorphism",
      "Constant map",
      "Not a local diffeomorphism"
    ]
  },
  "dt07.lee.ch15.q06": {
    "source": [
      "표준 지향의 \\(S^2\\times S^1\\)에 곱 지향을 준다. 첫 인자에는 대척사상, 둘째에는 복소켤레를 적용한 곱 사상의 지향은?",
      "구면 대척사상의 차수는 \\((-1)^{2+1}=-1\\)이고 켤레도 반전한다. 곱 미분의 부호는 두 부호의 곱이다.",
      "첫 인자 때문에 반전",
      "둘째 인자 때문에 반전",
      "점마다 다름",
      "보존"
    ],
    "en": [
      "Give \\(S^2\\times S^1\\) the product of standard orientations. What is the orientation behavior of the product of the antipodal map on the first factor and complex conjugation on the second?",
      "The sphere antipodal map has degree \\((-1)^{2+1}=-1\\), and conjugation also reverses orientation. The product derivative has the product of the two signs.",
      "Reverses because of the first factor",
      "Reverses because of the second factor",
      "Varies by point",
      "Preserves"
    ]
  },
  "dt07.lee.ch15.q07": {
    "source": [
      "\\(M\\)은 표준 지향을 기준으로 삼은 원 \\(C_1,C_2,C_3,C_4\\)의 서로소 합이다. 미분동형 \\(F\\)는 \\(C_i\\)를 \\(C_{i+1}\\)로 보내며 첨자는 4를 법으로 본다. 이 네 제한의 차수가 순서대로 \\(-1,+1,-1,+1\\)일 때, \\(F\\)가 지향을 보존하도록 \\(M\\)에 지향을 주는 방법은 몇 가지인가? 답은 정수로 입력하라.",
      "표준 지향에 대한 부호를 \\(\\varepsilon_i\\)라 하면 \\(\\varepsilon_{i+1}=\\deg(F|_{C_i})\\varepsilon_i\\)이다. 차수의 곱이 1이므로 처음 부호를 고르면 모순 없이 나머지가 정해져 두 가지다."
    ],
    "en": [
      "Let \\(M\\) be a disjoint union of circles \\(C_1,C_2,C_3,C_4\\), each with its standard reference orientation. A diffeomorphism \\(F\\) sends \\(C_i\\) to \\(C_{i+1}\\), with indices modulo 4. Its four restrictions have degrees \\(-1,+1,-1,+1\\), in that order. How many orientations on \\(M\\) make \\(F\\) orientation-preserving? Enter an integer.",
      "If \\(\\varepsilon_i\\) is the sign relative to the standard orientation, the condition is \\(\\varepsilon_{i+1}=\\deg(F|_{C_i})\\varepsilon_i\\). The product of the degrees is 1, so either initial sign consistently determines all others, giving two choices."
    ]
  },
  "dt07.lee.ch15.q08": {
    "source": [
      "띠 \\([0,1]\\times(-1,1)\\)의 양 끝을 \\((0,t)\\sim(1,-t)\\)로 붙인 매끄러운 다양체에 대해 옳은 것은?",
      "중심 원을 따라 좌표기저를 전달하면 접합에서 횡방향이 반전된다. 연속 지향은 이 부호 변화를 허용하지 않는다.",
      "곱 좌표가 전역 지향을 준다",
      "지향 불가능하다",
      "경계가 있으므로 지향 불가능하다",
      "중심 원이 수축 가능하므로 지향 가능하다"
    ],
    "en": [
      "For the smooth manifold obtained from \\([0,1]\\times(-1,1)\\) by identifying \\((0,t)\\sim(1,-t)\\), which statement is correct?",
      "Transporting the coordinate orientation along the central circle reverses the transverse direction at the seam. A continuous orientation cannot accommodate this sign change.",
      "Product coordinates give a global orientation",
      "It is nonorientable",
      "It is nonorientable because it has boundary",
      "It is orientable because the central circle is contractible"
    ]
  },
  "dt07.lee.ch15.q09": {
    "source": [
      "표준 지향의 원판 4개에서 각각 내부에 폐포가 서로소인 작은 열린 원판 2개를 제거한다. 모든 경계 원을 평면에서 반시계면 +1, 시계면 -1로 세었을 때 부호 합은? 바깥 법선 우선 관례를 쓴다. 답은 정수로 입력하라.",
      "각 바깥 경계는 반시계, 안쪽 두 경계는 시계이므로 \\(4(1-2)=-4\\)이다."
    ],
    "en": [
      "From each of four standard oriented disks remove two small open disks with disjoint closures in its interior. Sum the signs of all boundary circles, counting counterclockwise as +1 and clockwise as -1. Use the outward-normal-first convention. Enter an integer.",
      "Each outer boundary is counterclockwise and the two inner boundaries are clockwise, giving \\(4(1-2)=-4\\)."
    ]
  },
  "dt07.lee.ch16.q01": {
    "source": [
      "표준 지향 정사각형 \\([0,1]^2\\)에서 \\(6xy\\,dx\\wedge dy\\)의 적분에 2를 곱한 값은? 답은 정수로 입력하라.",
      "반복적분은 \\(6/4=3/2\\)이므로 두 배는 3이다."
    ],
    "en": [
      "What is twice the integral of \\(6xy\\,dx\\wedge dy\\) over the standard oriented square \\([0,1]^2\\)? Enter an integer.",
      "The iterated integral is \\(6/4=3/2\\), so twice it is 3."
    ]
  },
  "dt07.lee.ch16.q02": {
    "source": [
      "사상 \\(F(u,v)=(2v,3u)\\)에 의한 \\(dx\\wedge dy\\)의 당김은?",
      "\\(2dv\\wedge3du=-6du\\wedge dv\\)이다.",
      "\\(6du\\wedge dv\\)",
      "\\(5du\\wedge dv\\)",
      "\\(-6du\\wedge dv\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the pullback of \\(dx\\wedge dy\\) by \\(F(u,v)=(2v,3u)\\)?",
      "It is \\(2dv\\wedge3du=-6du\\wedge dv\\).",
      "\\(6du\\wedge dv\\)",
      "\\(5du\\wedge dv\\)",
      "\\(-6du\\wedge dv\\)",
      "\\(0\\)"
    ]
  },
  "dt07.lee.ch16.q03": {
    "source": [
      "콤팩트 지향 다양체에서 최고차 형식 \\(\\omega\\)와 종속 단위 분할 \\(\\rho_i\\)를 사용한 적분 공식은?",
      "단위 분할의 합이 1이고 국소 유한이므로 각 좌표 적분을 합하면 원래 적분이다.",
      "\\(\\sum_i\\int_M\\rho_i\\omega\\)",
      "\\(\\sum_i\\int_M\\omega\\)",
      "\\(\\int_M\\omega/2\\)",
      "\\(0\\)"
    ],
    "en": [
      "On a compact oriented manifold, which integration formula uses a subordinate partition of unity \\(\\rho_i\\) for a top form \\(\\omega\\)?",
      "The partition sums to one and is locally finite, so summing the coordinate integrals recovers the original integral.",
      "\\(\\sum_i\\int_M\\rho_i\\omega\\)",
      "\\(\\sum_i\\int_M\\omega\\)",
      "\\(\\int_M\\omega/2\\)",
      "\\(0\\)"
    ]
  },
  "dt07.lee.ch16.q04": {
    "source": [
      "경계 없는 콤팩트 지향 매끄러운 다양체에서 완전 최고차 형식의 적분은 항상 0이다.",
      "Stokes 정리에 의해 원시형식의 경계 적분과 같고 경계는 비어 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a compact oriented smooth manifold without boundary, the integral of an exact top form is always zero.",
      "By Stokes’ theorem it equals the boundary integral of a primitive, and the boundary is empty.",
      "True",
      "False"
    ]
  },
  "dt07.lee.ch16.q05": {
    "source": [
      "표준 지향 단위원판의 유도 경계에서 \\(x\\,dy-y\\,dx\\)의 적분은?",
      "외미분은 \\(2dx\\wedge dy\\)이므로 Stokes 정리로 \\(2\\pi\\)이다.",
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(-2\\pi\\)",
      "\\(2\\pi\\)"
    ],
    "en": [
      "What is the integral of \\(x\\,dy-y\\,dx\\) over the induced boundary of the standard oriented unit disk?",
      "The exterior derivative is \\(2dx\\wedge dy\\), so Stokes’ theorem gives \\(2\\pi\\).",
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(-2\\pi\\)",
      "\\(2\\pi\\)"
    ]
  },
  "dt07.lee.ch16.q06": {
    "source": [
      "표준 지향 직육면체 \\([0,2]\\times[0,3]\\times[0,1]\\)의 유도 경계에서 \\(x^2dy\\wedge dz+zdx\\wedge dy\\)의 적분은? 답은 정수로 입력하라.",
      "모서리가 있는 영역에 대한 Stokes 정리로 \\(\\int(2x+1)dx\\,dy\\,dz=3(4+2)=18\\)이다."
    ],
    "en": [
      "Integrate \\(x^2dy\\wedge dz+zdx\\wedge dy\\) over the induced boundary of the standard oriented box \\([0,2]\\times[0,3]\\times[0,1]\\). Enter an integer.",
      "Stokes’ theorem for domains with corners gives \\(\\int(2x+1)dx\\,dy\\,dz=3(4+2)=18\\)."
    ]
  },
  "dt07.lee.ch16.q07": {
    "source": [
      "뚫린 평면에서 \\(\\alpha=(-y\\,dx+x\\,dy)/(x^2+y^2)\\)가 완전형식이 아닌 이유는?",
      "반시계 단위원에서 적분은 \\(2\\pi\\)이다. 완전 1-형식은 닫힌 곡선에서 적분이 0이다.",
      "외미분이 0이 아니다",
      "닫힌 곡선에서 적분이 0이 아닌 경우가 있다",
      "원점에서도 매끄럽다",
      "모든 닫힌 형식은 완전하지 않다"
    ],
    "en": [
      "Why is \\(\\alpha=(-y\\,dx+x\\,dy)/(x^2+y^2)\\) not exact on the punctured plane?",
      "Its integral around the counterclockwise unit circle is \\(2\\pi\\). An exact one-form integrates to zero along every closed curve.",
      "Its exterior derivative is nonzero",
      "It has a nonzero integral along a closed curve",
      "It is smooth even at the origin",
      "Every closed form fails to be exact"
    ]
  },
  "dt07.lee.ch16.q08": {
    "source": [
      "표준 지향의 닫힌 단위원판에서 서로 만나지 않는 두 내부 원판의 내부를 제거한 영역을 \\(M\\)이라 하자. 첫 원판의 중심과 반지름은 각각 \\(p\\), \\(1/4\\)이고 두 번째 원판의 중심은 \\(q\\)이다. \\(\\beta=16(x\\,dy-y\\,dx)/\\pi\\)이고 \\(\\alpha_s=d\\arg(z-s)/(2\\pi)\\)일 때, \\(\\beta+3\\alpha_p-4\\alpha_q\\)를 바깥 경계와 \\(p\\)를 둘러싼 안쪽 경계에 적분한 뒤 두 값을 더하라. 두 경계는 유도 지향을 사용한다. 답은 정수로 입력하라.",
      "Stokes 정리와 \\(d\\beta=32dx\\wedge dy/\\pi\\)로 두 경계의 \\(\\beta\\) 적분의 합은 \\(32-2=30\\)이다. 바깥 경계의 감김수는 \\((1,1)\\), 안쪽은 \\((-1,0)\\)이므로 나머지 적분의 합은 \\((3-4)-3=-4\\)이고 최종 답은 \\(26\\)이다."
    ],
    "en": [
      "Let \\(M\\) be the standard oriented closed unit disk with the interiors of two disjoint interior disks removed. The first removed disk has center \\(p\\) and radius \\(1/4\\), and the second has center \\(q\\). Put \\(\\beta=16(x\\,dy-y\\,dx)/\\pi\\) and \\(\\alpha_s=d\\arg(z-s)/(2\\pi)\\). Add the integrals of \\(\\beta+3\\alpha_p-4\\alpha_q\\) over the outer boundary and the inner boundary surrounding \\(p\\), each with its induced orientation. Enter an integer.",
      "By Stokes and \\(d\\beta=32dx\\wedge dy/\\pi\\), the sum of the two \\(\\beta\\) integrals is \\(32-2=30\\). The winding numbers are \\((1,1)\\) on the outer boundary and \\((-1,0)\\) on the inner one; the other terms give \\((3-4)-3=-4\\), yielding \\(26\\)."
    ]
  },
  "dt07.lee.ch16.q09": {
    "source": [
      "콤팩트 경계 없는 지향 다양체 사이의 지향 반전 미분동형 \\(F:M\\to N\\)과 \\(\\int_N\\omega=7\\)인 최고차 형식에 대해 \\(\\int_M F^*\\omega\\)는?",
      "지향을 고려한 변수변환 공식은 반전 미분동형에 대해 음의 부호를 준다. 절댓값 야코비안을 사용하는 밀도 적분과 다르다.",
      "\\(7\\)",
      "\\(0\\)",
      "\\(-7\\)",
      "\\(49\\)"
    ],
    "en": [
      "For an orientation-reversing diffeomorphism \\(F:M\\to N\\) between compact oriented boundaryless manifolds and a top form with \\(\\int_N\\omega=7\\), what is \\(\\int_M F^*\\omega\\)?",
      "The oriented change-of-variables formula gives a minus sign for an orientation-reversing diffeomorphism, unlike integration of densities using absolute Jacobians.",
      "\\(7\\)",
      "\\(0\\)",
      "\\(-7\\)",
      "\\(49\\)"
    ]
  }
});
