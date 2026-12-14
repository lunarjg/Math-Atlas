// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "pd04.folland.ch03.q01": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(-\\Delta\\)의 기본해는?",
      "구면을 통한 음의 법선 미분의 적분이 1이다.",
      "\\(-1/(4\\pi|x|)\\)",
      "\\(1/(4\\pi|x|)\\)",
      "\\(1/|x|^2\\)",
      "\\(\\log|x|\\)"
    ],
    "en": [
      "Which is the fundamental solution of \\(-\\Delta\\) in \\(\\mathbb R^3\\)?",
      "The integral of the negative normal derivative over a centered sphere is 1.",
      "\\(-1/(4\\pi|x|)\\)",
      "\\(1/(4\\pi|x|)\\)",
      "\\(1/|x|^2\\)",
      "\\(\\log|x|\\)"
    ]
  },
  "pd04.folland.ch03.q02": {
    "source": [
      "매끄러운 닫힌 곡면에서 \\(-\\Delta\\)의 단층 퍼텐셜에 매끄러운 밀도를 사용한다. 경계에서 연속인 것은?",
      "단층 퍼텐셜의 값은 연속이나 법선 미분에는 일반적으로 점프가 있다.",
      "법선 미분만",
      "모든 이계 미분",
      "퍼텐셜의 값",
      "어느 것도 아님"
    ],
    "en": [
      "For the single-layer potential of \\(-\\Delta\\) with smooth density on a smooth closed surface, what is continuous across the boundary?",
      "The single-layer potential is continuous, but its normal derivative generally jumps.",
      "Only the normal derivative",
      "All second derivatives",
      "The potential itself",
      "Neither"
    ]
  },
  "pd04.folland.ch03.q03": {
    "source": [
      "반지름 3인 구면에 밀도 2를 둔다. 핵 \\(1/(4\\pi|x-y|)\\)의 단층 퍼텐셜의 중심값은? 답은 정수로 입력하라.",
      "면적은 \\(36\\pi\\)이므로 값은 \\(2\\cdot36\\pi/(12\\pi)=6\\)이다."
    ],
    "en": [
      "A sphere of radius 3 carries density 2. What is the single-layer potential at its center for kernel \\(1/(4\\pi|x-y|)\\)? Enter an integer.",
      "The area is \\(36\\pi\\), so the value is \\(2\\cdot36\\pi/(12\\pi)=6\\)."
    ]
  },
  "pd04.folland.ch03.q04": {
    "source": [
      "매끄러운 유계 영역의 경계에 지지된 단층 퍼텐셜은 경계 밖의 각 연결 성분에서 조화함수이다.",
      "핵은 특이점 밖에서 조화적이며 경계 밖에서는 적분 안에서 미분할 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "A single-layer potential supported on the boundary of a smooth bounded domain is harmonic on each connected component of the complement of the boundary.",
      "The kernel is harmonic away from its singularity, and differentiation under the integral is valid off the boundary.",
      "True",
      "False"
    ]
  },
  "pd04.folland.ch03.q05": {
    "source": [
      "\\(G=1/(4\\pi|x-y|)\\), \\(D\\phi=\\int_{\\partial\\Omega}\\partial_{\\nu_y}G\\,\\phi\\,dS_y\\)이고 법선은 외향이다. \\(\\phi=1\\)일 때 내부값은?",
      "발산정리와 \\(\\Delta_yG=-\\delta_x\\)에 의해 내부값은 -1이다.",
      "0",
      "1",
      "2",
      "-1"
    ],
    "en": [
      "Let \\(G=1/(4\\pi|x-y|)\\) and \\(D\\phi=\\int_{\\partial\\Omega}\\partial_{\\nu_y}G\\,\\phi\\,dS_y\\), with outward normal. What is the interior value for \\(\\phi=1\\)?",
      "By the divergence theorem and \\(\\Delta_yG=-\\delta_x\\), the interior value is -1.",
      "0",
      "1",
      "2",
      "-1"
    ]
  },
  "pd04.folland.ch03.q06": {
    "source": [
      "단위구에서 \\(-\\Delta\\)의 단층 퍼텐셜 밀도가 구면조화함수 \\(Y_2\\)이다. 경계값은?",
      "내외부 해는 각각 \\(ar^2Y_2,ar^{-3}Y_2\\)이다. 외향 미분의 외부값 빼기 내부값은 \\(-5aY_2=-Y_2\\)이다.",
      "\\(Y_2/5\\)",
      "\\(Y_2/3\\)",
      "\\(-Y_2/5\\)",
      "\\(2Y_2\\)"
    ],
    "en": [
      "On the unit sphere, the density of the single-layer potential for \\(-\\Delta\\) is a spherical harmonic \\(Y_2\\) of degree 2. What is its boundary trace?",
      "The interior and exterior solutions are \\(ar^2Y_2,ar^{-3}Y_2\\). The exterior minus interior outward derivative is \\(-5aY_2=-Y_2\\).",
      "\\(Y_2/5\\)",
      "\\(Y_2/3\\)",
      "\\(-Y_2/5\\)",
      "\\(2Y_2\\)"
    ]
  },
  "pd04.folland.ch03.q07": {
    "source": [
      "반지름 2와 4인 두 동심 구면의 상수 밀도를 각각 \\(a,b\\)라 하자. \\(-\\Delta\\)의 기본해를 쓰는 두 단층 퍼텐셜의 합이 반지름 4 밖에서 0이고 중심값이 12이다. 안쪽 구면 밀도 \\(a\\)를 정수로 구하라.",
      "바깥 퍼텐셜은 \\((4a+16b)/r\\), 중심값은 \\(2a+4b\\)이다. 첫 식이 0이므로 \\(b=-a/4\\); 중심값 식에서 \\(a=12\\)이다."
    ],
    "en": [
      "Two concentric spheres of radii 2 and 4 carry constant densities \\(a,b\\), respectively. Their combined single-layer potential for \\(-\\Delta\\) vanishes outside radius 4 and has value 12 at the center. Find the integer \\(a\\).",
      "The exterior potential is \\((4a+16b)/r\\), and the central value is \\(2a+4b\\). The vanishing condition gives \\(b=-a/4\\), so the central equation yields \\(a=12\\)."
    ]
  },
  "pd04.folland.ch03.q08": {
    "source": [
      "매끄러운 유계 연결 영역에서 조화함수의 내부 Neumann 문제를 푼다. 주어진 매끄러운 외향 법선 미분 \\(g\\)에 필요한 조건과 유일성은?",
      "발산정리로 총 유량은 0이어야 하고 Green 항등식으로 두 해의 차이는 상수이다. 이 조건은 가해성에도 충분하다.",
      "조건 없이 유일",
      "\\(\\int g\\,dS=0\\), 상수 차이까지 유일",
      "\\(g>0\\), 유일",
      "경계값도 반드시 지정"
    ],
    "en": [
      "Consider the interior harmonic Neumann problem on a smooth bounded connected domain with prescribed smooth outward normal derivative \\(g\\). What compatibility and uniqueness hold?",
      "The divergence theorem forces zero total flux, and Green’s identity makes the difference of two solutions constant. The compatibility condition is also sufficient.",
      "Unique without conditions",
      "\\(\\int g\\,dS=0\\), unique modulo constants",
      "\\(g>0\\), unique",
      "The boundary trace must also be prescribed"
    ]
  },
  "pd04.folland.ch03.q09": {
    "source": [
      "바깥으로 향한 법선을 쓰는 단위 구면에서 \\(G=1/(4\\pi|x-y|)\\), \\(D\\phi=\\int_{S^2}\\partial_{\\nu_y}G\\,\\phi\\,dS_y\\)이다. \\(\\phi(y)=k y_3\\)이고 내부에서 \\(D\\phi(0,0,1/2)=-3\\)일 때 정수 \\(k\\)를 구하라. 이중층의 위아래 법선 미분은 연속이라고 써도 된다.",
      "\\(Y_1(\\theta)=\\theta_3\\)로 두면 내부와 외부는 \\(arY_1,br^{-2}Y_1\\)이고 법선 미분의 연속성은 \\(a=-2b\\)이다. 값의 외부 빼기 내부 점프는 \\(b-a=k\\)이다. 주어진 값에서 \\(a=-6\\), \\(b=3\\), 따라서 \\(k=9\\)이다."
    ],
    "en": [
      "On the unit sphere with outward normal let \\(G=1/(4\\pi|x-y|)\\) and \\(D\\phi=\\int_{S^2}\\partial_{\\nu_y}G\\,\\phi\\,dS_y\\). For \\(\\phi(y)=k y_3\\), the interior value is \\(D\\phi(0,0,1/2)=-3\\). Find the integer \\(k\\). You may use continuity of the normal derivative of the double layer.",
      "Write the interior and exterior solutions as \\(arY_1\\) and \\(br^{-2}Y_1\\), where \\(Y_1(\\theta)=\\theta_3\\). Continuity of normal derivatives gives \\(a=-2b\\); the exterior-minus-interior trace jump gives \\(b-a=k\\). The specified value gives \\(a=-6\\), hence \\(b=3\\) and \\(k=9\\)."
    ]
  },
  "pd04.folland.ch08.q01": {
    "source": [
      "푸리에 변환을 \\(\\hat u(\\xi)=\\int e^{-ix\\xi}u(x)\\,dx\\)로 정의한다. \\(\\partial_x\\)의 기호는?",
      "부분적분으로 얻는다.",
      "\\(-i\\xi\\)",
      "\\(\\xi^2\\)",
      "\\(i\\xi\\)",
      "\\(1\\)"
    ],
    "en": [
      "Use the Fourier transform \\(\\hat u(\\xi)=\\int e^{-ix\\xi}u(x)\\,dx\\). What is the symbol of \\(\\partial_x\\)?",
      "Integration by parts gives the result.",
      "\\(-i\\xi\\)",
      "\\(\\xi^2\\)",
      "\\(i\\xi\\)",
      "\\(1\\)"
    ]
  },
  "pd04.folland.ch08.q02": {
    "source": [
      "\\(\\mathbb R^n\\)에서 기호 \\((1+|\\xi|^2)^{-3/2}\\)의 정확한 차수는?",
      "큰 주파수에서 \\(|\\xi|^{-3}\\)과 비교 가능하고 미분마다 차수가 하나씩 감소한다.",
      "-3",
      "-2",
      "0",
      "3"
    ],
    "en": [
      "What is the exact order of the symbol \\((1+|\\xi|^2)^{-3/2}\\) on \\(\\mathbb R^n\\)?",
      "At high frequencies it is comparable to \\(|\\xi|^{-3}\\), and each derivative lowers the order by one.",
      "-3",
      "-2",
      "0",
      "3"
    ]
  },
  "pd04.folland.ch08.q03": {
    "source": [
      "차수 4인 타원적 Fourier 승수 \\((1+|\\xi|^2)^2\\)의 역연산자는 \\(H^2\\)를 어느 \\(H^s\\)로 동형 사상하는가? 정수 \\(s\\)를 구하라.",
      "역승수의 차수는 -4이므로 Sobolev 지수가 4 증가한다."
    ],
    "en": [
      "To which \\(H^s\\) does the inverse of the elliptic Fourier multiplier \\((1+|\\xi|^2)^2\\) map \\(H^2\\) isomorphically? Find the integer \\(s\\).",
      "The inverse multiplier has order -4, so the Sobolev exponent increases by 4."
    ]
  },
  "pd04.folland.ch08.q04": {
    "source": [
      "\\(\\mathbb R^2\\)에서 차수 2인 미분 연산자 \\(\\partial_{x_1}^2\\)는 타원적이다.",
      "주기호 \\(-\\xi_1^2\\)는 \\((0,1)\\)에서 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The second-order differential operator \\(\\partial_{x_1}^2\\) on \\(\\mathbb R^2\\) is elliptic.",
      "The principal symbol \\(-\\xi_1^2\\) vanishes at \\((0,1)\\).",
      "True",
      "False"
    ]
  },
  "pd04.folland.ch08.q05": {
    "source": [
      "열린집합에서 고전적 의사미분 연산자 \\(P\\)가 적절한 지지(proper support)를 가진다. 항상 성립하는 것은?",
      "의사국소성에 의해 새로운 특이 지지를 만들지 않는다.",
      "모든 분포를 매끄럽게 만든다",
      "항상 가역이다",
      "항상 미분 연산자이다",
      "\\(\\operatorname{sing\\,supp}Pu\\subseteq\\operatorname{sing\\,supp}u\\)"
    ],
    "en": [
      "Let \\(P\\) be a properly supported classical pseudodifferential operator on an open set. What always holds?",
      "Pseudolocality prevents the creation of new singular support.",
      "It smooths every distribution",
      "It is always invertible",
      "It is always a differential operator",
      "\\(\\operatorname{sing\\,supp}Pu\\subseteq\\operatorname{sing\\,supp}u\\)"
    ]
  },
  "pd04.folland.ch08.q06": {
    "source": [
      "스칼라 고전적 기호 \\(a\\in S^2\\), \\(b\\in S^3\\)의 적절히 지지된 Kohn–Nirenberg 연산자를 생각한다. 교환자의 보장되는 최대 차수는?",
      "차수 5인 곱 \\(ab-ba\\)가 소거되고 첫 미분 항은 차수 4이다.",
      "5",
      "4",
      "3",
      "0"
    ],
    "en": [
      "Consider properly supported Kohn–Nirenberg operators with scalar classical symbols \\(a\\in S^2\\), \\(b\\in S^3\\). What is the guaranteed upper bound on the order of their commutator?",
      "The order-5 product \\(ab-ba\\) cancels, and the first derivative terms have order 4.",
      "5",
      "4",
      "3",
      "0"
    ]
  },
  "pd04.folland.ch08.q07": {
    "source": [
      "\\(D=-i\\partial_x\\), \\(X u=xu\\), \\([A,B]=AB-BA\\)로 둔다. \\(S=[[D^4,X^2],X]\\)의 모든 항을 \\(X\\)가 \\(D\\) 왼쪽에 있도록 정리할 때, 항 \\(XD^2u\\)의 정수 계수를 구하라.",
      "첫 교환자는 \\(-8iXD^3-12D^2\\)이다. \\([D^m,X]=-imD^{m-1}\\)이므로 바깥 교환자에서 \\(XD^2\\)의 계수는 \\((-8i)(-3i)=-24\\)이다."
    ],
    "en": [
      "Let \\(D=-i\\partial_x\\), \\(Xu=xu\\), and \\([A,B]=AB-BA\\). Put \\(S=[[D^4,X^2],X]\\) in normal order with \\(X\\) to the left of \\(D\\). Find the integer coefficient of \\(XD^2u\\) in \\(Su\\).",
      "The first commutator is \\(-8iXD^3-12D^2\\). Since \\([D^m,X]=-imD^{m-1}\\), the coefficient of \\(XD^2\\) after the second commutator is \\((-8i)(-3i)=-24\\)."
    ]
  },
  "pd04.folland.ch08.q08": {
    "source": [
      "열린집합에서 적절히 지지된 타원적 고전적 연산자 \\(P\\)의 차수가 2이고 분포 \\(u\\)에 대해 \\(Pu\\in H^3_{\\mathrm{loc}}\\)이다. 보장되는 정칙성은?",
      "차수 -2의 국소 매개역을 적용하면 2차 정칙성을 얻고 평활 나머지는 모든 국소 Sobolev 공간에 속한다.",
      "\\(H^6_{\\mathrm{loc}}\\)",
      "\\(C^\\infty\\)",
      "\\(H^5_{\\mathrm{loc}}\\)",
      "\\(H^7_{\\mathrm{loc}}\\)"
    ],
    "en": [
      "Let \\(P\\) be a properly supported elliptic classical operator of order 2 on an open set. For a distribution \\(u\\), suppose \\(Pu\\in H^3_{\\mathrm{loc}}\\). What regularity is guaranteed?",
      "Applying a local parametrix of order -2 gains two derivatives, and the smoothing remainder belongs to every local Sobolev space.",
      "\\(H^6_{\\mathrm{loc}}\\)",
      "\\(C^\\infty\\)",
      "\\(H^5_{\\mathrm{loc}}\\)",
      "\\(H^7_{\\mathrm{loc}}\\)"
    ]
  },
  "pd04.folland.ch08.q09": {
    "source": [
      "원 \\(\\mathbb R/(2\\pi\\mathbb Z)\\)에서 Fourier 모드 \\(e^{ikx}\\)에 대한 승수 \\(p(k)=(k^2-4)(k^2-9)\\)를 생각한다. 타원적 연산자 \\(P\\)의 복소수 핵 차원은? 답은 정수로 입력하라.",
      "주기호는 \\(\\xi^4\\)이지만 유한 주파수 \\(k=\\pm2,\\pm3\\)에서 승수가 0이다. 네 모드가 핵의 기저이다."
    ],
    "en": [
      "On the circle \\(\\mathbb R/(2\\pi\\mathbb Z)\\), consider the multiplier \\(p(k)=(k^2-4)(k^2-9)\\) on Fourier modes \\(e^{ikx}\\). What is the complex dimension of the kernel of the elliptic operator \\(P\\)? Enter an integer.",
      "The principal symbol is \\(\\xi^4\\), but the multiplier vanishes at the finite frequencies \\(k=\\pm2,\\pm3\\). These four modes form a basis of the kernel."
    ]
  }
});
