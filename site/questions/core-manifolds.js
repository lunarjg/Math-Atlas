// Original differential geometry, Morse theory, transversality and manifold duality questions.
'use strict';
(() => {
  const {registerTopic,assignTopics}=MA.challenge;
  const topic=(id,rows)=>registerTopic(id,rows.map(([slug,difficulty,prompt,answers,why])=>({id:id+'.'+slug,difficulty,language:'ko',prompt,why,...(answers.length===2?{written:{type:answers[0],expected:answers[1]}}:{choices:answers,answerIndex:0})})));
  topic("dg.curves",[
    ["arclength",1,"regular curve γ의 arc length parameter s에 대한 속력은?",["integer","1"],"arc length parameter에서는 ‖dγ/ds‖=1이다."],
    ["circle",2,"반지름 4인 유클리드 원의 곡률은?",["rational","1/4"],"원의 곡률은 반지름의 역수이다."],
    ["straight",2,"연결 구간에서 unit-speed curve γ의 곡률이 항등적으로 0이면?",["직선 위에 놓인다","반드시 닫힌 곡선이다","반드시 원 위에 놓인다"],"γ″=0이므로 γ′는 일정하다."],
    ["length",2,"γ(t)=(3t,4t), 0≤t≤2의 길이는?",["integer","10"],"속력 5를 길이 2의 구간에서 적분한다."],
    ["torsion",3,"곡률이 양수인 평면 내 공간곡선의 torsion은?",["integer","0"],"binormal이 일정하므로 Frenet–Serret 공식에서 torsion이 0이다."],
    ["invariant",3,"regular plane curve의 unsigned curvature에 대해 옳은 것은?",["regular reparametrization으로 변하지 않는다 (대응하는 점에서)","parameter를 두 배 빠르게 하면 두 배가 된다","항상 속력과 같다"],"κ=|det(γ′,γ″)|/‖γ′‖³에서 parameter 변화의 인자가 상쇄된다."],
    ["helix",3,"γ(t)=(cos t,sin t,t)의 곡률은?",["rational","1/2"],"‖γ′×γ″‖=√2, ‖γ′‖³=2√2이므로 1/2이다."],
    ["frenet",2,"양의 곡률인 unit-speed space curve의 Frenet frame에서 T′는?",["κN","τB","κT"],"곡률은 ‖T′‖이고 N=T′/κ이다."]
  ]);
  topic("dg.curvature",[
    ["gauss",1,"ℝ³의 regular surface에서 주곡률 k₁,k₂로 표현한 Gaussian curvature는?",["k₁k₂","k₁+k₂","(k₁+k₂)/2"],"shape operator의 determinant이다."],
    ["mean",1,"평균곡률을 주곡률의 산술평균으로 정의할 때 그 공식은?",["(k₁+k₂)/2","k₁k₂","k₁−k₂"],"shape operator의 trace의 절반이다."],
    ["sphere",2,"반지름 3인 표준 구면의 Gaussian curvature는?",["rational","1/9"],"두 주곡률의 크기가 1/3이고 같은 부호이다."],
    ["cylinder",2,"유클리드 원기둥의 Gaussian curvature는?",["integer","0"],"축 방향 주곡률이 0이다."],
    ["saddle",2,"두 주곡률이 2와 −3이면 Gaussian curvature는?",["integer","-6"],"두 주곡률의 곱이다."],
    ["minimal",3,"평균곡률이 0인 ℝ³의 regular surface에서 Gaussian curvature는?",["항상 0 이하이다","항상 양수이다","항상 0이다"],"k₂=−k₁이므로 K=−k₁²이다."],
    ["egregium",3,"Gauss의 Theorema Egregium에 따르면 Gaussian curvature는?",["first fundamental form으로 결정된다","embedding에만 의존한다","normal 방향을 바꾸면 부호가 바뀐다"],"Gaussian curvature는 intrinsic invariant이다."],
    ["normal",2,"surface의 unit normal 방향을 반대로 바꾸면 Gaussian curvature와 평균곡률은?",["Gaussian curvature는 같고 평균곡률의 부호는 반대이다","둘 다 부호가 반대이다","둘 다 반드시 같다"],"shape operator의 두 고유값이 모두 부호를 바꾼다."],
    ["shape",2,"surface shape operator가 diag(−1,4)인 orthonormal basis에서 Gaussian curvature는?",["integer","-4"],"det shape operator이다."],
    ["mean-num",2,"주곡률이 3,7이면 평균곡률은?",["integer","5"],"두 주곡률의 산술평균이다."],
    ["umbilic",3,"umbilic point의 두 주곡률에 대해?",["같다","반드시 반대 부호","반드시 둘 다 0"],"shape operator가 scalar multiple of identity이다."],
    ["flat",3,"plane과 circular cylinder의 local intrinsic geometry 관계는?",["둘 다 locally Euclidean","Gaussian curvature가 서로 다름","cylinder의 Gaussian curvature는 양수"],"cylinder를 국소적으로 평면에 펼칠 수 있다."],
    ["metric-scale",3,"2차원 Riemannian metric g를 9g로 바꾸면 Gaussian curvature는 원래의 몇 배인가?",["rational","1/9"],"상수 scaling에서 sectional curvature는 역비례한다."]
  ]);
  topic("dg.metric",[
    ["positive",1,"Riemannian metric g의 각 점에서의 성질은?",["접공간 위 양의 정부호 대칭 이중선형형식","반대칭 이중선형형식","항상 퇴화한 형식"],"g는 smooth하게 변하는 내적이다."],
    ["length",2,"Riemannian metric g에서 조각별 smooth curve γ의 길이 공식은?",["∫√g(γ′,γ′)dt","∫g(γ′,γ′)dt 항상","∫g(γ,γ)dt"],"접벡터 속력의 적분으로 정의한다."],
    ["metric-scale",2,"Riemannian metric g를 4g로 바꾸면 같은 곡선의 길이는 몇 배가 되는가?",["integer","2"],"속력이 √4=2배가 된다."],
    ["connection",3,"Levi–Civita connection을 유일하게 정하는 두 성질은?",["metric compatibility와 torsion-free","flatness와 torsion-free","metric compatibility와 flatness"],"Riemannian geometry의 기본정리이다."],
    ["geodesic",2,"affine parameter를 가진 geodesic γ의 방정식은?",["∇_γ′γ′=0","γ′=0 항상","곡률 텐서가 0 항상"],"속도벡터가 곡선을 따라 parallel하다."],
    ["speed",2,"Levi–Civita connection의 geodesic에서 속력은?",["일정하다","반드시 1이다","반드시 증가한다"],"metric compatibility로 d/dt g(γ′,γ′)=2g(∇_γ′γ′,γ′)=0이다."],
    ["sphere-geo",2,"표준 round sphere의 비상수 geodesic의 궤적은?",["대원 위에 놓인다","항상 작은 위도 원이다","항상 직선이다"],"대원은 구면의 normal 방향 가속도를 가진다."],
    ["local",3,"geodesic과 길이 최소화의 관계로 옳은 것은?",["충분히 짧은 geodesic segment는 길이를 최소화한다","모든 geodesic segment는 전역 최소이다","geodesic은 절대로 길이를 최소화하지 않는다"],"normal neighborhood에서 최소화가 성립하지만 cut locus 이후에는 실패할 수 있다."]
  ]);
  topic("dg.gaussbonnet",[
    ["closed",1,"경계 없는 compact oriented surface M의 Gauss–Bonnet 정리는?",["∫_M K dA=2πχ(M)","∫_M K dA=χ(M)","∫_M K dA=0 항상"],"총 Gaussian curvature와 Euler characteristic을 연결한다."],
    ["sphere",2,"표준 구면 S²의 총 Gaussian curvature를 π로 나눈 값은?",["integer","4"],"χ(S²)=2이다."],
    ["torus",2,"임의의 Riemannian metric을 갖는 T²의 총 Gaussian curvature는?",["integer","0"],"χ(T²)=0이다."],
    ["genus",2,"닫힌 연결 가향 genus 3 곡면의 총 Gaussian curvature를 π로 나눈 값은?",["integer","-8"],"χ=2−2·3=−4이므로 2χ=−8이다."],
    ["positive",3,"경계 없는 닫힌 연결 가향 곡면에서 K>0가 모든 점에서 성립하면 genus는?",["integer","0"],"총곡률 양수이므로 χ>0, χ=2−2g에서 g=0이다."],
    ["negative",3,"경계 없는 닫힌 연결 가향 곡면이 K<0를 모든 점에서 만족하면?",["genus가 2 이상이다","genus가 반드시 1이다","genus가 반드시 0이다"],"총곡률 음수에서 χ<0이다."],
    ["flat",2,"경계 없는 닫힌 연결 가향 곡면이 K=0인 metric을 가지면 genus는?",["integer","1"],"Gauss–Bonnet으로 χ=0이다."],
    ["triangle",3,"단위 구면의 단순 geodesic triangle이 한 영역을 경계 짓고 내각이 α,β,γ이면 그 영역의 넓이는?",["α+β+γ−π","π−α−β−γ","αβγ"],"K=1이고 geodesic curvature가 0인 경계에 Gauss–Bonnet을 적용한다."]
  ]);
  topic("dt.morse",[
    ["critical",1,"smooth real-valued function f의 임계점 p의 정의는?",["dfₚ=0","f(p)=0","f가 p 근방에서 상수"],"임계점은 differential이 영인 점이다."],
    ["nondegenerate",2,"임계점 p가 nondegenerate라는 조건은?",["p에서 Hessian이 비퇴화이다","Hessian이 영행렬이다","f(p)가 반드시 0이다"],"임계점에서 Hessian은 좌표 선택과 무관한 이차형식을 준다."],
    ["index",2,"Morse 함수의 임계점에서 Hessian이 diag(−2,−1,3,4)이면 Morse index는?",["integer","2"],"음의 고유값 개수이다."],
    ["minimum",2,"n차원 다양체의 nondegenerate local minimum의 Morse index는?",["integer","0"],"Hessian이 양의 정부호이다."],
    ["maximum",2,"5차원 다양체의 nondegenerate local maximum의 Morse index는?",["integer","5"],"Hessian이 음의 정부호이다."],
    ["lemma",3,"Morse lemma에서 index λ인 nondegenerate critical point의 local normal form은?",["f(p)−x₁²−…−xλ²+x_(λ+1)²+…+xₙ²","f(p)+x₁³+…+xₙ³","f(p) 항상"],"적절한 smooth 좌표에서 정확히 이차형식으로 표현된다."],
    ["height",2,"표준 S²의 높이 함수 z의 Morse critical point 개수는?",["integer","2"],"북극과 남극이며 각각 index 2와 0이다."],
    ["euler",3,"닫힌 compact manifold의 Morse 함수에서 index 0,1,2 임계점 수가 1,4,1이고 다른 index가 없으면 Euler characteristic은?",["integer","-2"],"임계점 개수의 교대합 1−4+1이다."],
    ["torus",3,"T²에서 f(θ,φ)=cos θ+2cos φ의 critical point 수는?",["integer","4"],"sin θ=sin φ=0이다."],
    ["saddle",2,"f(x,y)=x²−y²의 원점 Morse index는?",["integer","1"],"Hessian diag(2,−2)이다."],
    ["degenerate",2,"f(x)=x⁴의 0은 nondegenerate critical point인가?",["아니다","그렇다","critical point가 아니다"],"f′(0)=f″(0)=0이다."],
    ["weakineq",3,"closed smooth manifold의 Morse 함수에서 index k 임계점 수 m_k와 rational Betti number b_k의 관계는?",["m_k≥b_k","m_k≤b_k 항상","m_k=b_k 항상"],"weak Morse inequalities이다."],
    ["handle",3,"닫힌 n차원 다양체 위의 모스 함수에서 두 정칙값 사이에 임계점이 단 하나 있고 그 지수가 λ이다. 낮은 정칙값에서 높은 정칙값으로 갈 때 하위수준집합의 호모토피 유형은 어떻게 변하는가?",["λ-cell attachment","항상 n-cell attachment","항상 변화 없음"],"모스 이론의 세포 부착 정리에 따라 임계점의 지수와 같은 차원의 세포 하나를 붙인 공간과 호모토피 동치가 된다."]
  ]);
  topic("dt.transverse",[
    ["definition",1,"smooth f:M→N이 embedded submanifold S⊆N에 transverse라는 조건은 f(p)∈S일 때?",["dfₚ(TₚM)+T_f(p)S=T_f(p)N","dfₚ=0","f(p)∉S 항상"],"두 접공간의 합이 ambient tangent space를 생성한다."],
    ["regular",2,"한 점 {y}에 대한 transversality는 무엇과 동치인가?",["y가 regular value이다","y가 critical value이다","f가 injective이다"],"점의 접공간은 0이므로 df가 각 preimage에서 전사이어야 한다."],
    ["codim",3,"경계 없는 M⁷→N⁵의 smooth f가 codimension 2 embedded submanifold S에 transverse이고 f⁻¹(S)가 비어 있지 않으면 그 차원은?",["integer","5"],"preimage theorem에 의해 codimension 2가 유지된다."],
    ["intersection",2,"ℝ³ 안에서 서로 transverse하게 만나는 두 2차원 embedded submanifold의 교집합 차원은?",["integer","1"],"dim A+dim B−dim ambient=2+2−3이다."],
    ["sard",3,"smooth map f:M→N (경계 없는 second-countable manifolds)에 대한 Sard 정리의 결론은?",["critical values는 N에서 측도 0이다 (좌표에서)","critical points는 M에서 항상 측도 0이다","critical values는 반드시 공집합이다"],"Sard 정리는 임계점의 상에 관한 정리이다."],
    ["empty",2,"f(M)∩S가 비어 있다면 f는 S에 transverse인가?",["그렇다","아니다","f가 submersion일 때만 그렇다"],"검사할 preimage 점이 없으므로 조건이 공허하게 참이다."],
    ["lowdim",3,"경계 없는 dim M=1인 다양체에서 codimension 2 submanifold S로의 transverse preimage는?",["공집합이다","항상 1차원이다","항상 두 점이다"],"preimage codimension이 2이면 음의 차원은 불가능하다."],
    ["surject",2,"submersion f:M→N은 N의 모든 embedded submanifold에 transverse인가?",["그렇다","아니다","submanifold가 한 점일 때만 그렇다"],"df가 전사이므로 접공간 합 조건이 자동이다."]
  ]);
  topic("at.duality",[
    ["pd",1,"닫힌 연결 oriented n-manifold M의 정수계수 Poincaré duality는?",["Hᵏ(M;ℤ)≅H_(n−k)(M;ℤ)","Hᵏ(M;ℤ)≅Hₖ(M;ℤ) 항상","Hᵏ(M;ℤ)=0 항상"],"fundamental class와 cap product를 취한다."],
    ["top",2,"닫힌 연결 oriented 5-manifold의 H₅(M;ℤ)는?",["ℤ","0","ℤ/2ℤ"],"H⁰(M;ℤ)≅ℤ에 Poincaré duality를 적용한다."],
    ["odd",3,"닫힌 connected oriented 3-manifold의 Euler characteristic은?",["integer","0"],"유리계수 Betti 수가 b₀=b₃, b₁=b₂이므로 교대합은 0이다."],
    ["surface",2,"닫힌 연결 가향 genus 3 곡면의 정수계수 H₁의 자유 랭크는?",["integer","6"],"b₀=b₂=1, χ=2−2g이므로 b₁=2g이다."],
    ["betti",2,"닫힌 연결 oriented 6-manifold에서 b₂=7이면 b₄는?",["integer","7"],"유리계수 Poincaré duality에 의한 대칭성이다."],
    ["mod2",2,"닫힌 연결 nonorientable n-manifold의 Hₙ(M;F₂)는?",["F₂","0 항상","ℤ"],"mod 2 계수에서는 orientation obstruction이 없다."],
    ["cap",3,"Poincaré duality에서 Hᵏ(M;ℤ)→H_(n−k)(M;ℤ)를 주는 연산은?",["fundamental class와 cap product","cup product로 degree k+n을 생성","boundary operator"],"a↦[M]∩a이다 (cap product 표기 관례에 따름)."],
    ["boundary",3,"compact connected oriented n-manifold M의 boundary가 비어 있지 않을 때 상대 fundamental class가 속하는 군은?",["Hₙ(M,∂M;ℤ)","H₀(∂M;ℤ)","H_(n+1)(M;ℤ)"],"Poincaré–Lefschetz duality에서는 상대 fundamental class를 사용한다."],
    ["intersection",3,"닫힌 연결 oriented 4-manifold에서 rational intersection form의 정의역은?",["H²(M;ℚ)×H²(M;ℚ)","H⁰×H¹","H⁴×H⁴"],"cup product 후 fundamental class pairing이다."],
    ["odd-form",3,"닫힌 oriented 6-manifold의 rational middle-dimensional intersection pairing은?",["skew-symmetric","항상 symmetric positive definite","항상 zero"],"degree 3 cup product의 부호는 −1이다."],
    ["cp2",2,"ℂP²의 complex orientation에서 intersection form의 signature는?",["integer","1"],"H² generator의 square pairing이 1이다."],
    ["euler4",3,"닫힌 연결 oriented 4-manifold에서 rational b₁=2,b₂=5이면 χ는?",["integer","3"],"1−2+5−2+1=3이다."],
    ["noncompact",3,"경계가 없는 연결된 비콤팩트 유향 n차원 다양체 M에서 푸앵카레 쌍대성에 의해 보통 호몰로지 H_(n−k)(M)에 대응하는 코호몰로지는?",["compactly supported H^k_c","항상 보통 코호몰로지 H^k","항상 축소 코호몰로지 H̃^k"],"콤팩트 지지 코호몰로지의 원소와 국소 유한 기본류의 캡곱을 취하면 보통 호몰로지의 원소를 얻는다."]
  ]);
  const maps=[
    ["pressley",2,["dg.curves"]],
    ["docarmo-cs",1,["dg.curves"]],
    ["pressley",6,["dg.curvature"]],
    ["pressley",7,["dg.curvature"]],
    ["oneill",5,["dg.curvature"]],
    ["oneill",6,["dg.curvature"]],
    ["docarmo-cs",3,["dg.curvature"]],
    ["oneill",7,["dg.metric"]],
    ["docarmo-cs",4,["dg.metric"]],
    ["pressley",11,["dg.gaussbonnet"]],
    ["lee-riem",9,["dg.gaussbonnet"]],
    ["docarmo-cs",5,["dg.gaussbonnet"]],
    ["hirsch",6,["dt.morse"]],
    ["milnor-mt",1,["dt.morse"]],
    ["hirsch",3,["dt.transverse"]],
    ["may",20,["at.duality"]],
    ["massey",14,["at.duality"]],
    ["bredon",6,["at.duality"]]
  ];
  for(const [b,n,t] of maps)assignTopics(b,n,t);
})();
