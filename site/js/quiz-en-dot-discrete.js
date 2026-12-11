'use strict';
// Authored English translations for legacy discrete mathematics questions.
MA.quizEnglish.register({
  "di-pigeon.legacy-1": {
    "source": [
      "37명을 12달의 생일 달로 나눈다. 같은 달에 태어난 사람이 적어도 몇 명인 달이 반드시 있는가?",
      "모든 달에 3명 이하라면 최대 36명이다.",
      "4명",
      "3명",
      "5명"
    ],
    "en": [
      "Group \\(37\\) people by birth month. What minimum number of people must share some birth month?",
      "If each month had at most \\(3\\) people, there would be at most \\(36\\).",
      "\\(4\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "di-pigeon.legacy-2": {
    "source": [
      "1부터 20까지 중 서로 다른 수를 몇 개 골라야 합이 21인 두 수가 반드시 있는가? 가능한 최소를 고르자.",
      "합이 21인 쌍 10개에서 하나씩만 고르면 10개까지 피할 수 있다.",
      "11개",
      "10개",
      "12개"
    ],
    "en": [
      "What is the smallest number of distinct integers you must choose from \\(1\\) through \\(20\\) to guarantee that two sum to \\(21\\)?",
      "You can avoid such a pair for \\(10\\) choices by taking exactly one from each of the \\(10\\) pairs that sum to \\(21\\).",
      "\\(11\\)",
      "\\(10\\)",
      "\\(12\\)"
    ]
  },
  "di-pigeon.legacy-3": {
    "source": [
      "임의의 정수 8개 중 차가 7의 배수인 두 수가 존재하는 이유는?",
      "나머지 종류는 7개이므로 두 정수의 나머지가 같다.",
      "7로 나눈 나머지가 겹친다",
      "반드시 두 수가 모두 7의 배수다",
      "홀수끼리의 차는 7의 배수다"
    ],
    "en": [
      "Why do any \\(8\\) integers include two whose difference is divisible by \\(7\\)?",
      "There are only \\(7\\) possible remainders, so two of the integers have the same remainder.",
      "Two integers have the same remainder modulo \\(7\\).",
      "Two of the integers must both be multiples of \\(7\\).",
      "The difference of any two odd numbers is divisible by \\(7\\)."
    ]
  },
  "di-pigeon.legacy-4": {
    "source": [
      "서랍에 세 색 양말이 충분히 많다. 같은 색 3짝을 보장하는 최소 추출 수는?",
      "각 색을 2짝씩 뽑으면 6짝까지는 같은 색 3짝을 피한다.",
      "7짝",
      "6짝",
      "9짝"
    ],
    "en": [
      "A drawer contains plenty of socks in each of three colors. What is the fewest number you must draw to guarantee three socks of one color?",
      "Drawing two of each color avoids three of any color for the first \\(6\\) draws.",
      "\\(7\\)",
      "\\(6\\)",
      "\\(9\\)"
    ]
  },
  "di-pigeon.legacy-5": {
    "source": [
      "서로 다른 점 5개가 한 변이 2인 정사각형 안에 있다. 어느 거리 이하인 두 점이 반드시 있는가?",
      "한 변이 1인 네 작은 정사각형으로 나누면 두 점이 같은 칸에 들어간다.",
      "√2",
      "1/2",
      "1/4"
    ],
    "en": [
      "Five distinct points lie in a square of side length \\(2\\). What is the smallest listed distance that some pair is guaranteed not to exceed?",
      "Divide the square into four unit squares. Two points must lie in the same small square.",
      "\\(\\sqrt2\\)",
      "\\(1/2\\)",
      "\\(1/4\\)"
    ]
  },
  "di-induction.legacy-1": {
    "source": [
      "모든 정수 n≥2에 대한 귀납 증명에서 P(2)와 함께 필요한 것은?",
      "시작점부터 앞으로 가는 함의가 모든 자연수에 차례로 적용된다.",
      "모든 k≥2에서 P(k)⇒P(k+1)",
      "P(3)과 P(4)",
      "P(k+1)⇒P(k)"
    ],
    "en": [
      "To prove \\(P(n)\\) for every integer \\(n\\ge2\\) by induction, what do you need in addition to \\(P(2)\\)?",
      "The forward implication applies successively starting at the base case.",
      "\\(P(k)\\Rightarrow P(k+1)\\) for every \\(k\\ge2\\)",
      "\\(P(3)\\) and \\(P(4)\\)",
      "\\(P(k+1)\\Rightarrow P(k)\\)"
    ]
  },
  "di-induction.legacy-2": {
    "source": [
      "1+3+⋯+(2k−1)=k²에서 다음 항을 더하면 어느 식인가?",
      "k+1번째 홀수는 2k+1이다.",
      "k²+2k+1=(k+1)²",
      "k²+2k−1=(k+1)²",
      "k²+k+1=(k+1)²"
    ],
    "en": [
      "If \\(1+3+\\cdots+(2k-1)=k^2\\), what equality results from adding the next odd term?",
      "The \\((k+1)\\)st odd number is \\(2k+1\\).",
      "\\(k^2+2k+1=(k+1)^2\\)",
      "\\(k^2+2k-1=(k+1)^2\\)",
      "\\(k^2+k+1=(k+1)^2\\)"
    ]
  },
  "di-induction.legacy-3": {
    "source": [
      "수열 a₀=1, aₙ₊₁=2aₙ의 aₙ=2ⁿ을 귀납적으로 보일 때 귀납 가정은 어디에 쓰는가?",
      "점화식에서 이미 증명했다고 가정한 k번째 값을 대입한다.",
      "2aₖ를 2·2ᵏ으로 바꿀 때",
      "a₀를 1로 확인할 때",
      "2⁰을 1로 계산할 때"
    ],
    "en": [
      "For \\(a_0=1,\\ a_{n+1}=2a_n\\), where is the inductive hypothesis used to prove \\(a_n=2^n\\)?",
      "Substitute the assumed value of the \\(k\\)th term into the recurrence.",
      "When replacing \\(2a_k\\) with \\(2\\cdot2^k\\)",
      "When checking that \\(a_0=1\\)",
      "When evaluating \\(2^0=1\\)"
    ]
  },
  "di-induction.legacy-4": {
    "source": [
      "P(0)과 모든 k≥0에서 P(k)⇒P(k+2)를 증명했다. 추가 정보 없이 무엇을 얻는가?",
      "0에서 2씩 더해 도달하는 지수만 보장된다.",
      "음이 아닌 짝수에서 P가 성립",
      "모든 자연수에서 P가 성립",
      "양의 홀수에서만 P가 성립"
    ],
    "en": [
      "Suppose \\(P(0)\\) and \\(P(k)\\Rightarrow P(k+2)\\) for each \\(k\\ge0\\) have been proved. What follows without further information?",
      "Starting from \\(0\\), steps of size \\(2\\) only guarantee claims at the indices they reach.",
      "\\(P\\) holds at every nonnegative even integer.",
      "\\(P\\) holds at every natural number.",
      "\\(P\\) holds only at positive odd integers."
    ]
  },
  "di-induction.legacy-5": {
    "source": [
      "모든 n≥2가 소수들의 곱임을 강한 귀납법으로 보인다. 합성수 n=ab, 1<a,b<n일 때 무엇을 쓰는가?",
      "더 작은 두 인수의 소인수 분해를 이어 붙인다.",
      "a와 b 모두에 대한 귀납 가정",
      "n+1에 대한 가정",
      "a와 b가 이미 소수라는 가정"
    ],
    "en": [
      "To prove by strong induction that each \\(n\\ge2\\) is a product of primes, what do you use when \\(n=ab\\) with \\(1<a,b<n\\)?",
      "Combine the prime factorizations of the two smaller factors.",
      "The inductive hypothesis for both \\(a\\) and \\(b\\)",
      "An assumption about \\(n+1\\)",
      "An assumption that \\(a\\) and \\(b\\) are already prime"
    ]
  },
  "di-counting.legacy-1": {
    "source": [
      "6명 중 서로 다른 회장과 서기를 정하는 방법은?",
      "회장은 6가지이고 서기는 남은 5가지다.",
      "30",
      "15",
      "36"
    ],
    "en": [
      "In how many ways can you choose a president and a different secretary from six people?",
      "There are \\(6\\) choices for president and \\(5\\) remaining choices for secretary.",
      "\\(30\\)",
      "\\(15\\)",
      "\\(36\\)"
    ]
  },
  "di-counting.legacy-2": {
    "source": [
      "서로 다른 원소 5개의 부분집합 중 정확히 두 원소를 가진 것은 몇 개인가?",
      "순서를 무시하므로 5·4를 2로 나눈다.",
      "10",
      "20",
      "32"
    ],
    "en": [
      "How many two-element subsets does a five-element set have?",
      "Order is irrelevant, so divide \\(5\\cdot4\\) by \\(2\\).",
      "\\(10\\)",
      "\\(20\\)",
      "\\(32\\)"
    ]
  },
  "di-counting.legacy-3": {
    "source": [
      "동일한 공 4개를 구별되는 세 상자에 넣는다. 빈 상자를 허용하면 몇 가지인가?",
      "별 4개와 칸막이 2개의 배열이므로 6개 자리에서 2개를 고른다.",
      "15",
      "12",
      "81"
    ],
    "en": [
      "In how many ways can four identical balls be placed in three distinguishable boxes if boxes may be empty?",
      "Stars and bars puts two separators among six positions, with stars in the other four.",
      "\\(15\\)",
      "\\(12\\)",
      "\\(81\\)"
    ]
  },
  "di-counting.legacy-4": {
    "source": [
      "A,A,B,C 네 글자를 모두 써서 만드는 서로 다른 문자열 수는?",
      "4!에서 같은 A 두 개의 자리 교환 2!을 나눈다.",
      "12",
      "24",
      "6"
    ],
    "en": [
      "How many distinct strings can be formed using all four letters A, A, B, C?",
      "Divide \\(4!\\) by \\(2!\\), since exchanging the two identical A's leaves the string unchanged.",
      "\\(12\\)",
      "\\(24\\)",
      "\\(6\\)"
    ]
  },
  "di-counting.legacy-5": {
    "source": [
      "세 자리 양의 정수 중 각 자릿수가 모두 다른 수는 몇 개인가?",
      "백의 자리는 9가지, 십의 자리는 0을 포함해 9가지, 일의 자리는 8가지다.",
      "648",
      "720",
      "729"
    ],
    "en": [
      "How many positive three-digit integers have three distinct digits?",
      "There are \\(9\\) choices for the hundreds digit, \\(9\\) for the tens digit including a possible zero, and \\(8\\) for the units digit.",
      "\\(648\\)",
      "\\(720\\)",
      "\\(729\\)"
    ]
  },
  "di-binomial.legacy-1": {
    "source": [
      "(2+x)⁴에서 x²의 계수는?",
      "x를 낼 두 인수를 고르는 6가지에 나머지 인수의 곱 4를 곱한다.",
      "24",
      "6",
      "12"
    ],
    "en": [
      "What is the coefficient of \\(x^2\\) in \\((2+x)^4\\)?",
      "There are \\(6\\) ways to choose the two factors that supply \\(x\\); the other factors contribute \\(4\\).",
      "\\(24\\)",
      "\\(6\\)",
      "\\(12\\)"
    ]
  },
  "di-binomial.legacy-2": {
    "source": [
      "7명 중 3명을 뽑을 때 특정 학생의 포함 여부로 나누면 어떤 합인가?",
      "그 학생을 포함하면 나머지 2명, 제외하면 3명을 6명 중에서 뽑는다.",
      "C(6,2)+C(6,3)",
      "C(7,2)+C(7,3)",
      "2·C(6,2)"
    ],
    "en": [
      "When selecting three students from seven, what sum counts the choices by whether a particular student is included?",
      "Choose either two of the other six if that student is included or three of the other six if not.",
      "\\(\\binom62+\\binom63\\)",
      "\\(\\binom72+\\binom73\\)",
      "\\(2\\binom62\\)"
    ]
  },
  "di-binomial.legacy-3": {
    "source": [
      "원소 8개인 집합의 짝수 크기 부분집합은 몇 개인가?",
      "한 원소의 포함 여부를 뒤집으면 짝수 크기와 홀수 크기가 짝지어진다.",
      "128",
      "64",
      "256"
    ],
    "en": [
      "How many even-cardinality subsets does an eight-element set have?",
      "Toggling membership of a fixed element pairs the even-cardinality subsets with the odd-cardinality ones.",
      "\\(128\\)",
      "\\(64\\)",
      "\\(256\\)"
    ]
  },
  "di-binomial.legacy-4": {
    "source": [
      "C(n,k)=C(n,n−k)의 조합적 대응은?",
      "k원소 부분집합의 여집합은 n−k개이고 이 대응은 역함수가 있다.",
      "부분집합을 여집합에 대응",
      "원소를 임의로 순열화",
      "k개 중 하나를 지우기"
    ],
    "en": [
      "What combinatorial correspondence proves \\(\\binom nk=\\binom n{n-k}\\)?",
      "The complement of a \\(k\\)-element subset has \\(n-k\\) elements, and taking complements is invertible.",
      "Map a subset to its complement.",
      "Permute the elements arbitrarily.",
      "Remove one of its \\(k\\) elements."
    ]
  },
  "di-binomial.legacy-5": {
    "source": [
      "(1+x)³(1+x)⁴의 x³ 계수는?",
      "곱은 (1+x)⁷이므로 계수는 C(7,3)=35다.",
      "35",
      "12",
      "64"
    ],
    "en": [
      "What is the coefficient of \\(x^3\\) in \\((1+x)^3(1+x)^4\\)?",
      "The product is \\((1+x)^7\\), so the coefficient is \\(\\binom73=35\\).",
      "\\(35\\)",
      "\\(12\\)",
      "\\(64\\)"
    ]
  },
  "di-partitions.legacy-1": {
    "source": [
      "양의 정수 5를 정확히 두 개의 양의 정수로 분할하는 방법은? 순서를 구분하지 않는다.",
      "4+1과 3+2만 있다.",
      "2가지",
      "4가지",
      "3가지"
    ],
    "en": [
      "How many ways can \\(5\\) be partitioned into exactly two positive integers, ignoring order?",
      "The only possibilities are \\(4+1\\) and \\(3+2\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(3\\)"
    ]
  },
  "di-partitions.legacy-2": {
    "source": [
      "세 원소 집합을 두 개의 비어 있지 않은 순서 없는 블록으로 분할하는 방법은?",
      "홀로 있는 원소 하나를 고르는 것으로 결정된다.",
      "3가지",
      "6가지",
      "2가지"
    ],
    "en": [
      "How many ways can a three-element set be partitioned into two nonempty, unordered blocks?",
      "The partition is determined by choosing the singleton.",
      "\\(3\\)",
      "\\(6\\)",
      "\\(2\\)"
    ]
  },
  "di-partitions.legacy-3": {
    "source": [
      "정수 분할 4+2+1의 페러스 도형을 전치하면 어떤 분할인가?",
      "네 열의 높이가 차례로 3,2,1,1이다.",
      "3+2+1+1",
      "4+1+1+1",
      "3+3+1"
    ],
    "en": [
      "What partition results from transposing the Ferrers diagram of \\(4+2+1\\)?",
      "The four columns have heights \\(3,2,1,1\\).",
      "\\(3+2+1+1\\)",
      "\\(4+1+1+1\\)",
      "\\(3+3+1\\)"
    ]
  },
  "di-partitions.legacy-4": {
    "source": [
      "모든 부분의 크기가 1 또는 2인 6의 분할은 몇 개인가?",
      "2를 쓰는 횟수가 0,1,2,3 중 하나로 분할을 결정한다.",
      "4",
      "3",
      "5"
    ],
    "en": [
      "How many partitions of \\(6\\) have all parts of size \\(1\\) or \\(2\\)?",
      "The partition is determined by the number of parts of size \\(2\\), which can be \\(0,1,2,\\) or \\(3\\).",
      "\\(4\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "di-partitions.legacy-5": {
    "source": [
      "S(n,k)가 제2종 스털링 수일 때 새 원소가 혼자 블록을 이룬 경우의 수는?",
      "남은 n−1개 원소를 k−1개 블록으로 나눈다.",
      "S(n−1,k−1)",
      "kS(n−1,k)",
      "S(n−1,k+1)"
    ],
    "en": [
      "If \\(S(n,k)\\) denotes a Stirling number of the second kind, how many partitions does it count in which a designated new element forms its own block?",
      "Partition the remaining \\(n-1\\) elements into the other \\(k-1\\) blocks.",
      "\\(S(n-1,k-1)\\)",
      "\\(kS(n-1,k)\\)",
      "\\(S(n-1,k+1)\\)"
    ]
  },
  "di-cycles.legacy-1": {
    "source": [
      "순열 (1 3 2)(4 5)의 위수는?",
      "서로소인 두 사이클 길이 3과 2의 최소공배수다.",
      "6",
      "5",
      "3"
    ],
    "en": [
      "What is the order of the permutation \\((1\\ 3\\ 2)(4\\ 5)\\)?",
      "Take the least common multiple of the disjoint cycle lengths \\(3\\) and \\(2\\).",
      "\\(6\\)",
      "\\(5\\)",
      "\\(3\\)"
    ]
  },
  "di-cycles.legacy-2": {
    "source": [
      "원소 5개 전부를 포함하는 서로 다른 5-사이클의 개수는?",
      "한 원소를 맨 앞에 고정하고 나머지 네 원소를 배열한다.",
      "24",
      "120",
      "12"
    ],
    "en": [
      "How many distinct \\(5\\)-cycles use all five elements of a given five-element set?",
      "Fix an element at the start of the cycle and arrange the remaining four.",
      "\\(24\\)",
      "\\(120\\)",
      "\\(12\\)"
    ]
  },
  "di-cycles.legacy-3": {
    "source": [
      "길이가 4인 사이클 하나는 짝순열인가 홀순열인가?",
      "4-사이클은 3개 전치의 곱이다.",
      "홀순열",
      "짝순열",
      "표기에 따라 바뀐다"
    ],
    "en": [
      "Is a \\(4\\)-cycle an even or odd permutation?",
      "A \\(4\\)-cycle is a product of three transpositions.",
      "Odd",
      "Even",
      "It depends on the notation."
    ]
  },
  "di-cycles.legacy-4": {
    "source": [
      "순열 (1 2 3 4)²의 서로소 사이클 분해는?",
      "원래 사이클에서 두 칸씩 이동한다.",
      "(1 3)(2 4)",
      "(1 4)(2 3)",
      "(1 2)(3 4)"
    ],
    "en": [
      "What is the disjoint cycle decomposition of \\((1\\ 2\\ 3\\ 4)^2\\)?",
      "Each application of the square moves two positions along the original cycle.",
      "\\((1\\ 3)(2\\ 4)\\)",
      "\\((1\\ 4)(2\\ 3)\\)",
      "\\((1\\ 2)(3\\ 4)\\)"
    ]
  },
  "di-cycles.legacy-5": {
    "source": [
      "1부터 6까지의 순열 (1 2)(3 4 5)에서 고정점의 개수는?",
      "적히지 않은 6만 제자리로 간다.",
      "1",
      "0",
      "2"
    ],
    "en": [
      "How many fixed points does \\((1\\ 2)(3\\ 4\\ 5)\\) have as a permutation of \\(1,\\dots,6\\)?",
      "Only \\(6\\), which does not appear in the displayed cycles, is fixed.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(2\\)"
    ]
  },
  "di-inclusion.legacy-1": {
    "source": [
      "1부터 30까지 정수 중 2 또는 3의 배수인 것은 몇 개인가?",
      "15+10에서 공통인 6의 배수 5개를 뺀다.",
      "20",
      "25",
      "15"
    ],
    "en": [
      "How many integers from \\(1\\) through \\(30\\) are multiples of \\(2\\) or \\(3\\)?",
      "Subtract the \\(5\\) multiples of \\(6\\) from \\(15+10\\).",
      "\\(20\\)",
      "\\(25\\)",
      "\\(15\\)"
    ]
  },
  "di-inclusion.legacy-2": {
    "source": [
      "세 집합의 합집합에 포함배제를 적용한다. 세 집합 모두에 속하는 원소의 최종 가중치는?",
      "낱집합에서 3번, 쌍교집합에서 −3번, 삼중교집합에서 1번 센다.",
      "1",
      "0",
      "3"
    ],
    "en": [
      "When inclusion–exclusion is applied to the union of three sets, what is the net weight of an element belonging to all three?",
      "The individual sets contribute \\(3\\), the pairwise intersections subtract \\(3\\), and the triple intersection adds \\(1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(3\\)"
    ]
  },
  "di-inclusion.legacy-3": {
    "source": [
      "4명의 모자를 한 사람도 자기 모자를 받지 않도록 나누는 방법은?",
      "4!−4·3!+6·2!−4·1!+1=9다.",
      "9",
      "8",
      "12"
    ],
    "en": [
      "How many ways can four people receive their four hats so that nobody gets their own hat?",
      "Inclusion–exclusion gives \\(4!-4\\cdot3!+6\\cdot2!-4\\cdot1!+1=9\\).",
      "\\(9\\)",
      "\\(8\\)",
      "\\(12\\)"
    ]
  },
  "di-inclusion.legacy-4": {
    "source": [
      "길이 4인 이진 문자열 중 0과 1이 모두 등장하는 것은 몇 개인가?",
      "전체 16개에서 0000과 1111만 뺀다.",
      "14",
      "12",
      "8"
    ],
    "en": [
      "How many binary strings of length four contain both \\(0\\) and \\(1\\)?",
      "Subtract only \\(0000\\) and \\(1111\\) from the \\(16\\) possible strings.",
      "\\(14\\)",
      "\\(12\\)",
      "\\(8\\)"
    ]
  },
  "di-inclusion.legacy-5": {
    "source": [
      "원소 3개인 집합에서 원소 2개인 집합으로 가는 전사 함수는 몇 개인가?",
      "모든 함수 2³개에서 두 상수함수를 제외한다.",
      "6",
      "8",
      "4"
    ],
    "en": [
      "How many surjections are there from a three-element set to a two-element set?",
      "Exclude the two constant functions from the \\(2^3\\) possible functions.",
      "\\(6\\)",
      "\\(8\\)",
      "\\(4\\)"
    ]
  },
  "di-generating.legacy-1": {
    "source": [
      "수열 aₙ=2ⁿ (n≥0)의 보통생성함수는?",
      "기하급수의 공비를 2x로 둔다.",
      "1/(1−2x)",
      "1/(1−x)²",
      "2/(1−x)"
    ],
    "en": [
      "What is the ordinary generating function of \\(a_n=2^n\\) for \\(n\\ge0\\)?",
      "Use the geometric series with common ratio \\(2x\\).",
      "\\(1/(1-2x)\\)",
      "\\(1/(1-x)^2\\)",
      "\\(2/(1-x)\\)"
    ]
  },
  "di-generating.legacy-2": {
    "source": [
      "(1+x+x²)²에서 x²의 계수는?",
      "지수 쌍은 (0,2),(1,1),(2,0)이다.",
      "3",
      "2",
      "4"
    ],
    "en": [
      "What is the coefficient of \\(x^2\\) in \\((1+x+x^2)^2\\)?",
      "The exponent pairs are \\((0,2),(1,1),(2,0)\\).",
      "\\(3\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "di-generating.legacy-3": {
    "source": [
      "A(x)의 계수가 aₙ일 때 x³A(x)의 x⁵ 계수는?",
      "x³을 곱하면 각 항의 차수가 3만큼 증가한다.",
      "a₂",
      "a₈",
      "3a₅"
    ],
    "en": [
      "If \\(a_n\\) is the coefficient of \\(x^n\\) in \\(A(x)\\), what is the coefficient of \\(x^5\\) in \\(x^3A(x)\\)?",
      "Multiplication by \\(x^3\\) raises every exponent by \\(3\\).",
      "\\(a_2\\)",
      "\\(a_8\\)",
      "\\(3a_5\\)"
    ]
  },
  "di-generating.legacy-4": {
    "source": [
      "1원과 3원 동전을 무제한 쓰는 방법 수의 생성함수는? 순서는 무시한다.",
      "각 동전 개수를 독립적으로 정하므로 두 기하급수를 곱한다.",
      "1/((1−x)(1−x³))",
      "1/(1−x−x³)",
      "(1+x)(1+x³)"
    ],
    "en": [
      "What generating function counts ways to make an amount using unlimited coins of values \\(1\\) and \\(3\\), ignoring order?",
      "The two coin counts are chosen independently, so multiply the two geometric series.",
      "\\(1/((1-x)(1-x^3))\\)",
      "\\(1/(1-x-x^3)\\)",
      "\\((1+x)(1+x^3)\\)"
    ]
  },
  "di-generating.legacy-5": {
    "source": [
      "A(x)B(x)의 x³ 계수는 무엇인가? A와 B는 음이 아닌 차수의 급수다.",
      "곱해진 두 항의 차수 합이 3인 경우를 합한다.",
      "a₀b₃+a₁b₂+a₂b₁+a₃b₀",
      "a₃b₃",
      "a₀b₀+a₁b₁+a₂b₂+a₃b₃"
    ],
    "en": [
      "What is the coefficient of \\(x^3\\) in \\(A(x)B(x)\\), where the series have coefficients \\(a_n,b_n\\) and only nonnegative powers?",
      "Sum over pairs of terms whose exponents add to \\(3\\).",
      "\\(a_0b_3+a_1b_2+a_2b_1+a_3b_0\\)",
      "\\(a_3b_3\\)",
      "\\(a_0b_0+a_1b_1+a_2b_2+a_3b_3\\)"
    ]
  }
});
