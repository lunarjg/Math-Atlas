// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fi01.roman.ch02.q01": {
    "source": [
      "\\(\\mathbb Q(\\sqrt{7})\\)의 유리수체 위 기저는?",
      "\\(X^2-7\\)은 유리수 근이 없는 이차식이다.",
      "\\(\\{1\\}\\)",
      "\\(\\{1,\\sqrt7\\}\\)",
      "\\(\\{1,7\\}\\)",
      "\\(\\{1,\\sqrt7,7\\}\\)"
    ],
    "en": [
      "Which is a basis of \\(\\mathbb Q(\\sqrt{7})\\) over the rationals?",
      "The quadratic \\(X^2-7\\) has no rational root.",
      "\\(\\{1\\}\\)",
      "\\(\\{1,\\sqrt7\\}\\)",
      "\\(\\{1,7\\}\\)",
      "\\(\\{1,\\sqrt7,7\\}\\)"
    ]
  },
  "fi01.roman.ch02.q02": {
    "source": [
      "\\(\\mathbb Q(\\sqrt{11})\\)에서 \\((\\sqrt{11}+1)^{-1}\\)은?",
      "켤레를 이용하면 분모가 \\(11-1=10\\)이다.",
      "\\((\\sqrt{11}+1)/10\\)",
      "\\((\\sqrt{11}-1)/12\\)",
      "\\((\\sqrt{11}-1)/10\\)",
      "\\((1-\\sqrt{11})/10\\)"
    ],
    "en": [
      "What is \\((\\sqrt{11}+1)^{-1}\\) in \\(\\mathbb Q(\\sqrt{11})\\)?",
      "Rationalizing gives denominator \\(11-1=10\\).",
      "\\((\\sqrt{11}+1)/10\\)",
      "\\((\\sqrt{11}-1)/12\\)",
      "\\((\\sqrt{11}-1)/10\\)",
      "\\((1-\\sqrt{11})/10\\)"
    ]
  },
  "fi01.roman.ch02.q03": {
    "source": [
      "\\([\\mathbb Q(\\sqrt[5]{3}):\\mathbb Q]\\)를 구하라. 답은 정수로 입력하라.",
      "\\(X^5-3\\)은 소수 3에 대한 Eisenstein 판정법으로 기약이다."
    ],
    "en": [
      "Compute \\([\\mathbb Q(\\sqrt[5]{3}):\\mathbb Q]\\). Enter an integer.",
      "The polynomial \\(X^5-3\\) is irreducible by Eisenstein at 3."
    ]
  },
  "fi01.roman.ch02.q04": {
    "source": [
      "초월원 \\(t\\)에 대해 \\(\\mathbb Q(t)\\)에서 유리수체 위 대수적인 원소는?",
      "비상수 유리함수 \\(r(t)\\)에 대해 \\(t\\)는 \\(\\mathbb Q(r(t))\\) 위 대수적이다. 따라서 \\(r(t)\\)가 대수적이면 모순이다.",
      "\\(t^2\\)",
      "\\(1/t\\)",
      "\\(t/(t+1)\\)",
      "\\(3/7\\)"
    ],
    "en": [
      "For transcendental \\(t\\), which element of \\(\\mathbb Q(t)\\) is algebraic over the rationals?",
      "For a nonconstant rational function \\(r(t)\\), the element \\(t\\) is algebraic over \\(\\mathbb Q(r(t))\\). Algebraicity of \\(r(t)\\) would contradict transcendence.",
      "\\(t^2\\)",
      "\\(1/t\\)",
      "\\(t/(t+1)\\)",
      "\\(3/7\\)"
    ]
  },
  "fi01.roman.ch02.q05": {
    "source": [
      "\\(\\mathbb Q(\\sqrt{2},\\sqrt{8})\\)는 유리수체 위 차수 4이다.",
      "\\(\\sqrt8=2\\sqrt2\\)이므로 차수는 2이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The degree of \\(\\mathbb Q(\\sqrt{2},\\sqrt{8})\\) over the rationals is 4.",
      "Since \\(\\sqrt8=2\\sqrt2\\), the degree is 2.",
      "True",
      "False"
    ]
  },
  "fi01.roman.ch02.q06": {
    "source": [
      "실수 \\(\\alpha=\\sqrt[3]{2}\\)에 대해 \\(\\beta=(1+\\alpha)/(1-\\alpha)\\)라 하자. \\(\\beta\\)의 \\(\\mathbb Q\\) 위 최소다항식은?",
      "\\(\\alpha=(\\beta-1)/(\\beta+1)\\)이므로 \\(\\mathbb Q(\\beta)=\\mathbb Q(\\alpha)\\)이고 차수는 \\(3\\)이다. \\((\\beta-1)^3=2(\\beta+1)^3\\)을 정리한 일계수 삼차식은 최소다항식이다.",
      "\\(X^3+9X^2+3X+3\\)",
      "\\(X^3-9X^2+3X-3\\)",
      "\\(X^3+3X^2+9X+3\\)",
      "\\(X^3-2\\)"
    ],
    "en": [
      "For real \\(\\alpha=\\sqrt[3]{2}\\), set \\(\\beta=(1+\\alpha)/(1-\\alpha)\\). What is the minimal polynomial of \\(\\beta\\) over \\(\\mathbb Q\\)?",
      "Since \\(\\alpha=(\\beta-1)/(\\beta+1)\\), the two elements generate the same cubic field. Expanding \\((\\beta-1)^3=2(\\beta+1)^3\\) gives the required monic cubic.",
      "\\(X^3+9X^2+3X+3\\)",
      "\\(X^3-9X^2+3X-3\\)",
      "\\(X^3+3X^2+9X+3\\)",
      "\\(X^3-2\\)"
    ]
  },
  "fi01.roman.ch02.q07": {
    "source": [
      "\\(K=\\mathbb Q(\\sqrt2+\\sqrt3)\\)의 유리수체 위 차수를 구하라. 답은 정수로 입력하라.",
      "생성원의 역수는 \\(\\sqrt3-\\sqrt2\\)이므로 두 제곱근이 모두 속한다. \\(\\sqrt3\\notin\\mathbb Q(\\sqrt2)\\)는 \\((a+b\\sqrt2)^2=3\\)에서 \\(ab=0\\)으로 확인된다. 탑 법칙으로 4이다."
    ],
    "en": [
      "Find the degree of \\(K=\\mathbb Q(\\sqrt2+\\sqrt3)\\) over the rationals. Enter an integer.",
      "The inverse of the generator is \\(\\sqrt3-\\sqrt2\\), so both radicals belong to the field. Comparing coefficients in \\((a+b\\sqrt2)^2=3\\) forces \\(ab=0\\), ruling out rational \\(a,b\\). The tower law gives 4."
    ]
  },
  "fi01.roman.ch02.q08": {
    "source": [
      "유한 확대 \\(E/F\\)의 차수가 15이고 \\(a,b\\in E\\)의 최소다항식 차수가 각각 3, 5이다. 반드시 성립하는 것은?",
      "\\([F(a,b):F]\\)는 3과 5의 공배수이며 15의 약수이다.",
      "\\(F(a)=F(b)\\)",
      "\\(F(a,b)=E\\)",
      "\\(b\\in F(a)\\)",
      "\\(a\\in F(b)\\)"
    ],
    "en": [
      "Let \\([E:F]=15\\) and let \\(a,b\\in E\\) have minimal polynomial degrees 3 and 5. What must hold?",
      "The degree \\([F(a,b):F]\\) is a common multiple of 3 and 5 and divides 15.",
      "\\(F(a)=F(b)\\)",
      "\\(F(a,b)=E\\)",
      "\\(b\\in F(a)\\)",
      "\\(a\\in F(b)\\)"
    ]
  },
  "fi01.roman.ch02.q09": {
    "source": [
      "초월원 \\(t\\)에 대해 \\([\\mathbb Q(t):\\mathbb Q(t^6+t^2)]\\)를 구하라. 답은 정수로 입력하라.",
      "\\(Y\\)가 독립 변수이면 \\(X^6+X^2-Y\\)는 \\(\\mathbb Q[X,Y]\\)에서 기약이다. \\(Y\\)에 관한 일차식이고 최고차 계수가 단위이기 때문이다. Gauss 보조정리로 \\(\\mathbb Q(Y)[X]\\)에서도 기약이며 \\(Y=t^6+t^2\\)로 치환한다."
    ],
    "en": [
      "For transcendental \\(t\\), compute \\([\\mathbb Q(t):\\mathbb Q(t^6+t^2)]\\). Enter an integer.",
      "For an independent variable \\(Y\\), the polynomial \\(X^6+X^2-Y\\) is irreducible in \\(\\mathbb Q[X,Y]\\), being linear in \\(Y\\) with unit leading coefficient. Gauss’s lemma gives irreducibility over \\(\\mathbb Q(Y)\\); substitute \\(Y=t^6+t^2\\)."
    ]
  },
  "fi01.roman.ch03.q01": {
    "source": [
      "\\(\\mathbb Q(\\sqrt{-7})\\)에서 \\(\\mathbb C\\)로 가는 유리수체 매장의 생성원 상으로 가능한 것은?",
      "상은 \\(X^2+7\\)의 근이어야 한다.",
      "\\(7\\)",
      "\\(\\sqrt7\\)",
      "\\(-i\\sqrt7\\)",
      "\\(0\\)"
    ],
    "en": [
      "Which can be the image of the generator under a rational-field embedding of \\(\\mathbb Q(\\sqrt{-7})\\) into \\(\\mathbb C\\)?",
      "The image must be a root of \\(X^2+7\\).",
      "\\(7\\)",
      "\\(\\sqrt7\\)",
      "\\(-i\\sqrt7\\)",
      "\\(0\\)"
    ]
  },
  "fi01.roman.ch03.q02": {
    "source": [
      "\\(F=\\mathbb F_3(t)\\)에서 \\(t\\)는 초월원이다. 다음 중 비분리 기약다항식은?",
      "\\(X^3-t\\)는 \\(t\\)에 대한 Eisenstein 판정법으로 기약이고 도함수가 0이다. 나머지는 도함수와 공통근이 없다.",
      "\\(X^3-t\\)",
      "\\(X^2-t\\)",
      "\\(X^3-X-t\\)",
      "\\(X-t\\)"
    ],
    "en": [
      "Let \\(F=\\mathbb F_3(t)\\) with transcendental \\(t\\). Which is an inseparable irreducible polynomial?",
      "The polynomial \\(X^3-t\\) is Eisenstein at \\(t\\) and has zero derivative. The others have no common root with their derivatives.",
      "\\(X^3-t\\)",
      "\\(X^2-t\\)",
      "\\(X^3-X-t\\)",
      "\\(X-t\\)"
    ]
  },
  "fi01.roman.ch03.q03": {
    "source": [
      "\\(\\mathbb F_{2^7}\\)에서 그 대수적 폐포로 가는 \\(\\mathbb F_2\\)-매장의 수는? 답은 정수로 입력하라.",
      "유한체 확대는 분리적이며 차수는 7이다."
    ],
    "en": [
      "How many \\(\\mathbb F_2\\)-embeddings of \\(\\mathbb F_{2^7}\\) into its algebraic closure are there? Enter an integer.",
      "Finite field extensions are separable, and this extension has degree 7."
    ]
  },
  "fi01.roman.ch03.q04": {
    "source": [
      "표수 5인 체 위 기약다항식 \\(f\\)가 비분리적일 필요충분조건은?",
      "기약성이 있으므로 중근 조건 \\(\\gcd(f,f^{\\prime})\\ne1\\)은 \\(f^{\\prime}=0\\)과 동치이다.",
      "\\(f(0)=0\\)",
      "\\(f^{\\prime}=0\\)",
      "\\(\\deg f=2\\)",
      "\\(f^{\\prime}=1\\)"
    ],
    "en": [
      "For an irreducible polynomial \\(f\\) over a field of characteristic 5, what is equivalent to inseparability?",
      "By irreducibility, the repeated-root condition \\(\\gcd(f,f^{\\prime})\\ne1\\) is equivalent to \\(f^{\\prime}=0\\).",
      "\\(f(0)=0\\)",
      "\\(f^{\\prime}=0\\)",
      "\\(\\deg f=2\\)",
      "\\(f^{\\prime}=1\\)"
    ]
  },
  "fi01.roman.ch03.q05": {
    "source": [
      "표수 0인 체의 모든 유한 확대는 분리적이다.",
      "비상수 기약다항식의 도함수는 0이 아니고 차수가 더 낮으므로 서로소이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every finite extension of a characteristic-zero field is separable.",
      "The derivative of a nonconstant irreducible polynomial is nonzero and has smaller degree, so they are coprime.",
      "True",
      "False"
    ]
  },
  "fi01.roman.ch03.q06": {
    "source": [
      "표수 \\(3\\)인 체의 유한 확대 \\(K\\subset M\\subset L\\)에서 \\([L:K]=54\\), \\([M:K]=6\\)이다. \\(K\\)의 대수적 폐포로의 \\(K\\)-매장은 \\(L\\)에서 \\(6\\)개, \\(M\\)에서 \\(2\\)개이다. \\(( [L:M]_{\\mathrm{sep}},[L:M]_{\\mathrm{insep}} )\\)는?",
      "분리 차수는 탑에서 곱해지므로 \\([L:M]_{\\mathrm{sep}}=6/2=3\\)이다. 전체 차수는 \\(54/6=9\\)이고, 이를 분리 차수로 나누면 비분리 차수는 \\(3\\)이다.",
      "\\((1,9)\\)",
      "\\((3,1)\\)",
      "\\((9,1)\\)",
      "\\((3,3)\\)"
    ],
    "en": [
      "In a finite tower \\(K\\subset M\\subset L\\) of characteristic \\(3\\), let \\([L:K]=54\\) and \\([M:K]=6\\). There are \\(6\\) embeddings of \\(L\\) and \\(2\\) embeddings of \\(M\\) over \\(K\\) into an algebraic closure. What is \\(( [L:M]_{\\mathrm{sep}},[L:M]_{\\mathrm{insep}} )\\)?",
      "Separable degrees multiply in a tower, so \\([L:M]_{\\mathrm{sep}}=6/2=3\\). The ordinary degree is \\(54/6=9\\), hence the inseparable degree is \\(9/3=3\\).",
      "\\((1,9)\\)",
      "\\((3,1)\\)",
      "\\((9,1)\\)",
      "\\((3,3)\\)"
    ]
  },
  "fi01.roman.ch03.q07": {
    "source": [
      "\\(K=\\mathbb F_5(t)\\), \\(L=K(t^{1/5},\\sqrt2)\\)라 하자. \\(t\\)는 초월원이고 근들은 대수적 폐포에서 택한다. \\(L/K\\)의 매장 수를 구하라. 답은 정수로 입력하라.",
      "\\(t^{1/5}\\)는 유일한 상을 갖는다. \\(K(t^{1/5})\\)는 유리함수체이고 상수체는 \\(\\mathbb F_5\\)이다. 2는 그 상수체에서 제곱이 아니므로 이차 분리 확대가 남아 두 매장이 존재한다."
    ],
    "en": [
      "Let \\(K=\\mathbb F_5(t)\\) and \\(L=K(t^{1/5},\\sqrt2)\\), with transcendental \\(t\\) and roots chosen in an algebraic closure. Count the embeddings of \\(L\\) over \\(K\\) into that closure. Enter an integer.",
      "The element \\(t^{1/5}\\) has a unique image. The field \\(K(t^{1/5})\\) is rational with constant field \\(\\mathbb F_5\\). Since 2 is not a square there, the remaining quadratic extension is separable and gives two embeddings."
    ]
  },
  "fi01.roman.ch03.q08": {
    "source": [
      "표수 2인 유한 확대 \\(L/K\\)의 차수가 12이고 매장 수가 3이다. 반드시 성립하는 것은?",
      "최대 분리 부분확대 \\(S/K\\)의 차수는 3이고 \\(L/S\\)는 순수 비분리 차수 4이다.",
      "전체 확대는 분리적이다.",
      "전체 확대는 순수 비분리적이다.",
      "차수 3인 분리 중간체가 존재한다.",
      "차수 12인 분리 중간체가 존재한다."
    ],
    "en": [
      "A finite extension \\(L/K\\) in characteristic 2 has degree 12 and three embeddings into an algebraic closure. What must hold?",
      "The maximal separable subextension \\(S/K\\) has degree 3, and \\(L/S\\) is purely inseparable of degree 4.",
      "The entire extension is separable.",
      "The entire extension is purely inseparable.",
      "A separable intermediate field of degree 3 exists.",
      "A separable intermediate field of degree 12 exists."
    ]
  },
  "fi01.roman.ch03.q09": {
    "source": [
      "\\(K=\\mathbb F_2(s,t)\\)에서 \\(s,t\\)는 대수적으로 독립이다. \\(L=K(\\sqrt{s},\\sqrt{t})\\)의 비분리 차수를 구하라. 답은 정수로 입력하라.",
      "먼저 \\(X^2-s\\)는 \\(s\\)에 대해 Eisenstein이다. 다음 체는 \\(\\mathbb F_2(\\sqrt{s},t)\\)이고 \\(X^2-t\\)는 \\(t\\)에 대해 Eisenstein이다. 두 확대 모두 순수 비분리이므로 차수의 곱 4가 답이다."
    ],
    "en": [
      "Let \\(K=\\mathbb F_2(s,t)\\) with algebraically independent \\(s,t\\). Find the inseparable degree of \\(L=K(\\sqrt{s},\\sqrt{t})\\). Enter an integer.",
      "First \\(X^2-s\\) is Eisenstein at \\(s\\). Over the resulting field \\(\\mathbb F_2(\\sqrt{s},t)\\), the polynomial \\(X^2-t\\) is Eisenstein at \\(t\\). Both extensions are purely inseparable, giving degree 4."
    ]
  }
});
