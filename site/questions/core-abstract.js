// Core abstract algebra, geometry and number theory; original questions.
'use strict';
(()=>{
const {registerTopic,assignTopics}=MA.challenge;
const data=[
 [
  "cat.basic",
  [
   [
    "id",
    1,
    "범주의 각 대상 X에 존재해야 하는 특별한 사상은?",
    [
     "id_X",
     "X→모든 Y의 사상",
     "X→모든 Y의 동형"
    ],
    "identity는 합성의 양쪽 단위원이다."
   ],
   [
    "assoc",
    1,
    "합성 가능한 f,g,h에 대해 범주의 결합법칙은?",
    [
     "(h∘g)∘f=h∘(g∘f)",
     "h∘g=g∘h 항상",
     "f∘f=f 항상"
    ],
    "합성의 괄호 위치에 의존하지 않는다."
   ],
   [
    "iso",
    1,
    "사상 f:X→Y가 동형이라는 조건은?",
    [
     "양쪽 역 g:Y→X 존재",
     "오른쪽 역만 존재",
     "왼쪽 역만 존재"
    ],
    "g∘f=id_X 및 f∘g=id_Y이다."
   ],
   [
    "mono",
    1,
    "monomorphism m의 정의는?",
    [
     "m∘u=m∘v이면 u=v",
     "u∘m=v∘m이면 u=v",
     "m이 반드시 isomorphism"
    ],
    "왼쪽 소거 가능성이다."
   ],
   [
    "epi",
    1,
    "epimorphism e의 정의는?",
    [
     "u∘e=v∘e이면 u=v",
     "e∘u=e∘v이면 u=v",
     "e가 항상 mono"
    ],
    "오른쪽 소거 가능성이다."
   ],
   [
    "opp",
    1,
    "반대 범주 C^op에서 사상 X→Y는?",
    [
     "C의 사상 Y→X",
     "C의 사상 X→Y 그대로",
     "C의 대상 X×Y"
    ],
    "모든 화살표와 합성 순서를 뒤집는다."
   ],
   [
    "poset",
    2,
    "poset을 범주로 볼 때 x→y 사상이 존재할 조건은?",
    [
     "x≤y",
     "x≥y 반드시",
     "x=y만"
    ],
    "각 비교 관계에 사상 하나를 둔다."
   ],
   [
    "zero",
    2,
    "Ab에서 초기 대상이자 종말 대상인 것은?",
    [
     "영 아벨군",
     "ℤ",
     "ℚ"
    ],
    "모든 군과 유일한 영 준동형으로 연결된다."
   ],
   [
    "functor",
    1,
    "모든 공변 함자 \\(F\\)에 대해 성립하는 것은?",
    [
     "항등사상과 합성을 보존한다",
     "모든 단사사상(monomorphism)을 단사사상으로 보낸다",
     "서로 다른 대상의 상은 항상 서로 다르다"
    ],
    "정의에 따라 함자는 항등사상과 합성을 보존한다. 즉 \\(F(\\mathrm{id}_X)=\\mathrm{id}_{F(X)}\\)이고 \\(F(g\\circ f)=F(g)\\circ F(f)\\)이다."
   ],
   [
    "natural",
    2,
    "η:F⇒G의 자연성 조건은 f:X→Y에 대해?",
    [
     "G(f)∘η_X=η_Y∘F(f)",
     "η_X=η_Y 항상",
     "F(f)=G(f) 항상"
    ],
    "자연성 사각형이 commute한다."
   ]
  ]
 ],
 [
  "cat.limits",
  [
   [
    "terminal",
    1,
    "Set의 terminal object는?",
    [
     "한 원소 집합",
     "공집합",
     "두 원소 집합"
    ],
    "모든 집합에서 singleton으로 유일한 함수가 있다."
   ],
   [
    "initial",
    1,
    "Set의 initial object는?",
    [
     "공집합",
     "한 원소 집합",
     "ℕ"
    ],
    "공집합에서 임의의 집합으로 유일한 함수가 존재한다."
   ],
   [
    "product",
    1,
    "Set에서 원소 3개, 5개인 두 집합의 categorical product 원소 수는?",
    [
     "integer",
     "15"
    ],
    "Cartesian product의 원소 수는 곱이다."
   ],
   [
    "coproduct",
    1,
    "Set에서 원소 4개와 6개인 두 집합의 coproduct 원소 수는?",
    [
     "integer",
     "10"
    ],
    "disjoint union이 coproduct이다."
   ],
   [
    "equalizer",
    2,
    "Set에서 f,g:X→Y의 equalizer는?",
    [
     "{x∈X:f(x)=g(x)}",
     "f(X)∪g(X)",
     "Y 전체"
    ],
    "두 사상이 일치하는 최대 부분집합이다."
   ],
   [
    "pullback",
    2,
    "Set에서 f:X→Z,g:Y→Z의 pullback은?",
    [
     "{(x,y):f(x)=g(y)}",
     "X∪Y",
     "Z×Z"
    ],
    "일치 조건을 갖는 fiber product이다."
   ],
   [
    "pushout",
    2,
    "Set에서 X←A→Y의 pushout 구성은?",
    [
     "X⊔Y를 대응하는 A 원소의 상으로 식별",
     "X×Y",
     "X∩Y 항상"
    ],
    "공통 원소의 상을 식별하는 몫이다."
   ],
   [
    "limitunique",
    2,
    "같은 diagram의 두 limit은?",
    [
     "cone을 보존하는 유일한 동형으로 연결",
     "반드시 같은 집합",
     "임의로 비동형"
    ],
    "universal property를 양방향 적용한다."
   ],
   [
    "empty",
    2,
    "빈 diagram의 limit이 존재하면 무엇인가?",
    [
     "terminal object",
     "initial object만",
     "반드시 zero object"
    ],
    "빈 cone의 보편성을 사용한다."
   ],
   [
    "abprod",
    2,
    "Ab에서 유한 개 아벨군의 coproduct와 product는?",
    [
     "자연동형",
     "항상 서로 비동형",
     "둘 다 영군"
    ],
    "유한 direct sum은 direct product와 같다."
   ]
  ]
 ],
 [
  "cat.adjoint",
  [
   [
    "hom",
    1,
    "F:C→D가 G:D→C의 left adjoint이면?",
    [
     "Hom_D(FX,Y)≅Hom_C(X,GY) 자연동형",
     "Hom_D(Y,FX)≅Hom_C(X,GY) 항상",
     "F와 G가 역함수"
    ],
    "adjunction의 Hom 정의이다."
   ],
   [
    "unit",
    1,
    "F⊣G의 unit은?",
    [
     "Id_C⇒GF",
     "FG⇒Id_D",
     "G⇒F"
    ],
    "X를 GFX로 보내는 자연변환이다."
   ],
   [
    "counit",
    1,
    "F⊣G의 counit은?",
    [
     "FG⇒Id_D",
     "Id_C⇒GF",
     "Id_D⇒FG"
    ],
    "FGY를 Y로 보내는 자연변환이다."
   ],
   [
    "colimit",
    2,
    "left adjoint가 보존하는 보편 구성은?",
    [
     "존재하는 colimit",
     "모든 limit 반드시",
     "모든 monomorphism 반드시"
    ],
    "Hom adjunction과 colimit의 universal property로 증명한다."
   ],
   [
    "limit",
    2,
    "right adjoint가 보존하는 보편 구성은?",
    [
     "존재하는 limit",
     "모든 colimit 반드시",
     "모든 epimorphism 반드시"
    ],
    "dual argument이다."
   ],
   [
    "free",
    2,
    "free group functor Set→Grp는 forgetful functor의?",
    [
     "left adjoint",
     "right adjoint만",
     "inverse functor"
    ],
    "집합 함수가 유일하게 자유군 준동형으로 확장된다."
   ],
   [
    "freeab",
    2,
    "자유 아벨군 functor의 ℤ-랭크: 원소가 7개인 집합의 상은?",
    [
     "integer",
     "7"
    ],
    "원소마다 자유 생성원 하나를 둔다."
   ],
   [
    "unique",
    2,
    "고정 functor의 두 right adjoint가 존재하면?",
    [
     "자연동형이다",
     "반드시 동일한 functor이다",
     "서로 비동형이다"
    ],
    "representing object의 유일성을 적용한다."
   ],
   [
    "reflect",
    3,
    "F⊣G에서 unit이 자연동형일 조건은?",
    [
     "F가 fully faithful",
     "G가 반드시 faithful만",
     "F가 constant"
    ],
    "adjunction의 표준 fully faithful 판정이다."
   ],
   [
    "triangle",
    3,
    "adjunction의 triangle identity 중 하나는?",
    [
     "ε_FX∘F(η_X)=id_FX",
     "ε_FX∘F(η_X)=0 항상",
     "η_X=ε_FX 항상"
    ],
    "unit과 counit이 adjunction을 이루는 조건이다."
   ]
  ]
 ],
 [
  "cat.yoneda",
  [
   [
    "represent",
    1,
    "Set-valued covariant functor H가 A로 representable이면?",
    [
     "H≅Hom(A,−)",
     "H≅Hom(−,A)",
     "H가 항상 constant"
    ],
    "covariant representable의 정의이다."
   ],
   [
    "yoneda",
    2,
    "locally small C에서 presheaf P:C^op→Set에 대해 Nat(Hom(−,A),P)는?",
    [
     "P(A)와 자연동형",
     "P의 모든 값의 합집합",
     "항상 한 원소"
    ],
    "Yoneda lemma이다."
   ],
   [
    "element",
    2,
    "presheaf P와 자연변환 η:Hom(−,A)⇒P에 대한 Yoneda 대응에서 η의 상은?",
    [
     "η_A(id_A)",
     "η_A의 정의역 전체",
     "id_A 자체 항상"
    ],
    "identity에서 평가한다."
   ],
   [
    "embedding",
    3,
    "Yoneda embedding C→Set^(C^op)의 성질은?",
    [
     "fully faithful",
     "항상 essentially surjective",
     "constant"
    ],
    "사상과 representable 사이 자연변환의 대응이다."
   ],
   [
    "repunique",
    2,
    "같은 presheaf를 represent하는 A,B의 관계는?",
    [
     "A≅B",
     "A=B 반드시",
     "A가 B의 부분집합 반드시"
    ],
    "Yoneda embedding의 fully faithful 성질이다."
   ],
   [
    "identity",
    2,
    "Nat(Hom(−,A),Hom(−,B))는?",
    [
     "Hom(A,B)와 일대일 대응",
     "Hom(B,A)와 일대일 대응 항상",
     "항상 공집합"
    ],
    "Yoneda lemma를 representable에 적용한다."
   ],
   [
    "covar",
    3,
    "covariant representable Hom(A,−)에서 Hom(B,−)로의 자연변환은?",
    [
     "Hom(B,A)의 원소와 대응",
     "Hom(A,B)의 원소와 대응 항상",
     "항상 유일"
    ],
    "covariant 방향에서는 선합성한다."
   ],
   [
    "universal",
    3,
    "representable covariant functor H의 universal element는?",
    [
     "H(A)의 원소로 모든 원소가 유일한 A→X의 상",
     "임의의 H(X) 원소",
     "항상 영원소"
    ],
    "representability의 원소 표현이다."
   ]
  ]
 ],
 [
  "ca.localization",
  [
   [
    "units",
    1,
    "localization S⁻¹R에서 s∈S의 상은?",
    [
     "unit",
     "반드시 0",
     "반드시 nonunit"
    ],
    "역원은 1/s이다."
   ],
   [
    "fraction",
    1,
    "integral domain R에서 S=R∖{0}로 localization하면?",
    [
     "fraction field",
     "영환",
     "R의 maximal ideal"
    ],
    "모든 비영 원소를 가역화한다."
   ],
   [
    "z",
    2,
    "ℤ를 2의 거듭제곱들로 localization한 환에서 unit인 정수는?",
    [
     "2의 거듭제곱과 그 음수",
     "모든 홀수",
     "모든 소수"
    ],
    "±2^k만 원래 정수 중 가역이다."
   ],
   [
    "prime",
    2,
    "prime ideal p에서 localization한 R_p의 유일한 maximal ideal은?",
    [
     "pR_p",
     "R_p 전체",
     "항상 (0)"
    ],
    "p 밖의 원소는 모두 unit이 된다."
   ],
   [
    "kernel",
    2,
    "R→S⁻¹R의 핵에 속하는 r의 조건은?",
    [
     "어떤 s∈S에 대해 sr=0",
     "r∈S",
     "r가 unit"
    ],
    "분수 r/1=0의 정의이다."
   ],
   [
    "zero",
    2,
    "0∈S이면 S⁻¹R은?",
    [
     "영환",
     "항상 R",
     "fraction field 항상"
    ],
    "0이 가역화되면 1=0이다."
   ],
   [
    "exact",
    3,
    "localization functor S⁻¹(−)의 성질은?",
    [
     "exact",
     "항상 비가법적",
     "항상 모든 module을 0으로"
    ],
    "localization은 flat base change이다."
   ],
   [
    "universal",
    2,
    "가환 단위원 환 사이의 unital ring map R→T가 multiplicative set S의 모든 원소를 unit으로 보내면?",
    [
     "S⁻¹R→T로 유일하게 factor",
     "반드시 injective",
     "R과 T가 동형"
    ],
    "localization의 보편성이다."
   ],
   [
    "primecorr",
    3,
    "S⁻¹R의 prime ideals은 R의 어떤 prime ideals과 대응하는가?",
    [
     "S와 만나지 않는 것",
     "S를 포함하는 것",
     "모든 maximal ideal만"
    ],
    "extension과 contraction이 역대응을 이룬다."
   ],
   [
    "module",
    3,
    "ℤ/6ℤ를 2의 거듭제곱들로 localization한 module의 원소 수는?",
    [
     "integer",
     "3"
    ],
    "2-primary 성분은 사라지고 3-primary 성분은 남는다."
   ]
  ]
 ],
 [
  "ca.noetherian",
  [
   [
    "acc",
    1,
    "Noetherian module의 정의와 동치인 것은?",
    [
     "부분가군의 ascending chain condition",
     "부분가군의 descending chain condition만",
     "모든 부분가군이 0"
    ],
    "모든 부분가군의 finite generation과 동치이다."
   ],
   [
    "hilbert",
    2,
    "R이 Noetherian이면 R[x]는?",
    [
     "Noetherian",
     "항상 Artinian",
     "항상 field"
    ],
    "Hilbert basis theorem이다."
   ],
   [
    "quotient",
    1,
    "Noetherian ring R의 quotient R/I는?",
    [
     "Noetherian",
     "항상 field",
     "항상 integral domain"
    ],
    "ideal correspondence로 ACC가 유도된다."
   ],
   [
    "module",
    2,
    "Noetherian ring 위 유한 생성 module은?",
    [
     "Noetherian",
     "반드시 free",
     "반드시 projective"
    ],
    "유한 free module의 quotient이다."
   ],
   [
    "local",
    2,
    "Noetherian ring의 localization은?",
    [
     "Noetherian",
     "반드시 finite ring",
     "반드시 field"
    ],
    "localized ideals는 원래 ideal의 extension이다."
   ],
   [
    "finite",
    2,
    "field k 위 k[x₁,…,x₅]는?",
    [
     "Noetherian",
     "Artinian",
     "finite-dimensional k-vector space"
    ],
    "Hilbert basis theorem을 반복 적용한다."
   ],
   [
    "infinite",
    2,
    "k[x₁,x₂,…]가 Noetherian이 아닌 이유는?",
    [
     "(x₁)⊊(x₁,x₂)⊊…",
     "모든 ideal이 principal",
     "영환이기 때문"
    ],
    "x_(n+1)이 앞 n개의 변수로 생성된 ideal에 속하지 않으므로 엄밀히 증가한다."
   ],
   [
    "sub",
    2,
    "Noetherian module의 submodule은?",
    [
     "Noetherian",
     "반드시 direct summand",
     "항상 free"
    ],
    "부분가군의 증가열은 원래 module의 증가열이다."
   ],
   [
    "extension",
    3,
    "0→A→B→C→0이 exact이고 A,C가 Noetherian이면?",
    [
     "B도 Noetherian",
     "B가 반드시 semisimple",
     "B는 Noetherian일 수 없다"
    ],
    "부분가군의 교집합과 image chain을 비교한다."
   ],
   [
    "artin",
    2,
    "k[x]에서 (x)⊋(x²)⊋…로 알 수 있는 것은?",
    [
     "k[x]는 Artinian이 아니다",
     "k[x]는 Noetherian이 아니다",
     "k[x]는 field이다"
    ],
    "DCC가 실패한다."
   ]
  ]
 ],
 [
  "ca.integral",
  [
   [
    "def",
    1,
    "ring extension A⊆B에서 b∈B가 A 위 integral일 조건은?",
    [
     "A 계수 monic 다항식의 근",
     "임의의 비영 다항식의 근만",
     "b가 unit"
    ],
    "leading coefficient가 1이어야 한다."
   ],
   [
    "finite",
    2,
    "B가 A-algebra이고 유한 A-module이면?",
    [
     "B의 모든 원소가 A 위 integral",
     "B는 반드시 field",
     "B가 반드시 A와 동일"
    ],
    "determinant trick을 적용한다."
   ],
   [
    "transitive",
    2,
    "A⊆B⊆C에서 B/A와 C/B가 integral이면?",
    [
     "C/A도 integral",
     "C/A는 integral일 수 없다",
     "C=A 반드시"
    ],
    "integrality의 추이성이다."
   ],
   [
    "rational",
    2,
    "ℚ 안에서 ℤ 위 integral인 원소는?",
    [
     "정수만",
     "모든 유리수",
     "양의 유리수만"
    ],
    "기약분수의 분모가 monic 식에 의해 1이어야 한다."
   ],
   [
    "closure",
    2,
    "B 안의 A 위 integral 원소들의 집합은?",
    [
     "subring",
     "항상 field",
     "덧셈에 닫혀 있지 않음"
    ],
    "유한 생성 integral algebra가 유한 module임을 사용한다."
   ],
   [
    "lying",
    3,
    "integral extension A⊆B에서 lying-over theorem은?",
    [
     "A의 모든 prime 위에 B의 prime 존재",
     "모든 prime이 maximal",
     "모든 prime 위 유일한 prime"
    ],
    "contraction map Spec B→Spec A의 전사성이다."
   ],
   [
    "going",
    3,
    "integral extension의 going-up 정리는?",
    [
     "prime chain을 위쪽으로 연장할 수 있다",
     "모든 prime chain이 반드시 유일",
     "모든 ideal을 principal로 만든다"
    ],
    "lying-over를 quotient에 적용한다."
   ],
   [
    "normal",
    2,
    "integral domain A가 integrally closed라는 뜻은?",
    [
     "Frac(A) 안의 A 위 integral 원소가 모두 A에 속함",
     "A가 항상 field",
     "모든 algebraic extension이 A에 포함"
    ],
    "fraction field에서의 integral closure이다."
   ],
   [
    "quadratic",
    2,
    "√5가 ℤ 위 integral임을 보이는 monic polynomial은?",
    [
     "x²−5",
     "5x−1",
     "x²+5"
    ],
    "√5의 제곱은 5이다."
   ],
   [
    "incomparability",
    3,
    "integral extension에서 P⊆Q인 두 prime의 contraction이 같으면?",
    [
     "P=Q",
     "항상 P⊊Q",
     "Q가 항상 영 ideal"
    ],
    "incomparability theorem이다."
   ]
  ]
 ],
 [
  "ca.dimension",
  [
   [
    "def",
    1,
    "Krull dimension의 정의는?",
    [
     "엄밀히 증가하는 prime ideal chain 길이의 supremum",
     "모든 ideal 개수",
     "최대 ideal 생성원 수 항상"
    ],
    "길이는 포함관계의 개수이다."
   ],
   [
    "field",
    1,
    "field의 Krull dimension은?",
    [
     "integer",
     "0"
    ],
    "유일한 prime은 (0)이다."
   ],
   [
    "poly",
    2,
    "체 k 위의 다항식환 k[x,y,z]의 Krull 차원은?",
    [
     "integer",
     "3"
    ],
    "체 위의 유한 변수 다항식환의 Krull 차원은 변수의 개수와 같다."
   ],
   [
    "z",
    2,
    "ℤ의 Krull dimension은?",
    [
     "integer",
     "1"
    ],
    "(0)⊊(p)이고 더 긴 chain은 없다."
   ],
   [
    "local",
    2,
    "prime p에 대한 R_p의 dimension은?",
    [
     "height(p)",
     "height(p)+1 항상",
     "dim R/p 항상"
    ],
    "R_p prime은 p에 포함된 prime에 대응한다."
   ],
   [
    "quotient",
    2,
    "k[x,y]/(x)의 Krull dimension은?",
    [
     "integer",
     "1"
    ],
    "k[y]와 동형이다."
   ],
   [
    "zero",
    2,
    "비영 Artinian commutative ring의 Krull dimension은?",
    [
     "integer",
     "0"
    ],
    "모든 prime ideal이 maximal이다."
   ],
   [
    "height",
    2,
    "k[x,y]에서 maximal ideal (x,y)의 height는?",
    [
     "integer",
     "2"
    ],
    "(0)⊊(x)⊊(x,y)이고 환 차원이 2이다."
   ],
   [
    "integral",
    3,
    "integral extension A⊆B의 Krull dimension 관계는?",
    [
     "dim A=dim B",
     "dim B=dim A+1 항상",
     "dim B=0 항상"
    ],
    "going-up과 incomparability를 사용한다."
   ],
   [
    "chain",
    2,
    "k[x,y,z]에서 (0)⊊(x)⊊(x,y)⊊(x,y,z)의 길이는?",
    [
     "integer",
     "3"
    ],
    "엄밀 포함관계가 세 개이다."
   ]
  ]
 ],
 [
  "ca.primary",
  [
   [
    "radical",
    1,
    "ideal I의 radical √I의 정의는?",
    [
     "어떤 n≥1에 대해 a^n∈I인 a들의 집합",
     "I의 모든 unit",
     "I의 maximal 원소"
    ],
    "radical ideal은 거듭제곱을 통해 정의한다."
   ],
   [
    "primary",
    1,
    "proper ideal Q가 primary라는 조건은 ab∈Q,a∉Q이면?",
    [
     "어떤 n≥1에 대해 b^n∈Q",
     "b가 반드시 unit",
     "b=0 반드시"
    ],
    "quotient의 zero divisor가 nilpotent인 조건과 동치이다."
   ],
   [
    "prime",
    2,
    "primary ideal의 radical은?",
    [
     "prime ideal",
     "반드시 maximal",
     "항상 영 ideal"
    ],
    "primary 조건을 거듭제곱에 적용한다."
   ],
   [
    "integer",
    2,
    "ℤ에서 ideal (12)의 radical은? 양의 생성원을 입력하라.",
    [
     "integer",
     "6"
    ],
    "12=2²·3이므로 서로 다른 소인수의 곱이다."
   ],
   [
    "power",
    2,
    "ℤ에서 (p^k), p prime, k≥1은?",
    [
     "p-primary ideal",
     "항상 prime",
     "항상 maximal"
    ],
    "ab의 p-adic valuation을 비교한다."
   ],
   [
    "decomp",
    3,
    "Noetherian ring의 proper ideal에 대해 Lasker–Noether 정리는?",
    [
     "유한 primary ideal들의 교집합으로 표현 가능",
     "항상 prime",
     "항상 principal"
    ],
    "primary decomposition의 존재 정리이다."
   ],
   [
    "radprod",
    3,
    "√(IJ)와 √I,√J의 관계는?",
    [
     "√(IJ)=√I∩√J",
     "√(IJ)=√I+√J 항상",
     "√(IJ)=I∪J 항상"
    ],
    "prime ideal을 통한 radical 표현을 적용한다."
   ],
   [
    "nil",
    2,
    "R/(√0)의 nilpotent 원소는?",
    [
     "0뿐이다",
     "모든 원소",
     "모든 unit"
    ],
    "nilradical로 quotient하면 reduced ring이다."
   ]
  ]
 ],
 [
  "ca.dvr",
  [
   [
    "uniform",
    1,
    "DVR에서 maximal ideal의 생성원을 무엇이라고 하는가?",
    [
     "uniformizer",
     "zero divisor",
     "idempotent"
    ],
    "DVR의 maximal ideal은 principal이다."
   ],
   [
    "ideals",
    2,
    "균등화원이 π인 이산 값매김환(DVR)에서 모든 비영 아이디얼은 어떤 형태인가?",
    [
     "(π^n), n≥0",
     "항상 극대 아이디얼이다",
     "어떤 두 비영 아이디얼 사이에도 포함관계가 없다"
    ],
    "아이디얼에 속하는 비영 원소 중 값매김가 최소인 원소를 택한다. 그 값매김를 n이라 하면 이 원소는 πⁿ에 가역원을 곱한 것이고 아이디얼 전체를 생성한다."
   ],
   [
    "valuation",
    2,
    "이산 값매김환(DVR)의 균등화원 π에 대해 v(π)=1로 정규화하자. v(π⁷)은?",
    [
     "integer",
     "7"
    ],
    "곱의 값매김는 각 값매김의 합이므로 v(π⁷)=7v(π)이다."
   ],
   [
    "units",
    1,
    "DVR에서 비영 원소 a가 unit일 조건은?",
    [
     "v(a)=0",
     "v(a)>0",
     "v(a)<0"
    ],
    "maximal ideal 밖의 원소가 unit이다."
   ],
   [
    "dim",
    2,
    "DVR의 Krull dimension은?",
    [
     "integer",
     "1"
    ],
    "(0)과 유일한 maximal ideal이 prime이다."
   ],
   [
    "example",
    2,
    "field k에 대해 k[[t]]의 uniformizer 예시는?",
    [
     "t",
     "1",
     "0"
    ],
    "비영 power series는 t^n과 unit의 곱이다."
   ],
   [
    "local",
    2,
    "ℤ_(5)의 maximal ideal 생성원은?",
    [
     "5",
     "2",
     "1"
    ],
    "5의 배수만 nonunit이다."
   ],
   [
    "length",
    3,
    "이산 값매김환(DVR) R의 균등화원을 π라 하자. R/(π⁴)의 R-가군으로서의 길이는?",
    [
     "integer",
     "4"
    ],
    "π의 거듭제곱으로 얻는 여과에서 연속한 두 항의 몫은 모두 잉여체와 동형이고, 이러한 몫이 네 개 있다."
   ]
  ]
 ],
 [
  "ag.affine",
  [
   [
    "zero",
    1,
    "대수적으로 닫힌 field k에서 V(I)⊆k^n의 정의는?",
    [
     "I의 모든 다항식이 동시에 0인 점들",
     "I의 다항식들의 집합",
     "I의 모든 unit"
    ],
    "affine algebraic set의 정의이다."
   ],
   [
    "union",
    2,
    "affine algebraic sets V(I),V(J)의 합집합은?",
    [
     "V(IJ)",
     "V(I+J)",
     "V(0) 항상"
    ],
    "한쪽 ideal이 모두 소멸하는 점을 얻는다."
   ],
   [
    "intersection",
    2,
    "V(I)∩V(J)는?",
    [
     "V(I+J)",
     "V(IJ) 항상",
     "V(I∩J) 항상"
    ],
    "두 ideal의 방정식을 모두 만족한다."
   ],
   [
    "null",
    3,
    "대수적으로 닫힌 k에서 strong Nullstellensatz는?",
    [
     "I(V(I))=√I",
     "I(V(I))=I 항상",
     "I(V(I))=k[x] 항상"
    ],
    "vanishing ideal은 radical이다."
   ],
   [
    "max",
    2,
    "대수적으로 닫힌 k에서 k[x,y]의 maximal ideal은?",
    [
     "(x−a,y−b) 형태",
     "항상 (0)",
     "항상 (x)"
    ],
    "weak Nullstellensatz이다."
   ],
   [
    "irreducible",
    3,
    "비어 있지 않은 affine algebraic set X의 irreducibility와 동치인 것은?",
    [
     "I(X)가 prime",
     "I(X)가 항상 maximal",
     "I(X)가 항상 영 ideal"
    ],
    "좌표환이 integral domain인 조건이다."
   ],
   [
    "coordinate",
    2,
    "평면에서 V(y−x²)의 coordinate ring은?",
    [
     "k[x]와 동형",
     "k[x,y]와 동형",
     "k와 동형"
    ],
    "y를 x²로 대입한다."
   ],
   [
    "components",
    2,
    "ℂ²에서 V(xy)의 irreducible components 개수는?",
    [
     "integer",
     "2"
    ],
    "두 좌표축이다."
   ],
   [
    "points",
    1,
    "ℂ에서 V(x²−1)의 원소 수는?",
    [
     "integer",
     "2"
    ],
    "근은 ±1이다."
   ],
   [
    "radical",
    2,
    "ℂ[x]에서 V((x²))와 V((x))는?",
    [
     "같다",
     "서로소",
     "첫 번째가 점 두 개"
    ],
    "zero set은 multiplicity를 무시한다."
   ]
  ]
 ],
 [
  "ag.spec",
  [
   [
    "points",
    1,
    "Spec R의 점은 무엇인가?",
    [
     "prime ideal",
     "maximal ideal만",
     "R의 모든 원소"
    ],
    "prime spectrum이다."
   ],
   [
    "closed",
    1,
    "Spec R의 Zariski closed subset의 형태는?",
    [
     "V(I)={p:I⊆p}",
     "모든 유한집합만",
     "모든 principal ideal만"
    ],
    "ideal의 vanishing locus이다."
   ],
   [
    "basicopen",
    1,
    "Spec R에서 D(f)의 정의는?",
    [
     "{p:f∉p}",
     "{p:f∈p}",
     "{p:p=(f)}"
    ],
    "V(f)의 여집합이다."
   ],
   [
    "intersection",
    2,
    "D(f)∩D(g)는?",
    [
     "D(fg)",
     "D(f+g)",
     "D(0) 항상"
    ],
    "prime ideal의 곱셈 판정을 적용한다."
   ],
   [
    "closure",
    2,
    "Spec R에서 {p}의 closure는?",
    [
     "V(p)",
     "D(p)",
     "{p} 항상"
    ],
    "p를 포함하는 모든 prime이다."
   ],
   [
    "closedpoint",
    2,
    "Spec R에서 p가 closed point일 조건은?",
    [
     "p가 maximal",
     "p가 minimal",
     "p=(0) 항상"
    ],
    "V(p)={p}인 조건이다."
   ],
   [
    "generic",
    3,
    "integral domain R의 Spec에서 generic point는?",
    [
     "(0)",
     "임의의 maximal ideal",
     "R 전체"
    ],
    "V(0)=Spec R이다."
   ],
   [
    "empty",
    2,
    "Spec R이 공집합일 조건은? (unitary commutative ring)",
    [
     "R이 영환",
     "R이 field",
     "R이 integral domain"
    ],
    "비영환에는 maximal ideal이 존재한다."
   ],
   [
    "map",
    3,
    "ring map f:A→B가 유도하는 spectrum 사상은?",
    [
     "Spec B→Spec A, p↦f⁻¹(p)",
     "Spec A→Spec B 항상",
     "prime을 원소로 보낸다"
    ],
    "contraction은 prime이다."
   ],
   [
    "product",
    2,
    "Spec(k×k×k)의 점 개수는?",
    [
     "integer",
     "3"
    ],
    "각 factor의 projection kernel이 prime이다."
   ]
  ]
 ],
 [
  "ag.scheme",
  [
   [
    "affine",
    1,
    "affine scheme의 표준 형태는?",
    [
     "(Spec R,O_Spec R)",
     "R 자체의 discrete space",
     "Frac R만"
    ],
    "spectrum과 구조층을 함께 갖는다."
   ],
   [
    "scheme",
    1,
    "scheme은 국소적으로 무엇과 동형인가?",
    [
     "affine scheme",
     "항상 smooth manifold",
     "항상 projective scheme"
    ],
    "open cover로 affine schemes를 붙인다."
   ],
   [
    "global",
    2,
    "affine scheme X=Spec R의 global regular functions ring은?",
    [
     "R",
     "Frac R 항상",
     "residue field 하나"
    ],
    "구조층의 정의와 affine sheaf property이다."
   ],
   [
    "stalk",
    2,
    "Spec R의 점 p에서 구조층 stalk은?",
    [
     "R_p",
     "R/p 항상",
     "Frac R 항상"
    ],
    "p에서 localization한다."
   ],
   [
    "open",
    2,
    "affine scheme의 basic open D(f)는 어떤 affine scheme과 동형인가?",
    [
     "Spec R_f",
     "Spec R/(f)",
     "Spec R/p 항상"
    ],
    "f를 가역화한다."
   ],
   [
    "residue",
    3,
    "Spec R의 점 p에서 residue field는?",
    [
     "Frac(R/p)",
     "R_p 항상",
     "R 항상"
    ],
    "R_p/pR_p와 동형이다."
   ],
   [
    "closed",
    2,
    "quotient map R→R/I가 유도하는 morphism은?",
    [
     "closed immersion Spec(R/I)→Spec R",
     "open immersion 항상",
     "surjective morphism 항상"
    ],
    "closed subscheme의 표준 형태이다."
   ],
   [
    "nil",
    2,
    "Spec(k[ε]/(ε²))와 Spec k의 underlying space 관계는?",
    [
     "동일한 한 점 공간이지만 구조층이 다르다",
     "첫 번째는 두 점",
     "첫 번째는 공집합"
    ],
    "nilpotents는 topology에서 보이지 않는다."
   ],
   [
    "fiber",
    3,
    "affine schemes Spec B,Spec C over Spec A의 fiber product는?",
    [
     "Spec(B⊗_A C)",
     "Spec(B×C) 항상",
     "Spec(A⊗_B C)"
    ],
    "affine schemes의 반대 범주 관계이다."
   ],
   [
    "reduced",
    2,
    "affine scheme Spec R이 reduced일 조건은?",
    [
     "R에 비영 nilpotent가 없다",
     "R이 반드시 field",
     "R이 반드시 domain"
    ],
    "stalk의 reduced 조건과 동치이다."
   ]
  ]
 ],
 [
  "ag.projective",
  [
   [
    "points",
    1,
    "projective space ℙⁿ(k)의 점은?",
    [
     "k^(n+1)의 1차원 부분공간",
     "kⁿ의 모든 벡터",
     "k^(n+1)의 모든 벡터"
    ],
    "비영 벡터를 scalar multiplication으로 식별한다."
   ],
   [
    "equiv",
    2,
    "ℙ²(k)에서 [1:2:3]과 [2:4:6]은? (char k=0)",
    [
     "같은 점",
     "서로 다른 점",
     "둘 다 정의되지 않음"
    ],
    "두 좌표는 비영 scalar 2로 비례한다."
   ],
   [
    "homogeneous",
    1,
    "projective zero locus를 정의하는 다항식에 필요한 조건은?",
    [
     "homogeneous",
     "반드시 linear",
     "반드시 monic"
    ],
    "대표 좌표를 scaling해도 zero 여부가 유지된다."
   ],
   [
    "chart",
    2,
    "ℙⁿ의 standard affine open x_i≠0는?",
    [
     "𝔸ⁿ와 동형",
     "𝔸^(n+1)와 동형",
     "한 점"
    ],
    "x_i로 나누어 x_i=1로 정규화한다."
   ],
   [
    "line",
    2,
    "ℙ²의 projective line dimension은?",
    [
     "integer",
     "1"
    ],
    "하나의 독립 homogeneous linear equation이다."
   ],
   [
    "intersect",
    2,
    "ℙ²(k)에서 서로 다른 두 projective line의 교점 개수는?",
    [
     "integer",
     "1"
    ],
    "k³의 서로 다른 2차원 부분공간의 교집합 차원은 1이다."
   ],
   [
    "finite",
    2,
    "ℙ²(F₂)의 F₂-rational point 개수는?",
    [
     "integer",
     "7"
    ],
    "(2³−1)/(2−1)=7이다."
   ],
   [
    "finite3",
    2,
    "ℙ¹(F₅)의 F₅-rational point 개수는?",
    [
     "integer",
     "6"
    ],
    "(5²−1)/(5−1)=6이다."
   ]
  ]
 ],
 [
  "ag.tangent",
  [
   [
    "jacobian",
    1,
    "affine hypersurface f=0의 p에서 Zariski tangent space는?",
    [
     "df_p의 kernel",
     "df_p의 image",
     "f(p) 자체"
    ],
    "일차 미분 방정식으로 정의한다."
   ],
   [
    "cusp",
    2,
    "ℂ²에서 y²−x³=0의 원점 tangent space 차원은?",
    [
     "integer",
     "2"
    ],
    "원점에서 모든 일차 편미분이 0이다."
   ],
   [
    "smooth",
    2,
    "ℂ²에서 y−x²=0의 원점 tangent space 차원은?",
    [
     "integer",
     "1"
    ],
    "dy=0인 1차원 부분공간이다."
   ],
   [
    "node",
    2,
    "ℂ²의 reduced curve xy=0 원점은?",
    [
     "singular",
     "smooth",
     "curve 밖"
    ],
    "tangent dimension 2는 local dimension 1보다 크다."
   ],
   [
    "local",
    2,
    "local ring (R,m,k)의 cotangent space는?",
    [
     "m/m²",
     "R/m",
     "m²/m³ 항상"
    ],
    "일차 infinitesimal information이다."
   ],
   [
    "regular",
    3,
    "Noetherian local ring이 regular일 조건은?",
    [
     "dim_k m/m²=dim R",
     "m=0 항상",
     "dim R=0 항상"
    ],
    "embedding dimension과 Krull dimension이 같다."
   ],
   [
    "affine",
    2,
    "𝔸⁴_k의 k-rational point에서 tangent dimension은?",
    [
     "integer",
     "4"
    ],
    "local coordinates 네 개를 쓸 수 있다."
   ],
   [
    "plane",
    2,
    "ℂ²에서 x²+y²=1의 (1,0)에서 tangent line 방정식은? (접벡터 좌표 u,v)",
    [
     "u=0",
     "v=0",
     "u+v=1"
    ],
    "df=2dx이다."
   ]
  ]
 ],
 [
  "lie.basic",
  [
   [
    "jacobi",
    1,
    "Lie bracket의 Jacobi identity는?",
    [
     "[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0",
     "[x,y]=[y,x] 항상",
     "[x,[y,z]]=0 항상"
    ],
    "bracket의 핵심 항등식이다."
   ],
   [
    "comm",
    1,
    "matrix Lie algebra의 bracket은?",
    [
     "[A,B]=AB−BA",
     "AB+BA",
     "AB 항상"
    ],
    "associative algebra의 commutator이다."
   ],
   [
    "gl",
    1,
    "gl₄(ℂ)의 차원은?",
    [
     "integer",
     "16"
    ],
    "모든 4×4 행렬의 공간이다."
   ],
   [
    "sl",
    1,
    "sl₄(ℂ)의 차원은?",
    [
     "integer",
     "15"
    ],
    "trace-zero 조건 하나를 부과한다."
   ],
   [
    "center",
    2,
    "glₙ(ℂ)의 중심은?",
    [
     "scalar matrices",
     "trace-zero matrices 전체",
     "strictly upper triangular matrices"
    ],
    "모든 elementary matrix와 commute해야 한다."
   ],
   [
    "ideal",
    2,
    "Lie ideal I⊆g의 조건은?",
    [
     "[g,I]⊆I",
     "[I,I]=g",
     "I가 반드시 abelian"
    ],
    "quotient bracket을 well-defined하게 한다."
   ],
   [
    "adjoint",
    2,
    "adjoint representation에서 ad_x(y)는?",
    [
     "[x,y]",
     "[y,y]",
     "x+y"
    ],
    "Jacobi identity로 representation이 된다."
   ],
   [
    "trace",
    2,
    "복소 행렬 A,B에 대해 tr([A,B])는?",
    [
     "integer",
     "0"
    ],
    "trace의 순환성이다."
   ],
   [
    "abelian",
    1,
    "abelian Lie algebra의 bracket은?",
    [
     "항등적으로 0",
     "항상 identity",
     "항상 associative product"
    ],
    "모든 쌍의 bracket이 0이다."
   ],
   [
    "quot",
    2,
    "Lie ideal I에 대한 g/I의 bracket은?",
    [
     "[x+I,y+I]=[x,y]+I",
     "항상 정의할 수 없음",
     "항상 0"
    ],
    "ideal 조건으로 대표원 선택과 무관하다."
   ]
  ]
 ],
 [
  "lie.solvable",
  [
   [
    "derived",
    1,
    "derived series의 다음 항은?",
    [
     "g^(i+1)=[g^(i),g^(i)]",
     "[g,g^(i)] 항상",
     "g^(i)⊕g"
    ],
    "solvability는 derived series의 소멸이다."
   ],
   [
    "lower",
    1,
    "lower central series의 다음 항은?",
    [
     "γ_(i+1)=[g,γ_i]",
     "[γ_i,γ_i] 항상",
     "γ_i+g"
    ],
    "nilpotence를 정의하는 series이다."
   ],
   [
    "nilsol",
    2,
    "nilpotent Lie algebra는?",
    [
     "solvable이다",
     "반드시 semisimple",
     "반드시 abelian"
    ],
    "derived series가 lower central series에 포함된다."
   ],
   [
    "engel",
    3,
    "유한 차원 Lie algebra의 모든 ad_x가 nilpotent이면 Engel 정리에 따라?",
    [
     "g는 nilpotent",
     "g는 simple",
     "g는 semisimple"
    ],
    "Engel theorem이다."
   ],
   [
    "lie",
    3,
    "복소 유한 차원 solvable Lie algebra의 비영 유한 차원 representation에 대한 Lie 정리는?",
    [
     "공통 고유벡터가 존재",
     "모든 원소가 diagonalizable",
     "representation이 항상 faithful"
    ],
    "동시에 upper triangularize할 수 있다."
   ],
   [
    "heis",
    2,
    "[x,y]=z, [x,z]=[y,z]=0인 3차원 Heisenberg Lie algebra의 nilpotency class는?",
    [
     "integer",
     "2"
    ],
    "[g,g]=span z이고 다음 bracket은 0이다."
   ],
   [
    "deriveddim",
    2,
    "[x,y]=z, [x,z]=[y,z]=0인 3차원 Heisenberg Lie algebra의 derived algebra 차원은?",
    [
     "integer",
     "1"
    ],
    "z만 생성된다."
   ],
   [
    "two",
    2,
    "[x,y]=y인 2차원 복소 Lie algebra는?",
    [
     "solvable이지만 nilpotent가 아님",
     "nilpotent",
     "simple"
    ],
    "derived series는 소멸하나 lower central series는 span y에서 멈춘다."
   ]
  ]
 ],
 [
  "lie.root",
  [
   [
    "reflect",
    2,
    "root α에 대한 reflection s_α(β)는?",
    [
     "β−2(β,α)/(α,α)·α",
     "β+α 항상",
     "−β 항상"
    ],
    "α에 수직인 hyperplane에 대한 reflection이다."
   ],
   [
    "weyl",
    1,
    "Weyl group은 무엇으로 생성되는가?",
    [
     "root reflections",
     "translations만",
     "모든 scalar maps"
    ],
    "root system을 보존하는 reflection group이다."
   ],
   [
    "a1",
    2,
    "root system A₁의 root 개수는?",
    [
     "integer",
     "2"
    ],
    "±α 두 개이다."
   ],
   [
    "a2",
    2,
    "root system A₂의 root 개수는?",
    [
     "integer",
     "6"
    ],
    "simple roots와 그 합 및 음수이다."
   ],
   [
    "a3",
    2,
    "root system A₃의 root 개수는?",
    [
     "integer",
     "12"
    ],
    "e_i−e_j (i≠j), 1≤i,j≤4이다."
   ],
   [
    "b2",
    2,
    "root system B₂의 root 개수는?",
    [
     "integer",
     "8"
    ],
    "±e_i 및 ±e₁±e₂이다."
   ],
   [
    "simple",
    2,
    "rank r의 root system에서 simple roots의 개수는?",
    [
     "r",
     "2r 항상",
     "r² 항상"
    ],
    "simple roots는 root span의 기저이다."
   ],
   [
    "positive",
    2,
    "reduced root system에서 positive root와 negative root의 수는?",
    [
     "같다",
     "positive가 항상 두 배",
     "negative가 항상 0"
    ],
    "α↦−α가 일대일 대응이다."
   ],
   [
    "cartan",
    2,
    "crystallographic root system에서 2(β,α)/(α,α)의 값은?",
    [
     "정수",
     "항상 양수",
     "항상 0"
    ],
    "crystallographic integrality 조건이다."
   ],
   [
    "w_a2",
    2,
    "A₂의 Weyl group의 위수는?",
    [
     "integer",
     "6"
    ],
    "S₃와 동형이다."
   ]
  ]
 ],
 [
  "lie.sl2",
  [
   [
    "bracket",
    1,
    "표준 sl₂ triple (e,f,h)에서 [e,f]는?",
    [
     "h",
     "2h",
     "0"
    ],
    "표준 matrix units를 계산한다."
   ],
   [
    "he",
    1,
    "표준 sl₂ triple에서 [h,e]는?",
    [
     "2e",
     "−2e",
     "e"
    ],
    "weight-raising operator의 관계이다."
   ],
   [
    "hf",
    1,
    "표준 sl₂ triple에서 [h,f]는?",
    [
     "−2f",
     "2f",
     "h"
    ],
    "weight-lowering operator의 관계이다."
   ],
   [
    "dim",
    2,
    "highest weight 5인 복소 sl₂ 기약 유한 차원 module의 차원은?",
    [
     "integer",
     "6"
    ],
    "highest weight n의 기약 차원은 n+1이다."
   ],
   [
    "weights",
    2,
    "highest weight 3인 sl₂ 기약 module의 h-weight 집합은?",
    [
     "integer-set",
     "{3,1,-1,-3}"
    ],
    "2씩 감소한다."
   ],
   [
    "trivial",
    2,
    "highest weight 0인 sl₂ 기약 module은?",
    [
     "1차원 trivial module",
     "0차원 module",
     "2차원 standard module"
    ],
    "e,f,h가 모두 0으로 작용한다."
   ],
   [
    "adjoint",
    2,
    "sl₂의 adjoint representation의 highest weight는?",
    [
     "integer",
     "2"
    ],
    "e가 weight 2이고 highest weight vector이다."
   ],
   [
    "tensor",
    3,
    "2차원 standard sl₂ module V의 V⊗V는 복소수 위에서?",
    [
     "3차원 기약과 1차원 trivial의 직합",
     "4차원 기약",
     "2차원 기약 두 개"
    ],
    "Sym²V⊕Λ²V이다."
   ]
  ]
 ],
 [
  "ant.integer",
  [
   [
    "definition",
    1,
    "algebraic integer의 정의는?",
    [
     "ℤ 계수 monic polynomial의 근",
     "ℚ 계수 polynomial의 근만",
     "모든 유리수"
    ],
    "integrality over ℤ이다."
   ],
   [
    "closure",
    1,
    "algebraic integers의 합과 곱은?",
    [
     "다시 algebraic integers",
     "합만 항상 integral",
     "곱만 항상 integral"
    ],
    "integral closure는 ring이다."
   ],
   [
    "ring",
    2,
    "quadratic field ℚ(√5)의 ring of integers는?",
    [
     "ℤ[(1+√5)/2]",
     "ℤ[√5]",
     "ℚ[√5]"
    ],
    "squarefree d≡1 mod 4인 경우이다."
   ],
   [
    "gauss",
    2,
    "ℚ(i)의 ring of integers는?",
    [
     "ℤ[i]",
     "ℤ[(1+i)/2]",
     "ℚ[i]"
    ],
    "Gaussian integers이다."
   ],
   [
    "normunit",
    2,
    "number field K의 algebraic integer α가 unit일 필요충분조건은?",
    [
     "N_K/ℚ(α)=±1",
     "N_K/ℚ(α)=0",
     "α가 유리수"
    ],
    "monic minimal polynomial과 norm을 이용한다."
   ],
   [
    "rank",
    2,
    "[K:ℚ]=5일 때 O_K의 ℤ-module rank는?",
    [
     "integer",
     "5"
    ],
    "integral basis의 크기는 extension degree이다."
   ],
   [
    "finite",
    2,
    "number field의 ring of integers는?",
    [
     "Dedekind domain",
     "항상 PID",
     "항상 field"
    ],
    "Noetherian, integrally closed, dimension 1이다."
   ],
   [
    "rational",
    2,
    "유리수 3/2가 algebraic integer인가?",
    [
     "아니다",
     "그렇다",
     "부호에 따라 달라진다"
    ],
    "ℚ의 algebraic integers는 ℤ이다."
   ]
  ]
 ],
 [
  "ant.norm",
  [
   [
    "norm",
    2,
    "ℚ(√2)에서 N(3+√2)는?",
    [
     "integer",
     "7"
    ],
    "(3+√2)(3−√2)=7이다."
   ],
   [
    "trace",
    2,
    "ℚ(√3)에서 Tr(2−√3)는?",
    [
     "integer",
     "4"
    ],
    "켤레 둘의 합이다."
   ],
   [
    "normi",
    2,
    "ℚ(i)에서 N(2+3i)는?",
    [
     "integer",
     "13"
    ],
    "2²+3²=13이다."
   ],
   [
    "tracei",
    2,
    "ℚ(i)에서 Tr(−4+7i)는?",
    [
     "integer",
     "-8"
    ],
    "실수부의 두 배이다."
   ],
   [
    "scalar",
    2,
    "degree 3 number field에서 N(2)는?",
    [
     "integer",
     "8"
    ],
    "scalar multiplication의 determinant는 2³이다."
   ],
   [
    "scalartrace",
    2,
    "degree 4 number field에서 Tr(−3)는?",
    [
     "integer",
     "-12"
    ],
    "−3I의 trace이다."
   ],
   [
    "disc",
    2,
    "ℚ(√5)의 field discriminant는?",
    [
     "integer",
     "5"
    ],
    "squarefree d≡1 mod 4이면 discriminant=d이다."
   ],
   [
    "disci",
    2,
    "ℚ(i)의 field discriminant는?",
    [
     "integer",
     "-4"
    ],
    "d=−1은 1 mod 4가 아니므로 4d이다."
   ],
   [
    "discbasis",
    3,
    "ℚ(√2)의 basis {1,√2}의 discriminant는?",
    [
     "integer",
     "8"
    ],
    "trace pairing matrix diag(2,4)의 determinant이다."
   ],
   [
    "mult",
    2,
    "field norm의 성질은?",
    [
     "N(ab)=N(a)N(b)",
     "N(a+b)=N(a)+N(b) 항상",
     "N(a)=Tr(a) 항상"
    ],
    "multiplication maps의 determinant이다."
   ]
  ]
 ],
 [
  "ant.dedekind",
  [
   [
    "factor",
    1,
    "Dedekind domain의 모든 비영 proper ideal은?",
    [
     "비영 prime ideals의 유일한 유한 곱",
     "항상 principal",
     "항상 prime"
    ],
    "ideal factorization theorem이다."
   ],
   [
    "invert",
    2,
    "Dedekind domain의 비영 fractional ideal은?",
    [
     "invertible",
     "항상 integral ideal",
     "항상 principal"
    ],
    "fractional ideals가 군을 이룬다."
   ],
   [
    "class",
    2,
    "ideal class group이 trivial인 Dedekind domain은?",
    [
     "PID",
     "항상 field",
     "항상 finite ring"
    ],
    "모든 비영 ideal이 principal이다."
   ],
   [
    "local",
    2,
    "Dedekind domain을 비영 prime에서 localization하면?",
    [
     "DVR",
     "항상 field",
     "항상 영환"
    ],
    "국소적으로 discrete valuation ring이다."
   ],
   [
    "prime",
    2,
    "Dedekind 정역에 극대 아이디얼이 아닌 비영 소아이디얼이 존재할 수 있는가?",
    [
     "존재하지 않는다",
     "항상 존재한다",
     "모든 소아이디얼이 그러하다"
    ],
    "Krull 차원이 1 이하이므로 (0)⊊p⊊m과 같이 엄밀히 증가하는 소아이디얼 사슬은 존재할 수 없다."
   ],
   [
    "multiply",
    2,
    "Dedekind 정역의 서로 다른 두 비영 소아이디얼 p, q에 대해 I=p²q, J=pq³이라 하자. IJ의 소아이디얼 분해에서 p, q의 지수를 차례로 적은 순서쌍은?",
    [
     "integer-vector",
     "(3,4)"
    ],
    "아이디얼을 곱하면 각 소아이디얼의 지수가 더해지므로 (2+1, 1+3)이다."
   ],
   [
    "sum",
    3,
    "Dedekind 정역의 서로 다른 두 비영 소아이디얼 p, q에 대해 I=p²q, J=pq³이라 하자. I+J의 소아이디얼 분해에서 p, q의 지수를 차례로 적은 순서쌍은?",
    [
     "integer-vector",
     "(1,1)"
    ],
    "아이디얼의 합에서는 각 소아이디얼의 두 지수 중 작은 값을 택하므로 (min(2,1), min(1,3))이다."
   ],
   [
    "intersection",
    3,
    "Dedekind 정역의 서로 다른 두 비영 소아이디얼 p, q에 대해 I=p²q, J=pq³이라 하자. I∩J의 소아이디얼 분해에서 p, q의 지수를 차례로 적은 순서쌍은?",
    [
     "integer-vector",
     "(2,3)"
    ],
    "아이디얼의 교집합에서는 각 소아이디얼의 두 지수 중 큰 값을 택하므로 (max(2,1), max(1,3))이다."
   ]
  ]
 ],
 [
  "ant.ramification",
  [
   [
    "degree",
    3,
    "number field extension L/K에서 prime p의 e_i,f_i에 대한 기본 등식은?",
    [
     "Σ e_i f_i=[L:K]",
     "Σ e_i+f_i=[L:K]",
     "모든 e_i=f_i"
    ],
    "ideal norm 또는 residue degree를 이용한다."
   ],
   [
    "galois",
    3,
    "finite Galois extension에서 p 위 prime들의 ramification indices와 residue degrees는?",
    [
     "각각 서로 같다",
     "모두 반드시 1",
     "항상 서로 다르다"
    ],
    "Galois group의 transitive action 때문이다."
   ],
   [
    "split",
    2,
    "degree 4 extension에서 p가 완전히 split하면 p 위 prime 개수는?",
    [
     "integer",
     "4"
    ],
    "모든 e=f=1이다."
   ],
   [
    "inert",
    2,
    "degree 3 extension에서 p가 inert라면 residue degree는?",
    [
     "integer",
     "3"
    ],
    "유일한 prime이고 e=1이다."
   ],
   [
    "total",
    2,
    "degree 5 extension에서 p가 totally ramified라면 ramification index는?",
    [
     "integer",
     "5"
    ],
    "유일한 prime이며 f=1이다."
   ],
   [
    "unram",
    2,
    "prime p가 unramified라는 조건은?",
    [
     "모든 e_i=1",
     "모든 f_i=1",
     "prime이 반드시 inert"
    ],
    "ramification index가 1인 조건이다."
   ],
   [
    "quadratic",
    2,
    "ℚ(i)에서 유리소수 5의 분해 유형은?",
    [
     "split",
     "inert",
     "ramified"
    ],
    "5≡1 mod 4이고 5=(2+i)(2−i)이다."
   ],
   [
    "two",
    2,
    "ℚ(i)에서 유리소수 2의 분해 유형은?",
    [
     "ramified",
     "split into distinct primes",
     "inert"
    ],
    "2=−i(1+i)²이다."
   ]
  ]
 ],
 [
  "ant.padic",
  [
   [
    "val",
    1,
    "v₃(81/10)의 값은?",
    [
     "integer",
     "4"
    ],
    "81=3⁴이고 10은 3과 서로소이다."
   ],
   [
    "valneg",
    2,
    "v₂(3/32)의 값은?",
    [
     "integer",
     "-5"
    ],
    "분모가 2⁵이다."
   ],
   [
    "abs",
    2,
    "5-adic absolute value ∣25∣₅는?",
    [
     "rational",
     "1/25"
    ],
    "정의는 p^(−v_p(x))이다."
   ],
   [
    "ultra",
    2,
    "p-adic norm의 ultrametric inequality는?",
    [
     "∣x+y∣ₚ≤max(∣x∣ₚ,∣y∣ₚ)",
     "∣x+y∣ₚ≥∣x∣ₚ+∣y∣ₚ 항상",
     "∣x+y∣ₚ=0 항상"
    ],
    "v_p(x+y)≥min(v_p(x),v_p(y))이다."
   ],
   [
    "converge",
    2,
    "ℚ₃에서 수열 3ⁿ의 극한은?",
    [
     "integer",
     "0"
    ],
    "norm 3⁻ⁿ이 0으로 간다."
   ],
   [
    "unit",
    2,
    "ℤₚ에서 unit인 원소의 valuation은?",
    [
     "integer",
     "0"
    ],
    "maximal ideal pℤₚ 밖의 원소이다."
   ],
   [
    "complete",
    2,
    "ℚₚ는 어떤 norm에 대한 ℚ의 completion인가?",
    [
     "p-adic absolute value",
     "일반 절댓값",
     "trivial norm"
    ],
    "p-adic metric의 완비화이다."
   ],
   [
    "series",
    3,
    "ℚ₅에서 Σ_(n≥0)5ⁿ의 합은?",
    [
     "rational",
     "-1/4"
    ],
    "5ⁿ→0이므로 기하급수 합 1/(1−5)이다."
   ],
   [
    "residue",
    2,
    "ℤ₇/7ℤ₇의 원소 수는?",
    [
     "integer",
     "7"
    ],
    "residue field는 F₇이다."
   ],
   [
    "distance",
    3,
    "v_p(x)≠v_p(y)인 비영 x,y에 대해 v_p(x+y)는?",
    [
     "min(v_p(x),v_p(y))",
     "max(v_p(x),v_p(y)) 항상",
     "두 값의 합"
    ],
    "서로 다른 valuation이면 낮은 차수 항이 상쇄되지 않는다."
   ]
  ]
 ]
];
for(const [id,rows] of data)registerTopic(id,rows.map(([slug,difficulty,prompt,answers,why])=>({id:id+'.'+slug,difficulty,language:'ko',prompt,why,...(answers.length===2?{written:{type:answers[0],expected:answers[1]}}:{choices:answers,answerIndex:0})})));
const maps=[
 [
  "lein",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "maclane",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "riehl",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "bor1",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "adamek",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "awodey",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "barr-wells",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "simmons",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "kashiwara-schapira",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "gm",
  2,
  [
   "cat.basic"
  ]
 ],
 [
  "berrick",
  1,
  [
   "cat.basic"
  ]
 ],
 [
  "etingof",
  7,
  [
   "cat.basic"
  ]
 ],
 [
  "lein",
  5,
  [
   "cat.limits"
  ]
 ],
 [
  "maclane",
  5,
  [
   "cat.limits"
  ]
 ],
 [
  "riehl",
  3,
  [
   "cat.limits"
  ]
 ],
 [
  "bor1",
  2,
  [
   "cat.limits"
  ]
 ],
 [
  "awodey",
  5,
  [
   "cat.limits"
  ]
 ],
 [
  "simmons",
  4,
  [
   "cat.limits"
  ]
 ],
 [
  "kashiwara-schapira",
  2,
  [
   "cat.limits"
  ]
 ],
 [
  "berrick",
  5,
  [
   "cat.limits"
  ]
 ],
 [
  "lein",
  2,
  [
   "cat.adjoint"
  ]
 ],
 [
  "maclane",
  4,
  [
   "cat.adjoint"
  ]
 ],
 [
  "riehl",
  4,
  [
   "cat.adjoint"
  ]
 ],
 [
  "bor1",
  3,
  [
   "cat.adjoint"
  ]
 ],
 [
  "awodey",
  9,
  [
   "cat.adjoint"
  ]
 ],
 [
  "simmons",
  5,
  [
   "cat.adjoint"
  ]
 ],
 [
  "mitchell",
  5,
  [
   "cat.adjoint"
  ]
 ],
 [
  "lein",
  4,
  [
   "cat.yoneda"
  ]
 ],
 [
  "riehl",
  2,
  [
   "cat.yoneda"
  ]
 ],
 [
  "kashiwara-schapira",
  5,
  [
   "cat.yoneda"
  ]
 ],
 [
  "am",
  3,
  [
   "ca.localization"
  ]
 ],
 [
  "reid",
  6,
  [
   "ca.localization"
  ]
 ],
 [
  "eisenbud",
  2,
  [
   "ca.localization"
  ]
 ],
 [
  "sharp",
  5,
  [
   "ca.localization"
  ]
 ],
 [
  "altman-kleiman",
  11,
  [
   "ca.localization"
  ]
 ],
 [
  "altman-kleiman",
  12,
  [
   "ca.localization"
  ]
 ],
 [
  "am",
  6,
  [
   "ca.noetherian"
  ]
 ],
 [
  "am",
  7,
  [
   "ca.noetherian"
  ]
 ],
 [
  "reid",
  3,
  [
   "ca.noetherian"
  ]
 ],
 [
  "eisenbud",
  5,
  [
   "ca.noetherian"
  ]
 ],
 [
  "sharp",
  7,
  [
   "ca.noetherian"
  ]
 ],
 [
  "sharp",
  8,
  [
   "ca.noetherian"
  ]
 ],
 [
  "altman-kleiman",
  16,
  [
   "ca.noetherian"
  ]
 ],
 [
  "bosch",
  2,
  [
   "ca.noetherian"
  ]
 ],
 [
  "am",
  5,
  [
   "ca.integral"
  ]
 ],
 [
  "reid",
  4,
  [
   "ca.integral"
  ]
 ],
 [
  "eisenbud",
  4,
  [
   "ca.integral"
  ]
 ],
 [
  "sharp",
  13,
  [
   "ca.integral"
  ]
 ],
 [
  "altman-kleiman",
  14,
  [
   "ca.integral"
  ]
 ],
 [
  "bosch",
  3,
  [
   "ca.integral"
  ]
 ],
 [
  "lorenzini",
  1,
  [
   "ca.integral"
  ]
 ],
 [
  "am",
  11,
  [
   "ca.dimension"
  ]
 ],
 [
  "eisenbud",
  8,
  [
   "ca.dimension"
  ]
 ],
 [
  "eisenbud",
  9,
  [
   "ca.dimension"
  ]
 ],
 [
  "sharp",
  15,
  [
   "ca.dimension"
  ]
 ],
 [
  "altman-kleiman",
  21,
  [
   "ca.dimension"
  ]
 ],
 [
  "matsumura",
  5,
  [
   "ca.dimension"
  ]
 ],
 [
  "harris-ag",
  11,
  [
   "ca.dimension"
  ]
 ],
 [
  "clo",
  9,
  [
   "ca.dimension"
  ]
 ],
 [
  "mumford-red",
  7,
  [
   "ca.dimension"
  ]
 ],
 [
  "am",
  4,
  [
   "ca.primary"
  ]
 ],
 [
  "reid",
  7,
  [
   "ca.primary"
  ]
 ],
 [
  "sharp",
  4,
  [
   "ca.primary"
  ]
 ],
 [
  "altman-kleiman",
  18,
  [
   "ca.primary"
  ]
 ],
 [
  "am",
  9,
  [
   "ca.dvr"
  ]
 ],
 [
  "reid",
  8,
  [
   "ca.dvr"
  ]
 ],
 [
  "altman-kleiman",
  23,
  [
   "ca.dvr"
  ]
 ],
 [
  "serre-lf",
  1,
  [
   "ca.dvr"
  ]
 ],
 [
  "hartshorne",
  1,
  [
   "ag.affine"
  ]
 ],
 [
  "fulton-curves",
  1,
  [
   "ag.affine"
  ]
 ],
 [
  "fulton-curves",
  2,
  [
   "ag.affine"
  ]
 ],
 [
  "reid-uag",
  3,
  [
   "ag.affine"
  ]
 ],
 [
  "clo",
  4,
  [
   "ag.affine"
  ]
 ],
 [
  "harris-ag",
  5,
  [
   "ag.affine"
  ]
 ],
 [
  "silverman-aec",
  1,
  [
   "ag.affine"
  ]
 ],
 [
  "gortz-wedhorn",
  2,
  [
   "ag.spec"
  ]
 ],
 [
  "mumford-red",
  11,
  [
   "ag.spec"
  ]
 ],
 [
  "reid",
  5,
  [
   "ag.spec"
  ]
 ],
 [
  "hartshorne",
  2,
  [
   "ag.scheme"
  ]
 ],
 [
  "gortz-wedhorn",
  3,
  [
   "ag.scheme"
  ]
 ],
 [
  "bosch",
  6,
  [
   "ag.scheme"
  ]
 ],
 [
  "liu",
  2,
  [
   "ag.scheme"
  ]
 ],
 [
  "mumford-red",
  12,
  [
   "ag.scheme"
  ]
 ],
 [
  "fulton-curves",
  4,
  [
   "ag.projective"
  ]
 ],
 [
  "fulton-curves",
  5,
  [
   "ag.projective"
  ]
 ],
 [
  "clo",
  8,
  [
   "ag.projective"
  ]
 ],
 [
  "reid-uag",
  5,
  [
   "ag.projective"
  ]
 ],
 [
  "harris-ag",
  1,
  [
   "ag.projective"
  ]
 ],
 [
  "lorenzini",
  6,
  [
   "ag.projective"
  ]
 ],
 [
  "reid-uag",
  6,
  [
   "ag.tangent"
  ]
 ],
 [
  "harris-ag",
  14,
  [
   "ag.tangent"
  ]
 ],
 [
  "harris-ag",
  20,
  [
   "ag.tangent"
  ]
 ],
 [
  "fulton-curves",
  3,
  [
   "ag.tangent"
  ]
 ],
 [
  "humph-lie",
  1,
  [
   "lie.basic"
  ]
 ],
 [
  "hall",
  3,
  [
   "lie.basic"
  ]
 ],
 [
  "kirillov",
  3,
  [
   "lie.basic"
  ]
 ],
 [
  "carter-lie",
  1,
  [
   "lie.basic"
  ]
 ],
 [
  "erdmann-wildon",
  1,
  [
   "lie.basic"
  ]
 ],
 [
  "erdmann-wildon",
  2,
  [
   "lie.basic"
  ]
 ],
 [
  "knapp-beyond",
  1,
  [
   "lie.basic"
  ]
 ],
 [
  "fh",
  8,
  [
   "lie.basic"
  ]
 ],
 [
  "erdmann-wildon",
  4,
  [
   "lie.solvable"
  ]
 ],
 [
  "erdmann-wildon",
  6,
  [
   "lie.solvable"
  ]
 ],
 [
  "carter-lie",
  2,
  [
   "lie.solvable"
  ]
 ],
 [
  "kirillov",
  5,
  [
   "lie.solvable"
  ]
 ],
 [
  "humph-lie",
  3,
  [
   "lie.root"
  ]
 ],
 [
  "hall",
  8,
  [
   "lie.root"
  ]
 ],
 [
  "kirillov",
  7,
  [
   "lie.root"
  ]
 ],
 [
  "erdmann-wildon",
  11,
  [
   "lie.root"
  ]
 ],
 [
  "carter-lie",
  5,
  [
   "lie.root"
  ]
 ],
 [
  "fh",
  11,
  [
   "lie.sl2"
  ]
 ],
 [
  "bump",
  12,
  [
   "lie.sl2"
  ]
 ],
 [
  "erdmann-wildon",
  8,
  [
   "lie.sl2"
  ]
 ],
 [
  "neukirch",
  1,
  [
   "ant.integer"
  ]
 ],
 [
  "lang-ant",
  1,
  [
   "ant.integer"
  ]
 ],
 [
  "marcus",
  2,
  [
   "ant.integer"
  ]
 ],
 [
  "ft",
  1,
  [
   "ant.integer"
  ]
 ],
 [
  "ash",
  2,
  [
   "ant.norm"
  ]
 ],
 [
  "lorenzini",
  4,
  [
   "ant.norm"
  ]
 ],
 [
  "lang-ant",
  3,
  [
   "ant.norm"
  ]
 ],
 [
  "ash",
  3,
  [
   "ant.dedekind"
  ]
 ],
 [
  "ft",
  2,
  [
   "ant.dedekind"
  ]
 ],
 [
  "altman-kleiman",
  24,
  [
   "ant.dedekind"
  ]
 ],
 [
  "lorenzini",
  3,
  [
   "ant.dedekind"
  ]
 ],
 [
  "ash",
  4,
  [
   "ant.ramification"
  ]
 ],
 [
  "ash",
  8,
  [
   "ant.ramification"
  ]
 ],
 [
  "marcus",
  3,
  [
   "ant.ramification"
  ]
 ],
 [
  "marcus",
  4,
  [
   "ant.ramification"
  ]
 ],
 [
  "ft",
  3,
  [
   "ant.ramification"
  ]
 ],
 [
  "gouvea",
  3,
  [
   "ant.padic"
  ]
 ],
 [
  "gouvea",
  4,
  [
   "ant.padic"
  ]
 ],
 [
  "koblitz-padic",
  1,
  [
   "ant.padic"
  ]
 ],
 [
  "serre-ca",
  2,
  [
   "ant.padic"
  ]
 ]
];
for(const [b,n,t] of maps)assignTopics(b,n,t);
})();
