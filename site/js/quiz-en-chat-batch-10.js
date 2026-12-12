MA.quizEnglish.register({
  "depth.girsanov.q10": {
    "source": [
      "fixed horizon T≥4에서 dQ=exp(3B_T−9T/2)dP이면 E_Q B_4는?",
      "B_t−θt가 Q-Brownian이다."
    ],
    "en": [
      "On a fixed horizon \\(T\\ge 4\\), suppose \\(dQ=\\exp(3B_T-9T/2)\\,dP\\). What is \\(\\mathbb E_Q[B_4]\\)?",
      "Under \\(Q\\), the process \\(B_t-\\theta t\\) is a Brownian motion, with \\(\\theta=3\\) here."
    ]
  },
  "depth.localtime.q01": {
    "source": [
      "standard Brownian local time L_t^a의 occupation density normalization은?",
      "시간 occupation measure의 공간 density이다.",
      "∫₀ᵗ f(B_s)ds=∫_R f(a)L_t^a da",
      "∫₀ᵗ f(B_s)ds=f(a)L_t^a 항상",
      "L_t^a=B_t−a"
    ],
    "en": [
      "What occupation density formula fixes the normalization of standard Brownian local time \\(L_t^a\\)?",
      "Local time is the spatial density of the occupation measure.",
      "\\(\\int_0^t f(B_s)\\,ds=\\int_{\\mathbb R} f(a)L_t^a\\,da\\)",
      "Always \\(\\int_0^t f(B_s)\\,ds=f(a)L_t^a\\)",
      "\\(L_t^a=B_t-a\\)"
    ]
  },
  "depth.localtime.q02": {
    "source": [
      "continuous semimartingale의 symmetric local time convention에서 Tanaka formula for |X_t−a|의 local-time coefficient는?",
      "standard symmetric normalization이다.",
      "1",
      "2",
      "0"
    ],
    "en": [
      "In the symmetric local time convention for a continuous semimartingale, what is the coefficient of local time in Tanaka's formula for \\(\\lvert X_t-a\\rvert\\)?",
      "This is the standard symmetric normalization.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q03": {
    "source": [
      "fixed a에서 Brownian local time t↦L_t^a의 monotonicity는?",
      "방문 occupation이 누적된다.",
      "nondecreasing",
      "strictly decreasing",
      "항상 constant"
    ],
    "en": [
      "For fixed \\(a\\), how does Brownian local time \\(t\\mapsto L_t^a\\) vary with \\(t\\)?",
      "Occupation accumulates as time passes.",
      "It is nondecreasing.",
      "It is strictly decreasing.",
      "It is always constant."
    ]
  },
  "depth.localtime.q04": {
    "source": [
      "local time measure dL_t^a의 support는?",
      "level a에서만 증가한다.",
      "{t:B_t=a}에 포함",
      "항상 전체 time interval",
      "{t:B_t≠a}에 포함"
    ],
    "en": [
      "Where is the local time measure \\(dL_t^a\\) supported?",
      "Local time increases only when the path is at level \\(a\\).",
      "Its support is contained in \\(\\{t:B_t=a\\}\\).",
      "Its support is always the whole time interval.",
      "Its support is contained in \\(\\{t:B_t\\ne a\\}\\)."
    ]
  },
  "depth.localtime.q05": {
    "source": [
      "Brownian B₀=0의 Tanaka formula는?",
      "absolute value의 generalized Itô formula이다.",
      "|B_t|=∫₀ᵗ sign(B_s)dB_s+L_t^0",
      "|B_t|=B_t+L_t^0",
      "|B_t|=B_t²"
    ],
    "en": [
      "For Brownian motion starting at \\(B_0=0\\), what is Tanaka's formula?",
      "This is the generalized Itô formula for the absolute value function.",
      "\\(\\lvert B_t\\rvert=\\int_0^t\\operatorname{sgn}(B_s)\\,dB_s+L_t^0\\)",
      "\\(\\lvert B_t\\rvert=B_t+L_t^0\\)",
      "\\(\\lvert B_t\\rvert=B_t^2\\)"
    ]
  },
  "depth.localtime.q06": {
    "source": [
      "Brownian local time의 spatial integral ∫_R L_t^a da는?",
      "occupation density formula에 f=1을 대입한다.",
      "t",
      "B_t",
      "0"
    ],
    "en": [
      "What is the spatial integral \\(\\int_{\\mathbb R} L_t^a\\,da\\) of Brownian local time?",
      "Set \\(f=1\\) in the occupation density formula.",
      "\\(t\\)",
      "\\(B_t\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q07": {
    "source": [
      "time 5에서 ∫_R L_5^a da는?",
      "total occupation time이다."
    ],
    "en": [
      "At time \\(5\\), what is \\(\\int_{\\mathbb R} L_5^a\\,da\\)?",
      "It is the total occupation time."
    ]
  },
  "depth.localtime.q08": {
    "source": [
      "Brownian path가 [0,t] 동안 level a에 도달하지 않았다면 L_t^a는?",
      "support property이다.",
      "0",
      "항상 t",
      "항상 1"
    ],
    "en": [
      "If the Brownian path has not reached level \\(a\\) during \\([0,t]\\), what is \\(L_t^a\\)?",
      "This follows from the support property of local time.",
      "\\(0\\)",
      "Always \\(t\\)",
      "Always \\(1\\)"
    ]
  },
  "depth.localtime.q09": {
    "source": [
      "B₀=0에서 E[L_t^0]의 값은?",
      "Tanaka의 martingale term 평균이 0이고 E|N(0,t)|=√(2t/π)이다.",
      "√(2t/π)",
      "t",
      "0"
    ],
    "en": [
      "For Brownian motion starting at \\(B_0=0\\), what is \\(\\mathbb E[L_t^0]\\)?",
      "The martingale term in Tanaka's formula has expectation zero, and \\(\\mathbb E\\lvert N(0,t)\\rvert=\\sqrt{2t/\\pi}\\).",
      "\\(\\sqrt{2t/\\pi}\\)",
      "\\(t\\)",
      "\\(0\\)"
    ]
  },
  "depth.localtime.q10": {
    "source": [
      "L_0^a는?",
      "초기 occupation time은 0이다.",
      "0",
      "1",
      "a"
    ],
    "en": [
      "What is \\(L_0^a\\)?",
      "There is no occupation time at the initial instant.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(a\\)"
    ]
  },
  "depth4.product.q01": {
    "source": [
      "product topology의 기본 열린집합을 나타내는 조건은?",
      "product topology의 basis는 유한 개 좌표에 조건을 준 cylinder이다.",
      "유한 개 좌표에서만 열린집합을 제한한다",
      "모든 좌표에서 동시에 임의의 열린집합을 제한한다",
      "정확히 한 좌표에서만 제한한다"
    ],
    "en": [
      "How are basic open sets in the product topology specified?",
      "A basis for the product topology consists of cylinder sets with restrictions in finitely many coordinates.",
      "Restrict finitely many coordinates to open sets and leave the others unrestricted.",
      "Choose an arbitrary open set in every coordinate, with no restriction on how many are proper.",
      "Restrict exactly one coordinate."
    ]
  },
  "depth4.product.q02": {
    "source": [
      "box topology와 product topology가 유한 곱에서 가지는 관계는?",
      "유한 개 좌표라는 제한이 자동으로 만족된다.",
      "두 위상이 일치한다",
      "box topology가 항상 더 엄격히 세밀하다",
      "product topology가 항상 더 세밀하다"
    ],
    "en": [
      "How do the box topology and the product topology compare on a finite product?",
      "With finitely many factors, the finite-coordinate restriction is automatic.",
      "The two topologies coincide.",
      "The box topology is always strictly finer.",
      "The product topology is always finer."
    ]
  },
  "depth4.product.q03": {
    "source": [
      "product topology를 준 곱공간 ∏X_i로 가는 함수 f가 연속일 필요충분조건은?",
      "product topology는 projection들을 연속으로 만드는 가장 약한 위상이다.",
      "모든 π_i∘f가 연속이다",
      "모든 π_i∘f가 열린 사상이다",
      "각 좌표함수가 단사이다"
    ],
    "en": [
      "When is a map \\(f\\) into \\(\\prod_i X_i\\), equipped with the product topology, continuous?",
      "The product topology is the coarsest topology making all coordinate projections continuous.",
      "Every \\(\\pi_i\\circ f\\) is continuous.",
      "Every \\(\\pi_i\\circ f\\) is an open map.",
      "Every coordinate map is injective."
    ]
  },
  "depth4.product.q04": {
    "source": [
      "family of sets가 finite intersection property를 갖는다는 뜻은?",
      "전체 교집합과 유한 교집합을 구별해야 한다.",
      "모든 유한 부분족의 교집합이 비어 있지 않다",
      "전체 교집합이 반드시 비어 있지 않다",
      "모든 두 집합이 서로소이다"
    ],
    "en": [
      "What does it mean for a family of sets to have the finite intersection property?",
      "Distinguish the full intersection from intersections of finite subfamilies.",
      "Every finite subfamily has nonempty intersection.",
      "The intersection of the entire family must be nonempty.",
      "Every two sets are disjoint."
    ]
  },
  "depth4.product.q05": {
    "source": [
      "Tychonoff theorem의 결론은?",
      "일반 곱에 대한 compactness 정리이다.",
      "compact 공간들의 임의 곱은 product topology에서 compact이다",
      "compact 공간들의 임의 box product는 compact이다",
      "compact 공간들의 무한 곱은 항상 metrizable이다"
    ],
    "en": [
      "What does Tychonoff's theorem assert?",
      "It is a compactness theorem for arbitrary products.",
      "An arbitrary product of compact spaces is compact in the product topology.",
      "An arbitrary box product of compact spaces is compact.",
      "An infinite product of compact spaces is always metrizable."
    ]
  }
});
