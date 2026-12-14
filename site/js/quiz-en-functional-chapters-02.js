// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa02.conway.ch06.q01": {
    "source": [
      "\\(X=\\mathbb C^2\\)에 최대 노름을 주고 \\(T(x,y)=(2x-y,3y)\\)라 하자. 연산자 노름은?",
      "최대 절대 행합은 3이고 \\((0,1)\\)에서 달성된다.",
      "\\(2\\)",
      "\\(4\\)",
      "\\(3\\)",
      "\\(5\\)"
    ],
    "en": [
      "Equip \\(X=\\mathbb C^2\\) with the maximum norm and let \\(T(x,y)=(2x-y,3y)\\). What is the operator norm?",
      "The maximum absolute row sum is 3, attained at \\((0,1)\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "fa02.conway.ch06.q02": {
    "source": [
      "\\(\\ell^2(\\mathbb N)\\)의 오른쪽 이동 \\(S(x)=(0,x_1,x_2,\\ldots)\\)의 성질은?",
      "노름을 보존하며 치역은 첫 좌표가 0인 닫힌 진부분공간이다.",
      "전사이나 단사가 아니다",
      "단사이고 치역은 닫혀 있으나 전사가 아니다",
      "치역이 조밀하고 닫혀 있지 않다",
      "영공간이 1차원이다"
    ],
    "en": [
      "Which property holds for the right shift \\(S(x)=(0,x_1,x_2,\\ldots)\\) on \\(\\ell^2(\\mathbb N)\\)?",
      "It preserves norms and its range is the proper closed subspace with first coordinate zero.",
      "Surjective but not injective",
      "Injective with closed range but not surjective",
      "Dense nonclosed range",
      "One-dimensional kernel"
    ]
  },
  "fa02.conway.ch06.q03": {
    "source": [
      "\\(T:\\mathbb C^5\\to\\mathbb C^5\\)가 \\(T(x)=(x_1+x_2,x_3,0,0,0)\\)일 때 영공간의 차원은? 답은 정수로 입력하라.",
      "독립 조건 두 개이므로 차원은 \\(5-2=3\\)이다."
    ],
    "en": [
      "What is the nullity of \\(T:\\mathbb C^5\\to\\mathbb C^5\\) given by \\(T(x)=(x_1+x_2,x_3,0,0,0)\\)? Enter an integer.",
      "There are two independent constraints, so the dimension is \\(5-2=3\\)."
    ]
  },
  "fa02.conway.ch06.q04": {
    "source": [
      "\\(X,Y\\)가 Banach 공간이고 유계 선형 전사 \\(T:X\\to Y\\)가 주어졌다. 반드시 성립하는 것은?",
      "열린 사상 정리에 의해 열린 집합의 상은 열린 집합이다.",
      "\\(T\\)는 열린 사상이다",
      "\\(T\\)는 단사이다",
      "\\(T\\)는 등거리 사상이다",
      "\\(T\\)의 영공간은 유한차원이다"
    ],
    "en": [
      "Let \\(X,Y\\) be Banach spaces and \\(T:X\\to Y\\) a bounded linear surjection. What must hold?",
      "By the open mapping theorem, images of open sets are open.",
      "\\(T\\) is open",
      "\\(T\\) is injective",
      "\\(T\\) is an isometry",
      "\\(T\\) has finite-dimensional kernel"
    ]
  },
  "fa02.conway.ch06.q05": {
    "source": [
      "Banach 공간 \\(X\\)에서 유계 연산자열 \\(T_n:X\\to X\\)가 모든 \\(x\\)에 대해 \\(T_nx\\)가 수렴하면 \\(\\sup_n\\|T_n\\|<\\infty\\)이다.",
      "각 벡터에서 유계이므로 균등 유계성 정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For bounded operators \\(T_n:X\\to X\\) on a Banach space, if \\(T_nx\\) converges for every \\(x\\), then \\(\\sup_n\\|T_n\\|<\\infty\\).",
      "Pointwise boundedness allows application of the uniform boundedness principle.",
      "True",
      "False"
    ]
  },
  "fa02.conway.ch06.q06": {
    "source": [
      "\\(D:\\ell^2\\to\\ell^2\\)가 \\((Dx)_n=x_n/n\\)이다. 어느 설명이 옳은가?",
      "유한 지지 수열이 치역에 속하므로 조밀하다. \\((1/n)_n\\)은 치역에 없으므로 닫혀 있지 않다.",
      "치역은 닫혀 있고 전사이다",
      "영공간이 무한차원이다",
      "치역은 닫힌 여차원 1 부분공간이다",
      "단사이고 치역은 조밀하지만 닫혀 있지 않다"
    ],
    "en": [
      "Let \\(D:\\ell^2\\to\\ell^2\\) satisfy \\((Dx)_n=x_n/n\\). Which statement is correct?",
      "The range contains all finitely supported sequences and is dense. The sequence \\((1/n)_n\\) is not in the range, so the range is not closed.",
      "The range is closed and the operator is surjective",
      "The kernel is infinite-dimensional",
      "The range is closed of codimension one",
      "Injective with dense nonclosed range"
    ]
  },
  "fa02.conway.ch06.q07": {
    "source": [
      "\\(H=\\ell^2(\\mathbb N)\\)에서 \\(S\\)를 오른쪽 이동, \\(S^*\\)를 왼쪽 이동이라 하자. \\(T:H\\oplus H\\to H\\oplus H\\)를 \\(T(x,y)=((S^*)^3x,\\ x+S^2y)\\)로 정의한다. \\(\\dim((H\\oplus H)/\\operatorname{ran}T)\\)를 구하라. 답은 정수로 입력하라.",
      "목표의 첫 성분이 \\(a\\)이면 \\(x=S^3a+k\\), \\(k\\in\\operatorname{span}\\{e_1,e_2,e_3\\}\\)이다. 두 번째 목표 \\(b\\)의 처음 두 좌표에 맞추어 \\(k\\)를 선택하면 \\(b-x\\in\\operatorname{ran}S^2\\)가 되어 \\(y\\)를 구할 수 있다. 따라서 전사라서 몫공간 차원은 0이다."
    ],
    "en": [
      "Let \\(S\\) be the right shift on \\(H=\\ell^2(\\mathbb N)\\), and \\(S^*\\) the left shift. Define \\(T:H\\oplus H\\to H\\oplus H\\) by \\(T(x,y)=((S^*)^3x,\\ x+S^2y)\\). Find \\(\\dim((H\\oplus H)/\\operatorname{ran}T)\\). Enter an integer.",
      "For first target component \\(a\\), write \\(x=S^3a+k\\) with \\(k\\in\\operatorname{span}\\{e_1,e_2,e_3\\}\\). Choose the first two coordinates of \\(k\\) to match those of the second target \\(b\\). Then \\(b-x\\in\\operatorname{ran}S^2\\), so there is a suitable \\(y\\). Thus the map is surjective and the quotient has dimension 0."
    ]
  },
  "fa02.conway.ch06.q08": {
    "source": [
      "Banach 공간 \\(X,Y\\) 사이의 유계 선형 연산자 \\(T:X\\to Y\\)의 영공간을 \\(K\\)라 하자. \\(\\operatorname{ran}T\\)가 닫혀 있음과 동치인 조건은?",
      "\\(K\\)가 닫혀 있어 \\(X/K\\)는 Banach 공간이다. 유도 단사 \\(\\widetilde T:X/K\\to Y\\)는 \\(\\operatorname{ran}T\\)를 치역으로 갖는다. 그 치역이 닫혀 있으면 유계 역정리로 몫노름에 대한 하계가 나온다. 역으로 같은 하계는 치역의 Cauchy 열을 몫공간의 Cauchy 열로 들어 올려 닫힘을 준다.",
      "\\(\\|T\\|>0\\)",
      "어떤 \\(c>0\\)에 대해 모든 \\(x\\)에서 \\(\\|Tx\\|\\ge c\\,\\operatorname{dist}(x,K)\\)",
      "\\(\\operatorname{ran}T\\)가 조밀하다",
      "\\(T\\)가 콤팩트하다"
    ],
    "en": [
      "Let \\(T:X\\to Y\\) be a bounded linear operator between Banach spaces, with kernel \\(K\\). Which condition is equivalent to \\(\\operatorname{ran}T\\) being closed?",
      "Since \\(K\\) is closed, \\(X/K\\) is Banach. The induced injection \\(\\widetilde T:X/K\\to Y\\) has range \\(\\operatorname{ran}T\\). If this range is closed, the bounded inverse theorem gives a lower bound in the quotient norm. Conversely that bound makes the inverse images of a Cauchy sequence in the range Cauchy in \\(X/K\\), proving closedness.",
      "\\(\\|T\\|>0\\)",
      "There is \\(c>0\\) such that \\(\\|Tx\\|\\ge c\\,\\operatorname{dist}(x,K)\\) for every \\(x\\)",
      "\\(\\operatorname{ran}T\\) is dense",
      "\\(T\\) is compact"
    ]
  },
  "fa02.conway.ch06.q09": {
    "source": [
      "\\(X=\\mathbb C^4\\oplus\\ell^2(\\mathbb N)\\)에서 \\(S\\)를 \\(\\ell^2(\\mathbb N)\\)의 오른쪽 이동, \\(D=I-S\\), \\(A(v_1,v_2,v_3,v_4)=(v_2,v_3,0,0)\\)라 하자. \\(N:X\\oplus X\\to X\\oplus X\\)가 \\(N(x,y)=((A\\oplus D)y,0)\\)이면 \\(\\dim((X\\oplus\\{0\\})/\\overline{\\operatorname{ran}N})\\)은? 답은 정수로 입력하라.",
      "\\((\\operatorname{ran}D)^\\perp=\\ker(I-S^*)=\\{0\\}\\)이다. 실제로 \\(S^*x=x\\)이면 \\(x\\)는 상수열이고 \\(\\ell^2\\)의 상수열은 영뿐이므로 \\(D\\)의 치역은 조밀하다. 따라서 \\(\\overline{\\operatorname{ran}N}=(\\operatorname{ran}A\\oplus\\ell^2)\\oplus\\{0\\}\\)이고, 몫은 \\(\\mathbb C^4/\\operatorname{ran}A\\)와 동형이라 차원은 2이다."
    ],
    "en": [
      "On \\(X=\\mathbb C^4\\oplus\\ell^2(\\mathbb N)\\), set \\(Dx=(x_n/n)_n\\) and \\(A(v_1,v_2,v_3,v_4)=(v_2,v_3,0,0)\\). If \\(N:X\\oplus X\\to X\\oplus X\\) is given by \\(N(x,y)=((A\\oplus D)y,0)\\), find \\(\\dim((X\\oplus\\{0\\})/\\overline{\\operatorname{ran}N})\\). Enter an integer.",
      "\\((\\operatorname{ran}D)^\\perp=\\ker(I-S^*)=\\{0\\}\\): if \\(S^*x=x\\), then \\(x\\) is constant and the only constant \\(\\ell^2\\) sequence is zero. Thus \\(D\\) has dense range, giving \\(\\overline{\\operatorname{ran}N}=(\\operatorname{ran}A\\oplus\\ell^2)\\oplus\\{0\\}\\). The quotient is isomorphic to \\(\\mathbb C^4/\\operatorname{ran}A\\) and has dimension 2."
    ]
  },
  "fa02.conway.ch07.q01": {
    "source": [
      "복소 Banach 공간의 유계 연산자 \\(T\\)에 대해 \\(|z|>\\|T\\|\\)일 때 \\((zI-T)^{-1}\\)은?",
      "Neumann 급수를 \\(T/z\\)에 적용하고 \\(1/z\\)를 곱한다.",
      "\\(\\sum_{n=0}^\\infty z^nT^n\\)",
      "\\(-\\sum_{n=0}^\\infty T^n/z^{n+1}\\)",
      "\\(\\sum_{n=0}^\\infty T^n/z^{n+1}\\)",
      "\\(\\sum_{n=1}^\\infty T^n/z^n\\)"
    ],
    "en": [
      "For a bounded operator \\(T\\) on a complex Banach space and \\(|z|>\\|T\\|\\), what is \\((zI-T)^{-1}\\)?",
      "Apply the Neumann series to \\(T/z\\) and multiply by \\(1/z\\).",
      "\\(\\sum_{n=0}^\\infty z^nT^n\\)",
      "\\(-\\sum_{n=0}^\\infty T^n/z^{n+1}\\)",
      "\\(\\sum_{n=0}^\\infty T^n/z^{n+1}\\)",
      "\\(\\sum_{n=1}^\\infty T^n/z^n\\)"
    ]
  },
  "fa02.conway.ch07.q02": {
    "source": [
      "유클리드 노름을 갖는 \\(\\mathbb C^2\\)에서 \\(T(x,y)=(7y,0)\\)이다. \\(\\|T\\|-r(T)\\)는? 답은 정수로 입력하라.",
      "노름은 7이고 \\(T^2=0\\)이므로 스펙트럼 반지름은 0이다."
    ],
    "en": [
      "On Euclidean \\(\\mathbb C^2\\), let \\(T(x,y)=(7y,0)\\). Find \\(\\|T\\|-r(T)\\). Enter an integer.",
      "The norm is 7 and \\(T^2=0\\), so the spectral radius is zero."
    ]
  },
  "fa02.conway.ch07.q03": {
    "source": [
      "\\(C([0,1],\\mathbb C)\\)에서 곱셈 연산자 \\((Tf)(t)=tf(t)\\)의 점스펙트럼은?",
      "고유함수는 많아야 한 점을 제외하면 영이어야 하며, 연속성이 있으므로 그 점에서도 영이다.",
      "공집합",
      "\\([0,1]\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{1\\}\\)"
    ],
    "en": [
      "What is the point spectrum of the multiplication operator \\((Tf)(t)=tf(t)\\) on \\(C([0,1],\\mathbb C)\\)?",
      "An eigenfunction must vanish outside at most one point and hence also there by continuity.",
      "Empty set",
      "\\([0,1]\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{1\\}\\)"
    ]
  },
  "fa02.conway.ch07.q04": {
    "source": [
      "단위원을 갖는 복소 Banach 대수에서 \\(a\\)가 가역이다. \\(a^{-1}\\)의 스펙트럼은?",
      "역수 함수에 대한 스펙트럼 사상 정리를 적용한다.",
      "\\(-\\sigma(a)\\)",
      "\\(\\{1/\\lambda:\\lambda\\in\\sigma(a)\\}\\)",
      "\\(\\sigma(a)\\)",
      "\\(\\{0\\}\\cup\\sigma(a)\\)"
    ],
    "en": [
      "Let \\(a\\) be invertible in a unital complex Banach algebra. What is the spectrum of \\(a^{-1}\\)?",
      "Apply spectral mapping for the reciprocal function.",
      "\\(-\\sigma(a)\\)",
      "\\(\\{1/\\lambda:\\lambda\\in\\sigma(a)\\}\\)",
      "\\(\\sigma(a)\\)",
      "\\(\\{0\\}\\cup\\sigma(a)\\)"
    ]
  },
  "fa02.conway.ch07.q05": {
    "source": [
      "복소 Banach 공간의 유계 연산자 \\(T\\)에서 \\(r(T)<1\\)이면 \\(\\sum_{n=0}^\\infty T^n\\)은 연산자 노름으로 수렴한다.",
      "스펙트럼 반지름 공식에 의해 충분히 큰 \\(n\\)에서 \\(\\|T^n\\|\\le q^n\\)인 \\(q<1\\)을 택할 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a bounded operator \\(T\\) on a complex Banach space, if \\(r(T)<1\\), then \\(\\sum_{n=0}^\\infty T^n\\) converges in operator norm.",
      "The spectral radius formula gives a \\(q<1\\) with \\(\\|T^n\\|\\le q^n\\) for all sufficiently large \\(n\\).",
      "True",
      "False"
    ]
  },
  "fa02.conway.ch07.q06": {
    "source": [
      "\\(T\\)가 복소 Banach 공간의 유계 연산자이고 \\(\\sigma(T)=\\{-2,1,3\\}\\)이다. 다항식 \\(p(z)=z^2-2z\\)에 대해 \\(p(T)-(s+it)I\\)가 모든 실수 \\(t\\)에 대해 가역이 되게 하는 실수 \\(s\\)의 집합은?",
      "다항식 스펙트럼 사상 정리로 \\(\\sigma(p(T))=\\{-1,3,8\\}\\)이다. 수직선 \\(s+i\\mathbb R\\)은 \\(s\\)가 그 세 값 중 하나일 때에만 스펙트럼과 만난다.",
      "\\(\\mathbb R\\setminus\\{-2,1,3\\}\\)",
      "\\(\\{-1,3,8\\}\\)",
      "\\(\\mathbb R\\setminus\\{-1,3\\}\\)",
      "\\(\\mathbb R\\setminus\\{-1,3,8\\}\\)"
    ],
    "en": [
      "Let \\(T\\) be a bounded operator on a complex Banach space with \\(\\sigma(T)=\\{-2,1,3\\}\\). For \\(p(z)=z^2-2z\\), which set of real \\(s\\) makes \\(p(T)-(s+it)I\\) invertible for every real \\(t\\)?",
      "Polynomial spectral mapping gives \\(\\sigma(p(T))=\\{-1,3,8\\}\\). The vertical line \\(s+i\\mathbb R\\) meets the spectrum exactly when \\(s\\) is one of those three values.",
      "\\(\\mathbb R\\setminus\\{-2,1,3\\}\\)",
      "\\(\\{-1,3,8\\}\\)",
      "\\(\\mathbb R\\setminus\\{-1,3\\}\\)",
      "\\(\\mathbb R\\setminus\\{-1,3,8\\}\\)"
    ]
  },
  "fa02.conway.ch07.q07": {
    "source": [
      "\\(X=C([0,1],\\mathbb C)\\)에서 \\((Tf)(t)=(1+2t)f(t)\\)이다. \\(r\\)이 스펙트럼 반지름일 때 \\(r((5I-T)^{-1})^{-1}\\)을 구하라. 답은 정수로 입력하라.",
      "\\(\\lambda\\notin[1,3]\\)이면 점별 역수인 연속 함수로 곱하여 \\(T-\\lambda I\\)를 가역으로 만든다. \\(\\lambda\\in[1,3]\\)이면 치역의 모든 함수가 \\(1+2t=\\lambda\\)인 점에서 영이므로 전사가 아니다. 따라서 \\(\\sigma(T)=[1,3]\\)이고 역수 사상으로 \\(r((5I-T)^{-1})=1/2\\)이다."
    ],
    "en": [
      "On \\(X=C([0,1],\\mathbb C)\\), let \\((Tf)(t)=(1+2t)f(t)\\). With \\(r\\) denoting spectral radius, find \\(r((5I-T)^{-1})^{-1}\\). Enter an integer.",
      "For \\(\\lambda\\notin[1,3]\\), pointwise reciprocal multiplication inverts \\(T-\\lambda I\\). For \\(\\lambda\\in[1,3]\\), all functions in the range vanish where \\(1+2t=\\lambda\\), so it is not surjective. Thus \\(\\sigma(T)=[1,3]\\) and inverse spectral mapping gives \\(r((5I-T)^{-1})=1/2\\)."
    ]
  },
  "fa02.conway.ch07.q08": {
    "source": [
      "복소 Banach 공간의 유계 연산자 \\(T\\)에 대해 \\(R(z)=(zI-T)^{-1}\\)라 하자. 서로 다른 레졸벤트 점 \\(z,w\\)에 대해 폐원판 \\(|\\zeta-z|\\le|w-z|\\) 전체가 레졸벤트 집합에 포함된다고 하자. 다음의 연산자 노름 급수 중 반드시 \\(R(w)\\)에 수렴하는 것은?",
      "역행렬 차 공식으로 \\(R'(z)=-R(z)^2\\)이고 미분을 반복하면 \\(R^{(n)}(z)=(-1)^n n!R(z)^{n+1}\\)이다. 닫힌 원판이 열린 레졸벤트 집합 안의 콤팩트 부분집합이므로 조금 더 큰 원판에서도 정칙이며, 따라서 Taylor 급수는 \\(w\\)에서 연산자 노름으로 \\(R(w)\\)에 수렴한다.",
      "\\(\\sum_{n=0}^{\\infty}(z-w)^nR(z)^{n+1}\\)",
      "\\(\\sum_{n=0}^{\\infty}(w-z)^nR(z)^{n+1}\\)",
      "\\(\\sum_{n=0}^{\\infty}(z-w)^nR(z)^n\\)",
      "\\(\\sum_{n=0}^{\\infty}(z-w)^nR(z)^{2n+1}\\)"
    ],
    "en": [
      "For a bounded operator \\(T\\) on a complex Banach space, write \\(R(z)=(zI-T)^{-1}\\). At distinct resolvent points \\(z,w\\), suppose the entire closed disk \\(|\\zeta-z|\\le |w-z|\\) lies in the resolvent set. Which operator-norm series is guaranteed to converge to \\(R(w)\\)?",
      "The difference-of-inverses identity gives \\(R'(z)=-R(z)^2\\), and repeated differentiation yields \\(R^{(n)}(z)=(-1)^n n!R(z)^{n+1}\\). The closed disk is a compact subset of the open resolvent set, so \\(R\\) is holomorphic on a slightly larger disk. Thus the Taylor series converges in operator norm to \\(R(w)\\).",
      "\\(\\sum_{n=0}^{\\infty}(z-w)^nR(z)^{n+1}\\)",
      "\\(\\sum_{n=0}^{\\infty}(w-z)^nR(z)^{n+1}\\)",
      "\\(\\sum_{n=0}^{\\infty}(z-w)^nR(z)^n\\)",
      "\\(\\sum_{n=0}^{\\infty}(z-w)^nR(z)^{2n+1}\\)"
    ]
  },
  "fa02.conway.ch07.q09": {
    "source": [
      "복소 Banach 공간에서 \\(T\\)가 유계이고 \\(\\sigma(T)=\\{0,2,5\\}\\)이다. \\(B=(T-I)^{-1}(T-4I)\\)의 스펙트럼 반지름은? 답은 정수로 입력하라.",
      "유리함수 스펙트럼 사상 정리로 스펙트럼은 \\(\\{4,-2,1/4\\}\\)이므로 반지름은 4이다."
    ],
    "en": [
      "Let \\(T\\) be bounded on a complex Banach space with \\(\\sigma(T)=\\{0,2,5\\}\\). Find the spectral radius of \\(B=(T-I)^{-1}(T-4I)\\). Enter an integer.",
      "Rational spectral mapping gives spectrum \\(\\{4,-2,1/4\\}\\), so the radius is 4."
    ]
  }
});
