// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dt03.ms.ch10.q01": {
    "source": [
      "원 위의 Möbius 실직선다발의 Thom 류가 존재하는 계수환은?",
      "정수 방향은 한 바퀴 돌면 반전되지만 mod 2에서는 반전이 사라진다.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb F_2\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb F_3\\)"
    ],
    "en": [
      "Over which coefficient ring does the Möbius real line bundle over the circle admit a Thom class?",
      "Integral orientation reverses around the circle, but the reversal disappears modulo 2.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb F_2\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb F_3\\)"
    ]
  },
  "dt03.ms.ch10.q02": {
    "source": [
      "지향된 계수 3 실벡터다발의 Thom 류와 차수 2 기저 코호몰로지 류의 곱은 어느 차수인가?",
      "Thom 류의 차수는 계수(rank) 3이므로 차수를 더한다.",
      "2",
      "3",
      "5",
      "6"
    ],
    "en": [
      "What is the degree of the product of the Thom class of an oriented rank-three real vector bundle with a degree-two base cohomology class?",
      "The Thom class has degree three, so the degrees add.",
      "2",
      "3",
      "5",
      "6"
    ]
  },
  "dt03.ms.ch10.q03": {
    "source": [
      "\\(S^2\\times S^2\\) 위의 자명한 계수 4 실벡터다발 \\(E\\)에 대해 \\(\\dim_{\\mathbb Q}H^6(E,E\\setminus 0;\\mathbb Q)\\)를 구하라. 여기서 0은 영단면이다. 답은 정수로 입력하라.",
      "Thom 동형으로 기저의 차수 2 코호몰로지와 같고 Künneth 공식으로 차원은 2이다."
    ],
    "en": [
      "For the trivial rank-four real vector bundle \\(E\\) over \\(S^2\\times S^2\\), find \\(\\dim_{\\mathbb Q}H^6(E,E\\setminus 0;\\mathbb Q)\\), where 0 denotes the zero section. Enter an integer.",
      "The Thom isomorphism identifies this with degree-two cohomology of the base, which has dimension two by Künneth."
    ]
  },
  "dt03.ms.ch10.q04": {
    "source": [
      "지향된 실벡터다발 \\(E\\to B\\)를 사상 \\(f:A\\to B\\)로 당긴다. 유도된 방향을 쓰면 당김 다발의 Thom 류는 무엇인가?",
      "유도된 다발 사상은 각 섬유의 방향을 보존하므로 Thom 류의 섬유별 생성원 조건을 보존한다.",
      "유도된 다발 사상에 의한 Thom 류의 당김",
      "항상 영류",
      "원래 Thom 류의 제곱",
      "원래 Euler 류의 기저 당김"
    ],
    "en": [
      "Pull back an oriented real vector bundle \\(E\\to B\\) along \\(f:A\\to B\\). With the induced orientation, what is the Thom class of the pullback bundle?",
      "The induced bundle map preserves fiber orientations and hence the fiberwise generator condition.",
      "The pullback of the Thom class along the induced bundle map",
      "Always the zero class",
      "The square of the original Thom class",
      "The base pullback of the original Euler class"
    ]
  },
  "dt03.ms.ch10.q05": {
    "source": [
      "연결된 기저 위의 양의 계수 지향 실벡터다발에서 방향을 반대로 바꾸면 정수 Thom 류는 부호가 바뀐다.",
      "각 섬유의 상대 코호몰로지 생성원이 반전되며 유일성으로 결론이 따른다.",
      "참",
      "거짓"
    ],
    "en": [
      "Reversing the orientation of a positive-rank oriented real vector bundle over a connected base negates its integral Thom class.",
      "The generator of relative cohomology in every fiber is negated; uniqueness gives the result.",
      "True",
      "False"
    ]
  },
  "dt03.ms.ch10.q06": {
    "source": [
      "\\(T^2=(\\mathbb R/\\mathbb Z)^2\\)에서 \\(L_x,L_y\\)를 각각 첫째와 둘째 좌표를 통해 당겨 온 뫼비우스 선다발이라 하자. \\(E=L_x\\oplus L_y\\oplus L_x\\), \\(F(x,y)=(2x+y,x+2y)\\)이다. 어느 루프 \\(\\gamma(t)=(mt,nt)\\)로 당긴 \\(\\gamma^*F^*E\\)가 정수 계수 Thom 류를 갖는가?",
      "합다발의 두 \\(L_x\\) 인자의 지향 반전은 서로 소거된다. 나머지 인자의 감김수는 \\(m+2n\\)이므로 지향 가능할 필요충분조건은 \\(m\\)이 짝수인 것이다.",
      "\\((m,n)=(1,2)\\)",
      "\\((m,n)=(2,1)\\)",
      "\\((m,n)=(1,1)\\)",
      "\\((m,n)=(3,0)\\)"
    ],
    "en": [
      "On \\(T^2=(\\mathbb R/\\mathbb Z)^2\\), let \\(L_x,L_y\\) be the pullbacks of the Möbius line bundle along the first and second coordinates. Let \\(E=L_x\\oplus L_y\\oplus L_x\\) and \\(F(x,y)=(2x+y,x+2y)\\). For which loop \\(\\gamma(t)=(mt,nt)\\) does \\(\\gamma^*F^*E\\) admit an integral Thom class?",
      "The orientation reversals from the two \\(L_x\\) factors cancel. The winding number for the remaining factor is \\(m+2n\\), so orientability is equivalent to \\(m\\) being even.",
      "\\((m,n)=(1,2)\\)",
      "\\((m,n)=(2,1)\\)",
      "\\((m,n)=(1,1)\\)",
      "\\((m,n)=(3,0)\\)"
    ]
  },
  "dt03.ms.ch10.q07": {
    "source": [
      "\\(E=TS^2\\)에 대해 표준 방향을 쓰고 Thom 류를 \\(u\\), 사영을 \\(\\pi\\), 양의 생성원을 \\(a\\in H^2(S^2;\\mathbb Z)\\)라 하자. \\(u^2=k\\pi^*a\\smile u\\)인 정수 \\(k\\)를 구하라.",
      "Thom 자기곱 공식에서 계수는 Euler 류이다. 접다발의 Euler 수는 구면의 Euler 특성 2이다. Thom 동형으로 계수는 유일하다."
    ],
    "en": [
      "Let \\(E=TS^2\\) have its standard orientation, with Thom class \\(u\\), projection \\(\\pi\\), and positive generator \\(a\\in H^2(S^2;\\mathbb Z)\\). Find the integer \\(k\\) such that \\(u^2=k\\pi^*a\\smile u\\).",
      "The Thom self-product formula gives the Euler class as coefficient. The tangent Euler number equals the Euler characteristic of the sphere, two. The Thom isomorphism ensures uniqueness."
    ]
  },
  "dt03.ms.ch10.q08": {
    "source": [
      "\\(E\\to S^2\\)가 Euler 수 5인 지향 실평면다발이다. 차수 -2인 사상 \\(f:S^2\\to S^2\\)에 의한 당김 다발에서 영단면을 따라 Thom 류를 제한한 결과의 Euler 수는?",
      "영단면 제한은 Euler 류이고 자연성 및 차수 공식으로 5에 -2를 곱한다.",
      "5",
      "-10",
      "10",
      "0"
    ],
    "en": [
      "Let \\(E\\to S^2\\) be an oriented real plane bundle of Euler number 5. What is the Euler number obtained by restricting the Thom class of the pullback along a degree -2 map \\(f:S^2\\to S^2\\) to its zero section?",
      "Zero-section restriction gives the Euler class; naturality and the degree formula multiply 5 by -2.",
      "5",
      "-10",
      "10",
      "0"
    ]
  },
  "dt03.ms.ch10.q09": {
    "source": [
      "\\(E\\to\\mathbb{RP}^2\\)가 tautological 실직선다발이다. \\(\\mathbb F_2\\) 계수에서 Thom 류 \\(u\\)의 거듭제곱 중 영이 아닌 가장 높은 양의 지수를 구하라. 답은 정수로 입력하라.",
      "mod 2 Euler 류는 차수 1 생성원 a이다. 자기곱 공식으로 u의 j제곱은 a의 j-1제곱에 u를 곱한 것이다. a의 제곱은 비영이고 세제곱은 영이며 Thom 동형을 적용한다."
    ],
    "en": [
      "Let \\(E\\to\\mathbb{RP}^2\\) be the tautological real line bundle. Over \\(\\mathbb F_2\\), find the largest positive exponent for which the power of its Thom class \\(u\\) is nonzero. Enter an integer.",
      "The mod-two Euler class is the degree-one generator a. The self-product formula expresses the jth power of u as the product of u with the (j-1)st power of a. The square of a is nonzero but its cube vanishes; apply the Thom isomorphism."
    ]
  },
  "dt03.ms.ch11.q01": {
    "source": [
      "표준 방향의 \\(S^2\\times S^2\\)에서 \\(S^2\\times\\{p\\}\\)와 \\(\\{q\\}\\times S^2\\)를 각 인자의 방향으로 지향한다. 교차수는?",
      "한 점에서 횡단하며 두 접공간의 순서가 곱 방향과 일치한다.",
      "-1",
      "0",
      "1",
      "2"
    ],
    "en": [
      "In the product-oriented \\(S^2\\times S^2\\), orient \\(S^2\\times\\{p\\}\\) and \\(\\{q\\}\\times S^2\\) by their respective factors. What is their intersection number?",
      "They meet transversely at one point, and the ordered tangent spaces agree with the product orientation.",
      "-1",
      "0",
      "1",
      "2"
    ]
  },
  "dt03.ms.ch11.q02": {
    "source": [
      "\\(S^1\\times S^2\\) 속 \\(S^1\\times\\{p\\}\\)의 관상 근방을 주는 열린 원판다발은 어느 것인가?",
      "법다발은 고정된 평면을 섬유로 갖는 자명한 계수 2 다발이다.",
      "\\(S^1\\times\\mathbb R^2\\)",
      "\\(S^1\\times\\mathbb R\\)",
      "\\(S^2\\times\\mathbb R\\)",
      "\\(S^1\\times\\mathbb R^3\\)"
    ],
    "en": [
      "Which open disk bundle gives a tubular neighborhood of \\(S^1\\times\\{p\\}\\) in \\(S^1\\times S^2\\)?",
      "The normal bundle is trivial of rank two, with a fixed tangent plane as fiber.",
      "\\(S^1\\times\\mathbb R^2\\)",
      "\\(S^1\\times\\mathbb R\\)",
      "\\(S^2\\times\\mathbb R\\)",
      "\\(S^1\\times\\mathbb R^3\\)"
    ]
  },
  "dt03.ms.ch11.q03": {
    "source": [
      "복소 방향의 \\(\\mathbb{CP}^2\\)에서 복소 직선의 자기교차수를 구하라. 답은 정수로 입력하라.",
      "다른 복소 직선은 같은 호몰로지 류를 나타내며 한 점에서 양의 부호로 횡단한다."
    ],
    "en": [
      "Find the self-intersection number of a complex projective line in complex-oriented \\(\\mathbb{CP}^2\\). Enter an integer.",
      "Another projective line represents the same homology class and meets it transversely at one positive point."
    ]
  },
  "dt03.ms.ch11.q04": {
    "source": [
      "닫힌 지향 6차원 다양체 속 닫힌 지향 2차원 부분다양체의 Poincaré 쌍대류는 어느 차수인가?",
      "쌍대류의 차수는 여차원이다.",
      "2",
      "3",
      "6",
      "4"
    ],
    "en": [
      "In a closed oriented six-manifold, what is the degree of the Poincaré dual of a closed oriented two-dimensional submanifold?",
      "The degree of the dual class equals the codimension.",
      "2",
      "3",
      "6",
      "4"
    ]
  },
  "dt03.ms.ch11.q05": {
    "source": [
      "닫힌 지향 다양체 안의 양의 여차원 닫힌 지향 부분다양체의 법다발이 자명하면 그 정수 자기교차류는 영이다.",
      "자명한 법다발에는 영이 아닌 단면이 존재하여 Euler 류가 영이다. 자기교차 공식으로 결론이 따른다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a closed oriented submanifold of positive codimension in a closed oriented manifold has trivial normal bundle, its integral self-intersection class vanishes.",
      "A trivial normal bundle admits a nowhere-zero section, so its Euler class vanishes. The self-intersection formula gives the conclusion.",
      "True",
      "False"
    ]
  },
  "dt03.ms.ch11.q06": {
    "source": [
      "표준 곱 방향의 \\(S^2\\times S^2\\)에서 차수 -3인 매끄러운 사상 \\(f:S^2\\to S^2\\)의 그래프를 첫 인자의 방향으로 지향한다. 그래프의 자기교차수는? 답은 정수로 입력하라.",
      "그래프의 법다발은 방향을 보존하는 동형으로 두 번째 인자의 접다발을 f로 당긴 다발이다. Euler 수는 차수와 구면 Euler 특성의 곱 -6이다."
    ],
    "en": [
      "In product-oriented \\(S^2\\times S^2\\), orient the graph of a smooth degree -3 map \\(f:S^2\\to S^2\\) by the first factor. Find its self-intersection number. Enter an integer.",
      "The oriented normal bundle of the graph is isomorphic to the pullback by f of the tangent bundle of the second factor. Its Euler number is the degree times the Euler characteristic of the sphere, -6."
    ]
  },
  "dt03.ms.ch11.q07": {
    "source": [
      "어떤 지향 닫힌 \\(4\\)차원 다양체의 교차형식에 \\(H^2=1\\), \\(E_1^2=E_2^2=-1\\)인 직교 기저 \\(H,E_1,E_2\\)가 있다. 지향 매장 곡면 \\(N\\)의 대수적 교차수가 \\(N\\cdot H=5\\), \\(N\\cdot E_1=-2\\), \\(N\\cdot E_2=3\\)일 때 정규 다발의 오일러 수는?",
      "교차수를 기저와 대조하면 \\([N]=5H+2E_1-3E_2\\)이다. 정규 오일러 수는 자기교차수이므로 \\(25-4-9=12\\)이다.",
      "\\(12\\)",
      "\\(18\\)",
      "\\(25\\)",
      "\\(38\\)"
    ],
    "en": [
      "The intersection form of a closed oriented \\(4\\)-manifold has an orthogonal basis \\(H,E_1,E_2\\) with \\(H^2=1\\) and \\(E_1^2=E_2^2=-1\\). An oriented embedded surface \\(N\\) has algebraic intersections \\(N\\cdot H=5\\), \\(N\\cdot E_1=-2\\), and \\(N\\cdot E_2=3\\). What is its normal Euler number?",
      "The stated pairings give \\([N]=5H+2E_1-3E_2\\). The normal Euler number is the self-intersection, \\(25-4-9=12\\).",
      "\\(12\\)",
      "\\(18\\)",
      "\\(25\\)",
      "\\(38\\)"
    ]
  },
  "dt03.ms.ch11.q08": {
    "source": [
      "닫힌 지향 4차원 다양체 안의 두 닫힌 지향 매장 곡면의 대수적 교차수가 0이다. 반드시 성립하는 결론은?",
      "횡단 대표에서 부호 있는 교차점의 합이 0이지만 기하적 교차점이 없다는 뜻은 아니다.",
      "원래 곡면들은 서로소이다.",
      "두 곡면의 법다발은 모두 자명하다.",
      "횡단하는 경우 양의 교차점 수와 음의 교차점 수가 같다.",
      "두 곡면은 반드시 서로소가 되도록 isotopy할 수 있다."
    ],
    "en": [
      "Two closed oriented embedded surfaces in a closed oriented four-manifold have algebraic intersection number zero. Which conclusion necessarily holds?",
      "For transverse representatives the signed sum of intersection points is zero, but geometric intersections need not be absent.",
      "The original surfaces are disjoint.",
      "Both normal bundles are trivial.",
      "If transverse, they have equally many positive and negative intersection points.",
      "They can necessarily be made disjoint by isotopy."
    ]
  },
  "dt03.ms.ch11.q09": {
    "source": [
      "곱 방향의 \\(S^2\\times S^2\\)에서 두 매끄러운 사상 \\(f,g:S^2\\to S^2\\)의 차수가 각각 2와 5이다. 첫 인자로 지향한 두 그래프가 횡단할 때 대수적 교차수를 구하라. 답은 정수로 입력하라.",
      "인자 곡면 류 A,B에 대해 그래프 류는 A+2B와 A+5B이다. A와 B의 자기교차는 0이고 서로의 교차는 1이므로 쌍선형성으로 7이다."
    ],
    "en": [
      "In product-oriented \\(S^2\\times S^2\\), smooth maps \\(f,g:S^2\\to S^2\\) have degrees 2 and 5. Orient their graphs by the first factor. If the graphs are transverse, find their algebraic intersection number. Enter an integer.",
      "Writing A,B for the factor classes, the graph classes are A+2B and A+5B. Both factor self-intersections vanish and their mutual intersection is 1, so bilinearity gives 7."
    ]
  }
});
