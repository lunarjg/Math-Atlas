// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "od06.coddington.ch09.q01": {
    "source": [
      "\\(L=-d^2/dx^2\\)를 \\((0,\\infty)\\)의 비가중 \\(L^2\\)에서 생각하자. 무한대 끝점의 분류는?",
      "영에너지 해 \\(1,x\\)는 모두 무한대 근방에서 제곱적분 가능하지 않으므로 극한원일 수 없다.",
      "극한원",
      "극한점",
      "정칙",
      "분류 불가능"
    ],
    "en": [
      "For \\(L=-d^2/dx^2\\) in unweighted \\(L^2(0,\\infty)\\), how is the endpoint at infinity classified?",
      "Neither zero-energy solution \\(1,x\\) is square integrable near infinity, so the endpoint cannot be limit-circle.",
      "Limit-circle",
      "Limit-point",
      "Regular",
      "Unclassifiable"
    ]
  },
  "od06.coddington.ch09.q02": {
    "source": [
      "\\(L=-d^2/dx^2+2/x^2\\)의 영에너지 해 중 원점 근방에서 제곱적분 가능한 것은?",
      "지표방정식은 \\(r(r-1)=2\\)이고 근은 2와 -1이다. 양의 근만 제곱적분 가능하다.",
      "\\(x^{-1}\\)",
      "\\(1+x^{-1}\\)",
      "\\(x^2\\)",
      "\\(x^2+x^{-1}\\)"
    ],
    "en": [
      "Which zero-energy solution of \\(L=-d^2/dx^2+2/x^2\\) is square integrable near zero?",
      "The indicial equation \\(r(r-1)=2\\) has roots 2 and -1. Only the positive root gives a square-integrable solution.",
      "\\(x^{-1}\\)",
      "\\(1+x^{-1}\\)",
      "\\(x^2\\)",
      "\\(x^2+x^{-1}\\)"
    ]
  },
  "od06.coddington.ch09.q03": {
    "source": [
      "반직선의 자유 연산자 \\(-d^2/dx^2\\)에 경계조건 \\(u(0)=0\\)을 부과한다. 스펙트럼은?",
      "사인 변환으로 연산자는 \\(k^2\\)의 곱셈 연산자와 유니터리 동치이다.",
      "\\([0,\\infty)\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{0\\}\\)",
      "\\(( -\\infty,0]\\)"
    ],
    "en": [
      "What is the spectrum of the free half-line operator \\(-d^2/dx^2\\) with \\(u(0)=0\\)?",
      "The sine transform makes the operator unitarily equivalent to multiplication by \\(k^2\\).",
      "\\([0,\\infty)\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{0\\}\\)",
      "\\(( -\\infty,0]\\)"
    ]
  },
  "od06.coddington.ch09.q04": {
    "source": [
      "반직선에서 \\(-u''=\\lambda u\\), \\(u'(0)=-3u(0)\\)인 자기수반 문제의 음의 고유값을 구하라. 답은 정수로 입력하라.",
      "감쇠해 \\(e^{-kx}\\)에 경계조건을 대입하면 \\(k=3\\), 따라서 \\(\\lambda=-9\\)이다."
    ],
    "en": [
      "Find the negative eigenvalue of the self-adjoint half-line problem \\(-u''=\\lambda u\\), \\(u'(0)=-3u(0)\\). Enter an integer.",
      "The decaying solution \\(e^{-kx}\\) satisfies the boundary condition exactly when \\(k=3\\), giving \\(\\lambda=-9\\)."
    ]
  },
  "od06.coddington.ch09.q05": {
    "source": [
      "특이 끝점은 반드시 극한점이다.",
      "비가중 미분 표현 \\(-(xu')'\\)에서 원점은 특이하며 영에너지 해 \\(1,\\log x\\)가 모두 원점 근방에서 제곱적분 가능하다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every singular endpoint is limit-point.",
      "For the expression \\(-(xu')'\\) with unit weight, zero is singular and both zero-energy solutions \\(1,\\log x\\) are square integrable there.",
      "True",
      "False"
    ]
  },
  "od06.coddington.ch09.q06": {
    "source": [
      "\\(L=-d^2/dx^2-1/(4x^2)\\)를 반직선에서 생각하자. 원점의 영에너지 해와 자기수반 경계조건에 대한 옳은 설명은?",
      "중근 \\(r=1/2\\)에서 두 해 \\(\\sqrt{x},\\sqrt{x}\\log x\\)가 나오며 둘 다 원점 근방에서 제곱적분 가능하다. 극한원이므로 원점에 하나의 자기수반 경계조건이 필요하다.",
      "두 해 모두 제곱적분 불가능하다.",
      "로그 해만 제곱적분 가능하다.",
      "극한점이므로 조건이 필요 없다.",
      "두 해 모두 제곱적분 가능하며 조건 하나가 필요하다."
    ],
    "en": [
      "Consider \\(L=-d^2/dx^2-1/(4x^2)\\) on the half-line. Which statement about zero-energy solutions and self-adjoint boundary conditions at zero is correct?",
      "The repeated root \\(r=1/2\\) gives \\(\\sqrt{x},\\sqrt{x}\\log x\\), both square integrable near zero. The limit-circle endpoint requires one self-adjoint boundary condition.",
      "Neither solution is square integrable.",
      "Only the logarithmic solution is square integrable.",
      "It is limit-point and needs no condition.",
      "Both solutions are square integrable and one condition is needed."
    ]
  },
  "od06.coddington.ch09.q07": {
    "source": [
      "반직선 문제 \\(-u''+Vu\\)에서 유계 실수 퍼텐셜이 \\(V\\ge4\\)이고 \\(u'(0)=-2u(0)\\)이다. 반드시 성립하는 것은?",
      "이차형식은 \\(\\int_0^\\infty (|u'+2u|^2+(V-4)|u|^2)\\,dx\\)로 음이 아니다. \\(V=4\\)이면 \\(e^{-2x}\\)가 영 고유함수이며 \\(V=5\\)이면 스펙트럼은 1 이상이다.",
      "음의 고윳값이 있다.",
      "스펙트럼은 음이 아니다.",
      "영이 반드시 고윳값이다.",
      "영이 반드시 스펙트럼 밖에 있다."
    ],
    "en": [
      "For the half-line operator \\(-u''+Vu\\), a bounded real potential satisfies \\(V\\ge4\\), and \\(u'(0)=-2u(0)\\). What must hold?",
      "The form is \\(\\int_0^\\infty (|u'+2u|^2+(V-4)|u|^2)\\,dx\\), which is nonnegative. If \\(V=4\\), \\(e^{-2x}\\) is a zero eigenfunction; if \\(V=5\\), the spectrum lies above or at 1.",
      "There is a negative eigenvalue.",
      "The spectrum is nonnegative.",
      "Zero is necessarily an eigenvalue.",
      "Zero is necessarily outside the spectrum."
    ]
  },
  "od06.coddington.ch09.q08": {
    "source": [
      "\\(L=-(x^2u')'\\)를 \\((0,1)\\)의 비가중 공간에서 생각하자. \\(Lu=-6u\\)의 원점 근방 제곱적분 가능 해가 \\(x^r\\) 꼴일 때 정수 \\(r\\)을 구하라.",
      "\\(r(r+1)=6\\)의 근은 2와 -3이다. 적분 조건 \\(2r>-1\\)은 2만 허용한다."
    ],
    "en": [
      "For \\(L u=-(x^2u')'\\) in unweighted \\(L^2(0,1)\\), find the integer \\(r\\) for which \\(x^r\\) solves \\(Lu=-6u\\) and is square integrable near zero.",
      "The roots of \\(r(r+1)=6\\) are 2 and -3. The integrability condition \\(2r>-1\\) admits only 2."
    ]
  },
  "od06.coddington.ch09.q09": {
    "source": [
      "\\(\\mathbb R\\setminus\\{0\\}\\)에서 \\(-d^2/dx^2\\)를 정의한 최소 연산자(초기 정의역은 콤팩트 지지 매끄러운 함수)의 결핍지수 \\(n_++n_-\\)를 구하라. 답은 정수로 입력하라.",
      "각 반직선에서 비실수 에너지마다 무한대에서 감쇠하는 해가 하나이며 원점 근방에서는 적분 가능하다. 따라서 각 결핍지수는 2이다."
    ],
    "en": [
      "Find \\(n_++n_-\\) for the minimal operator \\(-d^2/dx^2\\) on \\(\\mathbb R\\setminus\\{0\\}\\), initially defined on compactly supported smooth functions. Enter an integer.",
      "On each half-line, exactly one solution at each nonreal deficiency energy decays at infinity and is integrable near zero. Thus both deficiency indices equal 2."
    ]
  },
  "od06.coddington.ch10.q01": {
    "source": [
      "\\(d^4/dx^4\\)의 형식적 수반은?",
      "네 번 부분적분하면 부호가 \\((-1)^4=1\\)이다.",
      "\\(-d^4/dx^4\\)",
      "\\(d^3/dx^3\\)",
      "\\(d^4/dx^4\\)",
      "\\(-d^2/dx^2\\)"
    ],
    "en": [
      "What is the formal adjoint of \\(d^4/dx^4\\)?",
      "Four integrations by parts give the sign \\((-1)^4=1\\).",
      "\\(-d^4/dx^4\\)",
      "\\(d^3/dx^3\\)",
      "\\(d^4/dx^4\\)",
      "\\(-d^2/dx^2\\)"
    ]
  },
  "od06.coddington.ch10.q02": {
    "source": [
      "비가중 복소 \\(L^2\\)에서 \\(xD\\)의 형식적 수반은? \\(D=d/dx\\)이다.",
      "부분적분하면 수반의 작용은 \\(-D(xu)=-xu^{\\prime}-u\\)이다.",
      "\\(-xD-I\\)",
      "\\(-xD\\)",
      "\\(xD+I\\)",
      "\\(xD-I\\)"
    ],
    "en": [
      "In unweighted complex \\(L^2\\), what is the formal adjoint of \\(xD\\), where \\(D=d/dx\\)?",
      "One integration by parts gives \\(-D(xu)=-xu^{\\prime}-u\\).",
      "\\(-xD-I\\)",
      "\\(-xD\\)",
      "\\(xD+I\\)",
      "\\(xD-I\\)"
    ]
  },
  "od06.coddington.ch10.q03": {
    "source": [
      "실수축에서 Fourier 변환으로 정의한 자기수반 연산자 \\(D^4\\)의 스펙트럼은?",
      "Fourier 기호는 \\(\\xi^4\\)이며 그 본질적 치역은 음이 아닌 실수 전체이다.",
      "\\(\\mathbb R\\)",
      "\\(( -\\infty,0]\\)",
      "\\(\\{0\\}\\)",
      "\\([0,\\infty)\\)"
    ],
    "en": [
      "What is the spectrum of the self-adjoint operator \\(D^4\\) on the real line defined via the Fourier transform?",
      "The Fourier symbol is \\(\\xi^4\\), whose essential range is the nonnegative real axis.",
      "\\(\\mathbb R\\)",
      "\\(( -\\infty,0]\\)",
      "\\(\\{0\\}\\)",
      "\\([0,\\infty)\\)"
    ]
  },
  "od06.coddington.ch10.q04": {
    "source": [
      "반직선에서 \\(u^{(6)}=u\\)의 복소 해 공간 중 제곱적분 가능한 부분공간의 차원을 구하라. 답은 정수로 입력하라.",
      "6차 단위근 중 실수부가 음인 근은 편각 \\(2\\pi/3,\\pi,4\\pi/3\\)의 세 근이다."
    ],
    "en": [
      "Find the complex dimension of the square-integrable solution space of \\(u^{(6)}=u\\) on the half-line. Enter an integer.",
      "Exactly three sixth roots of unity have negative real part, with arguments \\(2\\pi/3,\\pi,4\\pi/3\\)."
    ]
  },
  "od06.coddington.ch10.q05": {
    "source": [
      "형식적 자기수반성만으로 임의의 조밀한 정의역에서 연산자의 자기수반성이 보장된다.",
      "반직선에서 \\(D^4\\)의 콤팩트 지지 매끄러운 함수 정의역은 대칭이지만 수반 정의역보다 작다.",
      "참",
      "거짓"
    ],
    "en": [
      "Formal self-adjointness alone guarantees self-adjointness on any dense domain.",
      "On the half-line, \\(D^4\\) on compactly supported smooth functions is symmetric but its domain is smaller than the adjoint domain.",
      "True",
      "False"
    ]
  },
  "od06.coddington.ch10.q06": {
    "source": [
      "반직선에서 \\(D^4\\)의 최대 정의역을 \\(H^4(0,\\infty)\\)로 둔다. 다음 중 자기수반 실현을 주는 원점 조건은?",
      "경계 형식은 \\(u'''\\bar v-u''\\bar v'+u'\\bar v''-u\\bar v'''\\)이다. \\(u=u'=0\\)은 이를 소멸시키는 최대 등방 부분공간을 준다. 다른 조건은 형식을 소멸시키지 못하거나 최대가 아니다.",
      "\\(u(0)=0\\)",
      "\\(u(0)=u'(0)=0\\)",
      "\\(u(0)=u'''(0)=0\\)",
      "\\(u(0)=u'(0)=u''(0)=0\\)"
    ],
    "en": [
      "For \\(D^4\\) on the half-line with maximal domain \\(H^4(0,\\infty)\\), which conditions at zero give a self-adjoint realization?",
      "The boundary form is \\(u'''\\bar v-u''\\bar v'+u'\\bar v''-u\\bar v'''\\). The conditions \\(u=u'=0\\) define a maximal isotropic subspace. The other choices either fail isotropy or fail maximality.",
      "\\(u(0)=0\\)",
      "\\(u(0)=u'(0)=0\\)",
      "\\(u(0)=u'''(0)=0\\)",
      "\\(u(0)=u'(0)=u''(0)=0\\)"
    ]
  },
  "od06.coddington.ch10.q07": {
    "source": [
      "반직선에서 최소 연산자 \\(T=-iD\\)의 결핍지수를 \\(n_\\pm=\\dim\\ker(T^*\\mp i)\\)로 정의한다. 옳은 것은?",
      "양의 결핍 방정식은 \\(u'=-u\\), 음의 것은 \\(u'=u\\)이다. 전자만 적분 가능하므로 지수는 (1,0)이고 자기수반 확장은 없다.",
      "(1,1), 확장 존재",
      "(0,1), 확장 없음",
      "(1,0), 확장 없음",
      "(0,0), 본질적 자기수반"
    ],
    "en": [
      "For the minimal half-line operator \\(T=-iD\\), define \\(n_\\pm=\\dim\\ker(T^*\\mp i)\\). Which statement is correct?",
      "The positive deficiency equation is \\(u'=-u\\), and the negative one is \\(u'=u\\). Only the former is square integrable, so the indices are (1,0) and no self-adjoint extension exists.",
      "(1,1), extension exists",
      "(0,1), no extension",
      "(1,0), no extension",
      "(0,0), essentially self-adjoint"
    ]
  },
  "od06.coddington.ch10.q08": {
    "source": [
      "반직선에서 \\(D^4\\)에 경계조건을 부과하지 않는다. 에너지가 0일 때 제곱적분 가능한 해 공간의 복소 차원에서, 에너지가 \\(-4\\)일 때의 같은 차원을 빼라. 답은 정수로 입력하라.",
      "영에너지에서는 다항식만 나타나며 영해 외에는 적분 불가능하다. \\(-4\\)에서는 특성근 \\(\\pm1\\pm i\\) 중 두 개가 감쇠하므로 답은 \\(0-2=-2\\)이다."
    ],
    "en": [
      "For \\(D^4\\) on the half-line, impose no boundary conditions. Subtract the complex dimension of its square-integrable solution space at energy \\(-4\\) from that at energy zero. Enter an integer.",
      "At zero only polynomial solutions occur, and only zero is square integrable. For energy \\(-4\\), two of the characteristic roots \\(\\pm1\\pm i\\) decay, giving \\(0-2=-2\\)."
    ]
  },
  "od06.coddington.ch10.q09": {
    "source": [
      "반직선에서 \\(T=D^4-5D^2\\)의 자기수반 실현에 \\(u(0)=0\\), \\(u''(0)=-3u'(0)\\)을 부과한다. \\(u(x)=e^{-x}-e^{-2x}\\)의 고유값을 구하라. 답은 정수로 입력하라.",
      "원점에서 \\(u=0,u'=1,u''=-3\\)이다. 두 지수함수에 대한 기호 값은 각각 \\(1-5=-4\\), \\(16-20=-4\\)이다. 실수 Robin형 조건과 \\(u=0\\)은 경계 형식의 최대 등방 조건이다."
    ],
    "en": [
      "For the self-adjoint half-line realization of \\(T=D^4-5D^2\\) with \\(u(0)=0\\), \\(u''(0)=-3u'(0)\\), find the eigenvalue of \\(u(x)=e^{-x}-e^{-2x}\\). Enter an integer.",
      "At zero, \\(u=0,u'=1,u''=-3\\). The symbol values on the two exponentials are \\(1-5=-4\\) and \\(16-20=-4\\). The real Robin-type condition together with \\(u=0\\) is maximal isotropic for the boundary form."
    ]
  }
});
