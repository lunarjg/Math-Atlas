// Basic analysis. Related prompts share a family for sampling. Parameterized
// exercises use small exact integers, with all constants fixed at registration.
'use strict';
(() => {
  const add = MA.coast.field('basic-analysis');
  const formula = text => '\\(' + text + '\\)';
  function frac(a,b) {
    let u = Math.abs(a), v = b;
    while (v) [u,v] = [v,u % v];
    return b === u ? a/u : (a/u) + '/' + (b/u);
  }

  // Name the concept. The extra sentence distinguishes it from nearby notions.
  function terms(slug, chapters, rows) {
    add(slug,'definition',chapters,rows.map(([ko,en,k,e,why,reason],i) => {
      const answers = [i, (i+1)%rows.length, (i+3)%rows.length].map(j=>rows[j].slice(0,2));
      return [k+' 무엇의 정의인가?',e+' Which concept is defined?',answers,why,reason];
    }));
  }
  terms('order',['wade/1','abbott/1','pma/1','tao-a1/5','bartle-sherbert/2','apostol/1'],[
    ['상한','Supremum','집합의 모든 상계 중 가장 작은 수.','The least of all upper bounds of a set.','집합에 속할 필요는 없다.','It need not belong to the set.'],
    ['하한','Infimum','집합의 모든 하계 중 가장 큰 수.','The greatest of all lower bounds of a set.','(0,1)의 경우 0이다.','For (0,1) this is zero.'],
    ['최댓값','Maximum','집합에 속하면서 그 집합의 상계인 수.','An upper bound that belongs to the set.','상한을 실제로 달성한다.','This is an attained supremum.'],
    ['최솟값','Minimum','집합에 속하면서 그 집합의 하계인 수.','A lower bound that belongs to the set.','하한을 실제로 달성한다.','This is an attained infimum.'],
    ['상계','Upper bound','집합의 각 원소보다 크거나 같은 실수.','Any real number at least as large as every element of a set.','그보다 큰 수도 같은 조건을 만족한다.','Any larger number also qualifies.']
  ]);
  terms('neighborhoods',['pma/2','abbott/3','kim/2','apostol/3','bartle-sherbert/11'],[
    ['내점','Interior point','어떤 열린 근방 전체가 집합 안에 들어가는 점.','A point having an open neighborhood contained in the set.','근방 안의 모든 점이 집합에 속한다.','Every point of that neighborhood belongs to the set.'],
    ['경계점','Boundary point','모든 근방이 집합과 그 여집합 양쪽에 닿는 점.','A point whose every neighborhood meets both a set and its complement.','두 집합의 폐포에 모두 속한다.','It lies in the closure of each.'],
    ['집적점','Accumulation point','자신을 뺀 모든 근방이 집합과 만나는 점.','A point whose every punctured neighborhood meets the set.','자기 자신만으로는 조건을 채울 수 없다.','The point itself cannot serve as the witness.'],
    ['고립점','Isolated point','집합에 속하며 어떤 근방에는 집합의 다른 점이 없는 점.','A member with a neighborhood containing no other member.','그 근방과 집합의 교집합은 한원소 집합이다.','The intersection with that neighborhood is a singleton.'],
    ['외점','Exterior point','어떤 근방이 집합과 만나지 않는 점.','A point with a neighborhood disjoint from the set.','여집합의 내점이다.','This is an interior point of the complement.']
  ]);
  terms('function-spaces',['kim/7','pugh/4','pma/7','abbott/6'],[
    ['균등수렴','Uniform convergence','임의의 양의 오차에 대해 모든 점에 동시에 적용되는 하나의 시작 번호가 존재하는 수렴.','For every positive tolerance, a single tail index works at every point.','시작 번호가 점에 의존하지 않는다.','The index is independent of the point.'],
    ['점별수렴','Pointwise convergence','각 점을 고정할 때 함수값의 수열이 그 점의 극한값으로 수렴하는 조건.','At each fixed point the sequence of values converges to the stated limit there.','점에 따라 수렴 속도가 달라도 된다.','The rate may vary with the point.'],
    ['상한 노름','Supremum norm','유계함수의 절댓값들이 이루는 집합의 상한.','The supremum of all absolute values of a bounded function.','함수 전체의 최대 크기를 상한으로 잰다.','This bounds the size over the whole domain.'],
    ['균등연속','Uniform continuity','함수 하나에 대해 허용 오차마다 정의역 전체에 공통인 양의 거리 한계가 존재하는 연속성.','A single function admits one positive distance threshold across its domain for each error tolerance.','임의의 두 점에 같은 한계를 쓴다.','The same threshold works for every pair.'],
    ['동등연속','Equicontinuity','함수족의 각 정의역 점에서 오차마다 모든 구성원에 공통인 연속성 반경을 잡을 수 있는 성질.','At each domain point and tolerance a common continuity radius works for every function in a family.','반경은 점에 의존해도 함수에는 의존하지 않는다.','The radius can depend on the point but not the member.']
  ]);
  terms('sets',['tao-a1/3','apostol/2','bartle-sherbert/1'],[
    ['단사','Injection','서로 다른 입력을 항상 서로 다른 출력으로 보내는 함수.','A map sending distinct inputs to distinct outputs.','각 원상 섬유의 크기는 1 이하이다.','Each fiber contains at most one element.'],
    ['전사','Surjection','공역의 각 점이 적어도 한 번 함수값으로 나타나는 함수.','A map hitting each element of its codomain at least once.','치역과 공역이 일치한다.','The image equals the codomain.'],
    ['전단사','Bijection','공역의 각 원소에 원상이 정확히 하나씩 존재하는 함수.','A map with exactly one preimage for each codomain element.','역함수를 정의할 수 있다.','This guarantees an inverse function.'],
    ['멱집합','Power set','주어진 집합의 모든 부분집합을 원소로 갖는 집합.','The collection of all subsets of a given set.','공집합과 원래 집합도 포함한다.','It includes the empty set and the original set.'],
    ['곱집합','Cartesian product','두 집합에서 순서대로 하나씩 뽑은 모든 순서쌍의 집합.','The set of all ordered pairs chosen in order from two sets.','두 좌표의 위치가 구별된다.','The two coordinate positions are distinguished.']
  ]);

  add('sequence-claims','theorem',['wade/2','tao-a1/6','pma/3','abbott/2','kim/1'],[
    ['유계인 실수열에는 수렴하는 부분수열이 있다.','Every bounded real sequence has a convergent subsequence.',true,'볼차노–바이어슈트라스 정리이다.','Apply Bolzano–Weierstrass.'],
    ['실수열에 수렴하는 부분수열이 하나 있으면 원래 수열도 수렴한다.','A real sequence converges if it has one convergent subsequence.',false,'1과 −1이 번갈아 나타나는 수열을 보라.','Alternating 1 and −1 gives a counterexample.'],
    ['단조증가하는 실수열은 위로 유계이면 그 값들의 상한으로 수렴한다.','An increasing real sequence bounded above converges to its supremum.',true,'상한에 임의로 가까운 항 이후는 그 항보다 작지 않다.','Once a term approaches the supremum, later terms stay at least that large.'],
    ['연속한 두 항의 차가 0으로 가면 실수열은 코시 수열이다.','A real sequence is Cauchy if successive differences tend to zero.',false,'조화급수의 부분합은 이 조건을 만족하지만 발산한다.','Harmonic partial sums meet the condition but diverge.'],
    ['수렴하는 실수열에서 유한 개의 항을 바꾸어도 극한값은 같다.','Changing finitely many terms preserves the limit of a convergent real sequence.',true,'마지막으로 바뀐 항 이후의 꼬리는 같다.','The tails agree after the last change.']
  ]);
  add('countability','theorem',['tao-a1/8','apostol/2','abbott/1'],[
    ['정수 집합의 모든 부분집합은 기껏해야 가산이다.','Each subset of the integers is at most countable.',true,'정수의 나열에서 해당 원소만 남긴다.','Keep just the relevant terms in an enumeration of the integers.'],
    ['실수 직선의 모든 유계 부분집합은 가산이다.','All bounded subsets of the real line are countable.',false,'닫힌 단위구간이 반례다.','The closed unit interval is uncountable.'],
    ['양의 정수의 순서쌍 전체는 가산이다.','All ordered pairs of positive integers form a countable set.',true,'좌표의 합이 작은 순으로 나열하면 된다.','List the pairs by increasing coordinate sum.'],
    ['자연수의 모든 부분집합을 하나의 수열로 나열할 수 있다.','All subsets of the natural numbers can be listed in a sequence.',false,'칸토어의 대각선 논법으로 빠진 집합을 만들 수 있다.','Cantor’s diagonal argument produces a missing subset.'],
    ['실수의 모든 비가산 부분집합은 열린구간을 포함한다.','Every uncountable subset of the real line contains a nonempty open interval.',false,'무리수 집합에는 그런 구간이 없다.','The irrationals are uncountable but every open interval contains a rational.']
  ]);
  add('mappings','theorem',['zorich2/9','pma/4','wade/10','kim/3','apostol/4'],[
    ['거리공간 사이 연속함수의 열린집합에 대한 역상은 열려 있다.','Under a continuous map of metric spaces, preimages of open sets are open.',true,'각 역상 점의 충분히 작은 근방도 역상에 포함된다.','Continuity gives a neighborhood inside the preimage at each of its points.'],
    ['실수에서 실수로 가는 모든 연속함수는 열린집합을 열린집합으로 보낸다.','Every continuous real map on the line sends open sets to open sets.',false,'상수함수는 열린구간을 한 점으로 보낸다.','A constant map collapses an interval to a singleton.'],
    ['콤팩트 집합의 연속상은 콤팩트하다.','The continuous image of a compact set is compact.',true,'열린 덮개를 역상으로 옮기면 유한 부분덮개를 얻는다.','Pull the open cover back and extract a finite subcover.'],
    ['연속인 실함수는 항상 닫힌집합을 닫힌집합으로 보낸다.','A continuous map of the real line always sends closed sets to closed sets.',false,'지수함수는 실수 전체를 (0,∞)로 보낸다.','The exponential sends the closed set ℝ to (0,∞).'],
    ['연결공간에서 이산공간으로 가는 연속함수의 상은 한 점 이하이다.','A continuous map from a connected space into a discrete space has at most one value.',true,'이산공간에서는 두 점 이상인 집합이 연결될 수 없다.','A connected subset of a discrete space cannot contain two points.']
  ]);
  add('uniform-claims','theorem',['zorich2/16','wade/7','kim/6','bartle-sherbert/8','pma/7','apostol/9'],[
    ['[0,1]에서 xⁿ은 점별수렴하지만 균등수렴하지 않는다.','On [0,1], xⁿ converges pointwise but not uniformly.',true,'점별극한은 1에서 불연속이다.','The pointwise limit jumps at 1.'],
    ['연속함수열의 점별극한은 언제나 연속이다.','Pointwise limits of continuous functions are always continuous.',false,'[0,1]에서 xⁿ의 극한은 1에서 불연속이다.','On [0,1] the limit of xⁿ is discontinuous at 1.'],
    ['[0,1]에서 sin(nx)/n은 0으로 균등수렴한다.','On [0,1], sin(nx)/n converges uniformly to zero.',true,'절댓값이 1/n 이하이다.','Its magnitude is bounded by 1/n.'],
    ['[0,1]에서 미분가능 함수열이 균등수렴하면 도함수열도 균등수렴한다.','Uniform convergence of differentiable functions on [0,1] implies uniform convergence of their derivatives.',false,'sin(nx)/n의 도함수 cos(nx)는 1에서조차 수렴하지 않는다.','The derivatives of sin(nx)/n are cos(nx), which fail to converge even at 1.'],
    ['닫힌 유계구간에서 연속함수열이 균등수렴하면 적분과 극한을 교환할 수 있다.','Uniform limits of continuous functions on a compact interval commute with integration.',true,'적분 오차는 구간 길이와 상한 노름 오차의 곱 이하이다.','The error is bounded by interval length times the uniform error.']
  ]);
  add('differentiate','counterexample',['abbott/5','pma/5','wade/4','tao-a1/10','kim/4','apostol/5'],[
    ['실함수가 한 점에서 미분가능하면 그 점에서 연속이다.','Differentiability of a real function at a point implies continuity there.',true,'함숫값의 차는 차분몫에 입력의 차를 곱한 값이다.','Multiply the difference quotient by the input increment.'],
    ['실함수가 모든 점에서 연속이면 적어도 한 점에서 미분가능하다.','Every continuous function on the real line is differentiable somewhere.',false,'바이어슈트라스 함수 중에는 어디에서도 미분가능하지 않은 예가 있다.','A Weierstrass function can be nowhere differentiable.'],
    ['도함수가 한 점에서 0이면 그 점은 반드시 극값을 주는 점이다.','A zero derivative necessarily gives a local extremum.',false,'x³은 0을 지나면서 계속 증가한다.','The cubic x³ keeps increasing through zero.'],
    ['구간에서 도함수가 양수이면 함수는 그 구간에서 엄격히 증가한다.','A positive derivative throughout an interval implies strict increase there.',true,'평균값 정리를 적용한다.','Apply the mean value theorem.'],
    ['실함수가 미분가능하면 도함수도 반드시 연속이다.','The derivative of a differentiable real function is necessarily continuous.',false,'0에서 0으로 연장한 x²sin(1/x)의 도함수는 0 근처에서 진동한다.','Extend x²sin(1/x) by zero. Its derivative oscillates near zero.']
  ]);
  add('series-claims','counterexample',['wade/6','pma/3','tao-a1/7','bartle-sherbert/9','apostol/8'],[
    ['급수의 일반항이 0으로 가는 것은 급수 수렴의 충분조건이다.','Terms tending to zero suffice for convergence of a series.',false,'조화급수는 발산한다.','The harmonic series diverges.'],
    ['실수 급수가 절대수렴하면 항을 재배열해도 합이 보존된다.','Rearranging an absolutely convergent real series preserves its sum.',true,'절댓값 급수의 꼬리로 오차를 제어할 수 있다.','Absolute tails control the rearrangement error.'],
    ['두 발산급수를 항별로 더하면 반드시 발산한다.','Adding two divergent series term by term must give divergence.',false,'각각 일반항이 1과 −1인 두 급수의 합은 영급수다.','The series with constant terms 1 and −1 cancel exactly.'],
    ['음이 아닌 항의 급수에 대해 부분합이 유계이면 급수는 수렴한다.','A nonnegative series converges if its partial sums are bounded.',true,'부분합이 단조증가하고 위로 유계이다.','The partial sums increase and are bounded above.'],
    ['수렴하는 모든 실수 급수는 절대수렴한다.','Every convergent real series converges absolutely.',false,'교대조화급수는 조건수렴한다.','The alternating harmonic series converges only conditionally.']
  ]);

  const exercise = (id,keys,params,make,kind='calculation',difficulty=2) =>
    add(id,kind,keys,params.map(make),difficulty);
  exercise('epsilon-index',['wade/2','abbott/2','tao-a1/6','pma/3'],[3,5,7,9,12],k=>{
    const expr=formula('1/n < 1/'+k);
    return ['모든 n ≥ N에 대해 '+expr+'인 최소 자연수 N은?',
      'Find the least positive integer N such that '+expr+' for every n ≥ N.',k+1,
      'n = '+k+'이면 등호가 성립하므로 그다음 정수부터 가능하다.',
      'At n = '+k+' we have equality, so start at the next integer.'];
  });
  exercise('norm-square',['wade/8','spivak-com/1'],[[3,-2,1],[-2,4,2],[1,1,-5],[-3,4,5],[2,-6,1]],v=>{
    const x=formula('v=('+v.join(',')+')'), squares=v.map(t=>t*t);
    return ['실수 벡터 '+x+'의 유클리드 노름의 제곱은?',
      'What is the squared Euclidean norm of '+x+'?',squares.reduce((a,b)=>a+b),
      '좌표의 제곱을 더하면 '+squares.join(' + ')+'이다.',
      'Sum the squared coordinates, '+squares.join(' + ')+'.'];
  });
  exercise('vector-limit',['wade/9','zorich1/7'],[2,4,6,9,11],k=>{
    const x=formula('v_n=((-1)^n\\cdot '+k+',1/n)');
    return [x+'일 때 n → ∞에서 유클리드 노름의 극한은?',
      'For '+x+', find the limit of the Euclidean norms as n → ∞.',k,
      '첫 좌표는 진동하나 제곱은 '+k*k+'으로 일정하고 둘째 좌표는 0에 수렴한다.',
      'The first coordinate oscillates but its square stays at '+k*k+'. The second tends to zero.'];
  });
  exercise('single-jump',['pma/6','kim/5','apostol/7'],[[2,3],[4,1],[3,2],[2,5],[5,2]],([c,b])=>{
    const x=formula('\\int_0^6 x^2\\,d\\alpha(x)');
    return ['α는 x < '+c+'에서 0, 나머지에서 '+b+'이다. '+x+'의 값은?',
      'Let α be 0 for x < '+c+' and '+b+' otherwise. Evaluate '+x+'.',b*c*c,
      '유일한 점프 크기 '+b+'에 그 점에서의 함수값 '+c*c+'을 곱한다.',
      'Multiply the only jump size '+b+' by the integrand value '+c*c+' there.'];
  });
  exercise('total-variation',['apostol/6'],[1,3,4,5,7],a=>{
    const x=formula('f(x)=(x-'+a+')^2'), I='[0,'+(a+2)+']';
    return [I+'에서 '+x+'의 전변동은?', 'Find the total variation of '+x+' on '+I+'.',a*a+4,
      a*a+'에서 0까지 감소한 뒤 4까지 증가한다.',
      'The value drops from '+a*a+' to zero, then rises to 4.'];
  });
  exercise('parameter-integral',['kim/8','zorich2/17'],[2,3,5,6,9],k=>{
    const x=formula('F(t)=\\int_0^1 e^{t x^'+k+'}\\,dx');
    return [x+'일 때 F′(0)은?', 'Given '+x+', find F′(0).',frac(1,k+1),
      '편도함수가 연속이므로 적분 안에서 미분한다. t = 0에서 피적분함수는 '+formula('x^'+k)+'이다.',
      'The partial derivative is continuous. Differentiate inside, then integrate '+formula('x^'+k)+' at t = 0.'];
  },'calculation',3);
  exercise('fourier-harmonic',['wade/14','kim/9','apostol/11','zorich2/18'],[2,3,4,6,8],k=>{
    const x=formula('f(x)=\\cos('+k+'x)\\cos('+(k+1)+'x)');
    return ['주기가 2π인 '+x+'의 푸리에 급수에서 0이 아닌 계수를 갖는 가장 높은 주파수 번호는?',
      'In the 2π-periodic Fourier series of '+x+', which is the largest frequency index with nonzero coefficient?',2*k+1,
      '곱을 합으로 바꾸면 주파수 번호는 두 수의 차 1과 합 '+(2*k+1)+'이다.',
      'Product-to-sum gives two frequencies, the difference 1 and the sum '+(2*k+1)+'.'];
  },'application',3);
  exercise('implicit-slope',['apostol/13','wade/11','pma/9','zorich2/10','spivak-com/2','apostol/12'],[1,2,3,5,7],a=>{
    const x=formula('x^2+'+(a===1?'':a)+'y+y^3=4');
    return ['곡선 '+x+' 위의 점 (2,0)에서 dy/dx는?', 'Find dy/dx at (2,0) on '+x+'.',frac(-4,a),
      '양변을 x로 미분한 뒤 대입하면 4 + '+a+'·y′ = 0이다.',
      'Differentiating with respect to x and substituting gives 4 + '+a+'·y′ = 0.'];
  });
  exercise('double-integral',['wade/12','apostol/14','zorich2/11','spivak-com/3'],[[2,3],[4,2],[1,8],[3,4],[2,5]],([a,b],i)=>{
    const power=i%2?2:1, x=formula('\\int_0^'+a+'\\int_0^'+b+' x'+(power===1?'':'^2')+'y\\,dy\\,dx');
    return [x+'의 값은?', 'Evaluate '+x+'.',frac(a**(power+1)*b*b,2*(power+1)),
      '두 단일 적분의 곱 '+formula(a+'^{'+(power+1)+'}/'+(power+1)+'\\cdot '+b+'^2/2')+'로 분리한다.',
      'Separate into the product '+formula(a+'^{'+(power+1)+'}/'+(power+1)+'\\cdot '+b+'^2/2')+'.'];
  });
  exercise('cube-flux',['wade/13','zorich2/13','zorich2/14'],[[2,3,4],[3,2,7],[5,2,3],[2,6,9],[5,7,3]],([a,b,c])=>{
    const x=formula('F=('+a+'x,-'+b+'y,'+c+'z)');
    return ['단위 정육면체 [0,1]³의 경계를 통과하는 '+x+'의 바깥 방향 총 유량은?',
      'Find the net outward flux of '+x+' across the boundary of [0,1]³.',a-b+c,
      '발산은 상수 '+a+' − '+b+' + '+c+'이고 부피는 1이다.',
      'The divergence is the constant '+a+' − '+b+' + '+c+' and the volume is 1.'];
  },'application');
  exercise('exact-form',['pma/10','zorich2/15','spivak-com/4'],[[2,3],[3,4],[5,2],[4,3],[2,5]],([a,b])=>{
    const x=formula('\\omega=2xy\\,dx+x^2\\,dy'), p='('+a+','+b+')';
    return [x+'를 (1,1)에서 '+p+'까지 선분을 따라 적분하면?',
      'Integrate '+x+' along the segment from (1,1) to '+p+'.',a*a*b-1,
      'ω = d(x²y)이므로 끝점과 시작점의 x²y 값의 차이다.',
      'Since ω = d(x²y), subtract the initial value of x²y from the final one.'];
  });
  exercise('cubic-term',['zorich2/19','pma/8'],[1,5,6,7,9],k=>{
    const a=k===1?'':k, x=formula('\\lim_{x\\to0}\\frac{\\sin('+a+'x)-'+a+'x}{x^3}');
    return [x+'의 값은?', 'Compute '+x+'.',frac(-(k**3),6),
      '사인 전개에서 일차항이 상쇄되고 삼차항의 계수 −'+k+'³/6이 남는다.',
      'The linear terms cancel, leaving the cubic coefficient −'+k+'³/6 from the sine series.'];
  },'calculation',3);
  exercise('improper-tail',['bartle-sherbert/10'],[2,3,4,6,8],p=>{
    const x=formula('\\int_1^\\infty x^{-'+p+'}\\,dx');
    return [x+'의 값은?', 'Evaluate the improper integral '+x+'.',frac(1,p-1),
      '원시함수 '+formula('-x^{-'+(p-1)+'}/'+(p-1))+'는 무한대에서 0에 수렴한다.',
      'The antiderivative '+formula('-x^{-'+(p-1)+'}/'+(p-1))+' tends to zero at infinity.'];
  });
  exercise('null-set',['apostol/15','kim/10','pma/11'],[[1,5],[2,8],[-2,3],[-3,6],[-1,2]],([a,b])=>{
    const I='['+a+','+b+']';
    return [I+'에 속한 무리수 집합의 르베그 측도는?',
      'What is the Lebesgue measure of the irrationals in '+I+'?',b-a,
      '유리수는 가산집합이어서 제거해도 구간의 측도가 그대로다.',
      'The rationals are countable, so removing them preserves the interval length.'];
  },'application');

  const spike=formula('f_n(x)=nx(1-x)^n');
  const alternating=formula('\\sum_{n=1}^\\infty(-1)^{n+1}x^n/n');
  const remainder=formula('R(x)=\\sum_{k=4}^\\infty k(x/2)^k');
  add('mastery-uniform','application',['pma/7','abbott/6','kim/6','apostol/9'],[
    ['[0,1]에서 '+spike+'의 수렴을 올바르게 설명한 것은?',
      'Which argument describes convergence of '+spike+' on [0,1]?',
      [
        ['점별극한은 0이지만 x = 1/n에서 함수값이 1/e에 수렴해 균등수렴하지 않는다.',
          'The pointwise limit is zero, but values at x = 1/n approach 1/e, ruling out uniform convergence.'],
        ['모든 고정된 x > 0에서 지수감쇠가 n을 이기므로 0으로 균등수렴한다.',
          'Exponential decay beats n at every fixed x > 0, giving uniform convergence to zero.'],
        ['x = 1/n에서 함수값이 0으로 가지 않으므로 점별수렴에 실패한다.',
          'Values at x = 1/n fail to approach zero, so pointwise convergence fails.']
      ],
      'x = 0에서는 항상 0이다. 고정된 x > 0에서는 0으로 가지만 움직이는 점 1/n에서는 (1−1/n)ⁿ → 1/e이다.',
      'At zero the value is zero. For fixed x > 0 it decays to zero, yet at the moving point 1/n we get (1−1/n)ⁿ → 1/e.'],
    ['[0,1]에서 '+alternating+'에 대해 맞는 논증은?',
      'Which argument is valid for '+alternating+' on [0,1]?',
      [
        ['교대급수 나머지의 절댓값이 1/(N+1) 이하라 균등수렴하지만 x = 1에서는 조건수렴한다.',
          'The alternating remainder is bounded by 1/(N+1), so convergence is uniform but only conditional at x = 1.'],
        ['x = 1에서 절대수렴하지 않으므로 균등수렴할 수도 없다.',
          'Absolute convergence fails at x = 1, which precludes uniform convergence.'],
        ['각 항의 절댓값이 1/n 이하이므로 비교판정법으로 모든 점에서 절대수렴한다.',
          'Each term is bounded in magnitude by 1/n, so comparison gives absolute convergence everywhere.']
      ],
      '항의 크기는 각 x에서 0까지 단조감소한다. 첫 생략항은 x와 무관하게 1/(N+1) 이하이고 x = 1에서 절댓값 급수는 조화급수다.',
      'Term magnitudes decrease to zero. The first omitted term is at most 1/(N+1) for every x. At x = 1 the absolute series is harmonic.'],
    ['[0,1]에서 급수의 꼬리 '+remainder+'의 상한 노름은?',
      'Find the supremum norm on [0,1] of the series tail '+remainder+'.','5/8',
      '각 항이 증가하므로 x = 1에서 최대다. 기하급수를 미분해 얻은 전체 합 2에서 1/2 + 1/2 + 3/8을 뺀다.',
      'Each term increases, so use x = 1. Differentiate the geometric series to get a full sum of 2, then subtract 1/2 + 1/2 + 3/8.']
  ],3);

  const absolute=formula('\\int_0^1 |x^2-x/2|\\,dx');
  const rational=formula('\\int_0^1 \\frac{x^3}{(1+x^2)^3}\\,dx');
  const equation=formula('f(x)+2f(1-x)=x^2'), moment=formula('\\int_0^1 x f(x)\\,dx');
  add('mastery-integrals','application',['wade/5','abbott/7','pma/6','apostol/7'],[
    ['부호가 바뀌는 점에 유의하여 '+absolute+'를 구하라.',
      'Accounting for the sign change, evaluate '+absolute+'.','1/8',
      '절댓값을 벗기면 전체 적분은 1/12, [0,1/2]에서의 적분은 −1/48이다. 음의 부분을 뒤집으면 1/12 + 2/48이 된다.',
      'Without absolute values the integral is 1/12, with −1/48 from [0,1/2]. Flipping the negative part gives 1/12 + 2/48.'],
    ['정적분 '+rational+'의 값을 구하라.',
      'Evaluate the definite integral '+rational+'.','1/16',
      't = 1 + x²로 치환하면 1부터 2까지 (t⁻² − t⁻³)/2의 적분이다. 두 항의 기여는 1/4과 −3/16이다.',
      'Set t = 1 + x². Integrate (t⁻² − t⁻³)/2 from 1 to 2. The terms contribute 1/4 and −3/16.'],
    ['연속함수 f가 [0,1]의 모든 x에서 '+equation+'을 만족한다. '+moment+'의 값은?',
      'A continuous f satisfies '+equation+' for all x in [0,1]. Find '+moment+'.','-1/36',
      'x를 1−x로 바꾼 식의 두 배에서 원래 식을 빼면 3f(x) = 2(1−x)²−x²이다. x를 곱해 적분하면 답은 (1/6−1/4)/3이다.',
      'Double the reflected equation and subtract the original to get 3f(x) = 2(1−x)²−x². Weight by x and integrate to get (1/6−1/4)/3.']
  ],3);
})();
