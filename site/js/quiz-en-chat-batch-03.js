// Batch 03: English display translations; source text preserved.
'use strict';
MA.quizEnglish.register({
  "pf-sets.legacy-1": {
    "source": [
      "A={1,2}, B={2,3}일 때 (A∪B)∖(A∩B)는?",
      "두 집합 중 정확히 하나에 들어 있는 원소를 남긴다.",
      "{1,3}",
      "{2}",
      "{1,2,3}"
    ],
    "en": [
      "If \\(A=\\{1,2\\}\\) and \\(B=\\{2,3\\}\\), what is \\((A\\cup B)\\setminus(A\\cap B)\\)?",
      "Keep the elements belonging to exactly one of the two sets.",
      "\\(\\{1,3\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{1,2,3\\}\\)"
    ]
  },
  "pf-sets.legacy-2": {
    "source": [
      "세 원소 집합의 멱집합에는 원소가 몇 개인가?",
      "각 원소의 포함 여부를 독립적으로 고른다.",
      "8",
      "6",
      "9"
    ],
    "en": [
      "How many elements does the power set of a three-element set have?",
      "Independently choose whether to include each element.",
      "8",
      "6",
      "9"
    ]
  },
  "pf-sets.legacy-3": {
    "source": [
      "A⊆B가 거짓임을 보일 증인은?",
      "부분집합 조건을 어기는 원소가 하나면 된다.",
      "A에 있고 B에는 없는 원소",
      "B에 있고 A에는 없는 원소",
      "두 집합의 공통 원소"
    ],
    "en": [
      "What is a witness that \\(A\\subseteq B\\) is false?",
      "One element violating the subset condition suffices.",
      "An element of \\(A\\) not in \\(B\\)",
      "An element of \\(B\\) not in \\(A\\)",
      "An element common to both sets"
    ]
  },
  "pf-sets.legacy-4": {
    "source": [
      "A×B가 공집합이고 A에 원소가 있다. 무엇이 따르는가?",
      "B에도 원소가 있다면 두 원소로 순서쌍을 만들 수 있다.",
      "B가 공집합이다",
      "A와 B가 같다",
      "B에 원소가 하나 있다"
    ],
    "en": [
      "Suppose \\(A\\times B=\\varnothing\\) and \\(A\\) is nonempty. What follows?",
      "If \\(B\\) were nonempty too, we could form an ordered pair from the two elements.",
      "\\(B\\) is empty.",
      "\\(A=B\\).",
      "\\(B\\) has one element."
    ]
  },
  "pf-sets.legacy-5": {
    "source": [
      "집합 {∅}의 원소 수는?",
      "빈 집합 자체가 한 원소로 들어 있다.",
      "1",
      "0",
      "2"
    ],
    "en": [
      "How many elements are in \\(\\{\\varnothing\\}\\)?",
      "The empty set itself is an element.",
      "1",
      "0",
      "2"
    ]
  },
  "pf-logic.legacy-1": {
    "source": [
      "P⇒Q가 거짓인 경우는?",
      "전제가 성립하는데 결론이 실패할 때만 함의가 거짓이다.",
      "P는 참이고 Q는 거짓",
      "P는 거짓이고 Q는 참",
      "둘 다 거짓"
    ],
    "en": [
      "When is \\(P\\Rightarrow Q\\) false?",
      "An implication is false only when its premise holds and its conclusion fails.",
      "\\(P\\) is true and \\(Q\\) is false.",
      "\\(P\\) is false and \\(Q\\) is true.",
      "Both are false."
    ]
  },
  "pf-logic.legacy-2": {
    "source": [
      "¬(P∨Q)와 동치인 식은?",
      "어느 쪽도 참이면 안 된다.",
      "¬P∧¬Q",
      "¬P∨¬Q",
      "P∧Q"
    ],
    "en": [
      "Which expression is equivalent to \\(\\neg(P\\lor Q)\\)?",
      "Neither proposition may be true.",
      "\\(\\neg P\\land\\neg Q\\)",
      "\\(\\neg P\\lor\\neg Q\\)",
      "\\(P\\land Q\\)"
    ]
  },
  "pf-logic.legacy-3": {
    "source": [
      "P와 Q 중 정확히 하나가 참이라는 조건은?",
      "적어도 하나라는 조건에서 둘 다 참인 경우를 뺀다.",
      "(P∨Q)∧¬(P∧Q)",
      "P∨Q",
      "¬(P∨Q)"
    ],
    "en": [
      "Which condition says that exactly one of \\(P,Q\\) is true?",
      "Exclude the case where both are true from the condition that at least one is true.",
      "\\((P\\lor Q)\\land\\neg(P\\land Q)\\)",
      "\\(P\\lor Q\\)",
      "\\(\\neg(P\\lor Q)\\)"
    ]
  },
  "pf-logic.legacy-4": {
    "source": [
      "P⇒Q와 Q⇒R가 모두 참이다. 반드시 참인 것은?",
      "P에서 Q를 얻고 다시 R을 얻는다.",
      "P⇒R",
      "R⇒P",
      "Q⇒P"
    ],
    "en": [
      "Suppose \\(P\\Rightarrow Q\\) and \\(Q\\Rightarrow R\\) are both true. What must be true?",
      "From \\(P\\) obtain \\(Q\\), and then obtain \\(R\\).",
      "\\(P\\Rightarrow R\\)",
      "\\(R\\Rightarrow P\\)",
      "\\(Q\\Rightarrow P\\)"
    ]
  },
  "pf-logic.legacy-5": {
    "source": [
      "P⇔Q를 증명하려면 어떤 두 주장이 필요한가?",
      "양쪽 방향이 필요하며 대우는 원래 방향과 같다.",
      "P⇒Q와 Q⇒P",
      "P⇒Q와 ¬Q⇒¬P",
      "P∨Q와 P⇒Q"
    ],
    "en": [
      "Which two statements are needed to prove \\(P\\Leftrightarrow Q\\)?",
      "Both directions are required; the contrapositive is equivalent to the original direction.",
      "\\(P\\Rightarrow Q\\) and \\(Q\\Rightarrow P\\)",
      "\\(P\\Rightarrow Q\\) and \\(\\neg Q\\Rightarrow\\neg P\\)",
      "\\(P\\lor Q\\) and \\(P\\Rightarrow Q\\)"
    ]
  },
  "pf-quant.legacy-1": {
    "source": [
      "모든 정수 n에 대해 n보다 큰 정수 m이 있다는 명제에서 가능한 m은?",
      "m은 먼저 주어진 n에 의존해도 된다.",
      "n+1",
      "n−1",
      "고정된 정수 100"
    ],
    "en": [
      "In the statement that for every integer \\(n\\) there exists an integer \\(m>n\\), what is a possible choice of \\(m\\)?",
      "The choice of \\(m\\) may depend on the previously given \\(n\\).",
      "\\(n+1\\)",
      "\\(n-1\\)",
      "The fixed integer 100"
    ]
  },
  "pf-quant.legacy-2": {
    "source": [
      "“모든 x에 대해 어떤 y가 R(x,y)를 만족한다”의 부정은?",
      "부정이 양화사를 통과하면 전칭과 존재가 서로 바뀐다.",
      "어떤 x에서는 모든 y가 R을 만족하지 않는다",
      "모든 x에서 모든 y가 R을 만족하지 않는다",
      "어떤 x와 y가 R을 만족하지 않는다"
    ],
    "en": [
      "What is the negation of “For every \\(x\\), there exists a \\(y\\) satisfying \\(R(x,y)\\)”?",
      "Negation interchanges universal and existential quantifiers.",
      "For some \\(x\\), no \\(y\\) satisfies \\(R\\).",
      "For every \\(x\\), no \\(y\\) satisfies \\(R\\).",
      "There exist \\(x,y\\) that do not satisfy \\(R\\)."
    ]
  },
  "pf-quant.legacy-3": {
    "source": [
      "실수 x,y에 대해 참인 것은?",
      "x가 주어지면 y=−x로 택하면 된다.",
      "모든 x에 대해 x+y=0인 y가 있다",
      "모든 x에 대해 x+y=0이 되는 하나의 고정된 y가 있다",
      "모든 x,y에 대해 x+y=0이다"
    ],
    "en": [
      "Which statement about real numbers \\(x,y\\) is true?",
      "Given \\(x\\), choose \\(y=-x\\).",
      "For every \\(x\\), there exists \\(y\\) such that \\(x+y=0\\).",
      "There is a single fixed \\(y\\) such that \\(x+y=0\\) for every \\(x\\).",
      "For all \\(x,y\\), \\(x+y=0\\)."
    ]
  },
  "pf-quant.legacy-4": {
    "source": [
      "A의 모든 원소가 양수라는 명제의 반례는?",
      "반례는 양화의 범위 안에 있고 결론을 어겨야 한다.",
      "A에 속하는 0 이하의 수",
      "A 밖에 있는 음수",
      "A에 속하는 양수"
    ],
    "en": [
      "What is a counterexample to the statement that every element of \\(A\\) is positive?",
      "A counterexample must belong to the quantified domain and violate the conclusion.",
      "A nonpositive number in \\(A\\)",
      "A negative number outside \\(A\\)",
      "A positive number in \\(A\\)"
    ]
  },
  "pf-quant.legacy-5": {
    "source": [
      "공집합의 모든 원소가 소수라는 명제의 진릿값은?",
      "조건을 어기는 원소가 존재하지 않는다.",
      "참",
      "거짓",
      "원소를 하나 추가해야 정해진다"
    ],
    "en": [
      "What is the truth value of the statement that every element of the empty set is prime?",
      "There is no element violating the condition.",
      "True",
      "False",
      "It cannot be determined until an element is added."
    ]
  },
  "pf-direct.legacy-1": {
    "source": [
      "홀수 두 개의 합이 짝수라는 직접 증명에 쓸 표현은?",
      "첫 식은 임의의 두 홀수의 합을 2의 배수로 표시한다.",
      "(2a+1)+(2b+1)=2(a+b+1)",
      "2a+2b=2(a+b)",
      "(2a+1)(2b+1)=2(2ab+a+b)+1"
    ],
    "en": [
      "Which expression can be used in a direct proof that the sum of two odd integers is even?",
      "The first expression writes the sum of arbitrary odd integers as a multiple of 2.",
      "\\((2a+1)+(2b+1)=2(a+b+1)\\)",
      "\\(2a+2b=2(a+b)\\)",
      "\\((2a+1)(2b+1)=2(2ab+a+b)+1\\)"
    ]
  },
  "pf-direct.legacy-2": {
    "source": [
      "a가 b를 나누고 b가 c를 나눈다. b=ak, c=bℓ에서 얻는 식은?",
      "정수 kℓ이 나눗셈의 증인이다.",
      "c=a(kℓ)",
      "c=a(k+ℓ)",
      "a=c(kℓ)"
    ],
    "en": [
      "Suppose \\(a\\) divides \\(b\\) and \\(b\\) divides \\(c\\). What follows from \\(b=ak,\\ c=b\\ell\\)?",
      "The integer \\(k\\ell\\) witnesses divisibility.",
      "\\(c=a(k\\ell)\\)",
      "\\(c=a(k+\\ell)\\)",
      "\\(a=c(k\\ell)\\)"
    ]
  },
  "pf-direct.legacy-3": {
    "source": [
      "정수 n에 대해 n(n+1)이 짝수인 이유는?",
      "짝수 인수 하나가 있으면 곱은 2의 배수이다.",
      "두 연속 정수 중 하나가 짝수이다",
      "두 인수가 모두 홀수이다",
      "두 인수의 합이 짝수이다"
    ],
    "en": [
      "Why is \\(n(n+1)\\) even for every integer \\(n\\)?",
      "If one factor is even, the product is a multiple of 2.",
      "One of two consecutive integers is even.",
      "Both factors are odd.",
      "The sum of the factors is even."
    ]
  },
  "pf-direct.legacy-4": {
    "source": [
      "홀수 n=2k+1이면 n²−1이 8의 배수이다. 추가로 필요한 사실은?",
      "n²−1=4k(k+1)이다.",
      "k(k+1)이 짝수이다",
      "k는 항상 홀수이다",
      "k+1은 항상 짝수이다"
    ],
    "en": [
      "For odd \\(n=2k+1\\), \\(n^2-1\\) is divisible by 8. What additional fact is needed?",
      "\\(n^2-1=4k(k+1)\\).",
      "\\(k(k+1)\\) is even.",
      "\\(k\\) is always odd.",
      "\\(k+1\\) is always even."
    ]
  },
  "pf-direct.legacy-5": {
    "source": [
      "실수 x,y에 대해 x²+y²≥2xy임을 보이는 항등식은?",
      "실수의 제곱은 음수가 될 수 없다.",
      "x²+y²−2xy=(x−y)²",
      "x²+y²+2xy=(x+y)²이므로 xy≥0",
      "x²−y²=(x−y)(x+y)이므로 x≥y"
    ],
    "en": [
      "Which identity proves \\(x^2+y^2\\ge 2xy\\) for real \\(x,y\\)?",
      "The square of a real number cannot be negative.",
      "\\(x^2+y^2-2xy=(x-y)^2\\)",
      "\\(x^2+y^2+2xy=(x+y)^2\\), so \\(xy\\ge0\\).",
      "\\(x^2-y^2=(x-y)(x+y)\\), so \\(x\\ge y\\)."
    ]
  },
  "pf-contra.legacy-1": {
    "source": [
      "“n²이 짝수이면 n이 짝수이다”의 대우는?",
      "전제와 결론을 부정한 뒤 순서를 뒤집는다.",
      "n이 홀수이면 n²이 홀수이다",
      "n이 짝수이면 n²이 짝수이다",
      "n²이 홀수이면 n이 홀수이다"
    ],
    "en": [
      "What is the contrapositive of “If \\(n^2\\) is even, then \\(n\\) is even”?",
      "Negate the premise and conclusion, then reverse their order.",
      "If \\(n\\) is odd, then \\(n^2\\) is odd.",
      "If \\(n\\) is even, then \\(n^2\\) is even.",
      "If \\(n^2\\) is odd, then \\(n\\) is odd."
    ]
  },
  "pf-contra.legacy-2": {
    "source": [
      "“ab≠0이면 a≠0이고 b≠0”의 대우에서 가정할 것은?",
      "결론인 논리곱을 부정하면 논리합이 된다.",
      "a=0 또는 b=0",
      "a=b=0만",
      "ab=0"
    ],
    "en": [
      "What should be assumed in proving the contrapositive of “If \\(ab\\ne0\\), then \\(a\\ne0\\) and \\(b\\ne0\\)”?",
      "Negating the conjunction in the conclusion gives a disjunction.",
      "\\(a=0\\) or \\(b=0\\)",
      "Only \\(a=b=0\\)",
      "\\(ab=0\\)"
    ]
  },
  "pf-contra.legacy-3": {
    "source": [
      "“6이 n을 나누면 3이 n을 나눈다”의 대우는?",
      "원래 명제와 대우는 모든 n에서 같은 진릿값이다.",
      "3이 n을 나누지 않으면 6도 나누지 않는다",
      "6이 n을 나누지 않으면 3도 나누지 않는다",
      "3이 n을 나누면 6도 나눈다"
    ],
    "en": [
      "What is the contrapositive of “If 6 divides \\(n\\), then 3 divides \\(n\\)”?",
      "The original statement and its contrapositive have the same truth value for every \\(n\\).",
      "If 3 does not divide \\(n\\), then 6 does not divide \\(n\\).",
      "If 6 does not divide \\(n\\), then 3 does not divide \\(n\\).",
      "If 3 divides \\(n\\), then 6 divides \\(n\\)."
    ]
  },
  "pf-contra.legacy-4": {
    "source": [
      "함수 f가 단사임을 대우로 증명할 때 보일 것은?",
      "단사의 정의는 f(x)=f(y)에서 x=y를 얻는 것이다.",
      "x≠y이면 f(x)≠f(y)",
      "x=y이면 f(x)=f(y)",
      "f(x)≠f(y)이면 x≠y"
    ],
    "en": [
      "What must be shown to prove injectivity of \\(f\\) by contraposition?",
      "By definition, injectivity means \\(f(x)=f(y)\\) implies \\(x=y\\).",
      "If \\(x\\ne y\\), then \\(f(x)\\ne f(y)\\).",
      "If \\(x=y\\), then \\(f(x)=f(y)\\).",
      "If \\(f(x)\\ne f(y)\\), then \\(x\\ne y\\)."
    ]
  },
  "pf-contra.legacy-5": {
    "source": [
      "“4가 n²을 나누면 n은 짝수”의 대우에서 홀수 n에 대해 필요한 계산은?",
      "(2k+1)²=4k(k+1)+1이다.",
      "n²≡1 (mod 4)",
      "n²≡0 (mod 4)",
      "n²≡2 (mod 4)"
    ],
    "en": [
      "Which calculation for odd \\(n\\) is needed for the contrapositive of “If 4 divides \\(n^2\\), then \\(n\\) is even”?",
      "\\((2k+1)^2=4k(k+1)+1\\).",
      "\\(n^2\\equiv1\\pmod4\\)",
      "\\(n^2\\equiv0\\pmod4\\)",
      "\\(n^2\\equiv2\\pmod4\\)"
    ]
  },
  "pf-contradiction.legacy-1": {
    "source": [
      "√2=p/q를 기약분수라고 가정한 증명에서 마지막 모순은?",
      "두 수에 공통인수 2가 있으면 기약분수가 아니다.",
      "p와 q가 모두 짝수",
      "p²=2q²",
      "q≠0"
    ],
    "en": [
      "What is the final contradiction in the proof assuming \\(\\sqrt2=p/q\\) is in lowest terms?",
      "If the two integers have the common factor 2, the fraction is not in lowest terms.",
      "\\(p\\) and \\(q\\) are both even.",
      "\\(p^2=2q^2\\)",
      "\\(q\\ne0\\)"
    ]
  },
  "pf-contradiction.legacy-2": {
    "source": [
      "가장 작은 양의 실수 r이 있다고 가정하면 어느 수가 모순을 주는가?",
      "r/2는 양수이고 r보다 작다.",
      "r/2",
      "2r",
      "−r"
    ],
    "en": [
      "Suppose there is a least positive real number \\(r\\). Which number yields a contradiction?",
      "\\(r/2\\) is positive and smaller than \\(r\\).",
      "\\(r/2\\)",
      "\\(2r\\)",
      "\\(-r\\)"
    ]
  },
  "pf-contradiction.legacy-3": {
    "source": [
      "모든 소수를 p₁,…,pₖ로 열거했다는 가정에 대해 N=p₁⋯pₖ+1을 만든다. 반드시 참인 것은?",
      "목록의 소수로 N을 나누면 나머지가 1이다.",
      "N의 소인수는 목록에 없다",
      "N 자체가 항상 소수이다",
      "N은 목록의 마지막 소수의 배수이다"
    ],
    "en": [
      "Suppose all primes are listed as \\(p_1,\\dots,p_k\\), and let \\(N=p_1\\cdots p_k+1\\). What must be true?",
      "Dividing \\(N\\) by any prime on the list leaves remainder 1.",
      "No prime factor of \\(N\\) is on the list.",
      "\\(N\\) itself is always prime.",
      "\\(N\\) is divisible by the last prime on the list."
    ]
  },
  "pf-contradiction.legacy-4": {
    "source": [
      "P⇒Q를 귀류법으로 증명할 때 시작할 가정은?",
      "반례가 존재한다고 가정해 모순을 얻는다.",
      "P와 ¬Q",
      "¬P와 Q",
      "¬P와 ¬Q"
    ],
    "en": [
      "What is the initial assumption in a proof of \\(P\\Rightarrow Q\\) by contradiction?",
      "Assume a counterexample exists and derive a contradiction.",
      "\\(P\\) and \\(\\neg Q\\)",
      "\\(\\neg P\\) and \\(Q\\)",
      "\\(\\neg P\\) and \\(\\neg Q\\)"
    ]
  },
  "pf-contradiction.legacy-5": {
    "source": [
      "집합 A에 최댓값이 없음을 귀류법으로 보이려면?",
      "비교 대상은 같은 집합의 원소여야 한다.",
      "최댓값 m을 가정하고 A 안에서 m보다 큰 수를 만든다",
      "A 밖에서 m보다 큰 수를 찾는다",
      "A 안에서 m과 같은 수를 찾는다"
    ],
    "en": [
      "How can one prove by contradiction that a set \\(A\\) has no greatest element?",
      "The element used for comparison must belong to the same set.",
      "Assume a greatest element \\(m\\) exists and construct a larger element of \\(A\\).",
      "Find a number larger than \\(m\\) outside \\(A\\).",
      "Find a number equal to \\(m\\) inside \\(A\\)."
    ]
  },
  "pf-induction.legacy-1": {
    "source": [
      "1+⋯+n=n(n+1)/2의 귀납 단계에서 양변에 더하는 항은?",
      "다음 합에는 항 n+1이 추가된다.",
      "n+1",
      "n",
      "2n+1"
    ],
    "en": [
      "In the induction step for \\(1+\\cdots+n=n(n+1)/2\\), what term is added to both sides?",
      "The next sum includes the additional term \\(n+1\\).",
      "\\(n+1\\)",
      "\\(n\\)",
      "\\(2n+1\\)"
    ]
  },
  "pf-induction.legacy-2": {
    "source": [
      "n≥4에서 2ⁿ≥n²를 귀납할 때 첫 확인 대상은?",
      "명제가 시작하는 범위의 첫 값을 확인한다.",
      "n=4",
      "n=0만",
      "n=3"
    ],
    "en": [
      "When proving \\(2^n\\ge n^2\\) for \\(n\\ge4\\) by induction, which case should be checked first?",
      "Verify the first value in the range of the statement.",
      "\\(n=4\\)",
      "Only \\(n=0\\)",
      "\\(n=3\\)"
    ]
  },
  "pf-induction.legacy-3": {
    "source": [
      "P(1)과 모든 n≥1에 대해 P(n)⇒P(n+2)를 알면 어떤 항이 보장되는가?",
      "1에서 2씩 증가하는 사슬이 닿는 항만 보장된다.",
      "양의 홀수 항",
      "모든 양의 정수 항",
      "양의 짝수 항만"
    ],
    "en": [
      "If \\(P(1)\\) holds and \\(P(n)\\Rightarrow P(n+2)\\) for all \\(n\\ge1\\), which cases are guaranteed?",
      "Only cases reachable from 1 by steps of 2 are guaranteed.",
      "All positive odd integers",
      "All positive integers",
      "Only positive even integers"
    ]
  },
  "pf-induction.legacy-4": {
    "source": [
      "귀납 단계에서 가정해도 되는 것은?",
      "P(n)을 가정한 조건문 P(n)⇒P(n+1)을 증명한다.",
      "현재 n에서의 명제 P(n)",
      "증명할 P(n+1) 자체",
      "모든 n에서의 결론 전체"
    ],
    "en": [
      "What may be assumed in the induction step?",
      "Assume \\(P(n)\\) and prove the implication \\(P(n)\\Rightarrow P(n+1)\\).",
      "The statement \\(P(n)\\) for the current \\(n\\)",
      "The very statement \\(P(n+1)\\) to be proved",
      "The entire conclusion for all \\(n\\)"
    ]
  },
  "pf-induction.legacy-5": {
    "source": [
      "첫 n개 홀수의 합이 n²이라고 가정한다. 다음 합은?",
      "다음 홀수 2(n+1)−1을 더하면 (n+1)²이다.",
      "n²+2n+1",
      "n²+2n−1",
      "n²+n+1"
    ],
    "en": [
      "Suppose the sum of the first \\(n\\) odd integers is \\(n^2\\). What is the next sum?",
      "Adding the next odd integer \\(2(n+1)-1\\) gives \\((n+1)^2\\).",
      "\\(n^2+2n+1\\)",
      "\\(n^2+2n-1\\)",
      "\\(n^2+n+1\\)"
    ]
  },
  "pf-strong.legacy-1": {
    "source": [
      "모든 n≥2가 소수들의 곱임을 강한 귀납법으로 보인다. 합성수 n=ab에서 필요한 범위는?",
      "두 인수에 앞선 귀납가정을 적용한다.",
      "2≤a,b<n",
      "a,b≥n",
      "a=1이면 충분하다"
    ],
    "en": [
      "To prove by strong induction that every \\(n\\ge2\\) is a product of primes, what bounds on the factors of a composite \\(n=ab\\) are needed?",
      "Apply the preceding induction hypotheses to both factors.",
      "\\(2\\le a,b<n\\)",
      "\\(a,b\\ge n\\)",
      "It suffices that \\(a=1\\)."
    ]
  },
  "pf-strong.legacy-2": {
    "source": [
      "aₙ₊₂=aₙ₊₁+aₙ의 값을 재귀적으로 결정하려면 처음 몇 항이 필요한가?",
      "각 새 항이 바로 앞 두 항에서 결정된다.",
      "연속한 두 초깃값",
      "한 개면 항상 충분",
      "세 개가 반드시 필요"
    ],
    "en": [
      "How many initial terms are needed to determine the sequence recursively from \\(a_{n+2}=a_{n+1}+a_n\\)?",
      "Each new term is determined by the preceding two terms.",
      "Two consecutive initial values",
      "One is always sufficient.",
      "Three are necessary."
    ]
  },
  "pf-strong.legacy-3": {
    "source": [
      "최소 반례법이 양의 정수에서 작동하는 근거는?",
      "반례가 있다면 가장 작은 반례를 잡을 수 있다.",
      "비어 있지 않은 양의 정수 집합에는 최솟값이 있다",
      "양의 정수가 유한하다",
      "모든 부분집합에 최댓값이 있다"
    ],
    "en": [
      "Why does the least-counterexample method work for positive integers?",
      "If any counterexample exists, a least one can be chosen.",
      "Every nonempty set of positive integers has a least element.",
      "The positive integers are finite.",
      "Every subset has a greatest element."
    ]
  },
  "pf-strong.legacy-4": {
    "source": [
      "모든 충분히 큰 n이 3a+5b (a,b≥0 정수)임을 보인다. n에서 n+3으로만 진행할 때 연속 기초 사례는 최소 몇 개인가?",
      "3으로 나눈 세 나머지류를 모두 시작해야 한다.",
      "3",
      "2",
      "1"
    ],
    "en": [
      "To prove that every sufficiently large \\(n\\) has the form \\(3a+5b\\) for nonnegative integers \\(a,b\\), how many consecutive base cases are needed at minimum if the step is from \\(n\\) to \\(n+3\\)?",
      "All three residue classes modulo 3 need a starting case.",
      "3",
      "2",
      "1"
    ]
  },
  "pf-strong.legacy-5": {
    "source": [
      "강한 귀납법으로 P(k+1)을 증명할 때 사용할 수 있는 것은?",
      "이전의 모든 경우가 참이라고 가정하는 것이 강한 귀납가정이다.",
      "시작점부터 k까지의 모든 P(j)",
      "P(k+1)을 포함한 모든 이전 항",
      "P(k)만 사용할 의무"
    ],
    "en": [
      "What may be used when proving \\(P(k+1)\\) by strong induction?",
      "The strong induction hypothesis assumes that all preceding cases are true.",
      "All \\(P(j)\\) from the starting index through \\(k\\)",
      "All earlier cases including \\(P(k+1)\\)",
      "Only \\(P(k)\\) may be used."
    ]
  },
  "pf-functions.legacy-1": {
    "source": [
      "f:ℤ→ℤ, f(n)=2n의 성질은?",
      "서로 다른 입력의 두 배는 다르지만 홀수는 상에 없다.",
      "단사이지만 전사가 아니다",
      "전사이지만 단사가 아니다",
      "전단사이다"
    ],
    "en": [
      "What property does \\(f:\\mathbb Z\\to\\mathbb Z,\\ f(n)=2n\\) have?",
      "Distinct inputs have distinct doubles, but odd integers are not in the image.",
      "Injective but not surjective",
      "Surjective but not injective",
      "Bijective"
    ]
  },
  "pf-functions.legacy-2": {
    "source": [
      "f:A→B가 전사라는 말은?",
      "공역의 모든 원소가 상에 속해야 한다.",
      "모든 b∈B에 대해 f(a)=b인 a∈A가 있다",
      "모든 b에 원상이 정확히 하나다",
      "f(a)=f(a′)이면 a=a′이다"
    ],
    "en": [
      "What does it mean for \\(f:A\\to B\\) to be surjective?",
      "Every element of the codomain must lie in the image.",
      "For every \\(b\\in B\\), there exists \\(a\\in A\\) with \\(f(a)=b\\).",
      "Every \\(b\\) has exactly one preimage.",
      "If \\(f(a)=f(a')\\), then \\(a=a'\\)."
    ]
  },
  "pf-functions.legacy-3": {
    "source": [
      "g∘f가 단사이면 반드시 단사인 함수는?",
      "f가 두 입력을 합치면 합성도 그 입력을 구별할 수 없다.",
      "f",
      "g",
      "두 함수 모두"
    ],
    "en": [
      "If \\(g\\circ f\\) is injective, which function must be injective?",
      "If \\(f\\) identifies two inputs, the composition cannot distinguish them either.",
      "\\(f\\)",
      "\\(g\\)",
      "Both functions"
    ]
  },
  "pf-functions.legacy-4": {
    "source": [
      "f:ℝ→[0,∞), f(x)=x²에 대해 f⁻¹({4})는?",
      "원상은 제곱이 4인 모든 실수의 집합이다.",
      "{−2,2}",
      "{2}",
      "{16}"
    ],
    "en": [
      "For \\(f:\\mathbb R\\to[0,\\infty),\\ f(x)=x^2\\), what is \\(f^{-1}(\\{4\\})\\)?",
      "The preimage consists of all real numbers whose square is 4.",
      "\\(\\{-2,2\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{16\\}\\)"
    ]
  },
  "pf-functions.legacy-5": {
    "source": [
      "함수 f:A→B에 양쪽 역함수가 존재할 필요충분조건은?",
      "B의 각 원소가 정확히 하나의 원상 원소를 가져야 한다.",
      "f가 전단사이다",
      "f가 단사이기만 하면 된다",
      "f가 전사이기만 하면 된다"
    ],
    "en": [
      "What is the necessary and sufficient condition for \\(f:A\\to B\\) to have a two-sided inverse?",
      "Every element of \\(B\\) must have exactly one preimage.",
      "The function is bijective.",
      "Injectivity alone suffices.",
      "Surjectivity alone suffices."
    ]
  },
  "pf-relations.legacy-1": {
    "source": [
      "정수에서 a∼b를 3이 a−b를 나눌 때로 정의한다. 동치류 수는?",
      "나머지 0, 1, 2가 각각 한 동치류를 이룬다.",
      "3",
      "무한",
      "1"
    ],
    "en": [
      "Define \\(a\\sim b\\) on the integers when 3 divides \\(a-b\\). How many equivalence classes are there?",
      "The residues 0, 1 and 2 each form an equivalence class.",
      "3",
      "Infinitely many",
      "1"
    ]
  },
  "pf-relations.legacy-2": {
    "source": [
      "실수에서 ≤가 동치관계가 되지 못하는 이유는?",
      "1≤2이지만 2≤1은 거짓이다.",
      "대칭성이 없다",
      "반사성이 없다",
      "추이성이 없다"
    ],
    "en": [
      "Why is \\(\\le\\) not an equivalence relation on the real numbers?",
      "\\(1\\le2\\), but \\(2\\le1\\) is false.",
      "It is not symmetric.",
      "It is not reflexive.",
      "It is not transitive."
    ]
  },
  "pf-relations.legacy-3": {
    "source": [
      "동치관계에서 두 동치류가 한 원소를 공유하면?",
      "대칭성과 추이성으로 한쪽 원소가 모두 다른 쪽에 속함을 보인다.",
      "두 동치류가 같다",
      "정확히 한 원소만 공유한다",
      "항상 둘 다 유한하다"
    ],
    "en": [
      "If two equivalence classes share an element, what follows?",
      "Symmetry and transitivity show that every element of either class belongs to the other.",
      "The classes are equal.",
      "They share exactly one element.",
      "Both are always finite."
    ]
  },
  "pf-relations.legacy-4": {
    "source": [
      "전체 집합의 분할이 주어졌다. 대응하는 동치관계는?",
      "각 원소가 정확히 한 조각에 있어 반사·대칭·추이가 성립한다.",
      "같은 조각에 속한다",
      "서로 다른 조각에 속한다",
      "두 원소가 반드시 같다"
    ],
    "en": [
      "Given a partition of a set, what is the corresponding equivalence relation?",
      "Each element belongs to exactly one part, so reflexivity, symmetry and transitivity hold.",
      "Belonging to the same part",
      "Belonging to different parts",
      "The two elements must be equal."
    ]
  },
  "pf-relations.legacy-5": {
    "source": [
      "x∼y를 정수에서 x²=y²로 정의한다. 3의 동치류는?",
      "제곱이 9인 정수는 두 개다.",
      "{−3,3}",
      "{9}",
      "{3}뿐이다"
    ],
    "en": [
      "Define \\(x\\sim y\\) on the integers by \\(x^2=y^2\\). What is the equivalence class of 3?",
      "There are two integers whose square is 9.",
      "\\(\\{-3,3\\}\\)",
      "\\(\\{9\\}\\)",
      "Only \\(\\{3\\}\\)"
    ]
  },
  "pf-infinite.legacy-1": {
    "source": [
      "자연수를 {0,1,…}로 잡을 때 자연수와 짝수 자연수 사이의 전단사는?",
      "모든 짝수에 정확히 하나의 절반이 있다.",
      "n↦2n",
      "n↦2n+1",
      "n↦n²"
    ],
    "en": [
      "Taking the natural numbers to be \\(\\{0,1,\\dots\\}\\), what is a bijection from them to the even natural numbers?",
      "Every even natural number has a unique half.",
      "\\(n\\mapsto 2n\\)",
      "\\(n\\mapsto2n+1\\)",
      "\\(n\\mapsto n^2\\)"
    ]
  },
  "pf-infinite.legacy-2": {
    "source": [
      "A에서 멱집합 P(A)로 가는 f가 전사일 수 없음을 보일 대각 집합은?",
      "이 집합이 f(b)라면 b의 소속 여부가 자기 부정과 동치이다.",
      "{a∈A : a∉f(a)}",
      "{a∈A : a∈A}",
      "공집합만으로 충분하다"
    ],
    "en": [
      "Which diagonal set shows that a function \\(f:A\\to\\mathcal P(A)\\) cannot be surjective?",
      "If this set is \\(f(b)\\), then membership of \\(b\\) is equivalent to its own negation.",
      "\\(\\{a\\in A:a\\notin f(a)\\}\\)",
      "\\(\\{a\\in A:a\\in A\\}\\)",
      "The empty set alone suffices."
    ]
  },
  "pf-infinite.legacy-3": {
    "source": [
      "양의 유리수가 가산임을 보이는 방법은?",
      "각 합에 해당하는 양의 정수쌍이 유한개다.",
      "분자·분모의 합이 작은 순으로 쌍을 열거하고 중복을 건너뛴다",
      "크기가 작은 유리수부터 차례로 센다",
      "모두 유한소수로 쓴다"
    ],
    "en": [
      "How can one show that the positive rationals are countable?",
      "There are finitely many pairs of positive integers with each given sum.",
      "Enumerate numerator-denominator pairs in increasing order of their sum, skipping duplicates.",
      "List the rationals in increasing numerical order.",
      "Write them all as terminating decimals."
    ]
  },
  "pf-infinite.legacy-4": {
    "source": [
      "가산무한집합의 부분집합에 대해 항상 참인 것은?",
      "원래 열거에서 해당 원소만 골라낼 수 있다.",
      "유한이거나 가산무한이다",
      "항상 가산무한이다",
      "항상 유한이다"
    ],
    "en": [
      "What is always true of a subset of a countably infinite set?",
      "Select just the relevant elements from the original enumeration.",
      "It is finite or countably infinite.",
      "It is always countably infinite.",
      "It is always finite."
    ]
  },
  "pf-infinite.legacy-5": {
    "source": [
      "무한 이진수열 목록에 대한 칸토어의 대각 논법에서 새 수열은?",
      "각 n에 대해 새 수열과 n번째 수열을 구별하는 자리가 있다.",
      "n번째 자리에서 목록의 n번째 수열과 다르게 정한다",
      "모든 수열의 첫 자리를 복사한다",
      "목록의 마지막 수열을 뒤집는다"
    ],
    "en": [
      "In Cantor's diagonal argument for a list of infinite binary sequences, how is the new sequence defined?",
      "For every \\(n\\), there is a position distinguishing the new sequence from the \\(n\\)th listed sequence.",
      "At position \\(n\\), choose a digit different from that of the \\(n\\)th listed sequence.",
      "Copy the first digit of every sequence.",
      "Reverse the last sequence on the list."
    ]
  },
  "pf-count.legacy-1": {
    "source": [
      "다섯 명 중 서로 다른 회장과 서기를 고르는 방법 수는?",
      "두 역할은 구별되므로 5×4이다.",
      "20",
      "10",
      "25"
    ],
    "en": [
      "How many ways are there to choose distinct president and secretary from five people?",
      "The two roles are distinct, giving \\(5\\times4\\).",
      "20",
      "10",
      "25"
    ]
  },
  "pf-count.legacy-2": {
    "source": [
      "원소가 네 개인 집합의 부분집합 수는?",
      "각 원소마다 넣기와 빼기 두 선택이 있다.",
      "16",
      "8",
      "24"
    ],
    "en": [
      "How many subsets does a four-element set have?",
      "For each element there are two choices: include or exclude it.",
      "16",
      "8",
      "24"
    ]
  },
  "pf-count.legacy-3": {
    "source": [
      "A에 7명, B에 6명, 양쪽에 2명이 있다. 합집합 크기는?",
      "7+6에서 중복 계산한 2를 한 번 뺀다.",
      "11",
      "13",
      "9"
    ],
    "en": [
      "There are 7 people in \\(A\\), 6 in \\(B\\), and 2 in both. What is the cardinality of the union?",
      "Subtract the 2 people counted twice from \\(7+6\\).",
      "11",
      "13",
      "9"
    ]
  },
  "pf-count.legacy-4": {
    "source": [
      "13명을 출생 월별로 분류했다. 반드시 참인 것은?",
      "12개 상자에 13명을 넣는 비둘기집 원리다.",
      "같은 달에 태어난 두 사람이 있다",
      "매달 적어도 한 명이 있다",
      "정확히 한 달에만 두 명이 있다"
    ],
    "en": [
      "Thirteen people are classified by birth month. What must be true?",
      "Apply the pigeonhole principle to 13 people and 12 boxes.",
      "Two people were born in the same month.",
      "Every month has at least one person.",
      "Exactly one month has two people."
    ]
  },
  "pf-count.legacy-5": {
    "source": [
      "n원소 집합에서 k원소 부분집합과 (n−k)원소 부분집합 사이 전단사는?",
      "여집합 연산을 두 번 하면 원래 집합으로 돌아온다.",
      "여집합을 취한다",
      "항상 공집합을 더한다",
      "원소를 하나씩 무조건 뺀다"
    ],
    "en": [
      "What is a bijection between the \\(k\\)-element and \\((n-k)\\)-element subsets of an \\(n\\)-element set?",
      "Taking the complement twice returns the original set.",
      "Take complements.",
      "Always adjoin the empty set.",
      "Remove one element at a time unconditionally."
    ]
  },
  "pf-divisors.legacy-1": {
    "source": [
      "18과 30의 최대공약수는?",
      "18=2·3², 30=2·3·5의 공통 소인수는 2와 3이다.",
      "6",
      "3",
      "12"
    ],
    "en": [
      "What is the greatest common divisor of 18 and 30?",
      "The common prime factors of \\(18=2\\cdot3^2\\) and \\(30=2\\cdot3\\cdot5\\) are 2 and 3.",
      "6",
      "3",
      "12"
    ]
  },
  "pf-divisors.legacy-2": {
    "source": [
      "a가 b와 c를 모두 나눈다. 반드시 나누는 것은?",
      "b와 c의 모든 정수 선형결합은 a의 배수이다.",
      "3b−2c",
      "b/a+1",
      "a+1"
    ],
    "en": [
      "Suppose \\(a\\) divides both \\(b\\) and \\(c\\). Which expression must it divide?",
      "Every integer linear combination of \\(b,c\\) is a multiple of \\(a\\).",
      "\\(3b-2c\\)",
      "\\(b/a+1\\)",
      "\\(a+1\\)"
    ]
  },
  "pf-divisors.legacy-3": {
    "source": [
      "정수 a,b,c에 대해 a가 bc를 나누면 a가 b 또는 c를 나눈다는 주장에 대한 반례는?",
      "6은 곱 6을 나누지만 2와 3 각각을 나누지 않는다.",
      "(6,2,3)",
      "(5,2,5)",
      "(3,6,1)"
    ],
    "en": [
      "Which triple \\((a,b,c)\\) is a counterexample to the claim that if \\(a\\) divides \\(bc\\), then \\(a\\) divides \\(b\\) or \\(c\\)?",
      "Six divides the product 6 but divides neither 2 nor 3.",
      "\\((6,2,3)\\)",
      "\\((5,2,5)\\)",
      "\\((3,6,1)\\)"
    ]
  },
  "pf-divisors.legacy-4": {
    "source": [
      "양의 정수 d가 n을 나눈다는 정의는?",
      "몫이 정수라는 조건이 필요하다.",
      "어떤 정수 k에 대해 n=dk",
      "모든 정수 k에 대해 n=dk",
      "어떤 실수 k에 대해 n=dk"
    ],
    "en": [
      "What does it mean for a positive integer \\(d\\) to divide \\(n\\)?",
      "The quotient must be an integer.",
      "There exists an integer \\(k\\) such that \\(n=dk\\).",
      "For every integer \\(k\\), \\(n=dk\\).",
      "There exists a real \\(k\\) such that \\(n=dk\\)."
    ]
  },
  "pf-divisors.legacy-5": {
    "source": [
      "정수 m에 대해 3m+1과 m이 항상 서로소인 이유는?",
      "공약수는 모든 정수 선형결합을 나눈다.",
      "공약수가 (3m+1)−3m=1을 나눈다",
      "둘 중 하나는 항상 소수이다",
      "두 수가 항상 홀수이다"
    ],
    "en": [
      "Why are \\(3m+1\\) and \\(m\\) relatively prime for every integer \\(m\\)?",
      "A common divisor divides every integer linear combination.",
      "Every common divisor divides \\((3m+1)-3m=1\\).",
      "One of them is always prime.",
      "Both are always odd."
    ]
  },
  "pf-euclid.legacy-1": {
    "source": [
      "252=2·105+42일 때 gcd(252,105)와 같은 것은?",
      "공약수는 나머지로 한 항을 바꾸어도 같다.",
      "gcd(105,42)",
      "gcd(2,42)",
      "gcd(252,2)"
    ],
    "en": [
      "Given \\(252=2\\cdot105+42\\), which expression equals \\(\\gcd(252,105)\\)?",
      "The common divisors are unchanged when a term is replaced by the remainder in the Euclidean algorithm.",
      "\\(\\gcd(105,42)\\)",
      "\\(\\gcd(2,42)\\)",
      "\\(\\gcd(252,2)\\)"
    ]
  },
  "pf-euclid.legacy-2": {
    "source": [
      "유클리드 알고리즘에서 48,18의 나머지는 12,6,0이다. 최대공약수는?",
      "마지막으로 0이 아닌 나머지가 최대공약수다.",
      "6",
      "0",
      "12"
    ],
    "en": [
      "The remainders in the Euclidean algorithm for 48 and 18 are 12, 6, and 0. What is their gcd?",
      "The last nonzero remainder is the greatest common divisor.",
      "6",
      "0",
      "12"
    ]
  },
  "pf-euclid.legacy-3": {
    "source": [
      "유클리드 알고리즘이 끝나는 이유는?",
      "무한히 감소하는 음이 아닌 정수열은 없다.",
      "음이 아닌 나머지가 매번 엄격히 감소한다",
      "몫이 매번 엄격히 감소한다",
      "입력 두 수가 서로소다"
    ],
    "en": [
      "Why does the Euclidean algorithm terminate?",
      "There is no infinite strictly decreasing sequence of nonnegative integers.",
      "The nonnegative remainders strictly decrease at each step.",
      "The quotients strictly decrease at each step.",
      "The two inputs are relatively prime."
    ]
  },
  "pf-euclid.legacy-4": {
    "source": [
      "35와 12의 정수 선형결합으로 1을 나타낸 식은?",
      "36−35=1이다.",
      "3·12−35",
      "35−2·12",
      "2·35−5·12"
    ],
    "en": [
      "Which expression represents 1 as an integer linear combination of 35 and 12?",
      "\\(36-35=1\\).",
      "\\(3\\cdot12-35\\)",
      "\\(35-2\\cdot12\\)",
      "\\(2\\cdot35-5\\cdot12\\)"
    ]
  },
  "pf-euclid.legacy-5": {
    "source": [
      "ax+by=c가 정수해를 가질 필요충분조건은 (a,b>0)?",
      "베주 항등식의 양변에 c/gcd(a,b)를 곱할 수 있다.",
      "gcd(a,b)가 c를 나눈다",
      "c가 a와 b를 모두 나눈다",
      "a와 b가 반드시 서로소다"
    ],
    "en": [
      "What is the necessary and sufficient condition for \\(ax+by=c\\) to have an integer solution, with \\(a,b>0\\)?",
      "One can multiply both sides of Bézout's identity by \\(c/\\gcd(a,b)\\).",
      "\\(\\gcd(a,b)\\) divides \\(c\\).",
      "\\(c\\) divides both \\(a\\) and \\(b\\).",
      "\\(a,b\\) must be relatively prime."
    ]
  },
  "pf-mod.legacy-1": {
    "source": [
      "음이 아닌 최소 나머지로 −3 mod 7은?",
      "−3+7=4이다.",
      "4",
      "3",
      "−3"
    ],
    "en": [
      "What is the least nonnegative residue of \\(-3\\) modulo 7?",
      "\\(-3+7=4\\).",
      "4",
      "3",
      "−3"
    ]
  },
  "pf-mod.legacy-2": {
    "source": [
      "5x≡1 (mod 7)의 해는?",
      "5·3=15≡1이다.",
      "x≡3",
      "x≡2",
      "x≡5"
    ],
    "en": [
      "What is the solution to \\(5x\\equiv1\\pmod7\\)?",
      "\\(5\\cdot3=15\\equiv1\\pmod7\\).",
      "\\(x\\equiv3\\)",
      "\\(x\\equiv2\\)",
      "\\(x\\equiv5\\)"
    ]
  },
  "pf-mod.legacy-3": {
    "source": [
      "a≡b (mod m)의 정의는?",
      "두 정수의 차가 m의 배수이다.",
      "m이 a−b를 나눈다",
      "a와 b의 몫이 같다",
      "a가 b를 나눈다"
    ],
    "en": [
      "What is the definition of \\(a\\equiv b\\pmod m\\)?",
      "The difference of the integers is a multiple of \\(m\\).",
      "\\(m\\) divides \\(a-b\\).",
      "\\(a,b\\) have the same quotient.",
      "\\(a\\) divides \\(b\\)."
    ]
  },
  "pf-mod.legacy-4": {
    "source": [
      "2x≡2 (mod 6)에서 2로 나눈 뒤 얻는 동치 조건은?",
      "6이 2(x−1)을 나누는 것은 3이 x−1을 나누는 것과 같다.",
      "x≡1 (mod 3)",
      "x≡1 (mod 6)",
      "x≡0 (mod 3)"
    ],
    "en": [
      "What equivalent condition is obtained by dividing \\(2x\\equiv2\\pmod6\\) by 2?",
      "Six divides \\(2(x-1)\\) exactly when 3 divides \\(x-1\\).",
      "\\(x\\equiv1\\pmod3\\)",
      "\\(x\\equiv1\\pmod6\\)",
      "\\(x\\equiv0\\pmod3\\)"
    ]
  },
  "pf-mod.legacy-5": {
    "source": [
      "3¹⁰⁰을 4로 나눈 나머지는?",
      "3≡−1이고 지수가 짝수이다.",
      "1",
      "3",
      "0"
    ],
    "en": [
      "What is the remainder when \\(3^{100}\\) is divided by 4?",
      "\\(3\\equiv-1\\pmod4\\), and the exponent is even.",
      "1",
      "3",
      "0"
    ]
  },
  "pf-counter.legacy-1": {
    "source": [
      "모든 소수가 홀수라는 주장을 반박하는 수는?",
      "2는 소수이고 짝수이다.",
      "2",
      "1",
      "9"
    ],
    "en": [
      "Which number disproves the claim that all primes are odd?",
      "Two is prime and even.",
      "2",
      "1",
      "9"
    ]
  },
  "pf-counter.legacy-2": {
    "source": [
      "모든 연속함수가 미분 가능하다는 주장의 반례는?",
      "절댓값은 원점에서 연속이지만 좌우 기울기가 다르다.",
      "f(x)=abs(x)를 x=0에서 본다",
      "f(x)=x²를 x=0에서 본다",
      "f(x)=sin x를 x=0에서 본다"
    ],
    "en": [
      "Which is a counterexample to the claim that every continuous function is differentiable?",
      "The absolute value function is continuous at the origin, but its one-sided slopes differ.",
      "Consider \\(f(x)=\\lvert x\\rvert\\) at \\(x=0\\).",
      "Consider \\(f(x)=x^2\\) at \\(x=0\\).",
      "Consider \\(f(x)=\\sin x\\) at \\(x=0\\)."
    ]
  },
  "pf-counter.legacy-3": {
    "source": [
      "실수 x가 x²>x를 항상 만족한다는 주장을 반박하는 값은?",
      "1/4는 1/2보다 작다.",
      "1/2",
      "2",
      "−1"
    ],
    "en": [
      "Which value disproves the claim that every real \\(x\\) satisfies \\(x^2>x\\)?",
      "\\(1/4<1/2\\).",
      "\\(1/2\\)",
      "2",
      "−1"
    ]
  },
  "pf-counter.legacy-4": {
    "source": [
      "“어떤 정수 n에 대해 n²=2”를 반박하려면?",
      "존재 명제의 부정은 전칭 명제다.",
      "모든 정수 n에 대해 n²≠2임을 보인다",
      "n=0만 점검한다",
      "n=2만 점검한다"
    ],
    "en": [
      "How can one disprove “There exists an integer \\(n\\) such that \\(n^2=2\\)”?",
      "The negation of an existential statement is a universal statement.",
      "Show \\(n^2\\ne2\\) for every integer \\(n\\).",
      "Check only \\(n=0\\).",
      "Check only \\(n=2\\)."
    ]
  },
  "pf-counter.legacy-5": {
    "source": [
      "임의의 집합 A,B에 대해 A∩B=A라는 주장에 대한 반례는?",
      "교집합이 공집합이어서 비어 있지 않은 A와 다르다.",
      "A={1}, B={2}",
      "A=∅, B={2}",
      "A=B={1}"
    ],
    "en": [
      "Which is a counterexample to the claim that \\(A\\cap B=A\\) for arbitrary sets \\(A,B\\)?",
      "The intersection is empty, unlike the nonempty set \\(A\\).",
      "\\(A=\\{1\\}, B=\\{2\\}\\)",
      "\\(A=\\varnothing,B=\\{2\\}\\)",
      "\\(A=B=\\{1\\}\\)"
    ]
  }
});
