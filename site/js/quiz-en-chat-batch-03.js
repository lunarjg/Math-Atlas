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
  },
  "pf-setproof.legacy-1": {
    "source": [
      "A=B를 원소 추적으로 보이는 표준 방법은?",
      "두 포함 관계가 집합의 같은 원소들을 보장한다.",
      "A⊆B와 B⊆A를 모두 보인다",
      "원소 하나만 공유함을 보인다",
      "두 집합이 모두 무한임을 보인다"
    ],
    "en": [
      "What is the standard element-chasing method for proving \\(A=B\\)?",
      "The two inclusions guarantee that the sets have the same elements.",
      "Prove both \\(A\\subseteq B\\) and \\(B\\subseteq A\\).",
      "Show they share just one element.",
      "Show both sets are infinite."
    ]
  },
  "pf-setproof.legacy-2": {
    "source": [
      "x∈A∖(B∪C)에서 얻는 사실은?",
      "합집합에 속하지 않으려면 두 집합에 모두 속하지 않아야 한다.",
      "x∈A이고 x∉B이며 x∉C이다",
      "x∈A이고 x∈B이다",
      "x∉A이거나 x∈C이다"
    ],
    "en": [
      "What follows from \\(x\\in A\\setminus(B\\cup C)\\)?",
      "Not belonging to the union means belonging to neither set.",
      "\\(x\\in A,\\ x\\notin B,\\ x\\notin C\\)",
      "\\(x\\in A\\) and \\(x\\in B\\)",
      "\\(x\\notin A\\) or \\(x\\in C\\)"
    ]
  },
  "pf-setproof.legacy-3": {
    "source": [
      "A⊆B를 보일 때 임의로 고른 원소의 출발점은?",
      "A에 들어 있는 어떤 x도 B의 원소라는 것을 보인다.",
      "x∈A",
      "x∈B",
      "x∉B이고 x∉A"
    ],
    "en": [
      "Where should an arbitrary element \\(x\\) be chosen when proving \\(A\\subseteq B\\)?",
      "Show that any element of \\(A\\) belongs to \\(B\\).",
      "\\(x\\in A\\)",
      "\\(x\\in B\\)",
      "\\(x\\notin B\\) and \\(x\\notin A\\)"
    ]
  },
  "pf-setproof.legacy-4": {
    "source": [
      "f(A∩B)⊆f(A)∩f(B)를 보일 때 y∈f(A∩B)의 증인은?",
      "같은 x가 두 상에 대한 증인으로 쓰인다.",
      "A와 B에 동시에 속하고 f(x)=y인 x",
      "공역 밖의 y",
      "A∖B의 임의의 x"
    ],
    "en": [
      "To prove \\(f(A\\cap B)\\subseteq f(A)\\cap f(B)\\), what witnesses \\(y\\in f(A\\cap B)\\)?",
      "The same \\(x\\) serves as a witness for both images.",
      "An \\(x\\) belonging to both \\(A\\) and \\(B\\) with \\(f(x)=y\\)",
      "A \\(y\\) outside the codomain",
      "An arbitrary \\(x\\in A\\setminus B\\)"
    ]
  },
  "pf-setproof.legacy-5": {
    "source": [
      "두 집합의 대칭차가 비어 있다. 결론은?",
      "한쪽에만 속하는 원소가 없다.",
      "두 집합은 같다",
      "둘 다 공집합이다",
      "두 집합은 서로소다"
    ],
    "en": [
      "The symmetric difference of two sets is empty. What follows?",
      "No element belongs to just one of the sets.",
      "The sets are equal.",
      "Both are empty.",
      "The sets are disjoint."
    ]
  },
  "pf-cases.legacy-1": {
    "source": [
      "정수 n의 홀짝으로 증명을 나눌 때 필요한 경우는?",
      "모든 정수는 두 나머지류 중 하나에 속한다.",
      "n=2k 또는 n=2k+1",
      "n=2k 또는 n=4k",
      "n>0 또는 n<0"
    ],
    "en": [
      "Which cases are needed for a proof by parity of an integer \\(n\\)?",
      "Every integer belongs to one of the two residue classes.",
      "\\(n=2k\\) or \\(n=2k+1\\)",
      "\\(n=2k\\) or \\(n=4k\\)",
      "\\(n>0\\) or \\(n<0\\)"
    ]
  },
  "pf-cases.legacy-2": {
    "source": [
      "abs(x)=x 또는 abs(x)=−x를 사용해 모든 실수를 다루는 분할은?",
      "0을 포함해야 모든 실수가 덮인다.",
      "x≥0와 x<0",
      "x>0와 x<0",
      "x≥1과 x<0"
    ],
    "en": [
      "Which partition covers all real numbers when using \\(\\lvert x\\rvert=x\\) or \\(\\lvert x\\rvert=-x\\)?",
      "Zero must be included to cover all real numbers.",
      "\\(x\\ge0\\) and \\(x<0\\)",
      "\\(x>0\\) and \\(x<0\\)",
      "\\(x\\ge1\\) and \\(x<0\\)"
    ]
  },
  "pf-cases.legacy-3": {
    "source": [
      "P∨Q로부터 R을 보이는 경우 나누기의 충분한 조건은?",
      "어느 쪽이 참이든 R이 따라야 한다.",
      "P⇒R와 Q⇒R",
      "P⇒R 하나만",
      "R⇒P와 R⇒Q"
    ],
    "en": [
      "What is sufficient for a proof by cases deriving \\(R\\) from \\(P\\lor Q\\)?",
      "Regardless of which proposition holds, \\(R\\) must follow.",
      "\\(P\\Rightarrow R\\) and \\(Q\\Rightarrow R\\)",
      "Only \\(P\\Rightarrow R\\)",
      "\\(R\\Rightarrow P\\) and \\(R\\Rightarrow Q\\)"
    ]
  },
  "pf-cases.legacy-4": {
    "source": [
      "명제 P를 증명할 때 P∨¬P를 경우로 나눈 다음 ¬P에서 모순을 얻었다. 이용한 원리는?",
      "P가 거짓인 경우를 배제했다.",
      "배중률과 귀류법",
      "수학적 귀납법",
      "곱셈 원리"
    ],
    "en": [
      "To prove \\(P\\), we split into the cases \\(P\\lor\\neg P\\) and derive a contradiction from \\(\\neg P\\). Which principles are used?",
      "The case in which \\(P\\) is false has been ruled out.",
      "The law of excluded middle and proof by contradiction",
      "Mathematical induction",
      "The multiplication principle"
    ]
  },
  "pf-cases.legacy-5": {
    "source": [
      "정수 n²을 3으로 나눈 나머지를 분류한다. 가능한 나머지의 집합은?",
      "n≡0,1,2인 세 경우를 제곱하면 0,1,1이다.",
      "{0,1}",
      "{0,1,2}",
      "{1,2}"
    ],
    "en": [
      "What are the possible residues of an integer square \\(n^2\\) modulo 3?",
      "Squaring the three cases \\(n\\equiv0,1,2\\pmod3\\) gives residues 0, 1, and 1.",
      "\\(\\{0,1\\}\\)",
      "\\(\\{0,1,2\\}\\)",
      "\\(\\{1,2\\}\\)"
    ]
  },
  "pf-unique.legacy-1": {
    "source": [
      "해가 유일함을 증명하는 전형적인 전략은?",
      "유일성은 서로 다른 두 해가 존재하지 않음을 뜻한다.",
      "임의의 두 해 u,v를 잡아 u=v를 보인다",
      "예시 해 하나만 찾는다",
      "해가 없다고 놓는다"
    ],
    "en": [
      "What is a typical strategy for proving uniqueness of a solution?",
      "Uniqueness means that two distinct solutions cannot exist.",
      "Take arbitrary solutions \\(u,v\\) and show \\(u=v\\).",
      "Find just one example of a solution.",
      "Assume there is no solution."
    ]
  },
  "pf-unique.legacy-2": {
    "source": [
      "실수에서 방정식 2x+3=9에 대한 존재 증인은?",
      "대입하면 좌변이 9가 된다.",
      "x=3",
      "x=6",
      "x=0"
    ],
    "en": [
      "What witnesses existence of a real solution of \\(2x+3=9\\)?",
      "Substitution makes the left-hand side equal to 9.",
      "\\(x=3\\)",
      "\\(x=6\\)",
      "\\(x=0\\)"
    ]
  },
  "pf-unique.legacy-3": {
    "source": [
      "집합 S⊆ℝ에 최댓값 a와 b가 모두 있다고 한다. a=b인 이유는?",
      "각각이 최댓값이므로 서로를 위에서 누른다.",
      "a≤b이고 b≤a이다",
      "a와 b 모두 양수이다",
      "S가 유한하다"
    ],
    "en": [
      "Suppose \\(a,b\\) are both greatest elements of \\(S\\subseteq\\mathbb R\\). Why is \\(a=b\\)?",
      "Each is a greatest element, so each bounds the other from above.",
      "\\(a\\le b\\) and \\(b\\le a\\)",
      "Both \\(a,b\\) are positive.",
      "\\(S\\) is finite."
    ]
  },
  "pf-unique.legacy-4": {
    "source": [
      "“해가 많아야 하나”에 추가해야 “정확히 하나”가 되는 조건은?",
      "많아야 하나는 해가 0개일 가능성도 허용한다.",
      "해의 존재",
      "해의 부재",
      "후보가 유한함"
    ],
    "en": [
      "What condition must be added to “at most one solution” to obtain “exactly one solution”?",
      "At most one allows the possibility of zero solutions.",
      "Existence of a solution",
      "Absence of a solution",
      "Finiteness of the candidates"
    ]
  },
  "pf-unique.legacy-5": {
    "source": [
      "아벨군일 필요 없이 항등원이 유일함을 증명한다. e,f가 항등원이면?",
      "왼쪽과 오른쪽 항등 성질을 같은 곱에 적용한다.",
      "ef=f이고 ef=e이다",
      "ef가 항상 0이다",
      "서로 통근하므로 반드시 같다"
    ],
    "en": [
      "To prove uniqueness of the identity in a group, not necessarily abelian, what holds if \\(e,f\\) are identities?",
      "Apply the left and right identity properties to the same product.",
      "\\(ef=f\\) and \\(ef=e\\)",
      "\\(ef\\) is always 0.",
      "They must be equal because they commute."
    ]
  },
  "pf-writing.legacy-1": {
    "source": [
      "“짝수의 합은 짝수”를 두 짝수에 대해 쓰려 한다. 올바른 시작은?",
      "서로 다를 수 있는 임의의 두 입력을 표현해야 한다.",
      "임의의 정수 a,b를 잡아 두 수를 2a,2b라 쓴다",
      "두 수 모두를 같은 기호 2a로 쓴다",
      "2와 4만 고른다"
    ],
    "en": [
      "What is a correct way to begin a proof that the sum of two even integers is even?",
      "Represent arbitrary inputs that may be distinct.",
      "Choose arbitrary integers \\(a,b\\) and write the two numbers as \\(2a,2b\\).",
      "Write both numbers using the same symbol \\(2a\\).",
      "Choose only 2 and 4."
    ]
  },
  "pf-writing.legacy-2": {
    "source": [
      "“그러므로 d가 m을 나눈다” 직전에 쓰기에 충분한 식은?",
      "결론에 필요한 증인의 범위를 명시한다.",
      "m=dk이고 k는 정수이다",
      "m=dk이고 k는 실수이다",
      "d와 m이 양수이다"
    ],
    "en": [
      "Which statement suffices immediately before concluding that \\(d\\) divides \\(m\\)?",
      "Specify the domain of the witness required for the conclusion.",
      "\\(m=dk\\), where \\(k\\) is an integer.",
      "\\(m=dk\\), where \\(k\\) is real.",
      "\\(d,m\\) are positive."
    ]
  },
  "pf-writing.legacy-3": {
    "source": [
      "새 기호 x의 의미를 가장 명확히 지정하는 문장은?",
      "대상과 범위, 임의성 여부를 독자에게 알려준다.",
      "임의의 실수 x>0을 잡자",
      "x가 분명하다",
      "x는 특별하다"
    ],
    "en": [
      "Which sentence most clearly specifies the meaning of a new symbol \\(x\\)?",
      "Tell the reader the object, its domain and whether it is arbitrary.",
      "Let \\(x>0\\) be an arbitrary real number.",
      "\\(x\\) is obvious.",
      "\\(x\\) is special."
    ]
  },
  "pf-writing.legacy-4": {
    "source": [
      "정리의 가정이 x≠0이다. 어느 계산에서 이 가정의 사용을 밝혀야 하는가?",
      "0으로 나누는 연산을 피해야 한다.",
      "양변을 x로 나눌 때",
      "양변에 x를 더할 때",
      "양변에서 1을 뺄 때"
    ],
    "en": [
      "A theorem assumes \\(x\\ne0\\). In which calculation should the use of this assumption be made explicit?",
      "Division by zero must be avoided.",
      "When dividing both sides by \\(x\\)",
      "When adding \\(x\\) to both sides",
      "When subtracting 1 from both sides"
    ]
  },
  "pf-writing.legacy-5": {
    "source": [
      "수식 줄마다 동치 기호를 쓰려면?",
      "제곱 같은 변형은 추가 해를 도입할 수 있다.",
      "각 변형이 양방향으로 성립해야 한다",
      "최종 수치만 맞으면 된다",
      "한 방향의 함의면 충분하다"
    ],
    "en": [
      "What is required to use an equivalence symbol at every line of a calculation?",
      "Transformations such as squaring may introduce extraneous solutions.",
      "Each transformation must hold in both directions.",
      "Only the final numerical value must be correct.",
      "A one-way implication suffices."
    ]
  },
  "pf-def.legacy-1": {
    "source": [
      "“λ가 고유값”의 정의에서 빠지면 안 되는 조건은?",
      "영벡터를 허용하면 모든 λ가 조건을 만족한다.",
      "Av=λv인 v가 영벡터가 아니다",
      "A가 영행렬이 아니다",
      "λ가 0이 아니다"
    ],
    "en": [
      "Which condition must not be omitted from the definition of an eigenvalue \\(\\lambda\\)?",
      "If the zero vector were allowed, every \\(\\lambda\\) would satisfy the condition.",
      "The vector \\(v\\) satisfying \\(Av=\\lambda v\\) is nonzero.",
      "\\(A\\) is not the zero matrix.",
      "\\(\\lambda\\ne0\\)."
    ]
  },
  "pf-def.legacy-2": {
    "source": [
      "“소수”의 정의에서 1을 제외하는 조건은?",
      "1은 양의 약수가 하나뿐이다.",
      "1보다 큰 자연수이며 양의 약수가 정확히 두 개다",
      "자기 자신으로 나뉜다",
      "양의 약수가 있다"
    ],
    "en": [
      "Which condition in the definition of a prime excludes 1?",
      "The number 1 has only one positive divisor.",
      "It is a natural number greater than 1 with exactly two positive divisors.",
      "It is divisible by itself.",
      "It has a positive divisor."
    ]
  },
  "pf-def.legacy-3": {
    "source": [
      "실수집합 S의 상한 u의 정의에서 u가 상계라는 조건 외에 필요한 것은?",
      "상한은 상계 중 가장 작다.",
      "모든 상계 v에 대해 u≤v",
      "u가 S의 원소",
      "S의 모든 원소가 u와 같다"
    ],
    "en": [
      "In defining the supremum \\(u\\) of a real set \\(S\\), what is required besides \\(u\\) being an upper bound?",
      "The supremum is the least upper bound.",
      "For every upper bound \\(v\\), \\(u\\le v\\).",
      "\\(u\\in S\\).",
      "All elements of \\(S\\) equal \\(u\\)."
    ]
  },
  "pf-def.legacy-4": {
    "source": [
      "함수 f의 정의역에서 '임의의 x'라고 할 때 허용 범위는?",
      "전칭 명제의 의미는 대상의 범위에 의존한다.",
      "지정한 정의역 전체",
      "모든 수학적 대상",
      "f의 공역만"
    ],
    "en": [
      "When one says “arbitrary \\(x\\)” in the domain of a function \\(f\\), what is the permitted range?",
      "The meaning of a universal statement depends on its domain.",
      "The entire specified domain",
      "All mathematical objects",
      "Only the codomain of \\(f\\)"
    ]
  },
  "pf-def.legacy-5": {
    "source": [
      "새 정의가 a와 b를 동치로 규정한다. 정의를 펼칠 때 가능한 추론은?",
      "정의에 의한 동치는 양쪽 방향의 대체를 허용한다.",
      "a에서 b, b에서 a 모두",
      "a에서 b만",
      "b에서 a만"
    ],
    "en": [
      "A new definition declares \\(a\\) and \\(b\\) equivalent. Which deductions may be made by unpacking the definition?",
      "Equivalence by definition permits substitution in both directions.",
      "Both from \\(a\\) to \\(b\\) and from \\(b\\) to \\(a\\)",
      "Only from \\(a\\) to \\(b\\)",
      "Only from \\(b\\) to \\(a\\)"
    ]
  },
  "pf-reading.legacy-1": {
    "source": [
      "롤의 정리에서 f(a)=f(b)인데도 바로 적용할 수 없는 예는?",
      "첫 예는 열린 구간 내부의 0에서 미분 가능하지 않다.",
      "[−1,1]에서 f(x)=abs(x)",
      "[−1,1]에서 f(x)=x²",
      "[−1,1]에서 상수함수"
    ],
    "en": [
      "Which example satisfies \\(f(a)=f(b)\\) but does not permit direct application of Rolle's theorem?",
      "The first function is not differentiable at 0 in the interior of the interval.",
      "\\(f(x)=\\lvert x\\rvert\\) on \\([-1,1]\\)",
      "\\(f(x)=x^2\\) on \\([-1,1]\\)",
      "A constant function on \\([-1,1]\\)"
    ]
  },
  "pf-reading.legacy-2": {
    "source": [
      "“P이면 Q”라는 정리를 읽었다. Q를 알고 P를 결론내리려면?",
      "Q가 P의 필요조건이라고 해서 충분조건인 것은 아니다.",
      "역방향 Q⇒P의 별도 근거",
      "같은 정리를 한 번 더 적용",
      "P를 새 기호로 바꾸기"
    ],
    "en": [
      "Having read a theorem “If \\(P\\), then \\(Q\\),” what is needed to conclude \\(P\\) from \\(Q\\)?",
      "Being necessary for \\(P\\) does not make \\(Q\\) sufficient for \\(P\\).",
      "A separate justification of \\(Q\\Rightarrow P\\)",
      "Apply the same theorem again.",
      "Replace \\(P\\) with a new symbol."
    ]
  },
  "pf-reading.legacy-3": {
    "source": [
      "본문이 “WLOG a≤b”라고 할 때 확인할 사항은?",
      "대칭성이 있어야 반대 순서의 경우가 포함된다.",
      "두 변수를 교환해도 문제의 가정과 결론이 보존된다",
      "두 변수가 반드시 같다",
      "두 변수가 양수다"
    ],
    "en": [
      "What should be checked when a text says “WLOG \\(a\\le b\\)”?",
      "Symmetry is needed to cover the opposite ordering.",
      "Interchanging the two variables preserves the hypotheses and conclusion.",
      "The two variables must be equal.",
      "Both variables are positive."
    ]
  },
  "pf-reading.legacy-4": {
    "source": [
      "“충분히 큰 n에 대해”라는 문장을 양화하면?",
      "한 임계값 뒤의 전체 꼬리 구간을 뜻한다.",
      "어떤 N이 있어 모든 n≥N에 성립",
      "모든 n≥1에 성립",
      "단 하나의 n에서 성립"
    ],
    "en": [
      "How is “for sufficiently large \\(n\\)” expressed with quantifiers?",
      "It refers to the entire tail beyond a threshold.",
      "There exists \\(N\\) such that the statement holds for every \\(n\\ge N\\).",
      "It holds for every \\(n\\ge1\\).",
      "It holds for exactly one \\(n\\)."
    ]
  },
  "pf-reading.legacy-5": {
    "source": [
      "앞 줄에서 x²=y²를 얻었다. 다음 줄 x=y를 정당화할 추가 조건은?",
      "음이 아닌 반직선에서는 제곱 함수가 단사이다.",
      "x와 y가 모두 음이 아닌 실수이다",
      "x와 y가 실수이다",
      "x와 y가 모두 0이 아니다"
    ],
    "en": [
      "From \\(x^2=y^2\\), what additional condition justifies concluding \\(x=y\\)?",
      "The square function is injective on the nonnegative half-line.",
      "Both \\(x,y\\) are nonnegative real numbers.",
      "\\(x,y\\) are real numbers.",
      "Both \\(x,y\\) are nonzero."
    ]
  },
  "pf-heuristic.legacy-1": {
    "source": [
      "1부터 n까지의 합을 추측할 때 처음과 끝을 짝지으면 각 쌍의 합은?",
      "1+n, 2+(n−1) 등이 같은 값을 준다.",
      "n+1",
      "n",
      "2n"
    ],
    "en": [
      "When guessing the sum from 1 to \\(n\\) by pairing the first and last terms, what is each pair's sum?",
      "The sums \\(1+n,\\ 2+(n-1)\\), and so on, have the same value.",
      "\\(n+1\\)",
      "\\(n\\)",
      "\\(2n\\)"
    ]
  },
  "pf-heuristic.legacy-2": {
    "source": [
      "체스판에서 같은 색인 서로 다른 두 칸을 제거했다. 도미노 타일링의 불가능성을 시험할 유용한 불변량은?",
      "도미노 하나는 색이 서로 다른 두 칸을 덮는다.",
      "남은 두 색 칸 수의 차",
      "칸의 번호 합",
      "체스판의 대각선 길이"
    ],
    "en": [
      "Two distinct squares of the same color are removed from a chessboard. Which invariant is useful for testing whether domino tiling is impossible?",
      "Each domino covers two squares of different colors.",
      "The difference between the remaining numbers of squares of the two colors",
      "The sum of the square numbers",
      "The length of a diagonal"
    ]
  },
  "pf-heuristic.legacy-3": {
    "source": [
      "방정식을 제곱해 후보 해를 구한 뒤 '되돌아보기'에서 해야 할 일은?",
      "제곱으로 부호 정보가 사라져 가짜 해가 생길 수 있다.",
      "원래 방정식에 대입한다",
      "항상 두 해를 모두 채택한다",
      "한 해를 임의로 버린다"
    ],
    "en": [
      "After obtaining candidate solutions by squaring an equation, what should one do when looking back?",
      "Squaring loses sign information and can introduce extraneous solutions.",
      "Substitute them into the original equation.",
      "Always accept both solutions.",
      "Arbitrarily discard one solution."
    ]
  },
  "pf-heuristic.legacy-4": {
    "source": [
      "n개 직선이 평면을 몇 영역으로 나누는지 구한다. 이전 경우와 연결하는 접근은?",
      "한 요소를 추가할 때의 변화로 점화식을 얻는다.",
      "마지막 직선이 기존 영역 몇 개를 둘로 나누는지 센다",
      "모든 그림의 겉넓이를 잰다",
      "직선의 길이를 더한다"
    ],
    "en": [
      "To determine the number of regions formed by \\(n\\) lines in the plane, how can one relate this to the preceding case?",
      "A recurrence follows from the change when one object is added.",
      "Count how many existing regions the last line divides into two.",
      "Measure the area of every figure.",
      "Add the lengths of the lines."
    ]
  },
  "pf-heuristic.legacy-5": {
    "source": [
      "비둘기집을 찾으려 한다. 정수 다섯 개 중 둘의 차가 4의 배수임을 보일 분류 기준은?",
      "네 나머지류에 다섯 정수를 넣으면 같은 류가 겹친다.",
      "4로 나눈 나머지",
      "양수와 음수의 개수만",
      "정수의 절댓값"
    ],
    "en": [
      "Which classification applies the pigeonhole principle to show that two of five integers differ by a multiple of 4?",
      "Five integers placed into four residue classes must share a class.",
      "Residue modulo 4",
      "Only the numbers of positive and negative integers",
      "Absolute value"
    ]
  },
  "pf-pythagoras.legacy-1": {
    "source": [
      "직각삼각형 두 직각변이 5,12이면 빗변 길이는?",
      "25+144=169이다.",
      "13",
      "17",
      "√119"
    ],
    "en": [
      "A right triangle has legs 5 and 12. What is the length of its hypotenuse?",
      "\\(25+144=169\\).",
      "13",
      "17",
      "\\(\\sqrt{119}\\)"
    ]
  },
  "pf-pythagoras.legacy-2": {
    "source": [
      "세 변이 6,8,10인 삼각형이 직각임을 보일 때 쓰는 정리는?",
      "6²+8²=10²에서 직각을 추론하는 방향은 역이다.",
      "피타고라스 정리의 역",
      "닮음의 정의만",
      "삼각부등식만"
    ],
    "en": [
      "Which theorem is used to show that a triangle with sides 6, 8 and 10 is right-angled?",
      "Inferring a right angle from \\(6^2+8^2=10^2\\) is the converse direction.",
      "The converse of the Pythagorean theorem",
      "Only the definition of similarity",
      "Only the triangle inequality"
    ]
  },
  "pf-pythagoras.legacy-3": {
    "source": [
      "좌표점 (1,2)와 (4,6)의 유클리드 거리는?",
      "가로와 세로 차가 3,4인 직각삼각형을 만든다.",
      "5",
      "7",
      "25"
    ],
    "en": [
      "What is the Euclidean distance between \\((1,2)\\) and \\((4,6)\\)?",
      "The horizontal and vertical differences form the legs of lengths 3 and 4.",
      "5",
      "7",
      "25"
    ]
  },
  "pf-pythagoras.legacy-4": {
    "source": [
      "직각변 a,b, 빗변 c인 삼각형 네 개를 한 변 a+b인 정사각형에 배치한다. 중앙 정사각형 넓이는?",
      "각 삼각형 넓이 ab/2를 네 번 뺀다.",
      "(a+b)²−2ab",
      "(a+b)²−4ab",
      "(a+b)²−ab"
    ],
    "en": [
      "Four right triangles with legs \\(a,b\\) and hypotenuse \\(c\\) are arranged in a square of side \\(a+b\\). What is the area of the central square?",
      "Subtract the area \\(ab/2\\) of each of the four triangles.",
      "\\((a+b)^2-2ab\\)",
      "\\((a+b)^2-4ab\\)",
      "\\((a+b)^2-ab\\)"
    ]
  },
  "pf-pythagoras.legacy-5": {
    "source": [
      "삼각형의 가장 긴 변 c에 대해 c²>a²+b²일 때 그 맞은각은?",
      "코사인 법칙에서 cos C가 음수이다.",
      "둔각",
      "직각",
      "예각"
    ],
    "en": [
      "If the longest side \\(c\\) of a triangle satisfies \\(c^2>a^2+b^2\\), what kind of angle is opposite it?",
      "By the law of cosines, \\(\\cos C\\) is negative.",
      "Obtuse",
      "Right",
      "Acute"
    ]
  },
  "pf-analysis.legacy-1": {
    "source": [
      "f(x)=3x가 연속임을 ε–δ로 증명할 때 어떤 ε>0에도 통하는 δ는?",
      "함숫값 차가 입력 차의 세 배다.",
      "ε/3",
      "3ε",
      "ε+1"
    ],
    "en": [
      "When proving continuity of \\(f(x)=3x\\) using the epsilon-delta definition, which \\(\\delta\\) works for every \\(\\varepsilon>0\\)?",
      "The difference in function values is three times the difference in inputs.",
      "\\(\\varepsilon/3\\)",
      "\\(3\\varepsilon\\)",
      "\\(\\varepsilon+1\\)"
    ]
  },
  "pf-analysis.legacy-2": {
    "source": [
      "연속함수 f가 [0,1]에서 f(0)<0<f(1)을 만족한다. 영점 존재의 근거는?",
      "0은 양 끝 함숫값 사이에 있다.",
      "중간값 정리",
      "곱의 미분법",
      "비교판정법"
    ],
    "en": [
      "A continuous function \\(f\\) on \\([0,1]\\) satisfies \\(f(0)<0<f(1)\\). What guarantees the existence of a zero?",
      "Zero lies between the function values at the endpoints.",
      "The intermediate value theorem",
      "The product rule for differentiation",
      "The comparison test"
    ]
  },
  "pf-analysis.legacy-3": {
    "source": [
      "정의로부터 f(x)=x²의 x=a에서 미분계수를 구할 때 h≠0에서 차분몫은?",
      "분자를 전개한 뒤 h로 나눈다.",
      "2a+h",
      "a+h",
      "2ah"
    ],
    "en": [
      "When computing the derivative of \\(f(x)=x^2\\) at \\(x=a\\) from the definition, what is the difference quotient for \\(h\\ne0\\)?",
      "Expand the numerator and divide by \\(h\\).",
      "\\(2a+h\\)",
      "\\(a+h\\)",
      "\\(2ah\\)"
    ]
  },
  "pf-analysis.legacy-4": {
    "source": [
      "ε>0, n≥1인 정수에 대해 1/n<ε가 보장되는 조건은?",
      "양수의 역수를 취할 때 부등호가 뒤집힌다.",
      "n>1/ε",
      "n<1/ε",
      "n>ε이면 언제나 충분하다"
    ],
    "en": [
      "For \\(\\varepsilon>0\\) and an integer \\(n\\ge1\\), which condition guarantees \\(1/n<\\varepsilon\\)?",
      "Taking reciprocals of positive numbers reverses the inequality.",
      "\\(n>1/\\varepsilon\\)",
      "\\(n<1/\\varepsilon\\)",
      "\\(n>\\varepsilon\\) always suffices."
    ]
  },
  "pf-analysis.legacy-5": {
    "source": [
      "수렴하는 실수 수열의 극한 L,M이 서로 다르다고 가정한다. 모순에 쓸 양의 ε는?",
      "충분히 뒤의 한 항은 서로 겹치지 않는 두 ε 근방에 동시에 있을 수 없다.",
      "두 극한 거리의 1/3",
      "두 극한 거리의 2배",
      "0"
    ],
    "en": [
      "Suppose a convergent real sequence has distinct limits \\(L,M\\). Which positive \\(\\varepsilon\\) should be used to derive a contradiction?",
      "A sufficiently late term cannot belong simultaneously to two disjoint epsilon-neighborhoods.",
      "One third of the distance between the two limits",
      "Twice the distance between the two limits",
      "0"
    ]
  },
  "pf-algebra.legacy-1": {
    "source": [
      "군에서 ax=ay이면 x=y임을 보이기 위해 할 연산은?",
      "결합법칙과 왼쪽 역원으로 a를 소거한다.",
      "양변 왼쪽에 a⁻¹을 곱한다",
      "양변 오른쪽에 a를 곱한다",
      "양변에 a를 더한다"
    ],
    "en": [
      "In a group, what operation proves \\(x=y\\) from \\(ax=ay\\)?",
      "Cancel \\(a\\) using associativity and its left inverse.",
      "Multiply both sides on the left by \\(a^{-1}\\).",
      "Multiply both sides on the right by \\(a\\).",
      "Add \\(a\\) to both sides."
    ]
  },
  "pf-algebra.legacy-2": {
    "source": [
      "군에서 (ab)⁻¹은?",
      "ab와 양쪽으로 곱해 항등원이 되는지 확인한다.",
      "b⁻¹a⁻¹",
      "항상 a⁻¹b⁻¹",
      "ab"
    ],
    "en": [
      "In a group, what is \\((ab)^{-1}\\)?",
      "Check that multiplying it by \\(ab\\) on either side gives the identity.",
      "\\(b^{-1}a^{-1}\\)",
      "Always \\(a^{-1}b^{-1}\\)",
      "\\(ab\\)"
    ]
  },
  "pf-algebra.legacy-3": {
    "source": [
      "부분군 H에서 h∈H라면 h⁻¹∈H인 이유는?",
      "부분군의 연산과 역원은 원래 군에서 물려받는다.",
      "역원에 대해 닫혀 있다",
      "군은 모두 가환이다",
      "모든 원소의 차수가 2다"
    ],
    "en": [
      "Why does \\(h\\in H\\) imply \\(h^{-1}\\in H\\) for a subgroup \\(H\\)?",
      "A subgroup inherits the operation and inverses from the original group.",
      "It is closed under taking inverses.",
      "All groups are abelian.",
      "Every element has order 2."
    ]
  },
  "pf-algebra.legacy-4": {
    "source": [
      "군 준동형 f에서 f(e)=e′를 보이는 출발점은?",
      "e=e·e에 준동형을 적용하고 소거한다.",
      "f(e)=f(e)f(e)",
      "f(e)=0이 정의다",
      "e가 유일한 원소다"
    ],
    "en": [
      "For a group homomorphism \\(f\\), what is the starting point for proving \\(f(e)=e'\\)?",
      "Apply the homomorphism to \\(e=e\\cdot e\\) and cancel.",
      "\\(f(e)=f(e)f(e)\\)",
      "\\(f(e)=0\\) by definition.",
      "\\(e\\) is the only element."
    ]
  },
  "pf-algebra.legacy-5": {
    "source": [
      "유한군 G의 부분군 H의 크기가 G의 크기를 나누는 이유는?",
      "각 잉여류는 H와 전단사이다.",
      "잉여류가 G를 같은 크기로 분할한다",
      "모든 부분군이 정규이다",
      "모든 원소가 교환한다"
    ],
    "en": [
      "Why does the order of a subgroup \\(H\\) of a finite group \\(G\\) divide the order of \\(G\\)?",
      "Each coset is in bijection with \\(H\\).",
      "The cosets partition \\(G\\) into sets of equal cardinality.",
      "All subgroups are normal.",
      "All elements commute."
    ]
  },
  "pf-rings.legacy-1": {
    "source": [
      "환에서 a·0=0을 보이기 위해 먼저 쓰는 식은?",
      "분배법칙을 적용한 뒤 덧셈 소거를 한다.",
      "a(0+0)=a·0+a·0",
      "a/0=0",
      "a+0=0"
    ],
    "en": [
      "Which equality is used first to prove \\(a\\cdot0=0\\) in a ring?",
      "Apply distributivity and then additive cancellation.",
      "\\(a(0+0)=a\\cdot0+a\\cdot0\\)",
      "\\(a/0=0\\)",
      "\\(a+0=0\\)"
    ]
  },
  "pf-rings.legacy-2": {
    "source": [
      "ℤ/6ℤ에서 영인수의 곱이 0인 예는?",
      "두 인수는 0이 아니지만 곱은 6의 배수이다.",
      "2·3",
      "1·5",
      "2·2"
    ],
    "en": [
      "In \\(\\mathbb Z/6\\mathbb Z\\), which product of zero divisors is zero?",
      "Both factors are nonzero, but their product is a multiple of 6.",
      "\\(2\\cdot3\\)",
      "\\(1\\cdot5\\)",
      "\\(2\\cdot2\\)"
    ]
  },
  "pf-rings.legacy-3": {
    "source": [
      "환 준동형 φ의 핵에 x,y가 속한다. x−y도 핵에 속하는 이유는?",
      "덧셈 구조 보존으로 핵은 차에 닫힌다.",
      "φ(x−y)=0−0",
      "모든 원소가 가역이다",
      "φ가 단사다"
    ],
    "en": [
      "Suppose \\(x,y\\) lie in the kernel of a ring homomorphism \\(\\varphi\\). Why does \\(x-y\\) also lie in the kernel?",
      "Preservation of the additive structure makes the kernel closed under differences.",
      "\\(\\varphi(x-y)=0-0\\)",
      "Every element is invertible.",
      "\\(\\varphi\\) is injective."
    ]
  },
  "pf-rings.legacy-4": {
    "source": [
      "정역에서 ab=ac이고 a≠0이면 b=c인 이유는?",
      "정역에서는 0이 아닌 두 원소의 곱이 0일 수 없다.",
      "a(b−c)=0이고 영인수가 없다",
      "a는 반드시 단원이다",
      "a가 양수이다"
    ],
    "en": [
      "In an integral domain, why do \\(ab=ac\\) and \\(a\\ne0\\) imply \\(b=c\\)?",
      "In an integral domain, the product of two nonzero elements cannot be zero.",
      "\\(a(b-c)=0\\), and there are no zero divisors.",
      "\\(a\\) must be a unit.",
      "\\(a\\) is positive."
    ]
  },
  "pf-rings.legacy-5": {
    "source": [
      "ℤ에서 짝수들의 집합이 아이디얼임을 보일 때 덧셈 부분군 외의 조건은?",
      "환의 임의 원소에 의한 곱셈에 흡수된다.",
      "정수와 짝수의 곱이 짝수이다",
      "모든 짝수가 가역이다",
      "모든 정수가 짝수이다"
    ],
    "en": [
      "Besides being an additive subgroup, what condition is needed to show that the even integers form an ideal of \\(\\mathbb Z\\)?",
      "The set absorbs multiplication by arbitrary ring elements.",
      "The product of an integer and an even integer is even.",
      "Every even integer is invertible.",
      "Every integer is even."
    ]
  },
  "pf-linear.legacy-1": {
    "source": [
      "두 부분공간 U,V의 교집합이 부분공간임을 보이는 이유는?",
      "공통 벡터들의 선형결합은 두 공간 모두에 남는다.",
      "두 공간의 선형결합 닫힘이 교집합에도 성립한다",
      "합집합이 항상 부분공간이다",
      "교집합의 차원은 항상 1이다"
    ],
    "en": [
      "Why is the intersection of two subspaces \\(U,V\\) a subspace?",
      "Linear combinations of common vectors remain in both spaces.",
      "Closure under linear combinations in both spaces carries over to the intersection.",
      "The union is always a subspace.",
      "The intersection always has dimension 1."
    ]
  },
  "pf-linear.legacy-2": {
    "source": [
      "선형사상 T에서 T(0)=0을 보이는 출발점은?",
      "덧셈 보존을 쓴 뒤 소거한다.",
      "T(0+0)=T(0)+T(0)",
      "T가 전사이다",
      "T가 단사이다"
    ],
    "en": [
      "What is the starting point for proving \\(T(0)=0\\) for a linear map \\(T\\)?",
      "Use additivity, then cancel.",
      "\\(T(0+0)=T(0)+T(0)\\)",
      "\\(T\\) is surjective.",
      "\\(T\\) is injective."
    ]
  },
  "pf-linear.legacy-3": {
    "source": [
      "벡터 목록이 일차종속임을 보이는 증인은?",
      "자명하지 않은 관계가 종속성의 정의다.",
      "모두 0이지 않은 계수로 만든 영벡터 선형결합",
      "모든 계수를 0으로 둔 결합",
      "벡터 한 개의 길이"
    ],
    "en": [
      "What witnesses linear dependence of a list of vectors?",
      "A nontrivial relation is the definition of dependence.",
      "A linear combination equal to the zero vector with coefficients not all zero",
      "A combination with every coefficient zero",
      "The length of one vector"
    ]
  },
  "pf-linear.legacy-4": {
    "source": [
      "선형사상 T의 핵이 {0}일 때 T(u)=T(v)에서 쓰는 식은?",
      "u−v가 핵에 있으므로 u=v이다.",
      "T(u−v)=0",
      "T(u+v)=0",
      "u와 v는 모두 0이다"
    ],
    "en": [
      "If the kernel of a linear map \\(T\\) is \\(\\{0\\}\\), which equality is used when \\(T(u)=T(v)\\)?",
      "Since \\(u-v\\) belongs to the kernel, \\(u=v\\).",
      "\\(T(u-v)=0\\)",
      "\\(T(u+v)=0\\)",
      "Both \\(u,v\\) are zero."
    ]
  },
  "pf-linear.legacy-5": {
    "source": [
      "ℝ²의 두 좌표축의 합집합이 부분공간이 아님을 보이는 합은?",
      "합 (1,1)은 어느 축에도 속하지 않는다.",
      "(1,0)+(0,1)",
      "(1,0)+(2,0)",
      "(0,1)+(0,2)"
    ],
    "en": [
      "Which sum shows that the union of the two coordinate axes in \\(\\mathbb R^2\\) is not a subspace?",
      "The sum \\((1,1)\\) belongs to neither axis.",
      "\\((1,0)+(0,1)\\)",
      "\\((1,0)+(2,0)\\)",
      "\\((0,1)+(0,2)\\)"
    ]
  },
  "pf-complex.legacy-1": {
    "source": [
      "임의의 복소수 z에 대해 z와 그 켤레의 곱은?",
      "(a+bi)(a−bi)=a²+b²이다.",
      "z의 절댓값의 제곱",
      "항상 z²",
      "항상 음수"
    ],
    "en": [
      "For any complex number \\(z\\), what is the product of \\(z\\) and its conjugate?",
      "\\((a+bi)(a-bi)=a^2+b^2\\).",
      "The square of the modulus of \\(z\\)",
      "Always \\(z^2\\)",
      "Always negative"
    ]
  },
  "pf-complex.legacy-2": {
    "source": [
      "복소수에서 z²=−1의 해를 모두 얻는 인수분해는?",
      "z²+1의 두 근은 i와 −i이다.",
      "(z−i)(z+i)=0",
      "(z−1)(z+1)=0",
      "(z−i)²=0"
    ],
    "en": [
      "Which factorization gives all complex solutions of \\(z^2=-1\\)?",
      "The two roots of \\(z^2+1\\) are \\(i\\) and \\(-i\\).",
      "\\((z-i)(z+i)=0\\)",
      "\\((z-1)(z+1)=0\\)",
      "\\((z-i)^2=0\\)"
    ]
  },
  "pf-complex.legacy-3": {
    "source": [
      "실수 a,b에 대해 a²+b²=0이면?",
      "음이 아닌 두 수의 합이 0이면 각각 0이다.",
      "a=b=0",
      "a=−b이면 언제나 된다",
      "항상 a=1이다"
    ],
    "en": [
      "If \\(a^2+b^2=0\\) for real \\(a,b\\), what follows?",
      "If the sum of two nonnegative numbers is zero, each is zero.",
      "\\(a=b=0\\)",
      "It holds whenever \\(a=-b\\).",
      "Always \\(a=1\\)."
    ]
  },
  "pf-complex.legacy-4": {
    "source": [
      "z가 실수임을 켤레로 판정하는 필요충분조건은?",
      "a+bi=a−bi이면 b=0이다.",
      "z가 자신의 켤레와 같다",
      "z의 절댓값이 1이다",
      "z²이 실수이다"
    ],
    "en": [
      "What is the necessary and sufficient condition involving conjugation for \\(z\\) to be real?",
      "If \\(a+bi=a-bi\\), then \\(b=0\\).",
      "\\(z\\) equals its conjugate.",
      "The modulus of \\(z\\) is 1.",
      "\\(z^2\\) is real."
    ]
  },
  "pf-complex.legacy-5": {
    "source": [
      "유리수 r과 무리수 s의 합이 무리수임을 귀류법으로 보인다. r+s가 유리수라면?",
      "유리수는 뺄셈에 닫혀 있다.",
      "s=(r+s)−r가 유리수가 된다",
      "s가 0이 된다",
      "r이 음수가 된다"
    ],
    "en": [
      "To prove by contradiction that the sum of a rational \\(r\\) and an irrational \\(s\\) is irrational, what follows if \\(r+s\\) is rational?",
      "The rationals are closed under subtraction.",
      "\\(s=(r+s)-r\\) is rational.",
      "\\(s=0\\).",
      "\\(r\\) is negative."
    ]
  },
  "pf-topology.legacy-1": {
    "source": [
      "열린집합들의 임의 합집합이 열림을 보이려 한다. 합집합의 점 x에서 쓸 근방은?",
      "한 구성 집합에만 포함되어도 그 근방은 합집합 안에 있다.",
      "x를 포함하는 한 구성 집합 안의 근방",
      "모든 구성 집합에 동시에 포함된 근방",
      "합집합 밖의 근방"
    ],
    "en": [
      "To show that an arbitrary union of open sets is open, what neighborhood can be used at a point \\(x\\) of the union?",
      "A neighborhood contained in even one constituent set lies in the union.",
      "A neighborhood inside one constituent set containing \\(x\\)",
      "A neighborhood contained in all constituent sets simultaneously",
      "A neighborhood outside the union"
    ]
  },
  "pf-topology.legacy-2": {
    "source": [
      "연속함수의 합성 g∘f가 연속임을 원상으로 보이는 등식은?",
      "공역에서부터 역순으로 열린집합의 원상을 취한다.",
      "(g∘f)⁻¹(U)=f⁻¹(g⁻¹(U))",
      "(g∘f)⁻¹(U)=g⁻¹(f⁻¹(U))",
      "원상은 항상 U와 같다"
    ],
    "en": [
      "Which identity proves continuity of a composition \\(g\\circ f\\) of continuous functions using preimages?",
      "Starting from the codomain, take preimages of open sets in reverse order.",
      "\\((g\\circ f)^{-1}(U)=f^{-1}(g^{-1}(U))\\)",
      "\\((g\\circ f)^{-1}(U)=g^{-1}(f^{-1}(U))\\)",
      "The preimage always equals \\(U\\)."
    ]
  },
  "pf-topology.legacy-3": {
    "source": [
      "ℝ에서 열린집합의 무한 교집합이 열리지 않을 수 있는 예는?",
      "첫 교집합은 열린집합이 아닌 {0}이다.",
      "n≥1에 대한 (−1/n,1/n)의 교집합",
      "(0,1)과 (0,2)의 교집합",
      "ℝ과 ℝ의 교집합"
    ],
    "en": [
      "Which example shows that an infinite intersection of open sets in \\(\\mathbb R\\) need not be open?",
      "The first intersection is \\(\\{0\\}\\), which is not open.",
      "The intersection of \\((-1/n,1/n)\\) over \\(n\\ge1\\)",
      "The intersection of \\((0,1)\\) and \\((0,2)\\)",
      "The intersection of \\(\\mathbb R\\) with \\(\\mathbb R\\)"
    ]
  },
  "pf-topology.legacy-4": {
    "source": [
      "공간이 연결되지 않았음을 보이는 분리는?",
      "두 열린 조각이 모두 존재하고 전체를 분할해야 한다.",
      "공간을 덮는 서로소인 두 비어 있지 않은 열린집합",
      "임의의 두 열린집합",
      "서로 다른 두 점"
    ],
    "en": [
      "What separation shows that a space is disconnected?",
      "Both open pieces must be nonempty and partition the whole space.",
      "Two disjoint nonempty open sets covering the space",
      "Any two open sets",
      "Two distinct points"
    ]
  },
  "pf-topology.legacy-5": {
    "source": [
      "콤팩트성의 열린 덮개 정의에서 필요한 결론은?",
      "전체를 덮는 데 필요한 일부만 유한하면 된다.",
      "주어진 덮개에서 유한 부분덮개를 고를 수 있다",
      "모든 열린 덮개 자체가 유한하다",
      "공간이 유한집합이다"
    ],
    "en": [
      "What conclusion is required in the open-cover definition of compactness?",
      "Only the subcollection needed to cover the whole space must be finite.",
      "A finite subcover can be chosen from the given cover.",
      "Every open cover is itself finite.",
      "The space is a finite set."
    ]
  },
  "pf-general.legacy-1": {
    "source": [
      "“1+3+5+7=16”을 모든 양의 정수 n으로 일반화한 식은?",
      "n=4에서 원래 예를 복원하고, 항의 수를 변수로 만든다.",
      "첫 n개 양의 홀수의 합은 n²이다",
      "첫 n개 양의 홀수의 합은 16이다",
      "모든 홀수의 합은 짝수이다"
    ],
    "en": [
      "Which formula generalizes \\(1+3+5+7=16\\) to every positive integer \\(n\\)?",
      "The original example is recovered at \\(n=4\\), and the number of terms becomes a variable.",
      "The sum of the first \\(n\\) positive odd integers is \\(n^2\\).",
      "The sum of the first \\(n\\) positive odd integers is 16.",
      "The sum of all odd integers is even."
    ]
  },
  "pf-general.legacy-2": {
    "source": [
      "유한집합에 대해 증명한 주장을 무한집합으로 확장하기 전에 확인할 점은?",
      "유한성에 의존한 단계가 새 범위에서 실패할 수 있다.",
      "증명에서 유한성을 어디에 사용했는가",
      "기호의 글꼴이 같은가",
      "작은 유한집합 예가 하나 더 있는가"
    ],
    "en": [
      "Before extending a claim proved for finite sets to infinite sets, what should be checked?",
      "A step relying on finiteness may fail in the extended domain.",
      "Where finiteness was used in the proof",
      "Whether the symbols use the same font",
      "Whether there is one more small finite example"
    ]
  },
  "pf-general.legacy-3": {
    "source": [
      "“임의의 실수 x에 대해 x²≥0”에서 정수 k에 대한 결과를 얻는 추론은?",
      "모든 정수는 실수이므로 정리의 범위 안에 있다.",
      "실수 x에 k를 대입하는 특수화",
      "정수에서 실수 전체로의 일반화",
      "대우로의 변환"
    ],
    "en": [
      "What inference obtains a result for an integer \\(k\\) from “For every real \\(x\\), \\(x^2\\ge0\\)”?",
      "Every integer is real and therefore lies in the theorem's domain.",
      "Specialization by substituting \\(k\\) for \\(x\\)",
      "Generalization from the integers to all real numbers",
      "Taking the contrapositive"
    ]
  },
  "pf-general.legacy-4": {
    "source": [
      "정사각형의 대각선 길이 √2a를 직사각형으로 일반화하면?",
      "b=a로 되돌리면 원래 공식을 얻는다.",
      "변 a,b일 때 √(a²+b²)",
      "변 a,b일 때 a+b",
      "변 a,b일 때 2ab"
    ],
    "en": [
      "How does the diagonal length \\(\\sqrt2a\\) of a square generalize to a rectangle?",
      "Setting \\(b=a\\) recovers the original formula.",
      "For sides \\(a,b\\), \\(\\sqrt{a^2+b^2}\\)",
      "For sides \\(a,b\\), \\(a+b\\)",
      "For sides \\(a,b\\), \\(2ab\\)"
    ]
  },
  "pf-general.legacy-5": {
    "source": [
      "'모든 양의 수의 역수는 양수'에서 양수 조건을 단순히 제거할 수 없는 이유는?",
      "확장된 영역에서는 정의 가능성과 결론을 모두 확인해야 한다.",
      "0에서는 역수가 정의되지 않는다",
      "1에서는 역수가 0이다",
      "모든 음수의 역수가 양수이다"
    ],
    "en": [
      "Why can the positivity condition in “The reciprocal of every positive number is positive” not simply be removed?",
      "In the enlarged domain, both well-definedness and the conclusion must be checked.",
      "The reciprocal is undefined at 0.",
      "The reciprocal of 1 is 0.",
      "The reciprocal of every negative number is positive."
    ]
  },
  "pf-axioms.legacy-1": {
    "source": [
      "어떤 명제가 공리들에서 따라오지 않음을 보이는 방법은?",
      "공리에서 증명된 명제는 공리를 만족하는 모든 모형에서 참이다.",
      "공리들은 참이고 그 명제는 거짓인 모형을 만든다",
      "공리를 하나 지워 본다",
      "명제의 예를 하나 찾는다"
    ],
    "en": [
      "How can one show that a statement does not follow from a set of axioms?",
      "A statement proved from axioms is true in every model satisfying them.",
      "Construct a model in which the axioms are true but the statement is false.",
      "Try deleting one axiom.",
      "Find one example of the statement."
    ]
  },
  "pf-axioms.legacy-2": {
    "source": [
      "모순된 명제를 동시에 도출할 수 없다는 공리계의 성질은?",
      "서로 부정인 문장을 동시에 증명할 수 없는지에 관한 성질이다.",
      "무모순성",
      "가환성",
      "전사성"
    ],
    "en": [
      "What property of an axiom system means that contradictory statements cannot both be derived?",
      "It concerns whether a sentence and its negation can both be proved.",
      "Consistency",
      "Commutativity",
      "Surjectivity"
    ]
  },
  "pf-axioms.legacy-3": {
    "source": [
      "연산에 결합법칙을 가정할 때 허용되는 변형은?",
      "괄호 위치만 바꿀 수 있고 순서 변경은 다른 공리다.",
      "(ab)c=a(bc)",
      "ab=ba",
      "aa=a"
    ],
    "en": [
      "Assuming an operation is associative, which manipulation is permitted?",
      "Only the grouping may be changed; changing the order requires a different axiom.",
      "\\((ab)c=a(bc)\\)",
      "\\(ab=ba\\)",
      "\\(aa=a\\)"
    ]
  },
  "pf-axioms.legacy-4": {
    "source": [
      "연산의 가환성이 결합법칙만으로 따라오지 않음을 보일 모형은?",
      "행렬 곱은 결합적이지만 일반적으로 AB≠BA이다.",
      "정사각행렬의 곱셈 (차수 2 이상)",
      "정수의 덧셈",
      "실수의 곱셈"
    ],
    "en": [
      "Which model shows that commutativity does not follow from associativity alone?",
      "Matrix multiplication is associative, but in general \\(AB\\ne BA\\).",
      "Multiplication of square matrices of size at least 2",
      "Addition of integers",
      "Multiplication of real numbers"
    ]
  },
  "pf-axioms.legacy-5": {
    "source": [
      "다른 공리들로부터 이미 증명되는 공리를 추가한다. 증명 가능한 명제의 집합은?",
      "새 공리를 사용하는 자리에 기존 증명을 넣을 수 있다.",
      "같다",
      "항상 작아진다",
      "반드시 커진다"
    ],
    "en": [
      "Suppose an axiom already provable from the other axioms is added. What happens to the set of provable statements?",
      "Every use of the new axiom can be replaced by its existing proof.",
      "It stays the same.",
      "It always becomes smaller.",
      "It necessarily becomes larger."
    ]
  },
  "pf-extrema.legacy-1": {
    "source": [
      "비어 있지 않은 유한 실수집합 S에 m∈S가 있다. m이 최댓값이려면?",
      "m 자신은 m과 같으므로 엄격 부등식을 요구할 수 없다.",
      "모든 x∈S에 대해 x≤m",
      "모든 x∈S에 대해 x<m",
      "일부 x∈S에 대해 x≤m"
    ],
    "en": [
      "Let \\(S\\) be a nonempty finite set of real numbers and \\(m\\in S\\). What condition makes \\(m\\) its greatest element?",
      "Since \\(m\\) itself equals \\(m\\), a strict inequality cannot be required.",
      "For every \\(x\\in S\\), \\(x\\le m\\).",
      "For every \\(x\\in S\\), \\(x<m\\).",
      "For some \\(x\\in S\\), \\(x\\le m\\)."
    ]
  },
  "pf-extrema.legacy-2": {
    "source": [
      "열린구간 (0,1)에서 최댓값 후보 x를 반박하는 더 큰 점은?",
      "x와 1 사이의 점은 여전히 구간 안에 있다.",
      "(x+1)/2",
      "x/2",
      "1"
    ],
    "en": [
      "Which larger point disproves a candidate \\(x\\) for the maximum of \\((0,1)\\)?",
      "A point between \\(x\\) and 1 is still in the interval.",
      "\\((x+1)/2\\)",
      "\\(x/2\\)",
      "1"
    ]
  },
  "pf-extrema.legacy-3": {
    "source": [
      "최댓값 존재를 직접 보이려면 상계를 찾는 것 외에 무엇을 보여야 하는가?",
      "최댓값은 집합의 원소인 상계다.",
      "그 상계가 집합에 속한다",
      "모든 상계가 집합에 속한다",
      "상계가 양수이다"
    ],
    "en": [
      "To prove directly that a greatest element exists, what must be shown besides finding an upper bound?",
      "A greatest element is an upper bound that is itself in the set.",
      "The upper bound belongs to the set.",
      "Every upper bound belongs to the set.",
      "The upper bound is positive."
    ]
  },
  "pf-extrema.legacy-4": {
    "source": [
      "실수 x,y에 대해 max(x,y)+min(x,y)의 값은?",
      "x≥y와 x<y 양쪽에서 같은 합을 얻는다.",
      "x+y",
      "2x",
      "2y"
    ],
    "en": [
      "For real \\(x,y\\), what is \\(\\max(x,y)+\\min(x,y)\\)?",
      "Both cases, \\(x\\ge y\\) and \\(x<y\\), give the same sum.",
      "\\(x+y\\)",
      "\\(2x\\)",
      "\\(2y\\)"
    ]
  },
  "pf-extrema.legacy-5": {
    "source": [
      "유한 그래프에서 최장 단순경로를 택하는 논리적 근거는 (정점이 하나 이상)?",
      "유한집합에는 최댓값이 존재한다.",
      "가능한 단순경로 길이가 비어 있지 않은 유한집합이다",
      "모든 그래프가 연결이다",
      "모든 경로가 같은 길이다"
    ],
    "en": [
      "What justifies choosing a longest simple path in a finite graph with at least one vertex?",
      "A nonempty finite set of numbers has a greatest element.",
      "The possible simple path lengths form a nonempty finite set.",
      "Every graph is connected.",
      "All paths have the same length."
    ]
  },
  "pf-construction.legacy-1": {
    "source": [
      "실수 a<b 사이에 유리수가 있다는 증명에서 n(b−a)>1로 잡는 이유는?",
      "길이가 1보다 큰 열린구간에는 정수가 하나 이상 있다.",
      "na와 nb 사이에 정수 k를 넣어 k/n을 얻기 위해",
      "a와 b 모두를 정수로 만들기 위해",
      "항상 n=1을 쓰기 위해"
    ],
    "en": [
      "In proving there is a rational number between real \\(a<b\\), why choose \\(n\\) so that \\(n(b-a)>1\\)?",
      "An open interval of length greater than 1 contains at least one integer.",
      "To find an integer \\(k\\) between \\(na\\) and \\(nb\\) and obtain \\(k/n\\)",
      "To make both \\(a,b\\) integers",
      "To always use \\(n=1\\)"
    ]
  },
  "pf-construction.legacy-2": {
    "source": [
      "서로 다른 두 무리수의 합이 유리수가 되는 예는?",
      "둘 다 무리수이며 합은 0이다.",
      "√2와 −√2",
      "1과 −1",
      "√2와 0"
    ],
    "en": [
      "Which two distinct irrational numbers have a rational sum?",
      "Both are irrational and their sum is 0.",
      "\\(\\sqrt2\\) and \\(-\\sqrt2\\)",
      "1 and −1",
      "\\(\\sqrt2\\) and 0"
    ]
  },
  "pf-construction.legacy-3": {
    "source": [
      "정수 a,b에 대해 ax+by=1인 증인을 만들었다. 즉시 따르는 것은?",
      "공약수는 1을 나누어야 한다.",
      "gcd(a,b)=1",
      "a=b",
      "a,b 중 하나는 1이다"
    ],
    "en": [
      "For integers \\(a,b\\), witnesses to \\(ax+by=1\\) have been constructed. What follows immediately?",
      "Every common divisor must divide 1.",
      "\\(\\gcd(a,b)=1\\)",
      "\\(a=b\\)",
      "One of \\(a,b\\) is 1."
    ]
  },
  "pf-construction.legacy-4": {
    "source": [
      "무한집합이면서 그 여집합도 무한인 자연수 부분집합의 예는?",
      "짝수와 홀수 양쪽에 무한히 많은 원소가 있다.",
      "짝수 자연수 전체",
      "자연수 전체",
      "공집합"
    ],
    "en": [
      "Which subset of the natural numbers is infinite and has an infinite complement?",
      "Both the even and odd natural numbers contain infinitely many elements.",
      "The set of all even natural numbers",
      "All natural numbers",
      "The empty set"
    ]
  },
  "pf-construction.legacy-5": {
    "source": [
      "실수의 두 비어 있지 않은 집합 A,B가 있다. A×B가 비어 있지 않음의 증인은?",
      "곱집합에는 각 집합에서 하나씩 고른 순서쌍이 속한다.",
      "a∈A와 b∈B를 골라 만든 (a,b)",
      "A와 B의 공통원소 하나",
      "항상 (0,0)"
    ],
    "en": [
      "Let \\(A,B\\) be nonempty sets of real numbers. What witnesses that \\(A\\times B\\) is nonempty?",
      "An ordered pair formed by choosing one element from each set belongs to the Cartesian product.",
      "Choose \\(a\\in A,\\ b\\in B\\) and form \\((a,b)\\).",
      "One common element of \\(A,B\\)",
      "Always \\((0,0)\\)"
    ]
  },
  "pf-forward.legacy-1": {
    "source": [
      "직접 증명에서 가정 a가 b를 나눈다는 사실로부터 앞으로 전개할 내용은?",
      "가정을 정의에 따라 쓸 수 있는 형태로 바꾼다.",
      "어떤 정수 k에 대해 b=ak",
      "항상 a=b",
      "a와 b가 소수다"
    ],
    "en": [
      "In a direct proof, what can be deduced from the hypothesis that \\(a\\) divides \\(b\\)?",
      "Rewrite the hypothesis in a usable form according to the definition.",
      "For some integer \\(k\\), \\(b=ak\\).",
      "Always \\(a=b\\).",
      "\\(a,b\\) are prime."
    ]
  },
  "pf-forward.legacy-2": {
    "source": [
      "목표가 S⊆T일 때 뒤로 분석해 얻는 소목표는?",
      "포함의 정의를 목표에 대입한다.",
      "임의의 x∈S에서 x∈T를 보인다",
      "임의의 x∈T에서 x∈S를 보인다",
      "S가 비어 있지 않음을 보인다"
    ],
    "en": [
      "When the goal is \\(S\\subseteq T\\), what subgoal is obtained by working backward?",
      "Apply the definition of inclusion to the goal.",
      "For arbitrary \\(x\\in S\\), show \\(x\\in T\\).",
      "For arbitrary \\(x\\in T\\), show \\(x\\in S\\).",
      "Show \\(S\\) is nonempty."
    ]
  },
  "pf-forward.legacy-3": {
    "source": [
      "실수의 등식 A=B를 증명하며 양쪽을 제곱해 A²=B²를 얻었다. 원래 목표로 돌아가려면?",
      "제곱은 부호를 잃는다.",
      "A,B의 부호가 같다는 등의 추가 근거",
      "한쪽이 실수라는 사실만",
      "두 식이 모두 0이 아니라는 사실만"
    ],
    "en": [
      "While trying to prove \\(A=B\\) for real quantities, we square both sides and obtain \\(A^2=B^2\\). What is needed to recover the original goal?",
      "Squaring loses sign information.",
      "An additional justification, such as \\(A,B\\) having the same sign",
      "Only the fact that one side is real",
      "Only the fact that both expressions are nonzero"
    ]
  },
  "pf-forward.legacy-4": {
    "source": [
      "목표 “n은 홀수”의 정의를 거꾸로 읽으면 어떤 증인을 찾으면 되는가?",
      "결론과 동치인 조건을 찾으면 뒤로 가는 추론이 정당하다.",
      "n=2k+1을 만족하는 정수 k",
      "n=2k를 만족하는 정수 k",
      "n보다 큰 정수 k"
    ],
    "en": [
      "Working backward from the definition of “\\(n\\) is odd,” what witness should be sought?",
      "Backward reasoning is justified when the condition found is equivalent to the conclusion.",
      "An integer \\(k\\) satisfying \\(n=2k+1\\)",
      "An integer \\(k\\) satisfying \\(n=2k\\)",
      "An integer \\(k>n\\)"
    ]
  },
  "pf-forward.legacy-5": {
    "source": [
      "A⇒B와 B⇒C를 이미 안다. C를 목표로 할 때 가정 A에서 쓸 수 있는 중간 명제는?",
      "두 함의를 같은 방향으로 이어 붙인다.",
      "B",
      "¬B",
      "C⇒A"
    ],
    "en": [
      "Suppose \\(A\\Rightarrow B\\) and \\(B\\Rightarrow C\\) are known. With \\(C\\) as the goal, what intermediate statement can be used starting from \\(A\\)?",
      "Chain the two implications in the same direction.",
      "\\(B\\)",
      "\\(\\neg B\\)",
      "\\(C\\Rightarrow A\\)"
    ]
  },
  "pf-specialize.legacy-1": {
    "source": [
      "모든 실수 x에 대해 f(x+1)=f(x)+1이다. x=0을 대입해 얻는 것은?",
      "특수화는 함수의 초깃값을 새로 가정하지 않는다.",
      "f(1)=f(0)+1",
      "f(0)=0",
      "f(1)=1"
    ],
    "en": [
      "Suppose \\(f(x+1)=f(x)+1\\) for every real \\(x\\). What follows by substituting \\(x=0\\)?",
      "Specialization does not introduce a new assumption about the initial value of the function.",
      "\\(f(1)=f(0)+1\\)",
      "\\(f(0)=0\\)",
      "\\(f(1)=1\\)"
    ]
  },
  "pf-specialize.legacy-2": {
    "source": [
      "임의의 x∈A에 대한 정리를 특정 t에 적용하기 전에 필요한 것은?",
      "정리에서 정한 대상의 범위를 확인한다.",
      "t∈A",
      "t가 A의 유일한 원소",
      "A가 유한"
    ],
    "en": [
      "Before applying a theorem for arbitrary \\(x\\in A\\) to a particular \\(t\\), what is needed?",
      "Check the domain specified in the theorem.",
      "\\(t\\in A\\)",
      "\\(t\\) is the unique element of \\(A\\).",
      "\\(A\\) is finite."
    ]
  },
  "pf-specialize.legacy-3": {
    "source": [
      "f(x+y)=f(x)+f(y)가 모든 실수 x,y에 성립한다. x=y=0에서 얻는 것은?",
      "f(0)=2f(0)에서 한 항을 소거한다.",
      "f(0)=0",
      "f(1)=1",
      "f(x)=x"
    ],
    "en": [
      "Suppose \\(f(x+y)=f(x)+f(y)\\) for all real \\(x,y\\). What follows from \\(x=y=0\\)?",
      "Cancel one term from \\(f(0)=2f(0)\\).",
      "\\(f(0)=0\\)",
      "\\(f(1)=1\\)",
      "\\(f(x)=x\\)"
    ]
  },
  "pf-specialize.legacy-4": {
    "source": [
      "모든 양의 실수 r에 대한 부등식에 r=1/n을 대입하려 한다. 어떤 n에서 바로 허용되는가?",
      "정리의 가정 r>0을 만족해야 한다.",
      "모든 양의 정수 n",
      "모든 정수 n",
      "n=0"
    ],
    "en": [
      "We want to substitute \\(r=1/n\\) into an inequality valid for every positive real \\(r\\). For which \\(n\\) is this immediately valid?",
      "The hypothesis \\(r>0\\) must hold.",
      "All positive integers \\(n\\)",
      "All integers \\(n\\)",
      "\\(n=0\\)"
    ]
  },
  "pf-specialize.legacy-5": {
    "source": [
      "모든 n≥1에 대해 P(n)을 알 때 하나의 사례를 얻는 올바른 특수화는?",
      "가정의 범위 밖으로 나가면 결론을 보장할 수 없다.",
      "P(2)",
      "P(0)",
      "모든 실수 x의 P(x)"
    ],
    "en": [
      "If \\(P(n)\\) is known for all \\(n\\ge1\\), which is a valid specialization?",
      "The conclusion is not guaranteed outside the domain of the hypothesis.",
      "\\(P(2)\\)",
      "\\(P(0)\\)",
      "\\(P(x)\\) for all real \\(x\\)"
    ]
  },
  "pf-choice.legacy-1": {
    "source": [
      "임의의 ε>0에 대응하는 양의 δ가 존재함을 보일 때 δ가 의존해도 되는 것은?",
      "양화 순서에 맞춰 증인을 선택한다.",
      "앞서 주어진 ε",
      "나중에 모든 경우를 다뤄야 하는 입력 x에 무조건 의존",
      "아직 정의하지 않은 정답"
    ],
    "en": [
      "When proving that a positive \\(\\delta\\) exists for every \\(\\varepsilon>0\\), on what may \\(\\delta\\) depend?",
      "Choose the witness according to the order of the quantifiers.",
      "The previously given \\(\\varepsilon\\)",
      "Without restriction, the later input \\(x\\) for which all cases must be covered",
      "An answer that has not yet been defined"
    ]
  },
  "pf-choice.legacy-2": {
    "source": [
      "모든 실수 x에서 성립함을 보이고자 한다. “임의의 x”를 고른 뒤 정당한 가정은?",
      "별도로 경우를 나누지 않는 한 x의 임의성을 유지한다.",
      "x가 실수라는 사실",
      "x=0",
      "x가 양수"
    ],
    "en": [
      "We want to prove a statement for every real \\(x\\). After choosing an arbitrary \\(x\\), what may legitimately be assumed?",
      "Unless cases are treated separately, preserve the arbitrariness of \\(x\\).",
      "\\(x\\) is real.",
      "\\(x=0\\).",
      "\\(x\\) is positive."
    ]
  },
  "pf-choice.legacy-3": {
    "source": [
      "모든 정수 n에 대해 n+m이 짝수인 정수 m을 선택하는 방법은?",
      "n+n=2n은 모든 정수 n에서 짝수다.",
      "m=n",
      "m=n+1",
      "m=2n+1이면 항상 된다"
    ],
    "en": [
      "For every integer \\(n\\), how can an integer \\(m\\) be chosen so that \\(n+m\\) is even?",
      "\\(n+n=2n\\) is even for every integer \\(n\\).",
      "\\(m=n\\)",
      "\\(m=n+1\\)",
      "\\(m=2n+1\\) always works."
    ]
  },
  "pf-choice.legacy-4": {
    "source": [
      "모든 실수 x에 대해 x보다 큰 정수 N을 고를 수 있게 해 주는 성질은?",
      "정수는 실수 안에서 위로 유계가 아니다.",
      "아르키메데스 성질",
      "유한집합의 최대 원리",
      "덧셈의 교환법칙만"
    ],
    "en": [
      "Which property allows us to choose an integer \\(N>x\\) for every real \\(x\\)?",
      "The integers are not bounded above in the real numbers.",
      "The Archimedean property",
      "The maximum principle for finite sets",
      "Only commutativity of addition"
    ]
  },
  "pf-choice.legacy-5": {
    "source": [
      "“모든 a∈A와 모든 b∈B에 대해 R(a,b)”를 직접 증명하려면?",
      "선택한 원소의 특수한 성질을 쓰지 않아야 전체에 적용된다.",
      "a,b를 각 집합에서 임의로 고른다",
      "유리하게 맞는 한 쌍만 고른다",
      "a=b로 고정한다"
    ],
    "en": [
      "How should one directly prove “For all \\(a\\in A\\) and all \\(b\\in B\\), \\(R(a,b)\\)”?",
      "The proof must not use special properties of the chosen elements if it is to apply to all of them.",
      "Choose arbitrary \\(a,b\\) from their respective sets.",
      "Choose only one pair that works favorably.",
      "Fix \\(a=b\\)."
    ]
  },
  "pf-review.legacy-1": {
    "source": [
      "결론까지 유도한 증명에 결론 자체가 가정으로 이미 쓰였다. 오류의 이름은?",
      "보이려던 내용을 근거로 써서 독립적인 정당화가 없다.",
      "순환논증",
      "대우 증명",
      "강한 귀납법"
    ],
    "en": [
      "A proof derives its conclusion but has already used that very conclusion as a hypothesis. What is the error called?",
      "It uses the claim to be proved as a premise, providing no independent justification.",
      "Circular reasoning",
      "Proof by contraposition",
      "Strong induction"
    ]
  },
  "pf-review.legacy-2": {
    "source": [
      "“모든 x에 대해 P(x)”를 점검할 때 예 100개가 모두 참이다. 일반적으로 얻은 것은?",
      "유한한 사례가 전체 범위를 모두 덮었는지 별도 확인해야 한다.",
      "사례 100개의 확인",
      "모든 x에 대한 증명",
      "정리의 부정"
    ],
    "en": [
      "While checking “For every \\(x\\), \\(P(x)\\),” we find 100 examples in which it holds. What has generally been established?",
      "One must separately check whether the finite collection of cases covers the entire domain.",
      "Verification of 100 cases",
      "A proof for all \\(x\\)",
      "The negation of the theorem"
    ]
  },
  "pf-review.legacy-3": {
    "source": [
      "P⇒Q에서 P가 거짓이라고 알았다. Q에 대해 결론 내릴 수 있는 것은?",
      "P가 거짓이면 Q의 두 진릿값 모두 함의와 양립한다.",
      "이 정보만으로 정할 수 없다",
      "반드시 거짓이다",
      "반드시 참이다"
    ],
    "en": [
      "Given \\(P\\Rightarrow Q\\) and that \\(P\\) is false, what can be concluded about \\(Q\\)?",
      "If \\(P\\) is false, both truth values of \\(Q\\) are compatible with the implication.",
      "Its truth value cannot be determined from this information alone.",
      "It must be false.",
      "It must be true."
    ]
  },
  "pf-review.legacy-4": {
    "source": [
      "문제에서 x+y와 xy만 주어졌다. x²+y²를 구할 때 유용한 중간 식은?",
      "구하고 싶은 식을 주어진 두 양으로 다시 쓴다.",
      "(x+y)²−2xy",
      "x+y−xy",
      "(xy)²−x−y"
    ],
    "en": [
      "Only \\(x+y\\) and \\(xy\\) are given. What intermediate expression is useful for finding \\(x^2+y^2\\)?",
      "Rewrite the desired expression in terms of the two given quantities.",
      "\\((x+y)^2-2xy\\)",
      "\\(x+y-xy\\)",
      "\\((xy)^2-x-y\\)"
    ]
  },
  "pf-review.legacy-5": {
    "source": [
      "정리의 가정 하나가 필요한지 시험하는 가장 직접적인 방법은?",
      "해당 조건을 빼면 정리가 실패하는지 분리해서 본다.",
      "나머지 가정은 모두 만족하나 결론이 깨지는 예를 찾는다",
      "모든 가정을 동시에 삭제한다",
      "결론을 가정한다"
    ],
    "en": [
      "What is the most direct way to test whether a hypothesis of a theorem is necessary?",
      "Isolate the condition to see whether the theorem fails when it is removed.",
      "Find an example satisfying all the other hypotheses but violating the conclusion.",
      "Remove all hypotheses at once.",
      "Assume the conclusion."
    ]
  },
  "pf-negate.legacy-1": {
    "source": [
      "“어떤 실수 x에 대해 모든 자연수 n이 n<x이다”의 부정은?",
      "각 양화사를 뒤집은 뒤 부등식을 부정한다.",
      "모든 실수 x에 대해 n≥x인 자연수 n이 있다",
      "어떤 실수 x에 대해 n≥x인 자연수 n이 있다",
      "모든 x,n에서 n≥x이다"
    ],
    "en": [
      "What is the negation of “There exists a real \\(x\\) such that every natural number \\(n\\) satisfies \\(n<x\\)”?",
      "Reverse each quantifier and negate the inequality.",
      "For every real \\(x\\), there exists a natural number \\(n\\ge x\\).",
      "For some real \\(x\\), there exists a natural number \\(n\\ge x\\).",
      "For all \\(x,n\\), \\(n\\ge x\\)."
    ]
  },
  "pf-negate.legacy-2": {
    "source": [
      "수열 aₙ이 L에 수렴한다는 정의를 부정할 때 가장 먼저 고르는 것은?",
      "수렴을 깨뜨리는 고정 오차 ε가 있고 꼬리마다 그 이상 벗어나는 항이 있어야 한다.",
      "양수 ε 하나",
      "모든 양수 ε",
      "정수 n 하나만"
    ],
    "en": [
      "When negating the definition that a sequence \\(a_n\\) converges to \\(L\\), what is chosen first?",
      "There must be a fixed positive error tolerance \\(\\varepsilon\\) and a term in every tail that deviates by at least that much.",
      "A single positive \\(\\varepsilon\\)",
      "Every positive \\(\\varepsilon\\)",
      "Only a single integer \\(n\\)"
    ]
  },
  "pf-negate.legacy-3": {
    "source": [
      "“정확히 하나의 x가 P(x)를 만족한다”의 부정은?",
      "존재 실패와 유일성 실패 두 가능성을 합쳐야 한다.",
      "만족하는 x가 없거나 둘 이상이다",
      "만족하는 x가 없다",
      "만족하는 x가 두 개뿐이다"
    ],
    "en": [
      "What is the negation of “Exactly one \\(x\\) satisfies \\(P(x)\\)”?",
      "Combine the two possibilities: failure of existence and failure of uniqueness.",
      "No \\(x\\) satisfies it, or at least two do.",
      "No \\(x\\) satisfies it.",
      "Exactly two \\(x\\) satisfy it."
    ]
  },
  "pf-negate.legacy-4": {
    "source": [
      "“모든 x에 대해 P(x)이면 Q(x)”의 부정에서 필요한 증인은?",
      "함의를 거짓으로 만드는 사례가 하나 필요하다.",
      "P가 참이고 Q가 거짓인 x",
      "P와 Q가 모두 참인 x",
      "P가 거짓인 x"
    ],
    "en": [
      "What witness is needed to negate “For every \\(x\\), if \\(P(x)\\), then \\(Q(x)\\)”?",
      "One case making the implication false is needed.",
      "An \\(x\\) for which \\(P\\) is true and \\(Q\\) is false",
      "An \\(x\\) for which both \\(P,Q\\) are true",
      "An \\(x\\) for which \\(P\\) is false"
    ]
  },
  "pf-negate.legacy-5": {
    "source": [
      "“각 y마다 x를 택할 수 있다”와 “모든 y에 통하는 x 하나가 있다” 중 더 강한 조건은?",
      "고정된 증인은 개별 선택으로도 쓸 수 있지만 역방향은 일반적으로 실패한다.",
      "모든 y에 통하는 x 하나가 있다",
      "각 y마다 선택할 수 있다",
      "언제나 동치이다"
    ],
    "en": [
      "Which is the stronger condition: “For each \\(y\\), one can choose an \\(x\\)” or “There is a single \\(x\\) that works for every \\(y\\)”?",
      "A fixed witness can be used for each individual choice, but the converse generally fails.",
      "There is a single \\(x\\) that works for every \\(y\\).",
      "One can choose an \\(x\\) for each \\(y\\).",
      "They are always equivalent."
    ]
  },
  "pf-edit.legacy-1": {
    "source": [
      "“임의의 a,b는 a<b 또는 b<a이다”라는 실수에 대한 문장을 고치는 방법은?",
      "양수에서도 두 입력이 같은 경우가 있다.",
      "a=b인 경우를 추가한다",
      "둘 다 양수라고만 제한한다",
      "부등호 방향만 교환한다"
    ],
    "en": [
      "How should the statement “For arbitrary real \\(a,b\\), either \\(a<b\\) or \\(b<a\\)” be corrected?",
      "Two positive inputs may also be equal.",
      "Include the case \\(a=b\\).",
      "Restrict both to be positive.",
      "Only reverse the inequalities."
    ]
  },
  "pf-edit.legacy-2": {
    "source": [
      "“함수 f는 전사이다”라는 주장에 명시해야 할 자료는?",
      "같은 대응식이라도 공역이 달라지면 전사 여부가 바뀐다.",
      "정의역과 공역",
      "기호 f의 글꼴",
      "그래프의 색"
    ],
    "en": [
      "What information must be specified when claiming that a function \\(f\\) is surjective?",
      "Even with the same assignment rule, surjectivity can change when the codomain changes.",
      "Its domain and codomain",
      "The font used for \\(f\\)",
      "The color of its graph"
    ]
  },
  "pf-edit.legacy-3": {
    "source": [
      "“나누면 x=1이다”라는 문장에서 x(x−1)=0의 두 해를 보존하는 수정은?",
      "0인 인수로 나누면 유효한 해가 사라진다.",
      "x=0인 경우를 먼저 분리한 뒤 x≠0에서 나눈다",
      "항상 양변을 x로 나눈다",
      "x=1만 최종 답으로 쓴다"
    ],
    "en": [
      "In solving \\(x(x-1)=0\\), which revision of “Dividing gives \\(x=1\\)” preserves both solutions?",
      "Dividing by a zero factor eliminates a valid solution.",
      "First separate the case \\(x=0\\), then divide in the case \\(x\\ne0\\).",
      "Always divide both sides by \\(x\\).",
      "Give only \\(x=1\\) as the final answer."
    ]
  },
  "pf-edit.legacy-4": {
    "source": [
      "“여기서 이것이 크므로 참이다”를 증명에 쓸 때 가장 중요한 개선은?",
      "어떤 근거가 어떤 결론을 보장하는지 독자가 확인할 수 있어야 한다.",
      "비교할 두 양과 필요한 부등식을 명시한다",
      "문장을 길게 늘인다",
      "결론을 한 번 더 쓴다"
    ],
    "en": [
      "What is the most important improvement to the phrase “This is true because this is larger here” in a proof?",
      "The reader must be able to verify which justification establishes which conclusion.",
      "Specify the two quantities being compared and the required inequality.",
      "Make the sentence longer.",
      "Repeat the conclusion."
    ]
  },
  "pf-edit.legacy-5": {
    "source": [
      "“모든 x에 대해 y가 존재한다”의 증명을 쓸 때 y=x+1이라는 선택은 어디에 두는가?",
      "증인이 x에 의존한다는 순서를 글에도 보존한다.",
      "임의의 x를 정한 다음",
      "x를 도입하기 전 y를 고정하며",
      "결론 뒤에 정의 없이 생략하며"
    ],
    "en": [
      "In proving “For every \\(x\\), there exists \\(y\\),” where should the choice \\(y=x+1\\) be made?",
      "Preserve in the writing the order that shows the witness depends on \\(x\\).",
      "After choosing an arbitrary \\(x\\)",
      "Fix \\(y\\) before introducing \\(x\\).",
      "Omit its definition after the conclusion."
    ]
  },
  "lie.basic.sl": {
    "source": [
      "sl₄(ℂ)의 차원은?",
      "trace-zero 조건 하나를 부과한다."
    ],
    "en": [
      "What is the dimension of \\(\\mathfrak{sl}_4(\\mathbb C)\\)?",
      "The trace-zero condition imposes one linear constraint."
    ]
  },
  "lie.basic.center": {
    "source": [
      "glₙ(ℂ)의 중심은?",
      "모든 elementary matrix와 commute해야 한다.",
      "scalar matrices",
      "trace-zero matrices 전체",
      "strictly upper triangular matrices"
    ],
    "en": [
      "What is the center of \\(\\mathfrak{gl}_n(\\mathbb C)\\)?",
      "A central matrix must commute with every elementary matrix.",
      "Scalar matrices",
      "All trace-zero matrices",
      "Strictly upper triangular matrices"
    ]
  },
  "lie.basic.ideal": {
    "source": [
      "Lie ideal I⊆g의 조건은?",
      "quotient bracket을 well-defined하게 한다.",
      "[g,I]⊆I",
      "[I,I]=g",
      "I가 반드시 abelian"
    ],
    "en": [
      "What condition defines a Lie ideal \\(I\\subseteq\\mathfrak g\\)?",
      "It ensures that the quotient bracket is well-defined.",
      "\\([\\mathfrak g,I]\\subseteq I\\)",
      "\\([I,I]=\\mathfrak g\\)",
      "\\(I\\) must be abelian."
    ]
  },
  "lie.basic.adjoint": {
    "source": [
      "adjoint representation에서 ad_x(y)는?",
      "Jacobi identity로 representation이 된다.",
      "[x,y]",
      "[y,y]",
      "x+y"
    ],
    "en": [
      "In the adjoint representation, what is \\(\\operatorname{ad}_x(y)\\)?",
      "The Jacobi identity makes this a representation.",
      "\\([x,y]\\)",
      "\\([y,y]\\)",
      "\\(x+y\\)"
    ]
  },
  "lie.basic.trace": {
    "source": [
      "복소 행렬 A,B에 대해 tr([A,B])는?",
      "trace의 순환성이다."
    ],
    "en": [
      "For complex matrices \\(A,B\\), what is \\(\\operatorname{tr}([A,B])\\)?",
      "Use cyclicity of the trace."
    ]
  },
  "lie.basic.abelian": {
    "source": [
      "abelian Lie algebra의 bracket은?",
      "모든 쌍의 bracket이 0이다.",
      "항등적으로 0",
      "항상 identity",
      "항상 associative product"
    ],
    "en": [
      "What is the bracket of an abelian Lie algebra?",
      "The bracket of every pair is zero.",
      "Identically zero",
      "Always the identity",
      "Always an associative product"
    ]
  },
  "lie.basic.quot": {
    "source": [
      "Lie ideal I에 대한 g/I의 bracket은?",
      "ideal 조건으로 대표원 선택과 무관하다.",
      "[x+I,y+I]=[x,y]+I",
      "항상 정의할 수 없음",
      "항상 0"
    ],
    "en": [
      "What is the bracket on \\(\\mathfrak g/I\\) for a Lie ideal \\(I\\)?",
      "The ideal condition ensures independence of the choice of representatives.",
      "\\([x+I,y+I]=[x,y]+I\\)",
      "It is never well-defined.",
      "It is always zero."
    ]
  },
  "lie.solvable.derived": {
    "source": [
      "derived series의 다음 항은?",
      "solvability는 derived series의 소멸이다.",
      "g^(i+1)=[g^(i),g^(i)]",
      "[g,g^(i)] 항상",
      "g^(i)⊕g"
    ],
    "en": [
      "What is the next term of the derived series?",
      "Solvability means that the derived series eventually vanishes.",
      "\\(\\mathfrak g^{(i+1)}=[\\mathfrak g^{(i)},\\mathfrak g^{(i)}]\\)",
      "Always \\([\\mathfrak g,\\mathfrak g^{(i)}]\\)",
      "\\(\\mathfrak g^{(i)}\\oplus\\mathfrak g\\)"
    ]
  },
  "lie.solvable.lower": {
    "source": [
      "lower central series의 다음 항은?",
      "nilpotence를 정의하는 series이다.",
      "γ_(i+1)=[g,γ_i]",
      "[γ_i,γ_i] 항상",
      "γ_i+g"
    ],
    "en": [
      "What is the next term of the lower central series?",
      "This series defines nilpotence.",
      "\\(\\gamma_{i+1}=[\\mathfrak g,\\gamma_i]\\)",
      "Always \\([\\gamma_i,\\gamma_i]\\)",
      "\\(\\gamma_i+\\mathfrak g\\)"
    ]
  },
  "lie.solvable.nilsol": {
    "source": [
      "nilpotent Lie algebra는?",
      "derived series가 lower central series에 포함된다.",
      "solvable이다",
      "반드시 semisimple",
      "반드시 abelian"
    ],
    "en": [
      "What is true of a nilpotent Lie algebra?",
      "The derived series is contained in the lower central series.",
      "It is solvable.",
      "It must be semisimple.",
      "It must be abelian."
    ]
  },
  "lie.solvable.engel": {
    "source": [
      "유한 차원 Lie algebra의 모든 ad_x가 nilpotent이면 Engel 정리에 따라?",
      "Engel theorem이다.",
      "g는 nilpotent",
      "g는 simple",
      "g는 semisimple"
    ],
    "en": [
      "If every \\(\\operatorname{ad}_x\\) of a finite-dimensional Lie algebra is nilpotent, what follows by Engel's theorem?",
      "This is Engel's theorem.",
      "\\(\\mathfrak g\\) is nilpotent.",
      "\\(\\mathfrak g\\) is simple.",
      "\\(\\mathfrak g\\) is semisimple."
    ]
  },
  "lie.solvable.lie": {
    "source": [
      "복소 유한 차원 solvable Lie algebra의 비영 유한 차원 representation에 대한 Lie 정리는?",
      "동시에 upper triangularize할 수 있다.",
      "공통 고유벡터가 존재",
      "모든 원소가 diagonalizable",
      "representation이 항상 faithful"
    ],
    "en": [
      "What does Lie's theorem assert about a nonzero finite-dimensional representation of a finite-dimensional solvable complex Lie algebra?",
      "The operators can be simultaneously upper triangularized.",
      "There exists a common eigenvector.",
      "Every element acts diagonalizably.",
      "The representation is always faithful."
    ]
  },
  "lie.solvable.heis": {
    "source": [
      "[x,y]=z, [x,z]=[y,z]=0인 3차원 Heisenberg Lie algebra의 nilpotency class는?",
      "[g,g]=span z이고 다음 bracket은 0이다."
    ],
    "en": [
      "What is the nilpotency class of the three-dimensional Heisenberg Lie algebra with \\([x,y]=z,\\ [x,z]=[y,z]=0\\)?",
      "\\([\\mathfrak g,\\mathfrak g]=\\operatorname{span}(z)\\), and the next bracket is zero."
    ]
  },
  "lie.solvable.deriveddim": {
    "source": [
      "[x,y]=z, [x,z]=[y,z]=0인 3차원 Heisenberg Lie algebra의 derived algebra 차원은?",
      "z만 생성된다."
    ],
    "en": [
      "What is the dimension of the derived algebra of the three-dimensional Heisenberg Lie algebra with \\([x,y]=z,\\ [x,z]=[y,z]=0\\)?",
      "It is generated by \\(z\\) alone."
    ]
  },
  "lie.solvable.two": {
    "source": [
      "[x,y]=y인 2차원 복소 Lie algebra는?",
      "derived series는 소멸하나 lower central series는 span y에서 멈춘다.",
      "solvable이지만 nilpotent가 아님",
      "nilpotent",
      "simple"
    ],
    "en": [
      "What is true of the two-dimensional complex Lie algebra with \\([x,y]=y\\)?",
      "The derived series vanishes, but the lower central series stabilizes at \\(\\operatorname{span}(y)\\).",
      "Solvable but not nilpotent",
      "Nilpotent",
      "Simple"
    ]
  },
  "lie.root.reflect": {
    "source": [
      "root α에 대한 reflection s_α(β)는?",
      "α에 수직인 hyperplane에 대한 reflection이다.",
      "β−2(β,α)/(α,α)·α",
      "β+α 항상",
      "−β 항상"
    ],
    "en": [
      "What is the reflection \\(s_\\alpha(\\beta)\\) associated to a root \\(\\alpha\\)?",
      "It is the reflection across the hyperplane perpendicular to \\(\\alpha\\).",
      "\\(\\beta-\\frac{2(\\beta,\\alpha)}{(\\alpha,\\alpha)}\\alpha\\)",
      "Always \\(\\beta+\\alpha\\)",
      "Always \\(-\\beta\\)"
    ]
  },
  "lie.root.weyl": {
    "source": [
      "Weyl group은 무엇으로 생성되는가?",
      "root system을 보존하는 reflection group이다.",
      "root reflections",
      "translations만",
      "모든 scalar maps"
    ],
    "en": [
      "What generates the Weyl group?",
      "It is a reflection group preserving the root system.",
      "Root reflections",
      "Only translations",
      "All scalar maps"
    ]
  },
  "lie.root.a1": {
    "source": [
      "root system A₁의 root 개수는?",
      "±α 두 개이다."
    ],
    "en": [
      "How many roots does the root system \\(A_1\\) have?",
      "There are two roots, \\(\\pm\\alpha\\)."
    ]
  },
  "lie.root.a2": {
    "source": [
      "root system A₂의 root 개수는?",
      "simple roots와 그 합 및 음수이다."
    ],
    "en": [
      "How many roots does the root system \\(A_2\\) have?",
      "The simple roots, their sum, and their negatives."
    ]
  },
  "lie.root.a3": {
    "source": [
      "root system A₃의 root 개수는?",
      "e_i−e_j (i≠j), 1≤i,j≤4이다."
    ],
    "en": [
      "How many roots does the root system \\(A_3\\) have?",
      "They are \\(e_i-e_j\\) for \\(i\\ne j\\), \\(1\\le i,j\\le4\\)."
    ]
  },
  "lie.root.b2": {
    "source": [
      "root system B₂의 root 개수는?",
      "±e_i 및 ±e₁±e₂이다."
    ],
    "en": [
      "How many roots does the root system \\(B_2\\) have?",
      "They are \\(\\pm e_i\\) and \\(\\pm e_1\\pm e_2\\)."
    ]
  },
  "lie.root.simple": {
    "source": [
      "rank r의 root system에서 simple roots의 개수는?",
      "simple roots는 root span의 기저이다.",
      "r",
      "2r 항상",
      "r² 항상"
    ],
    "en": [
      "How many simple roots are there in a root system of rank \\(r\\)?",
      "The simple roots form a basis of the span of the roots.",
      "\\(r\\)",
      "Always \\(2r\\)",
      "Always \\(r^2\\)"
    ]
  },
  "lie.root.positive": {
    "source": [
      "reduced root system에서 positive root와 negative root의 수는?",
      "α↦−α가 일대일 대응이다.",
      "같다",
      "positive가 항상 두 배",
      "negative가 항상 0"
    ],
    "en": [
      "How do the numbers of positive and negative roots compare in a reduced root system?",
      "The map \\(\\alpha\\mapsto-\\alpha\\) is a bijection.",
      "They are equal.",
      "There are always twice as many positive roots.",
      "There are always zero negative roots."
    ]
  },
  "lie.root.cartan": {
    "source": [
      "crystallographic root system에서 2(β,α)/(α,α)의 값은?",
      "crystallographic integrality 조건이다.",
      "정수",
      "항상 양수",
      "항상 0"
    ],
    "en": [
      "In a crystallographic root system, what kind of number is \\(2(\\beta,\\alpha)/(\\alpha,\\alpha)\\)?",
      "This is the crystallographic integrality condition.",
      "An integer",
      "Always positive",
      "Always zero"
    ]
  },
  "lie.root.w_a2": {
    "source": [
      "A₂의 Weyl group의 위수는?",
      "S₃와 동형이다."
    ],
    "en": [
      "What is the order of the Weyl group of \\(A_2\\)?",
      "It is isomorphic to \\(S_3\\)."
    ]
  },
  "lie.sl2.bracket": {
    "source": [
      "표준 sl₂ triple (e,f,h)에서 [e,f]는?",
      "표준 matrix units를 계산한다.",
      "h",
      "2h",
      "0"
    ],
    "en": [
      "For the standard \\(\\mathfrak{sl}_2\\)-triple \\((e,f,h)\\), what is \\([e,f]\\)?",
      "Compute using the standard matrix units.",
      "\\(h\\)",
      "\\(2h\\)",
      "0"
    ]
  },
  "lie.sl2.he": {
    "source": [
      "표준 sl₂ triple에서 [h,e]는?",
      "weight-raising operator의 관계이다.",
      "2e",
      "−2e",
      "e"
    ],
    "en": [
      "For the standard \\(\\mathfrak{sl}_2\\)-triple, what is \\([h,e]\\)?",
      "This is the relation for the weight-raising operator.",
      "\\(2e\\)",
      "\\(-2e\\)",
      "\\(e\\)"
    ]
  },
  "lie.sl2.hf": {
    "source": [
      "표준 sl₂ triple에서 [h,f]는?",
      "weight-lowering operator의 관계이다.",
      "−2f",
      "2f",
      "h"
    ],
    "en": [
      "For the standard \\(\\mathfrak{sl}_2\\)-triple, what is \\([h,f]\\)?",
      "This is the relation for the weight-lowering operator.",
      "\\(-2f\\)",
      "\\(2f\\)",
      "\\(h\\)"
    ]
  },
  "lie.sl2.dim": {
    "source": [
      "highest weight 5인 복소 sl₂ 기약 유한 차원 module의 차원은?",
      "highest weight n의 기약 차원은 n+1이다."
    ],
    "en": [
      "What is the dimension of the finite-dimensional irreducible complex \\(\\mathfrak{sl}_2\\)-module of highest weight 5?",
      "The irreducible module of highest weight \\(n\\) has dimension \\(n+1\\)."
    ]
  },
  "lie.sl2.weights": {
    "source": [
      "highest weight 3인 sl₂ 기약 module의 h-weight 집합은?",
      "2씩 감소한다."
    ],
    "en": [
      "What is the set of \\(h\\)-weights of the irreducible \\(\\mathfrak{sl}_2\\)-module of highest weight 3?",
      "The weights decrease in steps of 2."
    ]
  },
  "lie.sl2.trivial": {
    "source": [
      "highest weight 0인 sl₂ 기약 module은?",
      "e,f,h가 모두 0으로 작용한다.",
      "1차원 trivial module",
      "0차원 module",
      "2차원 standard module"
    ],
    "en": [
      "What is the irreducible \\(\\mathfrak{sl}_2\\)-module of highest weight 0?",
      "All of \\(e,f,h\\) act by zero.",
      "The one-dimensional trivial module",
      "The zero-dimensional module",
      "The two-dimensional standard module"
    ]
  },
  "lie.sl2.adjoint": {
    "source": [
      "sl₂의 adjoint representation의 highest weight는?",
      "e가 weight 2이고 highest weight vector이다."
    ],
    "en": [
      "What is the highest weight of the adjoint representation of \\(\\mathfrak{sl}_2\\)?",
      "\\(e\\) has weight 2 and is a highest-weight vector."
    ]
  },
  "lie.sl2.tensor": {
    "source": [
      "2차원 standard sl₂ module V의 V⊗V는 복소수 위에서?",
      "Sym²V⊕Λ²V이다.",
      "3차원 기약과 1차원 trivial의 직합",
      "4차원 기약",
      "2차원 기약 두 개"
    ],
    "en": [
      "For the two-dimensional standard \\(\\mathfrak{sl}_2\\)-module \\(V\\), how does \\(V\\otimes V\\) decompose over \\(\\mathbb C\\)?",
      "It is \\(\\operatorname{Sym}^2V\\oplus\\bigwedge^2 V\\).",
      "The direct sum of a three-dimensional irreducible and the one-dimensional trivial module",
      "A four-dimensional irreducible module",
      "Two two-dimensional irreducible modules"
    ]
  },
  "ant.integer.definition": {
    "source": [
      "algebraic integer의 정의는?",
      "integrality over ℤ이다.",
      "ℤ 계수 monic polynomial의 근",
      "ℚ 계수 polynomial의 근만",
      "모든 유리수"
    ],
    "en": [
      "What is the definition of an algebraic integer?",
      "This is integrality over \\(\\mathbb Z\\).",
      "A root of a monic polynomial with coefficients in \\(\\mathbb Z\\)",
      "Merely a root of a polynomial with coefficients in \\(\\mathbb Q\\)",
      "Every rational number"
    ]
  },
  "ant.integer.closure": {
    "source": [
      "algebraic integers의 합과 곱은?",
      "integral closure는 ring이다.",
      "다시 algebraic integers",
      "합만 항상 integral",
      "곱만 항상 integral"
    ],
    "en": [
      "What is true of sums and products of algebraic integers?",
      "The integral closure is a ring.",
      "They are again algebraic integers.",
      "Only sums are always integral.",
      "Only products are always integral."
    ]
  },
  "ant.integer.ring": {
    "source": [
      "quadratic field ℚ(√5)의 ring of integers는?",
      "squarefree d≡1 mod 4인 경우이다.",
      "ℤ[(1+√5)/2]",
      "ℤ[√5]",
      "ℚ[√5]"
    ],
    "en": [
      "What is the ring of integers of the quadratic field \\(\\mathbb Q(\\sqrt5)\\)?",
      "This is the case of squarefree \\(d\\equiv1\\pmod4\\).",
      "\\(\\mathbb Z[(1+\\sqrt5)/2]\\)",
      "\\(\\mathbb Z[\\sqrt5]\\)",
      "\\(\\mathbb Q[\\sqrt5]\\)"
    ]
  },
  "ant.integer.gauss": {
    "source": [
      "ℚ(i)의 ring of integers는?",
      "Gaussian integers이다.",
      "ℤ[i]",
      "ℤ[(1+i)/2]",
      "ℚ[i]"
    ],
    "en": [
      "What is the ring of integers of \\(\\mathbb Q(i)\\)?",
      "These are the Gaussian integers.",
      "\\(\\mathbb Z[i]\\)",
      "\\(\\mathbb Z[(1+i)/2]\\)",
      "\\(\\mathbb Q[i]\\)"
    ]
  },
  "ant.integer.normunit": {
    "source": [
      "number field K의 algebraic integer α가 unit일 필요충분조건은?",
      "monic minimal polynomial과 norm을 이용한다.",
      "N_K/ℚ(α)=±1",
      "N_K/ℚ(α)=0",
      "α가 유리수"
    ],
    "en": [
      "What is the necessary and sufficient condition for an algebraic integer \\(\\alpha\\) of a number field \\(K\\) to be a unit?",
      "Use the monic minimal polynomial and the norm.",
      "\\(N_{K/\\mathbb Q}(\\alpha)=\\pm1\\)",
      "\\(N_{K/\\mathbb Q}(\\alpha)=0\\)",
      "\\(\\alpha\\) is rational."
    ]
  },
  "ant.integer.rank": {
    "source": [
      "[K:ℚ]=5일 때 O_K의 ℤ-module rank는?",
      "integral basis의 크기는 extension degree이다."
    ],
    "en": [
      "If \\([K:\\mathbb Q]=5\\), what is the rank of \\(\\mathcal O_K\\) as a \\(\\mathbb Z\\)-module?",
      "The size of an integral basis is the extension degree."
    ]
  },
  "ant.integer.finite": {
    "source": [
      "number field의 ring of integers는?",
      "Noetherian, integrally closed, dimension 1이다.",
      "Dedekind domain",
      "항상 PID",
      "항상 field"
    ],
    "en": [
      "What is the ring of integers of a number field?",
      "It is Noetherian, integrally closed, and of dimension 1.",
      "A Dedekind domain",
      "Always a PID",
      "Always a field"
    ]
  },
  "ant.integer.rational": {
    "source": [
      "유리수 3/2가 algebraic integer인가?",
      "ℚ의 algebraic integers는 ℤ이다.",
      "아니다",
      "그렇다",
      "부호에 따라 달라진다"
    ],
    "en": [
      "Is the rational number \\(3/2\\) an algebraic integer?",
      "The algebraic integers in \\(\\mathbb Q\\) are precisely \\(\\mathbb Z\\).",
      "No",
      "Yes",
      "It depends on its sign."
    ]
  },
  "ant.norm.norm": {
    "source": [
      "ℚ(√2)에서 N(3+√2)는?",
      "(3+√2)(3−√2)=7이다."
    ],
    "en": [
      "In \\(\\mathbb Q(\\sqrt2)\\), what is \\(N(3+\\sqrt2)\\)?",
      "\\((3+\\sqrt2)(3-\\sqrt2)=7\\)."
    ]
  },
  "ant.norm.trace": {
    "source": [
      "ℚ(√3)에서 Tr(2−√3)는?",
      "켤레 둘의 합이다."
    ],
    "en": [
      "In \\(\\mathbb Q(\\sqrt3)\\), what is \\(\\operatorname{Tr}(2-\\sqrt3)\\)?",
      "It is the sum of the two conjugates."
    ]
  },
  "ant.norm.normi": {
    "source": [
      "ℚ(i)에서 N(2+3i)는?",
      "2²+3²=13이다."
    ],
    "en": [
      "In \\(\\mathbb Q(i)\\), what is \\(N(2+3i)\\)?",
      "\\(2^2+3^2=13\\)."
    ]
  },
  "ant.norm.tracei": {
    "source": [
      "ℚ(i)에서 Tr(−4+7i)는?",
      "실수부의 두 배이다."
    ],
    "en": [
      "In \\(\\mathbb Q(i)\\), what is \\(\\operatorname{Tr}(-4+7i)\\)?",
      "It is twice the real part."
    ]
  },
  "ant.norm.scalar": {
    "source": [
      "degree 3 number field에서 N(2)는?",
      "scalar multiplication의 determinant는 2³이다."
    ],
    "en": [
      "In a number field of degree 3, what is \\(N(2)\\)?",
      "The determinant of scalar multiplication by 2 is \\(2^3\\)."
    ]
  },
  "ant.norm.scalartrace": {
    "source": [
      "degree 4 number field에서 Tr(−3)는?",
      "−3I의 trace이다."
    ],
    "en": [
      "In a number field of degree 4, what is \\(\\operatorname{Tr}(-3)\\)?",
      "It is the trace of \\(-3I\\)."
    ]
  },
  "ant.norm.disc": {
    "source": [
      "ℚ(√5)의 field discriminant는?",
      "squarefree d≡1 mod 4이면 discriminant=d이다."
    ],
    "en": [
      "What is the field discriminant of \\(\\mathbb Q(\\sqrt5)\\)?",
      "For squarefree \\(d\\equiv1\\pmod4\\), the discriminant is \\(d\\)."
    ]
  },
  "ant.norm.disci": {
    "source": [
      "ℚ(i)의 field discriminant는?",
      "d=−1은 1 mod 4가 아니므로 4d이다."
    ],
    "en": [
      "What is the field discriminant of \\(\\mathbb Q(i)\\)?",
      "Since \\(d=-1\\) is not congruent to 1 modulo 4, the discriminant is \\(4d\\)."
    ]
  },
  "ant.norm.discbasis": {
    "source": [
      "ℚ(√2)의 basis {1,√2}의 discriminant는?",
      "trace pairing matrix diag(2,4)의 determinant이다."
    ],
    "en": [
      "What is the discriminant of the basis \\(\\{1,\\sqrt2\\}\\) of \\(\\mathbb Q(\\sqrt2)\\)?",
      "It is the determinant of the trace-pairing matrix \\(\\operatorname{diag}(2,4)\\)."
    ]
  },
  "ant.norm.mult": {
    "source": [
      "field norm의 성질은?",
      "multiplication maps의 determinant이다.",
      "N(ab)=N(a)N(b)",
      "N(a+b)=N(a)+N(b) 항상",
      "N(a)=Tr(a) 항상"
    ],
    "en": [
      "Which property does the field norm satisfy?",
      "The norm is the determinant of the multiplication map.",
      "\\(N(ab)=N(a)N(b)\\)",
      "Always \\(N(a+b)=N(a)+N(b)\\)",
      "Always \\(N(a)=\\operatorname{Tr}(a)\\)"
    ]
  },
  "ant.dedekind.factor": {
    "source": [
      "Dedekind domain의 모든 비영 proper ideal은?",
      "ideal factorization theorem이다.",
      "비영 prime ideals의 유일한 유한 곱",
      "항상 principal",
      "항상 prime"
    ],
    "en": [
      "What is true of every nonzero proper ideal of a Dedekind domain?",
      "This is the ideal factorization theorem.",
      "It is uniquely a finite product of nonzero prime ideals, up to order.",
      "It is always principal.",
      "It is always prime."
    ]
  },
  "ant.dedekind.invert": {
    "source": [
      "Dedekind domain의 비영 fractional ideal은?",
      "fractional ideals가 군을 이룬다.",
      "invertible",
      "항상 integral ideal",
      "항상 principal"
    ],
    "en": [
      "What is true of a nonzero fractional ideal of a Dedekind domain?",
      "The nonzero fractional ideals form a group.",
      "It is invertible.",
      "It is always an integral ideal.",
      "It is always principal."
    ]
  },
  "ant.dedekind.class": {
    "source": [
      "ideal class group이 trivial인 Dedekind domain은?",
      "모든 비영 ideal이 principal이다.",
      "PID",
      "항상 field",
      "항상 finite ring"
    ],
    "en": [
      "What is a Dedekind domain with trivial ideal class group?",
      "Every nonzero ideal is principal.",
      "A PID",
      "Always a field",
      "Always a finite ring"
    ]
  },
  "ant.dedekind.local": {
    "source": [
      "Dedekind domain을 비영 prime에서 localization하면?",
      "국소적으로 discrete valuation ring이다.",
      "DVR",
      "항상 field",
      "항상 영환"
    ],
    "en": [
      "What is the localization of a Dedekind domain at a nonzero prime ideal?",
      "Locally, it is a discrete valuation ring.",
      "A discrete valuation ring",
      "Always a field",
      "Always the zero ring"
    ]
  },
  "ant.dedekind.prime": {
    "source": [
      "maximal이 아닌 비영 prime이 Dedekind domain에 존재하는가?",
      "Krull dimension 1이다.",
      "존재하지 않는다",
      "항상 존재한다",
      "모든 prime이 그렇다"
    ],
    "en": [
      "Does a Dedekind domain have a nonzero prime ideal that is not maximal?",
      "Its Krull dimension is 1.",
      "No",
      "Yes, always",
      "Every prime ideal has this property."
    ]
  },
  "ant.dedekind.multiply": {
    "source": [
      "I=p²q, J=pq³ (p,q 서로 다른 prime ideals)일 때 IJ에서 p,q 지수는?",
      "ideal 곱에서 지수를 더한다."
    ],
    "en": [
      "Let \\(I=\\mathfrak p^2\\mathfrak q\\) and \\(J=\\mathfrak p\\mathfrak q^3\\), where \\(\\mathfrak p,\\mathfrak q\\) are distinct prime ideals. What are the exponents of \\(\\mathfrak p,\\mathfrak q\\) in \\(IJ\\)?",
      "Add the exponents when multiplying ideals."
    ]
  },
  "ant.dedekind.sum": {
    "source": [
      "서로 다른 prime ideals p,q에 대해 I=p²q, J=pq³일 때 I+J에서 p,q 지수는?",
      "ideal 합은 각 valuation의 최소값이다."
    ],
    "en": [
      "For distinct prime ideals \\(\\mathfrak p,\\mathfrak q\\), let \\(I=\\mathfrak p^2\\mathfrak q\\) and \\(J=\\mathfrak p\\mathfrak q^3\\). What are their respective exponents in \\(I+J\\)?",
      "The sum of ideals takes the minimum of each valuation."
    ]
  },
  "ant.dedekind.intersection": {
    "source": [
      "I=p²q, J=pq³의 I∩J에서 p,q 지수는?",
      "ideal 교집합은 각 valuation의 최대값이다."
    ],
    "en": [
      "For \\(I=\\mathfrak p^2\\mathfrak q\\) and \\(J=\\mathfrak p\\mathfrak q^3\\), what are the exponents of \\(\\mathfrak p,\\mathfrak q\\) in \\(I\\cap J\\)?",
      "The intersection of ideals takes the maximum of each valuation."
    ]
  },
  "ant.ramification.degree": {
    "source": [
      "number field extension L/K에서 prime p의 e_i,f_i에 대한 기본 등식은?",
      "ideal norm 또는 residue degree를 이용한다.",
      "Σ e_i f_i=[L:K]",
      "Σ e_i+f_i=[L:K]",
      "모든 e_i=f_i"
    ],
    "en": [
      "For an extension \\(L/K\\) of number fields, what is the fundamental identity for the ramification indices \\(e_i\\) and residue degrees \\(f_i\\) over a prime \\(\\mathfrak p\\)?",
      "Use ideal norms or residue degrees.",
      "\\(\\sum_i e_i f_i=[L:K]\\)",
      "\\(\\sum_i e_i+f_i=[L:K]\\)",
      "All \\(e_i=f_i\\)."
    ]
  },
  "ant.ramification.galois": {
    "source": [
      "finite Galois extension에서 p 위 prime들의 ramification indices와 residue degrees는?",
      "Galois group의 transitive action 때문이다.",
      "각각 서로 같다",
      "모두 반드시 1",
      "항상 서로 다르다"
    ],
    "en": [
      "In a finite Galois extension, how do the ramification indices and residue degrees of primes above \\(\\mathfrak p\\) compare?",
      "This follows from the transitive action of the Galois group.",
      "The ramification indices are all equal, and the residue degrees are all equal.",
      "They must all be 1.",
      "They are always distinct."
    ]
  },
  "ant.ramification.split": {
    "source": [
      "degree 4 extension에서 p가 완전히 split하면 p 위 prime 개수는?",
      "모든 e=f=1이다."
    ],
    "en": [
      "If \\(\\mathfrak p\\) splits completely in an extension of degree 4, how many primes lie above it?",
      "All ramification indices and residue degrees are 1."
    ]
  },
  "ant.ramification.inert": {
    "source": [
      "degree 3 extension에서 p가 inert라면 residue degree는?",
      "유일한 prime이고 e=1이다."
    ],
    "en": [
      "If \\(\\mathfrak p\\) is inert in an extension of degree 3, what is its residue degree?",
      "There is a unique prime above it, and \\(e=1\\)."
    ]
  },
  "ant.ramification.total": {
    "source": [
      "degree 5 extension에서 p가 totally ramified라면 ramification index는?",
      "유일한 prime이며 f=1이다."
    ],
    "en": [
      "If \\(\\mathfrak p\\) is totally ramified in an extension of degree 5, what is its ramification index?",
      "There is a unique prime above it, and \\(f=1\\)."
    ]
  },
  "ant.ramification.unram": {
    "source": [
      "prime p가 unramified라는 조건은?",
      "ramification index가 1인 조건이다.",
      "모든 e_i=1",
      "모든 f_i=1",
      "prime이 반드시 inert"
    ],
    "en": [
      "What is the condition for a prime \\(\\mathfrak p\\) to be unramified?",
      "Every ramification index must be 1.",
      "All \\(e_i=1\\).",
      "All \\(f_i=1\\).",
      "The prime must be inert."
    ]
  },
  "ant.ramification.quadratic": {
    "source": [
      "ℚ(i)에서 유리소수 5의 분해 유형은?",
      "5≡1 mod 4이고 5=(2+i)(2−i)이다.",
      "split",
      "inert",
      "ramified"
    ],
    "en": [
      "How does the rational prime 5 factor in \\(\\mathbb Q(i)\\)?",
      "\\(5\\equiv1\\pmod4\\) and \\(5=(2+i)(2-i)\\).",
      "It splits.",
      "It is inert.",
      "It ramifies."
    ]
  },
  "ant.ramification.two": {
    "source": [
      "ℚ(i)에서 유리소수 2의 분해 유형은?",
      "2=−i(1+i)²이다.",
      "ramified",
      "split into distinct primes",
      "inert"
    ],
    "en": [
      "How does the rational prime 2 factor in \\(\\mathbb Q(i)\\)?",
      "\\(2=-i(1+i)^2\\).",
      "It ramifies.",
      "It splits into distinct primes.",
      "It is inert."
    ]
  },
  "ant.padic.val": {
    "source": [
      "v₃(81/10)의 값은?",
      "81=3⁴이고 10은 3과 서로소이다."
    ],
    "en": [
      "What is \\(v_3(81/10)\\)?",
      "\\(81=3^4\\), and 10 is relatively prime to 3."
    ]
  },
  "ant.padic.valneg": {
    "source": [
      "v₂(3/32)의 값은?",
      "분모가 2⁵이다."
    ],
    "en": [
      "What is \\(v_2(3/32)\\)?",
      "The denominator is \\(2^5\\)."
    ]
  },
  "ant.padic.abs": {
    "source": [
      "5-adic absolute value ∣25∣₅는?",
      "정의는 p^(−v_p(x))이다."
    ],
    "en": [
      "What is the 5-adic absolute value \\(\\lvert25\\rvert_5\\)?",
      "The definition is \\(p^{-v_p(x)}\\)."
    ]
  },
  "ant.padic.ultra": {
    "source": [
      "p-adic norm의 ultrametric inequality는?",
      "v_p(x+y)≥min(v_p(x),v_p(y))이다.",
      "∣x+y∣ₚ≤max(∣x∣ₚ,∣y∣ₚ)",
      "∣x+y∣ₚ≥∣x∣ₚ+∣y∣ₚ 항상",
      "∣x+y∣ₚ=0 항상"
    ],
    "en": [
      "What is the ultrametric inequality for the \\(p\\)-adic absolute value?",
      "\\(v_p(x+y)\\ge\\min(v_p(x),v_p(y))\\).",
      "\\(\\lvert x+y\\rvert_p\\le\\max(\\lvert x\\rvert_p,\\lvert y\\rvert_p)\\)",
      "Always \\(\\lvert x+y\\rvert_p\\ge\\lvert x\\rvert_p+\\lvert y\\rvert_p\\)",
      "Always \\(\\lvert x+y\\rvert_p=0\\)"
    ]
  },
  "ant.padic.converge": {
    "source": [
      "ℚ₃에서 수열 3ⁿ의 극한은?",
      "norm 3⁻ⁿ이 0으로 간다."
    ],
    "en": [
      "What is the limit of the sequence \\(3^n\\) in \\(\\mathbb Q_3\\)?",
      "Its norm \\(3^{-n}\\) tends to zero."
    ]
  },
  "ant.padic.unit": {
    "source": [
      "ℤₚ에서 unit인 원소의 valuation은?",
      "maximal ideal pℤₚ 밖의 원소이다."
    ],
    "en": [
      "What is the valuation of a unit in \\(\\mathbb Z_p\\)?",
      "It lies outside the maximal ideal \\(p\\mathbb Z_p\\)."
    ]
  },
  "ant.padic.complete": {
    "source": [
      "ℚₚ는 어떤 norm에 대한 ℚ의 completion인가?",
      "p-adic metric의 완비화이다.",
      "p-adic absolute value",
      "일반 절댓값",
      "trivial norm"
    ],
    "en": [
      "With respect to which norm is \\(\\mathbb Q_p\\) the completion of \\(\\mathbb Q\\)?",
      "It is the completion with respect to the \\(p\\)-adic metric.",
      "The \\(p\\)-adic absolute value",
      "The usual absolute value",
      "The trivial norm"
    ]
  },
  "ant.padic.series": {
    "source": [
      "ℚ₅에서 Σ_(n≥0)5ⁿ의 합은?",
      "5ⁿ→0이므로 기하급수 합 1/(1−5)이다."
    ],
    "en": [
      "What is the sum of \\(\\sum_{n\\ge0}5^n\\) in \\(\\mathbb Q_5\\)?",
      "Since \\(5^n\\to0\\), the geometric series has sum \\(1/(1-5)\\)."
    ]
  },
  "ant.padic.residue": {
    "source": [
      "ℤ₇/7ℤ₇의 원소 수는?",
      "residue field는 F₇이다."
    ],
    "en": [
      "How many elements does \\(\\mathbb Z_7/7\\mathbb Z_7\\) have?",
      "The residue field is \\(\\mathbb F_7\\)."
    ]
  },
  "ant.padic.distance": {
    "source": [
      "v_p(x)≠v_p(y)인 비영 x,y에 대해 v_p(x+y)는?",
      "서로 다른 valuation이면 낮은 차수 항이 상쇄되지 않는다.",
      "min(v_p(x),v_p(y))",
      "max(v_p(x),v_p(y)) 항상",
      "두 값의 합"
    ],
    "en": [
      "For nonzero \\(x,y\\) with \\(v_p(x)\\ne v_p(y)\\), what is \\(v_p(x+y)\\)?",
      "When the valuations differ, the term of lower valuation cannot cancel.",
      "\\(\\min(v_p(x),v_p(y))\\)",
      "Always \\(\\max(v_p(x),v_p(y))\\)",
      "The sum of the two valuations"
    ]
  },
  "ra.riemann.darboux": {
    "source": [
      "bounded real f on [a,b]의 Riemann integrability 조건은?",
      "상합의 infimum과 하합의 supremum이 일치해야 한다.",
      "upper Darboux integral과 lower Darboux integral이 같음",
      "모든 upper sum이 0",
      "f가 반드시 differentiable"
    ],
    "en": [
      "What is the condition for a bounded real-valued function \\(f\\) on \\([a,b]\\) to be Riemann integrable?",
      "The infimum of the upper sums must equal the supremum of the lower sums.",
      "The upper and lower Darboux integrals are equal.",
      "All upper sums are zero.",
      "\\(f\\) must be differentiable."
    ]
  },
  "ra.riemann.refine": {
    "source": [
      "partition을 refine하면 Darboux upper sum은?",
      "각 세분 구간의 supremum은 원래 구간의 supremum 이하이다.",
      "증가하지 않는다",
      "반드시 엄밀히 증가한다",
      "항상 0이 된다"
    ],
    "en": [
      "What happens to the upper Darboux sum when a partition is refined?",
      "The supremum over each refined subinterval is at most the supremum over the original subinterval.",
      "It does not increase.",
      "It must strictly increase.",
      "It always becomes zero."
    ]
  },
  "ra.riemann.lower": {
    "source": [
      "partition을 refine하면 Darboux lower sum은?",
      "각 세분 구간의 infimum은 원래 infimum 이상이다.",
      "감소하지 않는다",
      "반드시 감소한다",
      "항상 upper sum과 같다"
    ],
    "en": [
      "What happens to the lower Darboux sum when a partition is refined?",
      "The infimum over each refined subinterval is at least the original infimum.",
      "It does not decrease.",
      "It must decrease.",
      "It always equals the upper sum."
    ]
  },
  "ra.riemann.criterion": {
    "source": [
      "bounded f:[a,b]→ℝ가 Riemann integrable일 Lebesgue criterion은?",
      "유계 함수의 적분 가능성 판정이다.",
      "불연속점 집합이 Lebesgue null",
      "불연속점이 반드시 공집합",
      "f가 반드시 Lipschitz"
    ],
    "en": [
      "What is Lebesgue's criterion for a bounded function \\(f:[a,b]\\to\\mathbb R\\) to be Riemann integrable?",
      "This is a criterion for integrability of bounded functions.",
      "Its set of discontinuities has Lebesgue measure zero.",
      "Its set of discontinuities must be empty.",
      "\\(f\\) must be Lipschitz."
    ]
  },
  "ra.riemann.dirichlet": {
    "source": [
      "[0,1]에서 유리수 indicator는 Riemann integrable인가?",
      "모든 비퇴화 소구간에서 sup=1, inf=0이다.",
      "아니다",
      "그렇다, 적분 0",
      "그렇다, 적분 1"
    ],
    "en": [
      "Is the indicator function of the rationals on \\([0,1]\\) Riemann integrable?",
      "On every nondegenerate subinterval, the supremum is 1 and the infimum is 0.",
      "No",
      "Yes, with integral 0",
      "Yes, with integral 1"
    ]
  },
  "ra.riemann.monotone": {
    "source": [
      "닫힌 유계 구간 위 유한 실수값 단조함수는?",
      "상하합 차이를 mesh와 전체 variation으로 제한한다.",
      "Riemann integrable",
      "반드시 연속",
      "반드시 differentiable"
    ],
    "en": [
      "What is true of a finite real-valued monotone function on a closed bounded interval?",
      "Bound the difference between the upper and lower sums by the mesh and the total variation.",
      "It is Riemann integrable.",
      "It must be continuous.",
      "It must be differentiable."
    ]
  },
  "ra.riemann.single": {
    "source": [
      "[0,1]에서 f(1/2)=7이고 나머지 점에서 f=0일 때 Riemann 적분은?",
      "한 점에서의 값은 적분에 영향을 주지 않는다."
    ],
    "en": [
      "On \\([0,1]\\), suppose \\(f(1/2)=7\\) and \\(f=0\\) elsewhere. What is its Riemann integral?",
      "The value at a single point does not affect the integral."
    ]
  },
  "ra.riemann.bound": {
    "source": [
      "[1,4]에서 integrable f가 2≤f≤5이면 ∫f의 가능한 범위는?",
      "구간 길이 3을 경계값에 곱한다.",
      "6 이상 15 이하",
      "2 이상 5 이하",
      "0 이상 3 이하"
    ],
    "en": [
      "If \\(f\\) is integrable on \\([1,4]\\) and \\(2\\le f\\le5\\), what is the possible range of \\(\\int f\\)?",
      "Multiply the bounds by the interval length 3.",
      "From 6 to 15, inclusive",
      "From 2 to 5, inclusive",
      "From 0 to 3, inclusive"
    ]
  },
  "ra.riemann.primitive": {
    "source": [
      "continuous f에 대해 F(x)=∫_a^x f(t)dt이면 내부점에서 F′(x)는?",
      "미적분학의 기본정리이다.",
      "f(x)",
      "f′(x) 항상",
      "0 항상"
    ],
    "en": [
      "For continuous \\(f\\), let \\(F(x)=\\int_a^x f(t)\\,dt\\). What is \\(F'(x)\\) at an interior point?",
      "This is the fundamental theorem of calculus.",
      "\\(f(x)\\)",
      "Always \\(f'(x)\\)",
      "Always 0"
    ]
  },
  "ra.riemann.poly": {
    "source": [
      "∫₀¹ (3x²+2x)dx의 값은?",
      "원시함수 x³+x²에 끝점을 대입한다."
    ],
    "en": [
      "Evaluate \\(\\int_0^1(3x^2+2x)\\,dx\\).",
      "Evaluate the antiderivative \\(x^3+x^2\\) at the endpoints."
    ]
  },
  "ra.metric.triangle": {
    "source": [
      "metric d가 만족해야 하는 triangle inequality는?",
      "metric의 공리이다.",
      "d(x,z)≤d(x,y)+d(y,z)",
      "d(x,z)=d(x,y)+d(y,z) 항상",
      "d(x,y)≤0 항상"
    ],
    "en": [
      "Which triangle inequality must a metric \\(d\\) satisfy?",
      "This is a metric axiom.",
      "\\(d(x,z)\\le d(x,y)+d(y,z)\\)",
      "Always \\(d(x,z)=d(x,y)+d(y,z)\\)",
      "Always \\(d(x,y)\\le0\\)"
    ]
  },
  "ra.metric.cauchy": {
    "source": [
      "complete metric space에서 모든 Cauchy sequence는?",
      "완비성의 정의이다.",
      "공간 안에서 수렴",
      "반드시 상수",
      "반드시 발산"
    ],
    "en": [
      "What is true of every Cauchy sequence in a complete metric space?",
      "This is the definition of completeness.",
      "It converges in the space.",
      "It must be constant.",
      "It must diverge."
    ]
  },
  "ra.metric.closed": {
    "source": [
      "complete metric space의 closed subset은 induced metric으로?",
      "Cauchy sequence의 극한이 closed subset에 남는다.",
      "complete",
      "반드시 compact",
      "반드시 finite"
    ],
    "en": [
      "What is true of a closed subset of a complete metric space with the induced metric?",
      "The limit of a Cauchy sequence remains in the closed subset.",
      "It is complete.",
      "It must be compact.",
      "It must be finite."
    ]
  },
  "ra.metric.compact": {
    "source": [
      "metric space의 compactness와 동치인 것은?",
      "거리공간의 표준 compactness 판정이다.",
      "complete이고 totally bounded",
      "bounded이기만 함",
      "complete이기만 함"
    ],
    "en": [
      "Which condition is equivalent to compactness of a metric space?",
      "This is the standard compactness criterion for metric spaces.",
      "Completeness and total boundedness",
      "Boundedness alone",
      "Completeness alone"
    ]
  },
  "ra.metric.discrete": {
    "source": [
      "무한 집합에 discrete metric을 주면?",
      "서로 다른 점의 거리가 1이라 finite 1/2-net이 없다.",
      "complete이고 bounded이지만 compact가 아님",
      "compact",
      "complete가 아님"
    ],
    "en": [
      "What happens when an infinite set is equipped with the discrete metric?",
      "Distinct points have distance 1, so there is no finite \\(1/2\\)-net.",
      "It is complete and bounded, but not compact.",
      "It is compact.",
      "It is not complete."
    ]
  },
  "ra.metric.distance": {
    "source": [
      "ℝ²에서 d₁((1,2),(4,−2))의 값은?",
      "Manhattan metric으로 3+4이다."
    ],
    "en": [
      "In \\(\\mathbb R^2\\), what is \\(d_1((1,2),(4,-2))\\)?",
      "The Manhattan metric gives \\(3+4\\)."
    ]
  },
  "ra.metric.contraction": {
    "source": [
      "비어 있지 않은 complete metric space의 contraction self-map은?",
      "Banach fixed point theorem이다.",
      "유일한 fixed point 존재",
      "fixed point가 반드시 무한히 많음",
      "fixed point 없음"
    ],
    "en": [
      "What is true of a contraction from a nonempty complete metric space to itself?",
      "This is the Banach fixed-point theorem.",
      "There exists a unique fixed point.",
      "There must be infinitely many fixed points.",
      "There is no fixed point."
    ]
  },
  "ra.metric.ball": {
    "source": [
      "metric space의 모든 open ball은?",
      "triangle inequality로 각 내부점 근처 작은 ball을 얻는다.",
      "open set",
      "항상 closed set",
      "항상 compact"
    ],
    "en": [
      "What is true of every open ball in a metric space?",
      "The triangle inequality gives a small ball around each point inside it.",
      "It is open.",
      "It is always closed.",
      "It is always compact."
    ]
  },
  "ra.metric.equiv": {
    "source": [
      "같은 위상을 유도하는 두 metric은?",
      "완비성은 일반적으로 위상 불변량이 아니다.",
      "수렴 수열은 같지만 Cauchy 수열은 다를 수 있음",
      "항상 같은 Cauchy 수열을 가짐",
      "반드시 metric 값도 동일"
    ],
    "en": [
      "What is true of two metrics inducing the same topology?",
      "Completeness is not a topological invariant in general.",
      "They have the same convergent sequences, but their Cauchy sequences may differ.",
      "They always have the same Cauchy sequences.",
      "Their metric values must be identical."
    ]
  },
  "ra.metric.counter": {
    "source": [
      "usual metric에서 (0,1)이 완비가 아닌 예는?",
      "첫 수열의 극한 0이 공간 밖에 있다.",
      "1/n (n≥2)",
      "상수 수열 1/2",
      "수렴 수열 1/2+1/(4n)"
    ],
    "en": [
      "Which example shows that \\((0,1)\\) with the usual metric is not complete?",
      "The first sequence has limit 0 outside the space.",
      "The sequence \\(1/n\\), \\(n\\ge2\\)",
      "The constant sequence \\(1/2\\)",
      "The convergent sequence \\(1/2+1/(4n)\\)"
    ]
  },
  "top.separation.t1": {
    "source": [
      "T₁ 공간에서 singleton은?",
      "T₁의 동치 조건이다.",
      "closed",
      "항상 open",
      "항상 dense"
    ],
    "en": [
      "In a \\(T_1\\) space, what is true of every singleton?",
      "This is an equivalent condition for the \\(T_1\\) axiom.",
      "It is closed.",
      "It is always open.",
      "It is always dense."
    ]
  },
  "top.separation.haus": {
    "source": [
      "Hausdorff 공간에서 서로 다른 두 점은?",
      "T₂ 정의이다.",
      "서로소 열린 근방으로 분리 가능",
      "같은 열린 근방만 가짐",
      "반드시 isolated"
    ],
    "en": [
      "In a Hausdorff space, what is true of any two distinct points?",
      "This is the definition of the \\(T_2\\) axiom.",
      "They can be separated by disjoint open neighborhoods.",
      "They have only the same open neighborhoods.",
      "They must be isolated."
    ]
  },
  "top.separation.regular": {
    "source": [
      "regular T₁ 공간의 분리 대상은?",
      "서로소 open neighborhoods를 요구한다.",
      "점과 그 점을 포함하지 않는 closed set",
      "서로 다른 점만",
      "임의의 두 open set"
    ],
    "en": [
      "Which objects can be separated in a regular \\(T_1\\) space?",
      "Disjoint open neighborhoods are required.",
      "A point and a closed set not containing it",
      "Only two distinct points",
      "Any two open sets"
    ]
  }
});
