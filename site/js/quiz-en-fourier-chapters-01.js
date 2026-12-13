// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fo01.stein.ch07.q01": {
    "source": [
      "\\(G=\\mathbb Z/4\\mathbb Z\\)에서 \\(\\hat f(k)=\\sum_x f(x)e^{-2\\pi ikx/4}\\)이다. \\(f=(1,0,2,0)\\)일 때 \\(\\hat f(1)\\)은?",
      "\\(1+2(-1)=-1\\)이다.",
      "\\(3\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(-3\\)"
    ],
    "en": [
      "On \\(G=\\mathbb Z/4\\mathbb Z\\), let \\(\\hat f(k)=\\sum_x f(x)e^{-2\\pi ikx/4}\\). For \\(f=(1,0,2,0)\\), what is \\(\\hat f(1)\\)?",
      "The sum is \\(1+2(-1)=-1\\).",
      "\\(3\\)",
      "\\(-1\\)",
      "\\(1\\)",
      "\\(-3\\)"
    ]
  },
  "fo01.stein.ch07.q02": {
    "source": [
      "\\(\\mathbb Z/5\\mathbb Z\\)에서 비정규화 Fourier 변환을 사용한다. \\(f=(2,1,0,0,-1)\\)이면 \\(\\sum_k|\\hat f(k)|^2\\)는? 답은 정수로 입력하라.",
      "Parseval 등식으로 \\(5(4+1+1)=30\\)이다."
    ],
    "en": [
      "Use the unnormalized Fourier transform on \\(\\mathbb Z/5\\mathbb Z\\). For \\(f=(2,1,0,0,-1)\\), find \\(\\sum_k|\\hat f(k)|^2\\). Enter an integer.",
      "Parseval gives \\(5(4+1+1)=30\\)."
    ]
  },
  "fo01.stein.ch07.q03": {
    "source": [
      "\\(\\mathbb Z/6\\mathbb Z\\)에서 \\(f(x)=e^{2\\pi i2x/6}\\)이다. 비정규화 Fourier 변환에서 음의 지수 관례를 쓰면 유일한 비영 계수의 위치는?",
      "문자 직교성으로 \\(k=2\\)에서만 합이 6이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    "en": [
      "On \\(\\mathbb Z/6\\mathbb Z\\), let \\(f(x)=e^{2\\pi i2x/6}\\). Using the negative-exponent convention for the unnormalized Fourier transform, where is its only nonzero coefficient?",
      "Character orthogonality gives a sum of 6 only at \\(k=2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "fo01.stein.ch07.q04": {
    "source": [
      "\\(G=\\mathbb Z/8\\mathbb Z\\)에서 \\(f\\)는 짝수 잉여류의 지시함수이다. 비정규화 Fourier 변환의 비영 계수 개수는? 답은 정수로 입력하라.",
      "부분군의 소멸자는 \\(k=0,4\\)로 이루어진다."
    ],
    "en": [
      "On \\(G=\\mathbb Z/8\\mathbb Z\\), let \\(f\\) be the indicator of the even residues. How many unnormalized Fourier coefficients are nonzero? Enter an integer.",
      "The annihilator of the subgroup consists of \\(k=0,4\\)."
    ]
  },
  "fo01.stein.ch07.q05": {
    "source": [
      "유한 아벨군에서 비정규화 Fourier 변환과 합으로 정의한 합성곱은 \\(\\widehat{f*g}=\\hat f\\hat g\\)를 만족한다.",
      "이중합에서 \\(x=y+z\\)로 치환하고 문자의 곱셈성을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a finite abelian group, the unnormalized Fourier transform and convolution defined by summation satisfy \\(\\widehat{f*g}=\\hat f\\hat g\\).",
      "Substitute \\(x=y+z\\) in the double sum and use multiplicativity of characters.",
      "True",
      "False"
    ]
  },
  "fo01.stein.ch07.q06": {
    "source": [
      "\\(\\mathbb Z/12\\mathbb Z\\)에서 \\(f(x+4)=f(x)\\)이고 \\(f(x+2)=-f(x)\\)이다. 가능한 모든 비정규화 푸리에 지지집합을 포함하는 가장 작은 집합은?",
      "비영 계수의 지표 \\(k\\)는 \\(e^{2\\pi i4k/12}=1\\), \\(e^{2\\pi i2k/12}=-1\\)을 만족해야 한다. 두 조건의 공통해는 \\(3,9\\)이고 각 경우 해당 주파수의 지표 \\(e^{2\\pi ikx/12}\\)를 취하면 실제로 나타난다.",
      "\\(\\{0,6\\}\\)",
      "\\(\\{0,3,6,9\\}\\)",
      "\\(\\{3\\}\\)",
      "\\(\\{3,9\\}\\)"
    ],
    "en": [
      "On \\(\\mathbb Z/12\\mathbb Z\\), suppose \\(f(x+4)=f(x)\\) and \\(f(x+2)=-f(x)\\). What is the smallest set containing every possible support of its unnormalized Fourier transform?",
      "A nonzero coefficient requires \\(e^{2\\pi i4k/12}=1\\) and \\(e^{2\\pi i2k/12}=-1\\). Their common solutions are \\(3,9\\), and each occurs by taking the corresponding character \\(e^{2\\pi ikx/12}\\).",
      "\\(\\{0,6\\}\\)",
      "\\(\\{0,3,6,9\\}\\)",
      "\\(\\{3\\}\\)",
      "\\(\\{3,9\\}\\)"
    ]
  },
  "fo01.stein.ch07.q07": {
    "source": [
      "\\(\\mathbb Z/12\\mathbb Z\\)의 복소 함수공간에서 \\(Sf(x)=f(x-1)\\)라 하자. \\(T=(I+S+S^2)(I-S^2)\\)의 핵의 복소 차원은?",
      "푸리에 기저에서 \\(S\\)의 고윳값은 서로 다른 12제곱근이다. 첫 인자는 원시 세제곱근 두 개에서, 둘째 인자는 \\(1,-1\\)에서 소멸한다. 네 값은 서로 다르므로 핵의 차원은 \\(4\\)이다.",
      "\\(4\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(8\\)"
    ],
    "en": [
      "On the complex function space on \\(\\mathbb Z/12\\mathbb Z\\), set \\(Sf(x)=f(x-1)\\). What is the complex dimension of the kernel of \\(T=(I+S+S^2)(I-S^2)\\)?",
      "In the Fourier basis the eigenvalues of \\(S\\) are the distinct twelfth roots of unity. The first factor vanishes at the two primitive cube roots, and the second at \\(1,-1\\). These are four distinct eigenvalues, so the kernel has dimension \\(4\\).",
      "\\(4\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(8\\)"
    ]
  },
  "fo01.stein.ch07.q08": {
    "source": [
      "\\(\\mathbb Z/9\\mathbb Z\\)에서 \\(f\\)는 \\(\\{0,1,3\\}\\)의 지시함수이다. 합으로 정의한 합성곱에서 \\(\\sum_x(f*f)(x)^2\\)는? 답은 정수로 입력하라.",
      "합 \\(0,1,2,3,4,6\\)의 순서쌍 개수는 각각 \\(1,2,1,2,2,1\\)이다. 제곱합은 15이다."
    ],
    "en": [
      "On \\(\\mathbb Z/9\\mathbb Z\\), let \\(f\\) indicate \\(\\{0,1,3\\}\\). With convolution defined by summation, find \\(\\sum_x(f*f)(x)^2\\). Enter an integer.",
      "The ordered-pair counts at sums \\(0,1,2,3,4,6\\) are \\(1,2,1,2,2,1\\). Their squares sum to 15."
    ]
  },
  "fo01.stein.ch07.q09": {
    "source": [
      "\\(\\mathbb Z/4\\mathbb Z\\)에서 비정규화 Fourier 변환의 절댓값만으로 함수를 유일하게 복원할 수 없음을 보이는 쌍은?",
      "서로 다른 두 점의 지시함수는 모든 Fourier 계수의 절댓값이 1이다.",
      "\\((0,0,0,0),(1,0,0,0)\\)",
      "\\((1,0,0,0),(0,1,0,0)\\)",
      "\\((1,1,1,1),(1,0,0,0)\\)",
      "\\((2,0,0,0),(1,0,0,0)\\)"
    ],
    "en": [
      "Which pair on \\(\\mathbb Z/4\\mathbb Z\\) demonstrates that unnormalized Fourier magnitudes do not uniquely determine a function?",
      "Indicators of two distinct singletons have Fourier magnitudes identically 1.",
      "\\((0,0,0,0),(1,0,0,0)\\)",
      "\\((1,0,0,0),(0,1,0,0)\\)",
      "\\((1,1,1,1),(1,0,0,0)\\)",
      "\\((2,0,0,0),(1,0,0,0)\\)"
    ]
  },
  "fo01.stein.ch08.q01": {
    "source": [
      "법 8의 주 Dirichlet 문자 \\(\\chi_0\\)에 대해 \\(\\chi_0(6)\\)은?",
      "\\(\\gcd(6,8)=2\\)이므로 단위원군 밖에서는 0이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)"
    ],
    "en": [
      "For the principal Dirichlet character \\(\\chi_0\\) modulo 8, what is \\(\\chi_0(6)\\)?",
      "Since \\(\\gcd(6,8)=2\\), the argument is outside the unit group and the value is zero.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)"
    ]
  },
  "fo01.stein.ch08.q02": {
    "source": [
      "법 15의 서로 다른 Dirichlet 문자는 몇 개인가? 주 문자도 포함한다. 답은 정수로 입력하라.",
      "단위원군의 쌍대군 크기는 \\(\\varphi(15)=8\\)이다."
    ],
    "en": [
      "How many distinct Dirichlet characters modulo 15 are there, including the principal character? Enter an integer.",
      "The dual of the unit group has order \\(\\varphi(15)=8\\)."
    ]
  },
  "fo01.stein.ch08.q03": {
    "source": [
      "법 5의 비주 문자 \\(\\chi\\)에 대해 \\(\\sum_{a=1}^{5}\\chi(a)\\)는?",
      "비주 문자는 주 문자와 직교하고 5에서는 0이다.",
      "\\(4\\)",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ],
    "en": [
      "For a nonprincipal character \\(\\chi\\) modulo 5, what is \\(\\sum_{a=1}^{5}\\chi(a)\\)?",
      "A nonprincipal character is orthogonal to the principal character and vanishes at 5.",
      "\\(4\\)",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ]
  },
  "fo01.stein.ch08.q04": {
    "source": [
      "법 7의 모든 Dirichlet 문자에 대해 \\(\\sum_\\chi \\chi(3)\\overline{\\chi(10)}\\)을 구하라. 답은 정수로 입력하라.",
      "3과 10은 같은 단위원 잉여류이므로 각 항은 1이고 문자는 6개이다."
    ],
    "en": [
      "Summing over all Dirichlet characters modulo 7, find \\(\\sum_\\chi \\chi(3)\\overline{\\chi(10)}\\). Enter an integer.",
      "The arguments represent the same unit residue, so each term is 1 and there are six characters."
    ]
  },
  "fo01.stein.ch08.q05": {
    "source": [
      "법 12의 모든 잉여류에 대해 Dirichlet 정리는 그 잉여류에 속하는 소수가 무한히 많음을 보장한다.",
      "서로소 조건이 필요하다. 예를 들어 0의 잉여류에는 소수가 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Dirichlet’s theorem guarantees infinitely many primes in every residue class modulo 12.",
      "Coprimality is required; for example, the zero residue class contains no primes.",
      "True",
      "False"
    ]
  },
  "fo01.stein.ch08.q06": {
    "source": [
      "\\(\\chi\\)를 법 \\(4\\)의 비주지표라 하자. \\(\\operatorname{Re}s>1\\)에서 \\(\\zeta(s)L(s,\\chi)^2\\)의 Dirichlet 급수 중 \\(675^{-s}\\)의 계수는?",
      "\\(675=3^3\\,5^2\\), \\(\\chi(3)=-1\\), \\(\\chi(5)=1\\)이다. \\(3\\)에 대한 인자 \\((1-x)^{-1}(1+x)^{-2}\\)의 \\(x^3\\) 계수는 \\(1-2+3-4=-2\\)이다. \\(5\\)에 대한 인자 \\((1-x)^{-3}\\)의 \\(x^2\\) 계수는 \\(6\\)이어서 답은 \\(-12\\)이다.",
      "\\(12\\)",
      "\\(-6\\)",
      "\\(0\\)",
      "\\(-12\\)"
    ],
    "en": [
      "Let \\(\\chi\\) be the nonprincipal Dirichlet character modulo \\(4\\). What is the coefficient of \\(675^{-s}\\) in the Dirichlet series of \\(\\zeta(s)L(s,\\chi)^2\\) for \\(\\operatorname{Re}s>1\\)?",
      "We have \\(675=3^3\\,5^2\\), \\(\\chi(3)=-1\\), and \\(\\chi(5)=1\\). The coefficient of \\(x^3\\) in the factor \\((1-x)^{-1}(1+x)^{-2}\\) at \\(3\\) is \\(1-2+3-4=-2\\). The coefficient of \\(x^2\\) in \\((1-x)^{-3}\\) at \\(5\\) is \\(6\\), giving \\(-12\\).",
      "\\(12\\)",
      "\\(-6\\)",
      "\\(0\\)",
      "\\(-12\\)"
    ]
  },
  "fo01.stein.ch08.q07": {
    "source": [
      "\\(n\\)이 홀수일 때 \\(1_{n\\equiv3\\ (8)}-1_{n\\equiv5\\ (8)}\\)를 법 \\(8\\)의 홀수 지표들로 나타낸 식은? 홀수 지표는 \\(\\chi(-1)=-1\\)인 지표를 뜻한다.",
      "지표 직교성의 두 표현을 빼고 \\(5\\equiv-3\\pmod8\\)를 사용한다. 각 지표의 계수에는 \\(1-\\chi(-1)\\)가 곱해지므로 짝수 지표는 소거되고 홀수 지표는 \\(2/4\\)의 계수를 갖는다.",
      "\\(\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(\\frac12\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(\\frac14\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(-\\frac12\\sum_{\\chi\\text{ 홀수}}\\overline{\\chi(3)}\\chi(n)\\)"
    ],
    "en": [
      "For odd \\(n\\), which expression over odd characters modulo \\(8\\) equals \\(1_{n\\equiv3\\ (8)}-1_{n\\equiv5\\ (8)}\\)? Here odd means \\(\\chi(-1)=-1\\).",
      "Subtract the two character orthogonality formulas and use \\(5\\equiv-3\\pmod8\\). The coefficient for each character gains a factor \\(1-\\chi(-1)\\), eliminating the even characters and leaving \\(2/4\\) for the odd ones.",
      "\\(\\sum_{\\chi\\text{ odd}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(\\frac12\\sum_{\\chi\\text{ odd}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(\\frac14\\sum_{\\chi\\text{ odd}}\\overline{\\chi(3)}\\chi(n)\\)",
      "\\(-\\frac12\\sum_{\\chi\\text{ odd}}\\overline{\\chi(3)}\\chi(n)\\)"
    ]
  },
  "fo01.stein.ch08.q08": {
    "source": [
      "법 13의 모든 문자에 대해 \\(\\sum_\\chi |1+\\chi(5)+\\chi(8)|^2\\)을 구하라. 답은 정수로 입력하라.",
      "세 단위원 \\(1,5,8\\)은 서로 다르므로 교차항은 직교성으로 소멸한다. 대각항은 \\(3\\cdot12=36\\)이다."
    ],
    "en": [
      "Over all characters modulo 13, find \\(\\sum_\\chi |1+\\chi(5)+\\chi(8)|^2\\). Enter an integer.",
      "The three units \\(1,5,8\\) are distinct, so cross terms vanish by orthogonality. The diagonal contributes \\(3\\cdot12=36\\)."
    ]
  },
  "fo01.stein.ch08.q09": {
    "source": [
      "법 10의 주 문자 \\(\\chi_0\\)에 대해 실수 \\(s>1\\)에서 \\(L(s,\\chi_0)\\)는?",
      "절대수렴 Euler 곱에서 10을 나누는 소수 2와 5의 인자를 제거한다.",
      "\\(\\zeta(s)\\)",
      "\\(\\zeta(s)(1-10^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s})(1-5^{-s})\\)",
      "\\(\\zeta(s)/(1-5^{-s})\\)"
    ],
    "en": [
      "For the principal character \\(\\chi_0\\) modulo 10 and real \\(s>1\\), what is \\(L(s,\\chi_0)\\)?",
      "In the absolutely convergent Euler product, remove the factors at the primes 2 and 5 dividing 10.",
      "\\(\\zeta(s)\\)",
      "\\(\\zeta(s)(1-10^{-s})\\)",
      "\\(\\zeta(s)(1-2^{-s})(1-5^{-s})\\)",
      "\\(\\zeta(s)/(1-5^{-s})\\)"
    ]
  }
});
