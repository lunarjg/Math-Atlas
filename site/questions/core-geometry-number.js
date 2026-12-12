// Original number theory, differential topology and finite group representation questions.
'use strict';
(() => {
  const {registerTopic,assignTopics}=MA.challenge;
  const topic=(id,rows)=>registerTopic(id,rows.map(([slug,difficulty,prompt,answers,why])=>({id:id+'.'+slug,difficulty,language:'ko',prompt,why,...(answers.length===2?{written:{type:answers[0],expected:answers[1]}}:{choices:answers,answerIndex:0})})));
  topic("nt.divisibility",[
    ["bezout",1,"정수 a,b가 동시에 0이 아닐 때 gcd(a,b)=d이면?",["d=ax+by인 정수 x,y가 존재한다","d=ab이다","d=a+b이다"],"Bézout 항등식이다."],
    ["euclid",2,"gcd(252,198)을 입력하라.",["integer","18"],"252=198+54, 198=3·54+36, 54=36+18이다."],
    ["lemma",2,"소수 p가 정수 ab를 나누면?",["p∣a 또는 p∣b","p∣a와 p∣b 모두","p∣a+b 항상"],"Euclid 보조정리이다."],
    ["linear",3,"14x+21y=10에 정수해가 존재하는가?",["존재하지 않는다","유일하게 존재한다","무한히 많다"],"gcd(14,21)=7이 10을 나누지 않는다."],
    ["lcm",2,"양의 정수 a,b의 gcd가 6이고 lcm이 180이면 ab는?",["integer","1080"],"gcd(a,b)lcm(a,b)=ab이다."],
    ["valuation",3,"100!의 소인수 5의 지수를 입력하라.",["integer","24"],"Legendre 공식으로 ⌊100/5⌋+⌊100/25⌋=24이다."],
    ["prime",2,"소수 p>3에 대해 가능한 mod 6 나머지의 집합은?",["integer-set","{1,5}"],"2와 3의 배수인 나머지 0,2,3,4를 제외한다."],
    ["unique",1,"정수 n>1의 소인수분해에 관한 산술의 기본정리는?",["인수의 순서를 제외하면 유일하다","모든 소인수는 서로 달라야 한다","모든 지수는 1이다"],"존재성과 유일성을 보장한다."]
  ]);
  topic("nt.congruence",[
    ["inverse",2,"mod 17에서 5의 곱셈 역원의 최소 비음 대표는?",["integer","7"],"5·7=35≡1 mod 17이다."],
    ["linear",3,"0≤x<12인 정수 중 8x≡4 (mod 12)의 해 집합은?",["integer-set","{2,5,8,11}"],"2x≡1 mod 3이므로 x≡2 mod 3이다."],
    ["crt",2,"x≡2 (mod 3), x≡3 (mod 5)를 만족하는 최소 비음 정수는?",["integer","8"],"8은 두 합동을 만족하며 mod 15에서 유일하다."],
    ["exist",2,"ax≡b (mod n), n>0의 정수해 존재 조건은?",["gcd(a,n)∣b","n∣a 항상","gcd(a,b)=1 항상"],"ax+ny=b인 정수해의 존재 조건이다."],
    ["cancel",3,"6x≡6y (mod 15)이면 반드시?",["x≡y (mod 5)","x≡y (mod 15)","x≡y (mod 2)"],"5∣2(x−y)이므로 5∣x−y이다."],
    ["square",2,"0≤x<8에서 x²≡1 (mod 8)의 해 집합은?",["integer-set","{1,3,5,7}"],"홀수의 제곱은 mod 8에서 1이고 짝수의 제곱은 0 또는 4이다."],
    ["noncoprime",3,"x≡1 (mod 6), x≡3 (mod 4)의 최소 비음 해는?",["integer","7"],"mod 2에서 일치하고 7이 해이며 mod 12에서 유일하다."],
    ["units",2,"ℤ/nℤ (n≥2)에서 [a]가 가역일 필요충분조건은?",["gcd(a,n)=1","a가 소수이다","a가 n의 약수이다"],"Bézout 항등식이 역원을 제공한다."],
    ["crt3",3,"x≡1 mod 2,x≡2 mod 3,x≡3 mod 5인 최소 비음 정수는?",["integer","23"],"x≡8 mod 15이고 홀수인 최소 대표는 23이다."],
    ["none",2,"6x≡5 mod 9의 서로 다른 mod 9 해 개수는?",["integer","0"],"gcd(6,9)=3이 5를 나누지 않는다."],
    ["order",2,"2의 mod 9 곱셈 위수는?",["integer","6"],"2³≡−1,2⁶≡1이다."],
    ["inverse2",2,"mod 26에서 7의 곱셈 역원의 최소 비음 대표는?",["integer","15"],"7·15≡1이다."],
    ["square3",3,"0≤x<15에서 x²≡1 mod 15인 정수들의 집합은?",["integer-set","{1,4,11,14}"],"mod 3,5의 ±1을 CRT로 결합한다."]
  ]);
  topic("nt.fermat",[
    ["theorem",1,"소수 p와 p∤a인 정수 a에 대해 Fermat 소정리는?",["a^(p−1)≡1 (mod p)","a^p≡1 (mod p) 항상","a^(p−1)≡0 (mod p)"],"Fₚ의 곱셈군 위수 p−1에 Lagrange 정리를 적용한다."],
    ["power",2,"2¹⁰⁰의 mod 7 최소 비음 나머지는?",["integer","2"],"2³≡1이며 100≡1 mod 3이다."],
    ["wilson",2,"10!의 mod 11 최소 비음 나머지는?",["integer","10"],"Wilson 정리에 의해 10!≡−1 mod 11이다."],
    ["converse",3,"2^(n−1)≡1 (mod n), n>2이면 n은 반드시 소수인가?",["아니다: n=341이 반례이다","그렇다","짝수일 때만 그렇다"],"341=11·31이고 2¹⁰−1=3·341이다."],
    ["all",2,"소수 p와 임의의 정수 a에 대해 항상 성립하는 합동식은?",["a^p≡a (mod p)","a^(p−1)≡1 (mod p) 항상","a^p≡0 (mod p) 항상"],"p∣a인 경우도 포함하는 Fermat 소정리이다."],
    ["inverse",2,"p∤a인 a의 mod p 역원으로 사용할 수 있는 것은?",["a^(p−2)","a^p 항상","a^(p−1) 항상"],"a·a^(p−2)≡1이다."],
    ["order",3,"mod 13에서 가역원 a의 곱셈 위수로 불가능한 것은?",["5","4","6"],"위수는 12의 약수이다."],
    ["self",2,"소수 p>2일 때 Fₚ의 단위원 중 자기 자신의 역원인 것은?",["1과 −1","1만","모든 단위원"],"x²=1은 (x−1)(x+1)=0과 동치이다."]
  ]);
  topic("nt.functions",[
    ["phi",2,"Euler totient φ(72)는?",["integer","24"],"72=2³·3²이고 72(1−1/2)(1−1/3)=24이다."],
    ["mobius",2,"Möbius 함수 μ(30)의 값은?",["integer","-1"],"30은 서로 다른 세 소수의 곱이다."],
    ["mobius-zero",2,"Möbius 함수 μ(12)의 값은?",["integer","0"],"12는 2²의 배수이다."],
    ["divisors",2,"360의 양의 약수 개수는?",["integer","24"],"360=2³·3²·5이므로 (3+1)(2+1)(1+1)=24이다."],
    ["sigma",2,"28의 양의 약수의 합은?",["integer","56"],"(1+2+4)(1+7)=56이다."],
    ["multiplicative",3,"산술함수 f가 multiplicative라는 조건은?",["f(1)=1이고 gcd(m,n)=1이면 f(mn)=f(m)f(n)","모든 m,n에서 f(m+n)=f(m)+f(n)","모든 n에서 f(n)=1"],"서로소인 인수에 대해 곱셈성을 요구한다."],
    ["sumphi",3,"Σ_(d∣18) φ(d)의 값은?",["integer","18"],"C₁₈의 원소들을 위수별로 분류하면 된다."],
    ["euler",2,"n≥2, gcd(a,n)=1일 때 Euler 정리는?",["a^φ(n)≡1 (mod n)","a^n≡1 (mod n) 항상","a^φ(n)≡0 (mod n)"],"단위원군의 위수는 φ(n)이다."],
    ["phi-primepower",2,"φ(125)의 값은?",["integer","100"],"125−25=100이다."],
    ["dirichlet",3,"Dirichlet convolution (μ*1)(n)의 값은 n>1에서?",["integer","0"],"Möbius inversion identity이다."],
    ["divisor-sum",2,"소수 p=3에서 σ(3⁴)의 값은?",["integer","121"],"1+3+9+27+81=121이다."],
    ["tau",2,"양의 완전제곱수의 양의 약수 개수는 항상?",["홀수","짝수","소수"],"√n만 짝이 없다."],
    ["mobius-inv",3,"F(n)=Σ_(d∣n)f(d)일 때 Möbius inversion 식은?",["f(n)=Σ_(d∣n)μ(d)F(n/d)","f(n)=Σ_(d∣n)F(d) 항상","f(n)=μ(n)F(n) 항상"],"μ*1=ε이다."]
  ]);
  topic("nt.quadratic",[
    ["residue",2,"mod 7의 비영 이차잉여 집합은?",["integer-set","{1,2,4}"],"1²,2²,3²의 나머지가 1,4,2이다."],
    ["legendre",2,"Legendre symbol (−1/7)의 값은?",["integer","-1"],"(−1/p)=(−1)^((p−1)/2)이다."],
    ["two",2,"Legendre symbol (2/17)의 값은?",["integer","1"],"17≡1 mod 8이다."],
    ["criterion",2,"홀수 소수 p와 p∤a에 대한 Euler criterion은?",["a^((p−1)/2)≡(a/p) (mod p)","a^p≡(a/p) (mod p)","a^(p−1)≡(a/p) (mod p)"],"Fₚ×의 순환군 구조로 증명한다."],
    ["reciprocity",3,"서로 다른 홀수 소수 p,q가 모두 3 mod 4이면 (p/q)(q/p)는?",["integer","-1"],"이차상호법칙의 부호 지수가 홀수이다."],
    ["roots",2,"홀수 소수 p에서 비영 이차잉여 a에 대한 x²=a의 Fₚ 내 해 개수는?",["integer","2"],"한 해 x와 −x가 서로 다르고 이차식은 최대 두 근을 가진다."],
    ["three",3,"Legendre symbol (3/11)은?",["integer","1"],"5²≡3 mod 11이다."],
    ["count",2,"Fₚ× (p는 홀수 소수)에서 제곱 원소 개수는?",["(p−1)/2","p−1","p/2"],"제곱 준동형의 핵이 {±1}이다."]
  ]);
  topic("dt.smooth",[
    ["chart",1,"경계 없는 n차원 smooth manifold의 좌표 chart의 상은?",["ℝⁿ의 열린집합","항상 ℝⁿ 전체","유한집합"],"locally Euclidean 조건이다."],
    ["transition",2,"smooth atlas의 두 chart가 겹칠 때 전이함수에 필요한 조건은?",["smooth하다","반드시 선형이다","항등함수이다"],"양방향 좌표 전이함수가 smooth해야 한다."],
    ["tangent",2,"n차원 smooth manifold의 점 p에서 dim TₚM은?",["n","2n","n²"],"n개의 좌표방향이 기저를 이룬다."],
    ["product",2,"3차원과 4차원 다양체의 곱의 차원은?",["integer","7"],"곱 chart의 차원은 합이다."],
    ["sphere",2,"단위구 S⁴의 다양체 차원은?",["integer","4"],"ℝ⁵에서 ‖x‖²=1의 regular level set이다."],
    ["rank",3,"smooth f:Mᵐ→Nⁿ가 immersion이면 각 점에서?",["rank df=m","rank df=n 항상","df=0"],"immersion은 미분의 단사성을 뜻한다."],
    ["submersion",3,"경계 없는 M⁵,N² 사이 smooth f에서 y가 정칙값이고 f⁻¹(y)가 비어 있지 않으면 그 차원은?",["integer","3"],"regular level set theorem으로 5−2=3이다."],
    ["chain",2,"smooth f:M→N, g:N→P의 합성에 대한 미분은?",["d(g∘f)ₚ=dg_f(p)∘dfₚ","d(g∘f)ₚ=dfₚ+dgₚ","d(g∘f)ₚ=0 항상"],"좌표의 chain rule이다."]
  ]);
  topic("dt.forms",[
    ["degree",1,"p-form α와 q-form β의 wedge product의 차수는?",["p+q","pq","p−q"],"외대수의 곱은 차수를 더한다."],
    ["swap",2,"1-form α,β에 대해?",["α∧β=−β∧α","α∧β=β∧α 항상","α∧β=0 항상"],"graded commutativity이다."],
    ["d2",1,"exterior derivative를 두 번 적용하면?",["d²=0","d²=id","d²=d 항상"],"혼합편미분 교환과 wedge의 반대칭성 때문이다."],
    ["compute",2,"ℝ²에서 α=x²dy이면 dα는?",["2x dx∧dy","x² dx∧dy","0"],"d(x²dy)=d(x²)∧dy이다."],
    ["leibniz",3,"p-form α와 form β에 대한 graded Leibniz 법칙은?",["d(α∧β)=dα∧β+(−1)^p α∧dβ","d(α∧β)=dα∧dβ","d(α∧β)=dα∧β+α∧dβ 항상"],"d는 차수 1의 graded derivation이다."],
    ["closed",2,"exact differential form은 반드시?",["closed이다","항상 영 form이다","반드시 0-form이다"],"d²=0이다."],
    ["pullback",2,"smooth f의 pullback과 exterior derivative의 관계는?",["d(f*α)=f*(dα)","d(f*α)=−f*(dα) 항상","f*는 d와 무관하다"],"외미분은 pullback과 commute한다."],
    ["dim",3,"5차원 다양체의 한 점에서 alternating 2-covector 공간의 차원은?",["integer","10"],"binomial(5,2)=10이다."]
  ]);
  topic("dt.derham",[
    ["definition",1,"Hᵏ_dR(M)의 정의는?",["closed k-form 공간을 exact k-form 공간으로 나눈 몫","모든 k-form 공간","exact form을 closed form으로 나눈 몫"],"d²=0이므로 몫이 정의된다."],
    ["zero",2,"공집합이 아닌 연결 smooth manifold M에서 dim H⁰_dR(M)은?",["integer","1"],"닫힌 0-form은 국소 상수이며 연결성으로 상수이다."],
    ["poincare",2,"별모양 열린집합 U⊆ℝⁿ에서 양의 차수 closed form은?",["exact이다","반드시 0이다","반드시 상수계수이다"],"Poincaré lemma이다."],
    ["circle",2,"S¹의 H¹_dR의 실수 차원은?",["integer","1"],"de Rham 정리에 의해 H¹(S¹;ℝ)≅ℝ이다."],
    ["stokes",3,"경계가 있을 수 있는 콤팩트 유향 n차원 다양체 M과 그 위의 (n−1)차 미분형식 α에 대해 스토크스 정리는 어떤 등식을 주는가?",["∫_M dα=∫_∂M α","∫_M dα=0 항상","∫_M α=∫_∂M dα"],"경계에는 바깥쪽 법선 벡터를 먼저 놓아 유도한 방향을 사용한다."],
    ["closed-manifold",3,"경계 없는 compact oriented n-manifold 위 exact n-form의 적분은?",["integer","0"],"Stokes 정리에서 경계가 비어 있다."],
    ["torus",2,"T²의 de Rham cohomology 차원을 0,1,2차 순으로 입력하라.",["integer-vector","(1,2,1)"],"실수계수 특이 코호몰로지와 일치한다."],
    ["homotopy",3,"smooth homotopic인 smooth maps가 de Rham cohomology에 유도하는 사상은?",["서로 같다","반드시 영사상이다","반드시 서로 역함수이다"],"homotopy invariance이다."]
  ]);
  topic("dt.bundle",[
    ["local",1,"랭크 r인 real vector bundle E→B의 local trivialization은?",["π⁻¹(U)≅U×ℝʳ이며 fiberwise linear이다","E가 반드시 B×ℝʳ이다","각 fiber가 원이다"],"국소 곱 구조와 fiber별 선형구조를 보존한다."],
    ["sum",2,"랭크 3과 4인 같은 기저 위 vector bundles의 Whitney sum 랭크는?",["integer","7"],"fiberwise direct sum의 차원은 합이다."],
    ["tensor",2,"랭크 2와 5인 같은 기저 위 vector bundles의 tensor product 랭크는?",["integer","10"],"fiberwise tensor product의 차원은 곱이다."],
    ["section",1,"연속사상 s:B→E가 벡터다발 π:E→B의 단면이 되기 위한 등식은?",["π∘s=id_B","항상 s∘π=id_E","s는 항상 영단면이다"],"각 b∈B에 대해 s(b)는 b 위의 올에 속하므로 π(s(b))=b이다."],
    ["line",3,"real 또는 complex line bundle에 nowhere-zero section이 존재하면?",["trivial bundle이다","반드시 nontrivial이다","base가 반드시 contractible이다"],"section이 모든 1차원 fiber의 기저를 준다."],
    ["pull",2,"랭크 6인 vector bundle을 연속함수로 pull back하면 랭크는?",["integer","6"],"각 pullback fiber는 원래 fiber와 동형이다."],
    ["mobius",2,"Möbius line bundle over S¹에 대해?",["nontrivial real line bundle이다","trivial real line bundle이다","복소 랭크 2 bundle이다"],"한 바퀴 돌면 fiber 방향이 뒤집힌다."],
    ["tautological",3,"ℝPⁿ의 tautological real line bundle의 [ℓ] 위 fiber는?",["ℓ 자체","ℝⁿ⁺¹ 전체","ℓ의 직교여공간"],"기저점은 ℝⁿ⁺¹의 한 직선을 나타낸다."]
  ]);
  topic("dt.sw",[
    ["w0",1,"real vector bundle E의 w₀(E)는?",["코호몰로지 환의 단위원","항상 0","w₁(E)와 같다"],"total Stiefel–Whitney class의 상수항은 1이다."],
    ["degree",2,"랭크 3 실수 bundle E에서 반드시 0인 class는?",["w₄(E)","w₁(E)","w₂(E)"],"i>rank E이면 wᵢ(E)=0이다."],
    ["whitney",2,"같은 기저 위의 실수 벡터다발 E, F의 Whitney 합에 대한 전체 Stiefel–Whitney 특성류 공식은?",["w(E⊕F)=w(E)w(F)","w(E⊕F)=w(E)+w(F)","w(E⊕F)=w(E)w(F)+1"],"Whitney 곱 공식에 따라 직합의 전체 특성류는 각 다발의 전체 특성류의 컵곱이다."],
    ["orient",2,"CW 복합체 위의 실수 벡터다발 E에 방향을 줄 수 있는 필요충분조건은?",["w₁(E)=0","w₂(E)=0","w₀(E)=0"],"첫 번째 Stiefel–Whitney 특성류는 다발의 방향을 일관되게 정하는 데 대한 장애를 나타낸다."],
    ["trivial",2,"trivial 실수 bundle의 양의 차수 Stiefel–Whitney class는?",["모두 0","모두 1","모두 비영"],"점 위 bundle의 pullback이다."],
    ["section",3,"paracompact Hausdorff 기저 위 랭크 r>0 실수 bundle이 nowhere-zero section을 가지면?",["wᵣ(E)=0","w₁(E)≠0 반드시","wᵣ(E)≠0 반드시"],"trivial line summand를 분리하고 Whitney 공식과 랭크 조건을 사용한다."],
    ["rp",3,"ℝP²의 tautological real line bundle γ의 w₁은?",["H¹(ℝP²;F₂)의 비영 생성원","0","H²(ℝP²;F₂)의 생성원"],"표준 차수 1 생성원이다."],
    ["sum2",3,"같은 base space 위 real bundles E,F에서 w(E)=1+a, w(F)=1+b (a,b는 차수 1)일 때 w₂(E⊕F)는?",["a∪b","a+b","0 항상"],"곱 (1+a)(1+b)의 차수 2 성분이다."],
    ["rpsum",3,"ℝP²의 tautological real line γ 두 개를 Whitney sum하면 w₂(γ⊕γ)는?",["t² (t=w₁(γ))","0","t"],"(1+t)²=1+t² over F₂이다."],
    ["natural",2,"continuous f:B′→B와 real vector bundle E→B에 대해 wᵢ(f*E)는?",["f*wᵢ(E)","wᵢ(E)와 무관","항상 0"],"naturality이다."],
    ["stable",3,"E⊕ε^k가 trivial이면 E의 positive-degree Stiefel–Whitney classes는?",["모두 0","모두 nonzero","w₁만 반드시 nonzero"],"w(ε^k)=1이다."],
    ["rp-tangent",3,"ℝP³의 tangent bundle의 total Stiefel–Whitney class는?",["1","1+t","1+t²"],"TℝP³⊕ε¹≅4γ이고 (1+t)^4=1+t⁴=1이다."],
    ["mobius",2,"Möbius line bundle의 w₁을 S¹의 mod 2 fundamental class와 pairing한 값은?",["integer","1"],"nonorientable line bundle이다."]
  ]);
  topic("dt.euler",[
    ["degree",1,"랭크 r인 oriented real vector bundle의 Euler class의 정수계수 cohomological degree는?",["r","2r","0 항상"],"Thom class의 zero-section pullback이다."],
    ["nonzero",2,"oriented real bundle의 Euler class가 비영이면?",["nowhere-zero section이 존재하지 않는다","반드시 trivial이다","base가 반드시 단일연결이다"],"nowhere-zero section은 Euler class의 소멸을 함의한다."],
    ["sphere",2,"표준 orientation S²에서 e(TS²)의 Euler number는?",["integer","2"],"Euler characteristic과 같다."],
    ["torus",2,"T²의 tangent bundle의 Euler number는?",["integer","0"],"χ(T²)=0이다."],
    ["genus",2,"닫힌 연결 가향 genus 4 곡면의 tangent bundle Euler number는?",["integer","-6"],"Poincaré–Hopf와 χ=2−2g를 적용한다."],
    ["mod2",3,"oriented rank r real bundle의 Euler class의 mod 2 환원은?",["wᵣ(E)","w₁(E) 항상","w₀(E)"],"정수 Thom class를 mod 2로 환원한다."],
    ["thom",3,"oriented rank r real vector bundle의 Thom isomorphism이 올리는 degree는?",["r","−r","2r"],"Thom class와 cup product를 취한다."],
    ["sum",3,"같은 기저 위 oriented bundles E,F의 직합에 product orientation을 주면?",["e(E⊕F)=e(E)∪e(F)","e(E⊕F)=e(E)+e(F) 항상","e(E⊕F)=0 항상"],"Thom class의 곱 공식과 zero-section pullback이다."],
    ["sphere4",2,"S⁴의 tangent bundle Euler number는? base와 bundle에 일치하는 orientation을 준다.",["integer","2"],"χ(S⁴)=2이다."],
    ["odd",3,"oriented odd-rank real vector bundle E의 Euler class e에 대해 항상 성립하는 식은?",["2e=0","e=1","e가 반드시 비영"],"fiberwise −id가 orientation을 뒤집어 e=−e이다."],
    ["section-e",2,"oriented real positive-rank bundle이 nowhere-zero section을 가지면 Euler class는?",["0","항상 비영","항상 unit"],"zero section을 nonzero section으로 homotope한다."],
    ["orientreverse",3,"oriented bundle의 fiber orientation을 뒤집으면 Euler class는?",["−e","항상 부호 불변","항상 0"],"Thom class의 부호가 바뀐다."],
    ["trivial",1,"trivial oriented real positive-rank bundle의 Euler class는?",["0","1","항상 비영"],"constant nonzero section이 존재한다."]
  ]);
  topic("dt.chern",[
    ["degree",1,"complex bundle E의 cₖ(E)의 정수계수 cohomological degree는?",["2k","k","k²"],"Chern class는 짝수 차수에 속한다."],
    ["rank",2,"복소 랭크 2 bundle에서 반드시 0인 것은?",["c₃(E)","c₁(E)","c₂(E)"],"k>rank E이면 소멸한다."],
    ["whitney",2,"total Chern class의 Whitney sum 공식은?",["c(E⊕F)=c(E)c(F)","c(E⊕F)=c(E)+c(F)","c(E⊕F)=c(E)−c(F)"],"Chern class의 곱 공식이다."],
    ["dual",2,"complex line bundle L의 dual에 대해 c₁(L*)는?",["−c₁(L)","c₁(L) 항상","0 항상"],"L⊗L*가 trivial이고 첫 Chern class는 tensor product에서 가법적이다."],
    ["tensor",3,"complex line bundles L,M에 대해?",["c₁(L⊗M)=c₁(L)+c₁(M)","c₁(L⊗M)=c₁(L)c₁(M)","c₁(L⊗M)=0 항상"],"transition function의 곱에 대응하는 가법성이다."],
    ["underlying",3,"복소 랭크 r인 E의 underlying real bundle에 complex orientation을 주면 Euler class는?",["cᵣ(E)","c₁(E) 항상","0 항상"],"top Chern class와 Euler class의 일치이다."],
    ["mod2",3,"complex bundle E의 underlying real bundle E_ℝ에 대해?",["w₂ₖ는 cₖ의 mod 2 환원이고 홀수 차수 w는 0","w₁은 c₁과 항상 같다","모든 wᵢ가 0이다"],"line bundle에서 성립하고 splitting principle로 일반화한다."],
    ["cp",3,"ℂP¹의 tautological complex line bundle L의 c₁을 complex orientation의 fundamental class와 pairing한 값은?",["integer","-1"],"L=O(−1)이고 O(1)의 c₁이 양의 생성원이다."],
    ["sum2",3,"같은 base space 위 complex line bundles L,M에서 c₁(L)=a,c₁(M)=b이면 c₂(L⊕M)는?",["a∪b","a+b","0 항상"],"(1+a)(1+b)의 차수 4 성분이다."],
    ["cpdual",2,"ℂP¹의 O(1)의 first Chern number는? complex orientation을 사용한다.",["integer","1"],"tautological bundle의 dual이다."],
    ["stable",2,"E⊕ε^k가 trivial complex bundle이면 positive-degree Chern classes는?",["모두 0","모두 1","c₁만 반드시 nonzero"],"Whitney formula와 c(ε^k)=1이다."],
    ["dual-general",3,"complex vector bundle E의 dual에서 cᵢ(E*)는?",["(-1)^i cᵢ(E)","cᵢ(E) 항상","0 항상"],"각 Chern root의 부호를 반전한다."],
    ["tensor3",3,"ℂP¹ 위 L=O(−1)에 대해 L^⊗3의 first Chern number는?",["integer","-3"],"line tensor powers에서 첫 Chern class는 가법적이다."]
  ]);
  topic("rep.basic",[
    ["definition",1,"군 G의 체 F 위 linear representation ρ의 정의는?",["군 준동형 G→GL(V)","임의 함수 G→V","군 준동형 G→(V,+)"],"군 작용을 가역 선형사상으로 표현한다."],
    ["invariant",2,"G-representation V의 부분공간 W가 subrepresentation일 조건은?",["모든 g∈G에 대해 ρ(g)W⊆W","W=V이어야 한다","W가 반드시 1차원이다"],"군 작용이 W에 제한되어야 한다."],
    ["equivariant",2,"두 G-representations 사이 intertwiner T의 조건은?",["Tρ_V(g)=ρ_W(g)T","Tρ_V(g)=T 항상","T가 반드시 가역이다"],"equivariance는 군 작용과 commute하는 조건이다."],
    ["maschke",2,"유한군 G와 |G|가 F에서 가역인 체 F에 대해 유한 차원 G-representation은?",["완전가약이다","반드시 기약이다","반드시 1차원이다"],"Maschke 정리에서 averaging을 사용한다."],
    ["schur",3,"대수적으로 닫힌 체 위 유한 차원 기약 representation V의 equivariant endomorphism은?",["항등사상의 scalar multiple","항상 0","모두 가역"],"Schur 보조정리와 고유값 존재성을 사용한다."],
    ["abelian",2,"유한 아벨군의 복소 기약 representation의 차원은?",["integer","1"],"각 작용은 모든 작용과 commute하므로 Schur 보조정리에 의해 scalar이다."],
    ["regular",2,"위수 24인 유한군의 복소 regular representation의 차원은?",["integer","24"],"군 원소들을 기저로 한다."],
    ["quotient",3,"G-invariant W≤V에 대한 몫 V/W의 작용은?",["g·(v+W)=g·v+W로 well-defined이다","일반적으로 불가능하다","항상 자명하다"],"W의 불변성으로 대표원 선택과 무관하다."]
  ]);
  topic("rep.character",[
    ["degree",1,"유한군의 유한 차원 복소 representation V의 character χ(e)는?",["dim V","0 항상","|G| 항상"],"항등행렬의 trace이다."],
    ["sum",2,"같은 군의 유한차원 representations V,W에 대해 V⊕W의 character는?",["χ_V+χ_W","χ_Vχ_W","χ_V−χ_W"],"블록 대각행렬 trace의 합이다."],
    ["tensor",2,"같은 군과 같은 체 위 유한차원 representations V,W에 대해 V⊗W의 character는?",["χ_Vχ_W","χ_V+χ_W","0 항상"],"텐서곱 선형변환의 trace는 trace의 곱이다."],
    ["class",2,"character가 class function인 이유는?",["켤레 원소의 표현행렬이 닮음이다","모든 표현행렬이 항등행렬이다","군이 반드시 아벨군이다"],"trace는 similarity invariant이다."],
    ["ortho",3,"유한군 G의 서로 다른 복소 기약 characters의 표준 내적은?",["integer","0"],"character orthogonality이다."],
    ["sumdim",3,"위수 12인 유한군의 서로 동형이 아닌 복소 기약 representations의 차원 제곱합은?",["integer","12"],"regular representation의 각 기약 중복도는 그 차원이다."],
    ["s3",2,"S₃의 서로 동형이 아닌 복소 기약 representation의 차원을 비감소 순으로 입력하라.",["integer-vector","(1,1,2)"],"trivial, sign, 2차원 standard representation이며 제곱합은 6이다."],
    ["classcount",3,"유한군 G의 서로 동형이 아닌 복소 기약 representation 개수는?",["G의 켤레류 개수","항상 |G|","항상 1"],"기약 characters가 class functions의 정규직교기저를 이룬다."],
    ["reg",2,"위수 9인 유한군의 complex regular character가 비항등 원소에서 갖는 값은?",["integer","0"],"left multiplication에 fixed point가 없다."],
    ["dual",2,"유한군 복소 representation V의 dual character는?",["χ_V의 complex conjugate","χ_V 항상","−χ_V"],"ρ(g⁻¹)의 trace이며 unitary representation으로 볼 수 있다."],
    ["multiplicity",3,"complex representation V의 character χ와 irreducible character ψ의 inner product ⟨χ,ψ⟩는?",["ψ의 multiplicity","항상 dim V","항상 0"],"irreducible characters의 orthonormality이다."],
    ["regular-mult",2,"차원 3인 complex irreducible representation의 regular representation 내 multiplicity는?",["integer","3"],"regular character와의 inner product는 dimension이다."],
    ["abelian5",2,"위수 5인 cyclic group의 complex irreducible characters 개수는?",["integer","5"],"모든 conjugacy class가 singleton이다."]
  ]);
  topic("rep.induction",[
    ["dimension",2,"유한군 G의 부분군 H와 d차원 복소 H-representation V에 대해 dim Ind_H^G V는?",["[G:H]d","d/[G:H]","|H|d 항상"],"ℂ[G]는 right ℂ[H]-module로 rank [G:H]인 자유가군이다."],
    ["restrict",1,"G-representation V를 H≤G로 restriction하면 underlying vector space는?",["그대로 V이다","항상 차원이 [G:H]배가 된다","항상 영공간이 된다"],"작용의 정의역만 H로 제한한다."],
    ["frobenius",3,"Frobenius reciprocity에서 Hom_G(Ind_H^G U,V)는 무엇과 자연동형인가?",["Hom_H(U,Res_H^G V)","Hom_H(Res_H^G V,U) 항상","Hom_G(V,Ind_H^G U) 항상"],"induction은 restriction의 left adjoint이다."],
    ["regular",2,"자명부분군 {e}의 1차원 자명 복소 representation을 G로 induce하면?",["regular representation","항상 trivial representation","항상 sign representation"],"ℂ[G]⊗_ℂℂ≅ℂ[G]이다."],
    ["perm",2,"H의 trivial representation을 유한군 G로 induce하면?",["G/H 좌잉여류 위 permutation representation","H의 regular representation","항상 기약 representation"],"좌잉여류를 기저로 하는 자연스러운 G-작용이다."],
    ["index",2,"[G:H]=5이고 dim V=3일 때 dim Ind_H^G V는?",["integer","15"],"index와 원래 차원의 곱이다."],
    ["transitive",3,"K≤H≤G인 유한군에서 induction의 transitivity는?",["Ind_H^G(Ind_K^H U)≅Ind_K^G U","Ind_H^G(Ind_K^H U)≅U 항상","Ind_H^G(Ind_K^H U)=0 항상"],"군대수 위 tensor product의 결합성을 이용한다."],
    ["trivial",3,"유한군 G의 H≤G에 대해 Ind_H^G 1_H에서 trivial G-representation의 중복도는?",["integer","1"],"Frobenius reciprocity로 ⟨1_H,Res 1_G⟩=1이다."]
  ]);
  const maps=[
    ["burton",2,["nt.divisibility"]],
    ["niven",1,["nt.divisibility"]],
    ["apostol-ant",1,["nt.divisibility"]],
    ["ireland",1,["nt.divisibility"]],
    ["burton",4,["nt.congruence"]],
    ["niven",2,["nt.congruence"]],
    ["apostol-ant",5,["nt.congruence"]],
    ["ireland",3,["nt.congruence"]],
    ["burton",5,["nt.fermat"]],
    ["burton",6,["nt.functions"]],
    ["niven",4,["nt.functions"]],
    ["apostol-ant",2,["nt.functions"]],
    ["burton",9,["nt.quadratic"]],
    ["niven",3,["nt.quadratic"]],
    ["apostol-ant",9,["nt.quadratic"]],
    ["ireland",5,["nt.quadratic"]],
    ["milnor-tdv",1,["dt.smooth"]],
    ["hirsch",1,["dt.smooth"]],
    ["bredon",2,["dt.smooth"]],
    ["spivak",1,["dt.smooth"]],
    ["spivak",2,["dt.smooth"]],
    ["warner",1,["dt.smooth"]],
    ["kn1",1,["dt.smooth"]],
    ["lee-smooth",14,["dt.forms"]],
    ["spivak",7,["dt.forms"]],
    ["warner",2,["dt.forms"]],
    ["lee-smooth",17,["dt.derham"]],
    ["botttu",1,["dt.derham"]],
    ["warner",5,["dt.derham"]],
    ["lee-smooth",10,["dt.bundle"]],
    ["ms",2,["dt.bundle"]],
    ["ms",3,["dt.bundle"]],
    ["hirsch",4,["dt.bundle"]],
    ["hatcher-vbkt",1,["dt.bundle"]],
    ["ms",4,["dt.sw"]],
    ["ms",9,["dt.euler"]],
    ["milnor-tdv",6,["dt.euler"]],
    ["hirsch",5,["dt.euler"]],
    ["ms",14,["dt.chern"]],
    ["serre-rep",1,["rep.basic"]],
    ["steinberg",3,["rep.basic"]],
    ["etingof",4,["rep.basic"]],
    ["fh",1,["rep.basic"]],
    ["sagan",1,["rep.basic"]],
    ["webb",1,["rep.basic"]],
    ["rotman-ama",7,["rep.basic"]],
    ["serre-rep",2,["rep.character"]],
    ["steinberg",4,["rep.character"]],
    ["fh",2,["rep.character"]],
    ["webb",3,["rep.character"]],
    ["serre-rep",3,["rep.induction"]],
    ["steinberg",8,["rep.induction"]],
    ["fh",3,["rep.induction"]],
    ["hatcher-vbkt",3,["dt.sw","dt.euler","dt.chern"]],
    ["botttu",4,["dt.sw","dt.euler","dt.chern"]],
    ["may",23,["dt.sw","dt.euler","dt.chern"]],
    ["tu",5,["dt.bundle","dt.sw","dt.euler","dt.chern"]],
    ["kn2",12,["dt.sw","dt.euler","dt.chern"]]
  ];
  for(const [b,n,t] of maps)assignTopics(b,n,t);
})();
