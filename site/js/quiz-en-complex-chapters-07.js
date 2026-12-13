// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "complex-marshall-03.ch12.q01": {
    "source": [
      "단위원판에서 정사각형 내부로의 등각 전단사 \\(f\\)에 대해 경계 확장에 관한 옳은 설명은?",
      "정사각형 경계는 Jordan 곡선이므로 Carathéodory 정리에 의해 폐포 사이의 위상동형으로 확장된다.",
      "꼭짓점에서는 연속 확장이 불가능하다.",
      "폐포 사이의 위상동형으로 확장된다.",
      "모든 경계점이 한 점으로 간다.",
      "경계 확장은 반드시 미분동형이다."
    ],
    "en": [
      "For a conformal bijection \\(f\\) from the unit disk onto the interior of a square, which statement about its boundary extension is correct?",
      "The square boundary is a Jordan curve, so Carathéodory’s theorem gives a homeomorphic extension between the closures.",
      "No continuous extension exists at the vertices.",
      "It extends to a homeomorphism between the closures.",
      "All boundary points map to one point.",
      "The boundary extension must be a diffeomorphism."
    ]
  },
  "complex-marshall-03.ch12.q02": {
    "source": [
      "단위원판에서 Jordan 영역으로의 등각 전단사가 경계점 \\(1,i,-1\\)을 각각 \\(A,B,C\\)로 보낸다. 양의 경계 방향에서 가능한 순서는?",
      "정칙 등각사상은 방향을 보존하며 경계 위상동형도 양의 순환 순서를 보존한다.",
      "A,B,C",
      "A,C,B",
      "두 순서 모두 가능",
      "세 점이 일치해야 한다"
    ],
    "en": [
      "A conformal bijection from the unit disk onto a Jordan domain sends boundary points \\(1,i,-1\\) to \\(A,B,C\\), respectively. Which cyclic order is possible in the positive boundary orientation?",
      "A holomorphic conformal map preserves orientation, and its boundary homeomorphism preserves positive cyclic order.",
      "A,B,C",
      "A,C,B",
      "Both orders are possible",
      "The three points must coincide"
    ]
  },
  "complex-marshall-03.ch12.q03": {
    "source": [
      "단위원판에서 유계 Jordan 영역으로의 등각 전단사 \\(f\\)와 내부점 \\(w\\)가 주어진다. 양의 방향으로 한 바퀴 도는 단위원의 경계상 \\(f(e^{it})\\)의 \\(w\\)에 대한 감김수는? 답은 정수로 입력하라.",
      "경계 확장은 양의 방향의 Jordan 곡선을 한 번 매개화하므로 내부점에 대한 감김수는 1이다."
    ],
    "en": [
      "Let \\(f\\) be a conformal bijection from the unit disk onto a bounded Jordan domain and let \\(w\\) be an interior point. What is the winding number about \\(w\\) of the boundary image \\(f(e^{it})\\) as the unit circle is traversed once positively? Enter an integer.",
      "The extension parametrizes the positively oriented Jordan curve once, so its winding number about an interior point is 1."
    ]
  },
  "complex-marshall-03.ch12.q04": {
    "source": [
      "유계 조르당 영역 \\(\\Omega\\)에서 단위원판으로 가는 등각 전단사 두 개가 \\(\\partial\\Omega\\) 위의 경계값에서 일치하면 \\(\\Omega\\)에서도 일치한다.",
      "Carathéodory 정리로 두 사상은 폐포까지 연속이다. 두 사상의 차는 경계에서 0이므로 최대절댓값 원리에 의해 내부에서도 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two conformal bijections from a bounded Jordan domain \\(\\Omega\\) onto the unit disk agree in their boundary values on \\(\\partial\\Omega\\), then they agree throughout \\(\\Omega\\).",
      "By Carathéodory’s theorem the two maps are continuous on the closure. Their difference vanishes on the boundary, so the maximum modulus principle forces it to vanish in the interior as well.",
      "True",
      "False"
    ]
  },
  "complex-marshall-03.ch12.q05": {
    "source": [
      "같은 유계 Jordan 영역으로 가는 두 등각 전단사 \\(f,g\\)가 \\(f(0)=g(0)\\)을 만족한다. 두 사상이 같음을 보장하는 추가 조건은?",
      "\\(g^{-1}\\circ f\\)는 원점을 고정하는 원판 자기동형이므로 회전이다. 도함수의 편각이 같으면 회전 인자가 1이다.",
      "\\(|f'(0)|=|g'(0)|\\)",
      "두 사상 모두 경계에서 연속",
      "\\(f'(0)/g'(0)>0\\)",
      "두 사상의 상의 넓이가 같다"
    ],
    "en": [
      "Two conformal bijections \\(f,g\\) onto the same bounded Jordan domain satisfy \\(f(0)=g(0)\\). Which additional condition guarantees equality?",
      "The disk automorphism \\(g^{-1}\\circ f\\) fixes zero and hence is a rotation. Equal derivative arguments force the rotation factor to be 1.",
      "\\(|f'(0)|=|g'(0)|\\)",
      "Both maps are continuous on the boundary",
      "\\(f'(0)/g'(0)>0\\)",
      "Their images have equal area"
    ]
  },
  "complex-marshall-03.ch12.q06": {
    "source": [
      "영역 \\(\\Omega=\\mathbb D\\setminus[0,1)\\)으로의 Riemann 사상에 대해 옳은 것은?",
      "경계는 국소 연결이므로 연속 확장이 존재한다. 그러나 경계가 Jordan 곡선이 아니므로 폐포 사이의 위상동형은 불가능하다.",
      "영역이 단일연결이 아니다.",
      "경계 확장은 위상동형이다.",
      "연속 경계 확장이 존재하지 않는다.",
      "연속 경계 확장은 존재하지만 일대일이 아니다."
    ],
    "en": [
      "Which statement is correct for a Riemann map onto \\(\\Omega=\\mathbb D\\setminus[0,1)\\)?",
      "The boundary is locally connected, so a continuous extension exists. It is not a Jordan curve, so a homeomorphism of the closures is impossible.",
      "The domain is not simply connected.",
      "The boundary extension is a homeomorphism.",
      "No continuous boundary extension exists.",
      "A continuous boundary extension exists but is not injective."
    ]
  },
  "complex-marshall-03.ch12.q07": {
    "source": [
      "유계 조르당 영역의 경계에 서로 다른 네 점 \\(A_1,A_2,A_3,A_4\\)가 양의 순서로 놓여 있다. \\(1,i,-1,-i\\)를 이 네 점에 전단사로 대응시키는 24가지 중 양의 순환 순서를 보존하는 대응의 개수를 정수로 입력하라. 실제 등각 전단사로 실현되는지는 묻지 않는다.",
      "첫 점의 상을 네 가지로 고르면 나머지 상은 순환 순서에 의해 강제된다. 따라서 4개이며, 순서 보존은 네 점의 등각 실현을 보장하지 않는다."
    ],
    "en": [
      "Four distinct boundary points \\(A_1,A_2,A_3,A_4\\) occur in positive order on a bounded Jordan domain. Among the 24 bijective assignments of \\(1,i,-1,-i\\) to these points, how many preserve positive cyclic order, a necessary condition for realization by a conformal bijection? Actual conformal realizability is not asked. Enter an integer.",
      "There are four choices for the first image, and cyclic order forces the rest. Thus there are four; cyclic order alone does not guarantee conformal realization of four points."
    ]
  },
  "complex-marshall-03.ch12.q08": {
    "source": [
      "원판 자기동형 \\(h\\)가 경계에서 \\(1,i,-1\\)을 각각 \\(1,i,-1\\)로 보낸다. 추가로 \\(h(-i)=e^{5\\pi i/3}\\)를 요구하면?",
      "원판 자기동형은 Möbius 변환이며 서로 다른 세 점을 고정하면 항등이다. 따라서 네 번째 조건은 불가능하다.",
      "정확히 두 해가 있다.",
      "해가 없다.",
      "항등사상이 해이다.",
      "무한히 많은 해가 있다."
    ],
    "en": [
      "A disk automorphism \\(h\\) sends boundary points \\(1,i,-1\\) to themselves, respectively. What happens if one additionally requires \\(h(-i)=e^{5\\pi i/3}\\)?",
      "A disk automorphism is a Möbius transformation, and fixing three distinct points forces the identity. The fourth condition is therefore impossible.",
      "There are exactly two solutions.",
      "There is no solution.",
      "The identity is a solution.",
      "There are infinitely many solutions."
    ]
  },
  "complex-marshall-03.ch12.q09": {
    "source": [
      "유계 조르당 영역 \\(\\Omega\\)의 서로 다른 경계점 \\(A,B\\)에 대해 \\(f(1)=A\\), \\(f(-1)=B\\)를 만족하는 등각 전단사 \\(f:\\mathbb D\\to\\Omega\\)를 생각하자. 가능한 \\(f(0)\\) 전체가 이루는 집합의 실차원을 정수로 입력하라.",
      "하나의 사상 \\(f_0\\)를 고르면 모든 해는 \\(f_0\\circ h\\)이고, \\(h\\)는 경계의 \\(\\pm1\\)을 각각 고정한다. 그런 자기동형의 형태는 \\(h(z)=(z+t)/(1+tz)\\), \\(-1<t<1\\)이고, 가능한 값은 \\(f_0((-1,1))\\)이라는 실차원 1의 매끄러운 곡선을 이룬다."
    ],
    "en": [
      "Let \\(A,B\\) be distinct boundary points of a bounded Jordan domain \\(\\Omega\\). Among conformal bijections \\(f:\\mathbb D\\to\\Omega\\) with \\(f(1)=A\\) and \\(f(-1)=B\\), enter the real dimension of the set of possible values \\(f(0)\\). Enter an integer.",
      "Choose one such map \\(f_0\\). Every solution is \\(f_0\\circ h\\), where \\(h\\) fixes \\(\\pm1\\) individually and has the form \\(h(z)=(z+t)/(1+tz)\\) with \\(-1<t<1\\). The possible values form the smooth real curve \\(f_0((-1,1))\\), of dimension one."
    ]
  },
  "complex-marshall-03.ch16.q01": {
    "source": [
      "국소좌표 \\(z\\)에서 \\(f(z)=z^{-3}(1+z)\\), \\(g(z)=z^5\\)이다. 원점에서 \\(fg\\)의 차수는?",
      "차수는 곱에서 더해져 \\(-3+5=2\\)이다.",
      "-8",
      "-2",
      "2",
      "8"
    ],
    "en": [
      "In a local coordinate \\(z\\), let \\(f(z)=z^{-3}(1+z)\\) and \\(g(z)=z^5\\). What is the order of \\(fg\\) at zero?",
      "Orders add under multiplication, giving \\(-3+5=2\\).",
      "-8",
      "-2",
      "2",
      "8"
    ]
  },
  "complex-marshall-03.ch16.q02": {
    "source": [
      "리만 구면에서 \\(f(z)=(z^4-1)/(z^2-1)\\)을 유리형 함수로 본다. 무한대에서의 차수(극은 음수)는? 답은 정수로 입력하라.",
      "약분하면 \\(z^2+1\\)이고 무한대의 좌표 \\(w=1/z\\)에서 \\(w^{-2}(1+w^2)\\)이다."
    ],
    "en": [
      "View \\(f(z)=(z^4-1)/(z^2-1)\\) as a meromorphic function on the Riemann sphere. What is its order at infinity (negative for poles)? Enter an integer.",
      "After cancellation the function is \\(z^2+1\\), which becomes \\(w^{-2}(1+w^2)\\) in the coordinate \\(w=1/z\\)."
    ]
  },
  "complex-marshall-03.ch16.q03": {
    "source": [
      "콤팩트 연결 리만 곡면 위의 비상수 유리형 함수가 차수 2와 3인 극을 각각 하나씩 갖고 다른 극은 없다. 구면으로의 사상 차수는?",
      "무한대의 원상에서 국소 사상 차수의 합은 극의 차수 합인 5이다.",
      "2",
      "3",
      "5",
      "6"
    ],
    "en": [
      "A nonconstant meromorphic function on a compact connected Riemann surface has one pole of order 2 and one of order 3, and no other poles. What is its degree as a map to the sphere?",
      "The sum of local mapping degrees over infinity is the sum of pole multiplicities, namely 5.",
      "2",
      "3",
      "5",
      "6"
    ]
  },
  "complex-marshall-03.ch16.q04": {
    "source": [
      "콤팩트 연결 리만 곡면 위에서 영점도 극도 없는 유리형 함수는 상수이다.",
      "극이 없으므로 전역 정칙이며 최대절댓값 원리에 의해 상수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A meromorphic function on a compact connected Riemann surface with neither zeros nor poles is constant.",
      "It is globally holomorphic because it has no poles, and is constant by the maximum modulus principle.",
      "True",
      "False"
    ]
  },
  "complex-marshall-03.ch16.q05": {
    "source": [
      "서로 다른 점 \\(P,Q\\)에 대해 \\(\\operatorname{div}(f)=2P-2Q\\)이다. \\(1/f^3\\)의 배수자는?",
      "역수는 배수자의 부호를 바꾸고 세제곱은 계수를 3배 하므로 \\(6Q-6P\\)이다.",
      "\\(2Q-2P\\)",
      "\\(6P-6Q\\)",
      "\\(3Q-3P\\)",
      "\\(6Q-6P\\)"
    ],
    "en": [
      "For distinct points \\(P,Q\\), suppose \\(\\operatorname{div}(f)=2P-2Q\\). What is the divisor of \\(1/f^3\\)?",
      "Reciprocation negates the divisor and cubing triples its coefficients, giving \\(6Q-6P\\).",
      "\\(2Q-2P\\)",
      "\\(6P-6Q\\)",
      "\\(3Q-3P\\)",
      "\\(6Q-6P\\)"
    ]
  },
  "complex-marshall-03.ch16.q06": {
    "source": [
      "종수 1인 콤팩트 연결 리만 곡면에서 서로 다른 점 \\(P,Q\\)에 대해 배수자 \\(P-Q\\)를 갖는 유리형 함수가 존재하는가?",
      "존재하면 극이 단순극 하나이므로 사상 차수가 1이다. 차수 1인 정칙 사상은 쌍정칙이므로 구면과 종수가 같아야 한다. 모순이다.",
      "항상 존재한다.",
      "존재하지 않는다.",
      "P와 Q가 충분히 가까우면 존재한다.",
      "상수 함수로 실현된다."
    ],
    "en": [
      "On a compact connected Riemann surface of genus 1, does a meromorphic function with divisor \\(P-Q\\) exist for distinct points \\(P,Q\\)?",
      "Such a function would have a single simple pole and hence degree one. A degree-one holomorphic map is biholomorphic, contradicting the difference in genus.",
      "It always exists.",
      "It does not exist.",
      "It exists if P and Q are sufficiently close.",
      "A constant function realizes it."
    ]
  },
  "complex-marshall-03.ch16.q07": {
    "source": [
      "종수 2인 콤팩트 연결 리만 곡면에서 구면으로의 차수 3인 정칙 사상이 있다. 한 점의 국소 사상 차수가 3이고 다른 모든 분기점의 국소 사상 차수는 2이다. 국소 사상 차수가 2인 점은 몇 개인가? 답은 정수로 입력하라.",
      "Riemann–Hurwitz 공식에 의해 총 분기 기여는 \\(2\\cdot2-2+2\\cdot3=8\\)이다. 차수 3인 점의 기여 2를 빼면 6이며 나머지는 각각 1을 기여한다."
    ],
    "en": [
      "A compact connected Riemann surface of genus 2 admits a degree-three holomorphic map to the sphere. One point has local degree 3, and every other ramification point has local degree 2. How many points have local degree 2? Enter an integer.",
      "Riemann–Hurwitz gives total ramification \\(2\\cdot2-2+2\\cdot3=8\\). The point of local degree 3 contributes 2, leaving six contributions of 1."
    ]
  },
  "complex-marshall-03.ch16.q08": {
    "source": [
      "콤팩트 연결 리만 곡면 위의 영이 아닌 유리형 함수 \\(f,g\\)가 같은 배수자를 가지며 어떤 점 \\(P\\)에서 \\(f(P)=g(P)=2\\)이다. 옳은 결론은?",
      "비율 \\(f/g\\)는 모든 점에서 차수가 0이므로 정칙이고 영점이 없다. 콤팩트성으로 상수이며 P에서 1이므로 항등적으로 1이다.",
      "\\(f=g\\)",
      "\\(f=-g\\)",
      "\\(f=2g\\)",
      "서로 다른 함수일 수 있다."
    ],
    "en": [
      "Nonzero meromorphic functions \\(f,g\\) on a compact connected Riemann surface have equal divisors and satisfy \\(f(P)=g(P)=2\\) at some point \\(P\\). Which conclusion is correct?",
      "The quotient \\(f/g\\) has order zero everywhere, hence is holomorphic and nowhere zero. Compactness makes it constant, and its value at P is 1.",
      "\\(f=g\\)",
      "\\(f=-g\\)",
      "\\(f=2g\\)",
      "They may be distinct."
    ]
  },
  "complex-marshall-03.ch16.q09": {
    "source": [
      "콤팩트 연결 리만 곡면 위의 차수 7인 유리형 함수 \\(f\\)에 대해 값 0의 원상은 국소 차수 3,2,2인 세 점이다. \\(h=1/f^2\\)의 무한대 원상에서 국소 차수에서 1을 뺀 값들의 합은? 답은 정수로 입력하라.",
      "극은 정확히 f의 영점이며 극의 차수는 각각 6,4,4이다. 따라서 합은 \\((6-1)+(4-1)+(4-1)=11\\)이다."
    ],
    "en": [
      "For a degree-seven meromorphic function \\(f\\) on a compact connected Riemann surface, the fiber over zero consists of three points of local degrees 3, 2, and 2. For \\(h=1/f^2\\), what is the sum of local degrees minus one over the fiber above infinity? Enter an integer.",
      "The poles are exactly the zeros of f, with orders 6, 4, and 4. The sum is therefore \\((6-1)+(4-1)+(4-1)=11\\)."
    ]
  }
});
