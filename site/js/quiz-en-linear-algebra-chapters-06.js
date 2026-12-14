// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la06.golan.ch16.q01": {
    "source": [
      "표준 내적의 \\(\\mathbb R^2\\)에서 어느 행렬이 자기수반인가?",
      "실수 표준 내적에서는 전치행렬과 같아야 한다. 두 비대각 성분이 같은 것은 두 번째뿐이다.",
      "\\(\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&2\\\\2&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}\\)"
    ],
    "en": [
      "On \\(\\mathbb R^2\\) with the standard inner product, which matrix is self-adjoint?",
      "For the standard real inner product the matrix must equal its transpose. Only the second has equal off-diagonal entries.",
      "\\(\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&2\\\\2&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}\\)"
    ]
  },
  "la06.golan.ch16.q02": {
    "source": [
      "표준 내적의 \\(\\mathbb R^2\\)에서 자기수반 행렬 \\(A=\\begin{pmatrix}4&1\\\\1&4\\end{pmatrix}\\)의 최대 고윳값은? 답은 정수로 입력하라.",
      "특성다항식은 \\((4-t)^2-1\\)이므로 고윳값은 \\(3,5\\)이다."
    ],
    "en": [
      "Find the largest eigenvalue of the self-adjoint matrix \\(A=\\begin{pmatrix}4&1\\\\1&4\\end{pmatrix}\\) on standard Euclidean \\(\\mathbb R^2\\). Enter an integer.",
      "The characteristic equation is \\((4-t)^2-1=0\\), giving eigenvalues \\(3,5\\)."
    ]
  },
  "la06.golan.ch16.q03": {
    "source": [
      "표준 내적의 \\(\\mathbb C^2\\)에서 \\(A=\\begin{pmatrix}2&i\\\\-i&2\\end{pmatrix}\\)의 고윳값 집합은?",
      "켤레전치와 같으며 특성다항식은 \\((2-t)^2-1\\)이다.",
      "\\(\\{2+i,2-i\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{1,3\\}\\)",
      "\\(\\{-1,3\\}\\)"
    ],
    "en": [
      "What is the spectrum of \\(A=\\begin{pmatrix}2&i\\\\-i&2\\end{pmatrix}\\) on standard Hermitian \\(\\mathbb C^2\\)?",
      "The matrix equals its conjugate transpose and its characteristic polynomial is \\((2-t)^2-1\\).",
      "\\(\\{2+i,2-i\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{1,3\\}\\)",
      "\\(\\{-1,3\\}\\)"
    ]
  },
  "la06.golan.ch16.q04": {
    "source": [
      "표준 내적의 \\(\\mathbb R^3\\)에서 자기수반 사상의 서로 다른 고윳값에 대응하는 고유벡터는 항상 직교한다.",
      "자기수반성으로 \\((\\lambda-\\mu)\\langle v,w\\rangle=0\\)이고 두 고윳값은 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a self-adjoint operator on standard Euclidean \\(\\mathbb R^3\\), eigenvectors for distinct eigenvalues are always orthogonal.",
      "Self-adjointness gives \\((\\lambda-\\mu)\\langle v,w\\rangle=0\\), and the eigenvalues are distinct.",
      "True",
      "False"
    ]
  },
  "la06.golan.ch16.q05": {
    "source": [
      "표준 내적의 \\(\\mathbb R^3\\)에서 \\(A=vv^T\\), \\(v=(1,2,2)^T\\)의 영공간은?",
      "영벡터가 아닌 \\(v\\)에 대해 \\(Ax=v(v^Tx)\\)이므로 \\(v^Tx=0\\)과 동치이다.",
      "\\(v^\\perp\\)",
      "\\(\\operatorname{span}(v)\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^3\\)"
    ],
    "en": [
      "On standard Euclidean \\(\\mathbb R^3\\), what is the kernel of \\(A=vv^T\\), where \\(v=(1,2,2)^T\\)?",
      "Since \\(v\\) is nonzero and \\(Ax=v(v^Tx)\\), the kernel is exactly the set satisfying \\(v^Tx=0\\).",
      "\\(v^\\perp\\)",
      "\\(\\operatorname{span}(v)\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^3\\)"
    ]
  },
  "la06.golan.ch16.q06": {
    "source": [
      "표준 내적의 \\(\\mathbb R^4\\)에서 자기수반 \\(A\\)가 \\(A^2=3A+4I\\), \\(\\operatorname{tr}A=6\\)을 만족한다. 양의 고윳값의 중복도는? 답은 정수로 입력하라.",
      "스펙트럼 정리와 다항식 조건으로 고윳값은 \\(4,-1\\)뿐이다. 양의 중복도 \\(m\\)은 \\(4m-(4-m)=6\\)을 만족한다."
    ],
    "en": [
      "A self-adjoint operator on standard Euclidean \\(\\mathbb R^4\\) satisfies \\(A^2=3A+4I\\) and \\(\\operatorname{tr}A=6\\). Find the multiplicity of its positive eigenvalue. Enter an integer.",
      "By the spectral theorem and polynomial identity, eigenvalues belong to \\(\\{4,-1\\}\\). The positive multiplicity satisfies \\(4m-(4-m)=6\\)."
    ]
  },
  "la06.golan.ch16.q07": {
    "source": [
      "\\(\\mathbb R^2\\)의 내적을 \\(\\langle x,y\\rangle=x^TGy\\), \\(G=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\)로 정한다. \\(u=(1,1)^T\\)가 생성하는 직선 위의 이 내적에 대한 직교사영 행렬은?",
      "사영 행렬은 \\(u(u^T G)/(u^TGu)\\)이다. \\(u^T G=(3,4)\\)이고 \\(u^T G u=7\\)이므로 두 행은 모두 \\((3,4)/7\\)이다.",
      "\\(\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\)",
      "\\(\\frac17\\begin{pmatrix}3&3\\\\4&4\\end{pmatrix}\\)",
      "\\(\\frac15\\begin{pmatrix}2&3\\\\2&3\\end{pmatrix}\\)",
      "\\(\\frac17\\begin{pmatrix}3&4\\\\3&4\\end{pmatrix}\\)"
    ],
    "en": [
      "Equip \\(\\mathbb R^2\\) with \\(\\langle x,y\\rangle=x^TGy\\), where \\(G=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\). What is the matrix of the orthogonal projection onto the line spanned by \\(u=(1,1)^T\\) for this inner product?",
      "The projection matrix is \\(u(u^T G)/(u^TGu)\\). Here \\(u^T G=(3,4)\\) and \\(u^T G u=7\\), so each row is \\((3,4)/7\\).",
      "\\(\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\)",
      "\\(\\frac17\\begin{pmatrix}3&3\\\\4&4\\end{pmatrix}\\)",
      "\\(\\frac15\\begin{pmatrix}2&3\\\\2&3\\end{pmatrix}\\)",
      "\\(\\frac17\\begin{pmatrix}3&4\\\\3&4\\end{pmatrix}\\)"
    ]
  },
  "la06.golan.ch16.q08": {
    "source": [
      "표준 내적의 \\(\\mathbb R^3\\)에서 자기수반 \\(A=\\operatorname{diag}(1,1,4)\\)와 자기수반 \\(B\\)가 동시에 직교 대각화될 필요충분조건은?",
      "동시 대각화는 가환성과 동치이다. 이는 \\(B\\)가 \\(A\\)의 두 고유공간을 보존하는 것과 동치이며, 자기수반성 때문에 마지막 좌표축 보존만 확인하면 된다.",
      "\\(B\\)의 고윳값이 모두 다르다.",
      "\\(B\\)가 마지막 좌표축을 보존한다.",
      "\\(B\\)의 대각 성분이 모두 같다.",
      "\\(B\\)가 가역이다."
    ],
    "en": [
      "On standard Euclidean \\(\\mathbb R^3\\), what is necessary and sufficient for self-adjoint \\(A=\\operatorname{diag}(1,1,4)\\) and self-adjoint \\(B\\) to be simultaneously orthogonally diagonalizable?",
      "Simultaneous orthogonal diagonalization is equivalent to commutation. This is equivalent to preserving both eigenspaces of \\(A\\); self-adjointness of \\(B\\) makes preservation of the last coordinate axis sufficient.",
      "\\(B\\) has distinct eigenvalues.",
      "\\(B\\) preserves the last coordinate axis.",
      "\\(B\\) has equal diagonal entries.",
      "\\(B\\) is invertible."
    ]
  },
  "la06.golan.ch16.q09": {
    "source": [
      "표준 내적의 \\(\\mathbb R^3\\)에서 자기수반 \\(A\\)의 고윳값이 음이 아닌 정수이고 \\(\\operatorname{tr}A=6\\), \\(\\operatorname{tr}(A^2)=14\\)이다. 행렬식은?",
      "정렬한 고윳값의 합이 6이다. 최대값이 4 이상이면 제곱합이 16 이상이고, 2 이하이면 모두 2로 제곱합이 12이다. 최대값 3을 빼면 나머지 합은 3, 제곱합은 5이므로 1과 2이다. 곱은 6이다."
    ],
    "en": [
      "A self-adjoint operator on standard Euclidean \\(\\mathbb R^3\\) has nonnegative integer eigenvalues, \\(\\operatorname{tr}A=6\\) and \\(\\operatorname{tr}(A^2)=14\\). Find its determinant.",
      "The largest eigenvalue cannot be at least 4 (square sum at least 16), or at most 2 (all would be 2, giving 12). It is 3. The remaining eigenvalues have sum 3 and square sum 5, hence are 1 and 2. Their product with 3 is 6."
    ]
  },
  "la06.golan.ch17.q01": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 어느 행렬이 유니터리인가?",
      "유니터리 행렬의 열은 정규직교한다. 세 번째만 이 조건을 만족한다.",
      "\\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)",
      "\\(\\operatorname{diag}(2,1)\\)",
      "\\(\\begin{pmatrix}0&i\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}\\)"
    ],
    "en": [
      "Which matrix is unitary on \\(\\mathbb C^2\\) with its standard Hermitian inner product?",
      "A unitary matrix has orthonormal columns. Only the third satisfies this condition.",
      "\\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)",
      "\\(\\operatorname{diag}(2,1)\\)",
      "\\(\\begin{pmatrix}0&i\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}\\)"
    ]
  },
  "la06.golan.ch17.q02": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^3\\)에서 \\(U=\\operatorname{diag}(i,-1,-i)\\)이다. \\(U^k=I\\)인 최소 양의 정수 \\(k\\)는?",
      "각 대각 성분의 위수는 4, 2, 4이므로 최소공배수는 4이다."
    ],
    "en": [
      "On standard Hermitian \\(\\mathbb C^3\\), let \\(U=\\operatorname{diag}(i,-1,-i)\\). Find the least positive integer \\(k\\) such that \\(U^k=I\\).",
      "The diagonal entries have orders 4, 2, and 4, whose least common multiple is 4."
    ]
  },
  "la06.golan.ch17.q03": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 \\(N=\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}\\)에 대한 옳은 설명은?",
      "\\(NN^*=\\operatorname{diag}(4,0)\\)이고 \\(N^*N=\\operatorname{diag}(0,4)\\)이므로 정규가 아니다.",
      "정규가 아니다.",
      "유니터리이다.",
      "자기수반이다.",
      "유니터리 대각화 가능하다."
    ],
    "en": [
      "Which statement about \\(N=\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}\\) on standard Hermitian \\(\\mathbb C^2\\) is correct?",
      "Since \\(NN^*=\\operatorname{diag}(4,0)\\) and \\(N^*N=\\operatorname{diag}(0,4)\\), the matrix is not normal.",
      "It is not normal.",
      "It is unitary.",
      "It is self-adjoint.",
      "It is unitarily diagonalizable."
    ]
  },
  "la06.golan.ch17.q04": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 모든 정규 행렬은 유니터리이다.",
      "\\(2I\\)는 자기수반이어서 정규이지만 \\((2I)^*(2I)=4I\\)이므로 유니터리가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every normal matrix on standard Hermitian \\(\\mathbb C^2\\) is unitary.",
      "\\(2I\\) is self-adjoint and hence normal, but \\((2I)^*(2I)=4I\\), so it is not unitary.",
      "True",
      "False"
    ]
  },
  "la06.golan.ch17.q05": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 \\(U\\)가 유니터리이고 \\(Uv=iv\\), \\(v\\ne0\\)이다. \\(U^*v\\)는?",
      "\\(U^*=U^{-1}\\)이므로 고윳값은 \\(i^{-1}=-i\\)이다.",
      "\\(v\\)",
      "\\(iv\\)",
      "\\(-v\\)",
      "\\(-iv\\)"
    ],
    "en": [
      "On standard Hermitian \\(\\mathbb C^2\\), suppose \\(U\\) is unitary and \\(Uv=iv\\), \\(v\\ne0\\). What is \\(U^*v\\)?",
      "Since \\(U^*=U^{-1}\\), the corresponding eigenvalue is \\(i^{-1}=-i\\).",
      "\\(v\\)",
      "\\(iv\\)",
      "\\(-v\\)",
      "\\(-iv\\)"
    ]
  },
  "la06.golan.ch17.q06": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^5\\)에서 유니터리 \\(U\\)가 \\(U^3=I\\), \\(\\operatorname{tr}U=2\\)를 만족한다. \\(\\dim\\ker(U-I)\\)는? 답은 정수로 입력하라.",
      "고윳값은 \\(1,\\omega,\\bar\\omega\\)이고 \\(\\omega=e^{2\\pi i/3}\\)이다. 실수 대각합 때문에 뒤 두 중복도는 같은 \\(m\\)이다. 첫 중복도 \\(a\\)는 \\(a+2m=5\\), \\(a-m=2\\)를 만족하므로 \\(a=3\\)이다."
    ],
    "en": [
      "A unitary operator on standard Hermitian \\(\\mathbb C^5\\) satisfies \\(U^3=I\\) and \\(\\operatorname{tr}U=2\\). Find \\(\\dim\\ker(U-I)\\). Enter an integer.",
      "The eigenvalues belong to \\(\\{1,\\omega,\\bar\\omega\\}\\) with \\(\\omega=e^{2\\pi i/3}\\). Reality of the trace forces equal multiplicities \\(m\\) for the latter two. The first multiplicity satisfies \\(a+2m=5\\) and \\(a-m=2\\), hence \\(a=3\\)."
    ]
  },
  "la06.golan.ch17.q07": {
    "source": [
      "표준 Hermitian 내적에서 \\(a\\in\\mathbb R\\), \\(b\\in\\mathbb C\\)일 때 \\(N=\\begin{pmatrix}1&a\\\\b&i\\end{pmatrix}\\)가 정규일 필요충분조건은?",
      "두 곱 \\(NN^*\\), \\(N^*N\\)의 우상단 성분은 각각 \\(\\bar b-ia\\), \\(a+i\\bar b\\)이다. 이를 같게 두면 \\((1-i)\\bar b=(1+i)a\\)이므로 \\(b=-ia\\)이다. 이때 \\(|b|=|a|\\)라서 대각 성분도 일치하고, 두 곱이 자기수반이므로 나머지 성분도 일치한다.",
      "\\(b=ia\\)",
      "\\(b=-ia\\)",
      "\\(b=a\\)",
      "\\(|b|=|a|\\)"
    ],
    "en": [
      "For \\(a\\in\\mathbb R\\) and \\(b\\in\\mathbb C\\), when is \\(N=\\begin{pmatrix}1&a\\\\b&i\\end{pmatrix}\\) normal for the standard Hermitian inner product?",
      "The upper-right entries of \\(NN^*\\) and \\(N^*N\\) are \\(\\bar b-ia\\) and \\(a+i\\bar b\\), respectively. Equality gives \\((1-i)\\bar b=(1+i)a\\), hence \\(b=-ia\\). This also gives \\(|b|=|a|\\) and matches the diagonal entries; the lower-left entries match by self-adjointness of the two products.",
      "\\(b=ia\\)",
      "\\(b=-ia\\)",
      "\\(b=a\\)",
      "\\(|b|=|a|\\)"
    ]
  },
  "la06.golan.ch17.q08": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^2\\)에서 \\(U=\\operatorname{diag}(1,-1)\\), \\(V=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)이다. 옳은 설명은?",
      "둘 다 유니터리이지만 \\(UV=-VU\\)이고 곱은 가역이므로 가환하지 않는다. 따라서 공통 고유기저는 없다.",
      "둘 다 정규가 아니다.",
      "공통 정규직교 고유기저가 있다.",
      "각각 유니터리이지만 공통 고유기저는 없다.",
      "\\(UV\\)는 유니터리가 아니다."
    ],
    "en": [
      "On standard Hermitian \\(\\mathbb C^2\\), let \\(U=\\operatorname{diag}(1,-1)\\) and \\(V=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\). Which statement is correct?",
      "Both are unitary, but \\(UV=-VU\\) and their product is invertible, so they do not commute. Consequently they have no common eigenbasis.",
      "Neither is normal.",
      "They have a common orthonormal eigenbasis.",
      "Each is unitary, but they have no common eigenbasis.",
      "\\(UV\\) is not unitary."
    ]
  },
  "la06.golan.ch17.q09": {
    "source": [
      "표준 Hermitian 내적의 \\(\\mathbb C^4\\)에서 정규 \\(N\\)이 \\(N^3=N\\), \\(\\operatorname{rank}N=3\\), \\(\\operatorname{tr}N=-1\\)을 만족한다. \\(\\dim\\ker(N+I)\\)는? 답은 정수로 입력하라.",
      "정규 스펙트럼 정리와 다항식으로 고윳값은 \\(0,1,-1\\)뿐이다. 양과 음의 중복도 \\(p,q\\)는 \\(p+q=3\\), \\(p-q=-1\\)이므로 \\(q=2\\)이다."
    ],
    "en": [
      "A normal operator \\(N\\) on standard Hermitian \\(\\mathbb C^4\\) satisfies \\(N^3=N\\), \\(\\operatorname{rank}N=3\\), and \\(\\operatorname{tr}N=-1\\). Find \\(\\dim\\ker(N+I)\\). Enter an integer.",
      "The normal spectral theorem and polynomial identity restrict eigenvalues to \\(0,1,-1\\). Positive and negative multiplicities satisfy \\(p+q=3\\) and \\(p-q=-1\\), so \\(q=2\\)."
    ]
  }
});
