// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cm30.bosch.ch01.q01": {
    "source": [
      "\\(R=\\mathbb Q[x,y]/(x^2,y^2)\\)에서 \\(1+x+y\\)의 곱셈 역원은?",
      "\\(n=x+y\\)라 하면 \\(n^2=2xy\\), \\(n^3=0\\)이다. 따라서 \\((1+n)(1-n+n^2)=1\\)이다.",
      "\\(1-x-y\\)",
      "\\(1+x+y+2xy\\)",
      "\\(1-x-y+2xy\\)",
      "\\(1-x-y-2xy\\)"
    ],
    "en": [
      "In \\(R=\\mathbb Q[x,y]/(x^2,y^2)\\), what is the multiplicative inverse of \\(1+x+y\\)?",
      "For \\(n=x+y\\), we have \\(n^2=2xy\\) and \\(n^3=0\\). Hence \\((1+n)(1-n+n^2)=1\\).",
      "\\(1-x-y\\)",
      "\\(1+x+y+2xy\\)",
      "\\(1-x-y+2xy\\)",
      "\\(1-x-y-2xy\\)"
    ]
  },
  "cm30.bosch.ch01.q02": {
    "source": [
      "\\(k\\)가 체일 때 \\(k[x]/(x^2)\\)의 영이 아닌 멱영원은?",
      "\\(x\\)의 잉여류는 영이 아니지만 제곱은 영이다.",
      "0",
      "x",
      "1",
      "1+x"
    ],
    "en": [
      "For a field \\(k\\), which is a nonzero nilpotent in \\(k[x]/(x^2)\\)?",
      "The class of \\(x\\) is nonzero but its square vanishes.",
      "0",
      "x",
      "1",
      "1+x"
    ]
  },
  "cm30.bosch.ch01.q03": {
    "source": [
      "\\(\\mathbb Z\\)-가군 \\(\\mathbb Z/12\\mathbb Z\\)의 소멸자 아이디얼은?",
      "1의 잉여류를 소멸시키려면 12의 배수여야 하며 이는 모든 원소를 소멸시킨다.",
      "(0)",
      "(2)",
      "(6)",
      "(12)"
    ],
    "en": [
      "What is the annihilator ideal of the \\(\\mathbb Z\\)-module \\(\\mathbb Z/12\\mathbb Z\\)?",
      "An integer kills the class of 1 exactly when divisible by 12, which also kills every element.",
      "(0)",
      "(2)",
      "(6)",
      "(12)"
    ]
  },
  "cm30.bosch.ch01.q04": {
    "source": [
      "체 \\(k\\) 위에서 \\(k[x,y]/(xy,x^2-y^2)\\)의 \\(k\\)-벡터공간 차원은? 답은 정수로 입력하라.",
      "2차 관계를 적용하면 \\(x^2=y^2\\)의 류 하나가 남는다. 혼합 3차 단항식은 \\(xy\\)의 배수로 소멸하고, \\(x^3=xy^2=0\\), \\(y^3=x^2y=0\\)이다. 따라서 남는 동차 기저는 \\(1,x,y,x^2\\)이다."
    ],
    "en": [
      "Over a field \\(k\\), what is the dimension of \\(k[x,y]/(xy,x^2-y^2)\\) as a vector space over \\(k\\)? Enter an integer.",
      "The degree-two relations leave the single class \\(x^2=y^2\\). Cubic monomials vanish: mixed ones are multiples of \\(xy\\), and \\(x^3=xy^2=0\\), \\(y^3=x^2y=0\\). The surviving homogeneous basis is \\(1,x,y,x^2\\)."
    ]
  },
  "cm30.bosch.ch01.q05": {
    "source": [
      "모든 가환 단위원 환에서 모든 극대 아이디얼은 소 아이디얼이다.",
      "극대 아이디얼에 의한 몫은 체이므로 정역이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every maximal ideal in a commutative ring with identity is prime.",
      "The quotient by a maximal ideal is a field and hence an integral domain.",
      "True",
      "False"
    ]
  },
  "cm30.bosch.ch01.q06": {
    "source": [
      "\\(R=k[x,y]/(xy)\\)에서 \\(x\\)를 가역화한 환은 무엇과 동형인가? \\(k\\)는 체이다.",
      "\\(xy=0\\)에서 \\(x\\)가 가역이면 \\(y=0\\)이다. 남은 관계는 없으며 \\(x^{-1}\\)이 추가된다.",
      "\\(k[y]\\)",
      "\\(k[x]\\)",
      "\\(k[x,x^{-1}]\\)",
      "\\(0\\)"
    ],
    "en": [
      "Let \\(R=k[x,y]/(xy)\\), where \\(k\\) is a field. What is the localization obtained by inverting \\(x\\) isomorphic to?",
      "Inverting \\(x\\) forces \\(y=0\\) by \\(xy=0\\). No further relation remains, and \\(x^{-1}\\) is adjoined.",
      "\\(k[y]\\)",
      "\\(k[x]\\)",
      "\\(k[x,x^{-1}]\\)",
      "\\(0\\)"
    ]
  },
  "cm30.bosch.ch01.q07": {
    "source": [
      "\\(R=\\mathbb Z/8\\mathbb Z\\), \\(M=R/(2)\\)이다. \\((2)\\hookrightarrow R\\)에 \\(M\\)을 텐서하면?",
      "정의역은 \\((2)/(4)\\ne0\\), 공역은 \\(R/(2)\\)이다. 유도 사상은 영이므로 단사가 아니다.",
      "동형이다",
      "영 사상이며 단사가 아니다",
      "단사이지만 전사가 아니다",
      "정의역이 영이다"
    ],
    "en": [
      "Let \\(R=\\mathbb Z/8\\mathbb Z\\) and \\(M=R/(2)\\). What happens when the inclusion \\((2)\\hookrightarrow R\\) is tensored with \\(M\\)?",
      "The source is \\((2)/(4)\\ne0\\) and the target is \\(R/(2)\\). The induced map is zero, hence not injective.",
      "It is an isomorphism",
      "It is zero and not injective",
      "It is injective but not surjective",
      "Its source is zero"
    ]
  },
  "cm30.bosch.ch01.q08": {
    "source": [
      "\\(M=\\mathbb Z^2/\\langle(4,2),(2,6)\\rangle\\)에서 위수가 2 이하인 원소(영 포함)의 수는? 답은 정수로 입력하라.",
      "행렬식은 20이고 성분의 최대공약수는 2이다. Smith 표준형은 \\((2,10)\\)이므로 각 순환 인자에 두 원소씩 있다."
    ],
    "en": [
      "In \\(M=\\mathbb Z^2/\\langle(4,2),(2,6)\\rangle\\), how many elements have order at most 2, including zero? Enter an integer.",
      "The determinant is 20 and the gcd of the entries is 2. The Smith invariants are \\((2,10)\\), giving two elements in each factor."
    ]
  },
  "cm30.bosch.ch01.q09": {
    "source": [
      "\\(R=k[t]/(t^7)\\), \\(M=R/(t^3)\\oplus R/(t^5)\\)일 때 \\(\\dim_k\\operatorname{Hom}_R(M,R/(t^4))\\)는? 답은 정수로 입력하라.",
      "각 생성자의 상은 각각 \\(t^3,t^5\\)에 의해 소멸되어야 한다. 표적에서 해당 부분공간의 차원은 3과 4이다."
    ],
    "en": [
      "Let \\(R=k[t]/(t^7)\\) and \\(M=R/(t^3)\\oplus R/(t^5)\\). Find \\(\\dim_k\\operatorname{Hom}_R(M,R/(t^4))\\). Enter an integer.",
      "The images of the two generators must be killed by \\(t^3\\) and \\(t^5\\), respectively. These subspaces of the target have dimensions 3 and 4."
    ]
  },
  "cm30.bosch.ch07.q01": {
    "source": [
      "스킴 \\(X\\)의 열린 부분스킴 \\(U\\)에서 구조층은?",
      "열린 부분스킴의 구조층은 \\(\\mathcal O_X|_U\\)이다.",
      "\\(\\mathcal O_X|_U\\)",
      "상수 정수층",
      "영층",
      "유리함수층"
    ],
    "en": [
      "What is the structure sheaf of an open subscheme \\(U\\) of a scheme \\(X\\)?",
      "By definition it is the restriction \\(\\mathcal O_X|_U\\).",
      "\\(\\mathcal O_X|_U\\)",
      "Constant integer sheaf",
      "Zero sheaf",
      "Sheaf of rational functions"
    ]
  },
  "cm30.bosch.ch07.q02": {
    "source": [
      "\\(X=\\operatorname{Spec} A\\)에서 \\(D(f)\\cap D(g)\\)는?",
      "소 아이디얼이 \\(fg\\)를 포함하지 않는 것은 두 인자를 모두 포함하지 않는 것과 동치이다.",
      "\\(D(f+g)\\)",
      "\\(D(f)\\cup D(g)\\)",
      "\\(D(fg)\\)",
      "\\(V(fg)\\)"
    ],
    "en": [
      "In \\(X=\\operatorname{Spec} A\\), what is \\(D(f)\\cap D(g)\\)?",
      "A prime ideal avoids \\(fg\\) exactly when it avoids both factors.",
      "\\(D(f+g)\\)",
      "\\(D(f)\\cup D(g)\\)",
      "\\(D(fg)\\)",
      "\\(V(fg)\\)"
    ]
  },
  "cm30.bosch.ch07.q03": {
    "source": [
      "스킴의 사상이 동형인지 확인하기에 충분한 조건은?",
      "위상동형과 모든 줄기에서의 동형은 층의 동형을 보장한다.",
      "점 집합의 전단사",
      "위상동형만",
      "모든 잉여체의 동형만",
      "위상동형이며 모든 구조층 줄기 사상이 동형"
    ],
    "en": [
      "Which condition suffices for a morphism of schemes to be an isomorphism?",
      "A homeomorphism together with isomorphisms on all stalks gives an isomorphism of sheaves.",
      "A bijection on points",
      "A homeomorphism alone",
      "Isomorphisms on all residue fields alone",
      "A homeomorphism and isomorphisms on all structure sheaf stalks"
    ]
  },
  "cm30.bosch.ch07.q04": {
    "source": [
      "체 \\(k\\) 위에서 \\(\\dim_k H^0(\\mathbb P^1_k,\\mathcal O(3))\\)을 구하라. 답은 정수로 입력하라.",
      "두 변수의 3차 동차 단항식 네 개가 기저이다."
    ],
    "en": [
      "Over a field \\(k\\), find \\(\\dim_k H^0(\\mathbb P^1_k,\\mathcal O(3))\\). Enter an integer.",
      "The four homogeneous monomials of degree 3 in two variables form a basis."
    ]
  },
  "cm30.bosch.ch07.q05": {
    "source": [
      "두 아핀 열린 부분스킴의 합집합은 항상 아핀이다.",
      "\\(\\mathbb P^1_k\\)의 표준 두 아핀 열린집합은 전체를 덮지만 전체는 아핀이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "The union of two affine open subschemes is always affine.",
      "The two standard affine opens cover \\(\\mathbb P^1_k\\), which is not affine.",
      "True",
      "False"
    ]
  },
  "cm30.bosch.ch07.q06": {
    "source": [
      "두 \\(\\mathbb A^1_k\\)의 원점을 뺀 열린 부분을 좌표 관계 \\(u=t^{-1}\\)로 붙인다. 얻은 스킴에 대해 옳은 것은?",
      "이 붙임은 분리 스킴인 \\(\\mathbb P^1_k\\)의 표준 두 차트 구성이다. 전역 함수환은 \\(k[t,t^{-1}]\\) 안의 \\(k[t]\\cap k[t^{-1}]=k\\)이다.",
      "아핀이고 전역 함수환은 \\(k[t]\\)이다.",
      "분리되어 있고 전역 함수환은 \\(k\\)이다.",
      "분리되지 않고 원점이 두 개이다.",
      "전역 함수환은 \\(k[t,t^{-1}]\\)이다."
    ],
    "en": [
      "Glue two copies of \\(\\mathbb A^1_k\\) along their punctured lines by identifying their coordinates as \\(u=t^{-1}\\). Which statement holds for the glued scheme?",
      "The gluing is the standard two-chart description of \\(\\mathbb P_k^1\\), which is separated. The global functions are \\(k[t]\\cap k[t^{-1}]=k\\) inside \\(k[t,t^{-1}]\\).",
      "It is affine with global ring \\(k[t]\\).",
      "It is separated with global ring \\(k\\).",
      "It is nonseparated with two origins.",
      "Its global ring is \\(k[t,t^{-1}]\\)."
    ]
  },
  "cm30.bosch.ch07.q07": {
    "source": [
      "\\(X=\\mathbb P^1_k\\)에서 \\(\\mathcal O(-1)\\)과 \\(\\mathcal O\\)의 관계로 옳은 것은?",
      "둘 다 국소 자유 계수 1이지만 전역 단면 차원은 각각 0과 1이므로 동형이 아니다.",
      "국소적으로도 동형이 아니다",
      "전역적으로 동형이다",
      "국소적으로 동형이나 전역적으로는 아니다",
      "둘 다 영층이다"
    ],
    "en": [
      "Which statement about \\(\\mathcal O(-1)\\) and \\(\\mathcal O\\) on \\(X=\\mathbb P^1_k\\) is correct?",
      "Both are locally free of rank one, but their global section dimensions are 0 and 1, so they are not isomorphic.",
      "They are not even locally isomorphic",
      "They are globally isomorphic",
      "They are locally but not globally isomorphic",
      "Both are zero sheaves"
    ]
  },
  "cm30.bosch.ch07.q08": {
    "source": [
      "\\(\\mathbb P^1_k\\)에서 \\(\\mathcal F=\\mathcal O(2)\\oplus\\mathcal O(-5)\\)의 오일러 특성 \\(\\dim H^0-\\dim H^1\\)은? 답은 정수로 입력하라.",
      "표준 아핀 덮개의 Čech 계산에서 \\(H^0\\) 차원은 3, \\(H^1\\) 차원은 4이다. 따라서 -1이다."
    ],
    "en": [
      "On \\(\\mathbb P^1_k\\), find the Euler characteristic \\(\\dim H^0-\\dim H^1\\) of \\(\\mathcal F=\\mathcal O(2)\\oplus\\mathcal O(-5)\\). Enter an integer.",
      "The standard affine cover gives Čech dimensions 3 for \\(H^0\\) and 4 for \\(H^1\\). Their difference is -1."
    ]
  },
  "cm30.bosch.ch07.q09": {
    "source": [
      "\\(X=\\mathbb P^2_k\\)에서 직선 \\(L\\)과 그 아이디얼층 \\(\\mathcal I_L\\)에 대해 \\(\\dim_k H^0(X,\\mathcal I_L(4))\\)는? 답은 정수로 입력하라.",
      "직선의 방정식은 영인자가 아닌 일차식이다. 따라서 \\(\\mathcal I_L(4)\\cong\\mathcal O(3)\\)이며 세 변수의 3차 단항식은 10개이다."
    ],
    "en": [
      "For a line \\(L\\subset X=\\mathbb P^2_k\\) with ideal sheaf \\(\\mathcal I_L\\), find \\(\\dim_k H^0(X,\\mathcal I_L(4))\\). Enter an integer.",
      "The line is cut out by a linear nonzerodivisor, so \\(\\mathcal I_L(4)\\cong\\mathcal O(3)\\). There are ten degree-three monomials in three variables."
    ]
  }
});
