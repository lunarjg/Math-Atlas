// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt08.lee.ch11.q01": {
    "source": [
      "평면에서 \\(\\alpha=2dx-3dy\\)를 \\(\\partial_y\\)에 적용한 값은?",
      "\\(dx(\\partial_y)=0\\), \\(dy(\\partial_y)=1\\)이다.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(-3\\)",
      "\\(0\\)"
    ],
    "en": [
      "On the plane, what is the value of \\(\\alpha=2dx-3dy\\) on \\(\\partial_y\\)?",
      "\\(dx(\\partial_y)=0\\) and \\(dy(\\partial_y)=1\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(-3\\)",
      "\\(0\\)"
    ]
  },
  "dt08.lee.ch11.q02": {
    "source": [
      "평면에서 \\(f(x,y)=x^2y\\)이다. \\((2,3)\\)에서 \\(df(\\partial_x+\\partial_y)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(df=2xy\\,dx+x^2dy\\)이므로 \\(12+4=16\\)이다."
    ],
    "en": [
      "On the plane let \\(f(x,y)=x^2y\\). Compute \\(df(\\partial_x+\\partial_y)\\) at \\((2,3)\\). Enter an integer.",
      "\\(df=2xy\\,dx+x^2dy\\), so the value is \\(12+4=16\\)."
    ]
  },
  "dt08.lee.ch11.q03": {
    "source": [
      "좌표 \\(u=x+y\\), \\(v=y\\)에서 \\(dx\\)는?",
      "\\(x=u-v\\)를 미분한다.",
      "\\(du+dv\\)",
      "\\(du-dv\\)",
      "\\(dv\\)",
      "\\(du\\)"
    ],
    "en": [
      "In coordinates \\(u=x+y\\), \\(v=y\\), what is \\(dx\\)?",
      "Differentiate \\(x=u-v\\).",
      "\\(du+dv\\)",
      "\\(du-dv\\)",
      "\\(dv\\)",
      "\\(du\\)"
    ]
  },
  "dt08.lee.ch11.q04": {
    "source": [
      "매끄러운 사상 \\(F:M\\to N\\)은 각 점 \\(p\\)에서 선형 사상 \\(T^*_{F(p)}N\\to T_p^*M\\)을 유도한다.",
      "\\(dF_p\\)의 쌍대 사상은 항상 정의된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A smooth map \\(F:M\\to N\\) induces a linear map \\(T^*_{F(p)}N\\to T_p^*M\\) at each point \\(p\\).",
      "The dual of \\(dF_p\\) is always defined.",
      "True",
      "False"
    ]
  },
  "dt08.lee.ch11.q05": {
    "source": [
      "실직선에서 \\(F(t)=t^3\\)일 때 \\(F^*(dx)\\)는?",
      "연쇄법칙으로 \\(d(x\\circ F)=3t^2dt\\)이다.",
      "\\(dt\\)",
      "\\(t^3dt\\)",
      "\\(3t\\,dt\\)",
      "\\(3t^2dt\\)"
    ],
    "en": [
      "For \\(F(t)=t^3\\) on the real line, what is \\(F^*(dx)\\)?",
      "By the chain rule, \\(d(x\\circ F)=3t^2dt\\).",
      "\\(dt\\)",
      "\\(t^3dt\\)",
      "\\(3t\\,dt\\)",
      "\\(3t^2dt\\)"
    ]
  },
  "dt08.lee.ch11.q06": {
    "source": [
      "사상 \\(F(x,y)=(xy,x+y)\\)와 대상 좌표 \\((u,v)\\)에서 \\(\\beta=u\\,dv-v\\,du\\)를 생각하자. \\((2,3)\\)에서 \\(F^*\\beta(\\partial_x-2\\partial_y)\\)는? 답은 정수로 입력하라.",
      "\\(F^*\\beta=xy(dx+dy)-(x+y)(y\\,dx+x\\,dy)\\)이다. 해당 벡터에서 \\(6(-1)-5(3-4)=-1\\)이다."
    ],
    "en": [
      "Let \\(F(x,y)=(xy,x+y)\\) and \\(\\beta=u\\,dv-v\\,du\\) in target coordinates \\((u,v)\\). Evaluate \\(F^*\\beta(\\partial_x-2\\partial_y)\\) at \\((2,3)\\). Enter an integer.",
      "\\(F^*\\beta=xy(dx+dy)-(x+y)(y\\,dx+x\\,dy)\\). Evaluation gives \\(6(-1)-5(3-4)=-1\\)."
    ]
  },
  "dt08.lee.ch11.q07": {
    "source": [
      "평면의 1-형식 \\(\\alpha=y\\,dx+x\\,dy\\)와 \\(\\beta=y\\,dx-x\\,dy\\) 중 전역적으로 함수의 미분인 것은?",
      "\\(\\alpha=d(xy)\\)이다. \\(\\beta=df\\)라면 혼합 편미분이 각각 \\(1\\)과 \\(-1\\)이 되어 모순이다.",
      "\\(\\alpha\\)만",
      "\\(\\beta\\)만",
      "둘 다",
      "둘 다 아님"
    ],
    "en": [
      "Which of the plane one-forms \\(\\alpha=y\\,dx+x\\,dy\\) and \\(\\beta=y\\,dx-x\\,dy\\) are globally differentials of functions?",
      "\\(\\alpha=d(xy)\\). If \\(\\beta=df\\), the mixed partial derivatives would be \\(1\\) and \\(-1\\), a contradiction.",
      "Only \\(\\alpha\\)",
      "Only \\(\\beta\\)",
      "Both",
      "Neither"
    ]
  },
  "dt08.lee.ch11.q08": {
    "source": [
      "매끄러운 사상 \\(F:\\mathbb R^3\\to\\mathbb R^2\\)의 점 \\(p\\)에서 여접 사상 \\((dF_p)^*\\)가 단사이다. \\(p\\)를 지나는 준위집합 \\(F^{-1}(F(p))\\)의 국소 구조와 접공간은?",
      "유한차원에서 쌍대 사상의 단사성은 원래 사상의 전사성을 뜻한다. 따라서 부분침수 정리(submersion theorem)에 의해 준위집합은 \\(p\\) 근방에서 \\(1\\)차원 부분다양체이고 접공간은 \\(\\ker dF_p\\)이다.",
      "\\(2\\)차원 부분다양체이고 접공간은 \\(\\ker dF_p\\)이다.",
      "\\(1\\)차원 부분다양체이고 접공간은 \\(\\ker dF_p\\)이다.",
      "\\(p\\)는 준위집합의 고립점이다.",
      "준위집합은 \\(p\\) 근방에서 열린 집합이다."
    ],
    "en": [
      "For a smooth map \\(F:\\mathbb R^3\\to\\mathbb R^2\\), suppose the cotangent map \\((dF_p)^*\\) is injective. What is the local structure of the level set \\(F^{-1}(F(p))\\) near \\(p\\), and what is its tangent space there?",
      "In finite dimensions an injective dual implies the original map is surjective. By the submersion theorem the level set is a \\(1\\)-dimensional submanifold near \\(p\\) with tangent space \\(\\ker dF_p\\).",
      "It is a \\(2\\)-dimensional submanifold with tangent space \\(\\ker dF_p\\).",
      "It is a \\(1\\)-dimensional submanifold with tangent space \\(\\ker dF_p\\).",
      "The point \\(p\\) is isolated in the level set.",
      "The level set is open near \\(p\\)."
    ]
  },
  "dt08.lee.ch11.q09": {
    "source": [
      "원점에서 좌표변환 \\(u=2x+y+x^2\\), \\(v=x+y\\)를 사용한다. 원점의 여접벡터 \\(5dx+3dy=A\\,du+B\\,dv\\)에서 \\(A-B\\)를 구하라. 답은 정수로 입력하라.",
      "야코비 행렬식은 \\(1\\)이므로 국소 좌표이다. \\(2A+B=5\\), \\(A+B=3\\)에서 \\(A=2\\), \\(B=1\\)이다."
    ],
    "en": [
      "Use the coordinate change \\(u=2x+y+x^2\\), \\(v=x+y\\) near the origin. For the covector \\(5dx+3dy=A\\,du+B\\,dv\\) at the origin, compute \\(A-B\\). Enter an integer.",
      "The Jacobian determinant is \\(1\\), so these are local coordinates. Solving \\(2A+B=5\\) and \\(A+B=3\\) gives \\(A=2\\), \\(B=1\\)."
    ]
  },
  "dt08.lee.ch12.q01": {
    "source": [
      "텐서 타입을 (반변 차수, 공변 차수)로 표기한다. 벡터 \\(X\\)와 여접벡터 \\(\\alpha,\\beta\\)의 텐서곱 \\(X\\otimes\\alpha\\otimes\\beta\\)의 타입은?",
      "\\(X\\)는 벡터이고 \\(\\alpha,\\beta\\)는 여접벡터이므로 반변 인자 하나와 공변 인자 둘이다.",
      "\\((2,1)\\)",
      "\\((0,3)\\)",
      "\\((1,2)\\)",
      "\\((3,0)\\)"
    ],
    "en": [
      "Write tensor type as (contravariant degree, covariant degree). What is the type of \\(X\\otimes\\alpha\\otimes\\beta\\), where \\(X\\) is a vector and the other factors are covectors?",
      "There is one vector factor and there are two covector factors.",
      "\\((2,1)\\)",
      "\\((0,3)\\)",
      "\\((1,2)\\)",
      "\\((3,0)\\)"
    ]
  },
  "dt08.lee.ch12.q02": {
    "source": [
      "평면에서 \\(T=dx\\otimes dy+2dy\\otimes dx\\)이다. \\(T(\\partial_x+\\partial_y,3\\partial_x-\\partial_y)\\)를 구하라. 답은 정수로 입력하라.",
      "텐서곱의 정의로 \\(1(-1)+2(1)(3)=5\\)이다."
    ],
    "en": [
      "On the plane let \\(T=dx\\otimes dy+2dy\\otimes dx\\). Compute \\(T(\\partial_x+\\partial_y,3\\partial_x-\\partial_y)\\). Enter an integer.",
      "By the definition of tensor product, the value is \\(1(-1)+2(1)(3)=5\\)."
    ]
  },
  "dt08.lee.ch12.q03": {
    "source": [
      "실벡터공간에서 교대 쌍선형 형식 \\(B\\)에 대해 항상 성립하는 것은?",
      "교대성의 정의로 \\(B(v,v)=0\\)이다.",
      "모든 \\(v\\)에 대해 \\(B(v,v)=0\\)",
      "모든 \\(v,w\\)에 대해 \\(B(v,w)=0\\)",
      "항상 양의 정부호이다.",
      "항상 비퇴화이다."
    ],
    "en": [
      "For an alternating bilinear form \\(B\\) on a real vector space, what always holds?",
      "By alternation, \\(B(v,v)=0\\).",
      "\\(B(v,v)=0\\) for every \\(v\\)",
      "\\(B(v,w)=0\\) for every \\(v,w\\)",
      "It is always positive definite.",
      "It is always nondegenerate."
    ]
  },
  "dt08.lee.ch12.q04": {
    "source": [
      "실벡터공간의 모든 대칭 공변 2-텐서는 양의 준정부호이다.",
      "실직선에서 \\(-dx\\otimes dx\\)는 대칭이지만 \\(\\partial_x\\)에 대한 대각값은 \\(-1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every symmetric covariant 2-tensor on a real vector space is positive semidefinite.",
      "On the real line, \\(-dx\\otimes dx\\) is symmetric but its diagonal value on \\(\\partial_x\\) is \\(-1\\).",
      "True",
      "False"
    ]
  },
  "dt08.lee.ch12.q05": {
    "source": [
      "벡터 \\(X\\)와 여접벡터 \\(\\alpha\\)의 텐서곱 \\(X\\otimes\\alpha\\)를 완전히 수축하면?",
      "표준 수축은 벡터와 여접벡터의 자연스러운 쌍대 평가이다.",
      "\\(X\\)",
      "\\(\\alpha\\)",
      "\\(0\\)",
      "\\(\\alpha(X)\\)"
    ],
    "en": [
      "What is the full contraction of \\(X\\otimes\\alpha\\) for a vector \\(X\\) and covector \\(\\alpha\\)?",
      "Canonical contraction is the natural pairing of a vector and a covector.",
      "\\(X\\)",
      "\\(\\alpha\\)",
      "\\(0\\)",
      "\\(\\alpha(X)\\)"
    ]
  },
  "dt08.lee.ch12.q06": {
    "source": [
      "사상 \\(F(s,t)=(s^2+t,st)\\)와 대상 텐서 \\(g=du\\otimes du+dv\\otimes dv\\)에 대해 \\((2,1)\\)에서 \\((F^*g)(\\partial_s,\\partial_t)\\)를 구하라. 답은 정수로 입력하라.",
      "미분의 두 열은 \\((4,1)\\)과 \\((1,2)\\)이다. 유클리드 내적으로 \\(4+2=6\\)이다."
    ],
    "en": [
      "For \\(F(s,t)=(s^2+t,st)\\) and target tensor \\(g=du\\otimes du+dv\\otimes dv\\), compute \\((F^*g)(\\partial_s,\\partial_t)\\) at \\((2,1)\\). Enter an integer.",
      "The two derivative columns are \\((4,1)\\) and \\((1,2)\\). Their Euclidean inner product is \\(4+2=6\\)."
    ]
  },
  "dt08.lee.ch12.q07": {
    "source": [
      "실수 평면에서 두 공변 2-텐서 \\(S,T\\)가 모든 벡터 \\(v\\)에서 \\(S(v,v)=T(v,v)\\)를 만족하고, \\(S(\\partial_x,\\partial_y)-T(\\partial_x,\\partial_y)=4\\)이다. \\(S(\\partial_y,\\partial_x)-T(\\partial_y,\\partial_x)\\)의 값은?",
      "\\(D=S-T\\)라 하면 모든 \\(v\\)에서 \\(D(v,v)=0\\)이다. \\(v=\\partial_x+\\partial_y\\)에서 전개하면 두 교차항의 합이 \\(0\\)이므로 나머지 교차항은 \\(-4\\)이다.",
      "\\(0\\)",
      "\\(-4\\)",
      "\\(4\\)",
      "\\(8\\)"
    ],
    "en": [
      "On the real plane, two covariant 2-tensors \\(S,T\\) satisfy \\(S(v,v)=T(v,v)\\) for every vector \\(v\\), and \\(S(\\partial_x,\\partial_y)-T(\\partial_x,\\partial_y)=4\\). What is \\(S(\\partial_y,\\partial_x)-T(\\partial_y,\\partial_x)\\)?",
      "Let \\(D=S-T\\), so \\(D(v,v)=0\\) for all \\(v\\). Expanding at \\(v=\\partial_x+\\partial_y\\) shows that the two cross terms sum to \\(0\\), so the other cross term is \\(-4\\).",
      "\\(0\\)",
      "\\(-4\\)",
      "\\(4\\)",
      "\\(8\\)"
    ]
  },
  "dt08.lee.ch12.q08": {
    "source": [
      "\\(F(x,y)=(x,xy,y^2)\\)이고 \\(g\\)는 \\(\\mathbb R^3\\)의 표준 유클리드 계량이다. 당김 \\(F^*g\\)가 양의 정부호가 아닌 점들의 집합은?",
      "당김이 양의 정부호일 필요충분조건은 \\(dF\\)가 단사인 것이다. 두 열은 \\((1,y,0)\\)과 \\((0,x,2y)\\)이므로 두 번째 열이 영벡터일 때만 선형 종속이다.",
      "\\(x=0\\)인 직선 전체",
      "\\(y=0\\)인 직선 전체",
      "원점만",
      "공집합"
    ],
    "en": [
      "Let \\(F(x,y)=(x,xy,y^2)\\), and let \\(g\\) be the standard Euclidean metric on \\(\\mathbb R^3\\). At which points is the pullback \\(F^*g\\) not positive definite?",
      "The pullback is positive definite exactly where \\(dF\\) is injective. Its columns are \\((1,y,0)\\) and \\((0,x,2y)\\), so they are dependent exactly when the second column vanishes.",
      "The entire line \\(x=0\\)",
      "The entire line \\(y=0\\)",
      "The origin alone",
      "The empty set"
    ]
  },
  "dt08.lee.ch12.q09": {
    "source": [
      "평면에서 \\(S=\\partial_x\\otimes dx\\otimes dy+3\\partial_y\\otimes dx\\otimes dy-2\\partial_x\\otimes dy\\otimes dx\\)이다. 벡터 인자와 마지막 여접 인자를 수축한 1-형식을 \\(\\gamma\\)라 할 때 \\(\\gamma(2\\partial_x-\\partial_y)\\)를 구하라. 답은 정수로 입력하라.",
      "각 항의 수축은 각각 \\(0\\), \\(3dx\\), \\(-2dy\\)이다. 따라서 \\(6+2=8\\)이다."
    ],
    "en": [
      "On the plane let \\(S=\\partial_x\\otimes dx\\otimes dy+3\\partial_y\\otimes dx\\otimes dy-2\\partial_x\\otimes dy\\otimes dx\\). Contract the vector factor with the last covector factor to obtain \\(\\gamma\\). Compute \\(\\gamma(2\\partial_x-\\partial_y)\\). Enter an integer.",
      "The three contractions are \\(0\\), \\(3dx\\), and \\(-2dy\\), respectively. Hence the value is \\(6+2=8\\)."
    ]
  }
});
