// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me09.steinr.ch05.q01": {
    "source": [
      "\\(L^2[0,1]\\)에서 상수함수 부분공간에 대한 \\(x^2\\)의 직교사영은?",
      "평균값 \\(\\int_0^1 x^2 dx=1/3\\)이다.",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the orthogonal projection of \\(x^2\\) onto the constant functions in \\(L^2[0,1]\\)?",
      "The mean is \\(\\int_0^1 x^2 dx=1/3\\).",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)",
      "\\(0\\)"
    ]
  },
  "me09.steinr.ch05.q02": {
    "source": [
      "\\(L^2[-1,1]\\)에서 홀함수 부분공간에 대한 \\(e^x\\)의 사영은?",
      "짝함수와 홀함수는 직교하므로 홀부분 \\((e^x-e^{-x})/2\\)를 취한다.",
      "\\(e^x\\)",
      "\\(\\cosh x\\)",
      "\\(\\sinh x\\)",
      "\\(0\\)"
    ],
    "en": [
      "What is the projection of \\(e^x\\) onto the odd subspace of \\(L^2[-1,1]\\)?",
      "Even and odd functions are orthogonal, so take the odd part \\((e^x-e^{-x})/2\\).",
      "\\(e^x\\)",
      "\\(\\cosh x\\)",
      "\\(\\sinh x\\)",
      "\\(0\\)"
    ]
  },
  "me09.steinr.ch05.q03": {
    "source": [
      "\\(\\ell^2\\)에서 유한 지지 수열들의 공간의 폐포는?",
      "절단 수열의 오차 제곱은 수렴급수의 꼬리이므로 0으로 간다.",
      "\\(\\ell^2\\) 전체",
      "유한 지지 수열만",
      "첫 좌표가 0인 수열",
      "영수열만"
    ],
    "en": [
      "What is the closure of the finitely supported sequences in \\(\\ell^2\\)?",
      "The squared truncation error is the tail of a convergent series and tends to zero.",
      "All of \\(\\ell^2\\)",
      "Only finitely supported sequences",
      "Sequences with first coordinate zero",
      "Only the zero sequence"
    ]
  },
  "me09.steinr.ch05.q04": {
    "source": [
      "정규직교계 \\(e_1,e_2,e_3\\)에 대해 \\(f=2e_1-3e_2+4e_3\\)이다. \\(\\|f\\|^2\\)을 구하라. 정수로 입력하라.",
      "직교성에 의해 \\(4+9+16=29\\)이다."
    ],
    "en": [
      "For an orthonormal system \\(e_1,e_2,e_3\\), let \\(f=2e_1-3e_2+4e_3\\). Find \\(\\|f\\|^2\\). Enter an integer.",
      "By orthogonality, \\(4+9+16=29\\)."
    ]
  },
  "me09.steinr.ch05.q05": {
    "source": [
      "\\(L^2[0,1]\\)에서 차수 4 이하 다항식 중 상수함수와 직교하는 부분공간의 차원은? 정수로 입력하라.",
      "5차원 공간에서 적분이라는 영이 아닌 선형범함수의 핵이므로 차원은 4이다."
    ],
    "en": [
      "What is the dimension of the subspace of polynomials of degree at most 4 orthogonal to constants in \\(L^2[0,1]\\)? Enter an integer.",
      "It is the kernel of the nonzero integration functional on a five-dimensional space, hence has dimension 4."
    ]
  },
  "me09.steinr.ch05.q06": {
    "source": [
      "\\(L^2[0,1]\\)에서 \\(M=\\{f:\\int_0^1 xf(x)dx=0\\}\\)이다. \\(1\\)의 \\(M\\) 위 사영은?",
      "범함수는 유계이므로 핵은 닫혀 있다. 직교여공간은 \\(x\\)의 생성공간이고 사영 계수는 \\((1/2)/(1/3)=3/2\\)이다.",
      "\\(1-x\\)",
      "\\(3x/2\\)",
      "\\(1-2x\\)",
      "\\(1-3x/2\\)"
    ],
    "en": [
      "In \\(L^2[0,1]\\), let \\(M=\\{f:\\int_0^1 xf(x)dx=0\\}\\). What is the projection of \\(1\\) onto \\(M\\)?",
      "The functional is bounded, so its kernel is closed. Its orthogonal complement is spanned by \\(x\\), and the projection coefficient onto that complement is \\((1/2)/(1/3)=3/2\\).",
      "\\(1-x\\)",
      "\\(3x/2\\)",
      "\\(1-2x\\)",
      "\\(1-3x/2\\)"
    ]
  },
  "me09.steinr.ch05.q07": {
    "source": [
      "\\(L^2[0,1]\\)에서 연속 대표함수가 0에서 0인 함수들의 부분공간 \\(V\\)에 대한 설명은?",
      "\\(C_c(0,1)\\)을 포함하여 조밀하지만 상수 1은 속하지 않는다. 따라서 닫혀 있지 않고 1에 대한 최적근사도 없다.",
      "닫혀 있고 조밀하지 않다",
      "조밀하지만 닫혀 있지 않다",
      "닫혀 있고 조밀하다",
      "닫혀 있지 않고 조밀하지도 않다"
    ],
    "en": [
      "In \\(L^2[0,1]\\), consider the subspace \\(V\\) of functions having a continuous representative vanishing at 0. Which statement holds?",
      "It contains \\(C_c(0,1)\\) and is dense, but does not contain the constant 1. Thus it is not closed and has no best approximation to 1.",
      "Closed but not dense",
      "Dense but not closed",
      "Closed and dense",
      "Neither closed nor dense"
    ]
  },
  "me09.steinr.ch05.q08": {
    "source": [
      "\\(L^2[0,1]\\)에서 \\(P\\)를 일차 이하 다항식 부분공간 위로의 직교사영이라 하자. \\(180\\,\\|x^2-P(x^2)\\|_2^2\\)를 정수로 입력하라.",
      "잔차 \\(r=x^2-a-bx\\)가 \\(1\\)과 \\(x\\)에 각각 직교해야 하므로 \\(a+b/2=1/3\\), \\(a/2+b/3=1/4\\)이다. 따라서 \\(a=-1/6\\), \\(b=1\\)이고, 직교성을 써서 \\(\\|r\\|_2^2=\\langle r,x^2\\rangle=1/5-1/4+1/18=1/180\\)을 얻는다."
    ],
    "en": [
      "In \\(L^2[0,1]\\), let \\(P\\) be the orthogonal projection onto the polynomials of degree at most one. Enter \\(180\\,\\|x^2-P(x^2)\\|_2^2\\) as an integer.",
      "The residual \\(r=x^2-a-bx\\) must be orthogonal to both \\(1\\) and \\(x\\), giving \\(a+b/2=1/3\\) and \\(a/2+b/3=1/4\\). Thus \\(a=-1/6\\) and \\(b=1\\). Orthogonality gives \\(\\|r\\|_2^2=\\langle r,x^2\\rangle=1/5-1/4+1/18=1/180\\)."
    ]
  },
  "me09.steinr.ch05.q09": {
    "source": [
      "무한차원 Hilbert 공간에서 정규직교계가 어떤 조밀한 부분집합의 모든 원소에 대해 Parseval 등식을 만족하면 그 정규직교계는 완비이다.",
      "닫힌 생성공간으로의 사영을 \\(P\\)라 하면 Parseval 등식은 \\(\\|Pf\\|=\\|f\\|\\)를 뜻한다. 따라서 조밀한 집합이 닫힌 생성공간에 포함되어 전체 공간과 일치한다.",
      "참",
      "거짓"
    ],
    "en": [
      "In an infinite-dimensional Hilbert space, if an orthonormal system satisfies Parseval’s identity for every element of some dense subset, then the system is complete.",
      "Let \\(P\\) project onto the closed span. Parseval’s identity implies \\(\\|Pf\\|=\\|f\\|\\). Thus the closed span contains a dense subset and equals the whole space.",
      "True",
      "False"
    ]
  },
  "me09.steinr.ch07.q01": {
    "source": [
      "\\(\\mathbb R\\)의 집합 \\(\\{0,1,3\\}\\)의 Hausdorff 차원은?",
      "유한 집합은 임의의 양의 지수에서 Hausdorff 측도가 0이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the Hausdorff dimension of \\(\\{0,1,3\\}\\subset\\mathbb R\\)?",
      "A finite set has zero Hausdorff measure for every positive exponent.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "me09.steinr.ch07.q02": {
    "source": [
      "\\(\\mathcal H^s_\\delta\\)를 직경이 \\(\\delta\\) 이하인 가산 덮개의 \\(\\sum_i(\\operatorname{diam}U_i)^s\\)의 하한으로 정의한다. \\(E=[0,1]\\)을 길이 1/4인 네 구간으로 덮을 때 \\(s=2\\)의 비용은?",
      "비용은 \\(4(1/4)^2=1/4\\)이다.",
      "1",
      "1/2",
      "1/4",
      "1/16"
    ],
    "en": [
      "Define \\(\\mathcal H^s_\\delta\\) as the infimum of \\(\\sum_i(\\operatorname{diam}U_i)^s\\) over countable covers of diameter at most \\(\\delta\\). What is the cost for \\(s=2\\) of covering \\(E=[0,1]\\) by four intervals of length 1/4?",
      "The cost is \\(4(1/4)^2=1/4\\).",
      "1",
      "1/2",
      "1/4",
      "1/16"
    ]
  },
  "me09.steinr.ch07.q03": {
    "source": [
      "\\(E\\)의 Hausdorff 차원이 \\(3/2\\)이다. \\(E\\)에 유클리드 거리 \\(d\\) 대신 거리 \\(\\rho(x,y)=d(x,y)^{1/2}\\)를 주면 Hausdorff 차원은?",
      "\\(\\rho\\)에서 덮개 조각 직경의 \\(s\\)제곱은 \\(d\\)에서의 직경의 \\(s/2\\)제곱이다. 따라서 새 Hausdorff 차원은 원래의 두 배인 3이다.",
      "\\(3/4\\)",
      "\\(3\\)",
      "\\(3/2\\)",
      "\\(2\\)"
    ],
    "en": [
      "A subset \\(E\\) of Euclidean space has Hausdorff dimension \\(3/2\\). What is its Hausdorff dimension for the metric \\(\\rho(x,y)=d(x,y)^{1/2}\\), where \\(d\\) is Euclidean distance?",
      "The \\(s\\)-th power of a covering set’s diameter measured by \\(\\rho\\) is the \\((s/2)\\)-th power of its diameter under \\(d\\). The dimension therefore doubles to 3.",
      "\\(3/4\\)",
      "\\(3\\)",
      "\\(3/2\\)",
      "\\(2\\)"
    ]
  },
  "me09.steinr.ch07.q04": {
    "source": [
      "축소비가 모두 \\(1/4\\)인 닮음사상 8개로 생성된 자기유사집합을 생각하자. 이 닮음사상들은 열린집합 조건을 만족한다. Hausdorff 차원의 두 배를 구하라. 정수로 입력하라.",
      "차원 \\(s\\)는 \\(8\\cdot4^{-s}=1\\)을 만족하므로 \\(2s=3\\)이다."
    ],
    "en": [
      "Consider an attractor of eight similarities, each of ratio \\(1/4\\). The similarities satisfy the open set condition. Find twice the Hausdorff dimension of the attractor. Enter an integer.",
      "The dimension \\(s\\) satisfies \\(8\\cdot4^{-s}=1\\), so \\(2s=3\\)."
    ]
  },
  "me09.steinr.ch07.q05": {
    "source": [
      "\\(\\mathbb R^5\\)에서 비어 있지 않은 열린 공의 Hausdorff 차원은? 정수로 입력하라.",
      "유클리드 공간의 비어 있지 않은 열린 집합은 주변 공간과 같은 Hausdorff 차원을 가진다."
    ],
    "en": [
      "What is the Hausdorff dimension of a nonempty open ball in \\(\\mathbb R^5\\)? Enter an integer.",
      "A nonempty open subset of Euclidean space has the same Hausdorff dimension as the ambient space."
    ]
  },
  "me09.steinr.ch07.q06": {
    "source": [
      "\\(E\\subset\\mathbb R^2\\)에서 \\(0<\\mathcal H^1(E)<\\infty\\)이고 \\(F:E\\to\\mathbb R^3\\)가 bi-Lipschitz이다. 반드시 성립하는 것은?",
      "정방향과 역방향 Lipschitz 측도 부등식으로 양성과 유한성이 모두 보존된다.",
      "\\(\\mathcal H^1(F(E))=0\\)",
      "\\(\\mathcal H^1(F(E))=\\infty\\)",
      "\\(\\dim_H F(E)>1\\)",
      "\\(0<\\mathcal H^1(F(E))<\\infty\\)"
    ],
    "en": [
      "Suppose \\(E\\subset\\mathbb R^2\\), \\(0<\\mathcal H^1(E)<\\infty\\), and \\(F:E\\to\\mathbb R^3\\) is bi-Lipschitz. What must hold?",
      "The forward and inverse Lipschitz measure inequalities preserve both positivity and finiteness.",
      "\\(\\mathcal H^1(F(E))=0\\)",
      "\\(\\mathcal H^1(F(E))=\\infty\\)",
      "\\(\\dim_H F(E)>1\\)",
      "\\(0<\\mathcal H^1(F(E))<\\infty\\)"
    ]
  },
  "me09.steinr.ch07.q07": {
    "source": [
      "실수직선에서 \\(S_1(x)=x/3\\), \\(S_2(x)=x/3\\), \\(S_3(x)=x/3+2/3\\)의 자기유사 attractor의 차원은?",
      "중복 사상을 제거해도 attractor는 같다. 남은 두 사상은 열린집합 조건을 만족하므로 차원은 \\(\\log 2/\\log 3\\)이다.",
      "\\(\\log 2/\\log 3\\)",
      "1",
      "0",
      "\\(\\log 3/\\log 2\\)"
    ],
    "en": [
      "What is the dimension of the self-similar attractor of \\(S_1(x)=x/3\\), \\(S_2(x)=x/3\\), and \\(S_3(x)=x/3+2/3\\) on the real line?",
      "Removing the duplicate map leaves the attractor unchanged. The two remaining maps satisfy the open set condition, giving dimension \\(\\log 2/\\log 3\\).",
      "\\(\\log 2/\\log 3\\)",
      "1",
      "0",
      "\\(\\log 3/\\log 2\\)"
    ]
  },
  "me09.steinr.ch07.q08": {
    "source": [
      "직경만 합하고 별도의 정규화 상수를 넣지 않는 Hausdorff 측도 \\(\\mathcal H^1\\)를 사용한다. \\(E=([0,3]\\times\\{0\\})\\cup([1,3]\\times\\{1\\})\\)이고 \\(F(x,y)=(3x+3y,4x+4y)\\)이다. \\(\\mathcal H^1(F(E))\\)를 정수로 입력하라.",
      "\\(F(E)\\)는 \\(t\\mapsto(3t,4t)\\) 아래 두 매개변수 구간 \\([0,3]\\)과 \\([2,4]\\)의 상이다. 겹치는 부분을 한 번만 세면 합집합은 하나의 선분이며 길이는 \\(5\\cdot4=20\\)이다."
    ],
    "en": [
      "Use Hausdorff measure \\(\\mathcal H^1\\) defined by sums of diameters with no normalization constant. Let \\(E=([0,3]\\times\\{0\\})\\cup([1,3]\\times\\{1\\})\\) and \\(F(x,y)=(3x+3y,4x+4y)\\). Enter \\(\\mathcal H^1(F(E))\\) as an integer.",
      "The image consists of the images of parameter intervals \\([0,3]\\) and \\([2,4]\\) under \\(t\\mapsto(3t,4t)\\). Their union is one segment of length \\(5\\cdot4=20\\), counting the overlap only once."
    ]
  },
  "me09.steinr.ch07.q09": {
    "source": [
      "가산 개의 집합 \\(E_n\\subset\\mathbb R\\) 각각의 Hausdorff 차원이 1보다 작으면 합집합의 Hausdorff 차원도 반드시 1보다 작다.",
      "가산 안정성에 의해 합집합 차원은 차원들의 상한이다. 예를 들어 축소비 \\(2^{-n/(n-1)}\\)인 두 사상의 분리된 Cantor 집합은 \\(n\\ge2\\)에서 차원 \\((n-1)/n\\)을 가지므로 합집합 차원은 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If each of countably many sets \\(E_n\\subset\\mathbb R\\) has Hausdorff dimension strictly less than 1, then their union necessarily has dimension strictly less than 1.",
      "Countable stability gives the supremum of the dimensions. For example, separated two-map Cantor sets with ratio \\(2^{-n/(n-1)}\\), for \\(n\\ge2\\), have dimensions \\((n-1)/n\\), so their union has dimension 1.",
      "True",
      "False"
    ]
  }
});
