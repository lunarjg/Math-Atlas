// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me12.royden.ch20.q01": {
    "source": [
      "\\([0,1]\\)에서 \\(F(x)=x^3\\)인 분포함수로 정한 측도에서 \\(\\mu((1/2,1])\\)는?",
      "분포함수의 차는 \\(1-1/8=7/8\\)이다.",
      "\\(1/8\\)",
      "\\(3/4\\)",
      "\\(7/8\\)",
      "\\(1\\)"
    ],
    "en": [
      "For the measure on \\([0,1]\\) with distribution function \\(F(x)=x^3\\), what is \\(\\mu((1/2,1])\\)?",
      "The difference of distribution function values is \\(1-1/8=7/8\\).",
      "\\(1/8\\)",
      "\\(3/4\\)",
      "\\(7/8\\)",
      "\\(1\\)"
    ]
  },
  "me12.royden.ch20.q02": {
    "source": [
      "두 이진 좌표의 결합분포가 \\(00,01,10,11\\)에 순서대로 질량 \\((1,2,3,4)/10\\)을 부여한다. 첫 번째 좌표가 \\(1\\)일 주변확률은?",
      "두 번째 좌표에 대해 합하면 \\((3+4)/10=7/10\\)이다.",
      "\\(3/10\\)",
      "\\(7/10\\)",
      "\\(6/10\\)",
      "\\(4/10\\)"
    ],
    "en": [
      "A joint distribution on two binary coordinates assigns masses \\((1,2,3,4)/10\\) in the order \\(00,01,10,11\\). What is the marginal probability that the first coordinate is \\(1\\)?",
      "Summing over the second coordinate gives \\((3+4)/10=7/10\\).",
      "\\(3/10\\)",
      "\\(7/10\\)",
      "\\(6/10\\)",
      "\\(4/10\\)"
    ]
  },
  "me12.royden.ch20.q03": {
    "source": [
      "\\(\\mathbb R\\) 위 측도 \\(\\mu=2\\delta_0+5\\delta_2+3\\delta_4\\)에 대해 \\(\\mu([0,4))\\)를 구하라. 답은 정수로 입력하라.",
      "0과 2만 포함하므로 \\(2+5=7\\)이다."
    ],
    "en": [
      "For the measure \\(\\mu=2\\delta_0+5\\delta_2+3\\delta_4\\) on \\(\\mathbb R\\), find \\(\\mu([0,4))\\). Enter an integer.",
      "Only 0 and 2 belong to the interval, so the mass is \\(2+5=7\\)."
    ]
  },
  "me12.royden.ch20.q04": {
    "source": [
      "밀도 \\(c x\\)를 \\([0,2]\\)에서 갖고 밖에서는 0인 측도의 총질량이 12이다. \\(c\\)를 구하라. 답은 정수로 입력하라.",
      "총질량은 \\(c\\int_0^2 x\\,dx=2c\\)이다."
    ],
    "en": [
      "A measure has density \\(cx\\) on \\([0,2]\\) and zero elsewhere, with total mass 12. Find \\(c\\). Enter an integer.",
      "The total mass is \\(c\\int_0^2 x\\,dx=2c\\)."
    ]
  },
  "me12.royden.ch20.q05": {
    "source": [
      "유한 측도 \\(\\mu\\)와 가측 집합 \\(A\\)에 대해 원래 시그마 대수 위의 함수 \\(\\nu(E)=\\mu(E\\cap A)\\)는 측도이다.",
      "서로소 합집합과 \\(A\\)의 교집합은 서로소 합집합으로 분배되므로 가산가법성이 성립한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a finite measure \\(\\mu\\) and a measurable set \\(A\\), the function \\(\\nu(E)=\\mu(E\\cap A)\\) on the original sigma-algebra is a measure.",
      "Intersection with \\(A\\) distributes over disjoint unions, giving countable additivity.",
      "True",
      "False"
    ]
  },
  "me12.royden.ch20.q06": {
    "source": [
      "\\(\\mathbb N\\)에서 유한 집합과 여유한 집합으로 이루어진 집합 대수를 생각하자. 유한 집합에 \\(0\\), 여유한 집합에 \\(1\\)을 부여하는 함수에 대한 옳은 판정은?",
      "유한가법이지만 한원소 집합들의 가산합집합이 전체 공간이므로 전측도가 아니며 측도로 확장되지 않는다.",
      "유한가법이 아니다",
      "전측도이며 유일하게 확장된다",
      "유한가법이지만 측도로 확장되지 않는다",
      "두 개 이상의 확장이 존재한다"
    ],
    "en": [
      "On the algebra of finite and cofinite subsets of \\(\\mathbb N\\), a set function assigns \\(0\\) to finite sets and \\(1\\) to cofinite sets. Which statement is correct?",
      "It is finitely additive, but the countable union of singletons is the whole space, so it is not a premeasure and has no measure extension.",
      "It is not finitely additive.",
      "It is a premeasure with a unique extension.",
      "It is finitely additive but has no measure extension.",
      "It has at least two measure extensions."
    ]
  },
  "me12.royden.ch20.q07": {
    "source": [
      "\\(\\mathbb R\\) 위의 두 보렐 측도가 모든 유계 구간 \\((a,b]\\)에서 같은 유한 값을 갖는다. 반드시 성립하는 것은?",
      "구간 \\((a,b]\\)들과 공집합은 유한 교집합에 닫힌 보렐 시그마 대수의 생성족이며, 그중 가산 개의 유한 측도 구간으로 \\(\\mathbb R\\)을 덮을 수 있다. 따라서 측도의 유일성 정리가 적용된다.",
      "모든 보렐 집합에서 일치한다",
      "유계 보렐 집합에서만 일치할 수 있다",
      "총질량이 유한해야 한다",
      "두 측도 모두 르베그 측도이다"
    ],
    "en": [
      "Two Borel measures on \\(\\mathbb R\\) agree and are finite on every bounded interval of the form \\((a,b]\\). What must hold?",
      "The intervals \\((a,b]\\), together with the empty set, form a generating family closed under finite intersections, and countably many of these intervals cover \\(\\mathbb R\\) with finite measure on each. Thus the uniqueness theorem for measures applies.",
      "They agree on all Borel sets.",
      "They may agree only on bounded Borel sets.",
      "Their total masses must be finite.",
      "Both are Lebesgue measure."
    ]
  },
  "me12.royden.ch20.q08": {
    "source": [
      "\\(\\{0,1\\}^{\\mathbb N}\\)에서 각 길이 \\(n\\)의 모든 단어에 질량 \\(3^{-n}\\)을 주는 원통집합 처방을 생각하자. 어떤 판정이 옳은가?",
      "각 원통은 두 자식 원통의 서로소 합인데 자식 질량의 합은 부모 질량의 \\(2/3\\)이므로 일관성이 실패한다.",
      "확률측도로 유일하게 확장된다",
      "총질량이 무한인 측도로 확장된다",
      "가산가법성만 추가하면 된다",
      "유한가법성부터 실패한다"
    ],
    "en": [
      "On \\(\\{0,1\\}^{\\mathbb N}\\), prescribe mass \\(3^{-n}\\) to every cylinder specified by a word of length \\(n\\). Which conclusion is correct?",
      "Each cylinder is the disjoint union of its two children, whose combined mass is \\(2/3\\) of the parent mass, violating consistency.",
      "It extends uniquely to a probability measure.",
      "It extends to a measure of infinite total mass.",
      "Only countable additivity needs to be imposed.",
      "Even finite additivity fails."
    ]
  },
  "me12.royden.ch20.q09": {
    "source": [
      "\\(\\mathbb R\\)에서 우연속 비감소 함수 \\(F(x)=0\\) (\\(x<0\\)), \\(F(x)=2+3x\\) (\\(0\\le x<2\\)), \\(F(x)=11\\) (\\(x\\ge2\\))가 정하는 Lebesgue–Stieltjes 측도에서 \\(\\mu([0,2]\\setminus\\{1\\})\\)를 구하라. 답은 정수로 입력하라.",
      "0과 2의 점질량은 각각 2와 3이고 열린 구간의 질량은 6이다. 1에서는 연속이므로 제거되는 질량은 0이다."
    ],
    "en": [
      "Let the right-continuous nondecreasing function \\(F(x)=0\\) for \\(x<0\\), \\(F(x)=2+3x\\) for \\(0\\le x<2\\), and \\(F(x)=11\\) for \\(x\\ge2\\) define a Lebesgue–Stieltjes measure. Find \\(\\mu([0,2]\\setminus\\{1\\})\\). Enter an integer.",
      "The atoms at 0 and 2 have masses 2 and 3, and the open interval has mass 6. Continuity at 1 means its removal subtracts zero mass."
    ]
  },
  "me12.royden.ch22.q01": {
    "source": [
      "균등확률을 갖는 \\(\\{0,1,2,3\\}\\)에서 \\(T(x)=x+1\\pmod{4}\\)이다. \\(T^{-1}(\\{0\\})\\)의 측도와 원소가 \\(2\\)개인 불변 부분집합의 수를 순서대로 나열한 쌍은?",
      "\\(\\{0\\}\\)의 역상은 한원소 집합 \\(\\{3\\}\\)이고 측도는 \\(1/4\\)이다. 순열이 하나의 순환이므로 공집합도 전체도 아닌 부분집합은 불변일 수 없다.",
      "\\((1/4,0)\\)",
      "\\((1/4,2)\\)",
      "\\((1/2,0)\\)",
      "\\((1/2,2)\\)"
    ],
    "en": [
      "On \\(\\{0,1,2,3\\}\\) with uniform probability, let \\(T(x)=x+1\\pmod{4}\\). What is the pair consisting of the measure of \\(T^{-1}(\\{0\\})\\) and the number of invariant subsets of cardinality \\(2\\)?",
      "The preimage of \\(\\{0\\}\\) is the singleton \\(\\{3\\}\\), of measure \\(1/4\\). The permutation is a single cycle, so a proper nonempty subset cannot be invariant.",
      "\\((1/4,0)\\)",
      "\\((1/4,2)\\)",
      "\\((1/2,0)\\)",
      "\\((1/2,2)\\)"
    ]
  },
  "me12.royden.ch22.q02": {
    "source": [
      "\\([0,1]\\)의 르베그 확률측도에서 \\(T(x)=1-x\\)에 대한 비자명한 불변 집합은?",
      "중앙 구간은 반사에 의해 자기 자신으로 옮겨지고 측도가 1/2이다.",
      "\\([0,1/4]\\)",
      "\\([1/4,3/4]\\)",
      "\\([0,1/2)\\)",
      "\\((3/4,1]\\)"
    ],
    "en": [
      "For \\(T(x)=1-x\\) on \\([0,1]\\) with Lebesgue probability, which is a nontrivial invariant set?",
      "The central interval maps to itself under reflection and has measure 1/2.",
      "\\([0,1/4]\\)",
      "\\([1/4,3/4]\\)",
      "\\([0,1/2)\\)",
      "\\((3/4,1]\\)"
    ]
  },
  "me12.royden.ch22.q03": {
    "source": [
      "\\(\\{0,1,2,3,4,5\\}\\)의 균등확률측도를 \\(\\mu\\)라 하고 \\(T(x)=\\lfloor x/2\\rfloor\\)라 하자. 밀어낸 측도 \\(T_*\\mu\\)에서 양의 측도를 갖는 한원소 집합은 몇 개인가? 답은 정수로 입력하라.",
      "원래 공간의 각 점은 양의 질량을 가지므로, 한원소 집합의 역상이 비어 있지 않을 때에만 그 집합의 밀어낸 질량이 양수이다. \\(T\\)의 상은 \\(\\{0,1,2\\}\\)이므로 그런 점은 \\(3\\)개이다."
    ],
    "en": [
      "For the uniform probability measure \\(\\mu\\) on \\(\\{0,1,2,3,4,5\\}\\), let \\(T(x)=\\lfloor x/2\\rfloor\\). Find the number of points whose singletons have positive measure under the pushforward \\(T_*\\mu\\). Enter an integer.",
      "A singleton has positive pushforward mass exactly when its preimage is nonempty, because every point has positive original mass. The image of \\(T\\) is \\(\\{0,1,2\\}\\), so there are \\(3\\) such points."
    ]
  },
  "me12.royden.ch22.q04": {
    "source": [
      "원 \\(\\mathbb R/\\mathbb Z\\)에서 \\(T(x)=x+2/7\\pmod1\\)이다. 모든 점을 원위치로 보내는 최소 양의 반복 횟수는? 답은 정수로 입력하라.",
      "\\(2n/7\\)이 정수여야 하며 2와 7은 서로소이다."
    ],
    "en": [
      "On the circle \\(\\mathbb R/\\mathbb Z\\), let \\(T(x)=x+2/7\\pmod1\\). What is the least positive number of iterations returning every point to itself? Enter an integer.",
      "We require \\(2n/7\\) to be an integer, and 2 and 7 are coprime."
    ]
  },
  "me12.royden.ch22.q05": {
    "source": [
      "항등변환은 모든 확률측도를 보존한다.",
      "모든 가측 집합의 역상이 그 집합 자체이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The identity transformation preserves every probability measure.",
      "The preimage of every measurable set is the set itself.",
      "True",
      "False"
    ]
  },
  "me12.royden.ch22.q06": {
    "source": [
      "\\([0,1]\\)의 보렐 확률측도 \\(\\mu\\)가 \\(T(x)=x/2\\)에 불변이다. 가능한 \\(\\mu\\)는?",
      "불변성으로 \\(\\int x\\,d\\mu=\\frac12\\int x\\,d\\mu\\)이므로 적분은 0이다. 비음수 함수의 적분이 0이므로 질량은 0에 집중된다.",
      "\\(\\delta_1\\)",
      "\\((\\delta_0+\\delta_1)/2\\)",
      "\\(\\delta_0\\)",
      "르베그 측도"
    ],
    "en": [
      "A Borel probability measure \\(\\mu\\) on \\([0,1]\\) is invariant under \\(T(x)=x/2\\). Which measure is possible?",
      "Invariance gives \\(\\int x\\,d\\mu=\\frac12\\int x\\,d\\mu\\), hence the integral vanishes. Nonnegativity forces all mass to be concentrated at 0.",
      "\\(\\delta_1\\)",
      "\\((\\delta_0+\\delta_1)/2\\)",
      "\\(\\delta_0\\)",
      "\\(\\text{Lebesgue measure}\\)"
    ]
  },
  "me12.royden.ch22.q07": {
    "source": [
      "원 \\(\\mathbb R/\\mathbb Z\\)의 르베그 확률측도에서 \\(T(x)=x+\\alpha\\pmod1\\), \\(\\alpha\\notin\\mathbb Q\\)이다. 불변인 \\(L^2\\) 함수에 대해 옳은 것은?",
      "푸리에 계수는 \\((e^{2\\pi i n\\alpha}-1)\\widehat f(n)=0\\)을 만족한다. 무리수 조건과 푸리에 완비성으로 거의 어디서나 상수이다.",
      "모든 연속함수가 불변이다",
      "거의 어디서나 상수이다",
      "평균이 반드시 0이다",
      "비상수 불변 삼각다항식이 존재한다"
    ],
    "en": [
      "On the circle with Lebesgue probability, let \\(T(x)=x+\\alpha\\pmod1\\), where \\(\\alpha\\notin\\mathbb Q\\). What holds for invariant \\(L^2\\) functions?",
      "Fourier coefficients satisfy \\((e^{2\\pi i n\\alpha}-1)\\widehat f(n)=0\\). Irrationality and Fourier completeness imply that the function is constant almost everywhere.",
      "Every continuous function is invariant.",
      "They are constant almost everywhere.",
      "Their mean must be zero.",
      "A nonconstant invariant trigonometric polynomial exists."
    ]
  },
  "me12.royden.ch22.q08": {
    "source": [
      "\\([0,1)\\)에서 \\(T(x)=2x\\pmod1\\)이다. 밀도 \\(h(x)=1+a\\cos(2\\pi x)\\), \\(|a|\\le1\\)인 확률측도가 불변일 필요충분조건은?",
      "변수변환을 하면 밀어낸 측도의 밀도는 \\((h(y/2)+h((y+1)/2))/2=1\\)이다. 이 밀도가 원래 밀도와 거의 어디서나 일치할 필요충분조건은 \\(a=0\\)이다.",
      "\\(a=1\\)",
      "\\(a=-1\\)",
      "\\(|a|=1\\)",
      "\\(a=0\\)"
    ],
    "en": [
      "On \\([0,1)\\), let \\(T(x)=2x\\pmod1\\). When is the probability measure with density \\(h(x)=1+a\\cos(2\\pi x)\\), \\(|a|\\le1\\), invariant?",
      "The change of variables gives the pushforward density \\((h(y/2)+h((y+1)/2))/2=1\\). It equals the original density almost everywhere exactly when \\(a=0\\).",
      "\\(a=1\\)",
      "\\(a=-1\\)",
      "\\(|a|=1\\)",
      "\\(a=0\\)"
    ]
  },
  "me12.royden.ch22.q09": {
    "source": [
      "\\(X=\\{0,1,2,3,4\\}\\)에서 \\(T=(0\\ 1)(2\\ 3\\ 4)\\)라 하고, 확률측도 \\(\\mu\\)가 \\(0,1\\)에 각각 질량 \\(1/4\\), \\(2,3,4\\)에 각각 질량 \\(1/6\\)을 준다고 하자. 점의 번호에 대한 시간평균을 \\(g(x)=\\lim_{N\\to\\infty}N^{-1}\\sum_{j=0}^{N-1}T^j(x)\\)라 할 때 \\(8\\int_X g^2\\,d\\mu\\)를 구하라. 답은 정수로 입력하라.",
      "시간평균은 첫 순환에서 \\(1/2\\), 두 번째 순환에서 \\(3\\)이고, 각 순환의 질량은 \\(1/2\\)이다. 따라서 \\(8\\int_X g^2\\,d\\mu=8((1/2)(1/2)^2+(1/2)3^2)=37\\)이다."
    ],
    "en": [
      "Let \\(T=(0\\ 1)(2\\ 3\\ 4)\\) on \\(X=\\{0,1,2,3,4\\}\\), with masses \\(1/4\\) at \\(0,1\\) and \\(1/6\\) at \\(2,3,4\\). Let \\(g(x)=\\lim_{N\\to\\infty}N^{-1}\\sum_{j=0}^{N-1}T^j(x)\\) be the time average of the point label. What is \\(8\\int_X g^2\\,d\\mu\\)? Enter an integer.",
      "The time average is \\(1/2\\) on the first cycle and \\(3\\) on the second cycle, and each cycle has mass \\(1/2\\). Thus \\(8\\int_X g^2\\,d\\mu=8((1/2)(1/2)^2+(1/2)3^2)=37\\)."
    ]
  }
});
