// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sy10.audin.ch07.q01": {
    "source": [
      "\\(\\mathbb R^4\\)의 좌표 순서를 \\((q_1,q_2,p_1,p_2)\\)로 두고 \\(\\omega=dq_1\\wedge dp_1+dq_2\\wedge dp_2\\)를 사용한다. 다음 대각행렬 중 어느 것이 심플렉틱인가?",
      "대각 성분을 \\((a,b,c,d)\\)라고 하면 두 쐐기곱의 계수가 각각 \\(ac,bd\\)가 된다. 네 후보 모두 행렬식은 \\(1\\)이지만, 두 계수가 모두 \\(1\\)인 것은 두 번째뿐이다.",
      "\\(\\operatorname{diag}(2,1/2,1,1)\\)",
      "\\(\\operatorname{diag}(2,1,1/2,1)\\)",
      "\\(\\operatorname{diag}(1,2,1/2,1)\\)",
      "\\(\\operatorname{diag}(2,1,1,1/2)\\)"
    ],
    "en": [
      "Use coordinates \\((q_1,q_2,p_1,p_2)\\) and \\(\\omega=dq_1\\wedge dp_1+dq_2\\wedge dp_2\\) on \\(\\mathbb R^4\\). Which diagonal matrix is symplectic?",
      "For diagonal entries \\((a,b,c,d)\\), the two wedge terms acquire factors \\(ac,bd\\), respectively. All four matrices have determinant \\(1\\), but only the second has both factors equal to \\(1\\).",
      "\\(\\operatorname{diag}(2,1/2,1,1)\\)",
      "\\(\\operatorname{diag}(2,1,1/2,1)\\)",
      "\\(\\operatorname{diag}(1,2,1/2,1)\\)",
      "\\(\\operatorname{diag}(2,1,1,1/2)\\)"
    ]
  },
  "sy10.audin.ch07.q02": {
    "source": [
      "표준 \\(\\mathbb R^{2n}\\)에서 전단 \\((q,p)\\mapsto(q+Bp,p)\\)가 심플렉틱일 필요충분조건은?",
      "당김 형식의 추가항은 \\(\\sum_{ij}B_{ij}dp_j\\wedge dp_i\\)이므로 대칭성이 필요충분하다.",
      "B가 가역",
      "B가 반대칭",
      "B가 대칭",
      "B가 양의 정부호"
    ],
    "en": [
      "When is the shear \\((q,p)\\mapsto(q+Bp,p)\\) on standard \\(\\mathbb R^{2n}\\) symplectic?",
      "The extra term in the pullback is \\(\\sum_{ij}B_{ij}dp_j\\wedge dp_i\\), which vanishes exactly when B is symmetric.",
      "B is invertible",
      "B is skew-symmetric",
      "B is symmetric",
      "B is positive definite"
    ]
  },
  "sy10.audin.ch07.q03": {
    "source": [
      "\\(Sp(2n,\\mathbb R)\\)의 표준 극분해에 의한 변형수축 대상은?",
      "극분해의 양의 심플렉틱 인자를 거듭제곱으로 항등원까지 수축하면 직교 심플렉틱 인자만 남는다.",
      "\\(U(n)\\)",
      "\\(O(2n)\\)",
      "\\(GL(n,\\mathbb R)\\)",
      "\\(SU(n)\\)"
    ],
    "en": [
      "What is the deformation retract of \\(Sp(2n,\\mathbb R)\\) given by polar decomposition?",
      "Contracting the positive symplectic factor by taking powers leaves the orthogonal symplectic factor, the unitary group.",
      "\\(U(n)\\)",
      "\\(O(2n)\\)",
      "\\(GL(n,\\mathbb R)\\)",
      "\\(SU(n)\\)"
    ]
  },
  "sy10.audin.ch07.q04": {
    "source": [
      "\\(Sp(6,\\mathbb R)\\)의 실차원을 구하라. 답은 정수로 입력하라.",
      "리 대수는 대칭인 6차 정사각행렬 공간과 선형 동형이므로 차원은 \\(6\\cdot7/2=21\\)이다."
    ],
    "en": [
      "Find the real dimension of \\(Sp(6,\\mathbb R)\\). Enter an integer.",
      "The Lie algebra is linearly isomorphic to the space of symmetric 6-by-6 matrices, of dimension \\(6\\cdot7/2=21\\)."
    ]
  },
  "sy10.audin.ch07.q05": {
    "source": [
      "실수 심플렉틱 선형사상은 항상 \\(\\omega^n\\)이 정하는 방향을 보존한다.",
      "\\(S^*\\omega=\\omega\\)이면 \\(S^*(\\omega^n)=(S^*\\omega)^n=\\omega^n\\)이다. \\(\\omega^n\\)은 영이 아닌 최고차 형식이므로 방향이 보존된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A real symplectic linear map always preserves the orientation defined by \\(\\omega^n\\).",
      "If \\(S^*\\omega=\\omega\\), then \\(S^*(\\omega^n)=(S^*\\omega)^n=\\omega^n\\). This nonzero top-degree form defines the orientation, so the orientation is preserved.",
      "True",
      "False"
    ]
  },
  "sy10.audin.ch07.q06": {
    "source": [
      "\\(S\\in Sp(4,\\mathbb R)\\)가 비실수 고윳값 \\(2i\\)를 가진다. 복소 스펙트럼은?",
      "실수성으로 켤레, 심플렉틱 조건으로 역수가 포함된다. 네 값이 서로 달라 전체 스펙트럼을 결정한다.",
      "\\(2i,-2i,2,1/2\\)",
      "\\(2i,2i,-2i,-2i\\)",
      "\\(2i,-2i,i,-i\\)",
      "\\(2i,-2i,i/2,-i/2\\)"
    ],
    "en": [
      "Suppose \\(S\\in Sp(4,\\mathbb R)\\) has eigenvalue \\(2i\\). What is its complex spectrum?",
      "Reality forces conjugates and symplecticity forces reciprocals. The four distinct values exhaust the spectrum.",
      "\\(2i,-2i,2,1/2\\)",
      "\\(2i,2i,-2i,-2i\\)",
      "\\(2i,-2i,i,-i\\)",
      "\\(2i,-2i,i/2,-i/2\\)"
    ]
  },
  "sy10.audin.ch07.q07": {
    "source": [
      "라그랑주 고리 \\(L(t)=\\operatorname{diag}(e^{\\pi it},1)\\mathbb R^2\\), \\(0\\le t\\le1\\), 를 생각하자. \\(V(t)\\mathbb R^2=L(t)\\)인 연속 유니터리 경로 \\(V(t)\\) 중 \\(V(0)=V(1)\\)인 것이 있는가?",
      "\\(U(t)=\\operatorname{diag}(e^{\\pi it},1)\\)라 두면 모든 올림은 \\(V(t)=U(t)O(t)\\) 꼴이고, \\(O(t)\\)는 연속 직교행렬 경로이다. 따라서 \\(\\det O(t)\\)의 부호는 일정하지만 \\(\\det U(1)=-\\det U(0)\\)이다. 그러므로 항상 \\(\\det V(1)=-\\det V(0)\\)여서 닫힌 올림은 없다.",
      "있다. 라그랑주 고리이면 모든 유니터리 올림이 닫힌다.",
      "없다. 모든 유니터리 올림의 행렬식이 양 끝점에서 서로 반대이다.",
      "있다. 주어진 대각행렬 경로 자체가 닫힌다.",
      "없다. 라그랑주 경로에는 연속 유니터리 올림이 존재하지 않는다."
    ],
    "en": [
      "Consider the Lagrangian loop \\(L(t)=\\operatorname{diag}(e^{\\pi it},1)\\mathbb R^2\\), \\(0\\le t\\le1\\). Does there exist a continuous unitary lift \\(V(t)\\), with \\(V(t)\\mathbb R^2=L(t)\\), such that \\(V(0)=V(1)\\)?",
      "Set \\(U(t)=\\operatorname{diag}(e^{\\pi it},1)\\). Any lift is \\(V(t)=U(t)O(t)\\) for a continuous orthogonal path \\(O(t)\\). Its determinant sign is constant, whereas \\(\\det U(1)=-\\det U(0)\\). Thus every lift satisfies \\(\\det V(1)=-\\det V(0)\\), so no lift is closed.",
      "Yes. Every unitary lift of a Lagrangian loop is closed.",
      "No. The determinants of every unitary lift at the two endpoints are negatives of one another.",
      "Yes. The given diagonal matrix path itself is closed.",
      "No. A Lagrangian path has no continuous unitary lift."
    ]
  },
  "sy10.audin.ch07.q08": {
    "source": [
      "\\(U(t)=\\operatorname{diag}(e^{-4\\pi it},e^{2\\pi it},e^{-2\\pi it})\\)이고 \\(P(t)\\)는 임의의 대칭 양의 정부호 심플렉틱 경로로 \\(P(0)=P(1)=I\\)이다. 루프 \\(P(t)U(t)\\mathbb R^3\\)의 Maslov 지표를 구하라. 정규화는 \\(\\det(U)^2\\)의 감김수이다. 답은 정수로 입력하라.",
      "\\(P(t)^s\\)로 양의 인자를 제거하는 호모토피를 얻는다. 제곱 행렬식은 \\(e^{-8\\pi it}\\)이므로 -4이다."
    ],
    "en": [
      "Let \\(U(t)=\\operatorname{diag}(e^{-4\\pi it},e^{2\\pi it},e^{-2\\pi it})\\) and let \\(P(t)\\) be any path of symmetric positive-definite symplectic matrices with \\(P(0)=P(1)=I\\). Find the Maslov index of the loop \\(P(t)U(t)\\mathbb R^3\\), normalized by the winding of \\(\\det(U)^2\\). Enter an integer.",
      "The homotopy using \\(P(t)^s\\) removes the positive factor. The squared determinant is \\(e^{-8\\pi it}\\), giving -4."
    ]
  },
  "sy10.audin.ch07.q09": {
    "source": [
      "표준 심플렉틱 공간 \\(\\mathbb R^8\\)에서 \\(L=\\mathbb R^4\\times0\\)을 보존하는 심플렉틱 행렬들의 리 군 차원을 구하라. 답은 정수로 입력하라.",
      "블록 행렬은 \\(\\begin{pmatrix}A&AB\\\\0&A^{-T}\\end{pmatrix}\\)이며 A는 가역, B는 대칭이다. 차원은 \\(16+10=26\\)이다."
    ],
    "en": [
      "Find the Lie group dimension of the symplectic matrices preserving \\(L=\\mathbb R^4\\times0\\) in standard \\(\\mathbb R^8\\). Enter an integer.",
      "The block form is \\(\\begin{pmatrix}A&AB\\\\0&A^{-T}\\end{pmatrix}\\), with A invertible and B symmetric. The dimension is \\(16+10=26\\)."
    ]
  },
  "sy10.audin.ch08.q01": {
    "source": [
      "매끄러운 사상 \\(F:M\\to N\\)이 점 \\(y\\in N\\)에 횡단일 조건은?",
      "점의 접공간은 영공간이므로 모든 원상점에서 미분이 전사여야 한다.",
      "모든 원상점에서 미분이 전사",
      "모든 원상점에서 미분이 단사",
      "F가 전역적으로 단사",
      "원상이 반드시 비어 있지 않음"
    ],
    "en": [
      "When is a smooth map \\(F:M\\to N\\) transverse to a point \\(y\\in N\\)?",
      "The tangent space of a point is zero, so the derivative must be surjective at every preimage point.",
      "The derivative is surjective at every preimage point",
      "The derivative is injective at every preimage point",
      "F is globally injective",
      "The preimage must be nonempty"
    ]
  },
  "sy10.audin.ch08.q02": {
    "source": [
      "심플렉틱 사상 \\(\\phi\\)의 고정점 x에서 그래프와 대각선이 횡단일 조건은?",
      "두 접공간의 교집합은 \\(D\\phi_x v=v\\)인 벡터와 동형이고 두 공간은 각각 절반 차원이다.",
      "\\(\\det D\\phi_x=0\\)",
      "\\(D\\phi_x=-I\\)일 때만",
      "\\(\\ker(D\\phi_x-I)=0\\)",
      "\\(\\operatorname{tr}D\\phi_x=0\\)"
    ],
    "en": [
      "At a fixed point x of a symplectic map \\(\\phi\\), when are its graph and the diagonal transverse?",
      "The tangent intersection is isomorphic to the space of vectors satisfying \\(D\\phi_x v=v\\), and both tangent spaces have half the ambient dimension.",
      "\\(\\det D\\phi_x=0\\)",
      "Only when \\(D\\phi_x=-I\\)",
      "\\(\\ker(D\\phi_x-I)=0\\)",
      "\\(\\operatorname{tr}D\\phi_x=0\\)"
    ]
  },
  "sy10.audin.ch08.q03": {
    "source": [
      "Banach 다양체 사이의 매끄러운 Fredholm 사상 \\(F:X\\to Y\\)에서 \\(y_0\\)가 정칙값이다. \\(x\\in F^{-1}(y_0)\\)에서 \\(F^{-1}(y_0)\\)의 국소 차원은?",
      "미분이 전사이므로 여핵은 0이고 암시함수정리에 의해 차원은 핵의 차원, 즉 지표이다.",
      "여핵 차원",
      "Fredholm 지표",
      "항상 0",
      "공역 차원"
    ],
    "en": [
      "Let \\(F:X\\to Y\\) be a smooth Fredholm map of Banach manifolds and \\(y_0\\) a regular value. What is the local dimension of \\(F^{-1}(y_0)\\) at a point \\(x\\in F^{-1}(y_0)\\)?",
      "Surjectivity makes the cokernel zero; the implicit function theorem gives dimension equal to the kernel dimension, hence the index.",
      "Cokernel dimension",
      "Fredholm index",
      "Always zero",
      "Target dimension"
    ]
  },
  "sy10.audin.ch08.q04": {
    "source": [
      "매끄러운 사상 \\(F:\\mathbb R^5\\to\\mathbb R^4\\)가 \\(\\mathbb R^4\\)의 직선 \\(L\\)에 횡단이고 \\(F^{-1}(L)\\)이 비어 있지 않다. \\(F^{-1}(L)\\)의 차원을 구하라. 답은 정수로 입력하라.",
      "직선 \\(L\\)의 여차원은 \\(4-1=3\\)이다. 횡단 역상 정리에 따라 역상도 정의역에서 여차원 \\(3\\)을 가지므로 차원은 \\(5-3=2\\)이다."
    ],
    "en": [
      "A smooth map \\(F:\\mathbb R^5\\to\\mathbb R^4\\) is transverse to a line \\(L\\subset\\mathbb R^4\\), and \\(F^{-1}(L)\\) is nonempty. Find the dimension of \\(F^{-1}(L)\\). Enter an integer.",
      "The line \\(L\\) has codimension \\(4-1=3\\). The transverse preimage theorem gives the same codimension in the source, so the dimension is \\(5-3=2\\)."
    ]
  },
  "sy10.audin.ch08.q05": {
    "source": [
      "\\([-1,1]\\)에서 \\(0\\)에 횡단인 매끄러운 실함수에 충분히 균등하게 가까운 모든 매끄러운 함수도 \\(0\\)에 횡단이다.",
      "\\(f(x)=x\\)는 \\(0\\)에 횡단이다. \\(f_n(x)=x-\\sin(nx)/n\\)은 \\(f\\)로 균등수렴하지만 \\(f_n(0)=f_n^\\prime(0)=0\\)이라서 어느 항도 \\(0\\)에 횡단이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every smooth real-valued function on \\([-1,1]\\) that is sufficiently uniformly close to a fixed smooth function transverse to \\(0\\) is also transverse to \\(0\\).",
      "The function \\(f(x)=x\\) is transverse to \\(0\\). The functions \\(f_n(x)=x-\\sin(nx)/n\\) converge uniformly to \\(f\\), but \\(f_n(0)=f_n^\\prime(0)=0\\), so none is transverse to \\(0\\).",
      "True",
      "False"
    ]
  },
  "sy10.audin.ch08.q06": {
    "source": [
      "표준 평면의 자율 Hamiltonian \\(H=(q^2+p^2)/2\\)의 시간 T 흐름을 생각하자. 원점에서 그래프와 대각선의 횡단성이 실패하는 양의 T는?",
      "선형화는 각도 \\(\\pm T\\)의 회전이다. \\(\\det(R_T-I)=2-2\\cos T\\)이므로 정확히 양의 2π 정수배에서 실패한다.",
      "\\(T=\\pi/2\\)만",
      "\\(T=(2k+1)\\pi\\), \\(k\\ge0\\)",
      "모든 양의 T",
      "\\(T=2k\\pi\\), \\(k\\ge1\\)"
    ],
    "en": [
      "Consider the time-T flow of the autonomous Hamiltonian \\(H=(q^2+p^2)/2\\) on the standard plane. For which positive T does graph-diagonal transversality fail at the origin?",
      "The linearization is rotation through \\(\\pm T\\). Since \\(\\det(R_T-I)=2-2\\cos T\\), failure occurs exactly at positive integer multiples of 2π.",
      "Only \\(T=\\pi/2\\)",
      "\\(T=(2k+1)\\pi\\), \\(k\\ge0\\)",
      "Every positive T",
      "\\(T=2k\\pi\\), \\(k\\ge1\\)"
    ]
  },
  "sy10.audin.ch08.q07": {
    "source": [
      "\\(F(x,\\lambda)=x^2-\\lambda\\)를 실수 전체에서 정의한다. 전체 사상과 매개변수별 사상 \\(F_\\lambda\\)의 0에 대한 횡단성은?",
      "전체 미분은 매개변수 방향에서 -1이다. 슬라이스 미분은 2x이며 영점에서 실패하는 경우는 \\(x=\\lambda=0\\)뿐이다. 음의 매개변수는 공허하게 횡단이다.",
      "전체는 횡단, 슬라이스는 0인 매개변수에서만 실패",
      "전체는 비횡단, 모든 슬라이스는 횡단",
      "전체와 모든 슬라이스가 횡단",
      "음의 매개변수에서만 실패"
    ],
    "en": [
      "Let \\(F(x,\\lambda)=x^2-\\lambda\\) on the real plane. Which statement describes transversality to zero for F and its slices \\(F_\\lambda\\)?",
      "The total derivative is -1 in the parameter direction. The slice derivative is 2x and fails at a zero only when \\(x=\\lambda=0\\). Negative parameters are transverse vacuously.",
      "F is transverse; slices fail only at parameter zero",
      "F is not transverse; all slices are transverse",
      "F and all slices are transverse",
      "Failure occurs only at negative parameters"
    ]
  },
  "sy10.audin.ch08.q08": {
    "source": [
      "\\(T^*\\mathbb R^3\\)에서 영단면과 \\(df\\)의 그래프를 비교한다. \\(f(x,y,z)=x^2+xy+y^2+z^4\\)일 때 원점에서 두 접공간 교집합의 차원을 구하라. 답은 정수로 입력하라.",
      "교집합은 Hessian의 핵과 동형이다. xy 블록은 행렬식 3으로 가역이고 z 방향은 영이므로 차원은 1이다. 실제 교점은 고립되어도 횡단은 아니다."
    ],
    "en": [
      "Compare the zero section and the graph of \\(df\\) in \\(T^*\\mathbb R^3\\), where \\(f(x,y,z)=x^2+xy+y^2+z^4\\). Find the dimension of their tangent-space intersection at the origin. Enter an integer.",
      "The intersection is isomorphic to the Hessian kernel. The xy block has determinant 3 and is invertible, while the z direction vanishes. The dimension is 1; the actual intersection is isolated but not transverse."
    ]
  },
  "sy10.audin.ch08.q09": {
    "source": [
      "Fredholm 연산자 \\(D:X\\to Y\\)의 지표는 -2이고 핵 차원은 3이다. 유한차원 매개변수 공간 \\(\\mathbb R^m\\)과 선형사상 A를 추가하여 \\((v,a)\\mapsto Dv+Aa\\)를 전사로 만들 수 있는 최소 m을 구하라. 답은 정수로 입력하라.",
      "여핵 차원은 \\(3-(-2)=5\\)이다. A의 여핵으로의 합성이 전사여야 하므로 최소 5가 필요하고 여핵 기저의 대표를 선택하면 충분하다."
    ],
    "en": [
      "A Fredholm operator \\(D:X\\to Y\\) has index -2 and kernel dimension 3. Find the least m for which a linear map A from \\(\\mathbb R^m\\) makes \\((v,a)\\mapsto Dv+Aa\\) surjective. Enter an integer.",
      "The cokernel has dimension \\(3-(-2)=5\\). The induced map from the parameter space onto the cokernel must be surjective, so five parameters are necessary and suffice by lifting a cokernel basis."
    ]
  }
});
