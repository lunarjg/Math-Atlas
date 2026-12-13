// English presentation for the Munkres chapter battles.
'use strict';
MA.quizEnglish.register({
  "alg-top-munkres-02.ch02.q01": {
    "source": [
      "연속사상 \\(f,g:X\\to Y\\)가 호모토픽이다. 정수 계수 호몰로지에서 반드시 성립하는 것은?",
      "호모토피 불변성에 의해 호모토픽인 사상은 모든 차수에서 동일한 호몰로지 준동형사상을 유도한다. 사상 자체의 동일성이나 유도 사상의 가역성은 요구되지 않는다.",
      "모든 차수에서 \\(f_*=g_*\\)이다.",
      "모든 차수에서 \\(f_*=-g_*\\)이다.",
      "두 사상은 반드시 동일한 연속사상이다.",
      "두 사상은 반드시 호몰로지 동형사상을 유도한다."
    ],
    "en": [
      "Suppose continuous maps \\(f,g:X\\to Y\\) are homotopic. Which statement must hold for homology with integer coefficients?",
      "By homotopy invariance, homotopic maps induce identical homology homomorphisms in every degree. Neither equality of the maps themselves nor invertibility of the induced maps is required.",
      "\\(f_*=g_*\\) in every degree.",
      "\\(f_*=-g_*\\) in every degree.",
      "The two maps must be identical as continuous maps.",
      "Both maps must induce homology isomorphisms."
    ]
  },
  "alg-top-munkres-02.ch02.q02": {
    "source": [
      "사슬사상 \\(f,g:C_*\\to D_*\\)와 차수를 1 증가시키는 준동형사상 \\(P\\)가 \\(f-g=\\partial P+P\\partial\\)를 만족한다. 사이클 \\(z\\)에 대해 반드시 성립하는 식은?",
      "사이클은 \\(\\partial z=0\\)을 만족하므로 사슬 호모토피 항등식에서 \\(P\\partial(z)=0\\)이다. 따라서 두 이미지의 차이는 경계이다.",
      "\\(f(z)-g(z)=0\\)",
      "\\(f(z)-g(z)=\\partial P(z)\\)",
      "\\(f(z)-g(z)=P(z)\\)",
      "\\(f(z)+g(z)=\\partial P(z)\\)"
    ],
    "en": [
      "Let chain maps \\(f,g:C_*\\to D_*\\) and a degree-raising homomorphism \\(P\\) satisfy \\(f-g=\\partial P+P\\partial\\). Which identity must hold for a cycle \\(z\\)?",
      "Since \\(\\partial z=0\\), the term \\(P\\partial(z)\\) vanishes in the chain homotopy identity. Thus the difference of the two images is a boundary.",
      "\\(f(z)-g(z)=0\\)",
      "\\(f(z)-g(z)=\\partial P(z)\\)",
      "\\(f(z)-g(z)=P(z)\\)",
      "\\(f(z)+g(z)=\\partial P(z)\\)"
    ]
  },
  "alg-top-munkres-02.ch02.q03": {
    "source": [
      "유한 단체복합체 \\(K\\)의 무게중심 세분을 \\(\\operatorname{sd}K\\)라 하자. 세분 사슬사상 \\(s:C_*(K)\\to C_*(\\operatorname{sd}K)\\)에 대한 올바른 설명은?",
      "세분 정리에 의해 세분 사슬사상은 호몰로지 동형사상을 유도한다. 세분으로 단체의 수와 사슬군의 랭크는 달라질 수 있지만 호몰로지는 보존된다.",
      "세분은 항상 모든 사슬군의 랭크를 보존한다.",
      "세분은 양의 차수 호몰로지를 모두 소멸시킨다.",
      "세분 사슬사상은 모든 차수에서 호몰로지 동형사상을 유도한다.",
      "세분 사슬사상은 0차 호몰로지에서만 동형사상을 유도한다."
    ],
    "en": [
      "Let \\(\\operatorname{sd}K\\) denote the barycentric subdivision of a finite simplicial complex \\(K\\). Which statement about the subdivision chain map \\(s:C_*(K)\\to C_*(\\operatorname{sd}K)\\) is correct?",
      "The subdivision theorem states that the subdivision chain map induces homology isomorphisms. Although subdivision can change the number of simplices and the ranks of chain groups, it preserves homology.",
      "Subdivision always preserves the ranks of all chain groups.",
      "Subdivision annihilates all positive-degree homology.",
      "The subdivision chain map induces homology isomorphisms in every degree.",
      "The subdivision chain map induces an isomorphism only in degree zero."
    ]
  },
  "alg-top-munkres-02.ch02.q04": {
    "source": [
      "공간 \\(X=S^1\\times[0,1]\\)의 정수 계수 1차 호몰로지군의 랭크를 구하여라. 답은 정수로 입력하라.",
      "원통은 \\(S^1\\times\\{0\\}\\)으로 강한 변형수축된다. 호모토피 불변성에 의해 \\(H_1(X;\\mathbb Z)\\cong H_1(S^1;\\mathbb Z)\\cong\\mathbb Z\\)이므로 랭크는 1이다."
    ],
    "en": [
      "Find the rank of the first integral homology group of \\(X=S^1\\times[0,1]\\). Enter an integer.",
      "The cylinder strongly deformation retracts onto \\(S^1\\times\\{0\\}\\). By homotopy invariance, \\(H_1(X;\\mathbb Z)\\cong H_1(S^1;\\mathbb Z)\\cong\\mathbb Z\\), so its rank is 1."
    ]
  },
  "alg-top-munkres-02.ch02.q05": {
    "source": [
      "공간 \\(X\\)가 부분공간 \\(A\\)로 수축하는 사상 \\(r:X\\to A\\)를 갖는다면, 모든 차수에서 포함사상 \\(i:A\\hookrightarrow X\\)가 유도하는 정수 계수 호몰로지 사상 \\(i_*\\)는 단사다.",
      "수축의 정의에 따라 \\(r\\circ i=\\operatorname{id}_A\\)이다. 함자성으로 \\(r_*\\circ i_*\\)가 항등사상이므로 \\(i_*\\)에 왼쪽 역이 있고, 따라서 \\(i_*\\)는 단사다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X\\) has a retraction \\(r:X\\to A\\) onto a subspace \\(A\\), then inclusion \\(i:A\\hookrightarrow X\\) induces an injective map \\(i_*\\) on integral homology in every degree.",
      "By definition, \\(r\\circ i=\\operatorname{id}_A\\). Functoriality gives \\(r_*\\circ i_*=\\operatorname{id}\\), so \\(i_*\\) has a left inverse and is injective.",
      "True",
      "False"
    ]
  },
  "alg-top-munkres-02.ch02.q06": {
    "source": [
      "연결된 단체복합체 \\(K,L\\) 사이의 단체사상 \\(f,g:K\\to L\\)가 다음 조건을 만족한다. 모든 단체 \\(\\sigma\\subset K\\)에 대해 \\(f(\\sigma)\\cup g(\\sigma)\\)의 꼭짓점들이 \\(L\\)의 하나의 단체에 포함된다. 또한 \\(H_2(K;\\mathbb Z)\\cong\\mathbb Z\\)이고 \\(f_*\\)는 2차 호몰로지에서 단사이다. 반드시 성립하는 것은?",
      "주어진 조건은 두 단체사상이 contiguous하다는 조건이다. 따라서 두 사상은 사슬 호모토픽인 사슬사상을 유도하고 호몰로지에서 \\(f_*=g_*\\)이다. 그러므로 \\(f_*\\)의 단사성이 \\(g_*\\)에도 전달된다. 전사성은 보장되지 않는다.",
      "\\(g_*\\)는 2차 호몰로지에서 영사상이다.",
      "\\(g_*\\)는 2차 호몰로지에서 전사이다.",
      "\\(g_*\\)는 2차 호몰로지에서 단사가 아니다.",
      "\\(g_*\\)는 2차 호몰로지에서 단사이다."
    ],
    "en": [
      "Let simplicial maps \\(f,g:K\\to L\\) between connected simplicial complexes satisfy the following condition: for every simplex \\(\\sigma\\subset K\\), the vertices of \\(f(\\sigma)\\cup g(\\sigma)\\) lie in a single simplex of \\(L\\). Suppose also that \\(H_2(K;\\mathbb Z)\\cong\\mathbb Z\\) and that \\(f_*\\) is injective in degree two. Which statement must hold?",
      "The given condition says that the simplicial maps are contiguous. They therefore induce chain-homotopic chain maps and satisfy \\(f_*=g_*\\) on homology. Hence injectivity transfers from \\(f_*\\) to \\(g_*\\). Surjectivity is not guaranteed.",
      "\\(g_*\\) is zero in degree two.",
      "\\(g_*\\) is surjective in degree two.",
      "\\(g_*\\) is not injective in degree two.",
      "\\(g_*\\) is injective in degree two."
    ]
  },
  "alg-top-munkres-02.ch02.q07": {
    "source": [
      "공간 \\(X=S^2\\vee S^3\\)에 대해 연속사상 \\(r:S^2\\to X\\)와 \\(i:X\\to S^2\\)가 \\(r\\circ i\\simeq\\operatorname{id}_X\\)를 만족하도록 구성할 수 있는가?",
      "함자성과 호모토피 불변성에 의해 \\(r_*i_*=\\operatorname{id}_{H_3(X)}\\)이어야 한다. 그러나 \\(H_3(X;\\mathbb Z)\\cong\\mathbb Z\\)이고 \\(H_3(S^2;\\mathbb Z)=0\\)이므로 이 합성은 영사상이다. 따라서 모순이다. 자연스러운 포함과 사영은 반대 순서의 합성만 항등사상으로 만든다.",
      "불가능하다. 3차 호몰로지에서 항등사상이 영군을 경유해야 한다.",
      "가능하다. 두 공간은 모두 단일연결이다.",
      "가능하다. 쐐기합의 자연스러운 포함과 사영을 사용하면 된다.",
      "불가능하다. 두 공간의 0차 호몰로지군이 서로 다르다."
    ],
    "en": [
      "For \\(X=S^2\\vee S^3\\), can continuous maps \\(r:S^2\\to X\\) and \\(i:X\\to S^2\\) be constructed so that \\(r\\circ i\\simeq\\operatorname{id}_X\\)?",
      "Functoriality and homotopy invariance imply \\(r_*i_*=\\operatorname{id}_{H_3(X)}\\). However, \\(H_3(X;\\mathbb Z)\\cong\\mathbb Z\\) and \\(H_3(S^2;\\mathbb Z)=0\\), so the composition is zero, a contradiction. The natural inclusion and projection give the identity only when composed in the opposite order.",
      "No. In degree three, the identity on homology would have to factor through the zero group.",
      "Yes. Both spaces are simply connected.",
      "Yes. Use the natural inclusion and projection of the wedge sum.",
      "No. The two spaces have different zeroth homology groups."
    ]
  },
  "alg-top-munkres-02.ch02.q08": {
    "source": [
      "정수 계수 사슬복합체 \\(C_*\\)에서 \\(C_2=\\mathbb Z^2\\), \\(C_1=\\mathbb Z^2\\), \\(C_0=0\\)이고 \\(\\partial_2(x,y)=(2x,0)\\)이다. 두 사슬 자기 사상 \\(f,g\\)가 사슬 호모토픽이며 \\(f_1(u,v)=(3u,4v)\\)이다. \\(g_1(0,1)=(a,b)\\)일 때 정수 \\(b\\)를 구하여라.",
      "모든 1차 사슬은 사이클이고 경계군은 \\(2\\mathbb Z\\times\\{0\\}\\)이다. 사슬 호모토픽인 사상은 같은 호몰로지 사상을 유도하므로 \\(g_1(0,1)-f_1(0,1)=(a,b-4)\\)는 경계이다. 경계의 두 번째 좌표는 항상 0이므로 \\(b=4\\)이다."
    ],
    "en": [
      "In an integral chain complex \\(C_*\\), suppose \\(C_2=\\mathbb Z^2\\), \\(C_1=\\mathbb Z^2\\), \\(C_0=0\\), and \\(\\partial_2(x,y)=(2x,0)\\). Two chain endomorphisms \\(f,g\\) are chain homotopic, and \\(f_1(u,v)=(3u,4v)\\). If \\(g_1(0,1)=(a,b)\\), find the integer \\(b\\).",
      "Every degree-one chain is a cycle, and the boundary group is \\(2\\mathbb Z\\times\\{0\\}\\). Chain-homotopic maps induce the same homology map, so \\(g_1(0,1)-f_1(0,1)=(a,b-4)\\) is a boundary. Every boundary has second coordinate zero, giving \\(b=4\\)."
    ]
  },
  "alg-top-munkres-02.ch02.q09": {
    "source": [
      "유한 단체복합체 \\(K\\)의 기하적 실현이 2차원 토러스와 위상동형이다. \\(K\\)의 두 번의 무게중심 세분을 \\(L\\)이라 하자. 연속 자기 사상 \\(f:|L|\\to|L|\\)가 항등사상과 호모토픽일 때, \\(f_*:H_1(|L|;\\mathbb Q)\\to H_1(|L|;\\mathbb Q)\\)의 대각합을 구하여라. 답은 정수로 입력하라.",
      "세분은 기하적 실현의 위상형을 보존하므로 \\(H_1(|L|;\\mathbb Q)\\cong\\mathbb Q^2\\)이다. 호모토피 불변성에 의해 \\(f_*\\)는 이 벡터공간의 항등사상이다. 따라서 대각합은 2이다."
    ],
    "en": [
      "The geometric realization of a finite simplicial complex \\(K\\) is homeomorphic to the two-dimensional torus. Let \\(L\\) be the second barycentric subdivision of \\(K\\). If a continuous self-map \\(f:|L|\\to|L|\\) is homotopic to the identity, find the trace of \\(f_*:H_1(|L|;\\mathbb Q)\\to H_1(|L|;\\mathbb Q)\\). Enter an integer.",
      "Subdivision preserves the homeomorphism type of the geometric realization, so \\(H_1(|L|;\\mathbb Q)\\cong\\mathbb Q^2\\). By homotopy invariance, \\(f_*\\) is the identity on this vector space. Its trace is therefore 2."
    ]
  },
  "alg-top-munkres-02.ch08.q01": {
    "source": [
      "닫힌 연결 가향 5차원 다양체 \\(M\\)의 정수 계수 기본류는 어느 군의 생성원인가?",
      "닫힌 연결 가향 \\(n\\)차원 다양체의 정수 계수 최고차 호몰로지군은 무한 순환군이며, 선택한 방향에 대응하는 생성원이 기본류이다.",
      "\\(H_0(M;\\mathbb Z)\\)",
      "\\(H_5(M;\\mathbb Z)\\)",
      "\\(H_4(M;\\mathbb Z)\\)",
      "\\(H_6(M;\\mathbb Z)\\)"
    ],
    "en": [
      "The integral fundamental class of a closed, connected, orientable 5-manifold \\(M\\) generates which group?",
      "The top-dimensional integral homology group of a closed, connected, orientable \\(n\\)-manifold is infinite cyclic. The generator corresponding to a chosen orientation is its fundamental class.",
      "\\(H_0(M;\\mathbb Z)\\)",
      "\\(H_5(M;\\mathbb Z)\\)",
      "\\(H_4(M;\\mathbb Z)\\)",
      "\\(H_6(M;\\mathbb Z)\\)"
    ]
  },
  "alg-top-munkres-02.ch08.q02": {
    "source": [
      "닫힌 연결 가향 7차원 다양체 \\(M\\)에서 기본류와의 캡곱으로 주어지는 푸앵카레 쌍대성에 의해 \\(H^3(M;\\mathbb Z)\\)와 동형인 군은?",
      "푸앵카레 쌍대성은 \\(H^k(M;\\mathbb Z)\\cong H_{n-k}(M;\\mathbb Z)\\)를 준다. 여기서는 \\(n-k=7-3=4\\)이다.",
      "\\(H_3(M;\\mathbb Z)\\)",
      "\\(H_7(M;\\mathbb Z)\\)",
      "\\(H_4(M;\\mathbb Z)\\)",
      "\\(H_0(M;\\mathbb Z)\\)"
    ],
    "en": [
      "Let \\(M\\) be a closed, connected, orientable 7-manifold. Which group is isomorphic to \\(H^3(M;\\mathbb Z)\\) by Poincaré duality given by cap product with the fundamental class?",
      "Poincaré duality gives \\(H^k(M;\\mathbb Z)\\cong H_{n-k}(M;\\mathbb Z)\\). Here \\(n-k=7-3=4\\).",
      "\\(H_3(M;\\mathbb Z)\\)",
      "\\(H_7(M;\\mathbb Z)\\)",
      "\\(H_4(M;\\mathbb Z)\\)",
      "\\(H_0(M;\\mathbb Z)\\)"
    ]
  },
  "alg-top-munkres-02.ch08.q03": {
    "source": [
      "실사영평면 \\(\\mathbb{RP}^2\\)에 대해 방향 국소계수를 사용하지 않고 푸앵카레 쌍대성을 적용할 수 있는 계수체는?",
      "실사영평면은 비가향 다양체이다. 표수가 2인 계수체에서는 방향 반전의 부호가 사라지므로 모든 닫힌 다양체가 해당 계수에 대해 가향이다. 나머지 세 계수체에서는 방향 반전의 부호가 사라지지 않는다.",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb F_3\\)",
      "\\(\\mathbb F_2\\)"
    ],
    "en": [
      "For which coefficient field can Poincaré duality be applied to the real projective plane \\(\\mathbb{RP}^2\\) without using the orientation local system?",
      "The real projective plane is nonorientable. Over a field of characteristic two, the sign of orientation reversal disappears, so every closed manifold is orientable over that field. The sign remains nontrivial over the other three fields.",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb F_3\\)",
      "\\(\\mathbb F_2\\)"
    ]
  },
  "alg-top-munkres-02.ch08.q04": {
    "source": [
      "닫힌 연결 가향 6차원 다양체 \\(M\\)에서 \\(\\dim_{\\mathbb Q}H^2(M;\\mathbb Q)=5\\)이다. \\(\\dim_{\\mathbb Q}H_4(M;\\mathbb Q)\\)를 구하여라. 답은 정수로 입력하라.",
      "푸앵카레 쌍대성에 의해 \\(H^2(M;\\mathbb Q)\\cong H_4(M;\\mathbb Q)\\)이다. 따라서 두 벡터공간의 차원은 모두 5이다."
    ],
    "en": [
      "Let \\(M\\) be a closed, connected, orientable 6-manifold with \\(\\dim_{\\mathbb Q}H^2(M;\\mathbb Q)=5\\). Find \\(\\dim_{\\mathbb Q}H_4(M;\\mathbb Q)\\). Enter an integer.",
      "Poincaré duality gives \\(H^2(M;\\mathbb Q)\\cong H_4(M;\\mathbb Q)\\). Thus both vector spaces have dimension 5."
    ]
  },
  "alg-top-munkres-02.ch08.q05": {
    "source": [
      "닫힌 연결 비가향 3차원 다양체 \\(M\\)의 정수 계수 최고차 호몰로지군 \\(H_3(M;\\mathbb Z)\\)는 항상 \\(\\mathbb Z/2\\mathbb Z\\)이다.",
      "닫힌 연결 비가향 다양체의 정수 계수 최고차 호몰로지군은 영군이다. 반면 \\(\\mathbb F_2\\) 계수 최고차 호몰로지군은 \\(\\mathbb F_2\\)이다. 서로 다른 계수에서의 결과를 혼동해서는 안 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every closed, connected, nonorientable 3-manifold \\(M\\), the top-dimensional integral homology group \\(H_3(M;\\mathbb Z)\\) is \\(\\mathbb Z/2\\mathbb Z\\).",
      "The top-dimensional integral homology group of a closed, connected, nonorientable manifold is zero. In contrast, its top-dimensional homology over \\(\\mathbb F_2\\) is \\(\\mathbb F_2\\). These results with different coefficients must not be confused.",
      "True",
      "False"
    ]
  },
  "alg-top-munkres-02.ch08.q06": {
    "source": [
      "콤팩트 연결 가향 4차원 다양체 \\(M\\)의 경계가 공집합이 아니며 \\(H^1(M;\\mathbb Z)\\cong\\mathbb Z^2\\)이다. 푸앵카레–레프셰츠 쌍대성으로 반드시 얻어지는 결론은?",
      "푸앵카레–레프셰츠 쌍대성은 \\(H^1(M;\\mathbb Z)\\cong H_3(M,\\partial M;\\mathbb Z)\\)를 준다. 또한 상대 기본류가 존재하므로 상대 최고차 호몰로지는 \\(\\mathbb Z\\)이고, 경계가 공집합이 아니므로 절대 최고차 호몰로지는 0이다. 연결성과 비어 있지 않은 경계에 의해 상대 0차 호몰로지도 0이다.",
      "\\(H_3(M,\\partial M;\\mathbb Z)\\cong\\mathbb Z^2\\)",
      "\\(H_4(M;\\mathbb Z)\\cong\\mathbb Z\\)",
      "\\(H_4(M,\\partial M;\\mathbb Z)=0\\)",
      "\\(H_0(M,\\partial M;\\mathbb Z)\\cong\\mathbb Z\\)"
    ],
    "en": [
      "Let \\(M\\) be a compact, connected, orientable 4-manifold with nonempty boundary and \\(H^1(M;\\mathbb Z)\\cong\\mathbb Z^2\\). Which conclusion necessarily follows from Poincaré–Lefschetz duality?",
      "Poincaré–Lefschetz duality gives \\(H^1(M;\\mathbb Z)\\cong H_3(M,\\partial M;\\mathbb Z)\\). The relative fundamental class gives relative top-dimensional homology \\(\\mathbb Z\\), while nonempty boundary implies that absolute top-dimensional homology is zero. Connectedness and nonempty boundary also imply that relative zeroth homology is zero.",
      "\\(H_3(M,\\partial M;\\mathbb Z)\\cong\\mathbb Z^2\\)",
      "\\(H_4(M;\\mathbb Z)\\cong\\mathbb Z\\)",
      "\\(H_4(M,\\partial M;\\mathbb Z)=0\\)",
      "\\(H_0(M,\\partial M;\\mathbb Z)\\cong\\mathbb Z\\)"
    ]
  },
  "alg-top-munkres-02.ch08.q07": {
    "source": [
      "다음 중 닫힌 연결 가향 6차원 다양체의 유리수 계수 베티 수열 \\((b_0,b_1,\\ldots,b_6)\\)이 될 수 있는 것은?",
      "푸앵카레 쌍대성에 의해 \\(b_k=b_{6-k}\\)이어야 한다. 또한 3차 코호몰로지의 컵곱 쌍대쌍은 등급 교환법칙에 의해 비퇴화 교대형식이므로 \\(b_3\\)는 짝수이다. 첫 번째는 홀수인 \\(b_3\\), 세 번째와 네 번째는 베티 수의 비대칭 때문에 불가능하다. 두 번째는 실제로 \\(\\mathbb{CP}^3\\)에서 실현된다.",
      "\\((1,0,1,3,1,0,1)\\)",
      "\\((1,0,1,0,1,0,1)\\)",
      "\\((1,1,2,0,2,0,1)\\)",
      "\\((1,0,0,2,1,0,1)\\)"
    ],
    "en": [
      "Which of the following can occur as the rational Betti number sequence \\((b_0,b_1,\\ldots,b_6)\\) of a closed, connected, orientable 6-manifold?",
      "Poincaré duality requires \\(b_k=b_{6-k}\\). Moreover, graded commutativity makes the degree-three cup-product pairing a nondegenerate alternating form, so \\(b_3\\) must be even. The first sequence has odd \\(b_3\\), while the third and fourth violate Betti number symmetry. The second is realized by \\(\\mathbb{CP}^3\\).",
      "\\((1,0,1,3,1,0,1)\\)",
      "\\((1,0,1,0,1,0,1)\\)",
      "\\((1,1,2,0,2,0,1)\\)",
      "\\((1,0,0,2,1,0,1)\\)"
    ]
  },
  "alg-top-munkres-02.ch08.q08": {
    "source": [
      "닫힌 연결 가향 8차원 다양체 \\(M\\)의 유리수 계수 베티 수를 \\(b_k\\)라 하자. \\(b_1=2\\), \\(b_2=3\\), \\(b_3=1\\), \\(\\chi(M)=10\\)일 때 \\(b_4\\)를 구하여라. 답은 정수로 입력하라.",
      "푸앵카레 쌍대성으로 \\(b_8=b_0=1\\), \\(b_7=b_1=2\\), \\(b_6=b_2=3\\), \\(b_5=b_3=1\\)이다. 따라서 \\(\\chi(M)=2(1-2+3-1)+b_4=2+b_4\\)이다. 주어진 오일러 지표를 대입하면 \\(b_4=8\\)이다."
    ],
    "en": [
      "Let \\(b_k\\) denote the rational Betti numbers of a closed, connected, orientable 8-manifold \\(M\\). Suppose \\(b_1=2\\), \\(b_2=3\\), \\(b_3=1\\), and \\(\\chi(M)=10\\). Find \\(b_4\\). Enter an integer.",
      "Poincaré duality gives \\(b_8=b_0=1\\), \\(b_7=b_1=2\\), \\(b_6=b_2=3\\), and \\(b_5=b_3=1\\). Hence \\(\\chi(M)=2(1-2+3-1)+b_4=2+b_4\\). Substituting the given Euler characteristic yields \\(b_4=8\\)."
    ]
  },
  "alg-top-munkres-02.ch08.q09": {
    "source": [
      "경계가 정확히 세 연결 성분을 갖는 콤팩트 단일 연결 가향 4차원 다양체 \\(M\\)을 생각하자. \\(\\dim_{\\mathbb Q}H^3(M;\\mathbb Q)\\)를 정수로 입력하라.",
      "단일 연결성이 \\(H_1(M;\\mathbb Q)=0\\)을 주므로 쌍의 긴 완전열에서 \\(H_1(M,\\partial M;\\mathbb Q)\\)는 성분을 합치는 사상 \\(\\mathbb Q^3\\to\\mathbb Q\\)의 핵과 동형이다. 따라서 차원은 2이며, 푸앵카레–레프셰츠 쌍대성에 의해 이것이 \\(H^3(M;\\mathbb Q)\\)의 차원이기도 하다."
    ],
    "en": [
      "Let \\(M\\) be a compact simply connected orientable 4-manifold whose boundary has exactly three connected components. Enter \\(\\dim_{\\mathbb Q}H^3(M;\\mathbb Q)\\) as an integer.",
      "Simple connectivity gives \\(H_1(M;\\mathbb Q)=0\\). The long exact sequence of the pair identifies \\(H_1(M,\\partial M;\\mathbb Q)\\) with the kernel of the component-summing map \\(\\mathbb Q^3\\to\\mathbb Q\\), which has dimension 2. Poincaré–Lefschetz duality identifies that relative group with \\(H^3(M;\\mathbb Q)\\)."
    ]
  }
});
