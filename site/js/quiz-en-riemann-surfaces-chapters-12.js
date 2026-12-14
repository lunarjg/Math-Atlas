// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "rs12.varolin.ch11.q01": {
    "source": [
      "가중 내적 \\(\\langle f,g\\rangle_\\phi=\\int f\\bar g e^{-\\phi}dA\\)에서 가중치에 양의 상수 \\(c\\)를 더하면 노름의 제곱은 어떻게 변하는가?",
      "적분의 밀도가 \\(e^{-c}\\)배가 된다.",
      "\\(e^c\\)배",
      "\\(e^{-c}\\)배",
      "불변",
      "0이 된다"
    ],
    "en": [
      "In the weighted inner product \\(\\langle f,g\\rangle_\\phi=\\int f\\bar g e^{-\\phi}dA\\), how does the squared norm change when a positive constant \\(c\\) is added to the weight?",
      "The density is multiplied by \\(e^{-c}\\).",
      "Multiplied by \\(e^c\\)",
      "Multiplied by \\(e^{-c}\\)",
      "Unchanged",
      "Becomes zero"
    ]
  },
  "rs12.varolin.ch11.q02": {
    "source": [
      "\\(\\bar\\partial u=f\\,d\\bar z\\)의 두 매끄러운 해의 차이는 무엇인가?",
      "차이의 바 미분이 0이므로 정칙이다.",
      "항상 상수",
      "항상 반정칙",
      "정칙함수",
      "항상 0"
    ],
    "en": [
      "What is the difference of two smooth solutions of \\(\\bar\\partial u=f\\,d\\bar z\\)?",
      "The difference has vanishing d-bar derivative and is therefore holomorphic.",
      "Always constant",
      "Always antiholomorphic",
      "A holomorphic function",
      "Always zero"
    ]
  },
  "rs12.varolin.ch11.q03": {
    "source": [
      "\\(\\mathbb C\\)에서 \\(\\phi=|z|^2\\)인 가중 공간의 최소 노름 해 \\(u\\)는 어떤 부분공간에 직교하는가?",
      "해집합은 가중 제곱적분 정칙함수 공간의 아핀 평행이동이다. 최소 노름 원소는 그 방향 공간에 직교한다.",
      "가중 제곱적분 정칙함수 공간",
      "모든 매끄러운 함수",
      "모든 콤팩트 지지 함수",
      "전체 가중 공간"
    ],
    "en": [
      "On \\(\\mathbb C\\) with weight \\(\\phi=|z|^2\\), to which subspace is the minimal-norm solution \\(u\\) orthogonal?",
      "The solution set is an affine translate of the weighted square-integrable holomorphic functions. Its minimum-norm element is orthogonal to that direction space.",
      "The weighted square-integrable holomorphic functions",
      "All smooth functions",
      "All compactly supported functions",
      "The entire weighted space"
    ]
  },
  "rs12.varolin.ch11.q04": {
    "source": [
      "\\(\\phi(z)=7|z|^2+\\operatorname{Re}(z^3)\\)일 때 \\(\\phi_{z\\bar z}\\)를 구하라. 답은 정수로 입력하라.",
      "정칙함수의 실수부는 조화함수이고 혼합 미분은 0이다."
    ],
    "en": [
      "Find \\(\\phi_{z\\bar z}\\) for \\(\\phi(z)=7|z|^2+\\operatorname{Re}(z^3)\\). Enter an integer.",
      "The real part of a holomorphic function is harmonic, so its mixed derivative vanishes."
    ]
  },
  "rs12.varolin.ch11.q05": {
    "source": [
      "복소차원 1에서는 모든 매끄러운 \\((0,1)\\)-형식이 \\(\\bar\\partial\\)-닫혀 있다.",
      "\\((0,2)\\)-형식은 차원 때문에 항상 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In complex dimension one, every smooth \\((0,1)\\)-form is \\(\\bar\\partial\\)-closed.",
      "Every \\((0,2)\\)-form vanishes for dimensional reasons.",
      "True",
      "False"
    ]
  },
  "rs12.varolin.ch11.q06": {
    "source": [
      "\\(\\mathbb C\\)에서 \\(\\phi=|z|^2\\), \\(f=z^2\\)일 때 \\(u_{\\bar z}=f\\)의 가중 최소 노름 해는?",
      "\\(z^2\\bar z\\)는 해이다. 각도 직교성 때문에 정칙 공간으로의 사영은 \\(z\\) 성분뿐이며, 그 계수는 \\(\\int |z|^4e^{-|z|^2}dA/\\int |z|^2e^{-|z|^2}dA=2\\)이다.",
      "\\(z^2\\bar z\\)",
      "\\(z^2\\bar z-z\\)",
      "\\(z^2\\bar z-2z^2\\)",
      "\\(z^2\\bar z-2z\\)"
    ],
    "en": [
      "On \\(\\mathbb C\\) with \\(\\phi=|z|^2\\) and \\(f=z^2\\), what is the weighted minimal-norm solution of \\(u_{\\bar z}=f\\)?",
      "The function \\(z^2\\bar z\\) is a solution. Angular orthogonality leaves only the \\(z\\) component in its holomorphic projection, with coefficient \\(\\int |z|^4e^{-|z|^2}dA/\\int |z|^2e^{-|z|^2}dA=2\\).",
      "\\(z^2\\bar z\\)",
      "\\(z^2\\bar z-z\\)",
      "\\(z^2\\bar z-2z^2\\)",
      "\\(z^2\\bar z-2z\\)"
    ]
  },
  "rs12.varolin.ch11.q07": {
    "source": [
      "콤팩트 연결 리만곡면에서 전역 매끄러운 실함수 \\(\\phi\\)를 이용해 모든 점에서 \\(i\\partial\\bar\\partial\\phi>0\\)를 얻으려 한다. 무엇이 옳은가?",
      "이 형식은 완전형식이므로 Stokes 정리에 의해 적분이 0이다. 엄밀한 양성은 양의 적분을 강제하므로 모순이다.",
      "종수 0이면 가능",
      "모든 종수에서 불가능",
      "종수 1에서만 가능",
      "상수를 더하면 가능"
    ],
    "en": [
      "On a compact connected Riemann surface, one seeks a global smooth real function \\(\\phi\\) with \\(i\\partial\\bar\\partial\\phi>0\\) everywhere. Which statement is correct?",
      "The form is exact, so its integral is zero by Stokes’ theorem. Strict positivity would force a positive integral.",
      "Possible in genus zero",
      "Impossible in every genus",
      "Possible only in genus one",
      "Possible after adding a constant"
    ]
  },
  "rs12.varolin.ch11.q08": {
    "source": [
      "원점 근방에서 정칙인 0이 아닌 \\(u\\)가 \\(\\int_{|z|<\\epsilon}|u|^2|z|^{-10}dA<\\infty\\)를 만족한다. 가능한 최소 영점 차수는? 답은 정수로 입력하라.",
      "차수가 \\(k\\)이면 방사 적분은 \\(\\int_0^\\epsilon r^{2k-9}dr\\)와 비교된다. 수렴 조건은 \\(2k-9>-1\\), 즉 \\(k>4\\)이다. \\(z^5\\)가 달성한다."
    ],
    "en": [
      "A nonzero holomorphic function \\(u\\) near zero satisfies \\(\\int_{|z|<\\epsilon}|u|^2|z|^{-10}dA<\\infty\\). What is its smallest possible vanishing order? Enter an integer.",
      "For order \\(k\\), the radial integral is comparable to \\(\\int_0^\\epsilon r^{2k-9}dr\\). Convergence requires \\(k>4\\), attained by \\(z^5\\)."
    ]
  },
  "rs12.varolin.ch11.q09": {
    "source": [
      "밀도 \\(e^{-3|z|^2}\\)에 대해 \\(D^*\\)를 \\(D=\\partial_{\\bar z}\\)의 가중 형식적 수반이라 한다. \\(g=z^2+2\\bar z\\)일 때 \\(|D^*g(1)|^2\\)을 구하라. 답은 정수로 입력하라.",
      "부분적분으로 \\(D^*g=-\\partial_z g+3\\bar z g\\)이므로 \\(|-2+3(1+2)|^2=49\\)이다."
    ],
    "en": [
      "With density \\(e^{-3|z|^2}\\), let \\(D^*\\) be the formal weighted adjoint of \\(D=\\partial_{\\bar z}\\). For \\(g=z^2+2\\bar z\\), find \\(|D^*g(1)|^2\\). Enter an integer.",
      "Integration by parts gives \\(D^*g=-\\partial_z g+3\\bar z g\\), so the result is \\(|-2+3(1+2)|^2=49\\)."
    ]
  },
  "rs12.varolin.ch12.q01": {
    "source": [
      "정칙 매장의 정의에 필요한 조건은?",
      "정칙 매장은 단사 몰입이며 상으로의 위상동형이다.",
      "전사만",
      "단사만",
      "단사 몰입 및 상으로의 위상동형",
      "미분이 항상 0"
    ],
    "en": [
      "Which conditions are required for a holomorphic embedding?",
      "A holomorphic embedding is an injective immersion and a homeomorphism onto its image.",
      "Surjectivity alone",
      "Injectivity alone",
      "Injective immersion and homeomorphism onto the image",
      "Derivative identically zero"
    ]
  },
  "rs12.varolin.ch12.q02": {
    "source": [
      "\\(\\mathbb C\\)에서 \\(z\\mapsto(e^z,e^{2z})\\)가 매장이 아닌 이유는?",
      "\\(z\\mapsto z+2\\pi i\\)로 바꿔도 두 성분이 모두 그대로이다.",
      "단사가 아니다",
      "원점에서 미분이 영이다",
      "정칙이 아니다",
      "상은 한 점이다"
    ],
    "en": [
      "Why is \\(z\\mapsto(e^z,e^{2z})\\) on \\(\\mathbb C\\) not an embedding?",
      "Both coordinates are unchanged by \\(z\\mapsto z+2\\pi i\\).",
      "It is not injective",
      "Its differential vanishes at zero",
      "It is not holomorphic",
      "Its image is a single point"
    ]
  },
  "rs12.varolin.ch12.q03": {
    "source": [
      "콤팩트 연결 리만곡면에서 \\(\\mathbb C^N\\)으로 가는 정칙사상은?",
      "각 좌표함수가 최대절댓값 원리에 의해 상수이다.",
      "항상 매장",
      "항상 몰입",
      "항상 전사",
      "항상 상수"
    ],
    "en": [
      "What can be said of a holomorphic map from a compact connected Riemann surface to \\(\\mathbb C^N\\)?",
      "Each coordinate function is constant by the maximum modulus principle.",
      "Always an embedding",
      "Always an immersion",
      "Always surjective",
      "Always constant"
    ]
  },
  "rs12.varolin.ch12.q04": {
    "source": [
      "\\(\\mathbb P^1\\)의 완전선형계 \\(|\\mathcal O(4)|\\)가 정의하는 매장의 표적 사영공간 차원은? 답은 정수로 입력하라.",
      "단면 공간은 차원 5이며 사영화하면 차원 4이다."
    ],
    "en": [
      "What is the dimension of the target projective space of the embedding of \\(\\mathbb P^1\\) defined by \\(|\\mathcal O(4)|\\)? Enter an integer.",
      "The section space has dimension 5, so its projectivization has dimension 4."
    ]
  },
  "rs12.varolin.ch12.q05": {
    "source": [
      "리만곡면에서 \\(\\mathbb C^N\\)으로 가는 proper 단사 정칙 몰입은 정칙 매장이다.",
      "Proper 사상은 이 공간들 사이에서 닫힌 사상이므로 단사이면 상으로의 위상동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A proper injective holomorphic immersion from a Riemann surface into \\(\\mathbb C^N\\) is a holomorphic embedding.",
      "A proper map between these spaces is closed, so injectivity makes it a homeomorphism onto its image.",
      "True",
      "False"
    ]
  },
  "rs12.varolin.ch12.q06": {
    "source": [
      "\\(\\mathbb C^*\\)에서 \\(F(z)=(z^2,z^{-3})\\)에 대한 옳은 설명은?",
      "두 좌표가 같으면 비율의 2제곱과 3제곱이 1이므로 비율은 1이다. 첫 좌표 미분은 0이 아니며, 원점이나 무한대로 접근하면 한 좌표가 발산한다. 따라서 proper 매장이다.",
      "단사가 아니다",
      "몰입이 아니다",
      "proper 정칙 매장이다",
      "매장이지만 proper가 아니다"
    ],
    "en": [
      "Which statement about \\(F(z)=(z^2,z^{-3})\\) on \\(\\mathbb C^*\\) is correct?",
      "Equal coordinates force the ratio to have both square and cube equal to one. The first derivative never vanishes, and one coordinate diverges at either end. Thus the map is a proper embedding.",
      "Not injective",
      "Not an immersion",
      "A proper holomorphic embedding",
      "An embedding but not proper"
    ]
  },
  "rs12.varolin.ch12.q07": {
    "source": [
      "종수 1인 콤팩트 리만곡면에서 차수 2인 선다발의 완전선형계가 매장을 주지 못하는 이유는?",
      "Riemann–Roch로 단면 차원은 2이다. 점 하나를 빼면 차원이 1이므로 기점은 없다. 따라서 표적은 \\(\\mathbb P^1\\)이고 사상 차수는 2이므로 단사가 아니다.",
      "단면이 없다",
      "표적이 사영직선이고 사상 차수가 2이다",
      "모든 단면이 상수이다",
      "선다발의 차수가 음수이다"
    ],
    "en": [
      "Why does the complete linear system of a degree-two line bundle on a compact genus-one Riemann surface fail to give an embedding?",
      "Riemann–Roch gives two sections. Removing any point leaves one section, so the system is base-point-free. The target is therefore \\(\\mathbb P^1\\), and the map has degree two, hence is not injective.",
      "There are no sections",
      "The target is a projective line and the map has degree two",
      "All sections are constant",
      "The line bundle has negative degree"
    ]
  },
  "rs12.varolin.ch12.q08": {
    "source": [
      "종수 4인 콤팩트 리만곡면의 차수 9인 선다발 \\(L\\)에 대해 \\(h^0(L)-h^0(L(-p-q))\\)를 구하라. \\(p,q\\)는 서로 다른 점이다. 답은 정수로 입력하라.",
      "두 차수 9와 7은 모두 정준다발 차수 6보다 크다. Serre 쌍대성과 Riemann–Roch로 각각 6과 4이므로 차이는 2이다."
    ],
    "en": [
      "For a degree-nine line bundle \\(L\\) on a compact genus-four Riemann surface, compute \\(h^0(L)-h^0(L(-p-q))\\) for distinct points \\(p,q\\). Enter an integer.",
      "Both degrees, 9 and 7, exceed the canonical degree 6. Serre duality and Riemann–Roch give dimensions 6 and 4, respectively."
    ]
  },
  "rs12.varolin.ch12.q09": {
    "source": [
      "\\(F:\\mathbb P^1\\to\\mathbb P^2\\), \\(F([s:t])=[s^4:s^3t:t^4]\\)의 미분이 영인 점은 몇 개인가? 답은 정수로 입력하라.",
      "\\(s\\ne0\\)에서 사상은 \\(z\\mapsto(z,z^4)\\)이다. \\(s=0\\)에서는 좌표로 표현한 사상 \\(w\\mapsto(w^4,w^3)\\)의 미분이 \\(w=0\\)에서 영이다."
    ],
    "en": [
      "At how many points does the differential of \\(F:\\mathbb P^1\\to\\mathbb P^2\\), \\(F([s:t])=[s^4:s^3t:t^4]\\), vanish? Enter an integer.",
      "On \\(s\\ne0\\) the map is \\(z\\mapsto(z,z^4)\\). At \\(s=0\\) the chart expression \\(w\\mapsto(w^4,w^3)\\) has zero differential at \\(w=0\\)."
    ]
  }
});
