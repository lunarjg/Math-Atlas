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
    ['sum',2,'R-가군 M의 두 부분가군 A,B에 대해 M=A⊕B일 필요충분조건은?',['M=A+B이고 A∩B=0','M=A∪B','A∩B=M'],'모든 원소의 유일한 합 표현과 동치이다.'],
    ["directrank",2,"ℤ-가군 ℤ³/⟨(1,0,0)⟩의 자유 랭크는?",["integer","2"],"첫 성분만 몫으로 사라진다."],
    ["ann-direct",3,"ℤ/4ℤ⊕ℤ/6ℤ의 annihilator ideal의 양의 생성원은?",["integer","12"],"두 annihilator의 교집합 (4)∩(6)=(12)이다."],
    ["simple",2,"다음 중 단순 ℤ-가군인 것은?",["ℤ/7ℤ","ℤ/9ℤ","ℤ"],"단순 ℤ-가군은 소수 위수의 순환군이다."],
    ["span",2,"R-가군에서 두 부분가군 A,B를 포함하는 최소 부분가군은?",["A+B","A∩B","A∪B 항상"],"a+b 꼴의 집합이 두 부분가군을 포함하는 최소 부분가군이다."],
    ["homfree",2,"Hom_ℤ(ℤ³,ℤ⁵)의 자유 랭크는?",["integer","15"],"정수 5×3 행렬로 표현된다."],
    ["ann-free",2,"비영 자유가군 ℤ²의 annihilator ideal의 비음 생성원은?",["integer","0"],"모든 원소를 0으로 보내는 정수는 0뿐이다."],
    ["simple-field",1,"체 F 위 단순한 비영 F-module의 차원은?",["integer","1"],"비영 벡터 하나의 span이 전체이다."],
    ["torsionquot",3,"ℤ³을 (2,0,0),(0,4,0)이 생성하는 부분가군으로 나눈 몫의 torsion subgroup 위수는?",["integer","8"],"몫은 ℤ/2⊕ℤ/4⊕ℤ이다."],
    ["maximal",3,"가환 단위원 환 R의 proper ideal I에 대해 R/I가 simple R-module일 조건은?",["I가 maximal ideal","I가 영 ideal 항상","I가 principal ideal 항상"],"몫의 부분가군은 I를 포함하는 ideal에 대응한다."]
  ]);
  topic('module.pid',[
    ['structure',1,'PID 위 유한 생성 torsion-free 가군은?',['자유가군이다','항상 유한 집합이다','항상 순환가군이다'],'유한 생성 가군 구조정리를 적용한다.'],
    ['smith',2,'정수행렬 diag(4,6)의 Smith 표준형의 두 번째 양의 대각원소는?',['integer','12'],'첫 불변인자는 2이고 두 불변인자의 곱은 24이다.'],
    ['rank',2,'ℤ²에서 (2,0),(0,3)이 생성하는 부분가군의 지수는?',['integer','6'],'몫군은 ℤ/2ℤ⊕ℤ/3ℤ이다.'],
    ['torsion',2,'ℤ⊕ℤ/8ℤ⊕ℤ/3ℤ의 torsion 부분의 원소 수는?',['integer','24'],'유한부분의 위수는 8·3이다.'],
    ['exponent',3,'C₂⊕C₆의 exponent(원소 위수들의 최소공배수)는?',['integer','6'],'성분의 위수들의 최소공배수는 6이다.'],
    ['cokernel',2,'ℤ²→ℤ², (x,y)↦(2x,0)의 여핵은?',['ℤ/2ℤ⊕ℤ','ℤ/2ℤ','ℤ²'],'첫 성분을 2ℤ로 나누고 둘째 성분은 그대로 남는다.'],
    ['submodule',2,'PID 위 유한 랭크 자유가군의 부분가군은?',['자유이고 랭크가 원래 가군 이하이다','항상 원래 가군과 같은 랭크이다','항상 direct summand이다'],'PID의 부분가군 정리이다. 2ℤ⊂ℤ는 직합인자가 아니다.'],
    ['jordan',3,'체 F 위 F[x]/((x−λ)³)에서 x 곱셈에 대응하는 Jordan block의 크기는?',['integer','3'],'1,x−λ,(x−λ)²는 길이 3의 nilpotent 사슬이다.'],
    ["smithvec",3,"정수행렬 diag(6,10,15)의 Smith 표준형의 양의 대각원소를 순서대로 입력하라.",["integer-vector","(1,30,30)"],"1차 minor의 gcd는 1, 2차 minor의 gcd는 gcd(60,90,150)=30, 행렬식은 900이다."],
    ["ranktorsion",2,"ℤ²/⟨(4,6)⟩의 자유 랭크와 torsion 부분의 위수를 순서대로 입력하라.",["integer-vector","(1,2)"],"열벡터의 Smith 불변인자는 gcd(4,6)=2이므로 몫은 ℤ⊕ℤ/2ℤ이다."],
    ["smithminor",3,"정수행렬 [[2,4],[6,10]]의 Smith 표준형 양의 대각원소를 순서대로 입력하라.",["integer-vector","(2,2)"],"모든 원소의 gcd는 2, 행렬식의 절댓값은 4이다."],
    ["freequot",2,"유한 생성 PID-가군 M에서 torsion 부분 T를 나눈 M/T는?",["자유가군이다","항상 영가군이다","항상 유한 집합이다"],"구조정리에 따라 torsion이 없는 유한 생성 부분만 남는다."],
    ["smith2",3,"정수행렬 diag(12,18)의 Smith normal form 양의 대각원소를 순서대로 입력하라.",["integer-vector","(6,36)"],"gcd는 6, determinant는 216이다."],
    ["snf-rank",3,"정수행렬 [[2,4,6],[1,2,3]]의 Smith normal form의 유일한 비영 양의 대각원소는?",["integer","1"],"rank 1이고 entry gcd가 1이다."],
    ["index-skew",2,"ℤ²에서 (3,1),(1,2)가 생성하는 부분가군의 지수는?",["integer","5"],"determinant의 절댓값이 5이다."],
    ["cyclic",3,"ℤ/6⊕ℤ/35의 원소 중 최대 위수는?",["integer","210"],"6과 35가 서로소이므로 CRT를 적용한다."],
    ["jordan-min",3,"F[x]-module F[x]/(x²)⊕F[x]/(x⁴)에서 x 곱셈의 nilpotency index는?",["integer","4"],"annihilator polynomial은 x⁴이다."]
  ]);
  topic('ha.exact',[
    ['definition',1,'사상열 A→B→C가 B에서 exact라는 뜻은?',['앞 사상의 상과 뒤 사상의 핵이 같다','두 사상이 모두 단사이다','두 사상이 모두 전사이다'],'정확성은 im f=ker g이다.'],
    ['short',1,'0→A→B→C→0이 short exact sequence이면 반드시?',['A→B는 단사이고 B→C는 전사이다','두 사상은 동형이다','B는 반드시 A⊕C이다'],'양 끝의 0에서 정확성을 적용한다.'],
    ['vector',2,'유한 차원 벡터공간의 short exact sequence 0→U→V→W→0에서 dim U=3, dim W=7이면 dim V는?',['integer','10'],'rank-nullity 정리이다.'],
    ['nonsplit',3,'다음 중 분할되지 않는 ℤ-가군 short exact sequence는?',['0→ℤ/2ℤ→ℤ/4ℤ→ℤ/2ℤ→0 (첫 사상 1↦2)','0→ℤ→ℤ⊕ℤ→ℤ→0 (표준 포함·사영)','0→0→ℤ→ℤ→0 (항등사상)'],'ℤ/4ℤ와 ℤ/2ℤ⊕ℤ/2ℤ는 exponent가 다르다.'],
    ['chain',2,'사슬사상 f:C→D가 호몰로지에 사상을 유도하는 이유는?',['사이클을 사이클로, 경계를 경계로 보낸다','모든 사슬을 경계로 보낸다','모든 사슬복합체가 acyclic이다'],'∂f=f∂를 적용한다.'],
    ['quasi',3,'quasi-isomorphism의 정의는?',['모든 차수 호몰로지에서 동형을 유도하는 사슬사상','각 차수에서 반드시 동형인 사슬사상','모든 차수에서 영사상인 사슬사상'],'사슬 수준 동형보다 약한 조건이다.'],
    ['les',2,'사슬복합체 short exact sequence 0→A→B→C→0에서 연결 준동형의 방향은?',['Hₙ(C)→Hₙ₋₁(A)','Hₙ(A)→Hₙ₊₁(C)','Hₙ(B)→Hₙ₋₁(B)'],'C의 사이클을 B로 올리고 경계를 취한 뒤 A의 사이클을 얻는다.'],
    ['homotopy',3,'chain homotopic인 두 사슬사상은 호몰로지에서?',['동일한 사상을 유도한다','항상 사슬 수준에서 같다','항상 영사상을 유도한다'],'차이가 ∂h+h∂이면 사이클에서 그 차이는 경계이다.'],
    ["rank",2,"체 위 사슬복합체 C₃→C₂→C₁에서 dim C₂=9, 두 미분의 랭크가 각각 2,4이면 dim H₂는?",["integer","3"],"dim ker ∂₂=9−4=5, 경계 공간의 차원은 2이다."],
    ["contract",3,"사슬복합체 C의 항등사상이 영사상과 chain homotopic이면?",["모든 호몰로지가 0이다","모든 사슬군이 0이다","모든 미분이 0이다"],"호몰로지에서 항등사상과 영사상이 같아야 한다."],
    ["composition",1,"정확한 사상열 A→B→C에서 두 사상의 합성은?",["영사상이다","항상 항등사상이다","항상 전사이다"],"앞 사상의 상이 뒤 사상의 핵에 포함된다."],
    ["directsum",2,"두 사슬복합체 C,D의 직합의 호몰로지는?",["Hₙ(C)⊕Hₙ(D)","Hₙ(C)⊗Hₙ(D)","항상 0"],"핵과 상이 각각 성분별 직합이다."],
    ["image",2,"exact sequence 0→ℤ→ℤ→ℤ/7→0에서 첫 비영 사상의 image index는?",["integer","7"],"quotient의 위수가 index이다."],
    ["complex",2,"chain complex C₁→C₀ over ℚ의 차원이 4,6이고 미분 rank가 3이면 (dim H₀,dim H₁)은? 다른 chain groups는 0이다.",["integer-vector","(3,1)"],"6−3=3,4−3=1이다."],
    ["acyclic",1,"exact chain complex의 각 homology group은?",["zero group","반드시 ℤ","반드시 chain group 자체"],"ker d_n=im d_(n+1)이다."],
    ["split",2,"가군의 짧은 완전열 0→A→B→C→0이 분할되면 B는?",["A⊕C와 동형","반드시 A⊗C와 동형","항상 A와 동형"],"splitting map으로 직합을 얻는다."],
    ["rank-contr",3,"dim C₂=4인 chain complex over F에서 rank d₃=3, rank d₂=2가 가능한가?",["불가능","항상 가능","F=ℝ일 때만 가능"],"im d₃⊆ker d₂이나 3>4−2이다."]
  ]);
  topic('ha.derived',[
    ['projective',1,'R-가군 P의 projectivity를 나타내는 조건은?',['모든 전사 M→N에 대해 P→N이 M으로 lift된다','모든 단사 P→N이 전사이다','P가 반드시 단순가군이다'],'projective 가군의 올리기 성질이다.'],
    ['injective',1,'R-가군 I의 injectivity를 나타내는 조건은?',['부분가군 A⊆B에서 I로 가는 모든 사상이 B 전체로 확장된다','I가 모든 가군의 부분가군이다','I가 반드시 자유가군이다'],'injective 가군의 연장 성질이다.'],
    ['flat',2,'가환 단위원 환 R 위 가군 F가 flat이라는 뜻은?',['F⊗_R−가 exact functor이다','F⊗_R−가 영함자이다','F가 반드시 유한 생성이다'],'텐서곱의 right exactness에 left exactness를 더한다.'],
    ['ext',2,'projective R-가군 P에 대해 n≥1인 Extⁿ_R(P,M)은?',['0','항상 R','항상 M'],'길이 0의 projective resolution을 가진다.'],
    ['tor',2,'가환 단위원 환 R 위 flat 가군 F와 n≥1에 대해 Torₙ_R(F,M)은?',['0','항상 R','항상 F'],'flatness 때문에 양의 차수 Tor가 소멸한다.'],
    ['torz',3,'Tor₁^ℤ(ℤ/6ℤ,ℤ/9ℤ)의 원소 수를 입력하라.',['integer','3'],'6배 사상의 핵을 구하면 ℤ/3ℤ이다.'],
    ['extz',3,'Ext¹_ℤ(ℤ/8ℤ,ℤ/12ℤ)의 원소 수를 입력하라.',['integer','4'],'8배 사상의 여핵 크기는 gcd(8,12)=4이다.'],
    ['derived0',2,'right exact additive functor F의 왼쪽 유도함자가 projective resolution으로 정의될 때 L₀F는?',['F와 자연동형이다','항상 영함자이다','항상 항등함자이다'],'right exactness 때문에 0차 호몰로지가 F의 값과 일치한다.'],
    ["homz",2,"Hom_ℤ(ℤ/5ℤ,ℤ)의 원소 수는?",["integer","1"],"ℤ에는 비영 5-torsion 원소가 없으므로 영사상만 있다."],
    ["tensorz",3,"(ℤ/12ℤ)⊗_ℤ(ℤ/18ℤ)의 원소 수는?",["integer","6"],"두 순환 torsion 가군의 텐서곱은 위수 gcd(12,18)의 순환군이다."],
    ["flatnotfree",3,"ℤ-가군 ℚ에 대해 옳은 것은?",["flat이지만 projective가 아니다","projective이지만 flat이 아니다","torsion 가군이다"],"ℚ는 국소화라 flat이다. ℤ 위 projective 가군은 자유인데 ℚ는 비영 divisible 가군이라 자유가 아니다."],
    ["splitproj",2,"short exact sequence 0→A→B→P→0에서 P가 projective이면?",["분할된다","항상 A=0이다","B가 반드시 projective이다"],"P의 항등사상이 B로 lift되므로 section이 존재한다."],
    ["torfree",2,"Tor₁^ℤ(ℤ³,ℤ/4)는?",["0","ℤ/4","ℤ³"],"free module은 flat이다."],
    ["ext-free",2,"Ext¹_ℤ(ℤ,ℤ/9)의 원소 수는?",["integer","1"],"첫 인자가 projective이므로 zero group이다."],
    ["ext-inj",3,"Ext¹_ℤ(ℤ/5,ℚ/ℤ)는?",["0","ℤ/5","ℚ/ℤ"],"ℚ/ℤ는 divisible이며 injective이다."],
    ["tor2",3,"Tor₂^ℤ(ℤ/4,ℤ/6)는?",["0","ℤ/2","ℤ/4"],"ℤ/4의 free resolution 길이는 1이다."],
    ["ext-infinite",3,"Ext¹_ℤ(ℤ/9,ℤ)의 원소 수는?",["integer","9"],"9배 사상의 cokernel은 ℤ/9이다."]
  ]);
  topic('cx.holomorphic',[
    ['cr',1,'u,v가 영역에서 C¹이고 f=u+iv일 때 holomorphic일 필요충분조건은?',['uₓ=vᵧ, uᵧ=−vₓ','uₓ=−vᵧ, uᵧ=vₓ','uₓ=vₓ, uᵧ=vᵧ'],'Cauchy–Riemann 방정식과 연속인 일차 편미분 조건이다.'],
    ['conj',2,'f(z)=복소켤레 z̄는 어디에서 복소미분 가능한가?',['어느 점에서도 가능하지 않다','원점에서만 가능하다','모든 점에서 가능하다'],'실수 방향 차분몫은 1, 허수 방향은 −1이다.'],
    ['harmonic',2,'holomorphic 함수 f=u+iv의 실수부 u는?',['harmonic이다','항상 상수이다','항상 양수이다'],'CR 방정식과 혼합편미분 교환으로 Δu=0이다.'],
    ['identity',2,'연결 열린집합 D에서 holomorphic f,g가 D 내부의 집적점을 가진 집합에서 일치하면?',['D 전체에서 일치한다','그 집합에서만 일치한다','둘 다 상수이다'],'항등정리를 f−g에 적용한다.'],
    ['real',2,'연결 영역에서 실수값만 갖는 holomorphic 함수는?',['상수이다','항상 일차함수이다','항상 0이다'],'CR 방정식으로 모든 일차 편미분이 0이다.'],
    ['zero',3,'f(z)=(eᶻ−1−z)/z²를 z=0에서 연속 확장한 값은?',['rational','1/2'],'Taylor 전개의 첫 남는 항은 z²/2이다.'],
    ['derivative',2,'f(z)=z⁵+3z²의 f′(1)을 입력하라.',['integer','11'],'f′(z)=5z⁴+6z이다.'],
    ['constant',3,'연결 영역의 holomorphic f가 |f|=1을 만족하면?',['상수이다','반드시 f=1이다','반드시 f=z이다'],'open mapping theorem을 적용한다.'],
    ["cr-failure",3,"f(z)=|z|²는 어디에서 복소미분 가능한가?",["원점에서만","모든 점에서","어느 점에서도 아니다"],"원점에서 차분몫 |h|²/h→0이고 다른 점에서는 CR 조건이 실패한다."],
    ["expderiv",2,"f(z)=e^(2z)의 f⁽³⁾(0)을 입력하라.",["integer","8"],"n차 도함수는 2ⁿe^(2z)이다."],
    ["zeros",2,"연결 영역에서 항등적으로 0이 아닌 holomorphic 함수의 영점은?",["영역 안에서 고립되어 있다","항상 한 개이다","항상 유한 개이다"],"항등정리에 의해 내부 집적점이 있을 수 없다."],
    ["modulus",3,"연결 영역의 holomorphic 함수 f,g에서 |f|=|g|이고 g가 항등적으로 0이 아니면?",["f=cg인 상수 |c|=1이 존재한다","항상 f=g이다","항상 f=−g이다"],"g≠0인 작은 열린집합에서 f/g는 절댓값 1의 holomorphic 함수이므로 상수이고 항등정리로 전역 확장된다."]
  ]);
  topic('cx.cauchy',[
    ['theorem',1,'단일연결 영역에서 holomorphic 함수의 닫힌 조각별 C¹ 경로 적분은?',['0','항상 2πi','경로 길이와 같다'],'Cauchy 정리이다.'],
    ['formula',2,'양의 방향 원 |z|=2에서 ∮ eᶻ/z dz를 2πi로 나눈 값은?',['integer','1'],'Cauchy 적분 공식으로 e⁰=1이다.'],
    ['derivative',3,'양의 방향 원 |z|=1에서 ∮ eᶻ/z⁴ dz를 2πi로 나눈 값은?',['rational','1/6'],'Cauchy 미분 공식으로 1/3!이다.'],
    ['estimate',2,'f가 닫힌 원판 |z−a|≤R의 근방에서 holomorphic이고 경계에서 |f|≤M이면?',['|f⁽ⁿ⁾(a)|≤n!M/Rⁿ','|f⁽ⁿ⁾(a)|≤MRⁿ','|f⁽ⁿ⁾(a)|=M 항상'],'Cauchy 미분 공식에 적분 상계를 적용한다.'],
    ['liouville',2,'ℂ 전체에서 holomorphic이고 유계인 함수는?',['상수이다','항상 영함수이다','항상 일차함수이다'],'Liouville 정리이다.'],
    ['morera',3,'영역 D의 연속함수 f가 D에 포함된 모든 채워진 삼각형의 경계에서 적분값 0이면?',['holomorphic이다','반드시 실수값이다','반드시 상수이다'],'Morera 정리이다.'],
    ['winding',2,'양의 방향 원 |z|=3에서 ∮ 1/(z−5) dz를 2πi로 나눈 값은?',['integer','0'],'특이점 5는 원판 밖에 있다.'],
    ['annulus',3,'f(z)=1/z는 ℂ∖{0}에서 전역 원시함수를 갖는가?',['갖지 않는다','log|z|가 원시함수이다','주로그가 전역 원시함수이다'],'단위원 적분이 2πi≠0이다.'],
    ["poly",2,"양의 방향 원 |z|=2에서 ∮ (z²+3)/(z−1) dz를 2πi로 나눈 값은?",["integer","4"],"Cauchy 적분 공식에서 분자의 z=1 값은 4이다."],
    ["growth",3,"entire f가 모든 z에서 |f(z)|≤C(1+|z|²)를 만족하면?",["차수 2 이하의 다항식이다","항상 차수 2이다","반드시 상수이다"],"Cauchy estimate로 원점에서 3차 이상의 도함수가 모두 0이다."],
    ["primitive",2,"영역 D에서 holomorphic 함수가 전역 원시함수를 가질 필요충분조건은?",["모든 닫힌 조각별 C¹ 경로 적분이 0이다","모든 점에서 실수값이다","D에 포함된 닫힌 원판의 경계에서만 적분이 0이면 충분하다"],"경로 독립성으로 한 기준점에서 적분하여 원시함수를 구성한다."],
    ["sin",3,"양의 방향 원 |z|=1에서 ∮ sin(z)/z⁴ dz를 2πi로 나눈 값은?",["rational","-1/6"],"sin z의 z³ 계수는 −1/3!이다."],
    ["derivative2",3,"양의 방향 원 ∣z∣=2에서 ∮ cos(z)/z³ dz를 2πi로 나눈 값은?",["rational","-1/2"],"Taylor coefficient z²는 −1/2이다."],
    ["two-poles",3,"양의 방향 원 ∣z∣=2에서 ∮ 1/(z(z−1)) dz를 2πi로 나눈 값은?",["integer","0"],"두 residue는 −1,1이다."],
    ["estimate-num",2,"f가 ∣z∣≤2의 근방에서 holomorphic이고 경계에서 ∣f∣≤8이면 Cauchy estimate의 ∣f′(0)∣ 상한 M/R은?",["integer","4"],"8/2=4이다."],
    ["log",3,"단일연결 영역 D에서 nowhere-zero holomorphic f는?",["holomorphic logarithm을 가짐","반드시 constant","반드시 bounded"],"f′/f의 primitive로 구성한다."],
    ["shift",2,"양의 방향 원 ∣z−2∣=1에서 ∮ z³/(z−2)² dz를 2πi로 나눈 값은?",["integer","12"],"Cauchy derivative formula로 3·2²이다."]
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
    ['series',2,'원점 중심 멱급수 Σ zⁿ/3ⁿ (n≥0)의 수렴반경은?',['integer','3'],'공비 z/3인 기하급수이다.'],
    ["res2",2,"f(z)=1/(z−2)³의 z=2 residue는?",["integer","0"],"Laurent 전개에는 (z−2)⁻³ 항만 있다."],
    ["poleorder",3,"f(z)=(eᶻ−1)²/z⁷의 z=0 극 차수는?",["integer","5"],"분자는 원점에서 2차 영점을 가지므로 7−2=5이다."],
    ["rescomplex",2,"f(z)=(3+2i)/(z−i)의 z=i residue의 실수부와 허수부를 순서대로 입력하라.",["integer-vector","(3,2)"],"단순극 계수는 3+2i이다."],
    ["annulus",3,"1/(1−z)의 |z|>1에서의 Laurent 전개는?",["−Σₙ≥₁ z⁻ⁿ","Σₙ≥₀ zⁿ","Σₙ≥₁ z⁻ⁿ"],"−z⁻¹/(1−z⁻¹)에 기하급수 전개를 적용한다."],
    ["removable",2,"f(z)=(1−cos z)/z²의 z=0 removable extension 값은?",["rational","1/2"],"1−cos z=z²/2+O(z⁴)이다."],
    ["logderiv",3,"holomorphic f가 a에서 order 4 zero를 가질 때 f′/f의 residue는?",["integer","4"],"f=(z−a)^4g이고 g(a)≠0이다."],
    ["res-exp",3,"f(z)=z²e^(1/z)의 0에서 residue는?",["rational","1/6"],"e^(1/z)의 z⁻³항을 취한다."],
    ["pole-inf",2,"f(z)=z³+2z의 Riemann sphere에서 ∞의 pole order는?",["integer","3"],"w=1/z에서 w⁻³+2w⁻¹이다."],
    ["rouche-inner",3,"∣z∣<1에서 z³−4z+1의 zero 개수(중복도 포함)는?",["integer","1"],"경계에서 ∣z³+1∣≤2<4이므로 −4z와 같다."]
  ]);
  topic('cx.mapping',[
    ['maximum',1,'연결 영역 내부에서 |f|가 국소 최대값을 갖는 holomorphic 함수 f는?',['상수이다','항상 영함수이다','항상 다항식이다'],'maximum modulus principle이다.'],
    ['schwarz',2,'단위원판 D의 holomorphic 자기 사상 f가 f(0)=0을 만족하면?',['|f(z)|≤|z| 및 |f′(0)|≤1','|f(z)|≥|z| 항상','f가 항상 항등함수'],'Schwarz lemma이다.'],
    ['equality',2,'Schwarz lemma의 조건에서 |f′(0)|=1이면?',['f(z)=cz, |c|=1','f(z)=z²','f(z)=0'],'등호 성립 조건은 회전이다.'],
    ['automorphism',3,'단위원판의 자기동형사상 중 1/2를 0으로 보내는 예는?',['(z−1/2)/(1−z/2)','z−1/2','z²−1/2'],'Blaschke 인자이며 역함수도 단위원판을 보존한다.'],
    ['riemann',2,'ℂ의 공집합이 아닌 단일연결 진영역은 무엇과 conformally equivalent인가?',['단위원판','ℂ 전체','punctured disk'],'Riemann mapping theorem이다.'],
    ['inverse',2,'holomorphic f의 점 a에서 f′(a)≠0이면?',['a의 충분히 작은 근방에서 holomorphic 역함수가 존재한다','전체 영역에서 반드시 단사이다','f는 반드시 선형이다'],'복소 역함수 정리이다.'],
    ['harmonic',3,'실수값 harmonic 함수 u가 단일연결 평면 영역에서 주어지면?',['harmonic conjugate가 존재하고 상수 차이까지 유일하다','항상 유계이다','항상 holomorphic이다'],'CR 방정식으로 얻는 닫힌 1-form은 exact이다.'],
    ['mean',2,'닫힌 단위원판 근방에서 harmonic인 u에 대해 u(eⁱᶿ)=3+2cos θ라면 u(0)은?',['integer','3'],'평균값 성질로 cos θ의 평균은 0이다.'],
    ["disk-fixed",2,"단위원판 자기동형 f가 f(0)=0이면 어떤 꼴인가?",["f(z)=cz, |c|=1","f(z)=zⁿ, n≥2","f(z)=c, |c|<1"],"f와 f⁻¹에 Schwarz lemma를 적용하면 등호가 성립한다."],
    ["halfplane",2,"상반평면을 단위원판으로 보내는 Möbius 변환은?",["(z−i)/(z+i)","(z+i)/(z−i)","z²"],"Im z>0이면 |z−i|<|z+i|이며 역변환이 존재한다."],
    ["harmonic-conj",3,"u(x,y)=x²−y²의 조화켤레 v 중 v(0,0)=0인 것은?",["v(x,y)=2xy","v(x,y)=−2xy","v(x,y)=x²+y²"],"z²=(x²−y²)+2ixy이다."],
    ["open-map",2,"연결 영역의 비상수 holomorphic 함수의 상은?",["열린집합이다","항상 닫힌집합이다","항상 ℂ 전체이다"],"open mapping theorem이다."]
  ]);
  topic("at.cohomology",[
    ["direction",1,"연속함수 f:X→Y가 정수계수 코호몰로지에 유도하는 사상의 방향은?",["Hⁿ(Y)→Hⁿ(X)","Hⁿ(X)→Hⁿ(Y)","Hₙ(Y)→Hₙ(X)"],"코호몰로지는 반변함자이다."],
    ["sphere",2,"S⁴의 비영 정수계수 코호몰로지 차수들의 집합을 입력하라.",["integer-set","{0,4}"],"S⁴의 0차와 4차 호몰로지만 ℤ이고 torsion이 없어 UCT를 적용한다."],
    ["torus",2,"T²의 0, 1, 2차 정수 계수 코호몰로지 군의 자유 랭크를 순서대로 입력하라.",["integer-vector","(1,2,1)"],"꼭짓점 하나, 변 두 개, 면 하나로 이루어진 표준 CW 구조에서는 세포 경계 사상이 모두 0이다."],
    ["uct",3,"ℝP²의 H²(ℝP²;ℤ)는?",["ℤ/2ℤ","0","ℤ"],"UCT에서 Hom(H₂,ℤ)=0, Ext¹(H₁,ℤ)=ℤ/2ℤ이다."],
    ["cup",2,"코호몰로지에서 차수 p,q인 클래스의 cup product의 차수는?",["p+q","pq","p−q"],"cup product는 차수를 더하는 곱이다."],
    ["graded",3,"정수계수 코호몰로지에서 차수 p,q의 클래스 a,b에 대한 graded commutativity는?",["a∪b=(−1)^(pq)b∪a","a∪b=b∪a 항상","a∪b=(−1)^(p+q)b∪a"],"cup product는 graded commutative이다."],
    ["odd",3,"홀수 차수 정수계수 코호몰로지 클래스 a의 제곱에 대해 항상 참인 것은?",["2(a∪a)=0","a∪a=0 항상","a∪a는 무한 위수이다 항상"],"graded commutativity로 a∪a=−a∪a이다. 2-torsion이 있으면 제곱이 비영일 수 있다."],
    ["rp",2,"ℝP⁴의 F₂ 계수 코호몰로지가 비영인 차수 집합은?",["integer-set","{0,1,2,3,4}"],"H*(ℝP⁴;F₂)≅F₂[x]/(x⁵), deg x=1이다."],
    ["naturality",2,"연속함수 f:X→Y와 코호몰로지 클래스 a,b∈H*(Y)에 대해?",["f*(a∪b)=f*(a)∪f*(b)","f*는 cup product를 항상 0으로 보낸다","f*(a∪b)=f*(a)+f*(b)"],"cup product의 자연성이다."],
    ["cp",3,"ℂP³에서 차수 2 생성원 x의 최대 비영 거듭제곱의 지수를 입력하라.",["integer","3"],"H*(ℂP³;ℤ)≅ℤ[x]/(x⁴), deg x=2이다."],
    ["rp1",2,"H¹(ℝP²;ℤ)는?",["0","ℤ/2","ℤ"],"UCT에서 Hom(ℤ/2,ℤ)=0이고 Ext(H₀,ℤ)=0이다."],
    ["cp-ring",2,"ℂP⁴에서 generator x∈H²의 x³가 속하는 cohomological degree는?",["integer","6"],"cup product degree를 더한다."],
    ["wedge2",2,"S²∨S²의 H²(−;ℤ)의 자유 랭크는?",["integer","2"],"reduced cohomology의 직합이다."],
    ["rp-square",3,"ℝP⁵의 mod 2 generator t∈H¹에서 t⁶의 값은?",["0","degree 6의 비영 생성원","1"],"ring은 F₂[t]/(t⁶)이다."],
    ["sphere-degree",3,"degree −4인 f:S²→S²의 H²(−;ℤ) pullback은 몇 배 사상인가?",["integer","-4"],"degree를 곱한다."]
  ]);
  topic("at.cellular",[
    ["cellular",1,"CW 복합체의 cellular chain group Cₙ(X;ℤ)는?",["n-cell들을 기저로 하는 자유 아벨군","항상 ℤ","항상 유한 아벨군"],"Cₙ=Hₙ(Xⁿ,Xⁿ⁻¹;ℤ)이다."],
    ["euler",2,"유한 CW 복합체의 0,1,2-cell 수가 각각 2,5,3이고 고차 cell은 없다. Euler characteristic은?",["integer","0"],"교대합 2−5+3=0이다."],
    ["moore",3,"S²에 degree 4 사상으로 3-cell을 붙인 공간의 비영 reduced integral homology는?",["차수 2에서 ℤ/4ℤ","차수 3에서 ℤ/4ℤ","차수 2에서 ℤ"],"cellular differential ∂₃:ℤ→ℤ는 4배 사상이다."],
    ["wedge",2,"S²∨S³의 비영 정수계수 호몰로지 차수 집합은?",["integer-set","{0,2,3}"],"각 구면의 reduced homology를 직합하고 H₀=ℤ이다."],
    ["graph",2,"연결된 유한 그래프에서 꼭짓점 8개, 변 13개일 때 H₁의 자유 랭크는?",["integer","6"],"χ=8−13=−5=1−rank H₁이다."],
    ["rp-boundary",3,"표준 CW 구조 ℝP⁴에서 정수계수 cellular differential ∂₄의 절댓값은?",["integer","2"],"실사영공간의 cellular differential은 짝수 차수에서 2배, 홀수 차수에서 0이다."],
    ["pair",2,"H₂(D²,S¹;ℤ)는?",["ℤ","0","ℤ/2ℤ"],"pair의 long exact sequence에서 H₂(D²,S¹)≅H₁(S¹)이다."],
    ["torsion",3,"한 0-cell, 한 1-cell, 그리고 degree 6으로 부착한 한 2-cell을 가진 CW 복합체에서 H₀,H₁,H₂의 자유 랭크를 순서대로 입력하라.",["integer-vector","(1,0,0)"],"H₀=ℤ, H₁=ℤ/6ℤ, H₂=0이다."],
    ["vanish",1,"d차원 CW 복합체에서 n>d일 때 n차 정수 계수 호몰로지 군은?",["0","항상 ℤ","항상 ℤ/2ℤ"],"n차 셀이 없으므로 n차 세포 사슬군이 0이다."],
    ["cp",2,"ℂP²의 표준 CW 구조에서 cell이 있는 차수들의 집합은?",["integer-set","{0,2,4}"],"복소사영공간은 각 짝수 차수에 cell 하나씩을 가진다."],
    ["rp5",3,"표준 CW structure ℝP⁵의 정수계수 cellular differential ∂₅의 절댓값은?",["integer","0"],"홀수 차수 differential은 0이다."],
    ["cells3",2,"ℂP³의 표준 CW structure에서 cell 총 개수는?",["integer","4"],"차수 0,2,4,6에 하나씩이다."],
    ["moore2",3,"S³에 degree 9 map으로 4-cell을 붙인 공간의 H₃(−;ℤ)의 위수는?",["integer","9"],"cellular differential이 9배이다."],
    ["chi",2,"finite CW complex의 cell counts가 c₀=1,c₁=2,c₂=4,c₃=1이고 나머지 0이면 χ는?",["integer","2"],"1−2+4−1=2이다."],
    ["bouquet",2,"한 vertex와 5개의 loop edges로 된 CW complex의 H₁ 자유 랭크는?",["integer","5"],"모든 loop의 boundary는 0이다."]
  ]);
  const maps=[
    ['df',10,['module.basic']],['df',12,['module.pid']],['df',17,['ha.exact','ha.derived']],['hunger',4,['module.basic']],['lang',3,['module.basic']],['lang',20,['ha.exact','ha.derived']],['grillet',8,['module.basic']],['grillet',10,['ha.derived']],['grillet',12,['ha.derived']],['aluffi',3,['module.basic','ring.ideal']],['aluffi',9,['ha.exact','ha.derived']],['fraleigh',44,['ha.exact']],
    ['weibel',1,['ha.exact']],['weibel',2,['ha.derived']],['weibel',3,['ha.derived']],['rotman-ha',6,['ha.exact']],['rotman-ha',7,['ha.derived']],['vermani',1,['module.basic']],['vermani',3,['ha.derived']],['vermani',4,['ha.exact']],['vermani',5,['ha.derived']],['vermani',6,['ha.derived']],['hs',1,['module.basic']],['hs',4,['ha.derived']],['cartan-eilenberg',1,['module.basic']],['cartan-eilenberg',4,['ha.exact']],['cartan-eilenberg',5,['ha.derived']],['cartan-eilenberg',6,['ha.derived']],['munk-at',7,['ha.exact','ha.derived']],['dieck',11,['ha.exact','ha.derived']],['may',12,['ha.exact']],['may',17,['ha.derived']],
    ['conway',3,['cx.holomorphic']],['conway',4,['cx.cauchy']],['conway',5,['cx.singularity']],['ahlfors',2,['cx.holomorphic']],['ahlfors',4,['cx.cauchy','cx.singularity']],['ahlfors',5,['cx.singularity']],['ahlfors',6,['cx.mapping']],
    ['stein-c',2,['cx.cauchy','cx.holomorphic']],['stein-c',3,['cx.singularity']],['stein-c',8,['cx.mapping']],['cartan-af',2,['cx.holomorphic','cx.cauchy']],['cartan-af',3,['cx.singularity']],['freitag1',1,['cx.holomorphic']],['freitag1',2,['cx.cauchy']],['freitag1',3,['cx.singularity']],['lang-ca',1,['cx.holomorphic']],['lang-ca',3,['cx.cauchy']],['lang-ca',4,['cx.cauchy']],['lang-ca',5,['cx.cauchy']],['lang-ca',6,['cx.singularity']],['lang-ca',7,['cx.mapping']],['lang-ca',10,['cx.mapping']],
    ['brown-churchill',2,['cx.holomorphic']],['brown-churchill',4,['cx.cauchy']],['brown-churchill',6,['cx.singularity']],['brown-churchill',7,['cx.singularity']],['brown-churchill',9,['cx.mapping']],['gamelin',2,['cx.holomorphic']],['gamelin',4,['cx.cauchy']],['gamelin',6,['cx.singularity']],['gamelin',7,['cx.singularity']],['gamelin',11,['cx.mapping']],['marshall',2,['cx.holomorphic']],['marshall',5,['cx.cauchy']],['marshall',9,['cx.singularity']],['narasimhan',1,['cx.holomorphic','cx.cauchy']],['narasimhan',3,['cx.singularity']],['narasimhan',7,['cx.mapping']]
  ];
  maps.push(["hatcher",3,["at.cohomology"]],["munk-at",5,["at.cohomology"]],["dieck",17,["at.cohomology"]],["massey",12,["at.cohomology"]],["massey",9,["at.cellular"]],["dieck",12,["at.cellular"]],["may",13,["at.cellular"]],["bredon",5,["at.cohomology"]],["rotman",12,["at.cohomology"]]);
  for(const [b,n,t] of maps)assignTopics(b,n,t);
})();
