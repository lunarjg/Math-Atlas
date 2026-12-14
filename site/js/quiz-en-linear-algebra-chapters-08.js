// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la08.golan.ch12.q01": {
    "source": [
      "\\(\\mathbb R^3\\)의 표준기저에서 \\(A e_1=e_2\\), \\(A e_2=e_2+e_3\\)인 선형 연산자 \\(A\\)에 대해 \\(\\mathcal K_2(A,e_1)=\\operatorname{span}\\{e_1,Ae_1\\}\\)은?",
      "생성 벡터는 \\(e_1\\)과 \\(Ae_1=e_2\\)이다. \\(A^2e_1\\)은 이 단계에 포함되지 않는다.",
      "\\(\\operatorname{span}\\{e_1\\}\\)",
      "\\(\\operatorname{span}\\{e_1,e_2\\}\\)",
      "\\(\\operatorname{span}\\{e_2,e_3\\}\\)",
      "\\(\\operatorname{span}\\{e_1,e_2+e_3\\}\\)"
    ],
    "en": [
      "In the standard basis of \\(\\mathbb R^3\\), let \\(A e_1=e_2\\) and \\(A e_2=e_2+e_3\\). What is \\(\\mathcal K_2(A,e_1)=\\operatorname{span}\\{e_1,Ae_1\\}\\)?",
      "The generating vectors are \\(e_1\\) and \\(Ae_1=e_2\\). The vector \\(A^2e_1\\) is not included at this step.",
      "\\(\\operatorname{span}\\{e_1\\}\\)",
      "\\(\\operatorname{span}\\{e_1,e_2\\}\\)",
      "\\(\\operatorname{span}\\{e_2,e_3\\}\\)",
      "\\(\\operatorname{span}\\{e_1,e_2+e_3\\}\\)"
    ]
  },
  "la08.golan.ch12.q02": {
    "source": [
      "실수에서 \\(A=\\operatorname{diag}(2,2,-1)\\), \\(b=(0,1,1)^T\\)라 하자. \\(p(A)b=0\\)을 만족하는 최소 차수의 최고차항 계수 1인 다항식은?",
      "\\(b\\)가 고윳값 2와 \\(-1\\)의 고유공간에 모두 비영 성분을 가지므로 두 값에서 다항식이 0이어야 한다.",
      "\\(t-2\\)",
      "\\((t-2)^2\\)",
      "\\((t-2)(t+1)\\)",
      "\\((t-2)^2(t+1)\\)"
    ],
    "en": [
      "Over the reals let \\(A=\\operatorname{diag}(2,2,-1)\\) and \\(b=(0,1,1)^T\\). What is the monic polynomial of least degree with \\(p(A)b=0\\)?",
      "The vector \\(b\\) has a nonzero component in each of the eigenspaces for 2 and \\(-1\\), so the polynomial must vanish at both values.",
      "\\(t-2\\)",
      "\\((t-2)^2\\)",
      "\\((t-2)(t+1)\\)",
      "\\((t-2)^2(t+1)\\)"
    ]
  },
  "la08.golan.ch12.q03": {
    "source": [
      "\\(\\mathbb R^4\\)의 표준기저에서 \\(Ae_1=0\\), \\(Ae_j=e_{j-1}\\) (\\(2\\le j\\le4\\))이고 \\(b=e_2+e_4\\)이다. \\(\\operatorname{span}\\{b,Ab,A^2b,A^3b\\}\\)의 차원은? 답은 정수로 입력하라.",
      "네 벡터의 비영 성분 가운데 가장 높은 기저 색인은 각각 4, 3, 2, 1이므로 선형독립이다."
    ],
    "en": [
      "In the standard basis of \\(\\mathbb R^4\\), let \\(Ae_1=0\\), \\(Ae_j=e_{j-1}\\) for \\(2\\le j\\le4\\), and \\(b=e_2+e_4\\). What is the dimension of \\(\\operatorname{span}\\{b,Ab,A^2b,A^3b\\}\\)? Enter an integer.",
      "The largest index of a nonzero coordinate in these four vectors is respectively 4, 3, 2, and 1, so they are linearly independent."
    ]
  },
  "la08.golan.ch12.q04": {
    "source": [
      "실수 벡터 \\(v,w\\)가 선형독립이고 \\(Av=v+w\\), \\(Aw=2w\\)이다. \\(A^4v\\)를 \\(v,w\\)의 선형결합으로 쓸 때 \\(w\\)의 계수는? 답은 정수로 입력하라.",
      "\\(A^jv=v+c_jw\\)에서 \\(c_0=0\\), \\(c_{j+1}=1+2c_j\\)이므로 \\(c_4=15\\)이다."
    ],
    "en": [
      "Let \\(v,w\\) be linearly independent real vectors with \\(Av=v+w\\) and \\(Aw=2w\\). What is the coefficient of \\(w\\) in \\(A^4v\\) expressed in terms of \\(v,w\\)? Enter an integer.",
      "Writing \\(A^jv=v+c_jw\\) gives \\(c_0=0\\) and \\(c_{j+1}=1+2c_j\\), hence \\(c_4=15\\)."
    ]
  },
  "la08.golan.ch12.q05": {
    "source": [
      "\\(A\\)가 가역이면 모든 비영 벡터 \\(b\\)의 Krylov 부분공간 \\(\\operatorname{span}\\{A^j b:j\\ge0\\}\\)은 전체 공간이다.",
      "차원이 2 이상일 때 항등 연산자를 취하면 모든 생성 벡터가 \\(b\\)이고 Krylov 부분공간은 1차원이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(A\\) is invertible, the Krylov subspace \\(\\operatorname{span}\\{A^j b:j\\ge0\\}\\) of every nonzero vector \\(b\\) is the whole space.",
      "For the identity operator in dimension at least two, every generating vector equals \\(b\\), and the Krylov subspace is one-dimensional.",
      "True",
      "False"
    ]
  },
  "la08.golan.ch12.q06": {
    "source": [
      "\\(A=\\begin{pmatrix}0&-2\\\\2&0\\end{pmatrix}\\), \\(b=(3,4)^T\\)라 하자. 유클리드 노름에서 \\(x\\in\\operatorname{span}\\{b\\}\\)에 대한 최소 잔차 \\(\\min\\|b-Ax\\|_2\\)는?",
      "\\(A^T=-A\\)이므로 \\(Ab\\perp b\\)이다. 따라서 \\(x=\\alpha b\\)에 대해 잔차의 제곱은 \\(\\|b\\|_2^2+\\alpha^2\\|Ab\\|_2^2\\)이고 최소 노름은 5이다.",
      "0",
      "2",
      "4",
      "5"
    ],
    "en": [
      "Let \\(A=\\begin{pmatrix}0&-2\\\\2&0\\end{pmatrix}\\) and \\(b=(3,4)^T\\). In the Euclidean norm, what is the minimum residual \\(\\min\\|b-Ax\\|_2\\) over \\(x\\in\\operatorname{span}\\{b\\}\\)?",
      "Since \\(A^T=-A\\), we have \\(Ab\\perp b\\). For \\(x=\\alpha b\\) the squared residual is \\(\\|b\\|_2^2+\\alpha^2\\|Ab\\|_2^2\\), so the minimum norm is 5.",
      "0",
      "2",
      "4",
      "5"
    ]
  },
  "la08.golan.ch12.q07": {
    "source": [
      "실수에서 \\(A=J_3(2)\\oplus J_2(-1)\\)이고 각 Jordan 블록의 초대각 성분은 1이다. \\(b=(p,q,r,s,u)^T\\)의 소거 다항식 중 최소 차수의 최고차항 계수 1인 다항식이 \\((t-2)^2(t+1)\\)일 조건은?",
      "각 블록에서는 마지막 비영 좌표의 색인이 필요한 멱영 차수이다. 두 블록에서 이 색인이 각각 2, 1이어야 하고 서로 다른 고윳값의 인수는 곱해진다.",
      "\\(r=u=0,\\ q\\ne0,\\ s\\ne0\\)",
      "\\(r\\ne0,\\ u=0,\\ s\\ne0\\)",
      "\\(q\\ne0,\\ r=0,\\ u\\ne0\\)",
      "\\(r=u=0,\\ q=0,\\ p\\ne0,\\ s\\ne0\\)"
    ],
    "en": [
      "Over the reals, let \\(A=J_3(2)\\oplus J_2(-1)\\) with ones on the superdiagonal of each Jordan block. For \\(b=(p,q,r,s,u)^T\\), which condition makes \\((t-2)^2(t+1)\\) the monic polynomial of least degree annihilating \\(b\\) under \\(A\\)?",
      "In each block, the index of the last nonzero coordinate determines the required nilpotent order. These indices must be 2 and 1, respectively, and the factors for distinct eigenvalues multiply.",
      "\\(r=u=0,\\ q\\ne0,\\ s\\ne0\\)",
      "\\(r\\ne0,\\ u=0,\\ s\\ne0\\)",
      "\\(q\\ne0,\\ r=0,\\ u\\ne0\\)",
      "\\(r=u=0,\\ q=0,\\ p\\ne0,\\ s\\ne0\\)"
    ]
  },
  "la08.golan.ch12.q08": {
    "source": [
      "\\(b,Ab,A^2b\\)가 선형독립이며 \\(A^3b=-2b+5Ab-3A^2b\\)이다. 이 세 벡터가 생성하는 불변 부분공간에 대한 \\(A\\)의 제한의 행렬식은? 답은 정수로 입력하라.",
      "Krylov 기저에서 제한 행렬의 열은 \\((0,1,0)^T\\), \\((0,0,1)^T\\), \\((-2,5,-3)^T\\)이므로 행렬식은 \\(-2\\)이다."
    ],
    "en": [
      "Suppose \\(b,Ab,A^2b\\) are linearly independent and \\(A^3b=-2b+5Ab-3A^2b\\). What is the determinant of the restriction of \\(A\\) to the invariant span of these vectors? Enter an integer.",
      "In the Krylov basis the matrix columns are \\((0,1,0)^T\\), \\((0,0,1)^T\\), and \\((-2,5,-3)^T\\), giving determinant \\(-2\\)."
    ]
  },
  "la08.golan.ch12.q09": {
    "source": [
      "실대칭 연산자 \\(A\\)에서 \\(\\|b\\|_2=1\\), \\(\\langle b,Ab\\rangle=0\\), \\(\\|Ab\\|_2=2\\), \\(\\langle Ab,A^2b\\rangle=12\\)이다. \\(\\operatorname{span}\\{b,Ab\\}\\)가 \\(A\\)-불변이면 이 부분공간에 대한 제한의 고윳값은?",
      "정규직교기저 \\(b,Ab/2\\)에서 제한 행렬은 \\(\\begin{pmatrix}0&2\\\\2&3\\end{pmatrix}\\)이다. 특성다항식 \\(t^2-3t-4\\)의 근은 \\(-1,4\\)이다.",
      "\\(0,3\\)",
      "\\(-2,2\\)",
      "\\(-1,4\\)",
      "\\(-4,1\\)"
    ],
    "en": [
      "Let \\(A\\) be real symmetric and suppose \\(\\|b\\|_2=1\\), \\(\\langle b,Ab\\rangle=0\\), \\(\\|Ab\\|_2=2\\), and \\(\\langle Ab,A^2b\\rangle=12\\). If \\(\\operatorname{span}\\{b,Ab\\}\\) is \\(A\\)-invariant, what are the eigenvalues of the restriction?",
      "In the orthonormal basis \\(b,Ab/2\\), the restriction has matrix \\(\\begin{pmatrix}0&2\\\\2&3\\end{pmatrix}\\). Its characteristic polynomial \\(t^2-3t-4\\) has roots \\(-1,4\\).",
      "\\(0,3\\)",
      "\\(-2,2\\)",
      "\\(-1,4\\)",
      "\\(-4,1\\)"
    ]
  },
  "la08.golan.ch18.q01": {
    "source": [
      "표준 유클리드 내적에서 \\(A=\\operatorname{diag}(4,0,-2)\\)의 Moore–Penrose 유사역행렬은?",
      "대각의 비영 성분만 역수를 취한다. 첫째와 셋째 좌표에서 역을 취하면 네 가지 Penrose 조건을 만족한다.",
      "\\(\\operatorname{diag}(1/4,0,-1/2)\\)",
      "\\(\\operatorname{diag}(1/4,1,-1/2)\\)",
      "\\(\\operatorname{diag}(4,0,-2)\\)",
      "\\(\\operatorname{diag}(1/4,0,1/2)\\)"
    ],
    "en": [
      "With the standard Euclidean inner product, what is the Moore–Penrose pseudoinverse of \\(A=\\operatorname{diag}(4,0,-2)\\)?",
      "Reciprocate only the nonzero diagonal entries. Inverting on the first and third coordinates gives all four Penrose identities.",
      "\\(\\operatorname{diag}(1/4,0,-1/2)\\)",
      "\\(\\operatorname{diag}(1/4,1,-1/2)\\)",
      "\\(\\operatorname{diag}(4,0,-2)\\)",
      "\\(\\operatorname{diag}(1/4,0,1/2)\\)"
    ]
  },
  "la08.golan.ch18.q02": {
    "source": [
      "영이 아닌 두 실수 열벡터 \\(u,v\\)에 대해 \\(A=uv^T\\)이다. 표준 유클리드 내적에서 \\(A^\\dagger\\)는?",
      "\\(A\\)는 \\(\\operatorname{span}(v)\\)의 단위벡터를 \\(\\|u\\|_2\\|v\\|_2\\)배의 \\(u\\) 방향 단위벡터로 보낸다. 역은 이 일차원 방향에서만 취한다.",
      "\\(uv^T/(\\|u\\|_2^2\\|v\\|_2^2)\\)",
      "\\(vu^T/(\\|u\\|_2^2\\|v\\|_2^2)\\)",
      "\\(vu^T/(\\|u\\|_2\\|v\\|_2)\\)",
      "\\(vu^T\\)"
    ],
    "en": [
      "For nonzero real column vectors \\(u,v\\), let \\(A=uv^T\\). What is \\(A^\\dagger\\) with the standard Euclidean inner products?",
      "The map \\(A\\) sends the unit vector along \\(v\\) to \\(\\|u\\|_2\\|v\\|_2\\) times the unit vector along \\(u\\). Invert only on that one-dimensional range.",
      "\\(uv^T/(\\|u\\|_2^2\\|v\\|_2^2)\\)",
      "\\(vu^T/(\\|u\\|_2^2\\|v\\|_2^2)\\)",
      "\\(vu^T/(\\|u\\|_2\\|v\\|_2)\\)",
      "\\(vu^T\\)"
    ]
  },
  "la08.golan.ch18.q03": {
    "source": [
      "표준 유클리드 내적에서 \\(A:\\mathbb R^3\\to\\mathbb R^2\\)를 \\(A(x,y,z)=(x+y,z)\\)로 정의한다. \\(A^\\dagger(8,3)^T\\)의 첫째 좌표는? 답은 정수로 입력하라.",
      "정확한 해에서 \\(x+y=8\\), \\(z=3\\)이다. 최소 노름을 가지려면 핵의 방향 \\((1,-1,0)^T\\)에 직교해야 하므로 \\(x=y=4\\)이다."
    ],
    "en": [
      "With standard Euclidean inner products, define \\(A:\\mathbb R^3\\to\\mathbb R^2\\) by \\(A(x,y,z)=(x+y,z)\\). What is the first coordinate of \\(A^\\dagger(8,3)^T\\)? Enter an integer.",
      "An exact solution obeys \\(x+y=8\\) and \\(z=3\\). The minimum-norm solution is orthogonal to the kernel direction \\((1,-1,0)^T\\), so \\(x=y=4\\)."
    ]
  },
  "la08.golan.ch18.q04": {
    "source": [
      "실수 행렬 \\(A\\)의 열이 \\((1,0,1)^T\\), \\((0,1,1)^T\\), \\((2,1,3)^T\\)이다. \\(\\operatorname{tr}(AA^\\dagger)\\)는? 답은 정수로 입력하라.",
      "\\(AA^\\dagger\\)는 열공간으로의 직교사영이다. 처음 두 열은 독립이고 셋째는 첫 열의 두 배와 둘째 열의 합이므로 그 사영의 랭크는 2이다."
    ],
    "en": [
      "A real matrix \\(A\\) has columns \\((1,0,1)^T\\), \\((0,1,1)^T\\), and \\((2,1,3)^T\\). What is \\(\\operatorname{tr}(AA^\\dagger)\\)? Enter an integer.",
      "The matrix \\(AA^\\dagger\\) is the orthogonal projector onto the column space. The first two columns are independent and the third is twice the first plus the second, so the projector has rank 2."
    ]
  },
  "la08.golan.ch18.q05": {
    "source": [
      "모든 실수 정사각행렬 \\(A\\)에서 \\(AA^\\dagger=A^\\dagger A\\)이다.",
      "\\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)이면 \\(AA^\\dagger\\)는 첫 좌표축으로, \\(A^\\dagger A\\)는 둘째 좌표축으로 사영한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every real square matrix \\(A\\) satisfies \\(AA^\\dagger=A^\\dagger A\\).",
      "For \\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), the products \\(AA^\\dagger\\) and \\(A^\\dagger A\\) project onto the first and second coordinate axes, respectively.",
      "True",
      "False"
    ]
  },
  "la08.golan.ch18.q06": {
    "source": [
      "표준 유클리드 내적에서 \\(A=\\begin{pmatrix}1&0&1\\\\0&1&1\\\\1&1&2\\end{pmatrix}\\), \\(b=(1,0,0)^T\\)이다. \\(A^\\dagger b\\)는?",
      "열공간의 법선은 \\(n=(1,1,-1)^T\\)이므로 \\(b\\)의 사영은 \\((2,-1,1)^T/3\\)이다. \\(A(x,y,z)^T\\)를 이 사영과 같게 하고 핵에 직교한다는 조건 \\(z=x+y\\)를 사용하면 \\((5,-4,1)^T/9\\)를 얻는다.",
      "\\((2,-1,0)^T/3\\)",
      "\\((1,0,0)^T\\)",
      "\\((5,-4,1)^T/9\\)",
      "\\((2,-1,1)^T/3\\)"
    ],
    "en": [
      "With the standard Euclidean inner product, let \\(A=\\begin{pmatrix}1&0&1\\\\0&1&1\\\\1&1&2\\end{pmatrix}\\) and \\(b=(1,0,0)^T\\). What is \\(A^\\dagger b\\)?",
      "A normal to the column space is \\(n=(1,1,-1)^T\\), so the projection of \\(b\\) is \\((2,-1,1)^T/3\\). Equating \\(A(x,y,z)^T\\) to that projection and imposing \\(z=x+y\\) for orthogonality to the kernel gives \\((5,-4,1)^T/9\\).",
      "\\((2,-1,0)^T/3\\)",
      "\\((1,0,0)^T\\)",
      "\\((5,-4,1)^T/9\\)",
      "\\((2,-1,1)^T/3\\)"
    ]
  },
  "la08.golan.ch18.q07": {
    "source": [
      "표준 유클리드 내적에서 \\(A=\\begin{pmatrix}1&1\\end{pmatrix}\\), \\(B=\\begin{pmatrix}1\\\\0\\end{pmatrix}\\)이다. 스칼라 \\((AB)^\\dagger\\)와 \\(B^\\dagger A^\\dagger\\)를 이 순서대로 구하라.",
      "\\(AB=1\\)이므로 첫 값은 1이다. \\(A^\\dagger=(1,1)^T/2\\), \\(B^\\dagger=(1,0)\\)이므로 두 번째 값은 \\(1/2\\)이다.",
      "\\((1,1)\\)",
      "\\((1/2,1)\\)",
      "\\((1/2,1/2)\\)",
      "\\((1,1/2)\\)"
    ],
    "en": [
      "With standard Euclidean inner products, let \\(A=\\begin{pmatrix}1&1\\end{pmatrix}\\) and \\(B=\\begin{pmatrix}1\\\\0\\end{pmatrix}\\). Find the scalars \\((AB)^\\dagger\\) and \\(B^\\dagger A^\\dagger\\), in that order.",
      "Since \\(AB=1\\), the first value is 1. Since \\(A^\\dagger=(1,1)^T/2\\) and \\(B^\\dagger=(1,0)\\), the second value is \\(1/2\\).",
      "\\((1,1)\\)",
      "\\((1/2,1)\\)",
      "\\((1/2,1/2)\\)",
      "\\((1,1/2)\\)"
    ]
  },
  "la08.golan.ch18.q08": {
    "source": [
      "어떤 실수 \\(4\\times3\\) 행렬 \\(A\\)에 대해 \\(A^TA\\)의 스펙트럼은 중복도를 포함하여 \\(0,1/2,1/25\\)이다. \\(\\operatorname{tr}((A^\\dagger)^T A^\\dagger)\\)는? 답은 정수로 입력하라.",
      "비영 특잇값은 유사역행렬에서 역수가 된다. 따라서 \\((A^\\dagger)^T A^\\dagger\\)의 비영 고윳값은 2와 25이며 대각합은 27이다."
    ],
    "en": [
      "A real \\(4\\times3\\) matrix \\(A\\) has \\(A^TA\\) eigenvalues \\(0,1/2,1/25\\), counted with multiplicity. What is \\(\\operatorname{tr}((A^\\dagger)^T A^\\dagger)\\)? Enter an integer.",
      "Nonzero singular values are reciprocated by the pseudoinverse. Thus the nonzero eigenvalues of \\((A^\\dagger)^T A^\\dagger\\) are 2 and 25, giving trace 27."
    ]
  },
  "la08.golan.ch18.q09": {
    "source": [
      "실수 \\(m\\times n\\) 행렬 \\(A\\)에 대해 어떤 유한한 극한이 항상 \\(A^\\dagger\\)와 같은가? \\(\\varepsilon\\)은 양수에서 0으로 수렴한다.",
      "특잇값 분해에서 \\((A^TA+\\varepsilon I_n)^{-1}A^T\\)는 각 특잇값을 \\(\\sigma/(\\sigma^2+\\varepsilon)\\)로 바꾼다. 극한은 \\(\\sigma>0\\)에서 \\(1/\\sigma\\), \\(\\sigma=0\\)에서 0이다.",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)^{-1}\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)^{-1}A^T\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}\\varepsilon(A^TA+\\varepsilon I_n)^{-1}A^T\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)A^T\\)"
    ],
    "en": [
      "For a real \\(m\\times n\\) matrix \\(A\\), which limit always exists and equals \\(A^\\dagger\\)? In each case \\(\\varepsilon\\) decreases to zero through positive values.",
      "In a singular value decomposition, \\((A^TA+\\varepsilon I_n)^{-1}A^T\\) replaces each singular value by \\(\\sigma/(\\sigma^2+\\varepsilon)\\). The limit is \\(1/\\sigma\\) for \\(\\sigma>0\\) and zero for \\(\\sigma=0\\).",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)^{-1}\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)^{-1}A^T\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}\\varepsilon(A^TA+\\varepsilon I_n)^{-1}A^T\\)",
      "\\(\\lim_{\\varepsilon\\downarrow0}(A^TA+\\varepsilon I_n)A^T\\)"
    ]
  }
});
