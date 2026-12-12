'use strict';
(() => {
  const add = MA.coast.field('general-algebra');
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const lcm = (a,b) => a/gcd(a,b)*b;
  function terms(slug, chapters, rows) {
    add(slug,'definition',chapters,rows.map(([ko,en,k,e,why,reason],i) =>
      [k+' 이 개념은?',e+' Which term is defined?',
       [i,(i+1)%rows.length,(i+2)%rows.length].map(j=>rows[j].slice(0,2)),why,reason]));
  }
  terms('operation-laws',['fraleigh/1','fraleigh/2','fraleigh/3','grillet/15'],[
    ['결합법칙','Associativity','모든 x,y,z에 대해 (xy)z=x(yz).','For every x,y,z we have (xy)z=x(yz).','원소의 순서는 두고 괄호만 옮긴다.','Only the grouping changes.'],
    ['교환법칙','Commutativity','모든 x,y에 대해 xy=yx.','For all x,y we have xy=yx.','두 인수의 순서를 바꾼다.','The two factors switch places.'],
    ['멱등법칙','Idempotence','모든 x에 대해 xx=x.','For every x we have xx=x.','같은 원소를 두 번 결합해도 그대로다.','Combining an element with itself leaves it unchanged.'],
    ['왼쪽 소거법칙','Left cancellation','모든 a,x,y에 대해 ax=ay이면 x=y.','For all a,x,y, equality ax=ay implies x=y.','고정한 a에 대해 x↦ax가 단사이다.','Every left translation x↦ax is injective.']
  ]);
  terms('group-subsets',['fraleigh/5','df/2','aluffi/2','hunger/1'],[
    ['중심','Center','군 G의 모든 원소와 교환하는 원소 전체.','All elements commuting with every element of G.','모든 원소의 중심화군의 교집합이다.','It is the intersection of all element centralizers.'],
    ['정규화군','Normalizer','부분군 H에 대해 gHg⁻¹=H인 g 전체.','All g satisfying gHg⁻¹=H for a subgroup H.','켤레작용이 H를 집합으로 보존한다.','Conjugation preserves H as a set.'],
    ['중심화군','Centralizer','고정한 a와 교환하는 모든 군 원소의 집합.','The set of group elements commuting with a fixed a.','ga=ag는 gag⁻¹=a와 같다.','The condition ga=ag means gag⁻¹=a.'],
    ['생성 부분군','Generated subgroup','집합 S를 포함하는 가장 작은 부분군.','The smallest subgroup containing a set S.','S와 그 역원들의 유한 곱으로 이루어진다.','Take finite products of elements of S and their inverses.']
  ]);
  terms('ring-elements',['fraleigh/18','fraleigh/19','fraleigh/24','hunger/9','rotman-ama/6','grillet/3','df/7'],[
    ['가역원','Unit','환에서 양쪽 곱셈 역원을 갖는 원소.','An element of a ring with a two-sided multiplicative inverse.','어떤 b에 대해 ab=ba=1이다.','For some b we have ab=ba=1.'],
    ['멱영원','Nilpotent element','어떤 양의 거듭제곱이 0인 원소.','An element with some positive power equal to zero.','예를 들어 4를 법으로 하면 2의 제곱은 0이다.','For instance, 2 squared is zero modulo 4.'],
    ['멱등원','Idempotent element','환에서 a²=a를 만족하는 원소 a.','A ring element a such that a²=a.','모든 양의 거듭제곱이 a이다.','All positive powers equal a.'],
    ['영인자','Zero divisor','가환환에서 어떤 0이 아닌 원소를 곱하면 0이 되는 0이 아닌 원소.','A nonzero element of a commutative ring whose product with some nonzero element is zero.','예를 들어 6을 법으로 하면 2와 3이 해당한다.','Both 2 and 3 qualify modulo 6.']
  ]);
  terms('extensions',['fraleigh/29','fraleigh/31','fraleigh/32','lang/5','grillet/4','df/13','aluffi/7'],[
    ['대수적 원소','Algebraic element','기초체 위의 영이 아닌 다항식의 근인 원소.','An element annihilated by a nonzero polynomial over the base field.','최소다항식이 존재한다.','It has a minimal polynomial.'],
    ['초월적 원소','Transcendental element','기초체 위의 어떤 영이 아닌 다항식의 근도 아닌 원소.','An element satisfying no nonzero polynomial over the base field.','이 원소에서의 다항식 평가 사상이 단사이다.','Evaluation at this element is injective on the polynomial ring.'],
    ['확장 차수','Extension degree','확대체를 기초체 위의 벡터 공간으로 본 차원.','The vector space dimension of the larger field over the smaller one.','기초체 위의 기저 원소 수를 센다.','Count the elements of a basis over the smaller field.'],
    ['단순 확대','Simple extension','원소 하나를 첨가해 얻는 체의 확대.','A field extension obtained by adjoining one element.','형태는 K(a)이다.','It has the form K(a).']
  ]);

  add('subgroup-tests','theorem',['fraleigh/4','fraleigh/5','df/2','lang/1','aluffi/2'],[
    ['두 부분군의 교집합은 항상 부분군이다.','The intersection of two subgroups is always a subgroup.',true,'두 부분군 모두 xy⁻¹에 닫혀 있고 항등원을 포함한다.','Both contain the identity and are closed under xy⁻¹.'],
    ['두 부분군의 합집합은 항상 부분군이다.','The union of two subgroups is always a subgroup.',false,'2ℤ와 3ℤ의 합집합에 2+3은 없다.','The union of 2ℤ and 3ℤ misses 2+3.'],
    ['모든 지수 2인 부분군은 정규부분군이다.','Every subgroup of index two is normal.',true,'부분군 밖의 좌우 잉여류가 모두 그 여집합이다.','Both nontrivial left and right cosets equal its complement.'],
    ['모든 유한군의 모든 부분군은 순환군이다.','Every subgroup of every finite group is cyclic.',false,'클라인 4원군은 자기 자신의 비순환 부분군이다.','The Klein four-group is a noncyclic subgroup of itself.']
  ]);
  add('order-laws','theorem',['fraleigh/25','lang/11','grillet/6'],[
    ['순서체에서 0<a<b이면 1/a>1/b이다.','In an ordered field, 0<a<b implies 1/a>1/b.',true,'양수 ab로 a<b의 양변을 나눈다.','Divide both sides of a<b by the positive product ab.'],
    ['순서체에서 0이 아닌 원소의 제곱은 양수이다.','In an ordered field every nonzero square is positive.',true,'x와 −x 중 하나는 양수이고 제곱은 같다.','Either x or −x is positive and their squares agree.'],
    ['복소수체에 체 연산과 양립하는 전순서를 줄 수 있다.','The complex field admits a total order compatible with its field operations.',false,'i²=−1은 음수인 제곱이다.','The square i²=−1 would be negative.'],
    ['모든 순서체는 표수가 0이다.','Every ordered field has characteristic zero.',true,'1을 아무리 유한 번 더해도 양수이다.','Every positive integer multiple of 1 is positive.'],
    ['순서체에서 a<b이면 항상 a²<b²이다.','In an ordered field a<b always implies a²<b².',false,'−2<−1이지만 4>1이다.','Take −2<−1, yet 4>1.']
  ]);
  add('fractions','theorem',['fraleigh/19','fraleigh/21','df/7','grillet/7'],[
    ['정역은 항상 자신의 분수체와 같다.','Every integral domain equals its fraction field.',false,'정역 ℤ에 없는 1/2이 분수체 ℚ에는 있다.','The fraction field of ℤ contains 1/2, which is not an integer.'],
    ['정역의 분수체에서 a/b=c/d일 필요충분조건은 ad=bc이다 (b,d≠0).','In the fraction field of a domain, a/b=c/d iff ad=bc (b,d≠0).',true,'양변에 가역원 bd를 곱한다.','Multiply both sides by the unit bd.'],
    ['ℤ의 분수체는 ℝ이다.','The fraction field of ℤ is ℝ.',false,'정수의 비는 유리수만 만든다.','Ratios of integers give exactly ℚ.'],
    ['정역 D에서 D의 분수체로 가는 표준 사상은 단사이다.','The canonical map from a domain D into its fraction field is injective.',true,'a/1=b/1이면 a=b이다.','Equality a/1=b/1 forces a=b.'],
    ['유리수 계수 다항식환의 분수체에서 1/x는 다항식이다.','In the fraction field of ℚ[x], 1/x is a polynomial.',false,'x에 다항식을 곱하면 상수항이 0이다.','Every polynomial multiple of x has constant term zero.']
  ]);
  add('matrices','counterexample',['fraleigh/24','grillet/3','rotman-ama/6','hunger/9'],[
    ['실수 2×2 행렬환의 모든 행렬은 서로 교환한다.','All real 2×2 matrices commute.',false,'행렬 단위 E₁₂E₂₁=E₁₁이지만 역순은 E₂₂이다.','The matrix units satisfy E₁₂E₂₁=E₁₁ but E₂₁E₁₂=E₂₂.'],
    ['실수 2×2 행렬환에 제곱이 0인 영행렬 아닌 원소가 있다.','Some nonzero real 2×2 matrix has square zero.',true,'(1,2) 성분만 1이고 나머지는 0인 행렬이 예이다.','Use the matrix with a single 1 in position (1,2) and zeros elsewhere.'],
    ['모든 실수 2×2 대각행렬은 행렬환의 중심에 속한다.','Every real diagonal 2×2 matrix lies in the center of the matrix ring.',false,'diag(1,2)는 두 좌표를 교환하는 행렬과 교환하지 않는다.','The diagonal matrix diag(1,2) does not commute with the coordinate swap.'],
    ['실수 정사각행렬 A,B에 대해 AB=I이면 BA=I이다.','For real square matrices A,B, AB=I implies BA=I.',true,'행렬식의 곱이 1이므로 둘 다 가역이다.','The determinants multiply to 1, so both are invertible.']
  ]);
  add('constructible','theorem',['fraleigh/32','df/13','aluffi/7'],[
    ['단위 길이에서 자와 컴퍼스로 √5를 작도할 수 있다.','Starting with unit length, one can construct √5 by straightedge and compass.',true,'두 직각변의 길이가 1, 2인 삼각형의 빗변이다.','Use the hypotenuse of a right triangle with legs 1 and 2.'],
    ['단위 길이에서 자와 컴퍼스로 ∛2를 작도할 수 있다.','Starting with unit length, one can construct ∛2 by straightedge and compass.',false,'x³−2는 기약이고 차수 3은 2의 거듭제곱이 아니다.','The polynomial x³−2 is irreducible and 3 is not a power of two.'],
    ['단위 길이에서 자와 컴퍼스로 작도 가능한 실수는 모두 대수적이다.','Every real number constructible from unit length by straightedge and compass is algebraic.',true,'각 단계는 사칙연산과 제곱근으로 표현된다.','Each step uses field operations and square roots.'],
    ['자와 컴퍼스로 모든 각을 삼등분할 수 있다.','Every angle can be trisected with straightedge and compass.',false,'60°의 경우 2cos(20°)의 기약식은 x³−3x−1이다.','For 60°, the number 2cos(20°) has irreducible cubic x³−3x−1.']
  ]);
  add('factor-tests','theorem',['fraleigh/23','lang/4','df/9'],[
    ['체 위의 3차 다항식은 그 체에 근이 없으면 기약이다.','A cubic over a field is irreducible if it has no root in the field.',true,'비자명한 인수분해에는 반드시 일차인수가 있다.','A nontrivial factorization must have a linear factor.'],
    ['유리수 위의 4차 다항식은 유리근이 없으면 항상 기약이다.','A quartic over ℚ without rational roots is always irreducible.',false,'(x²+1)(x²+2)가 반례이다.','Consider (x²+1)(x²+2).'],
    ['x²+1은 복소수 위에서 기약이다.','The polynomial x²+1 is irreducible over ℂ.',false,'인수분해하면 (x−i)(x+i)이다.','It factors as (x−i)(x+i).'],
    ['실수 위의 홀수 차수 다항식은 항상 일차인수를 갖는다.','Every odd-degree real polynomial has a real linear factor.',true,'양 끝의 부호가 반대여서 실근이 있다.','Opposite signs at the two ends force a real root.']
  ]);

  // Deterministic variants. Each tuple specifies the mathematical input.
  add('shifted-group','calculation',['fraleigh/1','fraleigh/2','fraleigh/3','fraleigh/4','grillet/15'],
    [[2,7],[4,9],[5,11],[3,15]].map(([a,x])=>[
      'ℤ에서 u★v=u+v+'+a+'일 때 '+x+'의 ★ 역원은?',
      'On ℤ set u★v=u+v+'+a+'. What is the ★ inverse of '+x+'?',
      -2*a-x,
      '항등원이 −'+a+'이므로 '+x+'+v+'+a+'=−'+a+'를 푼다.',
      'The identity is −'+a+', so solve '+x+'+v+'+a+'=−'+a+'.'
    ]));
  add('cyclic-order','calculation',['fraleigh/6','df/2','grillet/1'],
    [[18,6],[32,12],[45,9],[50,14],[63,7]].map(([n,a])=>[
      '덧셈군 ℤ/'+n+'ℤ에서 원소 '+a+'의 위수는?',
      'What is the order of '+a+' in the additive group ℤ/'+n+'ℤ?',
      n/gcd(n,a),
      '최소 양의 배수 조건으로 '+n+'/gcd('+n+','+a+')를 얻는다.',
      'The least positive multiplier is '+n+'/gcd('+n+','+a+').'
    ]));
  add('generating-set','application',['fraleigh/7','hunger/1','df/2'],
    [[30,6,10],[60,9,15],[48,16,24],[50,10,15],[72,18,30]].map(([n,a,b])=>[
      '덧셈군 ℤ/'+n+'ℤ에서 '+a+', '+b+'가 함께 생성하는 부분군의 지수는?',
      'Find the index of the subgroup generated by '+a+' and '+b+' in additive ℤ/'+n+'ℤ.',
      gcd(gcd(n,a),b),
      '생성되는 잉여류는 gcd('+n+','+a+','+b+')의 배수 전체이다.',
      'The generated residues are the multiples of gcd('+n+','+a+','+b+').'
    ]));
  add('cycle-order','calculation',['fraleigh/8','fraleigh/9','df/1'],
    [[3,4],[6,8],[5,9],[4,10],[9,12]].map(([a,b])=>[
      '서로소인 두 순환의 길이가 '+a+', '+b+'이다. 이 둘의 곱의 위수는?',
      'Two disjoint cycles have lengths '+a+' and '+b+'. What is the order of their product?',
      lcm(a,b),
      '두 순환이 함께 원위치로 돌아오는 최소 횟수는 lcm('+a+','+b+')이다.',
      'Both cycles first return together after lcm('+a+','+b+') steps.'
    ]));
  add('polygon-reflections','application',['fraleigh/12','df/1','rotman-ama/1'],
    [[5,1],[6,2],[8,2],[10,1],[12,2]].map(([n,k])=>[
      '정'+n+'각형의 중심을 지나는 두 대칭축 사이의 각은 '+(180*k/n)+'°이다. 두 축에 차례로 반사한 변환의 위수는?',
      'Two symmetry axes of a regular '+n+'-gon meet at '+(180*k/n)+'°. What is the order of the composition of the two reflections?',
      n/gcd(n,k),
      '두 반사의 합성은 '+(360*k/n)+'°만큼의 회전이다. 한 바퀴의 정수배가 되는 최소 횟수를 찾는다.',
      'The composition rotates by '+(360*k/n)+'°. Find the smallest repetition giving a whole number of turns.'
    ]));
  add('hom-fibers','application',['fraleigh/13','df/3','lang/1'],
    [[36,9],[42,6],[80,8],[90,6],[84,7]].map(([n,m])=>[
      '위수 '+n+'인 군에서 위수 '+m+'인 군으로 가는 전사 준동형의 각 원상 집합 크기는?',
      'A surjective group homomorphism maps a group of order '+n+' onto one of order '+m+'. How large is each fiber?',
      n/m,
      '각 원상은 핵의 잉여류라 크기가 모두 같다. '+n+'을 '+m+'으로 나눈다.',
      'Each fiber is a coset of the kernel. Divide '+n+' by '+m+'.'
    ]));
  add('orbit-stabilizer','application',['fraleigh/16','df/4','aluffi/4'],
    [[48,8],[60,12],[72,9],[96,8],[120,10]].map(([n,m])=>[
      '위수 '+n+'인 군이 집합에 작용한다. 점 x의 궤도 크기가 '+m+'이면 x의 안정자 크기는?',
      'A group of order '+n+' acts on a set. The orbit of x has size '+m+'. How large is its stabilizer?',
      n/m,
      '궤도 크기와 안정자 크기의 곱은 '+n+'이다.',
      'The orbit size times the stabilizer size equals '+n+'.'
    ]));
  add('rotation-burnside','application',['fraleigh/17','df/4','grillet/2'],
    [[3,2],[3,4],[5,2],[5,3],[7,2]].map(([p,c])=>[
      '정'+p+'각형의 각 꼭짓점을 '+c+'색 중 하나로 칠한다. 회전만 동일시할 때 색칠 수는? 색은 반복해도 된다.',
      'Color each vertex of a regular '+p+'-gon with any of '+c+' colors, allowing repetition. How many colorings are there up to rotation only?',
      (c**p+(p-1)*c)/p,
      '꼭짓점 수가 소수이므로 항등회전은 '+c+'^'+p+'개, 나머지는 각각 단색 '+c+'개를 고정한다. 평균을 낸다.',
      'The identity fixes '+c+'^'+p+' colorings. Since '+p+' is prime, each other rotation fixes just the '+c+' solid colors. Average these counts.'
    ]));
  add('unit-count','calculation',['fraleigh/20','fraleigh/18','df/7'],
    [[3,3],[5,2],[2,6],[7,2],[11,2]].map(([p,k])=>[
      '환 ℤ/'+p**k+'ℤ의 가역원은 몇 개인가?',
      'How many units does the ring ℤ/'+p**k+'ℤ have?',
      p**k-p**(k-1),
      '전체 '+p**k+'개 중 '+p+'의 배수 '+p**(k-1)+'개만 제외한다.',
      'Exclude the '+p**(k-1)+' multiples of '+p+' from the '+p**k+' residues.'
    ]));
  add('remainder','calculation',['fraleigh/22','fraleigh/23','df/9','lang/4'],
    [[2,3],[3,5],[4,2],[5,4],[6,7]].map(([a,b])=>[
      'ℚ[x]에서 x³−'+b+'x+2를 x−'+a+'로 나눈 나머지는?',
      'In ℚ[x], what is the remainder of x³−'+b+'x+2 on division by x−'+a+'?',
      a**3-a*b+2,
      '나머지 정리에 따라 x='+a+'를 넣어 '+a+'³−'+b+'·'+a+'+2를 계산한다.',
      'By the remainder theorem substitute x='+a+' to obtain '+a+'³−'+b+'·'+a+'+2.'
    ]));
  add('quotient-dimension','application',['fraleigh/28','rotman-ama/5','df/15','grillet/7'],
    [[2,3],[3,4],[2,5],[4,4],[3,7]].map(([a,b])=>[
      'ℚ[x,y]에서 단항식 아이디얼 (x^'+a+', y^'+b+')로 나눈 몫의 ℚ 벡터 공간 차원은?',
      'Find the dimension over ℚ of the quotient of ℚ[x,y] by the monomial ideal (x^'+a+', y^'+b+').',
      a*b,
      '표준 단항식 xⁱyʲ의 지수는 0≤i<'+a+', 0≤j<'+b+'이다. 두 선택 수를 곱한다.',
      'Standard monomials xⁱyʲ have 0≤i<'+a+' and 0≤j<'+b+'. Multiply the two counts.'
    ]));
  add('finite-field-size','calculation',['fraleigh/33','lang/5','hunger/6','df/13'],
    [[2,5],[3,4],[5,3],[7,2],[2,8]].map(([p,d])=>[
      '표수가 '+p+'이고 소체 위의 차수가 '+d+'인 유한체의 0이 아닌 원소는 몇 개인가?',
      'A finite field of characteristic '+p+' has degree '+d+' over its prime field. How many nonzero elements does it have?',
      p**d-1,
      '기저 좌표 '+d+'개마다 '+p+'가지 선택이 있다. 영벡터 하나를 뺀다.',
      'Each of the '+d+' coordinates has '+p+' choices. Remove the zero vector.'
    ]));
  add('field-tower','calculation',['fraleigh/29','fraleigh/31','grillet/4','df/13'],
    [[2,4],[3,5],[4,7],[5,9]].map(([m,n])=>[
      '체의 탑 K⊂L⊂M에서 [M:K]='+m*n+', [L:K]='+m+'이다. [M:L]은?',
      'A tower K⊂L⊂M of fields has [M:K]='+m*n+' and [L:K]='+m+'. Find [M:L].',
      n,
      '확장 차수의 곱셈법칙에 따라 '+m*n+'을 '+m+'으로 나눈다.',
      'Degrees multiply in towers, so divide '+m*n+' by '+m+'.'
    ]));
  add('sylow-order','application',['fraleigh/36','df/6','hunger/2','rotman-ama/4'],
    [[2,4,9],[3,3,4],[5,2,6],[7,2,3],[2,5,7]].map(([p,k,r])=>[
      '위수가 '+p**k*r+'인 군에서 실로 '+p+'-부분군의 위수는?',
      'In a group of order '+p**k*r+', what is the order of a Sylow '+p+'-subgroup?',
      p**k,
      p**k*r+'='+p+'^'+k+'·'+r+'이고 '+r+'은 '+p+'의 배수가 아니다.',
      'Factor '+p**k*r+' as '+p+'^'+k+'·'+r+'. The factor '+r+' is coprime to '+p+'.'
    ]));
  add('gaussian-norm','calculation',['fraleigh/47','df/8','aluffi/5'],
    [[1,2],[3,4],[5,2],[7,1],[4,5]].map(([a,b])=>[
      '가우스 정수 '+a+'−'+b+'i의 노름 N(z)=z·conj(z)는?',
      'Find the norm N(z)=z·conj(z) of the Gaussian integer '+a+'−'+b+'i.',
      a*a+b*b,
      '켤레를 곱하면 허수부가 사라져 '+a+'²+'+b+'²이다.',
      'Multiplication by the conjugate cancels the imaginary terms, giving '+a+'²+'+b+'².'
    ]));
  add('galois-index','application',['fraleigh/53','lang/6','df/14','rotman-ama/3','grillet/5'],
    [[12,3],[16,2],[20,4],[24,4],[36,3]].map(([n,h])=>[
      '유한 갈루아 확대 L/K의 차수가 '+n+'이다. 갈루아 군의 위수 '+h+'인 부분군 H의 고정체 F에 대해 [F:K]는?',
      'A finite Galois extension L/K has degree '+n+'. Let F be the fixed field of a subgroup H of order '+h+'. Find [F:K].',
      n/h,
      '고정체에 대해 [L:F]='+h+'이다. 따라서 [F:K]='+n+'/'+h+'이다.',
      'The fixed-field theorem gives [L:F]='+h+', so [F:K]='+n+'/'+h+'.'
    ]));
  add('frobenius-roots','application',['fraleigh/52','hunger/6','lang/5','grillet/4'],
    [[2,4,3],[3,9,2],[5,5,4],[7,7,3],[2,8,5]].map(([p,q,m])=>[
      '표수 '+p+'인 대수적으로 닫힌 체에서 x^'+q*m+'−1의 서로 다른 근은 몇 개인가?',
      'How many distinct roots does x^'+q*m+'−1 have over an algebraically closed field of characteristic '+p+'?',
      m,
      '프로베니우스 사상으로 (x^'+m+'−1)^'+q+'이다. '+m+'은 표수와 서로소이므로 괄호 안의 다항식은 중근이 없다.',
      'By Frobenius this equals (x^'+m+'−1)^'+q+'. The inner polynomial has simple roots because '+m+' is coprime to the characteristic.'
    ]));
  add('mastery-actions','application',['df/4','aluffi/4'],[
    ['위수 30인 군 G의 위수 10인 부분군 H가 정규부분군이 아니다. 왼쪽 잉여류 G/H에 대한 G의 작용에서 핵의 위수와 그 이유는?',
     'In a group G of order 30, a subgroup H of order 10 is not normal. Which answer explains the kernel size for the action on left cosets G/H?',
     [['5. 상이 추이적이고 핵이 H보다 작아 상은 S₃이다.','5. The image is transitive and the kernel is smaller than H, forcing image S₃.'],
      ['10. H가 한 점을 고정하므로 모든 점을 고정한다.','10. H fixes one point, so it fixes them all.'],
      ['1. 잉여류에 대한 추이적 작용은 항상 충실하다.','1. A transitive coset action is always faithful.'],
      ['3. 잉여류가 세 개이므로 핵의 위수도 3이다.','3. The kernel order equals the number of cosets.']],
     '점 안정자 H는 정규부분군이 아니어서 핵보다 크다. 세 점에 추이적으로 작용하는 상의 위수는 3 또는 6이고, 3이면 핵이 H가 된다. 따라서 30/6=5이다.',
     'The kernel is normal and lies strictly inside the stabilizer H. A transitive image in S₃ has order 3 or 6. Order 3 would make the kernel equal H, so its size is 30/6=5.'],
    ['정육각형의 꼭짓점 세 개를 검게, 나머지를 희게 칠한다. 회전과 반사로 같은 색칠을 동일시하면 몇 가지인가?',
     'Color exactly three vertices of a regular hexagon black and the rest white. How many colorings remain up to rotations and reflections?',3,
     '항등원은 20개, ±120° 회전은 각각 2개를 고정한다. 꼭짓점을 지나는 반사축 3개는 각각 고정점 하나와 쌍 하나를 골라 4개씩 고정한다. 나머지는 0이므로 (20+4+12)/12=3이다.',
     'The identity fixes 20 choices and the two 120° turns fix 2 each. Each of three vertex-axis reflections fixes 4 choices, selecting one fixed vertex and one pair. All others fix none. Average (20+4+12)/12=3.'],
    ['대칭군 S₈에서 (1 2 3)(4 5 6)(7 8)의 켤레류 크기는?',
     'In the symmetric group S₈, how large is the conjugacy class of (1 2 3)(4 5 6)(7 8)?',1120,
     '순환형이 같은 순열을 센다. 8!에서 세 순환의 시작점 선택 3·3·2와 두 3-순환의 순서 2로 나누면 1120이다.',
     'Count permutations with this cycle type. Divide 8! by 3·3·2 for the cycle starting points and by another 2 for swapping the two 3-cycles, giving 1120.']
  ]);
  add('mastery-fields','application',['fraleigh/33','df/13','hunger/6'],[
    ['원소가 5개인 체 위에서 x⁴+1의 분해체 차수와 그 이유는?',
     'Which answer gives the splitting field degree of x⁴+1 over the field of five elements and explains why?',
     [['2. 근의 위수는 8이고 8은 5²−1을 나누나 5−1은 나누지 않는다.','2. The roots have order 8, which divides 5²−1 but not 5−1.'],
      ['1. −1이 제곱이므로 반드시 네제곱이다.','1. Since −1 is a square, it must be a fourth power.'],
      ['4. 기초체에 근이 없는 사차식은 항상 기약이다.','4. A quartic with no root in the base field is always irreducible.'],
      ['8. 근의 곱셈 위수와 확대 차수는 항상 같다.','8. The multiplicative order of a root always equals the extension degree.']],
     '근 α는 α⁸=1, α⁴≠1이므로 위수가 8이다. 유한체의 곱셈군은 순환군이므로 위수 24인 군에서 모든 근을 얻지만 위수 4인 군에서는 얻지 못한다.',
     'A root has eighth power 1 but fourth power different from 1, hence order 8. The cyclic multiplicative group of order 24 contains all these roots, while that of order 4 contains none.'],
    ['원소 수가 3¹²인 체에서 x⁷²⁹=x를 만족하지만 x⁸¹=x는 만족하지 않는 원소 수는?',
     'In a field of size 3¹², how many elements satisfy x⁷²⁹=x but fail x⁸¹=x?',720,
     '729=3⁶, 81=3⁴이고 6과 4는 12의 약수라서 두 해집합은 각각 크기 729, 81인 부분체이다. 교집합은 3^gcd(6,4)=9개이므로 729−9=720이다.',
     'Since 6 and 4 divide 12, the solution sets are subfields of sizes 3⁶ and 3⁴. Their intersection has size 3^gcd(6,4)=9. Subtract to get 729−9=720.'],
    ['계수가 두 원소체에 속하고 최고차항 계수가 1인 6차 기약다항식은 몇 개인가?',
     'How many monic irreducible polynomials of degree six are there over the field of two elements?',9,
     '64원체에서 진부분체의 합집합은 8원체와 4원체의 합집합으로 8+4−2개다. 남은 54개는 차수 6이고 각 최소다항식에 근이 6개씩 있으므로 54/6=9이다.',
     'In the field of 64 elements, the proper subfields together contain 8+4−2 elements. The remaining 54 have degree six and occur in sets of six roots per minimal polynomial, yielding 54/6=9.']
  ]);
})();
