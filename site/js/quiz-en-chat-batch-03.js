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
  }
});
