// Standard mathematical definitions, theorem recall, calculations and applications. Candidate status is provisional.
'use strict';
(()=>{
const banks={
  "next.riemann-metric": [
    {
      "id": "next.riemann-metric.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian metric g의 점별 정의는?",
      "why": "smooth inner product의 장이다.",
      "choices": [
        "각 tangent space 위의 smoothly varying positive definite symmetric bilinear form",
        "모든 점에 같은 scalar 부여",
        "skew-symmetric bilinear form"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-metric.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian manifolds 사이 diffeomorphism F:M→N이 isometry인 조건은?",
      "why": "metric을 보존하는 diffeomorphism이다.",
      "choices": [
        "F*g_N=g_M",
        "F*g_N=0",
        "F가 단사인 것만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-metric.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian gradient ∇f는 어떤 식으로 정해지는가?",
      "why": "metric으로 cotangent vector를 tangent vector로 바꾼다.",
      "choices": [
        "g(∇f,X)=df(X)",
        "g(∇f,X)=f 항상",
        "∇f=df라는 1-form 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-metric.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "metric g를 c²g로 바꾸면 c>0에서 곡선 길이는?",
      "why": "속도의 norm은 제곱근을 취한다.",
      "choices": [
        "c배",
        "c²배",
        "불변"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-metric.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R²에서 g=4dx²+9dy²일 때 tangent vector (2,1)의 norm은?",
      "why": "4·4+9=25이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "next.riemann-metric.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "g=diag(4,9)인 평면의 Riemannian volume density는?",
      "why": "√det g=6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.riemann-metric.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "n차원 metric을 4g로 바꾸면 volume form의 배율은?",
      "why": "det가 4ⁿ배이고 제곱근을 취한다.",
      "choices": [
        "2ⁿ",
        "4ⁿ",
        "2"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-metric.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "g=4dx²+dy²에서 f=x+y의 gradient 첫 좌표는?",
      "why": "g^{-1}df=(1/4,1)이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    }
  ],
  "next.connection": [
    {
      "id": "next.connection.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine connection의 첫 변수 C∞-linearity 조건은?",
      "why": "첫 변수는 tensorial이다.",
      "choices": [
        "∇_(fX)Y=f∇_X Y",
        "∇_(fX)Y=X(f)Y",
        "∇_(fX)Y=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.connection.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "connection의 두 번째 변수 Leibniz rule은?",
      "why": "vector field의 coefficient를 미분한다.",
      "choices": [
        "∇_X(fY)=X(f)Y+f∇_X Y",
        "∇_X(fY)=f∇_X Y만",
        "∇_X(fY)=Y(f)X"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.connection.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "connection torsion의 표준 정의는?",
      "why": "connection의 비대칭을 Lie bracket과 비교한다.",
      "choices": [
        "T(X,Y)=∇_X Y−∇_Y X−[X,Y]",
        "T(X,Y)=∇_X Y+∇_Y X",
        "T(X,Y)=[X,Y]만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.connection.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Levi-Civita connection의 유일성을 정하는 조건은?",
      "why": "Riemannian metric이 두 조건을 만족하는 connection을 유일하게 정한다.",
      "choices": [
        "metric compatibility와 torsion free",
        "flatness와 compactness",
        "모든 Christoffel symbol이 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.connection.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean Cartesian 좌표에서 ∇_(∂x)(x²∂y)의 ∂y coefficient를 x=3에서 구하면?",
      "why": "ordinary directional differentiation이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.connection.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "curve γ 위 parallel vector field V의 조건은?",
      "why": "covariant derivative가 사라진다.",
      "choices": [
        "∇_{γ'}V=0",
        "V=0",
        "V=γ' 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.connection.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "metric-compatible connection에서 parallel vector field V의 norm은?",
      "why": "d g(V,V)/dt=2g(∇V,V)=0이다.",
      "choices": [
        "일정",
        "항상 증가",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.connection.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "torsion-free connection에서 commuting coordinate vector fields에 대한 Γ^k_ij의 관계는?",
      "why": "Lie bracket이 0이므로 torsion 식을 쓴다.",
      "choices": [
        "Γ^k_ij=Γ^k_ji",
        "Γ^k_ij=−Γ^k_ji",
        "모두 0"
      ],
      "answerIndex": 0
    }
  ],
  "next.curvature": [
    {
      "id": "next.curvature.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "R(X,Y)Z=∇_X∇_Y Z−∇_Y∇_X Z−∇_[X,Y]Z로 정의할 때 R은 무엇인가?",
      "why": "covariant derivatives의 교환 실패를 측정한다.",
      "choices": [
        "curvature tensor",
        "torsion tensor",
        "gradient"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.curvature.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "sectional curvature는 어떤 데이터에 붙는 scalar인가?",
      "why": "2-plane의 곡률을 측정한다.",
      "choices": [
        "tangent space의 2차원 부분공간",
        "점 하나와 함수 하나",
        "모든 1차원 부분공간"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.curvature.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Ricci curvature를 Riemann tensor에서 얻는 연산은?",
      "why": "한 쌍의 index를 contraction한다.",
      "choices": [
        "trace contraction",
        "외미분만",
        "determinant만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.curvature.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "2차원 Riemannian manifold에서 sectional curvature는?",
      "why": "tangent 2-plane이 유일하다.",
      "choices": [
        "Gaussian curvature",
        "항상 0",
        "mean curvature의 두 배 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.curvature.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "반지름 2인 round sphere의 sectional curvature는?",
      "why": "1/r²이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    },
    {
      "id": "next.curvature.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "constant sectional curvature 3인 4-manifold의 scalar curvature는?",
      "why": "n(n−1)K=4·3·3이다.",
      "written": {
        "type": "integer",
        "expected": "36"
      }
    },
    {
      "id": "next.curvature.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "3차원 constant curvature −2인 공간에서 unit vector v에 대한 Ric(v,v)는?",
      "why": "(n−1)K=−4이다.",
      "written": {
        "type": "integer",
        "expected": "-4"
      }
    },
    {
      "id": "next.curvature.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean R⁵의 curvature tensor는?",
      "why": "Cartesian connection에서 curvature가 0이다.",
      "choices": [
        "0",
        "identity",
        "항상 nonzero"
      ],
      "answerIndex": 0
    }
  ],
  "next.geodesic": [
    {
      "id": "next.geodesic.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affinely parametrized geodesic γ의 미분방정식은?",
      "why": "속도벡터가 평행이동한다.",
      "choices": [
        "∇_{γ'}γ'=0",
        "∇_{γ'}γ'=γ'",
        "γ'=0만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.geodesic.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "exponential map exp_p(v)의 정의는?",
      "why": "geodesic flow로 정의한다.",
      "choices": [
        "초기속도 v인 geodesic의 시간 1 위치",
        "p+v 항상",
        "v의 norm만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.geodesic.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cut locus가 나타내는 기본 현상은?",
      "why": "cut point는 해당 geodesic segment의 최소성이 끝나는 지점이다.",
      "choices": [
        "점에서 출발한 geodesic의 최대 minimizing segment들의 끝점 집합",
        "manifold의 실제 boundary만",
        "모든 critical points"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.geodesic.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian geodesic은 항상 전역 최단경로인가?",
      "why": "round sphere에서 충분히 긴 great-circle arc는 최단이 아니다.",
      "choices": [
        "아니다",
        "그렇다",
        "compact이면 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.geodesic.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "단위구면에서 북극의 cut locus는?",
      "why": "최소 great-circle arc의 길이 π에서 갈림이 생긴다.",
      "choices": [
        "남극 한 점",
        "적도 전체",
        "북극 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.geodesic.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean R²에서 p=(1,2), v=(3,−1)의 exp_p(v) 첫 좌표는?",
      "why": "p+v=(4,1)이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "next.geodesic.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "연결 Riemannian manifold에서 metric completeness와 geodesic completeness의 관계는?",
      "why": "Hopf–Rinow theorem이다.",
      "choices": [
        "동치",
        "서로 독립",
        "compact에서만 동치"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.geodesic.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "constant speed 3인 geodesic을 t∈[0,2]에서 따라갈 때 length는?",
      "why": "속도 적분이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    }
  ],
  "next.smooth": [
    {
      "id": "next.smooth.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth map F:M→N이 immersion이라는 조건은?",
      "why": "미분의 full domain rank가 핵심이다.",
      "choices": [
        "모든 p에서 dF_p가 injective",
        "모든 p에서 dF_p가 surjective",
        "F가 set injection인 것만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.smooth.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "submersion F:M→N의 defining condition은?",
      "why": "target dimension만큼 rank가 있다.",
      "choices": [
        "모든 p에서 dF_p가 surjective",
        "모든 p에서 dF_p가 zero",
        "F가 항상 globally bijective"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.smooth.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth embedding의 표준 조건은?",
      "why": "subspace topology도 일치해야 한다.",
      "choices": [
        "injective immersion이며 image onto homeomorphism",
        "immersion이면 항상 충분",
        "injective continuous map이면 충분"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.smooth.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact M에서 Hausdorff N으로의 injective immersion은?",
      "why": "compact-to-Hausdorff continuous bijection onto image는 homeomorphism이다.",
      "choices": [
        "embedding",
        "항상 covering map onto N",
        "절대 embedding 아님"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.smooth.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F:R²→R³, F(x,y)=(x,y,xy)의 미분 rank는?",
      "why": "첫 두 좌표의 Jacobian minor가 identity이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.smooth.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F:R³→R, F(x,y,z)=x²+y²+z²가 submersion이 아닌 점은?",
      "why": "gradient가 원점에서만 0이다.",
      "choices": [
        "원점",
        "모든 단위구면 점",
        "공집합"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.smooth.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "매끄러운 단사 몰입 ℝ→ℝ²는 항상 매장인가?",
      "why": "예를 들어 f(t)=(te^(−t),t²e^(−t))는 단사 몰입이지만 t→∞일 때 f(t)→f(0)이므로 상에 부분공간 위상을 주면 역함수가 f(0)에서 연속이 아니다.",
      "choices": [
        "아니다",
        "그렇다",
        "그러한 단사 몰입은 존재하지 않는다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.smooth.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F(x,y)=(x²,y)의 differential determinant를 (3,2)에서 구하면?",
      "why": "Jacobian은 diag(2x,1)이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    }
  ],
  "next.transverse": [
    {
      "id": "next.transverse.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "F:M→N이 submanifold S⊂N에 transverse하다는 조건은?",
      "why": "image differential과 S tangent가 ambient tangent를 생성한다.",
      "choices": [
        "F(p)∈S일 때 dF_p(T_pM)+T_{F(p)}S=T_{F(p)}N",
        "두 공간의 교집합이 항상 0",
        "F(p)가 항상 S에 속함"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.transverse.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth map F:M→N의 regular value y란?",
      "why": "모든 preimage에서 full target rank를 요구한다.",
      "choices": [
        "모든 p∈F⁻¹(y)에서 dF_p가 surjective",
        "한 preimage에서만 surjective",
        "y가 반드시 image에 속하지 않음"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.transverse.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "두 submanifold A,B⊂M의 transverse intersection 조건은?",
      "why": "ambient tangent를 함께 span한다.",
      "choices": [
        "교점 p에서 T_pA+T_pB=T_pM",
        "모든 교점에서 tangent spaces가 같음",
        "A와 B가 동일 차원"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.transverse.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "경계 없는 smooth m-manifold M에서 smooth F:M^m→R^k의 nonempty regular level set의 dimension은?",
      "why": "preimage theorem이다.",
      "choices": [
        "m−k",
        "m+k",
        "k 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.transverse.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℝ⁵에서 차원이 각각 3과 4인 두 부분다양체가 횡단적으로 만나고 교집합이 비어 있지 않을 때, 교집합의 차원은?",
      "why": "횡단 교차의 차원 공식에 따라 3+4−5=2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.transverse.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F:R³→R², F(x,y,z)=(x,y)의 모든 regular fiber 차원은?",
      "why": "rank 2를 domain dimension 3에서 뺀다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.transverse.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "경계 없는 다양체 사이의 매끄러운 사상 F:M→N이 여차원 2인 매장 부분다양체 S⊆N에 횡단적이다. F⁻¹(S)가 비어 있지 않을 때 M에서 F⁻¹(S)의 여차원은?",
      "why": "횡단 원상 정리에 따라 원상의 여차원은 S의 여차원과 같은 2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.transverse.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R²에서 x축과 y축은 원점에서 transverse한가?",
      "why": "두 tangent line의 합은 R²이다.",
      "choices": [
        "그렇다",
        "아니다",
        "서로 tangent일 때만"
      ],
      "answerIndex": 0
    }
  ],
  "next.forms": [
    {
      "id": "next.forms.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "differential k-form의 점별 정의는?",
      "why": "Λ^k T*M의 smooth section이다.",
      "choices": [
        "tangent vectors k개에 대한 alternating multilinear covector",
        "대칭 bilinear form만",
        "tangent vector k개의 tuple"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.forms.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "pullback F*α of a k-form은 tangent vectors에 어떻게 작용하는가?",
      "why": "각 tangent vector를 pushforward하여 α에 넣는다.",
      "choices": [
        "α(dF v₁,…,dF v_k)",
        "dF(α(v₁,…,v_k))",
        "α의 역함수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.forms.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed differential form α의 조건은?",
      "why": "closedness는 exterior derivative의 소멸이다.",
      "choices": [
        "dα=0",
        "α=dβ이어야만 함",
        "α=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.forms.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "exterior derivative와 pullback의 관계는?",
      "why": "naturality이다.",
      "choices": [
        "d(F*α)=F*(dα)",
        "d(F*α)=−F*(dα) 항상",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.forms.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℝ³에서 dx∧dy∧dx의 값은?",
      "why": "1차 미분형식의 쐐기곱은 교대적이므로 같은 1차 미분형식이 두 번 나타나면 0이다.",
      "choices": [
        "0",
        "dx∧dy∧dz",
        "2dx∧dy∧dz"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.forms.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "α=x dy+2y dx일 때 dα의 dx∧dy coefficient는?",
      "why": "d(xdy)=dx∧dy, d(2ydx)=−2dx∧dy이다.",
      "written": {
        "type": "integer",
        "expected": "-1"
      }
    },
    {
      "id": "next.forms.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "F:ℝ²→ℝ², F(u,v)=(2u,3v)일 때 F*(dx∧dy)에서 du∧dv의 계수는?",
      "why": "F*(dx∧dy)=(2du)∧(3dv)=6du∧dv이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "next.forms.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "unit disk의 standard orientation에서 ∫_∂D (x dy−y dx)는?",
      "why": "Stokes로 dα=2dx∧dy를 적분한다.",
      "choices": [
        "2π",
        "π",
        "0"
      ],
      "answerIndex": 0
    }
  ],
  "next.derham": [
    {
      "id": "next.derham.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "de Rham H^k(M)의 정의는?",
      "why": "ker d_k / im d_(k−1)이다.",
      "choices": [
        "closed k-forms modulo exact k-forms",
        "모든 k-forms modulo closed forms",
        "exact forms modulo closed forms"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.derham.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "de Rham cohomology에서 두 closed forms의 class가 같다는 조건은?",
      "why": "quotient의 동치관계이다.",
      "choices": [
        "차이가 exact",
        "점별 동일해야만 함",
        "적분이 항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.derham.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "de Rham cohomology의 product는 무엇에서 유도되는가?",
      "why": "d의 graded Leibniz rule로 well-defined이다.",
      "choices": [
        "wedge product",
        "점별 vector cross product",
        "exterior derivative만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.derham.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Poincaré lemma에 따르면 star-shaped open subset of Rⁿ에서 positive degree closed form은?",
      "why": "contractible domain의 positive-degree de Rham cohomology는 0이다.",
      "choices": [
        "exact",
        "항상 nonexact",
        "항상 zero form"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.derham.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "연결 smooth manifold의 H^0_dR dimension은?",
      "why": "closed 0-form은 locally constant이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.derham.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S¹의 H¹_dR dimension은?",
      "why": "ordinary real cohomology와 일치한다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.derham.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "compact oriented boundaryless n-manifold에서 ∫α≠0인 n-form α는 exact인가?",
      "why": "exact form의 적분은 Stokes에 의해 0이다.",
      "choices": [
        "아니다",
        "그렇다",
        "n이 짝수일 때만 exact"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.derham.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "closed form α와 exact form dβ의 wedge는?",
      "why": "d(α∧β)=(−1)^deg α α∧dβ이다.",
      "choices": [
        "exact",
        "항상 nonexact",
        "closed일 수 없음"
      ],
      "answerIndex": 0
    }
  ],
  "next.riemann-surface": [
    {
      "id": "next.riemann-surface.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemann surface의 표준 정의는?",
      "why": "holomorphic chart transition을 갖는다.",
      "choices": [
        "complex dimension 1인 complex manifold",
        "real dimension 1인 manifold",
        "모든 oriented real manifold"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-surface.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemann surfaces의 holomorphic map이란?",
      "why": "좌표 변화의 holomorphicity 때문에 정의가 불변이다.",
      "choices": [
        "local complex coordinates에서 holomorphic인 map",
        "항상 biholomorphism",
        "smooth map이면 충분"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-surface.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "meromorphic function의 국소적인 형태는?",
      "why": "고립된 pole을 허용한다.",
      "choices": [
        "holomorphic functions의 quotient (분모는 항등적으로 0이 아님)",
        "모든 continuous function",
        "모든 harmonic function"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-surface.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface의 holomorphic C-valued function은?",
      "why": "maximum modulus principle이다.",
      "choices": [
        "constant",
        "항상 surjective onto C",
        "항상 meromorphic pole을 가짐"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-surface.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Riemann sphere의 meromorphic functions는?",
      "why": "compact sphere에서 poles를 유리함수로 제거한다.",
      "choices": [
        "rational functions",
        "모든 entire functions만",
        "모든 real polynomial"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-surface.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "map z↦z³ on Riemann sphere의 degree는?",
      "why": "generic value에 세 preimages가 있다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "next.riemann-surface.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "compact connected Riemann surfaces 사이의 nonconstant holomorphic map은?",
      "why": "open mapping과 compact image의 closedness로 따른다.",
      "choices": [
        "surjective",
        "항상 injective",
        "항상 constant image"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.riemann-surface.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "f(z)=z⁴의 z=0에서 local multiplicity는?",
      "why": "local power series의 첫 nonzero 차수이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    }
  ],
  "next.divisor": [
    {
      "id": "next.divisor.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact Riemann surface의 divisor는?",
      "why": "각 점에 정수 multiplicity를 기록한다.",
      "choices": [
        "점들의 유한 formal integer linear combination",
        "smooth vector field",
        "holomorphic functions의 집합"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.divisor.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "effective divisor의 조건은?",
      "why": "각 local multiplicity가 0 이상이다.",
      "choices": [
        "모든 coefficient가 nonnegative",
        "총 degree만 nonnegative",
        "모든 coefficient가 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.divisor.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "principal divisor의 정의는?",
      "why": "div(f)=Σord_p(f)p이다.",
      "choices": [
        "nonzero meromorphic function의 zero/pole orders의 합",
        "모든 effective divisor",
        "모든 degree 1 divisor"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.divisor.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface에서 principal divisor의 degree는?",
      "why": "zeros와 poles의 총 multiplicity가 같다.",
      "choices": [
        "0",
        "항상 1",
        "항상 음수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.divisor.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "D=3p−2q+4r의 degree는?",
      "why": "3−2+4이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "next.divisor.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Riemann sphere에서 f(z)=z²/(z−1)의 infinity에서 order는?",
      "why": "f가 z처럼 성장하므로 infinity에서 simple pole이다.",
      "written": {
        "type": "integer",
        "expected": "-1"
      }
    },
    {
      "id": "next.divisor.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "genus 2 compact Riemann surface의 canonical divisor degree는?",
      "why": "deg K=2g−2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.divisor.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "D=p−q (p≠q)의 degree가 0이면 반드시 effective인가?",
      "why": "q의 coefficient −1 때문이다.",
      "choices": [
        "아니다",
        "그렇다",
        "genus 0에서만 effective"
      ],
      "answerIndex": 0
    }
  ],
  "next.spectral-sequence": [
    {
      "id": "next.spectral-sequence.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cohomological spectral sequence의 differential d_r의 표준 bidegree는?",
      "why": "cohomological total degree를 1 증가시킨다.",
      "choices": [
        "(r,1−r)",
        "(−r,r−1)",
        "(1,1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "homological spectral sequence의 d_r bidegree는?",
      "why": "total degree를 1 감소시킨다.",
      "choices": [
        "(−r,r−1)",
        "(r,1−r)",
        "(0,0)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "다음 page E_(r+1)은 E_r로부터 어떻게 얻는가?",
      "why": "ker d_r modulo im d_r이다.",
      "choices": [
        "d_r에 대한 homology/cohomology",
        "항상 E_r의 direct sum",
        "E_r의 dual만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "스펙트럼 열이 여과된 대상에 수렴할 때 E∞ 페이지가 일반적으로 결정하는 것은?",
      "why": "여과의 연속된 두 단계 사이의 몫들을 알 수 있다. 원래 대상을 복원하려면 확장 문제를 더 풀어야 할 수 있다.",
      "choices": [
        "associated graded object",
        "항상 원래 대상의 표준적인 직합 분해",
        "모든 확장 정보"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "cohomological d₃가 E₃^{2,5}에서 가는 bidegree는?",
      "why": "(2+3,5+1−3)이다.",
      "choices": [
        "(5,3)",
        "(−1,7)",
        "(3,6)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "homological d₂가 E²_{5,1}에서 가는 bidegree는?",
      "why": "(5−2,1+2−1)이다.",
      "choices": [
        "(3,2)",
        "(7,0)",
        "(4,1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "first-quadrant cohomological spectral sequence에서 E₂^{p,q}가 q=0 row에만 있으면?",
      "why": "r≥2에서 출발·도착 row를 동시에 0으로 둘 수 없다.",
      "choices": [
        "E₂에서 collapse",
        "모든 E₂가 사라짐",
        "d₂가 항상 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.spectral-sequence.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "E_r의 모든 differential이 zero이면 E_(r+1)은?",
      "why": "ker는 전체이고 image는 0이다.",
      "choices": [
        "E_r와 동형",
        "zero",
        "항상 두 배 dimension"
      ],
      "answerIndex": 0
    }
  ],
  "next.fibration": [
    {
      "id": "next.fibration.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Hurewicz fibration의 defining lifting property는?",
      "why": "homotopy를 total space로 올릴 수 있다.",
      "choices": [
        "모든 공간에 대한 homotopy lifting property",
        "모든 continuous map이 injective",
        "모든 fiber가 한 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Serre fibration의 표준 lifting condition은?",
      "why": "disk homotopy를 lift할 수 있어야 한다.",
      "choices": [
        "disks에 대한 homotopy lifting property",
        "모든 fiber가 contractible",
        "모든 map이 local diffeomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fiber over b of p:E→B의 정의는?",
      "why": "한 base point의 preimage이다.",
      "choices": [
        "p⁻¹({b})",
        "p(E) 전체",
        "B의 complement"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "locally trivial fiber bundle은 일반적으로 Serre fibration인가?",
      "why": "disk homotopy lifting이 local triviality에서 따른다.",
      "choices": [
        "그렇다",
        "아니다",
        "fiber가 finite일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "product fibration F×B→B에서 fiber over b는?",
      "why": "projection의 preimage이다.",
      "choices": [
        "F×{b}",
        "{b}×B",
        "F×B 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Hopf fibration S³→S²의 fiber는?",
      "why": "복소 단위스칼라의 orbit이다.",
      "choices": [
        "S¹",
        "S²",
        "S⁰"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "fibration F→E→B에서 연결된 base와 path-connected fiber를 가정한다. π₁(E)→π₁(B)는?",
      "why": "long exact sequence의 다음 항 π₀(F)가 자명하다.",
      "choices": [
        "surjective",
        "항상 injective",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.fibration.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "covering map의 fiber는 어떤 topology를 갖는가?",
      "why": "evenly covered neighborhood로 각 fiber point가 고립된다.",
      "choices": [
        "discrete",
        "항상 connected",
        "항상 indiscrete"
      ],
      "answerIndex": 0
    }
  ],
  "next.homotopy": [
    {
      "id": "next.homotopy.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "based homotopy between f,g:(X,x₀)→(Y,y₀)의 추가 조건은?",
      "why": "basepoint를 시간에 따라 고정한다.",
      "choices": [
        "homotopy 전체에서 x₀를 y₀로 보냄",
        "모든 x를 고정",
        "f,g가 반드시 homeomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "π_n(X,x₀)의 원소는?",
      "why": "sphere maps의 homotopy class이다.",
      "choices": [
        "based maps Sⁿ→X의 based homotopy classes",
        "모든 continuous functions X→R",
        "singular n-chains"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "weak homotopy equivalence의 표준 조건은?",
      "why": "모든 homotopy group을 보존한다.",
      "choices": [
        "π₀ bijection 및 모든 basepoint의 π_n isomorphism",
        "homology degree 0만 보존",
        "반드시 homeomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "n≥2의 homotopy group π_n은?",
      "why": "Eckmann–Hilton argument이다.",
      "choices": [
        "abelian",
        "항상 nonabelian",
        "항상 trivial"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "π₂(S¹)은?",
      "why": "universal cover R이 contractible이다.",
      "choices": [
        "0",
        "Z",
        "Z/2"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "π₁(RP²)은?",
      "why": "S²가 universal double cover이다.",
      "choices": [
        "Z/2",
        "Z",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "CW complexes 사이 weak homotopy equivalence는?",
      "why": "Whitehead theorem이다.",
      "choices": [
        "homotopy equivalence",
        "항상 homeomorphism",
        "항상 covering"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.homotopy.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "π₃(S³)은?",
      "why": "degree가 π_n(Sⁿ)≅Z를 준다.",
      "choices": [
        "Z",
        "0",
        "Z/3"
      ],
      "answerIndex": 0
    }
  ],
  "next.kzero": [
    {
      "id": "next.kzero.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unital ring R의 algebraic K₀(R)는?",
      "why": "direct sum을 연산으로 Grothendieck group을 만든다.",
      "choices": [
        "finitely generated projective modules의 isomorphism monoid의 group completion",
        "모든 ring 원소의 additive group",
        "unit group 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kzero.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "K₀(R)에서 direct sum relation은?",
      "why": "Grothendieck group의 defining relation이다.",
      "choices": [
        "[P⊕Q]=[P]+[Q]",
        "[P⊕Q]=[P][Q] 항상",
        "[P⊕Q]=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kzero.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "reduced topological K⁰(X)의 standard based 정의는?",
      "why": "basepoint restriction으로 rank 부분을 제거한다.",
      "choices": [
        "K⁰(X)→K⁰(pt)의 kernel",
        "K⁰(X) 자체 항상",
        "π₁(X)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kzero.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field k의 K₀(k)는?",
      "why": "finitely generated projective modules는 finite-dimensional vector spaces이다.",
      "choices": [
        "Z",
        "k×",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kzero.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "K₀(k)≅Z에서 [k³]−[k]가 나타내는 정수는?",
      "why": "dimension 차이 3−1이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.kzero.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "K₀(k×k)의 구조는?",
      "why": "두 idempotent factor의 rank를 독립적으로 기록한다.",
      "choices": [
        "Z²",
        "Z",
        "Z/2"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kzero.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "P⊕R²≅R⁵이면 K₀(R)에서 [P]는?",
      "why": "Grothendieck relation에서 2[R]를 뺀다.",
      "choices": [
        "3[R]",
        "5[R]",
        "2[R]"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kzero.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "X가 한 점이면 reduced complex K⁰(X)는?",
      "why": "restriction map이 identity이다.",
      "choices": [
        "0",
        "Z",
        "Z²"
      ],
      "answerIndex": 0
    }
  ],
  "next.vector-bundle": [
    {
      "id": "next.vector-bundle.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "rank n vector bundle의 local trivialization 조건은?",
      "why": "국소적으로 vector spaces의 family를 trivialize한다.",
      "choices": [
        "p⁻¹(U)≅U×Fⁿ이고 각 fiber에서 linear",
        "global product이어야만 함",
        "각 fiber가 임의 topological space"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.vector-bundle.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "vector bundle morphism over identity의 fiber 조건은?",
      "why": "base point를 보존하고 linear이다.",
      "choices": [
        "각 fiber에서 linear",
        "항상 invertible",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.vector-bundle.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "pullback bundle f*E의 fiber at x는?",
      "why": "f를 통해 원래 bundle의 fiber를 당겨온다.",
      "choices": [
        "E_{f(x)}",
        "E_x 항상",
        "base X 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.vector-bundle.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "rank r과 s인 vector bundles의 Whitney sum rank는?",
      "why": "fiberwise direct sum이다.",
      "choices": [
        "r+s",
        "rs",
        "max(r,s)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.vector-bundle.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rank 3과 rank 4 bundle의 tensor product rank는?",
      "why": "fiber dimension의 곱이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    },
    {
      "id": "next.vector-bundle.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "real line bundle over S¹의 대표적인 nontrivial example은?",
      "why": "orientation reversing transition을 갖는다.",
      "choices": [
        "Möbius line bundle",
        "S¹×R",
        "S¹ 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.vector-bundle.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "rank r real bundle E가 r개의 everywhere linearly independent global sections를 가지면?",
      "why": "sections가 global frame을 이룬다.",
      "choices": [
        "trivial",
        "항상 nonorientable",
        "rank가 감소"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.vector-bundle.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rank 4 bundle의 determinant line bundle Λ⁴E의 rank는?",
      "why": "top exterior power는 1차원이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "next.abelian-cat": [
    {
      "id": "next.abelian-cat.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "abelian category에서 모든 morphism에 요구되는 대표적 구조는?",
      "why": "additive category의 기본 exactness 구조이다.",
      "choices": [
        "kernel과 cokernel이 존재",
        "모든 morphism이 invertible",
        "모든 object가 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "category의 zero object란?",
      "why": "두 universal properties를 동시에 만족한다.",
      "choices": [
        "initial이면서 terminal인 object",
        "morphism이 없는 object",
        "모든 object의 coproduct만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "biproduct A⊕B는 어떤 universal constructions를 결합하는가?",
      "why": "additive category에서 finite product와 coproduct가 일치한다.",
      "choices": [
        "product와 coproduct",
        "kernel과 image만",
        "equalizer와 coequalizer만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "abelian category에서 monomorphism은 무엇의 kernel인가?",
      "why": "normality of monomorphisms이다.",
      "choices": [
        "자신의 cokernel",
        "자신의 image 항상",
        "identity of target 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Ab에서 Z→Z, n↦3n의 cokernel은?",
      "why": "image 3Z에 대한 quotient이다.",
      "choices": [
        "Z/3",
        "Z",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Ab에서 Z→Z/4 자연사상의 kernel은?",
      "why": "4의 배수들이 0으로 간다.",
      "choices": [
        "4Z",
        "Z/4",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "abelian category에서 morphism이 mono이면서 epi이면?",
      "why": "abelian categories는 balanced이다.",
      "choices": [
        "isomorphism",
        "반드시 zero",
        "항상 noninvertible"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.abelian-cat.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "short exact sequence 0→A→B→C→0에서 A의 image와 B→C의 kernel은?",
      "why": "중간 exactness이다.",
      "choices": [
        "일치",
        "항상 disjoint",
        "C 전체"
      ],
      "answerIndex": 0
    }
  ],
  "next.kan": [
    {
      "id": "next.kan.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "left Kan extension Lan_K F의 universal natural transformation 방향은?",
      "why": "precomposition의 left adjoint이다.",
      "choices": [
        "F→(Lan_K F)∘K",
        "(Lan_K F)∘K→F",
        "K→F 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "right Kan extension Ran_K F의 universal natural transformation 방향은?",
      "why": "precomposition의 right adjoint이다.",
      "choices": [
        "(Ran_K F)∘K→F",
        "F→(Ran_K F)∘K",
        "K→Ran_K F 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "left Kan extension이 점별 colimit으로 주어질 때 (Lan_K F)(b)의 indexing category는?",
      "why": "K(a)→b인 comma category이다.",
      "choices": [
        "(K↓b)",
        "(b↓K)",
        "target category 전체 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "terminal category 1로의 functor를 따라 left Kan extension을 취하면 무엇을 회복하는가?",
      "why": "모든 값을 한 object에 universal cocone으로 모은다.",
      "choices": [
        "colimit",
        "limit",
        "kernel만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "terminal category 1로의 functor를 따라 right Kan extension을 취하면?",
      "why": "universal cone이다.",
      "choices": [
        "limit",
        "colimit",
        "direct sum 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "identity functor를 따라 F의 left Kan extension은?",
      "why": "precomposition이 identity이다.",
      "choices": [
        "F와 자연동형",
        "zero functor",
        "F의 dual"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "K가 fully faithful이고 pointwise Lan_K F가 존재하면 unit F→(Lan_K F)K는?",
      "why": "comma category에 terminal object가 생긴다.",
      "choices": [
        "natural isomorphism",
        "항상 zero",
        "항상 noninjective"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.kan.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "left adjoint L이 존재하는 colimits에 대해 갖는 성질은?",
      "why": "adjunction의 universal property를 적용한다.",
      "choices": [
        "보존한다",
        "항상 limit만 보존",
        "모든 colimit을 zero로 보냄"
      ],
      "answerIndex": 0
    }
  ],
  "next.poset-adj": [
    {
      "id": "next.poset-adj.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "poset P,Q의 monotone map f의 조건은?",
      "why": "order를 보존한다.",
      "choices": [
        "x≤y이면 f(x)≤f(y)",
        "x≤y이면 f(x)>f(y)",
        "f가 반드시 injective"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Galois connection f:P→Q, g:Q→P에서 f left adjoint의 조건은?",
      "why": "두 order 조건의 동치이다.",
      "choices": [
        "f(p)≤q iff p≤g(q)",
        "f(p)=g(q) 항상",
        "f와 g가 반드시 inverse"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closure operator c on poset의 세 조건은?",
      "why": "x≤c(x), c²=c이다.",
      "choices": [
        "monotone, extensive, idempotent",
        "antitone, injective, surjective",
        "c²=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Galois connection f⊣g에서 gf의 성질은?",
      "why": "unit, counit과 monotonicity를 이용한다.",
      "choices": [
        "closure operator",
        "항상 identity",
        "항상 antitone"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "ℕ₀={0,1,2,…}에 usual order를 줄 때 f:ℕ₀→ℕ₀, f(n)=2n의 right adjoint g(m)는?",
      "why": "2n≤m iff n≤floor(m/2).",
      "choices": [
        "floor(m/2)",
        "2m",
        "ceil(m/2)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "power set에서 A⊆B일 때 intersection with fixed S의 성질은?",
      "why": "intersection은 monotone이다.",
      "choices": [
        "A∩S⊆B∩S",
        "A∩S⊇B∩S 항상",
        "두 intersection은 항상 같음"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Galois connection에서 left adjoint f는 존재하는 joins를 어떻게 처리하는가?",
      "why": "f(∨p_i)≤q와 각 f(p_i)≤q가 동치이다.",
      "choices": [
        "보존",
        "meets만 반드시 보존",
        "항상 모두 top으로 보냄"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.poset-adj.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "closure c의 fixed points p,q의 meet가 존재하면 c(p∧q)는?",
      "why": "monotonicity와 extensivity로 등호이다.",
      "choices": [
        "p∧q",
        "p∨q 항상",
        "top 항상"
      ],
      "answerIndex": 0
    }
  ],
  "next.martingale": [
    {
      "id": "next.martingale.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "filtration (F_t)의 정의는?",
      "why": "s≤t이면 F_s⊆F_t이다.",
      "choices": [
        "시간에 따라 증가하는 σ-algebras의 family",
        "감소하는 실수 수열",
        "독립 random variables의 모임"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "adapted process X의 조건은?",
      "why": "현재 정보에 대해 measurable이다.",
      "choices": [
        "각 X_t가 F_t-measurable",
        "각 X_t가 독립",
        "항상 continuous"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "discrete-time integrable martingale M의 조건은?",
      "why": "conditional expectation의 fair-game property이다.",
      "choices": [
        "E[M_(n+1)|F_n]=M_n 및 adapted",
        "E[M_(n+1)]=0만",
        "M_n이 항상 increasing"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "submartingale의 conditional expectation 부등식은?",
      "why": "조건부 평균이 감소하지 않는다.",
      "choices": [
        "E[X_(n+1)|F_n]≥X_n",
        "≤X_n",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "독립인 mean-zero integrable increments Y_i의 partial sums S_n은 natural filtration에서?",
      "why": "다음 increment의 conditional mean이 0이다.",
      "choices": [
        "martingale",
        "항상 deterministic",
        "strict supermartingale"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S₀=0인 fair ±1 increments random walk S_n에서 E[S_n²]는?",
      "why": "분산이 n이고 평균이 0이다.",
      "choices": [
        "n",
        "n²",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "S₀=0인 fair ±1 increments random walk에서 S_n²−n은?",
      "why": "E[(S_n+Y)²|F_n]=S_n²+1이다.",
      "choices": [
        "martingale",
        "항상 strictly increasing",
        "deterministic"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.martingale.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "martingale M이 integrable이고 M₀=5라면 E[M_n]은?",
      "why": "tower property로 expectation이 일정하다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    }
  ],
  "next.brownian": [
    {
      "id": "next.brownian.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "standard Brownian motion B_t의 increment B_t−B_s의 분포는?",
      "why": "s≤t에서 stationary Gaussian increments이다.",
      "choices": [
        "N(0,t−s)",
        "N(0,(t−s)²)",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.brownian.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Brownian motion의 sample path 조건은?",
      "why": "continuous modification을 표준으로 취한다.",
      "choices": [
        "거의 확실하게 continuous",
        "거의 확실하게 differentiable",
        "항상 piecewise constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.brownian.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Brownian motion의 independent increments란?",
      "why": "increments에 관한 독립성이다.",
      "choices": [
        "서로 겹치지 않는 시간구간의 increments가 독립",
        "모든 B_t들이 독립",
        "B_t가 시간에 무관"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.brownian.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "standard Brownian motion의 covariance Cov(B_s,B_t)는?",
      "why": "공통 increment의 variance이다.",
      "choices": [
        "min(s,t)",
        "max(s,t)",
        "st"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.brownian.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "E[B_3²]는?",
      "why": "B_3∼N(0,3)이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "next.brownian.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Var(B_5−B_2)는?",
      "why": "시간 차이이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "next.brownian.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Brownian scaling에서 c>0일 때 c⁻¹B_(c²t)의 law는?",
      "why": "Gaussian increments와 continuity를 확인한다.",
      "choices": [
        "standard Brownian motion",
        "drift c인 Brownian motion",
        "variance c²t인 과정"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.brownian.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "E[B_2 B_5]는?",
      "why": "B_5=B_2+(B_5−B_2)이고 독립 increment이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    }
  ],
  "next.ito": [
    {
      "id": "next.ito.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Itô integral ∫H dB의 L² construction에서 integrand의 기본 조건은?",
      "why": "현재 정보에 맞는 square integrability이다.",
      "choices": [
        "predictable이고 E∫H²dt<∞",
        "미분가능 deterministic 함수만",
        "모든 future-dependent process"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.ito.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "continuous semimartingale의 quadratic variation은 어떻게 정의되는가?",
      "why": "second-order path fluctuation을 측정한다.",
      "choices": [
        "mesh→0인 partitions에서 increment squares 합의 확률극한",
        "increments의 단순 합",
        "path length의 역수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.ito.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Brownian motion의 quadratic variation [B]_t는?",
      "why": "Brownian increments의 제곱합은 t로 수렴한다.",
      "choices": [
        "t",
        "0",
        "B_t² 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.ito.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Itô isometry의 형태는?",
      "why": "square-integrable integrand에 대한 등식이다.",
      "choices": [
        "E[(∫H dB)²]=E∫H²dt",
        "E∫H dB=E∫H dt",
        "두 norm은 항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.ito.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "∫₀² 3 dB_t의 variance는?",
      "why": "9·2이다.",
      "written": {
        "type": "integer",
        "expected": "18"
      }
    },
    {
      "id": "next.ito.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Itô formula로 d(B_t²)는?",
      "why": "quadratic variation term이 dt이다.",
      "choices": [
        "2B_t dB_t+dt",
        "2B_t dB_t만",
        "dt만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.ito.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "∫₀ᵗ B_s dB_s의 닫힌 표현은?",
      "why": "Itô formula를 적분한다.",
      "choices": [
        "(B_t²−t)/2",
        "B_t²/2",
        "tB_t"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.ito.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "square-integrable predictable H에 대한 ∫₀ᵀH dB의 expectation은?",
      "why": "Itô integral은 zero-mean martingale이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "next.markov": [
    {
      "id": "next.markov.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "time-homogeneous discrete Markov chain의 Markov property는?",
      "why": "현재 상태가 다음 상태 law를 결정한다.",
      "choices": [
        "현재 상태를 조건으로 미래의 다음 상태가 과거와 독립",
        "모든 상태가 독립",
        "transition이 항상 deterministic"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.markov.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite Markov transition matrix P의 row 조건은?",
      "why": "row가 probability distribution이다.",
      "choices": [
        "entries≥0이고 각 row sum=1",
        "각 column sum만 0",
        "P²=P 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.markov.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "stationary distribution π의 row-vector 조건은?",
      "why": "한 step 이후 분포가 유지된다.",
      "choices": [
        "πP=π",
        "Pπ=0 항상",
        "πP=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.markov.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite irreducible Markov chain에서 stationary distribution은?",
      "why": "finite irreducibility가 유일한 stationary law를 준다.",
      "choices": [
        "유일",
        "항상 존재하지 않음",
        "항상 uniform"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.markov.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "P=[[0,1],[1,0]]인 chain의 state period는?",
      "why": "짝수 시간에만 돌아온다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.markov.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "P=[[1/2,1/2],[1/4,3/4]]의 stationary distribution 첫 성분은?",
      "why": "π₁=π₁/2+(1−π₁)/4이다.",
      "written": {
        "type": "rational",
        "expected": "1/3"
      }
    },
    {
      "id": "next.markov.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "finite irreducible aperiodic chain에서 P^n의 각 row는?",
      "why": "finite ergodic theorem이다.",
      "choices": [
        "stationary distribution으로 수렴",
        "항상 initial state에 집중",
        "반드시 oscillate"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.markov.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "P=[[1,0],[1/3,2/3]]에서 absorbing state는?",
      "why": "첫 번째 row가 자기 자신으로 확률 1이다.",
      "choices": [
        "첫 번째 상태",
        "두 번째 상태",
        "둘 다"
      ],
      "answerIndex": 0
    }
  ],
  "next.rep-char": [
    {
      "id": "next.rep-char.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite-dimensional representation ρ of group G over C의 정의는?",
      "why": "군 곱을 linear automorphism의 합성으로 보존한다.",
      "choices": [
        "group homomorphism G→GL(V)",
        "arbitrary map G→V",
        "모든 g가 scalar여야 함"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.rep-char.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "representation character χ의 정의는?",
      "why": "trace function이다.",
      "choices": [
        "χ(g)=tr ρ(g)",
        "χ(g)=det ρ(g)만",
        "χ(g)=rank ρ(g)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.rep-char.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "같은 군 G의 두 표현 (V,ρ_V),(W,ρ_W) 사이의 linear map T:V→W가 intertwiner일 조건은?",
      "why": "G-action과 교환하는 linear map이다.",
      "choices": [
        "Tρ_V(g)=ρ_W(g)T",
        "Tρ_V(g)=0 항상",
        "T가 반드시 invertible"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.rep-char.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "χ는 conjugacy class 위에서 왜 일정한가?",
      "why": "ρ(hgh⁻¹)=ρ(h)ρ(g)ρ(h)⁻¹이다.",
      "choices": [
        "similar matrices의 trace가 같음",
        "모든 matrices가 diagonal",
        "trace가 항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.rep-char.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "dimension 7 representation의 χ(e)는?",
      "why": "identity matrix의 trace이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "next.rep-char.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "V,W의 characters χ,ψ에 대해 V⊕W의 character는?",
      "why": "block diagonal trace이다.",
      "choices": [
        "χ+ψ",
        "χψ",
        "χ−ψ"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.rep-char.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "complex representation V의 dual character χ*는 finite G에서?",
      "why": "χ(g⁻¹)=overline χ(g)이다.",
      "choices": [
        "χ의 복소켤레",
        "항상 −χ",
        "항상 χ²"
      ],
      "answerIndex": 0
    }
  ],
  "next.modular-rep": [
    {
      "id": "next.modular-rep.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "G-representation의 invariant subspace W란?",
      "why": "action 아래 닫혀 있다.",
      "choices": [
        "모든 g에서 ρ(g)W⊆W",
        "모든 g에서 ρ(g)W=0",
        "W가 반드시 1차원"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.modular-rep.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "irreducible representation의 정의는?",
      "why": "nontrivial proper invariant subspace가 없다.",
      "choices": [
        "nonzero이고 invariant subspaces가 0과 전체뿐",
        "모든 g가 다른 matrix",
        "dimension이 반드시 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.modular-rep.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "indecomposable module의 정의는?",
      "why": "simple보다 약한 조건이다.",
      "choices": [
        "두 nonzero submodules의 direct sum으로 분해 불가능",
        "항상 simple",
        "항상 cyclic"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.modular-rep.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Maschke theorem의 field characteristic 가정은?",
      "why": "averaging에 |G|의 역원이 필요하다.",
      "choices": [
        "char k가 |G|를 나누지 않음",
        "char k=|G|만",
        "char k가 반드시 양수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.modular-rep.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C₂의 complex irreducible representation 수는?",
      "why": "abelian group의 두 characters이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.modular-rep.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₂[C₂]에서 g²=1일 때 (g−1)²는?",
      "why": "g²−2g+1=0 in characteristic 2이다.",
      "choices": [
        "0",
        "g−1",
        "1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.modular-rep.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "F_p[C_p]가 semisimple인가?",
      "why": "nonzero nilpotent radical (g−1)이 존재한다.",
      "choices": [
        "아니다",
        "그렇다",
        "p=2일 때만 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.modular-rep.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "complex irreducible V의 equivariant endomorphism은?",
      "why": "Schur lemma이다.",
      "choices": [
        "scalar multiple of identity",
        "항상 zero",
        "모든 linear map"
      ],
      "answerIndex": 0
    }
  ],
  "next.compact-lie": [
    {
      "id": "next.compact-lie.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Lie group의 기본 정의는?",
      "why": "곱셈과 역원 사상이 smooth이다.",
      "choices": [
        "smooth manifold이면서 group operations가 smooth",
        "finite group만",
        "arbitrary topological space with multiplication"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.compact-lie.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact group의 normalized Haar measure 조건은?",
      "why": "left invariance와 total mass 1이다.",
      "choices": [
        "left-invariant probability measure",
        "항상 counting measure",
        "모든 point에 질량 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.compact-lie.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "maximal torus of compact connected Lie group이란?",
      "why": "torus subgroup의 최대성이다.",
      "choices": [
        "포함에 대해 maximal인 connected compact abelian Lie subgroup",
        "모든 finite subgroups의 합",
        "center 전체 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.compact-lie.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact group의 finite-dimensional complex continuous representation은 어떤 inner product에 대해 unitary로 만들 수 있는가?",
      "why": "Haar measure로 평균낸다.",
      "choices": [
        "G-invariant positive inner product",
        "항상 불가능",
        "원래 임의 inner product가 반드시 invariant"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.compact-lie.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "SU(2)의 real manifold dimension은?",
      "why": "traceless skew-Hermitian 2×2 matrices의 real dimension이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "next.compact-lie.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "U(1)의 normalized Haar measure에서 z↦z³의 적분은?",
      "why": "nontrivial character의 평균은 0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "next.compact-lie.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "compact group G의 유한차원 continuous complex representation ρ에 대해 normalized Haar measure로 P=∫ρ(g)dg를 정의하면 image는?",
      "why": "Haar invariance로 projection onto fixed vectors이다.",
      "choices": [
        "G-invariant vectors",
        "항상 전체 V",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.compact-lie.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "SU(2)의 standard maximal torus dimension은?",
      "why": "diag(e^{it},e^{−it})이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "next.induced": [
    {
      "id": "next.induced.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite group induction Ind_H^G V의 group algebra 표현은?",
      "why": "extension of scalars이다.",
      "choices": [
        "kG⊗_{kH}V",
        "kH⊗_{kG}V",
        "V/H 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.induced.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "restriction Res_H^G W는 무엇인가?",
      "why": "representation의 domain group만 바꾼다.",
      "choices": [
        "같은 vector space에서 action을 H로 제한",
        "H-fixed vectors만",
        "H-orbits의 quotient"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.induced.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite group H≤G의 induction과 restriction에 대한 Frobenius reciprocity의 표준 Hom isomorphism은?",
      "why": "induction이 restriction의 left adjoint이다.",
      "choices": [
        "Hom_G(Ind_H^G V,W)≅Hom_H(V,Res_H^G W)",
        "Hom_G(V,W)≅Hom_H(V,W) 항상",
        "Hom_G(W,W)=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.induced.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite G에서 dim Ind_H^G V는?",
      "why": "coset representatives가 kG의 right kH basis를 준다.",
      "choices": [
        "[G:H]dim V",
        "dim V/[G:H]",
        "|H|dim V 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.induced.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "|G|=24, |H|=6, dim V=3의 induced dimension은?",
      "why": "index 4에 3을 곱한다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    },
    {
      "id": "next.induced.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "자명 subgroup에서 trivial 1-dimensional representation을 induce하면?",
      "why": "kG⊗_k k≅kG이다.",
      "choices": [
        "regular representation",
        "trivial representation 항상",
        "sign representation 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.induced.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "H=G이면 induction과 restriction은?",
      "why": "extension과 restriction이 같은 algebra에 대해 이루어진다.",
      "choices": [
        "둘 다 identity와 자연동형",
        "둘 다 zero",
        "둘 다 dimension을 두 배로"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.induced.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "trivial H-representation의 induced G-representation은 어떤 permutation module인가?",
      "why": "basis가 left cosets로 indexed된다.",
      "choices": [
        "coset space G/H의 permutation module",
        "G 자체 항상",
        "H 자체"
      ],
      "answerIndex": 0
    }
  ],
  "next.elliptic-curve": [
    {
      "id": "next.elliptic-curve.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "char k≠2,3에서 short Weierstrass equation y²=x³+ax+b가 nonsingular이기 위한 조건은?",
      "why": "discriminant가 0이 아니어야 한다.",
      "choices": [
        "4a³+27b²≠0",
        "a=b=0",
        "a≠0만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.elliptic-curve.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "elliptic curve의 group identity는 표준 projective model에서?",
      "why": "Weierstrass model의 infinity point이다.",
      "choices": [
        "point at infinity O",
        "(0,0) 항상",
        "모든 point"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.elliptic-curve.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "elliptic curve에서 torsion point란?",
      "why": "group law에 대한 finite order이다.",
      "choices": [
        "어떤 positive integer n에 대해 nP=O",
        "항상 O만",
        "좌표가 정수인 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.elliptic-curve.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "short Weierstrass equation에서 P=(x,y)의 inverse는?",
      "why": "vertical line에서 세 번째 교점은 O이다.",
      "choices": [
        "(x,−y)",
        "(−x,y)",
        "(y,x)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.elliptic-curve.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "E:y²=x³−x에서 (0,0)의 위수는?",
      "why": "자신이 inverse이며 O가 아니다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.elliptic-curve.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₅ 위 E:y²=x³−x의 affine points 수는?",
      "why": "x=0,1,4에서 한 점씩, x=2,3에서 두 점씩이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "next.elliptic-curve.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "같은 E(F₅)의 projective points 수는?",
      "why": "affine 7개와 O 하나이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    },
    {
      "id": "next.elliptic-curve.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "E:y²=x³+1에서 P=(0,1), 접선 slope는?",
      "why": "(3x²)/(2y)=0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "next.asymptotic": [
    {
      "id": "next.asymptotic.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "f(x)=O(g(x)) as x→∞의 정의는?",
      "why": "비율의 절댓값이 eventually bounded이다.",
      "choices": [
        "충분히 큰 x에서 |f(x)|≤C|g(x)|인 C 존재",
        "f/g→0만",
        "항상 f=g"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.asymptotic.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "f(x)=o(g(x)) as x→∞의 의미는?",
      "why": "little-o는 상대적으로 무시 가능함을 뜻한다.",
      "choices": [
        "f/g→0 (g eventually nonzero)",
        "f/g→1",
        "f/g→∞"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.asymptotic.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "g가 eventually nonzero일 때 x→∞에서 f(x)∼g(x)의 정의는?",
      "why": "leading relative behavior가 같다.",
      "choices": [
        "f/g→1",
        "f−g→0만",
        "f/g→0"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.asymptotic.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "asymptotic expansion은 항상 convergent series인가?",
      "why": "finite truncation의 remainder control이 핵심이다.",
      "choices": [
        "아니다",
        "그렇다",
        "항이 finite일 때만 의미 있음"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.asymptotic.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "(x²+3x+1)/x²의 x→∞ 극한은?",
      "why": "낮은 차수 항이 소멸한다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.asymptotic.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "sin x∼x는 x→0에서 성립하는가?",
      "why": "sin x/x→1이다.",
      "choices": [
        "그렇다",
        "아니다",
        "x→∞에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.asymptotic.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "f∼g, g∼h이고 분모가 eventually nonzero이면?",
      "why": "두 ratio를 곱하면 1이다.",
      "choices": [
        "f∼h",
        "f=o(h)",
        "f/h→2"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.asymptotic.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "e⁻ˣ는 x→∞에서 x⁻³에 대해?",
      "why": "exponential decay가 polynomial decay보다 빠르다.",
      "choices": [
        "o(x⁻³)",
        "∼x⁻³",
        "x⁻³=o(e⁻ˣ)"
      ],
      "answerIndex": 0
    }
  ],
  "next.projective": [
    {
      "id": "next.projective.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "real projective space RPⁿ의 point는?",
      "why": "nonzero vectors modulo nonzero scalar이다.",
      "choices": [
        "R^(n+1)의 1차원 linear subspace",
        "Rⁿ의 unit vector 자체",
        "R^(n+1)의 모든 vector"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.projective.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "homogeneous coordinates [x:y:z]의 equivalence는?",
      "why": "같은 line을 나타내는 비례좌표이다.",
      "choices": [
        "nonzero scalar λ에 대해 [λx:λy:λz]=[x:y:z]",
        "각 좌표를 독립적으로 scale 가능",
        "0 vector도 허용"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.projective.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "projective line in RP²는 어떤 linear condition으로 주어지는가?",
      "why": "2차원 vector subspace의 projectivization이다.",
      "choices": [
        "ax+by+cz=0, (a,b,c)≠0",
        "x²+y²+z²=1",
        "z=0만"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.projective.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "RP²의 서로 다른 두 projective lines는 몇 점에서 만나는가?",
      "why": "두 2-plane의 교집합은 정확히 1차원이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.projective.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "[2:4:6]과 같은 projective point는?",
      "why": "전체를 2로 나눈다.",
      "choices": [
        "[1:2:3]",
        "[2:4:3]",
        "[0:0:0]"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.projective.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "RP²의 affine chart z≠0에서 [3:6:3]의 좌표는?",
      "why": "z로 나눈다.",
      "choices": [
        "(1,2)",
        "(3,6)",
        "(2,1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.projective.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "affine plane에서 서로 평행한 distinct lines의 projective closures는?",
      "why": "공통 direction이 infinity point가 된다.",
      "choices": [
        "line at infinity에서 만난다",
        "여전히 만나지 않는다",
        "항상 affine origin에서 만난다"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.projective.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "RP⁴의 real dimension은?",
      "why": "nonzero vectors modulo 1-dimensional scalar action이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    }
  ],
  "next.pigeonhole": [
    {
      "id": "next.pigeonhole.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "pigeonhole principle의 표준 형태는?",
      "why": "총 물체 수가 상자 수보다 크다.",
      "choices": [
        "n+1개 물체를 n개 상자에 넣으면 어떤 상자에 둘 이상",
        "모든 상자에 정확히 하나",
        "항상 빈 상자가 존재"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pigeonhole.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "generalized pigeonhole principle의 상계 보장 형태는?",
      "why": "평균보다 작게만 배정할 수 없다.",
      "choices": [
        "N개를 k개 상자에 넣으면 어떤 상자에 ceil(N/k)개 이상",
        "어떤 상자에 floor(N/k)개 미만 반드시",
        "항상 모두 같은 수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pigeonhole.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "invariant of a move란?",
      "why": "state transformation에 보존되는 양이다.",
      "choices": [
        "허용된 move 아래 값이 변하지 않는 양",
        "모든 move에서 증가하는 양",
        "초기 상태만의 이름"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pigeonhole.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "monovariant란?",
      "why": "termination 등의 증명에 활용한다.",
      "choices": [
        "허용 move마다 한 방향으로 변하는 양",
        "항상 일정한 양만",
        "반드시 무한대인 양"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pigeonhole.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "13명 중 같은 생월을 갖는 사람이 최소 몇 명 존재하는가?",
      "why": "12개 생월에 13명을 배치한다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "next.pigeonhole.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "52개 정수를 mod 7로 분류할 때 어떤 residue class에 최소 몇 개가 있는가?",
      "why": "ceil(52/7)=8이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    },
    {
      "id": "next.pigeonhole.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "1부터 10까지 서로 다른 정수 6개를 선택하면 합이 11인 두 수가 반드시 존재하는가?",
      "why": "(1,10),…,(5,6)의 다섯 쌍에 여섯 개를 고른다.",
      "choices": [
        "그렇다",
        "아니다",
        "7개부터 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pigeonhole.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "정수 8개에서 mod 7 residue가 같은 두 수의 차는?",
      "why": "같은 residue이면 difference가 0 mod 7이다.",
      "choices": [
        "7의 배수",
        "항상 7",
        "홀수 항상"
      ],
      "answerIndex": 0
    }
  ],
  "next.euclid": [
    {
      "id": "next.euclid.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "gcd(a,b)의 표준 양의 정수 정의는?",
      "why": "common divisors 중 greatest이다.",
      "choices": [
        "a,b를 모두 나누는 최대 양의 정수 (둘 다 0 제외)",
        "a,b의 최소 공배수",
        "a+b 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.euclid.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "두 정수 a,b가 coprime이라는 조건은?",
      "why": "공약수가 1뿐이다.",
      "choices": [
        "gcd(a,b)=1",
        "a와 b가 모두 prime",
        "a≠b"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.euclid.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "a≡b mod m (m≥1)의 정의는?",
      "why": "같은 residue class의 조건이다.",
      "choices": [
        "m divides a−b",
        "m divides a+b 항상",
        "a=b 반드시"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.euclid.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Euclidean algorithm의 핵심 gcd 등식은?",
      "why": "공약수 집합이 같다.",
      "choices": [
        "gcd(a,b)=gcd(b,a mod b) (b>0)",
        "gcd(a,b)=a+b",
        "gcd(a,b)=ab"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.euclid.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "gcd(252,105)는?",
      "why": "252=2·105+42, 105=2·42+21이다.",
      "written": {
        "type": "integer",
        "expected": "21"
      }
    },
    {
      "id": "next.euclid.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "35와 64의 gcd는?",
      "why": "35=5·7, 64=2⁶이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "next.euclid.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "gcd(a,b)=1이고 a|bc이면 무엇이 따라오는가?",
      "why": "Bezout identity에 c를 곱한다.",
      "choices": [
        "a|c",
        "b|c",
        "c|a 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.euclid.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "7의 mod 26 multiplicative inverse 중 0≤x<26인 것은?",
      "why": "7·15=105≡1 mod 26이다.",
      "written": {
        "type": "integer",
        "expected": "15"
      }
    }
  ],
  "next.pythagoras": [
    {
      "id": "next.pythagoras.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Pythagorean triple의 정의는?",
      "why": "직각삼각형의 정수 변 길이이다.",
      "choices": [
        "positive integers (a,b,c) with a²+b²=c²",
        "a+b=c인 정수 세 개",
        "모두 prime인 세 수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pythagoras.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "primitive Pythagorean triple의 조건은?",
      "why": "공통 정수 factor가 없다.",
      "choices": [
        "gcd(a,b,c)=1",
        "a,b,c가 모두 홀수",
        "c가 prime이어야 함"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pythagoras.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Euclidean 직각삼각형의 hypotenuse는?",
      "why": "Pythagorean identity의 c이다.",
      "choices": [
        "직각의 맞은편 변",
        "가장 짧은 변",
        "임의의 변"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pythagoras.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "primitive Pythagorean triple의 두 legs의 parity는?",
      "why": "둘 다 홀수이면 제곱합이 2 mod 4, 둘 다 짝수이면 nonprimitive이다.",
      "choices": [
        "한 짝수와 한 홀수",
        "둘 다 홀수",
        "둘 다 짝수"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pythagoras.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "legs 8,15의 hypotenuse는?",
      "why": "64+225=289이다.",
      "written": {
        "type": "integer",
        "expected": "17"
      }
    },
    {
      "id": "next.pythagoras.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclid formula m=5,n=2의 hypotenuse m²+n²는?",
      "why": "25+4=29이다.",
      "written": {
        "type": "integer",
        "expected": "29"
      }
    },
    {
      "id": "next.pythagoras.q07",
      "language": "ko",
      "difficulty": 3,
      "prompt": "primitive triple에서 hypotenuse c가 even일 수 있는가?",
      "why": "한 leg가 odd이고 다른 leg가 even이므로 c² odd이다.",
      "choices": [
        "아니다",
        "그렇다",
        "두 legs가 홀수일 때 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "next.pythagoras.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "m=4,n=1의 Euclid formula에서 두 legs의 합은?",
      "why": "m²−n²=15, 2mn=8이다.",
      "written": {
        "type": "integer",
        "expected": "23"
      }
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "carmo-rg/1": [
    "next.riemann-metric"
  ],
  "petersen/1": [
    "next.riemann-metric"
  ],
  "jost/1": [
    "next.riemann-metric"
  ],
  "chavel/1": [
    "next.riemann-metric"
  ],
  "gallot/2": [
    "next.riemann-metric"
  ],
  "carmo-rg/2": [
    "next.connection"
  ],
  "jost/4": [
    "next.connection"
  ],
  "petersen/2": [
    "next.connection"
  ],
  "carmo-rg/4": [
    "next.curvature"
  ],
  "petersen/3": [
    "next.curvature"
  ],
  "chavel/2": [
    "next.curvature"
  ],
  "gallot/3": [
    "next.curvature"
  ],
  "carmo-rg/3": [
    "next.geodesic"
  ],
  "carmo-rg/7": [
    "next.geodesic"
  ],
  "petersen/5": [
    "next.geodesic"
  ],
  "jost/6": [
    "next.geodesic"
  ],
  "cheeger-ebin/1": [
    "next.geodesic"
  ],
  "gp/1": [
    "next.smooth"
  ],
  "marg/3": [
    "next.smooth"
  ],
  "carmo/3": [
    "next.smooth"
  ],
  "morita/1": [
    "next.smooth"
  ],
  "gallot/1": [
    "next.smooth"
  ],
  "carmo-rg/0": [
    "next.smooth"
  ],
  "gp/2": [
    "next.transverse"
  ],
  "gp/3": [
    "next.transverse"
  ],
  "marg/7": [
    "next.transverse"
  ],
  "carmo/1": [
    "next.forms"
  ],
  "carmo/4": [
    "next.forms"
  ],
  "gp/4": [
    "next.forms"
  ],
  "morita/2": [
    "next.forms"
  ],
  "spivak-com/4": [
    "next.forms"
  ],
  "spivak-com/5": [
    "next.forms"
  ],
  "zorich2/12": [
    "next.forms"
  ],
  "morita/3": [
    "next.derham"
  ],
  "forster/1": [
    "next.riemann-surface"
  ],
  "forster/2": [
    "next.riemann-surface"
  ],
  "fk/1": [
    "next.riemann-surface"
  ],
  "freitag2/1": [
    "next.riemann-surface"
  ],
  "donaldson/3": [
    "next.riemann-surface"
  ],
  "donaldson/4": [
    "next.riemann-surface"
  ],
  "varolin/2": [
    "next.riemann-surface"
  ],
  "shaf/3": [
    "next.divisor"
  ],
  "varolin/4": [
    "next.divisor"
  ],
  "griffiths-harris/2": [
    "next.divisor"
  ],
  "mccleary/2": [
    "next.spectral-sequence"
  ],
  "mccleary/3": [
    "next.spectral-sequence"
  ],
  "dk/9": [
    "next.spectral-sequence"
  ],
  "fomenko-fuchs/3": [
    "next.spectral-sequence"
  ],
  "switzer/4": [
    "next.fibration"
  ],
  "dk/6": [
    "next.fibration"
  ],
  "switzer/2": [
    "next.homotopy"
  ],
  "switzer/3": [
    "next.homotopy"
  ],
  "fomenko-fuchs/1": [
    "next.homotopy"
  ],
  "swan/3": [
    "next.kzero"
  ],
  "kbook/2": [
    "next.kzero"
  ],
  "milnor-k/1": [
    "next.kzero"
  ],
  "rosenberg/1": [
    "next.kzero"
  ],
  "srinivas/1": [
    "next.kzero"
  ],
  "karoubi/2": [
    "next.kzero"
  ],
  "karoubi/1": [
    "next.vector-bundle"
  ],
  "kbook/1": [
    "next.vector-bundle"
  ],
  "dk/4": [
    "next.vector-bundle"
  ],
  "morita/5": [
    "next.vector-bundle"
  ],
  "jost/2": [
    "next.vector-bundle"
  ],
  "bor2/1": [
    "next.abelian-cat"
  ],
  "riehl-cht/1": [
    "next.kan"
  ],
  "fong-spivak/1": [
    "next.poset-adj"
  ],
  "durrett/4": [
    "next.martingale"
  ],
  "karatzas-shreve/1": [
    "next.martingale"
  ],
  "legall/3": [
    "next.martingale"
  ],
  "revuz-yor/2": [
    "next.martingale"
  ],
  "kallenberg/9": [
    "next.martingale"
  ],
  "durrett/7": [
    "next.brownian"
  ],
  "karatzas-shreve/2": [
    "next.brownian"
  ],
  "legall/2": [
    "next.brownian"
  ],
  "karatzas-shreve/3": [
    "next.ito"
  ],
  "legall/5": [
    "next.ito"
  ],
  "oksendal/3": [
    "next.ito"
  ],
  "oksendal/4": [
    "next.ito"
  ],
  "revuz-yor/4": [
    "next.ito"
  ],
  "levin-peres/1": [
    "next.markov"
  ],
  "levin-peres/4": [
    "next.markov"
  ],
  "durrett/5": [
    "next.markov"
  ],
  "kallenberg/11": [
    "next.markov"
  ],
  "feller2/10": [
    "next.markov"
  ],
  "jl/3": [
    "next.rep-char"
  ],
  "jl/12": [
    "next.rep-char"
  ],
  "isaacs-ct/2": [
    "next.rep-char"
  ],
  "curtis-reiner/5": [
    "next.rep-char"
  ],
  "simon-rep/2": [
    "next.rep-char"
  ],
  "simon-rep/3": [
    "next.rep-char"
  ],
  "sepanski/2": [
    "next.rep-char"
  ],
  "btd/2": [
    "next.rep-char"
  ],
  "knapp-rtsg/4": [
    "next.rep-char"
  ],
  "alperin/1": [
    "next.modular-rep"
  ],
  "alperin/3": [
    "next.modular-rep"
  ],
  "alperin/4": [
    "next.modular-rep"
  ],
  "jl/4": [
    "next.modular-rep"
  ],
  "jl/5": [
    "next.modular-rep"
  ],
  "jl/8": [
    "next.modular-rep"
  ],
  "jl/9": [
    "next.modular-rep"
  ],
  "curtis-reiner/4": [
    "next.modular-rep"
  ],
  "curtis-reiner/12": [
    "next.modular-rep"
  ],
  "sepanski/1": [
    "next.compact-lie"
  ],
  "sepanski/3": [
    "next.compact-lie"
  ],
  "sepanski/5": [
    "next.compact-lie"
  ],
  "btd/1": [
    "next.compact-lie"
  ],
  "btd/3": [
    "next.compact-lie"
  ],
  "btd/4": [
    "next.compact-lie"
  ],
  "simon-rep/7": [
    "next.compact-lie"
  ],
  "isaacs-ct/5": [
    "next.induced"
  ],
  "curtis-reiner/6": [
    "next.induced"
  ],
  "curtis-reiner/7": [
    "next.induced"
  ],
  "alperin/8": [
    "next.induced"
  ],
  "simon-rep/5": [
    "next.induced"
  ],
  "silverman-tate/1": [
    "next.elliptic-curve"
  ],
  "silverman-tate/2": [
    "next.elliptic-curve"
  ],
  "silverman-tate/4": [
    "next.elliptic-curve"
  ],
  "olver-asym/1": [
    "next.asymptotic"
  ],
  "olver-asym/3": [
    "next.asymptotic"
  ],
  "hilbert-cohnvossen/3": [
    "next.projective"
  ],
  "courant-robbins/4": [
    "next.projective"
  ],
  "stillwell-history/8": [
    "next.projective"
  ],
  "engel-pss/4": [
    "next.pigeonhole"
  ],
  "zeitz-acps/6": [
    "next.pigeonhole"
  ],
  "stillwell-elements/7": [
    "next.pigeonhole"
  ],
  "katz-history/2": [
    "next.euclid"
  ],
  "kline-mt/4": [
    "next.euclid"
  ],
  "stillwell-history/3": [
    "next.euclid"
  ],
  "courant-robbins/1": [
    "next.euclid"
  ],
  "stillwell-elements/2": [
    "next.euclid"
  ],
  "zeitz-acps/7": [
    "next.euclid"
  ],
  "stillwell-history/1": [
    "next.pythagoras"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
