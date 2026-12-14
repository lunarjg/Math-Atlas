// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "oa06.davidson.ch05.q01": {
    "source": [
      "등거리 \\(V\\)에 대해 항상 성립하는 식은?",
      "등거리의 정의는 \\(V^*V=I\\)이다.",
      "\\(VV^*=I\\)",
      "\\(V^*V=I\\)",
      "\\(V^2=I\\)",
      "\\(V=V^*\\)"
    ],
    "en": [
      "Which identity holds for every isometry \\(V\\)?",
      "By definition, \\(V^*V=I\\).",
      "\\(VV^*=I\\)",
      "\\(V^*V=I\\)",
      "\\(V^2=I\\)",
      "\\(V=V^*\\)"
    ]
  },
  "oa06.davidson.ch05.q02": {
    "source": [
      "단측 이동 \\(S\\)의 Toeplitz 대수에서 \\(I-SS^*\\)는 무엇인가?",
      "이동의 치역은 첫 기저벡터의 직교여공간이다.",
      "항등원",
      "영연산자",
      "계수 1 직교사영",
      "유니터리"
    ],
    "en": [
      "What is \\(I-SS^*\\) in the Toeplitz algebra of the unilateral shift \\(S\\)?",
      "The range of the shift is the orthogonal complement of the first basis vector.",
      "Identity",
      "Zero operator",
      "Rank-one orthogonal projection",
      "Unitary"
    ]
  },
  "oa06.davidson.ch05.q03": {
    "source": [
      "\\(P=I-SS^*\\)일 때 \\(S^2P(S^*)^3\\)의 작용은? 기저는 \\(e_0,e_1,\\ldots\\)이다.",
      "세 번 후진한 뒤 첫 좌표만 남기고 두 번 전진한다.",
      "\\(e_3\\mapsto e_2\\), 나머지는 0",
      "\\(e_2\\mapsto e_3\\), 나머지는 0",
      "모든 벡터를 0으로 보냄",
      "항등 작용"
    ],
    "en": [
      "For \\(P=I-SS^*\\), how does \\(S^2P(S^*)^3\\) act on the basis \\(e_0,e_1,\\ldots\\)?",
      "Three backward shifts are followed by projection onto the first coordinate and two forward shifts.",
      "\\(e_3\\mapsto e_2\\), all others to zero",
      "\\(e_2\\mapsto e_3\\), all others to zero",
      "Zero on every vector",
      "Identity action"
    ]
  },
  "oa06.davidson.ch05.q04": {
    "source": [
      "단측 이동 \\(S\\)에 대해 교환자 \\(S^*S^4-S^4S^*\\)의 랭크를 구하여라. 답은 정수로 입력하라.",
      "\\(S^*S=I\\)이므로 교환자는 \\(S^3(I-SS^*)\\)이다. 괄호 안 연산자는 첫 기저 직선 위의 사영이고 전방 이동은 그 직선 위에서 단사이다."
    ],
    "en": [
      "For the unilateral shift \\(S\\), find the rank of the commutator \\(S^*S^4-S^4S^*\\). Enter an integer.",
      "Since \\(S^*S=I\\), the commutator is \\(S^3(I-SS^*)\\). The factor in parentheses projects onto the first basis line, and the forward shift maps that line injectively."
    ]
  },
  "oa06.davidson.ch05.q05": {
    "source": [
      "단측 이동 \\(S\\)는 자신이 생성하는 Toeplitz 대수에서 왼쪽 역원을 가지지만 오른쪽 역원은 가지지 않는다.",
      "수반은 왼쪽 역원이다. 오른쪽 역원이 있으면 \\(S\\)가 전사여야 하지만 출력의 첫 좌표가 항상 영이므로 전사가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "The unilateral shift \\(S\\) has a left inverse in its Toeplitz algebra but has no right inverse there.",
      "The adjoint is a left inverse. A right inverse would make \\(S\\) surjective, which fails because the first coordinate of every output is zero.",
      "True",
      "False"
    ]
  },
  "oa06.davidson.ch05.q06": {
    "source": [
      "\\(T=S^2+\\frac12 S^*\\)의 Fredholm 지수는?",
      "기호 \\(z^2+\\frac12 z^{-1}\\)는 단위원에서 영이 아니며 \\(z^2\\)로 영점 없는 호모토피를 갖는다. 감김수는 2이고 지수는 -2이다.",
      "0",
      "1",
      "2",
      "-2"
    ],
    "en": [
      "What is the Fredholm index of \\(T=S^2+\\frac12 S^*\\)?",
      "The symbol \\(z^2+\\frac12 z^{-1}\\) is nonzero on the circle and homotopic there through nonvanishing symbols to \\(z^2\\). Its winding number is 2, so the index is -2.",
      "0",
      "1",
      "2",
      "-2"
    ]
  },
  "oa06.davidson.ch05.q07": {
    "source": [
      "등거리 \\(V=S\\oplus I\\)에서 \\(S\\)는 단측 이동이고 두 번째 공간은 1차원이다. \\(C^*(V)\\)의 구조는?",
      "Toeplitz 기호를 1에서 평가하는 문자가 있으므로 생성 대수는 \\(A\\mapsto A\\oplus\\sigma(A)(1)\\)의 그래프이며 Toeplitz 대수와 동형이다.",
      "가환 대수",
      "Toeplitz 대수",
      "복소수 대수",
      "콤팩트 연산자 대수"
    ],
    "en": [
      "Let \\(V=S\\oplus I\\), where \\(S\\) is the unilateral shift and the second space is one-dimensional. What is the structure of \\(C^*(V)\\)?",
      "Evaluation of the Toeplitz symbol at 1 defines a character. The generated algebra is the graph of \\(A\\mapsto A\\oplus\\sigma(A)(1)\\), hence is isomorphic to the Toeplitz algebra.",
      "Commutative algebra",
      "Toeplitz algebra",
      "Complex scalars",
      "Compact operators"
    ]
  },
  "oa06.davidson.ch05.q08": {
    "source": [
      "\\(V=S\\oplus S\\oplus I\\)에서 마지막 공간은 3차원이다. \\(V^5(V^*)^5-V^2(V^*)^2\\)의 보통 연산자 대각합을 구하라. 답은 정수로 입력하라.",
      "각 이동 성분에서 인덱스 2,3,4의 기저 위 음의 사영이다. 항등 성분은 상쇄되어 대각합은 -6이다."
    ],
    "en": [
      "Let \\(V=S\\oplus S\\oplus I\\), with the last summand three-dimensional. Find the ordinary operator trace of \\(V^5(V^*)^5-V^2(V^*)^2\\). Enter an integer.",
      "On each shift summand this is minus the projection onto basis indices 2, 3, 4. The identity summand cancels, giving trace -6."
    ]
  },
  "oa06.davidson.ch05.q09": {
    "source": [
      "\\(P=I-SS^*\\), \\(E_{ij}=S^iP(S^*)^j\\)라 하자. \\(A=E_{01}+2E_{12}+3E_{20}\\)일 때 \\(\\operatorname{Tr}(A^3-A^*A)\\)를 구하라. 답은 정수로 입력하라.",
      "세 기저벡터 위에서 가중 순환의 세제곱은 각각 6을 곱하므로 대각합은 18이다. \\(A^*A\\)의 대각합은 \\(1+4+9=14\\)이므로 답은 4이다."
    ],
    "en": [
      "Let \\(P=I-SS^*\\) and \\(E_{ij}=S^iP(S^*)^j\\). For \\(A=E_{01}+2E_{12}+3E_{20}\\), compute \\(\\operatorname{Tr}(A^3-A^*A)\\). Enter an integer.",
      "The cube of the weighted cycle multiplies each of the three basis vectors by 6, giving trace 18. The trace of \\(A^*A\\) is \\(1+4+9=14\\), so the answer is 4."
    ]
  },
  "oa06.davidson.ch06.q01": {
    "source": [
      "무리수 \\(\\theta\\)에 대해 \\(VU=e^{2\\pi i\\theta}UV\\)인 유니터리 생성원에서 \\(VUV^*\\)는?",
      "관계식 오른쪽에 \\(V^*\\)를 곱한다.",
      "\\(U^*\\)",
      "\\(U\\)",
      "\\(e^{2\\pi i\\theta}U\\)",
      "\\(V\\)"
    ],
    "en": [
      "For unitary generators satisfying \\(VU=e^{2\\pi i\\theta}UV\\) with irrational \\(\\theta\\), what is \\(VUV^*\\)?",
      "Multiply the defining relation on the right by \\(V^*\\).",
      "\\(U^*\\)",
      "\\(U\\)",
      "\\(e^{2\\pi i\\theta}U\\)",
      "\\(V\\)"
    ]
  },
  "oa06.davidson.ch06.q02": {
    "source": [
      "무리수 회전대수의 정규화된 표준 대각합 \\(\\tau\\)에 대해 \\(\\tau(U^2V^{-3})\\)는?",
      "표준 대각합은 Fourier 전개의 상수항만 취한다.",
      "0",
      "1",
      "2",
      "-3"
    ],
    "en": [
      "What is \\(\\tau(U^2V^{-3})\\) for the normalized canonical trace of an irrational rotation algebra?",
      "The canonical trace extracts only the constant Fourier coefficient.",
      "0",
      "1",
      "2",
      "-3"
    ]
  },
  "oa06.davidson.ch06.q03": {
    "source": [
      "무리수 회전대수에서 \\(U^m\\)이 \\(V\\)와 가환하는 정수 \\(m\\)의 집합은?",
      "가환 조건은 \\(m\\theta\\in\\mathbb Z\\)이며 무리성으로 \\(m=0\\)뿐이다.",
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(2\\mathbb Z\\)",
      "\\(3\\mathbb Z\\)"
    ],
    "en": [
      "For an irrational rotation algebra, which integers \\(m\\) make \\(U^m\\) commute with \\(V\\)?",
      "Commutation requires \\(m\\theta\\in\\mathbb Z\\); irrationality forces \\(m=0\\).",
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(2\\mathbb Z\\)",
      "\\(3\\mathbb Z\\)"
    ]
  },
  "oa06.davidson.ch06.q04": {
    "source": [
      "\\(X=2I+U-3V\\)일 때 표준 대각합 \\(\\tau(X^*X)\\)를 구하라. 답은 정수로 입력하라.",
      "서로 다른 Fourier 단항식은 대각합 내적에서 직교하므로 \\(4+1+9=14\\)이다."
    ],
    "en": [
      "For \\(X=2I+U-3V\\), compute the canonical trace \\(\\tau(X^*X)\\). Enter an integer.",
      "Distinct Fourier monomials are orthogonal in the trace inner product, giving \\(4+1+9=14\\)."
    ]
  },
  "oa06.davidson.ch06.q05": {
    "source": [
      "무리수 회전대수는 영이 아닌 유한차원 단위원 보존 표현을 갖는다.",
      "차원이 \\(n>0\\)이면 관계식의 행렬식을 취하여 \\(e^{2\\pi i n\\theta}=1\\)을 얻는데 이는 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "An irrational rotation algebra admits a nonzero finite-dimensional unital representation.",
      "Taking determinants in dimension \\(n>0\\) yields \\(e^{2\\pi i n\\theta}=1\\), a contradiction.",
      "True",
      "False"
    ]
  },
  "oa06.davidson.ch06.q06": {
    "source": [
      "\\(VU=\\lambda UV\\), \\(\\lambda=e^{2\\pi i\\theta}\\)이고 \\(\\theta\\)는 무리수이다. \\(A=U^2V\\), \\(B=UV^3\\)가 생성하는 대수에 대한 옳은 설명은?",
      "\\(BA=\\lambda^5 AB\\)이고 \\(5\\theta\\)도 무리수이므로 단순성에 의해 생성 대수는 해당 회전대수와 동형이다. 지수 격자의 지수는 5이므로 원래 대수 전체는 아니다. 실제로 모든 단어와 그 노름 극한의 Fourier 계수는 생성된 격자에 지지되므로 주변 대수의 일부 지표쌍은 나타나지 않는다.",
      "가환이다",
      "원래 대수 전체이다",
      "\\(A_{5\\theta}\\)와 동형인 진부분대수이다",
      "유한차원이다"
    ],
    "en": [
      "Let \\(VU=\\lambda UV\\), where \\(\\lambda=e^{2\\pi i\\theta}\\) and \\(\\theta\\) is irrational. Which statement about the algebra generated by \\(A=U^2V\\), \\(B=UV^3\\) is correct?",
      "We have \\(BA=\\lambda^5 AB\\). Simplicity for irrational \\(5\\theta\\) makes the induced map injective. The exponent lattice has index 5, so the generated algebra is proper. Indeed, all words and their norm limits have Fourier coefficients supported on the generated lattice, which omits some exponent pairs of the ambient algebra.",
      "It is commutative",
      "It is the entire original algebra",
      "It is a proper subalgebra isomorphic to \\(A_{5\\theta}\\)",
      "It is finite-dimensional"
    ]
  },
  "oa06.davidson.ch06.q07": {
    "source": [
      "\\(\\theta=\\sqrt2-1\\)이다. \\(A_\\theta\\)에서 사영의 정규화된 표준 대각합 값으로 가능한 것은?",
      "사영의 대각합은 \\((\\mathbb Z+\\theta\\mathbb Z)\\cap[0,1]\\)에 속하며 이 범위의 값은 실현된다. 무리성으로 나머지 유리수 비정수는 제외된다.",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(3/4\\)",
      "\\(2\\theta\\)"
    ],
    "en": [
      "Let \\(\\theta=\\sqrt2-1\\). Which value can occur as the normalized canonical trace of a projection in \\(A_\\theta\\)?",
      "Projection traces are precisely \\((\\mathbb Z+\\theta\\mathbb Z)\\cap[0,1]\\). Irrationality excludes the other nonintegral rational values.",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(3/4\\)",
      "\\(2\\theta\\)"
    ]
  },
  "oa06.davidson.ch06.q08": {
    "source": [
      "\\(\\theta\\)가 무리수이고 \\(X=(I+U+V)^2\\)이다. \\(\\tau(X)\\)가 아니라 \\(\\tau((I-U)X^*)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(X\\)의 상수항은 1, \\(U\\)의 계수는 2이다. 직교성으로 결과는 \\(1-2=-1\\)이다."
    ],
    "en": [
      "Let \\(\\theta\\) be irrational and \\(X=(I+U+V)^2\\). Compute \\(\\tau((I-U)X^*)\\), not \\(\\tau(X)\\). Enter an integer.",
      "The constant coefficient of \\(X\\) is 1 and its coefficient of \\(U\\) is 2. Orthogonality gives \\(1-2=-1\\)."
    ]
  },
  "oa06.davidson.ch06.q09": {
    "source": [
      "\\(VU=\\lambda UV\\), \\(\\lambda=e^{2\\pi i\\theta}\\)이고 \\(\\theta\\)가 무리수이다. \\(W=U^2V^{-1}\\), \\(Z=U^{-3}V^4\\)일 때 \\(ZWZ^*W^*=\\lambda^k I\\)를 만족하는 정수 \\(k\\)를 구하라.",
      "\\(\\lambda=e^{2\\pi i\\theta}\\)로 두면 \\(ZW\\)의 위상 지수는 8, \\(WZ\\)의 위상 지수는 3이다. 차는 5이며 무리성으로 유일하다."
    ],
    "en": [
      "Let \\(VU=\\lambda UV\\) with irrational \\(\\theta\\), where \\(\\lambda=e^{2\\pi i\\theta}\\). For \\(W=U^2V^{-1}\\), \\(Z=U^{-3}V^4\\), find the integer \\(k\\) satisfying \\(ZWZ^*W^*=\\lambda^k I\\).",
      "The phase exponent in \\(ZW\\) is 8 and that in \\(WZ\\) is 3. Their difference is 5, uniquely determined by irrationality."
    ]
  }
});
