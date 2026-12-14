// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fg01.isaacs.ch02.q01": {
    "source": [
      "유한군 \\(G\\)의 부분군 \\(H\\)가 준정규일 필요충분조건은?",
      "\\(H\\)에서 시작해 \\(G\\)에서 끝나고 각 항이 바로 다음 항에 정규인 사슬이 있어야 한다.",
      "각 항이 바로 다음 항에 정규인 사슬이 H에서 G까지 존재한다.",
      "임의의 포함 사슬이 H에서 G까지 존재한다.",
      "H의 지수가 홀수이다.",
      "H가 가환군이다."
    ],
    "en": [
      "What is necessary and sufficient for a subgroup \\(H\\) of a finite group \\(G\\) to be subnormal?",
      "A chain must start at \\(H\\), end at \\(G\\), and have each term normal in the next.",
      "There is a chain from H to G with each term normal in the next.",
      "There is any inclusion chain from H to G.",
      "H has odd index.",
      "H is abelian."
    ]
  },
  "fg01.isaacs.ch02.q02": {
    "source": [
      "유한군 \\(G\\)의 Sylow 부분군 \\(P\\)가 준정규이면?",
      "정규 사슬을 따라 Sylow 부분군의 유일성을 귀납적으로 적용한다.",
      "반드시 중심에 속한다",
      "정규이다",
      "반드시 순환군이다",
      "반드시 자명하다"
    ],
    "en": [
      "If a Sylow subgroup \\(P\\) of a finite group \\(G\\) is subnormal, what follows?",
      "Induct along the normal chain using uniqueness of the normal Sylow subgroup.",
      "It is central",
      "It is normal",
      "It is cyclic",
      "It is trivial"
    ]
  },
  "fg01.isaacs.ch02.q03": {
    "source": [
      "\\(D_8\\)을 위수 8인 이면군이라 하자. 반사로 생성된 부분군의 최소 준정규 사슬 길이는? 답은 정수로 입력하라.",
      "반사 부분군은 정규가 아니지만 중심의 위수 2인 부분군과 생성하는 위수 4인 부분군에 정규이다. 길이는 2이다."
    ],
    "en": [
      "Let \\(D_8\\) be the dihedral group of order 8. What is the minimum subnormal chain length of a reflection subgroup? Enter an integer.",
      "The reflection subgroup is not normal, but is normal in the order-four subgroup generated with the center, which has index two. The length is 2."
    ]
  },
  "fg01.isaacs.ch02.q04": {
    "source": [
      "\\(F(S_3\\times C_5)\\)의 위수는? 여기서 \\(F\\)는 Fitting 부분군이다. 답은 정수로 입력하라.",
      "직접곱의 Fitting 부분군은 각 인자의 Fitting 부분군의 곱이며 \\(F(S_3)=C_3\\)이다."
    ],
    "en": [
      "What is the order of \\(F(S_3\\times C_5)\\), where \\(F\\) denotes the Fitting subgroup? Enter an integer.",
      "The Fitting subgroup of a direct product is the product of the Fitting subgroups, and \\(F(S_3)=C_3\\)."
    ]
  },
  "fg01.isaacs.ch02.q05": {
    "source": [
      "유한군 \\(G\\)에서 \\(K\\)가 \\(H\\)의 특성 부분군이고 \\(H\\)가 \\(G\\)의 정규 부분군이면 \\(K\\)도 \\(G\\)에 정규이다.",
      "\\(G\\)의 원소에 의한 켤레 작용은 \\(H\\)의 자기동형을 유도하므로 특성 부분군 \\(K\\)를 보존한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(K\\) be a characteristic subgroup of \\(H\\) and let \\(H\\) be normal in a finite group \\(G\\). Then \\(K\\) is normal in \\(G\\).",
      "Conjugation by an element of \\(G\\) induces an automorphism of \\(H\\), so it preserves the characteristic subgroup \\(K\\).",
      "True",
      "False"
    ]
  },
  "fg01.isaacs.ch02.q06": {
    "source": [
      "유한군 \\(G\\)에서 준정규인 멱영 부분군 \\(H\\)에 대해 반드시 성립하는 것은?",
      "준정규인 p-부분군은 \\(O_p(G)\\)에 포함된다. H의 Sylow 부분군은 특성 부분군이므로 각각 이 결과를 적용한다.",
      "\\(H=F(G)\\)",
      "\\(H\\le Z(G)\\)",
      "\\(H\\le F(G)\\)",
      "\\(H\\trianglelefteq G\\)"
    ],
    "en": [
      "For a subnormal nilpotent subgroup \\(H\\) of a finite group \\(G\\), what must hold?",
      "A subnormal p-subgroup lies in \\(O_p(G)\\). Apply this to each characteristic Sylow subgroup of H.",
      "\\(H=F(G)\\)",
      "\\(H\\le Z(G)\\)",
      "\\(H\\le F(G)\\)",
      "\\(H\\trianglelefteq G\\)"
    ]
  },
  "fg01.isaacs.ch02.q07": {
    "source": [
      "\\(G=S_4\\)라 하고 \\(P=\\langle(123)\\rangle\\)라 하자. \\(P\\)가 준정규인 \\(G\\)의 부분군 가운데 위수가 가장 큰 것은 얼마인가?",
      "그런 부분군 \\(U\\)에서 \\(P\\)는 Sylow 3-부분군이므로 정규이다. 따라서 \\(U\\le N_G(P)\\)이다. 정규화 부분군은 집합 \\(\\{1,2,3\\}\\)의 모든 순열로 이루어진 위수 6의 군이고 실제로 \\(P\\)가 그 안에 정규이다.",
      "3",
      "4",
      "12",
      "6"
    ],
    "en": [
      "Let \\(G=S_4\\) and \\(P=\\langle(123)\\rangle\\). What is the largest possible order of a subgroup of \\(G\\) in which \\(P\\) is subnormal?",
      "In any such subgroup \\(U\\), \\(P\\) is a Sylow 3-subgroup and hence is normal. Thus \\(U\\le N_G(P)\\); the normalizer consists of all permutations of \\(\\{1,2,3\\}\\), has order 6, and contains \\(P\\) as a normal subgroup.",
      "3",
      "4",
      "12",
      "6"
    ]
  },
  "fg01.isaacs.ch02.q08": {
    "source": [
      "유한군 \\(G\\)의 부분군 \\(H\\)에 대해 정규 폐포 \\(\\langle H^G\\rangle\\)가 멱영이라고 하자. \\(H\\)에 대해 반드시 성립하는 것은?",
      "유한 멱영군의 모든 부분군은 준정규이다. 따라서 \\(H\\)에서 정규 폐포까지의 준정규 사슬 끝에 \\(G\\)를 붙이면 된다.",
      "\\(H\\)는 준정규이다.",
      "\\(H\\)는 정규이다.",
      "\\(H\\)는 중심에 놓인다.",
      "\\(H\\)는 반드시 Sylow 부분군이다."
    ],
    "en": [
      "Let \\(H\\) be a subgroup of a finite group \\(G\\) whose normal closure \\(\\langle H^G\\rangle\\) is nilpotent. What must hold for \\(H\\)?",
      "Every subgroup of a finite nilpotent group is subnormal. Append \\(G\\) to a subnormal chain from \\(H\\) to its normal closure.",
      "\\(H\\) is subnormal.",
      "\\(H\\) is normal.",
      "\\(H\\) lies in the center.",
      "\\(H\\) must be a Sylow subgroup."
    ]
  },
  "fg01.isaacs.ch02.q09": {
    "source": [
      "\\(G=(\\mathbb F_3)^2\\rtimes C_4\\)에서 생성원 \\(t\\)가 벡터공간에 \\(\\operatorname{diag}(-1,1)\\)로 작용한다. \\(F(G)\\)의 위수는? 답은 정수로 입력하라.",
      "정규 3-부분군 \\((\\mathbb F_3)^2\\)은 \\(F(G)\\)에 들어간다. \\(F(G)\\)의 Sylow 2-부분군은 이 3-부분군과 교환하므로 \\(C_4\\)로 사영하면 작용의 핵 \\(\\langle t^2\\rangle\\)에 들어간다. \\(t^2\\) 자체가 중심 원소이므로 위수는 \\(9\\cdot2=18\\)이다."
    ],
    "en": [
      "Let \\(G=(\\mathbb F_3)^2\\rtimes C_4\\), where a generator \\(t\\) acts by \\(\\operatorname{diag}(-1,1)\\). What is the order of the Fitting subgroup \\(F(G)\\)? Enter an integer.",
      "The normal 3-subgroup \\((\\mathbb F_3)^2\\) lies in \\(F(G)\\). The Sylow 2-subgroup of \\(F(G)\\) centralizes it, so its projection to \\(C_4\\) lies in the action kernel \\(\\langle t^2\\rangle\\). The element \\(t^2\\) is itself central, so the order is \\(9\\cdot2=18\\)."
    ]
  },
  "fg01.isaacs.ch03.q01": {
    "source": [
      "정규 부분군 \\(N\\trianglelefteq G\\)의 보수 부분군 \\(H\\)의 조건은?",
      "곱이 전체 군이고 교집합이 자명해야 한다.",
      "\\(NH=N\\)",
      "\\(NH=G,\\ N\\cap H=1\\)",
      "\\(N\\cap H=N\\)",
      "\\(H\\le N\\)"
    ],
    "en": [
      "What conditions define a complement \\(H\\) to a normal subgroup \\(N\\trianglelefteq G\\)?",
      "The product must be the whole group and the intersection trivial.",
      "\\(NH=N\\)",
      "\\(NH=G,\\ N\\cap H=1\\)",
      "\\(N\\cap H=N\\)",
      "\\(H\\le N\\)"
    ]
  },
  "fg01.isaacs.ch03.q02": {
    "source": [
      "\\(C_7\\rtimes C_3\\)에서 생성원의 작용이 \\(x\\mapsto x^2\\)이다. 군의 구조는?",
      "2는 7을 법으로 위수 3이며 작용이 비자명하므로 비가환이다.",
      "순환군",
      "가환 비순환군",
      "비가환군",
      "존재하지 않는 군"
    ],
    "en": [
      "In \\(C_7\\rtimes C_3\\), a generator acts by \\(x\\mapsto x^2\\). What is the structure?",
      "The residue 2 has order 3 modulo 7, so the action is nontrivial and the group is nonabelian.",
      "Cyclic",
      "Abelian noncyclic",
      "Nonabelian",
      "Does not exist"
    ]
  },
  "fg01.isaacs.ch03.q03": {
    "source": [
      "\\(G=C_{11}\\rtimes C_2\\)에서 \\(C_2\\)가 역원을 취하는 작용을 한다. 교환자 부분군 \\([G,G]\\)의 위수는? 답은 정수로 입력하라.",
      "몫 \\(G/C_{11}\\)이 가환이므로 교환자는 \\(C_{11}\\)에 들어간다. 반사 생성원 \\(t\\)와 회전 생성원 \\(x\\)에 대해 \\(txt^{-1}x^{-1}=x^{-2}\\)이며 이는 \\(C_{11}\\)을 생성한다."
    ],
    "en": [
      "Let \\(G=C_{11}\\rtimes C_2\\) with the inversion action. What is the order of its commutator subgroup \\([G,G]\\)? Enter an integer.",
      "The quotient \\(G/C_{11}\\) is abelian, so commutators lie in \\(C_{11}\\). If \\(t\\) is the reflection generator and \\(x\\) the rotation generator, then \\(txt^{-1}x^{-1}=x^{-2}\\), which generates \\(C_{11}\\)."
    ]
  },
  "fg01.isaacs.ch03.q04": {
    "source": [
      "\\(C_4\\times C_2\\)에서 첫 번째 인자의 보수 부분군은 몇 개인가? 답은 정수로 입력하라.",
      "보수는 \\(C_2\\to C_4\\)인 준동형의 그래프이며 생성원의 상은 두 가지이다."
    ],
    "en": [
      "How many complements to the first factor are there in \\(C_4\\times C_2\\)? Enter an integer.",
      "Complements are graphs of homomorphisms \\(C_2\\to C_4\\), with two possible generator images."
    ]
  },
  "fg01.isaacs.ch03.q05": {
    "source": [
      "유한군의 정규 Hall 부분군은 항상 보수 부분군을 갖는다.",
      "Schur–Zassenhaus 정리의 존재 부분이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A normal Hall subgroup of a finite group always has a complement.",
      "This is the existence part of the Schur–Zassenhaus theorem.",
      "True",
      "False"
    ]
  },
  "fg01.isaacs.ch03.q06": {
    "source": [
      "\\(G\\)가 위수 420인 군이고 \\(N\\trianglelefteq G\\)의 위수가 35라고 하자. \\(N\\)의 보수 부분군에 관해 무엇이 반드시 성립하는가?",
      "\\(35\\)와 지수 \\(12\\)는 서로소이므로 Schur–Zassenhaus로 보수가 존재한다. \\(N\\)은 Sylow 5, 7-부분군이 각각 유일하므로 순환군이며 가해이다. 따라서 모든 보수는 공액이고 \\(G=NH\\)이므로 고정한 보수 \\(H\\)를 다른 보수로 켤레 보내는 원소를 \\(N\\) 안에서 고를 수 있다.",
      "보수는 존재하지 않는다.",
      "모든 보수의 위수는 35이다.",
      "모든 보수가 정규이다.",
      "보수가 존재하고 모두 N의 원소에 의해 서로 켤레이다."
    ],
    "en": [
      "Let \\(G\\) have order 420 and let \\(N\\trianglelefteq G\\) have order 35. Which assertion about the complements to \\(N\\) must hold?",
      "The orders 35 and 12 are coprime, so Schur–Zassenhaus gives a complement. The Sylow 5- and 7-subgroups of \\(N\\) are unique, so \\(N\\) is cyclic and solvable. Any two complements are thus conjugate; since \\(G=NH\\) for a fixed complement \\(H\\), the conjugating element taking \\(H\\) to another complement can be chosen in \\(N\\).",
      "No complement exists.",
      "Every complement has order 35.",
      "Every complement is normal.",
      "Complements exist, and any two are conjugate by an element of N."
    ]
  },
  "fg01.isaacs.ch03.q07": {
    "source": [
      "사원수군 \\(Q_8=\\{\\pm1,\\pm i,\\pm j,\\pm k\\}\\)에 대해 \\(G=Q_8\\times C_2\\), \\(N=\\langle i\\rangle\\times\\{1\\}\\)이라 하자. \\(N\\)의 보수는 몇 개인가?",
      "보수는 \\(G/N\\cong C_2^2\\)와 동형이어야 한다. 그러나 위수가 2 이하인 원소들은 \\(\\{\\pm1\\}\\times C_2\\)에 모두 속하며, 위수 4인 그런 부분군은 이것뿐이다. 이 부분군은 \\(N\\)과 비자명하게 교차한다.",
      "0",
      "1",
      "2",
      "4"
    ],
    "en": [
      "For the quaternion group \\(Q_8=\\{\\pm1,\\pm i,\\pm j,\\pm k\\}\\), put \\(G=Q_8\\times C_2\\) and \\(N=\\langle i\\rangle\\times\\{1\\}\\). How many complements to \\(N\\) exist?",
      "A complement would be isomorphic to \\(G/N\\cong C_2^2\\). All elements of order at most 2 lie in \\(\\{\\pm1\\}\\times C_2\\), so this is the only candidate of order 4. It meets \\(N\\) nontrivially.",
      "0",
      "1",
      "2",
      "4"
    ]
  },
  "fg01.isaacs.ch03.q08": {
    "source": [
      "\\(V=C_5^2\\)에 \\(C_4\\)의 생성원이 대각행렬 \\(\\operatorname{diag}(2,1)\\)로 작용한다. 반직접곱에서 중심은?",
      "작용이 충실하므로 중심 원소의 보수 성분은 자명하다. 고정공간은 두 번째 좌표축이다.",
      "\\(V\\)",
      "\\(\\{0\\}\\times C_5\\)",
      "\\(C_4\\)",
      "자명군"
    ],
    "en": [
      "A generator of \\(C_4\\) acts on \\(V=C_5^2\\) by \\(\\operatorname{diag}(2,1)\\). What is the center of the semidirect product?",
      "Faithfulness forces the complement component of a central element to be trivial. The fixed space is the second coordinate axis.",
      "\\(V\\)",
      "\\(\\{0\\}\\times C_5\\)",
      "\\(C_4\\)",
      "Trivial group"
    ]
  },
  "fg01.isaacs.ch03.q09": {
    "source": [
      "\\(C_7^2\\rtimes C_3\\)에서 생성원이 \\(\\operatorname{diag}(2,4)\\)로 작용한다. 정규 Hall 7-부분군의 보수는 몇 개인가? 답은 정수로 입력하라.",
      "모든 보수는 Schur–Zassenhaus로 공액이다. 고정공간이 0이므로 7-부분군에 의한 공액 궤도 크기는 49이다."
    ],
    "en": [
      "In \\(C_7^2\\rtimes C_3\\), a generator acts by \\(\\operatorname{diag}(2,4)\\). How many complements to the normal Hall 7-subgroup are there? Enter an integer.",
      "All complements are conjugate by Schur–Zassenhaus. The fixed space is zero, so the conjugation orbit under the 7-subgroup has size 49."
    ]
  }
});
