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
  }
});
