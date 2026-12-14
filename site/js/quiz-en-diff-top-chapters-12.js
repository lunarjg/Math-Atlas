// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt12.warner.ch03.q01": {
    "source": [
      "Lie 군 \\(G\\)의 왼쪽 불변 벡터장 \\(X\\)를 유일하게 결정하는 자료는?",
      "\\(X_g=(dL_g)_eX_e\\)이다.",
      "군의 차원",
      "\\(X_e\\)",
      "군의 연결성",
      "군의 중심"
    ],
    "en": [
      "What uniquely determines a left-invariant vector field \\(X\\) on a Lie group \\(G\\)?",
      "\\(X_g=(dL_g)_eX_e\\).",
      "The dimension of the group",
      "\\(X_e\\)",
      "Connectedness of the group",
      "The center of the group"
    ]
  },
  "dt12.warner.ch03.q02": {
    "source": [
      "가환 Lie 군의 Lie 대수에서 항상 성립하는 것은?",
      "군의 교환자가 자명하므로 Lie 괄호도 영이다.",
      "\\([X,Y]=X\\)",
      "\\([X,Y]=Y\\)",
      "\\([X,Y]=0\\)",
      "차원이 1이다."
    ],
    "en": [
      "What always holds in the Lie algebra of an abelian Lie group?",
      "The group commutator is trivial, so the Lie bracket vanishes.",
      "\\([X,Y]=X\\)",
      "\\([X,Y]=Y\\)",
      "\\([X,Y]=0\\)",
      "The dimension is one."
    ]
  },
  "dt12.warner.ch03.q03": {
    "source": [
      "Lie 군 준동형 \\(f:G\\to H\\)의 항등원에서의 미분에 대해 항상 옳은 것은?",
      "준동형은 관련된 왼쪽 불변 벡터장의 괄호를 보존한다.",
      "\\(df_e[X,Y]=[df_eX,df_eY]\\)",
      "항상 단사이다.",
      "항상 전사이다.",
      "항상 영사상이다."
    ],
    "en": [
      "What is always true of the differential at the identity of a Lie group homomorphism \\(f:G\\to H\\)?",
      "A homomorphism preserves brackets of related left-invariant vector fields.",
      "\\(df_e[X,Y]=[df_eX,df_eY]\\)",
      "It is always injective.",
      "It is always surjective.",
      "It is always zero."
    ]
  },
  "dt12.warner.ch03.q04": {
    "source": [
      "\\(3\\times3\\) 실수 행렬 \\(N\\)의 \\((1,2)\\), \\((2,3)\\) 성분이 각각 \\(2\\), \\(3\\)이고 나머지 성분은 모두 \\(0\\)이다. 행렬 지수 \\(\\exp(2N)\\)의 \\((1,3)\\) 성분을 구하라. 답은 정수로 입력하라.",
      "\\(N^3=0\\)이므로 \\(\\exp(2N)=I+2N+2N^2\\)이다. \\(N^2\\)의 \\((1,3)\\) 성분이 \\(2\\cdot3=6\\)이므로 답은 \\(12\\)이다."
    ],
    "en": [
      "Let \\(N\\) be the real \\(3\\times3\\) matrix whose \\((1,2)\\) and \\((2,3)\\) entries are \\(2\\) and \\(3\\), respectively, and whose other entries are all \\(0\\). Find the \\((1,3)\\) entry of the matrix exponential \\(\\exp(2N)\\). Enter an integer.",
      "Since \\(N^3=0\\), we have \\(\\exp(2N)=I+2N+2N^2\\). The \\((1,3)\\) entry of \\(N^2\\) is \\(2\\cdot3=6\\), so the answer is \\(12\\)."
    ]
  },
  "dt12.warner.ch03.q05": {
    "source": [
      "실수 Lie 군 \\(GL(3,\\mathbb R)\\)의 차원을 구하라. 답은 정수로 입력하라.",
      "모든 실수 3차 정사각행렬 공간의 열린 부분집합이다."
    ],
    "en": [
      "Find the dimension of the real Lie group \\(GL(3,\\mathbb R)\\). Enter an integer.",
      "It is an open subset of the space of real 3-by-3 matrices."
    ]
  },
  "dt12.warner.ch03.q06": {
    "source": [
      "연결 Lie 군 \\(G\\)에서 \\(\\operatorname{Ad}_g=I\\)인 원소 \\(g\\)에 대해 반드시 옳은 것은?",
      "켤레 사상은 모든 지수 원소를 고정한다. 항등원 근방의 지수 원소들이 연결 군을 생성하므로 모든 원소를 고정한다.",
      "항등원이다.",
      "유한 위수이다.",
      "어떤 비자명한 일매개 부분군도 포함하지 않는 군에 속한다.",
      "중심에 속한다."
    ],
    "en": [
      "In a connected Lie group \\(G\\), what must hold for an element \\(g\\) satisfying \\(\\operatorname{Ad}_g=I\\)?",
      "Conjugation fixes every exponential. Exponentials near the identity generate the connected group, so conjugation fixes every element.",
      "It is the identity.",
      "It has finite order.",
      "Its group contains no nontrivial one-parameter subgroup.",
      "It belongs to the center."
    ]
  },
  "dt12.warner.ch03.q07": {
    "source": [
      "Lie 군 \\(G\\)의 왼쪽 불변 벡터장 \\(X\\)의 흐름을 \\(\\Phi_t\\)라 하자. 두 영이 아닌 시각 \\(s,t\\)에 대해 \\(s/t\\)가 무리수이고, \\(\\Phi_s\\)와 \\(\\Phi_t\\)는 군 준동형이다. 반드시 성립하는 것은?",
      "두 준동형은 항등원을 고정한다. 따라서 흐름의 합성 법칙으로 \\(\\Phi_u(e)=e\\)가 조밀한 부분군 \\(s\\mathbb Z+t\\mathbb Z\\)의 모든 \\(u\\)에서 성립하고, 연속성으로 모든 \\(u\\)에서 성립한다. \\(u=0\\)에서 미분하면 \\(X_e=0\\)이고, 왼쪽 불변성으로 \\(X=0\\)이다.",
      "군은 가환이다.",
      "\\(X=0\\)",
      "군은 콤팩트이다.",
      "군은 이산이다."
    ],
    "en": [
      "Let \\(\\Phi_t\\) be the flow of a left-invariant vector field \\(X\\) on a Lie group \\(G\\). Suppose \\(\\Phi_s\\) and \\(\\Phi_t\\) are group homomorphisms for two nonzero times \\(s,t\\) with irrational ratio \\(s/t\\). What must hold?",
      "Both homomorphisms fix the identity. By the flow law, \\(\\Phi_u(e)=e\\) for every \\(u\\) in the dense subgroup \\(s\\mathbb Z+t\\mathbb Z\\), and hence for every \\(u\\) by continuity. Differentiating at \\(u=0\\) gives \\(X_e=0\\), so left invariance gives \\(X=0\\).",
      "The group is abelian.",
      "\\(X=0\\)",
      "The group is compact.",
      "The group is discrete."
    ]
  },
  "dt12.warner.ch03.q08": {
    "source": [
      "양의 실수 \\(a\\)와 실수 \\(b\\)의 군에서 곱을 \\((a,b)(c,d)=(ac,b+ad)\\)로 둔다. 항등원에서 각각 \\((2,3)\\), \\((-1,4)\\)인 왼쪽 불변 벡터장 \\(X,Y\\)에 대해 \\([Y,X]_e\\)의 두 번째 성분을 구하라. 답은 정수로 입력하라.",
      "왼쪽 불변 기저는 \\(A=a\\partial_a,B=a\\partial_b\\)이고 \\([A,B]=B\\)이다. 따라서 계수는 \\((-1)3-4\\cdot2=-11\\)이다."
    ],
    "en": [
      "On the group of positive real \\(a\\) and real \\(b\\) with product \\((a,b)(c,d)=(ac,b+ad)\\), let left-invariant fields \\(X,Y\\) have identity values \\((2,3)\\), \\((-1,4)\\), respectively. Find the second component of \\([Y,X]_e\\). Enter an integer.",
      "The left-invariant basis is \\(A=a\\partial_a,B=a\\partial_b\\), with \\([A,B]=B\\). The coefficient is \\((-1)3-4\\cdot2=-11\\)."
    ]
  },
  "dt12.warner.ch03.q09": {
    "source": [
      "양의 차원을 갖는 Lie 군의 Lie 대수가 가환이고 연결 성분이 정확히 두 개이면 그 Lie 군은 가환이다.",
      "\\(O(2)\\)의 항등 성분은 가환인 회전군 \\(SO(2)\\)이므로 그 Lie 대수는 가환이다. 그러나 반사는 회전을 그 역원으로 켤레변환하므로 \\(O(2)\\)는 가환이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "A positive-dimensional Lie group with an abelian Lie algebra and exactly two connected components must be abelian.",
      "The identity component of \\(O(2)\\) is the abelian rotation group \\(SO(2)\\), so its Lie algebra is abelian. But a reflection conjugates a rotation to its inverse, so \\(O(2)\\) is not abelian.",
      "True",
      "False"
    ]
  },
  "dt12.warner.ch04.q01": {
    "source": [
      "방향이 주어진 다양체 \\(M\\)의 방향을 뒤집으면 콤팩트 지지 최고차 형식의 적분은 어떻게 변하는가?",
      "방향 반전은 적분의 부호를 바꾼다.",
      "항상 0이 된다.",
      "변하지 않는다.",
      "부호가 바뀐다.",
      "절댓값이 두 배가 된다."
    ],
    "en": [
      "How does the integral of a compactly supported top-degree form change when the orientation of \\(M\\) is reversed?",
      "Reversing orientation negates the integral.",
      "It always becomes zero.",
      "It is unchanged.",
      "Its sign is reversed.",
      "Its absolute value doubles."
    ]
  },
  "dt12.warner.ch04.q02": {
    "source": [
      "표준 방향의 평면에서 \\(d(x^2dy-y dx)\\)는?",
      "\\(d(x^2dy)=2x dx\\wedge dy\\), \\(-dy\\wedge dx=dx\\wedge dy\\)이다.",
      "\\((2x+1)dx\\wedge dy\\)",
      "\\((2x-1)dx\\wedge dy\\)",
      "\\(2x dx\\wedge dy\\)",
      "\\(0\\)"
    ],
    "en": [
      "In the standard oriented plane, what is \\(d(x^2dy-y dx)\\)?",
      "\\(d(x^2dy)=2x dx\\wedge dy\\) and \\(-dy\\wedge dx=dx\\wedge dy\\).",
      "\\((2x+1)dx\\wedge dy\\)",
      "\\((2x-1)dx\\wedge dy\\)",
      "\\(2x dx\\wedge dy\\)",
      "\\(0\\)"
    ]
  },
  "dt12.warner.ch04.q03": {
    "source": [
      "표준 방향의 단위원판의 유도 경계 방향은?",
      "바깥쪽 법선 우선 관례에 따르면 양의 접선은 반시계 방향이다.",
      "시계 방향",
      "반시계 방향",
      "방향이 없다.",
      "점마다 방향이 교대한다."
    ],
    "en": [
      "What is the induced boundary orientation of the standard oriented unit disk?",
      "Under the outward-normal-first convention, the positive tangent is counterclockwise.",
      "Clockwise",
      "Counterclockwise",
      "There is no orientation.",
      "The direction alternates from point to point."
    ]
  },
  "dt12.warner.ch04.q04": {
    "source": [
      "표준 방향의 직사각형 \\(D=[0,2]\\times[0,3]\\)에서 \\(F(u,v)=(v,2u)\\)라 하자. \\(\\int_D F^*(dx\\wedge dy)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(F^*(dx\\wedge dy)=dv\\wedge2du=-2du\\wedge dv\\)이다. 직사각형의 넓이는 \\(6\\)이므로 적분값은 \\(-12\\)이다."
    ],
    "en": [
      "On the standard oriented rectangle \\(D=[0,2]\\times[0,3]\\), let \\(F(u,v)=(v,2u)\\). Compute \\(\\int_D F^*(dx\\wedge dy)\\). Enter an integer.",
      "We have \\(F^*(dx\\wedge dy)=dv\\wedge2du=-2du\\wedge dv\\). The rectangle has area \\(6\\), so the integral is \\(-12\\)."
    ]
  },
  "dt12.warner.ch04.q05": {
    "source": [
      "\\(x\\)가 증가하는 방향의 경로 \\(\\gamma(t)=(t,t^2)\\), \\(0\\le t\\le2\\)를 따라 \\(d(xy)\\)를 적분하라. 답은 정수로 입력하라.",
      "끝점의 함수값 차이는 \\(2\\cdot4-0=8\\)이다."
    ],
    "en": [
      "Integrate \\(d(xy)\\) along \\(\\gamma(t)=(t,t^2)\\), \\(0\\le t\\le2\\), oriented by increasing \\(t\\). Enter an integer.",
      "The endpoint difference is \\(2\\cdot4-0=8\\)."
    ]
  },
  "dt12.warner.ch04.q06": {
    "source": [
      "콤팩트 연결 방향 다양체 \\(M\\)은 경계가 없고 차원은 \\(n\\ge1\\)이다. 양의 부피형식 \\(\\omega\\)에 대해 반드시 옳은 것은?",
      "최고차 형식은 닫혀 있다. 적분은 양수이나 완전형식의 적분은 Stokes 정리로 영이므로 완전하지 않다.",
      "닫혀 있지 않다.",
      "항상 완전하다.",
      "적분이 영이다.",
      "닫혀 있지만 완전하지 않다."
    ],
    "en": [
      "Let \\(M\\) be a compact connected oriented boundaryless manifold of dimension \\(n\\ge1\\). What must hold for a positive volume form \\(\\omega\\)?",
      "A top-degree form is closed. Its integral is positive, whereas an exact form integrates to zero by Stokes, so it is not exact.",
      "It is not closed.",
      "It is always exact.",
      "Its integral is zero.",
      "It is closed but not exact."
    ]
  },
  "dt12.warner.ch04.q07": {
    "source": [
      "표준 방향의 \\(\\mathbb R\\)에서 매끄러운 콤팩트 지지 1-형식 \\(f(x)dx\\)의 적분이 0이 아니다. 옳은 것은?",
      "누적 적분은 원시함수이다. 그러나 콤팩트 지지 원시함수라면 양 끝에서 영이므로 전체 적분이 영이어야 한다.",
      "원시함수가 없다.",
      "콤팩트 지지 원시함수가 있다.",
      "원시함수는 있지만 콤팩트 지지 원시함수는 없다.",
      "닫힌 형식이 아니다."
    ],
    "en": [
      "On standard oriented \\(\\mathbb R\\), a smooth compactly supported 1-form \\(f(x)dx\\) has nonzero integral. Which statement is true?",
      "The cumulative integral gives a primitive. A compactly supported primitive would vanish at both ends, forcing the total integral to be zero.",
      "There is no primitive.",
      "There is a compactly supported primitive.",
      "There is a primitive but no compactly supported primitive.",
      "The form is not closed."
    ]
  },
  "dt12.warner.ch04.q08": {
    "source": [
      "표준 방향의 고리 영역 \\(1\\le x^2+y^2\\le4\\)에서 \\(\\alpha=(xdy-y dx)/(2\\pi)\\)라 하자. 유도 방향을 갖는 전체 경계에서 \\(\\alpha\\)의 적분에 2를 곱한 값을 구하라. 답은 정수로 입력하라.",
      "\\(d\\alpha=dx\\wedge dy/\\pi\\)이다. 고리의 면적은 \\(3\\pi\\)이므로 Stokes 정리로 적분은 3이고 두 배는 6이다."
    ],
    "en": [
      "On the standard oriented annulus \\(1\\le x^2+y^2\\le4\\), let \\(\\alpha=(xdy-y dx)/(2\\pi)\\). Find twice the integral of \\(\\alpha\\) over the entire induced oriented boundary. Enter an integer.",
      "\\(d\\alpha=dx\\wedge dy/\\pi\\). The annulus has area \\(3\\pi\\), so Stokes gives integral 3 and twice that is 6."
    ]
  },
  "dt12.warner.ch04.q09": {
    "source": [
      "경계가 비어 있지 않은 콤팩트 연결 방향 다양체에서, 경계 근방에서 영인 닫힌 \\(1\\)-형식은 항상 완전하다.",
      "원환면 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 수평 원을 만나지 않는 작은 원판의 내부를 제거한다. 원판의 좌표 근방에서 \\(dx=dh\\)이므로, 그 근방에 지지되고 원판 주변에서 \\(1\\)인 절단함수 \\(\\chi\\)를 택하면 \\(dx-d(\\chi h)\\)는 경계 근방에서 영이다. 그러나 수평 원을 따라 적분하면 여전히 \\(1\\)이므로 완전하지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a compact connected oriented manifold with nonempty boundary, every closed \\(1\\)-form vanishing near the boundary is exact.",
      "Remove the interior of a small disk in \\(\\mathbb R^2/\\mathbb Z^2\\) disjoint from a horizontal circle. In a coordinate neighborhood of the disk write \\(dx=dh\\), and choose a cutoff \\(\\chi\\) supported there and equal to \\(1\\) near the disk. Then \\(dx-d(\\chi h)\\) vanishes near the boundary but still has integral \\(1\\) along the horizontal circle, so it is not exact.",
      "True",
      "False"
    ]
  }
});
