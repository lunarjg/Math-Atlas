// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "rs07.donaldson.ch05.q01": {
    "source": [
      "\\(\\alpha=x\\,dy\\)의 외미분은?",
      "곱의 미분법으로 \\(d\\alpha=dx\\wedge dy\\)이다.",
      "\\(0\\)",
      "\\(dx\\wedge dy\\)",
      "\\(dy\\wedge dx\\)",
      "\\(x\\,dx\\wedge dy\\)"
    ],
    "en": [
      "What is the exterior derivative of \\(\\alpha=x\\,dy\\)?",
      "The product rule gives \\(d\\alpha=dx\\wedge dy\\).",
      "\\(0\\)",
      "\\(dx\\wedge dy\\)",
      "\\(dy\\wedge dx\\)",
      "\\(x\\,dx\\wedge dy\\)"
    ]
  },
  "rs07.donaldson.ch05.q02": {
    "source": [
      "양의 방향이 \\(dx\\wedge dy\\)인 평면에서 좌표변환 \\((u,v)=(y,-x)\\)는?",
      "야코비 행렬식은 1이다.",
      "방향을 뒤집는다",
      "특이점을 만든다",
      "방향을 보존한다",
      "면적을 두 배로 만든다"
    ],
    "en": [
      "On the plane oriented by \\(dx\\wedge dy\\), what does the coordinate change \\((u,v)=(y,-x)\\) do?",
      "Its Jacobian determinant is 1.",
      "Reverses orientation",
      "Creates a singularity",
      "Preserves orientation",
      "Doubles area"
    ]
  },
  "rs07.donaldson.ch05.q03": {
    "source": [
      "콤팩트하고 경계 없는 유향 곡면에서 매끄러운 1-형식 \\(\\beta\\)에 대해 반드시 성립하는 것은?",
      "Stokes 정리에 의해 경계 적분이 0이다.",
      "\\(\\int d\\beta=0\\)",
      "\\(d\\beta=0\\)",
      "\\(\\beta=0\\)",
      "\\(\\beta\\)는 항상 완전형식이다"
    ],
    "en": [
      "On a compact oriented surface without boundary, what must hold for every smooth 1-form \\(\\beta\\)?",
      "By Stokes’ theorem the boundary integral vanishes.",
      "\\(\\int d\\beta=0\\)",
      "\\(d\\beta=0\\)",
      "\\(\\beta=0\\)",
      "\\(\\beta\\) is always exact"
    ]
  },
  "rs07.donaldson.ch05.q04": {
    "source": [
      "\\((0,0)\\)에서 \\((2,0)\\)을 거쳐 \\((0,3)\\)으로 가는 두 선분을 이 순서대로 따라 \\((x+2y)\\,dx\\)를 적분하라. 답은 정수로 입력하라.",
      "첫 선분에서는 \\(\\int_0^2 x\\,dx=2\\)이다. 둘째 선분에서는 \\(y=3-\\tfrac32x\\)이고 \\(x\\)가 \\(2\\)에서 \\(0\\)으로 감소하므로 \\(\\int_2^0(6-2x)\\,dx=-8\\)이다. 합은 \\(-6\\)이다."
    ],
    "en": [
      "Integrate \\((x+2y)\\,dx\\) along the two straight segments from \\((0,0)\\) to \\((2,0)\\) and then to \\((0,3)\\). Enter an integer.",
      "The first segment gives \\(\\int_0^2 x\\,dx=2\\). On the second segment, \\(y=3-\\tfrac32x\\) and \\(x\\) decreases from \\(2\\) to \\(0\\), giving \\(\\int_2^0(6-2x)\\,dx=-8\\). The sum is \\(-6\\)."
    ]
  },
  "rs07.donaldson.ch05.q05": {
    "source": [
      "곡면 위 모든 매끄러운 2-형식은 닫혀 있다.",
      "3-형식은 차원 때문에 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every smooth 2-form on a surface is closed.",
      "Every 3-form vanishes for dimensional reasons.",
      "True",
      "False"
    ]
  },
  "rs07.donaldson.ch05.q06": {
    "source": [
      "평탄한 토러스 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 \\(\\alpha=a\\,dx+b\\,dy+df\\)이고 \\(f\\)는 매끄러운 전역 함수이다. 두 표준 생성 루프의 적분이 각각 2와 -1일 때 옳은 것은?",
      "완전형식의 주기는 0이므로 \\(a=2,b=-1\\)이다. 따라서 닫혀 있지만 완전하지 않다.",
      "완전형식이다",
      "닫혀 있지 않다",
      "\\(a=-1,b=2\\)이다",
      "닫혀 있지만 완전하지 않다"
    ],
    "en": [
      "On the flat torus \\(\\mathbb R^2/\\mathbb Z^2\\), let \\(\\alpha=a\\,dx+b\\,dy+df\\) with \\(f\\) a smooth global function. Its periods on the two standard generator loops are 2 and -1, respectively. Which statement is correct?",
      "Exact forms have zero periods, so \\(a=2,b=-1\\). The form is closed but not exact.",
      "It is exact",
      "It is not closed",
      "\\(a=-1,b=2\\)",
      "It is closed but not exact"
    ]
  },
  "rs07.donaldson.ch05.q07": {
    "source": [
      "유향 평면에서 \\(*dx=dy\\), \\(*dy=-dx\\)로 두고, 원환 영역 \\(1<r<3\\)에서 \\(u=x^2-y^2\\), \\(v=\\log r\\), \\(r=\\sqrt{x^2+y^2}\\)라 하자. \\(*du\\)와 \\(*dv\\)에 대해 옳은 것은?",
      "\\(*du=d(2xy)\\)이다. 극좌표에서 \\(*dv\\)는 국소적으로 \\(d\\theta\\)이므로 닫혀 있으나, 반시계 방향의 원 \\(r=2\\) 위의 적분은 \\(2\\pi\\)이다. 따라서 \\(*dv\\)는 완전하지 않다.",
      "둘 다 완전하다.",
      "\\(*du\\)는 완전하고 \\(*dv\\)는 닫혀 있지만 완전하지 않다.",
      "\\(*du\\)는 닫혀 있지만 완전하지 않고 \\(*dv\\)는 완전하다.",
      "둘 다 닫혀 있지 않다."
    ],
    "en": [
      "Use \\(*dx=dy\\), \\(*dy=-dx\\) on the oriented plane. On the annulus \\(1<r<3\\), set \\(u=x^2-y^2\\) and \\(v=\\log r\\), where \\(r=\\sqrt{x^2+y^2}\\). Which statement about \\(*du\\) and \\(*dv\\) is correct?",
      "We have \\(*du=d(2xy)\\). In polar coordinates, \\(*dv\\) is locally \\(d\\theta\\), so it is closed, but its integral around the counterclockwise circle \\(r=2\\) is \\(2\\pi\\). Thus \\(*dv\\) is not exact.",
      "Both are exact.",
      "\\(*du\\) is exact and \\(*dv\\) is closed but not exact.",
      "\\(*du\\) is closed but not exact and \\(*dv\\) is exact.",
      "Neither is closed."
    ]
  },
  "rs07.donaldson.ch05.q08": {
    "source": [
      "표준 방향의 직사각형 \\([0,2]\\times[0,3]\\)에서 내부 직사각형 \\([1/2,3/2]\\times[1,2]\\)의 내부만을 제거한 영역의 유도된 전체 경계를 따라 \\(\\alpha=y\\,dx-2x\\,dy\\)를 적분하라. 답은 정수로 입력하라.",
      "\\(d\\alpha=-3dx\\wedge dy\\)이고 남은 면적은 5이다. 내부 경계는 시계 방향이므로 Stokes 정리로 -15이다."
    ],
    "en": [
      "Integrate \\(\\alpha=y\\,dx-2x\\,dy\\) over the full induced boundary of the standard-oriented rectangle \\([0,2]\\times[0,3]\\) with the interior of \\([1/2,3/2]\\times[1,2]\\) removed. Enter an integer.",
      "We have \\(d\\alpha=-3dx\\wedge dy\\) and remaining area 5. The inner boundary is clockwise, so Stokes gives -15."
    ]
  },
  "rs07.donaldson.ch05.q09": {
    "source": [
      "표준 방향 단위원판에서 \\(F(x,y)=(x^2-y^2,2xy)\\)라 하자. 목표 평면의 형식 \\(\\omega=3\\,du\\wedge dv\\)에 대해 \\(\\frac1\\pi\\int F^*\\omega\\)를 구하라. 답은 정수로 입력하라.",
      "야코비 행렬식은 \\(4(x^2+y^2)\\)이다. 극좌표 적분은 \\(12\\cdot2\\pi\\int_0^1r^3dr=6\\pi\\)이다."
    ],
    "en": [
      "On the standard-oriented unit disk let \\(F(x,y)=(x^2-y^2,2xy)\\). For the target-plane form \\(\\omega=3\\,du\\wedge dv\\), find \\(\\frac1\\pi\\int F^*\\omega\\). Enter an integer.",
      "The Jacobian determinant is \\(4(x^2+y^2)\\). Polar integration gives \\(12\\cdot2\\pi\\int_0^1r^3dr=6\\pi\\)."
    ]
  },
  "rs07.donaldson.ch07.q01": {
    "source": [
      "종수 4인 닫힌 연결 유향 곡면의 오일러 지표는?",
      "\\(\\chi=2-2g=-6\\)이다.",
      "\\(-8\\)",
      "\\(-4\\)",
      "\\(-6\\)",
      "\\(6\\)"
    ],
    "en": [
      "What is the Euler characteristic of a closed connected orientable surface of genus 4?",
      "Use \\(\\chi=2-2g=-6\\).",
      "\\(-8\\)",
      "\\(-4\\)",
      "\\(-6\\)",
      "\\(6\\)"
    ]
  },
  "rs07.donaldson.ch07.q02": {
    "source": [
      "삼각분할에서 한 삼각형 내부에 꼭짓점 하나를 추가하고 세 꼭짓점에 연결하면 오일러 지표는 어떻게 변하는가?",
      "변화량은 \\(1-3+2=0\\)이다.",
      "변하지 않는다",
      "1 증가",
      "1 감소",
      "2 증가"
    ],
    "en": [
      "How does the Euler characteristic change when a vertex is inserted inside one triangle of a triangulation and joined to its three vertices?",
      "The change is \\(1-3+2=0\\).",
      "Unchanged",
      "Increases by 1",
      "Decreases by 1",
      "Increases by 2"
    ]
  },
  "rs07.donaldson.ch07.q03": {
    "source": [
      "정칙 사상이 국소좌표에서 \\(w=z^5\\)로 주어질 때 원점의 분기 기여량 \\(e-1\\)은?",
      "국소 차수는 5이므로 기여량은 4이다.",
      "\\(0\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(4\\)"
    ],
    "en": [
      "For a holomorphic map locally given by \\(w=z^5\\), what is the ramification contribution \\(e-1\\) at the origin?",
      "The local degree is 5, so the contribution is 4.",
      "\\(0\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(4\\)"
    ]
  },
  "rs07.donaldson.ch07.q04": {
    "source": [
      "종수 2인 닫힌 유향 곡면에서 서로소인 열린 원판 5개(폐포도 서로소인 매장 원판의 내부)를 제거한다. 남은 곡면의 오일러 지표는? 답은 정수로 입력하라.",
      "원래 지표는 -2이고 원판 하나당 1씩 감소한다."
    ],
    "en": [
      "Remove five open disks (interiors of embedded closed disks with pairwise disjoint closures) from a closed orientable surface of genus 2. Find the Euler characteristic of the remaining surface. Enter an integer.",
      "The original characteristic is -2, and each removed disk decreases it by 1."
    ]
  },
  "rs07.donaldson.ch07.q05": {
    "source": [
      "닫힌 연결 리만곡면 사이의 비상수 정칙 사상에서 서로 다른 분기점들이 같은 상을 가질 수 있다.",
      "구면 사이의 \\(f(z)=(z^2-1)^2\\)에서 \\(z=1,-1\\)은 모두 분기점이며 상은 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Distinct ramification points of a nonconstant holomorphic map between compact connected Riemann surfaces can have the same image.",
      "For the sphere map \\(f(z)=(z^2-1)^2\\), both \\(z=1,-1\\) are ramification points mapping to 0.",
      "True",
      "False"
    ]
  },
  "rs07.donaldson.ch07.q06": {
    "source": [
      "종수 3인 콤팩트 연결 리만곡면에서 구면으로 가는 차수 3 정칙 사상이 있다. 분기점의 국소 차수는 2 또는 3이고 차수 3인 점은 정확히 2개이다. 차수 2인 점은 몇 개인가?",
      "Riemann–Hurwitz로 총 기여량은 \\(6-(-4)=10\\)이다. 차수 3인 두 점의 기여량 4를 빼면 6이다.",
      "\\(4\\)",
      "\\(6\\)",
      "\\(8\\)",
      "\\(10\\)"
    ],
    "en": [
      "A compact connected Riemann surface of genus 3 admits a degree-3 holomorphic map to the sphere. Ramification points have local degree 2 or 3, and exactly two have degree 3. How many have degree 2?",
      "Riemann–Hurwitz gives total contribution \\(6-(-4)=10\\). Subtracting 4 from the two degree-3 points leaves 6.",
      "\\(4\\)",
      "\\(6\\)",
      "\\(8\\)",
      "\\(10\\)"
    ]
  },
  "rs07.donaldson.ch07.q07": {
    "source": [
      "콤팩트 연결 리만곡면 사이의 차수 2 정칙 사상에 관한 다음 주장 중 불가능한 것은?",
      "토러스에서 구면으로의 차수 2 사상은 총 분기 기여량 4가 필요하다. 나머지는 각각 제곱 사상, 토러스의 지표 2 격자 포함, 서로 다른 여섯 근을 갖는 6차 초타원 곡선으로 실현된다.",
      "구면에서 구면으로, 분기점 2개",
      "토러스에서 토러스로, 비분기",
      "토러스에서 구면으로, 분기점 2개",
      "종수 2 곡면에서 구면으로, 분기점 6개"
    ],
    "en": [
      "Which of the following is impossible for a degree-2 holomorphic map between compact connected Riemann surfaces?",
      "A degree-2 map from a torus to the sphere requires total ramification 4. The other cases are realized by the squaring map, an index-2 lattice inclusion of tori, and a hyperelliptic curve defined by a sextic with six distinct roots, respectively.",
      "Sphere to sphere, two ramification points",
      "Torus to torus, unramified",
      "Torus to sphere, two ramification points",
      "Genus-2 surface to sphere, six ramification points"
    ]
  },
  "rs07.donaldson.ch07.q08": {
    "source": [
      "콤팩트 연결 리만곡면 사이의 차수 4 정칙 사상에서 목표 종수는 2이다. 분기값은 네 개이고 그 위 국소 차수 다중집합은 각각 \\((2,2),(3,1),(4),(2,1,1)\\)이다. 정의역의 종수를 구하라. 답은 정수로 입력하라.",
      "총 기여량은 \\(2+2+3+1=8\\)이다. 따라서 \\(2-2g=4(-2)-8=-16\\)이므로 \\(g=9\\)이다."
    ],
    "en": [
      "A degree-4 holomorphic map between compact connected Riemann surfaces has target genus 2. There are exactly four branch values with local-degree multisets \\((2,2),(3,1),(4),(2,1,1)\\), respectively. Find the domain genus. Enter an integer.",
      "Total ramification is \\(2+2+3+1=8\\). Thus \\(2-2g=4(-2)-8=-16\\), giving \\(g=9\\)."
    ]
  },
  "rs07.donaldson.ch07.q09": {
    "source": [
      "\\(A\\)는 경계 원이 세 개인 콤팩트 연결 종수 \\(1\\) 유향 곡면이고, \\(B\\)는 경계 원이 두 개인 콤팩트 연결 종수 \\(2\\) 유향 곡면이다. \\(B\\)의 두 경계 원을 각각 \\(A\\)의 서로 다른 두 경계 원에 유도 방향을 뒤집는 사상으로 붙인다. 나머지 경계 원 하나에는 원판을 붙여 막는다. 결과의 닫힌 유향 곡면의 종수를 구하라. 답은 정수로 입력하라.",
      "\\(\\chi(A)=2-2-3=-3\\), \\(\\chi(B)=2-4-2=-4\\)이다. 원을 따라 두 번 붙여도 각 원의 Euler 특성이 \\(0\\)이므로 합은 \\(-7\\)이다. 마지막 원판은 Euler 특성을 \\(1\\)만큼 올리므로 닫힌 연결 곡면의 Euler 특성은 \\(-6\\), 종수는 \\(4\\)이다."
    ],
    "en": [
      "Let \\(A\\) be a compact connected oriented surface of genus \\(1\\) with three boundary circles, and \\(B\\) a compact connected oriented surface of genus \\(2\\) with two boundary circles. Glue each boundary circle of \\(B\\) to a different boundary circle of \\(A\\) by a map reversing the induced orientations. Cap the remaining boundary circle with a disk. Find the genus of the resulting closed oriented surface. Enter an integer.",
      "We have \\(\\chi(A)=2-2-3=-3\\) and \\(\\chi(B)=2-4-2=-4\\). Gluing the two pairs of circles gives total Euler characteristic \\(-7\\) because each circle has Euler characteristic \\(0\\). Capping adds \\(1\\), so the resulting connected closed surface has Euler characteristic \\(-6\\) and genus \\(4\\)."
    ]
  }
});
