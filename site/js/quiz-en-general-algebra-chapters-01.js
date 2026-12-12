// Bilingual display content for the general-algebra chapter questions.
'use strict';
MA.quizEnglish.register({
  "ga01a.aluffi-s2-group-laws.q01": {
    "source": [
      "군의 항등원 \\(e\\)가 만족하는 조건은?",
      "항등원은 어느 쪽에 곱해도 모든 원소를 그대로 둔다.",
      "모든 \\(g\\)에 대해 \\(g^2=e\\)",
      "모든 \\(g\\)에 대해 \\(eg=ge=g\\)",
      "모든 \\(g\\)에 대해 \\(eg=e\\)"
    ],
    "en": [
      "Which condition must the identity \\(e\\) of a group satisfy?",
      "The identity leaves every element unchanged on both sides.",
      "\\(g^2=e\\) for all \\(g\\)",
      "\\(eg=ge=g\\) for all \\(g\\)",
      "\\(eg=e\\) for all \\(g\\)"
    ]
  },
  "ga01a.aluffi-s2-group-laws.q02": {
    "source": [
      "군에서 \\(ab=ac\\)이면 어떤 결론이 성립하는가?",
      "왼쪽에 \\(a^{-1}\\)을 곱하면 된다.",
      "\\(a=e\\)",
      "\\(b=c^{-1}\\)",
      "\\(b=c\\)"
    ],
    "en": [
      "In a group, what follows from \\(ab=ac\\)?",
      "Multiply on the left by \\(a^{-1}\\).",
      "\\(a=e\\)",
      "\\(b=c^{-1}\\)",
      "\\(b=c\\)"
    ]
  },
  "ga01a.aluffi-s2-group-laws.q03": {
    "source": [
      "덧셈군 \\(\\mathbb Z/18\\mathbb Z\\)에서 \\([12]\\)의 위수를 구하시오.",
      "최소 양의 \\(k\\)는 \\(18\\mid 12k\\)를 만족하므로 \\(k=3\\)이다."
    ],
    "en": [
      "Find the order of \\([12]\\) in the additive group \\(\\mathbb Z/18\\mathbb Z\\).",
      "The least positive \\(k\\) satisfying \\(18\\mid12k\\) is \\(3\\)."
    ]
  },
  "ga01a.aluffi-s2-homomorphisms.q01": {
    "source": [
      "군 준동형 \\(f:G\\to H\\)의 정의 조건은?",
      "곱을 보존하는 사상이 군 준동형이다.",
      "\\(f(xy)=f(y)f(x)\\)",
      "모든 \\(x\\)에 대해 \\(f(x)=x\\)",
      "\\(f(xy)=f(x)f(y)\\)"
    ],
    "en": [
      "What is the defining condition for a group homomorphism \\(f:G\\to H\\)?",
      "A group homomorphism preserves multiplication.",
      "\\(f(xy)=f(y)f(x)\\)",
      "\\(f(x)=x\\) for all \\(x\\)",
      "\\(f(xy)=f(x)f(y)\\)"
    ]
  },
  "ga01a.aluffi-s2-homomorphisms.q02": {
    "source": [
      "덧셈군 준동형 \\(f:\\mathbb Z/24\\mathbb Z\\to\\mathbb Z/24\\mathbb Z\\), \\(f([x])=[9x]\\)의 핵의 크기는?",
      "\\(24\\mid9x\\)이면 \\(8\\mid x\\)이므로 핵은 세 원소를 갖는다."
    ],
    "en": [
      "Find the size of the kernel of the additive homomorphism \\(f:\\mathbb Z/24\\mathbb Z\\to\\mathbb Z/24\\mathbb Z\\), \\(f([x])=[9x]\\).",
      "The condition \\(24\\mid9x\\) is equivalent to \\(8\\mid x\\), giving three kernel elements."
    ]
  },
  "ga01a.aluffi-s2-homomorphisms.q03": {
    "source": [
      "군 준동형 \\(f:G\\to H\\)에서 \\(f(a)=f(b)\\)와 동치인 조건은?",
      "\\(f(b^{-1}a)=f(b)^{-1}f(a)\\)이므로 이 원소가 항등원인지 확인하면 된다.",
      "\\(a,b\\in\\ker f\\)",
      "\\(b^{-1}a\\in\\ker f\\)",
      "\\(ab\\in\\ker f\\)"
    ],
    "en": [
      "For a group homomorphism \\(f:G\\to H\\), which condition is equivalent to \\(f(a)=f(b)\\)?",
      "Since \\(f(b^{-1}a)=f(b)^{-1}f(a)\\), equality holds precisely when this is the identity.",
      "\\(a,b\\in\\ker f\\)",
      "\\(b^{-1}a\\in\\ker f\\)",
      "\\(ab\\in\\ker f\\)"
    ]
  },
  "ga01a.aluffi-s2-actions.q01": {
    "source": [
      "군 \\(G\\)의 집합 \\(X\\) 위 왼쪽 작용에서 \\(g(hx)\\)는 무엇과 같은가?",
      "작용의 결합 조건은 \\(g(hx)=(gh)x\\)이다.",
      "\\((gh)x\\)",
      "\\((hg)x\\)",
      "\\(hx\\)"
    ],
    "en": [
      "In a left action of \\(G\\) on \\(X\\), what equals \\(g(hx)\\)?",
      "The action axiom is \\(g(hx)=(gh)x\\).",
      "\\((gh)x\\)",
      "\\((hg)x\\)",
      "\\(hx\\)"
    ]
  },
  "ga01a.aluffi-s2-actions.q02": {
    "source": [
      "\\(\\mathbb Z/15\\mathbb Z\\)가 \\(\\mathbb Z/15\\mathbb Z\\) 위에 \\([g]\\cdot[x]=[x+5g]\\)로 작용한다. \\([2]\\)의 궤도 크기는?",
      "가능한 값은 \\([2],[7],[12]\\)이다."
    ],
    "en": [
      "Let \\(\\mathbb Z/15\\mathbb Z\\) act on itself by \\([g]\\cdot[x]=[x+5g]\\). Find the orbit size of \\([2]\\).",
      "The possible values are \\([2],[7],[12]\\)."
    ]
  },
  "ga01a.aluffi-s2-actions.q03": {
    "source": [
      "군의 모든 작용에서 서로 다른 두 군 원소는 반드시 서로 다른 순열을 유도한다.",
      "비자명한 군의 자명한 작용에서는 모든 원소가 항등순열을 유도한다.",
      "참",
      "거짓"
    ],
    "en": [
      "In every group action, distinct group elements necessarily induce distinct permutations.",
      "In the trivial action of a nontrivial group, every element induces the identity permutation.",
      "True",
      "False"
    ]
  },
  "ga01a.aluffi-s4-conjugacy.q01": {
    "source": [
      "군 \\(G\\)에서 원소 \\(x\\)의 중심화군 \\(C_G(x)\\)는?",
      "중심화군은 \\(x\\)와 교환하는 모든 군 원소로 이루어진다.",
      "\\(\\{g\\in G:gx=xg\\}\\)",
      "\\(\\{g\\in G:g^2=x\\}\\)",
      "\\(\\{g\\in G:gx=e\\}\\)"
    ],
    "en": [
      "What is the centralizer \\(C_G(x)\\) of an element \\(x\\) in a group \\(G\\)?",
      "The centralizer consists of all group elements commuting with \\(x\\).",
      "\\(\\{g\\in G:gx=xg\\}\\)",
      "\\(\\{g\\in G:g^2=x\\}\\)",
      "\\(\\{g\\in G:gx=e\\}\\)"
    ]
  },
  "ga01a.aluffi-s4-conjugacy.q02": {
    "source": [
      "\\(S_5\\)에서 순열 \\((1\\ 2\\ 3\\ 4)\\)의 켤레류 크기는?",
      "고정점을 5가지로 고르고 남은 네 원소의 4-순환을 6가지로 고른다."
    ],
    "en": [
      "Find the size of the conjugacy class of \\((1\\ 2\\ 3\\ 4)\\) in \\(S_5\\).",
      "There are five choices for the fixed point and six four-cycles on the remaining elements."
    ]
  },
  "ga01a.aluffi-s4-conjugacy.q03": {
    "source": [
      "유한 군에서 켤레류의 크기가 1인 원소는 정확히 어느 집합에 속하는가?",
      "모든 \\(g\\)에 대해 \\(gxg^{-1}=x\\)인 조건은 중심의 정의와 같다.",
      "교환자 부분군",
      "항등원이 아닌 모든 원소",
      "중심"
    ],
    "en": [
      "In a finite group, which elements have conjugacy classes of size one?",
      "The condition \\(gxg^{-1}=x\\) for every \\(g\\) is precisely membership in the center.",
      "The commutator subgroup",
      "All nonidentity elements",
      "The center"
    ]
  },
  "ga01a.aluffi-s4-sylow.q01": {
    "source": [
      "위수가 \\(2^3\\cdot 7\\)인 군의 Sylow 2-부분군의 위수는?",
      "Sylow 2-부분군의 위수는 군의 위수를 나누는 최대 2의 거듭제곱이다.",
      "\\(7\\)",
      "\\(8\\)",
      "\\(2\\)"
    ],
    "en": [
      "What is the order of a Sylow 2-subgroup of a group of order \\(2^3\\cdot7\\)?",
      "Its order is the largest power of two dividing the group order.",
      "\\(7\\)",
      "\\(8\\)",
      "\\(2\\)"
    ]
  },
  "ga01a.aluffi-s4-sylow.q02": {
    "source": [
      "위수가 63인 군에서 Sylow 7-부분군의 개수는?",
      "개수는 9의 약수이며 7로 나눈 나머지가 1인 수는 1뿐이다."
    ],
    "en": [
      "How many Sylow 7-subgroups does a group of order 63 have?",
      "The number divides nine and is congruent to one modulo seven; only one qualifies."
    ]
  },
  "ga01a.aluffi-s4-sylow.q03": {
    "source": [
      "위수가 45인 군에 대해 Sylow 정리로 반드시 보장되는 것은?",
      "Sylow 5-부분군 개수는 9의 약수이면서 5로 나눈 나머지가 1이므로 1이다.",
      "정규인 위수 5의 부분군",
      "위수 25의 부분군",
      "군 전체가 순환군"
    ],
    "en": [
      "What do the Sylow theorems guarantee for a group of order 45?",
      "The number of Sylow 5-subgroups divides nine and is one modulo five, hence is one.",
      "A normal subgroup of order 5",
      "A subgroup of order 25",
      "The whole group is cyclic"
    ]
  },
  "ga01a.aluffi-s4-extensions.q01": {
    "source": [
      "반직접곱 \\(N\\rtimes H\\)를 구성할 때 필요한 작용은?",
      "\\(H\\)의 각 원소가 \\(N\\)의 자기동형을 유도해야 한다.",
      "\\(N\\to H\\) 전사",
      "\\(H\\to N\\) 임의 함수",
      "\\(H\\to\\operatorname{Aut}(N)\\) 준동형"
    ],
    "en": [
      "What action is needed to construct a semidirect product \\(N\\rtimes H\\)?",
      "Each element of \\(H\\) must induce an automorphism of \\(N\\).",
      "A surjection \\(N\\to H\\)",
      "An arbitrary function \\(H\\to N\\)",
      "A homomorphism \\(H\\to\\operatorname{Aut}(N)\\)"
    ]
  },
  "ga01a.aluffi-s4-extensions.q02": {
    "source": [
      "\\(C_4\\times C_{10}\\)에서 모든 원소의 위수 중 최댓값은?",
      "각 성분의 위수의 최소공배수가 곱군에서의 위수이며 최댓값은 20이다."
    ],
    "en": [
      "What is the maximum element order in \\(C_4\\times C_{10}\\)?",
      "The order is the least common multiple of the component orders, with maximum 20."
    ]
  },
  "ga01a.aluffi-s4-extensions.q03": {
    "source": [
      "모든 위수 16의 아벨군은 서로 동형이다.",
      "\\(C_{16}\\)에는 위수 16인 원소가 있지만 \\(C_4\\times C_4\\)에는 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "All abelian groups of order 16 are isomorphic.",
      "The group \\(C_{16}\\) has an element of order 16, whereas \\(C_4\\times C_4\\) does not.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s1-symmetry.q01": {
    "source": [
      "정삼각형의 대칭은 꼭짓점 집합에서 어떤 함수를 유도하는가?",
      "대칭은 가역적이며 꼭짓점을 꼭짓점으로 보내므로 전단사이다.",
      "전단사",
      "상수 함수",
      "항상 항등함수"
    ],
    "en": [
      "What kind of function does a symmetry of an equilateral triangle induce on its vertex set?",
      "A symmetry is invertible and maps vertices to vertices, so it induces a bijection.",
      "A bijection",
      "A constant function",
      "Always the identity function"
    ]
  },
  "ga01a.fraleigh-s1-symmetry.q02": {
    "source": [
      "정오각형을 보존하는 회전은 항등회전을 포함하여 몇 개인가?",
      "회전각은 \\(72^\\circ\\)의 다섯 배수 중 하나이다."
    ],
    "en": [
      "How many rotations preserve a regular pentagon, including the identity rotation?",
      "The rotation angle is one of five multiples of \\(72^\\circ\\)."
    ]
  },
  "ga01a.fraleigh-s1-symmetry.q03": {
    "source": [
      "정사각형의 한 대각선에 대한 반사를 연속 두 번 적용하면 무엇이 되는가?",
      "반사는 각 점을 대칭점으로 보낸 뒤 원래 점으로 되돌린다.",
      "90도 회전",
      "평행이동",
      "항등변환"
    ],
    "en": [
      "What results from applying reflection across a diagonal of a square twice?",
      "A reflection sends each point to its mirror image and then back.",
      "A quarter-turn",
      "A translation",
      "The identity transformation"
    ]
  },
  "ga01a.fraleigh-s1-modular-arithmetic.q01": {
    "source": [
      "정수 \\(a,b\\)가 11을 법으로 합동이라는 뜻은?",
      "두 정수의 차가 11의 배수일 때 합동이다.",
      "\\(a=b\\)",
      "\\(11\\mid(a-b)\\)",
      "\\(11\\mid(a+b)\\)"
    ],
    "en": [
      "What does it mean that integers \\(a,b\\) are congruent modulo 11?",
      "They are congruent when their difference is divisible by 11.",
      "\\(a=b\\)",
      "\\(11\\mid(a-b)\\)",
      "\\(11\\mid(a+b)\\)"
    ]
  },
  "ga01a.fraleigh-s1-modular-arithmetic.q02": {
    "source": [
      "\\(-37\\)의 8을 법으로 한 최소 음이 아닌 나머지는?",
      "\\(-37=8(-5)+3\\)이다."
    ],
    "en": [
      "Find the least nonnegative residue of \\(-37\\) modulo 8.",
      "We have \\(-37=8(-5)+3\\)."
    ]
  },
  "ga01a.fraleigh-s1-modular-arithmetic.q03": {
    "source": [
      "합동식 \\(4a\\equiv4b\\pmod{12}\\)이면 항상 \\(a\\equiv b\\pmod{12}\\)이다.",
      "\\(a=0,b=3\\)이면 왼쪽 합동은 성립하지만 오른쪽은 성립하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(4a\\equiv4b\\pmod{12}\\), then necessarily \\(a\\equiv b\\pmod{12}\\).",
      "Take \\(a=0,b=3\\); the first congruence holds but the second does not.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s1-number-operations.q01": {
    "source": [
      "정수의 덧셈에서 \\(a\\)와 더하여 0이 되는 원소는?",
      "\\(a+(-a)=0\\)이다.",
      "\\(a\\)",
      "\\(1-a\\)",
      "\\(-a\\)"
    ],
    "en": [
      "Under integer addition, which element added to \\(a\\) gives zero?",
      "We have \\(a+(-a)=0\\).",
      "\\(a\\)",
      "\\(1-a\\)",
      "\\(-a\\)"
    ]
  },
  "ga01a.fraleigh-s1-number-operations.q02": {
    "source": [
      "정수 \\(u,v\\)가 모두 홀수라면 \\(u+v\\)에 대해 반드시 성립하는 것은?",
      "두 홀수의 합은 \\(2(k+l+1)\\) 꼴이다.",
      "짝수이다.",
      "홀수이다.",
      "소수이다."
    ],
    "en": [
      "If integers \\(u,v\\) are both odd, what must hold for \\(u+v\\)?",
      "The sum of two odd integers has the form \\(2(k+l+1)\\).",
      "It is even.",
      "It is odd.",
      "It is prime."
    ]
  },
  "ga01a.fraleigh-s1-number-operations.q03": {
    "source": [
      "양의 정수 집합에서 뺄셈은 항상 양의 정수를 결과로 준다.",
      "예를 들어 \\(2-5=-3\\)은 양의 정수가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Subtraction of two positive integers always produces a positive integer.",
      "For instance, \\(2-5=-3\\) is not positive.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s2-closure.q01": {
    "source": [
      "집합 \\(S\\) 위 이항연산의 정의역과 공역은?",
      "두 원소의 순서쌍마다 \\(S\\)의 원소 하나가 정해져야 한다.",
      "\\(S\\to S\\)",
      "\\(S\\times S\\to S\\)",
      "\\(S\\to S\\times S\\)"
    ],
    "en": [
      "What are the domain and codomain of a binary operation on a set \\(S\\)?",
      "Each ordered pair of elements must determine one element of \\(S\\).",
      "\\(S\\to S\\)",
      "\\(S\\times S\\to S\\)",
      "\\(S\\to S\\times S\\)"
    ]
  },
  "ga01a.fraleigh-s2-closure.q02": {
    "source": [
      "정수 집합에서 어떤 식이 이항연산을 정의하는가?",
      "\\(a-2b\\)는 모든 정수 쌍에 대해 정수이다.",
      "\\(a*b=a/b\\)",
      "\\(a*b=\\sqrt{a+b}\\)",
      "\\(a*b=a-2b\\)"
    ],
    "en": [
      "Which formula defines a binary operation on the integers?",
      "The expression \\(a-2b\\) is an integer for every pair of integers.",
      "\\(a*b=a/b\\)",
      "\\(a*b=\\sqrt{a+b}\\)",
      "\\(a*b=a-2b\\)"
    ]
  },
  "ga01a.fraleigh-s2-closure.q03": {
    "source": [
      "정수 위 \\(a*b=2a+b-4\\)로 정의하자. \\((3*5)*2\\)의 값은?",
      "\\(3*5=7\\)이며 \\(7*2=12\\)이다."
    ],
    "en": [
      "Define \\(a*b=2a+b-4\\) on the integers. Evaluate \\((3*5)*2\\).",
      "We have \\(3*5=7\\) and \\(7*2=12\\)."
    ]
  },
  "ga01a.fraleigh-s2-associativity.q01": {
    "source": [
      "이항연산 \\(*\\)의 결합법칙을 나타내는 식은?",
      "결합법칙은 세 원소의 괄호 위치를 바꿔도 결과가 같음을 뜻한다.",
      "\\(a*b=b*a\\)",
      "\\(a*a=a\\)",
      "\\((a*b)*c=a*(b*c)\\)"
    ],
    "en": [
      "Which identity expresses associativity of a binary operation \\(*\\)?",
      "Associativity means that changing the parenthesization of three elements leaves the result unchanged.",
      "\\(a*b=b*a\\)",
      "\\(a*a=a\\)",
      "\\((a*b)*c=a*(b*c)\\)"
    ]
  },
  "ga01a.fraleigh-s2-associativity.q02": {
    "source": [
      "실수 위 \\(a*b=a+b+6\\)은 왜 결합법칙을 만족하는가?",
      "양쪽 괄호 표현 모두 \\(a+b+c+12\\)로 전개된다.",
      "두 괄호 표현이 항상 같다.",
      "모든 원소의 제곱이 0이다.",
      "\\(0\\)이 항등원이기 때문이다."
    ],
    "en": [
      "Why is the operation \\(a*b=a+b+6\\) on the reals associative?",
      "Both parenthesizations expand to \\(a+b+c+12\\).",
      "The two parenthesizations always agree.",
      "Every element squares to zero.",
      "Because \\(0\\) is an identity."
    ]
  },
  "ga01a.fraleigh-s2-associativity.q03": {
    "source": [
      "가환인 이항연산은 반드시 결합법칙을 만족한다.",
      "실수의 평균 연산에서 \\((0*0)*4=2\\)이지만 \\(0*(0*4)=1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every commutative binary operation is associative.",
      "For the averaging operation on the reals, \\((0*0)*4=2\\) but \\(0*(0*4)=1\\).",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s2-tables.q01": {
    "source": [
      "유한 집합의 연산표에서 행이 왼쪽 인수이고 열이 오른쪽 인수일 때, \\(a*b\\)는 어디에서 읽는가?",
      "정의된 순서대로 \\(a\\)행과 \\(b\\)열의 교차 칸을 읽는다.",
      "\\(a\\)행 \\(b\\)열",
      "\\(b\\)행 \\(a\\)열",
      "\\(a\\)행 \\(a\\)열"
    ],
    "en": [
      "In an operation table with left operands as rows and right operands as columns, where is \\(a*b\\) read?",
      "Read the entry at row \\(a\\) and column \\(b\\), in the specified order.",
      "Row \\(a\\), column \\(b\\)",
      "Row \\(b\\), column \\(a\\)",
      "Row \\(a\\), column \\(a\\)"
    ]
  },
  "ga01a.fraleigh-s2-tables.q02": {
    "source": [
      "\\(S=\\{0,1\\}\\) 위에서 정의 가능한 서로 다른 이항연산의 총수는?",
      "네 순서쌍 각각에 결과 두 가지를 독립적으로 고른다."
    ],
    "en": [
      "How many distinct binary operations can be defined on \\(S=\\{0,1\\}\\)?",
      "Each of the four ordered pairs has two independently chosen outputs."
    ]
  },
  "ga01a.fraleigh-s2-tables.q03": {
    "source": [
      "유한 집합의 연산표가 주대각선에 대해 대칭이다. 어떤 성질이 반드시 성립하는가?",
      "대각선 대칭은 \\(a*b=b*a\\)와 정확히 같다.",
      "결합법칙",
      "항등원의 존재",
      "가환법칙"
    ],
    "en": [
      "An operation table on a finite set is symmetric about its main diagonal. Which property must hold?",
      "Symmetry about the diagonal is exactly the condition \\(a*b=b*a\\).",
      "Associativity",
      "Existence of an identity",
      "Commutativity"
    ]
  },
  "ga01a.fraleigh-s3-isomorphism.q01": {
    "source": [
      "이항구조 사이의 동형사상이 되기 위한 조건은?",
      "전단사이면서 이항연산을 보존해야 한다.",
      "단사이기만 하면 됨",
      "원소 이름을 그대로 유지",
      "전단사이며 연산 보존"
    ],
    "en": [
      "What is required of an isomorphism between binary structures?",
      "It must be a bijection preserving the binary operation.",
      "Merely injective",
      "Preserving element names",
      "Bijective and operation-preserving"
    ]
  },
  "ga01a.fraleigh-s3-isomorphism.q02": {
    "source": [
      "동형사상 \\(f:(S,*)\\to(T,\\circ)\\)의 연산 보존 식은?",
      "먼저 연산하고 사상한 결과와 먼저 사상하고 연산한 결과가 같다.",
      "\\(f(a*b)=f(a)\\circ f(b)\\)",
      "\\(f(a*b)=f(b)\\)",
      "\\(f(a*b)=f(a)\\)"
    ],
    "en": [
      "Which equation expresses operation preservation by an isomorphism \\(f:(S,*)\\to(T,\\circ)\\)?",
      "Applying the map after the operation agrees with applying the operation after the map.",
      "\\(f(a*b)=f(a)\\circ f(b)\\)",
      "\\(f(a*b)=f(b)\\)",
      "\\(f(a*b)=f(a)\\)"
    ]
  },
  "ga01a.fraleigh-s3-isomorphism.q03": {
    "source": [
      "동형사상 \\(f:S\\to T\\)의 역함수에 대해 무엇이 성립하는가?",
      "전단사인 연산 보존 사상의 역함수도 연산을 보존한다.",
      "역함수는 연산을 반드시 뒤집는다.",
      "역함수도 동형사상이다.",
      "역함수는 단사일 수 없다."
    ],
    "en": [
      "What holds for the inverse of an isomorphism \\(f:S\\to T\\)?",
      "The inverse of a bijective operation-preserving map also preserves the operation.",
      "The inverse necessarily reverses the operation.",
      "The inverse is also an isomorphism.",
      "The inverse cannot be injective."
    ]
  },
  "ga01a.fraleigh-s3-transport.q01": {
    "source": [
      "동형인 두 유한 이항구조의 원소 수는 어떤 관계인가?",
      "동형사상은 전단사이므로 원소 수가 같다.",
      "서로 같다.",
      "항상 두 배 차이이다.",
      "한쪽만 유한하다."
    ],
    "en": [
      "How are the cardinalities of two isomorphic finite binary structures related?",
      "An isomorphism is bijective, so the cardinalities agree.",
      "They are equal.",
      "They always differ by a factor of two.",
      "Exactly one is finite."
    ]
  },
  "ga01a.fraleigh-s3-transport.q02": {
    "source": [
      "정수 위 \\(a*b=a+b+9\\)라 하자. \\(f(a)=a+9\\)는 보통 덧셈 구조로의 동형사상이다. \\(f(4*2)\\)는?",
      "\\(4*2=15\\)이고 \\(f(15)=24\\)이다."
    ],
    "en": [
      "Let \\(a*b=a+b+9\\) on the integers. The map \\(f(a)=a+9\\) is an isomorphism to ordinary addition. Find \\(f(4*2)\\).",
      "We have \\(4*2=15\\) and \\(f(15)=24\\)."
    ]
  },
  "ga01a.fraleigh-s3-transport.q03": {
    "source": [
      "양의 실수의 곱셈 구조에서 실수의 덧셈 구조로 가는 동형사상은?",
      "로그는 전단사이고 \\(\\log(xy)=\\log x+\\log y\\)이다.",
      "\\(x\\mapsto x^2\\)",
      "\\(x\\mapsto x+1\\)",
      "\\(x\\mapsto\\ln x\\)"
    ],
    "en": [
      "Which map is an isomorphism from the positive reals under multiplication to the reals under addition?",
      "The logarithm is bijective and satisfies \\(\\log(xy)=\\log x+\\log y\\).",
      "\\(x\\mapsto x^2\\)",
      "\\(x\\mapsto x+1\\)",
      "\\(x\\mapsto\\ln x\\)"
    ]
  },
  "ga01a.fraleigh-s3-invariants.q01": {
    "source": [
      "한 이항구조가 가환이면 그와 동형인 이항구조는 어떤 성질을 갖는가?",
      "동형사상으로 모든 두 원소의 교환 관계를 옮길 수 있다.",
      "원소가 반드시 하나이다.",
      "가환이다.",
      "항상 비가환이다."
    ],
    "en": [
      "If a binary structure is commutative, what property does every isomorphic structure have?",
      "An isomorphism transports the commutativity relation to every pair of elements.",
      "It necessarily has one element.",
      "It is commutative.",
      "It is always noncommutative."
    ]
  },
  "ga01a.fraleigh-s3-invariants.q02": {
    "source": [
      "\\(S=\\{0,1,2\\}\\)에서 \\(a*b=a\\)로 정한다. 이 이항구조의 자기동형사상은 몇 개인가?",
      "모든 전단사 \\(f\\)에 대해 \\(f(a*b)=f(a)=f(a)*f(b)\\)이므로 \\(3!=6\\)개이다."
    ],
    "en": [
      "On \\(S=\\{0,1,2\\}\\), define \\(a*b=a\\). How many automorphisms does this binary structure have?",
      "Every bijection \\(f\\) satisfies \\(f(a*b)=f(a)=f(a)*f(b)\\), giving \\(3!=6\\) automorphisms."
    ]
  },
  "ga01a.fraleigh-s3-invariants.q03": {
    "source": [
      "원소 수가 같은 두 유한 이항구조는 항상 동형이다.",
      "두 원소 집합의 왼쪽 사영 연산과 상수 연산은 각각 결과가 두 가지와 한 가지이므로 동형이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Any two finite binary structures with the same cardinality are isomorphic.",
      "On a two-element set, left projection has two possible outputs whereas a constant operation has only one, so they are not isomorphic.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s7-generation.q01": {
    "source": [
      "군 \\(G\\)에서 생성집합 \\(S\\)라는 말의 뜻은?",
      "\\(S\\)를 포함하는 가장 작은 부분군이 \\(G\\) 전체여야 한다.",
      "\\(\\langle S\\rangle=G\\)",
      "\\(S=G\\)만 가능",
      "\\(S\\)가 반드시 부분군"
    ],
    "en": [
      "What does it mean for \\(S\\) to be a generating set of a group \\(G\\)?",
      "The smallest subgroup containing \\(S\\) must be all of \\(G\\).",
      "\\(\\langle S\\rangle=G\\)",
      "Only \\(S=G\\) is possible",
      "\\(S\\) must itself be a subgroup"
    ]
  },
  "ga01a.fraleigh-s7-generation.q02": {
    "source": [
      "부분집합 \\(S\\)가 생성하는 부분군은 무엇으로 이루어지는가?",
      "\\(S\\)의 원소와 그 역원들의 모든 유한 곱으로 이루어지며 빈 곱은 항등원이다.",
      "두 원소의 곱만",
      "원소와 역원의 유한 곱",
      "\\(S\\)의 원소만"
    ],
    "en": [
      "What constitutes the subgroup generated by a subset \\(S\\)?",
      "It consists of all finite products of elements of \\(S\\) and their inverses, including the empty product.",
      "Only products of two elements",
      "Finite products of elements and their inverses",
      "Only elements of \\(S\\)"
    ]
  },
  "ga01a.fraleigh-s7-generation.q03": {
    "source": [
      "덧셈군 \\(\\mathbb Z/42\\mathbb Z\\)에서 \\([14],[21]\\)이 생성하는 부분군의 위수는?",
      "생성 부분군은 7의 배수인 잉여류 전체이며 원소가 6개이다."
    ],
    "en": [
      "Find the order of the subgroup generated by \\([14],[21]\\) in \\(\\mathbb Z/42\\mathbb Z\\).",
      "The generated subgroup consists of all multiples of seven modulo 42, giving six elements."
    ]
  },
  "ga01a.fraleigh-s7-cayley-arrows.q01": {
    "source": [
      "오른쪽 곱셈을 사용하는 Cayley 유향그래프에서 생성원 \\(s\\)로 표시한 간선의 도착점은?",
      "오른쪽 곱셈 규약에 따라 도착점은 \\(gs\\)이다.",
      "\\(g^{-1}s\\)",
      "\\(gs\\)",
      "\\(sg\\)"
    ],
    "en": [
      "In a Cayley digraph using right multiplication, where does the edge labeled \\(s\\) from \\(g\\) end?",
      "Under the right-multiplication convention, the endpoint is \\(gs\\).",
      "\\(g^{-1}s\\)",
      "\\(gs\\)",
      "\\(sg\\)"
    ]
  },
  "ga01a.fraleigh-s7-cayley-arrows.q02": {
    "source": [
      "\\(\\mathbb Z/13\\mathbb Z\\)의 Cayley 유향그래프에서 간선마다 \\([4]\\)를 더한다. \\([1]\\)에서 시작해 5개 간선을 따르면 어디에 도착하는가? 최소 음이 아닌 대표를 쓰시오.",
      "\\(1+5\\cdot4=21\\equiv8\\pmod{13}\\)이다."
    ],
    "en": [
      "In the Cayley digraph of \\(\\mathbb Z/13\\mathbb Z\\), every edge adds \\([4]\\). Starting at \\([1]\\), where do five edges lead? Give the least nonnegative representative.",
      "We have \\(1+5\\cdot4=21\\equiv8\\pmod{13}\\)."
    ]
  },
  "ga01a.fraleigh-s7-cayley-arrows.q03": {
    "source": [
      "유한 군의 Cayley 유향그래프에서 생성원 \\(s\\)에 해당하는 간선만 남겼다. 각 유향 순환의 길이는?",
      "\\(gs^k=g\\)인 최소 양의 \\(k\\)는 \\(s\\)의 위수이다.",
      "\\(s\\)의 위수",
      "군의 위수 항상",
      "생성집합의 크기"
    ],
    "en": [
      "In the Cayley digraph of a finite group, retain only edges labeled by a generator \\(s\\). What is the length of each directed cycle?",
      "The least positive \\(k\\) with \\(gs^k=g\\) is the order of \\(s\\).",
      "The order of \\(s\\)",
      "Always the group order",
      "The size of the generating set"
    ]
  },
  "ga01a.fraleigh-s7-connectivity.q01": {
    "source": [
      "생성집합으로 정의된 유한 군의 Cayley 유향그래프에서 항등원으로부터 모든 꼭짓점에 도달할 수 있는가?",
      "유한 군에서 각 생성원의 역원은 그 생성원의 음이 아닌 거듭제곱이므로 유향경로로 표현할 수 있다.",
      "아벨군에서만 가능하다.",
      "생성원이 하나일 때만 가능하다.",
      "항상 가능하다."
    ],
    "en": [
      "In a Cayley digraph of a finite group defined by a generating set, can every vertex be reached from the identity?",
      "In a finite group, each generator's inverse is a nonnegative power of that generator, so directed paths suffice.",
      "Only for abelian groups.",
      "Only with one generator.",
      "Yes, always."
    ]
  },
  "ga01a.fraleigh-s7-connectivity.q02": {
    "source": [
      "\\(\\mathbb Z/16\\mathbb Z\\)에서 \\([6]\\) 하나만을 간선 증가량으로 사용한 Cayley 유향그래프의 연결성분 수는?",
      "생성 부분군의 위수가 8이므로 잉여류에 대응하는 성분은 2개이다."
    ],
    "en": [
      "How many connected components does the Cayley digraph of \\(\\mathbb Z/16\\mathbb Z\\) have when the only edge increment is \\([6]\\)?",
      "The generated subgroup has order eight, so its cosets give two components."
    ]
  },
  "ga01a.fraleigh-s7-connectivity.q03": {
    "source": [
      "군 \\(G\\)가 두 원소 \\(a,b\\)로 생성되면 \\(a,ab\\)로도 생성된다.",
      "\\(b=a^{-1}(ab)\\)이므로 새 생성원으로 기존 생성원 모두를 표현할 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a group \\(G\\) is generated by \\(a,b\\), it is also generated by \\(a,ab\\).",
      "Since \\(b=a^{-1}(ab)\\), both original generators can be expressed in terms of the new ones.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s12-distance.q01": {
    "source": [
      "유클리드 평면의 등거리변환이 보존하는 양은?",
      "모든 두 점 사이의 거리를 보존한다.",
      "항상 각 점의 원점까지 거리",
      "모든 점의 좌표",
      "거리"
    ],
    "en": [
      "What quantity does an isometry of the Euclidean plane preserve?",
      "It preserves the distance between every pair of points.",
      "Always each point's distance to the origin",
      "Every point's coordinates",
      "Distance"
    ]
  },
  "ga01a.fraleigh-s12-distance.q02": {
    "source": [
      "평행이동 \\(T_v\\)의 역변환은?",
      "벡터 \\(v\\)를 더한 뒤 \\(-v\\)를 더하면 원래 점으로 돌아간다.",
      "\\(T_{-v}\\)",
      "\\(T_v\\) 항상",
      "\\(T_{2v}\\)"
    ],
    "en": [
      "What is the inverse of the translation \\(T_v\\)?",
      "Adding \\(v\\) and then \\(-v\\) returns each point to itself.",
      "\\(T_{-v}\\)",
      "Always \\(T_v\\)",
      "\\(T_{2v}\\)"
    ]
  },
  "ga01a.fraleigh-s12-distance.q03": {
    "source": [
      "원점 중심의 반시계방향 90도 회전으로 점 \\((5,-3)\\)을 옮긴 결과를 순서쌍으로 쓰시오.",
      "회전 공식은 \\((x,y)\\mapsto(-y,x)\\)이다."
    ],
    "en": [
      "Give the image of \\((5,-3)\\) under a counterclockwise rotation of 90 degrees about the origin.",
      "The rotation formula is \\((x,y)\\mapsto(-y,x)\\)."
    ]
  },
  "ga01a.fraleigh-s12-reflections.q01": {
    "source": [
      "직선 \\(\\ell\\)에 대한 반사가 점별로 고정하는 집합은?",
      "대칭축 위의 점과 그 점들만 반사에 의해 움직이지 않는다.",
      "\\(\\ell\\)",
      "\\(\\ell\\)에 수직인 모든 직선",
      "평면 전체"
    ],
    "en": [
      "What set is fixed pointwise by reflection across a line \\(\\ell\\)?",
      "Exactly the points on the reflecting line remain unchanged.",
      "\\(\\ell\\)",
      "All lines perpendicular to \\(\\ell\\)",
      "The entire plane"
    ]
  },
  "ga01a.fraleigh-s12-reflections.q02": {
    "source": [
      "먼저 \\(y=2\\)에 대해 반사하고 이어서 \\(y=7\\)에 대해 반사한다. 결과 평행이동 벡터를 쓰시오.",
      "\\(y\\mapsto4-y\\mapsto14-(4-y)=y+10\\)이다."
    ],
    "en": [
      "Reflect first across \\(y=2\\) and then across \\(y=7\\). Give the resulting translation vector.",
      "The vertical coordinate transforms as \\(y\\mapsto4-y\\mapsto14-(4-y)=y+10\\)."
    ]
  },
  "ga01a.fraleigh-s12-reflections.q03": {
    "source": [
      "서로 다른 두 직선이 한 점에서 만난다. 두 직선에 대한 반사를 차례대로 합성하면 어떤 등거리변환이 되는가?",
      "합성은 교점을 중심으로 두 직선 사이 유향각의 두 배만큼 회전한다.",
      "영이 아닌 평행이동",
      "한 직선에 대한 반사",
      "교점을 중심으로 한 회전"
    ],
    "en": [
      "Two distinct lines intersect at one point. What is the composition of reflections across the two lines?",
      "The composition rotates about the intersection by twice the directed angle between the lines.",
      "A nonzero translation",
      "A reflection across a line",
      "A rotation about the intersection"
    ]
  },
  "ga01a.fraleigh-s12-orientation.q01": {
    "source": [
      "평면 등거리변환 중 방향을 뒤집는 것은?",
      "직선 반사의 선형 부분은 행렬식이 -1이다.",
      "평행이동",
      "직선 반사",
      "회전"
    ],
    "en": [
      "Which plane isometry reverses orientation?",
      "The linear part of a line reflection has determinant minus one.",
      "A translation",
      "A line reflection",
      "A rotation"
    ]
  },
  "ga01a.fraleigh-s12-orientation.q02": {
    "source": [
      "원점 중심 회전 \\(R_\\alpha\\)와 \\(R_\\beta\\)의 합성은?",
      "같은 중심에 대한 회전각은 합성 시 더해진다.",
      "\\(R_{\\alpha\\beta}\\)",
      "\\(R_{\\alpha-\\beta}\\)",
      "\\(R_{\\alpha+\\beta}\\)"
    ],
    "en": [
      "What is the composition of rotations \\(R_\\alpha\\) and \\(R_\\beta\\) about the origin?",
      "Rotation angles about the same center add under composition.",
      "\\(R_{\\alpha\\beta}\\)",
      "\\(R_{\\alpha-\\beta}\\)",
      "\\(R_{\\alpha+\\beta}\\)"
    ]
  },
  "ga01a.fraleigh-s12-orientation.q03": {
    "source": [
      "방향을 보존하는 평면 등거리변환이 서로 다른 두 점을 고정하면 항등변환이다.",
      "영이 아닌 평행이동은 고정점이 없고 비항등 회전은 회전 중심만 고정한다.",
      "참",
      "거짓"
    ],
    "en": [
      "An orientation-preserving plane isometry fixing two distinct points is the identity.",
      "A nonzero translation fixes no points, and a nonidentity rotation fixes only its center.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s15-quotient-elements.q01": {
    "source": [
      "정규부분군 \\(N\\triangleleft G\\)에 대한 몫군 \\(G/N\\)의 항등원은?",
      "항등원의 잉여류 \\(eN\\)은 \\(N\\) 자체이다.",
      "\\(G\\)",
      "\\(\\{e\\}\\) 항상",
      "\\(N\\)"
    ],
    "en": [
      "What is the identity of the quotient group \\(G/N\\) for \\(N\\triangleleft G\\)?",
      "The coset of the identity, \\(eN\\), is \\(N\\) itself.",
      "\\(G\\)",
      "Always \\(\\{e\\}\\)",
      "\\(N\\)"
    ]
  },
  "ga01a.fraleigh-s15-quotient-elements.q02": {
    "source": [
      "정규부분군 \\(N\\triangleleft G\\)에 대해 \\(aN=bN\\)일 조건은?",
      "잉여류가 같을 필요충분조건은 \\(b^{-1}a\\in N\\)이다.",
      "\\(b^{-1}a\\in N\\)",
      "\\(a=b\\)",
      "\\(a,b\\notin N\\)"
    ],
    "en": [
      "For \\(N\\triangleleft G\\), what is the condition for \\(aN=bN\\)?",
      "The cosets are equal exactly when \\(b^{-1}a\\in N\\).",
      "\\(b^{-1}a\\in N\\)",
      "\\(a=b\\)",
      "\\(a,b\\notin N\\)"
    ]
  },
  "ga01a.fraleigh-s15-quotient-elements.q03": {
    "source": [
      "덧셈군 \\(\\mathbb Z/36\\mathbb Z\\)를 \\(\\langle[12]\\rangle\\)로 나눈 몫군의 위수는?",
      "부분군의 위수가 3이므로 몫군의 위수는 12이다."
    ],
    "en": [
      "Find the order of the quotient of \\(\\mathbb Z/36\\mathbb Z\\) by \\(\\langle[12]\\rangle\\).",
      "The subgroup has order three, so the quotient has order twelve."
    ]
  },
  "ga01a.fraleigh-s15-quotient-computations.q01": {
    "source": [
      "순환군의 몫군에 대해 항상 성립하는 것은?",
      "원래 군의 생성원의 상이 몫군 전체를 생성한다.",
      "순환군이다.",
      "반드시 자명군이다.",
      "항상 무한군이다."
    ],
    "en": [
      "What is always true of a quotient of a cyclic group?",
      "The image of a generator of the original group generates the quotient.",
      "It is cyclic.",
      "It is necessarily trivial.",
      "It is always infinite."
    ]
  },
  "ga01a.fraleigh-s15-quotient-computations.q02": {
    "source": [
      "\\(G=\\mathbb Z/30\\mathbb Z\\), \\(N=\\langle[10]\\rangle\\)이다. \\([4]+N\\)의 \\(G/N\\)에서의 위수는?",
      "\\(4k\\)가 10의 배수가 되는 최소 양의 \\(k\\)는 5이다."
    ],
    "en": [
      "Let \\(G=\\mathbb Z/30\\mathbb Z\\) and \\(N=\\langle[10]\\rangle\\). Find the order of \\([4]+N\\) in \\(G/N\\).",
      "The least positive \\(k\\) for which \\(4k\\) is divisible by ten is five."
    ]
  },
  "ga01a.fraleigh-s15-quotient-computations.q03": {
    "source": [
      "\\(G/N\\)이 아벨군일 때 모든 \\(a,b\\in G\\)에 대해 무엇이 반드시 성립하는가?",
      "\\(aNbN=bNaN\\)을 정리하면 교환자 \\(aba^{-1}b^{-1}\\)가 \\(N\\)에 속한다.",
      "\\(ab=ba\\)",
      "\\(a,b\\in N\\)",
      "\\(aba^{-1}b^{-1}\\in N\\)"
    ],
    "en": [
      "If \\(G/N\\) is abelian, what must hold for every \\(a,b\\in G\\)?",
      "Rearranging the equality \\(aNbN=bNaN\\) shows that \\(aba^{-1}b^{-1}\\) belongs to \\(N\\).",
      "\\(ab=ba\\)",
      "\\(a,b\\in N\\)",
      "\\(aba^{-1}b^{-1}\\in N\\)"
    ]
  },
  "ga01a.fraleigh-s15-simplicity.q01": {
    "source": [
      "비자명한 군이 단순군이라는 뜻은?",
      "정규부분군은 자명부분군과 군 자신뿐이어야 한다.",
      "모든 부분군이 정규이다.",
      "비자명한 진부분군 중 정규인 것이 없다.",
      "진부분군이 전혀 없다."
    ],
    "en": [
      "What does it mean for a nontrivial group to be simple?",
      "Its only normal subgroups are the trivial subgroup and the whole group.",
      "Every subgroup is normal.",
      "It has no nontrivial proper normal subgroup.",
      "It has no proper subgroups at all."
    ]
  },
  "ga01a.fraleigh-s15-simplicity.q02": {
    "source": [
      "유한 아벨군 \\(G\\)가 단순군일 필요충분조건은?",
      "모든 부분군이 정규이며, 비자명 원소가 전체를 생성해야 하므로 소수 위수의 순환군이다.",
      "\\(G\\)의 위수가 짝수",
      "\\(G\\)가 순환군이면 충분",
      "\\(G\\)의 위수가 소수"
    ],
    "en": [
      "When is a finite abelian group \\(G\\) simple?",
      "Every subgroup is normal, and every nonidentity element must generate the group, so it is cyclic of prime order.",
      "\\(G\\) has even order",
      "It suffices that \\(G\\) is cyclic",
      "\\(G\\) has prime order"
    ]
  },
  "ga01a.fraleigh-s15-simplicity.q03": {
    "source": [
      "유한 단순군 \\(G\\)에 지수가 2인 부분군 \\(H\\)가 존재하면 \\(G\\)의 위수는 2이다.",
      "지수 2인 부분군은 정규이고 진부분군이므로 단순성에 의해 자명부분군이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a finite simple group \\(G\\) has a subgroup \\(H\\) of index two, then \\(G\\) has order two.",
      "A subgroup of index two is normal and proper, so simplicity forces it to be trivial.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s18-ring-axioms.q01": {
    "source": [
      "환 \\(R\\)의 덧셈에 관하여 반드시 성립하는 것은?",
      "환의 덧셈 구조는 아벨군이어야 한다.",
      "\\((R,+)\\)는 순환군",
      "\\((R,+)\\)에는 역원이 없음",
      "\\((R,+)\\)는 아벨군"
    ],
    "en": [
      "What must hold for addition in a ring \\(R\\)?",
      "The additive structure of a ring must be an abelian group.",
      "\\((R,+)\\) is cyclic",
      "\\((R,+)\\) has no inverses",
      "\\((R,+)\\) is an abelian group"
    ]
  },
  "ga01a.fraleigh-s18-ring-axioms.q02": {
    "source": [
      "환의 왼쪽 분배법칙은 어느 식인가?",
      "왼쪽에서 곱하는 연산은 덧셈을 보존한다.",
      "\\(a(b+c)=ab+ac\\)",
      "\\(a(b+c)=ba+ca\\)",
      "\\(a(b+c)=ab+c\\)"
    ],
    "en": [
      "Which identity is the left distributive law in a ring?",
      "Left multiplication distributes over addition.",
      "\\(a(b+c)=ab+ac\\)",
      "\\(a(b+c)=ba+ca\\)",
      "\\(a(b+c)=ab+c\\)"
    ]
  },
  "ga01a.fraleigh-s18-ring-axioms.q03": {
    "source": [
      "환 \\(R\\)에서 모든 \\(a\\in R\\)에 대해 \\(a0\\)의 값은?",
      "\\(a0=a(0+0)=a0+a0\\)에서 덧셈 소거법칙을 적용한다.",
      "\\(-a\\)",
      "\\(0\\)",
      "\\(a\\)"
    ],
    "en": [
      "In a ring \\(R\\), what is \\(a0\\) for every \\(a\\in R\\)?",
      "Apply additive cancellation to \\(a0=a(0+0)=a0+a0\\).",
      "\\(-a\\)",
      "\\(0\\)",
      "\\(a\\)"
    ]
  },
  "ga01a.fraleigh-s18-units.q01": {
    "source": [
      "항등원 \\(1\\ne0\\)인 가환환에서 단원(unit)의 정의는?",
      "곱셈 역원을 갖는 원소를 단원이라 한다.",
      "어떤 \\(b\\)에 대해 \\(ab=1\\)인 \\(a\\)",
      "어떤 \\(b\\)에 대해 \\(a+b=0\\)인 \\(a\\)",
      "모든 \\(b\\)에 대해 \\(ab=0\\)인 \\(a\\)"
    ],
    "en": [
      "What is a unit in a commutative ring with identity \\(1\\ne0\\)?",
      "A unit is an element with a multiplicative inverse.",
      "An element \\(a\\) such that \\(ab=1\\) for some \\(b\\)",
      "An element \\(a\\) such that \\(a+b=0\\) for some \\(b\\)",
      "An element \\(a\\) such that \\(ab=0\\) for every \\(b\\)"
    ]
  },
  "ga01a.fraleigh-s18-units.q02": {
    "source": [
      "환 \\(\\mathbb Z/15\\mathbb Z\\)의 모든 단원을 최소 음이 아닌 대표들의 집합으로 쓰시오.",
      "15와 서로소인 잉여류만 곱셈 역원을 갖는다."
    ],
    "en": [
      "List all units of \\(\\mathbb Z/15\\mathbb Z\\) as a set of least nonnegative representatives.",
      "Exactly the residue classes relatively prime to 15 have multiplicative inverses."
    ]
  },
  "ga01a.fraleigh-s18-units.q03": {
    "source": [
      "단위원환에서 \\(x^2=0\\)이면 \\(1+x\\)는 단원이다.",
      "\\((1+x)(1-x)=(1-x)(1+x)=1-x^2=1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a ring with identity, if \\(x^2=0\\), then \\(1+x\\) is a unit.",
      "We have \\((1+x)(1-x)=(1-x)(1+x)=1-x^2=1\\).",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s18-fields.q01": {
    "source": [
      "다음 중 체인 것은?",
      "유리수에서는 0이 아닌 모든 수가 유리수인 역수를 갖는다.",
      "\\(\\mathbb Z/9\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "Which of the following is a field?",
      "Every nonzero rational number has a rational reciprocal.",
      "\\(\\mathbb Z/9\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "ga01a.fraleigh-s18-fields.q02": {
    "source": [
      "체 \\(\\mathbb Z/11\\mathbb Z\\)에서 \\([7]x=[9]\\)의 해를 최소 음이 아닌 정수 대표로 쓰시오.",
      "\\(7\\cdot6=42\\equiv9\\pmod{11}\\)이며 역원이 있어 해는 유일하다."
    ],
    "en": [
      "Solve \\([7]x=[9]\\) in the field \\(\\mathbb Z/11\\mathbb Z\\), giving the least nonnegative representative.",
      "We have \\(7\\cdot6=42\\equiv9\\pmod{11}\\), and invertibility gives uniqueness."
    ]
  },
  "ga01a.fraleigh-s18-fields.q03": {
    "source": [
      "체 \\(F\\)에서 영이 아닌 원소 전체 \\(F^\\times\\)는 곱셈에 대해 어떤 구조인가?",
      "곱셈이 가환이며 항등원과 모든 역원이 존재한다.",
      "아벨군",
      "덧셈에 대한 부분군",
      "항상 유한 순환군"
    ],
    "en": [
      "What structure does the set \\(F^\\times\\) of nonzero elements of a field \\(F\\) form under multiplication?",
      "Multiplication is commutative, and an identity and all inverses exist.",
      "An abelian group",
      "An additive subgroup",
      "Always a finite cyclic group"
    ]
  },
  "ga01a.fraleigh-s19-zero-divisors.q01": {
    "source": [
      "항등원 \\(1\\ne0\\)인 가환환에서 영인자란 무엇인가?",
      "영이 아닌 원소가 다른 영이 아닌 원소와 곱해 0이 되면 영인자이다.",
      "\\(a\\ne0\\)이고 어떤 \\(b\\ne0\\)에 대해 \\(ab=0\\)",
      "\\(a=0\\)만 해당",
      "\\(a\\)가 단원"
    ],
    "en": [
      "What is a zero divisor in a commutative ring with identity \\(1\\ne0\\)?",
      "A nonzero element is a zero divisor if it multiplies some other nonzero element to zero.",
      "\\(a\\ne0\\) and \\(ab=0\\) for some \\(b\\ne0\\)",
      "Only \\(a=0\\)",
      "\\(a\\) is a unit"
    ]
  },
  "ga01a.fraleigh-s19-zero-divisors.q02": {
    "source": [
      "\\(\\mathbb Z/18\\mathbb Z\\)의 영이 아닌 영인자의 개수를 구하시오.",
      "17개의 영이 아닌 잉여류 중 6개가 단원이므로 나머지 11개가 영인자이다."
    ],
    "en": [
      "Count the nonzero zero divisors in \\(\\mathbb Z/18\\mathbb Z\\).",
      "Of the 17 nonzero classes, six are units and the remaining eleven are zero divisors."
    ]
  },
  "ga01a.fraleigh-s19-zero-divisors.q03": {
    "source": [
      "항등원이 있는 가환환에서 단원 \\(u\\)와 원소 \\(v\\)가 \\(uv=0\\)을 만족하면?",
      "양변에 \\(u^{-1}\\)을 곱하면 \\(v=0\\)이다.",
      "\\(u=0\\)",
      "\\(v=u\\)",
      "\\(v=0\\)"
    ],
    "en": [
      "In a commutative ring with identity, suppose a unit \\(u\\) and an element \\(v\\) satisfy \\(uv=0\\). What follows?",
      "Multiplication by \\(u^{-1}\\) gives \\(v=0\\).",
      "\\(u=0\\)",
      "\\(v=u\\)",
      "\\(v=0\\)"
    ]
  },
  "ga01a.fraleigh-s19-domain-cancellation.q01": {
    "source": [
      "정역의 정의로 옳은 것은?",
      "정역은 \\(1\\ne0\\)인 가환환으로 영이 아닌 영인자가 없다.",
      "덧셈이 가환이 아닌 환",
      "영인자가 없는 비영 가환 단위원환",
      "모든 원소가 단원인 환"
    ],
    "en": [
      "Which is the definition of an integral domain?",
      "An integral domain is a commutative ring with \\(1\\ne0\\) and no nonzero zero divisors.",
      "A ring with noncommutative addition",
      "A nonzero commutative ring with identity and no nonzero zero divisors",
      "A ring in which every element is a unit"
    ]
  },
  "ga01a.fraleigh-s19-domain-cancellation.q02": {
    "source": [
      "정역에서 \\(a\\ne0\\)이고 \\(ab=ac\\)라면?",
      "\\(a(b-c)=0\\)이고 영인자가 없으므로 \\(b=c\\)이다.",
      "\\(a=1\\)",
      "\\(b=-c\\)",
      "\\(b=c\\)"
    ],
    "en": [
      "In an integral domain, suppose \\(a\\ne0\\) and \\(ab=ac\\). What follows?",
      "Since \\(a(b-c)=0\\) and there are no nonzero zero divisors, \\(b=c\\).",
      "\\(a=1\\)",
      "\\(b=-c\\)",
      "\\(b=c\\)"
    ]
  },
  "ga01a.fraleigh-s19-domain-cancellation.q03": {
    "source": [
      "모든 유한 정역은 체이다.",
      "영이 아닌 \\(a\\)에 대한 곱셈 사상 \\(x\\mapsto ax\\)는 소거법칙으로 단사이고 유한성으로 전사이므로 1의 원상이 존재한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every finite integral domain is a field.",
      "For nonzero \\(a\\), multiplication by \\(a\\) is injective by cancellation and surjective by finiteness, so 1 has a preimage.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s19-characteristic.q01": {
    "source": [
      "단위원환의 표수가 양의 정수 \\(m\\)이라는 뜻은?",
      "\\(m\\)은 \\(m\\cdot1=0\\)을 만족하는 최소 양의 정수이다.",
      "환의 전체 원소 수",
      "모든 단원의 위수의 합",
      "\\(m\\cdot1=0\\)인 최소 양의 정수"
    ],
    "en": [
      "What does it mean for a ring with identity to have positive characteristic \\(m\\)?",
      "The characteristic is the least positive integer \\(m\\) satisfying \\(m\\cdot1=0\\).",
      "The cardinality of the ring",
      "The sum of the orders of all units",
      "The least positive integer with \\(m\\cdot1=0\\)"
    ]
  },
  "ga01a.fraleigh-s19-characteristic.q02": {
    "source": [
      "단위원환 \\(\\mathbb Z/8\\mathbb Z\\times\\mathbb Z/12\\mathbb Z\\)의 표수를 구하시오.",
      "\\((1,1)\\)의 덧셈 위수는 8과 12의 최소공배수인 24이다."
    ],
    "en": [
      "Find the characteristic of the ring \\(\\mathbb Z/8\\mathbb Z\\times\\mathbb Z/12\\mathbb Z\\) with identity.",
      "The additive order of \\((1,1)\\) is the least common multiple of eight and twelve, namely 24."
    ]
  },
  "ga01a.fraleigh-s19-characteristic.q03": {
    "source": [
      "정역의 양의 표수가 소수여야 하는 이유는?",
      "합성수 \\(m=ab\\)가 표수이면 \\(a\\cdot1,b\\cdot1\\)이 영이 아니면서 곱이 0이 되어 모순이다.",
      "정역의 모든 원소는 단원이다.",
      "합성수 표수는 영인자를 만든다.",
      "모든 정역은 유한하다."
    ],
    "en": [
      "Why must a positive characteristic of an integral domain be prime?",
      "If a composite \\(m=ab\\) were the characteristic, then \\(a\\cdot1\\) and \\(b\\cdot1\\) would be nonzero with zero product, a contradiction.",
      "Every element of a domain is a unit.",
      "Composite characteristic would produce zero divisors.",
      "Every integral domain is finite."
    ]
  },
  "ga01a.fraleigh-s20-fermat.q01": {
    "source": [
      "소수 \\(p\\)와 \\(p\\nmid a\\)인 정수 \\(a\\)에 대한 Fermat 소정리의 형태는?",
      "영이 아닌 잉여류의 곱셈군에서 \\([a]\\)의 위수는 \\(p-1\\)을 나눈다.",
      "\\(a^{p-1}\\equiv0\\pmod p\\)",
      "\\(a^{p-1}\\equiv1\\pmod p\\)",
      "\\(a^p\\equiv1\\pmod p\\)"
    ],
    "en": [
      "Which is Fermat's little theorem for a prime \\(p\\) and integer \\(a\\) with \\(p\\nmid a\\)?",
      "The order of \\([a]\\) in the multiplicative group of nonzero residues divides \\(p-1\\).",
      "\\(a^{p-1}\\equiv0\\pmod p\\)",
      "\\(a^{p-1}\\equiv1\\pmod p\\)",
      "\\(a^p\\equiv1\\pmod p\\)"
    ]
  },
  "ga01a.fraleigh-s20-fermat.q02": {
    "source": [
      "\\(5^{123}\\)을 13으로 나눈 최소 음이 아닌 나머지는?",
      "\\(123\\equiv3\\pmod{12}\\)이므로 \\(5^{123}\\equiv5^3\\equiv8\\pmod{13}\\)이다."
    ],
    "en": [
      "Find the least nonnegative residue of \\(5^{123}\\) modulo 13.",
      "Since \\(123\\equiv3\\pmod{12}\\), we get \\(5^{123}\\equiv5^3\\equiv8\\pmod{13}\\)."
    ]
  },
  "ga01a.fraleigh-s20-fermat.q03": {
    "source": [
      "정수 \\(a\\)와 소수 \\(p\\)에 대해 조건 없이 \\(a^{p-1}\\equiv1\\pmod p\\)가 성립한다.",
      "\\(a=p=5\\)이면 왼쪽은 0과 합동이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every integer \\(a\\) and prime \\(p\\), \\(a^{p-1}\\equiv1\\pmod p\\) holds without further assumptions.",
      "For \\(a=p=5\\), the left side is congruent to zero.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s20-totient.q01": {
    "source": [
      "양의 정수 \\(n\\)에 대한 Euler 함수 \\(\\varphi(n)\\)의 정의는?",
      "\\(1\\)부터 \\(n\\)까지의 정수 중 \\(n\\)과 서로소인 정수를 센다.",
      "\\(n-1\\) 항상",
      "\\(n\\)의 양의 약수 수",
      "\\(\\#\\{k:1\\le k\\le n,\\ \\gcd(k,n)=1\\}\\)"
    ],
    "en": [
      "What does Euler's totient \\(\\varphi(n)\\) count for a positive integer \\(n\\)?",
      "It counts the integers from one through \\(n\\) that are relatively prime to \\(n\\).",
      "Always \\(n-1\\)",
      "The number of positive divisors of \\(n\\)",
      "\\(\\#\\{k:1\\le k\\le n,\\ \\gcd(k,n)=1\\}\\)"
    ]
  },
  "ga01a.fraleigh-s20-totient.q02": {
    "source": [
      "\\(\\varphi(72)\\)의 값을 구하시오.",
      "\\(72=2^3\\cdot3^2\\)이므로 \\(72(1-1/2)(1-1/3)=24\\)이다."
    ],
    "en": [
      "Compute \\(\\varphi(72)\\).",
      "Since \\(72=2^3\\cdot3^2\\), the totient is \\(72(1-1/2)(1-1/3)=24\\)."
    ]
  },
  "ga01a.fraleigh-s20-totient.q03": {
    "source": [
      "서로소인 양의 정수 \\(m,n\\)에 대해 \\(\\varphi(mn)\\)은?",
      "중국인의 나머지 정리로 가역 잉여류가 두 법의 가역 잉여류 쌍과 대응한다.",
      "\\(mn\\)",
      "\\(\\varphi(m)\\varphi(n)\\)",
      "\\(\\varphi(m)+\\varphi(n)\\)"
    ],
    "en": [
      "For relatively prime positive integers \\(m,n\\), what is \\(\\varphi(mn)\\)?",
      "The Chinese remainder theorem identifies units modulo \\(mn\\) with pairs of units modulo \\(m\\) and \\(n\\).",
      "\\(mn\\)",
      "\\(\\varphi(m)\\varphi(n)\\)",
      "\\(\\varphi(m)+\\varphi(n)\\)"
    ]
  },
  "ga01a.fraleigh-s20-euler-applications.q01": {
    "source": [
      "정수 \\(a\\)가 양의 정수 \\(n>1\\)과 서로소일 때 Euler 정리가 보장하는 합동식은?",
      "가역 잉여류의 곱셈군의 위수는 \\(\\varphi(n)\\)이다.",
      "\\(a^{\\varphi(n)}\\equiv1\\pmod n\\)",
      "\\(a^n\\equiv1\\pmod n\\)",
      "\\(a^{\\varphi(n)}\\equiv a\\pmod n\\)"
    ],
    "en": [
      "If an integer \\(a\\) is relatively prime to an integer \\(n>1\\), which congruence does Euler's theorem guarantee?",
      "The multiplicative group of units modulo \\(n\\) has order \\(\\varphi(n)\\).",
      "\\(a^{\\varphi(n)}\\equiv1\\pmod n\\)",
      "\\(a^n\\equiv1\\pmod n\\)",
      "\\(a^{\\varphi(n)}\\equiv a\\pmod n\\)"
    ]
  },
  "ga01a.fraleigh-s20-euler-applications.q02": {
    "source": [
      "\\(7^{85}\\)을 20으로 나눈 최소 음이 아닌 나머지는?",
      "\\(\\varphi(20)=8\\)이고 \\(85\\equiv5\\pmod8\\)이다. \\(7^2\\equiv9\\)와 \\(7^4\\equiv1\\)이므로 나머지는 7이다."
    ],
    "en": [
      "Find the least nonnegative residue of \\(7^{85}\\) modulo 20.",
      "We have \\(\\varphi(20)=8\\) and \\(85\\equiv5\\pmod8\\). Since \\(7^2\\equiv9\\) and \\(7^4\\equiv1\\), the residue is seven."
    ]
  },
  "ga01a.fraleigh-s20-euler-applications.q03": {
    "source": [
      "서로소인 정수 \\(a,n\\)에서 \\(n>1\\)이고 \\(a\\)의 법 \\(n\\)에서의 곱셈 위수를 \\(d\\)라 하자. 반드시 성립하는 것은?",
      "Lagrange 정리에 따라 원소의 위수는 가역 잉여류 군의 위수를 나눈다.",
      "\\(d=\\varphi(n)\\) 항상",
      "\\(d\\mid n\\) 항상",
      "\\(d\\mid\\varphi(n)\\)"
    ],
    "en": [
      "Let \\(a,n\\) be relatively prime integers with \\(n>1\\), and let \\(d\\) be the multiplicative order of \\(a\\) modulo \\(n\\). What necessarily holds?",
      "By Lagrange's theorem, the element order divides the order of the unit group.",
      "Always \\(d=\\varphi(n)\\)",
      "Always \\(d\\mid n\\)",
      "\\(d\\mid\\varphi(n)\\)"
    ]
  },
  "ga01a.fraleigh-s21-fraction-equivalence.q01": {
    "source": [
      "정역 \\(D\\)의 분수체를 구성할 때 \\(b,d\\ne0\\)인 순서쌍 \\((a,b),(c,d)\\)의 동치 조건은?",
      "분수의 교차 곱이 같을 때 같은 분수를 나타낸다.",
      "\\(ab=cd\\)",
      "\\(a=c\\) 항상",
      "\\(ad=bc\\)"
    ],
    "en": [
      "In constructing the field of fractions of an integral domain \\(D\\), when are pairs \\((a,b),(c,d)\\) with \\(b,d\\ne0\\) equivalent?",
      "The pairs represent the same fraction when their cross products are equal.",
      "\\(ab=cd\\)",
      "Always \\(a=c\\)",
      "\\(ad=bc\\)"
    ]
  },
  "ga01a.fraleigh-s21-fraction-equivalence.q02": {
    "source": [
      "분수체의 분수 \\(a/b\\)에서 분모 \\(b\\)에 대한 제한은?",
      "분모는 정역의 영이 아닌 원소여야 한다.",
      "\\(b\\ne0\\)",
      "\\(b\\)는 반드시 단원",
      "\\(b=a\\) 항상"
    ],
    "en": [
      "What restriction is imposed on the denominator \\(b\\) of a fraction \\(a/b\\) in the field of fractions?",
      "The denominator must be a nonzero element of the integral domain.",
      "\\(b\\ne0\\)",
      "\\(b\\) must be a unit",
      "Always \\(b=a\\)"
    ]
  },
  "ga01a.fraleigh-s21-fraction-equivalence.q03": {
    "source": [
      "\\(\\operatorname{Frac}(\\mathbb Z)\\)에서 \\((-18,24)\\)가 나타내는 분수를 기약분수로 쓰시오.",
      "분자와 분모를 6으로 나누면 \\(-3/4\\)이다."
    ],
    "en": [
      "Write the fraction represented by \\((-18,24)\\) in \\(\\operatorname{Frac}(\\mathbb Z)\\) in lowest terms.",
      "Dividing numerator and denominator by six gives \\(-3/4\\)."
    ]
  },
  "ga01a.fraleigh-s21-fraction-operations.q01": {
    "source": [
      "정역의 분수체에서 영이 아닌 분수 \\(a/b\\)의 곱셈 역원은?",
      "\\(a\\ne0\\)이므로 \\(b/a\\)가 정의되며 두 분수의 곱은 1이다.",
      "\\(b/a\\)",
      "\\(-a/b\\)",
      "\\(-b/a\\)"
    ],
    "en": [
      "What is the multiplicative inverse of a nonzero fraction \\(a/b\\) in the field of fractions of a domain?",
      "Since \\(a\\ne0\\), the fraction \\(b/a\\) is defined and their product is one.",
      "\\(b/a\\)",
      "\\(-a/b\\)",
      "\\(-b/a\\)"
    ]
  },
  "ga01a.fraleigh-s21-fraction-operations.q02": {
    "source": [
      "\\(\\operatorname{Frac}(\\mathbb Z)\\)에서 \\(2/9+5/12\\)의 값을 구하시오.",
      "공통분모 36을 사용하면 \\(8/36+15/36=23/36\\)이다."
    ],
    "en": [
      "Compute \\(2/9+5/12\\) in \\(\\operatorname{Frac}(\\mathbb Z)\\).",
      "Using denominator 36 gives \\(8/36+15/36=23/36\\)."
    ]
  },
  "ga01a.fraleigh-s21-fraction-operations.q03": {
    "source": [
      "정역 \\(D\\)의 분수체에서 \\(a/b=0\\)일 필요충분조건은?",
      "\\(a/b=0/1\\)의 동치 조건은 \\(a\\cdot1=b\\cdot0\\)이다.",
      "\\(b=1\\)",
      "\\(a=b\\)",
      "\\(a=0\\)"
    ],
    "en": [
      "In the field of fractions of a domain \\(D\\), when is \\(a/b=0\\)?",
      "The equivalence condition for \\(a/b=0/1\\) is \\(a\\cdot1=b\\cdot0\\).",
      "\\(b=1\\)",
      "\\(a=b\\)",
      "\\(a=0\\)"
    ]
  },
  "ga01a.fraleigh-s21-embedding.q01": {
    "source": [
      "정역 \\(D\\)에서 그 분수체로 가는 표준 매장 사상은?",
      "원소 \\(a\\)를 분수 \\(a/1\\)로 보내면 연산이 보존되고 단사이다.",
      "\\(a\\mapsto a/a\\)",
      "\\(a\\mapsto a/1\\)",
      "\\(a\\mapsto1/a\\)"
    ],
    "en": [
      "What is the canonical embedding of an integral domain \\(D\\) into its field of fractions?",
      "Sending \\(a\\) to \\(a/1\\) preserves the operations and is injective.",
      "\\(a\\mapsto a/a\\)",
      "\\(a\\mapsto a/1\\)",
      "\\(a\\mapsto1/a\\)"
    ]
  },
  "ga01a.fraleigh-s21-embedding.q02": {
    "source": [
      "정역 \\(D\\)가 이미 체라면 \\(\\operatorname{Frac}(D)\\)는 \\(D\\)와 어떤 관계인가?",
      "모든 분수 \\(a/b\\)는 \\(D\\)에서 \\(ab^{-1}\\)로 표현되므로 표준 매장이 전사이기도 하다.",
      "반드시 더 크다.",
      "분수체는 존재하지 않는다.",
      "동형이다."
    ],
    "en": [
      "If an integral domain \\(D\\) is already a field, how is \\(\\operatorname{Frac}(D)\\) related to \\(D\\)?",
      "Every fraction \\(a/b\\) equals \\(ab^{-1}\\) in \\(D\\), so the canonical embedding is also surjective.",
      "The fraction field is necessarily larger.",
      "The field of fractions does not exist.",
      "They are isomorphic."
    ]
  },
  "ga01a.fraleigh-s21-embedding.q03": {
    "source": [
      "정역 \\(D\\)의 분수체 \\(K\\)에서 \\(D\\)의 표준 매장 상을 포함하는 부분체는 \\(K\\)뿐이다.",
      "그 부분체는 \\(a/1\\)과 영이 아닌 \\(b/1\\)의 역원을 포함하므로 모든 분수 \\(a/b\\)를 포함한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The only subfield of the field of fractions \\(K\\) of a domain \\(D\\) containing the canonical image of \\(D\\) is \\(K\\) itself.",
      "Such a subfield contains \\(a/1\\) and the inverse of every nonzero \\(b/1\\), hence every fraction \\(a/b\\).",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s22-formal-polynomials.q01": {
    "source": [
      "환 \\(R\\) 위 다항식환 \\(R[x]\\)에서 다항식이 같다는 의미는?",
      "다항식은 형식적 계수열이므로 같은 차수의 모든 계수가 일치해야 한다.",
      "모든 대응 계수가 같다.",
      "상수항만 같다.",
      "차수가 같으면 충분하다."
    ],
    "en": [
      "What does equality of two polynomials in the polynomial ring \\(R[x]\\) mean?",
      "Polynomials are formal coefficient sequences, so all corresponding coefficients must agree.",
      "All corresponding coefficients are equal.",
      "Only their constant coefficients agree.",
      "Equal degree suffices."
    ]
  },
  "ga01a.fraleigh-s22-formal-polynomials.q02": {
    "source": [
      "영이 아닌 다항식의 선도계수란?",
      "가장 높은 차수의 영이 아닌 항의 계수를 뜻한다.",
      "계수들의 합",
      "최고차항의 계수",
      "상수항"
    ],
    "en": [
      "What is the leading coefficient of a nonzero polynomial?",
      "It is the coefficient of the nonzero term of highest degree.",
      "The sum of the coefficients",
      "The coefficient of the highest-degree term",
      "The constant coefficient"
    ]
  },
  "ga01a.fraleigh-s22-formal-polynomials.q03": {
    "source": [
      "\\((\\mathbb Z/7\\mathbb Z)[x]\\)에서 \\((3x^2+5x+1)(4x+2)\\)의 \\(x^2\\) 계수를 최소 음이 아닌 대표로 쓰시오.",
      "\\(3\\cdot2+5\\cdot4=26\\equiv5\\pmod7\\)이다."
    ],
    "en": [
      "Find the coefficient of \\(x^2\\) in \\((3x^2+5x+1)(4x+2)\\) over \\(\\mathbb Z/7\\mathbb Z\\), as a least nonnegative representative.",
      "We have \\(3\\cdot2+5\\cdot4=26\\equiv5\\pmod7\\)."
    ]
  },
  "ga01a.fraleigh-s22-degree.q01": {
    "source": [
      "정역 \\(D\\) 위 영이 아닌 다항식 \\(f,g\\in D[x]\\)에 대해 \\(\\deg(fg)\\)는?",
      "두 선도계수의 곱은 영이 아니므로 최고차항이 사라지지 않는다.",
      "\\(\\deg f\\deg g\\)",
      "\\(\\deg f+\\deg g\\)",
      "\\(\\max(\\deg f,\\deg g)\\)"
    ],
    "en": [
      "For nonzero polynomials \\(f,g\\in D[x]\\) over an integral domain \\(D\\), what is \\(\\deg(fg)\\)?",
      "The product of the two leading coefficients is nonzero, so the highest-degree term survives.",
      "\\(\\deg f\\deg g\\)",
      "\\(\\deg f+\\deg g\\)",
      "\\(\\max(\\deg f,\\deg g)\\)"
    ]
  },
  "ga01a.fraleigh-s22-degree.q02": {
    "source": [
      "\\((\\mathbb Z/6\\mathbb Z)[x]\\)에서 \\(f=2x^3+1\\), \\(g=3x^2+2\\)이다. \\(fg\\)의 차수를 구하시오.",
      "\\(x^5\\) 항의 계수는 0이며 \\(fg=4x^3+3x^2+2\\)이다."
    ],
    "en": [
      "In \\((\\mathbb Z/6\\mathbb Z)[x]\\), let \\(f=2x^3+1\\) and \\(g=3x^2+2\\). Find the degree of \\(fg\\).",
      "The coefficient of \\(x^5\\) vanishes, leaving \\(fg=4x^3+3x^2+2\\)."
    ]
  },
  "ga01a.fraleigh-s22-degree.q03": {
    "source": [
      "비영 가환 단위원환 \\(R\\)에서 \\(f\\in R[x]\\)가 최고차항 계수 1인 다항식이고 \\(g\\in R[x]\\)가 영이 아니면 \\(\\deg(fg)=\\deg f+\\deg g\\)이다.",
      "곱의 최고차항 계수는 \\(g\\)의 영이 아닌 선도계수와 같으므로 사라지지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a nonzero commutative ring with identity \\(R\\), if \\(f\\in R[x]\\) is monic and \\(g\\in R[x]\\) is nonzero, then \\(\\deg(fg)=\\deg f+\\deg g\\).",
      "The leading coefficient of the product is the nonzero leading coefficient of \\(g\\), so the highest-degree term survives.",
      "True",
      "False"
    ]
  },
  "ga01a.fraleigh-s22-evaluation-division.q01": {
    "source": [
      "가환환 \\(R\\)에서 다항식 \\(f(x)=a_0+a_1x+a_2x^2\\)의 \\(r\\in R\\)에서의 값은?",
      "부정원 \\(x\\)를 \\(r\\)로 바꾸고 환 연산으로 계산한다.",
      "\\(a_0+a_1+a_2\\)",
      "\\(a_0r+a_1r^2+a_2r^3\\)",
      "\\(a_0+a_1r+a_2r^2\\)"
    ],
    "en": [
      "For a commutative ring \\(R\\), what is the evaluation of \\(f(x)=a_0+a_1x+a_2x^2\\) at \\(r\\in R\\)?",
      "Substitute \\(r\\) for the indeterminate and use the ring operations.",
      "\\(a_0+a_1+a_2\\)",
      "\\(a_0r+a_1r^2+a_2r^3\\)",
      "\\(a_0+a_1r+a_2r^2\\)"
    ]
  },
  "ga01a.fraleigh-s22-evaluation-division.q02": {
    "source": [
      "\\(\\mathbb Q[x]\\)에서 \\(f(x)=x^3-2x+5\\)를 \\(x-3\\)으로 나눌 때 나머지는?",
      "나머지 정리에 따라 나머지는 \\(f(3)=27-6+5=26\\)이다."
    ],
    "en": [
      "Find the remainder when \\(f(x)=x^3-2x+5\\) is divided by \\(x-3\\) in \\(\\mathbb Q[x]\\).",
      "By the remainder theorem, the remainder is \\(f(3)=27-6+5=26\\)."
    ]
  },
  "ga01a.fraleigh-s22-evaluation-division.q03": {
    "source": [
      "체 \\(F\\) 위 다항식 나눗셈에서 \\(f=qg+r\\), \\(g\\ne0\\)일 때 나머지 \\(r\\)가 만족하는 조건은?",
      "나눗셈 알고리즘은 나머지가 0이거나 나누는 다항식보다 차수가 낮을 때 종료된다.",
      "\\(r=g\\) 항상",
      "\\(r=0\\) 또는 \\(\\deg r<\\deg g\\)",
      "\\(\\deg r=\\deg g\\) 항상"
    ],
    "en": [
      "In polynomial division over a field \\(F\\), what condition must the remainder \\(r\\) satisfy in \\(f=qg+r\\), where \\(g\\ne0\\)?",
      "The division algorithm stops when the remainder is zero or has degree strictly less than that of the divisor.",
      "Always \\(r=g\\)",
      "\\(r=0\\) or \\(\\deg r<\\deg g\\)",
      "Always \\(\\deg r=\\deg g\\)"
    ]
  },
  "ga01a.fraleigh-s24-matrix-rings.q01": {
    "source": [
      "체 \\(F\\) 위 \\(n\\ge2\\)인 \\(n\\times n\\) 정사각행렬환 \\(M_n(F)\\)의 곱셈 항등원은?",
      "대각성분이 1이고 나머지가 0인 행렬은 양쪽 곱셈에서 모든 행렬을 보존한다.",
      "영행렬",
      "모든 성분이 1인 행렬",
      "단위행렬 \\(I_n\\)"
    ],
    "en": [
      "What is the multiplicative identity of the matrix ring \\(M_n(F)\\) over a field \\(F\\), for \\(n\\ge2\\)?",
      "The matrix with diagonal entries one and all other entries zero leaves every matrix unchanged under multiplication on either side.",
      "The zero matrix",
      "The all-ones matrix",
      "The identity matrix \\(I_n\\)"
    ]
  },
  "ga01a.fraleigh-s24-matrix-rings.q02": {
    "source": [
      "\\(A=\\begin{pmatrix}1&3\\\\0&2\\end{pmatrix}\\), \\(B=\\begin{pmatrix}2&1\\\\4&0\\end{pmatrix}\\)이다. \\(AB-BA\\)의 \\((1,1)\\) 성분은?",
      "\\(AB\\)의 해당 성분은 14이고 \\(BA\\)의 성분은 2이므로 차는 12이다."
    ],
    "en": [
      "Let \\(A=\\begin{pmatrix}1&3\\\\0&2\\end{pmatrix}\\) and \\(B=\\begin{pmatrix}2&1\\\\4&0\\end{pmatrix}\\). Find the \\((1,1)\\) entry of \\(AB-BA\\).",
      "The corresponding entries of \\(AB\\) and \\(BA\\) are 14 and 2, so the difference is 12."
    ]
  },
  "ga01a.fraleigh-s24-matrix-rings.q03": {
    "source": [
      "체 \\(F\\) 위 \\(2\\times2\\) 행렬 \\(A\\)가 행렬환의 단원일 필요충분조건은?",
      "행렬이 가역일 필요충분조건은 행렬식이 영이 아니라는 것이다.",
      "모든 성분이 영이 아님",
      "\\(\\det A\\ne0\\)",
      "\\(\\operatorname{tr} A\\ne0\\)"
    ],
    "en": [
      "When is a \\(2\\times2\\) matrix \\(A\\) over a field \\(F\\) a unit in the matrix ring?",
      "A matrix is invertible exactly when its determinant is nonzero.",
      "All entries are nonzero",
      "\\(\\det A\\ne0\\)",
      "\\(\\operatorname{tr} A\\ne0\\)"
    ]
  },
  "ga01a.fraleigh-s24-quaternions.q01": {
    "source": [
      "실수 사원수환 \\(\\mathbb H\\)에서 원소는 어떤 꼴로 표현되는가?",
      "\\(1,i,j,k\\)를 실수 벡터공간의 기저로 사용한다.",
      "\\(a+bi+cj+dk,\\ a,b,c,d\\in\\mathbb R\\)",
      "\\(a+bi,\\ a,b\\in\\mathbb R\\)만",
      "\\(a+bj,\\ a,b\\in\\mathbb Z\\)만"
    ],
    "en": [
      "In the real quaternion ring \\(\\mathbb H\\), what is the general form of an element?",
      "The elements \\(1,i,j,k\\) form a basis over the reals.",
      "\\(a+bi+cj+dk,\\ a,b,c,d\\in\\mathbb R\\)",
      "Only \\(a+bi,\\ a,b\\in\\mathbb R\\)",
      "Only \\(a+bj,\\ a,b\\in\\mathbb Z\\)"
    ]
  },
  "ga01a.fraleigh-s24-quaternions.q02": {
    "source": [
      "표준 사원수 규약 \\(ij=k\\), \\(ji=-k\\)에서 \\((2i)(3j)-(3j)(2i)\\)의 \\(k\\) 계수를 구하시오.",
      "첫 곱은 \\(6k\\)이고 둘째 곱은 \\(-6k\\)이므로 차는 \\(12k\\)이다."
    ],
    "en": [
      "With the standard quaternion convention \\(ij=k\\) and \\(ji=-k\\), find the coefficient of \\(k\\) in \\((2i)(3j)-(3j)(2i)\\).",
      "The first product is \\(6k\\) and the second is \\(-6k\\), so their difference is \\(12k\\)."
    ]
  },
  "ga01a.fraleigh-s24-quaternions.q03": {
    "source": [
      "실수 사원수환에서 \\(q=2+i-j\\)의 켤레 \\(\\bar q\\)는?",
      "켤레는 실수 성분을 유지하고 세 허수 성분의 부호를 반전한다.",
      "\\(-2+i-j\\)",
      "\\(2+i+j\\)",
      "\\(2-i+j\\)"
    ],
    "en": [
      "What is the quaternion conjugate \\(\\bar q\\) of \\(q=2+i-j\\) in the real quaternions?",
      "Conjugation preserves the real part and reverses the signs of all three imaginary components.",
      "\\(-2+i-j\\)",
      "\\(2+i+j\\)",
      "\\(2-i+j\\)"
    ]
  },
  "ga01a.fraleigh-s24-noncommutative-laws.q01": {
    "source": [
      "단위원을 가진 비가환환에서 원소 \\(a\\)의 양쪽 곱셈 역원 \\(b\\)가 만족하는 조건은?",
      "양쪽 순서에서 모두 곱셈 항등원을 얻어야 한다.",
      "\\(a+b=1\\)",
      "\\(ab=ba=1\\)",
      "\\(ab=0\\)"
    ],
    "en": [
      "What condition must a two-sided multiplicative inverse \\(b\\) of an element \\(a\\) in a noncommutative ring with identity satisfy?",
      "Both multiplication orders must give the multiplicative identity.",
      "\\(a+b=1\\)",
      "\\(ab=ba=1\\)",
      "\\(ab=0\\)"
    ]
  },
  "ga01a.fraleigh-s24-noncommutative-laws.q02": {
    "source": [
      "비가환환에서 단원 \\(a,b\\)의 곱 \\(ab\\)의 역원은?",
      "양쪽 곱을 전개하면 \\(b^{-1}a^{-1}\\)이 양쪽 역원임을 알 수 있다.",
      "\\(a^{-1}b^{-1}\\) 항상",
      "\\(-ab\\)",
      "\\(b^{-1}a^{-1}\\)"
    ],
    "en": [
      "What is the inverse of the product \\(ab\\) of units \\(a,b\\) in a noncommutative ring?",
      "Multiplication on both sides shows that \\(b^{-1}a^{-1}\\) is the two-sided inverse.",
      "Always \\(a^{-1}b^{-1}\\)",
      "\\(-ab\\)",
      "\\(b^{-1}a^{-1}\\)"
    ]
  },
  "ga01a.fraleigh-s24-noncommutative-laws.q03": {
    "source": [
      "영이 아닌 두 행렬 \\(A,B\\in M_2(\\mathbb R)\\)는 \\(AB=0\\)을 만족할 수 없다.",
      "\\(A=\\operatorname{diag}(1,0)\\), \\(B=\\operatorname{diag}(0,1)\\)은 모두 영이 아니지만 곱은 영행렬이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two nonzero matrices \\(A,B\\in M_2(\\mathbb R)\\) cannot satisfy \\(AB=0\\).",
      "Both \\(A=\\operatorname{diag}(1,0)\\) and \\(B=\\operatorname{diag}(0,1)\\) are nonzero, but their product is the zero matrix.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s25-positive-cone.q01": {
    "source": [
      "순서환에서 양의 원소들의 집합 \\(P\\)가 만족해야 하는 조건은?",
      "양의 원소 두 개의 합과 곱은 모두 양수이다.",
      "덧셈과 곱셈에 대해 닫혀 있다",
      "덧셈 역원에 대해 닫혀 있다",
      "0을 포함한다"
    ],
    "en": [
      "Which condition must the set \\(P\\) of positive elements of an ordered ring satisfy?",
      "The sum and product of two positive elements are positive.",
      "It is closed under addition and multiplication",
      "It is closed under additive inverses",
      "It contains zero"
    ]
  },
  "ga01b.fraleigh-s25-positive-cone.q02": {
    "source": [
      "순서체에서 \\(a<b\\)의 양의 원소를 이용한 정의는?",
      "차 \\(b-a\\)가 양수라는 것이 순서의 정의이다.",
      "\\(b-a>0\\)",
      "\\(a-b>0\\)",
      "\\(ab>0\\)"
    ],
    "en": [
      "How is \\(a<b\\) defined using positive elements of an ordered field?",
      "The order is defined by positivity of the difference \\(b-a\\).",
      "\\(b-a>0\\)",
      "\\(a-b>0\\)",
      "\\(ab>0\\)"
    ]
  },
  "ga01b.fraleigh-s25-positive-cone.q03": {
    "source": [
      "순서체에서 \\(a<0\\)이면 \\(a^{-1}<0\\)이다.",
      "역원이 양수라면 음수와 양수의 곱인 \\(1\\)이 음수가 되어 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In an ordered field, if \\(a<0\\), then \\(a^{-1}<0\\).",
      "If the inverse were positive, their product \\(1\\) would be negative, a contradiction.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s25-inequalities.q01": {
    "source": [
      "순서체에서 \\(a<b\\), \\(c<0\\)일 때 반드시 성립하는 것은?",
      "음수 \\(c\\)를 곱하면 부등호 방향이 바뀐다.",
      "\\(ac>bc\\)",
      "\\(ac=bc\\)",
      "\\(ac<bc\\)"
    ],
    "en": [
      "In an ordered field, if \\(a<b\\) and \\(c<0\\), what must hold?",
      "Multiplication by a negative element reverses the inequality.",
      "\\(ac>bc\\)",
      "\\(ac=bc\\)",
      "\\(ac<bc\\)"
    ]
  },
  "ga01b.fraleigh-s25-inequalities.q02": {
    "source": [
      "유리수의 표준 순서에서 \\(-3<2x+1<9\\)를 만족하는 정수 \\(x\\)의 개수는?",
      "\\(-2<x<4\\)이므로 가능한 정수는 \\(-1,0,1,2,3\\)이다."
    ],
    "en": [
      "In the usual order on the rationals, how many integers \\(x\\) satisfy \\(-3<2x+1<9\\)?",
      "The inequality reduces to \\(-2<x<4\\), giving \\(-1,0,1,2,3\\)."
    ]
  },
  "ga01b.fraleigh-s25-inequalities.q03": {
    "source": [
      "순서체에서 \\(0<a<b\\)일 때 옳은 것은?",
      "\\(a^{-1}-b^{-1}=(b-a)/(ab)>0\\)이다.",
      "\\(b^{-1}<0<a^{-1}\\)",
      "\\(0<b^{-1}<a^{-1}\\)",
      "\\(0<a^{-1}<b^{-1}\\)"
    ],
    "en": [
      "In an ordered field, if \\(0<a<b\\), which statement is true?",
      "We have \\(a^{-1}-b^{-1}=(b-a)/(ab)>0\\).",
      "\\(b^{-1}<0<a^{-1}\\)",
      "\\(0<b^{-1}<a^{-1}\\)",
      "\\(0<a^{-1}<b^{-1}\\)"
    ]
  },
  "ga01b.fraleigh-s25-orderability.q01": {
    "source": [
      "다음 중 순서체가 될 수 있는 체는?",
      "유리수체는 표준 순서를 갖는다. 유한체는 양의 표수를 가지며 복소수체에는 제곱이 음수인 원소가 있다.",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb F_5\\)",
      "\\(\\mathbb Q\\)"
    ],
    "en": [
      "Which of the following fields admits a field ordering?",
      "The rational field has its usual order. A finite field has positive characteristic, and the complex field has an element whose square is negative.",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb F_5\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "ga01b.fraleigh-s25-orderability.q02": {
    "source": [
      "표수가 0인 모든 체에는 체의 연산과 양립하는 순서가 존재한다.",
      "복소수체에서 \\(i^2=-1\\)이지만 순서체에서 0이 아닌 제곱은 양수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every field of characteristic zero admits an order compatible with its field operations.",
      "In the complex field, \\(i^2=-1\\), whereas every nonzero square in an ordered field is positive.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s25-orderability.q03": {
    "source": [
      "순서체 \\(F\\)에서 \\(1+1+\\cdots+1\\) (\\(n\\)개, \\(n>0\\))은 어떤 원소인가?",
      "\\(1=1^2>0\\)이고 양수의 합은 양수이므로 표수는 0이다.",
      "n이 짝수이면 음수",
      "충분히 큰 n에서 0",
      "항상 양수"
    ],
    "en": [
      "In an ordered field \\(F\\), what can be said of the sum of \\(n>0\\) copies of \\(1\\)?",
      "Since \\(1=1^2>0\\) and sums of positive elements are positive, the field has characteristic zero.",
      "Negative for even n",
      "Zero for sufficiently large n",
      "Always positive"
    ]
  },
  "ga01b.fraleigh-s26-kernels.q01": {
    "source": [
      "환 준동형 \\(f:R\\to S\\)의 핵은?",
      "핵은 0으로 가는 원소들의 집합이다.",
      "\\(f(R)\\)",
      "\\(f^{-1}(1)\\)",
      "\\(f^{-1}(0)\\)"
    ],
    "en": [
      "What is the kernel of a ring homomorphism \\(f:R\\to S\\)?",
      "The kernel is the set of elements mapped to zero.",
      "\\(f(R)\\)",
      "\\(f^{-1}(1)\\)",
      "\\(f^{-1}(0)\\)"
    ]
  },
  "ga01b.fraleigh-s26-kernels.q02": {
    "source": [
      "환 준동형 \\(f:R\\to S\\)가 단사일 필요충분조건은?",
      "덧셈군의 준동형으로 보아 핵이 자명할 때 정확히 단사이다.",
      "\\(\\ker f=R\\)",
      "\\(\\ker f=\\{0\\}\\)",
      "\\(f(R)=S\\)"
    ],
    "en": [
      "What is the necessary and sufficient condition for a ring homomorphism \\(f:R\\to S\\) to be injective?",
      "As a homomorphism of additive groups, it is injective exactly when its kernel is trivial.",
      "\\(\\ker f=R\\)",
      "\\(\\ker f=\\{0\\}\\)",
      "\\(f(R)=S\\)"
    ]
  },
  "ga01b.fraleigh-s26-kernels.q03": {
    "source": [
      "자연스러운 환 준동형 \\(\\mathbb Z/36\\mathbb Z\\to\\mathbb Z/9\\mathbb Z\\)의 핵의 원소 수는?",
      "핵은 9의 배수인 잉여류 네 개이다."
    ],
    "en": [
      "How many elements are in the kernel of the natural ring homomorphism \\(\\mathbb Z/36\\mathbb Z\\to\\mathbb Z/9\\mathbb Z\\)?",
      "The kernel consists of the four residue classes divisible by 9."
    ]
  },
  "ga01b.fraleigh-s26-ideals.q01": {
    "source": [
      "가환환 \\(R\\)의 덧셈 부분군 \\(I\\)가 아이디얼이기 위한 추가 조건은?",
      "아이디얼은 환의 임의의 원소를 곱하는 연산에 닫혀 있어야 한다.",
      "\\(I\\)가 체이다",
      "\\(I\\)가 1을 포함한다",
      "모든 \\(r\\in R\\)에 대해 \\(rI\\subseteq I\\)"
    ],
    "en": [
      "What additional condition makes an additive subgroup \\(I\\) of a commutative ring \\(R\\) an ideal?",
      "An ideal absorbs multiplication by arbitrary elements of the ring.",
      "\\(I\\) is a field",
      "\\(I\\) contains 1",
      "\\(rI\\subseteq I\\) for all \\(r\\in R\\)"
    ]
  },
  "ga01b.fraleigh-s26-ideals.q02": {
    "source": [
      "부분환 \\(\\mathbb Z\\subset\\mathbb Q\\)은 \\(\\mathbb Q\\)의 아이디얼이다.",
      "\\(1\\in\\mathbb Z\\)이지만 \\((1/2)\\cdot1\\notin\\mathbb Z\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The subring \\(\\mathbb Z\\subset\\mathbb Q\\) is an ideal of \\(\\mathbb Q\\).",
      "Although \\(1\\in\\mathbb Z\\), we have \\((1/2)\\cdot1\\notin\\mathbb Z\\).",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s26-ideals.q03": {
    "source": [
      "환 \\(\\mathbb Z/42\\mathbb Z\\)에서 14가 생성하는 아이디얼의 원소 수는?",
      "14의 배수는 0, 14, 28의 세 잉여류이다."
    ],
    "en": [
      "How many elements are in the ideal generated by 14 in \\(\\mathbb Z/42\\mathbb Z\\)?",
      "The multiples of 14 form the three residue classes 0, 14, and 28."
    ]
  },
  "ga01b.fraleigh-s26-quotients.q01": {
    "source": [
      "아이디얼 \\(I\\)에 대한 몫환에서 \\((a+I)(b+I)\\)의 정의는?",
      "아이디얼의 흡수 성질 덕분에 대표원 곱으로 정의할 수 있다.",
      "\\(ab+I\\)",
      "\\(ab+R\\)",
      "\\(a+b+I\\)"
    ],
    "en": [
      "How is \\((a+I)(b+I)\\) defined in the quotient ring by an ideal \\(I\\)?",
      "The absorption property of ideals makes multiplication of representatives well-defined.",
      "\\(ab+I\\)",
      "\\(ab+R\\)",
      "\\(a+b+I\\)"
    ]
  },
  "ga01b.fraleigh-s26-quotients.q02": {
    "source": [
      "\\(\\mathbb Z[x]/(x^2-2,x-3)\\)의 원소 수는?",
      "\\(x=3\\)을 대입하면 남는 관계는 \\(7=0\\)이므로 \\(\\mathbb Z/7\\mathbb Z\\)와 동형이다."
    ],
    "en": [
      "How many elements does \\(\\mathbb Z[x]/(x^2-2,x-3)\\) have?",
      "Substituting \\(x=3\\) leaves the relation \\(7=0\\), giving a ring isomorphic to \\(\\mathbb Z/7\\mathbb Z\\)."
    ]
  },
  "ga01b.fraleigh-s26-quotients.q03": {
    "source": [
      "\\(\\mathbb Q[x]\\)에서 \\(f\\mapsto f(2)\\)의 상으로 유도되는 몫환 동형은?",
      "나머지 정리에 의해 핵은 \\((x-2)\\)이며 상은 모든 유리수이다.",
      "\\(\\mathbb Q[x]/(x-2)\\cong\\mathbb Q\\)",
      "\\(\\mathbb Q[x]/(x-2)\\cong\\mathbb Q[x]\\)",
      "\\(\\mathbb Q[x]/(x)\\cong\\{0\\}\\)"
    ],
    "en": [
      "Which quotient-ring isomorphism is induced by evaluation \\(f\\mapsto f(2)\\) on \\(\\mathbb Q[x]\\)?",
      "By the remainder theorem, the kernel is \\((x-2)\\) and the image is all of \\(\\mathbb Q\\).",
      "\\(\\mathbb Q[x]/(x-2)\\cong\\mathbb Q\\)",
      "\\(\\mathbb Q[x]/(x-2)\\cong\\mathbb Q[x]\\)",
      "\\(\\mathbb Q[x]/(x)\\cong\\{0\\}\\)"
    ]
  },
  "ga01b.fraleigh-s28-monomial-order.q01": {
    "source": [
      "단항식 순서에서 곱과의 양립 조건은?",
      "단항식을 같은 단항식으로 곱해도 순서가 보존된다.",
      "\\(u<v\\Rightarrow uw>vw\\)",
      "\\(u<v\\Rightarrow uw<vw\\)",
      "\\(u<v\\Rightarrow u=v\\)"
    ],
    "en": [
      "What is the compatibility with multiplication required of a monomial order?",
      "Multiplying both monomials by the same monomial preserves their order.",
      "\\(u<v\\Rightarrow uw>vw\\)",
      "\\(u<v\\Rightarrow uw<vw\\)",
      "\\(u<v\\Rightarrow u=v\\)"
    ]
  },
  "ga01b.fraleigh-s28-monomial-order.q02": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 \\(2xy^4+3x^2-y^8\\)의 선도 단항식은?",
      "사전식 순서는 먼저 \\(x\\)의 지수를 비교하므로 \\(x^2\\)가 가장 크다.",
      "\\(x^2\\)",
      "\\(xy^4\\)",
      "\\(y^8\\)"
    ],
    "en": [
      "In lexicographic order with \\(x>y\\), what is the leading monomial of \\(2xy^4+3x^2-y^8\\)?",
      "Lexicographic order compares the exponent of \\(x\\) first, so \\(x^2\\) is largest.",
      "\\(x^2\\)",
      "\\(xy^4\\)",
      "\\(y^8\\)"
    ]
  },
  "ga01b.fraleigh-s28-monomial-order.q03": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 전체 차수가 더 큰 단항식은 항상 더 크다.",
      "\\(x>y^5\\)이지만 전체 차수는 각각 1과 5이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In lexicographic order with \\(x>y\\), a monomial of larger total degree is always larger.",
      "We have \\(x>y^5\\), although their total degrees are 1 and 5, respectively.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s28-division.q01": {
    "source": [
      "단항식 \\(x^a y^b\\)가 \\(x^c y^d\\)를 나눌 조건은?",
      "몫의 지수들이 모두 음이 아닌 정수여야 한다.",
      "\\(a\\ge c,\\ b\\ge d\\)",
      "\\(a+b\\le c+d\\)만",
      "\\(a\\le c,\\ b\\le d\\)"
    ],
    "en": [
      "When does the monomial \\(x^a y^b\\) divide \\(x^c y^d\\)?",
      "Both exponents of the quotient must be nonnegative integers.",
      "\\(a\\ge c,\\ b\\ge d\\)",
      "Only \\(a+b\\le c+d\\)",
      "\\(a\\le c,\\ b\\le d\\)"
    ]
  },
  "ga01b.fraleigh-s28-division.q02": {
    "source": [
      "\\(\\mathbb Q[x,y]\\)에서 \\(x>y\\) 사전식 순서로 \\(x^2+2xy\\)를 \\(x-y\\)로 나눈 나머지의 \\(y^2\\) 계수는?",
      "\\(x=y\\)를 대입하면 나머지 \\(3y^2\\)를 얻는다."
    ],
    "en": [
      "Using lexicographic order \\(x>y\\) in \\(\\mathbb Q[x,y]\\), what is the coefficient of \\(y^2\\) in the remainder of \\(x^2+2xy\\) upon division by \\(x-y\\)?",
      "Substituting \\(x=y\\) gives the remainder \\(3y^2\\)."
    ]
  },
  "ga01b.fraleigh-s28-division.q03": {
    "source": [
      "아이디얼 \\(I\\)의 Gröbner 기저로 다항식 \\(f\\)를 나누었을 때 \\(f\\in I\\)인 조건은?",
      "Gröbner 기저로 나눈 정규 나머지가 0일 때 정확히 아이디얼에 속한다.",
      "몫이 0이다",
      "나머지가 상수이다",
      "나머지가 0이다"
    ],
    "en": [
      "When does a polynomial \\(f\\) belong to an ideal \\(I\\), as tested by division by a Gröbner basis of \\(I\\)?",
      "Membership is equivalent to having zero normal remainder upon division by the Gröbner basis.",
      "The quotient is zero",
      "The remainder is constant",
      "The remainder is zero"
    ]
  },
  "ga01b.fraleigh-s28-basis-criterion.q01": {
    "source": [
      "Gröbner 기저 \\(G\\)의 선도 단항식들은 무엇을 생성하는가?",
      "기저의 선도 단항식들은 해당 아이디얼의 선도 단항식 아이디얼을 생성한다.",
      "선도 단항식 아이디얼",
      "상수항들의 집합",
      "전체 다항식환"
    ],
    "en": [
      "What do the leading monomials of a Gröbner basis \\(G\\) generate?",
      "The leading monomials of the basis generate the leading monomial ideal of the given ideal.",
      "The leading monomial ideal",
      "The set of constant terms",
      "The entire polynomial ring"
    ]
  },
  "ga01b.fraleigh-s28-basis-criterion.q02": {
    "source": [
      "\\(\\mathbb Q[x,y]\\)에서 \\(I=(x^3,y^2)\\)이다. 몫환의 유리수 벡터공간 차원은?",
      "표준 단항식은 \\(x^a y^b\\)에서 \\(0\\le a<3,0\\le b<2\\)인 여섯 개이다."
    ],
    "en": [
      "For \\(I=(x^3,y^2)\\) in \\(\\mathbb Q[x,y]\\), what is the dimension of the quotient as a rational vector space?",
      "The standard monomials are the six \\(x^a y^b\\) with \\(0\\le a<3,0\\le b<2\\)."
    ]
  },
  "ga01b.fraleigh-s28-basis-criterion.q03": {
    "source": [
      "사전식 순서 \\(x>y\\)에서 \\(G=\\{x+y,x-y\\}\\subset\\mathbb Q[x,y]\\)가 생성하는 아이디얼의 Gröbner 기저가 아닌 이유는?",
      "차 \\(2y\\)가 아이디얼에 있지만 그 선도 단항식 \\(y\\)는 두 기저 후보의 선도 단항식 \\(x\\)로 나누어지지 않는다.",
      "\\(y\\)가 선도 아이디얼에 있지만 \\(x\\)로 나누어지지 않는다",
      "기저 원소에 상수가 없다",
      "두 다항식은 같은 차수이다"
    ],
    "en": [
      "Why is \\(G=\\{x+y,x-y\\}\\subset\\mathbb Q[x,y]\\) not a Gröbner basis of its ideal in lexicographic order \\(x>y\\)?",
      "The difference \\(2y\\) belongs to the ideal, but its leading monomial \\(y\\) is not divisible by \\(x\\), the leading monomial of either candidate.",
      "\\(y\\) lies in the leading ideal but is not divisible by \\(x\\)",
      "No basis element is constant",
      "The polynomials have the same degree"
    ]
  },
  "ga01b.fraleigh-s32-constructible-fields.q01": {
    "source": [
      "작도 가능한 실수의 의미는?",
      "단위 길이와 원점을 출발점으로 유한 번의 자와 컴퍼스 작도를 통해 얻을 수 있다.",
      "자와 컴퍼스로 유한 번의 작도를 통해 얻는 수",
      "모든 대수적 실수",
      "모든 양의 실수"
    ],
    "en": [
      "What does it mean for a real number to be constructible?",
      "It can be obtained from the origin and unit length by finitely many straightedge-and-compass operations.",
      "A number obtainable by finitely many straightedge-and-compass operations",
      "Any real algebraic number",
      "Any positive real number"
    ]
  },
  "ga01b.fraleigh-s32-constructible-fields.q02": {
    "source": [
      "작도 가능한 실수 \\(a,b\\)에서 \\(b\\ne0\\)이면 반드시 작도 가능한 수는?",
      "작도 가능한 실수들은 체를 이룬다.",
      "\\(a/b\\)",
      "항상 \\(\\pi b\\)",
      "항상 \\(\\sqrt[3]{b}\\)"
    ],
    "en": [
      "If real numbers \\(a,b\\) are constructible and \\(b\\ne0\\), which number is necessarily constructible?",
      "The constructible real numbers form a field.",
      "\\(a/b\\)",
      "Always \\(\\pi b\\)",
      "Always \\(\\sqrt[3]{b}\\)"
    ]
  },
  "ga01b.fraleigh-s32-constructible-fields.q03": {
    "source": [
      "모든 실대수적 수는 작도 가능하다.",
      "\\(\\sqrt[3]{2}\\)의 유리수 위 차수는 3이므로 작도 불가능하다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every real algebraic number is constructible.",
      "The degree of \\(\\sqrt[3]{2}\\) over the rationals is 3, so it is not constructible.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s32-quadratic-towers.q01": {
    "source": [
      "작도 가능성을 설명하는 체의 확대탑에서 각 단계의 차수는 무엇인가?",
      "직선과 원의 교점은 일차 또는 이차 방정식을 풀어 얻는다.",
      "항상 3",
      "임의의 소수",
      "1 또는 2"
    ],
    "en": [
      "What degrees can occur at each step of a field tower describing constructibility?",
      "Intersections of lines and circles are obtained by solving linear or quadratic equations.",
      "Always 3",
      "Any prime",
      "1 or 2"
    ]
  },
  "ga01b.fraleigh-s32-quadratic-towers.q02": {
    "source": [
      "세 번의 진정한 이차확대 \\(\\mathbb Q\\subset K_1\\subset K_2\\subset K_3\\)에서 \\([K_3:\\mathbb Q]\\)는?",
      "확대 차수의 곱셈법칙으로 8이다."
    ],
    "en": [
      "For three successive proper quadratic extensions \\(\\mathbb Q\\subset K_1\\subset K_2\\subset K_3\\), find \\([K_3:\\mathbb Q]\\).",
      "The tower law gives 8."
    ]
  },
  "ga01b.fraleigh-s32-quadratic-towers.q03": {
    "source": [
      "유리수 위 최소다항식 차수가 12인 실수에 대한 결론은?",
      "작도 가능하다면 차수는 2의 거듭제곱을 나누어야 한다. 12는 그렇지 않다.",
      "차수가 짝수이므로 작도 가능하다",
      "작도 불가능하다",
      "반드시 작도 가능하다"
    ],
    "en": [
      "What can be concluded about a real number whose minimal polynomial over the rationals has degree 12?",
      "If constructible, its degree must divide a power of two. Twelve does not.",
      "It is constructible because its degree is even",
      "It is not constructible",
      "It is necessarily constructible"
    ]
  },
  "ga01b.fraleigh-s32-classical-problems.q01": {
    "source": [
      "단위 정육면체의 부피를 두 배로 만드는 작도 문제에 필요한 길이는?",
      "변의 길이를 \\(s\\)라 하면 \\(s^3=2\\)이다.",
      "\\(\\sqrt[3]{2}\\)",
      "\\(\\sqrt2\\)",
      "\\(2\\)"
    ],
    "en": [
      "What length is required to double the volume of a unit cube?",
      "If the side length is \\(s\\), then \\(s^3=2\\).",
      "\\(\\sqrt[3]{2}\\)",
      "\\(\\sqrt2\\)",
      "\\(2\\)"
    ]
  },
  "ga01b.fraleigh-s32-classical-problems.q02": {
    "source": [
      "\\(\\cos(20^\\circ)\\)에 대해 삼중각 공식으로 \\(u=2\\cos(20^\\circ)\\)가 만족하는 monic 정수 다항식 \\(u^3+au+b=0\\)에서 \\(a\\)는?",
      "\\(2\\cos60^\\circ=u^3-3u=1\\)이다."
    ],
    "en": [
      "Using the triple-angle formula for \\(u=2\\cos(20^\\circ)\\), find \\(a\\) in the monic integer equation \\(u^3+au+b=0\\) obtained directly from that formula.",
      "We have \\(2\\cos60^\\circ=u^3-3u=1\\)."
    ]
  },
  "ga01b.fraleigh-s32-classical-problems.q03": {
    "source": [
      "단위 원과 같은 넓이를 가진 정사각형을 자와 컴퍼스로 작도할 수 없는 이유는?",
      "필요한 변 길이는 \\(\\sqrt\\pi\\)이며, 이는 초월수이다. 모든 작도 가능 수는 대수적이다.",
      "모든 무리수는 작도 불가능하다",
      "필요한 길이가 음수이다",
      "필요한 길이가 초월수이다"
    ],
    "en": [
      "Why is it impossible to construct a square of the same area as the unit circle using straightedge and compass?",
      "The required side length is \\(\\sqrt\\pi\\), which is transcendental. Every constructible number is algebraic.",
      "All irrational numbers are nonconstructible",
      "The required length is negative",
      "The required length is transcendental"
    ]
  },
  "ga01b.fraleigh-s34-first-isomorphism.q01": {
    "source": [
      "군 준동형 \\(f:G\\to H\\)에 대한 제1동형정리의 결론은?",
      "핵으로 나눈 몫군은 준동형의 상과 동형이다.",
      "\\(G\\cong\\ker f\\)",
      "\\(G/\\ker f\\cong f(G)\\)",
      "\\(G/\\ker f\\cong H\\) 항상"
    ],
    "en": [
      "What does the first isomorphism theorem say for a group homomorphism \\(f:G\\to H\\)?",
      "The quotient by the kernel is isomorphic to the image.",
      "\\(G\\cong\\ker f\\)",
      "\\(G/\\ker f\\cong f(G)\\)",
      "\\(G/\\ker f\\cong H\\) always"
    ]
  },
  "ga01b.fraleigh-s34-first-isomorphism.q02": {
    "source": [
      "위수가 84인 군에서 준동형의 상의 위수가 21이면 핵의 위수는?",
      "제1동형정리와 라그랑주 정리에 의해 84/21이다."
    ],
    "en": [
      "A homomorphism from a group of order 84 has image of order 21. What is the order of the kernel?",
      "The first isomorphism theorem and Lagrange’s theorem give 84/21."
    ]
  },
  "ga01b.fraleigh-s34-first-isomorphism.q03": {
    "source": [
      "핵이 자명한 군 준동형은 항상 전사이다.",
      "포함 사상 \\(\\mathbb Z\\to\\mathbb Q\\)은 단사이지만 전사가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "A group homomorphism with trivial kernel is always surjective.",
      "The inclusion \\(\\mathbb Z\\to\\mathbb Q\\) is injective but not surjective.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s34-second-isomorphism.q01": {
    "source": [
      "\\(H\\le G\\), \\(N\\trianglelefteq G\\)일 때 제2동형정리가 비교하는 두 몫군은?",
      "\\(H\\to HN/N\\)의 핵은 \\(H\\cap N\\)이다.",
      "\\(G/H,\\ G/N\\)",
      "\\(H/N,\\ HN/H\\)",
      "\\(H/(H\\cap N),\\ HN/N\\)"
    ],
    "en": [
      "For \\(H\\le G\\) and \\(N\\trianglelefteq G\\), which quotient groups does the second isomorphism theorem identify?",
      "The kernel of \\(H\\to HN/N\\) is \\(H\\cap N\\).",
      "\\(G/H,\\ G/N\\)",
      "\\(H/N,\\ HN/H\\)",
      "\\(H/(H\\cap N),\\ HN/N\\)"
    ]
  },
  "ga01b.fraleigh-s34-second-isomorphism.q02": {
    "source": [
      "유한군의 부분군 \\(H\\)와 정규부분군 \\(N\\)에 대해 \\(|H|=18,|N|=20,|H\\cap N|=2\\)이면 \\(|HN|\\)은?",
      "곱집합의 크기는 두 위수의 곱을 교집합의 위수로 나눈 값이다."
    ],
    "en": [
      "For a subgroup \\(H\\) and normal subgroup \\(N\\) of a finite group, suppose \\(|H|=18,|N|=20,|H\\cap N|=2\\). Find \\(|HN|\\).",
      "The size of the product is the product of the orders divided by the intersection order."
    ]
  },
  "ga01b.fraleigh-s34-second-isomorphism.q03": {
    "source": [
      "\\(H\\cap N=\\{e\\}\\)일 때 자연 사상 \\(H\\to HN/N\\)은?",
      "핵이 자명하고 정의상 전사이므로 동형이다.",
      "동형",
      "단사이지만 전사가 아님",
      "항상 영 사상"
    ],
    "en": [
      "If \\(H\\cap N=\\{e\\}\\), what is the natural map \\(H\\to HN/N\\)?",
      "It has trivial kernel and is surjective by construction, so it is an isomorphism.",
      "An isomorphism",
      "Injective but not surjective",
      "Always the trivial map"
    ]
  },
  "ga01b.fraleigh-s34-third-correspondence.q01": {
    "source": [
      "\\(N\\subseteq K\\trianglelefteq G\\), \\(N\\trianglelefteq G\\)일 때 제3동형정리의 결론은?",
      "자연 사상 \\(G/N\\to G/K\\)의 핵은 \\(K/N\\)이다.",
      "\\((G/N)/(K/N)\\cong K\\)",
      "\\((G/N)/(K/N)\\cong G/K\\)",
      "\\(G/N\\cong G/K\\) 항상"
    ],
    "en": [
      "If \\(N\\subseteq K\\trianglelefteq G\\) and \\(N\\trianglelefteq G\\), what is the conclusion of the third isomorphism theorem?",
      "The kernel of the natural map \\(G/N\\to G/K\\) is \\(K/N\\).",
      "\\((G/N)/(K/N)\\cong K\\)",
      "\\((G/N)/(K/N)\\cong G/K\\)",
      "\\(G/N\\cong G/K\\) always"
    ]
  },
  "ga01b.fraleigh-s34-third-correspondence.q02": {
    "source": [
      "위수 120인 군 \\(G\\)의 정규부분군 \\(N\\subset K\\)의 위수가 각각 5, 30이면 \\(|(G/N)/(K/N)|\\)은?",
      "제3동형정리로 G/K의 위수와 같다."
    ],
    "en": [
      "In a group \\(G\\) of order 120, normal subgroups \\(N\\subset K\\) have orders 5 and 30. Find \\(|(G/N)/(K/N)|\\).",
      "By the third isomorphism theorem, it equals the order of G/K."
    ]
  },
  "ga01b.fraleigh-s34-third-correspondence.q03": {
    "source": [
      "\\(N\\trianglelefteq G\\)일 때 \\(G/N\\)의 정규부분군에 대응하는 \\(G\\)의 부분군은?",
      "몫사상의 역상은 N을 포함하고 정규성을 보존한다.",
      "N에 포함되는 모든 부분군",
      "N을 포함하는 정규부분군",
      "N과 교집합이 자명한 부분군"
    ],
    "en": [
      "For \\(N\\trianglelefteq G\\), which subgroups of \\(G\\) correspond to normal subgroups of \\(G/N\\)?",
      "Preimages under the quotient map contain N and preserve normality.",
      "All subgroups contained in N",
      "Normal subgroups containing N",
      "Subgroups intersecting N trivially"
    ]
  },
  "ga01b.fraleigh-s41-simplices.q01": {
    "source": [
      "추상 단체 복합체에 단체가 포함되면 반드시 포함되는 것은?",
      "단체 복합체는 단체의 모든 면에 대해 닫혀 있다.",
      "그 단체의 모든 면",
      "같은 차원의 모든 단체",
      "그 단체를 포함하는 모든 단체"
    ],
    "en": [
      "If a simplex belongs to an abstract simplicial complex, what else must belong to it?",
      "A simplicial complex is closed under taking faces.",
      "All faces of that simplex",
      "All simplices of the same dimension",
      "All simplices containing it"
    ]
  },
  "ga01b.fraleigh-s41-simplices.q02": {
    "source": [
      "서로 다른 네 꼭짓점으로 이루어진 3-단체의 1차원 면의 수는?",
      "네 꼭짓점에서 두 개씩 선택한다."
    ],
    "en": [
      "How many one-dimensional faces does a 3-simplex with four distinct vertices have?",
      "Choose two of the four vertices."
    ]
  },
  "ga01b.fraleigh-s41-simplices.q03": {
    "source": [
      "두 방향이 반대인 같은 유향 단체는 정수 계수 사슬군에서 어떤 관계인가?",
      "방향을 뒤집으면 사슬의 부호가 바뀐다.",
      "서로 독립인 생성원",
      "항상 같은 원소",
      "서로 덧셈 역원"
    ],
    "en": [
      "How are opposite orientations of the same simplex related in the integer chain group?",
      "Reversing orientation changes the sign of the chain.",
      "Independent generators",
      "Always equal",
      "Additive inverses"
    ]
  },
  "ga01b.fraleigh-s41-boundary.q01": {
    "source": [
      "유향 변 \\([u,v]\\)의 경계는?",
      "경계는 끝점에서 시작점을 뺀 사슬이다.",
      "\\([u]+[v]\\)",
      "\\([u]-[v]\\)",
      "\\([v]-[u]\\)"
    ],
    "en": [
      "What is the boundary of the oriented edge \\([u,v]\\)?",
      "The boundary is the terminal vertex minus the initial vertex.",
      "\\([u]+[v]\\)",
      "\\([u]-[v]\\)",
      "\\([v]-[u]\\)"
    ]
  },
  "ga01b.fraleigh-s41-boundary.q02": {
    "source": [
      "유향 삼각형 \\([a,b,c]\\)의 경계는?",
      "각 꼭짓점을 제거한 면에 교대로 부호를 부여한다.",
      "\\([a]+[b]+[c]\\)",
      "\\([b,c]+[a,c]+[a,b]\\)",
      "\\([b,c]-[a,c]+[a,b]\\)"
    ],
    "en": [
      "What is the boundary of the oriented triangle \\([a,b,c]\\)?",
      "Assign alternating signs to the faces obtained by omitting each vertex.",
      "\\([a]+[b]+[c]\\)",
      "\\([b,c]+[a,c]+[a,b]\\)",
      "\\([b,c]-[a,c]+[a,b]\\)"
    ]
  },
  "ga01b.fraleigh-s41-boundary.q03": {
    "source": [
      "정수 계수 사슬 \\(3[a,b]+2[b,c]-[a,c]\\)의 경계에서 꼭짓점 \\([b]\\)의 계수는?",
      "첫 변에서 3, 둘째 변에서 -2가 기여한다."
    ],
    "en": [
      "What is the coefficient of vertex \\([b]\\) in the boundary of the integer chain \\(3[a,b]+2[b,c]-[a,c]\\)?",
      "The first edge contributes 3 and the second contributes -2."
    ]
  },
  "ga01b.fraleigh-s41-cycles-boundaries.q01": {
    "source": [
      "정수 계수 단체 호몰로지에서 \\(H_n\\)의 정의는?",
      "사이클군을 경계군으로 나눈 몫군이다.",
      "\\(\\operatorname{im}\\partial_n/\\ker\\partial_{n+1}\\)",
      "\\(C_n/\\ker\\partial_n\\)",
      "\\(\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}\\)"
    ],
    "en": [
      "What is the definition of \\(H_n\\) in integer simplicial homology?",
      "It is the quotient of the cycle group by the boundary group.",
      "\\(\\operatorname{im}\\partial_n/\\ker\\partial_{n+1}\\)",
      "\\(C_n/\\ker\\partial_n\\)",
      "\\(\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}\\)"
    ]
  },
  "ga01b.fraleigh-s41-cycles-boundaries.q02": {
    "source": [
      "모든 1-사이클은 모든 단체 복합체에서 1-경계이다.",
      "삼각형의 테두리만 있는 복합체의 순환 사슬은 0이 아니지만 2-단체가 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every 1-cycle is a 1-boundary in every simplicial complex.",
      "In the boundary complex of a triangle, the loop chain is nonzero but there are no 2-simplices.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s41-cycles-boundaries.q03": {
    "source": [
      "\\(\\partial_n\\partial_{n+1}=0\\)이 보장하는 것은?",
      "모든 경계는 다시 경계를 취하면 0이므로 사이클이다.",
      "\\(\\partial_n\\)이 항상 전사",
      "\\(\\operatorname{im}\\partial_{n+1}\\subseteq\\ker\\partial_n\\)",
      "\\(\\ker\\partial_n=0\\)"
    ],
    "en": [
      "What does \\(\\partial_n\\partial_{n+1}=0\\) guarantee?",
      "Every boundary has zero boundary, so it is a cycle.",
      "\\(\\partial_n\\) is always surjective",
      "\\(\\operatorname{im}\\partial_{n+1}\\subseteq\\ker\\partial_n\\)",
      "\\(\\ker\\partial_n=0\\)"
    ]
  },
  "ga01b.fraleigh-s42-components.q01": {
    "source": [
      "정수 계수 비축약 0차 호몰로지의 자유 생성원에 대응하는 것은?",
      "변의 경계 관계로 같은 연결성분의 꼭짓점들이 동일시된다.",
      "모든 변",
      "연결성분",
      "모든 삼각형"
    ],
    "en": [
      "What corresponds to the free generators of unreduced zeroth homology with integer coefficients?",
      "Edge boundary relations identify vertices in the same connected component.",
      "All edges",
      "Connected components",
      "All triangles"
    ]
  },
  "ga01b.fraleigh-s42-components.q02": {
    "source": [
      "두 개의 서로소 삼각형 테두리와 세 개의 고립 꼭짓점으로 이루어진 복합체의 0차 Betti 수는?",
      "각 테두리와 각 고립 꼭짓점이 각각 한 연결성분이다."
    ],
    "en": [
      "What is the zeroth Betti number of a complex consisting of two disjoint triangle boundaries and three isolated vertices?",
      "Each boundary and each isolated vertex is one connected component."
    ]
  },
  "ga01b.fraleigh-s42-components.q03": {
    "source": [
      "연결된 비어 있지 않은 유한 단체 복합체의 정수 계수 비축약 0차 호몰로지는?",
      "모든 꼭짓점이 경계 관계로 하나의 생성원과 동일시된다.",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "en": [
      "What is the unreduced zeroth integer homology of a nonempty connected finite simplicial complex?",
      "All vertices become identified with one generator by boundary relations.",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ]
  },
  "ga01b.fraleigh-s42-graphs.q01": {
    "source": [
      "1차원 단체 복합체에서 1-경계군은 무엇인가?",
      "2-단체가 없어서 2차 경계 사상의 상은 0이다.",
      "모든 1-사이클",
      "자명군",
      "모든 1-사슬"
    ],
    "en": [
      "What is the group of 1-boundaries in a one-dimensional simplicial complex?",
      "There are no 2-simplices, so the image of the second boundary map is zero.",
      "All 1-cycles",
      "The trivial group",
      "All 1-chains"
    ]
  },
  "ga01b.fraleigh-s42-graphs.q02": {
    "source": [
      "연결된 그래프를 1차원 단체 복합체로 보자. 꼭짓점 7개, 변 11개일 때 1차 Betti 수는?",
      "경계 사상의 계수는 6이므로 핵의 계수는 11-6이다."
    ],
    "en": [
      "Regard a connected graph as a one-dimensional simplicial complex. With 7 vertices and 11 edges, what is its first Betti number?",
      "The boundary map has rank 6, so its kernel has rank 11-6."
    ]
  },
  "ga01b.fraleigh-s42-graphs.q03": {
    "source": [
      "연결된 유한 그래프의 1차 호몰로지는 항상 0이다.",
      "삼각형의 테두리에는 하나의 독립 순환이 존재한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The first homology of a connected finite graph is always zero.",
      "The boundary graph of a triangle has one independent cycle.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s42-filled-simplices.q01": {
    "source": [
      "2-단체 하나를 모든 면과 함께 포함한 복합체의 1차 정수 호몰로지는?",
      "유일한 독립 1-사이클은 채워진 삼각형의 경계이므로 몫군에서 0이다.",
      "0",
      "위수 2인 순환군",
      "정수의 덧셈군"
    ],
    "en": [
      "What is the first integer homology of a complex consisting of a 2-simplex and all its faces?",
      "Its sole independent 1-cycle is the boundary of the filled triangle and hence vanishes in the quotient.",
      "0",
      "The cyclic group of order 2",
      "The additive group of integers"
    ]
  },
  "ga01b.fraleigh-s42-filled-simplices.q02": {
    "source": [
      "삼각형 두 개가 한 꼭짓점만 공유하고 각각 테두리만 있는 복합체에 한 삼각형의 내부를 채웠다. 1차 Betti 수는?",
      "두 독립 사이클 중 한 개가 2-경계가 되므로 한 개가 남는다."
    ],
    "en": [
      "Two triangle boundaries share exactly one vertex. Fill the interior of one triangle. What is the first Betti number?",
      "One of the two independent cycles becomes a 2-boundary, leaving one."
    ]
  },
  "ga01b.fraleigh-s42-filled-simplices.q03": {
    "source": [
      "사면체의 테두리 복합체(3-단체 자체는 제외)의 정수 계수 2차 호몰로지는?",
      "네 면의 방향을 맞춘 합이 2-사이클을 생성하며 3-경계는 없다.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^4\\)"
    ],
    "en": [
      "What is the second integer homology of the boundary complex of a tetrahedron (excluding the 3-simplex itself)?",
      "The coherently oriented sum of the four faces generates the 2-cycles, and there are no 3-boundaries.",
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^4\\)"
    ]
  },
  "ga01b.fraleigh-s43-surface-homology.q01": {
    "source": [
      "닫힌 연결 가향 곡면의 최고차 정수 호몰로지군은?",
      "일관된 방향의 기본 사이클이 2차 호몰로지를 생성한다.",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "en": [
      "What is the top-dimensional integer homology group of a closed connected orientable surface?",
      "A coherently oriented fundamental cycle generates second homology.",
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ]
  },
  "ga01b.fraleigh-s43-surface-homology.q02": {
    "source": [
      "종수 3인 닫힌 연결 가향 곡면의 1차 정수 호몰로지의 자유 계수는?",
      "가향 곡면의 1차 호몰로지는 손잡이마다 독립 생성원 두 개를 갖는다."
    ],
    "en": [
      "What is the free rank of the first integer homology of a closed connected orientable surface of genus 3?",
      "The first homology has two independent generators per handle."
    ]
  },
  "ga01b.fraleigh-s43-surface-homology.q03": {
    "source": [
      "모든 닫힌 연결 곡면의 2차 정수 호몰로지는 정수의 덧셈군과 동형이다.",
      "실사영평면은 비가향이므로 2차 정수 호몰로지가 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The second integer homology of every closed connected surface is isomorphic to the additive group of integers.",
      "The real projective plane is nonorientable, so its second integer homology is zero.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s43-torsion.q01": {
    "source": [
      "호몰로지군의 꼬임 원소란 무엇인가?",
      "어떤 양의 정수 배가 0인 원소이다.",
      "유한 위수의 원소",
      "무한 위수의 원소",
      "모든 자유 생성원"
    ],
    "en": [
      "What is a torsion element of a homology group?",
      "It is an element annihilated by some positive integer multiple.",
      "An element of finite order",
      "An element of infinite order",
      "Every free generator"
    ]
  },
  "ga01b.fraleigh-s43-torsion.q02": {
    "source": [
      "\\(\\mathbb Z^2\\oplus\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)의 꼬임 부분군의 위수는?",
      "두 유한 순환군의 직접합이 꼬임 부분군이다."
    ],
    "en": [
      "What is the order of the torsion subgroup of \\(\\mathbb Z^2\\oplus\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)?",
      "The direct sum of the two finite cyclic groups is the torsion subgroup."
    ]
  },
  "ga01b.fraleigh-s43-torsion.q03": {
    "source": [
      "클라인 병과 원환면을 정수 계수 1차 호몰로지로 구별할 수 있는 이유는?",
      "클라인 병의 1차 호몰로지는 \\(\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), 원환면의 것은 \\(\\mathbb Z^2\\)이다.",
      "두 군은 모두 유한군이다",
      "원환면의 1차 호몰로지는 0이다",
      "클라인 병에는 0이 아닌 꼬임 원소가 있고 원환면에는 없다"
    ],
    "en": [
      "Why can the Klein bottle and the torus be distinguished by first homology with integer coefficients?",
      "The first homology of the Klein bottle is \\(\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), while that of the torus is \\(\\mathbb Z^2\\).",
      "Both groups are finite",
      "The torus has zero first homology",
      "The Klein bottle has nonzero torsion and the torus does not"
    ]
  },
  "ga01b.fraleigh-s43-euler-invariant.q01": {
    "source": [
      "유한 단체 복합체의 오일러 특성수는 어떻게 계산하는가?",
      "각 차원 단체의 개수를 차원에 따라 교대 부호로 합한다.",
      "단체 수의 교대합",
      "모든 단체 수의 곱",
      "최대 차원의 단체 수"
    ],
    "en": [
      "How is the Euler characteristic of a finite simplicial complex computed?",
      "Take the alternating sum of the numbers of simplices in each dimension.",
      "The alternating sum of simplex counts",
      "The product of all simplex counts",
      "The number of top-dimensional simplices"
    ]
  },
  "ga01b.fraleigh-s43-euler-invariant.q02": {
    "source": [
      "어떤 닫힌 연결 가향 곡면의 삼각분할에 꼭짓점 12개, 변 42개, 면 28개가 있다. 종수는?",
      "\\(\\chi=12-42+28=-2=2-2g\\)이다."
    ],
    "en": [
      "A triangulation of a closed connected orientable surface has 12 vertices, 42 edges, and 28 faces. What is its genus?",
      "\\(\\chi=12-42+28=-2=2-2g\\)."
    ]
  },
  "ga01b.fraleigh-s43-euler-invariant.q03": {
    "source": [
      "두 공간의 같은 차수 정수 호몰로지군이 서로 동형이 아닐 때 내릴 수 있는 결론은?",
      "위상동형은 모든 차수에서 호몰로지 동형을 유도한다.",
      "두 공간은 모두 비연결이다",
      "두 공간은 위상동형이 아니다",
      "두 공간의 차원은 반드시 다르다"
    ],
    "en": [
      "If the integer homology groups of two spaces in the same degree are not isomorphic, what can be concluded?",
      "A homeomorphism induces homology isomorphisms in every degree.",
      "Both spaces are disconnected",
      "The spaces are not homeomorphic",
      "Their dimensions must differ"
    ]
  },
  "ga01b.fraleigh-s45-irreducibles.q01": {
    "source": [
      "정역에서 기약원소의 정의는?",
      "0이 아닌 비단원이며, 두 원소의 곱으로 나타내면 하나는 단원이어야 한다.",
      "곱셈 역원을 가진 원소",
      "0이 아닌 비단원으로서 모든 두 인수 분해에 단원이 등장한다",
      "모든 비영원소"
    ],
    "en": [
      "What is the definition of an irreducible element in an integral domain?",
      "It is a nonzero nonunit such that in every factorization into two elements one factor is a unit.",
      "An element with a multiplicative inverse",
      "A nonzero nonunit with a unit factor in every two-factor factorization",
      "Every nonzero element"
    ]
  },
  "ga01b.fraleigh-s45-irreducibles.q02": {
    "source": [
      "정역에서 두 원소가 동반원이라는 의미는?",
      "두 원소 중 하나가 다른 하나에 단원을 곱한 것이다.",
      "합이 0이다",
      "곱이 반드시 1이다",
      "단원 배만큼 차이 난다"
    ],
    "en": [
      "What does it mean for two elements of an integral domain to be associates?",
      "One is obtained from the other by multiplication by a unit.",
      "Their sum is zero",
      "Their product must be 1",
      "They differ by multiplication by a unit"
    ]
  },
  "ga01b.fraleigh-s45-irreducibles.q03": {
    "source": [
      "유일인수분해정역에서는 모든 기약원소가 소원소이다.",
      "기약인수분해의 유일성으로 곱을 나누는 기약원소는 한 인수를 나눈다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every irreducible element in a unique factorization domain is prime.",
      "Uniqueness of irreducible factorization forces an irreducible divisor of a product to divide one factor.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s45-factorization.q01": {
    "source": [
      "유일인수분해정역에서 인수분해의 유일성은 무엇을 무시하는가?",
      "기약인수의 순서와 단원 배는 유일성의 예외이다.",
      "기약인수의 중복도",
      "기약인수 개수",
      "인수 순서와 동반원 교체"
    ],
    "en": [
      "In a UFD, uniqueness of factorization is understood up to what changes?",
      "The order of irreducible factors and multiplication by units are irrelevant to uniqueness.",
      "Multiplicities of irreducible factors",
      "Number of irreducible factors",
      "Order and replacement by associates"
    ]
  },
  "ga01b.fraleigh-s45-factorization.q02": {
    "source": [
      "정수 1260의 소인수분해에서 중복도를 포함한 양의 소인수의 개수는?",
      "\\(1260=2^2\\cdot3^2\\cdot5\\cdot7\\)이다."
    ],
    "en": [
      "How many positive prime factors, counted with multiplicity, occur in the prime factorization of 1260?",
      "\\(1260=2^2\\cdot3^2\\cdot5\\cdot7\\)."
    ]
  },
  "ga01b.fraleigh-s45-factorization.q03": {
    "source": [
      "\\(\\mathbb Z[\\sqrt{-5}]\\)에서 2가 소원소가 아님을 보여 주는 곱은?",
      "\\((1+\\sqrt{-5})(1-\\sqrt{-5})=6\\)은 2로 나누어지지만 두 인수는 모두 2로 나누어지지 않는다.",
      "\\(2\\cdot3\\)",
      "\\((1+\\sqrt{-5})(1-\\sqrt{-5})\\)",
      "\\(1\\cdot1\\)"
    ],
    "en": [
      "Which product demonstrates that 2 is not prime in \\(\\mathbb Z[\\sqrt{-5}]\\)?",
      "The product \\((1+\\sqrt{-5})(1-\\sqrt{-5})=6\\) is divisible by 2, but neither factor is.",
      "\\(2\\cdot3\\)",
      "\\((1+\\sqrt{-5})(1-\\sqrt{-5})\\)",
      "\\(1\\cdot1\\)"
    ]
  },
  "ga01b.fraleigh-s45-divisibility.q01": {
    "source": [
      "유일인수분해정역에서 0이 아닌 두 원소의 최대공약수는 무엇에 대해 유일한가?",
      "최대공약수들은 서로 나누므로 단원 배만큼 차이 난다.",
      "임의의 비단원 배",
      "단원 배",
      "덧셈 상수"
    ],
    "en": [
      "In a UFD, a greatest common divisor of two nonzero elements is unique up to what?",
      "Any two greatest common divisors divide each other, so they differ by a unit.",
      "Multiplication by any nonunit",
      "Multiplication by a unit",
      "Addition of a constant"
    ]
  },
  "ga01b.fraleigh-s45-divisibility.q02": {
    "source": [
      "\\(\\mathbb Q[x]\\)에서 \\(f=x^4(x-2)^2\\), \\(g=x^3(x-2)^5\\)의 monic 최대공약수의 차수는?",
      "공통 기약인수의 지수는 각각 작은 쪽을 선택하므로 차수는 3+2이다."
    ],
    "en": [
      "In \\(\\mathbb Q[x]\\), what is the degree of the monic gcd of \\(f=x^4(x-2)^2\\) and \\(g=x^3(x-2)^5\\)?",
      "Take the smaller exponent of each common irreducible factor, giving degree 3+2."
    ]
  },
  "ga01b.fraleigh-s45-divisibility.q03": {
    "source": [
      "유일인수분해정역에서 서로 동반원이 아닌 기약원소 \\(p,q\\)가 모두 \\(a\\)를 나누면 반드시 성립하는 것은?",
      "\\(a\\ne0\\)이면 인수분해에 두 기약인수가 각각 존재하며 \\(a=0\\)인 경우도 성립한다.",
      "\\(p+q\\mid a\\) 항상",
      "\\(pq\\mid a\\)",
      "\\(p^2q^2\\mid a\\) 항상"
    ],
    "en": [
      "In a UFD, if nonassociate irreducibles \\(p,q\\) both divide \\(a\\), what must hold?",
      "If \\(a\\ne0\\), its factorization contains both irreducible factors; the claim also holds for \\(a=0\\).",
      "\\(p+q\\mid a\\) always",
      "\\(pq\\mid a\\)",
      "\\(p^2q^2\\mid a\\) always"
    ]
  },
  "ga01b.fraleigh-s46-euclidean-function.q01": {
    "source": [
      "유클리드 정역의 나눗셈 성질에서 나머지에 요구하는 조건은?",
      "\\(a=bq+r\\)에서 \\(r=0\\)이거나 유클리드 함수값이 제수보다 작아야 한다.",
      "\\(r=0\\) 또는 \\(\\delta(r)>\\delta(b)\\)",
      "\\(r=b\\)",
      "\\(r=0\\) 또는 \\(\\delta(r)<\\delta(b)\\)"
    ],
    "en": [
      "What condition on the remainder is required in the division property of a Euclidean domain?",
      "In \\(a=bq+r\\), either \\(r=0\\) or the Euclidean value of the remainder is smaller than that of the divisor.",
      "\\(r=0\\) or \\(\\delta(r)>\\delta(b)\\)",
      "\\(r=b\\)",
      "\\(r=0\\) or \\(\\delta(r)<\\delta(b)\\)"
    ]
  },
  "ga01b.fraleigh-s46-euclidean-function.q02": {
    "source": [
      "체 \\(F\\) 위 다항식환 \\(F[x]\\)의 표준 유클리드 함수는?",
      "0이 아닌 다항식의 차수를 사용하면 나눗셈 나머지의 차수가 감소한다.",
      "계수의 합",
      "다항식의 차수",
      "상수항의 절댓값"
    ],
    "en": [
      "What is the standard Euclidean function on the polynomial ring \\(F[x]\\) over a field \\(F\\)?",
      "The degree of a nonzero polynomial decreases for the remainder in polynomial division.",
      "Sum of coefficients",
      "Polynomial degree",
      "Absolute value of the constant term"
    ]
  },
  "ga01b.fraleigh-s46-euclidean-function.q03": {
    "source": [
      "유클리드 정역의 유클리드 함수는 언제나 하나로 결정된다.",
      "정수환에서는 \\(|n|\\)과 \\(|n|+1\\)이 모두 나눗셈 감소 조건을 만족한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The Euclidean function on a Euclidean domain is always unique.",
      "On the integers, both \\(|n|\\) and \\(|n|+1\\) satisfy the division decrease condition.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s46-algorithm.q01": {
    "source": [
      "유클리드 알고리즘을 사용하여 391과 299의 양의 최대공약수를 구하라.",
      "나머지는 차례로 92, 23, 0이므로 최대공약수는 23이다."
    ],
    "en": [
      "Use the Euclidean algorithm to find the positive gcd of 391 and 299.",
      "The successive remainders are 92, 23, and 0, so the gcd is 23."
    ]
  },
  "ga01b.fraleigh-s46-algorithm.q02": {
    "source": [
      "\\(\\mathbb Q[x]\\)에서 \\(x^3-4x\\)를 \\(x-3\\)으로 나눈 나머지는?",
      "나머지 정리로 27-12이다."
    ],
    "en": [
      "In \\(\\mathbb Q[x]\\), what is the remainder of \\(x^3-4x\\) divided by \\(x-3\\)?",
      "By the remainder theorem, it is 27-12."
    ]
  },
  "ga01b.fraleigh-s46-algorithm.q03": {
    "source": [
      "유클리드 알고리즘에서 \\(a=bq+r\\)일 때 공약수에 관한 옳은 관계는?",
      "\\(a,b\\)의 공약수는 \\(r=a-bq\\)도 나누며 역도 성립한다.",
      "a,b의 공약수 집합과 b,r의 공약수 집합이 같다",
      "r이 0일 때만 공약수 집합이 같다",
      "a,b의 공약수는 r을 절대로 나누지 않는다"
    ],
    "en": [
      "In the Euclidean algorithm, if \\(a=bq+r\\), which relation concerning common divisors holds?",
      "Every common divisor of \\(a,b\\) divides \\(r=a-bq\\), and conversely.",
      "The common divisors of a,b and of b,r are the same",
      "The sets agree only when r is zero",
      "No common divisor of a,b divides r"
    ]
  },
  "ga01b.fraleigh-s46-principal-ideals.q01": {
    "source": [
      "모든 유클리드 정역에 대해 반드시 참인 것은?",
      "0이 아닌 아이디얼에서 유클리드 함수값이 최소인 원소를 택하면 그 원소가 아이디얼을 생성한다.",
      "반드시 유한환이다",
      "주아이디얼 정역이다",
      "반드시 체이다"
    ],
    "en": [
      "Which statement is true for every Euclidean domain?",
      "An element of minimal Euclidean value in a nonzero ideal generates the ideal.",
      "It must be a finite ring",
      "It is a principal ideal domain",
      "It must be a field"
    ]
  },
  "ga01b.fraleigh-s46-principal-ideals.q02": {
    "source": [
      "\\(\\mathbb Z\\)에서 아이디얼 \\((84,132)\\)의 양의 생성원은?",
      "두 수의 최대공약수가 아이디얼을 생성한다."
    ],
    "en": [
      "What is the positive generator of the ideal \\((84,132)\\) in \\(\\mathbb Z\\)?",
      "The gcd of the two numbers generates the ideal."
    ]
  },
  "ga01b.fraleigh-s46-principal-ideals.q03": {
    "source": [
      "유클리드 정역의 0이 아닌 아이디얼 \\(I\\)에서 유클리드 함수값이 최소인 비영원소 \\(d\\)를 골랐다. \\(a\\in I\\)에 대한 유클리드 나눗셈 \\(a=dq+r\\)에서 왜 \\(r=0\\)인가?",
      "\\(r=a-dq\\in I\\)이고 비영이라면 \\(d\\)의 최소성에 모순된다.",
      "나머지는 아이디얼 밖에 있으므로",
      "비영 나머지는 최소성에 모순",
      "모든 아이디얼 원소가 단원이므로"
    ],
    "en": [
      "In a nonzero ideal \\(I\\) of a Euclidean domain, choose a nonzero element \\(d\\) of minimal Euclidean value. Why must \\(r=0\\) in the Euclidean division \\(a=dq+r\\) of \\(a\\in I\\)?",
      "We have \\(r=a-dq\\in I\\), and if nonzero it contradicts the minimality of \\(d\\).",
      "The remainder lies outside the ideal",
      "A nonzero remainder contradicts minimality",
      "Every ideal element is a unit"
    ]
  },
  "ga01b.fraleigh-s48-automorphism-definition.q01": {
    "source": [
      "체 자기동형의 정의는?",
      "체에서 자기 자신으로 가는 전단사 체 준동형이다.",
      "자기 자신으로 가는 체 동형",
      "모든 자기 함수",
      "모든 덧셈 준동형"
    ],
    "en": [
      "What is a field automorphism?",
      "It is a bijective field homomorphism from a field to itself.",
      "A field isomorphism to itself",
      "Any self-map",
      "Any additive homomorphism"
    ]
  },
  "ga01b.fraleigh-s48-automorphism-definition.q02": {
    "source": [
      "표수 0인 체의 자기동형이 항상 고정하는 부분체는?",
      "자기동형은 1을 고정하므로 1에서 생성되는 소체도 고정한다.",
      "유리수와 동형인 소체",
      "전체 체의 모든 원소",
      "모든 대수적 확대체"
    ],
    "en": [
      "Which subfield is fixed pointwise by every automorphism of a field of characteristic zero?",
      "An automorphism fixes 1 and hence the prime subfield generated by 1.",
      "The prime subfield isomorphic to the rationals",
      "Every element of the entire field",
      "Every algebraic extension"
    ]
  },
  "ga01b.fraleigh-s48-automorphism-definition.q03": {
    "source": [
      "체의 모든 자기동형은 항등 사상이다.",
      "복소켤레 사상은 복소수체의 비자명한 자기동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every field automorphism is the identity.",
      "Complex conjugation is a nontrivial automorphism of the complex field.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s48-images-of-generators.q01": {
    "source": [
      "\\(F(\\alpha)\\)의 F-자기동형이 \\(\\alpha\\)를 고정한다면 그 사상은?",
      "모든 원소는 \\(\\alpha\\)에 대한 F-계수 유리식이므로 고정된다.",
      "항상 복소켤레",
      "영 사상",
      "항등 사상"
    ],
    "en": [
      "If an F-automorphism of \\(F(\\alpha)\\) fixes \\(\\alpha\\), what is it?",
      "Every element is a rational expression in \\(\\alpha\\) with coefficients in F and is therefore fixed.",
      "Always complex conjugation",
      "The zero map",
      "The identity map"
    ]
  },
  "ga01b.fraleigh-s48-images-of-generators.q02": {
    "source": [
      "\\(\\mathbb Q(\\sqrt{11})\\)의 유리수를 고정하는 체 자기동형의 개수는?",
      "\\(\\sqrt{11}\\)의 상은 두 근 중 하나이며 각각 자기동형을 정한다."
    ],
    "en": [
      "How many field automorphisms of \\(\\mathbb Q(\\sqrt{11})\\) fix the rationals?",
      "The image of \\(\\sqrt{11}\\) is one of its two roots, each defining an automorphism."
    ]
  },
  "ga01b.fraleigh-s48-images-of-generators.q03": {
    "source": [
      "\\(\\mathbb Q(\\sqrt[3]{7})\\subset\\mathbb R\\)의 유리수를 고정하는 자기동형이 자명한 이유는?",
      "\\(x^3-7\\)의 유일한 실근만 확대체에 있으므로 생성원의 상이 고정된다.",
      "확대 차수가 3이면 모든 자기동형이 자명하다",
      "최소다항식의 다른 근들이 실수가 아니다",
      "생성원이 초월수이다"
    ],
    "en": [
      "Why is every automorphism of \\(\\mathbb Q(\\sqrt[3]{7})\\subset\\mathbb R\\) fixing the rationals trivial?",
      "The unique real root of \\(x^3-7\\) is the only root in the extension, so the generator is fixed.",
      "Every degree-three extension has trivial automorphisms",
      "The other roots of the minimal polynomial are nonreal",
      "The generator is transcendental"
    ]
  },
  "ga01b.fraleigh-s48-fixed-fields.q01": {
    "source": [
      "체 자기동형 \\(\\sigma\\)의 고정체는?",
      "고정체는 자기동형 아래에서 값이 변하지 않는 원소들의 집합이다.",
      "\\(\\{a:\\sigma(a)=a\\}\\)",
      "\\(\\{a:\\sigma(a)=0\\}\\)",
      "\\(\\{a:\\sigma(a)=-a\\}\\)"
    ],
    "en": [
      "What is the fixed field of a field automorphism \\(\\sigma\\)?",
      "The fixed field consists of the elements unchanged by the automorphism.",
      "\\(\\{a:\\sigma(a)=a\\}\\)",
      "\\(\\{a:\\sigma(a)=0\\}\\)",
      "\\(\\{a:\\sigma(a)=-a\\}\\)"
    ]
  },
  "ga01b.fraleigh-s48-fixed-fields.q02": {
    "source": [
      "\\(\\sigma\\)가 \\(\\mathbb Q(\\sqrt5)\\)의 자기동형으로 \\(\\sigma(\\sqrt5)=-\\sqrt5\\)이다. \\((3+2\\sqrt5)\\sigma(3+2\\sqrt5)\\)는?",
      "켤레의 곱이므로 9-20이다."
    ],
    "en": [
      "Let \\(\\sigma\\) be the automorphism of \\(\\mathbb Q(\\sqrt5)\\) with \\(\\sigma(\\sqrt5)=-\\sqrt5\\). Compute \\((3+2\\sqrt5)\\sigma(3+2\\sqrt5)\\).",
      "This is the product of conjugates, giving 9-20."
    ]
  },
  "ga01b.fraleigh-s48-fixed-fields.q03": {
    "source": [
      "\\(\\mathbb Q(\\sqrt2,\\sqrt3)\\)에서 \\(\\sqrt2\\)의 부호만 바꾸는 자기동형의 고정체는?",
      "기저 \\(1,\\sqrt2,\\sqrt3,\\sqrt6\\)에서 \\(\\sqrt2,\\sqrt6\\)의 계수가 0이어야 고정된다.",
      "\\(\\mathbb Q(\\sqrt3)\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q(\\sqrt6)\\)"
    ],
    "en": [
      "In \\(\\mathbb Q(\\sqrt2,\\sqrt3)\\), what is the fixed field of the automorphism changing only the sign of \\(\\sqrt2\\)?",
      "In the basis \\(1,\\sqrt2,\\sqrt3,\\sqrt6\\), the coefficients of \\(\\sqrt2,\\sqrt6\\) must vanish for an element to be fixed.",
      "\\(\\mathbb Q(\\sqrt3)\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q(\\sqrt6)\\)"
    ]
  },
  "ga01b.fraleigh-s49-transport-polynomials.q01": {
    "source": [
      "체 동형 \\(\\sigma:F\\to F'\\)가 유도하는 다항식환 동형은 어떻게 정의하는가?",
      "다항식의 각 계수에 \\(\\sigma\\)를 적용하고 부정원은 그대로 둔다.",
      "상수항에만 적용한다",
      "지수에만 적용한다",
      "\\(\\sum a_i x^i\\mapsto\\sum\\sigma(a_i)x^i\\)"
    ],
    "en": [
      "How is the polynomial-ring isomorphism induced by a field isomorphism \\(\\sigma:F\\to F'\\) defined?",
      "Apply \\(\\sigma\\) to each coefficient and leave the indeterminate unchanged.",
      "Apply it only to the constant term",
      "Apply it only to exponents",
      "\\(\\sum a_i x^i\\mapsto\\sum\\sigma(a_i)x^i\\)"
    ]
  },
  "ga01b.fraleigh-s49-transport-polynomials.q02": {
    "source": [
      "체 동형으로 계수를 옮겼을 때 기약다항식의 기약성은 어떻게 되는가?",
      "인수분해가 생기면 역동형으로 원래 다항식의 인수분해를 얻는다.",
      "항상 사라진다",
      "보존된다",
      "차수가 1일 때만 보존된다"
    ],
    "en": [
      "What happens to irreducibility when polynomial coefficients are transported by a field isomorphism?",
      "Any factorization could be pulled back by the inverse isomorphism to factor the original polynomial.",
      "It is always lost",
      "It is preserved",
      "It is preserved only in degree one"
    ]
  },
  "ga01b.fraleigh-s49-transport-polynomials.q03": {
    "source": [
      "\\(\\sigma\\)는 \\(\\mathbb Q(\\sqrt3)\\)에서 \\(\\sqrt3\\)의 부호를 바꾼다. \\(f=x^2+(4+\\sqrt3)x+2\\sqrt3\\)의 계수를 옮긴 다항식에서 상수항의 \\(\\sqrt3\\) 계수는?",
      "상수항 \\(2\\sqrt3\\)은 \\(-2\\sqrt3\\)으로 간다."
    ],
    "en": [
      "Let \\(\\sigma\\) change the sign of \\(\\sqrt3\\) in \\(\\mathbb Q(\\sqrt3)\\). In the coefficientwise image of \\(f=x^2+(4+\\sqrt3)x+2\\sqrt3\\), what is the coefficient of \\(\\sqrt3\\) in the constant term?",
      "The constant term \\(2\\sqrt3\\) maps to \\(-2\\sqrt3\\)."
    ]
  },
  "ga01b.fraleigh-s49-simple-extension.q01": {
    "source": [
      "\\(\\alpha\\)가 F 위 대수적이고 최소다항식이 p일 때 \\(F(\\alpha)\\)를 나타내는 몫환은?",
      "평가 준동형의 핵은 최소다항식이 생성하는 아이디얼이다.",
      "\\(F[x]/(p)\\)",
      "\\(F[x]/(x)\\) 항상",
      "\\(F[x]\\)"
    ],
    "en": [
      "If \\(\\alpha\\) is algebraic over F with minimal polynomial p, which quotient represents \\(F(\\alpha)\\)?",
      "The evaluation homomorphism has kernel generated by the minimal polynomial.",
      "\\(F[x]/(p)\\)",
      "\\(F[x]/(x)\\) always",
      "\\(F[x]\\)"
    ]
  },
  "ga01b.fraleigh-s49-simple-extension.q02": {
    "source": [
      "\\(\\sigma:F\\to E\\)가 체 동형이고 \\(p\\)가 \\(\\alpha\\)의 F 위 최소다항식이다. \\(\\beta\\)가 계수별 상 \\(\\sigma(p)\\)의 근이라면 어떤 동형이 존재하는가?",
      "동형 확장 정리로 \\(\\sigma\\)를 확장하고 \\(\\alpha\\)를 \\(\\beta\\)로 보내는 동형이 존재한다.",
      "\\(F[x]\\to E(\\beta)\\)",
      "\\(F(\\alpha)\\to E\\) 항상",
      "\\(F(\\alpha)\\to E(\\beta)\\)"
    ],
    "en": [
      "Let \\(\\sigma:F\\to E\\) be a field isomorphism, and let \\(p\\) be the minimal polynomial of \\(\\alpha\\) over F. If \\(\\beta\\) is a root of the coefficientwise image \\(\\sigma(p)\\), which isomorphism exists?",
      "The isomorphism extension theorem gives an isomorphism extending \\(\\sigma\\) and sending \\(\\alpha\\) to \\(\\beta\\).",
      "\\(F[x]\\to E(\\beta)\\)",
      "\\(F(\\alpha)\\to E\\) always",
      "\\(F(\\alpha)\\to E(\\beta)\\)"
    ]
  },
  "ga01b.fraleigh-s49-simple-extension.q03": {
    "source": [
      "\\(\\mathbb Q(\\sqrt{13})\\to\\mathbb C\\)인 유리수를 고정하는 체 매장이 \\(\\sqrt{13}\\)을 13으로 보낼 수 있다.",
      "상은 \\(x^2-13\\)의 근이어야 하는데 13은 근이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "An embedding \\(\\mathbb Q(\\sqrt{13})\\to\\mathbb C\\) fixing the rationals can send \\(\\sqrt{13}\\) to 13.",
      "The image must be a root of \\(x^2-13\\), but 13 is not a root.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s49-extension-uniqueness.q01": {
    "source": [
      "\\(F(\\alpha)\\)에서 F 위의 체 매장을 유일하게 결정하는 추가 정보는?",
      "모든 원소는 생성원에 대한 유리식으로 나타난다.",
      "정의역의 원소 수",
      "공역의 표수만",
      "\\(\\alpha\\)의 상"
    ],
    "en": [
      "What additional information uniquely determines a field embedding of \\(F(\\alpha)\\) once its restriction to F is fixed?",
      "Every element can be written as a rational expression in the generator.",
      "The cardinality of the domain",
      "Only the characteristic of the codomain",
      "The image of \\(\\alpha\\)"
    ]
  },
  "ga01b.fraleigh-s49-extension-uniqueness.q02": {
    "source": [
      "\\(\\mathbb Q(\\sqrt[3]{11})\\)에서 복소수체로 가는 유리수를 고정하는 매장의 수는?",
      "아이젠슈타인 판정법으로 최소다항식은 \\(x^3-11\\)이며 서로 다른 복소근 세 개가 각각 매장을 정한다."
    ],
    "en": [
      "How many embeddings of \\(\\mathbb Q(\\sqrt[3]{11})\\) into the complex field fix the rationals?",
      "Eisenstein’s criterion gives minimal polynomial \\(x^3-11\\); its three distinct complex roots each determine an embedding."
    ]
  },
  "ga01b.fraleigh-s49-extension-uniqueness.q03": {
    "source": [
      "\\(\\alpha\\)의 F 위 최소다항식 차수가 5이고 대수적으로 닫힌 체 L이 F를 포함한다. F-매장 \\(F(\\alpha)\\to L\\)의 수가 5보다 작을 수 있는 이유는?",
      "매장은 서로 다른 근과 대응하므로 최소다항식에 중근이 있으면 그 수가 차수보다 작다.",
      "모든 매장은 생성원을 0으로 보낸다",
      "대수적으로 닫힌 체에는 다항식의 근이 없다",
      "최소다항식이 중근을 가질 수 있다"
    ],
    "en": [
      "Suppose the minimal polynomial of \\(\\alpha\\) over F has degree 5 and an algebraically closed field L contains F. Why might there be fewer than five F-embeddings \\(F(\\alpha)\\to L\\)?",
      "Embeddings correspond to distinct roots, so repeated roots make their number smaller than the degree.",
      "Every embedding maps the generator to zero",
      "An algebraically closed field has no roots of polynomials",
      "The minimal polynomial can have repeated roots"
    ]
  },
  "ga01b.fraleigh-s52-pure-inseparability.q01": {
    "source": [
      "표수 \\(p>0\\)인 체 F 위 대수적 원소 \\(\\alpha\\)가 순수 비분리라는 조건은?",
      "어떤 음이 아닌 정수 n에 대해 \\(\\alpha^{p^n}\\)이 F에 속한다.",
      "\\(\\alpha^{p^n}\\in F\\)인 n이 존재",
      "최소다항식이 항상 일차",
      "\\(\\alpha^n=1\\)인 n만 존재"
    ],
    "en": [
      "What condition makes an algebraic element \\(\\alpha\\) purely inseparable over a field F of characteristic \\(p>0\\)?",
      "For some nonnegative integer n, \\(\\alpha^{p^n}\\) belongs to F.",
      "There exists n with \\(\\alpha^{p^n}\\in F\\)",
      "The minimal polynomial is always linear",
      "Only that there exists n with \\(\\alpha^n=1\\)"
    ]
  },
  "ga01b.fraleigh-s52-pure-inseparability.q02": {
    "source": [
      "순수 비분리 확대란 무엇인가?",
      "확대체의 모든 원소가 기초체 위 순수 비분리인 대수적 확대이다.",
      "모든 원소가 기초체 위 순수 비분리인 확대",
      "모든 최소다항식이 서로 다른 근을 갖는 확대",
      "모든 원소가 초월적인 확대"
    ],
    "en": [
      "What is a purely inseparable extension?",
      "It is an algebraic extension in which every element is purely inseparable over the base field.",
      "An extension in which every element is purely inseparable over the base field",
      "An extension in which every minimal polynomial has distinct roots",
      "An extension in which all elements are transcendental"
    ]
  },
  "ga01b.fraleigh-s52-pure-inseparability.q03": {
    "source": [
      "표수 0인 체는 자명하지 않은 순수 비분리 대수적 확대를 가질 수 있다.",
      "표수 0에서는 모든 대수적 확대가 분리적이며 순수 비분리성과 분리성을 동시에 가지면 자명하다.",
      "참",
      "거짓"
    ],
    "en": [
      "A field of characteristic zero can have a nontrivial purely inseparable algebraic extension.",
      "Every algebraic extension in characteristic zero is separable, and an extension that is both separable and purely inseparable is trivial.",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s52-frobenius-roots.q01": {
    "source": [
      "표수 5인 체에서 \\((a+b)^5\\)는?",
      "중간 이항계수들이 5의 배수여서 모두 사라진다.",
      "\\(a^5-b^5\\)",
      "\\(a^5+b^5\\)",
      "\\(5a+5b\\)"
    ],
    "en": [
      "In a field of characteristic 5, what is \\((a+b)^5\\)?",
      "The intermediate binomial coefficients are multiples of 5 and vanish.",
      "\\(a^5-b^5\\)",
      "\\(a^5+b^5\\)",
      "\\(5a+5b\\)"
    ]
  },
  "ga01b.fraleigh-s52-frobenius-roots.q02": {
    "source": [
      "\\(t\\)가 초월원일 때 \\(\\mathbb F_3(t)\\) 위 \\(x^9-t\\)의 대수적 폐포에서 서로 다른 근의 수는?",
      "한 근을 \\(\\alpha\\)라 하면 \\(x^9-t=(x-\\alpha)^9\\)이다."
    ],
    "en": [
      "For transcendental \\(t\\), how many distinct roots does \\(x^9-t\\) have in an algebraic closure of \\(\\mathbb F_3(t)\\)?",
      "If \\(\\alpha\\) is a root, then \\(x^9-t=(x-\\alpha)^9\\)."
    ]
  },
  "ga01b.fraleigh-s52-frobenius-roots.q03": {
    "source": [
      "표수 \\(p>0\\)에서 \\(a\\)가 F의 원소이다. 대수적 폐포 안의 \\(x^p-a\\)의 근 두 개 \\(u,v\\)는 왜 같은가?",
      "\\((u-v)^p=u^p-v^p=0\\)이고 체에는 0이 아닌 멱영원소가 없다.",
      "\\((u-v)^p=0\\)이므로 \\(u=v\\)",
      "모든 체의 원소가 서로 같으므로",
      "\\(u^p=v^p\\)이면 항상 \\(u=-v\\)"
    ],
    "en": [
      "In characteristic \\(p>0\\), let \\(a\\in F\\). Why must two roots \\(u,v\\) of \\(x^p-a\\) in an algebraic closure coincide?",
      "We have \\((u-v)^p=u^p-v^p=0\\), and a field has no nonzero nilpotent elements.",
      "\\((u-v)^p=0\\) implies \\(u=v\\)",
      "All elements of a field are equal",
      "\\(u^p=v^p\\) always implies \\(u=-v\\)"
    ]
  },
  "ga01b.fraleigh-s52-degrees-and-embeddings.q01": {
    "source": [
      "순수 비분리 확대의 기초체를 고정하는 대수적 폐포로의 매장은 몇 개 존재하는가?",
      "각 원소는 기초체 원소의 p-거듭제곱근으로서 유일하게 결정된다.",
      "정확히 하나",
      "하나도 없다",
      "확대 차수만큼 항상 존재"
    ],
    "en": [
      "How many embeddings of a purely inseparable extension into an algebraic closure fix the base field?",
      "Each element is uniquely determined as a p-power root of an element of the base field.",
      "Exactly one",
      "None",
      "Always as many as the extension degree"
    ]
  },
  "ga01b.fraleigh-s52-degrees-and-embeddings.q02": {
    "source": [
      "\\(t\\)가 초월원이고 \\(\\alpha^{16}=t\\)이다. \\([\\mathbb F_2(t)(\\alpha):\\mathbb F_2(t)]\\)는?",
      "\\(x^{16}-t\\)는 \\(\\mathbb F_2[t]\\)에서 소원소 t에 대한 아이젠슈타인 판정법을 만족한다."
    ],
    "en": [
      "Let \\(t\\) be transcendental and \\(\\alpha^{16}=t\\). Find \\([\\mathbb F_2(t)(\\alpha):\\mathbb F_2(t)]\\).",
      "The polynomial \\(x^{16}-t\\) satisfies Eisenstein’s criterion at the prime element t in \\(\\mathbb F_2[t]\\)."
    ]
  },
  "ga01b.fraleigh-s52-degrees-and-embeddings.q03": {
    "source": [
      "유한 순수 비분리 확대 \\(E/F\\)가 표수 \\(p>0\\)에서 가질 수 있는 차수의 형태는?",
      "순수 비분리 원소를 차례로 첨가하면 각 단계의 차수는 p의 거듭제곱이다.",
      "항상 p+1",
      "\\(p^n\\) (\\(n\\ge0\\))",
      "p와 서로소인 정수만"
    ],
    "en": [
      "What form can the degree of a finite purely inseparable extension \\(E/F\\) in characteristic \\(p>0\\) take?",
      "Adjoining purely inseparable elements successively yields degrees that are powers of p at every step.",
      "Always p+1",
      "\\(p^n\\) (\\(n\\ge0\\))",
      "Only integers coprime to p"
    ]
  },
  "ga01b.fraleigh-s54-biquadratic.q01": {
    "source": [
      "\\(K=\\mathbb Q(\\sqrt2,\\sqrt7)\\)의 갈루아군을 생성하는 두 자기동형은?",
      "두 제곱근의 부호를 독립적으로 바꾸는 사상이 자기동형이다.",
      "두 제곱근을 모두 0으로 보내는 사상",
      "각각 한 제곱근의 부호만 바꾸는 사상",
      "두 제곱근을 서로 바꾸는 사상과 항등"
    ],
    "en": [
      "Which two automorphisms generate the Galois group of \\(K=\\mathbb Q(\\sqrt2,\\sqrt7)\\)?",
      "The two independent sign changes of the square roots are automorphisms.",
      "The map sending both square roots to zero",
      "The maps changing the sign of just one square root each",
      "The map interchanging the square roots and the identity"
    ]
  },
  "ga01b.fraleigh-s54-biquadratic.q02": {
    "source": [
      "\\(\\mathbb Q(\\sqrt3,\\sqrt{13})/\\mathbb Q\\)의 이차 중간체의 개수는?",
      "갈루아군은 Klein 4원군이며 위수 2인 부분군이 세 개이다."
    ],
    "en": [
      "How many quadratic intermediate fields does \\(\\mathbb Q(\\sqrt3,\\sqrt{13})/\\mathbb Q\\) have?",
      "The Galois group is the Klein four-group, which has three subgroups of order 2."
    ]
  },
  "ga01b.fraleigh-s54-biquadratic.q03": {
    "source": [
      "\\(\\mathbb Q(\\sqrt2,\\sqrt{11})\\)에서 두 제곱근의 부호를 동시에 바꾸는 자기동형의 고정체는?",
      "두 근의 곱 \\(\\sqrt{22}\\)는 고정되며 고정체 차수는 2이다.",
      "\\(\\mathbb Q(\\sqrt{11})\\)",
      "\\(\\mathbb Q(\\sqrt{22})\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)"
    ],
    "en": [
      "What is the fixed field of the automorphism of \\(\\mathbb Q(\\sqrt2,\\sqrt{11})\\) changing the signs of both square roots?",
      "The product \\(\\sqrt{22}\\) is fixed, and the fixed field has degree 2.",
      "\\(\\mathbb Q(\\sqrt{11})\\)",
      "\\(\\mathbb Q(\\sqrt{22})\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)"
    ]
  },
  "ga01b.fraleigh-s54-cubic-splitting.q01": {
    "source": [
      "\\(x^3-5\\)의 유리수 위 분해체를 얻는 데 실근 \\(\\alpha=\\sqrt[3]5\\) 외에 첨가하면 충분한 원소는?",
      "원시 3차 단위근 \\(\\omega\\)를 첨가하면 근은 \\(\\alpha,\\omega\\alpha,\\omega^2\\alpha\\)이다.",
      "유리수 5",
      "항상 원시 5차 단위근",
      "원시 3차 단위근"
    ],
    "en": [
      "Besides the real root \\(\\alpha=\\sqrt[3]5\\), what element suffices to obtain the splitting field of \\(x^3-5\\) over the rationals?",
      "Adjoining a primitive cube root of unity \\(\\omega\\) gives the roots \\(\\alpha,\\omega\\alpha,\\omega^2\\alpha\\).",
      "The rational number 5",
      "Always a primitive fifth root of unity",
      "A primitive cube root of unity"
    ]
  },
  "ga01b.fraleigh-s54-cubic-splitting.q02": {
    "source": [
      "\\(x^3-17\\)의 유리수 위 분해체의 확대 차수는?",
      "실근을 첨가하면 차수 3이며 비실수 원시 3차 단위근을 첨가하면 차수가 2배가 된다."
    ],
    "en": [
      "What is the degree over the rationals of the splitting field of \\(x^3-17\\)?",
      "Adjoining the real root gives degree 3; adjoining a nonreal primitive cube root of unity doubles the degree."
    ]
  },
  "ga01b.fraleigh-s54-cubic-splitting.q03": {
    "source": [
      "\\(x^3-5\\)의 유리수 위 분해체의 갈루아군은 아벨군이다.",
      "기약 삼차식의 분해체 차수가 6이므로 갈루아군은 비아벨군 \\(S_3\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The Galois group of the splitting field of \\(x^3-5\\) over the rationals is abelian.",
      "The irreducible cubic has splitting field of degree 6, so its Galois group is the nonabelian group \\(S_3\\).",
      "True",
      "False"
    ]
  },
  "ga01b.fraleigh-s54-galois-correspondence.q01": {
    "source": [
      "유한 갈루아 확대 \\(K/F\\)의 중간체 M에 대해 \\(M/F\\)가 갈루아 확대일 조건은?",
      "갈루아 대응에 의해 M에 대응하는 부분군이 전체 갈루아군에서 정규여야 한다.",
      "대응 부분군이 무조건 순환군",
      "대응 부분군의 위수가 항상 1",
      "\\(\\operatorname{Gal}(K/M)\\trianglelefteq\\operatorname{Gal}(K/F)\\)"
    ],
    "en": [
      "For an intermediate field M of a finite Galois extension \\(K/F\\), when is \\(M/F\\) Galois?",
      "By the Galois correspondence, the subgroup corresponding to M must be normal in the full Galois group.",
      "The corresponding subgroup must be cyclic",
      "The corresponding subgroup always has order 1",
      "\\(\\operatorname{Gal}(K/M)\\trianglelefteq\\operatorname{Gal}(K/F)\\)"
    ]
  },
  "ga01b.fraleigh-s54-galois-correspondence.q02": {
    "source": [
      "갈루아군이 \\(S_3\\)인 유한 갈루아 확대에서 기초체 위 차수가 3인 중간체는 몇 개인가?",
      "지수 3인 부분군은 위수 2이며 세 전치가 각각 그러한 부분군을 생성한다."
    ],
    "en": [
      "In a finite Galois extension with Galois group \\(S_3\\), how many intermediate fields have degree 3 over the base field?",
      "Subgroups of index 3 have order 2; each of the three transpositions generates one."
    ]
  },
  "ga01b.fraleigh-s54-galois-correspondence.q03": {
    "source": [
      "갈루아군이 \\(S_3\\)인 유한 갈루아 확대에서 유일한 이차 중간체에 대응하는 부분군은?",
      "지수 2인 부분군은 위수 3인 교대군이며 유일하다.",
      "항등원만 포함하는 부분군",
      "전치 하나가 생성하는 부분군",
      "\\(A_3\\)"
    ],
    "en": [
      "Which subgroup corresponds to the unique quadratic intermediate field of a finite Galois extension with Galois group \\(S_3\\)?",
      "The unique subgroup of index 2 is the alternating group of order 3.",
      "The trivial subgroup",
      "A subgroup generated by a transposition",
      "\\(A_3\\)"
    ]
  }
});
