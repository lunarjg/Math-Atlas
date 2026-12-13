// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt01.lee.ch04.q01": {
    "source": [
      "\\(F(x,y)=(x,y,x+y)\\)의 성질은?",
      "그래프 사상이며 처음 두 좌표로의 사영이 역함수이다.",
      "몰입이 아니다",
      "전사 침몰이다",
      "매장이다",
      "단사가 아니다"
    ],
    "en": [
      "Which property holds for \\(F(x,y)=(x,y,x+y)\\)?",
      "It is a graph map, with inverse given by projection onto the first two coordinates.",
      "Not an immersion",
      "Surjective submersion",
      "Embedding",
      "Not injective"
    ]
  },
  "dt01.lee.ch04.q02": {
    "source": [
      "\\(F(x,y,z)=(xy,z^2)\\)의 \\((1,0,2)\\)에서 미분의 계수는? 답은 정수로 입력하라.",
      "두 행은 \\((0,1,0),(0,0,4)\\)로 독립이다."
    ],
    "en": [
      "What is the rank of the differential of \\(F(x,y,z)=(xy,z^2)\\) at \\((1,0,2)\\)? Enter an integer.",
      "The rows \\((0,1,0),(0,0,4)\\) are independent."
    ]
  },
  "dt01.lee.ch04.q03": {
    "source": [
      "\\(F(x,y)=(x^2+y^2,x)\\)가 침몰인 점의 집합은?",
      "야코비 행렬식은 \\(-2y\\)이다.",
      "\\(x\\ne0\\)",
      "\\(y\\ne0\\)",
      "전체 평면",
      "공집합"
    ],
    "en": [
      "Where is \\(F(x,y)=(x^2+y^2,x)\\) a submersion?",
      "The Jacobian determinant is \\(-2y\\).",
      "\\(x\\ne0\\)",
      "\\(y\\ne0\\)",
      "Entire plane",
      "Empty set"
    ]
  },
  "dt01.lee.ch04.q04": {
    "source": [
      "\\(F:\\mathbb R^5\\to\\mathbb R^2\\), \\(F(x)=(x_1+x_3,x_2-x_5)\\)의 영섬유 차원은? 답은 정수로 입력하라.",
      "독립인 선형 제약 두 개이므로 차원은 \\(5-2=3\\)이다."
    ],
    "en": [
      "What is the dimension of the zero fiber of \\(F:\\mathbb R^5\\to\\mathbb R^2\\), \\(F(x)=(x_1+x_3,x_2-x_5)\\)? Enter an integer.",
      "Two independent linear constraints give dimension \\(5-2=3\\)."
    ]
  },
  "dt01.lee.ch04.q05": {
    "source": [
      "\\(t\\mapsto(t^2,t^3)\\)에 대한 옳은 설명은?",
      "단사이지만 원점에서 미분이 영이다.",
      "단사이지만 몰입이 아니다",
      "몰입이지만 단사가 아니다",
      "매장이다",
      "침몰이다"
    ],
    "en": [
      "Which statement about \\(t\\mapsto(t^2,t^3)\\) is correct?",
      "It is injective but its derivative vanishes at zero.",
      "Injective but not an immersion",
      "Immersion but not injective",
      "Embedding",
      "Submersion"
    ]
  },
  "dt01.lee.ch04.q06": {
    "source": [
      "무리수 \\(a\\)에 대해 \\(f(t)=(e^{it},e^{iat})\\)를 토러스에 대한 사상으로 본다. 옳은 것은?",
      "무리수 조건으로 단사이고 미분은 영이 아니다. 무리수 회전의 재귀성으로 \\(t_n\\to\\infty\\)이면서 \\(f(t_n)\\to f(0)\\)인 수열이 있어 역함수가 연속이 아니다.",
      "매장이다",
      "침몰이다",
      "단사가 아니다",
      "단사 몰입이지만 매장이 아니다"
    ],
    "en": [
      "For irrational \\(a\\), consider \\(f(t)=(e^{it},e^{iat})\\) as a map into the torus. Which is correct?",
      "Irrationality gives injectivity and the derivative is nonzero. Recurrence of irrational rotation yields \\(t_n\\to\\infty\\) with \\(f(t_n)\\to f(0)\\), so the inverse is not continuous.",
      "Embedding",
      "Submersion",
      "Not injective",
      "Injective immersion but not an embedding"
    ]
  },
  "dt01.lee.ch04.q07": {
    "source": [
      "\\(M_3(\\mathbb R)\\)에서 \\(F(A)=A^TA\\)를 대칭행렬 공간으로 보내는 사상으로 본다. \\(F^{-1}(I)\\)의 차원은? 답은 정수로 입력하라.",
      "직교행렬에서 미분은 \\(H\\mapsto A^TH+H^TA\\)이며 대칭행렬 \\(S\\)에 대해 \\(H=AS/2\\)로 전사이다. 따라서 \\(9-6=3\\)이다."
    ],
    "en": [
      "Consider \\(F(A)=A^TA\\) from \\(M_3(\\mathbb R)\\) to the space of symmetric matrices. What is the dimension of \\(F^{-1}(I)\\)? Enter an integer.",
      "At an orthogonal matrix the differential is \\(H\\mapsto A^TH+H^TA\\), surjective by taking \\(H=AS/2\\) for symmetric \\(S\\). Thus the dimension is \\(9-6=3\\)."
    ]
  },
  "dt01.lee.ch04.q08": {
    "source": [
      "\\(f:\\mathbb R\\to\\mathbb R^2\\), \\(f(t)=(t/(1+t^2),t^2/(1+t^2))\\)에 대한 설명으로 옳은 것은?",
      "상에서 \\(t=x/(1-y)\\)이므로 역함수는 매끄럽고 \\(f\\)는 매장이다. 하지만 \\(|t|\\to\\infty\\)일 때 \\(f(t)\\to(0,1)\\)이므로 그 상의 폐포라는 콤팩트 집합의 역상은 콤팩트하지 않다.",
      "매장이지만 고유 사상은 아니다",
      "고유 매장이다",
      "단사는 맞지만 매장이 아니다",
      "정칙점이 하나도 없는 전사이다"
    ],
    "en": [
      "Which statement holds for \\(f:\\mathbb R\\to\\mathbb R^2\\), \\(f(t)=(t/(1+t^2),t^2/(1+t^2))\\)?",
      "On the image \\(t=x/(1-y)\\), so the smooth inverse gives an embedding. But the compact closure of the image has noncompact preimage \\(\\mathbb R\\): the image is bounded and limits to \\((0,1)\\) at both ends.",
      "An embedding but not proper",
      "A proper embedding",
      "Injective but not an embedding",
      "A surjection with no regular points"
    ]
  },
  "dt01.lee.ch04.q09": {
    "source": [
      "연결 열린집합 \\(U\\subset\\mathbb R^2\\)에서 매끄러운 사상 \\(F:U\\to\\mathbb R^2\\)의 미분 계수가 항상 1이면 상 전체는 반드시 매장된 1차원 부분다양체이다.",
      "반례는 \\(F(x,y)=(\\sin x,\\sin 2x)\\)이다. 두 도함수는 동시에 영이 아니지만 원점에서 서로 다른 접선으로 교차한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a smooth map \\(F:U\\to\\mathbb R^2\\) on a connected open set \\(U\\subset\\mathbb R^2\\) has constant rank 1, its entire image must be an embedded one-dimensional submanifold.",
      "A counterexample is \\(F(x,y)=(\\sin x,\\sin 2x)\\). The two derivatives never vanish simultaneously, but the image crosses itself at the origin with distinct tangents.",
      "True",
      "False"
    ]
  },
  "dt01.lee.ch06.q01": {
    "source": [
      "\\(f(x,y)=x^2-y^2\\)의 임계값 집합은?",
      "기울기가 영인 점은 원점뿐이며 그 함수값은 0이다.",
      "\\(\\mathbb R\\)",
      "\\([0,\\infty)\\)",
      "\\(\\{0\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "en": [
      "What is the set of critical values of \\(f(x,y)=x^2-y^2\\)?",
      "The gradient vanishes only at the origin, whose value is zero.",
      "\\(\\mathbb R\\)",
      "\\([0,\\infty)\\)",
      "\\(\\{0\\}\\)",
      "\\(\\varnothing\\)"
    ]
  },
  "dt01.lee.ch06.q02": {
    "source": [
      "\\(f(t)=t^4-2t^2\\)의 서로 다른 임계점은 몇 개인가? 답은 정수로 입력하라.",
      "\\(f\\prime(t)=4t(t^2-1)\\)의 근은 \\(-1,0,1\\)이다."
    ],
    "en": [
      "How many distinct critical points does \\(f(t)=t^4-2t^2\\) have? Enter an integer.",
      "The roots of \\(f\\prime(t)=4t(t^2-1)\\) are \\(-1,0,1\\)."
    ]
  },
  "dt01.lee.ch06.q03": {
    "source": [
      "\\(f(x)=e^x\\)에서 정칙값이 아닌 실수는?",
      "미분은 항상 양수이고 상 밖의 값도 공허하게 정칙값이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "그러한 실수는 없다"
    ],
    "en": [
      "Which real number is not a regular value of \\(f(x)=e^x\\)?",
      "The derivative is always positive, and values outside the image are regular vacuously.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "No such real number"
    ]
  },
  "dt01.lee.ch06.q04": {
    "source": [
      "\\(F(x,y,z,w)=(x^2+y^2,z^2+w^2)\\)의 정칙값 \\((1,4)\\)에 대한 섬유 차원은? 답은 정수로 입력하라.",
      "두 원의 곱이며 각 행의 지지 좌표가 다르고 영이 아니므로 차원은 \\(4-2=2\\)이다."
    ],
    "en": [
      "What is the fiber dimension of \\(F(x,y,z,w)=(x^2+y^2,z^2+w^2)\\) over the regular value \\((1,4)\\)? Enter an integer.",
      "It is a product of two circles; the two nonzero differential rows have disjoint supports, giving dimension \\(4-2=2\\)."
    ]
  },
  "dt01.lee.ch06.q05": {
    "source": [
      "매끄러운 사상 \\(F:\\mathbb R\\to\\mathbb R^2\\)에 대해 Sard 정리가 보장하는 것은?",
      "모든 점이 임계점이므로 상 전체가 평면에서 측도 영이다.",
      "상이 평면에서 측도 영이다",
      "임계점이 없다",
      "상이 닫혀 있다",
      "상이 가산이다"
    ],
    "en": [
      "What does Sard’s theorem guarantee for a smooth map \\(F:\\mathbb R\\to\\mathbb R^2\\)?",
      "Every point is critical, so the entire image has planar measure zero.",
      "Image has planar measure zero",
      "No critical points",
      "Image is closed",
      "Image is countable"
    ]
  },
  "dt01.lee.ch06.q06": {
    "source": [
      "\\(F(x,y)=(x,xy)\\)의 정칙값 집합은?",
      "행렬식은 \\(x\\)이고 임계직선 전체가 \\((0,0)\\)으로 간다. 나머지 값은 정칙이며 상 밖의 값도 포함한다.",
      "\\(\\{(u,v):u\\ne0\\}\\)",
      "\\(\\mathbb R^2\\setminus\\{(0,0)\\}\\)",
      "\\(\\{(0,0)\\}\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "en": [
      "What is the set of regular values of \\(F(x,y)=(x,xy)\\)?",
      "The determinant is \\(x\\), and the critical line maps entirely to \\((0,0)\\). All other values are regular, including those outside the image.",
      "\\(\\{(u,v):u\\ne0\\}\\)",
      "\\(\\mathbb R^2\\setminus\\{(0,0)\\}\\)",
      "\\(\\{(0,0)\\}\\)",
      "\\(\\mathbb R^2\\)"
    ]
  },
  "dt01.lee.ch06.q07": {
    "source": [
      "\\(F:S^2\\to\\mathbb R^2\\), \\(F(x,y,z)=(x^2,y^2)\\)라 하자. 정칙값 \\((1/4,1/9)\\) 위의 섬유는 연결 성분이 몇 개인가? 답은 정수로 입력하라.",
      "\\(x=\\pm1/2\\), \\(y=\\pm1/3\\), \\(z=\\pm\\sqrt{23}/6\\)의 부호를 독립적으로 선택한다. \\(z\\ne0\\)이어서 \\(x,y\\)를 국소 좌표로 쓸 수 있고 \\(x,y\\ne0\\)이어서 미분이 전사이므로, 이 여덟 점은 각각 성분 하나이다."
    ],
    "en": [
      "Let \\(F:S^2\\to\\mathbb R^2\\) be \\(F(x,y,z)=(x^2,y^2)\\). How many connected components are in the fiber over the regular value \\((1/4,1/9)\\)? Enter an integer.",
      "The signs in \\(x=\\pm1/2\\), \\(y=\\pm1/3\\), and \\(z=\\pm\\sqrt{23}/6\\) are independent. Because \\(z\\ne0\\), \\(x,y\\) are local coordinates and \\(x,y\\ne0\\) makes the differential surjective, so the eight points are distinct components."
    ]
  },
  "dt01.lee.ch06.q08": {
    "source": [
      "매끄러운 전사 \\(f:M\\to N\\)에서 \\(M,N\\)은 경계 없는 비어 있지 않은 다양체이다. 반드시 참인 것은?",
      "Sard 정리에 의해 정칙값이 존재하며 전사성으로 그 섬유는 비어 있지 않다. 따라서 그 섬유의 점에서 미분이 전사이다.",
      "모든 값이 정칙이다",
      "모든 섬유의 차원이 같다",
      "적어도 한 점에서 미분이 전사이다",
      "모든 임계점은 고립되어 있다"
    ],
    "en": [
      "Let \\(f:M\\to N\\) be a smooth surjection between nonempty manifolds without boundary. What must be true?",
      "Sard’s theorem gives a regular value, whose fiber is nonempty by surjectivity. The differential is surjective at every point of that fiber.",
      "Every value is regular",
      "All fibers have equal dimension",
      "The differential is surjective at some point",
      "All critical points are isolated"
    ]
  },
  "dt01.lee.ch06.q09": {
    "source": [
      "매끄러운 사상 \\(f:\\mathbb R\\to\\mathbb R\\)의 정칙값 집합은 반드시 열린집합이다.",
      "반례로 \\(f(x)=e^{-x}(2+\\sin 2x)\\)를 취한다. 미분은 \\(e^{-x}(2\\cos 2x-2-\\sin 2x)\\)이며 \\(x=n\\pi\\)에서 영이다. 임계값 \\(2e^{-n\\pi}\\)는 0으로 수렴하지만 0은 상 밖의 정칙값이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The regular values of a smooth map \\(f:\\mathbb R\\to\\mathbb R\\) must form an open set.",
      "Take \\(f(x)=e^{-x}(2+\\sin 2x)\\). Its derivative is \\(e^{-x}(2\\cos 2x-2-\\sin 2x)\\), vanishing at \\(x=n\\pi\\). Critical values \\(2e^{-n\\pi}\\) tend to zero, which is a regular value outside the image.",
      "True",
      "False"
    ]
  }
});
