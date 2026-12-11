// Authored English translations of core analysis and linear algebra.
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
      "T:ℝ³→ℝ⁵가 단사라면 rank T는?",
      "핵이 0이므로 rank는 정의역 차원과 같다."
    ],
    "en": [
      "If \\(T:\\mathbb R^3\\to\\mathbb R^5\\) is injective, what is its rank?",
      "Its kernel is zero, so its rank equals the dimension of its domain."
    ]
  },
  "la.maps.surj": {
    "source": [
      "T:ℝ⁷→ℝ⁴가 전사라면 nullity T는?",
      "rank가 4이므로 7−4=3이다."
    ],
    "en": [
      "If \\(T:\\mathbb R^7\\to\\mathbb R^4\\) is surjective, what is its nullity?",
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
      "When does a square matrix over a field have determinant zero?",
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
  }
});
