// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at10.dieck.ch08.q01": {
    "source": [
      "표준 CW 구조의 무한 쐐기합 \\(X=\\bigvee_{n\\ge1}S^1\\)에서 집합 \\(U\\)가 열린 조건은?",
      "약한 위상에 의해 각 닫힌 셀과의 교집합이 상대적으로 열려 있으면 충분하고 필요하다.",
      "각 원과의 교집합이 그 원에서 열린집합이다.",
      "유한 개의 원만 만난다.",
      "모든 원을 포함한다.",
      "쐐기점을 포함하지 않는다."
    ],
    "en": [
      "In the standard CW structure on \\(X=\\bigvee_{n\\ge1}S^1\\), what characterizes an open subset \\(U\\)?",
      "By the weak topology, relative openness on every closed cell is necessary and sufficient.",
      "Its intersection with each circle is relatively open.",
      "It meets only finitely many circles.",
      "It contains every circle.",
      "It excludes the wedge point."
    ]
  },
  "at10.dieck.ch08.q02": {
    "source": [
      "표준 곱 CW 구조를 갖는 토러스의 1-skeleton은 무엇과 위상동형인가?",
      "한 꼭짓점과 두 루프가 있다.",
      "\\(S^1\\)",
      "\\(S^1\\vee S^1\\)",
      "\\(S^2\\)",
      "\\([0,1]\\)"
    ],
    "en": [
      "What is the 1-skeleton of the torus with its standard product CW structure homeomorphic to?",
      "There is one vertex and there are two loop edges.",
      "\\(S^1\\)",
      "\\(S^1\\vee S^1\\)",
      "\\(S^2\\)",
      "\\([0,1]\\)"
    ]
  },
  "at10.dieck.ch08.q03": {
    "source": [
      "각 양의 차원에 셀이 하나씩 있고 0-cell도 하나인 표준 \\(\\mathbb{RP}^6\\)의 4-skeleton에는 총 몇 개의 셀이 있는가? 정수로 입력하시오.",
      "0차원부터 4차원까지 하나씩이므로 5개이다."
    ],
    "en": [
      "How many cells are in the 4-skeleton of standard \\(\\mathbb{RP}^6\\), with one cell in each dimension from 0 to 6? Enter an integer.",
      "There is one cell in each dimension from 0 through 4, giving 5."
    ]
  },
  "at10.dieck.ch08.q04": {
    "source": [
      "\\(S^2\\)에 0-cell 하나와 2-cell 하나를 둔다. 표준 CW 원에서 이 공간으로 가는 셀룰러 사상은 반드시 무엇인가?",
      "원의 전체가 1-skeleton이고 표적의 1-skeleton은 한 점이다.",
      "전사",
      "단사",
      "0차원 셀로 가는 상수 사상",
      "항상 적어도 두 점을 상에 갖는 사상"
    ],
    "en": [
      "Give \\(S^2\\) one 0-cell and one 2-cell. What must a cellular map from the standard CW circle to this space be?",
      "The entire circle is its 1-skeleton, and the target 1-skeleton is a point.",
      "Surjective",
      "Injective",
      "Constant at the 0-cell",
      "A map whose image always has at least two points"
    ]
  },
  "at10.dieck.ch08.q05": {
    "source": [
      "CW 복합체의 부분복합체는 항상 닫힌 부분집합이다.",
      "부분복합체의 각 닫힌 셀과의 교집합은 닫혀 있다. 약한 위상을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A subcomplex of a CW complex is always a closed subset.",
      "Its intersection with each closed cell is closed; apply the weak topology.",
      "True",
      "False"
    ]
  },
  "at10.dieck.ch08.q06": {
    "source": [
      "닫힌 2차원 원판에 경계 원을 부분복합체로 하는 표준 CW 구조를 둔다. \\(Y\\)는 CW 복합체이고 \\(f:D^2\\to Y\\)의 제한 \\(f|_{S^1}\\)은 셀룰러이다. 어떤 결론이 항상 성립하는가?",
      "상대 셀룰러 근사 정리를 \\((D^2,S^1)\\)에 적용한다. 호모토피는 경계에서 \\(f\\)와 일치하고, 마지막 사상은 \\(D^2\\) 전체를 \\(Y\\)의 2차원 골격으로 보낸다.",
      "경계에서 \\(f\\)와 계속 일치하는 호모토피로 \\(Y\\)의 2차원 골격에 상이 놓이는 사상을 얻는다.",
      "원판 전체의 상이 항상 \\(Y\\)의 1차원 골격에 놓이도록 경계를 고정해 변형할 수 있다.",
      "\\(f\\) 자체가 이미 \\(Y\\)의 2차원 골격에 상을 갖는다.",
      "경계를 바꾸지 않고 반드시 상수 사상으로 변형할 수 있다."
    ],
    "en": [
      "Give the closed disk its standard CW structure with its boundary circle a subcomplex. Let \\(Y\\) be a CW complex and \\(f:D^2\\to Y\\) a map whose restriction \\(f|_{S^1}\\) is cellular. What is always possible?",
      "Apply relative cellular approximation to \\((D^2,S^1)\\). The homotopy keeps the restriction of \\(f\\) fixed on the boundary, and the final cellular map has image in the 2-skeleton of \\(Y\\).",
      "Homotope \\(f\\), keeping its boundary values fixed, to a map into the 2-skeleton of \\(Y\\).",
      "Always homotope \\(f\\), fixing its boundary values, into the 1-skeleton of \\(Y\\).",
      "The image of \\(f\\) already lies in the 2-skeleton of \\(Y\\).",
      "Homotope \\(f\\) to a constant map without changing its boundary values."
    ]
  },
  "at10.dieck.ch08.q07": {
    "source": [
      "네 원의 쐐기합의 방향이 주어진 루프를 \\(a,b,c,d\\)라 하자. 붙임 단어 \\(aba^{-1}b^{-1}\\), \\(cd\\), \\(c^2d^{-2}\\)를 따라 2차원 셀을 하나씩 붙여 \\(X\\)를 만든다. \\(H_1(X;\\mathbb F_2)\\)의 차원은? 정수로 입력하시오.",
      "각 붙임 단어의 지수합을 \\(\\mathbb F_2\\)에서 취하면 2차 셀룰러 경계의 세 열은 \\(0,c+d,0\\)이다. 1차 경계는 0이므로 원하는 차원은 \\(4-1=3\\)이다."
    ],
    "en": [
      "Let \\(a,b,c,d\\) be the oriented loops in a bouquet of four circles. Attach one 2-cell along each of the words \\(aba^{-1}b^{-1}\\), \\(cd\\), and \\(c^2d^{-2}\\) to obtain \\(X\\). What is the dimension of \\(H_1(X;\\mathbb F_2)\\)? Enter an integer.",
      "The exponent sums of the attaching words, reduced modulo 2, give columns \\(0,c+d,0\\) for the degree-two cellular boundary. The degree-one boundary is zero, so the dimension is \\(4-1=3\\)."
    ]
  },
  "at10.dieck.ch08.q08": {
    "source": [
      "경계 원이 부분복합체인 표준 CW 원판 \\(D^2\\)에서 중심 \\(p\\)를 지정한다. 표준 CW 구면 \\(S^2\\)의 열린 2차원 셀 안의 점 \\(y\\)로 가는 상수 사상 \\(f:D^2\\to S^2\\)를 생각하자. \\(p\\)를 고정한 채 \\(f\\)를 셀룰러 사상으로 호모토피할 수 있는가?",
      "\\(\\{p\\}\\)는 부분복합체가 아니므로 상대 근사 정리를 직접 적용할 수 없다. 하지만 \\(y\\)에서 구면의 0차원 셀까지의 경로 \\(\\gamma\\)를 택하면 \\(H(x,t)=\\gamma(t\\lVert x\\rVert)\\)는 \\(p\\)에서 고정되고, 마지막 사상은 경계를 0차원 셀로 보내므로 셀룰러이다.",
      "그렇다. 중심 한 점이 원래 CW 구조의 부분복합체이므로 상대 근사 정리를 직접 적용한다.",
      "그렇다. 중심 값을 유지하면서 경계를 0차원 셀로 옮기는 호모토피를 만들 수 있다.",
      "아니다. 셀룰러 사상은 모든 내부점을 0차원 셀로 보내야 한다.",
      "아니다. 상대 근사 정리를 직접 적용할 수 없다는 사실만으로 불가능하다."
    ],
    "en": [
      "Let \\(p\\) be the center of the standard CW disk \\(D^2\\) with its boundary a subcomplex. Let \\(f:D^2\\to S^2\\) be the constant map to a point \\(y\\) of the open 2-cell of the standard CW sphere. Can \\(f\\) be homotoped to a cellular map while keeping its value at \\(p\\) fixed?",
      "The relative approximation theorem does not directly apply because \\(\\{p\\}\\) is not a subcomplex. But for a path \\(\\gamma\\) from \\(y\\) to the target 0-cell, \\(H(x,t)=\\gamma(t\\lVert x\\rVert)\\) fixes the value at \\(p\\). Its final map sends the boundary to the 0-cell, making it cellular.",
      "Yes, by applying relative approximation directly to the center as a subcomplex.",
      "Yes, by homotoping the boundary to the 0-cell while preserving the value at the center.",
      "No, every cellular map must send every interior point to the 0-cell.",
      "No, failure of the hypotheses of the relative theorem alone rules this out."
    ]
  },
  "at10.dieck.ch08.q09": {
    "source": [
      "연결된 유한 CW 복합체 \\(X\\)가 부분복합체 \\(A,B\\)의 합집합이고, \\(A\\cap B\\)는 점 세 개다. \\(A\\)는 구면 \\(S^2\\) 두 개의 쐐기합, \\(B\\)는 수축 가능 공간과 각각 호모토피 동치이다. \\(H_1(X;\\mathbb Q)\\)의 차원은? 정수로 입력하시오.",
      "두 부분공간은 연결이고 1차 호몰로지가 0이다. 축소 Mayer–Vietoris 완전열에서 \\(H_1(X;\\mathbb Q)\\cong\\widetilde H_0(A\\cap B;\\mathbb Q)\\)이다. 교집합의 연결 성분이 세 개이므로 차원은 2이다."
    ],
    "en": [
      "A connected finite CW complex \\(X\\) is the union of subcomplexes \\(A,B\\) that meet in three points. Suppose \\(A\\) is homotopy equivalent to a wedge of two 2-spheres and \\(B\\) is contractible up to homotopy. What is the dimension of \\(H_1(X;\\mathbb Q)\\)? Enter an integer.",
      "Both subspaces are connected and have zero first homology. The reduced Mayer–Vietoris sequence gives \\(H_1(X;\\mathbb Q)\\cong\\widetilde H_0(A\\cap B;\\mathbb Q)\\). Three components give dimension 2."
    ]
  },
  "at10.dieck.ch14.q01": {
    "source": [
      "뫼비우스 실직선 다발을 밑공간 원의 한 점에 제한하면 무엇을 얻는가?",
      "한 점 위의 실직선 다발은 그 섬유인 실직선과 동형이다.",
      "\\(\\mathbb R\\)",
      "\\(S^1\\)",
      "\\(\\mathbb R^2\\)",
      "두 점"
    ],
    "en": [
      "What is the restriction of the Möbius real line bundle to a single base point?",
      "A real line bundle over a point is isomorphic to its fiber, a real line.",
      "\\(\\mathbb R\\)",
      "\\(S^1\\)",
      "\\(\\mathbb R^2\\)",
      "Two points"
    ]
  },
  "at10.dieck.ch14.q02": {
    "source": [
      "좌표 전이함수를 \\(v_i=g_{ij}v_j\\)로 정의한다. 삼중 교집합에서 필요한 관계는?",
      "j 좌표를 거쳐 i 좌표로 변환한 결과는 직접 변환과 같다.",
      "\\(g_{ij}g_{jk}=g_{ki}\\)",
      "\\(g_{ij}g_{jk}=g_{ik}\\)",
      "\\(g_{ij}=0\\)",
      "\\(g_{ij}g_{jk}=0\\)"
    ],
    "en": [
      "Define coordinate transitions by \\(v_i=g_{ij}v_j\\). Which identity is required on triple overlaps?",
      "Changing coordinates through chart j must agree with the direct change.",
      "\\(g_{ij}g_{jk}=g_{ki}\\)",
      "\\(g_{ij}g_{jk}=g_{ik}\\)",
      "\\(g_{ij}=0\\)",
      "\\(g_{ij}g_{jk}=0\\)"
    ]
  },
  "at10.dieck.ch14.q03": {
    "source": [
      "랭크 3인 매끄러운 실벡터 다발을 매끄러운 사상으로 2차원 토러스에 당긴다. 당김 다발의 전체공간의 다양체 차원은? 정수로 입력하시오.",
      "국소 자명화에서 전체공간은 2차원 열린집합과 3차원 실벡터 공간의 곱이다. 따라서 5이다."
    ],
    "en": [
      "A smooth rank-3 real vector bundle is pulled back along a smooth map from a two-dimensional torus. What is the manifold dimension of the total space of the pullback? Enter an integer.",
      "Local trivializations identify the total space with a product of a two-dimensional open set and a three-dimensional real vector space, giving 5."
    ]
  },
  "at10.dieck.ch14.q04": {
    "source": [
      "연결된 밑공간 위 실직선 다발의 전이함수가 모두 양수이다. 밑공간이 파라콤팩트 하우스도르프이면 어떤 결론이 성립하는가?",
      "양의 전이함수는 방향을 보존한다. 단위 양의 벡터를 다발 계량으로 선택하면 전역 비영 단면이 생긴다.",
      "다발은 비자명하다.",
      "다발의 랭크는 2이다.",
      "다발은 자명하다.",
      "모든 섬유가 콤팩트하다."
    ],
    "en": [
      "All transition functions of a real line bundle over a connected base are positive. If the base is paracompact Hausdorff, what follows?",
      "Positive transitions preserve orientation. A bundle metric gives a global section of positive unit vectors.",
      "The bundle is nontrivial.",
      "The bundle has rank 2.",
      "The bundle is trivial.",
      "Every fiber is compact."
    ]
  },
  "at10.dieck.ch14.q05": {
    "source": [
      "자명 벡터 다발의 임의의 연속 사상에 의한 당김은 자명하다.",
      "곱 다발의 당김은 새 밑공간과 같은 섬유의 곱이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The pullback of a trivial vector bundle along any continuous map is trivial.",
      "The pullback of a product bundle is the product of the new base with the same fiber.",
      "True",
      "False"
    ]
  },
  "at10.dieck.ch14.q06": {
    "source": [
      "\\(T^2=S^1\\times S^1\\) 위에서 사영 \\(\\pi_1,\\pi_2\\)로 뫼비우스 실직선 다발 \\(L\\to S^1\\)을 당겨 \\(E=\\pi_1^*L\\otimes\\pi_2^*L\\)를 만든다. \\(E\\)의 당김이 자명해지는 루프는 어느 것인가?",
      "\\(z\\mapsto(z^m,z^n)\\)의 두 성분은 감김수가 각각 \\(m,n\\)이다. 두 당김의 부호는 \\((-1)^m,(-1)^n\\)이고 텐서곱에서는 부호를 곱하므로, \\(m+n\\)이 짝수일 때만 당김이 자명하다.",
      "\\(z\\mapsto(z^2,z^{-1})\\)",
      "\\(z\\mapsto(z^3,z^{-1})\\)",
      "\\(z\\mapsto(z^4,z)\\)",
      "\\(z\\mapsto(z^{-2},z^3)\\)"
    ],
    "en": [
      "On \\(T^2=S^1\\times S^1\\), use the two coordinate projections \\(\\pi_1,\\pi_2\\) to form \\(E=\\pi_1^*L\\otimes\\pi_2^*L\\), where \\(L\\to S^1\\) is the Möbius real line bundle. Which loop pulls \\(E\\) back to a trivial bundle?",
      "The components of \\(z\\mapsto (z^m,z^n)\\) have winding numbers \\(m,n\\). The signs of the two pullbacks are \\((-1)^m,(-1)^n\\), and tensor product multiplies them. The pullback is trivial exactly when \\(m+n\\) is even.",
      "\\(z\\mapsto(z^2,z^{-1})\\)",
      "\\(z\\mapsto(z^3,z^{-1})\\)",
      "\\(z\\mapsto(z^4,z)\\)",
      "\\(z\\mapsto(z^{-2},z^3)\\)"
    ]
  },
  "at10.dieck.ch14.q07": {
    "source": [
      "\\(S^2\\)의 각 반구 위 자명 복소직선 다발을 적도에서 붙임 함수 \\(g(z)=z^4\\overline z\\)로 붙인다. 첫째 천 수의 부호 규약을 붙임 함수의 감김수와 같게 정하면 그 수는? 정수로 입력하시오.",
      "적도에서 켤레는 역원이다. 감김수는 4-1=3이고 이 규약에서 첫째 천 수와 같다."
    ],
    "en": [
      "Glue trivial complex line bundles on the two hemispheres of \\(S^2\\) along the equator via the clutching function \\(g(z)=z^4\\overline z\\). With the first Chern number taken to equal the winding number of the clutching function, what is that number? Enter an integer.",
      "On the equator conjugation is inversion. The winding number is 4-1=3, equal to the first Chern number under the stated convention."
    ]
  },
  "at10.dieck.ch14.q08": {
    "source": [
      "\\(S^2\\)의 각 반구 위 자명한 랭크 2 복소벡터 다발을 적도에서 \\(g(z)=\\operatorname{diag}(z,z^{-1})\\)로 붙인다. 옳은 설명은?",
      "\\(g\\)는 \\(SU(2)\\) 안의 루프이고 \\(SU(2)\\cong S^3\\)이므로 영호모토픽이다. 따라서 붙인 랭크 2 다발은 자명하다. 두 대각 성분은 각각 감김수 \\(1,-1\\)로 비자명한 복소직선 다발을 준다.",
      "랭크 2 다발과 두 대각 직선 다발이 모두 비자명하다.",
      "랭크 2 다발이 자명이므로 두 대각 직선 다발도 각각 자명하다.",
      "랭크 2 다발은 자명이지만 두 대각 직선 다발은 각각 비자명하다.",
      "대각 성분에 역원을 포함하므로 붙임 함수가 가역이 아니다."
    ],
    "en": [
      "Glue trivial rank-2 complex vector bundles on the two hemispheres of \\(S^2\\) via \\(g(z)=\\operatorname{diag}(z,z^{-1})\\) on the equator. Which statement is correct?",
      "The loop \\(g\\) lies in \\(SU(2)\\cong S^3\\), so it is null-homotopic and the clutched rank-2 bundle is trivial. The diagonal factors give two nontrivial line bundles with winding numbers \\(1,-1\\).",
      "The rank-2 bundle and both diagonal line bundles are nontrivial.",
      "The rank-2 bundle is trivial, so each diagonal line bundle is trivial.",
      "The rank-2 bundle is trivial, but both diagonal line bundles are nontrivial.",
      "The clutching function is not invertible because it contains a reciprocal entry."
    ]
  },
  "at10.dieck.ch14.q09": {
    "source": [
      "\\(S^1\\) 위 실직선 다발 L이 비자명하다. \\(L^{\\oplus 5}\\)에 자명 실직선 다발을 직접합하여 방향 가능하게 만들 수 없다. 대신 L의 복사본을 추가할 때 방향 가능하게 만드는 최소 추가 개수는? 정수로 입력하시오.",
      "전이행렬의 행렬식 부호는 복사본 개수의 홀짝에 따라 결정된다. 5는 홀수이고 6은 짝수이므로 하나가 필요하다."
    ],
    "en": [
      "Let L be the nontrivial real line bundle over \\(S^1\\). Adding trivial real lines to \\(L^{\\oplus 5}\\) cannot make it orientable. What is the minimum number of additional copies of L needed to make it orientable? Enter an integer.",
      "The determinant sign of the transition matrix depends on the parity of the number of copies. Five is odd and six is even, so one additional copy is needed."
    ]
  }
});
