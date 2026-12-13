// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me11.bogachev.ch08.q01": {
    "source": [
      "실수선에서 \\(\\mu_n=\\frac12\\delta_{-1/n}+\\frac12\\delta_{2+1/n}\\)의 약극한은?",
      "유계 연속함수의 두 평가값은 각각 0과 2에서의 평가값으로 수렴한다.",
      "\\(\\delta_1\\)",
      "\\(\\delta_0\\)",
      "\\((\\delta_0+\\delta_2)/2\\)",
      "\\(\\delta_2\\)"
    ],
    "en": [
      "What is the weak limit of \\(\\mu_n=\\frac12\\delta_{-1/n}+\\frac12\\delta_{2+1/n}\\) on the real line?",
      "The two evaluations of every bounded continuous function converge to its values at 0 and 2.",
      "\\(\\delta_1\\)",
      "\\(\\delta_0\\)",
      "\\((\\delta_0+\\delta_2)/2\\)",
      "\\(\\delta_2\\)"
    ]
  },
  "me11.bogachev.ch08.q02": {
    "source": [
      "실수선 위 확률측도열 중 균등 tight하지 않은 것은?",
      "\\(\\delta_n\\)은 모든 고정된 콤팩트 집합에서 결국 질량 0을 갖는다. 나머지는 공통 유계 닫힌 구간에 지지되거나 고정 측도이다.",
      "\\(\\delta_{1/n}\\)",
      "\\(\\delta_n\\)",
      "\\(\\frac12(\\delta_{-1}+\\delta_1)\\)",
      "\\(\\mathrm{Unif}[0,1/n]\\)"
    ],
    "en": [
      "Which sequence of probability measures on the real line is not uniformly tight?",
      "\\(\\delta_n\\) eventually assigns zero mass to every fixed compact set. The others have a common compact support or are constant.",
      "\\(\\delta_{1/n}\\)",
      "\\(\\delta_n\\)",
      "\\(\\frac12(\\delta_{-1}+\\delta_1)\\)",
      "\\(\\mathrm{Unif}[0,1/n]\\)"
    ]
  },
  "me11.bogachev.ch08.q03": {
    "source": [
      "유한 이산 공간 \\(S=\\{a,b,c\\}\\)에서 확률측도열이 \\(\\mu_n\\Rightarrow\\mu\\)이고 \\(\\mu_n(\\{a\\})\\to 1/6\\), \\(\\mu_n(\\{b\\})\\to 1/3\\)이다. \\(12\\mu(\\{c\\})\\)를 구하라. 정수를 입력하라.",
      "확률측도에서 전체 질량은 \\(1\\)이고 이산 공간에서는 각 한원소 집합의 지시함수가 유계 연속이다. 따라서 \\(\\mu(\\{c\\})=1-1/6-1/3=1/2\\)이다."
    ],
    "en": [
      "On the finite discrete space \\(S=\\{a,b,c\\}\\), suppose \\(\\mu_n\\Rightarrow\\mu\\) for probability measures and \\(\\mu_n(\\{a\\})\\to 1/6\\), \\(\\mu_n(\\{b\\})\\to 1/3\\). Find \\(12\\mu(\\{c\\})\\). Enter an integer.",
      "Singleton indicators are bounded and continuous in the discrete topology. Thus the first two limits identify the corresponding masses of \\(\\mu\\), and \\(\\mu(\\{c\\})=1-1/6-1/3=1/2\\)."
    ]
  },
  "me11.bogachev.ch08.q04": {
    "source": [
      "\\(\\mu_n\\Rightarrow\\mathrm{Unif}[0,10]\\)인 실수선 위 확률측도열에 대해 \\(20\\lim_n\\mu_n((2,5])\\)를 구하라. 정수를 입력하라.",
      "경계의 두 점은 극한측도에서 영측도이다. 따라서 구간 질량은 3/10으로 수렴한다."
    ],
    "en": [
      "For probability measures on the real line with \\(\\mu_n\\Rightarrow\\mathrm{Unif}[0,10]\\), find \\(20\\lim_n\\mu_n((2,5])\\). Enter an integer.",
      "The two boundary points have zero limiting mass, so the interval mass converges to 3/10."
    ]
  },
  "me11.bogachev.ch08.q05": {
    "source": [
      "\\(\\delta_{1/n}\\Rightarrow\\delta_0\\)이지만 \\(\\delta_{1/n}(\\{0\\})\\)은 \\(\\delta_0(\\{0\\})\\)으로 수렴하지 않는다.",
      "각 항의 질량은 0이고 극한측도의 질량은 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Although \\(\\delta_{1/n}\\Rightarrow\\delta_0\\), the masses of \\(\\{0\\}\\) do not converge to its limiting mass.",
      "Each term assigns mass zero, whereas the limiting measure assigns mass one.",
      "True",
      "False"
    ]
  },
  "me11.bogachev.ch08.q06": {
    "source": [
      "\\(\\ell^2\\)에서 표준 단위벡터 \\(e_n\\)에 대한 \\(\\delta_{e_n}\\)을 노름 위상으로 고려한다. 옳은 것은?",
      "벡터 사이 거리는 \\(\\sqrt2\\)이므로 콤팩트 집합은 유한 개만 포함한다. 어떤 부분열도 tight하지 않으며 Prokhorov 정리에 의해 약수렴 부분열이 없다.",
      "원점의 Dirac 측도로 약수렴한다.",
      "노름 유계이므로 균등 tight하다.",
      "약수렴 부분열이 존재한다.",
      "약수렴 부분열이 없다."
    ],
    "en": [
      "Consider \\(\\delta_{e_n}\\) on \\(\\ell^2\\) with its norm topology, where \\(e_n\\) are the standard unit vectors. Which statement is correct?",
      "The vectors are pairwise at distance \\(\\sqrt2\\), so a compact set contains only finitely many. No subsequence is tight, and Prokhorov’s theorem rules out weakly convergent subsequences.",
      "They converge weakly to the Dirac measure at zero.",
      "They are uniformly tight because the vectors are norm bounded.",
      "A weakly convergent subsequence exists.",
      "No weakly convergent subsequence exists."
    ]
  },
  "me11.bogachev.ch08.q07": {
    "source": [
      "\\(\\mu_n=(1-n^{-2})\\delta_0+n^{-2}\\delta_n\\)에 대해 옳은 것은?",
      "유계 연속함수에 대한 오차는 \\(2\\|f\\|_\\infty/n^2\\) 이하이다. 이차 모멘트는 항상 1이므로 극한의 이차 모멘트 0과 다르다.",
      "약수렴하지만 이차 모멘트는 극한측도의 이차 모멘트로 수렴하지 않는다.",
      "tight하지 않다.",
      "약극한은 존재하지 않는다.",
      "이차 모멘트는 0으로 수렴한다."
    ],
    "en": [
      "Which statement holds for \\(\\mu_n=(1-n^{-2})\\delta_0+n^{-2}\\delta_n\\)?",
      "The error for a bounded continuous function is at most \\(2\\|f\\|_\\infty/n^2\\). The second moment is always 1, unlike the limiting second moment 0.",
      "Weak convergence holds, but second moments do not converge to the limiting second moment.",
      "The sequence is not tight.",
      "No weak limit exists.",
      "Second moments converge to zero."
    ]
  },
  "me11.bogachev.ch08.q08": {
    "source": [
      "실수선에서 균등 tight한 확률측도열의 모든 약수렴 부분열의 극한이 동일한 \\(\\nu\\)이다. 무엇이 반드시 성립하는가?",
      "Prokhorov 정리로 모든 부분열에서 약수렴하는 추가 부분열을 얻는다. 전체 수렴이 실패하면 극한의 어떤 근방 밖에 있는 부분열을 택할 수 있어 모순이다.",
      "전변동 수렴",
      "전체 열의 약수렴",
      "모든 밀도의 점별 수렴",
      "모든 일차 모멘트의 수렴"
    ],
    "en": [
      "A uniformly tight sequence of probability measures on the real line has the same limit \\(\\nu\\) along every weakly convergent subsequence. What must hold?",
      "By Prokhorov’s theorem every subsequence has a further weakly convergent subsequence. Failure of convergence would yield a subsequence outside some neighborhood of the proposed limit, a contradiction.",
      "Total variation convergence",
      "Weak convergence of the full sequence",
      "Pointwise convergence of all densities",
      "Convergence of all first moments"
    ]
  },
  "me11.bogachev.ch08.q09": {
    "source": [
      "\\(\\mu_n\\Rightarrow\\mu=(2\\delta_{-1}+3\\delta_0+5\\delta_1)/10\\)이다. 가능한 모든 이러한 열에 대해 \\(10\\limsup_n\\mu_n([0,1))\\)의 최댓값은? 정수를 입력하라.",
      "닫힌 포락집합 \\([0,1]\\)에 Portmanteau 정리를 적용하면 상한은 8이다. 질량 5/10을 \\(1-1/(n+1)\\)에 두고 나머지를 고정하면 달성한다."
    ],
    "en": [
      "Suppose \\(\\mu_n\\Rightarrow\\mu=(2\\delta_{-1}+3\\delta_0+5\\delta_1)/10\\). Over all such sequences, what is the maximum of \\(10\\limsup_n\\mu_n([0,1))\\)? Enter an integer.",
      "Portmanteau applied to the closure \\([0,1]\\) gives the upper bound 8. Moving the mass 5/10 to \\(1-1/(n+1)\\) while fixing the rest attains it."
    ]
  },
  "me11.bogachev.ch09.q01": {
    "source": [
      "\\(X\\)가 \\([-1,1]\\)에서 균등분포일 때 \\(Y=X^2\\)의 분포함수는 \\(0\\le t\\le1\\)에서 무엇인가?",
      "원상은 \\([-\\sqrt t,\\sqrt t]\\)이고 길이를 2로 나누면 된다.",
      "\\(t\\)",
      "\\(t^2\\)",
      "\\(\\sqrt t\\)",
      "\\(t/2\\)"
    ],
    "en": [
      "If \\(X\\) is uniform on \\([-1,1]\\), what is the distribution function of \\(Y=X^2\\) for \\(0\\le t\\le1\\)?",
      "The preimage is \\([-\\sqrt t,\\sqrt t]\\); divide its length by 2.",
      "\\(t\\)",
      "\\(t^2\\)",
      "\\(\\sqrt t\\)",
      "\\(t/2\\)"
    ]
  },
  "me11.bogachev.ch09.q02": {
    "source": [
      "\\([0,1]\\)의 Lebesgue 확률측도를 보존하는 자기 사상은?",
      "반사 \\(1-x\\)는 구간 길이를 보존한다. 다른 사상은 균등분포를 바꾼다.",
      "\\(1-x\\)",
      "\\(x/2\\)",
      "\\(x^3\\)",
      "\\(1/2\\)"
    ],
    "en": [
      "Which self-map of \\([0,1]\\) preserves Lebesgue probability measure?",
      "Reflection \\(1-x\\) preserves interval lengths. The other maps change the uniform distribution.",
      "\\(1-x\\)",
      "\\(x/2\\)",
      "\\(x^3\\)",
      "\\(1/2\\)"
    ]
  },
  "me11.bogachev.ch09.q03": {
    "source": [
      "\\(\\mu=2\\delta_{-2}+3\\delta_1+4\\delta_2\\), \\(T(x)=|x|\\)일 때 \\((T_*\\mu)(\\{2\\})\\)는? 정수를 입력하라.",
      "원상은 -2와 2이므로 질량의 합은 6이다."
    ],
    "en": [
      "For \\(\\mu=2\\delta_{-2}+3\\delta_1+4\\delta_2\\) and \\(T(x)=|x|\\), find \\((T_*\\mu)(\\{2\\})\\). Enter an integer.",
      "The preimage consists of -2 and 2, giving total mass 6."
    ]
  },
  "me11.bogachev.ch09.q04": {
    "source": [
      "\\(T\\)가 확률공간 \\((S,\\mu)\\)의 측도를 보존하는 자기 사상이라 하자. \\(\\int_S f\\,d\\mu=3\\)인 적분가능 함수 \\(f\\)에 대해 \\(\\int_S (2 f\\circ T-1)\\,d\\mu\\)를 구하라. 정수를 입력하라.",
      "\\(T_*\\mu=\\mu\\)이므로 \\(\\int_S f\\circ T\\,d\\mu=\\int_S f\\,d\\mu\\)이다. 상수항의 적분은 \\(1\\)이므로 값은 \\(2\\cdot3-1=5\\)이다."
    ],
    "en": [
      "Let \\(T\\) be a measure-preserving self-map of the probability space \\((S,\\mu)\\). For an integrable function \\(f\\) with \\(\\int_S f\\,d\\mu=3\\), find \\(\\int_S (2 f\\circ T-1)\\,d\\mu\\). Enter an integer.",
      "Because \\(T_*\\mu=\\mu\\), \\(\\int_S f\\circ T\\,d\\mu=\\int_S f\\,d\\mu\\). The constant \\(1\\) integrates to \\(1\\), so the result is \\(2\\cdot3-1=5\\)."
    ]
  },
  "me11.bogachev.ch09.q05": {
    "source": [
      "표준 Borel 공간 사이의 Borel 가측 전단사는 Borel 가측 역함수를 갖는다.",
      "Lusin–Souslin 정리에 의해 Borel 단사의 Borel 집합 상은 Borel이다. 이를 역함수의 가측성에 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A Borel measurable bijection between standard Borel spaces has a Borel measurable inverse.",
      "By the Lusin–Souslin theorem, a Borel injection maps Borel sets to Borel sets. This gives measurability of the inverse.",
      "True",
      "False"
    ]
  },
  "me11.bogachev.ch09.q06": {
    "source": [
      "\\(\\mu_n\\Rightarrow\\mu\\)인 실수선 위 확률측도와 Borel 사상 \\(T:\\mathbb R\\to\\mathbb R\\)에 대해 \\(T_*\\mu_n\\Rightarrow T_*\\mu\\)를 보장하는 추가 조건은?",
      "연속사상 정리의 거의 모든 점 연속 조건은 극한측도에 관한 것이다. 다른 조건들은 \\(\\mu_n=\\delta_{1/n},\\mu=\\delta_0,T=1_{(0,\\infty)}\\)에서 모두 성립하지만 결론은 실패한다.",
      "T가 유계이다.",
      "T가 각 \\(\\mu_n\\)에 대해 거의 모든 점에서 연속이다.",
      "T의 불연속점이 유한 개이다.",
      "T의 불연속집합이 \\(\\mu\\)-영집합이다."
    ],
    "en": [
      "For probability measures \\(\\mu_n\\Rightarrow\\mu\\) on the real line and a Borel map \\(T:\\mathbb R\\to\\mathbb R\\), which additional condition guarantees \\(T_*\\mu_n\\Rightarrow T_*\\mu\\)?",
      "The almost-everywhere continuity condition in the mapping theorem concerns the limiting measure. All other conditions hold for \\(\\mu_n=\\delta_{1/n},\\mu=\\delta_0,T=1_{(0,\\infty)}\\), but the conclusion fails.",
      "T is bounded.",
      "T is continuous almost everywhere with respect to each \\(\\mu_n\\).",
      "T has finitely many discontinuities.",
      "The discontinuity set of T is \\(\\mu\\)-null."
    ]
  },
  "me11.bogachev.ch09.q07": {
    "source": [
      "\\(S=\\{0,1\\}^{\\mathbb N}\\)에 독립 공정 동전의 곱확률측도를 주고 첫 좌표를 버리는 사상 \\(T\\)를 생각하자. 옳은 것은?",
      "모든 유한 좌표 원통집합의 확률이 보존되므로 \\(T\\)는 곱측도를 보존한다. 확률 \\(1\\)인 가측집합은 첫 좌표 \\(0,1\\) 각각의 단면에서 모두 확률 \\(1\\)인 꼬리 집합을 가지므로, 같은 꼬리를 갖는 서로 다른 열을 반드시 함께 포함한다.",
      "측도를 보존하지 않는다.",
      "측도를 보존하지만 확률이 1인 어떤 가측집합에서도 단사가 아니다.",
      "측도를 보존하며 확률이 1인 가측집합에 제한하면 단사가 될 수 있다.",
      "단사이지만 전사가 아니다."
    ],
    "en": [
      "Give \\(S=\\{0,1\\}^{\\mathbb N}\\) the product measure of independent fair coin tosses. Let \\(T\\) delete the first coordinate. Which statement is true?",
      "Cylinder probabilities are unchanged, so \\(T\\) preserves the product measure. In any measurable set of probability one, both sections corresponding to the first bit have tail probability one. Their intersection contains a tail with both prefixes in the set.",
      "It does not preserve measure.",
      "It preserves measure but is injective on no measurable set of probability one.",
      "It preserves measure and can restrict to an injection on a measurable set of probability one.",
      "It is injective but not surjective."
    ]
  },
  "me11.bogachev.ch09.q08": {
    "source": [
      "확률공간 A는 질량 \\(1/2,1/3,1/6\\)의 세 점, B는 질량 \\(1/2,1/2\\)의 두 점으로 이루어진다. 영집합을 제외한 측도공간 동형과 측도 보존 사상에 관해 옳은 것은?",
      "A의 작은 두 원자를 합치면 B로 가는 측도 보존 사상이 된다. 역방향은 1/3 질량의 원상을 만들 수 없다. 모든 점이 양의 질량이므로 동형도 없다.",
      "두 공간은 동형이다.",
      "B에서 A로만 측도 보존 사상이 존재한다.",
      "A에서 B로만 측도 보존 사상이 존재한다.",
      "어느 방향으로도 측도 보존 사상이 없다."
    ],
    "en": [
      "Probability space A has three points of masses \\(1/2,1/3,1/6\\), and B has two points of masses \\(1/2,1/2\\). Which statement about isomorphisms modulo null sets and measure-preserving maps is correct?",
      "Merging the two smaller atoms of A gives a measure-preserving map to B. In the reverse direction no preimage can have mass 1/3. Every point has positive mass, so no isomorphism exists either.",
      "The spaces are isomorphic.",
      "A measure-preserving map exists only from B to A.",
      "A measure-preserving map exists only from A to B.",
      "No measure-preserving map exists in either direction."
    ]
  },
  "me11.bogachev.ch09.q09": {
    "source": [
      "\\([0,1]^2\\)의 균등확률측도에서 \\(T(x,y)=(x,x+y)\\)로 밀어낸 측도를 \\(\\nu\\)라 하자. \\(24\\nu(\\{(u,v):v<1,\\ u>1/2\\})\\)를 구하라. 정수를 입력하라.",
      "원상은 \\(1/2<x<1,0\\le y<1-x\\)인 삼각형이다. 넓이는 \\(1/8\\)이므로 답은 3이다."
    ],
    "en": [
      "Let \\(\\nu\\) be the pushforward of uniform probability measure on \\([0,1]^2\\) under \\(T(x,y)=(x,x+y)\\). Find \\(24\\nu(\\{(u,v):v<1,\\ u>1/2\\})\\). Enter an integer.",
      "The preimage is the triangle \\(1/2<x<1,0\\le y<1-x\\). Its area is \\(1/8\\), giving 3."
    ]
  }
});
