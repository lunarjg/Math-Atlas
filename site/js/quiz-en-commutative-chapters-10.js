// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca10.altman.ch06.q01": {
    "source": [
      "정수 가군의 직접계 \\(\\mathbb Z\\xrightarrow{3}\\mathbb Z\\xrightarrow{3}\\cdots\\)의 직접극한은?",
      "0번 단계의 원소 \\(a\\)를 \\(a\\)에, \\(n\\)번 단계의 원소를 \\(a/3^n\\)에 대응시키면 호환되는 단사 사상들의 합집합이 된다.",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/3]\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the direct limit of \\(\\mathbb Z\\xrightarrow{3}\\mathbb Z\\xrightarrow{3}\\cdots\\) as abelian groups?",
      "Mapping \\(a\\) at stage \\(n\\), starting at zero, to \\(a/3^n\\) gives compatible embeddings whose union is the limit.",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/3]\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(0\\)"
    ]
  },
  "ca10.altman.ch06.q02": {
    "source": [
      "방향집합으로 지표화된 가군 직접계에서 단계 \\(i\\)의 원소가 직접극한에서 0이 되는 필요충분조건은?",
      "직접극한의 동치관계에서 단계 \\(i\\)의 원소와 0이 같은 류라는 것은 어떤 공통 후속 단계 \\(j\\ge i\\)에서 상이 일치한다는 뜻이다.",
      "처음부터 0이다",
      "모든 전이사상이 단사이다",
      "어떤 \\(j\\ge i\\)에서 전이사상으로 보낸 상이 0이다",
      "모든 이전 단계에서 0이다"
    ],
    "en": [
      "In a direct system of modules indexed by a directed set, what is the necessary and sufficient condition for an element at stage \\(i\\) to be zero in the direct limit?",
      "By the equivalence relation defining the direct limit, the element at stage \\(i\\) and zero represent the same class exactly when their images agree at some stage \\(j\\ge i\\).",
      "It is initially zero",
      "All transition maps are injective",
      "Its image under the transition map to some \\(j\\ge i\\) is zero",
      "It vanishes at every earlier stage"
    ]
  },
  "ca10.altman.ch06.q03": {
    "source": [
      "\\(A\\)가 가환환이고 \\(I_n\\)이 증가하는 아이디얼 열이다. 자연스러운 몫사상으로 이루어진 직접극한으로 가는 표준 사상 \\(A\\to\\varinjlim_n A/I_n\\)의 핵을 사용해 얻는 몫 표시는?",
      "각 단계의 몫사상은 \\(A/\\bigcup_n I_n\\)으로 호환되며, 극한에서 0이 되는 원소는 정확히 합집합에 속한다.",
      "\\(A/\\bigcup_n I_n\\)",
      "\\(A/\\bigcap_n I_n\\)",
      "\\(\\bigoplus_n A/I_n\\)",
      "\\(\\prod_n A/I_n\\)"
    ],
    "en": [
      "Let \\(A\\) be a commutative ring and \\(I_n\\) an increasing sequence of ideals. Which quotient describes the direct limit under the natural quotient maps, using the kernel of the canonical map \\(A\\to\\varinjlim_n A/I_n\\)?",
      "The quotient maps to \\(A/\\bigcup_n I_n\\) are compatible, and precisely the elements in the union vanish in the limit.",
      "\\(A/\\bigcup_n I_n\\)",
      "\\(A/\\bigcap_n I_n\\)",
      "\\(\\bigoplus_n A/I_n\\)",
      "\\(\\prod_n A/I_n\\)"
    ]
  },
  "ca10.altman.ch06.q04": {
    "source": [
      "체 \\(k\\) 위에서 \\(V_n=k^n\\) (\\(n\\ge4\\))이고 전이사상은 처음 네 좌표만 보존하고 나머지를 0으로 보내는 \\(V_n\\to V_{n+1}\\)이다. 직접극한의 차원은? 답은 정수로 입력하라.",
      "처음 네 좌표는 영구히 보존되고 다른 좌표는 다음 단계에서 사라진다. 따라서 극한은 4차원이다."
    ],
    "en": [
      "Over a field \\(k\\), let \\(V_n=k^n\\) for \\(n\\ge4\\), with transition maps \\(V_n\\to V_{n+1}\\) preserving the first four coordinates and setting all others to zero. What is the dimension of the direct limit? Enter an integer.",
      "The first four coordinates survive forever, while every other coordinate vanishes at the next stage. The limit therefore has dimension four."
    ]
  },
  "ca10.altman.ch06.q05": {
    "source": [
      "고정된 \\(A\\)-가군 \\(N\\)에 대해 텐서곱 \\(N\\otimes_A-\\)는 필터된 직접극한과 교환한다.",
      "텐서곱은 왼쪽 수반함자이므로 모든 작은 쌍대극한을 보존한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a fixed \\(A\\)-module \\(N\\), the tensor product functor \\(N\\otimes_A-\\) commutes with filtered direct limits.",
      "Tensoring is a left adjoint and hence preserves all small colimits.",
      "True",
      "False"
    ]
  },
  "ca10.altman.ch06.q06": {
    "source": [
      "\\(A=k[x_1,x_2,\\ldots]\\), \\(M=A/(x_1,x_2,\\ldots)\\), \\(N_n=A/(x_1,\\ldots,x_n)\\)이라 하자. 자연사상 \\(\\varinjlim\\operatorname{Hom}_A(M,N_n)\\to\\operatorname{Hom}_A(M,\\varinjlim N_n)\\)은?",
      "각 \\(N_n\\)에서 \\(x_{n+1}\\)은 영인자가 아니므로 모든 준동형은 0이다. 극한은 \\(M\\)이고 항등사상이 존재하므로 전사가 아니다.",
      "동형",
      "단사이나 전사가 아님",
      "전사이나 단사가 아님",
      "단사도 전사도 아님"
    ],
    "en": [
      "Let \\(A=k[x_1,x_2,\\ldots]\\), \\(M=A/(x_1,x_2,\\ldots)\\), and \\(N_n=A/(x_1,\\ldots,x_n)\\). What is the natural map \\(\\varinjlim\\operatorname{Hom}_A(M,N_n)\\to\\operatorname{Hom}_A(M,\\varinjlim N_n)\\)?",
      "In each \\(N_n\\), multiplication by \\(x_{n+1}\\) is injective, so every homomorphism is zero. The limit is \\(M\\), whose identity map shows failure of surjectivity.",
      "An isomorphism",
      "Injective but not surjective",
      "Surjective but not injective",
      "Neither injective nor surjective"
    ]
  },
  "ca10.altman.ch06.q07": {
    "source": [
      "필터된 가환환 직접계 \\(A_i\\)의 극한 \\(A\\)에서 유한 표시 가군 \\(M\\)이 주어졌다. 반드시 성립하는 것은?",
      "유한 표시 행렬의 유한 개 계수를 공통 단계로 올리면 그 단계에서 정의한 여핵의 기저변화가 원래 가군이다.",
      "모든 단계에서 자유 가군으로 내려간다",
      "전이사상이 모두 단사이다",
      "유일한 단계에서만 정의된다",
      "어떤 단계의 유한 표시 가군의 기저변화이다"
    ],
    "en": [
      "Let \\(A\\) be the limit of a filtered system of commutative rings \\(A_i\\), and let \\(M\\) be a finitely presented \\(A\\)-module. Which statement must hold?",
      "The finitely many entries of a presentation matrix lift to a common stage; base change of its cokernel recovers the original module.",
      "It descends to a free module at every stage",
      "All transition maps are injective",
      "It is defined at exactly one stage",
      "It is the base change of a finitely presented module at some stage"
    ]
  },
  "ca10.altman.ch06.q08": {
    "source": [
      "\\(A_n=\\mathbb Z/2^n\\mathbb Z\\) (\\(n\\ge1\\))의 전이사상을 2배 사상으로 둔다(가군으로 취급). 극한 \\(G\\)에서 \\(8g=0\\)인 원소의 개수는? 답은 정수로 입력하라.",
      "각 단계를 \\(\\mathbb Q/\\mathbb Z\\)에 \\(a\\mapsto a/2^n\\)으로 매장한다. 합집합에서 8에 의해 소멸되는 원소는 정확히 \\(j/8\\)의 잉여류 8개이다."
    ],
    "en": [
      "Consider \\(A_n=\\mathbb Z/2^n\\mathbb Z\\) for \\(n\\ge1\\) as modules, with transition maps given by multiplication by two. How many elements of the limit \\(G\\) satisfy \\(8g=0\\)? Enter an integer.",
      "Embed each stage in \\(\\mathbb Q/\\mathbb Z\\) by \\(a\\mapsto a/2^n\\). Exactly the eight classes \\(j/8\\) in the union are killed by eight."
    ]
  },
  "ca10.altman.ch06.q09": {
    "source": [
      "\\(A_n=k[t]/(t^{2^n})\\), \\(n\\ge1\\), 전이사상은 \\(t\\mapsto t^2\\)이다. 극한 \\(A\\)에서 3번 단계의 \\(t^3\\)의 상을 \\(u\\)라 하자. \\(A\\)의 3번 단계 부분환에서 \\(u\\)의 소멸자 공간의 차원은? 답은 정수로 입력하라.",
      "전이사상은 단항식 기저를 서로 다른 짝수 지수로 보내므로 단사이다. 따라서 3번 단계에서 \\(t^3\\)을 소멸시키는 공간은 \\(t^5,t^6,t^7\\)의 생성공간이며 차원은 3이다."
    ],
    "en": [
      "Let \\(A_n=k[t]/(t^{2^n})\\), \\(n\\ge1\\), with transition maps \\(t\\mapsto t^2\\). In the limit \\(A\\), let \\(u\\) be the image of \\(t^3\\) at stage three. What is the dimension of the annihilator of \\(u\\) inside the stage-three subalgebra of \\(A\\)? Enter an integer.",
      "The transition maps are injective because basis monomials map to distinct even powers. Thus the annihilator inside stage three is spanned by \\(t^5,t^6,t^7\\), giving dimension three."
    ]
  },
  "ca10.altman.ch15.q01": {
    "source": [
      "\\(B=k[t^3,t^5]\\subset k[t]\\)에 대한 Noether 정규화 부분환은?",
      "\\(t^3\\)은 초월적이고 \\(t^5\\)는 \\(X^3-(t^3)^5\\)의 근이므로 유한 정수적 확장을 얻는다.",
      "\\(k\\)",
      "\\(k[t]\\)",
      "\\(k[t^3]\\)",
      "\\(k[t^3,t^5]\\)"
    ],
    "en": [
      "Which is a Noether normalization subring of \\(B=k[t^3,t^5]\\subset k[t]\\)?",
      "The element \\(t^3\\) is transcendental and \\(t^5\\) satisfies \\(X^3-(t^3)^5\\), giving a finite integral extension.",
      "\\(k\\)",
      "\\(k[t]\\)",
      "\\(k[t^3]\\)",
      "\\(k[t^3,t^5]\\)"
    ]
  },
  "ca10.altman.ch15.q02": {
    "source": [
      "\\(B=k[x,y]/(y^4-x^3-x)\\)를 \\(k[x]\\)-가군으로 볼 때 기저는?",
      "관계식이 \\(y\\)에 관한 4차 일계수 다항식이므로 나눗셈 알고리즘이 차수 4 미만인 유일한 나머지를 준다.",
      "\\(1,y,y^2,y^3\\)",
      "\\(1,y,y^2\\)",
      "\\(1,x,x^2,x^3\\)",
      "\\(y,y^2,y^3,y^4\\)"
    ],
    "en": [
      "Which is a basis of \\(B=k[x,y]/(y^4-x^3-x)\\) as a \\(k[x]\\)-module?",
      "The relation is monic of degree four in \\(y\\), so division gives a unique remainder of degree less than four.",
      "\\(1,y,y^2,y^3\\)",
      "\\(1,y,y^2\\)",
      "\\(1,x,x^2,x^3\\)",
      "\\(y,y^2,y^3,y^4\\)"
    ]
  },
  "ca10.altman.ch15.q03": {
    "source": [
      "\\(k[x]\\to k[x,x^{-1}]\\)에 대한 설명 중 옳은 것은?",
      "\\(x^{-1}\\) 하나가 대수 생성원이지만, 이에 대한 일계수 관계식이 있다면 분모를 제거하여 \\(1\\in(x)\\)를 얻으므로 모순이다.",
      "유한 가군 확장이다",
      "유한 생성 대수이지만 정수적이지 않다",
      "정수적이지만 유한 생성 대수가 아니다",
      "전사이다"
    ],
    "en": [
      "Which statement about \\(k[x]\\to k[x,x^{-1}]\\) is correct?",
      "The algebra is generated by \\(x^{-1}\\), but a monic equation for it would give \\(1\\in(x)\\) after clearing denominators, a contradiction.",
      "It is module-finite",
      "It is a finitely generated algebra but is not integral",
      "It is integral but not a finitely generated algebra",
      "It is surjective"
    ]
  },
  "ca10.altman.ch15.q04": {
    "source": [
      "\\(k[a,b,c]/(b^2-a,c^3-a)\\)의 Krull 차원은? 답은 정수로 입력하라.",
      "두 일계수 관계식으로 차례로 몫을 취하면 \\(k[a]\\) 위의 양의 유한 계수 자유 가군이 된다. 따라서 정수적 단사 확장이며 차원은 1이다."
    ],
    "en": [
      "What is the Krull dimension of \\(k[a,b,c]/(b^2-a,c^3-a)\\)? Enter an integer.",
      "The two successive monic quotients give a free module of positive finite rank over \\(k[a]\\). The extension is therefore integral and injective, so its dimension is one."
    ]
  },
  "ca10.altman.ch15.q05": {
    "source": [
      "체 확장 \\(K/k\\)에 대해 유한 단사 \\(k\\)-대수 사상 \\(k[z_1,\\ldots,z_d]\\to B\\)의 기저변화 \\(K[z_1,\\ldots,z_d]\\to K\\otimes_k B\\)도 유한 단사이다.",
      "유한 가군 생성원은 기저변화 후에도 생성하고 체 확장의 평탄성은 단사성을 보존한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a field extension \\(K/k\\), base change of a finite injective \\(k\\)-algebra map \\(k[z_1,\\ldots,z_d]\\to B\\) to \\(K[z_1,\\ldots,z_d]\\to K\\otimes_k B\\) remains finite and injective.",
      "Finite module generators remain generators after base change, and flatness of the field extension preserves injectivity.",
      "True",
      "False"
    ]
  },
  "ca10.altman.ch15.q06": {
    "source": [
      "\\(k=\\mathbb F_2\\), \\(B=k[x,y]/(xy(x+y))\\)라 하자. 어느 원소 \\(z\\)가 \\(k[z]\\cong k[T]\\)인 Noether 정규화를 주는가?",
      "세 선형 후보 각각은 한 직선 성분으로 몫을 취하면 0이 된다. 그 직선의 좌표환이 \\(k\\) 위 무한 차원이므로 유한성을 얻을 수 없다. \\(z=x^2+xy+y^2\\)이면 관계식에서 \\(x^3=zx,\\ y^3=zy\\)를 얻어 유한하고, \\(y=0\\)인 직선으로 보내면 \\(z=x^2\\)라서 초월적이다.",
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(x^2+xy+y^2\\)"
    ],
    "en": [
      "Let \\(k=\\mathbb F_2\\) and \\(B=k[x,y]/(xy(x+y))\\). Which element \\(z\\) gives a Noether normalization with \\(k[z]\\cong k[T]\\)?",
      "Each linear candidate maps to zero in a line-component quotient, whose coordinate ring is infinite-dimensional over \\(k\\), ruling out finiteness. For \\(z=x^2+xy+y^2\\), the relation gives \\(x^3=zx,\\ y^3=zy\\), proving finiteness, and the quotient \\(y=0\\) sends \\(z\\) to \\(x^2\\), proving transcendence.",
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(x^2+xy+y^2\\)"
    ]
  },
  "ca10.altman.ch15.q07": {
    "source": [
      "\\(B=k[x,y]/(xy-1)\\)에서 \\(z=x+y\\)라 하자. 옳은 설명은?",
      "부정원 \\(T\\)에 대해 \\(k[T,X]/(X^2-TX+1)\\to B\\)에서 \\(T\\mapsto x+y,\\ X\\mapsto x\\)이고, 역으로 \\(x\\mapsto X,\\ y\\mapsto T-X\\)이다. 일계수 관계식으로 \\(1,X\\)는 \\(k[T]\\)-기저이므로 정규화 부분환 위 자유 계수는 2이다.",
      "z는 대수적이다",
      "유한하지 않다",
      "정규화 부분환 위 자유 계수 2이다",
      "정규화 부분환 위 자유 계수 1이다"
    ],
    "en": [
      "In \\(B=k[x,y]/(xy-1)\\), put \\(z=x+y\\). Which statement is correct?",
      "For an indeterminate \\(T\\), the map \\(k[T,X]/(X^2-TX+1)\\to B\\) sends \\(T\\mapsto x+y,\\ X\\mapsto x\\), and its inverse sends \\(x\\mapsto X,\\ y\\mapsto T-X\\). The monic relation makes \\(1,X\\) a \\(k[T]\\)-basis, so the rank over the normalization subring is two.",
      "z is algebraic over k",
      "The extension is not finite",
      "It is free of rank two over the normalization subring",
      "It is free of rank one over the normalization subring"
    ]
  },
  "ca10.altman.ch15.q08": {
    "source": [
      "\\(B=k[x,y]/(y^3-x^2y-x)\\)에서 \\(z=x^4\\)로 정규화한다. \\(B\\)의 \\(k[z]\\)-자유 계수는? 답은 정수로 입력하라.",
      "일계수 관계식으로 \\(B\\)는 \\(k[x]\\) 위 계수 3이고, \\(k[x]\\)는 \\(k[x^4]\\) 위 계수 4이다. 기저의 곱으로 계수는 12이다."
    ],
    "en": [
      "Normalize \\(B=k[x,y]/(y^3-x^2y-x)\\) using \\(z=x^4\\). What is the free rank of \\(B\\) over \\(k[z]\\)? Enter an integer.",
      "The monic relation gives rank three over \\(k[x]\\), which is free of rank four over \\(k[x^4]\\). Products of basis elements give rank twelve."
    ]
  },
  "ca10.altman.ch15.q09": {
    "source": [
      "\\(B=k[t^4,t^7]\\subset k[t]\\)이고 \\(z=t^4\\)이다. \\(B/zB\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
      "모든 단항식은 \\(z^a t^{7b}\\) (\\(a\\ge0,0\\le b<4\\))로 유일하게 표현된다. 네 가지 b의 지수는 4로 나눈 나머지가 달라 자유 기저를 이루므로 몫의 차원은 4이다."
    ],
    "en": [
      "Let \\(B=k[t^4,t^7]\\subset k[t]\\) and \\(z=t^4\\). What is the dimension of \\(B/zB\\) over \\(k\\)? Enter an integer.",
      "Every monomial has a unique expression \\(z^a t^{7b}\\) with \\(a\\ge0,0\\le b<4\\). The four b-values give distinct residues modulo four and hence a free basis, so the quotient has dimension four."
    ]
  }
});
