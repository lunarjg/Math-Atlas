// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ag09.harris.ch02.q01": {
    "source": [
      "복소 아핀 직선에서 전역 정칙함수인 것은?",
      "아핀 직선의 좌표환은 \\(\\mathbb C[t]\\)이다. 나머지는 극점을 갖는다.",
      "\\(1/t\\)",
      "\\(t^2-1\\)",
      "\\(1/(t-1)\\)",
      "\\(t/(t+1)\\)"
    ],
    "en": [
      "Which function is globally regular on the complex affine line?",
      "The coordinate ring is \\(\\mathbb C[t]\\). The other functions have poles.",
      "\\(1/t\\)",
      "\\(t^2-1\\)",
      "\\(1/(t-1)\\)",
      "\\(t/(t+1)\\)"
    ]
  },
  "ag09.harris.ch02.q02": {
    "source": [
      "\\(D(x)\\subset\\mathbb A^2\\)의 좌표환은?",
      "주 열린집합에서는 \\(x\\)를 가역화한다.",
      "\\(\\mathbb C[x,y]/(x)\\)",
      "\\(\\mathbb C(x,y)\\)",
      "\\(\\mathbb C[x,x^{-1},y]\\)",
      "\\(\\mathbb C[y]\\)"
    ],
    "en": [
      "What is the coordinate ring of \\(D(x)\\subset\\mathbb A^2\\)?",
      "On the principal open set, invert \\(x\\).",
      "\\(\\mathbb C[x,y]/(x)\\)",
      "\\(\\mathbb C(x,y)\\)",
      "\\(\\mathbb C[x,x^{-1},y]\\)",
      "\\(\\mathbb C[y]\\)"
    ]
  },
  "ag09.harris.ch02.q03": {
    "source": [
      "사상 \\(t\\mapsto(t,t^2)\\)의 상은?",
      "첫 좌표가 매개변수이므로 정확히 포물선 전체이다.",
      "\\(V(y-x^2)\\)",
      "\\(V(x-y^2)\\)",
      "\\(V(xy)\\)",
      "\\(\\mathbb A^2\\)"
    ],
    "en": [
      "What is the image of \\(t\\mapsto(t,t^2)\\)?",
      "The first coordinate recovers the parameter, so the image is the entire parabola.",
      "\\(V(y-x^2)\\)",
      "\\(V(x-y^2)\\)",
      "\\(V(xy)\\)",
      "\\(\\mathbb A^2\\)"
    ]
  },
  "ag09.harris.ch02.q04": {
    "source": [
      "아핀 곡선 \\(y=x^3\\)에서 \\(x\\ne1\\)일 때 정의한 함수 \\((y-1)/(x-1)\\)는 곡선 전체로 정칙 연장된다. \\((1,1)\\)에서 연장된 함수의 값을 구하라. 답은 정수로 입력하라.",
      "곡선 위에서 \\(x\\ne1\\)이면 주어진 몫은 \\(x^2+x+1\\)과 같다. 이 다항식이 정칙 연장을 주며 \\(x=1\\)에서 값은 \\(3\\)이다."
    ],
    "en": [
      "On the affine curve \\(y=x^3\\), the function \\((y-1)/(x-1)\\) away from \\(x=1\\) extends regularly to the whole curve. Find its value at \\((1,1)\\). Enter an integer.",
      "On the curve, the quotient equals \\(x^2+x+1\\) wherever \\(x\\ne1\\). This polynomial extends the quotient and takes the value \\(3\\) at \\(x=1\\)."
    ]
  },
  "ag09.harris.ch02.q05": {
    "source": [
      "복소수 위에서 사상 \\(t\\mapsto t^4\\)의 값 16 위에 있는 서로 다른 점의 수는? 답은 정수로 입력하라.",
      "다항식 \\(t^4-16\\)은 도함수와 공통근이 없어 네 근이 모두 다르다."
    ],
    "en": [
      "Over the complex numbers, how many distinct points lie over 16 under \\(t\\mapsto t^4\\)? Enter an integer.",
      "The polynomial \\(t^4-16\\) has no common root with its derivative, so all four roots are distinct."
    ]
  },
  "ag09.harris.ch02.q06": {
    "source": [
      "첨점 곡선 \\(C=V(y^2-x^3)\\)에 대한 \\(t\\mapsto(t^2,t^3)\\)의 성질은?",
      "원점 밖에서 역은 \\(y/x\\)이고 원점의 원상은 하나이다. 그러나 \\(t\\notin\\mathbb C[t^2,t^3]\\)이므로 역은 정칙이 아니다.",
      "단사이나 전사가 아니다",
      "전사이나 단사가 아니다",
      "동형이다",
      "전단사 정칙사상이지만 동형은 아니다"
    ],
    "en": [
      "Which property holds for \\(t\\mapsto(t^2,t^3)\\) onto the cusp \\(C=V(y^2-x^3)\\) over the complex numbers?",
      "Off the origin the inverse is \\(y/x\\), and the origin has one preimage. But \\(t\\notin\\mathbb C[t^2,t^3]\\), so the inverse is not regular.",
      "Injective but not surjective",
      "Surjective but not injective",
      "An isomorphism",
      "A bijective regular map but not an isomorphism"
    ]
  },
  "ag09.harris.ch02.q07": {
    "source": [
      "복소 아핀 사상 \\(F(x,y)=(x,xy)\\)의 상과 닫힘은?",
      "첫 좌표가 0이 아니면 임의의 둘째 좌표가 가능하다. 첫 좌표가 0이면 원점만 가능하다. 주 열린집합이 조밀하다.",
      "상은 전체 평면이다",
      "상은 \\(D(x)\\cup\\{(0,0)\\}\\), 닫힘은 전체 평면이다",
      "상은 두 좌표축이다",
      "상은 닫힌 진부분집합이다"
    ],
    "en": [
      "What are the image and closure of the complex affine map \\(F(x,y)=(x,xy)\\)?",
      "When the first coordinate is nonzero, any second coordinate is possible. Otherwise only the origin occurs. The principal open set is dense.",
      "The image is the entire plane",
      "The image is \\(D(x)\\cup\\{(0,0)\\}\\), with closure the entire plane",
      "The image is the two coordinate axes",
      "The image is a proper closed subset"
    ]
  },
  "ag09.harris.ch02.q08": {
    "source": [
      "\\(H=V(xy-1)\\subset\\mathbb A^2_{\\mathbb C}\\)라 하자. 정칙사상 \\(f:H\\to\\mathbb C^*\\)가 \\(f(1,1)=2\\)를 만족하고, \\(x\\)의 유리함수로 본 \\(f(x,1/x)\\)가 무한대에서 \\(3\\)차 극점을 갖는다. \\(f(-1,-1)\\)을 구하라. 답은 정수로 입력하라.",
      "좌표환은 \\(\\mathbb C[x,x^{-1}]\\)이고 그 가역원은 \\(cx^m\\) 꼴이다. 실제로 로랑 다항식 두 개를 곱하면 각각의 최소 지수끼리, 최대 지수끼리 더해지므로 가역인 로랑 다항식에는 지수가 하나뿐이다. 극점 차수로부터 \\(m=3\\), \\(f(1,1)=2\\)로부터 \\(c=2\\)이므로 \\(f(-1,-1)=-2\\)이다."
    ],
    "en": [
      "Let \\(H=V(xy-1)\\subset\\mathbb A^2_{\\mathbb C}\\). Suppose \\(f:H\\to\\mathbb C^*\\) is regular, \\(f(1,1)=2\\), and \\(f(x,1/x)\\), as a rational function of \\(x\\), has a pole of order \\(3\\) at infinity. Find \\(f(-1,-1)\\). Enter an integer.",
      "The coordinate ring is \\(\\mathbb C[x,x^{-1}]\\), and its units are \\(cx^m\\): in a product of Laurent polynomials the lowest exponents add, as do the highest, so an invertible Laurent polynomial must have only one exponent. The pole order gives \\(m=3\\), and \\(f(1,1)=2\\) gives \\(c=2\\). Thus \\(f(-1,-1)=-2\\)."
    ]
  },
  "ag09.harris.ch02.q09": {
    "source": [
      "기약성을 가정하지 않은 복소 아핀 대수집합 사이의 전사 정칙사상 \\(f:X\\to Y\\)에서 \\(X\\)가 기약이면 \\(Y\\)도 기약이며, 역도 항상 성립한다.",
      "연속 전사상은 기약성을 보존하지만 역은 거짓이다. 두 좌표축의 합집합에서 첫 좌표로의 사영은 기약인 아핀 직선 위로 전사이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a surjective regular map \\(f:X\\to Y\\) of complex affine algebraic sets (not assumed irreducible), irreducibility of \\(X\\) implies irreducibility of \\(Y\\), and the converse always holds.",
      "A continuous surjection preserves irreducibility, but the converse fails: projection from the union of the two coordinate axes onto the first coordinate surjects onto the irreducible affine line.",
      "True",
      "False"
    ]
  },
  "ag09.harris.ch03.q01": {
    "source": [
      "사영공간 \\(\\mathbb P^2\\)에서 \\([1:2:3]\\)과 같은 점은?",
      "모든 좌표에 같은 영이 아닌 스칼라를 곱한다.",
      "\\([1:2:6]\\)",
      "\\([2:2:3]\\)",
      "\\([2:4:6]\\)",
      "\\([0:2:3]\\)"
    ],
    "en": [
      "Which point of \\(\\mathbb P^2\\) equals \\([1:2:3]\\)?",
      "Multiply every coordinate by the same nonzero scalar.",
      "\\([1:2:6]\\)",
      "\\([2:2:3]\\)",
      "\\([2:4:6]\\)",
      "\\([0:2:3]\\)"
    ]
  },
  "ag09.harris.ch03.q02": {
    "source": [
      "\\(V(XZ-Y^2)\\subset\\mathbb P^2\\)의 아핀 원뿔은?",
      "동일한 동차방정식을 아핀 공간에서 사용하며 꼭짓점도 포함한다.",
      "\\(V(xz-y^2)\\subset\\mathbb A^3\\)",
      "\\(V(xz-y^2-1)\\)",
      "\\(V(x-y)\\)",
      "\\(\\mathbb A^3\\)"
    ],
    "en": [
      "What is the affine cone over \\(V(XZ-Y^2)\\subset\\mathbb P^2\\)?",
      "Use the same homogeneous equation in affine space, including the vertex.",
      "\\(V(xz-y^2)\\subset\\mathbb A^3\\)",
      "\\(V(xz-y^2-1)\\)",
      "\\(V(x-y)\\)",
      "\\(\\mathbb A^3\\)"
    ]
  },
  "ag09.harris.ch03.q03": {
    "source": [
      "\\(\\mathbb P^1\\times\\mathbb P^1\\)의 Segre 상을 좌표 \\([a:b:c:d]=[su:sv:tu:tv]\\)로 나타낼 때 방정식은?",
      "행렬의 랭크가 \\(1\\)이므로 행렬식이 0이다. 역으로 랭크 \\(1\\)인 행렬은 두 벡터의 외적으로 분해된다.",
      "\\(ab-cd=0\\)",
      "\\(ad-bc=0\\)",
      "\\(ac-bd=0\\)",
      "\\(a+d=0\\)"
    ],
    "en": [
      "What equation defines the Segre image of \\(\\mathbb P^1\\times\\mathbb P^1\\) in coordinates \\([a:b:c:d]=[su:sv:tu:tv]\\)?",
      "The matrix has rank one, hence determinant zero. Conversely every nonzero rank-one matrix factors as an outer product.",
      "\\(ab-cd=0\\)",
      "\\(ad-bc=0\\)",
      "\\(ac-bd=0\\)",
      "\\(a+d=0\\)"
    ]
  },
  "ag09.harris.ch03.q04": {
    "source": [
      "\\(\\mathbb P^2\\times\\mathbb P^3\\)의 차원을 구하라. 답은 정수로 입력하라.",
      "곱의 차원은 \\(2+3=5\\)이다."
    ],
    "en": [
      "Find the dimension of \\(\\mathbb P^2\\times\\mathbb P^3\\). Enter an integer.",
      "Dimensions add under products: \\(2+3=5\\)."
    ]
  },
  "ag09.harris.ch03.q05": {
    "source": [
      "\\(\\mathbb P^2\\times\\mathbb P^2\\)의 표준 Segre 매장의 대상 사영공간 차원은? 답은 정수로 입력하라.",
      "좌표곱은 9개이므로 대상은 \\(\\mathbb P^8\\)이다."
    ],
    "en": [
      "What is the dimension of the target projective space of the standard Segre embedding of \\(\\mathbb P^2\\times\\mathbb P^2\\)? Enter an integer.",
      "There are nine coordinate products, so the target is \\(\\mathbb P^8\\)."
    ]
  },
  "ag09.harris.ch03.q06": {
    "source": [
      "복소 사영평면에서 \\(p=[0:0:1]\\) 중심의 사영 \\([X:Y:Z]\\mapsto[X:Y]\\)에 대해 옳은 것은?",
      "정의역에서 각 섬유는 중심을 뺀 직선이다. 서로 다른 두 직선을 따라 중심에 접근하면 서로 다른 극한을 얻어 연장할 수 없다.",
      "전체 평면에서 정칙이다",
      "중심을 제거하면 단사이다",
      "중심을 제거하면 전사이고 중심으로 정칙 연장되지 않는다",
      "상은 한 점이다"
    ],
    "en": [
      "Which statement holds for projection \\([X:Y:Z]\\mapsto[X:Y]\\) from \\(p=[0:0:1]\\) in the complex projective plane?",
      "Each fiber is a line minus the center. Approaching the center along two different lines gives different limits, ruling out an extension.",
      "Regular on the entire plane",
      "Injective after removing the center",
      "Surjective after removing the center and not regularly extendable there",
      "Its image is one point"
    ]
  },
  "ag09.harris.ch03.q07": {
    "source": [
      "복소 사영평면의 원뿔곡선 \\(XZ=Y^2\\)을 중심 \\([0:1:0]\\)에서 \\([X:Z]\\)로 사영한다. 옳은 것은?",
      "중심은 곡선 밖에 있다. 매개화 \\([s^2:st:t^2]\\)에서 사영은 \\([s^2:t^2]\\)이므로 일반 섬유는 두 점이고 두 좌표점 위에서는 한 점이다.",
      "정의되지 않는 곡선 위 점이 있다",
      "모든 섬유가 한 점이다",
      "모든 섬유가 두 점이다",
      "일반 섬유는 두 점이고 정확히 두 대상점의 섬유는 한 점이다"
    ],
    "en": [
      "Project the complex conic \\(XZ=Y^2\\) from \\([0:1:0]\\) via \\([X:Z]\\). Which statement is correct?",
      "The center lies off the conic. Under \\([s^2:st:t^2]\\), projection becomes \\([s^2:t^2]\\), giving two points generically and one over each coordinate point.",
      "Undefined at a point of the conic",
      "Every fiber has one point",
      "Every fiber has two points",
      "Generic fibers have two points and exactly two target points have singleton fibers"
    ]
  },
  "ag09.harris.ch03.q08": {
    "source": [
      "좌표가 \\([a:b:c:d]\\)인 복소 사영공간 \\(\\mathbb P^3\\)에서 Segre 곡면 \\(\\mathbb P^1\\times\\mathbb P^1\\)에 포함되고 \\([1:0:0:0]\\)을 지나는 서로 다른 사영직선의 개수를 구하라. 답은 정수로 입력하라.",
      "직선을 생성하는 두 번째 벡터에서 첫 좌표에 해당하는 만큼 첫 번째 벡터를 빼면 두 번째 점을 \\([0:b:c:d]\\)로 쓸 수 있다. 직선의 좌표를 \\([\\lambda:\\mu]\\)라 하면 행렬식은 \\(\\lambda\\mu d-\\mu^2bc\\)이다. 항등적으로 영이려면 \\(d=0\\), \\(bc=0\\)이어야 한다. \\((b,c)\\ne(0,0)\\)이므로 둘 중 하나만 영이 아닌 두 가지 경우가 각각 한 직선을 준다."
    ],
    "en": [
      "How many distinct projective lines contained in the complex Segre surface \\(\\mathbb P^1\\times\\mathbb P^1\\subset\\mathbb P^3\\) pass through the point \\([1:0:0:0]\\), in coordinates \\([a:b:c:d]\\)? Enter an integer.",
      "For a line through this point, write another point as \\([0:b:c:d]\\) after subtracting its first coordinate times the given point. On this line the determinant becomes \\(\\lambda\\mu d-\\mu^2bc\\), where \\([\\lambda:\\mu]\\) are line coordinates. Identical vanishing forces \\(d=0\\) and \\(bc=0\\). Since \\((b,c)\\ne(0,0)\\), either \\(b\\) or \\(c\\) alone is nonzero, giving exactly two lines."
    ]
  },
  "ag09.harris.ch03.q09": {
    "source": [
      "사영 중심과 만나지 않는 닫힌 복소 사영 부분다양체 중에서, 선형 사영에 의한 상이 자리스키 닫힌집합이 아닌 예가 존재한다.",
      "중심과 만나지 않으면 제한은 정칙사상이다. 사영다양체는 완비이므로 그 상은 닫혀 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "There exists a closed complex projective subvariety whose image under a linear projection is not Zariski closed, even though the projection center does not meet the subvariety.",
      "With disjoint center the restriction is a morphism. A projective variety is complete, so its image is closed.",
      "True",
      "False"
    ]
  }
});
