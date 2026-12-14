// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca08.bosch.ch04.q01": {
    "source": [
      "\\(\\mathbb Z/12\\otimes_{\\mathbb Z}\\mathbb Z/8\\)의 구조는?",
      "몫환과의 텐서곱은 \\(\\mathbb Z/(12,8)=\\mathbb Z/4\\)이다.",
      "\\(0\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z/8\\)",
      "\\(\\mathbb Z/12\\)"
    ],
    "en": [
      "What is the structure of \\(\\mathbb Z/12\\otimes_{\\mathbb Z}\\mathbb Z/8\\)?",
      "Tensoring with a quotient gives \\(\\mathbb Z/(12,8)=\\mathbb Z/4\\).",
      "\\(0\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z/8\\)",
      "\\(\\mathbb Z/12\\)"
    ]
  },
  "ca08.bosch.ch04.q02": {
    "source": [
      "\\(k\\)가 체일 때 다음 중 \\(k[t]\\) 위 충실 평탄 대수는?",
      "다항식 대수는 상수항을 직합인자로 갖는 자유 가군이다. 나머지는 평탄하지 않거나 \\(k[t]/(t)\\)를 소멸시킨다.",
      "\\(k[t]/(t)\\)",
      "\\(k[t,t^{-1}]\\)",
      "\\(k[t,u]\\)",
      "\\(k(t)\\)"
    ],
    "en": [
      "For a field \\(k\\), which algebra is faithfully flat over \\(k[t]\\)?",
      "The polynomial algebra is free with the constants as a direct summand. The others are either nonflat or annihilate \\(k[t]/(t)\\).",
      "\\(k[t]/(t)\\)",
      "\\(k[t,t^{-1}]\\)",
      "\\(k[t,u]\\)",
      "\\(k(t)\\)"
    ]
  },
  "ca08.bosch.ch04.q03": {
    "source": [
      "\\(A=k[t]\\), \\(M=A^2\\oplus A/(t^3)\\)이다. \\(M\\otimes_A A/(t^2)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
      "자유 부분은 차원 4, 순환 부분은 차원 2이다."
    ],
    "en": [
      "Let \\(A=k[t]\\) and \\(M=A^2\\oplus A/(t^3)\\). What is the \\(k\\)-dimension of \\(M\\otimes_A A/(t^2)\\)? Enter an integer.",
      "The free part contributes dimension 4 and the cyclic part dimension 2."
    ]
  },
  "ca08.bosch.ch04.q04": {
    "source": [
      "\\(\\mathbb Z\\)-가군의 단사 \\(3\\mathbb Z\\hookrightarrow\\mathbb Z\\)를 \\(\\mathbb F_3\\)으로 기저변환하면 어떤 사상이 되는가?",
      "원천에서 \\(3\\)을 자유 생성원으로 택하면 포함 사상은 \\(3\\)을 곱하는 사상이다. \\(\\mathbb F_3\\)에서는 두 가군이 각각 1차원이고 사상은 0이다.",
      "\\(\\mathbb F_3\\to\\mathbb F_3\\)인 영사상",
      "\\(\\mathbb F_3\\)의 항등사상",
      "\\(0\\to\\mathbb F_3\\)인 단사",
      "\\(\\mathbb F_3\\to 0\\)인 전사"
    ],
    "en": [
      "Base-change the inclusion \\(3\\mathbb Z\\hookrightarrow\\mathbb Z\\) to \\(\\mathbb F_3\\). What map results?",
      "Using \\(3\\) as a free generator of the source, the inclusion is multiplication by \\(3\\). Both base-changed modules are one-dimensional and the induced map is zero.",
      "The zero map \\(\\mathbb F_3\\to\\mathbb F_3\\)",
      "The identity on \\(\\mathbb F_3\\)",
      "The injection \\(0\\to\\mathbb F_3\\)",
      "The surjection \\(\\mathbb F_3\\to 0\\)"
    ]
  },
  "ca08.bosch.ch04.q05": {
    "source": [
      "\\(\\mathbb R\\)-대수 \\(B=\\mathbb R[x]/(x^2+1)\\)에 대해 \\(B\\otimes_{\\mathbb R}\\mathbb C\\)의 원시 멱등원 개수는? 답은 정수로 입력하라.",
      "서로 다른 두 근에 중국인의 나머지 정리를 적용하면 \\(\\mathbb C\\times\\mathbb C\\)이다."
    ],
    "en": [
      "For the real algebra \\(B=\\mathbb R[x]/(x^2+1)\\), how many primitive idempotents does \\(B\\otimes_{\\mathbb R}\\mathbb C\\) have? Enter an integer.",
      "The Chinese remainder theorem at the two distinct roots gives \\(\\mathbb C\\times\\mathbb C\\)."
    ]
  },
  "ca08.bosch.ch04.q06": {
    "source": [
      "\\(A\\to B\\)가 충실 평탄하고 \\(f:M\\to N\\)이 가군 사상이다. \\(B\\otimes_A f\\)가 단사이면 반드시 성립하는 것은?",
      "평탄성으로 핵의 텐서곱이 0이고 충실성으로 원래 핵도 0이다. 분할이나 전사는 보장되지 않는다.",
      "f는 전사이다",
      "f는 분할 단사이다",
      "N은 자유 가군이다",
      "f는 단사이다"
    ],
    "en": [
      "Let \\(A\\to B\\) be faithfully flat and \\(f:M\\to N\\) a module map. If \\(B\\otimes_A f\\) is injective, what must hold?",
      "Flatness makes the tensor of the kernel zero, and faithfulness forces the kernel itself to vanish. Neither splitting nor surjectivity follows.",
      "f is surjective",
      "f is split injective",
      "N is free",
      "f is injective"
    ]
  },
  "ca08.bosch.ch04.q07": {
    "source": [
      "\\(A=k[x,y]\\), \\(B=A_x\\times A_y\\)이다. 이 평탄 기저변환이 검출하지 못하는 비영 가군은?",
      "\\(A/(x,y)\\)는 두 국소화에서 모두 0이다. 나머지는 적어도 한 국소화에서 살아남는다.",
      "\\(A/(x)\\)",
      "\\(A/(x,y)\\)",
      "\\(A/(y)\\)",
      "\\(A\\)"
    ],
    "en": [
      "Let \\(A=k[x,y]\\) and \\(B=A_x\\times A_y\\). Which nonzero module is not detected by this flat base change?",
      "\\(A/(x,y)\\) vanishes in both localizations. Each other module survives in at least one.",
      "\\(A/(x)\\)",
      "\\(A/(x,y)\\)",
      "\\(A/(y)\\)",
      "\\(A\\)"
    ]
  },
  "ca08.bosch.ch04.q08": {
    "source": [
      "\\(k\\)는 체, \\(A=k[t]\\), \\(B=A[u]/(u^3-t)\\)이다. 유한 생성 \\(A\\)-가군 \\(M\\)에 대해 \\(M\\otimes_A B\\cong B^4\\)이면 \\(M\\)의 최소 생성원 수는? 답은 정수로 입력하라.",
      "B는 계수환 위 계수 3의 자유 가군이다. 충실 평탄 강하로 M은 유한 사영이고 PID 위 자유이다. 분수체에서 계수를 비교하면 4이다."
    ],
    "en": [
      "Let \\(k\\) be a field, \\(A=k[t]\\), and \\(B=A[u]/(u^3-t)\\). If a finitely generated \\(A\\)-module \\(M\\) satisfies \\(M\\otimes_A B\\cong B^4\\), what is its minimum number of generators? Enter an integer.",
      "B is free of rank 3 over A. Faithfully flat descent makes M finite projective, hence free over the PID. Comparing ranks over the fraction field gives 4."
    ]
  },
  "ca08.bosch.ch04.q09": {
    "source": [
      "\\(A\\to B\\)가 충실 평탄이면 모든 유한 생성 \\(A\\)-가군 \\(M\\)에 대해 \\(B\\otimes_A M\\)이 자유라는 사실만으로 \\(M\\)이 자유임을 결론낼 수 있다.",
      "반례: \\(A=\\mathbb Z[\\sqrt{-5}]\\)의 비주 아이디얼은 가역 가군이다. 유한한 주 열린 덮개에서 자명화하고 국소화들의 곱을 B로 택하면 충실 평탄이며 기저변환은 자유이지만 원래는 자유가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a faithfully flat map \\(A\\to B\\), freeness of \\(B\\otimes_A M\\) alone implies freeness of every finitely generated \\(A\\)-module \\(M\\).",
      "A nonprincipal ideal in \\(A=\\mathbb Z[\\sqrt{-5}]\\) is invertible. Choose B as the product of localizations on a finite principal open cover trivializing it. B is faithfully flat and the base change is free, but the original ideal is not.",
      "True",
      "False"
    ]
  },
  "ca08.bosch.ch05.q01": {
    "source": [
      "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/9,\\mathbb Z)\\)은?",
      "곱하기 9인 길이 1 자유 분해에 Hom을 적용하면 여핵은 \\(\\mathbb Z/9\\)이다.",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)"
    ],
    "en": [
      "What is \\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/9,\\mathbb Z)\\)?",
      "Applying Hom to the length-one free resolution with multiplication by 9 gives cokernel \\(\\mathbb Z/9\\).",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)"
    ]
  },
  "ca08.bosch.ch05.q02": {
    "source": [
      "\\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6\\oplus\\mathbb Z/10,\\mathbb Z/15)\\)의 원소 수는? 답은 정수로 입력하라.",
      "각 순환 부분의 Tor는 곱하기 6, 10의 핵으로 각각 원소 3개, 5개를 갖는다. 곱은 15이다."
    ],
    "en": [
      "How many elements does \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6\\oplus\\mathbb Z/10,\\mathbb Z/15)\\) have? Enter an integer.",
      "The cyclic summands give kernels of multiplication by 6 and 10, of orders 3 and 5. Their product is 15."
    ]
  },
  "ca08.bosch.ch05.q03": {
    "source": [
      "\\(A=k[t]\\)에서 \\(\\operatorname{Tor}_2^A(A/(t),A/(t^4))\\)는?",
      "첫 가군은 길이 1의 자유 분해를 가지므로 2차 Tor는 0이다.",
      "\\(0\\)",
      "\\(k\\)",
      "\\(A/(t^4)\\)",
      "\\(A\\)"
    ],
    "en": [
      "Over \\(A=k[t]\\), what is \\(\\operatorname{Tor}_2^A(A/(t),A/(t^4))\\)?",
      "The first module has a free resolution of length one, so the second Tor vanishes.",
      "\\(0\\)",
      "\\(k\\)",
      "\\(A/(t^4)\\)",
      "\\(A\\)"
    ]
  },
  "ca08.bosch.ch05.q04": {
    "source": [
      "\\(A=k[t]\\), \\(N=A/(t^5)\\)이다. \\(\\operatorname{Ext}^1_A(A/(t^2)\\oplus A,N)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
      "첫 부분은 \\(N/t^2N\\)이고 자유 부분은 0이므로 차원 2이다."
    ],
    "en": [
      "Let \\(A=k[t]\\) and \\(N=A/(t^5)\\). What is the \\(k\\)-dimension of \\(\\operatorname{Ext}^1_A(A/(t^2)\\oplus A,N)\\)? Enter an integer.",
      "The first summand gives \\(N/t^2N\\) and the free summand contributes zero, so the dimension is 2."
    ]
  },
  "ca08.bosch.ch05.q05": {
    "source": [
      "\\(\\mathbb Z\\)-가군의 짧은 완전열 \\(0\\to\\mathbb Z\\to E\\to\\mathbb Z/3\\to0\\)이 분할된다면 \\(E\\)에 반드시 존재하는 것은?",
      "분할이면 단면이 존재하므로 \\(\\mathbb Z/3\\)의 생성원이 \\(E\\)에서 정확히 위수 3인 원소로 올라간다.",
      "위수 9인 원소",
      "위수 3인 원소",
      "서로 독립인 두 무한 위수 생성원",
      "위수 2인 원소"
    ],
    "en": [
      "If a short exact sequence \\(0\\to\\mathbb Z\\to E\\to\\mathbb Z/3\\to0\\) of abelian groups splits, what must \\(E\\) contain?",
      "A splitting gives a section, so a generator of \\(\\mathbb Z/3\\) lifts to an element of order exactly three in \\(E\\).",
      "An element of order nine",
      "An element of order three",
      "Two independent infinite-order generators",
      "An element of order two"
    ]
  },
  "ca08.bosch.ch05.q06": {
    "source": [
      "체 \\(k\\) 위에서 \\(A=k[x,y]\\), \\(\\mathfrak m=(x,y)\\), \\(K=A/\\mathfrak m\\)이라 하자. \\(0\\to\\mathfrak m\\to A\\to K\\to0\\)을 이용하여 \\(\\operatorname{Tor}_1^A(K,K)\\)를 구하라.",
      "\\(A\\)가 자유이므로 긴 완전열에서 \\(\\operatorname{Tor}_1^A(K,K)\\)는 \\(\\mathfrak m/\\mathfrak m^2\\to A/\\mathfrak m\\)의 핵이다. 이 사상은 0이고 \\(x,y\\)의 클래스가 원천의 기저다.",
      "\\(0\\)",
      "\\(K\\)",
      "\\(A\\)",
      "\\(K^2\\)"
    ],
    "en": [
      "Over a field \\(k\\), let \\(A=k[x,y]\\), \\(\\mathfrak m=(x,y)\\), and \\(K=A/\\mathfrak m\\). Use \\(0\\to\\mathfrak m\\to A\\to K\\to0\\) to compute \\(\\operatorname{Tor}_1^A(K,K)\\).",
      "As \\(A\\) is free, the long exact sequence identifies \\(\\operatorname{Tor}_1^A(K,K)\\) with the kernel of \\(\\mathfrak m/\\mathfrak m^2\\to A/\\mathfrak m\\). The map is zero and the classes of \\(x,y\\) form a basis of the source.",
      "\\(0\\)",
      "\\(K\\)",
      "\\(A\\)",
      "\\(K^2\\)"
    ]
  },
  "ca08.bosch.ch05.q07": {
    "source": [
      "\\(A=k[x,y]\\), \\(K=A/(x,y)\\)이다. \\(\\operatorname{Ext}^1_A(K,A)\\)의 구조는?",
      "자유 분해의 쌍대 복합체에서 중간 핵은 \\((x,y)\\) 벡터의 배수로 이루어져 앞 미분의 상과 같다. 따라서 0이다.",
      "\\(0\\)",
      "\\(K\\)",
      "\\(A\\)",
      "\\(K^2\\)"
    ],
    "en": [
      "Let \\(A=k[x,y]\\) and \\(K=A/(x,y)\\). What is \\(\\operatorname{Ext}^1_A(K,A)\\)?",
      "In the dual of the free resolution with maps given by the regular pair x,y, the middle kernel consists of multiples of the vector \\((x,y)\\), exactly the preceding image. Thus it is zero.",
      "\\(0\\)",
      "\\(K\\)",
      "\\(A\\)",
      "\\(K^2\\)"
    ]
  },
  "ca08.bosch.ch05.q08": {
    "source": [
      "\\(A=k[t]/(t^6)\\), \\(M=A/(t^2)\\), \\(N=A/(t^5)\\)이다. \\(\\operatorname{Ext}^2_A(M,N)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
      "자유 분해의 미분은 곱하기 \\(t^2,t^4\\)가 교대한다. 2차 Ext는 \\(\\ker(t^2:N\\to N)/t^4N\\)이다. 차원은 2-1=1이다."
    ],
    "en": [
      "Let \\(A=k[t]/(t^6)\\), \\(M=A/(t^2)\\), and \\(N=A/(t^5)\\). What is the \\(k\\)-dimension of \\(\\operatorname{Ext}^2_A(M,N)\\)? Enter an integer.",
      "The free resolution alternates multiplication by \\(t^2,t^4\\). The second Ext is \\(\\ker(t^2:N\\to N)/t^4N\\), of dimension 2-1=1."
    ]
  },
  "ca08.bosch.ch05.q09": {
    "source": [
      "모든 가환환 \\(A\\)와 가군 \\(M\\)에 대해 \\(\\operatorname{Tor}_1^A(M,M)=0\\)이면 M은 평탄하다.",
      "반례: \\(A=k[x,y]\\), \\(M=(x,y)\\)이다. 분해 \\(0\\to A\\to A^2\\to M\\to0\\)의 첫 사상은 \\((-y,x)\\)이고 M과 텐서해도 단사이다. 그러나 원점에서 M은 계수 1이고 최소 생성원 2개이므로 유한 제시 평탄 가군일 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every commutative ring \\(A\\) and module \\(M\\), vanishing of \\(\\operatorname{Tor}_1^A(M,M)\\) implies that M is flat.",
      "Take \\(A=k[x,y]\\) and \\(M=(x,y)\\). The resolution \\(0\\to A\\to A^2\\to M\\to0\\) has first map \\((-y,x)\\), which remains injective after tensoring with M. Yet at the origin M has rank one and needs two generators, so it cannot be finitely presented and flat.",
      "True",
      "False"
    ]
  }
});
