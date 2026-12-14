// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fi03.milne.ch07.q01": {
    "source": [
      "Galois 확대 \\(L/K\\)의 군을 \\(G=\\operatorname{Gal}(L/K)\\)라 하자. 유한 Galois 부분확대 \\(E/K\\)에 대응하는 항등원의 기본 열린 근방은?",
      "제한 사상의 핵은 \\(E\\)를 점별로 고정하는 군이다.",
      "\\(G\\setminus\\operatorname{Gal}(L/E)\\)",
      "\\(\\operatorname{Gal}(L/E)\\)",
      "\\(\\varnothing\\)",
      "\\(\\operatorname{Gal}(E/K)\\)"
    ],
    "en": [
      "Let \\(G=\\operatorname{Gal}(L/K)\\) for a Galois extension \\(L/K\\). Which basic open neighborhood of the identity corresponds to a finite Galois subextension \\(E/K\\)?",
      "The kernel of restriction is the group fixing \\(E\\) pointwise.",
      "\\(G\\setminus\\operatorname{Gal}(L/E)\\)",
      "\\(\\operatorname{Gal}(L/E)\\)",
      "\\(\\varnothing\\)",
      "\\(\\operatorname{Gal}(E/K)\\)"
    ]
  },
  "fi03.milne.ch07.q02": {
    "source": [
      "\\(L/K\\)가 무한 Galois 확대이고 중간체 \\(E\\)의 차수가 \\([E:K]=15\\)이다. \\(G=\\operatorname{Gal}(L/K)\\)라 할 때 \\([G:\\operatorname{Gal}(L/E)]\\)를 구하라. 답은 정수로 입력하라.",
      "유한 중간체에 대한 지수는 확대 차수와 같다."
    ],
    "en": [
      "Let \\(L/K\\) be an infinite Galois extension and let \\(E\\) be an intermediate field with \\([E:K]=15\\). For \\(G=\\operatorname{Gal}(L/K)\\), find \\([G:\\operatorname{Gal}(L/E)]\\). Enter an integer.",
      "The index for a finite intermediate field equals its extension degree."
    ]
  },
  "fi03.milne.ch07.q03": {
    "source": [
      "가법 위상군 \\(G=\\mathbb Z_2\\)에서 \\(H=8\\mathbb Z_2\\)의 몫군은?",
      "8을 법으로 하는 축소 사상의 핵이 H이다.",
      "\\(C_2\\)",
      "\\(C_4\\)",
      "\\(C_8\\)",
      "\\(C_{16}\\)"
    ],
    "en": [
      "For the additive topological group \\(G=\\mathbb Z_2\\) of 2-adic integers, what is the quotient by \\(H=8\\mathbb Z_2\\)?",
      "Reduction modulo 8 has kernel H.",
      "\\(C_2\\)",
      "\\(C_4\\)",
      "\\(C_8\\)",
      "\\(C_{16}\\)"
    ]
  },
  "fi03.milne.ch07.q04": {
    "source": [
      "Krull 위상을 갖는 Galois 군의 모든 열린 부분군은 닫혀 있다.",
      "여집합은 나머지 열린 잉여류들의 합집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every open subgroup of a Galois group with the Krull topology is closed.",
      "The complement is a union of other open cosets.",
      "True",
      "False"
    ]
  },
  "fi03.milne.ch07.q05": {
    "source": [
      "\\(G=\\prod_{n\\ge1}C_2\\)에 곱 위상을 준다. 유한 지지 원소들의 부분군 \\(H\\)의 폐포는?",
      "기본 열린 집합은 유한 좌표만 제한하므로 유한 지지 원소를 포함한다.",
      "\\(\\{1\\}\\)",
      "\\(C_2\\times\\{1\\}\\times\\cdots\\)",
      "\\(H\\)",
      "\\(G\\)"
    ],
    "en": [
      "Give \\(G=\\prod_{n\\ge1}C_2\\) the product topology. What is the closure of the subgroup \\(H\\) of finitely supported elements?",
      "A basic open set restricts only finitely many coordinates, so it contains a finitely supported element.",
      "\\(\\{1\\}\\)",
      "\\(C_2\\times\\{1\\}\\times\\cdots\\)",
      "\\(H\\)",
      "\\(G\\)"
    ]
  },
  "fi03.milne.ch07.q06": {
    "source": [
      "\\(L=\\bigcup_{n\\ge1}\\mathbb F_{3^{n!}}\\)이고 \\(G=\\operatorname{Gal}(L/\\mathbb F_3)\\)이다. Frobenius를 \\(F\\)라 할 때 \\(\\langle F^{12},F^{18}\\rangle\\)의 폐포의 고정체 차수를 구하라. 답은 정수로 입력하라.",
      "최대공약수는 6이므로 생성군은 \\(\\langle F^6\\rangle\\)이다. 고정 원소는 \\(x^{3^6}=x\\)의 근이며 폐포를 취해도 고정체는 같다."
    ],
    "en": [
      "Let \\(L=\\bigcup_{n\\ge1}\\mathbb F_{3^{n!}}\\) and \\(G=\\operatorname{Gal}(L/\\mathbb F_3)\\). For Frobenius \\(F\\), find the degree over \\(\\mathbb F_3\\) of the fixed field of the closure of \\(\\langle F^{12},F^{18}\\rangle\\). Enter an integer.",
      "The gcd is 6, so the generated subgroup is \\(\\langle F^6\\rangle\\). Its fixed elements satisfy \\(x^{3^6}=x\\), and taking the closure does not change the fixed field."
    ]
  },
  "fi03.milne.ch07.q07": {
    "source": [
      "무한 Galois 확대 \\(L/K\\)의 Krull 군을 가법군 \\(\\widehat{\\mathbb Z}^{\\,2}\\)와 동일시하자. 닫힌 부분군 \\(H=\\{(t,0):t\\in\\widehat{\\mathbb Z}\\}\\), \\(J=\\{(t,3t):t\\in\\widehat{\\mathbb Z}\\}\\)에 대해 \\(E=L^H\\), \\(D=L^J\\)라 하자. 순서쌍 \\(([E\\cap D:K],ED)\\)는?",
      "합 \\(H+J=\\widehat{\\mathbb Z}\\times3\\widehat{\\mathbb Z}\\)는 닫혀 있고 지수가 3이므로 교집합체의 차수는 3이다. \\(3t=0\\)이면 \\(t=0\\)이어서 \\(H\\cap J=\\{0\\}\\)이고 합성체는 \\(L\\)이다.",
      "\\((1,L)\\)",
      "\\((3,E)\\)",
      "\\((3,L)\\)",
      "\\((9,L)\\)"
    ],
    "en": [
      "Identify the Krull group of an infinite Galois extension \\(L/K\\) with the additive group \\(\\widehat{\\mathbb Z}^{\\,2}\\). For the closed subgroups \\(H=\\{(t,0):t\\in\\widehat{\\mathbb Z}\\}\\) and \\(J=\\{(t,3t):t\\in\\widehat{\\mathbb Z}\\}\\), let \\(E=L^H\\) and \\(D=L^J\\). What is the ordered pair \\(([E\\cap D:K],ED)\\)?",
      "The sum \\(H+J=\\widehat{\\mathbb Z}\\times3\\widehat{\\mathbb Z}\\) is closed of index 3, so the intersection field has degree 3. Since \\(3t=0\\) implies \\(t=0\\), the intersection \\(H\\cap J=\\{0\\}\\) fixes the compositum \\(L\\).",
      "\\((1,L)\\)",
      "\\((3,E)\\)",
      "\\((3,L)\\)",
      "\\((9,L)\\)"
    ]
  },
  "fi03.milne.ch07.q08": {
    "source": [
      "무한 Galois 확대의 군이 \\(G=\\mathbb Z_2\\times\\mathbb Z_3\\)와 위상적으로 동형이다. \\(H=4\\mathbb Z_2\\times9\\mathbb Z_3\\), \\(J=8\\mathbb Z_2\\times3\\mathbb Z_3\\)일 때 두 고정체의 합성체의 기저체 위 차수는? 답은 정수로 입력하라.",
      "합성체에 대응하는 교집합은 \\(8\\mathbb Z_2\\times9\\mathbb Z_3\\)이고 지수는 \\(8\\cdot9=72\\)이다."
    ],
    "en": [
      "An infinite Galois extension has group topologically isomorphic to \\(G=\\mathbb Z_2\\times\\mathbb Z_3\\). For \\(H=4\\mathbb Z_2\\times9\\mathbb Z_3\\) and \\(J=8\\mathbb Z_2\\times3\\mathbb Z_3\\), find the degree of the compositum of their fixed fields over the base field. Enter an integer.",
      "The compositum corresponds to the intersection \\(8\\mathbb Z_2\\times9\\mathbb Z_3\\), of index \\(8\\cdot9=72\\)."
    ]
  },
  "fi03.milne.ch07.q09": {
    "source": [
      "무한 Galois 확대 \\(L/K\\)의 Krull 군을 \\(S_4\\times\\widehat{\\mathbb Z}\\)와 동일시하자. \\(H=\\langle(12)(34)\\rangle\\times3\\widehat{\\mathbb Z}\\)라 할 때, 고정체 \\(L^H\\)의 \\(K\\)-자동사상은 몇 개 존재하는가?",
      "위수 2인 부분군의 정규화군은 생성원의 중심화군이며, 두 쌍을 바꾸거나 각 쌍 안에서 교환할 수 있어 그 위수는 \\(2^2\\cdot2=8\\)이다. 고정체의 자동사상군은 \\(N_G(H)/H\\)이므로 위수는 \\((8/2)\\cdot3=12\\)이다.",
      "\\(6\\)",
      "\\(12\\)",
      "\\(24\\)",
      "\\(36\\)"
    ],
    "en": [
      "Identify the Krull group of an infinite Galois extension \\(L/K\\) with \\(S_4\\times\\widehat{\\mathbb Z}\\). For \\(H=\\langle(12)(34)\\rangle\\times3\\widehat{\\mathbb Z}\\), how many \\(K\\)-automorphisms does the fixed field \\(L^H\\) have?",
      "The normalizer of an order-two subgroup centralizes its generator. Its order is \\(2^2\\cdot2=8\\), because one can swap within each pair and exchange the two pairs. The fixed-field automorphism group is \\(N_G(H)/H\\), of order \\((8/2)\\cdot3=12\\).",
      "\\(6\\)",
      "\\(12\\)",
      "\\(24\\)",
      "\\(36\\)"
    ]
  },
  "fi03.milne.ch08.q01": {
    "source": [
      "\\(\\mathbb Q\\) 위 유한 에탈 대수인 것은?",
      "유한 분리 체 확대들의 곱은 에탈이다. 다른 보기에는 영이 아닌 멱영원이 있다.",
      "\\(\\mathbb Q\\times\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q[x]/(x^2)\\)",
      "\\(\\mathbb Q[x]/((x-1)^3)\\)",
      "\\(\\mathbb Q[x,y]/(x^2,y^2)\\)"
    ],
    "en": [
      "Which is a finite étale algebra over \\(\\mathbb Q\\)?",
      "A product of finite separable field extensions is étale. Each other option has a nonzero nilpotent.",
      "\\(\\mathbb Q\\times\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q[x]/(x^2)\\)",
      "\\(\\mathbb Q[x]/((x-1)^3)\\)",
      "\\(\\mathbb Q[x,y]/(x^2,y^2)\\)"
    ]
  },
  "fi03.milne.ch08.q02": {
    "source": [
      "\\(A=\\mathbb F_5\\times\\mathbb F_{25}\\times\\mathbb F_{125}\\)의 \\(\\mathbb F_5\\)-벡터공간 차원은? 답은 정수로 입력하라.",
      "각 인자의 차원을 더하면 \\(1+2+3=6\\)이다."
    ],
    "en": [
      "What is the dimension of \\(A=\\mathbb F_5\\times\\mathbb F_{25}\\times\\mathbb F_{125}\\) as an \\(\\mathbb F_5\\)-vector space? Enter an integer.",
      "Adding the dimensions of the factors gives \\(1+2+3=6\\)."
    ]
  },
  "fi03.milne.ch08.q03": {
    "source": [
      "유한 에탈 \\(K\\)-대수 \\(A\\)에 대응하는 유한 Galois 집합 \\(X=\\operatorname{Hom}_K(A,K_s)\\)이 공집합이 아니고 추이적이다. A의 구조는?",
      "궤도 하나마다 분리 체 인자 하나가 대응한다.",
      "\\(K\\times K\\)",
      "A finite separable field extension of K",
      "\\(K[x]/(x^2)\\)",
      "\\(0\\)"
    ],
    "en": [
      "The finite Galois set \\(X=\\operatorname{Hom}_K(A,K_s)\\) of a finite étale \\(K\\)-algebra \\(A\\) is nonempty and transitive. What is the structure of A?",
      "Each orbit corresponds to one separable field factor.",
      "\\(K\\times K\\)",
      "A finite separable field extension of K",
      "\\(K[x]/(x^2)\\)",
      "\\(0\\)"
    ]
  },
  "fi03.milne.ch08.q04": {
    "source": [
      "유한 에탈 \\(K\\)-대수의 곱은 대응하는 Galois 집합의 서로소 합집합에 대응한다.",
      "체로 가는 단위원 보존 준동형은 정확히 한 곱 인자를 선택한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The product of finite étale \\(K\\)-algebras corresponds to the disjoint union of their Galois sets.",
      "A unital homomorphism to a field selects exactly one product factor.",
      "True",
      "False"
    ]
  },
  "fi03.milne.ch08.q05": {
    "source": [
      "\\(\\mathbb F_7\\) 위 에탈 대수에 대응하는 집합에서 Frobenius의 순환 길이가 2와 4이다. 대수는?",
      "길이 d의 궤도는 차수 d의 유한체에 대응한다.",
      "\\(\\mathbb F_{7^6}\\)",
      "\\(\\mathbb F_{7^3}\\times\\mathbb F_{7^3}\\)",
      "\\(\\mathbb F_7\\times\\mathbb F_{7^5}\\)",
      "\\(\\mathbb F_{7^2}\\times\\mathbb F_{7^4}\\)"
    ],
    "en": [
      "Frobenius acts on the set corresponding to an étale algebra over \\(\\mathbb F_7\\) with cycle lengths 2 and 4. What is the algebra?",
      "An orbit of length d corresponds to the finite field of degree d.",
      "\\(\\mathbb F_{7^6}\\)",
      "\\(\\mathbb F_{7^3}\\times\\mathbb F_{7^3}\\)",
      "\\(\\mathbb F_7\\times\\mathbb F_{7^5}\\)",
      "\\(\\mathbb F_{7^2}\\times\\mathbb F_{7^4}\\)"
    ]
  },
  "fi03.milne.ch08.q06": {
    "source": [
      "\\(\\mathbb F_{2^6}\\otimes_{\\mathbb F_2}\\mathbb F_{2^9}\\)의 체 인자 개수를 구하라. 답은 정수로 입력하라.",
      "대각 Frobenius 작용의 궤도 길이는 \\(\\operatorname{lcm}(6,9)=18\\)이다. 따라서 궤도는 \\(54/18=3\\)개이다."
    ],
    "en": [
      "Find the number of field factors of \\(\\mathbb F_{2^6}\\otimes_{\\mathbb F_2}\\mathbb F_{2^9}\\). Enter an integer.",
      "The diagonal Frobenius action has orbit length \\(\\operatorname{lcm}(6,9)=18\\). Hence there are \\(54/18=3\\) orbits."
    ]
  },
  "fi03.milne.ch08.q07": {
    "source": [
      "\\(L/K\\)가 군 \\(S_3\\)인 유한 Galois 확대이고 \\(E=L^{\\langle(12)\\rangle}\\)이다. \\(E\\otimes_K E\\)의 K-대수 구조는?",
      "세 점의 순서쌍에 대한 대각 작용은 같은 점의 쌍과 서로 다른 점의 쌍으로 나뉜다. 안정자는 각각 위수 2와 1이므로 E와 L이 대응한다.",
      "\\(E^3\\)",
      "\\(L\\)",
      "\\(E\\times L\\)",
      "\\(K^9\\)"
    ],
    "en": [
      "Let \\(L/K\\) be finite Galois with group \\(S_3\\), and let \\(E=L^{\\langle(12)\\rangle}\\). What is the K-algebra structure of \\(E\\otimes_K E\\)?",
      "The diagonal action on ordered pairs of three points has two orbits: equal pairs and distinct pairs. Their stabilizers have orders 2 and 1, giving E and L.",
      "\\(E^3\\)",
      "\\(L\\)",
      "\\(E\\times L\\)",
      "\\(K^9\\)"
    ]
  },
  "fi03.milne.ch08.q08": {
    "source": [
      "\\(A=\\mathbb F_{11^2}\\times\\mathbb F_{11^2}\\times\\mathbb F_{11^3}\\)의 \\(\\mathbb F_{11}\\)-대수 자동사상 개수를 구하라. 답은 정수로 입력하라.",
      "두 이차 인자를 교환할 수 있고 각 인자에서 독립적으로 Frobenius 거듭제곱을 선택한다. 따라서 \\(2!\\cdot2^2\\cdot3=24\\)이다."
    ],
    "en": [
      "Find the number of \\(\\mathbb F_{11}\\)-algebra automorphisms of \\(A=\\mathbb F_{11^2}\\times\\mathbb F_{11^2}\\times\\mathbb F_{11^3}\\). Enter an integer.",
      "The two quadratic factors can be exchanged, and a power of Frobenius can be chosen independently on each factor. Thus \\(2!\\cdot2^2\\cdot3=24\\)."
    ]
  },
  "fi03.milne.ch08.q09": {
    "source": [
      "\\(K=\\mathbb F_3(t)\\), \\(A=K[x]/((x^3-t)(x^2+1))\\)라 하자. \\(K\\)-대수의 곱 분해에서 \\(A\\)의 최대 유한 에탈 직접 인자는 어느 것인가?",
      "\\(x^3-t\\)는 순수 비분리 기약인자이고 \\(x^2+1\\)은 분리 기약인자이다. 중국인의 나머지 정리로 두 체의 곱으로 분해되며, 그중 두 번째 체만 에탈이다.",
      "\\(A\\)",
      "\\(K[x]/(x^2+1)\\)",
      "\\(K[x]/(x^3-t)\\)",
      "\\(0\\)"
    ],
    "en": [
      "Let \\(K=\\mathbb F_3(t)\\) and \\(A=K[x]/((x^3-t)(x^2+1))\\). Which is the largest finite étale direct factor in the product decomposition of \\(A\\) as a \\(K\\)-algebra?",
      "The factor \\(x^3-t\\) is purely inseparable and irreducible, whereas \\(x^2+1\\) is separable and irreducible. The Chinese remainder theorem splits the algebra into two fields, of which only the second is étale.",
      "\\(A\\)",
      "\\(K[x]/(x^2+1)\\)",
      "\\(K[x]/(x^3-t)\\)",
      "\\(0\\)"
    ]
  }
});
