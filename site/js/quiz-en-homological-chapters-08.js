// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha08.hilton.ch05.q01": {
    "source": [
      "\\(\\mathbb Z/12\\otimes_{\\mathbb Z}\\mathbb Z/18\\)의 동형 유형은?",
      "텐서곱은 \\(\\mathbb Z/\\gcd(12,18)=\\mathbb Z/6\\)이다.",
      "\\(0\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/36\\)",
      "\\(\\mathbb Z/216\\)"
    ],
    "en": [
      "What is the isomorphism type of \\(\\mathbb Z/12\\otimes_{\\mathbb Z}\\mathbb Z/18\\)?",
      "The tensor product is \\(\\mathbb Z/\\gcd(12,18)=\\mathbb Z/6\\).",
      "\\(0\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/36\\)",
      "\\(\\mathbb Z/216\\)"
    ]
  },
  "ha08.hilton.ch05.q02": {
    "source": [
      "정수 위 자유 사슬복합체의 호몰로지 Künneth 공식에서 \\(H_7(C\\otimes D)\\)의 Tor 항에 나타나는 차수 쌍은?",
      "Tor 항은 \\(i+j=7-1=6\\)을 만족한다.",
      "\\((3,4)\\)",
      "\\((4,4)\\)",
      "\\((2,4)\\)",
      "\\((1,4)\\)"
    ],
    "en": [
      "For free chain complexes over the integers, which degree pair contributes to the Tor term of \\(H_7(C\\otimes D)\\) in the homological Künneth formula?",
      "The Tor term uses \\(i+j=7-1=6\\).",
      "\\((3,4)\\)",
      "\\((4,4)\\)",
      "\\((2,4)\\)",
      "\\((1,4)\\)"
    ]
  },
  "ha08.hilton.ch05.q03": {
    "source": [
      "체 위 복합체 \\(C,D\\)의 유일한 비영 호몰로지가 각각 차수 2에서 차원 3, 차수 4에서 차원 5이다. 텐서 복합체의 6차 호몰로지 차원은? 답은 정수로 입력하라.",
      "체 위 Tor는 사라지고 차원은 \\(3\\cdot5=15\\)이다."
    ],
    "en": [
      "Over a field, the only nonzero homology of \\(C,D\\) has dimension 3 in degree 2 and dimension 5 in degree 4, respectively. Find the dimension of degree-6 homology of their tensor complex. Enter an integer.",
      "Tor vanishes over a field, and the dimension is \\(3\\cdot5=15\\)."
    ]
  },
  "ha08.hilton.ch05.q04": {
    "source": [
      "정수 위 자유 사슬복합체 \\(C,D\\)에서 모든 \\(H_i(C)\\)가 자유 아벨군이다. Künneth 사상에 대해 항상 옳은 것은?",
      "Tor 항이 모두 사라지므로 표준 텐서항에서 호몰로지로 가는 사상이 자연 동형이다.",
      "자연 동형이다.",
      "항상 영사상이다.",
      "항상 비자명한 여핵을 갖는다.",
      "D의 호몰로지도 자유일 때만 동형이다."
    ],
    "en": [
      "For free chain complexes \\(C,D\\) over the integers, all \\(H_i(C)\\) are free abelian. What always holds for the Künneth map?",
      "All Tor terms vanish, so the canonical map from the tensor term to homology is a natural isomorphism.",
      "It is a natural isomorphism.",
      "It is always zero.",
      "It always has nontrivial cokernel.",
      "It is an isomorphism only if the homology of D is also free."
    ]
  },
  "ha08.hilton.ch05.q05": {
    "source": [
      "\\(A=\\mathbb Z/8\\oplus\\mathbb Z/9\\)이다. \\(\\operatorname{Tor}_1^{\\mathbb Z}(A,\\mathbb Z/12)\\)의 원소 수는? 답은 정수로 입력하라.",
      "Tor의 가법성과 최대공약수 공식으로 \\(4\\cdot3=12\\)이다."
    ],
    "en": [
      "Let \\(A=\\mathbb Z/8\\oplus\\mathbb Z/9\\). Find the order of \\(\\operatorname{Tor}_1^{\\mathbb Z}(A,\\mathbb Z/12)\\). Enter an integer.",
      "Additivity of Tor and the gcd formula give \\(4\\cdot3=12\\)."
    ]
  },
  "ha08.hilton.ch05.q06": {
    "source": [
      "정수 위 자유 복합체 C의 호몰로지는 차수 1에서만 \\(\\mathbb Z/4\\), D의 호몰로지는 차수 2에서만 \\(\\mathbb Z/6\\)이다. 텐서 복합체의 비영 호몰로지는?",
      "텐서항은 차수 3, Tor 항은 차수 4에 나타나며 각각 \\(\\mathbb Z/2\\)이다.",
      "차수 3만",
      "차수 4만",
      "차수 2와 3",
      "차수 3과 4"
    ],
    "en": [
      "Free integral complexes C and D have homology only in degree 1 and degree 2, respectively, equal to \\(\\mathbb Z/4\\) and \\(\\mathbb Z/6\\). What is the nonzero homology of their tensor complex?",
      "The tensor term occurs in degree 3 and Tor in degree 4; both are \\(\\mathbb Z/2\\).",
      "Degree 3 only",
      "Degree 4 only",
      "Degrees 2 and 3",
      "Degrees 3 and 4"
    ]
  },
  "ha08.hilton.ch05.q07": {
    "source": [
      "자유 정수 복합체 \\(C=(\\mathbb Z\\xrightarrow{4}\\mathbb Z)\\)의 차수는 1,0이다. 사슬사상 \\(f:C\\to C\\)는 차수 0에서 0, 차수 1에서도 0이다. 사슬사상 \\(g\\)는 두 차수에서 모두 4배이다. 두 사상이 임의의 자유 복합체 D와 텐서한 뒤 유도하는 호몰로지 사상은?",
      "차수 0에서 차수 1로 가는 항등사상을 호모토피로 두면 \\(g-f=dh+hd\\)이다. 텐서 후에도 사슬 호모토피가 유지되어 두 사상은 같다.",
      "항상 다르다.",
      "항상 같고 둘 다 영이다.",
      "Tor 항에서만 다르다.",
      "D가 비틀림 호몰로지를 가지면 반드시 다르다."
    ],
    "en": [
      "Let \\(C=(\\mathbb Z\\xrightarrow{4}\\mathbb Z)\\) be in degrees 1,0. The chain map \\(f:C\\to C\\) is zero in both degrees, and \\(g\\) is multiplication by 4 in both degrees. What happens to their induced homology maps after tensoring with any free complex D?",
      "The identity from degree 0 to degree 1 gives a homotopy \\(g-f=dh+hd\\). Tensoring preserves this chain homotopy, so the induced maps agree.",
      "They always differ.",
      "They always agree and are both zero.",
      "They differ only on Tor.",
      "They necessarily differ if D has torsion homology."
    ]
  },
  "ha08.hilton.ch05.q08": {
    "source": [
      "자유 정수 사슬 복합체 \\(C\\)의 호몰로지가 0차에서 \\(\\mathbb Z/6\\), 1차에서 \\(\\mathbb Z^2\\)이고 나머지는 0이다. 자유 정수 사슬 복합체 \\(D\\)의 호몰로지는 0차의 \\(\\mathbb Z/15\\)뿐이다. \\(H_1(C\\otimes D)\\)에서 덧셈 위수가 정확히 15인 원소는 몇 개인가?",
      "Künneth 짧은 정확열은 비자연적으로 분할되므로 군은 \\((\\mathbb Z/15)^2\\oplus\\mathbb Z/3\\)이다. 위수가 15인 원소는 3-성분과 5-성분이 둘 다 비영인 것들이므로 \\((27-1)(25-1)=624\\)개이다."
    ],
    "en": [
      "A free integral chain complex \\(C\\) has homology \\(\\mathbb Z/6\\) in degree 0 and \\(\\mathbb Z^2\\) in degree 1, and zero otherwise. A free integral chain complex \\(D\\) has homology \\(\\mathbb Z/15\\) only in degree 0. How many elements of \\(H_1(C\\otimes D)\\) have exact additive order 15? Enter an integer.",
      "The Künneth short exact sequence splits nonnaturally, giving \\((\\mathbb Z/15)^2\\oplus\\mathbb Z/3\\). An element has order 15 precisely when its 3-primary and 5-primary components are both nonzero. The count is \\((27-1)(25-1)=624\\)."
    ]
  },
  "ha08.hilton.ch05.q09": {
    "source": [
      "자유성 가정을 제거해도 정수 위 임의의 복합체에 대해 표준 호몰로지 Künneth 짧은 정확열이 성립한다.",
      "반례로 두 복합체를 차수 0에 집중된 \\(\\mathbb Z/2\\)로 두면 텐서 복합체의 1차 호몰로지는 0이지만 예상 Tor 항은 \\(\\mathbb Z/2\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The standard homological Künneth short exact sequence over the integers holds for arbitrary complexes even without freeness assumptions.",
      "Take both complexes to be \\(\\mathbb Z/2\\) concentrated in degree 0. Their tensor complex has zero degree-1 homology, but the predicted Tor term is \\(\\mathbb Z/2\\).",
      "True",
      "False"
    ]
  },
  "ha08.hilton.ch06.q01": {
    "source": [
      "군 G가 가군 M에 작용할 때 \\(H^0(G,M)\\)은?",
      "0차 코호몰로지는 불변원 함자 자체이다.",
      "\\(M/G\\)",
      "\\(0\\)",
      "\\(M^G\\)",
      "\\(\\operatorname{Hom}(G,M)\\)"
    ],
    "en": [
      "For a G-module M, what is \\(H^0(G,M)\\)?",
      "Degree-zero cohomology is the invariants functor itself.",
      "\\(M/G\\)",
      "\\(0\\)",
      "\\(M^G\\)",
      "\\(\\operatorname{Hom}(G,M)\\)"
    ]
  },
  "ha08.hilton.ch06.q02": {
    "source": [
      "순환군 \\(C_5\\)가 \\(\\mathbb Z/10\\)에 자명하게 작용한다. \\(H^1(C_5,\\mathbb Z/10)\\)의 원소 수는? 답은 정수로 입력하라.",
      "자명 작용에서는 1차 코호몰로지가 준동형군이다. 생성원의 상은 5배가 0인 원소로 정확히 5개이다."
    ],
    "en": [
      "Let \\(C_5\\) act trivially on \\(\\mathbb Z/10\\). Find the order of \\(H^1(C_5,\\mathbb Z/10)\\). Enter an integer.",
      "For a trivial action, first cohomology is the group of homomorphisms. The generator can map to any of the five elements killed by 5."
    ]
  },
  "ha08.hilton.ch06.q03": {
    "source": [
      "\\(C_2\\)가 \\(\\mathbb Z\\)에 부호 작용을 한다. \\(H^2(C_2,\\mathbb Z)\\)은?",
      "짝수 양의 차수에서는 불변원군을 노름의 상으로 나눈다. 부호 작용의 불변원은 0이다.",
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\)"
    ],
    "en": [
      "Let \\(C_2\\) act on \\(\\mathbb Z\\) by the sign action. What is \\(H^2(C_2,\\mathbb Z)\\)?",
      "In positive even degrees, cohomology is the invariants modulo the norm image. The sign action has zero invariants.",
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\)"
    ]
  },
  "ha08.hilton.ch06.q04": {
    "source": [
      "군 준동형 \\(f:H\\to G\\)와 G-가군 M에 대해 제한 사상의 방향은?",
      "코사슬에 f를 각 변수에 합성하므로 군 변수에 대해 반변적이다. 계수는 f를 통해 제한한다.",
      "\\(H^n(H,M)\\to H^n(G,M)\\)",
      "\\(H^n(G,M)\\to H^n(H,f^*M)\\)",
      "\\(H^n(G,M)\\to H^{n+1}(H,M)\\)",
      "\\(H^n(H,M)\\to H^{n-1}(G,M)\\)"
    ],
    "en": [
      "Given a group homomorphism \\(f:H\\to G\\) and a G-module M, what is the direction of the restriction map?",
      "Precomposition by f in each cochain variable gives contravariance in the group, with coefficients restricted along f.",
      "\\(H^n(H,M)\\to H^n(G,M)\\)",
      "\\(H^n(G,M)\\to H^n(H,f^*M)\\)",
      "\\(H^n(G,M)\\to H^{n+1}(H,M)\\)",
      "\\(H^n(H,M)\\to H^{n-1}(G,M)\\)"
    ]
  },
  "ha08.hilton.ch06.q05": {
    "source": [
      "유한군 G의 위수가 21이고 G가 유리수 벡터공간 V에 선형 작용한다. \\(\\dim_{\\mathbb Q}H^3(G,V)\\)는? 답은 정수로 입력하라.",
      "21로 나눈 평균 연산으로 불변원 함자가 정확하므로 양의 차수 코호몰로지는 0이다."
    ],
    "en": [
      "A finite group G of order 21 acts linearly on a rational vector space V. Find \\(\\dim_{\\mathbb Q}H^3(G,V)\\). Enter an integer.",
      "Averaging with division by 21 makes the invariants functor exact, so positive-degree cohomology vanishes."
    ]
  },
  "ha08.hilton.ch06.q06": {
    "source": [
      "\\(C_2\\)가 \\(M=\\mathbb Z^2\\)의 두 좌표를 교환한다. \\(H^1(C_2,M)\\)과 \\(H^2(C_2,M)\\)은 각각 무엇인가?",
      "노름의 핵은 반대각선이고 이는 \\(g-1\\)의 상이다. 불변원인 대각선 전체는 노름의 상이다. 따라서 둘 다 0이다.",
      "\\((\\mathbb Z/2,0)\\)",
      "\\((0,\\mathbb Z/2)\\)",
      "\\((\\mathbb Z/2,\\mathbb Z/2)\\)",
      "\\((0,0)\\)"
    ],
    "en": [
      "Let \\(C_2\\) act on \\(M=\\mathbb Z^2\\) by swapping coordinates. What are \\(H^1(C_2,M)\\) and \\(H^2(C_2,M)\\), respectively?",
      "The norm kernel is the antidiagonal, which is the image of \\(g-1\\). The entire invariant diagonal is the norm image. Thus both groups vanish.",
      "\\((\\mathbb Z/2,0)\\)",
      "\\((0,\\mathbb Z/2)\\)",
      "\\((\\mathbb Z/2,\\mathbb Z/2)\\)",
      "\\((0,0)\\)"
    ]
  },
  "ha08.hilton.ch06.q07": {
    "source": [
      "자명한 정수 계수에서 포함 \\(C_3\\hookrightarrow C_9\\)이 유도하는 2차 코호몰로지 제한 사상은? 생성원은 표준 생성원을 각각 1/3, 1/9로 보내는 \\(\\mathbb Q/\\mathbb Z\\) 값 지표의 연결 준동형 상으로 정한다.",
      "유리수 계수의 양의 차수 소멸로 연결 사상은 지표군에서 2차 정수 코호몰로지로 가는 자연 동형이다. 포함은 생성원을 세제곱으로 보내므로 1/9 지표는 1/3으로 제한된다.",
      "\\([1]_9\\mapsto[1]_3\\)",
      "\\([1]_9\\mapsto[0]_3\\)",
      "\\([1]_9\\mapsto[2]_3\\)",
      "\\([1]_3\\mapsto[3]_9\\)"
    ],
    "en": [
      "With trivial integral coefficients, what is the degree-2 restriction induced by \\(C_3\\hookrightarrow C_9\\)? Choose generators via the connecting images of the characters sending the standard generators to 1/3 and 1/9 in \\(\\mathbb Q/\\mathbb Z\\), respectively.",
      "Vanishing of positive-degree rational cohomology makes the connecting map a natural isomorphism from characters to degree-2 integral cohomology. The inclusion sends the generator to the cube, so the 1/9 character restricts to 1/3.",
      "\\([1]_9\\mapsto[1]_3\\)",
      "\\([1]_9\\mapsto[0]_3\\)",
      "\\([1]_9\\mapsto[2]_3\\)",
      "\\([1]_3\\mapsto[3]_9\\)"
    ]
  },
  "ha08.hilton.ch06.q08": {
    "source": [
      "\\(C_4=\\langle g\\rangle\\)가 \\(M=\\mathbb Z/16\\)에 \\(g\\cdot x=5x\\)로 작용한다. \\(|H^1(C_4,M)|-|H^0(C_4,M)|\\)을 구하라. 답은 정수로 입력하라.",
      "\\(5^4=1\\) modulo 16이다. 노름은 \\(1+5+9+13=28\\equiv12\\)배이고 핵의 크기는 4이다. \\(g-1\\)은 4배로 상의 크기도 4이므로 1차 군은 자명하다. 불변원은 4배의 핵으로 4개이다. 따라서 \\(1-4=-3\\)이다."
    ],
    "en": [
      "Let \\(C_4=\\langle g\\rangle\\) act on \\(M=\\mathbb Z/16\\) by \\(g\\cdot x=5x\\). Find \\(|H^1(C_4,M)|-|H^0(C_4,M)|\\). Enter an integer.",
      "We have \\(5^4=1\\) modulo 16. The norm multiplies by \\(1+5+9+13=28\\equiv12\\), with kernel of order 4. The image of \\(g-1\\), multiplication by 4, also has order 4, so first cohomology is trivial. The invariants are the kernel of multiplication by 4, of order 4. Hence \\(1-4=-3\\)."
    ]
  },
  "ha08.hilton.ch06.q09": {
    "source": [
      "유한군 G와 임의의 G-가군 M에 대해 \\(H^n(G,M)\\)은 양의 차수에서 G의 위수로 소멸하므로 반드시 영군이다.",
      "소멸 명제 자체는 맞지만 결론은 틀리다. 자명 작용에서 \\(H^2(C_7,\\mathbb Z)=\\mathbb Z/7\\)이며 7배가 0이어도 군은 비자명하다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a finite group G and any G-module M, \\(H^n(G,M)\\) in positive degrees is annihilated by the order of G and hence must be zero.",
      "The annihilation statement is true, but the conclusion is false. For the trivial action, \\(H^2(C_7,\\mathbb Z)=\\mathbb Z/7\\), which is nonzero despite being killed by 7.",
      "True",
      "False"
    ]
  }
});
