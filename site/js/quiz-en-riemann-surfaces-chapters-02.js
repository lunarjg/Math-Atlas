// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "rs02.forster.ch12.q01": {
    "source": [
      "층 \\(\\mathcal O\\)에 대해 \\(H^0(X,\\mathcal O)\\)는 무엇인가?",
      "0차 코호몰로지는 전역 단면이다.",
      "국소 상수 함수",
      "전역 정칙 함수",
      "유리형 함수의 극점 집합",
      "정칙 1-형식"
    ],
    "en": [
      "For the sheaf \\(\\mathcal O\\), what is \\(H^0(X,\\mathcal O)\\)?",
      "Degree-zero cohomology consists of global sections.",
      "Locally constant functions",
      "Global holomorphic functions",
      "Pole sets of meromorphic functions",
      "Holomorphic 1-forms"
    ]
  },
  "rs02.forster.ch12.q02": {
    "source": [
      "연결 콤팩트 리만 곡면 \\(X\\)에서 \\(\\dim_{\\mathbb C}H^0(X,\\mathcal O^3)\\)을 구하라. 답은 정수로 입력하라.",
      "최대 절댓값 원리에 의해 각 성분은 상수이다."
    ],
    "en": [
      "For a connected compact Riemann surface \\(X\\), find \\(\\dim_{\\mathbb C}H^0(X,\\mathcal O^3)\\). Enter an integer.",
      "Each component is constant by the maximum modulus principle."
    ]
  },
  "rs02.forster.ch12.q03": {
    "source": [
      "두 열린집합 덮개에서 Čech 부호를 \\(\\delta s=s_1-s_0\\)로 정한다. \\(s_0=z^2,s_1=2z\\)일 때 공통부분의 coboundary는?",
      "정의에 따라 두 제한의 차를 취한다.",
      "\\(z^2+2z\\)",
      "\\(z^2-2z\\)",
      "\\(2z-z^2\\)",
      "\\(0\\)"
    ],
    "en": [
      "For a two-set cover use the Čech convention \\(\\delta s=s_1-s_0\\). If \\(s_0=z^2,s_1=2z\\), what is the coboundary on the overlap?",
      "Subtract the two restrictions in the specified order.",
      "\\(z^2+2z\\)",
      "\\(z^2-2z\\)",
      "\\(2z-z^2\\)",
      "\\(0\\)"
    ]
  },
  "rs02.forster.ch12.q04": {
    "source": [
      "비콤팩트 리만 곡면 \\(\\mathbb C\\)에서 모든 전역 정칙 함수는 상수이다.",
      "함수 \\(z\\mapsto z\\)가 반례이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every global holomorphic function on the noncompact Riemann surface \\(\\mathbb C\\) is constant.",
      "The function \\(z\\mapsto z\\) is a counterexample.",
      "True",
      "False"
    ]
  },
  "rs02.forster.ch12.q05": {
    "source": [
      "세 열린집합의 공통부분에서 가법층의 1-cochain이 \\(c_{01}=2,c_{12}=5,c_{02}=7\\)이다. \\((\\delta c)_{012}=c_{12}-c_{02}+c_{01}\\)의 값은?",
      "교대합은 0이다.",
      "0",
      "4",
      "10",
      "14"
    ],
    "en": [
      "On a triple overlap a 1-cochain of an additive sheaf has \\(c_{01}=2,c_{12}=5,c_{02}=7\\). What is \\((\\delta c)_{012}=c_{12}-c_{02}+c_{01}\\)?",
      "The alternating sum is zero.",
      "0",
      "4",
      "10",
      "14"
    ]
  },
  "rs02.forster.ch12.q06": {
    "source": [
      "\\(\\mathbb P^1\\)의 표준 두 아핀 차트에서 \\(\\mathcal O(-4)\\)의 성분을 첫 차트 기준으로 쓰면 coboundary는 \\(z^{-4}g(1/z)-f(z)\\)이다. 두 함수는 entire이다. 어느 Laurent 단항식이 비영 1차 코호몰로지류를 나타내는가?",
      "음이 아닌 지수와 \\(-4\\) 이하 지수는 제거되지만 \\(-3,-2,-1\\)은 남는다. 두 차트와 교집합이 모두 Stein이므로 Čech 계산이 층 코호몰로지를 계산한다.",
      "\\(z^2\\)",
      "\\(z^{-5}\\)",
      "\\(z^{-2}\\)",
      "\\(1\\)"
    ],
    "en": [
      "On the two standard affine charts of \\(\\mathbb P^1\\), coboundaries for \\(\\mathcal O(-4)\\), expressed in the first frame, are \\(z^{-4}g(1/z)-f(z)\\), with both functions entire. Which Laurent monomial represents a nonzero first cohomology class?",
      "Nonnegative powers and powers at most \\(-4\\) can be removed, but \\(-3,-2,-1\\) survive. The charts and their intersection are Stein, so Čech cohomology computes sheaf cohomology.",
      "\\(z^2\\)",
      "\\(z^{-5}\\)",
      "\\(z^{-2}\\)",
      "\\(1\\)"
    ]
  },
  "rs02.forster.ch12.q07": {
    "source": [
      "종수 \\(4\\)인 연결 콤팩트 리만 곡면 \\(X\\)에서 \\(\\mathcal L\\)을 모노드로미가 비자명한 랭크 \\(1\\)의 복소 국소계라 하자. \\(\\dim_{\\mathbb C}H^1(X,\\mathcal L)\\)을 구하라. 답은 정수로 입력하라.",
      "비자명한 모노드로미로 \\(H^0(X,\\mathcal L)=0\\)이고 쌍대 국소계를 쓰는 Poincaré 쌍대성으로 \\(H^2(X,\\mathcal L)=0\\)이다. 국소 계수 세포 코사슬 복합체에서 각 세포는 \\(1\\)차원을 기여하므로 Euler 특성은 \\(2-2\\cdot4=-6\\)이다. 따라서 \\(h^1=6\\)이다."
    ],
    "en": [
      "On a connected compact Riemann surface \\(X\\) of genus \\(4\\), let \\(\\mathcal L\\) be a rank-one complex local system with nontrivial monodromy. Compute \\(\\dim_{\\mathbb C}H^1(X,\\mathcal L)\\). Enter an integer.",
      "Nontrivial monodromy gives \\(H^0(X,\\mathcal L)=0\\), and Poincaré duality with the dual local system gives \\(H^2(X,\\mathcal L)=0\\). Each cell contributes one dimension in the cellular cochain complex with local coefficients, so its Euler characteristic is \\(2-2\\cdot4=-6\\); therefore \\(h^1=6\\)."
    ]
  },
  "rs02.forster.ch12.q08": {
    "source": [
      "\\(X=\\mathbb C\\setminus\\{0,1\\}\\)에서 상수층의 \\(H^1(X,\\mathbb C_X)\\)와 정칙 함수층의 \\(H^1(X,\\mathcal O)\\)를 비교하자. 이 순서로 두 복소 차원은?",
      "두 점을 뺀 평면은 두 원의 쐐기합과 호모토피 동치이므로 상수층 코호몰로지는 \\(2\\)차원이다. 열린 리만 곡면은 Stein이므로 Cartan 정리 B를 정칙 함수층에 적용하면 \\(0\\)차원이다.",
      "\\((0,2)\\)",
      "\\((2,2)\\)",
      "\\((0,0)\\)",
      "\\((2,0)\\)"
    ],
    "en": [
      "On \\(X=\\mathbb C\\setminus\\{0,1\\}\\), compare \\(H^1(X,\\mathbb C_X)\\) for the constant sheaf and \\(H^1(X,\\mathcal O)\\) for the holomorphic function sheaf. What are their complex dimensions, in that order?",
      "The punctured plane retracts up to homotopy to a wedge of two circles, so the constant sheaf gives dimension \\(2\\). The open Riemann surface is Stein, so Cartan theorem B gives dimension \\(0\\) for the holomorphic sheaf.",
      "\\((0,2)\\)",
      "\\((2,2)\\)",
      "\\((0,0)\\)",
      "\\((2,0)\\)"
    ]
  },
  "rs02.forster.ch12.q09": {
    "source": [
      "\\(\\mathbb P^1\\)에서 \\(E=\\mathcal O(-6)\\oplus\\mathcal O(2)\\oplus\\mathcal O(-2)\\)이다. \\(\\dim_{\\mathbb C}H^1(\\mathbb P^1,E)\\)를 구하라. 답은 정수로 입력하라.",
      "표준 아핀 덮개의 Laurent 몫에서 \\(h^1(\\mathcal O(n))=\\max(0,-n-1)\\)이다. 직합에 대해 더하면 \\(5+0+1=6\\)이다."
    ],
    "en": [
      "On \\(\\mathbb P^1\\), let \\(E=\\mathcal O(-6)\\oplus\\mathcal O(2)\\oplus\\mathcal O(-2)\\). Find \\(\\dim_{\\mathbb C}H^1(\\mathbb P^1,E)\\). Enter an integer.",
      "The Laurent quotient for the standard affine cover gives \\(h^1(\\mathcal O(n))=\\max(0,-n-1)\\). Additivity under direct sums gives \\(5+0+1=6\\)."
    ]
  },
  "rs02.forster.ch15.q01": {
    "source": [
      "짧은 완전열 \\(0\\to A\\to B\\to C\\to0\\)의 연결사상은 어느 방향인가?",
      "연결사상은 차수를 하나 올린다.",
      "\\(H^1(C)\\to H^0(A)\\)",
      "\\(H^0(C)\\to H^1(A)\\)",
      "\\(H^0(A)\\to H^1(C)\\)",
      "\\(H^1(B)\\to H^1(A)\\)"
    ],
    "en": [
      "For a short exact sequence of sheaves \\(0\\to A\\to B\\to C\\to0\\), which is the connecting map?",
      "The connecting map raises degree by one.",
      "\\(H^1(C)\\to H^0(A)\\)",
      "\\(H^0(C)\\to H^1(A)\\)",
      "\\(H^0(A)\\to H^1(C)\\)",
      "\\(H^1(B)\\to H^1(A)\\)"
    ]
  },
  "rs02.forster.ch15.q02": {
    "source": [
      "층의 짧은 완전열에서 \\(H^0(B)\\to H^0(C)\\)의 상 차원이 2이고 \\(h^0(C)=7\\)이다. 연결사상 \\(\\partial:H^0(C)\\to H^1(A)\\)의 랭크를 구하라. 답은 정수로 입력하라.",
      "완전성과 차원 정리에 의해 7에서 2를 뺀다."
    ],
    "en": [
      "In a short exact sequence of sheaves, the image of \\(H^0(B)\\to H^0(C)\\) has dimension 2 and \\(h^0(C)=7\\). Find the rank of \\(\\partial:H^0(C)\\to H^1(A)\\). Enter an integer.",
      "Exactness and rank-nullity give 7 minus 2."
    ]
  },
  "rs02.forster.ch15.q03": {
    "source": [
      "전역 단면 \\(c\\)의 국소 lift가 \\(b_i\\)이다. Čech 부호를 \\(\\delta b_{ij}=b_j-b_i\\)로 정할 때 연결류의 대표는?",
      "차이는 몫에서 0이므로 핵층에 속한다.",
      "\\(b_j-b_i\\)",
      "\\(b_i-b_j\\)",
      "\\(b_i+b_j\\)",
      "\\(c|_{U_i\\cap U_j}\\)"
    ],
    "en": [
      "Let \\(b_i\\) be local lifts of a global section \\(c\\). With Čech sign \\(\\delta b_{ij}=b_j-b_i\\), what represents the connecting class?",
      "The difference vanishes in the quotient and hence lies in the kernel sheaf.",
      "\\(b_j-b_i\\)",
      "\\(b_i-b_j\\)",
      "\\(b_i+b_j\\)",
      "\\(c|_{U_i\\cap U_j}\\)"
    ]
  },
  "rs02.forster.ch15.q04": {
    "source": [
      "층의 전사 \\(B\\to C\\)는 모든 공간에서 전역 단면의 전사를 유도한다.",
      "콤팩트 연결 곡면에서 서로 다른 두 점의 값으로 가는 \\(\\mathcal O\\to\\mathbb C_p\\oplus\\mathbb C_q\\)는 층 전사이나 전역 상은 대각선뿐이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A surjective sheaf morphism \\(B\\to C\\) induces a surjection on global sections on every space.",
      "On a connected compact surface, evaluation \\(\\mathcal O\\to\\mathbb C_p\\oplus\\mathbb C_q\\) at two distinct points is a sheaf surjection, but its global image is only the diagonal.",
      "True",
      "False"
    ]
  },
  "rs02.forster.ch15.q05": {
    "source": [
      "짧은 완전열에서 전역 단면 \\(c\\in H^0(C)\\)가 전역 lift를 갖기 위한 필요충분조건은?",
      "연결사상의 핵은 직전 사상의 상이다.",
      "\\(H^0(A)=0\\)",
      "\\(H^1(B)=0\\)",
      "\\(\\partial c=0\\)",
      "\\(c=0\\)"
    ],
    "en": [
      "In a short exact sequence, what is necessary and sufficient for \\(c\\in H^0(C)\\) to admit a global lift?",
      "The kernel of the connecting map is the image of the preceding map.",
      "\\(H^0(A)=0\\)",
      "\\(H^1(B)=0\\)",
      "\\(\\partial c=0\\)",
      "\\(c=0\\)"
    ]
  },
  "rs02.forster.ch15.q06": {
    "source": [
      "\\(X=\\mathbb C^*\\)에서 지수열 \\(0\\to\\mathbb Z_X\\to\\mathcal O\\xrightarrow{\\exp(2\\pi i\\cdot)}\\mathcal O^*\\to1\\)을 사용한다. \\(z^3\\)의 연결류를 양의 방향 원의 winding number로 식별하면?",
      "정규화된 로그의 양의 방향 해석적 연속은 3만큼 증가한다.",
      "0",
      "-3",
      "1",
      "3"
    ],
    "en": [
      "On \\(X=\\mathbb C^*\\), use the exponential sequence \\(0\\to\\mathbb Z_X\\to\\mathcal O\\xrightarrow{\\exp(2\\pi i\\cdot)}\\mathcal O^*\\to1\\). Identify the connecting class of \\(z^3\\) by its winding number around the positively oriented circle.",
      "Analytic continuation of the normalized logarithm in the positive direction increases it by 3.",
      "0",
      "-3",
      "1",
      "3"
    ]
  },
  "rs02.forster.ch15.q07": {
    "source": [
      "종수 3인 연결 콤팩트 리만 곡면에서 유효 약수 \\(D\\)의 차수가 9이다. 주부분층 \\(P=\\mathcal O(D)/\\mathcal O\\)에 대한 연결사상 \\(H^0(P)\\to H^1(\\mathcal O)\\)의 랭크를 구하라. 답은 정수로 입력하라.",
      "\\(\\deg D>2g-2\\)이므로 Serre 쌍대성으로 \\(H^1(\\mathcal O(D))=0\\)이다. 따라서 연결사상은 3차원 공간으로 전사이다."
    ],
    "en": [
      "On a connected compact Riemann surface of genus 3, an effective divisor \\(D\\) has degree 9. Find the rank of the connecting map \\(H^0(P)\\to H^1(\\mathcal O)\\) for the principal-parts sheaf \\(P=\\mathcal O(D)/\\mathcal O\\). Enter an integer.",
      "Since \\(\\deg D>2g-2\\), Serre duality gives \\(H^1(\\mathcal O(D))=0\\). The connecting map is therefore onto a three-dimensional space."
    ]
  },
  "rs02.forster.ch15.q08": {
    "source": [
      "연결 콤팩트 리만 곡면에서 서로 다른 점 \\(p,q\\)의 단순 주부분을 지정한다. 국소 좌표에서 계수가 각각 1과 -1이다. 전역 유리형 함수의 존재를 판정하는 정확한 조건은?",
      "Serre 쌍대성에서 연결류와 정칙 1-형식의 쌍은 주부분과 형식의 곱의 잔여 합이다. 모든 형식에 대해 소멸해야 한다.",
      "계수 합이 0이면 항상 존재",
      "모든 전역 정칙 1-형식에 대해 주부분과의 곱의 잔여 합이 0",
      "두 점의 좌표가 같으면 존재",
      "곡면이 콤팩트이면 항상 불가능"
    ],
    "en": [
      "On a connected compact Riemann surface prescribe simple principal parts at distinct points \\(p,q\\), with coefficients 1 and -1 in chosen local coordinates. What is the exact criterion for a global meromorphic function with these principal parts and no other poles?",
      "Under Serre duality the connecting class pairs with a holomorphic differential by the sum of residues of its product with the principal parts. This must vanish for every such differential.",
      "Always exists if the coefficients sum to zero",
      "The sum of residues of the products with the principal parts vanishes for every global holomorphic differential",
      "Exists if the two points have the same coordinate",
      "Always impossible on a compact surface"
    ]
  },
  "rs02.forster.ch15.q09": {
    "source": [
      "\\(X=\\mathbb P^1\\)에서 서로 다른 네 점의 길이 2의 제트(값과 1차 미분)을 취하는 층 전사 \\(\\mathcal O(5)\\to J\\)를 생각하라. \\(J=\\mathcal O(5)/\\mathcal O(5)(-2p_1-2p_2-2p_3-2p_4)\\)이다. 전역 jet 사상의 여핵 차원은? 답은 정수로 입력하라.",
      "핵층은 \\(\\mathcal O(-3)\\)이고 \\(H^1(\\mathcal O(5))=0\\)이다. 완전열에 의해 여핵은 \\(H^1(\\mathcal O(-3))\\)와 동형이므로 차원은 2이다."
    ],
    "en": [
      "On \\(X=\\mathbb P^1\\), consider the sheaf surjection \\(\\mathcal O(5)\\to J\\) taking length-two jets (value and first derivative) at four distinct points, where \\(J=\\mathcal O(5)/\\mathcal O(5)(-2p_1-2p_2-2p_3-2p_4)\\). What is the dimension of the cokernel of the global jet map? Enter an integer.",
      "The kernel sheaf is \\(\\mathcal O(-3)\\) and \\(H^1(\\mathcal O(5))=0\\). Exactness identifies the cokernel with \\(H^1(\\mathcal O(-3))\\), of dimension 2."
    ]
  }
});
