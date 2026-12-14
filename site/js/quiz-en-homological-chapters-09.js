// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ha09.gm.ch03.q01": {
    "source": [
      "유도 범주에서 반드시 가역이 되는 사상은?",
      "유도 범주는 준동형(quasi-isomorphism)을 국소화하여 얻는다.",
      "모든 단사 사상",
      "모든 준동형(quasi-isomorphism)",
      "모든 영사상",
      "모든 전사 사상"
    ],
    "en": [
      "Which morphisms necessarily become invertible in the derived category?",
      "The derived category is obtained by localizing at quasi-isomorphisms.",
      "All monomorphisms",
      "All quasi-isomorphisms",
      "All zero morphisms",
      "All epimorphisms"
    ]
  },
  "ha09.gm.ch03.q02": {
    "source": [
      "아벨 군의 범주에서 \\(R^1\\operatorname{Hom}(\\mathbb Z/6,-)(\\mathbb Z)\\)는?",
      "길이 1인 자유 분해에 Hom을 적용하면 6배 사상의 여핵을 얻는다.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/3\\)"
    ],
    "en": [
      "In abelian groups, what is \\(R^1\\operatorname{Hom}(\\mathbb Z/6,-)(\\mathbb Z)\\)?",
      "Applying Hom to the length-one free resolution gives the cokernel of multiplication by 6.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/3\\)"
    ]
  },
  "ha09.gm.ch03.q03": {
    "source": [
      "\\(F\\)가 정확한 가법 함자일 때 유도 함자의 코호몰로지에 관한 옳은 명제는?",
      "정확성은 핵과 상을 보존하므로 코호몰로지와 교환한다.",
      "\\(H^i(DF(X))\\cong F(H^i(X))\\)",
      "모든 코호몰로지가 영이다.",
      "항상 0차에만 코호몰로지가 있다.",
      "이동과 교환하지 않는다."
    ],
    "en": [
      "If \\(F\\) is an exact additive functor, which statement about its derived functor is correct?",
      "Exactness preserves kernels and images, so it commutes with cohomology.",
      "\\(H^i(DF(X))\\cong F(H^i(X))\\)",
      "All cohomology vanishes.",
      "Cohomology is always concentrated in degree zero.",
      "It does not commute with shifts."
    ]
  },
  "ha09.gm.ch03.q04": {
    "source": [
      "\\(\\mathbb Z/12\\)와 \\(\\mathbb Z/18\\)의 \\(\\operatorname{Tor}_1^{\\mathbb Z}\\)의 원소 수를 구하라. 답은 정수로 입력하라.",
      "18을 법으로 하는 12배 사상의 핵은 최대공약수인 6개의 원소를 갖는다."
    ],
    "en": [
      "Find the cardinality of \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/18)\\). Enter an integer.",
      "The kernel of multiplication by 12 modulo 18 has gcd(12,18)=6 elements."
    ]
  },
  "ha09.gm.ch03.q05": {
    "source": [
      "비순환(acyclic) 복합체는 유도 범주에서 영 대상과 동형이다.",
      "영 복합체로 가는 사상이 준동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "An acyclic complex is isomorphic to the zero object in the derived category.",
      "The map to the zero complex is a quasi-isomorphism.",
      "True",
      "False"
    ]
  },
  "ha09.gm.ch03.q06": {
    "source": [
      "\\(D(\\mathbb Z)\\)에서 \\(A=\\mathbb Z/4\\)를 0차에 놓는다. \\(\\operatorname{Hom}(A,A[1])\\)의 생성원에 해당하는 확장은?",
      "Ext 군은 Z/4이다. 생성원의 중간항은 순환군 Z/16이며, 나머지 중간항은 불가능하거나 분할 또는 위수 2인 확장이다.",
      "중간항 \\(\\mathbb Z/8\\)",
      "중간항 \\(\\mathbb Z/4\\oplus\\mathbb Z/4\\)",
      "중간항 \\(\\mathbb Z/8\\oplus\\mathbb Z/2\\)",
      "중간항 \\(\\mathbb Z/16\\)"
    ],
    "en": [
      "In \\(D(\\mathbb Z)\\) put \\(A=\\mathbb Z/4\\) in degree zero. Which extension represents a generator of \\(\\operatorname{Hom}(A,A[1])\\)?",
      "The Ext group is Z/4. A generator has cyclic middle group Z/16; the other middle groups are impossible or correspond to split or order-two extensions.",
      "Middle group \\(\\mathbb Z/8\\)",
      "Middle group \\(\\mathbb Z/4\\oplus\\mathbb Z/4\\)",
      "Middle group \\(\\mathbb Z/8\\oplus\\mathbb Z/2\\)",
      "Middle group \\(\\mathbb Z/16\\)"
    ]
  },
  "ha09.gm.ch03.q07": {
    "source": [
      "\\(P=(\\mathbb Z\\xrightarrow{8}\\mathbb Z)\\)를 코체인 차수 \\(-1,0\\)에 놓자. 양 차수에서 2를 곱하는 자기 사상을 \\(f\\), 10을 곱하는 자기 사상을 \\(g\\)라 하자. 무엇이 옳은가?",
      "차이 \\(g-f\\)는 두 차수 모두에서 8을 곱한다. 0차에서 \\(-1\\)차로 가는 항등 사상이 이 차이의 영호모토피를 주며, 두 사상은 \\(H^0(P)\\cong\\mathbb Z/8\\) 위에서 같은 비영 사상을 유도한다.",
      "둘은 같은 사슬 사상이다.",
      "둘은 사슬 호모토픽이지만 유도 범주에서 영이 아니다.",
      "둘은 호모토피 범주에서 서로 다르다.",
      "둘은 유도 범주에서 영이다."
    ],
    "en": [
      "Put \\(P=(\\mathbb Z\\xrightarrow{8}\\mathbb Z)\\) in cochain degrees \\(-1,0\\). Let \\(f\\) multiply by 2 in both degrees and \\(g\\) multiply by 10 in both degrees. Which statement is correct?",
      "The difference \\(g-f\\) multiplies by 8 in both degrees. The identity from degree 0 to degree \\(-1\\) gives its null-homotopy. Both maps induce the same nonzero map on \\(H^0(P)\\cong\\mathbb Z/8\\).",
      "They are identical as chain maps.",
      "They are chain homotopic but nonzero in the derived category.",
      "They differ in the homotopy category.",
      "They are zero in the derived category."
    ]
  },
  "ha09.gm.ch03.q08": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[t]/(t^5)\\), \\(M=R/(t^2)\\), \\(N=R/(t^4)\\)라 하자. \\(\\sum_{i=0}^4\\dim_k H^{-i}(M\\otimes_R^{\\mathbf L}N)\\)은? 답은 정수로 입력하라.",
      "\\(M\\)의 자유 분해의 미분은 \\(t^2,t^3\\)의 곱셈을 번갈아 쓴다. \\(N\\)에 텐서하면 0차 여핵은 2차원이고, 양의 호몰로지는 미분의 핵의 차원에서 앞 미분 상의 차원을 뺀 것으로, 두 경우 모두 1차원이다. 합은 6이다."
    ],
    "en": [
      "Over a field \\(k\\), let \\(R=k[t]/(t^5)\\), \\(M=R/(t^2)\\), and \\(N=R/(t^4)\\). Compute \\(\\sum_{i=0}^4\\dim_kH^{-i}(M\\otimes_R^{\\mathbf L}N)\\). Enter an integer.",
      "The free resolution of \\(M\\) alternates multiplication by \\(t^2,t^3\\). After tensoring with \\(N\\), the degree-zero cokernel has dimension 2. In each positive homological degree the kernel minus the incoming image dimension is 1. The sum is 6."
    ]
  },
  "ha09.gm.ch03.q09": {
    "source": [
      "\\(R=\\mathbb Z\\)에서 \\(X=\\mathbb Z/8\\oplus(\\mathbb Z/3)[1]\\), \\(Y=\\mathbb Z/12\\)이다. \\(\\operatorname{Hom}_{D(R)}(X,Y[1])\\)의 원소 수를 구하라. 답은 정수로 입력하라.",
      "직합 분해와 이동으로 Ext^1(Z/8,Z/12) 및 Hom(Z/3,Z/12)를 얻는다. 각각 원소 수 4와 3이므로 곱은 12이다."
    ],
    "en": [
      "Over \\(R=\\mathbb Z\\) let \\(X=\\mathbb Z/8\\oplus(\\mathbb Z/3)[1]\\) and \\(Y=\\mathbb Z/12\\). Find the cardinality of \\(\\operatorname{Hom}_{D(R)}(X,Y[1])\\). Enter an integer.",
      "Direct sums and shifts give Ext^1(Z/8,Z/12) and Hom(Z/3,Z/12), of orders 4 and 3 respectively. Their product is 12."
    ]
  },
  "ha09.gm.ch04.q01": {
    "source": [
      "코호몰로지 이동 관례에서 \\(X[1]^n\\)은?",
      "이동 [1]은 차수를 하나 낮춘다.",
      "\\(X^{n-1}\\)",
      "\\(X^n\\)",
      "\\(X^{n+1}\\)",
      "\\(X^{-n}\\)"
    ],
    "en": [
      "With the cohomological shift convention, what is \\(X[1]^n\\)?",
      "The shift [1] lowers the degree by one.",
      "\\(X^{n-1}\\)",
      "\\(X^n\\)",
      "\\(X^{n+1}\\)",
      "\\(X^{-n}\\)"
    ]
  },
  "ha09.gm.ch04.q02": {
    "source": [
      "구별 삼각형 \\(X\\xrightarrow f Y\\xrightarrow g Z\\xrightarrow h X[1]\\)에 회전 공리를 그대로 적용할 때 얻는 표준 공식은?",
      "회전 공리에 따라 마지막 사상은 -f[1]이다.",
      "\\(Y\\xrightarrow g Z\\xrightarrow h X[1]\\xrightarrow{-f[1]}Y[1]\\)",
      "\\(Y\\xrightarrow g Z\\xrightarrow h X[1]\\xrightarrow{f[1]}Y[1]\\)",
      "\\(Z\\to Y\\to X\\to Z[1]\\)",
      "\\(Y\\to Z\\to X\\to Y[1]\\)"
    ],
    "en": [
      "Which formula is prescribed by the standard rotation axiom for \\(X\\xrightarrow f Y\\xrightarrow g Z\\xrightarrow h X[1]\\)?",
      "By the rotation axiom the last map is -f[1].",
      "\\(Y\\xrightarrow g Z\\xrightarrow h X[1]\\xrightarrow{-f[1]}Y[1]\\)",
      "\\(Y\\xrightarrow g Z\\xrightarrow h X[1]\\xrightarrow{f[1]}Y[1]\\)",
      "\\(Z\\to Y\\to X\\to Z[1]\\)",
      "\\(Y\\to Z\\to X\\to Y[1]\\)"
    ]
  },
  "ha09.gm.ch04.q03": {
    "source": [
      "0차에 집중된 벡터 공간 사이의 전사가 아닌 단사 사상 \\(f:U\\to V\\)의 원뿔은 유도 범주에서 무엇과 동형인가?",
      "원뿔의 -1차 코호몰로지는 핵, 0차는 여핵이다. 핵은 영이다.",
      "\\(U[1]\\)",
      "\\(V[1]\\)",
      "\\(0\\)",
      "\\(V/f(U)\\)"
    ],
    "en": [
      "For an injective but nonsurjective map \\(f:U\\to V\\) of vector spaces concentrated in degree zero, what is its cone isomorphic to in the derived category?",
      "The cone has kernel in degree -1 and cokernel in degree zero. The kernel vanishes.",
      "\\(U[1]\\)",
      "\\(V[1]\\)",
      "\\(0\\)",
      "\\(V/f(U)\\)"
    ]
  },
  "ha09.gm.ch04.q04": {
    "source": [
      "유한차원 유계 복합체의 오일러 특성이 \\(\\chi(X)=7\\), \\(\\chi(Y)=-2\\)이다. 사상 \\(X\\to Y\\)의 원뿔의 오일러 특성을 구하라. 답은 정수로 입력하라.",
      "원뿔의 항은 Y와 X[1]의 직합이므로 -2-7=-9이다."
    ],
    "en": [
      "Bounded finite-dimensional complexes have \\(\\chi(X)=7\\) and \\(\\chi(Y)=-2\\). Find the Euler characteristic of the cone of a map \\(X\\to Y\\). Enter an integer.",
      "The cone terms are direct sums of Y and X[1], giving -2-7=-9."
    ]
  },
  "ha09.gm.ch04.q05": {
    "source": [
      "구별 삼각형에서 연속한 두 사상의 합성은 영이다.",
      "Hom 함자를 적용한 긴 정확열에서 따른다.",
      "참",
      "거짓"
    ],
    "en": [
      "The composite of two consecutive maps in a distinguished triangle is zero.",
      "This follows from the long exact sequence obtained by applying Hom.",
      "True",
      "False"
    ]
  },
  "ha09.gm.ch04.q06": {
    "source": [
      "\\(D(\\mathbb Z)\\)에서 짧은 정확열 \\(0\\to\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\mathbb Z/3\\to0\\)의 연결 사상 \\(\\delta: \\mathbb Z/3\\to\\mathbb Z[1]\\)에 대한 설명은?",
      "확장은 분할되지 않아 Ext^1의 비영 원소이고 그 군은 Z/3이다. 서로 다른 차수에 집중되어 코호몰로지 사상은 모두 영이다.",
      "영사상이다.",
      "위수 2이다.",
      "위수 3이며 모든 코호몰로지 사상은 영이다.",
      "동형이다."
    ],
    "en": [
      "In \\(D(\\mathbb Z)\\), consider the connecting map \\(\\delta: \\mathbb Z/3\\to\\mathbb Z[1]\\) of \\(0\\to\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\mathbb Z/3\\to0\\). Which statement is correct?",
      "The nonsplit extension gives a nonzero element of Ext^1, which is Z/3. All induced cohomology maps vanish because the objects occupy different degrees.",
      "It is zero.",
      "It has order 2.",
      "It has order 3 and all induced cohomology maps vanish.",
      "It is an isomorphism."
    ]
  },
  "ha09.gm.ch04.q07": {
    "source": [
      "삼각 범주에서 합성 가능한 \\(X\\xrightarrow f Y\\xrightarrow g Z\\)에 대해 \\(gf\\)가 동형이다. 팔면체 공리로 반드시 얻는 결론은?",
      "원뿔 삼각형 C(f)→C(gf)→C(g)→C(f)[1]의 중간항이 영이므로 마지막 사상이 동형이다.",
      "두 사상 모두 동형이다.",
      "\\(C(g)\\cong C(f)[1]\\)",
      "\\(C(f)\\)는 항상 영이다.",
      "\\(C(g)\\cong X\\)"
    ],
    "en": [
      "In a triangulated category let \\(X\\xrightarrow f Y\\xrightarrow g Z\\) be composable with \\(gf\\) an isomorphism. What necessarily follows from the octahedral axiom?",
      "The middle object of the cone triangle C(f)→C(gf)→C(g)→C(f)[1] is zero, so its last map is an isomorphism.",
      "Both maps are isomorphisms.",
      "\\(C(g)\\cong C(f)[1]\\)",
      "\\(C(f)\\) is always zero.",
      "\\(C(g)\\cong X\\)"
    ]
  },
  "ha09.gm.ch04.q08": {
    "source": [
      "체 위 유계 복합체의 사상 \\(f:X\\to Y\\)에서 X의 0,1차 코호몰로지 차원은 5,4이고 Y는 3,6이다. 유도 사상의 계수(rank)는 각각 2,3이며 다른 차수 코호몰로지는 영이다. 원뿔의 전체 코호몰로지 차원 합은? 답은 정수로 입력하라.",
      "긴 정확열로 각 차원의 원뿔 코호몰로지는 여핵과 다음 차수 핵의 차원 합이다. 전체 합은 5+4+3+6-2(2+3)=8이다."
    ],
    "en": [
      "For a map \\(f:X\\to Y\\) of bounded complexes over a field, cohomology dimensions in degrees 0,1 are 5,4 for X and 3,6 for Y. The induced maps have ranks 2,3 respectively; all other cohomology vanishes. Find the total cohomology dimension of the cone. Enter an integer.",
      "The long exact sequence expresses each cone cohomology dimension as the sum of a cokernel dimension and the next kernel dimension. The total is 5+4+3+6-2(2+3)=8."
    ]
  },
  "ha09.gm.ch04.q09": {
    "source": [
      "\\(D(\\mathbb Z)\\)에서 0차의 \\(\\mathbb Z/20\\)에 대한 6배 사상의 원뿔을 C라 하자. \\(|H^{-1}(C)|+|H^0(C)|\\)를 구하라. 답은 정수로 입력하라.",
      "원뿔의 두 코호몰로지는 6배 사상의 핵과 여핵이다. 유한군 자기 사상의 핵과 여핵은 같은 크기이고 최대공약수 2이므로 합은 4이다."
    ],
    "en": [
      "In \\(D(\\mathbb Z)\\) let C be the cone of multiplication by 6 on \\(\\mathbb Z/20\\) in degree zero. Find \\(|H^{-1}(C)|+|H^0(C)|\\). Enter an integer.",
      "The two cohomology groups are the kernel and cokernel of multiplication by 6. Both have order gcd(6,20)=2, so the sum is 4."
    ]
  }
});
