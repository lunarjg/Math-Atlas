// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fo07.duo.ch08.q01": {
    "source": [
      "\\(P_j\\)의 승수 지지가 \\(2^{j-1}\\le |\\xi|\\le 2^{j+1}\\)일 때 \\(P_j\\)가 반드시 제거하는 주파수는?",
      "지지 밖에서는 승수가 0이다.",
      "\\(0\\)",
      "\\(2^j\\)",
      "\\(3\\cdot2^{j-1}\\)",
      "\\(2^j+2^{j-2}\\)"
    ],
    "en": [
      "If the multiplier of \\(P_j\\) is supported in \\(2^{j-1}\\le |\\xi|\\le 2^{j+1}\\), which frequency must it remove?",
      "The multiplier vanishes outside its support.",
      "\\(0\\)",
      "\\(2^j\\)",
      "\\(3\\cdot2^{j-1}\\)",
      "\\(2^j+2^{j-2}\\)"
    ]
  },
  "fo07.duo.ch08.q02": {
    "source": [
      "서로소 주파수 띠의 직교 사영 \\(P_j\\)의 합이 항등이다. 제곱함수 \\(S(f)=(\\sum_j|P_j f|^2)^{1/2}\\)의 \\(L^2\\) 노름은? 단, \\(\\|f\\|_2=3\\)이다.",
      "Plancherel 정리로 \\(\\sum_j\\|P_j f\\|_2^2=\\|f\\|_2^2\\)이다.",
      "\\(2\\|f\\|_2\\)",
      "\\(\\|f\\|_2\\)",
      "\\(\\|f\\|_2^2\\)",
      "\\(0\\)"
    ],
    "en": [
      "Let \\(P_j\\) be orthogonal projections onto disjoint frequency bands whose sum is the identity. What is the \\(L^2\\) norm of \\(S(f)=(\\sum_j|P_j f|^2)^{1/2}\\) if \\(\\|f\\|_2=3\\)?",
      "Plancherel gives \\(\\sum_j\\|P_j f\\|_2^2=\\|f\\|_2^2\\).",
      "\\(2\\|f\\|_2\\)",
      "\\(\\|f\\|_2\\)",
      "\\(\\|f\\|_2^2\\)",
      "\\(0\\)"
    ]
  },
  "fo07.duo.ch08.q03": {
    "source": [
      "실수선에서 \\(m(\\xi)=\\operatorname{sgn}(\\xi)\\)인 Fourier 승수의 \\(L^2\\) 연산자 노름은?",
      "승수의 본질적 상한 절댓값은 1이다.",
      "0",
      "2",
      "1",
      "4"
    ],
    "en": [
      "What is the \\(L^2\\) operator norm of the Fourier multiplier \\(m(\\xi)=\\operatorname{sgn}(\\xi)\\) on the real line?",
      "The essential supremum of the absolute value of the multiplier is 1.",
      "0",
      "2",
      "1",
      "4"
    ]
  },
  "fo07.duo.ch08.q04": {
    "source": [
      "Schwartz 함수 \\(f\\ne0\\)의 Fourier 지지가 \\([1,2]\\)에 있다. \\(g(x)=e^{-3ix}f(x)\\)의 Fourier 지지의 상한에서 원래 지지의 상한을 빼라. 변환 규약은 \\(e^{-ix\\xi}\\)이다. 답은 정수로 입력하라.",
      "\\(\\widehat g(\\xi)=\\widehat f(\\xi+3)\\)이므로 지지가 왼쪽으로 3만큼 이동한다."
    ],
    "en": [
      "A nonzero Schwartz function \\(f\\) has Fourier support in \\([1,2]\\). Subtract the supremum of its Fourier support from that of \\(g(x)=e^{-3ix}f(x)\\). Use the \\(e^{-ix\\xi}\\) convention. Enter an integer.",
      "Since \\(\\widehat g(\\xi)=\\widehat f(\\xi+3)\\), the support shifts left by 3."
    ]
  },
  "fo07.duo.ch08.q05": {
    "source": [
      "유계 연산자 두 개가 각각 실수선의 \\(L^2\\) Fourier 승수라면 두 연산자는 가환한다.",
      "Fourier 변환 쪽에서 두 연산자는 함수의 점별 곱을 적용하므로 적용 순서가 무관하다.",
      "참",
      "거짓"
    ],
    "en": [
      "Any two bounded Fourier multiplier operators on \\(L^2(\\mathbb R)\\) commute.",
      "On the Fourier side the operators act by pointwise multiplication, which commutes.",
      "True",
      "False"
    ]
  },
  "fo07.duo.ch08.q06": {
    "source": [
      "실수선에서 매끄러운 동차 dyadic 분할 \\(\\phi_j\\)가 원점 밖에서 합이 1이고 각 점에서 최대 네 항이 0이 아니다. \\(P_j\\)의 승수가 \\(\\phi_j\\)일 때, Cauchy–Schwarz와 Plancherel로 모든 \\(f\\in L^2\\)에 대해 이 논증에서 얻는 제곱함수 노름의 하한 중 가장 좋은 것은?",
      "\\(1\\le4\\sum_j|\\phi_j|^2\\)이므로 Plancherel로 제곱함수 노름의 제곱은 \\(\\|f\\|_2^2/4\\) 이상이다.",
      "\\(2\\|f\\|_2\\)",
      "\\(\\|f\\|_2\\)",
      "\\(\\|f\\|_2/\\sqrt2\\)",
      "\\(\\|f\\|_2/2\\)"
    ],
    "en": [
      "On the real line a smooth homogeneous dyadic partition \\(\\phi_j\\) sums to 1 off the origin, with at most four nonzero terms at each point. Let \\(P_j\\) have multiplier \\(\\phi_j\\). Using Cauchy–Schwarz and Plancherel, what is the largest of the listed lower bounds on the square-function norm obtained by this argument for every \\(f\\in L^2\\)?",
      "The bound \\(1\\le4\\sum_j|\\phi_j|^2\\) and Plancherel give a squared norm of at least \\(\\|f\\|_2^2/4\\).",
      "\\(2\\|f\\|_2\\)",
      "\\(\\|f\\|_2\\)",
      "\\(\\|f\\|_2/\\sqrt2\\)",
      "\\(\\|f\\|_2/2\\)"
    ]
  },
  "fo07.duo.ch08.q07": {
    "source": [
      "\\(m(\\xi)=e^{i\\xi}\\)에 대한 설명으로 옳은 것은? Fourier 변환은 \\(e^{-ix\\xi}\\) 규약이다.",
      "평행이동 \\(f(x+1)\\)이므로 모든 \\(L^p\\)에서 등거리이지만 \\(|\\xi m\\prime(\\xi)|=|\\xi|\\)는 유계가 아니다.",
      "Mikhlin 미분 조건은 필요조건이 아니다.",
      "\\(L^2\\)에서 유계가 아니다.",
      "\\(L^1\\)에서 유계가 아니다.",
      "Mikhlin 미분 조건을 만족한다."
    ],
    "en": [
      "Which statement about \\(m(\\xi)=e^{i\\xi}\\) is correct? Use the Fourier convention \\(e^{-ix\\xi}\\).",
      "It is translation \\(f(x+1)\\), hence an isometry on every \\(L^p\\), but \\(|\\xi m\\prime(\\xi)|=|\\xi|\\) is unbounded.",
      "The Mikhlin derivative condition is not necessary.",
      "It is unbounded on \\(L^2\\).",
      "It is unbounded on \\(L^1\\).",
      "It satisfies the Mikhlin derivative condition."
    ]
  },
  "fo07.duo.ch08.q08": {
    "source": [
      "서로소 dyadic 띠에 지지된 직교 성분 \\(f_0,f_1,f_2\\)의 노름 제곱이 각각 2,3,5이다. 승수가 각 띠에서 각각 1,-2,3이고 \\(f=f_0+f_1+f_2\\)일 때 \\(\\|T_m f\\|_2^2-\\|f\\|_2^2\\)를 구하라. 답은 정수로 입력하라.",
      "직교성으로 \\(2+12+45-10=49\\)이다."
    ],
    "en": [
      "Orthogonal components \\(f_0,f_1,f_2\\) supported in disjoint dyadic bands have squared norms 2,3,5. The multiplier equals 1,-2,3 on those bands, respectively. For \\(f=f_0+f_1+f_2\\), find \\(\\|T_m f\\|_2^2-\\|f\\|_2^2\\). Enter an integer.",
      "Orthogonality gives \\(2+12+45-10=49\\)."
    ]
  },
  "fo07.duo.ch08.q09": {
    "source": [
      "\\(m(\\xi)=\\xi^2/(1+\\xi^2)\\)라 하자. \\(g\\)의 Fourier 변환이 \\((1+\\xi^2)\\widehat f(\\xi)\\)이고 \\(f\\)는 Schwartz 함수이다. \\(\\|f\\prime\\prime\\|_2^2=7\\)일 때 \\(\\|T_m g\\|_2^2\\)는? 변환 규약은 \\(e^{-ix\\xi}\\)이다. 답은 정수로 입력하라.",
      "승수를 합성하면 \\(\\xi^2\\widehat f\\)이므로 \\(T_m g=-f\\prime\\prime\\)이다."
    ],
    "en": [
      "Let \\(m(\\xi)=\\xi^2/(1+\\xi^2)\\). For Schwartz \\(f\\), let \\(\\widehat g=(1+\\xi^2)\\widehat f\\). If \\(\\|f\\prime\\prime\\|_2^2=7\\), find \\(\\|T_m g\\|_2^2\\). Use the convention \\(e^{-ix\\xi}\\). Enter an integer.",
      "Composing multipliers gives \\(\\xi^2\\widehat f\\), so \\(T_m g=-f\\prime\\prime\\)."
    ]
  },
  "fo07.duo.ch09.q01": {
    "source": [
      "고전적 \\(T1\\) 정리에서 상수 함수에 대한 두 BMO 검사는?",
      "연산자와 수반 모두 검사한다.",
      "\\(T1,T2\\)",
      "\\(T1,T^*1\\)",
      "\\(T^21,T^31\\)",
      "\\(T0,T^*0\\)"
    ],
    "en": [
      "What are the two BMO tests on constants in the classical \\(T1\\) theorem?",
      "Both the operator and its adjoint are tested.",
      "\\(T1,T2\\)",
      "\\(T1,T^*1\\)",
      "\\(T^21,T^31\\)",
      "\\(T0,T^*0\\)"
    ]
  },
  "fo07.duo.ch09.q02": {
    "source": [
      "실수선의 표준 Calderón–Zygmund 핵의 크기 조건은?",
      "차원 1에서 대각선 밖의 크기 상한은 \\(C/|x-y|\\)이다.",
      "\\(|K(x,y)|\\le C|x-y|\\)",
      "\\(|K(x,y)|\\le C|x-y|^2\\)",
      "\\(|K(x,y)|\\le C/|x-y|\\)",
      "\\(|K(x,y)|\\ge C/|x-y|\\)"
    ],
    "en": [
      "What is the standard size condition for a Calderón–Zygmund kernel on the real line?",
      "In dimension one the off-diagonal size bound is \\(C/|x-y|\\).",
      "\\(|K(x,y)|\\le C|x-y|\\)",
      "\\(|K(x,y)|\\le C|x-y|^2\\)",
      "\\(|K(x,y)|\\le C/|x-y|\\)",
      "\\(|K(x,y)|\\ge C/|x-y|\\)"
    ]
  },
  "fo07.duo.ch09.q03": {
    "source": [
      "연결된 정의역 \\(\\mathbb R\\)에서 BMO 반노름이 0인 국소 적분 가능 함수는 거의 모든 곳에서 어떤 함수와 일치하는가?",
      "모든 구간에서 평균 진동이 0이므로 상수이다.",
      "상수 함수",
      "임의의 유계 함수",
      "모든 선형 함수",
      "모든 주기 함수"
    ],
    "en": [
      "On \\(\\mathbb R\\), what must a locally integrable function with BMO seminorm zero agree with almost everywhere?",
      "Zero mean oscillation on every interval forces a constant.",
      "A constant function",
      "Any bounded function",
      "Every linear function",
      "Every periodic function"
    ]
  },
  "fo07.duo.ch09.q04": {
    "source": [
      "\\(I=(0,4)\\)에서 \\(b=6\\) on \\((0,1)\\), 나머지에서 \\(b=-2\\)이다. \\(b_I\\)에 대한 평균 절대 진동을 구하라. 답은 정수로 입력하라.",
      "평균은 0이고 \\((6+3\\cdot2)/4=3\\)이다."
    ],
    "en": [
      "On \\(I=(0,4)\\), let \\(b=6\\) on \\((0,1)\\) and \\(b=-2\\) elsewhere. Find the mean absolute oscillation about \\(b_I\\). Enter an integer.",
      "The mean is zero and \\((6+3\\cdot2)/4=3\\)."
    ]
  },
  "fo07.duo.ch09.q05": {
    "source": [
      "실수선에서 유계 함수는 항상 BMO에 속하지만, BMO 함수가 항상 본질적으로 유계인 것은 아니다.",
      "유계 함수의 평균 진동은 \\(2\\|b\\|_\\infty\\) 이하이다. 반대로 조건을 만족하지 않는 예로 \\(b(x)=\\log|x|\\)는 BMO에 속하지만 본질적으로 유계가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every bounded function on \\(\\mathbb R\\) belongs to BMO, but a BMO function need not be essentially bounded.",
      "The mean oscillation of a bounded function is at most \\(2\\|b\\|_\\infty\\). The function \\(b(x)=\\log|x|\\) is a standard example in BMO that is not essentially bounded.",
      "True",
      "False"
    ]
  },
  "fo07.duo.ch09.q06": {
    "source": [
      "\\(T\\)가 실수값 함수에 대해 실수인 연산자이고 \\(T^*=-T\\)이다. 표준 핵 조건과 약유계성이 주어졌을 때 어떤 추가 조건이면 T1 정리로 유계성을 얻는가?",
      "\\(T^*1=-T1\\)이므로 한 BMO 검사로 둘을 충족한다.",
      "\\(T0=0\\)",
      "\\(T1\\in\\mathrm{BMO}\\)",
      "\\(T1\\in L^1_{\\mathrm{loc}}\\)",
      "\\(T1\\)이 분포이다."
    ],
    "en": [
      "Let \\(T\\) be a real operator with \\(T^*=-T\\). Given the standard kernel conditions and weak boundedness, which additional condition yields boundedness by the T1 theorem?",
      "Since \\(T^*1=-T1\\), one BMO test implies the other.",
      "\\(T0=0\\)",
      "\\(T1\\in\\mathrm{BMO}\\)",
      "\\(T1\\in L^1_{\\mathrm{loc}}\\)",
      "\\(T1\\) is a distribution."
    ]
  },
  "fo07.duo.ch09.q07": {
    "source": [
      "\\(Tf(x)=xf(x)\\)를 실수선의 시험함수에서 정의한다. 대각선 밖 핵은 0이다. 어떤 설명이 옳은가?",
      "멀리 평행이동한 시험함수로 약유계성이 실패하며 \\(T1=x\\)도 BMO가 아니다.",
      "핵이 0이므로 연산자도 0이다.",
      "\\(L^2\\) 유계이다.",
      "두 BMO 검사를 만족한다.",
      "표준 핵 조건만으로는 \\(L^2\\) 유계성이 따르지 않는다."
    ],
    "en": [
      "Define \\(Tf(x)=xf(x)\\) on test functions on the real line. Its off-diagonal kernel is zero. Which statement is correct?",
      "Translating test functions far away violates weak boundedness, and \\(T1=x\\) is not BMO.",
      "The operator is zero because the kernel is zero.",
      "It is \\(L^2\\) bounded.",
      "It satisfies both BMO tests.",
      "Standard kernel conditions alone do not imply \\(L^2\\) boundedness."
    ]
  },
  "fo07.duo.ch09.q08": {
    "source": [
      "실수 Schwartz 함수 \\(a,b\\)에 대해 \\(Tf=a\\int bf\\)이다. \\(\\int a=2,\\ \\int b=-3,\\ \\int ab=4\\)일 때 \\(\\int (T1)(T^*1)\\)을 구하라. 답은 정수로 입력하라.",
      "\\(T1=-3a\\), \\(T^*1=2b\\)이므로 \\(-6\\cdot4=-24\\)이다."
    ],
    "en": [
      "For real Schwartz functions \\(a,b\\), let \\(Tf=a\\int bf\\). Given \\(\\int a=2,\\ \\int b=-3,\\ \\int ab=4\\), find \\(\\int (T1)(T^*1)\\). Enter an integer.",
      "We have \\(T1=-3a\\), \\(T^*1=2b\\), so the integral is \\(-6\\cdot4=-24\\)."
    ]
  },
  "fo07.duo.ch09.q09": {
    "source": [
      "\\(I=[0,1)\\), \\(J=[0,1/2)\\)로 두고, 각 구간 \\(K\\)에 대해 \\(h_K=|K|^{-1/2}(\\mathbf1_{K_L}-\\mathbf1_{K_R})\\)를 정의한다. \\(K_L,K_R\\)는 각각 왼쪽과 오른쪽 절반이다. \\(P f=2f_I h_I+3f_J h_J\\)이며 \\(f_K\\)는 \\(K\\)에서의 평균이다. \\(\\|P^2\\mathbf1_I\\|_2^2\\)을 구하라. 답은 정수로 입력하라.",
      "\\(P\\mathbf1_I=2h_I+3h_J\\)이다. 이 함수의 \\(I\\) 평균은 0, \\(J\\) 평균은 2이므로 \\(P^2\\mathbf1_I=6h_J\\)이고 \\(\\|h_J\\|_2=1\\)이다."
    ],
    "en": [
      "Let \\(I=[0,1)\\), \\(J=[0,1/2)\\), and define \\(h_K=|K|^{-1/2}(\\mathbf1_{K_L}-\\mathbf1_{K_R})\\), where \\(K_L,K_R\\) are the left and right halves. Set \\(P f=2f_I h_I+3f_J h_J\\), where \\(f_K\\) is the average over \\(K\\). Find \\(\\|P^2\\mathbf1_I\\|_2^2\\). Enter an integer.",
      "We have \\(P\\mathbf1_I=2h_I+3h_J\\). This has average zero on \\(I\\) and average 2 on \\(J\\), so \\(P^2\\mathbf1_I=6h_J\\), where \\(\\|h_J\\|_2=1\\)."
    ]
  }
});
