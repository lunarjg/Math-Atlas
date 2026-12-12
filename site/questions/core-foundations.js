// Core analysis, topology and further algebra questions.
'use strict';
(()=>{
const {registerTopic,assignTopics}=MA.challenge;
const data=[
 [
  "ra.riemann",
  [
   [
    "darboux",
    2,
    "bounded real f on [a,b]의 Riemann integrability 조건은?",
    [
     "upper Darboux integral과 lower Darboux integral이 같음",
     "모든 upper sum이 0",
     "f가 반드시 differentiable"
    ],
    "상합의 infimum과 하합의 supremum이 일치해야 한다."
   ],
   [
    "refine",
    1,
    "partition을 refine하면 Darboux upper sum은?",
    [
     "증가하지 않는다",
     "반드시 엄밀히 증가한다",
     "항상 0이 된다"
    ],
    "각 세분 구간의 supremum은 원래 구간의 supremum 이하이다."
   ],
   [
    "lower",
    1,
    "partition을 refine하면 Darboux lower sum은?",
    [
     "감소하지 않는다",
     "반드시 감소한다",
     "항상 upper sum과 같다"
    ],
    "각 세분 구간의 infimum은 원래 infimum 이상이다."
   ],
   [
    "criterion",
    3,
    "bounded f:[a,b]→ℝ가 Riemann integrable일 Lebesgue criterion은?",
    [
     "불연속점 집합이 Lebesgue null",
     "불연속점이 반드시 공집합",
     "f가 반드시 Lipschitz"
    ],
    "유계 함수의 적분 가능성 판정이다."
   ],
   [
    "dirichlet",
    2,
    "[0,1]에서 유리수 indicator는 Riemann integrable인가?",
    [
     "아니다",
     "그렇다, 적분 0",
     "그렇다, 적분 1"
    ],
    "모든 비퇴화 소구간에서 sup=1, inf=0이다."
   ],
   [
    "monotone",
    2,
    "닫힌 유계 구간 위 유한 실수값 단조함수는?",
    [
     "Riemann integrable",
     "반드시 연속",
     "반드시 differentiable"
    ],
    "상하합 차이를 mesh와 전체 variation으로 제한한다."
   ],
   [
    "single",
    2,
    "[0,1]에서 f(1/2)=7이고 나머지 점에서 f=0일 때 Riemann 적분은?",
    [
     "integer",
     "0"
    ],
    "한 점에서의 값은 적분에 영향을 주지 않는다."
   ],
   [
    "bound",
    2,
    "[1,4]에서 integrable f가 2≤f≤5이면 ∫f의 가능한 범위는?",
    [
     "6 이상 15 이하",
     "2 이상 5 이하",
     "0 이상 3 이하"
    ],
    "구간 길이 3을 경계값에 곱한다."
   ],
   [
    "primitive",
    2,
    "continuous f에 대해 F(x)=∫_a^x f(t)dt이면 내부점에서 F′(x)는?",
    [
     "f(x)",
     "f′(x) 항상",
     "0 항상"
    ],
    "미적분학의 기본정리이다."
   ],
   [
    "poly",
    2,
    "∫₀¹ (3x²+2x)dx의 값은?",
    [
     "integer",
     "2"
    ],
    "원시함수 x³+x²에 끝점을 대입한다."
   ]
  ]
 ],
 [
  "ra.metric",
  [
   [
    "triangle",
    1,
    "metric d가 만족해야 하는 triangle inequality는?",
    [
     "d(x,z)≤d(x,y)+d(y,z)",
     "d(x,z)=d(x,y)+d(y,z) 항상",
     "d(x,y)≤0 항상"
    ],
    "metric의 공리이다."
   ],
   [
    "cauchy",
    1,
    "complete metric space에서 모든 Cauchy sequence는?",
    [
     "공간 안에서 수렴",
     "반드시 상수",
     "반드시 발산"
    ],
    "완비성의 정의이다."
   ],
   [
    "closed",
    2,
    "complete metric space의 closed subset은 induced metric으로?",
    [
     "complete",
     "반드시 compact",
     "반드시 finite"
    ],
    "Cauchy sequence의 극한이 closed subset에 남는다."
   ],
   [
    "compact",
    3,
    "metric space의 compactness와 동치인 것은?",
    [
     "complete이고 totally bounded",
     "bounded이기만 함",
     "complete이기만 함"
    ],
    "거리공간의 표준 compactness 판정이다."
   ],
   [
    "discrete",
    2,
    "무한 집합에 discrete metric을 주면?",
    [
     "complete이고 bounded이지만 compact가 아님",
     "compact",
     "complete가 아님"
    ],
    "서로 다른 점의 거리가 1이라 finite 1/2-net이 없다."
   ],
   [
    "distance",
    2,
    "ℝ²에서 d₁((1,2),(4,−2))의 값은?",
    [
     "integer",
     "7"
    ],
    "Manhattan metric으로 3+4이다."
   ],
   [
    "contraction",
    2,
    "비어 있지 않은 complete metric space의 contraction self-map은?",
    [
     "유일한 fixed point 존재",
     "fixed point가 반드시 무한히 많음",
     "fixed point 없음"
    ],
    "Banach fixed point theorem이다."
   ],
   [
    "ball",
    2,
    "metric space의 모든 open ball은?",
    [
     "open set",
     "항상 closed set",
     "항상 compact"
    ],
    "triangle inequality로 각 내부점 근처 작은 ball을 얻는다."
   ],
   [
    "equiv",
    3,
    "같은 위상을 유도하는 두 metric은?",
    [
     "수렴 수열은 같지만 Cauchy 수열은 다를 수 있음",
     "항상 같은 Cauchy 수열을 가짐",
     "반드시 metric 값도 동일"
    ],
    "완비성은 일반적으로 위상 불변량이 아니다."
   ],
   [
    "counter",
    2,
    "usual metric에서 (0,1)이 완비가 아닌 예는?",
    [
     "1/n (n≥2)",
     "상수 수열 1/2",
     "수렴 수열 1/2+1/(4n)"
    ],
    "첫 수열의 극한 0이 공간 밖에 있다."
   ]
  ]
 ],
 [
  "top.separation",
  [
   [
    "t1",
    1,
    "T₁ 공간에서 singleton은?",
    [
     "closed",
     "항상 open",
     "항상 dense"
    ],
    "T₁의 동치 조건이다."
   ],
   [
    "haus",
    1,
    "Hausdorff 공간에서 서로 다른 두 점은?",
    [
     "서로소 열린 근방으로 분리 가능",
     "같은 열린 근방만 가짐",
     "반드시 isolated"
    ],
    "T₂ 정의이다."
   ],
   [
    "regular",
    1,
    "regular T₁ 공간의 분리 대상은?",
    [
     "점과 그 점을 포함하지 않는 closed set",
     "서로 다른 점만",
     "임의의 두 open set"
    ],
    "서로소 open neighborhoods를 요구한다."
   ],
   [
    "normal",
    1,
    "normal T₁ 공간의 분리 대상은?",
    [
     "서로소 closed sets",
     "서로소 open sets만",
     "모든 두 점이 동일"
    ],
    "서로소 열린 근방으로 분리한다."
   ],
   [
    "urysohn",
    3,
    "normal T₁ 공간의 서로소 closed sets A,B에 대한 Urysohn lemma는?",
    [
     "f:X→[0,1] 연속, f(A)⊆{0}, f(B)⊆{1} 존재",
     "f는 항상 injective",
     "f는 항상 constant"
    ],
    "두 집합을 연속함수로 분리한다."
   ],
   [
    "compacthaus",
    3,
    "compact Hausdorff 공간은?",
    [
     "normal",
     "항상 metrizable",
     "항상 second countable"
    ],
    "compactness로 유한 근방 선택을 한다."
   ],
   [
    "count",
    2,
    "second countable 공간은?",
    [
     "first countable",
     "항상 compact",
     "항상 discrete"
    ],
    "가산 basis에서 점을 포함하는 부분을 취한다."
   ],
   [
    "lindelof",
    2,
    "second countable 공간의 임의 open cover는?",
    [
     "가산 subcover를 가짐",
     "유한 subcover를 반드시 가짐",
     "subcover가 불가능"
    ],
    "basis 원소별 하나를 선택한다."
   ],
   [
    "metric",
    2,
    "모든 metric space는?",
    [
     "normal T₁",
     "항상 compact",
     "항상 separable"
    ],
    "거리함수를 이용하여 closed sets를 분리한다."
   ],
   [
    "limit",
    2,
    "Hausdorff 공간의 수렴 수열의 극한은?",
    [
     "유일하다",
     "항상 두 개",
     "공간의 모든 점"
    ],
    "서로소 근방과 eventual membership에 모순이다."
   ]
  ]
 ],
 [
  "measure.measurable",
  [
   [
    "def",
    1,
    "real-valued measurable f의 정의와 동치인 것은?",
    [
     "모든 a∈ℝ에 대해 {f>a}가 measurable",
     "f의 모든 level set이 반드시 open",
     "f가 반드시 continuous"
    ],
    "half-lines가 Borel σ-algebra를 생성한다."
   ],
   [
    "indicator",
    1,
    "measurable space의 집합 A에 대해 1_A가 measurable일 조건은?",
    [
     "A가 measurable",
     "A가 반드시 finite",
     "A가 반드시 open"
    ],
    "{1_A>1/2}=A이다."
   ],
   [
    "sum",
    2,
    "유한 실수값 measurable functions f,g의 합은?",
    [
     "measurable",
     "항상 nonmeasurable",
     "항상 continuous"
    ],
    "ℝ²의 Borel structure와 덧셈 연속성을 사용한다."
   ],
   [
    "product",
    2,
    "유한 실수값 measurable f,g의 곱은?",
    [
     "measurable",
     "반드시 bounded",
     "항상 positive"
    ],
    "곱셈은 연속이다."
   ],
   [
    "limit",
    2,
    "measurable real function sequence의 존재하는 점별 real limit은?",
    [
     "measurable",
     "반드시 continuous",
     "반드시 nonmeasurable"
    ],
    "limsup 및 liminf의 가측성을 이용한다."
   ],
   [
    "sup",
    2,
    "가산 measurable functions의 pointwise supremum은?",
    [
     "extended-real measurable",
     "반드시 finite-valued",
     "항상 constant"
    ],
    "{sup f_n>a}=∪{f_n>a}이다."
   ],
   [
    "borel",
    2,
    "ℝ의 continuous real function은?",
    [
     "Borel measurable",
     "항상 Riemann integrable over ℝ",
     "항상 bounded"
    ],
    "open set의 inverse image가 open이다."
   ],
   [
    "simple",
    2,
    "비음 measurable f는?",
    [
     "증가하는 nonnegative simple functions의 점별극한으로 표현 가능",
     "반드시 simple function",
     "항상 bounded"
    ],
    "dyadic truncation으로 근사한다."
   ],
   [
    "count",
    2,
    "[0,1]에서 rational indicator는 Lebesgue measurable인가?",
    [
     "그렇다",
     "아니다",
     "유리수가 finite일 때만 그렇다"
    ],
    "가산 집합은 Borel이다."
   ],
   [
    "compose",
    2,
    "measurable f:X→ℝ와 continuous g:ℝ→ℝ의 합성은?",
    [
     "measurable",
     "반드시 constant",
     "항상 nonmeasurable"
    ],
    "Borel inverse image를 합성한다."
   ]
  ]
 ],
 [
  "measure.convergence",
  [
   [
    "measure",
    1,
    "f_n→f in measure의 정의는?",
    [
     "모든 ε>0에 대해 μ({∣f_n−f∣>ε})→0",
     "모든 점에서 차이가 0",
     "항상 uniform convergence"
    ],
    "오차가 큰 집합의 측도가 소멸해야 한다."
   ],
   [
    "ae",
    2,
    "finite measure space에서 a.e. convergence는?",
    [
     "convergence in measure를 함의",
     "uniform convergence를 함의",
     "L¹ convergence를 반드시 함의"
    ],
    "indicator에 dominated convergence를 적용한다."
   ],
   [
    "sub",
    3,
    "in-measure convergence를 하는 수열에서 얻을 수 있는 것은?",
    [
     "a.e. 수렴하는 subsequence",
     "모든 점에서 수렴하는 원래 수열",
     "반드시 uniform convergence"
    ],
    "오차 집합 측도를 summable하게 subsequence를 선택한다."
   ],
   [
    "egorov",
    3,
    "finite measure space에서 a.e. 수렴하는 유한 실수값 함수열에 Egorov theorem을 적용하면?",
    [
     "임의로 작은 측도의 예외 집합 밖에서 uniform convergence",
     "예외 없이 uniform",
     "항상 L∞ convergence"
    ],
    "almost uniform convergence이다."
   ],
   [
    "lp",
    2,
    "f_n→f in L²이면 in measure인가?",
    [
     "그렇다",
     "아니다",
     "finite measure일 때만 그렇다"
    ],
    "Chebyshev inequality를 적용한다."
   ],
   [
    "mass",
    2,
    "Lebesgue measure ℝ에서 1_[n,n+1]은 0으로 in measure 수렴하는가?",
    [
     "아니다",
     "그렇다",
     "uniform convergence한다"
    ],
    "ε=1/2에 대한 오차 집합 측도가 항상 1이다."
   ],
   [
    "spike",
    2,
    "[0,1]에서 f_n=n·1_(0,1/n)은 0으로 L¹ 수렴하는가?",
    [
     "아니다",
     "그렇다",
     "적분이 항상 0이다"
    ],
    "L¹ norm은 항상 1이다."
   ],
   [
    "uniform",
    2,
    "finite measure space에서 uniform convergence는?",
    [
     "convergence in measure를 함의",
     "a.e. convergence를 함의하지 않음",
     "점별 convergence를 함의하지 않음"
    ],
    "충분히 큰 n에서 오차 집합이 비어 있다."
   ],
   [
    "unique",
    2,
    "in measure limit은 어떤 의미로 유일한가?",
    [
     "a.e. equality까지",
     "모든 점에서 반드시 동일",
     "전혀 유일하지 않음"
    ],
    "triangle inequality로 두 limit의 차이 집합을 제어한다."
   ],
   [
    "riesz",
    2,
    "in measure 수렴의 a.e. subsequence 증명에서 자주 쓰는 정리는?",
    [
     "Borel–Cantelli lemma",
     "Rolle theorem",
     "Cayley–Hamilton"
    ],
    "summable measure error sets의 limsup 측도가 0이다."
   ]
  ]
 ],
 [
  "measure.product",
  [
   [
    "rect",
    1,
    "product measure에서 measurable rectangle A×B의 측도는?",
    [
     "μ(A)ν(B) (0·∞=0)",
     "μ(A)+ν(B)",
     "항상 0"
    ],
    "product measure의 정의이다."
   ],
   [
    "area",
    1,
    "Lebesgue rectangle [0,3]×[0,4]의 면적은?",
    [
     "integer",
     "12"
    ],
    "길이의 곱이다."
   ],
   [
    "tonelli",
    2,
    "σ-finite measure spaces의 nonnegative measurable f에 대해 반복적분은?",
    [
     "product integral과 같음, ∞ 허용",
     "반드시 finite",
     "순서에 따라 항상 다름"
    ],
    "Tonelli theorem이다."
   ],
   [
    "fubini",
    3,
    "σ-finite product space에서 f∈L¹이면?",
    [
     "a.e. section 적분 가능, iterated integrals 동일",
     "모든 section이 반드시 integrable",
     "f가 반드시 nonnegative"
    ],
    "Fubini theorem이다."
   ],
   [
    "tensor",
    2,
    "두 σ-finite measure spaces에서 ∫f dμ=2, ∫g dν=3이고 f,g integrable이면 ∫f(x)g(y)d(μ×ν)는?",
    [
     "integer",
     "6"
    ],
    "Fubini로 곱으로 분리한다."
   ],
   [
    "diag",
    2,
    "[0,1]²의 diagonal {(x,x)}의 Lebesgue measure는?",
    [
     "integer",
     "0"
    ],
    "각 vertical section이 singleton이므로 Tonelli를 적용한다."
   ],
   [
    "sigma",
    2,
    "product σ-algebra는 무엇으로 생성되는가?",
    [
     "measurable rectangles",
     "모든 subsets 항상",
     "diagonal만"
    ],
    "직사각형들의 생성 σ-algebra이다."
   ],
   [
    "null",
    2,
    "μ(A)=0인 measurable A와 σ-finite space Y에 대해 μ×ν(A×Y)는?",
    [
     "integer",
     "0"
    ],
    "Y를 finite measure sets로 분해한다."
   ],
   [
    "section",
    2,
    "product σ-algebra에 속하는 집합의 각 fixed-coordinate section은?",
    [
     "measurable",
     "항상 open",
     "항상 finite"
    ],
    "이 성질을 갖는 집합족이 σ-algebra를 이룬다."
   ],
   [
    "indicator",
    2,
    "nonnegative measurable h=1_E에 대한 Tonelli 식은?",
    [
     "product measure E=∫ν(E_x)dμ(x)",
     "product measure E=μ(X) 항상",
     "모든 section measure가 동일"
    ],
    "indicator 적분을 반복한다."
   ]
  ]
 ],
 [
  "fa.hilbert",
  [
   [
    "complete",
    1,
    "Hilbert space의 정의는?",
    [
     "complete inner product space",
     "모든 normed space",
     "모든 vector space"
    ],
    "내적으로 유도된 norm에 대해 완비이다."
   ],
   [
    "projection",
    2,
    "Hilbert space의 closed linear subspace M과 x에 대해?",
    [
     "유일한 nearest point P_M x 존재",
     "항상 x∈M",
     "nearest point가 존재하지 않음"
    ],
    "orthogonal projection theorem이다."
   ],
   [
    "riesz",
    2,
    "Hilbert space의 continuous linear functional은?",
    [
     "내적을 통해 유일한 vector로 표현",
     "반드시 영함수",
     "모든 linear functional은 불연속"
    ],
    "Riesz representation theorem이다."
   ],
   [
    "bessel",
    2,
    "orthonormal sequence (e_n)에 대해 Bessel inequality는?",
    [
     "Σ∣⟨x,e_n⟩∣²≤∥x∥²",
     "항상 Σ∣⟨x,e_n⟩∣²=0",
     "Σ∣⟨x,e_n⟩∣²≥∥x∥² 항상"
    ],
    "유한 orthogonal projections의 norm을 비교한다."
   ],
   [
    "parseval",
    2,
    "complete orthonormal basis에 대해 Parseval identity는?",
    [
     "Σ∣⟨x,e_n⟩∣²=∥x∥²",
     "Σ⟨x,e_n⟩=∥x∥ 항상",
     "모든 coefficient가 1"
    ],
    "부분합 projection이 x로 수렴한다."
   ],
   [
    "closed",
    2,
    "Hilbert space에서 (M⊥)⊥는 linear subspace M에 대해?",
    [
     "closure of M",
     "M 항상",
     "{0} 항상"
    ],
    "closed subspace projection을 이용한다."
   ],
   [
    "ell2",
    2,
    "ℓ²의 standard unit vectors e_n의 norm은?",
    [
     "integer",
     "1"
    ],
    "좌표 하나가 1이고 나머지 0이다."
   ],
   [
    "weak",
    2,
    "ℓ²에서 e_n은 norm으로 0에 수렴하는가?",
    [
     "아니다, 다만 weakly 0으로 수렴",
     "그렇다",
     "weakly도 수렴하지 않음"
    ],
    "모든 norm은 1이나 ℓ² sequence의 좌표는 0으로 간다."
   ],
   [
    "dense",
    2,
    "orthonormal set의 closed span이 H이면?",
    [
     "complete orthonormal set이다",
     "반드시 finite",
     "모든 vector가 기저 원소 하나"
    ],
    "closed linear span의 조건이다."
   ],
   [
    "sum",
    2,
    "orthogonal vectors x,y의 norm이 5,12이면 ∥x+y∥는?",
    [
     "integer",
     "13"
    ],
    "Pythagoras: √(25+144)=13이다."
   ]
  ]
 ],
 [
  "fa.hahnbanach",
  [
   [
    "real",
    2,
    "real Hahn–Banach theorem에서 subspace 위 linear functional f≤p를 연장할 때 p에 필요한 조건은?",
    [
     "sublinear",
     "반드시 linear",
     "반드시 strictly convex"
    ],
    "positive homogeneity와 subadditivity이다."
   ],
   [
    "norm",
    2,
    "normed space의 subspace 위 bounded functional의 Hahn–Banach extension은?",
    [
     "norm을 보존하며 전체로 연장 가능",
     "반드시 norm이 두 배",
     "전체로 연장 불가"
    ],
    "norm domination으로 정리를 적용한다."
   ],
   [
    "separate",
    2,
    "normed space에서 비영 x에 대해 norm-one functional f를 어떻게 고를 수 있는가?",
    [
     "f(x)=∥x∥",
     "f(x)=0 반드시",
     "f가 항상 0"
    ],
    "span{x} 위에서 정의하고 norm-preserving extension한다."
   ],
   [
    "dual",
    2,
    "normed space X의 dual X*는 점을 분리하는가?",
    [
     "그렇다",
     "아니다",
     "finite dimensional일 때만"
    ],
    "비영 x에 대해 x에서 nonzero인 functional이 존재한다."
   ],
   [
    "embed",
    3,
    "canonical map J:X→X**의 norm 관계는?",
    [
     "∥Jx∥=∥x∥",
     "∥Jx∥=0 항상",
     "∥Jx∥=2∥x∥"
    ],
    "dual norm과 Hahn–Banach norming functional이다."
   ],
   [
    "surj",
    2,
    "canonical isometric embedding X→X**가 전사인 Banach space는?",
    [
     "reflexive",
     "반드시 finite-dimensional",
     "반드시 Hilbert"
    ],
    "reflexivity의 정의이다."
   ],
   [
    "quotient",
    3,
    "closed proper subspace M⊊X와 x∉M에 대해?",
    [
     "M에서 0이고 x에서 nonzero인 bounded functional 존재",
     "모든 functional이 x에서도 0",
     "M이 반드시 finite-dimensional"
    ],
    "X/M의 norming functional을 lift한다."
   ],
   [
    "unique",
    3,
    "Hahn–Banach extension은 항상 유일한가?",
    [
     "아니다",
     "그렇다",
     "extension 자체가 항상 불가능"
    ],
    "예를 들어 ℝ²의 ∥·∥₁에서 x축 functional의 norm-preserving extension은 여러 개이다."
   ],
   [
    "functional",
    2,
    "ℝ²의 Euclidean norm에서 f(x,y)=3x+4y의 dual norm은?",
    [
     "integer",
     "5"
    ],
    "Cauchy–Schwarz와 (3,4) 방향에서 equality이다."
   ],
   [
    "sublinear",
    2,
    "norm p(x)=∥x∥는 sublinear인가?",
    [
     "그렇다",
     "아니다",
     "내적공간일 때만"
    ],
    "triangle inequality와 positive homogeneity를 만족한다."
   ]
  ]
 ],
 [
  "fa.compact",
  [
   [
    "def",
    2,
    "bounded linear operator T가 compact라는 조건은?",
    [
     "bounded sets의 image가 relatively compact",
     "T의 domain이 반드시 compact",
     "T가 반드시 invertible"
    ],
    "단위공의 image closure가 compact이다."
   ],
   [
    "finite",
    2,
    "finite-rank bounded operator는?",
    [
     "compact",
     "반드시 injective",
     "반드시 surjective"
    ],
    "finite-dimensional bounded sets는 relatively compact이다."
   ],
   [
    "identity",
    2,
    "무한 차원 Banach space의 identity operator는 compact인가?",
    [
     "아니다",
     "그렇다",
     "separable일 때만 그렇다"
    ],
    "Riesz lemma로 unit ball이 compact가 아님을 보인다."
   ],
   [
    "normlimit",
    2,
    "Banach codomain을 갖는 compact operators의 operator-norm limit은?",
    [
     "compact",
     "항상 finite-rank",
     "항상 invertible"
    ],
    "totally bounded image 근사와 완비성을 이용한다."
   ],
   [
    "compose",
    2,
    "compact T와 bounded S의 합성 ST 또는 TS가 정의되면?",
    [
     "compact",
     "항상 identity",
     "항상 noncompact"
    ],
    "bounded sets와 relatively compact sets의 보존성을 사용한다."
   ],
   [
    "diag",
    2,
    "ℓ²에서 T(x_n)=(x_n/n)의 성질은?",
    [
     "compact",
     "invertible bounded operator",
     "identity"
    ],
    "finite-rank truncations가 norm으로 수렴한다."
   ],
   [
    "spectrum",
    3,
    "복소 무한 차원 Banach space의 compact operator spectrum에 반드시 속하는 값은?",
    [
     "integer",
     "0"
    ],
    "가역이면 identity도 compact가 되어 모순이다."
   ],
   [
    "eigen",
    2,
    "compact operator의 nonzero eigenvalue의 eigenspace는?",
    [
     "finite-dimensional",
     "반드시 무한 차원",
     "반드시 dimension 1"
    ],
    "해당 eigenspace에서 T가 λI이므로 compact identity 논리를 적용한다."
   ],
   [
    "accum",
    3,
    "복소 Banach space의 compact operator에서 nonzero spectral values의 가능한 유일한 축적점은?",
    [
     "integer",
     "0"
    ],
    "Riesz–Schauder theory이다."
   ],
   [
    "selfadj",
    2,
    "compact self-adjoint Hilbert operator의 nonzero eigenvalues는?",
    [
     "실수",
     "항상 양수",
     "항상 복소 비실수"
    ],
    "self-adjointness로 고유값이 실수이다."
   ]
  ]
 ],
 [
  "fa.weak",
  [
   [
    "weak",
    1,
    "normed space에서 x_n→x weakly라는 뜻은?",
    [
     "모든 f∈X*에 대해 f(x_n)→f(x)",
     "∥x_n−x∥→0이 정의",
     "모든 좌표가 동일"
    ],
    "continuous dual로 정의한다."
   ],
   [
    "strong",
    2,
    "norm convergence는 weak convergence를 함의하는가?",
    [
     "그렇다",
     "아니다",
     "finite dimensional일 때만"
    ],
    "∣f(x_n−x)∣≤∥f∥∥x_n−x∥이다."
   ],
   [
    "bounded",
    2,
    "weakly convergent sequence in Banach space는?",
    [
     "norm bounded",
     "항상 norm convergent",
     "항상 constant"
    ],
    "uniform boundedness를 X*에 적용한다."
   ],
   [
    "weakstar",
    1,
    "X*의 weak-* convergence 정의는?",
    [
     "각 x∈X에서 점별 수렴",
     "dual norm convergence",
     "X**의 모든 functional에서 수렴하는 것만"
    ],
    "σ(X*,X) topology이다."
   ],
   [
    "banachalaoglu",
    3,
    "Banach–Alaoglu theorem은 무엇의 compactness를 보장하는가?",
    [
     "dual closed unit ball의 weak-* compactness",
     "X의 norm unit ball compactness 항상",
     "모든 bounded subset의 norm compactness"
    ],
    "evaluation 좌표의 product compactness이다."
   ],
   [
    "reflex",
    3,
    "reflexive Banach space의 closed unit ball은?",
    [
     "weakly compact",
     "반드시 norm compact",
     "항상 discrete"
    ],
    "canonical map과 Banach–Alaoglu를 이용한다."
   ],
   [
    "finite",
    2,
    "finite-dimensional normed space에서 weak convergence와 norm convergence는?",
    [
     "동치",
     "서로 무관",
     "weak convergence가 항상 불가능"
    ],
    "basis coordinate functionals로 모든 좌표 수렴을 얻는다."
   ],
   [
    "normlsc",
    2,
    "x_n→x weakly이면 norm의 부등식은?",
    [
     "∥x∥≤liminf ∥x_n∥",
     "∥x∥≥limsup ∥x_n∥ 항상",
     "∥x∥=0 항상"
    ],
    "norm을 dual functionals의 supremum으로 표현한다."
   ],
   [
    "weakclosed",
    3,
    "norm-closed convex subset of Banach space는?",
    [
     "weakly closed",
     "항상 weakly open",
     "항상 norm compact"
    ],
    "Hahn–Banach separation theorem이다."
   ],
   [
    "seq",
    2,
    "ℓ²에서 e_n의 weak limit은?",
    [
     "integer",
     "0"
    ],
    "모든 y∈ℓ²에 대해 ⟨e_n,y⟩→0이다."
   ]
  ]
 ],
 [
  "at.higher",
  [
   [
    "def",
    1,
    "based space (X,x₀)의 π_n(X,x₀)는 무엇의 homotopy classes인가?",
    [
     "based maps Sⁿ→X",
     "모든 maps X→Sⁿ",
     "singular n-chains"
    ],
    "based homotopy modulo이다."
   ],
   [
    "abelian",
    2,
    "π_n(X) (n≥2)의 군 성질은?",
    [
     "abelian",
     "항상 nonabelian",
     "항상 trivial"
    ],
    "Eckmann–Hilton argument이다."
   ],
   [
    "contract",
    2,
    "contractible based space의 양의 차수 homotopy groups는?",
    [
     "trivial",
     "ℤ 항상",
     "ℤ/2 항상"
    ],
    "identity가 constant에 homotopic이다."
   ],
   [
    "sphere",
    2,
    "n≥2에서 π_n(Sⁿ)는?",
    [
     "ℤ",
     "0",
     "ℤ/2"
    ],
    "degree 또는 Hurewicz theorem으로 계산한다."
   ],
   [
    "low",
    3,
    "0<k<n이면 π_k(Sⁿ)는?",
    [
     "trivial",
     "ℤ",
     "항상 π_n(Sⁿ)와 같음"
    ],
    "cellular approximation으로 얻는다."
   ],
   [
    "circle",
    2,
    "π₂(S¹)는?",
    [
     "trivial",
     "ℤ",
     "ℤ/2"
    ],
    "universal cover ℝ의 higher homotopy와 같다."
   ],
   [
    "cover",
    2,
    "covering p:E→B는 n≥2에서 π_n에 어떤 사상을 유도하는가?",
    [
     "isomorphism",
     "항상 zero map",
     "항상 noninjective"
    ],
    "sphere와 homotopy lifting을 이용한다."
   ],
   [
    "prod",
    2,
    "π_n(X×Y)와 factor들의 관계는?",
    [
     "π_n(X)×π_n(Y)와 동형",
     "항상 free product",
     "항상 tensor product"
    ],
    "based maps와 homotopies가 성분별로 분리된다."
   ],
   [
    "hopf",
    3,
    "Hopf fibration S¹→S³→S²의 LES로 π₃(S²)는?",
    [
     "ℤ",
     "0",
     "ℤ/2"
    ],
    "π₃(S¹)=π₂(S¹)=0이므로 π₃(S³)와 동형이다."
   ],
   [
    "degree",
    2,
    "n≥1일 때 Sⁿ→Sⁿ의 degree가 −3인 map이 identity와 homotopic한가?",
    [
     "아니다",
     "그렇다",
     "n이 홀수이면 반드시 같다"
    ],
    "identity의 degree는 1이고 degree는 homotopy invariant이다."
   ]
  ]
 ],
 [
  "at.cw",
  [
   [
    "attach",
    1,
    "n≥1일 때 CW 복합체에 n차원 셀을 붙이는 부착 사상의 정의역은?",
    [
     "S^(n−1)",
     "D^(n+1)",
     "S^n"
    ],
    "부착 사상은 n차원 원판의 경계 S^(n−1)을 (n−1)차 골격으로 보낸다."
   ],
   [
    "skelet",
    1,
    "CW 복합체 X에서 Xⁿ은 무엇을 나타내는가?",
    [
     "차수 ≤n인 cells의 union",
     "n차원 셀들만의 분리합",
     "X의 호몰로지 군"
    ],
    "n차 골격은 차원이 n 이하인 모든 셀의 합집합이다."
   ],
   [
    "sphere",
    2,
    "S^n (n≥1)의 표준 CW structure의 cell 수는?",
    [
     "integer",
     "2"
    ],
    "한 0-cell과 한 n-cell이다."
   ],
   [
    "torus",
    2,
    "T²의 표준 CW structure에서 0,1,2-cell 수는?",
    [
     "integer-vector",
     "(1,2,1)"
    ],
    "정사각형 변을 식별한다."
   ],
   [
    "euler",
    2,
    "유한 CW 복합체에서 c₀=3, c₁=5, c₂=4이고 더 높은 차원의 셀이 없을 때 오일러 지표 χ는?",
    [
     "integer",
     "2"
    ],
    "각 차원의 셀 개수를 교대로 더하고 빼면 3−5+4=2이다."
   ],
   [
    "graph",
    2,
    "연결 finite graph의 vertex 8개, edge 11개이면 first Betti number는?",
    [
     "integer",
     "4"
    ],
    "spanning tree의 edge 7개를 제외한다."
   ],
   [
    "cellular",
    2,
    "cellular chain group C_n(X;ℤ)는?",
    [
     "n-cells에 생성되는 free abelian group",
     "모든 maps Δ^n→X에 생성되는 group",
     "항상 ℤ"
    ],
    "H_n(X^n,X^(n−1))이다."
   ],
   [
    "weak",
    2,
    "CW complex의 weak topology에서 subset A가 closed일 조건은?",
    [
     "각 closed cell과의 교집합이 closed",
     "A가 반드시 finite",
     "A가 반드시 subcomplex"
    ],
    "cell closure들에서 판정한다."
   ],
   [
    "approx",
    2,
    "cellular approximation theorem에 따라 CW complexes 사이 continuous map은?",
    [
     "cellular map에 homotopic",
     "항상 homeomorphism",
     "항상 constant"
    ],
    "skeleta를 보존하도록 homotopy할 수 있다."
   ],
   [
    "dim",
    2,
    "d-dimensional CW complex의 H_k(X;ℤ) (k>d)는?",
    [
     "trivial",
     "항상 ℤ",
     "항상 torsion nonzero"
    ],
    "cellular chain groups가 0이다."
   ]
  ]
 ],
 [
  "at.relative",
  [
   [
    "chains",
    1,
    "relative singular chain group C_n(X,A)의 정의는?",
    [
     "C_n(X)/C_n(A)",
     "C_n(A)/C_n(X)",
     "C_n(X)⊕C_n(A) 항상"
    ],
    "subcomplex로 quotient한다."
   ],
   [
    "boundary",
    2,
    "pair (X,A)의 long exact sequence에서 connecting map은?",
    [
     "H_n(X,A)→H_(n−1)(A)",
     "H_n(A)→H_(n+1)(X,A)",
     "H_n(X)→H_n(A) 항상"
    ],
    "relative cycle의 boundary를 A에서 본다."
   ],
   [
    "disk",
    2,
    "H₁(D²,S¹;ℤ)는?",
    [
     "0",
     "ℤ",
     "ℤ/2"
    ],
    "LES에서 H₁(D²)=0이고 H₀(S¹)→H₀(D²)가 동형이므로 상대 H₁=0이다."
   ],
   [
    "relativezero",
    1,
    "H_n(X,X;ℤ)는?",
    [
     "trivial",
     "H_n(X) 항상",
     "ℤ 항상"
    ],
    "relative chain complex가 0이다."
   ],
   [
    "empty",
    1,
    "H_n(X,∅;ℤ)는?",
    [
     "H_n(X;ℤ)",
     "trivial 항상",
     "H_n(X)⊕ℤ 항상"
    ],
    "C_n(∅)=0이다."
   ],
   [
    "interval",
    2,
    "H₁([0,1],{0,1};ℤ)는?",
    [
     "ℤ",
     "0",
     "ℤ/2"
    ],
    "H₀({0,1})→H₀([0,1])의 kernel이 ℤ이다."
   ],
   [
    "excision",
    3,
    "Z⊆A⊆X이고 closure Z⊆int A이면 excision theorem은?",
    [
     "H_n(X∖Z,A∖Z)→H_n(X,A)가 동형",
     "H_n(X,A)=0 항상",
     "H_n(Z)=H_n(X) 항상"
    ],
    "relative homology에서 내부 부분을 제거한다."
   ],
   [
    "quot",
    3,
    "CW pair (X,A)에서 A가 nonempty subcomplex이면 relative homology는?",
    [
     "reduced homology of X/A와 자연동형",
     "H_n(A)와 항상 동형",
     "H_n(X)와 항상 동일"
    ],
    "good pair quotient theorem이다."
   ],
   [
    "h0",
    2,
    "X path connected이고 A nonempty이면 H₀(X,A;ℤ)는?",
    [
     "trivial",
     "ℤ",
     "ℤ/2"
    ],
    "H₀(A)→H₀(X)가 전사이다."
   ],
   [
    "spherepair",
    2,
    "n≥1에 대해 H_n(Dⁿ,S^(n−1);ℤ)의 rank는?",
    [
     "integer",
     "1"
    ],
    "relative fundamental class가 생성한다."
   ]
  ]
 ],
 [
  "at.product",
  [
   [
    "tensor",
    3,
    "field k 계수 Künneth formula의 H_n(X×Y;k)는?",
    [
     "⊕_(i+j=n) H_i(X;k)⊗H_j(Y;k)",
     "H_n(X;k)⊕H_n(Y;k) 항상",
     "H_n(X;k)⊗H_n(Y;k) 항상"
    ],
    "degree를 합하여 direct sum한다."
   ],
   [
    "torus3",
    2,
    "T³의 rational Betti numbers를 0,1,2,3차 순으로 입력하라.",
    [
     "integer-vector",
     "(1,3,3,1)"
    ],
    "각 S¹ factor의 Poincaré polynomial 1+t를 곱한다."
   ],
   [
    "spheres",
    2,
    "S²×S³의 rational homology가 nonzero인 degree 집합은?",
    [
     "integer-set",
     "{0,2,3,5}"
    ],
    "Künneth theorem으로 0,2와 0,3을 더한다."
   ],
   [
    "cupdegree",
    2,
    "a∈H²(X),b∈H³(X)의 cup product degree는?",
    [
     "integer",
     "5"
    ],
    "cup product가 graded multiplication이다."
   ],
   [
    "commute",
    2,
    "a∈H^p(X;ℤ),b∈H^q(X;ℤ)의 graded commutativity는?",
    [
     "a∪b=(−1)^(pq)b∪a",
     "a∪b=b∪a 항상",
     "a∪b=0 항상"
    ],
    "degree parity가 부호를 정한다."
   ],
   [
    "naturality",
    2,
    "continuous f:X→Y의 cohomology pullback은 cup product에 대해?",
    [
     "f*(a∪b)=f*a∪f*b",
     "f*(a∪b)=0 항상",
     "f*가 degree를 항상 두 배로"
    ],
    "cohomology ring homomorphism이다."
   ],
   [
    "unit",
    2,
    "nonempty connected X의 H*(X;ℤ)에서 cup product unit은?",
    [
     "H⁰의 constant class 1",
     "H¹의 임의 원소",
     "영원소"
    ],
    "degree 0 unit이다."
   ],
   [
    "sphere",
    2,
    "S⁴에서 양의 차수 class a∈H⁴(S⁴;ℤ)의 a²는?",
    [
     "0",
     "H⁴의 생성원",
     "H⁸의 비영 생성원"
    ],
    "H⁸(S⁴)=0이다."
   ],
   [
    "cp",
    2,
    "H*(ℂP²;ℤ)의 표준 ring presentation은?",
    [
     "ℤ[u]/(u³), deg u=2",
     "ℤ[u]/(u²), deg u=1",
     "ℤ[u], deg u=2"
    ],
    "projective space의 truncated polynomial ring이다."
   ],
   [
    "rp",
    2,
    "H*(ℝP³;F₂)의 표준 presentation은?",
    [
     "F₂[t]/(t⁴), deg t=1",
     "F₂[t]/(t³), deg t=2",
     "F₂[t], deg t=1"
    ],
    "mod 2 projective cohomology이다."
   ]
  ]
 ],
 [
  "ha.tensor",
  [
   [
    "universal",
    1,
    "commutative ring R 위 tensor product M⊗N의 universal property는?",
    [
     "balanced bilinear maps M×N→P가 유일한 linear map으로 factor",
     "모든 set maps가 factor",
     "항상 direct sum"
    ],
    "tensor product는 bilinear maps를 linearize한다."
   ],
   [
    "z",
    2,
    "ℤ/8⊗_ℤℤ/12의 underlying group order는?",
    [
     "integer",
     "4"
    ],
    "ℤ/gcd(8,12)와 동형이다."
   ],
   [
    "q",
    2,
    "ℤ/7⊗_ℤℚ는?",
    [
     "0",
     "ℚ",
     "ℤ/7"
    ],
    "7이 ℚ에서 가역이므로 torsion이 사라진다."
   ],
   [
    "free",
    2,
    "ℤ³⊗_ℤℤ⁴의 free rank는?",
    [
     "integer",
     "12"
    ],
    "basis pairs가 tensor basis를 이룬다."
   ],
   [
    "unit",
    1,
    "R⊗_R M은?",
    [
     "M과 자연동형",
     "항상 R",
     "항상 영가군"
    ],
    "r⊗m↦rm이다."
   ],
   [
    "direct",
    2,
    "tensor product는 direct sum에 대해?",
    [
     "분배된다",
     "항상 곱을 0으로 보냄",
     "finite direct sums도 보존하지 않음"
    ],
    "tensor functor는 left adjoint이다."
   ],
   [
    "right",
    2,
    "M⊗_R−는 일반적으로 어떤 exactness를 가지는가?",
    [
     "right exact",
     "left exact 항상",
     "exact 항상"
    ],
    "flatness 없이는 kernel을 보존하지 않는다."
   ],
   [
    "counter",
    2,
    "ℤ에서 ℤ로 가는 사상 x↦2x에 ℤ/2ℤ를 텐서하면 어떤 사상이 유도되는가?",
    [
     "zero map",
     "ℤ/2ℤ 위의 항등사상",
     "ℤ 위에서 3을 곱하는 사상"
    ],
    "ℤ/2ℤ에서 2=0이므로 2를 곱하는 사상은 영사상이다."
   ],
   [
    "homadj",
    2,
    "commutative R에서 Hom_R(M⊗N,P)는?",
    [
     "Hom_R(M,Hom_R(N,P))와 자연동형",
     "Hom_R(P,M⊗N) 항상",
     "M⊕N⊕P"
    ],
    "tensor-Hom adjunction이다."
   ],
   [
    "field",
    2,
    "3차원,5차원 vector spaces over k의 tensor product 차원은?",
    [
     "integer",
     "15"
    ],
    "basis 원소의 모든 쌍을 취한다."
   ]
  ]
 ],
 [
  "ha.flat",
  [
   [
    "def",
    1,
    "R-module M이 flat이라는 뜻은?",
    [
     "M⊗_R−가 exact",
     "M⊗_R−가 right exact만",
     "M이 반드시 finite"
    ],
    "tensor가 monomorphism까지 보존한다."
   ],
   [
    "free",
    2,
    "free module은 flat인가?",
    [
     "그렇다",
     "아니다",
     "rank 1일 때만"
    ],
    "tensor가 copies의 direct sum을 취한다."
   ],
   [
    "proj",
    2,
    "projective module은 flat인가?",
    [
     "그렇다",
     "아니다",
     "finite rank일 때만"
    ],
    "free module의 direct summand이다."
   ],
   [
    "loc",
    2,
    "localization S⁻¹R은 R-module로?",
    [
     "flat",
     "항상 projective",
     "항상 free"
    ],
    "localization functor가 exact이다."
   ],
   [
    "z",
    2,
    "ℤ/5ℤ는 ℤ 위의 평탄 가군인가?",
    [
     "아니다",
     "그렇다",
     "5가 소수이므로 평탄하다"
    ],
    "ℤ에서 5를 곱하는 단사 사상에 ℤ/5ℤ를 텐서하면 비영 가군 위의 영사상이 되므로 단사성이 깨진다."
   ],
   [
    "torsion",
    2,
    "integral domain 위 flat module은?",
    [
     "torsion-free",
     "반드시 finite",
     "반드시 free"
    ],
    "nonzero r에 의한 R→R injection을 tensor한다."
   ],
   [
    "pid",
    3,
    "PID 위 torsion-free module은?",
    [
     "flat",
     "반드시 finitely generated",
     "반드시 free"
    ],
    "finitely generated submodules가 free이고 directed colimit으로 표현한다."
   ],
   [
    "tor",
    2,
    "M flat이면 모든 N에 대해 Tor₁^R(M,N)는?",
    [
     "0",
     "항상 R",
     "항상 M"
    ],
    "left derived tensor가 소멸한다."
   ],
   [
    "base",
    3,
    "R→S에서 M이 R-flat이면 S⊗_R M은 S-module로?",
    [
     "flat",
     "반드시 nonflat",
     "반드시 rank 1"
    ],
    "base change와 tensor associativity이다."
   ],
   [
    "sum",
    2,
    "flat modules의 direct sum은?",
    [
     "flat",
     "항상 nonflat",
     "유한 개여도 nonflat"
    ],
    "direct sum과 tensor의 exactness를 사용한다."
   ]
  ]
 ],
 [
  "cat.monad",
  [
   [
    "def",
    1,
    "category C 위 monad의 데이터는?",
    [
     "endofunctor T, unit Id⇒T, multiplication T²⇒T",
     "functor C→Set 하나만",
     "T²⇒Id와 counit만"
    ],
    "unit과 associative multiplication을 갖는다."
   ],
   [
    "unit",
    2,
    "monad multiplication μ와 unit η가 만족하는 것은?",
    [
     "μ∘Tη=id_T=μ∘ηT",
     "μ∘η=0 항상",
     "μ=id_C 항상"
    ],
    "두 unit laws이다."
   ],
   [
    "assoc",
    3,
    "monad associativity 법칙은?",
    [
     "μ∘Tμ=μ∘μT",
     "μ∘μ=η 항상",
     "Tμ=0 항상"
    ],
    "T³에서 T로 가는 두 합성이 같다."
   ],
   [
    "adj",
    2,
    "F:C→D left adjoint G:D→C라면 C 위 유도 monad는?",
    [
     "GF",
     "FG",
     "F 단독"
    ],
    "unit은 adjunction unit, multiplication은 GεF이다."
   ],
   [
    "alg",
    2,
    "T-algebra의 structure map은?",
    [
     "a:TX→X",
     "X→TX만",
     "X→X² 항상"
    ],
    "unit 및 associativity를 만족한다."
   ],
   [
    "free",
    2,
    "free T-algebra on X의 underlying object는?",
    [
     "TX",
     "X 항상",
     "T²X 항상"
    ],
    "structure map μ_X:TTX→TX이다."
   ],
   [
    "kleisli",
    3,
    "Kleisli category에서 X→Y의 morphism은 C에서 무엇인가?",
    [
     "X→TY",
     "TX→Y 항상",
     "TX→TY만"
    ],
    "Kleisli composition에 μ를 사용한다."
   ],
   [
    "list",
    2,
    "Set의 list monad에서 unit은 원소 x를 어디로 보내는가?",
    [
     "길이 1 list [x]",
     "empty list",
     "모든 가능한 list"
    ],
    "singleton list이다."
   ],
   [
    "flatten",
    2,
    "list monad의 multiplication은?",
    [
     "list of lists를 이어 붙임",
     "list를 항상 reverse",
     "항상 empty list"
    ],
    "flattening이다."
   ],
   [
    "forget",
    2,
    "Eilenberg–Moore category의 forgetful functor는 무엇을 잊는가?",
    [
     "T-algebra structure map",
     "underlying object 자체",
     "모든 morphism"
    ],
    "underlying C-object를 취한다."
   ]
  ]
 ],
 [
  "ag.sheaf",
  [
   [
    "presheaf",
    1,
    "topological space X 위 presheaf의 restriction map 방향은 U⊆V일 때?",
    [
     "F(V)→F(U)",
     "F(U)→F(V) 항상",
     "F(V)→X"
    ],
    "open-set inclusion category의 contravariant functor이다."
   ],
   [
    "glue",
    1,
    "sheaf axiom의 gluing 조건은?",
    [
     "overlaps에서 일치하는 sections가 유일하게 glue",
     "모든 sections가 자동 일치",
     "gluing이 항상 불가능"
    ],
    "local compatible data의 존재와 유일성이다."
   ],
   [
    "stalk",
    2,
    "점 x의 stalk F_x는?",
    [
     "x의 open neighborhoods에 대한 sections의 filtered colimit",
     "F(X) 항상",
     "F({x}) 항상"
    ],
    "germs의 공간이다."
   ],
   [
    "germ",
    2,
    "두 local sections가 x에서 같은 germ을 가질 조건은?",
    [
     "x의 어떤 공통 근방에서 일치",
     "x에서 값만 같음 항상",
     "전체 정의역 동일"
    ],
    "stalk의 equivalence relation이다."
   ],
   [
    "empty",
    2,
    "sets-valued sheaf의 F(∅)는?",
    [
     "한 원소 집합",
     "공집합",
     "항상 F(X)"
    ],
    "empty cover에 대한 gluing이다."
   ],
   [
    "continuous",
    2,
    "open U에 continuous real functions C(U)를 할당하면?",
    [
     "sheaf",
     "presheaf이지만 sheaf 아님",
     "contravariance가 불가능"
    ],
    "local continuity와 일치하는 functions의 glue를 사용한다."
   ],
   [
    "locconst",
    2,
    "constant sheaf의 sections는 일반적인 topological space에서?",
    [
     "locally constant functions",
     "항상 globally constant functions",
     "모든 arbitrary functions"
    ],
    "constant presheaf의 sheafification이다."
   ],
   [
    "iso",
    3,
    "sheaves of sets의 morphism이 isomorphism인지 판정하는 방법은?",
    [
     "모든 stalk maps가 bijective",
     "global sections map만 bijective이면 충분",
     "한 점의 stalk만 판정"
    ],
    "sheaf morphism의 local nature이다."
   ],
   [
    "global",
    2,
    "global sections의 표기는?",
    [
     "Γ(X,F)=F(X)",
     "F(∅)",
     "모든 stalk의 disjoint union"
    ],
    "전체 open set X에서의 sections이다."
   ],
   [
    "restrict",
    2,
    "sheaf를 open subset U에 restrict하면?",
    [
     "U 위 sheaf",
     "항상 constant sheaf",
     "항상 zero sheaf"
    ],
    "U의 open subsets에 원래 sheaf를 제한한다."
   ]
  ]
 ],
 [
  "ag.rr",
  [
   [
    "rr",
    2,
    "smooth projective connected curve over algebraically closed k의 divisor D에 대한 Riemann–Roch 식은?",
    [
     "ℓ(D)−ℓ(K−D)=deg D+1−g",
     "ℓ(D)=deg D 항상",
     "ℓ(K)=0 항상"
    ],
    "canonical divisor K를 사용한다."
   ],
   [
    "canonical",
    2,
    "genus 4 smooth projective curve의 canonical divisor degree는?",
    [
     "integer",
     "6"
    ],
    "deg K=2g−2이다."
   ],
   [
    "negative",
    2,
    "divisor D의 degree가 음수이면 ℓ(D)는?",
    [
     "integer",
     "0"
    ],
    "nonzero section은 effective divisor를 만들며 principal divisor degree는 0이다."
   ],
   [
    "large",
    3,
    "genus 3 curve에서 deg D=8이면 ℓ(D)는?",
    [
     "integer",
     "6"
    ],
    "deg D>2g−2이므로 ℓ(K−D)=0, 8+1−3=6이다."
   ],
   [
    "p1",
    2,
    "ℙ¹ 위 degree 4 divisor의 ℓ(D)는?",
    [
     "integer",
     "5"
    ],
    "genus 0, canonical degree −2를 RR에 대입한다."
   ],
   [
    "holomorphic",
    2,
    "compact connected Riemann surface의 global holomorphic functions는?",
    [
     "constant",
     "항상 nonconstant",
     "모두 pole을 가짐"
    ],
    "maximum modulus principle이다."
   ],
   [
    "genus",
    2,
    "compact Riemann surface genus g에서 holomorphic 1-forms의 complex dimension은?",
    [
     "g",
     "2g 항상",
     "1 항상"
    ],
    "canonical divisor의 ℓ(K)=g이다."
   ],
   [
    "principal",
    2,
    "compact Riemann surface의 nonzero meromorphic function의 principal divisor degree는?",
    [
     "integer",
     "0"
    ],
    "zeros와 poles의 multiplicity 합이 같다."
   ],
   [
    "line",
    2,
    "divisor D와 대응하는 line bundle O(D)의 degree는?",
    [
     "deg D",
     "항상 0",
     "2 deg D 항상"
    ],
    "divisor-line bundle correspondence이다."
   ],
   [
    "elliptic",
    2,
    "genus 1 curve에서 positive degree 5 divisor의 ℓ(D)는?",
    [
     "integer",
     "5"
    ],
    "canonical degree 0이고 RR로 ℓ(D)=deg D이다."
   ]
  ]
 ],
 [
  "ca.artin",
  [
   [
    "dcc",
    1,
    "가환환이 Artinian이라는 것은 어떤 조건을 만족한다는 뜻인가?",
    [
     "ideals의 descending chain condition",
     "아이디얼의 오름 사슬 조건만",
     "모든 아이디얼이 소아이디얼이다"
    ],
    "아이디얼의 모든 감소열은 어느 단계부터 일정해진다."
   ],
   [
    "noeth",
    2,
    "commutative Artinian ring은?",
    [
     "Noetherian",
     "반드시 non-Noetherian",
     "반드시 domain"
    ],
    "Hopkins–Levitzki theorem의 가환 경우이다."
   ],
   [
    "prime",
    2,
    "commutative Artinian ring의 모든 prime ideal은?",
    [
     "maximal",
     "minimal이 아님 항상",
     "영 ideal 항상"
    ],
    "Artinian integral domain은 field이다."
   ],
   [
    "domain",
    2,
    "비영 Artinian integral domain은?",
    [
     "field",
     "반드시 ℤ",
     "반드시 polynomial ring"
    ],
    "principal ideals의 DCC로 비영 원소의 역원을 얻는다."
   ],
   [
    "quotient",
    2,
    "Artinian ring의 quotient는?",
    [
     "Artinian",
     "항상 non-Artinian",
     "항상 domain"
    ],
    "ideal correspondence이다."
   ],
   [
    "finite",
    2,
    "finite-dimensional commutative algebra over k는?",
    [
     "Artinian",
     "반드시 field",
     "반드시 reduced"
    ],
    "ideals는 vector subspaces이므로 dimension DCC가 있다."
   ],
   [
    "example",
    2,
    "k[x]/(x⁵)의 k-vector space dimension은?",
    [
     "integer",
     "5"
    ],
    "1,x,x²,x³,x⁴가 basis이다."
   ],
   [
    "radical",
    2,
    "commutative Artinian ring에서 Jacobson radical은?",
    [
     "nilpotent ideal",
     "항상 R",
     "항상 nonzero"
    ],
    "finitely many maximal ideals와 Artinian structure를 사용한다."
   ],
   [
    "local",
    2,
    "commutative Artinian local ring의 maximal ideal m은?",
    [
     "nilpotent",
     "항상 0",
     "항상 generated by unit"
    ],
    "Jacobson radical의 nilpotence이다."
   ],
   [
    "decompose",
    3,
    "비영 commutative Artinian ring의 구조는?",
    [
     "유한 개 Artinian local rings의 product",
     "항상 field 하나",
     "항상 infinite product of fields"
    ],
    "maximal primary components로 분해한다."
   ]
  ]
 ],
 [
  "ca.completion",
  [
   [
    "def",
    1,
    "I-adic completion of R의 정의는?",
    [
     "inverse limit of R/Iⁿ",
     "direct limit of Iⁿ",
     "R/I 항상"
    ],
    "compatible residue sequences를 취한다."
   ],
   [
    "z",
    2,
    "ℤ의 p-adic completion은?",
    [
     "ℤₚ",
     "ℚₚ",
     "ℤ/pℤ"
    ],
    "inverse limit ℤ/pⁿℤ이다."
   ],
   [
    "poly",
    2,
    "k[x]의 (x)-adic completion은?",
    [
     "k[[x]]",
     "k(x)",
     "k[x,x⁻¹]"
    ],
    "compatible truncated polynomials가 power series이다."
   ],
   [
    "kernel",
    2,
    "R→lim R/Iⁿ의 kernel은?",
    [
     "∩_(n≥1) Iⁿ",
     "I 항상",
     "R 항상"
    ],
    "모든 quotient에서 0인 원소들이다."
   ],
   [
    "sep",
    2,
    "I-adic topology가 separated일 조건은?",
    [
     "∩ Iⁿ=0",
     "I=R 항상",
     "I²=I 항상"
    ],
    "canonical map to completion의 injectivity와 동치이다."
   ],
   [
    "nilpotent",
    2,
    "I^N=0인 nilpotent ideal에 대한 I-adic completion은?",
    [
     "R과 자연동형",
     "영환",
     "R/I 항상"
    ],
    "inverse system이 결국 R로 안정된다."
   ],
   [
    "series",
    2,
    "k[[x]]에서 1−x의 역원은?",
    [
     "1+x+x²+…",
     "1+x만",
     "x⁻¹"
    ],
    "formal geometric series이다."
   ],
   [
    "trunc",
    2,
    "k[[x]]/(x⁶)의 k-dimension은?",
    [
     "integer",
     "6"
    ],
    "0차부터 5차 항까지 남는다."
   ],
   [
    "local",
    2,
    "Noetherian local ring의 maximal-ideal-adic completion은?",
    [
     "Noetherian local ring",
     "반드시 field",
     "반드시 nonlocal"
    ],
    "standard completion theorem이다."
   ],
   [
    "flat",
    3,
    "Noetherian local ring R의 m-adic completion R̂은 R 위에서?",
    [
     "faithfully flat",
     "반드시 free finite rank",
     "반드시 nonflat"
    ],
    "Noetherian completion theorem이다."
   ]
  ]
 ]
];
for(const [id,rows] of data)registerTopic(id,rows.map(([slug,difficulty,prompt,answers,why])=>({id:id+'.'+slug,difficulty,language:'ko',prompt,why,...(answers.length===2?{written:{type:answers[0],expected:answers[1]}}:{choices:answers,answerIndex:0})})));
const maps=[
 [
  "wade",
  5,
  [
   "ra.riemann"
  ]
 ],
 [
  "abbott",
  7,
  [
   "ra.riemann"
  ]
 ],
 [
  "axler-mira",
  1,
  [
   "ra.riemann"
  ]
 ],
 [
  "tao-a1",
  11,
  [
   "ra.riemann"
  ]
 ],
 [
  "bartle-sherbert",
  7,
  [
   "ra.riemann"
  ]
 ],
 [
  "wade",
  10,
  [
   "ra.metric"
  ]
 ],
 [
  "kreyszig-fa",
  1,
  [
   "ra.metric"
  ]
 ],
 [
  "royden",
  9,
  [
   "ra.metric"
  ]
 ],
 [
  "royden",
  10,
  [
   "ra.metric"
  ]
 ],
 [
  "munkres",
  4,
  [
   "top.separation"
  ]
 ],
 [
  "bartle",
  2,
  [
   "measure.measurable"
  ]
 ],
 [
  "royden",
  3,
  [
   "measure.measurable"
  ]
 ],
 [
  "bartle",
  7,
  [
   "measure.convergence"
  ]
 ],
 [
  "tao-mt",
  5,
  [
   "measure.convergence"
  ]
 ],
 [
  "bartle",
  10,
  [
   "measure.product"
  ]
 ],
 [
  "rca",
  8,
  [
   "measure.product"
  ]
 ],
 [
  "axler-mira",
  5,
  [
   "measure.product"
  ]
 ],
 [
  "cohn-measure",
  5,
  [
   "measure.product"
  ]
 ],
 [
  "rca",
  4,
  [
   "fa.hilbert"
  ]
 ],
 [
  "stein-r",
  4,
  [
   "fa.hilbert"
  ]
 ],
 [
  "axler-mira",
  8,
  [
   "fa.hilbert"
  ]
 ],
 [
  "brezis",
  5,
  [
   "fa.hilbert"
  ]
 ],
 [
  "conway-fa",
  1,
  [
   "fa.hilbert"
  ]
 ],
 [
  "kreyszig-fa",
  3,
  [
   "fa.hilbert"
  ]
 ],
 [
  "lax-fa",
  6,
  [
   "fa.hilbert"
  ]
 ],
 [
  "maccluer",
  1,
  [
   "fa.hilbert"
  ]
 ],
 [
  "yosida",
  3,
  [
   "fa.hilbert"
  ]
 ],
 [
  "brezis",
  1,
  [
   "fa.hahnbanach"
  ]
 ],
 [
  "lax-fa",
  3,
  [
   "fa.hahnbanach"
  ]
 ],
 [
  "yosida",
  4,
  [
   "fa.hahnbanach"
  ]
 ],
 [
  "brezis",
  6,
  [
   "fa.compact"
  ]
 ],
 [
  "kreyszig-fa",
  8,
  [
   "fa.compact"
  ]
 ],
 [
  "lax-fa",
  21,
  [
   "fa.compact"
  ]
 ],
 [
  "maccluer",
  4,
  [
   "fa.compact"
  ]
 ],
 [
  "yosida",
  10,
  [
   "fa.compact"
  ]
 ],
 [
  "conway-fa",
  5,
  [
   "fa.weak"
  ]
 ],
 [
  "lax-fa",
  10,
  [
   "fa.weak"
  ]
 ],
 [
  "lax-fa",
  12,
  [
   "fa.weak"
  ]
 ],
 [
  "yosida",
  5,
  [
   "fa.weak"
  ]
 ],
 [
  "brezis",
  3,
  [
   "fa.weak"
  ]
 ],
 [
  "may",
  9,
  [
   "at.higher"
  ]
 ],
 [
  "rotman",
  11,
  [
   "at.higher"
  ]
 ],
 [
  "bredon",
  7,
  [
   "at.higher"
  ]
 ],
 [
  "may",
  10,
  [
   "at.cw"
  ]
 ],
 [
  "lee-top",
  5,
  [
   "at.cw"
  ]
 ],
 [
  "massey",
  11,
  [
   "at.product"
  ]
 ],
 [
  "massey",
  13,
  [
   "at.product"
  ]
 ],
 [
  "altman-kleiman",
  8,
  [
   "ha.tensor"
  ]
 ],
 [
  "altman-kleiman",
  9,
  [
   "ha.flat"
  ]
 ],
 [
  "matsumura",
  8,
  [
   "ha.flat"
  ]
 ],
 [
  "eisenbud",
  6,
  [
   "ha.flat"
  ]
 ],
 [
  "maclane",
  6,
  [
   "cat.monad"
  ]
 ],
 [
  "riehl",
  5,
  [
   "cat.monad"
  ]
 ],
 [
  "awodey",
  10,
  [
   "cat.monad"
  ]
 ],
 [
  "bor3",
  2,
  [
   "ag.sheaf"
  ]
 ],
 [
  "miranda",
  9,
  [
   "ag.sheaf"
  ]
 ],
 [
  "maclane-moerdijk",
  2,
  [
   "ag.sheaf"
  ]
 ],
 [
  "mumford-red",
  4,
  [
   "ag.sheaf"
  ]
 ],
 [
  "fulton-curves",
  8,
  [
   "ag.rr"
  ]
 ],
 [
  "miranda",
  6,
  [
   "ag.rr"
  ]
 ],
 [
  "lorenzini",
  9,
  [
   "ag.rr"
  ]
 ],
 [
  "am",
  8,
  [
   "ca.artin"
  ]
 ],
 [
  "am",
  10,
  [
   "ca.completion"
  ]
 ],
 [
  "altman-kleiman",
  22,
  [
   "ca.completion"
  ]
 ],
 [
  "rotman",
  5,
  [
   "at.relative"
  ]
 ],
 [
  "rotman",
  6,
  [
   "at.relative"
  ]
 ]
];
for(const [b,n,t] of maps)assignTopics(b,n,t);
})();
