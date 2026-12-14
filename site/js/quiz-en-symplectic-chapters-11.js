// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sy11.libermann.ch02.q01": {
    "source": [
      "사영 \\(\\pi(x,y,v)=(x,y)\\)에 대해 반기저 1-형식은?",
      "수직 방향 \\(\\partial_v\\)를 소거해야 한다.",
      "\\(dv\\)",
      "\\(v dx+dy\\)",
      "\\(dx+dv\\)",
      "\\(v dy+dv\\)"
    ],
    "en": [
      "For the projection \\(\\pi(x,y,v)=(x,y)\\), which 1-form is semibasic?",
      "It must annihilate the vertical direction \\(\\partial_v\\).",
      "\\(dv\\)",
      "\\(v dx+dy\\)",
      "\\(dx+dv\\)",
      "\\(v dy+dv\\)"
    ]
  },
  "sy11.libermann.ch02.q02": {
    "source": [
      "접다발 좌표 \\((q,v)\\)에서 수직 미분 \\(d_V\\)를 섬유 방향 외미분으로 정의한다. \\(d_V(qv^2)\\)는?",
      "기저 좌표를 고정하고 미분한다.",
      "\\(v^2dq\\)",
      "\\(2qv dq\\)",
      "\\(2qv dv\\)",
      "\\(qv dv\\)"
    ],
    "en": [
      "In tangent bundle coordinates \\((q,v)\\), define \\(d_V\\) as the fiberwise exterior derivative. What is \\(d_V(qv^2)\\)?",
      "Differentiate with the base coordinate fixed.",
      "\\(v^2dq\\)",
      "\\(2qv dq\\)",
      "\\(2qv dv\\)",
      "\\(qv dv\\)"
    ]
  },
  "sy11.libermann.ch02.q03": {
    "source": [
      "\\(\\alpha=v^3dq\\)를 \\((q,v)=(1,2)\\)에서 \\(3\\partial_q-\\partial_v\\)에 적용한 값은? 답은 정수로 입력하라.",
      "\\(dq\\)의 값은 3이므로 \\(8\\cdot3=24\\)이다."
    ],
    "en": [
      "Evaluate \\(\\alpha=v^3dq\\) on \\(3\\partial_q-\\partial_v\\) at \\((q,v)=(1,2)\\). Enter an integer.",
      "The value of \\(dq\\) is 3, so \\(8\\cdot3=24\\)."
    ]
  },
  "sy11.libermann.ch02.q04": {
    "source": [
      "\\(L(q,v)=v^4-qv\\)의 섬유 Hessian을 \\(v=-2\\)에서 계산하라. 답은 정수로 입력하라.",
      "두 번 미분하면 \\(12v^2=48\\)이다."
    ],
    "en": [
      "Compute the fiber Hessian of \\(L(q,v)=v^4-qv\\) at \\(v=-2\\). Enter an integer.",
      "Differentiating twice gives \\(12v^2=48\\)."
    ]
  },
  "sy11.libermann.ch02.q05": {
    "source": [
      "모든 반기저 1-형식은 기저의 1-형식의 당김이다.",
      "\\(v dq\\)는 반기저이지만 계수가 섬유에 의존한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every semibasic 1-form is the pullback of a 1-form on the base.",
      "The form \\(v dq\\) is semibasic but its coefficient depends on the fiber.",
      "True",
      "False"
    ]
  },
  "sy11.libermann.ch02.q06": {
    "source": [
      "\\(T\\mathbb R^2\\)에서 \\(\\theta=v_2dq_1+2v_1dq_2\\)이다. \\(\\theta=\\sum_i(\\partial L/\\partial v_i)dq_i\\)인 매끄러운 국소 함수가 존재하는가?",
      "혼합 섬유 편미분이 1과 2로 달라 불가능하다.",
      "항상 존재",
      "원점 근방에서만 존재",
      "섬유 Hessian이 가역이면 존재",
      "어느 열린 근방에서도 존재하지 않음"
    ],
    "en": [
      "On \\(T\\mathbb R^2\\) let \\(\\theta=v_2dq_1+2v_1dq_2\\). Can a smooth local function satisfy \\(\\theta=\\sum_i(\\partial L/\\partial v_i)dq_i\\)?",
      "The mixed fiber derivatives are 1 and 2, so this is impossible.",
      "Always",
      "Only near the origin",
      "Yes if the fiber Hessian is invertible",
      "Not on any open neighborhood"
    ]
  },
  "sy11.libermann.ch02.q07": {
    "source": [
      "\\(T\\mathbb R^2\\)에서 \\(v_1^2+v_2^2>1\\)인 열린 부분에 \\(r^2=v_1^2+v_2^2\\), \\(a_1=-v_2/r^2\\), \\(a_2=v_1/r^2\\), \\(\\theta=a_1dq_1+a_2dq_2\\)를 둔다. \\(\\theta=\\sum_iL_{v_i}dq_i\\)인 매끄러운 \\(L\\)은 어느 범위에서 존재하는가?",
      "섬유 1-형식 \\(a_1dv_1+a_2dv_2\\)는 국소적으로 극각의 한 가지를 미분한 것이다. 그러나 고정된 섬유에서 반지름 \\(R>1\\)인 양의 방향의 원을 따라 적분하면 \\(2\\pi\\)이므로 전체 영역에 정의된 함수의 섬유 미분일 수 없다.",
      "모든 점 근방에서 국소적으로 존재하지만 전체 영역에서는 존재하지 않는다",
      "전체 영역에서 존재한다",
      "첫 번째 속도 좌표가 양수인 곳에서만 국소적으로 존재한다",
      "어느 점 근방에서도 존재하지 않는다"
    ],
    "en": [
      "On the open part \\(v_1^2+v_2^2>1\\) of \\(T\\mathbb R^2\\), set \\(r^2=v_1^2+v_2^2\\), \\(a_1=-v_2/r^2\\), \\(a_2=v_1/r^2\\), and \\(\\theta=a_1dq_1+a_2dq_2\\). For which domains does a smooth \\(L\\) satisfying \\(\\theta=\\sum_iL_{v_i}dq_i\\) exist?",
      "The fiber 1-form \\(a_1dv_1+a_2dv_2\\) is locally the differential of a branch of the polar angle. Its integral on any positively oriented circle of radius \\(R>1\\) in a fixed fiber is \\(2\\pi\\), so it cannot be the fiber differential of a globally defined function.",
      "Locally about every point, but not on the full domain",
      "On the full domain",
      "Only locally where the first velocity coordinate is positive",
      "Not locally anywhere"
    ]
  },
  "sy11.libermann.ch02.q08": {
    "source": [
      "자명한 다발 \\(\\mathbb R^2\\times S^1\\)에서 반기저 1-형식 \\(\\alpha\\)가 \\(d\\alpha\\)도 반기저라는 조건을 만족한다. 무엇이 반드시 성립하는가?",
      "수직 벡터장에 대한 Cartan 공식으로 Lie 미분이 0이다. 연결된 섬유에서 계수가 일정하므로 당김이다.",
      "\\(\\alpha=0\\)",
      "\\(d\\alpha=0\\)",
      "기저 형식의 당김이다",
      "기저의 완전 1-형식의 당김이다"
    ],
    "en": [
      "On the trivial bundle \\(\\mathbb R^2\\times S^1\\) a semibasic 1-form \\(\\alpha\\) has semibasic exterior derivative. What must hold?",
      "Cartan’s formula gives zero Lie derivative along vertical fields. Coefficients are constant on connected fibers, hence the form is a pullback.",
      "\\(\\alpha=0\\)",
      "\\(d\\alpha=0\\)",
      "It is a pullback from the base",
      "It is a pullback of an exact base form"
    ]
  },
  "sy11.libermann.ch02.q09": {
    "source": [
      "\\(T\\mathbb R^2\\)의 좌표 \\((q_1,q_2,v_1,v_2)\\)에서 \\(L=\\tfrac12(v_1^2+2v_1v_2+3v_2^2)-q_1v_2\\), \\(\\theta_L=\\sum_i L_{v_i}dq_i\\), \\(\\omega=-d\\theta_L\\)이다. \\(\\omega^2\\)에서 \\(dq_1\\wedge dq_2\\wedge dv_1\\wedge dv_2\\)의 계수는? 답은 정수로 입력하라.",
      "섬유 Hessian 행렬식은 2이다. 기저끼리의 항은 제곱에 기여하지 않고 지정된 순서의 부호는 음수이므로 -4이다."
    ],
    "en": [
      "In coordinates \\((q_1,q_2,v_1,v_2)\\) on \\(T\\mathbb R^2\\), let \\(L=\\tfrac12(v_1^2+2v_1v_2+3v_2^2)-q_1v_2\\), \\(\\theta_L=\\sum_i L_{v_i}dq_i\\), and \\(\\omega=-d\\theta_L\\). Find the coefficient of \\(dq_1\\wedge dq_2\\wedge dv_1\\wedge dv_2\\) in \\(\\omega^2\\). Enter an integer.",
      "The fiber Hessian determinant is 2. The base-base term contributes nothing to the square; the specified ordering gives sign minus, hence -4."
    ]
  },
  "sy11.libermann.ch03.q01": {
    "source": [
      "다음 중 \\(\\mathbb R^2\\)의 심플렉틱 형식은?",
      "2차원에서는 2-형식이 자동으로 닫혀 있고 계수가 어디서나 0이 아니어야 한다.",
      "\\(x dx\\wedge dy\\)",
      "\\(dx\\wedge dx\\)",
      "\\(e^x dx\\wedge dy\\)",
      "\\(y^2dx\\wedge dy\\)"
    ],
    "en": [
      "Which is a symplectic form on \\(\\mathbb R^2\\)?",
      "In dimension two a 2-form is automatically closed and its coefficient must be nowhere zero.",
      "\\(x dx\\wedge dy\\)",
      "\\(dx\\wedge dx\\)",
      "\\(e^x dx\\wedge dy\\)",
      "\\(y^2dx\\wedge dy\\)"
    ]
  },
  "sy11.libermann.ch03.q02": {
    "source": [
      "표준 Poisson 괄호 \\(\\{q,p\\}=1\\)에서 \\(\\{q^2,p^3\\}\\)는?",
      "Leibniz 법칙에 의해 \\(\\{q,p^3\\}=3p^2\\{q,p\\}=3p^2\\)이고, 다시 적용하면 \\(\\{q^2,p^3\\}=2q\\{q,p^3\\}=6qp^2\\)이다.",
      "\\(q^2p^3\\)",
      "\\(6qp^2\\)",
      "\\(-6qp^2\\)",
      "\\(6q^2p\\)"
    ],
    "en": [
      "For the canonical Poisson bracket \\(\\{q,p\\}=1\\), what is \\(\\{q^2,p^3\\}\\)?",
      "The Leibniz rule gives \\(\\{q,p^3\\}=3p^2\\{q,p\\}=3p^2\\), then \\(\\{q^2,p^3\\}=2q\\{q,p^3\\}=6qp^2\\).",
      "\\(q^2p^3\\)",
      "\\(6qp^2\\)",
      "\\(-6qp^2\\)",
      "\\(6q^2p\\)"
    ]
  },
  "sy11.libermann.ch03.q03": {
    "source": [
      "\\(\\mathbb R^8\\)의 심플렉틱 벡터공간에서 3차원 등방 부분공간의 심플렉틱 직교 여공간 차원은? 답은 정수로 입력하라.",
      "비퇴화성에 의해 \\(8-3=5\\)이다."
    ],
    "en": [
      "In a symplectic vector space \\(\\mathbb R^8\\), what is the dimension of the symplectic orthogonal of a 3-dimensional isotropic subspace? Enter an integer.",
      "Nondegeneracy gives \\(8-3=5\\)."
    ]
  },
  "sy11.libermann.ch03.q04": {
    "source": [
      "\\(\\{q,p\\}=1\\)인 정준 Poisson 평면에서 \\(H=p^2/2\\)이고 시간 변화는 \\(\\dot f=\\{f,H\\}\\)로 정한다. 궤적이 \\((q,p)=(1,3)\\)에서 출발하면 시각 \\(2\\)에서의 \\(q\\) 좌표는? 답은 정수로 입력하라.",
      "Hamilton 방정식은 \\(\\dot q=p\\), \\(\\dot p=0\\)이므로 \\(q(2)=1+3\\cdot 2=7\\)이다."
    ],
    "en": [
      "On the canonical Poisson plane \\(\\{q,p\\}=1\\), let \\(H=p^2/2\\), with evolution \\(\\dot f=\\{f,H\\}\\). A trajectory starts at \\((q,p)=(1,3)\\). Find its \\(q\\)-coordinate at time \\(2\\). Enter an integer.",
      "Hamilton’s equations give \\(\\dot q=p\\) and \\(\\dot p=0\\), so \\(q(2)=1+3\\cdot 2=7\\)."
    ]
  },
  "sy11.libermann.ch03.q05": {
    "source": [
      "모든 심플렉틱 다양체의 심플렉틱 형식은 완전하다.",
      "구면의 면적 형식은 적분이 양수이므로 Stokes 정리에 의해 완전하지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "The symplectic form of every symplectic manifold is exact.",
      "An area form on the sphere has positive integral, so Stokes’ theorem rules out exactness.",
      "True",
      "False"
    ]
  },
  "sy11.libermann.ch03.q06": {
    "source": [
      "\\(\\mathbb R^3\\)에서 반대칭성과 Leibniz 법칙으로 정해진 괄호가 \\(\\{x,y\\}=x,\\{y,z\\}=y,\\{z,x\\}=0\\)을 만족한다. Poisson 괄호인가?",
      "좌표 Jacobi 합은 \\(\\{x,y\\}+\\{y,0\\}+\\{z,x\\}=x\\)이므로 항등적으로 0이 아니다.",
      "전체 공간에서 Poisson 괄호이다",
      "아니며, 홀수 차원의 모든 반대칭 쌍미분은 Jacobi 항등식을 만족하지 않는다",
      "원점의 어떤 열린 근방에서는 Poisson 괄호이다",
      "좌표 함수의 Jacobi 합이 항등적으로 0이 아니므로 Poisson 괄호가 아니다"
    ],
    "en": [
      "On \\(\\mathbb R^3\\) a skew biderivation satisfies \\(\\{x,y\\}=x,\\{y,z\\}=y,\\{z,x\\}=0\\). Is it a Poisson bracket?",
      "The coordinate Jacobi sum is \\(\\{x,y\\}+\\{y,0\\}+\\{z,x\\}=x\\), which is not identically zero.",
      "Yes, on all of the space",
      "No, but every skew biderivation in odd dimension fails Jacobi",
      "Yes, on some open neighborhood of the origin",
      "No, because the coordinate Jacobi sum is not identically zero"
    ]
  },
  "sy11.libermann.ch03.q07": {
    "source": [
      "\\(\\Pi=x\\partial_x\\wedge\\partial_y\\)인 평면에서 점 \\((1,0)\\)을 지나는 심플렉틱 잎은?",
      "양의 반평면에서 계수는 비영이고 연결되어 있다. 축에서는 랭크가 0이므로 잎이 축을 건널 수 없다.",
      "\\(x>0\\)인 반평면",
      "전체 평면",
      "직선 \\(x=1\\)",
      "\\(x\\ne0\\)인 전체 집합"
    ],
    "en": [
      "In the plane with \\(\\Pi=x\\partial_x\\wedge\\partial_y\\), what is the symplectic leaf through \\((1,0)\\)?",
      "The positive half-plane is connected and has full rank. Rank is zero on the axis, so the leaf cannot cross it.",
      "The half-plane \\(x>0\\)",
      "The entire plane",
      "The line \\(x=1\\)",
      "The entire set \\(x\\ne0\\)"
    ]
  },
  "sy11.libermann.ch03.q08": {
    "source": [
      "표준 심플렉틱 공간 \\(\\mathbb R^4\\)에서 \\(F(q_1,q_2,p_1,p_2)=(q_1,p_1+q_2)\\)이다. 표적 평면에 표준 Poisson 괄호를 준다. 무엇이 옳은가?",
      "성분 괄호가 1이므로 연쇄법칙으로 Poisson 사상이다. 섬유는 \\(dq_1=0,dp_1=-dq_2\\)이며 제한 형식은 \\(dq_2\\wedge dp_2\\)로 비퇴화이다.",
      "Poisson 사상이 아니며 섬유는 등방",
      "Poisson 사상이며 섬유는 심플렉틱",
      "Poisson 사상이며 섬유는 Lagrangian",
      "성분 괄호가 0이다"
    ],
    "en": [
      "In standard symplectic \\(\\mathbb R^4\\) let \\(F(q_1,q_2,p_1,p_2)=(q_1,p_1+q_2)\\). Give the target plane its canonical Poisson bracket. Which is true?",
      "The component bracket is 1, so the chain rule gives a Poisson map. On fibers \\(dq_1=0,dp_1=-dq_2\\), and the restricted form \\(dq_2\\wedge dp_2\\) is nondegenerate.",
      "Not Poisson, with isotropic fibers",
      "Poisson, with symplectic fibers",
      "Poisson, with Lagrangian fibers",
      "The component bracket is zero"
    ]
  },
  "sy11.libermann.ch03.q09": {
    "source": [
      "\\(\\{q_i,p_j\\}=\\delta_{ij}\\)인 표준 공간에서 \\(f=q_1p_2+q_2p_1\\), \\(g=q_1^2+p_2^2\\)이다. \\(\\{f,\\{f,g\\}\\}\\)를 \\((q_1,q_2,p_1,p_2)=(1,2,3,4)\\)에서 계산하라. 답은 정수로 입력하라.",
      "첫 괄호는 \\(2p_1p_2-2q_1q_2\\)이다. 다시 괄호를 취하면 \\(2(p_1^2+p_2^2+q_1^2+q_2^2)=60\\)이다."
    ],
    "en": [
      "In canonical coordinates with \\(\\{q_i,p_j\\}=\\delta_{ij}\\) let \\(f=q_1p_2+q_2p_1\\) and \\(g=q_1^2+p_2^2\\). Evaluate \\(\\{f,\\{f,g\\}\\}\\) at \\((q_1,q_2,p_1,p_2)=(1,2,3,4)\\). Enter an integer.",
      "The first bracket is \\(2p_1p_2-2q_1q_2\\). Bracketing again gives \\(2(p_1^2+p_2^2+q_1^2+q_2^2)=60\\)."
    ]
  }
});
