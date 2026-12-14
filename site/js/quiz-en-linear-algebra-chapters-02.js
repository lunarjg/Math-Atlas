// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la02.hoffman.ch04.q01": {
    "source": [
      "\\(\\mathbb F_5[x]\\)에서 \\(x^3+2x+1\\)을 \\(x-2\\)로 나눈 나머지는?",
      "나머지 정리에 의해 \\(8+4+1=13\\equiv3\\pmod5\\)이다.",
      "0",
      "1",
      "3",
      "4"
    ],
    "en": [
      "What is the remainder of \\(x^3+2x+1\\) upon division by \\(x-2\\) in \\(\\mathbb F_5[x]\\)?",
      "By the remainder theorem, \\(8+4+1=13\\equiv3\\pmod5\\).",
      "0",
      "1",
      "3",
      "4"
    ]
  },
  "la02.hoffman.ch04.q02": {
    "source": [
      "\\(K=\\mathbb F_3(t)\\)에서 \\(f(x)=(x^3-t)(x-1)\\)라 하자. \\(K[x]\\)에서 \\(f\\)와 형식 미분 \\(f^{\\prime}\\)의 일계수 최대공약수는?",
      "표수가 \\(3\\)이므로 \\(f^{\\prime}(x)=x^3-t\\)이다. 이 다항식은 일계수이고 \\(f\\)를 나누므로 최대공약수이다.",
      "\\(x-1\\)",
      "\\(x^3-t\\)",
      "\\(f\\)",
      "\\(1\\)"
    ],
    "en": [
      "Let \\(K=\\mathbb F_3(t)\\) and \\(f(x)=(x^3-t)(x-1)\\). What is the monic greatest common divisor of \\(f\\) and its formal derivative \\(f^{\\prime}\\) in \\(K[x]\\)?",
      "In characteristic \\(3\\), \\(f^{\\prime}(x)=x^3-t\\). This monic polynomial divides \\(f\\), so it is their monic greatest common divisor.",
      "\\(x-1\\)",
      "\\(x^3-t\\)",
      "\\(f\\)",
      "\\(1\\)"
    ]
  },
  "la02.hoffman.ch04.q03": {
    "source": [
      "\\(\\mathbb F_2\\)에서 \\(x^4+x+1\\)의 서로 다른 근의 개수는? 답은 정수로 입력하라.",
      "두 원소 0과 1에서 모두 값이 1이다."
    ],
    "en": [
      "How many distinct roots does \\(x^4+x+1\\) have in \\(\\mathbb F_2\\)? Enter an integer.",
      "The value is 1 at both elements 0 and 1."
    ]
  },
  "la02.hoffman.ch04.q04": {
    "source": [
      "다음 중 \\(\\mathbb R[x]\\)에서 기약인 다항식은?",
      "\\(x^2+2x+3=(x+1)^2+2\\)는 실근이 없는 이차식이다. 나머지는 모두 실근이 있다.",
      "\\(x^2-2\\)",
      "\\(x^3+1\\)",
      "\\(x^2+2x+1\\)",
      "\\(x^2+2x+3\\)"
    ],
    "en": [
      "Which polynomial is irreducible in \\(\\mathbb R[x]\\)?",
      "The quadratic \\(x^2+2x+3=(x+1)^2+2\\) has no real root. Each other polynomial has a real root.",
      "\\(x^2-2\\)",
      "\\(x^3+1\\)",
      "\\(x^2+2x+1\\)",
      "\\(x^2+2x+3\\)"
    ]
  },
  "la02.hoffman.ch04.q05": {
    "source": [
      "\\(\\mathbb Q[x]\\)에서 \\((x-1)^4(x+2)^2\\)와 그 형식적 도함수의 최대공약수의 차수는? 답은 정수로 입력하라.",
      "표수 0에서는 각 근의 중복도가 도함수에서 정확히 하나씩 감소하므로 차수는 \\(3+1=4\\)이다."
    ],
    "en": [
      "What is the degree of the gcd of \\((x-1)^4(x+2)^2\\) and its formal derivative in \\(\\mathbb Q[x]\\)? Enter an integer.",
      "In characteristic zero each root multiplicity drops by exactly one in the derivative, giving degree \\(3+1=4\\)."
    ]
  },
  "la02.hoffman.ch04.q06": {
    "source": [
      "\\(\\mathbb F_3[x]\\)에서 모든 체 원소 \\(a\\)에 대해 \\(p(a)=p'(a)=0\\)인 다항식 \\(p\\)가 이루는 아이디얼의 일계수 생성원은?",
      "\\(p(a)=0\\)이면 \\(p=(x-a)q\\)로 쓸 수 있고, 이때 \\(p'(a)=q(a)\\)이다. 따라서 모든 \\(a\\)에 대해 \\((x-a)^2\\)가 \\(p\\)를 나누는 것과 동치이다. 이 인수들은 서로소이므로 생성원은 \\((x^3-x)^2\\)이다.",
      "\\((x^3-x)^2\\)",
      "\\(x^3-x\\)",
      "\\(x^6-x\\)",
      "\\((x^3-x)^3\\)"
    ],
    "en": [
      "What is the monic generator of the ideal of \\(p\\in\\mathbb F_3[x]\\) such that \\(p(a)=p'(a)=0\\) for every \\(a\\in\\mathbb F_3\\)?",
      "If \\(p(a)=0\\), write \\(p=(x-a)q\\); then \\(p'(a)=q(a)\\). Hence the conditions hold exactly when every \\((x-a)^2\\) divides \\(p\\). These factors are pairwise coprime, so their product is \\((x^3-x)^2\\).",
      "\\((x^3-x)^2\\)",
      "\\(x^3-x\\)",
      "\\(x^6-x\\)",
      "\\((x^3-x)^3\\)"
    ]
  },
  "la02.hoffman.ch04.q07": {
    "source": [
      "\\(\\mathbb F_2[x]\\)에서 \\(x^8+x^6+x^2+1\\)을 일계수 기약인수로 분해한 것은?",
      "표수 \\(2\\)에서 이 식은 \\((x^4+x^3+x+1)^2\\)이다. 안쪽 식은 \\((x+1)(x^3+1)=(x+1)^2(x^2+x+1)\\)이고 마지막 이차식은 두 체 원소 모두에서 값이 \\(1\\)이다.",
      "\\((x+1)^8\\)",
      "\\((x+1)^4(x^2+x+1)^2\\)",
      "\\((x^2+x+1)^4\\)",
      "\\((x+1)^2(x^2+x+1)^3\\)"
    ],
    "en": [
      "What is the factorization of \\(x^8+x^6+x^2+1\\) into monic irreducibles in \\(\\mathbb F_2[x]\\)?",
      "In characteristic \\(2\\) the polynomial equals \\((x^4+x^3+x+1)^2\\). The inner polynomial is \\((x+1)(x^3+1)=(x+1)^2(x^2+x+1)\\), and the last quadratic takes value \\(1\\) at both field elements.",
      "\\((x+1)^8\\)",
      "\\((x+1)^4(x^2+x+1)^2\\)",
      "\\((x^2+x+1)^4\\)",
      "\\((x+1)^2(x^2+x+1)^3\\)"
    ]
  },
  "la02.hoffman.ch04.q08": {
    "source": [
      "\\(\\mathbb F_3[x]\\)에서 차수가 \\(5\\) 미만인 다항식 중 \\(x^2\\)로 나눈 나머지가 \\(1+x\\)이고 \\(x(x-1)\\)로 나눈 나머지가 \\(1+2x\\)인 것은 몇 개인가? 답은 정수로 입력하라.",
      "\\(1+x+x^2\\)가 두 조건을 만족한다. 두 해의 차이는 \\(x^2\\)와 \\(x(x-1)\\) 둘 다로 나누어져야 하므로 최소공배수 \\(x^2(x-1)\\)의 배수이다. 차수가 \\(5\\) 미만일 때 이 배수의 몫은 차수가 \\(2\\) 미만이어서 \\(3^2=9\\)개의 해가 있다."
    ],
    "en": [
      "How many polynomials of degree less than \\(5\\) in \\(\\mathbb F_3[x]\\) have remainder \\(1+x\\) modulo \\(x^2\\) and remainder \\(1+2x\\) modulo \\(x(x-1)\\)? Enter an integer.",
      "The polynomial \\(1+x+x^2\\) satisfies both conditions. Two solutions differ by a multiple of both moduli, hence by a multiple of their least common multiple \\(x^2(x-1)\\). The multiplier has degree less than \\(2\\), giving \\(3^2=9\\) solutions."
    ]
  },
  "la02.hoffman.ch04.q09": {
    "source": [
      "임의의 체 위에서 도함수가 0인 비상수 다항식은 반드시 기약이 아니다.",
      "반례는 \\(\\mathbb F_2(t)[x]\\)의 \\(x^2-t\\)이다. 도함수는 0이지만 \\(t\\)의 영점 차수가 홀수이므로 유리함수의 제곱이 될 수 없다. 따라서 이차식은 근이 없어 기약이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Over every field, a nonconstant polynomial with zero formal derivative must be reducible.",
      "A counterexample is \\(x^2-t\\) over \\(\\mathbb F_2(t)\\). Its derivative is zero, but \\(t\\) has odd order at zero and cannot be a square of a rational function. Thus the quadratic has no root and is irreducible.",
      "True",
      "False"
    ]
  },
  "la02.hoffman.ch10.q01": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(B(u,v)=u_1v_2-u_2v_1\\)의 표준기저 행렬은?",
      "행렬의 \\((i,j)\\) 성분은 \\(B(e_i,e_j)\\)이다.",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)"
    ],
    "en": [
      "What is the standard-basis matrix of \\(B(u,v)=u_1v_2-u_2v_1\\) on \\(\\mathbb R^2\\)?",
      "The \\((i,j)\\) entry is \\(B(e_i,e_j)\\).",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)"
    ]
  },
  "la02.hoffman.ch10.q02": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(B(u,v)=(u_1+u_2)(v_1+v_2)\\)의 근기의 차원은? 답은 정수로 입력하라.",
      "근기는 \\(u_1+u_2=0\\)인 평면이다."
    ],
    "en": [
      "What is the dimension of the radical of \\(B(u,v)=(u_1+u_2)(v_1+v_2)\\) on \\(\\mathbb R^3\\)? Enter an integer.",
      "The radical is the plane defined by \\(u_1+u_2=0\\)."
    ]
  },
  "la02.hoffman.ch10.q03": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(B(u,v)=u_1v_2\\)일 때, 모든 \\(v\\)에 대해 \\(B(u,v)=0\\)인 \\(u\\)들의 공간(왼쪽 근기)은?",
      "모든 \\(v_2\\)에 대해 값이 0이려면 \\(u_1=0\\)이어야 한다.",
      "\\(\\mathbb R^2\\)",
      "\\(\\operatorname{span}(e_1)\\)",
      "\\(\\operatorname{span}(e_2)\\)",
      "\\(\\{0\\}\\)"
    ],
    "en": [
      "What is the left radical \\(\\{u:B(u,v)=0\\text{ for all }v\\}\\) of \\(B(u,v)=u_1v_2\\) on \\(\\mathbb R^2\\)?",
      "Vanishing for every \\(v_2\\) is equivalent to \\(u_1=0\\).",
      "\\(\\mathbb R^2\\)",
      "\\(\\operatorname{span}(e_1)\\)",
      "\\(\\operatorname{span}(e_2)\\)",
      "\\(\\{0\\}\\)"
    ]
  },
  "la02.hoffman.ch10.q04": {
    "source": [
      "실수 위에서 \\(\\operatorname{diag}(2,-3,0)\\)과 합동인 행렬은?",
      "실베스터 관성 법칙에 의해 양, 음, 영의 개수가 각각 하나인 행렬만 가능하다.",
      "\\(\\operatorname{diag}(1,1,0)\\)",
      "\\(\\operatorname{diag}(-1,0,1)\\)",
      "\\(\\operatorname{diag}(-1,-1,0)\\)",
      "\\(\\operatorname{diag}(1,-1,1)\\)"
    ],
    "en": [
      "Which matrix is congruent over the reals to \\(\\operatorname{diag}(2,-3,0)\\)?",
      "By Sylvester’s law of inertia, the matrix must have exactly one positive, one negative, and one zero diagonal entry among the given diagonal matrices.",
      "\\(\\operatorname{diag}(1,1,0)\\)",
      "\\(\\operatorname{diag}(-1,0,1)\\)",
      "\\(\\operatorname{diag}(-1,-1,0)\\)",
      "\\(\\operatorname{diag}(1,-1,1)\\)"
    ]
  },
  "la02.hoffman.ch10.q05": {
    "source": [
      "\\(\\mathbb R^4\\)에서 행렬이 \\(\\operatorname{diag}(1,1,-1,-1)\\)인 형식에 대해 \\(W=\\operatorname{span}(e_1,e_3)\\)의 직교여공간 차원은? 답은 정수로 입력하라.",
      "직교 조건은 첫째와 셋째 좌표가 0이라는 독립 조건 두 개이다."
    ],
    "en": [
      "For the form on \\(\\mathbb R^4\\) with matrix \\(\\operatorname{diag}(1,1,-1,-1)\\), what is the dimension of the orthogonal complement of \\(W=\\operatorname{span}(e_1,e_3)\\)? Enter an integer.",
      "Orthogonality imposes two independent conditions: the first and third coordinates vanish."
    ]
  },
  "la02.hoffman.ch10.q06": {
    "source": [
      "\\(\\mathbb Q\\) 위에서 \\(I_2\\)와 합동인 행렬은?",
      "\\((1,1),(1,-1)\\)을 열로 쓰면 \\(\\operatorname{diag}(2,2)\\)를 얻는다. \\(\\operatorname{diag}(1,3)\\)은 행렬식이 제곱이 아니고, \\(-I_2\\)는 음의 정부호이다. \\(3I_2\\)가 합동이라면 첫 열의 제곱길이가 \\(3\\)이어야 한다. 그러나 기약 정수 표현에서 \\(a^2+b^2=3c^2\\)는 법 \\(3\\)으로 \\(3\\mid a,b\\)를 주고 다시 \\(3\\mid c\\)를 강제하므로 불가능하다.",
      "\\(\\operatorname{diag}(1,3)\\)",
      "\\(3I_2\\)",
      "\\(-I_2\\)",
      "\\(2I_2\\)"
    ],
    "en": [
      "Which matrix is congruent to \\(I_2\\) over \\(\\mathbb Q\\)?",
      "Columns \\((1,1),(1,-1)\\) give \\(\\operatorname{diag}(2,2)\\). For \\(\\operatorname{diag}(1,3)\\) the determinant is not a square, and \\(-I_2\\) is negative definite. Congruence with \\(3I_2\\) would require the first column to have squared length \\(3\\). But with coprime integers, \\(a^2+b^2=3c^2\\) forces \\(3\\mid a,b\\) modulo \\(3\\), then \\(3\\mid c\\), a contradiction.",
      "\\(\\operatorname{diag}(1,3)\\)",
      "\\(3I_2\\)",
      "\\(-I_2\\)",
      "\\(2I_2\\)"
    ]
  },
  "la02.hoffman.ch10.q07": {
    "source": [
      "\\(\\mathbb F_2\\) 위에서 비퇴화 대칭 쌍선형형식의 행렬 \\(A=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)와 단위행렬 \\(I_2\\)에 관한 옳은 설명은?",
      "\\(A\\)는 모든 벡터에서 자기쌍이 0인 교대형식이지만 \\(I_2\\)는 첫 표준기저 벡터에서 자기쌍이 1이다. 교대성은 합동 불변량이다.",
      "합동이며 둘 다 교대형식이다.",
      "합동이며 둘 다 교대형식이 아니다.",
      "합동이 아니며 \\(A\\)만 교대형식이다.",
      "합동이 아니며 단위행렬만 교대형식이다."
    ],
    "en": [
      "Over \\(\\mathbb F_2\\), which statement about the nonsingular symmetric bilinear form matrices \\(A=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\) and \\(I_2\\) is correct?",
      "The form with matrix \\(A\\) is alternating, whereas the self-pairing of the first standard basis vector for \\(I_2\\) is 1. Alternation is invariant under congruence.",
      "They are congruent and both alternating.",
      "They are congruent and neither is alternating.",
      "They are not congruent and only \\(A\\) is alternating.",
      "They are not congruent and only the identity matrix is alternating."
    ]
  },
  "la02.hoffman.ch10.q08": {
    "source": [
      "실수 위 대칭형식의 관성이 \\((3,2,1)\\)이다(양, 음, 영 순서). 모든 \\(u,v\\in W\\)에 대해 \\(B(u,v)=0\\)인 부분공간 \\(W\\)의 최대 차원은? 답은 정수로 입력하라.",
      "근기로 몫을 취하면 부호수는 \\((3,2)\\)이다. 완전 등방 부분공간의 음의 성분으로의 사영은 단사이므로 차원은 최대 2이다. 정규화된 양·음 기저를 두 쌍 더한 벡터들과 근기 기저를 취하면 차원 3을 달성한다."
    ],
    "en": [
      "A real symmetric form has inertia \\((3,2,1)\\) (positive, negative, zero). What is the maximum dimension of a subspace \\(W\\) satisfying \\(B(u,v)=0\\) for all \\(u,v\\in W\\)? Enter an integer.",
      "Quotienting by the radical gives signature \\((3,2)\\). Projection of a totally isotropic subspace onto the negative summand is injective, so its dimension is at most 2. Two sums of paired normalized positive and negative basis vectors together with a radical basis vector attain dimension 3."
    ]
  },
  "la02.hoffman.ch10.q09": {
    "source": [
      "실수 위의 비퇴화 대칭형식에서 모든 부분공간 \\(W\\)는 \\(V=W\\oplus W^\\perp\\)를 만족한다.",
      "반례로 행렬 \\(\\operatorname{diag}(1,-1)\\)과 \\(W=\\operatorname{span}((1,1))\\)을 취하면 \\(W^\\perp=W\\)이다. 전체 형식의 비퇴화성만으로 제한 형식의 비퇴화성이 보장되지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a nonsingular symmetric form over the reals, every subspace \\(W\\) satisfies \\(V=W\\oplus W^\\perp\\).",
      "For a counterexample take matrix \\(\\operatorname{diag}(1,-1)\\) and \\(W=\\operatorname{span}((1,1))\\). Then \\(W^\\perp=W\\). Nonsingularity of the ambient form does not guarantee nonsingularity of its restriction.",
      "True",
      "False"
    ]
  }
});
