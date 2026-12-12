// Cross-textbook standard mathematical definitions and foundational characterizations; all chapter-only.
'use strict';
(()=>{
const banks={
  "def.filter": [
    {
      "id": "def.filter.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "집합 X 위 proper filter가 포함하지 않는 집합은?",
      "choices": [
        "∅",
        "X",
        "두 원소 집합의 교집합"
      ],
      "answerIndex": 0,
      "why": "proper filter는 공집합을 배제하며 X를 포함한다."
    },
    {
      "id": "def.filter.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "집합 X 위 proper filter F에서 A∈F, A⊆B⊆X이면?",
      "choices": [
        "B∈F",
        "B∉F",
        "A의 여집합도 반드시 F에 속함"
      ],
      "answerIndex": 0,
      "why": "filter의 upward closure 공리이다."
    },
    {
      "id": "def.filter.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "ultrafilter의 표준 정의는?",
      "choices": [
        "포함관계에 대해 maximal인 proper filter",
        "모든 subset의 모임",
        "minimal nonempty filter"
      ],
      "answerIndex": 0,
      "why": "더 큰 proper filter로 확장할 수 없다."
    },
    {
      "id": "def.filter.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "principal ultrafilter at x의 원소들은?",
      "choices": [
        "x를 포함하는 모든 subset",
        "x를 포함하지 않는 모든 subset",
        "{x} 하나뿐"
      ],
      "answerIndex": 0,
      "why": "점 x를 포함하는 집합들로 이루어진다."
    },
    {
      "id": "def.filter.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "무한집합 X 위 cofinite filter는?",
      "choices": [
        "여집합이 유한한 subset의 모임",
        "유한 subset의 모임",
        "singleton의 모임"
      ],
      "answerIndex": 0,
      "why": "두 cofinite 집합의 교집합은 cofinite이다."
    }
  ],
  "def.choice": [
    {
      "id": "def.choice.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "부분순서집합에서 maximal element m의 조건은?",
      "choices": [
        "m≤x이면 x=m",
        "모든 x가 m 이하",
        "모든 x와 비교 불가능"
      ],
      "answerIndex": 0,
      "why": "m보다 엄격히 큰 원소가 없다는 뜻이다."
    },
    {
      "id": "def.choice.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "부분순서집합에서 greatest element g의 조건은?",
      "choices": [
        "모든 x에 대해 x≤g",
        "g보다 큰 원소가 없음만",
        "모든 x에 대해 g≤x"
      ],
      "answerIndex": 0,
      "why": "greatest는 모든 원소와 비교되는 가장 큰 원소이다."
    },
    {
      "id": "def.choice.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "chain의 정의는?",
      "choices": [
        "모든 두 원소가 비교 가능한 부분집합",
        "모든 두 원소가 비교 불가능한 집합",
        "maximal element 하나"
      ],
      "answerIndex": 0,
      "why": "유도된 순서가 total order이다."
    },
    {
      "id": "def.choice.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "well-order의 정의는?",
      "choices": [
        "모든 비어 있지 않은 부분집합이 최소원소를 갖는 전순서",
        "최소원소가 전체에만 존재하는 부분순서",
        "모든 부분집합이 최대원소를 갖는 순서"
      ],
      "answerIndex": 0,
      "why": "모든 nonempty subset에 최소원소가 필요하다."
    },
    {
      "id": "def.choice.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "비어 있지 않은 poset에 적용하는 Zorn lemma의 표준 가정은?",
      "choices": [
        "모든 chain이 poset 안에서 upper bound를 가짐",
        "모든 subset이 greatest element를 가짐",
        "poset이 finite임"
      ],
      "answerIndex": 0,
      "why": "그 가정으로 maximal element의 존재를 얻는다."
    }
  ],
  "def.module": [
    {
      "id": "def.module.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "left R-module P가 projective라는 정의적 lifting property는?",
      "choices": [
        "모든 surjection M→N과 P→N에 대해 P→M lift가 존재",
        "모든 injection M→N에 대해 P→M이 유일",
        "P가 항상 free"
      ],
      "answerIndex": 0,
      "why": "epimorphism에 대한 lift의 존재가 핵심이다."
    },
    {
      "id": "def.module.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "left R-module I가 injective라는 extension property는?",
      "choices": [
        "모든 injection A→B와 A→I에 대해 B→I extension이 존재",
        "모든 B→I가 단사",
        "I가 항상 finite free"
      ],
      "answerIndex": 0,
      "why": "monomorphism을 따라 사상을 확장한다."
    },
    {
      "id": "def.module.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "free R-module의 defining property는?",
      "choices": [
        "basis를 가지며 각 원소가 유일한 유한 R-linear combination으로 표현됨",
        "모든 원소가 torsion",
        "모든 부분모듈이 단순"
      ],
      "answerIndex": 0,
      "why": "자유기저의 존재가 정의이다."
    },
    {
      "id": "def.module.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "R-module M의 direct summand N이란?",
      "choices": [
        "M=N⊕N'인 부분모듈 N'이 존재하는 N",
        "항상 maximal submodule",
        "M의 모든 subset"
      ],
      "answerIndex": 0,
      "why": "보충 부분모듈이 존재해야 한다."
    },
    {
      "id": "def.module.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "R-module의 generating set S란?",
      "choices": [
        "S의 유한 R-linear combination으로 모든 원소를 표현할 수 있는 집합",
        "항상 linearly independent인 집합",
        "반드시 유한한 집합"
      ],
      "answerIndex": 0,
      "why": "독립성이나 유한성은 별도 조건이다."
    }
  ],
  "def.flat": [
    {
      "id": "def.flat.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "right R-module F가 flat이라는 정의는?",
      "choices": [
        "F⊗_R−가 exact functor",
        "Hom_R(F,−)가 exact라는 조건만",
        "F가 항상 simple"
      ],
      "answerIndex": 0,
      "why": "tensor functor가 short exact sequence를 보존한다."
    },
    {
      "id": "def.flat.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "projective resolution의 정의적 형태는?",
      "choices": [
        "projective module들로 이루어진 augmented exact complex",
        "injective module들로만 이루어진 arbitrary complex",
        "미분이 모두 identity인 complex"
      ],
      "answerIndex": 0,
      "why": "대상으로 가는 projective complex가 exact이다."
    },
    {
      "id": "def.flat.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "module M의 projective dimension이 ≤n이라는 뜻은?",
      "choices": [
        "길이 n 이하의 projective resolution이 존재",
        "M의 underlying set 크기가 n 이하",
        "M이 n개 생성원을 갖음"
      ],
      "answerIndex": 0,
      "why": "resolution의 최소 가능 길이를 측정한다."
    },
    {
      "id": "def.flat.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Tor_i^R(M,N)는 무엇의 derived functor인가?",
      "choices": [
        "tensor product의 left derived functor",
        "Hom의 right derived functor",
        "direct sum의 정의 그 자체"
      ],
      "answerIndex": 0,
      "why": "projective resolution에 tensor를 적용한 homology이다."
    },
    {
      "id": "def.flat.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Ext_R^i(M,N)의 표준 해석은?",
      "choices": [
        "Hom_R의 derived functor",
        "tensor의 zeroth homology만",
        "두 module의 intersection"
      ],
      "answerIndex": 0,
      "why": "첫 변수 projective 또는 둘째 변수 injective resolution을 사용할 수 있다."
    }
  ],
  "def.noetherian": [
    {
      "id": "def.noetherian.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "left Noetherian ring의 표준 정의는?",
      "choices": [
        "left ideals의 ascending chain condition",
        "left ideals의 descending chain condition",
        "모든 left ideal이 simple"
      ],
      "answerIndex": 0,
      "why": "증가하는 left ideal 사슬이 안정화한다."
    },
    {
      "id": "def.noetherian.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Artinian module의 정의는?",
      "choices": [
        "submodule의 descending chain condition",
        "submodule의 ascending chain condition만",
        "module이 반드시 field"
      ],
      "answerIndex": 0,
      "why": "감소하는 사슬이 안정화한다."
    },
    {
      "id": "def.noetherian.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Noetherian module의 동치 정의 중 하나는?",
      "choices": [
        "모든 submodule이 finitely generated",
        "모든 submodule이 free",
        "모든 submodule이 finite set"
      ],
      "answerIndex": 0,
      "why": "ACC와 유한 생성 조건이 동치이다."
    },
    {
      "id": "def.noetherian.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "모듈 \\(M\\)이 단순 모듈이라는 것은 무슨 뜻인가?",
      "choices": [
        "\\(M\\ne 0\\)이고 부분모듈은 \\(0\\)과 \\(M\\)뿐이다",
        "모든 원소가 0이다",
        "모든 부분모듈이 0이 아닌 두 부분모듈의 직합으로 분해된다"
      ],
      "answerIndex": 0,
      "why": "단순 모듈은 영모듈이 아니며, 영모듈을 제외한 진부분모듈이 없다."
    },
    {
      "id": "def.noetherian.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "모듈 \\(M\\)의 부분모듈 사슬이 조성열(composition series)이 되려면 어떤 조건을 만족해야 하는가?",
      "choices": [
        "\\(0\\)에서 \\(M\\)까지의 유한한 사슬로, 각 포함 관계가 엄격하고 연속한 두 항의 몫이 모두 단순 모듈이다",
        "연속한 두 항의 몫이 모두 영모듈이다",
        "무한 사슬이면 충분하다"
      ],
      "answerIndex": 0,
      "why": "각 단계에서 연속한 두 항의 몫이 단순 모듈이어야 한다. 따라서 두 항 사이에 다른 부분모듈을 끼워 넣을 수 없다."
    }
  ],
  "def.transcendence": [
    {
      "id": "def.transcendence.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "field extension L/K에서 α가 algebraic이라는 뜻은?",
      "choices": [
        "0이 아닌 K[x] 다항식의 근",
        "항상 K에 속함",
        "L의 모든 원소가 rational"
      ],
      "answerIndex": 0,
      "why": "유한 차수 다항식 관계가 존재한다."
    },
    {
      "id": "def.transcendence.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "subset S⊂L이 K 위 algebraically independent라는 조건은?",
      "choices": [
        "서로 다른 유한 원소들에 대한 nonzero K-다항식 관계가 없음",
        "K-linear independence만",
        "모든 원소가 algebraic"
      ],
      "answerIndex": 0,
      "why": "모든 유한 부분집합에서 다항식 관계를 배제한다."
    },
    {
      "id": "def.transcendence.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "transcendence basis B의 정의적 조건은?",
      "choices": [
        "K 위 algebraically independent이고 L/K(B)가 algebraic",
        "B가 L의 K-vector-space basis",
        "B의 모든 원소가 algebraic"
      ],
      "answerIndex": 0,
      "why": "초월적인 부분을 최대한 분리한다."
    },
    {
      "id": "def.transcendence.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "trdeg_K L은 무엇인가?",
      "choices": [
        "transcendence basis의 cardinality",
        "[L:K] 항상",
        "L의 prime subfield 크기"
      ],
      "answerIndex": 0,
      "why": "모든 transcendence basis의 크기가 같다."
    },
    {
      "id": "def.transcendence.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "purely transcendental extension의 뜻은?",
      "choices": [
        "algebraically independent set B에 대해 L=K(B)",
        "모든 원소가 algebraic",
        "normal extension과 같은 말"
      ],
      "answerIndex": 0,
      "why": "독립적인 indeterminates의 rational function field이다."
    }
  ],
  "def.solvable": [
    {
      "id": "def.solvable.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "solvable group의 derived-series 정의는?",
      "choices": [
        "유한 단계에서 derived series가 자명군에 도달",
        "모든 원소가 유한 위수",
        "군이 반드시 abelian"
      ],
      "answerIndex": 0,
      "why": "commutator subgroup을 반복한다."
    },
    {
      "id": "def.solvable.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "nilpotent group의 lower central series 조건은?",
      "choices": [
        "유한 단계에서 자명군에 도달",
        "첫 derived subgroup이 항상 전체",
        "군의 위수가 소수"
      ],
      "answerIndex": 0,
      "why": "γ_{i+1}=[G,γ_i]를 반복한다."
    },
    {
      "id": "def.solvable.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "subnormal subgroup H의 정의는?",
      "choices": [
        "H에서 G까지 각 단계가 다음 군에서 normal인 유한 사슬이 존재",
        "H가 모든 subgroup에 포함",
        "H가 반드시 characteristic"
      ],
      "answerIndex": 0,
      "why": "normality를 여러 단계 연결한다."
    },
    {
      "id": "def.solvable.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "characteristic subgroup H의 정의는?",
      "choices": [
        "G의 모든 automorphism 아래 불변",
        "inner automorphism에서만 불변이면 충분",
        "모든 endomorphism 아래 불변해야만 함"
      ],
      "answerIndex": 0,
      "why": "automorphism에 대한 불변성이 정의이다."
    },
    {
      "id": "def.solvable.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "perfect group의 정의는?",
      "choices": [
        "[G,G]=G",
        "[G,G]={e}",
        "G가 반드시 유한"
      ],
      "answerIndex": 0,
      "why": "derived subgroup이 군 전체이다."
    }
  ],
  "def.lie-alg": [
    {
      "id": "def.lie-alg.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lie algebra bracket의 기본 공리는?",
      "choices": [
        "bilinear, alternating, Jacobi identity",
        "associative multiplication과 unit",
        "commutative multiplication만"
      ],
      "answerIndex": 0,
      "why": "Lie bracket은 결합법칙 대신 Jacobi identity를 만족한다."
    },
    {
      "id": "def.lie-alg.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lie algebra ideal I의 조건은?",
      "choices": [
        "[g,I]⊂I",
        "[I,I]=0만",
        "I가 vector subspace가 아님"
      ],
      "answerIndex": 0,
      "why": "전체 Lie algebra와의 bracket에 대해 닫혀 있다."
    },
    {
      "id": "def.lie-alg.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lie algebra representation의 정의는?",
      "choices": [
        "Lie algebra homomorphism g→gl(V)",
        "arbitrary set map g→V",
        "반드시 injective인 map"
      ],
      "answerIndex": 0,
      "why": "bracket을 commutator로 보존한다."
    },
    {
      "id": "def.lie-alg.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "derivation D of Lie algebra의 조건은?",
      "choices": [
        "D[x,y]=[Dx,y]+[x,Dy]",
        "D[x,y]=[Dx,Dy]",
        "D[x,y]=0 항상"
      ],
      "answerIndex": 0,
      "why": "Leibniz rule의 Lie algebra 형태이다."
    },
    {
      "id": "def.lie-alg.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lie algebra center의 정의는?",
      "choices": [
        "모든 y에 대해 [x,y]=0인 x들의 집합",
        "[x,x]=0인 x만",
        "모든 bracket의 span"
      ],
      "answerIndex": 0,
      "why": "모든 원소와 bracket이 0이다."
    }
  ],
  "def.hardy": [
    {
      "id": "def.hardy.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "upper half-plane의 analytic Hardy H^p (0<p<∞) 조건은?",
      "choices": [
        "sup_{y>0}∫_R |f(x+iy)|^p dx<∞",
        "한 점에서 f가 bounded",
        "f가 polynomial"
      ],
      "answerIndex": 0,
      "why": "수평선의 L^p 크기가 균일하게 유계이다."
    },
    {
      "id": "def.hardy.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "unit disk Hardy H²의 radial mean 조건은?",
      "choices": [
        "sup_{0<r<1}(1/2π)∫|f(re^{iθ})|²dθ<∞",
        "f의 모든 Taylor 계수가 양수",
        "f가 boundary에서 0"
      ],
      "answerIndex": 0,
      "why": "반지름에 대한 quadratic mean의 균일 상계이다."
    },
    {
      "id": "def.hardy.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "BMO 함수의 표준 평균진동 seminorm은?",
      "choices": [
        "sup_Q (1/|Q|)∫_Q |f−f_Q|",
        "sup_Q ∫_Q |f|²",
        "∫_R |f|"
      ],
      "answerIndex": 0,
      "why": "모든 cube의 평균으로부터 평균 편차를 측정한다."
    },
    {
      "id": "def.hardy.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "BMO 정의에서 f_Q는 무엇인가?",
      "choices": [
        "Q 위 f의 평균",
        "Q에서 f의 최대",
        "Q의 중심에서의 값"
      ],
      "answerIndex": 0,
      "why": "f_Q=|Q|⁻¹∫_Q f이다."
    },
    {
      "id": "def.hardy.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Rⁿ의 real Hardy H¹ atom의 표준 조건은?",
      "choices": [
        "한 cube에 지지, ∫a=0, ‖a‖∞≤1/|Q|",
        "항상 양의 함수, ∫a=1",
        "전공간에서 상수"
      ],
      "answerIndex": 0,
      "why": "cancellation과 크기 및 지지 조건이 핵심이다."
    }
  ],
  "def.weight": [
    {
      "id": "def.weight.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "1<p<∞에서 Muckenhoupt A_p weight의 조건은?",
      "choices": [
        "sup_Q (avg_Q w)(avg_Q w^(−1/(p−1)))^(p−1)<∞",
        "∫w=1만",
        "w가 항상 constant"
      ],
      "answerIndex": 0,
      "why": "두 reciprocal 평균의 곱을 균일하게 제어한다."
    },
    {
      "id": "def.weight.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "A₁ weight의 표준 maximal-function 정의는?",
      "choices": [
        "Mw≤Cw a.e.인 C 존재",
        "Mw=0 a.e.",
        "w≤0"
      ],
      "answerIndex": 0,
      "why": "w의 평균이 점별 weight로 제어된다."
    },
    {
      "id": "def.weight.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "weighted L^p(w)의 norm (p≥1)은?",
      "choices": [
        "(∫|f|^p w)^(1/p)",
        "∫|f|w^p",
        "sup w만"
      ],
      "answerIndex": 0,
      "why": "측도 w dx에 대한 L^p norm이다."
    },
    {
      "id": "def.weight.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "doubling measure의 정의적 조건은?",
      "choices": [
        "μ(B(x,2r))≤Cμ(B(x,r))인 균일 C 존재",
        "모든 공의 측도가 동일",
        "반지름에 무관하게 0"
      ],
      "answerIndex": 0,
      "why": "반지름 두 배에서의 측도 증가를 제어한다."
    },
    {
      "id": "def.weight.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "weight w의 local integrability는 무엇인가?",
      "choices": [
        "모든 compact subset에서 ∫|w|가 유한",
        "전체공간에서 반드시 ∫w=1",
        "항상 bounded"
      ],
      "answerIndex": 0,
      "why": "국소 적분가능성은 전역 적분가능성보다 약하다."
    }
  ],
  "def.conservation": [
    {
      "id": "def.conservation.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "scalar conservation law의 표준 형태는?",
      "choices": [
        "u_t+div F(u)=0",
        "u_t=Δu만",
        "u=F(u)만"
      ],
      "answerIndex": 0,
      "why": "flux의 divergence와 시간 변화의 합이 0이다."
    },
    {
      "id": "def.conservation.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "conservation law의 weak solution에서 요구되는 것은?",
      "choices": [
        "compactly supported smooth test function에 대한 적분 항등식",
        "모든 곳에서 고전미분 가능",
        "모든 값이 0"
      ],
      "answerIndex": 0,
      "why": "미분을 시험함수로 옮긴다."
    },
    {
      "id": "def.conservation.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "1차원 보존법칙의 jump discontinuity에 대한 Rankine–Hugoniot 조건은?",
      "choices": [
        "s(u_R−u_L)=F(u_R)−F(u_L)",
        "s=u_R+u_L 항상",
        "u_L=u_R만"
      ],
      "answerIndex": 0,
      "why": "jump를 가로지르는 flux balance이다."
    },
    {
      "id": "def.conservation.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "scalar entropy pair (η,q)의 정의적 미분 관계는?",
      "choices": [
        "q'=η'F'",
        "q'=η+F",
        "q=η'만"
      ],
      "answerIndex": 0,
      "why": "매끄러운 해에서 entropy conservation을 준다."
    },
    {
      "id": "def.conservation.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "scalar convex entropy inequality의 distributional 형태는?",
      "choices": [
        "∂_tη(u)+∂_x q(u)≤0",
        "항상 ≥1",
        "η(u)=0"
      ],
      "answerIndex": 0,
      "why": "admissible weak solution을 선택하는 조건이다."
    }
  ],
  "def.contact": [
    {
      "id": "def.contact.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "(2n+1)-manifold의 contact form α가 만족하는 조건은?",
      "choices": [
        "α∧(dα)^n이 nowhere zero",
        "dα=0만",
        "α가 exact"
      ],
      "answerIndex": 0,
      "why": "contact distribution의 최대 nonintegrability 조건이다."
    },
    {
      "id": "def.contact.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "cooriented contact distribution의 정의는?",
      "choices": [
        "ker α인 hyperplane field, α는 contact form",
        "모든 tangent space 전체",
        "0-dimensional field"
      ],
      "answerIndex": 0,
      "why": "α의 kernel은 codimension one이다."
    },
    {
      "id": "def.contact.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "contact form의 Reeb vector field R 조건은?",
      "choices": [
        "α(R)=1, i_R dα=0",
        "α(R)=0, i_R dα=α",
        "R=0"
      ],
      "answerIndex": 0,
      "why": "contact form이 유일한 Reeb field를 정한다."
    },
    {
      "id": "def.contact.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "contactomorphism의 기본 조건은?",
      "choices": [
        "contact distribution을 보존",
        "모든 contact form 자체를 반드시 보존",
        "Riemannian metric을 반드시 보존"
      ],
      "answerIndex": 0,
      "why": "coorientation을 보존하면 α의 positive multiple을 pullback한다."
    },
    {
      "id": "def.contact.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Legendrian submanifold of contact (2n+1)-manifold의 정의는?",
      "choices": [
        "n차원이며 tangent space가 contact distribution에 포함",
        "2n차원 hypersurface 아무거나",
        "모든 1차원 curve"
      ],
      "answerIndex": 0,
      "why": "maximal integral submanifold of contact distribution이다."
    }
  ],
  "def.almost-complex": [
    {
      "id": "def.almost-complex.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "almost complex structure J의 점별 조건은?",
      "choices": [
        "J²=−Id",
        "J²=Id",
        "J=0"
      ],
      "answerIndex": 0,
      "why": "tangent bundle 위 복소수 i의 작용이다."
    },
    {
      "id": "def.almost-complex.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "ω-compatible J의 metric 조건은?",
      "choices": [
        "g(v,w)=ω(v,Jw)가 symmetric positive definite",
        "ω(v,Jv)=0 항상",
        "J가 모든 tangent vector를 고정"
      ],
      "answerIndex": 0,
      "why": "호환성은 symplectic form과 positive metric을 연결한다."
    },
    {
      "id": "def.almost-complex.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "integrable almost complex structure란?",
      "choices": [
        "complex atlas에서 유도되는 J",
        "모든 smooth J",
        "J=Id인 구조"
      ],
      "answerIndex": 0,
      "why": "holomorphic coordinate charts가 존재한다."
    },
    {
      "id": "def.almost-complex.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Kähler manifold의 표준 정의 중 하나는?",
      "choices": [
        "Hermitian manifold의 fundamental 2-form이 closed",
        "모든 complex manifold",
        "모든 Riemannian manifold"
      ],
      "answerIndex": 0,
      "why": "complex, metric, symplectic 구조가 호환된다."
    },
    {
      "id": "def.almost-complex.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "complex manifold의 holomorphic tangent bundle T^{1,0}은 J의 complexification에서?",
      "choices": [
        "+i eigensubbundle",
        "−1 eigensubbundle",
        "kernel J"
      ],
      "answerIndex": 0,
      "why": "complexified tangent bundle의 type decomposition이다."
    }
  ],
  "def.lagrangian": [
    {
      "id": "def.lagrangian.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "symplectic vector space의 isotropic subspace W의 정의는?",
      "choices": [
        "ω|_{W×W}=0",
        "ω|_W가 nondegenerate",
        "W가 전체 공간"
      ],
      "answerIndex": 0,
      "why": "모든 두 W 원소의 symplectic pairing이 0이다."
    },
    {
      "id": "def.lagrangian.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "coisotropic subspace W의 조건은?",
      "choices": [
        "W^ω⊂W",
        "W⊂W^ω만",
        "W^ω=0 반드시"
      ],
      "answerIndex": 0,
      "why": "symplectic orthogonal을 포함한다."
    },
    {
      "id": "def.lagrangian.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "symplectic subspace W란?",
      "choices": [
        "ω의 W 제한이 nondegenerate",
        "ω의 W 제한이 0",
        "W가 반드시 1차원"
      ],
      "answerIndex": 0,
      "why": "제한된 skew form이 symplectic이다."
    },
    {
      "id": "def.lagrangian.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lagrangian subspace의 표준 특징은?",
      "choices": [
        "W=W^ω",
        "W∩W^ω=0만",
        "W^ω=전체 공간"
      ],
      "answerIndex": 0,
      "why": "maximal isotropic이며 절반 차원이다."
    },
    {
      "id": "def.lagrangian.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "symplectic orthogonal W^ω의 정의는?",
      "choices": [
        "모든 w∈W에 대해 ω(v,w)=0인 v들의 집합",
        "W의 집합론적 여집합",
        "Euclidean orthogonal과 항상 동일"
      ],
      "answerIndex": 0,
      "why": "ω를 이용해 orthogonality를 정의한다."
    }
  ],
  "def.pseudoconvex": [
    {
      "id": "def.pseudoconvex.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Cⁿ domain의 pseudoconvexity를 나타내는 표준 조건은?",
      "choices": [
        "continuous plurisubharmonic exhaustion의 존재",
        "Euclidean convexity와 항상 동치",
        "domain이 유계인 조건만"
      ],
      "answerIndex": 0,
      "why": "plurisubharmonic exhaustion characterization이다."
    },
    {
      "id": "def.pseudoconvex.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "C² smooth real function ρ가 plurisubharmonic이라는 조건은?",
      "choices": [
        "complex Hessian (∂²ρ/∂z_j∂bar z_k)이 positive semidefinite",
        "real Hessian이 negative definite",
        "ρ가 반드시 holomorphic"
      ],
      "answerIndex": 0,
      "why": "Levi form의 nonnegativity이다."
    },
    {
      "id": "def.pseudoconvex.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "domain Ω의 exhaustion function의 핵심 조건은?",
      "choices": [
        "모든 유한 sublevel set이 Ω에서 상대 compact",
        "항상 constant",
        "모든 boundary point에서 0만"
      ],
      "answerIndex": 0,
      "why": "경계 또는 무한대로 접근할 때 값이 충분히 커진다."
    },
    {
      "id": "def.pseudoconvex.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "smooth domain ρ<0의 boundary에서 complex tangent vector v의 조건은?",
      "choices": [
        "Σ ρ_{z_j}v_j=0",
        "v=0만",
        "Σv_j=1"
      ],
      "answerIndex": 0,
      "why": "complex differential의 kernel이다."
    },
    {
      "id": "def.pseudoconvex.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "strictly pseudoconvex smooth domain의 boundary Levi form은?",
      "choices": [
        "nonzero complex tangent vector 위 positive definite",
        "negative definite",
        "항상 0"
      ],
      "answerIndex": 0,
      "why": "defining function을 ρ<0으로 택한다."
    }
  ],
  "def.heegaard": [
    {
      "id": "def.heegaard.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "closed orientable 3-manifold의 Heegaard splitting이란?",
      "choices": [
        "두 handlebody를 공통 boundary를 따라 붙인 표현",
        "두 4-ball의 disjoint union",
        "임의 두 knot의 합"
      ],
      "answerIndex": 0,
      "why": "공통 경계가 Heegaard surface이다."
    },
    {
      "id": "def.heegaard.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "genus g handlebody의 표준 정의는?",
      "choices": [
        "3-ball에 g개의 1-handle을 붙인 3-manifold",
        "g개의 3-sphere 합집합",
        "closed genus g surface 자체"
      ],
      "answerIndex": 0,
      "why": "regular neighborhood of a connected graph with rank g이다."
    },
    {
      "id": "def.heegaard.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "compressing disk D for boundary surface의 조건은?",
      "choices": [
        "properly embedded disk이고 ∂D가 surface에서 essential",
        "∂D가 반드시 nullhomotopic in surface",
        "D가 전체 surface와 같음"
      ],
      "answerIndex": 0,
      "why": "경계에서 essential인 loop를 내부 disk가 채운다."
    },
    {
      "id": "def.heegaard.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Heegaard genus의 정의는?",
      "choices": [
        "모든 Heegaard splitting surface genus의 최솟값",
        "모든 splitting genus의 합",
        "특정 diagram의 crossing 수"
      ],
      "answerIndex": 0,
      "why": "manifold invariant로 최소화한다."
    },
    {
      "id": "def.heegaard.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "genus g Heegaard diagram의 기본 데이터는?",
      "choices": [
        "공통 surface와 각 handlebody의 disk boundary curve systems",
        "한 개의 knot만",
        "manifold의 metric만"
      ],
      "answerIndex": 0,
      "why": "양쪽 compressing disks의 경계를 기록한다."
    }
  ],
  "def.incompressible": [
    {
      "id": "def.incompressible.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "two-sided embedded surface의 compressibility를 나타내는 조건은?",
      "choices": [
        "surface에서 essential인 경계를 가진 compressing disk가 존재",
        "surface가 closed라는 사실만",
        "surface가 orientable이라는 사실만"
      ],
      "answerIndex": 0,
      "why": "disk interior는 surface와 만나지 않는다."
    },
    {
      "id": "def.incompressible.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "π₁-injective surface의 정의는?",
      "choices": [
        "포함이 유도하는 fundamental group homomorphism이 injective",
        "항상 surjective",
        "항상 zero map"
      ],
      "answerIndex": 0,
      "why": "surface의 비자명 loop가 ambient에서 사라지지 않는다."
    },
    {
      "id": "def.incompressible.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "boundary-parallel properly embedded surface란?",
      "choices": [
        "ambient boundary의 일부와 product region을 cobound함",
        "경계와 항상 disjoint이므로 parallel",
        "surface가 sphere인 경우만"
      ],
      "answerIndex": 0,
      "why": "surface×[0,1] 형태의 영역을 경계와 사이에 갖는다."
    },
    {
      "id": "def.incompressible.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "irreducible 3-manifold의 정의는?",
      "choices": [
        "모든 embedded 2-sphere가 embedded 3-ball을 bound",
        "모든 embedded torus가 solid torus를 bound",
        "π₁이 반드시 자명"
      ],
      "answerIndex": 0,
      "why": "sphere의 bounding 조건이다."
    },
    {
      "id": "def.incompressible.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "essential simple closed curve on a closed surface란?",
      "choices": [
        "surface에서 nullhomotopic이 아닌 embedded circle",
        "아무 점에 있는 constant loop",
        "항상 separating curve"
      ],
      "answerIndex": 0,
      "why": "disk를 bound하는 loop를 제외한다."
    }
  ],
  "def.hyperbolic": [
    {
      "id": "def.hyperbolic.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "n≥2일 때 쌍곡공간 Hⁿ을 리만 기하학적으로 특징짓는 조건은?",
      "choices": [
        "complete simply connected sectional curvature −1 manifold",
        "곡률이 0인 모든 n차원 리만 다양체",
        "모든 콤팩트 n차원 리만 다양체"
      ],
      "answerIndex": 0,
      "why": "단면 곡률이 항상 −1인 완비 단일연결 n차원 리만 다양체는 등거리 사상을 제외하면 유일하다."
    },
    {
      "id": "def.hyperbolic.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "쌍곡 n차원 다양체를 정의하는 계량의 조건은?",
      "choices": [
        "국소적으로 Hⁿ과 isometric",
        "유클리드 공간과 전역적으로 등거리",
        "항상 콤팩트"
      ],
      "answerIndex": 0,
      "why": "각 점은 Hⁿ의 열린 부분집합과 등거리인 근방을 갖는다."
    },
    {
      "id": "def.hyperbolic.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "n≥2일 때 연결된 완비 쌍곡 n차원 다양체의 보편 피복에 원래 계량을 끌어오면 어느 공간과 등거리인가?",
      "choices": [
        "Hⁿ",
        "표준 구면 Sⁿ",
        "유클리드 공간 ℝⁿ"
      ],
      "answerIndex": 0,
      "why": "보편 피복은 완비이고 단일연결이며 단면 곡률이 항상 −1이므로 Hⁿ과 등거리이다."
    },
    {
      "id": "def.hyperbolic.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "discrete group action의 properly discontinuous 조건의 표준 형태는?",
      "choices": [
        "각 compact K에서 gK∩K≠∅인 g가 유한",
        "모든 g가 모든 점을 고정",
        "모든 orbit가 dense"
      ],
      "answerIndex": 0,
      "why": "compact set에서 겹치는 translate가 유한하다."
    },
    {
      "id": "def.hyperbolic.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "closed hyperbolic manifold에서 closed geodesic의 정의는?",
      "choices": [
        "양의 주기를 가진 비상수 geodesic",
        "모든 closed curve",
        "항상 contractible curve"
      ],
      "answerIndex": 0,
      "why": "geodesic 방정식과 periodicity를 만족한다."
    }
  ],
  "def.pl": [
    {
      "id": "def.pl.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "abstract simplicial complex의 defining closure condition은?",
      "choices": [
        "simplex의 모든 nonempty face도 complex에 포함",
        "모든 subset이 simplex",
        "모든 simplex가 같은 dimension"
      ],
      "answerIndex": 0,
      "why": "face 아래 닫혀 있다."
    },
    {
      "id": "def.pl.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "simplicial map의 정의적 조건은?",
      "choices": [
        "vertex map이 각 simplex의 vertex set을 target simplex로 보냄",
        "모든 simplex에서 반드시 injective",
        "arbitrary continuous map만"
      ],
      "answerIndex": 0,
      "why": "vertex images가 simplex를 이루어야 한다."
    },
    {
      "id": "def.pl.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "piecewise linear map의 표준 조건은?",
      "choices": [
        "적절한 triangulation에서 각 simplex 위 affine linear",
        "전공간에서 반드시 한 linear map",
        "모든 곳에서 differentiable"
      ],
      "answerIndex": 0,
      "why": "subdivision을 허용한 simplex별 선형성이다."
    },
    {
      "id": "def.pl.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "PL homeomorphism의 조건은?",
      "choices": [
        "map과 inverse가 piecewise linear인 homeomorphism",
        "모든 continuous bijection",
        "항상 smooth diffeomorphism"
      ],
      "answerIndex": 0,
      "why": "PL category의 isomorphism이다."
    },
    {
      "id": "def.pl.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "triangulation of topological space X란?",
      "choices": [
        "어떤 simplicial complex의 realization에서 X로의 homeomorphism",
        "X의 모든 점의 순서만",
        "반드시 X를 한 simplex로 표현"
      ],
      "answerIndex": 0,
      "why": "simplicial structure를 공간에 부여한다."
    }
  ],
  "def.handle": [
    {
      "id": "def.handle.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "n-manifold의 index k handle의 모델은?",
      "choices": [
        "D^k×D^(n−k)",
        "S^k×S^(n−k)",
        "D^n×D^k"
      ],
      "answerIndex": 0,
      "why": "두 disk의 곱이다."
    },
    {
      "id": "def.handle.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "index k handle의 attaching region은?",
      "choices": [
        "∂D^k×D^(n−k)",
        "D^k×∂D^(n−k)만",
        "전체 handle의 interior"
      ],
      "answerIndex": 0,
      "why": "core disk의 boundary 방향으로 붙인다."
    },
    {
      "id": "def.handle.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "index k handle의 core는?",
      "choices": [
        "D^k×{0}",
        "{0}×D^(n−k)",
        "∂D^k×∂D^(n−k)"
      ],
      "answerIndex": 0,
      "why": "handle index가 core 차원이다."
    },
    {
      "id": "def.handle.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "index k handle의 cocore는?",
      "choices": [
        "{0}×D^(n−k)",
        "D^k×{0}",
        "전체 boundary"
      ],
      "answerIndex": 0,
      "why": "core와 complementary dimension이다."
    },
    {
      "id": "def.handle.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "고윳값을 중복도만큼 셀 때 비퇴화 임계점의 모스 지수는 어떻게 정의하는가?",
      "choices": [
        "Hessian의 negative eigenvalue 수",
        "헤세 행렬의 양의 고윳값 개수",
        "임계값 자체"
      ],
      "answerIndex": 0,
      "why": "모스 지수는 헤세 행렬이 음의 정부호가 되는 부분공간의 최대 차원이다."
    }
  ],
  "def.hecke": [
    {
      "id": "def.hecke.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "normalized Hecke eigenform의 의미는?",
      "choices": [
        "Hecke operators의 공통 eigenform이며 첫 Fourier 계수가 1",
        "모든 Fourier 계수가 1",
        "constant modular form만"
      ],
      "answerIndex": 0,
      "why": "eigenvector 조건과 정규화를 함께 요구한다."
    },
    {
      "id": "def.hecke.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "weight k level 1의 표준 normalized Hecke operator T_n에 대해 f=Σa_j q^j일 때 T_n f의 양의 차수 m번째 coefficient b_m은?",
      "choices": [
        "b_m=Σ_{d|gcd(m,n)} d^(k−1)a_(mn/d²)",
        "b_m=a_m+n",
        "b_m=na_m 항상"
      ],
      "answerIndex": 0,
      "why": "positive index coefficients의 표준 normalized T_n 공식이다."
    },
    {
      "id": "def.hecke.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "modular form의 Hecke eigenvalue란?",
      "choices": [
        "T_n f=λ_n f에서 λ_n",
        "f의 weight k 자체",
        "모든 f의 constant term"
      ],
      "answerIndex": 0,
      "why": "eigenform에 대한 연산자 고유값이다."
    },
    {
      "id": "def.hecke.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "weight k level 1 normalized cuspidal eigenform f=Σa_n q^n에서 a_n과 T_n eigenvalue는?",
      "choices": [
        "같다",
        "항상 부호가 반대",
        "a_n=0 항상"
      ],
      "answerIndex": 0,
      "why": "T_n f의 q¹ coefficient가 a_n이고 a₁=1이다."
    },
    {
      "id": "def.hecke.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Hecke operators가 서로 commute한다는 의미는?",
      "choices": [
        "T_m T_n=T_n T_m",
        "T_m+T_n=0",
        "T_m=T_n 항상"
      ],
      "answerIndex": 0,
      "why": "연산 합성 순서에 무관하다."
    }
  ],
  "def.alt-group": [
    {
      "id": "def.alt-group.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "alternating group A_n의 정의는?",
      "choices": [
        "S_n의 even permutations 전체",
        "odd permutations 전체",
        "모든 n-cycle 전체"
      ],
      "answerIndex": 0,
      "why": "sign homomorphism의 kernel이다."
    },
    {
      "id": "def.alt-group.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "permutation의 sign이 +1이라는 조건은?",
      "choices": [
        "짝수 개 transposition의 곱으로 표현됨",
        "fixed point가 짝수 개임",
        "cycle 수가 항상 짝수"
      ],
      "answerIndex": 0,
      "why": "transposition decomposition의 parity는 잘 정의된다."
    },
    {
      "id": "def.alt-group.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "cycle type의 정의는?",
      "choices": [
        "disjoint cycle decomposition의 cycle 길이들의 partition",
        "permutation의 고유값만",
        "fixed point 하나의 값"
      ],
      "answerIndex": 0,
      "why": "순서에 무관한 cycle 길이 자료이다."
    },
    {
      "id": "def.alt-group.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "conjugacy in S_n의 표준 판정조건은?",
      "choices": [
        "같은 cycle type",
        "같은 sign이면 충분",
        "같은 위수이면 충분"
      ],
      "answerIndex": 0,
      "why": "conjugation은 cycle의 라벨을 바꾼다."
    },
    {
      "id": "def.alt-group.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "simple group의 정의는?",
      "choices": [
        "nontrivial group이고 nontrivial proper normal subgroup이 없음",
        "모든 subgroup이 자명",
        "모든 원소가 prime order"
      ],
      "answerIndex": 0,
      "why": "normal subgroup의 부재가 핵심이다."
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "hr/11": [
    "def.filter"
  ],
  "jech/7": [
    "def.filter"
  ],
  "chang-keisler/4": [
    "def.filter"
  ],
  "hr/8": [
    "def.choice"
  ],
  "pinter/5": [
    "def.choice"
  ],
  "halmos-nst/15": [
    "def.choice"
  ],
  "halmos-nst/16": [
    "def.choice"
  ],
  "halmos-nst/17": [
    "def.choice"
  ],
  "lam2/1": [
    "def.module"
  ],
  "af/7": [
    "def.module"
  ],
  "lam2/2": [
    "def.flat"
  ],
  "gw/1": [
    "def.noetherian"
  ],
  "mcconnell-robson/1": [
    "def.noetherian"
  ],
  "af/3": [
    "def.noetherian"
  ],
  "roman-ft/4": [
    "def.transcendence"
  ],
  "milne-ft/9": [
    "def.transcendence"
  ],
  "morandi/5": [
    "def.transcendence"
  ],
  "robinson/5": [
    "def.solvable"
  ],
  "kurzweil/6": [
    "def.solvable"
  ],
  "milne-ag/6": [
    "def.solvable"
  ],
  "springer-lag/6": [
    "def.solvable"
  ],
  "humph-lag/7": [
    "def.solvable"
  ],
  "springer-lag/4": [
    "def.lie-alg"
  ],
  "humph-lag/3": [
    "def.lie-alg"
  ],
  "milne-ag/10": [
    "def.lie-alg"
  ],
  "stein-h/3": [
    "def.hardy"
  ],
  "stein-h/4": [
    "def.hardy"
  ],
  "duo/6": [
    "def.hardy"
  ],
  "stein-h/5": [
    "def.weight"
  ],
  "duo/7": [
    "def.weight"
  ],
  "grafakos/7": [
    "def.weight"
  ],
  "evans/11": [
    "def.conservation"
  ],
  "cannas-lsg/10": [
    "def.contact"
  ],
  "cannas-lsg/11": [
    "def.contact"
  ],
  "libermann-marle/5": [
    "def.contact"
  ],
  "cannas-lsg/12": [
    "def.almost-complex"
  ],
  "cannas-lsg/13": [
    "def.almost-complex"
  ],
  "cannas-lsg/16": [
    "def.almost-complex"
  ],
  "mcduff-salamon/4": [
    "def.almost-complex"
  ],
  "cannas-lsg/3": [
    "def.lagrangian"
  ],
  "gunning/9": [
    "def.pseudoconvex"
  ],
  "range/2": [
    "def.pseudoconvex"
  ],
  "krantz/3": [
    "def.pseudoconvex"
  ],
  "hempel-3m/2": [
    "def.heegaard"
  ],
  "hempel-3m/6": [
    "def.incompressible"
  ],
  "benedetti-petronio/1": [
    "def.hyperbolic"
  ],
  "benedetti-petronio/2": [
    "def.hyperbolic"
  ],
  "ratcliffe-fhm/3": [
    "def.hyperbolic"
  ],
  "ratcliffe-fhm/8": [
    "def.hyperbolic"
  ],
  "thurston-3dgt/2": [
    "def.hyperbolic"
  ],
  "rourke-sanderson/1": [
    "def.pl"
  ],
  "rourke-sanderson/2": [
    "def.pl"
  ],
  "rourke-sanderson/6": [
    "def.handle"
  ],
  "ds/5": [
    "def.hecke"
  ],
  "wilson-fsg/2": [
    "def.alt-group"
  ],
  "dixon-mortimer/8": [
    "def.alt-group"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
