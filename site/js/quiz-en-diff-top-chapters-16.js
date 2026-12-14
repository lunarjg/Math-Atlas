// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt16.milnor.ch02.q01": {
    "source": [
      "\\(f(x)=x^2\\)인 실수 사상의 정칙값은?",
      "\\(-1\\)의 역상은 공집합이므로 정칙값이다. 0은 임계값이다.",
      "0",
      "모든 실수가 임계값이다",
      "-1",
      "정칙값은 없다"
    ],
    "en": [
      "Which is a regular value of the real map \\(f(x)=x^2\\)?",
      "The preimage of \\(-1\\) is empty, so it is regular. Zero is critical.",
      "0",
      "Every real number is critical",
      "-1",
      "There are no regular values"
    ]
  },
  "dt16.milnor.ch02.q02": {
    "source": [
      "\\(f:\\mathbb R^3\\to\\mathbb R^2\\)의 비어 있지 않은 정칙 섬유의 차원은?",
      "정칙값 정리에 의해 \\(3-2=1\\)이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the dimension of a nonempty regular fiber of \\(f:\\mathbb R^3\\to\\mathbb R^2\\)?",
      "By the regular value theorem it is \\(3-2=1\\).",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "dt16.milnor.ch02.q03": {
    "source": [
      "단위원에서 높이 함수 \\(h(x,y)=y\\)의 임계값 집합은?",
      "수평 접선을 갖는 위아래 두 점에서만 미분이 0이다.",
      "\\(\\{0\\}\\)",
      "\\([-1,1]\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{-1,1\\}\\)"
    ],
    "en": [
      "What is the critical value set of the height function \\(h(x,y)=y\\) on the unit circle?",
      "The differential vanishes only at the top and bottom points, where the tangent is horizontal.",
      "\\(\\{0\\}\\)",
      "\\([-1,1]\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{-1,1\\}\\)"
    ]
  },
  "dt16.milnor.ch02.q04": {
    "source": [
      "\\(f(x,y)=(x^2+y^2,x-y)\\)에서 값 \\((5,1)\\)의 역상 점 개수는? 답은 정수로 입력하라.",
      "\\(x=y+1\\)을 대입하면 \\(y^2+y-2=0\\)이므로 두 점이다."
    ],
    "en": [
      "How many points lie in the fiber of \\((5,1)\\) under \\(f(x,y)=(x^2+y^2,x-y)\\)? Enter an integer.",
      "Substituting \\(x=y+1\\) gives \\(y^2+y-2=0\\), hence two points."
    ]
  },
  "dt16.milnor.ch02.q05": {
    "source": [
      "매끄러운 함수 \\(f,g:\\mathbb R\\to\\mathbb R\\)에 대해 \\(b\\)가 \\(g\\circ f\\)의 정칙값이고 \\((g\\circ f)^{-1}(b)\\)가 비어 있지 않으면, \\(b\\)는 \\(g\\)의 정칙값이다.",
      "\\(f(x)=e^x\\), \\(g(y)=y^2(y-1)\\), \\(b=0\\)으로 둔다. \\(g\\)의 두 영점은 \\(0,1\\)인데 \\(f\\)의 상에는 \\(1\\)만 들어 있다. 합성의 유일한 영점 \\(x=0\\)에서는 도함수가 \\(g^\\prime(1)f^\\prime(0)=1\\)이지만 \\(g^\\prime(0)=0\\)이므로 \\(0\\)은 \\(g\\)의 임계값이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(f,g:\\mathbb R\\to\\mathbb R\\) be smooth. If \\(b\\) is a regular value of \\(g\\circ f\\) and \\((g\\circ f)^{-1}(b)\\) is nonempty, then \\(b\\) is a regular value of \\(g\\).",
      "Take \\(f(x)=e^x\\), \\(g(y)=y^2(y-1)\\), and \\(b=0\\). Of the two zeros \\(0,1\\) of \\(g\\), only \\(1\\) is in the image of \\(f\\). At the composite’s only zero \\(x=0\\) the derivative is \\(g^\\prime(1)f^\\prime(0)=1\\), but \\(g^\\prime(0)=0\\), so \\(0\\) is a critical value of \\(g\\).",
      "True",
      "False"
    ]
  },
  "dt16.milnor.ch02.q06": {
    "source": [
      "\\(f(x,y)=(x,xy)\\)의 임계값 집합과 상의 관계로 옳은 것은?",
      "행렬식은 \\(x\\)이다. 임계점은 모두 원점으로 가고 첫 좌표가 0이 아닌 값은 모두 실현된다.",
      "임계값은 원점뿐이며 나머지 세로축은 상 밖이다",
      "세로축 전체가 임계값이다",
      "모든 값이 상에 속한다",
      "원점은 정칙값이다"
    ],
    "en": [
      "Which statement correctly describes the critical values and image of \\(f(x,y)=(x,xy)\\)?",
      "The determinant is \\(x\\). All critical points map to the origin, and every value with nonzero first coordinate is attained.",
      "The origin is the only critical value; the rest of the vertical axis is outside the image",
      "Every point of the vertical axis is a critical value",
      "Every value belongs to the image",
      "The origin is a regular value"
    ]
  },
  "dt16.milnor.ch02.q07": {
    "source": [
      "\\(f:M\\to\\mathbb R\\)가 비어 있지 않은 콤팩트 경계 없는 다양체 위의 매끄러운 함수이다. 반드시 옳은 것은?",
      "최댓값은 내부 극대점에서 달성되므로 임계값이다. 상 밖의 값은 정칙값이며, 상수 함수도 허용된다.",
      "모든 정칙값의 역상은 비어 있지 않다",
      "임계값은 정확히 두 개다",
      "최댓값은 임계값이다",
      "상은 항상 내부가 비어 있지 않다"
    ],
    "en": [
      "Let \\(f:M\\to\\mathbb R\\) be smooth on a nonempty compact manifold without boundary. What must hold?",
      "The maximum is attained at an interior maximum point and is critical. Values outside the image are regular, and constant functions are allowed.",
      "Every regular value has a nonempty fiber",
      "There are exactly two critical values",
      "The maximum is a critical value",
      "The image always has nonempty interior"
    ]
  },
  "dt16.milnor.ch02.q08": {
    "source": [
      "\\(F(x,y)=(x/(1+x^2),y)\\)라 하자. \\((1/3,2)\\)가 정칙값임을 확인하고, 그 모든 역상점에서 \\(\\det DF\\)의 부호를 더한 값을 구하라. 답은 정수로 입력하라.",
      "역상점에서 \\(y=2\\)이고 \\(x^2-3x+1=0\\)이다. \\(x\\)의 두 해는 \\((3-\\sqrt5)/2\\in(0,1)\\)과 \\((3+\\sqrt5)/2>1\\)이다. 행렬식 \\((1-x^2)/(1+x^2)^2\\)은 두 점 모두에서 영이 아니고 부호가 서로 반대이므로 합은 \\(0\\)이다."
    ],
    "en": [
      "Let \\(F(x,y)=(x/(1+x^2),y)\\). Verify that \\((1/3,2)\\) is a regular value and sum the signs of \\(\\det DF\\) over all its preimages. Enter an integer.",
      "At a preimage, \\(y=2\\) and \\(x^2-3x+1=0\\). The two roots are \\((3-\\sqrt5)/2\\in(0,1)\\) and \\((3+\\sqrt5)/2>1\\). The determinant \\((1-x^2)/(1+x^2)^2\\) is nonzero with opposite signs at the two points, so the sum is \\(0\\)."
    ]
  },
  "dt16.milnor.ch02.q09": {
    "source": [
      "\\(f(x,y)=x^4-2x^2+y^2\\)의 정칙 섬유 \\(f^{-1}(-1/2)\\)의 연결 성분 수는? 답은 정수로 입력하라.",
      "임계값은 -1과 0이다. 섬유는 \\(y^2=1/2-(x^2-1)^2\\)이며 허용되는 x 구간은 양쪽에 하나씩 있다. 각 구간에서 두 그래프가 양 끝에서 만나 하나의 원을 이룬다."
    ],
    "en": [
      "How many connected components does the regular fiber \\(f^{-1}(-1/2)\\) of \\(f(x,y)=x^4-2x^2+y^2\\) have? Enter an integer.",
      "The critical values are -1 and 0. The fiber satisfies \\(y^2=1/2-(x^2-1)^2\\), with one allowed x-interval on each side of zero. On each interval the two graphs join at both endpoints to form one circle."
    ]
  },
  "dt16.milnor.ch03.q01": {
    "source": [
      "Sard 정리의 결론은 무엇인가?",
      "매끄러운 사상의 임계값 집합은 표적에서 영측도이다.",
      "임계점 집합은 항상 영측도이다",
      "임계값 집합은 영측도이다",
      "임계값은 유한하다",
      "모든 값은 정칙값이다"
    ],
    "en": [
      "What is the conclusion of Sard’s theorem?",
      "The critical values of a smooth map have measure zero in the target.",
      "Critical points always have measure zero",
      "Critical values have measure zero",
      "There are finitely many critical values",
      "Every value is regular"
    ]
  },
  "dt16.milnor.ch03.q02": {
    "source": [
      "\\(C^1\\) 사상 \\(\\mathbb R\\to\\mathbb R^2\\)의 콤팩트 구간 상이 영면적인 이유는?",
      "도함수가 유계이므로 길이 \\(1/N\\) 규모의 구간 N개의 상을 반지름 \\(O(1/N)\\)인 원판으로 덮는다. 총 면적은 \\(O(1/N)\\)이다.",
      "상이 반드시 직선이다",
      "도함수가 항상 0이다",
      "상이 유한 집합이다",
      "작은 구간의 상 지름을 선형으로 제어할 수 있다"
    ],
    "en": [
      "Why does the image of a compact interval under a \\(C^1\\) map \\(\\mathbb R\\to\\mathbb R^2\\) have zero area?",
      "The derivative is bounded, so N intervals of scale \\(1/N\\) map into disks of radius \\(O(1/N)\\). Their total area is \\(O(1/N)\\).",
      "The image is necessarily a line",
      "The derivative always vanishes",
      "The image is finite",
      "Image diameters of small intervals admit a linear bound"
    ]
  },
  "dt16.milnor.ch03.q03": {
    "source": [
      "유클리드 좌표에서 증명한 Sard 정리를 제2가산 다양체로 확장할 때 핵심은?",
      "가산 좌표 덮개를 사용하고 매끄러운 좌표변환이 국소 Lipschitz이므로 영측도를 보존함을 이용한다.",
      "가산 좌표 덮개와 영측도의 좌표 불변성",
      "모든 다양체의 콤팩트성",
      "전역 좌표 하나의 존재",
      "임계점의 고립성"
    ],
    "en": [
      "What is essential when extending Sard’s theorem from Euclidean charts to second-countable manifolds?",
      "Use countably many charts and the fact that smooth coordinate changes are locally Lipschitz and preserve null sets.",
      "Countable chart covers and coordinate invariance of null sets",
      "Compactness of every manifold",
      "Existence of one global chart",
      "Isolation of critical points"
    ]
  },
  "dt16.milnor.ch03.q04": {
    "source": [
      "매끄러운 사상 \\(F:\\mathbb R^2\\to\\mathbb R^2\\)를 \\(F(x,y)=(\\sin x,2\\sin x)\\)로 정의한다. 이 사상의 임계값 집합을 \\(v\\)-축으로 직교사영한 집합의 \\(1\\)차원 Lebesgue 측도를 구하라. 답은 정수로 입력하라.",
      "\\(DF\\)의 두 번째 열은 영이므로 모든 점이 임계점이다. 임계값들의 세로좌표 전체는 \\(2\\sin x\\)의 상인 \\([-2,2]\\)이다. 원래 임계값 집합의 평면 측도는 영이지만, 사영의 길이는 \\(4\\)이다."
    ],
    "en": [
      "Define \\(F:\\mathbb R^2\\to\\mathbb R^2\\) by \\(F(x,y)=(\\sin x,2\\sin x)\\). Find the one-dimensional Lebesgue measure of the orthogonal projection of its critical-value set onto the \\(v\\)-axis. Enter an integer.",
      "The second column of \\(DF\\) is zero, so every point is critical. The vertical coordinates of the critical values make up the image \\([-2,2]\\) of \\(2\\sin x\\). The original critical-value set has planar measure zero, but its projection has length \\(4\\)."
    ]
  },
  "dt16.milnor.ch03.q05": {
    "source": [
      "영측도 집합의 임의의 합집합은 영측도이다.",
      "실수 전체는 영측도인 한 점 집합들의 비가산 합집합이지만 영측도가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "An arbitrary union of measure-zero sets has measure zero.",
      "The real line is an uncountable union of null singletons but is not null.",
      "True",
      "False"
    ]
  },
  "dt16.milnor.ch03.q06": {
    "source": [
      "매끄러운 사상 \\(f:\\mathbb R^3\\to\\mathbb R^2\\)의 랭크 \\(1\\) 임계점에서 첫 성분의 한 편미분이 영이 아니다. 그 점 근방의 국소 좌표로 \\(f(u,v,w)=(u,g(u,v,w))\\)를 얻었다. 어떤 논증이 이 근방에서 나오는 임계값의 영측도를 보이는가?",
      "임계 조건은 \\(g_v=g_w=0\\)이다. 고정된 u에서 낮은 정의역 차원의 Sard 정리를 적용하고, 콤팩트 부분집합의 임계값 상에 Fubini를 적용한 뒤 가산 소진한다.",
      "각 u에서 g가 상수임을 보인다",
      "고정 u의 임계값에 Sard를 적용하고 가측성을 확보하여 Fubini를 쓴다",
      "모든 임계점이 고립됨을 보인다",
      "전체 사상의 역함수 정리를 적용한다"
    ],
    "en": [
      "Near a rank-one critical point of a smooth map \\(f:\\mathbb R^3\\to\\mathbb R^2\\), a partial derivative of the first component is nonzero. Local coordinates give \\(f(u,v,w)=(u,g(u,v,w))\\). Which argument proves nullity of the critical values arising from this neighborhood?",
      "Criticality means \\(g_v=g_w=0\\). Apply Sard in lower domain dimension on each fixed-u slice, then Fubini to critical images of compact subsets and use a countable exhaustion.",
      "Show g is constant for each u",
      "Apply Sard to critical values on fixed-u slices, ensure measurability, and use Fubini",
      "Show all critical points are isolated",
      "Apply the inverse function theorem to the entire map"
    ]
  },
  "dt16.milnor.ch03.q07": {
    "source": [
      "\\(C_j\\)를 매끄러운 실수값 함수의 1차부터 j차까지 모든 편미분이 0인 점의 집합이라 하자. \\(p\\in C_j\\setminus C_{j+1}\\), \\(j\\ge1\\)일 때 차원 귀납에 적합한 국소 구성은?",
      "어떤 j차 편미분 h는 p에서 0이고 미분이 0이 아니다. 따라서 h의 영집합은 국소 초곡면이며 C_j를 포함한다. 제한 함수의 미분도 C_j에서 0이다.",
      "원래 함수의 정칙 수준집합을 사용한다",
      "C_j가 열린 집합임을 사용한다",
      "j차 편미분의 정칙 영집합에 제한한다",
      "j+1차 편미분이 모두 0임을 사용한다"
    ],
    "en": [
      "Let \\(C_j\\) be the set where all partial derivatives of orders 1 through j of a smooth real-valued function vanish. For \\(p\\in C_j\\setminus C_{j+1}\\), \\(j\\ge1\\), which local construction supports induction on dimension?",
      "Some order-j partial derivative h vanishes at p but has nonzero differential there. Its zero set is a local hypersurface containing C_j, and the restricted function has zero differential on C_j.",
      "Use a regular level set of the original function",
      "Use that C_j is open",
      "Restrict to the regular zero set of an order-j partial derivative",
      "Use that all order-(j+1) derivatives vanish"
    ]
  },
  "dt16.milnor.ch03.q08": {
    "source": [
      "\\(f:\\mathbb R^7\\to\\mathbb R^2\\)가 매끄럽다. 1차부터 k차까지 모든 편미분이 사라지는 점들의 상을 Taylor 추정 \\(O(h^{k+1})\\)과 격자 덮개로 영측도임을 보이려 한다. 총 면적 상계가 h의 양의 거듭제곱이 되게 하는 최소 양의 정수 k는?",
      "콤팩트 상자에서 격자 수는 \\(O(h^{-7})\\), 각 상의 면적 상계는 \\(O(h^{2(k+1)})\\)이다. \\(2(k+1)-7>0\\)의 최소 양의 정수 해는 3이다."
    ],
    "en": [
      "Let \\(f:\\mathbb R^7\\to\\mathbb R^2\\) be smooth. To prove nullity of the image of points where all derivatives of orders 1 through k vanish, use a Taylor bound \\(O(h^{k+1})\\) and a grid cover. What is the smallest positive integer k giving a strictly positive power of h in the total area bound?",
      "On a compact box there are \\(O(h^{-7})\\) grid cubes, each contributing area \\(O(h^{2(k+1)})\\). The smallest positive integer satisfying \\(2(k+1)-7>0\\) is 3."
    ]
  },
  "dt16.milnor.ch03.q09": {
    "source": [
      "\\(f(x,y,z)=(x,y^3-3y+z^2)\\)의 임계값 집합과 직선 \\(u=2\\)의 교점에서 두 번째 좌표들의 곱은? 답은 정수로 입력하라.",
      "계수 저하는 \\(3y^2-3=2z=0\\)일 때뿐이다. 따라서 \\(y=\\pm1,z=0\\)이고 임계값의 두 번째 좌표는 -2와 2이다. 곱은 -4이다."
    ],
    "en": [
      "For \\(f(x,y,z)=(x,y^3-3y+z^2)\\), what is the product of the second coordinates of the intersections of its critical value set with the line \\(u=2\\)? Enter an integer.",
      "Rank drops exactly when \\(3y^2-3=2z=0\\). Thus \\(y=\\pm1,z=0\\), giving second coordinates -2 and 2. Their product is -4."
    ]
  }
});
