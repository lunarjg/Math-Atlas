'use strict';
(() => {
  const add = MA.coast.field('combinatorics');
  const counting = ['stanley-ec1/1', 'vanlint-wilson/13'];
  const graphs = ['bondy-murty/1', 'diestel-graph/1', 'west-graph/1', 'vanlint-wilson/1'];
  const posets = ['stanley-ec1/3', 'vanlint-wilson/6'];
  const extreme = ['vanlint-wilson/4', 'bollobas-mgt/4', 'diestel-graph/7'];
  const matrices = ['bollobas-mgt/8', 'vanlint-wilson/31'];
  const random = ['alon-spencer/10', 'diestel-graph/11', 'bollobas-mgt/7'];

  function terms(slug, chapters, rows) {
    add(slug, 'definition', chapters, rows.map(([ko, en, k, e, why, reason], i) => [
      k + ' 알맞은 용어는?', e + ' Name this concept.',
      [0, 1, 3].map(offset => rows[(i + offset) % rows.length].slice(0, 2)), why, reason
    ]));
  }

  terms('counting-vocabulary', counting, [
    ['순열', 'Permutation', '유한 집합에서 자기 자신으로 가는 전단사.', 'A bijection from a finite set to itself.', '각 원소의 상을 순서대로 쓰면 재배열을 얻는다.', 'Listing the images in order gives a rearrangement.'],
    ['집합 분할', 'Set partition', '전체 집합을 서로 겹치지 않는 공집합이 아닌 블록들로 나눈 것.', 'A decomposition of a set into disjoint nonempty blocks covering it.', '각 원소가 정확히 한 블록에 속한다.', 'Every element belongs to exactly one block.'],
    ['중복집합', 'Multiset', '순서는 무시하고 각 원소의 출현 횟수는 기록하는 모음.', 'An unordered collection recording multiplicities.', '예를 들어 aab와 aba는 같은 모음이다.', 'For example, aab and aba give the same collection.'],
    ['역전쌍', 'Inversion', '순열 π에서 i < j 이고 π(i) > π(j)인 쌍 (i,j).', 'A pair (i,j) with i < j but π(i) > π(j) in a permutation π.', '두 위치의 순서가 상에서 뒤집힌다.', 'The images reverse the order of the two positions.'],
    ['고정점', 'Fixed point', '순열 π에서 π(i) = i인 원소 i.', 'An element i satisfying π(i) = i for a permutation π.', '순환 표기에서 길이 1인 순환이 된다.', 'In cycle notation it forms a cycle of length one.']
  ]);
  terms('graph-vocabulary', graphs, [
    ['독립집합', 'Independent set', '서로 인접한 두 정점이 없는 정점 집합.', 'A vertex set with no adjacent pair.', '이 집합이 유도하는 부분그래프에는 간선이 없다.', 'Its induced subgraph has no edges.'],
    ['클리크', 'Clique', '서로 다른 두 정점이 항상 인접하는 정점 집합.', 'A set of vertices in which every distinct pair is adjacent.', '유도 부분그래프가 완전그래프다.', 'The induced subgraph is complete.'],
    ['매칭', 'Matching', '서로 끝점을 공유하지 않는 간선들의 집합.', 'A set of edges with pairwise disjoint endpoints.', '한 정점에 선택된 간선은 최대 하나이다.', 'At most one selected edge meets each vertex.'],
    ['정점 덮개', 'Vertex cover', '모든 간선에서 적어도 한 끝점을 포함하는 정점 집합.', 'A vertex set containing at least one endpoint of every edge.', '나머지 정점끼리는 간선이 없다.', 'No edge joins two of the remaining vertices.'],
    ['다리', 'Bridge', '삭제하면 연결 성분 수가 늘어나는 간선.', 'An edge whose deletion increases the number of connected components.', '두 끝점을 잇는 다른 경로가 없다.', 'No alternative path joins its endpoints.']
  ]);
  terms('poset-vocabulary', posets, [
    ['사슬', 'Chain', '부분순서집합에서 임의의 두 원소를 비교할 수 있는 부분집합.', 'A subset of a poset whose elements are pairwise comparable.', '제한한 순서가 전순서다.', 'The restricted order is total.'],
    ['반사슬', 'Antichain', '부분순서집합에서 서로 다른 어떤 두 원소도 비교할 수 없는 부분집합.', 'A subset of a poset with all distinct pairs incomparable.', '포함 관계로 정렬한 같은 크기의 집합들이 예이다.', 'Equally sized sets ordered by inclusion give an example.'],
    ['너비', 'Width', '유한 부분순서집합에서 가장 큰 반사슬의 원소 수.', 'The maximum cardinality of an antichain in a finite poset.', '딜워스 정리에 의해 사슬 분할의 최소 사슬 수와 같다.', 'By Dilworth’s theorem this equals the fewest chains in a chain partition.'],
    ['극대 원소', 'Maximal element', '자신보다 엄밀히 큰 원소가 없는 원소.', 'An element with no strictly greater element in the poset.', '서로 비교되지 않는 극대 원소가 여러 개일 수 있다.', 'Several incomparable elements may be maximal.'],
    ['순서 아이디얼', 'Order ideal', '원소 x를 포함하면 y ≤ x인 모든 y도 포함하는 부분집합.', 'A subset containing every y ≤ x whenever it contains x.', '아래로 닫힌 집합이다.', 'This is a downward-closed set.']
  ]);
  terms('group-actions', ['vanlint-wilson/37', 'bollobas-mgt/8'], [
    ['궤도', 'Orbit', '군 G가 작용할 때 한 점 x로부터 얻는 모든 gx의 집합.', 'The set of all images gx of a single point x under a group action.', '허용된 변환으로 서로 옮길 수 있는 점들을 모은다.', 'These points are reachable from one another by the allowed transformations.'],
    ['안정자', 'Stabilizer', '특정한 점 x를 고정하는 군 원소 전체가 이루는 부분군.', 'The subgroup of all group elements fixing a specified point x.', '조건 gx = x를 만족하는 g를 모은다.', 'Collect the elements g for which gx = x.'],
    ['작용의 핵', 'Kernel of the action', '작용하는 집합의 모든 점을 고정하는 군 원소들의 부분군.', 'The subgroup of elements that fix every point of the acted-on set.', '모든 점의 안정자를 교차한 것이다.', 'It is the intersection of all point stabilizers.'],
    ['추이적 작용', 'Transitive action', '공집합이 아닌 집합에서 궤도가 정확히 하나인 군 작용.', 'A group action on a nonempty set with exactly one orbit.', '임의의 x와 y에 대해 gx = y인 g가 있다.', 'For any x and y there is some g with gx = y.'],
    ['자유 작용', 'Free action', '항등원 이외의 군 원소가 어떤 점도 고정하지 않는 작용.', 'An action in which no nonidentity element fixes any point.', '각 점의 안정자가 자명하다.', 'Every point stabilizer is trivial.']
  ]);

  add('tree-tests', 'theorem', ['bondy-murty/4', 'vanlint-wilson/2', 'west-graph/2'], [
    ['정점 n개인 유한 트리의 간선 수는 n−1이다.', 'A finite tree on n vertices has n−1 edges.', true, '잎 하나를 지우면 정점과 간선이 하나씩 줄며 트리로 남는다.', 'Deleting a leaf preserves the tree property and removes one vertex and one edge.'],
    ['정점 n개, 간선 n−1개인 모든 단순그래프는 트리다.', 'Every simple graph with n vertices and n−1 edges is a tree.', false, '삼각형과 고립점 하나를 합치면 연결되지 않는다.', 'A triangle together with one isolated vertex is disconnected.'],
    ['트리에서 서로 다른 두 정점 사이의 단순 경로는 유일하다.', 'A tree has exactly one simple path between any two distinct vertices.', true, '연결되어 있고 경로가 둘이면 사이클이 생긴다.', 'Connectivity gives existence, and two such paths would give a cycle.'],
    ['정점이 3개 이상인 모든 유한 트리는 잎이 정확히 2개다.', 'Every finite tree on at least three vertices has exactly two leaves.', false, '별 그래프 K₁,₃에는 잎이 3개다.', 'The star K₁,₃ has three leaves.']
  ]);
  add('colourability', 'theorem', ['diestel-graph/5', 'bondy-murty/14', 'bollobas-mgt/5', 'west-graph/5'], [
    ['삼각형이 없는 유한 단순그래프는 모두 이분그래프다.', 'Every finite triangle-free simple graph is bipartite.', false, '길이 5의 사이클은 삼각형이 없지만 홀수 사이클이다.', 'A 5-cycle is triangle-free but has odd length.'],
    ['유한 단순그래프의 색수는 최대 차수에 1을 더한 값 이하이다.', 'The chromatic number of a finite simple graph is at most its maximum degree plus one.', true, '탐욕적으로 칠할 때 이미 칠한 이웃이 막는 색은 최대 차수만큼이다.', 'In greedy coloring the colored neighbors forbid at most as many colors as the maximum degree.'],
    ['평면 단순그래프는 항상 세 색으로 정점 색칠이 가능하다.', 'Every planar simple graph has a proper vertex coloring with at most three colors.', false, 'K₄는 평면에 그릴 수 있고 네 색이 필요하다.', 'K₄ is planar and needs four colors.'],
    ['유한 단순그래프의 색수는 가장 큰 클리크의 크기 이상이다.', 'The chromatic number of a finite simple graph is at least its largest clique size.', true, '클리크의 정점들은 모두 다른 색이어야 한다.', 'The vertices of a clique all need distinct colors.']
  ]);
  add('probabilistic-method', 'theorem', ['alon-spencer/1', 'alon-spencer/2', 'bondy-murty/13'], [
    ['유한 확률공간에서 나쁜 사건들의 확률 합이 1보다 작으면 모두 피하는 결과가 있다.', 'In a finite probability space, if the sum of bad-event probabilities is below one, some outcome avoids them all.', true, '합집합의 확률은 각 확률의 합 이하이다.', 'The union bound leaves positive probability for the complement.'],
    ['지시변수들의 기댓값을 더하려면 반드시 독립이어야 한다.', 'Linearity of expectation for indicators requires independence.', false, '같은 지시변수 I를 두 번 더해도 E[I+I] = 2E[I]이다.', 'Even two copies of the same indicator I satisfy E[I+I] = 2E[I].'],
    ['유한 확률공간에서 정수값 변수 X의 기댓값이 4.2면 X ≥ 5인 결과가 있다.', 'If an integer-valued X on a finite probability space has mean 4.2, some outcome has X ≥ 5.', true, '항상 4 이하면 평균도 4 이하이다.', 'If every value were at most four, so would be the mean.'],
    ['나쁜 사건 수의 기댓값이 정확히 1이면 나쁜 사건이 없는 결과가 반드시 있다.', 'If the expected number of bad events is exactly one, a bad-event-free outcome must exist.', false, '모든 결과에서 정확히 한 사건만 일어날 수 있다.', 'It is possible for exactly one event to occur on every outcome.']
  ]);
  add('extremal-systems', 'theorem', posets, [
    ['서로 교차하는 부분집합족은 항상 포함 관계에 대한 반사슬이다.', 'Every pairwise intersecting family of sets is an antichain under inclusion.', false, '{1}과 {1,2}는 만나지만 하나가 다른 하나에 포함된다.', 'The sets {1} and {1,2} intersect but are nested.'],
    ['n ≥ 1일 때 n원소 집합의 부분집합 중 서로 다른 두 집합이 항상 만나는 족은 크기가 2^(n−1) 이하이다.', 'For n ≥ 1, a pairwise intersecting family of subsets of an n-set has size at most 2^(n−1).', true, '서로 여집합인 쌍마다 하나만 고를 수 있다.', 'At most one member of each complementary pair can be chosen.'],
    ['포함 관계의 모든 극대 반사슬은 크기가 최대이다.', 'Every inclusion-maximal antichain in a Boolean lattice has maximum size.', false, '2원소 집합의 멱집합에서 공집합 하나로 이룬 반사슬은 극대지만 두 한원소 집합보다 작다.', 'In the power set of a two-element set, the empty set alone is maximal as an antichain but the two singletons give a larger one.'],
    ['유한 부분순서집합의 사슬과 반사슬의 교집합 크기는 최대 1이다.', 'A chain and an antichain in a finite poset share at most one element.', true, '두 원소가 공통이면 비교 가능하면서 비교 불가능해야 한다.', 'Two common elements would have to be both comparable and incomparable.']
  ]);
  add('adjacency-facts', 'theorem', matrices, [
    ['유한 무방향 단순그래프의 인접행렬은 실수 고윳값만 갖는다.', 'All eigenvalues of the adjacency matrix of a finite simple undirected graph are real.', true, '실대칭행렬이므로 스펙트럼 정리를 적용한다.', 'The spectral theorem applies to this real symmetric matrix.'],
    ['유한 무방향 단순그래프의 인접행렬 A에서 (A²)ᵢᵢ는 언제나 0이다.', 'For the adjacency matrix A of a finite simple undirected graph, (A²)ᵢᵢ is always zero.', false, '각 이웃을 거쳐 돌아올 수 있으므로 해당 정점의 차수와 같다.', 'Each neighbor gives a walk back, so this entry equals the vertex degree.'],
    ['유한 d-정규 무방향 단순그래프에 정점이 하나 이상이면 d는 인접행렬의 고윳값이다.', 'For a nonempty finite d-regular simple undirected graph, d is an adjacency eigenvalue.', true, '모든 행의 합이 d이므로 전부 1인 벡터가 고유벡터다.', 'All row sums equal d, giving the all-ones eigenvector.'],
    ['유한 무방향 단순그래프의 인접행렬 A에서 (A³)ᵢⱼ는 길이 3인 단순 경로의 수와 항상 같다.', 'For a finite simple undirected graph with adjacency matrix A, (A³)ᵢⱼ always counts simple paths of length three from i to j.', false, '간선 하나로도 양 끝점을 번갈아 방문하는 길이 3의 보행이 있다.', 'Even a single edge gives a length-three walk by alternating endpoints.']
  ]);
  add('generating-series', 'theorem', ['flajolet-sedgewick/1', 'stanley-ec1/4', 'vanlint-wilson/14'], [
    ['보통생성함수 둘의 곱에서 n차 계수는 항상 두 함수의 n차 계수끼리의 곱이다.', 'The degree-n coefficient of a product of ordinary generating functions is always the product of their degree-n coefficients.', false, '(1+x)²의 1차 계수는 1이 아니라 2이다.', 'The coefficient of x in (1+x)² is two, whereas 1×1 is one.'],
    ['형식적 멱급수 1/(1−x²)은 모든 홀수 차수의 계수가 0이다.', 'Every odd coefficient of the formal power series 1/(1−x²) is zero.', true, '기하급수로 전개하면 1+x²+x⁴+⋯이다.', 'The geometric expansion is 1+x²+x⁴+⋯.'],
    ['실수 계수 형식적 멱급수는 상수항이 0일 때만 곱셈 역원을 갖는다.', 'A real formal power series has a multiplicative inverse only when its constant term is zero.', false, '곱의 상수항이 1이 되어야 하므로 오히려 0이 아니어야 한다.', 'The product must have constant coefficient one, so the constant term must be nonzero.'],
    ['수열의 보통생성함수에 x를 곱하면 첫 항 앞에 0이 하나 추가된다.', 'Multiplying an ordinary generating function by x prepends a zero to its coefficient sequence.', true, '각 항의 차수만 1씩 증가한다.', 'Every exponent increases by one.']
  ]);

  function choose(n, r) {
    let value = 1;
    for (let i = 1; i <= r; i++) value = value * (n - i + 1) / i;
    return value;
  }
  function ratio(n, d) {
    let a = n, b = d;
    while (b) [a, b] = [b, a % b];
    return d === a ? n / a : (n / a) + '/' + (d / a);
  }
  const vary = (cases, make) => cases.map(values => make(...values));

  add('grid-route', 'application', counting, vary([[3,2], [4,3], [5,2], [5,4], [6,3]], (x,y) => [
    `동쪽 또는 북쪽으로만 한 칸씩 이동한다. (0,0)에서 (${x},${y})까지의 경로 수는?`,
    `Moving only by unit steps east or north, how many paths go from (0,0) to (${x},${y})?`,
    choose(x+y, y),
    `전체 ${x+y}번 중 북쪽으로 갈 ${y}번의 위치를 고른다.`,
    `Choose the ${y} northward positions among ${x+y} steps.`
  ]));
  add('positive-parts', 'calculation', counting, vary([[7,3], [8,4], [10,3], [9,5], [11,4]], (n,k) => [
    `같은 구슬 ${n}개를 구별되는 상자 ${k}개에 빈 상자 없이 나누는 방법은 몇 가지인가?`,
    `How many ways can ${n} identical beads fill ${k} distinct boxes with none empty?`,
    choose(n-1, k-1),
    `구슬 사이의 틈 ${n-1}개 중 ${k-1}개에 칸막이를 놓는다.`,
    `Place separators in ${k-1} of the ${n-1} gaps between beads.`
  ]));
  add('sieve-onto', 'application', ['stanley-ec1/2', 'vanlint-wilson/10'], [3,4,5,6,7].map(n => [
    `${n}원소 집합에서 3원소 집합으로 가는 전사함수는 몇 개인가?`,
    `How many surjections are there from a set of ${n} elements to a set of three?`,
    3**n - 3*2**n + 3,
    `포함배제로 빠진 값이 있는 함수를 빼면 3^${n} − 3·2^${n} + 3이다.`,
    `Inclusion–exclusion on omitted values gives 3^${n} − 3·2^${n} + 3.`
  ]));
  add('weighted-series', 'calculation', ['flajolet-sedgewick/1', 'stanley-ec1/4', 'vanlint-wilson/14'], vary([[9,2], [14,4], [16,3], [21,5], [24,4]], (n,k) => [
    `1/((1−x)(1−x^${k}))를 0에서 멱급수로 전개할 때 x^${n}의 계수는?`,
    `What is the coefficient of x^${n} in the expansion of 1/((1−x)(1−x^${k})) at zero?`,
    Math.floor(n/k)+1,
    `두 번째 인수에서 ${n} 이하인 ${k}의 음이 아닌 배수를 차수로 고르면 나머지가 정해진다.`,
    `Choose a nonnegative multiple of ${k} at most ${n} for the second exponent. The first is then fixed.`
  ]));
  add('regular-degree', 'calculation', graphs, vary([[8,3], [9,4], [10,5], [12,7], [15,6]], (n,d) => [
    `정점 ${n}개가 모두 차수 ${d}인 무방향 단순그래프의 간선 수는?`,
    `A simple undirected graph has ${n} vertices, each of degree ${d}. How many edges does it have?`,
    n*d/2,
    `한 간선이 차수 합에 2씩 기여하므로 간선 수는 ${n}×${d}/2이다.`,
    `Each edge contributes twice to the degree sum, so halve ${n}×${d}.`
  ]));
  add('planar-regions', 'application', ['bondy-murty/10', 'diestel-graph/4', 'west-graph/6', 'vanlint-wilson/33'], vary([[5,7], [6,10], [8,13], [10,17], [12,24]], (v,e) => [
    `정점 ${v}개, 간선 ${e}개인 연결 평면그래프에서 바깥 면을 포함한 면의 수는?`,
    `A connected plane graph has ${v} vertices and ${e} edges. How many faces, including the outer one?`,
    e-v+2,
    `오일러 공식으로 ${v} − ${e} + F = 2이다.`,
    `Euler’s formula gives ${v} − ${e} + F = 2.`
  ]));
  add('path-colours', 'application', ['bondy-murty/14', 'diestel-graph/5', 'west-graph/5', 'bollobas-mgt/5'], vary([[3,3], [4,4], [5,3], [4,5], [6,4]], (n,q) => [
    `정점 ${n}개인 고정된 경로 그래프를 ${q}색으로 인접한 정점의 색이 다르게 칠하는 방법 수는? 색을 모두 쓸 필요는 없다.`,
    `How many proper vertex colorings of a fixed path on ${n} vertices are possible with ${q} available colors? Unused colors are allowed.`,
    q*(q-1)**(n-1),
    `한 끝점에서 ${q}가지, 이후 각 정점에서 직전 색을 제외한 ${q-1}가지다.`,
    `Start with ${q} choices at one end. Each later vertex has ${q-1} choices excluding its predecessor’s color.`
  ]));
  add('prime-orbits', 'application', ['vanlint-wilson/37'], vary([[3,2], [3,4], [5,2], [5,3], [7,2]], (p,c) => [
    `원형으로 놓인 ${p}칸을 ${c}색 중에서 자유롭게 칠한다. 회전만 동일시하면 몇 가지인가?`,
    `Color ${p} places around a circle freely with ${c} colors. How many patterns are there up to rotations only?`,
    (c**p+(p-1)*c)/p,
    `${p}가 소수라 항등회전이 아닌 회전은 단색 무늬만 고정한다. 고정점 수의 평균은 (${c}^${p} + ${p-1}·${c})/${p}이다.`,
    `Since ${p} is prime, only monochrome patterns survive nonidentity rotations. The mean fixed count is (${c}^${p} + ${p-1}·${c})/${p}.`
  ]));
  add('field-lines', 'calculation', ['vanlint-wilson/24', 'vanlint-wilson/23'], vary([[2,3], [2,5], [3,3], [3,4], [5,3]], (q,n) => [
    `원소 ${q}개인 유한체 위의 ${n}차원 벡터공간에 1차원 부분공간은 몇 개인가?`,
    `Over a field of size ${q}, how many one-dimensional subspaces are there in dimension ${n}?`,
    (q**n-1)/(q-1),
    `영벡터를 제외한 벡터 ${q**n-1}개를 각 직선의 영이 아닌 벡터 ${q-1}개씩으로 나눈다.`,
    `Partition the ${q**n-1} nonzero vectors into groups of ${q-1} on each line.`
  ]));
  add('triangle-traces', 'calculation', matrices, [12,24,42,60,84].map(t => [
    `무방향 단순그래프의 인접행렬 A가 tr(A³) = ${t}를 만족한다. 삼각형은 몇 개인가?`,
    `The adjacency matrix A of a simple undirected graph satisfies tr(A³) = ${t}. How many triangles are there?`,
    t/6,
    `길이 3인 닫힌 보행은 삼각형마다 시작점 3개와 방향 2개로 6가지다. 따라서 삼각형 수는 ${t}/6이다.`,
    `Each triangle gives three starting points and two directions for a closed walk of length three. Divide ${t} by six.`
  ]));
  add('inversion-mean', 'calculation', ['alon-spencer/2', 'stanley-ec1/1'], [5,6,7,8,10].map(n => [
    `1부터 ${n}까지의 균등 무작위 순열에서 역전쌍 수의 기댓값은?`,
    `What is the expected inversion count in a uniformly random permutation of 1 through ${n}?`,
    ratio(choose(n,2), 2),
    `위치 쌍 ${choose(n,2)}개마다 순서가 뒤집힐 확률은 1/2이다. 지시변수의 기댓값을 더한다.`,
    `Each of the ${choose(n,2)} position pairs is inverted with probability 1/2. Sum their indicator means.`
  ]));
  add('random-triangles', 'application', ['alon-spencer/2', ...random], vary([[5,2], [6,2], [7,3], [8,2], [9,3]], (n,d) => [
    `정점 ${n}개인 무작위 그래프 G(${n},1/${d})에서 삼각형 수의 기댓값은?`,
    `What is the expected number of triangles in the random graph G(${n},1/${d})?`,
    ratio(choose(n,3), d**3),
    `정점 세 개를 고르는 ${choose(n,3)}가지 각각에서 세 간선이 모두 생길 확률은 1/${d**3}이다.`,
    `Each of the ${choose(n,3)} triples has all three independent edges with probability 1/${d**3}.`
  ]));
  add('isolated-probability', 'calculation', random, vary([[4,2], [5,2], [6,2], [4,3], [5,3]], (n,d) => [
    `무작위 그래프 G(${n},1/${d})에서 미리 지정한 한 정점이 고립될 확률은?`,
    `In the random graph G(${n},1/${d}), what is the probability that a specified vertex is isolated?`,
    ratio((d-1)**(n-1), d**(n-1)),
    `이 정점에 닿을 수 있는 간선 ${n-1}개가 독립적으로 모두 없어야 하므로 (1−1/${d})^${n-1}이다.`,
    `All ${n-1} potential incident edges must independently be absent, giving (1−1/${d})^${n-1}.`
  ]));
  add('mantel-limit', 'application', extreme, [6,8,9,10,13].map(n => [
    `정점이 ${n}개이고 삼각형이 없는 단순그래프가 가질 수 있는 최대 간선 수는?`,
    `What is the maximum number of edges in a triangle-free simple graph on ${n} vertices?`,
    Math.floor(n*n/4),
    `만텔 정리에 의해 두 부분의 크기가 ${Math.floor(n/2)}, ${Math.ceil(n/2)}인 완전이분그래프가 최댓값을 달성한다.`,
    `By Mantel’s theorem the complete bipartite graph with parts of sizes ${Math.floor(n/2)} and ${Math.ceil(n/2)} attains the maximum.`
  ]));
  add('turan-forbidden-clique', 'application', extreme, vary([[7,3], [8,3], [9,4], [10,3], [12,4]], (n,r) => {
    const sizes = Array.from({length:r}, (_,i) => Math.floor((n+i)/r));
    return [
      `정점 ${n}개인 단순그래프에서 크기 ${r+1}인 클리크를 금지한다. 가능한 간선 수의 최댓값은?`,
      `A simple graph on ${n} vertices has no clique of size ${r+1}. What is its maximum possible number of edges?`,
      choose(n,2) - sizes.reduce((sum, size) => sum + choose(size,2), 0),
      `투란 정리에 따라 부분의 크기를 ${sizes.join(', ')}로 잡고 전체 정점 쌍에서 같은 부분에 속하는 쌍을 뺀다.`,
      `Turán’s theorem gives part sizes ${sizes.join(', ')}. Subtract the within-part pairs from all vertex pairs.`
    ];
  }));
  add('sperner-bound', 'application', posets, [4,5,6,7,8].map(n => [
    `${n}원소 집합의 서로 다른 부분집합을 어느 것도 다른 하나를 포함하지 않도록 최대 몇 개 고를 수 있는가?`,
    `From a set with ${n} elements, what is the maximum number of distinct subsets one can select if none may contain another?`,
    choose(n, Math.floor(n/2)),
    `슈페르너 정리에 의해 크기가 ${Math.floor(n/2)}인 부분집합을 모두 고르면 최대가 된다.`,
    `By Sperner’s theorem all subsets of size ${Math.floor(n/2)} form a largest antichain.`
  ]));

  add('mastery-sieve', 'application', ['stanley-ec1/2', 'vanlint-wilson/10'], [
    ['1부터 6까지의 순열 중 고정점이 정확히 두 개인 순열은 몇 개인가?',
      'How many permutations of 1 through 6 have exactly two fixed points?', 135,
      '고정점 두 개를 고르는 방법은 15가지다. 나머지 네 자리의 완전순열 수는 포함배제로 24−24+12−4+1 = 9이다. 따라서 15×9 = 135이다.',
      'Choose the two fixed points in 15 ways. Inclusion–exclusion leaves 24−24+12−4+1 = 9 derangements of the rest, giving 15×9 = 135.'],
    ['A, B, C를 모두 쓰는 길이 6의 문자열에서 이웃한 두 문자가 항상 달라야 한다. 올바른 계산은?',
      'A length-six string must use all of A, B, C with consecutive letters different. Which count is valid?',
      [
        ['첫 글자 이후 매번 두 선택이 있으므로 3·2⁵에서 두 글자로만 번갈아 쓰는 6가지를 뺀다.', 'Start with 3·2⁵ since each later position has two options. Subtract the six alternating strings using just two letters.'],
        ['글자 하나를 빼는 방법이 세 가지이므로 3·2⁵에서 3만 뺀다.', 'Subtract just three from 3·2⁵ since there are three choices of omitted letter.'],
        ['두 글자로 만든 문자열은 모두 빼야 하므로 3·2⁵에서 3·2⁶을 뺀다.', 'Subtract 3·2⁶ from 3·2⁵ to remove all strings over two letters.']
      ],
      '한 글자가 빠지면 남은 두 글자를 교대로 쓰고 첫 글자는 두 가지다. 따라서 96−3×2 = 90이다.',
      'For each omitted letter the other two must alternate, with two choices of first letter. This leaves 96−3×2 = 90.'],
    ['서로 다른 공 5개를 구별되는 상자 4개에 빈 상자 없이 넣는다. 지정된 두 공 A와 B를 서로 다른 상자에 넣는 방법은 몇 가지인가?',
      'Place five distinct balls into four labeled boxes with none empty. In how many placements are designated balls A and B in different boxes?', 216,
      '딱 한 상자만 공을 두 개 받는다. 한 쌍을 고르는 10가지에서 AB를 빼고, 그 쌍과 나머지 공 세 개를 상자에 배정하면 9×4! = 216이다.',
      'Exactly one box gets a pair. Of the ten possible pairs exclude AB, then assign the pair and three singles to the boxes in 9×4! = 216 ways.']
  ]);

  add('mastery-random', 'application', random, [
    ['G(6,1/2)에서 정점 두 개만으로 이루어진 연결 성분 수의 기댓값은? 각 간선은 독립적으로 생긴다.',
      'In G(6,1/2) with independent edges, what is the expected number of connected components of exactly two vertices?', '15/512',
      '각 정점 쌍에서 내부 간선 하나가 있고 바깥으로 가는 간선 8개가 모두 없어야 한다. 15쌍의 지시변수 기댓값을 더하면 15·(1/2)⁹이다.',
      'Each pair needs one internal edge present and eight outgoing edges absent. Summing the indicator means over 15 pairs gives 15·(1/2)⁹.'],
    ['G(8,1/2)에서 간선 수 M과 삼각형 수 T에 대해 E[M] = 14, E[T] = 7이다. 삼각형 없이 간선이 7개 이상인 그래프의 존재를 보이는 타당한 논증은?',
      'In G(8,1/2), the edge count M and triangle count T satisfy E[M] = 14 and E[T] = 7. Which argument proves existence of a triangle-free graph with at least seven edges?',
      [
        ['M−T ≥ 7인 결과를 고르고 남은 삼각형마다 간선을 하나씩 지운다.', 'Choose an outcome with M−T ≥ 7, then delete one edge from each surviving triangle.'],
        ['기댓값은 반드시 동시에 실현되므로 M = 14, T = 7인 결과를 고른다.', 'Choose an outcome with M = 14 and T = 7 because the two means must be attained simultaneously.'],
        ['M과 T는 독립이므로 M ≥ 14와 T = 0을 동시에 만족할 확률이 양수다.', 'M and T are independent, so M ≥ 14 and T = 0 jointly have positive probability.']
      ],
      'E[M−T] = 7이므로 이 값 이상인 결과가 있다. 간선을 지워 새 삼각형이 생기지 않으므로 최대 T번 지우면 된다.',
      'Since E[M−T] = 7, some outcome reaches at least seven. Deleting edges creates no new triangles, so at most T deletions suffice.'],
    ['G(6,1/2)의 삼각형 수 X에 대해 Var(X)는? 각 간선은 독립적으로 생긴다. 삼각형 두 개가 간선을 공유하는 경우를 고려하라.',
      'What is Var(X) for the triangle count X in G(6,1/2) with independent edges? Account for pairs of triangles sharing an edge.', 5,
      '지시변수 20개의 분산은 각각 7/64이다. 간선을 공유하는 무순서 쌍은 15×6 = 90개로 공분산이 1/32−1/64이다. 나머지는 독립이므로 (20×7+2×90)/64 = 5이다.',
      'Each of 20 indicators has variance 7/64. The 15×6 = 90 unordered pairs sharing an edge have covariance 1/32−1/64. Other pairs are independent, giving (20×7+2×90)/64 = 5.']
  ]);
})();
