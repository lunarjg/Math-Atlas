// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me17.tao.ch10.q01": {
    "source": [
      "표본공간 \\(\\Omega=\\{1,2,3,4\\}\\)에 균등확률을 주고 \\(\\mathcal F=\\{\\varnothing,\\{1,2\\},\\{3,4\\},\\Omega\\}\\)로 둔다. 어느 사건이 가측인가?",
      "가측 사건은 주어진 시그마 대수의 원소이다. 첫 두 점의 집합만 보기 중 이에 해당한다.",
      "\\(\\{1\\}\\)",
      "\\(\\{1,2\\}\\)",
      "\\(\\{2,3\\}\\)",
      "\\(\\{1,2,3\\}\\)"
    ],
    "en": [
      "Equip \\(\\Omega=\\{1,2,3,4\\}\\) with uniform probability and \\(\\mathcal F=\\{\\varnothing,\\{1,2\\},\\{3,4\\},\\Omega\\}\\). Which event is measurable?",
      "Measurable events are members of the given sigma-algebra. Only the set of the first two points qualifies.",
      "\\(\\{1\\}\\)",
      "\\(\\{1,2\\}\\)",
      "\\(\\{2,3\\}\\)",
      "\\(\\{1,2,3\\}\\)"
    ]
  },
  "me17.tao.ch10.q02": {
    "source": [
      "\\(P(A)=1/2\\), \\(P(B)=1/3\\), \\(P(A\\cap B)=1/6\\)이다. 어느 명제가 참인가?",
      "교집합 확률이 주변 확률의 곱이므로 독립이다. 교집합과 두 차집합은 모두 양의 확률을 갖는다.",
      "서로소이다.",
      "A가 B에 거의 확실히 포함된다.",
      "독립이다.",
      "B가 A에 거의 확실히 포함된다."
    ],
    "en": [
      "Suppose \\(P(A)=1/2\\), \\(P(B)=1/3\\), and \\(P(A\\cap B)=1/6\\). Which statement is true?",
      "The intersection probability equals the product of the marginal probabilities, so the events are independent. The intersection and both differences have positive probability.",
      "They are disjoint.",
      "A is contained in B almost surely.",
      "They are independent.",
      "B is contained in A almost surely."
    ]
  },
  "me17.tao.ch10.q03": {
    "source": [
      "\\([0,1]\\)의 Lebesgue 확률에서 \\(X(t)=t^2\\)이다. \\(P(X\\le 1/4)\\)는?",
      "역상은 \\([0,1/2]\\)이므로 길이는 1/2이다.",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(3/4\\)",
      "\\(1/16\\)"
    ],
    "en": [
      "On \\([0,1]\\) with Lebesgue probability, let \\(X(t)=t^2\\). What is \\(P(X\\le 1/4)\\)?",
      "The preimage is \\([0,1/2]\\), of length 1/2.",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(3/4\\)",
      "\\(1/16\\)"
    ]
  },
  "me17.tao.ch10.q04": {
    "source": [
      "균등한 12점 표본공간에서 A는 7점, B는 8점, 합집합은 10점이다. 교집합의 점 개수는? 답은 정수로 입력하라.",
      "포함배제로 \\(7+8-10=5\\)이다."
    ],
    "en": [
      "In a uniform 12-point sample space, A has 7 points, B has 8, and their union has 10. How many points are in their intersection? Enter an integer.",
      "Inclusion-exclusion gives \\(7+8-10=5\\)."
    ]
  },
  "me17.tao.ch10.q05": {
    "source": [
      "균등한 \\(\\{1,2,3,4,5,6\\}\\)에서 \\(X(j)=j\\bmod 3\\)이다. \\(6P(X=0)\\)을 구하라. 답은 정수로 입력하라.",
      "3과 6만 해당하므로 2이다."
    ],
    "en": [
      "On uniform \\(\\{1,2,3,4,5,6\\}\\), let \\(X(j)=j\\bmod 3\\). Find \\(6P(X=0)\\). Enter an integer.",
      "Only 3 and 6 qualify, giving 2."
    ]
  },
  "me17.tao.ch10.q06": {
    "source": [
      "균등한 \\(\\{0,1\\}^2\\)에서 좌표를 X,Y라 하고 \\(Z=X+Y\\bmod 2\\)라 한다. 어느 명제가 참인가?",
      "각 쌍은 네 값을 균등하게 취하지만, 세 변수의 합은 항상 짝수이다. 따라서 쌍별로는 독립이지만 상호 독립은 아니다.",
      "세 변수는 상호 독립이다.",
      "어떤 쌍도 독립이 아니다.",
      "X와 Y만 독립이다.",
      "쌍별 독립이지만 상호 독립은 아니다."
    ],
    "en": [
      "On uniform \\(\\{0,1\\}^2\\), let X,Y be the coordinates and \\(Z=X+Y\\bmod 2\\). Which statement is true?",
      "Each pair is uniform on four values, but the triple always has even sum. Thus pairwise independence holds but mutual independence fails.",
      "The three variables are mutually independent.",
      "No pair is independent.",
      "Only X and Y are independent.",
      "They are pairwise but not mutually independent."
    ]
  },
  "me17.tao.ch10.q07": {
    "source": [
      "\\([0,1]\\)의 Borel 시그마 대수와 Lebesgue 확률을 생각하자. 영측도 Cantor 집합 C의 비Borel 부분집합 N을 택한다. 어느 명제가 참인가?",
      "완비화는 영측도 가측집합의 모든 부분집합을 추가한다. N은 원래 가측이 아니지만 완비화에서 확률 0이다.",
      "N은 원래 Borel 가측이다.",
      "N은 완비화에서 가측이며 확률 0이다.",
      "N은 완비화에서 양의 확률을 갖는다.",
      "완비화는 C의 확률을 바꾼다."
    ],
    "en": [
      "Consider the Borel sigma-algebra on \\([0,1]\\) with Lebesgue probability. Choose a non-Borel subset N of the null Cantor set C. Which statement is true?",
      "Completion adds all subsets of measurable null sets. N is not originally measurable but has probability zero in the completion.",
      "N is originally Borel measurable.",
      "N is measurable in the completion and has probability zero.",
      "N has positive probability in the completion.",
      "Completion changes the probability of C."
    ]
  },
  "me17.tao.ch10.q08": {
    "source": [
      "균등한 40점 공간에서 두 사건 \\(A,B\\)는 독립이며 각각 16점과 15점을 포함한다. 제3의 사건 \\(C\\)는 18점을 포함하고 \\(C\\cap A\\)는 6점, \\(C\\cap B\\)는 9점, \\(A\\cap B\\cap C\\)는 2점을 포함한다. \\(C\\) 밖에서 \\(A,B\\) 중 정확히 하나에 속하는 점은 몇 개인가? 답은 정수로 입력하라.",
      "독립성으로 \\(A\\cap B\\)는 \\(16\\cdot15/40=6\\)점이므로 두 사건의 대칭차는 \\(16+15-2\\cdot6=19\\)점이다. 그중 \\(C\\) 안에 있는 점은 \\(6+9-2\\cdot2=11\\)개이므로 답은 \\(19-11=8\\)이다."
    ],
    "en": [
      "In a uniform space of 40 points, independent events \\(A,B\\) have 16 and 15 points, respectively. An event \\(C\\) has 18 points, with \\(6\\) in \\(C\\cap A\\), \\(9\\) in \\(C\\cap B\\), and \\(2\\) in \\(A\\cap B\\cap C\\). How many points outside \\(C\\) lie in exactly one of \\(A,B\\)? Enter an integer.",
      "Independence gives \\(16\\cdot15/40=6\\) points in \\(A\\cap B\\), so the symmetric difference has \\(16+15-2\\cdot6=19\\) points. Of these, \\(6+9-2\\cdot2=11\\) lie in \\(C\\), leaving \\(8\\)."
    ]
  },
  "me17.tao.ch10.q09": {
    "source": [
      "\\([0,1]\\)에서 Lebesgue 확률을 사용하자. 연속함수 \\(f:[0,1]^2\\to\\mathbb R\\)가 모든 \\(t\\in[0,1]\\)에 대해 \\(P(\\{x:f(t,x)=0\\})=1\\)을 만족하면, 거의 모든 \\(x\\)에 대해 모든 \\(t\\)에서 \\(f(t,x)=0\\)이다.",
      "유리수 \\(t\\)만 사용해 가산 교집합을 취하면 확률 1인 집합을 얻는다. 그 집합의 각 \\(x\\)에 대해 \\(t\\mapsto f(t,x)\\)의 연속성과 유리수의 조밀성을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Use Lebesgue probability on \\([0,1]\\). Suppose a continuous function \\(f:[0,1]^2\\to\\mathbb R\\) satisfies \\(P(\\{x:f(t,x)=0\\})=1\\) for each \\(t\\in[0,1]\\). Then for almost every \\(x\\), \\(f(t,x)=0\\) for every \\(t\\).",
      "Intersect the probability-one events for rational \\(t\\) only. On this countable intersection, continuity of \\(t\\mapsto f(t,x)\\) and density of the rationals imply vanishing at all \\(t\\).",
      "True",
      "False"
    ]
  },
  "me17.tao.ch11.q01": {
    "source": [
      "\\(\\{0,1\\}^{\\mathbb N}\\)에서 첫째와 넷째 좌표가 1인 사건은 어떤 집합인가?",
      "유한 개 좌표의 사영으로 얻는 역상이므로 원통집합이다. 무한히 많은 수열을 포함한다.",
      "원통집합",
      "한 점 집합",
      "공집합",
      "비가측집합"
    ],
    "en": [
      "In \\(\\{0,1\\}^{\\mathbb N}\\), what kind of set is the event that the first and fourth coordinates equal 1?",
      "It is the preimage of a set under a finite-coordinate projection, hence a cylinder. It contains infinitely many sequences.",
      "A cylinder set",
      "A singleton",
      "The empty set",
      "A nonmeasurable set"
    ]
  },
  "me17.tao.ch11.q02": {
    "source": [
      "독립 좌표 \\(X_n\\)이 각각 \\(\\{0,1,2\\}\\)에서 균등하다. \\(P(X_2=X_5)\\)는?",
      "9개의 균등한 순서쌍 중 3개가 대각선에 있다.",
      "\\(1/9\\)",
      "\\(2/3\\)",
      "\\(1/3\\)",
      "\\(1\\)"
    ],
    "en": [
      "Independent coordinates \\(X_n\\) are uniform on \\(\\{0,1,2\\}\\). What is \\(P(X_2=X_5)\\)?",
      "Three of the nine equally likely ordered pairs lie on the diagonal.",
      "\\(1/9\\)",
      "\\(2/3\\)",
      "\\(1/3\\)",
      "\\(1\\)"
    ]
  },
  "me17.tao.ch11.q03": {
    "source": [
      "첫 두 이진 좌표의 결합분포가 순서 \\(00,01,10,11\\)에서 각각 \\(1/8,3/8,1/4,1/4\\)이다. 첫 좌표가 0일 확률은?",
      "둘째 좌표에 대해 합하면 \\(1/8+3/8=1/2\\)이다.",
      "\\(1/8\\)",
      "\\(1/2\\)",
      "\\(3/8\\)",
      "\\(5/8\\)"
    ],
    "en": [
      "The joint law of the first two binary coordinates assigns probabilities \\(1/8,3/8,1/4,1/4\\) to \\(00,01,10,11\\), respectively. What is the probability that the first coordinate is zero?",
      "Summing over the second coordinate gives \\(1/8+3/8=1/2\\).",
      "\\(1/8\\)",
      "\\(1/2\\)",
      "\\(3/8\\)",
      "\\(5/8\\)"
    ]
  },
  "me17.tao.ch11.q04": {
    "source": [
      "독립 균등 이진 수열에서 처음 4개 좌표 중 정확히 2개가 1인 사건 E에 대해 \\(16P(E)\\)를 구하라. 답은 정수로 입력하라.",
      "16개의 균등한 패턴 중 \\(\\binom42=6\\)개가 해당한다."
    ],
    "en": [
      "For an independent uniform binary sequence, let E be the event that exactly two of the first four coordinates are 1. Find \\(16P(E)\\). Enter an integer.",
      "Exactly \\(\\binom42=6\\) of the 16 equally likely patterns qualify."
    ]
  },
  "me17.tao.ch11.q05": {
    "source": [
      "독립 좌표가 각각 \\(\\{0,1,2,3\\}\\)에서 균등하다. 처음 세 좌표가 모두 다른 사건 E에 대해 \\(64P(E)\\)를 구하라. 답은 정수로 입력하라.",
      "서로 다른 값으로 이루어진 순서 있는 세쌍은 \\(4\\cdot3\\cdot2=24\\)개이다."
    ],
    "en": [
      "Independent coordinates are uniform on \\(\\{0,1,2,3\\}\\). Let E be the event that the first three coordinates are distinct. Find \\(64P(E)\\). Enter an integer.",
      "The number of ordered triples with distinct entries is \\(4\\cdot3\\cdot2=24\\)."
    ]
  },
  "me17.tao.ch11.q06": {
    "source": [
      "모든 양의 정수 n에 대해 \\(\\mathbb R^n\\) 위 Borel 확률측도 \\(\\mu_n\\)가 주어지고 마지막 좌표를 삭제하면 \\(\\mu_{n+1}\\)의 사영이 \\(\\mu_n\\)이다. 어느 결론이 성립하는가?",
      "실수는 표준 Borel 공간이며 초기 구간의 일관성은 모든 유한 좌표의 일관성을 준다. Kolmogorov 확장 정리와 원통집합에서의 유일성이 적용된다.",
      "좌표가 반드시 독립이다.",
      "확장 확률측도가 존재하지 않는다.",
      "곱 시그마 대수에서 확장이 여러 개이다.",
      "곱 시그마 대수에서 유일한 확장이 존재한다."
    ],
    "en": [
      "For every positive integer n, a Borel probability measure \\(\\mu_n\\) on \\(\\mathbb R^n\\) is given, and deleting the last coordinate pushes \\(\\mu_{n+1}\\) forward to \\(\\mu_n\\). Which conclusion holds?",
      "The real line is standard Borel, and consistency on initial segments induces consistency on all finite coordinate sets. Kolmogorov extension and uniqueness on cylinders apply.",
      "The coordinates must be independent.",
      "No extension exists.",
      "There are multiple extensions on the product sigma-algebra.",
      "A unique extension exists on the product sigma-algebra."
    ]
  },
  "me17.tao.ch11.q07": {
    "source": [
      "이진 수열의 확률법칙에서 모든 \\(n\\ge1\\)에 대해 \\(P(X_n=X_{n+1})=1\\)이고 \\(P(X_1=1)=1/3\\)이다. 어느 결론이 필연적인가?",
      "가산 교집합으로 모든 인접 등식이 동시에 거의 확실히 성립한다. 따라서 상수 수열 두 개에만 질량이 있고 전부 1인 수열의 질량은 1/3이다.",
      "전부 1인 수열의 확률은 1/3이다.",
      "좌표는 상호 독립이다.",
      "전부 0인 수열의 확률은 1/3이다.",
      "비상수 수열의 확률은 1이다."
    ],
    "en": [
      "A probability law on binary sequences satisfies \\(P(X_n=X_{n+1})=1\\) for every \\(n\\ge1\\) and \\(P(X_1=1)=1/3\\). Which conclusion is necessary?",
      "By countable intersection, all adjacent equalities hold simultaneously almost surely. Thus only the two constant sequences carry mass, and the all-one sequence has mass 1/3.",
      "The all-one sequence has probability 1/3.",
      "The coordinates are mutually independent.",
      "The all-zero sequence has probability 1/3.",
      "Nonconstant sequences have probability 1."
    ]
  },
  "me17.tao.ch11.q08": {
    "source": [
      "모든 \\(n\\ge1\\)에 대해 독립 이진 좌표가 \\(P(X_n=0)=(n+1)(n+3)/(n+2)^2\\)이다. 모든 좌표가 0인 사건 E에 대해 \\(3P(E)\\)를 구하라. 답은 정수로 입력하라.",
      "처음 N개가 0일 확률은 망원곱 \\(2(N+3)/(3(N+2))\\)이다. 위로부터의 연속성으로 극한은 2/3이다."
    ],
    "en": [
      "Independent binary coordinates satisfy \\(P(X_n=0)=(n+1)(n+3)/(n+2)^2\\) for \\(n\\ge1\\). Let E be the event that all coordinates are zero. Find \\(3P(E)\\). Enter an integer.",
      "The probability that the first N coordinates are zero telescopes to \\(2(N+3)/(3(N+2))\\). Continuity from above gives the limit 2/3."
    ]
  },
  "me17.tao.ch11.q09": {
    "source": [
      "\\(\\{0,1\\}^{\\mathbb N}\\) 위의 두 확률측도가 서로 다른 임의의 두 좌표에 대한 결합 주변분포에서 일치하면 곱 시그마 대수 전체에서도 일치한다.",
      "독립 공정 비트 수열과, 처음 두 좌표 및 넷째 이후 좌표를 독립 공정 비트로 정하고 셋째를 첫째와 둘째의 합을 \\(2\\)로 나눈 나머지로 둔 수열을 비교하라. 모든 좌표 쌍은 두 법칙에서 공정한 곱분포를 갖지만, 처음 세 비트의 합이 짝수일 확률은 각각 \\(1/2\\)와 \\(1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two probability measures on \\(\\{0,1\\}^{\\mathbb N}\\) have the same joint marginal for every pair of distinct coordinates, they coincide on the entire product sigma-algebra.",
      "Compare independent fair bits with the law under which coordinates 1, 2, and 4 onward are independent fair bits, and coordinate 3 is the sum of coordinates 1 and 2 modulo \\(2\\). Every distinct pair is independent and fair under both laws, but the first three bits have even sum with probabilities \\(1/2\\) and \\(1\\), respectively.",
      "True",
      "False"
    ]
  }
});
