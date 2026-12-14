// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dy04.brin.ch01.q01": {
    "source": [
      "\\(T(x)=2x\\pmod 1\\)에서 \\(x=1/7\\)의 최소 주기는?",
      "궤도는 \\(1/7,2/7,4/7,1/7\\)이다.",
      "1",
      "2",
      "3",
      "6"
    ],
    "en": [
      "For \\(T(x)=2x\\pmod 1\\), what is the least period of \\(x=1/7\\)?",
      "The orbit is \\(1/7,2/7,4/7,1/7\\).",
      "1",
      "2",
      "3",
      "6"
    ]
  },
  "dy04.brin.ch01.q02": {
    "source": [
      "\\(T(x)=x/2+1\\)의 실수 위 모든 전방 궤도의 극한은?",
      "\\(T^n(x)=2+2^{-n}(x-2)\\)이다.",
      "0",
      "1",
      "2",
      "4"
    ],
    "en": [
      "What is the limit of every forward orbit of \\(T(x)=x/2+1\\) on the real line?",
      "We have \\(T^n(x)=2+2^{-n}(x-2)\\).",
      "0",
      "1",
      "2",
      "4"
    ]
  },
  "dy04.brin.ch01.q03": {
    "source": [
      "양방향 이진 이동 \\(\\sigma(x)_j=x_{j+1}\\)에서 어느 점이 고정점인가?",
      "모든 인접 좌표가 같아야 하므로 상수열만 고정된다.",
      "교대열 0101…",
      "모든 좌표가 1인 열",
      "원점에서만 1인 열",
      "001의 반복열"
    ],
    "en": [
      "Which point is fixed by the two-sided binary shift \\(\\sigma(x)_j=x_{j+1}\\)?",
      "A fixed sequence must have equal adjacent coordinates, so it is constant.",
      "Alternating sequence 0101…",
      "All-one sequence",
      "Sequence with a single 1 at the origin",
      "Periodic repetition of 001"
    ]
  },
  "dy04.brin.ch01.q04": {
    "source": [
      "음이 아닌 정수 위에서 \\(T(n)=\\lfloor n/2\\rfloor\\)라 하자. 최초로 \\(0\\)에 도달하는 시각이 정확히 \\(4\\)인 시작점은 몇 개인가?",
      "\\(T^j(n)=\\lfloor n/2^j\\rfloor\\)이다. \\(T^3(n)>0\\)이고 \\(T^4(n)=0\\)인 조건은 \\(8\\le n<16\\)이므로 \\(8\\)개이다."
    ],
    "en": [
      "On the nonnegative integers let \\(T(n)=\\lfloor n/2\\rfloor\\). How many starting points first reach \\(0\\) at time exactly \\(4\\)?",
      "We have \\(T^j(n)=\\lfloor n/2^j\\rfloor\\). The conditions \\(T^3(n)>0\\) and \\(T^4(n)=0\\) give \\(8\\le n<16\\), so there are \\(8\\) points."
    ]
  },
  "dy04.brin.ch01.q05": {
    "source": [
      "\\(T(n)=n-3\\)이 정수 위에 정의된다. \\(T^4(5)\\)를 구하라.",
      "\\(5-12=-7\\)이다."
    ],
    "en": [
      "Let \\(T(n)=n-3\\) on the integers. Compute \\(T^4(5)\\).",
      "\\(5-12=-7\\)."
    ]
  },
  "dy04.brin.ch01.q06": {
    "source": [
      "구간 \\([0,1]\\) 위의 사상 \\(T(x)=x^2\\)에 대해, \\(1/2\\)를 포함하고 \\(T(A)=A\\)를 만족하는 가장 작은 닫힌 집합 \\(A\\)는?",
      "전방 및 유일한 역방향 반복을 모두 포함해야 하며 양끝 극한은 0과 1이다. 그 합집합은 닫혀 있고 불변이다.",
      "\\([0,1]\\)",
      "\\(\\{0,1/2,1\\}\\)",
      "\\(\\{0,1\\}\\cup\\{2^{-2^n}:n\\in\\mathbb Z\\}\\)",
      "\\(\\{0\\}\\cup\\{2^{-2^n}:n\\ge0\\}\\)"
    ],
    "en": [
      "For \\(T(x)=x^2\\) on \\([0,1]\\), what is the smallest closed set containing 1/2 and satisfying \\(T(A)=A\\)?",
      "All forward and unique backward iterates must belong to the set, as must their limits 0 and 1. Their union is closed and invariant.",
      "\\([0,1]\\)",
      "\\(\\{0,1/2,1\\}\\)",
      "\\(\\{0,1\\}\\cup\\{2^{-2^n}:n\\in\\mathbb Z\\}\\)",
      "\\(\\{0\\}\\cup\\{2^{-2^n}:n\\ge0\\}\\)"
    ]
  },
  "dy04.brin.ch01.q07": {
    "source": [
      "토러스 \\((\\mathbb R/\\mathbb Z)^2\\) 위의 사상 \\(T(x,y)=(x+y,y)\\)를 생각하자. \\(y\\)의 대표원이 무리수일 때 \\((x,y)\\)의 전방 궤도 폐포는?",
      "\\(T^n(x,y)=(x+ny,y)\\)이고 무리수 회전의 전방 궤도는 원에서 조밀하다.",
      "전체 토러스",
      "수직 원",
      "수평 원",
      "유한 집합"
    ],
    "en": [
      "For \\(T(x,y)=(x+y,y)\\) on \\((\\mathbb R/\\mathbb Z)^2\\), what is the closure of the forward orbit of \\((x,y)\\) when \\(y\\) has an irrational representative?",
      "\\(T^n(x,y)=(x+ny,y)\\), and an irrational rotation has dense forward orbits on the circle.",
      "Entire torus",
      "Vertical circle",
      "Horizontal circle",
      "Finite set"
    ]
  },
  "dy04.brin.ch01.q08": {
    "source": [
      "\\(T(x)=2x\\pmod 1\\)의 원 위 최소 주기 6인 서로 다른 궤도 개수를 구하라. 답은 정수로 입력하라.",
      "고정점 수는 \\(F_n=2^n-1\\)이다. 포함배제로 최소 주기 6인 점은 \\(63-7-3+1=54\\)개이고 궤도마다 6점이므로 9개이다."
    ],
    "en": [
      "Count distinct orbits of least period 6 for \\(T(x)=2x\\pmod 1\\) on the circle. Enter an integer.",
      "\\(F_n=2^n-1\\). Inclusion-exclusion gives \\(63-7-3+1=54\\) points of least period 6, hence nine orbits of six points each."
    ]
  },
  "dy04.brin.ch01.q09": {
    "source": [
      "콤팩트 거리공간의 연속 전사 \\(T\\)에서 모든 점의 전방 궤도가 유한하면 \\(T\\)는 단사이다.",
      "반례: \\(X=\\{0\\}\\cup\\{1/n:n\\ge1\\}\\), \\(T(0)=T(1)=0\\), \\(T(1/n)=1/(n-1)\\) \\((n\\ge2)\\). 연속 전사이고 모든 궤도가 결국 0에 도달하지만 단사가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "If every forward orbit of a continuous surjection \\(T\\) on a compact metric space is finite, then \\(T\\) is injective.",
      "Counterexample: \\(X=\\{0\\}\\cup\\{1/n:n\\ge1\\}\\), \\(T(0)=T(1)=0\\), and \\(T(1/n)=1/(n-1)\\) for \\(n\\ge2\\). It is continuous and onto, and every orbit reaches 0, but it is not injective.",
      "True",
      "False"
    ]
  },
  "dy04.brin.ch02.q01": {
    "source": [
      "위상적 혼합의 정의에서 비어 있지 않은 열린 집합 U,V에 요구되는 조건은?",
      "충분히 큰 모든 \\(n\\)에 대해 교차해야 한다.",
      "\\(U\\cap V\\ne\\varnothing\\)",
      "어떤 \\(n\\ge0\\)에서 \\(T^nU\\cap V\\ne\\varnothing\\)",
      "충분히 큰 모든 \\(n\\)에서 \\(T^nU\\cap V\\ne\\varnothing\\)",
      "모든 \\(n\\ge0\\)에서 \\(T^nU=V\\)"
    ],
    "en": [
      "What condition on nonempty open sets U,V defines topological mixing?",
      "Intersection must occur for every sufficiently large \\(n\\).",
      "\\(U\\cap V\\ne\\varnothing\\)",
      "\\(T^nU\\cap V\\ne\\varnothing\\) for some \\(n\\ge0\\)",
      "\\(T^nU\\cap V\\ne\\varnothing\\) for all sufficiently large \\(n\\)",
      "\\(T^nU=V\\) for every \\(n\\ge0\\)"
    ]
  },
  "dy04.brin.ch02.q02": {
    "source": [
      "원 위 무리수 회전은 어떤 성질을 갖는가?",
      "모든 궤도가 조밀하지만 작은 호의 회전상이 다른 작은 호를 무한히 자주 피하므로 혼합은 아니다.",
      "혼합이지만 추이적이지 않다",
      "추이적이지만 혼합이 아니다",
      "모든 점이 주기점이다",
      "조밀한 전방 궤도가 없다"
    ],
    "en": [
      "Which property does an irrational circle rotation have?",
      "Every orbit is dense, but translates of a small arc miss another small arc infinitely often, so the rotation is not mixing.",
      "Mixing but not transitive",
      "Transitive but not mixing",
      "Every point is periodic",
      "No dense forward orbit"
    ]
  },
  "dy04.brin.ch02.q03": {
    "source": [
      "유한 이산공간에서 순열이 위상적으로 추이적일 필요충분조건은?",
      "한 점 집합들을 열린 집합으로 택하면 모든 점이 같은 순환에 있어야 한다.",
      "항등이다",
      "고정점이 있다",
      "모든 순환의 길이가 2이다",
      "하나의 순환으로 이루어진다"
    ],
    "en": [
      "When is a permutation of a finite discrete space topologically transitive?",
      "Applying transitivity to singleton open sets forces all points into one cycle.",
      "It is the identity",
      "It has a fixed point",
      "Every cycle has length two",
      "It consists of one cycle"
    ]
  },
  "dy04.brin.ch02.q04": {
    "source": [
      "길이 12인 단일 순환 순열 \\(T\\)에서 \\(T^8\\)의 최소 비어 있지 않은 불변집합 개수를 구하라. 답은 정수로 입력하라.",
      "순환 분해의 성분 수는 \\(\\gcd(12,8)=4\\)이다."
    ],
    "en": [
      "For a single cycle permutation \\(T\\) of length 12, count the minimal nonempty invariant sets of \\(T^8\\). Enter an integer.",
      "The number of cycles is \\(\\gcd(12,8)=4\\)."
    ]
  },
  "dy04.brin.ch02.q05": {
    "source": [
      "단방향 완전 이진 이동에서 \\(U=[101]\\), \\(V=[00]\\)이다. \\(\\sigma^n(U)\\cap V\\ne\\varnothing\\)인 최소 비음수 정수 \\(n\\)은?",
      "\\(n=0,1,2\\)에서는 겹치는 좌표에 충돌이 있다. \\(n=3\\)에서는 10100으로 가능하다."
    ],
    "en": [
      "In the one-sided full binary shift, let \\(U=[101]\\) and \\(V=[00]\\) be prefix cylinders. Find the least nonnegative \\(n\\) with \\(\\sigma^n(U)\\cap V\\ne\\varnothing\\). Enter an integer.",
      "For \\(n=0,1,2\\), overlapping coordinates conflict. At \\(n=3\\), the prefix 10100 works."
    ]
  },
  "dy04.brin.ch02.q06": {
    "source": [
      "혼합인 연속 사상 \\(T:X\\to X\\)와 연속 전사 \\(\\pi:X\\to Y\\)가 \\(\\pi T=S\\pi\\)를 만족한다. 반드시 참인 것은?",
      "Y의 비어 있지 않은 열린 집합의 역상은 비어 있지 않고 열려 있다. 혼합을 역상에 적용한 뒤 사영하면 된다.",
      "S는 혼합이다",
      "S는 단사이다",
      "S는 모든 점이 주기점이다",
      "π는 단사이다"
    ],
    "en": [
      "Let \\(T:X\\to X\\) be continuous and mixing, and let a continuous surjection \\(\\pi:X\\to Y\\) satisfy \\(\\pi T=S\\pi\\). Which statement must hold?",
      "Preimages of nonempty open sets in Y are nonempty and open. Apply mixing to the preimages and project the intersections.",
      "S is mixing",
      "S is injective",
      "Every point of S is periodic",
      "π is injective"
    ]
  },
  "dy04.brin.ch02.q07": {
    "source": [
      "\\(X=\\{0,1\\}^{\\mathbb Z}\\times\\{0,1\\}\\), \\(T(x,i)=(\\sigma x,1-i)\\)에서 참인 것은?",
      "완전 이동의 혼합으로 충분히 큰 원하는 홀짝 시간에 열린 집합을 연결할 수 있다. 그러나 두 번째 좌표의 홀짝 제약으로 혼합은 아니며 제곱은 각 층을 보존한다.",
      "T는 혼합이다",
      "T는 추이적이고 제곱은 추이적이지 않다",
      "T는 추이적이지 않다",
      "제곱은 혼합이다"
    ],
    "en": [
      "For \\(X=\\{0,1\\}^{\\mathbb Z}\\times\\{0,1\\}\\) and \\(T(x,i)=(\\sigma x,1-i)\\), which statement is true?",
      "Mixing of the full shift allows connections at sufficiently large times of either required parity. The second coordinate prevents mixing, and the square preserves each layer.",
      "T is mixing",
      "T is transitive but its square is not",
      "T is not transitive",
      "Its square is mixing"
    ]
  },
  "dy04.brin.ch02.q08": {
    "source": [
      "인접행렬 \\(A=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\)인 이진 양방향 꼭짓점 이동을 생각하자. 최소 주기가 \\(6\\)이고 좌표 \\(0,1,\\ldots,5\\) 중 정확히 두 좌표가 \\(1\\)인 점은 몇 개인가? 답은 정수로 입력하라.",
      "인접한 두 \\(1\\)은 주기 블록의 양끝을 포함해 금지된다. 가능한 위치의 쌍은 \\(\\binom62-6=9\\)개이다. 최소 주기가 더 작으면 반복 횟수가 \\(2\\)를 나누어야 하므로 최소 주기는 \\(3\\)이다. 서로 마주 보는 세 쌍이 정확히 그 경우이므로 \\(9-3=6\\)이다."
    ],
    "en": [
      "In the two-sided binary vertex shift with adjacency matrix \\(A=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\), how many points have least period \\(6\\) and exactly two ones among coordinates \\(0,1,\\ldots,5\\)? Enter an integer.",
      "Adjacent ones are forbidden, including across the end of the block. There are \\(\\binom62-6=9\\) choices of positions. For a smaller least period, the repetition count must divide \\(2\\), so the least period is \\(3\\). Exactly the three opposite pairs have this period, leaving \\(9-3=6\\)."
    ]
  },
  "dy04.brin.ch02.q09": {
    "source": [
      "무한 콤팩트 거리공간에서 연속 사상 \\(T\\)가 위상적으로 추이적이고 주기점이 조밀하면 주기점의 최소 주기는 유계일 수 없다.",
      "상계 M이 있다면 \\(T^{M!}=\\mathrm{id}\\)가 조밀한 주기점 집합에서 성립하고 연속성으로 전체에서 성립한다. 한 점의 유한 궤도 밖의 점을 택하고 연속성으로 그 점의 근방 V와 처음 점의 근방 U를 잡아 모든 \\(0\\le j<M!\\)에 대해 \\(T^j(U)\\cap V=\\varnothing\\)이 되게 할 수 있다. 이는 추이성에 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On an infinite compact metric space, if a continuous map \\(T\\) is topologically transitive and has dense periodic points, their least periods cannot be bounded.",
      "If M bounds the periods, \\(T^{M!}=\\mathrm{id}\\) on a dense set and hence everywhere. Choose a point outside a given finite orbit. By continuity choose neighborhoods V of that point and U of the initial point such that \\(T^j(U)\\cap V=\\varnothing\\) for every \\(0\\le j<M!\\). This contradicts transitivity.",
      "True",
      "False"
    ]
  }
});
