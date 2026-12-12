// Batch 01: authored English translations; original grading unchanged.
'use strict';
MA.quizEnglish.register({
  "vw-turan.legacy-1": {
    "source": [
      "정점 7개인 삼각형 없는 단순그래프의 최대 변 수는?",
      "만텔 정리의 상한 ⌊7²/4⌋는 K₃,₄에서 달성된다.",
      "12",
      "14",
      "10"
    ],
    "en": [
      "What is the maximum number of edges in a triangle-free simple graph on \\(7\\) vertices?",
      "Mantel's upper bound \\(\\lfloor7^2/4\\rfloor\\) is attained by \\(K_{3,4}\\).",
      "12",
      "14",
      "10"
    ]
  },
  "vw-turan.legacy-2": {
    "source": [
      "투란 그래프 T₃(8)의 세 부분 크기는?",
      "모든 부분 크기의 차가 1 이하가 되도록 고른다.",
      "3,3,2",
      "4,2,2",
      "6,1,1"
    ],
    "en": [
      "What are the sizes of the three parts of the Turán graph \\(T_3(8)\\)?",
      "Choose the part sizes so that they differ by at most one.",
      "\\(3,3,2\\)",
      "\\(4,2,2\\)",
      "\\(6,1,1\\)"
    ]
  },
  "vw-turan.legacy-3": {
    "source": [
      "T₃(6)에 있는 변 수는?",
      "크기 2인 부분 세 쌍에서 각각 2×2개의 변을 얻는다.",
      "12",
      "9",
      "15"
    ],
    "en": [
      "How many edges does \\(T_3(6)\\) have?",
      "Each of the three pairs of parts of size two contributes \\(2\\times2\\) edges.",
      "12",
      "9",
      "15"
    ]
  },
  "vw-turan.legacy-4": {
    "source": [
      "완전 r-부 그래프가 Kᵣ₊₁을 포함하지 않는 이유는?",
      "같은 부분 안의 두 정점은 인접하지 않는다.",
      "r+1개 정점 중 둘은 같은 부분에 있다",
      "모든 정점의 차수가 r이다",
      "각 부분이 완전그래프이다"
    ],
    "en": [
      "Why does a complete \\(r\\)-partite graph contain no \\(K_{r+1}\\)?",
      "Two vertices in the same part are not adjacent.",
      "Among \\(r+1\\) vertices, two lie in the same part.",
      "Every vertex has degree \\(r\\).",
      "Each part is a complete graph."
    ]
  },
  "vw-turan.legacy-5": {
    "source": [
      "완전이분그래프의 부분 크기가 a≥b+2이다. 큰 부분에서 작은 쪽으로 정점 하나를 옮길 때 변 수의 증가는?",
      "(a−1)(b+1)−ab=a−b−1로 양수다.",
      "a−b−1",
      "a+b−1",
      "b−a+1"
    ],
    "en": [
      "A complete bipartite graph has part sizes \\(a\\ge b+2\\). By how much does the number of edges increase if one vertex is moved from the larger part to the smaller part?",
      "The increase is \\((a-1)(b+1)-ab=a-b-1>0\\).",
      "\\(a-b-1\\)",
      "\\(a+b-1\\)",
      "\\(b-a+1\\)"
    ]
  },
  "vw-sdr.legacy-1": {
    "source": [
      "집합족 A₁=A₂={a}, A₃={b,c}가 서로 다른 대표계를 갖지 못하는 홀 조건의 증인은?",
      "두 집합의 합집합 크기가 1이어서 서로 다른 두 대표를 고를 수 없다.",
      "첫 두 집합",
      "세 집합 전체",
      "마지막 집합 하나"
    ],
    "en": [
      "For the family \\(A_1=A_2=\\{a\\}, A_3=\\{b,c\\}\\), which subfamily witnesses a failure of Hall's condition for a system of distinct representatives?",
      "The union of the first two sets has size one, so two distinct representatives cannot be chosen.",
      "The first two sets",
      "All three sets",
      "The last set alone"
    ]
  },
  "vw-sdr.legacy-2": {
    "source": [
      "A₁={a,b}, A₂={b}, A₃={a,c}의 서로 다른 대표를 차례로 쓰면?",
      "각 대표가 해당 집합에 속하고 모두 다르다.",
      "(a,b,c)",
      "(b,b,a)",
      "(a,c,b)"
    ],
    "en": [
      "For \\(A_1=\\{a,b\\}, A_2=\\{b\\}, A_3=\\{a,c\\}\\), which ordered triple gives distinct representatives?",
      "Each representative belongs to its corresponding set, and all are distinct.",
      "\\((a,b,c)\\)",
      "\\((b,b,a)\\)",
      "\\((a,c,b)\\)"
    ]
  },
  "vw-sdr.legacy-3": {
    "source": [
      "집합족에서 홀 조건이 요구하는 부등식은?",
      "일부 집합들끼리도 충분히 많은 대표 후보가 있어야 한다.",
      "임의의 k개 집합의 합집합 크기가 적어도 k",
      "전체 합집합 크기만 적어도 집합 수",
      "각 집합의 크기가 모두 같다"
    ],
    "en": [
      "What inequality does Hall's condition impose on a family of sets?",
      "Every subfamily must also have enough candidates for representatives.",
      "The union of any \\(k\\) sets has size at least \\(k\\).",
      "Only the entire union must have size at least the number of sets.",
      "All sets have the same size."
    ]
  },
  "vw-sdr.legacy-4": {
    "source": [
      "서로 다른 대표계는 해당 이분그래프의 어떤 대상인가?",
      "각 집합을 서로 다른 소속 원소와 짝짓는다.",
      "집합 쪽 모든 정점을 덮는 매칭",
      "모든 변을 지나는 길",
      "전체 그래프의 생성트리"
    ],
    "en": [
      "What does a system of distinct representatives correspond to in the associated bipartite graph?",
      "Each set is matched to a distinct element belonging to it.",
      "A matching covering every vertex on the set side",
      "A walk traversing every edge",
      "A spanning tree of the entire graph"
    ]
  },
  "vw-sdr.legacy-5": {
    "source": [
      "A₁,A₂,A₃가 모두 {1,2,3}일 때 순서 있는 서로 다른 대표계의 수는?",
      "첫 대표부터 3·2·1가지이다.",
      "6",
      "3",
      "27"
    ],
    "en": [
      "If \\(A_1,A_2,A_3\\) are all \\(\\{1,2,3\\}\\), how many ordered systems of distinct representatives are there?",
      "There are \\(3\\cdot2\\cdot1\\) choices, starting with the first representative.",
      "6",
      "3",
      "27"
    ]
  },
  "vw-dilworth.legacy-1": {
    "source": [
      "딜워스 정리에서 유한 부분순서집합의 너비는 무엇과 같은가?",
      "너비는 최대 반사슬 크기이고 최소 사슬 분할 수와 같다.",
      "집합을 분할하는 데 필요한 최소 사슬 수",
      "최대 사슬 길이",
      "최대 원소 수"
    ],
    "en": [
      "In Dilworth's theorem, what is the width of a finite partially ordered set equal to?",
      "The width is the maximum size of an antichain and equals the minimum number of chains in a partition.",
      "The minimum number of chains needed to partition the set",
      "The maximum chain length",
      "The number of maximal elements"
    ]
  },
  "vw-dilworth.legacy-2": {
    "source": [
      "세 원소 집합의 멱집합을 포함관계로 정렬했다. 최대 반사슬 크기는?",
      "슈페르너 정리에 의해 가장 큰 크기 층의 원소 수가 답이다.",
      "3",
      "4",
      "8"
    ],
    "en": [
      "Order the power set of a three-element set by inclusion. What is the maximum size of an antichain?",
      "By Sperner's theorem, the answer is the size of a largest rank level.",
      "3",
      "4",
      "8"
    ]
  },
  "vw-dilworth.legacy-3": {
    "source": [
      "너비 4인 유한 포셋을 세 사슬로 덮을 수 없는 이유는?",
      "네 원소를 덮으려면 적어도 네 사슬이 필요하다.",
      "네 원소 반사슬과 한 사슬은 최대 한 원소에서 만난다",
      "모든 사슬 길이가 4다",
      "포셋에는 사슬이 없다"
    ],
    "en": [
      "Why can a finite poset of width \\(4\\) not be covered by three chains?",
      "At least four chains are needed to cover the four elements.",
      "A chain intersects a four-element antichain in at most one element.",
      "Every chain has length \\(4\\).",
      "The poset contains no chains."
    ]
  },
  "vw-dilworth.legacy-4": {
    "source": [
      "네 원소 집합의 두 원소 부분집합 여섯 개는 왜 반사슬인가?",
      "엄격히 포함되면 크기가 커져야 한다.",
      "같은 크기의 서로 다른 유한집합은 서로를 포함하지 않는다",
      "모두 서로소이다",
      "모두 비교 가능하다"
    ],
    "en": [
      "Why do the six two-element subsets of a four-element set form an antichain?",
      "Strict inclusion would require an increase in cardinality.",
      "Distinct finite sets of equal cardinality cannot contain one another.",
      "They are pairwise disjoint.",
      "They are all comparable."
    ]
  },
  "vw-dilworth.legacy-5": {
    "source": [
      "전순서집합에 원소가 6개 있다. 너비는?",
      "서로 다른 어느 두 원소도 비교 가능하다.",
      "1",
      "6",
      "3"
    ],
    "en": [
      "A totally ordered set has six elements. What is its width?",
      "Any two distinct elements are comparable.",
      "1",
      "6",
      "3"
    ]
  },
  "vw-flow.legacy-1": {
    "source": [
      "유량값이 9인 가능 유량과 용량 9인 s–t 절단을 찾았다. 무엇을 아는가?",
      "임의의 절단 용량은 임의의 유량값의 상한이다.",
      "그 유량과 절단이 모두 최적이다",
      "서로 다른 최대유량이 9개다",
      "모든 변이 포화다"
    ],
    "en": [
      "A feasible flow of value \\(9\\) and an \\(s\\)-\\(t\\) cut of capacity \\(9\\) have been found. What follows?",
      "The capacity of any cut is an upper bound on the value of any feasible flow.",
      "Both the flow and the cut are optimal.",
      "There are nine distinct maximum flows.",
      "Every edge is saturated."
    ]
  },
  "vw-flow.legacy-2": {
    "source": [
      "증대 경로의 잔여 용량들이 5,2,7일 때 한 번에 늘릴 수 있는 최대량은?",
      "경로 위 병목인 최솟값만큼 증대한다.",
      "2",
      "7",
      "14"
    ],
    "en": [
      "An augmenting path has residual capacities \\(5,2,7\\). What is the maximum possible augmentation in one step?",
      "Augment by the minimum residual capacity, which is the bottleneck along the path.",
      "2",
      "7",
      "14"
    ]
  },
  "vw-flow.legacy-3": {
    "source": [
      "유량을 보낸 변의 역방향 잔여 변은 무엇을 허용하는가?",
      "최적 경로를 찾는 과정에서 이미 보낸 유량을 재배치할 수 있다.",
      "기존 유량 일부를 취소해 다른 경로로 바꾸기",
      "원 용량을 영구적으로 늘리기",
      "공급점 이외에서 유량 생성하기"
    ],
    "en": [
      "What does a backward residual edge corresponding to an edge carrying flow allow?",
      "Previously sent flow can be rearranged while searching for an optimal flow.",
      "Canceling some existing flow and rerouting it",
      "Permanently increasing the original capacity",
      "Creating flow at a vertex other than the source"
    ]
  },
  "vw-flow.legacy-4": {
    "source": [
      "용량이 정수인 유한 네트워크에서 보장되는 것은?",
      "정수 증대량을 사용하는 알고리즘으로 정수해에 도달한다.",
      "모든 변의 유량이 정수인 최대유량이 존재한다",
      "모든 최대유량이 정수이다",
      "최댓값이 변 개수와 같다"
    ],
    "en": [
      "What is guaranteed in a finite network with integer capacities?",
      "An algorithm using integer augmentations reaches an integral solution.",
      "There exists a maximum flow that is integral on every edge.",
      "Every maximum flow is integral.",
      "The maximum flow value equals the number of edges."
    ]
  },
  "vw-flow.legacy-5": {
    "source": [
      "s에서 x로 용량 3, x에서 t로 용량 5인 단일 경로의 최대유량은?",
      "중간 정점에서 유량이 보존되고 첫 변의 용량이 3이다.",
      "3",
      "5",
      "8"
    ],
    "en": [
      "What is the maximum flow along a single path from \\(s\\) to \\(x\\) of capacity \\(3\\), then from \\(x\\) to \\(t\\) of capacity \\(5\\)?",
      "Flow is conserved at the intermediate vertex, and the first edge has capacity \\(3\\).",
      "3",
      "5",
      "8"
    ]
  },
  "vw-debruijn.legacy-1": {
    "source": [
      "이진 순환 드 브루인 수열 B(2,4)의 길이는?",
      "네 비트 단어 2⁴개가 순환 위치마다 정확히 한 번 나온다.",
      "16",
      "8",
      "32"
    ],
    "en": [
      "What is the length of a binary cyclic de Bruijn sequence \\(B(2,4)\\)?",
      "Each of the \\(2^4\\) four-bit words occurs exactly once at a cyclic position.",
      "16",
      "8",
      "32"
    ]
  },
  "vw-debruijn.legacy-2": {
    "source": [
      "순환 단어 00010111은 길이 3의 이진 단어 몇 가지를 포함해야 B(2,3)인가?",
      "끝에서 처음으로 이어지는 창도 포함한다.",
      "8",
      "7",
      "6"
    ],
    "en": [
      "How many distinct binary words of length \\(3\\) must the cyclic word \\(00010111\\) contain to be a \\(B(2,3)\\) sequence?",
      "Include the windows that wrap around from the end to the beginning.",
      "8",
      "7",
      "6"
    ]
  },
  "vw-debruijn.legacy-3": {
    "source": [
      "n비트 단어를 변으로 갖는 드 브루인 그래프에서 한 변의 양 끝은?",
      "연달아 읽는 두 창은 n−1비트를 공유한다.",
      "그 단어의 n−1비트 접두사와 접미사",
      "첫 비트와 마지막 비트만",
      "그 단어와 비트별 보수"
    ],
    "en": [
      "In a de Bruijn graph whose edges are \\(n\\)-bit words, what are the endpoints of an edge?",
      "Two consecutive windows share \\(n-1\\) bits.",
      "The word's \\((n-1)\\)-bit prefix and suffix",
      "Only the first and last bits",
      "The word and its bitwise complement"
    ]
  },
  "vw-debruijn.legacy-4": {
    "source": [
      "순환 드 브루인 수열을 변을 쓰는 관점에서 구성하는 순회는?",
      "각 변이 출력해야 할 한 단어에 대응한다.",
      "모든 변을 정확히 한 번 쓰는 오일러 회로",
      "임의의 최단경로",
      "모든 변을 두 번 쓰는 순회"
    ],
    "en": [
      "Which traversal constructs a cyclic de Bruijn sequence in terms of the graph's edges?",
      "Each edge corresponds to one word that must be output.",
      "An Eulerian circuit using every edge exactly once",
      "An arbitrary shortest path",
      "A traversal using every edge twice"
    ]
  },
  "vw-debruijn.legacy-5": {
    "source": [
      "알파벳 크기가 3이면 길이 2인 창이 모두 등장하는 최소 순환 길이는?",
      "가능한 순서쌍은 3²개이고 드 브루인 수열이 하한을 달성한다.",
      "9",
      "6",
      "3"
    ],
    "en": [
      "For an alphabet of size \\(3\\), what is the minimum cyclic length in which every length-two window occurs?",
      "There are \\(3^2\\) possible ordered pairs, and a de Bruijn sequence attains the lower bound.",
      "9",
      "6",
      "3"
    ]
  },
  "vw-address.legacy-1": {
    "source": [
      "0,1,* 주소 사이 거리를 서로 0과 1인 좌표 수로 잰다. 01*와 10*의 거리는?",
      "첫 두 좌표에서만 반대 비트가 만난다.",
      "2",
      "3",
      "1"
    ],
    "en": [
      "The distance between addresses over \\(0,1,*\\) counts coordinates where one entry is \\(0\\) and the other is \\(1\\). What is the distance between \\(01*\\) and \\(10*\\)?",
      "Opposite bits occur only in the first two coordinates.",
      "2",
      "3",
      "1"
    ]
  },
  "vw-address.legacy-2": {
    "source": [
      "주소 0*1과 11*의 주소 거리는?",
      "첫 좌표가 0과 1이고 나머지는 한쪽이 별표이다.",
      "1",
      "0",
      "2"
    ],
    "en": [
      "What is the address distance between \\(0*1\\) and \\(11*\\)?",
      "The first coordinate has \\(0\\) and \\(1\\); each remaining coordinate has an asterisk on one side.",
      "1",
      "0",
      "2"
    ]
  },
  "vw-address.legacy-3": {
    "source": [
      "한 주소 좌표가 반대 비트를 주는 정점 쌍의 모양은?",
      "별표인 정점은 그 좌표의 분리에 참여하지 않는다.",
      "0 집합과 1 집합 사이의 완전이분그래프",
      "모든 정점의 완전그래프",
      "별표 집합의 모든 내부 쌍"
    ],
    "en": [
      "What graph is formed by vertex pairs assigned opposite bits in a single address coordinate?",
      "Vertices assigned an asterisk do not participate in separation at that coordinate.",
      "A complete bipartite graph between the \\(0\\)-set and the \\(1\\)-set",
      "A complete graph on all vertices",
      "All pairs within the asterisk set"
    ]
  },
  "vw-address.legacy-4": {
    "source": [
      "길이 2의 경로의 세 정점에 순서대로 00,01,11을 주었다. 양 끝 주소의 거리는?",
      "양 끝은 두 좌표 모두 다르므로 경로 거리 2를 보존한다.",
      "2",
      "1",
      "0"
    ],
    "en": [
      "The three vertices of a path of length two are assigned \\(00,01,11\\), in order. What is the address distance between the endpoints?",
      "The endpoints differ in both coordinates, preserving their path distance of \\(2\\).",
      "2",
      "1",
      "0"
    ]
  },
  "vw-address.legacy-5": {
    "source": [
      "별표 없는 이진 주소 길이가 m일 때 서로 다른 주소를 줄 수 있는 최대 대상 수는?",
      "각 좌표에 두 선택이 있으므로 비트열은 2ᵐ개이다.",
      "2ᵐ",
      "m²이면 항상 같다",
      "2m이면 항상 같다"
    ],
    "en": [
      "For binary addresses of length \\(m\\) with no asterisks, what is the maximum number of objects that can be given distinct addresses?",
      "There are two choices per coordinate, giving \\(2^m\\) bit strings.",
      "\\(2^m\\)",
      "Always \\(m^2\\)",
      "Always \\(2m\\)"
    ]
  },
  "vw-permanent.legacy-1": {
    "source": [
      "2×2 행렬 [[1,2],[3,4]]의 퍼머넌트는?",
      "1·4+2·3이며 순열 부호를 넣지 않는다.",
      "10",
      "−2",
      "6"
    ],
    "en": [
      "What is the permanent of the \\(2\\times2\\) matrix \\(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\)?",
      "It is \\(1\\cdot4+2\\cdot3\\), with no permutation signs.",
      "10",
      "\\(-2\\)",
      "6"
    ]
  },
  "vw-permanent.legacy-2": {
    "source": [
      "n×n 전부 1인 행렬의 퍼머넌트는?",
      "각 순열이 1씩 기여한다.",
      "n!",
      "2ⁿ",
      "1"
    ],
    "en": [
      "What is the permanent of the \\(n\\times n\\) all-ones matrix?",
      "Each permutation contributes one.",
      "\\(n!\\)",
      "\\(2^n\\)",
      "1"
    ]
  },
  "vw-permanent.legacy-3": {
    "source": [
      "이분그래프의 두 부분 사이 0–1 인접행렬의 퍼머넌트가 세는 것은 (두 부분 크기가 같을 때)?",
      "각 순열이 서로 다른 열을 하나씩 선택하는 배치를 나타낸다.",
      "완전매칭 수",
      "생성트리 수",
      "모든 매칭 수"
    ],
    "en": [
      "What does the permanent of the \\(0\\)-\\(1\\) adjacency matrix between the two parts of a bipartite graph count, when the parts have equal size?",
      "Each permutation represents an assignment selecting a different column for each row.",
      "The number of perfect matchings",
      "The number of spanning trees",
      "The number of all matchings"
    ]
  },
  "vw-permanent.legacy-4": {
    "source": [
      "행렬의 두 행을 교환하면 퍼머넌트는?",
      "순열 항의 순서만 바뀌고 부호가 없다.",
      "같다",
      "부호가 바뀐다",
      "항상 0이 된다"
    ],
    "en": [
      "What happens to the permanent when two rows of a matrix are interchanged?",
      "Only the order of the permutation terms changes, and there are no signs.",
      "It is unchanged.",
      "Its sign changes.",
      "It always becomes zero."
    ]
  },
  "vw-permanent.legacy-5": {
    "source": [
      "3×3 단위행렬의 퍼머넌트는?",
      "항등순열에 해당하는 항만 1이다.",
      "1",
      "3",
      "6"
    ],
    "en": [
      "What is the permanent of the \\(3\\times3\\) identity matrix?",
      "Only the term corresponding to the identity permutation equals one.",
      "1",
      "3",
      "6"
    ]
  },
  "vw-vdw.legacy-1": {
    "source": [
      "n×n 이중확률행렬 A의 퍼머넌트에 대한 판 데르 바르던 하한은?",
      "모든 항이 1/n인 행렬이 n!/nⁿ을 달성한다.",
      "n!/nⁿ",
      "1/n!",
      "n!"
    ],
    "en": [
      "What is the van der Waerden lower bound for the permanent of an \\(n\\times n\\) doubly stochastic matrix \\(A\\)?",
      "The matrix with every entry equal to \\(1/n\\) attains \\(n!/n^n\\).",
      "\\(n!/n^n\\)",
      "\\(1/n!\\)",
      "\\(n!\\)"
    ]
  },
  "vw-vdw.legacy-2": {
    "source": [
      "3×3 행렬의 모든 항이 1/3이다. 퍼머넌트는?",
      "6개의 순열에서 각각 1/27을 더한다.",
      "2/9",
      "1/3",
      "1/27"
    ],
    "en": [
      "Every entry of a \\(3\\times3\\) matrix equals \\(1/3\\). What is its permanent?",
      "Each of the six permutations contributes \\(1/27\\).",
      "\\(2/9\\)",
      "\\(1/3\\)",
      "\\(1/27\\)"
    ]
  },
  "vw-vdw.legacy-3": {
    "source": [
      "이중확률행렬의 정의는?",
      "두 방향의 합 제약이 모두 필요하다.",
      "비음수이고 각 행합과 열합이 모두 1이다",
      "대칭이고 대각선이 모두 1이다",
      "각 행합만 1이면 된다"
    ],
    "en": [
      "What is the definition of a doubly stochastic matrix?",
      "Both sets of sum constraints are required.",
      "It is nonnegative, and every row sum and column sum is one.",
      "It is symmetric, with every diagonal entry equal to one.",
      "Only the row sums need to equal one."
    ]
  },
  "vw-vdw.legacy-4": {
    "source": [
      "[[t,1−t],[1−t,t]]의 퍼머넌트가 최소인 t는 (0≤t≤1)?",
      "t²+(1−t)²=2(t−1/2)²+1/2이다.",
      "1/2",
      "0",
      "1"
    ],
    "en": [
      "For which \\(t\\) is the permanent of \\(\\begin{pmatrix}t&1-t\\\\1-t&t\\end{pmatrix}\\) minimized, where \\(0\\le t\\le1\\)?",
      "The permanent is \\(t^2+(1-t)^2=2(t-1/2)^2+1/2\\).",
      "\\(1/2\\)",
      "0",
      "1"
    ]
  },
  "vw-vdw.legacy-5": {
    "source": [
      "양쪽에 각각 n개 정점인 d-정칙 이분그래프(d>0)의 0–1 인접행렬을 이중확률로 만드는 방법은?",
      "행합과 열합이 모두 d이다.",
      "모든 항을 d로 나눈다",
      "모든 항을 n!로 나눈다",
      "전치만 한다"
    ],
    "en": [
      "How can the \\(0\\)-\\(1\\) adjacency matrix of a \\(d\\)-regular bipartite graph with \\(n\\) vertices on each side, \\(d>0\\), be made doubly stochastic?",
      "Every row and column sum equals \\(d\\).",
      "Divide every entry by \\(d\\).",
      "Divide every entry by \\(n!\\).",
      "Simply transpose it."
    ]
  },
  "vw-binarymat.legacy-1": {
    "source": [
      "0–1 행렬의 행합이 3,2,1이라면 모든 열합의 합은?",
      "1인 항을 행별로 세거나 열별로 세도 같다.",
      "6",
      "3",
      "9"
    ],
    "en": [
      "If the row sums of a \\(0\\)-\\(1\\) matrix are \\(3,2,1\\), what is the sum of all column sums?",
      "Counting the entries equal to one by rows or by columns gives the same result.",
      "6",
      "3",
      "9"
    ]
  },
  "vw-binarymat.legacy-2": {
    "source": [
      "행합과 열합을 보존하는 2×2 스위치는?",
      "각 행과 열에서 1 하나를 빼고 하나를 더한다.",
      "대각의 두 1과 나머지 두 0을 서로 뒤집는다",
      "한 행의 모든 비트를 뒤집는다",
      "아무 항이나 하나 바꾼다"
    ],
    "en": [
      "Which \\(2\\times2\\) switch preserves row and column sums?",
      "In each row and column, one entry changes from one to zero and one from zero to one.",
      "Flip two diagonal ones and the other two zeros.",
      "Flip every bit in one row.",
      "Change an arbitrary single entry."
    ]
  },
  "vw-binarymat.legacy-3": {
    "source": [
      "행합이 전부 1, 열합도 전부 1인 n×n 0–1 행렬은 몇 개인가?",
      "각 행의 유일한 1이 서로 다른 열에 있어 순열행렬이다.",
      "n!",
      "2ⁿ",
      "n²"
    ],
    "en": [
      "How many \\(n\\times n\\) binary matrices have every row and column sum equal to one?",
      "The unique ones in each row occupy distinct columns, giving a permutation matrix.",
      "\\(n!\\)",
      "\\(2^n\\)",
      "\\(n^2\\)"
    ]
  },
  "vw-binarymat.legacy-4": {
    "source": [
      "3×4 0–1 행렬의 한 열이 가질 수 있는 최대 열합은?",
      "각 행이 해당 열에 최대 한 개의 1을 보탠다.",
      "3",
      "4",
      "7"
    ],
    "en": [
      "What is the largest possible column sum of a \\(3\\times4\\) binary matrix?",
      "Each row contributes at most one to that column.",
      "3",
      "4",
      "7"
    ]
  },
  "vw-binarymat.legacy-5": {
    "source": [
      "행마다 합 2이고 열마다 합 3인 6×b 행렬이라면 b는?",
      "행으로 센 12와 열로 센 3b가 같다.",
      "4",
      "9",
      "6"
    ],
    "en": [
      "A \\(6\\times b\\) matrix has every row sum equal to two and every column sum equal to three. What is \\(b\\)?",
      "Counting by rows gives \\(12\\), and counting by columns gives \\(3b\\).",
      "4",
      "9",
      "6"
    ]
  },
  "vw-latin.legacy-1": {
    "source": [
      "차수 n인 라틴 방진에서 한 기호가 전체 표에 나오는 횟수는?",
      "각 행에 정확히 한 번씩 나온다.",
      "n",
      "n²",
      "1"
    ],
    "en": [
      "How many times does a given symbol occur in the entire Latin square of order \\(n\\)?",
      "It occurs exactly once in each row.",
      "\\(n\\)",
      "\\(n^2\\)",
      "1"
    ]
  },
  "vw-latin.legacy-2": {
    "source": [
      "ℤ/nℤ에서 L(i,j)=i+j로 만든 표가 라틴 방진인 이유는?",
      "고정한 한 좌표를 더하는 연산은 어느 n에서도 순열이다.",
      "각 행과 열에서 덧셈 이동이 전단사다",
      "n이 반드시 소수다",
      "모든 원소가 자기 자신의 역원이다"
    ],
    "en": [
      "Why is the table defined by \\(L(i,j)=i+j\\) in \\(\\mathbb Z/n\\mathbb Z\\) a Latin square?",
      "Adding a fixed coordinate gives a permutation for every \\(n\\).",
      "Addition by a fixed element is a bijection in each row and column.",
      "\\(n\\) must be prime.",
      "Every element is its own inverse."
    ]
  },
  "vw-latin.legacy-3": {
    "source": [
      "라틴 방진의 한 행과 다른 행을 통째로 바꾸면?",
      "행의 내용과 각 열의 기호 집합이 보존된다.",
      "여전히 라틴 방진이다",
      "열마다 기호가 반드시 중복된다",
      "차수가 1 감소한다"
    ],
    "en": [
      "What happens if two entire rows of a Latin square are interchanged?",
      "The row contents and the set of symbols in each column are preserved.",
      "It is still a Latin square.",
      "Every column must now contain repeated symbols.",
      "Its order decreases by one."
    ]
  },
  "vw-latin.legacy-4": {
    "source": [
      "차수 3인 라틴 방진의 한 행이 1,3,□이다. 빈칸은?",
      "한 행에 세 기호가 모두 한 번씩 있어야 한다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "A row of a Latin square of order three is \\(1,3,\\square\\). What fills the blank?",
      "All three symbols must occur exactly once in each row.",
      "2",
      "1",
      "3"
    ]
  },
  "vw-latin.legacy-5": {
    "source": [
      "n×n 라틴 방진은 Kₙ,ₙ의 변을 어떻게 분해하는 것과 같은가?",
      "한 기호는 각 행 정점과 열 정점에 한 번씩 접한다.",
      "기호마다 하나씩 총 n개의 완전매칭",
      "n개의 생성트리",
      "n개의 삼각형"
    ],
    "en": [
      "An \\(n\\times n\\) Latin square is equivalent to which decomposition of the edges of \\(K_{n,n}\\)?",
      "Each symbol is incident exactly once to each row vertex and each column vertex.",
      "\\(n\\) perfect matchings, one for each symbol",
      "\\(n\\) spanning trees",
      "\\(n\\) triangles"
    ]
  },
  "vw-hadamard.legacy-1": {
    "source": [
      "차수 n의 ±1 아다마르 행렬 H가 만족하는 식은?",
      "행은 서로 직교하고 각 행의 제곱 노름은 n이다.",
      "HHᵀ=nI",
      "HHᵀ=I",
      "HHᵀ=nJ (J는 전부 1)"
    ],
    "en": [
      "What equation does a \\(\\pm1\\) Hadamard matrix \\(H\\) of order \\(n\\) satisfy?",
      "The rows are mutually orthogonal and each has squared norm \\(n\\).",
      "\\(HH^T=nI\\)",
      "\\(HH^T=I\\)",
      "\\(HH^T=nJ\\), where \\(J\\) is all ones"
    ]
  },
  "vw-hadamard.legacy-2": {
    "source": [
      "서로 직교하는 길이 8의 ±1 행 둘은 몇 좌표에서 다른가?",
      "내적은 일치 좌표 수에서 불일치 좌표 수를 뺀 값이다.",
      "4",
      "2",
      "8"
    ],
    "en": [
      "In how many coordinates do two orthogonal \\(\\pm1\\) rows of length eight differ?",
      "Their inner product equals the number of matching coordinates minus the number of differing coordinates.",
      "4",
      "2",
      "8"
    ]
  },
  "vw-hadamard.legacy-3": {
    "source": [
      "길이 2ᵐ인 이진 1차 리드·뮬러 부호 RM(1,m)의 차원은 (m≥1)?",
      "상수항과 m개의 일차항 계수를 고른다.",
      "m+1",
      "2ᵐ+1",
      "m−1"
    ],
    "en": [
      "What is the dimension of the binary first-order Reed–Muller code \\(RM(1,m)\\) of length \\(2^m\\), where \\(m\\ge1\\)?",
      "Choose the constant coefficient and the \\(m\\) linear coefficients.",
      "\\(m+1\\)",
      "\\(2^m+1\\)",
      "\\(m-1\\)"
    ]
  },
  "vw-hadamard.legacy-4": {
    "source": [
      "RM(1,3)에서 상수가 아닌 아핀 함수의 해밍 무게는?",
      "8개의 입력 중 절반에서 1이다.",
      "4",
      "3",
      "8"
    ],
    "en": [
      "What is the Hamming weight of a nonconstant affine function in \\(RM(1,3)\\)?",
      "It equals one on half of the eight inputs.",
      "4",
      "3",
      "8"
    ]
  },
  "vw-hadamard.legacy-5": {
    "source": [
      "H가 아다마르 행렬이면 [[H,H],[H,−H]]의 차수는?",
      "위·아래 행 블록 사이의 내적은 두 항이 상쇄된다.",
      "2n",
      "n+1",
      "n²이면 항상 같다"
    ],
    "en": [
      "If \\(H\\) is a Hadamard matrix, what is the order of \\(\\begin{pmatrix}H&H\\\\H&-H\\end{pmatrix}\\)?",
      "The two terms in an inner product between the upper and lower row blocks cancel.",
      "\\(2n\\)",
      "\\(n+1\\)",
      "Always \\(n^2\\)"
    ]
  },
  "vw-design.legacy-1": {
    "source": [
      "2-(7,3,1) 설계에서 한 점이 들어 있는 블록 수는?",
      "r(k−1)=λ(v−1)에 따라 2r=6이다.",
      "3",
      "7",
      "2"
    ],
    "en": [
      "In a \\(2\\)-\\((7,3,1)\\) design, how many blocks contain a given point?",
      "The identity \\(r(k-1)=\\lambda(v-1)\\) gives \\(2r=6\\).",
      "3",
      "7",
      "2"
    ]
  },
  "vw-design.legacy-2": {
    "source": [
      "2-(7,3,1) 설계의 블록 수는?",
      "점 쌍 21개를 블록마다 3쌍씩 한 번 덮는다.",
      "7",
      "3",
      "21"
    ],
    "en": [
      "How many blocks are in a \\(2\\)-\\((7,3,1)\\) design?",
      "Each of the 21 pairs of points is covered once, and each block covers three pairs.",
      "7",
      "3",
      "21"
    ]
  },
  "vw-design.legacy-3": {
    "source": [
      "2-(v,k,λ) 설계에서 매개변수 λ의 뜻은?",
      "모든 점 쌍에 대해 같은 횟수를 요구한다.",
      "서로 다른 두 점을 함께 포함하는 블록 수",
      "한 블록의 원소 수",
      "총 블록 수"
    ],
    "en": [
      "What does the parameter \\(\\lambda\\) mean in a \\(2\\)-\\((v,k,\\lambda)\\) design?",
      "Every pair of points is required to occur equally often.",
      "The number of blocks containing a given pair of distinct points",
      "The number of elements in a block",
      "The total number of blocks"
    ]
  },
  "vw-design.legacy-4": {
    "source": [
      "v개의 점, b개의 블록, 블록 크기 k, 점별 반복수 r에서 성립하는 식은?",
      "점과 그 점을 포함하는 블록의 쌍을 두 방향으로 센다.",
      "vr=bk",
      "vk=br",
      "v+b=r+k"
    ],
    "en": [
      "For \\(v\\) points, \\(b\\) blocks, block size \\(k\\), and replication number \\(r\\), which equation holds?",
      "Count incident point-block pairs in two ways.",
      "\\(vr=bk\\)",
      "\\(vk=br\\)",
      "\\(v+b=r+k\\)"
    ]
  },
  "vw-design.legacy-5": {
    "source": [
      "비자명한 2-설계에서 피셔 부등식은?",
      "점-블록 연결행렬의 행이 독립이므로 열 수는 행 수 이상이다.",
      "b≥v",
      "b<v",
      "b=2v"
    ],
    "en": [
      "What is Fisher's inequality for a nontrivial \\(2\\)-design?",
      "The rows of the point-block incidence matrix are independent, so there are at least as many columns as rows.",
      "\\(b\\ge v\\)",
      "\\(b<v\\)",
      "\\(b=2v\\)"
    ]
  },
  "vw-coding.legacy-1": {
    "source": [
      "블록 B의 지시벡터와 C의 지시벡터의 해밍 거리는?",
      "한 좌표가 다른 것은 두 블록 중 한 곳에만 그 점이 있을 때다.",
      "대칭차 B△C의 크기",
      "교집합의 크기",
      "합집합의 크기"
    ],
    "en": [
      "What is the Hamming distance between the indicator vectors of blocks \\(B\\) and \\(C\\)?",
      "A coordinate differs exactly when the corresponding point belongs to just one of the two blocks.",
      "The cardinality of the symmetric difference \\(B\\triangle C\\)",
      "The cardinality of their intersection",
      "The cardinality of their union"
    ]
  },
  "vw-coding.legacy-2": {
    "source": [
      "길이 v의 무게 k인 두 이진어의 지지집합 교집합 크기가 t이면 거리는?",
      "한쪽에만 있는 좌표가 양쪽 각각 k−t개다.",
      "2(k−t)",
      "k+t",
      "2k+t"
    ],
    "en": [
      "Two binary words of length \\(v\\) and weight \\(k\\) have supports whose intersection has size \\(t\\). What is their distance?",
      "Each support has \\(k-t\\) coordinates not in the other.",
      "\\(2(k-t)\\)",
      "\\(k+t\\)",
      "\\(2k+t\\)"
    ]
  },
  "vw-coding.legacy-3": {
    "source": [
      "최소거리 5인 부호로 반드시 정정할 수 있는 오류 수는?",
      "반지름 2인 해밍 공들은 서로 겹치지 않는다.",
      "2",
      "3",
      "4"
    ],
    "en": [
      "How many errors can a code of minimum distance five always correct?",
      "Hamming balls of radius two are disjoint.",
      "2",
      "3",
      "4"
    ]
  },
  "vw-coding.legacy-4": {
    "source": [
      "무게 3인 부호어의 지지집합들이 2-(7,3,1) 설계를 이룬다. 고정된 두 좌표가 함께 1인 부호어 수는?",
      "두 점이 함께 들어 있는 블록 수는 λ=1이다.",
      "1",
      "3",
      "7"
    ],
    "en": [
      "The supports of codewords of weight three form a \\(2\\)-\\((7,3,1)\\) design. How many codewords have ones in both of two fixed coordinates?",
      "The number of blocks containing both points is \\(\\lambda=1\\).",
      "1",
      "3",
      "7"
    ]
  },
  "vw-coding.legacy-5": {
    "source": [
      "서로 다른 모든 블록의 교집합 크기가 같은 균일 블록족의 지시벡터들은?",
      "해밍 거리는 두 블록 크기와 교집합 크기로 결정된다.",
      "서로 같은 거리에 있다",
      "모두 같은 벡터다",
      "항상 선형부호를 이룬다"
    ],
    "en": [
      "What is true of the indicator vectors of a uniform family of blocks in which every pair of distinct blocks has the same intersection size?",
      "The Hamming distance is determined by the two block sizes and the intersection size.",
      "They are mutually equidistant.",
      "They are all the same vector.",
      "They always form a linear code."
    ]
  },
  "vw-srg.legacy-1": {
    "source": [
      "강정칙 그래프 (v,k,λ,μ)에서 인접한 두 정점의 공통 이웃 수는?",
      "λ는 인접한 쌍에, μ는 비인접한 쌍에 사용한다.",
      "λ",
      "μ",
      "k−λ"
    ],
    "en": [
      "In a strongly regular graph with parameters \\((v,k,\\lambda,\\mu)\\), how many common neighbors do two adjacent vertices have?",
      "The parameter \\(\\lambda\\) applies to adjacent pairs, and \\(\\mu\\) to nonadjacent pairs.",
      "\\(\\lambda\\)",
      "\\(\\mu\\)",
      "\\(k-\\lambda\\)"
    ]
  },
  "vw-srg.legacy-2": {
    "source": [
      "5-순환 C₅의 강정칙 매개변수는?",
      "삼각형은 없고 비인접한 두 정점은 한 이웃을 공유한다.",
      "(5,2,0,1)",
      "(5,2,1,0)",
      "(5,4,3,2)"
    ],
    "en": [
      "What are the strongly regular parameters of the cycle \\(C_5\\)?",
      "There are no triangles, and two nonadjacent vertices share one neighbor.",
      "\\((5,2,0,1)\\)",
      "\\((5,2,1,0)\\)",
      "\\((5,4,3,2)\\)"
    ]
  },
  "vw-srg.legacy-3": {
    "source": [
      "강정칙 그래프에서 고정한 정점의 이웃과 비이웃 사이 변 수를 이중계수한 식은?",
      "각 이웃은 출발점과 λ개 공통 이웃 이외의 변으로 비이웃에 닿는다.",
      "k(k−λ−1)=(v−k−1)μ",
      "kλ=(v−1)μ",
      "vλ=kμ"
    ],
    "en": [
      "Which identity follows by double-counting edges between the neighbors and nonneighbors of a fixed vertex in a strongly regular graph?",
      "Each neighbor is joined to the fixed vertex and to \\(\\lambda\\) common neighbors; its remaining edges lead to nonneighbors.",
      "\\(k(k-\\lambda-1)=(v-k-1)\\mu\\)",
      "\\(k\\lambda=(v-1)\\mu\\)",
      "\\(v\\lambda=k\\mu\\)"
    ]
  },
  "vw-srg.legacy-4": {
    "source": [
      "단순그래프의 인접행렬 A에서 i≠j일 때 (A²)ᵢⱼ는?",
      "길이 2인 보행의 중간 정점을 센다.",
      "두 정점의 공통 이웃 수",
      "최단거리",
      "두 정점의 차수의 합"
    ],
    "en": [
      "For the adjacency matrix \\(A\\) of a simple graph, what is \\((A^2)_{ij}\\) when \\(i\\ne j\\)?",
      "It counts intermediate vertices of walks of length two.",
      "The number of common neighbors of the two vertices",
      "The shortest-path distance",
      "The sum of their degrees"
    ]
  },
  "vw-srg.legacy-5": {
    "source": [
      "부분기하 pg(s,t,α)의 점 그래프에서 한 점에 t+1개 직선이 지나고 선마다 s+1개 점이 있다. 그 점의 차수는?",
      "각 직선에 다른 점이 s개이고 두 점은 둘 이상의 직선을 공유하지 않는다.",
      "s(t+1)",
      "t(s+1)",
      "st"
    ],
    "en": [
      "In the point graph of a partial geometry \\(pg(s,t,\\alpha)\\), each point lies on \\(t+1\\) lines, each containing \\(s+1\\) points. What is the degree of a point?",
      "Each line contains \\(s\\) other points, and two points share at most one line.",
      "\\(s(t+1)\\)",
      "\\(t(s+1)\\)",
      "\\(st\\)"
    ]
  },
  "vw-orthogonal.legacy-1": {
    "source": [
      "두 차수 n 라틴 방진이 직교한다는 뜻은?",
      "겹쳐 놓은 표에서 순서쌍의 중복이 없어야 한다.",
      "같은 칸의 두 기호를 짝지으면 n²개 순서쌍이 한 번씩 나온다",
      "대응하는 행이 모두 동일하다",
      "모든 칸에 서로 다른 기호가 온다"
    ],
    "en": [
      "What does it mean for two Latin squares of order \\(n\\) to be orthogonal?",
      "The ordered pairs in the superimposed squares must not repeat.",
      "Pairing the symbols in corresponding cells produces each of the \\(n^2\\) ordered pairs exactly once.",
      "All corresponding rows are identical.",
      "Different symbols occur in every cell."
    ]
  },
  "vw-orthogonal.legacy-2": {
    "source": [
      "ℤ/5에서 L=i+j, M=i+2j를 겹친다. (L,M)=(1,4)인 칸 (i,j)는?",
      "M−L=j=3이고 i=1−3≡3이다.",
      "(3,3)",
      "(1,2)",
      "(4,1)"
    ],
    "en": [
      "Over \\(\\mathbb Z/5\\mathbb Z\\), superimpose \\(L=i+j\\) and \\(M=i+2j\\). Which cell \\((i,j)\\) has \\((L,M)=(1,4)\\)?",
      "We have \\(M-L=j=3\\) and \\(i=1-3\\equiv3\\).",
      "\\((3,3)\\)",
      "\\((1,2)\\)",
      "\\((4,1)\\)"
    ]
  },
  "vw-orthogonal.legacy-3": {
    "source": [
      "유한체에서 Lₐ(i,j)=i+aj가 라틴 방진이 되려면 a는?",
      "a≠0이면 각 행에서도 j에 대한 전단사가 된다.",
      "0이 아니어야 한다",
      "0이어야 한다",
      "반드시 1이어야 한다"
    ],
    "en": [
      "Over a finite field, what condition on \\(a\\) makes \\(L_a(i,j)=i+aj\\) a Latin square?",
      "If \\(a\\ne0\\), the map in \\(j\\) is also a bijection in each row.",
      "\\(a\\) must be nonzero.",
      "\\(a\\) must be zero.",
      "\\(a\\) must equal one."
    ]
  },
  "vw-orthogonal.legacy-4": {
    "source": [
      "유한체에서 Lₐ=i+aj, Lᵦ=i+bj (a,b≠0)가 직교하려면?",
      "두 식의 차에서 (b−a)j를 역산해 j와 i를 유일하게 복원한다.",
      "a≠b",
      "a=b",
      "a와 b의 합이 항상 0이어야 한다"
    ],
    "en": [
      "Over a finite field, when are \\(L_a=i+aj\\) and \\(L_b=i+bj\\), with \\(a,b\\ne0\\), orthogonal?",
      "Subtract the two equations and invert the coefficient in \\((b-a)j\\) to recover \\(j\\) and \\(i\\) uniquely.",
      "\\(a\\ne b\\)",
      "\\(a=b\\)",
      "The sum of \\(a\\) and \\(b\\) must always be zero."
    ]
  },
  "vw-orthogonal.legacy-5": {
    "source": [
      "차수 3인 직교 라틴 방진 두 개에서 기호쌍 (1,2)는 몇 번 나오는가?",
      "순서 있는 9개 기호쌍이 각각 한 칸에 대응한다.",
      "1",
      "3",
      "9"
    ],
    "en": [
      "How many times does the symbol pair \\((1,2)\\) occur in two orthogonal Latin squares of order three?",
      "Each of the nine ordered symbol pairs corresponds to exactly one cell.",
      "1",
      "3",
      "9"
    ]
  },
  "vw-projective.legacy-1": {
    "source": [
      "차수 q인 유한 사영평면에서 한 직선 위의 점 수는?",
      "차수의 정의에 따라 모든 직선에는 q+1개 점이 있다.",
      "q+1",
      "q",
      "q²"
    ],
    "en": [
      "How many points lie on a line in a finite projective plane of order \\(q\\)?",
      "By the definition of order, every line contains \\(q+1\\) points.",
      "\\(q+1\\)",
      "\\(q\\)",
      "\\(q^2\\)"
    ]
  },
  "vw-projective.legacy-2": {
    "source": [
      "차수 3인 사영평면의 점 수는?",
      "q²+q+1=13이다.",
      "13",
      "9",
      "12"
    ],
    "en": [
      "How many points are in a projective plane of order three?",
      "We have \\(q^2+q+1=13\\).",
      "13",
      "9",
      "12"
    ]
  },
  "vw-projective.legacy-3": {
    "source": [
      "PG(2,q)의 점은 3차원 벡터공간의 무엇에 대응하는가?",
      "동차좌표는 0이 아닌 스칼라배를 같은 점으로 본다.",
      "1차원 부분공간",
      "개별 영벡터",
      "모든 기저"
    ],
    "en": [
      "What do the points of \\(PG(2,q)\\) correspond to in a three-dimensional vector space?",
      "Homogeneous coordinates identify nonzero scalar multiples as the same point.",
      "One-dimensional subspaces",
      "Individual zero vectors",
      "All bases"
    ]
  },
  "vw-projective.legacy-4": {
    "source": [
      "서로 다른 두 사영평면 직선의 교점 수는?",
      "평행선도 사영완비화하면 한 점에서 만난다.",
      "1",
      "0",
      "2"
    ],
    "en": [
      "How many points of intersection do two distinct lines of a projective plane have?",
      "Even parallel lines meet at one point upon projective completion.",
      "1",
      "0",
      "2"
    ]
  },
  "vw-projective.legacy-5": {
    "source": [
      "차수 q인 사영평면에서 직선 하나와 그 위 점들을 삭제한다. 남는 점 수는?",
      "전체 q²+q+1에서 q+1을 뺀다.",
      "q²",
      "q²+1",
      "q²−q"
    ],
    "en": [
      "Delete one line and all its points from a projective plane of order \\(q\\). How many points remain?",
      "Subtract \\(q+1\\) from the total \\(q^2+q+1\\).",
      "\\(q^2\\)",
      "\\(q^2+1\\)",
      "\\(q^2-q\\)"
    ]
  },
  "vw-gaussian.legacy-1": {
    "source": [
      "가우스 이항계수 [n k]q가 세는 것은? (q는 소수 거듭제곱)",
      "같은 부분공간의 여러 기저를 동일시한 수다.",
      "𝔽qⁿ 안의 k차원 부분공간",
      "k개 벡터로 된 모든 순서 있는 목록",
      "k개의 임의 부분집합"
    ],
    "en": [
      "What does the Gaussian binomial coefficient \\({n\\brack k}_q\\) count, where \\(q\\) is a prime power?",
      "It counts bases after identifying those that span the same subspace.",
      "\\(k\\)-dimensional subspaces of \\(\\mathbb F_q^n\\)",
      "All ordered lists of \\(k\\) vectors",
      "Arbitrary \\(k\\)-element subsets"
    ]
  },
  "vw-gaussian.legacy-2": {
    "source": [
      "𝔽₂³의 1차원 부분공간 수는?",
      "0이 아닌 벡터 7개가 각각 다른 직선을 생성한다.",
      "7",
      "8",
      "3"
    ],
    "en": [
      "How many one-dimensional subspaces does \\(\\mathbb F_2^3\\) have?",
      "Each of the seven nonzero vectors spans a different line.",
      "7",
      "8",
      "3"
    ]
  },
  "vw-gaussian.legacy-3": {
    "source": [
      "𝔽₃²의 1차원 부분공간 수는?",
      "0이 아닌 8개 벡터를 각 직선의 2개 비영벡터로 나눈다.",
      "4",
      "8",
      "3"
    ],
    "en": [
      "How many one-dimensional subspaces does \\(\\mathbb F_3^2\\) have?",
      "Divide the eight nonzero vectors by the two nonzero vectors on each line.",
      "4",
      "8",
      "3"
    ]
  },
  "vw-gaussian.legacy-4": {
    "source": [
      "𝔽₂³의 2차원 부분공간에서 순서 있는 기저를 택하는 방법 수는?",
      "첫 비영벡터 3가지, 그 선형생성 밖 두 번째 벡터 2가지이다.",
      "6",
      "3",
      "9"
    ],
    "en": [
      "How many ordered bases can be chosen for a two-dimensional subspace of \\(\\mathbb F_2^3\\)?",
      "There are three choices for the first nonzero vector and two for the second vector outside its span.",
      "6",
      "3",
      "9"
    ]
  },
  "vw-gaussian.legacy-5": {
    "source": [
      "[n k]q와 [n n−k]q가 같은 이유는?",
      "차원 k는 여차원 k와 일대일로 대응한다.",
      "비퇴화 쌍선형형식에 대해 직교여공간 대응이 전단사다",
      "모든 부분공간 자체가 직교여공간과 같다",
      "q가 반드시 2다"
    ],
    "en": [
      "Why are \\({n\\brack k}_q\\) and \\({n\\brack n-k}_q\\) equal?",
      "Subspaces of dimension \\(k\\) correspond bijectively to subspaces of codimension \\(k\\).",
      "Taking orthogonal complements with respect to a nondegenerate bilinear form gives a bijection.",
      "Every subspace equals its own orthogonal complement.",
      "\\(q\\) must be two."
    ]
  },
  "vw-mobius.legacy-1": {
    "source": [
      "유한 포셋의 뫼비우스 함수에서 μ(x,x)의 값은?",
      "제타 함수의 합성곱 역원의 대각 성분이다.",
      "1",
      "0",
      "−1"
    ],
    "en": [
      "What is \\(\\mu(x,x)\\) for the Möbius function of a finite poset?",
      "It is a diagonal entry of the convolution inverse of the zeta function.",
      "1",
      "0",
      "\\(-1\\)"
    ]
  },
  "vw-mobius.legacy-2": {
    "source": [
      "x<y 사이에 다른 원소가 없을 때 μ(x,y)는?",
      "μ(x,x)+μ(x,y)=0이다.",
      "−1",
      "1",
      "0"
    ],
    "en": [
      "If \\(x<y\\) and there is no element strictly between them, what is \\(\\mu(x,y)\\)?",
      "We have \\(\\mu(x,x)+\\mu(x,y)=0\\).",
      "\\(-1\\)",
      "1",
      "0"
    ]
  },
  "vw-mobius.legacy-3": {
    "source": [
      "불 대수에서 A⊆B이고 B∖A의 크기가 3이면 μ(A,B)는?",
      "불 대수의 구간에서는 차이 원소 수 k에 대해 (−1)ᵏ이다.",
      "−1",
      "3",
      "0"
    ],
    "en": [
      "In a Boolean algebra, suppose \\(A\\subseteq B\\) and \\(B\\setminus A\\) has size three. What is \\(\\mu(A,B)\\)?",
      "On an interval of a Boolean algebra, the value is \\((-1)^k\\) when the difference has \\(k\\) elements.",
      "\\(-1\\)",
      "3",
      "0"
    ]
  },
  "vw-mobius.legacy-4": {
    "source": [
      "유한 포셋에서 g(x)=Σ_{y≤x} f(y)이다. 역변환은?",
      "제타 변환을 뫼비우스 함수로 반전한다.",
      "f(x)=Σ_{y≤x} μ(y,x)g(y)",
      "f(x)=Σ_{y≤x} g(y)",
      "항상 f(x)=g(x)"
    ],
    "en": [
      "In a finite poset, let \\(g(x)=\\sum_{y\\le x}f(y)\\). What is the inverse transform?",
      "The zeta transform is inverted using the Möbius function.",
      "\\(f(x)=\\sum_{y\\le x}\\mu(y,x)g(y)\\)",
      "\\(f(x)=\\sum_{y\\le x}g(y)\\)",
      "Always \\(f(x)=g(x)\\)"
    ]
  },
  "vw-mobius.legacy-5": {
    "source": [
      "이산적인 두 원소 포셋에 서로 비교할 수 없는 점 a,b가 있다. 격자가 되기 위해 추가로 필요한 것은?",
      "격자에서는 모든 쌍의 최대하계와 최소상계가 존재한다.",
      "모든 원소쌍의 유일한 만남과 이음",
      "최대 사슬 길이 2",
      "순서쌍의 개수가 짝수"
    ],
    "en": [
      "A discrete two-element poset has incomparable elements \\(a,b\\). What additional property is required for it to be a lattice?",
      "In a lattice, every pair has a greatest lower bound and a least upper bound.",
      "Every pair of elements has a unique meet and join.",
      "The maximum chain length is two.",
      "The number of ordered pairs is even."
    ]
  },
  "vw-projective-design.legacy-1": {
    "source": [
      "차수 q 사영평면의 직선을 블록으로 보면 λ는?",
      "서로 다른 두 점이 유일한 직선을 결정한다.",
      "1",
      "q",
      "q+1"
    ],
    "en": [
      "Regarding the lines of a projective plane of order \\(q\\) as blocks, what is \\(\\lambda\\)?",
      "Two distinct points determine a unique line.",
      "1",
      "\\(q\\)",
      "\\(q+1\\)"
    ]
  },
  "vw-projective-design.legacy-2": {
    "source": [
      "파노 평면의 연결 설계 매개변수 (v,k,λ)는?",
      "차수 2의 사영평면에는 점 7개, 한 직선에 점 3개가 있다.",
      "(7,3,1)",
      "(7,4,1)",
      "(8,3,2)"
    ],
    "en": [
      "What are the incidence design parameters \\((v,k,\\lambda)\\) of the Fano plane?",
      "A projective plane of order two has seven points and three points on each line.",
      "\\((7,3,1)\\)",
      "\\((7,4,1)\\)",
      "\\((8,3,2)\\)"
    ]
  },
  "vw-projective-design.legacy-3": {
    "source": [
      "사영평면에서 점과 직선의 역할을 바꾸면?",
      "두 점이 유일한 직선을 정하는 공리는 두 직선이 유일한 점에서 만나는 공리와 쌍대다.",
      "쌍대 사영평면이 된다",
      "항상 아핀평면이 된다",
      "차수가 하나 감소한다"
    ],
    "en": [
      "What happens when the roles of points and lines in a projective plane are interchanged?",
      "The axiom that two points determine a unique line is dual to the axiom that two lines meet at a unique point.",
      "The dual projective plane is obtained.",
      "An affine plane is always obtained.",
      "The order decreases by one."
    ]
  },
  "vw-projective-design.legacy-4": {
    "source": [
      "연결행렬 N의 행을 점, 열을 직선으로 잡았다. 차수 q 사영평면에서 NNᵀ는? (J는 모두 1)",
      "대각은 한 점을 지나는 q+1개 직선 수, 비대각은 두 점의 공통 직선 하나다.",
      "qI+J",
      "(q+1)I",
      "J"
    ],
    "en": [
      "Let \\(N\\) be the incidence matrix with rows indexed by points and columns by lines. What is \\(NN^T\\) for a projective plane of order \\(q\\), where \\(J\\) is all ones?",
      "The diagonal entries count the \\(q+1\\) lines through a point, and the off-diagonal entries count the unique line through two points.",
      "\\(qI+J\\)",
      "\\((q+1)I\\)",
      "\\(J\\)"
    ]
  },
  "vw-projective-design.legacy-5": {
    "source": [
      "차수 3인 아핀평면에서 같은 평행류의 서로 다른 직선 두 개는?",
      "같은 무한원점을 지나는 사영직선들에서 무한직선을 삭제한 결과다.",
      "공통점이 없다",
      "정확히 한 점에서 만난다",
      "항상 같은 직선이다"
    ],
    "en": [
      "What is true of two distinct lines in the same parallel class of an affine plane of order three?",
      "They arise by deleting the line at infinity from projective lines through the same point at infinity.",
      "They have no common point.",
      "They meet at exactly one point.",
      "They are always the same line."
    ]
  },
  "vw-difference.legacy-1": {
    "source": [
      "(v,k,λ) 차집합 D의 서로 다른 순서 있는 두 원소의 차는 각 비영 군원에 몇 번 나오는가?",
      "같은 차의 표현 수가 일정한 것이 정의다.",
      "λ",
      "k",
      "v−1"
    ],
    "en": [
      "In a \\((v,k,\\lambda)\\) difference set \\(D\\), how many times does each nonzero group element occur as the difference of an ordered pair of distinct elements of \\(D\\)?",
      "The definition requires the number of representations of each such difference to be constant.",
      "\\(\\lambda\\)",
      "\\(k\\)",
      "\\(v-1\\)"
    ]
  },
  "vw-difference.legacy-2": {
    "source": [
      "차집합의 매개변수에서 k(k−1)과 같은 값은?",
      "서로 다른 순서쌍을 직접 세거나 비항등 차에 따라 분류한다.",
      "λ(v−1)",
      "λv",
      "kv"
    ],
    "en": [
      "Which expression equals \\(k(k-1)\\) for the parameters of a difference set?",
      "Count ordered pairs of distinct elements directly or classify them by their nonidentity difference.",
      "\\(\\lambda(v-1)\\)",
      "\\(\\lambda v\\)",
      "\\(kv\\)"
    ]
  },
  "vw-difference.legacy-3": {
    "source": [
      "ℤ/7에서 D={0,1,3}의 비영 차 여섯 개는?",
      "차는 1,3,6,2,4,5로 모든 비영 잉여류를 덮는다.",
      "1부터 6까지 각각 한 번",
      "짝수만 두 번씩",
      "1과 6만 세 번씩"
    ],
    "en": [
      "In \\(\\mathbb Z/7\\mathbb Z\\), what are the six nonzero differences of \\(D=\\{0,1,3\\}\\)?",
      "The differences are \\(1,3,6,2,4,5\\), covering all nonzero residue classes.",
      "Each of \\(1\\) through \\(6\\) once",
      "Only even residues, twice each",
      "Only \\(1\\) and \\(6\\), three times each"
    ]
  },
  "vw-difference.legacy-4": {
    "source": [
      "가법군에서 D를 D+t로 평행이동하면 차의 다중집합은?",
      "(d+t)−(e+t)=d−e이다.",
      "그대로다",
      "모두 t만큼 증가한다",
      "모두 2t 증가한다"
    ],
    "en": [
      "In an additive group, what happens to the multiset of differences when \\(D\\) is translated to \\(D+t\\)?",
      "We have \\((d+t)-(e+t)=d-e\\).",
      "It remains unchanged.",
      "Every difference increases by \\(t\\).",
      "Every difference increases by \\(2t\\)."
    ]
  },
  "vw-difference.legacy-5": {
    "source": [
      "군의 자기동형 φ가 차집합 D를 차집합으로 보내는 이유는?",
      "군연산을 보존하며 비항등 원소들을 순열한다.",
      "차의 표현에 전단사로 작용한다",
      "모든 원소를 고정한다",
      "반드시 D를 자기 자신으로 보낸다"
    ],
    "en": [
      "Why does a group automorphism \\(\\phi\\) send a difference set \\(D\\) to a difference set?",
      "It preserves the group operation and permutes the nonidentity elements.",
      "It acts bijectively on representations of differences.",
      "It fixes every element.",
      "It must map \\(D\\) to itself."
    ]
  },
  "vw-groupring.legacy-1": {
    "source": [
      "군환에서 D를 원소들의 형식적 합으로 놓고 D⁽⁻¹⁾를 역원들의 합으로 놓는다. DD⁽⁻¹⁾의 항등원 계수는?",
      "de⁻¹=1이려면 d=e이다.",
      "D의 크기 k",
      "k²",
      "0"
    ],
    "en": [
      "In a group ring, write \\(D\\) as the formal sum of its elements and \\(D^{(-1)}\\) as the sum of their inverses. What is the coefficient of the identity in \\(DD^{(-1)}\\)?",
      "The equation \\(de^{-1}=1\\) holds exactly when \\(d=e\\).",
      "The size \\(k\\) of \\(D\\)",
      "\\(k^2\\)",
      "0"
    ]
  },
  "vw-groupring.legacy-2": {
    "source": [
      "(v,k,λ) 차집합에 대해 G를 모든 군원의 합이라고 쓰면 DD⁽⁻¹⁾는? (1은 항등원)",
      "비항등원의 계수는 λ, 항등원의 계수는 k이다.",
      "(k−λ)·1+λG",
      "kG",
      "(k+λ)G"
    ],
    "en": [
      "For a \\((v,k,\\lambda)\\) difference set, write \\(G\\) for the sum of all group elements. What is \\(DD^{(-1)}\\), where \\(1\\) denotes the identity?",
      "Every nonidentity element has coefficient \\(\\lambda\\), and the identity has coefficient \\(k\\).",
      "\\((k-\\lambda)\\cdot1+\\lambda G\\)",
      "\\(kG\\)",
      "\\((k+\\lambda)G\\)"
    ]
  },
  "vw-groupring.legacy-3": {
    "source": [
      "유한 아벨군의 비자명한 복소 캐릭터 χ에서 Σ_{g∈G}χ(g)는?",
      "χ(h)≠1인 h로 평행이동하면 합은 그대로이면서 χ(h)배가 된다.",
      "0",
      "1",
      "군의 크기"
    ],
    "en": [
      "For a nontrivial complex character \\(\\chi\\) of a finite abelian group, what is \\(\\sum_{g\\in G}\\chi(g)\\)?",
      "Translation by an element \\(h\\) with \\(\\chi(h)\\ne1\\) leaves the sum unchanged while multiplying it by \\(\\chi(h)\\).",
      "0",
      "1",
      "The order of the group"
    ]
  },
  "vw-groupring.legacy-4": {
    "source": [
      "차집합 D와 비자명한 캐릭터 χ에 대해 χ(D)의 절댓값의 제곱은?",
      "차집합의 군환 항등식에 χ를 적용하면 전체 군의 합이 사라진다.",
      "k−λ",
      "k+λ",
      "v²"
    ],
    "en": [
      "For a difference set \\(D\\) and a nontrivial character \\(\\chi\\), what is the squared absolute value of \\(\\chi(D)\\)?",
      "Applying \\(\\chi\\) to the group-ring identity for the difference set makes the sum over the whole group vanish.",
      "\\(k-\\lambda\\)",
      "\\(k+\\lambda\\)",
      "\\(v^2\\)"
    ]
  },
  "vw-groupring.legacy-5": {
    "source": [
      "가법 순환군의 군환에서 형식적 곱의 t 계수가 세는 것은?",
      "분배법칙으로 항을 곱한 뒤 같은 군원에 해당하는 계수를 더한다.",
      "a+b=t인 항들의 가중 합",
      "a−b=t인 쌍만 무조건 센다",
      "항상 0이다"
    ],
    "en": [
      "In the group ring of an additive cyclic group, what does the coefficient of \\(t\\) in a formal product count?",
      "Use distributivity to multiply the terms, then add the coefficients corresponding to the same group element.",
      "The weighted sum of terms with \\(a+b=t\\)",
      "It always counts only pairs with \\(a-b=t\\).",
      "It is always zero."
    ]
  },
  "vw-symmetric.legacy-1": {
    "source": [
      "대칭 2-설계에서 '대칭'이 뜻하는 매개변수 등식은?",
      "블록 수와 점 수가 같다.",
      "b=v",
      "k=λ",
      "v=2k"
    ],
    "en": [
      "In a symmetric \\(2\\)-design, what parameter equality does the term symmetric refer to?",
      "The number of blocks equals the number of points.",
      "\\(b=v\\)",
      "\\(k=\\lambda\\)",
      "\\(v=2k\\)"
    ]
  },
  "vw-symmetric.legacy-2": {
    "source": [
      "대칭 2-(v,k,λ) 설계의 서로 다른 두 블록의 교집합 크기는?",
      "대칭 설계의 쌍대 역시 같은 매개변수의 2-설계다.",
      "λ",
      "k",
      "v−k"
    ],
    "en": [
      "What is the intersection size of two distinct blocks in a symmetric \\(2\\)-\\((v,k,\\lambda)\\) design?",
      "The dual of a symmetric design is also a \\(2\\)-design with the same parameters.",
      "\\(\\lambda\\)",
      "\\(k\\)",
      "\\(v-k\\)"
    ]
  },
  "vw-symmetric.legacy-3": {
    "source": [
      "대칭 2-(7,3,1) 설계의 서로 다른 블록 두 개를 이진어로 쓰면 해밍 거리는?",
      "2(k−λ)=4이다.",
      "4",
      "2",
      "6"
    ],
    "en": [
      "What is the Hamming distance between the binary words representing two distinct blocks of a symmetric \\(2\\)-\\((7,3,1)\\) design?",
      "The distance is \\(2(k-\\lambda)=4\\).",
      "4",
      "2",
      "6"
    ]
  },
  "vw-symmetric.legacy-4": {
    "source": [
      "블록 크기 k인 설계의 지시벡터에서 모든 비트를 뒤집으면 새 무게는?",
      "v개의 위치 중 원래 0이었던 좌표가 새 1이다.",
      "v−k",
      "k−1",
      "v+k"
    ],
    "en": [
      "If every bit of the indicator vector of a block of size \\(k\\) is flipped, what is its new weight?",
      "Among the \\(v\\) positions, the original zeros become the new ones.",
      "\\(v-k\\)",
      "\\(k-1\\)",
      "\\(v+k\\)"
    ]
  },
  "vw-symmetric.legacy-5": {
    "source": [
      "파노 평면에서 두 직선의 지시벡터의 𝔽₂ 내적은? (두 직선은 다르다)",
      "공통점이 정확히 1개라서 내적이 1 mod 2이다.",
      "1",
      "0",
      "3"
    ],
    "en": [
      "What is the inner product over \\(\\mathbb F_2\\) of the indicator vectors of two distinct lines in the Fano plane?",
      "They have exactly one point in common, so the inner product is \\(1\\bmod 2\\).",
      "1",
      "0",
      "3"
    ]
  },
  "vw-scheme.legacy-1": {
    "source": [
      "대칭 연관 구조에서 관계들이 X×X를 분할한다. 각 관계의 0–1 행렬을 더한 결과는?",
      "각 순서쌍이 정확히 한 관계에 속한다.",
      "모든 항이 1인 J",
      "단위행렬 I",
      "영행렬"
    ],
    "en": [
      "In a symmetric association scheme, the relations partition \\(X\\times X\\). What is the sum of their \\(0\\)-\\(1\\) matrices?",
      "Each ordered pair belongs to exactly one relation.",
      "The all-ones matrix \\(J\\)",
      "The identity matrix \\(I\\)",
      "The zero matrix"
    ]
  },
  "vw-scheme.legacy-2": {
    "source": [
      "대각 관계 R₀의 인접행렬은?",
      "x=y일 때에만 1이다.",
      "단위행렬",
      "전부 1인 행렬",
      "영행렬"
    ],
    "en": [
      "What is the adjacency matrix of the diagonal relation \\(R_0\\)?",
      "Its entry is one exactly when \\(x=y\\).",
      "The identity matrix",
      "The all-ones matrix",
      "The zero matrix"
    ]
  },
  "vw-scheme.legacy-3": {
    "source": [
      "관계행렬 AᵢAⱼ를 관계행렬들의 선형결합으로 나타낼 수 있는 이유는?",
      "일정한 교차수들이 곱의 계수가 된다.",
      "중간점 수가 양 끝이 속한 관계에만 의존한다",
      "모든 관계가 완전그래프다",
      "모든 행렬의 랭크가 1이다"
    ],
    "en": [
      "Why can the product \\(A_iA_j\\) of relation matrices be expressed as a linear combination of the relation matrices?",
      "The constant intersection numbers become the coefficients in the product.",
      "The number of intermediate points depends only on the relation containing the endpoints.",
      "Every relation is a complete graph.",
      "Every matrix has rank one."
    ]
  },
  "vw-scheme.legacy-4": {
    "source": [
      "이진 길이 3 해밍 스킴에서 고정된 단어와 거리가 2인 단어 수는?",
      "세 위치 중 뒤집을 두 곳을 고른다.",
      "3",
      "6",
      "4"
    ],
    "en": [
      "In the binary Hamming scheme of length three, how many words are at distance two from a fixed word?",
      "Choose two of the three positions to flip.",
      "3",
      "6",
      "4"
    ]
  },
  "vw-scheme.legacy-5": {
    "source": [
      "대칭 강정칙 그래프에서 대각, 인접, 비인접 관계의 행렬 셋은?",
      "세 0–1 행렬이 대각 및 서로 다른 정점의 두 경우를 분할한다.",
      "I, A, J−I−A",
      "I, A, Aᵀ만",
      "I, J, 2J"
    ],
    "en": [
      "For a symmetric strongly regular graph, what are the three matrices for the diagonal, adjacency, and nonadjacency relations?",
      "The three \\(0\\)-\\(1\\) matrices partition the diagonal and the two possibilities for distinct vertices.",
      "\\(I,A,J-I-A\\)",
      "Only \\(I,A,A^T\\)",
      "\\(I,J,2J\\)"
    ]
  },
  "vw-whitney.legacy-1": {
    "source": [
      "연결 평면 그래프에서 한 다리가 쌍대 그래프에서는 무엇이 되는가?",
      "다리의 양쪽 면이 같아 쌍대변의 양 끝이 같다.",
      "루프",
      "항상 다리",
      "고립 정점"
    ],
    "en": [
      "What does a bridge of a connected plane graph become in its dual graph?",
      "A bridge has the same face on both sides, so the endpoints of its dual edge coincide.",
      "A loop",
      "Always a bridge",
      "An isolated vertex"
    ]
  },
  "vw-whitney.legacy-2": {
    "source": [
      "평면 그래프의 단순 사이클에 쌍대적으로 대응하는 최소 절단을 무엇이라 하는가?",
      "평면 쌍대성은 사이클과 포함관계상 최소인 비어 있지 않은 절단을 교환한다.",
      "본드",
      "생성트리",
      "매칭"
    ],
    "en": [
      "What is the minimal cut corresponding by duality to a simple cycle in a plane graph called?",
      "Plane duality interchanges cycles and inclusion-minimal nonempty cuts.",
      "A bond",
      "A spanning tree",
      "A matching"
    ]
  },
  "vw-whitney.legacy-3": {
    "source": [
      "연결 평면 그래프에서 생성트리 T에 속하지 않는 변들의 쌍대변은?",
      "생성트리의 여집합이 쌍대 매트로이드의 기저이다.",
      "쌍대 그래프의 생성트리",
      "항상 완전매칭",
      "항상 모든 쌍대변"
    ],
    "en": [
      "Let \\(T\\) be a spanning tree of a connected plane graph. What do the dual edges corresponding to edges outside \\(T\\) form?",
      "The complement of a spanning tree is a basis of the dual matroid.",
      "A spanning tree of the dual graph",
      "Always a perfect matching",
      "Always all dual edges"
    ]
  },
  "vw-whitney.legacy-4": {
    "source": [
      "삼각형을 평면에 그렸을 때 그 쌍대의 정점 수와 변 수는?",
      "안쪽과 바깥쪽 두 면이 세 변 각각을 사이에 두고 만난다.",
      "2와 3",
      "3과 2",
      "1과 3"
    ],
    "en": [
      "When a triangle is drawn in the plane, how many vertices and edges does its dual graph have?",
      "The inner and outer faces meet across each of the three edges.",
      "2 vertices and 3 edges",
      "3 vertices and 2 edges",
      "1 vertex and 3 edges"
    ]
  },
  "vw-whitney.legacy-5": {
    "source": [
      "그래픽 매트로이드에서 독립적인 변 집합을 판정하는 조건은?",
      "독립집합은 숲이며 기저는 연결 그래프에서 생성트리이다.",
      "사이클이 없다",
      "반드시 연결이다",
      "항상 모든 정점을 잇는다"
    ],
    "en": [
      "What condition determines whether an edge set is independent in a graphic matroid?",
      "Independent sets are forests, and bases are spanning trees in a connected graph.",
      "It contains no cycle.",
      "It must be connected.",
      "It always joins every vertex."
    ]
  },
  "vw-surface.legacy-1": {
    "source": [
      "구면 위 연결 그래프의 세포적 매장에서 V−E+F는?",
      "구면의 오일러 표수는 2이다.",
      "2",
      "0",
      "1"
    ],
    "en": [
      "For a cellular embedding of a connected graph in the sphere, what is \\(V-E+F\\)?",
      "The Euler characteristic of the sphere is two.",
      "2",
      "0",
      "1"
    ]
  },
  "vw-surface.legacy-2": {
    "source": [
      "토러스의 세포적 매장에서 V=7, E=21이면 F는?",
      "토러스의 표수 0을 적용해 7−21+F=0이다.",
      "14",
      "16",
      "12"
    ],
    "en": [
      "In a cellular embedding in the torus, suppose \\(V=7\\) and \\(E=21\\). What is \\(F\\)?",
      "The torus has Euler characteristic zero, so \\(7-21+F=0\\).",
      "14",
      "16",
      "12"
    ]
  },
  "vw-surface.legacy-3": {
    "source": [
      "닫힌 가향 곡면의 종수가 g일 때 오일러 표수는?",
      "손잡이를 하나 추가할 때 표수가 2만큼 내려간다.",
      "2−2g",
      "2−g",
      "2g"
    ],
    "en": [
      "What is the Euler characteristic of a closed orientable surface of genus \\(g\\)?",
      "Adding one handle decreases the Euler characteristic by two.",
      "\\(2-2g\\)",
      "\\(2-g\\)",
      "\\(2g\\)"
    ]
  },
  "vw-surface.legacy-4": {
    "source": [
      "닫힌 곡면의 삼각분할에서 3F와 같은 수는?",
      "각 삼각형의 세 변을 세면 각 변이 양쪽 면에서 한 번씩 세어진다.",
      "2E",
      "E",
      "V+E"
    ],
    "en": [
      "In a triangulation of a closed surface, what is \\(3F\\) equal to?",
      "Counting the three edges of each triangle counts each edge once from each of its two incident faces.",
      "\\(2E\\)",
      "\\(E\\)",
      "\\(V+E\\)"
    ]
  },
  "vw-surface.legacy-5": {
    "source": [
      "그래프의 세포적 매장에서 각 면에 요구하는 위상적 조건은?",
      "면의 경계 길이보다 면 내부의 위상형이 중요하다.",
      "열린 원판과 위상동형이다",
      "삼각형이다",
      "서로 넓이가 같다"
    ],
    "en": [
      "What topological condition must each face satisfy in a cellular embedding of a graph?",
      "The topological type of the face interior matters rather than the length of its boundary.",
      "It is homeomorphic to an open disk.",
      "It is a triangle.",
      "All faces have equal area."
    ]
  },
  "vw-square-net.legacy-1": {
    "source": [
      "저항 1Ω 두 개를 직렬로 연결한 등가저항은?",
      "같은 전류에서 전압 강하가 더해진다.",
      "2Ω",
      "1/2Ω",
      "1Ω"
    ],
    "en": [
      "What is the equivalent resistance of two \\(1\\,\\Omega\\) resistors connected in series?",
      "For the same current, the voltage drops add.",
      "\\(2\\,\\Omega\\)",
      "\\(\\frac12\\,\\Omega\\)",
      "\\(1\\,\\Omega\\)"
    ]
  },
  "vw-square-net.legacy-2": {
    "source": [
      "저항 1Ω 두 개를 병렬 연결한 등가저항은?",
      "같은 전압에서 두 전류가 합쳐져 전도도가 두 배다.",
      "1/2Ω",
      "2Ω",
      "0Ω"
    ],
    "en": [
      "What is the equivalent resistance of two \\(1\\,\\Omega\\) resistors connected in parallel?",
      "At the same voltage, the two currents add, doubling the conductance.",
      "\\(\\frac12\\,\\Omega\\)",
      "\\(2\\,\\Omega\\)",
      "\\(0\\,\\Omega\\)"
    ]
  },
  "vw-square-net.legacy-3": {
    "source": [
      "정사각형 타일을 전기망으로 해석한다. 위아래 높이 차를 전압, 타일 폭을 전류로 놓으면 타일 하나의 저항은?",
      "정사각형의 높이와 폭이 같아 전압과 전류의 비가 1이다.",
      "1",
      "타일 넓이",
      "전체 타일 수"
    ],
    "en": [
      "Interpret a square tiling as an electrical network, taking the height difference between the top and bottom of a tile as voltage and the tile width as current. What is the resistance of a tile?",
      "A square has equal height and width, so the ratio of voltage to current is one.",
      "1",
      "The area of the tile",
      "The total number of tiles"
    ]
  },
  "vw-square-net.legacy-4": {
    "source": [
      "직사각형 분할에서 내부 수평 경계에 유입되는 타일 폭 합과 유출 폭 합이 같다. 대응하는 회로 법칙은?",
      "폭의 균형이 내부 정점의 전류 보존이 된다.",
      "키르히호프 전류 법칙",
      "옴의 법칙의 역만",
      "쿨롱 법칙"
    ],
    "en": [
      "In a dissection of a rectangle, the total width of tiles entering an internal horizontal boundary equals the total width of tiles leaving it. Which circuit law corresponds to this fact?",
      "The balance of widths becomes conservation of current at an internal vertex.",
      "Kirchhoff's current law",
      "Only the converse of Ohm's law",
      "Coulomb's law"
    ]
  },
  "vw-square-net.legacy-5": {
    "source": [
      "위아래 전극을 둔 가로 W, 세로 H 직사각형의 분할에서 전체 전압 H, 총전류 W를 쓰면 등가저항은?",
      "등가저항은 전체 전압을 총전류로 나눈 값이다.",
      "H/W",
      "W/H",
      "HW"
    ],
    "en": [
      "A rectangle has width \\(W\\), height \\(H\\), and electrodes at its top and bottom. In its dissection, taking the total voltage as \\(H\\) and total current as \\(W\\), what is the equivalent resistance?",
      "Equivalent resistance is total voltage divided by total current.",
      "\\(H/W\\)",
      "\\(W/H\\)",
      "\\(HW\\)"
    ]
  },
  "vw-polya.legacy-1": {
    "source": [
      "색 2개로 정삼각형의 세 꼭짓점을 칠한다. 회전만 같게 보면 서로 다른 색칠 수는?",
      "번사이드 평균은 (8+2+2)/3=4이다.",
      "4",
      "6",
      "8"
    ],
    "en": [
      "Color the three vertices of an equilateral triangle using two colors. How many distinct colorings are there up to rotation only?",
      "Burnside's average is \\((8+2+2)/3=4\\).",
      "4",
      "6",
      "8"
    ]
  },
  "vw-polya.legacy-2": {
    "source": [
      "순열의 사이클 수가 c개일 때 k색 꼭짓점 색칠 중 그 순열에 고정되는 수는?",
      "각 사이클은 한 색으로 칠해야 하고 사이클끼리는 독립이다.",
      "kᶜ",
      "cᵏ",
      "kc이면 항상 같다"
    ],
    "en": [
      "If a permutation has \\(c\\) cycles, how many vertex colorings using \\(k\\) colors are fixed by that permutation?",
      "Each cycle must be assigned a single color, and the cycles can be colored independently.",
      "\\(k^c\\)",
      "\\(c^k\\)",
      "Always \\(kc\\)"
    ]
  },
  "vw-polya.legacy-3": {
    "source": [
      "네 꼭짓점을 90도 회전하는 순열의 사이클 형태는?",
      "모든 꼭짓점이 하나의 궤도를 돈다.",
      "길이 4인 사이클 하나",
      "길이 2인 사이클 두 개",
      "고정점 네 개"
    ],
    "en": [
      "What is the cycle type of the permutation rotating four vertices by \\(90^\\circ\\)?",
      "All the vertices lie in a single orbit.",
      "One cycle of length four",
      "Two cycles of length two",
      "Four fixed points"
    ]
  },
  "vw-polya.legacy-4": {
    "source": [
      "길이 2인 두 자리를 서로 바꾸어도 같다고 본다. 세 색으로 칠하는 가짓수는?",
      "항등원 고정 색칠 9개, 교환 고정 색칠 3개의 평균이다.",
      "6",
      "9",
      "3"
    ],
    "en": [
      "Color two positions using three colors, identifying colorings that differ only by interchanging the positions. How many colorings are there?",
      "Average the nine colorings fixed by the identity and the three fixed by the transposition.",
      "6",
      "9",
      "3"
    ]
  },
  "vw-polya.legacy-5": {
    "source": [
      "회전군에 반사를 더해 동치관계를 확장하면 색칠 궤도 수는?",
      "기존 궤도들이 합쳐질 수 있지만 쪼개지지는 않는다.",
      "같거나 줄어든다",
      "반드시 두 배가 된다",
      "반드시 같다"
    ],
    "en": [
      "What happens to the number of coloring orbits if reflections are added to the rotation group, enlarging the equivalence relation?",
      "Existing orbits may merge, but they cannot split.",
      "It stays the same or decreases.",
      "It must double.",
      "It must stay the same."
    ]
  },
  "vw-baranyai.legacy-1": {
    "source": [
      "n개 정점의 완전 k-균일 초그래프에서 한 1-인자가 모든 정점을 한 번씩 덮는다. 필요한 나눗셈 조건은?",
      "1-인자의 서로소 k-집합들이 n개 정점을 분할한다.",
      "k가 n을 나눈다",
      "n이 k를 나눈다",
      "k가 홀수다"
    ],
    "en": [
      "In the complete \\(k\\)-uniform hypergraph on \\(n\\) vertices, a \\(1\\)-factor covers every vertex exactly once. What divisibility condition is necessary?",
      "The disjoint \\(k\\)-element sets in a \\(1\\)-factor partition the \\(n\\) vertices.",
      "\\(k\\) divides \\(n\\).",
      "\\(n\\) divides \\(k\\).",
      "\\(k\\) is odd."
    ]
  },
  "vw-baranyai.legacy-2": {
    "source": [
      "n=6,k=3일 때 1-인자 하나의 초변 수는?",
      "각 초변이 세 정점을 덮는다.",
      "2",
      "3",
      "6"
    ],
    "en": [
      "When \\(n=6\\) and \\(k=3\\), how many hyperedges are in a single \\(1\\)-factor?",
      "Each hyperedge covers three vertices.",
      "2",
      "3",
      "6"
    ]
  },
  "vw-baranyai.legacy-3": {
    "source": [
      "n=6,k=3에서 모든 세 원소 부분집합을 1-인자로 분해하면 1-인자는 몇 개인가?",
      "총 20개 초변을 각 인자당 2개씩 묶는다.",
      "10",
      "20",
      "5"
    ],
    "en": [
      "When \\(n=6\\) and \\(k=3\\), how many \\(1\\)-factors are needed to decompose all three-element subsets?",
      "Group the 20 hyperedges into factors containing two each.",
      "10",
      "20",
      "5"
    ]
  },
  "vw-baranyai.legacy-4": {
    "source": [
      "바라냐이 정리에서 k가 n을 나눌 때 1-인자의 총 개수는?",
      "고정 정점을 포함하는 초변 수가 C(n−1,k−1)이고 각 인자에 하나씩 있다.",
      "C(n−1,k−1)",
      "C(n,k)·k",
      "n/k"
    ],
    "en": [
      "In Baranyai's theorem, when \\(k\\) divides \\(n\\), how many \\(1\\)-factors are there in total?",
      "There are \\(\\binom{n-1}{k-1}\\) hyperedges containing a fixed vertex, exactly one in each factor.",
      "\\(\\binom{n-1}{k-1}\\)",
      "\\(\\binom nk\\cdot k\\)",
      "\\(n/k\\)"
    ]
  },
  "vw-baranyai.legacy-5": {
    "source": [
      "k=2에서 바라냐이 정리의 한 예는?",
      "완전그래프의 변을 완전매칭들로 분해하는 라운드 로빈 편성이다.",
      "짝수 개 팀의 모든 경기를 매 라운드 전 팀이 한 경기씩 하게 편성",
      "홀수 팀 모두가 매 라운드 한 경기씩 참여",
      "경기마다 같은 두 팀이 재대결"
    ],
    "en": [
      "What is an example of Baranyai's theorem when \\(k=2\\)?",
      "This is a round-robin schedule decomposing the edges of a complete graph into perfect matchings.",
      "Scheduling all games among an even number of teams so that every team plays one game per round",
      "Having every team among an odd number of teams play one game per round",
      "Having the same two teams play each other again in every game"
    ]
  },
  "pr-count.legacy-1": {
    "source": [
      "서로 다른 책 6권 중 순서를 정해 3권을 읽는 방법은 몇 가지인가?",
      "첫째 자리부터 선택지가 각각 6, 5, 4개다.",
      "120",
      "20",
      "216"
    ],
    "en": [
      "In how many ways can three of six distinct books be chosen and read in order?",
      "There are \\(6,5,4\\) choices for the successive positions.",
      "120",
      "20",
      "216"
    ]
  },
  "pr-count.legacy-2": {
    "source": [
      "빨간 공 4개와 파란 공 3개에서 동시에 2개를 뽑는다. 적어도 하나가 파란색일 확률은?",
      "전체 21쌍에서 빨간 공끼리인 6쌍을 빼면 15쌍이다.",
      "5/7",
      "3/7",
      "6/7"
    ],
    "en": [
      "Two balls are drawn simultaneously from four red balls and three blue balls. What is the probability that at least one is blue?",
      "Subtract the six all-red pairs from the 21 pairs in total, leaving 15.",
      "\\(5/7\\)",
      "\\(3/7\\)",
      "\\(6/7\\)"
    ]
  },
  "pr-count.legacy-3": {
    "source": [
      "서로 구별되는 조교 5명에게 같은 연필 3자루를 모두 나눈다. 0자루도 허용하면 분배 수는?",
      "별 3개와 칸막이 4개의 배열 수는 7개 중 3개를 고르는 수다.",
      "35",
      "125",
      "10"
    ],
    "en": [
      "In how many ways can three identical pencils be distributed among five distinct teaching assistants if all pencils are distributed and zero pencils per person is allowed?",
      "Arranging three stars and four bars amounts to choosing three positions out of seven.",
      "35",
      "125",
      "10"
    ]
  },
  "pr-count.legacy-4": {
    "source": [
      "A,A,B,C를 모두 써서 만드는 서로 다른 문자열 수는?",
      "서로 다른 네 문자라면 4!가지이고 두 A를 바꾼 중복을 2!로 나눈다.",
      "12",
      "24",
      "6"
    ],
    "en": [
      "How many distinct strings can be formed using all four letters \\(A,A,B,C\\)?",
      "There would be \\(4!\\) arrangements of four distinct letters; divide by \\(2!\\) to account for interchanging the two A's.",
      "12",
      "24",
      "6"
    ]
  },
  "pr-count.legacy-5": {
    "source": [
      "학생 8명에서 같은 역할의 대표 2명을 뽑는 방법은?",
      "순서 있게 뽑은 8×7가지를 두 대표의 순서 2가지로 나눈다.",
      "28",
      "56",
      "64"
    ],
    "en": [
      "In how many ways can two representatives with identical roles be chosen from eight students?",
      "Divide the \\(8\\times7\\) ordered selections by the two possible orders of the representatives.",
      "28",
      "56",
      "64"
    ]
  },
  "pr-axioms.legacy-1": {
    "source": [
      "P(A)=0.5, P(B)=0.4, P(A∩B)=0.2이다. P(A∪B)는?",
      "합 0.9에서 두 번 센 교집합 0.2를 한 번 뺀다.",
      "0.7",
      "0.9",
      "0.2"
    ],
    "en": [
      "Suppose \\(P(A)=0.5,\\ P(B)=0.4,\\ P(A\\cap B)=0.2\\). What is \\(P(A\\cup B)\\)?",
      "Subtract the intersection probability \\(0.2\\), counted twice, from the sum \\(0.9\\).",
      "0.7",
      "0.9",
      "0.2"
    ]
  },
  "pr-axioms.legacy-2": {
    "source": [
      "A와 B가 서로 배반이고 각각 확률이 0.3, 0.4이면 둘 다 일어나지 않을 확률은?",
      "합사건의 확률이 0.7이므로 여사건은 0.3이다.",
      "0.3",
      "0.12",
      "0.7"
    ],
    "en": [
      "Events \\(A\\) and \\(B\\) are mutually exclusive and have probabilities \\(0.3\\) and \\(0.4\\), respectively. What is the probability that neither occurs?",
      "The union has probability \\(0.7\\), so its complement has probability \\(0.3\\).",
      "0.3",
      "0.12",
      "0.7"
    ]
  },
  "pr-axioms.legacy-3": {
    "source": [
      "A가 B의 부분집합이다. 항상 성립하는 관계는?",
      "B는 A와 B에서 A를 뺀 사건의 서로소 합이다.",
      "P(A) ≤ P(B)",
      "P(A) = 1 − P(B)",
      "P(A∩B) = 0"
    ],
    "en": [
      "Suppose \\(A\\subseteq B\\). Which relation always holds?",
      "The event \\(B\\) is the disjoint union of \\(A\\) and \\(B\\setminus A\\).",
      "\\(P(A)\\le P(B)\\)",
      "\\(P(A)=1-P(B)\\)",
      "\\(P(A\\cap B)=0\\)"
    ]
  },
  "pr-axioms.legacy-4": {
    "source": [
      "두 사건 A, B가 독립이고 각각 확률이 0.5이면 둘 중 정확히 하나만 일어날 확률은?",
      "A만과 B만은 각각 0.25이며 서로 배반이다.",
      "0.5",
      "0.25",
      "0.75"
    ],
    "en": [
      "Two independent events \\(A,B\\) each have probability \\(0.5\\). What is the probability that exactly one occurs?",
      "The events that only \\(A\\) occurs and that only \\(B\\) occurs each have probability \\(0.25\\) and are mutually exclusive.",
      "0.5",
      "0.25",
      "0.75"
    ]
  },
  "pr-axioms.legacy-5": {
    "source": [
      "P(Aₙ)=2⁻ⁿ이고 n=1,2,…에서 사건들이 쌍마다 배반이다. 합사건의 확률은?",
      "가산가법성에 의해 확률은 첫 항 1/2인 등비급수의 합이다.",
      "1",
      "1/2",
      "0"
    ],
    "en": [
      "Suppose \\(P(A_n)=2^{-n}\\) for \\(n=1,2,\\ldots\\), and the events are pairwise disjoint. What is the probability of their union?",
      "By countable additivity, the probability is the sum of a geometric series with first term \\(1/2\\).",
      "1",
      "\\(1/2\\)",
      "0"
    ]
  },
  "pr-conditional.legacy-1": {
    "source": [
      "공정한 주사위를 던져 짝수임을 알았다. 눈이 4 이상일 조건부 확률은?",
      "가능한 눈 2,4,6 중 4,6이 조건을 만족한다.",
      "2/3",
      "1/2",
      "1/3"
    ],
    "en": [
      "A fair die is rolled and its outcome is known to be even. What is the conditional probability that the outcome is at least four?",
      "Of the possible outcomes \\(2,4,6\\), the outcomes \\(4,6\\) satisfy the condition.",
      "\\(2/3\\)",
      "\\(1/2\\)",
      "\\(1/3\\)"
    ]
  },
  "pr-conditional.legacy-2": {
    "source": [
      "상자 A와 B를 같은 확률로 고른다. 빨간 공의 비율이 A에서 3/4, B에서 1/4일 때 빨간 공을 뽑았다면 A였을 확률은?",
      "베이즈 공식에서 분자는 3/8, 빨간 공이 나올 전체 확률은 1/2이다.",
      "3/4",
      "1/2",
      "3/8"
    ],
    "en": [
      "Boxes \\(A\\) and \\(B\\) are selected with equal probability. The proportions of red balls in \\(A\\) and \\(B\\) are \\(3/4\\) and \\(1/4\\), respectively. Given that a red ball is drawn, what is the probability that box \\(A\\) was selected?",
      "In Bayes' formula, the numerator is \\(3/8\\) and the total probability of drawing a red ball is \\(1/2\\).",
      "\\(3/4\\)",
      "\\(1/2\\)",
      "\\(3/8\\)"
    ]
  },
  "pr-conditional.legacy-3": {
    "source": [
      "P(B)=0.4이고 B가 일어났을 때 A의 확률은 0.3이다. 교집합의 확률은?",
      "조건부 확률과 조건 사건의 확률을 곱한다.",
      "0.12",
      "0.7",
      "0.75"
    ],
    "en": [
      "Suppose \\(P(B)=0.4\\) and the probability of \\(A\\) given \\(B\\) is \\(0.3\\). What is the probability of their intersection?",
      "Multiply the conditional probability by the probability of the conditioning event.",
      "0.12",
      "0.7",
      "0.75"
    ]
  },
  "pr-conditional.legacy-4": {
    "source": [
      "빨간 공 2개, 흰 공 3개가 있다. 되넣지 않고 뽑은 첫 공이 흰색일 때 둘째 공이 빨간색일 확률은?",
      "남은 네 공 중 두 개가 빨간색이다.",
      "1/2",
      "2/5",
      "1/4"
    ],
    "en": [
      "There are two red balls and three white balls. Two balls are drawn without replacement. Given that the first is white, what is the probability that the second is red?",
      "Two of the four remaining balls are red.",
      "\\(1/2\\)",
      "\\(2/5\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-conditional.legacy-5": {
    "source": [
      "양성 비율이 A집단에서 0.2, B집단에서 0.5이다. 전체의 1/3이 A, 나머지가 B라면 양성일 확률은?",
      "전체확률은 0.2×1/3 + 0.5×2/3 = 0.4이다.",
      "0.4",
      "0.35",
      "0.7"
    ],
    "en": [
      "The positive rates in groups \\(A\\) and \\(B\\) are \\(0.2\\) and \\(0.5\\), respectively. If one third of the population belongs to \\(A\\) and the rest to \\(B\\), what is the probability of a positive result?",
      "The total probability is \\(0.2\\times1/3+0.5\\times2/3=0.4\\).",
      "0.4",
      "0.35",
      "0.7"
    ]
  },
  "pr-variable.legacy-1": {
    "source": [
      "X가 0,1,2를 각각 0.2,0.5,0.3의 확률로 갖는다. 누적분포함수 F(1)은?",
      "F(1)은 1 이하의 확률이므로 0과 1의 질량을 더한다.",
      "0.7",
      "0.5",
      "0.3"
    ],
    "en": [
      "A random variable \\(X\\) takes values \\(0,1,2\\) with probabilities \\(0.2,0.5,0.3\\), respectively. What is the value \\(F(1)\\) of its cumulative distribution function?",
      "Since \\(F(1)\\) is the probability of a value at most one, add the masses at zero and one.",
      "0.7",
      "0.5",
      "0.3"
    ]
  },
  "pr-variable.legacy-2": {
    "source": [
      "분포함수 F가 점 a에서 0.25만큼 뛴다. P(X=a)는?",
      "점의 확률 질량은 F(a)에서 왼쪽 극한을 뺀 값이다.",
      "0.25",
      "0",
      "1"
    ],
    "en": [
      "The distribution function \\(F\\) jumps by \\(0.25\\) at \\(a\\). What is \\(P(X=a)\\)?",
      "The probability mass at a point is \\(F(a)\\) minus its left-hand limit.",
      "0.25",
      "0",
      "1"
    ]
  },
  "pr-variable.legacy-3": {
    "source": [
      "이산확률변수의 세 질량이 c, 2c, 3c이다. c는?",
      "질량의 합 6c가 1이어야 한다.",
      "1/6",
      "1/3",
      "1/5"
    ],
    "en": [
      "A discrete random variable has three probability masses \\(c,2c,3c\\). What is \\(c\\)?",
      "The sum \\(6c\\) of the masses must equal one.",
      "\\(1/6\\)",
      "\\(1/3\\)",
      "\\(1/5\\)"
    ]
  },
  "pr-variable.legacy-4": {
    "source": [
      "공정한 동전 2회를 던져 앞면 수를 X라 한다. X=1일 확률은?",
      "앞뒤와 뒤앞이 가능하고 각각 확률이 1/4이다.",
      "1/2",
      "1/3",
      "1/4"
    ],
    "en": [
      "A fair coin is tossed twice, and \\(X\\) is the number of heads. What is the probability that \\(X=1\\)?",
      "The possible outcomes are heads-tails and tails-heads, each with probability \\(1/4\\).",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-variable.legacy-5": {
    "source": [
      "누적분포함수 F에 대해 P(a < X ≤ b)는? (a < b)",
      "b 이하인 사건에서 a 이하인 부분을 뺀다.",
      "F(b) − F(a)",
      "F(b) + F(a)",
      "1 − F(b)"
    ],
    "en": [
      "For a cumulative distribution function \\(F\\), what is \\(P(a<X\\le b)\\), where \\(a<b\\)?",
      "Remove the event of values at most \\(a\\) from the event of values at most \\(b\\).",
      "\\(F(b)-F(a)\\)",
      "\\(F(b)+F(a)\\)",
      "\\(1-F(b)\\)"
    ]
  },
  "pr-expect.legacy-1": {
    "source": [
      "X의 평균이 4일 때 3X−2의 평균은?",
      "기댓값의 선형성으로 3×4−2이다.",
      "10",
      "6",
      "12"
    ],
    "en": [
      "If the mean of \\(X\\) is four, what is the mean of \\(3X-2\\)?",
      "By linearity of expectation, it is \\(3\\times4-2\\).",
      "10",
      "6",
      "12"
    ]
  },
  "pr-expect.legacy-2": {
    "source": [
      "사건 A의 확률이 0.35이다. 지시변수 1_A의 기댓값은?",
      "A에서만 값이 1이고 나머지는 0이다.",
      "0.35",
      "0.65",
      "1"
    ],
    "en": [
      "An event \\(A\\) has probability \\(0.35\\). What is the expectation of its indicator variable \\(1_A\\)?",
      "The indicator equals one on \\(A\\) and zero otherwise.",
      "0.35",
      "0.65",
      "1"
    ]
  },
  "pr-expect.legacy-3": {
    "source": [
      "매번 앞면 확률이 0.3인 동전 10회의 앞면 수 기댓값은? 시행 간 독립은 가정하지 않는다.",
      "각 시행의 지시변수 10개의 기댓값을 더한다.",
      "3",
      "독립성 없이는 계산 불가",
      "0.3¹⁰"
    ],
    "en": [
      "A coin is tossed ten times, with probability \\(0.3\\) of heads on each toss. What is the expected number of heads? Independence between trials is not assumed.",
      "Add the expectations of the ten trial indicators.",
      "3",
      "It cannot be calculated without independence.",
      "\\(0.3^{10}\\)"
    ]
  },
  "pr-expect.legacy-4": {
    "source": [
      "E[X²]=13이고 E[X]=3이면 Var(X)는?",
      "분산은 제곱의 평균에서 평균의 제곱을 뺀 값이다.",
      "4",
      "10",
      "16"
    ],
    "en": [
      "If \\(E[X^2]=13\\) and \\(E[X]=3\\), what is \\(\\operatorname{Var}(X)\\)?",
      "Variance is the mean of the square minus the square of the mean.",
      "4",
      "10",
      "16"
    ]
  },
  "pr-expect.legacy-5": {
    "source": [
      "확률 1/4로 9점, 나머지는 −3점인 게임의 평균 점수는?",
      "9×1/4−3×3/4 = 0이다.",
      "0",
      "3",
      "6"
    ],
    "en": [
      "A game awards nine points with probability \\(1/4\\) and minus three points otherwise. What is the mean score?",
      "The mean is \\(9\\times1/4-3\\times3/4=0\\).",
      "0",
      "3",
      "6"
    ]
  },
  "pr-density.legacy-1": {
    "source": [
      "0 < x < 2에서 f(x)=cx이고 그 밖에서는 0이다. 밀도가 되려면 c는?",
      "0에서 2까지 cx의 적분은 2c이다.",
      "1/2",
      "1",
      "1/4"
    ],
    "en": [
      "Let \\(f(x)=cx\\) for \\(0<x<2\\) and zero elsewhere. What must \\(c\\) be for \\(f\\) to be a probability density?",
      "Integrating \\(cx\\) from zero to two gives \\(2c\\).",
      "\\(1/2\\)",
      "1",
      "\\(1/4\\)"
    ]
  },
  "pr-density.legacy-2": {
    "source": [
      "X가 구간 [2,6]의 균등분포를 따른다. P(3 < X < 5)는?",
      "전체 구간 길이 4 중 사건 길이가 2다.",
      "1/2",
      "1/3",
      "2/3"
    ],
    "en": [
      "Let \\(X\\) be uniformly distributed on \\([2,6]\\). What is \\(P(3<X<5)\\)?",
      "The event occupies a length of two out of the total interval length of four.",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(2/3\\)"
    ]
  },
  "pr-density.legacy-3": {
    "source": [
      "X가 밀도를 가지면 특정한 점 a에 대해 P(X=a)는?",
      "한 점에서의 적분은 0이다.",
      "0",
      "f(a)",
      "1 − f(a)"
    ],
    "en": [
      "If \\(X\\) has a probability density, what is \\(P(X=a)\\) for a particular point \\(a\\)?",
      "The integral over a single point is zero.",
      "0",
      "\\(f(a)\\)",
      "\\(1-f(a)\\)"
    ]
  },
  "pr-density.legacy-4": {
    "source": [
      "0 ≤ x ≤ 1에서 F(x)=x³인 확률변수의 0 < x < 1에서의 밀도는?",
      "이 구간에서 F(x)=x³은 C¹이므로 확률밀도는 F′(x)=3x²이다.",
      "3x²",
      "x⁴/4",
      "x³"
    ],
    "en": [
      "A random variable has distribution function \\(F(x)=x^3\\) for \\(0\\le x\\le1\\). What is its density on \\(0<x<1\\)?",
      "On this interval, \\(F(x)=x^3\\) is \\(C^1\\), so the density is \\(F'(x)=3x^2\\).",
      "\\(3x^2\\)",
      "\\(x^4/4\\)",
      "\\(x^3\\)"
    ]
  },
  "pr-density.legacy-5": {
    "source": [
      "X가 비율 2의 지수분포를 따를 때 P(X>1)는?",
      "비율 λ인 지수분포의 꼬리확률은 exp(−λt)다.",
      "exp(−2)",
      "exp(−1/2)",
      "2exp(−2)"
    ],
    "en": [
      "If \\(X\\) has an exponential distribution with rate two, what is \\(P(X>1)\\)?",
      "The tail probability of an exponential distribution with rate \\(\\lambda\\) is \\(\\exp(-\\lambda t)\\).",
      "\\(\\exp(-2)\\)",
      "\\(\\exp(-1/2)\\)",
      "\\(2\\exp(-2)\\)"
    ]
  },
  "pr-moments.legacy-1": {
    "source": [
      "X의 평균이 2, 분산이 5이면 두 번째 원점 모멘트는?",
      "E[X²]=Var(X)+(E[X])²=5+4다.",
      "9",
      "5",
      "7"
    ],
    "en": [
      "If \\(X\\) has mean two and variance five, what is its second raw moment?",
      "We have \\(E[X^2]=\\operatorname{Var}(X)+(E[X])^2=5+4\\).",
      "9",
      "5",
      "7"
    ]
  },
  "pr-moments.legacy-2": {
    "source": [
      "X의 두 번째 중심 모멘트는 무엇인가?",
      "중심 모멘트는 평균에서 뺀 편차의 거듭제곱을 평균한다.",
      "분산",
      "평균",
      "표준편차"
    ],
    "en": [
      "What is the second central moment of \\(X\\)?",
      "A central moment averages a power of the deviation from the mean.",
      "Variance",
      "Mean",
      "Standard deviation"
    ]
  },
  "pr-moments.legacy-3": {
    "source": [
      "M(t)=E[exp(tX)]가 0의 근방에서 유한하다. M′(0)은?",
      "지수함수를 미분하면 X가 앞으로 나오고 t=0에서 지수항은 1이다.",
      "E[X]",
      "Var(X)",
      "E[X²]"
    ],
    "en": [
      "Suppose \\(M(t)=E[\\exp(tX)]\\) is finite in a neighborhood of zero. What is \\(M'(0)\\)?",
      "Differentiating the exponential introduces a factor of \\(X\\), and the exponential equals one at \\(t=0\\).",
      "\\(E[X]\\)",
      "\\(\\operatorname{Var}(X)\\)",
      "\\(E[X^2]\\)"
    ]
  },
  "pr-moments.legacy-4": {
    "source": [
      "독립인 X,Y의 적률생성함수가 존재한다. X+Y의 적률생성함수는?",
      "독립성으로 두 지수항의 곱의 기댓값이 분리된다.",
      "M_X(t)M_Y(t)",
      "M_X(t)+M_Y(t)",
      "M_X(t²)+M_Y(t²)"
    ],
    "en": [
      "Independent random variables \\(X,Y\\) have moment-generating functions. What is the moment-generating function of \\(X+Y\\)?",
      "By independence, the expectation of the product of the exponential factors is the product of their expectations.",
      "\\(M_X(t)M_Y(t)\\)",
      "\\(M_X(t)+M_Y(t)\\)",
      "\\(M_X(t^2)+M_Y(t^2)\\)"
    ]
  },
  "pr-moments.legacy-5": {
    "source": [
      "Y=−3X+4이고 Var(X)=2이다. Var(Y)는?",
      "상수 이동은 분산을 바꾸지 않으며 척도 −3은 제곱되어 9가 된다.",
      "18",
      "−6",
      "22"
    ],
    "en": [
      "Suppose \\(Y=-3X+4\\) and \\(\\operatorname{Var}(X)=2\\). What is \\(\\operatorname{Var}(Y)\\)?",
      "Adding a constant does not change variance, and the scale factor \\(-3\\) is squared to give nine.",
      "18",
      "\\(-6\\)",
      "22"
    ]
  },
  "pr-joint.legacy-1": {
    "source": [
      "X,Y의 결합질량 중 P(X=1,Y=0)=0.2, P(X=1,Y=1)=0.3이다. Y가 0,1만 취할 때 P(X=1)은?",
      "Y의 모든 가능한 값에 대해 결합질량을 더한다.",
      "0.5",
      "0.06",
      "0.1"
    ],
    "en": [
      "The joint masses of \\(X,Y\\) include \\(P(X=1,Y=0)=0.2\\) and \\(P(X=1,Y=1)=0.3\\). If \\(Y\\) takes only the values zero and one, what is \\(P(X=1)\\)?",
      "Sum the joint masses over all possible values of \\(Y\\).",
      "0.5",
      "0.06",
      "0.1"
    ]
  },
  "pr-joint.legacy-2": {
    "source": [
      "X,Y가 독립이고 P(X>0)=0.6, P(Y>0)=0.5이다. 두 변수 모두 양수일 확률은?",
      "독립 사건의 교집합 확률은 각 확률의 곱이다.",
      "0.3",
      "0.55",
      "1.1"
    ],
    "en": [
      "Suppose \\(X,Y\\) are independent, with \\(P(X>0)=0.6\\) and \\(P(Y>0)=0.5\\). What is the probability that both variables are positive?",
      "The probability of the intersection of independent events is the product of their probabilities.",
      "0.3",
      "0.55",
      "1.1"
    ]
  },
  "pr-joint.legacy-3": {
    "source": [
      "(0,1)² 위에서 f(x,y)=4xy이다. X의 주변밀도는? (0 < x < 1)",
      "y에 대해 0에서 1까지 적분하면 4x×1/2=2x이다.",
      "2x",
      "4x",
      "x²"
    ],
    "en": [
      "The joint density is \\(f(x,y)=4xy\\) on \\((0,1)^2\\). What is the marginal density of \\(X\\) for \\(0<x<1\\)?",
      "Integrating over \\(y\\) from zero to one gives \\(4x\\times1/2=2x\\).",
      "\\(2x\\)",
      "\\(4x\\)",
      "\\(x^2\\)"
    ]
  },
  "pr-joint.legacy-4": {
    "source": [
      "P(X=1,Y=2)=0.18이고 P(X=1)=0.6이다. X=1일 때 Y=2일 확률은?",
      "결합확률을 조건 사건의 주변확률로 나눈다.",
      "0.3",
      "0.108",
      "0.42"
    ],
    "en": [
      "Suppose \\(P(X=1,Y=2)=0.18\\) and \\(P(X=1)=0.6\\). Given \\(X=1\\), what is the probability that \\(Y=2\\)?",
      "Divide the joint probability by the marginal probability of the conditioning event.",
      "0.3",
      "0.108",
      "0.42"
    ]
  },
  "pr-joint.legacy-5": {
    "source": [
      "E[X]=2, E[Y]=3, E[XY]=7이다. 공분산은?",
      "공분산은 곱의 평균에서 평균의 곱을 뺀 값이다.",
      "1",
      "7",
      "13"
    ],
    "en": [
      "Suppose \\(E[X]=2,\\ E[Y]=3,\\ E[XY]=7\\). What is the covariance?",
      "Covariance is the expectation of the product minus the product of the expectations.",
      "1",
      "7",
      "13"
    ]
  },
  "pr-transform.legacy-1": {
    "source": [
      "X가 [0,1]에서 균등하다. Y=X²에 대해 P(Y ≤ 1/4)는?",
      "X가 음이 아니므로 사건은 X ≤ 1/2와 같다.",
      "1/2",
      "1/4",
      "1/16"
    ],
    "en": [
      "Let \\(X\\) be uniform on \\([0,1]\\). For \\(Y=X^2\\), what is \\(P(Y\\le1/4)\\)?",
      "Since \\(X\\) is nonnegative, the event is equivalent to \\(X\\le1/2\\).",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(1/16\\)"
    ]
  },
  "pr-transform.legacy-2": {
    "source": [
      "양의 확률변수 X의 밀도가 f이다. Y=2X의 y>0에서의 밀도는?",
      "역변환 x=y/2의 미분계수 절댓값 1/2을 곱한다.",
      "f(y/2)/2",
      "2f(2y)",
      "f(y)/2"
    ],
    "en": [
      "A positive random variable \\(X\\) has density \\(f\\). What is the density of \\(Y=2X\\) for \\(y>0\\)?",
      "Multiply by the absolute derivative \\(1/2\\) of the inverse transformation \\(x=y/2\\).",
      "\\(f(y/2)/2\\)",
      "\\(2f(2y)\\)",
      "\\(f(y)/2\\)"
    ]
  },
  "pr-transform.legacy-3": {
    "source": [
      "독립 균등분포 [0,1] 변수 X,Y의 최댓값이 1/2 이하일 확률은?",
      "두 변수 모두 1/2 이하여야 하므로 확률은 (1/2)²이다.",
      "1/4",
      "3/4",
      "1/2"
    ],
    "en": [
      "Let \\(X,Y\\) be independent uniform random variables on \\([0,1]\\). What is the probability that their maximum is at most \\(1/2\\)?",
      "Both variables must be at most \\(1/2\\), so the probability is \\((1/2)^2\\).",
      "\\(1/4\\)",
      "\\(3/4\\)",
      "\\(1/2\\)"
    ]
  },
  "pr-transform.legacy-4": {
    "source": [
      "X가 [−1,1]에서 균등하다. Y=X²에 대해 0<y<1에서 역상은 몇 개인가?",
      "두 점 √y와 −√y 모두 기여한다.",
      "2개",
      "1개",
      "4개"
    ],
    "en": [
      "Let \\(X\\) be uniform on \\([-1,1]\\). For the transformation \\(Y=X^2\\), how many preimages does a value \\(0<y<1\\) have?",
      "Both points \\(\\sqrt y\\) and \\(-\\sqrt y\\) contribute.",
      "Two",
      "One",
      "Four"
    ]
  },
  "pr-transform.legacy-5": {
    "source": [
      "좌표변환 u=x+y, v=x−y의 역변환 야코비 행렬식 절댓값은?",
      "정변환 행렬식은 −2이고 역변환의 행렬식은 그 역수다.",
      "1/2",
      "2",
      "1"
    ],
    "en": [
      "What is the absolute Jacobian determinant of the inverse of the coordinate transformation \\(u=x+y,\\ v=x-y\\)?",
      "The forward transformation has determinant \\(-2\\), and the inverse determinant is its reciprocal.",
      "\\(1/2\\)",
      "2",
      "1"
    ]
  },
  "pr-condmean.legacy-1": {
    "source": [
      "E[Y given X]=2X+1이고 E[X]=3이다. E[Y]는?",
      "반복기댓값으로 조건부 평균의 기댓값을 취한다.",
      "7",
      "6",
      "3"
    ],
    "en": [
      "Suppose \\(E[Y\\mid X]=2X+1\\) and \\(E[X]=3\\). What is \\(E[Y]\\)?",
      "By the law of iterated expectations, take the expectation of the conditional mean.",
      "7",
      "6",
      "3"
    ]
  },
  "pr-condmean.legacy-2": {
    "source": [
      "X,Y가 독립이고 Y가 적분 가능하다. X가 주어졌을 때 Y의 조건부 평균은?",
      "X를 아는 것이 Y의 분포를 바꾸지 않는다.",
      "E[Y]",
      "E[X]",
      "XY"
    ],
    "en": [
      "Suppose \\(X,Y\\) are independent and \\(Y\\) is integrable. What is the conditional mean of \\(Y\\) given \\(X\\)?",
      "Knowing \\(X\\) does not change the distribution of \\(Y\\).",
      "\\(E[Y]\\)",
      "\\(E[X]\\)",
      "\\(XY\\)"
    ]
  },
  "pr-condmean.legacy-3": {
    "source": [
      "X를 이미 관측했다면 X²의 조건부 기댓값은? (E[X²] 유한)",
      "주어진 정보로 완전히 결정된 값은 그대로 남는다.",
      "X²",
      "E[X]²",
      "0"
    ],
    "en": [
      "If \\(X\\) has already been observed, what is the conditional expectation of \\(X^2\\), assuming \\(E[X^2]\\) is finite?",
      "A quantity fully determined by the given information remains unchanged.",
      "\\(X^2\\)",
      "\\(E[X]^2\\)",
      "0"
    ]
  },
  "pr-condmean.legacy-4": {
    "source": [
      "두 집단의 평균이 0과 4이고 집단확률은 각각 1/2이다. 각 집단 내 분산이 1이면 전체 분산은?",
      "전체 분산은 집단 내 분산의 평균 1과 집단 평균의 분산 4의 합이다.",
      "5",
      "1",
      "4"
    ],
    "en": [
      "Two groups have means zero and four and probabilities \\(1/2\\) each. If the variance within each group is one, what is the overall variance?",
      "The total variance is the sum of the mean within-group variance, one, and the variance of the group means, four.",
      "5",
      "1",
      "4"
    ]
  },
  "pr-condmean.legacy-5": {
    "source": [
      "Y의 제곱평균이 유한하다. X만 사용해 Y를 예측할 때 평균제곱오차를 최소화하는 예측은?",
      "조건부 제곱손실을 각 X에서 최소화하는 값은 해당 조건부 분포의 평균이다.",
      "X가 주어졌을 때 Y의 조건부 평균",
      "Y의 주변 중앙값",
      "X의 분산"
    ],
    "en": [
      "Suppose \\(Y\\) has a finite second moment. When predicting \\(Y\\) using only \\(X\\), which predictor minimizes mean squared error?",
      "For each \\(X\\), the mean of the corresponding conditional distribution minimizes conditional squared loss.",
      "The conditional mean of \\(Y\\) given \\(X\\)",
      "The marginal median of \\(Y\\)",
      "The variance of \\(X\\)"
    ]
  },
  "pr-ineq.legacy-1": {
    "source": [
      "X ≥ 0이고 E[X]=3이다. 마르코프 부등식으로 P(X ≥ 12)의 상한은?",
      "비음수 변수의 꼬리 확률은 평균을 문턱값으로 나눈 값 이하다.",
      "1/4",
      "1/16",
      "3/4"
    ],
    "en": [
      "Suppose \\(X\\ge0\\) and \\(E[X]=3\\). What upper bound does Markov's inequality give for \\(P(X\\ge12)\\)?",
      "The tail probability of a nonnegative variable is at most its mean divided by the threshold.",
      "\\(1/4\\)",
      "\\(1/16\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-ineq.legacy-2": {
    "source": [
      "평균이 μ, 분산이 4이다. μ에서 6 이상 떨어질 확률에 대한 체비쇼프 상한은?",
      "분산 4를 문턱값의 제곱 36으로 나눈다.",
      "1/9",
      "1/3",
      "2/3"
    ],
    "en": [
      "A random variable has mean \\(\\mu\\) and variance four. What upper bound does Chebyshev's inequality give for the probability of a deviation of at least six from \\(\\mu\\)?",
      "Divide the variance four by the squared threshold \\(36\\).",
      "\\(1/9\\)",
      "\\(1/3\\)",
      "\\(2/3\\)"
    ]
  },
  "pr-ineq.legacy-3": {
    "source": [
      "E[X]=2이고 E[X²]가 유한하다. 옌센 부등식으로 보장되는 것은?",
      "제곱함수가 볼록하므로 제곱의 평균은 평균의 제곱 이상이다.",
      "E[X²] ≥ 4",
      "E[X²] ≤ 4",
      "E[X²] = 2"
    ],
    "en": [
      "Suppose \\(E[X]=2\\) and \\(E[X^2]\\) is finite. What does Jensen's inequality guarantee?",
      "The square function is convex, so the expectation of the square is at least the square of the expectation.",
      "\\(E[X^2]\\ge4\\)",
      "\\(E[X^2]\\le4\\)",
      "\\(E[X^2]=2\\)"
    ]
  },
  "pr-ineq.legacy-4": {
    "source": [
      "세 사건 각각의 확률이 0.1이다. 독립 가정 없이 합사건 확률의 상한으로 쓸 수 있는 것은?",
      "합집합 상계는 개별 확률의 합이다.",
      "0.3",
      "0.001",
      "0.1"
    ],
    "en": [
      "Three events each have probability \\(0.1\\). Without assuming independence, which value is an upper bound for the probability of their union?",
      "The union bound is the sum of the individual probabilities.",
      "0.3",
      "0.001",
      "0.1"
    ]
  },
  "pr-ineq.legacy-5": {
    "source": [
      "독립이고 같은 분포인 100개 관측의 분산이 각각 9이다. 표본평균이 모평균과 1 이상 차이날 확률의 체비쇼프 상한은?",
      "표본평균의 분산은 9/100이며 문턱값의 제곱은 1이다.",
      "0.09",
      "0.9",
      "0.03"
    ],
    "en": [
      "One hundred independent, identically distributed observations each have variance nine. What upper bound does Chebyshev's inequality give for the probability that the sample mean differs from the population mean by at least one?",
      "The variance of the sample mean is \\(9/100\\), and the squared threshold is one.",
      "0.09",
      "0.9",
      "0.03"
    ]
  },
  "pr-lln.legacy-1": {
    "source": [
      "독립이고 같은 분포인 관측값의 공통 평균이 7이고 분산이 유한하다. 표본평균이 확률수렴하는 값은?",
      "약한 대수의 법칙을 적용하면 표본평균이 모평균으로 확률수렴한다.",
      "7",
      "0",
      "분산"
    ],
    "en": [
      "Independent, identically distributed observations have common mean seven and finite variance. To what value does the sample mean converge in probability?",
      "By the weak law of large numbers, the sample mean converges in probability to the population mean.",
      "7",
      "0",
      "The variance"
    ]
  },
  "pr-lln.legacy-2": {
    "source": [
      "독립 시행의 성공확률이 0.4이다. 대수의 법칙을 성공 지시변수에 적용하면 무엇이 0.4로 수렴하는가?",
      "성공 비율은 지시변수의 표본평균이다.",
      "성공 비율",
      "성공 수",
      "마지막 지시변수"
    ],
    "en": [
      "Independent trials have success probability \\(0.4\\). Applying the law of large numbers to the success indicators, what converges to \\(0.4\\)?",
      "The success proportion is the sample mean of the indicators.",
      "The proportion of successes",
      "The number of successes",
      "The last indicator"
    ]
  },
  "pr-lln.legacy-3": {
    "source": [
      "독립이고 분산이 모두 16인 표본 64개의 평균의 분산은?",
      "합의 분산 64×16을 64²으로 나눈다.",
      "1/4",
      "2",
      "16"
    ],
    "en": [
      "What is the variance of the mean of 64 independent observations, each of variance 16?",
      "Divide the variance \\(64\\times16\\) of the sum by \\(64^2\\).",
      "\\(1/4\\)",
      "2",
      "16"
    ]
  },
  "pr-lln.legacy-4": {
    "source": [
      "표본평균이 μ에 확률수렴한다. 고정 ε>0보다 오차가 클 확률의 극한은?",
      "임의의 양의 허용 오차에서 벗어날 확률이 사라지는 것이 확률수렴이다.",
      "0",
      "ε",
      "1"
    ],
    "en": [
      "The sample mean converges in probability to \\(\\mu\\). For a fixed \\(\\varepsilon>0\\), what is the limiting probability that the error exceeds \\(\\varepsilon\\)?",
      "Convergence in probability means that the probability of exceeding any positive error tolerance tends to zero.",
      "0",
      "\\(\\varepsilon\\)",
      "1"
    ]
  },
  "pr-lln.legacy-5": {
    "source": [
      "모든 Xᵢ가 똑같은 공정 동전 한 번의 지시값이다. 표본평균은 n이 커져도 어떤 분포인가?",
      "완전히 종속된 복제들의 평균은 언제나 그 동전 지시값 하나다.",
      "베르누이(1/2)",
      "상수 1/2",
      "표준정규"
    ],
    "en": [
      "Every \\(X_i\\) is the same indicator of a single fair coin toss. What distribution does the sample mean retain as \\(n\\) increases?",
      "The average of perfectly dependent copies is always that single coin-toss indicator.",
      "Bernoulli\\((1/2)\\)",
      "The constant \\(1/2\\)",
      "Standard normal"
    ]
  },
  "pr-clt.legacy-1": {
    "source": [
      "독립 동일분포 표본의 모평균 5, 모표준편차 3, n=100이다. 표본평균의 표준오차는?",
      "모표준편차를 √100으로 나눈다.",
      "0.3",
      "0.03",
      "30"
    ],
    "en": [
      "An independent, identically distributed sample has population mean five, population standard deviation three, and \\(n=100\\). What is the standard error of the sample mean?",
      "Divide the population standard deviation by \\(\\sqrt{100}\\).",
      "0.3",
      "0.03",
      "30"
    ]
  },
  "pr-clt.legacy-2": {
    "source": [
      "공정한 동전 400회의 앞면 수를 정규근사할 때 사용하는 표준편차는?",
      "이항분산 np(1−p)=100의 제곱근이다.",
      "10",
      "20",
      "100"
    ],
    "en": [
      "What standard deviation is used when approximating the number of heads in 400 fair coin tosses by a normal distribution?",
      "It is the square root of the binomial variance \\(np(1-p)=100\\).",
      "10",
      "20",
      "100"
    ]
  },
  "pr-clt.legacy-3": {
    "source": [
      "유한한 양의 분산을 가진 독립 동일분포 표본에서 표준화한 표본합의 극한분포는?",
      "고전 중심극한정리에서 합의 평균을 빼고 표준편차로 나눈다.",
      "표준정규분포",
      "균등분포",
      "포아송분포"
    ],
    "en": [
      "For an independent, identically distributed sample with finite positive variance, what is the limiting distribution of the standardized sample sum?",
      "In the classical central limit theorem, subtract the mean of the sum and divide by its standard deviation.",
      "Standard normal distribution",
      "Uniform distribution",
      "Poisson distribution"
    ]
  },
  "pr-clt.legacy-4": {
    "source": [
      "독립이고 각각 평균 2, 분산 9인 확률변수 100개의 합 S에 대한 표준화는?",
      "합의 평균은 200이고 분산은 900이므로 표준편차는 30이다.",
      "(S−200)/30",
      "(S−2)/3",
      "(S−200)/900"
    ],
    "en": [
      "Let \\(S\\) be the sum of 100 independent random variables, each with mean two and variance nine. What is the standardized sum?",
      "The sum has mean 200 and variance 900, so its standard deviation is 30.",
      "\\((S-200)/30\\)",
      "\\((S-2)/3\\)",
      "\\((S-200)/900\\)"
    ]
  },
  "pr-clt.legacy-5": {
    "source": [
      "이항변수 X에 정규 연속성 보정을 적용한다. P(X ≤ 18)의 경계로 쓸 값은?",
      "18에 대응하는 폭 1의 구간은 18.5에서 끝난다.",
      "18.5",
      "17.5",
      "19"
    ],
    "en": [
      "Apply a normal approximation with continuity correction to a binomial variable \\(X\\). Which boundary should be used for \\(P(X\\le18)\\)?",
      "The unit-width interval corresponding to 18 ends at 18.5.",
      "18.5",
      "17.5",
      "19"
    ]
  },
  "pr-convergence.legacy-1": {
    "source": [
      "거의 확실한 수렴이 항상 함의하는 수렴 방식은?",
      "거의 모든 표본경로에서 편차가 사라지면 고정 오차를 넘을 확률도 사라진다.",
      "확률수렴",
      "기댓값의 수렴",
      "분산의 수렴"
    ],
    "en": [
      "Which mode of convergence is always implied by almost sure convergence?",
      "If deviations vanish along almost every sample path, the probability of exceeding a fixed error also vanishes.",
      "Convergence in probability",
      "Convergence of expectations",
      "Convergence of variances"
    ]
  },
  "pr-convergence.legacy-2": {
    "source": [
      "Xₙ이 상수 c로 분포수렴한다. 이때 항상 성립하는 것은?",
      "극한이 상수이면 분포수렴과 확률수렴이 동치다.",
      "c로 확률수렴한다",
      "Xₙ의 분산은 반드시 0이다",
      "Xₙ=c가 결국 항상 성립한다"
    ],
    "en": [
      "Suppose \\(X_n\\) converges in distribution to a constant \\(c\\). What always holds?",
      "When the limit is constant, convergence in distribution and convergence in probability are equivalent.",
      "\\(X_n\\) converges in probability to \\(c\\).",
      "The variance of \\(X_n\\) must be zero.",
      "\\(X_n=c\\) must eventually hold always."
    ]
  },
  "pr-convergence.legacy-3": {
    "source": [
      "Xₙ이 확률 1/n으로 n, 나머지는 0이다. E[Xₙ]과 확률극한은 각각?",
      "평균은 n×1/n이며 양의 문턱을 넘을 확률은 1/n으로 사라진다.",
      "1과 0",
      "0과 0",
      "1과 1"
    ],
    "en": [
      "Let \\(X_n=n\\) with probability \\(1/n\\) and zero otherwise. What are \\(E[X_n]\\) and its limit in probability, respectively?",
      "The mean is \\(n\\times1/n\\), while the probability of exceeding a positive threshold tends to zero as \\(1/n\\).",
      "1 and 0",
      "0 and 0",
      "1 and 1"
    ]
  },
  "pr-convergence.legacy-4": {
    "source": [
      "Xₙ이 a, Yₙ이 b로 확률수렴한다. 곱의 확률극한은?",
      "곱은 연속함수이고 두 변수가 상수로 확률수렴하면 쌍도 함께 수렴한다.",
      "ab",
      "a+b",
      "항상 0"
    ],
    "en": [
      "Suppose \\(X_n\\) and \\(Y_n\\) converge in probability to \\(a\\) and \\(b\\), respectively. What is the limit in probability of their product?",
      "Multiplication is continuous, and when both variables converge in probability to constants, the pair also converges jointly.",
      "\\(ab\\)",
      "\\(a+b\\)",
      "Always zero"
    ]
  },
  "pr-convergence.legacy-5": {
    "source": [
      "E[(Xₙ−X)²]가 0으로 간다. 어떤 부등식으로 확률수렴을 보이는가?",
      "오차가 ε 이상일 확률은 평균제곱오차를 ε²으로 나눈 값 이하다.",
      "제곱오차에 적용한 마르코프 부등식",
      "삼각형의 넓이 공식",
      "이항계수 항등식"
    ],
    "en": [
      "Suppose \\(E[(X_n-X)^2]\\) tends to zero. Which inequality establishes convergence in probability?",
      "The probability of an error of at least \\(\\varepsilon\\) is at most the mean squared error divided by \\(\\varepsilon^2\\).",
      "Markov's inequality applied to the squared error",
      "The formula for the area of a triangle",
      "A binomial coefficient identity"
    ]
  },
  "pr-markov.legacy-1": {
    "source": [
      "상태 A에서 B로 갈 확률은 0.2, B에서 A로 갈 확률은 0.3이다. 정상분포의 A 확률은?",
      "양방향 흐름 0.2π_A=0.3(1−π_A)를 푼다.",
      "0.6",
      "0.4",
      "0.5"
    ],
    "en": [
      "The transition probability from state \\(A\\) to \\(B\\) is \\(0.2\\), and from \\(B\\) to \\(A\\) is \\(0.3\\). What is the stationary probability of \\(A\\)?",
      "Solve the flow-balance equation \\(0.2\\pi_A=0.3(1-\\pi_A)\\).",
      "0.6",
      "0.4",
      "0.5"
    ]
  },
  "pr-markov.legacy-2": {
    "source": [
      "전이행렬 P의 행이 출발 상태라면 두 단계 전이확률을 담는 행렬은?",
      "중간 상태별 두 전이확률의 곱을 모두 더하면 행렬곱이 된다.",
      "P²",
      "2P",
      "P의 각 원소를 제곱한 행렬"
    ],
    "en": [
      "If the rows of a transition matrix \\(P\\) represent the starting states, which matrix contains the two-step transition probabilities?",
      "Summing the products of the two transition probabilities over all intermediate states gives matrix multiplication.",
      "\\(P^2\\)",
      "\\(2P\\)",
      "The entrywise square of \\(P\\)"
    ]
  },
  "pr-markov.legacy-3": {
    "source": [
      "마르코프 성질을 나타내는 설명은?",
      "다음 상태에 관한 과거 정보가 현재 상태로 요약된다.",
      "현재 상태를 알면 과거 이력이 다음 상태의 조건부 분포를 바꾸지 않는다",
      "모든 시점의 상태가 서로 독립이다",
      "전이확률은 반드시 모두 같다"
    ],
    "en": [
      "Which statement expresses the Markov property?",
      "The current state summarizes the information from the past relevant to the next state.",
      "Given the current state, the past history does not change the conditional distribution of the next state.",
      "States at all times are mutually independent.",
      "All transition probabilities must be equal."
    ]
  },
  "pr-markov.legacy-4": {
    "source": [
      "한 상태에 들어간 뒤 계속 그 상태에 머무를 확률이 1이다. 이 상태는?",
      "자기 자신으로의 전이확률이 1이면 떠날 수 없다.",
      "흡수 상태",
      "주기 2 상태",
      "일시 상태"
    ],
    "en": [
      "After entering a state, the probability of continuing to stay in it is one. What kind of state is this?",
      "If the probability of transition to itself is one, the chain cannot leave the state.",
      "An absorbing state",
      "A state of period two",
      "A transient state"
    ]
  },
  "pr-markov.legacy-5": {
    "source": [
      "A,B 두 상태를 매 단계 반드시 번갈아 방문한다. A의 주기는?",
      "A로 되돌아올 수 있는 양의 시간 2,4,…의 최대공약수가 2다.",
      "2",
      "1",
      "무한대"
    ],
    "en": [
      "A chain necessarily alternates between two states \\(A,B\\) at each step. What is the period of \\(A\\)?",
      "The greatest common divisor of the positive possible return times \\(2,4,\\ldots\\) to \\(A\\) is two.",
      "2",
      "1",
      "Infinity"
    ]
  },
  "pr-mcmc.legacy-1": {
    "source": [
      "대칭 제안분포인 메트로폴리스 알고리즘에서 목표밀도가 현재 0.4, 제안점에서 0.1이다. 수락확률은?",
      "수락확률은 1과 목표밀도 비 0.1/0.4 중 작은 값이다.",
      "1/4",
      "1",
      "3/4"
    ],
    "en": [
      "In the Metropolis algorithm with a symmetric proposal distribution, the target density is \\(0.4\\) at the current point and \\(0.1\\) at the proposed point. What is the acceptance probability?",
      "The acceptance probability is the smaller of one and the target density ratio \\(0.1/0.4\\).",
      "\\(1/4\\)",
      "1",
      "\\(3/4\\)"
    ]
  },
  "pr-mcmc.legacy-2": {
    "source": [
      "메트로폴리스에서 제안을 거절한 뒤 다음 체인 상태는?",
      "거절은 현재 상태에서 자기 자신으로 전이하는 경우다.",
      "현재 상태",
      "직전 제안점",
      "항상 원점"
    ],
    "en": [
      "After a proposal is rejected in the Metropolis algorithm, what is the next state of the chain?",
      "Rejection corresponds to a transition from the current state to itself.",
      "The current state",
      "The previous proposed point",
      "Always the origin"
    ]
  },
  "pr-mcmc.legacy-3": {
    "source": [
      "기브스 샘플러에서 하나의 좌표를 갱신할 때 쓰는 분포는?",
      "조건부 분포에서 다시 뽑는 좌표 갱신이 결합 목표분포를 보존한다.",
      "나머지 좌표가 주어졌을 때 그 좌표의 조건부 분포",
      "그 좌표의 주변분포",
      "모든 좌표값의 경험분포"
    ],
    "en": [
      "Which distribution is used when updating one coordinate in a Gibbs sampler?",
      "Resampling a coordinate from its conditional distribution preserves the joint target distribution.",
      "The conditional distribution of that coordinate given the remaining coordinates",
      "The marginal distribution of that coordinate",
      "The empirical distribution of all coordinate values"
    ]
  },
  "pr-mcmc.legacy-4": {
    "source": [
      "같은 수의 표본에서 큰 양의 자기상관이 지속되면 표본평균의 유효표본크기는 보통 어떻게 되는가?",
      "양의 시차 상관은 평균의 분산을 독립 표본일 때보다 키운다.",
      "감소한다",
      "반드시 두 배가 된다",
      "항상 실제 표본수와 같다"
    ],
    "en": [
      "For the same number of samples, how does persistent strong positive autocorrelation usually affect the effective sample size of the sample mean?",
      "Positive lag correlations increase the variance of the mean relative to independent sampling.",
      "It decreases.",
      "It must double.",
      "It always equals the actual sample size."
    ]
  },
  "pr-mcmc.legacy-5": {
    "source": [
      "목표밀도를 정규화 상수 배까지 알 때 메트로폴리스 수락비를 계산할 수 있는 이유는?",
      "같은 목표밀도를 두 점에서 평가한 비율만 필요하다.",
      "동일한 정규화 상수가 비에서 약분된다",
      "항상 정규분포로 바꿀 수 있다",
      "제안이 무조건 수락된다"
    ],
    "en": [
      "Why can the Metropolis acceptance ratio be calculated when the target density is known only up to a normalizing constant?",
      "Only the ratio of the same target density evaluated at two points is needed.",
      "The common normalizing constant cancels in the ratio.",
      "The target can always be converted to a normal distribution.",
      "The proposal is always accepted."
    ]
  },
  "pr-poisson.legacy-1": {
    "source": [
      "분당 평균 2회인 균질 포아송 과정에서 3분간 사건 수의 기댓값은?",
      "길이 t인 구간의 평균 사건 수는 비율과 t의 곱이다.",
      "6",
      "2/3",
      "1.5"
    ],
    "en": [
      "In a homogeneous Poisson process with an average rate of two events per minute, what is the expected number of events in three minutes?",
      "The expected number of events in an interval of length \\(t\\) is the rate multiplied by \\(t\\).",
      "6",
      "\\(2/3\\)",
      "1.5"
    ]
  },
  "pr-poisson.legacy-2": {
    "source": [
      "비율 3인 균질 포아송 과정에서 첫 도착까지의 평균 시간은?",
      "도착 간격은 비율 3의 지수분포를 따른다.",
      "1/3",
      "3",
      "9"
    ],
    "en": [
      "In a homogeneous Poisson process of rate three, what is the mean waiting time until the first arrival?",
      "The interarrival times have an exponential distribution with rate three.",
      "\\(1/3\\)",
      "3",
      "9"
    ]
  },
  "pr-poisson.legacy-3": {
    "source": [
      "비율 2인 균질 포아송 과정에서 길이 1인 구간에 사건이 없을 확률은?",
      "평균 2인 포아송 분포의 0에서의 확률이다.",
      "exp(−2)",
      "1−exp(−2)",
      "2exp(−2)"
    ],
    "en": [
      "In a homogeneous Poisson process of rate two, what is the probability of no events in an interval of length one?",
      "It is the probability of zero in a Poisson distribution of mean two.",
      "\\(\\exp(-2)\\)",
      "\\(1-\\exp(-2)\\)",
      "\\(2\\exp(-2)\\)"
    ]
  },
  "pr-poisson.legacy-4": {
    "source": [
      "서로 독립인 비율 2와 5의 포아송 과정을 합치면 새 비율은?",
      "독립인 구간별 포아송 사건 수를 더하면 평균이 합쳐진다.",
      "7",
      "10",
      "3"
    ],
    "en": [
      "If two independent Poisson processes with rates two and five are superimposed, what is the new rate?",
      "When independent Poisson counts over an interval are added, their means add.",
      "7",
      "10",
      "3"
    ]
  },
  "pr-poisson.legacy-5": {
    "source": [
      "비율 10인 포아송 과정에서 각 도착을 독립적으로 확률 0.3으로 표시한다. 표시된 과정의 비율은?",
      "독립 솎아내기에서 표시된 과정은 원래 비율에 표시확률을 곱한 포아송 과정이다.",
      "3",
      "7",
      "0.3"
    ],
    "en": [
      "Each arrival in a Poisson process of rate ten is independently marked with probability \\(0.3\\). What is the rate of the marked process?",
      "Under independent thinning, the marked process is Poisson with rate equal to the original rate times the marking probability.",
      "3",
      "7",
      "0.3"
    ]
  },
  "pr-special.legacy-1": {
    "source": [
      "성공확률 1/4인 독립 시행에서 첫 성공까지 걸린 시행 횟수의 평균은?",
      "첫 시행부터 세는 기하분포의 평균은 1/p이다.",
      "4",
      "3",
      "1/4"
    ],
    "en": [
      "In independent trials with success probability \\(1/4\\), what is the expected number of trials until the first success?",
      "The geometric distribution counting trials from the first trial has mean \\(1/p\\).",
      "4",
      "3",
      "\\(1/4\\)"
    ]
  },
  "pr-special.legacy-2": {
    "source": [
      "평균 3인 포아송 확률변수의 분산은?",
      "포아송 분포의 평균과 분산은 같은 모수다.",
      "3",
      "9",
      "√3"
    ],
    "en": [
      "What is the variance of a Poisson random variable with mean three?",
      "The mean and variance of a Poisson distribution are equal to the same parameter.",
      "3",
      "9",
      "\\(\\sqrt3\\)"
    ]
  },
  "pr-special.legacy-3": {
    "source": [
      "독립 시행 5번, 성공확률 0.2이면 한 번도 성공하지 않을 확률은?",
      "다섯 번 모두 실패할 확률을 곱한다.",
      "0.8⁵",
      "0.2⁵",
      "1−0.8⁵"
    ],
    "en": [
      "In five independent trials with success probability \\(0.2\\), what is the probability of no successes?",
      "Multiply the probabilities of failure on all five trials.",
      "\\(0.8^5\\)",
      "\\(0.2^5\\)",
      "\\(1-0.8^5\\)"
    ]
  },
  "pr-special.legacy-4": {
    "source": [
      "평균 10, 표준편차 2인 정규분포를 표준화할 때 X=13의 z값은?",
      "평균에서 얼마나 떨어졌는지 표준편차 단위로 재면 (13−10)/2다.",
      "1.5",
      "0.75",
      "6"
    ],
    "en": [
      "For a normal distribution with mean ten and standard deviation two, what is the standardized \\(z\\)-score for \\(X=13\\)?",
      "Measure the deviation from the mean in standard deviation units: \\((13-10)/2\\).",
      "1.5",
      "0.75",
      "6"
    ]
  },
  "pr-special.legacy-5": {
    "source": [
      "빨간 공 5개와 흰 공 7개에서 복원 없이 4개를 뽑을 때 빨간 공 수의 분포는?",
      "유한 모집단에서 비복원 추출한 성공 개수를 센다.",
      "초기하분포",
      "포아송분포",
      "기하분포"
    ],
    "en": [
      "Four balls are drawn without replacement from five red balls and seven white balls. What is the distribution of the number of red balls?",
      "It counts successes in a sample drawn without replacement from a finite population.",
      "Hypergeometric distribution",
      "Poisson distribution",
      "Geometric distribution"
    ]
  },
  "pr-estimate.legacy-1": {
    "source": [
      "모수 θ를 추정하는 T에 대해 모든 θ에서 Eθ[T]=θ라 한다. T의 성질은?",
      "추정량의 평균이 목표 모수와 같다는 것이 불편성이다.",
      "불편성",
      "완전성",
      "충분성"
    ],
    "en": [
      "An estimator \\(T\\) of a parameter \\(\\theta\\) satisfies \\(E_\\theta[T]=\\theta\\) for every \\(\\theta\\). What property does \\(T\\) have?",
      "Unbiasedness means that the expectation of the estimator equals the target parameter.",
      "Unbiasedness",
      "Completeness",
      "Sufficiency"
    ]
  },
  "pr-estimate.legacy-2": {
    "source": [
      "추정량의 편향이 2, 분산이 3이다. 평균제곱오차는?",
      "평균제곱오차는 분산에 편향의 제곱을 더한 값이다.",
      "7",
      "5",
      "13"
    ],
    "en": [
      "An estimator has bias two and variance three. What is its mean squared error?",
      "Mean squared error is the variance plus the squared bias.",
      "7",
      "5",
      "13"
    ]
  },
  "pr-estimate.legacy-3": {
    "source": [
      "베르누이 독립표본 10개 중 성공이 7개이다. 성공확률의 최대우도추정값은?",
      "로그우도 7 log p + 3 log(1−p)를 최대화하는 비율은 7/10이다.",
      "0.7",
      "0.3",
      "7"
    ],
    "en": [
      "An independent Bernoulli sample of size ten contains seven successes. What is the maximum likelihood estimate of the success probability?",
      "The proportion maximizing the log-likelihood \\(7\\log p+3\\log(1-p)\\) is \\(7/10\\).",
      "0.7",
      "0.3",
      "7"
    ]
  },
  "pr-estimate.legacy-4": {
    "source": [
      "모평균이 2θ인 모형에서 표본평균이 6이다. 첫 모멘트를 맞추는 적률추정값은?",
      "이론 평균 2θ를 관측 평균 6과 같게 놓는다.",
      "3",
      "6",
      "12"
    ],
    "en": [
      "In a model with population mean \\(2\\theta\\), the observed sample mean is six. What is the method-of-moments estimate obtained by matching the first moment?",
      "Equate the theoretical mean \\(2\\theta\\) with the observed mean six.",
      "3",
      "6",
      "12"
    ]
  },
  "pr-estimate.legacy-5": {
    "source": [
      "θ의 추정량 Tₙ이 표본수가 커질수록 θ로 확률수렴한다. 이를 무엇이라 하는가?",
      "일치성은 추정량이 목표 모수로 확률수렴한다는 성질이다.",
      "일치성",
      "대칭성",
      "독립성"
    ],
    "en": [
      "An estimator \\(T_n\\) of \\(\\theta\\) converges in probability to \\(\\theta\\) as the sample size increases. What is this property called?",
      "Consistency means that an estimator converges in probability to its target parameter.",
      "Consistency",
      "Symmetry",
      "Independence"
    ]
  },
  "pr-sampling.legacy-1": {
    "source": [
      "분산 25인 독립 동일분포 표본 100개의 평균의 표준오차는?",
      "표준편차 5를 √100으로 나눈다.",
      "0.5",
      "0.25",
      "5"
    ],
    "en": [
      "What is the standard error of the mean of 100 independent, identically distributed observations with variance 25?",
      "Divide the standard deviation five by \\(\\sqrt{100}\\).",
      "0.5",
      "0.25",
      "5"
    ]
  },
  "pr-sampling.legacy-2": {
    "source": [
      "정규모집단에서 크기 8의 독립표본을 뽑아 표본표준편차로 평균을 표준화한다. t 분포의 자유도는?",
      "표본평균을 추정하면서 자유도 하나가 소모된다.",
      "7",
      "8",
      "9"
    ],
    "en": [
      "An independent sample of size eight is drawn from a normal population, and the mean is standardized using the sample standard deviation. How many degrees of freedom does the resulting \\(t\\)-distribution have?",
      "Estimating the sample mean uses one degree of freedom.",
      "7",
      "8",
      "9"
    ]
  },
  "pr-sampling.legacy-3": {
    "source": [
      "정규 독립표본 n개의 불편표본분산이 S²이다. (n−1)S²/σ²의 분포는?",
      "평균을 추정한 표준화 잔차 제곱합의 분포다.",
      "자유도 n−1의 카이제곱",
      "표준정규",
      "자유도 n의 t"
    ],
    "en": [
      "For an independent normal sample of size \\(n\\), let \\(S^2\\) denote the unbiased sample variance. What is the distribution of \\((n-1)S^2/\\sigma^2\\)?",
      "It is the distribution of the sum of squared standardized residuals after estimating the mean.",
      "Chi-square with \\(n-1\\) degrees of freedom",
      "Standard normal",
      "\\(t\\)-distribution with \\(n\\) degrees of freedom"
    ]
  },
  "pr-sampling.legacy-4": {
    "source": [
      "독립 베르누이(0.5) 표본 4개의 표본평균이 정확히 0.5일 확률은?",
      "성공 2개인 6가지 배열이 각각 확률 1/16이다.",
      "6/16",
      "4/16",
      "8/16"
    ],
    "en": [
      "What is the probability that the sample mean of four independent Bernoulli\\((0.5)\\) observations is exactly \\(0.5\\)?",
      "There are six arrangements with two successes, each having probability \\(1/16\\).",
      "\\(6/16\\)",
      "\\(4/16\\)",
      "\\(8/16\\)"
    ]
  },
  "pr-sampling.legacy-5": {
    "source": [
      "정규 독립표본의 표본평균과 표본분산 사이의 관계는?",
      "정규모형에서 평균 방향과 그 직교 잔차 성분이 독립이다.",
      "서로 독립이다",
      "항상 같다",
      "합이 항상 1이다"
    ],
    "en": [
      "What is the relationship between the sample mean and sample variance of an independent normal sample?",
      "In a normal model, the component in the mean direction and its orthogonal residual component are independent.",
      "They are independent.",
      "They are always equal.",
      "Their sum is always one."
    ]
  },
  "pr-test.legacy-1": {
    "source": [
      "유의수준 0.05에서 p값이 0.03이다. 정해진 기각 규칙의 결론은?",
      "p값이 유의수준 이하이므로 기각한다. p값은 가설의 사후확률과 다르다.",
      "귀무가설 기각",
      "귀무가설이 참일 확률 0.03",
      "귀무가설이 거짓일 확률 0.97"
    ],
    "en": [
      "At significance level \\(0.05\\), a test gives a \\(p\\)-value of \\(0.03\\). What conclusion follows from the specified rejection rule?",
      "The \\(p\\)-value is at most the significance level, so reject. A \\(p\\)-value is not a posterior probability of a hypothesis.",
      "Reject the null hypothesis.",
      "The probability that the null hypothesis is true is \\(0.03\\).",
      "The probability that the null hypothesis is false is \\(0.97\\)."
    ]
  },
  "pr-test.legacy-2": {
    "source": [
      "참인 귀무가설을 기각하는 오류는?",
      "제1종 오류의 확률을 유의수준으로 통제한다.",
      "제1종 오류",
      "제2종 오류",
      "표집틀 오류"
    ],
    "en": [
      "What error is made by rejecting a true null hypothesis?",
      "The significance level controls the probability of a Type I error.",
      "Type I error",
      "Type II error",
      "Sampling frame error"
    ]
  },
  "pr-test.legacy-3": {
    "source": [
      "특정 대립모수 아래 제2종 오류 확률이 0.2이다. 이 대립에서의 검정력은?",
      "검정력은 대립이 참일 때 올바르게 기각할 확률이다.",
      "0.8",
      "0.2",
      "0.04"
    ],
    "en": [
      "For a particular alternative parameter, the probability of a Type II error is \\(0.2\\). What is the power against that alternative?",
      "Power is the probability of correctly rejecting the null when the alternative is true.",
      "0.8",
      "0.2",
      "0.04"
    ]
  },
  "pr-test.legacy-4": {
    "source": [
      "공정 동전을 귀무가설로 놓고 앞면 쪽 단측 검정을 한다. 3번 던져 전부 앞면이면 정확한 p값은?",
      "귀무가설에서 앞면이 3개 이상인 경우는 세 번 모두 앞면인 한 가지다.",
      "1/8",
      "1/4",
      "3/8"
    ],
    "en": [
      "Test the null hypothesis of a fair coin against the one-sided alternative favoring heads. If all three tosses are heads, what is the exact \\(p\\)-value?",
      "Under the null, the only outcome with at least three heads is heads on all three tosses.",
      "\\(1/8\\)",
      "\\(1/4\\)",
      "\\(3/8\\)"
    ]
  },
  "pr-test.legacy-5": {
    "source": [
      "각각 유의수준 0.01인 검정 5개의 귀무가설이 모두 참이다. 하나 이상 잘못 기각할 확률의 본페로니 상한은?",
      "전체 오류 사건은 개별 오류 사건의 합집합이고 각 확률 합이 0.05다.",
      "0.05",
      "0.01⁵",
      "0.5"
    ],
    "en": [
      "Five tests each have significance level \\(0.01\\), and all five null hypotheses are true. What is the Bonferroni upper bound on the probability of at least one false rejection?",
      "The overall error event is the union of the individual error events, whose probabilities sum to \\(0.05\\).",
      "0.05",
      "\\(0.01^5\\)",
      "0.5"
    ]
  },
  "pr-categorical.legacy-1": {
    "source": [
      "3×4 분할표에서 행과 열의 독립성을 검정한다. 통상적인 카이제곱 검정 자유도는?",
      "(행 수−1)(열 수−1)=2×3이다.",
      "6",
      "12",
      "7"
    ],
    "en": [
      "In a \\(3\\times4\\) contingency table, independence of rows and columns is tested. What are the degrees of freedom of the usual chi-square test?",
      "The degrees of freedom are (number of rows minus one) times (number of columns minus one), giving \\(2\\times3\\).",
      "6",
      "12",
      "7"
    ]
  },
  "pr-categorical.legacy-2": {
    "source": [
      "전체 100명 중 행 합계 20, 열 합계 30이다. 독립 가설에서 해당 칸의 기대도수는?",
      "독립 가정의 적합 기대도수는 행 합계와 열 합계의 곱을 전체로 나눈다.",
      "6",
      "50",
      "15"
    ],
    "en": [
      "Of 100 individuals, the row total is 20 and the column total is 30. Under the independence hypothesis, what is the expected count in that cell?",
      "The fitted expected count under independence is the product of the row and column totals divided by the overall total.",
      "6",
      "50",
      "15"
    ]
  },
  "pr-categorical.legacy-3": {
    "source": [
      "관측도수 14, 기대도수 10인 칸의 피어슨 카이제곱 통계량 기여분은?",
      "관측과 기대의 차이 4를 제곱해 기대도수 10으로 나눈다.",
      "1.6",
      "0.4",
      "16"
    ],
    "en": [
      "A cell has observed count 14 and expected count 10. What is its contribution to Pearson's chi-square statistic?",
      "Square the observed-minus-expected difference of four and divide by the expected count of ten.",
      "1.6",
      "0.4",
      "16"
    ]
  },
  "pr-categorical.legacy-4": {
    "source": [
      "두 독립 집단의 분포가 같은지 순열검정한다. 귀무가설에서 교환가능한 것은?",
      "동일분포의 독립 관측치는 귀무가설 아래 집단 배정 라벨을 바꿔도 결합법칙이 같다.",
      "관측치의 집단 라벨",
      "관측값의 수치와 단위",
      "집단별 관측치의 총개수"
    ],
    "en": [
      "A permutation test compares whether two independent groups have the same distribution. What is exchangeable under the null hypothesis?",
      "Under the null, the joint distribution of independent, identically distributed observations is unchanged when the group assignment labels are permuted.",
      "The group labels of the observations",
      "The numerical values and units of the observations",
      "The total number of observations in each group"
    ]
  },
  "pr-categorical.legacy-5": {
    "source": [
      "윌콕슨 순위합 검정에서 두 집단의 관측값을 합친 다음 무엇을 계산하는가?",
      "합친 표본의 순위를 구하고 한 집단에 속한 순위의 합을 통계량으로 쓴다.",
      "각 값의 순위",
      "각 값의 제곱근",
      "각 집단 평균의 로그"
    ],
    "en": [
      "In the Wilcoxon rank-sum test, what is calculated after pooling the observations from both groups?",
      "Rank the pooled sample and use the sum of the ranks belonging to one group as the statistic.",
      "The rank of each value",
      "The square root of each value",
      "The logarithm of each group mean"
    ]
  },
  "pr-regress.legacy-1": {
    "source": [
      "회귀식 E[Y given x]=2+3x에서 x=4일 때 예측 평균은?",
      "절편 2에 기울기 3과 x의 곱을 더한다.",
      "14",
      "12",
      "20"
    ],
    "en": [
      "In the regression equation \\(E[Y\\mid x]=2+3x\\), what is the predicted mean at \\(x=4\\)?",
      "Add the intercept two to the product of the slope three and \\(x\\).",
      "14",
      "12",
      "20"
    ]
  },
  "pr-regress.legacy-2": {
    "source": [
      "보통최소제곱법이 최소화하는 양은?",
      "예측오차를 제곱해 모든 관측치에 대해 합산한 기준을 쓴다.",
      "잔차 제곱합",
      "잔차 절댓값 합",
      "잔차 최댓값"
    ],
    "en": [
      "What quantity does ordinary least squares minimize?",
      "It uses a criterion that squares the prediction errors and sums them over all observations.",
      "The sum of squared residuals",
      "The sum of absolute residuals",
      "The maximum residual"
    ]
  },
  "pr-regress.legacy-3": {
    "source": [
      "절편을 포함한 단순회귀에서 기울기의 최소제곱 추정량은?",
      "절편을 최적화한 뒤 남는 정규방정식을 기울기에 대해 푼 식이다.",
      "중심화 교차곱의 합 / x의 중심화 제곱합",
      "y의 평균 / x의 평균",
      "x의 표준편차 / y의 표준편차"
    ],
    "en": [
      "In simple regression with an intercept, what is the least squares estimator of the slope?",
      "After optimizing the intercept, solve the remaining normal equation for the slope.",
      "The sum of centered cross-products divided by the centered sum of squares of \\(x\\)",
      "The mean of \\(y\\) divided by the mean of \\(x\\)",
      "The standard deviation of \\(x\\) divided by that of \\(y\\)"
    ]
  },
  "pr-regress.legacy-4": {
    "source": [
      "실제 y=8, 예측값 6이다. 잔차 y−ŷ는?",
      "관측값에서 예측값을 뺀다.",
      "2",
      "−2",
      "14"
    ],
    "en": [
      "The observed value is \\(y=8\\) and the predicted value is six. What is the residual \\(y-\\hat y\\)?",
      "Subtract the predicted value from the observed value.",
      "2",
      "\\(-2\\)",
      "14"
    ]
  },
  "pr-regress.legacy-5": {
    "source": [
      "절편을 포함한 최소제곱 회귀에서 잔차의 합은?",
      "절편에 대한 정상조건은 모든 잔차의 합이 0임을 뜻한다.",
      "0",
      "항상 표본 수와 같다",
      "항상 잔차 제곱합과 같다"
    ],
    "en": [
      "In least squares regression with an intercept, what is the sum of the residuals?",
      "The first-order condition for the intercept states that the sum of all residuals is zero.",
      "0",
      "Always the sample size",
      "Always the sum of squared residuals"
    ]
  },
  "pr-sim.legacy-1": {
    "source": [
      "독립 모의실험 1,000회 중 사건이 230번 발생했다. 몬테카를로 확률 추정값은?",
      "사건 지시변수의 표본평균인 230/1000을 쓴다.",
      "0.23",
      "2.3",
      "0.77"
    ],
    "en": [
      "An event occurs 230 times in 1,000 independent simulations. What is the Monte Carlo estimate of its probability?",
      "Use \\(230/1000\\), the sample mean of the event indicators.",
      "0.23",
      "2.3",
      "0.77"
    ]
  },
  "pr-sim.legacy-2": {
    "source": [
      "독립 모의표본에서 몬테카를로 평균의 표준오차를 절반으로 줄이려면 반복수를 몇 배로 하는가?",
      "표준오차가 반복수의 제곱근에 반비례한다.",
      "4배",
      "2배",
      "8배"
    ],
    "en": [
      "For independent simulated observations, by what factor must the number of repetitions increase to halve the standard error of a Monte Carlo mean?",
      "The standard error is inversely proportional to the square root of the number of repetitions.",
      "A factor of four",
      "A factor of two",
      "A factor of eight"
    ]
  },
  "pr-sim.legacy-3": {
    "source": [
      "U가 (0,1)의 균등분포다. 비율 λ의 지수변수를 만드는 변환은? (λ>0)",
      "지수분포의 꼬리확률 exp(−λx)를 균등변수에 대응시킨다.",
      "−log(U)/λ",
      "λU",
      "U²/λ"
    ],
    "en": [
      "Let \\(U\\) be uniform on \\((0,1)\\). Which transformation produces an exponential random variable with rate \\(\\lambda>0\\)?",
      "Match the exponential tail probability \\(\\exp(-\\lambda x)\\) to the uniform variable.",
      "\\(-\\log(U)/\\lambda\\)",
      "\\(\\lambda U\\)",
      "\\(U^2/\\lambda\\)"
    ]
  },
  "pr-sim.legacy-4": {
    "source": [
      "중요도표집에서 목표밀도 f 대신 제안밀도 g에서 뽑는다. g>0인 지점의 표준 가중치는?",
      "g에 대한 적분에서 f에 대한 적분으로 바꾸는 밀도비다.",
      "f/g",
      "g/f",
      "f+g"
    ],
    "en": [
      "In importance sampling, draws are taken from a proposal density \\(g\\) instead of the target density \\(f\\). What is the standard weight at a point where \\(g>0\\)?",
      "It is the density ratio that converts integration with respect to \\(g\\) into integration with respect to \\(f\\).",
      "\\(f/g\\)",
      "\\(g/f\\)",
      "\\(f+g\\)"
    ]
  },
  "pr-sim.legacy-5": {
    "source": [
      "거절표집에서 f(x) ≤ M g(x)이고 두 밀도가 정규화되어 있다. 평균 수락확률은?",
      "제안밀도 g에 대해 수락확률 f/(Mg)를 적분하면 1/M이다.",
      "1/M",
      "M",
      "1/M²"
    ],
    "en": [
      "In rejection sampling, suppose \\(f(x)\\le Mg(x)\\) and both densities are normalized. What is the average acceptance probability?",
      "Integrating the acceptance probability \\(f/(Mg)\\) against the proposal density \\(g\\) gives \\(1/M\\).",
      "\\(1/M\\)",
      "\\(M\\)",
      "\\(1/M^2\\)"
    ]
  },
  "pr-sums.legacy-1": {
    "source": [
      "독립인 포아송(2), 포아송(4) 변수의 합은?",
      "독립 포아송 합의 비율 모수는 합산된다.",
      "포아송(6)",
      "포아송(8)",
      "이항(6,1/2)"
    ],
    "en": [
      "What is the distribution of the sum of independent Poisson\\((2)\\) and Poisson\\((4)\\) random variables?",
      "The rate parameters of independent Poisson variables add when the variables are summed.",
      "Poisson\\((6)\\)",
      "Poisson\\((8)\\)",
      "Binomial\\((6,1/2)\\)"
    ]
  },
  "pr-sums.legacy-2": {
    "source": [
      "독립이고 분산이 2와 5인 두 변수 합의 분산은?",
      "독립이면 공분산항이 0이라 분산을 더한다.",
      "7",
      "10",
      "3"
    ],
    "en": [
      "What is the variance of the sum of two independent variables with variances two and five?",
      "Independence makes the covariance term zero, so the variances add.",
      "7",
      "10",
      "3"
    ]
  },
  "pr-sums.legacy-3": {
    "source": [
      "공정한 주사위 두 개를 독립적으로 던져 합이 7일 확률은?",
      "가능한 36개 순서쌍 중 6개가 합 7이다.",
      "1/6",
      "1/12",
      "7/36"
    ],
    "en": [
      "Two fair dice are rolled independently. What is the probability that their sum is seven?",
      "Of the 36 possible ordered pairs, six sum to seven.",
      "\\(1/6\\)",
      "\\(1/12\\)",
      "\\(7/36\\)"
    ]
  },
  "pr-sums.legacy-4": {
    "source": [
      "독립 이산변수 X,Y의 합이 k일 확률을 구하는 방법은?",
      "서로소인 합의 각 분해를 독립성으로 계산하는 합성곱이다.",
      "모든 j에 대해 P(X=j)P(Y=k−j)를 합산",
      "P(X=k)P(Y=k)만 계산",
      "두 누적분포를 더함"
    ],
    "en": [
      "How can the probability that the sum of independent discrete random variables \\(X,Y\\) equals \\(k\\) be calculated?",
      "This is a convolution, using independence to calculate the probabilities of mutually exclusive decompositions of the sum.",
      "Sum \\(P(X=j)P(Y=k-j)\\) over all \\(j\\).",
      "Calculate only \\(P(X=k)P(Y=k)\\).",
      "Add the two cumulative distribution functions."
    ]
  },
  "pr-sums.legacy-5": {
    "source": [
      "Var(X)=Var(Y)=1, Cov(X,Y)=0.5이면 Var(X+Y)는?",
      "두 분산의 합에 공분산의 두 배를 더한다.",
      "3",
      "2",
      "2.5"
    ],
    "en": [
      "If \\(\\operatorname{Var}(X)=\\operatorname{Var}(Y)=1\\) and \\(\\operatorname{Cov}(X,Y)=0.5\\), what is \\(\\operatorname{Var}(X+Y)\\)?",
      "Add twice the covariance to the sum of the two variances.",
      "3",
      "2",
      "2.5"
    ]
  },
  "pr-pgf.legacy-1": {
    "source": [
      "음이 아닌 정수값 X의 확률생성함수 G(s)=E[sˣ]에서 s=1을 넣은 값은?",
      "1의 모든 음이 아닌 정수 지수는 1이고 확률 질량의 합은 1이다.",
      "1",
      "E[X]",
      "0"
    ],
    "en": [
      "For the probability-generating function \\(G(s)=E[s^X]\\) of a nonnegative integer-valued random variable \\(X\\), what is its value at \\(s=1\\)?",
      "Every nonnegative integer power of one equals one, and the probability masses sum to one.",
      "1",
      "\\(E[X]\\)",
      "0"
    ]
  },
  "pr-pgf.legacy-2": {
    "source": [
      "G(s)=0.2+0.5s+0.3s²이면 P(X=2)는?",
      "s²의 계수가 값 2의 질량이다.",
      "0.3",
      "0.5",
      "0.8"
    ],
    "en": [
      "If \\(G(s)=0.2+0.5s+0.3s^2\\), what is \\(P(X=2)\\)?",
      "The coefficient of \\(s^2\\) is the probability mass at two.",
      "0.3",
      "0.5",
      "0.8"
    ]
  },
  "pr-pgf.legacy-3": {
    "source": [
      "유한 평균을 가진 음이 아닌 정수변수의 G′(1−)은?",
      "멱급수를 미분한 뒤 1에 접근하면 kP(X=k)의 합을 얻는다.",
      "E[X]",
      "Var(X)",
      "P(X=1)"
    ],
    "en": [
      "For a nonnegative integer-valued random variable with finite mean, what is \\(G'(1^-)\\)?",
      "Differentiate the power series and approach one to obtain the sum of \\(kP(X=k)\\).",
      "\\(E[X]\\)",
      "\\(\\operatorname{Var}(X)\\)",
      "\\(P(X=1)\\)"
    ]
  },
  "pr-pgf.legacy-4": {
    "source": [
      "독립인 음이 아닌 정수변수 X,Y의 합의 생성함수는?",
      "s의 거듭제곱이 곱으로 분해되고 독립성이 기댓값을 분리한다.",
      "G_X(s)G_Y(s)",
      "G_X(s)+G_Y(s)",
      "G_X(G_Y(s))"
    ],
    "en": [
      "What is the probability-generating function of the sum of independent nonnegative integer-valued random variables \\(X,Y\\)?",
      "The power of \\(s\\) factors into a product, and independence separates the expectations.",
      "\\(G_X(s)G_Y(s)\\)",
      "\\(G_X(s)+G_Y(s)\\)",
      "\\(G_X(G_Y(s))\\)"
    ]
  },
  "pr-pgf.legacy-5": {
    "source": [
      "베르누이(p)의 확률생성함수는?",
      "0과 1에서의 질량 1−p와 p가 각각 상수항과 일차항이다.",
      "1−p+ps",
      "p+(1−p)s²",
      "exp(ps)"
    ],
    "en": [
      "What is the probability-generating function of a Bernoulli\\((p)\\) variable?",
      "The masses \\(1-p\\) and \\(p\\) at zero and one are the constant and linear coefficients, respectively.",
      "\\(1-p+ps\\)",
      "\\(p+(1-p)s^2\\)",
      "\\(\\exp(ps)\\)"
    ]
  },
  "pr-walk.legacy-1": {
    "source": [
      "0에서 시작해 매번 ±1만큼 걷는다. 정확히 세 걸음 후 0일 확률은?",
      "홀수 번 걸으면 위치가 홀수다.",
      "0",
      "1/8",
      "3/8"
    ],
    "en": [
      "A walk starts at zero and moves by \\(\\pm1\\) at each step. What is the probability of being at zero after exactly three steps?",
      "After an odd number of steps, the position is odd.",
      "0",
      "\\(1/8\\)",
      "\\(3/8\\)"
    ]
  },
  "pr-walk.legacy-2": {
    "source": [
      "공정한 독립 ±1 걸음 두 번 후 출발점에 있을 확률은?",
      "+,−와 −,+ 두 경로가 각각 확률 1/4이다.",
      "1/2",
      "1/4",
      "3/4"
    ],
    "en": [
      "What is the probability of being back at the starting point after two independent, fair \\(\\pm1\\) steps?",
      "The two paths \\((+,-)\\) and \\((-,+)\\) each have probability \\(1/4\\).",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-walk.legacy-3": {
    "source": [
      "오른쪽 확률 0.6, 왼쪽 확률 0.4인 독립 보행의 10걸음 후 평균 변위는?",
      "한 걸음 평균 0.6−0.4=0.2에 걸음 수를 곱한다.",
      "2",
      "6",
      "4"
    ],
    "en": [
      "An independent-step random walk moves right with probability \\(0.6\\) and left with probability \\(0.4\\). What is the mean displacement after ten steps?",
      "Multiply the mean displacement per step, \\(0.6-0.4=0.2\\), by the number of steps.",
      "2",
      "6",
      "4"
    ]
  },
  "pr-walk.legacy-4": {
    "source": [
      "공정 독립 ±1 보행이 0에서 출발했다. 25걸음 후 위치의 분산은?",
      "각 걸음의 분산이 1이므로 독립 합의 분산은 25다.",
      "25",
      "5",
      "625"
    ],
    "en": [
      "A fair random walk with independent \\(\\pm1\\) steps starts at zero. What is the variance of its position after 25 steps?",
      "Each step has variance one, so the independent sum has variance 25.",
      "25",
      "5",
      "625"
    ]
  },
  "pr-walk.legacy-5": {
    "source": [
      "경계 0과 10에 닿으면 멈추는 공정 보행이 3에서 출발한다. 먼저 10에 닿을 확률은?",
      "도달확률은 내부에서 양옆의 평균이며 경계값 0,1을 잇는 선형함수 i/10이다.",
      "0.3",
      "0.7",
      "0.5"
    ],
    "en": [
      "A fair random walk starts at three and stops upon hitting either zero or ten. What is the probability that it hits ten first?",
      "At an interior point, the hitting probability equals the average of its two neighboring values. The linear function \\(i/10\\) connects the boundary values zero and one.",
      "0.3",
      "0.7",
      "0.5"
    ]
  },
  "pr-model.legacy-1": {
    "source": [
      "성공확률 p 하나로 가능한 모든 베르누이 분포를 표현한다. 이 모형은?",
      "미지 분포가 실수 모수 하나로 정해진다.",
      "유한차원 모수모형",
      "항상 비모수모형",
      "결정론적 모형"
    ],
    "en": [
      "All Bernoulli distributions are parameterized by a single success probability \\(p\\). What kind of model is this?",
      "The unknown distribution is determined by one real parameter.",
      "A finite-dimensional parametric model",
      "Always a nonparametric model",
      "A deterministic model"
    ]
  },
  "pr-model.legacy-2": {
    "source": [
      "통계량을 올바르게 설명하는 것은?",
      "추정이나 검정에 쓰는 통계량은 알려지지 않은 모수를 입력으로 요구하지 않는다.",
      "관측 표본만으로 계산하는 함수",
      "참 모수값이 반드시 필요한 함수",
      "모집단 자체"
    ],
    "en": [
      "Which statement correctly describes a statistic?",
      "A statistic used for estimation or testing does not require an unknown parameter as an input.",
      "A function calculated solely from the observed sample",
      "A function that necessarily requires the true parameter value",
      "The population itself"
    ]
  },
  "pr-model.legacy-3": {
    "source": [
      "서로 다른 두 모수값이 정확히 같은 관측분포를 만든다. 문제가 되는 성질은?",
      "관측분포만으로 두 모수값을 구별할 수 없다.",
      "식별가능성",
      "표본의 유한성",
      "관측값의 정렬 가능성"
    ],
    "en": [
      "Two distinct parameter values yield exactly the same distribution of observations. Which property is at issue?",
      "The two parameter values cannot be distinguished using the distribution of observations alone.",
      "Identifiability",
      "Finiteness of the sample",
      "The ability to sort the observations"
    ]
  },
  "pr-model.legacy-4": {
    "source": [
      "자료를 훈련·테스트 집합으로 나누는 주된 목적은?",
      "학습 과정에 쓰지 않은 표본으로 일반화 오차를 평가한다.",
      "새 관측에 대한 예측 성능을 추정",
      "훈련오차를 항상 0으로 만들기",
      "관측치가 자동으로 독립이 되게 하기"
    ],
    "en": [
      "What is the main purpose of splitting data into training and test sets?",
      "Evaluate generalization error on a sample that was not used in training.",
      "To estimate predictive performance on new observations",
      "To always make the training error zero",
      "To automatically make the observations independent"
    ]
  },
  "pr-model.legacy-5": {
    "source": [
      "모집단 평균을 범위로 추정해 표본 변동성을 표현하는 대표적 방법은?",
      "신뢰구간은 반복 표집에서의 포괄률을 기준으로 설계한다.",
      "신뢰구간",
      "단일 최대우도값",
      "표본 정렬"
    ],
    "en": [
      "What is a standard way to express sampling variability by estimating a population mean with a range of values?",
      "Confidence intervals are designed according to their coverage probability under repeated sampling.",
      "A confidence interval",
      "A single maximum likelihood estimate",
      "Sorting the sample"
    ]
  },
  "pr-ecdf.legacy-1": {
    "source": [
      "자료 1,2,2,5의 경험분포함수 Fₙ(2)는?",
      "네 관측 중 세 개가 2 이하다.",
      "3/4",
      "1/2",
      "1/4"
    ],
    "en": [
      "For the data \\(1,2,2,5\\), what is the empirical distribution function \\(F_n(2)\\)?",
      "Three of the four observations are at most two.",
      "\\(3/4\\)",
      "\\(1/2\\)",
      "\\(1/4\\)"
    ]
  },
  "pr-ecdf.legacy-2": {
    "source": [
      "중복 없는 표본 n개로 만든 경험분포함수가 각 관측점에서 뛰는 크기는?",
      "각 관측에 동일한 질량 1/n을 둔다.",
      "1/n",
      "1/n²",
      "n"
    ],
    "en": [
      "For an empirical distribution function based on \\(n\\) distinct observations, how large is its jump at each observation?",
      "Each observation is assigned the same mass \\(1/n\\).",
      "\\(1/n\\)",
      "\\(1/n^2\\)",
      "\\(n\\)"
    ]
  },
  "pr-ecdf.legacy-3": {
    "source": [
      "평균 함수 T(F)=∫x dF(x)의 플러그인 추정량은?",
      "F에 경험분포를 대입하면 각 관측에 1/n의 가중치를 주는 평균이다.",
      "표본평균",
      "표본범위",
      "표본크기"
    ],
    "en": [
      "What is the plug-in estimator of the mean functional \\(T(F)=\\int x\\,dF(x)\\)?",
      "Substituting the empirical distribution for \\(F\\) gives an average that assigns weight \\(1/n\\) to each observation.",
      "The sample mean",
      "The sample range",
      "The sample size"
    ]
  },
  "pr-ecdf.legacy-4": {
    "source": [
      "분포함수의 한 점 x에 대해 nFₙ(x)의 분포는? (독립 동일분포 표본)",
      "각 관측이 x 이하인지 나타내는 독립 베르누이 지시변수를 더한다.",
      "이항(n,F(x))",
      "포아송(F(x))",
      "표준정규"
    ],
    "en": [
      "For a fixed point \\(x\\) of the distribution function, what is the distribution of \\(nF_n(x)\\) for an independent, identically distributed sample?",
      "Sum the independent Bernoulli indicators of whether each observation is at most \\(x\\).",
      "Binomial\\((n,F(x))\\)",
      "Poisson\\((F(x))\\)",
      "Standard normal"
    ]
  },
  "pr-ecdf.legacy-5": {
    "source": [
      "x를 고정하고 F(x)=0.5, n=100이라 하자. Fₙ(x)의 표준오차는?",
      "분산은 0.5(1−0.5)/100=0.0025이다.",
      "0.05",
      "0.25",
      "0.005"
    ],
    "en": [
      "Fix \\(x\\), with \\(F(x)=0.5\\) and \\(n=100\\). What is the standard error of \\(F_n(x)\\)?",
      "The variance is \\(0.5(1-0.5)/100=0.0025\\).",
      "0.05",
      "0.25",
      "0.005"
    ]
  },
  "pr-bootstrap.legacy-1": {
    "source": [
      "표본 크기가 n인 비모수 부트스트랩에서 한 복제표본은 어떻게 만드는가?",
      "경험분포를 모집단의 대용으로 삼아 독립적으로 재표집한다.",
      "원표본에서 복원 추출로 n개 뽑기",
      "원표본 전체를 순서만 섞기",
      "모집단에서 비복원으로 n개 뽑기"
    ],
    "en": [
      "In a nonparametric bootstrap with sample size \\(n\\), how is one bootstrap replicate sample constructed?",
      "Resample independently, using the empirical distribution as a stand-in for the population distribution.",
      "Draw \\(n\\) observations with replacement from the original sample.",
      "Only shuffle the order of the entire original sample.",
      "Draw \\(n\\) observations without replacement from the population."
    ]
  },
  "pr-bootstrap.legacy-2": {
    "source": [
      "크기 4인 원표본에서 복원추출로 크기 4인 부트스트랩 표본을 만든다. 특정 관측 인덱스가 한 번도 선택되지 않을 확률은?",
      "독립 복원추출 네 번 모두 해당 관측치를 피해야 한다.",
      "(3/4)⁴",
      "1/4",
      "3/4"
    ],
    "en": [
      "A bootstrap sample of size four is drawn with replacement from an original sample of size four. What is the probability that a particular observation index is never selected?",
      "All four independent draws with replacement must avoid that observation.",
      "\\((3/4)^4\\)",
      "\\(1/4\\)",
      "\\(3/4\\)"
    ]
  },
  "pr-bootstrap.legacy-3": {
    "source": [
      "부트스트랩으로 통계량의 표준오차를 추정하려면 반복 통계량들의 무엇을 쓰는가?",
      "복제 통계량들의 흩어짐이 원 추정량의 표집 변동성을 근사한다.",
      "표준편차",
      "최댓값",
      "표준편차를 반복수로 나눈 값"
    ],
    "en": [
      "To estimate the standard error of a statistic by bootstrap, which quantity from the replicate statistics is used?",
      "The spread of the replicate statistics approximates the sampling variability of the original estimator.",
      "Their standard deviation",
      "Their maximum",
      "Their standard deviation divided by the number of replicates"
    ]
  },
  "pr-bootstrap.legacy-4": {
    "source": [
      "95% 백분위 부트스트랩 구간은 복제 통계량의 어떤 분위수를 사용하는가?",
      "양꼬리에 각각 2.5%를 남긴 중앙 구간을 사용한다.",
      "2.5%, 97.5%",
      "5%, 95%",
      "0%, 95%"
    ],
    "en": [
      "Which percentiles of the replicate statistics are used for a 95% percentile bootstrap interval?",
      "Use the central interval leaving 2.5% in each tail.",
      "2.5th and 97.5th percentiles",
      "5th and 95th percentiles",
      "0th and 95th percentiles"
    ]
  },
  "pr-bootstrap.legacy-5": {
    "source": [
      "부트스트랩 반복수 B만 늘릴 때 직접 줄어드는 오차는?",
      "원자료는 그대로이고 경험분포에서 계산한 근사의 반복 정밀도만 높아진다.",
      "재표집을 유한 번 한 몬테카를로 오차",
      "원자료의 측정 편향",
      "원표본의 표집오차 전부"
    ],
    "en": [
      "If only the number \\(B\\) of bootstrap replicates is increased, which error is directly reduced?",
      "The original data remain unchanged; only the precision of the approximation computed by repeated sampling from the empirical distribution improves.",
      "Monte Carlo error due to a finite number of resamples",
      "Measurement bias in the original data",
      "All sampling error in the original sample"
    ]
  },
  "pr-parametric.legacy-1": {
    "source": [
      "독립 표본의 우도는 각 관측의 모형 밀도를 어떻게 결합하는가?",
      "독립 관측들의 결합밀도가 주변밀도들의 곱이다.",
      "곱한다",
      "중앙값을 구한다",
      "최댓값만 고른다"
    ],
    "en": [
      "How does the likelihood of an independent sample combine the model densities of the individual observations?",
      "The joint density of independent observations is the product of their marginal densities.",
      "Multiply them.",
      "Take their median.",
      "Select only the maximum."
    ]
  },
  "pr-parametric.legacy-2": {
    "source": [
      "로그우도 ℓ(θ)의 점수함수는?",
      "우도 최대화의 내부 정상점을 찾는 데 쓰는 모수 미분이다.",
      "θ에 대한 ℓ의 일차 도함수",
      "관측량에 대한 ℓ의 도함수",
      "ℓ의 제곱"
    ],
    "en": [
      "What is the score function of the log-likelihood \\(\\ell(\\theta)\\)?",
      "It is the parameter derivative used to locate interior stationary points in likelihood maximization.",
      "The first derivative of \\(\\ell\\) with respect to \\(\\theta\\)",
      "The derivative of \\(\\ell\\) with respect to the observed quantity",
      "The square of \\(\\ell\\)"
    ]
  },
  "pr-parametric.legacy-3": {
    "source": [
      "정규성 조건 아래 독립 동일분포 표본 하나의 피셔 정보가 I이다. n개의 정보는?",
      "독립 관측의 점수들이 더해지고 정보가 가산적이다.",
      "nI",
      "I/n",
      "√n I"
    ],
    "en": [
      "Under regularity conditions, one observation from an independent, identically distributed sample has Fisher information \\(I\\). What is the information in \\(n\\) observations?",
      "The scores of independent observations add, and information is additive.",
      "\\(nI\\)",
      "\\(I/n\\)",
      "\\(\\sqrt n\\,I\\)"
    ]
  },
  "pr-parametric.legacy-4": {
    "source": [
      "성공확률 p의 최대우도 추정값이 0.4이다. θ=2p의 최대우도 추정값은?",
      "일대일 재매개화에 대한 최대우도 추정의 불변성을 적용한다.",
      "0.8",
      "0.2",
      "0.16"
    ],
    "en": [
      "The maximum likelihood estimate of a success probability \\(p\\) is \\(0.4\\). What is the maximum likelihood estimate of \\(\\theta=2p\\)?",
      "Apply the invariance of maximum likelihood estimation under a one-to-one reparameterization.",
      "0.8",
      "0.2",
      "0.16"
    ]
  },
  "pr-parametric.legacy-5": {
    "source": [
      "표준오차가 0.1인 점추정값 2에 정규근사로 95% 왈드 구간을 붙이면?",
      "2에서 양쪽으로 1.96×0.1만큼 간다.",
      "[1.804, 2.196]",
      "[1.9, 2.1]",
      "[0.04, 3.96]"
    ],
    "en": [
      "Using a normal approximation, what is the 95% Wald interval for a point estimate of two with standard error \\(0.1\\)?",
      "Extend \\(1.96\\times0.1\\) in both directions from two.",
      "\\([1.804,2.196]\\)",
      "\\([1.9,2.1]\\)",
      "\\([0.04,3.96]\\)"
    ]
  },
  "pr-bayes.legacy-1": {
    "source": [
      "베르누이 성공확률의 사전분포가 Beta(2,3)이다. 성공 4, 실패 1을 보았다. 사후분포는?",
      "베타-베르누이 켤레성으로 성공 수와 실패 수를 각 모수에 더한다.",
      "Beta(6,4)",
      "Beta(3,7)",
      "Beta(8,3)"
    ],
    "en": [
      "The prior distribution for a Bernoulli success probability is \\(\\operatorname{Beta}(2,3)\\). Four successes and one failure are observed. What is the posterior distribution?",
      "By beta–Bernoulli conjugacy, add the numbers of successes and failures to the respective parameters.",
      "\\(\\operatorname{Beta}(6,4)\\)",
      "\\(\\operatorname{Beta}(3,7)\\)",
      "\\(\\operatorname{Beta}(8,3)\\)"
    ]
  },
  "pr-bayes.legacy-2": {
    "source": [
      "사후분포가 Beta(6,4)라면 다음 베르누이 시행의 사후예측 성공확률은?",
      "사후예측에서 성공확률 p를 사후분포로 평균내면 6/(6+4)이다.",
      "0.6",
      "0.4",
      "1.5"
    ],
    "en": [
      "If the posterior distribution is \\(\\operatorname{Beta}(6,4)\\), what is the posterior predictive probability of success on the next Bernoulli trial?",
      "Average the success probability \\(p\\) over the posterior distribution to obtain \\(6/(6+4)\\).",
      "0.6",
      "0.4",
      "1.5"
    ]
  },
  "pr-bayes.legacy-3": {
    "source": [
      "모수 θ의 사후밀도는 θ에 대해 무엇에 비례하는가?",
      "베이즈 정리에서 자료의 주변확률은 θ에 관한 정규화 상수다.",
      "우도 × 사전밀도",
      "우도 + 사전밀도",
      "우도 / 사전밀도"
    ],
    "en": [
      "As a function of the parameter \\(\\theta\\), what is its posterior density proportional to?",
      "In Bayes' theorem, the marginal probability of the data is the normalizing constant with respect to \\(\\theta\\).",
      "Likelihood times prior density",
      "Likelihood plus prior density",
      "Likelihood divided by prior density"
    ]
  },
  "pr-bayes.legacy-4": {
    "source": [
      "95% 사후 신용구간의 의미는?",
      "베이지안 구간은 자료를 관측한 뒤의 모수 분포에서 확률질량을 잰다.",
      "관측 자료에 조건부인 모수의 사후확률이 0.95인 구간",
      "구간 내의 모든 점이 같은 확률을 갖는다는 뜻",
      "다음 관측이 반드시 들어가는 구간"
    ],
    "en": [
      "What is the meaning of a 95% posterior credible interval?",
      "A Bayesian interval measures probability mass in the parameter distribution after observing the data.",
      "An interval containing the parameter with posterior probability \\(0.95\\), conditional on the observed data",
      "Every point in the interval has the same probability.",
      "An interval that necessarily contains the next observation"
    ]
  },
  "pr-bayes.legacy-5": {
    "source": [
      "가설 A 대 B의 사전 오즈가 2이고 A 대 B의 베이즈 인자가 3이다. 사후 오즈는?",
      "사후 오즈는 사전 오즈와 주변우도비의 곱이다.",
      "6",
      "5",
      "2/3"
    ],
    "en": [
      "The prior odds for hypothesis \\(A\\) versus \\(B\\) are two, and the Bayes factor for \\(A\\) versus \\(B\\) is three. What are the posterior odds?",
      "Posterior odds are the product of prior odds and the marginal likelihood ratio.",
      "6",
      "5",
      "\\(2/3\\)"
    ]
  }
});
