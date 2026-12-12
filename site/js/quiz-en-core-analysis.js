// Authored English translations of the entire core analysis and linear algebra bank.
'use strict';
MA.quizEnglish.register({
  "la.basis.span": {
    "source": [
      "체 F 위 벡터공간 V의 부분집합 S가 기저일 필요충분조건은?",
      "기저의 정의는 선형독립성과 생성성을 모두 요구한다.",
      "S가 선형독립이고 V를 생성한다",
      "S가 V를 생성하기만 한다",
      "S가 유한집합이기만 한다"
    ],
    "en": [
      "When is a subset \\(S\\) of a vector space \\(V\\) over a field \\(F\\) a basis?",
      "A basis must be both linearly independent and spanning.",
      "\\(S\\) is linearly independent and spans \\(V\\).",
      "\\(S\\) merely spans \\(V\\).",
      "\\(S\\) is merely finite."
    ]
  },
  "la.basis.extend": {
    "source": [
      "유한 차원 벡터공간의 임의의 선형독립 집합은?",
      "생성하지 못하는 동안 span 밖의 벡터를 하나씩 추가한다.",
      "기저로 확장할 수 있다",
      "반드시 이미 기저이다",
      "항상 영벡터를 포함한다"
    ],
    "en": [
      "What is true of any linearly independent subset of a finite-dimensional vector space?",
      "As long as the set does not span the space, add a vector outside its span.",
      "It can be extended to a basis.",
      "It must already be a basis.",
      "It always contains the zero vector."
    ]
  },
  "la.basis.intersection": {
    "source": [
      "dim U=5, dim W=4, dim(U+W)=7일 때 dim(U∩W)는?",
      "부분공간 차원 공식으로 5+4−7=2이다."
    ],
    "en": [
      "If \\(\\dim U=5,\\ \\dim W=4,\\ \\dim(U+W)=7\\), what is \\(\\dim(U\\cap W)\\)?",
      "The dimension formula gives \\(5+4-7=2\\)."
    ]
  },
  "la.basis.quotient": {
    "source": [
      "dim V=8, dim W=3인 부분공간 W≤V에 대해 dim(V/W)는?",
      "W의 기저를 V의 기저로 확장하면 추가된 다섯 벡터의 잉여류가 몫의 기저이다."
    ],
    "en": [
      "Let \\(W\\le V\\) be a subspace with \\(\\dim V=8\\) and \\(\\dim W=3\\). What is \\(\\dim(V/W)\\)?",
      "Extend a basis of \\(W\\) to one of \\(V\\). The cosets of the five added vectors form a basis of the quotient."
    ]
  },
  "la.basis.depend": {
    "source": [
      "ℝ³에서 (1,0,1),(0,1,1),(1,1,2)가 생성하는 공간의 차원은?",
      "세 번째 벡터는 앞 두 벡터의 합이며 앞 두 벡터는 독립이다."
    ],
    "en": [
      "What is the dimension of the span of \\((1,0,1),(0,1,1),(1,1,2)\\) in \\(\\mathbb R^3\\)?",
      "The third vector is the sum of the first two, which are linearly independent."
    ]
  },
  "la.basis.sum": {
    "source": [
      "U+W=V이고 dim U+dim W=dim V인 유한 차원 공간에서는?",
      "차원 공식으로 dim(U∩W)=0이다.",
      "V=U⊕W",
      "반드시 U=W",
      "반드시 U,W 모두 영공간"
    ],
    "en": [
      "Suppose \\(V\\) is finite-dimensional, \\(U+W=V\\), and \\(\\dim U+\\dim W=\\dim V\\). What follows?",
      "The dimension formula gives \\(\\dim(U\\cap W)=0\\).",
      "\\(V=U\\oplus W\\)",
      "Necessarily \\(U=W\\)",
      "Both \\(U,W\\) must be zero subspaces."
    ]
  },
  "la.basis.field": {
    "source": [
      "ℂ를 ℝ 위 벡터공간으로 볼 때 차원은?",
      "1,i가 실수 기저를 이룬다."
    ],
    "en": [
      "What is the dimension of \\(\\mathbb C\\) as a vector space over \\(\\mathbb R\\)?",
      "The elements \\(1,i\\) form a real basis."
    ]
  },
  "la.basis.poly": {
    "source": [
      "ℚ[x]에서 차수 4 이하인 다항식 공간의 차원은?",
      "1,x,x²,x³,x⁴가 기저이다."
    ],
    "en": [
      "What is the dimension of the space of polynomials in \\(\\mathbb Q[x]\\) of degree at most four?",
      "A basis is \\(1,x,x^2,x^3,x^4\\)."
    ]
  },
  "la.basis.hyperplane": {
    "source": [
      "ℝ⁴에서 x₁+x₂+x₃+x₄=0을 만족하는 부분공간의 차원은?",
      "비영 선형함수 ℝ⁴→ℝ의 핵이므로 rank-nullity를 적용한다."
    ],
    "en": [
      "What is the dimension of the subspace of \\(\\mathbb R^4\\) defined by \\(x_1+x_2+x_3+x_4=0\\)?",
      "It is the kernel of a nonzero linear functional \\(\\mathbb R^4\\to\\mathbb R\\), so apply rank-nullity."
    ]
  },
  "la.basis.affine": {
    "source": [
      "ℝ²에서 x+y=1인 점들의 집합이 벡터 부분공간이 아닌 이유는?",
      "부분공간은 반드시 영벡터를 포함한다.",
      "영벡터를 포함하지 않는다",
      "원소가 무한히 많다",
      "두 좌표가 실수이다"
    ],
    "en": [
      "Why is the set of points satisfying \\(x+y=1\\) in \\(\\mathbb R^2\\) not a vector subspace?",
      "A vector subspace must contain the zero vector.",
      "It does not contain the zero vector.",
      "It has infinitely many elements.",
      "Both coordinates are real."
    ]
  },
  "la.basis.coords": {
    "source": [
      "ℝ²의 순서 있는 기저 ((1,1),(1,−1))에서 (6,2)의 좌표를 입력하라.",
      "a+b=6,a−b=2를 푼다."
    ],
    "en": [
      "Find the coordinates of \\((6,2)\\) with respect to the ordered basis \\(((1,1),(1,-1))\\) of \\(\\mathbb R^2\\).",
      "Solve \\(a+b=6,\\ a-b=2\\)."
    ]
  },
  "la.basis.union": {
    "source": [
      "두 vector subspaces U,W의 합집합이 subspace일 필요충분조건은?",
      "포함관계가 없으면 각 차집합에서 고른 벡터의 합은 어느 쪽에도 속하지 않는다.",
      "U⊆W 또는 W⊆U",
      "U∩W=0 항상",
      "dim U=dim W 항상"
    ],
    "en": [
      "When is the union of two vector subspaces \\(U,W\\) a subspace?",
      "If neither contains the other, choose a vector from each set difference; their sum belongs to neither subspace.",
      "\\(U\\subseteq W\\) or \\(W\\subseteq U\\)",
      "Always \\(U\\cap W=\\{0\\}\\)",
      "Always \\(\\dim U=\\dim W\\)"
    ]
  },
  "la.basis.sym": {
    "source": [
      "실수 3×3 symmetric matrices 공간의 차원은?",
      "대각 3개, 위삼각 off-diagonal 3개이다."
    ],
    "en": [
      "What is the dimension of the space of real symmetric \\(3\\times3\\) matrices?",
      "There are three independent diagonal entries and three independent entries above the diagonal."
    ]
  },
  "la.basis.tracezero": {
    "source": [
      "실수 4×4 trace-zero matrices 공간의 차원은?",
      "16차원에서 독립 선형조건 하나를 부과한다."
    ],
    "en": [
      "What is the dimension of the space of real \\(4\\times4\\) matrices of trace zero?",
      "Impose one independent linear condition on a 16-dimensional space."
    ]
  },
  "la.basis.extend-field": {
    "source": [
      "ℂ²를 ℝ-vector space로 볼 때 dimension은?",
      "복소 좌표마다 실수 자유도 2개이다."
    ],
    "en": [
      "What is the dimension of \\(\\mathbb C^2\\) as a real vector space?",
      "Each complex coordinate has two real degrees of freedom."
    ]
  },
  "la.maps.rank-null": {
    "source": [
      "선형사상 T:V→W에서 V가 유한 차원이면?",
      "rank-nullity 정리이다.",
      "dim V=dim ker T+dim im T",
      "dim W=dim ker T 항상",
      "dim V=dim W 항상"
    ],
    "en": [
      "For a linear map \\(T:V\\to W\\) with \\(V\\) finite-dimensional, what holds?",
      "This is the rank-nullity theorem.",
      "\\(\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T\\)",
      "Always \\(\\dim W=\\dim\\ker T\\)",
      "Always \\(\\dim V=\\dim W\\)"
    ]
  },
  "la.maps.inject": {
    "source": [
      "선형사상 T:ℝ³→ℝ⁵가 단사라면 rank T는?",
      "핵이 0이므로 rank는 정의역 차원과 같다."
    ],
    "en": [
      "If the linear map \\(T:\\mathbb R^3\\to\\mathbb R^5\\) is injective, what is its rank?",
      "Its kernel is zero, so its rank equals the dimension of its domain."
    ]
  },
  "la.maps.surj": {
    "source": [
      "선형사상 T:ℝ⁷→ℝ⁴가 전사라면 nullity T는?",
      "rank가 4이므로 7−4=3이다."
    ],
    "en": [
      "If the linear map \\(T:\\mathbb R^7\\to\\mathbb R^4\\) is surjective, what is its nullity?",
      "The rank is four, so the nullity is \\(7-4=3\\)."
    ]
  },
  "la.maps.comp": {
    "source": [
      "선형사상 S,T의 합성이 정의되면 rank(ST)에 대해 항상 성립하는 것은?",
      "합성의 상은 S의 상에 포함되고 T의 상의 선형상이기도 하다.",
      "rank(ST)≤min(rank S,rank T)",
      "rank(ST)=rank S+rank T",
      "rank(ST)≥max(rank S,rank T)"
    ],
    "en": [
      "For linear maps \\(S,T\\) whose composition is defined, what always holds for \\(\\operatorname{rank}(ST)\\)?",
      "The image of the composition is contained in the image of \\(S\\) and is also a linear image of the image of \\(T\\).",
      "\\(\\operatorname{rank}(ST)\\le\\min(\\operatorname{rank}S,\\operatorname{rank}T)\\)",
      "\\(\\operatorname{rank}(ST)=\\operatorname{rank}S+\\operatorname{rank}T\\)",
      "\\(\\operatorname{rank}(ST)\\ge\\max(\\operatorname{rank}S,\\operatorname{rank}T)\\)"
    ]
  },
  "la.maps.matrix": {
    "source": [
      "ℝ²→ℝ², T(x,y)=(2x+y,x−y)일 때 T(3,2)를 입력하라.",
      "두 성분에 직접 대입하면 2·3+2=8, 3−2=1이다."
    ],
    "en": [
      "Let \\(T:\\mathbb R^2\\to\\mathbb R^2\\) be defined by \\(T(x,y)=(2x+y,x-y)\\). Find \\(T(3,2)\\).",
      "Substitution gives \\(2\\cdot3+2=8\\) and \\(3-2=1\\)."
    ]
  },
  "la.maps.projection": {
    "source": [
      "벡터공간 V의 선형 endomorphism P:V→V가 P²=P를 만족할 때 항상 성립하는 분해는?",
      "v=(v−Pv)+Pv이며 두 부분공간의 교집합은 0이다.",
      "V=ker P⊕im P",
      "ker P=im P 항상",
      "P=I 항상"
    ],
    "en": [
      "If a linear endomorphism \\(P:V\\to V\\) satisfies \\(P^2=P\\), which decomposition always holds?",
      "Every vector satisfies \\(v=(v-Pv)+Pv\\), and the two subspaces intersect trivially.",
      "\\(V=\\ker P\\oplus\\operatorname{im}P\\)",
      "Always \\(\\ker P=\\operatorname{im}P\\)",
      "Always \\(P=I\\)"
    ]
  },
  "la.maps.nilpotent": {
    "source": [
      "비영 유한 차원 공간 V의 nilpotent endomorphism은?",
      "T가 가역이면 Tᵏ=0도 가역이어야 하므로 모순이다.",
      "가역일 수 없다",
      "항상 가역이다",
      "항상 영사상이다"
    ],
    "en": [
      "What is true of a nilpotent endomorphism of a nonzero finite-dimensional vector space \\(V\\)?",
      "If \\(T\\) were invertible, \\(T^k=0\\) would also be invertible, a contradiction.",
      "It cannot be invertible.",
      "It is always invertible.",
      "It is always the zero map."
    ]
  },
  "la.maps.dual": {
    "source": [
      "유한 차원 V에서 부분공간 U의 annihilator U⁰⊆V*의 차원은?",
      "U 기저를 확장하고 이에 대응하는 dual basis 중 U에서 소멸하는 것을 센다.",
      "dim V−dim U",
      "dim U 항상",
      "dim V+dim U"
    ],
    "en": [
      "For a subspace \\(U\\) of a finite-dimensional vector space \\(V\\), what is the dimension of its annihilator \\(U^0\\subseteq V^*\\)?",
      "Extend a basis of \\(U\\) to one of \\(V\\), and count the corresponding dual basis elements vanishing on \\(U\\).",
      "\\(\\dim V-\\dim U\\)",
      "Always \\(\\dim U\\)",
      "\\(\\dim V+\\dim U\\)"
    ]
  },
  "la.maps.basis-image": {
    "source": [
      "선형사상 T:V→W는 V의 기저가 정해져 있을 때 무엇으로 유일하게 결정되는가?",
      "기저의 유일한 선형결합 표현에 선형성을 적용한다.",
      "각 기저 벡터의 상",
      "영벡터의 상만",
      "rank만"
    ],
    "en": [
      "Once a basis of \\(V\\) is fixed, what uniquely determines a linear map \\(T:V\\to W\\)?",
      "Apply linearity to the unique expression of each vector as a linear combination of basis vectors.",
      "The image of each basis vector",
      "Only the image of the zero vector",
      "Only the rank"
    ]
  },
  "la.maps.invertible": {
    "source": [
      "유한 차원 공간 V의 endomorphism T에 대해 단사성과 전사성의 관계는?",
      "rank-nullity 및 정의역과 공역의 차원이 같음을 이용한다.",
      "서로 동치이다",
      "단사이면 전사가 아니다",
      "두 성질은 무관하다"
    ],
    "en": [
      "How are injectivity and surjectivity related for an endomorphism \\(T\\) of a finite-dimensional vector space \\(V\\)?",
      "Apply rank-nullity and use equality of the domain and codomain dimensions.",
      "They are equivalent.",
      "Injectivity implies failure of surjectivity.",
      "They are unrelated."
    ]
  },
  "la.maps.kernel": {
    "source": [
      "T:ℝ³→ℝ², T(x,y,z)=(x+y,y+z)의 nullity는?",
      "x=−y,z=−y로 자유변수 하나이다."
    ],
    "en": [
      "What is the nullity of \\(T:\\mathbb R^3\\to\\mathbb R^2\\), defined by \\(T(x,y,z)=(x+y,y+z)\\)?",
      "The equations \\(x=-y,\\ z=-y\\) leave one free variable."
    ]
  },
  "la.maps.rank": {
    "source": [
      "행렬 [[1,2,3],[2,4,6],[0,1,0]]의 rank는?",
      "둘째 행은 첫째 행의 두 배이고 첫째와 셋째는 독립이다."
    ],
    "en": [
      "What is the rank of the matrix \\(\\begin{pmatrix}1&2&3\\\\2&4&6\\\\0&1&0\\end{pmatrix}\\)?",
      "The second row is twice the first, and the first and third rows are linearly independent."
    ]
  },
  "la.maps.image": {
    "source": [
      "T:V→V에서 T²=0이면 항상?",
      "T(Tv)=0이다.",
      "im T⊆ker T",
      "ker T⊆im T 항상",
      "T=0 항상"
    ],
    "en": [
      "If \\(T:V\\to V\\) satisfies \\(T^2=0\\), what always holds?",
      "For every \\(v\\in V\\), \\(T(Tv)=0\\).",
      "\\(\\operatorname{im}T\\subseteq\\ker T\\)",
      "Always \\(\\ker T\\subseteq\\operatorname{im}T\\)",
      "Always \\(T=0\\)"
    ]
  },
  "la.maps.dual-rank": {
    "source": [
      "finite-dimensional vector spaces에서 dual map T*의 rank는?",
      "transpose의 rank가 같다.",
      "rank T",
      "dim ker T 항상",
      "0 항상"
    ],
    "en": [
      "What is the rank of the dual map \\(T^*\\) between finite-dimensional vector spaces?",
      "A matrix and its transpose have the same rank.",
      "\\(\\operatorname{rank}T\\)",
      "Always \\(\\dim\\ker T\\)",
      "Always zero"
    ]
  },
  "la.maps.change": {
    "source": [
      "T:ℝ²→ℝ², T(x,y)=(x+y,2y)의 standard matrix에서 둘째 열은?",
      "T(e₂)를 계산한다."
    ],
    "en": [
      "What is the second column of the standard matrix of \\(T:\\mathbb R^2\\to\\mathbb R^2\\), defined by \\(T(x,y)=(x+y,2y)\\)?",
      "Compute \\(T(e_2)\\)."
    ]
  },
  "la.det.triangular": {
    "source": [
      "대각원소가 2,−3,5인 3×3 상삼각행렬의 행렬식은?",
      "삼각행렬의 행렬식은 대각원소의 곱이다."
    ],
    "en": [
      "What is the determinant of an upper triangular \\(3\\times3\\) matrix with diagonal entries \\(2,-3,5\\)?",
      "The determinant of a triangular matrix is the product of its diagonal entries."
    ]
  },
  "la.det.scale": {
    "source": [
      "3×3 행렬 A에서 det A=4라면 det(2A)는?",
      "각 행에 2를 곱하므로 2³·4=32이다."
    ],
    "en": [
      "If \\(A\\) is a \\(3\\times3\\) matrix with \\(\\det A=4\\), what is \\(\\det(2A)\\)?",
      "Multiplying each row by two gives \\(2^3\\cdot4=32\\)."
    ]
  },
  "la.det.inverse": {
    "source": [
      "가역행렬 A의 행렬식이 −5이면 det(A⁻¹)은?",
      "det A·det A⁻¹=1이다."
    ],
    "en": [
      "If an invertible matrix \\(A\\) has determinant \\(-5\\), what is \\(\\det(A^{-1})\\)?",
      "\\(\\det A\\cdot\\det A^{-1}=1\\)."
    ]
  },
  "la.det.row": {
    "source": [
      "행렬의 서로 다른 두 행을 교환하면 행렬식은?",
      "행렬식은 교대 다중선형 함수이다.",
      "부호가 바뀐다",
      "항상 그대로이다",
      "항상 0이다"
    ],
    "en": [
      "What happens to the determinant when two distinct rows of a matrix are interchanged?",
      "The determinant is an alternating multilinear function.",
      "Its sign changes.",
      "It always remains unchanged.",
      "It is always zero."
    ]
  },
  "la.det.product": {
    "source": [
      "같은 크기의 정사각행렬 A,B에 대해?",
      "행렬식의 곱셈성이다.",
      "det(AB)=det A det B",
      "det(A+B)=det A+det B",
      "det(AB)=det A+det B"
    ],
    "en": [
      "Which identity holds for square matrices \\(A,B\\) of the same size?",
      "This is multiplicativity of the determinant.",
      "\\(\\det(AB)=\\det A\\det B\\)",
      "\\(\\det(A+B)=\\det A+\\det B\\)",
      "\\(\\det(AB)=\\det A+\\det B\\)"
    ]
  },
  "la.det.singular": {
    "source": [
      "체 위 정사각행렬의 행렬식이 0일 필요충분조건은?",
      "가역성과 열벡터의 선형독립성은 동치이다.",
      "열벡터들이 선형종속이다",
      "모든 행이 0이다",
      "trace가 0이다"
    ],
    "en": [
      "Which condition is necessary and sufficient for a square matrix over a field to have determinant zero?",
      "Invertibility is equivalent to linear independence of the columns.",
      "Its columns are linearly dependent.",
      "All its rows are zero.",
      "Its trace is zero."
    ]
  },
  "la.det.block": {
    "source": [
      "블록 상삼각행렬 [[A,B],[0,D]]에서 A,D가 정사각행렬이면 행렬식은?",
      "블록 상삼각 구조에서 대각 블록의 행렬식만 곱해진다.",
      "det A det D",
      "det B",
      "det A+det D"
    ],
    "en": [
      "What is the determinant of the block upper triangular matrix \\(\\begin{pmatrix}A&B\\\\0&D\\end{pmatrix}\\), where \\(A,D\\) are square?",
      "For a block upper triangular matrix, the determinant is the product of the determinants of the diagonal blocks.",
      "\\(\\det A\\det D\\)",
      "\\(\\det B\\)",
      "\\(\\det A+\\det D\\)"
    ]
  },
  "la.det.small": {
    "source": [
      "정수행렬 [[3,7],[2,5]]의 행렬식을 입력하라.",
      "3·5−7·2=1이다."
    ],
    "en": [
      "Compute the determinant of \\(\\begin{pmatrix}3&7\\\\2&5\\end{pmatrix}\\).",
      "\\(3\\cdot5-7\\cdot2=1\\)."
    ]
  },
  "la.det.similar": {
    "source": [
      "닮음행렬 B=P⁻¹AP에 대해 항상 성립하는 것은?",
      "곱셈성을 적용하면 det P⁻¹과 det P가 상쇄된다.",
      "det B=det A",
      "B=A",
      "det P=1"
    ],
    "en": [
      "What always holds for similar matrices \\(B=P^{-1}AP\\)?",
      "By multiplicativity, \\(\\det P^{-1}\\) and \\(\\det P\\) cancel.",
      "\\(\\det B=\\det A\\)",
      "\\(B=A\\)",
      "\\(\\det P=1\\)"
    ]
  },
  "la.det.rankone": {
    "source": [
      "크기가 3×3이고 rank가 1인 행렬의 행렬식은?",
      "세 열이 독립일 수 없으므로 행렬식은 0이다."
    ],
    "en": [
      "What is the determinant of a \\(3\\times3\\) matrix of rank one?",
      "Its three columns cannot be linearly independent, so the determinant is zero."
    ]
  },
  "la.det.addrow": {
    "source": [
      "행렬의 한 행에 다른 행의 scalar multiple을 더하면 determinant는?",
      "alternating multilinearity로 추가 항이 0이다.",
      "변하지 않는다",
      "항상 0",
      "항상 두 배"
    ],
    "en": [
      "What happens to the determinant when a scalar multiple of one row is added to another row?",
      "By alternating multilinearity, the additional term vanishes.",
      "It remains unchanged.",
      "It is always zero.",
      "It always doubles."
    ]
  },
  "la.det.three": {
    "source": [
      "det [[1,2,0],[0,3,1],[2,0,1]]의 값은?",
      "첫 행 전개로 3−2·(−2)=7이다."
    ],
    "en": [
      "Compute \\(\\det\\begin{pmatrix}1&2&0\\\\0&3&1\\\\2&0&1\\end{pmatrix}\\).",
      "Expansion along the first row gives \\(3-2\\cdot(-2)=7\\)."
    ]
  },
  "la.det.transpose": {
    "source": [
      "det(A^T)와 det A의 관계는?",
      "permutation expansion에서 inverse permutation을 취한다.",
      "같다",
      "항상 반대 부호",
      "항상 0"
    ],
    "en": [
      "How are \\(\\det(A^T)\\) and \\(\\det A\\) related?",
      "In the permutation expansion, replace each permutation by its inverse.",
      "They are equal.",
      "They always have opposite signs.",
      "They are always zero."
    ]
  },
  "la.det.adjugate": {
    "source": [
      "3×3 행렬 A에서 det A=−2이면 det(adj A)는?",
      "det(adj A)=det(A)^(n−1)이다."
    ],
    "en": [
      "If \\(A\\) is a \\(3\\times3\\) matrix with \\(\\det A=-2\\), what is \\(\\det(\\operatorname{adj}A)\\)?",
      "For an \\(n\\times n\\) matrix, \\(\\det(\\operatorname{adj}A)=(\\det A)^{n-1}\\)."
    ]
  },
  "la.det.rankone-update": {
    "source": [
      "ℝ³에서 u=(1,2,3),v=(2,0,1)일 때 det(I+uv^T)는?",
      "matrix determinant lemma로 1+v^Tu=6이다."
    ],
    "en": [
      "Let \\(u=(1,2,3)^T\\) and \\(v=(2,0,1)^T\\) in \\(\\mathbb R^3\\). What is \\(\\det(I+uv^T)\\)?",
      "The matrix determinant lemma gives \\(1+v^Tu=6\\)."
    ]
  },
  "la.eigen.distinct": {
    "source": [
      "서로 다른 고유값에 대응하는 고유벡터들의 성질은?",
      "서로 다른 고유값에 대한 표준 선형독립 정리이다. 직교는 일반 행렬에서는 성립하지 않는다.",
      "선형독립이다",
      "항상 선형종속이다",
      "반드시 직교한다"
    ],
    "en": [
      "What is true of eigenvectors corresponding to distinct eigenvalues?",
      "This is the standard linear independence theorem for distinct eigenvalues. Orthogonality need not hold for a general matrix.",
      "They are linearly independent.",
      "They are always linearly dependent.",
      "They must be orthogonal."
    ]
  },
  "la.eigen.diag": {
    "source": [
      "n차원 공간의 endomorphism이 대각화 가능할 필요충분조건은?",
      "그 기저에서 변환 행렬이 대각행렬이다.",
      "고유벡터로 이루어진 기저가 존재한다",
      "특성다항식의 상수항이 0이다",
      "모든 고유값이 0이다"
    ],
    "en": [
      "When is an endomorphism of an \\(n\\)-dimensional vector space diagonalizable?",
      "Its matrix in such a basis is diagonal.",
      "There exists a basis consisting of eigenvectors.",
      "The constant coefficient of its characteristic polynomial is zero.",
      "All its eigenvalues are zero."
    ]
  },
  "la.eigen.trace": {
    "source": [
      "복소 3×3 행렬의 고유값이 중복도 포함 2,−1,4라면 trace는?",
      "trace는 고유값들의 합이다."
    ],
    "en": [
      "If a complex \\(3\\times3\\) matrix has eigenvalues \\(2,-1,4\\), counted with multiplicity, what is its trace?",
      "The trace is the sum of the eigenvalues."
    ]
  },
  "la.eigen.char": {
    "source": [
      "행렬 [[2,1],[0,3]]의 고유값 집합을 입력하라.",
      "삼각행렬의 고유값은 대각원소이다."
    ],
    "en": [
      "Find the set of eigenvalues of \\(\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\).",
      "The eigenvalues of a triangular matrix are its diagonal entries."
    ]
  },
  "la.eigen.jordan": {
    "source": [
      "행렬 [[1,1],[0,1]]은 ℂ 위에서 대각화 가능한가?",
      "유일한 고유값 1의 고유공간 차원이 1이므로 기저를 만들 수 없다.",
      "불가능하다",
      "가능하며 I와 닮음이다",
      "고유값 0이 있어 불가능하다"
    ],
    "en": [
      "Is \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\) diagonalizable over \\(\\mathbb C\\)?",
      "The eigenspace for its only eigenvalue \\(1\\) has dimension one, so there is no eigenbasis.",
      "No.",
      "Yes; it is similar to \\(I\\).",
      "No, because zero is an eigenvalue."
    ]
  },
  "la.eigen.real": {
    "source": [
      "실수행렬 [[0,−1],[1,0]]의 실수 고유값 개수는?",
      "특성다항식은 x²+1이므로 실근이 없다."
    ],
    "en": [
      "How many real eigenvalues does the real matrix \\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\) have?",
      "Its characteristic polynomial is \\(x^2+1\\), which has no real roots."
    ]
  },
  "la.eigen.power": {
    "source": [
      "T의 고유벡터 v의 고유값이 −2일 때 T³에서 v의 고유값은?",
      "T³v=(−2)³v이다."
    ],
    "en": [
      "If \\(v\\) is an eigenvector of \\(T\\) with eigenvalue \\(-2\\), what is its eigenvalue for \\(T^3\\)?",
      "\\(T^3v=(-2)^3v\\)."
    ]
  },
  "la.eigen.minimal": {
    "source": [
      "유한 차원 endomorphism이 F 위에서 대각화 가능할 필요충분조건은?",
      "square-free split minimal polynomial 판정법이다.",
      "최소다항식이 F 위 서로 다른 일차 인수들의 곱이다",
      "특성다항식이 반드시 중근을 가진다",
      "최소다항식의 차수가 항상 1이다"
    ],
    "en": [
      "When is a finite-dimensional endomorphism diagonalizable over \\(F\\)?",
      "Use the criterion that the minimal polynomial splits and is square-free.",
      "Its minimal polynomial is a product of distinct linear factors over \\(F\\).",
      "Its characteristic polynomial must have repeated roots.",
      "Its minimal polynomial always has degree one."
    ]
  },
  "la.eigen.zero": {
    "source": [
      "정사각행렬 A에서 0이 고유값이라는 조건과 동치인 것은?",
      "Av=0인 비영 v가 존재한다는 뜻이다.",
      "A가 특이행렬이다",
      "A가 항등행렬이다",
      "A가 반드시 nilpotent이다"
    ],
    "en": [
      "Which condition is equivalent to zero being an eigenvalue of a square matrix \\(A\\)?",
      "It means that \\(Av=0\\) for some nonzero \\(v\\).",
      "\\(A\\) is singular.",
      "\\(A\\) is the identity matrix.",
      "\\(A\\) must be nilpotent."
    ]
  },
  "la.eigen.cayley": {
    "source": [
      "특성다항식 p_A(x)에 대한 Cayley–Hamilton 정리는?",
      "행렬은 자신의 특성다항식을 만족한다.",
      "p_A(A)=0",
      "p_A(A)=I",
      "p_A(A)=A 항상"
    ],
    "en": [
      "What does the Cayley–Hamilton theorem assert for the characteristic polynomial \\(p_A(x)\\)?",
      "A matrix satisfies its own characteristic polynomial.",
      "\\(p_A(A)=0\\)",
      "\\(p_A(A)=I\\)",
      "Always \\(p_A(A)=A\\)"
    ]
  },
  "la.eigen.roots": {
    "source": [
      "행렬 [[0,1],[6,1]]의 실수 고유값 집합을 입력하라.",
      "characteristic polynomial λ²−λ−6이다."
    ],
    "en": [
      "Find the set of real eigenvalues of \\(\\begin{pmatrix}0&1\\\\6&1\\end{pmatrix}\\).",
      "The characteristic polynomial is \\(\\lambda^2-\\lambda-6\\)."
    ]
  },
  "la.eigen.multiplicity": {
    "source": [
      "유한차원 벡터공간의 linear endomorphism의 고유값 λ에 대해 geometric multiplicity와 algebraic multiplicity의 관계는?",
      "eigenspace 기저를 확장한 matrix의 특성다항식을 이용한다.",
      "geometric≤algebraic",
      "geometric≥algebraic 항상",
      "항상 동일"
    ],
    "en": [
      "How are the geometric and algebraic multiplicities of an eigenvalue \\(\\lambda\\) of a finite-dimensional linear endomorphism related?",
      "Extend a basis of the eigenspace and examine the characteristic polynomial of the resulting matrix.",
      "Geometric multiplicity is at most algebraic multiplicity.",
      "Geometric multiplicity is always at least algebraic multiplicity.",
      "They are always equal."
    ]
  },
  "la.eigen.jordan3": {
    "source": [
      "J₃(0)⊕J₂(0)의 nullity는?",
      "Jordan block마다 kernel dimension 1이다."
    ],
    "en": [
      "What is the nullity of \\(J_3(0)\\oplus J_2(0)\\)?",
      "Each Jordan block contributes one dimension to the kernel."
    ]
  },
  "la.eigen.minpoly": {
    "source": [
      "A=diag(2,2,−1)의 실수 위 monic minimal polynomial degree는?",
      "(x−2)(x+1)이다."
    ],
    "en": [
      "What is the degree of the monic minimal polynomial of \\(A=\\operatorname{diag}(2,2,-1)\\) over \\(\\mathbb R\\)?",
      "The minimal polynomial is \\((x-2)(x+1)\\)."
    ]
  },
  "la.eigen.projection-eig": {
    "source": [
      "실수 vector space의 projection P²=P가 가질 수 있는 고유값은?",
      "λ²=λ이다.",
      "0 또는 1",
      "−1 또는 1만",
      "2만"
    ],
    "en": [
      "What eigenvalues can a projection \\(P\\), satisfying \\(P^2=P\\), on a real vector space have?",
      "Every eigenvalue satisfies \\(\\lambda^2=\\lambda\\).",
      "\\(0\\) or \\(1\\)",
      "Only \\(-1\\) or \\(1\\)",
      "Only \\(2\\)"
    ]
  },
  "la.inner.inner.cs": {
    "source": [
      "실수 내적공간에서 Cauchy–Schwarz 부등식은?",
      "내적의 양의 정부호성을 이용하는 기본 부등식이다.",
      "|⟨u,v⟩|≤‖u‖‖v‖",
      "|⟨u,v⟩|≥‖u‖‖v‖ 항상",
      "⟨u,v⟩=0 항상"
    ],
    "en": [
      "What is the Cauchy–Schwarz inequality in a real inner product space?",
      "This fundamental inequality follows from positive definiteness of the inner product.",
      "\\(|\\langle u,v\\rangle|\\le\\|u\\|\\|v\\|\\)",
      "Always \\(|\\langle u,v\\rangle|\\ge\\|u\\|\\|v\\|\\)",
      "Always \\(\\langle u,v\\rangle=0\\)"
    ]
  },
  "la.inner.inner.orth": {
    "source": [
      "ℝ³의 표준 내적에서 (1,2,−1)과 (3,0,3)의 내적은?",
      "1·3+2·0−1·3=0이다."
    ],
    "en": [
      "What is the standard inner product of \\((1,2,-1)\\) and \\((3,0,3)\\) in \\(\\mathbb R^3\\)?",
      "\\(1\\cdot3+2\\cdot0-1\\cdot3=0\\)."
    ]
  },
  "la.inner.inner.projection": {
    "source": [
      "표준 내적 ℝ²에서 (3,1)을 (1,1)이 생성하는 직선 위로 직교사영한 벡터는?",
      "계수는 ⟨(3,1),(1,1)⟩/‖(1,1)‖²=4/2=2이다."
    ],
    "en": [
      "In \\(\\mathbb R^2\\) with its standard inner product, what is the orthogonal projection of \\((3,1)\\) onto the line spanned by \\((1,1)\\)?",
      "The coefficient is \\(\\langle(3,1),(1,1)\\rangle/\\|(1,1)\\|^2=4/2=2\\)."
    ]
  },
  "la.inner.inner.complement": {
    "source": [
      "유한 차원 내적공간 V의 부분공간 U에 대해 dim V=7, dim U=4일 때 dim U⊥는?",
      "직교분해 V=U⊕U⊥를 적용한다."
    ],
    "en": [
      "Let \\(U\\) be a subspace of a finite-dimensional inner product space \\(V\\), with \\(\\dim V=7\\) and \\(\\dim U=4\\). What is \\(\\dim U^\\perp\\)?",
      "Use the orthogonal decomposition \\(V=U\\oplus U^\\perp\\)."
    ]
  },
  "la.inner.inner.pyth": {
    "source": [
      "직교하는 u,v의 노름에 대해?",
      "교차 내적 항들이 0이다.",
      "‖u+v‖²=‖u‖²+‖v‖²",
      "‖u+v‖=‖u‖+‖v‖ 항상",
      "‖u+v‖=0 항상"
    ],
    "en": [
      "What identity holds for the norms of orthogonal vectors \\(u,v\\)?",
      "The cross terms in the inner product vanish.",
      "\\(\\|u+v\\|^2=\\|u\\|^2+\\|v\\|^2\\)",
      "Always \\(\\|u+v\\|=\\|u\\|+\\|v\\|\\)",
      "Always \\(\\|u+v\\|=0\\)"
    ]
  },
  "la.inner.inner.gram": {
    "source": [
      "Gram–Schmidt 과정은 선형독립인 벡터열로부터 무엇을 얻는가?",
      "앞서 얻은 직교 성분을 빼고 정규화한다.",
      "각 초기 span을 보존하는 정규직교 벡터열",
      "모든 벡터가 원래와 같은 방향인 정규직교열",
      "항상 고유벡터들"
    ],
    "en": [
      "What does the Gram–Schmidt process produce from a linearly independent sequence of vectors?",
      "Subtract the previously obtained orthogonal components and normalize.",
      "An orthonormal sequence preserving each initial span",
      "An orthonormal sequence in which every vector has its original direction",
      "Always a sequence of eigenvectors"
    ]
  },
  "la.inner.inner.norm": {
    "source": [
      "표준 내적 ℝ³에서 (2,−3,6)의 노름은?",
      "√(4+9+36)=7이다."
    ],
    "en": [
      "What is the norm of \\((2,-3,6)\\) in \\(\\mathbb R^3\\) with its standard inner product?",
      "\\(\\sqrt{4+9+36}=7\\)."
    ]
  },
  "la.inner.inner.orthbasis": {
    "source": [
      "정규직교기저 e₁,…,eₙ인 실수 내적공간에서 v의 eᵢ 방향 좌표는?",
      "내적을 취하면 다른 기저 성분들이 사라진다.",
      "⟨v,eᵢ⟩",
      "‖v‖ 항상",
      "⟨eᵢ,eᵢ⟩ 항상"
    ],
    "en": [
      "In a real inner product space with orthonormal basis \\(e_1,\\ldots,e_n\\), what is the coordinate of \\(v\\) along \\(e_i\\)?",
      "Taking the inner product eliminates all other basis components.",
      "\\(\\langle v,e_i\\rangle\\)",
      "Always \\(\\|v\\|\\)",
      "Always \\(\\langle e_i,e_i\\rangle\\)"
    ]
  },
  "la.inner.inner.distance": {
    "source": [
      "표준 내적 ℝ²에서 (3,4)와 x축 사이의 거리는?",
      "직교사영은 (3,0)이고 차의 노름은 4이다."
    ],
    "en": [
      "What is the distance from \\((3,4)\\) to the \\(x\\)-axis in \\(\\mathbb R^2\\) with the standard inner product?",
      "The orthogonal projection is \\((3,0)\\), and the norm of the difference is four."
    ]
  },
  "la.inner.inner.parallelogram": {
    "source": [
      "내적에서 유도된 노름이 항상 만족하는 항등식은?",
      "두 제곱노름을 내적으로 전개하면 교차항이 상쇄된다.",
      "‖u+v‖²+‖u−v‖²=2‖u‖²+2‖v‖²",
      "‖u+v‖=‖u‖+‖v‖ 항상",
      "‖u−v‖²=‖u‖²−‖v‖² 항상"
    ],
    "en": [
      "Which identity is satisfied by every norm induced by an inner product?",
      "Expanding the squared norms using the inner product cancels the cross terms.",
      "\\(\\|u+v\\|^2+\\|u-v\\|^2=2\\|u\\|^2+2\\|v\\|^2\\)",
      "Always \\(\\|u+v\\|=\\|u\\|+\\|v\\|\\)",
      "Always \\(\\|u-v\\|^2=\\|u\\|^2-\\|v\\|^2\\)"
    ]
  },
  "la.inner.inner.orthset": {
    "source": [
      "영벡터를 포함하지 않는 유한 직교집합은?",
      "선형결합이 0일 때 각 벡터와 내적하여 해당 계수가 0임을 얻는다.",
      "선형독립이다",
      "항상 기저이다",
      "항상 선형종속이다"
    ],
    "en": [
      "What is true of a finite orthogonal set containing no zero vector?",
      "Taking the inner product of a vanishing linear combination with each vector shows that its coefficient is zero.",
      "It is linearly independent.",
      "It is always a basis.",
      "It is always linearly dependent."
    ]
  },
  "la.inner.inner.double": {
    "source": [
      "유한 차원 내적공간의 부분공간 U에 대해 (U⊥)⊥는?",
      "V=U⊕U⊥의 직교분해를 적용한다.",
      "U",
      "항상 {0}",
      "항상 V"
    ],
    "en": [
      "For a subspace \\(U\\) of a finite-dimensional inner product space \\(V\\), what is \\((U^\\perp)^\\perp\\)?",
      "Use the orthogonal decomposition \\(V=U\\oplus U^\\perp\\).",
      "\\(U\\)",
      "Always \\(\\{0\\}\\)",
      "Always \\(V\\)"
    ]
  },
  "la.inner.operators.normal": {
    "source": [
      "복소 유한 차원 내적공간의 normal operator에 대한 spectral theorem은?",
      "normal operator는 unitary diagonalizable이다.",
      "정규직교 고유기저가 존재한다",
      "모든 고유값이 실수이다",
      "항상 자기수반이다"
    ],
    "en": [
      "What does the spectral theorem state for a normal operator on a finite-dimensional complex inner product space?",
      "A normal operator is unitarily diagonalizable.",
      "There exists an orthonormal basis of eigenvectors.",
      "All eigenvalues are real.",
      "The operator is always self-adjoint."
    ]
  },
  "la.inner.operators.hermitian": {
    "source": [
      "복소 Hermitian 행렬의 모든 고유값은?",
      "Av=λv일 때 ⟨Av,v⟩가 실수임을 이용한다.",
      "실수이다",
      "순허수이다",
      "양수이다"
    ],
    "en": [
      "What is true of every eigenvalue of a complex Hermitian matrix?",
      "If \\(Av=\\lambda v\\), use the fact that \\(\\langle Av,v\\rangle\\) is real.",
      "It is real.",
      "It is purely imaginary.",
      "It is positive."
    ]
  },
  "la.inner.operators.unitary": {
    "source": [
      "unitary 행렬의 모든 고유값의 절댓값은?",
      "고유벡터의 노름이 unitary 변환으로 보존된다."
    ],
    "en": [
      "What is the absolute value of every eigenvalue of a unitary matrix?",
      "A unitary transformation preserves the norm of an eigenvector."
    ]
  },
  "la.inner.operators.positive": {
    "source": [
      "복소 에르미트 행렬이 양의 정부호일 필요충분조건은?",
      "정규직교 고유기저에서 이차형식은 ∑ᵢ λᵢ|zᵢ|²이므로 모든 고유값이 양수일 때, 그리고 그때에만 양의 정부호이다.",
      "모든 고유값이 양수이다",
      "행렬식이 양수이기만 하다",
      "trace가 양수이기만 하다"
    ],
    "en": [
      "Which condition is necessary and sufficient for a complex Hermitian matrix to be positive definite?",
      "In an orthonormal eigenbasis the form is \\(\\sum_i\\lambda_i|z_i|^2\\), so it is positive definite exactly when every eigenvalue is positive.",
      "All its eigenvalues are positive.",
      "It suffices that its determinant is positive.",
      "It suffices that its trace is positive."
    ]
  },
  "la.inner.operators.adjoint": {
    "source": [
      "유한 차원 실수 내적공간의 정규직교기저에서 T의 adjoint 행렬은?",
      "⟨Tx,y⟩=⟨x,T*y⟩를 행렬로 쓰면 transpose가 된다.",
      "T 행렬의 전치",
      "T 행렬의 역행렬 항상",
      "T 행렬의 음수"
    ],
    "en": [
      "In an orthonormal basis of a finite-dimensional real inner product space, what is the matrix of the adjoint of \\(T\\)?",
      "Writing \\(\\langle Tx,y\\rangle=\\langle x,T^*y\\rangle\\) in matrix form gives the transpose.",
      "The transpose of the matrix of \\(T\\)",
      "Always its inverse",
      "Its negative"
    ]
  },
  "la.inner.operators.normaltest": {
    "source": [
      "복소 내적공간에서 T가 normal이라는 정의는?",
      "자기수반성보다 약한 교환 조건이다.",
      "TT*=T*T",
      "T*=T 항상",
      "T²=T"
    ],
    "en": [
      "What is the defining condition for a normal operator \\(T\\) on a complex inner product space?",
      "This commutation condition is weaker than self-adjointness.",
      "\\(TT^*=T^*T\\)",
      "Always \\(T^*=T\\)",
      "\\(T^2=T\\)"
    ]
  },
  "la.inner.operators.nilnormal": {
    "source": [
      "복소 유한 차원 내적공간의 nilpotent normal operator는?",
      "normal이므로 unitary diagonalizable이며 nilpotent의 고유값은 모두 0이다.",
      "영사상이다",
      "항상 비영이다",
      "항상 가역이다"
    ],
    "en": [
      "What is true of a nilpotent normal operator on a finite-dimensional complex inner product space?",
      "It is unitarily diagonalizable by normality, and nilpotence forces every eigenvalue to be zero.",
      "It is the zero operator.",
      "It is always nonzero.",
      "It is always invertible."
    ]
  },
  "la.inner.operators.selfadjoint": {
    "source": [
      "자기수반 연산자의 서로 다른 고유값에 대응하는 고유벡터들은?",
      "자기수반성에서 (λ−μ)⟨v,w⟩=0을 얻는다.",
      "서로 직교한다",
      "반드시 같은 벡터이다",
      "반드시 길이가 1이다"
    ],
    "en": [
      "What is true of eigenvectors of a self-adjoint operator corresponding to distinct eigenvalues?",
      "Self-adjointness gives \\((\\lambda-\\mu)\\langle v,w\\rangle=0\\).",
      "They are orthogonal.",
      "They must be the same vector.",
      "They must have norm one."
    ]
  },
  "la.inner.operators.unitadj": {
    "source": [
      "유한 차원 복소 내적공간의 unitary operator U의 adjoint는?",
      "U*U=UU*=I이다.",
      "U⁻¹",
      "항상 U",
      "항상 −U"
    ],
    "en": [
      "What is the adjoint of a unitary operator \\(U\\) on a finite-dimensional complex inner product space?",
      "\\(U^*U=UU^*=I\\).",
      "\\(U^{-1}\\)",
      "Always \\(U\\)",
      "Always \\(-U\\)"
    ]
  },
  "la.inner.operators.normeig": {
    "source": [
      "복소 유한 차원 내적공간에서 normal operator의 operator norm은?",
      "정규직교 고유기저에서 대각행렬의 norm을 계산한다.",
      "고유값 절댓값들의 최댓값",
      "고유값들의 합",
      "항상 행렬식의 절댓값"
    ],
    "en": [
      "What is the operator norm of a normal operator on a finite-dimensional complex inner product space?",
      "Compute the norm of the diagonal matrix in an orthonormal eigenbasis.",
      "The maximum absolute value of its eigenvalues",
      "The sum of its eigenvalues",
      "Always the absolute value of its determinant"
    ]
  },
  "ra.sequence.seq.monotone": {
    "source": [
      "위로 유계인 단조 증가 실수 수열은?",
      "완비성으로 supremum이 존재하며 그것이 극한이다.",
      "유한한 극한으로 수렴한다",
      "항상 발산한다",
      "항상 상수이다"
    ],
    "en": [
      "What is true of a nondecreasing real sequence bounded above?",
      "By completeness its supremum exists and is its limit.",
      "It converges to a finite limit.",
      "It always diverges.",
      "It is always constant."
    ]
  },
  "ra.sequence.seq.cauchy": {
    "source": [
      "실수 수열의 수렴성과 Cauchy 성질의 관계는?",
      "ℝ은 완비 거리공간이다.",
      "서로 동치이다",
      "Cauchy이면 반드시 발산한다",
      "유계성과 동치이다"
    ],
    "en": [
      "How are convergence and the Cauchy property related for a real sequence?",
      "The real numbers form a complete metric space.",
      "They are equivalent.",
      "A Cauchy sequence must diverge.",
      "Both are equivalent to boundedness."
    ]
  },
  "ra.sequence.seq.limsup": {
    "source": [
      "aₙ=(−1)ⁿ+1/n의 limsup과 liminf를 순서대로 입력하라.",
      "짝수 부분수열은 1, 홀수 부분수열은 −1로 수렴한다."
    ],
    "en": [
      "Find the limit superior and limit inferior, in that order, of \\(a_n=(-1)^n+1/n\\).",
      "The even subsequence converges to \\(1\\) and the odd subsequence to \\(-1\\)."
    ]
  },
  "ra.sequence.seq.subsequence": {
    "source": [
      "유계 실수 수열이 반드시 갖는 것은?",
      "Bolzano–Weierstrass 정리이다.",
      "수렴하는 부분수열",
      "전체 수열의 극한",
      "유일한 부분수열 극한"
    ],
    "en": [
      "What must every bounded real sequence have?",
      "This is the Bolzano–Weierstrass theorem.",
      "A convergent subsequence",
      "A limit of the entire sequence",
      "A unique subsequential limit"
    ]
  },
  "ra.sequence.seq.sup": {
    "source": [
      "집합 {1−1/n : n≥1}의 supremum은?",
      "모든 원소가 1보다 작고 1에 임의로 가까워진다."
    ],
    "en": [
      "What is the supremum of \\(\\{1-1/n:n\\ge1\\}\\)?",
      "Every element is less than \\(1\\), and the elements approach \\(1\\) arbitrarily closely."
    ]
  },
  "ra.sequence.seq.bounded-below": {
    "source": [
      "아래로 유계인 단조 감소 실수수열의 극한은 무엇인가?",
      "완비성에 의해 하한들의 최대값이 존재하고 단조성으로 그 값에 수렴한다.",
      "수열 값들의 infimum",
      "수열 값들의 supremum 항상",
      "항상 0"
    ],
    "en": [
      "What is the limit of a nonincreasing real sequence bounded below?",
      "Completeness gives a greatest lower bound, and monotonicity implies convergence to it.",
      "The infimum of its terms",
      "Always the supremum of its terms",
      "Always zero"
    ]
  },
  "ra.sequence.seq.recursive": {
    "source": [
      "a₁=1, aₙ₊₁=(aₙ+2)/2로 정의된 수열의 극한을 입력하라.",
      "2−aₙ=2⁻⁽ⁿ⁻¹⁾이므로 차이는 0으로 간다."
    ],
    "en": [
      "Find the limit of the sequence defined by \\(a_1=1,\\ a_{n+1}=(a_n+2)/2\\).",
      "Since \\(2-a_n=2^{-(n-1)}\\), the difference tends to zero."
    ]
  },
  "ra.sequence.seq.squeeze": {
    "source": [
      "모든 n에 대해 −1/n≤aₙ≤2/n이면 aₙ의 극한은?",
      "양쪽 경계의 극한이 0이므로 squeeze theorem을 적용한다."
    ],
    "en": [
      "If \\(-1/n\\le a_n\\le2/n\\) for every \\(n\\ge1\\), what is the limit of \\(a_n\\)?",
      "Both bounds converge to zero, so apply the squeeze theorem."
    ]
  },
  "ra.sequence.seq.subseq-limit": {
    "source": [
      "실수수열의 두 부분수열이 서로 다른 유한한 극한을 가지면?",
      "수렴하는 수열의 모든 부분수열은 같은 극한을 갖는다.",
      "원래 수열은 수렴하지 않는다",
      "원래 수열은 두 극한의 평균으로 수렴한다",
      "원래 수열은 반드시 유계이다"
    ],
    "en": [
      "If two subsequences of a real sequence have distinct finite limits, what follows?",
      "All subsequences of a convergent sequence have the same limit.",
      "The original sequence does not converge.",
      "The original sequence converges to the average of the two limits.",
      "The original sequence must be bounded."
    ]
  },
  "ra.sequence.seq.liminf": {
    "source": [
      "유계 실수수열에서 liminf aₙ=limsup aₙ이면?",
      "tail infimum과 tail supremum 사이에 aₙ이 놓인다.",
      "수열은 그 공통값으로 수렴한다",
      "수열은 반드시 단조이다",
      "수열은 반드시 상수이다"
    ],
    "en": [
      "If a bounded real sequence satisfies \\(\\liminf a_n=\\limsup a_n\\), what follows?",
      "The terms of each tail lie between its infimum and supremum.",
      "The sequence converges to their common value.",
      "The sequence must be monotone.",
      "The sequence must be constant."
    ]
  },
  "ra.sequence.seq.arch": {
    "source": [
      "Archimedean 성질에 의해 양의 실수 ε에 대해 항상 가능한 것은?",
      "n>1/ε인 자연수를 선택하면 된다.",
      "1/n<ε인 양의 정수 n을 선택",
      "n<ε인 양의 정수 n을 선택",
      "nε<1인 양의 정수 n을 선택"
    ],
    "en": [
      "By the Archimedean property, what can always be done for a positive real number \\(\\varepsilon\\)?",
      "Choose a positive integer \\(n>1/\\varepsilon\\).",
      "Choose a positive integer \\(n\\) with \\(1/n<\\varepsilon\\).",
      "Choose a positive integer \\(n\\) with \\(n<\\varepsilon\\).",
      "Choose a positive integer \\(n\\) with \\(n\\varepsilon<1\\)."
    ]
  },
  "ra.sequence.series.series": {
    "source": [
      "급수 Σₙ≥1 1/(n(n+1))의 합을 입력하라.",
      "1/n−1/(n+1)의 망원급수이다."
    ],
    "en": [
      "Find the sum of \\(\\sum_{n\\ge1}\\frac1{n(n+1)}\\).",
      "It is the telescoping series with terms \\(1/n-1/(n+1)\\)."
    ]
  },
  "ra.sequence.series.necessary": {
    "source": [
      "실수 급수 Σaₙ이 수렴하면 반드시 참인 것은?",
      "부분합 수열의 연속된 두 항의 차이는 0으로 간다.",
      "aₙ→0",
      "Σ|aₙ|가 수렴한다",
      "aₙ이 결국 모두 0이다"
    ],
    "en": [
      "If a real series \\(\\sum a_n\\) converges, what must hold?",
      "The difference of two consecutive partial sums tends to zero.",
      "\\(a_n\\to0\\)",
      "\\(\\sum|a_n|\\) converges.",
      "The terms \\(a_n\\) are eventually all zero."
    ]
  },
  "ra.sequence.series.alternating": {
    "source": [
      "Σₙ≥1 (−1)ⁿ⁻¹/n에 대해 옳은 것은?",
      "교대급수 판정법으로 수렴하지만 조화급수는 발산한다.",
      "조건수렴한다",
      "절대수렴한다",
      "발산한다"
    ],
    "en": [
      "Which statement is true of \\(\\sum_{n\\ge1}(-1)^{n-1}/n\\)?",
      "It converges by the alternating series test, whereas the harmonic series diverges.",
      "It converges conditionally.",
      "It converges absolutely.",
      "It diverges."
    ]
  },
  "ra.sequence.series.ratio": {
    "source": [
      "양의 항 급수에서 aₙ₊₁/aₙ→1이면 비율판정법의 결론은?",
      "1/n과 1/n²가 각각 발산·수렴하는 예이다.",
      "수렴 여부를 결정하지 못한다",
      "항상 수렴한다",
      "항상 발산한다"
    ],
    "en": [
      "If \\(a_{n+1}/a_n\\to1\\) for a series with positive terms, what does the ratio test conclude?",
      "The series with terms \\(1/n\\) and \\(1/n^2\\) diverges and converges, respectively.",
      "It is inconclusive.",
      "The series always converges.",
      "The series always diverges."
    ]
  },
  "ra.sequence.series.geometric": {
    "source": [
      "Σₙ≥0 (−1/3)ⁿ의 합을 입력하라.",
      "기하급수 합 1/(1+1/3)=3/4이다."
    ],
    "en": [
      "Find the sum of \\(\\sum_{n\\ge0}(-1/3)^n\\).",
      "The geometric series sums to \\(1/(1+1/3)=3/4\\)."
    ]
  },
  "ra.sequence.series.p": {
    "source": [
      "실수 p에 대해 Σₙ≥1 1/nᵖ가 수렴할 필요충분조건은?",
      "적분판정법 또는 condensation으로 얻는다.",
      "p>1",
      "p≥1",
      "p>0"
    ],
    "en": [
      "For real \\(p\\), when does \\(\\sum_{n\\ge1}1/n^p\\) converge?",
      "Use the integral test or the condensation test.",
      "\\(p>1\\)",
      "\\(p\\ge1\\)",
      "\\(p>0\\)"
    ]
  },
  "ra.sequence.series.comparison": {
    "source": [
      "0≤aₙ≤bₙ이고 Σbₙ이 수렴하면?",
      "비음 부분합의 단조성과 위로 유계임을 이용한다.",
      "Σaₙ도 수렴한다",
      "Σaₙ은 반드시 발산한다",
      "Σaₙ=Σbₙ 항상"
    ],
    "en": [
      "If \\(0\\le a_n\\le b_n\\) and \\(\\sum b_n\\) converges, what follows?",
      "The partial sums of the nonnegative terms are nondecreasing and bounded above.",
      "\\(\\sum a_n\\) also converges.",
      "\\(\\sum a_n\\) must diverge.",
      "Always \\(\\sum a_n=\\sum b_n\\)"
    ]
  },
  "ra.sequence.series.root": {
    "source": [
      "limsup |aₙ|^(1/n)<1이면 급수 Σaₙ은?",
      "root test에 의해 충분히 큰 n에서 기하급수로 지배된다.",
      "절대수렴한다",
      "반드시 조건수렴한다",
      "반드시 발산한다"
    ],
    "en": [
      "If \\(\\limsup_{n\\to\\infty}|a_n|^{1/n}<1\\), what is true of \\(\\sum a_n\\)?",
      "By the root test, the terms are eventually dominated in absolute value by a geometric sequence.",
      "It converges absolutely.",
      "It must converge conditionally.",
      "It must diverge."
    ]
  },
  "ra.sequence.series.condense": {
    "source": [
      "양의 단조 감소 수열 aₙ에 대해 Cauchy condensation test는?",
      "2ᵏ부터 2ᵏ⁺¹−1까지의 항을 단조성으로 묶는다.",
      "Σaₙ과 Σ₂ᵏa_(2ᵏ)의 수렴성이 동치이다",
      "Σaₙ과 Σa_(2ᵏ)의 수렴성이 항상 동치이다",
      "Σaₙ은 항상 발산한다"
    ],
    "en": [
      "What does the Cauchy condensation test state for a positive nonincreasing sequence \\(a_n\\)?",
      "Group the terms with indices from \\(2^k\\) to \\(2^{k+1}-1\\) using monotonicity.",
      "\\(\\sum a_n\\) converges if and only if \\(\\sum 2^ka_{2^k}\\) converges.",
      "\\(\\sum a_n\\) always converges if and only if \\(\\sum a_{2^k}\\) converges.",
      "\\(\\sum a_n\\) always diverges."
    ]
  },
  "ra.sequence.series.rearrange": {
    "source": [
      "절대수렴하는 실수 급수의 임의의 재배열은?",
      "절대수렴으로 유한 집합 바깥의 항들의 절댓값 합을 임의로 작게 할 수 있다.",
      "원래 급수와 같은 합으로 수렴한다",
      "반드시 다른 합으로 수렴한다",
      "발산할 수 있다"
    ],
    "en": [
      "What is true of any rearrangement of an absolutely convergent real series?",
      "Absolute convergence makes the sum of absolute values outside a sufficiently large finite set arbitrarily small.",
      "It converges to the same sum as the original series.",
      "It must converge to a different sum.",
      "It may diverge."
    ]
  },
  "ra.sequence.series.telescope": {
    "source": [
      "Σₙ≥1 (1/n−1/(n+2))의 합은?",
      "부분합은 1+1/2−1/(N+1)−1/(N+2)이다."
    ],
    "en": [
      "Find the sum of \\(\\sum_{n\\ge1}(1/n-1/(n+2))\\).",
      "The partial sum is \\(1+1/2-1/(N+1)-1/(N+2)\\)."
    ]
  },
  "ra.sequence.series.harmonic-block": {
    "source": [
      "Σ_(n≥2) 1/(n log n)의 수렴 여부는?",
      "integral test에서 log log x가 무한히 증가한다.",
      "발산",
      "절대수렴",
      "조건수렴"
    ],
    "en": [
      "Does \\(\\sum_{n\\ge2}1/(n\\log n)\\) converge?",
      "For the integral test, \\(\\log\\log x\\) increases without bound.",
      "It diverges.",
      "It converges absolutely.",
      "It converges conditionally."
    ]
  },
  "ra.sequence.series.power-sum": {
    "source": [
      "Σ_(n≥1) 2^(-n)의 합은?",
      "첫 항 1/2, 공비 1/2이다."
    ],
    "en": [
      "Find the sum of \\(\\sum_{n\\ge1}2^{-n}\\).",
      "The first term and the common ratio are both \\(1/2\\)."
    ]
  },
  "ra.sequence.series.ratio-fast": {
    "source": [
      "Σ_(n≥1) n!/n^n은?",
      "항 비율 (n/(n+1))^n→e⁻¹이다.",
      "수렴",
      "발산",
      "항이 0으로 가지 않음"
    ],
    "en": [
      "What is true of \\(\\sum_{n\\ge1}n!/n^n\\)?",
      "The ratio of successive terms is \\((n/(n+1))^n\\to e^{-1}\\).",
      "It converges.",
      "It diverges.",
      "Its terms do not tend to zero."
    ]
  },
  "ra.sequence.series.conditional": {
    "source": [
      "실수 급수 Σa_n이 조건수렴하면 양수 항들의 합과 음수 항들의 합은?",
      "둘 중 하나라도 유한하면 절대수렴한다.",
      "각각 +∞,−∞",
      "둘 다 유한",
      "양수 항의 합만 유한"
    ],
    "en": [
      "If a real series \\(\\sum a_n\\) converges conditionally, what are the sums of its positive and negative terms?",
      "If either sum were finite, the series would converge absolutely.",
      "\\(+\\infty\\) and \\(-\\infty\\), respectively",
      "Both are finite.",
      "Only the sum of the positive terms is finite."
    ]
  },
  "ra.sequence.series.alternating-error": {
    "source": [
      "decreasing positive a_n→0에서 교대급수의 N번째 부분합 오차 절댓값은?",
      "교대급수 remainder estimate이다.",
      "a_(N+1) 이하",
      "항상 a_N+a_(N+1) 이상",
      "항상 0"
    ],
    "en": [
      "For a positive nonincreasing sequence \\(a_n\\to0\\), what is the absolute error of the \\(N\\)th partial sum of the associated alternating series?",
      "This is the alternating series remainder estimate.",
      "At most \\(a_{N+1}\\)",
      "Always at least \\(a_N+a_{N+1}\\)",
      "Always zero"
    ]
  },
  "ra.continuity.continuity.epsilon": {
    "source": [
      "f가 실수 a에서 연속이라는 조건은?",
      "epsilon–delta 연속성의 정의이다.",
      "모든 ε>0에 대해 적절한 δ>0가 있어 |x−a|<δ이면 |f(x)−f(a)|<ε",
      "어떤 ε 하나에 대해서만 위 조건 성립",
      "f가 a에서 반드시 미분가능"
    ],
    "en": [
      "What does it mean for a function \\(f\\) to be continuous at a real number \\(a\\)?",
      "This is the epsilon–delta definition of continuity.",
      "For every \\(\\varepsilon>0\\), there exists \\(\\delta>0\\) such that \\(|x-a|<\\delta\\) implies \\(|f(x)-f(a)|<\\varepsilon\\).",
      "The condition holds for just one value of \\(\\varepsilon\\).",
      "The function must be differentiable at \\(a\\)."
    ]
  },
  "ra.continuity.continuity.heine": {
    "source": [
      "닫힌 유계 구간에서 연속인 실수값 함수는?",
      "Heine–Cantor 정리이다. √x는 [0,1]에서 Lipschitz가 아니다.",
      "균등연속이다",
      "반드시 Lipschitz 연속이다",
      "반드시 미분가능이다"
    ],
    "en": [
      "What is true of a continuous real-valued function on a closed bounded interval?",
      "This is the Heine–Cantor theorem. The function \\(\\sqrt{x}\\) is not Lipschitz on \\([0,1]\\).",
      "It is uniformly continuous.",
      "It must be Lipschitz continuous.",
      "It must be differentiable."
    ]
  },
  "ra.continuity.continuity.sqrt": {
    "source": [
      "f(x)=√x는 [0,1]에서 어떤가?",
      "|√x−√y|≤√|x−y|이고 |√x−0|/x=1/√x는 무한히 커진다.",
      "균등연속이지만 Lipschitz 연속은 아니다",
      "불연속이다",
      "Lipschitz 상수 1을 가진다"
    ],
    "en": [
      "What is true of \\(f(x)=\\sqrt{x}\\) on \\([0,1]\\)?",
      "We have \\(|\\sqrt{x}-\\sqrt{y}|\\le\\sqrt{|x-y|}\\), but \\(|\\sqrt{x}-0|/x=1/\\sqrt{x}\\) grows without bound as \\(x\\to0^+\\).",
      "It is uniformly continuous but not Lipschitz continuous.",
      "It is discontinuous.",
      "It has Lipschitz constant \\(1\\)."
    ]
  },
  "ra.continuity.continuity.uniformfail": {
    "source": [
      "f(x)=1/x가 (0,1)에서 균등연속이 아닌 이유를 보여주는 수열 쌍은?",
      "입력 차이는 0으로 가지만 함수값 차이는 항상 1이다.",
      "xₙ=1/n, yₙ=1/(n+1), n≥2",
      "xₙ=yₙ=1/2",
      "xₙ=1/2, yₙ=1/3 항상"
    ],
    "en": [
      "Which pair of sequences shows that \\(f(x)=1/x\\) is not uniformly continuous on \\((0,1)\\)?",
      "The difference of the inputs tends to zero, but that of the outputs is always one.",
      "\\(x_n=1/n,\\ y_n=1/(n+1),\\ n\\ge2\\)",
      "\\(x_n=y_n=1/2\\)",
      "Always \\(x_n=1/2,\\ y_n=1/3\\)"
    ]
  },
  "ra.continuity.continuity.ivt": {
    "source": [
      "연속함수 f:[0,1]→ℝ에 대해 f(0)<0<f(1)이면?",
      "중간값 정리는 존재성만 보장한다.",
      "어떤 c∈(0,1)에서 f(c)=0",
      "영점이 정확히 하나 존재한다",
      "f가 반드시 증가한다"
    ],
    "en": [
      "If \\(f:[0,1]\\to\\mathbb R\\) is continuous and \\(f(0)<0<f(1)\\), what follows?",
      "The intermediate value theorem guarantees existence, not uniqueness.",
      "There is \\(c\\in(0,1)\\) with \\(f(c)=0\\).",
      "There is exactly one zero.",
      "The function must be increasing."
    ]
  },
  "ra.continuity.continuity.differentiable": {
    "source": [
      "실함수가 한 점에서 미분가능하면 그 점에서?",
      "f(a+h)−f(a)=h·차분몫이 0으로 간다.",
      "연속이다",
      "반드시 도함수가 연속이다",
      "반드시 극값을 가진다"
    ],
    "en": [
      "If a real function is differentiable at a point, what is true at that point?",
      "The difference \\(f(a+h)-f(a)\\) equals \\(h\\) times the difference quotient, and tends to zero.",
      "It is continuous.",
      "Its derivative must be continuous.",
      "It must have a local extremum."
    ]
  },
  "ra.continuity.continuity.compose": {
    "source": [
      "연속함수 f,g의 합성 g∘f가 정의될 때?",
      "연속함수의 합성은 연속이다.",
      "연속이다",
      "반드시 단사이다",
      "반드시 Lipschitz 연속이다"
    ],
    "en": [
      "What is true of the composition \\(g\\circ f\\) of continuous functions whenever it is defined?",
      "A composition of continuous functions is continuous.",
      "It is continuous.",
      "It must be injective.",
      "It must be Lipschitz continuous."
    ]
  },
  "ra.continuity.continuity.sequence": {
    "source": [
      "거리공간 사이 함수 f의 점 a에서 연속성과 동치인 것은?",
      "거리공간에서는 epsilon–delta 판정과 수열 판정이 동치이다.",
      "모든 xₙ→a에 대해 f(xₙ)→f(a)",
      "어떤 수열 하나에서만 f(xₙ)→f(a)",
      "f가 반드시 유계이다"
    ],
    "en": [
      "What is equivalent to continuity of a map \\(f\\) between metric spaces at \\(a\\)?",
      "In metric spaces, the epsilon–delta and sequential criteria are equivalent.",
      "For every sequence \\(x_n\\to a\\), we have \\(f(x_n)\\to f(a)\\).",
      "The convergence \\(f(x_n)\\to f(a)\\) holds for just one sequence.",
      "The function must be bounded."
    ]
  },
  "ra.continuity.continuity.extension": {
    "source": [
      "균등연속 함수 f:(0,1)→ℝ에 대해?",
      "끝점으로 가는 수열의 상이 Cauchy이고 ℝ이 완비이므로 극한이 존재하고 유일하다.",
      "[0,1]로 유일하게 연속 확장할 수 있다",
      "끝점에서 극한이 존재할 수 없다",
      "반드시 상수이다"
    ],
    "en": [
      "What is true of a uniformly continuous function \\(f:(0,1)\\to\\mathbb R\\)?",
      "Sequences approaching the endpoints map to Cauchy sequences. Completeness of \\(\\mathbb R\\) gives unique endpoint limits.",
      "It has a unique continuous extension to \\([0,1]\\).",
      "It cannot have limits at the endpoints.",
      "It must be constant."
    ]
  },
  "ra.continuity.continuity.lipschitz": {
    "source": [
      "Lipschitz 함수에 대해 반드시 참인 것은?",
      "|f(x)−f(y)|≤L|x−y|에서 δ를 선택한다.",
      "균등연속이다",
      "항상 미분가능이다",
      "항상 유계이다"
    ],
    "en": [
      "What must hold for a Lipschitz function?",
      "Choose \\(\\delta\\) using \\(|f(x)-f(y)|\\le L|x-y|\\).",
      "It is uniformly continuous.",
      "It is always differentiable.",
      "It is always bounded."
    ]
  },
  "ra.continuity.continuity.extreme": {
    "source": [
      "연속함수 f:[−1,1]→ℝ, f(x)=x²−2x의 최댓값은?",
      "f는 이 구간에서 감소하고 x=−1에서 3이다."
    ],
    "en": [
      "Find the maximum of \\(f(x)=x^2-2x\\) on \\([-1,1]\\).",
      "The function is decreasing on this interval and takes the value \\(3\\) at \\(x=-1\\)."
    ]
  },
  "ra.continuity.continuity.counter": {
    "source": [
      "열린 구간의 연속함수가 반드시 최대값을 갖지 않음을 보이는 예는?",
      "첫 함수의 supremum 1은 정의역에 포함된 점에서 달성되지 않는다.",
      "f(x)=x, x∈(0,1)",
      "f(x)=0, x∈(0,1)",
      "f(x)=−x², x∈(−1,1)"
    ],
    "en": [
      "Which example shows that a continuous function on an open interval need not attain a maximum?",
      "The supremum \\(1\\) of the first function is not attained at any point of its domain.",
      "\\(f(x)=x,\\ x\\in(0,1)\\)",
      "\\(f(x)=0,\\ x\\in(0,1)\\)",
      "\\(f(x)=-x^2,\\ x\\in(-1,1)\\)"
    ]
  },
  "ra.continuity.derivative.differentiable": {
    "source": [
      "실함수가 한 점에서 미분가능하면 그 점에서?",
      "f(a+h)−f(a)=h·차분몫이 0으로 간다.",
      "연속이다",
      "반드시 도함수가 연속이다",
      "반드시 극값을 가진다"
    ],
    "en": [
      "If a real function is differentiable at a point, what is true at that point?",
      "The difference \\(f(a+h)-f(a)\\) equals \\(h\\) times the difference quotient, and tends to zero.",
      "It is continuous.",
      "Its derivative must be continuous.",
      "It must have a local extremum."
    ]
  },
  "ra.continuity.derivative.mvt": {
    "source": [
      "a<b이고 실함수 f가 [a,b]에서 연속이고 (a,b)에서 미분가능하면 어떤 c∈(a,b)에 대해?",
      "평균값 정리이다.",
      "f′(c)=(f(b)−f(a))/(b−a)",
      "f′(c)=f(a)+f(b)",
      "f(c)=0 항상"
    ],
    "en": [
      "Let \\(a<b\\), and suppose \\(f\\) is continuous on \\([a,b]\\) and differentiable on \\((a,b)\\). What holds for some \\(c\\in(a,b)\\)?",
      "This is the mean value theorem.",
      "\\(f'(c)=\\frac{f(b)-f(a)}{b-a}\\)",
      "\\(f'(c)=f(a)+f(b)\\)",
      "Always \\(f(c)=0\\)"
    ]
  },
  "ra.continuity.derivative.rolle": {
    "source": [
      "Rolle 정리에서 추가로 필요한 조건은?",
      "평균값 정리의 기울기를 0으로 만드는 조건이다.",
      "f(a)=f(b)",
      "f(a)=0만",
      "f′(a)=f′(b)"
    ],
    "en": [
      "What additional hypothesis is required for Rolle's theorem?",
      "It makes the secant slope in the mean value theorem equal to zero.",
      "\\(f(a)=f(b)\\)",
      "Only \\(f(a)=0\\)",
      "\\(f'(a)=f'(b)\\)"
    ]
  },
  "ra.continuity.derivative.zero-deriv": {
    "source": [
      "구간에서 미분가능한 f가 모든 점에서 f′=0이면?",
      "임의의 두 점 사이에서 평균값 정리를 적용한다.",
      "상수이다",
      "반드시 0이다",
      "반드시 엄밀히 증가한다"
    ],
    "en": [
      "If \\(f\\) is differentiable on an interval and \\(f'=0\\) everywhere, what follows?",
      "Apply the mean value theorem between any two points.",
      "It is constant.",
      "It must be zero.",
      "It must be strictly increasing."
    ]
  },
  "ra.continuity.derivative.deriv-counter": {
    "source": [
      "f(x)=|x|에 대해 x=0에서?",
      "좌우 차분몫은 각각 −1,1이다.",
      "연속이지만 미분가능하지 않다",
      "미분가능하지만 불연속이다",
      "미분가능하고 도함수가 1이다"
    ],
    "en": [
      "What is true of \\(f(x)=|x|\\) at \\(x=0\\)?",
      "The left and right difference quotients are \\(-1\\) and \\(1\\), respectively.",
      "It is continuous but not differentiable.",
      "It is differentiable but discontinuous.",
      "It is differentiable with derivative \\(1\\)."
    ]
  },
  "ra.continuity.derivative.dar": {
    "source": [
      "구간에서 미분가능한 실함수의 도함수에 대해 Darboux 정리가 보장하는 것은?",
      "도함수는 불연속일 수 있어도 중간값을 건너뛰지 않는다.",
      "중간값 성질",
      "항상 연속성",
      "항상 단조성"
    ],
    "en": [
      "What does Darboux's theorem guarantee about the derivative of a differentiable real function on an interval?",
      "A derivative may be discontinuous, but it cannot skip intermediate values.",
      "The intermediate value property",
      "Continuity in every case",
      "Monotonicity in every case"
    ]
  },
  "ra.continuity.derivative.ferm": {
    "source": [
      "열린 구간의 내부점 c에서 미분가능한 함수가 국소 극값을 가지면?",
      "Fermat의 극값 정리이다.",
      "f′(c)=0",
      "f″(c)>0 항상",
      "f(c)=0"
    ],
    "en": [
      "If a function differentiable at an interior point \\(c\\) of an open interval has a local extremum there, what follows?",
      "This is Fermat's theorem on stationary points.",
      "\\(f'(c)=0\\)",
      "Always \\(f''(c)>0\\)",
      "\\(f(c)=0\\)"
    ]
  },
  "ra.continuity.derivative.stationary": {
    "source": [
      "f′(0)=0이지만 0에서 국소 극값을 갖지 않는 예는?",
      "x³은 원점 양쪽에서 부호가 다르고 엄밀히 증가한다.",
      "f(x)=x³",
      "f(x)=x²",
      "f(x)=−x²"
    ],
    "en": [
      "Which example has \\(f'(0)=0\\) but no local extremum at zero?",
      "The function \\(x^3\\) has opposite signs on either side of zero and is strictly increasing.",
      "\\(f(x)=x^3\\)",
      "\\(f(x)=x^2\\)",
      "\\(f(x)=-x^2\\)"
    ]
  },
  "ra.continuity.derivative.boundedderiv": {
    "source": [
      "구간에서 미분가능한 f가 |f′|≤4를 만족하면?",
      "평균값 정리에 의해 |f(x)−f(y)|≤4|x−y|이다.",
      "Lipschitz 상수 4를 사용할 수 있다",
      "f는 반드시 상수이다",
      "f는 항상 유계이다"
    ],
    "en": [
      "If \\(f\\) is differentiable on an interval and \\(|f'|\\le4\\), what follows?",
      "By the mean value theorem, \\(|f(x)-f(y)|\\le4|x-y|\\).",
      "A Lipschitz constant of \\(4\\) can be used.",
      "The function must be constant.",
      "The function is always bounded."
    ]
  },
  "ra.continuity.derivative.taylor": {
    "source": [
      "f(x)=eˣ의 원점 중심 4차 Taylor 다항식에서 x⁴의 계수는?",
      "계수는 f⁽⁴⁾(0)/4!=1/24이다."
    ],
    "en": [
      "What is the coefficient of \\(x^4\\) in the fourth-degree Taylor polynomial of \\(f(x)=e^x\\) centered at zero?",
      "The coefficient is \\(f^{(4)}(0)/4!=1/24\\)."
    ]
  },
  "ra.continuity.derivative.convex": {
    "source": [
      "열린 구간의 C² 실함수가 f″≥0을 만족하면?",
      "f′이 단조 증가하므로 convexity가 따른다. 일차함수는 엄밀히 볼록하지 않다.",
      "볼록함수이다",
      "반드시 엄밀히 볼록이다",
      "반드시 감소한다"
    ],
    "en": [
      "If a \\(C^2\\) real function on an open interval satisfies \\(f''\\ge0\\), what follows?",
      "The derivative \\(f'\\) is nondecreasing, which gives convexity. Affine functions are not strictly convex.",
      "It is convex.",
      "It must be strictly convex.",
      "It must be decreasing."
    ]
  },
  "ra.uniform.definition": {
    "source": [
      "함수열 fₙ이 f로 균등수렴한다는 뜻은?",
      "균등수렴의 N은 x와 독립적이다.",
      "모든 ε>0에 대해 하나의 N이 존재해 모든 n≥N, 모든 x에 대해 |fₙ(x)−f(x)|<ε",
      "N이 항상 x에 따라 달라져야 한다",
      "모든 함수가 유계이면 자동이다"
    ],
    "en": [
      "What does it mean for a sequence of functions \\(f_n\\) to converge uniformly to \\(f\\)?",
      "The index \\(N\\) in uniform convergence is independent of \\(x\\).",
      "For every \\(\\varepsilon>0\\), there exists one \\(N\\) such that \\(|f_n(x)-f(x)|<\\varepsilon\\) for every \\(n\\ge N\\) and every \\(x\\).",
      "The index \\(N\\) must always depend on \\(x\\).",
      "Boundedness of all the functions automatically suffices."
    ]
  },
  "ra.uniform.continuous": {
    "source": [
      "연속함수열의 균등극한은?",
      "삼각부등식으로 f와 충분히 큰 fₙ을 비교한다.",
      "연속이다",
      "항상 미분가능이다",
      "항상 상수이다"
    ],
    "en": [
      "What is true of the uniform limit of a sequence of continuous functions?",
      "Use the triangle inequality to compare \\(f\\) with a sufficiently late \\(f_n\\).",
      "It is continuous.",
      "It is always differentiable.",
      "It is always constant."
    ]
  },
  "ra.uniform.power": {
    "source": [
      "[0,1]에서 fₙ(x)=xⁿ의 수렴 방식은?",
      "극한은 x<1에서 0, x=1에서 1이므로 불연속이다.",
      "점별수렴하지만 균등수렴하지 않는다",
      "균등수렴한다",
      "어느 점에서도 수렴하지 않는다"
    ],
    "en": [
      "How does \\(f_n(x)=x^n\\) converge on \\([0,1]\\)?",
      "The limit is zero for \\(x<1\\) and one for \\(x=1\\), so it is discontinuous.",
      "It converges pointwise but not uniformly.",
      "It converges uniformly.",
      "It does not converge at any point."
    ]
  },
  "ra.uniform.mtest": {
    "source": [
      "|fₙ(x)|≤Mₙ이고 ΣMₙ<∞이면 Σfₙ은?",
      "Weierstrass M-test이다.",
      "절대 및 균등수렴한다",
      "항상 유한합이다",
      "점별로 반드시 발산한다"
    ],
    "en": [
      "If \\(|f_n(x)|\\le M_n\\) and \\(\\sum M_n<\\infty\\), what follows for \\(\\sum f_n\\)?",
      "This is the Weierstrass M-test.",
      "It converges absolutely and uniformly.",
      "It is always a finite sum.",
      "It must diverge pointwise."
    ]
  },
  "ra.uniform.integral": {
    "source": [
      "[a,b]에서 Riemann 적분 가능한 함수열 fₙ이 f로 균등수렴하면?",
      "균등 오차에 구간 길이를 곱하여 적분 오차를 제한한다.",
      "f는 Riemann 적분 가능하고 적분도 수렴한다",
      "적분은 항상 0으로 수렴한다",
      "f는 반드시 미분가능하다"
    ],
    "en": [
      "If Riemann-integrable functions \\(f_n\\) on \\([a,b]\\) converge uniformly to \\(f\\), what follows?",
      "Bound the integration error by the uniform error times the length of the interval.",
      "The function \\(f\\) is Riemann integrable, and the integrals converge to its integral.",
      "The integrals always converge to zero.",
      "The function \\(f\\) must be differentiable."
    ]
  },
  "ra.uniform.norm": {
    "source": [
      "[0,2]에서 fₙ(x)=x/n과 0 사이의 sup norm 거리는?",
      "최댓값은 x=2에서 얻어진다.",
      "2/n",
      "1/n",
      "0 항상"
    ],
    "en": [
      "On \\([0,2]\\), what is the distance in the supremum norm between \\(f_n(x)=x/n\\) and the zero function?",
      "The maximum is attained at \\(x=2\\).",
      "\\(2/n\\)",
      "\\(1/n\\)",
      "Always zero"
    ]
  },
  "ra.uniform.derivative": {
    "source": [
      "[a,b]에서 C¹ 함수열 fₙ의 도함수들이 균등수렴하고 한 점에서 fₙ이 수렴하면?",
      "수렴이 주어진 점 c에서 fₙ(x)=fₙ(c)+∫_c^x fₙ′(t)dt와 균등수렴을 적용한다.",
      "fₙ은 균등수렴하고 극한을 미분하면 도함수들의 극한이다",
      "fₙ은 항상 상수로 수렴한다",
      "도함수의 극한은 항상 0이다"
    ],
    "en": [
      "Suppose the derivatives of a sequence of \\(C^1\\) functions \\(f_n\\) on \\([a,b]\\) converge uniformly, and \\(f_n\\) converges at one point. What follows?",
      "At the point \\(c\\) of given convergence, use \\(f_n(x)=f_n(c)+\\int_c^x f_n'(t)\\,dt\\) and uniform convergence.",
      "The sequence \\(f_n\\) converges uniformly, and the derivative of its limit is the limit of the derivatives.",
      "The sequence always converges to a constant function.",
      "The limit of the derivatives is always zero."
    ]
  },
  "ra.uniform.counter": {
    "source": [
      "fₙ(x)=sin(nx)/n은 ℝ에서 어떤가?",
      "‖fₙ‖∞≤1/n이나 fₙ′(0)=1이다.",
      "0으로 균등수렴하나 도함수는 0으로 균등수렴하지 않는다",
      "균등수렴하지 않는다",
      "도함수도 0으로 균등수렴한다"
    ],
    "en": [
      "What is true of \\(f_n(x)=\\sin(nx)/n\\) on \\(\\mathbb R\\)?",
      "We have \\(\\|f_n\\|_\\infty\\le1/n\\), but \\(f_n'(0)=1\\).",
      "It converges uniformly to zero, but its derivatives do not converge uniformly to zero.",
      "It does not converge uniformly.",
      "Its derivatives also converge uniformly to zero."
    ]
  },
  "ra.uniform.geometric": {
    "source": [
      "[−1/2,1/2]에서 Σₙ≥0 xⁿ은?",
      "|xⁿ|≤2⁻ⁿ이며 수렴 기하급수로 지배된다.",
      "M-test로 균등수렴한다",
      "항상 발산한다",
      "x=0에서만 수렴한다"
    ],
    "en": [
      "What is true of the series \\(\\sum_{n\\ge0}x^n\\) on \\([-1/2,1/2]\\)?",
      "Since \\(|x^n|\\le2^{-n}\\), the terms are dominated by a convergent geometric series.",
      "It converges uniformly by the M-test.",
      "It always diverges.",
      "It converges only at \\(x=0\\)."
    ]
  },
  "ra.uniform.cauchy": {
    "source": [
      "실수값 함수열의 균등 Cauchy 조건은 무엇을 보장하는가?",
      "각 점에서 ℝ의 완비성을 적용하고 균등 Cauchy 부등식에서 극한을 취한다.",
      "실수값 함수로의 균등수렴",
      "모든 항의 연속성",
      "모든 항의 미분가능성"
    ],
    "en": [
      "What does the uniform Cauchy condition guarantee for a sequence of real-valued functions?",
      "Apply completeness of \\(\\mathbb R\\) at each point, then take the limit in the uniform Cauchy inequality.",
      "Uniform convergence to a real-valued function",
      "Continuity of every term",
      "Differentiability of every term"
    ]
  },
  "ra.uniform.sup": {
    "source": [
      "f_n(x)=x/(1+nx), x∈[0,∞)와 0 사이 uniform distance는?",
      "증가함수의 supremum은 1/n이다.",
      "1/n",
      "1/(n+1)",
      "n+1"
    ],
    "en": [
      "What is the uniform distance from \\(f_n(x)=x/(1+nx)\\), \\(x\\in[0,\\infty)\\), to the zero function?",
      "The function is increasing and its supremum is \\(1/n\\).",
      "\\(1/n\\)",
      "\\(1/(n+1)\\)",
      "\\(n+1\\)"
    ]
  },
  "ra.uniform.moving": {
    "source": [
      "f_n(x)=1_[n,n+1](x) on ℝ는 0으로 균등수렴하는가?",
      "점별로 0이지만 sup norm은 항상 1이다.",
      "아니다",
      "그렇다",
      "연속이므로 그렇다"
    ],
    "en": [
      "Does \\(f_n(x)=\\mathbf1_{[n,n+1]}(x)\\) converge uniformly to zero on \\(\\mathbb R\\)?",
      "It converges pointwise to zero, but its supremum norm is always one.",
      "No.",
      "Yes.",
      "Yes, because the functions are continuous."
    ]
  },
  "ra.uniform.cauchybound": {
    "source": [
      "∥f_n−f∥∞≤2⁻ⁿ이면 보장되는 수렴 방식은?",
      "sup norm 오차가 0으로 간다.",
      "uniform convergence",
      "점별수렴만 가능",
      "발산"
    ],
    "en": [
      "If \\(\\|f_n-f\\|_\\infty\\le2^{-n}\\), what type of convergence is guaranteed?",
      "The supremum norm of the error tends to zero.",
      "Uniform convergence",
      "Only pointwise convergence",
      "Divergence"
    ]
  },
  "ra.uniform.powerseries": {
    "source": [
      "power series는 유한 양의 수렴반경 R에서 어디서 반드시 균등수렴하는가?",
      "M-test로 작은 반경에서 절대 majorant를 얻는다.",
      "모든 닫힌 disk ∣z∣≤r<R",
      "전체 ∣z∣<R에서 항상",
      "∣z∣=R에서 항상"
    ],
    "en": [
      "If a power series has a finite positive radius of convergence \\(R\\), where must it converge uniformly?",
      "The M-test gives an absolutely summable majorant on every smaller closed disk.",
      "On every closed disk \\(|z|\\le r<R\\)",
      "Always on the entire open disk \\(|z|<R\\)",
      "Always on the circle \\(|z|=R\\)"
    ]
  },
  "ra.uniform.product": {
    "source": [
      "f_n→f,g_n→g uniformly이고 모든 f_n,g_n이 공통 상수로 유계이면 f_ng_n은?",
      "곱의 차이를 두 항으로 나눈다.",
      "fg로 uniformly 수렴",
      "항상 0으로 수렴",
      "점별로도 수렴하지 않음"
    ],
    "en": [
      "Suppose \\(f_n\\to f\\) and \\(g_n\\to g\\) uniformly, and all \\(f_n,g_n\\) are bounded by a common constant. What follows for \\(f_ng_n\\)?",
      "Split the difference of the products into two terms.",
      "It converges uniformly to \\(fg\\).",
      "It always converges to zero.",
      "It does not even converge pointwise."
    ]
  },
  "measure.basic.sigma": {
    "source": [
      "σ-대수는 어떤 연산에 대해 닫혀 있어야 하는가?",
      "전체집합을 포함하며 여집합과 가산 합집합에 대해 닫혀 있다.",
      "여집합과 가산 합집합",
      "모든 비가산 합집합",
      "유한 합집합만"
    ],
    "en": [
      "Under which operations must a \\(\\sigma\\)-algebra be closed?",
      "It contains the whole space and is closed under complements and countable unions.",
      "Complements and countable unions",
      "All uncountable unions",
      "Only finite unions"
    ]
  },
  "measure.basic.countable": {
    "source": [
      "ℝ의 가산 부분집합의 Lebesgue 측도는?",
      "각 한 점의 측도가 0이고 가산 부분가법성을 적용한다."
    ],
    "en": [
      "What is the Lebesgue measure of a countable subset of \\(\\mathbb R\\)?",
      "Each singleton has measure zero; apply countable subadditivity."
    ]
  },
  "measure.basic.cantor": {
    "source": [
      "표준 삼진 Cantor 집합에 대해 옳은 것은?",
      "n단계 남은 구간들의 총 길이는 (2/3)ⁿ→0이다.",
      "비가산이지만 Lebesgue 측도가 0이다",
      "가산이며 측도가 1이다",
      "열린집합이다"
    ],
    "en": [
      "Which statement about the standard ternary Cantor set is true?",
      "The total length of the intervals remaining at stage \\(n\\) is \\((2/3)^n\\to0\\).",
      "It is uncountable but has Lebesgue measure zero.",
      "It is countable and has measure one.",
      "It is open."
    ]
  },
  "measure.basic.below": {
    "source": [
      "가측집합 Aₙ이 증가하여 A=∪Aₙ이면?",
      "측도의 아래로부터의 연속성이다.",
      "μ(A)=lim μ(Aₙ)",
      "μ(A)=Σμ(Aₙ) 항상",
      "μ(A)=0 항상"
    ],
    "en": [
      "If measurable sets \\(A_n\\) increase to \\(A=\\bigcup_n A_n\\), what holds?",
      "This is continuity of measure from below.",
      "\\(\\mu(A)=\\lim_{n\\to\\infty}\\mu(A_n)\\)",
      "Always \\(\\mu(A)=\\sum_n\\mu(A_n)\\)",
      "Always \\(\\mu(A)=0\\)"
    ]
  },
  "measure.basic.above": {
    "source": [
      "가측집합 Aₙ이 감소하고 μ(A₁)<∞이면?",
      "유한 측도의 A₁에서 여집합 차집합을 취해 아래로부터의 연속성을 적용한다.",
      "μ(∩Aₙ)=lim μ(Aₙ)",
      "μ(∩Aₙ)=Σμ(Aₙ) 항상",
      "교집합은 항상 공집합이다"
    ],
    "en": [
      "If measurable sets \\(A_n\\) decrease and \\(\\mu(A_1)<\\infty\\), what holds?",
      "Take relative complements in the finite-measure set \\(A_1\\) and use continuity from below.",
      "\\(\\mu(\\bigcap_n A_n)=\\lim_{n\\to\\infty}\\mu(A_n)\\)",
      "Always \\(\\mu(\\bigcap_n A_n)=\\sum_n\\mu(A_n)\\)",
      "The intersection is always empty."
    ]
  },
  "measure.basic.infinite": {
    "source": [
      "ℝ에서 Aₙ=[n,∞) (Lebesgue 측도)의 감소열에 대해?",
      "위로부터 연속성의 유한 측도 가정이 필요한 반례이다.",
      "교집합은 공집합이나 각 측도는 ∞이다",
      "교집합의 측도는 ∞이다",
      "각 측도는 0이다"
    ],
    "en": [
      "For the decreasing sequence \\(A_n=[n,\\infty)\\) in \\(\\mathbb R\\) with Lebesgue measure, what holds?",
      "This example shows why the finite-measure assumption in continuity from above is needed.",
      "The intersection is empty, but each set has infinite measure.",
      "The intersection has infinite measure.",
      "Each set has measure zero."
    ]
  },
  "measure.basic.borel": {
    "source": [
      "ℝ의 Borel σ-대수는 무엇으로 생성되는가?",
      "Borel σ-대수의 정의이다.",
      "열린집합들",
      "유한집합들만",
      "가산집합들만"
    ],
    "en": [
      "What generates the Borel \\(\\sigma\\)-algebra on \\(\\mathbb R\\)?",
      "This is the definition of the Borel \\(\\sigma\\)-algebra.",
      "The open sets",
      "Only the finite sets",
      "Only the countable sets"
    ]
  },
  "measure.basic.complete": {
    "source": [
      "완비 측도공간에서 측도 0인 가측집합의 모든 부분집합은?",
      "측도의 완비성이 영집합의 부분집합까지 포함한다.",
      "가측이고 측도 0이다",
      "반드시 Borel 집합이다",
      "반드시 공집합이다"
    ],
    "en": [
      "In a complete measure space, what is true of every subset of a measurable set of measure zero?",
      "Completeness includes all subsets of null sets.",
      "It is measurable and has measure zero.",
      "It must be Borel.",
      "It must be empty."
    ]
  },
  "measure.basic.union": {
    "source": [
      "μ(A)=5, μ(B)=4, μ(A∩B)=2인 가측집합의 μ(A∪B)는?",
      "유한 측도에서 포함배제 공식이다."
    ],
    "en": [
      "If measurable sets satisfy \\(\\mu(A)=5,\\ \\mu(B)=4,\\ \\mu(A\\cap B)=2\\), what is \\(\\mu(A\\cup B)\\)?",
      "Use the inclusion-exclusion formula for sets of finite measure."
    ]
  },
  "measure.basic.prob": {
    "source": [
      "확률공간의 전체집합 Ω의 측도는?",
      "확률측도는 μ(Ω)=1로 정규화한 측도이다."
    ],
    "en": [
      "What is the measure of the entire sample space \\(\\Omega\\) in a probability space?",
      "A probability measure is normalized so that \\(\\mu(\\Omega)=1\\)."
    ]
  },
  "measure.integration.simple": {
    "source": [
      "서로소 가측집합 A,B에서 μ(A)=2, μ(B)=3이면 ∫(4·1_A+2·1_B)는?",
      "단순함수 적분은 4·2+2·3이다."
    ],
    "en": [
      "Suppose disjoint measurable sets \\(A,B\\) satisfy \\(\\mu(A)=2,\\ \\mu(B)=3\\). Compute \\(\\int(4\\mathbf1_A+2\\mathbf1_B)\\,d\\mu\\).",
      "The integral of the simple function is \\(4\\cdot2+2\\cdot3\\)."
    ]
  },
  "measure.integration.mct": {
    "source": [
      "비음 가측함수 fₙ이 점별 단조 증가하여 f로 수렴하면?",
      "monotone convergence theorem이다.",
      "∫fₙ→∫f (∞ 허용)",
      "f는 반드시 적분가능하다",
      "fₙ은 반드시 균등수렴한다"
    ],
    "en": [
      "If nonnegative measurable functions \\(f_n\\) increase pointwise to \\(f\\), what follows?",
      "This is the monotone convergence theorem.",
      "\\(\\int f_n\\to\\int f\\), allowing \\(+\\infty\\)",
      "The function \\(f\\) must be integrable.",
      "The sequence \\(f_n\\) must converge uniformly."
    ]
  },
  "measure.integration.fatou": {
    "source": [
      "비음 가측함수열에 대한 Fatou 보조정리는?",
      "infₖ≥ₙ fₖ에 monotone convergence를 적용한다.",
      "∫liminf fₙ≤liminf∫fₙ",
      "∫liminf fₙ≥liminf∫fₙ 항상",
      "항상 두 값이 같다"
    ],
    "en": [
      "What does Fatou's lemma state for a sequence of nonnegative measurable functions?",
      "Apply monotone convergence to \\(\\inf_{k\\ge n}f_k\\).",
      "\\(\\int\\liminf_{n\\to\\infty}f_n\\le\\liminf_{n\\to\\infty}\\int f_n\\)",
      "Always \\(\\int\\liminf_{n\\to\\infty}f_n\\ge\\liminf_{n\\to\\infty}\\int f_n\\)",
      "The two quantities are always equal."
    ]
  },
  "measure.integration.dct": {
    "source": [
      "가측함수열 fₙ이 가측함수 f로 a.e. 수렴하고 |fₙ|≤g a.e., g가 적분가능하면?",
      "dominated convergence theorem이다.",
      "∫fₙ→∫f 및 ∫|fₙ−f|→0",
      "fₙ은 균등수렴한다",
      "f는 반드시 연속이다"
    ],
    "en": [
      "Suppose measurable functions \\(f_n\\) converge almost everywhere to a measurable function \\(f\\), and \\(|f_n|\\le g\\) almost everywhere for an integrable \\(g\\). What follows?",
      "This is the dominated convergence theorem.",
      "\\(\\int f_n\\to\\int f\\) and \\(\\int|f_n-f|\\to0\\)",
      "The sequence \\(f_n\\) converges uniformly.",
      "The function \\(f\\) must be continuous."
    ]
  },
  "measure.integration.mass": {
    "source": [
      "[0,1]에서 fₙ=n·1_(0,1/n)의 점별극한과 적분의 관계는?",
      "높이 n과 구간 길이 1/n의 곱은 1이다. 지배수렴 가정 없이 적분 교환은 실패한다.",
      "점별극한은 0이지만 각 적분은 1이다",
      "점별극한은 1이다",
      "각 적분은 0이다"
    ],
    "en": [
      "On \\([0,1]\\), how are the pointwise limit and integrals of \\(f_n=n\\mathbf1_{(0,1/n)}\\) related?",
      "The height \\(n\\) times the interval length \\(1/n\\) is one. Without domination, interchanging limit and integral can fail.",
      "The pointwise limit is zero, but every integral equals one.",
      "The pointwise limit is one.",
      "Every integral is zero."
    ]
  },
  "measure.integration.ae": {
    "source": [
      "적분가능한 두 함수가 a.e. 같으면?",
      "영집합에서의 변경은 Lebesgue 적분에 영향을 주지 않는다.",
      "적분값이 같다",
      "모든 점에서 같다",
      "둘 다 연속이다"
    ],
    "en": [
      "If two integrable functions agree almost everywhere, what follows?",
      "Changing a function on a null set does not affect its Lebesgue integral.",
      "Their integrals are equal.",
      "They agree everywhere.",
      "Both functions are continuous."
    ]
  },
  "measure.integration.zero": {
    "source": [
      "비음 가측함수 f의 적분이 0이면?",
      "{f≥1/n}의 측도가 모두 0이므로 {f>0}도 영집합이다.",
      "f=0 a.e.",
      "f=0 everywhere",
      "f가 반드시 미분가능"
    ],
    "en": [
      "If a nonnegative measurable function \\(f\\) has integral zero, what follows?",
      "Every set \\(\\{f\\ge1/n\\}\\) has measure zero, so \\(\\{f>0\\}\\) is also null.",
      "\\(f=0\\) almost everywhere",
      "\\(f=0\\) everywhere",
      "The function \\(f\\) must be differentiable."
    ]
  },
  "measure.integration.indicator": {
    "source": [
      "[0,1]에서 유리수의 지시함수의 Lebesgue 적분은?",
      "유리수 집합은 가산이며 측도 0이다."
    ],
    "en": [
      "What is the Lebesgue integral of the indicator of the rational numbers on \\([0,1]\\)?",
      "The rationals are countable and have measure zero."
    ]
  },
  "measure.integration.product": {
    "source": [
      "σ-유한 측도공간의 곱에서 비음 가측함수의 반복적분 교환을 보장하는 정리는?",
      "비음 함수에서는 적분이 ∞인 경우도 Tonelli 정리가 적용된다.",
      "Tonelli 정리",
      "중간값 정리",
      "Rolle 정리"
    ],
    "en": [
      "Which theorem permits interchange of iterated integrals of a nonnegative measurable function on a product of \\(\\sigma\\)-finite measure spaces?",
      "Tonelli's theorem applies to nonnegative functions even when the integral is infinite.",
      "Tonelli's theorem",
      "The intermediate value theorem",
      "Rolle's theorem"
    ]
  },
  "measure.integration.integrable": {
    "source": [
      "실수값 가측함수 f의 Lebesgue 적분가능성의 조건은?",
      "양의 부분과 음의 부분이 모두 유한해야 한다.",
      "∫|f|<∞",
      "∫f⁺=∫f⁻=∞",
      "f가 반드시 유계"
    ],
    "en": [
      "When is a real-valued measurable function \\(f\\) Lebesgue integrable?",
      "The integrals of its positive and negative parts must both be finite.",
      "\\(\\int|f|<\\infty\\)",
      "\\(\\int f^+=\\int f^-=\\infty\\)",
      "The function \\(f\\) must be bounded."
    ]
  },
  "measure.lp.holder": {
    "source": [
      "1<p,q<∞이고 1/p+1/q=1일 때 Hölder 부등식은?",
      "켤레지수에 대한 Hölder 부등식이다.",
      "∫|fg|≤‖f‖ₚ‖g‖_q",
      "∫|fg|≥‖f‖ₚ‖g‖_q 항상",
      "‖fg‖ₚ=‖f‖ₚ+‖g‖_q"
    ],
    "en": [
      "For \\(1<p,q<\\infty\\) with \\(1/p+1/q=1\\), what is Hölder's inequality?",
      "This is Hölder's inequality for conjugate exponents.",
      "\\(\\int|fg|\\le\\|f\\|_p\\|g\\|_q\\)",
      "Always \\(\\int|fg|\\ge\\|f\\|_p\\|g\\|_q\\)",
      "\\(\\|fg\\|_p=\\|f\\|_p+\\|g\\|_q\\)"
    ]
  },
  "measure.lp.minkowski": {
    "source": [
      "1≤p≤∞에서 Lᵖ 노름의 삼각부등식은?",
      "Minkowski 부등식이다.",
      "‖f+g‖ₚ≤‖f‖ₚ+‖g‖ₚ",
      "‖f+g‖ₚ≥‖f‖ₚ+‖g‖ₚ 항상",
      "‖f+g‖ₚ=0 항상"
    ],
    "en": [
      "For \\(1\\le p\\le\\infty\\), what is the triangle inequality for the \\(L^p\\) norm?",
      "This is Minkowski's inequality.",
      "\\(\\|f+g\\|_p\\le\\|f\\|_p+\\|g\\|_p\\)",
      "Always \\(\\|f+g\\|_p\\ge\\|f\\|_p+\\|g\\|_p\\)",
      "Always \\(\\|f+g\\|_p=0\\)"
    ]
  },
  "measure.lp.complete": {
    "source": [
      "측도공간의 Lᵖ 공간 (1≤p≤∞)은?",
      "a.e. 동치류로 정의한 Lᵖ는 완비 노름공간이다.",
      "Banach 공간이다",
      "항상 유한 차원이다",
      "항상 Hilbert 공간이다"
    ],
    "en": [
      "What is true of \\(L^p\\) on a measure space for \\(1\\le p\\le\\infty\\)?",
      "Defined as equivalence classes modulo equality almost everywhere, \\(L^p\\) is a complete normed space.",
      "It is a Banach space.",
      "It is always finite-dimensional.",
      "It is always a Hilbert space."
    ]
  },
  "measure.lp.embedding": {
    "source": [
      "유한 측도공간에서 1≤p<q≤∞이면?",
      "Hölder 부등식으로 ‖f‖ₚ≤μ(X)^(1/p−1/q)‖f‖_q이다.",
      "L^q⊆Lᵖ",
      "Lᵖ⊆L^q 항상",
      "두 공간은 항상 같다"
    ],
    "en": [
      "On a finite measure space, what holds if \\(1\\le p<q\\le\\infty\\)?",
      "Hölder's inequality gives \\(\\|f\\|_p\\le\\mu(X)^{1/p-1/q}\\|f\\|_q\\).",
      "\\(L^q\\subseteq L^p\\)",
      "Always \\(L^p\\subseteq L^q\\)",
      "The two spaces are always equal."
    ]
  },
  "measure.lp.indicator": {
    "source": [
      "Lebesgue 측도에서 [0,9]의 지시함수의 L² 노름은?",
      "제곱 적분이 9이므로 노름은 √9이다."
    ],
    "en": [
      "What is the \\(L^2\\) norm of the indicator of \\([0,9]\\) with respect to Lebesgue measure?",
      "The integral of its square is nine, so the norm is \\(\\sqrt9\\)."
    ]
  },
  "measure.lp.power": {
    "source": [
      "(0,1)에서 f(x)=x^(-1/3)는 L²에 속하는가?",
      "∫₀¹ x^(-2/3) dx=3<∞이지만 f는 유계가 아니다.",
      "속한다",
      "속하지 않는다",
      "f가 유계이므로 속한다"
    ],
    "en": [
      "Does \\(f(x)=x^{-1/3}\\) on \\((0,1)\\) belong to \\(L^2\\)?",
      "We have \\(\\int_0^1 x^{-2/3}\\,dx=3<\\infty\\), although \\(f\\) is unbounded.",
      "Yes.",
      "No.",
      "Yes, because \\(f\\) is bounded."
    ]
  },
  "measure.lp.infty": {
    "source": [
      "[0,1]에서 f(x)=1 (x≠0), f(0)=10일 때 L∞ 노름은?",
      "essential supremum은 영집합인 {0}에서의 값을 무시한다."
    ],
    "en": [
      "On \\([0,1]\\), let \\(f(x)=1\\) for \\(x\\ne0\\) and \\(f(0)=10\\). What is its \\(L^\\infty\\) norm?",
      "The essential supremum ignores values on the null set \\(\\{0\\}\\)."
    ]
  },
  "measure.lp.hilbert": {
    "source": [
      "실수 또는 복소 L² 공간에 대해?",
      "L²의 완비성과 적분 내적을 이용한다.",
      "표준 적분 내적을 가진 Hilbert 공간이다",
      "완비가 아니다",
      "내적을 정의할 수 없다"
    ],
    "en": [
      "What is true of a real or complex \\(L^2\\) space?",
      "Use completeness of \\(L^2\\) and the integral inner product.",
      "It is a Hilbert space with the standard integral inner product.",
      "It is not complete.",
      "An inner product cannot be defined on it."
    ]
  },
  "measure.lp.convergence": {
    "source": [
      "p≥1에서 ‖fₙ−f‖ₚ→0 (p<∞)이면?",
      "Markov 부등식 μ(|fₙ−f|>ε)≤ε⁻ᵖ‖fₙ−f‖ₚᵖ를 적용한다.",
      "측도수렴한다",
      "반드시 균등수렴한다",
      "반드시 모든 점에서 수렴한다"
    ],
    "en": [
      "If \\(\\|f_n-f\\|_p\\to0\\) for \\(1\\le p<\\infty\\), what follows?",
      "Apply Markov's inequality: \\(\\mu(\\{|f_n-f|>\\varepsilon\\})\\le\\varepsilon^{-p}\\|f_n-f\\|_p^p\\).",
      "The sequence converges in measure.",
      "It must converge uniformly.",
      "It must converge at every point."
    ]
  },
  "measure.lp.normzero": {
    "source": [
      "Lᵖ 노름이 0인 함수는 어떤 동치류에 속하는가?",
      "노름은 영집합의 변경을 무시한다.",
      "영함수의 a.e. 동치류",
      "모든 점에서 1인 함수의 동치류",
      "반드시 점별로 영함수 자체"
    ],
    "en": [
      "If a function has \\(L^p\\) norm zero, which equivalence class does it belong to?",
      "The norm ignores changes on null sets.",
      "The almost-everywhere equivalence class of the zero function",
      "The equivalence class of the function identically one",
      "The function must be pointwise identical to zero."
    ]
  },
  "measure.lp.holder-num": {
    "source": [
      "Hölder conjugate exponent p=4/3에 대응하는 q는?",
      "1/p=3/4,1/q=1/4이다."
    ],
    "en": [
      "What is the Hölder conjugate exponent \\(q\\) of \\(p=4/3\\)?",
      "We have \\(1/p=3/4\\) and \\(1/q=1/4\\)."
    ]
  },
  "measure.lp.norm-l1": {
    "source": [
      "[0,2]에서 f(x)=3x의 L¹ norm은?",
      "∫₀²3x dx=6이다."
    ],
    "en": [
      "What is the \\(L^1\\) norm of \\(f(x)=3x\\) on \\([0,2]\\)?",
      "\\(\\int_0^2 3x\\,dx=6\\)."
    ]
  },
  "measure.lp.norm-l2": {
    "source": [
      "[0,1]에서 f(x)=√(12x)인 함수의 L² norm 제곱은?",
      "∫₀¹12x dx=6이다."
    ],
    "en": [
      "What is the square of the \\(L^2\\) norm of \\(f(x)=\\sqrt{12x}\\) on \\([0,1]\\)?",
      "\\(\\int_0^1 12x\\,dx=6\\)."
    ]
  },
  "measure.lp.infinite-counter": {
    "source": [
      "ℝ에서 f=1_[0,∞)는 어떤 Lᵖ에 속하는가?",
      "essential supremum 1이나 유한 p 적분은 ∞이다.",
      "L∞에만 속하고 유한 p의 Lᵖ에는 속하지 않음",
      "모든 Lᵖ에 속함",
      "L∞에도 속하지 않음"
    ],
    "en": [
      "On \\(\\mathbb R\\), to which \\(L^p\\) spaces does \\(f=\\mathbf1_{[0,\\infty)}\\) belong?",
      "Its essential supremum is one, but its \\(p\\)th-power integral is infinite for finite \\(p\\).",
      "Only \\(L^\\infty\\), not \\(L^p\\) for any finite \\(p\\)",
      "Every \\(L^p\\)",
      "Not even \\(L^\\infty\\)"
    ]
  },
  "measure.lp.dual": {
    "source": [
      "1<p<∞, q=p/(p−1)이고 σ-finite measure space에서 (Lᵖ)*의 표준 표현은?",
      "Hölder와 Radon–Nikodym theorem을 사용한다.",
      "L^q",
      "L∞ 항상",
      "L¹ 항상"
    ],
    "en": [
      "For \\(1<p<\\infty\\), \\(q=p/(p-1)\\), what is the standard representation of \\((L^p)^*\\) on a \\(\\sigma\\)-finite measure space?",
      "Use Hölder's inequality and the Radon–Nikodym theorem.",
      "\\(L^q\\)",
      "Always \\(L^\\infty\\)",
      "Always \\(L^1\\)"
    ]
  },
  "fa.banach.definition": {
    "source": [
      "Banach 공간의 정의는?",
      "노름에 의해 유도된 거리에서 완비이어야 한다.",
      "완비 노름 벡터공간",
      "임의의 유한 집합",
      "모든 내적공간"
    ],
    "en": [
      "What is the definition of a Banach space?",
      "The space must be complete in the metric induced by its norm.",
      "A complete normed vector space",
      "An arbitrary finite set",
      "Every inner product space"
    ]
  },
  "fa.banach.bounded": {
    "source": [
      "노름공간 사이의 선형사상 T가 연속일 필요충분조건은?",
      "원점에서의 연속성과 선형성으로 유계성을 얻는다.",
      "어떤 C≥0에 대해 ‖Tx‖≤C‖x‖가 모든 x에서 성립",
      "모든 x에서 ‖Tx‖=‖x‖",
      "T가 전사"
    ],
    "en": [
      "When is a linear map \\(T\\) between normed spaces continuous?",
      "Continuity at the origin together with linearity implies boundedness.",
      "There is \\(C\\ge0\\) such that \\(\\|Tx\\|\\le C\\|x\\|\\) for all \\(x\\).",
      "For all \\(x\\), \\(\\|Tx\\|=\\|x\\|\\).",
      "The map \\(T\\) is surjective."
    ]
  },
  "fa.banach.finite": {
    "source": [
      "실수 또는 복소 유한 차원 노름공간 사이의 모든 선형사상은?",
      "유한 차원에서 노름들이 서로 동치이다.",
      "연속이다",
      "반드시 단사이다",
      "반드시 등거리이다"
    ],
    "en": [
      "What is true of every linear map between finite-dimensional real or complex normed spaces?",
      "All norms on a finite-dimensional vector space are equivalent.",
      "It is continuous.",
      "It must be injective.",
      "It must be an isometry."
    ]
  },
  "fa.banach.open": {
    "source": [
      "Banach 공간 사이의 유계 선형 전사 T에 대해 open mapping theorem은?",
      "완비성 및 전사성을 이용하는 열린 사상 정리이다.",
      "T가 열린 사상이다",
      "T가 반드시 단사이다",
      "T가 반드시 compact이다"
    ],
    "en": [
      "What does the open mapping theorem assert for a bounded surjective linear map \\(T\\) between Banach spaces?",
      "The theorem uses completeness and surjectivity.",
      "The map \\(T\\) is open.",
      "The map \\(T\\) must be injective.",
      "The map \\(T\\) must be compact."
    ]
  },
  "fa.banach.inverse": {
    "source": [
      "Banach 공간 사이의 유계 선형 전단사의 역함수는?",
      "bounded inverse theorem이다.",
      "유계 선형사상이다",
      "반드시 불연속이다",
      "항상 영사상이다"
    ],
    "en": [
      "What is true of the inverse of a bounded linear bijection between Banach spaces?",
      "This is the bounded inverse theorem.",
      "It is a bounded linear map.",
      "It must be discontinuous.",
      "It is always the zero map."
    ]
  },
  "fa.banach.ubp": {
    "source": [
      "Banach 공간 X와 노름공간 Y 사이의 유계 선형사상족 {Tᵢ}가 점별 유계이면?",
      "uniform boundedness principle이다.",
      "supᵢ‖Tᵢ‖<∞",
      "모든 Tᵢ가 같다",
      "Tᵢ가 항상 compact이다"
    ],
    "en": [
      "If a family \\(\\{T_i\\}\\) of bounded linear maps from a Banach space \\(X\\) to a normed space \\(Y\\) is pointwise bounded, what follows?",
      "This is the uniform boundedness principle.",
      "\\(\\sup_i\\|T_i\\|<\\infty\\)",
      "All \\(T_i\\) are equal.",
      "Every \\(T_i\\) is compact."
    ]
  },
  "fa.banach.closedgraph": {
    "source": [
      "Banach 공간 X,Y 사이의 모든 X에서 정의된 선형사상의 그래프가 닫혀 있으면?",
      "closed graph theorem이다.",
      "유계이다",
      "항상 가역이다",
      "항상 영사상이다"
    ],
    "en": [
      "If a linear map defined on all of a Banach space \\(X\\) into a Banach space \\(Y\\) has a closed graph, what follows?",
      "This is the closed graph theorem.",
      "It is bounded.",
      "It is always invertible.",
      "It is always the zero map."
    ]
  },
  "fa.banach.closedsub": {
    "source": [
      "Banach 공간 X의 부분공간 M이 상속 노름으로 Banach일 필요충분조건은?",
      "완비 부분공간은 닫히고 닫힌 부분공간은 완비이다.",
      "M이 닫혀 있다",
      "M이 유한 집합이다",
      "M=X이다"
    ],
    "en": [
      "When is a linear subspace \\(M\\) of a Banach space \\(X\\) itself a Banach space with the inherited norm?",
      "Complete subspaces are closed, and closed subspaces of complete spaces are complete.",
      "The subspace \\(M\\) is closed.",
      "The subspace \\(M\\) is finite as a set.",
      "\\(M=X\\)"
    ]
  },
  "fa.banach.operatornorm": {
    "source": [
      "표준 Euclidean norm에서 T(x,y)=(3x,2y)의 operator norm은?",
      "‖Tx‖²≤9‖x‖²이며 (1,0)에서 등호이다."
    ],
    "en": [
      "What is the operator norm of \\(T(x,y)=(3x,2y)\\) with the standard Euclidean norm?",
      "We have \\(\\|Tx\\|^2\\le9\\|x\\|^2\\), with equality at \\((1,0)\\)."
    ]
  },
  "fa.banach.dual": {
    "source": [
      "노름공간 X의 연속 dual X*에 대해 항상 참인 것은?",
      "연속 선형함수의 norm-Cauchy 열은 점별 극한으로 유계 선형함수를 정의하며 노름으로 수렴한다.",
      "operator norm에서 Banach 공간이다",
      "X가 완비일 때만 완비이다",
      "항상 유한 차원이다"
    ],
    "en": [
      "What is always true of the continuous dual \\(X^*\\) of a normed space \\(X\\)?",
      "A norm-Cauchy sequence of continuous linear functionals defines a bounded linear functional by taking pointwise limits and converges to it in norm.",
      "It is a Banach space with the operator norm.",
      "It is complete only if \\(X\\) is complete.",
      "It is always finite-dimensional."
    ]
  }
});
