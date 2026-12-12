// Point-set topology. Each group tests one idea across several books.
// Finite examples use the topology specified in the question.
'use strict';
(() => {
  const add = MA.coast.field('point-set');
  const basics = ['munkres/2','hy/1','kelley/1','crossley/3','engelking/1','mendelson/3'];
  const metric = ['mendelson/2','steen/5','engelking/4','kelley/4'];
  const separation = ['munkres/4','steen/2','hy/3'];
  const maps = ['crossley/2','armstrong/2','hy/1','munkres/2'];
  const connected = ['munkres/3','mendelson/4','steen/4','engelking/6','armstrong/3','crossley/4'];
  const compact = ['munkres/3','mendelson/5','steen/3','engelking/3','kelley/5','armstrong/3'];
  const product = ['munkres/2','kelley/3','engelking/2'];
  const quotient = [...product,'armstrong/4'];
  const spaces = ['munkres/7','kelley/7'];
  const variants = (values,make) => values.map(v=>make(...v));

  // The correct term is first at registration. The quiz shuffles display order.
  function terms(slug, chapters, rows) {
    add(slug,'definition',chapters,rows.map(([ko,en,desc,english,why,reason],j) => [
      desc+' 용어는?', english+' Name the term.',
      rows.slice(0,3).map((_,i)=>rows[(j+i)%rows.length].slice(0,2)),why,reason
    ]));
  }
  terms('point-terms',basics,[
    ['내부','Interior','A에 포함된 모든 열린집합의 합집합이다.','It is the union of all open sets contained in A.',
      'A에 포함된 가장 큰 열린집합이다.','It is the largest open subset of A.'],
    ['폐포','Closure','A를 포함하는 모든 닫힌집합의 교집합이다.','It is the intersection of all closed sets containing A.',
      'A를 포함하는 가장 작은 닫힌집합이다.','It is the smallest closed superset of A.'],
    ['경계','Boundary','모든 근방이 A와 그 여집합을 모두 만나는 점들의 집합이다.','It consists of the points whose every neighborhood meets both A and its complement.',
      '두 집합의 폐포를 교차해 얻는다.','Intersect the closures of the two sets.'],
    ['외부','Exterior','A와 만나지 않는 모든 열린집합의 합집합이다.','It is the union of all open sets disjoint from A.',
      'A의 여집합의 내부이다.','It is the interior of the complement of A.']
  ]);
  terms('bases',basics,[
    ['기저','Basis','원소들이 열린집합이며, 그 합집합들로 모든 열린집합을 나타낸다.','Its members are open and every open set is a union of them.',
      '각 열린집합의 각 점을 그 안에 놓인 한 기저 원소로 덮는다.','Each point of an open set belongs to a basic set inside it.'],
    ['부분기저','Subbasis','열린집합들의 모임으로 유한 교집합들을 취해 기저를 만든다.','It is a collection of open sets whose finite intersections form a basis.',
      '유한 교집합을 만든 뒤 임의의 합집합을 취한다.','Form finite intersections, then arbitrary unions.'],
    ['점 x의 국소기저','Local basis at x','x의 근방들로 이루어지고 x의 임의의 근방 안에 적어도 한 원소가 들어간다.','Its members are neighborhoods of x, and each neighborhood of x contains one of them.',
      '한 점에서만 근방을 세분하면 된다.','Only neighborhoods at that one point need to be refined.'],
    ['위상','Topology','집합 X 위에서 공집합과 X를 포함하고 임의의 합집합 및 유한 교집합에 닫힌 집합족이다.','On X, this family contains X and the empty set and is closed under arbitrary unions and finite intersections.',
      '이 집합족 전체가 바로 열린집합들의 모임이다.','The whole family specifies exactly which sets are open.']
  ]);
  terms('separation-terms',separation,[
    ['T₀','T₀','서로 다른 두 점 중 정확히 한쪽만 포함하는 열린집합이 존재한다는 공리다.','For distinct points, some open set contains exactly one of them.',
      '구별하는 방향은 한쪽이면 충분하다.','Distinguishing the points in one direction suffices.'],
    ['T₁','T₁','모든 한원소집합이 닫혀 있다는 공리다.','Every singleton is closed.',
      '한 점을 뺀 여집합은 다른 점의 열린 근방이다.','The complement of one point is an open neighborhood of any other point.'],
    ['하우스도르프','Hausdorff','서로 다른 두 점에 각각 서로소인 열린 근방을 줄 수 있다는 공리다.','Distinct points admit disjoint open neighborhoods.',
      '두 점을 동시에 분리하는 T₂ 조건이다.','Simultaneous separation of the points is the T₂ condition.'],
    ['제2가산','Second countability','공간 전체에 가산 기저가 존재한다는 조건이다.','A single countable basis exists for the whole topology.',
      '모든 열린집합을 같은 가산 기저로 생성한다.','One countable basis generates every open set.']
  ]);
  terms('map-terms',maps,[
    ['연속함수','Continuous map','공역의 모든 열린집합의 역상이 열려 있다는 조건으로 정의된다.','It is defined by the condition that preimages of open sets are open.',
      '역상은 정의역에서 검사한다.','The preimages are tested in the domain.'],
    ['열린사상','Open map','정의역의 모든 열린집합의 상이 공역에서 열려 있다는 조건이다.','Images of open sets in the domain are open in the codomain.',
      '열린집합을 순방향으로 옮긴다.','Openness here concerns direct images.'],
    ['닫힌사상','Closed map','정의역의 모든 닫힌집합의 상이 공역에서 닫혀 있다는 조건이다.','Images of closed sets in the domain are closed in the codomain.',
      '상으로 보낸 닫힌집합을 검사한다.','Test direct images of closed sets.'],
    ['위상동형사상','Homeomorphism','전단사이고 자신과 역함수가 모두 연속이다.','It is a bijection continuous in both directions.',
      '양방향에서 위상을 보존한다.','Both directions preserve the topology.']
  ]);

  add('compact-cover','theorem',compact,[
    ['콤팩트 공간의 모든 닫힌 부분공간은 콤팩트하다.','Every closed subspace of a compact space is compact.',true,'덮개를 주변 공간의 열린집합들로 올린 뒤 부분공간의 여집합을 추가한다.','Lift the cover to ambient open sets and add the complement of the subspace.'],
    ['모든 위상공간에서 콤팩트 부분집합은 닫혀 있다.','Compact subsets are closed in every topological space.',false,'두 점의 비이산 위상 {∅, X}에서 한 점은 콤팩트하지만 닫혀 있지 않다.','A singleton in a two-point indiscrete space is compact but not closed.'],
    ['콤팩트 공간에서 닫힌집합족이 유한교차성을 가지면 전체 교집합은 비어 있지 않다.','In a compact space, closed sets with the finite intersection property have nonempty intersection.',true,'전체 교집합이 비면 여집합들이 유한 부분덮개를 가진다.','Otherwise the complements have a finite subcover.'],
    ['모든 유계 거리공간은 콤팩트하다.','Every bounded metric space is compact.',false,'보통 거리의 (0,1)에서 열린덮개 (1/n,1)는 유한 부분덮개가 없다.','The cover (1/n,1) of the usual interval (0,1) has no finite subcover.']
  ]);
  add('connected-image','theorem',connected,[
    ['연결공간의 연속상은 연결이다.','The continuous image of a connected space is connected.',true,'상의 분리는 역상으로 정의역을 분리한다.','A separation of the image pulls back to one of the domain.'],
    ['연결집합 두 개의 교집합이 비지 않으면 그 교집합은 연결이다.','The nonempty intersection of two connected sets is connected.',false,'단위원의 위쪽과 아래쪽 닫힌 반원은 끝점 두 개에서만 만난다.','The closed upper and lower semicircles meet only at their two endpoints.'],
    ['연결집합의 폐포는 연결이다.','The closure of a connected set is connected.',true,'폐포를 분리하면 조밀한 원래 집합이 양쪽을 모두 만난다.','A separation of the closure would meet the original dense subset on both sides.'],
    ['모든 연결공간은 경로연결이다.','Every connected space is path connected.',false,'x>0에서 y=sin(1/x)의 그래프의 폐포가 반례다.','The closure of the graph of sin(1/x) for x>0 is a counterexample.']
  ]);
  add('sequence-net','theorem',['kelley/2','munkres/4','hy/3'],[
    ['위상공간에서 x가 A의 폐포에 속하면 A 안의 어떤 네트가 x로 수렴한다.','If x is in the closure of A, a net in A converges to x.',true,'x의 근방들을 역포함 순서로 놓고 각 근방에서 A의 점을 잡는다.','Order neighborhoods by reverse inclusion and pick a point of A in each.'],
    ['임의의 위상공간에서 모든 수렴 네트의 극한은 유일하다.','Every convergent net in any topological space has a unique limit.',false,'두 점의 비이산 공간에서 상수 네트도 양쪽 점으로 수렴한다.','Even a constant net in a two-point indiscrete space converges to both points.'],
    ['제1가산 공간에서는 수열로 폐포를 판정할 수 있다.','In a first-countable space, sequences suffice to detect closure.',true,'감소하는 가산 국소기저를 택해 각 근방에서 한 점씩 고른다.','Pick one point from each member of a decreasing countable local basis.'],
    ['가산 여집합 위상의 비가산 공간에서 서로 다른 점들로 된 단사 수열은 모든 점으로 수렴한다.','An injective sequence converges to every point of an uncountable space with the cocountable topology.',false,'후보 극한 외의 모든 수열값을 뺀 열린 근방에 결국 들어갈 수 없다.','Delete every sequence value except the proposed limit to get a neighborhood the sequence eventually avoids.']
  ]);
  add('countability','theorem',separation,[
    ['제2가산 공간의 모든 부분공간은 제2가산이다.','Every subspace of a second-countable space is second countable.',true,'가산 기저의 원소들을 부분공간과 교차한다.','Intersect the countable basis with the subspace.'],
    ['모든 제1가산 공간은 제2가산이다.','Every first-countable space is second countable.',false,'비가산 이산공간의 기저는 모든 한원소집합을 포함해야 한다.','Every basis of an uncountable discrete space contains all singletons.'],
    ['모든 가분 거리공간은 제2가산이다.','Every separable metric space is second countable.',true,'가산 조밀집합을 중심으로 하고 양의 유리수 반지름을 갖는 공들을 쓴다.','Use balls with centers in a countable dense set and positive rational radii.'],
    ['비가산 이산공간은 가분이다.','An uncountable discrete space is separable.',false,'이산공간의 조밀집합은 공간 전체뿐이다.','Only the entire space is dense in a discrete space.']
  ]);

  add('projection','theorem',product,[
    ['보통 위상의 좌표사영 ℝ² → ℝ은 닫힌사상이다.','The usual coordinate projection ℝ² → ℝ is a closed map.',false,'닫힌 쌍곡선 xy=1의 사영은 0을 제외한 실수 전체이다.','The closed hyperbola xy=1 projects onto the nonzero reals.'],
    ['곱위상에서 좌표사영은 열린사상이다.','Coordinate projections in the product topology are open maps.',true,'비어 있지 않은 기저 원소의 사영은 열린집합이다.','Nonempty basic boxes project to open sets.'],
    ['곱위상에서 연속성을 확인하려면 각 좌표함수의 연속성으로 충분하다.','Continuity into a product with the product topology follows from continuity of each component.',true,'부분기저 원소의 역상이 모두 열린집합이다.','The preimages of all subbasic opens are open.'],
    ['곱위상을 준 무한히 많은 두 점 이산공간의 곱은 이산공간이다.','An infinite product of discrete two-point spaces is discrete in the product topology.',false,'기본 근방은 유한 개의 좌표만 제한한다.','A basic neighborhood restricts only finitely many coordinates.']
  ]);
  add('identification','theorem',quotient,[
    ['모든 연속 전단사는 몫사상이다.','Every continuous bijection is a quotient map.',false,'두 점 이산공간에서 같은 집합에 자명한 위상을 준 공간으로의 항등함수를 보라.','Use the identity from the discrete to the indiscrete topology on two points.'],
    ['열린 연속 전사는 몫사상이다.','An open continuous surjection is a quotient map.',true,'열린 역상을 다시 상으로 보내면 원래 집합이 된다.','The image of an open preimage recovers the original set.'],
    ['[0,1]의 두 끝점을 붙인 몫공간은 원과 위상동형이다.','Identifying the endpoints of [0,1] gives a quotient homeomorphic to a circle.',true,'t ↦ exp(2πit)가 콤팩트 공간에서 하우스도르프 공간으로의 연속 전단사를 유도한다.','The exponential exp(2πit) induces a continuous bijection from compact to Hausdorff.'],
    ['하우스도르프 공간의 모든 몫공간은 하우스도르프이다.','Every quotient of a Hausdorff space is Hausdorff.',false,'ℝ에서 (0,1)을 한 점으로 줄이면 이 점의 역상이 닫혀 있지 않다.','Collapse (0,1) in ℝ to a point. Its preimage is not closed.']
  ]);
  add('uniform-limits','theorem',spaces,[
    ['[0,1]의 연속 실함수열이 점별수렴하면 극한은 연속이다.','A pointwise limit of continuous real functions on [0,1] is continuous.',false,'xⁿ의 극한은 1에서 불연속이다.','The limit of xⁿ jumps at 1.'],
    ['연속 실함수열의 균등극한은 연속이다.','A uniform limit of continuous real functions is continuous.',true,'극한에 균등하게 가까운 한 항에 연속성을 적용한다.','Apply continuity to one term uniformly close to the limit.'],
    ['[0,1]의 연속 실함수 공간은 상한 거리에서 완비이다.','The continuous real functions on [0,1] are complete in the supremum metric.',true,'코시열의 점별극한이 균등극한이므로 연속이다.','A Cauchy sequence converges uniformly to its pointwise limit, which is continuous.'],
    ['(0,1) 위의 모든 연속 실함수는 균등연속이다.','Every continuous real function on (0,1) is uniformly continuous.',false,'1/x는 1/n과 1/(n+1)에서 항상 1만큼 차이가 난다 (n≥2).','For n≥2, the values of 1/x at 1/n and 1/(n+1) always differ by 1.']
  ]);

  const series = (n, f) => Array.from({length:5},(_,i)=>f(n+i));
  add('discrete-opens','calculation',basics,series(3,n=>[
    '점이 '+n+'개인 이산공간의 공집합을 제외한 열린집합 수는?',
    'How many nonempty open sets does a discrete space of '+n+' points have?',2**n-1,
    '각 점의 포함 여부를 정한 뒤 공집합을 뺀다. 2^'+n+' − 1.',
    'Choose membership independently and remove the empty set, giving 2^'+n+' − 1.'
  ]));
  add('chain-closure','application',basics,variants([[6,2],[7,5],[9,4],[11,8],[13,6]],(n,k)=>[
    'X={1,…,'+n+'}에서 열린집합은 공집합과 모든 첫 구간 {1,…,j}이다. {'+k+'}의 폐포의 원소 수는?',
    'On X={1,…,'+n+'}, the opens are ∅ and all initial segments {1,…,j}. How many points are in the closure of {'+k+'}?',n-k+1,
    '가장 작은 닫힌 상위집합은 {'+k+',…,'+n+'}이다.',
    'The smallest closed superset is {'+k+',…,'+n+'}.'
  ]));
  add('particular-point','calculation',basics,series(4,n=>[
    '점이 '+n+'개인 X에서 공집합과 p를 포함하는 집합들만 열려 있다. q≠p일 때 q의 열린 근방 수는?',
    'On a '+n+'-point set the opens are ∅ and all sets containing p. How many open neighborhoods does q≠p have?',2**(n-2),
    'p와 q를 반드시 포함하고 나머지 '+(n-2)+'개는 자유로이 고른다.',
    'Include p and q and choose freely among the remaining '+(n-2)+' points.'
  ]));
  add('interval-boundary','application',basics,series(2,n=>[
    'ℝ에서 k=1,…,'+n+'에 대한 반열린 구간 [3k,3k+1)의 합집합은 경계점이 몇 개인가?',
    'In ℝ, how many boundary points does the union of [3k,3k+1) for k=1,…,'+n+' have?',2*n,
    '구간 사이에 틈이 있으므로 양 끝점이 모두 서로 다른 경계점이다.',
    'The gaps make both endpoints of each interval distinct boundary points.'
  ]));
  add('sierpinski-target','application',maps,series(3,n=>[
    '열린집합이 '+n+'개인 X에서 {∅,{1},{0,1}}을 위상으로 갖는 {0,1}로 가는 연속함수 수는?',
    'X has '+n+' open sets. How many continuous maps X → {0,1} are there for target topology {∅,{1},{0,1}}?',n,
    '1의 역상으로 임의의 열린집합을 고르면 함수가 유일하게 결정된다.',
    'Choose any open set as the fiber over 1. This determines the map uniquely.'
  ]));
  add('connected-fibers','application',[...maps,...connected],variants([[2,2],[2,3],[3,2],[3,4],[4,3]],(k,m)=>[
    '서로소인 닫힌 유계 실수 구간 '+k+'개(모두 비어 있지 않음)의 합집합에서 '+m+'점 이산공간으로 가는 연속함수 수는?',
    'How many continuous maps go from a union of '+k+' disjoint nonempty compact real intervals to a discrete '+m+'-point space?',m**k,
    '각 구간은 연결이고 합집합에서 열려 있다. 구간마다 상수값을 독립적으로 고른다.',
    'Each interval is connected and open in the union. Choose a constant value independently on each.'
  ]));
  add('quotient-order','calculation',quotient,variants([[7,3],[8,5],[9,4],[13,6],[15,9]],(n,k)=>[
    n+'점 이산공간에서 '+k+'점만 하나로 붙인다. 몫공간의 연결성분 수는?',
    'Identify '+k+' points to a single point in a discrete '+n+'-point space, leaving all others distinct. How many connected components result?',n-k+1,
    '모든 부분집합의 역상이 열려 있으므로 몫공간도 이산이다. 남은 점 수에 1을 더한다.',
    'Every subset has open preimage, so the quotient is discrete. Add one to the count of remaining points.'
  ]));
  add('punctured-circle','application',connected,series(2,n=>[
    '평면의 단위원에서 서로 다른 점 '+n+'개를 제거한 공간의 경로성분 수는?',
    'How many path components remain when '+n+' distinct points are removed from the unit circle?',n,
    '제거한 점들을 원주 순서로 놓으면 연속하는 두 점 사이의 열린 호가 각각 한 성분이다.',
    'In cyclic order, each open arc between consecutive removed points forms one component.'
  ]));


  add('integer-ball','calculation',metric,series(2,r=>[
    '거리 d(x,y)=|x−y|인 정수 공간에서 중심이 7이고 반지름이 '+r+'인 열린 공의 점 수는?',
    'On the integers with d(x,y)=|x−y|, how many points lie in the open ball of radius '+r+' centered at 7?',2*r-1,
    '중심에서 양쪽으로 '+(r-1)+'칸씩 포함하며 중심도 센다.',
    'Count the center and '+(r-1)+' steps on each side. The endpoints at the radius are excluded.'
  ]));
  add('taxicab-distance','calculation',metric,variants([[1,4,2],[3,2,5],[6,7,1],[5,8,3],[4,1,4]],(x,y,z)=>[
    '평면에서 택시 거리 d((−'+x+', '+y+'), ('+z+', 0))는?',
    'Find the taxicab distance between (−'+x+', '+y+') and ('+z+', 0).',x+y+z,
    '좌표별 절댓값 차를 더한다. '+(x+z)+' + '+y+'.',
    'Sum the absolute differences of the coordinates, '+(x+z)+' + '+y+'.'
  ]));
  add('cover-cardinality','application',compact,series(3,n=>[
    n+'점 이산공간의 모든 열린 덮개에 대하여 원소가 N개 이하인 부분덮개가 존재한다. 가능한 최소 N은?',
    'Every open cover of a discrete '+n+'-point space has a subcover of size at most N. What is the smallest such N?',n,
    '각 점을 덮는 집합을 하나씩 고르면 충분하고 한원소집합 덮개가 이 한계를 달성한다.',
    'One set per point suffices, and the cover by singletons attains the bound.'
  ]));
  add('uniform-distance','calculation',spaces,variants([[3,2],[4,3],[5,2],[6,3],[2,4]],(a,r)=>[
    '[0,'+r+']에서 f(x)='+a+'x²+x와 g(x)=x의 상한 거리(균등 노름으로 유도)는?',
    'What is the distance induced by the supremum norm between f(x)='+a+'x²+x and g(x)=x on [0,'+r+']?',a*r*r,
    '절댓값 차 '+a+'x²는 오른쪽 끝점에서 최대이다.',
    'The absolute difference '+a+'x² is maximal at the right endpoint.'
  ]));
  add('product-local-base','application',product,series(3,n=>[
    '{0,1}에 이산위상을 주고 '+n+'번 곱한다. 지정한 점 하나만 남기는 기본 열린 상자를 만들려면 최소 몇 좌표를 제한해야 하는가?',
    'In the product of '+n+' discrete copies of {0,1}, how many coordinates must be restricted at minimum for a basic open box to isolate a given point?',n,
    '자유 좌표가 하나라도 있으면 그 값을 뒤집은 다른 점도 들어간다.',
    'Any unrestricted coordinate could be flipped, producing a second point in the box.'
  ]));
  add('mastery','application',['munkres/3','armstrong/3'],[
    ['함수 f:[0,1]→[0,1]의 그래프 G가 단위 정사각형에서 닫혀 있다. 연속성을 보이는 올바른 논증은?',
      'The graph G of f:[0,1]→[0,1] is closed in the unit square. Which proof of continuity is valid?',
      [
        ['G는 콤팩트하다. 첫 좌표사영은 G에서 [0,1]로의 위상동형이므로 역함수에 둘째 사영을 합성한다.',
          'G is compact. Its first projection onto [0,1] is a homeomorphism. Follow its inverse by the second projection.'],
        ['G는 닫혀 있어 연결이다. 따라서 f는 연속이다.',
          'G is closed, hence connected. Thus f is continuous.'],
        ['두 좌표사영이 모두 전단사이므로 f는 위상동형이다.',
          'Both projections are bijective, so f is a homeomorphism.']
      ],
      '첫 사영은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전단사다. 그 역함수 x ↦ (x,f(x))도 연속이다.',
      'The first projection is a continuous bijection from compact to Hausdorff. Its inverse x ↦ (x,f(x)) is continuous too.'],
    ['[0,1]에서 원 S¹으로 가는 연속 전단사가 존재하지 않는 이유로 옳은 것은?',
      'Which argument correctly rules out a continuous bijection from [0,1] onto the circle S¹?',
      [
        ['위상동형이어야 하지만 1/2과 그 상을 각각 제거하면 연결성이 달라진다.',
          'It would be a homeomorphism, yet deleting 1/2 and its image gives different connectedness properties.'],
        ['구간의 연속상은 항상 실수의 구간이다.',
          'Every continuous image of an interval is an interval in the real line.'],
        ['[0,1]은 콤팩트하지만 S¹은 콤팩트하지 않다.',
          '[0,1] is compact but S¹ is not compact.']
      ],
      '콤팩트에서 하우스도르프로 가는 연속 전단사는 위상동형이다. 구간의 중점을 지우면 둘로 갈라지지만 원에서 한 점을 지우면 연결이다.',
      'A continuous bijection from compact to Hausdorff is a homeomorphism. Removing the midpoint disconnects the interval, whereas a punctured circle is connected.'],
    ['평면의 비어 있지 않은 콤팩트 연결집합열 K₁ ⊇ K₂ ⊇ …의 교집합 K에 대해 반드시 옳은 것은?',
      'Let K₁ ⊇ K₂ ⊇ … be nonempty compact connected sets in the plane. What must hold for their intersection K?',
      [
        ['K는 비어 있지 않고 연결이다.','K is nonempty and connected.'],
        ['K는 정확히 한 점이다.','K is exactly one point.'],
        ['K는 어떤 n에 대해 Kₙ과 같다.','K equals Kₙ for some n.']
      ],
      'K₁의 콤팩트성으로 K는 비지 않는다. K가 분리되면 두 콤팩트 조각을 서로소 열린집합으로 감싼다. 그 합집합 밖에 모든 Kₙ이 점을 가지면 그 밖에 공통점도 생긴다. 따라서 어떤 Kₙ이 분리되어 모순이다.',
      'Compactness of K₁ gives nonemptiness. A separation of K would yield disjoint open neighborhoods of its compact pieces. Some Kₙ lies in their union by compactness (otherwise all share a point outside), contradicting connectedness.'],
    ['서로소인 두 원에서 각각 서로 다른 두 점씩 제거한 공간 X가 있다. X에서 세 점 이산공간으로 가는 연속 전사는 몇 개인가?',
      'Remove two distinct points from each of two disjoint circles. How many continuous surjections are there from this space onto a discrete three-point space?',36,
      '열린 호 네 개에서 함수는 각각 상수다. 세 값을 모두 쓰는 배정은 포함배제로 3⁴ − 3·2⁴ + 3 = 36개다.',
      'Each of the four open arcs gets a constant value. Inclusion-exclusion gives 3⁴ − 3·2⁴ + 3 = 36 assignments using all three values.'],
    ['ℝ의 콤팩트 부분집합 K에 연결성분이 7개 있고, 그중 정확히 3개가 한 점이다. ℝ에서 K의 경계점 수는?',
      'A compact subset K of ℝ has seven connected components, exactly three of which are singletons. How many boundary points does K have in ℝ?',11,
      '성분은 K에서 닫혀 있어 콤팩트하고, 연결이므로 닫힌 구간 또는 한 점이다. 유한 개라 서로 떨어져 있다. 따라서 4·2 + 3 = 11이다.',
      'Components are closed in K, hence compact. Connectedness makes each a closed interval or a singleton. Finitely many disjoint compact pieces have gaps, so count 4·2 + 3 = 11.'],
    ['평면의 X={(0,0)} ∪ {(1/n,0) | n=1,2,…}를 반지름 1/10인 열린 공들로 덮는다. 중심은 X의 점만 가능하다. 필요한 최소 공의 개수는?',
      'Cover X={(0,0)} ∪ {(1/n,0) | n=1,2,…} in the Euclidean plane by open balls of radius 1/10 centered in X. What is the minimum number of balls?',4,
      '첫 좌표 1과 1/2은 각각 자신만 덮는 공이 필요하다. 1/3과 0은 한 공에 들어갈 수 없다. 중심 1/4은 n=3,…,6을, 1/11은 n≥6과 0을 덮으므로 총 네 개면 충분하다.',
      'Only balls centered at 1 and 1/2 cover those points, and each covers just its center. The points at 1/3 and 0 cannot share a ball. Centers at 1/4 and 1/11 cover all remaining points.']
  ]);
})();
