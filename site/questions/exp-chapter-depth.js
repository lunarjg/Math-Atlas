// Selected chapter objectives: standard definitions, original exercises and targeted reuse of existing banks.
'use strict';
(()=>{
const banks={
  "fill.jacobi": [
    {
      "id": "fill.jacobi.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Jacobi field J along geodesic γ의 방정식은? (R(X,Y)=[∇_X,∇_Y]−∇_[X,Y] convention)",
      "why": "geodesic variation의 변분벡터장이 만족하는 ODE이다.",
      "choices": [
        "D_t²J+R(J,γ')γ'=0",
        "D_tJ=0 항상",
        "D_t²J=J 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.jacobi.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "geodesic γ의 γ(0),γ(a)가 conjugate라는 조건은?",
      "why": "Jacobi field의 endpoint 조건이다.",
      "choices": [
        "두 endpoint에서 0인 nonzero Jacobi field가 존재",
        "두 점이 서로 같음",
        "모든 geodesic이 두 점을 이음"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.jacobi.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Jacobi field의 initial data는?",
      "why": "second order linear ODE의 초기조건이다.",
      "choices": [
        "J(0)와 D_tJ(0)",
        "J(0)만 항상 충분",
        "γ(0)만"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.jacobi.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Euclidean 공간의 straight geodesic을 따른 Jacobi field를 parallel frame에서 표현한 형태는?",
      "why": "curvature가 0이므로 J''=0이다.",
      "choices": [
        "J(t)=A+tB",
        "J(t)=e^tA 항상",
        "J(t)=sin(t)A 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.jacobi.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean geodesic에서 J(0)=J(2)=0이면 J는?",
      "why": "일차함수가 서로 다른 두 점에서 0이다.",
      "choices": [
        "identically zero",
        "항상 nonzero",
        "항상 periodic"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.jacobi.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "단위 round sphere의 unit-speed geodesic에서 perpendicular Jacobi field J(t)=sin(t)E(t), E parallel nonzero이면 첫 양의 zero는?",
      "why": "scalar equation j''+j=0이다.",
      "choices": [
        "π",
        "π/2",
        "2π"
      ],
      "answerIndex": 0
    }
  ],
  "fill.submanifold": [
    {
      "id": "fill.submanifold.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "isometric immersion F:M→N의 metric 조건은?",
      "why": "tangent metric을 보존한다.",
      "choices": [
        "F*g_N=g_M",
        "항상 surjective",
        "항상 global distance-preserving"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.submanifold.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian submanifold의 second fundamental form II(X,Y)의 정의는?",
      "why": "ambient derivative에서 extrinsic normal part를 취한다.",
      "choices": [
        "ambient covariant derivative의 normal component",
        "tangential component만",
        "Lie bracket 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.submanifold.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "totally geodesic submanifold의 second fundamental form 조건은?",
      "why": "intrinsic geodesics가 ambient geodesics로 남는다.",
      "choices": [
        "II=0",
        "II가 항상 invertible",
        "II(X,Y)=g(X,Y) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.submanifold.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Euclidean affine linear subspace의 second fundamental form은?",
      "why": "tangent vectors의 derivative가 subspace 안에 있다.",
      "choices": [
        "0",
        "항상 identity",
        "항상 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.submanifold.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R³의 unit sphere에서 principal curvatures의 절댓값은?",
      "why": "부호는 normal convention에 의존하나 절댓값은 1이다.",
      "choices": [
        "둘 다 1",
        "둘 다 0",
        "하나는 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.submanifold.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Euclidean R³의 radius 2 원기둥에서 Gaussian curvature는?",
      "why": "principal curvatures 중 하나가 0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "fill.spaceform": [
    {
      "id": "fill.spaceform.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemannian space form의 표준 조건은?",
      "why": "모든 점과 2-plane에서 sectional curvature가 일정하다.",
      "choices": [
        "complete connected manifold with constant sectional curvature",
        "constant scalar curvature만",
        "항상 compact simply connected"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.spaceform.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "sectional curvature K=0인 Riemannian manifold의 표준 용어는?",
      "why": "Riemann curvature tensor가 0이다.",
      "choices": [
        "flat",
        "minimal",
        "symplectic"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.spaceform.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "round n-sphere radius r의 metric은 어디에서 유도되는가?",
      "why": "standard embedding의 induced metric이다.",
      "choices": [
        "Euclidean R^(n+1)의 metric을 restriction",
        "항상 hyperbolic metric",
        "arbitrary Lorentz metric"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.spaceform.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complete simply connected constant curvature K<0 공간은?",
      "why": "space form classification이다.",
      "choices": [
        "적절히 scale된 hyperbolic space",
        "round sphere",
        "flat torus"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.spaceform.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "반지름 3인 round S⁴의 sectional curvature는?",
      "why": "1/r²이다.",
      "written": {
        "type": "rational",
        "expected": "1/9"
      }
    },
    {
      "id": "fill.spaceform.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "dimension 5인 curvature −1 space form의 scalar curvature는?",
      "why": "n(n−1)K=−20이다.",
      "written": {
        "type": "integer",
        "expected": "-20"
      }
    }
  ],
  "fill.hodge": [
    {
      "id": "fill.hodge.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "oriented Riemannian n-manifold의 Hodge star가 k-form을 보내는 차수는?",
      "why": "metric과 orientation으로 exterior power의 duality를 정한다.",
      "choices": [
        "n−k",
        "k+1",
        "k−1"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hodge.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Hodge Laplacian의 표준 nonnegative convention은?",
      "why": "δ는 d의 formal adjoint이다.",
      "choices": [
        "Δ=dδ+δd",
        "Δ=d²",
        "Δ=d+δ"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hodge.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "harmonic differential form의 정의는?",
      "why": "Hodge Laplacian의 kernel이다.",
      "choices": [
        "Δα=0",
        "dα=0만",
        "α가 exact이면 충분"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hodge.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed oriented Riemannian manifold의 harmonic form은?",
      "why": "(Δα,α)=‖dα‖²+‖δα‖²이다.",
      "choices": [
        "closed이고 coclosed",
        "항상 exact",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hodge.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "standard orientation의 Euclidean R²에서 *dx는?",
      "why": "dx∧*dx=dx∧dy이다.",
      "choices": [
        "dy",
        "−dy",
        "dx"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hodge.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "closed oriented manifold의 exact harmonic form은?",
      "why": "exact form은 harmonic forms에 직교한다.",
      "choices": [
        "zero",
        "항상 nonzero",
        "아무 closed form"
      ],
      "answerIndex": 0
    }
  ],
  "fill.characteristic": [
    {
      "id": "fill.characteristic.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "real vector bundle E의 ith Stiefel–Whitney class가 속하는 군은?",
      "why": "mod 2 characteristic class이다.",
      "choices": [
        "H^i(B;Z/2)",
        "H^i(B;Z) 항상",
        "H_i(B;R)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.characteristic.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex vector bundle E의 ith Chern class가 속하는 군은?",
      "why": "even degree integral cohomology class이다.",
      "choices": [
        "H^{2i}(B;Z)",
        "H^i(B;Z/2)",
        "H_i(B;Z)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.characteristic.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "하나의 characteristic class c에 대한 pullback naturality 조건은?",
      "why": "pullback과 characteristic class가 commute한다.",
      "choices": [
        "c(f*E)=f*c(E)",
        "c(f*E)=0 항상",
        "c(E)=f 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.characteristic.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "total Stiefel–Whitney class의 Whitney sum formula는?",
      "why": "cup product로 total class를 곱한다.",
      "choices": [
        "w(E⊕F)=w(E)w(F)",
        "w(E⊕F)=w(E)+w(F)",
        "w(E⊕F)=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.characteristic.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rank 2 complex bundle의 c₃는?",
      "why": "rank를 넘는 Chern class는 0이다.",
      "choices": [
        "0",
        "c₁",
        "항상 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.characteristic.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "real line bundles L,M에서 w₁(L⊕M)는?",
      "why": "Whitney formula의 degree 1 term이다.",
      "choices": [
        "w₁(L)+w₁(M)",
        "w₁(L)w₁(M)",
        "0 항상"
      ],
      "answerIndex": 0
    }
  ],
  "fill.chain": [
    {
      "id": "fill.chain.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "chain complex (C_n,d_n)의 defining identity는?",
      "why": "boundaries가 cycles에 포함된다.",
      "choices": [
        "d_(n−1) d_n=0",
        "d_n²=id 항상",
        "모든 d_n이 injective"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.chain.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "nth homology group H_n(C)의 정의는?",
      "why": "cycles modulo boundaries이다.",
      "choices": [
        "ker d_n / im d_(n+1)",
        "im d_n / ker d_(n+1)",
        "C_n 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.chain.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "chain map f:C→D의 differential compatibility는?",
      "why": "differentials와 commute한다.",
      "choices": [
        "d_D f_n=f_(n−1)d_C",
        "모든 f_n이 zero",
        "f_n이 항상 isomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.chain.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "exact chain complex의 모든 homology groups는?",
      "why": "image와 kernel이 일치한다.",
      "choices": [
        "zero",
        "항상 Z",
        "항상 C_n"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.chain.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "chain complex 0→Z --×4→ Z→0에서 오른쪽 Z가 degree 0이면 H_0는?",
      "why": "degree 0 kernel 전체를 4Z로 나눈다.",
      "choices": [
        "Z/4",
        "0",
        "Z"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.chain.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "chain complex of vector spaces에서 dim C_n=7, rank d_n=2, rank d_(n+1)=3이면 dim H_n은?",
      "why": "nullity 5에서 boundary dimension 3을 뺀다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    }
  ],
  "fill.cup": [
    {
      "id": "fill.cup.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cohomology cup product의 degree는?",
      "why": "graded multiplication이다.",
      "choices": [
        "H^p×H^q→H^{p+q}",
        "H^p×H^q→H^{p−q}",
        "항상 H^0"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.cup.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "commutative coefficient ring에 대한 cohomology ring에서 degrees p,q인 homogeneous classes a,b의 graded commutativity 부호는?",
      "why": "a,b의 degrees p,q를 곱한다.",
      "choices": [
        "a∪b=(−1)^{pq} b∪a",
        "a∪b=−b∪a 항상",
        "a∪b=b∪a 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.cup.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "두 코호몰로지 클래스 a∈H^p(X), b∈H^q(Y)의 외적은 어느 군에 속하는가?",
      "why": "두 사영을 따라 각 원소를 X×Y로 당겨온 뒤 컵곱을 취하므로 차수가 더해진다.",
      "choices": [
        "H^{p+q}(X×Y)",
        "H^p(X∩Y)",
        "H^q(X)만"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.cup.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cohomology ring에서 continuous map의 induced pullback은?",
      "why": "cup product naturality이다.",
      "choices": [
        "graded ring homomorphism",
        "항상 multiplication을 뒤집음",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.cup.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "integral cohomology의 odd-degree class a에 대해 2(a∪a)는?",
      "why": "graded commutativity로 a²=−a²이다.",
      "choices": [
        "0",
        "a",
        "항상 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.cup.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "H*(CP²;Z)=Z[x]/(x³), deg x=2에서 x²의 degree는?",
      "why": "cup product에서 차수가 더해진다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    }
  ],
  "fill.duality": [
    {
      "id": "fill.duality.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed connected oriented n-manifold M의 fundamental class는 어느 군에 속하는가?",
      "why": "orientation을 나타내는 top-degree homology class이다.",
      "choices": [
        "H_n(M;Z)",
        "H^0(M;Z)",
        "H_1(M;Z) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.duality.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cap product의 degree convention은?",
      "why": "cohomology degree만큼 homology degree를 낮춘다.",
      "choices": [
        "H^k×H_n→H_(n−k)",
        "H^k×H_n→H_(n+k)",
        "항상 H_0"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.duality.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed oriented n-manifold M에서 fundamental class와 cap product가 주는 Poincaré duality isomorphism은?",
      "why": "closed oriented n-manifold에서 성립한다.",
      "choices": [
        "H^k(M;Z)→H_(n−k)(M;Z)",
        "H^k(M)→H_k(M) 항상",
        "H^k(M)→H^{k+1}(M)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.duality.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed oriented connected manifold의 rational Betti numbers 대칭성은?",
      "why": "Poincaré duality와 UCT이다.",
      "choices": [
        "b_k=b_(n−k)",
        "b_k=−b_(n−k)",
        "모든 b_k=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.duality.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "closed orientable connected 4-manifold의 b₀=1이면 b₄는?",
      "why": "duality이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "fill.duality.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "closed oriented odd-dimensional manifold의 Euler characteristic은?",
      "why": "대칭인 Betti numbers가 alternating sum에서 상쇄된다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "fill.uniformization": [
    {
      "id": "fill.uniformization.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemann surface의 universal covering surface에 유도되는 구조는?",
      "why": "base의 holomorphic charts를 lift한다.",
      "choices": [
        "covering projection이 locally biholomorphic인 complex structure",
        "항상 real 1-manifold 구조",
        "항상 algebraic variety over Q"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.uniformization.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "uniformization theorem이 분류하는 connected simply connected Riemann surfaces의 conformal types는?",
      "why": "세 가지 conformal types이다.",
      "choices": [
        "Riemann sphere, C, unit disk",
        "S¹, R, torus",
        "모든 compact surfaces"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.uniformization.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "biholomorphic equivalence of domains란?",
      "why": "complex analytic isomorphism이다.",
      "choices": [
        "holomorphic inverse를 갖는 bijective holomorphic map의 존재",
        "같은 area",
        "같은 boundary length"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.uniformization.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "genus g≥2 compact connected Riemann surface의 universal cover는?",
      "why": "uniformization과 genus 분류이다.",
      "choices": [
        "unit disk",
        "C",
        "Riemann sphere"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.uniformization.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rank two lattice Λ에 대한 complex torus C/Λ의 universal covering space는?",
      "why": "lattice translations로 quotient한다.",
      "choices": [
        "C",
        "unit disk",
        "S²"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.uniformization.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "C와 unit disk가 biholomorphic일 수 없는 이유는?",
      "why": "C에서 disk로 가는 holomorphic map은 bounded entire이다.",
      "choices": [
        "bounded entire nonconstant function은 Liouville에 위배",
        "두 공간의 real dimension이 다름",
        "둘 중 하나가 simply connected가 아님"
      ],
      "answerIndex": 0
    }
  ],
  "fill.rr": [
    {
      "id": "fill.rr.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected Riemann surface의 divisor D에 대한 L(D)는?",
      "why": "D가 허용하는 poles를 갖는 함수공간이다.",
      "choices": [
        "{f meromorphic nonzero: div(f)+D≥0}와 zero",
        "D에 속한 점들의 집합",
        "모든 holomorphic 1-forms"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.rr.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemann–Roch notation l(D)의 정의는?",
      "why": "meromorphic function space의 dimension이다.",
      "choices": [
        "dim_C L(D)",
        "deg D 항상",
        "D의 support 크기"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.rr.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "canonical divisor K는 어떤 divisor인가?",
      "why": "meromorphic 1-form의 zeros와 poles로 주어진다.",
      "choices": [
        "nonzero meromorphic differential의 divisor",
        "항상 zero divisor",
        "모든 effective divisor"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.rr.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "compact connected genus g Riemann surface의 Riemann–Roch formula는?",
      "why": "speciality correction이 canonical divisor에 나타난다.",
      "choices": [
        "l(D)−l(K−D)=deg D+1−g",
        "l(D)+l(K−D)=deg D",
        "l(D)=g 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.rr.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "genus 0 surface에서 degree 3 divisor D의 l(D)는?",
      "why": "deg(K−D)=−5이므로 l(K−D)=0이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "fill.rr.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "genus 2 surface에서 deg D=5이면 l(D)는?",
      "why": "deg(K−D)=2−5<0이므로 RR로 5+1−2이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    }
  ],
  "fill.elliptic-functions": [
    {
      "id": "fill.elliptic-functions.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "lattice Λ⊂C에 대한 elliptic function의 정의는?",
      "why": "complex doubly periodic meromorphic function이다.",
      "choices": [
        "Λ-periodic meromorphic function on C",
        "임의 periodic real function",
        "모든 entire functions"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.elliptic-functions.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex lattice Λ의 standard form은?",
      "why": "rank two discrete subgroup이다.",
      "choices": [
        "Zω₁+Zω₂ with ω₁,ω₂ R-linearly independent",
        "Q 전체",
        "한 복소수의 모든 complex multiples"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.elliptic-functions.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex torus C/Λ의 complex dimension은?",
      "why": "quotient by translations이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "fill.elliptic-functions.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "entire elliptic function은?",
      "why": "fundamental parallelogram에서 bounded하고 periodic이므로 Liouville이다.",
      "choices": [
        "constant",
        "항상 polynomial of positive degree",
        "항상 unbounded"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.elliptic-functions.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Λ=Z+iZ에서 z와 z+2−3i가 같은 torus point인가?",
      "why": "2−3i∈Λ이다.",
      "choices": [
        "그렇다",
        "아니다",
        "z=0일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.elliptic-functions.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "nonconstant elliptic function의 torus에서 zeros와 poles의 multiplicities 총합은?",
      "why": "principal divisor degree는 0이다.",
      "choices": [
        "서로 같다",
        "항상 zeros가 하나 더 많음",
        "poles가 없어도 됨"
      ],
      "answerIndex": 0
    }
  ],
  "fill.holomorphic-bundle": [
    {
      "id": "fill.holomorphic-bundle.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic vector bundle의 local trivialization에서 transition functions는?",
      "why": "complex analytic bundle structure이다.",
      "choices": [
        "holomorphic maps to GL_r(C)",
        "임의 continuous maps only",
        "항상 constant matrices"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.holomorphic-bundle.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic line bundle의 transition group은?",
      "why": "rank one complex linear automorphisms이다.",
      "choices": [
        "C×",
        "C additive",
        "GL₂(C)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.holomorphic-bundle.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "dual holomorphic line bundle L*의 transition functions는 원래 scalar transition g에 대해?",
      "why": "dual linear maps에서 inverse scalar가 나타난다.",
      "choices": [
        "g⁻¹",
        "−g",
        "g²"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.holomorphic-bundle.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "holomorphic vector bundle이 holomorphically trivial이라는 뜻은?",
      "why": "global holomorphic product trivialization과 동치이다.",
      "choices": [
        "global holomorphic frame이 존재",
        "항상 smooth frame만 존재",
        "base가 compact"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.holomorphic-bundle.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "line bundles L,M의 tensor transition이 각각 g,h이면 L⊗M의 transition은?",
      "why": "tensor product action이다.",
      "choices": [
        "gh",
        "g+h",
        "g−h"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.holomorphic-bundle.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "L⊗L*는 어떤 holomorphic line bundle인가?",
      "why": "evaluation pairing이 trivial line bundle을 준다.",
      "choices": [
        "trivial",
        "항상 nontrivial",
        "rank two"
      ],
      "answerIndex": 0
    }
  ],
  "fill.localizations": [
    {
      "id": "fill.localizations.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "commutative ring R에서 multiplicative subset S의 localization S⁻¹R의 원소 표기는?",
      "why": "S의 원소들을 invert한다.",
      "choices": [
        "r/s, r∈R,s∈S",
        "r+s만",
        "R의 모든 subsets"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.localizations.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "prime ideal p에서 localization R_p에 사용하는 multiplicative subset은?",
      "why": "prime ideal의 complement는 multiplicatively closed이다.",
      "choices": [
        "R∖p",
        "p 자체",
        "R 전체 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.localizations.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "localization map R→S⁻¹R에서 r/1=0이 되는 조건은?",
      "why": "분수 equivalence relation에서 따른다.",
      "choices": [
        "어떤 s∈S에 대해 sr=0",
        "r=0이어야만 함",
        "r이 unit"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.localizations.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "commutative ring의 localization functor on modules는?",
      "why": "S⁻¹R은 flat R-module이다.",
      "choices": [
        "exact",
        "항상 left exact only",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.localizations.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Z를 2의 거듭제곱으로 localize하면 1/8은 포함되는가?",
      "why": "8이 multiplicative set에 있다.",
      "choices": [
        "그렇다",
        "아니다",
        "1/3도 반드시 포함"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.localizations.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "R domain이고 S가 0을 포함하지 않으면 localization map은?",
      "why": "sr=0에서 s≠0이면 r=0이다.",
      "choices": [
        "injective",
        "항상 surjective",
        "zero map"
      ],
      "answerIndex": 0
    }
  ],
  "fill.dedekind": [
    {
      "id": "fill.dedekind.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field가 아닌 Dedekind domain의 표준 정의 중 하나는?",
      "why": "세 가지 조건을 결합한다.",
      "choices": [
        "Noetherian integrally closed domain of Krull dimension 1",
        "모든 finite rings",
        "모든 local Artinian rings"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dedekind.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "분수체가 \\(K\\)인 정역 \\(R\\)에서 \\(I\\)가 0이 아닌 분수 아이디얼이 되기 위한 필요충분조건은?",
      "why": "\\(R\\)의 0이 아닌 원소 하나를 공통분모로 잡아 \\(I\\)의 모든 원소에 곱하면 그 결과가 모두 \\(R\\)에 속해야 한다.",
      "choices": [
        "\\(I\\)는 \\(K\\)의 0이 아닌 \\(R\\)-부분모듈이고, 어떤 \\(0\\ne d\\in R\\)에 대해 \\(dI\\subseteq R\\)이다",
        "\\(I\\)는 \\(K\\)의 임의의 부분집합이면 된다",
        "\\(I\\)는 반드시 주 아이디얼이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dedekind.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "분수체가 \\(K\\)인 정역 \\(R\\)의 0이 아닌 분수 아이디얼 \\(I\\)에 대해 \\(I^{-1}\\)은 어떻게 정의하는가?",
      "why": "\\(I\\)의 모든 원소에 곱했을 때 그 결과가 \\(R\\)에 속하는 \\(K\\)의 원소들을 모은 집합이다. \\(I\\)가 가역이면 이 집합이 아이디얼 곱셈에 대한 역원이다.",
      "choices": [
        "\\(\\{x\\in K\\mid xI\\subseteq R\\}\\)",
        "\\(\\{1/a\\mid a\\in I,\\ a\\ne 0\\}\\)",
        "\\(K\\setminus I\\)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dedekind.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Dedekind domain의 nonzero proper integral ideals는?",
      "why": "unique ideal factorization이다.",
      "choices": [
        "nonzero prime ideals의 유일한 유한 곱",
        "항상 principal",
        "항상 maximal 하나뿐"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dedekind.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Z에서 ideal (12)의 prime-ideal factorization은?",
      "why": "12=2²·3이다.",
      "choices": [
        "(2)²(3)",
        "(2)(3)²",
        "(12) 자체 prime"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dedekind.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Dedekind domain의 nonzero fractional ideal I에 대해 II⁻¹은?",
      "why": "모든 nonzero fractional ideal이 invertible이다.",
      "choices": [
        "R",
        "I",
        "0"
      ],
      "answerIndex": 0
    }
  ],
  "fill.poisson-process": [
    {
      "id": "fill.poisson-process.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "rate λ>0 Poisson process N_t에서 t≥s인 increment N_t−N_s의 law는?",
      "why": "stationary independent Poisson increments이다.",
      "choices": [
        "Poisson(λ(t−s))",
        "Normal(0,t−s)",
        "Bernoulli(λ) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.poisson-process.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "counting process의 paths는 어떤 값을 갖는가?",
      "why": "event 수를 누적한다.",
      "choices": [
        "nonnegative integers이며 nondecreasing",
        "모든 실수와 strictly decreasing",
        "항상 continuous nonconstant"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.poisson-process.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "homogeneous Poisson process의 interarrival times의 law는?",
      "why": "independent stationary increments에서 exponential waiting times를 얻는다.",
      "choices": [
        "i.i.d. exponential(rate λ)",
        "i.i.d. uniform(0,1)",
        "항상 deterministic"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.poisson-process.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "independent rate λ,μ Poisson processes의 sum은?",
      "why": "independent Poisson variables가 합에서 parameter를 더한다.",
      "choices": [
        "rate λ+μ Poisson process",
        "rate λμ 항상",
        "Brownian motion"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.poisson-process.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rate 3 process의 N_2 expectation은?",
      "why": "λt=3·2이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "fill.poisson-process.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rate 2 process에서 첫 arrival이 time 3보다 늦을 확률은?",
      "why": "P(N_3=0)=exp(−2·3)이다.",
      "choices": [
        "e⁻⁶",
        "1−e⁻⁶",
        "e⁻³"
      ],
      "answerIndex": 0
    }
  ],
  "fill.levy": [
    {
      "id": "fill.levy.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Lévy process의 표준 특징은?",
      "why": "보통 càdlàg version을 택한다.",
      "choices": [
        "X_0=0 a.s., stationary independent increments, stochastic continuity",
        "sample paths가 반드시 continuous",
        "모든 increments가 deterministic"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.levy.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "characteristic function of real random variable X의 정의는?",
      "why": "Fourier transform of probability law이다.",
      "choices": [
        "E[e^(itX)]",
        "E[e^(tX)] 항상",
        "E[X]t"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.levy.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "infinitely divisible distribution의 뜻은?",
      "why": "임의 개수의 i.i.d. summands로 분해된다.",
      "choices": [
        "모든 n≥1에 대해 어떤 probability law의 n-fold convolution",
        "항상 continuous density",
        "항상 Gaussian"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.levy.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "standard Brownian motion은 Lévy process인가?",
      "why": "stationary independent increments와 continuity를 갖는다.",
      "choices": [
        "그렇다",
        "아니다",
        "stopped Brownian motion만"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.levy.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "rate 4 Poisson process의 time 1 law는?",
      "why": "increment parameter는 4이다.",
      "choices": [
        "Poisson(4)",
        "N(4,0)",
        "Bernoulli(4)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.levy.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Lévy process의 time 1 law가 infinitely divisible인 이유는?",
      "why": "stationary independent increments를 사용한다.",
      "choices": [
        "길이 1/n increments n개의 i.i.d. 합으로 표현",
        "모든 sample path가 smooth",
        "X_1이 반드시 Gaussian"
      ],
      "answerIndex": 0
    }
  ],
  "fill.sde": [
    {
      "id": "fill.sde.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Itô SDE dX_t=b(X_t)dt+σ(X_t)dB_t의 drift coefficient는?",
      "why": "dt 항의 coefficient이다.",
      "choices": [
        "b",
        "σ",
        "B_t 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.sde.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "같은 SDE의 noise amplitude는?",
      "why": "dB_t 항의 coefficient이다.",
      "choices": [
        "σ",
        "b",
        "X_0"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.sde.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Itô SDE의 strong solution에서 driving Brownian motion과 filtration에 관한 핵심 조건은?",
      "why": "주어진 driving noise에 대해 해를 구성한다.",
      "choices": [
        "주어진 Brownian motion과 filtration에 adapted인 해가 integral equation을 만족",
        "Brownian motion을 반드시 새로 구성",
        "모든 해가 deterministic"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.sde.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "globally Lipschitz drift와 noise coefficient 및 square-integrable initial data에서 보장되는 것은?",
      "why": "표준 Lipschitz SDE theorem이다.",
      "choices": [
        "전역 strong existence 및 pathwise uniqueness",
        "해가 항상 폭발",
        "weak solution만 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.sde.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "dX_t=2dt+3dB_t, X_0=1이면 E[X_2]는?",
      "why": "X_t=1+2t+3B_t이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "fill.sde.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "dX_t=σdB_t, X_0=0에서 σ=2일 때 Var(X_3)는?",
      "why": "4 Var(B_3)=12이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    }
  ],
  "fill.banach-algebra": [
    {
      "id": "fill.banach-algebra.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "complex Banach algebra의 defining norm inequality는?",
      "why": "complete normed algebra의 multiplication이 submultiplicative이다.",
      "choices": [
        "‖ab‖≤‖a‖‖b‖",
        "‖ab‖=‖a‖+‖b‖ 항상",
        "‖ab‖=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.banach-algebra.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unital algebra의 invertible element a는?",
      "why": "two-sided inverse의 존재이다.",
      "choices": [
        "ab=ba=1인 b가 존재",
        "ab=0인 b가 존재",
        "a가 반드시 scalar"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.banach-algebra.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "commutative unital complex Banach algebra의 character란?",
      "why": "unit을 1로 보내는 scalar algebra homomorphism이다.",
      "choices": [
        "nonzero multiplicative complex-linear functional",
        "모든 bounded linear maps",
        "항상 zero map"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.banach-algebra.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unital Banach algebra에서 ‖a‖<1일 때 1−a는?",
      "why": "Neumann series Σa^n으로 inverse를 얻는다.",
      "choices": [
        "invertible",
        "항상 noninvertible",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.banach-algebra.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "C([0,1])에서 f(t)=1+t의 pointwise inverse는?",
      "why": "f가 nowhere zero이다.",
      "choices": [
        "1/(1+t)",
        "1−t",
        "−f(t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.banach-algebra.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "commutative unital Banach algebra의 character χ에서 a가 invertible이면 χ(a)는?",
      "why": "χ(a)χ(a⁻¹)=χ(1)=1이다.",
      "choices": [
        "nonzero",
        "항상 zero",
        "항상 1"
      ],
      "answerIndex": 0
    }
  ],
  "fill.riemann-mapping": [
    {
      "id": "fill.riemann-mapping.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "domain in C의 표준 의미는?",
      "why": "open과 connected 조건이다.",
      "choices": [
        "nonempty connected open subset",
        "arbitrary closed subset",
        "항상 compact set"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.riemann-mapping.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "conformal bijection between plane domains의 complex analytic 조건은?",
      "why": "holomorphic inverse가 존재한다.",
      "choices": [
        "biholomorphic map",
        "arbitrary real-linear bijection",
        "항상 translation"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.riemann-mapping.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "unit disk의 automorphism이란?",
      "why": "holomorphic isomorphism이다.",
      "choices": [
        "disk에서 자신으로의 biholomorphism",
        "모든 holomorphic self-map",
        "constant self-map"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.riemann-mapping.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Riemann mapping theorem의 domain 가정은?",
      "why": "proper simply connected domain은 disk와 biholomorphic이다.",
      "choices": [
        "simply connected proper domain of C",
        "모든 domain including C",
        "모든 disconnected open sets"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.riemann-mapping.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "upper half-plane에서 disk로 가는 map (z−i)/(z+i)의 i에서 값은?",
      "why": "분자가 0이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "fill.riemann-mapping.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "unit disk automorphism f가 f(0)=0이고 f'(0)>0 real이면?",
      "why": "Schwarz lemma의 equality case로 rotation이고 양의 derivative는 1이다.",
      "choices": [
        "identity",
        "항상 f(z)=z²",
        "항상 f(z)=−z"
      ],
      "answerIndex": 0
    }
  ],
  "fill.residue": [
    {
      "id": "fill.residue.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "isolated singularity에서 Laurent expansion의 residue는?",
      "why": "residue theorem에 기여하는 항이다.",
      "choices": [
        "(z−a)⁻¹의 coefficient",
        "constant coefficient",
        "highest positive coefficient"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.residue.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "pole of order m≥1의 Laurent 조건은?",
      "why": "finite nonzero principal part이다.",
      "choices": [
        "lowest exponent가 −m",
        "모든 negative coefficients가 0",
        "infinitely many negative coefficients"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.residue.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "isolated essential singularity의 Laurent 특징은?",
      "why": "removable도 pole도 아니다.",
      "choices": [
        "infinitely many nonzero negative-power coefficients",
        "negative coefficients가 없음",
        "simple pole만"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.residue.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "simple pole a에서 residue를 구하는 limit formula는?",
      "why": "Laurent series의 leading coefficient이다.",
      "choices": [
        "lim_{z→a}(z−a)f(z)",
        "lim f(z) 항상",
        "f'(a) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.residue.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "z=0에서 e^z/z³의 residue는?",
      "why": "e^z의 z² coefficient이다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    },
    {
      "id": "fill.residue.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "positive circle |z|=2에서 ∮ dz/(z²−1)은?",
      "why": "poles ±1의 residues 1/2와 −1/2가 상쇄된다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    }
  ],
  "fill.affine-morphism": [
    {
      "id": "fill.affine-morphism.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine schemes의 morphism Spec B→Spec A에 대응하는 ring map 방향은?",
      "why": "Spec은 contravariant이다.",
      "choices": [
        "A→B",
        "B→A",
        "A→A 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.affine-morphism.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine closed immersion의 ring-theoretic 조건은?",
      "why": "closed subscheme은 quotient ring으로 표현된다.",
      "choices": [
        "대응하는 ring homomorphism이 surjective",
        "injective만",
        "항상 isomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.affine-morphism.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "basic open immersion D(f)→Spec A의 ring map은?",
      "why": "localization map이다.",
      "choices": [
        "A→A_f",
        "A→A/(f)",
        "A_f→A 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.affine-morphism.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "closed immersion의 underlying topological map은?",
      "why": "closed subspace topology를 보존한다.",
      "choices": [
        "closed subset으로의 homeomorphism",
        "항상 open surjection",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.affine-morphism.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Spec(k[x]/(x))→Spec k[x]의 image는?",
      "why": "quotient map의 image는 V(kernel)이다.",
      "choices": [
        "V(x)",
        "D(x)",
        "Spec k[x] 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.affine-morphism.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "자연 quotient ring map k[x]/(x²)→k[x]/(x)가 유도하는 closed immersion의 방향은?",
      "why": "Spec은 반대 방향으로 작용한다.",
      "choices": [
        "Spec k[x]/(x)→Spec k[x]/(x²)",
        "Spec k[x]/(x²)→Spec k[x]/(x)",
        "두 방향 모두"
      ],
      "answerIndex": 0
    }
  ],
  "fill.dimension": [
    {
      "id": "fill.dimension.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Krull dimension of commutative ring R의 정의는?",
      "why": "chain의 길이는 strict inclusions 수이다.",
      "choices": [
        "strict prime ideal chains의 길이 supremum",
        "R의 vector space dimension",
        "모든 ideals의 cardinality"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dimension.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "prime ideal p의 height는?",
      "why": "local ring R_p의 dimension이다.",
      "choices": [
        "p에서 끝나는 strict prime chains의 길이 supremum",
        "p의 generators 수 항상",
        "R/p의 cardinality"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dimension.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian local ring (R,m)의 embedding dimension은?",
      "why": "maximal ideal의 minimal number of generators이다.",
      "choices": [
        "dim_{R/m} m/m²",
        "dim R 항상",
        "m의 cardinality"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dimension.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field k 위 polynomial ring k[x₁,…,x_n]의 Krull dimension은?",
      "why": "polynomial ring dimension theorem이다.",
      "choices": [
        "n",
        "2n",
        "무한 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.dimension.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x,y,z]/(z)의 Krull dimension은?",
      "why": "k[x,y]와 동형이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    }
  ],
  "fill.fiber-product": [
    {
      "id": "fill.fiber-product.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fiber product X×_S Y의 universal property는?",
      "why": "pullback universal property이다.",
      "choices": [
        "S로의 composites가 같은 maps T→X,T→Y에 대해 unique T→X×_S Y",
        "모든 T→X,Y에 compatibility 없이 unique map",
        "항상 X⊔Y"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.fiber-product.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine schemes Spec A,Spec B over Spec R의 fiber product는?",
      "why": "rings의 pushout이 tensor product이다.",
      "choices": [
        "Spec(A⊗_R B)",
        "Spec(A×B) 항상",
        "Spec(A∩B)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.fiber-product.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "base change of X→S along S'→S의 source는?",
      "why": "fiber product로 pull back한다.",
      "choices": [
        "X×_S S'",
        "X⊔S'",
        "X∩S' 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.fiber-product.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fiber product X×_S S with identity S→S는?",
      "why": "pullback of identity이다.",
      "choices": [
        "X와 canonically isomorphic",
        "S 항상",
        "empty"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.fiber-product.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x]⊗_k k[y]는?",
      "why": "두 indeterminates를 독립적으로 adjoin한다.",
      "choices": [
        "k[x,y]",
        "k[x]/(y)",
        "k[x]×k[y]"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.fiber-product.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "k[x]/(x)와 k[x]/(x−1)의 tensor over k[x]는?",
      "why": "ideals (x)+(x−1)=(1)이다.",
      "choices": [
        "zero ring",
        "k×k",
        "k[x]"
      ],
      "answerIndex": 0
    }
  ],
  "fill.coupling": [
    {
      "id": "fill.coupling.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "두 probability distributions μ,ν의 coupling은?",
      "why": "joint distribution을 선택하는 것이다.",
      "choices": [
        "marginals가 μ,ν인 joint probability law",
        "두 laws의 차이",
        "반드시 independent pair"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.coupling.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite state space에서 total variation distance의 표준 formula는?",
      "why": "L¹ distance의 절반이다.",
      "choices": [
        "(1/2)Σ_x |μ(x)−ν(x)|",
        "Σ_x μ(x)ν(x)",
        "max_x μ(x) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.coupling.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "coalescing Markov chain coupling에서 두 chains가 처음 만난 뒤의 조건은?",
      "why": "coupling을 같은 이후 randomness로 구성한다.",
      "choices": [
        "두 coupled chains가 만난 후 함께 움직이는 것",
        "두 chains가 독립임을 보장",
        "두 chains가 반드시 서로 다른 상태"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.coupling.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite state space에서 laws μ,ν를 갖는 임의의 coupling (X,Y)의 total variation inequality는?",
      "why": "events의 probability 차이는 mismatch 확률 이하이다.",
      "choices": [
        "‖μ−ν‖_TV≤P(X≠Y)",
        "‖μ−ν‖_TV≥P(X≠Y) 항상",
        "P(X≠Y)=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.coupling.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Bernoulli(1/4)와 Bernoulli(3/4)의 total variation distance는?",
      "why": "success probabilities의 차이이다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    },
    {
      "id": "fill.coupling.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "coupled chains에서 Y_0∼π stationary이고 P(X_t≠Y_t)≤1/10이면 X_t law와 π의 TV distance 상계는?",
      "why": "Y_t∼π이고 coupling inequality를 적용한다.",
      "written": {
        "type": "rational",
        "expected": "1/10"
      }
    }
  ],
  "fill.hitting": [
    {
      "id": "fill.hitting.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Markov chain의 hitting time of A는?",
      "why": "첫 방문 시간을 뜻한다.",
      "choices": [
        "inf{n≥0:X_n∈A}",
        "sup{n:X_n∈A}",
        "A의 cardinality"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hitting.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "state i에서 state j까지 mean hitting time의 표기는?",
      "why": "초기상태 i에서 첫 방문 시간의 기댓값이다.",
      "choices": [
        "E_i[τ_j]",
        "P_i(X_0=j)",
        "E_j[X_0]"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hitting.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "return time to state i의 표준 positive-time 정의는?",
      "why": "초기시점을 제외하고 첫 재방문을 센다.",
      "choices": [
        "inf{n≥1:X_n=i}",
        "inf{n≥0:X_n=i}",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hitting.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite chain에서 target j의 hitting probabilities 계산에 이용하는 기본 방법은?",
      "why": "다음 상태로 조건부 분해한다.",
      "choices": [
        "first-step decomposition",
        "모든 transitions를 0으로 설정",
        "stationary probability만 항상 사용"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.hitting.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "독립 시행마다 첫 성공 확률이 1/4이면 최초 성공까지 평균 시행 수는?",
      "why": "geometric distribution의 평균 1/p이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "fill.hitting.q06",
      "language": "ko",
      "difficulty": 2,
      "prompt": "simple symmetric random walk on {0,1,2} with absorbing endpoints에서 X₀=1일 때 2에 먼저 도달할 확률은?",
      "why": "첫 step이 어느 endpoint로 가는지와 같다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    }
  ],
  "fill.eilenberg-maclane": [
    {
      "id": "fill.eilenberg-maclane.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Eilenberg–Mac Lane space K(G,n)의 homotopy group 조건은?",
      "why": "n≥1이며 n≥2에서는 G abelian이다.",
      "choices": [
        "π_n≅G, 다른 positive-degree π_i=0이며 path-connected",
        "모든 π_i≅G",
        "모든 homotopy groups가 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.eilenberg-maclane.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "obstruction theory에서 extension problem의 기본 질문은?",
      "why": "cell-by-cell extension의 obstruction을 연구한다.",
      "choices": [
        "subspace에서 주어진 map을 전체 space로 연장할 수 있는가",
        "모든 map을 injective하게 만들 수 있는가",
        "모든 space가 contractible인가"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.eilenberg-maclane.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "n≥2에서 K(G,n)의 G가 abelian이어야 하는 이유는?",
      "why": "π_n은 n≥2에서 commutative이다.",
      "choices": [
        "higher homotopy groups가 abelian",
        "모든 groups가 abelian",
        "π₁도 항상 abelian"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.eilenberg-maclane.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "abelian group A와 n≥1에 대해 CW complexes 위 K(A,n)이 represent하는 ordinary cohomology functor는?",
      "why": "unbased homotopy classes into K(A,n)이 ordinary cohomology를 나타낸다.",
      "choices": [
        "H^n(−;A)",
        "H_n(−;A) 항상",
        "π_n(−) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.eilenberg-maclane.q05",
      "language": "ko",
      "difficulty": 2,
      "prompt": "S¹은 어떤 Eilenberg–Mac Lane space의 모델인가?",
      "why": "universal cover R이 contractible이다.",
      "choices": [
        "K(Z,1)",
        "K(Z,2)",
        "K(Z/2,1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "fill.eilenberg-maclane.q06",
      "language": "ko",
      "difficulty": 3,
      "prompt": "K(Z,2)의 표준 CW model은?",
      "why": "Hopf fibration S¹→S^∞→CP^∞의 long exact sequence를 이용한다.",
      "choices": [
        "CP^∞",
        "S²",
        "RP^∞"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "carmo-rg/5": [
    "fill.jacobi"
  ],
  "carmo-rg/6": [
    "fill.submanifold"
  ],
  "jost/5": [
    "fill.submanifold"
  ],
  "gallot/5": [
    "fill.submanifold"
  ],
  "carmo/5": [
    "fill.submanifold"
  ],
  "carmo-rg/8": [
    "fill.spaceform"
  ],
  "jost/3": [
    "fill.hodge"
  ],
  "morita/4": [
    "fill.hodge"
  ],
  "forster/19": [
    "fill.hodge"
  ],
  "varolin/9": [
    "fill.hodge"
  ],
  "switzer/16": [
    "fill.characteristic"
  ],
  "morita/6": [
    "fill.characteristic"
  ],
  "dk/1": [
    "fill.chain"
  ],
  "fomenko-fuchs/2": [
    "fill.chain"
  ],
  "crossley/9": [
    "fill.chain"
  ],
  "crossley/10": [
    "fill.chain"
  ],
  "dk/3": [
    "fill.cup"
  ],
  "switzer/13": [
    "fill.cup"
  ],
  "switzer/14": [
    "fill.duality"
  ],
  "varolin/10": [
    "fill.uniformization"
  ],
  "freitag2/3": [
    "fill.uniformization"
  ],
  "fk/4": [
    "fill.uniformization"
  ],
  "donaldson/10": [
    "fill.uniformization"
  ],
  "varolin/13": [
    "fill.rr"
  ],
  "forster/16": [
    "fill.rr"
  ],
  "donaldson/6": [
    "fill.elliptic-functions"
  ],
  "simon-bca/10": [
    "fill.elliptic-functions"
  ],
  "forster/29": [
    "fill.holomorphic-bundle"
  ],
  "swan/7": [
    "fill.localizations"
  ],
  "milnor-k/13": [
    "fill.dedekind"
  ],
  "kallenberg/15": [
    "fill.poisson-process"
  ],
  "kallenberg/16": [
    "fill.levy"
  ],
  "karatzas-shreve/5": [
    "fill.sde"
  ],
  "legall/8": [
    "fill.sde"
  ],
  "oksendal/5": [
    "fill.sde"
  ],
  "revuz-yor/9": [
    "fill.sde"
  ],
  "kallenberg/33": [
    "fill.sde"
  ],
  "rudin-fa/10": [
    "fill.banach-algebra"
  ],
  "rudin-fa/11": [
    "fill.banach-algebra"
  ],
  "forster/27": [
    "fill.riemann-mapping"
  ],
  "remmert/10": [
    "fill.residue"
  ],
  "remmert/12": [
    "fill.residue"
  ],
  "remmert/13": [
    "fill.residue"
  ],
  "vakil/7": [
    "fill.affine-morphism"
  ],
  "vakil/9": [
    "fill.affine-morphism"
  ],
  "vakil/12": [
    "fill.dimension"
  ],
  "vakil/10": [
    "fill.fiber-product"
  ],
  "levin-peres/5": [
    "fill.coupling"
  ],
  "levin-peres/10": [
    "fill.hitting"
  ],
  "dk/7": [
    "fill.eilenberg-maclane"
  ],
  "carmo/2": [
    "ca-line"
  ],
  "cheeger-ebin/5": [
    "next.geodesic"
  ],
  "chavel/3": [
    "next.riemann-metric"
  ],
  "chavel/4": [
    "next.coverings"
  ],
  "mccleary/1": [
    "next.spectral-sequence"
  ],
  "switzer/15": [
    "next.spectral-sequence"
  ],
  "mccleary/6": [
    "next.serre-ss"
  ],
  "mccleary/9": [
    "at.pi1"
  ],
  "switzer/1": [
    "cat.basic"
  ],
  "swan/1": [
    "cat.basic"
  ],
  "vakil/1": [
    "cat.basic"
  ],
  "dk/2": [
    "ha.exact"
  ],
  "switzer/10": [
    "at.homology"
  ],
  "crossley/2": [
    "top.continuity"
  ],
  "steen/3": [
    "top.compact"
  ],
  "steen/4": [
    "top.connected"
  ],
  "steen/5": [
    "ra.metric"
  ],
  "crossley/6": [
    "next.homotopy"
  ],
  "crossley/8": [
    "next.homotopy"
  ],
  "forster/6": [
    "next.sheaf"
  ],
  "forster/9": [
    "next.forms"
  ],
  "forster/10": [
    "next.forms"
  ],
  "freitag2/2": [
    "ex.laplace"
  ],
  "varolin/7": [
    "ex.laplace"
  ],
  "freitag2/5": [
    "ex.scv"
  ],
  "varolin/1": [
    "next.holomorphic"
  ],
  "donaldson/1": [
    "next.holomorphic"
  ],
  "varolin/3": [
    "next.riemann-surface"
  ],
  "fk/3": [
    "next.riemann-surface"
  ],
  "donaldson/8": [
    "next.riemann-surface"
  ],
  "vakil/15": [
    "next.divisor"
  ],
  "donaldson/12": [
    "next.divisor"
  ],
  "needham/7": [
    "next.cauchy"
  ],
  "needham/8": [
    "next.cauchy"
  ],
  "needham/9": [
    "next.cauchy"
  ],
  "remmert/6": [
    "next.cauchy"
  ],
  "needham/1": [
    "ca-complex"
  ],
  "remmert/0": [
    "ca-complex"
  ],
  "remmert/4": [
    "ca-complex-power"
  ],
  "forster/11": [
    "ex.linear-ode"
  ],
  "swan/15": [
    "next.kone"
  ],
  "swan/9": [
    "ag.spec"
  ],
  "karoubi/4": [
    "next.bott"
  ],
  "vakil/26": [
    "next.depth"
  ],
  "vakil/24": [
    "def.flat"
  ],
  "vakil/23": [
    "ha.derived"
  ],
  "rudin-fa/6": [
    "ex.distributions"
  ],
  "rudin-fa/7": [
    "ex.ftransform"
  ],
  "rudin-fa/13": [
    "ex.selfadjoint"
  ],
  "schaefer/6": [
    "ex.cstar"
  ],
  "durrett/6": [
    "ex.ergodic"
  ],
  "kallenberg/25": [
    "ex.ergodic"
  ],
  "kallenberg/14": [
    "next.brownian"
  ],
  "kallenberg/18": [
    "next.ito"
  ],
  "kallenberg/19": [
    "next.martingale"
  ],
  "kallenberg/23": [
    "next.limit-laws"
  ],
  "durrett/8": [
    "pr-walk"
  ],
  "feller2/12": [
    "pr-walk"
  ],
  "feller2/11": [
    "pr-renewal"
  ],
  "kallenberg/12": [
    "pr-renewal"
  ],
  "levin-peres/3": [
    "pr-mcmc"
  ],
  "marg/6": [
    "next.compact-lie"
  ],
  "marg/4": [
    "next.smooth"
  ],
  "marg/8": [
    "next.transverse"
  ],
  "marg/11": [
    "next.transverse"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
