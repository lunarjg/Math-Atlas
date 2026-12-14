// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt17.lee.ch03.q01": {
    "source": [
      "\\(\\mathbb R^2\\)의 원점에서 접벡터를 나타내는 미분 연산자는?",
      "방향미분은 선형이고 Leibniz 법칙을 만족한다.",
      "\\(f\\mapsto f(0)\\)",
      "\\(f\\mapsto \\partial_x f(0)\\)",
      "\\(f\\mapsto 1\\)",
      "\\(f\\mapsto f(0)^2\\)"
    ],
    "en": [
      "Which operator represents a tangent vector at the origin of \\(\\mathbb R^2\\)?",
      "A directional derivative is linear and satisfies the Leibniz rule.",
      "\\(f\\mapsto f(0)\\)",
      "\\(f\\mapsto \\partial_x f(0)\\)",
      "\\(f\\mapsto 1\\)",
      "\\(f\\mapsto f(0)^2\\)"
    ]
  },
  "dt17.lee.ch03.q02": {
    "source": [
      "\\(F(x,y)=(xy,x+y)\\)일 때 \\(dF_{(2,3)}(1,-1)\\)은?",
      "Jacobian의 두 행은 \\((3,2),(1,1)\\)이다.",
      "\\((-1,0)\\)",
      "\\((5,0)\\)",
      "\\((1,0)\\)",
      "\\((1,2)\\)"
    ],
    "en": [
      "For \\(F(x,y)=(xy,x+y)\\), what is \\(dF_{(2,3)}(1,-1)\\)?",
      "The Jacobian has rows \\((3,2),(1,1)\\).",
      "\\((-1,0)\\)",
      "\\((5,0)\\)",
      "\\((1,0)\\)",
      "\\((1,2)\\)"
    ]
  },
  "dt17.lee.ch03.q03": {
    "source": [
      "곡선 \\(\\gamma(t)=(\\cos t,\\sin t,t^2)\\)의 \\(t=0\\)에서 속도는?",
      "성분별 미분 후 0을 대입한다.",
      "\\((0,1,0)\\)",
      "\\((1,0,0)\\)",
      "\\((0,1,2)\\)",
      "\\((0,0,0)\\)"
    ],
    "en": [
      "What is the velocity of \\(\\gamma(t)=(\\cos t,\\sin t,t^2)\\) at \\(t=0\\)?",
      "Differentiate componentwise and evaluate at zero.",
      "\\((0,1,0)\\)",
      "\\((1,0,0)\\)",
      "\\((0,1,2)\\)",
      "\\((0,0,0)\\)"
    ]
  },
  "dt17.lee.ch03.q04": {
    "source": [
      "\\(v=2\\partial_x-3\\partial_y\\)가 \\((1,2)\\)에서 \\(f=x^2y\\)에 작용한 값을 구하라. 답은 정수로 입력하라.",
      "\\(2\\cdot4-3\\cdot1=5\\)."
    ],
    "en": [
      "Compute the action of \\(v=2\\partial_x-3\\partial_y\\) on \\(f=x^2y\\) at \\((1,2)\\). Enter an integer.",
      "\\(2\\cdot4-3\\cdot1=5\\)."
    ]
  },
  "dt17.lee.ch03.q05": {
    "source": [
      "미분동형사상의 미분은 모든 점에서 선형 동형사상이다.",
      "역사상과의 합성에 연쇄법칙을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The differential of a diffeomorphism is a linear isomorphism at every point.",
      "Apply the chain rule to the compositions with the inverse.",
      "True",
      "False"
    ]
  },
  "dt17.lee.ch03.q06": {
    "source": [
      "\\(F:\\mathbb R^2\\setminus\\{0\\}\\to\\mathbb R^2\\setminus\\{0\\}\\), \\(F(x,y)=(x^2-y^2,2xy)\\)에 대한 옳은 설명은?",
      "야코비 행렬식이 \\(4(x^2+y^2)>0\\)이므로 모든 점에서 국소 미분동형이다. 복소수와 동일시하면 제곱 사상이고, 영이 아닌 각 값에는 서로 부호가 반대인 두 제곱근이 있으므로 전역 역사상은 없다.",
      "미분동형사상이다.",
      "실수축에서 미분의 랭크가 떨어진다.",
      "모든 점에서 국소 미분동형이지만 전역 역사상은 없다.",
      "단사이지만 전사가 아니다."
    ],
    "en": [
      "Consider \\(F:\\mathbb R^2\\setminus\\{0\\}\\to\\mathbb R^2\\setminus\\{0\\}\\) given by \\(F(x,y)=(x^2-y^2,2xy)\\). Which statement is correct?",
      "The Jacobian determinant is \\(4(x^2+y^2)>0\\), so \\(F\\) is a local diffeomorphism everywhere. Under the identification with \\(\\mathbb C\\), it is squaring; each nonzero target point has two opposite square roots. Thus it has no global inverse.",
      "It is a diffeomorphism.",
      "Its differential loses rank along the real axis.",
      "It is a local diffeomorphism everywhere but has no global inverse.",
      "It is injective and not surjective."
    ]
  },
  "dt17.lee.ch03.q07": {
    "source": [
      "\\(F(x,y)=(x,xy)\\), \\(G(u,v)=v-u^2\\)이다. \\((1,1)\\)에서 \\(d(G\\circ F)\\)의 핵은?",
      "합성은 \\(xy-x^2\\)이고 미분은 \\((a,b)\\mapsto -a+b\\)이다.",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^2\\)",
      "\\(\\operatorname{span}(1,-1)\\)",
      "\\(\\operatorname{span}(1,1)\\)"
    ],
    "en": [
      "Let \\(F(x,y)=(x,xy)\\) and \\(G(u,v)=v-u^2\\). What is the kernel of \\(d(G\\circ F)\\) at \\((1,1)\\)?",
      "The composition is \\(xy-x^2\\), with differential \\((a,b)\\mapsto -a+b\\).",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^2\\)",
      "\\(\\operatorname{span}(1,-1)\\)",
      "\\(\\operatorname{span}(1,1)\\)"
    ]
  },
  "dt17.lee.ch03.q08": {
    "source": [
      "\\(\\mathbb R^3\\)의 원점에서 \\(v(x^2+y^2)=v(xy+z)=v(x+y)=0\\)을 만족하는 접벡터 \\(v\\)들의 실수 벡터공간 차원은? 답은 정수로 입력하라.",
      "원점에서 라이프니츠 법칙에 의해 \\(v(x^2+y^2)=v(xy)=0\\)은 모든 \\(v\\)에서 성립한다. 남는 조건은 \\(v(z)=0\\)과 \\(v(x)+v(y)=0\\)이므로 자유성분이 하나이다."
    ],
    "en": [
      "At the origin of \\(\\mathbb R^3\\), what is the dimension of the real vector space of tangent derivations \\(v\\) satisfying \\(v(x^2+y^2)=v(xy+z)=v(x+y)=0\\)? Enter an integer.",
      "The Leibniz rule makes \\(v(x^2+y^2)=v(xy)=0\\) at the origin, regardless of \\(v\\). The two remaining constraints are \\(v(z)=0\\) and \\(v(x)+v(y)=0\\), leaving one free component."
    ]
  },
  "dt17.lee.ch03.q09": {
    "source": [
      "좌표변환 \\(u=x+y^2,v=y-x\\)에서 \\((x,y)=(0,1)\\)의 접벡터 \\(w\\)가 \\(w(u)=2,w(v)=4\\)를 만족한다. \\(w(x)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(a=w(x),b=w(y)\\)이면 \\(a+2b=2,b-a=4\\). 행렬식은 3이고 유일해는 \\(a=-2,b=2\\)이다."
    ],
    "en": [
      "Under the coordinate change \\(u=x+y^2,v=y-x\\), a tangent vector \\(w\\) at \\((x,y)=(0,1)\\) satisfies \\(w(u)=2,w(v)=4\\). Find \\(w(x)\\). Enter an integer.",
      "Writing \\(a=w(x),b=w(y)\\) gives \\(a+2b=2,b-a=4\\). The determinant is 3, and the unique solution is \\(a=-2,b=2\\)."
    ]
  },
  "dt17.lee.ch05.q01": {
    "source": [
      "\\(S^2\\subset\\mathbb R^3\\)의 여차원은?",
      "주변 차원 3에서 구면 차원 2를 뺀다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "en": [
      "What is the codimension of \\(S^2\\subset\\mathbb R^3\\)?",
      "Subtract the sphere dimension 2 from the ambient dimension 3.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ]
  },
  "dt17.lee.ch05.q02": {
    "source": [
      "\\(F(x,y)=x^2+y^2\\)의 정칙값이 아닌 것은?",
      "미분은 원점에서만 0이다. 음수는 역상이 비어 정칙값이다.",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(0\\)",
      "\\(4\\)"
    ],
    "en": [
      "Which is not a regular value of \\(F(x,y)=x^2+y^2\\)?",
      "The differential vanishes only at the origin. Negative values are regular because their fibers are empty.",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(0\\)",
      "\\(4\\)"
    ]
  },
  "dt17.lee.ch05.q03": {
    "source": [
      "\\(M=\\{(x,y,z):z=xy\\}\\)의 원점에서 접공간은?",
      "정의함수 \\(z-xy\\)의 미분은 원점에서 \\(dz\\)이다.",
      "\\(z=0\\)",
      "\\(x=0\\)",
      "\\(y=0\\)",
      "\\(x=y=z\\)"
    ],
    "en": [
      "What is the tangent space at the origin of \\(M=\\{(x,y,z):z=xy\\}\\)?",
      "The defining function \\(z-xy\\) has differential \\(dz\\) at the origin.",
      "\\(z=0\\)",
      "\\(x=0\\)",
      "\\(y=0\\)",
      "\\(x=y=z\\)"
    ]
  },
  "dt17.lee.ch05.q04": {
    "source": [
      "\\(\\mathbb R^7\\to\\mathbb R^3\\)인 매끄러운 사상의 비어 있지 않은 정칙값 역상의 차원을 구하라. 답은 정수로 입력하라.",
      "정칙값 정리에 의해 \\(7-3=4\\)이다."
    ],
    "en": [
      "Find the dimension of a nonempty regular fiber of a smooth map \\(\\mathbb R^7\\to\\mathbb R^3\\). Enter an integer.",
      "By the regular value theorem, \\(7-3=4\\)."
    ]
  },
  "dt17.lee.ch05.q05": {
    "source": [
      "Hausdorff 다양체의 매장 부분다양체는 항상 주변 다양체의 닫힌 부분집합이다.",
      "열린 선분 \\(\\{(x,0):0<x<1\\}\\)은 \\(\\mathbb R^2\\)의 매장 부분다양체이지만 두 끝점이 모두 빠져 있으므로 닫혀 있지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every embedded submanifold of a Hausdorff manifold is a closed subset of the ambient manifold.",
      "The open segment \\(\\{(x,0):0<x<1\\}\\) is an embedded submanifold of \\(\\mathbb R^2\\), but neither endpoint belongs to it.",
      "True",
      "False"
    ]
  },
  "dt17.lee.ch05.q06": {
    "source": [
      "\\(M=\\{(x,y):x^2y^2=0\\}\\)에 대한 옳은 설명은?",
      "두 좌표축의 합집합이다. 원점에서 두 축의 속도가 접공간에 포함되어야 하므로 1차원일 수 없고, 내부가 없어 2차원도 아니다.",
      "매끄러운 1차원 매장 부분다양체이다.",
      "원점 근방에서 매장 부분다양체가 아니다.",
      "원점 근방에서 열린 부분집합이다.",
      "원점은 고립점이다."
    ],
    "en": [
      "Which statement about \\(M=\\{(x,y):x^2y^2=0\\}\\) is correct?",
      "It is the union of the axes. Both axial velocities would belong to the tangent space at zero, ruling out dimension one; empty interior rules out dimension two.",
      "It is a smooth one-dimensional embedded submanifold.",
      "It is not an embedded submanifold near the origin.",
      "It is open near the origin.",
      "The origin is isolated."
    ]
  },
  "dt17.lee.ch05.q07": {
    "source": [
      "\\(M=\\{(x,y,z):z^3+xz+y=0\\}\\subset\\mathbb R^3\\)라 하자. 원점 근방에서 옳은 설명은?",
      "정의함수의 \\(y\\)에 대한 편미분은 \\(1\\)이고, \\(M\\)은 \\((x,z)\\) 위에서 \\(y=-z^3-xz\\)의 매끄러운 그래프이다. 그러나 충분히 작은 \\(a>0\\)에 대해 \\((x,y)=(-a^2,0)\\)에 서로 다른 세 높이 \\(z=-a,0,a\\)가 대응하므로 \\((x,y)\\) 위에서 \\(z\\)의 그래프는 아니다.",
      "원점 근방에서 매장 부분다양체가 아니다.",
      "원점 근방에서 \\((x,y)\\) 위에 정의된 \\(z\\)의 매끄러운 그래프이다.",
      "원점 근방에서 차원이 \\(1\\)이다.",
      "원점 근방에서 \\((x,z)\\) 위에 정의된 \\(y\\)의 매끄러운 그래프이지만 \\((x,y)\\) 위에 정의된 \\(z\\)의 그래프는 아니다."
    ],
    "en": [
      "Let \\(M=\\{(x,y,z):z^3+xz+y=0\\}\\subset\\mathbb R^3\\). Which statement holds near the origin?",
      "The derivative of the defining function with respect to \\(y\\) is \\(1\\), so \\(M\\) is the smooth graph \\(y=-z^3-xz\\) over \\((x,z)\\). It cannot be a graph of \\(z\\) over \\((x,y)\\): for every small \\(a>0\\), the pair \\((x,y)=(-a^2,0)\\) has the three nearby heights \\(z=-a,0,a\\).",
      "It is not an embedded submanifold near the origin.",
      "It is a smooth graph of \\(z\\) over \\((x,y)\\) near the origin.",
      "It has dimension \\(1\\) near the origin.",
      "It is a smooth graph of \\(y\\) over \\((x,z)\\), but not a graph of \\(z\\) over \\((x,y)\\), near the origin."
    ]
  },
  "dt17.lee.ch05.q08": {
    "source": [
      "\\(\\mathbb R^{5\\times5}\\)의 랭크 \\(2\\) 직교사영 행렬들이 이루는 매장 부분다양체를 \\(M\\), \\(P=\\operatorname{diag}(1,1,0,0,0)\\)라 하자. \\(\\dim T_PM\\)을 구하라. 답은 정수로 입력하라.",
      "대칭성과 \\(P^2=P\\)를 미분하면 \\(H^T=H\\), \\(PH+HP=H\\)를 얻는다. 크기 \\(2\\), \\(3\\)의 블록으로 나누면 대각 블록은 영이고 비대각 블록은 서로 전치이다. 임의의 \\(3\\times2\\) 행렬 \\(B\\)에 대해 \\(K=\\begin{pmatrix}0&-B^T\\\\ B&0\\end{pmatrix}\\)로 두고 \\(e^{tK}Pe^{-tK}\\)를 미분하면 \\(H=\\begin{pmatrix}0&B^T\\\\ B&0\\end{pmatrix}\\)를 얻으므로 이 조건을 만족하는 모든 \\(H\\)가 실현된다. 따라서 차원은 \\(6\\)이다."
    ],
    "en": [
      "Let \\(M\\) be the embedded submanifold of orthogonal projection matrices of rank \\(2\\) in \\(\\mathbb R^{5\\times5}\\), and \\(P=\\operatorname{diag}(1,1,0,0,0)\\). Compute \\(\\dim T_PM\\). Enter an integer.",
      "Differentiating symmetry and \\(P^2=P\\) gives \\(H^T=H\\) and \\(PH+HP=H\\). In blocks of sizes \\(2\\) and \\(3\\), the diagonal blocks vanish and the off-diagonal blocks are transposes. Every such \\(H\\) occurs: for any \\(3\\times2\\) matrix \\(B\\), set \\(K=\\begin{pmatrix}0&-B^T\\\\ B&0\\end{pmatrix}\\) and differentiate \\(e^{tK}Pe^{-tK}\\). This gives \\(H=\\begin{pmatrix}0&B^T\\\\ B&0\\end{pmatrix}\\). Thus the dimension is \\(6\\)."
    ]
  },
  "dt17.lee.ch05.q09": {
    "source": [
      "\\(S^2\\) 위 함수 \\(f(x,y,z)=z^2\\)에 대해 \\(f^{-1}(1/4)\\)의 연결성분 개수에서 \\(f^{-1}(0)\\)의 연결성분 개수를 빼라. 답은 정수로 입력하라.",
      "\\(f^{-1}(1/4)\\)는 높이 \\(z=\\pm1/2\\)의 두 원이며 정칙 역상이다. \\(f^{-1}(0)\\)은 적도 한 원으로, 임계값 역상이지만 매장 부분다양체이다. 따라서 \\(2-1=1\\)."
    ],
    "en": [
      "For \\(f(x,y,z)=z^2\\) on \\(S^2\\), subtract the number of connected components of \\(f^{-1}(0)\\) from that of \\(f^{-1}(1/4)\\). Enter an integer.",
      "The fiber \\(f^{-1}(1/4)\\) consists of two circles at heights \\(z=\\pm1/2\\) and is regular. The fiber \\(f^{-1}(0)\\) is the equator, an embedded submanifold despite being a critical fiber. Hence \\(2-1=1\\)."
    ]
  }
});
