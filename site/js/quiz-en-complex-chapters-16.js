// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx16.freitag.ch05.q01": {
    "source": [
      "격자 \\(\\Lambda=\\mathbb Z+2i\\mathbb Z\\)에서 \\(1/2\\)의 몫군 \\(\\mathbb C/\\Lambda\\) 내 위수는?",
      "\\(1/2\\notin\\Lambda\\)이나 \\(2(1/2)=1\\in\\Lambda\\)이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "What is the order of \\(1/2\\) in \\(\\mathbb C/\\Lambda\\) for \\(\\Lambda=\\mathbb Z+2i\\mathbb Z\\)?",
      "\\(1/2\\notin\\Lambda\\), but \\(2(1/2)=1\\in\\Lambda\\).",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "cx16.freitag.ch05.q02": {
    "source": [
      "\\(\\wp_\\Lambda\\)가 격자 \\(\\Lambda\\)의 Weierstrass 함수일 때 \\(\\wp_{3\\Lambda}(3z)\\)는?",
      "정의 급수의 각 항은 격자와 변수를 3배 하면 \\(3^{-2}\\)배 된다.",
      "\\(3\\wp_\\Lambda(z)\\)",
      "\\(9\\wp_\\Lambda(z)\\)",
      "\\(\\wp_\\Lambda(z)/9\\)",
      "\\(\\wp_\\Lambda(z)/3\\)"
    ],
    "en": [
      "For the Weierstrass function \\(\\wp_\\Lambda\\) of a lattice \\(\\Lambda\\), what is \\(\\wp_{3\\Lambda}(3z)\\)?",
      "Each term of the defining series scales by \\(3^{-2}\\) when the lattice and variable are multiplied by 3.",
      "\\(3\\wp_\\Lambda(z)\\)",
      "\\(9\\wp_\\Lambda(z)\\)",
      "\\(\\wp_\\Lambda(z)/9\\)",
      "\\(\\wp_\\Lambda(z)/3\\)"
    ]
  },
  "cx16.freitag.ch05.q03": {
    "source": [
      "타원함수의 기본 평행사변형 경계에 극점이 없고, 내부 세 극점의 유수가 각각 \\(4,-1,r\\)이다. 정수 \\(r\\)을 구하라.",
      "주기성 때문에 서로 마주 보는 변의 경계 적분이 상쇄된다. 유수 정리로 \\(4-1+r=0\\)이므로 \\(r=-3\\)이다."
    ],
    "en": [
      "An elliptic function has no poles on the boundary of a fundamental parallelogram, and the residues at its three interior poles are \\(4,-1,r\\). Find the integer \\(r\\).",
      "Periodicity makes the integrals over opposite sides cancel. The residue theorem gives \\(4-1+r=0\\), hence \\(r=-3\\)."
    ]
  },
  "cx16.freitag.ch05.q04": {
    "source": [
      "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)가 극점 없이 전 평면에서 정칙이다. 반드시 성립하는 것은?",
      "기본 평행사변형에서 유계이고 주기성으로 전 평면에서 유계이므로 Liouville 정리를 적용한다.",
      "상수이다.",
      "일차 다항식이다.",
      "영점이 무한히 많아야 한다.",
      "격자가 직사각형이어야 한다."
    ],
    "en": [
      "An elliptic function \\(f\\) for \\(\\Lambda\\) is holomorphic on the entire plane. What must hold?",
      "It is bounded on a fundamental parallelogram and hence on the plane by periodicity. Liouville’s theorem applies.",
      "It is constant.",
      "It is a polynomial of degree one.",
      "It must have infinitely many zeros.",
      "The lattice must be rectangular."
    ]
  },
  "cx16.freitag.ch05.q05": {
    "source": [
      "\\(1\\)과 \\(\\sqrt2\\)를 모두 주기로 갖는 전해석함수가 비상수일 수 있다.",
      "정수 선형결합이 실수축에서 조밀하므로 연속성에 의해 모든 실수가 주기이다. 따라서 도함수가 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A nonconstant entire function can have both \\(1\\) and \\(\\sqrt2\\) as periods.",
      "The integer linear combinations are dense in the real axis. Continuity makes every real number a period, so the derivative vanishes.",
      "True",
      "False"
    ]
  },
  "cx16.freitag.ch05.q06": {
    "source": [
      "\\(E=\\mathbb C/\\Lambda\\)에서 서로 다른 점 \\(a,b,c,d\\)에 대해 \\(a+b=c+d\\)가 \\(E\\)에서 성립한다. 약수 \\([a]+[b]-[c]-[d]\\)에 대한 옳은 판정은?",
      "타원곡선의 Abel 정리에 의해 차수가 0이고 군법상 합이 0인 약수는 주약수이다. 함수는 비영 상수배까지 유일하다.",
      "주약수가 아니다.",
      "격자가 정사각형일 때만 주약수이다.",
      "차수가 2이다.",
      "주약수이며 대응 함수는 비영 상수배까지 유일하다."
    ],
    "en": [
      "For distinct points \\(a,b,c,d\\) of \\(E=\\mathbb C/\\Lambda\\), suppose \\(a+b=c+d\\) in \\(E\\). Which statement about the divisor \\([a]+[b]-[c]-[d]\\) is correct?",
      "By Abel’s theorem for an elliptic curve, a degree-zero divisor whose group sum is zero is principal. Its function is unique up to a nonzero scalar.",
      "It is not principal.",
      "It is principal only for a square lattice.",
      "It has degree 2.",
      "It is principal, with a corresponding function unique up to a nonzero scalar."
    ]
  },
  "cx16.freitag.ch05.q07": {
    "source": [
      "\\(E=\\mathbb C/\\Lambda\\)에서 \\(\\wp\\)의 세 유한 분기값을 \\(e_1,e_2,e_3\\)라 하자. 함수 \\(\\wp^{\\prime}(z)/(\\wp(z)-e_1)^2\\)의 사상 \\(E\\to\\mathbb P^1\\) 차수는? 정수로 답하라.",
      "\\(e_1\\)에 대응하는 반주기에서 분자는 1차 영점, 분모는 4차 영점이다. 원점에서는 분자 3차 극점, 분모 4차 극점이므로 오히려 영점이다. 유일한 극점의 차수는 3이다."
    ],
    "en": [
      "Let \\(e_1,e_2,e_3\\) be the three finite branch values of \\(\\wp\\) on \\(E=\\mathbb C/\\Lambda\\). What is the degree of the map \\(E\\to\\mathbb P^1\\) given by \\(\\wp^{\\prime}(z)/(\\wp(z)-e_1)^2\\)? Enter an integer.",
      "At the half-period corresponding to \\(e_1\\), the numerator vanishes to order 1 and the denominator to order 4. At the origin their pole orders are 3 and 4, giving a zero instead. The only pole has order 3."
    ]
  },
  "cx16.freitag.ch05.q08": {
    "source": [
      "\\(\\Lambda\\subset\\Lambda^{\\prime}\\)가 지수 3의 격자 포함이고 \\(f\\)가 \\(\\Lambda^{\\prime}\\)에 대해 차수 2인 타원함수이다. \\(\\mathbb C/\\Lambda\\)에서의 차수는?",
      "자연 사영은 비분기 3겹 덮개이다. 합성 사상의 차수는 \\(3\\cdot2=6\\)이다.",
      "2",
      "6",
      "3",
      "9"
    ],
    "en": [
      "Let \\(\\Lambda\\subset\\Lambda^{\\prime}\\) be a lattice inclusion of index 3, and let \\(f\\) be an elliptic function of degree 2 for \\(\\Lambda^{\\prime}\\). What is its degree on \\(\\mathbb C/\\Lambda\\)?",
      "The natural projection is an unramified three-sheeted covering. Degrees multiply, giving \\(3\\cdot2=6\\).",
      "2",
      "6",
      "3",
      "9"
    ]
  },
  "cx16.freitag.ch05.q09": {
    "source": [
      "\\(E=\\mathbb C/\\Lambda\\)에서 원점에서만 극점을 허용하고 극점 차수가 최대 5인 타원함수들의 복소 벡터공간 차원은? 정수로 답하라.",
      "종수 1의 Riemann–Roch 정리로 \\(\\ell(5[0])=5\\)이다. 실제 기저는 \\(1,\\wp,\\wp^{\\prime},\\wp^2,\\wp\\wp^{\\prime}\\)이다."
    ],
    "en": [
      "What is the complex dimension of the space of elliptic functions on \\(E=\\mathbb C/\\Lambda\\) with poles allowed only at the origin, of order at most 5? Enter an integer.",
      "Genus-one Riemann–Roch gives \\(\\ell(5[0])=5\\). An explicit basis is \\(1,\\wp,\\wp^{\\prime},\\wp^2,\\wp\\wp^{\\prime}\\)."
    ]
  },
  "cx16.freitag.ch06.q01": {
    "source": [
      "전 모듈러군의 무게 8 모듈러 형식 \\(f\\)에 대해 \\(f(-1/\\tau)\\)는?",
      "행렬 \\(S\\)의 아래 행은 \\((1,0)\\)이므로 변환 인자는 \\(\\tau^8\\)이다.",
      "\\(f(\\tau)\\)",
      "\\(\\tau^{-8}f(\\tau)\\)",
      "\\(\\tau^8 f(\\tau)\\)",
      "\\(-f(\\tau)\\)"
    ],
    "en": [
      "For a modular form \\(f\\) of weight 8 for the full modular group, what is \\(f(-1/\\tau)\\)?",
      "The bottom row of \\(S\\) is \\((1,0)\\), so the automorphy factor is \\(\\tau^8\\).",
      "\\(f(\\tau)\\)",
      "\\(\\tau^{-8}f(\\tau)\\)",
      "\\(\\tau^8 f(\\tau)\\)",
      "\\(-f(\\tau)\\)"
    ]
  },
  "cx16.freitag.ch06.q02": {
    "source": [
      "전 모듈러군에 대해 \\(q=e^{2\\pi i\\tau}\\)에서 모듈러 형식의 전개가 \\(7q^3-2q^4+O(q^5)\\)이다. cusp \\(\\infty\\)에서의 소멸 차수는? 정수로 답하라.",
      "전 모듈러군의 cusp 폭 1인 좌표 \\(q\\)에서 첫 비영 항의 지수는 3이다."
    ],
    "en": [
      "A modular form for the full modular group has expansion \\(7q^3-2q^4+O(q^5)\\) in \\(q=e^{2\\pi i\\tau}\\). What is its vanishing order at the cusp \\(\\infty\\)? Enter an integer.",
      "The first nonzero exponent in the width-one cusp coordinate \\(q\\) is 3."
    ]
  },
  "cx16.freitag.ch06.q03": {
    "source": [
      "전 모듈러군에 대해 \\(E_4,E_6\\)를 상수항 1인 Eisenstein 급수라 하자. 다음 중 무게 12의 cusp form은?",
      "\\(E_4^3-E_6^2=1728\\Delta\\)이고 두 항의 무게는 12, 상수항은 서로 상쇄된다.",
      "\\(E_4^3-E_6^2\\)",
      "\\(E_4E_6\\)",
      "\\(E_4^3+E_6^2\\)",
      "\\(E_6^3\\)"
    ],
    "en": [
      "Let \\(E_4,E_6\\) be the normalized Eisenstein series for the full modular group. Which is a cusp form of weight 12?",
      "\\(E_4^3-E_6^2=1728\\Delta\\); both terms have weight 12 and their constant terms cancel.",
      "\\(E_4^3-E_6^2\\)",
      "\\(E_4E_6\\)",
      "\\(E_4^3+E_6^2\\)",
      "\\(E_6^3\\)"
    ]
  },
  "cx16.freitag.ch06.q04": {
    "source": [
      "자명한 multiplier를 갖는 전 모듈러군의 홀수 정수 무게 모듈러 형식 중 비영 형식이 존재한다.",
      "\\(-I\\)는 모든 점을 고정하지만 홀수 무게에서 인자가 \\(-1\\)이므로 \\(f=-f\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "There exists a nonzero modular form of odd integral weight for the full modular group with trivial multiplier.",
      "\\(-I\\) fixes every point but contributes a factor of \\(-1\\) in odd weight, so \\(f=-f\\).",
      "True",
      "False"
    ]
  },
  "cx16.freitag.ch06.q05": {
    "source": [
      "\\(h\\)가 전 모듈러군에 대한 유리형 모듈러 함수라 하자. 미분 \\(h'(\\tau)\\)은 \\(\\tau\\mapsto-1/\\tau\\) 아래 어떻게 변환되는가?",
      "불변성 \\(h(-1/\\tau)=h(\\tau)\\)을 미분하면 \\(h'(-1/\\tau)/\\tau^2=h'(\\tau)\\)이다.",
      "\\(h'(-1/\\tau)=-h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=\\tau^{-2}h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=\\tau^2h'(\\tau)\\)"
    ],
    "en": [
      "Let \\(h\\) be a meromorphic modular function for the full modular group. How does \\(h'(\\tau)\\) transform under \\(\\tau\\mapsto-1/\\tau\\)?",
      "Differentiate the invariance identity \\(h(-1/\\tau)=h(\\tau)\\) to obtain \\(h'(-1/\\tau)/\\tau^2=h'(\\tau)\\).",
      "\\(h'(-1/\\tau)=-h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=\\tau^{-2}h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=\\tau^2h'(\\tau)\\)"
    ]
  },
  "cx16.freitag.ch06.q06": {
    "source": [
      "전 모듈러군의 비영 정칙 모듈러 형식 \\(f\\)의 무게가 50이고 cusp 차수가 2, \\(i\\)에서 차수가 1, \\(\\rho=e^{2\\pi i/3}\\)에서 차수가 2라고 하자. 이 세 점 이외의 서로 비동치인 영점들의 차수 합은? 정수로 답하라.",
      "차수 공식에서 cusp는 1, \\(i\\)는 \\(1/2\\), \\(\\rho\\)는 \\(1/3\\)의 가중치를 갖는다. 나머지는 \\(50/12-2-1/2-2/3=1\\)이다."
    ],
    "en": [
      "A nonzero holomorphic modular form for the full modular group has weight 50, cusp order 2, order 1 at \\(i\\), and order 2 at \\(\\rho=e^{2\\pi i/3}\\). What is the sum of the orders of its zeros at all other inequivalent points? Enter an integer.",
      "The valence weights are 1 at the cusp, \\(1/2\\) at \\(i\\), and \\(1/3\\) at \\(\\rho\\). The remainder is \\(50/12-2-1/2-2/3=1\\)."
    ]
  },
  "cx16.freitag.ch06.q07": {
    "source": [
      "전 모듈러군의 무게 2 정칙 모듈러 형식이 비영이라고 가정한다. 어떤 모순이 발생하는가?",
      "\\(S\\) 변환에서 \\(f(i)=i^2 f(i)=-f(i)\\)이므로 \\(i\\)에서 적어도 1차 영점이다. 안정자 가중치 \\(1/2\\)만으로도 차수 공식의 총량 \\(2/12\\)를 초과한다. cusp 가중치는 1이고 모든 항은 비음수이다.",
      "cusp에서 반드시 극점이 생긴다는 변환식 자체의 모순",
      "\\(i\\)에서 강제된 영점의 가중 차수가 총량을 초과한다.",
      "홀수 무게 조건을 위반한다.",
      "평행이동 불변성이 상수항을 1로 강제한다."
    ],
    "en": [
      "Suppose a nonzero holomorphic modular form of weight 2 exists for the full modular group. Which contradiction follows?",
      "The transformation under \\(S\\) gives \\(f(i)=-f(i)\\), forcing a zero of order at least 1. Its stabilizer-weighted contribution \\(1/2\\) exceeds the total \\(2/12\\). The cusp has weight 1 and all contributions are nonnegative.",
      "The transformation law itself forces a pole at the cusp.",
      "The weighted order of the forced zero at \\(i\\) exceeds the total.",
      "The odd-weight condition is violated.",
      "Translation invariance forces constant term 1."
    ]
  },
  "cx16.freitag.ch06.q08": {
    "source": [
      "전 모듈러군의 무게 36 cusp form 공간의 복소 차원은? \\(M_* =\\mathbb C[E_4,E_6]\\) 및 \\(\\Delta\\)가 cusp ideal을 생성함을 사용해도 된다. 정수로 답하라.",
      "\\(S_{36}=\\Delta M_{24}\\)이다. \\(4a+6b=24\\)의 비음수 정수해는 \\((6,0),(3,2),(0,4)\\)이다."
    ],
    "en": [
      "What is the complex dimension of the space of weight 36 cusp forms for the full modular group? You may use \\(M_*=\\mathbb C[E_4,E_6]\\) and the fact that \\(\\Delta\\) generates the cusp ideal. Enter an integer.",
      "\\(S_{36}=\\Delta M_{24}\\). The nonnegative integer solutions of \\(4a+6b=24\\) are \\((6,0),(3,2),(0,4)\\)."
    ]
  },
  "cx16.freitag.ch06.q09": {
    "source": [
      "전 모듈러군의 모듈러 함수 \\(h=E_4^3/\\Delta\\)에 대한 옳은 설명은? 여기서 \\(\\rho=e^{2\\pi i/3}\\)이다.",
      "\\(\\Delta\\)는 상반평면에서 비영이고 cusp에서 1차 영점을 갖는다. \\(E_4\\)는 \\(\\rho\\)에서 1차 영점이므로 \\(h\\)의 상반평면 차수는 3, 안정자 위수 3인 몫곡선에서의 차수는 1이다. cusp 폭은 1이다.",
      "상반평면에서 극점이 있다.",
      "cusp에서 정칙이다.",
      "몫곡선에서 \\(\\rho\\)에 단순 영점, cusp에 단순 극점이 있다.",
      "몫곡선에서 \\(\\rho\\)에 3차 영점이 있다."
    ],
    "en": [
      "Which statement about the modular function \\(h=E_4^3/\\Delta\\) for the full modular group is correct? Here \\(\\rho=e^{2\\pi i/3}\\).",
      "\\(\\Delta\\) is nonvanishing in the upper half-plane and has a simple cusp zero. \\(E_4\\) has a simple zero at \\(\\rho\\), so \\(h\\) has order 3 upstairs and order 1 on the quotient curve, where the stabilizer has order 3. The cusp width is 1.",
      "It has a pole in the upper half-plane.",
      "It is holomorphic at the cusp.",
      "On the quotient curve it has a simple zero at \\(\\rho\\) and a simple pole at the cusp.",
      "On the quotient curve it has a triple zero at \\(\\rho\\)."
    ]
  }
});
