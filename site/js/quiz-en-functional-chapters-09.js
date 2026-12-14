// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa09.yosida.ch02.q01": {
    "source": [
      "완비 거리공간에서 가산 개의 열린 조밀집합의 교집합은?",
      "Baire 정리에 의해 조밀하다.",
      "항상 열린집합",
      "조밀집합",
      "항상 공집합",
      "항상 유한집합"
    ],
    "en": [
      "In a complete metric space, what must the intersection of countably many open dense sets be?",
      "It is dense by the Baire theorem.",
      "Always open",
      "Dense",
      "Always empty",
      "Always finite"
    ]
  },
  "fa09.yosida.ch02.q02": {
    "source": [
      "Banach 공간 \\(X\\)에서 연속 선형 범함수 \\(f_n\\)이 각 점에서 유계이다. 반드시 성립하는 것은?",
      "균등유계 원리에 의해 연산자 노름이 균등유계이다.",
      "\\(f_n\\to0\\)",
      "\\(f_n\\)은 모두 같다",
      "\\(\\sup_n\\|f_n\\|<\\infty\\)",
      "\\(X\\)는 유한차원이다"
    ],
    "en": [
      "Let continuous linear functionals \\(f_n\\) on a Banach space \\(X\\) be pointwise bounded. What must hold?",
      "The uniform boundedness principle gives a uniform bound on the operator norms.",
      "\\(f_n\\to0\\)",
      "All \\(f_n\\) are equal",
      "\\(\\sup_n\\|f_n\\|<\\infty\\)",
      "\\(X\\) is finite-dimensional"
    ]
  },
  "fa09.yosida.ch02.q03": {
    "source": [
      "Banach 공간 사이의 유계 선형 전단사 \\(T\\)에 대해 반드시 성립하는 것은?",
      "열린 사상 정리에 의해 역함수가 유계이다.",
      "역함수가 유계이다",
      "등거리사상이다",
      "노름이 1이다",
      "유한계수이다"
    ],
    "en": [
      "What must hold for a bounded linear bijection \\(T\\) between Banach spaces?",
      "The open mapping theorem implies that the inverse is bounded.",
      "Its inverse is bounded",
      "It is an isometry",
      "Its norm is 1",
      "It has finite rank"
    ]
  },
  "fa09.yosida.ch02.q04": {
    "source": [
      "\\(X=\\mathbb R^2\\)에 최대 노름을 주고 \\(f_n(x,y)=(-1)^n(2x-3y)\\)라 하자. \\(\\sup_n\\|f_n\\|\\)을 구하라. 답은 정수로 입력하라.",
      "삼각부등식으로 5 이하이고 \\((1,-1)\\)에서 절댓값 5를 얻는다."
    ],
    "en": [
      "Equip \\(X=\\mathbb R^2\\) with the maximum norm and let \\(f_n(x,y)=(-1)^n(2x-3y)\\). Find \\(\\sup_n\\|f_n\\|\\). Enter an integer.",
      "The triangle inequality gives an upper bound of 5, attained in absolute value at \\((1,-1)\\)."
    ]
  },
  "fa09.yosida.ch02.q05": {
    "source": [
      "모든 비어 있지 않은 완비 거리공간은 자기 자신 안에서 제1범주가 아니다.",
      "Baire 정리의 직접적인 귀결이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nonempty complete metric space is not meagre in itself.",
      "This is a direct consequence of the Baire theorem.",
      "True",
      "False"
    ]
  },
  "fa09.yosida.ch02.q06": {
    "source": [
      "바나흐 공간 사이의 유계 선형 사상 \\(T:X\\to Y\\)에 대해 대수적 몫공간 \\(Y/T(X)\\)의 차원이 \\(2\\)이다. 반드시 참인 것은?",
      "대수적 보공간 \\(F\\subset Y\\)를 잡으면 \\(Y=T(X)\\oplus F\\)이고 \\(F\\)는 유한차원이다. 유계 선형 전단사 \\(S:(X/\\ker T)\\oplus F\\to Y\\), \\(S([x],f)=Tx+f\\)의 역은 유계 역정리에 의해 연속이다. 따라서 \\(T(X)=S((X/\\ker T)\\oplus\\{0\\})\\)는 닫혀 있다.",
      "\\(T(X)\\)는 조밀하지만 닫혀 있지 않다.",
      "\\(\\ker T\\)의 차원은 \\(2\\)이다.",
      "\\(X\\)는 유한차원이다.",
      "\\(T(X)\\)는 \\(Y\\)에서 닫혀 있다."
    ],
    "en": [
      "Let \\(T:X\\to Y\\) be a bounded linear map between Banach spaces. The algebraic quotient \\(Y/T(X)\\) has dimension \\(2\\). What must be true?",
      "Choose an algebraic complement \\(F\\subset Y\\), so \\(Y=T(X)\\oplus F\\) and \\(F\\) is finite-dimensional. The bounded linear bijection \\(S:(X/\\ker T)\\oplus F\\to Y\\), \\(S([x],f)=Tx+f\\), has continuous inverse by the bounded inverse theorem. Thus \\(T(X)=S((X/\\ker T)\\oplus\\{0\\})\\) is closed.",
      "\\(T(X)\\) is dense but not closed.",
      "\\(\\ker T\\) has dimension \\(2\\).",
      "\\(X\\) is finite-dimensional.",
      "\\(T(X)\\) is closed in \\(Y\\)."
    ]
  },
  "fa09.yosida.ch02.q07": {
    "source": [
      "Banach 공간 \\(X,Y\\)와 모든 곳에서 정의된 선형사상 \\(T:X\\to Y\\)가 있다. 모든 \\(g\\in Y^*\\)에 대해 \\(gT\\)가 연속이다. 반드시 성립하는 것은?",
      "\\(x_n\\to x,Tx_n\\to y\\)이면 모든 \\(g\\)에 대해 \\(g(y-Tx)=0\\)이다. Hahn–Banach로 \\(y=Tx\\), 닫힌 그래프 정리로 유계이다.",
      "단사이다",
      "유계이다",
      "전사이다",
      "콤팩트이다"
    ],
    "en": [
      "Let \\(X,Y\\) be Banach spaces and \\(T:X\\to Y\\) an everywhere-defined linear map. Suppose \\(gT\\) is continuous for every \\(g\\in Y^*\\). What must hold?",
      "If \\(x_n\\to x,Tx_n\\to y\\), then \\(g(y-Tx)=0\\) for every \\(g\\). Hahn–Banach gives \\(y=Tx\\), and the closed graph theorem gives boundedness.",
      "Injective",
      "Bounded",
      "Surjective",
      "Compact"
    ]
  },
  "fa09.yosida.ch02.q08": {
    "source": [
      "Banach 공간에서 선형 범함수족 \\(f_n\\)에 대해 \\(|f_n(x)|\\le 12\\)가 모든 \\(\\|x-a\\|<3\\)에서 성립한다. 이 정보만으로 보장되는 최적의 공통 노름 상계는? 답은 정수로 입력하라.",
      "\\(a\\pm h\\)에서 빼면 \\(|f_n(h)|\\le12\\)이다. 반지름 3에 접근하면 노름은 4 이하이다. \\(a=0,f(x)=4x\\)로 최적이다."
    ],
    "en": [
      "For a family of linear functionals \\(f_n\\) on a Banach space, suppose \\(|f_n(x)|\\le12\\) whenever \\(\\|x-a\\|<3\\). What is the sharp universal common norm bound from this information alone? Enter an integer.",
      "Subtract the values at \\(a\\pm h\\) to obtain \\(|f_n(h)|\\le12\\). Let the radius approach 3 to get 4. Equality is attained with \\(a=0,f(x)=4x\\)."
    ]
  },
  "fa09.yosida.ch02.q09": {
    "source": [
      "실 Banach 공간 \\(X\\)의 유계 선형 연산자 \\(T:X\\to X\\)에 대해, 각 벡터를 소멸시키는 \\(T\\)의 양의 거듭제곱이 존재한다. \\(\\dim\\ker T^2=\\dim\\ker T^3=5\\)라면 \\(\\dim X\\)를 구하라. 답은 정수로 입력하라.",
      "유한 차원이 같으므로 \\(\\ker T^2=\\ker T^3\\)이다. \\(T\\) 아래에서 역상을 취하면 이후 핵들도 모두 같다. 모든 벡터가 핵들의 합집합에 속하므로 \\(X=\\ker T^2\\)이고 차원은 \\(5\\)이다. Baire 정리로도 닫힌 핵 중 하나가 \\(X\\) 전체라는 점을 확인할 수 있다."
    ],
    "en": [
      "Let \\(X\\) be a real Banach space and \\(T:X\\to X\\) bounded and linear. Every vector is killed by some positive power of \\(T\\). If \\(\\dim\\ker T^2=\\dim\\ker T^3=5\\), what is \\(\\dim X\\)? Enter an integer.",
      "The equal finite dimensions give \\(\\ker T^2=\\ker T^3\\), and taking inverse images under \\(T\\) shows the sequence of kernels stays constant. Since every vector lies in that union, \\(X=\\ker T^2\\) and has dimension \\(5\\). Equivalently Baire ensures one of the closed kernels already equals \\(X\\)."
    ]
  },
  "fa09.yosida.ch06.q01": {
    "source": [
      "\\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)\\,dx\\)로 정의한다. Schwartz 함수의 \\(f\\prime\\)의 변환은?",
      "부분적분으로 경계항이 사라진다.",
      "\\(-i\\xi\\widehat f\\)",
      "\\(i\\xi\\widehat f\\)",
      "\\(\\xi^2\\widehat f\\)",
      "\\(\\widehat f\\)"
    ],
    "en": [
      "Use \\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)\\,dx\\). What is the transform of \\(f\\prime\\) for a Schwartz function?",
      "Integration by parts eliminates the boundary term.",
      "\\(-i\\xi\\widehat f\\)",
      "\\(i\\xi\\widehat f\\)",
      "\\(\\xi^2\\widehat f\\)",
      "\\(\\widehat f\\)"
    ]
  },
  "fa09.yosida.ch06.q02": {
    "source": [
      "열방정식 \\(u_t=3u_{xx}\\)의 공간 Fourier 변환에서 초기값에 곱해지는 인자는?",
      "변환된 방정식은 \\(\\partial_t\\widehat u=-3\\xi^2\\widehat u\\)이다.",
      "\\(e^{3t\\xi^2}\\)",
      "\\(e^{-3t\\xi}\\)",
      "\\(e^{-3t\\xi^2}\\)",
      "\\(e^{-t}\\)"
    ],
    "en": [
      "For the heat equation \\(u_t=3u_{xx}\\), what factor multiplies the initial spatial Fourier transform?",
      "The transformed equation is \\(\\partial_t\\widehat u=-3\\xi^2\\widehat u\\).",
      "\\(e^{3t\\xi^2}\\)",
      "\\(e^{-3t\\xi}\\)",
      "\\(e^{-3t\\xi^2}\\)",
      "\\(e^{-t}\\)"
    ]
  },
  "fa09.yosida.ch06.q03": {
    "source": [
      "\\(f,g\\)가 Schwartz 함수일 때 위와 같은 비정규화 Fourier 변환에서 \\(\\widehat{f*g}\\)는?",
      "Fubini 정리와 변수 치환으로 곱이 된다.",
      "\\(\\widehat f\\widehat g\\)",
      "\\(\\widehat f+\\widehat g\\)",
      "\\(\\widehat f*\\widehat g\\)",
      "\\(0\\)"
    ],
    "en": [
      "For Schwartz functions \\(f,g\\), under the unnormalized transform \\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)dx\\), what is \\(\\widehat{f*g}\\)?",
      "Fubini and a change of variables give the product.",
      "\\(\\widehat f\\widehat g\\)",
      "\\(\\widehat f+\\widehat g\\)",
      "\\(\\widehat f*\\widehat g\\)",
      "\\(0\\)"
    ]
  },
  "fa09.yosida.ch06.q04": {
    "source": [
      "\\(f\\)가 Schwartz 함수이고 \\(\\int f(x)dx=-3\\)이다. \\(\\widehat{2f}(0)\\)을 구하라. 변환은 \\(\\widehat h(\\xi)=\\int e^{-ix\\xi}h(x)dx\\)이다. 답은 정수로 입력하라.",
      "영 주파수에서는 적분의 두 배이다."
    ],
    "en": [
      "Let \\(f\\) be Schwartz with \\(\\int f(x)dx=-3\\). Find \\(\\widehat{2f}(0)\\), using \\(\\widehat h(\\xi)=\\int e^{-ix\\xi}h(x)dx\\). Enter an integer.",
      "At zero frequency the value is twice the integral."
    ]
  },
  "fa09.yosida.ch06.q05": {
    "source": [
      "\\(\\mathbb R\\) 위의 실숫값 짝수 Schwartz 함수는 적분 핵 \\(e^{-ix\\xi}\\)를 쓰는 푸리에 변환에서도 실숫값을 갖는다.",
      "허수부는 홀수이고 적분 가능한 함수 \\(-f(x)\\sin(x\\xi)\\)의 적분이므로 \\(0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a real-valued even Schwartz function on \\(\\mathbb R\\), its Fourier transform under the kernel \\(e^{-ix\\xi}\\) is real-valued.",
      "The imaginary part is the integral of \\(-f(x)\\sin(x\\xi)\\), an odd integrable function, so it vanishes.",
      "True",
      "False"
    ]
  },
  "fa09.yosida.ch06.q06": {
    "source": [
      "Schwartz 함수 \\(g\\)에 대해 \\(u\\prime=g\\)인 Schwartz 함수 \\(u\\)가 존재할 필요충분조건은?",
      "필요성은 적분으로 얻는다. 적분이 0이면 \\(u(x)=\\int_{-\\infty}^x g(s)ds\\)는 양쪽 꼬리에서 급감소하며 모든 도함수도 급감소한다.",
      "\\(g(0)=0\\)",
      "\\(g\\)가 짝함수",
      "\\(\\int xg(x)dx=0\\)",
      "\\(\\int g(x)dx=0\\)"
    ],
    "en": [
      "For Schwartz \\(g\\), what is necessary and sufficient for a Schwartz solution of \\(u\\prime=g\\)?",
      "Necessity follows by integration. If the integral vanishes, \\(u(x)=\\int_{-\\infty}^x g(s)ds\\) decays rapidly at both tails, as do all its derivatives.",
      "\\(g(0)=0\\)",
      "\\(g\\) is even",
      "\\(\\int xg(x)dx=0\\)",
      "\\(\\int g(x)dx=0\\)"
    ]
  },
  "fa09.yosida.ch06.q07": {
    "source": [
      "\\(L^2(\\mathbb R)\\)에서 분포 의미로 \\(u\\prime\\prime+u=0\\)을 만족하는 해는?",
      "\\((1-\\xi^2)\\widehat u=0\\)이므로 변환은 두 점 밖에서 0이다. Plancherel 정리와 두 점의 측도 0으로 \\(u=0\\)이다.",
      "모든 사인함수",
      "\\(0\\)만",
      "모든 코사인함수",
      "모든 상수함수"
    ],
    "en": [
      "What are the distributional solutions in \\(L^2(\\mathbb R)\\) of \\(u\\prime\\prime+u=0\\)?",
      "The equation \\((1-\\xi^2)\\widehat u=0\\) forces the transform to vanish outside two points. Plancherel and their zero measure imply \\(u=0\\).",
      "All sine functions",
      "Only \\(0\\)",
      "All cosine functions",
      "All constant functions"
    ]
  },
  "fa09.yosida.ch06.q08": {
    "source": [
      "\\(g\\)가 Schwartz 함수이고 \\(\\int g=0,\\ \\int xg(x)dx=0,\\ \\int x^2g(x)dx=12\\)이다. Schwartz 해 \\(u\\prime\\prime=g\\)의 \\(\\int u\\)를 구하라. 답은 정수로 입력하라.",
      "두 모멘트 소멸로 두 번 원시함수를 취해 Schwartz 해를 얻는다. 두 번 부분적분하면 \\(12=2\\int u\\)이다. 동차해인 일차함수 중 Schwartz 함수는 0뿐이다."
    ],
    "en": [
      "Let \\(g\\) be Schwartz with \\(\\int g=0,\\ \\int xg(x)dx=0,\\ \\int x^2g(x)dx=12\\). Find \\(\\int u\\) for the Schwartz solution of \\(u\\prime\\prime=g\\). Enter an integer.",
      "The two vanishing moments permit two Schwartz antiderivatives. Integrating by parts twice gives \\(12=2\\int u\\). The only affine Schwartz function is zero."
    ]
  },
  "fa09.yosida.ch06.q09": {
    "source": [
      "\\(u_t=u_{xx}\\), \\(u(0,x)=f(x)\\)이고 \\(f\\)는 Schwartz 함수이다. \\(\\int f=-2,\\ \\int x^2f=5\\)일 때 열핵으로 얻은 해의 \\(t=3\\)에서의 이차 모멘트는? 답은 정수로 입력하라.",
      "질량은 보존된다. 두 번 부분적분하면 이차 모멘트의 시간 미분은 \\(2\\int u=-4\\)이다. 따라서 \\(5-12=-7\\)이다."
    ],
    "en": [
      "Let \\(u_t=u_{xx}\\), \\(u(0,x)=f(x)\\), with Schwartz \\(f\\). Given \\(\\int f=-2,\\ \\int x^2f=5\\), find the second moment at \\(t=3\\) of the heat-kernel solution. Enter an integer.",
      "Mass is conserved. Two integrations by parts give the time derivative of the second moment as \\(2\\int u=-4\\). Thus it is \\(5-12=-7\\)."
    ]
  }
});
