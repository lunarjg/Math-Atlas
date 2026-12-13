// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "measure-bartle-04.ch12.q01": {
    "source": [
      "실수선에서 유리수 집합의 르베그 외측도는?",
      "유리수를 열거하고 각 점을 길이 \\(\\varepsilon 2^{-n}\\)인 구간으로 덮으면 총 길이는 \\(\\varepsilon\\) 이하이다.",
      "0",
      "1",
      "무한대",
      "정의되지 않음"
    ],
    "en": [
      "What is the Lebesgue outer measure of the rationals in the real line?",
      "Enumerate the rationals and cover the nth point by an interval of length \\(\\varepsilon 2^{-n}\\). The total length is at most \\(\\varepsilon\\).",
      "0",
      "1",
      "Infinity",
      "Undefined"
    ]
  },
  "measure-bartle-04.ch12.q02": {
    "source": [
      "외측도 \\(\\mu^*\\)에 대해 \\(A\\subset B\\), \\(\\mu^*(B)=0\\)이다. 반드시 성립하는 것은?",
      "단조성과 비음성에 의해 \\(0\\leq\\mu^*(A)\\leq0\\)이다.",
      "A는 공집합이다.",
      "A는 유한집합이다.",
      "\\(\\mu^*(A)=0\\)",
      "A=B"
    ],
    "en": [
      "For an outer measure \\(\\mu^*\\), suppose \\(A\\subset B\\) and \\(\\mu^*(B)=0\\). What must hold?",
      "Monotonicity and nonnegativity give \\(0\\leq\\mu^*(A)\\leq0\\).",
      "A is empty.",
      "A is finite.",
      "\\(\\mu^*(A)=0\\)",
      "A=B"
    ]
  },
  "measure-bartle-04.ch12.q03": {
    "source": [
      "르베그 외측도로 \\([0,3]\\cup[2,7]\\)의 외측도를 구하라. 답은 정수로 입력하라.",
      "합집합은 \\([0,7]\\)이고 구간의 외측도는 길이이다."
    ],
    "en": [
      "Find the Lebesgue outer measure of \\([0,3]\\cup[2,7]\\). Enter an integer.",
      "The union is \\([0,7]\\), and the outer measure of an interval is its length."
    ]
  },
  "measure-bartle-04.ch12.q04": {
    "source": [
      "집합 \\(X\\)의 부분집합에 대해 \\(\\nu(A)=0\\) (A가 가산), 그 외에는 1로 정의한다. 옳은 것은?",
      "가산집합의 가산 합집합은 가산이다. 합집합이 비가산이면 적어도 한 항의 값이 1이다. 공집합 조건과 단조성도 성립한다.",
      "단조성이 실패한다.",
      "외측도이다.",
      "가산 준가법성이 실패한다.",
      "공집합의 값은 1이다."
    ],
    "en": [
      "On subsets of \\(X\\), define \\(\\nu(A)=0\\) if A is countable and 1 otherwise. Which is correct?",
      "A countable union of countable sets is countable. If the union is uncountable, at least one term has value 1. The empty-set condition and monotonicity also hold.",
      "Monotonicity fails.",
      "It is an outer measure.",
      "Countable subadditivity fails.",
      "The empty set has value 1."
    ]
  },
  "measure-bartle-04.ch12.q05": {
    "source": [
      "모든 자연수 n에 대해 \\(\\mu^*(A_n)=0\\)이면 \\(\\mu^*(\\bigcup_n A_n)=0\\)이다.",
      "가산 준가법성으로 합집합의 값은 0 이하이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(\\mu^*(A_n)=0\\) for every positive integer n, then \\(\\mu^*(\\bigcup_n A_n)=0\\).",
      "Countable subadditivity bounds the value of the union above by zero.",
      "True",
      "False"
    ]
  },
  "measure-bartle-04.ch12.q06": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)에서 덮개로 \\(\\{a,b\\},\\{b,c\\},X\\)만 허용하고 비용은 각각 2, 3, 6이다. 덮개 비용 합의 하한으로 만든 외측도에서 \\(\\mu^*(X)\\)와 \\(\\mu^*(\\{b\\})\\)의 순서쌍은?",
      "X는 전체 집합 하나 또는 두 작은 집합 모두로 덮어야 하므로 최소 비용은 5이다. b는 첫 집합으로 비용 2에 덮인다.",
      "(6,2)",
      "(5,3)",
      "(6,3)",
      "(5,2)"
    ],
    "en": [
      "On \\(X=\\{a,b,c\\}\\), allow only the covering sets \\(\\{a,b\\},\\{b,c\\},X\\), with costs 2, 3, 6 respectively. For the outer measure obtained by taking the infimum of total covering costs, what is the ordered pair \\( (\\mu^*(X),\\mu^*(\\{b\\}))\\)?",
      "Covering X requires either the whole set or both smaller sets, so the minimum cost is 5. The first set covers b at cost 2.",
      "(6,2)",
      "(5,3)",
      "(6,3)",
      "(5,2)"
    ]
  },
  "measure-bartle-04.ch12.q07": {
    "source": [
      "\\(X=\\{a,b,c\\}\\) 위의 두 측도 \\(\\mu_1,\\mu_2\\)가 \\(a,b,c\\)에 각각 질량 \\((4,4,0)\\), \\((3,3,7)\\)을 준다. 외측도 \\(\\nu(S)=\\max\\{\\mu_1(S),\\mu_2(S)\\}\\)에 대해 \\(X\\)를 비어 있지 않은 두 집합 \\(E,F\\)로 분할할 때 \\(\\nu(E)+\\nu(F)\\)의 최솟값을 정수로 입력하라.",
      "어느 분할에서나 한 부분은 한원소 집합이다. 그 원소가 \\(a\\)나 \\(b\\)이면 비용 합은 \\(4+10=14\\)이고, \\(c\\)이면 \\(7+8=15\\)이므로 최솟값은 14이다."
    ],
    "en": [
      "Two measures \\(\\mu_1,\\mu_2\\) on \\(X=\\{a,b,c\\}\\) assign masses \\((4,4,0)\\) and \\((3,3,7)\\), respectively, to \\(a,b,c\\). For the outer measure \\(\\nu(S)=\\max\\{\\mu_1(S),\\mu_2(S)\\}\\), enter the minimum of \\(\\nu(E)+\\nu(F)\\) over partitions of \\(X\\) into two nonempty sets \\(E,F\\). Enter an integer.",
      "In every partition one part is a singleton. With singleton \\(a\\) or \\(b\\), the sum is \\(4+10=14\\); with singleton \\(c\\), it is \\(7+8=15\\). Thus the minimum is 14."
    ]
  },
  "measure-bartle-04.ch12.q08": {
    "source": [
      "무한집합 X에서 유한집합의 값은 0, 무한집합의 값은 1인 함수가 있다. X가 가산무한일 때 외측도가 아닌 이유는?",
      "한원소 집합의 가산 합집합 X의 값은 1이지만 각 항의 값의 합은 0이다.",
      "비음성이 실패한다.",
      "유한 준가법성이 실패한다.",
      "가산 준가법성이 실패한다.",
      "단조성이 실패한다."
    ],
    "en": [
      "On a countably infinite set X, a function assigns 0 to finite sets and 1 to infinite sets. Why is it not an outer measure?",
      "The countable union of singletons is X, of value 1, but the sum of their values is 0.",
      "Nonnegativity fails.",
      "Finite subadditivity fails.",
      "Countable subadditivity fails.",
      "Monotonicity fails."
    ]
  },
  "measure-bartle-04.ch12.q09": {
    "source": [
      "외측도에서 \\(\\mu^*(A)=9\\), \\(\\mu^*(B)=4\\), \\(\\mu^*(A\\cup B)=11\\)이다. \\(\\mu^*(A\\setminus B)\\)의 가능한 최솟값을 모든 외측도와 집합에 걸쳐 구하라. 답은 정수로 입력하라.",
      "합집합을 차집합과 B로 덮으면 하한은 7이다. 세 점에 각각 7,2,2의 질량을 주고 A는 첫 두 점, B는 마지막 두 점으로 택하면 달성된다."
    ],
    "en": [
      "For an outer measure, suppose \\(\\mu^*(A)=9\\), \\(\\mu^*(B)=4\\), and \\(\\mu^*(A\\cup B)=11\\). Find the smallest possible value of \\(\\mu^*(A\\setminus B)\\) over all outer measures and sets. Enter an integer.",
      "Covering the union by the difference and B gives the lower bound 7. It is attained by assigning masses 7, 2, 2 to three points and taking A as the first two and B as the last two."
    ]
  },
  "measure-bartle-04.ch16.q01": {
    "source": [
      "외측도 \\(\\mu^*\\)에서 E가 Carathéodory 가측이면 임의의 T에 대해 성립하는 식은?",
      "가측성의 정의는 E와 그 여집합에 의한 모든 T의 분할에서 등식이 성립하는 것이다.",
      "\\(\\mu^*(T)=\\mu^*(E)\\)",
      "\\(\\mu^*(T)=\\mu^*(T\\cap E)+\\mu^*(T\\setminus E)\\)",
      "\\(\\mu^*(T\\cap E)=0\\)",
      "\\(\\mu^*(T\\setminus E)=0\\)"
    ],
    "en": [
      "If E is Carathéodory measurable for an outer measure \\(\\mu^*\\), which identity holds for every T?",
      "Measurability is defined by equality for the partition of every T by E and its complement.",
      "\\(\\mu^*(T)=\\mu^*(E)\\)",
      "\\(\\mu^*(T)=\\mu^*(T\\cap E)+\\mu^*(T\\setminus E)\\)",
      "\\(\\mu^*(T\\cap E)=0\\)",
      "\\(\\mu^*(T\\setminus E)=0\\)"
    ]
  },
  "measure-bartle-04.ch16.q02": {
    "source": [
      "\\(\\mu^*(T)=13\\)이고 E는 Carathéodory 가측이며 \\(\\mu^*(T\\cap E)=5\\)이다. \\(\\mu^*(T\\setminus E)\\)는? 답은 정수로 입력하라.",
      "가측 분할의 등식으로 13에서 5를 빼면 8이다."
    ],
    "en": [
      "Suppose \\(\\mu^*(T)=13\\), E is Carathéodory measurable, and \\(\\mu^*(T\\cap E)=5\\). Find \\(\\mu^*(T\\setminus E)\\). Enter an integer.",
      "The measurable partition identity gives 13 minus 5, which is 8."
    ]
  },
  "measure-bartle-04.ch16.q03": {
    "source": [
      "두 점 이상인 X에서 공집합의 값은 0, 모든 비공집합의 값은 1인 외측도를 생각하자. 가측집합은?",
      "비자명한 E에 대해 T=X로 두면 분할의 합은 2이지만 전체 값은 1이다. 공집합과 X는 가측이다.",
      "공집합과 X만",
      "모든 부분집합",
      "모든 한원소 집합",
      "모든 유한집합"
    ],
    "en": [
      "On X with at least two points, consider the outer measure assigning 0 to the empty set and 1 to every nonempty set. Which sets are measurable?",
      "For nontrivial E, taking T=X gives a partition sum of 2 but a total value of 1. The empty set and X are measurable.",
      "Only the empty set and X",
      "All subsets",
      "All singletons",
      "All finite sets"
    ]
  },
  "measure-bartle-04.ch16.q04": {
    "source": [
      "외측도에서 \\(\\mu^*(N)=0\\)이다. 임의의 A에 대해 반드시 성립하는 것은?",
      "단조성과 준가법성으로 \\(\\mu^*(A\\setminus N)\\leq\\mu^*(A)\\leq\\mu^*(A\\setminus N)+0\\)이다.",
      "A는 가측이다.",
      "N은 공집합이다.",
      "\\(\\mu^*(A)=0\\)",
      "\\(\\mu^*(A\\setminus N)=\\mu^*(A)\\)"
    ],
    "en": [
      "For an outer measure, suppose \\(\\mu^*(N)=0\\). What must hold for every A?",
      "Monotonicity and subadditivity give \\(\\mu^*(A\\setminus N)\\leq\\mu^*(A)\\leq\\mu^*(A\\setminus N)+0\\).",
      "A is measurable.",
      "N is empty.",
      "\\(\\mu^*(A)=0\\)",
      "\\(\\mu^*(A\\setminus N)=\\mu^*(A)\\)"
    ]
  },
  "measure-bartle-04.ch16.q05": {
    "source": [
      "서로소인 두 집합 중 하나가 Carathéodory 가측이면 두 집합의 합집합에 대해 외측도의 가법성이 성립한다.",
      "가측인 집합을 E, 합집합을 T로 두고 가측성 등식을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If one of two disjoint sets is Carathéodory measurable, the outer measure is additive on their union.",
      "Take E to be the measurable set and T to be the union, and apply the measurability identity.",
      "True",
      "False"
    ]
  },
  "measure-bartle-04.ch16.q06": {
    "source": [
      "\\(\\mu^*(X)=\\infty\\)이고 E와 그 여집합의 외측도도 모두 무한대이다. 이 정보로 E의 가측성을 판단하면?",
      "T=X에서 등식은 성립하지만 모든 T에 대한 검사가 필요하다. 예를 들어 무한 계수측도에서는 모든 집합이 가측이다. 반면 자연수의 무한 쌍 분할에서 만나는 쌍의 개수를 세는 외측도는 각 쌍을 가르는 E를 가측으로 만들지 않는다.",
      "반드시 가측",
      "반드시 비가측",
      "판단할 수 없다.",
      "E는 영집합이다."
    ],
    "en": [
      "Suppose \\(\\mu^*(X)=\\infty\\) and both E and its complement have infinite outer measure. What can be concluded about measurability of E from this information?",
      "Equality holds for T=X, but every T must be tested. For example, counting measure makes every set measurable. In contrast, the outer measure counting the number of pairs met in a partition of the positive integers into pairs does not make a set splitting every pair measurable.",
      "Necessarily measurable",
      "Necessarily nonmeasurable",
      "Cannot be determined",
      "E is null"
    ]
  },
  "measure-bartle-04.ch16.q07": {
    "source": [
      "X가 서로소인 세 블록으로 분할되고 크기는 각각 2,3,4이다. 외측도는 집합이 만나는 블록의 개수이다. Carathéodory 가측 부분집합은 몇 개인가? 답은 정수로 입력하라.",
      "블록을 가르면 그 블록을 T로 택할 때 1이 2로 분할된다. 블록의 합집합은 모든 T에서 블록 수가 정확히 분할된다. 따라서 가측집합은 블록의 합집합뿐이며 \\(2^3=8\\)개이다."
    ],
    "en": [
      "X is partitioned into three disjoint blocks of sizes 2, 3, and 4. The outer measure counts the blocks a set meets. How many Carathéodory measurable subsets are there? Enter an integer.",
      "Splitting a block gives 1 versus 2 when that block is used as T. Unions of blocks partition the block count exactly for every T. Thus precisely the unions of blocks are measurable, giving \\(2^3=8\\)."
    ]
  },
  "measure-bartle-04.ch16.q08": {
    "source": [
      "외측도 \\(\\mu^*\\)에서 서로소인 가측집합 \\(E_n\\)과 임의의 T에 대해 \\(\\mu^*(T\\cap\\bigcup_n E_n)\\)을 구하는 올바른 방법은?",
      "\\(S=T\\cap\\bigcup_n E_n\\)에 유한 가측 분할을 반복 적용하면 모든 유한 부분합은 \\(\\mu^*(S)\\) 이하이다. 극한을 취한 뒤 가산 준가법성을 적용하면 반대 부등식도 얻는다.",
      "가산 준가법성만으로 등식을 얻는다.",
      "유한 가측 분할과 가산 준가법성을 함께 사용한다.",
      "T가 가측이라고 가정해야 한다.",
      "전체 외측도가 유한이라고 가정해야 한다."
    ],
    "en": [
      "For an outer measure \\(\\mu^*\\), disjoint measurable sets \\(E_n\\), and arbitrary T, which method correctly determines \\(\\mu^*(T\\cap\\bigcup_n E_n)\\)?",
      "Apply successive finite measurable partitions to \\(S=T\\cap\\bigcup_n E_n\\) to bound every partial sum by \\(\\mu^*(S)\\). Pass to the limit and use countable subadditivity for the reverse inequality.",
      "Use countable subadditivity alone to obtain equality.",
      "Combine finite measurable partitions with countable subadditivity.",
      "Assume T is measurable.",
      "Assume the total outer measure is finite."
    ]
  },
  "measure-bartle-04.ch16.q09": {
    "source": [
      "외측도 \\(\\mu^*\\)에서 \\(E_1\\subseteq E_2\\subseteq\\cdots\\)는 Carathéodory 가측이고 \\(T\\)는 임의의 집합이다. \\(\\mu^*(T)=17\\), \\(\\mu^*(T\\cap E_1)=2\\), \\(\\mu^*(T\\cap(E_{n+1}\\setminus E_n))=6\\cdot2^{-n}\\) (\\(n\\ge1\\))이면 \\(\\mu^*(T\\setminus\\bigcup_{n\\ge1}E_n)\\)을 정수로 입력하라.",
      "\\(E_1\\)과 연속한 차집합들은 서로소 가측집합이다. \\(T\\)가 가측일 필요 없이 이 집합들로 분할하면 \\(\\mu^*(T\\cap\\bigcup_n E_n)=2+\\sum_{n\\ge1}6\\cdot2^{-n}=8\\)이다. 가측인 합집합을 이용한 마지막 분할에서 \\(17-8=9\\)를 얻는다."
    ],
    "en": [
      "For an outer measure \\(\\mu^*\\), let \\(E_1\\subseteq E_2\\subseteq\\cdots\\) be Carathéodory measurable and let \\(T\\) be arbitrary. Given \\(\\mu^*(T)=17\\), \\(\\mu^*(T\\cap E_1)=2\\), and \\(\\mu^*(T\\cap(E_{n+1}\\setminus E_n))=6\\cdot2^{-n}\\) for \\(n\\ge1\\), enter \\(\\mu^*(T\\setminus\\bigcup_{n\\ge1}E_n)\\) as an integer.",
      "The initial set and the successive differences form disjoint measurable pieces. Even without measurability of \\(T\\), partitioning by these pieces gives \\(\\mu^*(T\\cap\\bigcup_n E_n)=2+\\sum_{n\\ge1}6\\cdot2^{-n}=8\\). A final split by the measurable union gives \\(17-8=9\\)."
    ]
  }
});
