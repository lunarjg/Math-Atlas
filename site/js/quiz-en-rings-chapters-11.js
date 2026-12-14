// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "rg11.herstein.ch03.q01": {
    "source": [
      "환에서 \\([a,b]=ab-ba\\)라 하자. \\([a,bc]\\)와 같은 식은?",
      "중간항 \\(bac\\)를 더하고 빼면 된다.",
      "\\([a,b]c-b[a,c]\\)",
      "\\([a,b]c+b[a,c]\\)",
      "\\(c[a,b]+[a,c]b\\)",
      "\\([a,b][a,c]\\)"
    ],
    "en": [
      "In a ring, let \\([a,b]=ab-ba\\). Which expression equals \\([a,bc]\\)?",
      "Insert and subtract the intermediate term \\(bac\\).",
      "\\([a,b]c-b[a,c]\\)",
      "\\([a,b]c+b[a,c]\\)",
      "\\(c[a,b]+[a,c]b\\)",
      "\\([a,b][a,c]\\)"
    ]
  },
  "rg11.herstein.ch03.q02": {
    "source": [
      "모든 원소가 \\(x^2=x\\)를 만족하는 단위원 환의 표수는? 영환은 제외한다.",
      "\\(x=2\\cdot1\\)을 대입하면 \\(4\\cdot1=2\\cdot1\\)이므로 표수는 2이다.",
      "0",
      "1",
      "2",
      "4"
    ],
    "en": [
      "What is the characteristic of a nonzero unital ring in which every element satisfies \\(x^2=x\\)?",
      "Substituting \\(x=2\\cdot1\\) gives \\(4\\cdot1=2\\cdot1\\), so the characteristic is 2.",
      "0",
      "1",
      "2",
      "4"
    ]
  },
  "rg11.herstein.ch03.q03": {
    "source": [
      "\\(M_2(\\mathbb F_3)\\)에서 \\(E_{12}\\)와 가환하는 행렬은?",
      "가환 조건은 아래 왼쪽 성분이 0이고 두 대각 성분이 같은 것이다.",
      "\\(I+E_{12}\\)",
      "\\(E_{21}\\)",
      "\\(E_{11}\\)",
      "\\(E_{22}\\)"
    ],
    "en": [
      "Which matrix commutes with \\(E_{12}\\) in \\(M_2(\\mathbb F_3)\\)?",
      "Commutation requires a zero lower-left entry and equal diagonal entries.",
      "\\(I+E_{12}\\)",
      "\\(E_{21}\\)",
      "\\(E_{11}\\)",
      "\\(E_{22}\\)"
    ]
  },
  "rg11.herstein.ch03.q04": {
    "source": [
      "정수 행렬환 \\(M_2(\\mathbb Z)\\)에서 교환자 \\([E_{12},E_{21}]\\)의 행렬식을 구하라.",
      "교환자는 \\(\\operatorname{diag}(1,-1)\\)이다."
    ],
    "en": [
      "Find the determinant of the commutator \\([E_{12},E_{21}]\\) in the integer matrix ring \\(M_2(\\mathbb Z)\\).",
      "The commutator is \\(\\operatorname{diag}(1,-1)\\)."
    ]
  },
  "rg11.herstein.ch03.q05": {
    "source": [
      "단위원을 가진 환에서 중심에 속하는 단원의 역원도 중심에 속한다.",
      "중심에 속하는 단원 \\(u\\)에 대해 \\(ur=ru\\)의 양변 왼쪽과 오른쪽에 \\(u^{-1}\\)을 곱하면 임의의 \\(r\\)에 대해 \\(ru^{-1}=u^{-1}r\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a unital ring, the inverse of a central unit must be central.",
      "For a central unit \\(u\\), multiply \\(ur=ru\\) on the left and right by \\(u^{-1}\\) to obtain \\(ru^{-1}=u^{-1}r\\) for every \\(r\\).",
      "True",
      "False"
    ]
  },
  "rg11.herstein.ch03.q06": {
    "source": [
      "표수가 2가 아닌 체 위의 단위원 결합대수에서 모든 \\(x\\)에 대해 \\(x^2\\)가 중심에 속한다. 반드시 성립하는 것은?",
      "\\((x+1)^2-x^2-1=2x\\)가 중심에 있으므로 모든 원소가 중심에 있다.",
      "\\(x^2=0\\)",
      "\\([x,y]=0\\)",
      "\\(x^2=x\\)",
      "\\(xy=0\\)"
    ],
    "en": [
      "In a unital associative algebra over a field of characteristic different from 2, every \\(x^2\\) is central. What must hold?",
      "Since \\((x+1)^2-x^2-1=2x\\) is central, every element is central.",
      "\\(x^2=0\\)",
      "\\([x,y]=0\\)",
      "\\(x^2=x\\)",
      "\\(xy=0\\)"
    ]
  },
  "rg11.herstein.ch03.q07": {
    "source": [
      "표수 2에서 모든 제곱이 중심에 있어도 가환일 필요가 없음을 보이는 단위원 대수를 고르라.",
      "엄밀한 상삼각 3차 행렬 공간 \\(N\\)에 대해 \\(R=\\mathbb F_2 I+N\\)의 모든 제곱은 중심에 포함되는 \\(\\mathbb F_2 I+\\mathbb F_2E_{13}\\)에 속한다. 그러나 \\(E_{12}E_{23}=E_{13}\\ne E_{23}E_{12}\\)이다.",
      "\\(\\mathbb F_2[t]\\)",
      "\\(M_2(\\mathbb F_2)\\)",
      "\\(\\mathbb F_2 I+N\\), \\(N=\\operatorname{span}(E_{12},E_{23},E_{13})\\)",
      "\\(\\mathbb F_2\\times\\mathbb F_2\\)"
    ],
    "en": [
      "Choose a unital algebra in characteristic 2 showing that centrality of all squares need not imply commutativity.",
      "For strictly upper triangular 3-by-3 matrices \\(N\\), squares in \\(R=\\mathbb F_2 I+N\\) lie in \\(\\mathbb F_2 I+\\mathbb F_2E_{13}\\), which is central. Yet \\(E_{12}E_{23}=E_{13}\\ne E_{23}E_{12}\\).",
      "\\(\\mathbb F_2[t]\\)",
      "\\(M_2(\\mathbb F_2)\\)",
      "\\(\\mathbb F_2 I+N\\), \\(N=\\operatorname{span}(E_{12},E_{23},E_{13})\\)",
      "\\(\\mathbb F_2\\times\\mathbb F_2\\)"
    ]
  },
  "rg11.herstein.ch03.q08": {
    "source": [
      "\\(R\\)을 \\(\\mathbb F_3\\) 위의 모든 3차 상삼각 행렬의 대수라 하자. \\([X,Y]\\)들의 선형생성공간의 차원에서 중심의 차원을 빼라. 답은 정수로 입력하라.",
      "교환자의 대각은 0이며 각 \\(E_{ij}\\) (\\(i<j\\))는 \\([E_{ii},E_{ij}]\\)이다. 중심은 대각 행렬 단위들과 가환해야 하므로 대각이고, 모든 상삼각 행렬 단위와 가환하려면 스칼라이다. 따라서 \\(3-1=2\\)."
    ],
    "en": [
      "Let \\(R\\) be the algebra of upper triangular 3-by-3 matrices over \\(\\mathbb F_3\\). Subtract the dimension of its center from the dimension of the linear span of all commutators \\([X,Y]\\). Enter an integer.",
      "Commutators have zero diagonal, and each \\(E_{ij}\\) for \\(i<j\\) equals \\([E_{ii},E_{ij}]\\). A central matrix must be diagonal by commuting with diagonal units, and scalar by commuting with upper triangular units. Thus \\(3-1=2\\)."
    ]
  },
  "rg11.herstein.ch03.q09": {
    "source": [
      "\\(M_2(\\mathbb F_3)\\)에서 모든 \\(Y\\)에 대해 \\([X,Y]\\)가 중심에 속하는 행렬 \\(X\\)의 개수를 구하라. 답은 정수로 입력하라.",
      "교환자의 대각합은 0이다. 중심 원소 \\(\\lambda I\\)의 대각합은 \\(2\\lambda\\)이므로 교환자는 0이다. 따라서 \\(X\\)는 스칼라 행렬이고 3개이다."
    ],
    "en": [
      "In \\(M_2(\\mathbb F_3)\\), count the matrices \\(X\\) for which \\([X,Y]\\) is central for every \\(Y\\). Enter an integer.",
      "A commutator has trace zero. A central element \\(\\lambda I\\) has trace \\(2\\lambda\\), forcing the commutator to vanish. Hence \\(X\\) is scalar, giving 3 choices."
    ]
  },
  "rg11.herstein.ch04.q01": {
    "source": [
      "\\(A=M_3(\\mathbb Q)\\)에서 \\(E_{12}\\)가 생성하는 양쪽 이상은?",
      "모든 \\(i,j\\)에 대해 \\(E_{i1}E_{12}E_{2j}=E_{ij}\\)이다. 따라서 이 이상은 모든 행렬 단위를 포함하므로 \\(A\\) 전체이다.",
      "\\(M_3(\\mathbb Q)\\)",
      "\\(\\mathbb Q E_{12}\\)",
      "\\(M_3(\\mathbb Q)E_{12}\\)",
      "\\(0\\)"
    ],
    "en": [
      "What two-sided ideal of \\(A=M_3(\\mathbb Q)\\) is generated by \\(E_{12}\\)?",
      "For every \\(i,j\\) one has \\(E_{i1}E_{12}E_{2j}=E_{ij}\\). The ideal therefore contains every matrix unit and is all of \\(A\\).",
      "\\(M_3(\\mathbb Q)\\)",
      "\\(\\mathbb Q E_{12}\\)",
      "\\(M_3(\\mathbb Q)E_{12}\\)",
      "\\(0\\)"
    ]
  },
  "rg11.herstein.ch04.q02": {
    "source": [
      "\\(M_3(\\mathbb Q)\\)의 왼쪽 정칙 가군을 단순 가군들의 직합으로 분해하면 성분이 몇 개인가?",
      "각 열 하나만 허용하는 세 왼쪽 이상의 직합이다. 각 성분은 자연 가군 \\(\\mathbb Q^3\\)이며, 행렬 전체가 임의의 영이 아닌 벡터를 모든 벡터로 보낼 수 있으므로 단순하다.",
      "1",
      "2",
      "3",
      "9"
    ],
    "en": [
      "As a left \\(M_3(\\mathbb Q)\\)-module, how many simple summands occur in the left regular module?",
      "The three single-column left ideals give a direct sum. Each is the natural module \\(\\mathbb Q^3\\), which is simple because the full matrix algebra sends any nonzero vector to arbitrary vectors.",
      "1",
      "2",
      "3",
      "9"
    ]
  },
  "rg11.herstein.ch04.q03": {
    "source": [
      "다음 중 단순환이 아닌 것은?",
      "직접곱에는 첫 번째 인자에 해당하는 비자명한 진양쪽 아이디얼이 있다.",
      "\\(\\mathbb Q\\)",
      "\\(M_2(\\mathbb Q)\\)",
      "\\(\\mathbb H\\)",
      "\\(\\mathbb Q\\times\\mathbb Q\\)"
    ],
    "en": [
      "Which of the following is not a simple ring?",
      "The direct product has a nonzero proper two-sided ideal given by its first factor.",
      "\\(\\mathbb Q\\)",
      "\\(M_2(\\mathbb Q)\\)",
      "\\(\\mathbb H\\)",
      "\\(\\mathbb Q\\times\\mathbb Q\\)"
    ]
  },
  "rg11.herstein.ch04.q04": {
    "source": [
      "\\(M_2(\\mathbb F_4)\\)의 \\(\\mathbb F_2\\)-차원을 구하라. 답은 정수로 입력하라.",
      "행렬 성분 네 개가 각각 2차원이다."
    ],
    "en": [
      "Find the dimension of \\(M_2(\\mathbb F_4)\\) over \\(\\mathbb F_2\\). Enter an integer.",
      "Each of the four matrix entries contributes two dimensions."
    ]
  },
  "rg11.herstein.ch04.q05": {
    "source": [
      "단순환의 모든 0이 아닌 원소는 가역이다.",
      "단순환 \\(M_2(\\mathbb Q)\\)의 \\(E_{11}\\)은 가역이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nonzero element of a simple ring is invertible.",
      "The element \\(E_{11}\\) in the simple ring \\(M_2(\\mathbb Q)\\) is not invertible.",
      "True",
      "False"
    ]
  },
  "rg11.herstein.ch04.q06": {
    "source": [
      "\\(A=M_4(\\mathbb Q)\\), \\(e=E_{11}+E_{22}\\)라 하자. 모서리 대수 \\(eAe\\)의 중심은?",
      "모서리 대수는 왼쪽 위 2차 블록으로서 \\(M_2(\\mathbb Q)\\)와 동형이고 단위원은 \\(e\\)이다.",
      "\\(\\mathbb Q I_4\\)",
      "\\(\\mathbb Q E_{11}\\)",
      "\\(\\mathbb Q e\\)",
      "\\(eAe\\)"
    ],
    "en": [
      "Let \\(A=M_4(\\mathbb Q)\\) and \\(e=E_{11}+E_{22}\\). What is the center of the corner algebra \\(eAe\\)?",
      "The corner is the upper-left 2-by-2 block, isomorphic to \\(M_2(\\mathbb Q)\\), with identity \\(e\\).",
      "\\(\\mathbb Q I_4\\)",
      "\\(\\mathbb Q E_{11}\\)",
      "\\(\\mathbb Q e\\)",
      "\\(eAe\\)"
    ]
  },
  "rg11.herstein.ch04.q07": {
    "source": [
      "유한차원 단순 실수 대수 \\(A\\)의 실수 차원이 18이고 중심이 \\(\\mathbb C\\)와 동형이다. \\(A\\)의 실수 대수 동형 유형은?",
      "중심 위 차원은 9이다. Artin–Wedderburn 정리와 대수적으로 닫힌 체 위의 유한차원 나눗셈 대수가 그 체 자체라는 사실로 \\(A\\cong M_3(\\mathbb C)\\)이다.",
      "\\(M_2(\\mathbb H)\\)",
      "\\(M_3(\\mathbb C)\\)",
      "\\(M_3(\\mathbb R)\\)",
      "\\(\\mathbb C^9\\)"
    ],
    "en": [
      "A finite-dimensional simple real algebra \\(A\\) has real dimension 18 and center isomorphic to \\(\\mathbb C\\). What is its real algebra isomorphism type?",
      "The dimension over the center is 9. Artin–Wedderburn and the fact that a finite-dimensional division algebra over an algebraically closed central field equals that field give \\(A\\cong M_3(\\mathbb C)\\).",
      "\\(M_2(\\mathbb H)\\)",
      "\\(M_3(\\mathbb C)\\)",
      "\\(M_3(\\mathbb R)\\)",
      "\\(\\mathbb C^9\\)"
    ]
  },
  "rg11.herstein.ch04.q08": {
    "source": [
      "\\(A=M_5(\\mathbb Q)\\)에서 랭크 2인 행렬 \\(a\\)를 택한다. \\(Aa\\cap aA\\)의 차원에서 \\(Aa+aA\\)의 차원을 빼라. 답은 정수로 입력하라.",
      "\\(Aa\\)는 행공간이 \\(a\\)의 행공간에 포함되는 행렬, \\(aA\\)는 열공간이 \\(a\\)의 열공간에 포함되는 행렬이다. 각각 차원 10이며 교집합은 독립적인 행·열 기저변환 후 2차 블록이므로 차원 4이다. 합은 16차원이고 차이는 \\(-12\\)이다."
    ],
    "en": [
      "In \\(A=M_5(\\mathbb Q)\\), choose a rank-two matrix \\(a\\). Subtract the dimension of \\(Aa+aA\\) from that of \\(Aa\\cap aA\\). Enter an integer.",
      "The two ideals impose row-space and column-space restrictions, respectively, and each has dimension 10. Independent changes of row and column bases identify the intersection with a 2-by-2 block of dimension 4. The sum has dimension 16, giving \\(-12\\)."
    ]
  },
  "rg11.herstein.ch04.q09": {
    "source": [
      "\\(A=M_3(\\mathbb F_2)\\)에서 극소 왼쪽 아이디얼의 개수를 구하라. 답은 정수로 입력하라.",
      "왼쪽 아이디얼은 행공간이 고정 부분공간에 포함되는 행렬들로 이루어진다. 행렬 단위로 각 행을 분리하고 다른 행으로 옮길 수 있기 때문이다. 극소인 경우 그 부분공간은 1차원이다. 따라서 \\((2^3-1)/(2-1)=7\\)개이다."
    ],
    "en": [
      "Count the minimal left ideals of \\(A=M_3(\\mathbb F_2)\\). Enter an integer.",
      "Left ideals consist of matrices whose rows lie in a fixed subspace: matrix units isolate and transfer rows. Minimality corresponds to a one-dimensional subspace. There are \\((2^3-1)/(2-1)=7\\) such subspaces."
    ]
  }
});
