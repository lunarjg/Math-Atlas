// Original questions: exact written answers or shuffled multiple choice.
'use strict';
(() => {
  const {registerTopic,assignTopics}=MA.challenge;
  const topic=(id,rows)=>registerTopic(id,rows.map(([slug,difficulty,prompt,answers,why])=>({id:id+'.'+slug,difficulty,language:'ko',prompt,why,
    ...(answers.length===2?{written:{type:answers[0],expected:answers[1]}}:{choices:answers,answerIndex:0})})));
  topic('module.basic',[
    ['quotient',1,'단위원 환 R 위 왼쪽 R-가군 M의 부분가군 N에 대해 M/N의 스칼라곱은?',['r(m+N)=rm+N','r(m+N)=m+N','r(m+N)=r+N'],'N의 스칼라곱 닫힘으로 대표원 선택에 무관하다.'],
    ['kernel',1,'R-가군 준동형 f:M→N의 핵과 상은?',['각각 M,N의 부분가군이다','모두 반드시 자유가군이다','핵은 N의 부분가군이다'],'가법성과 R-선형성에서 부분가군 조건을 얻는다.'],
    ['iso',2,'R-가군 준동형 f:M→N에 대해 항상 성립하는 동형은?',['M/ker f ≅ im f','M/ker f ≅ N','M ≅ ker f'],'제1동형정리이다.'],
    ['free',2,'ℤ-가군 ℤ/4ℤ가 자유가군이 아닌 이유는?',['비영 torsion 원소가 있다','유한 생성되지 않는다','ℤ 위의 가군이 아니다'],'자유 ℤ-가군에는 비영 torsion 원소가 없다.'],
    ['hom',3,'ℤ-가군 준동형 ℤ/12ℤ→ℤ/18ℤ의 개수를 입력하라.',['integer','6'],'1의 상은 12배가 0인 원소이며 그 수는 gcd(12,18)=6이다.'],
    ['ann',2,'ℤ-가군 ℤ/15ℤ의 annihilator ideal의 양의 생성원을 입력하라.',['integer','15'],'모든 원소를 소멸시키는 정수는 15의 배수이다.'],
    ['torsion',3,'정역 R 위 자유가군의 부분가군에 대해 항상 참인 것은?',['torsion-free이다','반드시 자유가군이다','반드시 유한 생성이다'],'torsion-free 성질은 유전되지만 일반 정역에서는 자유성이 유전되지 않는다.'],
    ['sum',2,'R-가군 M의 두 부분가군 A,B에 대해 M=A⊕B일 필요충분조건은?',['M=A+B이고 A∩B=0','M=A∪B','A∩B=M'],'모든 원소의 유일한 합 표현과 동치이다.']
  ]);
  topic('module.pid',[
    ['structure',1,'PID 위 유한 생성 torsion-free 가군은?',['자유가군이다','항상 유한 집합이다','항상 순환가군이다'],'유한 생성 가군 구조정리를 적용한다.'],
    ['smith',2,'정수행렬 diag(4,6)의 Smith 표준형의 두 번째 양의 대각원소는?',['integer','12'],'첫 불변인자는 2이고 두 불변인자의 곱은 24이다.'],
    ['rank',2,'ℤ²에서 (2,0),(0,3)이 생성하는 부분가군의 지수는?',['integer','6'],'몫군은 ℤ/2ℤ⊕ℤ/3ℤ이다.'],
    ['torsion',2,'ℤ⊕ℤ/8ℤ⊕ℤ/3ℤ의 torsion 부분의 원소 수는?',['integer','24'],'유한부분의 위수는 8·3이다.'],
    ['exponent',3,'C₂⊕C₆의 exponent(원소 위수들의 최소공배수)는?',['integer','6'],'성분의 위수들의 최소공배수는 6이다.'],
    ['cokernel',2,'ℤ²→ℤ², (x,y)↦(2x,0)의 여핵은?',['ℤ/2ℤ⊕ℤ','ℤ/2ℤ','ℤ²'],'첫 성분을 2ℤ로 나누고 둘째 성분은 그대로 남는다.'],
    ['submodule',2,'PID 위 유한 랭크 자유가군의 부분가군은?',['자유이고 랭크가 원래 가군 이하이다','항상 원래 가군과 같은 랭크이다','항상 direct summand이다'],'PID의 부분가군 정리이다. 2ℤ⊂ℤ는 직합인자가 아니다.'],
    ['jordan',3,'체 F 위 F[x]/((x−λ)³)에서 x 곱셈에 대응하는 Jordan block의 크기는?',['integer','3'],'1,x−λ,(x−λ)²는 길이 3의 nilpotent 사슬이다.']
  ]);
  topic('ha.exact',[
    ['definition',1,'사상열 A→B→C가 B에서 exact라는 뜻은?',['앞 사상의 상과 뒤 사상의 핵이 같다','두 사상이 모두 단사이다','두 사상이 모두 전사이다'],'정확성은 im f=ker g이다.'],
    ['short',1,'0→A→B→C→0이 short exact sequence이면 반드시?',['A→B는 단사이고 B→C는 전사이다','두 사상은 동형이다','B는 반드시 A⊕C이다'],'양 끝의 0에서 정확성을 적용한다.'],
    ['vector',2,'유한 차원 벡터공간의 short exact sequence 0→U→V→W→0에서 dim U=3, dim W=7이면 dim V는?',['integer','10'],'rank-nullity 정리이다.'],
    ['nonsplit',3,'다음 중 분할되지 않는 ℤ-가군 short exact sequence는?',['0→ℤ/2ℤ→ℤ/4ℤ→ℤ/2ℤ→0 (첫 사상 1↦2)','0→ℤ→ℤ⊕ℤ→ℤ→0 (표준 포함·사영)','0→0→ℤ→ℤ→0 (항등사상)'],'ℤ/4ℤ와 ℤ/2ℤ⊕ℤ/2ℤ는 exponent가 다르다.'],
    ['chain',2,'사슬사상 f:C→D가 호몰로지에 사상을 유도하는 이유는?',['사이클을 사이클로, 경계를 경계로 보낸다','모든 사슬을 경계로 보낸다','모든 사슬복합체가 acyclic이다'],'∂f=f∂를 적용한다.'],
    ['quasi',3,'quasi-isomorphism의 정의는?',['모든 차수 호몰로지에서 동형을 유도하는 사슬사상','각 차수에서 반드시 동형인 사슬사상','모든 차수에서 영사상인 사슬사상'],'사슬 수준 동형보다 약한 조건이다.'],
    ['les',2,'사슬복합체 short exact sequence 0→A→B→C→0에서 연결 준동형의 방향은?',['Hₙ(C)→Hₙ₋₁(A)','Hₙ(A)→Hₙ₊₁(C)','Hₙ(B)→Hₙ₋₁(B)'],'C의 사이클을 B로 올리고 경계를 취한 뒤 A의 사이클을 얻는다.'],
    ['homotopy',3,'chain homotopic인 두 사슬사상은 호몰로지에서?',['동일한 사상을 유도한다','항상 사슬 수준에서 같다','항상 영사상을 유도한다'],'차이가 ∂h+h∂이면 사이클에서 그 차이는 경계이다.']
  ]);
  topic('ha.derived',[
    ['projective',1,'R-가군 P의 projectivity를 나타내는 조건은?',['모든 전사 M→N에 대해 P→N이 M으로 lift된다','모든 단사 P→N이 전사이다','P가 반드시 단순가군이다'],'projective 가군의 올리기 성질이다.'],
    ['injective',1,'R-가군 I의 injectivity를 나타내는 조건은?',['부분가군 A⊆B에서 I로 가는 모든 사상이 B 전체로 확장된다','I가 모든 가군의 부분가군이다','I가 반드시 자유가군이다'],'injective 가군의 연장 성질이다.'],
    ['flat',2,'가환 단위원 환 R 위 가군 F가 flat이라는 뜻은?',['F⊗ᵣ−가 exact functor이다','F⊗ᵣ−가 영함자이다','F가 반드시 유한 생성이다'],'텐서곱의 right exactness에 left exactness를 더한다.'],
    ['ext',2,'projective R-가군 P에 대해 n≥1인 Extⁿᵣ(P,M)은?',['0','항상 R','항상 M'],'길이 0의 projective resolution을 가진다.'],
    ['tor',2,'가환 단위원 환 R 위 flat 가군 F와 n≥1에 대해 Torₙᵣ(F,M)은?',['0','항상 R','항상 F'],'flatness 때문에 양의 차수 Tor가 소멸한다.'],
    ['torz',3,'Tor₁^ℤ(ℤ/6ℤ,ℤ/9ℤ)의 원소 수를 입력하라.',['integer','3'],'6배 사상의 핵을 구하면 ℤ/3ℤ이다.'],
    ['extz',3,'Ext¹_ℤ(ℤ/8ℤ,ℤ/12ℤ)의 원소 수를 입력하라.',['integer','4'],'8배 사상의 여핵 크기는 gcd(8,12)=4이다.'],
    ['derived0',2,'right exact additive functor F의 왼쪽 유도함자가 projective resolution으로 정의될 때 L₀F는?',['F와 자연동형이다','항상 영함자이다','항상 항등함자이다'],'right exactness 때문에 0차 호몰로지가 F의 값과 일치한다.']
  ]);
  topic('cx.holomorphic',[
    ['cr',1,'u,v가 영역에서 C¹이고 f=u+iv일 때 holomorphic일 필요충분조건은?',['uₓ=vᵧ, uᵧ=−vₓ','uₓ=−vᵧ, uᵧ=vₓ','uₓ=vₓ, uᵧ=vᵧ'],'Cauchy–Riemann 방정식과 연속인 일차 편미분 조건이다.'],
    ['conj',2,'f(z)=복소켤레 z̄는 어디에서 복소미분 가능한가?',['어느 점에서도 가능하지 않다','원점에서만 가능하다','모든 점에서 가능하다'],'실수 방향 차분몫은 1, 허수 방향은 −1이다.'],
    ['harmonic',2,'holomorphic 함수 f=u+iv의 실수부 u는?',['harmonic이다','항상 상수이다','항상 양수이다'],'CR 방정식과 혼합편미분 교환으로 Δu=0이다.'],
    ['identity',2,'연결 열린집합 D에서 holomorphic f,g가 D 내부의 집적점을 가진 집합에서 일치하면?',['D 전체에서 일치한다','그 집합에서만 일치한다','둘 다 상수이다'],'항등정리를 f−g에 적용한다.'],
    ['real',2,'연결 영역에서 실수값만 갖는 holomorphic 함수는?',['상수이다','항상 일차함수이다','항상 0이다'],'CR 방정식으로 모든 일차 편미분이 0이다.'],
    ['zero',3,'f(z)=(eᶻ−1−z)/z²를 z=0에서 연속 확장한 값은?',['rational','1/2'],'Taylor 전개의 첫 남는 항은 z²/2이다.'],
    ['derivative',2,'f(z)=z⁵+3z²의 f′(1)을 입력하라.',['integer','11'],'f′(z)=5z⁴+6z이다.'],
    ['constant',3,'연결 영역의 holomorphic f가 |f|=1을 만족하면?',['상수이다','반드시 f=1이다','반드시 f=z이다'],'open mapping theorem을 적용한다.']
  ]);
  topic('cx.cauchy',[
    ['theorem',1,'단일연결 영역에서 holomorphic 함수의 닫힌 조각별 C¹ 경로 적분은?',['0','항상 2πi','경로 길이와 같다'],'Cauchy 정리이다.'],
    ['formula',2,'양의 방향 원 |z|=2에서 ∮ eᶻ/z dz를 2πi로 나눈 값은?',['integer','1'],'Cauchy 적분 공식으로 e⁰=1이다.'],
    ['derivative',3,'양의 방향 원 |z|=1에서 ∮ eᶻ/z⁴ dz를 2πi로 나눈 값은?',['rational','1/6'],'Cauchy 미분 공식으로 1/3!이다.'],
    ['estimate',2,'f가 닫힌 원판 |z−a|≤R의 근방에서 holomorphic이고 경계에서 |f|≤M이면?',['|f⁽ⁿ⁾(a)|≤n!M/Rⁿ','|f⁽ⁿ⁾(a)|≤MRⁿ','|f⁽ⁿ⁾(a)|=M 항상'],'Cauchy 미분 공식에 적분 상계를 적용한다.'],
    ['liouville',2,'ℂ 전체에서 holomorphic이고 유계인 함수는?',['상수이다','항상 영함수이다','항상 일차함수이다'],'Liouville 정리이다.'],
    ['morera',3,'영역 D의 연속함수 f가 D에 포함된 모든 채워진 삼각형의 경계에서 적분값 0이면?',['holomorphic이다','반드시 실수값이다','반드시 상수이다'],'Morera 정리이다.'],
    ['winding',2,'양의 방향 원 |z|=3에서 ∮ 1/(z−5) dz를 2πi로 나눈 값은?',['integer','0'],'특이점 5는 원판 밖에 있다.'],
    ['annulus',3,'f(z)=1/z는 ℂ∖{0}에서 전역 원시함수를 갖는가?',['갖지 않는다','log|z|가 원시함수이다','주로그가 전역 원시함수이다'],'단위원 적분이 2πi≠0이다.']
  ]);
  topic('cx.singularity',[
    ['remove',1,'고립특이점 a 근방의 punctured disk에서 holomorphic이고 유계인 함수의 특이점은?',['제거가능','반드시 극','반드시 본질적'],'Riemann 제거가능 특이점 정리이다.'],
    ['pole',2,'f(z)=(sin z)/z⁴의 z=0에서 극의 차수는?',['integer','3'],'sin z는 원점에서 1차 영점을 갖는다.'],
    ['essential',2,'e^(1/z)의 z=0 특이점 종류는?',['본질적 특이점','제거가능 특이점','1차 극'],'Laurent 전개의 음의 차수 항이 무한히 많다.'],
    ['res',2,'f(z)=1/(z²−1)의 z=1 residue는?',['rational','1/2'],'lim(z−1)f(z)=1/2이다.'],
    ['laurent',2,'eᶻ/z³의 z=0 residue는?',['rational','1/2'],'eᶻ의 z² 계수이다.'],
    ['sum',3,'양의 방향 원 |z|=2에서 ∮ 1/(z²−1) dz를 2πi로 나눈 값은?',['integer','0'],'두 극의 residue는 1/2와 −1/2이다.'],
    ['rouche',3,'|z|<2에서 z⁵+z+1의 영점 개수(중복도 포함)는?',['integer','5'],'경계에서 32>3이므로 Rouché 정리를 적용한다.'],
    ['argument',3,'닫힌 단순 양의 방향 경로와 그 내부 근방에서 meromorphic인 f의 내부 영점 총 중복도가 7, 극 총 차수가 2이고 경계에 영점·극이 없을 때 ∮f′/f dz를 2πi로 나눈 값은?',['integer','5'],'argument principle에 의해 7−2=5이다.'],
    ['series',2,'원점 중심 멱급수 Σ zⁿ/3ⁿ (n≥0)의 수렴반경은?',['integer','3'],'공비 z/3인 기하급수이다.']
  ]);
  topic('cx.mapping',[
    ['maximum',1,'연결 영역 내부에서 |f|가 국소 최대값을 갖는 holomorphic 함수 f는?',['상수이다','항상 영함수이다','항상 다항식이다'],'maximum modulus principle이다.'],
    ['schwarz',2,'단위원판 D의 holomorphic 자기 사상 f가 f(0)=0을 만족하면?',['|f(z)|≤|z| 및 |f′(0)|≤1','|f(z)|≥|z| 항상','f가 항상 항등함수'],'Schwarz lemma이다.'],
    ['equality',2,'Schwarz lemma의 조건에서 |f′(0)|=1이면?',['f(z)=cz, |c|=1','f(z)=z²','f(z)=0'],'등호 성립 조건은 회전이다.'],
    ['automorphism',3,'단위원판의 자기동형사상 중 1/2를 0으로 보내는 예는?',['(z−1/2)/(1−z/2)','z−1/2','z²−1/2'],'Blaschke 인자이며 역함수도 단위원판을 보존한다.'],
    ['riemann',2,'ℂ의 공집합이 아닌 단일연결 진영역은 무엇과 conformally equivalent인가?',['단위원판','ℂ 전체','punctured disk'],'Riemann mapping theorem이다.'],
    ['inverse',2,'holomorphic f의 점 a에서 f′(a)≠0이면?',['a의 충분히 작은 근방에서 holomorphic 역함수가 존재한다','전체 영역에서 반드시 단사이다','f는 반드시 선형이다'],'복소 역함수 정리이다.'],
    ['harmonic',3,'실수값 harmonic 함수 u가 단일연결 평면 영역에서 주어지면?',['harmonic conjugate가 존재하고 상수 차이까지 유일하다','항상 유계이다','항상 holomorphic이다'],'CR 방정식으로 얻는 닫힌 1-form은 exact이다.'],
    ['mean',2,'닫힌 단위원판 근방에서 harmonic인 u에 대해 u(eⁱᶿ)=3+2cos θ라면 u(0)은?',['integer','3'],'평균값 성질로 cos θ의 평균은 0이다.']
  ]);
  const maps=[
    ['df',10,['module.basic']],['df',12,['module.pid']],['df',17,['ha.exact','ha.derived']],['hunger',4,['module.basic']],['lang',3,['module.basic']],['lang',20,['ha.exact','ha.derived']],['grillet',8,['module.basic']],['grillet',10,['ha.derived']],['grillet',12,['ha.derived']],['aluffi',3,['module.basic','ring.ideal']],['aluffi',9,['ha.exact','ha.derived']],['fraleigh',44,['ha.exact']],
    ['weibel',1,['ha.exact']],['weibel',2,['ha.derived']],['weibel',3,['ha.derived']],['rotman-ha',6,['ha.exact']],['rotman-ha',7,['ha.derived']],['vermani',1,['module.basic']],['vermani',3,['ha.derived']],['vermani',4,['ha.exact']],['vermani',5,['ha.derived']],['vermani',6,['ha.derived']],['hs',1,['module.basic']],['hs',4,['ha.derived']],['cartan-eilenberg',1,['module.basic']],['cartan-eilenberg',4,['ha.exact']],['cartan-eilenberg',5,['ha.derived']],['cartan-eilenberg',6,['ha.derived']],['munk-at',7,['ha.exact','ha.derived']],['dieck',11,['ha.exact','ha.derived']],['may',12,['ha.exact']],['may',17,['ha.derived']],
    ['conway',3,['cx.holomorphic']],['conway',4,['cx.cauchy']],['conway',5,['cx.singularity']],['ahlfors',2,['cx.holomorphic']],['ahlfors',4,['cx.cauchy','cx.singularity']],['ahlfors',5,['cx.singularity']],['ahlfors',6,['cx.mapping']],
    ['stein-c',2,['cx.cauchy','cx.holomorphic']],['stein-c',3,['cx.singularity']],['stein-c',8,['cx.mapping']],['cartan-af',2,['cx.holomorphic','cx.cauchy']],['cartan-af',3,['cx.singularity']],['freitag1',1,['cx.holomorphic']],['freitag1',2,['cx.cauchy']],['freitag1',3,['cx.singularity']],['lang-ca',1,['cx.holomorphic']],['lang-ca',3,['cx.cauchy']],['lang-ca',4,['cx.cauchy']],['lang-ca',5,['cx.cauchy']],['lang-ca',6,['cx.singularity']],['lang-ca',7,['cx.mapping']],['lang-ca',10,['cx.mapping']],
    ['brown-churchill',2,['cx.holomorphic']],['brown-churchill',4,['cx.cauchy']],['brown-churchill',6,['cx.singularity']],['brown-churchill',7,['cx.singularity']],['brown-churchill',9,['cx.mapping']],['gamelin',2,['cx.holomorphic']],['gamelin',4,['cx.cauchy']],['gamelin',6,['cx.singularity']],['gamelin',7,['cx.singularity']],['gamelin',11,['cx.mapping']],['marshall',2,['cx.holomorphic']],['marshall',5,['cx.cauchy']],['marshall',9,['cx.singularity']],['narasimhan',1,['cx.holomorphic','cx.cauchy']],['narasimhan',3,['cx.singularity']],['narasimhan',7,['cx.mapping']]
  ];
  for(const [b,n,t] of maps)assignTopics(b,n,t);
})();
