// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca17.bh.ch08.q01": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[[x,y]]\\), \\(M=R/(x)\\)이다. \\((x,y)\\)가 \\(M\\)-정칙열이 아닌 이유는?",
      "\\(x\\)가 영이 아닌 모듈 전체를 소멸시키므로 첫 단계에서 단사성이 실패한다.",
      "환의 차원이 1이다.",
      "\\(x\\)의 곱셈이 단사가 아니다.",
      "\\(y\\)가 단원이다.",
      "모듈이 유한 생성이 아니다."
    ],
    "en": [
      "Let \\(R=k[[x,y]]\\) over a field \\(k\\) and \\(M=R/(x)\\). Why is \\((x,y)\\) not an \\(M\\)-regular sequence?",
      "Multiplication by \\(x\\) annihilates the entire nonzero module, so injectivity fails at the first step.",
      "The ring has dimension one.",
      "Multiplication by \\(x\\) is not injective.",
      "\\(y\\) is a unit.",
      "The module is not finitely generated."
    ]
  },
  "ca17.bh.ch08.q02": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[t]]\\), \\(M=k((t))\\)이다. 왜 \\(M\\)은 big Cohen–Macaulay 모듈이 아닌가?",
      "모든 매개변수는 분수체에서 가역이므로 \\(tM=M\\)이다. 정칙열의 최종 몫이 영이 아니어야 한다는 조건이 실패한다.",
      "모듈이 무한 생성이다.",
      "\\(t\\)가 영인자이다.",
      "\\(M/tM=0\\)이다.",
      "환이 국소환이 아니다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[t]]\\) and \\(M=k((t))\\). Why is \\(M\\) not a big Cohen–Macaulay module?",
      "Every parameter is invertible in the fraction field, so \\(tM=M\\). The required nonzero final quotient fails.",
      "The module is infinitely generated.",
      "\\(t\\) is a zero divisor.",
      "\\(M/tM=0\\).",
      "The ring is not local."
    ]
  },
  "ca17.bh.ch08.q03": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R^{\\oplus 3}\\)이다. \\(M/(x^2,y)M\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
      "각 자유 성분의 몫은 기저 \\(1,x\\)를 가지므로 차원은 \\(3\\cdot2=6\\)이다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y]]\\) and \\(M=R^{\\oplus 3}\\). What is the \\(k\\)-dimension of \\(M/(x^2,y)M\\)? Enter an integer.",
      "Each free summand has quotient basis \\(1,x\\), giving dimension \\(3\\cdot2=6\\)."
    ]
  },
  "ca17.bh.ch08.q04": {
    "source": [
      "Noether 국소환 위의 균형 big Cohen–Macaulay 모듈에서는 모든 매개변수계가 모듈 정칙열이다.",
      "이는 균형 조건의 정의이다. 최종 몫의 비소멸도 정칙열 조건에 포함한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every system of parameters of a Noetherian local ring is regular on a balanced big Cohen–Macaulay module.",
      "This is the defining balanced condition, including the nonvanishing final quotient.",
      "True",
      "False"
    ]
  },
  "ca17.bh.ch08.q05": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[u,v]]/(uv)\\)에서 다음 중 매개변수계인 한 원소 열은?",
      "차원은 1이고 \\(u+v\\)로 나눈 몫은 \\(k[[u]]/(u^2)\\)로 Artin 환이다. 다른 몫은 양의 차원이다.",
      "\\(u\\)",
      "\\(v\\)",
      "\\(uv\\)",
      "\\(u+v\\)"
    ],
    "en": [
      "Let \\(k\\) be a field. In \\(R=k[[u,v]]/(uv)\\), which singleton is a system of parameters?",
      "The dimension is one, and the quotient by \\(u+v\\) is the Artinian ring \\(k[[u]]/(u^2)\\). The other quotients have positive dimension.",
      "\\(u\\)",
      "\\(v\\)",
      "\\(uv\\)",
      "\\(u+v\\)"
    ]
  },
  "ca17.bh.ch08.q06": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R\\oplus R[1/x]\\)이다. 다음 중 옳은 것은?",
      "임의의 매개변수계는 정칙 국소환 \\(R\\)에서 정칙이다. 국소화의 평탄성은 각 단계의 단사성을 보존하고, 자유 성분은 최종 몫의 비소멸을 보장한다.",
      "균형 big Cohen–Macaulay 모듈이다.",
      "어떤 매개변수계도 정칙이 아니다.",
      "유한 생성이므로 균형이다.",
      "\\(M/\\mathfrak mM=0\\)이다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y]]\\) and \\(M=R\\oplus R[1/x]\\). Which statement is correct?",
      "Every system of parameters is regular on the regular local ring \\(R\\). Flatness of localization preserves injectivity at each stage, and the free summand ensures a nonzero final quotient.",
      "It is balanced big Cohen–Macaulay.",
      "No system of parameters is regular on it.",
      "It is balanced because it is finitely generated.",
      "\\(M/\\mathfrak mM=0\\)."
    ]
  },
  "ca17.bh.ch08.q07": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(N=R[1/x]/yR[1/x]\\), \\(M=R\\oplus N\\)이다. 두 순서 \\((x,y)\\), \\((y,x)\\) 중 \\(M\\)-정칙인 순서의 개수는? 답은 정수로 입력하라.",
      "\\(x\\)는 \\(N\\)에서 가역이므로 첫 순서에서는 첫 몫이 \\(R/xR\\)이고 이후에도 정칙이다. 반대 순서는 \\(yN=0\\), \\(N\\ne0\\) 때문에 실패한다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y]]\\), \\(N=R[1/x]/yR[1/x]\\), and \\(M=R\\oplus N\\). How many of the two orders \\((x,y)\\) and \\((y,x)\\) are \\(M\\)-regular? Enter an integer.",
      "The element \\(x\\) acts invertibly on \\(N\\), so the first order leaves \\(R/xR\\) after the first step and is regular. The reverse order fails because \\(yN=0\\) and \\(N\\ne0\\)."
    ]
  },
  "ca17.bh.ch08.q08": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R\\oplus R/(x)\\)이다. 어떤 매개변수계가 \\(M\\)-정칙일 수 있는가?",
      "유한 생성 모듈의 깊이는 직합 성분 깊이의 최솟값이다. 여기서는 1이므로 길이 2인 정칙열은 없다.",
      "모든 매개변수계",
      "첫 원소가 \\(y\\)인 모든 매개변수계",
      "없다.",
      "\\((x+y,x-y)\\)가 매개변수계인 경우에 한하여 가능하다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y]]\\) and \\(M=R\\oplus R/(x)\\). Which systems of parameters can be \\(M\\)-regular?",
      "The depth of a finite direct sum of finitely generated modules is the minimum of their depths. Here it is one, so no regular sequence of length two exists.",
      "Every system of parameters",
      "Every system of parameters beginning with \\(y\\)",
      "None",
      "Only \\((x+y,x-y)\\), when it is a system of parameters"
    ]
  },
  "ca17.bh.ch08.q09": {
    "source": [
      "체 \\(k\\)에 대해 \\(R=k[[x,y,z]]\\), \\(N=R[1/z]/(x,y^2)R[1/z]\\), \\(B=R\\oplus N\\)이라 하자. \\(I=(x^2,y^2)\\)일 때 \\(\\operatorname{Tor}_2^R(R/I,B)\\)의 \\(k((z))\\) 위 차원은? 답은 정수로 입력하라.",
      "\\(R\\) 위 정칙열 \\((x^2,y^2)\\)의 Koszul 해석을 쓴다. 자유 성분은 양의 차수 Tor를 주지 않고, \\(N\\)에서는 두 원소가 모두 0으로 작용하므로 미분이 0이다. 따라서 두 번째 Tor는 \\(N\\cong k((z))[y]/(y^2)\\)이고 차원은 \\(2\\)이다. \\((z,x,y)\\)는 \\(B\\) 위 정칙인 매개변수계이다."
    ],
    "en": [
      "Over a field \\(k\\), let \\(R=k[[x,y,z]]\\), \\(N=R[1/z]/(x,y^2)R[1/z]\\), and \\(B=R\\oplus N\\). For \\(I=(x^2,y^2)\\), what is the dimension of \\(\\operatorname{Tor}_2^R(R/I,B)\\) over \\(k((z))\\)? Enter an integer.",
      "Use the Koszul resolution on the \\(R\\)-regular sequence \\((x^2,y^2)\\). The free summand gives no positive Tor and both elements kill \\(N\\), so the tensor differentials on that summand vanish. The second Tor is therefore \\(N\\cong k((z))[y]/(y^2)\\), of dimension \\(2\\). The system of parameters \\((z,x,y)\\) is \\(B\\)-regular."
    ]
  },
  "ca17.bh.ch09.q01": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y,z]]\\), \\(M=R/(x,y)\\)이다. Auslander–Buchsbaum 공식에 따른 관계는?",
      "\\(R\\)은 깊이 3, \\(M\\)은 깊이 1이며 유한 사영차원을 갖는다. 따라서 사영차원은 2이다.",
      "\\(\\operatorname{pd}_R M=1\\)",
      "\\(\\operatorname{pd}_R M=2\\)",
      "\\(\\operatorname{pd}_R M=3\\)",
      "\\(\\operatorname{pd}_R M=\\infty\\)"
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y,z]]\\) and \\(M=R/(x,y)\\). Which relation follows from the Auslander–Buchsbaum formula?",
      "The depths of \\(R\\) and \\(M\\) are three and one, respectively, and \\(M\\) has finite projective dimension. Thus its projective dimension is two.",
      "\\(\\operatorname{pd}_R M=1\\)",
      "\\(\\operatorname{pd}_R M=2\\)",
      "\\(\\operatorname{pd}_R M=3\\)",
      "\\(\\operatorname{pd}_R M=\\infty\\)"
    ]
  },
  "ca17.bh.ch09.q02": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[a,b,c,d]]\\) 위에서 영이 아닌 유한 길이 모듈 \\(L\\)의 사영차원은? 답은 정수로 입력하라.",
      "정칙 국소환이므로 사영차원은 유한하다. 유한 길이 모듈의 깊이는 0이므로 Auslander–Buchsbaum 공식으로 4이다."
    ],
    "en": [
      "Let \\(k\\) be a field. What is the projective dimension of a nonzero finite-length module \\(L\\) over \\(R=k[[a,b,c,d]]\\)? Enter an integer.",
      "The ring is regular local, so the projective dimension is finite. A nonzero finite-length module has depth zero, giving four by Auslander–Buchsbaum."
    ]
  },
  "ca17.bh.ch09.q03": {
    "source": [
      "\\(R=k[[t]]/(t^2)\\)에서 잉여체 \\(k\\)의 사영차원이 무한임을 보여 주는 것은?",
      "\\(t\\) 곱셈을 반복하는 자유 분해는 \\(\\ker(t)=tR\\)이므로 완전하고 최소이다. 모든 차수에서 자유 성분이 남는다.",
      "환이 Artin 환이다.",
      "잉여체의 길이가 1이다.",
      "환의 깊이가 0이다.",
      "\\(t\\) 곱셈을 반복하는 무한 최소 자유 분해가 존재한다."
    ],
    "en": [
      "Let \\(k\\) be a field. Over \\(R=k[[t]]/(t^2)\\), which fact establishes that the residue field \\(k\\) has infinite projective dimension?",
      "The free resolution with repeated multiplication by \\(t\\) is exact because \\(\\ker(t)=tR\\), and is minimal. A free summand remains in every degree.",
      "The ring is Artinian.",
      "The residue field has length one.",
      "The ring has depth zero.",
      "There is an infinite minimal free resolution with repeated multiplication by \\(t\\)."
    ]
  },
  "ca17.bh.ch09.q04": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\)에서 \\(R/(x)\\)는 유한 사영차원을 가지므로 유한 길이이다.",
      "사영차원은 1이지만 몫은 \\(k[[y]]\\)이므로 길이는 무한이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(k\\) be a field. Over \\(R=k[[x,y]]\\), the module \\(R/(x)\\) has finite length because it has finite projective dimension.",
      "The projective dimension is one, but the quotient is \\(k[[y]]\\), which has infinite length.",
      "True",
      "False"
    ]
  },
  "ca17.bh.ch09.q05": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R/(x)\\), \\(\\mathfrak p=(y)\\)이다. \\(M_{\\mathfrak p}\\)는?",
      "\\(x\\notin\\mathfrak p\\)이므로 국소화에서 가역이 된다. 동시에 \\(xM=0\\)이므로 국소화된 모듈은 영이다.",
      "\\(0\\)",
      "\\(R_{\\mathfrak p}\\)",
      "\\(k\\)",
      "\\(R_{\\mathfrak p}/yR_{\\mathfrak p}\\)"
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y]]\\), \\(M=R/(x)\\), and \\(\\mathfrak p=(y)\\). What is \\(M_{\\mathfrak p}\\)?",
      "Since \\(x\\notin\\mathfrak p\\), it becomes invertible after localization. Since \\(xM=0\\), the localized module is zero.",
      "\\(0\\)",
      "\\(R_{\\mathfrak p}\\)",
      "\\(k\\)",
      "\\(R_{\\mathfrak p}/yR_{\\mathfrak p}\\)"
    ]
  },
  "ca17.bh.ch09.q06": {
    "source": [
      "\\(R=k[[x,y,z]]\\)에서 차수 \\(2,1,0\\)의 자유 복합체 \\(R\\xrightarrow{(-y,x)^{\\mathsf T}}R^2\\xrightarrow{(zx,zy)}R\\)를 생각하자. 새 교차 정리의 유한 길이 가정이 실패하는 호몰로지는?",
      "\\(z\\)는 영인자가 아니므로 마지막 사상의 핵은 \\((x,y)\\)의 관계 가군이며 \\((-y,x)^{\\mathsf T}\\)로 생성된다. 첫 사상도 단사이다. 따라서 \\(H_1=H_2=0\\)이지만 \\(H_0=R/z(x,y)\\)는 \\(R/(z)\\)로 전사하므로 길이가 무한하다.",
      "\\(H_1\\)만",
      "\\(H_2\\)만",
      "\\(H_0\\)만",
      "없다"
    ],
    "en": [
      "Over \\(R=k[[x,y,z]]\\), consider the free complex \\(R\\xrightarrow{(-y,x)^{\\mathsf T}}R^2\\xrightarrow{(zx,zy)}R\\) in degrees \\(2,1,0\\). Which homology violates the finite-length condition in the New Intersection Theorem?",
      "Since \\(z\\) is a nonzerodivisor, the last kernel is the syzygy module of \\((x,y)\\), generated by \\((-y,x)^{\\mathsf T}\\). The first map is injective as well. Thus \\(H_1=H_2=0\\), but \\(H_0=R/z(x,y)\\) surjects onto \\(R/(z)\\) and has infinite length.",
      "Only \\(H_1\\)",
      "Only \\(H_2\\)",
      "Only \\(H_0\\)",
      "None"
    ]
  },
  "ca17.bh.ch09.q07": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R/(x^2,y)\\), \\(N=R/(x)\\)이다. \\(\\operatorname{Tor}_1^R(M,N)\\)의 길이는? 답은 정수로 입력하라.",
      "\\(N\\)의 길이 1 자유 분해를 \\(M\\)과 텐서하면 Tor는 \\(M\\)에서 \\(x\\) 곱셈의 핵이다. 이는 \\(kx\\)이므로 길이 1이다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y]]\\), \\(M=R/(x^2,y)\\), and \\(N=R/(x)\\). What is the length of \\(\\operatorname{Tor}_1^R(M,N)\\)? Enter an integer.",
      "Tensoring the length-one free resolution of \\(N\\) with \\(M\\) identifies Tor with the kernel of multiplication by \\(x\\) on \\(M\\). This is \\(kx\\), of length one."
    ]
  },
  "ca17.bh.ch09.q08": {
    "source": [
      "\\(R=k[[t]]\\), \\(K=k((t))\\), \\(M=R\\oplus K\\)라 하자. 깊이를 \\(\\inf\\{i:\\operatorname{Ext}_R^i(k,M)\\ne0\\}\\)로 정의할 때 \\((\\operatorname{pd}_R M,\\operatorname{depth}_R M)\\)는?",
      "주 아이디얼 정역 위 모든 가군의 사영 차원은 최대 \\(1\\)이다. \\(K\\ne0\\)이고 \\(tK=K\\)이므로 자유일 수 없으며, 따라서 사영도 아니다. \\(t\\)의 곱으로 주어지는 잉여체 해석을 이용하면 \\(K\\) 성분의 Ext는 모두 0이고, \\(R\\) 성분에서는 처음 0이 아닌 Ext가 차수 \\(1\\)이다. 유한 생성성 없이 표준 Auslander–Buchsbaum 공식을 적용할 수 없다.",
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,0)\\)"
    ],
    "en": [
      "Let \\(R=k[[t]]\\), \\(K=k((t))\\), and \\(M=R\\oplus K\\). Define depth by \\(\\inf\\{i:\\operatorname{Ext}_R^i(k,M)\\ne0\\}\\). What is \\((\\operatorname{pd}_R M,\\operatorname{depth}_R M)\\)?",
      "Over the PID every module has projective dimension at most \\(1\\). The nonzero \\(K\\) satisfies \\(tK=K\\), so it is not free and hence not projective. The residue field resolution given by multiplication by \\(t\\) makes every Ext group on the \\(K\\)-summand zero, while the first nonzero Ext on the \\(R\\)-summand occurs in degree \\(1\\). The standard finitely generated Auslander–Buchsbaum formula does not apply.",
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,0)\\)"
    ]
  },
  "ca17.bh.ch09.q09": {
    "source": [
      "\\(k\\)는 체이다. \\(R=k[[x,y,z]]\\), \\(M=R/(x,y)\\), \\(N=R/(y,z)\\)이다. \\(\\sum_{i\\ge0}(-1)^i\\ell_R(\\operatorname{Tor}_i^R(M,N))\\)의 값은? 답은 정수로 입력하라.",
      "\\(M\\)의 Koszul 분해를 \\(N=k[[x]]\\)과 텐서하면 \\((x,0)\\)의 Koszul 복합체가 된다. \\(x\\)는 정칙이므로 호몰로지는 차수 0과 1에서 각각 \\(k\\), 나머지는 영이다. 따라서 값은 0이다."
    ],
    "en": [
      "Let \\(k\\) be a field. Let \\(R=k[[x,y,z]]\\), \\(M=R/(x,y)\\), and \\(N=R/(y,z)\\). Compute \\(\\sum_{i\\ge0}(-1)^i\\ell_R(\\operatorname{Tor}_i^R(M,N))\\). Enter an integer.",
      "Tensoring the Koszul resolution of \\(M\\) with \\(N=k[[x]]\\) gives the Koszul complex on \\((x,0)\\). Since \\(x\\) is regular, its homology is \\(k\\) in degrees zero and one and zero elsewhere. The sum is zero."
    ]
  }
});
