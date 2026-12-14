// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gp07.robinson.ch01.q01": {
    "source": [
      "원소 \\(a\\)의 위수가 18일 때 \\(a^6\\)의 위수는?",
      "위수는 \\(18/\\gcd(18,6)=3\\)이다.",
      "2",
      "3",
      "6",
      "9"
    ],
    "en": [
      "If \\(a\\) has order 18, what is the order of \\(a^6\\)?",
      "The order is \\(18/\\gcd(18,6)=3\\).",
      "2",
      "3",
      "6",
      "9"
    ]
  },
  "gp07.robinson.ch01.q02": {
    "source": [
      "군 \\(G\\)의 지수 2인 부분군 \\(H\\)에 대해 항상 성립하는 것은?",
      "두 번째 왼쪽 및 오른쪽 잉여류는 모두 H의 여집합이므로 정규이다.",
      "중심에 포함된다",
      "순환군이다",
      "정규부분군이다",
      "자명하다"
    ],
    "en": [
      "What always holds for a subgroup \\(H\\) of index 2 in \\(G\\)?",
      "The nontrivial left and right cosets are both the complement of H, so H is normal.",
      "It is central",
      "It is cyclic",
      "It is normal",
      "It is trivial"
    ]
  },
  "gp07.robinson.ch01.q03": {
    "source": [
      "전사 준동형 \\(f:G\\to C_6\\)의 핵의 크기가 4이면 G의 위수는?",
      "각 섬유는 핵의 잉여류이므로 \\(6\\cdot4=24\\)이다.",
      "10",
      "12",
      "18",
      "24"
    ],
    "en": [
      "If a surjection \\(f:G\\to C_6\\) has kernel of size 4, what is the order of G?",
      "Each fiber is a coset of the kernel, giving \\(6\\cdot4=24\\).",
      "10",
      "12",
      "18",
      "24"
    ]
  },
  "gp07.robinson.ch01.q04": {
    "source": [
      "\\(\\mathbb Z\\)의 부분군 \\(4\\mathbb Z\\)의 왼쪽 잉여류 중 \\(3\\mathbb Z\\)와 만나는 것은 몇 개인가? 답은 정수로 입력하라.",
      "\\(3\\)은 \\(4\\)를 법으로 가역이므로 \\(3\\)을 곱하면 \\(4\\)를 법으로 하는 네 잉여류가 순열된다."
    ],
    "en": [
      "How many left cosets of \\(4\\mathbb Z\\) in \\(\\mathbb Z\\) meet \\(3\\mathbb Z\\)? Enter an integer.",
      "Multiplying by \\(3\\) permutes the four residues modulo \\(4\\), since \\(3\\) is invertible modulo \\(4\\)."
    ]
  },
  "gp07.robinson.ch01.q05": {
    "source": [
      "\\(S_4\\)에서 \\((12)(34)\\)의 켤레류 크기를 구하라. 답은 정수로 입력하라.",
      "네 점을 두 쌍으로 분할하는 방법은 3가지이며 같은 순환형은 서로 켤레이다."
    ],
    "en": [
      "Find the size of the conjugacy class of \\((12)(34)\\) in \\(S_4\\). Enter an integer.",
      "There are three partitions of four points into two pairs, and equal cycle types are conjugate."
    ]
  },
  "gp07.robinson.ch01.q06": {
    "source": [
      "\\(G=HK\\)이고 \\(H\\cap K\\)에 위수가 \\(2\\)보다 큰 원소가 있으며, \\(H,K\\)의 원소들이 서로 가환한다고 하자. 준동형 \\(H\\times K\\to G\\), \\((h,k)\\mapsto hk\\)의 핵은?",
      "\\(hk=1\\)이면 \\(h=k^{-1}\\)이므로 \\(h\\in H\\cap K\\)이다. 역으로 교집합의 원소와 그 역원으로 이루어진 쌍은 항상 핵에 속한다.",
      "\\(\\{1\\}\\)",
      "\\(\\{(z,z^{-1}):z\\in H\\cap K\\}\\)",
      "\\(\\{(z,z):z\\in H\\cap K\\}\\)",
      "\\(H\\times\\{1\\}\\)"
    ],
    "en": [
      "Suppose \\(G=HK\\), suppose \\(H\\cap K\\) contains an element of order greater than \\(2\\), and assume the elements of \\(H\\) commute with those of \\(K\\). What is the kernel of the homomorphism \\(H\\times K\\to G\\), \\((h,k)\\mapsto hk\\)?",
      "The equation \\(hk=1\\) gives \\(h=k^{-1}\\), so \\(h\\in H\\cap K\\). Conversely each pair made from such an element and its inverse belongs to the kernel.",
      "\\(\\{1\\}\\)",
      "\\(\\{(z,z^{-1}):z\\in H\\cap K\\}\\)",
      "\\(\\{(z,z):z\\in H\\cap K\\}\\)",
      "\\(H\\times\\{1\\}\\)"
    ]
  },
  "gp07.robinson.ch01.q07": {
    "source": [
      "군 G에서 H의 지수가 3이고 H가 정규가 아니다. 왼쪽 잉여류 작용의 핵 N에 대해 \\([G:N]\\)은?",
      "상은 \\(S_3\\)의 추이적 부분군이므로 위수가 3 또는 6이다. 위수 3이면 점 안정자가 자명하여 H=N이 되어 모순이다.",
      "2",
      "3",
      "6",
      "9"
    ],
    "en": [
      "A subgroup H of G has index 3 and is not normal. If N is the kernel of the left coset action, what is \\([G:N]\\)?",
      "The image is a transitive subgroup of \\(S_3\\), of order 3 or 6. Order 3 would give a trivial point stabilizer and H=N, a contradiction.",
      "2",
      "3",
      "6",
      "9"
    ]
  },
  "gp07.robinson.ch01.q08": {
    "source": [
      "\\(D_{12}=\\langle r,s\\mid r^6=s^2=1,srs=r^{-1}\\rangle\\)에서 \\(r,s\\)를 모두 \\(1\\)로 보내는 준동형 \\(f:D_{12}\\to\\mathbb Z/2\\mathbb Z\\)를 생각하자. \\(\\ker f\\)의 바깥에 있는 위수 \\(2\\)인 원소는 몇 개인가? 답은 정수로 입력하라.",
      "위수가 \\(2\\)인 회전은 \\(r^3\\)뿐이며 그 상은 \\(1\\)이다. 반사 \\(r^js\\)는 모두 위수가 \\(2\\)이고 상은 \\(j+1\\pmod2\\)이다. 짝수 \\(j\\)에 해당하는 반사 세 개의 상만 영이 아니므로 총 네 개이다."
    ],
    "en": [
      "In \\(D_{12}=\\langle r,s\\mid r^6=s^2=1,srs=r^{-1}\\rangle\\), let \\(f:D_{12}\\to\\mathbb Z/2\\mathbb Z\\) send both \\(r\\) and \\(s\\) to \\(1\\). How many elements of order exactly \\(2\\) lie outside \\(\\ker f\\)? Enter an integer.",
      "The only rotation of order \\(2\\) is \\(r^3\\), whose image is \\(1\\). Every reflection \\(r^js\\) has order \\(2\\), and its image is \\(j+1\\pmod2\\). Exactly the three reflections with even \\(j\\) have nonzero image, giving four elements in all."
    ]
  },
  "gp07.robinson.ch01.q09": {
    "source": [
      "유한군 G의 두 정규부분군 H,K가 각각 순환 몫군 \\(G/H,G/K\\)를 가지면 \\(G/(H\\cap K)\\)도 반드시 순환군이다.",
      "\\(G=C_2\\times C_2\\)에서 두 좌표 부분군을 택하면 각 몫은 순환군이지만 교집합은 자명하고 G는 순환군이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "If normal subgroups H,K of a finite group G have cyclic quotients \\(G/H,G/K\\), then \\(G/(H\\cap K)\\) must be cyclic.",
      "Take the two coordinate subgroups of \\(G=C_2\\times C_2\\). Both quotients are cyclic, but the intersection is trivial and G is not cyclic.",
      "True",
      "False"
    ]
  },
  "gp07.robinson.ch08.q01": {
    "source": [
      "표현 \\(\\rho:G\\to GL(V)\\)가 충실할 필요충분조건은?",
      "충실성은 준동형의 단사성과 같으며 핵이 자명할 때와 동치이다.",
      "핵이 자명하다",
      "상이 아벨군이다",
      "차원이 1이다",
      "기약이다"
    ],
    "en": [
      "What is necessary and sufficient for a representation \\(\\rho:G\\to GL(V)\\) to be faithful?",
      "Faithfulness means injectivity, equivalently a trivial kernel.",
      "Its kernel is trivial",
      "Its image is abelian",
      "Its dimension is 1",
      "It is irreducible"
    ]
  },
  "gp07.robinson.ch08.q02": {
    "source": [
      "복소 표현 V,W의 지표가 각각 \\(\\chi,\\psi\\)이면 직합의 지표는?",
      "블록 대각 행렬의 대각합은 각 블록의 대각합의 합이다.",
      "\\(\\chi\\psi\\)",
      "\\(\\chi+\\psi\\)",
      "\\(\\chi-\\psi\\)",
      "\\(\\chi^2+\\psi^2\\)"
    ],
    "en": [
      "If complex representations V,W have characters \\(\\chi,\\psi\\), what is the character of their direct sum?",
      "The trace of a block diagonal matrix is the sum of the block traces.",
      "\\(\\chi\\psi\\)",
      "\\(\\chi+\\psi\\)",
      "\\(\\chi-\\psi\\)",
      "\\(\\chi^2+\\psi^2\\)"
    ]
  },
  "gp07.robinson.ch08.q03": {
    "source": [
      "유한군의 복소 표현에서 불변부분공간 U에 대해 항상 존재하는 것은?",
      "Maschke 정리에 의해 불변 여공간이 존재한다.",
      "U의 유일한 여공간",
      "U와 동형인 여공간",
      "G-불변 여공간",
      "충실한 여공간"
    ],
    "en": [
      "What always exists for an invariant subspace U of a complex representation of a finite group?",
      "Maschke’s theorem guarantees an invariant complement.",
      "A unique complement",
      "A complement isomorphic to U",
      "A G-invariant complement",
      "A faithful complement"
    ]
  },
  "gp07.robinson.ch08.q04": {
    "source": [
      "\\(S_5\\)가 다섯 점을 치환하는 복소 치환표현에서 좌표합이 0인 불변부분공간의 차원은? 답은 정수로 입력하라.",
      "좌표합은 전사 선형함수이므로 핵의 차원은 4이다."
    ],
    "en": [
      "In the complex permutation representation of \\(S_5\\) on five points, find the dimension of the invariant subspace of coordinate sum zero. Enter an integer.",
      "The coordinate sum is a surjective linear functional, so its kernel has dimension 4."
    ]
  },
  "gp07.robinson.ch08.q05": {
    "source": [
      "\\(C_7\\)의 복소 정규표현에서 항등원이 아닌 생성자의 지표값을 구하라. 답은 정수로 입력하라.",
      "왼쪽 곱셈은 기저를 고정점 없이 치환하므로 대각합은 0이다."
    ],
    "en": [
      "Find the character value of a nonidentity generator in the complex regular representation of \\(C_7\\). Enter an integer.",
      "Left multiplication permutes the basis without fixed points, so the trace is zero."
    ]
  },
  "gp07.robinson.ch08.q06": {
    "source": [
      "\\(C_{12}=\\langle g\\rangle\\)의 복소 1차원 표현 \\(\\rho_j(g)=e^{2\\pi i j/12}\\)를 생각하자. 다음 중 직합이 충실한 쌍은?",
      "직합의 핵 크기는 \\(\\gcd(12,j,k)\\)이다. 오직 4와 3의 쌍에서 이 값이 1이다.",
      "(2,4)",
      "(3,6)",
      "(4,8)",
      "(4,3)"
    ],
    "en": [
      "For \\(C_{12}=\\langle g\\rangle\\), let \\(\\rho_j(g)=e^{2\\pi i j/12}\\). Which pair has a faithful direct sum?",
      "The kernel size of the direct sum is \\(\\gcd(12,j,k)\\). Only the pair 4 and 3 gives 1.",
      "(2,4)",
      "(3,6)",
      "(4,8)",
      "(4,3)"
    ]
  },
  "gp07.robinson.ch08.q07": {
    "source": [
      "복소 기약표현 U,W가 서로 동형이 아니며 \\(V=U^{\\oplus 2}\\oplus W^{\\oplus 3}\\)이다. \\(\\dim_{\\mathbb C}\\operatorname{End}_G(V)\\)는?",
      "Schur 보조정리에 의해 서로 다른 기약표현 사이의 준동형은 0이고 각 동형 성분 사이에는 1차원 공간이 있다. 따라서 \\(2^2+3^2=13\\)이다.",
      "5",
      "13",
      "25",
      "6"
    ],
    "en": [
      "Let U,W be nonisomorphic irreducible complex representations and \\(V=U^{\\oplus 2}\\oplus W^{\\oplus 3}\\). What is \\(\\dim_{\\mathbb C}\\operatorname{End}_G(V)\\)?",
      "By Schur’s lemma, maps between distinct irreducibles vanish and maps between isomorphic copies form one-dimensional spaces. Thus \\(2^2+3^2=13\\).",
      "5",
      "13",
      "25",
      "6"
    ]
  },
  "gp07.robinson.ch08.q08": {
    "source": [
      "\\(S_3\\)의 3차원 복소 치환표현에서 좌표합이 0인 부분표현 U를 취한다. 3-순환 c에 대해 \\(U^{\\otimes 3}\\)의 지표값을 구하라. 답은 정수로 입력하라.",
      "치환표현의 c에서 지표는 0이고 자명 성분을 빼면 U의 지표는 -1이다. 텐서곱의 지표는 곱이므로 \\((-1)^3=-1\\)이다."
    ],
    "en": [
      "Let U be the coordinate-sum-zero subrepresentation of the three-dimensional complex permutation representation of \\(S_3\\). Find the character of \\(U^{\\otimes 3}\\) at a 3-cycle c. Enter an integer.",
      "The permutation character at c is zero; removing the trivial summand gives character -1 on U. Tensor product characters multiply, giving \\((-1)^3=-1\\)."
    ]
  },
  "gp07.robinson.ch08.q09": {
    "source": [
      "모든 유한군의 모든 체 위 유한차원 표현에서 불변부분공간은 불변 여공간을 갖는다.",
      "표수 2에서 \\(C_2\\)의 생성자를 \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)로 보내면 제곱은 항등행렬이다. 유일한 불변 직선은 첫 기저벡터의 생성공간이므로 불변 여공간이 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every invariant subspace of every finite-dimensional representation of a finite group over any field has an invariant complement.",
      "In characteristic 2, send the generator of \\(C_2\\) to \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\). Its square is the identity. The only invariant line is the span of the first basis vector, so it has no invariant complement.",
      "True",
      "False"
    ]
  }
});
