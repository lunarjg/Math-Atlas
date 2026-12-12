// Standard mathematical definitions, theorem recall, calculations and applications; provisional boss eligibility.
'use strict';
(()=>{
const banks={
  "depth.energy": [
    {
      "id": "depth.energy.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth curve γ:[a,b]→M의 energy E(γ)의 표준 정규화는?",
      "why": "속력의 제곱을 적분한다.",
      "choices": [
        "½∫_a^b |γ'|²dt",
        "∫_a^b |γ'|dt",
        "∫_a^b γ'dt"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fixed-endpoint variation의 variational field V가 만족하는 endpoint 조건은?",
      "why": "끝점을 움직이지 않는다.",
      "choices": [
        "V(a)=V(b)=0",
        "V(a)=V(b)≠0 반드시",
        "V'=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unit-speed geodesic γ의 index form on endpoint-zero fields V,W는? (R(X,Y)=[∇_X,∇_Y]−∇_[X,Y] convention)",
      "why": "energy의 second variation이다.",
      "choices": [
        "∫(⟨D_tV,D_tW⟩−⟨R(V,γ')γ',W⟩)dt",
        "∫⟨V,W⟩dt만",
        "∫⟨D_tV,W⟩dt"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "curve variation의 variation vector field는?",
      "why": "variation parameter 방향으로 미분한다.",
      "choices": [
        "∂_sγ_s(t)|_{s=0}",
        "∂_tγ_0(t)만",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fixed endpoints에서 energy의 critical curves는?",
      "why": "first variation 공식에서 acceleration이 0이다.",
      "choices": [
        "affinely parametrized geodesics",
        "모든 smooth curves",
        "항상 constant curves"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Cauchy–Schwarz로 길이 L과 energy E, 구간 길이 T의 관계는?",
      "why": "속력의 적분에 Cauchy–Schwarz를 적용한다.",
      "choices": [
        "L²≤2TE",
        "L²≥2TE 항상",
        "L=E 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "길이 6인 곡선을 시간 3 동안 constant speed로 이동할 때 energy는?",
      "why": "½·3·2²이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "depth.energy.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean curve γ(t)=(t,2t), 0≤t≤2의 energy는?",
      "why": "½∫₀²5dt=5이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "depth.energy.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "고정된 endpoints와 시간 T에서 Euclidean straight constant-speed path가 energy를 최소화하는 이유는?",
      "why": "두 부등식의 하한을 달성한다.",
      "choices": [
        "L≥endpoint distance와 L²≤2TE의 등호를 동시에 달성",
        "모든 curve의 energy가 동일",
        "acceleration이 반드시 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.energy.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean geodesic의 index form I(V,V)는 endpoint-zero field V에 대해?",
      "why": "flat curvature term이 사라진다.",
      "choices": [
        "∫|V'|²dt",
        "−∫|V|²dt",
        "항상 0"
      ],
      "answerIndex": 0
    }
  ],
  "depth.killing": [
    {
      "id": "depth.killing.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Killing vector field X의 정의적 조건은?",
      "why": "local flow가 isometry이다.",
      "choices": [
        "L_Xg=0",
        "div X=0만",
        "∇X=0 반드시"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Killing equation을 Levi-Civita connection으로 쓰면?",
      "why": "Lie derivative of metric의 대칭 부분이다.",
      "choices": [
        "g(∇_YX,Z)+g(Y,∇_ZX)=0",
        "∇_YX=Y 항상",
        "g(X,Y)=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "isometry group의 infinitesimal generators는?",
      "why": "one-parameter isometries의 미분이다.",
      "choices": [
        "Killing vector fields",
        "모든 vector fields",
        "모든 exact 1-forms"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "parallel vector field의 connection 조건은?",
      "why": "모든 방향의 covariant derivative가 0이다.",
      "choices": [
        "∇_YX=0 for every Y",
        "L_Xg≠0",
        "X=0 반드시"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "parallel field는 Killing인가?",
      "why": "Killing equation의 두 항이 0이다.",
      "choices": [
        "그렇다",
        "아니다",
        "curvature가 양수일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Killing field의 divergence는?",
      "why": "Killing equation을 trace한다.",
      "choices": [
        "0",
        "항상 1",
        "항상 |X|²"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R²의 X=−y∂x+x∂y는 어떤 flow를 생성하는가?",
      "why": "회전 ODE의 generator이다.",
      "choices": [
        "rotations",
        "translations only",
        "dilations"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R²에서 X=x∂x+y∂y는 Killing인가?",
      "why": "flow가 거리 배율을 바꾼다.",
      "choices": [
        "아니다",
        "그렇다",
        "원점에서만 정의되는 Killing field"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Killing field X와 geodesic γ에 대해 g(X,γ')는?",
      "why": "미분하면 g(∇_{γ'}X,γ')=0이다.",
      "choices": [
        "γ를 따라 일정",
        "항상 0",
        "항상 strictly increasing"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.killing.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean R³의 translation Killing field 공간 차원은?",
      "why": "constant vectors에 해당한다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    }
  ],
  "depth.ricci": [
    {
      "id": "depth.ricci.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Ricci tensor의 lower bound Ric≥(n−1)kg 의미는?",
      "why": "quadratic form inequality이다.",
      "choices": [
        "모든 tangent vector v에 대해 Ric(v,v)≥(n−1)k g(v,v)",
        "모든 sectional curvature가 k 이상이라는 정의 자체",
        "scalar curvature가 k 이상만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian volume measure의 좌표 density는?",
      "why": "metric volume density이다.",
      "choices": [
        "√det(g_ij)",
        "det(g_ij)",
        "tr(g_ij)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "geodesic ball B(p,r)의 정의는?",
      "why": "intrinsic distance로 정의한다.",
      "choices": [
        "Riemannian distance d(p,x)<r인 점들",
        "좌표 norm이 r 미만인 점들 항상",
        "exp_p(r v)만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "diameter of metric space X의 정의는?",
      "why": "거리의 supremum이다.",
      "choices": [
        "sup_{x,y∈X}d(x,y)",
        "inf_{x,y}d(x,y)",
        "모든 ball의 volume"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complete connected n-manifold에서 Ric≥(n−1)kg, k>0, n≥2이면 Bonnet–Myers의 diameter bound는?",
      "why": "positive Ricci bound가 diameter를 제어한다.",
      "choices": [
        "π/√k",
        "2πk",
        "무한"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complete manifold에서 Ric≥0이면 Bishop–Gromov의 Vol B(p,r)/r^n은?",
      "why": "Euclidean model과 volume ratio를 비교한다.",
      "choices": [
        "nonincreasing",
        "strictly increasing 항상",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "완비 연결 4차원 Riemannian manifold에서 Ric≥12g이면 Bonnet–Myers diameter bound는?",
      "why": "(n−1)k=12에서 k=4이다.",
      "choices": [
        "π/2",
        "π/4",
        "2π"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "3차원 sectional curvature가 2인 공간에서 Ric의 계수는?",
      "why": "Ric=(n−1)Kg이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "depth.ricci.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "complete connected Riemannian manifold가 uniform positive Ricci lower bound를 가지면 fundamental group은?",
      "why": "universal cover에도 Bonnet–Myers를 적용해 compactness를 얻는다.",
      "choices": [
        "finite",
        "항상 trivial",
        "항상 infinite cyclic"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.ricci.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean R³에서 Vol B(0,r)/r³는?",
      "why": "ball volume 공식이다.",
      "choices": [
        "4π/3",
        "4πr",
        "0"
      ],
      "answerIndex": 0
    }
  ],
  "depth.harmonic-map": [
    {
      "id": "depth.harmonic-map.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth map f:(M,g)→(N,h)의 Dirichlet energy density는?",
      "why": "Hilbert–Schmidt norm을 사용한다.",
      "choices": [
        "½|df|²",
        "|f|²",
        "det df 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "harmonic map의 variational 정의는?",
      "why": "compactly supported variations에 대한 first variation이 0이다.",
      "choices": [
        "Dirichlet energy의 critical map",
        "항상 energy가 0인 map",
        "모든 continuous map"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "tension field τ(f)의 표준 표현은?",
      "why": "second covariant derivative의 trace이다.",
      "choices": [
        "trace_g ∇df",
        "det df",
        "df 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "weakly conformal map의 metric 조건은?",
      "why": "각 점에서 각도를 보존하는 scale을 허용한다.",
      "choices": [
        "f*h=λg, λ≥0",
        "항상 f*h=g",
        "df가 항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "harmonic map equation의 smooth 형태는?",
      "why": "Euler–Lagrange equation이다.",
      "choices": [
        "τ(f)=0",
        "df=0 항상",
        "f가 injective"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "target이 Euclidean이면 harmonic map의 각 coordinate는?",
      "why": "tension field가 componentwise Laplacian이다.",
      "choices": [
        "harmonic function",
        "항상 constant",
        "항상 linear"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(x,y)=(x²−y²,2xy)는 Euclidean domains 사이 harmonic map인가?",
      "why": "두 coordinate의 Laplacian이 0이다.",
      "choices": [
        "그렇다",
        "아니다",
        "원점에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f:R²→R², f(x,y)=(2x,3y)의 energy density는?",
      "why": "½(4+9)이다.",
      "written": {
        "type": "rational",
        "expected": "13/2"
      }
    },
    {
      "id": "depth.harmonic-map.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "2차원 domain의 metric을 e^{2u}g로 바꾸면 Dirichlet energy는?",
      "why": "|df|²는 e^{-2u}, volume은 e^{2u}배이다.",
      "choices": [
        "불변",
        "e^{2u}배 항상",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.harmonic-map.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "constant map의 tension field는?",
      "why": "df=0이다.",
      "choices": [
        "0",
        "항상 nonzero",
        "target의 Ricci tensor"
      ],
      "answerIndex": 0
    }
  ],
  "depth.local-coeff": [
    {
      "id": "depth.local-coeff.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "path-connected locally simply connected space의 local system of abelian groups는 어떤 monodromy로 기술되는가?",
      "why": "parallel transport along loops가 fiber automorphisms를 준다.",
      "choices": [
        "π₁의 abelian-group automorphisms에 대한 representation",
        "모든 points의 임의 함수",
        "π₂의 scalar function"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "constant local system의 monodromy는?",
      "why": "모든 loop가 identity를 유도한다.",
      "choices": [
        "trivial",
        "faithful 항상",
        "surjective onto all automorphisms 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "경계가 없는 n차원 다양체 M의 점 p에서 방향 국소계의 올은 무엇인가?",
      "why": "점 p에서의 최고차 국소 호몰로지 군의 두 생성원이 두 국소 방향에 각각 대응한다.",
      "choices": [
        "H_n(M,M∖{p};Z)",
        "H₀(M;R) 항상",
        "π₁(M,p)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "group action M의 coinvariants M_G는?",
      "why": "action에 의해 달라지는 차이를 quotient한다.",
      "choices": [
        "M/⟨gm−m⟩",
        "{m:gm=m}",
        "M⊗M"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "connected CW complex의 local coefficient H₀는?",
      "why": "edge boundaries가 transport 차이를 생성한다.",
      "choices": [
        "monodromy coinvariants",
        "항상 invariants",
        "항상 Z"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "orientable connected manifold의 orientation local system은?",
      "why": "consistent local orientations가 존재한다.",
      "choices": [
        "trivializable",
        "반드시 nontrivial",
        "항상 rank zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Z에 C₂가 sign action으로 작용할 때 coinvariants는?",
      "why": "gm−m=−2m이다.",
      "choices": [
        "Z/2",
        "Z",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C₂의 비항등원이 정수 m을 −m으로 보낼 때 ℤ의 불변 부분군은?",
      "why": "불변인 정수 m은 m=−m을 만족하므로 m=0이다.",
      "choices": [
        "0",
        "ℤ/2ℤ",
        "ℤ"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "꼭짓점과 변이 하나씩인 S¹의 표준 CW 구조에서 부호 국소계 ℤ를 계수로 쓴다. 세포 경계 사상 C₁→C₀가 정수 k를 곱하는 사상일 때 k의 절댓값은?",
      "why": "모노드로미에서 항등사상을 빼면 −1−1=−2이다. 변의 방향을 바꾸면 부호만 바뀐다.",
      "choices": [
        "2",
        "0",
        "1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.local-coeff.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S¹의 sign local system Z_sign에 대한 H₁(S¹;Z_sign)은?",
      "why": "multiplication by 2의 kernel은 0이다.",
      "choices": [
        "0",
        "Z",
        "Z/2"
      ],
      "answerIndex": 0
    }
  ],
  "depth.bordism": [
    {
      "id": "depth.bordism.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed smooth n-manifolds M,N의 unoriented bordism 조건은?",
      "why": "두 manifold를 boundary로 실현한다.",
      "choices": [
        "compact smooth (n+1)-manifold W with ∂W≅M⊔N",
        "M,N이 diffeomorphic 반드시",
        "M,N의 dimensions가 다름"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "같은 차원의 닫힌 유향 다양체 M, N에 대해 유향 보디즘 군에서 [M]−[N]=0임을 보이려면 어떤 유향 다양체가 콤팩트 유향 다양체의 경계임을 보이면 되는가?",
      "why": "경계에는 바깥쪽 법선 벡터를 먼저 놓아 방향을 정한다. −[N]은 N의 방향을 뒤집어 나타낸다.",
      "choices": [
        "M⊔(−N)",
        "항상 두 방향을 그대로 둔 M⊔N",
        "M×N"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "bordism group의 addition은?",
      "why": "components를 나란히 합친다.",
      "choices": [
        "disjoint union",
        "Cartesian product alone",
        "connected sum only"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "oriented bordism에서 additive inverse of [M]은?",
      "why": "orientation reversal이다.",
      "choices": [
        "[−M]",
        "[M×M]",
        "[∅] 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed manifold M이 null-bordant라는 것은?",
      "why": "bordism class가 0이다.",
      "choices": [
        "어떤 compact manifold의 전체 boundary",
        "항상 contractible",
        "항상 sphere"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "닫힌 유향 다양체 M에 대해 M×[0,1]의 유향 경계는?",
      "why": "원기둥의 두 끝에는 서로 반대인 방향이 유도되므로 M과 자기 자신 사이의 보디즘을 얻는다.",
      "choices": [
        "M⊔(−M)",
        "항상 두 방향을 그대로 둔 M⊔M",
        "M×S¹"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S²의 oriented bordism class는?",
      "why": "D³의 boundary이다.",
      "choices": [
        "0",
        "nonzero generator always",
        "order 2"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "unoriented 0-dimensional bordism에서 세 점의 class는?",
      "why": "interval boundary가 두 점이다.",
      "choices": [
        "한 점의 class",
        "0",
        "세 점의 서로 다른 독립 class"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "CP²는 standard complex orientation으로 oriented null-bordant인가?",
      "why": "CP²의 signature는 1이고 oriented boundary의 signature는 0이다.",
      "choices": [
        "아니다",
        "그렇다",
        "orientation을 바꾸면 반드시 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bordism.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "oriented 0-manifold의 positive points 5개, negative points 2개의 signed count는?",
      "why": "5−2이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    }
  ],
  "depth.steenrod": [
    {
      "id": "depth.steenrod.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "mod 2 Steenrod square Sq^i의 degree는?",
      "why": "degree i cohomology operation이다.",
      "choices": [
        "H^n→H^{n+i}",
        "H^n→H^{n−i}",
        "H^n→H^i 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cohomology operation의 naturality는?",
      "why": "cohomology functors 사이 natural transformation이다.",
      "choices": [
        "induced pullbacks와 commute",
        "항상 모든 classes를 0으로",
        "spaces의 pointwise maps 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Steenrod algebra의 기본 생성 operations는 prime 2에서?",
      "why": "Steenrod squares의 합성과 합으로 생성한다.",
      "choices": [
        "Sq^i",
        "Chern classes만",
        "boundary maps만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Cartan formula의 Sq^k(a∪b)는?",
      "why": "product에 대한 operation을 분해한다.",
      "choices": [
        "Σ_{i+j=k}Sq^i(a)∪Sq^j(b)",
        "Sq^k(a)∪Sq^k(b) 항상",
        "Sq^k(a)+Sq^k(b)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "degree n class a의 top square Sq^n(a)는?",
      "why": "unstable top-square axiom이다.",
      "choices": [
        "a∪a",
        "a",
        "0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "degree n에서 i>n인 Sq^i(a)는?",
      "why": "instability axiom이다.",
      "choices": [
        "0",
        "a",
        "a² 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "degree 3 class에 Sq²를 적용하면 결과 degree는?",
      "why": "3+2이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "depth.steenrod.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Sq⁰는?",
      "why": "Steenrod squares의 unit이다.",
      "choices": [
        "identity operation",
        "zero operation",
        "degree 1 operation"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "RP^∞의 H*(;F₂)=F₂[x], deg x=1에서 Sq²(x²)는?",
      "why": "degree 2 class의 top square이다.",
      "choices": [
        "x⁴",
        "x²",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.steenrod.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "degree 1 class x에 대해 Sq²(x)는?",
      "why": "2>1이므로 instability이다.",
      "choices": [
        "0",
        "x³",
        "x²"
      ],
      "answerIndex": 0
    }
  ],
  "depth.bockstein": [
    {
      "id": "depth.bockstein.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "short exact coefficient sequence가 유도하는 Bockstein homomorphism은?",
      "why": "long exact sequence의 연결사상이다.",
      "choices": [
        "connecting homomorphism in cohomology",
        "cup product 자체",
        "degree-preserving identity"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "0→Z --×m→ Z→Z/m→0에서 integral Bockstein의 방향은?",
      "why": "cohomological connecting map이다.",
      "choices": [
        "H^n(X;Z/m)→H^{n+1}(X;Z)",
        "H^n(X;Z)→H^n(X;Z/m)",
        "H_n→H_{n+1} 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cochain lift로 Bockstein을 계산할 때 integral cocycle representative는?",
      "why": "reduction이 cocycle이므로 d(lift)가 m의 배수이다.",
      "choices": [
        "d of lift를 m으로 나눈 것",
        "lift 자체 항상",
        "m times original cochain"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "mod m reduction map의 cohomology degree는?",
      "why": "coefficient map은 degree를 보존한다.",
      "choices": [
        "0",
        "1",
        "−1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "법 m으로의 환원에 대응하는 정수 계수 보크슈타인 준동형의 상에 속하는 모든 원소는 어떤 조건을 만족하는가?",
      "why": "긴 완전열의 완전성에 의해 이 상은 정수 계수 코호몰로지에서 m을 곱하는 사상의 핵과 같다.",
      "choices": [
        "m배가 0",
        "항상 무한 위수를 갖는다.",
        "항상 0이다."
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "정수 계수 코호몰로지류를 법 m으로 환원한 뒤 정수 계수 보크슈타인 준동형을 적용하면 어떤 값을 얻는가?",
      "why": "긴 완전열에서 법 m으로 환원하는 사상의 상은 보크슈타인 준동형의 핵과 같다.",
      "choices": [
        "0",
        "0이 아닌 유한 위수의 원소",
        "무한 위수의 원소"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "\\(H^{n+1}(X;\\mathbb Z)\\)에 0이 아닌 유한 위수의 원소가 없으면 \\(H^n(X;\\mathbb Z/m)\\)에서 이 군으로 가는 정수 계수 보크슈타인 준동형에 대해 무엇을 알 수 있는가?",
      "why": "상의 모든 원소는 m배하면 0이 된다. 공역에서 이 조건을 만족하는 원소는 0뿐이다.",
      "choices": [
        "zero map",
        "항상 단사이다.",
        "항상 전사이다."
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "0→Z --×2→Z→Z/2→0에서 β의 image에 있는 x에 대해 2x는?",
      "why": "exactness이다.",
      "choices": [
        "0",
        "x",
        "4x≠0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "RP²의 H¹(;Z/2)=Z/2에서 H²(;Z)=Z/2로 가는 integral Bockstein은?",
      "why": "H¹(;Z)=0이고 다음 ×2 map이 zero이다.",
      "choices": [
        "isomorphism",
        "zero map",
        "image가 Z"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.bockstein.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S¹의 degree 1 mod 3 class에 대한 integral Bockstein은?",
      "why": "H²(S¹;Z)=0이다.",
      "choices": [
        "0",
        "nonzero order 3",
        "infinite order"
      ],
      "answerIndex": 0
    }
  ],
  "depth.analytic-cont": [
    {
      "id": "depth.analytic-cont.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic function germ at p의 equivalence는?",
      "why": "함수의 국소 정보를 동일시한다.",
      "choices": [
        "p의 어떤 neighborhood에서 agreement",
        "p에서 같은 값만",
        "같은 derivative 하나만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "analytic continuation of a holomorphic germ along a path의 기본 데이터는?",
      "why": "국소 analytic functions를 이어간다.",
      "choices": [
        "overlapping neighborhoods에서 서로 일치하는 holomorphic germs",
        "arbitrary continuous path values",
        "각 point에서 unrelated functions"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "monodromy phenomenon의 핵심은?",
      "why": "closed loop를 따라 branch가 바뀔 수 있다.",
      "choices": [
        "continuation이 path choice에 따라 다른 germ을 줄 수 있음",
        "모든 holomorphic map이 injective",
        "항상 single-valued continuation"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "branch of logarithm on domain의 조건은?",
      "why": "exponential의 local inverse이다.",
      "choices": [
        "holomorphic L with exp L(z)=z",
        "L'(z)=0 항상",
        "L(z)=|z|"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "connected common domain 위 두 holomorphic continuations가 nonempty open subset에서 같으면?",
      "why": "identity theorem이다.",
      "choices": [
        "connected common domain에서 같음",
        "항상 다름",
        "한 점에서만 같음"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "simply connected domain에서 초기 germ이 모든 path를 따라 analytic continuation 가능한 경우 monodromy theorem의 결론은?",
      "why": "path independence를 얻는다.",
      "choices": [
        "single-valued holomorphic continuation",
        "항상 essential singularity",
        "항상 polynomial"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C∖{0}에서 log를 원점을 한 번 양의 방향으로 도는 loop를 따라 continuation하면 증가량은?",
      "why": "∮dz/z=2πi이다.",
      "choices": [
        "2πi",
        "πi",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "sqrt z의 germ을 원점 주위 한 바퀴 continuation하면?",
      "why": "argument가 2π 증가하면 half argument가 π 증가한다.",
      "choices": [
        "부호가 바뀐다",
        "항상 그대로",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "C∖{0} 전체에 holomorphic logarithm이 존재할 수 없는 이유는?",
      "why": "log가 있으면 derivative 1/z에 primitive가 생긴다.",
      "choices": [
        "1/z의 unit-circle integral이 nonzero",
        "exp가 holomorphic이 아니어서",
        "C∖{0}이 disconnected라서"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.analytic-cont.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "sqrt z의 branch를 원점 주위 두 바퀴 continuation하면?",
      "why": "부호 반전이 두 번 일어난다.",
      "choices": [
        "원래 germ으로 돌아온다",
        "항상 부호 반대",
        "항상 pole"
      ],
      "answerIndex": 0
    }
  ],
  "depth.dolbeault": [
    {
      "id": "depth.dolbeault.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex differential form의 type (p,q)의 의미는?",
      "why": "complexified exterior forms의 bidegree이다.",
      "choices": [
        "dz 방향 p개와 dbar z 방향 q개",
        "real degree p−q",
        "모든 forms가 type (0,0)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex manifold의 ∂̄ operator의 bidegree는?",
      "why": "antiholomorphic degree를 1 올린다.",
      "choices": [
        "(0,1)",
        "(1,0)",
        "(1,1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Dolbeault cohomology H^{p,q}_{∂̄}의 정의는?",
      "why": "∂̄ complex의 cohomology이다.",
      "choices": [
        "ker ∂̄ on A^{p,q} modulo image from A^{p,q−1}",
        "모든 forms modulo all functions",
        "H_{p+q} 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth function f의 ∂̄f=0 조건은?",
      "why": "Cauchy–Riemann conditions이다.",
      "choices": [
        "holomorphicity",
        "real-valuedness",
        "constant만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex manifold에서 exterior derivative d의 decomposition은?",
      "why": "type별 components이다.",
      "choices": [
        "d=∂+∂̄",
        "d=∂−∂̄ 항상",
        "d=∂∂̄"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Dolbeault lemma의 local q>0 결론은?",
      "why": "local exactness이다.",
      "choices": [
        "∂̄-closed (p,q)-forms는 locally ∂̄-exact",
        "모든 forms가 globally exact",
        "모든 forms가 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C에서 ∂̄(bar z²)는?",
      "why": "antiholomorphic derivative를 취한다.",
      "choices": [
        "2bar z dbar z",
        "2z dz",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C에서 ∂̄(z³)는?",
      "why": "z³는 holomorphic이다.",
      "choices": [
        "0",
        "3z² dz",
        "3bar z² dbar z"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C에서 ∂̄u=dbar z의 smooth solution 하나는?",
      "why": "∂̄bar z=dbar z이다.",
      "choices": [
        "u=bar z",
        "u=z",
        "u=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.dolbeault.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "complex dimension 1에서 (0,2)-forms는?",
      "why": "antiholomorphic cotangent rank가 1이다.",
      "choices": [
        "zero",
        "항상 nonzero",
        "(1,1)-forms와 동일"
      ],
      "answerIndex": 0
    }
  ],
  "depth.serre-dual": [
    {
      "id": "depth.serre-dual.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth projective curve X over a field의 canonical bundle ω_X는?",
      "why": "smooth curve의 canonical sheaf는 relative differential 1-forms이다.",
      "choices": [
        "relative cotangent line bundle",
        "tangent bundle 항상",
        "trivial bundle 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.serre-dual.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth projective curve X에서 line bundle L의 Serre duality partner in degree 1은?",
      "why": "H¹(L)의 dual이 H⁰(ω_X⊗L⁻¹)이다.",
      "choices": [
        "ω_X⊗L⁻¹",
        "L⊕ω_X",
        "L²"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.serre-dual.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "perfect pairing of finite-dimensional vector spaces의 뜻은?",
      "why": "nondegenerate bilinear pairing이다.",
      "choices": [
        "각 공간이 pairing을 통해 다른 공간의 dual과 isomorphic",
        "항상 pairing이 zero",
        "두 공간이 같은 basis를 반드시 공유"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.serre-dual.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface의 genus g를 holomorphic 1-forms로 표현하면?",
      "why": "holomorphic differentials의 dimension이다.",
      "choices": [
        "dim_C H⁰(ω_X)=g",
        "dim H⁰(O_X)=g 항상",
        "dim H¹(ω_X)=g 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.serre-dual.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface에서 dim H¹(O_X)는?",
      "why": "Serre duality와 holomorphic 1-forms dimension이다.",
      "choices": [
        "g",
        "1 항상",
        "0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.serre-dual.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface에서 dim H¹(ω_X)는?",
      "why": "H⁰(O_X)=C의 dual이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "depth.serre-dual.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "genus 3 surface에서 h¹(O_X)는?",
      "why": "h⁰(ω_X)=3이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "depth.serre-dual.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "CP¹에서 h¹(O(−2))는?",
      "why": "ω=O(−2), dual partner O이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "depth.serre-dual.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "genus 2 surface에서 deg L=7이면 H¹(L)은?",
      "why": "deg(ω⊗L⁻¹)=2−7<0이다.",
      "choices": [
        "0",
        "항상 dimension 2",
        "항상 dimension 7"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.serre-dual.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "CP¹에서 h¹(O(−4))는?",
      "why": "dual partner O(2)의 h⁰가 3이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    }
  ],
  "depth.abel": [
    {
      "id": "depth.abel.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact Riemann surface의 Picard group은?",
      "why": "line bundle tensor product가 군연산이다.",
      "choices": [
        "holomorphic line bundles의 isomorphism classes under tensor product",
        "모든 functions under addition",
        "π₁ 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Pic⁰(X)의 표준 정의는?",
      "why": "degree map의 kernel이다.",
      "choices": [
        "degree zero holomorphic line bundles의 subgroup",
        "모든 effective divisors",
        "모든 degree one bundles"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Jacobian of genus g compact Riemann surface의 complex dimension은?",
      "why": "holomorphic 1-forms의 dual을 period lattice로 quotient한다.",
      "choices": [
        "g",
        "2g",
        "1 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface의 degree-zero divisor의 Abel–Jacobi image는 어떻게 얻는가?",
      "why": "basepoint 선택 영향이 degree zero에서 상쇄된다.",
      "choices": [
        "holomorphic differentials의 path integrals를 periods modulo 취함",
        "divisor coefficients의 sum만",
        "Gaussian curvature의 적분"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Abel theorem에 따르면 degree zero divisor D가 principal일 조건은?",
      "why": "Jacobian의 zero class에 대응한다.",
      "choices": [
        "Abel–Jacobi image가 zero",
        "D가 effective",
        "D의 support가 한 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "principal divisor의 line bundle class는?",
      "why": "meromorphic function이 divisor line bundle을 trivialize한다.",
      "choices": [
        "trivial",
        "항상 nontrivial",
        "항상 degree 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "genus 0 compact surface의 Jacobian dimension은?",
      "why": "g=0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "depth.abel.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "genus 3 Jacobian의 real dimension은?",
      "why": "complex dimension이 3이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "depth.abel.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "genus 1 surface에서 distinct points p,q에 대해 p−q가 principal일 수 있는가?",
      "why": "degree 1 meromorphic map to sphere는 genus 1과 sphere의 biholomorphism을 요구한다.",
      "choices": [
        "아니다",
        "항상 그렇다",
        "p,q가 antipodal이면 항상 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.abel.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "degree map에서 tensor product L⊗M의 degree는?",
      "why": "first Chern class가 additive이다.",
      "choices": [
        "deg L+deg M",
        "deg L·deg M",
        "항상 0"
      ],
      "answerIndex": 0
    }
  ],
  "depth.runge": [
    {
      "id": "depth.runge.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact K⊂C에서 polynomial convex hull은?",
      "why": "polynomial tests로 hull을 정한다.",
      "choices": [
        "모든 polynomials p에 대해 |p(z)|≤sup_K|p|인 점들",
        "K의 convex hull always",
        "K의 complement"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "locally uniform convergence on domain의 의미는?",
      "why": "compact-open convergence이다.",
      "choices": [
        "모든 compact subset 위 uniform convergence",
        "각 점에서만 convergence",
        "domain 전체 uniform convergence 반드시"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "rational approximation에서 allowed poles의 역할은?",
      "why": "Runge approximation의 조건이다.",
      "choices": [
        "approximants의 singularities가 허용되는 위치",
        "target function의 zeros만",
        "항상 K 내부"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic approximation on compact K가 묻는 것은?",
      "why": "uniform approximation이다.",
      "choices": [
        "K 위 sup norm 오차를 임의로 작게 하는 approximants 존재",
        "한 점에서의 exact equality만",
        "항상 derivative가 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "C∖K가 connected인 compact K에 대해 K 근방 holomorphic f의 Runge approximants로 충분한 것은?",
      "why": "complement의 bounded component가 없어 finite pole이 필요 없다.",
      "choices": [
        "polynomials",
        "항상 constants만",
        "nonholomorphic functions only"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "locally uniform limit of holomorphic functions는?",
      "why": "Weierstrass convergence theorem이다.",
      "choices": [
        "holomorphic",
        "항상 antiholomorphic",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "K=closed unit disk에서 1/(2−z)를 polynomial로 근사할 수 있는가?",
      "why": "geometric series가 K에서 uniformly convergent이다.",
      "choices": [
        "그렇다",
        "아니다",
        "pole이 K 내부라 불가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "K=unit circle의 polynomial hull은?",
      "why": "maximum modulus principle이다.",
      "choices": [
        "closed unit disk",
        "unit circle만",
        "C 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "unit circle에서 1/z를 polynomial로 uniformly approximate할 수 있는가?",
      "why": "모든 polynomial의 contour integral은 0이지만 ∮1/z=2πi이다.",
      "choices": [
        "아니다",
        "그렇다",
        "degree가 충분하면 정확히 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.runge.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "closed unit disk에서 Σ_{n=0}^N z^n/2^{n+1}의 limit는?",
      "why": "geometric sum이다.",
      "choices": [
        "1/(2−z)",
        "1/(1−z)",
        "e^z"
      ],
      "answerIndex": 0
    }
  ],
  "depth.proper": [
    {
      "id": "depth.proper.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "separated morphism of schemes X→S의 defining diagonal 조건은?",
      "why": "Hausdorff-like diagonal condition이다.",
      "choices": [
        "Δ:X→X×_S X가 closed immersion",
        "Δ가 항상 open immersion만",
        "X가 affine이어야만 함"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "proper morphism의 표준 정의는?",
      "why": "세 가지 조건을 결합한다.",
      "choices": [
        "separated, finite type, universally closed",
        "모든 closed map",
        "smooth and affine만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "universally closed morphism의 의미는?",
      "why": "base change 뒤에도 closedness를 요구한다.",
      "choices": [
        "모든 base change가 topologically closed map",
        "원래 map이 closed인 것만",
        "모든 fibers가 singleton"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite type morphism의 affine-local algebra 조건은?",
      "why": "유한 개 algebra generators를 가진다.",
      "choices": [
        "target ring 위 finitely generated algebra",
        "항상 finite-dimensional vector space",
        "항상 surjective ring map"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "projective morphisms는 proper인가?",
      "why": "projective morphism theorem이다.",
      "choices": [
        "그렇다",
        "아니다",
        "fiber dimension 0에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "proper morphism의 base change는?",
      "why": "properness는 base-change stable이다.",
      "choices": [
        "proper",
        "항상 nonproper",
        "항상 identity"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "P¹_k→Spec k는 proper인가?",
      "why": "projective morphism이다.",
      "choices": [
        "그렇다",
        "아니다",
        "k가 finite field일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A¹_k→Spec k는 proper인가?",
      "why": "valuative criterion에서 t⁻¹을 DVR에 extend할 수 없다.",
      "choices": [
        "아니다",
        "그렇다",
        "k가 algebraically closed이면 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "finite morphism은 proper인가?",
      "why": "finite morphisms는 affine, finite type, separated, universally closed이다.",
      "choices": [
        "그렇다",
        "아니다",
        "finite fibers만 있으면 항상 반대"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.proper.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "separated schemes over k의 product는 separated over k인가?",
      "why": "diagonal closedness가 product와 base change에 안정적이다.",
      "choices": [
        "그렇다",
        "아니다",
        "한 factor가 affine일 때만"
      ],
      "answerIndex": 0
    }
  ],
  "depth.coherent": [
    {
      "id": "depth.coherent.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine scheme Spec A에서 module M에 대응하는 quasi-coherent sheaf의 표준 표기는?",
      "why": "localization sections M_f를 붙인다.",
      "choices": [
        "M̃",
        "Spec M",
        "M* 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "quasi-coherent sheaf의 affine-local 정의는?",
      "why": "modules의 localization으로 기술한다.",
      "choices": [
        "각 affine open에서 module associated sheaf 형태",
        "항상 constant sheaf",
        "항상 locally free rank one"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian scheme 위 coherent sheaf의 표준 affine-local 조건은?",
      "why": "Noetherian 조건에서 finite generation이 충분하다.",
      "choices": [
        "finitely generated module에서 유도된 quasi-coherent sheaf",
        "모든 sheaf of sets",
        "항상 free module에서 유도"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "locally free sheaf of rank r의 local 형태는?",
      "why": "structure sheaf module로 local free이다.",
      "choices": [
        "O_X^r",
        "constant sheaf Z^r 항상",
        "O_X/(f) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine scheme에서 quasi-coherent sheaves의 category는?",
      "why": "global sections와 associated sheaf가 inverse equivalence이다.",
      "choices": [
        "A-modules와 equivalent",
        "finite sets와 equivalent",
        "모든 modules가 simple인 category"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian scheme의 coherent sheaves의 kernel과 cokernel은?",
      "why": "coherent category가 abelian이다.",
      "choices": [
        "coherent",
        "항상 zero",
        "항상 locally free"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Spec k[x]에서 M=A/(x)의 associated sheaf support는?",
      "why": "x가 invertible인 localization에서는 M이 0이다.",
      "choices": [
        "V(x)",
        "D(x)",
        "모든 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rank 2와 rank 3 locally free sheaves의 direct sum rank는?",
      "why": "local bases를 합친다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "depth.coherent.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "A=k[x], M=A/(x), D(x)에서 M̃의 sections는?",
      "why": "x가 M을 annihilate하면서 localization에서는 invertible이다.",
      "choices": [
        "0",
        "k",
        "A"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.coherent.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "affine scheme Spec A에서 Γ(Spec A,M̃)는?",
      "why": "associated sheaf와 global sections의 equivalence이다.",
      "choices": [
        "M",
        "A always",
        "zero always"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "carmo-rg/9": [
    "depth.energy"
  ],
  "carmo-rg/11": [
    "depth.energy"
  ],
  "petersen/8": [
    "depth.killing"
  ],
  "petersen/7": [
    "depth.ricci"
  ],
  "gallot/4": [
    "depth.ricci"
  ],
  "jost/9": [
    "depth.harmonic-map"
  ],
  "jost/10": [
    "depth.harmonic-map"
  ],
  "dk/5": [
    "depth.local-coeff"
  ],
  "dk/8": [
    "depth.bordism"
  ],
  "switzer/12": [
    "depth.bordism"
  ],
  "switzer/17": [
    "depth.steenrod"
  ],
  "switzer/18": [
    "depth.steenrod"
  ],
  "fomenko-fuchs/4": [
    "depth.steenrod"
  ],
  "mccleary/11": [
    "depth.bockstein"
  ],
  "forster/7": [
    "depth.analytic-cont"
  ],
  "forster/13": [
    "depth.dolbeault"
  ],
  "varolin/5": [
    "depth.dolbeault"
  ],
  "varolin/8": [
    "depth.dolbeault"
  ],
  "forster/17": [
    "depth.serre-dual"
  ],
  "vakil/29": [
    "depth.serre-dual"
  ],
  "forster/20": [
    "depth.abel"
  ],
  "forster/21": [
    "depth.abel"
  ],
  "varolin/14": [
    "depth.abel"
  ],
  "forster/25": [
    "depth.runge"
  ],
  "vakil/11": [
    "depth.proper"
  ],
  "vakil/6": [
    "depth.coherent"
  ],
  "vakil/14": [
    "depth.coherent"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
