// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt05.ms.ch15.q01": {
    "source": [
      "기저는 \\(\\mathbb{CP}^2\\)이고 \\(x=c_1(\\mathcal O(1))\\)이다. 복소 선다발 \\(L\\)의 \\(c_1(L)=3x\\)이다. 실수화 \\(L_{\\mathbb R}\\)의 \\(p_1\\)은?",
      "\\(p_1(L_{\\mathbb R})=c_1(L)^2=9x^2\\)이다.",
      "\\(3x^2\\)",
      "\\(-9x^2\\)",
      "\\(9x^2\\)",
      "\\(0\\)"
    ],
    "en": [
      "The base is \\(\\mathbb{CP}^2\\), with \\(x=c_1(\\mathcal O(1))\\). A complex line bundle \\(L\\) has \\(c_1(L)=3x\\). What is \\(p_1\\) of its underlying real bundle \\(L_{\\mathbb R}\\)?",
      "\\(p_1(L_{\\mathbb R})=c_1(L)^2=9x^2\\).",
      "\\(3x^2\\)",
      "\\(-9x^2\\)",
      "\\(9x^2\\)",
      "\\(0\\)"
    ]
  },
  "dt05.ms.ch15.q02": {
    "source": [
      "기저는 \\(\\mathbb{CP}^2\\)이고 \\(x=c_1(\\mathcal O(1))\\)이다. 복소 다발 \\(E\\)의 \\(c_1=2x,c_2=3x^2\\)이다. 켤레 다발 \\(\\bar E\\)의 실수화의 \\(p_1\\)은?",
      "켤레는 \\(c_1\\)의 부호만 바꾸며 \\(p_1=c_1^2-2c_2=-2x^2\\)이다.",
      "\\(2x^2\\)",
      "\\(-2x^2\\)",
      "\\(4x^2\\)",
      "\\(-6x^2\\)"
    ],
    "en": [
      "The base is \\(\\mathbb{CP}^2\\), with \\(x=c_1(\\mathcal O(1))\\). A complex bundle \\(E\\) has \\(c_1=2x,c_2=3x^2\\). What is \\(p_1\\) of the underlying real bundle of \\(\\bar E\\)?",
      "Conjugation negates \\(c_1\\) and preserves \\(c_2\\), so \\(p_1=c_1^2-2c_2=-2x^2\\).",
      "\\(2x^2\\)",
      "\\(-2x^2\\)",
      "\\(4x^2\\)",
      "\\(-6x^2\\)"
    ]
  },
  "dt05.ms.ch15.q03": {
    "source": [
      "\\(\\mathbb{CP}^4\\)에서 \\(x=c_1(\\mathcal O(1))\\)이다. 접다발의 \\(p_2\\)에서 \\(x^4\\)의 계수는? 답은 정수로 입력하라.",
      "오일러 완전열로 \\(p(T)=(1+x^2)^5\\)이므로 계수는 \\(\\binom52=10\\)이다."
    ],
    "en": [
      "On \\(\\mathbb{CP}^4\\), let \\(x=c_1(\\mathcal O(1))\\). Find the coefficient of \\(x^4\\) in \\(p_2\\) of the tangent bundle. Enter an integer.",
      "The Euler sequence gives \\(p(T)=(1+x^2)^5\\), so the coefficient is \\(\\binom52=10\\)."
    ]
  },
  "dt05.ms.ch15.q04": {
    "source": [
      "실수 다발 \\(V\\)에 대해 \\(V\\oplus\\mathbb R^3\\)가 자명하다. 반드시 성립하는 것은?",
      "안정화는 Pontrjagin 류를 보존하므로 모든 양의 차수 Pontrjagin 류가 사라진다.",
      "모든 양의 차수 Pontrjagin 류가 0이다.",
      "V는 반드시 자명하다.",
      "V의 랭크는 3이다.",
      "기저공간은 축약 가능하다."
    ],
    "en": [
      "For a real bundle \\(V\\), suppose \\(V\\oplus\\mathbb R^3\\) is trivial. What must hold?",
      "Stabilization preserves Pontrjagin classes, so all positive-degree Pontrjagin classes vanish.",
      "All positive-degree Pontrjagin classes vanish.",
      "V must be trivial.",
      "V has rank 3.",
      "The base is contractible."
    ]
  },
  "dt05.ms.ch15.q05": {
    "source": [
      "복소 지향을 준 복소 선다발의 실수화에서 지향을 뒤집으면 \\(p_1\\)도 부호가 바뀐다.",
      "Pontrjagin 류는 지향과 무관하다. Euler 류만 지향 반전에 따라 부호가 바뀐다.",
      "참",
      "거짓"
    ],
    "en": [
      "Reversing the orientation of the underlying real bundle of a complex line bundle changes the sign of \\(p_1\\).",
      "Pontrjagin classes are independent of orientation; the Euler class changes sign under orientation reversal.",
      "True",
      "False"
    ]
  },
  "dt05.ms.ch15.q06": {
    "source": [
      "\\(\\mathbb{CP}^2\\) 위 복소 랭크 2 다발 \\(E\\)가 \\(c_1=0,c_2=-4x^2\\)를 만족한다. \\(E_{\\mathbb R}\\)가 지향된 실수 랭크 2 다발 두 개의 직합이라면 가능한 Euler 류 쌍은? \\(x=c_1(\\mathcal O(1))\\)이고 복소 지향을 사용한다.",
      "Euler 류의 곱은 \\(-4x^2\\), 제곱의 합은 \\(p_1=8x^2\\)이어야 한다. 따라서 계수는 2와 -2이며, \\(\\mathcal O(2)\\oplus\\mathcal O(-2)\\)가 이 자료를 실현한다.",
      "\\((x,-4x)\\)",
      "\\((2x,2x)\\)",
      "\\((0,-4x)\\)",
      "\\((2x,-2x)\\)"
    ],
    "en": [
      "A complex rank-two bundle \\(E\\) on \\(\\mathbb{CP}^2\\) has \\(c_1=0,c_2=-4x^2\\). If \\(E_{\\mathbb R}\\) splits as an oriented sum of two oriented real rank-two bundles, which Euler class pair is possible? Use \\(x=c_1(\\mathcal O(1))\\) and the complex orientation.",
      "The product of Euler classes must be \\(-4x^2\\) and the sum of their squares must be \\(p_1=8x^2\\). Thus the coefficients are 2 and -2. The bundle \\(\\mathcal O(2)\\oplus\\mathcal O(-2)\\) realizes these data.",
      "\\((x,-4x)\\)",
      "\\((2x,2x)\\)",
      "\\((0,-4x)\\)",
      "\\((2x,-2x)\\)"
    ]
  },
  "dt05.ms.ch15.q07": {
    "source": [
      "\\(\\mathbb{CP}^4\\)에서 \\(x=c_1(\\mathcal O(1))\\)이다. 양의 정수 \\(k\\)에 대해 \\(V=(\\mathcal O(1)\\oplus\\mathcal O(2)\\oplus\\mathcal O(k))_{\\mathbb R}\\)이고 \\(p_2(V)=84x^4\\)이다. \\(k\\)를 구하라.",
      "총 Pontrjagin 류는 \\((1+x^2)(1+4x^2)(1+k^2x^2)\\)이다. \\(x^4\\)의 계수는 \\(4+5k^2\\)이므로 \\(k^2=16\\)이고 \\(k=4\\)이다."
    ],
    "en": [
      "On \\(\\mathbb{CP}^4\\), write \\(x=c_1(\\mathcal O(1))\\). For a positive integer \\(k\\), suppose \\(V=(\\mathcal O(1)\\oplus\\mathcal O(2)\\oplus\\mathcal O(k))_{\\mathbb R}\\) satisfies \\(p_2(V)=84x^4\\). Find \\(k\\).",
      "The total Pontrjagin class is \\((1+x^2)(1+4x^2)(1+k^2x^2)\\). The coefficient of \\(x^4\\) is \\(4+5k^2\\), so \\(k^2=16\\) and \\(k=4\\)."
    ]
  },
  "dt05.ms.ch15.q08": {
    "source": [
      "\\(\\mathbb{CP}^4\\) 위 실수 다발 \\(V\\)가 \\(T\\mathbb{CP}^4\\oplus V\\) 자명 조건을 만족한다. \\(p_2(V)\\)는? \\(x=c_1(\\mathcal O(1))\\).",
      "정수 코호몰로지에 비틀림이 없으므로 곱 공식으로 \\(p(V)=(1+x^2)^{-5}=1-5x^2+15x^4\\)이다.",
      "\\(-10x^4\\)",
      "\\(15x^4\\)",
      "\\(25x^4\\)",
      "\\(10x^4\\)"
    ],
    "en": [
      "A real bundle \\(V\\) on \\(\\mathbb{CP}^4\\) satisfies that \\(T\\mathbb{CP}^4\\oplus V\\) is trivial. What is \\(p_2(V)\\)? Let \\(x=c_1(\\mathcal O(1))\\).",
      "Integral cohomology is torsion-free, so the product formula gives \\(p(V)=(1+x^2)^{-5}=1-5x^2+15x^4\\).",
      "\\(-10x^4\\)",
      "\\(15x^4\\)",
      "\\(25x^4\\)",
      "\\(10x^4\\)"
    ]
  },
  "dt05.ms.ch15.q09": {
    "source": [
      "\\(\\mathbb{CP}^2\\times\\mathbb{CP}^2\\)의 두 양의 생성원을 \\(x,y\\)라 하자. \\(E=\\mathcal O(1,2)\\oplus\\mathcal O(2,-1)\\)에서 \\(\\mathcal O(a,b)\\)의 첫 Chern 류는 \\(ax+by\\)이다. \\(p_2(E_{\\mathbb R})\\)의 \\(x^2y^2\\) 계수는? 답은 정수로 입력하라.",
      "\\(p_2=((x+2y)(2x-y))^2=(2x^2+3xy-2y^2)^2\\)이므로 계수는 \\(9-8=1\\)이다."
    ],
    "en": [
      "Let \\(x,y\\) be the positive generators on \\(\\mathbb{CP}^2\\times\\mathbb{CP}^2\\). For \\(E=\\mathcal O(1,2)\\oplus\\mathcal O(2,-1)\\), use \\(c_1(\\mathcal O(a,b))=ax+by\\). Find the coefficient of \\(x^2y^2\\) in \\(p_2(E_{\\mathbb R})\\). Enter an integer.",
      "\\(p_2=((x+2y)(2x-y))^2=(2x^2+3xy-2y^2)^2\\), giving coefficient \\(9-8=1\\)."
    ]
  },
  "dt05.ms.ch16.q01": {
    "source": [
      "복소 지향을 준 \\(M=\\mathbb{CP}^2\\)의 Chern 수 \\(\\langle c_2,[M]\\rangle\\)는?",
      "최고 Chern 수는 Euler 지표이며 세 개의 짝수 차원 세포가 있으므로 3이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "What is the Chern number \\(\\langle c_2,[M]\\rangle\\) of \\(M=\\mathbb{CP}^2\\) with its complex orientation?",
      "The top Chern number equals the Euler characteristic, which is 3 by the three even-dimensional cells.",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "dt05.ms.ch16.q02": {
    "source": [
      "복소 지향의 \\(M=\\mathbb{CP}^3\\)에서 \\(\\langle c_1^3,[M]\\rangle\\)을 구하라. 답은 정수로 입력하라.",
      "\\(c_1=4x\\)이고 \\(\\langle x^3,[M]\\rangle=1\\)이므로 64이다."
    ],
    "en": [
      "Find \\(\\langle c_1^3,[M]\\rangle\\) for \\(M=\\mathbb{CP}^3\\) with its complex orientation. Enter an integer.",
      "Since \\(c_1=4x\\) and \\(\\langle x^3,[M]\\rangle=1\\), the answer is 64."
    ]
  },
  "dt05.ms.ch16.q03": {
    "source": [
      "복소 지향의 \\(M=\\mathbb{CP}^2\\)의 지향만 반전한 \\(-M\\)의 Pontrjagin 수 \\(\\langle p_1,[-M]\\rangle\\)은?",
      "\\(p_1=3x^2\\)는 그대로이고 기본류만 부호가 바뀌므로 -3이다.",
      "-3",
      "3",
      "0",
      "-9"
    ],
    "en": [
      "Let \\(M=\\mathbb{CP}^2\\) have its complex orientation. What is the Pontrjagin number \\(\\langle p_1,[-M]\\rangle\\) after reversing only the orientation?",
      "The class \\(p_1=3x^2\\) is unchanged, while the fundamental class changes sign, giving -3.",
      "-3",
      "3",
      "0",
      "-9"
    ]
  },
  "dt05.ms.ch16.q04": {
    "source": [
      "복소 지향을 준 \\(M=\\mathbb{CP}^1\\times\\mathbb{CP}^1\\)에서 \\(\\langle c_1^2,[M]\\rangle\\)은?",
      "\\(c_1=2x+2y\\), \\(x^2=y^2=0\\)이고 \\(\\langle xy,[M]\\rangle=1\\)이므로 8이다.",
      "0",
      "4",
      "16",
      "8"
    ],
    "en": [
      "For \\(M=\\mathbb{CP}^1\\times\\mathbb{CP}^1\\) with its complex orientation, what is \\(\\langle c_1^2,[M]\\rangle\\)?",
      "\\(c_1=2x+2y\\), \\(x^2=y^2=0\\), and \\(\\langle xy,[M]\\rangle=1\\), giving 8.",
      "0",
      "4",
      "16",
      "8"
    ]
  },
  "dt05.ms.ch16.q05": {
    "source": [
      "닫힌 거의 복소 다양체의 거의 복소 구조 \\(J\\)를 \\(-J\\)로 바꾸고 각각 유도된 복소 지향을 사용하면 모든 Chern 수는 그대로이다.",
      "복소 차원 \\(n\\)에서 각 최고차 Chern 단항식과 기본류가 모두 \\((-1)^n\\)배 되므로 평가값은 같다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a closed almost complex manifold, replacing its almost complex structure \\(J\\) by \\(-J\\) leaves all Chern numbers unchanged when each structure is given its induced complex orientation.",
      "In complex dimension \\(n\\), both every top-degree Chern monomial and the fundamental class acquire the factor \\((-1)^n\\), so the evaluations are unchanged.",
      "True",
      "False"
    ]
  },
  "dt05.ms.ch16.q06": {
    "source": [
      "복소 지향의 \\(M=\\mathbb{CP}^2\\times\\mathbb{CP}^2\\)에서 \\(\\langle p_1^2,[M]\\rangle\\)을 구하라. 답은 정수로 입력하라.",
      "\\(p_1=3x^2+3y^2\\)이고 \\(x^3=y^3=0\\)이다. 제곱의 최고차 항은 \\(18x^2y^2\\)이며 그 평가는 18이다."
    ],
    "en": [
      "Find \\(\\langle p_1^2,[M]\\rangle\\) for \\(M=\\mathbb{CP}^2\\times\\mathbb{CP}^2\\) with its complex orientation. Enter an integer.",
      "\\(p_1=3x^2+3y^2\\) and \\(x^3=y^3=0\\). Squaring gives the top-degree term \\(18x^2y^2\\), whose evaluation is 18."
    ]
  },
  "dt05.ms.ch16.q07": {
    "source": [
      "복소 지향의 매끄러운 3차 초곡면 \\(X\\subset\\mathbb{CP}^3\\)의 Pontrjagin 수는? \\(h\\)는 초평면류의 제한이다.",
      "법다발은 \\(\\mathcal O(3)|_X\\)이므로 \\(p_1(TX)=(4-9)h^2\\)이다. \\(\\langle h^2,[X]\\rangle=3\\)이므로 -15이다.",
      "-5",
      "-15",
      "15",
      "12"
    ],
    "en": [
      "What is the Pontrjagin number of a smooth cubic hypersurface \\(X\\subset\\mathbb{CP}^3\\) with its complex orientation? Let \\(h\\) be the restricted hyperplane class.",
      "The normal bundle is \\(\\mathcal O(3)|_X\\), so \\(p_1(TX)=(4-9)h^2\\). Since \\(\\langle h^2,[X]\\rangle=3\\), the number is -15.",
      "-5",
      "-15",
      "15",
      "12"
    ]
  },
  "dt05.ms.ch16.q08": {
    "source": [
      "지향된 닫힌 실수 4차원 다양체 \\(M\\)의 Euler 지표는 3, 부호수는 -1이다. 주어진 지향을 유도하는 거의 복소 구조가 있다면 그 Chern 수 \\(\\langle c_1^2,[M]\\rangle\\)는?",
      "최고 Chern 수는 \\(\\chi(M)=3\\)이고 부호수 정리에 따라 \\(\\langle p_1,[M]\\rangle=3\\sigma(M)=-3\\)이다. \\(p_1=c_1^2-2c_2\\)이므로 필요한 Chern 수는 \\(-3+6=3\\)이다.",
      "-9",
      "-3",
      "3",
      "9"
    ],
    "en": [
      "A closed oriented real four-manifold \\(M\\) has Euler characteristic 3 and signature -1. If it admits an almost complex structure inducing the given orientation, what is its Chern number \\(\\langle c_1^2,[M]\\rangle\\)?",
      "The top Chern number is \\(\\chi(M)=3\\), and the signature theorem gives \\(\\langle p_1,[M]\\rangle=3\\sigma(M)=-3\\). Since \\(p_1=c_1^2-2c_2\\), the required Chern number is \\(-3+6=3\\).",
      "-9",
      "-3",
      "3",
      "9"
    ]
  },
  "dt05.ms.ch16.q09": {
    "source": [
      "복소 지향의 매끄러운 4차 초곡면 \\(X\\subset\\mathbb{CP}^4\\)에서 \\(\\langle c_1c_2,[X]\\rangle\\)을 구하라. \\(h\\)는 초평면류의 제한이다. 답은 정수로 입력하라.",
      "접다발과 법다발의 완전열에서 \\(c(TX)=(1+h)^5/(1+4h)\\)이다. 따라서 \\(c_1=h\\), \\(c_2=(10-20+16)h^2=6h^2\\)이고 \\(\\langle h^3,[X]\\rangle=4\\)이므로 24이다."
    ],
    "en": [
      "Find \\(\\langle c_1c_2,[X]\\rangle\\) for a smooth quartic hypersurface \\(X\\subset\\mathbb{CP}^4\\) with its complex orientation. Let \\(h\\) be the restricted hyperplane class. Enter an integer.",
      "The tangent-normal exact sequence gives \\(c(TX)=(1+h)^5/(1+4h)\\). Thus \\(c_1=h\\) and \\(c_2=(10-20+16)h^2=6h^2\\). Since \\(\\langle h^3,[X]\\rangle=4\\), the answer is 24."
    ]
  }
});
