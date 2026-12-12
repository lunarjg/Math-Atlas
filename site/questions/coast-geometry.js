// Bilingual differential-geometry practice. Each parameter tuple gives a distinct
// problem. Keep related variants in one family so a battle can spread them out.
'use strict';
(() => {
  const add=MA.coast.field('diff-geom');
  const curves=['pressley/1','docarmo-cs/1'];
  const bending=['pressley/2','docarmo-cs/1'];
  const surfaces=['oneill/5','pressley/6','docarmo-cs/3'];
  const forms=['spivak/7','morita/2','carmo/1'];
  const bundles=['spivak/3','lee-riem/2','tu/5','morita/5'];
  const connections=['lee-riem/4','kn1/3','carmo-rg/2','jost/4'];
  const geodesics=['pressley/8','lee-riem/5','tu/3','carmo-rg/3'];
  const gb=['pressley/11','carmo/6','lee-riem/9','oneill/8','docarmo-cs/5'];

  // In each row, the first option is the correct one before shuffling.
  function terms(key,chapters,pairs) {
    add(key,'definition',chapters,pairs.map(([ko,en,k,e,why,reason],i)=>{
      const options=[0,1,2].map(delta=>pairs[(i+delta)%pairs.length].slice(0,2));
      return [k,e,options,why,reason];
    }));
  }
  terms('curve-language',curves,[
    ['정칙곡선','Regular curve','속도벡터가 어디서도 0이 아닌 매끄러운 곡선을 무엇이라 하는가?',
      'What is a smooth curve whose velocity never vanishes called?',
      '정칙성은 매개화의 미분이 각 점에서 단사라는 조건이다.','Regularity means that the differential of the parametrization is injective everywhere.'],
    ['호의 길이','Arc length','매개변수 구간에 걸쳐 속력을 적분한 양은?',
      'Which quantity is the integral of speed along a parametrized curve?',
      '속력은 속도벡터의 노름이므로 길이의 미소 변화율이다.','The norm of velocity is the rate at which length accumulates.'],
    ['단위접선벡터','Unit tangent','정칙곡선의 속도벡터를 그 노름으로 나누면 무엇이 되는가?',
      'What is the velocity of a regular curve divided by its norm?',
      '속도 방향을 유지하면서 길이를 1로 만든다.','Normalization preserves velocity direction and gives length one.'],
    ['재매개화','Reparametrization','곡선에 매개변수 구간 사이의 미분동형사상을 먼저 합성하는 조작은?',
      'What operation precomposes a curve with a diffeomorphism between parameter intervals?',
      '같은 자취를 새 매개변수로 나타낸다.','This expresses the same trace using a new parameter.']
  ]);
  terms('shape-language',surfaces,[
    ['형상작용소','Shape operator','부호를 S=−dN으로 정할 때 단위법선장의 미분에 음수를 곱한 접공간의 선형변환은?',
      'With the convention S=−dN, what is the negative differential of the unit normal field called?',
      '미분 dN은 접벡터에 따른 법선의 변화를 측정한다.','The differential of the Gauss map measures how the normal varies along tangent directions.'],
    ['주곡률','Principal curvatures','곡면의 형상작용소의 두 고윳값을 무엇이라 하는가?',
      'What are the two eigenvalues of the shape operator of a surface called?',
      '고유방향의 법곡률이 주곡률이다.','The normal curvatures in the eigendirections are the principal curvatures.'],
    ['평균곡률','Mean curvature','곡면의 두 주곡률의 산술평균을 나타내는 명칭은?',
      'Which term denotes the arithmetic mean of the two principal curvatures of a surface?',
      '형상작용소 대각합의 절반을 쓴다.','Use half the trace of the shape operator.'],
    ['가우스 곡률','Gaussian curvature','곡면의 형상작용소의 행렬식을 무엇이라 하는가?',
      'What is the determinant of the shape operator of a surface called?',
      '두 고윳값의 곱은 내재적 곡률을 준다.','The product of the eigenvalues gives the intrinsic curvature.']
  ]);
  terms('form-language',forms,[
    ['쐐기곱','Wedge product','두 미분형식을 교대화하여 차수가 두 차수의 합인 형식을 만드는 표준 곱은?',
      'Which standard alternating product combines two differential forms and adds their degrees?',
      '쐐기곱은 텐서곱의 교대화로 정의한다.','The wedge product is defined by alternating the tensor product.'],
    ['외미분','Exterior derivative','함수의 미분을 확장하고 차수를 1 올리며 두 번 적용하면 0이 되는 표준 연산은?',
      'Which natural operator extends differentiation of functions, raises degree by one and squares to zero?',
      '외미분은 등급이 있는 라이프니츠 법칙을 만족한다.','The exterior derivative obeys the graded Leibniz rule.'],
    ['내부곱','Interior product','양의 차수인 미분형식의 첫 인자에 고정한 벡터장을 넣는 연산은?',
      'What operation inserts a fixed vector field in the first slot of a positive-degree form?',
      '벡터장 하나를 넣으면 차수가 1 내려간다.','Inserting one vector field lowers the degree by one.'],
    ['당김','Pullback','매끄러운 사상을 따라 공역의 미분형식을 정의역으로 옮기는 표준 연산은?',
      'Which operation transports a form on the target back to the domain of a smooth map?',
      '정의역의 접벡터들을 미분으로 보낸 뒤 원래 형식에 넣는다.','Apply the differential to tangent vectors before evaluating the original form.']
  ]);

  add('curve-statements','theorem',curves,[
    ['모든 단위속력 곡선은 정칙이다.','Every unit-speed curve is regular.',true,
      '속도벡터의 노름이 1이면 영벡터일 수 없다.','A velocity of norm one cannot vanish.'],
    ['평면 정칙곡선은 항상 단사이다.','Every regular plane curve is injective.',false,
      '원을 두 바퀴 도는 매개화는 정칙이면서 같은 점을 반복한다.','A regular parametrization going around a circle twice repeats points.'],
    ['방향을 뒤집는 재매개화도 곡선의 길이를 보존한다.','An orientation-reversing reparametrization preserves arc length.',true,
      '속력에는 매개변수 변화율의 절댓값이 곱해진다.','Speed acquires the absolute value of the derivative of the parameter change.'],
    ['곡선의 자취가 직선이면 모든 매개화가 정칙이다.','Every parametrization of a straight line is regular.',false,
      't를 세제곱해 직선 좌표로 쓰면 원점에서 속도가 0이다.','Using the cube of the parameter as the line coordinate gives zero velocity at the origin.']
  ]);
  add('shape-statements','theorem',surfaces,[
    ['단위법선의 방향을 뒤집으면 가우스 곡률의 부호도 항상 반대가 된다.','Reversing the normal always negates Gaussian curvature.',false,
      '두 주곡률이 모두 부호를 바꾸므로 그 곱은 그대로다.','Both principal curvatures change sign, preserving the product.'],
    ['한 점에서 주곡률이 서로 다르면 두 주방향은 직교한다.','At a point with distinct principal curvatures, the principal directions are orthogonal.',true,
      '형상작용소는 자기수반이다.','The shape operator is self-adjoint.'],
    ['한 점의 가우스 곡률이 0이면 그 점에서 형상작용소는 영변환이다.','Zero Gaussian curvature at a point forces the shape operator there to vanish.',false,
      '원기둥은 한 주곡률만 0이다.','On a circular cylinder only one principal curvature vanishes.'],
    ['배꼽점에서는 모든 단위 접방향의 법곡률이 같다.','All unit tangent directions at an umbilic have the same normal curvature.',true,
      '형상작용소가 항등변환의 상수배이다.','At an umbilic the shape operator is a scalar multiple of the identity.']
  ]);
  add('geodesic-statements','theorem',geodesics,[
    ['리만 다양체에서 아핀 매개화된 측지선의 속력은 일정하다.','An affinely parametrized Riemannian geodesic has constant speed.',true,
      '속력 제곱을 미분하면 속도와 공변가속도의 내적의 두 배이고 이는 0이다.','The derivative of squared speed is twice the inner product of velocity with covariant acceleration, hence zero.'],
    ['표준 구면의 모든 위도 원은 측지선이다.','Every circle of latitude on the round sphere is a geodesic.',false,
      '위도 원 중 대원은 적도뿐이다.','Only the equator among the latitude circles is a great circle.'],
    ['구면에서 대원을 따라 반 바퀴보다 더 가도 항상 두 끝점 사이의 최단거리이다.','A great-circle arc longer than a semicircle always minimizes distance on a round sphere.',false,
      '한 바퀴 미만이면 반대쪽 호가 더 짧다.','For an arc shorter than a full turn, the complementary arc is shorter.'],
    ['한 점과 그 점의 초기속도가 주어지면 측지선은 국소적으로 유일하다.','A point and an initial velocity determine a unique local geodesic.',true,
      '측지선 방정식에 미분방정식의 국소 유일성 정리를 적용한다.','Apply local uniqueness for ordinary differential equations to the geodesic equation.']
  ]);
  add('parallel-statements','theorem',connections,[
    ['리만 계량에 대한 레비치비타 연결에는 비틀림이 없다.','The Levi-Civita connection of a Riemannian metric has zero torsion.',true,
      '계량과 양립하고 비틀림이 없는 유일한 연결이다.','It is the unique torsion-free metric connection.'],
    ['모든 아핀 연결의 평행이동은 임의로 정한 리만 계량의 길이를 보존한다.','Parallel transport by every affine connection preserves lengths for any chosen metric.',false,
      '계량과의 양립 조건이 필요하다.','Metric compatibility is required.'],
    ['레비치비타 연결의 평행이동은 경로가 같으면 벡터 사이의 내적을 보존한다.','Levi-Civita transport along the same path preserves the inner product of two vectors.',true,
      '평행한 두 장의 내적을 미분하면 두 항이 모두 0이다.','Both terms in the derivative of the inner product vanish for parallel fields.'],
    ['단일연결 리만 다양체에서 레비치비타 평행이동은 항상 경로와 무관하다.','Levi-Civita transport on any simply connected manifold is path independent.',false,
      '표준 2차원 구면의 삼각형 둘레에서 평행이동하면 회전이 생길 수 있다.','Transport around a triangle on the round two-sphere can produce a rotation.']
  ]);
  add('form-statements','theorem',forms,[
    ['미분형식의 외미분을 다시 외미분하면 언제나 0이다.','The exterior derivative of an exterior derivative always vanishes.',true,
      '국소좌표에서 혼합편미분의 대칭성과 쐐기곱의 반대칭성으로 상쇄된다.','Symmetry of mixed derivatives cancels against antisymmetry of the wedge product.'],
    ['실수값 1차 미분형식을 자기 자신과 쐐기곱하면 0이다.','The wedge of a real one-form with itself is zero.',true,
      '두 인자를 바꾸면 부호가 반대가 된다.','Interchanging the factors negates the result.'],
    ['짝수 차수의 모든 미분형식도 자기 자신과 쐐기곱하면 0이다.','Every even-degree form has zero wedge square.',false,
      '4차원 심플렉틱 형식의 쐐기제곱은 부피형식이다.','The wedge square of a symplectic form in dimension four is a volume form.'],
    ['당김을 하면 미분형식의 차수가 사상의 정의역 차원만큼 내려간다.','Pullback lowers form degree by the dimension of the domain.',false,
      '같은 수의 접벡터에 작용하므로 형식의 차수는 유지된다.','The number of tangent arguments is unchanged, so degree is preserved.']
  ]);
  add('bundle-statements','theorem',bundles,[
    ['벡터다발의 국소 자명화는 각 올에서 선형동형사상을 준다.','A local trivialization of a vector bundle gives a linear isomorphism on each fiber.',true,
      '벡터다발의 자명화는 올의 벡터공간 구조를 보존한다.','A vector bundle trivialization preserves the vector space structure on fibers.'],
    ['연결된 밑공간 위의 모든 실수 선다발은 자명하다.','Every real line bundle over a connected base is trivial.',false,
      '원 위의 뫼비우스 선다발이 반례다.','The Möbius line bundle over a circle is a counterexample.'],
    ['모든 매끄러운 다양체의 접다발에는 영단면이 존재한다.','Every smooth manifold has a zero section in its tangent bundle.',true,
      '각 점에 그 점의 영접벡터를 대응하면 된다.','Assign to each point its zero tangent vector.'],
    ['2차원 구면에 영점이 없는 매끄러운 접벡터장이 존재한다.','The two-sphere admits a nowhere vanishing smooth tangent vector field.',false,
      '털 난 공 정리에 어긋난다.','This contradicts the hairy ball theorem.']
  ]);

  const five=[2,3,4,5,6];
  add('helix-speed','calculation',curves,[
    [3,4,5],[5,12,13],[8,15,17],[7,24,25],[12,35,37]
  ].map(([a,b,c])=>[
    '나선 γ(t)=('+a+' cos t, '+a+' sin t, '+b+'t)의 속력은?',
    'Find the speed of the helix γ(t)=('+a+' cos t, '+a+' sin t, '+b+'t).',c,
    '속도벡터의 노름은 √('+a+'²+'+b+'²)이다.',
    'The velocity has norm √('+a+'²+'+b+'²).'
  ]));
  add('vertex-curvature','calculation',bending,[-4,-2,3,5,7].map(a=>[
    '평면 포물선 γ(t)=(t, '+a+'t²)의 t=0에서의 곡률의 절댓값은?',
    'Find the unsigned curvature of γ(t)=(t, '+a+'t²) at t=0.',2*Math.abs(a),
    '원점에서는 속력이 1이고 가속도 (0, '+2*a+')가 속도에 수직이다.',
    'At the origin the speed is one and acceleration (0, '+2*a+') is normal to the curve.'
  ]));
  add('circle-turning','application',['pressley/3','docarmo-cs/1'],[-3,-1,2,4,5].map(n=>[
    '원을 '+(n>0?'반시계':'시계')+' 방향으로 '+Math.abs(n)+'번 돌았다. 반시계 회전을 양으로 두면 부호 있는 전곡률은 2π의 몇 배인가?',
    'A circle is traced '+(Math.abs(n)===1?'once':Math.abs(n)+' times')+' '+(n>0?'counterclockwise':'clockwise')+'. Taking counterclockwise as positive, give the signed total curvature divided by 2π.',n,
    '단위접선의 회전각을 합하면 '+2*n+'π이다.',
    'The total signed rotation of the unit tangent is '+2*n+'π.'
  ]));
  add('helix-torsion','calculation',bending,five.map(a=>[
    'γ(t)=('+a+' cos t, '+a+' sin t, t)의 비틀림률은? 부호는 B′(s)=−τN으로 둔다.',
    'Find the torsion of γ(t)=('+a+' cos t, '+a+' sin t, t), using B′(s)=−τN.','1/'+(a*a+1),
    '세 도함수의 스칼라 삼중곱은 '+a*a+'이고 |γ′×γ″|²은 '+(a*a*(a*a+1))+'이다. 앞의 값을 뒤의 값으로 나눈다.',
    'Divide the scalar triple product of the first three derivatives, '+a*a+', by |γ′×γ″|² = '+(a*a*(a*a+1))+'.'
  ]));
  add('moving-frame','calculation',['oneill/2','oneill/3'],[-5,-2,3,4,7].map(n=>[
    'θ='+n+'t, e₁=(cos θ, sin θ), e₂=(−sin θ, cos θ)일 때 (de₁/dt)·e₂는?',
    'Let θ='+n+'t, e₁=(cos θ, sin θ), e₂=(−sin θ, cos θ). Find (de₁/dt)·e₂.',n,
    '연쇄법칙으로 de₁/dt=('+n+')e₂이고 e₂는 단위벡터이다.',
    'The chain rule gives de₁/dt=('+n+')e₂ and e₂ has length one.'
  ]));
  add('signed-mean','calculation',surfaces,[
    [7,-3],[2,8],[-5,-7],[-9,3],[4,4]
  ].map(([a,b])=>[
    '주곡률이 '+a+', '+b+'인 곡면의 점에서 부호 있는 평균곡률 H=tr(S)/2는?',
    'At a surface point with principal curvatures '+a+' and '+b+', find the signed mean curvature H=tr(S)/2.',(a+b)/2,
    '두 고윳값의 합 '+(a+b)+'을 2로 나눈다.',
    'Divide the sum of eigenvalues, '+(a+b)+', by two.'
  ]));
  add('minimal-pair','application',['pressley/9','docarmo-cs/3','jost/5'],[-8,-3,2,4,7].map(a=>[
    '3차원 유클리드 공간의 극소곡면에서 한 주곡률이 '+a+'이면 다른 주곡률은?',
    'One principal curvature on a minimal surface in Euclidean three-space is '+a+'. What is the other?',-a,
    '극소곡면의 평균곡률이 0이므로 두 주곡률의 합은 0이다.',
    'The mean curvature vanishes on a minimal surface, so the principal curvatures sum to zero.'
  ]));
  add('oblique-section','application',surfaces,five.map(a=>[
    '직교 주방향 e₁, e₂의 주곡률이 각각 '+4*a+', 4이다. e₁과 30°를 이루는 방향의 법곡률은?',
    'Orthogonal principal directions e₁, e₂ have curvatures '+4*a+' and 4. Find the normal curvature at 30° to e₁.',3*a+1,
    '오일러 공식에서 cos²30°=3/4, sin²30°=1/4이므로 '+4*a+'·3/4+4·1/4이다.',
    'Euler’s formula weights the curvatures by cos²30° and sin²30°, giving '+4*a+'·3/4+4·1/4.'
  ]));
  add('integrated-curvature','application',gb,[0,1,2,4,6].map(g=>[
    '종수가 '+g+'인 닫힌 연결 가향 리만 곡면에서 가우스 곡률의 면적분을 2π로 나눈 값은?',
    'On a closed connected orientable Riemannian surface of genus '+g+', find the integral of Gaussian curvature divided by 2π.',2-2*g,
    '가우스–보네 정리에 의해 이 값은 오일러 지표 2−2·'+g+'이다.',
    'By Gauss–Bonnet this equals the Euler characteristic 2−2·'+g+'.'
  ]));
  add('spherical-excess','application',gb,five.map(n=>[
    '단위 구면의 측지 삼각형의 두 내각은 직각이고 나머지 내각은 π/'+n+'이다. 넓이를 π로 나눈 값은?',
    'A geodesic triangle on the unit sphere has two right angles and a third angle π/'+n+'. What is its area divided by π?','1/'+n,
    '단위 구면에서 넓이는 내각의 합에서 π를 뺀 구면초과량 π/'+n+'이다.',
    'On the unit sphere area equals angular excess, the angle sum minus π, here π/'+n+'.'
  ]));
  add('alternating-rank','calculation',forms,[3,4,5,6,8].map(n=>[
    n+'차원 실수 다양체의 한 점에서 교대 2차 공변텐서 공간의 차원은?',
    'At one point of a real '+n+'-manifold, what is the dimension of the space of alternating covariant 2-tensors?',n*(n-1)/2,
    '기저의 서로 다른 원소 둘을 순서 없이 고르면 되므로 '+n+'·'+(n-1)+'/2이다.',
    'Choose an unordered pair of distinct basis covectors, giving '+n+'·'+(n-1)+'/2.'
  ]));
  add('tensor-rank','calculation',['spivak/4','lee-riem/2'],five.map(n=>[
    n+'차원 실수 다양체의 한 점에서 대칭 조건이 없는 (1,2)형 텐서 공간의 차원은?',
    'At one point of a real '+n+'-manifold, what is the dimension of the space of type (1,2) tensors without symmetry constraints?',n**3,
    '세 첨자가 각각 '+n+'개의 값을 독립적으로 갖는다.',
    'Each of three indices independently takes one of '+n+' values.'
  ]));
  add('bundle-dimension','calculation',bundles,[
    [1,3],[2,5],[4,2],[5,4],[6,6]
  ].map(([n,r])=>[
    n+'차원 실수 다양체 위 랭크가 '+r+'인 매끄러운 실수 벡터다발의 전체공간 차원은?',
    'Find the total space dimension of a smooth real vector bundle of rank '+r+' over a real '+n+'-manifold.',n+r,
    '국소 자명화에서 밑공간 차원 '+n+'과 올 차원 '+r+'을 더한다.',
    'Local trivializations give a product of base dimension '+n+' and fiber dimension '+r+'.'
  ]));
  add('exact-integral','calculation',['carmo/2','spivak/8'],[
    [2,3],[3,4],[-2,5],[4,-3],[5,7]
  ].map(([a,b])=>[
    '(1,2)에서 ('+a+','+b+')까지 매끄러운 경로를 따라 y dx+x dy를 적분한 값은?',
    'Integrate y dx+x dy along a smooth path from (1,2) to ('+a+','+b+').',a*b-2,
    'd(xy)이므로 끝점의 함수값 '+a*b+'에서 시작점의 함수값 2를 뺀다.',
    'The form is d(xy), so subtract the initial value 2 from the final value '+a*b+'.'
  ]));
  add('stokes-disk','application',['carmo/4','spivak/8','carmo/2'],[-4,-2,3,5,6].map(r=>[
    '반지름 '+Math.abs(r)+'인 원을 '+(r>0?'반시계':'시계')+' 방향으로 한 바퀴 돌며 x dy−y dx를 적분했다. 적분값을 π로 나누면?',
    'Integrate x dy−y dx once '+(r>0?'counterclockwise':'clockwise')+' around a circle of radius '+Math.abs(r)+'. Divide the integral by π.',2*r*Math.abs(r),
    '외미분은 2 dx∧dy이다. 스토크스 정리로 부호 있는 넓이 '+r*Math.abs(r)+'π의 두 배를 적분값으로 얻는다.',
    'The exterior derivative is 2 dx∧dy. Stokes gives twice the signed area '+r*Math.abs(r)+'π.'
  ]));
  add('bracket-field','calculation',['spivak/5','tu/1','oneill/1'],five.map(n=>[
    '평면에서 X=∂ₓ, Y=x^'+n+' ∂ᵧ이다. x=2에서 [X,Y]=XY−YX의 ∂ᵧ 성분은?',
    'In the plane let X=∂ₓ and Y=x^'+n+' ∂ᵧ. Find the ∂ᵧ component of [X,Y]=XY−YX at x=2.',n*2**(n-1),
    '좌표장은 서로 가환하므로 계수만 미분하여 '+n+'·2^'+(n-1)+'을 얻는다.',
    'Coordinate fields commute, so differentiate the coefficient to obtain '+n+'·2^'+(n-1)+'.'
  ]));

  add('mastery-shape','application',surfaces,[
    ['곡면 z=x+y+x²+3xy−y²의 원점에서 가우스 곡률을 구하라.',
      'Find the Gaussian curvature of z=x+y+x²+3xy−y² at the origin.','-13/9',
      '그래프의 가우스 곡률은 헤세 행렬식을 (1+|∇z|²)²으로 나눈 값이다. 분자는 2·(−2)−3²=−13, 분모는 (1+1+1)²=9이다.',
      'For a graph divide the Hessian determinant 2·(−2)−3²=−13 by (1+|∇z|²)²=(1+1+1)²=9.'],
    ['평균곡률 H=tr(S)/2가 1이고 가우스 곡률은 −8이다. 큰 주곡률에 대응하는 주방향과 30°를 이루는 방향의 법곡률은?',
      'At a point H=tr(S)/2 is 1 and K=−8. Find the normal curvature at 30° to the direction of the larger principal curvature.','5/2',
      '합이 2이고 곱이 −8인 주곡률은 4와 −2이다. 오일러 공식으로 4·3/4−2·1/4=5/2이다.',
      'The principal curvatures sum to 2 and multiply to −8, giving 4 and −2. Euler’s formula gives 4·3/4−2·1/4=5/2.'],
    ['한 접기저에서 제1기본형은 diag(4,1), 제2기본형의 두 행은 (8,2), (2,2)이다. II(u,v)=I(Su,v)일 때 주곡률 쌍은?',
      'In a tangent basis the first form is diag(4,1) and the second has rows (8,2), (2,2). With II(u,v)=I(Su,v), which pair gives the principal curvatures?',
      [['1과 3','1 and 3'],['2와 2','2 and 2'],['0과 4','0 and 4']],
      '형상작용소 I⁻¹II의 두 행은 (2,1/2), (2,2)이다. 대각합이 4이고 행렬식이 3이므로 고윳값은 1과 3이다.',
      'The shape operator I⁻¹II has rows (2,1/2), (2,2). Its trace is 4 and determinant 3, giving eigenvalues 1 and 3.']
  ]);
  add('mastery-bonnet','application',gb,[
    ['종수 2인 콤팩트 연결 가향곡면의 경계는 서로 다른 세 폐측지선으로 이루어진다. 가우스 곡률이 일정하게 −1이면 넓이는 π의 몇 배인가?',
      'A compact connected orientable surface of genus 2 has three disjoint closed geodesics as its entire boundary and K=−1. Find its area divided by π.',10,
      '오일러 지표는 2−2·2−3=−5이다. 경계항은 0이므로 가우스–보네 정리에서 넓이의 음수가 −10π이다.',
      'The Euler characteristic is 2−2·2−3=−5. The boundary term vanishes, so Gauss–Bonnet gives negative area equal to −10π.'],
    ['반지름 2인 구면 위 볼록 측지 사각형의 넓이는 4π/3이다. 세 내각이 90°, 90°, 120°라면 남은 내각은 몇 도인가?',
      'A convex geodesic quadrilateral on a sphere of radius 2 has area 4π/3. Three angles are 90°, 90°, 120°. Find the fourth in degrees.',120,
      '곡률은 1/4이므로 구면초과량은 (4π/3)/4=π/3, 즉 60°이다. 따라서 내각의 합은 420°이고 남은 각은 120°이다.',
      'Curvature is 1/4, so the angular excess is (4π/3)/4=π/3 or 60°. The angle sum is 420°, leaving 120°.'],
    ['곡면 위 원판 영역의 가우스 곡률 적분은 π/3이다. 경계는 두 매끄러운 호이며 두 꼭짓점의 내각은 각각 π/2이다. 양의 방향으로 두 호를 따라 적분한 측지곡률의 합은? 원판 안쪽으로 휘면 양으로 둔다.',
      'A surface disk has integrated Gaussian curvature π/3. Two smooth boundary arcs meet at two right interior angles. What is the total signed geodesic curvature along the arcs, counting inward bending as positive?',
      [['2π/3','2π/3'],['5π/3','5π/3'],['−π/3','−π/3']],
      '두 외각의 합은 π이다. 원판의 오일러 지표는 1이므로 가우스–보네 정리에서 호의 기여는 2π−π−π/3이다.',
      'The two exterior angles sum to π. The disk has Euler characteristic one, so Gauss–Bonnet leaves 2π−π−π/3 for the arcs.']
  ]);
})();
