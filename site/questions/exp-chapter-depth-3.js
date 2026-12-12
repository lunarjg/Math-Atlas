// Standard mathematical definitions, theorem recall, calculations and applications; provisional boss eligibility.
'use strict';
(()=>{
const banks={
  "depth.regular": [
    {
      "id": "depth.regular.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian local ring (R,m,k)의 regularity 조건은?",
      "why": "embedding dimension과 Krull dimension이 같다.",
      "choices": [
        "dim_k m/m²=dim R",
        "m=0 반드시",
        "dim R=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "scheme X가 regular라는 뜻은?",
      "why": "regularity는 local ring의 성질이다.",
      "choices": [
        "모든 local ring O_{X,x}가 regular",
        "모든 open subset이 affine",
        "모든 point가 closed"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "scheme morphism의 smoothness에 대한 표준 fiberwise characterization은?",
      "why": "flatness와 geometric fiber regularity가 필요하다.",
      "choices": [
        "locally of finite presentation, flat, geometrically regular fibers",
        "finite type만",
        "항상 closed immersion"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "geometrically reduced k-scheme의 뜻은?",
      "why": "base change 후에도 nilpotent가 없다.",
      "choices": [
        "모든 field extension K/k에서 X_K가 reduced",
        "X가 반드시 integral",
        "X의 points가 finite"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field k 위 affine space A^n_k는 smooth인가?",
      "why": "polynomial algebra는 smooth이다.",
      "choices": [
        "그렇다",
        "아니다",
        "n=1일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "smooth scheme over a field의 local rings는?",
      "why": "smoothness는 regularity를 함의한다.",
      "choices": [
        "regular",
        "항상 fields",
        "항상 Artinian"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x]_(x)의 embedding dimension은?",
      "why": "maximal ideal이 x로 생성된다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "depth.regular.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x,y]_(x,y)의 Krull dimension은?",
      "why": "polynomial ring의 maximal ideal local ring이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "depth.regular.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "k[x,y]/(xy)의 origin local ring은 regular인가?",
      "why": "dimension 1이고 m/m² dimension은 2이다.",
      "choices": [
        "아니다",
        "그렇다",
        "char k=0에서만 regular"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.regular.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[ε]/(ε²)의 embedding dimension은?",
      "why": "maximal ideal (ε)의 square는 0이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "depth.differentials": [
    {
      "id": "depth.differentials.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "A-algebra B에서 A-derivation D:B→M의 Leibniz rule은?",
      "why": "B-module M으로 가는 derivation이다.",
      "choices": [
        "D(bb')=bD(b')+b'D(b)",
        "D(bb')=D(b)D(b')",
        "D(b+b')=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Kähler differentials Ω_{B/A}의 universal property는?",
      "why": "universal derivation d:B→Ω가 존재한다.",
      "choices": [
        "Der_A(B,M)≅Hom_B(Ω_{B/A},M)",
        "Hom_A(B,M)≅M 항상",
        "Ω_{B/A}=B 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "relative differential d:B→Ω_{B/A}는 A의 image에서?",
      "why": "base algebra의 원소는 상대적으로 constant이다.",
      "choices": [
        "0",
        "identity",
        "항상 unit"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "k-rational point x의 Zariski cotangent space는?",
      "why": "maximal ideal의 first-order quotient이다.",
      "choices": [
        "m_x/m_x²",
        "local ring 전체",
        "residue field 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "B=A[x₁,…,x_n]의 Ω_{B/A}는?",
      "why": "변수의 derivative를 자유롭게 지정한다.",
      "choices": [
        "basis dx₁,…,dx_n인 free B-module",
        "항상 zero",
        "rank n²"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "B=A/I인 quotient algebra의 Ω_{B/A}는?",
      "why": "모든 B 원소가 A에서 오므로 relative derivation은 0이다.",
      "choices": [
        "0",
        "I/I² 항상",
        "B 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "B=k[x,y,z]의 Ω_{B/k} rank는?",
      "why": "세 coordinate differential이 basis이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "depth.differentials.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "d(x³+xy)에서 dx의 coefficient는?",
      "why": "Leibniz rule이다.",
      "choices": [
        "3x²+y",
        "x",
        "3x+y"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "char k=p>0에서 k[x]의 d(x^p)는?",
      "why": "p=0 in k이다.",
      "choices": [
        "0",
        "x^{p−1}dx",
        "p가 nonzero scalar인 항"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.differentials.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "B=k[x]/(x²), char k≠2에서 Ω_{B/k}의 defining relation은?",
      "why": "d(x²)=2x dx=0이다.",
      "choices": [
        "x dx=0",
        "dx=0 반드시",
        "x=1"
      ],
      "answerIndex": 0
    }
  ],
  "depth.blowup": [
    {
      "id": "depth.blowup.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "ideal I⊂A의 Rees algebra 정의는?",
      "why": "powers of I를 grading한다.",
      "choices": [
        "⊕_{n≥0} I^n t^n",
        "A/I만",
        "⊕_{n≥0} A/I^n"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine scheme Spec A를 ideal I로 blow up한 scheme은?",
      "why": "relative Proj construction이다.",
      "choices": [
        "Proj of Rees algebra",
        "Spec A/I",
        "Spec of A localized at all elements"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "blowup이 isomorphism인 것이 보장되는 open subset은?",
      "why": "ideal이 unit ideal인 부분이다.",
      "choices": [
        "center V(I)의 complement",
        "center 전체",
        "항상 공집합"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "associated graded ring gr_I A의 nth piece는?",
      "why": "I-adic filtration의 successive quotient이다.",
      "choices": [
        "I^n/I^{n+1}",
        "I/I^n 항상",
        "A^n"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "invertible ideal을 따라 blowup하면?",
      "why": "invertible ideal은 이미 locally principal regular ideal이다.",
      "choices": [
        "원래 scheme과 isomorphic",
        "항상 empty",
        "dimension이 1 증가"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "affine scheme에서 finitely generated ideal의 blowup morphism은 어떤 성질을 가지는가?",
      "why": "Rees algebra가 degree one에서 finite generation을 갖는다.",
      "choices": [
        "projective",
        "항상 open immersion",
        "항상 finite étale"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A²_k origin blowup의 exceptional fiber는?",
      "why": "tangent directions의 projectivization이다.",
      "choices": [
        "P¹_k",
        "A¹_k",
        "한 점"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A³_k origin blowup의 exceptional fiber dimension은?",
      "why": "P²_k이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "depth.blowup.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "A² origin blowup x-chart에서 y=xu이면 exceptional divisor equation은?",
      "why": "pullback ideal (x,xu)=(x)이다.",
      "choices": [
        "x=0",
        "u=0",
        "x=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.blowup.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "A² origin blowup y-chart에서 x=yv이면 center ideal의 pullback generator는?",
      "why": "(yv,y)=(y)이다.",
      "choices": [
        "y",
        "v",
        "x+y 항상"
      ],
      "answerIndex": 0
    }
  ],
  "depth.hilbert": [
    {
      "id": "depth.hilbert.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "standard graded k-algebra A의 Hilbert function은?",
      "why": "homogeneous component의 dimension이다.",
      "choices": [
        "n↦dim_k A_n",
        "n↦dim Spec A 항상",
        "n↦number of all ideals"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.hilbert.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "음이 아닌 정수로 등급이 매겨진 k-대수 A에서 각 등급 성분의 차원이 a_n=dim_k A_n<∞일 때 Hilbert 급수는?",
      "why": "각 등급 성분의 차원을 해당 차수의 계수로 하는 보통생성함수이다.",
      "choices": [
        "Σ_{n≥0}(dim_k A_n)t^n",
        "Σ_{n≥0} a_n t^n/n!",
        "Σ_{n≥0} a_n t^{2n}"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.hilbert.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finitely generated nonnegatively graded k-algebra의 standard grading 조건은?",
      "why": "degree one generators가 전체를 생성한다.",
      "choices": [
        "A₀=k이고 A₁이 algebra를 생성",
        "모든 element가 degree 0",
        "A가 반드시 finite-dimensional"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.hilbert.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finitely generated standard graded k-algebra의 Hilbert polynomial이 갖는 정의적 특징은?",
      "why": "eventual polynomial behavior이다.",
      "choices": [
        "충분히 큰 정수 n에서 Hilbert function과 일치",
        "모든 n에서 반드시 0",
        "characteristic polynomial과 항상 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.hilbert.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "k[x₁,…,x_r] standard grading의 Hilbert series는?",
      "why": "변수별 geometric series를 곱한다.",
      "choices": [
        "1/(1−t)^r",
        "1/(1+t)^r",
        "t^r"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.hilbert.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "각 graded piece가 유한차원이고 모든 사상이 degree 0인 exact sequence 0→M'→M→M''→0에서 Hilbert series 관계는?",
      "why": "degreewise dimension의 additivity이다.",
      "choices": [
        "H_M=H_M'+H_M''",
        "H_M=H_M'H_M''",
        "H_M=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.hilbert.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x,y]의 homogeneous degree 5 part dimension은?",
      "why": "x^iy^(5−i), 0≤i≤5이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "depth.hilbert.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x,y,z]의 homogeneous degree 2 part dimension은?",
      "why": "degree 2 monomial 여섯 개이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "depth.hilbert.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "A=k[x,y]/(x²) standard grading에서 dim A₃는?",
      "why": "y³,xy²만 살아남는다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "depth.hilbert.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k[x]/(x⁴)의 Hilbert series는?",
      "why": "degree 0~3에서 각각 dimension 1이다.",
      "choices": [
        "1+t+t²+t³",
        "1/(1−t)",
        "t⁴"
      ],
      "answerIndex": 0
    }
  ],
  "depth.stanley": [
    {
      "id": "depth.stanley.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "simplicial complex Δ on [n]의 Stanley–Reisner ideal은?",
      "why": "nonface를 monomial로 기록한다.",
      "choices": [
        "nonfaces의 squarefree monomials로 생성된 ideal",
        "모든 variable의 ideal 항상",
        "모든 degree 2 polynomial"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Stanley–Reisner ring k[Δ]의 정의는?",
      "why": "nonface monomials를 0으로 만든다.",
      "choices": [
        "k[x₁,…,x_n]/I_Δ",
        "k[x₁,…,x_n] 항상",
        "k^n"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "simplicial complex의 facet은?",
      "why": "더 큰 face에 포함되지 않는다.",
      "choices": [
        "inclusion-maximal face",
        "항상 vertex",
        "모든 nonface"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "d개 vertices를 갖는 simplex의 simplicial dimension은?",
      "why": "vertices 수에서 1을 뺀다.",
      "choices": [
        "d−1",
        "d",
        "d+1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Δ가 n vertices 위 full simplex이면 I_Δ는?",
      "why": "nonface가 없다.",
      "choices": [
        "0",
        "(x₁,…,x_n)",
        "(1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "공집합이 아닌 유한 단체 복합체 Δ의 면환 k[Δ]의 Krull 차원은?",
      "why": "Δ의 모든 면 중 꼭짓점 수의 최댓값이다.",
      "choices": [
        "dim Δ+1",
        "dim Δ−1",
        "항상 Δ의 전체 꼭짓점 수"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "정확히 두 vertices와 공집합 및 두 singleton faces만 갖는 simplicial complex의 Stanley–Reisner ideal은?",
      "why": "두 vertex를 포함하는 edge가 없다.",
      "choices": [
        "(x₁x₂)",
        "(x₁,x₂)",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "triangle boundary의 Stanley–Reisner ideal은?",
      "why": "edges는 face지만 triangle은 아니다.",
      "choices": [
        "(x₁x₂x₃)",
        "(x₁x₂,x₂x₃,x₁x₃)",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "triangle boundary face ring에서 x₁²x₂는 nonzero인가?",
      "why": "support {1,2}는 face이다.",
      "choices": [
        "그렇다",
        "아니다",
        "x₁²=0이므로 아니다"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.stanley.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "triangle boundary face ring의 Krull dimension은?",
      "why": "facets가 edges이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    }
  ],
  "depth.determinantal": [
    {
      "id": "depth.determinantal.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "matrix A의 determinantal ideal I_t(A)는?",
      "why": "rank condition을 algebraically 표현한다.",
      "choices": [
        "모든 t×t minors로 생성된 ideal",
        "entries의 합으로 생성된 ideal",
        "det A만 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "matrix minor of size t의 정의는?",
      "why": "square submatrix determinant이다.",
      "choices": [
        "선택한 t rows와 t columns의 submatrix determinant",
        "t entries의 sum",
        "전체 matrix trace"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "rank at most r locus의 defining minors는?",
      "why": "field 위 rank criterion이다.",
      "choices": [
        "(r+1)×(r+1) minors",
        "r×r minors만",
        "1×1 minors 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "generic m×n matrix over k의 entries는?",
      "why": "universal matrix이다.",
      "choices": [
        "mn independent indeterminates",
        "모든 entries가 1",
        "모든 entries가 같은 variable"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field 위 square matrix가 full rank일 필요충분조건은?",
      "why": "invertibility criterion이다.",
      "choices": [
        "determinant nonzero",
        "trace nonzero",
        "모든 entries nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "체 위에서 랭크가 1인 m×n 행렬을 두 벡터의 외적(outer product)으로 나타내면?",
      "why": "열공간이 1차원이므로 모든 열이 하나의 비영 열벡터 u의 스칼라배이다. 각 열의 계수를 순서대로 모아 열벡터 v를 만든다.",
      "choices": [
        "uvᵀ for nonzero u,v",
        "항상 단위행렬이다",
        "모든 행이 항상 선형독립이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "2×3 matrix에서 2×2 minors 수는?",
      "why": "세 columns 중 두 개를 고른다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "depth.determinantal.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "3×4 matrix에서 2×2 minors 수는?",
      "why": "C(3,2)C(4,2)=3·6이다.",
      "written": {
        "type": "integer",
        "expected": "18"
      }
    },
    {
      "id": "depth.determinantal.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "실수 행렬 [[1,2,3],[2,4,6]]의 모든 2×2 소행렬식이 0인 이유는?",
      "why": "어떤 두 열을 골라도 두 행이 선형종속이다.",
      "choices": [
        "둘째 row가 첫째 row의 두 배",
        "모든 성분이 0이다",
        "두 행이 서로 직교한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.determinantal.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "generic 2×2 matrix [[a,b],[c,d]]의 rank≤1 equation은?",
      "why": "유일한 2×2 minor이다.",
      "choices": [
        "ad−bc=0",
        "a+d=0",
        "a+b+c+d=0"
      ],
      "answerIndex": 0
    }
  ],
  "depth.milnor-k2": [
    {
      "id": "depth.milnor-k2.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field F의 Milnor K₂(F)의 additive presentation은?",
      "why": "Steinberg relations로 quotient한다.",
      "choices": [
        "F×⊗_Z F× modulo the subgroup generated by a⊗(1−a), a≠0,1",
        "F의 additive group",
        "GL₂(F) 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Milnor K₀(F)의 convention은?",
      "why": "degree zero part는 integers이다.",
      "choices": [
        "Z",
        "F×",
        "F additive"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Milnor K₁(F)의 표준 identification은?",
      "why": "degree one에는 추가 relation이 없다.",
      "choices": [
        "F×",
        "F additive",
        "GL₂(F)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Milnor K₂에서 symbol {a,b}의 입력 a,b는?",
      "why": "multiplicative group의 tensor symbol이다.",
      "choices": [
        "F×의 원소",
        "0을 포함한 모든 F 원소",
        "임의 matrices"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Steinberg relation에 의하면 a≠0,1에서 {a,1−a}는?",
      "why": "정의 관계이다.",
      "choices": [
        "0",
        "1",
        "항상 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Milnor K₂의 additive notation에서 {a,bc}는?",
      "why": "tensor bilinearity이다.",
      "choices": [
        "{a,b}+{a,c}",
        "{a,b}{a,c}",
        "{ab,c} 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Milnor K₂에서 {a,1}은?",
      "why": "multiplicative identity가 tensor의 zero에 해당한다.",
      "choices": [
        "0",
        "{a,a} 항상",
        "{1,1} 아닌 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "{a,b⁻¹}는?",
      "why": "inverse는 additive notation에서 부호 반전이다.",
      "choices": [
        "−{a,b}",
        "{a,b} 항상",
        "0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "char F≠2에서 {−1,−1}에 2를 곱한 값은?",
      "why": "2{−1,−1}={1,−1}=0이다.",
      "choices": [
        "0",
        "항상 nonzero",
        "{−1,−1} 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.milnor-k2.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "F₅에서 Milnor K₁의 위수는?",
      "why": "F₅×의 크기이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    }
  ],
  "depth.gzero": [
    {
      "id": "depth.gzero.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Noetherian 환 R의 G₀(R)를 정의할 때 어떤 대상을 생성원으로 사용하는가?",
      "why": "유한 생성 R-가군의 동형류마다 생성원을 하나씩 두고 짧은 완전열에서 얻는 관계를 부과한다.",
      "choices": [
        "finitely generated modules의 isomorphism classes",
        "R의 가역원만",
        "R의 소아이디얼만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "G₀(R)의 defining short exact relation은?",
      "why": "exact sequence additivity이다.",
      "choices": [
        "[M]=[M']+[M''] for 0→M'→M→M''→0",
        "[M]=[M'][M'']",
        "[M]=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Cartan homomorphism K₀(R)→G₀(R)의 기본 작용은?",
      "why": "inclusion of projective modules이다.",
      "choices": [
        "finitely generated projective module class를 그 module의 G₀ class로 보냄",
        "모든 module을 its dual로",
        "모든 class를 0으로"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite length module의 length는?",
      "why": "Jordan–Hölder로 well-defined이다.",
      "choices": [
        "composition series의 simple factor 수",
        "generators 수 항상",
        "underlying set cardinality"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "field k의 G₀(k)는?",
      "why": "finite-dimensional vector spaces의 dimension이다.",
      "choices": [
        "Z",
        "k×",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "short exact sequence of finite length modules에서 length는?",
      "why": "composition factors를 연결한다.",
      "choices": [
        "additive",
        "multiplicative 항상",
        "항상 일정"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "G₀(k)에서 [k⁵]−[k²]의 integer는?",
      "why": "dimension 차이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "depth.gzero.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "G₀(Z)에서 [Z/7]은?",
      "why": "0→Z --×7→Z→Z/7→0을 적용한다.",
      "choices": [
        "0",
        "7[Z]",
        "[Z]"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.gzero.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "R=k[ε]/(ε²)의 G₀에서 [R]은 [k]의 몇 배인가?",
      "why": "0→(ε)→R→k→0에서 (ε)≅k이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "depth.gzero.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "R=k[ε]/(ε²)의 simple module isomorphism class 수는?",
      "why": "unique maximal ideal의 residue field k이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "depth.enriched": [
    {
      "id": "depth.enriched.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "V-enriched category의 hom-object는 어디에 속하는가?",
      "why": "ordinary hom-set을 V-object로 일반화한다.",
      "choices": [
        "monoidal category V",
        "반드시 Set",
        "항상 underlying objects의 product"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "V-enriched category의 composition morphism의 형식은?",
      "why": "monoidal product로 composition을 정의한다.",
      "choices": [
        "C(y,z)⊗C(x,y)→C(x,z)",
        "C(x,z)→C(y,z)⊗C(x,y) 항상",
        "C(x,y)→unit only"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "V-enriched identity morphism의 source는?",
      "why": "I→C(x,x)로 identity를 준다.",
      "choices": [
        "monoidal unit I",
        "zero object 항상",
        "C(x,x) 자체만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "k-linear category의 hom-objects는?",
      "why": "Vect_k-enrichment이다.",
      "choices": [
        "k-vector spaces이며 composition이 bilinear",
        "모든 hom-set이 singleton",
        "모든 morphism이 invertible"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Set with Cartesian product에 enriched된 category는?",
      "why": "hom-object가 set이다.",
      "choices": [
        "ordinary locally small category",
        "항상 poset",
        "항상 group"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Ab-enriched category를 흔히 무엇이라 부르는가?",
      "why": "composition이 bilinear인 abelian-group hom을 갖는다.",
      "choices": [
        "preadditive category",
        "항상 abelian category",
        "discrete category"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "k-linear category에서 zero morphism과의 합성은?",
      "why": "bilinearity이다.",
      "choices": [
        "zero morphism",
        "identity 항상",
        "반드시 nonzero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite-dimensional k-vector spaces V,W, dim V=2, dim W=3이면 Hom_k(V,W)의 dimension은?",
      "why": "3×2 matrix entries이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "depth.enriched.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "preadditive category의 biproduct가 있으면 f:A→C와 g:B→C에서 induced A⊕B→C의 formula는?",
      "why": "biproduct projection과 additivity로 restriction을 맞춘다.",
      "choices": [
        "fπ_A+gπ_B",
        "fπ_A−gπ_B 항상",
        "zero 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.enriched.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "one-object k-linear category의 endomorphism object는?",
      "why": "composition이 associative multiplication이다.",
      "choices": [
        "unital associative k-algebra",
        "항상 field",
        "항상 commutative algebra"
      ],
      "answerIndex": 0
    }
  ],
  "depth.factorization": [
    {
      "id": "depth.factorization.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "morphism i가 p에 대한 left lifting property를 갖는다는 뜻은?",
      "why": "두 triangles를 commute시키는 lift가 존재한다.",
      "choices": [
        "모든 commutative square with i left and p right에 diagonal filler 존재",
        "모든 square가 pullback",
        "i와 p가 항상 inverse"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "weak factorization system (L,R)의 orthogonality 조건은?",
      "why": "mutual lifting properties이다.",
      "choices": [
        "L=LLP(R), R=RLP(L)",
        "L과 R이 항상 disjoint",
        "L=R=all maps 반드시"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "weak factorization system의 factorization axiom은?",
      "why": "left class 다음 right class로 분해한다.",
      "choices": [
        "모든 f=p∘i with i∈L,p∈R",
        "모든 f가 identity",
        "모든 f가 monomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "model category의 세 distinguished morphism classes는?",
      "why": "homotopy theory를 위한 세 종류이다.",
      "choices": [
        "weak equivalences, cofibrations, fibrations",
        "monos, epis, identities만",
        "all maps, empty maps, constants"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "weak equivalences의 two-out-of-three property는?",
      "why": "세 morphisms 사이의 closure property이다.",
      "choices": [
        "f,g,gf 중 두 개가 weak equivalence이면 나머지도",
        "하나만 그러면 모두",
        "합성은 항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "model category의 trivial cofibration은 어떤 morphism에 대해 LLP를 갖는가?",
      "why": "model lifting axiom이다.",
      "choices": [
        "모든 fibrations",
        "모든 cofibrations",
        "모든 maps 반드시"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "isomorphism i는 임의 p에 대한 LLP를 갖는가?",
      "why": "i⁻¹을 이용해 filler를 만든다.",
      "choices": [
        "그렇다",
        "아니다",
        "p도 iso일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "identity map은 weak equivalence인가?",
      "why": "isomorphisms는 weak equivalences이다.",
      "choices": [
        "그렇다",
        "아니다",
        "nonempty objects만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "model category에서 f=p i이고 f,i가 weak equivalences라면 p는?",
      "why": "two-out-of-three이다.",
      "choices": [
        "weak equivalence",
        "항상 non-weak-equivalence",
        "판정 불가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.factorization.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "trivial fibration의 두 defining class는?",
      "why": "두 class의 교집합이다.",
      "choices": [
        "fibration과 weak equivalence",
        "cofibration과 fibration만",
        "monomorphism과 epimorphism"
      ],
      "answerIndex": 0
    }
  ],
  "depth.reedy": [
    {
      "id": "depth.reedy.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Reedy category의 degree function은 objects를 어디로 보내는가?",
      "why": "direct와 inverse maps의 방향을 제어한다.",
      "choices": [
        "nonnegative integers",
        "arbitrary field",
        "morphisms only"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "nonidentity direct morphism의 degree 변화는?",
      "why": "Reedy direct subcategory의 정의이다.",
      "choices": [
        "strict increase",
        "strict decrease",
        "항상 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "nonidentity inverse morphism의 degree 변화는?",
      "why": "inverse subcategory의 정의이다.",
      "choices": [
        "strict decrease",
        "strict increase",
        "항상 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Reedy factorization의 순서는?",
      "why": "각 morphism의 unique factorization이다.",
      "choices": [
        "inverse morphism 다음 direct morphism",
        "두 arbitrary direct maps",
        "항상 두 isomorphisms"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "simplex category Δ에서 injective order-preserving maps는?",
      "why": "ordinal dimension을 증가시킨다.",
      "choices": [
        "direct morphisms",
        "inverse morphisms",
        "항상 isomorphisms"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Δ에서 surjective order-preserving maps는?",
      "why": "ordinal dimension을 감소시킨다.",
      "choices": [
        "inverse morphisms",
        "direct morphisms",
        "항상 injective"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Δ의 [2]→[1], 0↦0,1↦0,2↦1은?",
      "why": "order-preserving surjection이다.",
      "choices": [
        "inverse morphism",
        "direct nonidentity",
        "identity"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Δ의 [0]→[3]인 모든 maps는?",
      "why": "singleton에서 가는 map은 injective이다.",
      "choices": [
        "direct",
        "inverse nonidentity",
        "nonexistent"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "Δ의 [2]→[3]에서 images가 1,1,3이면 Reedy factorization의 intermediate ordinal은?",
      "why": "image에 두 점이 있어 surjection to [1] 뒤 injection이다.",
      "choices": [
        "[1]",
        "[2]",
        "[3]"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.reedy.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Reedy category의 degree-zero object에서 nonidentity inverse map이 출발할 수 있는가?",
      "why": "degree가 음수가 될 수 없다.",
      "choices": [
        "아니다",
        "그렇다",
        "항상 유일하게 존재"
      ],
      "answerIndex": 0
    }
  ],
  "depth.mixing": [
    {
      "id": "depth.mixing.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite ergodic Markov chain의 mixing time t_mix(ε)는?",
      "why": "worst-case distance threshold이다.",
      "choices": [
        "max_x TV(P^t(x,·),π)≤ε인 최소 t",
        "첫 return time",
        "stationary probability의 역수"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "reversible chain의 detailed balance 식은?",
      "why": "stationary probability flux의 대칭이다.",
      "choices": [
        "π(x)P(x,y)=π(y)P(y,x)",
        "P(x,y)=π(x) 항상",
        "P²=P"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "lazy chain의 표준 조건은?",
      "why": "self-loop 확률이 적어도 절반이다.",
      "choices": [
        "모든 state x에서 P(x,x)≥1/2",
        "모든 transitions가 0",
        "모든 state가 absorbing"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "irreducible lazy reversible finite chain의 spectral gap은?",
      "why": "λ₁=1 아래 두 번째 eigenvalue와의 차이다.",
      "choices": [
        "1−λ₂ (eigenvalues decreasing)",
        "λ₂−1",
        "λ₁+λ₂"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite irreducible chain에서 detailed balance를 만족하는 probability π는?",
      "why": "x에 대해 balance를 합산한다.",
      "choices": [
        "stationary",
        "항상 uniform",
        "항상 point mass"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite reversible chain의 P는 L²(π)에서?",
      "why": "detailed balance를 내적에 적용한다.",
      "choices": [
        "self-adjoint",
        "skew-adjoint always",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "P=[[3/4,1/4],[1/4,3/4]]의 spectral gap은?",
      "why": "eigenvalues 1,1/2이다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    },
    {
      "id": "depth.mixing.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "P=[[1/2,1/2],[1/2,1/2]]에서 t_mix(1/4)는?",
      "why": "한 step 후 uniform이고 초기 TV=1/2이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "depth.mixing.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "P=[[1−a,a],[a,1−a]], 0<a<1/2에서 state 0으로 시작한 t-step TV distance는?",
      "why": "nontrivial eigenvalue가 1−2a이다.",
      "choices": [
        "(1−2a)^t/2",
        "a^t",
        "1/2 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.mixing.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "finite irreducible symmetric transition matrix의 stationary distribution은?",
      "why": "column sums도 1이다.",
      "choices": [
        "uniform",
        "항상 degree-proportional nonuniform",
        "없다"
      ],
      "answerIndex": 0
    }
  ],
  "depth.networks": [
    {
      "id": "depth.networks.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite undirected connected graph의 simple random walk에서 P(x,y)는 adjacent y에 대해?",
      "why": "neighbor를 uniform하게 고른다.",
      "choices": [
        "1/deg(x)",
        "1/deg(y)",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.networks.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "electrical network의 positive conductance c와 resistance r의 관계는?",
      "why": "positive resistance의 reciprocal이다.",
      "choices": [
        "c=1/r",
        "c=r²",
        "c+r=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.networks.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "cover time of a finite graph walk는?",
      "why": "모든 state 방문을 요구한다.",
      "choices": [
        "모든 vertices를 방문할 때까지의 시간",
        "첫 return time",
        "첫 edge crossing"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.networks.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "effective resistance between two terminals의 정의적 해석은?",
      "why": "Ohm law로 equivalent resistance를 정의한다.",
      "choices": [
        "unit current를 흘릴 때 voltage difference",
        "모든 edge resistance의 단순 합 항상",
        "두 vertices의 graph distance 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.networks.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "finite connected undirected simple graph with at least one edge의 simple random walk stationary probability π(x)는?",
      "why": "detailed balance 및 degree sum formula이다.",
      "choices": [
        "deg(x)/(2|E|)",
        "1/|E| 항상",
        "uniform 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.networks.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "series resistances r₁,r₂의 equivalent resistance는?",
      "why": "같은 current에서 voltage drops가 더해진다.",
      "choices": [
        "r₁+r₂",
        "r₁r₂",
        "1/(r₁+r₂)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.networks.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "resistance 2와 3의 series equivalent는?",
      "why": "2+3이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "depth.networks.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "resistance 4와 4의 parallel equivalent는?",
      "why": "1/r=1/4+1/4이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "depth.networks.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "triangle with all edge resistance 1에서 두 vertices 사이 effective resistance는?",
      "why": "resistance 1 path와 resistance 2 path가 parallel이다.",
      "written": {
        "type": "rational",
        "expected": "2/3"
      }
    },
    {
      "id": "depth.networks.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "path graph with three vertices의 middle vertex stationary probability는?",
      "why": "degree 2, total degree 4이다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    }
  ],
  "depth.girsanov": [
    {
      "id": "depth.girsanov.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "probability measure Q가 P에 absolutely continuous라는 뜻은?",
      "why": "Q≪P이다.",
      "choices": [
        "P(A)=0이면 Q(A)=0",
        "P와 Q가 반드시 동일",
        "서로 disjoint supports"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "equivalent probability measures의 조건은?",
      "why": "null events가 일치한다.",
      "choices": [
        "Q≪P 및 P≪Q",
        "Q(A)=1−P(A)",
        "모든 events가 independent"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Radon–Nikodym derivative Z=dQ/dP의 integral property는?",
      "why": "measure change의 density이다.",
      "choices": [
        "Q(A)=∫_A Z dP",
        "Q(A)=P(A)/Z(A) 항상",
        "Z는 항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "continuous local martingale M의 stochastic exponential은?",
      "why": "quadratic variation compensation을 포함한다.",
      "choices": [
        "exp(M_t−M₀−[M]_t/2)",
        "exp([M]_t)",
        "M_t²"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "constant θ, standard Brownian B에서 Z_t=exp(θB_t−θ²t/2)의 expectation은?",
      "why": "Gaussian moment generating formula이다.",
      "choices": [
        "1",
        "0",
        "exp(θ²t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fixed horizon T에서 dQ=Z_T dP인 위 convention에서 Q-Brownian motion은?",
      "why": "constant-drift Girsanov theorem이다.",
      "choices": [
        "B_t−θt",
        "B_t+θt",
        "B_t²−t"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "θ=2, t=3에서 exponential compensator θ²t/2는?",
      "why": "4·3/2이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "depth.girsanov.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "nonnegative density Z with E_P Z=1이 정의하는 Q의 total mass는?",
      "why": "Q(Ω)=E_P Z이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "depth.girsanov.q09",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Z>0 P-a.s., E_P Z=1이면 Q(A)=E_P[Z1_A]가 P와 equivalent인가?",
      "why": "positive density이므로 양쪽 null sets가 같다.",
      "choices": [
        "그렇다",
        "아니다",
        "Z가 constant일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.girsanov.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "fixed horizon T≥4에서 dQ=exp(3B_T−9T/2)dP이면 E_Q B_4는?",
      "why": "B_t−θt가 Q-Brownian이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    }
  ],
  "depth.localtime": [
    {
      "id": "depth.localtime.q01",
      "language": "ko",
      "difficulty": 1,
      "prompt": "standard Brownian local time L_t^a의 occupation density normalization은?",
      "why": "시간 occupation measure의 공간 density이다.",
      "choices": [
        "∫₀ᵗ f(B_s)ds=∫_R f(a)L_t^a da",
        "∫₀ᵗ f(B_s)ds=f(a)L_t^a 항상",
        "L_t^a=B_t−a"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q02",
      "language": "ko",
      "difficulty": 1,
      "prompt": "continuous semimartingale의 symmetric local time convention에서 Tanaka formula for |X_t−a|의 local-time coefficient는?",
      "why": "standard symmetric normalization이다.",
      "choices": [
        "1",
        "2",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q03",
      "language": "ko",
      "difficulty": 1,
      "prompt": "fixed a에서 Brownian local time t↦L_t^a의 monotonicity는?",
      "why": "방문 occupation이 누적된다.",
      "choices": [
        "nondecreasing",
        "strictly decreasing",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q04",
      "language": "ko",
      "difficulty": 1,
      "prompt": "local time measure dL_t^a의 support는?",
      "why": "level a에서만 증가한다.",
      "choices": [
        "{t:B_t=a}에 포함",
        "항상 전체 time interval",
        "{t:B_t≠a}에 포함"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q05",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Brownian B₀=0의 Tanaka formula는?",
      "why": "absolute value의 generalized Itô formula이다.",
      "choices": [
        "|B_t|=∫₀ᵗ sign(B_s)dB_s+L_t^0",
        "|B_t|=B_t+L_t^0",
        "|B_t|=B_t²"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q06",
      "language": "ko",
      "difficulty": 1,
      "prompt": "Brownian local time의 spatial integral ∫_R L_t^a da는?",
      "why": "occupation density formula에 f=1을 대입한다.",
      "choices": [
        "t",
        "B_t",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q07",
      "language": "ko",
      "difficulty": 2,
      "prompt": "time 5에서 ∫_R L_5^a da는?",
      "why": "total occupation time이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "depth.localtime.q08",
      "language": "ko",
      "difficulty": 2,
      "prompt": "Brownian path가 [0,t] 동안 level a에 도달하지 않았다면 L_t^a는?",
      "why": "support property이다.",
      "choices": [
        "0",
        "항상 t",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q09",
      "language": "ko",
      "difficulty": 3,
      "prompt": "B₀=0에서 E[L_t^0]의 값은?",
      "why": "Tanaka의 martingale term 평균이 0이고 E|N(0,t)|=√(2t/π)이다.",
      "choices": [
        "√(2t/π)",
        "t",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "depth.localtime.q10",
      "language": "ko",
      "difficulty": 2,
      "prompt": "L_0^a는?",
      "why": "초기 occupation time은 0이다.",
      "choices": [
        "0",
        "1",
        "a"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "vakil/13": [
    "depth.regular"
  ],
  "vakil/21": [
    "depth.differentials"
  ],
  "vakil/22": [
    "depth.blowup"
  ],
  "bh/4": [
    "depth.hilbert"
  ],
  "bh/5": [
    "depth.stanley"
  ],
  "bh/7": [
    "depth.determinantal"
  ],
  "rosenberg/4": [
    "depth.milnor-k2"
  ],
  "milnor-k/11": [
    "depth.milnor-k2"
  ],
  "swan/5": [
    "depth.gzero"
  ],
  "swan/6": [
    "depth.gzero"
  ],
  "bor2/6": [
    "depth.enriched"
  ],
  "riehl-cht/3": [
    "depth.enriched"
  ],
  "riehl-cht/11": [
    "depth.factorization"
  ],
  "riehl-cht/12": [
    "depth.factorization"
  ],
  "riehl-cht/14": [
    "depth.reedy"
  ],
  "levin-peres/7": [
    "depth.mixing"
  ],
  "levin-peres/12": [
    "depth.mixing"
  ],
  "levin-peres/18": [
    "depth.mixing"
  ],
  "levin-peres/9": [
    "depth.networks"
  ],
  "levin-peres/11": [
    "depth.networks"
  ],
  "revuz-yor/8": [
    "depth.girsanov"
  ],
  "legall/9": [
    "depth.localtime"
  ],
  "revuz-yor/6": [
    "depth.localtime"
  ],
  "kallenberg/29": [
    "depth.localtime"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
