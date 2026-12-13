// English presentation for earlier combinatorics questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "di-advanced-graph.legacy-1": {
    "source": [
      "그래프의 순환 매트로이드에서 독립인 변 집합은?",
      "독립성은 숲을 이루는 것으로 정의한다.",
      "사이클 없는 변 집합",
      "서로 끝점을 공유하지 않는 변 집합만",
      "연결인 변 집합만"
    ],
    "en": [
      "Which edge sets are independent in a graph's cycle matroid?",
      "By definition, the independent edge sets are forests.",
      "Acyclic edge sets",
      "Only edge sets with no shared endpoints",
      "Only connected edge sets"
    ]
  },
  "di-advanced-graph.legacy-2": {
    "source": [
      "완전그래프 Kₙ의 인접행렬에 모든 성분이 1인 벡터를 곱한다. 대응하는 고유값은?",
      "각 행에는 1이 n−1개다.",
      "n−1",
      "n",
      "1"
    ],
    "en": [
      "For the adjacency matrix of \\(K_n\\), what eigenvalue corresponds to the all-ones vector?",
      "Every row contains \\(n-1\\) entries equal to \\(1\\).",
      "\\(n-1\\)",
      "\\(n\\)",
      "\\(1\\)"
    ]
  },
  "di-advanced-graph.legacy-3": {
    "source": [
      "완벽 그래프의 정의에서 모든 유도 부분그래프 H가 만족할 등식은?",
      "모든 유도 부분그래프의 채색 최솟값이 최대 클릭의 크기와 같다.",
      "색칠수 χ(H)=클릭 수 ω(H)",
      "정점 수=변 수",
      "최대 차수=최소 차수"
    ],
    "en": [
      "Which equality must hold for every induced subgraph \\(H\\) of a perfect graph?",
      "In every induced subgraph the minimum number of colors equals the size of the largest clique.",
      "Chromatic number \\(\\chi(H)=\\omega(H)\\), the clique number",
      "Number of vertices \\(=\\) number of edges",
      "Maximum degree \\(=\\) minimum degree"
    ]
  },
  "di-advanced-graph.legacy-4": {
    "source": [
      "5-사이클 C₅가 완벽 그래프가 아닌 이유는?",
      "C₅ 자체가 완벽성 등식을 위배하는 유도 부분그래프다.",
      "클릭 수는 2지만 색칠수는 3이다",
      "모든 정점 차수가 2다",
      "정점 수가 소수다"
    ],
    "en": [
      "Why is the cycle \\(C_5\\) not a perfect graph?",
      "\\(C_5\\) itself is an induced subgraph that violates the defining equality.",
      "Its clique number is \\(2\\), but its chromatic number is \\(3\\).",
      "Every vertex has degree \\(2\\).",
      "It has a prime number of vertices."
    ]
  },
  "di-advanced-graph.legacy-5": {
    "source": [
      "연결 그래프의 순환 매트로이드에서 기저에 해당하는 것은?",
      "극대 숲은 연결 그래프의 모든 정점을 하나로 잇는 트리다.",
      "신장 트리",
      "최소 정점 덮개",
      "최대 매칭"
    ],
    "en": [
      "What are the bases of the cycle matroid of a connected graph?",
      "A maximal forest in a connected graph is a tree spanning all the vertices.",
      "Spanning trees",
      "Minimum vertex covers",
      "Maximum matchings"
    ]
  },
  "di-alteration.legacy-1": {
    "source": [
      "삼각형 없는 정점 부분집합을 만들기 위해 우선 무작위로 뽑은 뒤 무엇을 해도 충분한가?",
      "처음에 존재한 모든 삼각형을 깨면 삭제로 새 삼각형이 생기지 않는다.",
      "남아 있는 각 삼각형에서 꼭짓점 하나씩 제거",
      "고른 모든 변을 하나씩 추가",
      "삼각형마다 꼭짓점을 하나씩 추가"
    ],
    "en": [
      "After randomly choosing a subset of vertices, what suffices to make its induced subgraph triangle-free?",
      "Destroying all initial triangles suffices because deleting vertices cannot create a new triangle.",
      "Remove a vertex from each triangle that remains.",
      "Add every selected edge, one at a time.",
      "Add one vertex for each triangle."
    ]
  },
  "di-alteration.legacy-2": {
    "source": [
      "n정점 m변인 단순 그래프에서 정점을 확률 p로 독립 추출한 후 남은 각 변에서 끝점 하나를 지운다. 독립집합 크기 기댓값의 하한은?",
      "추출한 정점 수의 평균은 np이고 두 끝이 모두 뽑힌 변 수의 평균은 mp²다.",
      "np−mp²",
      "np−mp",
      "n−mp²"
    ],
    "en": [
      "In a simple graph with \\(n\\) vertices and \\(m\\) edges, sample vertices independently with probability \\(p\\), then remove one endpoint of each surviving edge. What is a lower bound on the expected size of the remaining independent set?",
      "The expected number of sampled vertices is \\(np\\), and the expected number of edges with both endpoints sampled is \\(mp^2\\).",
      "\\(np-mp^2\\)",
      "\\(np-mp\\)",
      "\\(n-mp^2\\)"
    ]
  },
  "di-alteration.legacy-3": {
    "source": [
      "추출된 정점이 17개이고 그 안에 금지 부분집합이 4개 있다. 금지 집합마다 한 정점을 지우면 남는 정점 수의 하한은?",
      "같은 정점을 여러 금지 집합이 공유할 수 있어 서로 다른 삭제 수는 최대 4다.",
      "13",
      "4",
      "12"
    ],
    "en": [
      "A sample has \\(17\\) vertices and contains four forbidden subsets. If you delete one vertex from each forbidden subset, what lower bound does this give on the number of surviving vertices?",
      "Forbidden subsets may share vertices, so at most four distinct vertices are deleted.",
      "\\(13\\)",
      "\\(4\\)",
      "\\(12\\)"
    ]
  },
  "di-alteration.legacy-4": {
    "source": [
      "독립 추출한 정점에서 특정 k원소 초변이 완전히 남을 확률은?",
      "k개 정점 모두 추출되어야 한다.",
      "pᵏ",
      "kp",
      "1−pᵏ"
    ],
    "en": [
      "Sample vertices independently with probability \\(p\\). What is the probability that a given \\(k\\)-vertex hyperedge survives in full?",
      "All \\(k\\) of its vertices must be selected.",
      "\\(p^k\\)",
      "\\(kp\\)",
      "\\(1-p^k\\)"
    ]
  },
  "di-alteration.legacy-5": {
    "source": [
      "양수 n,m에서 np−mp²를 0≤p≤1에서 최대화한다. n≤2m이면 최적 p는?",
      "이차식의 미분 n−2mp를 0으로 둔다.",
      "n/(2m)",
      "m/(2n)",
      "n/m"
    ],
    "en": [
      "For positive \\(n,m\\) with \\(n\\le2m\\), which \\(p\\) maximizes \\(np-mp^2\\) over \\(0\\le p\\le1\\)?",
      "Set the derivative \\(n-2mp\\) equal to zero.",
      "\\(\\frac{n}{2m}\\)",
      "\\(\\frac{m}{2n}\\)",
      "\\(\\frac nm\\)"
    ]
  },
  "di-arc-packing.legacy-1": {
    "source": [
      "한 뿌리 r에서 모든 정점으로 향하는 신장 유향트리에서 r 아닌 정점의 진입 차수는?",
      "각 정점은 뿌리에서 오는 유일 경로의 부모 호 하나를 갖는다.",
      "1",
      "0",
      "항상 2"
    ],
    "en": [
      "In a spanning arborescence directed outward from \\(r\\), what is the indegree of a vertex other than \\(r\\)?",
      "Each vertex has one parent arc on the unique path from the root.",
      "\\(1\\)",
      "\\(0\\)",
      "Always \\(2\\)"
    ]
  },
  "di-arc-packing.legacy-2": {
    "source": [
      "r을 포함하지 않는 비지 않은 정점 집합 S에 들어오는 호가 2개뿐이다. 호가 겹치지 않는 r-뿌리 신장 유향트리는 최대 몇 개인가?",
      "각 트리가 S에 진입하는 서로 다른 호를 써야 한다.",
      "2",
      "3",
      "S의 크기만큼 무조건 가능"
    ],
    "en": [
      "Only two arcs enter a nonempty set \\(S\\) not containing \\(r\\). What is the maximum possible number of arc-disjoint spanning arborescences rooted at \\(r\\)?",
      "Each arborescence must use a different arc entering \\(S\\).",
      "\\(2\\)",
      "\\(3\\)",
      "Always \\(\\lvert S\\rvert\\)"
    ]
  },
  "di-arc-packing.legacy-3": {
    "source": [
      "DAG의 정점들을 서로 정점이 겹치지 않는 유향 경로들로 분할한다. 경로 n개에서 한 끝과 다른 시작을 잇는 호 하나로 둘을 합치면 경로 수는?",
      "서로 다른 두 경로가 하나가 된다.",
      "n−1",
      "n+1",
      "2n"
    ],
    "en": [
      "A DAG is partitioned into \\(n\\) vertex-disjoint directed paths. An arc from the end of one path to the start of another lets you join them. How many paths remain?",
      "Two distinct paths become one.",
      "\\(n-1\\)",
      "\\(n+1\\)",
      "\\(2n\\)"
    ]
  },
  "di-arc-packing.legacy-4": {
    "source": [
      "서로 호가 겹치지 않는 유향 s-t 경로 4개가 있다. 이를 전부 차단하려면 지워야 하는 호 수의 하한은?",
      "어느 하나의 호도 경로 둘을 동시에 끊지 못한다.",
      "4",
      "2",
      "1"
    ],
    "en": [
      "There are four arc-disjoint directed \\(s\\)-\\(t\\) paths. How many arcs must be removed at a minimum to block all four?",
      "No single arc can break two of these paths.",
      "At least \\(4\\)",
      "At least \\(2\\)",
      "At least \\(1\\)"
    ]
  },
  "di-arc-packing.legacy-5": {
    "source": [
      "유향 사이클들을 모두 만나는 호 집합의 크기는 무엇 이상의 하한 제약을 받는가?",
      "패킹에 있는 서로 다른 사이클마다 적어도 한 호를 따로 없애야 한다.",
      "호가 겹치지 않는 유향 사이클 패킹의 크기",
      "그래프의 모든 정점 수",
      "무조건 전체 호 수"
    ],
    "en": [
      "What gives a lower bound on the size of an arc set that meets every directed cycle?",
      "Each cycle in the packing requires at least one different arc to meet it.",
      "The size of any packing of arc-disjoint directed cycles",
      "The total number of vertices",
      "Always the total number of arcs"
    ]
  },
  "di-blocks.legacy-1": {
    "source": [
      "정점이 셋 이상인 그래프가 2-연결일 필요충분조건 중 하나는?",
      "2-연결성은 크기 1의 정점 절단이 없는 연결성이다.",
      "연결이고 어떤 정점 하나를 지워도 연결이다",
      "모든 정점의 차수가 정확히 2다",
      "변 수가 짝수다"
    ],
    "en": [
      "For a graph with at least three vertices, which condition is equivalent to \\(2\\)-connectivity?",
      "\\(2\\)-connectivity means the graph is connected with no one-vertex cut.",
      "The graph is connected and stays connected after deleting any one vertex.",
      "Every vertex has degree exactly \\(2\\).",
      "The number of edges is even."
    ]
  },
  "di-blocks.legacy-2": {
    "source": [
      "두 삼각형이 한 정점만 공유한다. 공통 정점은?",
      "그 정점을 지우면 두 나머지 변이 따로 떨어진다.",
      "절단점",
      "다리",
      "고립점"
    ],
    "en": [
      "Two triangles share exactly one vertex. What is their common vertex?",
      "Deleting it leaves two disconnected edges.",
      "A cut vertex",
      "A bridge",
      "An isolated vertex"
    ]
  },
  "di-blocks.legacy-3": {
    "source": [
      "2-연결 그래프에 양 끝이 서로 다른 기존 정점이고 내부는 새 정점인 경로를 붙인다. 무엇이 유지되는가?",
      "귀를 붙여도 정점 하나를 지운 뒤 남은 경로가 기존 그래프에 연결된다.",
      "2-연결성",
      "반드시 이분성",
      "반드시 해밀턴성"
    ],
    "en": [
      "Attach a path to a \\(2\\)-connected graph, with distinct endpoints in the original graph and all its internal vertices new. What is preserved?",
      "After removing any one vertex, any remaining segment of the new path is still attached to the connected remainder of the original graph.",
      "\\(2\\)-connectivity",
      "Bipartiteness in every case",
      "Hamiltonicity in every case"
    ]
  },
  "di-blocks.legacy-4": {
    "source": [
      "연결 그래프의 서로 다른 두 극대 2-연결 블록은 정점을 최대 몇 개 공유할 수 있는가?",
      "두 정점 이상 공유하면 합집합도 2-연결이 되어 극대성과 모순이다.",
      "1",
      "2",
      "제한 없음"
    ],
    "en": [
      "How many vertices can two distinct maximal \\(2\\)-connected blocks of a connected graph share at most?",
      "If they shared two vertices, their union would also be \\(2\\)-connected, contradicting maximality.",
      "\\(1\\)",
      "\\(2\\)",
      "There is no bound."
    ]
  },
  "di-blocks.legacy-5": {
    "source": [
      "단순 사이클 C₅에서 임의의 한 정점을 지운 결과는?",
      "양옆 변 두 개가 사라지고 남은 네 정점은 일렬로 연결된다.",
      "연결 경로",
      "두 개의 경로 성분",
      "또 다른 사이클"
    ],
    "en": [
      "What remains after deleting any one vertex from the cycle \\(C_5\\)?",
      "The two incident edges disappear, and the four remaining vertices are linked in a path.",
      "A connected path",
      "Two path components",
      "Another cycle"
    ]
  },
  "di-catalan.legacy-1": {
    "source": [
      "카탈란 OGF C=1+zC²의 원점에서 유한한 해는?",
      "마이너스 분기를 택해야 분자가 z=0에서 소거되고 C(0)=1이 된다.",
      "(1−√(1−4z))/(2z)",
      "(1+√(1−4z))/(2z)",
      "1/(1−2z)"
    ],
    "en": [
      "Which solution of the Catalan generating-function equation \\(C=1+zC^2\\) remains finite at zero?",
      "Choose the minus branch so the numerator vanishes at \\(z=0\\) and the limiting value is \\(C(0)=1\\).",
      "\\((1-\\sqrt{1-4z})/(2z)\\)",
      "\\((1+\\sqrt{1-4z})/(2z)\\)",
      "\\(1/(1-2z)\\)"
    ]
  },
  "di-catalan.legacy-2": {
    "source": [
      "카탈란 수 Cₙ의 지수 성장 인자는?",
      "생성함수의 지배적 특이점은 1/4다.",
      "4ⁿ",
      "2ⁿ",
      "n!"
    ],
    "en": [
      "What is the exponential growth factor of the Catalan numbers \\(C_n\\)?",
      "The dominant singularity of the generating function is at \\(1/4\\).",
      "\\(4^n\\)",
      "\\(2^n\\)",
      "\\(n!\\)"
    ]
  },
  "di-catalan.legacy-3": {
    "source": [
      "Cₙ=C(2n,n)/(n+1)에서 Cₙ의 1차 점근식은?",
      "중앙 이항계수의 점근식 4ⁿ/√(πn)을 n+1로 나눈다.",
      "4ⁿ/(√π n^(3/2))",
      "4ⁿ/(√π n^(1/2))",
      "2ⁿ/n"
    ],
    "en": [
      "Using \\(C_n=\\binom{2n}{n}/(n+1)\\), what is the leading asymptotic of \\(C_n\\)?",
      "Divide the central binomial asymptotic \\(4^n/\\sqrt{\\pi n}\\) by \\(n+1\\).",
      "\\(4^n/(\\sqrt\\pi\\, n^{3/2})\\)",
      "\\(4^n/(\\sqrt\\pi\\,n^{1/2})\\)",
      "\\(2^n/n\\)"
    ]
  },
  "di-catalan.legacy-4": {
    "source": [
      "루트 평면 트리 T=z/(1−T)의 원점에서 0인 해는?",
      "T−T²=z의 두 해 중 상수항 0인 분기를 고른다.",
      "T=(1−√(1−4z))/2",
      "T=z/(1−z)",
      "T=1−z"
    ],
    "en": [
      "Which solution of the rooted plane tree equation \\(T=z/(1-T)\\) vanishes at zero?",
      "Choose the root of \\(T-T^2=z\\) whose constant term is zero.",
      "\\(T=(1-\\sqrt{1-4z})/2\\)",
      "\\(T=z/(1-z)\\)",
      "\\(T=1-z\\)"
    ]
  },
  "di-catalan.legacy-5": {
    "source": [
      "암시적 트리 방정식 T=zΦ(T)의 양의 특성점 (ρ,τ)에서 분기점을 찾는 추가 조건은?",
      "T에 관한 방정식의 도함수가 0이 되어 단순한 암시함수 해석이 깨지는 지점이다.",
      "1=ρΦ′(τ)",
      "0=Φ(τ)가 항상 성립",
      "ρ=τ=1이 필수"
    ],
    "en": [
      "For the implicit tree equation \\(T=z\\Phi(T)\\), what extra condition picks out the positive characteristic point \\((\\rho,\\tau)\\)?",
      "The derivative of \\(T-z\\Phi(T)\\) with respect to \\(T\\) vanishes, so the ordinary implicit-function argument no longer applies.",
      "\\(1=\\rho\\Phi'(\\tau)\\)",
      "Always \\(0=\\Phi(\\tau)\\)",
      "Necessarily \\(\\rho=\\tau=1\\)"
    ]
  },
  "di-circuits.legacy-1": {
    "source": [
      "논리 회로의 깊이는 어떤 양인가?",
      "가장 긴 계산 의존 사슬이 병렬 계산 단계의 하한이 된다.",
      "입력에서 출력까지 경로의 최대 게이트 수",
      "게이트 총수",
      "출력 비트 수"
    ],
    "en": [
      "What is the depth of a Boolean circuit?",
      "The longest chain of dependencies gives a lower bound on the number of parallel computation steps.",
      "The maximum number of gates on an input-to-output path",
      "The total number of gates",
      "The number of output bits"
    ]
  },
  "di-circuits.legacy-2": {
    "source": [
      "입력 제한에서 변수 x를 0으로 고정했다. x∧y 게이트의 간소화 결과는?",
      "AND의 한 입력이 0이면 다른 입력과 무관하게 출력이 0이다.",
      "0",
      "y",
      "1"
    ],
    "en": [
      "Under a restriction that fixes \\(x=0\\), what does the gate \\(x\\land y\\) simplify to?",
      "An AND gate with a zero input outputs zero regardless of the other input.",
      "\\(0\\)",
      "\\(y\\)",
      "\\(1\\)"
    ]
  },
  "di-circuits.legacy-3": {
    "source": [
      "n비트 패리티에서 일부 입력을 상수로 고정하면 남는 함수는?",
      "고정된 1의 개수의 홀짝만 전체 결과를 뒤집는다.",
      "남은 비트들의 패리티 또는 그 부정",
      "항상 상수 0",
      "항상 남은 비트들의 AND"
    ],
    "en": [
      "If some inputs of the \\(n\\)-bit parity function are fixed to constants, what function remains?",
      "The output is flipped exactly when an odd number of inputs are fixed to \\(1\\).",
      "The parity of the remaining bits or its negation",
      "Always the constant \\(0\\)",
      "Always the AND of the remaining bits"
    ]
  },
  "di-circuits.legacy-4": {
    "source": [
      "입력 팬인이 2인 회로에서 깊이 d인 한 게이트가 의존할 수 있는 입력 수의 상한은?",
      "한 층을 거슬러 올라갈 때 가능한 선행 게이트 수가 최대 두 배가 된다.",
      "2ᵈ",
      "d",
      "항상 2"
    ],
    "en": [
      "In a circuit of fan-in at most \\(2\\), how many inputs can a gate at depth \\(d\\) depend on at most?",
      "Tracing the dependencies back one layer can at most double the number of predecessors.",
      "\\(2^d\\)",
      "\\(d\\)",
      "Always \\(2\\)"
    ]
  },
  "di-circuits.legacy-5": {
    "source": [
      "무작위 제한을 이용한 회로 하계에서 기대하는 대조는?",
      "같은 제한 뒤 두 표현의 복잡도가 양립하지 않음을 이용한다.",
      "가정한 작은 회로는 단순해지고 목표 함수는 여전히 복잡하다",
      "작은 회로만 모든 입력을 보존한다",
      "제한이 회로의 게이트 수를 반드시 늘린다"
    ],
    "en": [
      "What contrast is sought in a circuit lower bound based on random restrictions?",
      "After applying the same restriction, the complexity of the simplified circuit is incompatible with that of the target function.",
      "The purported small circuit simplifies, but the target function remains complex.",
      "Only a small circuit preserves every input.",
      "A restriction necessarily increases the number of gates."
    ]
  },
  "di-color.legacy-1": {
    "source": [
      "길이가 5인 사이클의 꼭짓점 색칠수는?",
      "홀수 사이클은 2색이 불가능하고 세 번째 색 하나로 마무리할 수 있다.",
      "3",
      "2",
      "5"
    ],
    "en": [
      "What is the chromatic number of a cycle of length \\(5\\)?",
      "An odd cycle cannot be colored with two colors, but using a third color on one vertex suffices.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(5\\)"
    ]
  },
  "di-color.legacy-2": {
    "source": [
      "클릭 크기가 4인 그래프의 꼭짓점 색칠수에 대한 결론은?",
      "클릭의 네 정점은 모든 쌍이 인접하므로 다른 색이어야 한다.",
      "적어도 4다",
      "정확히 4다",
      "많아야 4다"
    ],
    "en": [
      "A graph contains a clique of size \\(4\\). What follows about its chromatic number?",
      "The four vertices of the clique are pairwise adjacent, so they need different colors.",
      "It is at least \\(4\\).",
      "It is exactly \\(4\\).",
      "It is at most \\(4\\)."
    ]
  },
  "di-color.legacy-3": {
    "source": [
      "변이 하나 이상 있는 이분 그래프의 꼭짓점 색칠수는?",
      "두 부분에 서로 다른 색을 쓰면 되고 변 때문에 하나로는 안 된다.",
      "2",
      "1",
      "분할 집합 크기의 합"
    ],
    "en": [
      "What is the chromatic number of a bipartite graph with at least one edge?",
      "Use one color for each part. A single edge rules out a one-coloring.",
      "\\(2\\)",
      "\\(1\\)",
      "The sum of the sizes of its two parts"
    ]
  },
  "di-color.legacy-4": {
    "source": [
      "최대 차수 Δ인 단순 그래프를 순서대로 탐욕 색칠할 때 보장되는 색 수의 상한은?",
      "이미 색칠한 이웃이 Δ개 이하여서 Δ+1색 중 하나가 남는다.",
      "Δ+1",
      "항상 Δ",
      "항상 2"
    ],
    "en": [
      "What upper bound on the number of colors is guaranteed by greedy vertex coloring of a simple graph with maximum degree \\(\\Delta\\)?",
      "At most \\(\\Delta\\) neighbors have already been colored, so at least one of \\(\\Delta+1\\) colors remains available.",
      "\\(\\Delta+1\\)",
      "Always \\(\\Delta\\)",
      "Always \\(2\\)"
    ]
  },
  "di-color.legacy-5": {
    "source": [
      "평면 지도에서 변을 공유하는 두 지역만 다른 색을 요구한다. 이를 어떤 그래프로 바꾸는가?",
      "서로 다른 색을 써야 하는 두 지역 쌍만 인접하게 만든다.",
      "지역을 정점, 공유 경계를 변으로 둔 인접 그래프",
      "꼭짓점만 한 점에서 만나도 무조건 변으로 잇는 그래프",
      "모든 지역 쌍을 잇는 완전그래프"
    ],
    "en": [
      "A planar map requires different colors only for regions that share a boundary segment. Which graph models the problem?",
      "Join exactly those pairs of regions that must get different colors.",
      "The graph with regions as vertices and shared boundary segments defining adjacency",
      "The graph that also joins regions touching only at a point",
      "The complete graph on the regions"
    ]
  },
  "di-concentration.legacy-1": {
    "source": [
      "마팅게일 Mₖ의 과거 정보 Fₖ에 대한 조건은?",
      "현재까지 알 때 다음 값의 조건부 평균이 현재 값이다.",
      "E[Mₖ₊₁ ∣ Fₖ]=Mₖ",
      "Mₖ₊₁=Mₖ가 항상 성립",
      "Mₖ₊₁≥Mₖ가 항상 성립"
    ],
    "en": [
      "What condition does a martingale \\(M_k\\) satisfy with respect to its past information \\(\\mathcal F_k\\)?",
      "Given the information so far, the conditional mean of the next value is the current value.",
      "\\(\\mathbb E[M_{k+1}\\mid\\mathcal F_k]=M_k\\)",
      "\\(M_{k+1}=M_k\\) always.",
      "\\(M_{k+1}\\ge M_k\\) always."
    ]
  },
  "di-concentration.legacy-2": {
    "source": [
      "독립 입력 변수를 하나씩 공개하는 Doob 마팅게일에서 k번째 값은?",
      "예측값을 갱신하면 탑 성질 때문에 마팅게일이 된다.",
      "최종 변수의 첫 k개 입력에 대한 조건부 기댓값",
      "첫 k개 입력의 최댓값",
      "미공개 변수 수"
    ],
    "en": [
      "In a Doob martingale formed by revealing independent inputs one at a time, what is the value at step \\(k\\)?",
      "Updating the prediction produces a martingale by the tower property.",
      "The conditional expectation of the final random variable given the first \\(k\\) inputs",
      "The maximum of the first \\(k\\) inputs",
      "The number of unrevealed inputs"
    ]
  },
  "di-concentration.legacy-3": {
    "source": [
      "아주마 부등식에서 증분 절댓값 상한이 cᵢ일 때 한쪽 꼬리의 지수 분모는?",
      "표준 상한은 exp(−t²/(2Σcᵢ²))이다.",
      "2Σcᵢ²",
      "2(Σcᵢ)²",
      "Σ1/cᵢ"
    ],
    "en": [
      "In Azuma's inequality, the absolute increments are bounded by \\(c_i\\). What is the denominator in the exponent of the one-sided tail bound?",
      "The standard bound is \\(\\exp(-t^2/(2\\sum_i c_i^2))\\).",
      "\\(2\\sum_i c_i^2\\)",
      "\\(2(\\sum_i c_i)^2\\)",
      "\\(\\sum_i 1/c_i\\)"
    ]
  },
  "di-concentration.legacy-4": {
    "source": [
      "독립 n비트의 합에서 비트 한 개만 바꿨을 때 합 변화의 최대 절댓값은?",
      "한 좌표의 0과 1 사이 차이는 1이다.",
      "1",
      "n",
      "2"
    ],
    "en": [
      "How much can the sum of \\(n\\) independent bits change in absolute value if you change just one bit?",
      "On one coordinate, the difference between \\(0\\) and \\(1\\) is \\(1\\).",
      "\\(1\\)",
      "\\(n\\)",
      "\\(2\\)"
    ]
  },
  "di-concentration.legacy-5": {
    "source": [
      "독립 변수를 하나씩 드러내며 모든 증분 절댓값이 1 이하이다. 길이 n에서 아주마의 자연스러운 변동 척도는?",
      "제곱 상한의 합이 n이어서 꼬리 지수는 t²/n에 비례한다.",
      "√n",
      "n²",
      "1/n"
    ],
    "en": [
      "Reveal independent variables one at a time, with martingale increments bounded by \\(1\\) in absolute value. What is the natural fluctuation scale in Azuma's inequality after \\(n\\) steps?",
      "The squared bounds sum to \\(n\\), so the magnitude of the tail exponent scales as \\(t^2/n\\).",
      "\\(\\sqrt n\\)",
      "\\(n^2\\)",
      "\\(1/n\\)"
    ]
  },
  "di-connected.legacy-1": {
    "source": [
      "정점 u와 v 사이에 보행이 있을 때 단순 경로도 찾을 수 있는 이유는?",
      "유한 보행에서 반복을 없애도 양 끝은 유지된다.",
      "반복된 정점 사이의 닫힌 부분을 차례로 지울 수 있다",
      "모든 보행이 단순 경로다",
      "변을 반드시 새로 추가해야 한다"
    ],
    "en": [
      "If there is a walk from \\(u\\) to \\(v\\), why is there also a simple path?",
      "Removing repetitions from a finite walk preserves its endpoints.",
      "Delete closed sections of the walk between repeated vertices.",
      "Every walk is a simple path.",
      "New edges must be added."
    ]
  },
  "di-connected.legacy-2": {
    "source": [
      "연결 성분 4개가 있는 무향 그래프에 변 하나를 추가했다. 가능한 최소 성분 수는?",
      "서로 다른 두 성분을 잇는 변 한 개는 그 둘만 합친다.",
      "3",
      "2",
      "1"
    ],
    "en": [
      "What is the smallest possible number of components after adding one edge to an undirected graph with four components?",
      "An edge joining different components merges only those two.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(1\\)"
    ]
  },
  "di-connected.legacy-3": {
    "source": [
      "n개 정점의 서로 다른 모든 쌍 사이에 경로가 존재한다. 이 그래프가 가지는 신장 트리 수에 대한 결론은?",
      "연결 그래프의 사이클에서 변을 하나씩 빼 연결인 채 트리에 도달한다.",
      "적어도 하나다",
      "정확히 하나다",
      "항상 n개다"
    ],
    "en": [
      "In an \\(n\\)-vertex graph there is a path between each distinct pair of vertices. What follows about its spanning trees?",
      "Repeatedly deleting an edge from a cycle preserves connectivity and eventually leaves a tree.",
      "It has at least one.",
      "It has exactly one.",
      "It always has \\(n\\)."
    ]
  },
  "di-connected.legacy-4": {
    "source": [
      "모든 정점에서 v까지의 거리가 정의된 연결 무향 그래프에서 d(u,w)≤d(u,v)+d(v,w)가 성립하는 이유는?",
      "가장 짧은 길이는 그 보행의 길이보다 클 수 없다.",
      "두 최단 경로를 이어 u-w 보행을 만든다",
      "모든 최단 경로가 v를 지난다",
      "그래프는 항상 트리다"
    ],
    "en": [
      "Why does \\(d(u,w)\\le d(u,v)+d(v,w)\\) hold in a connected undirected graph?",
      "The shortest distance cannot exceed the length of that walk.",
      "Concatenating two shortest paths gives a walk from \\(u\\) to \\(w\\).",
      "All shortest paths pass through \\(v\\).",
      "The graph is always a tree."
    ]
  },
  "di-connected.legacy-5": {
    "source": [
      "한 정점에서 BFS로 도달한 집합이 전체가 아니다. 무향 그래프에서 이 집합은?",
      "도달 가능한 정점끼리는 시작 정점을 경유해 연결되고 밖으로 나가는 변은 없다.",
      "시작 정점의 연결 성분",
      "반드시 클릭",
      "모든 고립 정점의 집합"
    ],
    "en": [
      "BFS from one vertex of an undirected graph does not reach the whole graph. What is the set it reaches?",
      "Reached vertices are linked through the start, and no edge leads from the set to a vertex outside it.",
      "The component of the starting vertex",
      "Necessarily a clique",
      "The set of all isolated vertices"
    ]
  },
  "di-connectivity.legacy-1": {
    "source": [
      "연결 그래프에서 정점 하나를 지우고 그에 닿은 변도 지웠더니 성분 수가 증가했다. 그 정점은?",
      "절단점의 정의가 정점 제거 후 연결 성분의 증가다.",
      "절단점",
      "단말점",
      "고립점"
    ],
    "en": [
      "Deleting a vertex and all its incident edges from a connected graph increases the number of components. What is this vertex called?",
      "A cut vertex is one whose removal increases the number of connected components.",
      "A cut vertex",
      "A leaf",
      "An isolated vertex"
    ]
  },
  "di-connectivity.legacy-2": {
    "source": [
      "완전그래프 K₅의 꼭짓점 연결도는?",
      "완전그래프 Kₙ의 연결도는 n−1이며 여기서는 4다.",
      "4",
      "5",
      "3"
    ],
    "en": [
      "What is the vertex connectivity of \\(K_5\\)?",
      "The vertex connectivity of the complete graph \\(K_n\\) is \\(n-1\\).",
      "\\(4\\)",
      "\\(5\\)",
      "\\(3\\)"
    ]
  },
  "di-connectivity.legacy-3": {
    "source": [
      "두 비인접 정점 사이 내부 정점이 서로 겹치지 않는 경로가 3개 있다. 두 정점을 분리하려면 내부 정점을 최소 몇 개 이상 지워야 하는가?",
      "세 경로마다 서로 다른 내부 정점을 적어도 하나 지워야 한다.",
      "3",
      "2",
      "1"
    ],
    "en": [
      "There are three internally vertex-disjoint paths between two nonadjacent vertices. What lower bound does this give on the number of internal vertices you must delete to separate the endpoints?",
      "At least one internal vertex must be deleted from each of the three paths, and these vertices are distinct.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(1\\)"
    ]
  },
  "di-connectivity.legacy-4": {
    "source": [
      "사이클 C₆의 변 연결도는?",
      "한 변을 제거해도 경로로 연결되며 인접한 두 변을 제거하면 한 정점이 고립된다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "What is the edge connectivity of the cycle \\(C_6\\)?",
      "Removing one edge leaves a connected path. Removing two adjacent edges isolates a vertex.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ]
  },
  "di-connectivity.legacy-5": {
    "source": [
      "무향 연결 그래프에서 한 변이 다리일 필요충분조건은?",
      "대체 경로가 있으면 그 변과 함께 사이클이 생긴다.",
      "그 변을 포함하는 사이클이 없다",
      "양 끝점 차수가 같다",
      "변 수가 홀수다"
    ],
    "en": [
      "What is the necessary and sufficient condition for an edge in a connected undirected graph to be a bridge?",
      "An alternative path between the endpoints forms a cycle together with the edge.",
      "No cycle contains the edge.",
      "Its endpoints have the same degree.",
      "The number of edges is odd."
    ]
  },
  "di-correlation.legacy-1": {
    "source": [
      "독립 베르누이 곱공간의 두 증가 사건 A,B에 대해 해리스 부등식은?",
      "좌표를 올리면 둘 다 더 잘 성립해 양의 상관 부등식이 성립한다.",
      "P(A∩B)≥P(A)P(B)",
      "P(A∩B)≤P(A)P(B)만 성립",
      "항상 등호"
    ],
    "en": [
      "What does Harris's inequality say for two increasing events \\(A,B\\) in an independent Bernoulli product space?",
      "Increasing a coordinate preserves either event once it holds; Harris's inequality gives nonnegative correlation.",
      "\\(\\Pr(A\\cap B)\\ge\\Pr(A)\\Pr(B)\\)",
      "Only \\(\\Pr(A\\cap B)\\le\\Pr(A)\\Pr(B)\\) holds.",
      "Equality always holds."
    ]
  },
  "di-correlation.legacy-2": {
    "source": [
      "변의 포함을 0에서 1로 바꾸는 그래프 공간에서 증가 사건은?",
      "변을 추가해도 기존 경로가 사라지지 않는다.",
      "두 지정 정점이 연결되어 있다",
      "고립 정점이 적어도 하나 있다",
      "정확히 변이 두 개다"
    ],
    "en": [
      "Which graph event is increasing under edge addition?",
      "Adding edges cannot destroy a path that already exists.",
      "Two specified vertices are connected.",
      "There is at least one isolated vertex.",
      "There are exactly two edges."
    ]
  },
  "di-correlation.legacy-3": {
    "source": [
      "독립 Bernoulli 곱공간에서 증가 사건 A와 감소 사건 D에 대해 어느 부등식이 성립하는가?",
      "D의 여사건은 증가 사건이므로 양의 상관 부등식에서 뺀다.",
      "P(A∩D)≤P(A)P(D)",
      "P(A∩D)≥max(P(A),P(D))",
      "P(A∩D)=1"
    ],
    "en": [
      "In an independent Bernoulli product space, \\(A\\) is increasing and \\(D\\) is decreasing. Which inequality holds?",
      "The complement of \\(D\\) is increasing, so apply positive correlation to \\(A\\) and that complement, then subtract.",
      "\\(\\Pr(A\\cap D)\\le\\Pr(A)\\Pr(D)\\)",
      "\\(\\Pr(A\\cap D)\\ge\\max(\\Pr(A),\\Pr(D))\\)",
      "\\(\\Pr(A\\cap D)=1\\)"
    ]
  },
  "di-correlation.legacy-4": {
    "source": [
      "공정한 독립 두 비트에서 A는 첫 비트가 1, B는 적어도 하나가 1이다. P(A∩B)는?",
      "A⊆B라서 교집합은 A이며 독립을 가정한 곱 3/8보다 크다.",
      "1/2",
      "3/8",
      "1/4"
    ],
    "en": [
      "For two independent fair bits, let \\(A\\) be the event that the first bit is \\(1\\) and \\(B\\) the event that at least one bit is \\(1\\). What is \\(\\Pr(A\\cap B)\\)?",
      "Since \\(A\\subseteq B\\), the intersection is \\(A\\); its probability exceeds the product \\(3/8\\).",
      "\\(\\frac12\\)",
      "\\(\\frac38\\)",
      "\\(\\frac14\\)"
    ]
  },
  "di-correlation.legacy-5": {
    "source": [
      "분배 격자에서 FKG의 격자 조건에 해당하는 것은?",
      "무게의 로그 초모듈러성이 증가 함수의 양의 상관을 보장한다.",
      "μ(x∨y)μ(x∧y)≥μ(x)μ(y)",
      "μ(x∨y)=0",
      "μ(x∧y)≥1"
    ],
    "en": [
      "What is the FKG lattice condition for a weight \\(\\mu\\) on a distributive lattice?",
      "This log-supermodularity condition gives nonnegative correlation for increasing functions.",
      "\\(\\mu(x\\vee y)\\mu(x\\wedge y)\\ge\\mu(x)\\mu(y)\\)",
      "\\(\\mu(x\\vee y)=0\\)",
      "\\(\\mu(x\\wedge y)\\ge1\\)"
    ]
  },
  "di-derandom.legacy-1": {
    "source": [
      "조건부 기댓값 방법으로 목적함수를 최대화할 때 다음 비트는 어떻게 고르는가?",
      "현재 평균이 두 자식 평균의 가중평균이라 적어도 하나는 그 이상이다.",
      "현재 조건부 평균 이상인 자식 분기를 선택",
      "무조건 0을 선택",
      "조건부 평균보다 작은 분기만 선택"
    ],
    "en": [
      "How do you choose the next bit when maximizing an objective by the method of conditional expectations?",
      "The current value is a weighted average of the two branch values, so at least one is no smaller.",
      "Choose a branch whose conditional expectation is at least the current one.",
      "Always choose \\(0\\).",
      "Choose only branches with smaller conditional expectation."
    ]
  },
  "di-derandom.legacy-2": {
    "source": [
      "무작위 절단에서 변 수의 절반을 얻는 기대값 증명을 결정적으로 바꾸려 한다. 새 정점의 색 선택 기준은?",
      "조건부 목적값을 유지하면 모든 색을 정한 뒤에도 초기 평균 이상이다.",
      "기대 절단 크기가 줄지 않는 색",
      "이미 칠한 첫 정점과 같은 색",
      "항상 빨강"
    ],
    "en": [
      "A random cut crosses half the edges on average. To derandomize the proof, how should you color the next vertex?",
      "Preserving the conditional objective ensures that the final cut is at least as large as the initial expectation.",
      "Choose a color that does not decrease the conditional expected cut size.",
      "Use the color of the first vertex colored.",
      "Always choose red."
    ]
  },
  "di-derandom.legacy-3": {
    "source": [
      "비음수 실패 개수의 초기 조건부 기댓값이 0.8이고 매 선택마다 늘지 않는다. 선택을 마친 실패 개수는?",
      "최종 조건부 평균은 실제 정수값과 같아서 1보다 작다.",
      "0",
      "1",
      "0.8"
    ],
    "en": [
      "The initial expected number of failures is \\(0.8\\), and each choice leaves the conditional expectation no larger. How many failures are there once all choices are fixed?",
      "The final conditional expectation equals the actual count, an integer less than one.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(0.8\\)"
    ]
  },
  "di-derandom.legacy-4": {
    "source": [
      "결정적 다항 시간 알고리즘을 얻으려면 조건부 평균 비교에 어떤 계산 조건이 필요한가?",
      "존재 증명과 달리 각 선택을 실제로 할 수 있어야 한다.",
      "각 분기에서 효율적으로 계산하거나 보수적 추정량을 갱신할 수 있어야 한다",
      "분기가 반드시 한 개뿐이어야 한다",
      "조건부 평균이 항상 정수여야 한다"
    ],
    "en": [
      "What computational condition on the branch comparisons is needed for a polynomial-time deterministic algorithm?",
      "Unlike an existence proof, an algorithm must carry out each choice efficiently.",
      "The conditional expectation can be computed efficiently for each branch, or an appropriate conservative estimator can be updated efficiently.",
      "There must be only one branch.",
      "The conditional expectation must always be an integer."
    ]
  },
  "di-derandom.legacy-5": {
    "source": [
      "유한 표본공간 전체가 다항 크기이고 각 결과의 목적값을 다항 시간에 구한다. 평균 이상의 해를 찾는 방법은?",
      "최댓값은 평균 이상이며 전체 조사도 다항 시간이다.",
      "모든 결과를 조사해 최댓값을 선택",
      "기댓값을 반올림해 해로 출력",
      "전혀 불가능"
    ],
    "en": [
      "A finite sample space has polynomial size, and each outcome's objective can be evaluated in polynomial time. How can we find an outcome whose value is at least the mean?",
      "The maximum is at least the average, and exhaustive search takes polynomial time here.",
      "Evaluate every outcome and choose a maximizer.",
      "Round the mean and return that as an outcome.",
      "It is impossible."
    ]
  },
  "di-discrepancy.legacy-1": {
    "source": [
      "집합 S에서 +1이 6개, −1이 4개일 때 S의 절댓값 불일치는?",
      "색의 합 6−4의 절댓값이다.",
      "2",
      "10",
      "4"
    ],
    "en": [
      "A set \\(S\\) has six elements colored \\(+1\\) and four colored \\(-1\\). What is its absolute discrepancy?",
      "It is the absolute value of the color sum \\(6-4\\).",
      "\\(2\\)",
      "\\(10\\)",
      "\\(4\\)"
    ]
  },
  "di-discrepancy.legacy-2": {
    "source": [
      "세 원소 집합을 ±1로 칠할 때 그 집합에서 가능한 최소 절댓값 불일치는?",
      "홀수 개의 홀수 합은 홀수이고 두 색을 2대1로 나누면 1이다.",
      "1",
      "0",
      "2"
    ],
    "en": [
      "For a three-element set colored with \\(\\pm1\\), what is the smallest possible absolute discrepancy?",
      "A sum of three odd numbers is odd, and a two-to-one split gives absolute value \\(1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(2\\)"
    ]
  },
  "di-discrepancy.legacy-3": {
    "source": [
      "집합족의 불일치를 정의할 때 최적화 순서는?",
      "하나의 색칠로 최악의 집합 오차를 작게 만든다.",
      "색칠에 대해 최소, 각 색칠에서는 집합에 대해 최대",
      "색칠과 집합 모두 최소",
      "집합 개수만 최대"
    ],
    "en": [
      "In which order is the discrepancy of a set family optimized?",
      "Choose one coloring to make the worst imbalance over the sets as small as possible.",
      "Minimize over colorings the maximum over sets for each coloring.",
      "Minimize over both colorings and sets.",
      "Maximize only the number of sets."
    ]
  },
  "di-discrepancy.legacy-4": {
    "source": [
      "독립 공정 ±1 색을 붙인 k개 원소의 색 합의 분산은?",
      "각 항은 평균 0, 분산 1이고 서로 독립이다.",
      "k",
      "k²",
      "0"
    ],
    "en": [
      "What is the variance of the color sum of \\(k\\) independent fair \\(\\pm1\\) colors?",
      "Each independent term has mean zero and variance one.",
      "\\(k\\)",
      "\\(k^2\\)",
      "\\(0\\)"
    ]
  },
  "di-discrepancy.legacy-5": {
    "source": [
      "행은 집합, 열은 원소인 발생행렬 A에서 색 벡터 χ의 집합별 합을 담는 것은?",
      "각 행과 색 벡터의 내적이 해당 집합의 불균형이다.",
      "Aχ",
      "A의 행렬식",
      "χ의 원소 개수"
    ],
    "en": [
      "In an incidence matrix \\(A\\) with rows indexed by sets and columns by elements, what gives the per-set sums of a coloring vector \\(\\chi\\)?",
      "The dot product of each row with \\(\\chi\\) is the signed imbalance of that set.",
      "\\(A\\chi\\)",
      "The determinant of \\(A\\)",
      "The number of entries of \\(\\chi\\)"
    ]
  },
  "di-edge-color.legacy-1": {
    "source": [
      "비징 정리에 따르면 단순 그래프의 변 색칠수 χ′가 가질 수 있는 값은?",
      "최대 차수 Δ는 하한이고 Δ+1이 상한이다.",
      "Δ 또는 Δ+1",
      "1 또는 2",
      "Δ−1 또는 Δ"
    ],
    "en": [
      "According to Vizing's theorem, what values can the edge chromatic number \\(\\chi'\\) of a simple graph take?",
      "The maximum degree \\(\\Delta\\) is a lower bound and \\(\\Delta+1\\) is an upper bound.",
      "\\(\\Delta\\) or \\(\\Delta+1\\)",
      "\\(1\\) or \\(2\\)",
      "\\(\\Delta-1\\) or \\(\\Delta\\)"
    ]
  },
  "di-edge-color.legacy-2": {
    "source": [
      "완전이분그래프 K₃,₄의 변 색칠수는?",
      "이분 그래프의 변 색칠수는 최대 차수와 같다.",
      "4",
      "3",
      "7"
    ],
    "en": [
      "What is the edge chromatic number of \\(K_{3,4}\\)?",
      "The edge chromatic number of a bipartite graph equals its maximum degree.",
      "\\(4\\)",
      "\\(3\\)",
      "\\(7\\)"
    ]
  },
  "di-edge-color.legacy-3": {
    "source": [
      "홀수 사이클 C₅의 변을 제대로 칠하는 데 필요한 최소 색 수는?",
      "두 색을 번갈아 쓰면 마지막 충돌이 생기며 세 번째 색 하나로 고친다.",
      "3",
      "2",
      "5"
    ],
    "en": [
      "What is the minimum number of colors in a proper edge coloring of \\(C_5\\)?",
      "Alternating two colors leaves a conflict at the end, which a third color resolves.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(5\\)"
    ]
  },
  "di-edge-color.legacy-4": {
    "source": [
      "한 변 색칠에서 색 하나에 속한 변들의 집합은?",
      "끝점을 공유하는 변끼리는 같은 색을 쓸 수 없다.",
      "매칭",
      "클릭",
      "항상 신장 트리"
    ],
    "en": [
      "What is the set of edges with one fixed color in a proper edge coloring?",
      "Edges sharing an endpoint cannot have the same color.",
      "A matching",
      "A clique",
      "Always a spanning tree"
    ]
  },
  "di-edge-color.legacy-5": {
    "source": [
      "완전그래프 K₅에 네 색만 써서 변을 칠할 수 없는 이유는?",
      "매칭 하나는 정점 5개 중 최대 네 개를 두 쌍으로 덮는다.",
      "색마다 최대 2변이어서 10변을 덮을 수 없다",
      "K₅의 최대 차수가 5라서",
      "모든 변 쌍이 한 정점에서 만나서"
    ],
    "en": [
      "Why can't \\(K_5\\) be edge-colored with four colors?",
      "A matching pairs at most four of the five vertices, making at most two pairs.",
      "Each color covers at most two edges, so four colors cannot cover all ten edges.",
      "The maximum degree of \\(K_5\\) is five.",
      "Every pair of edges has a common endpoint."
    ]
  },
  "di-edges.legacy-1": {
    "source": [
      "짝수 사이클 C₆의 변 색칠수는?",
      "두 색을 번갈아 칠하면 끝에서도 충돌하지 않으며 인접 변 때문에 하나로는 안 된다.",
      "2",
      "3",
      "6"
    ],
    "en": [
      "What is the edge chromatic number of the even cycle \\(C_6\\)?",
      "Alternating two colors works around the entire cycle, and one color cannot handle adjacent edges.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(6\\)"
    ]
  },
  "di-edges.legacy-2": {
    "source": [
      "단순 그래프의 최대 차수가 Δ일 때 변 색칠수의 하한은?",
      "한 정점에 닿는 Δ개 변은 모두 서로 다른 색이어야 한다.",
      "Δ",
      "항상 Δ+1",
      "정점 수"
    ],
    "en": [
      "What lower bound does the maximum degree \\(\\Delta\\) give for the edge chromatic number of a simple graph?",
      "The \\(\\Delta\\) edges incident to a vertex of maximum degree all need different colors.",
      "\\(\\Delta\\)",
      "Always \\(\\Delta+1\\)",
      "The number of vertices"
    ]
  },
  "di-edges.legacy-3": {
    "source": [
      "K₅에서 해밀턴 사이클은 방향과 시작점을 무시하면 몇 개인가?",
      "한 정점을 고정한 나머지 4!개 순환 배열을 역방향 중복 때문에 2로 나눈다.",
      "12",
      "24",
      "60"
    ],
    "en": [
      "How many Hamiltonian cycles does \\(K_5\\) have if direction and starting point are ignored?",
      "Fix the starting vertex. There are \\(4!\\) orders of the others, and reversal counts each cycle twice.",
      "\\(12\\)",
      "\\(24\\)",
      "\\(60\\)"
    ]
  },
  "di-edges.legacy-4": {
    "source": [
      "정점 수가 3 이상인 그래프에 다리가 있다. 해밀턴 사이클이 불가능한 이유는?",
      "다리 제거로 생기는 두 부분 사이를 한 사이클이 한 번만 건널 수 없다.",
      "양쪽을 오가려면 다리 외에 다른 통로가 필요하다",
      "다리의 양 끝은 항상 차수가 1이다",
      "해밀턴 사이클은 모든 변을 사용한다"
    ],
    "en": [
      "A graph with at least three vertices has a bridge. Why can it have no Hamiltonian cycle?",
      "A cycle cannot cross the cut formed by deleting the bridge exactly once.",
      "A cycle visiting both sides needs a second edge between them.",
      "The endpoints of the bridge always have degree \\(1\\).",
      "A Hamiltonian cycle uses every edge."
    ]
  },
  "di-edges.legacy-5": {
    "source": [
      "단순 그래프 G의 변 색칠은 어떤 그래프의 정점 색칠과 같은가?",
      "L(G)의 정점은 G의 변이고 끝점을 공유하는 두 변이 인접한다.",
      "선 그래프 L(G)",
      "여그래프",
      "정점 집합이 같은 완전그래프"
    ],
    "en": [
      "Edge coloring a simple graph \\(G\\) is equivalent to vertex coloring which graph?",
      "The vertices of \\(L(G)\\) are the edges of \\(G\\), and two are adjacent if their edges share an endpoint.",
      "The line graph \\(L(G)\\)",
      "The complement of \\(G\\)",
      "The complete graph on the same vertices"
    ]
  },
  "di-electrical.legacy-1": {
    "source": [
      "단위 저항 두 개를 직렬로 연결하면 유효 저항은?",
      "같은 전류가 흐르고 두 전압 강하가 더해진다.",
      "2",
      "1/2",
      "1"
    ],
    "en": [
      "What is the effective resistance of two unit resistors in series?",
      "The current is the same in both, and their voltage drops add.",
      "\\(2\\)",
      "\\(\\frac12\\)",
      "\\(1\\)"
    ]
  },
  "di-electrical.legacy-2": {
    "source": [
      "1Ω과 2Ω을 병렬로 연결했을 때 유효 저항은?",
      "전도도의 합은 1+1/2=3/2 S다.",
      "2/3Ω",
      "3Ω",
      "3/2Ω"
    ],
    "en": [
      "What is the effective resistance of a \\(1\\,\\Omega\\) resistor and a \\(2\\,\\Omega\\) resistor in parallel?",
      "The conductances add to \\(1+\\frac12=\\frac32\\,\\mathrm{S}\\).",
      "\\(\\frac23\\,\\Omega\\)",
      "\\(3\\,\\Omega\\)",
      "\\(\\frac32\\,\\Omega\\)"
    ]
  },
  "di-electrical.legacy-3": {
    "source": [
      "전원이 없는 내부 정점의 전위는 단위 저항 회로망에서 무엇과 같은가?",
      "키르히호프 전류 법칙과 옴의 법칙을 결합한다.",
      "이웃 전위의 산술평균",
      "이웃 전위의 합",
      "항상 0"
    ],
    "en": [
      "In a unit-resistance network, what is the potential at an interior vertex with no source or sink?",
      "Combine Kirchhoff's current law with Ohm's law.",
      "The arithmetic mean of its neighbors' potentials",
      "The sum of its neighbors' potentials",
      "Always zero"
    ]
  },
  "di-electrical.legacy-4": {
    "source": [
      "단위 저항 삼각형에서 두 꼭짓점 사이 유효 저항은?",
      "직접 경로 1Ω과 나머지 두 변의 직렬 경로 2Ω이 병렬이다.",
      "2/3Ω",
      "1Ω",
      "1/3Ω"
    ],
    "en": [
      "In a triangle with unit resistance on each edge, what is the effective resistance between two vertices?",
      "The direct \\(1\\,\\Omega\\) edge is in parallel with a \\(2\\,\\Omega\\) path using the other edges in series.",
      "\\(\\frac23\\,\\Omega\\)",
      "\\(1\\,\\Omega\\)",
      "\\(\\frac13\\,\\Omega\\)"
    ]
  },
  "di-electrical.legacy-5": {
    "source": [
      "같은 단자 사이에 양의 전도도를 가진 변을 추가할 때 유효 저항은?",
      "레일리 단조성 또는 단위 전류 에너지의 최소화로 설명한다.",
      "증가할 수 없다",
      "항상 증가한다",
      "반드시 0이 된다"
    ],
    "en": [
      "How does adding an edge of positive conductance affect the effective resistance between fixed terminals?",
      "This is Rayleigh monotonicity; it also follows by minimizing the energy of a unit flow.",
      "It cannot increase.",
      "It always increases.",
      "It must become zero."
    ]
  },
  "di-entropy.legacy-1": {
    "source": [
      "공정한 네 값 중 하나를 내는 변수의 샤논 엔트로피는? 로그 밑은 2다.",
      "균등 N값의 엔트로피는 log₂N이다.",
      "2비트",
      "4비트",
      "1비트"
    ],
    "en": [
      "What is the base-two Shannon entropy of a variable uniformly distributed on four outcomes?",
      "A uniform variable on \\(N\\) outcomes has entropy \\(\\log_2 N\\).",
      "\\(2\\) bits",
      "\\(4\\) bits",
      "\\(1\\) bit"
    ]
  },
  "di-entropy.legacy-2": {
    "source": [
      "이산 확률변수 X,Y가 독립일 때 H(X,Y)는?",
      "결합 확률이 곱이어서 음의 로그가 합이 된다.",
      "H(X)+H(Y)",
      "H(X)H(Y)",
      "max(H(X),H(Y))"
    ],
    "en": [
      "For independent discrete random variables \\(X\\) and \\(Y\\), what is \\(H(X,Y)\\)?",
      "The joint probability factors, so the negative log of the joint probability is a sum.",
      "\\(H(X)+H(Y)\\)",
      "\\(H(X)H(Y)\\)",
      "\\(\\max(H(X),H(Y))\\)"
    ]
  },
  "di-entropy.legacy-3": {
    "source": [
      "이진 접두 부호의 길이가 1,2,2일 때 크라프트 합은?",
      "2⁻¹+2⁻²+2⁻²=1이다.",
      "1",
      "3/2",
      "3/4"
    ],
    "en": [
      "What is the Kraft sum for a binary prefix code with codeword lengths \\(1,2,2\\)?",
      "\\(2^{-1}+2^{-2}+2^{-2}=1\\).",
      "\\(1\\)",
      "\\(\\frac32\\)",
      "\\(\\frac34\\)"
    ]
  },
  "di-entropy.legacy-4": {
    "source": [
      "엔트로피 연쇄 법칙에서 H(X,Y)−H(X)는?",
      "X를 알고 난 뒤 추가로 필요한 Y의 평균 정보량이다.",
      "H(Y ∣ X)",
      "H(X ∣ Y)",
      "항상 0"
    ],
    "en": [
      "By the entropy chain rule, what is \\(H(X,Y)-H(X)\\)?",
      "It is the average additional information needed about \\(Y\\) after learning \\(X\\).",
      "\\(H(Y\\mid X)\\)",
      "\\(H(X\\mid Y)\\)",
      "Always \\(0\\)"
    ]
  },
  "di-entropy.legacy-5": {
    "source": [
      "균등한 숨은 값이 8가지인 스무고개에서 예/아니오 질문의 최악 횟수 하한은?",
      "깊이 2의 이진 결정트리는 최대 4개 결말만 구별한다.",
      "3",
      "2",
      "8"
    ],
    "en": [
      "Eight equally likely hidden values are possible. What lower bound holds for the worst-case number of yes-or-no questions needed to identify the value?",
      "A binary decision tree of depth two can distinguish at most four outcomes.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(8\\)"
    ]
  },
  "di-enumeration.legacy-1": {
    "source": [
      "순열 3,1,4,2의 역전쌍은 몇 개인가?",
      "값 쌍 (3,1),(3,2),(4,2)에서 앞의 값이 더 크다.",
      "3",
      "4",
      "2"
    ],
    "en": [
      "How many inversions does the permutation \\(3,1,4,2\\) have?",
      "The value pairs \\((3,1),(3,2),(4,2)\\) have the larger value first.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(2\\)"
    ]
  },
  "di-enumeration.legacy-2": {
    "source": [
      "균등 순열의 역전 수 기댓값은?",
      "각 위치 쌍이 역전일 확률이 절반이다.",
      "n(n−1)/4",
      "n(n−1)/2",
      "n/2"
    ],
    "en": [
      "What is the expected number of inversions of a uniform random permutation of \\(n\\) elements?",
      "Each pair of positions has probability \\(1/2\\) of forming an inversion.",
      "\\(n(n-1)/4\\)",
      "\\(n(n-1)/2\\)",
      "\\(n/2\\)"
    ]
  },
  "di-enumeration.legacy-3": {
    "source": [
      "두 유한 집합 사이 전단사를 구성하면 어떤 등식이 증명되는가?",
      "일대일이며 빠짐없는 대응이 개수를 보존한다.",
      "두 집합의 원소 수가 같다",
      "두 집합이 같은 원소를 가진다",
      "두 집합 모두 순서가 있다"
    ],
    "en": [
      "What equality follows from constructing a bijection between two finite sets?",
      "A one-to-one and onto correspondence preserves the count.",
      "The sets have equal cardinality.",
      "The sets have the same elements.",
      "Both sets are ordered."
    ]
  },
  "di-enumeration.legacy-4": {
    "source": [
      "서로 다른 n개 대상 중 순서를 고려해 k개를 중복 없이 고르는 방법은?",
      "첫 선택부터 가능한 수를 n,n−1,…,n−k+1로 곱한다.",
      "n!/(n−k)!",
      "C(n,k)",
      "kⁿ"
    ],
    "en": [
      "How many ordered selections of \\(k\\) objects can be made from \\(n\\) distinct objects without repetition?",
      "Multiply the successive numbers of choices \\(n,n-1,\\ldots,n-k+1\\).",
      "\\(n!/(n-k)!\\)",
      "\\(\\binom nk\\)",
      "\\(k^n\\)"
    ]
  },
  "di-enumeration.legacy-5": {
    "source": [
      "순열 통계량 stat을 변수 q로 표시한 다항식 Σπ q^stat(π)의 qᵏ 계수는?",
      "동일한 차수의 항을 모으면 해당 통계값을 가진 객체들을 센다.",
      "통계값 k인 순열 수",
      "통계값의 평균",
      "모든 순열 수에 k를 곱한 값"
    ],
    "en": [
      "What is the coefficient of \\(q^k\\) in the polynomial \\(\\sum_\\pi q^{\\operatorname{stat}(\\pi)}\\) for a permutation statistic \\(\\operatorname{stat}\\)?",
      "Collecting terms of degree \\(k\\) counts the objects with that statistic value.",
      "The number of permutations whose statistic equals \\(k\\)",
      "The mean of the statistic",
      "\\(k\\) times the total number of permutations"
    ]
  },
  "di-epsilon-net.legacy-1": {
    "source": [
      "유한 확률공간에서 ε-그물이 모든 범위 R에 대해 해야 할 일은?",
      "무거운 범위를 빠뜨리지 않는 표본이다.",
      "측도 ε 이상인 모든 R을 적어도 한 번 만난다",
      "모든 R의 모든 원소를 담는다",
      "정확히 ε개의 점만 뽑는다"
    ],
    "en": [
      "What must an \\(\\varepsilon\\)-net do in a finite probability space with a family of ranges?",
      "The sample must hit every range with sufficiently large measure.",
      "Meet every range \\(R\\) of measure at least \\(\\varepsilon\\).",
      "Contain every element of every range \\(R\\).",
      "Contain exactly \\(\\varepsilon\\) points."
    ]
  },
  "di-epsilon-net.legacy-2": {
    "source": [
      "측도가 ε인 고정 범위를 독립 표본 m개가 모두 놓칠 확률은?",
      "각 표본이 밖에 있을 확률을 곱한다.",
      "(1−ε)ᵐ",
      "εᵐ",
      "1−(1−ε)ᵐ"
    ],
    "en": [
      "What is the probability that \\(m\\) independent draws all miss a fixed range of measure \\(\\varepsilon\\)?",
      "Multiply the probabilities that each draw lands outside the range.",
      "\\((1-\\varepsilon)^m\\)",
      "\\(\\varepsilon^m\\)",
      "\\(1-(1-\\varepsilon)^m\\)"
    ]
  },
  "di-epsilon-net.legacy-3": {
    "source": [
      "수직선 위의 모든 구간이 두 서로 다른 점을 산산이 나눌 수 있는 이유는?",
      "빈집합, 각 한 점, 두 점 모두를 각각 실현할 수 있다.",
      "각 부분집합을 어떤 구간과의 교집합으로 얻는다",
      "두 점 사이에 유한한 구간만 있다",
      "모든 구간이 두 점을 모두 담는다"
    ],
    "en": [
      "Why can the family of intervals on the real line shatter two distinct points?",
      "Intervals can select neither point, either point alone, or both.",
      "Every subset of the two points can be realized by intersecting them with an interval.",
      "There are only finitely many intervals between them.",
      "Every interval contains both points."
    ]
  },
  "di-epsilon-net.legacy-4": {
    "source": [
      "수직선 위 구간들의 VC 차원은?",
      "두 점은 분쇄할 수 있지만 세 점에서는 양 끝만 포함하는 구간이 없다.",
      "2",
      "3",
      "1"
    ],
    "en": [
      "What is the VC dimension of intervals on the real line?",
      "Intervals shatter two points, but cannot select only the two extreme points of any three-point set.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "di-epsilon-net.legacy-5": {
    "source": [
      "각각의 측도가 ε 이상인 범위 N개를 표본 m개로 맞히려 한다. 어떤 조건이면 가능한 표본이 존재하는가?",
      "범위 하나라도 놓칠 확률을 합집합 상계로 제한한다.",
      "N(1−ε)ᵐ<1",
      "Nε>1이면 무조건",
      "m<ε"
    ],
    "en": [
      "We want \\(m\\) samples that hit each of \\(N\\) ranges of measure at least \\(\\varepsilon\\). What suffices to guarantee such a sample exists?",
      "Use the union bound on the probability of missing at least one range.",
      "\\(N(1-\\varepsilon)^m<1\\)",
      "It always suffices that \\(N\\varepsilon>1\\).",
      "\\(m<\\varepsilon\\)"
    ]
  },
  "di-extremal.legacy-1": {
    "source": [
      "삼각형 없는 단순 그래프의 정점이 8개일 때 최대 변 수는?",
      "만텔 정리의 ⌊n²/4⌋를 균형 완전이분그래프가 달성한다.",
      "16",
      "24",
      "15"
    ],
    "en": [
      "What is the maximum number of edges in a triangle-free simple graph on eight vertices?",
      "By Mantel's theorem, a balanced complete bipartite graph attains \\(\\lfloor n^2/4\\rfloor\\).",
      "\\(16\\)",
      "\\(24\\)",
      "\\(15\\)"
    ]
  },
  "di-extremal.legacy-2": {
    "source": [
      "Kᵣ₊₁이 없는 n정점 그래프에서 최대 변 수를 달성하는 투란 그래프는?",
      "부분 안에는 변이 없고 서로 다른 부분은 모두 연결한다.",
      "부분의 크기 차이가 최대 1인 완전 r부 그래프",
      "r개의 같은 크기 클릭의 서로소 합",
      "항상 길이 n의 경로"
    ],
    "en": [
      "Which Turán graph maximizes the number of edges in a \\(K_{r+1}\\)-free graph on \\(n\\) vertices?",
      "There are no edges within a part, and all pairs in distinct parts are joined.",
      "The complete \\(r\\)-partite graph whose part sizes differ by at most one",
      "The disjoint union of \\(r\\) equal-sized cliques",
      "Always a path of length \\(n\\)"
    ]
  },
  "di-extremal.legacy-3": {
    "source": [
      "단순 그래프 G에서 안정집합은 여그래프에서 무엇인가?",
      "G에서 서로 인접하지 않던 각 정점 쌍이 여그래프에서는 인접한다.",
      "클릭",
      "신장 트리",
      "절단"
    ],
    "en": [
      "What does an independent set in a simple graph \\(G\\) become in its complement?",
      "Every pair that was nonadjacent in \\(G\\) becomes adjacent in the complement.",
      "A clique",
      "A spanning tree",
      "A cut"
    ]
  },
  "di-extremal.legacy-4": {
    "source": [
      "n정점 그래프의 독립수 α와 최소 정점 덮개 크기 τ의 관계는?",
      "독립집합의 여집합이 정점 덮개이고 역도 성립한다.",
      "α+τ=n",
      "ατ=n",
      "α=τ"
    ],
    "en": [
      "How are the independence number \\(\\alpha\\) and the minimum vertex cover size \\(\\tau\\) related in an \\(n\\)-vertex graph?",
      "The complement of an independent set is a vertex cover, and conversely.",
      "\\(\\alpha+\\tau=n\\)",
      "\\(\\alpha\\tau=n\\)",
      "\\(\\alpha=\\tau\\)"
    ]
  },
  "di-extremal.legacy-5": {
    "source": [
      "완전 3부 그래프 K₂,₃,₃의 최대 클릭 크기는?",
      "각 부분에서 최대 한 정점을 고르고 세 부분에서 하나씩 고를 수 있다.",
      "3",
      "5",
      "8"
    ],
    "en": [
      "What is the clique number of the complete tripartite graph \\(K_{2,3,3}\\)?",
      "A clique uses at most one vertex from each part, and choosing one from each works.",
      "\\(3\\)",
      "\\(5\\)",
      "\\(8\\)"
    ]
  },
  "di-first-moment.legacy-1": {
    "source": [
      "공정한 독립 두 색으로 K₅의 변을 칠할 때, 특정 삼각형이 단색일 확률은?",
      "세 변의 8개 색 배열 중 전부 빨강 또는 전부 파랑인 두 개다.",
      "1/4",
      "1/8",
      "1/2"
    ],
    "en": [
      "Color each edge of \\(K_5\\) independently, using either color with equal probability. What is the probability that a given triangle is monochromatic?",
      "Exactly two of the eight colorings of the triangle work: all red or all blue.",
      "\\(\\frac14\\)",
      "\\(\\frac18\\)",
      "\\(\\frac12\\)"
    ]
  },
  "di-first-moment.legacy-2": {
    "source": [
      "Kₙ의 변을 독립적인 두 색으로 칠한다. 단색 Kₖ의 기댓값은?",
      "고정한 k개 정점 안의 모든 변이 같은 색일 확률에 정점 집합 수를 곱한다.",
      "C(n,k)·2^(1−C(k,2))",
      "C(n,k)·2^(−k)",
      "C(k,2)·2^(1−n)"
    ],
    "en": [
      "Color the edges of \\(K_n\\) independently and uniformly with two colors. What is the expected number of monochromatic copies of \\(K_k\\)?",
      "Multiply the number of \\(k\\)-vertex sets by the probability that all edges within a fixed set have the same color.",
      "\\(\\binom nk\\,2^{1-\\binom k2}\\)",
      "\\(\\binom nk\\,2^{-k}\\)",
      "\\(\\binom k2\\,2^{1-n}\\)"
    ]
  },
  "di-first-moment.legacy-3": {
    "source": [
      "나쁜 구조 개수 X가 음이 아닌 정수다. E[X]=0.9에서 보장되는 것은?",
      "모든 결과에 하나 이상 있다면 평균도 1 이상이다.",
      "나쁜 구조가 없는 결과가 존재한다",
      "모든 결과에 나쁜 구조가 정확히 1개다",
      "나쁜 구조가 없는 결과가 존재하지 않는다"
    ],
    "en": [
      "Suppose \\(X\\) counts bad configurations and \\(\\mathbb E[X]=0.9\\). What must be true?",
      "If every outcome had at least one, the expectation would be at least \\(1\\).",
      "Some outcome contains no bad configurations.",
      "Every outcome contains exactly one bad configuration.",
      "No outcome is free of bad configurations."
    ]
  },
  "di-first-moment.legacy-4": {
    "source": [
      "실패 사건 Aᵢ가 서로 독립인지 모른다. 실패 없는 결과의 존재를 보이는 충분조건은?",
      "합집합 확률의 상한이 1보다 작으면 여사건 확률이 양수다.",
      "ΣP(Aᵢ)<1",
      "ΣP(Aᵢ)>1",
      "두 사건의 확률이 같다"
    ],
    "en": [
      "Independence of the failure events \\(A_i\\) is unknown. Which condition suffices to guarantee a failure-free outcome?",
      "If the union has probability bounded above by a number less than \\(1\\), its complement has positive probability.",
      "\\(\\sum_i\\Pr(A_i)<1\\)",
      "\\(\\sum_i\\Pr(A_i)>1\\)",
      "Two of the events have equal probability."
    ]
  },
  "di-first-moment.legacy-5": {
    "source": [
      "n개 정점의 임의 토너먼트 방향에서 한 고정된 정점 순서가 정방향 해밀턴 경로일 확률은?",
      "그 순서에서 필요한 서로 다른 n−1개 변의 방향을 각각 맞혀야 한다.",
      "2^(1−n)",
      "2^(−n)",
      "1/n!"
    ],
    "en": [
      "In a uniformly random tournament on \\(n\\) vertices, what is the probability that a fixed ordering forms a forward Hamiltonian path?",
      "Each of the \\(n-1\\) distinct edges required by the order must point forward.",
      "\\(2^{1-n}\\)",
      "\\(2^{-n}\\)",
      "\\(1/n!\\)"
    ]
  },
  "di-flow.legacy-1": {
    "source": [
      "용량이 정수인 최대유량 문제에서 보장되는 것은?",
      "정수 용량에서는 증대 경로 알고리즘이 정수 유량을 유지할 수 있다.",
      "모든 변에서 정수인 최대유량이 존재한다",
      "모든 최대유량이 반드시 정수다",
      "최대유량이 항상 1이다"
    ],
    "en": [
      "What does integrality of the capacities guarantee in a maximum-flow problem?",
      "With integer capacities, an augmenting-path algorithm can maintain an integer flow.",
      "There is a maximum flow integral on every edge.",
      "Every maximum flow is integral.",
      "The maximum flow value is always \\(1\\)."
    ]
  },
  "di-flow.legacy-2": {
    "source": [
      "어떤 s-t 절단의 순방향 용량 합이 9다. 임의의 실행 가능 유량 값은?",
      "보존 법칙으로 유량 값은 순방향 흐름에서 역방향 흐름을 뺀 값이다.",
      "9 이하",
      "9 이상",
      "정확히 9"
    ],
    "en": [
      "The forward arcs of an \\(s\\)-\\(t\\) cut have total capacity \\(9\\). What can be said about any feasible flow value?",
      "By flow conservation, the value equals forward flow across the cut minus backward flow.",
      "It is at most \\(9\\).",
      "It is at least \\(9\\).",
      "It is exactly \\(9\\)."
    ]
  },
  "di-flow.legacy-3": {
    "source": [
      "용량 7인 호에 4가 흐른다. 원래 호를 따라 추가 가능한 잔여 용량은?",
      "정방향 잔여 용량은 원래 용량에서 현재 유량을 뺀 값이다.",
      "3",
      "4",
      "11"
    ],
    "en": [
      "An arc of capacity \\(7\\) carries flow \\(4\\). What is its forward residual capacity?",
      "Subtract the current flow from the original capacity.",
      "\\(3\\)",
      "\\(4\\)",
      "\\(11\\)"
    ]
  },
  "di-flow.legacy-4": {
    "source": [
      "최대유량-최소절단 정리에서 서로 같은 두 값은?",
      "증대 경로가 사라진 잔여망에서 같은 값의 절단을 얻는다.",
      "최대 실행 가능 유량과 최소 s-t 절단 용량",
      "모든 변 용량의 합과 모든 절단 용량",
      "최장 경로 길이와 최소 차수"
    ],
    "en": [
      "Which two values does the max-flow min-cut theorem equate?",
      "When no augmenting path remains, the residual network gives a cut of capacity equal to the flow value.",
      "The maximum feasible flow value and the minimum \\(s\\)-\\(t\\) cut capacity",
      "The total capacity of all arcs and the sum of all cut capacities",
      "The longest path length and the minimum degree"
    ]
  },
  "di-flow.legacy-5": {
    "source": [
      "단위 용량 유향망의 정수 유량 k에서 순환을 제거한 뒤 추출할 수 있는 것은?",
      "각 호가 최대 한 단위이므로 경로 분해가 호를 공유하지 않는다.",
      "서로 호가 겹치지 않는 s-t 경로 k개",
      "서로 꼭짓점이 겹치지 않는 경로 k개가 항상 존재",
      "길이 k인 경로 하나"
    ],
    "en": [
      "Given an integer \\(s\\)-\\(t\\) flow of value \\(k\\) in a unit-capacity directed network, what can be extracted after removing cycles?",
      "Each arc carries at most one unit, so the paths in the flow decomposition do not share arcs.",
      "\\(k\\) arc-disjoint \\(s\\)-\\(t\\) paths",
      "Always \\(k\\) vertex-disjoint paths",
      "One path of length \\(k\\)"
    ]
  },
  "di-four-color.legacy-1": {
    "source": [
      "사색 정리가 보장하는 대상과 결론은?",
      "정리는 평면성 아래의 상한을 준다.",
      "모든 유한 단순 평면 그래프는 4색 이하로 정점 색칠 가능",
      "모든 그래프는 4색 이하",
      "모든 평면 그래프는 정확히 4색 필요"
    ],
    "en": [
      "What does the four-color theorem guarantee?",
      "The theorem is an upper bound under the assumption of planarity.",
      "Every finite simple planar graph has a vertex coloring using at most four colors.",
      "Every graph needs at most four colors.",
      "Every planar graph needs exactly four colors."
    ]
  },
  "di-four-color.legacy-2": {
    "source": [
      "사색 정리의 반례 중 정점 수가 최소인 단순 그래프에 차수 3 이하인 정점이 있을 수 없는 이유는?",
      "이웃이 세 개 이하면 네 색 중 적어도 하나는 비어 있다.",
      "그 정점을 삭제한 색칠을 남는 색으로 확장할 수 있다",
      "평면 그래프에는 차수 3인 정점이 없다",
      "차수 3이면 그래프가 이분이다"
    ],
    "en": [
      "Why can a smallest simple counterexample to the four-color theorem have no vertex of degree at most three?",
      "At most three neighbors occupy at most three of the four colors.",
      "Color the graph after deleting the vertex, then extend using an unused color at that vertex.",
      "Planar graphs have no vertices of degree three.",
      "A graph is bipartite if it has a vertex of degree three."
    ]
  },
  "di-four-color.legacy-3": {
    "source": [
      "평면 그래프의 방전 논증에서 정점·면 사이에만 전하를 옮긴다. 유지되는 양은?",
      "한 곳에서 뺀 전하만큼 다른 곳에 더하며 전체는 보존된다.",
      "전체 전하의 합",
      "각 정점의 개별 전하",
      "모든 차수의 최댓값"
    ],
    "en": [
      "What quantity is preserved in a discharging argument when charge is transferred between vertices and faces?",
      "Every amount removed at one location is added at another.",
      "Total charge",
      "Each vertex's individual charge",
      "The maximum degree"
    ]
  },
  "di-four-color.legacy-4": {
    "source": [
      "모든 최소 반례가 목록의 배치 중 하나를 포함해야 한다는 주장은 어떤 성질인가?",
      "불가피한 집합은 모든 후보 그래프에서 적어도 한 배치가 나타나도록 한다.",
      "불가피성",
      "축소 가능성",
      "쌍대성"
    ],
    "en": [
      "What is the property that every minimal counterexample must contain a configuration from a given list?",
      "An unavoidable set supplies at least one configuration in each candidate graph.",
      "Unavoidability",
      "Reducibility",
      "Duality"
    ]
  },
  "di-four-color.legacy-5": {
    "source": [
      "최소 반례에 나타날 수 없음을 증명한 배치들만으로 불가피 집합을 만들었다면 결론은?",
      "반례는 어느 배치를 포함해야 하는 동시에 그 어떤 배치도 포함할 수 없다.",
      "최소 반례가 존재하지 않는다",
      "목록의 모든 배치가 모든 평면 그래프에 나타난다",
      "그래프가 유일하게 색칠된다"
    ],
    "en": [
      "What follows if an unavoidable set consists entirely of configurations that cannot occur in a minimal counterexample?",
      "A counterexample would have to contain at least one configuration yet cannot contain any of them.",
      "No minimal counterexample exists.",
      "Every configuration listed occurs in every planar graph.",
      "The graph has a unique coloring."
    ]
  },
  "di-graphs.legacy-1": {
    "source": [
      "단순 무향 그래프에서 차수의 합이 26이면 변은 몇 개인가?",
      "각 변은 양 끝점에서 한 번씩 집계된다.",
      "13",
      "26",
      "52"
    ],
    "en": [
      "In a simple undirected graph, the sum of the degrees is \\(26\\). How many edges are there?",
      "Every edge is counted once at each endpoint.",
      "\\(13\\)",
      "\\(26\\)",
      "\\(52\\)"
    ]
  },
  "di-graphs.legacy-2": {
    "source": [
      "완전그래프 K₆의 변 수는?",
      "각 정점 쌍이 한 변을 이루어 6·5/2다.",
      "15",
      "30",
      "12"
    ],
    "en": [
      "How many edges does the complete graph \\(K_6\\) have?",
      "Each pair of vertices gives one edge, so there are \\(6\\cdot5/2\\) edges.",
      "\\(15\\)",
      "\\(30\\)",
      "\\(12\\)"
    ]
  },
  "di-graphs.legacy-3": {
    "source": [
      "연결 무향 그래프에서 홀수 차수 정점이 정확히 두 개다. 무엇이 보장되는가?",
      "오일러 트레일은 홀수 차수인 두 정점에서 시작하고 끝난다.",
      "서로 다른 끝점을 갖는 오일러 트레일",
      "오일러 회로",
      "해밀턴 회로"
    ],
    "en": [
      "A connected undirected graph has exactly two vertices of odd degree. What is guaranteed?",
      "An Euler trail starts and ends at the two vertices of odd degree.",
      "An Euler trail with distinct endpoints",
      "An Euler circuit",
      "A Hamiltonian circuit"
    ]
  },
  "di-graphs.legacy-4": {
    "source": [
      "단순 무향 그래프가 이분 그래프일 필요충분조건은?",
      "두 색을 번갈아 칠하면 홀수 사이클에서는 처음 색과 충돌한다. 홀수 사이클이 없으면 거리의 홀짝으로 칠할 수 있다.",
      "홀수 길이 사이클이 없다",
      "모든 정점의 차수가 짝수다",
      "변의 수가 짝수다"
    ],
    "en": [
      "What condition is equivalent to a simple undirected graph being bipartite?",
      "Alternating two colors around an odd cycle causes a conflict. Conversely, with no odd cycle, color each component by distance parity from a chosen vertex.",
      "It has no odd cycle.",
      "Every vertex has even degree.",
      "It has an even number of edges."
    ]
  },
  "di-graphs.legacy-5": {
    "source": [
      "변이 있는 단순 무향 그래프의 인접행렬 A에서 (A²)ᵢⱼ는 무엇을 세는가?",
      "중간 정점 k를 거쳐 두 변을 차례로 택하는 경우의 합이다.",
      "i에서 j로 가는 길이 2의 보행",
      "i와 j 사이 최단거리",
      "i와 j를 잇는 모든 단순 경로"
    ],
    "en": [
      "Let \\(A\\) be the adjacency matrix of a simple undirected graph with at least one edge. What does \\((A^2)_{ij}\\) count?",
      "Sum the ways to take two consecutive edges through an intermediate vertex \\(k\\).",
      "Walks of length \\(2\\) from \\(i\\) to \\(j\\)",
      "The shortest distance from \\(i\\) to \\(j\\)",
      "All simple paths from \\(i\\) to \\(j\\)"
    ]
  },
  "di-graphsearch.legacy-1": {
    "source": [
      "너비 우선 탐색 트리에서 루트로부터 v까지의 깊이는?",
      "거리층 순서로 처음 발견하는 정점마다 부모를 정한다.",
      "원 그래프에서 루트와 v 사이의 무가중 최단거리",
      "원 그래프에서 최장 경로 길이",
      "v의 차수"
    ],
    "en": [
      "In a breadth-first search tree, what is the depth of \\(v\\) from the root?",
      "BFS discovers vertices in order of distance from the root and assigns each newly discovered vertex a parent.",
      "The unweighted shortest-path distance from the root to \\(v\\) in the original graph",
      "The length of a longest path in the original graph",
      "The degree of \\(v\\)"
    ]
  },
  "di-graphsearch.legacy-2": {
    "source": [
      "깊이 우선 탐색의 재귀 호출이 돌아오는 시점은?",
      "한 갈래를 끝까지 탐색한 뒤 되돌아간다.",
      "현재 정점에서 더 방문할 미방문 이웃이 없을 때",
      "첫 이웃을 발견할 때만",
      "루트의 차수가 0일 때만"
    ],
    "en": [
      "When does a recursive depth-first search call return?",
      "DFS explores a branch as far as possible before backtracking.",
      "When the current vertex has no unvisited neighbors left",
      "Only when it discovers its first neighbor",
      "Only when the root has degree zero"
    ]
  },
  "di-graphsearch.legacy-3": {
    "source": [
      "인접 리스트를 쓰는 연결 그래프에서 BFS가 차지하는 전체 시간은?",
      "각 정점은 한 번 큐에 들어가고 각 변은 유한한 횟수만 조사한다.",
      "O(V+E)",
      "항상 O(V²E)",
      "O(log V)"
    ],
    "en": [
      "What is the running time of BFS on a connected graph represented by adjacency lists?",
      "Each vertex is enqueued once, and each edge is examined only a constant number of times.",
      "\\(O(V+E)\\)",
      "Always \\(O(V^2E)\\)",
      "\\(O(\\log V)\\)"
    ]
  },
  "di-graphsearch.legacy-4": {
    "source": [
      "연결된 n정점 그래프에서 처음 발견할 때 기록한 부모 변은 몇 개인가?",
      "루트를 제외한 각 정점에 부모 하나가 생긴다.",
      "n−1",
      "n",
      "E개 전부"
    ],
    "en": [
      "In a connected graph on \\(n\\) vertices, how many parent edges are recorded at first discovery?",
      "Each vertex except the root is assigned one parent.",
      "\\(n-1\\)",
      "\\(n\\)",
      "All \\(E\\) edges"
    ]
  },
  "di-graphsearch.legacy-5": {
    "source": [
      "무향 그래프의 DFS에서 트리 변이 아닌 변은 두 끝점 사이에 어떤 관계가 있는가?",
      "먼저 방문한 정점의 탐색이 끝나기 전에 해당 이웃도 방문한다.",
      "한 끝점이 DFS 트리에서 다른 쪽의 조상이다",
      "서로 다른 DFS 트리에 있다",
      "반드시 깊이가 같다"
    ],
    "en": [
      "How are the endpoints of a non-tree edge related in an undirected DFS?",
      "The other endpoint is discovered before the search finishes at the earlier endpoint.",
      "One endpoint is an ancestor of the other in the DFS tree.",
      "They lie in different DFS trees.",
      "They must have the same depth."
    ]
  },
  "di-hamilton.legacy-1": {
    "source": [
      "n≥3 단순 그래프에서 디랙 정리가 해밀턴성을 보장하는 최소 차수 조건은?",
      "모든 정점의 차수가 충분히 커야 한다는 충분조건이다.",
      "δ≥n/2",
      "δ≥2",
      "δ≤n/2"
    ],
    "en": [
      "What minimum-degree condition in Dirac's theorem guarantees a Hamiltonian cycle in an \\(n\\)-vertex simple graph with \\(n\\ge 3\\)?",
      "This is a sufficient condition requiring each vertex to have sufficiently high degree.",
      "\\(\\delta\\ge n/2\\)",
      "\\(\\delta\\ge 2\\)",
      "\\(\\delta\\le n/2\\)"
    ]
  },
  "di-hamilton.legacy-2": {
    "source": [
      "해밀턴 사이클이 모든 정점에 대해 사용하는 접속 변 수는?",
      "사이클이 그 정점에 한 번 들어가 한 번 나간다.",
      "2",
      "해당 정점의 원래 차수 전부",
      "1"
    ],
    "en": [
      "How many edges incident to each vertex does a Hamiltonian cycle use?",
      "The cycle enters and leaves each vertex once.",
      "\\(2\\)",
      "All edges incident to that vertex",
      "\\(1\\)"
    ]
  },
  "di-hamilton.legacy-3": {
    "source": [
      "완전이분그래프 K₃,₄에 해밀턴 사이클이 없는 이유는?",
      "이분 그래프의 사이클에서는 두 쪽의 정점 수가 같다.",
      "두 부분의 크기가 다르다",
      "모든 차수가 2보다 크다",
      "삼각형이 없으면 항상 불가능하다"
    ],
    "en": [
      "Why does \\(K_{3,4}\\) have no Hamiltonian cycle?",
      "A cycle in a bipartite graph uses the same number of vertices from each part.",
      "The two parts have different sizes.",
      "All vertex degrees exceed \\(2\\).",
      "A triangle-free graph can never have a Hamiltonian cycle."
    ]
  },
  "di-hamilton.legacy-4": {
    "source": [
      "n≥3 단순 그래프에 대한 오레 정리가 요구하는 조건은?",
      "비인접 쌍마다 큰 차수 합을 요구하는 해밀턴성 충분조건이다.",
      "모든 비인접 쌍 u,v에 대해 deg(u)+deg(v)≥n",
      "모든 인접 쌍의 차수 합이 2 이상",
      "모든 정점 차수가 서로 다름"
    ],
    "en": [
      "What condition does Ore's theorem impose on a simple graph with \\(n\\ge 3\\) vertices?",
      "A sufficiently large degree sum for each nonadjacent pair guarantees a Hamiltonian cycle.",
      "\\(\\deg(u)+\\deg(v)\\ge n\\) for every nonadjacent pair \\(u,v\\)",
      "The degree sum of every adjacent pair is at least \\(2\\).",
      "All vertices have different degrees."
    ]
  },
  "di-hamilton.legacy-5": {
    "source": [
      "해밀턴 그래프에서 비어 있지 않은 k개 정점을 지우면 남은 연결 성분 수의 상한은?",
      "신장 사이클에서 k점을 지우면 길이 0 이상의 조각이 최대 k개이고 추가 변은 성분을 합칠 수만 있다.",
      "k",
      "항상 1",
      "2k+1만 가능"
    ],
    "en": [
      "After deleting a nonempty set of \\(k\\) vertices from a Hamiltonian graph, what is the upper bound on the number of components?",
      "Deleting \\(k\\) vertices from a spanning cycle leaves at most \\(k\\) path components; extra edges can only join them.",
      "\\(k\\)",
      "Always \\(1\\)",
      "Only \\(2k+1\\) is possible."
    ]
  },
  "di-infinite-graph.legacy-1": {
    "source": [
      "무한 그래프에서 ray는 무엇인가?",
      "자연수 순서로 서로 다른 정점들이 연속해서 인접한다.",
      "한쪽으로만 무한히 뻗는 단순 경로",
      "양끝이 정해진 유한 경로",
      "한 방향의 닫힌 사이클"
    ],
    "en": [
      "What is a ray in an infinite graph?",
      "It is a sequence of distinct vertices indexed by the natural numbers, with consecutive vertices adjacent.",
      "A one-way infinite simple path",
      "A finite path with two endpoints",
      "A closed directed cycle"
    ]
  },
  "di-infinite-graph.legacy-2": {
    "source": [
      "연결이고 국소 유한한 무한 그래프의 한 정점에서 거리 r 이하인 공은 고정된 유한 r에 대해?",
      "유한 이웃 집합들의 유한 합집합이라는 귀납을 쓴다.",
      "유한하다",
      "항상 무한하다",
      "항상 빈 집합이다"
    ],
    "en": [
      "In a connected, locally finite infinite graph, what can be said of a ball of fixed finite radius \\(r\\)?",
      "Induct on the radius, taking a finite union of finite neighbor sets at each step.",
      "It is finite.",
      "It is always infinite.",
      "It is always empty."
    ]
  },
  "di-infinite-graph.legacy-3": {
    "source": [
      "쾨니그의 무한 보조정리에서 각 층이 비지 않은 유한 집합이고 다음 층의 각 정점에 앞 층 이웃이 있다면?",
      "유한 분기를 따라 임의로 먼 층까지 이어지는 선택을 반복한다.",
      "모든 층을 순서대로 지나는 ray가 존재한다",
      "그래프가 유한하다",
      "모든 정점이 무한 차수다"
    ],
    "en": [
      "Suppose each layer is finite and nonempty, and each vertex of the next layer has a neighbor in the previous layer. What does König's infinity lemma guarantee?",
      "At each step choose a branch that extends to arbitrarily distant layers; finite branching makes such a choice possible.",
      "A ray that meets every layer in order",
      "The graph is finite.",
      "All vertices have infinite degree."
    ]
  },
  "di-infinite-graph.legacy-4": {
    "source": [
      "무한 그래프의 두 ray가 같은 끝(end)을 나타낸다는 뜻은?",
      "유한 분리로 나눌 수 없는 무한 방향을 하나로 본다.",
      "어떤 유한 정점 집합을 지워도 두 꼬리가 같은 성분에 있다",
      "두 ray의 첫 정점이 같다",
      "두 ray가 변을 하나 이상 공유한다"
    ],
    "en": [
      "What does it mean that two rays represent the same end?",
      "A finite vertex deletion cannot separate their infinite directions.",
      "After deleting any finite vertex set, tails of both rays lie in the same component.",
      "They have the same starting vertex.",
      "They share at least one edge."
    ]
  },
  "di-infinite-graph.legacy-5": {
    "source": [
      "정점이 모든 정수이고 연속 정수 사이에만 변이 있는 그래프의 끝은 몇 개인가?",
      "유한 구간을 지우면 양과 음의 무한 방향을 분리할 수 있다.",
      "2",
      "1",
      "무한히 많음"
    ],
    "en": [
      "How many ends does the graph on the integers with edges between consecutive integers have?",
      "Deleting a finite interval can separate the two infinite directions.",
      "\\(2\\)",
      "\\(1\\)",
      "Infinitely many"
    ]
  },
  "di-integerflow.legacy-1": {
    "source": [
      "정수 nowhere-zero k-flow에서 방향을 정한 각 변 값의 절댓값 조건은?",
      "영이 아닌 정수이며 절댓값이 k보다 작아야 한다.",
      "1 이상 k−1 이하",
      "0 이상 k 이하",
      "정확히 k"
    ],
    "en": [
      "What are the allowed magnitudes of edge values in an integer nowhere-zero \\(k\\)-flow?",
      "The values are nonzero integers with absolute value less than \\(k\\).",
      "From \\(1\\) to \\(k-1\\)",
      "From \\(0\\) to \\(k\\)",
      "Exactly \\(k\\)"
    ]
  },
  "di-integerflow.legacy-2": {
    "source": [
      "다리가 있는 무향 그래프에 nowhere-zero 순환 흐름이 불가능한 이유는?",
      "한쪽 성분의 보존식을 합하면 다른 경계 변이 없어 다리의 순흐름이 0이다.",
      "다리로 나뉜 절단에서 보존식이 그 변의 값을 0으로 강제한다",
      "모든 정점의 차수가 1이기 때문",
      "다리에는 방향을 정할 수 없기 때문"
    ],
    "en": [
      "Why can an undirected graph with a bridge have no nowhere-zero flow?",
      "Sum the conservation equations on one side of the bridge: there is no other edge carrying flow across the cut.",
      "Flow conservation across the cut forces the bridge's value to be zero.",
      "Every vertex has degree \\(1\\).",
      "A bridge cannot be oriented."
    ]
  },
  "di-integerflow.legacy-3": {
    "source": [
      "사이클 하나의 변을 일관되게 방향짓고 모두 1을 줄 때 성립하는 것은?",
      "각 정점에서 들어오는 1과 나가는 1이 상쇄된다.",
      "nowhere-zero 2-flow",
      "위반 정점이 반드시 하나 생김",
      "절단마다 값 1이 남음"
    ],
    "en": [
      "What results if you orient a cycle consistently and assign the value \\(1\\) to every edge?",
      "At each vertex, the incoming and outgoing unit flows cancel.",
      "A nowhere-zero \\(2\\)-flow",
      "Exactly one vertex must violate flow conservation.",
      "The net flow across every cut is \\(1\\)."
    ]
  },
  "di-integerflow.legacy-4": {
    "source": [
      "흐름에서 변 하나의 방향을 뒤집을 때 같은 부호 있는 흐름을 나타내려면?",
      "방향과 부호를 함께 바꾸면 양 끝의 대수적 기여가 같다.",
      "그 변 값의 부호도 뒤집는다",
      "변 값을 제곱한다",
      "모든 다른 변을 지운다"
    ],
    "en": [
      "If you reverse one edge's orientation, how do you represent the same signed flow?",
      "Reversing both orientation and sign leaves the algebraic contribution at each endpoint unchanged.",
      "Reverse the sign of that edge's value too.",
      "Square its value.",
      "Delete all the other edges."
    ]
  },
  "di-integerflow.legacy-5": {
    "source": [
      "모든 변을 정확히 두 번 덮는 사이클들의 모음을 무엇이라 부르는가?",
      "사이클 이중 덮개의 정의가 변별 중복도 2를 요구한다.",
      "사이클 이중 덮개",
      "해밀턴 분해만 가능",
      "완전 매칭"
    ],
    "en": [
      "What is a collection of cycles that covers each edge exactly twice called?",
      "A cycle double cover has edge multiplicity exactly two.",
      "A cycle double cover",
      "Only a Hamiltonian decomposition",
      "A perfect matching"
    ]
  },
  "di-labelled.legacy-1": {
    "source": [
      "크기 n의 표지 구조 수가 aₙ일 때 지수생성함수의 zⁿ 계수는?",
      "표지 선택의 이항계수를 곱에 반영하기 위해 팩토리얼로 정규화한다.",
      "aₙ/n!",
      "aₙ",
      "n!aₙ"
    ],
    "en": [
      "If there are \\(a_n\\) labeled structures of size \\(n\\), what is the coefficient of \\(z^n\\) in the exponential generating function?",
      "Normalizing by factorials builds the binomial factors for distributing labels into products.",
      "\\(a_n/n!\\)",
      "\\(a_n\\)",
      "\\(n!a_n\\)"
    ]
  },
  "di-labelled.legacy-2": {
    "source": [
      "서로 구별되는 n개 라벨을 크기 k의 첫 요소와 나머지 둘째 요소에 배분하는 선택 수는?",
      "첫 요소가 사용할 k개의 라벨을 고르면 둘째 라벨은 정해진다.",
      "C(n,k)",
      "k!",
      "nᵏ"
    ],
    "en": [
      "How many ways can you distribute \\(n\\) distinct labels between a first component of size \\(k\\) and a second component using the rest?",
      "Choosing the \\(k\\) labels for the first component determines the remaining labels.",
      "\\(\\binom nk\\)",
      "\\(k!\\)",
      "\\(n^k\\)"
    ]
  },
  "di-labelled.legacy-3": {
    "source": [
      "양의 크기 표지 구조의 클래스 B로 만든 순서 없는 집합 SET(B)의 지수생성함수는?",
      "k개 성분의 순서를 잊는 계수 1/k!로 B(z)ᵏ을 더한다.",
      "exp(B(z))",
      "1/(1−B(z))",
      "log(1−B(z))"
    ],
    "en": [
      "What is the exponential generating function for \\(\\mathrm{SET}(B)\\), the unordered sets of positive-size labeled \\(B\\)-structures?",
      "Sum \\(B(z)^k/k!\\), dividing by \\(k!\\) to forget the order of the components.",
      "\\(\\exp(B(z))\\)",
      "\\(1/(1-B(z))\\)",
      "\\(\\log(1-B(z))\\)"
    ]
  },
  "di-labelled.legacy-4": {
    "source": [
      "n≥1개 라벨의 순환 순열은 (n−1)!개다. 비어 있지 않은 순환의 지수생성함수는?",
      "계수 (n−1)!/n!=1/n을 모두 더한다.",
      "log(1/(1−z))",
      "1/(1−z)",
      "exp(z)−1"
    ],
    "en": [
      "There are \\((n-1)!\\) cyclic permutations of \\(n\\ge1\\) labels. What is the exponential generating function for nonempty cycles?",
      "The normalized coefficient is \\((n-1)!/n!=1/n\\).",
      "\\(\\log(1/(1-z))\\)",
      "\\(1/(1-z)\\)",
      "\\(\\exp(z)-1\\)"
    ]
  },
  "di-labelled.legacy-5": {
    "source": [
      "모든 순열의 지수생성함수가 1/(1−z)인 이유는?",
      "지수생성함수는 구조 수를 n!로 나눈 계수를 쓴다.",
      "크기 n에 n!개 있어 정규화한 계수가 1이다",
      "순열은 크기마다 하나다",
      "순열은 항상 단일 사이클이다"
    ],
    "en": [
      "Why is the exponential generating function for all permutations \\(1/(1-z)\\)?",
      "Exponential generating functions divide the size-\\(n\\) count by \\(n!\\).",
      "There are \\(n!\\) permutations of size \\(n\\), so the normalized coefficient is \\(1\\).",
      "There is one permutation of each size.",
      "Every permutation consists of a single cycle."
    ]
  },
  "di-limit-laws.legacy-1": {
    "source": [
      "변수 Kₙ의 확률생성함수 Pₙ(u)에서 적률생성함수 Mₙ(t)는?",
      "e^(tKₙ)=(eᵗ)^Kₙ을 평균한다.",
      "Pₙ(eᵗ)",
      "e^(Pₙ(t))",
      "Pₙ(t²)"
    ],
    "en": [
      "For a variable \\(K_n\\) with probability generating function \\(P_n(u)\\), what is its moment generating function \\(M_n(t)\\)?",
      "Take expectations in \\(e^{tK_n}=(e^t)^{K_n}\\).",
      "\\(P_n(e^t)\\)",
      "\\(\\exp(P_n(t))\\)",
      "\\(P_n(t^2)\\)"
    ]
  },
  "di-limit-laws.legacy-2": {
    "source": [
      "log Mₙ(t)의 t=0에서 두 번째 도함수는?",
      "로그 적률생성함수의 도함수들은 누적량이다.",
      "분산",
      "두 번째 원점 모멘트 그대로",
      "평균의 역수"
    ],
    "en": [
      "What is the second derivative of \\(\\log M_n(t)\\) at \\(t=0\\)?",
      "Derivatives of the log moment generating function at zero give cumulants.",
      "The variance",
      "The second raw moment itself",
      "The reciprocal of the mean"
    ]
  },
  "di-limit-laws.legacy-3": {
    "source": [
      "준거듭제곱 근사 Mₙ(t)≈exp(nh(t)+g(t))가 도함수까지 유효하다. 평균의 선도항은?",
      "로그 적률생성함수의 1차 도함수가 평균이다.",
      "nh′(0)",
      "nh″(0)",
      "h(0)/n"
    ],
    "en": [
      "If the quasi-powers approximation \\(M_n(t)\\approx\\exp(nh(t)+g(t))\\) holds also for derivatives, what is the leading term of the mean?",
      "The first derivative of the log moment generating function at zero is the mean.",
      "\\(nh'(0)\\)",
      "\\(nh''(0)\\)",
      "\\(h(0)/n\\)"
    ]
  },
  "di-limit-laws.legacy-4": {
    "source": [
      "비퇴화 중심극한 정리에서 평균 μₙ, 표준편차 σₙ인 Kₙ을 어떻게 표준화하는가?",
      "중심을 0으로 옮기고 표준편차를 1로 맞춘다.",
      "(Kₙ−μₙ)/σₙ",
      "(Kₙ−σₙ)/μₙ",
      "Kₙσₙ+μₙ"
    ],
    "en": [
      "How do you standardize \\(K_n\\), with mean \\(\\mu_n\\) and standard deviation \\(\\sigma_n\\), for a nondegenerate central limit theorem?",
      "Center at zero and rescale to unit standard deviation.",
      "\\((K_n-\\mu_n)/\\sigma_n\\)",
      "\\((K_n-\\sigma_n)/\\mu_n\\)",
      "\\(K_n\\sigma_n+\\mu_n\\)"
    ]
  },
  "di-limit-laws.legacy-5": {
    "source": [
      "포아송(λ) 극한의 확률생성함수는?",
      "확률 질량을 급수로 더하고 u=1에서 1이 되어야 한다.",
      "exp(λ(u−1))",
      "1/(1−λu)",
      "exp(λu) 그 자체"
    ],
    "en": [
      "What is the probability generating function of a \\(\\operatorname{Poisson}(\\lambda)\\) limit?",
      "Sum the probability masses in a power series normalized to equal \\(1\\) at \\(u=1\\).",
      "\\(\\exp(\\lambda(u-1))\\)",
      "\\(1/(1-\\lambda u)\\)",
      "\\(\\exp(\\lambda u)\\) itself"
    ]
  },
  "di-linearity.legacy-1": {
    "source": [
      "균등 무작위 순열에서 고정점 수의 기댓값은? n≥1이다.",
      "n개 위치마다 자기 값이 올 확률은 1/n이고 지시변수의 기댓값을 합한다.",
      "1",
      "n/2",
      "1/n"
    ],
    "en": [
      "What is the expected number of fixed points of a uniformly random permutation on \\(n\\ge1\\) elements?",
      "Each of the \\(n\\) positions is fixed with probability \\(1/n\\). Sum their indicator expectations.",
      "\\(1\\)",
      "\\(n/2\\)",
      "\\(1/n\\)"
    ]
  },
  "di-linearity.legacy-2": {
    "source": [
      "Kₙ의 각 변을 확률 p로 독립 선택한다. 삼각형 수의 기댓값은?",
      "세 정점의 세 변을 모두 뽑아야 한다.",
      "C(n,3)p³",
      "C(n,3)p",
      "C(n,2)p³"
    ],
    "en": [
      "Keep each edge of \\(K_n\\) independently with probability \\(p\\). What is the expected number of triangles?",
      "On any three vertices, all three edges must be kept.",
      "\\(\\binom n3p^3\\)",
      "\\(\\binom n3p\\)",
      "\\(\\binom n2p^3\\)"
    ]
  },
  "di-linearity.legacy-3": {
    "source": [
      "n명의 학생을 독립적으로 4개 반에 균등 배정할 때 같은 반에 든 학생 쌍의 기댓값은?",
      "쌍의 첫 학생이 어디 있든 둘째가 그 반에 갈 확률은 1/4이다.",
      "C(n,2)/4",
      "n/4",
      "C(n,2)/16"
    ],
    "en": [
      "Assign \\(n\\) students independently and uniformly to four classes. What is the expected number of pairs in the same class?",
      "Wherever the first student is assigned, the second has probability \\(1/4\\) of joining the same class.",
      "\\(\\binom n2/4\\)",
      "\\(n/4\\)",
      "\\(\\binom n2/16\\)"
    ]
  },
  "di-linearity.legacy-4": {
    "source": [
      "세 사건의 지시변수 합의 기댓값을 구하는 데 필요한 정보는?",
      "일차 모멘트는 확률의 합이라 결합 분포를 몰라도 된다.",
      "각 사건의 확률",
      "모든 세 사건의 교집합 확률",
      "사건들이 서로 배타적인지"
    ],
    "en": [
      "What information is enough to find the expected sum of the indicators of three events?",
      "The first moment is the sum of the individual probabilities, regardless of their joint distribution.",
      "The probability of each event",
      "The probability of their three-way intersection",
      "Whether the events are mutually exclusive"
    ]
  },
  "di-linearity.legacy-5": {
    "source": [
      "전체 꼭짓점 차수 합이 40인 그래프에서 각 꼭짓점을 확률 1/4로 골랐다. 고른 꼭짓점들의 원래 차수 합의 평균은?",
      "각 차수는 확률 1/4로 합에 기여한다.",
      "10",
      "20",
      "5"
    ],
    "en": [
      "The sum of all degrees of a graph is \\(40\\). Select each vertex with probability \\(1/4\\). What is the expected sum of the original degrees of the selected vertices?",
      "Each degree contributes to the sum with probability \\(1/4\\).",
      "\\(10\\)",
      "\\(20\\)",
      "\\(5\\)"
    ]
  },
  "di-lll.legacy-1": {
    "source": [
      "대칭 로바스 국소 보조정리에서 각 나쁜 사건 확률이 p 이하이고 의존 그래프 최대 차수가 d다. 표준 충분조건은?",
      "희소한 의존성을 쓰면 사건 총수 대신 한 사건의 이웃 수로 조건을 세운다.",
      "ep(d+1)≤1",
      "ep(d+1)>1",
      "p(d+1)≥e"
    ],
    "en": [
      "In the symmetric Lovász local lemma, each bad event has probability at most \\(p\\), and the dependency graph has maximum degree \\(d\\). What is the standard sufficient condition?",
      "When dependencies are sparse, the criterion depends on the number of neighbors of an event rather than the total number of events.",
      "\\(ep(d+1)\\le1\\)",
      "\\(ep(d+1)>1\\)",
      "\\(p(d+1)\\ge e\\)"
    ]
  },
  "di-lll.legacy-2": {
    "source": [
      "독립 변수들의 색을 읽는 나쁜 사건에서 변수 집합이 서로 겹치지 않으면 어떤가?",
      "독립 변수의 서로소 부분집합에 의존하는 사건들은 독립이다.",
      "그 사건들은 독립이다",
      "반드시 배타적이다",
      "반드시 같은 사건이다"
    ],
    "en": [
      "Two bad events depend on disjoint sets of independent color variables. How are the events related?",
      "Events defined by disjoint subfamilies of independent variables are independent.",
      "They are independent.",
      "They must be mutually exclusive.",
      "They must be the same event."
    ]
  },
  "di-lll.legacy-3": {
    "source": [
      "대칭 국소 보조정리의 결론은?",
      "전체 실패 회피 사건의 확률이 양수임을 보장한다.",
      "모든 나쁜 사건을 동시에 피할 확률이 양수다",
      "각 나쁜 사건의 확률이 0이다",
      "나쁜 사건 개수의 평균이 1 미만이다"
    ],
    "en": [
      "What does the symmetric local lemma conclude?",
      "It guarantees that simultaneous avoidance has positive probability.",
      "There is a positive probability of avoiding all bad events.",
      "Each bad event has probability zero.",
      "The expected number of bad events is less than one."
    ]
  },
  "di-lll.legacy-4": {
    "source": [
      "k-균일 초그래프 정점을 독립적으로 공평하게 두 색칠할 때 고정 초변이 단색일 확률은?",
      "모두 첫 색 또는 모두 둘째 색인 두 경우다.",
      "2^(1−k)",
      "2^(−2k)",
      "k/2"
    ],
    "en": [
      "Color each vertex of a \\(k\\)-uniform hypergraph independently, choosing either color with equal probability. What is the probability that a fixed hyperedge is monochromatic?",
      "The vertices may all receive either the first or the second color.",
      "\\(2^{1-k}\\)",
      "\\(2^{-2k}\\)",
      "\\(k/2\\)"
    ]
  },
  "di-lll.legacy-5": {
    "source": [
      "비대칭 국소 보조정리에서 쓰는 사건별 충분조건은?",
      "주변 사건을 피하도록 조건을 주었을 때의 증가를 곱으로 흡수한다.",
      "P(Aᵢ)≤xᵢ∏ⱼ∼ᵢ(1−xⱼ), 0≤xᵢ<1",
      "P(Aᵢ)≥Σⱼxⱼ",
      "P(Aᵢ)=1−xᵢ만 확인"
    ],
    "en": [
      "What eventwise sufficient condition is used in the asymmetric local lemma?",
      "The product accounts for the possible increase in a probability when conditioning on avoiding neighboring events.",
      "\\(\\Pr(A_i)\\le x_i\\prod_{j\\sim i}(1-x_j),\\quad 0\\le x_i<1\\)",
      "\\(\\Pr(A_i)\\ge\\sum_j x_j\\)",
      "It is enough to check \\(\\Pr(A_i)=1-x_i\\)."
    ]
  },
  "di-mapcolor.legacy-1": {
    "source": [
      "연결 평면 그래프의 면 색칠을 정점 색칠 문제로 바꾸는 그래프는?",
      "원래 면을 정점으로 바꾸고 경계 변을 공유하면 인접하게 한다.",
      "평면 쌍대 그래프",
      "선 그래프",
      "여그래프"
    ],
    "en": [
      "Which graph turns face coloring of a connected plane graph into a vertex coloring problem?",
      "Replace each original face by a vertex and make vertices adjacent when their faces share a boundary edge.",
      "The plane dual graph",
      "The line graph",
      "The complement graph"
    ]
  },
  "di-mapcolor.legacy-2": {
    "source": [
      "꼭짓점 하나에서만 닿는 두 지도 지역은 일반적인 지도 색칠에서?",
      "색 충돌은 길이를 가진 경계를 공유하는 경우에만 요구한다.",
      "같은 색을 쓸 수 있다",
      "반드시 다른 색이어야 한다",
      "두 지역을 반드시 합친다"
    ],
    "en": [
      "In ordinary map coloring, what if two regions meet only at one point?",
      "Only regions sharing a boundary segment of positive length need distinct colors.",
      "They may use the same color.",
      "They must use different colors.",
      "They must be merged."
    ]
  },
  "di-mapcolor.legacy-3": {
    "source": [
      "사면체를 평면에 나타낸 K₄의 네 면을 제대로 칠하려면 몇 색이 필요한가?",
      "쌍대도 K₄이므로 모든 면 쌍이 인접한다.",
      "4",
      "3",
      "2"
    ],
    "en": [
      "How many colors are needed to color the four faces of a plane drawing of the tetrahedral graph \\(K_4\\)?",
      "The dual is also \\(K_4\\), so every pair of faces is adjacent.",
      "\\(4\\)",
      "\\(3\\)",
      "\\(2\\)"
    ]
  },
  "di-mapcolor.legacy-4": {
    "source": [
      "단순 평면 그래프에서 평균 차수는 V≥3일 때 왜 6 미만인가?",
      "오일러 공식에서 나오는 변 상한과 악수 정리를 결합한다.",
      "E≤3V−6이므로 2E/V<6이다",
      "모든 정점 차수가 최대 5라서",
      "모든 면 경계 길이가 정확히 3이라서"
    ],
    "en": [
      "Why does a simple planar graph with \\(V\\ge 3\\) have average degree less than \\(6\\)?",
      "Combine the edge bound from Euler's formula with the handshaking lemma.",
      "Because \\(E\\le 3V-6\\), so \\(2E/V<6\\).",
      "Because every vertex has degree at most \\(5\\).",
      "Because every face boundary has length exactly \\(3\\)."
    ]
  },
  "di-mapcolor.legacy-5": {
    "source": [
      "두 색 i,j만으로 이루어진 연결 성분에서 두 색을 맞바꾸면 기존의 적절한 정점 색칠은?",
      "켐페 사슬의 경계에 있는 i,j 정점은 같은 두 색의 성분 밖으로 인접할 수 없다.",
      "여전히 적절하다",
      "항상 잘못된다",
      "색 하나가 반드시 사라진다"
    ],
    "en": [
      "What happens to a proper vertex coloring if you swap colors \\(i,j\\) in one connected component of the subgraph induced by those colors?",
      "An edge from the component to another vertex colored \\(i\\) or \\(j\\) would place that vertex in the same component.",
      "It remains proper.",
      "It always becomes improper.",
      "One color must disappear."
    ]
  },
  "di-marking.legacy-1": {
    "source": [
      "A(z,u)=Σaₙ,ₖzⁿuᵏ에서 u=1을 대입하면 zⁿ 계수가 나타내는 것은?",
      "모든 k의 개수를 합한다.",
      "크기 n인 모든 구조 수",
      "크기 n에서 매개변수 평균",
      "매개변수가 0인 구조 수"
    ],
    "en": [
      "In \\(A(z,u)=\\sum a_{n,k}z^nu^k\\), what does the coefficient of \\(z^n\\) count after setting \\(u=1\\)?",
      "Setting \\(u=1\\) sums the counts over all \\(k\\).",
      "All structures of size \\(n\\)",
      "The mean parameter value at size \\(n\\)",
      "Structures whose parameter is zero"
    ]
  },
  "di-marking.legacy-2": {
    "source": [
      "크기 n에서 균등 선택한 구조의 매개변수 확률생성함수는?",
      "크기 n인 항만 추출하고 전체 구조 수로 나눈다.",
      "[zⁿ]A(z,u) / [zⁿ]A(z,1)",
      "A(n,u)/A(n,1)",
      "[uⁿ]A(1,z)"
    ],
    "en": [
      "What is the probability generating function for the parameter of a uniformly chosen structure of size \\(n\\)?",
      "Extract the size-\\(n\\) coefficient and divide by the total number of such structures.",
      "\\(\\dfrac{[z^n]A(z,u)}{[z^n]A(z,1)}\\)",
      "\\(A(n,u)/A(n,1)\\)",
      "\\([u^n]A(1,z)\\)"
    ]
  },
  "di-marking.legacy-3": {
    "source": [
      "확률생성함수 P(u)에 대해 E[K(K−1)]를 주는 값은?",
      "두 번 미분하면 계수에 k(k−1)이 붙고 u=1에서 모두 합해진다.",
      "P″(1)",
      "P′(1)",
      "P″(0)"
    ],
    "en": [
      "For a probability generating function \\(P(u)\\), which expression gives \\(\\mathbb E[K(K-1)]\\)?",
      "Differentiating twice contributes \\(k(k-1)\\) to the term of index \\(k\\); evaluating at \\(1\\) sums the terms.",
      "\\(P''(1)\\)",
      "\\(P'(1)\\)",
      "\\(P''(0)\\)"
    ]
  },
  "di-marking.legacy-4": {
    "source": [
      "이진 문자열에서 길이를 z, 1의 개수를 u로 표시한다. 문자열 전체의 생성함수는?",
      "한 자리의 기여는 0이면 z, 1이면 zu이며 순서열을 취한다.",
      "1/(1−z−zu)",
      "1/(1−zu²)",
      "1/(1−z)(1−u)"
    ],
    "en": [
      "For binary strings, mark length by \\(z\\) and the number of ones by \\(u\\). What is the generating function for all strings?",
      "One position contributes \\(z\\) for a zero or \\(zu\\) for a one. Then take all sequences.",
      "\\(1/(1-z-zu)\\)",
      "\\(1/(1-zu^2)\\)",
      "\\(1/((1-z)(1-u))\\)"
    ]
  },
  "di-marking.legacy-5": {
    "source": [
      "n자리 공정 이진 문자열의 1 개수 확률생성함수 P(u)=((1+u)/2)ⁿ에서 P′(1)은?",
      "이는 매개변수의 평균이고 각 자리의 기여 평균은 1/2다.",
      "n/2",
      "n",
      "2ⁿ"
    ],
    "en": [
      "For a fair binary string of length \\(n\\), the generating function of the number of ones is \\(P(u)=((1+u)/2)^n\\). What is \\(P'(1)\\)?",
      "The derivative at \\(1\\) gives the mean, and each position contributes \\(1/2\\) on average.",
      "\\(n/2\\)",
      "\\(n\\)",
      "\\(2^n\\)"
    ]
  },
  "di-minors.legacy-1": {
    "source": [
      "그래프 마이너를 얻을 때 허용되는 기본 연산은?",
      "연결된 부분들을 축약하고 불필요한 부분을 제거한다.",
      "변 삭제·정점 삭제·변 축약",
      "임의의 두 비인접 정점 사이 변 추가",
      "임의의 정점 복제"
    ],
    "en": [
      "Which elementary operations are allowed when taking a graph minor?",
      "Contract connected pieces and delete what is unnecessary.",
      "Edge deletion, vertex deletion, and edge contraction",
      "Adding an edge between arbitrary nonadjacent vertices",
      "Duplicating arbitrary vertices"
    ]
  },
  "di-minors.legacy-2": {
    "source": [
      "C₄에서 변 하나를 축약해 얻는 단순 그래프는?",
      "사각형의 인접 두 정점이 합쳐져 삼각형이 남는다.",
      "K₃",
      "K₄",
      "P₄"
    ],
    "en": [
      "Which simple graph results when you contract one edge of \\(C_4\\)?",
      "The two adjacent vertices fuse, leaving a triangle.",
      "\\(K_3\\)",
      "\\(K_4\\)",
      "\\(P_4\\)"
    ]
  },
  "di-minors.legacy-3": {
    "source": [
      "평면 그래프의 모든 마이너가 평면인 이유는?",
      "해당 변을 그려진 곡선을 따라 한 점으로 줄일 수 있다.",
      "평면 매장에서 삭제와 변 축약이 평면성을 유지한다",
      "모든 마이너가 유도 부분그래프라서",
      "축약을 하면 항상 트리가 돼서"
    ],
    "en": [
      "Why is every minor of a planar graph planar?",
      "Shrink the drawn edge to a point along its curve.",
      "Deletion and edge contraction preserve planarity in a plane embedding.",
      "Every minor is an induced subgraph.",
      "Contraction always creates a tree."
    ]
  },
  "di-minors.legacy-4": {
    "source": [
      "바그너 정리의 평면성 금지 마이너 쌍은?",
      "두 그래프 중 하나가 마이너로 있으면 평면일 수 없고 역도 성립한다.",
      "K₅와 K₃,₃",
      "K₄와 C₅",
      "K₃과 K₂,₂"
    ],
    "en": [
      "What are the two forbidden minors for planarity in Wagner's theorem?",
      "A graph is planar exactly when it contains neither of these as a minor.",
      "\\(K_5\\) and \\(K_{3,3}\\)",
      "\\(K_4\\) and \\(C_5\\)",
      "\\(K_3\\) and \\(K_{2,2}\\)"
    ]
  },
  "di-minors.legacy-5": {
    "source": [
      "유한 그래프의 마이너 닫힌 성질에 대해 그래프 마이너 정리로 얻는 것은?",
      "마이너 순서의 좋은 준순서 성질이 무한 최소 장애물 반사슬을 배제한다.",
      "유한 개의 금지 마이너로 특징지을 수 있다",
      "항상 금지 마이너 하나면 된다",
      "모든 그래프가 그 성질을 갖는다"
    ],
    "en": [
      "What does the graph minor theorem imply for a minor-closed property of finite graphs?",
      "The well-quasi-ordering under the minor relation rules out an infinite antichain of minimal obstructions.",
      "It can be characterized by finitely many forbidden minors.",
      "One forbidden minor always suffices.",
      "All graphs have the property."
    ]
  },
  "di-mobius.legacy-1": {
    "source": [
      "유한 부분순서에서 μ(x,x)는?",
      "제타 함수의 합성곱 역원이므로 대각 성분이 1이다.",
      "1",
      "0",
      "−1"
    ],
    "en": [
      "In a finite poset, what is \\(\\mu(x,x)\\)?",
      "The Möbius function is the convolution inverse of the zeta function, with diagonal entries equal to one.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ]
  },
  "di-mobius.legacy-2": {
    "source": [
      "포함 순서의 부울 격자에서 A⊆B이고 B∖A의 크기가 3이면 μ(A,B)는?",
      "부울 구간의 뫼비우스 값은 (−1)의 크기 차 승이다.",
      "−1",
      "3",
      "−3"
    ],
    "en": [
      "In a Boolean lattice ordered by inclusion, suppose \\(A\\subseteq B\\) and \\(\\lvert B\\setminus A\\rvert=3\\). What is \\(\\mu(A,B)\\)?",
      "The Möbius function of a Boolean interval is \\((-1)\\) raised to the size difference.",
      "\\(-1\\)",
      "\\(3\\)",
      "\\(-3\\)"
    ]
  },
  "di-mobius.legacy-3": {
    "source": [
      "사슬 a<b<c에서 μ(a,c)는?",
      "−(μ(a,a)+μ(a,b))=−(1−1)=0이다.",
      "0",
      "1",
      "−1"
    ],
    "en": [
      "On the chain \\(a<b<c\\), what is \\(\\mu(a,c)\\)?",
      "The recurrence gives \\(-(\\mu(a,a)+\\mu(a,b))=-(1-1)=0\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ]
  },
  "di-mobius.legacy-4": {
    "source": [
      "f(x)=Σᵧ≤ₓg(y)인 유한 부분순서에서 g(x)는?",
      "제타 함수로 누적한 값을 뫼비우스 역원으로 되돌린다.",
      "Σᵧ≤ₓ μ(y,x)f(y)",
      "Σᵧ≥ₓ f(y)",
      "μ(x,x)f(x)만"
    ],
    "en": [
      "In a finite poset, if \\(f(x)=\\sum_{y\\le x}g(y)\\), what is \\(g(x)\\)?",
      "Applying the Möbius inverse undoes summation by the zeta function.",
      "\\(\\sum_{y\\le x}\\mu(y,x)f(y)\\)",
      "\\(\\sum_{y\\ge x}f(y)\\)",
      "Only \\(\\mu(x,x)f(x)\\)"
    ]
  },
  "di-mobius.legacy-5": {
    "source": [
      "서로 비교 불가능한 원소들의 집합은?",
      "반사슬에서는 서로 다른 어느 쌍도 순서 관계가 없다.",
      "반사슬",
      "선형 확장",
      "아이디얼 전체"
    ],
    "en": [
      "What is a set of pairwise incomparable elements called?",
      "No two distinct elements of an antichain are comparable.",
      "An antichain",
      "A linear extension",
      "The collection of all order ideals"
    ]
  },
  "di-ordinary.legacy-1": {
    "source": [
      "크기가 양수인 구조 클래스 A의 보통생성함수가 A(z)다. A-구조의 유한 순서열(빈 열 포함)의 생성함수는?",
      "길이 k에 대한 A(z)ᵏ을 모두 더한 기하급수다.",
      "1/(1−A(z))",
      "exp(A(z))",
      "1+A(z)만"
    ],
    "en": [
      "Let \\(A(z)\\) be the ordinary generating function of a class of positive-size structures. What is the generating function for finite sequences of these structures, including the empty sequence?",
      "Sum the geometric series of contributions \\(A(z)^k\\) from sequences of length \\(k\\).",
      "\\(1/(1-A(z))\\)",
      "\\(\\exp(A(z))\\)",
      "Only \\(1+A(z)\\)"
    ]
  },
  "di-ordinary.legacy-2": {
    "source": [
      "순서 있는 두 구조 (a,b)의 크기를 두 크기의 합으로 정의하면 보통생성함수는?",
      "합성곱 계수가 크기 분할에 따른 두 선택을 센다.",
      "A(z)B(z)",
      "A(z)+B(z)",
      "A(z)∘B(z)"
    ],
    "en": [
      "If the size of an ordered pair \\((a,b)\\) is the sum of its component sizes, what is its ordinary generating function?",
      "The convolution counts pairs across all splits of the total size.",
      "\\(A(z)B(z)\\)",
      "\\(A(z)+B(z)\\)",
      "\\(A(z)\\circ B(z)\\)"
    ]
  },
  "di-ordinary.legacy-3": {
    "source": [
      "서로 겹치지 않는 두 클래스의 합집합의 보통생성함수는?",
      "크기 n인 대상 수를 겹침 없이 더한다.",
      "A(z)+B(z)",
      "A(z)B(z)",
      "A(z)/B(z)"
    ],
    "en": [
      "What is the ordinary generating function of the disjoint union of two classes?",
      "Add the object counts for each size \\(n\\) without double-counting.",
      "\\(A(z)+B(z)\\)",
      "\\(A(z)B(z)\\)",
      "\\(A(z)/B(z)\\)"
    ]
  },
  "di-ordinary.legacy-4": {
    "source": [
      "한 칸짜리 타일과 두 칸짜리 타일로 만든 유한 순서열의 생성함수는?",
      "타일 하나의 생성함수 z+z²에 순서열 구성을 쓴다.",
      "1/(1−z−z²)",
      "1/((1−z)(1−z²))",
      "1+z+z²"
    ],
    "en": [
      "What is the generating function for finite sequences of tiles of lengths one and two?",
      "Apply the sequence construction to the single-tile generating function \\(z+z^2\\).",
      "\\(1/(1-z-z^2)\\)",
      "\\(1/((1-z)(1-z^2))\\)",
      "\\(1+z+z^2\\)"
    ]
  },
  "di-ordinary.legacy-5": {
    "source": [
      "생성함수 A(z)=1/(1−z)²의 zⁿ 계수는?",
      "두 기하급수의 곱에서 두 지수의 합이 n인 경우는 n+1개다.",
      "n+1",
      "n!",
      "2ⁿ"
    ],
    "en": [
      "What is the coefficient of \\(z^n\\) in \\(A(z)=1/(1-z)^2\\)?",
      "The product of two geometric series has \\(n+1\\) pairs of exponents that sum to \\(n\\).",
      "\\(n+1\\)",
      "\\(n!\\)",
      "\\(2^n\\)"
    ]
  },
  "di-phase.legacy-1": {
    "source": [
      "G(n,c/n)의 평균 차수는 n→∞에서 어디로 가는가?",
      "정점의 평균 차수는 (n−1)c/n이다.",
      "c",
      "c/n",
      "c²"
    ],
    "en": [
      "What does the expected average degree of \\(G(n,c/n)\\) tend to as \\(n\\to\\infty\\)?",
      "The expected degree of a vertex is \\((n-1)c/n\\).",
      "\\(c\\)",
      "\\(c/n\\)",
      "\\(c^2\\)"
    ]
  },
  "di-phase.legacy-2": {
    "source": [
      "G(n,c/n)에서 고정 상수 c가 1을 아래에서 위로 넘을 때 나타나는 것은?",
      "분지 과정의 평균 자손 수가 1을 넘는 문턱이다.",
      "선형 크기의 거대 연결 성분",
      "즉각적인 완전그래프",
      "항상 연결된 그래프"
    ],
    "en": [
      "What emerges in \\(G(n,c/n)\\) as the fixed parameter \\(c\\) crosses \\(1\\) from below?",
      "This is where the branching process's mean number of offspring exceeds \\(1\\).",
      "A giant connected component of linear size",
      "An immediate complete graph",
      "A graph that is always connected"
    ]
  },
  "di-phase.legacy-3": {
    "source": [
      "고정 c<1일 때 G(n,c/n)의 최대 성분 크기는 높은 확률로 어떤 크기 이하인가?",
      "아임계 분지 과정의 성분 크기는 지수 꼬리를 가진다.",
      "상수배 log n",
      "정확히 1",
      "항상 2"
    ],
    "en": [
      "For fixed \\(c<1\\), what upper bound holds with high probability for the largest component size of \\(G(n,c/n)\\)?",
      "Component sizes are controlled by the exponential tail of a subcritical branching process.",
      "A constant multiple of \\(\\log n\\)",
      "Exactly \\(1\\)",
      "Always \\(2\\)"
    ]
  },
  "di-phase.legacy-4": {
    "source": [
      "c>1의 포아송(c) 분지 과정의 생존 확률 ρ가 만족하는 식은?",
      "소멸 확률 1−ρ를 자손 생성함수의 고정점으로 놓는다.",
      "ρ=1−exp(−cρ)",
      "ρ=exp(cρ)",
      "ρ=1/c"
    ],
    "en": [
      "For \\(c>1\\), what equation is satisfied by the survival probability \\(\\rho\\) of a Poisson-\\(c\\) branching process?",
      "The extinction probability \\(1-\\rho\\) is a fixed point of the offspring generating function.",
      "\\(\\rho=1-e^{-c\\rho}\\)",
      "\\(\\rho=e^{c\\rho}\\)",
      "\\(\\rho=1/c\\)"
    ]
  },
  "di-phase.legacy-5": {
    "source": [
      "G(n,p) 임계창 p=1/n+λn^(−4/3)에서 가장 큰 성분 크기의 전형적 척도는?",
      "임계창에서는 아임계의 로그 규모와 초임계의 선형 규모 사이인 n의 2/3승 척도가 나온다.",
      "n^(2/3)",
      "log n",
      "n²"
    ],
    "en": [
      "In the critical window \\(p=1/n+\\lambda n^{-4/3}\\) for \\(G(n,p)\\), what is the typical scale of the largest component?",
      "The critical scale \\(n^{2/3}\\) lies between the logarithmic subcritical scale and the linear supercritical scale.",
      "\\(n^{2/3}\\)",
      "\\(\\log n\\)",
      "\\(n^2\\)"
    ]
  },
  "di-poisson.legacy-1": {
    "source": [
      "독립적인 희귀 사건 n개의 각 확률이 λ/n이다. n→∞일 때 하나도 안 일어날 확률의 극한은?",
      "확률 (1−λ/n)ⁿ은 exp(−λ)로 간다.",
      "exp(−λ)",
      "1−λ가 항상 성립",
      "λ"
    ],
    "en": [
      "There are \\(n\\) independent rare events, each of probability \\(\\lambda/n\\). What is the limiting probability that none occurs as \\(n\\to\\infty\\)?",
      "The probability \\((1-\\lambda/n)^n\\) tends to \\(e^{-\\lambda}\\).",
      "\\(e^{-\\lambda}\\)",
      "It is always \\(1-\\lambda\\).",
      "\\(\\lambda\\)"
    ]
  },
  "di-poisson.legacy-2": {
    "source": [
      "평균 λ인 포아송 변수 X에서 P(X=1)은?",
      "확률 질량 e^(−λ)λᵏ/k!에 k=1을 대입한다.",
      "λe^(−λ)",
      "e^(−λ)",
      "λ²e^(−λ)/2"
    ],
    "en": [
      "If \\(X\\) is Poisson with mean \\(\\lambda\\), what is \\(\\Pr(X=1)\\)?",
      "Substitute \\(k=1\\) into the mass function \\(e^{-\\lambda}\\lambda^k/k!\\).",
      "\\(\\lambda e^{-\\lambda}\\)",
      "\\(e^{-\\lambda}\\)",
      "\\(\\lambda^2e^{-\\lambda}/2\\)"
    ]
  },
  "di-poisson.legacy-3": {
    "source": [
      "얀손 부등식에서 겹침 항 Δ가 기록하는 것은?",
      "독립 희귀 사건에서 벗어나는 국소 중첩을 추적한다.",
      "기초 변수 집합이 겹치는 패턴 쌍의 동시 출현 확률 합",
      "모든 정점의 차수 합",
      "기댓값의 역수"
    ],
    "en": [
      "What does the overlap term \\(\\Delta\\) in Janson's inequality measure?",
      "It tracks the local overlaps that keep the rare events from being independent.",
      "The sum of joint occurrence probabilities for pairs of patterns that share underlying variables",
      "The sum of the vertex degrees",
      "The reciprocal of the expectation"
    ]
  },
  "di-poisson.legacy-4": {
    "source": [
      "G(n,c/n)에서 삼각형 수의 기댓값은 어떤 값으로 가는가?",
      "C(n,3)(c/n)³의 극한이다.",
      "c³/6",
      "c³n/6",
      "0인 경우뿐"
    ],
    "en": [
      "What does the expected number of triangles in \\(G(n,c/n)\\) tend to?",
      "Take the limit of \\(\\binom n3(c/n)^3\\).",
      "\\(c^3/6\\)",
      "\\(c^3n/6\\)",
      "Only \\(0\\)"
    ]
  },
  "di-poisson.legacy-5": {
    "source": [
      "포아송(λ) 변수의 두 번째 계승 모멘트 E[X(X−1)]는?",
      "보통의 2차 모멘트에서 평균을 빼면 λ²가 남는다.",
      "λ²",
      "λ²+λ",
      "λ"
    ],
    "en": [
      "What is the second factorial moment \\(\\mathbb E[X(X-1)]\\) for \\(X\\) with a Poisson distribution of mean \\(\\lambda\\)?",
      "Subtract the mean from the ordinary second moment to get \\(\\lambda^2\\).",
      "\\(\\lambda^2\\)",
      "\\(\\lambda^2+\\lambda\\)",
      "\\(\\lambda\\)"
    ]
  },
  "di-poles.legacy-1": {
    "source": [
      "1/(1−3z)의 원점 테일러 계수 [zⁿ]은?",
      "가장 가까운 단순극은 1/3이고 기하급수를 전개한다.",
      "3ⁿ",
      "3^(−n)",
      "n3ⁿ"
    ],
    "en": [
      "What is \\([z^n]\\,1/(1-3z)\\) in the Taylor expansion about zero?",
      "The nearest pole is simple, at \\(1/3\\); expand the geometric series.",
      "\\(3^n\\)",
      "\\(3^{-n}\\)",
      "\\(n3^n\\)"
    ]
  },
  "di-poles.legacy-2": {
    "source": [
      "1/(1−z/ρ)²에서 [zⁿ]는? ρ>0이다.",
      "이중극의 계수는 (n+1)에 기하 성장 인자를 곱한 값이다.",
      "(n+1)ρ^(−n)",
      "ρ^(−2n)",
      "n²ρⁿ"
    ],
    "en": [
      "For \\(\\rho>0\\), what is \\([z^n](1-z/\\rho)^{-2}\\)?",
      "The double pole gives an \\(n+1\\) factor times the geometric growth factor.",
      "\\((n+1)\\rho^{-n}\\)",
      "\\(\\rho^{-2n}\\)",
      "\\(n^2\\rho^n\\)"
    ]
  },
  "di-poles.legacy-3": {
    "source": [
      "분자와 상쇄가 없는 유리함수의 원점 수렴반경은?",
      "원점 테일러 급수는 첫 특이점까지 해석적이다.",
      "원점에서 가장 가까운 극까지의 거리",
      "모든 극 거리의 평균",
      "가장 먼 극까지의 거리"
    ],
    "en": [
      "For a rational function with no cancellation of its poles, what is the radius of convergence about zero?",
      "The Taylor series extends analytically up to the first singularity.",
      "The distance from zero to the nearest pole",
      "The mean distance of the poles from zero",
      "The distance to the farthest pole"
    ]
  },
  "di-poles.legacy-4": {
    "source": [
      "1/(1−z²)의 1과 −1 두 지배적 극이 만드는 계수 패턴은?",
      "동일한 절댓값의 특이점들이 기여해 주기성이 나타난다.",
      "짝수 차수는 1, 홀수 차수는 0",
      "모든 계수가 2",
      "모든 홀수 차수가 −1"
    ],
    "en": [
      "What coefficient pattern is produced by the two dominant poles \\(1,-1\\) of \\(1/(1-z^2)\\)?",
      "The contributions of singularities at the same distance from zero produce a periodic pattern.",
      "The even-degree coefficients are \\(1\\), and the odd-degree coefficients are \\(0\\).",
      "All coefficients are \\(2\\).",
      "All odd-degree coefficients are \\(-1\\)."
    ]
  },
  "di-poles.legacy-5": {
    "source": [
      "ρ가 단순극이고 F(z)의 유수는 r이다. 극항 r/(z−ρ)의 zⁿ 계수는?",
      "극항을 (−r/ρ)/(1−z/ρ)로 쓴다.",
      "−rρ^(−n−1)",
      "rρⁿ",
      "r·nρ^(−n)"
    ],
    "en": [
      "Suppose \\(F\\) has a simple pole \\(\\rho\\) with residue \\(r\\). What is the coefficient of \\(z^n\\) in the pole term \\(r/(z-\\rho)\\)?",
      "Rewrite the term as \\((-r/\\rho)/(1-z/\\rho)\\).",
      "\\(-r\\rho^{-n-1}\\)",
      "\\(r\\rho^n\\)",
      "\\(rn\\rho^{-n}\\)"
    ]
  },
  "di-quasirandom.legacy-1": {
    "source": [
      "고밀도 G(n,p)에서 크기 u인 정점 부분집합 내부의 기준 변 개수는?",
      "가능한 쌍마다 변이 있을 확률이 p다.",
      "p·C(u,2)",
      "p·u²",
      "p²·C(u,2)"
    ],
    "en": [
      "In a dense \\(G(n,p)\\), what is the expected edge count within a fixed subset of \\(u\\) vertices?",
      "Each possible pair gives an edge with probability \\(p\\).",
      "\\(p\\binom u2\\)",
      "\\(pu^2\\)",
      "\\(p^2\\binom u2\\)"
    ]
  },
  "di-quasirandom.legacy-2": {
    "source": [
      "변 밀도만 맞추어도 준무작위성이 보장되지 않는 예는?",
      "전체 밀도는 약 1/2이지만 두 블록 사이에는 변이 하나도 없다.",
      "두 개의 같은 크기 완전그래프의 서로소 합",
      "각 쌍을 독립 추출한 모형만",
      "모든 정점에 같은 이름을 준 그래프"
    ],
    "en": [
      "Which example shows that matching the overall edge density does not guarantee quasirandomness?",
      "Its overall density is about \\(1/2\\), but no edges cross between the two blocks.",
      "The disjoint union of two equal-sized cliques",
      "Only a model selecting pairs independently",
      "A graph with every vertex given the same label"
    ]
  },
  "di-quasirandom.legacy-3": {
    "source": [
      "G(n,p)의 서로 다른 두 고정 정점의 공통 이웃 수 기댓값은?",
      "다른 정점이 공통 이웃이 되려면 두 변이 존재해야 한다.",
      "(n−2)p²",
      "(n−2)p",
      "2np"
    ],
    "en": [
      "What is the expected number of common neighbors of two fixed distinct vertices in \\(G(n,p)\\)?",
      "Every other vertex is a common neighbor only if both corresponding edges occur.",
      "\\((n-2)p^2\\)",
      "\\((n-2)p\\)",
      "\\(2np\\)"
    ]
  },
  "di-quasirandom.legacy-4": {
    "source": [
      "상수 p의 G(n,p)에서 네 개의 서로 다른 고정 정점을 순서대로 이은 4-사이클의 네 변이 모두 있을 확률은?",
      "사이클의 네 변만 요구하므로 대각선의 유무는 자유다.",
      "p⁴",
      "p⁶",
      "4p"
    ],
    "en": [
      "For four fixed distinct vertices in a specified cyclic order in \\(G(n,p)\\), what is the probability that all four cycle edges are present?",
      "Only the four cycle edges are required; either diagonal may be present or absent.",
      "\\(p^4\\)",
      "\\(p^6\\)",
      "\\(4p\\)"
    ]
  },
  "di-quasirandom.legacy-5": {
    "source": [
      "정규 그래프의 expander mixing 부등식에서 부분집합 사이 변 개수 오차를 제어하는 것은?",
      "상수 벡터에 수직인 공간의 스펙트럼이 균일 밀도에서의 편차를 제어한다.",
      "비자명 인접 고유값의 최대 절댓값",
      "정점 번호의 최댓값",
      "평균 경로 길이만"
    ],
    "en": [
      "What controls the edge-count error between subsets in the expander mixing inequality for a regular graph?",
      "The spectrum on the subspace orthogonal to the constant vector controls the deviation from uniform density.",
      "The largest absolute value of a nontrivial adjacency eigenvalue",
      "The largest vertex label",
      "Only the average path length"
    ]
  },
  "di-ramsey.legacy-1": {
    "source": [
      "K₆의 변을 두 색으로 칠한다. 한 정점에서 같은 색으로 뻗는 변이 적어도 몇 개인가?",
      "다섯 변을 두 색으로 나누므로 어느 색은 세 개 이상이다.",
      "3",
      "2",
      "4"
    ],
    "en": [
      "Color the edges of \\(K_6\\) with two colors. At any chosen vertex, at least how many incident edges must share a color?",
      "Five incident edges are split between two colors, so at least three have one color.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "di-ramsey.legacy-2": {
    "source": [
      "K₆에서 한 꼭짓점 v의 세 이웃이 모두 빨간 변으로 v에 연결된다. 이 세 이웃 사이에 빨간 변이 하나도 없다면?",
      "완전그래프의 이웃 사이 세 변이 모두 파랗다.",
      "세 이웃이 파란 삼각형을 이룬다",
      "v를 포함하는 파란 삼각형이 생긴다",
      "빨간 K₄가 생긴다"
    ],
    "en": [
      "In a red-blue coloring of \\(K_6\\), three neighbors are joined to \\(v\\) by red edges. What follows if none of the edges between those three neighbors is red?",
      "The complete graph has all three mutual edges among the neighbors; each is blue.",
      "The three neighbors form a blue triangle.",
      "There is a blue triangle containing \\(v\\).",
      "There is a red \\(K_4\\)."
    ]
  },
  "di-ramsey.legacy-3": {
    "source": [
      "K₅에서 빨간 변이 5-사이클이고 나머지는 파랗다. 단색 삼각형 수는?",
      "5-사이클과 그 여그래프는 모두 삼각형이 없는 5-사이클이다.",
      "0",
      "1",
      "5"
    ],
    "en": [
      "The red edges in \\(K_5\\) form a \\(5\\)-cycle and the other edges are blue. How many monochromatic triangles are there?",
      "A \\(5\\)-cycle and its complement are both triangle-free \\(5\\)-cycles.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(5\\)"
    ]
  },
  "di-ramsey.legacy-4": {
    "source": [
      "R(3,3)=6을 독립집합과 클릭으로 표현하면?",
      "빨간 변을 원래 그래프의 변으로 두면 파란 클릭은 독립집합이 된다.",
      "6정점 그래프에는 크기 3인 클릭 또는 독립집합이 있다",
      "모든 6정점 그래프가 삼각형을 가진다",
      "6정점 그래프는 항상 3색으로 칠해진다"
    ],
    "en": [
      "How can \\(R(3,3)=6\\) be expressed in terms of cliques and independent sets?",
      "If red edges are the edges of the given graph, a blue clique is an independent set in that graph.",
      "Every graph on six vertices has a clique or an independent set of size three.",
      "Every graph on six vertices contains a triangle.",
      "Every graph on six vertices is \\(3\\)-colorable."
    ]
  },
  "di-ramsey.legacy-5": {
    "source": [
      "R(2,k)는 k≥2에서 얼마인가?",
      "k정점에서 빨간 변이 없으면 전부 파란 Kₖ다. 전부 파란 Kₖ₋₁은 하한 예다.",
      "k",
      "2k",
      "k+1"
    ],
    "en": [
      "What is \\(R(2,k)\\) for \\(k\\ge2\\)?",
      "If there is no red edge on \\(k\\) vertices, there is a blue \\(K_k\\). An all-blue \\(K_{k-1}\\) gives the lower bound.",
      "\\(k\\)",
      "\\(2k\\)",
      "\\(k+1\\)"
    ]
  },
  "di-randomgraph.legacy-1": {
    "source": [
      "G(n,p)에서 한 고정 정점 차수의 분포는?",
      "다른 n−1개 정점으로 가는 변을 독립 추출한다.",
      "Bin(n−1,p)",
      "Bin(n,p²)",
      "Poisson(n)가 항상 정확하다"
    ],
    "en": [
      "What is the degree distribution of a fixed vertex in \\(G(n,p)\\)?",
      "The edges to the other \\(n-1\\) vertices are selected independently.",
      "\\(\\operatorname{Bin}(n-1,p)\\)",
      "\\(\\operatorname{Bin}(n,p^2)\\)",
      "\\(\\operatorname{Poisson}(n)\\) exactly, for every \\(n,p\\)"
    ]
  },
  "di-randomgraph.legacy-2": {
    "source": [
      "G(n,p)의 고립 정점 수 기댓값은?",
      "정점 하나의 모든 접속 변이 없어야 한다.",
      "n(1−p)^(n−1)",
      "np^(n−1)",
      "n(1−p)"
    ],
    "en": [
      "What is the expected number of isolated vertices in \\(G(n,p)\\)?",
      "For a vertex to be isolated, all its incident edges must be absent.",
      "\\(n(1-p)^{n-1}\\)",
      "\\(np^{n-1}\\)",
      "\\(n(1-p)\\)"
    ]
  },
  "di-randomgraph.legacy-3": {
    "source": [
      "G(n,m)에서 무엇이 고정되는가?",
      "가능한 변 중 정확히 m개를 균등하게 골라 의존성이 생긴다.",
      "전체 변 수 m",
      "모든 정점 차수 m",
      "각 변의 독립성"
    ],
    "en": [
      "What is fixed in \\(G(n,m)\\)?",
      "Choosing exactly \\(m\\) possible edges uniformly makes the edge indicators dependent.",
      "The total number \\(m\\) of edges",
      "Every vertex has degree \\(m\\).",
      "Independence of the edge indicators"
    ]
  },
  "di-randomgraph.legacy-4": {
    "source": [
      "G(n,p)에서 정점 4개로 지정한 집합이 K₄를 이룰 확률은?",
      "정점 쌍 6개의 변이 모두 있어야 한다.",
      "p⁶",
      "p⁴",
      "6p"
    ],
    "en": [
      "What is the probability that a fixed set of four vertices spans \\(K_4\\) in \\(G(n,p)\\)?",
      "All six edges between the four vertices must be present.",
      "\\(p^6\\)",
      "\\(p^4\\)",
      "\\(6p\\)"
    ]
  },
  "di-randomgraph.legacy-5": {
    "source": [
      "같은 균등 난수 Uₑ로 Uₑ≤p일 때 변을 넣는다. p₁≤p₂이면 어떻게 되는가?",
      "문턱을 높이면 이미 선택된 변은 유지된다.",
      "p₁ 그래프가 p₂ 그래프의 부분그래프다",
      "두 그래프가 항상 독립이다",
      "p₁ 그래프의 변이 더 많다"
    ],
    "en": [
      "Use the same uniform random variables \\(U_e\\) to include each edge when \\(U_e\\le p\\). If \\(p_1\\le p_2\\), what happens?",
      "Increasing the threshold preserves each edge that was already selected.",
      "The graph at \\(p_1\\) is a subgraph of the graph at \\(p_2\\).",
      "The two graphs are always independent.",
      "The graph at \\(p_1\\) has more edges."
    ]
  },
  "di-rational-apps.legacy-1": {
    "source": [
      "길이 1과 2 타일의 배열 생성함수 1/(1−z−z²)의 양의 지배적 극은?",
      "분모의 양의 근을 택하면 다른 근보다 원점에 가깝다.",
      "(√5−1)/2",
      "(1+√5)/2",
      "1/2"
    ],
    "en": [
      "What is the positive dominant pole of \\(1/(1-z-z^2)\\), the generating function for sequences of tiles of lengths one and two?",
      "The positive root of the denominator is closer to zero than the other root.",
      "\\((\\sqrt5-1)/2\\)",
      "\\((1+\\sqrt5)/2\\)",
      "\\(1/2\\)"
    ]
  },
  "di-rational-apps.legacy-2": {
    "source": [
      "빨간 글자 하나와 파란 글자 두 종류로 만드는 길이 n 문자열이 3ⁿ개다. 전체 OGF의 지배적 극은?",
      "OGF는 1/(1−3z)다.",
      "1/3",
      "3",
      "1/√3"
    ],
    "en": [
      "There are \\(3^n\\) length-\\(n\\) strings made from one red letter and two types of blue letters. What is the dominant pole of their ordinary generating function?",
      "The ordinary generating function is \\(1/(1-3z)\\).",
      "\\(1/3\\)",
      "\\(3\\)",
      "\\(1/\\sqrt3\\)"
    ]
  },
  "di-rational-apps.legacy-3": {
    "source": [
      "상태 전이행렬 M으로 센 길이 n 보행 수가 (Mⁿ)ᵢⱼ이다. 그 OGF는 어느 행렬의 (i,j) 성분인가?",
      "행렬 기하급수 ΣzⁿMⁿ를 합한다.",
      "(I−zM)⁻¹",
      "I+Mⁿ",
      "(M−zI)ⁿ"
    ],
    "en": [
      "If the number of length-\\(n\\) walks from \\(i\\) to \\(j\\) is \\((M^n)_{ij}\\) for a transition matrix \\(M\\), the ordinary generating function is the \\((i,j)\\)-entry of which matrix?",
      "Sum the matrix geometric series \\(\\sum z^n M^n\\).",
      "\\((I-zM)^{-1}\\)",
      "\\(I+M^n\\)",
      "\\((M-zI)^n\\)"
    ]
  },
  "di-rational-apps.legacy-4": {
    "source": [
      "1/(1−2z)와 1/(1−3z)를 더한 함수의 n번째 계수에서 n→∞에 지배적인 항은?",
      "가까운 극 1/3이 만들어 내는 지수 성장이 빠르다.",
      "3ⁿ",
      "2ⁿ",
      "6ⁿ"
    ],
    "en": [
      "Which term dominates the \\(n\\)th coefficient of \\(1/(1-2z)+1/(1-3z)\\) as \\(n\\to\\infty\\)?",
      "The pole at \\(1/3\\) is closer to zero and produces faster exponential growth.",
      "\\(3^n\\)",
      "\\(2^n\\)",
      "\\(6^n\\)"
    ]
  },
  "di-rational-apps.legacy-5": {
    "source": [
      "양의 부분 크기가 1 또는 3인 순서 있는 합성의 OGF는 1/(1−z−z³)이다. 지수 성장률은?",
      "계수의 지수 성장은 수렴반경의 역수로 정해진다.",
      "양의 지배적 극의 역수",
      "양의 지배적 극 그 자체",
      "항상 3"
    ],
    "en": [
      "Compositions with parts of size one or three have ordinary generating function \\(1/(1-z-z^3)\\). What is the exponential growth rate?",
      "The exponential growth rate is the reciprocal of the radius of convergence.",
      "The reciprocal of the positive dominant pole",
      "The positive dominant pole itself",
      "Always \\(3\\)"
    ]
  },
  "di-rational-series.legacy-1": {
    "source": [
      "충분히 큰 n에서 상수 계수 선형 점화식을 만족하는 수열의 OGF는?",
      "점화식 계수로 만든 다항식을 OGF에 곱하면 유한한 초기항만 남는다.",
      "유리함수",
      "반드시 다항식",
      "항상 지수함수"
    ],
    "en": [
      "What kind of ordinary generating function does a sequence have if it satisfies a constant-coefficient linear recurrence for all sufficiently large \\(n\\)?",
      "Multiplying the generating function by the polynomial from the recurrence cancels all but finitely many initial terms.",
      "A rational function",
      "Necessarily a polynomial",
      "Always an exponential function"
    ]
  },
  "di-rational-series.legacy-2": {
    "source": [
      "a₀=1, a₁=3, aₙ=3aₙ₋₁−2aₙ₋₂의 OGF는?",
      "분모를 곱하면 상수항 1이고 z항은 3−3=0이다.",
      "1/(1−3z+2z²)",
      "(1+3z)/(1−2z)",
      "1/(1+3z+2z²)"
    ],
    "en": [
      "What is the ordinary generating function for \\(a_0=1,\\ a_1=3,\\ a_n=3a_{n-1}-2a_{n-2}\\)?",
      "After multiplying by the denominator, the constant term is \\(1\\) and the linear coefficient is \\(3-3=0\\).",
      "\\(1/(1-3z+2z^2)\\)",
      "\\((1+3z)/(1-2z)\\)",
      "\\(1/(1+3z+2z^2)\\)"
    ]
  },
  "di-rational-series.legacy-3": {
    "source": [
      "유한 유향 그래프의 인접행렬 M에서 길이 n인 i→j 보행 수는?",
      "중간 정점을 합산하는 행렬곱이 보행 연결과 같다.",
      "(Mⁿ)ᵢⱼ",
      "(nM)ᵢⱼ",
      "(Mᵢⱼ)ⁿ"
    ],
    "en": [
      "For a finite directed graph with adjacency matrix \\(M\\), how many walks of length \\(n\\) go from \\(i\\) to \\(j\\)?",
      "Matrix multiplication sums over the intermediate vertices connecting the walks.",
      "\\((M^n)_{ij}\\)",
      "\\((nM)_{ij}\\)",
      "\\((M_{ij})^n\\)"
    ]
  },
  "di-rational-series.legacy-4": {
    "source": [
      "1/(1−z³)의 계수열은?",
      "전개는 1+z³+z⁶+…이다.",
      "1,0,0,1,0,0,…",
      "1,1,1,…",
      "0,1,1,0,1,1,…"
    ],
    "en": [
      "What is the coefficient sequence of \\(1/(1-z^3)\\)?",
      "The expansion is \\(1+z^3+z^6+\\cdots\\).",
      "\\(1,0,0,1,0,0,\\ldots\\)",
      "\\(1,1,1,\\ldots\\)",
      "\\(0,1,1,0,1,1,\\ldots\\)"
    ]
  },
  "di-rational-series.legacy-5": {
    "source": [
      "유리 OGF에서 서로 다른 근에 대응하는 계수항의 전형적인 꼴은?",
      "부분분수 분해에서 극의 차수가 다항식 차수를 정한다.",
      "다항식 P(n)과 지수 λⁿ의 곱들의 유한합",
      "모든 n에 대해 n!",
      "반드시 단 하나의 상수"
    ],
    "en": [
      "What form do coefficients of a rational ordinary generating function typically have from its distinct poles?",
      "In the partial-fraction decomposition, the order of each pole determines the corresponding polynomial degree.",
      "A finite sum of terms \\(P(n)\\lambda^n\\), with \\(P\\) a polynomial",
      "\\(n!\\) for all \\(n\\)",
      "Necessarily a single constant"
    ]
  },
  "di-saddle.legacy-1": {
    "source": [
      "비음수 Taylor 계수를 갖는 F가 수렴반경 안의 0<r에서 수렴할 때 어떤 상한을 얻는가?",
      "F(r)의 모든 항이 비음수이고 n번째 항만 남겨도 상한을 준다.",
      "[zⁿ]F(z)≤F(r)/rⁿ",
      "[zⁿ]F(z)≤rⁿ/F(r)",
      "[zⁿ]F(z)=F(r) 항상"
    ],
    "en": [
      "Suppose \\(F\\) has nonnegative Taylor coefficients and \\(0<r\\) lies within its radius of convergence. What upper bound is available?",
      "Since all terms of \\(F(r)\\) are nonnegative, its \\(n\\)th term is at most the entire sum.",
      "\\([z^n]F(z)\\le F(r)/r^n\\)",
      "\\([z^n]F(z)\\le r^n/F(r)\\)",
      "Always \\([z^n]F(z)=F(r)\\)"
    ]
  },
  "di-saddle.legacy-2": {
    "source": [
      "F(r)/rⁿ을 최소화할 양의 내부 안장점 r의 방정식은?",
      "로그를 취한 함수의 미분을 0으로 둔다.",
      "rF′(r)/F(r)=n",
      "F′(r)=0",
      "F(r)=rⁿ"
    ],
    "en": [
      "What equation must a positive interior saddle point \\(r\\) minimizing \\(F(r)/r^n\\) satisfy?",
      "Take the logarithm and set its derivative to zero.",
      "\\(rF'(r)/F(r)=n\\)",
      "\\(F'(r)=0\\)",
      "\\(F(r)=r^n\\)"
    ]
  },
  "di-saddle.legacy-3": {
    "source": [
      "F(z)=exp(z)에서 a(r)=rF′(r)/F(r)=n인 r은?",
      "F′=F이므로 a(r)=r이다.",
      "n",
      "√n",
      "log n"
    ],
    "en": [
      "For \\(F(z)=\\exp(z)\\), which \\(r\\) satisfies \\(a(r)=rF'(r)/F(r)=n\\)?",
      "Since \\(F'=F\\), we have \\(a(r)=r\\).",
      "\\(n\\)",
      "\\(\\sqrt n\\)",
      "\\(\\log n\\)"
    ]
  },
  "di-saddle.legacy-4": {
    "source": [
      "안장점 근방에서 위상의 음의 이차항이 적분의 주도항일 때 어떤 적분이 나타나는가?",
      "선형항이 사라지고 국소 모양이 exp(−cθ²)로 근사된다.",
      "가우스 적분",
      "조화급수",
      "주기가 고정된 유한합"
    ],
    "en": [
      "What integral arises when a negative quadratic term in the phase controls the main contribution near a saddle point?",
      "The linear term vanishes, and the local integrand is approximated by \\(\\exp(-c\\theta^2)\\).",
      "A Gaussian integral",
      "A harmonic series",
      "A finite sum of fixed period"
    ]
  },
  "di-saddle.legacy-5": {
    "source": [
      "표준 안장점 근사에서 원의 나머지 호에 대한 지배 조건이 필요한 이유는?",
      "다른 호에서 같은 크기 기여가 있으면 단일 안장점 근사만으로 부족하다.",
      "국소 가우스 근사 밖의 기여가 무시 가능함을 보이기 위해",
      "함수의 모든 계수를 1로 만들기 위해",
      "적분 경로가 닫히지 않도록 하려고"
    ],
    "en": [
      "Why does the standard saddle-point approximation require a dominance condition on the rest of the circle?",
      "A single saddle approximation is inadequate when other arcs contribute on the same scale.",
      "To show the contribution outside the local Gaussian region is negligible",
      "To make every coefficient of the function \\(1\\)",
      "To prevent the integration contour from closing"
    ]
  },
  "di-second-moment.legacy-1": {
    "source": [
      "X≥0이고 0<E[X²]<∞이다. 코시–슈바르츠로 얻는 P(X>0)의 하한은?",
      "X=X·1_{X>0}에 부등식을 적용한다.",
      "E[X]²/E[X²]",
      "E[X²]/E[X]²",
      "Var(X)/E[X²]"
    ],
    "en": [
      "Suppose \\(X\\ge0\\) and \\(0<\\mathbb E[X^2]<\\infty\\). What lower bound on \\(\\Pr(X>0)\\) follows from Cauchy–Schwarz?",
      "Apply the inequality to \\(X\\) and \\(\\mathbf 1_{\\{X>0\\}}\\), using \\(X=X\\mathbf 1_{\\{X>0\\}}\\).",
      "\\(\\frac{\\mathbb E[X]^2}{\\mathbb E[X^2]}\\)",
      "\\(\\frac{\\mathbb E[X^2]}{\\mathbb E[X]^2}\\)",
      "\\(\\frac{\\operatorname{Var}(X)}{\\mathbb E[X^2]}\\)"
    ]
  },
  "di-second-moment.legacy-2": {
    "source": [
      "E[X]>0인 개수 변수에서 Var(X)/E[X]²→0이다. 체비쇼프로 알 수 있는 것은?",
      "X=0이면 평균에서 적어도 평균만큼 벗어난다.",
      "P(X=0)→0",
      "P(X=0)→1",
      "X가 항상 상수다"
    ],
    "en": [
      "For a count \\(X\\) with positive mean, suppose \\(\\operatorname{Var}(X)/\\mathbb E[X]^2\\to0\\). What follows from Chebyshev's inequality?",
      "On \\(X=0\\), the deviation from the mean is at least the mean itself.",
      "\\(\\Pr(X=0)\\to0\\)",
      "\\(\\Pr(X=0)\\to1\\)",
      "\\(X\\) is always constant."
    ]
  },
  "di-second-moment.legacy-3": {
    "source": [
      "베르누이 지시변수 I가 1일 확률이 p이면 E[I²]은?",
      "I²=I다.",
      "p",
      "p²",
      "p(1−p)"
    ],
    "en": [
      "If a Bernoulli indicator \\(I\\) equals \\(1\\) with probability \\(p\\), what is \\(\\mathbb E[I^2]\\)?",
      "An indicator satisfies \\(I^2=I\\).",
      "\\(p\\)",
      "\\(p^2\\)",
      "\\(p(1-p)\\)"
    ]
  },
  "di-second-moment.legacy-4": {
    "source": [
      "쌍별 독립인 지시변수 n개의 성공 확률이 모두 p다. 합의 분산은?",
      "쌍별 공분산이 0이므로 개별 분산을 더한다.",
      "np(1−p)",
      "n²p(1−p)",
      "np²"
    ],
    "en": [
      "There are \\(n\\) pairwise independent indicators with success probability \\(p\\). What is the variance of their sum?",
      "All pairwise covariances are zero, so add the individual variances.",
      "\\(np(1-p)\\)",
      "\\(n^2p(1-p)\\)",
      "\\(np^2\\)"
    ]
  },
  "di-second-moment.legacy-5": {
    "source": [
      "G(n,p)의 서로 다른 두 삼각형이 한 꼭짓점만 공유한다. 두 출현 지시변수의 공분산은?",
      "필요한 변 집합이 겹치지 않아 두 사건이 독립이다.",
      "0",
      "p⁵−p⁶",
      "p³"
    ],
    "en": [
      "Two distinct triangles in \\(G(n,p)\\) share just one vertex. What is the covariance of their occurrence indicators?",
      "The triangles require disjoint sets of edges, so their occurrences are independent.",
      "\\(0\\)",
      "\\(p^5-p^6\\)",
      "\\(p^3\\)"
    ]
  },
  "di-sieve.legacy-1": {
    "source": [
      "Ω에서 A₁∪A₂∪A₃ 바깥 원소를 셀 때 삼중교집합 항의 부호는?",
      "포함배제에서 피하는 사건을 k개 지정하면 부호는 (−1)ᵏ다.",
      "−",
      "+",
      "0"
    ],
    "en": [
      "When counting elements of \\(\\Omega\\) outside \\(A_1\\cup A_2\\cup A_3\\), what is the sign of the triple-intersection term?",
      "In inclusion-exclusion, an intersection of \\(k\\) forbidden events has sign \\((-1)^k\\).",
      "\\(-\\)",
      "\\(+\\)",
      "\\(0\\)"
    ]
  },
  "di-sieve.legacy-2": {
    "source": [
      "n개의 라벨을 놓는 순열 중 고정점이 없는 개수를 Dₙ이라 하면 Dₙ/n!는 어떤 유한합인가?",
      "고정시킬 k개를 골라 (n−k)!개 순열을 교대 합산한다.",
      "Σₖ₌₀ⁿ (−1)ᵏ/k!",
      "Σₖ₌₀ⁿ 1/k!",
      "1−1/n!"
    ],
    "en": [
      "Let \\(D_n\\) be the number of permutations of \\(n\\) labels with no fixed points. Which finite sum equals \\(D_n/n!\\)?",
      "Choose \\(k\\) labels to fix and count the \\((n-k)!\\) remaining permutations with alternating signs.",
      "\\(\\sum_{k=0}^n(-1)^k/k!\\)",
      "\\(\\sum_{k=0}^n 1/k!\\)",
      "\\(1-1/n!\\)"
    ]
  },
  "di-sieve.legacy-3": {
    "source": [
      "f(n)=Σ(d가 n의 약수)g(d)일 때 g(n)을 되찾는 계수 함수는?",
      "g(n)=Σ(d가 n의 약수)μ(d)f(n/d)가 뫼비우스 반전이다.",
      "뫼비우스 함수 μ",
      "오일러 φ만",
      "약수 개수 τ만"
    ],
    "en": [
      "If \\(f(n)=\\sum_{d\\mid n}g(d)\\), which coefficient function recovers \\(g(n)\\)?",
      "Möbius inversion gives \\(g(n)=\\sum_{d\\mid n}\\mu(d)f(n/d)\\).",
      "The Möbius function \\(\\mu\\)",
      "Only Euler's totient function \\(\\varphi\\)",
      "Only the divisor-counting function \\(\\tau\\)"
    ]
  },
  "di-sieve.legacy-4": {
    "source": [
      "세 집합 A,B,C 가운데 정확히 한 집합에 속하는 원소 수를 낱집합 크기 합으로 시작한다. 쌍교집합 크기의 계수는?",
      "두 집합에만 속한 원소의 최초 기여 2를 0으로 만들어야 한다.",
      "−2",
      "−1",
      "+2"
    ],
    "en": [
      "To count elements in exactly one of \\(A,B,C\\), start with the sum of the three set sizes. What coefficient should multiply the sum of the pairwise intersection sizes?",
      "An element in exactly two sets initially contributes \\(2\\), which must be reduced to zero.",
      "\\(-2\\)",
      "\\(-1\\)",
      "\\(2\\)"
    ]
  },
  "di-sieve.legacy-5": {
    "source": [
      "1부터 30까지 2,3,5와 모두 서로소인 정수 수는?",
      "30−(15+10+6)+(5+3+2)−1=8이다.",
      "8",
      "10",
      "7"
    ],
    "en": [
      "How many integers from \\(1\\) through \\(30\\) are coprime to each of \\(2,3,5\\)?",
      "Inclusion-exclusion gives \\(30-(15+10+6)+(5+3+2)-1=8\\).",
      "\\(8\\)",
      "\\(10\\)",
      "\\(7\\)"
    ]
  },
  "di-spectrum.legacy-1": {
    "source": [
      "무향 단순 그래프의 인접행렬이 실수 고유값만 가지는 이유는?",
      "실대칭행렬에 대한 스펙트럼 정리를 적용한다.",
      "실대칭행렬이기 때문이다",
      "모든 성분이 1이기 때문이다",
      "계수가 정수이면 언제나 그렇다"
    ],
    "en": [
      "Why does the adjacency matrix of a simple undirected graph have only real eigenvalues?",
      "Apply the spectral theorem for real symmetric matrices.",
      "It is a real symmetric matrix.",
      "All of its entries are ones.",
      "Integer entries alone guarantee real eigenvalues."
    ]
  },
  "di-spectrum.legacy-2": {
    "source": [
      "그래프 라플라시안 L=D−A에서 고유값 0의 중복도는?",
      "이차형식 Σ(xᵤ−xᵥ)²가 0인 벡터는 각 성분에서 상수다.",
      "연결 성분 수",
      "변 수",
      "홀수 차수 정점 수"
    ],
    "en": [
      "What is the multiplicity of \\(0\\) as an eigenvalue of the graph Laplacian \\(L=D-A\\)?",
      "The quadratic form \\(\\sum_{uv\\in E}(x_u-x_v)^2\\) vanishes exactly on vectors constant on each component.",
      "The number of connected components",
      "The number of edges",
      "The number of vertices of odd degree"
    ]
  },
  "di-spectrum.legacy-3": {
    "source": [
      "단순 그래프의 인접행렬 A에서 tr(A²)는?",
      "정점에서 이웃으로 갔다 돌아오는 길이 2 닫힌 보행을 센다.",
      "변 수의 두 배",
      "삼각형 수의 세 배",
      "정점 수"
    ],
    "en": [
      "For the adjacency matrix \\(A\\) of a simple graph, what is \\(\\operatorname{tr}(A^2)\\)?",
      "It counts closed walks of length two, traversing an edge and immediately returning.",
      "Twice the number of edges",
      "Three times the number of triangles",
      "The number of vertices"
    ]
  },
  "di-spectrum.legacy-4": {
    "source": [
      "군 Γ의 무향 케일리 그래프에서 S=S⁻¹이고 항등원이 S에 없으며 변이 g와 gs를 잇는다. 모든 정점의 차수는?",
      "g에 서로 다른 생성원 s를 오른쪽에서 곱한 이웃들은 서로 다르다.",
      "S의 원소 수",
      "Γ의 원소 수",
      "군 중심의 크기"
    ],
    "en": [
      "In the undirected Cayley graph of \\(\\Gamma\\), let \\(S=S^{-1}\\) exclude the identity, with edges joining \\(g\\) to \\(gs\\) for \\(s\\in S\\). What is the degree of each vertex?",
      "Right multiplication of \\(g\\) by different elements of \\(S\\) gives distinct neighbors.",
      "The cardinality of \\(S\\)",
      "The cardinality of \\(\\Gamma\\)",
      "The order of the center of \\(\\Gamma\\)"
    ]
  },
  "di-spectrum.legacy-5": {
    "source": [
      "그래프 자기동형에 대응하는 치환행렬 P와 인접행렬 A는 어떤 관계인가?",
      "정점 이름을 바꾸어도 인접성이 보존된다.",
      "PAPᵀ=A",
      "P+A=0",
      "P=A²"
    ],
    "en": [
      "How are the permutation matrix \\(P\\) of a graph automorphism and the adjacency matrix \\(A\\) related?",
      "Relabeling by the automorphism preserves adjacency.",
      "\\(PAP^{\\mathsf T}=A\\)",
      "\\(P+A=0\\)",
      "\\(P=A^2\\)"
    ]
  },
  "di-subgraphs.legacy-1": {
    "source": [
      "유도 부분그래프 G[S]에서 어떤 변을 남기는가?",
      "정점 집합을 고르면 인접 관계까지 정해진다.",
      "양 끝점이 모두 S에 속하는 모든 원래 변",
      "임의로 고른 원래 변 하나",
      "원래 없던 변도 모두"
    ],
    "en": [
      "Which edges remain in the induced subgraph \\(G[S]\\)?",
      "Once the vertex set is chosen, the adjacencies are determined.",
      "All original edges with both endpoints in \\(S\\)",
      "One arbitrarily chosen original edge",
      "All pairs in \\(S\\), even if they were not edges"
    ]
  },
  "di-subgraphs.legacy-2": {
    "source": [
      "삼각형의 세 정점 전체를 쓰고 변 하나를 지운 경로는 어떤 부분그래프인가?",
      "모든 정점을 쓰지만 원래 변 하나를 누락했다.",
      "신장이지만 유도 부분그래프는 아니다",
      "유도 부분그래프다",
      "부분그래프가 될 수 없다"
    ],
    "en": [
      "Take all three vertices of a triangle and delete one edge, leaving a path. How is the path classified?",
      "It uses all the vertices but omits an original edge.",
      "A spanning subgraph, but not an induced subgraph",
      "An induced subgraph",
      "Not a subgraph"
    ]
  },
  "di-subgraphs.legacy-3": {
    "source": [
      "K₄의 세 정점 유도 부분그래프는 몇 개인가? 정점 이름을 구별한다.",
      "어느 정점 하나를 뺄지 고르는 네 가지다.",
      "4",
      "6",
      "1"
    ],
    "en": [
      "How many three-vertex induced subgraphs does labeled \\(K_4\\) have?",
      "There are four choices of vertex to omit.",
      "\\(4\\)",
      "\\(6\\)",
      "\\(1\\)"
    ]
  },
  "di-subgraphs.legacy-4": {
    "source": [
      "고정된 n정점 m변 그래프의 신장 부분그래프 수는?",
      "각 변을 남길지 독립적으로 고르고 정점은 모두 둔다.",
      "2ᵐ",
      "2ⁿ",
      "n!"
    ],
    "en": [
      "How many spanning subgraphs does a fixed graph with \\(n\\) vertices and \\(m\\) edges have?",
      "Keep all vertices, and choose independently whether to keep each edge.",
      "\\(2^m\\)",
      "\\(2^n\\)",
      "\\(n!\\)"
    ]
  },
  "di-subgraphs.legacy-5": {
    "source": [
      "길이 3 경로 P₄에서 가운데 변 하나만 남겼다. 모든 원래 정점을 함께 두면 고립 정점은 몇 개인가?",
      "가운데 두 점만 변에 닿으며 양 끝점에는 변이 없다.",
      "2",
      "0",
      "1"
    ],
    "en": [
      "Keep only the middle edge of the three-edge path \\(P_4\\), while keeping all four vertices. How many isolated vertices remain?",
      "The middle two vertices are incident to the edge, while both endpoints are isolated.",
      "\\(2\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "di-testing.legacy-1": {
    "source": [
      "조밀 그래프 모형에서 삼각형 없음과 ε-멀다는 말의 뜻은?",
      "크기 정규화는 가능한 정점 쌍의 차수인 n²를 기준으로 한다.",
      "삼각형을 모두 없애려면 εn² 규모 이상의 인접성 편집이 필요하다",
      "삼각형이 하나라도 있다",
      "최소 차수가 ε다"
    ],
    "en": [
      "In the dense graph model, what does it mean to be \\(\\varepsilon\\)-far from triangle-free?",
      "Distances are normalized on the scale \\(n^2\\), the order of the number of vertex pairs.",
      "At least on the order of \\(\\varepsilon n^2\\) adjacency edits are needed to remove all triangles.",
      "There is at least one triangle.",
      "The minimum degree is \\(\\varepsilon\\)."
    ]
  },
  "di-testing.legacy-2": {
    "source": [
      "삼각형 없음에 대한 한쪽 오류 검정기가 거부할 수 있는 확실한 증거는?",
      "삼각형을 보았으면 원 그래프는 해당 성질을 만족하지 않는다.",
      "실제로 표본에서 얻은 삼각형",
      "표본에서 고립점을 봄",
      "정점의 차수가 2임"
    ],
    "en": [
      "What conclusive evidence can a one-sided-error tester use to reject triangle-freeness?",
      "Finding a triangle proves the full graph is not triangle-free.",
      "A triangle found in the sample",
      "An isolated vertex found in the sample",
      "A vertex of degree \\(2\\)"
    ]
  },
  "di-testing.legacy-3": {
    "source": [
      "무작위 삼중항 하나가 위반을 드러낼 확률이 δ다. 독립적으로 t번 골랐을 때 모두 놓칠 확률은?",
      "각 시행의 실패 확률을 곱한다.",
      "(1−δ)ᵗ",
      "1−δᵗ",
      "δ/t"
    ],
    "en": [
      "A sampled triple exposes a violation with probability \\(\\delta\\). If you sample independently \\(t\\) times, what is the probability that you miss all violations?",
      "Multiply the miss probabilities of the \\(t\\) independent trials.",
      "\\((1-\\delta)^t\\)",
      "\\(1-\\delta^t\\)",
      "\\(\\delta/t\\)"
    ]
  },
  "di-testing.legacy-4": {
    "source": [
      "성질 검정기의 질의 수가 n과 무관하고 ε에만 의존할 때 무엇을 뜻하는가?",
      "성질 만족 입력과 충분히 먼 입력을 확률적으로 구별한다.",
      "고정 정확도에서 거대한 입력의 일부만 검사한다",
      "모든 위반의 위치를 찾아낸다",
      "모든 그래프를 오차 없이 분류한다"
    ],
    "en": [
      "What does it mean for a property tester's query count to depend on \\(\\varepsilon\\) but not on \\(n\\)?",
      "It can distinguish inputs with the property from sufficiently distant inputs probabilistically.",
      "At a fixed accuracy parameter, it inspects only a small part of a huge input.",
      "It finds every violation.",
      "It classifies all graphs without error."
    ]
  },
  "di-testing.legacy-5": {
    "source": [
      "삼각형 제거 보조정리가 표본 검정에 주는 연결은?",
      "편집 거리가 큰 경우 표본에서 잡을 충분한 수의 증거가 있다.",
      "삼각형 없음과 멀면 양의 비율의 정점 삼중항이 삼각형이다",
      "모든 삼각형들이 변을 공유한다",
      "삼각형 하나면 그래프가 ε-멀다"
    ],
    "en": [
      "How does the triangle removal lemma support sample-based testing?",
      "A large edit distance guarantees enough witnesses to detect one by sampling.",
      "A graph far from triangle-free has triangles on a positive fraction of its vertex triples.",
      "All triangles share an edge.",
      "One triangle makes a graph \\(\\varepsilon\\)-far."
    ]
  },
  "di-transfer.legacy-1": {
    "source": [
      "α가 양의 실수이고 ρ>0일 때 [zⁿ](1−z/ρ)^(−α)의 1차 점근식은?",
      "일반화 이항계수와 감마 함수의 비에 대한 점근식을 쓴다.",
      "ρ^(−n)n^(α−1)/Γ(α)",
      "ρⁿn^(−α)",
      "ρ^(−n)n^α"
    ],
    "en": [
      "For real \\(\\alpha>0\\) and \\(\\rho>0\\), what is the leading asymptotic of \\([z^n](1-z/\\rho)^{-\\alpha}\\)?",
      "Apply the generalized binomial expansion and the asymptotics of a ratio of gamma functions.",
      "\\(\\rho^{-n}n^{\\alpha-1}/\\Gamma(\\alpha)\\)",
      "\\(\\rho^nn^{-\\alpha}\\)",
      "\\(\\rho^{-n}n^\\alpha\\)"
    ]
  },
  "di-transfer.legacy-2": {
    "source": [
      "[zⁿ](1−z)^(−1/2)의 점근식은?",
      "전이식에서 α=1/2이고 Γ(1/2)=√π다.",
      "1/√(πn)",
      "√(πn)",
      "1/(πn²)"
    ],
    "en": [
      "What is the leading asymptotic of \\([z^n](1-z)^{-1/2}\\)?",
      "Use the transfer formula with \\(\\alpha=1/2\\) and \\(\\Gamma(1/2)=\\sqrt\\pi\\).",
      "\\(1/\\sqrt{\\pi n}\\)",
      "\\(\\sqrt{\\pi n}\\)",
      "\\(1/(\\pi n^2)\\)"
    ]
  },
  "di-transfer.legacy-3": {
    "source": [
      "[zⁿ]log(1/(1−z))는 n≥1에서 정확히 얼마인가?",
      "기하급수 1/(1−z)를 0부터 z까지 적분한다.",
      "1/n",
      "1/n!",
      "n"
    ],
    "en": [
      "For \\(n\\ge1\\), what is the exact value of \\([z^n]\\log(1/(1-z))\\)?",
      "Integrate the geometric series for \\(1/(1-z)\\) from \\(0\\) to \\(z\\).",
      "\\(1/n\\)",
      "\\(1/n!\\)",
      "\\(n\\)"
    ]
  },
  "di-transfer.legacy-4": {
    "source": [
      "유일한 지배적 특이점에서 F(z)=A−B√(1−z/ρ)+…이고 표준 전이 조건과 B>0를 만족한다. 계수의 n에 대한 거듭제곱 인자는?",
      "제곱근의 지수 1/2는 계수에서 −3/2로 바뀐다.",
      "n^(−3/2)",
      "n^(−1/2)",
      "n^(1/2)"
    ],
    "en": [
      "At its unique dominant singularity, \\(F(z)=A-B\\sqrt{1-z/\\rho}+\\cdots\\) with \\(B>0\\) and the usual transfer hypotheses. Which power of \\(n\\) appears in the coefficient asymptotic?",
      "The square-root exponent \\(1/2\\) transfers to the coefficient exponent \\(-3/2\\).",
      "\\(n^{-3/2}\\)",
      "\\(n^{-1/2}\\)",
      "\\(n^{1/2}\\)"
    ]
  },
  "di-transfer.legacy-5": {
    "source": [
      "여러 지배적 특이점이 같은 원 위에 있을 때 일반적으로 해야 할 일은?",
      "동일한 지수 규모의 진동 항이나 주기적 소거가 생길 수 있다.",
      "각 지배적 특이점의 기여를 합한다",
      "양의 특이점 외에는 무조건 버린다",
      "특이점 거리들을 모두 곱한다"
    ],
    "en": [
      "When several dominant singularities lie on the same circle, what should one generally do?",
      "Oscillating terms of the same exponential order can produce periodic cancellation.",
      "Add their individual contributions.",
      "Always drop all but the positive singularity.",
      "Multiply their distances from zero."
    ]
  },
  "di-tree-distance.legacy-1": {
    "source": [
      "경로 P₇의 양 끝점 사이의 그래프 거리는?",
      "7개 정점을 잇는 경로에는 변이 6개다.",
      "6",
      "7",
      "5"
    ],
    "en": [
      "What is the distance between the endpoints of the path \\(P_7\\)?",
      "A path on seven vertices has six edges.",
      "\\(6\\)",
      "\\(7\\)",
      "\\(5\\)"
    ]
  },
  "di-tree-distance.legacy-2": {
    "source": [
      "별 K₁,₅에서 중심의 이심률은?",
      "다른 모든 정점까지 거리가 1이므로 최대 거리도 1이다.",
      "1",
      "2",
      "5"
    ],
    "en": [
      "What is the eccentricity of the center of \\(K_{1,5}\\)?",
      "All other vertices are at distance \\(1\\), so the maximum distance is \\(1\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(5\\)"
    ]
  },
  "di-tree-distance.legacy-3": {
    "source": [
      "가중치 없는 트리에서 가장 먼 두 정점 사이의 유일한 경로 길이는 무엇인가?",
      "지름은 모든 정점 쌍 사이 최단거리의 최댓값이다.",
      "지름",
      "반지름",
      "평균 거리"
    ],
    "en": [
      "In an unweighted tree, what is the length of the unique path between two vertices that are as far apart as possible called?",
      "The diameter is the largest shortest-path distance over all vertex pairs.",
      "The diameter",
      "The radius",
      "The average distance"
    ]
  },
  "di-tree-distance.legacy-4": {
    "source": [
      "트리의 변 e를 지우면 두 정점 u,v가 서로 다른 성분에 놓인다. 원래의 u-v 경로는?",
      "e를 지나지 않는 경로가 있었다면 제거 후에도 연결돼 있다.",
      "e를 반드시 지났다",
      "e를 지날 수 없었다",
      "정확히 두 개였다"
    ],
    "en": [
      "Deleting an edge \\(e\\) of a tree leaves \\(u\\) and \\(v\\) in different components. What was true of the original \\(u\\)-\\(v\\) path?",
      "A path avoiding \\(e\\) would still connect \\(u\\) and \\(v\\) after deletion.",
      "It necessarily used \\(e\\).",
      "It could not have used \\(e\\).",
      "There were exactly two such paths."
    ]
  },
  "di-tree-distance.legacy-5": {
    "source": [
      "경로 P₆의 지름은 5다. 이 트리의 중심 정점 수는?",
      "길이 5의 지름 경로 가운데 변의 양 끝점은 모두 이심률 3이다.",
      "2",
      "1",
      "3"
    ],
    "en": [
      "The path \\(P_6\\) has diameter \\(5\\). How many vertices are in its center?",
      "Both endpoints of the middle edge of the diameter path have eccentricity \\(3\\).",
      "\\(2\\)",
      "\\(1\\)",
      "\\(3\\)"
    ]
  },
  "di-tutte-matching.legacy-1": {
    "source": [
      "유한 무향 그래프의 완전 매칭 존재에 관한 투트 조건은?",
      "홀수 성분마다 S와 짝을 이루는 꼭짓점이 적어도 하나 필요하며 이 조건이 충분하기도 하다.",
      "모든 S에 대해 G−S의 홀수 크기 성분 수가 S의 크기 이하",
      "홀수 차수 정점이 없어야 한다",
      "모든 성분이 클릭이어야 한다"
    ],
    "en": [
      "What is Tutte's condition for a perfect matching in a finite undirected graph?",
      "Each odd component needs a vertex matched to \\(S\\); this condition is also sufficient.",
      "For every \\(S\\), the number of odd-order components of \\(G-S\\) is at most \\(\\lvert S\\rvert\\).",
      "Every vertex has even degree.",
      "Every component is a clique."
    ]
  },
  "di-tutte-matching.legacy-2": {
    "source": [
      "별 K₁,₃에서 중심을 지우면 남는 홀수 크기 성분 수는?",
      "세 잎이 각각 크기 1의 성분이 되어 투트 조건을 위반한다.",
      "3",
      "1",
      "0"
    ],
    "en": [
      "How many odd-order components remain when you delete the center of \\(K_{1,3}\\)?",
      "The three leaves become singleton components, violating Tutte's condition.",
      "\\(3\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "di-tutte-matching.legacy-3": {
    "source": [
      "정점 덮개와 매칭 사이에 모든 유한 그래프에서 성립하는 것은?",
      "덮개는 서로 끝점을 공유하지 않는 매칭의 각 변에서 다른 정점을 골라야 한다.",
      "매칭 크기≤정점 덮개 크기",
      "매칭 크기≥정점 덮개 크기",
      "두 크기는 항상 같다"
    ],
    "en": [
      "What holds for every matching and vertex cover in a finite graph?",
      "The cover must choose a different vertex for each disjoint edge of the matching.",
      "The matching size is at most the vertex cover size.",
      "The matching size is at least the vertex cover size.",
      "Their sizes are always equal."
    ]
  },
  "di-tutte-matching.legacy-4": {
    "source": [
      "완전 매칭을 갖는 n정점 그래프에서 한 완전 매칭의 변 수는?",
      "모든 정점을 겹치지 않는 쌍으로 나눈다.",
      "n/2",
      "n−1",
      "n"
    ],
    "en": [
      "What is the size of a perfect matching on \\(n\\) vertices?",
      "It partitions all vertices into disjoint pairs.",
      "\\(n/2\\)",
      "\\(n-1\\)",
      "\\(n\\)"
    ]
  },
  "di-tutte-matching.legacy-5": {
    "source": [
      "베르주의 보조정리에서 매칭 M이 최대일 필요충분조건은?",
      "더 큰 매칭과의 대칭차에서 확대 경로를 찾을 수 있고 확대 경로는 크기를 하나 늘린다.",
      "M-확대 경로가 없다",
      "모든 정점이 덮였다",
      "M 밖의 변이 없다"
    ],
    "en": [
      "According to Berge's lemma, when is a matching \\(M\\) maximum?",
      "A larger matching would yield an augmenting path in the symmetric difference, and augmenting increases the size by one.",
      "When there is no \\(M\\)-augmenting path",
      "When every vertex is matched",
      "When there are no edges outside \\(M\\)"
    ]
  },
  "di-tutte.legacy-1": {
    "source": [
      "고리가 아니고 다리도 아닌 변 e에 대해 투트 다항식 T(G)는?",
      "일반 변에는 삭제-축약 재귀를 적용한다.",
      "T(G−e)+T(G/e)",
      "T(G−e)T(G/e)",
      "xT(G−e)"
    ],
    "en": [
      "If edge \\(e\\) is neither a loop nor a bridge, how is the Tutte polynomial \\(T(G)\\) computed?",
      "An ordinary edge obeys the deletion–contraction recurrence.",
      "\\(T(G-e)+T(G/e)\\)",
      "\\(T(G-e)T(G/e)\\)",
      "\\(xT(G-e)\\)"
    ]
  },
  "di-tutte.legacy-2": {
    "source": [
      "변이 k개인 트리의 투트 다항식은?",
      "모든 변이 다리이고 다리 축약마다 x를 곱한다.",
      "xᵏ",
      "yᵏ",
      "(x+y)ᵏ"
    ],
    "en": [
      "What is the Tutte polynomial of a tree with \\(k\\) edges?",
      "Each edge is a bridge, and contracting a bridge contributes a factor \\(x\\).",
      "\\(x^k\\)",
      "\\(y^k\\)",
      "\\((x+y)^k\\)"
    ]
  },
  "di-tutte.legacy-3": {
    "source": [
      "고리 하나만 달린 한 정점 그래프의 투트 다항식은?",
      "고리는 삭제할 때 y 인자를 남긴다.",
      "y",
      "x",
      "x+y"
    ],
    "en": [
      "What is the Tutte polynomial of a one-vertex graph with one loop?",
      "Deleting a loop contributes a factor \\(y\\).",
      "\\(y\\)",
      "\\(x\\)",
      "\\(x+y\\)"
    ]
  },
  "di-tutte.legacy-4": {
    "source": [
      "연결 그래프에서 T(1,1)이 세는 것은?",
      "랭크 합 표현에서 연결이고 독립인 신장 부분그래프만 남는다.",
      "신장 트리",
      "정점 색칠",
      "모든 부분집합"
    ],
    "en": [
      "For a connected graph, what does \\(T(1,1)\\) count?",
      "In the rank-sum expansion, only connected acyclic spanning subgraphs contribute.",
      "Spanning trees",
      "Proper vertex colorings",
      "All subsets"
    ]
  },
  "di-tutte.legacy-5": {
    "source": [
      "삼각형의 투트 다항식은?",
      "한 변을 지우면 길이 2 트리, 축약하면 평행 변 두 개의 그래프가 된다.",
      "x²+x+y",
      "x³+y³",
      "3xy"
    ],
    "en": [
      "What is the Tutte polynomial of a triangle?",
      "Deleting one edge gives a two-edge tree; contracting it gives two parallel edges.",
      "\\(x^2+x+y\\)",
      "\\(x^3+y^3\\)",
      "\\(3xy\\)"
    ]
  },
  "di-walk.legacy-1": {
    "source": [
      "연결된 유한 무향 그래프의 단순 무작위 보행에서 정점 v의 정상확률은?",
      "각 유향 변의 정상확률 흐름이 역방향과 같다.",
      "deg(v)/(2m), m은 변 수",
      "항상 1/n",
      "1/deg(v)"
    ],
    "en": [
      "For simple random walk on a finite connected undirected graph with \\(m>0\\) edges, what is the stationary probability at vertex \\(v\\)?",
      "Each directed edge has the same stationary probability flow as its reverse.",
      "\\(\\deg(v)/(2m)\\)",
      "Always \\(1/n\\)",
      "\\(1/\\deg(v)\\)"
    ]
  },
  "di-walk.legacy-2": {
    "source": [
      "정점 4개의 경로에서 끝점의 정상확률은?",
      "전체 차수 합은 6이고 끝점의 차수는 1이다.",
      "1/6",
      "1/4",
      "1/3"
    ],
    "en": [
      "What is the stationary probability of an endpoint of a four-vertex path under simple random walk?",
      "The total degree is six, and each endpoint has degree one.",
      "\\(\\frac16\\)",
      "\\(\\frac14\\)",
      "\\(\\frac13\\)"
    ]
  },
  "di-walk.legacy-3": {
    "source": [
      "변이 적어도 하나인 연결 이분 그래프에서 비지연 단순 보행의 주기는?",
      "매번 양쪽을 교대하고 두 걸음 왕복이 가능하다.",
      "2",
      "1",
      "그래프의 지름"
    ],
    "en": [
      "What is the period of non-lazy simple random walk on a connected bipartite graph with at least one edge?",
      "The walk alternates sides, and a two-step return is possible.",
      "\\(2\\)",
      "\\(1\\)",
      "The graph's diameter"
    ]
  },
  "di-walk.legacy-4": {
    "source": [
      "단순 무작위 보행에 매 걸음 1/2의 제자리 확률을 더하면 무엇이 보장되는가?",
      "각 정점에 자기 전이가 생긴다.",
      "연결된 유한 그래프에서는 비주기적이다",
      "정상분포가 언제나 균등해진다",
      "되돌아갈 수 없다"
    ],
    "en": [
      "What is guaranteed if a simple random walk stays put with probability \\(1/2\\) at each step?",
      "Every vertex now has a self-transition.",
      "On a finite connected graph the walk is aperiodic.",
      "The stationary distribution always becomes uniform.",
      "The walk cannot return to its start."
    ]
  },
  "di-walk.legacy-5": {
    "source": [
      "연결 무향 그래프에서 단위 저항을 쓰면 양방향 평균 도달시간 합은?",
      "통근시간 항등식은 변 수 m과 유효 저항을 연결한다.",
      "2mRᵤᵥ",
      "m/Rᵤᵥ",
      "항상 거리의 두 배"
    ],
    "en": [
      "In a connected undirected graph with \\(m\\) unit-resistance edges, what is the sum of the mean hitting times from \\(u\\) to \\(v\\) and from \\(v\\) to \\(u\\)?",
      "The commute-time identity relates hitting times to the edge count and the effective resistance \\(R_{uv}\\).",
      "\\(2mR_{uv}\\)",
      "\\(m/R_{uv}\\)",
      "Always twice the distance"
    ]
  }
});
