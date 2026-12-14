// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx36.narasimhan.ch08.q01": {
    "source": [
      "\\(f(z,w)=z^2+w^3\\)의 원점에서의 영점집합은?",
      "매개화 \\((z,w)=(t^3,-t^2)\\)가 비고립 영점을 주며, 영점집합은 복소 곡선이다.",
      "고립점",
      "복소 곡선",
      "열린 근방 전체",
      "공집합"
    ],
    "en": [
      "What is the zero set of \\(f(z,w)=z^2+w^3\\) near the origin?",
      "The parametrization \\((z,w)=(t^3,-t^2)\\) gives nonisolated zeros; the zero set is a complex curve.",
      "An isolated point",
      "A complex curve",
      "An entire open neighborhood",
      "The empty set"
    ]
  },
  "cx36.narasimhan.ch08.q02": {
    "source": [
      "\\(f(z,w)=e^{z+2w}\\)에서 원점의 혼합 편미분 \\(f_{zw}(0,0)\\)을 구하라. 답은 정수로 입력하라.",
      "두 번 미분하면 \\(2e^{z+2w}\\)이다."
    ],
    "en": [
      "Find the mixed partial derivative \\(f_{zw}(0,0)\\) of \\(f(z,w)=e^{z+2w}\\). Enter an integer.",
      "Differentiating twice gives \\(2e^{z+2w}\\)."
    ]
  },
  "cx36.narasimhan.ch08.q03": {
    "source": [
      "단위 쌍원판에서 \\(f(z,w)=z+w\\)의 최대 절댓값의 상한은?",
      "삼각부등식으로 2 이하이며 \\(z=w=r\\)에서 \\(r\\)을 1로 보내면 2에 접근한다.",
      "\\(1\\)",
      "\\(\\sqrt{2}\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "en": [
      "What is the supremum of the modulus of \\(f(z,w)=z+w\\) on the unit bidisc?",
      "The triangle inequality gives an upper bound of 2, approached by taking \\(z=w=r\\) with \\(r\\) tending to 1.",
      "\\(1\\)",
      "\\(\\sqrt{2}\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "cx36.narasimhan.ch08.q04": {
    "source": [
      "\\(\\mathbb C^2\\)에서 \\(f(z,w)=\\bar z+w\\)에 대한 옳은 설명은?",
      "첫 변수에서 Cauchy–Riemann 방정식을 만족하지 않지만 둘째 변수에서는 정칙이다.",
      "둘째 변수에서만 정칙",
      "두 변수 모두에서 정칙",
      "첫째 변수에서만 정칙",
      "어느 변수에서도 정칙이 아님"
    ],
    "en": [
      "Which statement about \\(f(z,w)=\\bar z+w\\) on \\(\\mathbb C^2\\) is correct?",
      "It fails the Cauchy–Riemann equations in the first variable but is holomorphic in the second.",
      "Holomorphic only in the second variable",
      "Holomorphic in both variables",
      "Holomorphic only in the first variable",
      "Holomorphic in neither variable"
    ]
  },
  "cx36.narasimhan.ch08.q05": {
    "source": [
      "\\(f(z,w)=1/(1-z-w)\\)의 원점 Taylor 급수에서 \\(z^2w^3\\)의 계수를 구하라. 답은 정수로 입력하라.",
      " \\(|z|+|w|<1\\)에서 기하급수를 전개하면 해당 계수는 \\(\\binom{5}{2}=10\\)이다."
    ],
    "en": [
      "Find the coefficient of \\(z^2w^3\\) in the Taylor series of \\(f(z,w)=1/(1-z-w)\\) at the origin. Enter an integer.",
      "Expanding the geometric series for \\(|z|+|w|<1\\) gives the coefficient \\(\\binom{5}{2}=10\\)."
    ]
  },
  "cx36.narasimhan.ch08.q06": {
    "source": [
      "\\(0<\\epsilon<r<1\\)이고 \\(f\\)는 \\(B\\setminus\\{0\\}\\)에서 정칙이다. 여기서 \\(B\\subset\\mathbb C^2\\)는 열린 단위 공이다. \\(f(\\epsilon,z)\\)가 \\(|z|<r\\)에서 항등적으로 0이라고 가정하되, 이 원판이 절단면 \\(B\\cap\\{z_1=\\epsilon\\}\\)에 들어 있다고 하자. 원점에서의 연장값에 대한 옳은 결론은?",
      "Hartogs 정리로 연장은 유일하다. 한 절단면 위의 영점은 원점의 값을 고정하지 않는다. 상수 \\(c\\)에 대해 \\(f(z_1,z_2)=c(z_1-\\epsilon)\\)를 택하면 원점의 값이 \\(-c\\epsilon\\)이어서 모든 복소수가 가능하다.",
      "항상 0이다.",
      "연장값이 실수로 제한된다.",
      "연장이 불가능하다.",
      "연장이 유일하며 원점의 값은 임의의 복소수일 수 있다."
    ],
    "en": [
      "Let \\(0<\\epsilon<r<1\\) and let \\(f\\) be holomorphic on the punctured unit ball \\(B\\setminus\\{0\\}\\subset\\mathbb C^2\\). Suppose \\(f(\\epsilon,z)=0\\) for all \\(|z|<r\\), with that slice disk contained in \\(B\\). What follows about the extended value at the origin?",
      "Hartogs’ theorem gives a unique extension. Vanishing on a single complex slice does not fix the value at the origin: \\(f(z_1,z_2)=c(z_1-\\epsilon)\\) realizes any value \\(-c\\epsilon\\).",
      "It is always zero.",
      "It must be real.",
      "Extension is impossible.",
      "The extension is unique and its value at the origin may be any complex number."
    ]
  },
  "cx36.narasimhan.ch08.q07": {
    "source": [
      "연결된 단위 쌍원판에서 정칙인 \\(f\\)가 모든 실수 \\(x,y\\in(-1,1)\\)에 대해 \\(f(x,y)=0\\)을 만족한다. 무엇이 따르는가?",
      "실수 \\(y\\)를 고정해 첫 변수의 항등정리를 적용하고, 임의의 복소수 첫 변수를 고정해 둘째 변수에 다시 적용한다.",
      "실수 평면 밖에서는 제약이 없다",
      "항등적으로 0이다",
      "반드시 단순 영점을 갖는다",
      "원점에서만 0이다"
    ],
    "en": [
      "A holomorphic function \\(f\\) on the connected unit bidisc satisfies \\(f(x,y)=0\\) for all real \\(x,y\\in(-1,1)\\). What follows?",
      "Fix real \\(y\\) and apply the one-variable identity theorem in the first variable; then fix any complex first coordinate and apply it in the second.",
      "There is no restriction off the real plane",
      "It is identically zero",
      "It must have a simple zero",
      "It vanishes only at the origin"
    ]
  },
  "cx36.narasimhan.ch08.q08": {
    "source": [
      "원점에서 \\(f(z,w)=z^3+w^2\\)와 \\(g(z,w)=w-z^2\\)의 국소 교차 중복도를 \\(\\dim_{\\mathbb C}\\mathbb C\\{z,w\\}/(f,g)\\)로 정의한다. 이 값을 구하라. 답은 정수로 입력하라.",
      "\\(g=0\\)을 사용하면 \\(w=z^2\\)이고, 남는 관계식은 \\(z^3+z^4=z^3(1+z)\\)이다. \\(1+z\\)가 단위이므로 몫의 기저는 \\(1,z,z^2\\)이다."
    ],
    "en": [
      "Find the local intersection multiplicity of \\(f(z,w)=z^3+w^2\\) and \\(g(z,w)=w-z^2\\) at the origin, defined as \\(\\dim_{\\mathbb C}\\mathbb C\\{z,w\\}/(f,g)\\). Enter an integer.",
      "Eliminate \\(w\\) using \\(g=0\\). The remaining relation is \\(z^3+z^4=z^3(1+z)\\). Since \\(1+z\\) is a unit in the local ring, the quotient has basis \\(1,z,z^2\\)."
    ]
  },
  "cx36.narasimhan.ch08.q09": {
    "source": [
      "단위 쌍원판에서 초평면 \\(z=0\\)을 제거한 영역의 모든 정칙함수는 쌍원판 전체에 정칙 확장된다.",
      "반례는 \\(1/z\\)이다. \\(w=0\\)으로 제한하면 제거 불가능한 극이 나타난다. Hartogs의 고립점 확장과 구별해야 한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every holomorphic function on the unit bidisc with the hypersurface \\(z=0\\) removed extends holomorphically to the whole bidisc.",
      "A counterexample is \\(1/z\\). Restriction to \\(w=0\\) reveals a nonremovable pole. This differs from Hartogs extension across an isolated point.",
      "True",
      "False"
    ]
  },
  "cx36.narasimhan.ch09.q01": {
    "source": [
      "리만 구면에서 \\(f(z)=1/(z-2)^3\\)의 무한대에서의 위수는?",
      "국소좌표 \\(t=1/z\\)에서 \\(f=t^3/(1-2t)^3\\)이므로 위수는 3이다.",
      "\\(-3\\)",
      "\\(0\\)",
      "\\(3\\)",
      "\\(1\\)"
    ],
    "en": [
      "What is the order at infinity of \\(f(z)=1/(z-2)^3\\) on the Riemann sphere?",
      "In the local coordinate \\(t=1/z\\), we have \\(f=t^3/(1-2t)^3\\), so the order is 3.",
      "\\(-3\\)",
      "\\(0\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "cx36.narasimhan.ch09.q02": {
    "source": [
      "리만 구면의 유리형 함수 \\(f(z)=(z^4+1)/z\\)가 정의하는 구면으로의 사상의 차수를 구하라. 답은 정수로 입력하라.",
      "분자와 분모는 서로소이며 극은 0에서 1차, 무한대에서 3차이다. 합은 4이다."
    ],
    "en": [
      "Find the degree of the map to the Riemann sphere defined by the meromorphic function \\(f(z)=(z^4+1)/z\\). Enter an integer.",
      "The numerator and denominator are coprime. The poles have orders 1 at zero and 3 at infinity, giving total degree 4."
    ]
  },
  "cx36.narasimhan.ch09.q03": {
    "source": [
      "연결된 콤팩트 리만 곡면에서 전역 정칙함수가 반드시 만족하는 것은?",
      "콤팩트성으로 절댓값의 최댓값을 얻고 최대절댓값 원리와 연결성으로 상수이다.",
      "상수이다",
      "반드시 영점을 갖는다",
      "반드시 극을 갖는다",
      "항상 전사이다"
    ],
    "en": [
      "What must a globally holomorphic function on a connected compact Riemann surface satisfy?",
      "Compactness ensures that the modulus attains its maximum; the maximum modulus principle and connectedness imply constancy.",
      "It is constant",
      "It must have a zero",
      "It must have a pole",
      "It is always surjective"
    ]
  },
  "cx36.narasimhan.ch09.q04": {
    "source": [
      "구면에서 \\(f(z)=(z-1)/(z+1)\\)의 주인자는?",
      "1에서 단순 영점, -1에서 단순 극이며 무한대에서는 값이 1이다.",
      "\\([-1]-[1]\\)",
      "\\([1]-[-1]\\)",
      "\\([1]+[-1]\\)",
      "\\([1]-[\\infty]\\)"
    ],
    "en": [
      "What is the principal divisor of \\(f(z)=(z-1)/(z+1)\\) on the sphere?",
      "There is a simple zero at 1 and a simple pole at -1; the value at infinity is 1.",
      "\\([-1]-[1]\\)",
      "\\([1]-[-1]\\)",
      "\\([1]+[-1]\\)",
      "\\([1]-[\\infty]\\)"
    ]
  },
  "cx36.narasimhan.ch09.q05": {
    "source": [
      "종수 3인 연결 콤팩트 리만 곡면의 표준인자의 차수를 구하라. 답은 정수로 입력하라.",
      "표준인자의 차수는 \\(2g-2\\)이므로 4이다."
    ],
    "en": [
      "Find the degree of a canonical divisor on a connected compact Riemann surface of genus 3. Enter an integer.",
      "The degree of a canonical divisor is \\(2g-2\\), hence 4."
    ]
  },
  "cx36.narasimhan.ch09.q06": {
    "source": [
      "종수 1인 연결 콤팩트 리만 곡면 \\(X\\)에서 서로 다른 점 \\(P,Q\\)에 대해 \\(P-Q\\)가 주인자일 수 있는가?",
      "그러한 함수는 단순 극 하나만 가져 차수 1인 구면으로의 사상을 정의한다. 차수 1 사상은 쌍정칙이므로 종수가 달라 모순이다.",
      "항상 가능",
      "점의 선택에 따라 가능",
      "불가능",
      "종수만으로는 판단 불가"
    ],
    "en": [
      "On a connected compact Riemann surface \\(X\\) of genus one, can \\(P-Q\\) be principal for distinct points \\(P,Q\\)?",
      "Such a function would have just one simple pole and define a degree-one map to the sphere. A degree-one map is biholomorphic, contradicting the difference in genus.",
      "Always possible",
      "Possible for some choices of points",
      "Impossible",
      "Cannot be determined from the genus alone"
    ]
  },
  "cx36.narasimhan.ch09.q07": {
    "source": [
      "종수 2인 연결 콤팩트 Riemann 곡면에서 \\(D\\)의 차수가 \\(5\\)이고 \\(P,Q\\)는 서로 다른 점이다. \\(L(D)\\) 안에서 \\(L(D-2P-Q)\\)의 여차원이 \\(2\\)일 필요충분조건은?",
      "Riemann–Roch로 \\(\\ell(D)=4\\)이다. \\(D-2P-Q\\)의 차수는 \\(2\\)이므로 그 차원은 \\(1+\\ell(K-D+2P+Q)\\)이다. 마지막 인자는 차수가 \\(0\\)이므로 주인자일 때, 즉 \\(D-2P-Q\\sim K\\)일 때에만 차원이 \\(1\\)이다.",
      "항상 성립한다.",
      "\\(D-2P-Q\\not\\sim K\\)일 때만 성립한다.",
      "성립할 수 없다.",
      "\\(D-2P-Q\\sim K\\)일 때만 성립한다."
    ],
    "en": [
      "On a connected compact Riemann surface of genus two, let \\(\\deg D=5\\) and let \\(P,Q\\) be distinct points. When does \\(L(D-2P-Q)\\) have codimension \\(2\\) in \\(L(D)\\)?",
      "Riemann–Roch gives \\(\\ell(D)=4\\) and \\(\\ell(D-2P-Q)=1+\\ell(K-D+2P+Q)\\). The divisor in the last term has degree zero, so its space has dimension \\(1\\) precisely when it is principal, equivalently \\(D-2P-Q\\sim K\\).",
      "It always holds.",
      "It holds exactly when \\(D-2P-Q\\not\\sim K\\).",
      "It cannot hold.",
      "It holds exactly when \\(D-2P-Q\\sim K\\)."
    ]
  },
  "cx36.narasimhan.ch09.q08": {
    "source": [
      "종수 2인 연결 콤팩트 리만 곡면에서 구면으로 가는 차수 3의 정칙사상에 대해 전체 분기량 \\(\\sum_P(e_P-1)\\)을 구하라. 답은 정수로 입력하라.",
      "Riemann–Hurwitz 공식은 \\(2=3(-2)+\\sum_P(e_P-1)\\)을 주므로 전체 분기량은 8이다."
    ],
    "en": [
      "For a holomorphic map of degree 3 from a connected compact Riemann surface of genus two to the sphere, find the total ramification \\(\\sum_P(e_P-1)\\). Enter an integer.",
      "Riemann–Hurwitz gives \\(2=3(-2)+\\sum_P(e_P-1)\\), so the total ramification is 8."
    ]
  },
  "cx36.narasimhan.ch09.q09": {
    "source": [
      "연결 콤팩트 리만곡면에서 두 비상수 유리형 함수 \\(f,g\\)의 극 집합이 서로소이면, 구면으로의 사상으로서 \\(\\deg(f+g)=\\deg f+\\deg g\\)이다.",
      "각 극에서는 두 함수 중 하나만 극을 가지므로 합에서도 그 차수가 유지된다. 따라서 합은 상수가 아니며 전체 극 차수는 각각의 전체 극 차수의 합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two nonconstant meromorphic functions \\(f,g\\) on a connected compact Riemann surface have disjoint pole sets, then as maps to the sphere \\(\\deg(f+g)=\\deg f+\\deg g\\).",
      "At every pole, exactly one summand has a pole, so the pole order is preserved in the sum. The sum is therefore nonconstant and its total pole order is the sum of the two total pole orders.",
      "True",
      "False"
    ]
  }
});
