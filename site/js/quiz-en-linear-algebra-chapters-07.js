// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la07.horn.ch07.q01": {
    "source": [
      "\\(\\begin{pmatrix}2&3\\\\3&5\\end{pmatrix}\\)의 정부호성을 판정하라.",
      "선도 주행렬식은 \\(2,1\\)로 모두 양수이므로 Sylvester 판정법을 적용한다.",
      "양의 정부호",
      "특이 양의 준정부호",
      "음의 정부호",
      "부정부호"
    ],
    "en": [
      "Classify \\(\\begin{pmatrix}2&3\\\\3&5\\end{pmatrix}\\).",
      "The leading principal minors are \\(2,1\\), both positive; apply Sylvester’s criterion.",
      "Positive definite",
      "Singular positive semidefinite",
      "Negative definite",
      "Indefinite"
    ]
  },
  "la07.horn.ch07.q02": {
    "source": [
      "\\(\\begin{pmatrix}4&2\\\\2&t\\end{pmatrix}\\)가 양의 준정부호일 조건은? 필요충분조건을 고르시오.",
      "첫 피벗이 양수이므로 Schur 여인자 \\(t-1\\)가 비음수여야 한다.",
      "\\(t>1\\)",
      "\\(t\\ge1\\)",
      "\\(t=0\\)",
      "\\(t<1\\)"
    ],
    "en": [
      "When is \\(\\begin{pmatrix}4&2\\\\2&t\\end{pmatrix}\\) positive semidefinite? Choose the necessary and sufficient condition.",
      "The first pivot is positive, so the Schur complement \\(t-1\\) must be nonnegative.",
      "\\(t>1\\)",
      "\\(t\\ge1\\)",
      "\\(t=0\\)",
      "\\(t<1\\)"
    ]
  },
  "la07.horn.ch07.q03": {
    "source": [
      "\\(\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}\\)의 계수(rank)를 구하라. 답은 정수로 입력하라.",
      "둘째 행은 첫째 행의 두 배이고 첫째 행은 영이 아니다."
    ],
    "en": [
      "Find the rank of \\(\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}\\). Enter an integer.",
      "The second row is twice the first, which is nonzero."
    ]
  },
  "la07.horn.ch07.q04": {
    "source": [
      "양의 정부호인 \\(A\\)에 대해 항상 양의 정부호인 행렬은?",
      "역행렬의 고윳값은 양의 고윳값의 역수이다. 나머지는 \\(A=I\\)에서 실패한다.",
      "\\(-A\\)",
      "\\(A-I\\)",
      "\\(A^{-1}\\)",
      "\\(I-A\\)"
    ],
    "en": [
      "For positive definite \\(A\\), which matrix is always positive definite?",
      "The inverse has positive reciprocal eigenvalues. All other options fail for \\(A=I\\).",
      "\\(-A\\)",
      "\\(A-I\\)",
      "\\(A^{-1}\\)",
      "\\(I-A\\)"
    ]
  },
  "la07.horn.ch07.q05": {
    "source": [
      "실대칭 행렬의 모든 대각성분이 양수이면 양의 정부호이다.",
      "\\(\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}\\)의 고윳값은 \\(3,-1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A real symmetric matrix with positive diagonal entries is positive definite.",
      "\\(\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}\\) has eigenvalues \\(3,-1\\).",
      "True",
      "False"
    ]
  },
  "la07.horn.ch07.q06": {
    "source": [
      "\\(\\begin{pmatrix}2&0&2\\\\0&3&3\\\\2&3&t\\end{pmatrix}\\)가 양의 준정부호가 되는 최소 정수 \\(t\\)는?",
      "좌상단 블록은 양의 정부호이고 Schur 여인자는 \\(t-4/2-9/3=t-5\\)이다."
    ],
    "en": [
      "Find the least integer \\(t\\) making \\(\\begin{pmatrix}2&0&2\\\\0&3&3\\\\2&3&t\\end{pmatrix}\\) positive semidefinite.",
      "The upper-left block is positive definite and its Schur complement is \\(t-4/2-9/3=t-5\\)."
    ]
  },
  "la07.horn.ch07.q07": {
    "source": [
      "\\(\\begin{pmatrix}0&0&0\\\\0&2&b\\\\0&b&8\\end{pmatrix}\\)가 양의 준정부호이면서 계수 2일 조건은? 필요충분조건을 고르시오.",
      "영 블록을 제외한 블록이 양의 정부호여야 하므로 \\(16-b^2>0\\)이다.",
      "\\(|b|\\le4\\)",
      "\\(b=4\\)",
      "\\(|b|>4\\)",
      "\\(|b|<4\\)"
    ],
    "en": [
      "When is \\(\\begin{pmatrix}0&0&0\\\\0&2&b\\\\0&b&8\\end{pmatrix}\\) positive semidefinite of rank two? Choose the necessary and sufficient condition.",
      "The remaining block must be positive definite, hence \\(16-b^2>0\\).",
      "\\(|b|\\le4\\)",
      "\\(b=4\\)",
      "\\(|b|>4\\)",
      "\\(|b|<4\\)"
    ]
  },
  "la07.horn.ch07.q08": {
    "source": [
      "\\(u=(1,2,0)^T\\), \\(v=(1,1,2)^T\\)라 하자. \\(\\det(I_3+uu^T+vv^T)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(X=[u\\ v]\\)라 하면 Sylvester 행렬식 항등식에 의해 \\(\\det(I_3+XX^T)=\\det(I_2+X^TX)\\)이다. 여기서 \\(X^TX=\\begin{pmatrix}5&3\\\\3&6\\end{pmatrix}\\)이므로 답은 \\(6\\cdot7-3^2=33\\)이다."
    ],
    "en": [
      "Let \\(u=(1,2,0)^T\\) and \\(v=(1,1,2)^T\\). Find \\(\\det(I_3+uu^T+vv^T)\\). Enter an integer.",
      "With \\(X=[u\\ v]\\), Sylvester’s determinant identity gives \\(\\det(I_3+XX^T)=\\det(I_2+X^TX)\\). The Gram matrix is \\(X^TX=\\begin{pmatrix}5&3\\\\3&6\\end{pmatrix}\\), so the answer is \\(6\\cdot7-3^2=33\\)."
    ]
  },
  "la07.horn.ch07.q09": {
    "source": [
      "\\(A\\)가 특이 양의 준정부호이고 \\(B\\)가 양의 준정부호일 때 \\(A+B\\)가 양의 정부호일 필요충분조건은?",
      "각 이차형식이 비음수이고 영이 되는 벡터는 해당 핵에 속하므로 합의 핵은 두 핵의 교집합이다.",
      "\\(\\ker A\\cap\\ker B=\\{0\\}\\)",
      "\\(\\ker A=\\ker B\\)",
      "\\(AB=0\\)",
      "\\(AB=BA\\)"
    ],
    "en": [
      "For singular positive semidefinite \\(A\\) and positive semidefinite \\(B\\), what is necessary and sufficient for \\(A+B\\) to be positive definite?",
      "Both quadratic forms are nonnegative and vanish exactly on their respective kernels, so the kernel of the sum is their intersection.",
      "\\(\\ker A\\cap\\ker B=\\{0\\}\\)",
      "\\(\\ker A=\\ker B\\)",
      "\\(AB=0\\)",
      "\\(AB=BA\\)"
    ]
  },
  "la07.horn.ch08.q01": {
    "source": [
      "\\(\\begin{pmatrix}1&4\\\\2&3\\end{pmatrix}\\)의 Perron 고윳값은?",
      "행합이 모두 \\(5\\)이고 양의 행렬이므로 Perron 고윳값은 5이다.",
      "\\(1\\)",
      "\\(3\\)",
      "\\(5\\)",
      "\\(7\\)"
    ],
    "en": [
      "What is the Perron eigenvalue of \\(\\begin{pmatrix}1&4\\\\2&3\\end{pmatrix}\\) ?",
      "Both row sums equal \\(5\\); the positive matrix therefore has Perron eigenvalue 5.",
      "\\(1\\)",
      "\\(3\\)",
      "\\(5\\)",
      "\\(7\\)"
    ]
  },
  "la07.horn.ch08.q02": {
    "source": [
      "\\(\\begin{pmatrix}0&9\\\\1&0\\end{pmatrix}\\)의 스펙트럴 반지름은? 답은 정수로 입력하라.",
      "특성다항식은 \\(x^2-9\\)이다."
    ],
    "en": [
      "Find the spectral radius of \\(\\begin{pmatrix}0&9\\\\1&0\\end{pmatrix}\\) . Enter an integer.",
      "The characteristic polynomial is \\(x^2-9\\)."
    ]
  },
  "la07.horn.ch08.q03": {
    "source": [
      "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)의 성질은?",
      "두 정점은 서로 도달 가능하지만 양의 거듭제곱은 존재하지 않는다.",
      "가약",
      "기약이지만 원시적이지 않음",
      "원시적",
      "양의 정부호"
    ],
    "en": [
      "Which property describes \\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\) ?",
      "The two vertices are mutually reachable, but no power is entrywise positive.",
      "Reducible",
      "Irreducible but not primitive",
      "Primitive",
      "Positive definite"
    ]
  },
  "la07.horn.ch08.q04": {
    "source": [
      "성분이 모두 양수인 실대칭 행렬은 반드시 양의 준정부호이다.",
      "\\(\\begin{pmatrix}2&5\\\\5&2\\end{pmatrix}\\)는 고윳값 \\(-3\\)을 갖는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every entrywise positive real symmetric matrix is positive semidefinite.",
      "\\(\\begin{pmatrix}2&5\\\\5&2\\end{pmatrix}\\) has eigenvalue \\(-3\\).",
      "True",
      "False"
    ]
  },
  "la07.horn.ch08.q05": {
    "source": [
      "\\(\\begin{pmatrix}2&1\\\\4&2\\end{pmatrix}\\)의 양의 Perron 고유벡터는?",
      "\\((1,2)^T\\)에 행렬을 곱하면 그 벡터의 네 배이다. 양의 고유벡터는 Perron 고윳값에 대응한다.",
      "\\((1,1)^T\\)",
      "\\((2,1)^T\\)",
      "\\((1,3)^T\\)",
      "\\((1,2)^T\\)"
    ],
    "en": [
      "Which is a positive Perron eigenvector of \\(\\begin{pmatrix}2&1\\\\4&2\\end{pmatrix}\\) ?",
      "Multiplication sends \\((1,2)^T\\) to four times itself. A positive eigenvector corresponds to the Perron eigenvalue.",
      "\\((1,1)^T\\)",
      "\\((2,1)^T\\)",
      "\\((1,3)^T\\)",
      "\\((1,2)^T\\)"
    ]
  },
  "la07.horn.ch08.q06": {
    "source": [
      "어떤 비음수 행렬의 유향 그래프가 한 꼭짓점만 공유하는 두 유향 단순 순환의 합이며, 각각의 길이는 \\(4\\)와 \\(6\\)이다. 다른 모서리가 없을 때 이 행렬의 주기를 구하라. 답은 정수로 입력하라.",
      "그래프는 강연결이다. 공유 꼭짓점에서 출발하고 돌아오는 닫힌 보행은 두 유향 순환들을 이어 붙인 것이므로 길이는 \\(4m+6n\\) 꼴이고, 길이 \\(4\\)와 \\(6\\)이 모두 실현된다. 따라서 주기는 \\(\\gcd(4,6)=2\\)이다."
    ],
    "en": [
      "The directed graph of a nonnegative matrix is the union of two directed simple cycles of lengths \\(4\\) and \\(6\\) sharing exactly one vertex, with no other edges. Find the period of the matrix. Enter an integer.",
      "The graph is strongly connected. Every walk returning to the shared vertex is a concatenation of the two directed cycles, so its length is of the form \\(4m+6n\\); lengths \\(4\\) and \\(6\\) both occur. The period is therefore \\(\\gcd(4,6)=2\\)."
    ]
  },
  "la07.horn.ch08.q07": {
    "source": [
      "기약 비음수 행렬 \\(A\\)와 양의 벡터 \\(v\\)가 \\(Av\\le 6v\\)를 만족하고 적어도 한 성분에서 엄격한 부등식이 성립한다. 반드시 성립하는 것은?",
      "양의 왼쪽 Perron 벡터 \\(w\\)를 곱하면 \\(\\rho(A)w^Tv<6w^Tv\\)이다. 두 행합이 \\(11/2\\)인 양의 \\(2\\times2\\) 행렬과 성분이 모두 \\(1\\)인 벡터를 택하면 \\(\\rho(A)\\le5\\)까지 보장되지는 않음을 알 수 있다.",
      "\\(\\rho(A)<6\\)",
      "\\(\\rho(A)=6\\)",
      "\\(\\rho(A)>6\\)",
      "\\(\\rho(A)\\le5\\)"
    ],
    "en": [
      "An irreducible nonnegative matrix \\(A\\) and a positive vector \\(v\\) satisfy \\(Av\\le 6v\\) with strict inequality in at least one component. What must hold?",
      "Multiplying by a positive left Perron vector \\(w\\) gives \\(\\rho(A)w^Tv<6w^Tv\\). This cannot force \\(\\rho(A)\\le5\\), as seen from a positive \\(2\\)-by-\\(2\\) matrix with both row sums \\(11/2\\) and the all-ones vector.",
      "\\(\\rho(A)<6\\)",
      "\\(\\rho(A)=6\\)",
      "\\(\\rho(A)>6\\)",
      "\\(\\rho(A)\\le5\\)"
    ]
  },
  "la07.horn.ch08.q08": {
    "source": [
      "\\(\\begin{pmatrix}1&2\\\\3&t\\end{pmatrix}\\)가 비음수이고 Perron 고윳값이 7이다. 정수 \\(t\\)를 구하라.",
      "특성방정식에서 \\(6(7-t)=6\\)이므로 \\(t=6\\)이다. 이때 양의 고유벡터 \\((1,3)^T\\)가 존재한다."
    ],
    "en": [
      "The matrix \\(\\begin{pmatrix}1&2\\\\3&t\\end{pmatrix}\\) is nonnegative and has Perron eigenvalue 7. Find the integer \\(t\\) .",
      "The characteristic equation gives \\(6(7-t)=6\\), hence \\(t=6\\). The eigenvector \\((1,3)^T\\) is positive, confirming the Perron eigenvalue."
    ]
  },
  "la07.horn.ch08.q09": {
    "source": [
      "\\(A\\)가 원시 비음수 행렬이고 \\(\\rho(A)=1\\)이다. \\(A^n\\)의 극한은? 행렬의 크기는 \\(2\\times2\\) 이상이다.",
      "Perron 고윳값 1은 단순하고 나머지 고윳값의 절댓값은 1 미만이다. 따라서 Jordan 블록의 기여가 사라지고 Perron 사영만 남는다.",
      "영행렬",
      "항등행렬",
      "성분이 양수인 계수 1 사영",
      "극한 없음"
    ],
    "en": [
      "Let \\(A\\) be primitive and nonnegative with \\(\\rho(A)=1\\). What is the limit of \\(A^n\\) ? The matrix has size at least \\(2\\times2\\).",
      "The Perron eigenvalue 1 is simple and all other eigenvalues have modulus less than 1. Their Jordan-block contributions vanish, leaving the Perron projection.",
      "Zero matrix",
      "Identity matrix",
      "Entrywise positive rank-one projection",
      "No limit"
    ]
  }
});
